# 01_editorial.md — 에디토리얼 · 미니멀 타이포 카드 레퍼런스

> 조사일: 2026-12-29 / 담당: Claude Opus 5.6
> 기준: `00_integration_plan.md` (한자·낙관·보라 그라데이션·네온·`✦` 금지, 4테마 변수, 3D 플립, 375px, AA, A5 인쇄)

**읽는 법**
- **확인**: 출처 페이지에 적혀 있거나 공개 이미지에서 직접 본 내용.
- **눈대중**: 제품 사진에서 잰 비율. 오차 ±3%p 정도로 볼 것.
- **제안**: 우리 카드에 옮기기 위한 해석. 원작의 사양이 아님. 원작 서체명은 대부분 공개돼 있지 않아 영·한 페어링은 모두 제안임.
- 문구·그림은 복제하지 않고 구조와 비율만 참고한다.

## 1. 한눈에 보기

| # | 레퍼런스 | 지역 | 가져올 것 |
|---|---|---|---|
| 1 | We Made This × Benwells 엽서 | 런던 | 단어 하나로 면을 채우는 크기 |
| 2 | Meine Grafiker "Janus" 신년 카드 | 스위스 촐리콘 | 농담 같은 한 문장 + 1색 + 색칠한 종이 옆면 |
| 3 | Pamela Jeger 신년 카드 2025 | 바젤 | 그림 앞면과 조용한 편지 뒷면의 대비 |
| 4 | Studio 55 Letterpress | 영국 | 굵은 단어 + 두꺼운 밑줄 하나 |
| 5 | The Counter Press 명함 | 런던 | 초대형 활자 ↔ 8pt 활자의 극단적 대비 |
| 6 | TS 파트너즈 연하장 (Choi Jae hee) | 서울 | 한글 인사말을 위아래로 갈라 놓는 중심축 |
| 7 | TS 파트너즈 연하장 (mokhwasil) | 서울 | 끝까지 뻗는 가로선으로 면 나누기 |
| 8 | 오이뮤 엽서 | 서울 | 세로로 긴 판형, 비워 둔 쓰기 면 |

## 2. 레퍼런스 상세

### ① We Made This × Benwells — Greetings / Thanks 엽서 (런던)
- **특징 (확인)**: 인쇄소 홍보용 타이포 엽서. 두 팩에 10종씩이고 카드마다 인쇄 기법과 종이가 다르다. "Ey up", "Howdy", "HOLA"처럼 말투가 있는 단어를 쓴다.
- **앞면 (눈대중)**: 가로형 약 7:5. "Ey up"은 폭의 72%, 높이의 35%. 접지 카드의 "HUG" 면은 폭의 90%, 높이의 76%. "Hello World"는 폭 61%의 가는 글자와 밑줄뿐이다.
- **뒷면 (확인)**: 인쇄 방식과 종이 이름을 적는다. 배치는 공개 이미지에 없음.
- **영·한 페어링 (제안)**: Archivo 800 + Pretendard 700. 굵기를 맞추고 크기만 크게 벌린다.
- **여백·구분선**: 장식선이 없다. 여백은 사방이 비슷하거나 거의 없거나 둘 중 하나다.
- **순수 CSS**: `.card-scene { container-type: inline-size }` 후 글자 크기를 `cqw`로 지정해 카드 폭에 비례시킨다.
- **AI티 피하기**: 숫자를 "적당히 크게" 두지 않는다. 면을 채우거나 아주 작게 쓴다.

### ② Meine Grafiker — "Janus" 신년 카드 (스위스 촐리콘)
- **특징 (확인)**: A6(105×148mm), 600g/m² 종이, 네온 오렌지 1색 레터프레스, 옆면까지 같은 오렌지로 칠함, 300장 한정. 문구는 "NEW YEAR? YES, PLEASE!".
- **앞면 (눈대중)**: 두 줄 문장이 폭의 74%, 높이의 36%. 위 34%, 아래 31%가 비어 있다. 다른 요소는 없다.
- **뒷면 (확인)**: 글을 쓸 수 있는 면. 인쇄 내용은 표기 없음.
- **영·한 페어링 (제안)**: 굵은 이탤릭 산세리프의 역할을 한글은 기울이지 말고 굵기로 대신한다(Pretendard 800). 한글을 가짜 이탤릭으로 기울이면 획이 무너진다.
- **여백·구분선**: 선 대신 옆면 색이 테두리 역할을 한다.
- **순수 CSS**: `box-shadow: 0 0 0 3px var(--c-accent-text)`로 옆면 색을 표현한다. 레이아웃 크기가 바뀌지 않는다. 네온색은 금지 기준이라 테마 포인트색으로 바꾼다.
- **AI티 피하기**: "Happy New Year" 대신 사람이 할 법한 말을 주인공으로 쓴다.

### ③ Pamela Jeger Branding & Design — 신년 카드 2025 (바젤)
- **특징 (확인)**: 주제는 "단순화". 복잡한 선 그림이 바깥으로 갈수록 조각으로 풀린다. Gmund Cotton Shiny Cream에 오프셋과 레터프레스. 모서리에 숫자와 도형을 둔 트럼프 카드 형식.
- **앞면 (눈대중)**: 세로형 약 5:7. 가운데 원이 폭의 62%. 숫자는 모서리에만 작게 둔다.
- **뒷면 (이미지 확인)**: 크림색 종이에 작은 회색 글. 서명 블록만 아래쪽에 따로 떨어져 있다. 일부만 찍힌 사진이라 전체 비율은 알 수 없음.
- **영·한 페어링 (제안)**: 뒷면은 한 가지 산세리프로 통일하고 서명만 굵게 한다.
- **여백·구분선**: 본문과 서명을 선 없이 빈 공간으로만 나눈다.
- **순수 CSS**: 뒷면 `justify-content: space-between`, 서명 `align-items: flex-end`.
- **AI티 피하기**: 보라색 배경은 금지 기준과 겹치므로 색은 가져오지 않는다. 앞·뒷면의 밀도 차이만 참고한다.

### ④ Studio 55 Letterpress — 단어 카드 (영국)
- **특징 (확인)**: 1915년경의 Arab Crown Folio 인쇄기로 손으로 찍는다. "Sorry!" 엽서는 A6, 350g/m² 양면 이색 Colorplan(앞면 진한 색, 뒷면 흰색), 은색 잉크.
- **앞면 (눈대중, "L'AMOUR." 카드)**: 단어가 폭의 89%, 높이의 45%. 단어와 같은 폭의 두꺼운 밑줄 하나.
- **뒷면 (확인)**: "Sorry!"는 흰 종이. 문구는 표기 없음.
- **영·한 페어링 (제안)**: 굵은 목활자풍 영문에는 붓글씨 한글보다 획이 고른 고딕이 맞는다.
- **여백·구분선**: 선은 하나만, 글자 획만큼 두껍게 쓴다. 연한 회색 실선 여러 개와 정반대다.
- **순수 CSS**: `border-bottom: .06em solid currentColor`. 앞면 `background: var(--c-accent-text)`, 뒷면 `var(--c-bg)`로 이색 종이를 재현한다.
- **AI티 피하기**: 가짜 종이 질감이나 잉크 번짐 필터를 넣지 않는다. 앞·뒷면 색 차이만으로 종이 느낌이 난다.

### ⑤ The Counter Press — 스튜디오 명함 (런던)
- **특징 (확인)**: 이스트엔드의 레터프레스 스튜디오. 엽서가 아닌 명함이지만 크기 대비의 기준으로 넣었다. 형광 오렌지 옆면.
- **앞·뒷면 (확인)**: 한 면은 손으로 짠 8pt Plantin, 다른 면은 큰 목활자. 이미지를 받지 못해 비율은 확인하지 못함.
- **영·한 페어링 (제안)**: 큰 활자 면은 산세리프, 작은 글 면은 13~15px 한글. 한 면에 두 성격을 섞지 않는다.
- **여백·구분선**: 확인 불가. 우리 카드에서는 작은 글 면에 선을 하나만 허용한다.
- **순수 CSS**: 앞면 숫자 `72cqw`, 뒷면 본문 `15px`.
- **AI티 피하기**: 중간 크기 글자를 줄인다. 12·14·16·18·24px가 고르게 늘어선 구성이 템플릿처럼 보인다.

### ⑥ 타이포그래피 서울 TS 파트너즈 — 연하장, Choi Jae hee (서울, 2022)
- **특징 (확인)**: 윤디자인그룹 서체로 만든 신년 엽서 24종 중 하나. 흰 바탕에 "2022년 새해", 호랑이 얼굴, "많이 받으세요"가 한 축에 놓인다. 얼굴 무늬가 "복" 자리를 대신한다.
- **앞면 (눈대중)**: 2:3 세로형. 윗글은 높이의 21~27%, 그림은 31~69%, 아랫글은 74~79%, 이름은 96% 지점. 글자 폭은 약 41%.
- **뒷면**: 공개 이미지 없음.
- **영·한 페어링 (제안)**: 가는 명조 한글이 주인공, 숫자는 작은 산세리프. 웹에서는 Gowun Batang 400 + Pretendard 600.
- **여백·구분선**: 선이 없고 좌우 여백이 각각 30% 안팎이다.
- **순수 CSS**: 문장은 `word-break: keep-all`, `text-wrap: balance`, `letter-spacing: -0.045em`.
- **AI티 피하기**: 영문을 크게, 한글을 설명처럼 작게 두는 습관을 뒤집는다.

### ⑦ 타이포그래피 서울 TS 파트너즈 — 연하장, mokhwasil (서울, 2022)
- **특징 (확인)**: 크게 잘린 "Happy new year", 검은 가로선, 선으로만 그린 연도 숫자.
- **앞면 (눈대중)**: 3:2 가로형. 가로선이 높이의 약 9%, 21%, 88% 지점에 있다. 글은 선에 바짝 붙고 가운데 칸이 크게 빈다.
- **뒷면**: 공개 이미지 없음.
- **영·한 페어링 (제안)**: 폭이 넓은 영문 산세리프에는 Pretendard 500을 같은 크기로 맞춘다.
- **여백·구분선**: 선 간격이 일정하지 않은 점이 핵심이다. 선은 본문과 같은 검정이다.
- **순수 CSS**: `border-top: 1px solid var(--c-ink)`. 기존의 연한 `--c-line` 대신 잉크색을 쓴다.
- **AI티 피하기**: 원작의 한자와 회색 그라데이션은 기준에 맞지 않아 제외하고 선 구조만 쓴다.

### ⑧ 오이뮤 — 패랭이꽃 엽서 (서울)
- **특징 (확인)**: 92×150mm, 티끌 무늬 종이에 별색 인쇄, 색지 봉투 포함. 시조를 그림으로 옮겼다.
- **앞면 (이미지 확인)**: 흰 테두리 안에 색면. 세로쓰기 한글이 왼쪽 위, 꽃이 오른쪽 아래에 놓인 대각선 구도.
- **뒷면 (이미지 확인)**: 네 모서리의 작은 무늬와 하단 가운데 로고만 있고 나머지는 빈 쓰기 면이다.
- **영·한 페어링 (제안)**: 영문을 거의 쓰지 않는다. 한글 한 벌로 충분하다.
- **여백·구분선**: 뒷면에 줄이 없다. 모서리 장식이 영역을 알려 준다.
- **순수 CSS**: 판형은 `aspect-ratio: 92 / 150`. 다만 긴 메시지를 위해 고정 높이 대신 `min-height`를 유지한다.
- **AI티 피하기**: 낙관 모양과 전통 소재는 금지 기준에 걸리므로 그림은 참고하지 않는다. 뒷면을 채우지 않는 태도만 가져온다.

## 3. 공통 원칙

1. **주인공은 하나.** 숫자, 문장, 그림 중 하나만 크게 쓴다.
2. **앞면과 뒷면의 밀도를 다르게.** 앞이 가득하면 뒤는 조용하게, 앞이 비면 뒤도 선 하나로 끝낸다.
3. **선은 1~2개, 잉크색으로.** 연한 회색 실선을 칸마다 넣지 않는다.
4. **색은 종이 + 잉크 + 포인트 1색.**
5. **현재 기본 카드의 약점도 같이 피한다.** 크림색 배경, 세리프 대형 숫자, 테라코타, 자간 넓힌 대문자 `HAPPY NEW YEAR`의 조합은 AI 생성 디자인에서 자주 보인다. 신규 2종은 이 조합을 반복하지 않는다.

## 4. 추천 후보 2종

| | A. `headline` | B. `sentence` |
|---|---|---|
| 한 줄 설명 | 숫자가 앞면을 꽉 채운 색지 엽서 | 보내는 사람의 한마디가 곧 디자인인 엽서 |
| 근거 | ①②④⑤ | ②③⑥⑦⑧ |
| 앞면 | 포인트색 바탕, `20 / 27` 두 줄 | 종이색 바탕, 왼쪽 위 큰 한글 문장 |
| 뒷면 | 종이색 + 3px 색 테두리 + 굵은 선 1개 | 명조 제목 + 얇은 선 1개 + 오른쪽 아래 서명 |
| 서체 | Archivo 800 + Pretendard | Gowun Batang + Pretendard |
| 어울리는 상대 | 친구, 동료 | 가족, 연인 |

### A. `headline`
```text
앞면 (포인트색 바탕)          뒷면 (종이색, 3px 테두리)
┌──────────────────┐        ┌──────────────────┐
│ ██████  ██████   │        │ To.              │
│   20             │        │ 제목 21px         │
│ ██████  ██████   │ 약 75%  │ 본문 15px         │
│   27             │        │                  │
│                  │        │      (여백)       │
│ 올해도 잘 부탁해요  │        │ 새해 소원          │
│ To. / From.  열기 │ 약 25%  │ ━━━━━━━━━━━━━━━━ │
└──────────────────┘        │ From.       날짜  │
                            └──────────────────┘
```

### B. `sentence`
```text
앞면 (종이색 바탕)            뒷면 (종이색)
┌──────────────────┐        ┌──────────────────┐
│ 올해도 잘          │ 약 30%  │ To.              │
│ 부탁해요           │        │ 제목 (명조)        │
│                  │        │ 본문 15px         │
│     (여백)        │ 약 45%  │                  │
│                  │        │ ──────────────── │
│ 2027             │        │ 새해 소원          │
│ ──────────────── │ 약 25%  │                  │
│ To. / From.  열기 │        │      From. / 날짜 │
└──────────────────┘        └──────────────────┘
```

### CSS 스케치 (기존 HTML 그대로 사용)
폰트 추가:
```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,800&family=Gowun+Batang:wght@400;700&display=swap" rel="stylesheet" />
```
`styles.css` 맨 끝에 추가:
```css
.card-scene { container-type: inline-size; } /* cqw 기준. preserve-3d인 .flip-card에는 걸지 않는다 */

/* ===== A. headline ===== */
.flip-card.design-headline .card-face { border-radius: 2px; border: 0; }
.flip-card.design-headline .card-face--front {
  background: var(--c-accent-text);
  color: var(--c-bg);
  padding: 5cqw;
  gap: 24px;
}
.flip-card.design-headline .cover-top { display: none; }
.flip-card.design-headline .cover-year-block { gap: 5cqw; width: 100%; }
.flip-card.design-headline .cover-year {
  font-family: "Archivo", var(--font-sans);
  font-weight: 800;
  font-stretch: 100%;
  font-size: 72cqw;
  line-height: 0.76;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums lining-nums;
  width: 2.1ch;               /* 두 자리마다 줄바꿈 → 20 / 27 */
  overflow-wrap: anywhere;
  margin-left: -0.03em;       /* 글자 옆 여백 보정 */
  padding-top: 0.04em;
  color: inherit;
}
.flip-card.design-headline .cover-sub { font-size: 17px; font-weight: 600; color: inherit; }
.flip-card.design-headline .cover-bottom { border-top: 0; padding-top: 0; }
.flip-card.design-headline .cover-meta,
.flip-card.design-headline .cover-meta strong,
.flip-card.design-headline .cover-cta { color: inherit; font-size: 13px; }

.flip-card.design-headline .card-face--back {
  padding: 7cqw;
  box-shadow: 0 0 0 3px var(--c-accent-text), 0 24px 58px rgba(28, 26, 23, 0.1);
}
.flip-card.design-headline .card-to { color: var(--c-ink); }
.flip-card.design-headline .card-title { font-size: 21px; line-height: 1.42; }
.flip-card.design-headline .card-message { font-size: 15px; line-height: 1.78; opacity: 1; }
.flip-card.design-headline .card-wish { border-top: 0; padding-top: 0; }
.flip-card.design-headline .card-foot { border-top: 2px solid var(--c-ink); padding-top: 12px; }

/* ===== B. sentence ===== */
.flip-card.design-sentence .card-face { border-radius: 2px; }
.flip-card.design-sentence .card-face--front { padding: 9cqw 8cqw 7cqw; justify-content: flex-start; }
.flip-card.design-sentence .cover-top { display: none; }
.flip-card.design-sentence .cover-year-block { display: contents; }
.flip-card.design-sentence .cover-sub {
  order: 1;
  max-width: 7.2em;
  font-family: "Gowun Batang", serif;
  font-size: clamp(36px, 12cqw, 53px);
  font-weight: 400;
  line-height: 1.32;
  letter-spacing: -0.045em;
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-wrap: balance;
  color: var(--c-ink);
}
.flip-card.design-sentence .cover-year {
  order: 2;
  margin-top: auto;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  color: var(--c-ink);
}
.flip-card.design-sentence .cover-bottom {
  order: 3;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--c-ink);
  align-items: flex-start;
}
.flip-card.design-sentence .cover-meta strong { font-size: 14px; }

.flip-card.design-sentence .card-face--back { padding: 9cqw 8cqw 7cqw; }
.flip-card.design-sentence .card-to { color: var(--c-muted); font-weight: 500; }
.flip-card.design-sentence .card-title {
  font-family: "Gowun Batang", serif;
  font-size: clamp(22px, 6cqw, 26px);
  font-weight: 700;
  line-height: 1.5;
}
.flip-card.design-sentence .card-message { font-size: 15px; line-height: 1.85; opacity: 1; }
.flip-card.design-sentence .card-wish { border-top: 1px solid var(--c-ink); padding-top: 12px; }
.flip-card.design-sentence .wish-label { color: var(--c-muted); letter-spacing: 0; }
.flip-card.design-sentence .card-foot { border-top: 0; padding-top: 0; flex-direction: column; align-items: flex-end; gap: 3px; }

@media print {
  .flip-card.design-headline .card-face--back,
  .flip-card.design-sentence .card-face--back { padding: 16mm 14mm; box-shadow: none !important; }
}
```

### 적용할 때 필요한 변경
- `app.js`의 `render()`가 `className`을 통째로 다시 쓰므로 `design-${state.design}`을 함께 넣어야 한다.
- 허용 목록에 `headline`, `sentence`를 추가하고, 없거나 모르는 값은 `editorial`로 되돌린다. 서버의 `cards.js`, `[id].js`도 같은 처리가 필요하다.
- 편집 모드는 뒷면만 보여 준다. 두 디자인의 차이는 앞면에서 가장 크므로 디자인 선택 시 앞면 미리보기가 필요하다.
- B는 앞면 한마디가 비면 주인공이 사라진다. 빈 값일 때 기본 문구를 넣는다.

### 검증 결과
앱 사본에 위 CSS를 넣어 Edge로 렌더링했다. 실제 앱 파일은 수정하지 않았다.

| 항목 | 결과 |
|---|---|
| 375px | A·B 앞뒤 모두 가로 넘침 없음 (화이트·미드나잇에서 측정, 나머지 두 테마는 같은 구조를 눈으로 확인) |
| 1280px | 가로 넘침 없음. A 440×651px, B 440×580px |
| 긴 문구 | 28자 한마디와 약 280자 본문에서 잘림 없음. 카드가 아래로 늘어남 |
| 대비 | 포인트색/종이색 5.63~11.2:1, 보조 글자 5.98~7.25:1. 4테마 모두 AA 통과 |
| 인쇄 | A·B 모두 A5 1장 (화이트 테마, 기본 문구) |

**미확인**: 실제 휴대폰, Safari·Firefox, 플립 애니메이션 도중의 모습, 긴 문구 인쇄. A는 기본 카드(580px)보다 71px 높아 디자인을 바꿀 때 높이가 달라진다.

## 5. 출처
- ① https://wemadethis.co.uk/work/benwells-greetings-thanks-postcards/
- ② https://www.meinegrafiker.ch/special-edition/janus.html
- ③ https://pjeger.ch/projekte/neujahrskarte-2025/
- ④ https://holly.co/shop/product/sorry-letterpress-postcard/09a6d540-c07c-481a-bf4b-e53af9938109 · https://holly.co/storefront/s55letterpress
- ⑤ https://incredibletypes.com/the-counter-press-business-cards/
- ⑥⑦ https://typographyseoul.com/%ED%83%80%EC%9E%85%ED%94%8C%EB%A0%88%EC%9D%B4-%EB%A3%A9%EB%B6%81-%EC%9B%94%EA%B0%84-the-ts-1-2022-%EC%9E%84%EC%9D%B8%EB%85%84-%EC%97%B0%ED%95%98%EC%9E%A5/ (CC BY-NC-ND 표기: 이미지 재사용·변형 금지, 구조 참고만)
- ⑧ https://www.29cm.co.kr/products/4239855

**조사 한계**: 조건에 꼭 맞는 한국 독립문구점의 타이포 전용 신년 엽서는 이번 검색에서 충분히 나오지 않았다. 그래서 한국 사례는 디자인 매체의 연하장 기획과 오이뮤로 채웠다. ⑤는 엽서가 아니라 명함이다.
