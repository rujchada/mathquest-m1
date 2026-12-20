/* MathQuest M.1 — SVG Art Module (Chibi Avatars + Poster Helpers + Math Geometry Diagrams) */
(function (global) {
  "use strict";

  const CHIBI_SKINS = [
    { id: "fair", label: "ขาวชมพู", fill: "#ffe9df", blush: "#ff9bb5", shade: "#f4cbb9" },
    { id: "peach", label: "พีชใส", fill: "#ffd8be", blush: "#ff8da8", shade: "#eab89a" },
    { id: "warm", label: "น้ำผึ้ง", fill: "#efc198", blush: "#f08080", shade: "#d49f74" },
    { id: "tan", label: "แทนสวย", fill: "#d99b6c", blush: "#e06c75", shade: "#b87a4e" }
  ];

  const CHIBI_BASES = [
    { id: "pink_wavy", name: "น้องพิ้งกี้", hair: "#ff9ec4", hairDark: "#d85f94", hairHi: "#ffd6e8", eye: "#5c2d1f", style: "wavy_long" },
    { id: "choco_bob", name: "น้องมิ้นต์", hair: "#6b4226", hairDark: "#452613", hairHi: "#a67552", eye: "#4a2e1b", style: "bob" },
    { id: "sunny_twins", name: "น้องซันนี่", hair: "#f6bd41", hairDark: "#c98916", hairHi: "#ffe69e", eye: "#6b4410", style: "twins" },
    { id: "lavender_long", name: "น้องลาเวนเดอร์", hair: "#b799ff", hairDark: "#7b59cc", hairHi: "#e5dbff", eye: "#4a2e7a", style: "wavy_long" },
    { id: "sky_boy", name: "น้องสกาย", hair: "#2b4c7e", hairDark: "#1a2f52", hairHi: "#6b93d6", eye: "#1e3a5f", style: "short_messy" },
    { id: "cocoa_boy", name: "น้องลัคกี้", hair: "#8d5524", hairDark: "#5b3211", hairHi: "#c68642", eye: "#3b2314", style: "short_spiky" }
  ];

  const AVATAR_SHOP_CATS = [
    { id: "outfit", label: "👗 ชุดสวยหรู" },
    { id: "head", label: "👑 หมวก & ผม" },
    { id: "face", label: "💎 แว่น & เครื่องประดับ" },
    { id: "wing", label: "🪽 ปีก & ออร่า" },
    { id: "bg", label: "🎀 ฉากหลังหรู" }
  ];

  const AVATAR_SHOP_ITEMS = [
    { id: "out_polka", cat: "outfit", icon: "👚", name: "ครอปขาวกระโปรงจุดชมพู", cost: 120, rarity: "ทั่วไป" },
    { id: "out_overalls", cat: "outfit", icon: "🧥", name: "ชุดเอี๊ยมฟาร์มสุดคิวท์", cost: 180, rarity: "ทั่วไป" },
    { id: "out_sailor", cat: "outfit", icon: "🎀", name: "ชุดนักเรียนญี่ปุ่นโบว์แดง", cost: 260, rarity: "สวยหรู" },
    { id: "out_street", cat: "outfit", icon: "🧢", name: "สตรีทฮู้ดดี้แฟชั่นเท่ๆ", cost: 320, rarity: "สวยหรู" },
    { id: "out_princess", cat: "outfit", icon: "👗", name: "ชุดราตรีเจ้าหญิงชมพูทอง", cost: 550, rarity: "แรร์พรีเมียม" },
    { id: "out_royal_prince", cat: "outfit", icon: "🤵", name: "สูทเจ้าชายกำมะหยี่ทอง", cost: 600, rarity: "แรร์พรีเมียม" },
    { id: "out_galaxy_gown", cat: "outfit", icon: "🌌", name: "ชุดกาแล็กซีคริสตัลแรร์", cost: 950, rarity: "ลิมิเต็ดหรูสุด" },
    { id: "hd_clips", cat: "head", icon: "📎", name: "กิ๊บติดผมพาสเทลหลากสี", cost: 90, rarity: "ทั่วไป" },
    { id: "hd_ribbon", cat: "head", icon: "🎀", name: "โบว์ยักษ์สีชมพูหวาน", cost: 140, rarity: "ทั่วไป" },
    { id: "hd_straw", cat: "head", icon: "👒", name: "หมวกฟางริบบิ้นเหลือง", cost: 180, rarity: "ทั่วไป" },
    { id: "hd_bunny", cat: "head", icon: "🐰", name: "ที่คาดผมหูกระต่ายขนฟู", cost: 250, rarity: "สวยหรู" },
    { id: "hd_beret", cat: "head", icon: "🎨", name: "หมวกเบเร่ต์แฟชั่นปารีส", cost: 320, rarity: "สวยหรู" },
    { id: "hd_tiara", cat: "head", icon: "👑", name: "มงกุฎเพชรเจ้าหญิง", cost: 520, rarity: "แรร์พรีเมียม" },
    { id: "hd_halo_crown", cat: "head", icon: "✨", name: "มงกุฎทองอัญมณีจักรพรรดิ", cost: 880, rarity: "ลิมิเต็ดหรูสุด" },
    { id: "fc_pearl", cat: "face", icon: "📿", name: "สร้อยไข่มุกขาวหรู", cost: 110, rarity: "ทั่วไป" },
    { id: "fc_glasses", cat: "face", icon: "👓", name: "แว่นกรอบดำสุดน่ารัก", cost: 160, rarity: "ทั่วไป" },
    { id: "fc_heart_shades", cat: "face", icon: "💖", name: "แว่นหัวใจสีชมพูวิ้งค์", cost: 240, rarity: "สวยหรู" },
    { id: "fc_star_ear", cat: "face", icon: "⭐", name: "ต่างหูดาวทอง & สร้อยเพชร", cost: 380, rarity: "แรร์พรีเมียม" },
    { id: "fc_royal_gem", cat: "face", icon: "💎", name: "จี้ทับทิม & แว่นขอบทอง", cost: 620, rarity: "แรร์พรีเมียม" },
    { id: "wg_sparkles", cat: "wing", icon: "✨", name: "ออร่าประกายดาวพาสเทล", cost: 220, rarity: "สวยหรู" },
    { id: "wg_fairy", cat: "wing", icon: "🧚", name: "ปีกนางฟ้าเรนโบว์โปร่งแสง", cost: 450, rarity: "สวยหรู" },
    { id: "wg_angel", cat: "wing", icon: "🪽", name: "ปีกนางฟ้าขาวขลิบทอง", cost: 680, rarity: "แรร์พรีเมียม" },
    { id: "wg_butterfly_gem", cat: "wing", icon: "🦋", name: "ปีกผีเสื้อคริสตัลม่วงทอง", cost: 850, rarity: "ลิมิเต็ดหรูสุด" },
    { id: "wg_phoenix", cat: "wing", icon: "🔥", name: "ปีกฟีนิกซ์ทองคำ & เพชร", cost: 1200, rarity: "ลิมิเต็ดหรูสุด" },
    { id: "bg_pink_room", cat: "bg", icon: "🏠", name: "ห้องนอนสีชมพูพาสเทล", cost: 200, rarity: "สวยหรู" },
    { id: "bg_sakura", cat: "bg", icon: "🌸", name: "สวนซากุระโปรยปราย", cost: 350, rarity: "สวยหรู" },
    { id: "bg_castle", cat: "bg", icon: "🏰", name: "ปราสาทเทพนิยายสีทอง", cost: 650, rarity: "แรร์พรีเมียม" },
    { id: "bg_starlight", cat: "bg", icon: "🌠", name: "ท้องฟ้าออโรร่าคริสตัล", cost: 1000, rarity: "ลิมิเต็ดหรูสุด" }
  ];

  function getRarityClass(rarity) {
    if (rarity === "ลิมิเต็ดหรูสุด") return "rarity-limited";
    if (rarity === "แรร์พรีเมียม") return "rarity-rare";
    if (rarity === "สวยหรู") return "rarity-lux";
    return "rarity-common";
  }

  function defaultAvatarConfig() {
    return { base: "sky_boy", skin: "fair", outfit: "out_basic", head: "", face: "", wing: "", bg: "bg_cream" };
  }

  function normalizeAvatarConfig(cfg) {
    const d = defaultAvatarConfig();
    if (!cfg || typeof cfg !== "object") return d;
    const baseOk = CHIBI_BASES.some(b => b.id === cfg.base);
    const skinOk = CHIBI_SKINS.some(s => s.id === cfg.skin);
    return {
      base: baseOk ? cfg.base : d.base,
      skin: skinOk ? cfg.skin : d.skin,
      outfit: typeof cfg.outfit === "string" && cfg.outfit ? cfg.outfit : d.outfit,
      head: typeof cfg.head === "string" ? cfg.head : "",
      face: typeof cfg.face === "string" ? cfg.face : "",
      wing: typeof cfg.wing === "string" ? cfg.wing : "",
      bg: typeof cfg.bg === "string" && cfg.bg ? cfg.bg : d.bg
    };
  }

  function renderChibiBgLayer(bgId) {
    if (bgId === "bg_pink_room") {
      return `<rect width="120" height="136" fill="#ffe1ee"/><rect y="94" width="120" height="42" fill="#f9c2d8"/><rect x="8" y="14" width="38" height="46" rx="6" fill="#fff4f9" stroke="#f4a6c6" stroke-width="2"/><rect x="14" y="20" width="26" height="22" rx="4" fill="#c7eaff"/><circle cx="96" cy="24" r="10" fill="#ffd1e6" opacity="0.7"/><path d="M12 8h96" stroke="#f472b6" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="24" cy="10" r="3" fill="#fef08a"/><circle cx="60" cy="10" r="3" fill="#fbcfe8"/><circle cx="96" cy="10" r="3" fill="#fef08a"/>`;
    }
    if (bgId === "bg_sakura") {
      return `<rect width="120" height="136" fill="#dff3ff"/><rect y="96" width="120" height="40" fill="#ffe3ef"/><circle cx="14" cy="16" r="24" fill="#ffb7d5" opacity="0.88"/><circle cx="108" cy="20" r="22" fill="#ffc4df" opacity="0.88"/><ellipse cx="26" cy="54" rx="4" ry="2.2" transform="rotate(28 26 54)" fill="#ff8ec0"/><ellipse cx="96" cy="62" rx="4" ry="2.2" transform="rotate(-24 96 62)" fill="#ffa5cc"/><ellipse cx="18" cy="88" rx="3.5" ry="2" transform="rotate(-18 18 88)" fill="#ff8ec0"/><ellipse cx="102" cy="90" rx="3.5" ry="2" transform="rotate(30 102 90)" fill="#ff7eb6"/>`;
    }
    if (bgId === "bg_castle") {
      return `<rect width="120" height="136" fill="#fdecc8"/><rect y="92" width="120" height="44" fill="#fbcfe8" opacity="0.65"/><path d="M16 98V58l10-16 10 16v40z" fill="#fff5fa" stroke="#eab308" stroke-width="1.5"/><path d="M84 98V58l10-16 10 16v40z" fill="#fff5fa" stroke="#eab308" stroke-width="1.5"/><path d="M36 98V48l24-26 24 26v50z" fill="#fff9fc" stroke="#f59e0b" stroke-width="1.8"/><circle cx="60" cy="18" r="4" fill="#facc15"/><path d="M22 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fbbf24"/><path d="M98 16l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#f59e0b"/>`;
    }
    if (bgId === "bg_starlight") {
      return `<rect width="120" height="136" fill="#1e1b4b"/><ellipse cx="60" cy="36" rx="68" ry="28" fill="#6d28d9" opacity="0.38"/><ellipse cx="32" cy="64" rx="48" ry="22" fill="#0ea5e9" opacity="0.28"/><ellipse cx="90" cy="88" rx="46" ry="22" fill="#ec4899" opacity="0.28"/><circle cx="18" cy="22" r="2" fill="#fef08a"/><circle cx="102" cy="18" r="2.2" fill="#fff"/><circle cx="24" cy="76" r="1.8" fill="#fff"/><circle cx="104" cy="64" r="1.8" fill="#fde047"/><path d="M94 26l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fde047"/><path d="M18 42l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#7dd3fc"/>`;
    }
    return `<rect width="120" height="136" fill="#f0fdfa"/><circle cx="20" cy="24" r="18" fill="#ccfbf1" opacity="0.85"/><circle cx="102" cy="108" r="26" fill="#e0e7ff" opacity="0.72"/>`;
  }

  function renderChibiWingLayer(wingId) {
    if (wingId === "wg_sparkles") {
      return `<g fill="#facc15" stroke="#ca8a04" stroke-width="0.6"><path d="M14 48l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/><path d="M104 42l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f472b6" stroke="#db2777"/><circle cx="22" cy="96" r="3.5" fill="#7dd3fc" stroke="none"/><circle cx="100" cy="92" r="4" fill="#fde047" stroke="none"/></g>`;
    }
    if (wingId === "wg_fairy") {
      return `<g stroke="#7c3aed" stroke-width="1.6" fill-opacity="0.78"><path d="M54 90 C28 60, 6 58, 12 84 C16 96, 34 100, 50 98 Z" fill="#c4b5fd"/><path d="M52 96 C26 98, 14 114, 28 122 C38 126, 48 112, 54 104 Z" fill="#99f6e4"/><path d="M66 90 C92 60, 114 58, 108 84 C104 96, 86 100, 70 98 Z" fill="#fbcfe8"/><path d="M68 96 C94 98, 106 114, 92 122 C82 126, 72 112, 66 104 Z" fill="#bae6fd"/></g>`;
    }
    if (wingId === "wg_angel") {
      return `<g stroke="#b45309" stroke-width="1.8"><path d="M52 90 C28 54, 4 54, 8 82 C12 96, 26 104, 46 106 C30 110, 22 118, 36 120 C48 120, 52 108, 56 102 Z" fill="#ffffff"/><path d="M68 90 C92 54, 116 54, 112 82 C108 96, 94 104, 74 106 C90 110, 98 118, 84 120 C72 120, 68 108, 64 102 Z" fill="#ffffff"/><path d="M18 78q16 6 28 14M102 78q-16 6-28 14" stroke="#f59e0b" stroke-width="1.6" fill="none"/></g>`;
    }
    if (wingId === "wg_butterfly_gem") {
      return `<g stroke="#4c1d95" stroke-width="1.8"><path d="M54 90 C22 48, 2 52, 8 86 C12 102, 32 104, 52 98 Z" fill="#a855f7" fill-opacity="0.9"/><path d="M52 98 C24 98, 12 120, 30 126 C44 128, 50 114, 56 104 Z" fill="#6366f1" fill-opacity="0.9"/><path d="M66 90 C98 48, 118 52, 112 86 C108 102, 88 104, 68 98 Z" fill="#a855f7" fill-opacity="0.9"/><path d="M68 98 C96 98, 108 120, 90 126 C76 128, 70 114, 64 104 Z" fill="#6366f1" fill-opacity="0.9"/><circle cx="26" cy="76" r="5" fill="#fde047"/><circle cx="94" cy="76" r="5" fill="#fde047"/><circle cx="32" cy="112" r="3.5" fill="#fbcfe8"/><circle cx="88" cy="112" r="3.5" fill="#fbcfe8"/></g>`;
    }
    if (wingId === "wg_phoenix") {
      return `<g stroke="#78350f" stroke-width="1.8"><circle cx="60" cy="72" r="46" fill="#fde047" opacity="0.22" stroke="none"/><path d="M54 88 C26 42, 4 46, 6 76 C8 88, 18 96, 36 98 C20 104, 14 114, 28 120 C42 124, 48 112, 54 104 Z" fill="#f59e0b"/><path d="M66 88 C94 42, 116 46, 114 76 C112 88, 102 96, 84 98 C100 104, 106 114, 92 120 C78 124, 72 112, 66 104 Z" fill="#f59e0b"/><path d="M46 92 C28 66, 14 64, 16 82 C18 92, 30 96, 48 96 Z" fill="#fef08a"/><path d="M74 92 C92 66, 106 64, 104 82 C102 92, 90 96, 72 96 Z" fill="#fef08a"/></g>`;
    }
    return "";
  }

  function renderChibiBackHair(b) {
    if (b.style === "wavy_long") {
      return `<path d="M26 52 C14 72, 12 106, 22 128 C34 134, 86 134, 98 128 C108 106, 106 72, 94 52 Z" fill="${b.hair}" stroke="#3b2314" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 94 C30 106, 24 118, 30 126 M96 94 C90 106, 96 118, 90 126" stroke="${b.hairDark}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.65"/>`;
    }
    if (b.style === "twins") {
      return `<circle cx="24" cy="48" r="16" fill="${b.hair}" stroke="#3b2314" stroke-width="2.4"/><circle cx="96" cy="48" r="16" fill="${b.hair}" stroke="#3b2314" stroke-width="2.4"/><path d="M16 56 C10 74, 14 96, 24 106 C30 98, 32 76, 30 58 Z" fill="${b.hair}" stroke="#3b2314" stroke-width="2.2"/><path d="M104 56 C110 74, 106 96, 96 106 C90 98, 88 76, 90 58 Z" fill="${b.hair}" stroke="#3b2314" stroke-width="2.2"/>`;
    }
    if (b.style === "bob") {
      return `<path d="M26 50 C20 68, 22 86, 28 96 C40 100, 80 100, 92 96 C98 86, 100 68, 94 50 Z" fill="${b.hair}" stroke="#3b2314" stroke-width="2.5"/>`;
    }
    return "";
  }

  function renderChibiOutfitLayer(outfitId, skin) {
    if (outfitId === "out_polka") {
      return `<path d="M40 94 L80 94 L86 110 L34 110 Z" fill="#ffffff" stroke="#3b2314" stroke-width="2.3" stroke-linejoin="round"/><path d="M36 108 L84 108 L90 134 L30 134 Z" fill="#ffc2dc" stroke="#3b2314" stroke-width="2.3" stroke-linejoin="round"/><circle cx="44" cy="118" r="2.2" fill="#f472b6"/><circle cx="60" cy="115" r="2.2" fill="#f472b6"/><circle cx="76" cy="118" r="2.2" fill="#f472b6"/><circle cx="52" cy="126" r="2.2" fill="#f472b6"/><circle cx="68" cy="126" r="2.2" fill="#f472b6"/><path d="M40 94 L32 108 L38 112 L44 100 Z" fill="${skin.fill}" stroke="#3b2314" stroke-width="2"/><path d="M80 94 L88 108 L82 112 L76 100 Z" fill="${skin.fill}" stroke="#3b2314" stroke-width="2"/>`;
    }
    if (outfitId === "out_overalls") {
      return `<path d="M36 94 L84 94 L90 134 L30 134 Z" fill="#fef08a" stroke="#3b2314" stroke-width="2.3"/><path d="M42 94 L42 112 L34 134 L86 134 L78 112 L78 94 L68 94 L68 106 L52 106 L52 94 Z" fill="#f59e0b" stroke="#3b2314" stroke-width="2.2"/><circle cx="50" cy="108" r="2.4" fill="#fef3c7" stroke="#3b2314" stroke-width="1.2"/><circle cx="70" cy="108" r="2.4" fill="#fef3c7" stroke="#3b2314" stroke-width="1.2"/>`;
    }
    if (outfitId === "out_sailor") {
      return `<path d="M36 94 L84 94 L90 134 L30 134 Z" fill="#1e3a8a" stroke="#3b2314" stroke-width="2.3"/><path d="M42 94 L60 112 L78 94 Z" fill="#ffffff" stroke="#3b2314" stroke-width="2"/><path d="M54 106 L60 102 L66 106 L60 118 Z" fill="#ef4444" stroke="#3b2314" stroke-width="1.5"/>`;
    }
    if (outfitId === "out_street") {
      return `<path d="M34 94 L86 94 L92 134 L28 134 Z" fill="#111827" stroke="#3b2314" stroke-width="2.3"/><path d="M46 94 L60 110 L74 94" stroke="#14b8a6" stroke-width="3" fill="none"/><rect x="46" y="114" width="28" height="14" rx="5" fill="#1f2937" stroke="#22d3ee" stroke-width="1.6"/>`;
    }
    if (outfitId === "out_princess") {
      return `<path d="M42 94 L78 94 L96 134 L24 134 Z" fill="#ff9ac4" stroke="#3b2314" stroke-width="2.3" stroke-linejoin="round"/><path d="M44 104 L76 104 L88 132 L32 132 Z" fill="#ffc8e0" stroke="none"/><path d="M42 94 Q60 108 78 94" fill="#fff" stroke="#f59e0b" stroke-width="2"/><rect x="40" y="106" width="40" height="5" rx="2.5" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/><circle cx="60" cy="108.5" r="3" fill="#fff" stroke="#b45309" stroke-width="1"/>`;
    }
    if (outfitId === "out_royal_prince") {
      return `<path d="M34 94 L86 94 L92 134 L28 134 Z" fill="#4c1d95" stroke="#3b2314" stroke-width="2.3"/><path d="M50 94 L60 120 L70 94 Z" fill="#ffffff" stroke="#3b2314" stroke-width="1.8"/><path d="M34 94 L46 98 L44 104 L32 100 Z" fill="#facc15" stroke="#b45309" stroke-width="1.3"/><path d="M86 94 L74 98 L76 104 L88 100 Z" fill="#facc15" stroke="#b45309" stroke-width="1.3"/><circle cx="52" cy="116" r="2.2" fill="#facc15"/><circle cx="68" cy="116" r="2.2" fill="#facc15"/>`;
    }
    if (outfitId === "out_galaxy_gown") {
      return `<path d="M40 94 L80 94 L96 134 L24 134 Z" fill="#312e81" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/><path d="M42 106 Q60 120 78 106 L90 132 L30 132 Z" fill="#6366f1" opacity="0.65"/><path d="M42 94 Q60 108 78 94" fill="#c4b5fd" stroke="#facc15" stroke-width="2"/><circle cx="44" cy="118" r="2" fill="#fef08a"/><circle cx="60" cy="126" r="2.4" fill="#7dd3fc"/><circle cx="76" cy="118" r="2" fill="#f472b6"/><path d="M60 102l2.2 5 5 2.2-5 2.2-2.2 5-2.2-5-5-2.2 5-2.2z" fill="#fde047"/>`;
    }
    return `<path d="M38 94 L82 94 L88 134 L32 134 Z" fill="#5eead4" stroke="#3b2314" stroke-width="2.3" stroke-linejoin="round"/><path d="M48 94 Q60 104 72 94" fill="${skin.fill}" stroke="#3b2314" stroke-width="2"/><path d="M60 112l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#fef08a"/>`;
  }

  function renderChibiFrontHair(b) {
    if (b.style === "short_messy" || b.style === "short_spiky") {
      const spikes = b.style === "short_spiky"
        ? "M26 52 C24 22, 44 14, 60 14 C76 14, 96 22, 94 52 L88 46 L82 54 L72 42 L62 52 L52 40 L42 52 L34 44 Z"
        : "M24 52 C22 22, 44 12, 62 12 C80 12, 98 24, 94 54 C88 44, 78 46, 72 52 C68 42, 54 44, 48 54 C42 44, 32 46, 24 52 Z";
      return `<path d="${spikes}" fill="${b.hair}" stroke="#3b2314" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 28 Q60 18 82 28" stroke="${b.hairHi}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity="0.75"/>`;
    }
    return `<path d="M26 54 C24 20, 44 12, 60 12 C76 12, 96 20, 94 54 C88 42, 78 36, 70 46 C66 36, 54 36, 50 46 C42 36, 32 42, 26 54 Z" fill="${b.hair}" stroke="#3b2314" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 30 Q60 18 86 30" stroke="${b.hairHi}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity="0.8"/>`;
  }

  function renderChibiFaceLayer(faceId) {
    if (faceId === "fc_pearl") return `<g fill="#ffffff" stroke="#94a3b8" stroke-width="0.9"><circle cx="48" cy="94" r="3"/><circle cx="54" cy="97" r="3.2"/><circle cx="60" cy="98" r="3.4"/><circle cx="66" cy="97" r="3.2"/><circle cx="72" cy="94" r="3"/></g>`;
    if (faceId === "fc_glasses") return `<g fill="#ffffff" fill-opacity="0.22" stroke="#1f2937" stroke-width="2.8"><rect x="33" y="54" width="22" height="17" rx="5"/><rect x="65" y="54" width="22" height="17" rx="5"/><line x1="55" y1="62" x2="65" y2="62"/></g>`;
    if (faceId === "fc_heart_shades") return `<g fill="#ff6aa8" fill-opacity="0.72" stroke="#be185d" stroke-width="2"><path d="M44 71 C36 66, 32 58, 38 54 C41 52, 43 55, 44 57 C45 55, 47 52, 50 54 C56 58, 52 66, 44 71 Z"/><path d="M76 71 C68 66, 64 58, 70 54 C73 52, 75 55, 76 57 C77 55, 79 52, 82 54 C88 58, 84 66, 76 71 Z"/><line x1="54" y1="60" x2="66" y2="60" stroke="#be185d" stroke-width="2.2"/></g>`;
    if (faceId === "fc_star_ear") return `<g><path d="M24 72l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#facc15" stroke="#b45309" stroke-width="0.9"/><path d="M96 72l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#facc15" stroke="#b45309" stroke-width="0.9"/><path d="M48 94 Q60 102 72 94" stroke="#cbd5e1" stroke-width="1.8" fill="none"/><polygon points="60,96 64,101 60,106 56,101" fill="#38bdf8" stroke="#0284c7" stroke-width="1.1"/></g>`;
    if (faceId === "fc_royal_gem") return `<g><rect x="33" y="54" width="22" height="17" rx="5" fill="#fef9c3" fill-opacity="0.18" stroke="#d97706" stroke-width="2.3"/><rect x="65" y="54" width="22" height="17" rx="5" fill="#fef9c3" fill-opacity="0.18" stroke="#d97706" stroke-width="2.3"/><line x1="55" y1="62" x2="65" y2="62" stroke="#d97706" stroke-width="2.3"/><path d="M48 94 Q60 102 72 94" stroke="#f59e0b" stroke-width="2" fill="none"/><polygon points="60,95 65,101 60,107 55,101" fill="#e11d48" stroke="#881337" stroke-width="1.2"/></g>`;
    return "";
  }

  function renderChibiHeadLayer(headId) {
    if (headId === "hd_clips") return `<g stroke="#3b2314" stroke-width="1.3"><rect x="70" y="28" width="12" height="5" rx="2.5" transform="rotate(18 76 30)" fill="#facc15"/><rect x="72" y="35" width="12" height="5" rx="2.5" transform="rotate(18 78 37)" fill="#38bdf8"/></g>`;
    if (headId === "hd_ribbon") return `<g stroke="#3b2314" stroke-width="2"><ellipse cx="46" cy="18" rx="14" ry="8" transform="rotate(-16 46 18)" fill="#f472b6"/><ellipse cx="74" cy="18" rx="14" ry="8" transform="rotate(16 74 18)" fill="#f472b6"/><circle cx="60" cy="20" r="6" fill="#fbcfe8"/></g>`;
    if (headId === "hd_straw") return `<g stroke="#3b2314" stroke-width="2.2"><ellipse cx="60" cy="28" rx="44" ry="9" fill="#fde68a"/><path d="M36 27 C36 6, 84 6, 84 27 Z" fill="#fcd34d"/><path d="M36 23 Q60 28 84 23" stroke="#ef4444" stroke-width="4" fill="none"/></g>`;
    if (headId === "hd_bunny") return `<g stroke="#3b2314" stroke-width="2.2"><ellipse cx="42" cy="14" rx="8" ry="18" transform="rotate(-12 42 14)" fill="#fff"/><ellipse cx="42" cy="15" rx="4" ry="12" transform="rotate(-12 42 15)" fill="#ffc2dc" stroke="none"/><ellipse cx="78" cy="14" rx="8" ry="18" transform="rotate(12 78 14)" fill="#fff"/><ellipse cx="78" cy="15" rx="4" ry="12" transform="rotate(12 78 15)" fill="#ffc2dc" stroke="none"/><path d="M32 24 Q60 12 88 24" stroke="#f472b6" stroke-width="4" fill="none"/></g>`;
    if (headId === "hd_beret") return `<g stroke="#3b2314" stroke-width="2.2"><ellipse cx="58" cy="19" rx="28" ry="11" transform="rotate(-8 58 19)" fill="#e11d48"/><circle cx="56" cy="8" r="3" fill="#be185d"/></g>`;
    if (headId === "hd_tiara") return `<g stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"><path d="M40 26 L44 10 L54 18 L60 4 L66 18 L76 10 L80 26 Z" fill="#fef08a"/><circle cx="60" cy="19" r="3.4" fill="#38bdf8" stroke="#0369a1" stroke-width="1"/><circle cx="48" cy="21" r="2.2" fill="#f472b6" stroke="none"/><circle cx="72" cy="21" r="2.2" fill="#f472b6" stroke="none"/></g>`;
    if (headId === "hd_halo_crown") return `<g><ellipse cx="60" cy="8" rx="26" ry="5" fill="none" stroke="#fde047" stroke-width="2.8" opacity="0.9"/><path d="M36 28 L42 11 L52 20 L60 5 L68 20 L78 11 L84 28 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="20" r="3.8" fill="#e11d48" stroke="#881337" stroke-width="1"/><circle cx="46" cy="22" r="2.4" fill="#fef08a" stroke="none"/><circle cx="74" cy="22" r="2.4" fill="#fef08a" stroke="none"/></g>`;
    return "";
  }

  function renderChibiAvatarSvg(rawCfg, sizePx, animate) {
    const cfg = normalizeAvatarConfig(rawCfg);
    const b = CHIBI_BASES.find(x => x.id === cfg.base) || CHIBI_BASES[0];
    const skin = CHIBI_SKINS.find(x => x.id === cfg.skin) || CHIBI_SKINS[0];
    const w = Number(sizePx) || 56;
    const h = Math.round(w * 1.133);
    const wingCls = animate ? ` class="chibi-anim-wing"` : "";
    const eyeCls = animate ? ` class="chibi-anim-eyes"` : "";
    const svg = `<svg viewBox="0 0 120 136" width="${w}" height="${h}" style="display:block;" role="img" aria-label="ตัวละครของหนู ${b.name}">
      ${renderChibiBgLayer(cfg.bg)}
      <g${wingCls}>${renderChibiWingLayer(cfg.wing)}</g>
      ${renderChibiBackHair(b)}
      ${renderChibiOutfitLayer(cfg.outfit, skin)}
      <rect x="53" y="84" width="14" height="14" rx="5" fill="${skin.shade}" stroke="#3b2314" stroke-width="2"/>
      <circle cx="28" cy="64" r="7" fill="${skin.fill}" stroke="#3b2314" stroke-width="2.2"/>
      <circle cx="92" cy="64" r="7" fill="${skin.fill}" stroke="#3b2314" stroke-width="2.2"/>
      <ellipse cx="60" cy="59" rx="33" ry="30" fill="${skin.fill}" stroke="#3b2314" stroke-width="2.6"/>
      <ellipse cx="38" cy="71" rx="6.5" ry="4" fill="${skin.blush}" fill-opacity="0.58"/>
      <ellipse cx="82" cy="71" rx="6.5" ry="4" fill="${skin.blush}" fill-opacity="0.58"/>
      <g${eyeCls}>
        <ellipse cx="44" cy="62" rx="7.8" ry="8.6" fill="#ffffff" stroke="#3b2314" stroke-width="2.3"/>
        <ellipse cx="45" cy="63" rx="5.5" ry="6.4" fill="${b.eye}"/>
        <circle cx="43.5" cy="60.5" r="2.6" fill="#ffffff"/>
        <circle cx="47.5" cy="66" r="1.3" fill="#ffffff"/>
        <path d="M35.5 56 Q44 50 52 56" stroke="#3b2314" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <ellipse cx="76" cy="62" rx="7.8" ry="8.6" fill="#ffffff" stroke="#3b2314" stroke-width="2.3"/>
        <ellipse cx="75" cy="63" rx="5.5" ry="6.4" fill="${b.eye}"/>
        <circle cx="73.5" cy="60.5" r="2.6" fill="#ffffff"/>
        <circle cx="77.5" cy="66" r="1.3" fill="#ffffff"/>
        <path d="M68 56 Q76 50 84.5 56" stroke="#3b2314" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      </g>
      <ellipse cx="60" cy="68" rx="1.6" ry="1.1" fill="${skin.shade}"/>
      <path d="M53.5 74 Q60 80 66.5 74" stroke="#b91c1c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      ${renderChibiFrontHair(b)}
      ${renderChibiFaceLayer(cfg.face)}
      ${renderChibiHeadLayer(cfg.head)}
    </svg>`;
    return animate ? `<div class="chibi-live">${svg}</div>` : svg;
  }

  /* ===== Poster Helper SVGs ===== */
  function renderPosterLightbulbSvg() {
    return `<svg viewBox="0 0 48 52" width="38" height="42" style="flex-shrink:0;" aria-hidden="true">
      <path d="M24 2v5M7 9l4 4M41 9l-4 4M2 24h5M41 24h5" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M24 10 C15 10, 9 16, 9 24 C9 30, 14 33, 16 38 L32 38 C34 33, 39 30, 39 24 C39 16, 33 10, 24 10 Z" fill="#fef08a" stroke="#3b2314" stroke-width="2.3"/>
      <rect x="17" y="38" width="14" height="5" rx="2" fill="#cbd5e1" stroke="#3b2314" stroke-width="2"/>
      <rect x="19" y="43" width="10" height="4" rx="2" fill="#94a3b8" stroke="#3b2314" stroke-width="1.8"/>
      <circle cx="19" cy="22" r="2" fill="#3b2314"/><circle cx="29" cy="22" r="2" fill="#3b2314"/>
      <path d="M20 28 Q24 32 28 28" stroke="#b91c1c" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="15.5" cy="26" rx="2.6" ry="1.6" fill="#fb7185" opacity="0.65"/>
      <ellipse cx="32.5" cy="26" rx="2.6" ry="1.6" fill="#fb7185" opacity="0.65"/>
    </svg>`;
  }

  function renderPosterPencilSvg() {
    return `<svg viewBox="0 0 44 50" width="36" height="42" style="flex-shrink:0;" aria-hidden="true">
      <g transform="rotate(24 22 25)">
        <rect x="14" y="6" width="16" height="6" rx="3" fill="#fda4af" stroke="#3b2314" stroke-width="2"/>
        <rect x="14" y="12" width="16" height="24" fill="#facc15" stroke="#3b2314" stroke-width="2"/>
        <polygon points="14,36 30,36 22,47" fill="#fde68a" stroke="#3b2314" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="19.5,43.5 24.5,43.5 22,47" fill="#3b2314"/>
        <circle cx="19" cy="24" r="1.6" fill="#3b2314"/><circle cx="25" cy="24" r="1.6" fill="#3b2314"/>
        <path d="M19 28 Q22 31 25 28" stroke="#b91c1c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  function renderPosterKidSvg(pose) {
    const cfgMap = {
      study_boy: { hair: "#2b2118", shirt: "#0d9488", longHair: false, prop: "book_blue", arm: "point" },
      wave_girl: { hair: "#6b4226", shirt: "#fde047", longHair: true, prop: "none", arm: "wave" },
      cheer_boy: { hair: "#1f2937", shirt: "#0284c7", longHair: false, prop: "none", arm: "cheer" },
      write_girl: { hair: "#7c4a2d", shirt: "#fb7185", longHair: true, prop: "note", arm: "write" },
      read_boy: { hair: "#1e293b", shirt: "#22c55e", longHair: false, prop: "book_red", arm: "read" },
      happy_girl: { hair: "#8b5a2b", shirt: "#f9a8d4", longHair: true, prop: "none", arm: "cheeks" }
    };
    const p = cfgMap[pose] || cfgMap.study_boy;
    return `<svg viewBox="0 0 64 68" width="50" height="54" style="display:block;flex-shrink:0;" aria-hidden="true">
      ${p.longHair ? `<path d="M14 26 C10 42, 12 52, 18 54 L46 54 C52 52, 54 42, 50 26 Z" fill="${p.hair}" stroke="#3b2314" stroke-width="2"/>` : ""}
      <path d="M17 50 Q32 45 47 50 L50 66 L14 66 Z" fill="${p.shirt}" stroke="#3b2314" stroke-width="2"/>
      <circle cx="32" cy="30" r="18" fill="#ffe4d6" stroke="#3b2314" stroke-width="2.1"/>
      <path d="M14 29 C13 12, 24 8, 32 8 C40 8, 51 12, 50 29 C46 21, 39 18, 32 23 C25 18, 18 21, 14 29 Z" fill="${p.hair}" stroke="#3b2314" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="25" cy="31" rx="3.8" ry="4.2" fill="#2b1b12"/><circle cx="24" cy="29.5" r="1.4" fill="#fff"/>
      <ellipse cx="39" cy="31" rx="3.8" ry="4.2" fill="#2b1b12"/><circle cx="38" cy="29.5" r="1.4" fill="#fff"/>
      <ellipse cx="20" cy="36" rx="3.2" ry="1.9" fill="#fb7185" opacity="0.65"/><ellipse cx="44" cy="36" rx="3.2" ry="1.9" fill="#fb7185" opacity="0.65"/>
      <path d="M27.5 38 Q32 43 36.5 38" stroke="#b91c1c" stroke-width="2" fill="#fda4af" stroke-linecap="round"/>
      ${p.prop === "book_blue" ? `<rect x="14" y="53" width="24" height="12" rx="2" fill="#60a5fa" stroke="#3b2314" stroke-width="1.8"/><line x1="26" y1="53" x2="26" y2="65" stroke="#fff" stroke-width="1.5"/>` : ""}
      ${p.prop === "book_red" ? `<rect x="18" y="52" width="28" height="13" rx="2" fill="#ef4444" stroke="#3b2314" stroke-width="1.8"/><line x1="32" y1="52" x2="32" y2="65" stroke="#fef08a" stroke-width="1.5"/>` : ""}
      ${p.prop === "note" ? `<rect x="18" y="54" width="28" height="11" rx="2" fill="#fef9c3" stroke="#3b2314" stroke-width="1.6"/>` : ""}
      ${p.arm === "wave" ? `<circle cx="52" cy="40" r="4.5" fill="#ffe4d6" stroke="#3b2314" stroke-width="1.8"/>` : ""}
      ${p.arm === "cheer" ? `<circle cx="52" cy="36" r="4.5" fill="#ffe4d6" stroke="#3b2314" stroke-width="1.8"/><path d="M52 24l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#facc15"/>` : ""}
      ${p.arm === "point" ? `<circle cx="50" cy="46" r="4" fill="#ffe4d6" stroke="#3b2314" stroke-width="1.8"/><line x1="50" y1="43" x2="50" y2="36" stroke="#3b2314" stroke-width="2.4" stroke-linecap="round"/>` : ""}
      ${p.arm === "cheeks" ? `<circle cx="20" cy="43" r="3.8" fill="#ffe4d6" stroke="#3b2314" stroke-width="1.6"/><circle cx="44" cy="43" r="3.8" fill="#ffe4d6" stroke="#3b2314" stroke-width="1.6"/>` : ""}
    </svg>`;
  }

  function renderPraiseMascotSvg() {
    return `<svg viewBox="0 0 180 146" width="172" height="140" style="display:block;margin:0 auto;" role="img" aria-label="นกฮูกไอน์สไตน์ปรบมือชมเชย">
      <g class="sparkle-float">
        <path d="M28 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#facc15"/>
        <circle cx="48" cy="18" r="4" fill="#2dd4bf"/>
      </g>
      <g class="sparkle-float-b">
        <path d="M150 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#38bdf8"/>
        <circle cx="130" cy="16" r="4" fill="#fb7185"/>
      </g>
      <g class="mascot-bounce">
        <polygon points="56,36 46,20 72,30" fill="#0f766e"/>
        <polygon points="124,36 134,20 108,30" fill="#0f766e"/>
        <ellipse cx="90" cy="116" rx="35" ry="26" fill="#0d9488"/>
        <ellipse cx="90" cy="116" rx="20" ry="16" fill="#ccfbf1"/>
        <circle cx="90" cy="68" r="38" fill="#14b8a6"/>
        <ellipse cx="90" cy="74" rx="28" ry="22" fill="#f0fdfa"/>
        <path d="M66 63 Q75 53 84 63" stroke="#0f172a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M96 63 Q105 53 114 63" stroke="#0f172a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="62" cy="74" rx="7" ry="4.5" fill="#fb7185" fill-opacity="0.7"/>
        <ellipse cx="118" cy="74" rx="7" ry="4.5" fill="#fb7185" fill-opacity="0.7"/>
        <polygon points="84,72 96,72 90,82" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
        <rect x="74" y="18" width="32" height="10" rx="3" fill="#1e293b"/>
        <polygon points="58,20 90,10 122,20 90,28" fill="#0f172a"/>
        <line x1="118" y1="20" x2="124" y2="34" stroke="#facc15" stroke-width="2.5"/>
        <circle cx="124" cy="36" r="3" fill="#facc15"/>
        <g class="clap-left">
          <ellipse cx="52" cy="106" rx="13" ry="16" fill="#0f766e" stroke="#115e59" stroke-width="2"/>
          <ellipse cx="52" cy="106" rx="7" ry="9" fill="#5eead4"/>
        </g>
        <g class="clap-right">
          <ellipse cx="128" cy="106" rx="13" ry="16" fill="#0f766e" stroke="#115e59" stroke-width="2"/>
          <ellipse cx="128" cy="106" rx="7" ry="9" fill="#5eead4"/>
        </g>
        <path d="M90 88v-7M80 94l-4-4M100 94l4-4" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  /* ===== Crisp Parameterized Math Geometry SVG Renderer ===== */
  function renderMathSvg(spec) {
    if (!spec || typeof spec !== "object") return "";
    const txt = (x, y, s, opts) => {
      const o = opts || {};
      return `<text x="${x}" y="${y}" font-size="${o.size || 13}" font-weight="${o.weight || 700}" fill="${o.fill || "#0f172a"}" text-anchor="${o.anchor || "middle"}" dominant-baseline="middle" font-family="Segoe UI, Sarabun, sans-serif">${s}</text>`;
    };

    if (spec.type === "t_shape") {
      const topW = spec.topW || 12;
      const stemH = spec.stemH || 7;
      const unit = spec.unit || "นิ้ว";
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 280 185" width="260" height="172" role="img" aria-label="รูปตัว T">
          <polygon points="40,36 220,36 220,76 150,76 150,152 110,152 110,76 40,76" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <line x1="40" y1="24" x2="220" y2="24" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 3"/>
          ${txt(130, 18, `${topW} ${unit}`, { fill: "#0f766e", size: 14 })}
          ${txt(245, 56, `x ${unit}`, { fill: "#dc2626", size: 14 })}
          ${txt(180, 114, `${stemH} ${unit}`, { fill: "#0f766e", size: 14 })}
          ${txt(130, 169, `x ${unit}`, { fill: "#dc2626", size: 14 })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_angle") {
      const ang1 = spec.ang1 || 50;
      const ang2 = spec.ang2 || 70;
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 290 175" width="270" height="162" role="img" aria-label="เส้นขนาน L1 และ L2">
          <defs>
            <marker id="arrP" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0f172a"/>
            </marker>
          </defs>
          <!-- L2 bottom ray -->
          <line x1="40" y1="142" x2="230" y2="142" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arrP)"/>
          <!-- Slanted left line & peak -->
          <polyline points="40,142 115,38 158,92" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <!-- L1 top ray -->
          <line x1="158" y1="92" x2="255" y2="92" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arrP)"/>
          <!-- Angle arcs -->
          <path d="M62,142 A22,22 0 0,0 53,124" fill="rgba(13,148,136,0.22)" stroke="#0d9488" stroke-width="1.8"/>
          <path d="M102,56 A20,20 0 0,0 128,53" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="1.8"/>
          <path d="M145,76 A20,20 0 0,1 178,92" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="2"/>
          <!-- Parallel marks -->
          <path d="M202,87 l6,5 l-6,5" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M180,137 l6,5 l-6,5" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          ${txt(76, 128, `${ang1}°`, { fill: "#0f766e", size: 13.5 })}
          ${txt(117, 68, `${ang2}°`, { fill: "#0369a1", size: 13.5 })}
          ${txt(169, 71, `x`, { fill: "#dc2626", size: 16 })}
          ${txt(268, 92, `L₁`, { size: 14, anchor: "start" })}
          ${txt(242, 142, `L₂`, { size: 14, anchor: "start" })}
        </svg>
      </div>`;
    }

    if (spec.type === "trapezoid") {
      const top = spec.top || 4;
      const bottom = spec.bottom || 8;
      const height = spec.height || 5;
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 260 155" width="248" height="148" role="img" aria-label="รูปสี่เหลี่ยมคางหมู">
          <polygon points="84,34 176,34 222,126 38,126" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="28" y1="34" x2="84" y2="34" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="28" y1="126" x2="38" y2="126" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="28" y1="34" x2="28" y2="126" stroke="#0d9488" stroke-width="2"/>
          <rect x="28" y="34" width="9" height="9" fill="none" stroke="#0d9488" stroke-width="1.5"/>
          <rect x="28" y="117" width="9" height="9" fill="none" stroke="#0d9488" stroke-width="1.5"/>
          ${txt(130, 19, `${top}`, { size: 14, fill: "#0f172a" })}
          ${txt(130, 142, `${bottom}`, { size: 14, fill: "#0f172a" })}
          ${txt(14, 80, `${height}`, { size: 14, fill: "#0f766e" })}
        </svg>
      </div>`;
    }

    if (spec.type === "grid_shaded") {
      const cell = spec.cell || 2;
      const s = 66;
      const ox = 24;
      const oy = 32;
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 285 186" width="268" height="175" role="img" aria-label="ตาราง 3x2 มีส่วนแรเงา">
          <!-- Shaded exact region: Triangle (1,0)-(1,1)-(2,1) + Triangle (0,1)-(2,1)-(3,2) -->
          <polygon points="${ox + s},${oy} ${ox + s},${oy + s} ${ox + 2 * s},${oy + s}" fill="#94a3b8" fill-opacity="0.72"/>
          <polygon points="${ox},${oy + s} ${ox + 2 * s},${oy + s} ${ox + 3 * s},${oy + 2 * s}" fill="#94a3b8" fill-opacity="0.72"/>
          <!-- Outer 3x2 grid -->
          <rect x="${ox}" y="${oy}" width="${3 * s}" height="${2 * s}" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="${ox + s}" y1="${oy}" x2="${ox + s}" y2="${oy + 2 * s}" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="${ox + 2 * s}" y1="${oy}" x2="${ox + 2 * s}" y2="${oy + 2 * s}" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="${ox}" y1="${oy + s}" x2="${ox + 3 * s}" y2="${oy + s}" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Exact diagonals -->
          <line x1="${ox + s}" y1="${oy}" x2="${ox + 3 * s}" y2="${oy + 2 * s}" stroke="#0f172a" stroke-width="2"/>
          <line x1="${ox}" y1="${oy + s}" x2="${ox + 3 * s}" y2="${oy + 2 * s}" stroke="#0f172a" stroke-width="2"/>
          <!-- Dimension arrows -->
          <line x1="${ox + 2 * s}" y1="${oy - 12}" x2="${ox + 3 * s}" y2="${oy - 12}" stroke="#0d9488" stroke-width="1.6"/>
          <line x1="${ox + 2 * s}" y1="${oy - 16}" x2="${ox + 2 * s}" y2="${oy - 8}" stroke="#0d9488" stroke-width="1.6"/>
          <line x1="${ox + 3 * s}" y1="${oy - 16}" x2="${ox + 3 * s}" y2="${oy - 8}" stroke="#0d9488" stroke-width="1.6"/>
          ${txt(ox + 2.5 * s, oy - 22, `${cell} ซม.`, { fill: "#0f766e", size: 13 })}
          <line x1="${ox + 3 * s + 12}" y1="${oy + s}" x2="${ox + 3 * s + 12}" y2="${oy + 2 * s}" stroke="#0d9488" stroke-width="1.6"/>
          <line x1="${ox + 3 * s + 8}" y1="${oy + s}" x2="${ox + 3 * s + 16}" y2="${oy + s}" stroke="#0d9488" stroke-width="1.6"/>
          <line x1="${ox + 3 * s + 8}" y1="${oy + 2 * s}" x2="${ox + 3 * s + 16}" y2="${oy + 2 * s}" stroke="#0d9488" stroke-width="1.6"/>
          ${txt(ox + 3 * s + 38, oy + 1.5 * s, `${cell} ซม.`, { fill: "#0f766e", size: 13 })}
        </svg>
      </div>`;
    }

    if (spec.type === "step_prism") {
      const hLeft = spec.hLeft ?? 5;
      const wBot = spec.wBot ?? 4;
      const depth = spec.depth ?? 5;
      const topW = spec.topW ?? 2;
      const drop1 = spec.drop1 ?? 2;
      const midW = spec.midW ?? 1;
      const drop2 = spec.drop2 ?? 2;
      const botH = spec.botH ?? 1;
      // Front face (L-staircase) + isometric depth vector (+dx, -dy)
      const dx = 92;
      const dy = -44;
      const u = 22;
      const bx = 56;
      const by = 178;
      // Cross-section vertices in (x, y) bottom-left origin
      const p0 = [bx, by];
      const p1 = [bx, by - hLeft * u];
      const p2 = [bx + topW * u, by - hLeft * u];
      const p3 = [bx + topW * u, by - (hLeft - drop1) * u];
      const p4 = [bx + (topW + midW) * u, by - (hLeft - drop1) * u];
      const p5 = [bx + (topW + midW) * u, by - botH * u];
      const p6 = [bx + wBot * u, by - botH * u];
      const p7 = [bx + wBot * u, by];
      const shift = (p) => [p[0] + dx, p[1] + dy];
      const s1 = shift(p1), s2 = shift(p2), s3 = shift(p3), s4 = shift(p4), s5 = shift(p5), s6 = shift(p6), s7 = shift(p7);
      const pts = (arr) => arr.map(p => p.join(",")).join(" ");
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 205" width="284" height="194" role="img" aria-label="รูปทรง 3 มิติขั้นบันได">
          <!-- Top faces -->
          <polygon points="${pts([p1, p2, s2, s1])}" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
          <polygon points="${pts([p3, p4, s4, s3])}" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
          <polygon points="${pts([p5, p6, s6, s5])}" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
          <!-- Right step faces -->
          <polygon points="${pts([p2, p3, s3, s2])}" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <polygon points="${pts([p4, p5, s5, s4])}" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <polygon points="${pts([p6, p7, s7, s6])}" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>
          <!-- Front cross-section face -->
          <polygon points="${pts([p0, p1, p2, p3, p4, p5, p6, p7])}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Labels -->
          ${txt(bx - 22, by - hLeft * u * 0.5, `${hLeft} ม.`, { fill: "#0f766e", size: 12 })}
          ${txt(bx + wBot * u * 0.5, by + 15, `${wBot} ม.`, { fill: "#0f766e", size: 12 })}
          ${txt((p7[0] + s7[0]) * 0.5 + 14, (p7[1] + s7[1]) * 0.5 + 13, `${depth} ม.`, { fill: "#0369a1", size: 12 })}
          ${txt((s1[0] + s2[0]) * 0.5, s1[1] - 11, `${topW} ม.`, { fill: "#0f172a", size: 11.5 })}
          ${txt(s2[0] + 18, (s2[1] + s3[1]) * 0.5, `${drop1} ม.`, { fill: "#dc2626", size: 11.5 })}
          ${txt((p3[0] + p4[0]) * 0.5, p3[1] + 12, `${midW} ม.`, { fill: "#0f172a", size: 11 })}
          ${txt(s4[0] + 18, (s4[1] + s5[1]) * 0.5, `${drop2} ม.`, { fill: "#dc2626", size: 11.5 })}
          ${txt(s6[0] + 18, (s6[1] + s7[1]) * 0.5, `${botH} ม.`, { fill: "#0f766e", size: 11.5 })}
          ${txt((p5[0] + p6[0]) * 0.5, p5[1] + 12, `${wBot - topW - midW} ม.`, { fill: "#0f172a", size: 11 })}
        </svg>
      </div>`;
    }

    if (spec.type === "butterfly_circles") {
      const side = spec.side || 6;
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 280 156" width="262" height="146" role="img" aria-label="รูปผีเสื้อจากสี่เหลี่ยม 2 รูปและครึ่งวงกลม 4 รูป">
          <!-- Left wing: center square rotated 45 deg touching (140,78) -->
          <g transform="translate(140,78)">
            <!-- Left top & bottom semicircles -->
            <path d="M -88,0 A 31.1,31.1 0 0,1 -44,-44 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
            <path d="M -44,44 A 31.1,31.1 0 0,1 -88,0 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
            <!-- Right top & bottom semicircles -->
            <path d="M 44,-44 A 31.1,31.1 0 0,1 88,0 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
            <path d="M 88,0 A 31.1,31.1 0 0,1 44,44 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
            <!-- Left & Right squares -->
            <polygon points="-88,0 -44,-44 0,0 -44,44" fill="#d1fae5" stroke="#0f172a" stroke-width="2"/>
            <polygon points="0,0 44,-44 88,0 44,44" fill="#d1fae5" stroke="#0f172a" stroke-width="2"/>
            ${txt(-44, 0, `${side}×${side}`, { fill: "#0f766e", size: 11.5 })}
            ${txt(44, 0, `${side}×${side}`, { fill: "#0f766e", size: 11.5 })}
          </g>
          ${txt(140, 144, `ด้านจัตุรัส = ${side} ซม. • เส้นผ่านศูนย์กลางครึ่งวงกลม = ${side} ซม.`, { fill: "#475569", size: 11 })}
        </svg>
      </div>`;
    }

    if (spec.type === "star_triangles") {
      // Exact 6-pointed hexagram + 3 diagonals through center
      const cx = 130, cy = 92, R = 74;
      const rIn = R / Math.sqrt(3);
      const pt = (rad, deg) => {
        const a = (deg * Math.PI) / 180;
        return [+(cx + rad * Math.cos(a)).toFixed(1), +(cy + rad * Math.sin(a)).toFixed(1)];
      };
      const tUp = [pt(R, -90), pt(R, 30), pt(R, 150)];
      const tDn = [pt(R, 90), pt(R, 210), pt(R, 330)];
      // 3 pairs of opposite inner hexagon vertices
      const h = [0, 60, 120, 180, 240, 300].map(d => pt(rIn, d));
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 260 184" width="236" height="168" role="img" aria-label="รูปดาวหกแฉกนับสามเหลี่ยม">
          <polygon points="${tUp.map(p => p.join(",")).join(" ")}" fill="rgba(13,148,136,0.08)" stroke="#0f172a" stroke-width="2"/>
          <polygon points="${tDn.map(p => p.join(",")).join(" ")}" fill="rgba(2,132,199,0.08)" stroke="#0f172a" stroke-width="2"/>
          <line x1="${h[0][0]}" y1="${h[0][1]}" x2="${h[3][0]}" y2="${h[3][1]}" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="${h[1][0]}" y1="${h[1][1]}" x2="${h[4][0]}" y2="${h[4][1]}" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="${h[2][0]}" y1="${h[2][1]}" x2="${h[5][0]}" y2="${h[5][1]}" stroke="#0f172a" stroke-width="1.6"/>
        </svg>
      </div>`;
    }

    if (spec.type === "tri_grid_3") {
      // 3-row equilateral triangle grid (9 + 3 + 1 = 13 triangles)
      const cx = 120, topY = 18, h = 42, half = 24.2;
      const rowY = (r) => topY + r * h;
      const pt = (r, i) => [+(cx + (i - r / 2) * half * 2).toFixed(1), rowY(r)];
      let lines = "";
      for (let r = 0; r <= 3; r++) {
        const a = pt(r, 0), b = pt(r, r);
        lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#0f172a" stroke-width="2"/>`;
      }
      for (let i = 0; i < 3; i++) {
        const a = pt(i, i), b = pt(3, i);
        lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#0f172a" stroke-width="2"/>`;
        const c = pt(i, 0), d = pt(3, 3 - i);
        lines += `<line x1="${c[0]}" y1="${c[1]}" x2="${d[0]}" y2="${d[1]}" stroke="#0f172a" stroke-width="2"/>`;
      }
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 240 164" width="220" height="150" role="img" aria-label="สามเหลี่ยมแบ่ง 3 ชั้น">
          <polygon points="${pt(0,0).join(",")} ${pt(3,0).join(",")} ${pt(3,3).join(",")}" fill="rgba(13,148,136,0.09)" stroke="none"/>
          ${lines}
        </svg>
      </div>`;
    }

    if (spec.type === "folded_square") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 220 176" width="206" height="164" role="img" aria-label="กระดาษจัตุรัส ABCD พับครึ่ง">
          <rect x="46" y="28" width="128" height="128" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="78" y="28" width="32" height="128" fill="#64748b" fill-opacity="0.72" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="110" y1="28" x2="110" y2="156" stroke="#0f172a" stroke-width="2"/>
          ${txt(36, 24, "A", { size: 14, fill: "#0f766e" })}
          ${txt(184, 24, "B", { size: 14, fill: "#0f766e" })}
          ${txt(184, 158, "C", { size: 14, fill: "#0f766e" })}
          ${txt(36, 158, "D", { size: 14, fill: "#0f766e" })}
        </svg>
      </div>`;
    }

    if (spec.type === "four_circles_petals") {
      const rad = spec.r || 20;
      const cx = 125, cy = 92, R = 38;
      // Centers: TL(cx-R, cy-R), TR(cx+R, cy-R), BL(cx-R, cy+R), BR(cx+R, cy+R)
      // Tangent points: P(cx, cy-R), Q(cx+R, cy), R(cx, cy+R), S(cx-R, cy)
      const P = [cx, cy - R], Q = [cx + R, cy], Rt = [cx, cy + R], S = [cx - R, cy];
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 250 186" width="236" height="175" role="img" aria-label="วงกลม 4 วงวางชิดกันมีกลีบแรเงา 4 กลีบ">
          <circle cx="${cx - R}" cy="${cy - R}" r="${R}" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="${cx + R}" cy="${cy - R}" r="${R}" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="${cx - R}" cy="${cy + R}" r="${R}" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="${cx + R}" cy="${cy + R}" r="${R}" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
          <!-- 4 shaded circular segments (petals) -->
          <path d="M ${P[0]},${P[1]} A ${R},${R} 0 0,1 ${S[0]},${S[1]} Z" fill="#94a3b8" fill-opacity="0.78" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M ${Q[0]},${Q[1]} A ${R},${R} 0 0,1 ${P[0]},${P[1]} Z" fill="#94a3b8" fill-opacity="0.78" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M ${Rt[0]},${Rt[1]} A ${R},${R} 0 0,1 ${Q[0]},${Q[1]} Z" fill="#94a3b8" fill-opacity="0.78" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M ${S[0]},${S[1]} A ${R},${R} 0 0,1 ${Rt[0]},${Rt[1]} Z" fill="#94a3b8" fill-opacity="0.78" stroke="#0f172a" stroke-width="1.3"/>
          <!-- Center dots -->
          <circle cx="${cx - R}" cy="${cy - R}" r="2.3" fill="#0f172a"/>
          <circle cx="${cx + R}" cy="${cy - R}" r="2.3" fill="#0f172a"/>
          <circle cx="${cx - R}" cy="${cy + R}" r="2.3" fill="#0f172a"/>
          <circle cx="${cx + R}" cy="${cy + R}" r="2.3" fill="#0f172a"/>
          ${txt(cx - 10, cy - R - 10, "P", { size: 13, fill: "#0f766e" })}
          ${txt(cx + R + 11, cy - 10, "Q", { size: 13, fill: "#0f766e" })}
          ${txt(cx - 10, cy + R + 12, "R", { size: 13, fill: "#0f766e" })}
          ${txt(cx - R - 11, cy - 10, "S", { size: 13, fill: "#0f766e" })}
          ${txt(cx, 178, `รัศมี r = ${rad} ซม.`, { size: 12, fill: "#475569" })}
        </svg>
      </div>`;
    }

    if (spec.type === "short_division") {
      const { d1 = 3, d2 = 2, d3 = 5, q = 68, rem = 3 } = spec;
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 210 132" width="198" height="124" role="img" aria-label="แผนผังการหารสั้น">
          ${txt(42, 22, `${d1}`, { size: 16, fill: "#0f766e" })}
          <path d="M54,10 L54,34 L126,34" fill="none" stroke="#0f172a" stroke-width="2"/>
          ${txt(84, 21, "A", { size: 16, fill: "#dc2626" })}

          ${txt(56, 52, `${d2}`, { size: 16, fill: "#0f766e" })}
          <path d="M68,40 L68,64 L138,64" fill="none" stroke="#0f172a" stroke-width="2"/>
          ${txt(96, 51, "B", { size: 16, fill: "#dc2626" })}

          ${txt(70, 82, `${d3}`, { size: 16, fill: "#0f766e" })}
          <path d="M82,70 L82,94 L152,94" fill="none" stroke="#0f172a" stroke-width="2"/>
          ${txt(108, 81, "C", { size: 16, fill: "#dc2626" })}

          <line x1="82" y1="98" x2="152" y2="98" stroke="#0f172a" stroke-width="2"/>
          ${txt(106, 114, `${q}`, { size: 16, fill: "#0369a1" })}
          ${txt(152, 114, `เศษ ${rem}`, { size: 13.5, fill: "#d97706", anchor: "start" })}
        </svg>
      </div>`;
    }

    if (spec.type === "bar_model") {
      const { labelA = "A", partsA = 3, labelB = "B", partsB = 7, highlightNote = "" } = spec;
      const maxP = Math.max(partsA, partsB, 1);
      const cellW = Math.min(28, Math.floor(190 / maxP));
      const drawRow = (label, count, y, color) => {
        let bars = "";
        for (let i = 0; i < count; i++) {
          bars += `<rect x="${68 + i * cellW}" y="${y}" width="${cellW - 2}" height="24" rx="4" fill="${color}" stroke="#0f172a" stroke-width="1.3"/>`;
        }
        return `${txt(34, y + 12, label, { size: 13, fill: "#0f172a" })}${bars}${txt(72 + count * cellW + 14, y + 12, `${count} ส่วน`, { size: 11.5, fill: "#475569", anchor: "start" })}`;
      };
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 320 ${highlightNote ? 104 : 84}" width="300" height="${highlightNote ? 98 : 78}" role="img" aria-label="Bar Model อัตราส่วน">
          ${drawRow(labelA, partsA, 14, "#99f6e4")}
          ${drawRow(labelB, partsB, 48, "#fde68a")}
          ${highlightNote ? txt(160, 90, highlightNote, { size: 12, fill: "#0f766e" }) : ""}
        </svg>
      </div>`;
    }

    if (spec.type === "compass_8") {
      const cx = 135, cy = 104, R = 64;
      const dirs = [
        { deg: 0, label: "น.", full: "เหนือ", main: true },
        { deg: 45, label: "ตอ.น", main: false },
        { deg: 90, label: "ตอ.", full: "ตะวันออก", main: true },
        { deg: 135, label: "ตอ.ต", main: false },
        { deg: 180, label: "ต.", full: "ใต้", main: true },
        { deg: 225, label: "ตต.ต", main: false },
        { deg: 270, label: "ตต.", full: "ตะวันตก", main: true },
        { deg: 315, label: "ตต.น", main: false }
      ];
      const pt = (rad, deg) => {
        const a = ((deg - 90) * Math.PI) / 180;
        return [+(cx + rad * Math.cos(a)).toFixed(1), +(cy + rad * Math.sin(a)).toFixed(1)];
      };
      let arcSvg = "";
      if (typeof spec.fromDeg === "number" && typeof spec.toDeg === "number") {
        const a1 = pt(36, spec.fromDeg);
        const a2 = pt(36, spec.toDeg);
        const diff = ((spec.toDeg - spec.fromDeg) % 360 + 360) % 360;
        const largeArc = diff > 180 ? 1 : 0;
        const pFrom = pt(R - 4, spec.fromDeg);
        const pTo = pt(R - 4, spec.toDeg);
        arcSvg = `
          <path d="M ${cx},${cy} L ${a1[0]},${a1[1]} A 36,36 0 ${largeArc},1 ${a2[0]},${a2[1]} Z" fill="rgba(234,88,12,0.22)" stroke="#ea580c" stroke-width="1.8"/>
          <line x1="${cx}" y1="${cy}" x2="${pFrom[0]}" y2="${pFrom[1]}" stroke="#0d9488" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${pTo[0]}" y2="${pTo[1]}" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="${pFrom[0]}" cy="${pFrom[1]}" r="4" fill="#0d9488"/>
          <circle cx="${pTo[0]}" cy="${pTo[1]}" r="4" fill="#ea580c"/>
        `;
      }
      const lines = dirs.map(d => {
        const p = pt(R, d.deg);
        const lblPt = pt(R + 18, d.deg);
        return `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="${d.main ? "#0f172a" : "#94a3b8"}" stroke-width="${d.main ? 2 : 1.3}" ${d.main ? "" : 'stroke-dasharray="3 3"'}/>
          ${txt(lblPt[0], lblPt[1], d.label, { size: d.main ? 12.5 : 10.5, fill: d.main ? "#0f766e" : "#475569" })}`;
      }).join("");
      const note = spec.note || "ทุกช่องติดกันห่าง 45° • ตั้งฉาก 90° • ตรงข้าม 180°";
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 270 222" width="256" height="210" role="img" aria-label="เข็มทิศ 8 ทิศ">
          <circle cx="${cx}" cy="${cy}" r="${R}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
          ${arcSvg}
          ${lines}
          <circle cx="${cx}" cy="${cy}" r="4.2" fill="#0f172a"/>
          ${txt(cx, 208, note, { size: 11.5, fill: "#0f766e" })}
        </svg>
      </div>`;
    }

    if (spec.type === "clock_timeline") {
      const start = spec.start || "22.45";
      const mid = spec.mid || "24.00";
      const end = spec.end || "02.10";
      const part1 = spec.part1 || "1 ชม. 15 นาที";
      const part2 = spec.part2 || "2 ชม. 10 นาที";
      const totalNote = spec.totalNote || "รวมเวลา = บวกสองช่วงเข้าด้วยกัน (60 นาที = 1 ชม.)";
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 320 118" width="302" height="112" role="img" aria-label="เส้นเวลาข้ามเที่ยงคืน">
          <line x1="28" y1="68" x2="292" y2="68" stroke="#0f172a" stroke-width="2.4"/>
          <path d="M 42,66 Q 100,20 160,66" fill="none" stroke="#0d9488" stroke-width="2.4"/>
          <path d="M 160,66 Q 220,20 278,66" fill="none" stroke="#ea580c" stroke-width="2.4"/>
          <circle cx="42" cy="68" r="5" fill="#0d9488"/>
          <circle cx="160" cy="68" r="5" fill="#4f46e5"/>
          <circle cx="278" cy="68" r="5" fill="#ea580c"/>
          ${txt(100, 32, part1, { size: 11.5, fill: "#0f766e" })}
          ${txt(220, 32, part2, { size: 11.5, fill: "#ea580c" })}
          ${txt(42, 85, start, { size: 12, fill: "#0f172a" })}
          ${txt(160, 85, mid, { size: 12, fill: "#4f46e5" })}
          ${txt(278, 85, end, { size: 12, fill: "#0f172a" })}
          ${txt(160, 105, totalNote, { size: 11, fill: "#475569" })}
        </svg>
      </div>`;
    }

    if (spec.type === "bar_chart") {
      const title = spec.title || "แผนภูมิแท่งเปรียบเทียบข้อมูล";
      const bars = Array.isArray(spec.bars) && spec.bars.length > 0 ? spec.bars : [
        { label: "A", val: 15, color: "#0d9488" },
        { label: "B", val: 25, color: "#0284c7" },
        { label: "C", val: 20, color: "#ea580c" }
      ];
      const maxVal = Math.max(...bars.map(b => b.val), 1);
      const baseLineY = 128;
      const chartH = 88;
      const gap = 220 / bars.length;
      const barW = Math.min(38, gap * 0.62);
      const barsSvg = bars.map((b, i) => {
        const h = Math.round((b.val / maxVal) * chartH);
        const x = 58 + i * gap + (gap - barW) / 2;
        const y = baseLineY - h;
        return `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${b.color || "#0d9488"}" stroke="#0f172a" stroke-width="1.2"/>
          ${txt(x + barW / 2, y - 10, `${b.val}`, { size: 11.5, fill: "#0f172a" })}
          ${txt(x + barW / 2, baseLineY + 14, b.label, { size: 11.5, fill: "#475569" })}`;
      }).join("");
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 158" width="286" height="150" role="img" aria-label="แผนภูมิแท่ง">
          ${txt(150, 16, title, { size: 12.5, fill: "#0f766e" })}
          <line x1="42" y1="30" x2="42" y2="${baseLineY}" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="42" y1="${baseLineY}" x2="282" y2="${baseLineY}" stroke="#0f172a" stroke-width="1.8"/>
          ${barsSvg}
        </svg>
      </div>`;
    }

    if (spec.type === "balance_scale") {
      const leftText = spec.leftText || "3x + 5";
      const rightText = spec.rightText || "26";
      const note = spec.note || "สองข้างสมดุลเท่ากัน! ทำอะไรต้องทำเหมือนกันทั้งสองข้าง";
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 132" width="286" height="126" role="img" aria-label="ตราชั่งสมการ">
          <polygon points="150,74 134,104 166,104" fill="#0d9488" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="122" y="104" width="56" height="7" rx="3" fill="#334155"/>
          <line x1="56" y1="74" x2="244" y2="74" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
          <!-- Left pan -->
          <rect x="26" y="34" width="96" height="32" rx="10" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
          <line x1="74" y1="66" x2="74" y2="74" stroke="#0f172a" stroke-width="2"/>
          ${txt(74, 50, leftText, { size: 14, fill: "#0f172a" })}
          <!-- Equal badge -->
          <circle cx="150" cy="52" r="14" fill="#fef08a" stroke="#d97706" stroke-width="2"/>
          ${txt(150, 52, "=", { size: 18, fill: "#92400e" })}
          <!-- Right pan -->
          <rect x="178" y="34" width="96" height="32" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
          <line x1="226" y1="66" x2="226" y2="74" stroke="#0f172a" stroke-width="2"/>
          ${txt(226, 50, rightText, { size: 14, fill: "#0f172a" })}
          ${txt(150, 123, note, { size: 11, fill: "#0f766e" })}
        </svg>
      </div>`;
    }

    if (spec.type === "unit_stairs") {
      const isVol = spec.mode === "volume";
      const steps = isVol
        ? [
            { label: "เกวียน", sub: "1 เกวียน = 100 ถัง", color: "#ede9fe", stroke: "#7c3aed", arrow: "× 100" },
            { label: "ถัง", sub: "1 ถัง = 20 ลิตร", color: "#e0f2fe", stroke: "#0284c7", arrow: "× 20" },
            { label: "ลิตร", sub: "1 ลิตร = 1,000 มล.", color: "#ccfbf1", stroke: "#0d9488", arrow: "× 1,000" },
            { label: "มล. / ลบ.ซม.", sub: "หน่วยเล็กสุด", color: "#fef3c7", stroke: "#d97706", arrow: "" }
          ]
        : [
            { label: "ตัน (เมตริกตัน)", sub: "1 ตัน = 1,000 กก.", color: "#ede9fe", stroke: "#7c3aed", arrow: "× 1,000" },
            { label: "กิโลกรัม (กก.)", sub: "1 กก. = 10 ขีด", color: "#e0f2fe", stroke: "#0284c7", arrow: "× 10" },
            { label: "ขีด", sub: "1 ขีด = 100 กรัม", color: "#ccfbf1", stroke: "#0d9488", arrow: "× 100" },
            { label: "กรัม (ก.)", sub: "หน่วยเล็กสุด", color: "#fef3c7", stroke: "#d97706", arrow: "" }
          ];
      const stairsSvg = steps.map((st, i) => {
        const x = 18 + i * 68;
        const y = 20 + i * 32;
        return `<rect x="${x}" y="${y}" width="102" height="28" rx="7" fill="${st.color}" stroke="${st.stroke}" stroke-width="1.7"/>
          ${txt(x + 51, y + 14, st.label, { size: 11.5, fill: "#0f172a" })}
          ${st.arrow ? txt(x + 124, y + 26, `↘ ${st.arrow}`, { size: 10, fill: "#dc2626", anchor: "start" }) : ""}`;
      }).join("");
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 326 168" width="308" height="158" role="img" aria-label="บันไดแปลงหน่วย">
          ${stairsSvg}
          ${txt(163, 156, "ลงบันได (ใหญ่→เล็ก) ใช้คูณ ×  •  ขึ้นบันได (เล็ก→ใหญ่) ใช้หาร ÷", { size: 10.5, fill: "#0f766e" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_8angles") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 320 205" width="290" height="186" role="img" aria-label="เส้นขนาน กข และ คง ถูกตัดด้วยเส้น จฉ มีมุม 1 ถึง 8">
          <line x1="28" y1="62" x2="292" y2="62" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="28,62 38,57 38,67" fill="#0f172a"/>
          <polygon points="292,62 282,57 282,67" fill="#0f172a"/>
          <line x1="28" y1="142" x2="292" y2="142" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="28,142 38,137 38,147" fill="#0f172a"/>
          <polygon points="292,142 282,137 282,147" fill="#0f172a"/>
          <line x1="94" y1="190" x2="226" y2="14" stroke="#0d9488" stroke-width="2.4"/>
          <polygon points="226,14 216,19 224,25" fill="#0d9488"/>
          <polygon points="94,190 104,185 96,179" fill="#0d9488"/>
          <circle cx="190" cy="62" r="28" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
          <circle cx="130" cy="142" r="28" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
          ${txt(56, 48, "ก", { size: 14, fill: "#0f172a" })}
          ${txt(264, 48, "ข", { size: 14, fill: "#0f172a" })}
          ${txt(56, 128, "ค", { size: 14, fill: "#0f172a" })}
          ${txt(264, 128, "ง", { size: 14, fill: "#0f172a" })}
          ${txt(234, 24, "จ", { size: 14, fill: "#0f766e" })}
          ${txt(112, 186, "ฉ", { size: 14, fill: "#0f766e" })}
          ${txt(174, 47, "1", { size: 14, fill: "#1d4ed8" })}
          ${txt(206, 47, "2", { size: 14, fill: "#dc2626" })}
          ${txt(206, 78, "3", { size: 14, fill: "#1d4ed8" })}
          ${txt(174, 78, "4", { size: 14, fill: "#dc2626" })}
          ${txt(114, 127, "5", { size: 14, fill: "#1d4ed8" })}
          ${txt(146, 127, "6", { size: 14, fill: "#dc2626" })}
          ${txt(146, 158, "7", { size: 14, fill: "#1d4ed8" })}
          ${txt(114, 158, "8", { size: 14, fill: "#dc2626" })}
        </svg>
      </div>`;
    }

    if (spec.type === "clock_face") {
      const hour = Number(spec.hour !== undefined ? spec.hour : 6);
      const minute = Number(spec.minute !== undefined ? spec.minute : 5);
      const cx = 100, cy = 100, r = 78;
      let ticks = "";
      for (let i = 0; i < 60; i++) {
        const ang = (i * 6 - 90) * Math.PI / 180;
        const isMajor = i % 5 === 0;
        const r1 = isMajor ? r - 11 : r - 6;
        ticks += `<line x1="${(cx + r1 * Math.cos(ang)).toFixed(1)}" y1="${(cy + r1 * Math.sin(ang)).toFixed(1)}" x2="${(cx + (r - 2) * Math.cos(ang)).toFixed(1)}" y2="${(cy + (r - 2) * Math.sin(ang)).toFixed(1)}" stroke="#334155" stroke-width="${isMajor ? 2.2 : 1}"/>`;
      }
      let nums = "";
      for (let n = 1; n <= 12; n++) {
        const ang = (n * 30 - 90) * Math.PI / 180;
        nums += txt((cx + 57 * Math.cos(ang)).toFixed(1), (cy + 57 * Math.sin(ang)).toFixed(1), String(n), { size: 14, fill: "#0f172a" });
      }
      const minAng = (minute * 6 - 90) * Math.PI / 180;
      const hrAng = (((hour % 12) + minute / 60) * 30 - 90) * Math.PI / 180;
      const hx = (cx + 38 * Math.cos(hrAng)).toFixed(1);
      const hy = (cy + 38 * Math.sin(hrAng)).toFixed(1);
      const mx = (cx + 56 * Math.cos(minAng)).toFixed(1);
      const my = (cy + 56 * Math.sin(minAng)).toFixed(1);
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 200 200" width="184" height="184" role="img" aria-label="หน้าปัดนาฬิกา">
          <circle cx="${cx}" cy="${cy}" r="88" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          ${ticks}
          ${nums}
          <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#0f172a" stroke-width="5.2" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#0d9488" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="${cx}" cy="${cy}" r="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="${cx}" cy="${cy}" r="2.8" fill="#0f172a"/>
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_sup_expr") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 200" width="276" height="184" role="img" aria-label="เส้นขนานที่มีมุม 5x+4 และ 3x-8">
          <line x1="90" y1="184" x2="132" y2="20" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="124,52 117,64 128,66" fill="#0f172a"/>
          <line x1="176" y1="184" x2="218" y2="20" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="210,52 203,64 214,66" fill="#0f172a"/>
          <line x1="26" y1="126" x2="274" y2="62" stroke="#0d9488" stroke-width="2.4"/>
          <path d="M 119 72 A 30 30 0 0 0 76 113" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M 164 90 A 32 32 0 0 0 187 120" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.8"/>
          ${txt(78, 86, "5x + 4", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(173, 128, "3x − 8", { size: 13.5, fill: "#dc2626", anchor: "end" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_cross_tri") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 310 215" width="286" height="198" role="img" aria-label="เส้นขนานตัดกันเป็นสามเหลี่ยม มุม 49 องศา 56 องศา และ x">
          <line x1="40" y1="48" x2="270" y2="48" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="168,48 158,42 158,54" fill="#0f172a"/>
          <line x1="30" y1="142" x2="260" y2="142" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="196,142 186,136 186,148" fill="#0f172a"/>
          <line x1="88" y1="16" x2="148" y2="196" stroke="#0d9488" stroke-width="2.2"/>
          <line x1="250" y1="48" x2="88" y2="196" stroke="#0284c7" stroke-width="2.2"/>
          <path d="M 92 142 A 38 38 0 0 1 118 106" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 111 163 A 30 30 0 0 0 139 169" fill="rgba(245,158,11,0.2)" stroke="#d97706" stroke-width="1.6"/>
          <path d="M 208 48 A 42 42 0 0 0 219 76" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
          ${txt(84, 118, "49°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(126, 184, "56°", { size: 13, fill: "#b45309" })}
          ${txt(201, 66, "x", { size: 16, fill: "#dc2626" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_reflex_v") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 185" width="276" height="170" role="img" aria-label="เส้นขนานมุมแหลม 33 องศา 43 องศา และมุมกลับ x">
          <line x1="34" y1="42" x2="266" y2="42" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="212,42 201,36 201,48" fill="#0f172a"/>
          <line x1="34" y1="142" x2="266" y2="142" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="212,142 201,136 201,148" fill="#0f172a"/>
          <polyline points="34,42 184,90 34,142" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <path d="M 102 42 A 68 68 0 0 1 99 63" fill="rgba(59,130,246,0.15)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 100 119 A 70 70 0 0 1 104 142" fill="rgba(59,130,246,0.15)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 152 80 A 34 34 0 1 1 152 101" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.8"/>
          ${txt(84, 54, "33°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(84, 130, "43°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(206, 90, "x", { size: 16, fill: "#dc2626" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_obtuse_bend") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 185" width="276" height="170" role="img" aria-label="เส้นขนานมุมป้าน 160 องศา 134 องศา และ x">
          <line x1="36" y1="44" x2="188" y2="44" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="106,44 95,38 95,50" fill="#0f172a"/>
          <line x1="36" y1="142" x2="188" y2="142" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="106,142 95,136 95,148" fill="#0f172a"/>
          <polyline points="188,44 260,84 188,142" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <path d="M 154 44 A 34 34 0 0 0 218 61" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 215 120 A 35 35 0 0 0 153 142" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 227 65 A 38 38 0 0 0 231 107" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
          ${txt(180, 68, "160°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(180, 121, "134°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(238, 86, "x", { size: 16, fill: "#dc2626" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_vert_zigzag") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 280 210" width="258" height="194" role="img" aria-label="เส้นขนานแนวตั้ง มุม 80 องศา 2x และ 140 องศา">
          <line x1="72" y1="22" x2="72" y2="122" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="208" y1="90" x2="208" y2="190" stroke="#0f172a" stroke-width="2.4"/>
          <polyline points="72,122 140,62 208,90" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <path d="M 72 82 A 40 40 0 0 1 102 95" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 114 85 A 34 34 0 0 0 171 75" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
          <path d="M 176 77 A 34 34 0 0 0 208 124" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          ${txt(92, 92, "80°", { size: 13.5, fill: "#1d4ed8" })}
          ${txt(140, 88, "2x", { size: 15, fill: "#dc2626" })}
          ${txt(186, 108, "140°", { size: 13.5, fill: "#1d4ed8" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_double_zigzag") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 195" width="276" height="180" role="img" aria-label="เส้นขนานซิกแซก 48 องศา x 60 องศา และ 130 องศา">
          <line x1="36" y1="36" x2="256" y2="36" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="150,36 139,30 139,42" fill="#0f172a"/>
          <line x1="36" y1="158" x2="222" y2="158" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="150,158 139,152 139,164" fill="#0f172a"/>
          <polyline points="256,36 170,82 262,122 222,158" fill="none" stroke="#0d9488" stroke-width="2.5"/>
          <path d="M 206 36 A 50 50 0 0 0 212 60" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 200 66 A 34 34 0 0 1 201 95" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
          <path d="M 232 109 A 33 33 0 0 0 237 144" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M 190 158 A 32 32 0 0 1 245 137" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.6"/>
          ${txt(206, 51, "48°", { size: 12.5, fill: "#1d4ed8" })}
          ${txt(196, 82, "x", { size: 15, fill: "#dc2626" })}
          ${txt(240, 122, "60°", { size: 12.5, fill: "#1d4ed8" })}
          ${txt(206, 138, "130°", { size: 12.5, fill: "#1d4ed8" })}
        </svg>
      </div>`;
    }

    if (spec.type === "parallel_alt_expr") {
      return `<div class="math-diagram-box">
        <svg viewBox="0 0 300 200" width="276" height="184" role="img" aria-label="เส้นขนานมุมแย้งภายใน 4x และ 2x+84">
          <line x1="34" y1="54" x2="264" y2="54" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="212,54 202,48 202,60" fill="#0f172a"/>
          <polygon points="222,54 212,48 212,60" fill="#0f172a"/>
          <line x1="34" y1="146" x2="264" y2="146" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="212,146 202,140 202,152" fill="#0f172a"/>
          <polygon points="222,146 212,140 212,152" fill="#0f172a"/>
          <line x1="100" y1="190" x2="176" y2="14" stroke="#0d9488" stroke-width="2.4"/>
          <path d="M 118 54 A 42 42 0 0 0 144 93" fill="rgba(59,130,246,0.14)" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M 136 107 A 42 42 0 0 1 162 146" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
          <line x1="146" y1="126" x2="180" y2="108" stroke="#dc2626" stroke-width="1.4"/>
          <polygon points="184,106 174,105 178,113" fill="#dc2626"/>
          ${txt(136, 70, "4x", { size: 15, fill: "#1d4ed8" })}
          ${txt(222, 104, "2x + 84", { size: 14, fill: "#dc2626" })}
        </svg>
      </div>`;
    }

    return "";
  }

  /* ===== Concept Visual Mini-SVG Renderer (56 Kid-Friendly Card Illustrations) ===== */
  function renderConceptVisualSvg(vis) {
    if (!vis || typeof vis !== "object") return "";
    const esc = (s) => String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    const t = (x, y, s, opts) => {
      const o = opts || {};
      return `<text x="${x}" y="${y}" font-size="${o.size || 11.5}" font-weight="${o.weight || 700}" fill="${o.fill || "#0f172a"}" text-anchor="${o.anchor || "middle"}" dominant-baseline="middle" font-family="Sarabun, Segoe UI, sans-serif">${esc(s)}</text>`;
    };
    const wrap = (inner, label, h) => `<svg viewBox="0 0 320 ${h || 98}" role="img" aria-label="${esc(label || "ภาพอธิบายหลักการ")}">
      <rect x="1" y="1" width="318" height="${(h || 98) - 2}" rx="10" fill="#f8fafc"/>
      ${inner}
    </svg>`;

    if (vis.type === "factor_pairs") {
      const pairs = Array.isArray(vis.pairs) ? vis.pairs : [[1, 12], [2, 6], [3, 4]];
      const target = vis.target !== undefined ? vis.target : 12;
      const op = vis.op || "×";
      const targetLabel = vis.targetLabel || "เลขตั้งต้น";
      const gap = Math.min(68, Math.floor(196 / Math.max(1, pairs.length)));
      const startX = 96 + (196 - (pairs.length - 1) * gap) / 2;
      const cols = pairs.map((p, i) => {
        const cx = startX + i * gap;
        return `<rect x="${cx - 21}" y="13" width="42" height="22" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
          ${t(cx, 24, p[0], { size: 12, fill: "#0f766e" })}
          ${t(cx, 43, op, { size: 10.5, fill: "#dc2626" })}
          <rect x="${cx - 21}" y="51" width="42" height="22" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          ${t(cx, 62, p[1], { size: 12, fill: "#0369a1" })}`;
      }).join("");
      return wrap(
        `<rect x="12" y="24" width="66" height="38" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
         ${t(45, 36, targetLabel, { size: 9.2, fill: "#92400e", weight: 600 })}
         ${t(45, 51, target, { size: 15, fill: "#78350f" })}
         ${t(86, 43, "=", { size: 15, fill: "#64748b" })}
         ${cols}
         ${vis.note ? `<rect x="44" y="79" width="232" height="15" rx="7.5" fill="#0f766e"/>${t(160, 86.5, vis.note, { size: 9.6, fill: "#ffffff" })}` : ""}`,
        `จับคู่ ${op} ของ ${target}`
      );
    }

    if (vis.type === "prime_chips") {
      const primes = vis.primes || [3, 5, 7, 11, 13, 17, 19, 23];
      const topRow = primes.slice(0, 4).map((n, i) => {
        const cx = 128 + i * 44;
        return `<rect x="${cx - 17}" y="14" width="34" height="26" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>${t(cx, 27, n, { size: 12.5, fill: "#0f766e" })}`;
      }).join("");
      const botRow = primes.slice(4, 8).map((n, i) => {
        const cx = 128 + i * 44;
        return `<rect x="${cx - 17}" y="46" width="34" height="26" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>${t(cx, 59, n, { size: 12.5, fill: "#0f766e" })}`;
      }).join("");
      return wrap(
        `<rect x="14" y="14" width="40" height="58" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
         ${t(34, 33, "1", { size: 16, fill: "#991b1b" })}
         <line x1="21" y1="45" x2="47" y2="21" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
         ${t(34, 57, "ไม่ใช่!", { size: 9.5, fill: "#dc2626" })}
         <rect x="61" y="14" width="44" height="58" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
         ${t(83, 30, "2", { size: 16, fill: "#92400e" })}
         ${t(83, 47, "คู่เดียว!", { size: 9, fill: "#b45309" })}
         ${t(83, 60, "⭐", { size: 10.5 })}
         ${topRow}${botRow}
         <rect x="52" y="77" width="216" height="16" rx="8" fill="#0d9488"/>
         ${t(160, 85, vis.note || "9 ตัวแรกบวกกัน = 100 พอดี!", { size: 9.8, fill: "#ffffff" })}`,
        "จำนวนเฉพาะ 9 ตัวแรก"
      );
    }

    if (vis.type === "place_value") {
      const cols = Array.isArray(vis.cols) ? vis.cols : [];
      const cw = Math.min(54, Math.floor(292 / Math.max(1, cols.length)));
      const gap = 5;
      const totalW = cols.length * cw + Math.max(0, cols.length - 1) * gap;
      const ox = (320 - totalW) / 2;
      const boxes = cols.map((c, i) => {
        const x = ox + i * (cw + gap);
        const bg = c.hi ? "#fef3c7" : c.accent ? "#ccfbf1" : c.zeroPad ? "#e0f2fe" : "#ffffff";
        const bd = c.hi ? "#d97706" : c.accent ? "#0d9488" : c.zeroPad ? "#0284c7" : "#cbd5e1";
        const vc = c.hi ? "#b45309" : c.accent ? "#0f766e" : c.zeroPad ? "#0369a1" : "#0f172a";
        return `${t(x + cw / 2, 16, c.label || "", { size: 8.6, fill: "#475569", weight: 600 })}
          <rect x="${x}" y="26" width="${cw}" height="38" rx="8" fill="${bg}" stroke="${bd}" stroke-width="${c.hi || c.accent || c.zeroPad ? 2 : 1.4}" ${c.zeroPad ? 'stroke-dasharray="3 2"' : ""}/>
          ${t(x + cw / 2, 45, c.val, { size: 15, fill: vc })}
          ${c.strike ? `<line x1="${x + 6}" y1="57" x2="${x + cw - 6}" y2="33" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>` : ""}`;
      }).join("");
      const arrowSvg = vis.arrow ? `<path d="M98,70 Q160,82 222,70" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#cvArrR)"/>` : "";
      return wrap(
        `<defs><marker id="cvArrR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker></defs>
         ${boxes}${arrowSvg}
         ${vis.note ? `<rect x="26" y="74" width="268" height="17" rx="8.5" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1"/>${t(160, 82.5, vis.note, { size: 9.8, fill: "#0369a1" })}` : ""}`,
        vis.note || "ค่าประจำหลัก"
      );
    }

    if (vis.type === "round_lens") {
      const digits = [
        { x: 26, ch: "2", bg: "#ffffff", bd: "#cbd5e1", c: "#0f172a" },
        { x: 64, ch: "6", bg: "#ccfbf1", bd: "#0d9488", c: "#0f766e" },
        { x: 112, ch: "4", bg: "#fee2e2", bd: "#dc2626", c: "#b91c1c", focus: true },
        { x: 152, ch: "9", bg: "#f1f5f9", bd: "#cbd5e1", c: "#94a3b8", strike: true },
        { x: 190, ch: "2", bg: "#f1f5f9", bd: "#cbd5e1", c: "#94a3b8", strike: true }
      ];
      const boxes = digits.map(d => `<rect x="${d.x}" y="26" width="32" height="36" rx="8" fill="${d.bg}" stroke="${d.bd}" stroke-width="${d.focus ? 2.5 : 1.5}"/>
        ${t(d.x + 16, 44, d.ch, { size: 17, fill: d.c })}
        ${d.strike ? `<line x1="${d.x + 4}" y1="56" x2="${d.x + 28}" y2="32" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>` : ""}`).join("");
      return wrap(
        `${t(128, 13, "👀 ดูแค่ตัวนี้ตัวเดียว!", { size: 10, fill: "#dc2626" })}
         <path d="M128,19 L128,25" stroke="#dc2626" stroke-width="2"/>
         ${boxes}
         ${t(104, 52, ".", { size: 24, fill: "#0f172a" })}
         ${t(187, 72, "✖ ไม่เกี่ยว!", { size: 9.2, fill: "#64748b" })}
         ${t(236, 44, "≈", { size: 18, fill: "#0d9488" })}
         <rect x="252" y="24" width="54" height="40" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
         ${t(279, 44, vis.result || "26", { size: 18, fill: "#15803d" })}
         <rect x="34" y="79" width="252" height="14" rx="7" fill="#fef3c7"/>
         ${t(160, 86, vis.note || "0–4 ปัดทิ้ง  •  5–9 ปัดขึ้น +1", { size: 9.6, fill: "#92400e" })}`,
        "ดูแค่หลักถัดไปตัวเดียวเพื่อปัดค่าประมาณ"
      );
    }

    if (vis.type === "fraction_bars") {
      const rows = Array.isArray(vis.rows) ? vis.rows : [];
      const rowH = rows.length >= 2 ? 27 : 38;
      const startY = rows.length >= 2 ? 15 : 22;
      const barsHtml = rows.map((r, ri) => {
        const y = startY + ri * (rowH + 9);
        const total = Math.max(1, r.total || 8);
        const barX = 76;
        const barW = 172;
        const segW = barW / total;
        let segs = "";
        for (let i = 0; i < total; i++) {
          const isCut = r.cut && i < r.cut;
          const isFilled = !isCut && i < (r.filled || 0) + (r.cut || 0);
          const fill = isCut ? "#e2e8f0" : isFilled ? (r.color || "#0d9488") : "#ffffff";
          segs += `<rect x="${(barX + i * segW).toFixed(1)}" y="${y}" width="${segW.toFixed(1)}" height="${rowH}" fill="${fill}" stroke="#475569" stroke-width="1"/>`;
          if (isCut) {
            segs += `<line x1="${(barX + i * segW + 2).toFixed(1)}" y1="${y + rowH - 2}" x2="${(barX + (i + 1) * segW - 2).toFixed(1)}" y2="${y + 2}" stroke="#dc2626" stroke-width="1.6"/>`;
          }
        }
        return `${t(70, y + rowH / 2, r.label || "", { size: 9.8, fill: "#0f172a", anchor: "end" })}
          ${segs}
          ${t(256, y + rowH / 2, r.note || "", { size: 9.8, fill: r.color || "#0f766e", anchor: "start" })}`;
      }).join("");
      return wrap(
        `${barsHtml}
         ${vis.footer ? `<rect x="24" y="77" width="272" height="16" rx="8" fill="#ccfbf1" stroke="#5eead4" stroke-width="1"/>${t(160, 85, vis.footer, { size: 9.6, fill: "#0f766e" })}` : ""}`,
        vis.footer || "แถบเศษส่วน"
      );
    }

    if (vis.type === "split_box") {
      return wrap(
        `<rect x="12" y="21" width="84" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
         ${t(54, 36, vis.leftTop || "จับคู่/แยก", { size: 8.8, fill: "#0369a1", weight: 600 })}
         ${t(54, 52, vis.left || "", { size: 12.2, fill: "#0c4a6e" })}
         ${t(106, 43, "→", { size: 14, fill: "#dc2626" })}
         <rect x="116" y="16" width="60" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
         ${t(146, 33, vis.partATop || "ส่วน 1", { size: 8.6, fill: "#92400e", weight: 600 })}
         ${t(146, 51, vis.partA || "", { size: 11.8, fill: "#78350f" })}
         ${t(186, 43, vis.op || "−", { size: 16, fill: "#dc2626" })}
         <rect x="196" y="16" width="54" height="54" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
         ${t(223, 33, vis.partBTop || "ส่วน 2", { size: 8.6, fill: "#9d174d", weight: 600 })}
         ${t(223, 51, vis.partB || "", { size: 11.4, fill: "#831843" })}
         ${t(259, 43, "=", { size: 14, fill: "#0f766e" })}
         <rect x="267" y="21" width="42" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
         ${t(288, 43, vis.result || "", { size: 10.8, fill: "#15803d" })}
         ${vis.note ? `<rect x="24" y="77" width="272" height="16" rx="8" fill="#0f766e"/>${t(160, 85, vis.note, { size: 9.5, fill: "#ffffff" })}` : ""}`,
        vis.note || "แยกคิดเลขง่าย"
      );
    }

    if (vis.type === "flow_steps") {
      const steps = Array.isArray(vis.steps) ? vis.steps : [];
      const n = Math.max(1, Math.min(3, steps.length));
      const bw = n === 2 ? 128 : 88;
      const gap = n === 2 ? 32 : 16;
      const ox = (320 - (n * bw + (n - 1) * gap)) / 2;
      const items = steps.slice(0, 3).map((st, i) => {
        const x = ox + i * (bw + gap);
        const bg = st.bg || (i === 0 ? "#e0f2fe" : i === 1 ? "#fef3c7" : "#dcfce7");
        const bd = st.border || (i === 0 ? "#0284c7" : i === 1 ? "#d97706" : "#16a34a");
        const cl = st.color || (i === 0 ? "#0369a1" : i === 1 ? "#92400e" : "#15803d");
        const arr = i < n - 1 ? t(x + bw + gap / 2, 41, st.arrow || "→", { size: 13.5, fill: "#dc2626" }) : "";
        return `<rect x="${x}" y="14" width="${bw}" height="52" rx="10" fill="${bg}" stroke="${bd}" stroke-width="1.8"/>
          ${st.top ? t(x + bw / 2, 28, st.top, { size: 8.8, fill: cl, weight: 600 }) : ""}
          ${t(x + bw / 2, st.top ? 46 : 40, st.main || "", { size: st.size || 10.6, fill: "#0f172a" })}
          ${arr}`;
      }).join("");
      return wrap(
        `${items}
         ${vis.footer ? `<rect x="18" y="74" width="284" height="17" rx="8.5" fill="#e2e8f0"/>${t(160, 82.5, vis.footer, { size: 9.4, fill: "#0f172a" })}` : ""}`,
        vis.footer || "ขั้นตอนวิธีคิด"
      );
    }

    if (vis.type === "bar_compare") {
      const nA = Math.max(1, vis.nA || 3);
      const nB = Math.max(1, vis.nB || 5);
      const maxN = Math.max(nA, nB);
      const barMaxW = 190;
      const cellW = barMaxW / maxN;
      const makeCells = (count, y, color) => {
        let out = "";
        for (let i = 0; i < count; i++) {
          out += `<rect x="${(82 + i * cellW).toFixed(1)}" y="${y}" width="${(cellW - 2).toFixed(1)}" height="21" rx="4" fill="${color}" stroke="#ffffff" stroke-width="1"/>`;
        }
        return out;
      };
      const gapX = 82 + Math.min(nA, nB) * cellW;
      const gapW = Math.abs(nB - nA) * cellW;
      const gapBracket = vis.badge && gapW > 12 ? `
        <line x1="${gapX.toFixed(1)}" y1="67" x2="${(gapX + gapW - 2).toFixed(1)}" y2="67" stroke="#dc2626" stroke-width="2"/>
        <line x1="${gapX.toFixed(1)}" y1="63" x2="${gapX.toFixed(1)}" y2="71" stroke="#dc2626" stroke-width="2"/>
        <line x1="${(gapX + gapW - 2).toFixed(1)}" y1="63" x2="${(gapX + gapW - 2).toFixed(1)}" y2="71" stroke="#dc2626" stroke-width="2"/>
        ${t(gapX + gapW / 2 - 1, 77, vis.badge, { size: 8.8, fill: "#dc2626" })}
      ` : vis.badge ? `${t(176, 72, vis.badge, { size: 9.2, fill: "#dc2626" })}` : "";
      return wrap(
        `${t(76, 26, vis.labelA || "A", { size: 10, fill: "#0f172a", anchor: "end" })}
         ${makeCells(nA, 15, vis.colorA || "#0d9488")}
         ${vis.valA ? t(82 + nA * cellW + 6, 26, vis.valA, { size: 9.4, fill: "#0f766e", anchor: "start" }) : ""}
         ${t(76, 54, vis.labelB || "B", { size: 10, fill: "#0f172a", anchor: "end" })}
         ${makeCells(nB, 43, vis.colorB || "#0284c7")}
         ${vis.valB ? t(82 + nB * cellW + 6, 54, vis.valB, { size: 9.4, fill: "#0369a1", anchor: "start" }) : ""}
         ${gapBracket}
         ${vis.footer ? `<rect x="20" y="79" width="280" height="15" rx="7.5" fill="#fef3c7"/>${t(160, 86.5, vis.footer, { size: 9.2, fill: "#92400e" })}` : ""}`,
        vis.footer || "เปรียบเทียบกล่องแท่ง"
      );
    }

    if (vis.type === "truck_wheels") {
      if (vis.kind === "verify") {
        return wrap(
          `<rect x="14" y="16" width="122" height="50" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
           ${t(75, 31, "🚚 สิบล้อ 5 คัน", { size: 10.6, fill: "#0369a1" })}
           ${t(75, 50, "5 × 10 = 50 ล้อ", { size: 11.2, fill: "#0f172a" })}
           ${t(148, 41, "+", { size: 17, fill: "#dc2626" })}
           <rect x="160" y="16" width="122" height="50" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
           ${t(221, 31, "🚛 หกล้อ 15 คัน", { size: 10.6, fill: "#92400e" })}
           ${t(221, 50, "15 × 6 = 90 ล้อ", { size: 11.2, fill: "#0f172a" })}
           ${t(295, 41, "✓", { size: 18, fill: "#16a34a" })}
           <rect x="34" y="74" width="252" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
           ${t(160, 83, "รวม 50 + 90 = 140 ล้อ ตรงโจทย์เป๊ะ!", { size: 10, fill: "#15803d" })}`,
          "ตรวจคำตอบล้อรถ"
        );
      }
      return wrap(
        `<rect x="12" y="14" width="96" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
         ${t(60, 29, "แกล้งสมมติหกล้อ", { size: 9, fill: "#92400e" })}
         ${t(60, 44, "20 × 6 = 120", { size: 11, fill: "#0f172a" })}
         ${t(60, 57, "(ล้อจริง 140)", { size: 8.5, fill: "#64748b" })}
         ${t(118, 40, "→", { size: 14, fill: "#dc2626" })}
         <rect x="128" y="14" width="92" height="52" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
         ${t(174, 29, "ล้อเกินมากี่ล้อ?", { size: 9, fill: "#b91c1c" })}
         ${t(174, 44, "140−120 = 20", { size: 10.6, fill: "#0f172a" })}
         ${t(174, 57, "÷ (10−6) = ÷4", { size: 8.8, fill: "#dc2626" })}
         ${t(230, 40, "=", { size: 14, fill: "#16a34a" })}
         <rect x="240" y="14" width="68" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
         ${t(274, 29, "🚚 สิบล้อ", { size: 9.2, fill: "#15803d" })}
         ${t(274, 47, "5 คัน!", { size: 12.6, fill: "#15803d" })}
         <rect x="28" y="74" width="264" height="17" rx="8.5" fill="#e0f2fe"/>
         ${t(160, 82.5, "สมมติตัวขาน้อย → จะได้คำตอบเป็นตัวขามากเสมอ!", { size: 9.6, fill: "#0369a1" })}`,
        "สมมติหัวและขา"
      );
    }

    if (vis.type === "geo_mini") {
      if (vis.kind === "parallel") {
        return wrap(
          `<line x1="20" y1="30" x2="195" y2="30" stroke="#0f172a" stroke-width="2"/>
           <line x1="20" y1="70" x2="195" y2="70" stroke="#0f172a" stroke-width="2"/>
           <polyline points="118,14 96,50 132,70" fill="none" stroke="#0d9488" stroke-width="2.2"/>
           <path d="M108,30 A14,14 0 0,0 103,40" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
           <path d="M119,70 A14,14 0 0,1 125,62" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
           ${t(86, 20, "50°", { size: 10.5, fill: "#0369a1" })}
           ${t(150, 58, "70°", { size: 10.5, fill: "#0f766e" })}
           ${t(76, 51, "x", { size: 14, fill: "#dc2626" })}
           ${t(205, 30, "L₁", { size: 9.5, anchor: "start" })}
           ${t(205, 70, "L₂", { size: 9.5, anchor: "start" })}
           <rect x="228" y="20" width="80" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
           ${t(268, 35, "มุมป้าน x =", { size: 9.4, fill: "#991b1b" })}
           ${t(268, 52, "50° + 70°", { size: 10.6, fill: "#0f172a" })}
           ${t(268, 66, "= 120°", { size: 11.2, fill: "#dc2626" })}
           ${t(160, 87, "สามเหลี่ยมมุมในรวม 180° • มุมตรง 180°", { size: 9.2, fill: "#475569" })}`,
          "มุมเส้นขนาน"
        );
      }
      if (vis.kind === "shapes") {
        return wrap(
          `<rect x="14" y="18" width="58" height="36" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
           ${t(43, 36, "ก×ย", { size: 10.5, fill: "#0f766e" })}
           ${t(43, 66, "ผืนผ้า", { size: 9.2 })}
           <polygon points="118,16 86,54 150,54" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
           ${t(118, 42, "½ฐ×ส", { size: 9.5, fill: "#0369a1" })}
           ${t(118, 66, "สามเหลี่ยม", { size: 9.2 })}
           <polygon points="176,18 214,18 228,54 162,54" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
           ${t(195, 39, "½(บ+ล)ส", { size: 8.6, fill: "#92400e" })}
           ${t(195, 66, "คางหมู", { size: 9.2 })}
           <circle cx="274" cy="36" r="20" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
           <line x1="274" y1="36" x2="294" y2="36" stroke="#dc2626" stroke-width="2"/>
           ${t(283, 29, "r", { size: 9.5, fill: "#dc2626" })}
           ${t(274, 66, "วงกลม πr²", { size: 9.2 })}
           <rect x="34" y="76" width="252" height="16" rx="8" fill="#fee2e2"/>
           ${t(160, 84, "⚠️ ให้เส้นผ่านศูนย์กลาง (d) ต้องหาร 2 หา r ก่อน!", { size: 9.3, fill: "#b91c1c" })}`,
          "สูตรพื้นที่ 4 รูปพื้นฐาน"
        );
      }
      if (vis.kind === "prism") {
        return wrap(
          `<polygon points="26,56 26,34 52,34 52,20 78,20 78,56" fill="#0d9488" stroke="#115e59" stroke-width="1.8"/>
           <polygon points="26,34 56,18 82,18 52,34" fill="#5eead4" stroke="#115e59" stroke-width="1.3"/>
           <polygon points="52,20 82,4 108,4 78,20" fill="#99f6e4" stroke="#115e59" stroke-width="1.3"/>
           <polygon points="78,20 108,4 108,40 78,56" fill="#0f766e" stroke="#115e59" stroke-width="1.5"/>
           ${t(52, 68, "พื้นที่หน้าตัด", { size: 9.4, fill: "#0f766e" })}
           ${t(102, 60, "ลึก", { size: 9.2, fill: "#0369a1" })}
           <rect x="134" y="20" width="170" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
           ${t(219, 34, "ปริมาตร = หน้าตัด × ลึก", { size: 10.6, fill: "#0369a1" })}
           ${t(219, 52, "14 × 5 = 70 ลบ.ม.", { size: 11.2, fill: "#0f172a" })}
           ${t(160, 84, "ไม่ต้องผ่ากล่องย่อย คิดหน้าด้านเดียวแล้วดึงยาวเข้าไปเลย!", { size: 9.2, fill: "#475569" })}`,
          "ปริมาตรหน้าตัดคูณความลึก"
        );
      }
      if (vis.kind === "semicircles") {
        return wrap(
          `<path d="M18,44 A15,15 0 0,1 48,44 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
           <path d="M52,44 A15,15 0 0,1 82,44 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
           <path d="M86,44 A15,15 0 0,1 116,44 Z" fill="#93c5fd" stroke="#0284c7" stroke-width="1.5"/>
           <path d="M120,44 A15,15 0 0,1 150,44 Z" fill="#93c5fd" stroke="#0284c7" stroke-width="1.5"/>
           ${t(84, 62, "ครึ่งวงกลม 4 ชิ้น", { size: 9.4, fill: "#475569" })}
           ${t(170, 40, "=", { size: 20, fill: "#0f766e" })}
           <circle cx="212" cy="39" r="19" fill="#fca5a5" stroke="#dc2626" stroke-width="1.7"/>
           <line x1="193" y1="39" x2="231" y2="39" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
           <circle cx="268" cy="39" r="19" fill="#93c5fd" stroke="#0284c7" stroke-width="1.7"/>
           <line x1="249" y1="39" x2="287" y2="39" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2"/>
           ${t(240, 66, "วงกลมเต็ม 2 วง!", { size: 9.6, fill: "#0f766e" })}
           <rect x="44" y="76" width="232" height="16" rx="8" fill="#ccfbf1"/>
           ${t(160, 84, "จับคู่ประกบกัน = คิดง่าย ไม่พลาดเรื่อง ½!", { size: 9.4, fill: "#0f766e" })}`,
          "ครึ่งวงกลม 4 ชิ้นรวมเป็น 2 วงเต็ม"
        );
      }
      if (vis.kind === "mid_series") {
        const nums = ["1.1", "1.2", "...", "1.5", "...", "1.8", "1.9"];
        const chips = nums.map((n, i) => {
          const cx = 36 + i * 41;
          const isMid = i === 3;
          return `<rect x="${cx - 17}" y="38" width="34" height="24" rx="7" fill="${isMid ? "#fef3c7" : "#e0f2fe"}" stroke="${isMid ? "#d97706" : "#0284c7"}" stroke-width="${isMid ? 2.2 : 1.3}"/>
            ${t(cx, 50, n, { size: 10, fill: isMid ? "#92400e" : "#0369a1" })}`;
        }).join("");
        return wrap(
          `<path d="M36,38 Q160,4 284,38" fill="none" stroke="#dc2626" stroke-width="1.6"/>
           <path d="M77,38 Q160,16 243,38" fill="none" stroke="#0d9488" stroke-width="1.6"/>
           ${t(160, 12, "หัว+ท้าย = 3.0", { size: 8.6, fill: "#dc2626" })}
           ${chips}
           ${t(159, 69, "▲ ตัวกลาง = 1.5", { size: 9.2, fill: "#b45309" })}
           <rect x="44" y="77" width="232" height="16" rx="8" fill="#0d9488"/>
           ${t(160, 85, "ตัวกลาง 1.5 × 9 ตัว = 13.5", { size: 9.8, fill: "#ffffff" })}`,
          "อนุกรมบวกเลขเรียงด้วยตัวกลาง"
        );
      }
      if (vis.kind === "tri_layers") {
        return wrap(
          `<polygon points="48,26 30,54 66,54" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
           ${t(48, 46, "12", { size: 10.5, fill: "#0f766e" })}
           ${t(48, 66, "เล็ก (1 ชิ้น)", { size: 9 })}
           ${t(86, 40, "+", { size: 16, fill: "#64748b" })}
           <polygon points="128,18 100,56 156,56" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
           ${t(128, 44, "6", { size: 11.5, fill: "#0369a1" })}
           ${t(128, 66, "กลาง (2–3 ชิ้น)", { size: 9 })}
           ${t(172, 40, "+", { size: 16, fill: "#64748b" })}
           <polygon points="214,12 182,58 246,58" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
           ${t(214, 43, "2", { size: 12.5, fill: "#92400e" })}
           ${t(214, 66, "ใหญ่สุด", { size: 9 })}
           ${t(259, 40, "=", { size: 16, fill: "#dc2626" })}
           <rect x="268" y="22" width="42" height="36" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
           ${t(289, 40, "20", { size: 15, fill: "#15803d" })}
           ${t(160, 84, "นับแยกขนาดทีละชั้น เล็ก → กลาง → ใหญ่ ไม่มีตกหล่น!", { size: 9.2, fill: "#475569" })}`,
          "นับสามเหลี่ยมแยกเป็นชั้น"
        );
      }
      if (vis.kind === "fold_4k") {
        const bands = [0, 1, 2, 3].map(i => `<rect x="${24 + i * 24}" y="16" width="24" height="54" fill="${i === 0 ? "#99f6e4" : "#ffffff"}" stroke="#0d9488" stroke-width="1.5"/>
          ${t(36 + i * 24, 43, "k", { size: 10.5, fill: i === 0 ? "#0f766e" : "#64748b" })}`).join("");
        return wrap(
          `${bands}
           ${t(72, 9, "ด้านทั้งหมด = 4k", { size: 9, fill: "#0f766e" })}
           ${t(129, 43, "4k", { size: 9.5, fill: "#0f766e" })}
           <rect x="150" y="16" width="156" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
           ${t(228, 30, "แถบแรเงา = k × 4k", { size: 9.8, fill: "#92400e" })}
           ${t(228, 45, "รอบรูป = 10k = 75", { size: 10.2, fill: "#0f172a" })}
           ${t(228, 59, "ด้าน = 30 → พ.ท. 900", { size: 9.8, fill: "#0f766e" })}
           ${t(160, 84, "พับครึ่ง 2 ครั้ง = 4 ช่อง → ตั้ง 4k หนีเศษส่วน!", { size: 9.4, fill: "#475569" })}`,
          "พับครึ่ง 2 ครั้งตั้งด้าน 4k"
        );
      }
      if (vis.kind === "petal_114") {
        return wrap(
          `<path d="M24,60 L24,20 A40,40 0 0,1 64,60 Z" fill="#99f6e4" stroke="#0d9488" stroke-width="1.8"/>
           ${t(44, 70, "¼ วงกลม", { size: 9 })}
           ${t(78, 42, "−", { size: 18, fill: "#dc2626" })}
           <polygon points="94,60 94,20 134,60" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
           ${t(114, 70, "สามเหลี่ยม", { size: 9 })}
           ${t(148, 42, "=", { size: 18, fill: "#0f766e" })}
           <path d="M164,60 Q164,20 204,20 Q204,60 164,60 Z" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.8"/>
           ${t(184, 70, "1 กลีบ", { size: 9, fill: "#6d28d9" })}
           <rect x="218" y="20" width="90" height="46" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
           ${t(263, 35, "คูณ 4 กลีบ =", { size: 9.3, fill: "#6d28d9" })}
           ${t(263, 52, "1.14 × r²", { size: 12, fill: "#5b21b6" })}
           <rect x="34" y="77" width="252" height="15" rx="7.5" fill="#ede9fe"/>
           ${t(160, 84.5, "คู่แฝด: ช่องว่างตรงกลาง = 0.86 × r²", { size: 9.4, fill: "#5b21b6" })}`,
          "ที่มาสูตร 4 กลีบ 1.14 r กำลังสอง"
        );
      }
      if (vis.kind === "pie_360") {
        return wrap(
          `<circle cx="62" cy="48" r="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
           <path d="M62,48 L62,14 A34,34 0 1,1 62,82 Z" fill="#0d9488" stroke="#ffffff" stroke-width="1.4"/>
           <path d="M62,48 L28,48 A34,34 0 0,1 62,14 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="1.4"/>
           ${t(77, 48, "50%", { size: 10, fill: "#ffffff" })}
           ${t(47, 34, "25%", { size: 8.8, fill: "#ffffff" })}
           ${t(48, 62, "25%", { size: 8.8, fill: "#0369a1" })}
           <rect x="116" y="16" width="188" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
           ${t(210, 29, "ทั้งวงกลม = 100% = 360°", { size: 10.2, fill: "#0f766e" })}
           ${t(210, 46, "50% = 180°  •  25% = 90°", { size: 9.8, fill: "#0f172a" })}
           ${t(210, 62, "10% = 36°  •  1% = 3.6°", { size: 9.8, fill: "#0369a1" })}`,
          "แผนภูมิวงกลม 100% = 360 องศา"
        );
      }
      if (vis.kind === "ineq_line") {
        return wrap(
          `<line x1="22" y1="30" x2="152" y2="30" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/>
           <circle cx="152" cy="30" r="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
           ${t(152, 16, "6 (ไม่รวม)", { size: 9, fill: "#dc2626" })}
           ${t(236, 26, "x < 6", { size: 11.5, fill: "#dc2626" })}
           ${t(236, 40, "เต็มมากสุด = 5", { size: 9.5, fill: "#475569" })}
           <line x1="22" y1="68" x2="152" y2="68" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
           <circle cx="152" cy="68" r="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
           ${t(152, 54, "6 (รวมด้วย!)", { size: 9, fill: "#0369a1" })}
           ${t(236, 63, "x ≤ 6", { size: 11.5, fill: "#0369a1" })}
           ${t(236, 77, "เต็มมากสุด = 6", { size: 9.5, fill: "#475569" })}
           ${t(160, 90, "วงกลมโปร่ง ○ ไม่มีขีด  •  วงกลมทึบ ● มีขีดรวมเลขนั้น!", { size: 9, fill: "#0f766e" })}`,
          "เส้นจำนวนอสมการรวมและไม่รวม"
        );
      }
    }

    if (vis.type === "compass_mini") {
      if (vis.kind === "eight_dir") {
        const cx = 74, cy = 48, r = 30;
        let spokes = "";
        for (let i = 0; i < 8; i++) {
          const ang = (i * 45 - 90) * Math.PI / 180;
          const x2 = cx + Math.cos(ang) * r;
          const y2 = cy + Math.sin(ang) * r;
          spokes += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 === 0 ? "#0d9488" : "#94a3b8"}" stroke-width="${i % 2 === 0 ? 2 : 1.3}"/>`;
        }
        return wrap(
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
           <path d="M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0,1 ${(cx + r * Math.cos(-Math.PI / 4)).toFixed(1)},${(cy + r * Math.sin(-Math.PI / 4)).toFixed(1)} Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
           ${spokes}
           ${t(cx, 11, "น.", { size: 9.5, fill: "#dc2626" })}
           ${t(cx, 85, "ต.", { size: 9 })}
           ${t(112, 48, "ตอ.", { size: 9 })}
           ${t(34, 48, "ตต.", { size: 9 })}
           <rect x="136" y="18" width="168" height="60" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.7"/>
           ${t(220, 34, "เค้ก 8 ชิ้นเท่ากัน (360° ÷ 8)", { size: 9.8, fill: "#92400e" })}
           ${t(220, 51, "1 ช่อง = 45°", { size: 12, fill: "#b45309" })}
           ${t(220, 66, "2 ช่อง = 90° (มุมฉาก)", { size: 9.6, fill: "#0f766e" })}`,
          "เข็มทิศ 8 ทิศ ช่องละ 45 องศา"
        );
      }
      if (vis.kind === "spin") {
        return wrap(
          `<rect x="14" y="15" width="138" height="66" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.7"/>
           ${t(83, 28, "ตามเข็มนาฬิกา (วนขวา)", { size: 9.8, fill: "#0f766e" })}
           <path d="M52,55 A24,24 0 1,1 114,55" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round"/>
           ${t(115, 58, "▼", { size: 10, fill: "#0f766e" })}
           ${t(83, 66, "น. → ตอ. → ต. → ตต.", { size: 9.2, fill: "#0f172a" })}
           <rect x="168" y="15" width="138" height="66" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.7"/>
           ${t(237, 28, "ทวนเข็มนาฬิกา (วนซ้าย)", { size: 9.8, fill: "#0369a1" })}
           <path d="M268,55 A24,24 0 1,0 206,55" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>
           ${t(205, 58, "▼", { size: 10, fill: "#0284c7" })}
           ${t(237, 66, "น. → ตต. → ต. → ตอ.", { size: 9.2, fill: "#0f172a" })}`,
          "ตามเข็มและทวนเข็มนาฬิกา"
        );
      }
      if (vis.kind === "opposite") {
        return wrap(
          `<rect x="16" y="18" width="128" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
           ${t(80, 36, "เหนือ  ↔  ใต้", { size: 11, fill: "#dc2626" })}
           ${t(80, 58, "ออก  ↔  ตก", { size: 11, fill: "#0284c7" })}
           <rect x="158" y="18" width="146" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.7"/>
           ${t(231, 32, "ถาม: A อยู่ทิศใด 'ของ B' ?", { size: 9.4, fill: "#92400e" })}
           ${t(231, 50, "📍 ไปยืนที่จุด B", { size: 10.6, fill: "#0f172a" })}
           ${t(231, 66, "แล้วหันหน้ามองไปหา A!", { size: 9.4, fill: "#0f766e" })}`,
          "ทิศตรงข้ามและจุดยืนของ"
        );
      }
      if (vis.kind === "scale_zeros") {
        return wrap(
          `<rect x="16" y="18" width="184" height="44" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
           ${t(46, 40, "1 :", { size: 15, fill: "#0369a1" })}
           ${t(80, 40, "4", { size: 18, fill: "#0f766e" })}
           ${t(142, 40, "00,000", { size: 17, fill: "#dc2626" })}
           <line x1="100" y1="53" x2="184" y2="27" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
           ${t(142, 69, "ตัดศูนย์ 5 ตัว!", { size: 9.2, fill: "#dc2626" })}
           ${t(214, 40, "=", { size: 18, fill: "#0f766e" })}
           <rect x="228" y="18" width="76" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
           ${t(266, 40, "4 กม.", { size: 15, fill: "#15803d" })}
           ${t(160, 85, "เพราะ 1 กม. = 100,000 ซม. (ศูนย์ 5 ตัว!)", { size: 9.4, fill: "#475569" })}`,
          "มาตราส่วนตัดศูนย์ 5 ตัวเป็นกิโลเมตร"
        );
      }
    }

    if (vis.type === "clock_mini") {
      if (vis.kind === "base60") {
        return wrap(
          `<rect x="16" y="17" width="84" height="46" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
           ${t(58, 32, "12.00 น.", { size: 11.2, fill: "#991b1b" })}
           ${t(58, 49, "ยืม 1 ชม.", { size: 9, fill: "#dc2626" })}
           ${t(110, 40, "→", { size: 14, fill: "#0f766e" })}
           <rect x="120" y="17" width="96" height="46" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
           ${t(168, 32, "11 ชม. 60 น.", { size: 10.6, fill: "#0f766e" })}
           ${t(168, 49, "(ไม่ใช่ 100 น.!)", { size: 8.8, fill: "#dc2626" })}
           ${t(226, 40, "−", { size: 14, fill: "#64748b" })}
           <rect x="236" y="17" width="70" height="46" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
           ${t(271, 32, "09.25", { size: 9.8, fill: "#475569" })}
           ${t(271, 49, "= 2.35", { size: 11, fill: "#15803d" })}
           <rect x="34" y="74" width="252" height="16" rx="8" fill="#fef3c7"/>
           ${t(160, 82, "⏰ เวลาเป็นฐาน 60: ครบ 60 นาที = ทด 1 ชั่วโมง!", { size: 9.4, fill: "#92400e" })}`,
          "ทดและยืมเวลาทีละ 60 นาที"
        );
      }
      if (vis.kind === "midnight") {
        return wrap(
          `<line x1="34" y1="45" x2="286" y2="45" stroke="#0f172a" stroke-width="3"/>
           <circle cx="44" cy="45" r="7" fill="#0d9488"/>
           <rect x="131" y="29" width="58" height="30" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
           ${t(160, 44, "24.00 น.", { size: 10, fill: "#92400e" })}
           <circle cx="276" cy="45" r="7" fill="#0284c7"/>
           ${t(44, 65, "22.45 น.", { size: 9.6, fill: "#0f766e" })}
           ${t(276, 65, "02.10 น.", { size: 9.6, fill: "#0369a1" })}
           <path d="M51,38 Q88,16 128,32" fill="none" stroke="#0d9488" stroke-width="2"/>
           <path d="M192,32 Q232,16 269,38" fill="none" stroke="#0284c7" stroke-width="2"/>
           ${t(90, 17, "1 ชม. 15 น.", { size: 9.6, fill: "#0f766e" })}
           ${t(230, 17, "2 ชม. 10 น.", { size: 9.6, fill: "#0369a1" })}
           <rect x="44" y="75" width="232" height="17" rx="8.5" fill="#dcfce7"/>
           ${t(160, 83.5, "รวม 2 ท่อน = 3 ชม. 25 นาที (205 นาที)", { size: 9.5, fill: "#15803d" })}`,
          "แบ่งเวลาข้ามเที่ยงคืนที่ 24.00 น."
        );
      }
    }

    return "";
  }

  global.MQ_ART = {
    CHIBI_SKINS,
    CHIBI_BASES,
    AVATAR_SHOP_CATS,
    AVATAR_SHOP_ITEMS,
    getRarityClass,
    defaultAvatarConfig,
    normalizeAvatarConfig,
    renderChibiAvatarSvg,
    renderPosterLightbulbSvg,
    renderPosterPencilSvg,
    renderPosterKidSvg,
    renderPraiseMascotSvg,
    renderMathSvg,
    renderConceptVisualSvg
  };
})(window);
