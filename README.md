# 2027 신년 인사 카드

[카드 만들기](https://newyearcard-2027.pages.dev)에서 **9종 디자인 × 8종 컬러(총 72조합)** 중 원하는 스타일로 인사를 작성한 뒤 **카드 보내기**를 누르면 `/c/<8자리 ID>` 주소가 발급됩니다. 링크를 아는 사람은 누구나 열 수 있으며, 메신저 공유 미리보기(OG)에는 개인정보 보호를 위해 **보낸 사람 이름, 안내 문구, 테마별 1200×630 카드 이미지**만 표시됩니다.

## 주요 기능

- **편집 및 미리보기** ([index.html](index.html), [styles.css](styles.css), [designs.css](designs.css), [app.js](app.js))
  - 9종 디자인 선택 미니 썸네일(`.d-thumb*`)과 8종 컬러 듀얼 톤 스와치
  - `DESIGN_MOTION` 단일 테이블 기반 WAAPI 양면 뒤집기, 파티클 연출 (`prefers-reduced-motion` 존중)
  - `localStorage` 자동 임시저장(`newyearcard_draft_v1`), 최근 보낸 카드 목록(`newyearcard_recent_v1`, 최대 10건)
  - **본문 유지 · 다른 사람에게** 버튼으로 여러 지인에게 빠르게 개별 링크 발급
  - 편집 중인 문구가 있을 때 프리셋 덮어쓰기 확인창
- **이미지 저장 (클라이언트 Canvas)**
  - 현재 보이는 면(`앞면` 또는 `편지 면`)을 **엽서 PNG(1080×1440)** 또는 **9:16 스토리(1080×1920)**로 저장
  - 모바일/인앱 브라우저에서 지원 시 `navigator.share({ files })` 우선 호출, 미지원 시 파일 다운로드
  - 긴 제목/본문/소원은 가용 높이에 맞춰 글자 크기와 줄 간격을 자동 축소해 겹침과 잘림을 방지

## 서버와 공유 링크

| 경로 | 구현 파일 | 동작 |
| --- | --- | --- |
| `POST /api/cards` | `functions/api/cards.js` | IP 해시 기반 레이트 리밋 확인 후 KV에 365일간 저장, HTTP 201 `{ id, url }` 반환 |
| `GET /api/cards/:id` | `functions/api/cards/[id].js` | `{ id, card }` 반환. 없거나 만료되면 404 |
| `GET /c/:id` | `functions/c/[id].js` | KV 1회 조회 후 초기 데이터(`<script id="initialCard">`), `data-mode="view"`, 보낸 사람과 테마별 `og:image`(`1200×630`)를 넣은 HTML 반환 |
| `GET /og/:theme.png` | `og/*.png` | 8종 컬러 테마별 정적 Open Graph 미리보기 이미지 |

- 새 ID는 숫자와 영문 소문자 8자리로 `0, 1, i, l, o`를 제외하며, 조회는 6~10자리를 허용해 기존 6자리 링크도 유지됩니다.
- 요청은 UTF-8 JSON 최대 4,096바이트이며, `from`(보내는 사람)은 필수입니다(미입력 시 400). `title` 또는 `message` 중 하나는 비어 있지 않아야 합니다.
- `POST /api/cards`는 IP를 SHA-256으로 해시해 분당 10회 레이트 리밋(`429`, `Retry-After: 60`)을 적용합니다. 단, Cloudflare KV는 최종 일관성이며 동일 키 쓰기 제한이 있어 강한 차단이 필요한 대규모 트래픽 환경에서는 **Cloudflare WAF Rate Limiting** 또는 **Durable Objects** 사용을 권장합니다.

> **주의 (`TURNSTILE_SECRET_KEY`)**: 서버 코드에 선택적 Turnstile 검증 경로가 준비되어 있으나, 현재 클라이언트에는 Turnstile 위젯과 토큰 전송이 연결되어 있지 않습니다. **프론트엔드 위젯을 추가하기 전에는 `TURNSTILE_SECRET_KEY` 환경변수를 설정하지 마세요** (설정 시 모든 카드 생성 요청이 `403`으로 거절됩니다).

## 배포와 확인

GitHub 저장소의 `main` 브랜치에 변경이 반영되면 Cloudflare Pages 프로젝트 `newyearcard-2027`이 자동 배포됩니다. 빌드 출력 경로는 `.`이며 [wrangler.toml](wrangler.toml)에 `CARDS_KV` 바인딩이 설정되어 있습니다. 기존 Namespace ID를 유지하세요.

1. 기존 [6자리 카드](https://newyearcard-2027.pages.dev/c/efsj5g)와 새 8자리 카드를 열어 깜빡임 없이 앞면이 바로 표시되는지 확인합니다.
2. 페이지 소스에서 `og:image`가 `/og/<theme>.png`, `og:image:width/height`가 `1200/630`, `twitter:card`가 `summary_large_image`인지, `og:description`에 편지 본문이 노출되지 않는지 확인합니다.
3. 페이지와 API 응답의 `X-Content-Type-Options: nosniff`, 페이지의 `Referrer-Policy: no-referrer`를 확인합니다.
