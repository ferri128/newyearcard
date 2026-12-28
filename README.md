# 2027 신년 인사 카드

[카드 만들기](https://newyearcard-2027.pages.dev)에서 인사를 작성한 뒤 **짧은 링크 만들기**를 누르면 `/c/<8자리 ID>` 주소가 발급됩니다. 링크를 아는 사람은 누구나 열 수 있고, 공유 미리보기에 보낸 사람과 제목 또는 본문 일부가 표시될 수 있습니다.

## 화면과 로컬 미리보기

- [index.html](index.html)을 브라우저에서 열면 편집, 표지 미리보기, PDF 인쇄를 사용할 수 있습니다. 링크 발급과 조회에는 Pages Functions와 KV가 필요합니다.
- [styles.css](styles.css)는 화이트(`white`), 버터(`butter`), 포레스트(`forest`), 미드나잇(`midnight`) 테마와 A5 인쇄 스타일을 제공합니다.
- [app.js](app.js)는 카드 조회와 3D 뒤집기를 제어합니다. 카드를 처음 열 때 컨페티가 한 번 나오며, 동작 줄이기 설정에서는 생략됩니다.

## 서버와 공유 링크

| 경로 | 구현 파일 | 동작 |
| --- | --- | --- |
| `POST /api/cards` | `functions/api/cards.js` | KV에 365일간 저장하고 HTTP 201로 `{ id, url }` 반환 |
| `GET /api/cards/:id` | `functions/api/cards/[id].js` | `{ id, card }` 반환. 없거나 만료되면 404 |
| `GET /c/:id` | `functions/c/[id].js` | 카드별 Open Graph 메타와 Twitter 요약 카드 태그를 넣은 HTML 반환 |

- 새 ID는 숫자와 영문 소문자 8자리로, `0, 1, i, l, o`를 제외합니다. 조회는 6~10자리를 허용하므로 기존 6자리 링크도 유지됩니다.
- 요청은 UTF-8 JSON 객체로 최대 4,096바이트입니다. 제목이나 본문 중 하나는 공백을 제외하고 한 글자 이상이어야 합니다. `showWish: false`이면 저장과 조회 모두 `wish`가 빈 문자열입니다.
- 잘못된 JSON은 400, 크기 초과는 413, KV 읽기·쓰기 예외는 503으로 응답합니다. 공유 페이지는 KV 조회 실패 시 기본 미리보기를 유지합니다.

## 배포와 확인

GitHub 저장소의 `main` 브랜치에 변경이 반영되면 Cloudflare Pages 프로젝트 `newyearcard-2027`이 자동 배포됩니다. 빌드 출력 경로는 `.`이며 [wrangler.toml](wrangler.toml)에 `CARDS_KV` 바인딩이 설정되어 있습니다. 기존 Namespace ID를 유지하세요.

1. 배포 로그에서 Functions 배포 성공 여부와 대상 환경의 `CARDS_KV` 연결을 확인합니다.
2. 기존 [6자리 카드](https://newyearcard-2027.pages.dev/c/efsj5g)와 새 8자리 카드를 각각 엽니다. 브라우저 네트워크 탭에서 해당 조회 API가 200을 반환하는지 확인합니다. HTML만으로는 카드 조회 성공 여부를 알 수 없습니다.
3. 페이지 소스에서 `og:url`이 쿼리 없는 카드 주소인지, `twitter:card`가 `summary`인지 확인합니다. 페이지와 API 응답에는 `X-Content-Type-Options: nosniff`, 페이지에는 `Referrer-Policy: no-referrer`가 있어야 합니다.
