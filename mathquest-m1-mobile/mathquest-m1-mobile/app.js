/* MathQuest M.1 — Main Application Engine (Offline-ready, Classic Script) */
(function () {
  "use strict";

  const ART = window.MQ_ART;
  const LESSONS = window.MQ_LESSONS;
  const GUIDES = window.MQ_GUIDES || {};
  const WHITEBOARD = window.MQ_WHITEBOARD || {};
  const EXAMS = window.MQ_EXAMS;

  const STORAGE_KEY = "mathquest_m1_state_v1";
  const BACKUP_PREFIX = "MQ1BAK:";
  const BG_THEMES = [
    { id: "mint", label: "มิ้นต์" },
    { id: "pastel", label: "พาสเทล" },
    { id: "ocean", label: "ทะเล" },
    { id: "peach", label: "พีช" }
  ];
  const AUTO_XP_RATE = { easy: 60, medium: 110, hard: 180 };
  const PRAISE_PHRASES = [
    "เก่งสุดยอด!",
    "เฉียบขาด!",
    "ไวปานสายฟ้า!",
    "แม่นยำ 100%!",
    "ตัวท็อปมาเอง!",
    "ปรบมือรัวๆ!"
  ];
  const BADGES_DEF = [
    { id: "first_step", icon: "🌱", name: "ก้าวแรกนักคณิต", desc: "เรียนติวทีละขั้นจบอย่างน้อย 1 บท" },
    { id: "half_way", icon: "⚡", name: "ครึ่งทางสู่ม.1", desc: "ผ่านบทเรียนครบ 4 วัน" },
    { id: "all_8_days", icon: "👑", name: "พิชิตครบทุกบท!", desc: "ผ่านติว + ข้อสอบครบทุกบท (ทำไปเรื่อยๆ ตามจังหวะของหนู)" },
    { id: "shortcut_master", icon: "📘", name: "เจ้าแห่งสูตรลัด", desc: "เล่นคิดเลขไวสายฟ้าได้ 80% ขึ้นไป" },
    { id: "bug_zapper", icon: "👾", name: "ตาเหยี่ยวไร้ที่ติ", desc: "ปราบมอนสเตอร์จุดพลาดชนะ 3 รอบ" },
    { id: "step_builder", icon: "🧩", name: "จอมวางแผนวิธีคิด", desc: "ต่อจิ๊กซอว์วิธีคิดชนะ 3 รอบ" },
    { id: "speed_runner", icon: "🏁", name: "นักคิดสายฟ้า 60 วิ", desc: "ทำคะแนนศึกคิดเลขไวได้ 8 ข้อขึ้นไป" },
    { id: "mock_pass", icon: "🏆", name: "ผ่านสนามสอบจำลอง!", desc: "สอบจำลอง ชุด A หรือ B ได้ 49/70 ขึ้นไป" },
    { id: "mock_ace", icon: "💎", name: "เซียน Change Plus!", desc: "สอบจำลอง ชุด A หรือ B ได้ 60/70 ขึ้นไป" },
    { id: "streak_3", icon: "🔥", name: "วินัยไฟลุก 3 วัน", desc: "ทำภารกิจครบ 3 วันติดต่อกัน" },
    { id: "duel_champ", icon: "⚔️", name: "แชมป์ดวลคณิต", desc: "ชนะดวลคู่แข่งครบ 3 ครั้ง" },
    { id: "tier_master", icon: "🎓", name: "ผู้พิชิตข้อสอบระดับสูง", desc: "ผ่านระดับกลางหรือระดับเซียน" }
  ];
  const STICKERS_DEF = [
    { day: 0, icon: "🌱", name: "น้องต้นกล้าสูตรคูณ", bg: "linear-gradient(135deg,#dcfce7,#fef9c3)" },
    { day: 1, icon: "🔎", name: "นักสืบตัวประกอบ", bg: "linear-gradient(135deg,#dbeafe,#ccfbf1)" },
    { day: 2, icon: "🍕", name: "เชฟเศษส่วนจิ๋ว", bg: "linear-gradient(135deg,#ffedd5,#fef3c7)" },
    { day: 3, icon: "🔗", name: "ผู้เชื่อม ห.ร.ม.", bg: "linear-gradient(135deg,#e0e7ff,#dbeafe)" },
    { day: 4, icon: "💯", name: "สายฟ้าเปอร์เซ็นต์", bg: "linear-gradient(135deg,#fce7f3,#fef3c7)" },
    { day: 5, icon: "⚖️", name: "ตาชั่งอัตราส่วน", bg: "linear-gradient(135deg,#ccfbf1,#e0f2fe)" },
    { day: 6, icon: "🐓", name: "คู่ซี้หัว–ขา", bg: "linear-gradient(135deg,#fef3c7,#ffedd5)" },
    { day: 7, icon: "📐", name: "ช่างวาดเรขาคณิต", bg: "linear-gradient(135deg,#e0f2fe,#ede9fe)" },
    { day: 8, icon: "🏆", name: "ดาวเด่นตอนที่ 3", bg: "linear-gradient(135deg,#fef9c3,#fde68a)" },
    { day: 9, icon: "➕", name: "เครื่องคิดเลขเดินได้", bg: "linear-gradient(135deg,#dcfce7,#dbeafe)" },
    { day: 10, icon: "🧭", name: "นักสำรวจแผนผัง", bg: "linear-gradient(135deg,#cffafe,#dcfce7)" },
    { day: 11, icon: "⏰", name: "เจ้าเวลาสุดเป๊ะ", bg: "linear-gradient(135deg,#ede9fe,#dbeafe)" },
    { day: 12, icon: "📊", name: "กราฟสายชิล", bg: "linear-gradient(135deg,#fce7f3,#e0e7ff)" },
    { day: 13, icon: "🎯", name: "จอมย้ายข้างสมการ", bg: "linear-gradient(135deg,#ffedd5,#fee2e2)" },
    { day: 14, icon: "🧪", name: "เซียนชั่ง–ตวง", bg: "linear-gradient(135deg,#ccfbf1,#dcfce7)" }
  ];
  const EXAM_MATCH_MAP = {
    0: { badge: "🌱 พื้นฐานใช้ทุกข้อในสนามจริง", part: "พื้นฐานทุกตอน", note: "ใช้คิดเลขเร็วและแปลคำโจทย์ได้ครบทั้งตอนที่ 1, 2 และ 3" },
    1: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1 (ข้อละ 1 คะแนน)", part: "ตอนที่ 1", note: "ออกบ่อยเรื่องตัวประกอบ จำนวนเฉพาะ และค่าประมาณ" },
    2: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–2", part: "ตอนที่ 1–2", note: "ออกทั้งคิดเลขเร็วและโจทย์ตัดทอนเศษส่วน–ทศนิยม" },
    3: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 2 (ข้อละ 2 คะแนน)", part: "ตอนที่ 2", note: "แนวจัดถุงเท่ากัน ระฆังตีพร้อมกัน และหารเหลือเศษ" },
    4: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 2 (ข้อละ 2 คะแนน)", part: "ตอนที่ 2", note: "แนวลดราคา กำไร–ขาดทุน และขายต่อเป็นทอดๆ" },
    5: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 2 (ข้อละ 2 คะแนน)", part: "ตอนที่ 2", note: "แนวแบ่งสัดส่วน ย้ายเงินเท่ากัน และของที่เหลือ" },
    6: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 2 (ข้อละ 2 คะแนน)", part: "ตอนที่ 2", note: "แนวโจทย์อายุ และโจทย์นับหัว–ขา / เหรียญ 5 กับ 10" },
    7: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–3", part: "ตอนที่ 1–3", note: "ออกทั้งมุมเส้นขนาน พื้นที่รูปประกอบ และปริมาตร" },
    8: { badge: "🏆 เหมือนข้อสอบจริง ตอนที่ 3 (ข้อละ 3 คะแนน)", part: "ตอนที่ 3", note: "ข้อคะแนนใหญ่! แนวรูปกลีบ อนุกรม และการคิดวิเคราะห์" },
    9: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1 (ข้อละ 1 คะแนน)", part: "ตอนที่ 1", note: "แนวลำดับการคิดเลข และทริกจับคู่คูณหารให้ไว" },
    10: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–2", part: "ตอนที่ 1–2", note: "แนวเข็มทิศ 8 ทิศ และอ่านระยะจริงจากมาตราส่วน" },
    11: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–2", part: "ตอนที่ 1–2", note: "แนวบวกลบเวลาข้ามเที่ยงคืน และนับวันในสัปดาห์" },
    12: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–2", part: "ตอนที่ 1–2", note: "แนวค่าเฉลี่ย แผนภูมิวงกลม และโอกาสของเหตุการณ์" },
    13: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 2–3", part: "ตอนที่ 2–3", note: "แนวตั้งสมการย้ายข้าง และอสมการหาจำนวนที่มากสุด/น้อยสุด" },
    14: { badge: "🎯 เหมือนข้อสอบจริง ตอนที่ 1–2", part: "ตอนที่ 1–2", note: "แนวแปลงหน่วยน้ำหนัก ปริมาตร ลิตร–มล. และขีด–กก." }
  };
  const LEVELS_DEF = [
    { lv: 1, title: "มือใหม่คณิต", minXp: 0 },
    { lv: 2, title: "นักสืบตัวประกอบ", minXp: 150 },
    { lv: 3, title: "จอมตัดทอน", minXp: 350 },
    { lv: 4, title: "ผู้เชี่ยวชาญ ห.ร.ม.", minXp: 650 },
    { lv: 5, title: "เจ้าแห่งร้อยละ", minXp: 1000 },
    { lv: 6, title: "จอมวางแผนกล่องแท่ง", minXp: 1450 },
    { lv: 7, title: "อัจฉริยะเรขาคณิต", minXp: 2000 },
    { lv: 8, title: "ตำนานคณิต ม.1", minXp: 2650 },
    { lv: 9, title: "ปรมาจารย์สูตรลัด", minXp: 3400 },
    { lv: 10, title: "เทพเจ้าคณิต ม.1", minXp: 4300 }
  ];

  const TABS = [
    { id: "coach", icon: "🧭", short: "ติว", label: "🧭 ติวทีละขั้น" },
    { id: "formulas", icon: "📘", short: "สูตรลัด", label: "📘 สูตรลัด & คิดไว" },
    { id: "quiz", icon: "📝", short: "ข้อสอบ", label: "📝 ข้อสอบ & สนามจริง" },
    { id: "games", icon: "🎮", short: "เกม", label: "🎮 เกมคณิตสนุกๆ" },
    { id: "badges", icon: "🏆", short: "รางวัล", label: "🏆 คู่แข่ง & รางวัล" },
    { id: "profile", icon: "👤", short: "โปรไฟล์", label: "👤 โปรไฟล์ & ภารกิจ" }
  ];

  /* ===== Utilities ===== */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function getLocalDateKey(d) {
    const dt = d || new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(key) {
    if (!key) return null;
    const p = String(key).split("-").map(Number);
    if (p.length !== 3 || p.some(isNaN)) return null;
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getLocalDateKey(d);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    if (hh > 0) return `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  /* ===== Smart Math Answer Normalizer & Checker ===== */
  function normalizeMathText(raw) {
    let s = String(raw == null ? "" : raw).trim();
    // Convert Thai digits if any
    const thDigits = "๐๑๒๓๔๕๖๗๘๙";
    for (let i = 0; i < 10; i++) s = s.replace(new RegExp(thDigits[i], "g"), String(i));
    s = s.replace(/,/g, "")
      .replace(/−/g, "-")
      .replace(/÷/g, "/")
      .replace(/°/g, "")
      .replace(/%/g, "")
      .replace(/:/g, ".")
      .replace(/น\.$/g, "")
      .replace(/^ทิศ\s*/g, "")
      .replace(/^วัน\s*/g, "")
      .replace(/(ตร\.ซม\.|ตร\.นิ้ว|ตร\.ม\.|ลบ\.ม\.|ลบ\.ซม\.|เซนติเมตร|ตารางเซนติเมตร|ตารางนิ้ว|ลูกบาศก์เมตร|กิโลเมตร|กิโลกรัม|มิลลิลิตร|เมตร|วินาที|นาที|ชั่วโมง|องศา|เปอร์เซ็นต์|ร้อยละ|บาท|ปี|ชาม|ตัว|คน|คัน|ตัน|ข้อ|รูป|ลูก|ชิ้น|เส้น|ถุง|ผล|หน้า|ผืน|เหรียญ|ดวง|เกวียน|ถัง|ลิตร|มล\.|กก\.|ขีด|กรัม|กม\.|ม\.|ซม\.|นิ้ว|ก\.)/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return s;
  }

  function parseMathValue(raw) {
    const s = normalizeMathText(raw);
    if (!s) return NaN;
    // Mixed number e.g. "2 1/10"
    let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const whole = parseFloat(m[1]);
      const num = parseFloat(m[2]);
      const den = parseFloat(m[3]);
      if (den === 0) return NaN;
      return whole < 0 ? whole - num / den : whole + num / den;
    }
    // Simple fraction e.g. "16/15"
    m = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
    if (m) {
      const den = parseFloat(m[2]);
      if (den === 0) return NaN;
      return parseFloat(m[1]) / den;
    }
    // Plain number
    if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);
    // Extract trailing number after "=" e.g. "13 × 6 = 78"
    if (s.includes("=")) {
      const after = s.split("=").pop().trim();
      return parseMathValue(after);
    }
    return NaN;
  }

  function checkMathAnswer(userInput, targetOrAccept) {
    const cleaned = normalizeMathText(userInput);
    if (!cleaned) return false;
    const accepts = Array.isArray(targetOrAccept) ? targetOrAccept : [targetOrAccept];
    for (let i = 0; i < accepts.length; i++) {
      const acc = normalizeMathText(accepts[i]);
      if (cleaned === acc) return true;
    }
    const uv = parseMathValue(cleaned);
    if (!Number.isNaN(uv)) {
      for (let i = 0; i < accepts.length; i++) {
        const av = parseMathValue(accepts[i]);
        if (!Number.isNaN(av) && Math.abs(uv - av) < 1e-6) return true;
      }
    }
    return false;
  }

  /* ===== State & Storage ===== */
  let memoryStore = null;
  let storageOk = true;

  function defaultRewards() {
    return [
      { id: "rw_icecream", icon: "🍦", title: "กินไอศกรีม 1 ถ้วย", cost: 60 },
      { id: "rw_screen", icon: "📱", title: "เล่นเกม/ดูการ์ตูนเพิ่ม 30 นาที", cost: 90 },
      { id: "rw_dinner", icon: "🍕", title: "เลือกเมนูมื้อเย็นตามใจ", cost: 160 },
      { id: "rw_movie", icon: "🎬", title: "ดูหนังกับครอบครัว", cost: 320 },
      { id: "rw_gift", icon: "🎁", title: "ของขวัญรางวัลใหญ่สอบเข้า ม.1", cost: 550 }
    ];
  }

  function starterRivals() {
    const today = getLocalDateKey();
    return [
      { id: "rv_mint", name: "น้องมิ้นต์ (ป.6)", avatar: "🐱", type: "auto", difficulty: "easy", xp: 140, streak: 2, lastAutoDate: today },
      { id: "rv_beam", name: "พี่บีม (สายสปีด)", avatar: "🐯", type: "auto", difficulty: "medium", xp: 340, streak: 5, lastAutoDate: today },
      { id: "rv_boss", name: "แชมป์ Change Plus", avatar: "🦁", type: "auto", difficulty: "hard", xp: 680, streak: 9, lastAutoDate: today }
    ];
  }

  function defaultDailyXpLog(today) {
    return { date: today || getLocalDateKey(), gameCount: 0, games: {}, blitzCount: 0, duelRivals: [], warmupDone: false };
  }

  function defaultState() {
    const days = {};
    LESSONS.DAYS_DATA.forEach(d => {
      days[d.day] = { chatDone: false, quizBest: 0, quizPassed: false, gameDone: false };
    });
    return {
      buddyId: "einstein",
      currentDay: 0,
      coachMode: "learn",
      warmupIdx: 0,
      activeTab: "coach",
      soundOn: true,
      calmMode: true,
      theme: "light",
      bgTheme: "mint",
      reminderTime: "18:30",
      xp: 0,
      coins: 0,
      level: 1,
      rewards: defaultRewards(),
      redeemedCoupons: [],
      unlockedBuddies: [],
      ownedAvatarItems: [],
      avatarConfig: ART.defaultAvatarConfig(),
      playerId: "m_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
      playerName: "นักคณิตคนเก่ง",
      duelWins: 0,
      rivals: starterRivals(),
      online: { enabled: false, dbUrl: "", roomCode: "", members: [], lastSyncAt: 0 },
      days: days,
      claimedBadges: [],
      certificates: [],
      tier2Passed: false,
      tier2Best: 0,
      tier3Passed: false,
      tier3Best: 0,
      bookExamBest: { 1: 0, 2: 0, 3: 0 },
      bookExamPassed: { 1: false, 2: false, 3: false },
      mockBest: { A: null, B: null },
      mockDrafts: { A: null, B: null },
      mockHistory: [],
      mistakeBook: [],
      gameStats: { stepWins: 0, matchWins: 0, monsterWins: 0, speedBest: 0 },
      blitzStats: { bestPct: 0, bestAvgSec: null, gamesPlayed: 0 },
      dailyQuest: { date: getLocalDateKey(), coach: false, formulaQuiz: false, game: false, bonusClaimed: false, flipsToday: 0 },
      dailyXpLog: defaultDailyXpLog(),
      streak: { count: 0, best: 0, lastCompletedDate: null, historyDates: [] }
    };
  }

  function ensureDaily(st) {
    const today = getLocalDateKey();
    if (!st.dailyQuest || st.dailyQuest.date !== today) {
      st.dailyQuest = { date: today, coach: false, formulaQuiz: false, game: false, bonusClaimed: false, flipsToday: 0 };
      st.warmupIdx = Math.floor(Math.random() * LESSONS.DAILY_WARMUPS.length);
    }
    if (!st.dailyXpLog || st.dailyXpLog.date !== today) {
      st.dailyXpLog = defaultDailyXpLog(today);
    }
    if (!st.streak) st.streak = { count: 0, best: 0, lastCompletedDate: null, historyDates: [] };
    if (!Array.isArray(st.streak.historyDates)) st.streak.historyDates = [];
    const yest = getYesterdayKey();
    if (st.streak.lastCompletedDate && st.streak.lastCompletedDate !== today && st.streak.lastCompletedDate !== yest) {
      st.streak.count = 0;
    }
    // Auto rivals drift
    const todayDate = parseDateKey(today);
    (st.rivals || []).forEach(r => {
      if (r.type === "auto") {
        const lastDate = parseDateKey(r.lastAutoDate || today);
        let diff = 0;
        if (todayDate && lastDate) diff = Math.min(7, Math.max(0, Math.round((todayDate - lastDate) / 86400000)));
        if (diff > 0) {
          r.xp = (Number(r.xp) || 0) + diff * (AUTO_XP_RATE[r.difficulty] || 100);
          r.streak = (Number(r.streak) || 0) + diff;
          r.lastAutoDate = today;
        }
      }
    });
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const base = defaultState();
        const merged = {
          ...base,
          ...parsed,
          days: { ...base.days, ...(parsed.days || {}) },
          gameStats: { ...base.gameStats, ...(parsed.gameStats || {}) },
          blitzStats: { ...base.blitzStats, ...(parsed.blitzStats || {}) },
          mockBest: { ...base.mockBest, ...(parsed.mockBest || {}) },
          mockDrafts: { ...base.mockDrafts, ...(parsed.mockDrafts || {}) },
          bookExamBest: { ...base.bookExamBest, ...(parsed.bookExamBest || {}) },
          bookExamPassed: { ...base.bookExamPassed, ...(parsed.bookExamPassed || {}) },
          online: {
            ...base.online,
            ...(parsed.online || {}),
            members: Array.isArray(parsed.online && parsed.online.members) ? parsed.online.members : []
          },
          dailyQuest: { ...base.dailyQuest, ...(parsed.dailyQuest || {}) },
          dailyXpLog: { ...base.dailyXpLog, ...(parsed.dailyXpLog || {}) },
          streak: { ...base.streak, ...(parsed.streak || {}) }
        };
        merged.calmMode = parsed.calmMode !== undefined ? !!parsed.calmMode : true;
        merged.mistakeBook = Array.isArray(parsed.mistakeBook) ? parsed.mistakeBook : [];
        merged.avatarConfig = ART.normalizeAvatarConfig(merged.avatarConfig);
        LESSONS.DAYS_DATA.forEach(d => {
          if (!merged.days[d.day]) merged.days[d.day] = { chatDone: false, quizBest: 0, quizPassed: false, gameDone: false };
        });
        ensureDaily(merged);
        return merged;
      }
    } catch (e) { /* ignore */ }
    const fb = memoryStore || defaultState();
    ensureDaily(fb);
    return fb;
  }

  let state = loadState();

  function getUnlockedBadges() {
    const s = new Set();
    const vals = Object.values(state.days || {});
    if (vals.some(d => d.chatDone)) s.add("first_step");
    if (vals.filter(d => d.chatDone).length >= 4) s.add("half_way");
    if (vals.filter(d => d.chatDone && d.quizPassed).length >= LESSONS.DAYS_DATA.length) s.add("all_8_days");
    if ((state.blitzStats && state.blitzStats.bestPct) >= 80) s.add("shortcut_master");
    if ((state.gameStats && state.gameStats.monsterWins) >= 3) s.add("bug_zapper");
    if ((state.gameStats && state.gameStats.stepWins) >= 3) s.add("step_builder");
    if ((state.gameStats && state.gameStats.speedBest) >= 8) s.add("speed_runner");
    if ((state.mockBest.A !== null && state.mockBest.A >= 49) || (state.mockBest.B !== null && state.mockBest.B >= 49)) s.add("mock_pass");
    if ((state.mockBest.A !== null && state.mockBest.A >= 60) || (state.mockBest.B !== null && state.mockBest.B >= 60)) s.add("mock_ace");
    if ((state.streak && state.streak.best) >= 3) s.add("streak_3");
    if ((state.duelWins || 0) >= 3) s.add("duel_champ");
    if (state.tier2Passed || state.tier3Passed) s.add("tier_master");
    return s;
  }

  function claimNewBadgeRewards() {
    const unlocked = getUnlockedBadges();
    if (!Array.isArray(state.claimedBadges)) state.claimedBadges = [];
    const newOnes = [];
    unlocked.forEach(id => {
      if (!state.claimedBadges.includes(id)) {
        state.claimedBadges.push(id);
        state.coins = (state.coins || 0) + 15;
        const b = BADGES_DEF.find(x => x.id === id);
        if (b) newOnes.push(`${b.icon} ${b.name}`);
      }
    });
    if (newOnes.length > 0 && ui) {
      ui.badgeBonusBanner = `🏅 ปลดล็อกเหรียญใหม่: ${newOnes.join(", ")} (+${newOnes.length * 15} 🪙)!`;
    }
  }

  function saveState() {
    try { if (state && uiReady) claimNewBadgeRewards(); } catch (e) { /* ignore */ }
    memoryStore = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageOk = true;
    } catch (e) {
      storageOk = false;
    }
  }

  function applyTheme() {
    const isDark = state.theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.setAttribute("data-bg", state.bgTheme || "mint");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#0f172a" : "#0d9488");
  }
  applyTheme();

  /* ===== Audio & Overlays ===== */
  let praiseTimerId = null;
  function playPraiseChime() {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.25);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.28);
      });
    } catch (e) { /* ignore */ }
  }

  function hidePraiseOverlay() {
    if (praiseTimerId !== null) { clearTimeout(praiseTimerId); praiseTimerId = null; }
    const ov = document.getElementById("praise-overlay");
    if (ov) ov.classList.remove("show");
  }

  function showPraiseOverlay(title, subTh) {
    playPraiseChime();
    const ov = document.getElementById("praise-overlay");
    if (!ov) return;
    if (praiseTimerId !== null) clearTimeout(praiseTimerId);
    ov.innerHTML = `
      <div class="praise-modal">
        ${ART.renderPraiseMascotSvg()}
        <div class="text-lg font-bold text-primary" style="margin-top:4px;">👏 ${escapeHtml(title)}</div>
        ${subTh ? `<div class="text-xs font-semibold text-muted" style="margin-top:4px;">${escapeHtml(subTh)}</div>` : ""}
        <div class="text-xs text-muted" style="margin-top:8px;">(แตะเพื่อปิด)</div>
      </div>
    `;
    ov.classList.add("show");
    praiseTimerId = setTimeout(hidePraiseOverlay, 2600);
  }

  /* ===== Progression Helpers ===== */
  function calmLabel(s) {
    return String(s || "").replace(/\bDay\s+(\d+)/gi, "บทที่ $1");
  }
  function getDayData(n) {
    return LESSONS.DAYS_DATA.find(d => d.day === Number(n)) || LESSONS.DAYS_DATA[0];
  }
  function getBuddy() {
    return LESSONS.BUDDIES.find(b => b.id === state.buddyId) || LESSONS.BUDDIES[0];
  }
  function getAvailableBuddies() {
    const owned = new Set(state.unlockedBuddies || []);
    return LESSONS.BUDDIES.filter(b => !b.shopCost || owned.has(b.id));
  }
  function calcLevel(xp) {
    let cur = LEVELS_DEF[0];
    for (let i = 0; i < LEVELS_DEF.length; i++) {
      if (xp >= LEVELS_DEF[i].minXp) cur = LEVELS_DEF[i];
    }
    const idx = LEVELS_DEF.indexOf(cur);
    const next = LEVELS_DEF[idx + 1] || null;
    const pct = next ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100)) : 100;
    return { ...cur, next, pct };
  }
  function getDifficultyTier(lv) {
    if (lv >= 7) return { tier: 3, label: "ระดับเซียน", badgeClass: "soft-error" };
    if (lv >= 4) return { tier: 2, label: "ระดับกลาง", badgeClass: "soft-warning" };
    return { tier: 1, label: "พื้นฐาน", badgeClass: "soft-success" };
  }
  function calcStars() {
    let s = 0;
    Object.values(state.days || {}).forEach(d => {
      if (d.chatDone) s++;
      if (d.quizPassed) s++;
      if (d.gameDone) s++;
    });
    return s;
  }
  function awardXP(amount, coinBonus) {
    const oldLv = calcLevel(state.xp).lv;
    state.xp = (state.xp || 0) + amount;
    const addCoins = coinBonus !== undefined ? coinBonus : Math.round(amount / 2);
    state.coins = (state.coins || 0) + addCoins;
    const newInfo = calcLevel(state.xp);
    if (newInfo.lv > oldLv) {
      state.level = Math.max(state.level || 1, newInfo.lv);
      state.coins += 40;
      ui.levelUpInfo = { lv: newInfo.lv, title: newInfo.title, coins: 40 };
      showPraiseOverlay(`LEVEL UP! Lv.${newInfo.lv}`, `${newInfo.title} (+40 🪙)`);
    }
    scheduleOnlineSync();
  }
  function markDailyQuest(type) {
    ensureDaily(state);
    const today = getLocalDateKey();
    const yest = getYesterdayKey();
    let streakAdded = false;
    if (state.streak.lastCompletedDate !== today) {
      if (state.streak.lastCompletedDate === yest) state.streak.count++;
      else state.streak.count = 1;
      state.streak.lastCompletedDate = today;
      state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
      if (!state.streak.historyDates.includes(today)) state.streak.historyDates.push(today);
      streakAdded = true;
    }
    if (state.dailyQuest[type]) {
      if (streakAdded) saveState();
      return;
    }
    state.dailyQuest[type] = true;
    const q = state.dailyQuest;
    if (q.coach && q.formulaQuiz && q.game && !q.bonusClaimed) {
      q.bonusClaimed = true;
      awardXP(50, 30);
      showPraiseOverlay("จบภารกิจครบทั้ง 3 อย่าง!", "โบนัสพิเศษ +50 XP • +30 🪙 • เก่งมากเลย!");
    } else if (streakAdded) {
      showPraiseOverlay("ต่อสตรีคสำเร็จ! 🔥", "วันนี้ฝึกแค่นี้ก็เก่งแล้ว ค่อยๆ ไปต่อได้ตามสบายนะ");
    }
  }
  function getLeaderboard() {
    const me = { id: state.playerId, name: state.playerName || "หนู (You)", avatar: "🐰", isSelf: true, xp: state.xp || 0, streak: (state.streak && state.streak.count) || 0, type: "self" };
    const others = (state.rivals || []).map(r => ({ ...r, isSelf: false }));
    const onlineOthers = (state.online && state.online.enabled && Array.isArray(state.online.members))
      ? state.online.members.map(m => ({ ...m, isSelf: false, type: "online" }))
      : [];
    return [me, ...others, ...onlineOthers].sort((a, b) => (Number(b.xp) || 0) - (Number(a.xp) || 0));
  }
  function getMyRankSummary() {
    const lb = getLeaderboard();
    const idx = lb.findIndex(x => x.isSelf);
    const ahead = idx > 0 ? lb[idx - 1] : null;
    return {
      rank: idx + 1,
      total: lb.length,
      hint: ahead ? `ห่างอันดับ #${idx} อีก ${ahead.xp - state.xp} XP` : "ยอดเยี่ยม! ครองอันดับ #1!"
    };
  }

  /* ===== UI State ===== */
  function addMistakeItem({ dayRef, prompt, options, answerIdx, answer, explain }) {
    const cleanPrompt = String(prompt || "").trim();
    const opts = Array.isArray(options) ? options.map(o => String(o)) : [];
    const ansIdx = Number(answerIdx);
    if (!cleanPrompt || opts.length < 2 || isNaN(ansIdx) || ansIdx < 0 || ansIdx >= opts.length) return;
    if (!Array.isArray(state.mistakeBook)) state.mistakeBook = [];
    const existingIdx = state.mistakeBook.findIndex(it => String(it.prompt || "").trim() === cleanPrompt);
    const ansText = answer !== undefined && answer !== null && String(answer).trim() !== "" ? String(answer) : opts[ansIdx];
    const explainText = String(explain || "ค่อยๆ ลองทบทวนขั้นตอนแล้วทำใหม่อีกครั้งนะ!");
    const dRef = (dayRef !== undefined && dayRef !== null && !isNaN(Number(dayRef))) ? Number(dayRef) : state.currentDay;
    if (existingIdx >= 0) {
      const existing = state.mistakeBook.splice(existingIdx, 1)[0];
      existing.tries = (existing.tries || 1) + 1;
      existing.options = opts;
      existing.answerIdx = ansIdx;
      existing.answer = ansText;
      existing.explain = explainText;
      existing.dayRef = dRef;
      state.mistakeBook.unshift(existing);
    } else {
      state.mistakeBook.unshift({
        id: "mk_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        dayRef: dRef,
        prompt: cleanPrompt,
        options: opts,
        answerIdx: ansIdx,
        answer: ansText,
        explain: explainText,
        tries: 1,
        savedAt: getLocalDateKey()
      });
    }
    if (state.mistakeBook.length > 30) state.mistakeBook = state.mistakeBook.slice(0, 30);
    saveState();
  }

  function renderMistakeBookPanel() {
    const list = Array.isArray(state.mistakeBook) ? state.mistakeBook : [];
    if (list.length === 0) {
      return `
        <div class="subcard stack-md text-center animate-pop" style="padding:28px 18px;">
          <div class="text-3xl">🎉📒</div>
          <div class="text-lg font-bold text-primary">เยี่ยมมาก! ตอนนี้ไม่มีข้อค้างในสมุดทวนเลย</div>
          <div class="text-xs text-muted">เวลาทำโจทย์แล้วพลาดระบบจะเก็บไว้ให้ทวนตรงนี้แบบสบายๆ ไม่จับเวลาครับ</div>
          <div class="flex-wrap" style="justify-content:center;">
            <button data-action="set-quiz-mode" data-mode="daily" class="tap-btn btn-primary">📝 ไปทำข้อสอบประจำบท</button>
            <button data-action="set-tab" data-tab="coach" class="tap-btn btn-card">🧭 กลับหน้าติวทีละขั้น</button>
          </div>
        </div>
      `;
    }
    const pos = ((ui.mistakeIdx || 0) % list.length + list.length) % list.length;
    const item = list[pos];
    const picked = ui.mistakePicked;
    const isAnswered = picked !== null && picked !== undefined;
    const isRight = isAnswered && picked === item.answerIdx;

    return `
      <div class="stack-md animate-pop">
        <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
          <div>
            <div class="text-base font-bold">📒 สมุดทวนข้อที่เคยพลาด (ไม่จับเวลา!)</div>
            <div class="text-xs text-muted">ค่อยๆ ลองแก้มือทีละข้อ ถ้าตอบถูกจะลบออกและได้ +10 XP • +5 🪙</div>
          </div>
          <span class="badge-pill soft-warning border-soft-warning tabular">ข้อที่ ${pos + 1} / ${list.length} • บทที่ ${item.dayRef}</span>
        </div>

        <div class="subcard stack-md">
          <div class="flex-between" style="align-items:flex-start;gap:8px;">
            <div class="text-base font-bold" style="line-height:1.5;">${escapeHtml(item.prompt)}</div>
            <button data-action="speak-thai" data-text="${escapeHtml(item.prompt)}" class="speak-mini-btn">🔊 ฟัง</button>
          </div>

          <div class="grid-2">
            ${item.options.map((opt, oIdx) => {
              let cls = "";
              if (isAnswered) {
                if (oIdx === item.answerIdx) cls = "soft-success border-soft-success font-bold";
                else if (picked === oIdx) cls = "soft-tryagain";
              }
              return `<button data-action="pick-mistake" data-o="${oIdx}" ${isAnswered ? "disabled" : ""} class="choice-btn ${cls}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>

          ${isAnswered ? `
            <div class="subcard animate-pop ${isRight ? "soft-success border-soft-success" : "soft-tryagain"} stack-xs">
              <div class="text-sm font-bold">${isRight
                ? "✅ แก้มือสำเร็จ! ลบออกจากสมุดทวนแล้ว (+10 XP • +5 🪙)"
                : `💛 ไม่เป็นไรเลย! คำตอบคือ ${escapeHtml(item.answer)} — ${escapeHtml(item.explain)}`}</div>
              ${isRight && item.explain ? `<div class="text-xs">💡 ทริกจำไว: ${escapeHtml(item.explain)}</div>` : ""}
            </div>
            <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
              <button data-action="go-day-learn" data-day="${item.dayRef}" class="tap-pill btn-card">📖 กลับไปดูบทที่ ${item.dayRef}</button>
              <button data-action="next-mistake" class="tap-btn btn-primary">${isRight ? "ข้อถัดไป ➡️" : "ลองดูข้อถัดไป ➡️"}</button>
            </div>
          ` : `
            <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
              <button data-action="go-day-learn" data-day="${item.dayRef}" class="tap-pill btn-card">📖 ทบทวนเนื้อหาบทที่ ${item.dayRef}</button>
              <button data-action="next-mistake" class="tap-pill btn-card">ข้ามไปดูข้ออื่นก่อน ➡️</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  const ui = {
    showHeaderSettings: false,
    hideTodayCard: false,
    levelUpInfo: null,
    badgeBonusBanner: null,
    // Coach Tab
    showAllDays: false,
    wbStep: 999,
    wbAuto: false,
    wbSpeedMs: 5000,
    wbVoiceMsg: "",
    guideCheckPicked: null,
    guideReadDays: {},
    // Chapter 0 Times-Table & Basics Studio
    ttTab: "table", // "table" | "drill" | "cheats"
    ttMother: 7,    // 2..12 | "tricky"
    ttDrillScope: "all", // "mother" | "all" | "tricky"
    ttDrill: null,
    chatStep: 0,
    chatLog: [],
    chatCoachMsg: null,
    chatInput: "",
    chatHintShown: false,
    chatHelpStage: 0,
    chatChoicesShown: false,
    chatChoices: null,
    lastChatXpNote: "",
    // Formulas Tab
    posterMode: "day",
    flippedCards: {},
    blitzMode: "cards", // "cards" | "blitz"
    blitzScope: "all",
    blitzLimitSec: 0,
    blitzGame: null,
    // Quiz & Mock Exam Tab
    quizMode: "mockA", // "mockA" | "mockB" | "daily" | "tier2" | "tier3" | "levelup" | "mistakes"
    mistakeIdx: 0,
    mistakePicked: null,
    mistakeResolved: false,
    dailyInputStyle: "fill", // "fill" | "choice"
    quizAnswers: {},
    quizSubmitted: false,
    lastQuizXpNote: "",
    mock: null, // active mock exam state
    levelExam: null,
    // Games Tab
    gameType: "match", // "match" | "monster" | "step" | "speed"
    gameScope: "day",
    match: null,
    monster: null,
    stepGame: null,
    speedGame: null,
    // Badges / Shop Tab
    badgesSubTab: "stats",
    shopAvatarCat: "outfit",
    shopMsg: "",
    duel: null,
    showRewardEditor: false,
    newRewardIcon: "🍦",
    newRewardTitle: "",
    newRewardCost: "100",
    newRivalName: "",
    newRivalDiff: "medium",
    addRivalMsg: "",
    onlineDbDraft: (state.online && state.online.dbUrl) || "",
    onlineRoomDraft: (state.online && state.online.roomCode) || "",
    onlineSyncing: false,
    onlineStatusMsg: "",
    inviteLinkVisible: false,
    inviteCopyMsg: "",
    showFirebaseGuide: false,
    shareCodeVisible: false,
    shareCopyMsg: "",
    importCodeInput: "",
    importCodeMsg: "",
    showReminderBox: false,
    weeklyCopyMsg: "",
    // Profile Tab
    playerNameDraft: state.playerName,
    profileMsg: "",
    backupCodeVisible: false,
    backupCopyMsg: "",
    restoreCodeInput: "",
    restoreMsg: "",
    confirmReset: false,
    // Formula Search Overlay
    formulaOpen: false,
    formulaQuery: "",
    formulaCat: "all"
  };

  let uiReady = true;
  let blitzTimerId = null;
  let mockTimerId = null;
  let speedTimerId = null;
  let wbTimerId = null;
  let lastFocusedInputId = null;

  function clearBlitzTimer() { if (blitzTimerId !== null) { clearInterval(blitzTimerId); blitzTimerId = null; } }
  function clearMockTimer() { if (mockTimerId !== null) { clearInterval(mockTimerId); mockTimerId = null; } }
  function clearSpeedTimer() { if (speedTimerId !== null) { clearInterval(speedTimerId); speedTimerId = null; } }
  function clearWbTimer() { if (wbTimerId !== null) { clearInterval(wbTimerId); wbTimerId = null; } ui.wbAuto = false; }

  function getWbTotalSteps(wb) {
    if (!wb || !Array.isArray(wb.problems)) return 0;
    return wb.problems.reduce((sum, p) => sum + (p.steps ? p.steps.length : 0), 0);
  }

  let cachedThaiVoice = null;
  let thaiVoiceListenerAdded = false;

  function findThaiVoice() {
    try {
      const synth = window.speechSynthesis;
      if (!synth || typeof synth.getVoices !== "function") return null;
      if (!thaiVoiceListenerAdded && typeof synth.addEventListener === "function") {
        thaiVoiceListenerAdded = true;
        synth.addEventListener("voiceschanged", () => {
          cachedThaiVoice = null;
          findThaiVoice();
        });
      }
      const voices = synth.getVoices() || [];
      if (!voices.length) return cachedThaiVoice;
      const thaiVoices = voices.filter(v => {
        const lang = String(v.lang || "").toLowerCase();
        const name = String(v.name || "");
        return lang.startsWith("th") || /thai|ไทย|premwadee|niwat|pattara|kanya|narisa/i.test(name);
      });
      if (!thaiVoices.length) {
        cachedThaiVoice = null;
        return null;
      }
      const priorities = [
        /premwadee/i,
        /niwat/i,
        /google\s*ภาษาไทย|google.*thai/i,
        /kanya/i,
        /pattara/i
      ];
      for (let i = 0; i < priorities.length; i++) {
        const match = thaiVoices.find(v => priorities[i].test(String(v.name || "")));
        if (match) {
          cachedThaiVoice = match;
          return match;
        }
      }
      cachedThaiVoice = thaiVoices[0];
      return cachedThaiVoice;
    } catch (e) {
      return null;
    }
  }

  function formatThaiSpeechText(text) {
    return String(text || "")
      .replace(/→/g, " ได้เป็น ")
      .replace(/×/g, " คูณ ")
      .replace(/÷/g, " หารด้วย ")
      .replace(/=/g, " เท่ากับ ")
      .replace(/≤/g, " น้อยกว่าหรือเท่ากับ ")
      .replace(/≥/g, " มากกว่าหรือเท่ากับ ")
      .replace(/</g, " น้อยกว่า ")
      .replace(/>/g, " มากกว่า ")
      .replace(/−/g, " ลบ ")
      .replace(/\+/g, " บวก ")
      .replace(/²/g, " ยกกำลังสอง ")
      .replace(/³/g, " ยกกำลังสาม ")
      .replace(/%/g, " เปอร์เซ็นต์ ")
      .replace(/(\d+)\s*\/\s*(\d+)/g, "$1 ส่วน $2")
      .replace(/π/g, " พาย ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function speakThaiSafe(text) {
    try {
      if (!window.speechSynthesis || !text) return;
      const thVoice = findThaiVoice();
      if (!thVoice) {
        ui.wbVoiceMsg = "🔇 เครื่องนี้ยังไม่มีเสียงอ่านภาษาไทย (ระบบเลยไม่เปิดเสียงอังกฤษให้ฟังครับ) — แนะนำเปิดหน้านี้ใน Microsoft Edge หรือ Google Chrome (ตอนต่อเน็ต) หรือเพิ่มเสียงไทยใน Windows: การตั้งค่า → เวลาและภาษา → เสียงพูด ครับ";
        render();
        return;
      }
      if (ui.wbVoiceMsg) {
        ui.wbVoiceMsg = "";
        render();
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(formatThaiSpeechText(text));
      u.voice = thVoice;
      u.lang = thVoice.lang || "th-TH";
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore unsupported speech */ }
  }

  function startWbAuto() {
    clearWbTimer();
    const wb = WHITEBOARD[state.currentDay];
    const total = getWbTotalSteps(wb);
    if (!wb || total === 0) return;
    if (ui.wbStep >= total) ui.wbStep = 0;
    ui.wbAuto = true;
    wbTimerId = setInterval(() => {
      const curWb = WHITEBOARD[state.currentDay];
      const curTotal = getWbTotalSteps(curWb);
      if (state.activeTab !== "coach" || state.coachMode !== "learn" || ui.wbStep >= curTotal) {
        clearWbTimer();
        render();
        return;
      }
      ui.wbStep++;
      playPraiseChime();
      render();
    }, ui.wbSpeedMs || 5000);
    render();
  }

  /* ===== Coach Chat Engine ===== */
  function getActiveCoachTurns() {
    if (state.coachMode === "warmup") {
      const w = LESSONS.DAILY_WARMUPS[state.warmupIdx % LESSONS.DAILY_WARMUPS.length];
      return w.turns;
    }
    return getDayData(state.currentDay).coachSteps;
  }

  function buildCoachHelperChoices(turn) {
    if (!turn) return [];
    const chips = Array.isArray(turn.chips) ? turn.chips : [];
    const normKey = (s) => String(s || "").replace(/,/g, "").replace(/\s+/g, "").toLowerCase();
    const okChips = chips.filter(c => c && c.ok);
    const preferredOk = okChips.find(c => !String(c.text || "").includes("=")) || okChips[0] || {
      text: String(turn.displayAnswer || ""),
      ok: true,
      praise: PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)]
    };
    const choices = [{
      text: String(preferredOk.text),
      ok: true,
      praise: preferredOk.praise || "เก่งมาก!"
    }];
    const seen = new Set([normKey(preferredOk.text)]);
    const accepts = Array.isArray(turn.accept) && turn.accept.length ? turn.accept : [preferredOk.text];
    const isEquivRight = (cand) => {
      if (seen.has(normKey(cand))) return true;
      try {
        return checkMathAnswer(cand, accepts);
      } catch (e) {
        return false;
      }
    };

    chips.filter(c => c && !c.ok).forEach(c => {
      const txt = String(c.text || "").trim();
      if (!txt || isEquivRight(txt)) return;
      seen.add(normKey(txt));
      choices.push({
        text: txt,
        ok: false,
        trapReason: c.trapReason || "ยังไม่ตรงนะจ๊ะ ลองคิดใหม่อีกนิดหรือกดดูสูตรลัดใบ้ได้เลย!"
      });
    });

    const addDistractor = (cand) => {
      if (choices.length >= 4) return;
      const txt = String(cand || "").trim();
      if (!txt || txt.includes("NaN") || isEquivRight(txt)) return;
      seen.add(normKey(txt));
      choices.push({
        text: txt,
        ok: false,
        trapReason: "ยังไม่ตรงนะจ๊ะ ลองคิดใหม่อีกนิดหรือกดดูสูตรลัดใบ้ได้เลย!"
      });
    };

    const ansStr = String(preferredOk.text || "").trim();
    const numMatch = ansStr.match(/^(-?\d+(?:,\d{3})*(?:\.\d+)?)(\s*[^\d\s\/]+)?$/);
    if (choices.length < 4 && numMatch) {
      const rawNum = numMatch[1];
      const suffix = numMatch[2] || "";
      const hasComma = rawNum.includes(",");
      const decMatch = rawNum.match(/\.(\d+)$/);
      const decPlaces = decMatch ? decMatch[1].length : 0;
      const val = Number(rawNum.replace(/,/g, ""));
      if (Number.isFinite(val)) {
        const formatVal = (n) => {
          let s = decPlaces > 0 ? n.toFixed(decPlaces) : String(Math.round(n));
          if (hasComma) {
            const parts = s.split(".");
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            s = parts.join(".");
          }
          return s + suffix;
        };
        const absVal = Math.abs(val);
        let deltas;
        if (decPlaces > 0) {
          const unit = Math.pow(10, -decPlaces);
          deltas = [unit * 10, -unit * 10, unit * 2, -unit * 2, unit * 5, -unit * 5, unit, -unit];
        } else if (absVal >= 1000) {
          deltas = [10, -10, 100, -100, 1, -1, 50, -50];
        } else if (absVal >= 100) {
          deltas = [10, -10, 5, -5, 2, -2, 20, -20];
        } else if (absVal >= 20) {
          deltas = [2, -2, 4, -4, 5, -5, 10, -10, 1, -1];
        } else {
          deltas = [1, -1, 2, -2, 3, -3, 4, -4];
        }
        for (let i = 0; i < deltas.length && choices.length < 4; i++) {
          const cand = val + deltas[i];
          if (val >= 0 && cand < 0) continue;
          if (val > 0 && cand === 0) continue;
          addDistractor(formatVal(cand));
        }
      }
    } else if (choices.length < 4) {
      const fracMatch = ansStr.match(/^(\d+)\s*\/\s*(\d+)(\s*[^\d\s\/]+)?$/);
      if (fracMatch) {
        const a = Number(fracMatch[1]);
        const b = Number(fracMatch[2]);
        const suffix = fracMatch[3] || "";
        const cands = [
          `${a + 1}/${b}${suffix}`,
          a > 1 ? `${a - 1}/${b}${suffix}` : `${a + 2}/${b}${suffix}`,
          `${a}/${b + 1}${suffix}`,
          b > 2 ? `${a}/${b - 1}${suffix}` : `${a}/${b + 2}${suffix}`
        ];
        cands.forEach(addDistractor);
      }
    }

    return shuffleArray(choices.slice(0, 4));
  }

  function buildFirstStepNudge(turn) {
    if (!turn) return "เริ่มจากอ่านตัวเลขสำคัญในโจทย์ แล้วค่อยๆ ทำตามคำใบ้ขั้นที่ 1 ทีละนิดนะจ๊ะ!";
    const src = String(turn.normalWay || turn.shortcutWay || turn.formulaHint || "").trim();
    const ans = String(turn.displayAnswer || "").trim();
    if (!src) return "เริ่มจากอ่านตัวเลขสำคัญในโจทย์ แล้วค่อยๆ ทำตามคำใบ้ขั้นที่ 1 ทีละนิดนะจ๊ะ!";
    const parts = src.split("→").map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const first = parts[0];
      if (!ans || !first.includes(`= ${ans}`)) {
        return first;
      }
    }
    const stripped = src.replace(/\s*=\s*[^=]+$/, "").trim();
    if (stripped && stripped.length >= 4 && (!ans || !stripped.includes(ans))) {
      return stripped;
    }
    return "เริ่มจากแยกสิ่งที่โจทย์บอกทีละชิ้น แล้วลองคิดตามคำใบ้ขั้นที่ 1 ดูนะจ๊ะ!";
  }

  function initActiveCoach() {
    const turns = getActiveCoachTurns();
    ui.chatStep = 0;
    ui.chatCoachMsg = null;
    ui.chatInput = "";
    ui.chatHintShown = false;
    ui.chatHelpStage = 0;
    ui.chatChoicesShown = false;
    ui.chatChoices = null;
    ui.lastChatXpNote = "";
    ui.chatLog = [];
    if (turns.length > 0) {
      ui.chatLog.push({ sender: "buddy", text: turns[0].coachMsg, svg: turns[0].svg || null });
    }
  }
  initActiveCoach();

  function handleCoachAnswer(rawText, chipObj) {
    const turns = getActiveCoachTurns();
    if (ui.chatStep >= turns.length) return;
    const turn = turns[ui.chatStep];
    const clean = String(rawText || "").trim();
    if (!clean) return;

    ui.chatLog.push({ sender: "user", text: clean });
    ui.chatInput = "";

    let ok = false;
    let feedback = "";
    if (chipObj) {
      ok = !!chipObj.ok;
      feedback = ok ? (chipObj.praise || "เก่งมาก!") : (chipObj.trapReason || "ลองตรวจเลขอีกครั้งนะจ๊ะ");
    } else {
      ok = checkMathAnswer(clean, turn.accept || [turn.displayAnswer]);
      feedback = ok ? PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)] : "💛 ไม่เป็นไรเลย! ลองอีกนิดนะ (กดปุ่มขอตัวช่วยด้านล่างได้เลย)";
    }

    if (ok) {
      const usedHelp = (ui.chatHelpStage || 0) > 0 || ui.chatHintShown || ui.chatChoicesShown;
      const praiseText = usedHelp
        ? `เยี่ยมมาก! ใช้ตัวช่วยแล้วคิดต่อจนได้คำตอบเอง เก่งสุดๆ! ${feedback}`
        : feedback;
      ui.chatCoachMsg = { type: "praise", text: praiseText };
      ui.chatLog.push({
        sender: "buddy",
        text: `✅ ถูกต้อง! คำตอบคือ ${turn.displayAnswer}`,
        normalWay: turn.normalWay,
        shortcutWay: turn.shortcutWay
      });
      ui.chatStep++;
      ui.chatHintShown = false;
      ui.chatHelpStage = 0;
      ui.chatChoicesShown = false;
      ui.chatChoices = null;
      if (ui.chatStep < turns.length) {
        ui.chatLog.push({ sender: "buddy", text: turns[ui.chatStep].coachMsg, svg: turns[ui.chatStep].svg || null });
        playPraiseChime();
      } else {
        if (state.coachMode === "warmup") {
          if (!state.dailyXpLog.warmupDone) {
            state.dailyXpLog.warmupDone = true;
            awardXP(30, 20);
            ui.lastChatXpNote = "🎉 รับรางวัลวอร์มอัพประจำวัน +30 XP • +20 🪙";
          } else {
            ui.lastChatXpNote = "✅ ทบทวนวอร์มอัพเสร็จแล้ว (รับ XP วันนี้ไปแล้ว)";
          }
        } else {
          const dp = state.days[state.currentDay];
          if (!dp.chatDone) {
            dp.chatDone = true;
            awardXP(45, 25);
            ui.lastChatXpNote = `🌟 จบติว บทที่ ${state.currentDay}! รับดาว ⭐ +45 XP • +25 🪙`;
          } else {
            ui.lastChatXpNote = `✅ ทบทวน บทที่ ${state.currentDay} เสร็จแล้ว!`;
          }
        }
        markDailyQuest("coach");
        saveState();
        showPraiseOverlay(PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)], ui.lastChatXpNote);
      }
    } else {
      ui.chatCoachMsg = { type: "hint", text: feedback };
    }
    render();
    scrollChatToBottom();
  }

  function scrollChatToBottom() {
    setTimeout(() => {
      const box = document.getElementById("chat-scroll-box");
      if (box) box.scrollTop = box.scrollHeight;
    }, 20);
  }

  /* ===== Mental Math Blitz Engine ===== */
  function startBlitzGame() {
    clearBlitzTimer();
    const pool = ui.blitzScope === "day"
      ? LESSONS.MENTAL_MATH_BANK.filter(x => x.dayRef === state.currentDay)
      : LESSONS.MENTAL_MATH_BANK;
    const base = pool.length >= 6 ? pool : LESSONS.MENTAL_MATH_BANK;
    const rounds = shuffleArray(base).slice(0, Math.min(8, base.length));
    ui.blitzGame = {
      rounds,
      idx: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      picked: null,
      timeLeft: ui.blitzLimitSec,
      startedAt: Date.now(),
      finished: false,
      totalSec: 0,
      xpNote: ""
    };
    startBlitzTimer();
    render();
  }

  function startBlitzTimer() {
    clearBlitzTimer();
    const bg = ui.blitzGame;
    if (!bg || bg.finished || bg.picked !== null || ui.blitzLimitSec <= 0) return;
    blitzTimerId = setInterval(() => {
      if (!ui.blitzGame || ui.blitzGame.finished || ui.blitzGame.picked !== null) {
        clearBlitzTimer(); return;
      }
      ui.blitzGame.timeLeft = Math.max(0, +(ui.blitzGame.timeLeft - 0.1).toFixed(1));
      const fill = document.getElementById("blitz-timer-fill");
      const label = document.getElementById("blitz-timer-label");
      if (fill) {
        const pct = Math.max(0, (ui.blitzGame.timeLeft / ui.blitzLimitSec) * 100);
        fill.style.width = `${pct}%`;
        fill.className = `timer-fill ${pct < 28 ? "danger" : pct < 55 ? "warn" : ""}`;
      }
      if (label) label.textContent = `${ui.blitzGame.timeLeft.toFixed(1)} วิ`;
      if (ui.blitzGame.timeLeft <= 0) {
        clearBlitzTimer();
        answerBlitz(-1);
      }
    }, 100);
  }

  function answerBlitz(optIdx) {
    const bg = ui.blitzGame;
    if (!bg || bg.finished || bg.picked !== null) return;
    clearBlitzTimer();
    bg.picked = optIdx;
    const q = bg.rounds[bg.idx];
    const ok = optIdx === q.answerIdx;
    if (ok) {
      bg.score++;
      bg.combo++;
      bg.maxCombo = Math.max(bg.maxCombo, bg.combo);
      playPraiseChime();
    } else {
      bg.combo = 0;
      addMistakeItem({
        dayRef: q.dayRef,
        prompt: q.prompt,
        options: q.options,
        answerIdx: q.answerIdx,
        answer: q.options[q.answerIdx],
        explain: q.shortcutTip
      });
    }
    render();
  }

  function nextBlitzRound() {
    const bg = ui.blitzGame;
    if (!bg) return;
    bg.idx++;
    bg.picked = null;
    if (bg.idx >= bg.rounds.length) {
      bg.finished = true;
      clearBlitzTimer();
      bg.totalSec = Math.max(1, Math.round((Date.now() - bg.startedAt) / 1000));
      const pct = Math.round((bg.score / bg.rounds.length) * 100);
      const avg = +(bg.totalSec / bg.rounds.length).toFixed(1);
      state.blitzStats.gamesPlayed = (state.blitzStats.gamesPlayed || 0) + 1;
      if (pct >= (state.blitzStats.bestPct || 0)) {
        state.blitzStats.bestPct = pct;
        if (state.blitzStats.bestAvgSec === null || avg < state.blitzStats.bestAvgSec) {
          state.blitzStats.bestAvgSec = avg;
        }
      }
      ensureDaily(state);
      if (state.dailyXpLog.blitzCount < 3) {
        state.dailyXpLog.blitzCount++;
        const xp = 20 + bg.score * 4;
        awardXP(xp, Math.round(xp * 0.6));
        bg.xpNote = `⚡ รับโบนัส +${xp} XP • +${Math.round(xp * 0.6)} 🪙`;
      } else {
        bg.xpNote = "ฝึกซ้อมเพิ่มความไว (ครบโควต้า XP วันนี้ 3/3 แล้ว)";
      }
      markDailyQuest("formulaQuiz");
      saveState();
      if (pct >= 75) showPraiseOverlay(`คิดเลขไว ${pct}%!`, bg.xpNote);
    } else {
      bg.timeLeft = ui.blitzLimitSec;
      if (ui.blitzLimitSec > 0) startBlitzTimer();
    }
    render();
  }

  /* ===== Mock Exam Engine (Change Plus 40 Q / 70 Pts) ===== */
  function saveMockDraft() {
    const mk = ui.mock;
    if (!mk || mk.submitted) return;
    if (!state.mockDrafts) state.mockDrafts = { A: null, B: null };
    state.mockDrafts[mk.setKey] = {
      answers: { ...mk.answers },
      choicePicks: { ...mk.choicePicks },
      assistMode: !!mk.assistMode,
      partFilter: mk.partFilter,
      scratchText: mk.scratchText || "",
      savedAt: getLocalDateKey()
    };
    saveState();
  }

  function startMockExam(setKey, timed) {
    clearMockTimer();
    const isTimed = !!timed;
    const questions = setKey === "B" ? EXAMS.MOCK_EXAM_SET_B : EXAMS.MOCK_EXAM_SET_A;
    if (!state.mockDrafts) state.mockDrafts = { A: null, B: null };
    state.mockDrafts[setKey] = null;
    saveState();
    ui.mock = {
      setKey: setKey,
      timed: isTimed,
      title: setKey === "B" ? "สนามสอบจำลอง ชุด B (คู่ขนาน 70 คะแนน)" : "สนามสอบจำลอง ชุด A (แนว Change Plus 2568 • 70 คะแนน)",
      questions,
      answers: {},       // id -> text
      choicePicks: {},   // id -> optionIdx (when assist mode)
      assistMode: false, // toggle fill-in-blank vs 4-choice helper
      partFilter: 1,     // 1 | 2 | 3 | 0 (all)
      remainingSec: 120 * 60,
      paused: false,
      submitted: false,
      showScratch: false,
      scratchText: "",
      result: null
    };
    if (isTimed) startMockTimer();
    render();
  }

  function resumeMockExam(setKey) {
    const draft = state.mockDrafts && state.mockDrafts[setKey];
    if (!draft) { startMockExam(setKey, false); return; }
    clearMockTimer();
    const questions = setKey === "B" ? EXAMS.MOCK_EXAM_SET_B : EXAMS.MOCK_EXAM_SET_A;
    ui.mock = {
      setKey: setKey,
      timed: false,
      title: setKey === "B" ? "สนามสอบจำลอง ชุด B (คู่ขนาน 70 คะแนน)" : "สนามสอบจำลอง ชุด A (แนว Change Plus 2568 • 70 คะแนน)",
      questions,
      answers: { ...(draft.answers || {}) },
      choicePicks: { ...(draft.choicePicks || {}) },
      assistMode: !!draft.assistMode,
      partFilter: draft.partFilter !== undefined ? draft.partFilter : 1,
      remainingSec: 120 * 60,
      paused: false,
      submitted: false,
      showScratch: false,
      scratchText: draft.scratchText || "",
      result: null
    };
    render();
  }

  function startMockTimer() {
    clearMockTimer();
    if (!ui.mock || !ui.mock.timed || ui.mock.submitted || ui.mock.paused) return;
    mockTimerId = setInterval(() => {
      if (!ui.mock || ui.mock.submitted || ui.mock.paused) {
        clearMockTimer(); return;
      }
      ui.mock.remainingSec = Math.max(0, ui.mock.remainingSec - 1);
      const el = document.getElementById("mock-timer-text");
      if (el) {
        el.textContent = `⏱️ ${formatMMSS(ui.mock.remainingSec)}`;
        el.className = `badge-pill tabular ${ui.mock.remainingSec < 600 ? "soft-error" : "soft-warning"}`;
      }
      if (ui.mock.remainingSec <= 0) {
        clearMockTimer();
        submitMockExam();
      }
    }, 1000);
  }

  function submitMockExam() {
    const mk = ui.mock;
    if (!mk || mk.submitted) return;
    clearMockTimer();
    mk.submitted = true;
    let totalPts = 0;
    const partScore = { 1: 0, 2: 0, 3: 0 };
    const partMax = { 1: 0, 2: 0, 3: 0 };
    const dayStats = {};
    LESSONS.DAYS_DATA.forEach(d => { dayStats[d.day] = { correct: 0, total: 0, pts: 0, maxPts: 0 }; });
    const details = {};
    let correctCount = 0;

    mk.questions.forEach(q => {
      partMax[q.part] += q.points;
      dayStats[q.dayRef].total++;
      dayStats[q.dayRef].maxPts += q.points;
      let isOk = false;
      if (mk.assistMode && mk.choicePicks[q.id] !== undefined) {
        isOk = mk.choicePicks[q.id] === q.answerIdx;
      } else {
        isOk = checkMathAnswer(mk.answers[q.id] || "", q.accept || [q.answer]);
      }
      details[q.id] = isOk;
      if (isOk) {
        correctCount++;
        totalPts += q.points;
        partScore[q.part] += q.points;
        dayStats[q.dayRef].correct++;
        dayStats[q.dayRef].pts += q.points;
      }
    });

    const prevBest = state.mockBest[mk.setKey];
    const improved = prevBest === null || totalPts > prevBest;
    if (improved) state.mockBest[mk.setKey] = totalPts;
    state.mockHistory.unshift({
      date: getLocalDateKey(),
      setKey: mk.setKey,
      score: totalPts,
      correct: correctCount,
      assist: mk.assistMode
    });
    if (state.mockHistory.length > 12) state.mockHistory.length = 12;

    const xpEarned = Math.round(totalPts * 2 + (totalPts >= 49 ? 80 : 20));
    const coinsEarned = Math.round(totalPts + (totalPts >= 49 ? 50 : 10));
    awardXP(xpEarned, coinsEarned);

    let certAdded = false;
    if (totalPts >= 49) {
      const cid = `mock_${mk.setKey}_${Date.now()}`;
      state.certificates.unshift({
        id: cid,
        level: mk.setKey === "B" ? "B" : "A",
        title: `พิชิตสนามสอบจำลอง ชุด ${mk.setKey}`,
        score: totalPts,
        total: 70,
        dateText: new Date().toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" }),
        playerName: state.playerName
      });
      certAdded = true;
    }

    mk.result = { totalPts, correctCount, partScore, partMax, dayStats, details, xpEarned, coinsEarned, certAdded };
    if (state.mockDrafts) state.mockDrafts[mk.setKey] = null;
    markDailyQuest("formulaQuiz");
    saveState();
    if (totalPts >= 49) showPraiseOverlay(`สอบได้ ${totalPts}/70 คะแนน!`, certAdded ? "ปลดล็อกใบรับรองสีทอง 🏆" : `+${xpEarned} XP`);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ===== Level-Up Exam (30 unique Qs) ===== */
  function startLevelUpExam() {
    const pool = [];
    LESSONS.DAYS_DATA.forEach(d => d.quiz.forEach(q => pool.push({ ...q, dayRef: d.day, tag: d.shortTitle })));
    EXAMS.TIER2_QUIZ.forEach(q => pool.push({ ...q }));
    EXAMS.TIER3_QUIZ.forEach(q => pool.push({ ...q }));
    const picked = shuffleArray(pool).slice(0, 30);
    ui.levelExam = { questions: picked, answers: {}, submitted: false, score: 0, passNeed: 24, xpNote: "" };
    ui.quizMode = "levelup";
    render();
  }

  function submitLevelUpExam() {
    const lx = ui.levelExam;
    if (!lx || lx.submitted) return;
    lx.submitted = true;
    let sc = 0;
    lx.questions.forEach((q, i) => { if (lx.answers[i] === q.answerIdx) sc++; });
    lx.score = sc;
    if (sc >= lx.passNeed) {
      const nextLv = (state.level || 1) + 1;
      state.level = nextLv;
      const lvInfo = LEVELS_DEF[Math.min(LEVELS_DEF.length - 1, nextLv - 1)];
      awardXP(120, 60);
      state.certificates.unshift({
        id: `lv_${nextLv}_${Date.now()}`,
        level: nextLv,
        title: `ผ่านเลเวล ${nextLv} (${lvInfo.title})`,
        score: sc,
        total: lx.questions.length,
        dateText: new Date().toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" }),
        playerName: state.playerName
      });
      lx.xpNote = `🎉 สอบผ่าน! อัพเลเวลและรับใบรับรองสีทอง (+120 XP • +60 🪙)`;
      showPraiseOverlay(`ผ่าน! ${sc}/${lx.questions.length}`, "รับใบรับรองสีทองเรียบร้อย 📜");
    } else {
      lx.xpNote = `ได้ ${sc}/${lx.questions.length} (เกณฑ์ผ่าน ${lx.passNeed} ข้อ) ทบทวนสูตรลัดแล้วลองใหม่นะ!`;
    }
    markDailyQuest("formulaQuiz");
    saveState();
    render();
  }

  /* ===== Games Engine ===== */
  function getGamePool(kind) {
    if (ui.gameScope === "day") return getDayData(state.currentDay).games[kind] || [];
    const all = [];
    LESSONS.DAYS_DATA.forEach(d => (d.games[kind] || []).forEach(item => all.push(item)));
    return all;
  }

  function initMatchGame() {
    const base = shuffleArray(getGamePool("match")).slice(0, 4);
    ui.match = {
      left: shuffleArray(base.map((x, i) => ({ id: i, text: x.prompt, th: x.th, matched: false }))),
      right: shuffleArray(base.map((x, i) => ({ id: i, text: x.reply, matched: false }))),
      selectedLeft: null,
      selectedRight: null,
      mistakes: 0,
      finished: false,
      xpNote: ""
    };
  }

  function initMonsterGame() {
    const base = shuffleArray(getGamePool("monster")).slice(0, 4);
    ui.monster = {
      rounds: base.map(r => ({ ...r, shuffledFixes: shuffleArray(r.fixOptions) })),
      idx: 0,
      hp: 3,
      maxHp: 3,
      selectedLine: null,
      feedback: null,
      finished: false,
      failed: false,
      xpNote: ""
    };
  }

  function initStepGame() {
    const base = shuffleArray(getGamePool("stepBuilder")).slice(0, 4);
    ui.stepGame = {
      rounds: base,
      idx: 0,
      pool: shuffleArray(base[0].steps.map((t, i) => ({ idx: i, text: t }))),
      picked: [],
      feedback: null,
      score: 0,
      finished: false,
      xpNote: ""
    };
  }

  function startSpeedGame(mode) {
    clearSpeedTimer();
    const isCalm = mode !== "timed";
    ui.speedGame = {
      mode: isCalm ? "calm" : "timed",
      limit: isCalm ? 10 : 0,
      questions: shuffleArray(LESSONS.MENTAL_MATH_BANK),
      idx: 0,
      score: 0,
      combo: 0,
      timeLeft: isCalm ? 0 : 60,
      running: true,
      finished: false,
      lastTip: "",
      xpNote: ""
    };
    if (!isCalm) {
      speedTimerId = setInterval(() => {
        const sg = ui.speedGame;
        if (!sg || !sg.running) { clearSpeedTimer(); return; }
        sg.timeLeft = Math.max(0, sg.timeLeft - 1);
        const tEl = document.getElementById("speed-timer-text");
        if (tEl) tEl.textContent = `⏱️ ${sg.timeLeft} วิ`;
        if (sg.timeLeft <= 0) {
          clearSpeedTimer();
          sg.running = false;
          sg.finished = true;
          state.gameStats.speedBest = Math.max(state.gameStats.speedBest || 0, sg.score);
          sg.xpNote = claimGameXp("speed", 15 + sg.score * 4);
          render();
        }
      }, 1000);
    }
    render();
  }

  function claimGameXp(kind, baseXp) {
    state.days[state.currentDay].gameDone = true;
    markDailyQuest("game");
    if (kind === "match") state.gameStats.matchWins = (state.gameStats.matchWins || 0) + 1;
    if (kind === "monster") state.gameStats.monsterWins = (state.gameStats.monsterWins || 0) + 1;
    if (kind === "step") state.gameStats.stepWins = (state.gameStats.stepWins || 0) + 1;
    ensureDaily(state);
    let note = "รับดาว ⭐ เกมประจำวันแล้ว (โควต้า XP เกมวันนี้ครบ 3/3)";
    if (state.dailyXpLog.gameCount < 3) {
      state.dailyXpLog.gameCount++;
      awardXP(baseXp, Math.round(baseXp * 0.6));
      note = `🎉 รับดาว ⭐ +${baseXp} XP • +${Math.round(baseXp * 0.6)} 🪙`;
    }
    saveState();
    return note;
  }

  function ensureActiveGame() {
    if (ui.gameType === "match" && !ui.match) initMatchGame();
    if (ui.gameType === "monster" && !ui.monster) initMonsterGame();
    if (ui.gameType === "step" && !ui.stepGame) initStepGame();
  }

  /* ===== Online Competition Room (Firebase) & LINE Share Helpers ===== */
  let onlineSyncTimerId = null;

  function cleanDbUrl(raw) {
    const s = String(raw || "").trim().replace(/\/+$/, "");
    if (!/^https:\/\/[a-z0-9.-]+\.(firebasedatabase\.app|firebaseio\.com)$/i.test(s)) return "";
    return s;
  }

  function cleanRoomCode(raw) {
    return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
  }

  function buildInviteUrl() {
    const proto = window.location.protocol;
    if ((proto === "http:" || proto === "https:") && state.online && state.online.dbUrl && state.online.roomCode) {
      return `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(state.online.roomCode)}&db=${encodeURIComponent(state.online.dbUrl)}`;
    }
    return "";
  }

  function buildChallengeCode() {
    const cleanName = String(state.playerName || "นักคณิตคนเก่ง").replace(/[|\r\n]/g, " ").trim() || "นักคณิตคนเก่ง";
    return `MQ1|${cleanName}|🐰|${Number(state.xp) || 0}|${(state.streak && state.streak.count) || 0}`;
  }

  function copyTextWithFallback(text, onDone) {
    const fallback = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) { /* ignore */ }
      if (typeof onDone === "function") onDone();
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          if (typeof onDone === "function") onDone();
        }).catch(fallback);
        return;
      }
    } catch (e) { /* ignore */ }
    fallback();
  }

  function scheduleOnlineSync() {
    if (!state.online || !state.online.enabled) return;
    if (onlineSyncTimerId !== null) clearTimeout(onlineSyncTimerId);
    onlineSyncTimerId = setTimeout(() => {
      onlineSyncTimerId = null;
      syncOnlineRoom(false);
    }, 1200);
  }

  async function syncOnlineRoom(forceRender) {
    if (!state.online || !state.online.enabled || !state.online.dbUrl || !state.online.roomCode) return;
    if (ui.onlineSyncing) {
      if (forceRender) render();
      return;
    }
    ui.onlineSyncing = true;
    if (forceRender) render();
    let changed = false;
    try {
      const db = state.online.dbUrl;
      const room = encodeURIComponent(state.online.roomCode);
      const pid = encodeURIComponent(state.playerId);
      const payload = {
        name: state.playerName || "นักคณิตคนเก่ง",
        avatar: "🐰",
        level: calcLevel(state.xp).lv,
        xp: Number(state.xp) || 0,
        streak: (state.streak && state.streak.count) || 0,
        duelWins: Number(state.duelWins) || 0,
        stars: calcStars(),
        updatedAt: Date.now()
      };
      const putRes = await fetch(`${db}/rooms/${room}/players/${pid}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (putRes.status === 401 || putRes.status === 403) throw new Error("AUTH");
      if (!putRes.ok) throw new Error("HTTP_" + putRes.status);

      const getRes = await fetch(`${db}/rooms/${room}/players.json`);
      if (getRes.status === 401 || getRes.status === 403) throw new Error("AUTH");
      if (!getRes.ok) throw new Error("HTTP_" + getRes.status);

      const data = await getRes.json();
      const nextMembers = [];
      if (data && typeof data === "object") {
        Object.keys(data).forEach(k => {
          if (k === state.playerId) return;
          const m = data[k];
          if (!m || typeof m !== "object") return;
          nextMembers.push({
            id: "on_" + k,
            name: String(m.name || "เพื่อนออนไลน์"),
            avatar: String(m.avatar || "🐼"),
            level: Math.max(1, Math.floor(Number(m.level) || 1)),
            type: "online",
            difficulty: "medium",
            xp: Number(m.xp) || 0,
            streak: Number(m.streak) || 0,
            duelWins: Number(m.duelWins) || 0,
            stars: Number(m.stars) || 0,
            updatedAt: Number(m.updatedAt) || 0
          });
        });
      }
      const prevSnap = JSON.stringify(state.online.members || []);
      const nextSnap = JSON.stringify(nextMembers);
      changed = prevSnap !== nextSnap;
      state.online.members = nextMembers;
      state.online.lastSyncAt = Date.now();
      saveState();
      if (forceRender) {
        ui.onlineStatusMsg = `✅ อัปเดตคะแนนในห้อง ${state.online.roomCode} แล้ว (พบเพื่อน ${nextMembers.length} คน)`;
      } else {
        ui.onlineStatusMsg = "";
      }
    } catch (err) {
      if (err && err.message === "AUTH") {
        ui.onlineStatusMsg = "⚠️ Firebase ปฏิเสธสิทธิ์ (401/403): กรุณาตั้ง Rules ของ Realtime Database ให้เปิด read/write ก่อนนะคะ";
      } else if (forceRender) {
        ui.onlineStatusMsg = "⚠️ เชื่อมต่อห้องไม่ได้ (ตรวจสอบอินเทอร์เน็ตหรือลิงก์ Firebase อีกครั้งนะคะ)";
      }
    } finally {
      ui.onlineSyncing = false;
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      const safeToAutoRender = activeTag !== "INPUT" && activeTag !== "TEXTAREA";
      if (forceRender || (changed && safeToAutoRender)) {
        render();
      }
    }
  }

  let autoConnectInvite = false;
  try {
    const params = new URLSearchParams(window.location.search);
    const paramRoom = cleanRoomCode(params.get("room"));
    const paramDb = cleanDbUrl(params.get("db"));
    if (paramRoom && paramDb) {
      if (!state.online) state.online = { enabled: false, dbUrl: "", roomCode: "", members: [], lastSyncAt: 0 };
      state.online.enabled = true;
      state.online.dbUrl = paramDb;
      state.online.roomCode = paramRoom;
      state.calmMode = false;
      state.activeTab = "badges";
      ui.badgesSubTab = "rivals";
      ui.onlineDbDraft = paramDb;
      ui.onlineRoomDraft = paramRoom;
      ui.onlineStatusMsg = `🌐 เชื่อมต่อห้อง ${paramRoom} จากลิงก์ชวนเพื่อนอัตโนมัติแล้ว!`;
      autoConnectInvite = true;
      saveState();
    }
  } catch (e) { /* ignore */ }

  /* ===== Duel with Rival ===== */
  function startDuel(rivalId) {
    const allRivals = (state.rivals || []).concat((state.online && state.online.members) || []);
    const rival = allRivals.find(r => r.id === rivalId);
    if (!rival) return;
    const qs = shuffleArray(LESSONS.MENTAL_MATH_BANK).slice(0, 5);
    ui.duel = { rival, questions: qs, idx: 0, myScore: 0, rivalScore: 0, finished: false, resultNote: "" };
    state.activeTab = "badges";
    ui.badgesSubTab = "rivals";
    render();
  }

  /* ===== Certificate Overlay ===== */
  function openCertOverlay(certId) {
    const c = (state.certificates || []).find(x => x.id === certId);
    if (!c) return;
    const ov = document.getElementById("cert-overlay");
    if (!ov) return;
    ov.innerHTML = `
      <div class="cert-modal">
        <div class="cert-card stack-md">
          <div><span class="cert-ribbon">MathQuest ม.1 • Certificate</span></div>
          <div class="text-2xl font-bold" style="color:#78350f;">ใบรับรองความสำเร็จ</div>
          <div class="text-sm">ขอมอบใบรับรองฉบับนี้แด่</div>
          <div class="text-2xl font-bold" style="color:#0f766e;">${escapeHtml(c.playerName || state.playerName)}</div>
          <div class="text-sm font-semibold">ได้ผ่านการทดสอบ: <strong>${escapeHtml(c.title)}</strong></div>
          <div class="text-lg font-bold tabular" style="color:#b45309;">คะแนน ${c.score} / ${c.total}</div>
          <div style="display:flex;justify-content:center;"><div class="cert-seal"><span>⭐ ผ่าน</span><span>Change+</span></div></div>
          <div class="text-xs" style="color:#78350f;">ออกให้ ณ วันที่ ${escapeHtml(c.dateText)}</div>
        </div>
        <div class="flex-wrap cert-no-print" style="justify-content:center;margin-top:10px;">
          <button data-action="print-cert" class="tap-btn btn-primary">🖨️ พิมพ์ / บันทึก PDF</button>
          <button data-action="close-cert" class="tap-btn btn-card">ปิดหน้าต่าง</button>
        </div>
      </div>
    `;
    ov.classList.add("show");
  }
  function closeCertOverlay() {
    const ov = document.getElementById("cert-overlay");
    if (ov) ov.classList.remove("show");
  }

  /* ===== Searchable Formula Overlay ===== */
  function renderFormulaResultsHtml() {
    const q = ui.formulaQuery.trim().toLowerCase();
    const list = LESSONS.FORMULA_GLOSSARY.filter(item => {
      if (ui.formulaCat !== "all" && item.cat !== ui.formulaCat) return false;
      if (!q) return true;
      return `${item.title} ${item.formula} ${item.example} ${item.keywords}`.toLowerCase().includes(q);
    });
    if (list.length === 0) {
      return `<div class="subcard text-center text-sm text-muted">ไม่พบสูตรที่ค้นหา ลองพิมพ์คำว่า "0.125", "ห.ร.ม.", "4 กลีบ", "กำไร", "อายุ"</div>`;
    }
    return list.map(item => `
      <div class="dict-item">
        <div class="dict-item-top">
          <span class="dict-word">${escapeHtml(item.title)}</span>
          <span class="badge-pill soft-primary" style="min-height:24px;padding:1px 8px;font-size:11px;">${escapeHtml((LESSONS.FORMULA_CATEGORIES.find(c => c.id === item.cat) || {}).label || item.cat)}</span>
        </div>
        <div class="dict-formula-box">⚡ ${escapeHtml(item.formula)}</div>
        <div class="dict-example">ตัวอย่าง: ${escapeHtml(item.example)}</div>
      </div>
    `).join("");
  }

  function openFormulaOverlay() {
    ui.formulaOpen = true;
    const ov = document.getElementById("formula-overlay");
    if (!ov) return;
    ov.innerHTML = `
      <div class="dict-modal" role="dialog" aria-label="ค้นหาสูตรลัดคณิตศาสตร์">
        <div class="flex-between">
          <div class="text-base font-bold">🔍 คลังสูตรลัดสอบเข้า ม.1 (${LESSONS.FORMULA_GLOSSARY.length} สูตร)</div>
          <button data-action="close-formula" class="tap-pill btn-card">✕ ปิด</button>
        </div>
        <div class="dict-search-row">
          <div class="dict-search-wrap">
            <input id="formula-search-input" type="text" value="${escapeHtml(ui.formulaQuery)}" placeholder="พิมพ์คำค้น เช่น 0.125, ห.ร.ม., กำไร, 4 กลีบ..." />
            ${ui.formulaQuery ? `<button data-action="clear-formula-search" class="dict-clear-btn" aria-label="ล้าง">✕</button>` : ""}
          </div>
        </div>
        <div class="dict-cat-bar">
          ${LESSONS.FORMULA_CATEGORIES.map(c => `
            <button data-action="set-formula-cat" data-cat="${c.id}" class="tap-pill ${ui.formulaCat === c.id ? "btn-primary" : "btn-card"}">${escapeHtml(c.label)}</button>
          `).join("")}
        </div>
        <div id="formula-results-box" class="dict-results">${renderFormulaResultsHtml()}</div>
      </div>
    `;
    ov.classList.add("show");
    setTimeout(() => {
      const inp = document.getElementById("formula-search-input");
      if (inp) inp.focus();
    }, 60);
  }
  function closeFormulaOverlay() {
    ui.formulaOpen = false;
    const ov = document.getElementById("formula-overlay");
    if (ov) ov.classList.remove("show");
  }

  /* ===== Shared Poster & Backup Helpers ===== */
  function renderPosterCard(poster) {
    if (!poster) return "";
    return `
      <div class="gposter-wrap animate-pop">
        <div class="gposter-header">
          ${ART.renderPosterLightbulbSvg()}
          <div style="flex:1;min-width:0;text-align:center;">
            <div class="gposter-title" style="color:#0f766e;">${escapeHtml(poster.title)}</div>
            <div class="gposter-pill">⭐ ${escapeHtml(poster.subtitle)} ✨</div>
          </div>
          ${ART.renderPosterPencilSvg()}
        </div>
        <div class="gposter-rows">
          ${poster.rows.map(r => `
            <div class="gposter-row" style="background:${r.tint};">
              <div class="gposter-tag" style="background:${r.color};">
                <span class="gposter-num" style="color:${r.color};">${r.num}</span>
                <span>${escapeHtml(r.label)}</span>
              </div>
              <div class="gposter-body">
                <div class="gposter-formula-col">
                  <div class="gposter-formula">
                    ${r.parts.map(pt => pt.c ? `<span style="color:${pt.c};">${escapeHtml(pt.t)}</span>` : `<span>${escapeHtml(pt.t)}</span>`).join("")}
                  </div>
                  <div class="gposter-th">${escapeHtml(r.th)}</div>
                </div>
                <div class="gposter-right">
                  <div class="gposter-bubble">${escapeHtml(r.bubble)}</div>
                  ${ART.renderPosterKidSvg(r.pose)}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="gposter-footer">⭐ ${escapeHtml(poster.footer)} ✨</div>
      </div>
    `;
  }

  function encodeBackup(obj) {
    const clone = { ...obj, online: { ...(obj.online || {}), members: [] } };
    const json = JSON.stringify(clone);
    return BACKUP_PREFIX + btoa(unescape(encodeURIComponent(json)));
  }
  function decodeBackup(str) {
    const raw = String(str || "").trim();
    if (!raw.startsWith(BACKUP_PREFIX)) throw new Error("รหัสไม่ขึ้นต้นด้วย " + BACKUP_PREFIX);
    const json = decodeURIComponent(escape(atob(raw.slice(BACKUP_PREFIX.length).trim())));
    return JSON.parse(json);
  }

  function downloadICS(timeStr) {
    const [hh, mm] = (timeStr || "18:30").split(":");
    const dt = new Date();
    const y = dt.getFullYear(), m = String(dt.getMonth() + 1).padStart(2, "0"), d = String(dt.getDate()).padStart(2, "0");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MathQuest M1//TH",
      "BEGIN:VEVENT",
      `DTSTART:${y}${m}${d}T${hh}${mm}00`,
      `DTEND:${y}${m}${d}T${hh}${String(Math.min(59, Number(mm) + 20)).padStart(2, "0")}00`,
      "RRULE:FREQ=DAILY",
      "SUMMARY:ฝึกคณิต MathQuest ม.1 (วันละ 20 นาที)",
      "DESCRIPTION:ทำภารกิจ 3 อย่าง: ติว 1 บท + สูตรลัด/คิดเลขไว + เกมคณิต!",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mathquest-m1-reminder.ics";
    a.click();
  }

  /* ===== Render Functions ===== */
  function computeWeeklyParentSummary() {
    const today = new Date();
    const dayLabels = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
    const hist = Array.isArray(state.streak && state.streak.historyDates) ? state.streak.historyDates : [];
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      const key = getLocalDateKey(dt);
      last7.push({ lbl: dayLabels[dt.getDay()], key, active: hist.includes(key) });
    }
    const daysActive7 = last7.filter(d => d.active).length;
    const stickersEarned = STICKERS_DEF.filter(s => {
      const p = state.days[s.day];
      return !!(p && (p.chatDone || p.quizPassed || p.gameDone));
    }).length;
    const stars = calcStars();
    const totalStars = LESSONS.DAYS_DATA.length * 3;
    const mistakes = Array.isArray(state.mistakeBook) ? state.mistakeBook : [];
    const mistakesCount = mistakes.length;

    const strongChapters = LESSONS.DAYS_DATA.filter(d => {
      const p = state.days[d.day];
      return !!(p && (p.quizPassed || p.quizBest >= 4 || (p.chatDone && p.gameDone)));
    }).slice(0, 3);

    const mistakeCounts = {};
    mistakes.forEach(m => {
      const dRef = (m.dayRef !== undefined && m.dayRef !== null && !isNaN(Number(m.dayRef))) ? Number(m.dayRef) : 0;
      mistakeCounts[dRef] = (mistakeCounts[dRef] || 0) + 1;
    });
    const reviewCandidates = LESSONS.DAYS_DATA.filter(d => {
      const p = state.days[d.day];
      return (mistakeCounts[d.day] || 0) > 0 || (p && p.quizBest > 0 && p.quizBest < 4);
    }).sort((a, b) => (mistakeCounts[b.day] || 0) - (mistakeCounts[a.day] || 0));
    const reviewChapters = reviewCandidates.slice(0, 3).map(d => ({ day: d.day, shortTitle: d.shortTitle, emoji: d.emoji, mistakes: mistakeCounts[d.day] || 0 }));

    const nextChapter = LESSONS.DAYS_DATA.find(d => {
      const p = state.days[d.day];
      return !(p && p.chatDone && p.quizPassed && p.gameDone);
    }) || LESSONS.DAYS_DATA[0];

    const strongTxt = strongChapters.length > 0 ? strongChapters.map(d => `บทที่ ${d.day} ${d.shortTitle}`).join(", ") : "เพิ่งเริ่มต้น — ค่อยๆ สะสมไปทีละนิดนะ";
    const reviewTxt = reviewChapters.length > 0 ? reviewChapters.map(d => `บทที่ ${d.day} ${d.shortTitle}${d.mistakes > 0 ? ` (${d.mistakes} ข้อ)` : ""}`).join(", ") : "ตอนนี้ยังไม่มีบทที่ติดขัดเลย เยี่ยมมาก!";
    const shareText = [
      `📊 สรุปรายสัปดาห์ MathQuest ม.1 (${state.playerName})`,
      `• ฝึกใน 7 วันล่าสุด: ${daysActive7}/7 วัน`,
      `• ดาวสะสม: ${stars}/${totalStars} ดาว | สติกเกอร์: ${stickersEarned}/${STICKERS_DEF.length} ดวง`,
      `• ข้อรอทวนในสมุด: ${mistakesCount} ข้อ`,
      `• 🌟 เรื่องที่ทำได้ดีแล้ว: ${strongTxt}`,
      `• 💛 เรื่องที่ควรทวนเพิ่ม: ${reviewTxt}`,
      `• 🗓️ แนะนำสัปดาห์หน้า: เริ่มที่บทที่ ${nextChapter.day} ${nextChapter.shortTitle}`
    ].join("\n");

    return { last7, daysActive7, stickersEarned, stars, totalStars, mistakesCount, strongChapters, reviewChapters, nextChapter, shareText };
  }

  function renderWeeklyParentCard() {
    const s = computeWeeklyParentSummary();
    return `
      <div class="card weekly-summary-card stack-sm">
        <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
          <div>
            <div class="text-base font-bold">📊 สรุปรายสัปดาห์สำหรับผู้ปกครอง</div>
            <div class="text-xs text-muted">ดูภาพรวม 7 วันล่าสุดของน้องแบบเข้าใจง่าย ไม่กดดัน</div>
          </div>
          <button data-action="copy-weekly-summary" class="tap-pill btn-primary" style="min-height:32px;padding:3px 12px;">📋 คัดลอกสรุป</button>
        </div>
        ${ui.weeklyCopyMsg ? `<div class="subcard soft-success border-soft-success text-xs font-bold animate-pop">${escapeHtml(ui.weeklyCopyMsg)}</div>` : ""}

        <div class="weekly-stat-grid">
          <div class="weekly-stat-tile">
            <span class="text-xs text-muted font-semibold">📅 ฝึกใน 7 วันล่าสุด</span>
            <span class="weekly-stat-val tabular">${s.daysActive7}/7 วัน</span>
          </div>
          <div class="weekly-stat-tile">
            <span class="text-xs text-muted font-semibold">🎨 สติกเกอร์สะสม</span>
            <span class="weekly-stat-val tabular">${s.stickersEarned}/${STICKERS_DEF.length} ดวง</span>
          </div>
          <div class="weekly-stat-tile">
            <span class="text-xs text-muted font-semibold">📒 ข้อรอทวน</span>
            <span class="weekly-stat-val tabular">${s.mistakesCount} ข้อ</span>
          </div>
        </div>

        <div class="weekly-day-strip">
          ${s.last7.map(d => `<div class="weekly-day-dot ${d.active ? "active" : ""}">${d.lbl}<br/>${d.active ? "✅" : "·"}</div>`).join("")}
        </div>

        <div class="grid-2" style="gap:8px;">
          <div class="subcard stack-xs">
            <div class="text-xs font-bold text-primary">🌟 เรื่องที่ทำได้ดีแล้ว</div>
            ${s.strongChapters.length > 0
              ? `<div class="flex-wrap" style="gap:5px;">${s.strongChapters.map(d => `<span class="badge-pill soft-success" style="min-height:24px;padding:1px 9px;">${d.emoji} บทที่ ${d.day} ${escapeHtml(d.shortTitle)}</span>`).join("")}</div>`
              : `<div class="text-xs text-muted">เพิ่งเริ่มต้นจ้า ลองทำวันละ 5–10 นาทีเดี๋ยวก็เก่งขึ้นแล้ว!</div>`}
          </div>
          <div class="subcard stack-xs">
            <div class="text-xs font-bold" style="color:#b45309;">💛 เรื่องที่ควรทวนเพิ่ม</div>
            ${s.reviewChapters.length > 0
              ? `<div class="flex-wrap" style="gap:5px;">${s.reviewChapters.map(d => `<button data-action="go-day-learn" data-day="${d.day}" class="tap-pill soft-warning border-soft-warning" style="min-height:24px;padding:1px 9px;">${d.emoji} บทที่ ${d.day} ${escapeHtml(d.shortTitle)}${d.mistakes > 0 ? ` (${d.mistakes})` : ""}</button>`).join("")}</div>`
              : `<div class="text-xs text-muted">✨ ตอนนี้ยังไม่มีบทที่ติดขัดเลย เยี่ยมมาก!</div>`}
          </div>
        </div>

        <div class="subcard flex-between" style="flex-wrap:wrap;gap:8px;background:var(--soft-primary);border-color:var(--border-soft-primary);">
          <div class="text-xs"><strong>🗓️ แนะนำสัปดาห์หน้า:</strong> ชวนน้องไปต่อที่ <strong>${s.nextChapter.emoji} บทที่ ${s.nextChapter.day}: ${escapeHtml(s.nextChapter.shortTitle)}</strong> วันละนิด 5–10 นาทีก็พอครับ</div>
          <div class="flex-wrap" style="gap:6px;">
            <button data-action="go-day-learn" data-day="${s.nextChapter.day}" class="tap-pill btn-primary" style="min-height:30px;padding:2px 10px;">📖 ไปเริ่มบทที่ ${s.nextChapter.day}</button>
            ${s.mistakesCount > 0 ? `<button data-action="open-mistakes" class="tap-pill soft-warning border-soft-warning" style="min-height:30px;padding:2px 10px;">📒 ชวนทวนข้อพลาด (${s.mistakesCount} ข้อ)</button>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    const lv = calcLevel(state.xp);
    const tier = getDifficultyTier(Math.max(lv.lv, state.level || 1));
    const rankInfo = getMyRankSummary();
    const certs = state.certificates || [];
    return `
      <header class="card stack-sm">
        <div class="flex-between">
          <div class="row-center" style="min-width:0;gap:10px;">
            <button data-action="set-tab" data-tab="coach" class="app-brand-icon-wrap" title="MathQuest ม.1" aria-label="MathQuest ม.1">
              <img src="app-icon.png" alt="MathQuest ม.1" class="app-brand-icon" onerror="this.parentElement.style.display='none'" />
            </button>
            <div class="row-center" data-action="set-tab" data-tab="profile" style="cursor:pointer;min-width:0;">
              <div class="chibi-box">${ART.renderChibiAvatarSvg(state.avatarConfig, 54, true)}</div>
              <div style="min-width:0;">
                <div class="flex-wrap" style="gap:6px;">
                  <span class="text-lg font-bold">${escapeHtml(state.playerName)}</span>
                  <span class="badge-pill soft-primary text-primary">Lv.${lv.lv} ${escapeHtml(lv.title)}</span>
                  <span class="badge-pill ${tier.badgeClass}" style="min-height:24px;padding:1px 8px;">${tier.label}</span>
                </div>
                <div class="text-xs text-muted">MathQuest ม.1 • ค่อยๆ ฝึกวันละนิดอย่างสบายใจ (บทที่ 0–14)</div>
              </div>
            </div>
          </div>
          <div class="flex-wrap">
            ${!state.calmMode ? `<button data-action="set-tab" data-tab="badges" class="tap-pill soft-chart-3 border-soft-primary tabular">🏆 #${rankInfo.rank}/${rankInfo.total}</button>` : ""}
            <button data-action="open-shop" class="tap-pill soft-warning border-soft-warning tabular">🪙 ${state.coins || 0}</button>
            <span class="badge-pill soft-warning tabular">🔥 ${state.streak.count} วันติด</span>
            <button data-action="open-formula" class="tap-pill soft-chart-2 border-soft-primary">🔍 สูตรลัด</button>
            <button data-action="toggle-header-settings" class="tap-pill ${ui.showHeaderSettings ? "soft-primary border-soft-primary" : "btn-card"}">⚙️</button>
          </div>
        </div>

        ${ui.showHeaderSettings ? `
          <div class="subcard flex-wrap animate-pop" style="padding:8px 10px;">
            <button data-action="toggle-calm-mode" class="tap-pill ${state.calmMode ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">${state.calmMode ? "🌿 โหมดเรียนสบาย: เปิดอยู่ (ซ่อนคู่แข่ง)" : "🏆 โหมดแข่งขัน: เปิดคู่แข่งและอันดับ"}</button>
            <button data-action="toggle-sound" class="tap-pill ${state.soundOn ? "soft-primary border-soft-primary" : "text-muted"}">${state.soundOn ? "🔊 เปิดเสียงชม" : "🔇 ปิดเสียง"}</button>
            <button data-action="cycle-bg" class="tap-pill soft-chart-2">🎨 พื้นหลัง: ${(BG_THEMES.find(b => b.id === state.bgTheme) || BG_THEMES[0]).label}</button>
            <button data-action="toggle-theme" class="tap-pill">${state.theme === "dark" ? "☀️ โหมดสว่าง" : "🌙 โหมดกลางคืน"}</button>
          </div>
        ` : ""}

        <div class="subcard flex-between" style="padding:9px 12px;">
          <div class="stack-xs" style="min-width:160px;flex:1;">
            <div class="text-xs font-bold text-primary tabular">⚡ ${state.xp} XP • ⭐ ${calcStars()}/${LESSONS.DAYS_DATA.length * 3} ดาว <span class="text-muted font-semibold">• ${escapeHtml(state.calmMode ? "ค่อยๆ ฝึกวันละนิดก็เก่งขึ้นทุกวันแล้ว!" : rankInfo.hint)}</span></div>
            <div class="progress-track" style="width:100%;max-width:260px;"><div class="progress-fill" style="width:${lv.pct}%"></div></div>
          </div>
          <div class="flex-wrap">
            ${certs.length > 0 ? `<button data-action="view-cert" data-cid="${escapeHtml(certs[0].id)}" class="tap-pill soft-warning border-soft-warning">📜 ใบรับรอง (${certs.length})</button>` : ""}
            ${!state.calmMode ? `<button data-action="go-mock-a" class="tap-pill btn-primary font-bold">🏆 สอบจำลอง 70 คะแนน</button>` : ""}
          </div>
        </div>

        ${ui.levelUpInfo ? `
          <div class="levelup-banner animate-pop">
            <div class="text-sm font-bold">🎉 LEVEL UP! อัพเป็น Lv.${ui.levelUpInfo.lv} (${escapeHtml(ui.levelUpInfo.title)}) +${ui.levelUpInfo.coins} 🪙</div>
            <button data-action="dismiss-levelup" class="tap-pill btn-card">รับทราบ ✨</button>
          </div>
        ` : ""}
        ${ui.badgeBonusBanner ? `
          <div class="subcard soft-success border-soft-success flex-between animate-pop">
            <div class="text-xs font-bold">${escapeHtml(ui.badgeBonusBanner)}</div>
            <button data-action="dismiss-badge-bonus" class="tap-pill btn-card">รับทราบ ✨</button>
          </div>
        ` : ""}
        ${!storageOk ? `<div class="subcard soft-warning border-soft-warning text-xs font-semibold">⚠️ เบราว์เซอร์โหมดนี้ไม่บันทึกข้อมูลถาวร แนะนำเปิดใน Safari/Chrome โหมดปกติค่ะ</div>` : ""}
      </header>
    `;
  }

  function renderDesktopTabs() {
    return `<nav class="desktop-tabs no-scrollbar">${TABS.map(t => {
      const lbl = t.id === "badges" && state.calmMode ? "🛍️ ร้าน & รางวัล" : t.label;
      return `<button data-action="set-tab" data-tab="${t.id}" class="tap-btn ${state.activeTab === t.id ? "btn-primary" : "btn-card"}">${lbl}</button>`;
    }).join("")}</nav>`;
  }

  function renderMobileBottomNav() {
    return `<nav class="mobile-bottom-nav" aria-label="เมนูหลัก">${TABS.map(t => `<button data-action="set-tab" data-tab="${t.id}" class="mobile-nav-btn ${state.activeTab === t.id ? "active" : ""}"><span style="font-size:18px;line-height:1;">${t.icon}</span><span>${t.short}</span></button>`).join("")}</nav>`;
  }

  function renderDayStrip() {
    const totalDays = LESSONS.DAYS_DATA.length;
    const curIdx = Math.max(0, LESSONS.DAYS_DATA.findIndex(d => d.day === state.currentDay));
    const pills = LESSONS.DAYS_DATA.map(d => {
      const p = state.days[d.day];
      const cur = state.currentDay === d.day;
      const dot = (done) => `<span class="dot ${done ? "dot-done" : ""}"></span>`;
      return `<button data-action="select-day" data-day="${d.day}" ${cur ? 'data-active-day="1"' : ""} class="day-pill ${cur ? "soft-primary-strong border-soft-primary" : ""}">
        <div class="flex-between" style="gap:6px;"><span class="text-xs font-bold">${d.emoji} บทที่ ${d.day}</span><span style="display:flex;gap:3px;">${dot(p.chatDone)}${dot(p.quizPassed)}${dot(p.gameDone)}</span></div>
        <div class="text-xs text-muted" style="margin-top:2px;">${escapeHtml(d.shortTitle)}</div>
      </button>`;
    }).join("");

    return `<div class="day-strip-shell">
      <div class="day-strip-head">
        <span class="text-xs font-bold text-primary">📚 เลือกบทเรียน (บทที่ ${state.currentDay} • มี ${totalDays} บท)</span>
        <div class="flex-wrap" style="gap:6px;">
          <button data-action="step-day" data-delta="-1" ${curIdx <= 0 ? "disabled" : ""} class="tap-pill btn-card" style="min-height:28px;padding:2px 9px;">◀ บทก่อน</button>
          <button data-action="step-day" data-delta="1" ${curIdx >= totalDays - 1 ? "disabled" : ""} class="tap-pill btn-card" style="min-height:28px;padding:2px 9px;">บทถัดไป ▶</button>
          <button data-action="toggle-all-days" class="tap-pill ${ui.showAllDays ? "soft-primary-strong border-soft-primary" : "soft-chart-2"}" style="min-height:28px;padding:2px 10px;">${ui.showAllDays ? "↔️ แบบแถบเลื่อน" : `📋 ดูครบทุกบท (${totalDays})`}</button>
        </div>
      </div>
      ${ui.showAllDays
        ? `<div id="day-strip-box" class="day-strip day-strip-grid">${pills}</div>`
        : `<div class="day-strip-wrap">
            <button data-action="scroll-days" data-dir="-1" class="day-scroll-btn" aria-label="เลื่อนดูบทก่อนหน้า">◀</button>
            <div id="day-strip-box" class="day-strip">${pills}</div>
            <button data-action="scroll-days" data-dir="1" class="day-scroll-btn" aria-label="เลื่อนดูบทถัดไป">▶</button>
          </div>`}
    </div>`;
  }

  function renderWbTokens(tokens) {
    return (tokens || []).map(tok => {
      if (tok.strike) return `<span class="wb-strike">${escapeHtml(tok.strike)}</span>`;
      const colorCls = tok.c === "red" ? "wb-tok-red" : tok.c === "black" ? "wb-tok-black" : "wb-tok-blue";
      if (tok.box) return `<span class="wb-tok-box">${escapeHtml(tok.t)}</span>`;
      return `<span class="${colorCls}">${escapeHtml(tok.t)}</span>`;
    }).join("");
  }

  function renderWhiteboardPlayer(day) {
    const wb = WHITEBOARD[day.day];
    if (!wb) return "";
    const totalSteps = getWbTotalSteps(wb);
    const curStep = Math.max(0, Math.min(ui.wbStep, totalSteps));

    let running = 0;
    let activeSpeech = wb.introSpeech || "";
    const probsHtml = wb.problems.map(p => {
      const shownSteps = [];
      (p.steps || []).forEach(st => {
        running++;
        if (running <= curStep) {
          shownSteps.push(st);
          if (ui.wbStep !== 999 && running === curStep && st.speech) activeSpeech = st.speech;
        }
      });
      if (shownSteps.length === 0) return "";
      const allDone = shownSteps.length === (p.steps || []).length;

      let bodyHtml = "";
      if (p.mode === "pairs") {
        bodyHtml = `
          <div class="wb-pair-list">
            ${shownSteps.map(st => `
              <div class="wb-pair-col">
                <span>${escapeHtml(st.top)}</span>
                <span class="${st.strikeBot ? "wb-strike" : ""}">${escapeHtml(st.bot)}</span>
              </div>
            `).join("")}
          </div>
          ${allDone && p.summary ? `<div style="width:100%;"><span class="wb-summary-pill">✅ ${escapeHtml(p.summary)}</span></div>` : ""}
        `;
      } else {
        bodyHtml = `
          <div class="wb-line-steps">
            ${shownSteps.map(st => `<div class="wb-line-item">${renderWbTokens(st.tokens)}</div>`).join("")}
            ${allDone && p.summary ? `<div><span class="wb-summary-pill">✅ ${escapeHtml(p.summary)}</span></div>` : ""}
          </div>
        `;
      }

      return `
        <div class="wb-prob-row">
          <div class="wb-prob-num">${escapeHtml(p.num)} ${escapeHtml(p.label)}</div>
          ${bodyHtml}
        </div>
      `;
    }).join("");

    const defHtml = (wb.defParts || []).map(pt => pt.u ? `<span class="wb-uline-red">${escapeHtml(pt.t)}</span>` : escapeHtml(pt.t)).join("");

    return `
      <div class="wb-studio animate-pop">
        <div class="flex-between" style="color:#f8fafc;">
          <div class="text-sm font-bold">🧑‍🏫 กระดานครูติว 3 สี (เข้าใจหลักการแล้ว มาดูครูพาทำโจทย์ทีละขั้น!)</div>
          <span class="badge-pill tabular" style="background:rgba(20,184,166,0.22);color:#99f6e4;border:1px solid rgba(45,212,191,0.45);min-height:24px;padding:1px 10px;">ขั้นที่ ${curStep} / ${totalSteps}</span>
        </div>

        <div class="wb-frame">
          <div class="wb-clip"></div>
          <div class="wb-board">
            <div class="wb-tag-red">${escapeHtml(wb.tag || "#สอบเข้าม.1")}</div>
            <div class="wb-title-wrap"><span class="wb-title-blue">${escapeHtml(wb.title)}</span></div>
            <div class="wb-def">${defHtml}</div>
            <div class="wb-prompt-red">${escapeHtml(wb.prompt)}</div>
            <div class="wb-problems">
              ${probsHtml || `<div class="text-center text-xs" style="color:#64748b;padding:18px 0;">กดปุ่ม <strong>▶️ เขียนขั้นต่อไป</strong> ด้านล่างเพื่อให้ครูเริ่มเขียนบนกระดานจ้า!</div>`}
            </div>
          </div>
          <div class="wb-tray">
            <div class="wb-tray-left">
              <span class="wb-eraser"></span>
              <span class="wb-marker blue"></span>
              <span class="wb-marker red"></span>
            </div>
            <div class="wb-tray-right">
              <span class="wb-magnet" style="background:#ef4444;"></span>
              <span class="wb-magnet" style="background:#facc15;"></span>
              <span class="wb-magnet" style="background:#ec4899;"></span>
              <span class="wb-magnet" style="background:#38bdf8;"></span>
            </div>
          </div>
        </div>

        <div class="wb-teacher-speech">
          <div><strong>👩‍🏫 ครูอธิบาย:</strong> ${escapeHtml(activeSpeech)}</div>
          <button data-action="wb-speak" data-text="${escapeHtml(activeSpeech)}" class="tap-pill soft-primary border-soft-primary" style="flex-shrink:0;min-height:32px;padding:2px 10px;">🔊 ฟัง</button>
        </div>
        ${ui.wbVoiceMsg ? `<div class="subcard soft-warning border-soft-warning text-xs animate-pop" style="margin-top:4px;">${escapeHtml(ui.wbVoiceMsg)}</div>` : ""}

        <div class="wb-controls">
          <div class="flex-wrap">
            <button data-action="wb-next" ${curStep >= totalSteps ? "disabled" : ""} class="tap-pill wb-cta">▶️ เขียนขั้นต่อไป</button>
            <button data-action="wb-toggle-auto" class="tap-pill ${ui.wbAuto ? "wb-auto-on" : ""}">${ui.wbAuto ? "⏸️ หยุดเล่น" : "🎬 เล่นอัตโนมัติ"}</button>
            <button data-action="wb-toggle-speed" class="tap-pill">${(ui.wbSpeedMs || 5000) >= 4500 ? "🐢 ช้าๆ (5 วิ)" : "🚶 ปกติ (3.5 วิ)"}</button>
          </div>
          <div class="flex-wrap">
            <button data-action="wb-all" class="tap-pill">👀 ดูครบทั้งกระดาน</button>
            <button data-action="wb-reset" class="tap-pill">↺ ลบกระดาน</button>
          </div>
        </div>
      </div>
    `;
  }

  const TT_TRICKY_PAIRS = [
    [6, 7], [6, 8], [6, 9], [7, 8],
    [7, 9], [8, 9], [6, 12], [7, 12],
    [8, 12], [9, 12], [11, 12], [12, 12]
  ];
  const TT_TIPS = {
    "6x7": "6×6=36 บวกอีก 6 = 42",
    "6x8": "จำคล้อง: หกแปดสี่สิบแปด!",
    "6x9": "60 − 6 = 54 (5+4=9)",
    "7x8": "เรียงเลข 5, 6 = 7 × 8 → 56!",
    "7x9": "70 − 7 = 63 (6+3=9)",
    "8x9": "80 − 8 = 72 (7+2=9)",
    "6x12": "60 + 12 = 72",
    "7x12": "70 + 14 = 84",
    "8x12": "80 + 16 = 96",
    "9x12": "90 + 18 = 108",
    "11x12": "120 + 12 = 132",
    "12x12": "120 + 24 = 144!"
  };
  function getTtTip(a, b) {
    return TT_TIPS[`${a}x${b}`] || TT_TIPS[`${b}x${a}`] || `${a}×${Math.max(1, b - 1)} = ${a * (b - 1)} บวกอีก ${a}`;
  }
  function buildTtDrillQuestions(scope, mother) {
    let pool = [];
    if (scope === "tricky") {
      pool = TT_TRICKY_PAIRS.map(p => ({ a: p[0], b: p[1] }));
    } else if (scope === "mother" && typeof mother === "number") {
      for (let b = 2; b <= 12; b++) pool.push({ a: mother, b });
    } else {
      for (let a = 2; a <= 12; a++) {
        for (let b = 2; b <= 12; b++) {
          if (a <= b) pool.push({ a, b });
        }
      }
    }
    return shuffleArray(pool).slice(0, 10).map(pair => {
      const ans = pair.a * pair.b;
      const optSet = new Set([ans]);
      const cands = [
        pair.a * (pair.b + 1),
        pair.a * Math.max(1, pair.b - 1),
        (pair.a + 1) * pair.b,
        Math.max(1, pair.a - 1) * pair.b,
        ans + 2, ans - 2, ans + 4, ans + 10, Math.max(2, ans - 10)
      ];
      shuffleArray(cands).forEach(v => { if (optSet.size < 4 && v > 0) optSet.add(v); });
      const options = shuffleArray(Array.from(optSet));
      return {
        a: pair.a,
        b: pair.b,
        ans,
        options,
        answerIdx: options.indexOf(ans),
        tip: getTtTip(pair.a, pair.b)
      };
    });
  }

  function renderTimesTableStudio() {
    const tab = ui.ttTab || "table";
    const mother = ui.ttMother !== undefined ? ui.ttMother : 7;
    const isTricky = mother === "tricky";
    let body = "";

    if (tab === "table") {
      const rows = isTricky
        ? TT_TRICKY_PAIRS.map(p => ({ a: p[0], b: p[1], hot: true }))
        : Array.from({ length: 12 }, (_, i) => ({ a: Number(mother), b: i + 1, hot: !!TT_TIPS[`${mother}x${i + 1}`] || !!TT_TIPS[`${i + 1}x${mother}`] }));
      const speakText = isTricky
        ? "คู่สูตรคูณชอบพลาด: " + TT_TRICKY_PAIRS.slice(0, 6).map(p => `${p[0]} คูณ ${p[1]} เท่ากับ ${p[0] * p[1]}`).join(", ")
        : `สูตรคูณแม่ ${mother}: ` + Array.from({ length: 12 }, (_, i) => `${mother} คูณ ${i + 1} ได้ ${Number(mother) * (i + 1)}`).join(", ");

      body = `
        <div class="tt-m-pills">
          ${Array.from({ length: 11 }, (_, i) => i + 2).map(m => `
            <button data-action="tt-set-mother" data-m="${m}" class="tap-pill ${mother === m ? "btn-primary" : "btn-card"}" style="min-height:30px;padding:2px 10px;">แม่ ${m}</button>
          `).join("")}
          <button data-action="tt-set-mother" data-m="tricky" class="tap-pill ${isTricky ? "btn-primary" : "soft-warning border-soft-warning"}" style="min-height:30px;padding:2px 10px;">🔥 คู่ชอบพลาด</button>
        </div>
        <div class="flex-between">
          <div class="text-xs font-bold text-primary">${isTricky ? "🔥 12 คู่สูตรคูณที่เด็กมักสะดุด (จำคู่สีทองนี้ให้แม่น!)" : `✖️ ตารางสูตรคูณแม่ ${mother} (กรอบสีทองคือคู่ที่ควรเน้น!)`}</div>
          <button data-action="tt-speak-mother" data-text="${escapeHtml(speakText)}" class="tap-pill soft-primary border-soft-primary" style="min-height:28px;padding:2px 10px;">🔊 ฟังเสียงไทย</button>
        </div>
        <div class="tt-grid">
          ${rows.map(r => {
            const ans = r.a * r.b;
            const pct = isTricky ? Math.min(100, Math.round((ans / 144) * 100)) : Math.round((r.b / 12) * 100);
            const tip = TT_TIPS[`${r.a}x${r.b}`] || TT_TIPS[`${r.b}x${r.a}`] || "";
            return `<div class="tt-cell ${r.hot ? "tt-hot" : ""}">
              <div class="tt-eq tabular">${r.a} × ${r.b} = <strong>${ans}</strong></div>
              <div class="tt-bar-track"><div class="tt-bar-fill" style="width:${pct}%"></div></div>
              ${tip ? `<div class="tt-tip">💡 ${escapeHtml(tip)}</div>` : ""}
            </div>`;
          }).join("")}
        </div>
      `;
    } else if (tab === "drill") {
      const dr = ui.ttDrill;
      if (!dr) {
        const canMother = typeof mother === "number";
        body = `
          <div class="subcard stack-sm text-center" style="padding:16px;">
            <div class="text-sm font-bold">🌿 ฝึกสุ่มสูตรคูณ 10 ข้อ (ไม่จับเวลา • ค่อยๆ คิดได้เลย!)</div>
            <div class="flex-wrap" style="justify-content:center;">
              <button data-action="tt-set-scope" data-scope="all" class="tap-pill ${ui.ttDrillScope === "all" ? "btn-primary" : "btn-card"}">รวมแม่ 2–12</button>
              <button data-action="tt-set-scope" data-scope="tricky" class="tap-pill ${ui.ttDrillScope === "tricky" ? "btn-primary" : "soft-warning border-soft-warning"}">🔥 เฉพาะคู่ชอบพลาด</button>
              ${canMother ? `<button data-action="tt-set-scope" data-scope="mother" class="tap-pill ${ui.ttDrillScope === "mother" ? "btn-primary" : "btn-card"}">เฉพาะแม่ ${mother}</button>` : ""}
            </div>
            <div><button data-action="tt-start-drill" class="tap-btn btn-primary">🌿 เริ่มฝึก 10 ข้อ (ไม่จับเวลา)</button></div>
          </div>
        `;
      } else if (dr.finished) {
        body = `
          <div class="subcard soft-success border-soft-success text-center stack-sm animate-pop" style="padding:18px;">
            <div class="text-2xl">🌱🎉</div>
            <div class="text-base font-bold">จบแล้ว! หนูทำถูก ${dr.score} / ${dr.rounds.length} ข้อ!</div>
            <div class="text-xs font-semibold">${escapeHtml(dr.xpNote)}</div>
            <div class="flex-wrap" style="justify-content:center;">
              <button data-action="tt-start-drill" class="tap-btn btn-primary">🔄 ฝึกสุ่มอีกรอบ</button>
              <button data-action="tt-set-tab" data-ttab="table" class="tap-btn btn-card">✖️ กลับไปดูตาราง</button>
            </div>
          </div>
        `;
      } else {
        const q = dr.rounds[dr.idx];
        body = `
          <div class="subcard stack-sm animate-pop">
            <div class="flex-between">
              <span class="badge-pill soft-primary tabular">ข้อ ${dr.idx + 1}/${dr.rounds.length}</span>
              <span class="badge-pill soft-success">🌿 ไม่จับเวลา • ถูก ${dr.score} ข้อ</span>
            </div>
            <div class="text-xl font-bold text-center tabular" style="padding:8px 0;">${q.a} × ${q.b} = ?</div>
            <div class="grid-2">
              ${q.options.map((opt, i) => {
                let cls = "";
                if (dr.picked !== null) {
                  if (i === q.answerIdx) cls = "soft-success border-soft-success font-bold";
                  else if (i === dr.picked) cls = "soft-tryagain";
                }
                return `<button data-action="tt-answer" data-o="${i}" ${dr.picked !== null ? "disabled" : ""} class="choice-btn text-center font-bold tabular ${cls}">${String.fromCharCode(65 + i)}. ${opt}</button>`;
              }).join("")}
            </div>
            ${dr.picked !== null ? `
              <div class="subcard flex-between ${dr.picked === q.answerIdx ? "soft-success border-soft-success" : "soft-tryagain"}">
                <div class="text-xs"><strong>${dr.picked === q.answerIdx ? "✅ เยี่ยมมาก!" : `💛 เกือบแล้ว! คำตอบคือ ${q.ans}`}</strong> • 💡 ${escapeHtml(q.tip)}</div>
                <button data-action="tt-next" class="tap-btn btn-primary">${dr.idx + 1 < dr.rounds.length ? "ข้อถัดไป ➡️" : "ดูสรุป 🎉"}</button>
              </div>
            ` : ""}
          </div>
        `;
      }
    } else {
      const squares = Array.from({ length: 14 }, (_, i) => i + 2);
      const convs = [
        ["1/2", "0.5", "50%"],
        ["1/4", "0.25", "25%"],
        ["3/4", "0.75", "75%"],
        ["1/5", "0.2", "20%"],
        ["1/10", "0.1", "10%"],
        ["1/8", "0.125", "12.5%"]
      ];
      const words = [
        ["รวมกัน / เพิ่มขึ้น", "+"],
        ["ต่างกัน / เหลือ / มากกว่าอยู่", "−"],
        ["ของ / เท่าของ", "×"],
        ["แบ่งเท่าๆ กัน / ชิ้นละ", "÷"],
        ["เป็น / คือ / ได้", "="]
      ];
      body = `
        <div class="tt-cheat-grid">
          <div class="subcard stack-xs">
            <div class="text-xs font-bold text-primary">🔢 คูณตัวมันเอง (2²–15²)</div>
            <div class="tt-cheat-list tabular">
              ${squares.map(n => `<div class="tt-cheat-row"><span>${n} × ${n}</span><strong>= ${n * n}</strong></div>`).join("")}
            </div>
          </div>
          <div class="subcard stack-xs">
            <div class="text-xs font-bold text-primary">💎 6 คู่แปลงทองคำ</div>
            <div class="tt-cheat-list tabular">
              ${convs.map(c => `<div class="tt-cheat-row"><span><strong>${c[0]}</strong></span><span>= ${c[1]} = <strong style="color:var(--primary);">${c[2]}</strong></span></div>`).join("")}
            </div>
            <div class="text-xs text-muted" style="margin-top:4px;">จำไว้: 1/8 = 0.125 → 3/8 = 37.5%, 5/8 = 62.5%!</div>
          </div>
          <div class="subcard stack-xs">
            <div class="text-xs font-bold text-primary">📖 แปลคำโจทย์ไทย → เครื่องหมาย</div>
            <div class="tt-cheat-list">
              ${words.map(w => `<div class="tt-cheat-row"><span>${escapeHtml(w[0])}</span><strong style="color:#dc2626;font-size:15px;">${w[1]}</strong></div>`).join("")}
            </div>
            <div class="text-xs text-muted" style="margin-top:4px;">ขีดเส้นใต้คำเหล่านี้ก่อนคำนวณทุกครั้ง!</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="tt-studio animate-pop">
        <div class="flex-between">
          <div class="text-sm font-bold text-primary">🧮 ห้องฝึกสูตรคูณ & คู่ช่วยจำพื้นฐาน</div>
          <div class="flex-wrap" style="gap:6px;">
            <button data-action="tt-set-tab" data-ttab="table" class="tap-pill ${tab === "table" ? "btn-primary" : "btn-card"}" style="min-height:30px;padding:2px 10px;">✖️ ตาราง 2–12</button>
            <button data-action="tt-set-tab" data-ttab="drill" class="tap-pill ${tab === "drill" ? "btn-primary" : "btn-card"}" style="min-height:30px;padding:2px 10px;">🌿 ฝึกสุ่มไม่จับเวลา</button>
            <button data-action="tt-set-tab" data-ttab="cheats" class="tap-pill ${tab === "cheats" ? "btn-primary" : "btn-card"}" style="min-height:30px;padding:2px 10px;">✨ คู่ช่วยจำ</button>
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  function renderLearnGuideView(day) {
    const g = GUIDES[day.day];
    if (!g) {
      return `<div class="subcard text-center text-sm text-muted">ยังไม่มีสรุปเนื้อหาสำหรับวันนี้ กดปุ่ม "ฝึกกับโค้ช" ได้เลย!</div>`;
    }
    const picked = ui.guideCheckPicked;
    const isAnswered = picked !== null && picked !== undefined;
    const isCorrect = isAnswered && picked === g.quickCheck.answerIdx;

    return `
      <div class="stack-md animate-pop">
        <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
          <div class="stack-xs" style="gap:4px;">
            <div class="text-lg font-bold text-primary">📖 ${escapeHtml(g.headline)}</div>
            <div class="text-xs text-muted">${day.emoji} ${escapeHtml(calmLabel(day.title))}</div>
            ${EXAM_MATCH_MAP[day.day] ? `<div class="flex-wrap" style="gap:6px;align-items:center;"><span class="exam-match-badge">${escapeHtml(EXAM_MATCH_MAP[day.day].badge)}</span><span class="text-xs text-muted">${escapeHtml(EXAM_MATCH_MAP[day.day].note)}</span></div>` : ""}
          </div>
          <span class="badge-pill soft-success" style="min-height:26px;">🌿 ค่อยๆ อ่านตามจังหวะของหนู</span>
        </div>

        ${ui.wbVoiceMsg ? `<div class="subcard soft-warning border-soft-warning text-xs animate-pop">${escapeHtml(ui.wbVoiceMsg)}</div>` : ""}

        <div class="lesson-story-box">
          <div class="flex-between" style="align-items:flex-start;gap:8px;">
            <div><strong>💡 เล่าให้เห็นภาพก่อน:</strong> ${escapeHtml(g.story)}</div>
            <button data-action="speak-thai" data-text="${escapeHtml(g.story)}" class="speak-mini-btn">🔊 ฟัง</button>
          </div>
        </div>

        ${g.svg ? ART.renderMathSvg(g.svg) : ""}

        <div class="stack-xs">
          <div class="text-sm font-bold">🧠 ปูพื้นฐานทีละเรื่อง (เข้าใจก่อนว่าคืออะไร • ดูภาพทีละเรื่อง ไม่รีบ!)</div>
          <div class="grid-2">
            ${g.concepts.map(c => {
              const readTxt = `${c.title}. ${c.whatIs || ""} ${c.body || ""}`;
              return `
              <div class="concept-card">
                <div class="concept-head" style="justify-content:space-between;">
                  <div class="row-center" style="gap:8px;">
                    <span class="concept-badge">${escapeHtml(c.badge)}</span>
                    <span class="text-sm font-bold">${escapeHtml(c.title)}</span>
                  </div>
                  <button data-action="speak-thai" data-text="${escapeHtml(readTxt)}" class="speak-mini-btn">🔊 ฟัง</button>
                </div>
                ${c.whatIs ? `<div class="concept-what"><strong>💡 คืออะไร:</strong> ${escapeHtml(c.whatIs)}</div>` : ""}
                ${c.visual && ART.renderConceptVisualSvg ? `<div class="concept-visual">${ART.renderConceptVisualSvg(c.visual)}</div>` : ""}
                <div class="concept-body"><strong>🎯 วิธีคิด:</strong> ${escapeHtml(c.body)}</div>
                ${c.miniExample ? `<div class="concept-example">ตัวอย่าง: ${escapeHtml(c.miniExample)}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
        </div>

        ${day.day === 0 ? renderTimesTableStudio() : ""}

        ${renderWhiteboardPlayer(day)}

        <div class="walkthrough-box">
          <div class="flex-between" style="gap:8px;">
            <div class="text-sm font-bold text-primary">🪜 ${escapeHtml(g.walkthrough.title)}</div>
            <button data-action="speak-thai" data-text="${escapeHtml(`${g.walkthrough.title}. โจทย์: ${g.walkthrough.question}. ${g.walkthrough.steps.join(". ")}. คำตอบคือ ${g.walkthrough.answer}`)}" class="speak-mini-btn">🔊 ฟัง</button>
          </div>
          <div class="text-xs text-muted"><strong>โจทย์:</strong> ${escapeHtml(g.walkthrough.question)}</div>
          <div class="stack-xs">
            ${g.walkthrough.steps.map(st => `<div class="walkthrough-step">${escapeHtml(st)}</div>`).join("")}
          </div>
          <div class="walkthrough-answer">✅ คำตอบ: ${escapeHtml(g.walkthrough.answer)}</div>
          <div class="way-shortcut">
            <div>${escapeHtml(g.walkthrough.shortcutNote)}</div>
            ${Array.isArray(g.walkthrough.shortcutSteps) ? `<div class="stack-xs" style="margin-top:6px;">${g.walkthrough.shortcutSteps.map(s => `<div style="padding-left:8px;border-left:2px solid var(--warning);">${escapeHtml(s)}</div>`).join("")}</div>` : ""}
          </div>
        </div>

        <div class="selfcheck-box">
          <div class="text-sm font-bold">✨ เช็กความเข้าใจเบาๆ 1 ข้อ (ไม่จับเวลา!)</div>
          <div class="text-sm font-semibold">${escapeHtml(g.quickCheck.q)}</div>
          <div class="grid-2">
            ${g.quickCheck.options.map((opt, idx) => {
              let cls = "";
              if (isAnswered) {
                if (idx === g.quickCheck.answerIdx) cls = "soft-success border-soft-success font-bold";
                else if (picked === idx) cls = "soft-tryagain";
              }
              return `<button data-action="pick-guide-check" data-o="${idx}" ${isAnswered ? "disabled" : ""} class="choice-btn ${cls}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
          ${isAnswered ? `
            <div class="subcard animate-pop ${isCorrect ? "soft-success border-soft-success" : "soft-tryagain"} text-xs">
              <strong>${isCorrect ? "🎉 เข้าใจแม่นเป๊ะ! (+10 XP)" : "💛 เกือบถูกแล้ว! มาดูเฉลยกันนะ:"}</strong> ${escapeHtml(g.quickCheck.explain)}
            </div>
          ` : ""}
        </div>

        <div class="flex-wrap" style="justify-content:center;padding-top:4px;">
          <button data-action="go-coach-practice" class="tap-btn btn-primary" style="font-size:14px;">💬 เข้าใจแล้ว! ไปฝึกทำโจทย์กับโค้ช บทที่ ${day.day} ➡️</button>
          <button data-action="set-tab" data-tab="formulas" class="tap-btn btn-card">📘 ดูโปสเตอร์สูตรลัด บทที่ ${day.day}</button>
        </div>
      </div>
    `;
  }

  /* ----- Daily Guided Card ("แผนฝึกวันนี้ 5–10 นาที") ----- */
  function renderTodayPlanCard(day) {
    const q = state.dailyQuest || {};
    const done1 = !!q.coach;
    const done2 = !!q.formulaQuiz;
    const done3 = !!q.game;
    const doneCount = (done1 ? 1 : 0) + (done2 ? 1 : 0) + (done3 ? 1 : 0);
    const nextStep = !done1 ? 1 : !done2 ? 2 : !done3 ? 3 : 0;
    const step1Text = day.day === 0 ? "1. อ่านปูพื้นฐาน / ฝึกสูตรคูณ 10 ข้อ" : "1. อ่านปูพื้นฐาน + ตอบเช็ก 1 ข้อ";
    const nextCtaLabel = nextStep === 1
      ? `🌿 เริ่มเลย! (${day.day === 0 ? "ไปฝึกบทที่ 0" : `ไปอ่านบทที่ ${day.day}`}) ➡️`
      : nextStep === 2
      ? "🌿 ทำขั้นต่อไป! เปิดการ์ดสูตรลัด 2 ใบ ➡️"
      : nextStep === 3
      ? "🌿 ด่านสุดท้าย! เล่นเกมคณิตสนุกๆ 1 รอบ ➡️"
      : "";

    return `
      <div class="today-plan-card animate-pop">
        <div class="flex-between">
          <div class="flex-wrap" style="gap:6px;">
            <span class="text-sm font-bold text-primary">🌿 แผนฝึกวันนี้ (วันละ 5–10 นาที)</span>
            <span class="badge-pill soft-success tabular" style="min-height:24px;padding:1px 9px;">ทำแล้ว ${doneCount}/3 ขั้น</span>
          </div>
          <button data-action="toggle-today-card" class="tap-pill btn-card" style="min-height:26px;padding:1px 9px;">${ui.hideTodayCard ? "▼ แสดง" : "▲ ย่อไว้"}</button>
        </div>
        ${!ui.hideTodayCard ? `
          <div class="today-step-row">
            <button data-action="today-step" data-step="1" class="today-step-pill ${done1 ? "done" : nextStep === 1 ? "next" : ""}">
              <span>${done1 ? "✅" : nextStep === 1 ? "👉" : "⬜"}</span>
              <span>${escapeHtml(step1Text)}</span>
            </button>
            <button data-action="today-step" data-step="2" class="today-step-pill ${done2 ? "done" : nextStep === 2 ? "next" : ""}">
              <span>${done2 ? "✅" : nextStep === 2 ? "👉" : "⬜"}</span>
              <span>2. เปิดการ์ดสูตรลัด 2 ใบ (หรือฝึกคิดเลขสบายๆ)</span>
            </button>
            <button data-action="today-step" data-step="3" class="today-step-pill ${done3 ? "done" : nextStep === 3 ? "next" : ""}">
              <span>${done3 ? "✅" : nextStep === 3 ? "👉" : "⬜"}</span>
              <span>3. เล่นเกมคณิตสนุกๆ 1 รอบ</span>
            </button>
          </div>
          <div class="flex-between" style="gap:8px;flex-wrap:wrap;">
            ${nextStep > 0
              ? `<button data-action="today-step" data-step="${nextStep}" class="tap-btn btn-primary" style="font-size:14px;">${escapeHtml(nextCtaLabel)}</button>`
              : `<div class="badge-pill soft-success" style="font-size:13px;">🎉 วันนี้ฝึกครบแล้ว เก่งมาก! พักผ่อนได้เลยนะ</div>`}
            <div class="flex-wrap" style="gap:6px;align-items:center;">
              ${(state.mistakeBook || []).length > 0 ? `<button data-action="open-mistakes" class="tap-pill soft-warning border-soft-warning" style="min-height:24px;padding:1px 9px;">📒 ทวนข้อพลาด (${state.mistakeBook.length})</button>` : ""}
              <span class="text-xs text-muted">ทำแค่ 1 ขั้นก็ได้ไฟสตรีค 🔥 ของวันนี้แล้ว ไม่ต้องรีบทำครบทุกขั้นก็ได้นะ!</span>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  /* ----- TAB 1: COACH (Learn Guide + Step-by-step Practice + Warm-up) ----- */
  function renderCoachTab() {
    const isLearn = state.coachMode === "learn";
    const isWarmup = state.coachMode === "warmup";
    const buddy = getBuddy();
    const day = getDayData(state.currentDay);
    const warmup = LESSONS.DAILY_WARMUPS[state.warmupIdx % LESSONS.DAILY_WARMUPS.length];
    const turns = getActiveCoachTurns();
    const done = ui.chatStep >= turns.length;
    const turn = !done ? turns[ui.chatStep] : null;

    return `
      <section class="card stack-md">
        ${renderTodayPlanCard(day)}
        <div class="flex-between divider-bottom">
          <div class="flex-wrap">
            <button data-action="set-coach-mode" data-cmode="learn" class="tap-btn ${isLearn ? "btn-primary" : "btn-card"}">📖 อ่านเนื้อหาปูพื้นฐาน</button>
            <button data-action="set-coach-mode" data-cmode="lesson" class="tap-btn ${!isLearn && !isWarmup ? "btn-primary" : "btn-card"}">💬 ฝึกกับโค้ช (5 ข้อ)</button>
            <button data-action="set-coach-mode" data-cmode="warmup" class="tap-btn ${isWarmup ? "btn-primary" : "btn-card"}">⚡ วอร์มอัพ (${LESSONS.DAILY_WARMUPS.length} ชุด)</button>
          </div>
          <div class="flex-wrap">
            ${isWarmup ? `<button data-action="random-warmup" class="tap-pill soft-chart-3">🎲 สุ่มชุดใหม่</button>` : ""}
            ${!isLearn ? `<button data-action="restart-coach" class="tap-pill btn-card">↺ เริ่มใหม่</button>` : ""}
          </div>
        </div>

        ${!isWarmup ? renderDayStrip() : ""}

        ${isLearn ? renderLearnGuideView(day) : `

        <div class="subcard flex-wrap" style="padding:8px 10px;">
          <span class="text-xs font-bold text-muted">🦉 โค้ชติว:</span>
          ${getAvailableBuddies().map(b => `
            <button data-action="set-buddy" data-buddy="${b.id}" class="tap-pill ${state.buddyId === b.id ? "soft-primary border-soft-primary" : "text-muted"}" style="min-height:32px;padding:3px 10px;">${b.emoji} ${b.name}</button>
          `).join("")}
          <button data-action="open-shop" class="tap-pill text-muted" style="min-height:32px;padding:3px 10px;border-style:dashed;">➕ ปลดล็อกโค้ชเพิ่ม</button>
        </div>

        <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
          <div class="stack-xs" style="gap:4px;">
            <div class="text-base font-bold">${isWarmup ? `${warmup.emoji} ${escapeHtml(warmup.title)}` : `${day.emoji} ${escapeHtml(calmLabel(day.title))}`}</div>
            <div class="text-xs text-muted">${isWarmup ? escapeHtml(warmup.subtitle) : `${escapeHtml(day.subtitle)} • ${escapeHtml(day.formulaTag)}`}</div>
            ${!isWarmup && EXAM_MATCH_MAP[day.day] ? `<div><span class="exam-match-badge">${escapeHtml(EXAM_MATCH_MAP[day.day].badge)}</span></div>` : ""}
          </div>
          <div class="flex-wrap">
            <span class="badge-pill soft-primary tabular">ข้อ ${Math.min(ui.chatStep + 1, turns.length)} / ${turns.length}</span>
            ${!isWarmup && state.days[state.currentDay].chatDone ? `<span class="badge-pill soft-success">⭐ ผ่านแล้ว</span>` : ""}
          </div>
        </div>

        <div id="chat-scroll-box" class="chat-scroll">
          ${ui.chatLog.map(msg => {
            if (msg.sender === "buddy") {
              return `
                <div class="row-center animate-pop" style="align-items:flex-start;">
                  <div class="avatar-sm soft-primary">${buddy.emoji}</div>
                  <div class="bubble-buddy stack-xs">
                    <div class="text-xs font-bold text-primary">${buddy.name}</div>
                    <div class="text-sm font-semibold">${escapeHtml(msg.text)}</div>
                    ${msg.svg ? ART.renderMathSvg(msg.svg) : ""}
                    ${msg.normalWay || msg.shortcutWay ? `
                      <div class="shortcut-compare" style="margin-top:4px;">
                        <div class="way-normal"><strong>🐢 วิธีตรง:</strong><br/>${escapeHtml(msg.normalWay || "")}</div>
                        <div class="way-shortcut"><strong>⚡ สูตรลัด:</strong><br/>${escapeHtml(msg.shortcutWay || "")}</div>
                      </div>
                    ` : ""}
                  </div>
                </div>
              `;
            }
            return `<div class="animate-pop" style="display:flex;justify-content:flex-end;"><div class="bubble-user"><div class="text-xs font-bold">คำตอบของหนู</div><div class="text-sm font-semibold">${escapeHtml(msg.text)}</div></div></div>`;
          }).join("")}
        </div>

        ${ui.chatCoachMsg ? `
          <div class="subcard animate-pop ${ui.chatCoachMsg.type === "praise" ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">
            <strong>${ui.chatCoachMsg.type === "praise" ? "🌟 โค้ชชม:" : "💡 โค้ชใบ้ให้:"}</strong> ${escapeHtml(ui.chatCoachMsg.text)}
          </div>
        ` : ""}

        ${!done ? `
          <div class="subcard stack-sm">
            <div class="flex-between">
              <div class="text-sm font-bold">🎯 โจทย์: ${escapeHtml(turn.promptTh)}</div>
            </div>
            <form data-action="submit-coach-form" class="chat-input-row">
              <input id="coach-free-input" type="text" value="${escapeHtml(ui.chatInput)}" placeholder="ลองคิดแล้วพิมพ์คำตอบเองที่นี่ เช่น 78, 0.48, 2 1/10..." class="text-input" />
              <button type="submit" class="tap-btn btn-primary">ส่งคำตอบ ✈️</button>
            </form>
            <div class="flex-wrap" style="align-items:center;">
              ${(ui.chatHelpStage || 0) === 0
                ? `<button data-action="coach-help-next" class="tap-pill btn-card">💭 ติดเหรอ? ขอคำใบ้ (ขั้น 1/3)</button>`
                : (ui.chatHelpStage || 0) === 1
                ? `<button data-action="coach-help-next" class="tap-pill btn-card">🪜 ยังงงอยู่? พาเริ่มขั้นแรก (ขั้น 2/3)</button>`
                : (ui.chatHelpStage || 0) === 2
                ? `<button data-action="reveal-coach-choices" class="tap-pill btn-card">🎯 ขอดูตัวเลือก A–D (ขั้น 3/3)</button>`
                : ""}
            </div>
            ${(ui.chatHelpStage >= 1 || ui.chatHintShown) ? `
              <div class="coach-help-card animate-pop"><strong>💭 ขั้นที่ 1 (ใบ้เบาๆ):</strong> ${escapeHtml(turn.formulaHint)}</div>
            ` : ""}
            ${ui.chatHelpStage >= 2 ? `
              <div class="coach-help-card animate-pop" style="background:var(--soft-warning);border-color:var(--border-soft-warning);"><strong>🪜 ขั้นที่ 2 (พาเริ่มขั้นแรก):</strong> ${escapeHtml(buildFirstStepNudge(turn))}</div>
            ` : ""}
            ${ui.chatChoicesShown && Array.isArray(ui.chatChoices) ? `
              <div class="subcard soft-primary border-soft-primary stack-xs animate-pop">
                <div class="text-xs font-bold text-primary">🎯 ขั้นที่ 3 — ตัวเลือกช่วย (เลือกตอบได้ 1 ข้อ):</div>
                <div class="grid-2">
                  ${ui.chatChoices.map((ch, idx) => `
                    <button data-action="coach-chip" data-cidx="${idx}" class="choice-btn font-semibold" style="font-size:13.5px;">${String.fromCharCode(65 + idx)}. ${escapeHtml(ch.text)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        ` : `
          <div class="subcard soft-success border-soft-success stack-sm animate-pop">
            <div class="text-base font-bold">🎉 เก่งมาก! จบ${isWarmup ? `ชุดวอร์มอัพ` : ` บทที่ ${day.day}: ${escapeHtml(day.shortTitle)}`} แล้ว!</div>
            <div class="text-xs font-semibold">${escapeHtml(ui.lastChatXpNote)}</div>
            <div class="flex-wrap">
              ${!isWarmup ? `<button data-action="set-tab" data-tab="formulas" class="tap-btn btn-primary">📘 ดูโปสเตอร์สูตรลัด บทที่ ${day.day}</button>` : `<button data-action="random-warmup" class="tap-btn btn-primary">🎲 ลุยวอร์มอัพชุดต่อไป</button>`}
              ${!isWarmup && day.day < LESSONS.DAYS_DATA[LESSONS.DAYS_DATA.length - 1].day ? `<button data-action="select-day" data-day="${day.day + 1}" class="tap-btn btn-card">➡️ ไป บทที่ ${day.day + 1}</button>` : `<button data-action="go-mock-a" class="tap-btn btn-card">🏆 ลองสนามสอบจำลอง!</button>`}
            </div>
          </div>
        `}
        `}
      </section>
    `;
  }

  /* ----- TAB 2: FORMULAS & MENTAL MATH BLITZ ----- */
  function renderFormulasTab() {
    const day = getDayData(state.currentDay);
    return `
      <section class="stack-md">
        <div class="card stack-sm">${renderDayStrip()}</div>
        <div class="card stack-md">
          <div class="flex-between divider-bottom">
            <div>
              <div class="text-base font-bold">📘 โปสเตอร์สูตรลัด บทที่ ${day.day}: ${escapeHtml(day.shortTitle)}</div>
              <div class="text-xs text-muted">${escapeHtml(day.subtitle)}</div>
            </div>
            <div class="flex-wrap">
              <button data-action="set-poster-mode" data-pmode="day" class="tap-pill ${ui.posterMode === "day" ? "btn-primary" : "btn-card"}">🖼️ สูตร บทที่ ${day.day}</button>
              <button data-action="set-poster-mode" data-pmode="master" class="tap-pill ${ui.posterMode === "master" ? "btn-primary" : "btn-card"}">📚 สรุปรวมครบทุกบท (${LESSONS.DAYS_DATA.length} บท)</button>
              <button data-action="go-day-learn" data-day="${day.day}" class="tap-pill soft-success border-soft-success">📖 อ่านเนื้อหา บทที่ ${day.day}</button>
            </div>
          </div>

          ${renderPosterCard(ui.posterMode === "master" ? LESSONS.MASTER_FORMULA_POSTER : { ...day.poster, title: calmLabel(day.poster.title) })}

          <div class="stack-xs">
            <div class="text-xs font-bold text-muted">⚔️ เทียบวิธีตรง vs สูตรลัด (บทที่ ${day.day})</div>
            <div class="grid-2">
              ${day.examples.map(ex => `
                <div class="subcard stack-xs">
                  <div class="text-sm font-bold text-primary">${escapeHtml(ex.title)}</div>
                  <div class="text-xs"><strong>🐢 วิธีตรง:</strong> ${escapeHtml(ex.normalWay)}</div>
                  <div class="text-xs" style="color:var(--warning);"><strong>⚡ สูตรลัด:</strong> ${escapeHtml(ex.shortcutWay)}</div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="subcard soft-warning border-soft-warning stack-xs">
            <div class="text-sm font-bold">⚠️ กับดักที่เด็กสอบเข้า ม.1 ชอบพลาด!</div>
            <div class="grid-2">
              <div class="subcard soft-error">❌ <span style="text-decoration:line-through;">${escapeHtml(day.trap.wrong)}</span></div>
              <div class="subcard soft-success">✅ <strong>${escapeHtml(day.trap.right)}</strong></div>
            </div>
            <div class="text-xs">${escapeHtml(day.trap.reasonTh)}</div>
          </div>
        </div>

        <div class="card stack-sm">
          <div class="flex-between divider-bottom">
            <div>
              <div class="text-base font-bold">🃏 การ์ดจำสูตร & ⏱️ คิดเลขไวสายฟ้า</div>
              <div class="text-xs text-muted">ฝึกจนตอบได้ใน 3 วินาที เก็บคอมโบและ XP!</div>
            </div>
            ${state.blitzStats.gamesPlayed > 0 ? `<span class="badge-pill soft-chart-2 tabular">🏆 ดีสุด ${state.blitzStats.bestPct}%${state.blitzStats.bestAvgSec !== null ? ` • ⚡ ${state.blitzStats.bestAvgSec} วิ/ข้อ` : ""}</span>` : ""}
          </div>
          <div class="flex-wrap">
            <button data-action="set-blitz-mode" data-bmode="cards" class="tap-btn ${ui.blitzMode === "cards" ? "btn-primary" : "btn-card"}">🃏 การ์ดสูตรลัด</button>
            <button data-action="set-blitz-mode" data-bmode="blitz" class="tap-btn ${ui.blitzMode === "blitz" ? "btn-primary" : "btn-card"}">⏱️ คิดเลขไวสายฟ้า</button>
          </div>

          ${ui.blitzMode === "cards" ? `
            <div class="text-xs text-muted">แตะการ์ดเพื่อพลิกดูสูตรลัด (เปิด 2 ใบนับเป็นภารกิจวันนี้!)</div>
            <div class="grid-3">
              ${day.flashcards.map((fc, idx) => {
                const k = `${day.day}_${idx}`;
                const flipped = !!ui.flippedCards[k];
                return `
                  <div data-action="flip-card" data-ckey="${k}" class="subcard flashcard-face ${flipped ? "soft-primary border-soft-primary" : ""}">
                    <div>
                      <span class="badge-pill soft-warning" style="min-height:22px;padding:1px 8px;font-size:10.5px;">${escapeHtml(fc.tag)}</span>
                      <div class="text-sm font-bold" style="margin-top:6px;">${escapeHtml(fc.front)}</div>
                    </div>
                    ${flipped ? `
                      <div class="divider-top animate-pop">
                        <div class="text-sm font-bold text-primary">⚡ ${escapeHtml(fc.back)}</div>
                        <div class="text-xs text-muted">${escapeHtml(fc.example)}</div>
                      </div>
                    ` : `<div class="text-xs font-semibold text-primary">👆 แตะเพื่อดูเฉลยสูตรลัด</div>`}
                  </div>
                `;
              }).join("")}
            </div>
          ` : renderBlitzPanel(day)}
        </div>
      </section>
    `;
  }

  function renderBlitzPanel(day) {
    const bg = ui.blitzGame;
    if (!bg) {
      return `
        <div class="subcard stack-md animate-pop">
          <div class="text-sm font-bold">🌿 ฝึกคิดเลขในใจ 8 ข้อ: จะค่อยๆ คิดแบบไม่จับเวลา หรือลองท้าเวลาเบาๆ ก็ได้!</div>
          <div class="flex-wrap">
            <span class="text-xs font-bold text-muted">ขอบเขต:</span>
            <button data-action="set-blitz-scope" data-scope="all" class="tap-pill ${ui.blitzScope === "all" ? "btn-primary" : "btn-card"}">รวมทั้ง ${LESSONS.DAYS_DATA.length} บท (${LESSONS.MENTAL_MATH_BANK.length} ข้อ)</button>
            <button data-action="set-blitz-scope" data-scope="day" class="tap-pill ${ui.blitzScope === "day" ? "btn-primary" : "btn-card"}">เฉพาะบทที่ ${day.day}</button>
          </div>
          <div class="flex-wrap">
            <span class="text-xs font-bold text-muted">เวลาต่อข้อ:</span>
            ${[0, 15, 12, 8].map(s => `<button data-action="set-blitz-sec" data-sec="${s}" class="tap-pill ${ui.blitzLimitSec === s ? "btn-primary" : "btn-card"}">${s === 0 ? "🌿 ไม่จับเวลา" : `${s} วิ`}</button>`).join("")}
          </div>
          <div><button data-action="start-blitz" class="tap-btn btn-primary">${ui.blitzLimitSec === 0 ? "🌿 เริ่มฝึกคิดแบบสบายๆ" : "🚀 เริ่มจับเวลาเลย!"}</button></div>
        </div>
      `;
    }
    if (bg.finished) {
      const pct = Math.round((bg.score / bg.rounds.length) * 100);
      return `
        <div class="subcard soft-success border-soft-success text-center stack-sm animate-pop" style="padding:20px;">
          <div class="text-3xl">⚡🏆</div>
          <div class="text-lg font-bold">จบแล้ว! ได้ ${bg.score}/${bg.rounds.length} (${pct}%)</div>
          <div class="text-xs">เวลารวม ${bg.totalSec} วินาที • คอมโบสูงสุด ${bg.maxCombo}x</div>
          <div class="text-xs font-semibold">${escapeHtml(bg.xpNote)}</div>
          <div class="flex-wrap" style="justify-content:center;">
            <button data-action="start-blitz" class="tap-btn btn-primary">🔄 เล่นอีกรอบ</button>
          </div>
        </div>
      `;
    }
    const q = bg.rounds[bg.idx];
    const isTimed = ui.blitzLimitSec > 0;
    const pct = isTimed ? Math.max(0, (bg.timeLeft / ui.blitzLimitSec) * 100) : 100;
    return `
      <div class="subcard stack-md animate-pop">
        <div class="flex-between">
          <span class="badge-pill soft-primary tabular">ข้อ ${bg.idx + 1}/${bg.rounds.length}</span>
          <span class="badge-pill soft-warning tabular">🔥 คอมโบ ${bg.combo}x</span>
          ${isTimed
            ? `<span id="blitz-timer-label" class="badge-pill soft-chart-2 tabular">${bg.timeLeft.toFixed(1)} วิ</span>`
            : `<span class="badge-pill soft-success">🌿 ไม่จับเวลา • ค่อยๆ คิดได้เลย</span>`}
        </div>
        ${isTimed ? `<div class="timer-track"><div id="blitz-timer-fill" class="timer-fill ${pct < 28 ? "danger" : pct < 55 ? "warn" : ""}" style="width:${pct}%"></div></div>` : ""}
        <div class="text-lg font-bold text-center" style="padding:6px 0;">${escapeHtml(q.prompt)}</div>
        <div class="grid-2">
          ${q.options.map((opt, i) => {
            let cls = "";
            if (bg.picked !== null) {
              if (i === q.answerIdx) cls = "soft-success border-soft-success font-bold";
              else if (i === bg.picked) cls = "soft-tryagain";
            }
            return `<button data-action="answer-blitz" data-o="${i}" ${bg.picked !== null ? "disabled" : ""} class="choice-btn ${cls}">${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
        ${bg.picked !== null ? `
          <div class="subcard flex-between ${bg.picked === q.answerIdx ? "soft-success border-soft-success" : "soft-tryagain"}">
            <div class="text-xs"><strong>${bg.picked === q.answerIdx ? "✅ ถูกต้อง!" : bg.picked === -1 ? "⏰ หมดเวลาแล้ว ลองดูวิธีคิดนะ:" : "💛 เกือบถูกแล้ว! เฉลย:"}</strong> ⚡ ${escapeHtml(q.shortcutTip)}</div>
            <button data-action="next-blitz" class="tap-btn btn-primary">${bg.idx + 1 < bg.rounds.length ? "ข้อถัดไป ➡️" : "ดูสรุป 🏆"}</button>
          </div>
        ` : ""}
      </div>
    `;
  }

  /* ----- TAB 3: QUIZ & MOCK EXAM (40 Q / 70 PTS) ----- */
  function renderMockExamPanel(setKey) {
    if (!ui.mock || ui.mock.setKey !== setKey) {
      const isB = setKey === "B";
      const best = state.mockBest[setKey];
      const draft = state.mockDrafts && state.mockDrafts[setKey];
      const qs = isB ? EXAMS.MOCK_EXAM_SET_B : EXAMS.MOCK_EXAM_SET_A;
      const savedCount = draft ? qs.filter(q =>
        draft.assistMode ? (draft.choicePicks && draft.choicePicks[q.id] !== undefined) : String((draft.answers && draft.answers[q.id]) || "").trim() !== ""
      ).length : 0;
      return `
        <div class="subcard stack-md animate-pop">
          <div class="part-banner">
            <div>
              <div class="text-base font-bold">${isB ? "🚀 สนามสอบจำลอง ชุด B (โจทย์คู่ขนานเปลี่ยนเลขใหม่)" : "🏆 สนามสอบจำลอง ชุด A (แนวข้อสอบจริง Change Plus 2568)"}</div>
              <div class="text-xs text-muted">40 ข้อ • คะแนนเต็ม 70 คะแนน • แบ่งทำวันละนิดไม่จับเวลา หรือจำลองสอบจริง 120 นาทีก็ได้!</div>
            </div>
            ${best !== null ? `<span class="badge-pill soft-success tabular">สถิติดีสุด ${best}/70</span>` : ""}
          </div>
          <div class="grid-3">
            <div class="subcard text-center"><div class="text-sm font-bold">ตอนที่ 1</div><div class="text-xs text-muted">15 ข้อ × 1 คะแนน = <strong>15 คะแนน</strong></div><div class="text-xs text-muted">คิดเลขไว เศษส่วน ทศนิยม %</div></div>
            <div class="subcard text-center"><div class="text-sm font-bold">ตอนที่ 2</div><div class="text-xs text-muted">20 ข้อ × 2 คะแนน = <strong>40 คะแนน</strong></div><div class="text-xs text-muted">โจทย์ปัญหา & เรขาคณิต 2D/3D</div></div>
            <div class="subcard text-center"><div class="text-sm font-bold">ตอนที่ 3</div><div class="text-xs text-muted">5 ข้อ × 3 คะแนน = <strong>15 คะแนน</strong></div><div class="text-xs text-muted">ระดับแข่งขัน/เซียน</div></div>
          </div>
          <div class="flex-wrap">
            ${savedCount > 0 ? `<button data-action="resume-mock" data-set="${setKey}" class="tap-btn btn-primary">▶️ ทำต่อจากที่ค้างไว้ (${savedCount}/40 ข้อ)</button>` : ""}
            <button data-action="start-mock" data-set="${setKey}" data-timed="0" class="tap-btn ${savedCount > 0 ? "btn-card" : "btn-primary"}">🌿 ฝึกทำทีละนิด (ไม่จับเวลา • บันทึกค้างไว้ทำต่อวันอื่นได้)</button>
            <button data-action="start-mock" data-set="${setKey}" data-timed="1" class="tap-btn btn-card">⏱️ จำลองสอบจริง (จับเวลา 120 นาที)</button>
          </div>
          <div class="text-xs text-muted">💡 แนะนำ: ทำวันละ 5 ข้อก็ได้ ระบบบันทึกคำตอบอัตโนมัติ (ได้ 49/70 ขึ้นไปรับใบรับรองสีทอง)</div>
        </div>
      `;
    }

    const mk = ui.mock;
    const answeredCount = mk.questions.filter(q =>
      mk.assistMode ? mk.choicePicks[q.id] !== undefined : String(mk.answers[q.id] || "").trim() !== ""
    ).length;

    // Result summary view
    const summaryHtml = mk.submitted && mk.result ? `
      <div class="subcard stack-md animate-pop ${mk.result.totalPts >= 49 ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">
        <div class="flex-between">
          <div>
            <div class="text-xl font-bold">${mk.result.totalPts >= 60 ? "💎 สุดยอดระดับเซียน Change Plus!" : mk.result.totalPts >= 49 ? "🎉 ยินดีด้วย! สอบผ่านเกณฑ์แล้ว!" : "💪 เก่งมากที่ทำจนจบ! มาดูจุดที่เก็บแต้มเพิ่มได้กัน"}</div>
            <div class="text-sm">คะแนนรวม: <strong class="text-xl tabular">${mk.result.totalPts} / 70</strong> • ถูก ${mk.result.correctCount}/40 ข้อ • +${mk.result.xpEarned} XP • +${mk.result.coinsEarned} 🪙</div>
          </div>
          <div class="flex-wrap">
            ${mk.result.certAdded ? `<button data-action="view-cert" data-cid="${escapeHtml(state.certificates[0].id)}" class="tap-btn btn-primary">📜 เปิดใบรับรองสีทอง</button>` : ""}
            <button data-action="start-mock" data-set="${mk.setKey}" data-timed="0" class="tap-btn btn-card">↺ ทำใหม่แบบไม่จับเวลา</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="subcard text-center"><div class="text-xs text-muted">ตอนที่ 1 (ข้อละ 1)</div><div class="text-lg font-bold tabular">${mk.result.partScore[1]} / ${mk.result.partMax[1]}</div></div>
          <div class="subcard text-center"><div class="text-xs text-muted">ตอนที่ 2 (ข้อละ 2)</div><div class="text-lg font-bold tabular">${mk.result.partScore[2]} / ${mk.result.partMax[2]}</div></div>
          <div class="subcard text-center"><div class="text-xs text-muted">ตอนที่ 3 (ข้อละ 3)</div><div class="text-lg font-bold tabular">${mk.result.partScore[3]} / ${mk.result.partMax[3]}</div></div>
        </div>

        <div class="subcard stack-xs">
          <div class="text-sm font-bold">📊 วิเคราะห์จุดอ่อน–จุดแข็งรายบท (แตะบทที่อยากทวนได้เลย)</div>
          <div class="grid-2">
            ${LESSONS.DAYS_DATA.map(d => {
              const st = mk.result.dayStats[d.day];
              if (!st || st.total === 0) return "";
              const pct = Math.round((st.pts / st.maxPts) * 100);
              const color = pct >= 80 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--error)";
              return `
                <div class="stack-xs" style="gap:3px;">
                  <div class="flex-between text-xs">
                    <span class="font-semibold">${d.emoji} บทที่ ${d.day}: ${escapeHtml(d.shortTitle)}</span>
                    <span class="tabular font-bold">${st.pts}/${st.maxPts} (${pct}%) ${pct < 60 ? `<button data-action="go-day-formula" data-day="${d.day}" class="tap-pill soft-warning" style="min-height:22px;padding:0 7px;font-size:10.5px;">ทวนสูตร</button>` : "✅"}</span>
                  </div>
                  <div class="weakness-bar-track"><div class="weakness-bar-fill" style="width:${pct}%;background:${color};"></div></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    ` : "";

    const filteredQs = mk.partFilter === 0 ? mk.questions : mk.questions.filter(q => q.part === mk.partFilter);

    return `
      <div class="stack-md">
        ${summaryHtml}

        <div class="exam-sticky-bar stack-xs">
          <div class="flex-between">
            <div class="flex-wrap">
              <span class="text-xs font-bold">ชุด ${mk.setKey}</span>
              <span id="mock-answered-pill" class="badge-pill soft-primary tabular">ตอบแล้ว ${answeredCount}/40</span>
              ${!mk.submitted ? (mk.timed
                ? `<span id="mock-timer-text" class="badge-pill tabular ${mk.remainingSec < 600 ? "soft-error" : "soft-warning"}">⏱️ ${formatMMSS(mk.remainingSec)}</span>`
                : `<span class="badge-pill soft-success">🌿 โหมดทำทีละนิด (บันทึกอัตโนมัติ)</span>`) : ""}
            </div>
            <div class="flex-wrap">
              ${!mk.submitted ? `
                <button data-action="toggle-mock-assist" class="tap-pill ${mk.assistMode ? "soft-chart-3 border-soft-primary" : "btn-card"}">${mk.assistMode ? "🎯 โหมดช้อยส์เปิดอยู่" : "✍️ โหมดเติมคำจริง"}</button>
                ${mk.timed ? `<button data-action="toggle-mock-pause" class="tap-pill btn-card">${mk.paused ? "▶️ เดินเวลา" : "⏸️ พัก"}</button>` : ""}
                <button data-action="toggle-mock-scratch" class="tap-pill btn-card">📝 กระดาษทด</button>
                <button data-action="submit-mock" class="tap-pill btn-primary font-bold">ส่งตรวจ ✅</button>
              ` : `<button data-action="toggle-mock-scratch" class="tap-pill btn-card">📝 ดูทด</button>`}
            </div>
          </div>

          <div class="flex-wrap">
            ${[1, 2, 3, 0].map(p => `
              <button data-action="set-mock-part" data-part="${p}" class="tap-pill ${mk.partFilter === p ? "btn-primary" : "btn-card"}" style="min-height:30px;padding:2px 10px;">
                ${p === 0 ? "ทุกตอน (40)" : `ตอนที่ ${p} (${p === 1 ? "15×1" : p === 2 ? "20×2" : "5×3"})`}
              </button>
            `).join("")}
          </div>

          ${mk.showScratch ? `
            <div class="stack-xs animate-pop">
              <div class="flex-between"><span class="text-xs font-bold text-muted">📝 กระดาษทดเลขชั่วคราว</span><button data-action="clear-scratch" class="tap-pill btn-card" style="min-height:24px;padding:1px 8px;">ล้าง</button></div>
              <textarea id="mock-scratch-area" class="scratchpad-box" placeholder="ทดเลขที่นี่ได้ เช่น 45 = 3^2 × 5 → 13×6 = 78 ...">${escapeHtml(mk.scratchText)}</textarea>
            </div>
          ` : ""}
        </div>

        <div class="subcard stack-xs">
          <div class="text-xs font-bold text-muted">แผนผังข้อสอบ (แตะเพื่อกระโดดไปข้อนั้น)</div>
          <div class="q-nav-grid">
            ${mk.questions.map(q => {
              const hasAns = mk.assistMode ? mk.choicePicks[q.id] !== undefined : String(mk.answers[q.id] || "").trim() !== "";
              let cls = "";
              if (mk.submitted && mk.result) cls = mk.result.details[q.id] ? "correct" : "wrong";
              else if (hasAns) cls = "answered";
              return `<button id="nav-${q.id}" data-action="jump-mock-q" data-qid="${q.id}" data-part="${q.part}" class="q-nav-btn ${cls}">${q.part}.${q.num}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="stack-sm">
          ${filteredQs.map(q => {
            const isOk = mk.submitted && mk.result ? mk.result.details[q.id] : false;
            const userVal = mk.answers[q.id] || "";
            const picked = mk.choicePicks[q.id];
            return `
              <div id="card-${q.id}" class="subcard stack-sm ${mk.submitted ? (isOk ? "border-soft-success" : "border-soft-error") : ""}">
                <div class="flex-between" style="align-items:flex-start;">
                  <div class="text-sm font-semibold"><strong>ตอน ${q.part} ข้อ ${q.num}.</strong> ${escapeHtml(q.q)}</div>
                  <div class="flex-wrap">
                    <span class="badge-pill soft-warning" style="min-height:24px;padding:1px 8px;">${q.points} คะแนน</span>
                    <span class="badge-pill soft-primary" style="min-height:24px;padding:1px 8px;">บทที่ ${q.dayRef}</span>
                  </div>
                </div>
                ${q.svg ? ART.renderMathSvg(q.svg) : ""}

                ${mk.assistMode ? `
                  <div class="grid-2">
                    ${q.options.map((opt, oIdx) => {
                      let cls = "";
                      if (mk.submitted) {
                        if (oIdx === q.answerIdx) cls = "soft-success border-soft-success font-bold";
                        else if (picked === oIdx) cls = "soft-error border-soft-error";
                      } else if (picked === oIdx) cls = "soft-primary-strong border-soft-primary font-bold";
                      return `<button data-action="pick-mock-choice" data-qid="${q.id}" data-o="${oIdx}" ${mk.submitted ? "disabled" : ""} class="choice-btn ${cls}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                ` : `
                  <div class="stack-xs">
                    <div class="chat-input-row">
                      <input id="inp-${q.id}" data-mock-qid="${q.id}" type="text" value="${escapeHtml(userVal)}" ${mk.submitted ? "disabled" : ""} placeholder="พิมพ์คำตอบ${q.unit ? ` (${q.unit})` : ""} เช่น ${q.answer.includes("/") ? "16/15 หรือ 2 1/10" : "ตัวเลข"}..." class="text-input tabular" />
                      ${q.unit ? `<span class="badge-pill soft-primary" style="align-self:center;">หน่วย: ${escapeHtml(q.unit)}</span>` : ""}
                    </div>
                    ${!mk.submitted ? `
                      <div class="keypad-helper">
                        <span class="text-xs text-muted">แทรกสัญลักษณ์:</span>
                        <button type="button" data-action="insert-mock-char" data-qid="${q.id}" data-ch="/" class="keypad-chip">/</button>
                        <button type="button" data-action="insert-mock-char" data-qid="${q.id}" data-ch=" " class="keypad-chip">เว้นวรรค (คละ)</button>
                        <button type="button" data-action="insert-mock-char" data-qid="${q.id}" data-ch="." class="keypad-chip">.</button>
                      </div>
                    ` : ""}
                  </div>
                `}

                ${mk.submitted ? `
                  <div class="stack-xs">
                    <div class="text-xs font-bold ${isOk ? "text-success" : "text-error"}">${isOk ? "✅ ถูกต้อง!" : `❌ คำตอบที่ถูกคือ: ${escapeHtml(q.answer)}${q.unit ? ` ${q.unit}` : ""}`}</div>
                    <div class="shortcut-compare">
                      <div class="way-normal"><strong>🐢 วิธีตรง:</strong> ${escapeHtml(q.normalWay)}</div>
                      <div class="way-shortcut"><strong>⚡ สูตรลัด:</strong> ${escapeHtml(q.shortcutWay)}</div>
                    </div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>

        ${!mk.submitted ? `
          <div style="display:flex;justify-content:flex-end;">
            <button data-action="submit-mock" class="tap-btn btn-primary">ส่งตรวจกระดาษคำตอบทั้งหมด (${answeredCount}/40) ✅</button>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderQuizTab() {
    const mode = ui.quizMode;
    const day = getDayData(state.currentDay);
    const lvNum = Math.max(calcLevel(state.xp).lv, state.level || 1);

    let contentHtml = "";
    if (mode === "mockA") contentHtml = renderMockExamPanel("A");
    else if (mode === "mockB") contentHtml = renderMockExamPanel("B");
    else if (mode === "levelup") contentHtml = renderLevelExamPanel();
    else if (mode === "mistakes") contentHtml = renderMistakeBookPanel();
    else {
      const isDaily = mode === "daily";
      const isT2 = mode === "tier2";
      const isT3 = mode === "tier3";
      const bookNum = mode === "book1" ? 1 : mode === "book2" ? 2 : mode === "book3" ? 3 : 0;
      const bookSet = (bookNum && EXAMS.BOOK_EXAM_SETS) ? EXAMS.BOOK_EXAM_SETS[bookNum] : null;
      const questions = bookSet ? bookSet.questions : isT2 ? EXAMS.TIER2_QUIZ : isT3 ? EXAMS.TIER3_QUIZ : day.quiz;
      const passNeed = bookSet ? bookSet.passNeed : isT2 ? 6 : isT3 ? 8 : 4;
      const useFill = isDaily && ui.dailyInputStyle === "fill";
      const answered = questions.filter((q, i) => useFill ? String(ui.quizAnswers[i] || "").trim() !== "" : ui.quizAnswers[i] !== undefined).length;
      let score = 0;
      if (ui.quizSubmitted) {
        questions.forEach((q, i) => {
          const ok = useFill ? checkMathAnswer(ui.quizAnswers[i] || "", q.accept || [q.answer]) : ui.quizAnswers[i] === q.answerIdx;
          if (ok) score++;
        });
      }
      const passed = ui.quizSubmitted && score >= passNeed;

      contentHtml = `
        ${isDaily ? renderDayStrip() : ""}
        <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
          <div class="stack-xs" style="gap:4px;">
            <div class="text-base font-bold">${bookSet ? `${escapeHtml(bookSet.title)} (${escapeHtml(bookSet.pageRef)})` : isT2 ? "⚡ ข้อสอบระดับกลาง ป.5–ป.6" : isT3 ? "🔥 ข้อสอบระดับเซียน / แข่งขัน" : `📝 ข้อสอบประจำบท บทที่ ${day.day}: ${escapeHtml(day.shortTitle)}`}</div>
            <div class="text-xs text-muted">${bookSet ? `เกณฑ์ผ่าน ${passNeed}/${questions.length} ข้อ • ไม่จับเวลา ค่อยๆ ทำทีละนิดได้ (ดีที่สุด: ${(state.bookExamBest && state.bookExamBest[bookNum]) || 0}/${questions.length})` : `เกณฑ์ผ่าน ${passNeed}/${questions.length} ข้อ`}</div>
            ${isDaily && EXAM_MATCH_MAP[day.day] ? `<div><span class="exam-match-badge">${escapeHtml(EXAM_MATCH_MAP[day.day].badge)}</span></div>` : ""}
            ${bookSet ? `<div><span class="exam-match-badge">🎯 แนวข้อสอบจริง ป.6 เข้า ม.1 (ครบภาพประกอบ + เฉลยสูตรลัด)</span></div>` : ""}
          </div>
          ${isDaily ? `
            <div class="flex-wrap">
              <button data-action="set-daily-style" data-style="fill" class="tap-pill ${useFill ? "btn-primary" : "btn-card"}">✍️ เติมคำตอบ</button>
              <button data-action="set-daily-style" data-style="choice" class="tap-pill ${!useFill ? "btn-primary" : "btn-card"}">🔘 ตัวเลือก</button>
            </div>
          ` : ""}
        </div>

        ${ui.quizSubmitted ? `
          <div class="subcard flex-between animate-pop ${passed ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">
            <div>
              <div class="text-base font-bold">${passed ? "🎉 ยินดีด้วย! สอบผ่านแล้ว!" : "💪 อีกนิดเดียว! ลองดูเฉลยสูตรลัดแล้วทำใหม่นะ"}</div>
              <div class="text-xs">คะแนน: <strong class="tabular">${score}/${questions.length}</strong> ${ui.lastQuizXpNote ? `• ${escapeHtml(ui.lastQuizXpNote)}` : ""}</div>
            </div>
            <button data-action="retry-quiz" class="tap-btn btn-primary">↺ ทำใหม่</button>
          </div>
        ` : ""}

        <div class="stack-sm">
          ${questions.map((q, qIdx) => {
            const val = ui.quizAnswers[qIdx];
            const isOk = ui.quizSubmitted && (useFill ? checkMathAnswer(val || "", q.accept || [q.answer]) : val === q.answerIdx);
            return `
              <div class="subcard stack-sm">
                <div class="flex-between" style="align-items:flex-start;flex-wrap:wrap;gap:6px;">
                  <div class="text-sm font-semibold" style="flex:1;min-width:180px;">${qIdx + 1}. ${escapeHtml(q.q)}</div>
                  <div class="flex-wrap" style="gap:4px;">
                    ${(() => {
                      const qDay = q.dayRef !== undefined ? q.dayRef : day.day;
                      const em = EXAM_MATCH_MAP[qDay];
                      return `<span class="exam-match-badge">${qDay === 0 ? "🌱 พื้นฐานสอบจริง" : `🎯 เหมือนข้อสอบจริง (${em ? escapeHtml(em.part) : "เข้า ม.1"})`}</span>`;
                    })()}
                    ${q.tag ? `<span class="badge-pill soft-primary">${escapeHtml(q.tag)}</span>` : ""}
                  </div>
                </div>
                ${q.svg ? ART.renderMathSvg(q.svg) : ""}
                ${useFill ? `
                  <input data-daily-qidx="${qIdx}" type="text" value="${escapeHtml(val || "")}" ${ui.quizSubmitted ? "disabled" : ""} placeholder="พิมพ์คำตอบ เช่น ${q.answer}..." class="text-input tabular" />
                ` : `
                  <div class="grid-2">
                    ${q.options.map((opt, oIdx) => {
                      let cls = "";
                      if (ui.quizSubmitted) {
                        if (oIdx === q.answerIdx) cls = "soft-success border-soft-success font-bold";
                        else if (val === oIdx) cls = "soft-tryagain";
                      } else if (val === oIdx) cls = "soft-primary-strong border-soft-primary font-bold";
                      return `<button data-action="pick-quiz" data-q="${qIdx}" data-o="${oIdx}" ${ui.quizSubmitted ? "disabled" : ""} class="choice-btn ${cls}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                `}
                ${ui.quizSubmitted ? `
                  <div class="shortcut-compare">
                    <div class="way-normal"><strong>${isOk ? "✅" : `💛 ข้อนี้เฉลย: ${escapeHtml(q.answer)}`}</strong> ${escapeHtml(q.explainTh)}</div>
                    <div class="way-shortcut"><strong>⚡ สูตรลัด:</strong> ${escapeHtml(q.shortcutTh || q.explainTh)}</div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>

        ${!ui.quizSubmitted ? `
          <div style="display:flex;justify-content:flex-end;">
            <button data-action="submit-quiz" ${bookSet ? (answered === 0 ? "disabled" : "") : (!useFill && answered < questions.length ? "disabled" : "")} class="tap-btn btn-primary">ตรวจคำตอบ (${answered}/${questions.length}) ✅</button>
          </div>
        ` : ""}
      `;
    }

    return `
      <section class="card stack-md">
        <div class="flex-wrap divider-bottom">
          <button data-action="set-quiz-mode" data-mode="mockA" class="tap-pill ${mode === "mockA" ? "btn-primary" : "btn-card"}">🏆 จำลองชุด A (70 คะแนน)</button>
          <button data-action="set-quiz-mode" data-mode="mockB" class="tap-pill ${mode === "mockB" ? "btn-primary" : "btn-card"}">🚀 จำลองชุด B คู่ขนาน</button>
          <button data-action="set-quiz-mode" data-mode="book1" class="tap-pill ${mode === "book1" ? "btn-primary" : "btn-card"}">📘 แนวสอบชุดที่ 1 (20 ข้อ)${state.bookExamPassed && state.bookExamPassed[1] ? " ✅" : ""}</button>
          <button data-action="set-quiz-mode" data-mode="book2" class="tap-pill ${mode === "book2" ? "btn-primary" : "btn-card"}">📗 แนวสอบชุดที่ 2 (20 ข้อ)${state.bookExamPassed && state.bookExamPassed[2] ? " ✅" : ""}</button>
          <button data-action="set-quiz-mode" data-mode="book3" class="tap-pill ${mode === "book3" ? "btn-primary" : "btn-card"}">📙 แนวสอบชุดที่ 3 (20 ข้อ)${state.bookExamPassed && state.bookExamPassed[3] ? " ✅" : ""}</button>
          <button data-action="set-quiz-mode" data-mode="daily" class="tap-pill ${mode === "daily" ? "btn-primary" : "btn-card"}">📝 บทที่ ${day.day} (5 ข้อ)</button>
          <button data-action="set-quiz-mode" data-mode="tier2" class="tap-pill ${mode === "tier2" ? "btn-primary" : "btn-card"}">⚡ ระดับกลาง${state.tier2Passed ? " ✅" : ""}</button>
          <button data-action="set-quiz-mode" data-mode="tier3" class="tap-pill ${mode === "tier3" ? "btn-primary" : "btn-card"}">🔥 ระดับเซียน${state.tier3Passed ? " ✅" : ""}</button>
          <button data-action="set-quiz-mode" data-mode="levelup" class="tap-pill ${mode === "levelup" ? "btn-primary" : "soft-warning border-soft-warning"}">🎓 สอบอัพเลเวล (30 ข้อ)</button>
          <button data-action="set-quiz-mode" data-mode="mistakes" class="tap-pill ${mode === "mistakes" ? "btn-primary" : (state.mistakeBook || []).length > 0 ? "soft-warning border-soft-warning" : "btn-card"}">📒 สมุดทวนข้อที่พลาด (${(state.mistakeBook || []).length})</button>
        </div>
        ${contentHtml}
      </section>
    `;
  }

  function renderLevelExamPanel() {
    const lx = ui.levelExam;
    if (!lx) {
      return `<div class="subcard stack-md text-center" style="padding:20px;">
        <div class="text-3xl">🎓📜</div>
        <div class="text-lg font-bold">สอบอัพเลเวล 30 ข้อ (รวมทุกบท)</div>
        <div class="text-xs text-muted">ผ่าน 24/30 ข้อ รับใบรับรองสีทอง +120 XP +60 🪙!</div>
        <div><button data-action="start-level-exam" class="tap-btn btn-primary">🚀 เริ่มสอบอัพเลเวล</button></div>
      </div>`;
    }
    const answered = Object.keys(lx.answers).length;
    return `
      <div class="stack-md">
        ${lx.submitted ? `<div class="subcard ${lx.score >= lx.passNeed ? "soft-success border-soft-success" : "soft-warning border-soft-warning"} flex-between">
          <div class="text-sm font-bold">${escapeHtml(lx.xpNote)}</div>
          <button data-action="start-level-exam" class="tap-btn btn-primary">↺ สอบใหม่</button>
        </div>` : `<div class="flex-between text-xs text-muted"><span>ตอบแล้ว ${answered}/30 ข้อ</span></div>`}
        <div class="stack-sm">
          ${lx.questions.map((q, i) => `
            <div class="subcard stack-xs">
              <div class="text-sm font-semibold">${i + 1}. ${escapeHtml(q.q)} <span class="badge-pill soft-primary" style="min-height:20px;padding:0 6px;font-size:10px;">บทที่ ${q.dayRef}</span></div>
              ${q.svg ? ART.renderMathSvg(q.svg) : ""}
              <div class="grid-2">
                ${q.options.map((opt, o) => {
                  let cls = "";
                  if (lx.submitted) {
                    if (o === q.answerIdx) cls = "soft-success border-soft-success font-bold";
                    else if (lx.answers[i] === o) cls = "soft-error border-soft-error";
                  } else if (lx.answers[i] === o) cls = "soft-primary-strong border-soft-primary font-bold";
                  return `<button data-action="pick-lv-exam" data-q="${i}" data-o="${o}" ${lx.submitted ? "disabled" : ""} class="choice-btn ${cls}">${String.fromCharCode(65 + o)}. ${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>
        ${!lx.submitted ? `<div style="display:flex;justify-content:flex-end;"><button data-action="submit-level-exam" ${answered < 30 ? "disabled" : ""} class="tap-btn btn-primary">ส่งตรวจ (${answered}/30) ✅</button></div>` : ""}
      </div>
    `;
  }

  /* ----- TAB 4: GAMES ----- */
  function renderGamesTab() {
    ensureActiveGame();
    const day = getDayData(state.currentDay);
    let body = "";

    if (ui.gameType === "match") {
      const mt = ui.match;
      body = mt.finished ? `
        <div class="subcard soft-success border-soft-success text-center stack-sm animate-pop" style="padding:20px;">
          <div class="text-3xl">⚡🎉</div>
          <div class="text-base font-bold">จับคู่สูตรลัดครบแล้ว! (พลาด ${mt.mistakes} ครั้ง)</div>
          <div class="text-xs font-semibold">${escapeHtml(mt.xpNote)}</div>
          <div><button data-action="reset-game" class="tap-btn btn-primary">🔄 เล่นรอบใหม่</button></div>
        </div>
      ` : `
        <div class="text-xs text-muted">แตะโจทย์ฝั่งซ้าย แล้วแตะสูตรลัดหรือคำตอบฝั่งขวาให้คู่กัน!</div>
        <div class="grid-2">
          <div class="stack-xs">
            <div class="text-xs font-bold text-primary">ฝั่งซ้าย: โจทย์/คำสำคัญ</div>
            ${mt.left.map((it, idx) => `<button data-action="mt-left" data-idx="${idx}" ${it.matched ? "disabled" : ""} class="choice-btn ${it.matched ? "soft-success border-soft-success" : mt.selectedLeft === idx ? "soft-primary-strong border-soft-primary font-bold" : ""}">${it.matched ? "✅ " : ""}${escapeHtml(it.text)}</button>`).join("")}
          </div>
          <div class="stack-xs">
            <div class="text-xs font-bold text-primary">ฝั่งขวา: สูตรลัด/คำตอบ</div>
            ${mt.right.map((it, idx) => `<button data-action="mt-right" data-idx="${idx}" ${it.matched ? "disabled" : ""} class="choice-btn ${it.matched ? "soft-success border-soft-success" : mt.selectedRight === idx ? "soft-primary-strong border-soft-primary font-bold" : ""}">${it.matched ? "✅ " : ""}${escapeHtml(it.text)}</button>`).join("")}
          </div>
        </div>
      `;
    } else if (ui.gameType === "monster") {
      const mn = ui.monster;
      if (mn.finished || mn.failed) {
        body = `<div class="subcard ${mn.finished ? "soft-success border-soft-success" : "soft-warning border-soft-warning"} text-center stack-sm animate-pop" style="padding:20px;">
          <div class="text-3xl">${mn.finished ? "👾💥🏆" : "💪🩹"}</div>
          <div class="text-base font-bold">${mn.finished ? "ปราบมอนสเตอร์จุดพลาดครบ 4 ตัวแล้ว!" : "HP หมดแล้ว ลองใหม่นะ!"}</div>
          <div class="text-xs font-semibold">${escapeHtml(mn.xpNote || "")}</div>
          <div><button data-action="reset-game" class="tap-btn btn-primary">🔄 สู้รอบใหม่</button></div>
        </div>`;
      } else {
        const item = mn.rounds[mn.idx];
        const foundBug = mn.selectedLine === item.wrongIndex;
        body = `
          <div class="stack-md">
            <div class="subcard soft-chart-4 flex-between">
              <div class="row-center"><span class="text-2xl">${item.monsterEmoji}</span><div><div class="text-sm font-bold">${escapeHtml(item.monsterName)} (ด่าน ${mn.idx + 1}/${mn.rounds.length})</div><div class="text-xs text-muted">มอนสเตอร์แอบใส่วิธีทำผิด 1 บรรทัด! จิ้มหาให้เจอ</div></div></div>
              <div class="text-xs font-bold">HP: ${"❤️".repeat(mn.hp)}${"🖤".repeat(mn.maxHp - mn.hp)}</div>
            </div>
            <div class="stack-xs">
              <div class="text-xs font-bold">ขั้นที่ 1: แตะบรรทัดที่ผิด</div>
              ${item.lines.map((ln, idx) => `<button data-action="mn-line" data-idx="${idx}" class="choice-btn ${foundBug && idx === item.wrongIndex ? "soft-error border-soft-error font-bold" : mn.selectedLine === idx ? "soft-warning border-soft-warning" : ""}">${idx + 1}) ${escapeHtml(ln)}</button>`).join("")}
            </div>
            ${foundBug ? `
              <div class="subcard soft-primary border-soft-primary stack-xs animate-pop">
                <div class="text-sm font-bold">🎯 เจอจุดผิดแล้ว! ขั้นที่ 2: เลือกวิธีแก้ที่ถูกต้อง</div>
                <div class="flex-wrap">${item.shuffledFixes.map(opt => `<button data-action="mn-fix" data-opt="${escapeHtml(opt)}" class="tap-btn btn-card">${escapeHtml(opt)}</button>`).join("")}</div>
              </div>
            ` : ""}
            ${mn.feedback ? `<div class="subcard ${mn.feedback.ok ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">${escapeHtml(mn.feedback.msg)}</div>` : ""}
          </div>
        `;
      }
    } else if (ui.gameType === "step") {
      const sg = ui.stepGame;
      if (sg.finished) {
        body = `<div class="subcard soft-success border-soft-success text-center stack-sm animate-pop" style="padding:20px;">
          <div class="text-3xl">🧩🎉</div>
          <div class="text-base font-bold">ต่อจิ๊กซอว์วิธีคิดครบ ${sg.rounds.length} ข้อแล้ว!</div>
          <div class="text-xs font-semibold">${escapeHtml(sg.xpNote)}</div>
          <div><button data-action="reset-game" class="tap-btn btn-primary">🔄 เล่นรอบใหม่</button></div>
        </div>`;
      } else {
        const cur = sg.rounds[sg.idx];
        body = `
          <div class="stack-md">
            <div class="flex-between"><span class="text-sm font-bold">🧩 โจทย์ (${sg.idx + 1}/${sg.rounds.length}): ${escapeHtml(cur.title)}</span><button data-action="step-clear" class="tap-pill btn-card">↺ เรียงใหม่</button></div>
            <div class="scramble-dropzone">
              <div class="text-xs text-muted">${sg.picked.length === 0 ? "แตะขั้นตอนด้านล่างเรียงจากขั้นที่ 1 → 4" : "ลำดับที่หนูเลือก:"}</div>
              ${sg.picked.map((p, i) => `<div class="badge-pill soft-primary" style="justify-content:flex-start;">${i + 1}. ${escapeHtml(p.text)}</div>`).join("")}
            </div>
            <div class="stack-xs">
              ${sg.pool.map((p, i) => {
                const used = sg.picked.some(x => x.idx === p.idx);
                return `<button data-action="step-pick" data-idx="${i}" ${used ? "disabled" : ""} class="choice-btn" style="${used ? "opacity:0.4;" : ""}">${escapeHtml(p.text)}</button>`;
              }).join("")}
            </div>
            ${sg.feedback ? `<div class="subcard ${sg.feedback.ok ? "soft-success border-soft-success" : "soft-warning border-soft-warning"}">${escapeHtml(sg.feedback.msg)}</div>` : ""}
          </div>
        `;
      }
    } else if (ui.gameType === "speed") {
      const sp = ui.speedGame;
      if (!sp) {
        body = `<div class="subcard text-center stack-md" style="padding:20px;">
          <div class="text-3xl">🎯🌿</div>
          <div class="text-base font-bold">คิดเลขสนุก — เลือกจังหวะที่หนูชอบ!</div>
          <div class="text-xs text-muted">ค่อยๆ คิดแบบไม่จับเวลา 10 ข้อ หรือจะลองท้าความไว 60 วิก็ได้ • สถิติดีสุด: <strong>${state.gameStats.speedBest || 0} ข้อ</strong></div>
          <div class="flex-wrap" style="justify-content:center;">
            <button data-action="start-speed" data-smode="calm" class="tap-btn btn-primary">🌿 โหมดสบายๆ 10 ข้อ (ไม่จับเวลา)</button>
            <button data-action="start-speed" data-smode="timed" class="tap-btn btn-card">⏱️ โหมดท้าความไว 60 วินาที</button>
          </div>
        </div>`;
      } else if (sp.finished) {
        const isCalm = sp.mode === "calm";
        body = `<div class="subcard soft-success border-soft-success text-center stack-sm animate-pop" style="padding:20px;">
          <div class="text-3xl">${isCalm ? "🌿🏆" : "🏁🏆"}</div>
          <div class="text-lg font-bold">${isCalm ? `จบแล้ว! ทำได้ ${sp.score}/${sp.limit} ข้อ!` : `หมดเวลา! ทำได้ ${sp.score} ข้อ!`}</div>
          <div class="text-xs font-semibold">${escapeHtml(sp.xpNote)}</div>
          <div class="flex-wrap" style="justify-content:center;">
            <button data-action="start-speed" data-smode="calm" class="tap-btn btn-primary">🌿 เล่นโหมดสบายๆ อีก 10 ข้อ</button>
            <button data-action="start-speed" data-smode="timed" class="tap-btn btn-card">⏱️ ท้าความไว 60 วิ</button>
          </div>
        </div>`;
      } else {
        const isCalm = sp.mode === "calm";
        const q = sp.questions[sp.idx % sp.questions.length];
        body = `
          <div class="stack-md">
            <div class="flex-between">
              <span class="badge-pill soft-success tabular">✅ ${sp.score} ข้อ</span>
              <span class="badge-pill soft-warning tabular">🔥 คอมโบ ${sp.combo}x</span>
              ${isCalm
                ? `<span class="badge-pill soft-primary tabular">🌿 ข้อ ${Math.min(sp.idx + 1, sp.limit)}/${sp.limit}</span>`
                : `<span id="speed-timer-text" class="badge-pill soft-error tabular">⏱️ ${sp.timeLeft} วิ</span>`}
            </div>
            <div class="subcard text-center text-xl font-bold">${escapeHtml(q.prompt)}</div>
            <div class="grid-2">${q.options.map((opt, i) => `<button data-action="speed-pick" data-o="${i}" class="choice-btn text-center font-bold">${escapeHtml(opt)}</button>`).join("")}</div>
            ${sp.lastTip ? `<div class="text-xs text-center text-muted">${escapeHtml(sp.lastTip)}</div>` : ""}
          </div>
        `;
      }
    }

    return `
      <section class="card stack-md">
        <div class="flex-between divider-bottom">
          <div class="flex-wrap">
            <button data-action="set-game-type" data-gtype="match" class="tap-btn ${ui.gameType === "match" ? "soft-primary-strong border-soft-primary" : "text-muted"}">⚡ จับคู่สูตรลัด</button>
            <button data-action="set-game-type" data-gtype="monster" class="tap-btn ${ui.gameType === "monster" ? "soft-primary-strong border-soft-primary" : "text-muted"}">👾 ปราบมอนสเตอร์</button>
            <button data-action="set-game-type" data-gtype="step" class="tap-btn ${ui.gameType === "step" ? "soft-primary-strong border-soft-primary" : "text-muted"}">🧩 ต่อจิ๊กซอว์วิธีคิด</button>
            <button data-action="set-game-type" data-gtype="speed" class="tap-btn ${ui.gameType === "speed" ? "soft-primary-strong border-soft-primary" : "text-muted"}">🎯 คิดเลขสนุก</button>
          </div>
          ${ui.gameType !== "speed" ? `
            <div class="flex-wrap">
              <button data-action="set-game-scope" data-scope="day" class="tap-pill ${ui.gameScope === "day" ? "soft-primary border-soft-primary" : "text-muted"}">บทที่ ${day.day}</button>
              <button data-action="set-game-scope" data-scope="mix" class="tap-pill ${ui.gameScope === "mix" ? "soft-primary border-soft-primary" : "text-muted"}">รวม ${LESSONS.DAYS_DATA.length} บท</button>
              <span class="badge-pill soft-chart-2 tabular">โควต้า XP: ${state.dailyXpLog.gameCount}/3</span>
            </div>
          ` : ""}
        </div>
        ${body}
      </section>
    `;
  }

  function renderOnlineRoomCard() {
    const on = state.online || { enabled: false, dbUrl: "", roomCode: "", members: [], lastSyncAt: 0 };
    const lastTime = on.lastSyncAt
      ? new Date(on.lastSyncAt).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      : "—";
    const inviteUrl = buildInviteUrl();
    return `
      <div class="subcard soft-chart-2 border-soft-primary stack-sm">
        <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
          <div>
            <div class="text-sm font-bold">🌐 ห้องแข่งออนไลน์ข้ามเครื่อง (อัปเดตสดอัตโนมัติ)</div>
            <div class="text-xs text-muted">เชื่อมห้องเดียวกันคนละเครื่อง คะแนน XP เลเวล และสตรีคของทุกคนจะอัปเดตตรงกันอัตโนมัติ</div>
          </div>
          ${on.enabled ? `<span class="badge-pill soft-success">🟢 ห้อง ${escapeHtml(on.roomCode)}</span>` : `<span class="badge-pill btn-card text-muted">ออฟไลน์</span>`}
        </div>

        ${on.enabled ? `
          <div class="text-xs font-semibold">
            👥 เพื่อนออนไลน์ในห้อง: <strong>${(on.members || []).length}</strong> คน • อัปเดตล่าสุด: <span class="tabular">${lastTime}</span>
          </div>
          <div class="flex-wrap">
            <button data-action="online-sync-now" ${ui.onlineSyncing ? "disabled" : ""} class="tap-btn btn-primary">${ui.onlineSyncing ? "⏳ กำลังอัปเดต..." : "🔄 อัปเดตคะแนนเดี๋ยวนี้"}</button>
            <button data-action="online-copy-invite" class="tap-btn btn-card">📤 คัดลอกลิงก์ชวนเพื่อนเข้าห้อง (LINE)</button>
            <button data-action="online-disconnect" class="tap-pill text-error">🔌 ออกจากห้อง</button>
          </div>
          ${ui.inviteLinkVisible ? `
            <div class="stack-xs animate-pop">
              <div class="code-box">${escapeHtml(inviteUrl || `Firebase URL: ${on.dbUrl} | รหัสห้อง: ${on.roomCode}`)}</div>
              ${ui.inviteCopyMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.inviteCopyMsg)}</div>` : ""}
            </div>
          ` : ""}
        ` : `
          <div class="grid-2">
            <div class="stack-xs">
              <label for="online-db-input" class="text-xs text-muted">ลิงก์ Firebase Realtime Database URL (ใช้ลิงก์เดียวกับวิชาอังกฤษได้เลย!)</label>
              <input id="online-db-input" type="url" value="${escapeHtml(ui.onlineDbDraft)}" placeholder="https://xxxx-default-rtdb.asia-southeast1.firebasedatabase.app" class="text-input" />
            </div>
            <div class="stack-xs">
              <label for="online-room-input" class="text-xs text-muted">รหัสห้อง (ตั้งชื่อใหม่สำหรับวิชาคณิต เช่น M1FUN)</label>
              <input id="online-room-input" type="text" value="${escapeHtml(ui.onlineRoomDraft)}" placeholder="เช่น M1FUN หรือ MATH6" class="text-input" />
            </div>
          </div>
          <div class="flex-wrap">
            <button data-action="online-connect" class="tap-btn btn-primary">🔗 เชื่อมต่อห้องออนไลน์</button>
            <button data-action="toggle-fb-guide" class="tap-pill btn-card">${ui.showFirebaseGuide ? "ซ่อนวิธีตั้งค่า" : "❓ วิธีสร้างลิงก์ฟรี 2 นาที (Firebase)"}</button>
          </div>
          ${ui.showFirebaseGuide ? `
            <div class="subcard stack-xs animate-pop" style="background-color:var(--card);">
              <div class="text-xs font-bold">วิธีสร้างห้องออนไลน์ฟรี (ถ้าเคยสร้างตอนทำวิชาอังกฤษแล้ว ใช้ลิงก์เดิมได้เลยแค่เปลี่ยนชื่อห้องเป็น M1FUN!):</div>
              <div class="text-xs text-muted">1. เข้าเว็บ <strong>console.firebase.google.com</strong> (ล็อกอิน Google) → กด Create project</div>
              <div class="text-xs text-muted">2. เมนูซ้ายเลือก <strong>Build → Realtime Database → Create Database</strong> (เลือก test mode) แล้วคัดลอกลิงก์ <code>https://...firebasedatabase.app</code> มาวางด้านบน</div>
              <div class="text-xs text-muted">3. ที่แท็บ <strong>Rules</strong> ใน Firebase แก้เป็นโค้ดด้านล่างแล้วกด Publish (ใช้งานฟรีได้ตลอด):</div>
              <div class="code-box">{ "rules": { "rooms": { ".read": true, ".write": true } } }</div>
            </div>
          ` : ""}
        `}

        ${ui.onlineStatusMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.onlineStatusMsg)}</div>` : ""}
      </div>
    `;
  }

  /* ----- TAB 5: BADGES, RIVALS & SHOP ----- */
  function renderBadgesTab() {
    const sub = (state.calmMode && ui.badgesSubTab === "rivals") ? "stats" : ui.badgesSubTab;
    const unlocked = getUnlockedBadges();
    const lb = getLeaderboard();

    let body = "";
    if (sub === "rivals") {
      body = `
        ${ui.duel ? renderDuelCard() : ""}
        <div class="card stack-md">
          <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
            <div>
              <div class="text-base font-bold">🏆 ตารางอันดับ & ท้าดวลคณิต (${lb.length} คน)</div>
              <div class="text-xs text-muted">แข่งออนไลน์ข้ามเครื่อง แชร์รหัสทาง LINE หรือท้าดวลตัวต่อตัวรับ +30 XP!</div>
            </div>
            <span class="badge-pill soft-primary tabular">⚔️ ชนะดวล ${state.duelWins || 0} ครั้ง</span>
          </div>

          ${renderOnlineRoomCard()}

          <div class="stack-xs">
            ${lb.map((p, i) => `
              <div class="rival-row ${p.isSelf ? "rival-self" : ""}">
                <div class="row-center" style="min-width:0;">
                  <span class="badge-pill ${i === 0 ? "soft-warning" : "btn-card"}" style="min-width:36px;justify-content:center;">#${i + 1}</span>
                  <span class="text-xl">${escapeHtml(p.avatar || "🐼")}</span>
                  <div style="min-width:0;">
                    <div class="flex-wrap" style="gap:5px;">
                      <span class="text-sm font-bold">${escapeHtml(p.name)}${p.isSelf ? " (หนู)" : ""}</span>
                      ${p.type === "online" ? `<span class="badge-pill soft-success" style="min-height:20px;padding:0 7px;font-size:10.5px;">🌐 ออนไลน์</span>` : ""}
                    </div>
                    <div class="text-xs text-muted tabular">${p.xp} XP • 🔥 ${p.streak} วัน</div>
                  </div>
                </div>
                ${!p.isSelf ? `
                  <div class="flex-wrap" style="gap:5px;">
                    <button data-action="start-duel" data-rid="${escapeHtml(p.id)}" class="tap-pill btn-primary">⚔️ ท้าดวล 5 ข้อ</button>
                    ${p.type !== "online" ? `<button data-action="delete-rival" data-rid="${escapeHtml(p.id)}" class="tap-pill text-muted" title="ลบคู่แข่ง">🗑️</button>` : ""}
                  </div>
                ` : ""}
              </div>
            `).join("")}
          </div>

          <div class="grid-2 divider-top" style="gap:10px;">
            <div class="subcard stack-sm">
              <div class="text-sm font-bold">📤 แชร์รหัสท้าแข่งของเราทาง LINE</div>
              <div class="text-xs text-muted">กดคัดลอกรหัสสั้นๆ ที่มีชื่อและคะแนนล่าสุดส่งให้เพื่อนใน LINE (ไม่ต้องตั้งค่า Firebase!)</div>
              <div><button data-action="copy-my-code" class="tap-btn btn-primary">📤 คัดลอกรหัสท้าแข่งของฉัน</button></div>
              ${ui.shareCodeVisible ? `
                <div class="code-box">${escapeHtml(buildChallengeCode())}</div>
                ${ui.shareCopyMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.shareCopyMsg)}</div>` : ""}
              ` : ""}
              <div class="divider-top stack-xs">
                <div class="text-xs font-bold text-muted">➕ หรือเพิ่มชื่อคู่แข่งเอง</div>
                <div class="flex-wrap" style="gap:6px;">
                  <input id="new-rival-name" type="text" value="${escapeHtml(ui.newRivalName)}" placeholder="เพิ่มชื่อเพื่อน/คู่แข่ง..." class="text-input" style="min-width:140px;flex:1;" />
                  <button data-action="add-rival" class="tap-btn btn-card">➕ เพิ่มคู่แข่ง</button>
                </div>
                ${ui.addRivalMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.addRivalMsg)}</div>` : ""}
              </div>
            </div>

            <div class="subcard stack-sm">
              <div class="text-sm font-bold">📥 นำเข้ารหัสคู่แข่งจากเพื่อน</div>
              <div class="text-xs text-muted">ให้เพื่อนกดคัดลอกรหัสท้าแข่งส่งมาทาง LINE แล้วนำมาวางที่นี่เพื่อแข่งคะแนนกัน (วางรหัสเดิมซ้ำเพื่ออัปเดตคะแนนล่าสุดได้!)</div>
              <input id="rival-code-input" type="text" value="${escapeHtml(ui.importCodeInput)}" placeholder="วางรหัส เช่น MQ1|ต้นกล้า|🐰|350|4" class="text-input" />
              <div><button data-action="import-rival-code" class="tap-btn btn-primary">📥 เพิ่ม / อัปเดตเพื่อน</button></div>
              ${ui.importCodeMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.importCodeMsg)}</div>` : ""}
            </div>
          </div>
        </div>
      `;
    } else if (sub === "shop") {
      const catItems = ART.AVATAR_SHOP_ITEMS.filter(x => x.cat === ui.shopAvatarCat);
      const owned = new Set(state.ownedAvatarItems || []);
      body = `
        <div class="card stack-md">
          <div class="flex-between"><div class="text-base font-bold">🛍️ บูติกชุดแต่งตัวการ์ตูน & ปลดล็อกโค้ช</div><span class="badge-pill soft-warning tabular">🪙 ${state.coins || 0} เหรียญ</span></div>
          ${ui.shopMsg ? `<div class="subcard soft-success border-soft-success text-xs font-bold">${escapeHtml(ui.shopMsg)}</div>` : ""}
          <div class="flex-wrap">
            ${LESSONS.BUDDIES.filter(b => b.shopCost).map(b => {
              const has = (state.unlockedBuddies || []).includes(b.id);
              return `<div class="subcard flex-between" style="flex:1;min-width:220px;">
                <div class="row-center"><span class="text-2xl">${b.emoji}</span><div><div class="text-sm font-bold">${escapeHtml(b.name)}</div><div class="text-xs text-muted">${escapeHtml(b.tagline)}</div></div></div>
                ${has ? `<span class="badge-pill soft-success">✅ มีแล้ว</span>` : `<button data-action="buy-buddy" data-bid="${b.id}" class="tap-pill btn-primary">🪙 ${b.shopCost}</button>`}
              </div>`;
            }).join("")}
          </div>
          <div class="flex-wrap">${ART.AVATAR_SHOP_CATS.map(c => `<button data-action="set-shop-cat" data-cat="${c.id}" class="tap-pill ${ui.shopAvatarCat === c.id ? "btn-primary" : "btn-card"}">${c.label}</button>`).join("")}</div>
          <div class="wardrobe-grid">
            ${catItems.map(it => {
              const has = owned.has(it.id);
              const eq = state.avatarConfig[it.cat] === it.id;
              return `<div class="subcard stack-xs text-center">
                <div class="text-2xl">${it.icon}</div>
                <span class="rarity-pill ${ART.getRarityClass(it.rarity)}" style="align-self:center;">${escapeHtml(it.rarity)}</span>
                <div class="text-xs font-bold">${escapeHtml(it.name)}</div>
                ${has ? `<button data-action="equip-avatar-item" data-aid="${it.id}" class="tap-pill ${eq ? "soft-success border-soft-success" : "btn-card"}" style="justify-content:center;">${eq ? "สวมใส่อยู่ ✓" : "สวมใส่"}</button>` : `<button data-action="buy-avatar-item" data-aid="${it.id}" class="tap-pill btn-primary" style="justify-content:center;">🪙 ${it.cost}</button>`}
              </div>`;
            }).join("")}
          </div>
        </div>

        <div class="card stack-sm">
          <div class="flex-between"><div class="text-base font-bold">🎁 คูปองรางวัลผู้ปกครอง</div><button data-action="toggle-reward-editor" class="tap-pill btn-card">➕ เพิ่มรางวัล</button></div>
          ${ui.showRewardEditor ? `
            <div class="subcard flex-wrap">
              <input id="new-reward-title" type="text" value="${escapeHtml(ui.newRewardTitle)}" placeholder="ชื่อรางวัล เช่น พาไปกินชาบู" class="text-input" />
              <input id="new-reward-cost" type="number" value="${escapeHtml(ui.newRewardCost)}" class="num-input" />
              <button data-action="add-reward" class="tap-btn btn-primary">บันทึก</button>
            </div>
          ` : ""}
          <div class="grid-3">
            ${state.rewards.map(rw => `<div class="coupon-card stack-xs">
              <div class="flex-between"><span class="text-2xl">${rw.icon}</span><span class="badge-pill soft-warning tabular">🪙 ${rw.cost}</span></div>
              <div class="text-sm font-bold">${escapeHtml(rw.title)}</div>
              <button data-action="redeem-reward" data-rwid="${rw.id}" class="tap-pill btn-primary" style="justify-content:center;">แลกคูปอง 🎉</button>
            </div>`).join("")}
          </div>
          ${state.redeemedCoupons.length > 0 ? `<div class="divider-top stack-xs"><div class="text-xs font-bold text-muted">คูปองที่แลกแล้ว</div>${state.redeemedCoupons.slice(0, 5).map(cp => `<div class="subcard flex-between text-xs"><span>${cp.icon} <strong>${escapeHtml(cp.title)}</strong> (${cp.date})</span><span class="badge-pill soft-success">พร้อมใช้ ✓</span></div>`).join("")}</div>` : ""}
        </div>
      `;
    } else {
      const earnedStickers = STICKERS_DEF.filter(s => {
        const p = state.days[s.day];
        return !!(p && (p.chatDone || p.quizPassed || p.gameDone));
      }).length;
      body = `
        <div class="card stack-sm">
          <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
            <div class="text-base font-bold">🎨 อัลบั้มสติกเกอร์สะสม (${earnedStickers}/${STICKERS_DEF.length} ดวง)</div>
            <span class="badge-pill soft-warning tabular" style="min-height:24px;padding:1px 9px;">ผ่านติว/สอบ/เกม อย่างใดอย่างหนึ่งก็ปลดล็อก!</span>
          </div>
          <div class="sticker-grid">
            ${STICKERS_DEF.map(s => {
              const p = state.days[s.day];
              const isUnlocked = !!(p && (p.chatDone || p.quizPassed || p.gameDone));
              return `<button data-action="go-day-learn" data-day="${s.day}" class="sticker-card ${isUnlocked ? "unlocked" : "locked"}" style="${isUnlocked ? `background:${s.bg};` : ""}">
                <span class="sticker-icon">${isUnlocked ? s.icon : "🔒"}</span>
                <span class="sticker-name">${escapeHtml(s.name)}</span>
                <span class="sticker-day">${isUnlocked ? `✅ บทที่ ${s.day}` : `บทที่ ${s.day} • แตะเพื่อเรียน`}</span>
              </button>`;
            }).join("")}
          </div>
        </div>
        <div class="card stack-sm">
          <div class="flex-between"><div class="text-base font-bold">🏅 เหรียญรางวัล (${unlocked.size}/${BADGES_DEF.length})</div><span class="text-xs text-primary font-semibold">+15 🪙 ทุกเหรียญ!</span></div>
          <div class="grid-4">
            ${BADGES_DEF.map(b => {
              const has = unlocked.has(b.id);
              return `<div class="subcard stack-xs ${has ? "soft-success border-soft-success" : ""}" style="${has ? "" : "opacity:0.6;"}">
                <div class="flex-between"><span class="text-2xl">${b.icon}</span><span class="text-xs font-bold">${has ? "✅" : "🔒"}</span></div>
                <div class="text-sm font-bold">${escapeHtml(b.name)}</div>
                <div class="text-xs text-muted">${escapeHtml(b.desc)}</div>
              </div>`;
            }).join("")}
          </div>
        </div>
        <div class="card stack-sm">
          <div class="text-base font-bold">📊 ตารางความคืบหน้า ${LESSONS.DAYS_DATA.length} บท (ครบทุกบท)</div>
          <div class="table-wrap"><table>
            <thead><tr><th>บท / หัวข้อ</th><th class="text-center">🧭 ติว</th><th class="text-center">📝 สอบ</th><th class="text-center">🎮 เกม</th></tr></thead>
            <tbody>${LESSONS.DAYS_DATA.map(d => {
              const p = state.days[d.day];
              return `<tr><td class="font-semibold">${d.emoji} บทที่ ${d.day}: ${escapeHtml(d.shortTitle)}</td><td class="text-center">${p.chatDone ? "⭐" : "—"}</td><td class="text-center">${p.quizPassed ? `⭐ (${p.quizBest}/5)` : p.quizBest > 0 ? `${p.quizBest}/5` : "—"}</td><td class="text-center">${p.gameDone ? "⭐" : "—"}</td></tr>`;
            }).join("")}</tbody>
          </table></div>
        </div>
        ${renderWeeklyParentCard()}
        <div class="card stack-sm">
          <div class="flex-between"><div class="text-base font-bold">👨‍👩‍👧 คู่มือผู้ปกครอง (สูตรเรียนสบายไม่เครียด)</div><button data-action="toggle-reminder-box" class="tap-pill soft-chart-2">🔔 ${ui.showReminderBox ? "ซ่อน" : "ตั้งเตือนรายวัน"}</button></div>
          ${ui.showReminderBox ? `<div class="subcard flex-wrap"><input id="reminder-time" type="time" value="${state.reminderTime}" class="time-input" /><button data-action="download-ics" class="tap-btn btn-primary">📅 โหลดแจ้งเตือนปฏิทิน (.ics)</button></div>` : ""}
          <div class="grid-3">
            <div class="subcard text-xs"><strong>1) 1 บทแบ่ง 3–5 วัน (5–10 นาที/วัน)</strong><br/>วันแรกดูแค่กระดานครูติว 3 สีให้เห็นภาพ ไม่ต้องรีบทำโจทย์ทั้งหมดในวันเดียว</div>
            <div class="subcard text-xs"><strong>2) วันถัดไปฝึกเบาๆ 2–3 ข้อ</strong><br/>ค่อยๆ ลองทำกับโค้ชหรือเปิดการ์ดสูตรลัด ไม่ต้องจับเวลา แค่เข้าใจก็ต่อสตรีค 🔥 แล้ว!</div>
            <div class="subcard text-xs"><strong>3) ข้อสอบจำลองทำทีละนิดได้</strong><br/>เลือกโหมดไม่จับเวลา ทำวันละ 5 ข้อ ระบบบันทึกอัตโนมัติ พร้อมแล้วค่อยลองจับเวลาจริง!</div>
          </div>
        </div>
      `;
    }

    return `
      <section class="stack-md">
        <div class="flex-wrap">
          ${!state.calmMode ? `<button data-action="set-subtab" data-sub="rivals" class="tap-btn ${sub === "rivals" ? "btn-primary" : "btn-card"}">🏆 คู่แข่ง & ดวล</button>` : ""}
          <button data-action="set-subtab" data-sub="stats" class="tap-btn ${sub === "stats" ? "btn-primary" : "btn-card"}">🏅 เหรียญ & สถิติ</button>
          <button data-action="set-subtab" data-sub="shop" class="tap-btn ${sub === "shop" ? "btn-primary" : "btn-card"}">🛍️ บูติก & รางวัล (${state.coins || 0} 🪙)</button>
        </div>
        ${body}
      </section>
    `;
  }

  function renderDuelCard() {
    const d = ui.duel;
    if (!d) return "";
    if (d.finished) {
      return `<div class="card soft-success border-soft-success text-center stack-sm animate-pop">
        <div class="text-2xl font-bold">${d.myScore >= d.rivalScore ? "🎉 ชนะดวลแล้ว!" : "💪 สูสีมาก ลองอีกรอบ!"}</div>
        <div class="text-sm tabular">หนู ${d.myScore} — ${d.rivalScore} ${escapeHtml(d.rival.name)}</div>
        <div class="text-xs font-semibold">${escapeHtml(d.resultNote)}</div>
        <div><button data-action="close-duel" class="tap-btn btn-primary">ตกลง</button></div>
      </div>`;
    }
    const q = d.questions[d.idx];
    return `<div class="card border-soft-primary stack-sm animate-pop">
      <div class="flex-between"><span class="text-sm font-bold">⚔️ ดวลกับ ${d.rival.avatar} ${escapeHtml(d.rival.name)}</span><span class="badge-pill soft-warning tabular">${d.myScore} : ${d.rivalScore} (ข้อ ${d.idx + 1}/5)</span></div>
      <div class="subcard text-center text-lg font-bold">${escapeHtml(q.prompt)}</div>
      <div class="grid-2">${q.options.map((opt, i) => `<button data-action="duel-pick" data-o="${i}" class="choice-btn font-bold text-center">${escapeHtml(opt)}</button>`).join("")}</div>
    </div>`;
  }

  /* ----- TAB 6: PROFILE & DAILY QUESTS ----- */
  function renderProfileTab() {
    const cfg = ART.normalizeAvatarConfig(state.avatarConfig);
    const ownedAv = state.ownedAvatarItems || [];
    const certs = state.certificates || [];
    const q = state.dailyQuest;
    const today = new Date();
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(today); dt.setDate(today.getDate() - i);
      const key = getLocalDateKey(dt);
      const active = (state.streak.historyDates || []).includes(key);
      last7.push({ lbl: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"][dt.getDay()], active });
    }
    return `
      <section class="stack-md">
        <div class="card stack-sm">
          <div class="flex-between"><div class="text-base font-bold">🎨 สตูดิโอตัวการ์ตูน & โปรไฟล์</div><button data-action="open-shop" class="tap-pill soft-warning border-soft-warning">🛍️ ไปบูติก</button></div>
          <div class="chibi-stage">
            ${ART.renderChibiAvatarSvg(cfg, 132, true)}
            <div class="flex-wrap" style="justify-content:center;margin-top:8px;">
              <span class="text-xs font-bold text-muted">สีผิว:</span>
              ${ART.CHIBI_SKINS.map(sk => `<button data-action="set-chibi-skin" data-skin="${sk.id}" class="skin-dot ${cfg.skin === sk.id ? "selected" : ""}" style="background:${sk.fill};"></button>`).join("")}
            </div>
          </div>
          <div class="flex-wrap">${ART.CHIBI_BASES.map(b => `<button data-action="set-chibi-base" data-base="${b.id}" class="chibi-pick-btn ${cfg.base === b.id ? "selected" : ""}"><div class="chibi-box chibi-box-sm">${ART.renderChibiAvatarSvg({ ...cfg, base: b.id }, 40)}</div><span class="text-xs font-bold">${b.name}</span></button>`).join("")}</div>
          ${ownedAv.length > 0 ? `<div class="flex-wrap divider-top">${ownedAv.map(id => {
            const it = ART.AVATAR_SHOP_ITEMS.find(x => x.id === id);
            if (!it) return "";
            const eq = cfg[it.cat] === id;
            return `<button data-action="equip-avatar-item" data-aid="${id}" class="tap-pill ${eq ? "btn-primary" : "btn-card"}">${it.icon} ${escapeHtml(it.name)}${eq ? " ✓" : ""}</button>`;
          }).join("")}</div>` : ""}
          <div class="chat-input-row">
            <input id="player-name-input" type="text" value="${escapeHtml(ui.playerNameDraft)}" placeholder="ชื่อของหนู..." class="text-input" />
            <button data-action="save-player-name" class="tap-btn btn-primary">💾 บันทึกชื่อ</button>
          </div>
          ${ui.profileMsg ? `<div class="text-xs font-semibold text-primary">${escapeHtml(ui.profileMsg)}</div>` : ""}
        </div>

        <div class="card stack-sm">
          <div class="flex-between"><div class="text-base font-bold">🎯 ภารกิจวันละนิด (ทำแค่ 1 อย่างก็ต่อสตรีค 🔥 แล้ว! ครบ 3 รับโบนัส +50 XP)</div><span class="badge-pill soft-warning">🔥 สตรีค ${state.streak.count} วัน (สูงสุด ${state.streak.best})</span></div>
          <div class="streak-strip">${last7.map(d => `<div class="streak-day ${d.active ? "streak-active" : ""}">${d.lbl}<br/>${d.active ? "🔥" : "·"}</div>`).join("")}</div>
          <div class="stack-xs">
            <div class="quest-item ${q.coach ? "quest-done" : ""}"><span>${q.coach ? "✅" : "⬜"} ติวทีละขั้น หรือวอร์มอัพ 1 ชุด</span><button data-action="set-tab" data-tab="coach" class="tap-pill btn-card" style="min-height:28px;">ไปติว</button></div>
            <div class="quest-item ${q.formulaQuiz ? "quest-done" : ""}"><span>${q.formulaQuiz ? "✅" : "⬜"} เปิดการ์ดสูตร 2 ใบ / คิดเลขไว / ทำข้อสอบ</span><button data-action="set-tab" data-tab="formulas" class="tap-pill btn-card" style="min-height:28px;">ไปฝึก</button></div>
            <div class="quest-item ${q.game ? "quest-done" : ""}"><span>${q.game ? "✅" : "⬜"} เล่นเกมคณิตสนุกๆ 1 รอบ</span><button data-action="set-tab" data-tab="games" class="tap-pill btn-card" style="min-height:28px;">ไปเล่น</button></div>
          </div>
        </div>

        <div class="card stack-sm">
          <div class="text-base font-bold">📜 ใบรับรองสีทอง (${certs.length} ใบ)</div>
          ${certs.length === 0 ? `<div class="subcard text-xs text-muted text-center">สอบจำลองได้ 49/70 หรือสอบอัพเลเวลผ่าน 24/30 เพื่อคว้าใบรับรองใบแรก!</div>` : `<div class="grid-2">${certs.map(c => `<div class="subcard flex-between" style="border:2px solid #f59e0b;background:linear-gradient(135deg,#fffdf5,#fef3c7);"><div><div class="text-sm font-bold" style="color:#78350f;">🏆 ${escapeHtml(c.title)}</div><div class="text-xs" style="color:#92400e;">${c.score}/${c.total} • ${escapeHtml(c.dateText)}</div></div><button data-action="view-cert" data-cid="${escapeHtml(c.id)}" class="tap-pill btn-primary">เปิดดู</button></div>`).join("")}</div>`}
        </div>

        <div class="card stack-sm">
          <div class="text-base font-bold">💾 สำรอง / กู้คืนข้อมูล</div>
          <div class="flex-wrap">
            <button data-action="export-backup" class="tap-btn btn-card">📤 สร้าง & คัดลอกรหัสสำรอง</button>
          </div>
          ${ui.backupCodeVisible ? `<div class="code-box">${escapeHtml(encodeBackup(state))}</div>${ui.backupCopyMsg ? `<div class="text-xs font-semibold text-primary">${escapeHtml(ui.backupCopyMsg)}</div>` : ""}` : ""}
          <div class="chat-input-row">
            <input id="restore-code-input" type="text" value="${escapeHtml(ui.restoreCodeInput)}" placeholder="วางรหัส MQ1BAK:... เพื่อกู้คืน" class="text-input" />
            <button data-action="import-backup" class="tap-btn btn-primary">📥 กู้คืน</button>
          </div>
          ${ui.restoreMsg ? `<div class="text-xs font-semibold">${escapeHtml(ui.restoreMsg)}</div>` : ""}
          <div class="flex-between divider-top">
            <span class="text-xs text-muted">บันทึกอัตโนมัติในเครื่องนี้</span>
            ${!ui.confirmReset ? `<button data-action="ask-reset" class="tap-pill text-muted">🗑️ ล้างคะแนนเริ่มใหม่</button>` : `<div class="flex-wrap"><button data-action="confirm-reset" class="tap-pill btn-danger">ยืนยันลบ</button><button data-action="cancel-reset" class="tap-pill btn-card">ยกเลิก</button></div>`}
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    let body = "";
    if (state.activeTab === "coach") body = renderCoachTab();
    else if (state.activeTab === "formulas") body = renderFormulasTab();
    else if (state.activeTab === "quiz") body = renderQuizTab();
    else if (state.activeTab === "games") body = renderGamesTab();
    else if (state.activeTab === "badges") body = renderBadgesTab();
    else if (state.activeTab === "profile") body = renderProfileTab();
    app.innerHTML = `${renderHeader()}${renderDesktopTabs()}${body}${renderMobileBottomNav()}`;
    const strip = document.getElementById("day-strip-box");
    if (strip && !ui.showAllDays) {
      const activeBtn = strip.querySelector('[data-active-day="1"]');
      if (activeBtn) {
        strip.scrollLeft = Math.max(0, activeBtn.offsetLeft - (strip.clientWidth - activeBtn.clientWidth) / 2);
      }
    }
  }

  /* ===== Delegated Event Handlers ===== */
  document.addEventListener("click", (e) => {
    // Close overlays on backdrop click
    if (e.target.id === "praise-overlay" || e.target.closest(".praise-modal")) { hidePraiseOverlay(); return; }
    if (e.target.id === "cert-overlay") { closeCertOverlay(); return; }
    if (e.target.id === "formula-overlay") { closeFormulaOverlay(); return; }

    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const act = btn.dataset.action;

    if (act === "set-tab") {
      clearBlitzTimer(); clearWbTimer();
      state.activeTab = btn.dataset.tab;
      saveState(); render(); window.scrollTo({ top: 0 });
    } else if (act === "open-shop") {
      state.activeTab = "badges"; ui.badgesSubTab = "shop"; render();
    } else if (act === "go-mock-a") {
      state.activeTab = "quiz"; ui.quizMode = "mockA"; render(); window.scrollTo({ top: 0 });
    } else if (act === "go-day-formula") {
      state.currentDay = Number(btn.dataset.day); state.activeTab = "formulas"; ui.posterMode = "day"; render(); window.scrollTo({ top: 0 });
    } else if (act === "toggle-header-settings") {
      ui.showHeaderSettings = !ui.showHeaderSettings; render();
    } else if (act === "toggle-calm-mode") {
      state.calmMode = !state.calmMode;
      if (state.calmMode && ui.badgesSubTab === "rivals") ui.badgesSubTab = "stats";
      saveState(); render();
    } else if (act === "toggle-today-card") {
      ui.hideTodayCard = !ui.hideTodayCard; render();
    } else if (act === "today-step") {
      const step = Number(btn.dataset.step);
      clearBlitzTimer(); clearWbTimer();
      if (step === 1) {
        state.activeTab = "coach";
        state.coachMode = "learn";
        ui.wbStep = 999;
        saveState(); render();
        setTimeout(() => {
          const target = document.querySelector(state.currentDay === 0 ? ".tt-studio" : ".concept-card");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
      } else if (step === 2) {
        state.activeTab = "formulas";
        ui.blitzMode = "cards";
        saveState(); render(); window.scrollTo({ top: 0 });
      } else if (step === 3) {
        state.activeTab = "games";
        ensureActiveGame();
        saveState(); render(); window.scrollTo({ top: 0 });
      }
    } else if (act === "toggle-sound") {
      state.soundOn = !state.soundOn; saveState(); render();
    } else if (act === "cycle-bg") {
      const idx = BG_THEMES.findIndex(b => b.id === state.bgTheme);
      state.bgTheme = BG_THEMES[(idx + 1) % BG_THEMES.length].id; applyTheme(); saveState(); render();
    } else if (act === "toggle-theme") {
      state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); saveState(); render();
    } else if (act === "dismiss-levelup") {
      ui.levelUpInfo = null; render();
    } else if (act === "dismiss-badge-bonus") {
      ui.badgeBonusBanner = null; render();
    } else if (act === "open-formula") {
      openFormulaOverlay();
    } else if (act === "close-formula") {
      closeFormulaOverlay();
    } else if (act === "clear-formula-search") {
      ui.formulaQuery = ""; openFormulaOverlay();
    } else if (act === "set-formula-cat") {
      ui.formulaCat = btn.dataset.cat; openFormulaOverlay();
    } else if (act === "view-cert") {
      openCertOverlay(btn.dataset.cid);
    } else if (act === "close-cert") {
      closeCertOverlay();
    } else if (act === "print-cert") {
      window.print();
    } else if (act === "wb-next") {
      clearWbTimer();
      const total = getWbTotalSteps(WHITEBOARD[state.currentDay]);
      if (ui.wbStep < total) { ui.wbStep++; playPraiseChime(); }
      render();
    } else if (act === "wb-all") {
      clearWbTimer();
      ui.wbStep = getWbTotalSteps(WHITEBOARD[state.currentDay]);
      playPraiseChime();
      render();
    } else if (act === "wb-reset") {
      clearWbTimer();
      ui.wbStep = 0;
      render();
    } else if (act === "wb-toggle-auto") {
      if (ui.wbAuto) { clearWbTimer(); render(); }
      else startWbAuto();
    } else if (act === "wb-toggle-speed") {
      ui.wbSpeedMs = (ui.wbSpeedMs || 5000) >= 4500 ? 3500 : 5000;
      if (ui.wbAuto) startWbAuto();
      else render();
    } else if (act === "wb-speak") {
      speakThaiSafe(btn.dataset.text);
    } else if (act === "go-day-learn") {
      clearWbTimer(); ui.wbStep = 999; ui.wbVoiceMsg = "";
      state.currentDay = Number(btn.dataset.day); state.activeTab = "coach"; state.coachMode = "learn"; ui.guideCheckPicked = null; saveState(); render(); window.scrollTo({ top: 0 });
    } else if (act === "go-coach-practice") {
      clearWbTimer();
      state.coachMode = "lesson"; initActiveCoach(); saveState(); render(); window.scrollTo({ top: 0 });
    } else if (act === "pick-guide-check") {
      const idx = Number(btn.dataset.o);
      ui.guideCheckPicked = idx;
      const g = GUIDES[state.currentDay];
      if (g && idx === g.quickCheck.answerIdx) {
        playPraiseChime();
        if (!ui.guideReadDays[state.currentDay]) {
          ui.guideReadDays[state.currentDay] = true;
          awardXP(10, 5);
        }
        markDailyQuest("coach");
        saveState();
      } else if (g && g.quickCheck) {
        addMistakeItem({
          dayRef: state.currentDay,
          prompt: g.quickCheck.q,
          options: g.quickCheck.options,
          answerIdx: g.quickCheck.answerIdx,
          answer: g.quickCheck.options[g.quickCheck.answerIdx],
          explain: g.quickCheck.explain
        });
      }
      render();
    } else if (act === "scroll-days") {
      const strip = document.getElementById("day-strip-box");
      if (strip) {
        const dir = Number(btn.dataset.dir) || 1;
        strip.scrollBy({ left: dir * 320, behavior: "smooth" });
      }
    } else if (act === "toggle-all-days") {
      ui.showAllDays = !ui.showAllDays;
      render();
    } else if (act === "tt-set-tab") {
      ui.ttTab = btn.dataset.ttab;
      render();
    } else if (act === "tt-set-mother") {
      ui.ttMother = btn.dataset.m === "tricky" ? "tricky" : Number(btn.dataset.m);
      if (ui.ttMother === "tricky" && ui.ttDrillScope === "mother") ui.ttDrillScope = "tricky";
      render();
    } else if (act === "tt-set-scope") {
      ui.ttDrillScope = btn.dataset.scope;
      render();
    } else if (act === "tt-speak-mother") {
      speakThaiSafe(btn.dataset.text);
    } else if (act === "tt-start-drill") {
      const rounds = buildTtDrillQuestions(ui.ttDrillScope, ui.ttMother);
      ui.ttDrill = { rounds, idx: 0, score: 0, picked: null, finished: false, xpNote: "" };
      ui.ttTab = "drill";
      render();
    } else if (act === "tt-answer") {
      const dr = ui.ttDrill;
      if (!dr || dr.finished || dr.picked !== null) return;
      dr.picked = Number(btn.dataset.o);
      const q = dr.rounds[dr.idx];
      if (dr.picked === q.answerIdx) {
        dr.score++;
        playPraiseChime();
      } else {
        addMistakeItem({
          dayRef: 0,
          prompt: `${q.a} × ${q.b} = ?`,
          options: q.options.map(String),
          answerIdx: q.answerIdx,
          answer: String(q.ans),
          explain: q.tip
        });
      }
      render();
    } else if (act === "tt-next") {
      const dr = ui.ttDrill;
      if (!dr) return;
      dr.idx++;
      dr.picked = null;
      if (dr.idx >= dr.rounds.length) {
        dr.finished = true;
        awardXP(25, 15);
        dr.xpNote = `🌟 ฝึกสูตรคูณครบ 10 ข้อ! รับ +25 XP • +15 🪙`;
        markDailyQuest("coach");
        saveState();
        showPraiseOverlay(`สูตรคูณ ${dr.score}/10 ข้อ!`, dr.xpNote);
      }
      render();
    } else if (act === "step-day") {
      const delta = Number(btn.dataset.delta) || 0;
      const curIdx = Math.max(0, LESSONS.DAYS_DATA.findIndex(d => d.day === state.currentDay));
      const nextIdx = Math.max(0, Math.min(LESSONS.DAYS_DATA.length - 1, curIdx + delta));
      const next = LESSONS.DAYS_DATA[nextIdx].day;
      if (next !== state.currentDay) {
        clearWbTimer(); ui.wbStep = 999; ui.wbVoiceMsg = "";
        state.currentDay = next;
        ui.guideCheckPicked = null;
        ui.quizAnswers = {}; ui.quizSubmitted = false; ui.lastQuizXpNote = "";
        ui.match = null; ui.monster = null; ui.stepGame = null;
        if (state.coachMode === "lesson") initActiveCoach();
        saveState(); render();
      }
    } else if (act === "select-day") {
      clearWbTimer(); ui.wbStep = 999; ui.wbVoiceMsg = "";
      state.currentDay = Number(btn.dataset.day);
      ui.guideCheckPicked = null;
      ui.quizAnswers = {}; ui.quizSubmitted = false; ui.lastQuizXpNote = "";
      ui.match = null; ui.monster = null; ui.stepGame = null;
      if (state.coachMode === "lesson") initActiveCoach();
      saveState(); render();
    } else if (act === "set-coach-mode") {
      clearWbTimer();
      state.coachMode = btn.dataset.cmode;
      if (state.coachMode === "learn") { ui.guideCheckPicked = null; ui.wbStep = 999; }
      else initActiveCoach();
      saveState(); render();
    } else if (act === "random-warmup") {
      state.warmupIdx = (state.warmupIdx + 1) % LESSONS.DAILY_WARMUPS.length;
      state.coachMode = "warmup"; initActiveCoach(); render();
    } else if (act === "restart-coach") {
      initActiveCoach(); render();
    } else if (act === "set-buddy") {
      state.buddyId = btn.dataset.buddy; saveState(); render();
    } else if (act === "speak-thai") {
      speakThaiSafe(btn.dataset.text);
    } else if (act === "reveal-coach-hint") {
      ui.chatHintShown = true;
      ui.chatHelpStage = Math.max(ui.chatHelpStage || 0, 1);
      render();
    } else if (act === "coach-help-next") {
      const next = Math.min(3, (ui.chatHelpStage || 0) + 1);
      ui.chatHelpStage = next;
      if (next >= 1) ui.chatHintShown = true;
      if (next >= 3) {
        const turns = getActiveCoachTurns();
        const t = turns[ui.chatStep];
        if (t && (!Array.isArray(ui.chatChoices) || ui.chatChoices.length === 0)) {
          ui.chatChoices = buildCoachHelperChoices(t);
        }
        ui.chatChoicesShown = true;
      }
      render();
    } else if (act === "reveal-coach-choices") {
      const turns = getActiveCoachTurns();
      const t = turns[ui.chatStep];
      if (t) {
        if (!Array.isArray(ui.chatChoices) || ui.chatChoices.length === 0) {
          ui.chatChoices = buildCoachHelperChoices(t);
        }
        ui.chatHelpStage = 3;
        ui.chatChoicesShown = true;
      }
      render();
    } else if (act === "coach-chip") {
      const list = Array.isArray(ui.chatChoices) ? ui.chatChoices : [];
      const ch = list[Number(btn.dataset.cidx)];
      if (ch) handleCoachAnswer(ch.text, ch);
    } else if (act === "set-poster-mode") {
      ui.posterMode = btn.dataset.pmode; render();
    } else if (act === "flip-card") {
      const k = btn.dataset.ckey;
      ui.flippedCards[k] = !ui.flippedCards[k];
      if (ui.flippedCards[k]) {
        state.dailyQuest.flipsToday = (state.dailyQuest.flipsToday || 0) + 1;
        if (state.dailyQuest.flipsToday >= 2) markDailyQuest("formulaQuiz");
        saveState();
      }
      render();
    } else if (act === "set-blitz-mode") {
      ui.blitzMode = btn.dataset.bmode; if (ui.blitzMode !== "blitz") clearBlitzTimer(); render();
    } else if (act === "set-blitz-scope") {
      ui.blitzScope = btn.dataset.scope; render();
    } else if (act === "set-blitz-sec") {
      ui.blitzLimitSec = Number(btn.dataset.sec); render();
    } else if (act === "start-blitz") {
      startBlitzGame();
    } else if (act === "answer-blitz") {
      answerBlitz(Number(btn.dataset.o));
    } else if (act === "next-blitz") {
      nextBlitzRound();
    } else if (act === "set-quiz-mode") {
      ui.quizMode = btn.dataset.mode; ui.quizAnswers = {}; ui.quizSubmitted = false; ui.lastQuizXpNote = ""; ui.mistakePicked = null; ui.mistakeResolved = false; render();
    } else if (act === "open-mistakes") {
      state.activeTab = "quiz"; ui.quizMode = "mistakes"; ui.mistakeIdx = 0; ui.mistakePicked = null; ui.mistakeResolved = false; saveState(); render(); window.scrollTo({ top: 0 });
    } else if (act === "pick-mistake") {
      const list = Array.isArray(state.mistakeBook) ? state.mistakeBook : [];
      if (!list.length || ui.mistakePicked !== null) return;
      const pos = ((ui.mistakeIdx || 0) % list.length + list.length) % list.length;
      const item = list[pos];
      const oIdx = Number(btn.dataset.o);
      ui.mistakePicked = oIdx;
      if (oIdx === item.answerIdx) {
        playPraiseChime();
        awardXP(10, 5);
        markDailyQuest("formulaQuiz");
        ui.mistakeResolved = true;
        saveState();
      }
      render();
    } else if (act === "next-mistake") {
      const list = Array.isArray(state.mistakeBook) ? state.mistakeBook : [];
      if (list.length > 0) {
        const pos = ((ui.mistakeIdx || 0) % list.length + list.length) % list.length;
        if (ui.mistakeResolved) {
          list.splice(pos, 1);
          if (ui.mistakeIdx >= list.length) ui.mistakeIdx = 0;
          saveState();
        } else {
          ui.mistakeIdx = (pos + 1) % list.length;
        }
      }
      ui.mistakePicked = null;
      ui.mistakeResolved = false;
      render();
    } else if (act === "set-daily-style") {
      ui.dailyInputStyle = btn.dataset.style; ui.quizAnswers = {}; ui.quizSubmitted = false; render();
    } else if (act === "pick-quiz") {
      ui.quizAnswers[Number(btn.dataset.q)] = Number(btn.dataset.o); render();
    } else if (act === "submit-quiz") {
      const mode = ui.quizMode;
      const isT2 = mode === "tier2", isT3 = mode === "tier3";
      const bookNum = mode === "book1" ? 1 : mode === "book2" ? 2 : mode === "book3" ? 3 : 0;
      const bookSet = (bookNum && EXAMS.BOOK_EXAM_SETS) ? EXAMS.BOOK_EXAM_SETS[bookNum] : null;
      const qs = bookSet ? bookSet.questions : isT2 ? EXAMS.TIER2_QUIZ : isT3 ? EXAMS.TIER3_QUIZ : getDayData(state.currentDay).quiz;
      const passNeed = bookSet ? bookSet.passNeed : isT2 ? 6 : isT3 ? 8 : 4;
      const useFill = mode === "daily" && ui.dailyInputStyle === "fill";
      let sc = 0;
      qs.forEach((q, i) => {
        const wasAnswered = useFill ? String(ui.quizAnswers[i] || "").trim() !== "" : ui.quizAnswers[i] !== undefined;
        const ok = useFill ? checkMathAnswer(ui.quizAnswers[i] || "", q.accept || [q.answer]) : ui.quizAnswers[i] === q.answerIdx;
        if (ok) sc++;
        else if (!bookSet || wasAnswered) {
          addMistakeItem({
            dayRef: q.dayRef !== undefined ? q.dayRef : state.currentDay,
            prompt: q.q,
            options: q.options,
            answerIdx: q.answerIdx,
            answer: q.answer,
            explain: q.explainTh || q.shortcutTh
          });
        }
      });
      ui.quizSubmitted = true;
      if (bookSet) {
        if (!state.bookExamBest) state.bookExamBest = { 1: 0, 2: 0, 3: 0 };
        if (!state.bookExamPassed) state.bookExamPassed = { 1: false, 2: false, 3: false };
        state.bookExamBest[bookNum] = Math.max(state.bookExamBest[bookNum] || 0, sc);
        if (sc >= passNeed && !state.bookExamPassed[bookNum]) {
          state.bookExamPassed[bookNum] = true;
          awardXP(80, 45);
          ui.lastQuizXpNote = "+80 XP • +45 🪙";
        }
      } else if (isT2) {
        state.tier2Best = Math.max(state.tier2Best || 0, sc);
        if (sc >= passNeed && !state.tier2Passed) { state.tier2Passed = true; awardXP(80, 45); ui.lastQuizXpNote = "+80 XP • +45 🪙"; }
      } else if (isT3) {
        state.tier3Best = Math.max(state.tier3Best || 0, sc);
        if (sc >= passNeed && !state.tier3Passed) { state.tier3Passed = true; awardXP(140, 80); ui.lastQuizXpNote = "+140 XP • +80 🪙"; }
      } else {
        const dp = state.days[state.currentDay];
        dp.quizBest = Math.max(dp.quizBest || 0, sc);
        if (sc >= passNeed && !dp.quizPassed) { dp.quizPassed = true; awardXP(50, 30); ui.lastQuizXpNote = "รับดาว ⭐ +50 XP • +30 🪙"; }
      }
      markDailyQuest("formulaQuiz");
      saveState();
      if (sc >= passNeed) showPraiseOverlay(`สอบผ่าน ${sc}/${qs.length}!`, ui.lastQuizXpNote);
      render();
    } else if (act === "retry-quiz") {
      ui.quizAnswers = {}; ui.quizSubmitted = false; ui.lastQuizXpNote = ""; render();
    } else if (act === "start-mock") {
      startMockExam(btn.dataset.set, btn.dataset.timed === "1");
    } else if (act === "resume-mock") {
      resumeMockExam(btn.dataset.set);
    } else if (act === "set-mock-part") {
      if (ui.mock) { ui.mock.partFilter = Number(btn.dataset.part); saveMockDraft(); render(); }
    } else if (act === "toggle-mock-assist") {
      if (ui.mock) { ui.mock.assistMode = !ui.mock.assistMode; saveMockDraft(); render(); }
    } else if (act === "toggle-mock-pause") {
      if (ui.mock) { ui.mock.paused = !ui.mock.paused; if (ui.mock.paused) clearMockTimer(); else startMockTimer(); render(); }
    } else if (act === "toggle-mock-scratch") {
      if (ui.mock) { ui.mock.showScratch = !ui.mock.showScratch; render(); }
    } else if (act === "clear-scratch") {
      if (ui.mock) { ui.mock.scratchText = ""; const ta = document.getElementById("mock-scratch-area"); if (ta) ta.value = ""; saveMockDraft(); }
    } else if (act === "insert-mock-char") {
      const qid = btn.dataset.qid, ch = btn.dataset.ch;
      if (ui.mock) {
        ui.mock.answers[qid] = (ui.mock.answers[qid] || "") + ch;
        const inp = document.getElementById(`inp-${qid}`);
        if (inp) { inp.value = ui.mock.answers[qid]; inp.focus(); }
        saveMockDraft();
      }
    } else if (act === "pick-mock-choice") {
      if (ui.mock && !ui.mock.submitted) {
        ui.mock.choicePicks[btn.dataset.qid] = Number(btn.dataset.o);
        saveMockDraft();
        render();
      }
    } else if (act === "jump-mock-q") {
      if (ui.mock) {
        const p = Number(btn.dataset.part);
        const qid = btn.dataset.qid;
        if (ui.mock.partFilter !== 0 && ui.mock.partFilter !== p) { ui.mock.partFilter = p; render(); }
        setTimeout(() => {
          const el = document.getElementById(`card-${qid}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 40);
      }
    } else if (act === "submit-mock") {
      submitMockExam();
    } else if (act === "start-level-exam") {
      startLevelUpExam();
    } else if (act === "pick-lv-exam") {
      if (ui.levelExam) { ui.levelExam.answers[Number(btn.dataset.q)] = Number(btn.dataset.o); render(); }
    } else if (act === "submit-level-exam") {
      submitLevelUpExam();
    } else if (act === "set-game-type") {
      clearSpeedTimer();
      ui.gameType = btn.dataset.gtype; ensureActiveGame(); render();
    } else if (act === "set-game-scope") {
      ui.gameScope = btn.dataset.scope; ui.match = null; ui.monster = null; ui.stepGame = null; ensureActiveGame(); render();
    } else if (act === "reset-game") {
      if (ui.gameType === "match") initMatchGame();
      if (ui.gameType === "monster") initMonsterGame();
      if (ui.gameType === "step") initStepGame();
      render();
    } else if (act === "mt-left") {
      ui.match.selectedLeft = Number(btn.dataset.idx); checkMatchPair(); render();
    } else if (act === "mt-right") {
      ui.match.selectedRight = Number(btn.dataset.idx); checkMatchPair(); render();
    } else if (act === "mn-line") {
      const mn = ui.monster, it = mn.rounds[mn.idx], idx = Number(btn.dataset.idx);
      mn.selectedLine = idx;
      if (idx === it.wrongIndex) { mn.feedback = null; playPraiseChime(); }
      else { mn.hp = Math.max(0, mn.hp - 1); mn.feedback = { ok: false, msg: "บรรทัดนี้ถูกแล้ว ลองตรวจบรรทัดอื่นนะ! (-1 HP)" }; if (mn.hp <= 0) mn.failed = true; }
      render();
    } else if (act === "mn-fix") {
      const mn = ui.monster, it = mn.rounds[mn.idx];
      if (btn.dataset.opt === it.fixAnswer) {
        mn.idx++; mn.selectedLine = null;
        mn.feedback = { ok: true, msg: `💥 ปราบสำเร็จ! ${it.explainTh}` };
        playPraiseChime();
        if (mn.idx >= mn.rounds.length) {
          mn.finished = true; mn.xpNote = claimGameXp("monster", 35);
          showPraiseOverlay("ปราบมอนสเตอร์ครบ!", mn.xpNote);
        }
      } else {
        mn.hp = Math.max(0, mn.hp - 1); mn.feedback = { ok: false, msg: "ยังไม่ใช่วิธีแก้ที่ถูกนะ ลองใหม่! (-1 HP)" };
        if (mn.hp <= 0) mn.failed = true;
      }
      render();
    } else if (act === "step-pick") {
      const sg = ui.stepGame, cur = sg.rounds[sg.idx], item = sg.pool[Number(btn.dataset.idx)];
      sg.picked.push(item);
      if (sg.picked.length === cur.steps.length) {
        const allOk = sg.picked.every((x, i) => x.idx === i);
        if (allOk) {
          sg.score++; playPraiseChime();
          sg.idx++;
          if (sg.idx >= sg.rounds.length) {
            sg.finished = true; sg.xpNote = claimGameXp("step", 35);
            showPraiseOverlay("ต่อจิ๊กซอว์ครบแล้ว!", sg.xpNote);
          } else {
            sg.pool = shuffleArray(sg.rounds[sg.idx].steps.map((t, i) => ({ idx: i, text: t })));
            sg.picked = [];
            sg.feedback = { ok: true, msg: "✅ เรียงถูกเป๊ะ! ไปด่านถัดไปเลย!" };
          }
        } else {
          sg.feedback = { ok: false, msg: "ลำดับยังสลับกันนิดหน่อย กด 'เรียงใหม่' แล้วลองอีกครั้งนะ!" };
        }
      } else sg.feedback = null;
      render();
    } else if (act === "step-clear") {
      ui.stepGame.picked = []; ui.stepGame.feedback = null; render();
    } else if (act === "start-speed") {
      startSpeedGame(btn.dataset.smode || "calm");
    } else if (act === "speed-pick") {
      const sp = ui.speedGame;
      if (!sp || !sp.running) return;
      const q = sp.questions[sp.idx % sp.questions.length];
      if (Number(btn.dataset.o) === q.answerIdx) {
        sp.score++; sp.combo++; sp.lastTip = `✅ เยี่ยม! ${q.shortcutTip}`; playPraiseChime();
      } else {
        sp.combo = 0; sp.lastTip = `💛 เกือบแล้ว! เฉลย: ${q.options[q.answerIdx]} (${q.shortcutTip})`;
        addMistakeItem({
          dayRef: q.dayRef,
          prompt: q.prompt,
          options: q.options,
          answerIdx: q.answerIdx,
          answer: q.options[q.answerIdx],
          explain: q.shortcutTip
        });
      }
      sp.idx++;
      if (sp.mode === "calm" && sp.idx >= sp.limit) {
        sp.running = false;
        sp.finished = true;
        state.gameStats.speedBest = Math.max(state.gameStats.speedBest || 0, sp.score);
        sp.xpNote = claimGameXp("speed", 15 + sp.score * 4);
      }
      render();
    } else if (act === "set-subtab") {
      ui.badgesSubTab = btn.dataset.sub; ui.shopMsg = ""; render();
    } else if (act === "start-duel") {
      startDuel(btn.dataset.rid);
    } else if (act === "duel-pick") {
      const d = ui.duel, q = d.questions[d.idx];
      if (Number(btn.dataset.o) === q.answerIdx) { d.myScore++; playPraiseChime(); }
      const rivalChance = d.rival.difficulty === "hard" ? 0.8 : d.rival.difficulty === "medium" ? 0.6 : 0.4;
      if (Math.random() < rivalChance) d.rivalScore++;
      d.idx++;
      if (d.idx >= d.questions.length) {
        d.finished = true;
        if (d.myScore >= d.rivalScore) {
          state.duelWins = (state.duelWins || 0) + 1;
          awardXP(30, 20);
          d.resultNote = "ชนะดวล! รับ +30 XP • +20 🪙";
          showPraiseOverlay("ชนะดวลแล้ว!", d.resultNote);
        } else d.resultNote = "ฝึกคิดเลขไวอีกนิด เดี๋ยวกลับมาชนะแน่!";
        saveState();
      }
      render();
    } else if (act === "close-duel") {
      ui.duel = null; render();
    } else if (act === "add-rival") {
      const name = String(ui.newRivalName || "").replace(/[|\r\n]/g, " ").trim();
      if (name) {
        state.rivals.push({ id: "rv_" + Date.now(), name, avatar: "🐼", type: "auto", difficulty: "medium", xp: state.xp + 20, streak: 1, lastAutoDate: getLocalDateKey() });
        ui.newRivalName = "";
        ui.addRivalMsg = `✅ เพิ่ม "${name}" เข้าตารางแล้ว!`;
        saveState(); render();
      } else {
        ui.addRivalMsg = "⚠️ กรุณาใส่ชื่อเพื่อน/คู่แข่งก่อนนะคะ";
        render();
      }
    } else if (act === "delete-rival") {
      const rid = btn.dataset.rid;
      state.rivals = (state.rivals || []).filter(r => r.id !== rid);
      if (ui.duel && ui.duel.rival && ui.duel.rival.id === rid) ui.duel = null;
      saveState(); render();
    } else if (act === "online-connect") {
      const db = cleanDbUrl(ui.onlineDbDraft);
      const rm = cleanRoomCode(ui.onlineRoomDraft);
      if (!db) {
        ui.onlineStatusMsg = "⚠️ กรุณาวางลิงก์ Firebase ที่ขึ้นต้นด้วย https:// และลงท้ายด้วย .firebasedatabase.app หรือ .firebaseio.com";
        render();
      } else if (!rm) {
        ui.onlineStatusMsg = "⚠️ กรุณาตั้งรหัสห้องด้วยตัวอักษรภาษาอังกฤษหรือตัวเลข (เช่น M1FUN)";
        render();
      } else {
        if (!state.online) state.online = { enabled: false, dbUrl: "", roomCode: "", members: [], lastSyncAt: 0 };
        state.online.enabled = true;
        state.online.dbUrl = db;
        state.online.roomCode = rm;
        ui.onlineDbDraft = db;
        ui.onlineRoomDraft = rm;
        ui.inviteLinkVisible = false;
        saveState();
        syncOnlineRoom(true);
      }
    } else if (act === "online-sync-now") {
      syncOnlineRoom(true);
    } else if (act === "online-disconnect") {
      if (onlineSyncTimerId !== null) { clearTimeout(onlineSyncTimerId); onlineSyncTimerId = null; }
      if (!state.online) state.online = { enabled: false, dbUrl: "", roomCode: "", members: [], lastSyncAt: 0 };
      state.online.enabled = false;
      state.online.members = [];
      ui.inviteLinkVisible = false;
      ui.onlineStatusMsg = "🔌 ออกจากห้องออนไลน์แล้ว (คะแนนของหนูยังอยู่ครบค่ะ)";
      saveState(); render();
    } else if (act === "online-copy-invite") {
      ui.inviteLinkVisible = true;
      render();
      const url = buildInviteUrl();
      const shareText = url || `Firebase URL: ${state.online.dbUrl} | รหัสห้อง: ${state.online.roomCode}`;
      copyTextWithFallback(shareText, () => {
        ui.inviteCopyMsg = url
          ? "✅ คัดลอกลิงก์ชวนเพื่อนแล้ว! ส่งเข้า LINE ให้เพื่อนแตะเข้าห้องได้เลยค่ะ"
          : "✅ คัดลอกข้อมูลห้องแล้ว (เมื่อเปิดผ่านลิงก์เว็บ GitHub Pages ปุ่มนี้จะสร้างลิงก์กดเข้าห้องอัตโนมัติให้เลยค่ะ)";
        render();
      });
    } else if (act === "toggle-fb-guide") {
      ui.showFirebaseGuide = !ui.showFirebaseGuide; render();
    } else if (act === "copy-my-code") {
      ui.shareCodeVisible = true;
      render();
      const code = buildChallengeCode();
      copyTextWithFallback(code, () => {
        ui.shareCopyMsg = "✅ คัดลอกรหัสแล้ว! ส่งต่อให้เพื่อนทาง LINE ได้เลยค่ะ";
        render();
      });
    } else if (act === "import-rival-code") {
      const raw = String(ui.importCodeInput || "").trim();
      const parts = raw.split("|");
      const prefix = (parts[0] || "").trim().toUpperCase();
      if (parts.length < 4 || prefix !== "MQ1") {
        ui.importCodeMsg = "⚠️ รูปแบบรหัสไม่ถูกต้อง ลองเช็กให้ขึ้นต้นด้วย MQ1|... นะคะ";
        render();
      } else {
        const name = (parts[1] || "").trim();
        const avatar = (parts[2] || "🐰").trim() || "🐰";
        const xp = Math.max(0, parseInt(parts[3], 10) || 0);
        const streak = Math.max(0, parseInt(parts[4] || "1", 10) || 0);
        if (!name) {
          ui.importCodeMsg = "⚠️ ไม่พบชื่อเพื่อนในรหัสนี้ค่ะ";
          render();
        } else {
          if (!Array.isArray(state.rivals)) state.rivals = [];
          const existing = state.rivals.find(r => String(r.name || "").toLowerCase() === name.toLowerCase());
          if (existing) {
            existing.avatar = avatar;
            existing.xp = xp;
            existing.streak = streak;
            existing.type = "real";
            ui.importCodeMsg = `✅ อัปเดตคะแนนล่าสุดของ "${name}" (${xp} XP) แล้ว!`;
          } else {
            state.rivals.push({ id: "rv_" + Date.now(), name, avatar, type: "real", difficulty: "medium", xp, streak, lastAutoDate: getLocalDateKey() });
            ui.importCodeMsg = `✅ เพิ่มเพื่อน "${name}" (${xp} XP) เข้าตารางอันดับแล้ว!`;
          }
          ui.importCodeInput = "";
          saveState(); render();
        }
      }
    } else if (act === "set-shop-cat") {
      ui.shopAvatarCat = btn.dataset.cat; render();
    } else if (act === "buy-buddy") {
      const b = LESSONS.BUDDIES.find(x => x.id === btn.dataset.bid);
      if (b && state.coins >= b.shopCost) {
        state.coins -= b.shopCost; state.unlockedBuddies.push(b.id); state.buddyId = b.id;
        ui.shopMsg = `🎉 ปลดล็อกโค้ช ${b.name} แล้ว!`; saveState(); render();
      } else { ui.shopMsg = "เหรียญยังไม่พอนะ ทำข้อสอบหรือเกมเก็บเหรียญเพิ่มได้เลย!"; render(); }
    } else if (act === "buy-avatar-item") {
      const it = ART.AVATAR_SHOP_ITEMS.find(x => x.id === btn.dataset.aid);
      if (it && state.coins >= it.cost) {
        state.coins -= it.cost; state.ownedAvatarItems.push(it.id); state.avatarConfig[it.cat] = it.id;
        ui.shopMsg = `🛍️ ซื้อ "${it.name}" และสวมใส่ให้แล้ว!`; saveState(); render();
      } else { ui.shopMsg = "เหรียญยังไม่พอนะ ลองไปพิชิตด่านเพิ่มได้เลย!"; render(); }
    } else if (act === "equip-avatar-item") {
      const it = ART.AVATAR_SHOP_ITEMS.find(x => x.id === btn.dataset.aid);
      if (it) {
        state.avatarConfig[it.cat] = state.avatarConfig[it.cat] === it.id ? (it.cat === "outfit" ? "out_basic" : it.cat === "bg" ? "bg_cream" : "") : it.id;
        saveState(); render();
      }
    } else if (act === "toggle-reward-editor") {
      ui.showRewardEditor = !ui.showRewardEditor; render();
    } else if (act === "add-reward") {
      const title = String(ui.newRewardTitle || "").trim();
      const cost = Math.max(10, Number(ui.newRewardCost) || 100);
      if (title) {
        state.rewards.push({ id: "rw_" + Date.now(), icon: "🎁", title, cost });
        ui.newRewardTitle = ""; ui.showRewardEditor = false; saveState(); render();
      }
    } else if (act === "redeem-reward") {
      const rw = state.rewards.find(x => x.id === btn.dataset.rwid);
      if (rw && state.coins >= rw.cost) {
        state.coins -= rw.cost;
        state.redeemedCoupons.unshift({ ...rw, date: getLocalDateKey() });
        ui.shopMsg = `🎉 แลกคูปอง "${rw.title}" สำเร็จ! เอาไปยื่นคุณพ่อคุณแม่ได้เลย!`;
        showPraiseOverlay("แลกรางวัลสำเร็จ!", rw.title); saveState(); render();
      } else { ui.shopMsg = "เหรียญยังไม่พอนะ สู้ๆ!"; render(); }
    } else if (act === "toggle-reminder-box") {
      ui.showReminderBox = !ui.showReminderBox; render();
    } else if (act === "copy-weekly-summary") {
      const txt = computeWeeklyParentSummary().shareText;
      const doneMsg = "✅ คัดลอกสรุปรายสัปดาห์เรียบร้อย! นำไปวางในไลน์หรือโน้ตได้เลยครับ";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => { ui.weeklyCopyMsg = doneMsg; render(); }).catch(() => {
          try {
            const ta = document.createElement("textarea");
            ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
          } catch (e) { /* ignore */ }
          ui.weeklyCopyMsg = doneMsg; render();
        });
      } else {
        try {
          const ta = document.createElement("textarea");
          ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
        } catch (e) { /* ignore */ }
        ui.weeklyCopyMsg = doneMsg; render();
      }
    } else if (act === "download-ics") {
      downloadICS(state.reminderTime);
    } else if (act === "set-chibi-skin") {
      state.avatarConfig.skin = btn.dataset.skin; saveState(); render();
    } else if (act === "set-chibi-base") {
      state.avatarConfig.base = btn.dataset.base; saveState(); render();
    } else if (act === "save-player-name") {
      const clean = String(ui.playerNameDraft || "").trim();
      if (clean) { state.playerName = clean; ui.profileMsg = "✅ บันทึกชื่อแล้ว!"; saveState(); render(); }
    } else if (act === "export-backup") {
      ui.backupCodeVisible = true;
      const code = encodeBackup(state);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => { ui.backupCopyMsg = "✅ คัดลอกรหัสสำรองแล้ว!"; render(); }).catch(() => { ui.backupCopyMsg = "คัดลอกข้อความในกรอบด้านบนได้เลย"; render(); });
      } else { ui.backupCopyMsg = "คัดลอกข้อความในกรอบด้านบนได้เลย"; render(); }
    } else if (act === "import-backup") {
      try {
        const parsed = decodeBackup(ui.restoreCodeInput);
        state = { ...defaultState(), ...parsed };
        ensureDaily(state);
        ui.restoreMsg = "✅ กู้คืนข้อมูลสำเร็จ!";
        ui.playerNameDraft = state.playerName;
        saveState(); applyTheme(); render();
      } catch (err) {
        ui.restoreMsg = "❌ รหัสสำรองไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง"; render();
      }
    } else if (act === "ask-reset") {
      ui.confirmReset = true; render();
    } else if (act === "cancel-reset") {
      ui.confirmReset = false; render();
    } else if (act === "confirm-reset") {
      clearBlitzTimer(); clearMockTimer(); clearSpeedTimer();
      state = defaultState(); ui.mock = null; ui.levelExam = null; ui.confirmReset = false; ui.playerNameDraft = state.playerName;
      initActiveCoach(); saveState(); applyTheme(); render();
    }
  });

  function checkMatchPair() {
    const mt = ui.match;
    if (mt.selectedLeft === null || mt.selectedRight === null) return;
    const L = mt.left[mt.selectedLeft], R = mt.right[mt.selectedRight];
    if (L.id === R.id) {
      L.matched = true; R.matched = true; playPraiseChime();
      if (mt.left.every(x => x.matched)) {
        mt.finished = true; mt.xpNote = claimGameXp("match", 30);
        showPraiseOverlay("จับคู่ครบทุกสูตร!", mt.xpNote);
      }
    } else {
      mt.mistakes++;
    }
    mt.selectedLeft = null; mt.selectedRight = null;
  }

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.id === "coach-free-input") ui.chatInput = el.value;
    else if (el.id === "player-name-input") ui.playerNameDraft = el.value;
    else if (el.id === "restore-code-input") ui.restoreCodeInput = el.value;
    else if (el.id === "new-rival-name") ui.newRivalName = el.value;
    else if (el.id === "online-db-input") ui.onlineDbDraft = el.value;
    else if (el.id === "online-room-input") ui.onlineRoomDraft = el.value;
    else if (el.id === "rival-code-input") ui.importCodeInput = el.value;
    else if (el.id === "new-reward-title") ui.newRewardTitle = el.value;
    else if (el.id === "new-reward-cost") ui.newRewardCost = el.value;
    else if (el.id === "reminder-time") { state.reminderTime = el.value; saveState(); }
    else if (el.id === "mock-scratch-area" && ui.mock) { ui.mock.scratchText = el.value; saveMockDraft(); }
    else if (el.id === "formula-search-input") {
      ui.formulaQuery = el.value;
      const box = document.getElementById("formula-results-box");
      if (box) box.innerHTML = renderFormulaResultsHtml();
    } else if (el.dataset.mockQid && ui.mock) {
      // Update answer IN PLACE without full re-render so mobile/desktop keyboard stays open!
      const qid = el.dataset.mockQid;
      ui.mock.answers[qid] = el.value;
      const hasVal = String(el.value || "").trim() !== "";
      const navBtn = document.getElementById(`nav-${qid}`);
      if (navBtn) navBtn.classList.toggle("answered", hasVal);
      const count = ui.mock.questions.filter(q => String(ui.mock.answers[q.id] || "").trim() !== "").length;
      const pill = document.getElementById("mock-answered-pill");
      if (pill) pill.textContent = `ตอบแล้ว ${count}/40`;
      saveMockDraft();
    } else if (el.dataset.dailyQidx !== undefined) {
      ui.quizAnswers[Number(el.dataset.dailyQidx)] = el.value;
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-action]");
    if (!form) return;
    if (form.dataset.action === "submit-coach-form") {
      e.preventDefault();
      handleCoachAnswer(ui.chatInput, null);
    }
  });

  document.addEventListener("wheel", (e) => {
    const strip = e.target && e.target.closest ? e.target.closest("#day-strip-box") : null;
    if (!strip || ui.showAllDays) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      strip.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  /* ===== Init ===== */
  render();
  if (autoConnectInvite || (state.online && state.online.enabled)) {
    syncOnlineRoom(autoConnectInvite);
  }
  setInterval(() => {
    if (state.online && state.online.enabled && document.visibilityState === "visible") {
      syncOnlineRoom(false);
    }
  }, 30000);
})();
