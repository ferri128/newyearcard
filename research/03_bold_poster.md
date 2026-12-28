# 2027 신년 엽서 디자인 조사 — 볼드 포스터와 바우하우스 기하학

**먼저 적용할 안은 A ‘20 / 27’이다.** 기존 표지의 한 줄 연도를 두 줄로 쌓아 작은 화면에서도 숫자가 크게 보인다. B ‘첫 해’는 원과 삼각형을 조합해 새해 첫 일출을 표현한다. 두 안 모두 연도와 인사말은 실제 텍스트로 남기고 장식만 CSS로 그린다.

## 레퍼런스 7건

왼쪽 링크에서 원작을 볼 수 있다. 가운데 열은 작품에서 확인한 특징이고 오른쪽 열은 이 앱을 위한 변형 제안이다. 외부 그림이나 서체 파일을 가져올 필요가 없다.

| 작품·자료 | 눈여겨볼 구성 | 엽서에 옮기는 방법 |
|---|---|---|
| 1. 바실리 칸딘스키, [바우하우스 전시 엽서, 1923 · LACMA](https://collections.lacma.org/object/67802?placeMade=Germany%2C+Weimar) | 원과 사선, 바둑판무늬가 한 화면에서 서로 다른 방향을 만든다. | B의 해와 산을 각각 원과 사선 하나로 줄인다. 패턴을 더할 때는 산 한 칸만 `conic-gradient` 체크로 교체한다. |
| 2. [바이마르 바우하우스 전시 엽서 8점, 1923 · 도록 58쪽](https://static1.squarespace.com/static/5e68e6f8d34bcf00a52fd5a6/t/6463b1a15ed7cc619b1a939f/1684255142322/MCB%2BBauhaus%2B2018.pdf#page=58) | 같은 엽서 규격 안에 원형 문자 구성과 삼각형·원·사각형을 분리한 구성이 공존한다. | B의 두 열을 같은 폭으로 고정한다. 위 두 칸에 걸친 반원과 아래 두 칸의 삼각형이 중앙선에서 만나게 한다. |
| 3. 요제프 뮐러브로크만, [Beethoven, 1955 · Cooper Hewitt](https://www.si.edu/object/beethoven%3Achndm_2019-22-6) | 동심원 일부를 비워 공연 정보를 읽을 공간을 만든다. | A의 숫자 오른쪽에만 원호를 둔다. `radial-gradient(circle at 0 100%, …)`의 색 경계를 겹쳐 선명한 ¼원 두 개를 만든다. |
| 4. 아르민 호프만, [Giselle, 1959 · Plakatarchiv 첫 장](https://plakatarchiv.com/gestalter/Hofmann_Armin_1959-1964/documents/doc1/pdf/full.pdf#page=1) | 왼쪽의 긴 세로 제목과 작은 공연 정보가 오른쪽 무용수 사진을 받쳐 준다. | A에서 연도 두 줄을 왼쪽 축으로 삼고 오른쪽의 움직임은 원호로 표현한다. 한글 인사는 가로로 읽힌다. |
| 5. 빔 크라우얼, [Visuele Communicatie Nederland · Cooper Hewitt](https://www.si.edu/object/visuele-communicatie-nederland-visual-communication-netherlands-stedelijk-museum-amsterdam%3Achndm_2009-13-1) | 세로 막대와 크기가 다른 정방형 활자를 공통 격자에 맞췄다. | A에서 숫자는 `tabular-nums`로 폭을 맞춘다. 상단 라벨, 두 개의 2, 받는 사람의 시작점을 일치시킨다. |
| 6. [2027 종이 오리기 연하장 · Merci Facteur](https://www.merci-facteur.com/cartes/r5-fetes-de-fin-d-annee/r6-cartes-de-voeux/c94-voeux-originale/11030-carte-de-voeux-originale-en-papier-colore/) | 숫자마다 색이 달라지고 상하단의 종이 물결이 연도를 감싼다. | B에서 물결을 아래쪽 산 두 개로 단순화한다. 연도 전체는 잉크색으로 고정하고 해만 강조색으로 띄운다. |
| 7. [2027 기하학 모던 연하장 12종 · BOOTH](https://booth.pm/ja/items/9241215) | 가로쓰기 인사와 손글씨를 덧붙일 점선 칸을 분리한다. 글자 없는 판도 제공한다. | 뒷면의 자유 문장과 소원 영역을 분리한다. 구분선은 선택 항목인 `#cardWishWrap`에 붙여 소원이 없으면 선도 사라지게 한다. |

## 네 테마의 색상 규칙

`#flipCard`의 기존 `theme-*` 클래스에서 변수를 상속한다. 디자인은 별도 `data-design` 속성으로 선택한다. 아래 값은 `styles.css`의 확인용 기록이며 템플릿에 색상 코드를 다시 선언하지 않는다. 괄호는 불투명한 배경 대비 비율로 소수 둘째 자리까지 계산했다.

| 테마 | 종이 `--c-bg` | 문자·구조선 `--c-ink` | 도형 `--c-accent` | 작은 강조문 `--c-accent-text` |
|---|---|---|---|---|
| white | #faf7f2 | #1c1a17 (16.25) | #c0512f (4.41) | #a8431f (5.63) |
| butter | #fbf3dc | #231f1a (14.78) | #d95c3a (3.42) | #a83c22 (5.68) |
| forest | #f1f4f0 | #1b241e (14.37) | #2f5b4f (6.94) | #2f5b4f (6.94) |
| midnight | #141923 | #f4f5f7 (16.14) | #f4c95d (11.20) | #f4c95d (11.20) |

- 종이와 도형 사이의 빈틈은 `--c-bg`, 연도·인사·본문은 `--c-ink`, 해·원호·장식선은 `--c-accent`를 쓴다. forest에서는 두 짙은 면 사이로 종이가 보이게 한다. midnight에서도 같은 규칙으로 해가 금색이 된다.
- 작은 글자의 목표 대비는 4.5∶1이다. white와 butter에서는 강조색 원값이 이 기준에 미달한다. 열기 안내에는 기존 `var(--c-accent-text, var(--c-ink))`를 쓰고 모든 글자를 종이 위에 놓는다.

## 공통 적용 지점

현재 `.card-scene`의 최대 폭은 440px이다. 기존 스타일 뒤에 공통 스케치와 해당 후보의 CSS를 붙이는 전제다. `#coverFace`와 `#card`의 겹침, 회전, 클릭 처리, 편집용 ID는 유지한다. 폭의 기준은 앞면 내부의 `.cover-year-block`이다. 화면 전용 규칙으로 기존 A5 뒷면 인쇄를 보존한다.

```css
@media screen {
  #flipCard:is([data-design="poster"], [data-design="sunrise"]) {
    .cover-year-block { width: 100%; min-width: 0; container-type: inline-size; }
    .cover-year {
      font-family: Arial, system-ui, sans-serif;
      font-weight: 900; font-variant-numeric: tabular-nums;
      color: var(--c-ink); letter-spacing: -.055em; line-height: .9;
    }
    .cover-sub, .cover-meta { color: var(--c-ink); overflow-wrap: anywhere; min-width: 0; }
    .cover-cta { color: var(--c-accent-text, var(--c-ink)); }
    .card-face { background-color: var(--c-bg); color: var(--c-ink); }
  }
}
```

적용 후 375px·1280px에서 네 테마를 바꿔 보며 긴 이름과 열기 안내가 겹치지 않는지, 소원을 비워도 뒷면 간격이 자연스러운지 확인한다. 뒤집기 전후 가로 스크롤과 A5 인쇄 미리보기의 페이지 수도 확인한다. 아래는 구현용 스케치이며 브라우저 실측 전이다.

## 추천 1 · 20 / 27 — 스위스 숫자 포스터 (`poster`)

**앞면** 상단에는 작은 Happy New Year, 중앙 왼쪽에는 두 줄 연도, 오른쪽 아래에는 첫날의 파동을 닮은 원호를 둔다. 아래로 한글 인사와 수신인·발신인·열기 안내가 이어진다. 기존 `.cover-year`의 내용만 `<span>20</span><span>27</span>`으로 나눈다. 원호는 빈 가상 요소다.

**뒷면** 수신인 위의 굵은 선이 앞면의 왼쪽 축을 잇는다. 제목과 메시지를 왼쪽에 맞추고 소원·서명·날짜는 기존 하단 그룹에 둔다. 연도를 다시 크게 쓰지 않는다.

```css
@media screen {
  #flipCard[data-design="poster"] {
    .cover-year {
      display: grid; grid-template-columns: 60% 40%;
      font-size: min(47cqi, 148px);
    }
    .cover-year > span { grid-column: 1; }
    .cover-year::after {
      content: ""; grid-area: 2 / 2; align-self: end;
      width: 100%; aspect-ratio: 1;
      background: radial-gradient(circle at 0 100%,
        transparent 24%, var(--c-accent) 24% 39%, transparent 39% 51%,
        var(--c-accent) 51% 69%, transparent 69%);
    }
    .cover-bottom, .card-body-wrap {
      border-top: 4px solid var(--c-ink); padding-top: 14px;
    }
    .card-title { text-align: left; font-weight: 800; }
  }
}
```

## 추천 2 · 첫 해 — 바우하우스 일출 (`sunrise`)

**앞면** 상단 라벨 아래, 기존 `.cover-year` 바로 앞에 `<span class="sun-art" aria-hidden="true"><i></i><i></i></span>`을 넣는다. 위쪽 반원의 지름과 아래 두 산의 전체 폭을 맞춘다. 산 사이의 여백은 연도 중앙으로 시선을 이끈다. 한 줄 2027, 인사말, 하단 열기 영역을 유지한다.

**뒷면** 수신인 앞에 같은 해를 작은 원으로 한 번만 반복한다. 제목과 본문은 종이 위에 그대로 두고 소원 위 점선으로 편지와 추신을 구분한다. 서명과 날짜는 맨 아래에 둔다.

```css
@media screen {
  #flipCard[data-design="sunrise"] {
    .sun-art {
      display: grid; width: min(72cqi, 204px); aspect-ratio: 1;
      grid-template: 1fr 1fr / 1fr 1fr; gap: 4px; align-self: center;
      background: var(--c-bg);
    }
    .sun-art::before {
      content: ""; grid-column: 1 / -1;
      border-radius: 50% 50% 0 0 / 100% 100% 0 0;
      background: var(--c-accent);
    }
    .sun-art i {
      background: var(--c-ink);
      clip-path: polygon(0 100%, 100% 0, 100% 100%);
    }
    .sun-art i + i { clip-path: polygon(0 0, 100% 100%, 0 100%); }
    .cover-year { font-size: min(39cqi, 116px); text-align: center; }
    .cover-sub { text-align: center; }
    .card-to::before {
      content: ""; display: inline-block; width: .8em; height: .8em;
      margin-inline-end: .5em; border-radius: 50%; background: var(--c-accent);
    }
    #cardWishWrap { border-top: 2px dotted var(--c-ink); padding-top: 12px; }
  }
}
```
