# 00_integration_plan.md — newyearcard 멀티 디자인 확장 통합 기준

## 현재 구조 제약 & 호환성
- **저장소/배포**: `ferri128/newyearcard` → `https://newyearcard-2027.pages.dev` (`c74d683`)
- **기존 컬러 테마 4종**: `white`(코튼), `butter`(버터), `forest`(포레스트), `midnight`(미드나잇)
- **기존 공유 링크 하위호환**:
  - 기존 6자리(`efsj5g`) 및 현재 8자리 카드에는 `design` 필드가 없음
  - 서버(`functions/api/cards.js`, `[id].js`)와 프론트엔드(`app.js`) 모두 `design`이 없거나 미등록 값이면 기본값 **`"editorial"`**(현재 2027 기본 엽서)로 fallback
- **공통 필수 지원 사항** (모든 신규 디자인 템플릿에 적용):
  1. **3D 엽서 뒤집기** (`card-face--front` ↔ `card-face--back`, `preserve-3d`, `backface-visibility: hidden`)
  2. **모바일 375px ~ 데스크톱 1280px** 깨짐 없음, 가로 넘침 0
  3. **WCAG AA(4.5:1)** 작은 텍스트 명암 대비 통과
  4. **A5 인쇄(`@media print`)**: 뒷면 메시지 영역만 깨끗하게 1장 출력
  5. **순수 HTML/CSS/인라인 SVG** 구현 (대용량 외부 이미지 의존 최소화, 로딩 즉시 렌더링)
  6. **올드함 배제**: 한자(丁未年)·낙관·사극풍·AI 클리셰(보라 그라데이션, 네온 발광, `✦` 남발) 금지

## 목표 조합 UX
- 사용자가 **[① 디자인 템플릿(6~8종)] × [② 컬러 팔레트(4종)]**를 자유롭게 조합 가능
- 특히 사용자 추가 요청 반영:
  - **겨울 분위기** (모던 눈·서리·겨울밤·포근한 온기)
  - **2027 양의 해** (올드한 수묵화 대신 귀엽고 세련된 모던 라인아트/기하학/스칸디나비아풍 양 모티브)
- `POST /api/cards` JSON 본문 상한(UTF-8 4KB) 내에서 `design`은 짧은 영문 슬러그(예: `editorial`, `winter`, `sheep`, `poster`, `ticket`, `stamp`)로 저장
