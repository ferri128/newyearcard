# HANDOFF.md — newyearcard (2027 신년 인사 카드)

## 현재 상태
- **배포 URL**: `https://newyearcard-2027.pages.dev` (`092bb26` 배포 완료)
- **저장소**: `https://github.com/ferri128/newyearcard` (`main` 푸시 시 Cloudflare Pages 자동 배포)
- **로컬 경로**: `C:\Users\wh070\Desktop\paseo\newyearcard`
- **KV 저장소**: `newyearcard-kv` (`CARDS_KV` 바인딩 — Production / Preview 모두 연결)
  - Namespace ID: `0f13a5b97dc34c97bc01ea50d7260b88` (`wrangler.toml` 반영 완료)

## 작업 이력 (담당 모델)
| 작업 항목 | 담당 모델 | 변경 파일 |
|---|---|---|
| 초기 모던 카드 & Cloudflare Pages + KV 구조 구축 | Gemini Helium (Medium) | `index.html`, `styles.css`, `app.js`, `functions/**`, `wrangler.toml`, `_redirects`, `README.md` |
| Cloudflare Pages + KV 배포 및 초기 테스트(`efsj5g`) | Claude (Computer Use) | `wrangler.toml` (`a248240`) |
| 1차 디자인·모션 / 코드·보안 교차 검증 및 반영 | Claude Opus 5.6 + Codex GPT-6.3-Astra + Gemini Helium (Medium) | `092bb26` 푸시 완료 |
| **2차 병렬 작업 — API 보안 헤더·OG 메타·README 최신화** | **Codex GPT-6.3-Astra** *(미커밋)* | `functions/api/cards.js`, `functions/api/cards/[id].js`, `functions/c/[id].js`, `README.md` |
| **2차 병렬 작업 — 배포본(`092bb26`) 시각·모션 QA & 개선안 도출** | **Claude Opus 5.6** | 변경 없음 (1280px/375px/`/c/efsj5g` 모두 PASS 확인) |
| **2차 QA 개선안 반영 (`navigator.share`, sticky 카드, placeholder, 답장 버튼 타이밍)** | **Gemini Helium (Medium)** *(미커밋)* | `index.html`, `styles.css`, `app.js`, `HANDOFF.md` |

## 남은 확인 사항
1. 현재 미커밋 변경분(8개 파일) 커밋·푸시 → Cloudflare Pages 자동 재배포
2. 재배포 후 휴대폰 실기기에서 `공유` 버튼(`navigator.share`), sticky 레이아웃, 카톡 OG 미리보기 확인
3. 추후 선택: `1200×630 og:image`, 생성 API 요청 제한, 카드 삭제/공유 취소 기능

## 주의
- `wrangler.toml`의 KV Namespace ID를 임의로 변경하거나 placeholder로 되돌리지 말 것.
- API 토큰, 비밀번호 등 민감 정보는 저장소나 문서에 기록하지 말 것.
