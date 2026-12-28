// GET /api/cards/:id — 짧은 ID로 저장된 신년 카드 조회 (기존 6자리~신규 8자리 호환)

const ID_PATTERN = /^[2-9a-hj-km-np-z]{6,10}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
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

  const raw = await env.CARDS_KV.get(`card:${id}`);
  if (!raw) {
    return json({ error: "카드를 찾을 수 없거나 보관 기간이 만료되었습니다." }, 404);
  }

  try {
    const parsed = JSON.parse(raw);
    const showWish = typeof parsed.showWish === "boolean" ? parsed.showWish : true;
    const card = {
      theme: parsed.theme,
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
