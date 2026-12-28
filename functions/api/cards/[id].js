// GET /api/cards/:id — 짧은 ID로 저장된 신년 카드 조회 (기존 6자리~신규 8자리 호환)

const ID_PATTERN = /^[2-9a-hj-km-np-z]{6,10}$/;
const VALID_DESIGNS = new Set(["editorial", "headline", "sentence", "winter", "sheep", "poster", "sunrise", "ticket", "stamp"]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function onRequestGet(context) {
  const { params, env } = context;
  const id = typeof params?.id === "string" ? params.id.toLowerCase() : "";

  if (!ID_PATTERN.test(id)) {
    return json({ error: "잘못된 카드 링크입니다." }, 400);
  }

  if (!env || !env.CARDS_KV) {
    return json(
      { error: "저장소(CARDS_KV)가 아직 연결되지 않았습니다." },
      500
    );
  }

  let raw;
  try {
    raw = await env.CARDS_KV.get(`card:${id}`);
  } catch {
    return json({ error: "카드를 조회하지 못했습니다. 잠시 후 다시 시도해 주세요." }, 503);
  }
  if (raw === null) {
    return json({ error: "카드를 찾을 수 없거나 보관 기간이 만료되었습니다." }, 404);
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "카드 데이터 형식이 올바르지 않습니다." }, 500);
    }
    const showWish = typeof parsed.showWish === "boolean" ? parsed.showWish : true;
    const card = {
      theme: parsed.theme,
      design: VALID_DESIGNS.has(parsed.design) ? parsed.design : "editorial",
      to: parsed.to,
      subline: parsed.subline,
      title: parsed.title,
      message: parsed.message,
      wish: showWish ? parsed.wish : "",
      showWish,
      from: parsed.from,
      date: parsed.date,
    };
    return json({ id, card }, 200);
  } catch {
    return json({ error: "카드 데이터를 읽는 중 오류가 발생했습니다." }, 500);
  }
}
