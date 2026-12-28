// GET /c/:id — /c/<id> 접속 시 index.html 반환 + 동적 OG 미리보기 태그 주입

const ID_PATTERN = /^[2-9a-hj-km-np-z]{6,10}$/;
const PAGE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function onRequestGet(context) {
  const { request, params, env } = context;
  const id = typeof params?.id === "string" ? params.id.toLowerCase() : "";

  let html;
  try {
    const assetRes = await env.ASSETS.fetch(new URL("/", request.url));
    if (!assetRes.ok) throw new Error("index.html 로드 실패");
    html = await assetRes.text();
  } catch {
    return new Response("카드를 불러오지 못했습니다.", {
      status: 502,
      headers: { ...PAGE_HEADERS, "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // /c/<id> 하위 경로에서도 styles.css, app.js가 루트에서 로드되도록 base 지정
  const validId = ID_PATTERN.test(id);
  const tags = ['<base href="/" />', '<meta name="twitter:card" content="summary" />'];
  if (validId) {
    const url = new URL(`/c/${id}`, request.url);
    tags.push(`<meta property="og:url" content="${escapeAttr(url.href)}" />`);
  }
  html = html.replace("<head>", () => `<head>\n  ${tags.join("\n  ")}`);

  if (validId && env.CARDS_KV) {
    try {
      const raw = await env.CARDS_KV.get(`card:${id}`);
      if (raw) {
        const card = JSON.parse(raw);
        const title = card.from
          ? `${card.from} · 2027 신년 카드`
          : "2027 신년 카드가 도착했어요";
        const desc = (card.title || card.message || "눌러서 새해 인사를 확인해 보세요")
          .replace(/\r?\n/g, " ")
          .slice(0, 90)
          .replace(/[\uD800-\uDBFF]$/, "");

        html = html
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            () => `<meta property="og:title" content="${escapeAttr(title)}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/?>/,
            () => `<meta property="og:description" content="${escapeAttr(desc)}" />`
          )
          .replace(
            /<title>[^<]*<\/title>/,
            () => `<title>${escapeAttr(title)}</title>`
          );
      }
    } catch {
      // OG 치환 실패 시 기본 메타 태그 유지
    }
  }

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      ...PAGE_HEADERS,
    },
  });
}
