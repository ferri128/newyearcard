# HANDOFF.md — newyearcard (2027 신년 인사 카드)

## 현재 상태
- **배포 URL**: `https://newyearcard-2027.pages.dev`
- **저장소**: `https://github.com/ferri128/newyearcard` (`main` 푸시 시 Cloudflare Pages 자동 배포)
- **로컬 경로**: `C:\Users\wh070\Desktop\paseo\newyearcard`
- **KV 저장소**: `newyearcard-kv` (`CARDS_KV` 바인딩 — Production / Preview 모두 연결)
  - Namespace ID: `0f13a5b97dc34c97bc01ea50d7260b88` (`wrangler.toml` 반영 완료, 커밋 `a248240`)

## 작업 이력 (담당 모델)
| 작업 항목 | 담당 모델 | 변경 파일 |
|---|---|---|
| 초기 모던 카드 & Cloudflare Pages + KV 구조 구축 | Gemini Helium (Medium) | `index.html`, `styles.css`, `app.js`, `functions/**`, `wrangler.toml`, `_redirects`, `README.md` |
| Cloudflare Pages + KV 배포 및 초기 테스트(`efsj5g`) | Claude (Computer Use) | `wrangler.toml` (`a248240`) |
| 디자인·모션 리서치 노트 작성 | Gemini Helium (Medium) | `RESEARCH_DESIGN_MOTION.md` |
| 디자인·모션 독립 교차 검증 (8건 도출 + 배포본 모바일 실측) | **Claude Opus 5.6** | 변경 없음 (리뷰 보고) |
| 코드·API·보안 독립 교차 검증 (H-01~03, M-01~08, L-01~05) | **Codex GPT-6.3-Astra** | 변경 없음 (리뷰 보고) |
| 두 모델 검증 결과 통합 반영 (보안·3D 플립·명암·모바일·컨페티·접근성) | **Gemini Helium (Medium)** *(현재 미커밋)* | `index.html`, `styles.css`, `app.js`, `functions/api/cards.js`, `functions/api/cards/[id].js`, `functions/c/[id].js`, `HANDOFF.md` |

## 남은 확인 사항
1. `newyearcard` 변경분 커밋·푸시 → Cloudflare Pages 자동 재배포 확인
2. 재배포 후 새 `/c/<8자리>` 링크와 기존 `/c/efsj5g` 모두 정상 열람·OG 미리보기 확인
3. iOS Safari 실기기에서 3D 뒤집기·`100svh`·입력창 확대 방지(`16px`)·컨페티 확인
4. `paseo` 루트 `AGENTS.md`의 담당 모델 보고 규칙 추가분 커밋 여부 결정

## 주의
- `wrangler.toml`의 KV Namespace ID를 임의로 변경하거나 placeholder로 되돌리지 말 것.
- API 토큰, 비밀번호 등 민감 정보는 저장소나 문서에 기록하지 말 것.
