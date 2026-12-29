// POST /api/cards — 새 신년 카드 저장 후 짧은 링크 ID 반환
// - IP 기반 분당 레이트 리밋 (SHA-256 해시 IP, KV TTL 120s, 장애 시 fail-open)
// - 선택적 Cloudflare Turnstile 검증 (env.TURNSTILE_SECRET_KEY 설정 시 자동 활성화)

const VALID_THEMES = new Set([
  "white",
  "butter",
  "forest",
  "midnight",
  "camellia",
  "glacier",
  "latte",
  "wine",
]);
const VALID_DESIGNS = new Set([
  "editorial",
  "headline",
  "sentence",
  "winter",
  "sheep",
  "poster",
  "sunrise",
  "ticket",
  "stamp",
]);
const ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz"; // 혼동 문자(0,1,i,l,o) 제외
const ID_LENGTH = 8;
const MAX_ATTEMPTS = 6;
const MAX_BODY_BYTES = 4096;
const TTL_SECONDS = 60 * 60 * 24 * 365; // 1년 보관
const RATE_LIMIT_MAX = 10; // IP당 분당 최대 10건
const RATE_LIMIT_TTL_SECONDS = 120;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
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
  // HTML maxlength와 같은 UTF-16 기준을 쓰되 잘린 이모지의 상위 서로게이트는 제외한다.
  return value.trim().slice(0, maxLen).replace(/[\uD800-\uDBFF]$/, "");
}

async function hashIp(ip) {
  const data = new TextEncoder().encode(`ny2027:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest).slice(0, 12))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function checkRateLimit(env, request) {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "";
  if (!ip) return { allowed: true };

  try {
    const hashed = await hashIp(ip);
    const bucket = Math.floor(Date.now() / 60000);
    const rlKey = `rl:${hashed}:${bucket}`;
    const raw = await env.CARDS_KV.get(rlKey);
    const count = raw ? parseInt(raw, 10) || 0 : 0;
    if (count >= RATE_LIMIT_MAX) {
      return { allowed: false, retryAfter: 60 };
    }
    await env.CARDS_KV.put(rlKey, String(count + 1), {
      expirationTtl: RATE_LIMIT_TTL_SECONDS,
    });
    return { allowed: true };
  } catch {
    // Fail-open so transient KV issues never block legitimate card creation
    return { allowed: true };
  }
}

async function verifyTurnstile(secretKey, token, request) {
  if (!token || typeof token !== "string") return false;
  try {
    const ip = request.headers.get("CF-Connecting-IP") || "";
    const form = new FormData();
    form.append("secret", secretKey);
    form.append("response", token);
    if (ip) form.append("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    if (!res.ok) return false;
    const outcome = await res.json();
    return Boolean(outcome && outcome.success);
  } catch {
    return false;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env || !env.CARDS_KV) {
    return json(
      { error: "저장소(CARDS_KV)가 아직 연결되지 않았습니다." },
      500
    );
  }

  // Content-Length가 없는 요청도 한도를 넘는 즉시 읽기를 중단한다.
  const bytes = new Uint8Array(MAX_BODY_BYTES);
  let size = 0;
  try {
    if (request.body) {
      for await (const chunk of request.body) {
        if (size + chunk.byteLength > MAX_BODY_BYTES) {
          return json({ error: "카드 내용이 너무 깁니다." }, 413);
        }
        bytes.set(chunk, size);
        size += chunk.byteLength;
      }
    }
  } catch {
    return json({ error: "요청 본문을 읽지 못했습니다." }, 400);
  }

  let body;
  try {
    const rawText = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size));
    body = JSON.parse(rawText);
  } catch {
    return json({ error: "올바른 JSON 요청이 아닙니다." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "카드 데이터가 비어 있습니다." }, 400);
  }

  // Per-IP rate limit (checked before writing card to KV)
  const rl = await checkRateLimit(env, request);
  if (!rl.allowed) {
    return json(
      { error: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요." },
      429,
      { "Retry-After": String(rl.retryAfter || 60) }
    );
  }

  // Optional Turnstile verification (active only when TURNSTILE_SECRET_KEY is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, body.turnstileToken, request);
    if (!ok) {
      return json({ error: "자동 생성 방지 확인에 실패했습니다. 다시 시도해 주세요." }, 403);
    }
  }

  const showWish = typeof body.showWish === "boolean" ? body.showWish : true;
  const card = {
    theme: VALID_THEMES.has(body.theme) ? body.theme : "white",
    design: VALID_DESIGNS.has(body.design) ? body.design : "editorial",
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

  if (!card.from) {
    return json({ error: "보내는 사람 이름을 입력해 주세요." }, 400);
  }

  if (!card.title && !card.message) {
    return json({ error: "제목 또는 내용을 한 글자 이상 입력해 주세요." }, 400);
  }

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const id = generateId();
    const key = `card:${id}`;
    try {
      const existing = await env.CARDS_KV.get(key);
      if (existing !== null) continue;

      await env.CARDS_KV.put(key, JSON.stringify(card), {
        expirationTtl: TTL_SECONDS,
      });
    } catch {
      return json({ error: "카드를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요." }, 503);
    }

    const origin = new URL(request.url).origin;
    return json({ id, url: `${origin}/c/${id}` }, 201);
  }

  return json({ error: "링크 생성에 실패했습니다. 잠시 후 다시 시도해 주세요." }, 503);
}
