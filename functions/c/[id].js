// GET /c/:id — /c/<id> 접속 시 index.html 반환 + 동적 OG 메타/테마별 og:image + 초기 카드 JSON 주입 (이중 KV 조회 제거)

const ID_PATTERN = /^[2-9a-hj-km-np-z]{6,10}$/;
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
const SECURITY_HEADERS = {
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

function safeJsonForScript(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export async function onRequestGet(context) {
  const { request, params, env } = context;
  const id = typeof params?.id === "string" ? params.id.toLowerCase() : "";

  const assetRes = await env.ASSETS.fetch(new URL("/", request.url));
  if (!assetRes.ok) {
    return new Response("카드를 불러오지 못했습니다.", {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        ...SECURITY_HEADERS,
      },
    });
  }

  let html = await assetRes.text();

  // /c/<id> 하위 경로에서도 styles.css, designs.css, app.js가 루트에서 로드되도록 base 지정
  html = html.replace("<head>", () => '<head>\n  <base href="/" />');

  // Set recipient view mode before JS executes so builder never flashes
  html = html.replace(
    /<body data-mode="builder">/,
    () => '<body data-mode="view" data-recipient="true">'
  );

  const reqUrl = new URL(request.url);
  const canonicalUrl = `${reqUrl.origin}/c/${id}`;
  let cardPayload = null;
  let title = "2027 신년 카드가 도착했어요";
  // Privacy: never leak back-face message body in messenger preview crawlers
  const desc = "눌러서 2027 새해 인사를 확인해 보세요.";
  let ogTheme = "white";

  if (ID_PATTERN.test(id) && env.CARDS_KV) {
    try {
      const raw = await env.CARDS_KV.get(`card:${id}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        const showWish = typeof parsed.showWish === "boolean" ? parsed.showWish : true;
        cardPayload = {
          theme: parsed.theme,
          design: parsed.design,
          to: parsed.to,
          subline: parsed.subline,
          title: parsed.title,
          message: parsed.message,
          wish: showWish ? parsed.wish : "",
          showWish,
          from: parsed.from,
          date: parsed.date,
        };
        if (VALID_THEMES.has(parsed.theme)) {
          ogTheme = parsed.theme;
        }
        if (cardPayload.from) {
          title = `${cardPayload.from}님이 보낸 2027 새해 카드`;
        }
      }
    } catch {
      // KV/JSON error falls back to client fetch retry path
    }
  }

  const ogImageUrl = `${reqUrl.origin}/og/${ogTheme}.png`;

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

  // Strip static og:image/twitter tags if present in index.html so we don't emit duplicates
  html = html.replace(/\s*<meta (?:property="og:image[^"]*"|name="twitter:[^"]*")[^>]*\/?>/g, "");

  // Add og:url, theme-matched og:image (1200x630 PNG), and twitter large image card
  const extraMeta =
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />\n` +
    `  <meta property="og:image" content="${escapeAttr(ogImageUrl)}" />\n` +
    `  <meta property="og:image:width" content="1200" />\n` +
    `  <meta property="og:image:height" content="630" />\n` +
    `  <meta name="twitter:card" content="summary_large_image" />\n` +
    `  <meta name="twitter:title" content="${escapeAttr(title)}" />\n` +
    `  <meta name="twitter:description" content="${escapeAttr(desc)}" />\n` +
    `  <meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`;
  html = html.replace("</head>", () => `  ${extraMeta}\n</head>`);

  if (cardPayload) {
    const scriptTag = `<script id="initialCard" type="application/json">${safeJsonForScript(cardPayload)}</script>`;
    html = html.replace("</body>", () => `  ${scriptTag}\n</body>`);
  }

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
    },
  });
}
