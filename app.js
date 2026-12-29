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
      at: 0.44,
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
      at: 0.46,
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
      at: 0.45,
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
      at: 0.38,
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
        { transform: `translate3d(0,${-7 * k}px,${8 * k}px) scale(1.01,1.01) rotateX(${1.5 * k}deg) rotateZ(0deg)`, offset: 0.9 },
        { transform: "translate3d(0,0,0) scale(1,1) rotateX(0deg) rotateZ(0deg)", offset: 1 },
      ],
      at: 0.44,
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
      at: 0.44,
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
      at: 0.5,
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
      at: 0.46,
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
      at: 0.24, /* matches actual 90deg pass (~211ms) for stamp curve */
    },
  };
  const TILT_DESIGNS = new Set(["editorial", "winter", "sheep", "stamp"]);
  const PARTICLE_PRESETS = {
    headline: { count: 36, mode: "confetti" },
    winter: { count: 40, mode: "snow" },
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
  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  let confettiTimer = null;
  let confettiRaf = null;
  let motionTimer = null;
  let flipEndTimer = null;
  let helloTimer = null;
  let flipGen = 0;
  let isFlipping = false;
  let desiredFace = null; // "front" | "back" | null
  let desiredStrength = 0.8;
  let turnDeg = 180; // builder starts on back (180deg); view starts on front (0deg)
  let activeAnims = [];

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
  const elBtnMakeOwn = $("btnMakeOwn");

  const elShareResult = $("shareResult");
  const elShareUrlInput = $("shareUrlInput");
  const elShareOpenLink = $("shareOpenLink");
  const elBtnNativeShare = $("btnNativeShare");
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

  function invalidateShareLink() {
    editVersion += 1;
    elShareResult.classList.add("is-hidden");
    elShareUrlInput.value = "";
  }

  function applySafeCard(data) {
    state.theme = VALID_THEMES.has(data.theme) ? data.theme : DEFAULT_STATE.theme;
    state.design = VALID_DESIGNS.has(data.design) ? data.design : DEFAULT_STATE.design;
    state.to = typeof data.to === "string" ? data.to : DEFAULT_STATE.to;
    state.subline = typeof data.subline === "string" ? data.subline : DEFAULT_STATE.subline;
    state.title = typeof data.title === "string" ? data.title : DEFAULT_STATE.title;
    state.message = typeof data.message === "string" ? data.message : DEFAULT_STATE.message;
    state.showWish = typeof data.showWish === "boolean" ? data.showWish : DEFAULT_STATE.showWish;
    state.wish = state.showWish && typeof data.wish === "string" ? data.wish : "";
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
  }

  function render() {
    const flipped = elFlipCard.classList.contains("is-flipped");
    elFlipCard.className = `flip-card theme-${state.theme}${flipped ? " is-flipped" : ""}`;
    elFlipCard.dataset.design = state.design;

    elCardTo.textContent = state.to;
    renderLines(elCardTitle, state.title);
    elCardMessage.textContent = state.message;
    elCardWish.textContent = state.wish;
    elCardWishWrap.classList.toggle("is-hidden", !state.showWish);
    elCardFrom.textContent = state.from;
    elCardDate.textContent = state.date;

    elCoverTo.textContent = state.to || "Happy New Year";
    elCoverSubline.textContent = state.subline || "";
    elCoverFrom.textContent = state.from || "";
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
  function syncFaceAccessibility(isFlipped, mode) {
    if (mode === "builder") {
      elCoverFace.inert = true;
      elCoverFace.setAttribute("aria-hidden", "true");
      elCardFaceBack.inert = false;
      elCardFaceBack.removeAttribute("aria-hidden");
      return;
    }
    elCoverFace.inert = isFlipped;
    elCoverFace.setAttribute("aria-hidden", String(isFlipped));
    elCardFaceBack.inert = !isFlipped;
    elCardFaceBack.setAttribute("aria-hidden", String(!isFlipped));
  }

  /* ---------- Refresh-rate independent 1-shot upward paper confetti ---------- */
  function cancelConfetti() {
    if (confettiTimer) {
      clearTimeout(confettiTimer);
      confettiTimer = null;
    }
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
    if (REDUCED_MOTION || !elConfettiCanvas || !preset) return;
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
    const cardRect = elCardScene.getBoundingClientRect();
    const originX = cardRect.left + cardRect.width / 2;
    const originY = cardRect.top + cardRect.height * 0.42;

    const pieces = Array.from({ length: preset.count }, (_, i) => {
      const layer = i % 10 === 0 ? 1.5 : i % 3 === 0 ? 1.15 : 0.78;
      if (preset.mode === "snow") {
        return {
          x: Math.max(0, cardRect.left - 30) + Math.random() * (cardRect.width + 60),
          y: Math.max(20, cardRect.top - 20) + Math.random() * (cardRect.height * 0.3),
          vx: (Math.random() - 0.5) * 1.8 * layer,
          vy: (1.2 + Math.random() * 1.8) * layer,
          gravity: 0.018 * layer,
          drag: 0.996,
          size: (4.5 + Math.random() * 5.5) * layer,
          rot: 0,
          vrot: 0,
          flip: 0,
          vflip: 0,
          color: palette[i % palette.length],
          alpha: 0.9,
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

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (!p.circle) ctx.scale(1, Math.cos(p.flip));
        ctx.globalAlpha = Math.max(0, p.alpha);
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

  /* ---------- Unified WAAPI Choreography (rotateY + lift + shadow + shade) ---------- */
  function buildShadowFrames(at) {
    return [
      { opacity: 0.7, transform: "translateY(0) scale(1)", offset: 0 },
      { opacity: 0.85, transform: "translateY(2px) scale(0.97)", offset: Math.max(0.08, at - 0.3) },
      { opacity: 0.25, transform: "translateY(20px) scale(0.75)", offset: at },
      { opacity: 0.86, transform: "translateY(2px) scale(0.98)", offset: Math.min(0.86, at + 0.32) },
      { opacity: 0.7, transform: "translateY(0) scale(1)", offset: 1 },
    ];
  }

  function buildShadeFrames(at) {
    return [
      { opacity: 0, offset: 0 },
      { opacity: 0.3, offset: at },
      { opacity: 0, offset: Math.min(0.92, at + 0.38) },
      { opacity: 0, offset: 1 },
    ];
  }

  function cancelFlipAnims() {
    flipGen += 1;
    activeAnims.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // ignore
      }
    });
    activeAnims = [];
    if (flipEndTimer) {
      clearTimeout(flipEndTimer);
      flipEndTimer = null;
    }
    desiredFace = null;
    isFlipping = false;
  }

  function finishFlipCycle(gen, toDeg) {
    if (gen !== flipGen) return;
    elFlipCard.style.setProperty("--turn", `${toDeg}deg`);
    activeAnims.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // ignore
      }
    });
    activeAnims = [];
    if (flipEndTimer) {
      clearTimeout(flipEndTimer);
      flipEndTimer = null;
    }
    isFlipping = false;

    const currentFace = isShowingBack() ? "back" : "front";
    if (desiredFace && desiredFace !== currentFace) {
      const nextFace = desiredFace;
      const nextStrength = desiredStrength;
      desiredFace = null;
      requestFace(nextFace, nextStrength);
    } else {
      desiredFace = null;
    }
  }

  function runPickUpAndFlip(spec, fromDeg, toDeg, strength) {
    if (REDUCED_MOTION || !elFlipCard.animate) {
      elFlipCard.style.setProperty("--turn", `${toDeg}deg`);
      return;
    }
    const gen = ++flipGen;
    isFlipping = true;
    const opts = { duration: spec.ms, easing: "linear", fill: "none" };
    const turnOpts = { duration: spec.ms, easing: "linear", fill: "forwards" };

    let turnAnim = null;
    try {
      turnAnim = elFlipCard.animate(spec.turnFrames(fromDeg, toDeg), turnOpts);
      activeAnims.push(turnAnim);
      if (elCardLift && elCardLift.animate) {
        activeAnims.push(elCardLift.animate(spec.lift(strength), opts));
      }
      if (elCardShadow && elCardShadow.animate) {
        activeAnims.push(elCardShadow.animate(buildShadowFrames(spec.at), opts));
      }
      elFaceShades.forEach((s) => {
        if (s.animate) activeAnims.push(s.animate(buildShadeFrames(spec.at), opts));
      });
    } catch {
      finishFlipCycle(gen, toDeg);
      return;
    }

    if (turnAnim && turnAnim.finished) {
      turnAnim.finished.then(
        () => finishFlipCycle(gen, toDeg),
        () => {
          // cancelled safely
        }
      );
    }
    // Safety fallback if finished never resolves
    flipEndTimer = setTimeout(() => finishFlipCycle(gen, toDeg), spec.ms + 120);
  }

  function replaySignatureMotion(delayMs = 0) {
    if (REDUCED_MOTION) return;
    if (motionTimer) clearTimeout(motionTimer);
    delete elFlipCard.dataset.motion;
    const run = () => {
      motionTimer = null;
      void elFlipCard.offsetWidth;
      elFlipCard.dataset.motion = "play";
    };
    if (delayMs > 0) {
      motionTimer = setTimeout(run, delayMs);
    } else {
      run();
    }
  }

  function isShowingBack() {
    return elFlipCard.classList.contains("is-flipped");
  }

  /* ---------- Explicit Face Request + Unified Toggle ---------- */
  function requestFace(targetFace, strengthOverride = null, animate = true) {
    if (isFlipping && animate) {
      desiredFace = targetFace;
      desiredStrength = strengthOverride ?? 0.8;
      return;
    }
    const goBack = targetFace === "back";
    if (isShowingBack() === goBack) {
      if (!goBack) replaySignatureMotion(80);
      return;
    }

    const spec = DESIGN_MOTION[state.design] || DESIGN_MOTION.editorial;
    const strength = strengthOverride ?? (goBack ? 1.0 : 0.75);

    cancelConfetti();
    elCoverFace.style.transform = "";

    const fromDeg = turnDeg;
    turnDeg += 180;
    elFlipCard.classList.toggle("is-flipped", goBack);

    if (animate) {
      runPickUpAndFlip(spec, fromDeg, turnDeg, strength);
    } else {
      elFlipCard.style.setProperty("--turn", `${turnDeg}deg`);
    }

    const mode = document.body.dataset.mode;
    syncFaceAccessibility(goBack, mode === "view" ? "view" : "builder-toggle");

    if (mode === "view") {
      elBtnReplayCover.classList.remove("is-hidden");
      elBtnReplayCover.textContent = goBack ? "앞면 보기" : "뒷면 보기";
      if (isSharedRecipient) {
        elBtnMakeOwn.classList.toggle("is-hidden", !goBack);
      }
    } else {
      document.body.dataset.previewFront = goBack ? "false" : "true";
    }

    if (goBack && mode === "view" && PARTICLE_PRESETS[state.design]) {
      const delay = Math.round(spec.ms * spec.at);
      confettiTimer = setTimeout(() => {
        confettiTimer = null;
        if (document.body.dataset.mode === "view" && isShowingBack()) {
          fireConfetti();
        }
      }, delay);
    } else if (!goBack) {
      replaySignatureMotion(animate ? Math.round(spec.ms * Math.max(0.55, spec.at)) : 100);
    }
  }

  function toggleCardFace(animate = true, strengthOverride = null) {
    const baseFace = isFlipping && desiredFace ? desiredFace : isShowingBack() ? "back" : "front";
    requestFace(baseFace === "back" ? "front" : "back", strengthOverride, animate);
  }

  function setFaceImmediate(showBack) {
    cancelConfetti();
    cancelFlipAnims();
    elCoverFace.style.transform = "";
    turnDeg = showBack ? 180 : 0;
    elFlipCard.style.setProperty("--turn", `${turnDeg}deg`);
    elFlipCard.classList.toggle("is-flipped", showBack);
  }

  function setMode(mode) {
    cancelConfetti();
    cancelFlipAnims();
    delete document.body.dataset.previewFront;
    document.body.dataset.mode = mode;
    document.body.dataset.recipient = isSharedRecipient ? "true" : "false";

    if (helloTimer) {
      clearTimeout(helloTimer);
      helloTimer = null;
    }
    delete elFlipCard.dataset.hello;

    if (mode === "view") {
      setFaceImmediate(false);
      elBtnToggleMode.textContent = "편집하기";
      elBtnReplayCover.classList.remove("is-hidden");
      elBtnReplayCover.textContent = "뒷면 보기";
      elBtnMakeOwn.classList.add("is-hidden");
      syncFaceAccessibility(false, "view");
      replaySignatureMotion(120);
      if (!REDUCED_MOTION) {
        elFlipCard.dataset.hello = "true";
        helloTimer = setTimeout(() => {
          delete elFlipCard.dataset.hello;
          helloTimer = null;
        }, 1200);
      }
    } else {
      if (motionTimer) clearTimeout(motionTimer);
      setFaceImmediate(true);
      elBtnToggleMode.textContent = "미리보기";
      elBtnReplayCover.classList.add("is-hidden");
      elBtnMakeOwn.classList.add("is-hidden");
      syncFaceAccessibility(false, "builder");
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
      syncInputs();
      render();
      invalidateShareLink();
    }
    hideStatus();
    if (location.protocol !== "file:") {
      history.replaceState(null, "", "/");
    }
    setMode("builder");
  }

  /* ---------- Subtle 3D Tilt & Foil Glare bound to stable #cardScene ---------- */
  elCardScene.addEventListener("pointermove", (e) => {
    if (REDUCED_MOTION || isFlipping || isShowingBack()) return;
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
    toggleCardFace(true);
  });

  elBtnReplayCover.addEventListener("click", () => {
    toggleCardFace(true);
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

  document.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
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
      state.design = next;
      invalidateShareLink();
      syncInputs();
      render();
      requestFace("front", 0.5);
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
    syncInputs();
    render();
    setMode("builder");
  }
})();
