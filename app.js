/* =========================================================================
   EUGENE'S 50s CHRISTMAS CARD & GRIDIRON TRIVIA — V3 ENGINE
   - Cover, Letter, Hub, Results & 19-Code Debug Modal preserved
   - Trivia Screen upgraded to V7 Reference Layout + 6 Overhead Aimed Spotlights
   - SVG C9 Border Christmas Lights + Glass Shard Physics strung all over Hub & Cards
   - Spoiler-Safe Dynamic Music Singer Swapping preserved
   ========================================================================= */
(() => {
  "use strict";

  const STORAGE_KEY = "eugene_christmas_trivia_v2";
  const LEGACY_STORAGE_KEY = "eugene_christmas_trivia_v1";
  const QUESTIONS_PER_ROUND = 20;
  const PASS_SCORE = 14;
  const TRIPLE_TIME_POINTS = 3;
  const LETTERS = ["A", "B", "C", "D"];

  /* -----------------------------------------------------------------------
     CATEGORY ROSTER (8 SINGLE-CATEGORY TRACKS, 50 QUESTIONS EACH)
     ----------------------------------------------------------------------- */
  const TRACKS = [
    {
      id: "50s-easy",
      group: "music",
      stage: "50s",
      tier: "easy",
      tierLabel: "Easy",
      title: "'50s Gold — Easy",
      subtitle: "Elvis, Chuck Berry & Doo-Wop Classics",
      logo: "images/logos/50s-gold.png",
      backdrop: "images/backdrops/bg-stage-50s.svg",
      accent: "#2ecc71",
      accentDark: "#1c8c4c",
      glow: "rgba(46, 204, 113, 0.52)",
      bg1: "#2f2414",
      bg2: "#161009",
      lightBtn: false,
      sprites: [
        { file: "chuck-berry", name: "Chuck Berry" },
        { file: "fats-domino", name: "Fats Domino" },
        { file: "bo-diddley", name: "Bo Diddley" },
        { file: "doowop-lead", name: "Sam Cooke" }
      ]
    },
    {
      id: "50s-medium",
      group: "music",
      stage: "50s",
      tier: "medium",
      tierLabel: "Medium",
      title: "'50s Gold — Medium",
      subtitle: "Sun Records, Jukebox Hits & Rockabilly",
      logo: "images/logos/50s-gold.png",
      backdrop: "images/backdrops/bg-stage-50s.svg",
      accent: "#e6b84c",
      accentDark: "#ad7d1f",
      glow: "rgba(230, 184, 76, 0.55)",
      bg1: "#3d2514",
      bg2: "#180f08",
      lightBtn: false,
      sprites: [
        { file: "fats-domino", name: "Fats Domino" },
        { file: "doowop-lead", name: "Sam Cooke" },
        { file: "chuck-berry", name: "Chuck Berry" },
        { file: "bo-diddley", name: "Bo Diddley" }
      ]
    },
    {
      id: "50s-hard",
      group: "music",
      stage: "50s",
      tier: "hard",
      tierLabel: "Hard",
      title: "'50s Gold — Hard",
      subtitle: "Deep Cuts, Studio Legends & Songwriters",
      logo: "images/logos/50s-gold.png",
      backdrop: "images/backdrops/bg-stage-50s.svg",
      accent: "#e24d3b",
      accentDark: "#a62b1f",
      glow: "rgba(226, 77, 59, 0.55)",
      bg1: "#451918",
      bg2: "#1a0a0a",
      lightBtn: true,
      sprites: [
        { file: "bo-diddley", name: "Bo Diddley" },
        { file: "ray-charles", name: "Ray Charles" },
        { file: "chuck-berry", name: "Chuck Berry" },
        { file: "fats-domino", name: "Fats Domino" }
      ]
    },
    {
      id: "60s-easy",
      group: "music",
      stage: "60s",
      tier: "easy",
      tierLabel: "Easy",
      title: "'60s Gold — Easy",
      subtitle: "Beatles, Motown & Classic Soul Hits",
      logo: "images/logos/60s-gold.png",
      backdrop: "images/backdrops/bg-stage-60s.svg",
      accent: "#c8df32",
      accentDark: "#8da114",
      glow: "rgba(200, 223, 50, 0.55)",
      bg1: "#291838",
      bg2: "#130a1a",
      lightBtn: false,
      sprites: [
        { file: "diana-ross", name: "Diana Ross" },
        { file: "aretha-franklin", name: "Aretha Franklin" },
        { file: "james-brown", name: "James Brown" },
        { file: "stevie-wonder", name: "Stevie Wonder" }
      ]
    },
    {
      id: "60s-medium",
      group: "music",
      stage: "60s",
      tier: "medium",
      tierLabel: "Medium",
      title: "'60s Gold — Medium",
      subtitle: "British Invasion, Stax Soul & Garage Rock",
      logo: "images/logos/60s-gold.png",
      backdrop: "images/backdrops/bg-stage-60s.svg",
      accent: "#f4b938",
      accentDark: "#b88212",
      glow: "rgba(244, 185, 56, 0.55)",
      bg1: "#3e1740",
      bg2: "#170b1c",
      lightBtn: false,
      sprites: [
        { file: "aretha-franklin", name: "Aretha Franklin" },
        { file: "james-brown", name: "James Brown" },
        { file: "stevie-wonder", name: "Stevie Wonder" },
        { file: "diana-ross", name: "Diana Ross" }
      ]
    },
    {
      id: "60s-hard",
      group: "music",
      stage: "60s",
      tier: "hard",
      tierLabel: "Hard",
      title: "'60s Gold — Hard",
      subtitle: "Wrecking Crew, Funk Brothers & Rare Gems",
      logo: "images/logos/60s-gold.png",
      backdrop: "images/backdrops/bg-stage-60s.svg",
      accent: "#e24d3b",
      accentDark: "#a62b1f",
      glow: "rgba(226, 77, 59, 0.55)",
      bg1: "#45142b",
      bg2: "#190812",
      lightBtn: true,
      sprites: [
        { file: "james-brown", name: "James Brown" },
        { file: "stevie-wonder", name: "Stevie Wonder" },
        { file: "ray-charles", name: "Ray Charles" },
        { file: "diana-ross", name: "Diana Ross" }
      ]
    },
    {
      id: "60s-70s-nfl",
      group: "nfl",
      stage: "nfl",
      title: "60s–70s NFL",
      subtitle: "Lombardi, Namath, Steel Curtain & Sweetness",
      logo: "images/logos/nfl-shield.png",
      backdrop: "images/backdrops/bg-field-nfl.svg",
      accent: "#f4b938",
      accentDark: "#b88212",
      glow: "rgba(244, 185, 56, 0.55)",
      bg1: "#2d2614",
      bg2: "#141109",
      lightBtn: false,
      sprites: [
        { file: "joe-namath", name: "Joe Namath #12" },
        { file: "terry-bradshaw", name: "Terry Bradshaw #12" },
        { file: "walter-payton", name: "Walter Payton #34" }
      ]
    },
    {
      id: "80s-nfl",
      group: "nfl",
      stage: "nfl",
      title: "1980s NFL",
      subtitle: "Joe Cool, LT & The '85 Bears",
      logo: "images/logos/nfl-shield.png",
      backdrop: "images/backdrops/bg-field-nfl.svg",
      accent: "#d9363e",
      accentDark: "#961820",
      glow: "rgba(217, 54, 62, 0.55)",
      bg1: "#36141a",
      bg2: "#160a0d",
      lightBtn: true,
      sprites: [
        { file: "joe-montana", name: "Joe Montana #16" },
        { file: "lawrence-taylor", name: "Lawrence Taylor #56" }
      ]
    },
    {
      id: "90s-nfl",
      group: "nfl",
      stage: "nfl",
      title: "1990s NFL",
      subtitle: "Favre, Barry Sanders & 90s Dynasties",
      logo: "images/logos/nfl-shield.png",
      backdrop: "images/backdrops/bg-field-nfl.svg",
      accent: "#3ba4e8",
      accentDark: "#1c6ca1",
      glow: "rgba(59, 164, 232, 0.55)",
      bg1: "#13293f",
      bg2: "#0a1420",
      lightBtn: true,
      sprites: [
        { file: "brett-favre", name: "Brett Favre #4" },
        { file: "barry-sanders", name: "Barry Sanders #20" }
      ]
    },
    {
      id: "broncos",
      group: "nfl",
      stage: "broncos",
      title: "Denver Broncos",
      subtitle: "Orange Crush, Mile High & Super Bowl Glory",
      logo: "images/logos/broncos-classic.png",
      backdrop: "images/backdrops/bg-field-broncos.svg",
      accent: "#fb4f14",
      accentDark: "#b83106",
      glow: "rgba(251, 79, 20, 0.6)",
      bg1: "#0c2547",
      bg2: "#071326",
      lightBtn: true,
      sprites: [
        { file: "terrell-davis", name: "Terrell Davis #30" },
        { file: "shannon-sharpe", name: "Shannon Sharpe #84" },
        { file: "peyton-manning", name: "Peyton Manning #18" },
        { file: "von-miller", name: "Von Miller #58" },
        { file: "champ-bailey", name: "Champ Bailey #24" },
        { file: "rod-smith", name: "Rod Smith #80" },
        { file: "randy-gradishar", name: "Randy Gradishar #53" },
        { file: "steve-atwater", name: "Steve Atwater #27" }
      ]
    }
  ];

  /* -----------------------------------------------------------------------
     MUSIC SINGER SPRITE REGISTRY (SPOILER-SAFE DYNAMIC STAGE SWAPPING)
     ----------------------------------------------------------------------- */
  const MUSIC_SINGER_SPRITES = {
    "nat-king-cole":    { file: "crooner-tux",     name: "Nat King Cole",    available: true,  keywords: ["nat king cole", "king cole"] },
    "ella-fitzgerald":  { file: "ella-fitzgerald", name: "Ella Fitzgerald",  available: true,  keywords: ["ella fitzgerald"] },
    "mahalia-jackson":  { file: "mahalia-jackson", name: "Mahalia Jackson",  available: true,  keywords: ["mahalia jackson"] },
    "ray-charles":      { file: "ray-charles",     name: "Ray Charles",      available: true,  keywords: ["ray charles"] },
    "fats-domino":      { file: "fats-domino",     name: "Fats Domino",      available: true,  keywords: ["fats domino"] },
    "sam-cooke":        { file: "doowop-lead",     name: "Sam Cooke",        available: true,  keywords: ["sam cooke"] },
    "chuck-berry":      { file: "chuck-berry",     name: "Chuck Berry",      available: true,  keywords: ["chuck berry"] },
    "bo-diddley":       { file: "bo-diddley",      name: "Bo Diddley",       available: true,  keywords: ["bo diddley"] },
    "diana-ross":       { file: "diana-ross",      name: "Diana Ross",       available: true,  keywords: ["diana ross", "the supremes"] },
    "aretha-franklin":  { file: "aretha-franklin", name: "Aretha Franklin",  available: true,  keywords: ["aretha franklin"] },
    "james-brown":      { file: "james-brown",     name: "James Brown",      available: true,  keywords: ["james brown"] },
    "stevie-wonder":    { file: "stevie-wonder",   name: "Stevie Wonder",    available: true,  keywords: ["stevie wonder"] },

    // Future drop-in slots (keep existing sprite on screen until PNG is dropped in & flipped true)
    "glenn-miller":     { file: "glenn-miller",    name: "Glenn Miller",     available: false, keywords: ["glenn miller"] },
    "frank-sinatra":    { file: "frank-sinatra",   name: "Frank Sinatra",    available: false, keywords: ["frank sinatra"] },
    "bing-crosby":      { file: "bing-crosby",     name: "Bing Crosby",      available: false, keywords: ["bing crosby"] },
    "louis-armstrong":  { file: "louis-armstrong", name: "Louis Armstrong",  available: false, keywords: ["louis armstrong"] },
    "billie-holiday":   { file: "billie-holiday",  name: "Billie Holiday",   available: false, keywords: ["billie holiday"] },
    "elvis-presley":    { file: "elvis-presley",   name: "Elvis Presley",    available: false, keywords: ["elvis presley", "elvis"] },
    "little-richard":   { file: "little-richard",  name: "Little Richard",   available: false, keywords: ["little richard"] },
    "buddy-holly":      { file: "buddy-holly",     name: "Buddy Holly",      available: false, keywords: ["buddy holly"] },
    "jerry-lee-lewis":  { file: "jerry-lee-lewis", name: "Jerry Lee Lewis",  available: false, keywords: ["jerry lee lewis"] },
    "johnny-cash":      { file: "johnny-cash",     name: "Johnny Cash",      available: false, keywords: ["johnny cash"] },
    "dion":             { file: "dion",            name: "Dion",             available: false, keywords: ["dion and the belmonts", "dion hit", "dion dimucci"] },
    "dean-martin":      { file: "dean-martin",     name: "Dean Martin",      available: false, keywords: ["dean martin"] },
    "bobby-darin":      { file: "bobby-darin",     name: "Bobby Darin",      available: false, keywords: ["bobby darin"] },
    "the-beatles":      { file: "the-beatles",     name: "The Beatles",      available: false, keywords: ["the beatles", "beatles"] },
    "rolling-stones":   { file: "rolling-stones",  name: "Rolling Stones",   available: false, keywords: ["rolling stones"] },
    "beach-boys":       { file: "beach-boys",      name: "The Beach Boys",   available: false, keywords: ["beach boys"] },
    "marvin-gaye":      { file: "marvin-gaye",     name: "Marvin Gaye",      available: false, keywords: ["marvin gaye"] },
    "otis-redding":     { file: "otis-redding",    name: "Otis Redding",     available: false, keywords: ["otis redding"] },
    "roy-orbison":      { file: "roy-orbison",     name: "Roy Orbison",      available: false, keywords: ["roy orbison"] }
  };

  /* -----------------------------------------------------------------------
     PERSISTENT STATE (localStorage)
     ----------------------------------------------------------------------- */
  function defaultSave() {
    return {
      cardOpened: false,
      scores: {},
      cleared: {},
      seen: {},
      champShown: false,
      onFire: false,
      prefs: {
        snow: true,
        lights: true,
        sound: true
      }
    };
  }

  let save = loadSave();
  let isHeatingUp = false;
  let lightsShattered = false;
  let cheatInfiniteLifelines = false;

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...defaultSave(),
          ...parsed,
          prefs: { ...defaultSave().prefs, ...(parsed.prefs || {}) }
        };
      }
      // Migrate any existing v1 progress cleanly onto the new 10-track IDs
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const old = JSON.parse(legacyRaw);
        const migrated = defaultSave();
        const keyMap = {
          "50s-music": "50s-easy",
          "60s-music": "60s-easy",
          "70s-nfl": "60s-70s-nfl",
          "80s-nfl": "80s-nfl",
          "90s-nfl": "90s-nfl",
          "broncos": "broncos"
        };
        for (const [oldKey, newKey] of Object.entries(keyMap)) {
          if (old.scores && old.scores[oldKey] !== undefined) migrated.scores[newKey] = old.scores[oldKey];
          if (old.cleared && old.cleared[oldKey]) migrated.cleared[newKey] = true;
        }
        migrated.prefs = { ...migrated.prefs, ...(old.prefs || {}) };
        migrated.cardOpened = Boolean(old.cardOpened);
        return migrated;
      }
      return defaultSave();
    } catch {
      return defaultSave();
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {}
  }

  /* -----------------------------------------------------------------------
     WEB AUDIO SYNTHESIZER SFX (WITH GLASS SHATTER & POWER CHORDS)
     ----------------------------------------------------------------------- */
  let audioCtx = null;
  function getAudio(forcePlay = false) {
    if (!save.prefs.sound && !forcePlay) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = "sine", vol = 0.12, delay = 0, forcePlay = false) {
    const ctx = getAudio(forcePlay);
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  const SFX = {
    click() {
      playTone(520, 0.06, "triangle", 0.08);
    },
    correct(streak = 1) {
      const base = 440 + Math.min(streak, 6) * 40;
      playTone(base, 0.12, "triangle", 0.12, 0);
      playTone(base * 1.25, 0.18, "triangle", 0.13, 0.08);
    },
    tripleHit() {
      [220, 277.18, 329.63, 440, 659.25].forEach((f, i) => {
        playTone(f, 0.34, "sawtooth", 0.055, i * 0.03);
      });
    },
    wrong() {
      playTone(210, 0.18, "sawtooth", 0.09, 0);
      playTone(155, 0.28, "sawtooth", 0.09, 0.14);
    },
    lifeline() {
      playTone(620, 0.1, "sine", 0.11, 0);
      playTone(880, 0.14, "sine", 0.11, 0.07);
    },
    restore() {
      [659.25, 880, 1174.66].forEach((f, i) => playTone(f, 0.14, "triangle", 0.11, i * 0.07));
    },
    win() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, 0.24, "triangle", 0.14, i * 0.1);
      });
    },
    fail() {
      [311, 293, 277, 246].forEach((f, i) => {
        playTone(f, 0.26, "sawtooth", 0.08, i * 0.18);
      });
    },
    shatter(forcePlay = false) {
      const ctx = getAudio(forcePlay);
      if (!ctx) return;
      const now = ctx.currentTime;
      for (let p = 0; p < 3; p++) {
        const start = now + p * 0.08;
        const dur = 0.055;
        const sampleCount = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < sampleCount; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.28));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1900 + p * 450, start);
        filter.Q.setValueAtTime(1.1, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.2, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(start);
        src.stop(start + dur);
      }
      [2650, 3420, 4180, 2980, 4760].forEach((freq, idx) => {
        playTone(freq, 0.08, idx % 2 === 0 ? "triangle" : "sine", 0.045, 0.03 + idx * 0.04, forcePlay);
      });
    }
  };

  /* -----------------------------------------------------------------------
     TOAST NOTIFICATIONS
     ----------------------------------------------------------------------- */
  function showToast(msg) {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.28s ease";
      setTimeout(() => el.remove(), 300);
    }, 2700);
  }

  /* -----------------------------------------------------------------------
     SPRITE ANIMATOR (960x480 = 8 COLS x 4 ROWS)
     Row 0: Idle | Row 1: Action/Perform | Row 2: Celebrate | Row 3: Walk
     ----------------------------------------------------------------------- */
  const ANIM_ROW = { idle: 0, perform: 1, celebrate: 2, walk: 3 };
  let spriteFrame = 0;

  function applySprite(el, spriteName, anim = "idle") {
    if (!el) return;
    el.dataset.sprite = spriteName;
    el.dataset.anim = anim;
    el.style.backgroundImage = `url("images/sprites/${spriteName}.png")`;
    updateSpriteEl(el);
  }

  function updateSpriteEl(el) {
    const anim = el.dataset.anim || "idle";
    const row = ANIM_ROW[anim] ?? 0;
    const col = spriteFrame % 8;
    const posX = (col / 7) * 100;
    const posY = (row / 3) * 100;
    el.style.backgroundPosition = `${posX}% ${posY}%`;
  }

  function initStaticSprites() {
    document.querySelectorAll(".sprite-actor[data-sprite]").forEach((el) => {
      el.style.backgroundImage = `url("images/sprites/${el.dataset.sprite}.png")`;
      updateSpriteEl(el);
    });
  }

  setInterval(() => {
    spriteFrame = (spriteFrame + 1) % 8;
    document.querySelectorAll(".sprite-actor[data-sprite]").forEach(updateSpriteEl);
  }, 135);

  /* -----------------------------------------------------------------------
     SVG BORDER C9 CHRISTMAS LIGHTS ENGINE (FROM V7 REFERENCE)
     Strung all over the Main Menu (.hub-hero + all 8 .track-cards),
     plus .vintage-card (Cover/Letter/Results) & .question-card (Trivia)!
     ----------------------------------------------------------------------- */
  let xmasLightsEngine = null;

  function shouldShowChristmasLights() {
    return Boolean(save.prefs.lights);
  }

  function syncLightsState() {
    let state = "on";
    const shatteringNow = Boolean(xmasLightsEngine && xmasLightsEngine.isShatteringNow());
    if (lightsShattered && !shatteringNow) state = "shattered";
    else if (isHeatingUp) state = "heating";
    else if (save.onFire) state = "fire-intact";
    document.body.setAttribute("data-lights-state", state);
    updateStageHeatLights();
  }

  function repairChristmasLights() {
    lightsShattered = false;
    if (xmasLightsEngine) xmasLightsEngine.repairAll();
    syncLightsState();
  }

  function createXmasLightsEngine() {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const BULB_COLORS = ["red", "gold", "green", "blue", "purple"];
    const LIGHT_HOST_SELECTOR = [
      ".vintage-card",
      ".hub-hero",
      ".track-card",
      ".question-card"
    ].join(", ");

    const SHARD_PALETTE = {
      red: ["#ff334b", "#ff6b7d", "#c81d32", "#ffd6dc"],
      gold: ["#fdb927", "#ffe074", "#d98f00", "#fff7d1"],
      green: ["#2ecc71", "#7ef0aa", "#19874a", "#d9ffe8"],
      blue: ["#00b4ff", "#66d9ff", "#0074b8", "#dcf5ff"],
      purple: ["#b066ff", "#d6a8ff", "#6d2cb8", "#f3e5ff"]
    };

    const shatterCanvas = document.getElementById("shatter-canvas");
    const shards = [];
    const sparks = [];
    let shatterTimers = [];
    let shatterRaf = null;
    let shatterLastAt = 0;
    let resizeObserver = null;
    let refreshScheduled = false;
    let isShattering = false;
    let pendingRefreshAfterShatter = false;
    let shatterStartRaf = null;

    function syncShatterCanvasSize() {
      if (!shatterCanvas) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);
      if (shatterCanvas.width !== targetW || shatterCanvas.height !== targetH) {
        shatterCanvas.width = targetW;
        shatterCanvas.height = targetH;
      }
      const ctx = shatterCanvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx, w, h };
    }

    function createJaggedPolygon(radius) {
      const sides = 3 + Math.floor(Math.random() * 3);
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const ang = (i / sides) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
        const r = radius * (0.45 + Math.random() * 0.8);
        pts.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r });
      }
      return pts;
    }

    function getBulbScreenPos(bulb) {
      const svg = bulb.closest("svg.xmas-lights-svg");
      if (svg && bulb.dataset.bx !== undefined && bulb.dataset.by !== undefined) {
        const svgRect = svg.getBoundingClientRect();
        const vb = svg.viewBox && svg.viewBox.baseVal;
        if (svgRect.width > 0 && svgRect.height > 0 && vb && vb.width > 0 && vb.height > 0) {
          const bx = Number(bulb.dataset.bx);
          const by = Number(bulb.dataset.by);
          const rad = (Number(bulb.dataset.ba || 0) * Math.PI) / 180;
          const gx = bx - Math.sin(rad) * 8;
          const gy = by + Math.cos(rad) * 8;
          return {
            cx: svgRect.left + (gx / vb.width) * svgRect.width,
            cy: svgRect.top + (gy / vb.height) * svgRect.height
          };
        }
      }
      const rect = bulb.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return { cx: rect.left + rect.width * 0.5, cy: rect.top + rect.height * 0.5 };
      }
      return null;
    }

    function spawnBulbBurst(cx, cy, colorKey, shardsCount = 6) {
      const palette = SHARD_PALETTE[colorKey] || SHARD_PALETTE.gold;
      sparks.push({
        x: cx,
        y: cy,
        r: 4.5,
        maxR: 18 + Math.random() * 8,
        alpha: 0.96,
        color: palette[0]
      });

      for (let i = 0; i < shardsCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 50 + Math.random() * 145;
        const size = 3.0 + Math.random() * 4.0;
        shards.push({
          x: cx + (Math.random() - 0.5) * 6,
          y: cy + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (45 + Math.random() * 95),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 15,
          alpha: 0.98,
          fadeRate: 0.12 + Math.random() * 0.14,
          color: palette[Math.floor(Math.random() * palette.length)],
          pts: createJaggedPolygon(size)
        });
      }

      if (!shatterRaf) {
        shatterLastAt = performance.now();
        shatterRaf = window.requestAnimationFrame(stepShatter);
      }
    }

    function stepShatter(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - shatterLastAt) / 1000));
      shatterLastAt = now;

      const surface = syncShatterCanvasSize();
      if (!surface || !surface.ctx) {
        shatterRaf = null;
        return;
      }
      const { ctx, w, h } = surface;
      ctx.clearRect(0, 0, w, h);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.r += (sp.maxR - sp.r) * Math.min(1, dt * 18);
        sp.alpha -= dt * 6.2;
        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.alpha);
        const grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.45, sp.color);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const gravity = 820;
      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.vx *= Math.pow(0.93, dt * 10);
        s.vy += gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vrot * dt;

        if (s.y > h * 0.78) s.alpha -= dt * 1.65;
        else s.alpha -= dt * s.fadeRate;

        if (s.alpha <= 0 || s.y > h + 40 || s.x < -50 || s.x > w + 50) {
          shards.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let k = 1; k < s.pts.length; k++) ctx.lineTo(s.pts[k].x, s.pts[k].y);
        ctx.closePath();
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.restore();
      }

      if (shards.length > 0 || sparks.length > 0) {
        shatterRaf = window.requestAnimationFrame(stepShatter);
      } else {
        ctx.clearRect(0, 0, w, h);
        shatterRaf = null;
      }
    }

    function buildStringSvg(w, h) {
      const pad = 16;
      const svgW = w + pad * 2;
      const svgH = h + pad * 2;

      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", "xmas-lights-svg");
      svg.setAttribute("viewBox", `0 0 ${svgW} ${svgH}`);
      svg.setAttribute("aria-hidden", "true");
      svg.dataset.w = String(Math.round(w));
      svg.dataset.h = String(Math.round(h));

      const spacing = window.innerWidth <= 600 ? 32 : 38;
      const margin = 12;
      const xL = pad;
      const xR = pad + w;
      const yT = pad;
      const yB = pad + h;

      const wireSegments = [];
      const bulbs = [];

      function addEdge(x1, y1, x2, y2, nx, ny, baseAngle) {
        const len = Math.hypot(x2 - x1, y2 - y1);
        if (len < 30) return;
        const count = Math.max(2, Math.floor((len - margin * 2) / spacing) + 1);
        const startFrac = margin / len;
        const endFrac = 1 - margin / len;
        const pts = [];

        for (let i = 0; i < count; i++) {
          const t = count === 1 ? 0.5 : startFrac + (endFrac - startFrac) * (i / (count - 1));
          pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
        }

        let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
        const sag = 3.2;
        const allAnchors = [{ x: x1, y: y1 }, ...pts, { x: x2, y: y2 }];
        for (let i = 0; i < allAnchors.length - 1; i++) {
          const a = allAnchors[i];
          const b = allAnchors[i + 1];
          const mx = (a.x + b.x) * 0.5 + nx * sag;
          const my = (a.y + b.y) * 0.5 + ny * sag;
          d += ` Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        }
        wireSegments.push(d);

        pts.forEach((p, idx) => {
          bulbs.push({ x: p.x, y: p.y, angle: baseAngle + (idx % 2 === 0 ? -10 : 10) });
        });
      }

      addEdge(xL + 10, yT, xR - 10, yT, 0, 1, 0);
      addEdge(xR, yT + 10, xR, yB - 10, 1, 0, -90);
      addEdge(xR - 10, yB, xL + 10, yB, 0, 1, 0);
      addEdge(xL, yB - 10, xL, yT + 10, -1, 0, 90);

      const wirePath = document.createElementNS(SVG_NS, "path");
      wirePath.setAttribute("class", "xmas-wire");
      wirePath.setAttribute("d", wireSegments.join(" "));
      svg.appendChild(wirePath);

      bulbs.forEach((b, idx) => {
        const color = BULB_COLORS[idx % BULB_COLORS.length];
        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("class", "xmas-bulb");
        g.setAttribute("data-color", color);
        g.setAttribute("transform", `translate(${b.x.toFixed(1)}, ${b.y.toFixed(1)}) rotate(${b.angle})`);
        g.dataset.bx = b.x.toFixed(2);
        g.dataset.by = b.y.toFixed(2);
        g.dataset.ba = String(b.angle);
        g.style.setProperty("--twinkle-delay", `${((idx % 7) * 0.28).toFixed(2)}s`);

        const halo = document.createElementNS(SVG_NS, "circle");
        halo.setAttribute("class", "bulb-halo");
        halo.setAttribute("cx", "0");
        halo.setAttribute("cy", "8");
        halo.setAttribute("r", "14");
        halo.setAttribute("fill", `url(#xmasGlow-${color})`);

        const socket = document.createElementNS(SVG_NS, "rect");
        socket.setAttribute("class", "bulb-socket");
        socket.setAttribute("x", "-2.2");
        socket.setAttribute("y", "-1");
        socket.setAttribute("width", "4.4");
        socket.setAttribute("height", "4");
        socket.setAttribute("rx", "1");

        const glass = document.createElementNS(SVG_NS, "path");
        glass.setAttribute("class", "bulb-glass");
        glass.setAttribute("d", "M-2.2 2.8 C-4.3 5.9 -4.1 10.9 0 13.2 C4.1 10.9 4.3 5.9 2.2 2.8 Z");

        const core = document.createElementNS(SVG_NS, "ellipse");
        core.setAttribute("class", "bulb-core");
        core.setAttribute("cx", "0");
        core.setAttribute("cy", "8.2");
        core.setAttribute("rx", "1.6");
        core.setAttribute("ry", "3.1");

        const shine = document.createElementNS(SVG_NS, "path");
        shine.setAttribute("class", "bulb-shine");
        shine.setAttribute("d", "M-1.5 5.1 C-2.1 6.7 -2.0 8.5 -1.1 9.8");

        const stump = document.createElementNS(SVG_NS, "path");
        stump.setAttribute("class", "bulb-stump");
        stump.setAttribute("d", "M-2.2 2.8 L-2.6 5.2 L-1.1 3.9 L0.1 5.7 L1.2 4.1 L2.5 5.1 L2.2 2.8 Z");

        if (lightsShattered) g.classList.add("is-shattered");

        // Allow popping individual bulbs on click!
        g.addEventListener("click", (e) => {
          e.stopPropagation();
          if (g.classList.contains("is-shattered")) return;
          g.classList.add("is-shattered");
          SFX.shatter();
          const pos = getBulbScreenPos(g);
          spawnBulbBurst(pos ? pos.cx : e.clientX, pos ? pos.cy : e.clientY, color, 7);
        });

        g.append(halo, socket, stump, glass, core, shine);
        svg.appendChild(g);
      });

      return svg;
    }

    function clearAll() {
      document.querySelectorAll(".xmas-lights-svg").forEach((node) => node.remove());
      document.querySelectorAll(".xmas-lit-host").forEach((elHost) => elHost.classList.remove("xmas-lit-host"));
    }

    function refresh() {
      refreshScheduled = false;
      if (isShattering) {
        pendingRefreshAfterShatter = true;
        return;
      }
      syncLightsState();

      if (!shouldShowChristmasLights()) {
        clearAll();
        return;
      }

      const activeScreen = document.querySelector(".screen.active");
      if (!activeScreen) return;

      document.querySelectorAll(".screen:not(.active) .xmas-lights-svg").forEach((n) => n.remove());

      const hosts = activeScreen.querySelectorAll(LIGHT_HOST_SELECTOR);
      hosts.forEach((host) => {
        if (!host || host.offsetParent === null) return;
        const w = Math.round(host.offsetWidth);
        const h = Math.round(host.offsetHeight);
        if (w < 60 || h < 40) return;

        host.classList.add("xmas-lit-host");
        if (resizeObserver) resizeObserver.observe(host);

        const existing = host.querySelector(":scope > .xmas-lights-svg");
        if (
          existing &&
          Math.abs(Number(existing.dataset.w) - w) <= 2 &&
          Math.abs(Number(existing.dataset.h) - h) <= 2
        ) {
          return;
        }
        if (existing) existing.remove();
        host.appendChild(buildStringSvg(w, h));
      });
    }

    function scheduleRefresh() {
      if (refreshScheduled) return;
      refreshScheduled = true;
      window.requestAnimationFrame(refresh);
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (shouldShowChristmasLights()) scheduleRefresh();
      });
    }

    function cancelPendingShatters() {
      if (shatterStartRaf !== null) {
        window.cancelAnimationFrame(shatterStartRaf);
        shatterStartRaf = null;
      }
      shatterTimers.forEach((id) => clearTimeout(id));
      shatterTimers = [];
      isShattering = false;
      pendingRefreshAfterShatter = false;
    }

    function runShatterCascade(forceSound) {
      shatterStartRaf = null;
      isShattering = false;
      const savedShattered = lightsShattered;
      lightsShattered = false;
      refresh();
      lightsShattered = savedShattered;

      const activeScreen = document.querySelector(".screen.active");
      const bulbNodes = activeScreen
        ? Array.from(activeScreen.querySelectorAll(".xmas-bulb:not(.is-shattered)"))
        : [];

      if (bulbNodes.length === 0) {
        syncLightsState();
        return;
      }

      isShattering = true;
      pendingRefreshAfterShatter = false;
      syncLightsState();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const snapshots = bulbNodes.map((bulb) => {
        const pos = getBulbScreenPos(bulb);
        return {
          bulb,
          color: bulb.getAttribute("data-color") || "gold",
          cx: pos ? pos.cx : null,
          cy: pos ? pos.cy : null
        };
      });

      SFX.shatter(forceSound);
      const cascadeSpanMs = 280;

      snapshots.forEach((snap, idx) => {
        const baseDelay = snapshots.length <= 1 ? 0 : (idx / (snapshots.length - 1)) * cascadeSpanMs;
        const delay = Math.max(0, Math.round(baseDelay + (Math.random() - 0.5) * 26));

        const tid = setTimeout(() => {
          let cx = snap.cx;
          let cy = snap.cy;
          if (snap.bulb && snap.bulb.isConnected) {
            const livePos = getBulbScreenPos(snap.bulb);
            if (livePos) { cx = livePos.cx; cy = livePos.cy; }
            snap.bulb.classList.add("is-shattered");
          }
          if (cx !== null && cy !== null && cy > -60 && cy < vh + 60 && cx > -60 && cx < vw + 60) {
            spawnBulbBurst(cx, cy, snap.color, 5 + Math.floor(Math.random() * 3));
          }
        }, delay);
        shatterTimers.push(tid);
      });

      const finalTid = setTimeout(() => {
        isShattering = false;
        syncLightsState();
        if (pendingRefreshAfterShatter) {
          pendingRefreshAfterShatter = false;
          refresh();
        }
      }, cascadeSpanMs + 60);
      shatterTimers.push(finalTid);
    }

    function triggerShatter(forceSound = false) {
      cancelPendingShatters();
      lightsShattered = true;
      isShattering = true;
      syncLightsState();
      shatterStartRaf = window.requestAnimationFrame(() => runShatterCascade(forceSound));
    }

    function repairAll() {
      cancelPendingShatters();
      document.querySelectorAll(".xmas-bulb.is-shattered").forEach((b) => b.classList.remove("is-shattered"));
      refresh();
    }

    window.addEventListener("resize", scheduleRefresh);

    return {
      refresh,
      scheduleRefresh,
      clearAll,
      triggerShatter,
      repairAll,
      isShatteringNow: () => isShattering
    };
  }

  /* -----------------------------------------------------------------------
     6 OVERHEAD AIMED STAGE SPOTLIGHTS (V7 REFERENCE ENGINE)
     ----------------------------------------------------------------------- */
  function aimStageLights() {
    const rig = document.getElementById("stage-lights-rig");
    const stage = document.getElementById("q-sprite-stage");
    const crew = document.getElementById("q-sprite-crew");
    if (!rig || !stage) return;
    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const crewRect = crew ? crew.getBoundingClientRect() : null;
    const bandCenterX =
      crewRect && crewRect.width > 0
        ? crewRect.left + crewRect.width * 0.5
        : stageRect.left + stageRect.width * 0.5;
    const bandCenterY =
      crewRect && crewRect.height > 0
        ? crewRect.top + crewRect.height * 0.72
        : stageRect.top + stageRect.height * 0.76;

    const spread = Math.max(
      (crewRect && crewRect.width ? crewRect.width : stageRect.width * 0.52) * 0.55,
      stageRect.width * 0.34
    );

    const banks = [
      { sel: ".bank-left",  sign: -1, offsets: { 1: -0.78, 2: -0.46, 3: -0.16 }, limits: { 1: [16, 30], 2: [12, 24], 3: [8, 17] } },
      { sel: ".bank-right", sign:  1, offsets: { 1:  0.78, 2:  0.46, 3:  0.16 }, limits: { 1: [16, 30], 2: [12, 24], 3: [8, 17] } }
    ];

    banks.forEach(({ sel, sign, offsets, limits }) => {
      const bank = rig.querySelector(sel);
      if (!bank) return;
      const bankRect = bank.getBoundingClientRect();
      bank.querySelectorAll(".stage-lamp").forEach((lamp) => {
        const tier = Number(lamp.dataset.lampTier || 1);
        const lx = bankRect.left + lamp.offsetLeft + lamp.offsetWidth * 0.5;
        const ly = bankRect.top + lamp.offsetTop + 4;
        const tx = bandCenterX + (offsets[tier] || 0) * spread;
        const ty = bandCenterY;
        const dx = tx - lx;
        const dy = Math.max(48, ty - ly);

        let deg = -(Math.atan2(dx, dy) * 180) / Math.PI;
        deg *= 0.62;
        const [minA, maxA] = limits[tier] || [8, 28];
        const mag = Math.max(minA, Math.min(maxA, Math.abs(deg)));
        deg = sign * mag;

        const dist = Math.hypot(dx, dy);
        const beamH = Math.round(Math.max(145, dist * 1.32));
        const beamW = Math.round(Math.max(52, Math.min(86, dist * 0.28)));

        lamp.style.setProperty("--aim-deg", `${deg.toFixed(1)}deg`);
        lamp.style.setProperty("--beam-h", `${beamH}px`);
        lamp.style.setProperty("--beam-w", `${beamW}px`);
      });
    });
  }

  function updateStageHeatLights() {
    let level = 0;
    if (save.onFire || (game && game.streak >= 3)) level = 3;
    else if (isHeatingUp || (game && game.streak === 2)) level = 2;
    else if (game && game.streak === 1) level = 1;

    const rig = document.getElementById("stage-lights-rig");
    const stage = document.getElementById("q-sprite-stage");
    if (rig) rig.setAttribute("data-heat-level", String(level));
    if (stage) stage.setAttribute("data-heat-level", String(level));
    window.requestAnimationFrame(aimStageLights);
  }

  /* -----------------------------------------------------------------------
     ON-FIRE VISUALS & BACKGROUND WATERMARK
     ----------------------------------------------------------------------- */
  function applyOnFireVisuals() {
    const active = Boolean(save.onFire);
    if (active) isHeatingUp = false;
    document.documentElement.classList.toggle("is-on-fire", active);
    document.body.classList.toggle("is-on-fire", active);
    syncLightsState();
    syncGameBadges();
  }

  function setOnFire(enabled, triggerShatterOnIgnite = true) {
    const becomingOnFire = Boolean(enabled) && !save.onFire;
    save.onFire = Boolean(enabled);
    if (save.onFire) isHeatingUp = false;
    persistSave();
    applyOnFireVisuals();
    if (becomingOnFire && triggerShatterOnIgnite && shouldShowChristmasLights() && !lightsShattered && xmasLightsEngine) {
      xmasLightsEngine.triggerShatter(false);
    }
  }

  function updateGameWatermark(visible, track = null) {
    const wm = document.getElementById("game-bg-watermark");
    if (!wm) return;
    wm.classList.toggle("hidden", !visible);
    if (visible && track) {
      wm.setAttribute("data-stage", track.stage || "nfl");
      const logoImg = document.getElementById("wm-logo-img");
      const titleEl = document.getElementById("wm-band-title");
      const subEl = document.getElementById("wm-band-sub");
      if (logoImg) {
        logoImg.src = track.logo;
        logoImg.classList.remove("hidden");
      }
      if (titleEl) titleEl.textContent = track.title;
      if (subEl) subEl.textContent = track.subtitle;
    } else {
      wm.setAttribute("data-stage", "");
    }
  }

  function syncGameBadges() {
    const fireBadge = document.getElementById("fire-badge-game");
    const cheatBadge = document.getElementById("cheat-badge-game");
    if (fireBadge) fireBadge.classList.toggle("hidden", !save.onFire);
    if (cheatBadge) cheatBadge.classList.toggle("hidden", !cheatInfiniteLifelines);
  }

  /* -----------------------------------------------------------------------
     SNOWFALL & COMPOUNDING DRIFT PILE CANVAS
     ----------------------------------------------------------------------- */
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas.getContext("2d");
  let snowBlizzard = false;
  let snowflakes = [];
  let driftHeights = [];
  const DRIFT_COLS = 90;

  function resizeCanvases() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    if (driftHeights.length !== DRIFT_COLS) {
      driftHeights = new Array(DRIFT_COLS).fill(2);
    }
  }

  function initSnowflakes() {
    const target = snowBlizzard ? 210 : 75;
    snowflakes = [];
    for (let i = 0; i < target; i++) {
      snowflakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.8,
        vy: (snowBlizzard ? 1.8 : 0.65) + Math.random() * (snowBlizzard ? 2.4 : 1.1),
        vx: (Math.random() - 0.5) * (snowBlizzard ? 1.8 : 0.6),
        alpha: 0.35 + Math.random() * 0.55
      });
    }
  }

  function meltSnowDrift() {
    driftHeights = new Array(DRIFT_COLS).fill(0);
    showToast("☀️ Snow drift cleared!");
  }

  function drawSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (!save.prefs.snow || save.onFire) {
      requestAnimationFrame(drawSnow);
      return;
    }

    const w = snowCanvas.width;
    const h = snowCanvas.height;
    const maxDrift = snowBlizzard ? 42 : 20;

    for (const f of snowflakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.3;

      if (f.x < -5) f.x = w + 5;
      if (f.x > w + 5) f.x = -5;

      if (f.y > h - 4) {
        const col = Math.min(DRIFT_COLS - 1, Math.max(0, Math.floor((f.x / w) * DRIFT_COLS)));
        if (driftHeights[col] < maxDrift) {
          driftHeights[col] = Math.min(maxDrift, driftHeights[col] + (snowBlizzard ? 0.25 : 0.08));
        }
        f.y = -6;
        f.x = Math.random() * w;
      }

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(255, 250, 245, ${f.alpha})`;
      snowCtx.fill();
    }

    for (let i = 1; i < DRIFT_COLS - 1; i++) {
      driftHeights[i] = (driftHeights[i - 1] + driftHeights[i] * 6 + driftHeights[i + 1]) / 8;
    }

    snowCtx.beginPath();
    snowCtx.moveTo(0, h);
    const step = w / (DRIFT_COLS - 1);
    for (let i = 0; i < DRIFT_COLS; i++) {
      snowCtx.lineTo(i * step, h - driftHeights[i]);
    }
    snowCtx.lineTo(w, h);
    snowCtx.closePath();
    snowCtx.fillStyle = "rgba(245, 248, 255, 0.72)";
    snowCtx.fill();

    requestAnimationFrame(drawSnow);
  }

  /* -----------------------------------------------------------------------
     CONFETTI & SPARKLE FX CANVAS
     ----------------------------------------------------------------------- */
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];

  function spawnBurst(x, y, color = "#ffd24d", count = 28) {
    const palette = Array.isArray(color) ? color : [color, "#ffffff", "#ffd97d"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 6.5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3 + Math.random() * 5,
        color: palette[i % palette.length],
        life: 1,
        decay: 0.015 + Math.random() * 0.015
      });
    }
  }

  function spawnConfetti(palette = ["#fb4f14", "#ffd24d", "#2de072", "#3cb9ff", "#ff4757"]) {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        spawnBurst(window.innerWidth * (0.2 + i * 0.2), window.innerHeight * 0.28, palette, 36);
      }, i * 160);
    }
  }

  function drawFX() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= p.decay;
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(p.x, p.y, p.size, p.size * 0.7);
    }
    fxCtx.globalAlpha = 1;
    requestAnimationFrame(drawFX);
  }

  /* -----------------------------------------------------------------------
     SCREEN NAVIGATION
     ----------------------------------------------------------------------- */
  const screens = {
    cover: document.getElementById("cover-screen"),
    letter: document.getElementById("letter-screen"),
    hub: document.getElementById("hub-screen"),
    game: document.getElementById("game-screen"),
    result: document.getElementById("result-screen")
  };
  const topBar = document.getElementById("top-bar");
  let currentScreen = "cover";

  function showScreen(name, theme = "xmas") {
    currentScreen = name;
    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle("active", k === name);
    });
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    document.body.classList.toggle("in-game", name === "game");

    // Hide generic top-bar on Cover, Letter, and Game (Game uses the dedicated V7 .game-topbar!)
    topBar.classList.toggle("hidden", name === "cover" || name === "letter" || name === "game");

    if (name !== "game") {
      updateGameWatermark(false);
      if (lightsShattered) repairChristmasLights();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (xmasLightsEngine) {
      window.requestAnimationFrame(() => xmasLightsEngine.refresh());
    }
    if (name === "game") {
      window.requestAnimationFrame(aimStageLights);
    }
  }

  /* -----------------------------------------------------------------------
     HUB RENDERER (8 SINGLE-BUTTON CATEGORY CARDS — ALL STRUNG WITH C9 LIGHTS)
     ----------------------------------------------------------------------- */
  function renderHub() {
    const musicGrid = document.getElementById("music-grid");
    const nflGrid = document.getElementById("nfl-grid");
    musicGrid.innerHTML = "";
    nflGrid.innerHTML = "";

    let clearedCount = 0;

    TRACKS.forEach((track) => {
      const best = save.scores[track.id];
      const isCleared = !!save.cleared[track.id];
      if (isCleared) clearedCount++;

      const card = document.createElement("article");
      card.className = `track-card${isCleared ? " cleared" : ""}`;
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `Play ${track.title} trivia`);
      card.dataset.track = track.id;
      card.style.setProperty("--card-bg1", track.bg1);
      card.style.setProperty("--card-bg2", track.bg2);
      card.style.setProperty("--card-accent", track.accent);
      card.style.setProperty("--card-accent-dark", track.accentDark);
      card.style.setProperty("--card-glow", track.glow);

      const qCount = (window.TRIVIA_BANK && window.TRIVIA_BANK[track.id]) ? window.TRIVIA_BANK[track.id].length : 50;
      const tierHtml = track.tier
        ? `<span class="tier-pill tier-pill-${track.tier}">${track.tierLabel}</span>`
        : "";

      card.innerHTML = `
        <div class="track-card-top">
          <span class="score-badge">BEST: ${best !== undefined ? best : "--"} / 20</span>
          ${isCleared ? '<span class="cleared-badge">★ CLEARED</span>' : `<span class="score-badge">${qCount} Qs</span>`}
        </div>
        <div class="track-logo-wrap">
          <img src="${track.logo}" alt="${track.title}" />
        </div>
        ${tierHtml}
        <h3 class="track-card-title">${track.title}</h3>
        <p class="track-card-desc">${track.subtitle}</p>
        <div class="track-play-btn${track.lightBtn ? " light-text" : ""}" aria-hidden="true">
          <span>PLAY 20</span><span>→</span>
        </div>
      `;

      const launchTrack = () => {
        SFX.click();
        startRound(track.id);
      };

      card.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest(".xmas-bulb")) return;
        launchTrack();
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          launchTrack();
        }
      });

      if (track.group === "music") musicGrid.appendChild(card);
      else nflGrid.appendChild(card);
    });

    const pct = Math.round((clearedCount / TRACKS.length) * 100);
    document.getElementById("road-count").textContent = `${clearedCount} / ${TRACKS.length} Cleared`;
    document.getElementById("road-bar-fill").style.width = `${pct}%`;

    const allDone = clearedCount === TRACKS.length;
    document.getElementById("road-label").textContent = allDone
      ? "👑 HALL OF FAME CHAMPION!"
      : "🏆 Road to ???";
    document.getElementById("btn-open-champ").classList.toggle("hidden", !allDone);

    if (xmasLightsEngine) {
      window.requestAnimationFrame(() => xmasLightsEngine.refresh());
    }
  }

  /* -----------------------------------------------------------------------
     SPOILER-SAFE MUSIC SINGER SWAPPING HELPERS
     ----------------------------------------------------------------------- */
  const FIFTY_ROSTER = [
    { file: "chuck-berry",     name: "Chuck Berry" },
    { file: "fats-domino",     name: "Fats Domino" },
    { file: "bo-diddley",      name: "Bo Diddley" },
    { file: "doowop-lead",     name: "Sam Cooke" },
    { file: "ray-charles",     name: "Ray Charles" },
    { file: "crooner-tux",     name: "Nat King Cole" }
  ];

  const SIXTY_ROSTER = [
    { file: "diana-ross",      name: "Diana Ross" },
    { file: "aretha-franklin", name: "Aretha Franklin" },
    { file: "james-brown",     name: "James Brown" },
    { file: "stevie-wonder",   name: "Stevie Wonder" },
    { file: "ray-charles",     name: "Ray Charles" }
  ];

  const ERA_STAGE_ROSTERS = {
    "50s-easy":   FIFTY_ROSTER,
    "50s-medium": FIFTY_ROSTER,
    "50s-hard":   FIFTY_ROSTER,
    "60s-easy":   SIXTY_ROSTER,
    "60s-medium": SIXTY_ROSTER,
    "60s-hard":   SIXTY_ROSTER
  };

  function pickEraStageSprite(trackId, excludeFiles = []) {
    const roster = ERA_STAGE_ROSTERS[trackId] || FIFTY_ROSTER;
    const pool = roster.filter((s) => !excludeFiles.includes(s.file));
    const candidates = pool.length > 0 ? pool : roster;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function resolveMusicSinger(qObj) {
    if (!qObj) return null;
    const qLow = (qObj.q || "").toLowerCase();

    if (qObj.singer && MUSIC_SINGER_SPRITES[qObj.singer]) {
      const entry = MUSIC_SINGER_SPRITES[qObj.singer];
      if (entry.available) {
        const inPrompt = entry.keywords.some((kw) => qLow.includes(kw));
        const timing = qObj.singerTiming || (inPrompt ? "immediate" : "reveal");
        return { id: qObj.singer, entry, timing };
      }
    }

    const ansLow = ((qObj.choices && qObj.choices[qObj.answer]) || "").toLowerCase();
    const factLow = (qObj.fact || "").toLowerCase();

    for (const [id, entry] of Object.entries(MUSIC_SINGER_SPRITES)) {
      if (!entry.available) continue;
      if (entry.keywords.some((kw) => qLow.includes(kw))) return { id, entry, timing: "immediate" };
    }
    for (const [id, entry] of Object.entries(MUSIC_SINGER_SPRITES)) {
      if (!entry.available) continue;
      if (entry.keywords.some((kw) => ansLow.includes(kw) || factLow.includes(kw))) {
        return { id, entry, timing: "reveal" };
      }
    }
    return null;
  }

  function clearSingerSpotlight() {
    document.querySelectorAll("#q-sprite-crew .sprite-actor-slot").forEach((s) => {
      s.classList.remove("singer-enter", "singer-pulse", "singer-spotlight");
    });
  }

  function updateStageCaption() {
    if (!game) return;
    const cap = document.getElementById("q-sprite-caption");
    if (cap) {
      cap.textContent = `${game.sprites[0].name}  •  ${game.sprites[1].name}`;
    }
  }

  function swapStageSinger(entry, anim = "perform") {
    if (!game || !entry) return;
    const spriteEls = [
      document.getElementById("stage-sprite-left"),
      document.getElementById("stage-sprite-right")
    ];
    const slotEls = [
      document.getElementById("stage-slot-left"),
      document.getElementById("stage-slot-right")
    ];

    let slot = game.sprites.findIndex((s) => s.file === entry.file);
    const alreadyOnStage = slot !== -1;

    if (!alreadyOnStage) {
      slot = game.nextSwapSlot;
      game.nextSwapSlot = slot === 0 ? 1 : 0;
      game.sprites[slot] = { file: entry.file, name: entry.name };
    } else {
      game.sprites[slot].name = entry.name;
    }

    applySprite(spriteEls[slot], entry.file, anim);
    updateStageCaption();

    clearSingerSpotlight();
    const targetSlot = slotEls[slot];
    if (targetSlot) {
      void targetSlot.offsetWidth;
      targetSlot.classList.add("singer-spotlight");
      targetSlot.classList.add(alreadyOnStage ? "singer-pulse" : "singer-enter");
    }
    window.requestAnimationFrame(aimStageLights);
  }

  /* -----------------------------------------------------------------------
     GAMEPLAY ENGINE (V7 REFERENCE LOOK & FLOW)
     ----------------------------------------------------------------------- */
  let game = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function drawQuestionIndices(trackId, count) {
    const bank = window.TRIVIA_BANK[trackId] || [];
    const allIdx = bank.map((_, i) => i);
    const seen = Array.isArray(save.seen[trackId]) ? save.seen[trackId] : [];
    const unseen = allIdx.filter((i) => !seen.includes(i));
    let picked = [];

    if (unseen.length >= count) {
      picked = shuffle(unseen).slice(0, count);
      save.seen[trackId] = [...seen, ...picked];
    } else {
      picked = shuffle(unseen);
      const remaining = count - picked.length;
      const freshPool = shuffle(allIdx.filter((i) => !picked.includes(i))).slice(0, remaining);
      picked = [...picked, ...freshPool];
      save.seen[trackId] = freshPool.slice();
    }
    persistSave();
    return picked;
  }

  function startRound(trackId) {
    const track = TRACKS.find((t) => t.id === trackId);
    if (!track) return;
    const bank = window.TRIVIA_BANK[trackId];
    const indices = drawQuestionIndices(trackId, QUESTIONS_PER_ROUND);
    const reserve = shuffle(bank.map((_, i) => i).filter((i) => !indices.includes(i)));

    const spritePair = shuffle(track.sprites).slice(0, 2);
    if (spritePair.length < 2) spritePair.push(track.sprites[0]);

    game = {
      track,
      bank,
      queue: indices,
      reserve,
      swappedOut: [],
      qIndex: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      maxStreak: 0,
      clinchedToastShown: false,
      answered: false,
      doubleDipActive: false,
      doubleDipUsedGuess: false,
      tripleActive: false,
      dotStates: new Array(QUESTIONS_PER_ROUND).fill("pending"),
      lifelines: {
        fifty: true,
        double: true,
        swap: true,
        triple: true
      },
      sprites: spritePair.map((s) => ({ ...s })),
      nextSwapSlot: 0,
      pendingRevealSinger: null
    };

    isHeatingUp = false;
    repairChristmasLights();
    updateGameWatermark(true, track);

    const qCard = document.getElementById("question-card");
    qCard.setAttribute("data-stage", track.stage || "nfl");
    document.getElementById("q-team-badge").textContent = track.title;
    document.getElementById("q-category-badge").textContent = track.subtitle;

    applySprite(document.getElementById("stage-sprite-left"), game.sprites[0].file, "idle");
    applySprite(document.getElementById("stage-sprite-right"), game.sprites[1].file, "idle");
    updateStageCaption();

    showScreen("game", track.stage || "nfl");
    renderQuestion();
  }

  function showFeedback(type, message) {
    const banner = document.getElementById("feedback-banner");
    banner.className = `feedback-banner is-${type}`;
    banner.textContent = message;
  }

  function updateGameScoreHud() {
    if (!game) return;
    const clearedNow = game.score >= PASS_SCORE;

    const clinchEl = document.getElementById("game-clinch-text");
    clinchEl.classList.toggle("is-clinched", clearedNow);
    clinchEl.textContent = clearedNow
      ? `★ Cleared! (${game.score} pts)`
      : `Score: ${game.score} / ${PASS_SCORE}`;

    document.getElementById("game-progress-text").textContent =
      `Q ${game.qIndex + 1} / ${QUESTIONS_PER_ROUND}`;
    document.getElementById("game-progress-bar").style.width =
      `${Math.round(((game.qIndex + 1) / QUESTIONS_PER_ROUND) * 100)}%`;

    const streakPill = document.getElementById("game-streak-pill");
    const showStreak = game.streak >= 2;
    streakPill.classList.toggle("hidden", !showStreak);
    if (showStreak) streakPill.textContent = `${game.streak}x Streak`;

    // 20-Dot Scoreboard Strip
    const dotsEl = document.getElementById("game-dots-strip");
    dotsEl.innerHTML = "";
    for (let i = 0; i < QUESTIONS_PER_ROUND; i++) {
      const dot = document.createElement("span");
      const st = game.dotStates[i] || "pending";
      dot.className = "score-dot";
      if (st === "correct") dot.classList.add("dot-correct");
      else if (st === "tripletime") dot.classList.add("dot-hailmary");
      else if (st === "wrong") dot.classList.add("dot-wrong");
      else if (i === game.qIndex) dot.classList.add("dot-current");
      dotsEl.appendChild(dot);
    }

    syncGameBadges();
    updateStageHeatLights();
    renderLifelines();
  }

  function renderLifelines() {
    if (!game) return;
    const inf = cheatInfiniteLifelines;

    const btn50 = document.getElementById("ll-5050");
    const btn2x = document.getElementById("ll-double");
    const btnSw = document.getElementById("ll-swap");
    const btn3x = document.getElementById("ll-triple");
    const btnHint = document.getElementById("btn-hint");

    const fiftySpent = !inf && !game.lifelines.fifty;
    btn50.classList.toggle("used", fiftySpent);
    btn50.disabled = fiftySpent || game.answered;

    const doubleSpent = !inf && !game.lifelines.double;
    btn2x.classList.toggle("used", doubleSpent);
    btn2x.classList.toggle("armed", game.doubleDipActive && !game.answered);
    btn2x.disabled = doubleSpent || game.answered || game.doubleDipActive;

    const swapSpent = !inf && !game.lifelines.swap;
    btnSw.classList.toggle("used", swapSpent);
    btnSw.disabled = swapSpent || game.answered || game.doubleDipUsedGuess;

    const tripleSpent = !inf && !game.lifelines.triple;
    btn3x.classList.toggle("used", tripleSpent);
    btn3x.classList.toggle("armed", game.tripleActive && !game.answered);
    btn3x.disabled = tripleSpent || game.answered || game.tripleActive || game.doubleDipUsedGuess;

    if (btnHint) btnHint.disabled = game.answered;
  }

  function renderQuestion() {
    if (!game) return;
    const qObj = game.bank[game.queue[game.qIndex]];
    game.answered = false;
    game.doubleDipActive = false;
    game.doubleDipUsedGuess = false;
    game.tripleActive = false;
    game.pendingRevealSinger = null;

    const qCard = document.getElementById("question-card");
    qCard.classList.remove("hail-mary-active");
    document.getElementById("q-hailmary-banner").classList.add("hidden");
    document.getElementById("hint-box").classList.add("hidden");
    document.getElementById("feedback-banner").className = "feedback-banner hidden";
    document.getElementById("feedback-banner").textContent = "";
    document.getElementById("btn-next-question").classList.add("hidden");

    const qTextEl = document.getElementById("q-text");
    qTextEl.textContent = qObj.q;
    qTextEl.classList.remove("anim-reveal");
    void qTextEl.offsetWidth;
    qTextEl.classList.add("anim-reveal");
    document.getElementById("hint-text").textContent = qObj.hint;

    // Reset sprites (keep whoever is currently standing on stage)
    const anim = game.streak >= 3 ? "perform" : "idle";
    clearSingerSpotlight();
    applySprite(document.getElementById("stage-sprite-left"), game.sprites[0].file, anim);
    applySprite(document.getElementById("stage-sprite-right"), game.sprites[1].file, anim);
    updateStageCaption();

    // Music tracks: 100% era-relevant swap on every question (spoiler-safe on reveal)
    if (game.track.group === "music") {
      const matched = resolveMusicSinger(qObj);
      if (matched) {
        if (matched.timing === "immediate") {
          swapStageSinger(matched.entry, "perform");
        } else {
          const onStageFiles = game.sprites.map((s) => s.file);
          const filler = pickEraStageSprite(game.track.id, onStageFiles);
          swapStageSinger(filler, anim);
          game.pendingRevealSinger = matched.entry;
        }
      } else {
        const onStageFiles = game.sprites.map((s) => s.file);
        const eraSprite = pickEraStageSprite(game.track.id, onStageFiles);
        swapStageSinger(eraSprite, anim);
      }
    }

    const grid = document.getElementById("options-grid");
    grid.innerHTML = "";
    qObj.choices.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.idx = String(idx);
      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span class="option-label">${choiceText}</span>
      `;
      btn.addEventListener("click", () => handleChoice(idx, btn));
      grid.appendChild(btn);
    });

    updateGameScoreHud();
    if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.scheduleRefresh());
  }

  function handleChoice(idx, btnEl) {
    if (!game || game.answered) return;
    const qObj = game.bank[game.queue[game.qIndex]];
    const isRight = idx === qObj.answer;

    // Double Dip first-miss save
    if (!isRight && game.doubleDipActive && !game.doubleDipUsedGuess) {
      game.doubleDipUsedGuess = true;
      btnEl.classList.add("wrong", "anim-shake", "eliminated");
      btnEl.disabled = true;
      SFX.wrong();
      showFeedback("info", "Double Dip saved you! That option is out - take your second guess.");
      renderLifelines();
      return;
    }

    game.answered = true;
    const allBtns = Array.from(document.querySelectorAll("#options-grid .option-btn"));
    allBtns.forEach((b) => (b.disabled = true));

    const nextBtn = document.getElementById("btn-next-question");

    if (isRight) {
      btnEl.classList.add("correct", "anim-pop");
      const pts = game.tripleActive ? TRIPLE_TIME_POINTS : 1;
      game.score += pts;
      game.correctCount += 1;
      game.streak += 1;
      if (game.streak > game.maxStreak) game.maxStreak = game.streak;
      game.dotStates[game.qIndex] = game.tripleActive ? "tripletime" : "correct";

      if (!game.clinchedToastShown && game.score >= PASS_SCORE) {
        game.clinchedToastShown = true;
        showToast(`${PASS_SCORE}+ CLINCHED! Track cleared - finish strong!`);
      }

      const wasOnFire = Boolean(save.onFire);
      let streakTag = "";
      let restoredTag = "";

      // On Fire restores 1 random spent lifeline per right answer!
      if (wasOnFire && !cheatInfiniteLifelines) {
        const llMap = [
          { key: "fifty", label: "50/50", id: "ll-5050" },
          { key: "double", label: "Double Dip", id: "ll-double" },
          { key: "swap", label: "Swap Q", id: "ll-swap" },
          { key: "triple", label: "Triple Time", id: "ll-triple" }
        ];
        const spent = llMap.filter((item) => !game.lifelines[item.key]);
        if (spent.length > 0) {
          const picked = spent[Math.floor(Math.random() * spent.length)];
          game.lifelines[picked.key] = true;
          restoredTag = ` • Restored ${picked.label}!`;
          showToast(`🔥 ON FIRE RECHARGE: ${picked.label} restored!`);
          const llBtn = document.getElementById(picked.id);
          if (llBtn) {
            llBtn.classList.remove("restored-flash");
            void llBtn.offsetWidth;
            llBtn.classList.add("restored-flash");
          }
        }
      }

      if (!wasOnFire && game.streak === 2) {
        isHeatingUp = true;
        syncLightsState();
        streakTag = " - HE'S HEATING UP!";
        showToast("🔥 HE'S HEATING UP! (4 Stage Spotlights Lit!)");
        SFX.correct(game.streak);
      } else if (!wasOnFire && game.streak >= 3) {
        setOnFire(true, true);
        streakTag = " - HE'S ON FIRE!";
        showToast("🔥🔥 HE'S ON FIRE! (ALL 6 SPOTLIGHTS + BULBS SHATTERED!)");
        SFX.tripleHit();
      } else {
        if (restoredTag) SFX.restore();
        else if (game.tripleActive) SFX.tripleHit();
        else SFX.correct(game.streak);
      }

      applySprite(document.getElementById("stage-sprite-left"), game.sprites[0].file, "celebrate");
      applySprite(document.getElementById("stage-sprite-right"), game.sprites[1].file, "celebrate");
      if (game.pendingRevealSinger) {
        swapStageSinger(game.pendingRevealSinger, "celebrate");
        game.pendingRevealSinger = null;
      }

      const rect = btnEl.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top, [game.track.accent, "#ffd24d", "#2de072"], 22);

      const lead = game.tripleActive ? `TRIPLE TIME! +${TRIPLE_TIME_POINTS} pts!` : "Correct! +1 pt";
      showFeedback("correct", `${lead}${streakTag}${restoredTag} — ${qObj.fact}`);
    } else {
      btnEl.classList.add("wrong", "anim-shake");
      const rightBtn = allBtns.find((b) => Number(b.dataset.idx) === qObj.answer);
      if (rightBtn) rightBtn.classList.add("correct");

      game.streak = 0;
      game.dotStates[game.qIndex] = "wrong";
      isHeatingUp = false;
      if (save.onFire) {
        setOnFire(false, false);
        showToast("Streak ended - stage lights cooled off!");
      } else {
        syncLightsState();
      }
      SFX.wrong();

      if (game.pendingRevealSinger) {
        swapStageSinger(game.pendingRevealSinger, "perform");
        game.pendingRevealSinger = null;
      }

      const prefix = game.tripleActive ? "Triple Time missed! " : "";
      showFeedback(
        "wrong",
        `${prefix}Answer: ${LETTERS[qObj.answer]} (${qObj.choices[qObj.answer]}) — ${qObj.fact}`
      );
    }

    nextBtn.textContent =
      game.qIndex + 1 >= QUESTIONS_PER_ROUND ? "See Final Results →" : "Next Question →";
    nextBtn.classList.remove("hidden");
    updateGameScoreHud();
    if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.scheduleRefresh());
  }

  function advanceQuestion() {
    if (!game) return;
    SFX.click();
    if (game.qIndex + 1 >= QUESTIONS_PER_ROUND) {
      finishRound();
    } else {
      game.qIndex += 1;
      renderQuestion();
      if (window.innerWidth <= 760) {
        document.getElementById("question-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function finishRound(forceScore = null) {
    if (!game) return;
    if (forceScore !== null) game.score = forceScore;

    const track = game.track;
    const passed = game.score >= PASS_SCORE;

    const prevBest = save.scores[track.id] ?? -1;
    const isNewBest = game.score > prevBest;
    if (isNewBest) save.scores[track.id] = game.score;

    const wasAllCleared = TRACKS.every((t) => save.cleared[t.id]);
    if (passed) save.cleared[track.id] = true;
    const isNowAllCleared = TRACKS.every((t) => save.cleared[t.id]);
    persistSave();

    isHeatingUp = false;
    syncLightsState();

    const resultCard = document.getElementById("result-card");
    resultCard.classList.toggle("win-theme", passed);
    resultCard.classList.toggle("fail-theme", !passed);

    document.getElementById("result-kicker").textContent = `${track.title.toUpperCase()} • FINAL SCORE`;
    document.getElementById("result-score-big").textContent = String(game.score);

    const spritesBox = document.getElementById("result-sprites");
    spritesBox.innerHTML = "";

    if (passed) {
      SFX.win();
      spawnConfetti([track.accent, "#ffd24d", "#2de072", "#ffffff"]);
      document.getElementById("result-title").textContent =
        game.score >= 20 ? "PERFECT 20 FOR 20!" : "TRACK CLEARED!";
      document.getElementById("result-message").textContent =
        `Way to go, Eugene! You knocked ${track.title} right out of the park and punched your ticket for the trophy board.`;

      const s1 = document.createElement("div");
      s1.className = "sprite-actor";
      applySprite(s1, "eugene", "celebrate");
      const s2 = document.createElement("div");
      s2.className = "sprite-actor";
      applySprite(s2, game.sprites[0].file, "celebrate");
      spritesBox.append(s1, s2);
    } else {
      SFX.fail();
      document.getElementById("result-title").textContent = "ROUGH DRIVE, EUGENE!";
      document.getElementById("result-message").textContent =
        `Even Brock Purdy is looking for a checkdown after that one! You need ${PASS_SCORE}/20 to clear ${track.title}. Shake it off and run it back!`;

      const purdy = document.createElement("div");
      purdy.className = "sprite-actor";
      applySprite(purdy, "brock-purdy", "idle");
      spritesBox.appendChild(purdy);
    }

    document.getElementById("result-best-note").textContent = isNewBest
      ? `★ NEW PERSONAL BEST ON ${track.title.toUpperCase()}!`
      : `Personal Best: ${save.scores[track.id]} / 20 • Longest Streak: ${game.maxStreak}`;

    renderHub();
    showScreen("result", "xmas");

    if (!wasAllCleared && isNowAllCleared) {
      setTimeout(() => openChampionModal(), 900);
    }
  }

  /* -----------------------------------------------------------------------
     LIFELINES (50/50, DOUBLE DIP, SWAP Q, TRIPLE TIME +3, HINT)
     ----------------------------------------------------------------------- */
  document.getElementById("ll-5050").addEventListener("click", () => {
    if (!game || game.answered || (!cheatInfiniteLifelines && !game.lifelines.fifty)) return;
    const qObj = game.bank[game.queue[game.qIndex]];
    const wrongBtns = Array.from(document.querySelectorAll("#options-grid .option-btn")).filter(
      (b) => Number(b.dataset.idx) !== qObj.answer && !b.disabled
    );
    shuffle(wrongBtns)
      .slice(0, 2)
      .forEach((b) => {
        b.disabled = true;
        b.classList.add("eliminated");
      });
    if (!cheatInfiniteLifelines) game.lifelines.fifty = false;
    SFX.lifeline();
    showFeedback("info", "50/50 used - two wrong options eliminated.");
    renderLifelines();
  });

  document.getElementById("ll-double").addEventListener("click", () => {
    if (!game || game.answered || game.doubleDipActive || (!cheatInfiniteLifelines && !game.lifelines.double)) return;
    if (!cheatInfiniteLifelines) game.lifelines.double = false;
    game.doubleDipActive = true;
    SFX.lifeline();
    showFeedback("info", "Double Dip armed - you get two guesses on this question!");
    renderLifelines();
  });

  document.getElementById("ll-swap").addEventListener("click", () => {
    if (!game || game.answered || game.doubleDipUsedGuess || (!cheatInfiniteLifelines && !game.lifelines.swap)) return;

    // Recycle previously swapped-out questions if reserve ever runs dry (e.g. infinite lifelines testing)
    if (game.reserve.length === 0 && Array.isArray(game.swappedOut) && game.swappedOut.length > 0) {
      const currIdx = game.queue[game.qIndex];
      const recycled = shuffle(game.swappedOut.filter((idx) => idx !== currIdx));
      game.reserve.push(...recycled);
      game.swappedOut = [];
    }
    if (game.reserve.length === 0) {
      showToast("No other unused questions left in this track!");
      return;
    }

    // Refund any armed (unused) Double Dip or Triple Time so Swap Q never wastes them!
    if (game.doubleDipActive && !game.doubleDipUsedGuess) {
      game.lifelines.double = true;
    }
    if (game.tripleActive) {
      game.lifelines.triple = true;
    }

    if (!cheatInfiniteLifelines) game.lifelines.swap = false;
    const oldIdx = game.queue[game.qIndex];
    if (Array.isArray(game.swappedOut) && !game.swappedOut.includes(oldIdx)) {
      game.swappedOut.push(oldIdx);
    }
    game.queue[game.qIndex] = game.reserve.shift();
    SFX.lifeline();
    renderQuestion();
    showFeedback("info", "Swap Q used - pulled a brand-new question!");
  });

  document.getElementById("ll-triple").addEventListener("click", () => {
    if (!game || game.answered || game.tripleActive || game.doubleDipUsedGuess || (!cheatInfiniteLifelines && !game.lifelines.triple)) return;
    if (!cheatInfiniteLifelines) game.lifelines.triple = false;
    game.tripleActive = true;
    document.getElementById("question-card").classList.add("hail-mary-active");
    document.getElementById("q-hailmary-banner").classList.remove("hidden");
    document.getElementById("hint-box").classList.remove("hidden");
    SFX.lifeline();
    showFeedback("info", `Triple Time called! Hint revealed + answer correctly for +${TRIPLE_TIME_POINTS} points!`);
    renderLifelines();
  });

  document.getElementById("btn-hint").addEventListener("click", () => {
    if (!game || game.answered) return;
    SFX.click();
    document.getElementById("hint-box").classList.remove("hidden");
  });

  // Click stage box to playfully cycle poses just like the V7 reference!
  const qSpriteStage = document.getElementById("q-sprite-stage");
  function rerollStagePoses() {
    if (!game) return;
    const anims = ["idle", "perform", "celebrate"];
    const nextA = anims[Math.floor(Math.random() * anims.length)];
    const nextB = anims[Math.floor(Math.random() * anims.length)];
    applySprite(document.getElementById("stage-sprite-left"), game.sprites[0].file, nextA);
    applySprite(document.getElementById("stage-sprite-right"), game.sprites[1].file, nextB);
    SFX.click();
  }
  qSpriteStage.addEventListener("click", rerollStagePoses);
  qSpriteStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); rerollStagePoses(); }
  });

  /* -----------------------------------------------------------------------
     MODALS (GRAND CHAMPION & DEBUG CHEAT CONSOLE)
     ----------------------------------------------------------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("hidden");
    initStaticSprites();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  }

  function openChampionModal() {
    SFX.win();
    spawnConfetti(["#ffd24d", "#fb4f14", "#2de072", "#ffffff", "#e24d3b"]);
    openModal("champ-modal");
  }

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.click();
      closeModal(btn.dataset.close);
    });
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  /* -----------------------------------------------------------------------
     ALL 19 DEBUG & LEGACY CHEAT CODES (17 LEGACY + 'debug' + 'singer')
     ----------------------------------------------------------------------- */
  const CHEATS = [
    {
      code: "debug",
      group: "Cheat Console",
      desc: "Opens this Cheat & Debug Console modal with all active codes.",
      run() { openModal("debug-modal"); }
    },
    {
      code: "singer",
      group: "Gameplay & Progress",
      desc: "Jumps straight to a singer-matched music question to test dynamic sprite swaps.",
      run() {
        closeModal("debug-modal");
        if (currentScreen !== "game" || !game || game.track.group !== "music") {
          startRound("50s-easy");
        }
        const bank = game.bank;
        const currQIdx = game.queue[game.qIndex];
        const candidates = bank
          .map((q, idx) => ({ idx, match: resolveMusicSinger(q) }))
          .filter((x) => x.match && x.idx !== currQIdx);
        if (candidates.length > 0) {
          const pick = candidates[Math.floor(Math.random() * candidates.length)];
          game.queue[game.qIndex] = pick.idx;
          renderQuestion();
          const modeLabel = pick.match.timing === "immediate" ? "on stage now" : "era sprite onstage, reveals on answer";
          showToast(`🎤 Loaded ${pick.match.entry.name} question (${modeLabel})!`);
        } else {
          showToast("No available singer questions found in this track.");
        }
      }
    },
    {
      code: "win",
      group: "Gameplay & Progress",
      desc: "Instant-win the current trivia round (20/20 perfect score).",
      run() {
        if (currentScreen !== "game" || !game) startRound("broncos");
        finishRound(20);
        showToast("🏆 Cheat: Instant 20/20 Victory!");
      }
    },
    {
      code: "fail",
      group: "Gameplay & Progress",
      desc: "Instant-fail the current round to preview the Brock Purdy fail screen.",
      run() {
        if (currentScreen !== "game" || !game) startRound("broncos");
        finishRound(7);
        showToast("🏈 Cheat: Triggered Brock Purdy Fail Screen!");
      }
    },
    {
      code: "unlock",
      group: "Gameplay & Progress",
      desc: "Marks all 10 tracks cleared (18/20) & lights up the Champion Trophy.",
      run() {
        TRACKS.forEach((t) => {
          save.cleared[t.id] = true;
          save.scores[t.id] = Math.max(save.scores[t.id] || 0, 18);
        });
        persistSave();
        renderHub();
        SFX.win();
        spawnConfetti();
        showToast("🔓 All 10 tracks unlocked & cleared!");
      }
    },
    {
      code: "champ",
      group: "Gameplay & Progress",
      desc: "Opens the Secret Grand Champion Trophy modal immediately.",
      run() { openChampionModal(); }
    },
    {
      code: "answer",
      group: "Gameplay & Progress",
      desc: "Highlights the correct answer on the current trivia question.",
      run() {
        if (currentScreen !== "game" || !game) {
          showToast("Start a trivia round first to use 'answer'!");
          return;
        }
        const qObj = game.bank[game.queue[game.qIndex]];
        const btn = document.querySelector(`#options-grid .option-btn[data-idx="${qObj.answer}"]`);
        if (btn) btn.classList.add("cheat-highlight");
        SFX.lifeline();
        showToast("👀 Correct answer highlighted in blue!");
      }
    },
    {
      code: "skip",
      group: "Gameplay & Progress",
      desc: "Jumps straight to Question 20/20 with 13 points (one shot to win!).",
      run() {
        if (currentScreen !== "game" || !game) {
          showToast("Start a trivia round first to use 'skip'!");
          return;
        }
        game.qIndex = QUESTIONS_PER_ROUND - 1;
        game.score = PASS_SCORE - 1;
        for (let i = 0; i < game.qIndex; i++) {
          game.dotStates[i] = i < PASS_SCORE - 1 ? "correct" : "wrong";
        }
        renderQuestion();
        showToast("⏩ Skipped to Q20 with 13/20 - clutch time!");
      }
    },
    {
      code: "lifelines",
      group: "Gameplay & Progress",
      desc: "Refills all 4 lifelines (50/50, Double Dip, Swap Q, Triple Time).",
      run() {
        if (!game) {
          showToast("Start a trivia round first to refill lifelines!");
          return;
        }
        game.lifelines = { fifty: true, double: true, swap: true, triple: true };
        renderLifelines();
        SFX.restore();
        showToast("🔋 All 4 lifelines refilled!");
      }
    },
    {
      code: "broncos",
      group: "Gameplay & Progress",
      desc: "Jumps straight into the Denver Broncos spotlight trivia round.",
      run() {
        closeModal("debug-modal");
        startRound("broncos");
        showToast("🐴 Let's Ride - Denver Broncos Spotlight!");
      }
    },
    {
      code: "reset",
      group: "Gameplay & Progress",
      desc: "Wipes all saved scores, unlocks, and card history (fresh start).",
      run() {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
        save = defaultSave();
        isHeatingUp = false;
        cheatInfiniteLifelines = false;
        applyOnFireVisuals();
        repairChristmasLights();
        renderHub();
        showScreen("cover", "xmas");
        showToast("🧹 Save data wiped clean!");
      }
    },
    {
      code: "fire",
      group: "Visual FX & Stage",
      desc: "Toggles 6-Spotlight On-Fire Mode, Neon Glow, Sunburst & Bulb Shatter.",
      run() {
        const nextState = !save.onFire;
        if (nextState) {
          if (game) game.streak = Math.max(3, game.streak);
          setOnFire(true, true);
          if (game) {
            updateGameScoreHud();
            applySprite(document.getElementById("stage-sprite-left"), game.sprites[0].file, "celebrate");
            applySprite(document.getElementById("stage-sprite-right"), game.sprites[1].file, "celebrate");
          }
          SFX.tripleHit();
          spawnConfetti(["#ff512f", "#f09819", "#ffd24d"]);
          showToast("🔥 ON FIRE MODE ON (All 6 Spotlights + Neon Glow)!");
        } else {
          setOnFire(false, false);
          if (game) {
            game.streak = 0;
            updateGameScoreHud();
          }
          repairChristmasLights();
          showToast("❄️ ON FIRE MODE OFF.");
        }
      }
    },
    {
      code: "snow",
      group: "Visual FX & Stage",
      desc: "Toggles Heavy Blizzard Mode (faster compounding snow drift).",
      run() {
        save.prefs.snow = true;
        snowBlizzard = !snowBlizzard;
        initSnowflakes();
        syncPrefButtons();
        showToast(snowBlizzard ? "🌨️ BLIZZARD MODE ON!" : "❄️ Gentle snowfall restored.");
      }
    },
    {
      code: "melt",
      group: "Visual FX & Stage",
      desc: "Melts and clears the bottom snow drift pile immediately.",
      run() { meltSnowDrift(); }
    },
    {
      code: "lights",
      group: "Visual FX & Stage",
      desc: "Repairs all shattered C9 Christmas bulbs & turns border lights back on.",
      run() {
        save.prefs.lights = true;
        persistSave();
        repairChristmasLights();
        syncPrefButtons();
        syncGameBadges();
        SFX.lifeline();
        showToast("💡 All C9 Christmas bulbs repaired & glowing!");
      }
    },
    {
      code: "shatter",
      group: "Visual FX & Stage",
      desc: "Shatters every C9 Christmas bulb on screen with flying glass shards.",
      run() {
        save.prefs.lights = true;
        persistSave();
        syncPrefButtons();
        if (xmasLightsEngine) xmasLightsEngine.triggerShatter(true);
        showToast("💥 Glass shards everywhere! Type 'lights' to repair.");
      }
    },
    {
      code: "chiefs",
      group: "Legacy Easter Eggs",
      desc: "Classic v7 Easter egg: Toggles Infinite Lifelines + Chiefs confetti!",
      run() {
        cheatInfiniteLifelines = !cheatInfiniteLifelines;
        syncGameBadges();
        if (game) renderLifelines();
        SFX.win();
        spawnConfetti(["#E31837", "#FFB81C", "#ffffff"]);
        showToast(cheatInfiniteLifelines
          ? "🏈 CHIEFS MODE ON — Infinite Lifelines!"
          : "🏈 CHIEFS MODE OFF — Normal Lifelines.");
      }
    },
    {
      code: "patriots",
      group: "Legacy Easter Eggs",
      desc: "Classic v7 Easter egg: Sad trombone roast for New England.",
      run() {
        SFX.fail();
        showToast("🎺 BOOO! No Patriots allowed at Mile High!");
      }
    },
    {
      code: "heat",
      group: "Legacy Easter Eggs",
      desc: "Activates Heating Up (4 overhead stage spotlights + bright C9 bulb overload)!",
      run() {
        if (save.onFire) setOnFire(false, false);
        if (lightsShattered) repairChristmasLights();
        isHeatingUp = true;
        if (game) {
          game.streak = 2;
          updateGameScoreHud();
          showFeedback("info", "HE'S HEATING UP! (4 stage spotlights lit - next right answer ignites all 6!)");
        }
        syncLightsState();
        SFX.lifeline();
        spawnConfetti(["#98002E", "#F9A01B", "#ff512f", "#ffffff"]);
        showToast("🔥 HE'S HEATING UP! (4 Overhead Spotlights Lit)");
      }
    }
  ];

  function renderDebugModal() {
    const list = document.getElementById("debug-cheats-list");
    list.innerHTML = "";
    const groups = [...new Set(CHEATS.map((c) => c.group))];

    groups.forEach((groupName) => {
      const heading = document.createElement("h3");
      heading.className = "debug-group-title";
      heading.textContent = groupName;
      list.appendChild(heading);

      CHEATS.filter((c) => c.group === groupName).forEach((cheat) => {
        const row = document.createElement("div");
        row.className = "debug-cheat-row";
        row.innerHTML = `
          <div class="debug-cheat-info">
            <span class="debug-code-pill">${cheat.code}</span>
            <span class="debug-code-desc">${cheat.desc}</span>
          </div>
          <button class="debug-run-btn" data-run="${cheat.code}">RUN</button>
        `;
        row.querySelector(".debug-run-btn").addEventListener("click", () => {
          if (cheat.code !== "debug") closeModal("debug-modal");
          cheat.run();
        });
        list.appendChild(row);
      });
    });
  }

  let keyBuffer = "";
  const MAX_CODE_LEN = Math.max(...CHEATS.map((c) => c.code.length));

  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (e.key === "Escape") {
      closeModal("debug-modal");
      closeModal("champ-modal");
      return;
    }

    if (currentScreen === "game" && game) {
      if (["1", "2", "3", "4"].includes(e.key) && !game.answered) {
        const btn = document.querySelector(`#options-grid .option-btn[data-idx="${Number(e.key) - 1}"]`);
        if (btn && !btn.disabled) handleChoice(Number(e.key) - 1, btn);
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && game.answered) {
        e.preventDefault();
        advanceQuestion();
        return;
      }
    }

    if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
      keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-MAX_CODE_LEN);
      for (const cheat of CHEATS) {
        if (keyBuffer.endsWith(cheat.code)) {
          keyBuffer = "";
          cheat.run();
          break;
        }
      }
    }
  });

  // Mobile-friendly 3-tap trigger on top brand badge to open Debug Modal
  let badgeTaps = 0;
  let badgeTapTimer = null;
  document.getElementById("secret-debug-tap").addEventListener("click", () => {
    badgeTaps++;
    clearTimeout(badgeTapTimer);
    badgeTapTimer = setTimeout(() => (badgeTaps = 0), 900);
    if (badgeTaps >= 3) {
      badgeTaps = 0;
      openModal("debug-modal");
    }
  });

  /* -----------------------------------------------------------------------
     UI EVENT BINDINGS & PREFS SYNC
     ----------------------------------------------------------------------- */
  function syncPrefButtons() {
    const btnL = document.getElementById("btn-toggle-lights");
    const btnS = document.getElementById("btn-toggle-snow");
    const btnA = document.getElementById("btn-toggle-sound");

    btnL.classList.toggle("active", save.prefs.lights);
    btnL.classList.toggle("muted", !save.prefs.lights);
    btnS.classList.toggle("active", save.prefs.snow);
    btnS.classList.toggle("muted", !save.prefs.snow);
    btnA.classList.toggle("active", save.prefs.sound);
    btnA.classList.toggle("muted", !save.prefs.sound);
    btnA.querySelector(".pill-icon").textContent = save.prefs.sound ? "🔊" : "🔇";
  }

  document.getElementById("btn-open-card").addEventListener("click", () => {
    SFX.win();
    save.cardOpened = true;
    persistSave();
    spawnConfetti(["#ffd24d", "#b51f29", "#2de072", "#ffffff"]);
    showScreen("letter", "xmas");
  });

  document.getElementById("btn-enter-hub").addEventListener("click", () => {
    SFX.click();
    renderHub();
    showScreen("hub", "xmas");
  });

  document.getElementById("btn-home").addEventListener("click", () => {
    SFX.click();
    renderHub();
    showScreen("hub", "xmas");
  });

  document.getElementById("btn-quit-game").addEventListener("click", () => {
    SFX.click();
    isHeatingUp = false;
    syncLightsState();
    renderHub();
    showScreen("hub", "xmas");
  });

  document.getElementById("btn-read-card").addEventListener("click", () => {
    SFX.click();
    showScreen("letter", "xmas");
  });

  document.getElementById("btn-open-champ").addEventListener("click", () => {
    openChampionModal();
  });

  document.getElementById("btn-next-question").addEventListener("click", advanceQuestion);

  document.getElementById("btn-play-again").addEventListener("click", () => {
    SFX.click();
    if (game && game.track) startRound(game.track.id);
  });

  document.getElementById("btn-result-hub").addEventListener("click", () => {
    SFX.click();
    renderHub();
    showScreen("hub", "xmas");
  });

  document.getElementById("btn-toggle-lights").addEventListener("click", () => {
    const anyShattered = Boolean(document.querySelector(".screen.active .xmas-bulb.is-shattered"));
    if (save.prefs.lights && (anyShattered || lightsShattered)) {
      repairChristmasLights();
      SFX.lifeline();
      showToast("💡 Shattered C9 bulbs repaired!");
    } else {
      save.prefs.lights = !save.prefs.lights;
      if (save.prefs.lights) {
        lightsShattered = false;
        if (xmasLightsEngine) xmasLightsEngine.refresh();
      } else if (xmasLightsEngine) {
        xmasLightsEngine.clearAll();
      }
      SFX.click();
    }
    persistSave();
    syncPrefButtons();
    syncGameBadges();
  });

  document.getElementById("btn-toggle-snow").addEventListener("click", () => {
    save.prefs.snow = !save.prefs.snow;
    persistSave();
    syncPrefButtons();
    SFX.click();
  });

  function toggleSoundPref() {
    save.prefs.sound = !save.prefs.sound;
    persistSave();
    syncPrefButtons();
    if (save.prefs.sound) SFX.click();
  }
  document.getElementById("btn-toggle-sound").addEventListener("click", toggleSoundPref);

  window.addEventListener("resize", () => {
    resizeCanvases();
    aimStageLights();
    if (xmasLightsEngine) xmasLightsEngine.scheduleRefresh();
  });

  /* -----------------------------------------------------------------------
     BOOT SEQUENCE
     ----------------------------------------------------------------------- */
  xmasLightsEngine = createXmasLightsEngine();
  resizeCanvases();
  initSnowflakes();
  initStaticSprites();
  renderHub();
  renderDebugModal();
  applyOnFireVisuals();
  syncPrefButtons();
  drawSnow();
  drawFX();

  showScreen("cover", "xmas");
})();
