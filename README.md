# 2027 신년 인사 카드

[카드 만들기](https://newyearcard-2027.pages.dev)에서 **9종 디자인 × 8종 컬러(총 72조합)** 중 원하는 스타일로 인사를 작성한 뒤 **카드 보내기**를 누르면 `/c/<8자리 ID>` 주소가 발급됩니다. 링크를 아는 사람은 누구나 열 수 있으며, 메신저 공유 미리보기(OG)에는 개인정보 보호를 위해 **보낸 사람 이름과 안내 문구만** 표시됩니다.

## 화면과 로컬 미리보기

- [index.html](index.html)을 브라우저에서 열면 실시간 편집, 양면 토글 3D 미리보기를 사용할 수 있습니다. 링크 발급과 조회에는 Pages Functions와 KV가 필요합니다.
- [styles.css](styles.css)는 기본 레이아웃과 8종 컬러 테마(`white`, `butter`, `camellia`, `latte`, `forest`, `glacier`, `wine`, `midnight`) 및 듀얼 톤 스와치를 제공합니다.
- [designs.css](designs.css)는 9종 카드 디자인(`editorial`, `headline`, `sentence`, `winter`, `sheep`, `poster`, `sunrise`, `ticket`, `stamp`)과 다크 테마 대비 토큰을 정의합니다.
- [app.js](app.js)는 `DESIGN_MOTION` 단일 테이블 기반 WAAPI 양면 뒤집기, 상태 일관성 큐(`desiredFace` / `requestFace`), 파티클 연출, 카드 초기 데이터 주입을 제어합니다. 동작 줄이기(`prefers-reduced-motion`) 설정에서는 과한 애니메이션을 생략합니다.

## 서버와 공유 링크

| 경로 | 구현 파일 | 동작 |
| --- | --- | --- |
| `POST /api/cards` | `functions/api/cards.js` | KV에 365일간 저장하고 HTTP 201로 `{ id, url }` 반환 |
| `GET /api/cards/:id` | `functions/api/cards/[id].js` | `{ id, card }` 반환. 없거나 만료되면 404 |
| `GET /c/:id` | `functions/c/[id].js` | KV를 1회 조회해 초기 카드 데이터(`<script id="initialCard">`), `data-mode="view"`, 보낸 사람만 담긴 Open Graph/Twitter 메타를 넣은 HTML 반환 |

- 새 ID는 숫자와 영문 소문자 8자리로, `0, 1, i, l, o`를 제외합니다. 조회는 6~10자리를 허용하므로 기존 6자리 링크도 유지됩니다.
- 요청은 UTF-8 JSON 객체로 최대 4,096바이트입니다. 보내는 사람(`from`)은 필수이며(미입력 시 400), 제목이나 본문 중 하나는 공백을 제외하고 한 글자 이상이어야 합니다. `showWish: false`이면 저장과 조회 모두 `wish`가 빈 문자열입니다.
- 잘못된 JSON은 400, 크기 초과는 413, KV 읽기·쓰기 예외는 503으로 응답합니다. 공유 페이지는 KV 조회 실패 시 기본 미리보기를 유지합니다.

## 배포와 확인

GitHub 저장소의 `main` 브랜치에 변경이 반영되면 Cloudflare Pages 프로젝트 `newyearcard-2027`이 자동 배포됩니다. 빌드 출력 경로는 `.`이며 [wrangler.toml](wrangler.toml)에 `CARDS_KV` 바인딩이 설정되어 있습니다. 기존 Namespace ID를 유지하세요.

1. 배포 로그에서 Functions 배포 성공 여부와 대상 환경의 `CARDS_KV` 연결을 확인합니다.
2. 기존 [6자리 카드](https://newyearcard-2027.pages.dev/c/efsj5g)와 새 8자리 카드를 각각 열어 깜빡임 없이 바로 앞면이 표시되는지, 탭할 때마다 앞↔뒤 전환이 정상 동작하는지 확인합니다.
3. 페이지 소스에서 `og:url`이 쿼리 없는 카드 주소인지, `og:description`에 뒷면 본문이 노출되지 않는지, `twitter:card`가 `summary`인지 확인합니다. 페이지와 API 응답에는 `X-Content-Type-Options: nosniff`, 페이지에는 `Referrer-Policy: no-referrer`가 있어야 합니다.
