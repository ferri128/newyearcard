(() => {
  "use strict";

  const PRESETS = {
    warm: {
      to: "To. 소중한 사람에게",
      subline: "올해도 잘 부탁해요",
      title: "따뜻하고 기분 좋은 일만\n가득한 한 해가 되길 바라요",
      message:
        "지난 한 해 동안 함께 웃고 고마웠던 순간들이 정말 많았어요. 2027년에는 바라던 일들이 하나씩 기분 좋게 이루어지고, 매일이 조금 더 가볍고 행복했으면 좋겠습니다.",
      wish: "건강하고, 자주 웃고, 하고 싶은 일 다 해보기!",
    },
    friend: {
      to: "To. 나의 친구에게",
      subline: "2027년도 재밌게 보내자",
      title: "올해도 우리\n더 자주 보고 더 많이 웃자",
      message:
        "작년에도 네 덕분에 진짜 많이 웃었어. 힘들 때도 별일 아닌 것처럼 같이 넘겨줘서 고마워! 2027년엔 좋은 일만 가득하고, 맛있는 거 먹으러 자주 만나자.",
      wish: "여행 한 번, 맛있는 저녁 열 번, 걱정 제로!",
    },
    family: {
      to: "To. 사랑하는 가족에게",
      subline: "늘 고맙고 사랑해요",
      title: "올해도 건강하고\n웃을 일 가득하길 바라요",
      message:
        "언제나 든든하게 응원해주고 곁에 있어줘서 정말 고마워요. 2027년에는 아프지 말고 편하게 지내시고, 다 같이 모여 웃는 날이 더 많았으면 좋겠어요.",
      wish: "온 가족 모두 건강하고 평안하기",
    },
    work: {
      to: "To. 소중한 동료에게",
      subline: "올 한 해도 고마웠어요",
      title: "새해 복 많이 받으시고\n멋진 2027년 보내세요",
      message:
        "작년 한 해 같이 일하면서 많이 배우고 도움받았습니다. 2027년에도 건강 잘 챙기시고, 하시는 일마다 기분 좋은 결과와 여유가 함께하길 응원할게요.",
      wish: "원하는 일도, 쉬는 시간도 넉넉한 한 해",
    },
    lover: {
      to: "To. 내가 제일 좋아하는 사람",
      subline: "올해도 함께라서 좋아",
      title: "2027년의 시작을\n너랑 맞이해서 행복해",
      message:
        "작년 내내 내 하루를 제일 따뜻하게 만들어줘서 고마워. 올해도 서두르지 않고 우리 속도로, 오래 기억할 좋은 추억들 많이 만들어가자.",
      wish: "사계절 내내 같이 웃으며 보내기",
    },
  };

  const VALID_THEMES = new Set([
    "white",
    "butter",
    "forest",
    "midnight",
    "camellia",
    "glacier",
    "latte",
    "wine",
  ]);
  const DARK_THEMES = new Set(["midnight", "wine"]);
  const VALID_DESIGNS = new Set([
    "editorial",
    "headline",
    "sentence",
    "winter",
    "sheep",
    "poster",
    "sunrise",
    "ticket",
    "stamp",
  ]);
  /* Per-design motion & restrained particle config (3-model consensus) */
  /* Unified per-design flip choreography (3-model debate consensus: Opus · Astra · Gemini)
     Single WAAPI clock drives rotateY, cardLift, floor shadow & paper shade together. */
  const DESIGN_MOTION = {
    editorial: {
      ms: 900,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.6, 0, 0.2, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(0,${3 * k}px,0) scale(${1 - 0.014 * k}) rotateX(${1.5 * k}deg) rotateZ(0deg)`, offset: 0.14 },
        { transform: `translate3d(0,${-24 * k}px,${56 * k}px) scale(${1 + 0.04 * k}) rotateX(${5 * k}deg) rotateZ(${-1.2 * k}deg)`, offset: 0.44 },
        { transform: `translate3d(0,${-5 * k}px,${12 * k}px) scale(${1 + 0.01 * k}) rotateX(${1 * k}deg) rotateZ(${0.3 * k}deg)`, offset: 0.8 },
        { transform: `translate3d(0,${2 * k}px,0) scale(${1 - 0.004 * k}) rotateX(0deg) rotateZ(0deg)`, offset: 0.92 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
    headline: {
      ms: 650,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.75, 0, 0.15, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(0,${4 * k}px,0) scale(${1 - 0.02 * k}) rotateX(0deg) rotateZ(0deg)`, offset: 0.14 },
        { transform: `translate3d(0,${-18 * k}px,${64 * k}px) scale(${1 + 0.045 * k}) rotateX(${4 * k}deg) rotateZ(${-1 * k}deg)`, offset: 0.46 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
    sentence: {
      ms: 1050,
      turnFrames: (a, b) => {
        const mid = (a + b) / 2;
        return [
          { transform: `rotateY(${a}deg)`, easing: "ease-out", offset: 0 },
          { transform: `rotateY(${mid - 10}deg)`, easing: "linear", offset: 0.34 },
          { transform: `rotateY(${mid + 10}deg)`, easing: "ease-in-out", offset: 0.56 },
          { transform: `rotateY(${b}deg)`, offset: 1 },
        ];
      },
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(${-10 * k}px,${-16 * k}px,${38 * k}px) scale(${1 + 0.025 * k}) rotateX(${3 * k}deg) rotateZ(${-2.8 * k}deg)`, offset: 0.45 },
        { transform: `translate3d(${-4 * k}px,${-8 * k}px,${16 * k}px) scale(${1 + 0.01 * k}) rotateX(${1 * k}deg) rotateZ(${-1 * k}deg)`, offset: 0.72 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
    winter: {
      ms: 1000,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.55, 0, 0.25, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(${10 * k}px,${-28 * k}px,${42 * k}px) scale(${1 + 0.03 * k}) rotateX(${4 * k}deg) rotateZ(${-3 * k}deg)`, offset: 0.36 },
        { transform: `translate3d(${-6 * k}px,${-16 * k}px,${22 * k}px) scale(${1 + 0.015 * k}) rotateX(${2 * k}deg) rotateZ(${2 * k}deg)`, offset: 0.68 },
        { transform: `translate3d(${2 * k}px,${-4 * k}px,${4 * k}px) scale(1) rotateX(0deg) rotateZ(${-0.8 * k}deg)`, offset: 0.88 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
    sheep: {
      ms: 850,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.45, 0, 0.25, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(0,${7 * k}px,0) scale(${1 + 0.03 * k},${1 - 0.04 * k}) rotateX(${2 * k}deg) rotateZ(0deg)`, offset: 0.14 },
        { transform: `translate3d(0,${-38 * k}px,${54 * k}px) scale(${1 + 0.045 * k},${1 + 0.045 * k}) rotateX(${7 * k}deg) rotateZ(${-2.5 * k}deg)`, offset: 0.44 },
        { transform: `translate3d(0,${4 * k}px,0) scale(${1 + 0.03 * k},${1 - 0.03 * k}) rotateX(0deg) rotateZ(0deg)`, offset: 0.78 },
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
    poster: {
      ms: 720,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.7, 0, 0.2, 1)", offset: 0 },
        { transform: `rotateY(${b + 3}deg)`, easing: "ease-out", offset: 0.82 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1)", offset: 0 },
        { transform: `translate3d(0,${-8 * k}px,${58 * k}px) scale(${1 + 0.035 * k})`, offset: 0.44 },
        { transform: "translate3d(0,0,0) scale(1)", offset: 1 },
      ],
    },
    sunrise: {
      ms: 960,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.55, 0, 0.2, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg)", offset: 0 },
        { transform: `translate3d(0,${-34 * k}px,${48 * k}px) scale(${1 + 0.04 * k}) rotateX(${7 * k}deg)`, offset: 0.44 },
        { transform: `translate3d(0,${-30 * k}px,${40 * k}px) scale(${1 + 0.03 * k}) rotateX(${5 * k}deg)`, offset: 0.62 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg)", offset: 1 },
      ],
    },
    ticket: {
      ms: 700,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.65, 0, 0.2, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(${-6 * k}px,0,0) scale(0.99) rotateZ(${-1 * k}deg)`, offset: 0.14 },
        { transform: `translate3d(${22 * k}px,${-12 * k}px,${36 * k}px) scale(${1 + 0.025 * k}) rotateZ(${3 * k}deg)`, offset: 0.46 },
        { transform: `translate3d(${-2 * k}px,0,0) scale(1) rotateZ(0deg)`, offset: 0.86 },
        { transform: "translate3d(0,0,0) scale(1) rotateZ(0deg)", offset: 1 },
      ],
    },
    stamp: {
      ms: 880,
      turnFrames: (a, b) => [
        { transform: `rotateY(${a}deg)`, easing: "cubic-bezier(0.5, 0, 0.2, 1)", offset: 0 },
        { transform: `rotateY(${b}deg)`, offset: 0.62 },
        { transform: `rotateY(${b}deg)`, offset: 1 },
      ],
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: `translate3d(${6 * k}px,${-30 * k}px,${52 * k}px) scale(${1 + 0.05 * k}) rotateX(${6 * k}deg) rotateZ(${3.5 * k}deg)`, offset: 0.54 },
        { transform: `translate3d(${4 * k}px,${-32 * k}px,${54 * k}px) scale(${1 + 0.052 * k}) rotateX(${6 * k}deg) rotateZ(${3.5 * k}deg)`, offset: 0.64 },
        { transform: `translate3d(0,${5 * k}px,0) scale(${1 - 0.02 * k}) rotateX(0deg) rotateZ(0deg)`, offset: 0.79 },
        { transform: `translate3d(0,${-2 * k}px,0) scale(1.005) rotateX(0deg) rotateZ(0deg)`, offset: 0.9 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
    },
  };

  /* Front -> back signature exits.
     ms   : total duration, lead included
     lead : ms the front stays readable before the main turn starts
     lift : optional card trajectory (offsets relative to `ms`); default = the design's own lift after the lead
     play : element choreography. Everything added through ctx is undone by clearSignatureExit().
     The 90deg pass is never hard-coded: planFlight() solves it from the turn curve. */
  const SIGNATURE_EXIT = {
    /* 20 / 27 recoil a touch, then split apart like a curtain while the card is already turning */
    headline: {
      ms: 720,
      lead: 140,
      play: ({ add, one, crossMs }) => {
        [["first", -1], ["last", 1]].forEach(([pos, dir]) => {
          add(one(`.cover-year > span:${pos}-child`), [
            { transform: "translateX(0%) skewX(0deg)", easing: "ease-out", offset: 0 },
            { transform: `translateX(${-2.5 * dir}%) skewX(${1 * dir}deg)`, easing: "cubic-bezier(0.55, 0, 0.4, 1)", offset: 0.2 },
            { transform: `translateX(${90 * dir}%) skewX(${-3 * dir}deg)`, offset: 1 },
          ], { duration: crossMs });
        });
      },
    },

    /* The sentence is "read out": words lift gently off the paper, on a copy of the text */
    sentence: {
      ms: 920,
      lead: 240,
      play: ({ add, copySubline }) => {
        const words = copySubline();
        const each = 250; // all gone by ~400ms, before the card is too steep to read
        const step = Math.min(60, 150 / Math.max(1, words.length - 1));
        words.forEach((word, i) => {
          add(word, [
            { opacity: 1, transform: "translateY(0px)" },
            { opacity: 0, transform: "translateY(-18px)" },
          ], { duration: each, delay: i * step, easing: "cubic-bezier(0.4, 0, 0.7, 1)" });
        });
      },
    },

    /* Night falls, the window lights up and two sheets of snow pass behind the text */
    winter: {
      ms: 940,
      lead: 260,
      play: ({ add, one, all, spawn, crossMs }) => {
        const nightMs = 180;
        const isDark = DARK_THEMES.has(state.theme);
        const inkColor = getComputedStyle(one(".cover-year")).color;
        const inks = all(".cover-top, .cover-year, .cover-sub, .cover-meta, .cover-meta strong, .cover-cta")
          .map((el) => [el, "#fffaf0", false])
          .concat([[one(".art-winter"), "#f4c95d", true]])
          .map(([el, to, isArt]) => [el, getComputedStyle(el).color, to, isArt]);
        /* Brisk twilight curve passes rapidly through mid-grey so text never lingers at low contrast */
        add(spawn("exit-night"), [
          { opacity: 0, offset: 0 },
          { opacity: 0.18, offset: 0.36 },
          { opacity: 0.86, offset: 0.48 },
          { opacity: 1, offset: 1 },
        ], { duration: nightMs });
        /* On light themes, muted/accent inks deepen to primary ink before stepping to cream at twilight crossover */
        inks.forEach(([el, from, to, isArt]) => {
          if (isArt) {
            add(el, [
              { color: from, offset: 0 },
              { color: from, offset: 0.43 },
              { color: to, offset: 0.43 },
              { color: to, offset: 1 },
            ], { duration: nightMs });
          } else if (isDark) {
            add(el, [
              { color: from, offset: 0 },
              { color: to, offset: 0.43 },
              { color: to, offset: 1 },
            ], { duration: nightMs });
          } else {
            add(el, [
              { color: from, offset: 0 },
              { color: inkColor, offset: 0.25 },
              { color: inkColor, offset: 0.43 },
              { color: to, offset: 0.43 },
              { color: to, offset: 1 },
            ], { duration: nightMs });
          }
        });

        [["far", 150, -10], ["near", 270, 18]].forEach(([depth, fall, drift]) => {
          add(spawn(`exit-snow exit-snow--${depth}`), [
            { opacity: 0, transform: "translate3d(0px, 0px, 0px)", offset: 0 },
            { opacity: 1, offset: 0.4 },
            { opacity: 1, transform: `translate3d(${drift}px, ${fall}px, 0px)`, offset: 1 },
          ], { duration: crossMs });
        });
        add(spawn("exit-glow", one(".art-winter")), [
          { opacity: 0, transform: "scale(0.7)" },
          { opacity: 1, transform: "scale(1)" },
        ], { duration: 260, easing: "ease-out" });
        add(one(".art-winter"), [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 1, transform: "scale(1.08)" },
        ], { duration: crossMs, easing: "cubic-bezier(0.3, 0, 0.3, 1)" });
      },
    },

    /* Crouch, hop, one full forward roll (it faces left, so counter-clockwise).
       The landing (~320ms) presses the card down and that rebound is what lifts it: one jump, not two. */
    sheep: {
      ms: 960,
      lead: 340,
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", easing: "ease-out", offset: 0.32 },
        { transform: `translate3d(0,${7 * k}px,0) scale(${1 + 0.02 * k},${1 - 0.025 * k}) rotateX(${2 * k}deg) rotateZ(0deg)`, easing: "cubic-bezier(0.3, 0.4, 0.4, 1)", offset: 0.385 },
        { transform: `translate3d(0,${-36 * k}px,${54 * k}px) scale(${1 + 0.045 * k},${1 + 0.045 * k}) rotateX(${6 * k}deg) rotateZ(${-2.5 * k}deg)`, easing: "cubic-bezier(0.45, 0, 0.35, 1)", offset: 0.61 },
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
      play: ({ add, one }) => {
        const time = { duration: 430 };
        add(one(".sheep-hop"), [
          { transform: "translateY(0px) scale(1, 1)", easing: "ease-out", offset: 0 },
          { transform: "translateY(0px) scale(1.08, 0.88)", easing: "cubic-bezier(0.2, 0.6, 0.5, 1)", offset: 0.17 },
          { transform: "translateY(-32px) scale(1, 1)", easing: "cubic-bezier(0.5, 0, 0.8, 0.5)", offset: 0.46 },
          { transform: "translateY(0px) scale(1, 1)", easing: "ease-out", offset: 0.745 },
          { transform: "translateY(0px) scale(1.09, 0.88)", easing: "ease-in-out", offset: 0.85 },
          { transform: "translateY(0px) scale(1, 1)", offset: 1 },
        ], time);
        add(one(".sheep-roll"), [
          { transform: "rotate(0deg)", offset: 0 },
          { transform: "rotate(0deg)", easing: "cubic-bezier(0.35, 0.15, 0.6, 0.9)", offset: 0.19 },
          { transform: "rotate(-360deg)", offset: 0.73 },
          { transform: "rotate(-360deg)", offset: 1 },
        ], time);
        /* ground shadow stays put and only thins out while the sheep is airborne */
        add(one(".sheep-ground"), [
          { opacity: 1, offset: 0 },
          { opacity: 1, offset: 0.17 },
          { opacity: 0.35, offset: 0.46 },
          { opacity: 1, offset: 0.745 },
          { opacity: 1, offset: 1 },
        ], time);
      },
    },

    /* The full disc climbs out from behind the fixed mountains and clears the top edge.
       .sun-sky clips at the horizon, so only .sun-disc ever moves. */
    sunrise: {
      ms: 840,
      lead: 200,
      play: ({ add, one, crossMs }) => {
        /* Fade out top label before the rising sun reaches it to avoid low-contrast overlap */
        add(one(".cover-top"), [
          { opacity: 1, transform: "translateY(0px)", offset: 0 },
          { opacity: 1, transform: "translateY(0px)", easing: "ease-out", offset: 0.06 },
          { opacity: 0, transform: "translateY(-6px)", offset: 0.24 },
          { opacity: 0, transform: "translateY(-6px)", offset: 1 },
        ], { duration: crossMs });
        add(one(".sun-disc"), [
          { transform: "translateY(0%)", easing: "ease-out", offset: 0 },
          { transform: "translateY(3%)", easing: "cubic-bezier(0.45, 0, 0.75, 0.7)", offset: 0.13 },
          { transform: "translateY(-52%)", easing: "cubic-bezier(0.3, 0.35, 0.6, 1)", offset: 0.5 },
          { transform: "translateY(-150%)", offset: 1 },
        ], { duration: crossMs });
      },
    },

    /* The stub (address row + barcode, one sheet) rips right to left, then drops.
       The attached part is .stub-piece clipped from the right; the torn part is a copy clipped from the left.
       Everything is in % of the sheet, so no layout is ever read. */
    ticket: {
      ms: 780,
      lead: 220,
      play: ({ add, one, spawn, copyOf }) => {
        const sheet = one(".stub-piece");
        const stub = one(".cover-stub");
        if (!sheet || !stub) return;
        const TEAR = 240;
        const TOTAL = 520;
        const tear = [[0, 100, 0], [60, 76, 2.5], [130, 46, 3.6], [185, 20, 4.6], [TEAR, 0, 5.5]];

        spawn("exit-hole", stub);
        const torn = spawn("exit-torn", stub);
        const cut = spawn("exit-cut", torn);
        copyOf(sheet, cut);

        const sheetAnim = add(sheet, tear.map(([t, p]) => ({
          clipPath: `inset(-20px ${100 - p}% -4px -20px)`,
          offset: t / TEAR,
        })), { duration: TEAR });
        const cutAnim = add(cut, tear.map(([t, p]) => ({
          clipPath: `inset(-20px -40px -60px ${p}%)`,
          offset: t / TEAR,
        })), { duration: TEAR });

        /* rotates about the current rip point p */
        const pose = (t, p, dx, y, r, easing = "linear") => ({
          transform: `translate(${p + dx}%, ${y}px) rotate(${r}deg) translate(${-p}%, 0px)`,
          easing,
          offset: t / TOTAL,
        });
        const tornAnim = add(torn, [
          ...tear.slice(0, -1).map(([t, p, r]) => pose(t, p, 0, 0, r)),
          pose(TEAR, 0, 0, 0, 5.5, "cubic-bezier(0.45, 0.1, 0.85, 0.7)"),
          pose(TOTAL, 0, 5, 170, 15),
        ], { duration: TOTAL });

        /* If any core tear animation fails, immediately discard overlays and fall back to a clean flip */
        if (!sheetAnim || !cutAnim || !tornAnim) {
          clearSignatureExit();
        }
      },
    },

    /* Postmark is raised and slams onto the stamp (~205ms); the main turn starts 45ms after the hit */
    stamp: {
      ms: 870,
      lead: 250,
      lift: (k) => [
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 0 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", easing: "ease-out", offset: 0.235 },
        { transform: `translate3d(0,${6 * k}px,0) scale(${1 - 0.025 * k}) rotateX(${-2.5 * k}deg) rotateZ(${1.2 * k}deg)`, easing: "cubic-bezier(0.3, 0.3, 0.4, 1)", offset: 0.29 },
        { transform: `translate3d(${5 * k}px,${-31 * k}px,${53 * k}px) scale(${1 + 0.05 * k}) rotateX(${6 * k}deg) rotateZ(${3.5 * k}deg)`, easing: "cubic-bezier(0.5, 0, 0.7, 0.6)", offset: 0.62 },
        { transform: `translate3d(0,${4 * k}px,0) scale(${1 - 0.015 * k}) rotateX(0deg) rotateZ(0deg)`, easing: "ease-out", offset: 0.87 },
        { transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
      play: ({ add, one, spawn }) => {
        const HIT = 205;
        const RING_END = HIT + 240;
        add(one(".postmark-svg"), [
          { opacity: 1, transform: "translateY(0px) rotate(-9deg) scale(1)", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)", offset: 0 },
          { opacity: 0.85, transform: "translateY(-26px) rotate(-24deg) scale(1.5)", easing: "cubic-bezier(0.7, 0, 0.9, 0.4)", offset: 0.46 },
          { opacity: 1, transform: "translateY(0px) rotate(-9deg) scale(0.94)", easing: "ease-out", offset: HIT / 260 },
          { opacity: 1, transform: "translateY(0px) rotate(-9deg) scale(1)", offset: 1 },
        ], { duration: 260 });
        add(one(".stamp-badge"), [
          { transform: "scale(1) rotate(0deg)", easing: "ease-out", offset: 0 },
          { transform: "scale(0.94) rotate(2.5deg)", easing: "ease-out", offset: 0.35 },
          { transform: "scale(1) rotate(0deg)", offset: 1 },
        ], { duration: 160, delay: HIT });
        add(spawn("exit-ring"), [
          { opacity: 0, transform: "scale(0.85)", offset: 0 },
          { opacity: 0, transform: "scale(0.85)", offset: HIT / RING_END },
          { opacity: 0.7, transform: "scale(0.85)", easing: "ease-out", offset: HIT / RING_END },
          { opacity: 0, transform: "scale(1.5)", offset: 1 },
        ], { duration: RING_END });
      },
    },
  };

  /* ---------- Keyframe sampling: shadow, shade and the 90deg pass are derived from the real curves ---------- */
  const EASING_POINTS = {
    linear: [0, 0, 1, 1],
    "ease-in": [0.42, 0, 1, 1],
    "ease-out": [0, 0, 0.58, 1],
    "ease-in-out": [0.42, 0, 0.58, 1],
  };

  function easeAt(easing, x) {
    const custom = /cubic-bezier\(([^)]+)\)/.exec(easing || "");
    const [x1, y1, x2, y2] = custom
      ? custom[1].split(",").map(Number)
      : EASING_POINTS[easing] || EASING_POINTS.linear;
    const bez = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 20; i += 1) {
      const mid = (lo + hi) / 2;
      if (bez(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return bez(y1, y2, (lo + hi) / 2);
  }

  /* Value of `read(transform)` at progress p (0..1), using the same per-keyframe easing as WAAPI */
  function sampleFrames(frames, read, p) {
    let i = 0;
    while (i < frames.length - 2 && frames[i + 1].offset <= p) i += 1;
    const a = frames[i];
    const b = frames[i + 1];
    const span = b.offset - a.offset;
    const x = span > 0 ? Math.min(1, Math.max(0, (p - a.offset) / span)) : 1;
    const from = read(a.transform);
    return from + (read(b.transform) - from) * easeAt(a.easing, x);
  }

  const readTurn = (t) => parseFloat(/rotateY\(([^)]+)\)/.exec(t)[1]);
  const readMove = (axis) => (t) => parseFloat(/translate3d\(([^)]+)\)/.exec(t)[1].split(",")[axis]);
  const readX = readMove(0);
  /* Height above the table: up (-y) and toward the viewer (z) both count */
  const readHeight = (t) => readMove(2)(t) - readMove(1)(t);

  /* Everything one flip needs, on a single clock */
  function planFlight(base, exit, fromDeg, toDeg, strength) {
    const ms = exit ? exit.ms : base.ms;
    const h = exit ? exit.lead / ms : 0;
    const afterLead = (frames) =>
      h === 0
        ? frames
        : [
            { transform: frames[0].transform, offset: 0 },
            ...frames.map((f) => ({ ...f, offset: h + f.offset * (1 - h) })),
          ];
    const turn = afterLead(base.turnFrames(fromDeg, toDeg));
    const lift = exit && exit.lift ? exit.lift(strength) : afterLead(base.lift(strength));

    // The turn is monotonic up to edge-on, so bisect for the exact pass
    const edge = (fromDeg + toDeg) / 2;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 20; i += 1) {
      const mid = (lo + hi) / 2;
      if (sampleFrames(turn, readTurn, mid) < edge) lo = mid;
      else hi = mid;
    }
    const cross = hi;

    const STEPS = 28;
    const points = Array.from({ length: STEPS + 1 }, (_, i) => i / STEPS);
    points.push(cross);
    points.sort((a, b) => a - b);

    const shadow = [];
    const shade = [];
    points.forEach((p) => {
      const rad = ((sampleFrames(turn, readTurn, p) - fromDeg) * Math.PI) / 180;
      // 0 = resting, 1 = highest: a higher card casts a fainter, lower, narrower shadow
      const height = Math.min(1, Math.max(-0.1, sampleFrames(lift, readHeight, p) / 92));
      const spread = 1 - 0.07 * height;
      const width = spread * (0.5 + 0.5 * Math.abs(Math.cos(rad)));
      shadow.push({
        opacity: 0.7 - 0.42 * height,
        transform: `translate(${sampleFrames(lift, readX, p).toFixed(2)}px, ${(22 * height).toFixed(2)}px) scale(${width.toFixed(4)}, ${spread.toFixed(4)})`,
        offset: p,
      });
      shade.push({ opacity: 0.3 * Math.abs(Math.sin(rad)) ** 1.4, offset: p });
    });

    return { ms, leadMs: exit ? exit.lead : 0, crossMs: ms * cross, turn, lift, shadow, shade };
  }

  const TILT_DESIGNS = new Set(["editorial", "winter", "sheep", "stamp"]);
  const PARTICLE_PRESETS = {
    headline: { count: 36, mode: "confetti" },
    winter: { count: 48, mode: "snow" },
    sheep: { count: 18, mode: "dots" },
    sunrise: { count: 24, mode: "warm" },
  };
  const THEME_CONFETTI = {
    white: ["#c0512f", "#d6a756", "#1c1a17", "#6f8e82"],
    butter: ["#c84f30", "#2f5b4f", "#231f1a", "#e0a53f"],
    forest: ["#2f5b4f", "#c0512f", "#d6a756", "#31423a"],
    midnight: ["#f4c95d", "#e8785c", "#9ec1ff", "#f4f5f7"],
    camellia: ["#b4283c", "#e496a1", "#2e1719", "#d6a756"],
    glacier: ["#1f5488", "#7ca6cb", "#13222f", "#d8e5f0"],
    latte: ["#86351a", "#b68863", "#2c1d14", "#f0e1cf"],
    wine: ["#f0b98a", "#e88b9c", "#f9ece4", "#b56c7e"],
  };

  const CARD_PATH_RE = /^\/c\/([2-9a-hj-km-np-z]{6,10})\/?$/i;
  const ID_ONLY_RE = /^[2-9a-hj-km-np-z]{6,10}$/i;
  const DRAFT_KEY = "newyearcard_draft_v1";
  const RECENT_KEY = "newyearcard_recent_v1";
  const RECENT_MAX = 10;
  const DESIGN_LABELS = {
    editorial: "기본",
    headline: "헤드라인",
    sentence: "한 문장",
    winter: "겨울 밤",
    sheep: "구름 양",
    poster: "포스터",
    sunrise: "첫 해",
    ticket: "티켓",
    stamp: "항공엽서",
  };
  const THEME_PALETTE = {
    white:    { outer: "#efeae1", bg: "#faf7f2", ink: "#1c1a17", muted: "#655e55", line: "#e2dad0", accent: "#c0512f", accentText: "#a8431f" },
    butter:   { outer: "#f2e6c6", bg: "#fbf3dc", ink: "#231f1a", muted: "#635845", line: "#e2d2ad", accent: "#d95c3a", accentText: "#a83c22" },
    forest:   { outer: "#dfe6de", bg: "#f1f4f0", ink: "#1b241e", muted: "#515e56", line: "#cdd6cc", accent: "#2f5b4f", accentText: "#2f5b4f" },
    midnight: { outer: "#0d1118", bg: "#141923", ink: "#f4f5f7", muted: "#9ea7b5", line: "#293242", accent: "#f4c95d", accentText: "#f4c95d" },
    camellia: { outer: "#ebd0cd", bg: "#f6e1df", ink: "#2e1719", muted: "#70494b", line: "#e4c6c4", accent: "#b4283c", accentText: "#a52235" },
    glacier:  { outer: "#cedee9", bg: "#dfeaf2", ink: "#13222f", muted: "#48596a", line: "#c4d5e2", accent: "#1f5488", accentText: "#1f5488" },
    latte:    { outer: "#d6bfa7", bg: "#e4d0bc", ink: "#2c1d14", muted: "#624a3a", line: "#ceb59d", accent: "#86351a", accentText: "#86351a" },
    wine:     { outer: "#290d16", bg: "#3b1420", ink: "#f9ece4", muted: "#d3aeab", line: "#5d2b3a", accent: "#f0b98a", accentText: "#f0b98a" },
  };
  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let reducedMotion = Boolean(motionQuery && motionQuery.matches);

  const DEFAULT_STATE = {
    theme: "white",
    design: "editorial",
    to: PRESETS.warm.to,
    subline: PRESETS.warm.subline,
    title: PRESETS.warm.title,
    message: PRESETS.warm.message,
    wish: PRESETS.warm.wish,
    showWish: true,
    from: "",
    date: "2027. 01. 01",
  };

  const state = { ...DEFAULT_STATE };
  let isSharedRecipient = false;
  let editVersion = 0;
  let loadController = null;
  let toastTimer = null;
  let confettiRaf = null;
  let motionTimer = null;
  let flipEndTimer = null;
  let helloTimer = null;
  let draftTimer = null;
  let flight = null; // the flip in progress; see startFlight()
  let flightGen = 0;
  let flightRaf = null;
  let desiredFace = null; // "front" | "back" | null: queued only after the 90deg pass
  let desiredStrength = null;
  let activeAnims = [];
  let exitAnims = [];
  let exitCleanups = [];

  const $ = (id) => document.getElementById(id);

  const elCardScene = $("cardScene");
  const elCardLift = $("cardLift");
  const elCardShadow = elCardScene.querySelector(".card-shadow");
  const elFlipCard = $("flipCard");
  const elCoverFace = $("coverFace");
  const elCardFaceBack = $("card");
  const elFaceShades = elCardScene.querySelectorAll(".face-shade");
  const elStatusBox = $("statusBox");
  const elStatusText = $("statusText");
  const elBtnStatusHome = $("btnStatusHome");
  const elConfettiCanvas = $("confettiCanvas");

  const elCardTo = $("cardTo");
  const elCardTitle = $("cardTitle");
  const elCardMessage = $("cardMessage");
  const elCardWishWrap = $("cardWishWrap");
  const elCardWish = $("cardWish");
  const elCardFrom = $("cardFrom");
  const elCardDate = $("cardDate");

  const elCoverTo = $("coverTo");
  const elCoverSubline = $("coverSubline");
  const elCoverFrom = $("coverFrom");

  const elBtnToggleMode = $("btnToggleMode");
  const elBtnCreateLink = $("btnCreateLink");
  const elBtnReplayCover = $("btnReplayCover");
  const elBtnSavePng = $("btnSavePng");
  const elBtnSaveStory = $("btnSaveStory");
  const elBtnMakeOwn = $("btnMakeOwn");

  const elShareResult = $("shareResult");
  const elShareUrlInput = $("shareUrlInput");
  const elShareOpenLink = $("shareOpenLink");
  const elBtnNativeShare = $("btnNativeShare");
  const elBtnKeepMessage = $("btnKeepMessage");
  const elBtnShareSavePng = $("btnShareSavePng");
  const elBtnShareSaveStory = $("btnShareSaveStory");
  const elRecentSection = $("recentSection");
  const elRecentList = $("recentList");
  const elBtnClearRecent = $("btnClearRecent");
  const elToast = $("toast");

  const inputs = {
    to: $("inputTo"),
    subline: $("inputSubline"),
    title: $("inputTitle"),
    message: $("inputMessage"),
    wish: $("inputWish"),
    showWish: $("toggleWish"),
    from: $("inputFrom"),
    date: $("inputDate"),
  };

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove("is-visible"), 2600);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fallback below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function renderLines(el, text) {
    el.textContent = "";
    String(text || "")
      .split(/\r?\n/)
      .forEach((line, idx) => {
        if (idx > 0) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(line));
      });
  }

  /* ---------- localStorage Draft Auto-Save & Recent Sent Links ---------- */
  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore quota / private mode errors
    }
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  function scheduleSaveDraft() {
    if (isSharedRecipient) return;
    if (draftTimer) clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      draftTimer = null;
      if (isSharedRecipient) return;
      safeStorageSet(DRAFT_KEY, JSON.stringify(state));
    }, 300);
  }

  function loadDraft() {
    const raw = safeStorageGet(DRAFT_KEY);
    if (!raw) return false;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        applySafeCard(parsed, true);
        return true;
      }
    } catch {
      // ignore corrupted draft
    }
    return false;
  }

  function sanitizeRecentItem(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const rawId = typeof item.id === "string" ? item.id.toLowerCase() : "";
    if (!ID_ONLY_RE.test(rawId)) return null;
    const url =
      location.protocol === "file:"
        ? `https://newyearcard-2027.pages.dev/c/${rawId}`
        : `${location.origin}/c/${rawId}`;
    return {
      id: rawId,
      url,
      to: typeof item.to === "string" ? item.to.slice(0, 32) : "",
      from: typeof item.from === "string" ? item.from.slice(0, 28) : "",
      design: VALID_DESIGNS.has(item.design) ? item.design : "editorial",
      theme: VALID_THEMES.has(item.theme) ? item.theme : "white",
      createdAt: typeof item.createdAt === "string" ? item.createdAt : "",
    };
  }

  function loadRecentList() {
    const raw = safeStorageGet(RECENT_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(sanitizeRecentItem).filter(Boolean).slice(0, RECENT_MAX);
    } catch {
      return [];
    }
  }

  function saveRecentItem(item) {
    const clean = sanitizeRecentItem(item);
    if (!clean) return;
    const list = loadRecentList().filter((x) => x.id !== clean.id);
    list.unshift(clean);
    safeStorageSet(RECENT_KEY, JSON.stringify(list.slice(0, RECENT_MAX)));
    renderRecentList();
  }

  function removeRecentItem(id) {
    const list = loadRecentList().filter((x) => x.id !== id);
    safeStorageSet(RECENT_KEY, JSON.stringify(list));
    renderRecentList();
  }

  function renderRecentList() {
    if (!elRecentSection || !elRecentList) return;
    const list = loadRecentList();
    elRecentList.textContent = "";
    elRecentSection.classList.toggle("is-hidden", list.length === 0);

    list.forEach((item) => {
      const labelTarget = item.to || "받는 사람 없음";
      const li = document.createElement("li");
      li.className = "recent-item";

      const meta = document.createElement("div");
      meta.className = "recent-meta";
      const strong = document.createElement("strong");
      strong.textContent = labelTarget;
      const span = document.createElement("span");
      const dLabel = DESIGN_LABELS[item.design] || "기본";
      const dateStr =
        typeof item.createdAt === "string" && /^\d{4}-\d{2}-\d{2}/.test(item.createdAt)
          ? item.createdAt.slice(5, 10).replace("-", "/")
          : "";
      span.textContent = `${dLabel}${dateStr ? ` · ${dateStr}` : ""}`;
      meta.appendChild(strong);
      meta.appendChild(span);

      const actions = document.createElement("div");
      actions.className = "recent-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.textContent = "복사";
      copyBtn.setAttribute("aria-label", `${labelTarget} 카드 링크 복사`);
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(item.url);
        showToast(ok ? "링크를 복사했어요!" : "주소를 직접 복사해 주세요.");
      });

      const openLink = document.createElement("a");
      openLink.href = item.url;
      openLink.target = "_blank";
      openLink.rel = "noopener";
      openLink.textContent = "열기";
      openLink.setAttribute("aria-label", `${labelTarget} 카드 새 탭에서 열기`);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "×";
      delBtn.setAttribute("aria-label", `${labelTarget} 기록 삭제`);
      delBtn.addEventListener("click", () => removeRecentItem(item.id));

      actions.appendChild(copyBtn);
      actions.appendChild(openLink);
      actions.appendChild(delBtn);

      li.appendChild(meta);
      li.appendChild(actions);
      elRecentList.appendChild(li);
    });
  }

  function isPresetTextDirty() {
    const keys = ["to", "subline", "title", "message", "wish"];
    return !Object.values(PRESETS).some((preset) =>
      keys.every((k) => (state[k] || "").trim() === (preset[k] || "").trim())
    );
  }

  /* ---------- Client-side Canvas PNG / 9:16 Story Export ---------- */
  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    String(text || "")
      .split(/\r?\n/)
      .forEach((paragraph) => {
        if (!paragraph) {
          lines.push("");
          return;
        }
        const words = paragraph.split(/(\s+)/);
        let line = "";
        for (const token of words) {
          if (!token) continue;
          const candidate = line + token;
          if (ctx.measureText(candidate).width <= maxWidth) {
            line = candidate;
            continue;
          }
          if (line.trim()) {
            lines.push(line.trimEnd());
            line = "";
          }
          if (/^\s+$/.test(token)) continue;
          if (ctx.measureText(token).width <= maxWidth) {
            line = token;
          } else {
            // Single word wider than maxWidth -> break by character
            let chunk = "";
            for (const ch of Array.from(token)) {
              const test = chunk + ch;
              if (ctx.measureText(test).width > maxWidth && chunk) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk = test;
              }
            }
            line = chunk;
          }
        }
        if (line.trim()) lines.push(line.trimEnd());
      });
    return lines;
  }

  function fitCanvasSingleLine(ctx, text, maxWidth) {
    const str = String(text || "");
    if (!str || ctx.measureText(str).width <= maxWidth) return str;
    let out = "";
    for (const ch of Array.from(str)) {
      if (ctx.measureText(out + ch + "…").width > maxWidth) break;
      out += ch;
    }
    return out + "…";
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function exportCardImage(format = "postcard") {
    const snapshot = { ...state };
    const showBack = isShowingBack(); // the face visible at the tap, before any await
    const isStory = format === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1440;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      showToast("이 브라우저에서는 이미지 저장을 지원하지 않습니다.");
      return;
    }

    const sansFont = '"Pretendard", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
    const displayFont = '"Fraunces", Georgia, serif';
    const serifFont = '"Gowun Batang", Georgia, serif';

    try {
      if (document.fonts && document.fonts.load) {
        await Promise.allSettled([
          document.fonts.load(`600 40px ${displayFont}`, "2027"),
          document.fonts.load(`400 40px ${serifFont}`, snapshot.subline || "올해도"),
          document.fonts.load(`500 32px ${sansFont}`, `${snapshot.to}${snapshot.title}${snapshot.from}`),
        ]);
      }
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    } catch {
      // proceed with fallback fonts
    }

    const p = THEME_PALETTE[snapshot.theme] || THEME_PALETTE.white;
    const isHeadline = !showBack && snapshot.design === "headline";
    const isWinter = !showBack && snapshot.design === "winter";
    const cardBg = isHeadline ? p.accentText : isWinter ? "#182130" : p.bg;
    const cardInk = isHeadline || isWinter ? "#faf7f2" : p.ink;
    const cardMuted = isHeadline
      ? "rgba(250,247,242,0.82)"
      : isWinter
      ? "rgba(244,245,247,0.72)"
      : p.muted;
    const cardAccent = isHeadline ? "#faf7f2" : isWinter ? "#f4c95d" : p.accent;
    const cardAccentText = isHeadline ? "#faf7f2" : isWinter ? "#f4c95d" : p.accentText;
    const cardLine = isHeadline
      ? "rgba(250,247,242,0.32)"
      : isWinter
      ? "rgba(244,245,247,0.22)"
      : p.line;

    // Outer backdrop
    ctx.fillStyle = p.outer;
    ctx.fillRect(0, 0, W, H);

    const padX = isStory ? 90 : 72;
    const cardW = W - padX * 2;
    const cardH = isStory ? 1240 : 1296;
    const cardX = padX;
    const cardY = (H - cardH) / 2;

    ctx.save();
    ctx.shadowColor = "rgba(24, 20, 16, 0.16)";
    ctx.shadowBlur = 48;
    ctx.shadowOffsetY = 20;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.restore();

    roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
    ctx.strokeStyle = isHeadline ? p.accentText : cardLine;
    ctx.lineWidth = 3;
    ctx.stroke();

    const innerX = cardX + 76;
    const innerW = cardW - 152;

    if (!showBack) {
      // Design-specific outer ornament
      if (snapshot.design === "poster") {
        ctx.fillStyle = p.ink;
        ctx.fillRect(cardX, cardY, cardW, 28);
      } else if (snapshot.design === "ticket") {
        ctx.save();
        roundRectPath(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 18);
        ctx.strokeStyle = cardLine;
        ctx.lineWidth = 4;
        ctx.setLineDash([18, 12]);
        ctx.stroke();
        ctx.restore();
      } else if (snapshot.design === "stamp") {
        ctx.save();
        roundRectPath(ctx, cardX + 20, cardY + 20, cardW - 40, cardH - 40, 16);
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 7;
        ctx.setLineDash([28, 20]);
        ctx.stroke();
        ctx.restore();
        // Stamp box top-right
        ctx.save();
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(cardX + cardW - 196, cardY + 72, 112, 134);
        ctx.fillStyle = p.accent;
        ctx.font = `700 28px ${sansFont}`;
        ctx.textAlign = "center";
        ctx.fillText("2027", cardX + cardW - 140, cardY + 132);
        ctx.font = `600 18px ${sansFont}`;
        ctx.fillText("POST", cardX + cardW - 140, cardY + 166);
        ctx.restore();
      }

      ctx.fillStyle = cardMuted;
      ctx.font = `600 24px ${sansFont}`;
      ctx.textAlign = "left";
      ctx.fillText(
        snapshot.design === "ticket" ? "BOARDING PASS · 2026 → 2027" : "HAPPY NEW YEAR",
        innerX,
        cardY + 108
      );

      if (snapshot.design === "winter") {
        // Warm lit 4-pane winter window + gentle snow dots
        const wx = cardX + cardW / 2 - 140;
        const wy = cardY + 178;
        ctx.fillStyle = "rgba(244,201,93,0.18)";
        roundRectPath(ctx, wx, wy, 280, 240, 12);
        ctx.fill();
        ctx.strokeStyle = "rgba(244,245,247,0.75)";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = "rgba(244,201,93,0.78)";
        [
          [wx + 22, wy + 22],
          [wx + 150, wy + 22],
          [wx + 22, wy + 130],
          [wx + 150, wy + 130],
        ].forEach(([px, py]) => ctx.fillRect(px, py, 108, 88));
        ctx.fillStyle = "#ffffff";
        [
          [cardX + 140, cardY + 210, 5],
          [cardX + cardW - 150, cardY + 260, 6],
          [cardX + 210, cardY + 390, 4],
          [cardX + cardW - 220, cardY + 190, 4],
        ].forEach(([sx, sy, sr]) => {
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (snapshot.design === "sheep") {
        // Minimal cloud sheep with scarf
        const cx = cardX + cardW / 2;
        const cy = cardY + 310;
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = 9;
        ctx.lineCap = "round";
        [
          [cx - 64, cy + 52, cx - 68, cy + 108],
          [cx - 22, cy + 58, cx - 22, cy + 112],
          [cx + 34, cy + 58, cx + 36, cy + 112],
          [cx + 72, cy + 50, cx + 76, cy + 104],
        ].forEach(([x1, y1, x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
        ctx.fillStyle = "#fffdf8";
        ctx.strokeStyle = DARK_THEMES.has(snapshot.theme) ? "transparent" : p.ink;
        ctx.lineWidth = 4;
        [
          [cx - 64, cy - 8, 48],
          [cx - 8, cy - 44, 54],
          [cx + 58, cy - 28, 52],
          [cx + 84, cy + 18, 44],
          [cx + 32, cy + 36, 48],
          [cx - 38, cy + 32, 46],
        ].forEach(([ox, oy, r]) => {
          ctx.beginPath();
          ctx.arc(ox, oy, r, 0, Math.PI * 2);
          ctx.fill();
          if (!DARK_THEMES.has(snapshot.theme)) ctx.stroke();
        });
        ctx.beginPath();
        ctx.arc(cx + 8, cy + 2, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx - 56, cy + 14, 34, 0.35 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = "#2b2520";
        ctx.beginPath();
        ctx.ellipse(cx - 98, cy - 8, 40, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fffdf8";
        ctx.beginPath();
        ctx.arc(cx - 112, cy - 12, 5, 0, Math.PI * 2);
        ctx.arc(cx - 86, cy - 12, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (snapshot.design === "sunrise") {
        // Bauhaus half-sun over horizon
        const cx = cardX + cardW / 2;
        const hy = cardY + 420;
        ctx.fillStyle = "#e06d3c";
        ctx.beginPath();
        ctx.arc(cx, hy, 148, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(innerX, hy);
        ctx.lineTo(innerX + innerW, hy);
        ctx.stroke();
      }

      if (snapshot.design === "sentence") {
        ctx.fillStyle = cardInk;
        ctx.font = `400 64px ${serifFont}`;
        const lines = wrapCanvasText(ctx, snapshot.subline || "", innerW);
        let y = cardY + cardH * 0.44 - ((Math.max(1, lines.length) - 1) * 90) / 2;
        lines.slice(0, 4).forEach((ln) => {
          ctx.fillText(ln, innerX, y);
          y += 90;
        });
      } else {
        const hasArt = snapshot.design === "winter" || snapshot.design === "sheep" || snapshot.design === "sunrise";
        ctx.fillStyle = cardAccent;
        ctx.font = `600 ${isHeadline ? 276 : hasArt ? 168 : 236}px ${displayFont}`;
        let subY;
        if (isHeadline) {
          ctx.fillText("20", innerX, cardY + cardH * 0.44);
          ctx.fillText("27", innerX, cardY + cardH * 0.64);
          subY = cardY + cardH * 0.72;
        } else {
          const yearY = hasArt ? cardY + 620 : cardY + cardH * 0.50;
          ctx.textAlign = hasArt ? "center" : "left";
          ctx.fillText("2027", hasArt ? cardX + cardW / 2 : innerX, yearY);
          ctx.textAlign = "left";
          subY = yearY + (hasArt ? 74 : 96);
        }
        ctx.fillStyle = cardMuted;
        ctx.font = `500 36px ${sansFont}`;
        const subLines = wrapCanvasText(ctx, snapshot.subline || "", innerW);
        subLines.slice(0, 2).forEach((ln, idx) => {
          if (hasArt) {
            ctx.textAlign = "center";
            ctx.fillText(ln, cardX + cardW / 2, subY + idx * 50);
            ctx.textAlign = "left";
          } else {
            ctx.fillText(ln, innerX, subY + idx * 50);
          }
        });
      }

      if (snapshot.design === "ticket") {
        // Minimal barcode strip above footer line
        const bx = innerX;
        const by = cardY + cardH - 252;
        ctx.fillStyle = cardInk;
        const bars = [8, 4, 12, 6, 4, 16, 6, 8, 4, 12, 6, 10, 4, 16, 6, 8, 4, 12, 8, 10, 4, 14, 6, 8];
        let x = bx;
        bars.forEach((bw, i) => {
          if (x + bw < innerX + innerW) {
            ctx.fillRect(x, by, bw, 46);
            x += bw + (i % 3 === 0 ? 12 : 8);
          }
        });
      }

      // Bottom hairline & non-overlapping recipient/sender vs date
      const footY = cardY + cardH - 122;
      ctx.strokeStyle = cardLine;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(innerX, footY - 46);
      ctx.lineTo(innerX + innerW, footY - 46);
      ctx.stroke();

      ctx.font = `600 26px ${sansFont}`;
      const dateStr = snapshot.date || "";
      const dateW = dateStr ? ctx.measureText(dateStr).width : 0;
      const nameMaxW = Math.max(200, innerW - dateW - 32);

      ctx.fillStyle = cardInk;
      ctx.font = `600 32px ${sansFont}`;
      ctx.fillText(fitCanvasSingleLine(ctx, snapshot.to || "", nameMaxW), innerX, footY + 4);

      if (snapshot.from) {
        ctx.fillStyle = cardMuted;
        ctx.font = `500 26px ${sansFont}`;
        ctx.fillText(fitCanvasSingleLine(ctx, snapshot.from, nameMaxW), innerX, footY + 46);
      }

      if (dateStr) {
        ctx.fillStyle = cardAccentText;
        ctx.font = `600 26px ${sansFont}`;
        ctx.textAlign = "right";
        ctx.fillText(dateStr, innerX + innerW, footY + 20);
      }
    } else {
      // Back letter face export — dynamically fit fonts so title/message/wish NEVER overlap or clip
      const topY = cardY + 112;
      const footY = cardY + cardH - 102;
      const hasWish = Boolean(snapshot.showWish && snapshot.wish);

      // Measure wish height (up to 2 wrapped lines)
      let wishBlockH = 0;
      let wishLines = [];
      if (hasWish) {
        ctx.font = `500 28px ${sansFont}`;
        wishLines = wrapCanvasText(ctx, snapshot.wish, innerW).slice(0, 2);
        wishBlockH = 74 + wishLines.length * 40;
      }
      const wishTop = footY - 48 - wishBlockH;
      const bodyLimitY = hasWish ? wishTop - 32 : footY - 64;

      ctx.fillStyle = cardAccentText;
      ctx.font = `600 29px ${sansFont}`;
      ctx.textAlign = "left";
      ctx.fillText(fitCanvasSingleLine(ctx, snapshot.to || "", innerW), innerX, topY);

      const contentStartY = topY + 66;
      const availH = Math.max(240, bodyLimitY - contentStartY);

      const scales = [
        { ts: 50, tl: 68, ms: 33, ml: 54, gap: 28 },
        { ts: 44, tl: 60, ms: 29, ml: 47, gap: 22 },
        { ts: 38, tl: 52, ms: 26, ml: 41, gap: 18 },
        { ts: 34, tl: 46, ms: 23, ml: 36, gap: 14 },
      ];
      let chosen = scales[scales.length - 1];
      let titleLines = [];
      let msgLines = [];
      for (const s of scales) {
        ctx.font = `700 ${s.ts}px ${sansFont}`;
        const tl = wrapCanvasText(ctx, snapshot.title, innerW);
        ctx.font = `400 ${s.ms}px ${sansFont}`;
        const ml = wrapCanvasText(ctx, snapshot.message, innerW);
        const totalH = tl.length * s.tl + s.gap + ml.length * s.ml;
        titleLines = tl;
        msgLines = ml;
        chosen = s;
        if (totalH <= availH) break;
      }

      let y = contentStartY;
      ctx.fillStyle = cardInk;
      ctx.font = `700 ${chosen.ts}px ${sansFont}`;
      titleLines.forEach((ln) => {
        if (y <= bodyLimitY) ctx.fillText(ln, innerX, y);
        y += chosen.tl;
      });

      y += chosen.gap;
      ctx.font = `400 ${chosen.ms}px ${sansFont}`;
      ctx.globalAlpha = 0.9;
      msgLines.forEach((ln) => {
        if (y <= bodyLimitY) ctx.fillText(ln, innerX, y);
        y += chosen.ml;
      });
      ctx.globalAlpha = 1;

      if (hasWish) {
        ctx.save();
        ctx.strokeStyle = cardLine;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(innerX, wishTop);
        ctx.lineTo(innerX + innerW, wishTop);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = cardAccentText;
        ctx.font = `600 23px ${sansFont}`;
        ctx.fillText("새해 소원", innerX, wishTop + 38);

        ctx.fillStyle = cardInk;
        ctx.font = `500 28px ${sansFont}`;
        wishLines.forEach((ln, idx) => {
          ctx.fillText(ln, innerX, wishTop + 80 + idx * 40);
        });
      }

      ctx.strokeStyle = cardLine;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(innerX, footY - 40);
      ctx.lineTo(innerX + innerW, footY - 40);
      ctx.stroke();

      ctx.font = `500 26px ${sansFont}`;
      const dateStr = snapshot.date || "";
      const dateW = dateStr ? ctx.measureText(dateStr).width : 0;
      const fromMaxW = Math.max(200, innerW - dateW - 32);

      ctx.fillStyle = cardInk;
      ctx.font = `600 30px ${sansFont}`;
      ctx.fillText(fitCanvasSingleLine(ctx, snapshot.from || "", fromMaxW), innerX, footY + 12);

      if (dateStr) {
        ctx.fillStyle = cardMuted;
        ctx.font = `500 26px ${sansFont}`;
        ctx.textAlign = "right";
        ctx.fillText(dateStr, innerX + innerW, footY + 12);
      }
    }

    if (isStory) {
      ctx.fillStyle = p.muted;
      ctx.font = `500 24px ${sansFont}`;
      ctx.textAlign = "center";
      ctx.fillText("2027 신년 카드 · newyearcard-2027.pages.dev", W / 2, H - 140);
    }

    const faceLabel = showBack ? "편지 면" : "앞면";
    const fileName = `newyear-2027-${snapshot.design}-${showBack ? "letter" : "cover"}-${isStory ? "story" : "card"}.png`;
    canvas.toBlob(async (blob) => {
      if (!blob) {
        showToast("이미지를 만들지 못했습니다.");
        return;
      }
      // Prefer native file share sheet on mobile / in-app browsers when supported
      try {
        const file = new File([blob], fileName, { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          await navigator.share({ files: [file], title: "2027 신년 카드" });
          showToast(`${faceLabel} 이미지를 공유했어요!`);
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
        // fall through to standard download
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(
        isStory
          ? `${faceLabel} 9:16 스토리 이미지를 내려받았어요.`
          : `${faceLabel} 엽서 PNG 이미지를 내려받았어요.`
      );
    }, "image/png");
  }

  function invalidateShareLink() {
    editVersion += 1;
    elShareResult.classList.add("is-hidden");
    elShareUrlInput.value = "";
    scheduleSaveDraft();
  }

  function applySafeCard(data, preserveHiddenWish = false) {
    state.theme = VALID_THEMES.has(data.theme) ? data.theme : DEFAULT_STATE.theme;
    state.design = VALID_DESIGNS.has(data.design) ? data.design : DEFAULT_STATE.design;
    state.to = typeof data.to === "string" ? data.to : DEFAULT_STATE.to;
    state.subline = typeof data.subline === "string" ? data.subline : DEFAULT_STATE.subline;
    state.title = typeof data.title === "string" ? data.title : DEFAULT_STATE.title;
    state.message = typeof data.message === "string" ? data.message : DEFAULT_STATE.message;
    state.showWish = typeof data.showWish === "boolean" ? data.showWish : DEFAULT_STATE.showWish;
    state.wish =
      (state.showWish || preserveHiddenWish) && typeof data.wish === "string" ? data.wish : "";
    state.from = typeof data.from === "string" ? data.from : DEFAULT_STATE.from;
    state.date = typeof data.date === "string" ? data.date : DEFAULT_STATE.date;
  }

  function syncInputs() {
    inputs.to.value = state.to;
    inputs.subline.value = state.subline;
    inputs.title.value = state.title;
    inputs.message.value = state.message;
    inputs.wish.value = state.wish;
    inputs.showWish.checked = state.showWish;
    inputs.from.value = state.from;
    inputs.date.value = state.date;

    document.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.theme === state.theme);
    });
    document.querySelectorAll(".design-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.design === state.design);
    });
    const presetKeys = ["to", "subline", "title", "message", "wish"];
    document.querySelectorAll(".chip").forEach((btn) => {
      const preset = PRESETS[btn.dataset.preset];
      const matches =
        Boolean(preset) &&
        presetKeys.every((k) => (state[k] || "").trim() === (preset[k] || "").trim());
      btn.classList.toggle("is-active", matches);
    });
  }

  function render() {
    const flipped = isShowingBack();
    // A running flip belongs to the old design: drop all of it before the new one is painted
    if (elFlipCard.dataset.design !== state.design && flight) settleFace(faceName(flipped));
    elFlipCard.className = `flip-card theme-${state.theme}${flipped ? " is-flipped" : ""}`;
    elFlipCard.dataset.design = state.design;

    elCardTo.textContent = state.to;
    renderLines(elCardTitle, state.title);
    elCardMessage.textContent = state.message;
    elCardWish.textContent = state.wish;
    elCardWishWrap.classList.toggle("is-hidden", !state.showWish);
    elCardFrom.textContent = state.from;
    elCardDate.textContent = state.date;

    // Exit layers hold copies of the cover text, so they go as soon as that text changes
    [
      [elCoverTo, state.to || "Happy New Year"],
      [elCoverSubline, state.subline || ""],
      [elCoverFrom, state.from || ""],
    ].forEach(([el, text]) => {
      if (el.textContent === text) return;
      clearSignatureExit();
      el.textContent = text;
    });
  }

  function showStatus(text, showHomeBtn = false) {
    elCardScene.classList.add("is-hidden");
    elStatusBox.classList.remove("is-hidden");
    elStatusText.textContent = text;
    elBtnStatusHome.classList.toggle("is-hidden", !showHomeBtn);
  }

  function hideStatus() {
    elStatusBox.classList.add("is-hidden");
    elCardScene.classList.remove("is-hidden");
  }

  /* ---------- Accessibility sync for 3D flip faces ---------- */
  function syncFaceAccessibility(isBackVisible) {
    const hidingFace = isBackVisible ? elCoverFace : elCardFaceBack;
    const active = document.activeElement;
    if (active && hidingFace.contains(active)) {
      if (!elBtnReplayCover.classList.contains("is-hidden")) {
        elBtnReplayCover.focus({ preventScroll: true });
      } else if (!isSharedRecipient) {
        elBtnToggleMode.focus({ preventScroll: true });
      }
    }
    elCoverFace.inert = isBackVisible;
    elCoverFace.setAttribute("aria-hidden", String(isBackVisible));
    elCardFaceBack.inert = !isBackVisible;
    elCardFaceBack.setAttribute("aria-hidden", String(!isBackVisible));
  }

  /* ---------- Refresh-rate independent 1-shot upward paper confetti ---------- */
  function cancelConfetti() {
    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    if (elConfettiCanvas) {
      const ctx = elConfettiCanvas.getContext("2d");
      ctx.clearRect(0, 0, elConfettiCanvas.width, elConfettiCanvas.height);
    }
  }

  function fireConfetti() {
    const preset = PARTICLE_PRESETS[state.design];
    if (reducedMotion || !elConfettiCanvas || !preset) return;
    cancelConfetti();

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    elConfettiCanvas.width = w * dpr;
    elConfettiCanvas.height = h * dpr;

    const ctx = elConfettiCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette =
      preset.mode === "snow"
        ? DARK_THEMES.has(state.theme)
          ? ["#ffffff", "#dce8f2", "#bcd0e2"]
          : ["#8fa8bf", "#6f8da9", "#a9bdd0"]
        : preset.mode === "warm"
        ? ["#f4c95d", "#e89f3f", "#fbe4a8", "#d97343"]
        : THEME_CONFETTI[state.theme] || THEME_CONFETTI.white;
    let cardRect = elCardScene.getBoundingClientRect();
    const originX = cardRect.left + cardRect.width / 2;
    const originY = cardRect.top + cardRect.height * 0.42;

    const pieces = Array.from({ length: preset.count }, (_, i) => {
      const layer = i % 10 === 0 ? 1.5 : i % 3 === 0 ? 1.15 : 0.78;
      if (preset.mode === "snow") {
        /* Bias flakes toward left/right edges so back letter text stays clean and readable */
        const flank = i % 4 !== 0;
        let x;
        if (flank) {
          const leftSide = i % 2 === 0;
          const band = cardRect.width * 0.16 + 56;
          x = leftSide
            ? cardRect.left - 56 + Math.random() * band
            : cardRect.right - cardRect.width * 0.16 + Math.random() * band;
        } else {
          x = cardRect.left + Math.random() * cardRect.width;
        }
        x = Math.min(w - 8, Math.max(8, x));
        return {
          x,
          y: Math.max(12, cardRect.top - 24) + Math.random() * (cardRect.height * 0.35),
          vx: (Math.random() - 0.5) * 1.4 * layer,
          vy: (1.1 + Math.random() * 1.6) * layer,
          gravity: 0.016 * layer,
          drag: 0.996,
          size: (3.6 + Math.random() * 4.2) * layer,
          rot: 0,
          vrot: 0,
          flip: 0,
          vflip: 0,
          color: palette[i % palette.length],
          alpha: 0.52,
          circle: true,
        };
      }
      if (preset.mode === "warm" || preset.mode === "dots") {
        const spread = -Math.PI * (0.14 + Math.random() * 0.72);
        const speed = (3.4 + Math.random() * 4.6) * layer;
        return {
          x: originX + (Math.random() - 0.5) * cardRect.width * 0.45,
          y: originY,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - 1.0,
          gravity: preset.mode === "warm" ? 0.065 : 0.11,
          drag: 0.986,
          size: (6 + Math.random() * 5) * layer,
          rot: 0,
          vrot: 0,
          flip: 0,
          vflip: 0,
          color: palette[i % palette.length],
          alpha: 0.95,
          circle: true,
        };
      }
      const spread = -Math.PI * (0.14 + Math.random() * 0.72);
      const speed = (5.4 + Math.random() * 6.0) * layer;
      return {
        x: originX + (Math.random() - 0.5) * cardRect.width * 0.4,
        y: originY,
        vx: Math.cos(spread) * speed,
        vy: Math.sin(spread) * speed - 1.6,
        gravity: 0.17,
        drag: 0.987,
        size: (7 + Math.random() * 6) * layer,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        flip: Math.random() * Math.PI * 2,
        vflip: 0.09 + Math.random() * 0.12,
        color: palette[i % palette.length],
        alpha: 0.96,
        circle: false,
      };
    });

    let last = performance.now();
    let elapsed = 0;

    function tick(now) {
      const dt = Math.min((now - last) / 16.67, 2);
      last = now;
      elapsed += dt;

      if (window.innerWidth !== w || window.innerHeight !== h) {
        w = window.innerWidth;
        h = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        elConfettiCanvas.width = w * dpr;
        elConfettiCanvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cardRect = elCardScene.getBoundingClientRect();
      }

      ctx.clearRect(0, 0, w, h);

      let alive = 0;
      for (const p of pieces) {
        p.vy += p.gravity * dt;
        p.vx *= Math.pow(p.drag, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        p.flip += p.vflip * dt;
        if (elapsed > 44) p.alpha -= 0.02 * dt;
        if (p.alpha <= 0) continue;
        alive += 1;

        let drawAlpha = Math.max(0, p.alpha);
        if (
          preset.mode === "snow" &&
          p.x > cardRect.left + 28 &&
          p.x < cardRect.right - 28 &&
          p.y > cardRect.top + 36 &&
          p.y < cardRect.bottom - 36
        ) {
          drawAlpha *= 0.32;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (!p.circle) ctx.scale(1, Math.cos(p.flip));
        ctx.globalAlpha = drawAlpha;
        ctx.fillStyle = p.color;
        if (p.circle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      if (alive > 0 && elapsed < 160) {
        confettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        confettiRaf = null;
      }
    }

    confettiRaf = requestAnimationFrame(tick);
  }

  /* ---------- Motion engine ----------
     `flight` is the one card flip in progress (null at rest).
     Visible face  = .is-flipped, switched exactly at the 90deg pass (a11y, image export, letter reveal, confetti)
     Requested face = requestedFace(), switched on tap (button wording) */
  const tryDo = (fn) => {
    try {
      fn();
    } catch {
      // motion is decoration: one failing undo must not block the others
    }
  };
  const faceName = (isBack) => (isBack ? "back" : "front");

  function isShowingBack() {
    return elFlipCard.classList.contains("is-flipped");
  }

  function requestedFace() {
    if (desiredFace) return desiredFace;
    if (flight) return flight.rewinding ? flight.from : flight.to;
    return faceName(isShowingBack());
  }

  function syncRequestUi() {
    elBtnReplayCover.textContent = requestedFace() === "back" ? "앞면 보기" : "뒷면 보기";
  }

  function commitVisibleFace(face) {
    const back = face === "back";
    elFlipCard.classList.toggle("is-flipped", back);
    syncFaceAccessibility(back);
    if (document.body.dataset.mode === "view") {
      if (isSharedRecipient) elBtnMakeOwn.classList.toggle("is-hidden", !back);
    } else {
      document.body.dataset.previewFront = String(!back);
    }
  }

  /* ---------- Front -> back signature exit (WAAPI, fully reversible) ---------- */
  function clearSignatureExit() {
    const anims = exitAnims;
    const undos = exitCleanups;
    exitAnims = [];
    exitCleanups = [];
    anims.forEach((a) => tryDo(() => a.cancel()));
    undos.reverse().forEach((undo) => tryDo(undo));
    delete elFlipCard.dataset.exit;
  }

  /* Text of the subline split into the lines the browser actually laid out */
  function readSublineLines() {
    const node = elCoverSubline.firstChild;
    if (!node || node.nodeType !== Node.TEXT_NODE) return [];
    const text = node.data;
    const range = document.createRange();
    const lines = [];
    let lastTop = null;
    for (let i = 0; i < text.length; i += 1) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect();
      const visible = r.width > 0 && r.height > 0;
      if (!lines.length || (visible && lastTop !== null && r.top - lastTop > r.height * 0.5)) {
        lines.push("");
      }
      if (visible) lastTop = r.top;
      lines[lines.length - 1] += text[i];
    }
    return lines.map((line) => line.trim()).filter(Boolean);
  }

  /* Normalize any shorter/delayed child keyframes onto the single `totalMs` clock so rewind stays 100% locked */
  function normalizeFrames(frames, opts = {}, totalMs) {
    const duration = opts.duration ?? totalMs;
    const delay = opts.delay ?? 0;
    const easing = opts.easing || "linear";
    const lastIdx = frames.length - 1;
    const mapped = frames.map((frame, i) => {
      const localOffset = frame.offset ?? (lastIdx > 0 ? i / lastIdx : 1);
      const t = delay + localOffset * duration;
      const offset = totalMs > 0 ? Math.min(1, Math.max(0, t / totalMs)) : 1;
      const next = { ...frame, offset };
      if (i === 0 && frames.length === 2 && easing !== "linear" && !next.easing) {
        next.easing = easing;
      }
      return next;
    });
    if (mapped.length && mapped[0].offset > 0) {
      const head = { ...mapped[0], offset: 0 };
      delete head.easing;
      mapped.unshift(head);
    }
    if (mapped.length && mapped[mapped.length - 1].offset < 1) {
      const tail = { ...mapped[mapped.length - 1], offset: 1 };
      delete tail.easing;
      mapped.push(tail);
    }
    return mapped;
  }

  function playSignatureExit(exit, plan) {
    clearSignatureExit();
    elFlipCard.dataset.exit = "play";

    const spawn = (className, parent = elCoverFace) => {
      const el = document.createElement("span");
      el.className = className;
      el.setAttribute("aria-hidden", "true");
      exitCleanups.push(() => el.remove());
      parent.appendChild(el);
      return el;
    };

    exit.play({
      crossMs: plan.crossMs,
      spawn,
      one: (selector) => elCoverFace.querySelector(selector),
      all: (selector) => Array.from(elCoverFace.querySelectorAll(selector)),
      /* One failing child must never take the card flip down with it; all children share `plan.ms` */
      add: (el, frames, opts = {}) => {
        if (!el) return null;
        try {
          const anim = el.animate(normalizeFrames(frames, opts, plan.ms), {
            duration: plan.ms,
            easing: "linear",
            fill: "both",
          });
          exitAnims.push(anim);
          return anim;
        } catch {
          return null;
        }
      },
      copyOf: (source, parent) => {
        const copy = source.cloneNode(true);
        copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        parent.appendChild(copy);
        return copy;
      },
      /* The real subline is only hidden, never rewritten; words animate on this copy */
      copySubline: () => {
        const lines = readSublineLines();
        if (!lines.length) return [];
        const top = elCoverSubline.offsetTop;
        const left = elCoverSubline.offsetLeft;
        const layer = spawn("cover-sub exit-lines");
        layer.style.top = `${top}px`;
        layer.style.left = `${left}px`;
        const words = [];
        lines.forEach((line) => {
          const row = document.createElement("span");
          row.className = "exit-line";
          line.split(/(\s+)/).forEach((part) => {
            if (!part.trim()) {
              row.append(part);
              return;
            }
            const word = document.createElement("span");
            word.className = "exit-word";
            word.textContent = part;
            row.append(word);
            words.push(word);
          });
          layer.append(row);
        });
        exitCleanups.push(() => elCoverSubline.style.removeProperty("visibility"));
        elCoverSubline.style.visibility = "hidden";
        return words;
      },
    });
  }

  /* ---------- Entrance: "hold" pins the first frame while the front is hidden, "play" runs it ---------- */
  const ENTRANCE_MS = 1400; // longest entrance in designs.css (sunrise 1.25s) + margin

  function clearEntrance() {
    if (motionTimer) clearTimeout(motionTimer);
    motionTimer = null;
    delete elFlipCard.dataset.motion;
  }

  function holdEntrance() {
    clearEntrance();
    if (reducedMotion) return;
    void elFlipCard.offsetWidth; // restart even when the same entrance has just played
    elFlipCard.dataset.motion = "hold";
  }

  function playEntrance() {
    if (elFlipCard.dataset.motion !== "hold") return;
    if (motionTimer) clearTimeout(motionTimer);
    elFlipCard.dataset.motion = "play";
    motionTimer = setTimeout(clearEntrance, ENTRANCE_MS);
  }

  function clearHello() {
    if (helloTimer) clearTimeout(helloTimer);
    helloTimer = null;
    delete elFlipCard.dataset.hello;
  }

  /* ---------- Flight lifecycle ---------- */
  function endFlight() {
    flightGen += 1;
    flight = null;
    if (flipEndTimer) clearTimeout(flipEndTimer);
    if (flightRaf) cancelAnimationFrame(flightRaf);
    flipEndTimer = null;
    flightRaf = null;
    const anims = activeAnims;
    activeAnims = [];
    anims.forEach((a) => tryDo(() => a.cancel()));
    clearSignatureExit();
  }

  function restAt(face) {
    elFlipCard.style.setProperty("--turn", face === "back" ? "180deg" : "0deg");
  }

  /* Cancel every running or scheduled motion and show `face` at rest. Safe to call at any time. */
  function settleFace(face) {
    desiredFace = null;
    restAt(face);
    endFlight();
    clearEntrance();
    clearHello();
    cancelConfetti();
    elCoverFace.style.transform = "";
    commitVisibleFace(face);
    syncRequestUi();
  }

  function crossEdge() {
    if (!flight || flight.crossed) return;
    flight.crossed = true;
    commitVisibleFace(flight.to);
    if (flight.to === "back") {
      clearSignatureExit(); // the front has just gone out of sight, so the reset is never seen
      if (document.body.dataset.mode === "view") fireConfetti();
    } else {
      playEntrance();
    }
  }

  function finishFlight(gen) {
    if (gen !== flightGen || !flight) return;
    if (!flight.rewinding) crossEdge(); // rAF may have been throttled in a background tab
    const landed = flight.rewinding ? flight.from : flight.to;
    restAt(landed);
    endFlight();
    if (landed === "back") clearEntrance();

    const next = desiredFace;
    const strength = desiredStrength;
    desiredFace = null;
    if (next && next !== landed) requestFace(next, strength);
    else syncRequestUi();
  }

  function watchFlight(gen) {
    flightRaf = null;
    if (gen !== flightGen || !flight || flight.crossed) return;
    const now = flight.clock.currentTime || 0;
    if (!flight.rewinding) {
      if (now >= flight.crossMs) {
        crossEdge();
        return;
      }
      // a couple of frames early, so the entrance is already moving when the front turns into view
      if (flight.to === "front" && now >= flight.crossMs - 40) playEntrance();
    }
    flightRaf = requestAnimationFrame(() => watchFlight(gen));
  }

  function armFlightTimeout(rate) {
    if (flipEndTimer) clearTimeout(flipEndTimer);
    const gen = flightGen;
    const now = flight.clock.currentTime || 0;
    const left = rate > 0 ? (flight.ms - now) / rate : now / -rate;
    flipEndTimer = setTimeout(() => finishFlight(gen), left + 120);
  }

  /* Before the 90deg pass a second tap simply plays the same motion backwards (or forwards again) */
  function setFlightDirection(rewind) {
    if (!flight || flight.rewinding === rewind) return;
    flight.rewinding = rewind;
    if (rewind && flight.to === "front" && elFlipCard.dataset.motion !== "hold") {
      holdEntrance();
    }
    const now = flight.clock.currentTime || 0;
    let rate = 1;
    if (rewind) {
      rate = now <= flight.leadMs ? -Math.max(2, now / 120) : -1.8;
    }
    try {
      [...activeAnims, ...exitAnims].forEach((a) => {
        a.currentTime = now;
        a.playbackRate = rate;
      });
      armFlightTimeout(rate);
    } catch {
      settleFace(rewind ? flight.from : flight.to);
    }
  }

  function startFlight(to, strength) {
    const base = DESIGN_MOTION[state.design] || DESIGN_MOTION.editorial;
    const exit = (to === "back" && SIGNATURE_EXIT[state.design]) || null;
    const fromDeg = to === "back" ? 0 : 180;
    const plan = planFlight(base, exit, fromDeg, fromDeg + 180, strength);
    const opts = { duration: plan.ms, easing: "linear", fill: "none" };

    // Straighten a greeting tilt that is still running instead of snapping it flat
    const tilt = elFlipCard.dataset.hello ? getComputedStyle(elCoverFace).transform : "none";
    clearHello();
    elCoverFace.style.transform = "";
    if (to === "front") holdEntrance();
    else clearEntrance();

    const clock = elFlipCard.animate(plan.turn, { ...opts, fill: "both" });
    activeAnims.push(clock);
    activeAnims.push(elCardLift.animate(plan.lift, opts));
    activeAnims.push(elCardShadow.animate(plan.shadow, opts));
    elFaceShades.forEach((s) => activeAnims.push(s.animate(plan.shade, opts)));
    if (tilt !== "none") {
      activeAnims.push(
        elCoverFace.animate(
          normalizeFrames([{ transform: tilt }, { transform: "rotateY(0deg)" }], { duration: 160, easing: "ease-out" }, plan.ms),
          opts
        )
      );
    }

    flight = {
      from: faceName(to !== "back"),
      to,
      ms: plan.ms,
      leadMs: plan.leadMs,
      crossMs: plan.crossMs,
      clock,
      crossed: false,
      rewinding: false,
    };
    if (exit) {
      try {
        playSignatureExit(exit, plan);
      } catch {
        clearSignatureExit(); // decoration only: the flip itself carries on
      }
    }

    const gen = flightGen;
    clock.onfinish = () => finishFlight(gen);
    armFlightTimeout(1);
    watchFlight(gen);
  }

  /* ---------- Explicit Face Request + Unified Toggle ---------- */
  function requestFace(face, strengthOverride = null) {
    if (flight) {
      if (!flight.crossed) {
        desiredFace = null;
        setFlightDirection(face === flight.from);
      } else {
        desiredFace = face === flight.to ? null : face;
        desiredStrength = strengthOverride;
      }
      syncRequestUi();
      return;
    }
    if (faceName(isShowingBack()) === face) return;

    if (reducedMotion || !elFlipCard.animate) {
      settleFace(face);
      return;
    }
    cancelConfetti();
    try {
      startFlight(face, strengthOverride ?? (face === "back" ? 1.0 : 0.75));
      syncRequestUi();
    } catch {
      settleFace(face);
    }
  }

  function toggleCardFace() {
    requestFace(requestedFace() === "back" ? "front" : "back");
  }

  function setMode(mode) {
    delete document.body.dataset.previewFront;
    document.body.dataset.mode = mode;
    document.body.dataset.recipient = isSharedRecipient ? "true" : "false";

    const isView = mode === "view";
    elBtnToggleMode.textContent = isView ? "편집하기" : "미리보기";
    elBtnReplayCover.classList.remove("is-hidden");
    [elBtnSavePng, elBtnSaveStory].forEach((btn) => {
      btn.classList.toggle("is-hidden", !isView);
    });
    elBtnMakeOwn.classList.add("is-hidden");

    settleFace(isView ? "front" : "back");
    if (isView && !reducedMotion) {
      holdEntrance();
      motionTimer = setTimeout(playEntrance, 120);
      elFlipCard.dataset.hello = "true";
      helloTimer = setTimeout(clearHello, 1200);
    }
  }

  function goHomeBuilder() {
    if (loadController) {
      loadController.abort();
      loadController = null;
    }
    const wasRecipient = isSharedRecipient;
    isSharedRecipient = false;
    if (wasRecipient) {
      Object.assign(state, DEFAULT_STATE);
      loadDraft();
      renderRecentList();
      elShareResult.classList.add("is-hidden");
      elShareUrlInput.value = "";
      syncInputs();
      render();
    }
    hideStatus();
    if (location.protocol !== "file:") {
      history.replaceState(null, "", "/");
    }
    setMode("builder");
  }

  /* ---------- Subtle 3D Tilt & Foil Glare bound to stable #cardScene ---------- */
  elCardScene.addEventListener("pointermove", (e) => {
    if (reducedMotion || flight || isShowingBack()) return;
    if (e.pointerType !== "mouse") return;

    const r = elCardScene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    elCoverFace.style.setProperty("--mx", `${x * 100}%`);
    elCoverFace.style.setProperty("--my", `${y * 100}%`);

    const rx = -(y - 0.5) * 14; // ±7deg tactile tilt on tactile designs
    const ry = (x - 0.5) * 14;
    if (!TILT_DESIGNS.has(state.design)) {
      elCoverFace.style.transform = "";
      return;
    }
    elCoverFace.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });

  elCardScene.addEventListener("pointerleave", () => {
    elCoverFace.style.transform = "";
  });

  /* Unified click handler: tap anywhere on card to toggle front <-> back */
  elCardScene.addEventListener("click", (e) => {
    // Only skip flip when text is actively selected inside the card itself
    const sel = window.getSelection && window.getSelection();
    if (sel && sel.toString().trim().length > 0 && elCardScene.contains(sel.anchorNode)) return;
    if (e.target && e.target.closest("a, input, textarea")) return;
    toggleCardFace();
  });

  elBtnReplayCover.addEventListener("click", () => {
    toggleCardFace();
  });

  /* ---------- API: Create & Load Shared Card ---------- */
  async function createShortLink() {
    if (location.protocol === "file:") {
      showToast("로컬 파일에서는 짧은 링크를 발급할 수 없습니다. 배포 후 이용해 주세요.");
      return;
    }

    if (!state.title.trim() && !state.message.trim()) {
      showToast("제목 또는 내용을 한 글자 이상 입력해 주세요.");
      return;
    }

    if (!state.from.trim()) {
      showToast("보내는 사람 이름을 입력해 주세요.");
      if (document.body.dataset.mode === "view") setMode("builder");
      inputs.from.focus();
      return;
    }

    const reqVersion = editVersion;
    const payload = {
      ...state,
      wish: state.showWish ? state.wish : "",
    };

    elBtnCreateLink.disabled = true;
    elBtnCreateLink.textContent = "생성 중...";

    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        throw new Error(data.error || "링크를 만들지 못했습니다.");
      }

      if (reqVersion !== editVersion) {
        showToast("생성 중 내용이 수정되었어요. 다시 눌러 새 링크를 만들어 주세요.");
        return;
      }

      elShareUrlInput.value = data.url;
      elShareOpenLink.href = data.url;
      elShareResult.classList.remove("is-hidden");
      elBtnNativeShare.classList.toggle("is-hidden", !navigator.share);

      if (document.body.dataset.mode === "view") {
        setMode("builder");
      }
      elShareResult.scrollIntoView({ behavior: "smooth", block: "nearest" });

      saveRecentItem({
        id: data.id || data.url.split("/").pop(),
        url: data.url,
        to: state.to,
        from: state.from,
        design: state.design,
        theme: state.theme,
        createdAt: new Date().toISOString(),
      });

      const copied = await copyText(data.url);
      showToast(
        copied
          ? "카드가 완성됐어요! 링크를 복사했습니다."
          : "카드가 완성됐어요. 복사 버튼을 눌러 전달해 주세요."
      );
    } catch (err) {
      const msg =
        err && err.message && !/failed to fetch|networkerror/i.test(err.message)
          ? err.message
          : "네트워크 연결을 확인하고 다시 시도해 주세요.";
      showToast(msg);
    } finally {
      elBtnCreateLink.disabled = false;
      elBtnCreateLink.textContent = "카드 보내기";
    }
  }

  async function loadSharedCard(id) {
    if (loadController) loadController.abort();
    loadController = new AbortController();

    isSharedRecipient = true;
    document.body.dataset.mode = "view";
    document.body.dataset.recipient = "true";
    elFlipCard.classList.remove("is-flipped");
    showStatus("카드를 불러오는 중입니다...", false);

    try {
      const res = await fetch(`/api/cards/${encodeURIComponent(id)}`, {
        signal: loadController.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.card) {
        throw new Error(data.error || "카드를 찾을 수 없습니다.");
      }
      applySafeCard(data.card);
      syncInputs();
      render();
      setMode("view");
      hideStatus();
    } catch (err) {
      if (err && err.name === "AbortError") return;
      showStatus(err.message || "카드를 찾을 수 없거나 만료되었습니다.", true);
    } finally {
      loadController = null;
    }
  }

  /* ---------- UI Event Wiring ---------- */
  if (motionQuery) {
    const onMotionPreference = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) settleFace(requestedFace());
    };
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", onMotionPreference);
    else motionQuery.addListener(onMotionPreference);
  }

  /* The sheep is drawn as flat shapes in index.html; group them once so the body can hop and roll
     while the ground shadow stays where it is */
  (() => {
    const svg = elCoverFace.querySelector(".art-sheep > svg");
    const [ground, ...body] = Array.from(svg.children);
    const group = (cls) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", cls);
      return g;
    };
    const hop = group("sheep-hop");
    const roll = group("sheep-roll");
    ground.setAttribute("class", "sheep-ground");
    roll.append(...body);
    hop.append(roll);
    svg.append(hop);
  })();

  $("btnStatusHome").addEventListener("click", goHomeBuilder);
  elBtnMakeOwn.addEventListener("click", goHomeBuilder);

  elBtnToggleMode.addEventListener("click", () => {
    setMode(document.body.dataset.mode === "view" ? "builder" : "view");
  });

  elBtnCreateLink.addEventListener("click", createShortLink);

  $("btnCopyShareUrl").addEventListener("click", async () => {
    const url = elShareUrlInput.value;
    if (!url) return;
    const copied = await copyText(url);
    showToast(copied ? "링크를 복사했어요!" : "주소를 직접 선택해 복사해 주세요.");
  });

  elBtnNativeShare.addEventListener("click", async () => {
    const url = elShareUrlInput.value;
    if (!url || !navigator.share) return;
    try {
      await navigator.share({
        title: `${state.from || "2027 신년 카드"}`,
        text: "눌러서 새해 인사를 확인해 보세요.",
        url,
      });
    } catch {
      // User cancelled share sheet
    }
  });

  elBtnKeepMessage.addEventListener("click", () => {
    state.to = "";
    elShareResult.classList.add("is-hidden");
    elShareUrlInput.value = "";
    editVersion += 1;
    syncInputs();
    render();
    scheduleSaveDraft();
    requestFace("back", 0.5);
    inputs.to.focus();
    showToast("본문은 그대로 두었어요. 받는 사람만 바꿔 보세요!");
  });

  elBtnSavePng.addEventListener("click", () => exportCardImage("postcard"));
  elBtnSaveStory.addEventListener("click", () => exportCardImage("story"));
  elBtnShareSavePng.addEventListener("click", () => exportCardImage("postcard"));
  elBtnShareSaveStory.addEventListener("click", () => exportCardImage("story"));

  elBtnClearRecent.addEventListener("click", () => {
    if (!window.confirm("이 브라우저에 저장된 최근 보낸 카드 목록을 비울까요?")) return;
    safeStorageRemove(RECENT_KEY);
    renderRecentList();
  });

  document.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      if (isPresetTextDirty()) {
        if (!window.confirm("작성 중인 문구가 선택한 프리셋으로 바뀝니다. 계속할까요?")) return;
      }
      document.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      Object.assign(state, preset);
      invalidateShareLink();
      syncInputs();
      render();
    });
  });

  document.querySelectorAll("[data-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme;
      invalidateShareLink();
      syncInputs();
      render();
    });
  });

  document.querySelectorAll(".design-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.design;
      if (!VALID_DESIGNS.has(next)) return;
      const wasFlying = Boolean(flight);
      state.design = next;
      invalidateShareLink();
      syncInputs();
      render();
      if (wasFlying) {
        settleFace("front"); // mid-flip: show the new design at once, no second animation on top
      } else if (isShowingBack()) {
        requestFace("front", 0.5);
      } else {
        holdEntrance();
        playEntrance();
      }
    });
  });

  [
    ["to", inputs.to],
    ["subline", inputs.subline],
    ["title", inputs.title],
    ["message", inputs.message],
    ["wish", inputs.wish],
    ["from", inputs.from],
    ["date", inputs.date],
  ].forEach(([key, el]) => {
    el.addEventListener("input", () => {
      state[key] = el.value;
      if (key === "subline") {
        requestFace("front", 0.5);
      } else if (key === "title" || key === "message" || key === "wish" || key === "date") {
        requestFace("back", 0.5);
      }
      invalidateShareLink();
      render();
    });
  });

  inputs.showWish.addEventListener("change", () => {
    state.showWish = inputs.showWish.checked;
    invalidateShareLink();
    render();
  });

  // Boot: use server-injected initial card JSON on /c/:id to eliminate double KV fetch & flash
  const initialScript = $("initialCard");
  if (initialScript) {
    try {
      const parsed = JSON.parse(initialScript.textContent || "null");
      if (parsed && typeof parsed === "object") {
        isSharedRecipient = true;
        applySafeCard(parsed);
        syncInputs();
        render();
        setMode("view");
        hideStatus();
        return;
      }
    } catch {
      // fall through to fetch path
    }
  }

  const pathMatch = location.pathname.match(CARD_PATH_RE);
  if (pathMatch) {
    loadSharedCard(pathMatch[1].toLowerCase());
  } else {
    const restored = loadDraft();
    renderRecentList();
    syncInputs();
    render();
    setMode("builder");
    if (restored) {
      showToast("이전에 작성하던 카드를 불러왔어요.");
    }
  }
})();
