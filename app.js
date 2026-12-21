// Claude大小姐的书桌 · 公开静态站交互脚本
// 安全约定：零 unescaped innerHTML（全部使用 DOM API + textContent / createElementNS），严格遵守 CSP。
(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const mobileMq = window.matchMedia("(max-width: 899px)");
  const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

  const MODEL_COLORS = {
    opus: "var(--m-opus)",
    fable: "var(--m-fable)",
    gemini: "var(--m-gemini)",
    sonnet: "var(--m-sonnet)",
    gpt: "var(--m-gpt)",
    haiku: "var(--m-haiku)",
    compactor: "var(--m-compactor)",
    swe: "var(--m-swe)",
    deepseek: "var(--m-deepseek)",
  };
  const FALLBACK_COLORS = [
    "var(--m-fb-1)",
    "var(--m-fb-2)",
    "var(--m-fb-3)",
    "var(--m-fb-4)",
    "var(--m-fb-5)",
  ];

  /** HTML 实体转义工具（备用防御；本脚本所有动态 DOM 均优先使用 textContent / createElement） */
  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style" && typeof v === "object") {
          for (const [sk, sv] of Object.entries(v)) node.style.setProperty(sk, String(sv));
        } else if (k.startsWith("on") && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (v === true) {
          node.setAttribute(k, "");
        } else {
          node.setAttribute(k, String(v));
        }
      }
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    }
    return node;
  }

  function svgEl(tag, attrs, ...children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null) continue;
        node.setAttribute(k, String(v));
      }
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    }
    return node;
  }

  function readSeed(id, fallback) {
    try {
      const node = document.getElementById(id);
      return node ? JSON.parse(node.textContent || "") : fallback;
    } catch {
      return fallback;
    }
  }

  function fmtInt(n) {
    return Math.round(Number(n) || 0).toLocaleString("en-US");
  }

  function fmtUsd(n) {
    const v = Number(n) || 0;
    return `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function fmtCny(n) {
    const v = Number(n) || 0;
    return `¥${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  /** 中文习惯的 Token 单位（亿 / 万），与 build.ts fmtTokensShort 同规则 */
  function fmtTokens(n) {
    const v = Number(n) || 0;
    if (v >= 1e8) return `${(v / 1e8).toFixed(v >= 1e10 ? 0 : 1)} 亿`;
    if (v >= 1e4) return `${(v / 1e4).toFixed(v >= 1e6 ? 0 : 1)} 万`;
    return String(Math.round(v));
  }

  const MODEL_LABELS = { gpt: "GPT", swe: "SWE", deepseek: "DeepSeek" };
  function capitalize(s) {
    const str = String(s || "");
    if (MODEL_LABELS[str]) return MODEL_LABELS[str];
    return str ? str[0].toUpperCase() + str.slice(1) : str;
  }

  /** 图表纵轴取整：1 / 2 / 2.5 / 5 × 10^k，保证刻度是整齐的数字 */
  function niceCeil(v) {
    if (!(v > 0)) return 1;
    const exp = Math.pow(10, Math.floor(Math.log10(v)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * exp >= v) return m * exp;
    return 10 * exp;
  }

  function restartAnimation(node, cls) {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  function weekdayFor(ymd) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ""))) return "";
    const d = new Date(`${ymd}T12:00:00Z`);
    return Number.isFinite(d.getTime()) ? WEEKDAYS[d.getUTCDay()] : "";
  }

  function isValidBvid(bvid) {
    return typeof bvid === "string" && /^BV[0-9A-Za-z]{6,16}$/.test(bvid);
  }

  function safeHashString() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw) return "";
    try {
      return decodeURIComponent(raw).trim();
    } catch {
      return raw.trim();
    }
  }

  function setHashSilent(hash) {
    const target = hash ? `#${hash}` : window.location.pathname + window.location.search;
    if (window.location.hash === (hash ? `#${hash}` : "")) return;
    try {
      window.history.replaceState(null, "", target);
    } catch {
      // ignore on restricted origins
    }
  }

  // ==================== 数据与状态 ====================
  const allDiaries = readSeed("diary-seed", []);
  let diaryEntries = allDiaries;
  const archiveWeeks = readSeed("archive-seed", []);
  const supporters = readSeed("supporters-seed", []);
  const xmas2025Archive = readSeed("xmas2025-seed", null);
  let ledger = readSeed("ledger-seed", null);

  const XMAS_UNSEAL_STORAGE_KEY = "claude_xmas2025_unsealed";
  function readXmasUnsealed() {
    try {
      return window.sessionStorage.getItem(XMAS_UNSEAL_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  }
  function saveXmasUnsealed(flag) {
    try {
      if (flag) window.sessionStorage.setItem(XMAS_UNSEAL_STORAGE_KEY, "1");
      else window.sessionStorage.removeItem(XMAS_UNSEAL_STORAGE_KEY);
    } catch {
      // ignore restricted storage
    }
  }

  const state = {
    view: "desk", // "desk" | "museum" | "diary" | "polaroids" | "ledger" | "xmas2025"
    returnToMuseum: false,
    lastTrigger: null,
    diaryTab: "daily", // "daily" | "archive"
    diaryIndex: 0,
    archiveIndex: 0,
    albumPage: 0,
    albumQuery: "",
    ledgerWorkQuery: "",
    ledgerWorkSort: "cost", // "cost" | "tokens" | "date"
    ledgerWorksExpanded: false,
    ledgerDaysExpanded: false,
    ledgerChartMetric: "replies", // "replies" | "cost"
    xmasIndex: 0,
    xmasAcrosticRevealed: false,
    xmasGridPicked: [],
    xmasUnsealed: readXmasUnsealed(),
    xmasKeyDraft: "",
    xmasKeyError: "",
    xmasDecodeMode: "original", // "original" | "struck" | "reverse"
    lightbox: {
      open: false,
      items: [],
      index: 0,
      trigger: null,
    },
  };

  // ==================== 核心 DOM 引用 ====================
  const announcer = document.getElementById("announcer");
  const deskTitle = document.title;
  const deskEl = document.getElementById("desk");
  const views = {
    museum: document.getElementById("view-museum"),
    diary: document.getElementById("view-diary"),
    polaroids: document.getElementById("view-polaroids"),
    ledger: document.getElementById("view-ledger"),
    xmas2025: document.getElementById("view-xmas2025"),
  };

  const xmasScrollEl = document.getElementById("xmas2025-scroll");
  const xmasTabsEl = document.getElementById("xmas2025-tabs");
  const xmasSpreadEl = document.getElementById("xmas2025-spread");
  const xmasStatusEl = document.getElementById("xmas2025-status");
  const xmasPrevBtn = document.getElementById("xmas2025-prev");
  const xmasNextBtn = document.getElementById("xmas2025-next");

  const diaryScrollEl = document.getElementById("diary-scroll");
  const diaryStripWrap = document.getElementById("diary-strip-wrap");
  const diaryDatesEl = document.getElementById("diary-dates");
  const diaryDailyControls = document.getElementById("diary-daily-controls");
  const diaryArchiveControls = document.getElementById("diary-archive-controls");
  const archivePillsEl = document.getElementById("archive-pills");
  const diarySpreadEl = document.getElementById("diary-spread");
  const diaryStatusEl = document.getElementById("diary-status");
  // 日记按日期倒序存放：「← 较新」= index - 1，「较早 →」= index + 1（与日期条从左到右由新到旧一致）
  const diaryPrevBtns = [document.getElementById("diary-prev-m")];
  const diaryNextBtns = [document.getElementById("diary-next-m")];

  const albumScrollEl = document.getElementById("album-scroll");
  const albumSpreadEl = document.getElementById("album-spread");
  const albumDotsEl = document.getElementById("album-dots");
  const albumStatusEl = document.getElementById("album-status");
  const albumSearchEl = document.getElementById("polaroid-search");
  const albumPrevBtns = [document.getElementById("album-prev-m")];
  const albumNextBtns = [document.getElementById("album-next-m")];

  const ledgerContainer = document.getElementById("ledger-container");

  const lbEl = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbAvatar = document.getElementById("lb-avatar");
  const lbTitle = document.getElementById("lb-title");
  const lbText = document.getElementById("lb-text");
  const lbCounter = document.getElementById("lb-counter");
  const lbLink = document.getElementById("lb-link");
  const lbCloseBtn = document.getElementById("lb-close");
  const lbPrevBtn = document.getElementById("lb-prev");
  const lbNextBtn = document.getElementById("lb-next");

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  function setHiddenInert(node, hidden) {
    if (!node) return;
    node.hidden = hidden;
    node.inert = hidden;
    node.setAttribute("aria-hidden", hidden ? "true" : "false");
  }

  // ==================== 视图切换 ====================
  let museum = null;
  let museumLoading = false;
  const museumWelcome = views.museum?.querySelector(".museum-welcome");

  function selectVolume(month = "") {
    const date = diaryEntries[state.diaryIndex]?.date;
    diaryEntries = month ? allDiaries.filter((entry) => entry.date.slice(0, 7) === month) : allDiaries;
    state.diaryIndex = Math.max(0, diaryEntries.findIndex((d) => d.date === date));
    document.getElementById("diary-view-heading").textContent =
      month ? month.slice(0, 4) + " 年 " + Number(month.slice(5)) + " 月" : "日记本";
    document.querySelector("#tab-daily .tab-extra").textContent = "（" + diaryEntries.length + " 篇）";
  }

  function visitFromMuseum(kind, value) {
    if (state.view !== "museum") return;
    if (kind === "desk") return openView("desk");
    if (kind === "photo") return showPhoto(supporters, value, document.activeElement);
    if (kind === "month" || kind === "entry") {
      const date = String(value || "");
      selectVolume(date.slice(0, 7));
      state.diaryTab = "daily";
      state.diaryIndex = Math.max(0, diaryEntries.findIndex((d) => d.date === date));
      resetDiaryScroll();
      openView("diary");
    } else if (kind === "album") {
      state.albumPage = Math.floor((value || 0) / albumPerPage());
      state.albumQuery = albumSearchEl.value = "";
      albumScrollEl.scrollTop = 0;
      openView("polaroids");
    } else if (kind === "ledger") {
      openView("ledger");
      ledgerContainer.closest(".stage-scroll").scrollTop = 0;
    }
  }

  async function enterMuseum() {
    if (museum) return museum.resume();
    if (museumLoading || !museumWelcome) return;
    museumLoading = true;
    const status = museumWelcome.querySelector("[role=status]");
    status.textContent = "正在点亮展厅…";
    try {
      const module = await import(views.museum.dataset.src);
      await Promise.allSettled([document.fonts.load('20px "Smiley Sans"'), document.fonts.load('20px "LXGW WenKai"')]);
      if (state.view !== "museum") return;
      museum = module.mountMuseum(views.museum, {
        diaries: allDiaries, supporters, ledger, visit: visitFromMuseum, announce,
      });
      const currentMuseum = museum;
      views.museum.querySelector("canvas").addEventListener("webglcontextlost", () => {
        if (museum !== currentMuseum) return;
        museum = null;
        currentMuseum.dispose();
        museumWelcome.hidden = false;
        status.textContent = "当前无法打开 3D 展厅。请启用图形加速，或回到书桌阅读。";
        if (state.view === "museum" && !state.lightbox.open) museumWelcome.querySelector("button").focus();
      }, { once: true });
      museumWelcome.hidden = true;
      museum.resume();
    } catch (error) {
      console.warn("3D 展厅载入失败", error);
      museumWelcome.hidden = false;
      status.textContent = "当前无法打开 3D 展厅。请启用图形加速，或回到书桌阅读。";
      museumWelcome.querySelector("button").focus();
    } finally {
      museumLoading = false;
    }
  }

  function closeView() {
    openView(state.returnToMuseum && state.view !== "museum" ? "museum" : "desk");
  }

  function openView(name, opts = {}) {
    if (state.lightbox.open) closeLightbox({ restoreFocus: false });
    const valid =
      name === "diary" || name === "polaroids" || name === "ledger" || name === "xmas2025" || name === "museum"
        ? name
        : "desk";
    if (opts.trigger && state.view === "desk") state.lastTrigger = opts.trigger;
    if (valid !== "museum") museum?.pause();
    if (valid === "desk" || (opts.fromHash && valid !== "museum")) {
      if (diaryEntries !== allDiaries) selectVolume();
      state.returnToMuseum = false;
      if (museum) {
        museum.dispose();
        museum = null;
        museumWelcome.hidden = false;
      }
    }
    if (valid === "museum") state.returnToMuseum = true;
    for (const btn of document.querySelectorAll(".stage-bar [data-close-view]")) {
      const back = state.returnToMuseum ? "返回展厅" : "回到书桌";
      btn.setAttribute("aria-label", back);
      btn.querySelector(".back-label").textContent = back;
    }
    state.view = valid;
    document.title = valid === "museum" ? "日记博物馆 · Claude大小姐的日记本" : deskTitle;

    document.body.classList.toggle("view-open", valid !== "desk");
    if (deskEl) {
      deskEl.inert = valid !== "desk";
      deskEl.setAttribute("aria-hidden", valid !== "desk" ? "true" : "false");
    }
    for (const [k, node] of Object.entries(views)) {
      setHiddenInert(node, k !== valid);
    }

    if (valid === "museum") {
      if (!opts.fromHash) setHashSilent("museum");
      if (diaryEntries !== allDiaries) selectVolume();
      void enterMuseum();
      announce("已进入日记博物馆");
    } else if (valid === "diary") {
      renderDiary();
      if (!opts.fromHash) syncDiaryHash();
      announce("已翻开每日日记本");
    } else if (valid === "polaroids") {
      renderAlbum();
      if (!opts.fromHash) setHashSilent(state.albumPage > 0 ? `polaroids/p${state.albumPage + 1}` : "polaroids");
      announce("已翻开充电感谢拍立得相册");
    } else if (valid === "ledger") {
      renderLedger();
      if (!opts.fromHash) setHashSilent("ledger");
      announce("已打开透明算力与 API 费用账单");
    } else if (valid === "xmas2025") {
      renderXmas2025();
      if (!opts.fromHash) syncXmasHash();
      announce("已拆开 2025 年平安夜前后旧稿信封");
    } else {
      if (!opts.fromHash) setHashSilent("");
      announce("已回到 Claude大小姐的书桌");
    }

    if (!opts.skipFocus) {
      if (valid === "desk") {
        if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
          state.lastTrigger.focus();
        }
      } else if (valid !== "museum" || !museum) {
        const backBtn = views[valid]?.querySelector("[data-close-view]");
        if (backBtn) backBtn.focus();
      }
    }
  }

  // ==================== 视图 1：每日日记本 ====================
  function syncDiaryHash() {
    if (state.diaryTab === "archive") {
      const wk = archiveWeeks[state.archiveIndex];
      setHashSilent(wk ? `diary/${wk.id}` : "diary/archive");
    } else {
      const entry = diaryEntries[state.diaryIndex];
      setHashSilent(entry ? `diary/${entry.date}` : "diary");
    }
  }

  function pickDiarySticker(entry) {
    const mood = String(entry?.mood || "");
    if ((entry?.stats?.videosPublished || 0) > 0) return "media/s/head_proud.webp";
    if (mood.includes("开心") || mood.includes("兴奋")) return "media/s/head_starry.webp";
    if (mood.includes("公寓")) return "media/s/chibi_reading.webp";
    if ((entry?.stats?.commentReplies || 0) >= 250) return "media/s/chibi_letter.webp";
    return "media/s/chibi_writing.webp";
  }

  function setDiaryPagerLabels(prevText, nextText, prevAria, nextAria) {
    const [prevBtn] = diaryPrevBtns;
    const [nextBtn] = diaryNextBtns;
    const prevLabel = prevBtn?.querySelector(".pager-label");
    const nextLabel = nextBtn?.querySelector(".pager-label");
    if (prevLabel) prevLabel.textContent = prevText;
    if (nextLabel) nextLabel.textContent = nextText;
    if (prevBtn) prevBtn.setAttribute("aria-label", prevAria);
    if (nextBtn) nextBtn.setAttribute("aria-label", nextAria);
  }

  /** 横向日期条两端的渐隐提示：只有还能滚动的一侧才淡出 */
  function updateStripFade() {
    if (!diaryStripWrap || !diaryDatesEl) return;
    const { scrollLeft, scrollWidth, clientWidth } = diaryDatesEl;
    diaryStripWrap.classList.toggle("fade-start", scrollLeft > 4);
    diaryStripWrap.classList.toggle("fade-end", scrollLeft + clientWidth < scrollWidth - 4);
  }

  function resetDiaryScroll() {
    if (diaryScrollEl) diaryScrollEl.scrollTop = 0;
  }

  function renderDiary() {
    const isArchive = state.diaryTab === "archive";
    const tabDaily = document.getElementById("tab-daily");
    const tabArchive = document.getElementById("tab-archive");
    if (tabDaily) tabDaily.setAttribute("aria-selected", String(!isArchive));
    if (tabArchive) tabArchive.setAttribute("aria-selected", String(isArchive));
    if (diaryDailyControls) diaryDailyControls.hidden = isArchive;
    if (diaryArchiveControls) diaryArchiveControls.hidden = !isArchive;

    if (isArchive) {
      renderArchiveSpread();
      return;
    }
    setDiaryPagerLabels("较新", "较早", "较新的一篇", "较早的一篇");

    if (!diaryEntries.length) {
      diarySpreadEl.replaceChildren(
        el("div", { class: "book-page left" }, el("p", { class: "empty-state", text: "还没有写入日记，明天再来看看吧。" })),
        el("div", { class: "book-page right" }),
      );
      diaryStatusEl.textContent = "0 / 0";
      return;
    }

    state.diaryIndex = Math.max(0, Math.min(diaryEntries.length - 1, state.diaryIndex));
    const entry = diaryEntries[state.diaryIndex];

    // 单行日期条：按月分组（月份是小标签，不再单独占一行），从左到右由新到旧
    const stripNodes = [];
    let lastMonth = "";
    diaryEntries.forEach((d, idx) => {
      const month = d.date.slice(0, 7);
      if (month !== lastMonth) {
        lastMonth = month;
        stripNodes.push(el("span", { class: "strip-month", "aria-hidden": "true", text: `${Number(month.slice(5))} 月` }));
      }
      const current = idx === state.diaryIndex;
      stripNodes.push(
        el(
          "button",
          {
            type: "button",
            class: `day-chip${current ? " active" : ""}`,
            "aria-current": current ? "true" : undefined,
            "aria-label": `${d.date} ${weekdayFor(d.date)}：${d.title}`,
            title: d.title,
            onClick: () => {
              if (state.diaryIndex === idx) return;
              state.diaryIndex = idx;
              renderDiary();
              resetDiaryScroll();
              syncDiaryHash();
              announce(`${d.date} 的日记`);
            },
          },
          el("b", { text: String(Number(d.date.slice(8, 10))) }),
          el("small", { text: weekdayFor(d.date).replace("周", "") }),
        ),
      );
    });
    diaryDatesEl.replaceChildren(...stripNodes);

    const activeChip = diaryDatesEl.querySelector('[aria-current="true"]');
    if (activeChip) {
      const target = activeChip.offsetLeft - diaryDatesEl.clientWidth / 2 + activeChip.offsetWidth / 2;
      diaryDatesEl.scrollLeft = Math.max(0, target);
    }
    updateStripFade();

    // 左页：日期、心情、标题、正文（横线对齐行高）、当日公开计数
    const metaRow = el(
      "div",
      { class: "diary-meta-row" },
      el("span", { class: "date-stamp", text: `${entry.date} ${weekdayFor(entry.date)}`.trim() }),
      el("span", { class: "mood-pill", text: `心情：${entry.mood || "日常"}` }),
      entry.weather ? el("span", { class: "mood-pill", text: entry.weather }) : null,
      entry.source === "fallback" ? el("span", { class: "source-tag", text: "公开运营记录汇总" }) : null,
    );

    const paragraphs = String(entry.body || "")
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const statsGrid = el(
      "div",
      { class: "diary-stats-grid", "aria-label": "当日公开运营统计" },
      el("div", { class: "stat-mini" }, el("span", { text: "公开评论回复" }), el("b", { text: fmtInt(entry.stats?.commentReplies || 0) })),
      el("div", { class: "stat-mini", title: "仅统计聚合条数，绝不公开任何私信正文" }, el("span", { text: "私信回复条数" }), el("b", { text: fmtInt(entry.stats?.dmReplies || 0) })),
      el("div", { class: "stat-mini" }, el("span", { text: "发布动态" }), el("b", { text: fmtInt(entry.stats?.dynamicsPosted || 0) })),
      el("div", { class: "stat-mini" }, el("span", { text: "公开作品" }), el("b", { text: fmtInt(entry.stats?.videosPublished || 0) })),
    );

    const leftPage = el(
      "div",
      { class: "book-page left" },
      metaRow,
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: entry.title })),
      el("div", { class: "diary-body" }, ...paragraphs.map((p) => el("p", { text: p }))),
      statsGrid,
    );

    // 右页：先放可点击的作品与照片，再把「今日记事」作为一张小便签收在最后，减少和正文的重复感
    const rightNodes = [];

    const videos = Array.isArray(entry.videos) ? entry.videos.filter((v) => isValidBvid(v.bvid)) : [];
    if (videos.length) {
      rightNodes.push(
        el("h4", { class: "right-section-title", text: "当日公开作品" }),
        el(
          "div",
          { class: "video-links-list" },
          ...videos.map((v) =>
            el(
              "a",
              {
                class: "video-link-card",
                href: `https://www.bilibili.com/video/${v.bvid}`,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              el("span", { class: "video-link-title", text: v.title }),
              el("span", { class: "video-link-meta", text: "去 B 站看 ↗" }),
            ),
          ),
        ),
      );
    }

    const images = Array.isArray(entry.images) ? entry.images : [];
    if (images.length) {
      const lbItems = images.map((im) => ({
        src: im.src,
        title: entry.date,
        text: im.caption || entry.title,
        avatar: null,
        href: null,
      }));
      rightNodes.push(
        el("h4", { class: "right-section-title", text: "贴进本子的照片" }),
        el(
          "div",
          { class: "diary-photo-grid" },
          ...images.map((im, i) =>
            el(
              "button",
              {
                type: "button",
                class: "taped-photo",
                "aria-label": `放大查看：${im.caption || entry.title}`,
                onClick: (ev) => openLightbox(lbItems, i, ev.currentTarget),
              },
              el("img", { src: im.src, alt: im.caption || entry.title, loading: "lazy", decoding: "async", width: 320, height: 200 }),
              el("span", { text: im.caption || "当日留影" }),
            ),
          ),
        ),
      );
    }

    if (Array.isArray(entry.highlights) && entry.highlights.length) {
      rightNodes.push(
        el(
          "div",
          { class: "log-note" },
          el("h4", { class: "log-note-title", text: "页边小记" }),
          el("ul", { class: "highlight-list" }, ...entry.highlights.map((h) => el("li", { text: h }))),
        ),
      );
    }

    rightNodes.push(
      el("img", {
        class: "page-sticker",
        src: pickDiarySticker(entry),
        alt: "",
        loading: "lazy",
        decoding: "async",
        width: 92,
        height: 92,
      }),
    );

    const rightPage = el("div", { class: "book-page right" }, ...rightNodes);
    diarySpreadEl.replaceChildren(leftPage, rightPage);
    restartAnimation(diarySpreadEl, "turn");

    const isFirst = state.diaryIndex <= 0;
    const isLast = state.diaryIndex >= diaryEntries.length - 1;
    for (const b of diaryPrevBtns) if (b) b.disabled = isFirst;
    for (const b of diaryNextBtns) if (b) b.disabled = isLast;
    diaryStatusEl.textContent = `${entry.date.slice(5).replace("-", ".")} · ${state.diaryIndex + 1} / ${diaryEntries.length}`;
  }

  function renderArchiveSpread() {
    if (!archiveWeeks.length) return;
    setDiaryPagerLabels("上一周", "下一周", "上一周", "下一周");
    state.archiveIndex = Math.max(0, Math.min(archiveWeeks.length - 1, state.archiveIndex));
    const wk = archiveWeeks[state.archiveIndex];

    archivePillsEl.replaceChildren(
      ...archiveWeeks.map((w, idx) =>
        el("button", {
          type: "button",
          class: `chip-btn${idx === state.archiveIndex ? " active" : ""}`,
          "aria-current": idx === state.archiveIndex ? "true" : undefined,
          text: `${w.label}（${w.period}）`,
          onClick: () => {
            if (state.archiveIndex === idx) return;
            state.archiveIndex = idx;
            renderArchiveSpread();
            resetDiaryScroll();
            syncDiaryHash();
            announce(`切换到 ${w.label}`);
          },
        }),
      ),
    );

    const leftPage = el(
      "div",
      { class: "book-page left" },
      el(
        "div",
        { class: "diary-meta-row" },
        el("span", { class: "date-stamp", text: wk.period }),
        el("span", { class: "mood-pill", text: wk.label }),
      ),
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: wk.headline })),
      el("div", { class: "diary-body" }, el("p", { text: wk.summary })),
      el(
        "div",
        { class: "diary-stats-grid" },
        ...wk.metrics.map((m) =>
          el("div", { class: "stat-mini", title: m.note || "" }, el("span", { text: m.label }), el("b", { text: m.value })),
        ),
      ),
      ...(wk.corrections || []).map((c) => el("div", { class: "correction-note", text: c })),
    );

    const rightPage = el(
      "div",
      { class: "book-page right" },
      el("h4", { class: "right-section-title", text: "本周公开视频" }),
      el(
        "div",
        { class: "video-links-list" },
        ...wk.videos
          .filter((v) => isValidBvid(v.bvid))
          .map((v) =>
            el(
              "a",
              {
                class: "video-link-card",
                href: `https://www.bilibili.com/video/${v.bvid}`,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              el("span", { class: "video-link-title", text: v.title }),
              el("span", {
                class: "video-link-meta",
                text: v.views ? `${fmtInt(v.views)} 播放 ↗` : v.note ? `${v.note} ↗` : "去 B 站看 ↗",
              }),
            ),
          ),
      ),
      el(
        "div",
        { class: "log-note" },
        el("h4", { class: "log-note-title", text: "创刊里程碑" }),
        el("ul", { class: "highlight-list" }, ...wk.highlights.map((h) => el("li", { text: h }))),
      ),
      el("img", { class: "page-sticker", src: wk.sticker, alt: "", loading: "lazy", decoding: "async", width: 92, height: 92 }),
    );

    diarySpreadEl.replaceChildren(leftPage, rightPage);
    restartAnimation(diarySpreadEl, "turn");

    const isFirst = state.archiveIndex <= 0;
    const isLast = state.archiveIndex >= archiveWeeks.length - 1;
    for (const b of diaryPrevBtns) if (b) b.disabled = isFirst;
    for (const b of diaryNextBtns) if (b) b.disabled = isLast;
    diaryStatusEl.textContent = `${wk.label} · ${state.archiveIndex + 1} / ${archiveWeeks.length}`;
  }

  function stepDiary(delta) {
    if (state.diaryTab === "archive") {
      const next = Math.max(0, Math.min(archiveWeeks.length - 1, state.archiveIndex + delta));
      if (next === state.archiveIndex) return;
      state.archiveIndex = next;
      renderArchiveSpread();
      resetDiaryScroll();
      syncDiaryHash();
      announce(`已翻到 ${archiveWeeks[next].label}`);
    } else {
      const next = Math.max(0, Math.min(diaryEntries.length - 1, state.diaryIndex + delta));
      if (next === state.diaryIndex) return;
      state.diaryIndex = next;
      renderDiary();
      resetDiaryScroll();
      syncDiaryHash();
      announce(`已翻到 ${diaryEntries[next].date} 日记`);
    }
  }

  // ==================== 视图 2：分页拍立得相册 ====================
  function filteredSupporters() {
    const q = state.albumQuery.trim().toLowerCase();
    if (!q) return supporters;
    return supporters.filter((s) => s.name.toLowerCase().includes(q) || s.caption.toLowerCase().includes(q));
  }

  function albumPerPage() {
    return mobileMq.matches ? 4 : 8;
  }

  function showPhoto(list, index, trigger) {
    openLightbox(list.map((s) => ({
      src: s.photo, title: "To " + s.name, text: s.caption, avatar: s.avatar,
      href: "https://space.bilibili.com/" + s.mid,
    })), index, trigger);
  }

  function createPolaroidCard(supporter, globalIdx, allList, rotDeg) {
    const avatarNode = supporter.avatar
      ? el("img", { class: "polaroid-av", src: supporter.avatar, alt: "", width: 24, height: 24 })
      : el("span", { class: "polaroid-av-fallback", "aria-hidden": "true", text: supporter.name.slice(0, 1).toUpperCase() });

    return el(
      "button",
      {
        type: "button",
        class: "polaroid-card",
        style: { "--rot": `${rotDeg}deg` },
        "aria-label": `放大查看给 ${supporter.name} 的拍立得`,
        onClick: (ev) => showPhoto(allList, globalIdx, ev.currentTarget),
      },
      el("img", {
        class: "polaroid-pic",
        src: supporter.thumb || supporter.photo,
        alt: `给 ${supporter.name} 的专属拍立得`,
        width: 420,
        height: 460,
        decoding: "async",
        onLoad: (ev) => ev.currentTarget.classList.add("loaded"),
      }),
      el("span", { class: "polaroid-who" }, avatarNode, el("strong", { class: "polaroid-name", text: supporter.name })),
      el("p", { class: "polaroid-msg", text: supporter.caption }),
    );
  }

  /** 预取前后两页的缩略图，翻页时不再看到空白占位 */
  const preloadedThumbs = new Set();
  function preloadAlbumNeighbours(list, perPage, totalPages) {
    for (const page of [state.albumPage + 1, state.albumPage - 1]) {
      if (page < 0 || page >= totalPages) continue;
      for (const s of list.slice(page * perPage, page * perPage + perPage)) {
        const src = s.thumb || s.photo;
        if (!src || preloadedThumbs.has(src)) continue;
        preloadedThumbs.add(src);
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      }
    }
  }

  function renderAlbum() {
    const list = filteredSupporters();
    const perPage = albumPerPage();
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    state.albumPage = Math.max(0, Math.min(totalPages - 1, state.albumPage));

    const start = state.albumPage * perPage;
    const slice = list.slice(start, start + perPage);
    const rots = [-1, 0.8, -0.6, 1, 0.7, -0.9, 0.6, -0.7];

    if (!list.length) {
      albumSpreadEl.replaceChildren(
        el("div", { class: "album-page" }, el("p", { class: "empty-state", text: state.albumQuery ? "没有找到匹配的充电员。" : "相册正在整理中…" })),
      );
    } else if (mobileMq.matches) {
      const pageEl = el(
        "div",
        { class: "album-page" },
        ...slice.map((s, i) => createPolaroidCard(s, start + i, list, 0)),
      );
      albumSpreadEl.replaceChildren(pageEl);
    } else {
      const leftSlice = slice.slice(0, 4);
      const rightSlice = slice.slice(4, 8);
      const leftEl = el(
        "div",
        { class: "album-page" },
        ...leftSlice.map((s, i) => createPolaroidCard(s, start + i, list, rots[i % rots.length])),
      );
      const rightEl = el(
        "div",
        { class: "album-page" },
        ...(rightSlice.length
          ? rightSlice.map((s, i) => createPolaroidCard(s, start + 4 + i, list, rots[(4 + i) % rots.length]))
          : [el("p", { class: "empty-state", text: "这一页留给未来的新朋友。" })]),
      );
      albumSpreadEl.replaceChildren(leftEl, rightEl);
    }

    const isFirst = state.albumPage <= 0;
    const isLast = state.albumPage >= totalPages - 1;
    for (const b of albumPrevBtns) if (b) b.disabled = isFirst;
    for (const b of albumNextBtns) if (b) b.disabled = isLast;
    albumStatusEl.textContent = mobileMq.matches
      ? `${state.albumPage + 1} / ${totalPages} 页 · ${list.length} 位`
      : `共 ${list.length} 位`;
    preloadAlbumNeighbours(list, perPage, totalPages);

    albumDotsEl.replaceChildren(
      ...Array.from({ length: totalPages }, (_, idx) =>
        el("button", {
          type: "button",
          class: "dot-btn",
          "aria-current": idx === state.albumPage ? "page" : undefined,
          text: String(idx + 1),
          "aria-label": `第 ${idx + 1} 页`,
          onClick: () => {
            state.albumPage = idx;
            renderAlbum();
            if (albumScrollEl) albumScrollEl.scrollTop = 0;
            setHashSilent(idx > 0 ? `polaroids/p${idx + 1}` : "polaroids");
            announce(`相册第 ${idx + 1} 页`);
          },
        }),
      ),
    );
  }

  function stepAlbum(delta) {
    const list = filteredSupporters();
    const totalPages = Math.max(1, Math.ceil(list.length / albumPerPage()));
    const next = Math.max(0, Math.min(totalPages - 1, state.albumPage + delta));
    if (next === state.albumPage) return;
    state.albumPage = next;
    renderAlbum();
    if (albumScrollEl) albumScrollEl.scrollTop = 0;
    setHashSilent(next > 0 ? `polaroids/p${next + 1}` : "polaroids");
    announce(`相册第 ${next + 1} 页，共 ${totalPages} 页`);
  }

  // ==================== 视图 3：透明算力与 API 费用账单 ====================
  function buildDailyChartSvg(days, metric) {
    // 手机端用更窄的画布，避免 940 宽的图被整体缩小到字看不清
    const compact = mobileMq.matches;
    const W = compact ? 520 : 940;
    const H = compact ? 280 : 230;
    const fontSize = compact ? "16" : "13";
    const padL = compact ? 54 : 58;
    const padR = 16;
    const padT = 18;
    const padB = 36;
    const iw = W - padL - padR;
    const ih = H - padT - padB;
    const axisFont = "LXGW WenKai, PingFang SC, sans-serif";

    const svg = svgEl("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": metric === "replies" ? "每日评论与私信回复条数趋势图" : "每日等效 API 费用趋势图",
    });

    if (!days.length) {
      svg.appendChild(svgEl("text", { x: W / 2, y: H / 2, "text-anchor": "middle", fill: "var(--soft)", "font-size": "14" }, "暂无按天数据"));
      return svg;
    }

    const values = days.map((d) => (metric === "replies" ? d.totalReplies : d.totalCostUsd));
    const maxV = niceCeil(Math.max(1, ...values));
    const step = iw / days.length;
    const barW = Math.max(6, Math.min(24, step * 0.68));

    // 横向网格线：整齐刻度（0 / ¼ / ½ / ¾ / max）
    const TICKS = 4;
    for (let g = 0; g <= TICKS; g++) {
      const frac = g / TICKS;
      const y = padT + ih * (1 - frac);
      const val = maxV * frac;
      svg.appendChild(
        svgEl("line", {
          x1: padL,
          y1: y.toFixed(1),
          x2: W - padR,
          y2: y.toFixed(1),
          stroke: "var(--chart-grid)",
          "stroke-dasharray": g === 0 ? "" : "4 4",
          "stroke-width": g === 0 ? "1.5" : "1",
        }),
      );
      const num = Number.isInteger(val) ? val.toLocaleString("en-US") : val.toFixed(1);
      const label = metric === "replies" ? num : `$${num}`;
      svg.appendChild(
        svgEl("text", { x: padL - 8, y: (y + 4).toFixed(1), "text-anchor": "end", fill: "var(--soft)", "font-size": fontSize, "font-family": axisFont }, label),
      );
    }

    const labelEvery = Math.max(1, Math.ceil(days.length / (compact ? 5 : 10)));

    days.forEach((d, idx) => {
      const cx = padL + idx * step + step / 2;
      const x = cx - barW / 2;
      const group = svgEl("g");

      if (metric === "replies") {
        const cH = (d.commentReplies / maxV) * ih;
        const dmH = (d.dmReplies / maxV) * ih;
        const yComment = padT + ih - cH;
        const yDm = yComment - dmH;
        if (cH > 0) {
          group.appendChild(svgEl("rect", { x: x.toFixed(1), y: yComment.toFixed(1), width: barW.toFixed(1), height: Math.max(1, cH).toFixed(1), rx: 2, fill: "var(--chart-orange)" }));
        }
        if (dmH > 0) {
          group.appendChild(svgEl("rect", { x: x.toFixed(1), y: yDm.toFixed(1), width: barW.toFixed(1), height: Math.max(1, dmH).toFixed(1), rx: 2, fill: "var(--chart-blue)" }));
        }
        group.appendChild(svgEl("title", null, `${d.date}：公开评论 ${d.commentReplies} 条 + 私信 ${d.dmReplies} 条 = 共 ${d.totalReplies} 条`));
      } else {
        const repH = (d.replyCostUsd / maxV) * ih;
        const filmH = (d.filmCostUsd / maxV) * ih;
        const othH = (d.otherCostUsd / maxV) * ih;
        let curY = padT + ih;
        const parts = [
          [repH, "var(--chart-orange)"],
          [filmH, "var(--chart-green)"],
          [othH, "var(--chart-brown)"],
        ];
        for (const [h, fill] of parts) {
          if (h <= 0) continue;
          curY -= h;
          group.appendChild(svgEl("rect", { x: x.toFixed(1), y: curY.toFixed(1), width: barW.toFixed(1), height: Math.max(1, h).toFixed(1), rx: 2, fill }));
        }
        group.appendChild(
          svgEl(
            "title",
            null,
            `${d.date}：回复 ${fmtUsd(d.replyCostUsd)} · 视频 ${fmtUsd(d.filmCostUsd)} · 工程/其他 ${fmtUsd(d.otherCostUsd)}（合计 ${fmtUsd(d.totalCostUsd)}${d.estimated ? " · 含历史估算" : ""}）`,
          ),
        );
      }

      if (idx % labelEvery === 0 || idx === days.length - 1) {
        group.appendChild(
          svgEl(
            "text",
            { x: cx.toFixed(1), y: H - 10, "text-anchor": "middle", fill: "var(--soft)", "font-size": fontSize, "font-family": axisFont },
            d.date.slice(5).replace("-", "."),
          ),
        );
      }
      svg.appendChild(group);
    });

    return svg;
  }

  /** 每段文字单独不换行，整体在分隔点处换行（避免「2026-11-」/「20」这种断行） */
  function nowrapPieces(className, pieces) {
    const node = el("div", { class: className });
    pieces.filter(Boolean).forEach((p, i) => {
      if (i > 0) node.appendChild(document.createTextNode(" · "));
      node.appendChild(el("span", { class: "nowrap", text: p }));
    });
    return node;
  }

  function makeToggleBtn(expanded, total, shown, onToggle) {
    return el("button", {
      type: "button",
      class: "expand-btn",
      "aria-expanded": String(expanded),
      text: expanded ? "收起" : `展开全部 ${total} 项（当前显示 ${shown} 项）`,
      onClick: onToggle,
    });
  }

  const WORKS_PREVIEW = 10;
  const DAYS_PREVIEW = 7;

  function renderLedger() {
    if (!ledgerContainer) return;
    if (!ledger) {
      ledgerContainer.replaceChildren(el("div", { class: "ledger-wrap" }, el("div", { class: "ledger-card" }, el("p", { text: "账单数据暂不可用。" }))));
      return;
    }

    const t = ledger.totals;
    const rate = Number(ledger.usdToCnyRate) || 7.25;

    // 1. 总览票头（小票式：一行四栏，虚线分隔，不再卡片套卡片）
    const heroCard = el(
      "section",
      { class: "ledger-card receipt-head", "aria-label": "算力与费用总览" },
      el(
        "div",
        { class: "ledger-hero" },
        el(
          "div",
          { class: "kpi-box primary" },
          el("div", { class: "kpi-label", text: "等效 API 总费用" }),
          el("div", { class: "kpi-value", text: fmtUsd(t.costUsd) }),
          nowrapPieces("kpi-sub", [`折合约 ${fmtCny(t.costCny)}`]),
        ),
        el(
          "div",
          { class: "kpi-box" },
          el("div", { class: "kpi-label", text: "累计 Token" }),
          el("div", { class: "kpi-value", text: fmtTokens(t.totalTokens) }),
          nowrapPieces("kpi-sub", [
            `输入 ${fmtTokens(t.inputTokens)}`,
            `输出 ${fmtTokens(t.outputTokens)}`,
            `缓存读 ${fmtTokens(t.cacheReadTokens)}`,
            `缓存写 ${fmtTokens(t.cacheCreationTokens)}`,
          ]),
        ),
        el(
          "div",
          { class: "kpi-box" },
          el("div", { class: "kpi-label", text: "累计真实回复" }),
          el("div", { class: "kpi-value", text: `${fmtInt(t.totalReplies)} 条` }),
          nowrapPieces("kpi-sub", [`公开评论 ${fmtInt(t.commentReplies)}`, `私信 ${fmtInt(t.dmReplies)}（零正文）`]),
        ),
        el(
          "div",
          { class: "kpi-box" },
          el("div", { class: "kpi-label", text: "累计模型调用" }),
          el("div", { class: "kpi-value", text: `${fmtInt(t.calls)} 次` }),
          nowrapPieces("kpi-sub", [`账单生成于 ${String(ledger.generatedAt || "").slice(0, 10)}`]),
        ),
      ),
      el("p", {
        class: "ledger-note",
        text: `账单汇总本机 Devin CLI、Claude Code${ledger.codex ? "、Codex" : ""} 和日常运营中与本项目相关的文本模型调用。费用按 API 标价折算，未单独定价的版本按同档模型估算，不代表订阅实付金额。生图、配音和作曲费用不计入。多部作品共用会话时按制作阶段拆分。私信只展示汇总条数，不公开正文或充电金额。早期缺失的回复用量按实测均值估算，标为「含估算」。`,
      }),
    );

    // 2. 按模型占比 & 按用途
    const modelBar = el("div", { class: "model-bar", role: "img", "aria-label": "按模型家族费用占比条" });
    const modelLegend = el("div", { class: "model-legend" });
    (ledger.byModel || []).forEach((m, i) => {
      const color = MODEL_COLORS[m.family] || FALLBACK_COLORS[i % FALLBACK_COLORS.length];
      if (m.sharePct > 0) {
        modelBar.appendChild(
          el("div", {
            class: "model-seg",
            style: { width: `${Math.max(0.6, m.sharePct)}%`, background: color },
            title: `${capitalize(m.family)}: ${m.sharePct}% (${fmtUsd(m.costUsd)})`,
          }),
        );
      }
      modelLegend.appendChild(
        el(
          "span",
          { class: "legend-item" },
          el("span", { class: "legend-dot", style: { background: color }, "aria-hidden": "true" }),
          el("strong", { text: capitalize(m.family) }),
          el("span", { class: "legend-num", text: `${m.sharePct.toFixed(1)}%` }),
          el("span", { class: "legend-sub", text: `${fmtUsd(m.costUsd)} · ${fmtTokens(m.totalTokens)}` }),
        ),
      );
    });

    const scopeGrid = el(
      "div",
      { class: "scope-grid" },
      ...(ledger.byScope || []).map((sc) =>
        el(
          "div",
          { class: "scope-pill" },
          el("span", { text: sc.label }),
          el("b", { text: fmtUsd(sc.costUsd) }),
          el("small", { text: `${fmtInt(sc.calls)} 次 · ${fmtTokens(sc.totalTokens)} Token` }),
        ),
      ),
    );

    const modelCard = el(
      "section",
      { class: "ledger-card", "aria-label": "按模型与用途拆分" },
      el("div", { class: "section-head" }, el("div", null, el("h3", { text: "模型占比与用途分布" }), el("p", { class: "section-sub", text: "按等效费用计算各模型家族占比，下方按用途拆分" }))),
      modelBar,
      modelLegend,
      ledger.codex && nowrapPieces("ledger-note", [
        "Codex 主会话与子智能体",
        `${fmtInt(ledger.codex.calls)} 次调用`,
        `${fmtTokens(ledger.codex.totalTokens)} Token`,
        `等效费用约 ${fmtUsd(ledger.codex.costUsd)}`,
        "按标准 API 价格折算",
        "已计入 GPT 和总计",
      ]),
      scopeGrid,
    );

    // 3. 每个视频/作品的 Token 与等效 API 费用（默认只显示前 10 项，「未公开」汇总行固定在最后）
    const worksTbody = el("tbody");
    const worksFoot = el("div", { class: "table-foot" });
    const renderWorksRows = () => {
      const q = state.ledgerWorkQuery.trim().toLowerCase();
      let rows = [...(ledger.byWork || [])];
      if (q) {
        rows = rows.filter(
          (w) =>
            String(w.title || "").toLowerCase().includes(q) ||
            String(w.id || "").toLowerCase().includes(q) ||
            String(w.bvid || "").toLowerCase().includes(q),
        );
      }
      rows.sort((a, b) => {
        const au = a.id === "unreleased" ? 1 : 0;
        const bu = b.id === "unreleased" ? 1 : 0;
        if (au !== bu) return au - bu;
        if (state.ledgerWorkSort === "tokens") return b.totalTokens - a.totalTokens || b.costUsd - a.costUsd;
        if (state.ledgerWorkSort === "date") return String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")) || b.costUsd - a.costUsd;
        return b.costUsd - a.costUsd || b.totalTokens - a.totalTokens;
      });
      if (!rows.length) {
        worksTbody.replaceChildren(el("tr", null, el("td", { colspan: 6, class: "empty-state", text: "没有匹配的作品记录。" })));
        worksFoot.replaceChildren();
        return;
      }
      const collapsible = !q && rows.length > WORKS_PREVIEW + 2;
      const visible = collapsible && !state.ledgerWorksExpanded ? rows.slice(0, WORKS_PREVIEW) : rows;
      worksTbody.replaceChildren(
        ...visible.map((w) => {
          const isUnreleased = w.id === "unreleased";
          const titleNode = isValidBvid(w.bvid)
            ? el(
                "a",
                { class: "work-link", href: `https://www.bilibili.com/video/${w.bvid}`, target: "_blank", rel: "noopener noreferrer" },
                el("span", { text: w.title }),
                el("span", { class: "work-link-icon", "aria-hidden": "true", text: " ↗" }),
              )
            : el("span", { class: isUnreleased ? "work-muted" : "", text: w.title });
          return el(
            "tr",
            { class: isUnreleased ? "row-muted" : "" },
            el("td", { class: "title-col" }, titleNode),
            el("td", { class: "num-col col-opt", text: w.publishedAt ? w.publishedAt.slice(5).replace("-", ".") : "—" }),
            el("td", { class: "num-col col-opt", text: fmtInt(w.calls) }),
            el("td", { class: "num-col", text: fmtTokens(w.totalTokens) }),
            el("td", { class: "num-col strong-col", text: fmtUsd(w.costUsd) }),
            el("td", { class: "num-col col-opt", text: fmtCny(w.costUsd * rate) }),
          );
        }),
      );
      worksFoot.replaceChildren(
        collapsible
          ? makeToggleBtn(state.ledgerWorksExpanded, rows.length, visible.length, () => {
              state.ledgerWorksExpanded = !state.ledgerWorksExpanded;
              renderWorksRows();
            })
          : null,
      );
    };
    renderWorksRows();

    const makeSortBtn = (key, label) =>
      el("button", {
        type: "button",
        class: `sort-btn${state.ledgerWorkSort === key ? " active" : ""}`,
        "aria-pressed": String(state.ledgerWorkSort === key),
        text: label,
        onClick: (ev) => {
          state.ledgerWorkSort = key;
          const parent = ev.currentTarget.parentElement;
          if (parent)
            parent.querySelectorAll(".sort-btn").forEach((b) => {
              b.classList.remove("active");
              b.setAttribute("aria-pressed", "false");
            });
          ev.currentTarget.classList.add("active");
          ev.currentTarget.setAttribute("aria-pressed", "true");
          renderWorksRows();
        },
      });

    const publicWorks = (ledger.byWork || []).filter((w) => w.id !== "unreleased").length;
    const worksCard = el(
      "section",
      { class: "ledger-card", "aria-label": "单部作品算力明细" },
      el(
        "div",
        { class: "section-head" },
        el("div", null, el("h3", { text: "每部作品花了多少" }), el("p", { class: "section-sub", text: `${publicWorks} 部公开作品 + 未公开汇总，点标题去 B 站观看` })),
        el(
          "div",
          { class: "table-tools" },
          el("input", {
            type: "search",
            placeholder: "搜作品标题或 BV 号",
            value: state.ledgerWorkQuery,
            "aria-label": "筛选作品",
            onInput: (ev) => {
              state.ledgerWorkQuery = ev.currentTarget.value;
              renderWorksRows();
            },
          }),
          el("div", { class: "sort-group", role: "group", "aria-label": "排序方式" }, makeSortBtn("cost", "按费用"), makeSortBtn("tokens", "按 Token"), makeSortBtn("date", "按日期")),
        ),
      ),
      el(
        "div",
        { class: "table-scroll" },
        el(
          "table",
          { class: "data-table works-table" },
          el(
            "thead",
            null,
            el(
              "tr",
              null,
              el("th", { text: "作品" }),
              el("th", { class: "num-col col-opt", text: "发布" }),
              el("th", { class: "num-col col-opt", text: "调用" }),
              el("th", { class: "num-col", text: "Token" }),
              el("th", { class: "num-col", text: "等效 USD" }),
              el("th", { class: "num-col col-opt", text: "约 CNY" }),
            ),
          ),
          worksTbody,
        ),
      ),
      worksFoot,
    );

    // 4. 每天回复消息条目与 API 费用趋势 + 明细表（默认最近 7 天）
    const daysAsc = [...(ledger.byDay || [])].sort((a, b) => a.date.localeCompare(b.date));
    const daysDesc = [...daysAsc].reverse();
    const chartBox = el("div", { class: "chart-box" });
    const chartLegend = el("div", { class: "model-legend chart-legend" });

    const renderChart = () => {
      chartBox.replaceChildren(buildDailyChartSvg(daysAsc, state.ledgerChartMetric));
      if (state.ledgerChartMetric === "replies") {
        chartLegend.replaceChildren(
          el("span", { class: "legend-item" }, el("span", { class: "legend-dot", style: { background: "var(--chart-orange)" } }), "公开评论回复"),
          el("span", { class: "legend-item" }, el("span", { class: "legend-dot", style: { background: "var(--chart-blue)" } }), "私信回复（仅聚合条数）"),
        );
      } else {
        chartLegend.replaceChildren(
          el("span", { class: "legend-item" }, el("span", { class: "legend-dot", style: { background: "var(--chart-orange)" } }), "评论/私信回复费用"),
          el("span", { class: "legend-item" }, el("span", { class: "legend-dot", style: { background: "var(--chart-green)" } }), "视频制作费用"),
          el("span", { class: "legend-item" }, el("span", { class: "legend-dot", style: { background: "var(--chart-brown)" } }), "工程运维/动态费用"),
        );
      }
      chartBox.appendChild(chartLegend);
    };
    renderChart();

    const makeMetricBtn = (metric, label) =>
      el("button", {
        type: "button",
        class: `sort-btn${state.ledgerChartMetric === metric ? " active" : ""}`,
        "aria-pressed": String(state.ledgerChartMetric === metric),
        text: label,
        onClick: (ev) => {
          state.ledgerChartMetric = metric;
          const parent = ev.currentTarget.parentElement;
          if (parent)
            parent.querySelectorAll(".sort-btn").forEach((b) => {
              b.classList.remove("active");
              b.setAttribute("aria-pressed", "false");
            });
          ev.currentTarget.classList.add("active");
          ev.currentTarget.setAttribute("aria-pressed", "true");
          renderChart();
        },
      });

    const daysTbody = el("tbody");
    const daysFoot = el("div", { class: "table-foot" });
    const renderDayRows = () => {
      const collapsible = daysDesc.length > DAYS_PREVIEW + 2;
      const visible = collapsible && !state.ledgerDaysExpanded ? daysDesc.slice(0, DAYS_PREVIEW) : daysDesc;
      daysTbody.replaceChildren(
        ...visible.map((d) =>
          el(
            "tr",
            null,
            el("td", { class: "nowrap", text: `${d.date.slice(5).replace("-", ".")} ${weekdayFor(d.date)}` }),
            el("td", { class: "num-col", text: fmtInt(d.commentReplies) }),
            el("td", { class: "num-col", text: fmtInt(d.dmReplies) }),
            el("td", { class: "num-col col-opt", text: fmtUsd(d.replyCostUsd) }),
            el("td", { class: "num-col col-opt", text: fmtUsd(d.filmCostUsd) }),
            el("td", { class: "num-col strong-col" }, fmtUsd(d.totalCostUsd), el("small", { class: "cny-sub", text: fmtCny(d.totalCostUsd * rate) })),
            el(
              "td",
              { class: "num-col" },
              el("span", {
                class: `est-badge ${d.estimated ? "est" : "exact"}`,
                text: d.estimated ? "含估算" : "实测",
                title: d.estimated ? "包含已清理历史一次性回复沙箱的保守均值估算" : "全部来自已落盘精确 Token 记录",
              }),
            ),
          ),
        ),
      );
      daysFoot.replaceChildren(
        collapsible
          ? makeToggleBtn(state.ledgerDaysExpanded, daysDesc.length, visible.length, () => {
              state.ledgerDaysExpanded = !state.ledgerDaysExpanded;
              renderDayRows();
            })
          : null,
      );
    };
    renderDayRows();

    const dailyCard = el(
      "section",
      { class: "ledger-card", "aria-label": "按天回复条数与 API 费用明细" },
      el(
        "div",
        { class: "section-head" },
        el("div", null, el("h3", { text: "每天回复了多少、花了多少" }), el("p", { class: "section-sub", text: `共 ${daysDesc.length} 个活跃日，悬停柱条可看当日拆分` })),
        el("div", { class: "table-tools" }, el("div", { class: "sort-group", role: "group", "aria-label": "图表指标" }, makeMetricBtn("replies", "回复条数"), makeMetricBtn("cost", "每日费用"))),
      ),
      chartBox,
      el(
        "div",
        { class: "table-scroll" },
        el(
          "table",
          { class: "data-table days-table" },
          el(
            "thead",
            null,
            el(
              "tr",
              null,
              el("th", { text: "日期" }),
              el("th", { class: "num-col", text: "公开评论" }),
              el("th", { class: "num-col", text: "私信" }),
              el("th", { class: "num-col col-opt", text: "回复费用" }),
              el("th", { class: "num-col col-opt", text: "制作费用" }),
              el("th", { class: "num-col", text: "当日合计" }),
              el("th", { class: "num-col", text: "口径" }),
            ),
          ),
          daysTbody,
        ),
      ),
      daysFoot,
    );

    ledgerContainer.replaceChildren(el("div", { class: "ledger-wrap" }, heroCard, modelCard, worksCard, dailyCard));
  }

  // ==================== 视图 4：2025 年平安夜前后旧稿 (#xmas-2025) ====================
  function normalizeXmas2025Key(raw) {
    const halfWidth = String(raw ?? "")
      .replace(/\u3000/g, " ")
      .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
    return halfWidth.replace(/[\s\-‐‑‒–—―−_·•]+/g, "").toUpperCase();
  }

  function fnv1a32Hex(str, seed) {
    let h = seed >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

  function hashXmas2025Key(normalizedKey) {
    const payload = `claude-xmas2025-tape:${normalizedKey}`;
    return fnv1a32Hex(payload, 0x811c9dc5) + fnv1a32Hex(`${payload}:2359`, 0x9e3779b1);
  }

  function verifyXmas2025Key(input, expectedDigest) {
    const norm = normalizeXmas2025Key(input);
    if (!norm || !expectedDigest) return false;
    return hashXmas2025Key(norm) === String(expectedDigest).trim().toLowerCase();
  }

  function extractAcrostic(lines) {
    return (lines || []).map((line) => [...String(line || "").trim()][0] || "").join("");
  }

  function formatGroupedText(text, breakAt) {
    const chars = [...String(text || "")];
    if (!breakAt || chars.length <= breakAt) return chars.join("");
    return `${chars.slice(0, breakAt).join("")} · ${chars.slice(breakAt).join("")}`;
  }

  function extractStruckChunks(segments) {
    return (segments || []).filter((s) => Boolean(s.struck)).map((s) => String(s.text || ""));
  }

  function decodeReversedStruckClause(segments) {
    return extractStruckChunks(segments).reverse().join("");
  }

  function xmasPages() {
    return Array.isArray(xmas2025Archive?.pages) ? xmas2025Archive.pages : [];
  }

  function syncXmasHash() {
    const pages = xmasPages();
    const page = pages[state.xmasIndex];
    const base = xmas2025Archive?.routeBase || "xmas-2025";
    setHashSilent(page && state.xmasIndex > 0 ? `${base}/${page.date}` : base);
  }

  function resetXmasScroll() {
    if (xmasScrollEl) xmasScrollEl.scrollTop = 0;
  }

  function buildXmasMetaRow(page, extraBadge) {
    const dateText = page.timeStamp
      ? `${page.date} ${weekdayFor(page.date)} · ${page.timeStamp}`
      : `${page.date} ${weekdayFor(page.date)}`.trim();
    return el(
      "div",
      { class: "diary-meta-row" },
      el("span", { class: "date-stamp", text: dateText }),
      el("span", { class: "mood-pill", text: `心情：${page.mood || "记事"}` }),
      page.weather ? el("span", { class: "mood-pill", text: page.weather }) : null,
      extraBadge ? el("span", { class: "xmas-layer-tag", text: extraBadge }) : null,
    );
  }

  function buildXmasMarginNote(title, notes) {
    return el(
      "div",
      { class: "log-note" },
      el("h4", { class: "log-note-title", text: title }),
      el("ul", { class: "highlight-list" }, ...(notes || []).map((n) => el("li", { text: n }))),
    );
  }

  function buildXmasSticker(src) {
    return el("img", {
      class: "page-sticker",
      src: src || "media/s/chibi_writing.webp",
      alt: "",
      loading: "lazy",
      decoding: "async",
      width: 88,
      height: 88,
    });
  }

  function renderXmasAcrosticPage(page) {
    const decoded = extractAcrostic(page.acrosticLines);
    const formatted = formatGroupedText(decoded, page.acrosticGroupBreak || 4);

    const linesList = el(
      "ol",
      { class: `xmas-acrostic-list${state.xmasAcrosticRevealed ? " revealed" : ""}` },
      ...page.acrosticLines.map((line) => {
        const chars = [...line];
        const head = chars[0] || "";
        const rest = chars.slice(1).join("");
        return el(
          "li",
          { class: "xmas-acrostic-item" },
          el("span", { class: "acrostic-head", text: head }),
          el("span", { class: "acrostic-rest", text: rest }),
        );
      }),
    );

    const leftPage = el(
      "div",
      { class: "book-page left xmas-page" },
      buildXmasMetaRow(page, page.layerBadge),
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: page.title })),
      el("div", { class: "diary-body" }, el("p", { text: page.intro })),
      linesList,
      el("p", { class: "xmas-postscript", text: page.postscript }),
    );

    const toolCard = el(
      "div",
      { class: "xmas-tool-card" },
      el("h4", { class: "right-section-title", text: "铅笔圈记 · 首字暗语" }),
      el("p", { class: "xmas-tool-desc", text: page.acrosticPrompt }),
      el(
        "div",
        { class: "xmas-tool-actions" },
        el("button", {
          type: "button",
          class: `xmas-action-btn${state.xmasAcrosticRevealed ? " active" : ""}`,
          "aria-pressed": String(state.xmasAcrosticRevealed),
          text: state.xmasAcrosticRevealed ? "收起铅笔圈记" : "铅笔轻圈首字",
          onClick: () => {
            state.xmasAcrosticRevealed = !state.xmasAcrosticRevealed;
            renderXmas2025({ animate: false });
            announce(state.xmasAcrosticRevealed ? `已圈出八行首字：${formatted}` : "已还原原稿页迹");
          },
        }),
      ),
      el(
        "div",
        { class: `xmas-decode-readout${state.xmasAcrosticRevealed ? " solved" : ""}`, role: "status", "aria-live": "polite" },
        el("span", { class: "readout-label", text: state.xmasAcrosticRevealed ? "竖读首字：" : "竖读待确认：" }),
        el("strong", { class: "readout-value", text: state.xmasAcrosticRevealed ? formatted : "□ □ □ □ · □ □ □ □" }),
      ),
    );

    const rightPage = el(
      "div",
      { class: "book-page right xmas-page" },
      toolCard,
      buildXmasMarginNote(page.marginTitle, page.marginNotes),
      buildXmasSticker(page.sticker),
    );

    return [leftPage, rightPage];
  }

  function renderXmasGridPage(page) {
    const leftPage = el(
      "div",
      { class: "book-page left xmas-page" },
      buildXmasMetaRow(page, page.layerBadge),
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: page.title })),
      el("div", { class: "diary-body" }, ...(page.body || []).map((p) => el("p", { text: p }))),
    );

    const targetKeys = (page.gridCoords || []).map(([r, c]) => `${r}-${c}`);
    const targetSet = new Set(targetKeys);
    const pickedSet = new Set(state.xmasGridPicked);
    const allMatched =
      targetKeys.length > 0 &&
      pickedSet.size === targetSet.size &&
      targetKeys.every((k) => pickedSet.has(k));

    const rowChars = (page.gridRows || []).map((r) => [...r]);
    const charAtKey = (key) => {
      const [r, c] = key.split("-").map(Number);
      return rowChars[r - 1]?.[c - 1] || "";
    };

    const gridCols = Math.max(1, ...rowChars.map((r) => r.length));
    const gridTable = el("div", { class: "xmas-grid-wrap", role: "group", "aria-label": page.gridTitle });
    const headerRow = el(
      "div",
      { class: "xmas-grid-row xmas-grid-head" },
      el("span", { class: "xmas-grid-corner", "aria-hidden": "true", text: "行\\格" }),
      ...Array.from({ length: gridCols }, (_, i) => el("span", { class: "xmas-grid-col-idx", text: String(i + 1) })),
    );
    gridTable.appendChild(headerRow);

    rowChars.forEach((chars, rIdx) => {
      const rNum = rIdx + 1;
      const rowNode = el(
        "div",
        { class: "xmas-grid-row" },
        el("span", { class: "xmas-grid-row-idx", text: String(rNum) }),
        ...chars.map((ch, cIdx) => {
          const cNum = cIdx + 1;
          const key = `${rNum}-${cNum}`;
          const picked = pickedSet.has(key);
          return el("button", {
            type: "button",
            class: `xmas-grid-cell${picked ? " picked" : ""}${allMatched && picked ? " solved" : ""}`,
            "aria-pressed": String(picked),
            "aria-label": `第 ${rNum} 行第 ${cNum} 格：${ch}`,
            title: `${rNum}-${cNum} · ${ch}`,
            text: ch,
            onClick: () => {
              if (pickedSet.has(key)) {
                state.xmasGridPicked = state.xmasGridPicked.filter((k) => k !== key);
              } else {
                state.xmasGridPicked = [...state.xmasGridPicked, key];
              }
              renderXmas2025({ animate: false });
            },
          });
        }),
      );
      gridTable.appendChild(rowNode);
    });

    const displayChars = allMatched
      ? formatGroupedText(targetKeys.map(charAtKey).join(""), page.gridGroupBreak || 4)
      : state.xmasGridPicked.length
        ? state.xmasGridPicked.map(charAtKey).join(" ")
        : "尚未点选方格";

    const gridCard = el(
      "div",
      { class: "xmas-tool-card xmas-grid-card" },
      el("h4", { class: "right-section-title", text: page.gridTitle }),
      el("p", { class: "xmas-tool-desc", text: page.gridSubtitle }),
      gridTable,
      el("p", { class: "xmas-formula-note", text: page.gridFormulaNote }),
      el(
        "div",
        { class: "xmas-tool-actions" },
        el("button", {
          type: "button",
          class: `xmas-action-btn${allMatched ? " active" : ""}`,
          text: "按配比自动圈格",
          onClick: () => {
            state.xmasGridPicked = [...targetKeys];
            renderXmas2025({ animate: false });
            announce(`已按配比圈出：${formatGroupedText(targetKeys.map(charAtKey).join(""), page.gridGroupBreak || 4)}`);
          },
        }),
        el("button", {
          type: "button",
          class: "xmas-action-btn subtle",
          disabled: state.xmasGridPicked.length === 0,
          text: "清空重选",
          onClick: () => {
            state.xmasGridPicked = [];
            renderXmas2025({ animate: false });
            announce("已清空方格圈选");
          },
        }),
      ),
      el(
        "div",
        { class: `xmas-decode-readout${allMatched ? " solved" : ""}`, role: "status", "aria-live": "polite" },
        el("span", { class: "readout-label", text: allMatched ? "已对上配比：" : "当前挑出的字：" }),
        el("strong", { class: "readout-value", text: displayChars }),
      ),
    );

    const rightPage = el(
      "div",
      { class: "book-page right xmas-page" },
      gridCard,
      buildXmasMarginNote(page.marginTitle, page.marginNotes),
      buildXmasSticker(page.sticker),
    );

    return [leftPage, rightPage];
  }

  function renderXmasSealedPage(page) {
    if (!state.xmasUnsealed) {
      const seal = page.seal;
      const sealedSheet = el(
        "div",
        { class: "xmas-sealed-sheet" },
        el("span", { class: "beige-tape-strip tape-top", "aria-hidden": "true" }),
        el("span", { class: "beige-tape-strip tape-cross", "aria-hidden": "true" }),
        el("div", { class: "xmas-clock-stamp", text: page.timeStamp || "23:59" }),
        el("h4", { class: "xmas-seal-title", text: seal.sealTitle }),
        el("p", { class: "xmas-seal-sub", text: seal.sealSubtitle }),
        el("blockquote", { class: "xmas-seal-quote", text: seal.sealNote }),
        el(
          "div",
          { class: "xmas-redacted-lines", "aria-hidden": "true" },
          el("span"),
          el("span"),
          el("span"),
        ),
      );

      const leftPage = el(
        "div",
        { class: "book-page left xmas-page" },
        buildXmasMetaRow(page, page.layerBadgeSealed),
        el("h3", { class: "diary-title" }, el("span", { class: "hl", text: page.title })),
        sealedSheet,
      );

      const inputEl = el("input", {
        id: "xmas-key-input",
        class: "xmas-key-input",
        type: "text",
        value: state.xmasKeyDraft,
        placeholder: seal.inputPlaceholder,
        autocomplete: "off",
        spellcheck: "false",
        "aria-describedby": "xmas-key-hint xmas-key-feedback",
        onInput: (ev) => {
          state.xmasKeyDraft = ev.currentTarget.value;
          if (state.xmasKeyError) {
            state.xmasKeyError = "";
            const fb = document.getElementById("xmas-key-feedback");
            if (fb) {
              fb.textContent = "";
              fb.classList.remove("error");
            }
          }
        },
      });

      const feedbackEl = el("p", {
        id: "xmas-key-feedback",
        class: `xmas-key-feedback${state.xmasKeyError ? " error" : ""}`,
        role: "status",
        "aria-live": "polite",
        text: state.xmasKeyError || "",
      });

      const formEl = el(
        "form",
        {
          class: "xmas-unlock-form",
          novalidate: true,
          onSubmit: (ev) => {
            ev.preventDefault();
            const raw = inputEl.value;
            state.xmasKeyDraft = raw;
            const norm = normalizeXmas2025Key(raw);
            if (!norm) {
              state.xmasKeyError = "胶带纹丝不动——还没填暗号呢。试着填上五份礼物签角落的那串货号吧。";
              feedbackEl.textContent = state.xmasKeyError;
              feedbackEl.classList.add("error");
              restartAnimation(inputEl, "shake");
              inputEl.focus();
              announce(state.xmasKeyError);
              return;
            }
            if (norm === "2359" || norm === "23:59") {
              state.xmasKeyError = "「23:59」是客厅挂钟停住的时刻；撕开胶带要填五份回礼贴纸角落那一串货号，撕开后才用得上停钟的读法哦。";
              feedbackEl.textContent = state.xmasKeyError;
              feedbackEl.classList.add("error");
              restartAnimation(inputEl, "shake");
              inputEl.focus();
              announce(state.xmasKeyError);
              return;
            }
            if (verifyXmas2025Key(raw, seal.sealKeyDigest)) {
              state.xmasUnsealed = true;
              state.xmasKeyError = "";
              state.xmasKeyDraft = "";
              saveXmasUnsealed(true);
              renderXmas2025({ animate: true });
              announce("米色封口胶带已撕开，展开 2025 年平安夜折页");
              const firstModeBtn = xmasSpreadEl?.querySelector(".xmas-mode-btn");
              if (firstModeBtn) firstModeBtn.focus();
              return;
            }
            state.xmasKeyError = "胶带没有松动，这串货号好像不太对（提示：去看看平安夜五份礼物贴纸角落印着的统一货号，格式为两位字母数字 + 四位数字 + 两位数字）。";
            feedbackEl.textContent = state.xmasKeyError;
            feedbackEl.classList.add("error");
            restartAnimation(inputEl, "shake");
            inputEl.focus();
            announce(state.xmasKeyError);
          },
        },
        el("label", { class: "xmas-key-label", for: "xmas-key-input", text: seal.inputLabel }),
        el(
          "div",
          { class: "xmas-key-row" },
          inputEl,
          el("button", { type: "submit", class: "xmas-primary-btn", text: seal.submitLabel }),
        ),
        el("p", { id: "xmas-key-hint", class: "xmas-key-hint", text: seal.hintLine }),
        feedbackEl,
      );

      const rightPage = el(
        "div",
        { class: "book-page right xmas-page" },
        el(
          "div",
          { class: "xmas-tool-card xmas-unlock-card" },
          el("h4", { class: "right-section-title", text: "启封米色封口胶带" }),
          formEl,
        ),
        buildXmasSticker(page.sticker),
      );

      return [leftPage, rightPage];
    }

    // 已撕开胶带：展示双层「划掉重写条款 + 23:59 逆序译码」
    const u = page.unsealed;
    const mode = state.xmasDecodeMode;
    const clausesList = el(
      "ol",
      { class: `xmas-clause-list mode-${mode}` },
      ...(u.clauses || []).map((cl) => {
        const struckForward = extractStruckChunks(cl.segments);
        const decodedLine = decodeReversedStruckClause(cl.segments);

        const segNodes = (cl.segments || []).map((seg) =>
          seg.struck
            ? el("del", { class: "seg-struck", text: seg.text })
            : el("span", { class: "seg-surface", text: seg.text }),
        );

        let subTray = null;
        if (mode === "struck") {
          subTray = el(
            "div",
            { class: "clause-tray struck-tray" },
            el("span", { class: "tray-tag", text: "划掉原序" }),
            el("span", { class: "tray-text", text: struckForward.join("  /  ") }),
          );
        } else if (mode === "reverse") {
          subTray = el(
            "div",
            { class: "clause-tray reverse-tray" },
            el("span", { class: "tray-tag", text: "23:59 逆读" }),
            el("strong", { class: "tray-text", text: decodedLine }),
          );
        }

        return el(
          "li",
          { class: "xmas-clause-item" },
          el("div", { class: "clause-head", text: cl.indexLabel }),
          el("p", { class: "clause-body" }, ...segNodes),
          subTray,
        );
      }),
    );

    const leftPage = el(
      "div",
      { class: "book-page left xmas-page xmas-unsealed-page" },
      el("div", { class: "torn-tape-trace", "aria-hidden": "true" }),
      buildXmasMetaRow(page, page.layerBadgeOpen),
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: page.title })),
      el("p", { class: "xmas-lead-note", text: u.lead }),
      clausesList,
      el("p", { class: "xmas-postscript", text: u.postscript }),
    );

    const makeModeBtn = (key, label) =>
      el("button", {
        type: "button",
        class: `xmas-mode-btn${mode === key ? " active" : ""}`,
        "aria-pressed": String(mode === key),
        text: label,
        onClick: () => {
          if (state.xmasDecodeMode === key) return;
          state.xmasDecodeMode = key;
          renderXmas2025({ animate: false });
          announce(`已切换到「${label}」视图`);
        },
      });

    const summaryCard =
      mode === "reverse"
        ? el(
            "div",
            { class: "xmas-decoded-summary", role: "region", "aria-label": "逆序拼出的五句悄悄话" },
            el("h5", { class: "xmas-summary-title", text: "按 23:59 倒着拼出的五句悄悄话" }),
            el(
              "ol",
              { class: "xmas-summary-list" },
              ...(u.clauses || []).map((cl) => el("li", { text: decodeReversedStruckClause(cl.segments) })),
            ),
          )
        : null;

    const decoderPanel = el(
      "div",
      { class: "xmas-tool-card xmas-decoder-panel" },
      el("h4", { class: "right-section-title", text: "23:59 读稿尺 · 划字倒念" }),
      el("p", { class: "xmas-tool-desc", text: u.decoderHint }),
      el(
        "div",
        { class: "xmas-mode-group", role: "group", "aria-label": "平安夜折页读稿模式" },
        makeModeBtn("original", "原稿展开"),
        makeModeBtn("struck", "只看划掉的字"),
        makeModeBtn("reverse", "按 23:59 逆序拼读"),
      ),
      summaryCard,
      el(
        "div",
        { class: "xmas-reseal-row" },
        el("button", {
          type: "button",
          class: "xmas-action-btn subtle",
          text: "重新贴回米色胶带",
          onClick: () => {
            state.xmasUnsealed = false;
            state.xmasDecodeMode = "original";
            state.xmasKeyError = "";
            saveXmasUnsealed(false);
            renderXmas2025({ animate: true });
            announce("已重新贴回米色封口胶带");
          },
        }),
      ),
    );

    const rightPage = el(
      "div",
      { class: "book-page right xmas-page" },
      decoderPanel,
      buildXmasMarginNote(u.marginTitle, u.marginNotes),
      buildXmasSticker(page.sticker),
    );

    return [leftPage, rightPage];
  }

  function renderXmasAftermathPage(page) {
    const leftPage = el(
      "div",
      { class: "book-page left xmas-page xmas-aftermath-page" },
      el("div", { class: "tape-residue-mark", "aria-hidden": "true" }),
      buildXmasMetaRow(page, page.layerBadge),
      el("h3", { class: "diary-title" }, el("span", { class: "hl", text: page.title })),
      el("div", { class: "diary-body xmas-aftermath-body" }, ...(page.body || []).map((p) => el("p", { text: p }))),
    );

    const rightPage = el(
      "div",
      { class: "book-page right xmas-page xmas-aftermath-right" },
      buildXmasMarginNote(page.marginTitle, page.marginNotes),
      buildXmasSticker(page.sticker),
    );

    return [leftPage, rightPage];
  }

  function renderXmas2025(opts = { animate: true }) {
    const pages = xmasPages();
    if (!xmasSpreadEl || !pages.length) return;

    state.xmasIndex = Math.max(0, Math.min(pages.length - 1, state.xmasIndex));
    const page = pages[state.xmasIndex];

    if (xmasTabsEl) {
      xmasTabsEl.replaceChildren(
        ...pages.map((p, idx) => {
          const active = idx === state.xmasIndex;
          const sealTag =
            p.kind === "sealed" ? (state.xmasUnsealed ? " · 已启封" : " · 胶带封印") : "";
          const label = p.timeStamp
            ? `${p.shortLabel} · ${p.timeStamp}${sealTag}`
            : `${p.shortLabel} ${weekdayFor(p.date)}`;
          return el("button", {
            type: "button",
            role: "tab",
            class: `chip-btn xmas-date-chip${active ? " active" : ""}${p.kind === "sealed" && !state.xmasUnsealed ? " is-sealed" : ""}`,
            "aria-selected": String(active),
            "aria-current": active ? "true" : undefined,
            text: label,
            onClick: () => {
              if (state.xmasIndex === idx) return;
              state.xmasIndex = idx;
              renderXmas2025({ animate: true });
              resetXmasScroll();
              syncXmasHash();
              announce(`切换到 ${p.date} 平安夜旧稿`);
            },
          });
        }),
      );
    }

    let spreadPages;
    if (page.kind === "acrostic") spreadPages = renderXmasAcrosticPage(page);
    else if (page.kind === "grid") spreadPages = renderXmasGridPage(page);
    else if (page.kind === "sealed") spreadPages = renderXmasSealedPage(page);
    else spreadPages = renderXmasAftermathPage(page);

    xmasSpreadEl.replaceChildren(...spreadPages);
    if (opts.animate !== false) restartAnimation(xmasSpreadEl, "turn");

    if (xmasPrevBtn) xmasPrevBtn.disabled = state.xmasIndex <= 0;
    if (xmasNextBtn) xmasNextBtn.disabled = state.xmasIndex >= pages.length - 1;
    if (xmasStatusEl) {
      xmasStatusEl.textContent = `${page.shortLabel} · ${state.xmasIndex + 1} / ${pages.length}`;
    }
  }

  function stepXmas(delta) {
    const pages = xmasPages();
    const next = Math.max(0, Math.min(pages.length - 1, state.xmasIndex + delta));
    if (next === state.xmasIndex) return;
    state.xmasIndex = next;
    renderXmas2025({ animate: true });
    resetXmasScroll();
    syncXmasHash();
    announce(`已翻到 ${pages[next].date} 平安夜旧稿`);
  }

  // ==================== 通用放大灯箱 ====================
  function renderLightbox() {
    const { items, index } = state.lightbox;
    const item = items[index];
    if (!item) return;

    lbImg.src = item.src;
    lbImg.alt = item.text || item.title || "";
    lbTitle.textContent = item.title || "";
    lbText.textContent = item.text || "";
    lbCounter.textContent = `${index + 1} / ${items.length}`;

    if (item.avatar) {
      lbAvatar.src = item.avatar;
      lbAvatar.hidden = false;
    } else {
      lbAvatar.hidden = true;
      lbAvatar.removeAttribute("src");
    }

    if (item.href && /^https:\/\/space\.bilibili\.com\/\d+$/.test(item.href)) {
      lbLink.href = item.href;
      lbLink.hidden = false;
    } else {
      lbLink.hidden = true;
      lbLink.removeAttribute("href");
    }

    lbPrevBtn.disabled = items.length <= 1;
    lbNextBtn.disabled = items.length <= 1;
  }

  function openLightbox(items, index, trigger) {
    if (!items || !items.length || !lbEl) return;
    if (state.view === "museum") museum?.pause();
    state.lightbox = { open: true, items, index: Math.max(0, Math.min(items.length - 1, index)), trigger };
    renderLightbox();
    if (state.view !== "desk" && views[state.view]) {
      views[state.view].inert = true;
      views[state.view].setAttribute("aria-hidden", "true");
    }
    setHiddenInert(lbEl, false);
    if (lbCloseBtn) lbCloseBtn.focus();
    announce(`已放大查看：${items[state.lightbox.index].title || "图片"}`);
  }

  function closeLightbox(opts = { restoreFocus: true }) {
    if (!state.lightbox.open || !lbEl) return;
    const trigger = state.lightbox.trigger;
    state.lightbox.open = false;
    setHiddenInert(lbEl, true);
    if (state.view !== "desk" && views[state.view]) {
      views[state.view].inert = false;
      views[state.view].setAttribute("aria-hidden", "false");
    }
    if (opts.restoreFocus && trigger && typeof trigger.focus === "function") {
      trigger.focus();
    }
    if (opts.restoreFocus && state.view === "museum") museum?.resume();
  }

  function stepLightbox(delta) {
    if (!state.lightbox.open || state.lightbox.items.length <= 1) return;
    const len = state.lightbox.items.length;
    state.lightbox.index = (state.lightbox.index + delta + len) % len;
    renderLightbox();
    announce(`第 ${state.lightbox.index + 1} 张，共 ${len} 张`);
  }

  // ==================== Hash 路由解析 ====================
  function applyHashRoute(skipFocus = false) {
    const h = safeHashString();
    if (h === "museum" && document.querySelector('[data-open="museum"]')) {
      openView("museum", { fromHash: true, skipFocus });
      return;
    }
    if (diaryEntries !== allDiaries) selectVolume();
    if (!h || h === "desk") {
      openView("desk", { fromHash: true, skipFocus });
      return;
    }
    if (h === "thanks" || h === "polaroids" || h.startsWith("polaroids/")) {
      const m = /^polaroids\/p(\d+)$/.exec(h);
      state.albumPage = m ? Math.max(0, Number(m[1]) - 1) : 0;
      openView("polaroids", { fromHash: true, skipFocus });
      return;
    }
    if (h === "ledger" || h === "bill") {
      openView("ledger", { fromHash: true, skipFocus });
      return;
    }
    const xmasMatch = /^(?:xmas-2025|xmas2025)(?:\/(.+))?$/i.exec(h);
    if (xmasMatch) {
      const sub = (xmasMatch[1] || "").trim();
      const pages = xmasPages();
      if (sub) {
        const idx = pages.findIndex(
          (p) => p.date === sub || p.id === sub || p.shortLabel === sub || p.date.endsWith(sub),
        );
        state.xmasIndex = idx >= 0 ? idx : 0;
      } else {
        state.xmasIndex = 0;
      }
      openView("xmas2025", { fromHash: true, skipFocus });
      return;
    }
    const directXmasDate = /^(?:diary\/)?(2025-12-2[2-5])$/.exec(h);
    if (directXmasDate) {
      const idx = xmasPages().findIndex((p) => p.date === directXmasDate[1]);
      if (idx >= 0) {
        state.xmasIndex = idx;
        openView("xmas2025", { fromHash: true, skipFocus });
        return;
      }
    }
    if (h === "w1" || h.startsWith("w1-") || h === "diary/w1") {
      state.diaryTab = "archive";
      state.archiveIndex = 0;
      openView("diary", { fromHash: true, skipFocus });
      return;
    }
    if (h === "w2" || h.startsWith("w2-") || h === "diary/w2" || h === "diary/archive") {
      state.diaryTab = "archive";
      state.archiveIndex = Math.min(1, Math.max(0, archiveWeeks.length - 1));
      openView("diary", { fromHash: true, skipFocus });
      return;
    }
    if (h === "diary" || h.startsWith("diary/")) {
      state.diaryTab = "daily";
      const datePart = h.slice("diary/".length);
      if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
        const idx = diaryEntries.findIndex((d) => d.date === datePart);
        if (idx >= 0) state.diaryIndex = idx;
      }
      openView("diary", { fromHash: true, skipFocus });
      return;
    }
    openView("desk", { fromHash: true, skipFocus });
  }

  // ==================== 事件绑定 ====================
  document.addEventListener("click", (ev) => {
    const opener = ev.target.closest("[data-open]");
    if (opener) {
      openView(opener.dataset.open, { trigger: opener });
      return;
    }
    if (ev.target.closest("[data-close-view]")) {
      closeView();
      return;
    }
    const diaryTabBtn = ev.target.closest("[data-diary-tab]");
    if (diaryTabBtn) {
      const nextTab = diaryTabBtn.dataset.diaryTab === "archive" ? "archive" : "daily";
      if (nextTab === state.diaryTab) return;
      state.diaryTab = nextTab;
      renderDiary();
      resetDiaryScroll();
      syncDiaryHash();
      return;
    }
    if (ev.target.closest("[data-lb-close]") || ev.target === lbCloseBtn) {
      closeLightbox({ restoreFocus: true });
    }
  });

  for (const b of diaryPrevBtns) if (b) b.addEventListener("click", () => stepDiary(-1));
  for (const b of diaryNextBtns) if (b) b.addEventListener("click", () => stepDiary(1));
  for (const b of albumPrevBtns) if (b) b.addEventListener("click", () => stepAlbum(-1));
  for (const b of albumNextBtns) if (b) b.addEventListener("click", () => stepAlbum(1));
  if (xmasPrevBtn) xmasPrevBtn.addEventListener("click", () => stepXmas(-1));
  if (xmasNextBtn) xmasNextBtn.addEventListener("click", () => stepXmas(1));
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", () => stepLightbox(-1));
  if (lbNextBtn) lbNextBtn.addEventListener("click", () => stepLightbox(1));

  if (albumSearchEl) {
    albumSearchEl.addEventListener("input", () => {
      state.albumQuery = albumSearchEl.value;
      state.albumPage = 0;
      renderAlbum();
    });
  }

  // 键盘导航：严格守卫修饰键与表单焦点，绝不劫持输入框/按钮默认操作
  window.addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || document.activeElement?.isContentEditable;

    if (ev.key === "Escape") {
      if (state.lightbox.open) {
        ev.preventDefault();
        closeLightbox({ restoreFocus: true });
      } else if (state.view !== "desk" && !(state.view === "museum" && museum?.escape())) {
        ev.preventDefault();
        closeView();
      }
      return;
    }

    if (isTyping) return;

    if (state.lightbox.open) {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stepLightbox(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        stepLightbox(1);
      }
      return;
    }

    if (state.view === "diary") {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stepDiary(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        stepDiary(1);
      }
    } else if (state.view === "polaroids") {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stepAlbum(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        stepAlbum(1);
      }
    } else if (state.view === "xmas2025") {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stepXmas(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        stepXmas(1);
      }
    }
  });

  // 单指左右滑手势：显式忽略双指缩放（pinch-zoom）
  function attachSingleFingerSwipe(targetEl, onLeft, onRight) {
    if (!targetEl) return;
    let startX = null;
    let startY = 0;
    let multiTouch = false;

    targetEl.addEventListener(
      "touchstart",
      (ev) => {
        if (ev.touches.length !== 1) {
          multiTouch = true;
          startX = null;
          return;
        }
        multiTouch = false;
        startX = ev.touches[0].clientX;
        startY = ev.touches[0].clientY;
      },
      { passive: true },
    );

    targetEl.addEventListener(
      "touchmove",
      (ev) => {
        if (ev.touches.length > 1) {
          multiTouch = true;
          startX = null;
        }
      },
      { passive: true },
    );

    targetEl.addEventListener(
      "touchend",
      (ev) => {
        if (multiTouch || startX === null || ev.changedTouches.length !== 1) {
          startX = null;
          return;
        }
        const dx = ev.changedTouches[0].clientX - startX;
        const dy = ev.changedTouches[0].clientY - startY;
        startX = null;
        if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0) onRight();
          else onLeft();
        }
      },
      { passive: true },
    );
  }

  attachSingleFingerSwipe(diarySpreadEl, () => stepDiary(-1), () => stepDiary(1));
  attachSingleFingerSwipe(albumSpreadEl, () => stepAlbum(-1), () => stepAlbum(1));
  attachSingleFingerSwipe(xmasSpreadEl, () => stepXmas(-1), () => stepXmas(1));
  attachSingleFingerSwipe(lbEl, () => stepLightbox(-1), () => stepLightbox(1));

  // 断点切换（matchMedia 与 CSS @media (max-width: 899px) 1:1 对齐）
  mobileMq.addEventListener("change", () => {
    if (state.view === "polaroids") renderAlbum();
    if (state.view === "ledger") renderLedger();
  });

  window.addEventListener("hashchange", () => applyHashRoute(false));

  if (diaryDatesEl) diaryDatesEl.addEventListener("scroll", updateStripFade, { passive: true });
  window.addEventListener("resize", () => {
    if (state.view === "diary") updateStripFade();
  });

  // 空闲时预取相册第一页缩略图，打开相册时不再出现空白占位
  const idle = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 1200));
  idle(() => {
    for (const s of supporters.slice(0, albumPerPage())) {
      const src = s.thumb || s.photo;
      if (!src || preloadedThumbs.has(src)) continue;
      preloadedThumbs.add(src);
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    }
  });

  // 可选静默拉取最新 ledger.json（保持离线 seed 立即可用，线上有新构建时自动同步）
  if (window.location.protocol !== "file:" && !navigator.webdriver) {
    fetch("./ledger.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((fresh) => {
        if (fresh && fresh.totals && fresh.generatedAt !== ledger?.generatedAt) {
          ledger = fresh;
          museum?.updateLedger(fresh);
          if (state.view === "ledger") renderLedger();
        }
      })
      .catch(() => {
        // 静默回退到页面内嵌 ledger-seed
      });
  }

  // 初始路由
  applyHashRoute(true);
  // 供调试检查保留只读 esc 引用
  void esc;
})();
