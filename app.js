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
      subline: "늘 감사하고 사랑합니다",
      title: "올 한 해도 건강하고\n웃음 가득한 한 해 되세요",
      message:
        "언제나 든든하게 응원해주고 곁에 있어줘서 정말 감사합니다. 2027년에는 아프지 말고 건강하시고, 함께 모여서 웃을 일이 더 많은 한 해가 되었으면 좋겠습니다.",
      wish: "모두 건강하고 평안한 2027년 보내기",
    },
    work: {
      to: "To. 함께 고생한 동료님께",
      subline: "올 한 해도 감사합니다",
      title: "새해 복 많이 받으시고\n멋진 한 해 되시길 응원합니다",
      message:
        "지난 한 해 동안 함께 일하며 정말 많이 배우고 감사했습니다. 2027년에도 건강하시고, 준비하시는 모든 일에 좋은 결과와 기분 좋은 여유가 함께하길 바랍니다.",
      wish: "칼퇴, 성공적인 프로젝트, 그리고 건강!",
    },
    lover: {
      to: "To. 내가 제일 좋아하는 사람",
      subline: "올해도 함께라서 좋아요",
      title: "2027년의 시작을\n너와 함께할 수 있어서 행복해",
      message:
        "작년 내내 내 하루를 제일 따뜻하게 만들어줘서 고마워. 올해도 서두르지 않고 우리만의 속도로, 오래 기억될 좋은 추억들을 같이 만들어가자.",
      wish: "사계절 내내 함께 웃으며 보내기",
    },
  };

  const VALID_THEMES = new Set(["white", "butter", "midnight"]);
  const CARD_PATH_RE = /^\/c\/([2-9a-hj-km-np-z]{6})\/?$/i;

  const DEFAULT_STATE = {
    theme: "white",
    to: PRESETS.warm.to,
    subline: PRESETS.warm.subline,
    title: PRESETS.warm.title,
    message: PRESETS.warm.message,
    wish: PRESETS.warm.wish,
    showWish: true,
    from: "From. 민수",
    date: "2027. 01. 01",
  };

  const state = { ...DEFAULT_STATE };
  let isSharedRecipient = false;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  const elCard = $("card");
  const elStatusBox = $("statusBox");
  const elStatusText = $("statusText");
  const elBtnStatusHome = $("btnStatusHome");

  const elCardTo = $("cardTo");
  const elCardSubline = $("cardSubline");
  const elCardTitle = $("cardTitle");
  const elCardMessage = $("cardMessage");
  const elCardWishWrap = $("cardWishWrap");
  const elCardWish = $("cardWish");
  const elCardFrom = $("cardFrom");
  const elCardDate = $("cardDate");

  const elCoverOverlay = $("coverOverlay");
  const elCoverCard = $("coverCard");
  const elCoverTo = $("coverTo");
  const elCoverFrom = $("coverFrom");
  const elBtnToggleMode = $("btnToggleMode");
  const elBtnCreateLink = $("btnCreateLink");
  const elBtnReplayCover = $("btnReplayCover");
  const elBtnMakeOwn = $("btnMakeOwn");

  const elShareResult = $("shareResult");
  const elShareUrlInput = $("shareUrlInput");
  const elShareOpenLink = $("shareOpenLink");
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

  function applySafeCard(data) {
    state.theme = VALID_THEMES.has(data.theme) ? data.theme : DEFAULT_STATE.theme;
    state.to = typeof data.to === "string" ? data.to : DEFAULT_STATE.to;
    state.subline = typeof data.subline === "string" ? data.subline : DEFAULT_STATE.subline;
    state.title = typeof data.title === "string" ? data.title : DEFAULT_STATE.title;
    state.message = typeof data.message === "string" ? data.message : DEFAULT_STATE.message;
    state.wish = typeof data.wish === "string" ? data.wish : DEFAULT_STATE.wish;
    state.showWish = typeof data.showWish === "boolean" ? data.showWish : DEFAULT_STATE.showWish;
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
  }

  function render() {
    elCard.className = `card theme-${state.theme}`;
    elCoverCard.className = `cover-card theme-${state.theme}`;

    elCardTo.textContent = state.to;
    elCardSubline.textContent = state.subline;
    renderLines(elCardTitle, state.title);
    elCardMessage.textContent = state.message;
    elCardWish.textContent = state.wish;
    elCardWishWrap.classList.toggle("is-hidden", !state.showWish);
    elCardFrom.textContent = state.from;
    elCardDate.textContent = state.date;

    elCoverTo.textContent = state.to || "Happy New Year";
    elCoverFrom.textContent = state.from || "";
  }

  function showStatus(text, showHomeBtn = false) {
    elCard.classList.add("is-hidden");
    elStatusBox.classList.remove("is-hidden");
    elStatusText.textContent = text;
    elBtnStatusHome.classList.toggle("is-hidden", !showHomeBtn);
  }

  function hideStatus() {
    elStatusBox.classList.add("is-hidden");
    elCard.classList.remove("is-hidden");
  }

  let isOpeningCover = false;

  function showCover() {
    isOpeningCover = false;
    elCoverCard.classList.remove("is-opening");
    elCoverOverlay.classList.remove("is-closing");
    elCoverOverlay.hidden = false;
  }

  function setMode(mode) {
    document.body.dataset.mode = mode;
    if (mode === "view") {
      elBtnToggleMode.textContent = isSharedRecipient ? "나도 만들기" : "편집하기";
      elBtnReplayCover.classList.remove("is-hidden");
      elBtnMakeOwn.classList.toggle("is-hidden", !isSharedRecipient);
      showCover();
    } else {
      elBtnToggleMode.textContent = "미리보기";
      elBtnReplayCover.classList.add("is-hidden");
      elBtnMakeOwn.classList.add("is-hidden");
      elCoverOverlay.hidden = true;
    }
  }

  function goHomeBuilder() {
    isSharedRecipient = false;
    hideStatus();
    if (location.protocol !== "file:") {
      history.replaceState(null, "", "/");
    }
    setMode("builder");
  }

  async function createShortLink() {
    if (location.protocol === "file:") {
      showToast("로컬 파일에서는 짧은 링크를 발급할 수 없습니다. 배포 후 이용해 주세요.");
      return;
    }

    if (!state.title.trim() && !state.message.trim()) {
      showToast("제목 또는 내용을 한 글자 이상 입력해 주세요.");
      return;
    }

    elBtnCreateLink.disabled = true;
    elBtnCreateLink.textContent = "생성 중...";

    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        throw new Error(data.error || "링크를 만들지 못했습니다.");
      }

      elShareUrlInput.value = data.url;
      elShareOpenLink.href = data.url;
      elShareResult.classList.remove("is-hidden");

      const copied = await copyText(data.url);
      showToast(
        copied
          ? "짧은 링크를 만들고 복사했어요!"
          : "짧은 링크가 생성됐어요. 복사 버튼을 눌러주세요."
      );
    } catch (err) {
      showToast(err.message || "서버 연결을 확인해 주세요.");
    } finally {
      elBtnCreateLink.disabled = false;
      elBtnCreateLink.textContent = "짧은 링크 만들기";
    }
  }

  async function loadSharedCard(id) {
    isSharedRecipient = true;
    document.body.dataset.mode = "view";
    elCoverOverlay.hidden = true;
    showStatus("카드를 불러오는 중입니다...", false);

    try {
      const res = await fetch(`/api/cards/${encodeURIComponent(id)}`);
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
      showStatus(err.message || "카드를 찾을 수 없거나 만료되었습니다.", true);
    }
  }

  // Events
  elCoverCard.addEventListener("click", () => {
    if (isOpeningCover) return;
    isOpeningCover = true;
    elCoverCard.classList.add("is-opening");
    setTimeout(() => {
      if (!isOpeningCover) return;
      elCoverOverlay.classList.add("is-closing");
      setTimeout(() => {
        if (!isOpeningCover) return;
        elCoverOverlay.hidden = true;
      }, 320);
    }, 180);
  });

  $("btnEditFromCover").addEventListener("click", goHomeBuilder);
  $("btnStatusHome").addEventListener("click", goHomeBuilder);
  elBtnMakeOwn.addEventListener("click", goHomeBuilder);

  elBtnToggleMode.addEventListener("click", () => {
    if (isSharedRecipient) {
      goHomeBuilder();
      return;
    }
    setMode(document.body.dataset.mode === "view" ? "builder" : "view");
  });

  elBtnReplayCover.addEventListener("click", showCover);
  $("btnPrint").addEventListener("click", () => window.print());
  elBtnCreateLink.addEventListener("click", createShortLink);

  $("btnCopyShareUrl").addEventListener("click", async () => {
    const url = elShareUrlInput.value;
    if (!url) return;
    const copied = await copyText(url);
    showToast(copied ? "링크를 복사했어요!" : "주소를 직접 선택해 복사해 주세요.");
  });

  document.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      document.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      Object.assign(state, preset);
      syncInputs();
      render();
    });
  });

  document.querySelectorAll("[data-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme;
      syncInputs();
      render();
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
      render();
    });
  });

  inputs.showWish.addEventListener("change", () => {
    state.showWish = inputs.showWish.checked;
    render();
  });

  // Boot
  const pathMatch = location.pathname.match(CARD_PATH_RE);
  if (pathMatch) {
    loadSharedCard(pathMatch[1].toLowerCase());
  } else {
    syncInputs();
    render();
    setMode("builder");
  }
})();
