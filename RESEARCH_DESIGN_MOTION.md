# 2027 신년 카드 디자인 & 모션 리서치 노트

> 작성일: 2026-12-29 새벽  
> 목적: 내일 `newyearcard`를 **올드하지 않으면서도 따뜻하고 감각적인 2027 신년 카드**로 업그레이드하기 위한 디자인·모션 레퍼런스 모음

---

## 1. 2026~2027 모던 엽서·신년 카드 디자인 핵심 트렌드

AI 특유의 매끈하고 뻔한 템플릿(보라 그라데이션, 네온 발광, 3열 둥근 카드)에 대한 반작용으로, 아래 요소들이 가장 세련된 반응을 얻고 있습니다.

### A. 레이아웃 & 무드
- **앞면/뒷면 역할 분리**: 앞면(커버)은 큼직한 **`2027` 타이포 + 최소한의 메타(To/From)**만 남기고 과감히 비우고, 뒷면(본문)을 펼쳤을 때 메시지와 여백이 정돈되게 보이도록 구성
- **촉각적 미니멀리즘(Tactile Minimalism)**: 쨍한 순백(`#FFFFFF`)이나 순검정(`#000000`) 대신 코튼지 같은 **미색(`#FAF7F2`)**, **따뜻한 차콜(`#1C1A17`)**, 아주 얇은 `1px` 구분선과 절제된 그림자로 "들었을 때 묵직한 엽서" 느낌 구현
- **비대칭과 크기 대비(Exaggerated Hierarchy)**: 거대한 숫자(`2027`, `86~98px`)와 아주 작은 캡션(`11~12px`, 자간 넓힘)의 대비로 에디토리얼 잡지 감성 연출

### B. 추천 컬러 팔레트 후보 (기존 3테마 업그레이드용)
| 테마명 | 배경 | 본문 잉크 | 포인트 | 느낌 |
|---|---|---|---|---|
| **코튼 화이트** (추천) | `#FAF7F2` | `#1C1A17` | `#C0512F` (웜 코랄/테라코타) | 순백보다 눈이 편하고 고급 문구점 엽서 느낌 |
| **포레스트 포스트카드** | `#F2F4F0` | `#1B241E` | `#2F5B4F` (딥 세이지) | 차분하고 지적인 연초 카드 느낌 |
| **버터 크림** | `#FBF3DC` | `#231F1A` | `#D95C3A` (선셋 오렌지) | 밝고 친근한 친구·연인용 |
| **에스프레소/미드나잇** | `#141923` | `#F4F5F7` | `#F4C95D` (소프트 골드) | 밤하늘 불빛처럼 따뜻한 다크 카드 |
| **인디고 & 아이보리** *(추가 후보)* | `#F4F1EA` | `#1D2B44` | `#4A6984` (포스탈 블루) | 깔끔한 항공우편/트래블 엽서 무드 |

### C. 타이포그래피 페어링 후보
- **현재 조합**: `Fraunces` (`2027` 숫자) + `Pretendard` (한글/UI)
- **업그레이드 후보 1 (에디토리얼 엣지)**: `Instrument Serif` (날카롭고 세련된 디스플레이 영문) + `Fraunces` Italic (작은 감성 포인트) + `Pretendard` (한글 본문)
- **업그레이드 후보 2 (모던 지오메트릭)**: `Plus Jakarta Sans` (메타 태그·날짜·버튼) + `Fraunces` (`2027`) + `Pretendard` (한글)
  - 참고: `2027` 아래 `Happy New Year`나 `2027. 01. 01` 같은 영문/숫자 메타에 자간(`letter-spacing: 0.08em`)을 살짝 주면 훨씬 정돈돼 보입니다.

---

## 2. 부드럽고 예쁜 모션 & 마이크로 인터랙션 레시피

모든 모션은 **GPU 합성 속성(`transform`, `opacity`)만** 사용하고, 마지막에 `@media (prefers-reduced-motion: reduce)`를 넣어 어지럼증/접근성을 챙깁니다.

### ① Apple 스타일 스프링 이징 (가장 체감 큰 개선!)
기존 기본 `ease` 대신 살짝 튕겼다가 부드럽게 안착하는 커브를 쓰면 훨씬 "쫀득하고 고급스러운" 느낌이 납니다.

```css
:root {
  /* 부드러운 감속 (에디토리얼 슬라이드/페이드용) */
  --ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);

  /* 살짝 오버슈트되는 스프링감 (카드·버튼·호버용) */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  /* 실제 물리 기반 CSS linear() 스프링 (최신 브라우저) */
  --ease-apple-spring: linear(
    0, 0.006, 0.025 2.5%, 0.101 6.1%, 0.224 10.4%,
    0.373 15.1%, 0.536 20.2%, 0.692 25.6%, 0.824 31.4%,
    0.923 37.7%, 0.99 44.5%, 1.025 51.9%, 1.033 60%,
    1.018 70.1%, 1.004 82.1%, 1 100%
  );
}
```

---

### ② 커버 → 본문 **3D 엽서 뒤집기 (Card Flip)** *(현재 단순 페이드 대체 추천)*
현재의 단순 덮개 페이드아웃 대신, **실제 엽서를 앞면(`2027` 커버)에서 뒷면(메시지)으로 쓱 뒤집어 보는 느낌**. 모바일에서도 탭 한 번으로 직관적이고 가장 반응이 좋습니다.

```css
.scene {
  perspective: 1100px;
}

.flip-card {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
}

.flip-card.is-flipped {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.card-face--back {
  transform: rotateY(180deg);
}
```
- **장점**: 별도 오버레이 없이 한 장의 물리적 엽서처럼 자연스럽게 열리고, 언제든 `앞면 보기`로 다시 뒤집어 볼 수 있음!

---

### ③ 본문 텍스트 **블러 + 슬라이드 순차 등장 (Editorial Stagger Reveal)**
카드가 열린 직후 제목 → 본문 → 소원 칩 → 서명이 **0.08초~0.12초 간격**으로 초점이 맞으며 부드럽게 떠오르면 감동이 확 살아납니다.

```css
.reveal-item {
  opacity: 0;
  transform: translateY(14px);
  filter: blur(6px);
  transition:
    opacity 0.7s var(--ease-editorial),
    transform 0.7s var(--ease-editorial),
    filter 0.7s var(--ease-editorial);
}

.is-open .reveal-item {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}

.is-open .reveal-item:nth-child(1) { transition-delay: 0.08s; }
.is-open .reveal-item:nth-child(2) { transition-delay: 0.16s; }
.is-open .reveal-item:nth-child(3) { transition-delay: 0.26s; }
.is-open .reveal-item:nth-child(4) { transition-delay: 0.36s; }
```
*(주의: 너무 과한 blur는 저사양 모바일에서 버벅일 수 있으니 `blur(4px~6px)` 이내로 짧게 사용)*

---

### ④ 마우스/포인터 반응 **은은한 3D 틸트 & 빛반사(Foil Sheen)**
데스크톱에서 마우스를 커버 카드 위에 올리면 카드가 아주 살짝(`±6~8도` 정도만!) 기울고, **진주펄/금박 같은 은은한 광택**이 스쳐 지나가는 효과. (과한 무지개 홀로그램 대신 **화이트/샴페인 골드 계열의 옅은 radial glare**를 쓰면 촌스럽지 않고 고급스러움!)

```css
.cover-card {
  position: relative;
  overflow: hidden;
  transition: transform 0.18s ease-out, box-shadow 0.25s ease;
}

.cover-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: radial-gradient(
    circle at var(--mx, 50%) var(--my, 50%),
    rgba(255, 255, 255, 0.38) 0%,
    transparent 55%
  );
  mix-blend-mode: soft-light;
}

.cover-card:hover .cover-glare {
  opacity: 1;
}
```
```js
coverCard.addEventListener("pointermove", (e) => {
  const r = coverCard.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  coverCard.style.setProperty("--mx", `${x * 100}%`);
  coverCard.style.setProperty("--my", `${y * 100}%`);
  const rx = -(y - 0.5) * 12; // 최대 ±6도 (절제된 틸트)
  const ry = (x - 0.5) * 12;
  coverCard.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
});
coverCard.addEventListener("pointerleave", () => {
  coverCard.style.transform = "";
});
```

---

### ⑤ 열릴 때 **초경량 종이 컨페티 / 반짝이 1회 버스트 (Vanilla Canvas)**
외부 라이브러리 없이 **~50줄의 순수 Canvas 2D**로 카드가 열리는 순간 25~35개의 작은 금박/코랄 종이 조각만 **딱 1회 흩날리고 사라지게** 하면 과하지 않고 기분 좋은 축하감이 생깁니다.
- 상시 떨어지는 루프는 산만하므로 **열릴 때 1회만 터지고 자연 소멸**하도록 설계하는 것이 핵심!
- `pointer-events: none` 필수

---

### ⑥ 접근성 & 성능 안전장치
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 3. 내일 바로 적용 추천 우선순위 (Top 4)

시간 대비 만족도가 가장 높은 순서입니다.

1. **[1순위 · 체감 최고] 3D 엽서 뒤집기 (`rotateY(180deg)`)** + Apple 스타일 이징(`cubic-bezier(0.16, 1, 0.3, 1)`)
   - 현재 단순 덮개 페이드를 실제 앞/뒷면 엽서 뒤집기로 교체
2. **[2순위 · 고급스러움] 열릴 때 텍스트 순차 등장 (Blur + Fade + TranslateY)**
   - 뒷면 메시지(To → 제목 → 본문 → 소원 → From)가 0.1초 간격으로 부드럽게 나타남
3. **[3순위 · 손맛] 커버 카드 절제된 3D 틸트 + 은은한 빛반사** + 열릴 때 **작은 반짝이/컨페티 1회 버스트**
4. **[4순위 · 색감 다듬기] 화이트 테마를 순백(`#FFFFFF`) 대신 코튼 오프화이트(`#FAF7F2`)로 미세 조정** + `포레스트(세이지)` 또는 `인디고 포스탈` 테마 1개 추가

## 4. 함께 확인하면 좋은 남은 점검 항목
- 휴대폰 실기기에서 **`https://newyearcard-2027.pages.dev/c/efsj5g`** 열람 & 카카오톡 OG 미리보기 확인
- `app.js`의 `a839bd3` 수정 후 **새 링크 첫 진입 시 커버가 먼저 뜨는지** 재확인
- 원하면 `이미지 저장(PNG)` 버튼도 추가해 카톡 사진 전송까지 지원 가능

---

## 참고 출처
- Editorial minimal typography & warm stationery palettes (Open-Design / BarnImages)
- Apple-style spring easing via `cubic-bezier(0.34, 1.56, 0.64, 1)` & CSS `linear()` (Chrome / Motion.dev)
- Pure CSS 3D card flip with `perspective` & `backface-visibility` (DeSandro / PureCSS)
- Lightweight canvas confetti & 3D foil glare pointer tracking
- 2026~2027 Korean postcard/typography trend: Human Craft & Tactile Minimalism
