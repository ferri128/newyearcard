# HANDOFF.md — newyearcard (2027 신년 인사 카드)

## 현재 상태
- **배포 URL**: `https://newyearcard-2027.pages.dev`
- **저장소**: `https://github.com/ferri128/newyearcard` (`main` 푸시 시 Cloudflare Pages 자동 배포)
- **로컬 경로**: `C:\Users\wh070\Desktop\paseo\newyearcard`
- **KV 저장소**: `newyearcard-kv` (`CARDS_KV` 바인딩 — Production / Preview 모두 연결)
  - Namespace ID: `0f13a5b97dc34c97bc01ea50d7260b88` (`wrangler.toml` 반영 완료, 커밋 `a248240`)
- **검증 결과**:
  - 짧은 링크 발급·열람 성공: `https://newyearcard-2027.pages.dev/c/efsj5g`

## 완료된 내용
- 모던 `2027` 신년 카드 프론트엔드 (`index.html`, `styles.css`, `app.js`)
- Cloudflare Pages Functions (`functions/api/cards.js`, `functions/api/cards/[id].js`, `functions/c/[id].js`)
- `wrangler.toml` 실제 KV Namespace ID 반영 및 배포 성공 (`a248240`)
- `app.js`: 공유 카드 로드 시 커버가 먼저 표시되도록 `setMode("view")` → `hideStatus()` 순서 수정 및 커버 열기 중복 클릭/타이머 가드 추가 *(미커밋 상태)*

## 남은 확인 사항
1. `app.js` 수정분 커밋·푸시 후 새 링크 첫 진입 시 커버 선표시 정상 동작 확인
2. 휴대폰 실기기 열람 및 카카오톡 등 공유 미리보기(OG) 확인
3. Preview 배포에서의 KV 동작 확인 (필요시)
4. 테스트 카드(`efsj5g`)는 1년 후 자동 만료 (원하면 KV에서 직접 삭제)

## 주의
- `wrangler.toml`의 KV Namespace ID를 임의로 변경하거나 placeholder로 되돌리지 말 것.
- API 토큰, 비밀번호 등 민감 정보는 저장소나 문서에 기록하지 말 것.
