# newyearcard — 2027 신년 인사 카드 (짧은 링크 공유형)

불특정 다수에게 그때그때 새 카드를 작성하고 **`/c/xxxxxx` 같은 짧은 링크**로 바로 전달할 수 있는 모던 2027 신년 카드 프로젝트입니다.

## 폴더 구조
```text
newyearcard/
├─ index.html                # 카드 작성기 + 수신자 커버 열기 (OG 메타 포함)
├─ styles.css                # 화이트 · 버터 · 미드나잇 테마 + A5 인쇄 최적화
├─ app.js                    # 짧은 링크 생성/조회 연동 + 로컬 안내
├─ _redirects                # /c/* -> /index.html SPA 폴백
├─ wrangler.toml             # Cloudflare Pages + KV 설정 템플릿
└─ functions/
   ├─ api/
   │  ├─ cards.js            # POST /api/cards (카드 저장 → 6자리 ID 발급)
   │  └─ cards/[id].js       # GET /api/cards/:id (저장된 카드 조회)
   └─ c/[id].js              # GET /c/:id (동적 OG 미리보기 태그 주입)
```

## 로컬에서 미리보기
- [index.html](index.html)을 브라우저에서 바로 열면 **편집 · 커버 미리보기 · PDF 인쇄**가 즉시 동작합니다.
- 로컬 파일(`file://`)에서는 DB API가 없으므로 **짧은 링크 발급**은 Cloudflare에 올린 뒤 동작합니다.

## Cloudflare Pages + KV 배포 방법 (GitHub 불필요)
1. Cloudflare 대시보드 → **Workers & Pages → KV**에서 네임스페이스 생성 (예: `newyearcard-kv`)
2. `wrangler.toml`의 `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`를 방금 만든 KV의 **Namespace ID**로 교체
3. Node/Wrangler가 있는 환경에서 이 폴더로 이동해 배포:
   ```powershell
   npx wrangler pages deploy . --project-name newyearcard-2027
   ```
   *(또는 대시보드에서 Direct Upload로 업로드 후, **Settings → Bindings → KV namespace**에 변수명 `CARDS_KV`로 연결)*
4. 배포된 주소(예: `https://newyearcard-2027.pages.dev`)에서 카드를 쓰고 **짧은 링크 만들기**를 누르면 `https://.../c/a7k2m9` 형태의 짧은 링크가 즉시 발급됩니다.

## 참고
- 발급된 카드는 기본 **1년간 보관**됩니다 (`functions/api/cards.js`의 `TTL_SECONDS` 수정 가능).
- ID는 혼동 문자(`0, 1, i, l, o`)를 제외한 6자리 소문자/숫자 조합으로 생성됩니다.
