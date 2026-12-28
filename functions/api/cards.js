// POST /api/cards — 새 신년 카드 저장 후 짧은 링크 ID 반환

const VALID_THEMES = new Set(["white", "butter", "forest", "midnight"]);
const ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz"; // 혼동 문자(0,1,i,l,o) 제외
const ID_LENGTH = 8;
const MAX_ATTEMPTS = 6;
const MAX_BODY_BYTES = 4096;
const TTL_SECONDS = 60 * 60 * 24 * 365; // 1년 보관

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function generateId() {
  const bytes = new Uint8Array(ID_LENGTH);
  crypto.getRandomValues(bytes);
  let id = "";
  for (let i = 0; i < ID_LENGTH; i++) {
    id += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return id;
}

function cleanText(value, maxLen, fallback = "") {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, maxLen);
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env || !env.CARDS_KV) {
    return json(
      { error: "저장소(CARDS_KV)가 아직 연결되지 않았습니다." },
      500
    );
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch {
    return json({ error: "요청 본문을 읽지 못했습니다." }, 400);
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return json({ error: "카드 내용이 너무 깁니다." }, 413);
  }

  let body;
  try {
    body = JSON.parse(rawText);
  } catch {
    return json({ error: "올바른 JSON 요청이 아닙니다." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "카드 데이터가 비어 있습니다." }, 400);
  }

  const showWish = typeof body.showWish === "boolean" ? body.showWish : true;
  const card = {
    theme: VALID_THEMES.has(body.theme) ? body.theme : "white",
    to: cleanText(body.to, 32, "To. 소중한 사람에게"),
    subline: cleanText(body.subline, 28, "올해도 잘 부탁해요"),
    title: cleanText(body.title, 60),
    message: cleanText(body.message, 280),
    wish: showWish ? cleanText(body.wish, 60) : "",
    showWish,
    from: cleanText(body.from, 28),
    date: cleanText(body.date, 20, "2027. 01. 01"),
    createdAt: new Date().toISOString(),
  };

  if (!card.title && !card.message) {
    return json({ error: "제목 또는 내용을 한 글자 이상 입력해 주세요." }, 400);
  }

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const id = generateId();
    const key = `card:${id}`;
    const existing = await env.CARDS_KV.get(key);
    if (existing !== null) continue;

    await env.CARDS_KV.put(key, JSON.stringify(card), {
      expirationTtl: TTL_SECONDS,
    });

    const origin = new URL(request.url).origin;
    return json({ id, url: `${origin}/c/${id}` }, 201);
  }

  return json({ error: "링크 생성에 실패했습니다. 잠시 후 다시 시도해 주세요." }, 503);
}
