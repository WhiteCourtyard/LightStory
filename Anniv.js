(function () {
  const ANNIV_VERSION = "20261130-20261204";

  /* ============================================================
     紀念日卡片預設資料（首次啟動時自動寫入 IndexedDB）
     ============================================================ */
  const CATEGORIES = ["日常", "感情", "家庭", "事業", "朋友", "旅行", "節日", "計劃", "其他"];

  const ALL_UNIT_KEYS = ["years", "months", "weeks", "days", "hours", "minutes", "seconds"];
  const DATE_UNIT_DEFS = [
    { key: "years", zh: "年", en: "year" },
    { key: "months", zh: "月", en: "month" },
    { key: "weeks", zh: "周", en: "week" },
    { key: "days", zh: "日", en: "day" }
  ];
  const TIME_UNIT_DEFS = [
    { key: "hours", zh: "時", en: "hour" },
    { key: "minutes", zh: "分", en: "minute" },
    { key: "seconds", zh: "秒", en: "second" }
  ];

  // 卡面模式可勾選項目定義（預設：小序、標題、主計時）
  const FRONT_FIELD_DEFS = [
    { key: "subtitle", label: "小序" },
    { key: "title", label: "標題" },
    { key: "primaryTimer", label: "主計時" },
    { key: "secondaryTimer", label: "副計時" },
    { key: "quote", label: "引言" },
    { key: "place", label: "地點" },
    { key: "date", label: "日期" },
    { key: "milestone", label: "里程" },
    { key: "badges", label: "徽章" },
    { key: "stamp", label: "郵票日期" },
    { key: "secretBtn", label: "小紙條" }
  ];

  function getDefaultFrontFields() {
    return {
      subtitle: true,
      title: true,
      primaryTimer: true,
      secondaryTimer: false,
      quote: true,
      place: false,
      date: false,
      milestone: false,
      badges: false,
      stamp: false,
      secretBtn: false
    };
  }

  function normalizeFrontFields(raw) {
    const base = getDefaultFrontFields();
    if (!raw || typeof raw !== "object") return base;
    const out = {};
    FRONT_FIELD_DEFS.forEach((def) => {
      out[def.key] = def.key in raw ? Boolean(raw[def.key]) : base[def.key];
    });
    return out;
  }

  // 預設方案：主行 天數 中文 + 副行 年月日時分秒 中文
  function getDefaultTimerConfig() {
    return {
      primary: {
        mode: "zh",
        units: ["days"]
      },
      secondary: {
        mode: "zh",
        units: ["years", "months", "days", "hours", "minutes", "seconds"]
      }
    };
  }

  const DEFAULT_CARDS = [
    {
      id: 1,
      order: 1,
      start: "1998-08-31T00:00:00+08:00",
      place: "香港",
      title: "⛅ Calia出生日",
      subtitle: "The day Calia arrived",
      stampIcon: "🌱",
      quote: "「世界因為你的到來，<br>多了一份溫柔的光。」",
      quoteSign: "—— 給 Calia",
      note: "親愛的 Calia：<br><br>謝謝你在 1998 年 8 月 31 日來到這個世界。願你往後的每一年，都像銀杏葉一樣，即使季節更替，也帶著溫暖的金色。",
      noteSign: "—— 一直祝福你的我",
      timerConfig: {
        primary: { mode: "zh", units: ["days"] },
        secondary: { mode: "zh", units: ["years", "months", "days", "hours", "minutes", "seconds"] }
      },
      milestoneMode: "yearly",
      pinned: false,
      category: "節日",
      cardBgImageId: "",
      frontCardEnabled: true,
      frontFields: getDefaultFrontFields()
    },
    {
      id: 2,
      order: 2,
      start: "2025-07-15T08:00:00+08:00",
      place: "香港",
      title: "初識之始",
      subtitle: "Since the day we met",
      stampIcon: "☀️",
      quote: "「故事從那年夏天的清晨開始，<br>往後的每一秒，<br>都是溫柔的延續。」",
      quoteSign: "—— 銀杏葉落，思念不落",
      note: "很高興在 2025 年 7 月 15 日的早晨遇見你。<br><br>時間一直在往前走，但每當打開這個頁面，都會想起最初心動的那一刻。謝謝你出現在我的生命裡，願我們還有無數個春夏秋冬。",
      noteSign: "—— 永遠珍惜你的我",
      timerConfig: getDefaultTimerConfig(),
      milestoneMode: "100day",
      pinned: false,
      category: "感情",
      cardBgImageId: "",
      frontCardEnabled: true,
      frontFields: getDefaultFrontFields()
    },
    {
      id: 3,
      order: 3,
      start: "2025-08-22T16:00:00+08:00",
      place: "香港",
      title: "一起吃飯",
      subtitle: "A meal to remember",
      stampIcon: "🍚",
      quote: "「重要的從來不是吃了什麼，<br>而是陪在餐桌旁的人。<br>謝謝你的赴約。」",
      quoteSign: "—— 餐桌上的小確幸",
      note: "2025 年 8 月 22 日，我們一起吃了一頓飯。<br><br>謝謝你願意把時間分給我，給了認識你的機會。<br>願我們還有無數頓這樣的飯。",
      noteSign: "—— 想再一起吃頓飯的我",
      timerConfig: {
        primary: { mode: "zh", units: ["days"] },
        secondary: { mode: "zh", units: ["days", "hours", "minutes", "seconds"] }
      },
      milestoneMode: "100day",
      pinned: false,
      category: "日常",
      cardBgImageId: "",
      frontCardEnabled: true,
      frontFields: getDefaultFrontFields()
    },
    {
      id: 4,
      order: 4,
      start: "2027-01-01T00:00:00+08:00",
      place: "香港",
      title: "新的一年",
      subtitle: "Where new stories begin",
      stampIcon: "🎇",
      quote: "「歲月翻過新的一頁，<br>而我最期待的風景，<br>是能夠再看見你。」",
      quoteSign: "—— 寫給 2027 的第一個心願",
      note: "2027 年 1 月 1 日，時間在這裡寫下新的起點。<br><br>新的一年沒有太宏大的願望，只希望在香港的煙火與日常裡，我們還能有見面的機會。把這張小紙條留給未來，期待下一次與你重逢。",
      noteSign: "—— 期待再見面的我",
      timerConfig: {
        primary: { mode: "zh", units: ["days"] },
        secondary: { mode: "zh", units: ["days", "hours", "minutes", "seconds"] }
      },
      milestoneMode: "yearly",
      pinned: true,
      category: "未來",
      cardBgImageId: "",
      frontCardEnabled: false,
      frontFields: getDefaultFrontFields()
    }
  ];

  const GLOBAL_MILESTONE_MODE = "nearest";
  const SORT_MODE_KEY = "annivSortMode";
  const VISIBLE_CATS_KEY = "annivVisibleCategories";
  const PAGE_SETTINGS_KEY = "annivPageSettings";
  const DEFAULT_BG_URLS = [
    "https://raw.githubusercontent.com/WhiteCourtyard/BlissGinkgo/refs/heads/main/Pic/home/bg-18.webp",
    "https://raw.githubusercontent.com/WhiteCourtyard/BlissGinkgo/refs/heads/main/Pic/home/bg-19.webp",
    "https://raw.githubusercontent.com/WhiteCourtyard/BlissGinkgo/refs/heads/main/Pic/home/bg-20.webp"
  ];

  const DEFAULT_CARD_BG_URLS = [
    "https://cdn.jsdelivr.net/gh/WhiteCourtyard/BlissGinkgo@main/Pic/home/bg-13.webp", 
    "https://cdn.jsdelivr.net/gh/WhiteCourtyard/BlissGinkgo@main/Pic/home/bg-15.webp",
    "https://cdn.jsdelivr.net/gh/WhiteCourtyard/BlissGinkgo@main/Pic/home/bg-05.webp"
  ];

  const DEFAULT_PAGE_SETTINGS = {
    bgImages: [
      { id: "pbg_default_1", url: DEFAULT_BG_URLS[0], name: "皓庭 1", meta: "外鏈" },
      { id: "pbg_default_2", url: DEFAULT_BG_URLS[1], name: "皓庭 2", meta: "外鏈" },
      { id: "pbg_default_3", url: DEFAULT_BG_URLS[2], name: "皓庭 3", meta: "外鏈" }
    ],
    selectedBgId: "pbg_default_1",
    bgVisibility: 100,
    bgFade: 0,
    cardBgImages: [
      { id: "cbg_default_1", url: DEFAULT_CARD_BG_URLS[0], name: "皓庭卡 1", meta: "外鏈", visibility: 100, fade: 50 },
      { id: "cbg_default_2", url: DEFAULT_CARD_BG_URLS[1], name: "皓庭卡 2", meta: "外鏈", visibility: 100, fade: 50 },
      { id: "cbg_default_3", url: DEFAULT_CARD_BG_URLS[2], name: "皓庭卡 3", meta: "外鏈", visibility: 100, fade: 50 }
    ],
    selectedCardBgId: "cbg_default_1",
    cardVisibility: 100,
    cardFrameVisibility: 100,
    categories: CATEGORIES.slice(),
    categoryDefaults: {},
    defaultFrontCardEnabled: false,
    defaultFrontFields: getDefaultFrontFields()
  };

  const SUNBURST_SVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-width="2.2" stroke-linecap="round"> 
    <path d="M2 2 L38 2"/><path d="M2 2 L2 38"/><path d="M2 2 L30 10"/><path d="M2 2 L10 30"/>
    <path d="M2 2 L24 24"/><path d="M2 2 L44 6"/><path d="M2 2 L6 44"/><path d="M2 2 L18 38"/>
    <path d="M2 2 L38 18"/><path d="M2 2 L14 14"/>
  </svg>`;

	// 郵票等一般 2 位數維持原樣
	const pad2 = (n) => String(n).padStart(2, "0");

	// 卡片序號（No.001 / No.100 / No.1000）專用
	const padNo = (n) => String(n).padStart(3, "0");

  function clampPct(val, fallback) {
    const num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(0, Math.min(100, Math.round(num)));
  }

  function isRemoteUrl(url) {
    const u = String(url || "").trim();
    return u.startsWith("http://") || u.startsWith("https://");
  }

  function isValidImageUrl(url) {
    const u = String(url || "").trim();
    return (
      u.startsWith("http://") ||
      u.startsWith("https://") ||
      u.startsWith("data:image/") ||
      u.startsWith("/") ||
      u.startsWith("./") ||
      u.startsWith("../")
    );
  }

  function verifyRemoteImageLoad(url, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      const trimmed = String(url || "").trim();
      if (!isValidImageUrl(trimmed)) {
        reject(new Error("無效網址"));
        return;
      }
      const img = new Image();
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        img.src = "";
        reject(new Error("載入逾時"));
      }, timeoutMs);

      img.onload = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(trimmed);
      };
      img.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(new Error("載入失敗"));
      };
      img.src = trimmed;
    });
  }

  async function copyTextToClipboard(text) {
    const val = String(text || "");
    if (!val) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function truncateGalleryName(name, maxLen = 12) {
    const str = String(name ?? "").trim();
    if (!str) return "";
    const chars = Array.from(str);
    return chars.length > maxLen ? chars.slice(0, maxLen).join("") : str;
  }

  function inferUrlName(url, idx) {
    try {
      const clean = url.split("?")[0].split("#")[0];
      const seg = clean.substring(clean.lastIndexOf("/") + 1);
      if (seg) {
        const rawName = decodeURIComponent(seg).replace(/\.[^/.]+$/, "");
        const trimmed = truncateGalleryName(rawName, 12);
        if (trimmed) return trimmed;
      }
    } catch (_) {}
    return `圖片 #${idx + 1}`;
  }

  function compressImageDataUrlToWebp(rawDataUrl, baseName = "本地圖片", maxDimension = 1920, quality = 0.72) {
    baseName = truncateGalleryName(baseName, 12) || "本地圖片";
    return new Promise((resolve, reject) => {
      if (typeof rawDataUrl !== "string" || !rawDataUrl.startsWith("data:image/")) {
        reject(new Error("無效的圖片資料"));
        return;
      }
      const toKb = (str) => Math.max(1, Math.round((str.length * 0.75) / 1024));
      const toKbTag = (str) => `${toKb(str)}KB`;

      if (rawDataUrl.startsWith("data:image/gif")) {
        resolve({ dataUrl: rawDataUrl, name: baseName, meta: `GIF · ${toKbTag(rawDataUrl)}` });
        return;
      }

      const img = new Image();
      img.onerror = () => resolve({ dataUrl: rawDataUrl, name: baseName, meta: toKbTag(rawDataUrl) });
      img.onload = () => {
        try {
          let { width, height } = img;
          if (width > maxDimension || height > maxDimension) {
            if (width >= height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ dataUrl: rawDataUrl, name: baseName, meta: toKbTag(rawDataUrl) });
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);

          let outUrl = canvas.toDataURL("image/webp", quality);
          let fmt = "WebP";
          if (!outUrl.startsWith("data:image/webp")) {
            // 退回 JPEG 時先鋪設紙質底色 #fffdf8，避免透明區域變黑底
            ctx.globalCompositeOperation = "destination-over";
            ctx.fillStyle = "#fffdf8";
            ctx.fillRect(0, 0, width, height);
            outUrl = canvas.toDataURL("image/jpeg", quality);
            fmt = "JPEG";
          }

          // 若單張壓縮後仍超過 250KB，自動以 0.62 畫質二次降檔
          if (toKb(outUrl) > 250) {
            const fallbackQ = 0.62;
            const retryUrl = fmt === "WebP"
              ? canvas.toDataURL("image/webp", fallbackQ)
              : canvas.toDataURL("image/jpeg", fallbackQ);
            if (retryUrl.length < outUrl.length) {
              outUrl = retryUrl;
            }
          }

          const finalUrl = outUrl.length < rawDataUrl.length ? outUrl : rawDataUrl;
          const shortSide = Math.min(width, height);
          resolve({
            dataUrl: finalUrl,
            name: baseName,
            meta: `${shortSide}p ${fmt} · ${toKbTag(finalUrl)}`
          });
        } catch (_) {
          resolve({ dataUrl: rawDataUrl, name: baseName, meta: toKbTag(rawDataUrl) });
        }
      };
      img.src = rawDataUrl;
    });
  }

  function compressLocalImageToWebp(file, maxDimension = 1920, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const baseName = truncateGalleryName((file.name || "本地圖片").replace(/\.[^/.]+$/, ""), 12) || "本地圖片";
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("讀取圖片失敗"));
      reader.onload = () => {
        const rawDataUrl = reader.result;
        if (typeof rawDataUrl !== "string") {
          reject(new Error("無效的圖片資料"));
          return;
        }
        compressImageDataUrlToWebp(rawDataUrl, baseName, maxDimension, quality)
          .then(resolve)
          .catch(reject);
      };
      reader.readAsDataURL(file);
    });
  }

  function generateGalleryImageId(prefix = "img") {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return `${prefix}_${crypto.randomUUID()}`;
    }
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function sanitizeGalleryItems(rawList, withCardSliders = false, idPrefix = "img") {
    if (!Array.isArray(rawList)) return [];
    const seenUrls = new Set();
    const seenIds = new Set();
    const out = [];
    rawList.forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const url = String(item.url ?? "").trim();
      if (!url || seenUrls.has(url)) return;
      seenUrls.add(url);

      let id = String(item.id ?? "").trim();
      if (!id || seenIds.has(id)) {
        id = generateGalleryImageId(idPrefix);
      }
      seenIds.add(id);

      const entry = {
        id,
        url,
        name: String(item.name ?? "").trim() || inferUrlName(url, idx),
        meta: String(item.meta ?? "").trim() || (url.startsWith("data:") ? `${Math.max(1, Math.round((url.length * 0.75) / 1024))}KB` : "外鏈")
      };
      if (withCardSliders) {
        entry.visibility = clampPct(item.visibility ?? item.opacity, 100);
        entry.fade = clampPct(item.fade, 0);
      }
      out.push(entry);
    });
    return out;
  }

  function sanitizeCategoriesList(rawList) {
    const source = Array.isArray(rawList) ? rawList : CATEGORIES;
    const seen = new Set();
    const out = [];
    source.forEach((item) => {
      const name = String(item ?? "").trim();
      if (!name || seen.has(name)) return;
      seen.add(name);
      out.push(name);
    });
    return out.length ? out : CATEGORIES.slice();
  }

  function normalizePageSettings(raw) {
    const v = raw && typeof raw === "object" ? raw : {};
    const bgImages = sanitizeGalleryItems(v.bgImages, false, "pbg");
    const cardBgImages = sanitizeGalleryItems(v.cardBgImages, true, "cbg");
    const categories = sanitizeCategoriesList(v.categories);
    const validCardIdSet = new Set(cardBgImages.map((x) => x.id));
    const rawCatDefaults = v.categoryDefaults && typeof v.categoryDefaults === "object" ? v.categoryDefaults : {};
    const categoryDefaults = {};
    categories.forEach((cat) => {
      const entry = rawCatDefaults[cat];
      if (entry && typeof entry === "object") {
        const bgId = String(entry.cardBgImageId ?? "").trim();
        const frontMode = typeof entry.frontCardEnabled === "boolean" ? entry.frontCardEnabled : null;
        if ((bgId && validCardIdSet.has(bgId)) || frontMode !== null) {
          categoryDefaults[cat] = {
            cardBgImageId: bgId && validCardIdSet.has(bgId) ? bgId : "",
            frontCardEnabled: frontMode
          };
        }
      }
    });

    const bgIds = bgImages.map((x) => x.id);
    const selectedBgIdRaw = String(v.selectedBgId ?? "").trim();
    const selectedBgId = bgIds.includes(selectedBgIdRaw) ? selectedBgIdRaw : (bgIds[0] || "");

    const cardIds = cardBgImages.map((x) => x.id);
    const selectedCardBgIdRaw = String(v.selectedCardBgId ?? "").trim();
    const selectedCardBgId = cardIds.includes(selectedCardBgIdRaw) ? selectedCardBgIdRaw : (cardIds[0] || "");

    return {
      bgImages,
      selectedBgId,
      bgVisibility: clampPct(v.bgVisibility ?? v.bgOpacity, DEFAULT_PAGE_SETTINGS.bgVisibility),
      bgFade: clampPct(v.bgFade, DEFAULT_PAGE_SETTINGS.bgFade),
      cardBgImages,
      selectedCardBgId,
      cardVisibility: clampPct(v.cardVisibility ?? v.cardBgOpacity, DEFAULT_PAGE_SETTINGS.cardVisibility),
      cardFrameVisibility: clampPct(v.cardFrameVisibility ?? v.cardFrameOpacity, DEFAULT_PAGE_SETTINGS.cardFrameVisibility),
      categories,
      categoryDefaults,
      defaultFrontCardEnabled: Boolean(v.defaultFrontCardEnabled),
      defaultFrontFields: normalizeFrontFields(v.defaultFrontFields)
    };
  }

  function clonePageSettings(s) {
    const norm = normalizePageSettings(s);
    return {
      ...norm,
      bgImages: norm.bgImages.map((it) => ({ ...it })),
      cardBgImages: norm.cardBgImages.map((it) => ({ ...it })),
      categories: norm.categories.slice(),
      categoryDefaults: Object.fromEntries(
        Object.entries(norm.categoryDefaults || {}).map(([k, val]) => [k, { ...val }])
      ),
      defaultFrontFields: normalizeFrontFields(norm.defaultFrontFields)
    };
  }

  async function loadPageSettingsFromDB(db) {
    try {
      const saved = await db.get("kv", PAGE_SETTINGS_KEY);
      if (saved && saved.value && typeof saved.value === "object") {
        const norm = normalizePageSettings(saved.value);
        if (!norm.cardBgImages.length && !Array.isArray(saved.value.cardBgImages)) {
          norm.cardBgImages = DEFAULT_PAGE_SETTINGS.cardBgImages.map((it) => ({ ...it }));
          norm.selectedCardBgId = DEFAULT_PAGE_SETTINGS.selectedCardBgId;
        }
        return norm;
      }
    } catch (_) {}
    return clonePageSettings(DEFAULT_PAGE_SETTINGS);
  }

  function sortUnitKeys(units) {
    const set = new Set(Array.isArray(units) ? units : []);
    return ALL_UNIT_KEYS.filter((u) => set.has(u));
  }

  function cloneTimerConfig(cfg) {
    const fallback = getDefaultTimerConfig();
    if (!cfg || typeof cfg !== "object") return fallback;
    const pMode = ["zh", "en", "milestone"].includes(cfg.primary?.mode) ? cfg.primary.mode : fallback.primary.mode;
    const sMode = ["zh", "en", "milestone"].includes(cfg.secondary?.mode) ? cfg.secondary.mode : fallback.secondary.mode;
    const pUnits = Array.isArray(cfg.primary?.units) ? sortUnitKeys(cfg.primary.units) : fallback.primary.units;
    const sUnits = Array.isArray(cfg.secondary?.units) ? sortUnitKeys(cfg.secondary.units) : fallback.secondary.units;
    return {
      primary: { mode: pMode, units: pUnits },
      secondary: { mode: sMode, units: sUnits }
    };
  }

  function formatStartDotDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;
  }

  function formatStampDate(iso) {
    const d = new Date(iso);
    return {
      top: String(d.getFullYear()),
      bottom: `${pad2(d.getMonth() + 1)}·${pad2(d.getDate())}`
    };
  }

  function formatAutoDateLabel(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso || "");
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const hh = d.getHours();
    const mm = d.getMinutes();
    if (hh === 0 && mm === 0) {
      return `${y} 年 ${m} 月 ${day} 日`;
    }
    return `${y} 年 ${m} 月 ${day} 日 · ${pad2(hh)}:${pad2(mm)}`;
  }

  function isoToLocalInput(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  function renderStampIcon(icon) {
    if (!icon) return "";
    const value = String(icon).trim();
    if (!value) return "";
    const isHttpImg = /^https?:\/\/[^\s"']+$/i.test(value);
    const isSafeDataImg = /^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=\s]+$/i.test(value);
    const isRelImg = /^(\.?\.?\/)?[a-zA-Z0-9_./-]+\.(png|jpe?g|gif|webp|avif|svg)(\?[^\s"']*)?$/i.test(value);
    if (isHttpImg || isSafeDataImg || isRelImg) {
      const safeSrc = escapeHtml(value);
      return `<span class="stamp-icon"><img src="${safeSrc}" alt="" loading="lazy" /></span>`;
    }
    return `<span class="stamp-icon" aria-hidden="true">${escapeHtml(value)}</span>`;
  }

  function addUnit(date, unit, n = 1) {
    const d = new Date(date.getTime());
    if (unit === "years") {
      const targetYear = d.getFullYear() + n;
      const month = d.getMonth();
      const day = d.getDate();
      d.setFullYear(targetYear, month, 1);
      const maxDay = new Date(targetYear, month + 1, 0).getDate();
      d.setDate(Math.min(day, maxDay));
    } else if (unit === "months") {
      const targetMonth = d.getMonth() + n;
      const day = d.getDate();
      d.setDate(1);
      d.setMonth(targetMonth);
      const maxDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      d.setDate(Math.min(day, maxDay));
    } else if (unit === "weeks") {
      d.setDate(d.getDate() + n * 7);
    } else if (unit === "days") {
      d.setDate(d.getDate() + n);
    } else if (unit === "hours") {
      d.setHours(d.getHours() + n);
    } else if (unit === "minutes") {
      d.setMinutes(d.getMinutes() + n);
    } else if (unit === "seconds") {
      d.setSeconds(d.getSeconds() + n);
    }
    return d;
  }

  function convertRemain(ms, unit) {
    const divisors = {
      years: 365.2425 * 86400000,
      months: 30.436875 * 86400000,
      weeks: 7 * 86400000,
      days: 86400000,
      hours: 3600000,
      minutes: 60000,
      seconds: 1000
    };
    return Math.floor(ms / divisors[unit]);
  }

  function computeUnits(start, now, units) {
    const result = {};
    const ordered = sortUnitKeys(units);
    if (!ordered.length) return result;

    let cursor = new Date(start.getTime());
    const nowMs = now.getTime();

    for (let i = 0; i < ordered.length; i++) {
      const u = ordered[i];
      const isLast = i === ordered.length - 1;

      if (isLast) {
        const remainMs = nowMs - cursor.getTime();
        result[u] = Math.max(0, convertRemain(remainMs, u));
      } else if (u === "years" || u === "months") {
        let count = 0;
        let next = addUnit(cursor, u, 1);
        while (next.getTime() <= nowMs) {
          cursor = next;
          count++;
          next = addUnit(cursor, u, 1);
        }
        result[u] = count;
      } else {
        const remainMs = Math.max(0, nowMs - cursor.getTime());
        const count = Math.max(0, convertRemain(remainMs, u));
        result[u] = count;
        if (count > 0) {
          cursor = addUnit(cursor, u, count);
        }
      }
    }

    return result;
  }

  function hasTimeUnitsSelected(timerConfig) {
    const timeSet = new Set(["hours", "minutes", "seconds"]);
    const pUnits = timerConfig?.primary?.units || [];
    const sUnits = timerConfig?.secondary?.units || [];
    return pUnits.some((u) => timeSet.has(u)) || sUnits.some((u) => timeSet.has(u));
  }

  function getFutureDaysCount(startMs, nowMs, showTimeUnits) {
    const diffMs = Math.max(0, startMs - nowMs);
    return showTimeUnits
      ? Math.floor(diffMs / 86400000)
      : Math.ceil(diffMs / 86400000);
  }

  function computeMilestoneInfo(startStr, startDateMs, milestoneMode, currentDays, nowMs) {
    const startObj = new Date(startStr);
    const nextHundred = (Math.floor(currentDays / 100) + 1) * 100;
    const nextHundredTime = startDateMs + nextHundred * 86400000;
    const daysToHundred = Math.ceil((nextHundredTime - nowMs) / 86400000);

    let nextYear = new Date(nowMs).getFullYear();
    let nextAnniv = new Date(startStr);
    nextAnniv.setFullYear(nextYear);
    if (nextAnniv.getTime() <= nowMs) {
      nextYear += 1;
      nextAnniv.setFullYear(nextYear);
    }
    const annivCount = nextYear - startObj.getFullYear();
    const daysToAnniv = Math.ceil((nextAnniv.getTime() - nowMs) / 86400000);

    const mode = milestoneMode || "nearest";
    let showAnniv;
    if (mode === "100day") showAnniv = false;
    else if (mode === "yearly") showAnniv = true;
    else showAnniv = daysToAnniv <= daysToHundred;

    if (showAnniv) {
      return {
        primaryHtml: `<span class="time-group"><span class="time-seg"><span class="unit">距 ${annivCount}週年還有</span></span> <span class="time-seg"><span class="num">${daysToAnniv}</span> <span class="unit">天</span></span></span>`,
        detailText: `距 ${annivCount} 週年還有 ${daysToAnniv} 天`,
        milestoneHtml: `<span class="leaf-emoji">🎉</span><span>還有 <strong>${daysToAnniv}天</strong> 到達 <strong>${annivCount}週年</strong></span>`
      };
    }
    return {
      primaryHtml: `<span class="time-group"><span class="time-seg"><span class="unit">距 ${nextHundred} 天還有</span></span> <span class="time-seg"><span class="num">${daysToHundred}</span> <span class="unit">天</span></span></span>`,
      detailText: `距 ${nextHundred} 天還有 ${daysToHundred} 天`,
      milestoneHtml: `<span class="leaf-emoji">🌹</span><span>還有 <strong>${daysToHundred}天</strong> 就 <strong>第${nextHundred}天</strong></span>`
    };
  }

  function formatRuleLineOutput(startObj, nowObj, rowRule, milestoneMode, isPrimary, showTimeUnits = false) {
    const mode = rowRule?.mode || "zh";
    const startMs = startObj.getTime();
    const nowMs = nowObj.getTime();

    if (mode === "milestone") {
      if (startMs > nowMs) {
        const remainDays = getFutureDaysCount(startMs, nowMs, showTimeUnits);
        return {
          visible: true,
          html: isPrimary
            ? `<span class="time-group"><span class="time-seg"><span class="unit">距離開始還有</span></span> <span class="time-seg"><span class="num">${remainDays}</span> <span class="unit">天</span></span></span>`
            : `距離開始還有 ${remainDays} 天`,
          text: `距離開始還有 ${remainDays} 天`
        };
      }
      const totalDays = Math.floor((nowMs - startMs) / 86400000);
      const ms = computeMilestoneInfo(startObj.toISOString(), startMs, milestoneMode, totalDays, nowMs);
      return {
        visible: true,
        html: ms.primaryHtml,
        text: ms.detailText
      };
    }

    const ordered = sortUnitKeys(rowRule?.units || []);
    if (!ordered.length) {
      return { visible: false, html: "", text: "" };
    }

    const fromDate = startMs <= nowMs ? startObj : nowObj;
    const toDate = startMs <= nowMs ? nowObj : startObj;
    const values = computeUnits(fromDate, toDate, ordered);

    const zhUnitMap = {
      years: "年",
      months: "個月",
      weeks: "周",
      days: "日",
      hours: "時",
      minutes: "分",
      seconds: "秒"
    };
    const formatEnUnit = (val, singular, plural) => (Number(val) === 1 ? singular : plural);

    const enDateMap = {
      years: (v) => formatEnUnit(v, "Year", "Years"),
      months: (v) => formatEnUnit(v, "Month", "Months"),
      weeks: (v) => formatEnUnit(v, "Week", "Weeks"),
      days: (v) => formatEnUnit(v, "Day", "Days")
    };
    const enTimeMap = {
      hours: (v) => formatEnUnit(v, "hour", "hours"),
      minutes: (v) => formatEnUnit(v, "minute", "minutes"),
      seconds: (v) => formatEnUnit(v, "second", "seconds")
    };

    const dateKeys = ordered.filter((u) => ["years", "months", "weeks", "days"].includes(u));
    const timeKeys = ordered.filter((u) => ["hours", "minutes", "seconds"].includes(u));
    const hasMultipleUnits = ordered.length > 1;

    if (mode === "en") {
      const dateSegs = dateKeys.map((u) => {
        const v = values[u] ?? 0;
        const label = enDateMap[u](v);
        return {
          text: `${v} ${label}`,
          html: `<span class="time-seg"><span class="num">${v}</span> <span class="unit">${label}</span></span>`
        };
      });

      let timeSeg = null;
      if (timeKeys.length >= 2) {
        const hhmmss = timeKeys.map((u) => pad2(values[u] ?? 0)).join(":");
        timeSeg = {
          text: hhmmss,
          html: `<span class="time-group"><span class="time-seg"><span class="num">${hhmmss}</span></span></span>`
        };
      } else if (timeKeys.length === 1) {
        const u = timeKeys[0];
        const v = values[u] ?? 0;
        const label = enTimeMap[u](v);
        timeSeg = {
          text: `${v} ${label}`,
          html: `<span class="time-group"><span class="time-seg"><span class="num">${v}</span> <span class="unit">${label}</span></span></span>`
        };
      }

      const textParts = [
        ...dateSegs.map((s) => s.text),
        ...(timeSeg ? [timeSeg.text] : [])
      ];
      const fullText = textParts.join(" ");

      const htmlParts = [];
      if (dateSegs.length) {
        htmlParts.push(`<span class="time-group">${dateSegs.map((s) => s.html).join(" ")}</span>`);
      }
      if (timeSeg) {
        htmlParts.push(timeSeg.html);
      }

      return { visible: true, html: htmlParts.join(" "), text: fullText };
    }

    const dateSegs = dateKeys.map((u) => {
      const val = values[u] ?? 0;
      return {
        text: `${val}${zhUnitMap[u]}`,
        html: `<span class="time-seg"><span class="num">${val}</span><span class="unit">${zhUnitMap[u]}</span></span>`
      };
    });

    const timeSegs = timeKeys.map((u) => {
      const val = values[u] ?? 0;
      const formattedVal = hasMultipleUnits ? pad2(val) : String(val);
      return {
        text: `${formattedVal}${zhUnitMap[u]}`,
        html: `<span class="time-seg"><span class="num">${formattedVal}</span><span class="unit">${zhUnitMap[u]}</span></span>`
      };
    });

    const textParts = [
      ...dateSegs.map((s) => s.text),
      ...timeSegs.map((s) => s.text)
    ];
    const fullText = textParts.join(" ");

    const htmlParts = [];
    if (dateSegs.length) {
      htmlParts.push(`<span class="time-group">${dateSegs.map((s) => s.html).join(" ")}</span>`);
    }
    if (timeSegs.length) {
      htmlParts.push(`<span class="time-group">${timeSegs.map((s) => s.html).join(" ")}</span>`);
    }

    return { visible: true, html: htmlParts.join(" "), text: fullText };
  }

  function evaluateTimerPreview(startStr, timerConfig, milestoneMode) {
    const startObj = new Date(startStr);
    if (!startStr || Number.isNaN(startObj.getTime())) {
      return { primaryText: "—", detailText: "請先設定日期與時間" };
    }
    const nowObj = new Date();
    const isFuture = startObj.getTime() > nowObj.getTime();
    const prefix = isFuture && timerConfig.primary.mode !== "milestone" ? "還有 " : "";
    const subPrefix = isFuture && timerConfig.secondary.mode !== "milestone" ? "距離開始 " : "";

    const showTimeUnits = hasTimeUnitsSelected(timerConfig);
    const pOut = formatRuleLineOutput(startObj, nowObj, timerConfig.primary, milestoneMode, true, showTimeUnits);
    const sOut = formatRuleLineOutput(startObj, nowObj, timerConfig.secondary, milestoneMode, false, showTimeUnits);

    return {
      primaryText: pOut.visible ? `${prefix}${pOut.text}` : "（主行未選單位）",
      detailText: sOut.visible ? `${subPrefix}${sOut.text}` : "（副行不顯示）"
    };
  }

  function evaluateMilestonePreview(startStr, milestoneMode, timerConfig = null) {
    const startMs = new Date(startStr).getTime();
    if (!startStr || Number.isNaN(startMs)) {
      return "請先設定日期與時間以預覽里程";
    }
    const nowMs = Date.now();
    if (startMs > nowMs) {
      const remainDays = getFutureDaysCount(startMs, nowMs, hasTimeUnitsSelected(timerConfig));
      return `🌱 距離開始還有 ${remainDays} 天`;
    }
    const totalDays = Math.floor((nowMs - startMs) / 86400000);
    const ms = computeMilestoneInfo(startStr, startMs, milestoneMode, totalDays, nowMs);
    return ms.milestoneHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function updateCard(state, forceAllFaces = false) {
    const now = new Date();
    const nowMs = now.getTime();
    const startObj = new Date(state.startStr);
    const isFuture = state.startDate > nowMs;

    const el = state.el;
    if (!el) return;

    if (state.lastIsFuture !== isFuture) {
      el.classList.toggle("is-future", isFuture);
      state.lastIsFuture = isFuture;
    }

    // 效能優化：若該卡啟用翻牌且目前顯示「卡面」，僅運算並更新卡面已勾選的動態欄位，略過隱藏卡背
    const isFlipCard = Boolean(state.frontCardEnabled);
    const isFlipped = el.classList.contains("is-flipped");
    const ff = state.frontFields || getDefaultFrontFields();

    const needPrimary = forceAllFaces || !isFlipCard || isFlipped || ff.primaryTimer;
    const needSecondary = forceAllFaces || !isFlipCard || isFlipped || ff.secondaryTimer;
    const needMilestone = forceAllFaces || !isFlipCard || isFlipped || ff.milestone;

    if (!needPrimary && !needSecondary && !needMilestone) {
      return;
    }

    const showTimeUnits = hasTimeUnitsSelected(state.timerConfig);
    let nextPrimaryHtml = null;
    if (needPrimary) {
      const pOut = formatRuleLineOutput(startObj, now, state.timerConfig.primary, state.milestoneMode, true, showTimeUnits);
      if (pOut.visible) {
        const futurePrefix = isFuture && state.timerConfig.primary.mode !== "milestone"
          ? `<span class="time-seg"><span class="unit">還有</span></span> `
          : "";
        nextPrimaryHtml = `${futurePrefix}${pOut.html}`;
      } else {
        nextPrimaryHtml = `<span class="time-seg"><span class="unit">—</span></span>`;
      }
      if (state.lastPrimaryHtml !== nextPrimaryHtml) {
        if (!state.primaryEls) state.primaryEls = Array.from(el.querySelectorAll('[data-role="primary"]'));
        state.primaryEls.forEach((node) => { node.innerHTML = nextPrimaryHtml; });
        state.lastPrimaryHtml = nextPrimaryHtml;
      }
    }

    if (needSecondary) {
      const sOut = formatRuleLineOutput(startObj, now, state.timerConfig.secondary, state.milestoneMode, false, showTimeUnits);
      if (!state.detailEls) state.detailEls = Array.from(el.querySelectorAll('[data-role="detail"]'));
      if (sOut.visible) {
        if (state.lastDetailHidden !== false) {
          state.detailEls.forEach((node) => node.classList.remove("hidden"));
          state.lastDetailHidden = false;
        }
        const subPrefixHtml = isFuture && state.timerConfig.secondary.mode !== "milestone"
          ? `<span class="time-group"><span class="time-seg"><span class="unit">距離開始</span></span></span> `
          : "";
        const nextDetailHtml = `${subPrefixHtml}${sOut.html}`;
        if (state.lastDetailHtml !== nextDetailHtml) {
          state.detailEls.forEach((node) => { node.innerHTML = nextDetailHtml; });
          state.lastDetailHtml = nextDetailHtml;
        }
      } else if (state.lastDetailHidden !== true) {
        state.detailEls.forEach((node) => node.classList.add("hidden"));
        state.lastDetailHidden = true;
      }
    }

    if (needMilestone) {
      if (!state.milestoneEls) state.milestoneEls = Array.from(el.querySelectorAll('[data-role="milestone"]'));
      const eitherIsMilestone =
        state.timerConfig.primary.mode === "milestone" ||
        state.timerConfig.secondary.mode === "milestone";

      if (isFuture) {
        const remainDays = getFutureDaysCount(state.startDate, nowMs, showTimeUnits);
        const nextMilestoneHtml = `<span class="leaf-emoji">🌱</span> 距離開始還有 <strong>${remainDays}</strong> 天`;
        if (state.lastMilestoneDisplay !== "") {
          state.milestoneEls.forEach((node) => { node.style.display = ""; });
          state.lastMilestoneDisplay = "";
        }
        if (state.lastMilestoneHtml !== nextMilestoneHtml) {
          state.milestoneEls.forEach((node) => { node.innerHTML = nextMilestoneHtml; });
          state.lastMilestoneHtml = nextMilestoneHtml;
        }
      } else if (!eitherIsMilestone) {
        const totalDays = Math.floor(Math.max(0, nowMs - state.startDate) / 86400000);
        const ms = computeMilestoneInfo(state.startStr, state.startDate, state.milestoneMode, totalDays, nowMs);
        if (state.lastMilestoneDisplay !== "") {
          state.milestoneEls.forEach((node) => { node.style.display = ""; });
          state.lastMilestoneDisplay = "";
        }
        if (state.lastMilestoneHtml !== ms.milestoneHtml) {
          state.milestoneEls.forEach((node) => { node.innerHTML = ms.milestoneHtml; });
          state.lastMilestoneHtml = ms.milestoneHtml;
        }
      } else if (state.lastMilestoneDisplay !== "none") {
        state.milestoneEls.forEach((node) => { node.style.display = "none"; });
        state.lastMilestoneDisplay = "none";
      }
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function htmlBreaksToTextarea(htmlStr) {
    if (!htmlStr) return "";
    const withNewlines = String(htmlStr)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>\s*<p>/gi, "\n\n")
      .replace(/<[^>]+>/g, "");
    const textarea = document.createElement("textarea");
    textarea.innerHTML = withNewlines;
    return textarea.value;
  }

  function textareaToHtmlBreaks(textStr, fallbackHtml = "") {
    const trimmed = String(textStr ?? "").trim();
    if (!trimmed) return fallbackHtml;
    return escapeHtml(trimmed).replace(/\r?\n/g, "<br>");
  }

  function normalizeCard(card, fallbackOrder = 1) {
    const timerConfig = cloneTimerConfig(card.timerConfig);
    return {
      ...card,
      place: typeof card.place === "string" ? card.place.trim() : "",
      timerConfig,
      pinned: Boolean(card.pinned),
      category: card.category || "日常",
      cardBgImageId: typeof card.cardBgImageId === "string" ? card.cardBgImageId.trim() : "",
      order: typeof card.order === "number" ? card.order : fallbackOrder,
      frontCardEnabled: Boolean(card.frontCardEnabled),
      frontFields: normalizeFrontFields(card.frontFields)
    };
  }

  function sortCardsList(list, sortMode, isReordering = false) {
    const copy = list.slice();
    if (isReordering) {
      copy.sort((a, b) => {
        const orderDiff = (a.order ?? 9999) - (b.order ?? 9999);
        if (orderDiff !== 0) return orderDiff;
        return (a.id ?? 0) - (b.id ?? 0);
      });
      return copy;
    }

    copy.sort((a, b) => {
      const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      if (pinDiff !== 0) return pinDiff;

      if (sortMode === "time-asc") {
        return new Date(a.start).getTime() - new Date(b.start).getTime();
      }
      if (sortMode === "time-desc") {
        return new Date(b.start).getTime() - new Date(a.start).getTime();
      }
      const orderDiff = (a.order ?? 9999) - (b.order ?? 9999);
      if (orderDiff !== 0) return orderDiff;
      return (a.id ?? 0) - (b.id ?? 0);
    });
    return copy;
  }

  function buildRuleRowHtml(rowKey, rowLabel) {
    const dateBtns = DATE_UNIT_DEFS.map(
      (u) => `<button type="button" class="rule-unit-btn" data-row="${rowKey}" data-unit="${u.key}">${u.zh}</button>`
    ).join("");
    const timeBtns = TIME_UNIT_DEFS.map(
      (u) => `<button type="button" class="rule-unit-btn" data-row="${rowKey}" data-unit="${u.key}">${u.zh}</button>`
    ).join("");

    return `
      <div class="rule-single-line is-${rowKey}" data-rule-row="${rowKey}">
        <button type="button" class="rule-mode-cycle-btn" data-row="${rowKey}" data-mode="zh" title="點擊切換顯示格式（中文 / 英文 / 里程）" aria-label="${rowLabel}顯示格式切換">
          <span class="mode-text">中文</span>
          <span class="mode-cycle-icon" aria-hidden="true">↻</span>
        </button>
        <div class="rule-units-strip" data-units-wrap="${rowKey}">
          <div class="rule-unit-cluster">${dateBtns}</div>
          <div class="rule-unit-cluster">${timeBtns}</div>
        </div>
      </div>
    `;
  }

  function buildFrontFieldPillsHtml(scopeAttr) {
    return FRONT_FIELD_DEFS.map(
      (def) => `<button type="button" class="front-field-pill" ${scopeAttr}="${def.key}">${def.label}</button>`
    ).join("");
  }

  let timerId = null;
  let flipResizeObserver = null;
  let isSyncingFlipHeights = false;
  let cleanupFns = [];
  let activeBeforeLeaveHandler = null;

  async function loadCardsFromDB(db) {
    let cards = await db.getAll("anniversaries");
    if (!cards.length) {
      const normalizedDefaults = DEFAULT_CARDS.map((c, idx) => normalizeCard(c, idx + 1));
      await db.bulkPut("anniversaries", normalizedDefaults);
      cards = normalizedDefaults;
    }
    return cards.map((c, idx) => normalizeCard(c, idx + 1));
  }

  async function mount(container, shell, mountOptions = {}) {
    unmount();
    let rawCards = await loadCardsFromDB(shell.db);
    const savedSort = await shell.db.get("kv", SORT_MODE_KEY);
    let sortMode = savedSort?.value || "custom";
    let pageSettings = await loadPageSettingsFromDB(shell.db);
    let draftPageSettings = clonePageSettings(pageSettings);

    const savedVisibleCats = await shell.db.get("kv", VISIBLE_CATS_KEY);
    let visibleCategories = Array.isArray(savedVisibleCats?.value)
      ? savedVisibleCats.value.map((x) => String(x ?? "").trim()).filter(Boolean)
      : null;

    async function askConfirm(msg, opts = {}) {
      if (shell && shell.utils && typeof shell.utils.confirm === "function") {
        return await shell.utils.confirm(msg, opts);
      }
      return window.confirm(msg);
    }

    const imageHealthMap = new Map();
    const brokenListeners = new Set();

    function buildBgMap(items) {
      const map = new Map();
      if (Array.isArray(items)) {
        items.forEach((it) => {
          if (it && it.id) map.set(it.id, it);
        });
      }
      return map;
    }

    function pruneDeletedImageReferences(settings) {
      const validBgUrls = new Set((settings.bgImages || []).map((x) => x.url));
      const validCardUrls = new Set((settings.cardBgImages || []).map((x) => x.url));
      const allValid = new Set([...validBgUrls, ...validCardUrls]);

      for (const key of Array.from(imageHealthMap.keys())) {
        if (!allValid.has(key)) {
          imageHealthMap.delete(key);
        }
      }

      const bgMap = buildBgMap(settings.bgImages);
      if (settings.selectedBgId && !bgMap.has(settings.selectedBgId)) {
        settings.selectedBgId = bgMap.keys().next().value || "";
      }
      const cardBgMap = buildBgMap(settings.cardBgImages);
      if (settings.selectedCardBgId && !cardBgMap.has(settings.selectedCardBgId)) {
        settings.selectedCardBgId = cardBgMap.keys().next().value || "";
      }
    }

    function probeImageUrl(url, onDone) {
      const trimmed = (url || "").trim();
      if (!trimmed) {
        if (onDone) onDone("none");
        return;
      }
      if (trimmed.startsWith("data:image/")) {
        imageHealthMap.set(trimmed, "ok");
        if (onDone) onDone("ok");
        return;
      }
      if (imageHealthMap.has(trimmed)) {
        const cached = imageHealthMap.get(trimmed);
        if (cached !== "loading") {
          if (onDone) onDone(cached);
          return;
        }
      } else {
        imageHealthMap.set(trimmed, "loading");
      }

      const img = new Image();
      let settled = false;
      const finish = (status) => {
        if (settled) return;
        settled = true;
        imageHealthMap.set(trimmed, status);
        if (status === "broken") {
          brokenListeners.forEach((fn) => fn(trimmed));
        }
        if (onDone) onDone(status);
      };

      const timeoutId = setTimeout(() => finish("broken"), 15000);
      img.onload = () => {
        clearTimeout(timeoutId);
        finish("ok");
      };
      img.onerror = () => {
        clearTimeout(timeoutId);
        finish("broken");
      };
      img.src = trimmed;
    }

    function getCardBgItemSpecById(settings, bgId) {
      const trimmedId = (bgId || "").trim();
      if (!trimmedId) return null;
      const cardBgMap = buildBgMap(settings?.cardBgImages);
      const found = cardBgMap.get(trimmedId);
      if (found) {
        return {
          id: found.id,
          url: found.url,
          name: found.name,
          visibility: clampPct(found.visibility ?? found.opacity, 100),
          fade: clampPct(found.fade, 0)
        };
      }
      return null;
    }

    function setBgLayerOnContainer(targetEl, spec) {
      if (!targetEl) return;
      let layer = targetEl.querySelector(":scope > .card-custom-bg-layer");
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "card-custom-bg-layer";
        layer.setAttribute("aria-hidden", "true");
        targetEl.insertBefore(layer, targetEl.firstChild);
      }

      let imgDiv = layer.querySelector(".card-custom-bg-img");
      let fadeDiv = layer.querySelector(".card-custom-bg-fade");
      if (!imgDiv) {
        imgDiv = document.createElement("div");
        imgDiv.className = "card-custom-bg-img";
        layer.appendChild(imgDiv);
      }
      if (!fadeDiv) {
        fadeDiv = document.createElement("div");
        fadeDiv.className = "card-custom-bg-fade";
        layer.appendChild(fadeDiv);
      }

      const targetUrl = spec ? String(spec.url || "").trim() : "";
      const cachedStatus = targetUrl ? imageHealthMap.get(targetUrl) : null;
      if (!targetUrl || !spec || cachedStatus === "broken") {
        imgDiv.style.backgroundImage = "";
        imgDiv.style.opacity = "0";
        fadeDiv.style.opacity = "0";
        layer.classList.remove("is-active");
        return;
      }

      const safeUrl = targetUrl.replace(/"/g, "%22").replace(/'/g, "%27");
      imgDiv.style.backgroundImage = `url("${safeUrl}")`;
      imgDiv.style.opacity = String(clampPct(spec.visibility, 100) / 100);
      fadeDiv.style.backgroundColor = "#fffdf8";
      fadeDiv.style.opacity = String(clampPct(spec.fade, 0) / 100);
      layer.classList.add("is-active");
    }

    function applyCardBgLayerToElement(cardEl, settings, cardBgId) {
      if (!cardEl) return;
      const s = normalizePageSettings(settings);
      const cardBgAlpha = clampPct(s.cardVisibility, 100) / 100;
      const cardFrameAlpha = clampPct(s.cardFrameVisibility, 100) / 100;

      cardEl.style.setProperty("--anniv-card-bg-opacity", String(cardBgAlpha));
      cardEl.style.setProperty("--anniv-card-frame-opacity", String(cardFrameAlpha));

      const targetId = String(cardBgId || "").trim();
      const spec = targetId ? getCardBgItemSpecById(s, targetId) : null;

      const faces = cardEl.classList.contains("has-front-mode")
        ? Array.from(cardEl.querySelectorAll(".card-face"))
        : [cardEl];

      faces.forEach((faceEl) => {
        setBgLayerOnContainer(faceEl, spec);
      });

      if (spec && spec.url) {
        const cachedStatus = imageHealthMap.get(spec.url);
        if (!cachedStatus || cachedStatus === "loading") {
          probeImageUrl(spec.url, () => {
            applyCardBgLayerToElement(cardEl, s, targetId);
          });
        }
      }
    }

    function getAllFilterableCategories() {
      const configured = sanitizeCategoriesList(pageSettings?.categories);
      const result = configured.slice();
      rawCards.forEach((c) => {
        const cat = String(c.category || "日常").trim() || "日常";
        if (!result.includes(cat)) result.push(cat);
      });
      return result;
    }

    function getFilteredSortedCards(list, mode, reordering) {
      const sorted = sortCardsList(list, mode, reordering);
      if (visibleCategories === null) return sorted;
      const allowedSet = new Set(visibleCategories);
      return sorted.filter((c) => allowedSet.has(String(c.category || "日常").trim() || "日常"));
    }

    function isCategoryFilterActive() {
      if (visibleCategories === null) return false;
      const allCats = getAllFilterableCategories();
      const allowedSet = new Set(visibleCategories);
      return !allCats.every((cat) => allowedSet.has(cat));
    }

    let isReordering = false;
    let hasUnsavedOrderChanges = false;
    let pickerOpen = false;
    let catFilterOpen = false;
    let jumpingFromIndex = null;
    let cards = getFilteredSortedCards(rawCards, sortMode, false);

    let cardState = [];
    let currentIndex = 0;
    let programmaticScroll = false;
    let editingCardId = null;
    let draftTimerConfig = getDefaultTimerConfig();
    let draftCardBgImageId = "";
    let draftFrontCardEnabled = false;
    let draftFrontFields = getDefaultFrontFields();

    // 未保存排序時攔截離開分頁／關閉網頁
    async function confirmDiscardUnsavedOrder(actionDesc = "離開調整模式") {
      if (!isReordering || !hasUnsavedOrderChanges) return true;
      return await askConfirm(
        `你調整的卡片順序尚未按「✓保存」，現在${actionDesc}將會放棄未保存的順序，確定要繼續嗎？`,
        { title: "⚠️ 排序尚未儲存", okText: "放棄變更", cancelText: "繼續調整", danger: true }
      );
    }

    activeBeforeLeaveHandler = async () => {
      const ok = await confirmDiscardUnsavedOrder("切換分頁");
      if (ok) {
        isReordering = false;
        hasUnsavedOrderChanges = false;
      }
      return ok;
    };
    cleanupFns.push(() => { activeBeforeLeaveHandler = null; });

    const onBeforeUnload = (e) => {
      if (isReordering && hasUnsavedOrderChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    cleanupFns.push(() => window.removeEventListener("beforeunload", onBeforeUnload));

    container.innerHTML = `
      <div class="anniv-page-bg-layer" id="anniv-page-bg-layer" aria-hidden="true"></div>
      <main class="cards-wrap" id="cards-wrap"></main>

      <!-- 左下角：點擊展開兩行控制面板 -->
      <div class="fab-nav-dock" id="fab-nav-dock">
        <button type="button" class="fab-circle-btn" id="toggle-nav-dock" title="排序與導航" aria-label="展開排序與導航" aria-expanded="false">
          🧭
        </button>
        <div class="card-nav-drawer is-two-row" role="region" aria-label="排序與卡片導航">
          <div class="nav-row nav-row-guide">
            <button type="button" id="prev-card" class="nav-arrow" title="上一張（頁面順序）" aria-label="上一張">‹</button>
            <button type="button" id="next-card" class="nav-arrow" title="下一張（頁面順序）" aria-label="下一張">›</button>
            <div class="card-picker-wrap" id="card-picker-wrap">
              <button type="button" id="card-picker-btn" class="card-picker-trigger" aria-expanded="false" aria-haspopup="listbox">
                選擇卡片 ▾
              </button>
              <div id="card-picker-menu" class="card-picker-menu" role="listbox" aria-label="快速卡片選擇器"></div>
            </div>
          </div>
          <div class="nav-row nav-row-sort">
            <button type="button" id="sort-old-btn" class="nav-pill-btn" data-sort="time-asc">最初</button>
            <button type="button" id="sort-new-btn" class="nav-pill-btn" data-sort="time-desc">最近</button>
            <button type="button" id="reorder-toggle-btn" class="nav-pill-btn">調整</button>
            <div class="cat-filter-wrap" id="cat-filter-wrap">
              <button type="button" id="cat-filter-btn" class="nav-pill-btn cat-filter-trigger" aria-expanded="false" aria-haspopup="listbox" title="勾選畫面顯示的組別">
                組別 ▾
              </button>
              <div id="cat-filter-menu" class="cat-filter-menu" role="listbox" aria-multiselectable="true" aria-label="勾選畫面顯示的組別"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右下角：點擊展開「新增卡片」與「分頁設置」 -->
      <div class="fab-action-dock" id="fab-action-dock">
        <div class="fab-action-menu" role="menu">
          <button type="button" class="fab-menu-item" id="btn-open-add-card" role="menuitem">
            ✨ 新增卡片
          </button>
          <button type="button" class="fab-menu-item" id="btn-open-page-settings" role="menuitem">
            ⚙️ 分頁設置
          </button>
        </div>
        <button type="button" class="fab-circle-btn fab-plus-btn" id="toggle-action-dock" title="更多操作" aria-label="展開操作選單" aria-expanded="false">
          ✨️
        </button>
      </div>

      <!-- 「跳至」位置選擇彈窗 -->
      <div class="modal-overlay" id="jump-position-modal">
        <div class="postcard jump-modal-card" role="dialog" aria-modal="true" aria-labelledby="jump-modal-target-label">
          <div class="corner-mark sun tl" aria-hidden="true">${SUNBURST_SVG}</div>
          <div class="corner-mark sun br" aria-hidden="true">${SUNBURST_SVG}</div>
          <span class="corner-dot tr" aria-hidden="true"></span>
          <span class="corner-dot bl" aria-hidden="true"></span>

          <div class="jump-modal-header">
            <div class="jump-modal-target-title" id="jump-modal-target-label">移動卡片</div>
          </div>

          <div class="jump-modal-list" id="jump-modal-list" role="listbox" aria-label="選擇目標位置"></div>

          <div class="jump-modal-footer">
            <button type="button" class="close-letter editor-icon-btn" id="cancel-jump-modal">
              <span class="btn-icon" aria-hidden="true">✕</span>
              <span class="btn-text">取消</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 分頁設置彈窗 -->
      <div class="modal-overlay" id="page-settings-modal">
        <div class="editor-scroll-shell">
          <form class="postcard page-settings-card" id="page-settings-form" role="dialog" aria-modal="true" aria-labelledby="page-settings-title">
            <div class="corner-mark sun tl" aria-hidden="true">${SUNBURST_SVG}</div>
            <div class="corner-mark sun br" aria-hidden="true">${SUNBURST_SVG}</div>
            <span class="corner-dot tr" aria-hidden="true"></span>
            <span class="corner-dot bl" aria-hidden="true"></span>

            <div class="settings-tabs" role="tablist" aria-label="分頁設置分組">
              <button type="button" class="settings-tab-btn is-active" data-settings-tab="page-bg" role="tab" aria-selected="true">🖼️ 分頁圖</button>
              <button type="button" class="settings-tab-btn" data-settings-tab="card-bg" role="tab" aria-selected="false">🎴 卡片圖</button>
              <button type="button" class="settings-tab-btn" data-settings-tab="card-frame" role="tab" aria-selected="false">🃏 卡片</button>
              <button type="button" class="settings-tab-btn" data-settings-tab="category-mgr" role="tab" aria-selected="false">🏷️ 組別</button>
            </div>

            <!-- 1. 分頁背景圖組 -->
            <div class="page-bg-section is-tab-panel is-active" data-settings-panel="page-bg">
              <div class="page-bg-preview" id="page-bg-preview">
                <div class="preview-image-layer" id="page-bg-preview-img"></div>
                <div class="preview-fade-layer" id="page-bg-preview-fade"></div>
                <span class="page-bg-placeholder" id="page-bg-placeholder">尚未選用分頁背景圖</span>
              </div>

              <div class="page-bg-dim-row">
                <div class="page-bg-dim-item">
                  <label for="page-bg-fade-range" class="page-bg-dim-label">
                    <span>淡化度</span>
                    <strong id="page-bg-fade-val">0%</strong>
                  </label>
                  <input type="range" id="page-bg-fade-range" class="page-bg-dim-range" min="0" max="100" step="1" value="0" />
                </div>
                <div class="page-bg-dim-item">
                  <label for="page-bg-opacity-range" class="page-bg-dim-label">
                    <span>可見度</span>
                    <strong id="page-bg-opacity-val">100%</strong>
                  </label>
                  <input type="range" id="page-bg-opacity-range" class="page-bg-dim-range" min="0" max="100" step="1" value="100" />
                </div>
              </div>

              <div class="gallery-toolbar">
                <div class="gallery-toolbar-left">
                  <label class="page-bg-upload-btn" for="page-bg-file-input">
                    <span>上傳</span>
                    <input type="file" id="page-bg-file-input" accept="image/*" multiple hidden />
                  </label>
                  <button type="button" class="page-bg-clear-btn" id="page-bg-toggle-url-btn">網址</button>
                  <button type="button" class="page-bg-clear-btn" id="page-bg-reset-default-btn">初始化</button>
                </div>
                <span class="gallery-stats-pill" id="page-bg-stats">0 張</span>
              </div>

              <div class="gallery-url-drawer" id="page-bg-url-drawer">
                <textarea id="page-bg-url-input" class="page-bg-url-textarea" rows="2" placeholder="圖片支持 http(s):// 或 Base64 data:image/...） \n 每行一條圖片網址，驗證後自動加入..."></textarea>
                <div class="gallery-url-status-msg" id="page-bg-url-status" aria-live="polite"></div>
                <div class="gallery-url-drawer-actions">
                  <button type="button" class="gallery-mini-btn" id="page-bg-url-cancel">收合</button>
                  <button type="button" class="gallery-mini-btn is-primary" id="page-bg-url-add">加入圖庫</button>
                </div>
              </div>

              <div class="page-bg-grid" id="page-bg-choice-list">
                <span class="page-bg-choice-empty">點擊上方「本地上傳」或「網圖地址」建立分頁圖庫</span>
              </div>

              <div class="page-bg-selected-bar" id="page-bg-selected-bar"></div>
            </div>

            <!-- 2. 卡片圖組 -->
            <div class="page-bg-section is-tab-panel" data-settings-panel="card-bg">
              <div class="card-bg-top-split">
                <div class="page-bg-preview" id="card-bg-preview">
                  <div class="preview-image-layer" id="card-bg-preview-img"></div>
                  <div class="preview-fade-layer" id="card-bg-preview-fade"></div>
                  <span class="page-bg-placeholder" id="card-bg-placeholder">尚未選用卡片圖</span>
                </div>

                <div class="card-bg-param-panel" id="card-bg-param-panel">
                  <div class="card-bg-param-head">
                    <span class="card-bg-param-title" id="card-bg-active-name">未選取卡片圖</span>
                  </div>
                  <div class="card-bg-param-sliders">
                    <div class="card-img-mini-slider">
                      <label for="card-bg-item-fade-range" class="card-img-mini-label">
                        <span>淡化度</span>
                        <strong id="card-bg-item-fade-val">0%</strong>
                      </label>
                      <input type="range" id="card-bg-item-fade-range" class="card-img-mini-range" min="0" max="100" step="1" value="0" disabled />
                    </div>
                    <div class="card-img-mini-slider">
                      <label for="card-bg-item-opacity-range" class="card-img-mini-label">
                        <span>可見度</span>
                        <strong id="card-bg-item-opacity-val">100%</strong>
                      </label>
                      <input type="range" id="card-bg-item-opacity-range" class="card-img-mini-range" min="0" max="100" step="1" value="100" disabled />
                    </div>
                  </div>
                </div>
              </div>

              <div class="gallery-toolbar">
                <div class="gallery-toolbar-left">
                  <label class="page-bg-upload-btn" for="card-bg-file-input">
                    <span>上傳</span>
                    <input type="file" id="card-bg-file-input" accept="image/*" multiple hidden />
                  </label>
                  <button type="button" class="page-bg-clear-btn" id="card-bg-toggle-url-btn">網址</button>
                  <button type="button" class="page-bg-clear-btn" id="card-bg-reset-default-btn">初始化</button>
                </div>
                <span class="gallery-stats-pill" id="card-bg-stats">0 張</span>
              </div>

              <div class="gallery-url-drawer" id="card-bg-url-drawer">
                <textarea id="card-bg-url-input" class="page-bg-url-textarea" rows="2" placeholder="圖片支持 http(s):// 或 Base64 data:image/...） \n 每行一條圖片網址，驗證後自動加入..."></textarea>
                <div class="gallery-url-status-msg" id="card-bg-url-status" aria-live="polite"></div>
                <div class="gallery-url-drawer-actions">
                  <button type="button" class="gallery-mini-btn" id="card-bg-url-cancel">收合</button>
                  <button type="button" class="gallery-mini-btn is-primary" id="card-bg-url-add">加入圖庫</button>
                </div>
              </div>

              <div class="page-bg-selector-box">
                <div class="page-bg-selector-title">卡片圖庫（點選預覽・可改名・分享・修改與單張刪除）</div>
                <div class="card-bg-thumb-grid" id="card-bg-choice-list">
                  <span class="page-bg-choice-empty">上傳本地圖片或加入網址後，點選圖庫卡片即可預覽並調整參數</span>
                </div>
                <div class="page-bg-selected-bar" id="card-bg-selected-bar"></div>
              </div>
            </div>

            <!-- 3. 卡片組（含卡面模式預設與一鍵套用所有卡片） -->
            <div class="page-bg-section is-tab-panel" data-settings-panel="card-frame">
              <div class="page-bg-preview is-frame-preview" id="card-frame-preview">
                <div class="frame-preview-box" id="card-frame-preview-box">
                  <div class="frame-preview-inner"></div>
                  <span class="frame-preview-label">卡片底層與外框內虛線預覽</span>
                </div>
              </div>

              <div class="page-bg-dim-row">
                <div class="page-bg-dim-item">
                  <label for="card-bg-opacity-range" class="page-bg-dim-label">
                    <span>卡片可見度</span>
                    <strong id="card-bg-opacity-val">100%</strong>
                  </label>
                  <input type="range" id="card-bg-opacity-range" class="page-bg-dim-range" min="0" max="100" step="1" value="100" />
                </div>
                <div class="page-bg-dim-item">
                  <label for="card-frame-opacity-range" class="page-bg-dim-label">
                    <span>卡片框可見度</span>
                    <strong id="card-frame-opacity-val">100%</strong>
                  </label>
                  <input type="range" id="card-frame-opacity-range" class="page-bg-dim-range" min="0" max="100" step="1" value="100" />
                </div>
              </div>


            </div>
			
            <div class="page-bg-section is-tab-panel" data-settings-panel="card-frame">
              <!-- 翻牌卡面預設與一鍵套用設定 -->
              <div class="front-default-box">
                <div class="front-default-head">
                  <span class="front-default-title">🃏 卡面翻牌模式（預設顯示項目）</span>
                  <button type="button" class="front-mode-toggle-btn" id="settings-front-default-toggle" aria-pressed="false">
                    預設關閉
                  </button>
                </div>
                <div class="front-fields-grid" id="settings-front-fields-grid">
                  ${buildFrontFieldPillsHtml("data-settings-front-field")}
                </div>
				
                <div class="front-default-actions">
                  <button type="button" class="gallery-mini-btn" id="settings-front-reset-btn">初始化</button>
                  <button type="button" class="gallery-mini-btn is-primary" id="settings-front-apply-all-btn">套用所有卡片</button>
                </div>	
              </div>			
            </div>			
			

            <!-- 4. 組別菜單（管理卡片組別、排序與組別預設） -->
            <div class="page-bg-section is-tab-panel" data-settings-panel="category-mgr">
              <div class="category-mgr-top-head">
                <span class="page-bg-selector-title">卡片組別管理（新增・改名・排序・預設）</span>
                <div class="category-mgr-head-actions">
                  <button type="button" class="page-bg-clear-btn" id="category-sort-toggle-btn" title="開啟組別排序模式（可拖曳或點擊上下調整順序）">↕ 排序</button>
                  <button type="button" class="page-bg-clear-btn" id="category-reset-default-btn" title="還原預設組別並清除所有組別自訂預設">初始化</button>
                </div>
              </div>
              <div class="category-manager-add-row">
                <input type="text" id="category-new-input" class="category-new-input" maxlength="20" placeholder="輸入新組別名稱（例如：紀念、工作）..." aria-label="新組別名稱" />
                <button type="button" class="page-bg-upload-btn" id="category-add-btn">＋ 新增</button>
              </div>
              <div class="category-manager-list" id="category-manager-list"></div>
              <div class="category-default-drawer" id="category-default-drawer" style="display:none;"></div>
            </div>

            
            <div class="editor-footer-actions">
              <button type="button" class="close-letter editor-icon-btn" id="cancel-page-settings" title="取消" aria-label="取消">
                <span class="btn-icon" aria-hidden="true">✕</span>
                <span class="btn-text">取消</span>
              </button>
              <button type="submit" class="close-letter btn-primary editor-icon-btn" id="save-page-settings" title="儲存設定" aria-label="儲存設定">
                <span class="btn-icon" aria-hidden="true">✓</span>
                <span class="btn-text">儲存設定</span>
              </button>
            </div>
			<div class="anniv-version-tag" id="anniv-version-tag"></div>
          </form>
        </div>
      </div>

      <!-- 新增 / 編輯紀念日卡片共用表單彈窗 -->
      <div class="modal-overlay" id="card-editor-modal">
        <div class="editor-scroll-shell">
          <form class="postcard editor-postcard" id="card-editor-form" role="dialog" aria-modal="true" aria-labelledby="card-editor-title">
            <div class="corner-mark sun tl" aria-hidden="true">${SUNBURST_SVG}</div>
            <div class="corner-mark sun br" aria-hidden="true">${SUNBURST_SVG}</div>
            <span class="corner-dot tr" aria-hidden="true"></span>
            <span class="corner-dot bl" aria-hidden="true"></span>

            <div class="editor-top-strip">
              <span class="editor-badge-pill" id="card-editor-title">新增卡片</span>
              <label class="editor-pin-toggle" for="edit-card-pinned">
                <input id="edit-card-pinned" type="checkbox" />
                <span>收藏</span>
              </label>
              <select id="edit-card-category" class="editor-mini-select" aria-label="組別分類"></select>
              <button type="button" class="front-mode-toggle-btn" id="edit-card-front-toggle" aria-pressed="false" title="啟用卡面翻牌模式">
                🎴 翻卡已開
              </button>
            </div>

            <!-- 單張卡片卡面顯示內容勾選區（啟用卡面功能時展開） -->
            <div class="editor-front-config-zone" id="editor-front-config-zone" style="display:none;">
              <div class="editor-front-config-head">
                <span class="editor-front-config-title">🃏 卡片正面顯示 
                <button type="button" class="gallery-mini-btn" id="edit-card-front-reset"> 預設</button>
				</span>
              </div>
              <div class="front-fields-grid" id="editor-front-fields-grid">
                ${buildFrontFieldPillsHtml("data-editor-front-field")}
              </div>
            </div>

            <div class="editor-stamp-box" title="郵票圖示">
              <span class="editor-stamp-label">STAMP</span>
              <input id="edit-card-icon" class="editor-stamp-input" type="text" value="🌿" maxlength="8" aria-label="郵票圖示" />
            </div>

            <div class="title-block editor-title-zone">
              <input id="edit-card-subtitle" class="editor-subtitle-input handwriting-top" type="text" placeholder="卡片小序" aria-label="卡片小序" />
              <div class="editor-h1-row">
                <span class="leaf-icon" aria-hidden="true"></span>
                <input id="edit-card-title" class="editor-h1-input" type="text" required placeholder="卡片標題 *" aria-label="標題" />
                <span class="leaf-icon" aria-hidden="true"></span>
              </div>
            </div>

            <div class="editor-date-zone">
              <div class="editor-date-row">
                <input id="edit-card-place" class="editor-place-input" type="text" placeholder="地點（例如：香港）" aria-label="地點" />
                <input id="edit-card-start" class="editor-date-input" type="datetime-local" required aria-label="日期與時間" />
              </div>
              <div class="editor-date-formatted-hint" id="edit-card-date-formatted" aria-live="polite"></div>

              <!-- 雙行單列膠囊時間計數規則選取器 -->
              <div class="editor-timer-box" id="dual-timer-editor">
                <div class="dual-rule-container">
                  ${buildRuleRowHtml("primary", "主行")}
                  ${buildRuleRowHtml("secondary", "副行")}
                </div>
                <div class="editor-timer-preview" id="edit-card-timer-preview" aria-live="polite">
                  <span class="editor-preview-main" id="edit-card-timer-main">—</span>
                  <span class="editor-preview-sub" id="edit-card-timer-sub"></span>
                </div>
              </div>
            </div>

            <div class="quote-box editor-quote-zone">
              <textarea id="edit-card-quote" class="editor-quote-textarea" placeholder="卡片引言（支援換行）..." aria-label="卡片引言"></textarea>
              <input id="edit-card-quote-sign" class="editor-sign-input" type="text" placeholder="—— 引言署名" aria-label="引言署名" />
            </div>

            <div class="editor-note-zone">
              <div class="editor-note-head">卡片小紙條 ✉️</div>
              <textarea id="edit-card-note" class="editor-note-textarea" placeholder="✉ 卡片私密小紙條️..." aria-label="右下角小紙條內容"></textarea>
              <input id="edit-card-note-sign" class="editor-sign-input editor-note-sign-right" type="text" placeholder="—— 小紙條署名" aria-label="小紙條署名" />
            </div>

            <div class="editor-milestone-zone">
              <div class="editor-milestone-row">
                <span class="editor-milestone-label">🏁 里程</span>
                <select id="edit-card-milestone" class="editor-milestone-select" aria-label="里程提醒">
                  <option value="nearest">自動取近</option>
                  <option value="100day">每百天</option>
                  <option value="yearly">每週年</option>
                </select>
				<span class="editor-milestone-label">: </span>
              <div class="editor-milestone-preview" id="edit-card-milestone-preview" aria-live="polite"></div>
              </div>

            </div>

            <!-- 卡片圖縮圖選擇區 -->
            <div class="editor-card-bg-zone" id="editor-card-bg-zone">
              <div class="editor-card-bg-head">
                <span class="editor-card-bg-title">🖼️ 卡片圖（預覽）</span>
                <span class="editor-card-bg-hint">於「分頁設置 > 卡片圖」調整參數</span>
              </div>
              <div class="editor-bg-thumb-strip" id="editor-bg-thumb-strip"></div>
              <div class="editor-card-bg-status" id="editor-card-bg-status">目前：無圖片（維持原本紙質底色）</div>
            </div>

            <div class="editor-footer-actions">
              <button type="button" class="close-letter btn-danger editor-icon-btn" id="delete-card-btn" title="刪除卡片" aria-label="刪除卡片" style="display:none;">
                <span class="btn-icon" aria-hidden="true">🗑️</span>
                <span class="btn-text">刪除</span>
              </button>
              <button type="button" class="close-letter editor-icon-btn" id="cancel-card-editor" title="取消" aria-label="取消">
                <span class="btn-icon" aria-hidden="true">✕</span>
                <span class="btn-text">取消</span>
              </button>
              <button type="submit" class="close-letter btn-primary editor-icon-btn" id="submit-card-editor" title="建立卡片" aria-label="建立卡片">
                <span class="btn-icon" aria-hidden="true">✓</span>
                <span class="btn-text" id="submit-card-editor-label">創建卡片</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    const bgLayerEl = container.querySelector("#anniv-page-bg-layer");
    const wrap = container.querySelector("#cards-wrap");
    const sortOldBtn = container.querySelector("#sort-old-btn");
    const sortNewBtn = container.querySelector("#sort-new-btn");
    const reorderToggleBtn = container.querySelector("#reorder-toggle-btn");
    const catFilterBtn = container.querySelector("#cat-filter-btn");
    const catFilterMenu = container.querySelector("#cat-filter-menu");
    const prevCardBtn = container.querySelector("#prev-card");
    const nextCardBtn = container.querySelector("#next-card");
    const pickerBtn = container.querySelector("#card-picker-btn");
    const pickerMenu = container.querySelector("#card-picker-menu");

    function applyPageSettings(settings) {
      const s = normalizePageSettings(settings);
      const bgMap = buildBgMap(s.bgImages);
      const activeBgItem = s.selectedBgId ? bgMap.get(s.selectedBgId) : null;
      const bgUrl = activeBgItem ? activeBgItem.url : "";
      const bgAlpha = clampPct(s.bgVisibility, 100) / 100;
      const bgFadeAlpha = clampPct(s.bgFade, 0) / 100;

      const cardBgAlpha = clampPct(s.cardVisibility, 100) / 100;
      const cardFrameAlpha = clampPct(s.cardFrameVisibility, 100) / 100;

      if (bgLayerEl) {
        if (bgUrl && imageHealthMap.get(bgUrl) !== "broken") {
          const safeUrl = bgUrl.replace(/"/g, "%22").replace(/'/g, "%27");
          bgLayerEl.style.backgroundImage =
            bgFadeAlpha > 0
              ? `linear-gradient(rgba(255, 253, 248, ${bgFadeAlpha}), rgba(255, 253, 248, ${bgFadeAlpha})), url("${safeUrl}")`
              : `url("${safeUrl}")`;
          bgLayerEl.style.opacity = String(bgAlpha);
          bgLayerEl.classList.add("has-custom-bg");
        } else {
          bgLayerEl.style.backgroundImage = "";
          bgLayerEl.style.opacity = "0";
          bgLayerEl.classList.remove("has-custom-bg");
        }
      }

      const rootStyle = document.documentElement.style;
      container.style.setProperty("--anniv-card-bg-opacity", String(cardBgAlpha));
      container.style.setProperty("--anniv-card-frame-opacity", String(cardFrameAlpha));
      rootStyle.setProperty("--anniv-card-bg-opacity", String(cardBgAlpha));
      rootStyle.setProperty("--anniv-card-frame-opacity", String(cardFrameAlpha));

      wrap.querySelectorAll(".postcard").forEach((cardEl) => {
        const cardId = Number(cardEl.dataset.cardId);
        const cardObj = cards.find((c) => Number(c.id) === cardId);
        const targetBgId = cardObj ? String(cardObj.cardBgImageId || "").trim() : "";
        applyCardBgLayerToElement(cardEl, s, targetBgId);
      });
    }

    function warmProbeAllGalleryUrls(settings) {
      const s = normalizePageSettings(settings);
      const urls = new Set();
      s.bgImages.forEach((it) => it.url && urls.add(it.url));
      s.cardBgImages.forEach((it) => it.url && urls.add(it.url));
      urls.forEach((u) => {
        probeImageUrl(u, (status) => {
          if (status === "broken") {
            applyPageSettings(pageSettings);
            if (editorModal.classList.contains("active")) {
              syncEditorLiveCardBg();
            }
          }
        });
      });
    }

    const onImageBroken = () => {
      applyPageSettings(pageSettings);
      if (pageSettingsModal.classList.contains("active")) {
        renderPageSettingsModalUI();
      }
      if (editorModal.classList.contains("active")) {
        syncEditorLiveCardBg();
      }
    };
    brokenListeners.add(onImageBroken);
    cleanupFns.push(() => brokenListeners.delete(onImageBroken));

    applyPageSettings(pageSettings);
    warmProbeAllGalleryUrls(pageSettings);

    function syncControlsUI() {
      sortOldBtn.classList.toggle("is-active", !isReordering && sortMode === "time-asc");
      sortNewBtn.classList.toggle("is-active", !isReordering && sortMode === "time-desc");
      reorderToggleBtn.classList.toggle("is-active", isReordering);
      reorderToggleBtn.textContent = isReordering ? "✓保存" : "調整";

      const filterActive = isCategoryFilterActive();
      if (catFilterBtn) {
        catFilterBtn.classList.toggle("is-active", filterActive);
        const allCats = getAllFilterableCategories();
        const checkedCount = visibleCategories === null
          ? allCats.length
          : allCats.filter((c) => visibleCategories.includes(c)).length;
        catFilterBtn.textContent = filterActive ? `組別(${checkedCount}) ▾` : "組別 ▾";
        catFilterBtn.setAttribute("aria-expanded", String(catFilterOpen));
      }
      if (catFilterMenu) {
        catFilterMenu.classList.toggle("is-open", catFilterOpen);
        if (catFilterOpen) {
          renderCatFilterMenu();
        }
      }

      const total = cards.length;
      if (total > 0 && currentIndex >= total) {
        currentIndex = total - 1;
      }
      if (currentIndex < 0) currentIndex = 0;

      prevCardBtn.disabled = total <= 1 || currentIndex <= 0;
      nextCardBtn.disabled = total <= 1 || currentIndex >= total - 1;

      if (!total) {
        pickerBtn.textContent = "沒有卡片";
        pickerBtn.disabled = true;
      } else {
        const cur = cards[currentIndex];
        const plainTitle = htmlBreaksToTextarea(cur.title) || "未命名";
        pickerBtn.disabled = false;
        pickerBtn.textContent = `#${currentIndex + 1} ${plainTitle} ▾`;
      }

      pickerBtn.setAttribute("aria-expanded", String(pickerOpen));
      pickerMenu.classList.toggle("is-open", pickerOpen);
      if (pickerOpen) {
        renderPickerMenu();
      }
    }

    async function persistVisibleCategories() {
      if (visibleCategories === null) {
        await shell.db.remove("kv", VISIBLE_CATS_KEY);
      } else {
        await shell.db.put("kv", { key: VISIBLE_CATS_KEY, value: visibleCategories.slice() });
      }
    }

    async function applyCategoryFilterChange(nextVisibleList) {
      visibleCategories = nextVisibleList;
      await persistVisibleCategories();
      cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
      currentIndex = 0;
      renderCards();
      if (cards.length) {
        goToScreenIndex(0);
      }
    }

    function renderCatFilterMenu() {
      if (!catFilterMenu) return;
      catFilterMenu.innerHTML = "";
      const allCats = getAllFilterableCategories();
      const countMap = new Map();
      rawCards.forEach((c) => {
        const cat = String(c.category || "日常").trim() || "日常";
        countMap.set(cat, (countMap.get(cat) || 0) + 1);
      });

      const currentSet = visibleCategories === null
        ? new Set(allCats)
        : new Set(visibleCategories);
      const isAllChecked = allCats.every((c) => currentSet.has(c));

      const headerDiv = document.createElement("div");
      headerDiv.className = "cat-filter-header";

      const titleSpan = document.createElement("span");
      titleSpan.className = "cat-filter-header-title";
      titleSpan.textContent = "顯示組別";

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "cat-filter-header-actions";

      const selectAllBtn = document.createElement("button");
      selectAllBtn.type = "button";
      selectAllBtn.className = "cat-filter-mini-btn" + (isAllChecked ? " is-active" : "");
      selectAllBtn.textContent = "全選";
      selectAllBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await applyCategoryFilterChange(null);
      });

      const clearAllBtn = document.createElement("button");
      clearAllBtn.type = "button";
      clearAllBtn.className = "cat-filter-mini-btn";
      clearAllBtn.textContent = "全不選";
      clearAllBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await applyCategoryFilterChange([]);
      });

      actionsDiv.appendChild(selectAllBtn);
      actionsDiv.appendChild(clearAllBtn);
      headerDiv.appendChild(titleSpan);
      headerDiv.appendChild(actionsDiv);
      catFilterMenu.appendChild(headerDiv);

      const listDiv = document.createElement("div");
      listDiv.className = "cat-filter-list";

      allCats.forEach((catName) => {
        const checked = currentSet.has(catName);
        const count = countMap.get(catName) || 0;

        const itemBtn = document.createElement("button");
        itemBtn.type = "button";
        itemBtn.className = "cat-filter-item" + (checked ? " is-checked" : "");
        itemBtn.setAttribute("role", "option");
        itemBtn.setAttribute("aria-selected", String(checked));

        const boxSpan = document.createElement("span");
        boxSpan.className = "cat-filter-checkbox";
        boxSpan.setAttribute("aria-hidden", "true");
        boxSpan.textContent = checked ? "✓" : "";

        const nameSpan = document.createElement("span");
        nameSpan.className = "cat-filter-name";
        nameSpan.textContent = catName;

        const countSpan = document.createElement("span");
        countSpan.className = "cat-filter-count";
        countSpan.textContent = `${count} 張`;

        itemBtn.appendChild(boxSpan);
        itemBtn.appendChild(nameSpan);
        itemBtn.appendChild(countSpan);

        itemBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          const nextSet = visibleCategories === null
            ? new Set(allCats)
            : new Set(visibleCategories);
          if (nextSet.has(catName)) {
            nextSet.delete(catName);
          } else {
            nextSet.add(catName);
          }
          const nextList = allCats.filter((c) => nextSet.has(c));
          const normalized = nextList.length === allCats.length ? null : nextList;
          await applyCategoryFilterChange(normalized);
        });

        listDiv.appendChild(itemBtn);
      });

      catFilterMenu.appendChild(listDiv);
    }

    function renderPickerMenu() {
      pickerMenu.innerHTML = "";
      if (!cards.length) {
        pickerMenu.innerHTML = `<div class="card-picker-empty">目前沒有卡片</div>`;
        return;
      }

      cards.forEach((c, idx) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "card-picker-item" + (idx === currentIndex ? " is-selected" : "");

        const idxSpan = document.createElement("span");
        idxSpan.className = "card-picker-idx";
        idxSpan.textContent = `${idx + 1}. `;

        const titleSpan = document.createElement("span");
        titleSpan.className = "card-picker-title";
        const plainTitle = htmlBreaksToTextarea(c.title) || "未命名";
        titleSpan.textContent = `${c.pinned ? "★ " : ""}${plainTitle}`;

        const subSpan = document.createElement("span");
        subSpan.className = "card-picker-sub";
        subSpan.textContent = formatStartDotDate(c.start);

        item.appendChild(idxSpan);
        item.appendChild(titleSpan);
        item.appendChild(subSpan);

        item.addEventListener("click", (e) => {
          e.stopPropagation();
          pickerOpen = false;
          goToScreenIndex(idx);
        });

        pickerMenu.appendChild(item);
      });
    }

    function moveScreenCard(idx, delta) {
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= cards.length) return;
      hasUnsavedOrderChanges = true;
      const copy = cards.slice();
      const temp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = temp;

      cards = copy.map((c, i) => ({ ...c, order: i + 1 }));
      rawCards = rawCards.map((r) => {
        const found = cards.find((c) => Number(c.id) === Number(r.id));
        return found ? { ...r, order: found.order } : r;
      });

      currentIndex = targetIdx;
      renderCards();
      goToScreenIndex(targetIdx);
    }

    function insertScreenCardAt(fromIdx, insertTargetIdx) {
      if (fromIdx < 0 || fromIdx >= cards.length) return;
      hasUnsavedOrderChanges = true;
      const copy = cards.slice();
      const [movedCard] = copy.splice(fromIdx, 1);
      const boundedTarget = Math.max(0, Math.min(copy.length, insertTargetIdx));
      copy.splice(boundedTarget, 0, movedCard);

      cards = copy.map((c, i) => ({ ...c, order: i + 1 }));
      rawCards = rawCards.map((r) => {
        const found = cards.find((c) => Number(c.id) === Number(r.id));
        return found ? { ...r, order: found.order } : r;
      });

      currentIndex = boundedTarget;
      renderCards();
      goToScreenIndex(boundedTarget);
    }

    const jumpModal = container.querySelector("#jump-position-modal");
    const jumpTargetLabelEl = container.querySelector("#jump-modal-target-label");
    const jumpModalListEl = container.querySelector("#jump-modal-list");
    const cancelJumpModalBtn = container.querySelector("#cancel-jump-modal");

    function closeJumpModal() {
      jumpModal.classList.remove("active");
      jumpingFromIndex = null;
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock();
    }

    function openJumpModal(fromIdx) {
      if (fromIdx < 0 || fromIdx >= cards.length) return;
      jumpingFromIndex = fromIdx;
      const movingCard = cards[fromIdx];
      const movingTitle = htmlBreaksToTextarea(movingCard.title) || "未命名";
      const movingCategory = escapeHtml(movingCard.category || "日常");
      const movingStartDot = escapeHtml(formatStartDotDate(movingCard.start) || "—");

      jumpTargetLabelEl.innerHTML = `
        <div class="jump-modal-move-line">移動卡片「#${fromIdx + 1} ${escapeHtml(movingTitle)}」至：</div>
        <div class="jump-modal-top-meta">
          <span class="jump-category-card">${movingCategory}</span>
          <span class="jump-start-date-text">${movingStartDot}</span>
        </div>
      `;

      jumpModalListEl.innerHTML = "";

      const firstBtn = document.createElement("button");
      firstBtn.type = "button";
      firstBtn.className = "jump-option-btn is-edge-option";
      const isAlreadyFirst = fromIdx === 0;
      firstBtn.disabled = isAlreadyFirst;
      firstBtn.innerHTML = `
        <span class="jump-option-main">
          <span class="jump-option-icon" aria-hidden="true">⬆️</span>
          <span class="jump-option-text">移至最前</span>
        </span>
        <span class="jump-option-tag">${isAlreadyFirst ? "目前位置" : "第 1 張"}</span>
      `;
      firstBtn.addEventListener("click", () => {
        const src = jumpingFromIndex;
        closeJumpModal();
        if (src !== null) insertScreenCardAt(src, 0);
      });
      jumpModalListEl.appendChild(firstBtn);

      cards.forEach((otherCard, otherIdx) => {
        if (otherIdx === fromIdx) return;
        const otherTitle = htmlBreaksToTextarea(otherCard.title) || "未命名";
        const otherStartDot = escapeHtml(formatStartDotDate(otherCard.start) || "—");
        const isAlreadyFollowing = otherIdx === fromIdx - 1;

        const followBtn = document.createElement("button");
        followBtn.type = "button";
        followBtn.className = "jump-option-btn";
        followBtn.disabled = isAlreadyFollowing;
        followBtn.innerHTML = `
          <span class="jump-option-main">
            <span class="jump-option-icon" aria-hidden="true">↳</span>
            <span class="jump-option-text">跟著「#${otherIdx + 1} ${escapeHtml(otherTitle)}」</span>
          </span>
          <span class="jump-option-tag">${otherStartDot}</span>
        `;
        followBtn.addEventListener("click", () => {
          const src = jumpingFromIndex;
          closeJumpModal();
          if (src !== null) {
            const adjustedOtherIdx = src < otherIdx ? otherIdx - 1 : otherIdx;
            insertScreenCardAt(src, adjustedOtherIdx + 1);
          }
        });
        jumpModalListEl.appendChild(followBtn);
      });

      const lastBtn = document.createElement("button");
      lastBtn.type = "button";
      lastBtn.className = "jump-option-btn is-edge-option";
      const isAlreadyLast = fromIdx === cards.length - 1;
      lastBtn.disabled = isAlreadyLast;
      lastBtn.innerHTML = `
        <span class="jump-option-main">
          <span class="jump-option-icon" aria-hidden="true">⬇️</span>
          <span class="jump-option-text">移至最後</span>
        </span>
        <span class="jump-option-tag">${isAlreadyLast ? "目前位置" : `第 ${cards.length} 張`}</span>
      `;
      lastBtn.addEventListener("click", () => {
        const src = jumpingFromIndex;
        closeJumpModal();
        if (src !== null) insertScreenCardAt(src, cards.length - 1);
      });
      jumpModalListEl.appendChild(lastBtn);

      jumpModal.classList.add("active");
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "hidden";
    }

    cancelJumpModalBtn.addEventListener("click", closeJumpModal);
    jumpModal.addEventListener("click", (e) => {
      if (e.target === jumpModal) closeJumpModal();
    });

    function populateQuoteBox(quoteBoxEl, c) {
      if (!quoteBoxEl) return;
      quoteBoxEl.innerHTML = "";
      const quoteTextWrap = document.createElement("span");
      quoteTextWrap.className = "quote-text-body";
      if (shell && shell.utils && typeof shell.utils.renderRichText === "function") {
        shell.utils.renderRichText(quoteTextWrap, c.quote || "", { stopLinkPropagation: true });
      } else {
        quoteTextWrap.textContent = String(c.quote || "").replace(/<br\s*\/?>/gi, "\n");
      }
      quoteBoxEl.appendChild(quoteTextWrap);
      if (c.quoteSign) {
        quoteBoxEl.appendChild(document.createElement("br"));
        const signSpan = document.createElement("span");
        signSpan.className = "quote-sign";
        signSpan.textContent = String(c.quoteSign);
        quoteBoxEl.appendChild(signSpan);
      }
    }

    function buildBackFaceInnerHtml(c, screenIdx) {
      const stampDate = formatStampDate(c.start);
      const placeText = String(c.place || "").trim();
      const dateText = formatAutoDateLabel(c.start);
      const placeHtml = placeText
        ? `<span class="badge-place">${escapeHtml(placeText)}</span><span class="badge-sep" aria-hidden="true">·</span>`
        : "";

      const stampIconHtml = renderStampIcon(c.stampIcon);
      const pinBadgeHtml = c.pinned
        ? `<span class="pin-star-badge" title="已收藏置頂">收藏</span>`
        : "";
      const catTopBadgeHtml = c.category
        ? `<span class="top-cat-badge" title="組別分類">${escapeHtml(c.category)}</span>`
        : "";
      const stampHtml = c.frontCardEnabled
        ? `<div class="stamp is-flip-stamp" role="button" tabindex="0" data-role="flip-to-front" title="翻回卡正面" aria-label="翻回卡正面">${stampIconHtml}<span class="stamp-date">${stampDate.top}<br>${stampDate.bottom}</span></div>`
        : `
        <div class="stamp">
          ${stampIconHtml}
          <span class="stamp-date">${stampDate.top}<br>${stampDate.bottom}</span>
        </div>`;

      const reorderControlsHtml = isReordering
        ? `
          <div class="card-reorder-bar">
            <button type="button" class="card-move-btn" data-role="move-prev" ${screenIdx === 0 ? "disabled" : ""}>◀ 前移</button>
            <button type="button" class="card-move-btn is-jump-btn" data-role="jump-pos" ${cards.length <= 1 ? "disabled" : ""}>☰跳至</button>
            <button type="button" class="card-move-btn" data-role="move-next" ${screenIdx === cards.length - 1 ? "disabled" : ""}>後移 ▶</button>
          </div>
        `
        : "";

      return `
        <div class="card-top-badges">
          <button type="button" class="card-index card-index-btn" data-role="edit-card" title="編輯或刪除此卡片">No.${padNo(c.id)}</button>
          ${pinBadgeHtml}
          <span class="future-badge" data-role="future-badge">即將</span>
          ${catTopBadgeHtml}
        </div>
        ${stampHtml}
        ${reorderControlsHtml}
        <div class="title-block">
          <div class="handwriting-top">${c.subtitle}</div>
          <h1><span class="leaf-icon"></span>${c.title}<span class="leaf-icon"></span></h1>
        </div>
        <div class="date-badge">${placeHtml}<time datetime="${escapeHtml(c.start)}">${escapeHtml(dateText)}</time></div>
        <div class="countdown">
          <div class="countdown-primary" data-role="primary">
            <span class="time-group"><span class="time-seg"><span class="num">0</span><span class="unit">日</span></span></span>
          </div>
          <div class="countdown-detail" data-role="detail"></div>
        </div>
        <div class="quote-box" data-role="quote-box"></div>
        <div class="milestone" data-role="milestone"><span class="leaf-emoji">🌱</span> 正在成長...</div>
        <button class="secret-btn" data-role="open-secret" title="給你的小紙條" aria-label="打開小紙條" aria-haspopup="dialog">✉️</button>
      `;
    }

    function buildFrontFaceInnerHtml(c, screenIdx) {
      const ff = normalizeFrontFields(c.frontFields);
      const stampDate = formatStampDate(c.start);
      const placeText = String(c.place || "").trim();
      const dateText = formatAutoDateLabel(c.start);

      const pinBadgeHtml = c.pinned
        ? `<span class="pin-star-badge" title="已收藏置頂">收藏</span>`
        : "";
      const catTopBadgeHtml = c.category
        ? `<span class="top-cat-badge" title="組別分類">${escapeHtml(c.category)}</span>`
        : "";

      const topBadgesCls = ff.badges ? "card-top-badges" : "card-top-badges front-slot-placeholder";
      const topBadgesHtml = `
        <div class="${topBadgesCls}">
          <button type="button" class="card-index card-index-btn" data-role="edit-card" title="編輯或刪除此卡片">No.${padNo(c.id)}</button>
          ${pinBadgeHtml}
          <span class="future-badge" data-role="future-badge">即將</span>
          ${catTopBadgeHtml}
        </div>
      `;

      const stampIconOnlyHtml = renderStampIcon(c.stampIcon);
      const stampDateHtml = ff.stamp
        ? `<span class="stamp-date">${stampDate.top}<br>${stampDate.bottom}</span>`
        : "";
      const stampCls = ff.stamp ? "stamp is-flip-stamp has-front-stamp-date" : "stamp is-flip-stamp";
      const stampHtml = `
        <div class="${stampCls}" role="button" tabindex="0" data-role="flip-to-back" title="翻轉查看卡背面詳細內容" aria-label="翻轉查看卡背面詳細內容">
          ${stampIconOnlyHtml}
          ${stampDateHtml}
        </div>
      `;

      const reorderControlsHtml = isReordering
        ? `
          <div class="card-reorder-bar">
            <button type="button" class="card-move-btn" data-role="move-prev" ${screenIdx === 0 ? "disabled" : ""}>◀ 前移</button>
            <button type="button" class="card-move-btn is-jump-btn" data-role="jump-pos" ${cards.length <= 1 ? "disabled" : ""}>☰跳至</button>
            <button type="button" class="card-move-btn" data-role="move-next" ${screenIdx === cards.length - 1 ? "disabled" : ""}>後移 ▶</button>
          </div>
        `
        : "";

      const showSubtitle = Boolean(ff.subtitle);
      const showTitle = Boolean(ff.title);
      const subtitleHtml = `<div class="handwriting-top ${showSubtitle ? "" : "front-flow-hidden"}">${c.subtitle}</div>`;
      const titleHtml = `<h1 class="${showTitle ? "" : "front-flow-hidden"}"><span class="leaf-icon"></span>${c.title}<span class="leaf-icon"></span></h1>`;
      const titleBlockHtml = `
        <div class="title-block ${(showSubtitle || showTitle) ? "" : "front-flow-hidden"}">
          ${subtitleHtml}
          ${titleHtml}
        </div>
      `;

      const showPrimary = Boolean(ff.primaryTimer);
      const showSecondary = Boolean(ff.secondaryTimer);
      const timerHtml = `
        <div class="countdown is-front-clean ${(showPrimary || showSecondary) ? "" : "front-flow-hidden"}">
          <div class="countdown-primary ${showPrimary ? "" : "front-flow-hidden"}" data-role="primary"><span class="time-group"><span class="time-seg"><span class="num">0</span><span class="unit">日</span></span></span></div>
          <div class="countdown-detail ${showSecondary ? "" : "front-flow-hidden"}" data-role="detail"></div>
        </div>
      `;

      const showPlace = Boolean(ff.place) && Boolean(placeText);
      const showDate = Boolean(ff.date);
      const pPart = `<span class="badge-place ${showPlace ? "" : "front-flow-hidden"}">${escapeHtml(placeText)}</span>`;
      const sepPart = `<span class="badge-sep ${(showPlace && showDate) ? "" : "front-flow-hidden"}" aria-hidden="true">·</span>`;
      const dPart = `<time class="${showDate ? "" : "front-flow-hidden"}" datetime="${escapeHtml(c.start)}">${escapeHtml(dateText)}</time>`;
      const dateBadgeHtml = `<div class="date-badge ${(showPlace || showDate) ? "" : "front-flow-hidden"}">${pPart}${sepPart}${dPart}</div>`;

      const quoteHtml = `<div class="quote-box ${ff.quote ? "" : "front-flow-hidden"}" data-role="quote-box"></div>`;

      const milestoneHtml = `<div class="milestone ${ff.milestone ? "" : "front-slot-placeholder"}" data-role="milestone"><span class="leaf-emoji">🌱</span> 正在成長...</div>`;
      const secretBtnHtml = `<button class="secret-btn ${ff.secretBtn ? "" : "front-slot-placeholder"}" data-role="open-secret" title="給你的小紙條" aria-label="打開小紙條" aria-haspopup="dialog">✉️</button>`;

      return `
        ${topBadgesHtml}
        ${stampHtml}
        ${reorderControlsHtml}
        <div class="front-center-stage">
          ${titleBlockHtml}
          ${dateBadgeHtml}
          ${timerHtml}
          ${quoteHtml}
        </div>
        ${milestoneHtml}
        ${secretBtnHtml}
      `;
    }

    function measureCardIntrinsicHeight(cardEl) {
      if (!cardEl) return 0;
      const faces = cardEl.classList.contains("has-front-mode")
        ? Array.from(cardEl.querySelectorAll(".card-face"))
        : [cardEl];
      let maxH = 0;
      for (const faceEl of faces) {
        if (!(faceEl instanceof HTMLElement)) continue;
        const cs = getComputedStyle(faceEl);
        const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
        const children = Array.from(faceEl.children || []);
        let minTop = Infinity;
        let maxBottom = 0;
        for (const child of children) {
          if (!(child instanceof HTMLElement)) continue;
          const childCs = getComputedStyle(child);
          if (childCs.display === "none" || childCs.position === "absolute") continue;
          const rect = child.getBoundingClientRect();
          if (rect.height <= 0) continue;
          if (rect.top < minTop) minTop = rect.top;
          if (rect.bottom > maxBottom) maxBottom = rect.bottom;
        }
        const h =
          minTop === Infinity || maxBottom <= minTop
            ? Math.ceil(padY + 120)
            : Math.ceil(maxBottom - minTop + padY);
        if (h > maxH) maxH = h;
      }
      return maxH;
    }

    function syncAllFlipCardHeights() {
      if (isSyncingFlipHeights) return;
      isSyncingFlipHeights = true;
      try {
        const allCards = Array.from(wrap.querySelectorAll(".postcard"));
        if (!allCards.length) return;

        allCards.forEach((cardEl) => {
          cardEl.style.minHeight = "";
          const inner = cardEl.querySelector(".card-flip-inner");
          if (inner) inner.style.minHeight = "";
        });

        const rows = [];
        const rowMap = new Map();
        allCards.forEach((cardEl) => {
          const topKey = Math.round(cardEl.offsetTop / 4) * 4;
          if (!rowMap.has(topKey)) {
            const group = [];
            rowMap.set(topKey, group);
            rows.push(group);
          }
          rowMap.get(topKey).push(cardEl);
        });

        rows.forEach((group) => {
          if (group.length <= 1) return;
          let rowMaxH = 0;
          group.forEach((cardEl) => {
            const h = measureCardIntrinsicHeight(cardEl);
            if (h > rowMaxH) rowMaxH = h;
          });
          if (rowMaxH <= 0) return;
          const px = `${rowMaxH}px`;
          group.forEach((cardEl) => {
            cardEl.style.minHeight = px;
            const inner = cardEl.querySelector(".card-flip-inner");
            if (inner) inner.style.minHeight = px;
          });
        });
      } finally {
        isSyncingFlipHeights = false;
      }
    }

    function ensureBackFaceHydrated(cardEl, c, stateObj) {
      if (!cardEl) return;
      if (cardEl.dataset.backHydrated !== "true") {
        const backFace = cardEl.querySelector(".card-face-back");
        if (!backFace) return;
        const screenIdx = Number(cardEl.dataset.screenIndex || 0);
        backFace.innerHTML = buildBackFaceInnerHtml(c, screenIdx);
        populateQuoteBox(backFace.querySelector('[data-role="quote-box"]'), c);
        cardEl.dataset.backHydrated = "true";
        if (stateObj) {
          stateObj.primaryEls = Array.from(cardEl.querySelectorAll('[data-role="primary"]'));
          stateObj.detailEls = Array.from(cardEl.querySelectorAll('[data-role="detail"]'));
          stateObj.milestoneEls = Array.from(cardEl.querySelectorAll('[data-role="milestone"]'));
          stateObj.lastPrimaryHtml = null;
          stateObj.lastDetailHtml = null;
          stateObj.lastDetailHidden = null;
          stateObj.lastMilestoneHtml = null;
          stateObj.lastMilestoneDisplay = null;
          updateCard(stateObj, true);
        }
        applyCardBgLayerToElement(cardEl, pageSettings, c.cardBgImageId);
        syncAllFlipCardHeights();
      }
    }

    function renderCards() {
      if (flipResizeObserver) {
        flipResizeObserver.disconnect();
        flipResizeObserver = null;
      }
      wrap.innerHTML = "";
      if (!cards.length) {
        const emptyEl = document.createElement("div");
        emptyEl.className = "cards-empty-filter-state";
        emptyEl.innerHTML = `
          <div class="cards-empty-icon">🍃</div>
          <div class="cards-empty-title">${rawCards.length ? "目前勾選的組別沒有卡片" : "尚未建立任何紀念日卡片"}</div>
          <div class="cards-empty-sub">${rawCards.length ? "可在左下角「組別」清單勾選其他組別顯示" : "點擊右下角選單「新增卡片」開始記錄"}</div>
          ${rawCards.length ? `<button type="button" class="nav-pill-btn is-active" id="btn-reset-cat-filter-empty">顯示全部組別</button>` : ""}
        `;
        wrap.appendChild(emptyEl);
        const resetEmptyBtn = emptyEl.querySelector("#btn-reset-cat-filter-empty");
        if (resetEmptyBtn) {
          resetEmptyBtn.addEventListener("click", async () => {
            await applyCategoryFilterChange(null);
          });
        }
        cardState = [];
        syncControlsUI();
        return;
      }
      cards.forEach((c, screenIdx) => {
        const isFrontMode = Boolean(c.frontCardEnabled);
        const el = document.createElement("article");
        el.className =
          "postcard" +
          (isReordering ? " is-reordering" : "") +
          (isFrontMode ? " has-front-mode" : "");
        el.id = `card-${c.id}`;
        el.dataset.cardId = c.id;
        el.dataset.screenIndex = String(screenIdx);
        el.title = isFrontMode
          ? `頁面第 ${screenIdx + 1} 張 · 點擊右上角郵戳翻轉卡片`
          : `頁面第 ${screenIdx + 1} 張 · No.${padNo(c.id)} · ${htmlBreaksToTextarea(c.title)}`;

        const cornerDecorHtml = `
          <div class="corner-mark sun tl" aria-hidden="true">${SUNBURST_SVG}</div>
          <div class="corner-mark sun br" aria-hidden="true">${SUNBURST_SVG}</div>
          <span class="corner-dot tr" aria-hidden="true"></span>
          <span class="corner-dot bl" aria-hidden="true"></span>
        `;

        if (isFrontMode) {
          el.dataset.backHydrated = "false";
          el.innerHTML = `
            <div class="card-flip-inner">
              <div class="card-face card-face-front">
                ${cornerDecorHtml}
                ${buildFrontFaceInnerHtml(c, screenIdx)}
              </div>
              <div class="card-face card-face-back">
                ${cornerDecorHtml}
              </div>
            </div>
          `;
          populateQuoteBox(el.querySelector('.card-face-front [data-role="quote-box"]'), c);
        } else {
          el.dataset.backHydrated = "true";
          el.innerHTML = `
            ${cornerDecorHtml}
            ${buildBackFaceInnerHtml(c, screenIdx)}
          `;
          populateQuoteBox(el.querySelector('[data-role="quote-box"]'), c);
        }

        wrap.appendChild(el);
      });

      cardState = cards.map((c) => ({
        data: c,
        frontCardEnabled: Boolean(c.frontCardEnabled),
        frontFields: normalizeFrontFields(c.frontFields),
        timerConfig: cloneTimerConfig(c.timerConfig),
        startStr: c.start,
        startDate: new Date(c.start).getTime(),
        milestoneMode: c.milestoneMode || GLOBAL_MILESTONE_MODE,
        el: container.querySelector(`#card-${c.id}`)
      }));

      cardState.forEach((st) => {
        if (st.frontCardEnabled && st.el) {
          ensureBackFaceHydrated(st.el, st.data, st);
        } else {
          updateCard(st, false);
        }
      });
      applyPageSettings(pageSettings);
      syncAllFlipCardHeights();

      if (typeof ResizeObserver !== "undefined") {
        flipResizeObserver = new ResizeObserver(() => {
          if (!isSyncingFlipHeights) {
            syncAllFlipCardHeights();
          }
        });
        if (wrap instanceof HTMLElement) {
          flipResizeObserver.observe(wrap);
        }
      }

      syncControlsUI();
    }

    renderCards();
    timerId = setInterval(() => {
      cardState.forEach((st) => updateCard(st, false));
      if (editorModal.classList.contains("active")) {
        refreshEditorPreviews();
      }
    }, 1000);

    const getScreenCards = () => Array.from(wrap.querySelectorAll(".postcard"));

    function flashCard(el) {
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 1200);
    }

    function indexFromTarget(subTarget) {
      const list = getScreenCards();
      const raw = subTarget !== undefined && subTarget !== null
        ? String(subTarget)
        : (shell.parseRouteHash ? shell.parseRouteHash(location.hash).subTarget : location.hash.replace("#", ""));
      const id = Number(raw);
      if (!Number.isFinite(id) || id <= 0) return null;
      const idx = list.findIndex((el) => Number(el.dataset.cardId) === id);
      return idx >= 0 ? idx : null;
    }

    function goToScreenIndex(index) {
      const list = getScreenCards();
      if (!list.length) return;
      const i = Math.max(0, Math.min(list.length - 1, index));
      currentIndex = i;
      const id = list[i].dataset.cardId;
      const nextHash = shell.buildRouteHash ? shell.buildRouteHash("anniv", id) : `#anniv/${id}`;
      history.replaceState(null, "", nextHash);
      programmaticScroll = true;
      list[i].scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => { programmaticScroll = false; }, 800);
      flashCard(list[i]);
      syncControlsUI();
    }

    prevCardBtn.addEventListener("click", () => goToScreenIndex(currentIndex - 1));
    nextCardBtn.addEventListener("click", () => goToScreenIndex(currentIndex + 1));

    pickerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      pickerOpen = !pickerOpen;
      if (pickerOpen) catFilterOpen = false;
      syncControlsUI();
    });

    if (catFilterBtn) {
      catFilterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        catFilterOpen = !catFilterOpen;
        if (catFilterOpen) pickerOpen = false;
        syncControlsUI();
      });
    }

    sortOldBtn.addEventListener("click", async () => {
      const ok = await confirmDiscardUnsavedOrder("切換為「最初」排序");
      if (!ok) return;
      isReordering = false;
      hasUnsavedOrderChanges = false;
      pickerOpen = false;
      catFilterOpen = false;
      sortMode = "time-asc";
      await shell.db.put("kv", { key: SORT_MODE_KEY, value: sortMode });
      cards = getFilteredSortedCards(rawCards, sortMode, false);
      renderCards();
      goToScreenIndex(0);
    });

    sortNewBtn.addEventListener("click", async () => {
      const ok = await confirmDiscardUnsavedOrder("切換為「最近」排序");
      if (!ok) return;
      isReordering = false;
      hasUnsavedOrderChanges = false;
      pickerOpen = false;
      catFilterOpen = false;
      sortMode = "time-desc";
      await shell.db.put("kv", { key: SORT_MODE_KEY, value: sortMode });
      cards = getFilteredSortedCards(rawCards, sortMode, false);
      renderCards();
      goToScreenIndex(0);
    });

    reorderToggleBtn.addEventListener("click", async () => {
      pickerOpen = false;
      catFilterOpen = false;
      if (!isReordering) {
        setNavOpen(true);
        const fullOrdered = sortCardsList(rawCards, sortMode, false).map((c, idx) => ({ ...c, order: idx + 1 }));
        rawCards = fullOrdered;
        cards = getFilteredSortedCards(rawCards, sortMode, true);
        hasUnsavedOrderChanges = false;
        isReordering = true;
        renderCards();
      } else {
        // Merge reordered visible subset back into full rawCards order preserving relative slots
        const visibleIds = new Set(cards.map((c) => Number(c.id)));
        const fullSorted = sortCardsList(rawCards, sortMode, true);
        let visCursor = 0;
        const mergedFull = fullSorted.map((item) => {
          if (visibleIds.has(Number(item.id))) {
            return cards[visCursor++];
          }
          return item;
        });
        rawCards = mergedFull.map((c, idx) => ({ ...c, order: idx + 1 }));
        sortMode = "custom";
        isReordering = false;
        hasUnsavedOrderChanges = false;
        await shell.db.bulkPut("anniversaries", rawCards);
        await shell.db.put("kv", { key: SORT_MODE_KEY, value: sortMode });
        cards = getFilteredSortedCards(rawCards, sortMode, false);
        renderCards();
        setNavOpen(false);
        goToScreenIndex(0);
      }
    });

    const initIdx = indexFromTarget(mountOptions.initialTarget);
    if (initIdx !== null) {
      currentIndex = initIdx;
      const list = getScreenCards();
      if (list[initIdx]) {
        list[initIdx].scrollIntoView({ behavior: "smooth", block: "start" });
        flashCard(list[initIdx]);
      }
    }
    syncControlsUI();

    activeRouteHandler = (subTarget) => {
      const idx = indexFromTarget(subTarget);
      if (idx !== null) goToScreenIndex(idx);
    };
    cleanupFns.push(() => { activeRouteHandler = null; });

    let scrollTimer = null;
    const onScroll = () => {
      if (programmaticScroll) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const list = getScreenCards();
        let best = 0, bestDist = Infinity;
        list.forEach((el, i) => {
          const d = Math.abs(el.getBoundingClientRect().top - 100);
          if (d < bestDist) { bestDist = d; best = i; }
        });
        currentIndex = best;
        syncControlsUI();
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanupFns.push(() => window.removeEventListener("scroll", onScroll));

    const navDock = container.querySelector("#fab-nav-dock");
    const toggleNavBtn = container.querySelector("#toggle-nav-dock");
    const actionDock = container.querySelector("#fab-action-dock");
    const toggleActionBtn = container.querySelector("#toggle-action-dock");

    function setNavOpen(open) {
      navDock.classList.toggle("open", open);
      toggleNavBtn.classList.toggle("is-open", open);
      toggleNavBtn.setAttribute("aria-expanded", String(open));
      if (!open) {
        pickerOpen = false;
        catFilterOpen = false;
        syncControlsUI();
      } else {
        setActionOpen(false);
        syncControlsUI();
      }
    }

    function setActionOpen(open) {
      actionDock.classList.toggle("open", open);
      toggleActionBtn.setAttribute("aria-expanded", String(open));
      if (open) setNavOpen(false);
    }

    toggleNavBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setNavOpen(!navDock.classList.contains("open"));
    });

    toggleActionBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setActionOpen(!actionDock.classList.contains("open"));
    });

    const onDocClick = (e) => {
      const pickerWrap = container.querySelector("#card-picker-wrap");
      const catWrap = container.querySelector("#cat-filter-wrap");
      if (pickerOpen && pickerWrap && !pickerWrap.contains(e.target)) {
        pickerOpen = false;
        syncControlsUI();
      }
      if (catFilterOpen && catWrap && !catWrap.contains(e.target)) {
        catFilterOpen = false;
        syncControlsUI();
      }
      if (!navDock.contains(e.target) && !isReordering) setNavOpen(false);
      if (!actionDock.contains(e.target)) setActionOpen(false);
    };
    document.addEventListener("click", onDocClick);
    cleanupFns.push(() => document.removeEventListener("click", onDocClick));

    /* ===== 分頁設置彈窗邏輯 ===== */
    const pageSettingsModal = container.querySelector("#page-settings-modal");
    const pageSettingsScrollShell = pageSettingsModal.querySelector(".editor-scroll-shell");
    const pageSettingsForm = container.querySelector("#page-settings-form");
    const annivVersionTagEl = container.querySelector("#anniv-version-tag");
    if (annivVersionTagEl) {
      annivVersionTagEl.textContent = `紀念分頁 v${ANNIV_VERSION}`;
    }
    const openPageSettingsBtn = container.querySelector("#btn-open-page-settings");
    const cancelPageSettingsBtn = container.querySelector("#cancel-page-settings");

    const tabBtns = Array.from(container.querySelectorAll(".settings-tab-btn"));
    const tabPanels = Array.from(container.querySelectorAll(".is-tab-panel"));

    const pageBgPreviewEl = container.querySelector("#page-bg-preview");
    const pageBgPreviewImgEl = container.querySelector("#page-bg-preview-img");
    const pageBgPreviewFadeEl = container.querySelector("#page-bg-preview-fade");
    const pageBgPlaceholderEl = container.querySelector("#page-bg-placeholder");
    const pageBgFileInput = container.querySelector("#page-bg-file-input");
    const pageBgStatsEl = container.querySelector("#page-bg-stats");
    const pageBgToggleUrlBtn = container.querySelector("#page-bg-toggle-url-btn");
    const pageBgResetDefaultBtn = container.querySelector("#page-bg-reset-default-btn");
    const pageBgUrlDrawer = container.querySelector("#page-bg-url-drawer");
    const pageBgUrlInput = container.querySelector("#page-bg-url-input");
    const pageBgUrlStatusEl = container.querySelector("#page-bg-url-status");
    const pageBgUrlAddBtn = container.querySelector("#page-bg-url-add");
    const pageBgUrlCancelBtn = container.querySelector("#page-bg-url-cancel");
    const pageBgChoiceListEl = container.querySelector("#page-bg-choice-list");
    const pageBgSelectedBarEl = container.querySelector("#page-bg-selected-bar");
    const pageBgOpacityRange = container.querySelector("#page-bg-opacity-range");
    const pageBgOpacityValEl = container.querySelector("#page-bg-opacity-val");
    const pageBgFadeRange = container.querySelector("#page-bg-fade-range");
    const pageBgFadeValEl = container.querySelector("#page-bg-fade-val");

    const cardBgPreviewEl = container.querySelector("#card-bg-preview");
    const cardBgPreviewImgEl = container.querySelector("#card-bg-preview-img");
    const cardBgPreviewFadeEl = container.querySelector("#card-bg-preview-fade");
    const cardBgPlaceholderEl = container.querySelector("#card-bg-placeholder");
    const cardBgFileInput = container.querySelector("#card-bg-file-input");
    const cardBgStatsEl = container.querySelector("#card-bg-stats");
    const cardBgToggleUrlBtn = container.querySelector("#card-bg-toggle-url-btn");
    const cardBgResetDefaultBtn = container.querySelector("#card-bg-reset-default-btn");
    const cardBgUrlDrawer = container.querySelector("#card-bg-url-drawer");
    const cardBgUrlInput = container.querySelector("#card-bg-url-input");
    const cardBgUrlStatusEl = container.querySelector("#card-bg-url-status");
    const cardBgUrlAddBtn = container.querySelector("#card-bg-url-add");
    const cardBgUrlCancelBtn = container.querySelector("#card-bg-url-cancel");
    const cardBgChoiceListEl = container.querySelector("#card-bg-choice-list");
    const cardBgSelectedBarEl = container.querySelector("#card-bg-selected-bar");
    const cardBgActiveNameEl = container.querySelector("#card-bg-active-name");
    const cardBgItemFadeRange = container.querySelector("#card-bg-item-fade-range");
    const cardBgItemFadeValEl = container.querySelector("#card-bg-item-fade-val");
    const cardBgItemOpacityRange = container.querySelector("#card-bg-item-opacity-range");
    const cardBgItemOpacityValEl = container.querySelector("#card-bg-item-opacity-val");

    const cardFramePreviewEl = container.querySelector("#card-frame-preview");
    const cardFramePreviewBoxEl = container.querySelector("#card-frame-preview-box");
    const cardBgOpacityRange = container.querySelector("#card-bg-opacity-range");
    const cardBgOpacityValEl = container.querySelector("#card-bg-opacity-val");
    const cardFrameOpacityRange = container.querySelector("#card-frame-opacity-range");
    const cardFrameOpacityValEl = container.querySelector("#card-frame-opacity-val");

    const settingsFrontDefaultToggle = container.querySelector("#settings-front-default-toggle");
    const settingsFrontFieldsGrid = container.querySelector("#settings-front-fields-grid");
    const settingsFrontResetBtn = container.querySelector("#settings-front-reset-btn");
    const settingsFrontApplyAllBtn = container.querySelector("#settings-front-apply-all-btn");

    const categoryNewInput = container.querySelector("#category-new-input");
    const categoryAddBtn = container.querySelector("#category-add-btn");
    const categorySortToggleBtn = container.querySelector("#category-sort-toggle-btn");
    const categoryResetDefaultBtn = container.querySelector("#category-reset-default-btn");
    const categoryManagerListEl = container.querySelector("#category-manager-list");
    const categoryDefaultDrawerEl = container.querySelector("#category-default-drawer");

    let activeSettingsTab = "page-bg";
    let editingCategoryDefaultName = null;
    let renamingCategoryName = null;
    let isSortingCategories = false;
    let draggingCatIndex = null;
    let categoryRenameMap = new Map();

    const CAT_ICON_GRIP_SVG = `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="4" r="1.2"/><circle cx="10.5" cy="4" r="1.2"/><circle cx="5.5" cy="8" r="1.2"/><circle cx="10.5" cy="8" r="1.2"/><circle cx="5.5" cy="12" r="1.2"/><circle cx="10.5" cy="12" r="1.2"/></svg>`;
    const CAT_ICON_UP_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg>`;
    const CAT_ICON_DOWN_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>`;
    const CAT_ICON_TOP_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 3.5h9M4.5 11.5L8 8l3.5 3.5"/></svg>`;

    const CAT_ICON_PENCIL_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.5 2.5a1.8 1.8 0 0 1 2.5 2.5L5.5 13.5 2 14.5l1-3.5 8.5-8.5z"/></svg>`;
    const CAT_ICON_CHECK_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.5 3.5L13 4.5"/></svg>`;
    const CAT_ICON_SLIDERS_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5h11M2.5 11h11"/><circle cx="6" cy="5" r="1.6" fill="#fffdf8"/><circle cx="10" cy="11" r="1.6" fill="#fffdf8"/></svg>`;
    const CAT_ICON_TRASH_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/></svg>`;

    function resolveRenamedCategoryName(catName) {
      let cur = String(catName || "");
      const visited = new Set();
      while (categoryRenameMap.has(cur) && !visited.has(cur)) {
        visited.add(cur);
        cur = categoryRenameMap.get(cur);
      }
      return cur;
    }

    function getDraftCategoryCardCount(catName) {
      let total = 0;
      rawCards.forEach((c) => {
        if (resolveRenamedCategoryName(c.category || "") === catName) {
          total += 1;
        }
      });
      return total;
    }

    function renderSettingsFrontDefaultUI() {
      const enabled = Boolean(draftPageSettings.defaultFrontCardEnabled);
      const ff = normalizeFrontFields(draftPageSettings.defaultFrontFields);
      draftPageSettings.defaultFrontFields = ff;

      if (settingsFrontDefaultToggle) {
        settingsFrontDefaultToggle.classList.toggle("is-active", enabled);
        settingsFrontDefaultToggle.setAttribute("aria-pressed", String(enabled));
        settingsFrontDefaultToggle.textContent = enabled ? "🃏 預設開啟" : "🃏 預設關閉";
      }
      if (settingsFrontFieldsGrid) {
        settingsFrontFieldsGrid.querySelectorAll("[data-settings-front-field]").forEach((btn) => {
          const key = btn.dataset.settingsFrontField;
          btn.classList.toggle("is-selected", Boolean(ff[key]));
        });
      }
    }

    if (settingsFrontDefaultToggle) {
      settingsFrontDefaultToggle.addEventListener("click", () => {
        draftPageSettings.defaultFrontCardEnabled = !draftPageSettings.defaultFrontCardEnabled;
        renderSettingsFrontDefaultUI();
      });
    }

    if (settingsFrontFieldsGrid) {
      settingsFrontFieldsGrid.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-settings-front-field]");
        if (!pill) return;
        const key = pill.dataset.settingsFrontField;
        const ff = normalizeFrontFields(draftPageSettings.defaultFrontFields);
        ff[key] = !ff[key];
        draftPageSettings.defaultFrontFields = ff;
        renderSettingsFrontDefaultUI();
      });
    }

    if (settingsFrontResetBtn) {
      settingsFrontResetBtn.addEventListener("click", () => {
        draftPageSettings.defaultFrontFields = getDefaultFrontFields();
        renderSettingsFrontDefaultUI();
      });
    }

    if (settingsFrontApplyAllBtn) {
      settingsFrontApplyAllBtn.addEventListener("click", async () => {
        const enabled = Boolean(draftPageSettings.defaultFrontCardEnabled);
        const ff = normalizeFrontFields(draftPageSettings.defaultFrontFields);
        const selectedLabels = FRONT_FIELD_DEFS.filter((d) => ff[d.key]).map((d) => d.label).join("、") || "無";
        const ok = await askConfirm(
          `確定將「卡面模式：${enabled ? "開啟" : "關閉"}（顯示：${selectedLabels}）」一鍵套用到目前全部 ${rawCards.length} 張卡片嗎？`,
          { title: "🃏 一鍵套用卡面設定", okText: "立即套用" }
        );
        if (!ok) return;

        rawCards = rawCards.map((c) => ({
          ...c,
          frontCardEnabled: enabled,
          frontFields: { ...ff }
        }));
        await shell.db.bulkPut("anniversaries", rawCards);

        pageSettings.defaultFrontCardEnabled = enabled;
        pageSettings.defaultFrontFields = { ...ff };
        await shell.db.put("kv", { key: PAGE_SETTINGS_KEY, value: pageSettings });

        cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
        renderCards();
      });
    }

    function getActiveCategories() {
      return sanitizeCategoriesList(pageSettings?.categories);
    }

    function syncCardCategorySelectOptions(selectedValue = "") {
      const catSelect = container.querySelector("#edit-card-category");
      if (!catSelect) return;
      const cats = getActiveCategories();
      catSelect.innerHTML = cats
        .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
        .join("");
      if (selectedValue && cats.includes(selectedValue)) {
        catSelect.value = selectedValue;
      } else {
        catSelect.value = cats[0] || "日常";
      }
    }

    function getDraftCategoryDefault(catName) {
      if (!draftPageSettings.categoryDefaults || typeof draftPageSettings.categoryDefaults !== "object") {
        draftPageSettings.categoryDefaults = {};
      }
      const cur = draftPageSettings.categoryDefaults[catName];
      return {
        cardBgImageId: cur && typeof cur.cardBgImageId === "string" ? cur.cardBgImageId : "",
        frontCardEnabled: cur && typeof cur.frontCardEnabled === "boolean" ? cur.frontCardEnabled : null
      };
    }

    function setDraftCategoryDefault(catName, patch) {
      const cur = getDraftCategoryDefault(catName);
      const next = { ...cur, ...patch };
      if (!next.cardBgImageId && next.frontCardEnabled === null) {
        delete draftPageSettings.categoryDefaults[catName];
      } else {
        draftPageSettings.categoryDefaults[catName] = next;
      }
    }

    function renderCategoryDefaultDrawer() {
      if (!categoryDefaultDrawerEl) return;
      const cats = sanitizeCategoriesList(draftPageSettings.categories);
      if (!editingCategoryDefaultName || !cats.includes(editingCategoryDefaultName)) {
        categoryDefaultDrawerEl.style.display = "none";
        categoryDefaultDrawerEl.innerHTML = "";
        return;
      }

      const catName = editingCategoryDefaultName;
      const catDef = getDraftCategoryDefault(catName);
      const cardItems = Array.isArray(draftPageSettings.cardBgImages) ? draftPageSettings.cardBgImages : [];
      const catCardsCount = getDraftCategoryCardCount(catName);

      categoryDefaultDrawerEl.style.display = "flex";
      categoryDefaultDrawerEl.innerHTML = "";

      // 頂部標題列：組別名稱 + 初始化此組預設 + 收合
      const headDiv = document.createElement("div");
      headDiv.className = "cat-def-head";

      const titleSpan = document.createElement("span");
      titleSpan.className = "cat-def-title";
      titleSpan.textContent = `⚙️ 「${catName}」組別預設設定`;

      const headActions = document.createElement("div");
      headActions.className = "cat-def-head-actions";

      const resetCatDefBtn = document.createElement("button");
      resetCatDefBtn.type = "button";
      resetCatDefBtn.className = "gallery-mini-btn";
      resetCatDefBtn.textContent = "重設此組";
      resetCatDefBtn.title = "清除此組別的自訂預設，恢復跟隨全域預設";
      resetCatDefBtn.addEventListener("click", async () => {
        const ok = await askConfirm(
          `確定要清除「${catName}」組別的自訂預設嗎？\n清除後，此組別新增或切換組別時將恢復跟隨全域預設（原紙質底色＋全域翻卡預設）。`,
          { title: "🔄 重設組別預設", okText: "確認重設" }
        );
        if (!ok) return;
        delete draftPageSettings.categoryDefaults[catName];
        renderCategoryManagerList();
      });

      const closeDrawerBtn = document.createElement("button");
      closeDrawerBtn.type = "button";
      closeDrawerBtn.className = "gallery-mini-btn";
      closeDrawerBtn.textContent = "收合";
      closeDrawerBtn.addEventListener("click", () => {
        editingCategoryDefaultName = null;
        renderCategoryManagerList();
      });

      headActions.appendChild(resetCatDefBtn);
      headActions.appendChild(closeDrawerBtn);
      headDiv.appendChild(titleSpan);
      headDiv.appendChild(headActions);
      categoryDefaultDrawerEl.appendChild(headDiv);

      // 1. 預設翻卡功能切換（跟隨全域 / 預設開啟 / 預設關閉）
      const flipRow = document.createElement("div");
      flipRow.className = "cat-def-row";

      const flipLabel = document.createElement("span");
      flipLabel.className = "cat-def-label";
      flipLabel.textContent = "🃏 預設翻卡功能";

      const flipToggleGroup = document.createElement("div");
      flipToggleGroup.className = "cat-def-pill-group";

      const flipStates = [
        { val: null, label: "跟隨全域" },
        { val: true, label: "🎴 預設開啟" },
        { val: false, label: "🃏 預設關閉" }
      ];
      flipStates.forEach((st) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "front-field-pill" + (catDef.frontCardEnabled === st.val ? " is-selected" : "");
        btn.textContent = st.label;
        btn.addEventListener("click", () => {
          setDraftCategoryDefault(catName, { frontCardEnabled: st.val });
          renderCategoryManagerList();
        });
        flipToggleGroup.appendChild(btn);
      });

      flipRow.appendChild(flipLabel);
      flipRow.appendChild(flipToggleGroup);
      categoryDefaultDrawerEl.appendChild(flipRow);

      // 2. 預設圖卡選擇（原紙質 + 卡片圖庫縮圖）
      const bgLabel = document.createElement("div");
      bgLabel.className = "cat-def-label";
      bgLabel.textContent = "🖼️ 組別預設圖卡（新增或切換至該組別時自動套用）";
      categoryDefaultDrawerEl.appendChild(bgLabel);

      const stripDiv = document.createElement("div");
      stripDiv.className = "cat-def-thumb-strip";

      const noneBtn = document.createElement("button");
      noneBtn.type = "button";
      noneBtn.dataset.bgId = "";
      const isNoneSel = !catDef.cardBgImageId;
      noneBtn.className = "editor-bg-thumb-card" + (isNoneSel ? " is-selected" : "");
      noneBtn.innerHTML = `
        <div class="editor-bg-thumb-visual">原紙</div>
        <span class="editor-bg-thumb-label">${isNoneSel ? "✓ 原紙質" : "原紙質"}</span>
      `;
      noneBtn.addEventListener("click", () => {
        setDraftCategoryDefault(catName, { cardBgImageId: "" });
        renderCategoryManagerList();
      });
      stripDiv.appendChild(noneBtn);

      cardItems.forEach((item, idx) => {
        const isBroken = imageHealthMap.get(item.url) === "broken";
        const isSel = catDef.cardBgImageId === item.id && !isBroken;
        const labelText = item.name || inferUrlName(item.url, idx);

        const cardBtn = document.createElement("button");
        cardBtn.type = "button";
        cardBtn.dataset.bgId = item.id;
        cardBtn.className =
          "editor-bg-thumb-card" +
          (isSel ? " is-selected" : "") +
          (isBroken ? " is-broken" : "");

        const visualDiv = document.createElement("div");
        visualDiv.className = "editor-bg-thumb-visual";
        if (isBroken) {
          visualDiv.textContent = "失效";
        } else {
          const img = document.createElement("img");
          img.src = item.url;
          img.alt = labelText;
          img.loading = "lazy";
          visualDiv.appendChild(img);
        }

        const labelSpan = document.createElement("span");
        labelSpan.className = "editor-bg-thumb-label";
        labelSpan.textContent = isSel ? `✓ ${labelText}` : labelText;

        cardBtn.addEventListener("click", () => {
          if (isBroken) return;
          setDraftCategoryDefault(catName, { cardBgImageId: item.id });
          renderCategoryManagerList();
        });

        cardBtn.appendChild(visualDiv);
        cardBtn.appendChild(labelSpan);
        stripDiv.appendChild(cardBtn);
      });

      categoryDefaultDrawerEl.appendChild(stripDiv);

      // 3. 提醒說明與「立即套用至該組現有卡片」按鈕
      const footDiv = document.createElement("div");
      footDiv.className = "cat-def-foot";

      const hintSpan = document.createElement("span");
      hintSpan.className = "cat-def-hint";
      hintSpan.textContent = "點擊「儲存設定」保存；可一鍵套用至該組卡片。";

      const applyExistingBtn = document.createElement("button");
      applyExistingBtn.type = "button";
      applyExistingBtn.className = "gallery-mini-btn is-primary";
      applyExistingBtn.textContent = `全組卡片套用 (${catCardsCount})`;
      applyExistingBtn.disabled = catCardsCount === 0;
      applyExistingBtn.addEventListener("click", async () => {
        if (catCardsCount === 0) return;
        const curDef = getDraftCategoryDefault(catName);
        const cardBgMap = buildBgMap(cardItems);
        const matchedBgItem = curDef.cardBgImageId ? cardBgMap.get(curDef.cardBgImageId) : null;
        const bgDesc = matchedBgItem
          ? (matchedBgItem.name || "指定卡片圖")
          : "原紙質（無圖）";
        const flipDesc = curDef.frontCardEnabled === null
          ? `跟隨全域（${draftPageSettings.defaultFrontCardEnabled ? "開啟" : "關閉"}）`
          : (curDef.frontCardEnabled ? "開啟翻卡" : "關閉翻卡");

        const ok = await askConfirm(
          `確定將「${catName}」組別的預設設定（圖卡：${bgDesc}、翻卡：${flipDesc}）立即套用到目前該組別全部 ${catCardsCount} 張卡片嗎？`,
          { title: "🏷️ 套用組別預設", okText: "立即套用" }
        );
        if (!ok) return;

        const targetFlip = curDef.frontCardEnabled === null
          ? Boolean(draftPageSettings.defaultFrontCardEnabled)
          : Boolean(curDef.frontCardEnabled);

        const updatedList = [];
        rawCards = rawCards.map((c) => {
          if (resolveRenamedCategoryName(c.category || "") !== catName) return c;
          const updated = {
            ...c,
            category: catName,
            cardBgImageId: curDef.cardBgImageId || "",
            frontCardEnabled: targetFlip
          };
          updatedList.push(updated);
          return updated;
        });

        if (updatedList.length) {
          await shell.db.bulkPut("anniversaries", updatedList);
          cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
          renderCards();
        }
      });

      footDiv.appendChild(hintSpan);
      footDiv.appendChild(applyExistingBtn);
      categoryDefaultDrawerEl.appendChild(footDiv);
    }

    function commitCategoryRename(oldName, rawNewName) {
      const nextName = String(rawNewName || "").trim().slice(0, 20);
      if (!nextName || nextName === oldName) {
        renamingCategoryName = null;
        renderCategoryManagerList();
        return true;
      }
      const cats = sanitizeCategoriesList(draftPageSettings.categories);
      if (cats.includes(nextName)) {
        window.alert(`組別「${nextName}」已存在，請使用其他名稱。`);
        return false;
      }
      draftPageSettings.categories = cats.map((c) => (c === oldName ? nextName : c));
      if (draftPageSettings.categoryDefaults && Object.prototype.hasOwnProperty.call(draftPageSettings.categoryDefaults, oldName)) {
        draftPageSettings.categoryDefaults[nextName] = draftPageSettings.categoryDefaults[oldName];
        delete draftPageSettings.categoryDefaults[oldName];
      }
      if (editingCategoryDefaultName === oldName) {
        editingCategoryDefaultName = nextName;
      }
      categoryRenameMap.set(oldName, nextName);
      renamingCategoryName = null;
      renderCategoryManagerList();
      return true;
    }

    function moveDraftCategoryOrder(fromIdx, toIdx) {
      const cats = sanitizeCategoriesList(draftPageSettings.categories);
      if (fromIdx < 0 || fromIdx >= cats.length || toIdx < 0 || toIdx >= cats.length || fromIdx === toIdx) return;
      const [moved] = cats.splice(fromIdx, 1);
      cats.splice(toIdx, 0, moved);
      draftPageSettings.categories = cats;
      renderCategoryManagerList();
    }

    if (categorySortToggleBtn) {
      categorySortToggleBtn.addEventListener("click", () => {
        isSortingCategories = !isSortingCategories;
        if (isSortingCategories) {
          renamingCategoryName = null;
          editingCategoryDefaultName = null;
        }
        renderCategoryManagerList();
      });
    }

    function renderCategoryManagerList() {
      if (!categoryManagerListEl) return;
      const cats = sanitizeCategoriesList(draftPageSettings.categories);
      draftPageSettings.categories = cats;

      if (categorySortToggleBtn) {
        categorySortToggleBtn.classList.toggle("is-active", isSortingCategories);
        categorySortToggleBtn.textContent = isSortingCategories ? "✓ 完成排序" : "↕ 排序";
        categorySortToggleBtn.disabled = cats.length <= 1;
      }

      categoryManagerListEl.classList.toggle("is-sorting-mode", isSortingCategories);

      const countMap = new Map();
      rawCards.forEach((c) => {
        const key = resolveRenamedCategoryName(c.category || "");
        countMap.set(key, (countMap.get(key) || 0) + 1);
      });

      categoryManagerListEl.innerHTML = "";
      cats.forEach((catName, idx) => {
        const catDef = getDraftCategoryDefault(catName);
        const hasCustomDefault = Boolean(catDef.cardBgImageId) || catDef.frontCardEnabled !== null;
        const isEditingThis = !isSortingCategories && editingCategoryDefaultName === catName;
        const isRenamingThis = !isSortingCategories && renamingCategoryName === catName;

        const item = document.createElement("div");
        item.className =
          "category-manager-item" +
          (isEditingThis ? " is-editing" : "") +
          (isSortingCategories ? " is-sortable" : "");

        if (isSortingCategories) {
          item.draggable = true;
          item.addEventListener("dragstart", (e) => {
            draggingCatIndex = idx;
            item.classList.add("is-dragging");
            if (e.dataTransfer) {
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", String(idx));
            }
          });
          item.addEventListener("dragend", () => {
            draggingCatIndex = null;
            item.classList.remove("is-dragging");
            categoryManagerListEl.querySelectorAll(".category-manager-item").forEach((el) => {
              el.classList.remove("is-drag-over");
            });
          });
          item.addEventListener("dragover", (e) => {
            e.preventDefault();
            if (draggingCatIndex === null || draggingCatIndex === idx) return;
            item.classList.add("is-drag-over");
          });
          item.addEventListener("dragleave", () => {
            item.classList.remove("is-drag-over");
          });
          item.addEventListener("drop", (e) => {
            e.preventDefault();
            item.classList.remove("is-drag-over");
            const fromIdx = draggingCatIndex !== null
              ? draggingCatIndex
              : Number(e.dataTransfer?.getData("text/plain"));
            draggingCatIndex = null;
            if (Number.isFinite(fromIdx) && fromIdx !== idx) {
              moveDraftCategoryOrder(fromIdx, idx);
            }
          });
        }

        const leftDiv = document.createElement("div");
        leftDiv.className = "category-manager-left";

        if (isSortingCategories) {
          const gripSpan = document.createElement("span");
          gripSpan.className = "category-drag-grip";
          gripSpan.innerHTML = CAT_ICON_GRIP_SVG;
          gripSpan.title = "拖曳調整順序";
          leftDiv.appendChild(gripSpan);

          const orderNumSpan = document.createElement("span");
          orderNumSpan.className = "category-order-index";
          orderNumSpan.textContent = `${idx + 1}.`;
          leftDiv.appendChild(orderNumSpan);
        }

        let renameInputEl = null;
        if (isRenamingThis) {
          renameInputEl = document.createElement("input");
          renameInputEl.type = "text";
          renameInputEl.className = "category-rename-input";
          renameInputEl.value = catName;
          renameInputEl.maxLength = 20;
          renameInputEl.setAttribute("aria-label", `重新命名組別「${catName}」`);
          renameInputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitCategoryRename(catName, renameInputEl.value);
            } else if (e.key === "Escape") {
              e.preventDefault();
              renamingCategoryName = null;
              renderCategoryManagerList();
            }
          });
          leftDiv.appendChild(renameInputEl);
        } else {
          const nameSpan = document.createElement("span");
          nameSpan.className = "category-manager-name";
          nameSpan.textContent = catName;
          leftDiv.appendChild(nameSpan);
        }

        if (hasCustomDefault && !isSortingCategories) {
          const badge = document.createElement("span");
          badge.className = "category-default-badge";
          const parts = [];
          if (catDef.frontCardEnabled === true) parts.push("翻卡開");
          if (catDef.frontCardEnabled === false) parts.push("翻卡關");
          if (catDef.cardBgImageId) {
            const cardBgItem = (draftPageSettings.cardBgImages || []).find((x) => x.id === catDef.cardBgImageId);
            const cardBgName = cardBgItem ? (cardBgItem.name || "圖卡") : "圖卡";
            parts.push(cardBgName);
          }
          badge.textContent = parts.join("・");
          leftDiv.appendChild(badge);
        }

        const metaDiv = document.createElement("div");
        metaDiv.className = "category-manager-meta";

        const cntSpan = document.createElement("span");
        cntSpan.className = "category-manager-count";
        cntSpan.textContent = `${countMap.get(catName) || 0} 張`;
        metaDiv.appendChild(cntSpan);

        if (isSortingCategories) {
          const topBtn = document.createElement("button");
          topBtn.type = "button";
          topBtn.className = "category-manager-icon-btn category-manager-sort-btn";
          topBtn.innerHTML = CAT_ICON_TOP_SVG;
          topBtn.disabled = idx === 0;
          topBtn.title = idx === 0 ? "已在最頂端" : `將「${catName}」置頂`;
          topBtn.setAttribute("aria-label", topBtn.title);
          topBtn.addEventListener("click", () => moveDraftCategoryOrder(idx, 0));

          const upBtn = document.createElement("button");
          upBtn.type = "button";
          upBtn.className = "category-manager-icon-btn category-manager-sort-btn";
          upBtn.innerHTML = CAT_ICON_UP_SVG;
          upBtn.disabled = idx === 0;
          upBtn.title = idx === 0 ? "已在最頂端" : `將「${catName}」上移一位`;
          upBtn.setAttribute("aria-label", upBtn.title);
          upBtn.addEventListener("click", () => moveDraftCategoryOrder(idx, idx - 1));

          const downBtn = document.createElement("button");
          downBtn.type = "button";
          downBtn.className = "category-manager-icon-btn category-manager-sort-btn";
          downBtn.innerHTML = CAT_ICON_DOWN_SVG;
          downBtn.disabled = idx === cats.length - 1;
          downBtn.title = idx === cats.length - 1 ? "已在最底端" : `將「${catName}」下移一位`;
          downBtn.setAttribute("aria-label", downBtn.title);
          downBtn.addEventListener("click", () => moveDraftCategoryOrder(idx, idx + 1));

          metaDiv.appendChild(topBtn);
          metaDiv.appendChild(upBtn);
          metaDiv.appendChild(downBtn);
        } else {
          const renameBtn = document.createElement("button");
          renameBtn.type = "button";
          renameBtn.className = "category-manager-icon-btn category-manager-rename-btn" + (isRenamingThis ? " is-confirm" : "");
          renameBtn.innerHTML = isRenamingThis ? CAT_ICON_CHECK_SVG : CAT_ICON_PENCIL_SVG;
          renameBtn.title = isRenamingThis ? "確認組別名稱" : `重新命名「${catName}」組別`;
          renameBtn.setAttribute("aria-label", renameBtn.title);
          renameBtn.addEventListener("click", () => {
            if (isRenamingThis) {
              commitCategoryRename(catName, renameInputEl ? renameInputEl.value : catName);
            } else {
              renamingCategoryName = catName;
              renderCategoryManagerList();
            }
          });

          const presetBtn = document.createElement("button");
          presetBtn.type = "button";
          presetBtn.className = "category-manager-icon-btn category-manager-preset-btn" + (isEditingThis ? " is-active" : hasCustomDefault ? " has-preset" : "");
          presetBtn.innerHTML = CAT_ICON_SLIDERS_SVG;
          presetBtn.title = isEditingThis
            ? `收合「${catName}」組別預設設定`
            : `設定「${catName}」組別的預設圖卡與預設翻卡功能`;
          presetBtn.setAttribute("aria-label", presetBtn.title);
          presetBtn.addEventListener("click", () => {
            editingCategoryDefaultName = isEditingThis ? null : catName;
            renderCategoryManagerList();
          });

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "category-manager-icon-btn category-manager-del-btn";
          delBtn.innerHTML = CAT_ICON_TRASH_SVG;
          delBtn.disabled = cats.length <= 1;
          delBtn.title = cats.length <= 1 ? "至少需保留一個組別" : `刪除「${catName}」組別`;
          delBtn.setAttribute("aria-label", delBtn.title);
          delBtn.addEventListener("click", async () => {
            if (draftPageSettings.categories.length <= 1) return;
            const affectedCount = countMap.get(catName) || 0;
            const fallbackName = draftPageSettings.categories.find((_, i) => i !== idx) || "日常";
            const confirmMsg = affectedCount > 0
              ? `確定要移除「${catName}」組別嗎？\n儲存設定後，原本屬於此組別的 ${affectedCount} 張卡片將自動改歸為「${fallbackName}」。`
              : `確定要移除「${catName}」組別嗎？`;
            const ok = await askConfirm(confirmMsg, { title: "🏷️ 刪除組別", okText: "確認移除", danger: true });
            if (!ok) return;
            draftPageSettings.categories = draftPageSettings.categories.filter((_, i) => i !== idx);
            if (draftPageSettings.categoryDefaults) {
              delete draftPageSettings.categoryDefaults[catName];
            }
            if (editingCategoryDefaultName === catName) {
              editingCategoryDefaultName = null;
            }
            if (renamingCategoryName === catName) {
              renamingCategoryName = null;
            }
            renderCategoryManagerList();
          });

          metaDiv.appendChild(renameBtn);
          metaDiv.appendChild(presetBtn);
          metaDiv.appendChild(delBtn);
        }

        item.appendChild(leftDiv);
        item.appendChild(metaDiv);
        categoryManagerListEl.appendChild(item);

        if (isRenamingThis && renameInputEl) {
          requestAnimationFrame(() => {
            renameInputEl.focus();
            renameInputEl.select();
          });
        }
      });

      renderCategoryDefaultDrawer();
    }

    function handleAddCategory() {
      if (!categoryNewInput) return;
      const rawVal = categoryNewInput.value.trim();
      if (!rawVal) {
        categoryNewInput.focus();
        return;
      }
      const cats = sanitizeCategoriesList(draftPageSettings.categories);
      if (cats.includes(rawVal)) {
        window.alert(`組別「${rawVal}」已存在。`);
        categoryNewInput.focus();
        return;
      }
      cats.push(rawVal);
      draftPageSettings.categories = cats;
      categoryNewInput.value = "";
      renderCategoryManagerList();
    }

    if (categoryAddBtn) {
      categoryAddBtn.addEventListener("click", handleAddCategory);
    }
    if (categoryNewInput) {
      categoryNewInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleAddCategory();
        }
      });
    }
    if (categoryResetDefaultBtn) {
      categoryResetDefaultBtn.addEventListener("click", async () => {
        const ok = await askConfirm(
          "確定要將組別清單初始化為系統預設的 9 個組別，並清除所有組別的自訂預設（圖卡與翻卡設定）嗎？\n（提醒：需點擊「儲存設定」才會正式生效；若有現有卡片屬於自訂組別，儲存時將自動改歸為「日常」。）",
          { title: "🏷️ 初始化組別設定", okText: "確認初始化", danger: true }
        );
        if (!ok) return;
        draftPageSettings.categories = CATEGORIES.slice();
        draftPageSettings.categoryDefaults = {};
        editingCategoryDefaultName = null;
        renamingCategoryName = null;
        isSortingCategories = false;
        draggingCatIndex = null;
        categoryRenameMap = new Map();
        renderCategoryManagerList();
      });
    }

    function calcGalleryStats(items) {
      let localBytes = 0;
      items.forEach((it) => {
        if (it.url && it.url.startsWith("data:")) {
          localBytes += it.url.length * 0.75;
        }
      });
      if (localBytes <= 0) return `${items.length} 張`;
      const kb = Math.round(localBytes / 1024);
      const sizeStr = kb >= 1024 ? `${(kb / 1024).toFixed(1)}MB` : `${kb}KB`;
      const warnSuffix = kb > 3072 ? " (容量較大)" : "";
      return `${items.length} 張 · ${sizeStr}${warnSuffix}`;
    }

    function syncSettingsTabUI() {
      tabBtns.forEach((btn) => {
        const isAct = btn.dataset.settingsTab === activeSettingsTab;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.settingsPanel === activeSettingsTab);
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSettingsTab = btn.dataset.settingsTab || "page-bg";
        syncSettingsTabUI();
      });
    });

    function syncVisualPreviewBox(previewEl, imgLayerEl, fadeLayerEl, placeholderEl, url, opacityPct, fadePct, emptyText) {
      const trimmed = (url || "").trim();
      const alpha = clampPct(opacityPct, 100) / 100;
      const fadeAlpha = clampPct(fadePct, 0) / 100;
      const status = trimmed ? imageHealthMap.get(trimmed) : null;

      if (trimmed && status !== "broken") {
        const safeUrl = trimmed.replace(/"/g, "%22").replace(/'/g, "%27");
        if (imgLayerEl) {
          imgLayerEl.style.backgroundImage = `url("${safeUrl}")`;
          imgLayerEl.style.opacity = String(alpha);
        }
        if (fadeLayerEl) {
          fadeLayerEl.style.backgroundColor = "#fffdf8";
          fadeLayerEl.style.opacity = String(fadeAlpha);
        }
        previewEl.classList.add("has-image");
        if (placeholderEl) placeholderEl.style.display = "none";
      } else {
        if (imgLayerEl) {
          imgLayerEl.style.backgroundImage = "";
          imgLayerEl.style.opacity = "0";
        }
        if (fadeLayerEl) {
          fadeLayerEl.style.opacity = "0";
        }
        previewEl.classList.remove("has-image");
        if (placeholderEl) {
          placeholderEl.style.display = "";
          placeholderEl.textContent =
            trimmed && status === "broken"
              ? "此圖片無法載入（無圖卡片維持原本紙質底色）"
              : emptyText;
        }
      }
    }

    async function handleReplaceRemoteUrl(item, idx, isCardBg) {
      const nextUrlRaw = window.prompt("請輸入新的網圖地址（http(s)://）：", item.url);
      if (nextUrlRaw === null) return;
      const nextUrl = nextUrlRaw.trim();
      if (!isRemoteUrl(nextUrl)) {
        window.alert("請輸入有效的 http:// 或 https:// 網圖地址。");
        return;
      }
      const list = isCardBg ? draftPageSettings.cardBgImages : draftPageSettings.bgImages;
      if (list.some((it) => it.id !== item.id && it.url === nextUrl)) {
        window.alert("圖庫中已存在相同的圖片網址，請直接點選該圖片。");
        return;
      }
      try {
        await verifyRemoteImageLoad(nextUrl);
        imageHealthMap.set(nextUrl, "ok");
        const oldUrl = item.url;
        item.url = nextUrl;
        item.meta = "外鏈";
        if (!item.name || item.name === inferUrlName(oldUrl, idx)) {
          item.name = inferUrlName(nextUrl, idx);
        }
        renderPageSettingsModalUI();
      } catch (_) {
        window.alert("新網圖地址載入失敗，已保留原本有效的圖片地址。");
      }
    }

    function renderPageBgSelectedBar(items, activeId) {
      if (!pageBgSelectedBarEl) return;
      pageBgSelectedBarEl.innerHTML = "";
      if (!items.length) {
        pageBgSelectedBarEl.style.display = "none";
        return;
      }
      const selectedItem = items.find((it) => it.id === activeId) || items[0];
      const selectedIdx = items.findIndex((it) => it.id === selectedItem.id);
      const isBroken = imageHealthMap.get(selectedItem.url) === "broken";
      const isExternal = isRemoteUrl(selectedItem.url);
      const isDataUrl = String(selectedItem.url || "").startsWith("data:image/");

      pageBgSelectedBarEl.style.display = "flex";

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.className = "gallery-name-input";
      nameInput.value = selectedItem.name || inferUrlName(selectedItem.url, selectedIdx);
      nameInput.title = "修改目前選中圖片的名稱";
      nameInput.addEventListener("input", () => {
        selectedItem.name = nameInput.value;
        const tileLabels = pageBgChoiceListEl.querySelectorAll(".page-bg-tile-label");
        if (tileLabels[selectedIdx]) {
          tileLabels[selectedIdx].textContent = selectedItem.name.trim() || inferUrlName(selectedItem.url, selectedIdx);
        }
      });
      nameInput.addEventListener("blur", () => {
        const trimmed = nameInput.value.trim();
        if (!trimmed) {
          const fallback = inferUrlName(selectedItem.url, selectedIdx);
          selectedItem.name = fallback;
          nameInput.value = fallback;
          const tileLabels = pageBgChoiceListEl.querySelectorAll(".page-bg-tile-label");
          if (tileLabels[selectedIdx]) tileLabels[selectedIdx].textContent = fallback;
        }
      });

      const metaTag = document.createElement("span");
      metaTag.className = "gallery-meta-tag";
      metaTag.textContent = isBroken ? "失效" : (selectedItem.meta || "圖片");

      pageBgSelectedBarEl.appendChild(nameInput);
      pageBgSelectedBarEl.appendChild(metaTag);

      if (isExternal || isDataUrl) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "gallery-ext-btn";
        copyBtn.textContent = "分享";
        copyBtn.title = isDataUrl ? "複製此圖片的 Base64 字串" : "複製圖片網址";
        copyBtn.addEventListener("click", async () => {
          const ok = await copyTextToClipboard(selectedItem.url);
          if (ok) {
            if (isDataUrl) {
              const kb = Math.max(1, Math.round((selectedItem.url.length * 0.75) / 1024));
              copyBtn.textContent = `✓ 已複製(${kb}KB)`;
              if (kb > 500) {
                window.alert(`已複製 Base64 字串（約 ${kb}KB）。\n提示：由於字串較長，部分通訊軟體直接貼上可能會被截斷。`);
              }
            } else {
              copyBtn.textContent = "✓ 已複製";
            }
          } else {
            copyBtn.textContent = "複製失敗";
            window.prompt("剪貼簿複製受限，請手動全選複製以下字串：", selectedItem.url);
          }
          setTimeout(() => { copyBtn.textContent = "分享"; }, 1600);
        });
        pageBgSelectedBarEl.appendChild(copyBtn);
      }

      if (isExternal) {
        const editUrlBtn = document.createElement("button");
        editUrlBtn.type = "button";
        editUrlBtn.className = "gallery-ext-btn";
        editUrlBtn.textContent = "修改";
        editUrlBtn.addEventListener("click", () => handleReplaceRemoteUrl(selectedItem, selectedIdx, false));
        pageBgSelectedBarEl.appendChild(editUrlBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "card-img-del-inline";
      delBtn.title = "刪除此圖片";
      delBtn.textContent = "🗑";
      delBtn.addEventListener("click", () => {
        draftPageSettings.bgImages = items.filter((it) => it.id !== selectedItem.id);
        if (draftPageSettings.selectedBgId === selectedItem.id) {
          draftPageSettings.selectedBgId = draftPageSettings.bgImages[0]?.id || "";
        }
        renderPageSettingsModalUI();
      });
      pageBgSelectedBarEl.appendChild(delBtn);
    }

    function renderPageBgGalleryGrid() {
      const items = Array.isArray(draftPageSettings.bgImages) ? draftPageSettings.bgImages : [];
      const activeId = (draftPageSettings.selectedBgId || "").trim();
      if (pageBgStatsEl) pageBgStatsEl.textContent = calcGalleryStats(items);

      pageBgChoiceListEl.innerHTML = "";
      if (!items.length) {
        pageBgChoiceListEl.innerHTML = `<span class="page-bg-choice-empty">點擊上方「上傳」或「網址」建立分頁圖庫</span>`;
        renderPageBgSelectedBar([], "");
        return;
      }

      items.forEach((item, idx) => {
        const isSelected = item.id === activeId;
        const status = imageHealthMap.get(item.url);
        const isBroken = status === "broken";
        const labelText = item.name || inferUrlName(item.url, idx);

        const tile = document.createElement("div");
        tile.dataset.bgId = item.id;
        tile.className =
          "page-bg-tile" +
          (isSelected ? " is-selected" : "") +
          (isBroken ? " is-broken" : "");

        const thumbDiv = document.createElement("div");
        thumbDiv.className = "page-bg-tile-thumb";
        if (isBroken) {
          thumbDiv.textContent = "失效";
        } else {
          const img = document.createElement("img");
          img.src = item.url;
          img.alt = labelText;
          img.loading = "lazy";
          img.onerror = () => {
            imageHealthMap.set(item.url, "broken");
            renderPageSettingsModalUI();
          };
          thumbDiv.appendChild(img);
        }

        if (isSelected) {
          const badge = document.createElement("span");
          badge.className = "page-bg-tile-active-badge";
          badge.textContent = "✓ 使用中";
          thumbDiv.appendChild(badge);
        }

        const labelDiv = document.createElement("div");
        labelDiv.className = "page-bg-tile-label";
        labelDiv.title = labelText;
        labelDiv.textContent = labelText;

        tile.addEventListener("click", () => {
          draftPageSettings.selectedBgId = item.id;
          renderPageSettingsModalUI();
        });

        tile.appendChild(thumbDiv);
        tile.appendChild(labelDiv);
        pageBgChoiceListEl.appendChild(tile);
      });

      renderPageBgSelectedBar(items, activeId);
    }

    function renderCardBgSelectedBar(items, activeId) {
      if (!cardBgSelectedBarEl) return;
      cardBgSelectedBarEl.innerHTML = "";
      if (!items.length) {
        cardBgSelectedBarEl.style.display = "none";
        return;
      }
      const selectedItem = items.find((it) => it.id === activeId) || items[0];
      const selectedIdx = items.findIndex((it) => it.id === selectedItem.id);
      const isBroken = imageHealthMap.get(selectedItem.url) === "broken";
      const isExternal = isRemoteUrl(selectedItem.url);
      const isDataUrl = String(selectedItem.url || "").startsWith("data:image/");

      cardBgSelectedBarEl.style.display = "flex";

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.className = "gallery-name-input";
      nameInput.value = selectedItem.name || inferUrlName(selectedItem.url, selectedIdx);
      nameInput.title = "修改目前選中卡片圖的名稱";
      nameInput.addEventListener("input", () => {
        selectedItem.name = nameInput.value;
        const displayName = selectedItem.name.trim() || inferUrlName(selectedItem.url, selectedIdx);
        if (cardBgActiveNameEl) cardBgActiveNameEl.textContent = displayName;
        const tileLabels = cardBgChoiceListEl.querySelectorAll(".editor-bg-thumb-label");
        if (tileLabels[selectedIdx]) {
          tileLabels[selectedIdx].textContent = displayName;
        }
      });
      nameInput.addEventListener("blur", () => {
        const trimmed = nameInput.value.trim();
        if (!trimmed) {
          const fallback = inferUrlName(selectedItem.url, selectedIdx);
          selectedItem.name = fallback;
          nameInput.value = fallback;
          if (cardBgActiveNameEl) cardBgActiveNameEl.textContent = fallback;
          const tileLabels = cardBgChoiceListEl.querySelectorAll(".editor-bg-thumb-label");
          if (tileLabels[selectedIdx]) tileLabels[selectedIdx].textContent = fallback;
        }
      });

      const metaTag = document.createElement("span");
      metaTag.className = "gallery-meta-tag";
      metaTag.textContent = isBroken ? "失效" : (selectedItem.meta || "圖片");

      cardBgSelectedBarEl.appendChild(nameInput);
      cardBgSelectedBarEl.appendChild(metaTag);

      if (isExternal || isDataUrl) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "gallery-ext-btn";
        copyBtn.textContent = "分享";
        copyBtn.title = isDataUrl ? "複製此圖片的 Base64 字串" : "複製圖片網址";
        copyBtn.addEventListener("click", async () => {
          const ok = await copyTextToClipboard(selectedItem.url);
          if (ok) {
            if (isDataUrl) {
              const kb = Math.max(1, Math.round((selectedItem.url.length * 0.75) / 1024));
              copyBtn.textContent = `✓ 已複製(${kb}KB)`;
              if (kb > 500) {
                window.alert(`已複製 Base64 字串（約 ${kb}KB）。\n提示：由於字串較長，部分通訊軟體直接貼上可能會被截斷。`);
              }
            } else {
              copyBtn.textContent = "✓ 已複製";
            }
          } else {
            copyBtn.textContent = "複製失敗";
            window.prompt("剪貼簿複製受限，請手動全選複製以下字串：", selectedItem.url);
          }
          setTimeout(() => { copyBtn.textContent = "分享"; }, 1600);
        });
        cardBgSelectedBarEl.appendChild(copyBtn);
      }

      if (isExternal) {
        const editUrlBtn = document.createElement("button");
        editUrlBtn.type = "button";
        editUrlBtn.className = "gallery-ext-btn";
        editUrlBtn.textContent = "修改";
        editUrlBtn.addEventListener("click", () => handleReplaceRemoteUrl(selectedItem, selectedIdx, true));
        cardBgSelectedBarEl.appendChild(editUrlBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "card-img-del-inline";
      delBtn.title = "刪除此卡片圖";
      delBtn.textContent = "🗑";
      delBtn.addEventListener("click", async () => {
        const usedCardsCount = rawCards.filter((c) => c.cardBgImageId === selectedItem.id).length;
        const usedCats = Object.entries(draftPageSettings.categoryDefaults || {})
          .filter(([, def]) => def && def.cardBgImageId === selectedItem.id)
          .map(([cat]) => cat);

        if (usedCardsCount > 0 || usedCats.length > 0) {
          const details = [];
          if (usedCardsCount > 0) details.push(`${usedCardsCount} 張卡片`);
          if (usedCats.length > 0) details.push(`「${usedCats.join("、")}」組別預設`);
          const ok = await askConfirm(
            `圖片「${selectedItem.name || "未命名"}」目前正被 ${details.join("及")} 使用。\n移除並點擊「儲存設定」後，這些項目的圖卡將自動恢復為「原紙質（無圖）」，確定要移除嗎？`,
            { title: "🗑️ 移除使用中的卡片圖", okText: "確認移除", danger: true }
          );
          if (!ok) return;
        }

        draftPageSettings.cardBgImages = items.filter((it) => it.id !== selectedItem.id);
        if (draftPageSettings.categoryDefaults) {
          Object.keys(draftPageSettings.categoryDefaults).forEach((cat) => {
            if (draftPageSettings.categoryDefaults[cat]?.cardBgImageId === selectedItem.id) {
              setDraftCategoryDefault(cat, { cardBgImageId: "" });
            }
          });
        }
        if (draftPageSettings.selectedCardBgId === selectedItem.id) {
          draftPageSettings.selectedCardBgId = draftPageSettings.cardBgImages[0]?.id || "";
        }
        renderPageSettingsModalUI();
      });
      cardBgSelectedBarEl.appendChild(delBtn);
    }

    function renderCardBgPerItemList() {
      const items = Array.isArray(draftPageSettings.cardBgImages) ? draftPageSettings.cardBgImages : [];
      const activeId = (draftPageSettings.selectedCardBgId || "").trim();
      if (cardBgStatsEl) cardBgStatsEl.textContent = calcGalleryStats(items);

      const activeItem = items.find((it) => it.id === activeId) || null;
      if (activeItem) {
        const fadePct = clampPct(activeItem.fade, 0);
        const opPct = clampPct(activeItem.visibility, 100);
        if (cardBgActiveNameEl) cardBgActiveNameEl.textContent = activeItem.name || "已選卡片圖";
        if (cardBgItemFadeRange) {
          cardBgItemFadeRange.disabled = false;
          cardBgItemFadeRange.value = String(fadePct);
        }
        if (cardBgItemFadeValEl) cardBgItemFadeValEl.textContent = `${fadePct}%`;
        if (cardBgItemOpacityRange) {
          cardBgItemOpacityRange.disabled = false;
          cardBgItemOpacityRange.value = String(opPct);
        }
        if (cardBgItemOpacityValEl) cardBgItemOpacityValEl.textContent = `${opPct}%`;
      } else {
        if (cardBgActiveNameEl) cardBgActiveNameEl.textContent = "未選取卡片圖";
        if (cardBgItemFadeRange) {
          cardBgItemFadeRange.disabled = true;
          cardBgItemFadeRange.value = "0";
        }
        if (cardBgItemFadeValEl) cardBgItemFadeValEl.textContent = "0%";
        if (cardBgItemOpacityRange) {
          cardBgItemOpacityRange.disabled = true;
          cardBgItemOpacityRange.value = "100";
        }
        if (cardBgItemOpacityValEl) cardBgItemOpacityValEl.textContent = "100%";
      }

      cardBgChoiceListEl.innerHTML = "";
      if (!items.length) {
        cardBgChoiceListEl.innerHTML = `<span class="page-bg-choice-empty">上傳本地圖片或加入網址後，點選圖庫卡片即可預覽並調整參數</span>`;
        renderCardBgSelectedBar([], "");
        return;
      }

      items.forEach((item, idx) => {
        const status = imageHealthMap.get(item.url) || "ok";
        const isSelected = item.id === activeId;
        const isBroken = status === "broken";
        const labelText = item.name || inferUrlName(item.url, idx);

        const cardBtn = document.createElement("button");
        cardBtn.type = "button";
        cardBtn.dataset.bgId = item.id;
        cardBtn.className =
          "editor-bg-thumb-card" +
          (isSelected ? " is-selected" : "") +
          (isBroken ? " is-broken" : "");

        const visualDiv = document.createElement("div");
        visualDiv.className = "editor-bg-thumb-visual";

        if (isBroken) {
          visualDiv.textContent = "失效";
        } else {
          const img = document.createElement("img");
          img.src = item.url;
          img.alt = labelText;
          img.loading = "lazy";
          img.onerror = () => {
            imageHealthMap.set(item.url, "broken");
            renderPageSettingsModalUI();
          };
          visualDiv.appendChild(img);
        }

        if (isSelected) {
          const badge = document.createElement("span");
          badge.className = "page-bg-tile-active-badge";
          badge.textContent = "✓ 預覽中";
          visualDiv.appendChild(badge);
        }

        const labelSpan = document.createElement("span");
        labelSpan.className = "editor-bg-thumb-label";
        labelSpan.title = labelText;
        labelSpan.textContent = labelText;

        cardBtn.addEventListener("click", () => {
          draftPageSettings.selectedCardBgId = item.id;
          renderPageSettingsModalUI();
        });

        cardBtn.appendChild(visualDiv);
        cardBtn.appendChild(labelSpan);
        cardBgChoiceListEl.appendChild(cardBtn);
      });

      renderCardBgSelectedBar(items, activeId);
    }

    if (cardBgItemFadeRange) {
      cardBgItemFadeRange.addEventListener("input", () => {
        const items = Array.isArray(draftPageSettings.cardBgImages) ? draftPageSettings.cardBgImages : [];
        const activeId = (draftPageSettings.selectedCardBgId || "").trim();
        const activeItem = items.find((it) => it.id === activeId);
        if (!activeItem) return;
        const val = clampPct(cardBgItemFadeRange.value, 0);
        activeItem.fade = val;
        if (cardBgItemFadeValEl) cardBgItemFadeValEl.textContent = `${val}%`;
        syncVisualPreviewBox(
          cardBgPreviewEl, cardBgPreviewImgEl, cardBgPreviewFadeEl, cardBgPlaceholderEl,
          activeItem.url, activeItem.visibility, activeItem.fade, "尚未選用卡片圖"
        );
      });
    }

    if (cardBgItemOpacityRange) {
      cardBgItemOpacityRange.addEventListener("input", () => {
        const items = Array.isArray(draftPageSettings.cardBgImages) ? draftPageSettings.cardBgImages : [];
        const activeId = (draftPageSettings.selectedCardBgId || "").trim();
        const activeItem = items.find((it) => it.id === activeId);
        if (!activeItem) return;
        const val = clampPct(cardBgItemOpacityRange.value, 100);
        activeItem.visibility = val;
        if (cardBgItemOpacityValEl) cardBgItemOpacityValEl.textContent = `${val}%`;
        syncVisualPreviewBox(
          cardBgPreviewEl, cardBgPreviewImgEl, cardBgPreviewFadeEl, cardBgPlaceholderEl,
          activeItem.url, activeItem.visibility, activeItem.fade, "尚未選用卡片圖"
        );
      });
    }

    function renderPageSettingsModalUI() {
      const bgItems = Array.isArray(draftPageSettings.bgImages) ? draftPageSettings.bgImages : [];
      const bgMap = buildBgMap(bgItems);
      let activeBgId = (draftPageSettings.selectedBgId || "").trim();
      if (activeBgId && !bgMap.has(activeBgId)) activeBgId = bgItems[0]?.id || "";
      draftPageSettings.selectedBgId = activeBgId;
      const activeBgUrl = activeBgId ? (bgMap.get(activeBgId)?.url || "") : "";

      const bgPct = clampPct(draftPageSettings.bgVisibility, 100);
      const bgFadePct = clampPct(draftPageSettings.bgFade, 0);
      pageBgOpacityRange.value = String(bgPct);
      pageBgOpacityValEl.textContent = `${bgPct}%`;
      pageBgFadeRange.value = String(bgFadePct);
      pageBgFadeValEl.textContent = `${bgFadePct}%`;

      syncVisualPreviewBox(
        pageBgPreviewEl, pageBgPreviewImgEl, pageBgPreviewFadeEl, pageBgPlaceholderEl,
        activeBgUrl, bgPct, bgFadePct, "尚未選用分頁背景圖"
      );
      renderPageBgGalleryGrid();

      const cardItems = Array.isArray(draftPageSettings.cardBgImages) ? draftPageSettings.cardBgImages : [];
      const cardBgMap = buildBgMap(cardItems);
      let activeCardBgId = (draftPageSettings.selectedCardBgId || "").trim();
      if (activeCardBgId && !cardBgMap.has(activeCardBgId)) activeCardBgId = cardItems[0]?.id || "";
      draftPageSettings.selectedCardBgId = activeCardBgId;

      const activeSpec = getCardBgItemSpecById(draftPageSettings, activeCardBgId);
      syncVisualPreviewBox(
        cardBgPreviewEl, cardBgPreviewImgEl, cardBgPreviewFadeEl, cardBgPlaceholderEl,
        activeSpec ? activeSpec.url : "", activeSpec ? activeSpec.visibility : 100, activeSpec ? activeSpec.fade : 0,
        "尚未選用卡片圖"
      );
      renderCardBgPerItemList();

      const cardBgPct = clampPct(draftPageSettings.cardVisibility, 100);
      const framePct = clampPct(draftPageSettings.cardFrameVisibility, 100);
      cardBgOpacityRange.value = String(cardBgPct);
      cardBgOpacityValEl.textContent = `${cardBgPct}%`;
      cardFrameOpacityRange.value = String(framePct);
      cardFrameOpacityValEl.textContent = `${framePct}%`;

      if (cardFramePreviewEl) {
        cardFramePreviewEl.style.setProperty("--preview-card-bg-alpha", String(cardBgPct / 100));
        cardFramePreviewEl.style.setProperty("--preview-frame-alpha", String(framePct / 100));
      }
      if (cardFramePreviewBoxEl) {
        cardFramePreviewBoxEl.style.setProperty("--preview-card-bg-alpha", String(cardBgPct / 100));
        cardFramePreviewBoxEl.style.setProperty("--preview-frame-alpha", String(framePct / 100));
      }

      renderSettingsFrontDefaultUI();
      renderCategoryManagerList();
    }

    async function openPageSettingsModal() {
      const proceed = await confirmDiscardUnsavedOrder("開啟分頁設置");
      if (!proceed) return;
      setActionOpen(false);
      editingCategoryDefaultName = null;
      renamingCategoryName = null;
      isSortingCategories = false;
      draggingCatIndex = null;
      categoryRenameMap = new Map();
      draftPageSettings = clonePageSettings(pageSettings);
      pageBgUrlDrawer.classList.remove("is-open");
      cardBgUrlDrawer.classList.remove("is-open");
      if (pageBgUrlStatusEl) pageBgUrlStatusEl.textContent = "";
      if (cardBgUrlStatusEl) cardBgUrlStatusEl.textContent = "";
      syncSettingsTabUI();
      renderPageSettingsModalUI();
      pageSettingsModal.classList.add("active");
      if (pageSettingsScrollShell) pageSettingsScrollShell.scrollTop = 0;
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "hidden";
    }

    function closePageSettingsModal() {
      pageSettingsModal.classList.remove("active");
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "";
    }

    openPageSettingsBtn.addEventListener("click", openPageSettingsModal);
    cancelPageSettingsBtn.addEventListener("click", closePageSettingsModal);
    pageSettingsModal.addEventListener("click", (e) => {
      if (e.target === pageSettingsModal || e.target === pageSettingsScrollShell) closePageSettingsModal();
    });

    function parseUrlLines(rawText) {
      return String(rawText ?? "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter((u) => isValidImageUrl(u));
    }

    pageBgFileInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      if (!files.length) return;
      for (const file of files) {
        try {
          const { dataUrl, name, meta } = await compressLocalImageToWebp(file, 1920, 0.72);
          let existing = draftPageSettings.bgImages.find((it) => it.url === dataUrl);
          if (!existing) {
            existing = { id: generateGalleryImageId("pbg"), url: dataUrl, name, meta };
            draftPageSettings.bgImages.push(existing);
          }
          draftPageSettings.selectedBgId = existing.id;
        } catch (_) {}
      }
      renderPageSettingsModalUI();
    });

    pageBgToggleUrlBtn.addEventListener("click", () => {
      pageBgUrlDrawer.classList.toggle("is-open");
      if (pageBgUrlDrawer.classList.contains("is-open")) pageBgUrlInput.focus();
    });
    pageBgUrlCancelBtn.addEventListener("click", () => {
      pageBgUrlDrawer.classList.remove("is-open");
      if (pageBgUrlStatusEl) pageBgUrlStatusEl.textContent = "";
    });
    pageBgUrlAddBtn.addEventListener("click", async () => {
      const urls = parseUrlLines(pageBgUrlInput.value);
      if (!urls.length) {
        if (pageBgUrlStatusEl) pageBgUrlStatusEl.textContent = "請輸入有效的圖片網址（http(s):// 或 Base64 data:image/...）";
        return;
      }
      pageBgUrlAddBtn.disabled = true;
      if (pageBgUrlStatusEl) pageBgUrlStatusEl.textContent = "正在驗證並處理圖片...";
      let addedCount = 0;
      let failedCount = 0;
      const remaining = [];

      for (const u of urls) {
        try {
          await verifyRemoteImageLoad(u);
          if (u.startsWith("data:image/")) {
            const idx = draftPageSettings.bgImages.length;
            const { dataUrl, name, meta } = await compressImageDataUrlToWebp(u, `Base64 圖片 #${idx + 1}`, 1920, 0.72);
            imageHealthMap.set(dataUrl, "ok");
            let existing = draftPageSettings.bgImages.find((it) => it.url === dataUrl);
            if (!existing) {
              existing = { id: generateGalleryImageId("pbg"), url: dataUrl, name, meta };
              draftPageSettings.bgImages.push(existing);
            }
            draftPageSettings.selectedBgId = existing.id;
          } else {
            imageHealthMap.set(u, "ok");
            let existing = draftPageSettings.bgImages.find((it) => it.url === u);
            if (!existing) {
              const idx = draftPageSettings.bgImages.length;
              existing = { id: generateGalleryImageId("pbg"), url: u, name: inferUrlName(u, idx), meta: "外鏈" };
              draftPageSettings.bgImages.push(existing);
            }
            draftPageSettings.selectedBgId = existing.id;
          }
          addedCount += 1;
        } catch (_) {
          failedCount += 1;
          remaining.push(u);
        }
      }

      pageBgUrlAddBtn.disabled = false;
      pageBgUrlInput.value = remaining.join("\n");
      if (pageBgUrlStatusEl) {
        if (failedCount === 0) {
          pageBgUrlStatusEl.textContent = `已加入 ${addedCount} 張可用圖片`;
          pageBgUrlDrawer.classList.remove("is-open");
        } else {
          pageBgUrlStatusEl.textContent = `成功 ${addedCount} 張，${failedCount} 張載入失敗未加入（已保留失敗網址供修改）`;
        }
      }
      renderPageSettingsModalUI();
    });

    if (pageBgResetDefaultBtn) {
      pageBgResetDefaultBtn.addEventListener("click", async () => {
        const ok = await askConfirm(
          "確定要將分頁圖庫初始化為預設的 3 張背景圖嗎？\n目前自訂的分頁圖將會被覆蓋（需按「儲存設定」才會正式生效）。",
          { title: "🖼️ 初始化分頁圖庫", okText: "確認初始化", danger: true }
        );
        if (!ok) return;
        const defaultItems = DEFAULT_PAGE_SETTINGS.bgImages.map((it) => ({ ...it }));
        for (const it of defaultItems) {
          try {
            await verifyRemoteImageLoad(it.url);
            imageHealthMap.set(it.url, "ok");
          } catch (_) {}
        }
        draftPageSettings.bgImages = defaultItems;
        draftPageSettings.selectedBgId = DEFAULT_PAGE_SETTINGS.selectedBgId;
        draftPageSettings.bgVisibility = DEFAULT_PAGE_SETTINGS.bgVisibility;
        draftPageSettings.bgFade = DEFAULT_PAGE_SETTINGS.bgFade;
        renderPageSettingsModalUI();
      });
    }

    pageBgOpacityRange.addEventListener("input", () => {
      draftPageSettings.bgVisibility = clampPct(pageBgOpacityRange.value, 100);
      renderPageSettingsModalUI();
    });
    pageBgFadeRange.addEventListener("input", () => {
      draftPageSettings.bgFade = clampPct(pageBgFadeRange.value, 0);
      renderPageSettingsModalUI();
    });

    cardBgFileInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      if (!files.length) return;
      for (const file of files) {
        try {
          const { dataUrl, name, meta } = await compressLocalImageToWebp(file, 720, 0.72);
          let existing = draftPageSettings.cardBgImages.find((it) => it.url === dataUrl);
          if (!existing) {
            existing = {
              id: generateGalleryImageId("cbg"),
              url: dataUrl,
              name,
              meta,
              visibility: 100,
              fade: 0
            };
            draftPageSettings.cardBgImages.push(existing);
          }
          draftPageSettings.selectedCardBgId = existing.id;
        } catch (_) {}
      }
      renderPageSettingsModalUI();
    });

    cardBgToggleUrlBtn.addEventListener("click", () => {
      cardBgUrlDrawer.classList.toggle("is-open");
      if (cardBgUrlDrawer.classList.contains("is-open")) cardBgUrlInput.focus();
    });
    cardBgUrlCancelBtn.addEventListener("click", () => {
      cardBgUrlDrawer.classList.remove("is-open");
      if (cardBgUrlStatusEl) cardBgUrlStatusEl.textContent = "";
    });
    cardBgUrlAddBtn.addEventListener("click", async () => {
      const urls = parseUrlLines(cardBgUrlInput.value);
      if (!urls.length) {
        if (cardBgUrlStatusEl) cardBgUrlStatusEl.textContent = "請輸入有效的圖片網址（http(s):// 或 Base64 data:image/...）";
        return;
      }
      cardBgUrlAddBtn.disabled = true;
      if (cardBgUrlStatusEl) cardBgUrlStatusEl.textContent = "正在驗證並處理圖片...";
      let addedCount = 0;
      let failedCount = 0;
      const remaining = [];

      for (const u of urls) {
        try {
          await verifyRemoteImageLoad(u);
          if (u.startsWith("data:image/")) {
            const idx = draftPageSettings.cardBgImages.length;
            const { dataUrl, name, meta } = await compressImageDataUrlToWebp(u, `Base64 卡片 #${idx + 1}`, 720, 0.72);
            imageHealthMap.set(dataUrl, "ok");
            let existing = draftPageSettings.cardBgImages.find((it) => it.url === dataUrl);
            if (!existing) {
              existing = {
                id: generateGalleryImageId("cbg"),
                url: dataUrl,
                name,
                meta,
                visibility: 100,
                fade: 0
              };
              draftPageSettings.cardBgImages.push(existing);
            }
            draftPageSettings.selectedCardBgId = existing.id;
          } else {
            imageHealthMap.set(u, "ok");
            let existing = draftPageSettings.cardBgImages.find((it) => it.url === u);
            if (!existing) {
              const idx = draftPageSettings.cardBgImages.length;
              existing = {
                id: generateGalleryImageId("cbg"),
                url: u,
                name: inferUrlName(u, idx),
                meta: "外鏈",
                visibility: 100,
                fade: 0
              };
              draftPageSettings.cardBgImages.push(existing);
            }
            draftPageSettings.selectedCardBgId = existing.id;
          }
          addedCount += 1;
        } catch (_) {
          failedCount += 1;
          remaining.push(u);
        }
      }

      cardBgUrlAddBtn.disabled = false;
      cardBgUrlInput.value = remaining.join("\n");
      if (cardBgUrlStatusEl) {
        if (failedCount === 0) {
          cardBgUrlStatusEl.textContent = `已加入 ${addedCount} 張可用圖片`;
          cardBgUrlDrawer.classList.remove("is-open");
        } else {
          cardBgUrlStatusEl.textContent = `成功 ${addedCount} 張，${failedCount} 張載入失敗未加入（已保留失敗網址供修改）`;
        }
      }
      renderPageSettingsModalUI();
    });

    if (cardBgResetDefaultBtn) {
      cardBgResetDefaultBtn.addEventListener("click", async () => {
        const ok = await askConfirm(
          "確定要將卡片圖庫初始化為預設的 3 張背景圖嗎？\n目前自訂的卡片圖將會被覆蓋（需按「儲存設定」才會正式生效）。",
          { title: "🎴 初始化卡片圖庫", okText: "確認初始化", danger: true }
        );
        if (!ok) return;
        const defaultCardItems = DEFAULT_PAGE_SETTINGS.cardBgImages.map((it) => ({ ...it }));
        for (const it of defaultCardItems) {
          try {
            await verifyRemoteImageLoad(it.url);
            imageHealthMap.set(it.url, "ok");
          } catch (_) {}
        }
        draftPageSettings.cardBgImages = defaultCardItems;
        draftPageSettings.selectedCardBgId = DEFAULT_PAGE_SETTINGS.selectedCardBgId;
        draftPageSettings.cardVisibility = DEFAULT_PAGE_SETTINGS.cardVisibility;
        draftPageSettings.cardFrameVisibility = DEFAULT_PAGE_SETTINGS.cardFrameVisibility;
        renderPageSettingsModalUI();
      });
    }

    cardBgOpacityRange.addEventListener("input", () => {
      draftPageSettings.cardVisibility = clampPct(cardBgOpacityRange.value, 100);
      renderPageSettingsModalUI();
    });
    cardFrameOpacityRange.addEventListener("input", () => {
      draftPageSettings.cardFrameVisibility = clampPct(cardFrameOpacityRange.value, 100);
      renderPageSettingsModalUI();
    });

    pageSettingsForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nextSettings = normalizePageSettings(draftPageSettings);
      pruneDeletedImageReferences(nextSettings);

      const validCardIdSet = new Set(nextSettings.cardBgImages.map((x) => x.id));
      const validCatSet = new Set(nextSettings.categories);
      const fallbackCat = nextSettings.categories[0] || "日常";
      const cardsToUpdate = [];

      rawCards = rawCards.map((card) => {
        let changed = false;
        let nextCard = card;
        if (card.cardBgImageId && !validCardIdSet.has(card.cardBgImageId)) {
          nextCard = { ...nextCard, cardBgImageId: "" };
          changed = true;
        }
        const mappedCat = card.category ? resolveRenamedCategoryName(card.category) : card.category;
        if (mappedCat && mappedCat !== card.category) {
          nextCard = { ...nextCard, category: mappedCat };
          changed = true;
        }
        if (nextCard.category && !validCatSet.has(nextCard.category)) {
          nextCard = { ...nextCard, category: fallbackCat };
          changed = true;
        }
        if (changed) {
          cardsToUpdate.push(nextCard);
          return nextCard;
        }
        return card;
      });

      if (cardsToUpdate.length) {
        await shell.db.bulkPut("anniversaries", cardsToUpdate);
        cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
        renderCards();
      }

      pageSettings = nextSettings;
      await shell.db.put("kv", { key: PAGE_SETTINGS_KEY, value: pageSettings });
      if (visibleCategories !== null) {
        const allCats = getAllFilterableCategories();
        const mappedVisible = Array.from(new Set(visibleCategories.map((c) => resolveRenamedCategoryName(c))));
        visibleCategories = mappedVisible.filter((c) => allCats.includes(c));
        if (visibleCategories.length === allCats.length) {
          visibleCategories = null;
        }
        await persistVisibleCategories();
      }
      categoryRenameMap = new Map();
      renamingCategoryName = null;
      cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
      renderCards();
      syncCardCategorySelectOptions(container.querySelector("#edit-card-category")?.value || "");
      applyPageSettings(pageSettings);
      warmProbeAllGalleryUrls(pageSettings);
      closePageSettingsModal();
    });

    /* ===== 卡片編輯器邏輯 ===== */
    const editorModal = container.querySelector("#card-editor-modal");
    const editorScrollShell = container.querySelector(".editor-scroll-shell");
    const editorCardEl = container.querySelector(".editor-postcard");
    const editorTitleEl = container.querySelector("#card-editor-title");
    const editorForm = container.querySelector("#card-editor-form");
    const submitEditorBtn = container.querySelector("#submit-card-editor");
    const submitEditorLabel = container.querySelector("#submit-card-editor-label");
    const deleteCardBtn = container.querySelector("#delete-card-btn");
    const openAddBtn = container.querySelector("#btn-open-add-card");
    const cancelEditorBtn = container.querySelector("#cancel-card-editor");

    const editCardFrontToggleBtn = container.querySelector("#edit-card-front-toggle");
    const editorFrontConfigZone = container.querySelector("#editor-front-config-zone");
    const editorFrontFieldsGrid = container.querySelector("#editor-front-fields-grid");
    const editCardFrontResetBtn = container.querySelector("#edit-card-front-reset");

    const startInputEl = container.querySelector("#edit-card-start");
    const dateFormattedHintEl = container.querySelector("#edit-card-date-formatted");
    const dualTimerEditorEl = container.querySelector("#dual-timer-editor");
    const timerMainPreviewEl = container.querySelector("#edit-card-timer-main");
    const timerSubPreviewEl = container.querySelector("#edit-card-timer-sub");
    const milestoneSelectEl = container.querySelector("#edit-card-milestone");
    const milestonePreviewEl = container.querySelector("#edit-card-milestone-preview");
    const editorBgThumbStripEl = container.querySelector("#editor-bg-thumb-strip");
    const editorCardBgStatusEl = container.querySelector("#editor-card-bg-status");

    function renderEditorFrontConfigUI() {
      const enabled = Boolean(draftFrontCardEnabled);
      draftFrontFields = normalizeFrontFields(draftFrontFields);

      if (editCardFrontToggleBtn) {
        editCardFrontToggleBtn.classList.toggle("is-active", enabled);
        editCardFrontToggleBtn.setAttribute("aria-pressed", String(enabled));
        editCardFrontToggleBtn.textContent = enabled ? "🎴 翻卡已開" : "🃏 翻卡已關";
      }
      if (editorFrontConfigZone) {
        editorFrontConfigZone.style.display = enabled ? "flex" : "none";
      }
      if (editorFrontFieldsGrid) {
        editorFrontFieldsGrid.querySelectorAll("[data-editor-front-field]").forEach((btn) => {
          const key = btn.dataset.editorFrontField;
          btn.classList.toggle("is-selected", Boolean(draftFrontFields[key]));
        });
      }
    }

    if (editCardFrontToggleBtn) {
      editCardFrontToggleBtn.addEventListener("click", () => {
        draftFrontCardEnabled = !draftFrontCardEnabled;
        renderEditorFrontConfigUI();
      });
    }

    if (editorFrontFieldsGrid) {
      editorFrontFieldsGrid.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-editor-front-field]");
        if (!pill) return;
        const key = pill.dataset.editorFrontField;
        draftFrontFields[key] = !draftFrontFields[key];
        renderEditorFrontConfigUI();
      });
    }

    if (editCardFrontResetBtn) {
      editCardFrontResetBtn.addEventListener("click", () => {
        draftFrontFields = getDefaultFrontFields();
        renderEditorFrontConfigUI();
      });
    }

    function syncDateFormattedHint() {
      if (!dateFormattedHintEl) return;
      const val = startInputEl.value;
      if (!val || Number.isNaN(new Date(val).getTime())) {
        dateFormattedHintEl.textContent = "";
      }
    }

    function syncEditorLiveCardBg() {
      const cardBgMap = buildBgMap(pageSettings.cardBgImages);
      const trimmedId = (draftCardBgImageId || "").trim();
      const matchedItem = trimmedId ? cardBgMap.get(trimmedId) : null;

      let effectiveId = "";
      let isFallback = false;
      let statusText = "原紙質（無圖片）";

      if (!trimmedId) {
        effectiveId = "";
        statusText = "原紙質（無圖片）";
      } else if (!matchedItem) {
        draftCardBgImageId = "";
        effectiveId = "";
        isFallback = true;
        statusText = "選用圖片已刪除，已自動重設為原紙質";
      } else if (imageHealthMap.get(matchedItem.url) === "broken") {
        effectiveId = "";
        isFallback = true;
        statusText = "選用圖片載入失效，已自動跳回原紙質";
      } else {
        effectiveId = matchedItem.id;
        statusText = `（可見度 ${matchedItem.visibility}% · 淡化度 ${matchedItem.fade}%）- ${matchedItem.name}`;
      }

      applyCardBgLayerToElement(editorCardEl, pageSettings, effectiveId);

      if (editorCardBgStatusEl) {
        editorCardBgStatusEl.textContent = statusText;
        editorCardBgStatusEl.classList.toggle("is-fallback", isFallback);
      }

      renderEditorBgThumbStrip();
    }

    function renderEditorBgThumbStrip() {
      if (!editorBgThumbStripEl) return;
      const items = Array.isArray(pageSettings.cardBgImages) ? pageSettings.cardBgImages : [];
      const selectedId = (draftCardBgImageId || "").trim();

      editorBgThumbStripEl.innerHTML = "";

      const noneBtn = document.createElement("button");
      noneBtn.type = "button";
      noneBtn.dataset.bgId = "";
      const isNoneSelected = !selectedId;
      noneBtn.className = "editor-bg-thumb-card" + (isNoneSelected ? " is-selected" : "");
      noneBtn.innerHTML = `
        <div class="editor-bg-thumb-visual">原紙</div>
        <span class="editor-bg-thumb-label">${isNoneSelected ? "✓ 無圖" : "原紙"}</span>
      `;
      noneBtn.addEventListener("click", () => {
        draftCardBgImageId = "";
        syncEditorLiveCardBg();
      });
      editorBgThumbStripEl.appendChild(noneBtn);

      items.forEach((item, idx) => {
        const status = imageHealthMap.get(item.url);
        const isBroken = status === "broken";
        const isSelected = selectedId === item.id && !isBroken;
        const labelText = item.name || `#${idx + 1}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.bgId = item.id;
        btn.className =
          "editor-bg-thumb-card" +
          (isSelected ? " is-selected" : "") +
          (isBroken ? " is-broken" : "");

        const visualDiv = document.createElement("div");
        visualDiv.className = "editor-bg-thumb-visual";

        if (isBroken) {
          visualDiv.textContent = "失效";
        } else {
          const img = document.createElement("img");
          img.src = item.url;
          img.alt = labelText;
          img.loading = "lazy";
          img.onerror = () => {
            imageHealthMap.set(item.url, "broken");
            if (draftCardBgImageId === item.id) {
              draftCardBgImageId = "";
            }
            syncEditorLiveCardBg();
          };
          visualDiv.appendChild(img);
        }

        const labelSpan = document.createElement("span");
        labelSpan.className = "editor-bg-thumb-label";
        labelSpan.textContent = isBroken
          ? `${labelText} (失效)`
          : isSelected
            ? `✓ ${labelText}`
            : labelText;

        btn.appendChild(visualDiv);
        btn.appendChild(labelSpan);

        btn.addEventListener("click", () => {
          if (isBroken) {
            draftCardBgImageId = "";
            syncEditorLiveCardBg();
            return;
          }
          draftCardBgImageId = item.id;
          probeImageUrl(item.url, (st) => {
            if (st === "broken" && draftCardBgImageId === item.id) {
              draftCardBgImageId = "";
            }
            syncEditorLiveCardBg();
          });
          syncEditorLiveCardBg();
        });

        editorBgThumbStripEl.appendChild(btn);
      });
    }

    const MODE_LABELS = {
      zh: "中文",
      en: "英文",
      milestone: "里程"
    };

    function renderDualRuleEditorUI() {
      ["primary", "secondary"].forEach((rowKey) => {
        const rowCfg = draftTimerConfig[rowKey];
        const isMilestone = rowCfg.mode === "milestone";

        const cycleBtn = dualTimerEditorEl.querySelector(`.rule-mode-cycle-btn[data-row="${rowKey}"]`);
        if (cycleBtn) {
          cycleBtn.dataset.mode = rowCfg.mode;
          cycleBtn.classList.toggle("is-milestone", isMilestone);
          const textEl = cycleBtn.querySelector(".mode-text");
          if (textEl) textEl.textContent = MODE_LABELS[rowCfg.mode] || "中文";
        }

        const unitsWrap = dualTimerEditorEl.querySelector(`[data-units-wrap="${rowKey}"]`);
        if (unitsWrap) {
          unitsWrap.classList.toggle("is-disabled", isMilestone);
        }

        dualTimerEditorEl.querySelectorAll(`.rule-unit-btn[data-row="${rowKey}"]`).forEach((btn) => {
          const unitKey = btn.dataset.unit;
          btn.classList.toggle("is-selected", rowCfg.units.includes(unitKey));
          btn.disabled = isMilestone;
        });
      });

      refreshEditorPreviews();
    }

    const MODE_ORDER = ["zh", "en", "milestone"];

    dualTimerEditorEl.addEventListener("click", (e) => {
      const cycleBtn = e.target.closest(".rule-mode-cycle-btn");
      if (cycleBtn) {
        const rowKey = cycleBtn.dataset.row;
        if (draftTimerConfig[rowKey]) {
          const curIdx = MODE_ORDER.indexOf(draftTimerConfig[rowKey].mode);
          const nextMode = MODE_ORDER[(curIdx + 1) % MODE_ORDER.length];
          draftTimerConfig[rowKey].mode = nextMode;
          renderDualRuleEditorUI();
        }
        return;
      }

      const unitBtn = e.target.closest(".rule-unit-btn");
      if (unitBtn && !unitBtn.disabled) {
        const rowKey = unitBtn.dataset.row;
        const unitKey = unitBtn.dataset.unit;
        const rowCfg = draftTimerConfig[rowKey];
        if (!rowCfg || rowCfg.mode === "milestone") return;

        const idx = rowCfg.units.indexOf(unitKey);
        if (idx >= 0) {
          if (rowKey === "primary" && rowCfg.units.length <= 1) return;
          rowCfg.units.splice(idx, 1);
        } else {
          rowCfg.units.push(unitKey);
          rowCfg.units = sortUnitKeys(rowCfg.units);
        }
        renderDualRuleEditorUI();
      }
    });

    function refreshEditorPreviews() {
      const startVal = startInputEl.value;
      const milestoneVal = milestoneSelectEl.value || GLOBAL_MILESTONE_MODE;

      syncDateFormattedHint();

      const tPreview = evaluateTimerPreview(startVal, draftTimerConfig, milestoneVal);
      timerMainPreviewEl.textContent = tPreview.primaryText;
      timerSubPreviewEl.textContent = tPreview.detailText;

      milestonePreviewEl.textContent = evaluateMilestonePreview(startVal, milestoneVal, draftTimerConfig);
    }

    startInputEl.addEventListener("input", refreshEditorPreviews);
    startInputEl.addEventListener("change", refreshEditorPreviews);
    milestoneSelectEl.addEventListener("change", refreshEditorPreviews);

    const editCardCategorySelect = container.querySelector("#edit-card-category");
    if (editCardCategorySelect) {
      editCardCategorySelect.addEventListener("change", () => {
        const chosenCat = editCardCategorySelect.value;
        const catDef = pageSettings.categoryDefaults?.[chosenCat];
        if (!catDef) return;
        if (typeof catDef.frontCardEnabled === "boolean") {
          draftFrontCardEnabled = catDef.frontCardEnabled;
          renderEditorFrontConfigUI();
        }
        const cardBgMap = buildBgMap(pageSettings.cardBgImages);
        if (catDef.cardBgImageId && cardBgMap.has(catDef.cardBgImageId)) {
          draftCardBgImageId = catDef.cardBgImageId;
        } else {
          draftCardBgImageId = "";
        }
        syncEditorLiveCardBg();
      });
    }

    function openCreateModal() {
      editingCardId = null;
      setActionOpen(false);
      editorTitleEl.textContent = "新增卡片";
      submitEditorLabel.textContent = "建立卡片";
      submitEditorBtn.title = "建立卡片";
      submitEditorBtn.setAttribute("aria-label", "建立卡片");
      deleteCardBtn.style.display = "none";

      editorForm.reset();
      const now = new Date();
      startInputEl.value = isoToLocalInput(now.toISOString());
      container.querySelector("#edit-card-place").value = "";
      container.querySelector("#edit-card-icon").value = "🌿";
      const initialCat = getActiveCategories()[0] || "日常";
      syncCardCategorySelectOptions(initialCat);
      milestoneSelectEl.value = "nearest";

      const initialCatDef = pageSettings.categoryDefaults?.[initialCat] || null;
      draftFrontCardEnabled =
        initialCatDef && typeof initialCatDef.frontCardEnabled === "boolean"
          ? initialCatDef.frontCardEnabled
          : Boolean(pageSettings.defaultFrontCardEnabled);
      draftFrontFields = normalizeFrontFields(pageSettings.defaultFrontFields);
      renderEditorFrontConfigUI();

      draftTimerConfig = getDefaultTimerConfig();
      renderDualRuleEditorUI();

      const cardBgMap = buildBgMap(pageSettings.cardBgImages);
      draftCardBgImageId =
        initialCatDef?.cardBgImageId && cardBgMap.has(initialCatDef.cardBgImageId)
          ? initialCatDef.cardBgImageId
          : "";
      syncEditorLiveCardBg();

      editorModal.classList.add("active");
      if (editorScrollShell) editorScrollShell.scrollTop = 0;
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "hidden";
      container.querySelector("#edit-card-title").focus();
    }

    function openEditModal(card) {
      editingCardId = card.id;
      setActionOpen(false);
      editorTitleEl.textContent = "編輯";
      submitEditorLabel.textContent = "儲存修改";
      submitEditorBtn.title = "儲存修改";
      submitEditorBtn.setAttribute("aria-label", "儲存修改");
      deleteCardBtn.style.display = "";

      container.querySelector("#edit-card-pinned").checked = Boolean(card.pinned);
      container.querySelector("#edit-card-title").value = htmlBreaksToTextarea(card.title);
      container.querySelector("#edit-card-icon").value = card.stampIcon || "🌿";
      syncCardCategorySelectOptions(card.category);
      milestoneSelectEl.value = card.milestoneMode || "nearest";
      startInputEl.value = isoToLocalInput(card.start);
      container.querySelector("#edit-card-place").value = card.place || "";

      draftFrontCardEnabled = Boolean(card.frontCardEnabled);
      draftFrontFields = normalizeFrontFields(card.frontFields);
      renderEditorFrontConfigUI();

      draftTimerConfig = cloneTimerConfig(card.timerConfig);
      renderDualRuleEditorUI();

      container.querySelector("#edit-card-subtitle").value = htmlBreaksToTextarea(card.subtitle);
      container.querySelector("#edit-card-quote").value = htmlBreaksToTextarea(card.quote);
      container.querySelector("#edit-card-quote-sign").value = htmlBreaksToTextarea(card.quoteSign);
      container.querySelector("#edit-card-note").value = htmlBreaksToTextarea(card.note);
      container.querySelector("#edit-card-note-sign").value = htmlBreaksToTextarea(card.noteSign);

      const cardBgMap = buildBgMap(pageSettings.cardBgImages);
      const trimmedId = typeof card.cardBgImageId === "string" ? card.cardBgImageId.trim() : "";
      const matchedBg = trimmedId ? cardBgMap.get(trimmedId) : null;
      draftCardBgImageId = matchedBg ? matchedBg.id : "";
      if (matchedBg) {
        probeImageUrl(matchedBg.url, (st) => {
          if (st === "broken" && draftCardBgImageId === matchedBg.id) {
            draftCardBgImageId = "";
          }
          syncEditorLiveCardBg();
        });
      }
      syncEditorLiveCardBg();

      editorModal.classList.add("active");
      if (editorScrollShell) editorScrollShell.scrollTop = 0;
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "hidden";
      container.querySelector("#edit-card-title").focus();
    }

    function closeEditorModal() {
      editorModal.classList.remove("active");
      if (shell.utils?.syncBodyScrollLock) shell.utils.syncBodyScrollLock(); else document.body.style.overflow = "";
      editingCardId = null;
    }

    function triggerCardFlip(cardEl, toBack) {
      if (!cardEl || !cardEl.classList.contains("has-front-mode")) return;
      const id = Number(cardEl.dataset.cardId);
      const data = cards.find((c) => Number(c.id) === id);
      const stateObj = cardState.find((s) => Number(s.data.id) === id);
      if (toBack && data) {
        ensureBackFaceHydrated(cardEl, data, stateObj);
      }
      if (data) {
        applyCardBgLayerToElement(cardEl, pageSettings, data.cardBgImageId);
      }
      cardEl.classList.add("is-flipping");
      cardEl.classList.toggle("is-flipped", toBack);
      setTimeout(() => {
        cardEl.classList.remove("is-flipping");
        if (data) {
          applyCardBgLayerToElement(cardEl, pageSettings, data.cardBgImageId);
        }
      }, 560);
    }

    wrap.addEventListener("click", (e) => {
      const movePrevBtn = e.target.closest('[data-role="move-prev"]');
      if (movePrevBtn) {
        const cardEl = movePrevBtn.closest(".postcard");
        const idx = Number(cardEl?.dataset.screenIndex);
        if (Number.isFinite(idx)) moveScreenCard(idx, -1);
        return;
      }

      const moveNextBtn = e.target.closest('[data-role="move-next"]');
      if (moveNextBtn) {
        const cardEl = moveNextBtn.closest(".postcard");
        const idx = Number(cardEl?.dataset.screenIndex);
        if (Number.isFinite(idx)) moveScreenCard(idx, 1);
        return;
      }

      const jumpPosBtn = e.target.closest('[data-role="jump-pos"]');
      if (jumpPosBtn) {
        const cardEl = jumpPosBtn.closest(".postcard");
        const idx = Number(cardEl?.dataset.screenIndex);
        if (Number.isFinite(idx)) openJumpModal(idx);
        return;
      }

      const editBtn = e.target.closest('[data-role="edit-card"]');
      if (editBtn) {
        const cardEl = editBtn.closest(".postcard");
        const id = Number(cardEl?.dataset.cardId);
        const target = cards.find((c) => Number(c.id) === id);
        if (target) openEditModal(target);
        return;
      }

      const secretBtn = e.target.closest('[data-role="open-secret"]');
      if (secretBtn) {
        const cardEl = secretBtn.closest(".postcard");
        const id = Number(cardEl?.dataset.cardId);
        const data = cards.find((c) => Number(c.id) === id);
        if (data) {
          shell.modal.open({
            title: "A Little Note for You",
            note: data.note,
            noteSign: data.noteSign
          });
        }
        return;
      }

      const flipToBackBtn = e.target.closest('[data-role="flip-to-back"]');
      if (flipToBackBtn) {
        const cardEl = flipToBackBtn.closest(".postcard");
        triggerCardFlip(cardEl, true);
        return;
      }

      const flipToFrontBtn = e.target.closest('[data-role="flip-to-front"]');
      if (flipToFrontBtn) {
        const cardEl = flipToFrontBtn.closest(".postcard");
        triggerCardFlip(cardEl, false);
        return;
      }
    });

    openAddBtn.addEventListener("click", openCreateModal);
    cancelEditorBtn.addEventListener("click", closeEditorModal);
    editorModal.addEventListener("click", (e) => { if (e.target === editorModal || e.target === editorScrollShell) closeEditorModal(); });

    deleteCardBtn.addEventListener("click", async () => {
      if (editingCardId === null) return;
      const target = cards.find((c) => Number(c.id) === Number(editingCardId));
      const label = target ? `「${htmlBreaksToTextarea(target.title)}」(No.${padNo(target.id)})` : `No.${padNo(editingCardId)}`;
      const ok = await askConfirm(`確定要刪除 ${label} 嗎？刪除後無法復原。`, {
        title: "🗑️ 刪除卡片",
        okText: "確認刪除",
        danger: true
      });
      if (!ok) return;

      await shell.db.remove("anniversaries", editingCardId);
      rawCards = rawCards.filter((c) => Number(c.id) !== Number(editingCardId));
      cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
      renderCards();
      closeEditorModal();
      if (cards.length) {
        goToScreenIndex(Math.min(currentIndex, cards.length - 1));
      }
    });

    editorForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const titleRaw = container.querySelector("#edit-card-title").value.trim();
      const startRaw = startInputEl.value;
      if (!titleRaw || !startRaw) return;

      const pinnedVal = container.querySelector("#edit-card-pinned").checked;
      const iconRaw = container.querySelector("#edit-card-icon").value.trim() || "🌿";
      const categoryVal = container.querySelector("#edit-card-category").value || "日常";
      const milestoneRaw = milestoneSelectEl.value || "nearest";
      const placeRaw = container.querySelector("#edit-card-place").value.trim();
      const subtitleRaw = container.querySelector("#edit-card-subtitle").value.trim();
      const quoteRaw = container.querySelector("#edit-card-quote").value;
      const quoteSignRaw = container.querySelector("#edit-card-quote-sign").value.trim();
      const noteRaw = container.querySelector("#edit-card-note").value;
      const noteSignRaw = container.querySelector("#edit-card-note-sign").value.trim();

      const savedTimerConfig = cloneTimerConfig(draftTimerConfig);
      const savedFrontEnabled = Boolean(draftFrontCardEnabled);
      const savedFrontFields = normalizeFrontFields(draftFrontFields);

      const cardBgMap = buildBgMap(pageSettings.cardBgImages);
      const trimmedBgId = (draftCardBgImageId || "").trim();
      const matchedBgItem = trimmedBgId ? cardBgMap.get(trimmedBgId) : null;
      const validBgId =
        matchedBgItem && imageHealthMap.get(matchedBgItem.url) !== "broken"
          ? matchedBgItem.id
          : "";

      const startIso = new Date(startRaw).toISOString();
      const baseDateText = formatAutoDateLabel(startRaw);

      if (editingCardId === null) {
        const nextId = rawCards.length
          ? Math.max(...rawCards.map((c) => Number(c.id) || 0)) + 1
          : 1;
        const nextOrder = rawCards.length
          ? Math.max(...rawCards.map((c) => Number(c.order) || 0)) + 1
          : 1;

        const newCard = {
          id: nextId,
          start: startIso,
          place: placeRaw,
          title: escapeHtml(titleRaw),
          subtitle: escapeHtml(subtitleRaw || "A special moment"),
          stampIcon: iconRaw,
          quote: textareaToHtmlBreaks(quoteRaw, "「把值得記住的日子，<br>折進溫柔的時光裡。」"),
          quoteSign: escapeHtml(quoteSignRaw || "—— 珍藏的時刻"),
          note: textareaToHtmlBreaks(noteRaw, `這一天（${baseDateText}）被好好記錄下來了。`),
          noteSign: escapeHtml(noteSignRaw || "—— 寫給這一天"),
          timerConfig: savedTimerConfig,
          milestoneMode: milestoneRaw,
          pinned: pinnedVal,
          category: categoryVal,
          cardBgImageId: validBgId,
          order: nextOrder,
          frontCardEnabled: savedFrontEnabled,
          frontFields: savedFrontFields
        };

        await shell.db.put("anniversaries", newCard);
        rawCards.push(newCard);
        cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
        renderCards();
        closeEditorModal();

        const createdIdx = cards.findIndex((c) => Number(c.id) === Number(nextId));
        if (createdIdx >= 0) goToScreenIndex(createdIdx);
      } else {
        const existing = rawCards.find((c) => Number(c.id) === Number(editingCardId));
        if (!existing) return;

        const updatedCard = {
          ...existing,
          start: startIso,
          place: placeRaw,
          title: escapeHtml(titleRaw),
          subtitle: escapeHtml(subtitleRaw || existing.subtitle || "A special moment"),
          stampIcon: iconRaw,
          quote: textareaToHtmlBreaks(quoteRaw, existing.quote),
          quoteSign: escapeHtml(quoteSignRaw || existing.quoteSign || "—— 珍藏的時刻"),
          note: textareaToHtmlBreaks(noteRaw, existing.note),
          noteSign: escapeHtml(noteSignRaw || existing.noteSign || "—— 寫給這一天"),
          timerConfig: savedTimerConfig,
          milestoneMode: milestoneRaw,
          pinned: pinnedVal,
          category: categoryVal,
          cardBgImageId: validBgId,
          frontCardEnabled: savedFrontEnabled,
          frontFields: savedFrontFields
        };

        await shell.db.put("anniversaries", updatedCard);
        rawCards = rawCards.map((c) => (Number(c.id) === Number(editingCardId) ? updatedCard : c));
        cards = getFilteredSortedCards(rawCards, sortMode, isReordering);
        renderCards();
        const targetId = editingCardId;
        closeEditorModal();

        const updatedIdx = cards.findIndex((c) => Number(c.id) === Number(targetId));
        if (updatedIdx >= 0) goToScreenIndex(updatedIdx);
      }
    });

    const onEsc = (e) => {
      if (e.key === "Escape") {
        if (jumpModal.classList.contains("active")) {
          closeJumpModal();
          return;
        }
        setNavOpen(false);
        setActionOpen(false);
        if (pageSettingsModal.classList.contains("active")) closePageSettingsModal();
        if (editorModal.classList.contains("active")) closeEditorModal();
      }
    };
    document.addEventListener("keydown", onEsc);
    cleanupFns.push(() => document.removeEventListener("keydown", onEsc));
  }

  function unmount() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (flipResizeObserver) {
      flipResizeObserver.disconnect();
      flipResizeObserver = null;
    }
    cleanupFns.forEach((fn) => {
      try { fn(); } catch (_) {}
    });
    cleanupFns = [];
    activeRouteHandler = null;
    activeBeforeLeaveHandler = null;
  }

  let activeRouteHandler = null;
  window.AppShell.registerPage(
    "anniv",
    {
      async mount(container, shell, opts) {
        await mount(container, shell, opts);
      },
      unmount,
      async beforeLeave() {
        if (typeof activeBeforeLeaveHandler === "function") {
          return await activeBeforeLeaveHandler();
        }
        return true;
      },
      onRouteTarget(subTarget) {
        if (typeof activeRouteHandler === "function") {
          activeRouteHandler(subTarget);
        }
      }
    },
    {
      stores: ["anniversaries"],
      kvKeys: [
        "annivSortMode",
        "annivVisibleCategories",
        "annivPageSettings"
      ]
    }
  );
})();
