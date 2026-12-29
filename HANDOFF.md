# HANDOFF.md — newyearcard (2027 신년 인사 카드)

## 현재 상태
- **배포 URL**: `https://newyearcard-2027.pages.dev` (`c98b0fe` 배포 완료, Astra 재비판 P1/P2/P3 마무리 수정 커밋·푸시 예정)
- **저장소**: `https://github.com/ferri128/newyearcard` (`main` 푸시 시 Cloudflare Pages 자동 배포)
- **로컬 경로**: `C:\Users\wh070\Desktop\paseo\newyearcard`
- **KV 저장소**: `newyearcard-kv` (`CARDS_KV` 바인딩 — Production / Preview 모두 연결)
  - Namespace ID: `0f13a5b97dc34c97bc01ea50d7260b88` (`wrangler.toml` 반영 완료)

## 작업 이력 (담당 모델)
| 작업 항목 | 담당 모델 | 변경 파일 |
|---|---|---|
| 초기 모던 카드 & Cloudflare Pages + KV 구조 구축 | Gemini Helium (Medium) | `index.html`, `styles.css`, `app.js`, `functions/**`, `wrangler.toml`, `_redirects`, `README.md` |
| Cloudflare Pages + KV 배포 및 초기 테스트(`efsj5g`) | Claude (Computer Use) | `wrangler.toml` (`a248240`) |
| 1차 교차 검증 & 반영 (3D 플립·명암·모바일·컨페티·API 하드닝) | Claude Opus 5.6 + Codex GPT-6.3-Astra + Gemini Helium (Medium) | `092bb26` 푸시 완료 |
| 2차 QA & API 보안 헤더·OG 메타·`README.md`·`navigator.share` | Claude Opus 5.6 + Codex GPT-6.3-Astra + Gemini Helium (Medium) | `c74d683` 푸시 완료 |
| **디자인 리서치 5개 트랙 (총 33개 레퍼런스)** | Opus 5.6 · Sonnet 5.6 · GPT-6.3-Astra · Gemini Pro · Gemini Helium (Medium) | `research/00~04_*.md` *(미커밋)* |
| **9종 디자인 API `design` 필드 지원 + 하위호환(`editorial`)** | **Codex GPT-6.3-Astra** *(미커밋)* | `functions/api/cards.js`, `functions/api/cards/[id].js` |
| **8종 신규 카드 디자인 스타일 (`designs.css`) + Edge 375px/PDF 검증** | **Claude Sonnet 5.6** *(미커밋)* | `designs.css` |
| **9종 디자인 선택 UI·인라인 SVG·실시간 앞면 비교 UX 통합** | **Gemini Helium (Medium)** | `index.html`, `styles.css`, `app.js`, `HANDOFF.md` (`27f7676` 푸시 완료) |
| **9종 디자인별 맞춤 모션 의견 수집 (3사 비교)** | **Claude Opus 5.6 · Codex GPT-6.3-Astra · Gemini Helium (Medium)** | 변경 없음 (리뷰 보고) |
| **9종 디자인별 맞춤 모션 구현** (`--flip-ms`, 시그니처 1동작, 파티클 분기, 틸트/글레어/블러 절제) | **Gemini Helium (Medium)** | `styles.css`, `designs.css`, `app.js`, `HANDOFF.md` (`e3a0521` 푸시 완료) |
| **모션 체감 부족 원인 진단 & 개선안 도출 (3사 비교)** | **Claude Opus 5.6 · Codex GPT-6.3-Astra · Gemini Helium (Medium)** | 변경 없음 (리뷰 보고) |
| **모션 V2 체감 강화 + PDF/인쇄 제거** (`builder` 3D 플립, 들림/원근 880px, 복귀 타이밍 수정, 시그니처 2.5~4배, 눈/파티클 강화) | **Gemini Helium (Medium)** | `index.html`, `styles.css`, `designs.css`, `app.js`, `HANDOFF.md` (`d4cb17f` 푸시 완료) |
| **전환 모션 & 추가 컬러 4종 병렬 설계** | **Claude Opus 5.6 · Codex GPT-6.3-Astra** | 변경 없음 (리뷰 보고) |
| **원터치 양면 토글 플립 + “집어 들어 넘기기” WAAPI + 컬러 4종 추가(총 8종)** | **Gemini Helium (Medium)** | `index.html`, `styles.css`, `designs.css`, `app.js`, `functions/api/cards.js`, `HANDOFF.md` (`264be19` 푸시 완료) |
| **9종 고유 전환 궤적 2라운드 토론 합의** | **Claude Opus 5.6 · Codex GPT-6.3-Astra** | 변경 없음 (리뷰 보고) |
| **`DESIGN_MOTION` 단일 테이블 + WAAPI 단일 시계 + 9종 고유 전환 궤적 구현** | **Gemini Helium (Medium)** | `styles.css`, `app.js`, `HANDOFF.md` (`1e79f24` 푸시 완료) |
| **3사 비판 리뷰 (디자인/UX · 엔지니어링/보안 · 모바일/바이럴)** | **Claude Opus 5.6 · Codex GPT-6.3-Astra · Gemini Pro** | 변경 없음 (리뷰 보고) |
| **1차 패치 (플립 큐 상태 분리, OG 개인정보 보호, SSR 초기 데이터 주입, 다크 양 대비, 듀얼 톤 스와치, 폰트·카피·문서 정리)** | **Gemini Helium (Medium)** | `index.html`, `styles.css`, `designs.css`, `app.js`, `functions/api/cards.js`, `functions/c/[id].js`, `README.md`, `HANDOFF.md` (`9727b15` 푸시 완료) |
| **2차 패치 구현 (테마별 `og:image` 8종 PNG, Canvas 엽서/9:16 스토리 저장, `localStorage` 임시저장/최근 기록, 본문 유지 보내기, 디자인 썸네일, 프리셋 확인창, IP 해시 레이트 리밋/선택적 Turnstile)** | **Gemini Helium (Medium)** | `og/*.png`, `index.html`, `styles.css`, `app.js`, `functions/api/cards.js`, `functions/c/[id].js` |
| **2차 패치 병렬 교차 검증** | **Claude Opus 5.6 (디자인/UX/접근성) · Codex GPT-6.3-Astra (엔지니어링/보안)** | 변경 없음 (리뷰 보고) |
| **교차 검증 지적 사항 반영 (Canvas 동적 줄바꿈·높이 자동 맞춤·9종 앞면 모티프·소원 겹침 수정, `localStorage` 검증/동일 출처 URL 재구성, 초안 덮어쓰기 방지, 모바일 40px 터치 영역, 문서 주의사항 명시)** | **Gemini Helium (Medium)** | `styles.css`, `app.js`, `README.md`, `HANDOFF.md` (`11caaaa` 푸시 완료) |
| **앞→뒤 시그니처 퇴장 모션 7종 설계·구현·헤드리스 검증** (`headline`, `winter`, `sheep`, `sunrise`, `ticket`, `sentence`, `stamp` + Astra 가드레일 3건 반영) | **Claude Opus 5.6 (High)** | `designs.css`, `app.js` |
| **퇴장 모션 병렬 기술 가드레일 검토** (`sunrise` Safari `pseudoElement`, 입장·퇴장 충돌, 예외 격리, 체크리스트) | **Codex GPT-6.3-Astra** | 변경 없음 (리뷰 보고) |
| **`316a7cc` 심층 비판** (140건 모의 실행, 베지어 역산, 8테마 대비, Top 8 지적) | **Codex GPT-6.3-Astra (High)** | 변경 없음 (리뷰 보고) |
| **Astra Top 8 수정·헤드리스 검증** (통합 취소, 90° 전 즉시 되감기, 복귀 깜빡임 제거, `sentence` 복제 레이어, 720~960ms 단축·90° 자동 산출·그림자 연동, `winter` 2겹 눈·`.face-shade`, `sunrise` 독립 해·`ticket` 진행형 절취선, 접근성/저장 면 분리, 동적 `prefers-reduced-motion`) | **Claude Opus 5.6 (High)** | `app.js`, `designs.css`, `index.html`, `styles.css` (`c98b0fe` 푸시 완료) |
| **`c98b0fe` 재비판 및 252건 상태 전환 모의 실행** (조건부 배포 판정, P1/P2/P3 잔여 이슈 도출) | **Codex GPT-6.3-Astra (High)** | 변경 없음 (리뷰 보고) |
| **재비판 P1/P2/P3 마무리 수정** (되감기 단일 시간축 `plan.ms` 동기화, 키보드 포커스 복구, 이미지 저장 전체 스냅샷, `winter` 대비·뒷면 눈 완화, `sunrise` 상단 문구 페이드, `ticket` 실패 롤백·`hold` 재설정) | **Gemini Neon (High)** | `app.js`, `designs.css` |

## 9종 디자인 × 8컬러 (총 72조합)
- 디자인: `editorial`(기본), `headline`(20/27 색지), `sentence`(고운바탕 한 문장), `winter`(창가의 밤·눈), `sheep`(구름 양·니트 띠), `poster`(스위스 포스터), `sunrise`(바우하우스 첫 해), `ticket`(2027 보딩패스), `stamp`(항공엽서·우표·소인)
- 컬러: `white`(코튼), `butter`(버터), `camellia`(동백), `latte`(라떼), `forest`(포레스트), `glacier`(살얼음), `wine`(뱅쇼), `midnight`(미드나잇)

## 남은 확인 사항
1. 재배포 후 실제 브라우저·휴대폰(카카오톡·인스타 인앱)에서 8종 `og:image`, Canvas 엽서/스토리 저장(앞면·편지 면), 임시저장·최근 보낸 카드·본문 유지 흐름 확인
2. (선택) 실제 Turnstile 위젯 연결 또는 Cloudflare WAF Rate Limiting 규칙 추가 (현재 `TURNSTILE_SECRET_KEY` 미설정 상태 유지 필수)

## 주의
- **배포 자동화 승인됨 (newyearcard 한정)**: 사용자 요청으로 `newyearcard` 프로젝트 변경분은 작업 완료 후 별도 확인 없이 커밋·푸시하여 Cloudflare Pages 자동 재배포 진행.
- `wrangler.toml`의 KV Namespace ID를 임의로 변경하거나 placeholder로 되돌리지 말 것.
- API 토큰, 비밀번호 등 민감 정보는 저장소나 문서에 기록하지 말 것.
