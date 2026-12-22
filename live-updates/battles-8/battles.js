var Battles = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod4) => __copyProps(__defProp({}, "__esModule", { value: true }), mod4);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // town-entry.ts
  var town_entry_exports = {};
  __export(town_entry_exports, {
    ARENA_THEMES: () => ARENA_THEMES,
    BANKABLE: () => BANKABLE,
    BATTLE_TYPES: () => BATTLE_TYPES,
    BEATS: () => BEATS,
    BOARDS: () => BOARDS,
    CATCH_BONUS_LEVELS: () => CATCH_BONUS_LEVELS,
    CHANCE_BASE: () => CHANCE_BASE,
    CHANCE_MAX: () => CHANCE_MAX,
    CHANCE_PER_NEW: () => CHANCE_PER_NEW,
    CLEAN_BONUS_AT: () => CLEAN_BONUS_AT,
    DAMAGE_SCALE: () => DAMAGE_SCALE,
    DEFAULT_CLOCK: () => DEFAULT_CLOCK,
    DEFAULT_OUTFIT: () => DEFAULT_OUTFIT,
    EMPTY_BANK_RECORD: () => EMPTY_BANK_RECORD,
    EMPTY_PEN: () => EMPTY_PEN,
    ENCOUNTER_FROM_KM: () => ENCOUNTER_FROM_KM,
    ENCOUNTER_HOURS: () => ENCOUNTER_HOURS,
    ERG_MAX_CLEAN: () => ERG_MAX_CLEAN,
    FLOOR_DRAIN_A_SECOND: () => FLOOR_DRAIN_A_SECOND,
    FLOOR_HR_SHARE: () => FLOOR_HR_SHARE,
    FLOOR_SHARE: () => FLOOR_SHARE,
    GLANCE: () => GLANCE,
    GRIT_A_ROUND: () => GRIT_A_ROUND,
    GYMS: () => GYMS,
    GYM_MAX_ROUNDS: () => GYM_MAX_ROUNDS,
    HALL_SPOTS: () => HALL_SPOTS,
    HARDEST_UNLOCK_MIN: () => HARDEST_UNLOCK_MIN,
    HubGame: () => HubGame,
    K: () => K2,
    KEPT_BOUTS: () => KEPT_BOUTS,
    KEPT_RIDES: () => KEPT_RIDES,
    LIVE_EASY_S: () => LIVE_EASY_S,
    LIVE_EASY_SHARE: () => LIVE_EASY_SHARE,
    LIVE_PICK_S: () => LIVE_PICK_S,
    LIVE_SPRINT_LEVEL: () => LIVE_SPRINT_LEVEL,
    LIVE_SPRINT_SHARE: () => LIVE_SPRINT_SHARE,
    LIVE_TURN_S: () => LIVE_TURN_S,
    LOOKS: () => LOOKS,
    MAX_CHARGES: () => MAX_CHARGES,
    MAX_CLEAN: () => MAX_CLEAN,
    MAX_FIGHT_ROUNDS: () => MAX_FIGHT_ROUNDS,
    MAX_GRIT: () => MAX_GRIT,
    MAX_LEVEL: () => MAX_LEVEL,
    MAX_OPEN: () => MAX_OPEN,
    MAX_ROUNDS: () => MAX_ROUNDS,
    MAX_UNDER_S: () => MAX_UNDER_S,
    MIN_CLEAN: () => MIN_CLEAN,
    MIN_COVERAGE: () => MIN_COVERAGE,
    MOVES: () => MOVES,
    NO_GYMS: () => NO_GYMS,
    OFF_BIKE_CLEAN: () => OFF_BIKE_CLEAN,
    OVERCOOKED_OVER: () => OVERCOOKED_OVER,
    OWNED_WEIGHT: () => OWNED_WEIGHT,
    PASS_CLEAN: () => PASS_CLEAN,
    PEN_KEPT_RIDES: () => PEN_KEPT_RIDES,
    PET_KINDS: () => PET_KINDS2,
    PUSH_ON: () => PUSH_ON,
    RANKED_LEVEL: () => RANKED_LEVEL,
    RESISTED: () => RESISTED,
    STARTERS: () => STARTERS,
    STARTER_LEVEL: () => STARTER_LEVEL,
    START_GRIT: () => START_GRIT,
    START_RATING: () => START_RATING,
    STAT_KEYS: () => STAT_KEYS,
    SUPER: () => SUPER,
    TEAM_SIZE: () => TEAM_SIZE,
    TIRED_RIDE_MIN: () => TIRED_RIDE_MIN,
    TRAINERS: () => TRAINERS,
    TURN_CLOCKS: () => TURN_CLOCKS,
    WILD_LEGS: () => WILD_LEGS,
    WILD_LEVEL_OVER: () => WILD_LEVEL_OVER,
    WILD_POWER: () => WILD_POWER,
    XP_CURVE: () => XP_CURVE,
    activePet: () => activePet,
    arenaBeats: () => arenaBeats,
    arenaPet: () => arenaPet,
    arenaPetArt: () => arenaPetArt,
    askSeconds: () => askSeconds,
    bandAt: () => bandAt,
    bankRide: () => bankRide,
    bankSavedRide: () => bankSavedRide,
    battleFtp: () => battleFtp,
    boutView: () => boutView,
    canUse: () => canUse,
    cardOf: () => cardOf,
    catchBonus: () => catchBonus,
    charges: () => charges,
    chargesFor: () => chargesFor,
    clampLevel: () => clampLevel,
    cleanFromInBand: () => cleanFromInBand,
    costOf: () => costOf,
    createArena: () => createArena,
    defaultName: () => defaultName,
    drainFloor: () => drainFloor,
    effectiveness: () => effectiveness,
    effortsIn: () => effortsIn,
    encounterChance: () => encounterChance,
    encounterFor: () => encounterFor,
    enterGym: () => enterGym,
    expected: () => expected,
    fightWith: () => fightWith,
    floorWatts: () => floorWatts,
    gymById: () => gymById,
    gymOpen: () => gymOpen,
    hallGuests: () => hallGuests,
    isLiveBout: () => isLiveBout,
    isOpen: () => isOpen,
    isTired: () => isTired,
    judgeAsk: () => judgeAsk,
    keepCaught: () => keepCaught,
    leaderPets: () => leaderPets,
    letGo: () => letGo,
    levelForXp: () => levelForXp,
    levelOneShare: () => levelOneShare,
    liveDesired: () => liveDesired,
    livePhase: () => livePhase,
    lockerKind: () => lockerKind,
    mergePens: () => mergePens,
    moveById: () => moveById,
    movesForType: () => movesForType,
    newBout: () => newBout,
    nextLook: () => nextLook,
    onPoints: () => onPoints,
    other: () => other2,
    penAfterRide: () => penAfterRide,
    petDef: () => petDef,
    petForBout: () => petForBout,
    petKind: () => petKind,
    pickOf: () => pickOf,
    pickStarter: () => pickStarter,
    playRound: () => playRound,
    playTurns: () => playTurns,
    possibleKinds: () => possibleKinds,
    practiceLevel: () => practiceLevel,
    ratingSwing: () => ratingSwing,
    readBankRecord: () => readBankRecord,
    readBoardRows: () => readBoardRows,
    readBoutRows: () => readBoutRows,
    readGyms: () => readGyms,
    readPen: () => readPen,
    readTurn: () => readTurn,
    renamePet: () => renamePet,
    replay: () => replay,
    replayGym: () => replayGym,
    replayPractice: () => replayPractice,
    replayWild: () => replayWild,
    resolveBody: () => resolveBody,
    resolveLook: () => resolveLook,
    restAfterRide: () => restAfterRide,
    rideMove: () => rideMove,
    samplesOf: () => samplesOf,
    secondsUnder: () => secondsUnder,
    sortBoard: () => sortBoard,
    spend: () => spend,
    stagePet: () => stagePet,
    startGym: () => startGym,
    startMatch: () => startMatch,
    startWildFight: () => startWildFight,
    statAt: () => statAt,
    statTotal: () => statTotal,
    statsAt: () => statsAt,
    streamOf: () => streamOf,
    strikeDamage: () => strikeDamage,
    swapIn: () => swapIn,
    takeGymTurn: () => takeGymTurn,
    takePracticeTurn: () => takePracticeTurn,
    takeWildTurn: () => takeWildTurn,
    teamProblem: () => teamProblem,
    tireForLostBouts: () => tireForLostBouts,
    tireTeam: () => tireTeam,
    trainerById: () => trainerById,
    turnProblem: () => turnProblem,
    wildPet: () => wildPet,
    wildTurn: () => wildTurn,
    wildTurnProblem: () => wildTurnProblem,
    xpForLevel: () => xpForLevel
  });

  // ../CrankHog/src/core/pixel-road/color.ts
  function hex(h) {
    const n2 = parseInt(h.slice(1), 16);
    return pack(n2 >> 16 & 255, n2 >> 8 & 255, n2 & 255);
  }
  function pack(r, g, b2, a = 255) {
    return (a & 255) << 24 | (b2 & 255) << 16 | (g & 255) << 8 | r & 255;
  }
  function red(p) {
    return p & 255;
  }
  function green(p) {
    return p >>> 8 & 255;
  }
  function blue(p) {
    return p >>> 16 & 255;
  }
  function alpha(p) {
    return p >>> 24 & 255;
  }
  function mix(a, b2, t) {
    const u = 1 - t;
    return pack(Math.round(red(a) * u + red(b2) * t), Math.round(green(a) * u + green(b2) * t), Math.round(blue(a) * u + blue(b2) * t));
  }
  function hsl(h, s, l) {
    const k = (n2) => (n2 + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n2) => l - a * Math.max(-1, Math.min(k(n2) - 3, Math.min(9 - k(n2), 1)));
    return pack(Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255));
  }
  var SEEN = new Uint32Array(8);
  var TIMES = new Uint32Array(8);

  // ../CrankHog/src/core/avatar/art.ts
  var Art = class {
    constructor(w, h) {
      this.w = w;
      this.h = h;
      __publicField(this, "px");
      this.px = new Uint32Array(w * h);
    }
    get(x, y) {
      const X = Math.round(x);
      const Y = Math.round(y);
      return X < 0 || Y < 0 || X >= this.w || Y >= this.h ? 0 : this.px[Y * this.w + X] ?? 0;
    }
    dot(x, y, c) {
      const X = Math.round(x);
      const Y = Math.round(y);
      if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) return;
      this.px[Y * this.w + X] = c >>> 0;
    }
    rect(x, y, w, h, c) {
      for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) this.dot(x + xx, y + yy, c);
    }
    /** A line with a square brush `th` px across. */
    line(x0, y0, x1, y1, c, th = 1) {
      let X0 = Math.round(x0);
      let Y0 = Math.round(y0);
      const X1 = Math.round(x1);
      const Y1 = Math.round(y1);
      const dx = Math.abs(X1 - X0);
      const sx = X0 < X1 ? 1 : -1;
      const dy = -Math.abs(Y1 - Y0);
      const sy = Y0 < Y1 ? 1 : -1;
      let err = dx + dy;
      const o = Math.floor((th - 1) / 2);
      for (; ; ) {
        this.rect(X0 - o, Y0 - o, th, th, c);
        if (X0 === X1 && Y0 === Y1) break;
        const e2 = 2 * err;
        if (e2 >= dy) {
          err += dy;
          X0 += sx;
        }
        if (e2 <= dx) {
          err += dx;
          Y0 += sy;
        }
      }
    }
    /** A filled ellipse; `keep` picks which of its pixels to paint. */
    ellipse(cx, cy, rx, ry, c, keep) {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
          const u = (x - cx) / (rx + 0.35);
          const v = (y - cy) / (ry + 0.35);
          if (u * u + v * v <= 1 && (!keep || keep(x, y))) this.dot(x, y, c);
        }
    }
    /** A ring one pixel thick. */
    ring(cx, cy, r, c, th = 1) {
      for (let y = Math.floor(cy - r - th); y <= Math.ceil(cy + r + th); y++)
        for (let x = Math.floor(cx - r - th); x <= Math.ceil(cx + r + th); x++) {
          const d = Math.hypot(x - cx, y - cy);
          if (d <= r + 0.5 && d > r + 0.5 - th) this.dot(x, y, c);
        }
    }
    /** Fills a polygon, row by row. */
    poly(pts, c) {
      const ys = pts.map((p) => p[1]);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        const xs = [];
        for (let i = 0; i < pts.length; i++) {
          const [x0, y0] = pts[i];
          const [x1, y1] = pts[(i + 1) % pts.length];
          if (y0 <= y && y < y1 || y1 <= y && y < y0) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0));
        }
        xs.sort((a, b2) => a - b2);
        for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x <= Math.round(xs[i + 1]); x++) this.dot(x, y, c);
      }
    }
    /** Repaints the opaque pixels `where` says, with what `paint` gives (null leaves one). */
    each(where, paint) {
      for (let y = 0; y < this.h; y++)
        for (let x = 0; x < this.w; x++) {
          const c = this.px[y * this.w + x];
          if (!alpha(c) || !where(x, y, c)) continue;
          const n2 = paint(x, y, c);
          if (n2 !== null) this.px[y * this.w + x] = n2 >>> 0;
        }
    }
    /** Rings every opaque pixel in `c`, on its four sides. */
    outline(c) {
      const src = this.px.slice();
      const { w, h } = this;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          if (alpha(src[i] ?? 0)) continue;
          if (x > 0 && alpha(src[i - 1] ?? 0) || x < w - 1 && alpha(src[i + 1] ?? 0) || y > 0 && alpha(src[i - w] ?? 0) || y < h - 1 && alpha(src[i + w] ?? 0)) this.px[i] = c >>> 0;
        }
    }
    /**
     * Lays `src`'s opaque pixels over this one's, shifted by (dx, dy) and squeezed across by `sx` round column `about`
     * (a negative `sx` mirrors it): how the avatar turns round.
     */
    paste(src, dx = 0, dy = 0, sx = 1, about = 0) {
      if (Math.abs(sx) < 0.04) return;
      if (sx === 1 && Number.isInteger(dx) && Number.isInteger(dy)) {
        for (let fy = Math.max(0, -dy); fy < Math.min(src.h, this.h - dy); fy++)
          for (let fx = Math.max(0, -dx); fx < Math.min(src.w, this.w - dx); fx++) {
            const c = src.px[fy * src.w + fx];
            if (alpha(c)) this.px[(fy + dy) * this.w + fx + dx] = c;
          }
        return;
      }
      for (let y = 0; y < this.h; y++)
        for (let x = 0; x < this.w; x++) {
          const fx = sx === 1 ? x - dx : Math.floor((x - dx - about) / sx + about + 0.5);
          const fy = y - dy;
          if (fx < 0 || fy < 0 || fx >= src.w || fy >= src.h) continue;
          const c = src.px[fy * src.w + fx];
          if (alpha(c)) this.px[y * this.w + x] = c;
        }
    }
  };

  // ../CrankHog/src/core/wardrobe/colours.ts
  var EARLY_COLOURS = [
    { unlock: { kind: "rides", count: 1 }, jersey: { id: "jersey.plain-red", name: "Red", colour: "#d7263d" }, pants: { id: "pants.plain-grey", name: "Grey", colour: "#5b616b" } },
    { unlock: { kind: "rides", count: 3 }, jersey: { id: "jersey.plain-blue", name: "Blue", colour: "#2456c9" }, pants: { id: "pants.plain-white", name: "White", colour: "#ecebe6" } },
    { unlock: { kind: "hours", hours: 5 }, jersey: { id: "jersey.plain-green", name: "Green", colour: "#1f9d55" }, pants: { id: "pants.plain-red", name: "Red", colour: "#b8232f" } },
    { unlock: { kind: "distance", km: 100 }, jersey: { id: "jersey.plain-yellow", name: "Yellow", colour: "#f2c230" }, pants: { id: "pants.plain-blue", name: "Blue", colour: "#23408e" } },
    { unlock: { kind: "rides", count: 10 }, jersey: { id: "jersey.plain-black", name: "Black", colour: "#1b1d22" }, pants: { id: "pants.plain-green", name: "Green", colour: "#1d6b3f" } },
    { unlock: { kind: "hours", hours: 10 }, jersey: { id: "jersey.plain-white", name: "White", colour: "#f2f2ee" }, pants: { id: "pants.plain-brown", name: "Brown", colour: "#6b4a2e" } },
    { unlock: { kind: "distance", km: 250 }, jersey: { id: "jersey.plain-orange", name: "Orange", colour: "#ec7a1c" }, pants: { id: "pants.plain-olive", name: "Olive", colour: "#5d6232" } },
    { unlock: { kind: "hours", hours: 20 }, jersey: { id: "jersey.plain-purple", name: "Purple", colour: "#6b3fb3" }, pants: { id: "pants.plain-burgundy", name: "Burgundy", colour: "#6e1f2e" } }
  ];

  // ../CrankHog/src/core/wardrobe/look.ts
  var EXTRA_SLOTS = ["hat", "face", "back", "bits", "wheels", "trail", "pet", "aura"];
  var SLOTS = ["helmet", "jersey", "pants", "bike", "eyewear", ...EXTRA_SLOTS];
  var ACCENT = "accent";
  var SKIN = "#efb98f";
  var GLOVES = "#17191e";
  var SHOP_COSTUMES = ["tourist", "farmer", "suit", "banana", "hotdog", "dino", "astro", "jester", "hogsuit", "chef", "lifeguard"];
  var COACH_COSTUMES = ["tracksuit", "toga", "santa", "guard"];
  var COSTUME_PATTERNS = ["hivis", "hawaiian", "muscles", "tux", "surcoat", ...SHOP_COSTUMES, ...COACH_COSTUMES];
  var RIDER_PATTERNS = ["skeleton", "hog-rider", "clav"];

  // ../CrankHog/src/core/wardrobe/costumes.ts
  var isShopCostume = (pattern2) => SHOP_COSTUMES.includes(pattern2);
  var shopCostume = (j) => isShopCostume(j.pattern) ? j.pattern : null;
  var COSTUME_INK = {
    tourist: { shirt: "#efe6cf", shirtD: "#cbbf9f", stripe: "#6fa8d6", hat: "#c8b48a", hatD: "#a8946a", band: "#7a5230", bag: "#1fa59a", bagD: "#137a72", camera: "#1b1d22", lens: "#6b7380", silver: "#c9ccd1", strap: "#2a2f3c", socks: "#f4f4f0", sandal: "#8a5a33" },
    farmer: { shirt: "#b8302a", shirtD: "#7a1f1a", denim: "#3d5a8a", denimD: "#2c4268", brass: "#d9a82a", straw: "#e2c46a", strawD: "#c4a24a", band: "#a8212b", wood: "#b07a45", woodD: "#7a5230", tine: "#c9ccd1", boots: "#5a3a1e" },
    suit: { jacket: "#2b3a55", jacketD: "#1e2a40", shirt: "#cfe0f2", tie: "#9b1c2c", tieD: "#6e1220", stripe: "#f2c230", trousers: "#3a3f4a", shoes: "#15161a", case: "#6b4428", caseD: "#4a2e18", clasp: "#f2c230", rack: "#9aa3ad" },
    banana: { peel: "#f5d33a", peelD: "#d4a92a", ridge: "#e0b52a", spot: "#8a5a2a", tip: "#5a3a1e", stalk: "#8a8a3a", stalkD: "#5a5a24" },
    hotdog: { bun: "#d99a4e", bunD: "#b07a38", bunL: "#f0c27a", sausage: "#b8553a", sausageD: "#8f3d28", sausageL: "#d48a55", mustard: "#f2c230", mustardD: "#c9a227" },
    dino: { green: "#3f9a4a", greenD: "#2c6e34", belly: "#b4dc78", teeth: "#f4f4f0", eye: "#f2c230", pupil: "#1b1d22", claw: "#efe6cf" },
    astro: { suit: "#eef1f5", suitD: "#c9d1dc", seam: "#9aa3ad", visor: "#d9a82a", visorL: "#fff3b0", panel: "#2456c9", light: "#37b858", tether: "#c9d1dc", boots: "#b9c0c8" },
    jester: { red: "#c8102e", redD: "#8f0b20", gold: "#f2c230", goldD: "#b8862b", green: "#2fa35a", bell: "#f2c230", bellD: "#8a6a1e" },
    hogsuit: { brown: "#8a5a3a", brownD: "#6b4428", belly: "#b07a50", snout: "#c4946a", snoutEnd: "#a87850", nostril: "#3b2518", trotter: "#3b2518" },
    chef: { white: "#f4f4f0", whiteD: "#c9d1dc", button: "#3a3d44", trousers: "#5b616b", check: "#3a3d44", whisk: "#aab3bd", handle: "#a8212b", cage: "#2a2f3c" },
    lifeguard: { top: "#f2c230", topD: "#c9a227", red: "#c42a2a", redD: "#8f1d1d", zinc: "#f4f4f0", whistle: "#d9dde3", cord: "#c42a2a" }
  };
  var COACH_INK = {
    tracksuit: { base: "#1f7a5c", dark: "#155a43", stripe: "#f4f4f0", zip: "#c9ccd1" },
    toga: { cloth: "#f4f1e6", fold: "#d9d3c2", border: "#5b3a8c", belt: "#d9a82a", sandal: "#8a5a33" },
    santa: { red: "#8c1a10", dark: "#64120b", fur: "#f4f4f0", belt: "#1b1d22", buckle: "#f2c230", boots: "#1b1d22" },
    guard: { top: "#f2c230", topD: "#c9a227", red: "#8c1a10", whistle: "#d9dde3" }
  };
  var whole = (c, shoes) => ({ pattern: "knickers", base: c, trim: c, socks: c, shoes });
  var COSTUME_PANTS = {
    tourist: { pattern: "knickers", base: COSTUME_INK.tourist.hat, trim: COSTUME_INK.tourist.socks, socks: COSTUME_INK.tourist.socks, shoes: COSTUME_INK.tourist.sandal },
    farmer: { pattern: "jeans", base: COSTUME_INK.farmer.denim, trim: "#5a7aaa", socks: "#e8ecf0", shoes: COSTUME_INK.farmer.boots },
    suit: { pattern: "tights", base: COSTUME_INK.suit.trousers, trim: COSTUME_INK.suit.trousers, socks: "#1b1d22", shoes: COSTUME_INK.suit.shoes },
    banana: whole(COSTUME_INK.banana.peel, COSTUME_INK.banana.tip),
    dino: whole(COSTUME_INK.dino.green, COSTUME_INK.dino.greenD),
    astro: whole(COSTUME_INK.astro.suit, COSTUME_INK.astro.boots),
    jester: { pattern: "knickers", base: COSTUME_INK.jester.red, trim: COSTUME_INK.jester.gold, socks: COSTUME_INK.jester.gold, shoes: COSTUME_INK.jester.green },
    hogsuit: whole(COSTUME_INK.hogsuit.brown, COSTUME_INK.hogsuit.trotter),
    chef: { pattern: "tights", base: COSTUME_INK.chef.trousers, trim: COSTUME_INK.chef.trousers, socks: "#1b1d22", shoes: "#1b1d22" },
    lifeguard: { pattern: "bibs", base: COSTUME_INK.lifeguard.red, trim: COSTUME_INK.lifeguard.red, socks: "#f4f4f0" }
  };
  var LONG_SLEEVES = /* @__PURE__ */ new Set(["suit", "banana", "dino", "astro", "jester", "hogsuit", "chef"]);
  var costumeHat = (look) => look.hat.kind === "none";

  // ../CrankHog/src/core/wardrobe/riders.ts
  var DEEP = { purple: "#2b0046", violet: "#a83bff", yellow: "#fffb00", cyan: "#00ffea" };
  var BONE = "#e9e4d4";
  var SUIT = "#15161a";
  var HIDE = "#8a5a3a";
  var HIDE_DARK = "#5e3b24";
  var BELLY = "#b08560";
  var SNOUT = "#a8744c";
  var SNOUT_DISC = "#7d4f32";
  var TUSK = "#efe6cf";
  var HOOF = "#2a1d15";
  var CLAV_SKIN = "#c78e6d";
  var CLAV_HAIR = "#1b1511";
  var isRider = (j) => RIDER_PATTERNS.includes(j.pattern);
  var riderOf = (j) => isRider(j) ? j.pattern : null;
  function riderOver(look) {
    switch (riderOf(look.jersey)) {
      case "skeleton":
        return { ...look, pants: { pattern: "tights", base: SUIT, trim: SUIT, socks: SUIT }, body: { ...look.body, skin: BONE } };
      case "hog-rider":
        return {
          ...look,
          pants: { pattern: "tights", base: HIDE, trim: HIDE_DARK, socks: HIDE },
          eyewear: { ...look.eyewear, shape: "none" },
          face: { kind: "none" },
          body: { ...look.body, sex: "male", skin: HIDE }
        };
      case "clav":
        return {
          ...look,
          pants: { pattern: "panel", base: DEEP.purple, trim: DEEP.cyan, socks: DEEP.yellow },
          eyewear: { ...look.eyewear, shape: "none" },
          hat: { kind: "none" },
          face: { kind: "none" },
          body: { sex: "male", skin: CLAV_SKIN, hair: CLAV_HAIR }
        };
      default:
        return look;
    }
  }

  // ../CrankHog/src/core/wardrobe/catalog.ts
  var FREE = { kind: "free" };
  var SPQR = { kind: "secret", id: "spqr" };
  var MOG = { kind: "secret", id: "mog" };
  var BRONZE = "#b8862b";
  var ROMAN_RED = "#a8212b";
  var GOLD = "#d4a72c";
  var CHROME = "#c9ccd1";
  var achievement = (...ids) => ({ kind: "achievement", ids });
  var item = (slot, name, label2, look, unlock) => ({
    id: `${slot}.${name}`,
    slot,
    name: label2,
    look,
    unlock
  });
  var helmets = [
    // the Pixel Road rider's own helmet: white with a côte d'azur stripe
    item("helmet", "road-white", "Road, white", { shape: "road", shell: "#f2f6fb", trim: "#77c3ff" }, FREE),
    item("helmet", "road-black", "Road, black", { shape: "road", shell: "#1b1d22", trim: "#f3f3f0" }, FREE),
    item("helmet", "aero", "Aero", { shape: "aero", shell: "#e8e8e4", trim: "#2456c9" }, { kind: "hours", hours: 100 }),
    item("helmet", "leather", "Leather hairnet", { shape: "leather", shell: "#6b3f22", trim: "#2a1a10" }, { kind: "achievement", ids: ["ftp-test"] }),
    item("helmet", "climber", "Climber's dots", { shape: "road", shell: "#f5f3ec", trim: "#d7263d", dots: true }, { kind: "month-goal", goal: "climb" }),
    item("helmet", "visor", "Track visor", { shape: "visor", shell: "#1b1d22", trim: "#3a8fd6" }, { kind: "achievement", ids: ["wkg-4"] }),
    item("helmet", "road-red", "Road, red", { shape: "road", shell: "#d7263d", trim: "#f2f2ee" }, { kind: "rides", count: 5 }),
    item("helmet", "road-yellow", "Road, yellow", { shape: "road", shell: "#f2c230", trim: "#1b1d22" }, { kind: "hours", hours: 15 }),
    // a cotton cap, the peak flipped up, a red band round it
    item("helmet", "cap", "Cotton cap", { shape: "cap", shell: "#f2f2ee", trim: "#d7263d" }, { kind: "rides", count: 25 }),
    item("helmet", "cap-navy", "Cotton cap, navy", { shape: "cap", shell: "#1b2a4a", trim: "#f2c230" }, achievement("week-5")),
    item("helmet", "trail", "Trail", { shape: "mtb", shell: "#5d6232", trim: "#ec7a1c" }, { kind: "distance", km: 1500 }),
    item("helmet", "propeller", "Propeller cap", { shape: "propeller", shell: "#2456c9", trim: "#f2c230", crest: "#d7263d" }, achievement("sprint-1000")),
    item("helmet", "aero-gold", "Aero, gold", { shape: "aero", shell: GOLD, trim: "#1b1d22" }, { kind: "hours", hours: 250 }),
    item("helmet", "visor-gold", "Track visor, gold", { shape: "visor", shell: "#1b1d22", trim: GOLD }, achievement("wkg-4.5")),
    item("helmet", "chrome", "Chrome", { shape: "road", shell: CHROME, trim: "#3a3d44" }, { kind: "rides", count: 250 }),
    // a full-face bronze helm with an eye slot and nose guard, and a tall plume front to back
    item("helmet", "crested", "Centurion helm", { shape: "crested", shell: BRONZE, trim: "#7a5a1e", crest: ROMAN_RED }, SPQR)
  ];
  var jerseys = [
    item("jersey", "plain", "Plain", { pattern: "plain", base: ACCENT, trim: [] }, FREE),
    item("jersey", "band", "Club band", { pattern: "band", base: "#f2f2ee", trim: [ACCENT] }, FREE),
    item("jersey", "hoops", "Hoops", { pattern: "hoops", base: "#1b2a4a", trim: ["#f2c230"] }, { kind: "distance", km: 1e3 }),
    item("jersey", "sash", "Sash", { pattern: "sash", base: "#f2f2ee", trim: ["#d7263d"] }, { kind: "rides", count: 100 }),
    item("jersey", "dots", "Polka dot", { pattern: "dots", base: "#f5f3ec", trim: ["#d7263d"] }, { kind: "month-goal", goal: "climb" }),
    // the velodrome's four lines, top to bottom: stayers', sprinters', measurement, côte d'azur
    item("jersey", "lanes", "Track lines", { pattern: "lanes", base: "#f2f2ee", trim: ["#1e59cd", "#e0383b", "#13213c", "#77c3ff"] }, { kind: "month-goal", goal: "time" }),
    item("jersey", "stripes", "Pinstripes", { pattern: "stripes", base: "#f2f2ee", trim: ["#1b2a4a"] }, { kind: "rides", count: 20 }),
    item("jersey", "chevron", "Chevron", { pattern: "chevron", base: "#1b1d22", trim: ["#f2c230"] }, { kind: "hours", hours: 30 }),
    item("jersey", "halves", "Halves", { pattern: "halves", base: "#d7263d", trim: ["#f2f2ee"] }, { kind: "distance", km: 750 }),
    item("jersey", "hoops-green", "Hoops, green", { pattern: "hoops", base: "#1d6b3f", trim: ["#f2f2ee"] }, { kind: "rides", count: 50 }),
    // gold stars on the night sky
    item("jersey", "starry", "Starry night", { pattern: "dots", base: "#13213c", trim: ["#f2c230"] }, achievement("night-owl")),
    item("jersey", "sunrise", "Sunrise fade", { pattern: "fade", base: "#6b3fb3", trim: ["#ec7a1c"] }, achievement("early-bird")),
    item("jersey", "ocean", "Ocean fade", { pattern: "fade", base: "#1b2a4a", trim: ["#4fb3d9"] }, { kind: "distance", km: 2e3 }),
    item("jersey", "sunset-lines", "Sunset lines", { pattern: "lanes", base: "#1b1d22", trim: ["#f2c230", "#ec7a1c", "#d7263d", "#6b3fb3"] }, achievement("tss-100")),
    item("jersey", "checker", "Chequered", { pattern: "checker", base: "#f2f2ee", trim: ["#1b1d22"] }, { kind: "journeys", count: 5 }),
    item("jersey", "flames", "Flames", { pattern: "flames", base: "#1b1d22", trim: ["#d7263d", "#f2c230"] }, achievement("kj-1000")),
    item("jersey", "gold", "Gold", { pattern: "band", base: GOLD, trim: ["#1b1d22"] }, { kind: "distance", km: 1e4 }),
    // trims: the sculpting's shadow, then its shine
    item("jersey", "cuirass", "Breastplate and cape", { pattern: "cuirass", base: BRONZE, trim: ["#7a5a1e", "#e8c374"], cape: ROMAN_RED }, SPQR)
  ];
  var pants = [
    item("pants", "bibs-black", "Bibs, black", { pattern: "bibs", base: "#17191e", trim: "#17191e", socks: "#f1f1ee" }, FREE),
    item("pants", "bibs-navy", "Bibs, navy", { pattern: "bibs", base: "#2e3a5c", trim: "#2e3a5c", socks: "#f1f1ee" }, FREE),
    item("pants", "panel", "Side panel", { pattern: "panel", base: "#17191e", trim: "#d7263d", socks: "#f1f1ee" }, { kind: "hours", hours: 50 }),
    item("pants", "tights", "Tights", { pattern: "tights", base: "#17191e", trim: "#3a3d44", socks: "#17191e" }, { kind: "distance", km: 2500 }),
    item("pants", "knickers", "Knickers and argyles", { pattern: "knickers", base: "#6b4a2e", trim: "#d7263d", socks: "#1f9d55" }, { kind: "achievement", ids: ["early-bird", "night-owl"] }),
    item("pants", "warmers", "Knee warmers", { pattern: "warmers", base: "#17191e", trim: "#17191e", socks: "#f1f1ee" }, { kind: "solo", id: "streak-7" }),
    item("pants", "panel-blue", "Side panel, blue", { pattern: "panel", base: "#17191e", trim: "#2456c9", socks: "#f1f1ee" }, { kind: "hours", hours: 25 }),
    item("pants", "jeans", "Rolled jeans", { pattern: "jeans", base: "#2e4a7a", trim: "#9fb4d0", socks: "#d7263d" }, achievement("week-3")),
    item("pants", "trail", "Trail shorts", { pattern: "baggies", base: "#5d6232", trim: "#3a3d44", socks: "#1b1d22" }, { kind: "distance", km: 1500 }),
    item("pants", "tweed", "Tweed knickers", { pattern: "knickers", base: "#6e6a60", trim: "#d7263d", socks: "#1f9d55" }, { kind: "distance", km: 3e3 }),
    item("pants", "panel-gold", "Side panel, gold", { pattern: "panel", base: "#17191e", trim: GOLD, socks: "#f1f1ee" }, { kind: "hours", hours: 150 }),
    item("pants", "tights-navy", "Tights, navy", { pattern: "tights", base: "#1b2a4a", trim: "#3a3d44", socks: "#1b2a4a" }, { kind: "distance", km: 4e3 }),
    // a red tunic under bronze shin guards, and leather sandal straps
    item("pants", "greaves", "Leg armour", { pattern: "greaves", base: ROMAN_RED, trim: BRONZE, socks: "#6b3f22" }, SPQR)
  ];
  var bikes = [
    item("bike", "road", "Road", { frame: "road", colour: "#dfe5ee", trim: "#9aa6b8", wheels: "spoked" }, FREE),
    item("bike", "steel", "Steel classic", { frame: "steel", colour: "#2a5a8c", trim: "#c9ccd1", wheels: "spoked" }, FREE),
    item("bike", "aero", "Aero", { frame: "aero", colour: "#1b1d22", trim: "#d7263d", wheels: "deep" }, { kind: "distance", km: 5e3 }),
    item("bike", "track", "Track", { frame: "track", colour: "#f2f2ee", trim: "#1b1d22", wheels: "deep" }, { kind: "solo", id: "journey" }),
    item("bike", "tt", "Time trial", { frame: "tt", colour: "#1b1d22", trim: "#f2c230", wheels: "disc" }, { kind: "solo", id: "workout-2h" }),
    item("bike", "gravel", "Gravel", { frame: "gravel", colour: "#5d6232", trim: "#c9a227", wheels: "spoked" }, { kind: "solo", id: "climb-2000" }),
    item("bike", "road-red", "Road, red", { frame: "road", colour: "#d7263d", trim: "#f2f2ee", wheels: "spoked" }, { kind: "rides", count: 15 }),
    item("bike", "steel-green", "Steel, racing green", { frame: "steel", colour: "#1d6b3f", trim: GOLD, wheels: "spoked" }, { kind: "hours", hours: 40 }),
    item("bike", "aero-white", "Aero, white", { frame: "aero", colour: "#f2f2ee", trim: "#2456c9", wheels: "deep" }, achievement("wkg-3.5")),
    item("bike", "mtb", "Mountain bike", { frame: "mtb", colour: "#ec7a1c", trim: "#1b1d22", wheels: "spoked" }, { kind: "climb", m: 1e4 }),
    item("bike", "track-gold", "Track, gold", { frame: "track", colour: GOLD, trim: "#1b1d22", wheels: "deep" }, { kind: "journeys", count: 10 }),
    item("bike", "chrome", "Chrome", { frame: "road", colour: CHROME, trim: "#1b1d22", wheels: "deep" }, { kind: "distance", km: 2e4 }),
    item("bike", "chariot", "War chariot", { frame: "chariot", colour: "#3a2414", trim: BRONZE, wheels: "spoked", spokes: ROMAN_RED }, SPQR)
  ];
  var eyewear = [
    item("eyewear", "none", "None", { shape: "none", frame: "#1b1d22", lens: "#1b1d22" }, FREE),
    item("eyewear", "classic", "Classic shades", { shape: "wrap", frame: "#1b1d22", lens: "#2a2f3c" }, { kind: "rides", count: 2 }),
    item("eyewear", "mirror-blue", "Mirrored, blue", { shape: "wrap", frame: "#f2f2ee", lens: "#3a8fd6" }, { kind: "hours", hours: 20 }),
    item("eyewear", "round", "Round specs", { shape: "round", frame: "#6b3f22", lens: "#cfe0ec" }, achievement("workout")),
    item("eyewear", "goggles", "Racing goggles", { shape: "goggles", frame: "#6b3f22", lens: "#7fb3c8" }, { kind: "hours", hours: 75 }),
    item("eyewear", "mirror-gold", "Mirrored, gold", { shape: "wrap", frame: "#1b1d22", lens: GOLD }, { kind: "hours", hours: 100 }),
    item("eyewear", "shield", "Shield", { shape: "shield", frame: "#f2f2ee", lens: "#ec7a1c" }, achievement("two-hours"))
  ];
  var minutes = (min) => ({ kind: "minutes", min });
  var HATCH = { kind: "hatch", min: 3e4, rideMin: 90 };
  function rung(slot, name, label2, look, min, blurb, more = {}) {
    return { ...item(slot, name, label2, look, minutes(min)), blurb, ...more };
  }
  var extra = (slot, kind2, label2, min, blurb, more = {}) => rung(slot, kind2, label2, { kind: kind2 }, min, blurb, more);
  var none = (slot, label2 = "None") => item(slot, "none", label2, { kind: "none" }, FREE);
  var sword = (step) => ({ line: { name: "Sword", step } });
  var dragon = (step) => ({ line: { name: "Dragon", step } });
  var costumes = [
    rung("jersey", "hivis", "Hi-vis vest", { pattern: "hivis", base: "#c8f02a", trim: ["#e8ecf0"] }, 600, "Ten hours in, and safety first. Two silver bands, visible from space."),
    rung("jersey", "hawaiian", "Hawaiian shirt", { pattern: "hawaiian", base: "#127f86", trim: ["#f2c230", "#f4f4f0", "#e0383b", "#2fa35a"] }, 4500, "Loud flowers on a teal shirt. Recovery rides only, by law."),
    rung("jersey", "muscles", "Muscle suit", { pattern: "muscles", base: "#efb98f", trim: ["#d9a07a"] }, 9999, "Painted-on abs and pecs. Velcro at the back. Fools nobody."),
    rung("jersey", "tux", "Tuxedo", { pattern: "tux", base: "#15161a", trim: ["#f4f4f0", "#c8102e"] }, 11e3, "Black jacket, white shirt, bow tie. For racing at weddings."),
    // a gold chevron on burgundy (never a cross: no flag, no emblem; Ray's call)
    rung("jersey", "knight", "Knight's surcoat", { pattern: "surcoat", base: "#7a1f2e", trim: ["#f2c230", "#8d949c", "#b9c0c8"] }, 32e3, "Burgundy over chainmail, with a gold chevron. Wear it with the sword.")
  ];
  var hats = [
    none("hat"),
    extra("hat", "party", "Party hat", 120, "Two hours in. Somebody should celebrate, and the coach won't."),
    extra("hat", "cone", "Traffic cone", 1e3, "For your first thousand minutes. You are now a road hazard, officially."),
    extra("hat", "foil", "Tin foil hat", 1111, "They track your power anyway. At least this keeps the watts in."),
    extra("hat", "viking", "Viking horns", 3500, "Bolted onto the helmet. Raid the caf\xE9 stop."),
    extra("hat", "mullet", "Mullet", 4e3, "Business up front, party out the back of the helmet. Flows in the wind."),
    extra("hat", "chef", "Chef's hat", 6e3, "You're cooking now. Tall, white and slightly floppy."),
    extra("hat", "devil", "Devil horns", 6666, "Unlocks at exactly 6,666 minutes. Of course it does."),
    extra("hat", "top", "Top hat", 9e3, "Very tall. Costs you aero, earns you respect."),
    extra("hat", "unicorn", "Unicorn horn", 12345, "Pearl and gold, out the front of the helmet. Unlocks at 12,345 minutes, obviously."),
    extra("hat", "wizard", "Wizard hat", 22e3, "Midnight blue with gold stars, the tip flopping back in the wind."),
    extra("hat", "crown", "Crown", 35e3, "Gold, with three jewels. King of nothing in particular."),
    extra("hat", "halo", "Halo", 65e3, "A gold ring floating over the helmet. You've earned it, whatever the coach says.")
  ];
  var faces = [
    none("face"),
    extra("face", "handlebar", "Handlebar moustache", 90, "The only handlebar upgrade that saves no watts. Curled at both ends."),
    extra("face", "3d", "3D glasses", 3e3, "Red and blue cardboard specs. The Pixel Road is 2D, so this does nothing at all."),
    extra("face", "monocle", "Monocle", 8e3, "A gold monocle on a chain. Pairs with the top hat for a gentleman's tempo."),
    extra("face", "beard", "Wizard beard", 21e3, "Long, white and blowing back over your shoulder. Grows another pixel every 1,000 minutes.", { grows: { from: 21e3, per: 1e3, max: 12 } }),
    extra("face", "lasers", "Laser eyes", 7e4, "Two red beams straight down the road. Switch on above threshold.")
  ];
  var backs = [
    none("back"),
    extra("back", "baguette", "Baguette", 300, "Strapped to your back like a sword. It is not a sword. Yet."),
    extra("back", "shell", "Turtle shell", 1250, "Slow and steady. Mostly slow."),
    extra("back", "sword-wood", "Wooden sword", 2500, "The first of five swords. Splintery. You have to start somewhere.", sword(1)),
    extra("back", "sword", "The sword", 1e4, "A real longsword across your back, hilt over the shoulder. 10,000 minutes earns steel.", sword(2)),
    extra("back", "cape", "Hero cape", 15e3, "Streams out behind you. Does nothing for your drag numbers. Looks incredible."),
    extra("back", "jetpack", "Jetpack", 18e3, "Two tanks and a pair of nozzles. Purely decorative. The flames are real."),
    extra("back", "twin", "Twin swords", 2e4, "Two blades, crossed in an X. Twice the sword, same FTP.", sword(3)),
    extra("back", "egg", "Mysterious egg", 25e3, "Strapped to your back. It is warm. It wobbles when you do intervals. It cracks a little more every 1,000 minutes.", {
      ...dragon(1),
      grows: { from: 25e3, per: 1e3, max: 5 }
    }),
    extra("back", "greatsword", "Flaming greatsword", 5e4, "Bigger, darker, and on fire. Burns brighter the harder you push.", sword(4)),
    extra("back", "wings", "Angel wings", 8e4, "Big feathered wings that beat slowly as you ride. They flap faster on descents."),
    extra("back", "legend", "The legendary blade", 11e4, "Glowing runes, a winged guard, light pouring off the edge. The last sword. 1,833 hours.", sword(5))
  ];
  var bits = [
    none("bits"),
    extra("bits", "streamers", "Bar streamers", 60, "Tassels on the grips, like the bike you had at seven. They flap harder the faster you go."),
    extra("bits", "card", "Card in the spokes", 200, "A playing card pegged to the seat stay. Brrrrrap, all the way round."),
    extra("bits", "flag", "Safety flag", 420, "The tall orange flag off a kid's bike. Nobody will ever lose you in the bunch."),
    extra("bits", "balloon", "Balloon", 750, "A red balloon tied to the saddle. Bobs on every pedal stroke, never pops."),
    extra("bits", "chicken", "Rubber chicken", 2e3, "Hangs from the saddle by its feet and swings on every stroke. Squeaks on bumps."),
    extra("bits", "cat", "Cat in the basket", 5e3, "A front basket with a cat in it. Unimpressed, ears back on descents."),
    extra("bits", "stabilisers", "Stabilisers", 13e3, "Training wheels, at 216 hours of training. Earned, not needed."),
    extra("bits", "boombox", "Boombox", 27e3, "On a rear rack, notes trailing behind. Your playlist, made everyone's problem."),
    extra("bits", "pirate", "Pirate flag", 38e3, "Skull and crossed crank arms, on a pole off the saddle. Take no prisoners on the club ride.")
  ];
  var wheels = [
    none("wheels", "Standard"),
    extra("wheels", "neon", "Neon rims", 4e4, "Both wheels glow cyan and light the road under you. Best at night."),
    extra("wheels", "flames", "Flame wheels", 62e3, "Both tyres on fire, flames licking back off the top. Your tyres are fine. Don't ask."),
    extra("wheels", "hover", "Hover conversion", 9e4, "The wheels become glowing hover rings. Still counts as a bike, somehow.")
  ];
  var trails = [
    none("trail"),
    extra("trail", "dust", "Dust puffs", 30, "Little clouds off the back wheel. Proof you went somewhere."),
    extra("trail", "bubbles", "Bubbles", 1500, "Soap bubbles stream off the back wheel and drift up behind you."),
    extra("trail", "rainbow", "Rainbow", 12e3, "Six bands streaming off the back wheel, the full width of the road behind you."),
    extra("trail", "flames", "Flame trail", 28e3, "The road behind you catches fire. Goes out by itself. Probably."),
    extra("trail", "lightning", "Lightning", 55e3, "Bolts crackle off the back wheel and earth themselves in the road behind."),
    extra("trail", "afterimage", "Afterimages", 75e3, "Fading copies of you, a bike length apart. You are going so fast you left yourself behind.")
  ];
  var pets = [
    none("pet"),
    extra("pet", "pigeon", "Pigeon", 500, "Your first follower. Walks most of the way, flaps when you sprint, judges your form."),
    extra("pet", "dog", "Sausage dog", 2750, "Tiny legs, absolute blur. Somehow always right behind you, tongue out."),
    extra("pet", "crab", "Crab", 5500, "Only moves sideways. Keeps up anyway. Nobody knows how."),
    extra("pet", "goose", "The goose", 7500, "It is not following you. It is chasing you. Honks when you ease off."),
    extra("pet", "ducks", "Duck family", 14e3, "Mum and a line of ducklings, waddling behind in single file. One duckling per 1,000 minutes after this.", {
      grows: { from: 14e3, per: 1e3, max: 4 }
    }),
    extra("pet", "drone", "Paparazzi drone", 16e3, "Hovers behind and films you for content. Flashes when you sprint."),
    extra("pet", "ghost", "Friendly ghost", 23e3, "Floats along behind you. Brighter at night. Says nothing, which is more than the coach manages."),
    {
      ...extra("pet", "hatchling", "Hatchling", 3e4, "The egg hatches. A tiny dragon with a bit of shell still on its head, hopping along behind you. You get to name it.", dragon(2)),
      unlock: HATCH
    },
    extra("pet", "ufo", "UFO", 33333, "Hovers right over you, beaming you up a little on every climb. The aliens are just here for the watts."),
    extra("pet", "drake", "Drake", 45e3, "It can fly now, low behind your back wheel. Puffs smoke when you nail an interval.", dragon(3)),
    extra("pet", "geese", "Goose gang", 48e3, "The goose brought friends. Three of them now, in formation, very angry."),
    extra("pet", "dragon", "Dragon", 6e4, "Full grown, flying above and behind you, wings beating with your cadence. Breathes fire whenever you go over your FTP.", dragon(4)),
    extra("pet", "elder", "Elder dragon", 1e5, "At 100,000 minutes it turns gold and gets huge. The road shakes. Breathes fire on every climb.", dragon(5)),
    extra("pet", "phoenix", "Phoenix", 15e4, "A bird made of fire, trailing flame across the sky. Burns up when the ride ends and is reborn at the next one.")
  ];
  var auras = [
    none("aura"),
    extra("aura", "raincloud", "Personal rain cloud", 4200, "A small grey cloud that rains on you and only you. For the days it isn't going well."),
    extra("aura", "gold", "Golden aura", 125e3, "You glow. Sparks lift off you as you ride. 2,083 hours on the bike will do that."),
    extra("aura", "ascended", "Ascended", 2e5, "The very top: a column of light from the sky that follows you down the road. 3,333 hours. Frame it.")
  ];
  var rot = (slot, name, label2, look, blurb) => ({ ...item(slot, name, label2, look, MOG), blurb });
  var rotExtra = (slot, kind2, label2, blurb) => rot(slot, kind2, label2, { kind: kind2 }, blurb);
  var brainrot = [
    rot("helmet", "deep-fried", "Road, deep-fried", { shape: "road", shell: DEEP.yellow, trim: DEEP.violet }, "Highlighter yellow with a violet stripe. Visible from Ohio."),
    rot("jersey", "deep-fried", "Deep-fried fade", { pattern: "fade", base: DEEP.purple, trim: [DEEP.violet] }, "Deep purple at the waist, electric violet at the shoulders, saturation at 400 %."),
    rot("pants", "deep-fried", "Side panel, deep-fried", { pattern: "panel", base: DEEP.purple, trim: DEEP.cyan, socks: DEEP.yellow }, "Cyan panels, highlighter socks. Your legs are content now."),
    rot("bike", "deep-fried", "Aero, deep-fried", { frame: "aero", colour: DEEP.violet, trim: DEEP.yellow, wheels: "deep" }, "Electric violet with yellow decals. Adds no speed. Adds aura."),
    rotExtra("hat", "cappuccino", "Cappuccino cup", "A cappuccino balanced on your helmet, foam and all. A ballerina left it there."),
    rotExtra("face", "tape", "Mouth tape", "Mewing for the whole ride. Tongue up, lips taped, breathe through your nose. Clav would."),
    rotExtra("back", "bat", "Tung tung bat", "A wooden bat strapped across your back. Tung tung tung tung tung tung tung tung tung. Sahur."),
    rotExtra("bits", "plate67", "Number 67", "A race plate on the bars. Six. Seven. Nobody knows why, and nobody can stop saying it."),
    rotExtra("trail", "sixseven", "Six seven", "Sixes and sevens tumble off the back wheel. The road behind you has brainrot now."),
    rotExtra("pet", "shark", "Tralalero", "A blue shark in three trainers, walking behind you. Tralalero tralala."),
    rotExtra("pet", "croc", "Bombardiro", "A crocodile that is also a bomber, flying top cover. Drops nothing. Allegedly."),
    rotExtra("aura", "farming", "Aura farming", "Purple light, and +1000 aura every few seconds. Farmed, not earned.")
  ];
  var swatches = (slot) => EARLY_COLOURS.map(({ unlock, ...c }) => {
    const { id, name, colour } = c[slot];
    const look = slot === "jersey" ? { pattern: "plain", base: colour, trim: [] } : { pattern: "bibs", base: colour, trim: colour, socks: "#f1f1ee" };
    return { id, slot, name, look, unlock, swatch: true };
  });
  var bought = (price) => ({ kind: "bought", price });
  var shopExtra = (slot, kind2, label2, price, blurb) => ({
    ...item(slot, kind2, label2, { kind: kind2 }, bought(price)),
    blurb
  });
  var shopBike = (name, label2, look, price, blurb) => ({
    ...item("bike", name, label2, { frame: name, ...look }, bought(price)),
    blurb
  });
  var shopCostume2 = (name, label2, price, base, trim, blurb) => ({
    ...item("jersey", name, label2, { pattern: name, base, trim }, bought(price)),
    blurb
  });
  var K = COSTUME_INK;
  var shopRider = (name, label2, look, price, blurb) => ({ ...item("jersey", name, label2, look, bought(price)), blurb });
  var shop = [
    shopExtra("hat", "googly", "Googly eyes", 300, "Stuck on the helmet. They roll around on every bump."),
    // purple and gold with a bolt on the back, cut in points: never the minutes ladder's red cape
    shopExtra("back", "hero-cape", "Superhero cape", 900, "Purple and gold, a bolt on the back. Billows harder the faster you go."),
    shopExtra("hat", "duck", "Rubber duck", 400, "Sitting on top of the helmet. Wobbles on every bump."),
    // a beanie pulled over the helmet, never the minutes ladder's propeller cap (a helmet of its own)
    shopExtra("hat", "beanie", "Propeller beanie", 500, "Big, striped and pulled over the helmet. The propeller spins with your speed."),
    shopExtra("bits", "foam-finger", "Giant foam finger", 600, "Held up off the bars, and waved at your watchers instead of a hand."),
    // the bikes (bike-kinds.ts says how each is ridden): black enamel and nickel, a long orange tandem, a teal BMX, a mint
    // cruiser with cream whitewalls, a purple recumbent with its orange flag, a red unicycle, a chrome trolley with a red
    // handle, a slate office chair on a chrome star, a red plastic trike in yellow and blue, a green mower with a yellow
    // seat trim, a bay horse with a black mane on a teal saddle cloth, a yellow hoverboard glowing cyan, a red rocket bike with a white rocket, a
    // white tub on gold claw feet, a green rickshaw under a charcoal hood, gold all over, and a brown war hog in steel
    // with red banners (brown, never pink: only Sir Loin is pink)
    shopBike("penny", "Penny-farthing", { colour: "#1b1d22", trim: "#c9ccd1", wheels: "spoked", spokes: "#c9ccd1" }, 6e3, "A huge front wheel and a tiny back one. You sit up high."),
    shopBike("tandem", "Tandem", { colour: "#ec7a1c", trim: "#1b1d22", wheels: "spoked" }, 9e3, "An empty back seat. Your pet rides it."),
    shopBike("bmx", "BMX", { colour: "#1fa6b8", trim: "#f2c230", wheels: "spoked", spokes: "#c9ccd1" }, 3750, "A tiny bike, knees up. Hops at the top of every climb."),
    shopBike("cruiser", "Beach cruiser", { colour: "#8fd3c1", trim: "#f4ead2", wheels: "spoked" }, 4500, "Swept-back bars and a basket carrying your pet or a baguette."),
    shopBike("recumbent", "Recumbent", { colour: "#6b3fb3", trim: "#ec7a1c", wheels: "spoked" }, 5250, "Lying back, feet first, a little flag on a pole."),
    shopBike("unicycle", "Unicycle", { colour: "#d7263d", trim: "#1b1d22", wheels: "spoked" }, 7500, "No handlebars, so the arms are out for balance."),
    shopBike("cart", "Shopping cart", { colour: CHROME, trim: "#d7263d", wheels: "spoked", spokes: "#1b1d22" }, 4500, "Sitting in the trolley, pedalling a bodged crank. One wheel squeaks."),
    shopBike("chair", "Office chair", { colour: "#3b4a6b", trim: CHROME, wheels: "spoked", spokes: "#1b1d22" }, 5250, "A rolling desk chair, pushed along in time with your cadence."),
    shopBike("bigwheel", "Big Wheel", { colour: "#d7263d", trim: "#f2c230", wheels: "spoked", spokes: "#2456c9" }, 3750, "A plastic trike, knees to chin."),
    shopBike("mower", "Ride-on mower", { colour: "#3f8f3a", trim: "#f2c230", wheels: "spoked", spokes: "#1b1d22" }, 9e3, "Leaves a freshly cut stripe in the verge."),
    shopBike("horse", "Horse", { colour: "#8b5a2b", trim: "#2a1d15", wheels: "spoked", spokes: "#1f6f8b" }, 12e3, "The gallop follows your cadence and the mane streams."),
    shopBike("hover", "Hoverboard", { colour: "#ffd23f", trim: "#4fe3ff", wheels: "spoked", spokes: "#2a2f3c" }, 13500, "Floats with a faint glow while your legs pump at thin air."),
    shopBike("rocket", "Rocket bike", { colour: "#d7263d", trim: "#f4f4f0", wheels: "deep" }, 24e3, "The flame grows with your power and smokes over FTP."),
    shopBike("tub", "Bathtub on wheels", { colour: "#f4f4f0", trim: "#f2c230", wheels: "spoked", spokes: CHROME }, 10500, "Trails bubbles, with a rubber duck on the rim."),
    shopBike("rickshaw", "Rickshaw with Sir Loin", { colour: "#2e8b57", trim: "#2a2f3c", wheels: "spoked" }, 13500, "Sir Loin rides in the back, waving at the crowds."),
    shopBike("gold", "Gold-plated bike", { colour: GOLD, trim: "#fff2b0", wheels: "deep", spokes: GOLD }, 5e4, "Does nothing. Shines."),
    shopBike("warhog", "Ride the Hog", { colour: "#6e4b30", trim: "#a8212b", wheels: "spoked", spokes: "#9aa3ad" }, 25e4, "A giant war hog instead of a bike. The top flex."),
    // the costumes: jerseys that paint themselves and bring their props (costumes.ts), in the same words as the shop
    shopCostume2("tourist", "Tourist", 3750, K.tourist.shirt, [K.tourist.stripe, K.tourist.hat, K.tourist.bag], "Bum bag, socks with sandals, a bucket hat and a camera."),
    shopCostume2("farmer", "Farmer", 3750, K.farmer.denim, [K.farmer.shirt, K.farmer.straw, K.farmer.wood], "Dungarees, a straw hat and a pitchfork on the back."),
    shopCostume2("suit", "Business casual", 3750, K.suit.jacket, [K.suit.shirt, K.suit.tie, K.suit.case], "A tie that flaps in the wind and a briefcase on the rack."),
    shopCostume2("banana", "Banana suit", 2250, K.banana.peel, [K.banana.ridge, K.banana.tip, K.banana.stalk], "Full peel, the stalk sticking out of the helmet."),
    shopCostume2("hotdog", "Hot dog suit", 2250, K.hotdog.sausage, [K.hotdog.bun, K.hotdog.mustard], "Bun and mustard. The mustard drips in the red line."),
    shopCostume2("dino", "Inflatable dinosaur", 4500, K.dino.green, [K.dino.belly, K.dino.teeth], "The tiny arms can\u2019t reach the bars, so they flap."),
    shopCostume2("astro", "Astronaut", 6e3, K.astro.suit, [K.astro.visor, K.astro.panel, K.astro.seam], "Visor, backpack, a tether trailing behind."),
    shopCostume2("jester", "Jester", 3750, K.jester.red, [K.jester.gold, K.jester.green], "Bells that bob in time with your cadence."),
    shopCostume2("hogsuit", "Hog costume", 4500, K.hogsuit.brown, [K.hogsuit.belly, K.hogsuit.snout], "Dress as a hog. Brown, because only Sir Loin is pink."),
    shopCostume2("chef", "Chef", 3e3, K.chef.white, [K.chef.button, K.chef.trousers], "A tall hat, an apron and a whisk in the bottle cage."),
    shopCostume2("lifeguard", "Lifeguard", 2700, K.lifeguard.top, [K.lifeguard.red, K.lifeguard.zinc], "Whistle, red shorts, zinc on the nose."),
    // the riders (riders.ts): a whole other body each, in the jersey slot
    shopRider("skeleton", "Skeleton rider", { pattern: "skeleton", base: SUIT, trim: [BONE] }, 7500, "All bones. The jaw rattles on bumps."),
    shopRider("hog-rider", "Hog rider", { pattern: "hog-rider", base: HIDE, trim: [HIDE_DARK, BELLY] }, 12e3, "You become a hog on a bike. Brown, because only Sir Loin is pink."),
    // the brainrot set's: only for riders who found it, never on the iPhone (`secret`), in its kit with the approved head
    { ...shopRider("clav", "Clav", { pattern: "clav", base: DEEP.purple, trim: [DEEP.violet] }, 6767, "The dumbest purchase in the app."), secret: "mog" }
  ];
  var CATALOG = [
    ...helmets,
    ...jerseys,
    ...swatches("jersey"),
    ...costumes,
    ...pants,
    ...swatches("pants"),
    ...bikes,
    ...eyewear,
    ...hats,
    ...faces,
    ...backs,
    ...bits,
    ...wheels,
    ...trails,
    ...pets,
    ...auras,
    ...brainrot,
    ...shop
  ];
  function itemById(id) {
    return CATALOG.find((i) => i.id === id);
  }

  // ../CrankHog/src/core/wardrobe/body.ts
  var SKIN_TONES = [
    { id: "porcelain", name: "Porcelain", colour: "#f6d7c3" },
    { id: "fair", name: "Fair", colour: "#f1c6a6" },
    { id: "peach", name: "Peach", colour: SKIN },
    { id: "tan", name: "Tan", colour: "#d9a066" },
    { id: "olive", name: "Olive", colour: "#c08a5a" },
    { id: "brown", name: "Brown", colour: "#a8754f" },
    { id: "umber", name: "Umber", colour: "#7d5032" },
    { id: "deep", name: "Deep", colour: "#5a3520" }
  ];
  var HAIR_COLOURS = [
    { id: "black", name: "Black", colour: "#1d1a18" },
    { id: "dark-brown", name: "Dark brown", colour: "#3b2518" },
    { id: "brown", name: "Brown", colour: "#6b4226" },
    { id: "auburn", name: "Auburn", colour: "#8a3b1e" },
    { id: "blonde", name: "Blonde", colour: "#d8b25a" },
    { id: "grey", name: "Grey", colour: "#a7a29a" },
    { id: "white", name: "White", colour: "#ebe7df" }
  ];
  var DEFAULT_BODY_CHOICE = { sex: null, skin: "peach", hair: "dark-brown" };
  var DEFAULT_BODY = { sex: "male", skin: SKIN, hair: "#3b2518" };
  var pick = (list, id, fallback) => (list.find((s) => s.id === id) ?? list.find((s) => s.id === fallback)).colour;
  function resolveBody(choice, profileSex = null) {
    const sex = choice?.sex === "male" || choice?.sex === "female" ? choice.sex : profileSex ?? "male";
    return { sex, skin: pick(SKIN_TONES, choice?.skin, DEFAULT_BODY_CHOICE.skin), hair: pick(HAIR_COLOURS, choice?.hair, DEFAULT_BODY_CHOICE.hair) };
  }

  // ../CrankHog/src/core/wardrobe/bike-kinds.ts
  var carriesPet = (f) => f === "tandem" || f === "cruiser";
  var RIDING_PETS = /* @__PURE__ */ new Set(["pigeon", "dog", "crab", "goose", "ducks", "geese", "ghost", "shark"]);
  var petRides = (look) => carriesPet(look.bike.frame) && RIDING_PETS.has(look.pet.kind);
  var BLUR_RPM = 100;

  // ../CrankHog/src/core/wardrobe/outfit.ts
  var DEFAULT_OUTFIT = {
    helmet: "helmet.road-white",
    jersey: "jersey.plain",
    pants: "pants.bibs-navy",
    bike: "bike.road",
    eyewear: "eyewear.none",
    hat: "hat.none",
    face: "face.none",
    back: "back.none",
    bits: "bits.none",
    wheels: "wheels.none",
    trail: "trail.none",
    pet: "pet.none",
    aura: "aura.none"
  };
  var swapAccent = (v, accent) => {
    if (v === ACCENT) return accent;
    if (Array.isArray(v)) return v.map((x) => swapAccent(x, accent));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swapAccent(x, accent)]));
    return v;
  };
  function grownBy(item3, minutes2) {
    const g = item3.grows;
    if (!g || !(minutes2 > g.from)) return 0;
    return Math.min(g.max, Math.floor((minutes2 - g.from) / g.per));
  }
  function resolveLook(outfit, accent, body = DEFAULT_BODY, minutes2 = 0) {
    const pick2 = (slot) => {
      const chosen = itemById(outfit[slot] ?? "");
      const item3 = chosen?.slot === slot ? chosen : itemById(DEFAULT_OUTFIT[slot]);
      const look2 = swapAccent(item3.look, accent);
      const grow2 = grownBy(item3, minutes2);
      return grow2 > 0 ? { ...look2, grow: grow2 } : look2;
    };
    const look = riderOver({ ...Object.fromEntries(SLOTS.map((s) => [s, pick2(s)])), body: { ...body } });
    const costume2 = shopCostume(look.jersey);
    const legs = costume2 ? COSTUME_PANTS[costume2] : void 0;
    return legs ? { ...look, pants: { ...legs } } : look;
  }

  // ../CrankHog/src/core/community/boards.ts
  var CHALLENGES = [
    { kind: "distance", title: "500 km", blurb: "Ride 500 km this month.", goal: 5e5 },
    { kind: "time", title: "20 hours", blurb: "Spend 20 hours in the saddle this month.", goal: 20 * 3600 },
    { kind: "climb", title: "Everest", blurb: "Climb 8,849 m this month, the height of Everest.", goal: 8849 }
  ];

  // ../CrankHog/src/core/units.ts
  var M_PER_FT = 0.3048;
  var IMPERIAL_SCALE_M = [50, 100, 200, 500, 1e3, 2e3, 5280, 2 * 5280, 5 * 5280, 10 * 5280, 20 * 5280, 50 * 5280].map((ft) => ft * M_PER_FT);

  // ../CrankHog/src/core/wardrobe/trough-cost.ts
  var ACHIEVEMENT_MIN = {
    "first-ride": 30,
    workout: 60,
    "ftp-test": 60,
    "early-bird": 60,
    "night-owl": 60,
    "two-hours": 120,
    "kj-1000": 120,
    "tss-100": 150,
    "week-3": 3 * 60,
    "week-5": 5 * 60,
    "rides-10": 10 * 60,
    "rides-50": 50 * 60,
    "rides-100": 100 * 60,
    "ftp-up": 3e3,
    "sprint-1000": 6e3,
    "wkg-3": 4500,
    "wkg-3.5": 9e3,
    "wkg-4": 18e3,
    "wkg-4.5": 36e3
  };

  // ../CrankHog/src/core/wardrobe/tint.ts
  function darken(hex2, k) {
    const n2 = parseInt(hex2.slice(1, 7), 16);
    const c = [n2 >> 16 & 255, n2 >> 8 & 255, n2 & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  // ../CrankHog/src/core/wardrobe/pet-growth.ts
  var PET_FULL = 50;
  var PET_STEP = 0.06;
  function fedOf(v) {
    const n2 = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
    return Number.isFinite(n2) ? Math.max(0, Math.min(PET_FULL, Math.round(n2))) : 0;
  }
  var petSize = (fed) => 1 + PET_STEP * fedOf(fed);
  var petFull = (fed) => fedOf(fed) >= PET_FULL;
  var CROWN_ART = {
    rows: [
      "y.......y.......y",
      "yy.....yyy.....yy",
      "yyy...yyhyy...yyy",
      "yyyy.yyyyyyy.yyyy",
      "yhyyyyyyyyyyyyyyy",
      "yyyyyyyyyyyyyyyyy",
      "yyrryyyyyyyyybbyy",
      "yyrryyyyyyyyybbyy",
      "yyyyyyyyyyyyyyyyy",
      "ddddddddddddddddd"
    ],
    pal: { y: "#f2c230", h: "#ffe27a", r: "#e0383b", b: "#77c3ff", d: "#b8862b" }
  };
  var CROWN_K = 0.25;

  // ../CrankHog/src/core/community/filter.ts
  var ENTRIES = "shpx* | zbgureshpx* | shpxjvg* | fuvg* | fuvgr | fuvgurnq* | ohyyfuvg* | phag* | ovgpu* | nffubyr* | nefrubyr* | onfgneq* | qvpxurnq* | pbpxfhpx* | chffl | chffvrf | gjng* | jnax* | fyhg* | juber* | cbea* | cbeab* | oybjwbo* | unaqwbo* | qvyqb* | wvmm* | phzfubg* | gvggvrf | encr* | encvat | encvfg* | avttre* | avttn* | fnaqavttre* | puvax* | fcvp | fcvpf | xvxr* | jrgonpx* | tbbx* | enturnq* | gbjryurnq* | cnxv | cnxvf | snttbg* | snt | sntf | genaal | genaavrf | ergneq | ergneqf | ergneqrq | ornare* | xlf | xvyy lbhefrys | xvyy hefrys | xvyy lbhe frys | arpx lbhefrys";
  var rot13 = (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 97 + 13) % 26 + 97));
  var ENDINGS = "(?:s|es|d|ed|er|ers|ing|in|y|ies|t(?:y|ies|ing|ed|er|ers))?";
  function pattern(entry) {
    const stem = entry.endsWith("*");
    const words = (stem ? entry.slice(0, -1) : entry).split(" ");
    const body = words.map((w) => [...w].map((c) => `${c}+`).join("")).join("[^a-z]+");
    return body + (stem ? ENDINGS : "");
  }
  var WORDS = new RegExp(
    `(?<![a-z])(?:${ENTRIES.split("|").map((e) => pattern(rot13(e.trim()))).join("|")})(?![a-z])`,
    "g"
  );

  // ../CrankHog/src/core/pixel-road/palettes.ts
  var GLASS = { lit: "#3a3448", dark: "#2a2a3a", light: "#e04848" };
  var DAY = {
    meadow: {
      sky: ["#3f7fd9", "#5b97e6", "#7fb2f0", "#b4d6f8"],
      sun: "#fff3b8",
      sunRing: "#ffe27a",
      cloud: "#ffffff",
      cloudShade: "#cfe0f4",
      far: "#7d9fd4",
      farHi: "#a7c1e8",
      farShade: "#6888c0",
      snow: "#f4f8fc",
      snowShade: "#c9d6ea",
      mid: "#5fa64a",
      midHi: "#8ccb5a",
      midShade: "#3f8040",
      field: "#d7c35a",
      obj: "#3f8f3a",
      objHi: "#78c24f",
      objShade: "#2a6430",
      trunk: "#6e4a2c",
      trunkShade: "#4e3320",
      accent: "#b5452f",
      accentShade: "#86311f",
      accent2: "#f4f0e2",
      flower1: "#f2d24b",
      flower2: "#9a7be0",
      grass: "#6cbf4a",
      grassShade: "#52a03c",
      dirt: "#8a5a34",
      dirtShade: "#6a4226",
      dirtHi: "#a87444",
      road: "#4d5260",
      roadShade: "#3b3f4b",
      roadLine: "#efe6c4",
      curb: "#cfc8ae",
      water: "#3f7fc6",
      waterHi: "#bfe0ff",
      waterShade: "#33689f",
      rock: "#9a9488",
      rockShade: "#76705f",
      ...GLASS
    },
    mountains: {
      sky: ["#2f62b0", "#4a7cc4", "#77a2d8", "#c4d9ee"],
      sun: "#fffbe6",
      sunRing: "#eef2e0",
      cloud: "#ffffff",
      cloudShade: "#c7d6e8",
      far: "#8193bd",
      farHi: "#a9b7d6",
      farShade: "#6a7ca8",
      snow: "#f4f8fc",
      snowShade: "#c9d6ea",
      mid: "#2f5a52",
      midHi: "#43776a",
      midShade: "#22443f",
      field: "#3a6a5a",
      obj: "#24553f",
      objHi: "#3c7a55",
      objShade: "#173d2e",
      trunk: "#5a3e2a",
      trunkShade: "#3f2b1d",
      accent: "#7a4e2e",
      accentShade: "#57361f",
      accent2: "#f4f8fc",
      flower1: "#f4f8fc",
      flower2: "#e8d36a",
      grass: "#5f8f4a",
      grassShade: "#4a7540",
      dirt: "#6e6258",
      dirtShade: "#544a42",
      dirtHi: "#8a7e72",
      road: "#4a4e5a",
      roadShade: "#383b45",
      roadLine: "#e8ecf0",
      curb: "#b8bcc4",
      water: "#4f88c0",
      waterHi: "#cfe6ff",
      waterShade: "#3c6e9e",
      rock: "#8d919b",
      rockShade: "#6a6e78",
      ...GLASS
    },
    canyon: {
      sky: ["#e98a4a", "#f2a85c", "#f7c47a", "#fbe0a8"],
      sun: "#fff6dc",
      sunRing: "#ffe9b4",
      cloud: "#fff2dc",
      cloudShade: "#f3cfa0",
      far: "#d98d63",
      farHi: "#eaa77c",
      farShade: "#c27550",
      snow: "#f4f8fc",
      snowShade: "#c9d6ea",
      mid: "#b4532f",
      midHi: "#d4733f",
      midShade: "#8c3d22",
      field: "#c46238",
      obj: "#3f8a4a",
      objHi: "#62ad62",
      objShade: "#2b6636",
      trunk: "#8a6a4a",
      trunkShade: "#6a4e34",
      accent: "#9a6a48",
      accentShade: "#7a5034",
      accent2: "#e9d3a8",
      flower1: "#e85a4a",
      flower2: "#f2d24b",
      grass: "#e3b46c",
      grassShade: "#d09a56",
      dirt: "#c8864c",
      dirtShade: "#a86a3a",
      dirtHi: "#dda066",
      road: "#6a5c54",
      roadShade: "#54483f",
      roadLine: "#f6e8c8",
      curb: "#d8c09a",
      water: "#3f7fc6",
      waterHi: "#bfe0ff",
      waterShade: "#33689f",
      rock: "#a8704a",
      rockShade: "#865636",
      ...GLASS
    },
    coast: {
      sky: ["#2e2a6a", "#6a3a86", "#c95a64", "#f0966a"],
      sun: "#ffd47a",
      sunRing: "#ffb45a",
      cloud: "#ffb27a",
      cloudShade: "#a8507a",
      far: "#5a3c78",
      farHi: "#7a4f8a",
      farShade: "#46306a",
      snow: "#f4f8fc",
      snowShade: "#c9d6ea",
      mid: "#4a3456",
      midHi: "#6a4a6c",
      midShade: "#382844",
      field: "#4a3456",
      obj: "#3f6a4a",
      objHi: "#5f8a54",
      objShade: "#2c4e3a",
      trunk: "#6a4a3a",
      trunkShade: "#4a3428",
      accent: "#f2ece0",
      accentShade: "#c9bfb0",
      accent2: "#d9483a",
      flower1: "#f2c46a",
      flower2: "#e8e0f0",
      grass: "#5a7a48",
      grassShade: "#46623c",
      dirt: "#5e4a52",
      dirtShade: "#46363e",
      dirtHi: "#76606a",
      road: "#3e3a4a",
      roadShade: "#2e2b38",
      roadLine: "#f6d8a8",
      curb: "#a89090",
      water: "#3a4f8f",
      waterHi: "#ffd9a0",
      waterShade: "#2c3c74",
      rock: "#6a5060",
      rockShade: "#4e3a48",
      ...GLASS
    },
    city: {
      sky: ["#4a86d4", "#6a9fe0", "#93bdee", "#cfe2f6"],
      sun: "#fff3b8",
      sunRing: "#ffe27a",
      cloud: "#ffffff",
      cloudShade: "#cfe0f4",
      far: "#8fa3c4",
      farHi: "#aab9d6",
      farShade: "#7a8db0",
      snow: "#f4f8fc",
      snowShade: "#c9d6ea",
      mid: "#b8a890",
      midHi: "#d4c6ac",
      midShade: "#8e8474",
      field: "#b0624e",
      obj: "#3f8a4a",
      objHi: "#62ad62",
      objShade: "#2b6636",
      trunk: "#6a5040",
      trunkShade: "#4a3a30",
      accent: "#a3a8b6",
      accentShade: "#7f8494",
      accent2: "#e6e8ee",
      flower1: "#ffd47a",
      flower2: "#ffe9b0",
      grass: "#9aa0ae",
      grassShade: "#878d9c",
      dirt: "#a4aab6",
      dirtShade: "#868c9a",
      dirtHi: "#bcc1cb",
      road: "#4a4e5a",
      roadShade: "#383b45",
      roadLine: "#f0e6c4",
      curb: "#c4c8d2",
      water: "#3f7fc6",
      waterHi: "#bfe0ff",
      waterShade: "#33689f",
      rock: "#8a8f9c",
      rockShade: "#6a6f7c",
      lit: "#a9c6ea",
      dark: "#4a5a78",
      light: "#e04848"
    }
  };
  var GREY_DAY = hex("#6c7482");
  var GREY_NIGHT = hex("#1a2036");
  var GOLDEN_WARM = hex("#ff9440");
  var BRAND = {
    night: "#111d36",
    stayer: "#1e59cd",
    azure: "#77c3ff",
    sprinter: "#e0383b",
    board: "#ebf1f7",
    hog: "#e9a2ab",
    hogShade: "#c8818d",
    tusk: "#f4f1e6"
  };
  var ROLES = Object.keys(DAY.meadow).filter((k) => k !== "sky");

  // ../CrankHog/src/core/pixel-road/extras/smooth.ts
  function gridOf(rows) {
    const w = rows.reduce((m2, r) => Math.max(m2, r.length), 0);
    const h = rows.length;
    const cells = new Uint16Array(w * h);
    for (let y = 0; y < h; y++) {
      const r = rows[y];
      for (let x = 0; x < r.length; x++) {
        const ch = r[x];
        if (ch !== "." && ch !== " ") cells[y * w + x] = ch.charCodeAt(0);
      }
    }
    return { w, h, cells };
  }
  function scale2x(g) {
    const { w, h, cells } = g;
    const W4 = w * 2;
    const out = new Uint16Array(W4 * h * 2);
    const at2 = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : cells[y * w + x];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const p = cells[y * w + x];
        const a = at2(x, y - 1);
        const b2 = at2(x + 1, y);
        const c = at2(x - 1, y);
        const d = at2(x, y + 1);
        const i = y * 2 * W4 + x * 2;
        out[i] = c === a && c !== d && a !== b2 ? a : p;
        out[i + 1] = a === b2 && a !== c && b2 !== d ? b2 : p;
        out[i + W4] = d === c && d !== b2 && c !== a ? c : p;
        out[i + W4 + 1] = b2 === d && b2 !== a && d !== c ? d : p;
      }
    return { w: W4, h: h * 2, cells: out };
  }
  var kept = /* @__PURE__ */ new WeakMap();
  function doubled(rows, n2) {
    let list = kept.get(rows);
    if (!list) {
      list = [gridOf(rows)];
      kept.set(rows, list);
    }
    while (list.length <= n2) list.push(scale2x(list[list.length - 1]));
    return list[n2];
  }
  var doublingsFor = (k) => k <= 1 ? 0 : Math.min(4, Math.ceil(Math.log2(k) - 1e-9));

  // ../CrankHog/src/core/pixel-road/extras/pen.ts
  var LAYERS = ["pet", "petfx", "back", "backfx", "front", "fx"];
  var OUTLINED = ["pet", "back", "front"];
  var NIGHT = hex(BRAND.night) >>> 0;
  var INKS = /* @__PURE__ */ new Map();
  function ink(c) {
    if (typeof c === "number") return c >>> 0;
    let v = INKS.get(c);
    if (v === void 0) {
      const a = c.length >= 9 ? parseInt(c.slice(7, 9), 16) : 255;
      v = (hex(c.slice(0, 7)) & 16777215) + a * 16777216;
      INKS.set(c, v);
    }
    return v;
  }
  var fade = (c, a) => c.slice(0, 7) + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, "0");
  var EXTENT = { x0: -170, x1: 100, y0: -110, y1: 12 };
  var Pen = class {
    /** `extent` is the space the layers cover, in the pen's own coordinates (a picture's own pixels, for the avatar). */
    constructor(extent = EXTENT) {
      __publicField(this, "w");
      __publicField(this, "h");
      /** Where the rider's anchor sits in the layers. */
      __publicField(this, "ox");
      __publicField(this, "oy");
      __publicField(this, "layers");
      /** What each layer has drawn on, so clearing, outlining and copying stay small. */
      __publicField(this, "drawn");
      __publicField(this, "cur");
      __publicField(this, "box");
      __publicField(this, "cs", 1);
      __publicField(this, "sn", 0);
      __publicField(this, "lift", 0);
      __publicField(this, "dx", 0);
      __publicField(this, "dy", 0);
      __publicField(this, "attached", true);
      /** The road's height a little behind or ahead, rider px up from the wheels' contact (positive is higher). */
      __publicField(this, "ground", () => 0);
      /**
       * How far back what's drawn in the world starts, rider px (negative): a trail begins behind a bike longer than the
       * road bike (the tandem, the rickshaw's cab), not under it. Set round the trails only; `reset` puts it back to 0.
       */
      __publicField(this, "shiftX", 0);
      /**
       * Where a pet's trick has taken it (pet-acts.ts), rider px, and whether it's facing the other way: what's drawn in the
       * world moves by `offX, offY`, and pixel art faces back. Set round the pet only; `reset` puts them back.
       */
      __publicField(this, "offX", 0);
      __publicField(this, "offY", 0);
      __publicField(this, "turned", false);
      /**
       * Everything drawn goes behind the rider, onto the pet's own layers (`back` and `front` onto `pet`, in the order drawn,
       * `backfx` and `fx` onto `petfx`): a pet grown by treats, which would otherwise cover them. Set round the pet only;
       * `reset` puts it back.
       */
      __publicField(this, "behind", false);
      /** Every colour drawn, for the tests (null when nobody's asking). */
      __publicField(this, "inks", null);
      this.w = extent.x1 - extent.x0;
      this.h = extent.y1 - extent.y0;
      this.ox = -extent.x0;
      this.oy = -extent.y0;
      const n2 = this.w * this.h;
      this.layers = { back: new Uint32Array(n2), backfx: new Uint32Array(n2), front: new Uint32Array(n2), fx: new Uint32Array(n2), pet: new Uint32Array(n2), petfx: new Uint32Array(n2) };
      this.drawn = { back: empty(), backfx: empty(), front: empty(), fx: empty(), pet: empty(), petfx: empty() };
      this.cur = this.layers.front;
      this.box = this.drawn.front;
    }
    /** Clears what was drawn last time, and sets the road's tilt (radians, nose up negative) and the rider's bob. */
    reset(tilt = 0, bob = 0) {
      for (const l of LAYERS) {
        const b2 = this.drawn[l];
        if (b2.x1 >= b2.x0) for (let y = b2.y0; y <= b2.y1; y++) this.layers[l].fill(0, y * this.w + b2.x0, y * this.w + b2.x1 + 1);
        Object.assign(b2, empty());
      }
      this.cs = Math.cos(tilt);
      this.sn = Math.sin(tilt);
      this.lift = bob;
      this.shiftX = 0;
      this.offX = 0;
      this.offY = 0;
      this.turned = false;
      this.behind = false;
      this.attach();
      this.use("front");
    }
    use(l) {
      if (this.behind) l = l === "front" || l === "back" ? "pet" : l === "fx" || l === "backfx" ? "petfx" : l;
      this.cur = this.layers[l];
      this.box = this.drawn[l];
      return this;
    }
    /** Draws on the rider or the bike from here: tilted with the road, moved by `dx, dy` (the standing pose). */
    attach(dx = 0, dy = 0) {
      this.attached = true;
      this.dx = dx;
      this.dy = dy;
      return this;
    }
    /** Draws in the world from here: level, where `ground` says the road is. */
    world() {
      this.attached = false;
      return this;
    }
    /** Where a rider-space point lands in the layers (fractional). */
    at(x, y) {
      if (!this.attached) return [this.ox + x + this.shiftX + this.offX, this.oy + y + this.offY];
      const X = x + this.dx;
      const Y = y + this.dy;
      return [this.ox + X * this.cs - Y * this.sn, this.oy + X * this.sn + Y * this.cs - this.lift];
    }
    /** The rider-space point under a layer pixel: the inverse of `at`. */
    back(px2, py) {
      const x = px2 - this.ox;
      const y = py - this.oy;
      if (!this.attached) return [x - this.shiftX - this.offX, y - this.offY];
      const Y = y + this.lift;
      return [x * this.cs + Y * this.sn - this.dx, -x * this.sn + Y * this.cs - this.dy];
    }
    /** One pixel at a layer position, solid over what's there. */
    put(X, Y, v) {
      if (X < 0 || Y < 0 || X >= this.w || Y >= this.h || v >>> 24 === 0) return;
      this.cur[Y * this.w + X] = v;
      grow(this.box, X, Y);
      this.inks?.add(v & 16777215);
    }
    /** One pixel at a layer position that keeps the stronger of two see-through colours. */
    putSoft(X, Y, v) {
      if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) return;
      const i = Y * this.w + X;
      if ((this.cur[i] ?? 0) >>> 24 >= v >>> 24) return;
      this.cur[i] = v;
      grow(this.box, X, Y);
      this.inks?.add(v & 16777215);
    }
    dot(x, y, c) {
      const [X, Y] = this.at(x, y);
      this.put(Math.round(X), Math.round(Y), ink(c));
    }
    /** A see-through dot at opacity `a`, kept only where nothing stronger is. */
    soft(x, y, c, a) {
      if (a <= 0.01) return;
      const [X, Y] = this.at(x, y);
      this.putSoft(Math.round(X), Math.round(Y), ink(fade(c, a)));
    }
    /** A filled rectangle from (x, y), a row of `w` at a time so a tilt leaves no gaps. */
    rect(x, y, w, h, c) {
      for (let j = 0; j < h; j++) this.line(x, y + j, x + w - 1, y + j, c);
    }
    line(x0, y0, x1, y1, c, th = 1) {
      const A = this.at(x0, y0);
      const B = this.at(x1, y1);
      this.rawLine(A[0], A[1], B[0], B[1], ink(c), th);
    }
    rawLine(ax, ay, bx, by, v, th) {
      let X0 = Math.round(ax);
      let Y0 = Math.round(ay);
      const X1 = Math.round(bx);
      const Y1 = Math.round(by);
      const dx = Math.abs(X1 - X0);
      const sx = X0 < X1 ? 1 : -1;
      const dy = -Math.abs(Y1 - Y0);
      const sy = Y0 < Y1 ? 1 : -1;
      let err = dx + dy;
      const o = Math.floor((th - 1) / 2);
      for (let guard = 0; guard < 2e3; guard++) {
        for (let j = 0; j < th; j++) for (let i = 0; i < th; i++) this.put(X0 - o + i, Y0 - o + j, v);
        if (X0 === X1 && Y0 === Y1) break;
        const e2 = 2 * err;
        if (e2 >= dy) {
          err += dy;
          X0 += sx;
        }
        if (e2 <= dx) {
          err += dx;
          Y0 += sy;
        }
      }
    }
    path(pts, c, th = 1) {
      for (let i = 1; i < pts.length; i++) this.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c, th);
    }
    /** A filled disc, square to the screen. */
    disc(cx, cy, r, c) {
      const [X, Y] = this.at(cx, cy);
      const v = ink(c);
      const R2 = Math.ceil(r);
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      for (let y = -R2; y <= R2; y++) for (let x = -R2; x <= R2; x++) if (x * x + y * y <= r * r + 0.3) this.put(x0 + x, y0 + y, v);
    }
    /** A filled ellipse, square to the screen. */
    ell(cx, cy, rx, ry, c) {
      const [X, Y] = this.at(cx, cy);
      const v = ink(c);
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      for (let y = -Math.ceil(ry); y <= Math.ceil(ry); y++)
        for (let x = -Math.ceil(rx); x <= Math.ceil(rx); x++) if (x * x / (rx * rx + 0.2) + y * y / (ry * ry + 0.2) <= 1) this.put(x0 + x, y0 + y, v);
    }
    /** An ellipse's outline; a see-through colour stays see-through, kept only where nothing stronger is. */
    ring(cx, cy, rx, ry, c, step = 0.04) {
      const [X, Y] = this.at(cx, cy);
      const v = ink(c);
      const soft = v >>> 24 < 255;
      let last = "";
      for (let a = 0; a < Math.PI * 2; a += step) {
        const x = Math.round(X + Math.cos(a) * rx);
        const y = Math.round(Y + Math.sin(a) * ry);
        const k = `${x},${y}`;
        if (k === last) continue;
        last = k;
        if (soft) this.putSoft(x, y, v);
        else this.put(x, y, v);
      }
    }
    /** A filled polygon; `c` can be a colour for each pixel from its rider-space position. */
    poly(pts, c) {
      const P4 = pts.map((p) => this.at(p[0], p[1]));
      const ys = P4.map((p) => p[1]);
      const flat = typeof c === "function" ? null : ink(c);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        const yc = y + 0.5;
        const xs = [];
        for (let i = 0; i < P4.length; i++) {
          const [x0, y0] = P4[i];
          const [x1, y1] = P4[(i + 1) % P4.length];
          if (y0 <= yc && yc < y1 || y1 <= yc && yc < y0) xs.push(x0 + (yc - y0) / (y1 - y0) * (x1 - x0));
        }
        xs.sort((a, b2) => a - b2);
        for (let k = 0; k + 1 < xs.length; k += 2)
          for (let x = Math.round(xs[k]); x <= Math.round(xs[k + 1]); x++) {
            if (flat !== null) this.put(x, y, flat);
            else {
              const [rx, ry] = this.back(x, y);
              this.put(x, y, ink(c(Math.round(rx), Math.round(ry))));
            }
          }
      }
    }
    /** A soft round glow, strongest in the middle. */
    glow(cx, cy, r, c, a) {
      const R2 = Math.ceil(r);
      for (let y = -R2; y <= R2; y++)
        for (let x = -R2; x <= R2; x++) {
          const d = Math.hypot(x, y);
          if (d <= r) this.soft(cx + x, cy + y, c, a * (1 - d / r) * (1 - d / r));
        }
    }
    /** A stroke along a path, `th0` thick at the start to `th1` at the end. */
    taper(pts, c, th0, th1) {
      const P4 = pts.map((p) => this.at(p[0], p[1]));
      const v = ink(c);
      for (let i = 1; i < P4.length; i++) {
        const [x0, y0] = P4[i - 1];
        const [x1, y1] = P4[i];
        const n2 = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
        for (let k = 0; k <= n2; k++) {
          const s = (i - 1 + k / n2) / (P4.length - 1);
          const r = Math.max(0.4, (th0 + (th1 - th0) * s) / 2);
          const cx = Math.round(x0 + (x1 - x0) * k / n2);
          const cy = Math.round(y0 + (y1 - y0) * k / n2);
          const R2 = Math.ceil(r);
          for (let y = -R2; y <= R2; y++) for (let x = -R2; x <= R2; x++) if (x * x + y * y <= r * r + 0.3) this.put(cx + x, cy + y, v);
        }
      }
    }
    /**
     * Pixel art from rows of characters: (x, y) is where the art's (ax, ay) lands, '.' is clear, and `pal` names each
     * character's colour. Square to the screen; `flip` mirrors it; `k` draws each of its pixels k across (the avatar's
     * pets are twice the road's size), and `smooth` (or a `k` that isn't whole) smooths it up to that size instead.
     */
    art(rows, pal, x, y, ax, ay, flip = false, k = 1, smooth2 = false) {
      const [X, Y] = this.at(x, y);
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      if (this.turned && !this.attached) flip = !flip;
      if (smooth2 && k !== 1 || !Number.isInteger(k)) {
        this.smoothArt(rows, pal, X, Y, ax, ay, flip, k);
        return;
      }
      for (let j = 0; j < rows.length; j++) {
        const row = rows[j];
        for (let i = 0; i < row.length; i++) {
          const ch = row[i];
          if (ch === "." || ch === " ") continue;
          const c = pal[ch];
          if (c === void 0) continue;
          const v = ink(c);
          const px2 = x0 + (flip ? ax - i : i - ax) * k;
          const py = y0 + (j - ay) * k;
          for (let dy = 0; dy < k; dy++) for (let dx = 0; dx < k; dx++) this.put(px2 + dx, py + dy, v);
        }
      }
    }
    /**
     * `art` at any size `k`, smoothed (smooth.ts): doubled by Scale2x until it's at least that big, then sampled down to it,
     * so a pet four times its size has rounder edges rather than bigger blocks. The same box as `art` would fill.
     */
    smoothArt(rows, pal, X, Y, ax, ay, flip, k) {
      const n2 = doublingsFor(k);
      const g = doubled(rows, n2);
      const f = 2 ** n2 / k;
      const cols = g.w / 2 ** n2;
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      const left = flip ? x0 + (ax - cols + 1) * k : x0 - ax * k;
      const top = y0 - ay * k;
      let inks = SMOOTH_INKS.get(pal);
      if (!inks) {
        inks = /* @__PURE__ */ new Map();
        SMOOTH_INKS.set(pal, inks);
      }
      const tx1 = Math.round(left + cols * k);
      const ty1 = Math.round(top + g.h / 2 ** n2 * k);
      for (let ty = Math.round(top); ty < ty1; ty++) {
        const v = Math.floor((ty + 0.5 - top) * f);
        if (v < 0 || v >= g.h) continue;
        for (let tx = Math.round(left); tx < tx1; tx++) {
          let u = Math.floor((tx + 0.5 - left) * f);
          if (u < 0 || u >= g.w) continue;
          if (flip) u = g.w - 1 - u;
          const ch = g.cells[v * g.w + u];
          if (!ch) continue;
          let c = inks.get(ch);
          if (c === void 0) {
            const p = pal[String.fromCharCode(ch)];
            c = p === void 0 ? 0 : ink(p);
            inks.set(ch, c);
          }
          if (c) this.put(tx, ty, c);
        }
      }
    }
    /**
     * Clears a layer inside rectangles of the frame (art px), for the rider's anchor at (X, Y): what's on the road behind
     * the rider never goes over someone else riding there.
     */
    clearIn(l, rects, X, Y) {
      const px2 = this.layers[l];
      for (const r of rects) {
        const x0 = Math.max(0, Math.floor(r.x - X + this.ox));
        const y0 = Math.max(0, Math.floor(r.y - Y + this.oy));
        const x1 = Math.min(this.w, Math.ceil(r.x + r.w - X + this.ox));
        const y1 = Math.min(this.h, Math.ceil(r.y + r.h - Y + this.oy));
        for (let y = y0; y < y1; y++) px2.fill(0, y * this.w + x0, Math.max(y * this.w + x0, y * this.w + x1));
      }
    }
    /** The Night outline round every solid shape on the outlined layers. */
    outline() {
      for (const l of OUTLINED) {
        const b2 = this.drawn[l];
        if (b2.x1 < b2.x0) continue;
        const px2 = this.layers[l];
        const x0 = Math.max(0, b2.x0 - 1);
        const x1 = Math.min(this.w - 1, b2.x1 + 1);
        const y0 = Math.max(0, b2.y0 - 1);
        const y1 = Math.min(this.h - 1, b2.y1 + 1);
        const src = px2.slice(y0 * this.w, (y1 + 1) * this.w);
        const solid = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && (src[(y - y0) * this.w + x] ?? 0) >>> 24 === 255;
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            if ((src[(y - y0) * this.w + x] ?? 0) !== 0) continue;
            if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) px2[y * this.w + x] = NIGHT;
          }
        Object.assign(b2, { x0, y0, x1, y1 });
      }
    }
  };
  var SMOOTH_INKS = /* @__PURE__ */ new WeakMap();
  var empty = () => ({ x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
  function grow(b2, x, y) {
    if (x < b2.x0) b2.x0 = x;
    if (x > b2.x1) b2.x1 = x;
    if (y < b2.y0) b2.y0 = y;
    if (y > b2.y1) b2.y1 = y;
  }
  function mhash(a, b2) {
    let h = a * 374761393 + b2 * 668265263 | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  var lerp = (a, b2, s) => [a[0] + (b2[0] - a[0]) * s, a[1] + (b2[1] - a[1]) * s];
  var rad = (d) => d * Math.PI / 180;
  function bez(p0, p1, p2, n2) {
    const out = [];
    for (let i = 0; i <= n2; i++) {
      const s = i / n2;
      const u = 1 - s;
      out.push([u * u * p0[0] + 2 * u * s * p1[0] + s * s * p2[0], u * u * p0[1] + 2 * u * s * p1[1] + s * s * p2[1]]);
    }
    return out;
  }

  // ../CrankHog/src/core/pixel-road/extras/shared.ts
  var C = {
    steel: "#d9dde3",
    steelD: "#9aa3ad",
    white: "#f4f4f0",
    shade: "#c9d1dc",
    grey: "#8a94a8",
    dark: "#2a2f3c",
    ink: "#1b1d22",
    gold: "#f2c230",
    goldD: "#b8862b",
    red: "#e0383b",
    redD: "#a8212b",
    orange: "#ec7a1c",
    yellow: "#ffe27a",
    blue: "#2456c9",
    azure: "#77c3ff",
    wood: "#b07a45",
    woodD: "#7a5230",
    leather: "#5a3a1e",
    green: "#37b858",
    purple: "#6b3fb3"
  };
  var ART = {
    cone: ["....ooo....", "....ooo....", "...ooooo...", "...wwwww...", "...ooooo...", "..ooooooo..", "..wwwwwww..", "..ooooooo..", ".ooooooooo.", "ddddddddddd"],
    chef: ["..www.www..", ".wwwwwwwww.", "wwwwswwwsww", "wwwwwwwwwww", ".wwwwwwwww.", "..wwwwwww..", "..wwwwwww..", "..sssssss..", "..wwwwwww.."],
    top: ["..kkkkkkk..", "..kgkkkkk..", "..kgkkkkk..", "..kgkkkkk..", "..kgkkkkk..", "..kgkkkkk..", "..kgkkkkk..", "..rrrrrrr..", "..kkkkkkk..", "kkkkkkkkkkk"],
    crown: ["y...y...y", "yy.yry.yy", "yyyyyyyyy", "ybyyryyby", "ooooooooo"],
    foil: ["....s....", "...sws...", "..swsgs..", "..gswsw..", ".swgswgs.", ".wsgwssw.", "sgswsgwsg"],
    devil: ["r.......r", "rr.....rr", ".rd...dr.", "..r...r.."],
    cloud: [".....ggg.....", "..gggwwwggg..", ".gggwwwwwggg.", "gggggggggggg.", ".ddddddddddd."],
    pigeon: [
      ["......gg.", ".....gogb", ".....nn..", ".ggggnn..", "dgwwwgg..", ".dgggg...", "...f.f..."],
      [".........", "......gg.", ".....ngob", ".ggggnn..", "dgwwwgg..", ".dgggg...", "..f...f.."]
    ],
    /** The pigeon in the air, wings up then down: it flaps when you sprint. */
    pigeonFly: [
      ["..gg.....", "..dgg.gg.", "...dggogb", ".ggggnn..", "dgwwwgg..", ".dgggg...", "........."],
      ["......gg.", ".....gogb", ".....nn..", ".ggggnn..", "dgwwwgg..", ".dggggg..", "...dgg..."]
    ],
    dog: [
      [".............ee..", "............bbkbk", "...........ebbbb.", "dbbbbbbbbbbbbb.t.", ".bbbbbbbbbbbbb...", "..d.d......d.d..."],
      ["..............e..", "............bbkbk", "............bbbb.", ".dbbbbbbbbbbbb.t.", "d.bbbbbbbbbbbb...", "...d.d....d.d...."]
    ],
    goose: [
      ["..........ww..", ".........wwkw.", ".........wwwoo", "........ww....", ".......ww.....", "..sssswww.....", ".swwwwwwww....", "swwwwwwwww....", ".sswwwwww.....", "...o...o......", "..oo..oo......"],
      ["..........ww..", ".........wwkwo", ".........www..", "........ww..oo", ".......ww.....", "..sssswww.....", ".swwwwwwww....", "swwwwwwwww....", ".sswwwwww.....", "....o.o.......", "...oo.oo......"]
    ],
    duck: [
      [".....bb..", "....bbkbo", "....bb...", ".bbbbbb..", "bbdbbbb..", ".bbbbb...", "..o.o...."],
      [".........", ".....bb..", "....bbkbo", ".bbbbbb..", "bbdbbbb..", ".bbbbb...", "...o.o..."]
    ],
    duckling: [
      ["..yy.", ".ykyo", "yyyy.", ".yy..", ".o.o."],
      [".....", "..yy.", ".ykyo", "yyyy.", "..oo."]
    ],
    crab: [
      ["w.......w", "k.......k", "rr.....rr", ".rrrrrrr.", "rrrrrrrrr", ".d.d.d.d.", "d.d...d.d"],
      ["w.......w", "k.......k", "rr.....rr", ".rrrrrrr.", "rrrrrrrrr", "d.d.d.d.d", ".d.d.d.d."]
    ],
    drone: [
      ["gggg...gggg", ".g...k...g.", "...kkkkk...", "..kkcckkk..", "...kkkkk.r.", "....k.k...."],
      [".gg.....gg.", ".g...k...g.", "...kkkkk...", "..kkcckkk..", "...kkkkk.r.", "....k.k...."]
    ],
    ghost: [
      ["...wwwww...", "..wwwwwww..", ".wwwwwkwwk.", ".wwwwwwwww.", ".wwwwwwoww.", ".wwwwwwwww.", ".wwwwwwwww.", ".w.ww.ww.w."],
      ["...wwwww...", "..wwwwwww..", ".wwwwwkwwk.", ".wwwwwwwww.", ".wwwwwwoww.", ".wwwwwwwww.", ".wwwwwwwww.", "w.ww.ww.ww."]
    ],
    ufo: [".....ccc.....", "....cwccc....", "..sssssssss..", ".sysdsysdsys.", "..ddddddddd.."],
    chicken: [".o.o.", ".o.o.", "..y..", ".yyy.", "yyyyy", "yyyyy", ".yyy.", "..y..", ".ryr.", "..o.."],
    cat: [".o...o...", ".oo.oo...", ".ooooo...", ".okook...", ".oonoo..t", "..ooo..t.", "bbbbbbbbb", "bwbwbwbwb", "bbbbbbbbb", ".bwbwbwb."],
    /** The cat with its ears back, for a descent. */
    catFlat: [".........", "oo...oo..", ".ooooo...", ".okook...", ".oonoo..t", "..ooo..t.", "bbbbbbbbb", "bwbwbwbwb", "bbbbbbbbb", ".bwbwbwb."],
    boombox: ["...kkkkk...", "..k.....k..", "kkkkkkkkkkk", "kgggkkkgggk", "kgkgkrkgkgk", "kgggkkkgggk", "kkkkkkkkkkk"],
    note: [".cc", ".c.", ".c.", "cc.", "cc."],
    // the brainrot set's (a secret: core/rot/trigger.ts): a shark in three trainers, a crocodile that is also a bomber
    // (its propellers turning), and a cappuccino with a saucer
    shark: [
      [".........b........", "........bb........", "b......bbbb.......", "bb...bbbbbbbbbbb..", ".bbbbbbbbbbbbbkbb.", "bb.bbbbbbbbbbbbbbb", "b...lllllllllllwww", ".....lllllllllll..", ".....g...g...g....", ".....g...g...g....", "....sss.sss.sss...", "....www.www.www..."],
      [".........b........", "........bb........", "b......bbbb.......", "bb...bbbbbbbbbbb..", ".bbbbbbbbbbbbbkbb.", "bb.bbbbbbbbbbbbbbb", "b...lllllllllllwww", ".....lllllllllll..", ".....g...g...g....", "....g....g....g...", "...sss..sss..sss..", "...www..www..www.."]
    ],
    croc: [
      [".ff.........................", ".fff.................wk.....", ".ffoooooooooooooo...gggg....", "fffooooooooooooooggggggggg..", ".ooooooooooooooogggggggggggg", ".oooooommmmmmmmoggwgwgwgwgw.", "..ooooommmmmmmmogrrrrrrrrr..", "......mmmmmmmm.ggwgwgwgwgg..", ".......enp......gggggggg....", "........p..................."],
      [".ff.........................", ".fff.................wk.....", ".ffoooooooooooooo...gggg....", "fffooooooooooooooggggggggg..", ".ooooooooooooooogggggggggggg", ".oooooommmmmmmmoggwgwgwgwgw.", "..ooooommmmmmmmogrrrrrrrrr..", "......mmmmmmmm.ggwgwgwgwgg..", ".......pen......gggggggg....", "............................"]
    ],
    cup: ["....fff....", "..bfffffb..", ".hwwwwwwwd.", "h.wwwwwwwd.", "h.wwwwwwwd.", ".hwwwwwwd..", "...wwwwd...", ".sssssssss.", "..ddddddd.."],
    // the Hogbucks shop's rubber duck, facing down the road (its head the first four rows, which rock furthest)
    duckHat: [".....yy...", "....yyyy..", "....ykyyoo", ".....yyy..", "y..yyyyyy.", "yyyyddyyy.", "yyyyyyyyy.", ".ddddddd.."]
  };
  var SHARK = { b: "#3f7fd9", l: "#dfe9f2", k: "#1b1d22", w: "#f4f4f0", g: "#2f5fa8", s: "#2456c9" };
  var CROC = { f: "#5d6b3a", o: "#6b7a3e", m: "#8a94a8", g: "#3f8f3a", k: "#1b1d22", w: "#f4f4f0", r: "#7a1f2e", e: "#3a3d44", n: "#5b616b", p: "#c9ccd1" };
  function wing(g, Aa, R0, L, f, mem, bone, th, opts = {}) {
    const t0 = rad(-160 + 52 * f) + (opts.dth ?? 0);
    const W4 = [Aa[0] + L * Math.cos(t0), Aa[1] + L * Math.sin(t0)];
    const E = [Aa[0] + 0.52 * L * Math.cos(t0 + 0.42), Aa[1] + 0.52 * L * Math.sin(t0 + 0.42)];
    const pts = [Aa, E, W4];
    const k = opts.scallops ?? 3;
    const qs = [];
    for (let i = 1; i <= k; i++) {
      const mid = lerp(W4, R0, (i - 0.5) / k);
      const q = lerp(W4, R0, i / k);
      pts.push(lerp(mid, Aa, opts.feather ? 0.08 : 0.28));
      pts.push(q);
      qs.push(q);
    }
    g.poly(pts, mem);
    if (bone) {
      g.line(Aa[0], Aa[1], E[0], E[1], bone, th);
      g.line(E[0], E[1], W4[0], W4[1], bone, 1);
      for (const q of qs.slice(0, -1)) g.line(E[0], E[1], q[0], q[1], bone, 1);
    }
    return { W: W4, E };
  }
  var DRAGON = { body: "#2f9e5a", dark: "#1d6b3f", belly: "#f2e27a", wing: "#58c27f", far: "#24744a", farB: "#174f32", horn: "#f4f1e6", eye: "#f2c230" };
  var ELDER = { body: "#d4a72c", dark: "#8a6a1e", belly: "#f4f1e6", wing: "#e8c374", far: "#a8822a", farB: "#6e5416", horn: "#fff8e0", eye: "#e0383b" };
  function dragon2(g, cx, cy, s, P4, t, o = {}) {
    const S4 = (x, y) => [cx + x * s, cy + y * s];
    const f = o.flap ?? Math.sin(t * (o.speed ?? 0.6));
    const L = 13 * s * (o.wingK ?? 1);
    g.use("back");
    wing(g, S4(1.2, -3.2), S4(-5, -2.4), L * 0.96, f, P4.far, P4.farB, 1, { dth: -0.12 });
    g.use("front");
    const w = Math.sin(t * 0.35) * 1.4;
    const tail = bez(S4(-5, 0.4), S4(-11, 3 + w), S4(-17, -1.5 - w), 14);
    g.taper(tail, P4.body, 2.8 * s, 0.9 * s);
    const e = tail[tail.length - 1];
    g.poly(
      [
        [e[0] + 0.6 * s, e[1] - 0.2 * s],
        [e[0] - 1.8 * s, e[1] - 1.9 * s],
        [e[0] - 3 * s, e[1] + 0.2 * s],
        [e[0] - 1.4 * s, e[1] + 1.7 * s]
      ],
      P4.dark
    );
    const legs = (a, b2, th) => g.line(a[0], a[1], b2[0], b2[1], P4.dark, th);
    if (o.walk) {
      const st = [0, 1, 2, 1][t % 4];
      legs(S4(4, 2), S4(4.6 + st * 0.5, 4.8), Math.max(1, Math.round(s)));
      legs(S4(-3.5, 2), S4(-3.2 - st * 0.5, 4.8), Math.max(1, Math.round(s)));
    } else {
      legs(S4(4, 2), S4(2.4, 4.3), Math.max(1, Math.round(s * 1.2)));
      legs(S4(-3.6, 2), S4(-6.2, 3.6), Math.max(1, Math.round(s * 1.2)));
    }
    g.ell(cx, cy, 7 * s, 3.3 * s, P4.body);
    g.ell(cx + 0.8 * s, cy + 1.5 * s, 5.2 * s, 1.5 * s, P4.belly);
    g.taper(bez(S4(4.5, -1), S4(9.5, -1.6), S4(10.8, -6.2), 10), P4.body, 3.2 * s, 2.4 * s);
    g.ell(...S4(12, -7), 2.7 * s, 2 * s, P4.body);
    g.ell(...S4(14.8, -6.4), 2.3 * s, 1.3 * s, P4.body);
    const ht = Math.max(1, Math.round(s * 0.9));
    g.line(...S4(10.6, -8.3), ...S4(7.8, -10.9), P4.horn, ht);
    g.line(...S4(11.8, -8.8), ...S4(9.8, -11.6), P4.horn, ht);
    if (s >= 1)
      for (let i = 0; i < 5; i++) {
        const p = S4(-4 + i * 2.4, -3.2 - Math.sin(i / 4 * Math.PI) * 0.4);
        g.poly(
          [
            [p[0] - 0.9 * s, p[1] + 0.4],
            [p[0], p[1] - 1.5 * s],
            [p[0] + 0.9 * s, p[1] + 0.4]
          ],
          P4.dark
        );
      }
    wing(g, S4(2, -2.8), S4(-4.2, -1.6), L, f, P4.wing, P4.dark, Math.max(1, Math.round(s)));
    g.use("fx");
    g.dot(...S4(12.8, -7.7), P4.eye);
    if (s >= 1.1) g.dot(...S4(12.8 + 1 / s, -7.7), P4.eye);
    g.dot(...S4(16.5, -7), P4.dark);
    g.line(...S4(13.6, -5.7), ...S4(16.6, -5.6), P4.dark, 1);
    if (o.shell) {
      g.use("front");
      g.art(["w.w.w", "wwwww"], { w: C.white }, ...S4(12, -9.6), 2, 1);
    }
    if (o.fire) breath(g, S4(17, -6.2), s, t, o.fire);
    if (o.smoke) puff(g, S4(17, -6.4), t);
  }
  function breath(g, M0, s, t, len) {
    g.use("fx");
    const cyc = t % 36;
    if (cyc > 18) return;
    const reach = Math.min(cyc, 9) / 9;
    const ang = rad(-14);
    for (let k = 0; k < 46; k++) {
      const d = k / 46 * len * s * reach;
      const sp = (mhash(k, t) - 0.5) * (1.5 + d * 0.32);
      const x = M0[0] + Math.cos(ang) * d - Math.sin(ang) * sp;
      const y = M0[1] + Math.sin(ang) * d + Math.cos(ang) * sp;
      const q = d / (len * s);
      const c = q < 0.25 ? "#fff6c8" : q < 0.5 ? C.yellow : q < 0.75 ? "#ff9a3a" : C.red;
      g.soft(x, y, c, 1 - q * 0.55);
      if (q < 0.6) g.soft(x, y - 1, c, 0.6);
    }
    for (let k = 0; k < 6; k++) g.glow(M0[0] + Math.cos(ang) * k * 4 * s * reach, M0[1] + Math.sin(ang) * k * 4 * s * reach, 4 * s, "#ff9a3a", 0.25);
  }
  function puff(g, M0, t) {
    g.use("fx");
    for (let k = 0; k < 4; k++) {
      const age = (t + k * 5) % 20;
      g.glow(M0[0] + age * 0.9, M0[1] - age * 0.6, 1.5 + age * 0.15, "#c9ccd1", 0.75 - age / 26);
    }
  }
  var LETTERS = {
    H: ["1.1", "1.1", "111", "1.1", "1.1"],
    O: ["111", "1.1", "1.1", "1.1", "111"],
    N: ["1..1", "11.1", "1.11", "1..1", "1..1"],
    K: ["1.1", "11.", "1..", "11.", "1.1"],
    // a pet's howl and its treat (pet-acts.ts)
    A: [".1.", "1.1", "111", "1.1", "1.1"],
    W: ["1...1", "1...1", "1.1.1", "1.1.1", ".1.1."],
    Y: ["1.1", "1.1", ".1.", ".1.", ".1."],
    U: ["1.1", "1.1", "1.1", "1.1", "111"],
    // a tossed treat's CHOMP and BURP (pet-acts.ts)
    C: [".11", "1..", "1..", "1..", ".11"],
    P: ["11.", "1.1", "11.", "1..", "1.."],
    B: ["11.", "1.1", "11.", "1.1", "11."],
    R: ["11.", "1.1", "11.", "1.1", "1.1"],
    M: ["1...1", "11.11", "1.1.1", "1...1", "1...1"],
    "0": ["111", "1.1", "1.1", "1.1", "111"],
    "1": [".1.", "11.", ".1.", ".1.", "111"],
    "6": ["111", "1..", "111", "1.1", "111"],
    "7": ["111", "..1", "..1", ".1.", ".1."],
    "+": ["...", ".1.", "111", ".1.", "..."]
  };
  function tinyWidth(word) {
    let w = 0;
    for (const ch of word) {
      const r = LETTERS[ch];
      if (r) w += r[0].length + 1;
    }
    return Math.max(0, w - 1);
  }
  function tinyText(g, word, x, y, c) {
    let cx = x;
    for (const ch of word) {
      const r = LETTERS[ch];
      if (!r) continue;
      g.art(
        r.map((s) => s.replace(/1/g, "c")),
        { c },
        cx,
        y,
        0,
        0
      );
      cx += r[0].length + 1;
    }
  }

  // ../CrankHog/src/core/pixel-road/extras/pet-acts.ts
  var PET_ACT_S = { flip: 1.6, fetch: 4.4, howl: 2.6, treat: 3.2, toss: 4.5 };
  var TOSS = { leap: 0.55, catch: 1, land: 1.45, swell: 1.6, burp: 3.05, settle: 3.3, sparkle: 3.4 };
  var TOSS_SWELL = 0.8;
  function tossSwell(s) {
    if (s <= TOSS.swell || s >= TOSS.settle) return 1;
    if (s >= TOSS.burp) return 1 + TOSS_SWELL * (1 - (s - TOSS.burp) / (TOSS.settle - TOSS.burp)) ** 2;
    const u = (s - TOSS.swell) / (TOSS.burp - TOSS.swell);
    return 1 + TOSS_SWELL * u * u * (3 - 2 * u) + 0.05 * u * Math.sin((s - TOSS.swell) * 9);
  }
  var tossFed = (fed, s) => s < TOSS.burp ? Math.max(0, fed - 1) : fed;
  var FLYERS = /* @__PURE__ */ new Set(["drone", "ghost", "ufo", "drake", "dragon", "elder", "phoenix", "croc"]);
  var petFlies = (kind2) => FLYERS.has(kind2);
  var PET_HAT_ART = {
    helmet: { rows: [".www.", "wbbww", "wwwwk"], pal: { w: C.white, b: C.blue, k: C.dark } },
    crown: { rows: ["y.y.y", "yyyyy", "yrybr"], pal: { y: C.gold, r: C.red, b: C.azure } },
    party: { rows: ["..w..", "..b..", ".byb.", ".yby.", "bybyb"], pal: { w: C.white, b: C.blue, y: C.yellow } },
    top: { rows: [".kkk.", ".kkk.", ".rrr.", "kkkkk"], pal: { k: C.ink, r: C.red } }
  };
  var HEADS = /* @__PURE__ */ new Map([
    [ART.pigeon[0], [7, 0]],
    [ART.pigeon[1], [7, 1]],
    [ART.pigeonFly[0], [7, 1]],
    [ART.pigeonFly[1], [7, 0]],
    [ART.dog[0], [14.5, 1]],
    [ART.dog[1], [14.5, 1]],
    [ART.goose[0], [11, 0]],
    [ART.goose[1], [11, 0]],
    [ART.duck[0], [6, 0]],
    [ART.duck[1], [6, 1]],
    [ART.crab[0], [4.5, 3]],
    [ART.crab[1], [4.5, 3]],
    [ART.drone[0], [5.5, 1]],
    [ART.drone[1], [5.5, 1]],
    [ART.ghost[0], [5.5, 0]],
    [ART.ghost[1], [5.5, 0]],
    [ART.ufo, [6.5, 0]],
    [ART.shark[0], [14.5, 3]],
    [ART.shark[1], [14.5, 3]],
    [ART.croc[0], [22, 1]],
    [ART.croc[1], [22, 1]]
  ]);
  var petHeadIn = (rows) => HEADS.get(rows) ?? null;
  var PET_MARK = { on: false, hx: 0, hy: 0, fx: 0, fy: 0, k: 1, upside: false, turned: false };
  var upside = false;
  var GROW = { size: 1, full: false, flyer: false, sky: -Infinity, ground: Infinity, hatRows: 0, pen: null, fitted: false };
  var trickScale = (size) => size <= 1 ? size : 1 + (size - 1) * 0.35;
  var petGrow = () => GROW.size;
  var onTop = () => GROW.hatRows + (GROW.full ? CROWN_ART.rows.length * CROWN_K + 1 : 0);
  function fitFlyer(y, up, down, k = 1, walks = false) {
    let size = GROW.size;
    if (size === 1 || !Number.isFinite(GROW.sky) || !Number.isFinite(GROW.ground)) return { size, y };
    const above = up + onTop() * k;
    const room2 = walks ? y - GROW.sky : GROW.ground - GROW.sky;
    if ((above + (walks ? 0 : down)) * size > room2) size = Math.max(1, room2 / (above + (walks ? 0 : down)));
    GROW.size = size;
    const at2 = walks ? y : Math.max(Math.min(y, GROW.ground - down * size), Math.min(GROW.sky + above * size, GROW.ground - down * size));
    const pen = GROW.pen;
    if (pen) {
      pen.offY = Math.max(pen.offY, Math.min(0, GROW.sky - (at2 - above * size)));
      POSE.dy = pen.offY;
    }
    return { size, y: at2 };
  }
  var reversed = /* @__PURE__ */ new WeakMap();
  var upsideDown = (rows) => {
    let r = reversed.get(rows);
    if (!r) {
      r = [...rows].reverse();
      reversed.set(rows, r);
    }
    return r;
  };
  function fitPicture(rows, y, ay, k = 1) {
    if (GROW.size === 1 || GROW.fitted) return y;
    GROW.fitted = true;
    return fitFlyer(y, ay * k, (rows.length - ay) * k, k, !GROW.flyer).y;
  }
  function petArt(g, rows, pal, x, y, ax, ay, k = 1, mark = true) {
    y = fitPicture(rows, y, ay, k);
    const grown2 = GROW.size !== 1;
    k *= GROW.size;
    g.art(upside ? upsideDown(rows) : rows, pal, x, y, ax, ay, false, k, grown2);
    if (!mark) return;
    const head3 = HEADS.get(rows);
    if (!head3) return;
    const turned = g.turned;
    let hy = y + (head3[1] - ay) * k;
    if (upside) hy = 2 * (y - ay * k) + rows.length * k - hy;
    setMark(x + (turned ? -1 : 1) * (head3[0] - ax) * k, hy, x, y, k, upside, turned);
  }
  function markDragon(cx, cy, s) {
    setMark(cx + 12.3 * s, cy - 9.1 * s, cx, cy + 4.8 * s, Math.max(1, Math.round(s * 0.9)), false, false);
  }
  function markPhoenix(cx, cy, s) {
    setMark(cx + 5.4 * s, cy - 4.9 * s, cx, cy + 2.3 * s, Math.max(1, Math.round(s)), false, false);
  }
  function setMark(hx, hy, fx, fy, k, up, turned) {
    PET_MARK.on = true;
    PET_MARK.hx = hx;
    PET_MARK.hy = hy;
    PET_MARK.fx = fx;
    PET_MARK.fy = fy;
    PET_MARK.k = k;
    PET_MARK.upside = up;
    PET_MARK.turned = turned;
  }
  function onHead(g, a, k, lift, smooth2) {
    const ax = Math.floor(a.rows[0].length / 2);
    g.use("front");
    if (PET_MARK.upside) g.art(upsideDown(a.rows), a.pal, PET_MARK.hx, PET_MARK.hy + lift, ax, 0, false, k, smooth2);
    else g.art(a.rows, a.pal, PET_MARK.hx, PET_MARK.hy - lift, ax, a.rows.length, false, k, smooth2);
  }
  function drawPetHat(g, hat) {
    if (!PET_MARK.on) return;
    onHead(g, PET_HAT_ART[hat], PET_MARK.k, 0, GROW.size !== 1);
  }
  function drawPetCrown(g, hat) {
    if (!PET_MARK.on) return;
    const lift = hat ? PET_HAT_ART[hat].rows.length * PET_MARK.k : 0;
    onHead(g, CROWN_ART, PET_MARK.k * CROWN_K, lift, true);
  }
  var POSE = { dx: 0, dy: 0, upside: false, turned: false, mouth: false };
  var ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  var clamp01 = (u) => Math.max(0, Math.min(1, u));
  var hop = (s, from, len, h) => s > from && s < from + len ? h * Math.sin(Math.PI * (s - from) / len) : 0;
  var FETCH = {
    walk: { land: 0.7, go: [0.7, 1.7], pick: 1.85, back: [2, 3], drop: 4.1 },
    fly: { land: 0.7, go: [0.2, 0.7], pick: 0.7, back: [0.9, 1.9], drop: 4.1 }
  };
  function poseOf(act, kind2, p) {
    POSE.dx = 0;
    POSE.dy = 0;
    POSE.upside = false;
    POSE.turned = false;
    POSE.mouth = false;
    if (!act || p.still) return;
    const { s } = act;
    const k = p.k * trickScale(GROW.size);
    const flyer = FLYERS.has(kind2);
    if (act.kind === "flip") {
      const u = clamp01(s / PET_ACT_S.flip);
      if (flyer) {
        const th = u * Math.PI * 2;
        POSE.dx = -p.away * 7 * Math.sin(th) * k;
        POSE.dy = -7 * (1 - Math.cos(th)) * k;
        POSE.upside = th > Math.PI * 0.65 && th < Math.PI * 1.35;
      } else {
        POSE.dy = -14 * Math.sin(Math.PI * u) * k;
        POSE.upside = u > 0.32 && u < 0.68;
      }
    } else if (act.kind === "fetch") {
      const f = flyer ? FETCH.fly : FETCH.walk;
      const out = ease((s - f.go[0]) / (f.go[1] - f.go[0])) - ease((s - f.back[0]) / (f.back[1] - f.back[0]));
      POSE.dx = p.away * p.back * k * out;
      if (s > f.go[0] && s < f.go[1]) POSE.turned = p.away < 0;
      else if (s > f.back[0] && s < f.back[1]) POSE.turned = p.away > 0;
      POSE.mouth = s >= f.pick && s < f.drop;
      POSE.dy = -hop(s, 3.2, 0.35, 2) * k;
    } else if (act.kind === "howl") POSE.dy = -hop(s, 0, 0.3, 3) * k;
    else if (act.kind === "toss") {
      const leap = (flyer ? 12 : 26) * p.k * trickScale(GROW.size);
      const float = 8 * p.k * Math.max(0, tossSwell(s) - 1) / TOSS_SWELL;
      POSE.dy = -(hop(s, TOSS.leap, TOSS.land - TOSS.leap, leap) + float + hop(s, TOSS.settle, 0.3, 2 * p.k));
      POSE.dx = s > TOSS.swell && s < TOSS.burp ? Math.sin((s - TOSS.swell) * 6) * 1.5 * p.k : 0;
      POSE.mouth = false;
    } else POSE.dy = -(hop(s, 0.8, 0.4, 5) + hop(s, 1.4, 0.3, 3) + hop(s, 1.9, 0.3, 3)) * k;
  }
  function beginAct(g, act, kind2, place, procedural = false, fed = 0, hat) {
    PET_MARK.on = false;
    GROW.fitted = false;
    const tossing = act?.kind === "toss" && !place.still;
    const shown = tossing ? tossFed(fed, act.s) : fed;
    GROW.size = Math.min(place.most ?? Infinity, petSize(shown)) * (tossing ? tossSwell(act.s) : 1);
    GROW.full = petFull(shown);
    GROW.hatRows = hat && !(GROW.full && hat === "crown") ? PET_HAT_ART[hat].rows.length : 0;
    GROW.flyer = FLYERS.has(kind2);
    GROW.sky = place.sky ?? -Infinity;
    GROW.ground = place.ground ?? Infinity;
    GROW.pen = g;
    g.behind = GROW.size !== 1;
    poseOf(act, kind2, place);
    g.offX = POSE.dx;
    g.offY = POSE.dy;
    g.turned = POSE.turned;
    upside = POSE.upside && !procedural;
  }
  var STICK = { rows: ["dddddde"], pal: { d: C.wood, e: C.woodD } };
  var BISCUIT = { rows: ["b...b", "bbbbb", "b...b"], pal: { b: "#d9a35b" } };
  function endAct(g, act, kind2, hat, place) {
    const worn = GROW.full && hat === "crown" ? void 0 : hat;
    if (worn) drawPetHat(g, worn);
    if (GROW.full) drawPetCrown(g, worn);
    const size = GROW.size;
    GROW.size = 1;
    GROW.full = false;
    GROW.pen = null;
    props(g, act, kind2, place, size);
    g.behind = false;
  }
  var petWordY = (g, y) => Math.max(GROW.sky + 1 - g.offY, y);
  var underSky = (y, above = 1) => Math.max(GROW.sky + 1 + above, y);
  function props(g, act, kind2, place, size) {
    const m2 = PET_MARK;
    const k = m2.k;
    const km = place.k * trickScale(size);
    if (act && m2.on && POSE.mouth) {
      g.use("front").art(STICK.rows, STICK.pal, m2.hx + (m2.turned ? -2 : 2) * k, m2.hy + 2 * k, 3, 0, false, k);
    }
    const dx = g.offX;
    const dy = g.offY;
    g.offX = 0;
    g.offY = 0;
    g.turned = false;
    upside = false;
    if (!act || !m2.on) return;
    const { s } = act;
    const flyer = FLYERS.has(kind2);
    const wordUp = k <= 2 ? 9 * k : 18 + 3 * (k - 2);
    const word = (w) => tinyText(g.use("front"), w, Math.round(Math.max(1 - g.ox, Math.min(g.w - g.ox - tinyWidth(w) - 1, m2.hx + dx - tinyWidth(w) / 2))), Math.round(Math.max(GROW.sky + 1, m2.hy + dy - wordUp)), C.white);
    if (act.kind === "howl") {
      if (place.still || s > 0.3 && s < 2.4) word("AWOO");
      return;
    }
    if (act.kind === "toss") {
      tossProps(g, s, place, dx, dy, word, km);
      return;
    }
    if (act.kind === "treat") {
      if (place.still) {
        g.use("front").art(BISCUIT.rows, BISCUIT.pal, m2.fx + place.away * 7 * km, m2.fy, 2, 3, false, k);
        word("YUM");
        return;
      }
      if (s < 0.8) {
        const u = s / 0.8;
        const to = [m2.hx, m2.hy - 4 * km];
        g.use("front").art(BISCUIT.rows, BISCUIT.pal, place.hand[0] + (to[0] - place.hand[0]) * u, underSky(place.hand[1] + (to[1] - place.hand[1]) * u - Math.sin(Math.PI * u) * 12 * km, k), 2, 1, false, k);
      }
      if (s > 1 && s < 2.8) word("YUM");
      g.use("fx");
      const spots = [
        [-6, -3],
        [6, -5],
        [0, -12]
      ];
      for (let i = 0; i < spots.length; i++) if (s > 1 + i * 0.3 && s < 3.1) sparkle(g, m2.hx + dx + spots[i][0] * km, underSky(m2.hy + dy + spots[i][1] * km));
      return;
    }
    if (act.kind === "fetch" && !place.still) {
      const f = flyer ? FETCH.fly : FETCH.walk;
      const land = flyer ? [m2.hx + place.away * place.back * km, m2.hy + 2 * k] : [m2.fx + place.away * place.back * km, m2.fy - 1];
      if (s < f.land) {
        const u = s / f.land;
        g.use("front").art(STICK.rows, STICK.pal, place.hand[0] + (land[0] - place.hand[0]) * u, underSky(place.hand[1] + (land[1] - place.hand[1]) * u - Math.sin(Math.PI * u) * 14 * km), 3, 0, false, k);
      } else if (s < f.pick) g.use("front").art(STICK.rows, STICK.pal, land[0], land[1], 3, 0, false, k);
    }
  }
  function tossProps(g, s, place, dx, dy, word, km) {
    const m2 = PET_MARK;
    const k = m2.k;
    if (place.still) {
      g.use("front").art(BISCUIT.rows, BISCUIT.pal, m2.fx + place.away * 7 * km, m2.fy, 2, 3, false, k);
      word("BURP");
      return;
    }
    const hx = m2.hx + dx;
    const hy = m2.hy + dy;
    if (s >= TOSS.catch && s < TOSS.catch + 0.25) g.use("front").art(BISCUIT.rows, BISCUIT.pal, hx + (m2.turned ? -3 : 3) * k, hy + 2 * k, 2, 1, false, k);
    if (s >= TOSS.catch && s < TOSS.catch + 0.8) word("CHOMP");
    if (s >= TOSS.burp && s < TOSS.burp + 0.9) {
      word("BURP");
      g.use("fx");
      const a = s - TOSS.burp;
      for (let i = 0; i < 4; i++) g.glow(hx + (4 + i * 2 + a * 6) * km * 0.6, underSky(hy - (a * 10 + i) * km * 0.5), (1.5 + a * 2 + i * 0.4) * Math.max(1, km * 0.6), "#dfe4ea", Math.max(0, 0.8 - a * 0.8 - i * 0.12));
    }
    g.use("fx");
    const spots = [
      [-6, -3],
      [6, -5],
      [0, -12]
    ];
    for (let i = 0; i < spots.length; i++) if (s > TOSS.sparkle + i * 0.25 && s < PET_ACT_S.toss) sparkle(g, hx + spots[i][0] * km, underSky(hy + spots[i][1] * km));
  }
  function sparkle(g, x, y) {
    g.dot(x, y, C.yellow);
    g.dot(x - 1, y, C.gold);
    g.dot(x + 1, y, C.gold);
    g.dot(x, y - 1, C.gold);
    g.dot(x, y + 1, C.gold);
  }

  // ../CrankHog/src/core/avatar/pets.ts
  var PAL = {
    pigeon: { g: "#8a94a8", w: "#c9d1dc", n: "#3f8f86", o: C.orange, b: C.dark, f: "#c0604a", d: "#5b616b" },
    dog: { b: "#8b4a22", e: "#5e2f14", d: "#5e2f14", k: C.ink, t: C.red },
    crab: { w: C.white, k: C.ink, r: C.red, d: C.redD },
    goose: { w: C.white, s: C.shade, o: C.orange, k: C.ink },
    duck: { b: "#8a6a4a", d: "#5a3a1e", k: C.ink, o: C.orange },
    duckling: { y: "#f5d33a", k: C.ink, o: C.orange },
    drone: { g: "#8a94a8", k: C.dark, c: C.azure, r: C.red },
    ghost: { w: "#eef3fa", k: C.ink, o: "#5b616b" },
    ufo: { c: C.azure, w: C.white, s: "#c9ccd1", d: "#8a94a8", y: C.gold }
  };
  var F2 = (t, n2 = 2) => Math.floor(t / n2) % 2;
  var UFO_GOLD = { ...PAL.ufo, y: C.gold };
  var UFO_PALE = { ...PAL.ufo, y: "#fff3b0" };
  function dragonAt(g, x, y, s, P4, t, o) {
    const fit = fitFlyer(y, 15 * s, 5 * s, s * 0.9);
    const X = grownX(x, 12.3 * s * fit.size, fit.size);
    dragon2(g, X, fit.y, s * fit.size, P4, t, o);
    markDragon(X, fit.y, s * fit.size);
  }
  function phoenix(g, x, y, s0, t) {
    const fit = fitFlyer(y, 18 * s0, 8 * s0, s0);
    const s = s0 * fit.size;
    const cx = grownX(x, 5.4 * s, fit.size);
    const cy = fit.y;
    const f = Math.sin(t * 0.55);
    const S4 = (x2, y2) => [cx + x2 * s, cy + y2 * s];
    g.use("backfx");
    g.glow(cx, cy, 16 * s, "#ff9a3a", 0.25);
    for (let k = 0; k < 18; k++) {
      const age = (t * 1.2 + k * 1.7) % 22;
      g.soft(cx - 6 * s - age * 1.8 * s, cy + 1 + Math.sin(age * 0.5 + k) * (1 + age * 0.12), age < 6 ? C.yellow : age < 13 ? "#ff9a3a" : C.red, 1 - age / 22);
    }
    g.use("back");
    wing(g, S4(1, -1.6), S4(-3, -0.8), 15 * s, f, "#e0383b", null, 1, { dth: -0.14, scallops: 4, feather: true });
    g.use("front");
    g.taper(bez(S4(-4, 0.5), S4(-10, 3 + f), S4(-16, 2 - f), 10), C.red, 2.4 * s, 0.6);
    g.taper(bez(S4(-4, 0), S4(-11, -2 - f), S4(-17, -3 + f), 10), C.orange, 2 * s, 0.6);
    g.ell(cx, cy, 4.8 * s, 2.3 * s, C.orange);
    g.disc(...S4(5.4, -3), 1.9 * s, "#ff9a3a");
    g.poly([S4(7, -3.4), S4(9.4, -2.6), S4(7, -2)], C.gold);
    wing(g, S4(1.6, -1.4), S4(-2.6, -0.4), 16 * s, f, "#ffb347", C.red, 1, { scallops: 4, feather: true });
    g.use("fx");
    g.dot(...S4(6, -3.4), C.ink);
    markPhoenix(cx, cy, s);
  }
  var headTo = null;
  var grownX = (x, head3, size) => size === 1 ? x : headTo === null ? x - head3 / size * 0.5 * (size - 1) : x + (headTo - head3 - x) * Math.min(1, (size - 1) / 3);
  var DRAW = {
    pigeon: (g, x, y, t, o) => petArt(g.use("front"), ART.pigeon[F2(t)], PAL.pigeon, x, y - [0, 1, 0, 0][t % 4] * o.k, 4, 6, o.k),
    dog: (g, x, y, t, o) => petArt(g.use("front"), ART.dog[t % 2], PAL.dog, x, y, 8, 5, o.k),
    crab: (g, x, y, t, o) => petArt(g.use("front"), ART.crab[t % 2], PAL.crab, x + Math.round(Math.sin(t * 0.3) * 2), y, 4, 6, o.k),
    goose(g, x, y, t, o) {
      petArt(g.use("front"), ART.goose[F2(t)], PAL.goose, x, y, 7, 10, o.k);
      if (!o.quiet && t > 0 && t % 30 < 8) tinyText(g, "HONK", x - 8, petWordY(g, y - 11 * o.k * petGrow() - 8), C.white);
    },
    ducks(g, x, y, t, o) {
      petArt(g.use("front"), ART.duck[F2(t)], PAL.duck, x, y, 4, 6, o.k);
      for (let i = 0; i < 2; i++) petArt(g, ART.duckling[(F2(t) + i) % 2], PAL.duckling, x - (8 + i * 6) * o.k * petGrow(), y, 2, 4, o.k, false);
    },
    drone(g, x, y, t, o) {
      const b2 = Math.round(Math.sin(t * 0.5) * 1.5);
      petArt(g.use("front"), ART.drone[t % 2], PAL.drone, x, y + b2, 5, 3, o.k);
      if (t > 0 && t % 40 < 2) g.use("fx").glow(x, y + b2, 8 * o.k, C.white, 0.9);
    },
    ghost(g, x, y, t, o) {
      const b2 = Math.round(Math.sin(t * 0.4) * 2);
      petArt(g.use("front"), ART.ghost[F2(t, 3)], PAL.ghost, x, y + b2, 5, 7, o.k);
      g.use("backfx").glow(x, y - 4 * o.k + b2, 8 * o.k, "#bfe9ff", 0.25);
    },
    hatchling(g, x, y, t, o) {
      const s = (o.s ?? 0.6) * fitFlyer(y, 21 * (o.s ?? 0.6), 0, (o.s ?? 0.6) * 0.9, true).size;
      const hop2 = [0, 1, 2, 2, 1, 0, 0, 0][t % 8] * s / 0.6;
      dragon2(g, x, y - 5.3 * s - hop2, s, DRAGON, t, { walk: true, shell: true, wingK: 0.5, speed: 1.6 });
      markDragon(x, y - 5.3 * s - hop2, s);
    },
    ufo(g, x, y, t, o) {
      const b2 = Math.round(Math.sin(t * 0.4) * 1.5);
      petArt(g.use("front"), ART.ufo, Math.floor(t / 13) % 2 ? UFO_GOLD : UFO_PALE, x, y + b2, 6, 4, o.k);
    },
    drake: (g, x, y, t, o) => dragonAt(g, x, y + Math.round(Math.sin(t * 0.3) * 1.5), o.s ?? 0.5, DRAGON, t, { speed: 0.9 }),
    geese(g, x, y, t, o) {
      fitPicture(ART.goose[0], y - 3, 10, o.k);
      if (o.gang) {
        const far = o.gang;
        far.pen.use("back");
        [
          [far.x, far.y],
          [far.x - 11, far.y + 1]
        ].forEach(([gx, gy], i) => far.pen.art(ART.goose[(F2(t) + i) % 2], PAL.goose, gx, gy, 7, 10));
      } else
        [
          [x - 9 * o.k * petGrow(), y - 3],
          [x + 8 * o.k * petGrow(), y - 2]
        ].forEach(([gx, gy], i) => petArt(g.use("front"), ART.goose[(F2(t) + i + 1) % 2], PAL.goose, gx, gy, 7, 10, o.k, false));
      petArt(g.use("front"), ART.goose[F2(t)], PAL.goose, x, y, 7, 10, o.k);
      if (!o.quiet && t > 0 && t % 24 < 7) tinyText(g, "HONK", x - 8, petWordY(g, y - 11 * o.k * petGrow() - 8), C.white);
    },
    dragon: (g, x, y, t, o) => dragonAt(g, x, y + Math.round(Math.sin(t * 0.25) * 2), o.s ?? 0.75, DRAGON, t, { speed: 0.5 }),
    elder: (g, x, y, t, o) => dragonAt(g, x, y + Math.round(Math.sin(t * 0.2) * 2), o.s ?? 1.05, ELDER, t, { speed: 0.35 }),
    phoenix: (g, x, y, t, o) => phoenix(g, x, y + Math.round(Math.sin(t * 0.3) * 2), o.s ?? 0.7, t),
    shark: (g, x, y, t, o) => petArt(g.use("front"), ART.shark[F2(t)], SHARK, x, y, 9, 11, o.k),
    croc: (g, x, y, t, o) => petArt(g.use("front"), ART.croc[t % 2], CROC, x, y + Math.round(Math.sin(t * 0.35) * 1.5), 14, 5, o.k)
  };
  var BESIDE = {
    pigeon: [107, 113, 0, 2],
    crab: [107, 113, 0, 2],
    goose: [106, 113, 0, 2],
    dog: [44, 116, 0, 2],
    ducks: [62, 116, 0, 2],
    hatchling: [40, 116, 1, 1],
    geese: [106, 113, 0, 2],
    drone: [106, 36, 0, 2],
    ghost: [107, 94, 0, 2],
    ufo: [100, 13, 0, 2],
    drake: [30, 46, 0.85, 1],
    dragon: [34, 30, 1.1, 1],
    elder: [38, 36, 1.45, 1],
    phoenix: [32, 26, 1, 1],
    shark: [46, 116, 0, 2],
    croc: [40, 22, 0, 1]
  };
  var PODIUM_W = 144;
  var PODIUM_CROP = { x: 50, y: 13, w: PODIUM_W - 50, h: 104 };
  var PROCEDURAL = /* @__PURE__ */ new Set(["hatchling", "drake", "dragon", "elder", "phoenix"]);
  function petAlone(pet, x, y, t, w, h, act, still, room2) {
    if (pet.kind === "none") return null;
    const id = pet.kind;
    const [, , s, k] = BESIDE[id];
    const pen = penFor(`alone:${w}x${h}`, w, h);
    headTo = null;
    const at2 = { k: k || 1, away: -1, back: 14, hand: [x + 24, y - 40], still, ...room2 };
    beginAct(pen, act, id, at2, PROCEDURAL.has(id), pet.fed ?? 0, pet.hat);
    DRAW[id](pen, x, y, Math.max(0, Math.floor(t)), { s: s || void 0, k: k || 1, quiet: true });
    endAct(pen, act, id, pet.hat, at2);
    pen.outline();
    return pen;
  }
  var pens = /* @__PURE__ */ new Map();
  function penFor(key, w, h) {
    let pen = pens.get(key);
    if (!pen) {
      pen = new Pen({ x0: 0, x1: w, y0: 0, y1: h });
      pens.set(key, pen);
    }
    pen.reset();
    pen.world();
    return pen;
  }
  function layPetBehind(art, pen) {
    const { back, front, backfx, fx, pet, petfx } = pen.layers;
    for (let y = 0; y < Math.min(art.h, pen.h); y++)
      for (let x = 0; x < Math.min(art.w, pen.w); x++) {
        const i = y * art.w + x;
        if (alpha(art.px[i])) continue;
        const j = y * pen.w + x;
        const v = front[j] || back[j] || pet[j] || fx[j] || backfx[j] || petfx[j] || 0;
        if (v) art.px[i] = v;
      }
  }

  // ../CrankHog/src/core/battles/arena-pet.ts
  var W = 160;
  var H = 150;
  var FEET = 140;
  var FLY = 80;
  function lockerKind(id) {
    const k = id.startsWith("pet.") ? id.slice(4) : id;
    const known = ["pigeon", "dog", "crab", "goose", "ducks", "drone", "ghost", "hatchling", "ufo", "drake", "geese", "dragon", "elder", "phoenix", "shark", "croc"];
    return known.includes(k) ? k : null;
  }
  function arenaPetArt(id, t = 0) {
    const kind2 = lockerKind(id);
    if (!kind2) return null;
    const flies = petFlies(kind2);
    const pen = petAlone({ kind: kind2 }, W / 2, flies ? FLY : FEET, t, W, H, null, true, { sky: 0, ground: FEET });
    if (!pen) return null;
    const full = new Art(W, H);
    layPetBehind(full, pen);
    let x0 = W;
    let y0 = H;
    let x1 = -1;
    let y1 = -1;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (alpha(full.px[y * W + x] ?? 0)) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    if (x1 < 0) return null;
    const art = new Art(x1 - x0 + 1, y1 - y0 + 1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) art.px[(y - y0) * art.w + (x - x0)] = full.px[y * W + x] ?? 0;
    return { art, flies };
  }

  // ../CrankHog/src/core/battles/arena-script.ts
  var other = (s) => s === "a" ? "b" : "a";
  var pctOf = (p) => p.stats.legs > 0 ? Math.max(0, Math.min(100, p.legs / p.stats.legs * 100)) : 0;
  function arenaPet(bout, side) {
    const s = bout[side];
    const p = s.pets[s.active];
    return { id: p.id, name: p.name, type: p.type, level: p.level, pct: pctOf(p) };
  }
  function arenaBeats(before, log, after) {
    const live = { a: before.a.pets.map((p) => ({ ...p })), b: before.b.pets.map((p) => ({ ...p })) };
    const active = { a: before.a.active, b: before.b.active };
    const pet = (side) => live[side][active[side]];
    const show = (side) => {
      const p = pet(side);
      return { id: p.id, name: p.name, type: p.type, level: p.level, pct: pctOf(p) };
    };
    const hurt2 = (side, damage) => {
      const p = pet(side);
      live[side][active[side]] = { ...p, legs: Math.max(0, p.legs - damage) };
      return pctOf(live[side][active[side]]);
    };
    const beats = [];
    const later = [];
    let open = null;
    const close = () => {
      if (open) beats.push(open);
      open = null;
      beats.push(...later);
      later.length = 0;
    };
    const bringIn = (side, id) => {
      if (pet(side).id === id && pet(side).legs > 0) return;
      const i = live[side].findIndex((p) => p.id === id && p.legs > 0);
      if (i < 0) return;
      active[side] = i;
      beats.push({ k: "in", side, pet: show(side) });
    };
    let won = false;
    for (const e of log) {
      switch (e.k) {
        case "move":
          close();
          bringIn(e.side, e.pet);
          open = { k: "move", side: e.side, move: e.move, clean: e.clean, hits: [], reflect: null, heal: null, effects: [] };
          break;
        case "rest":
          close();
          bringIn(e.side, e.pet);
          beats.push({ k: "rest", side: e.side, why: e.why });
          break;
        case "hit": {
          const pct = hurt2(other(e.side), e.damage);
          open?.hits.push({ damage: e.damage, eff: e.eff, blocked: e.blocked, pct });
          break;
        }
        case "reflect": {
          const pct = hurt2(other(e.side), e.damage);
          if (open) open.reflect = { damage: e.damage, pct };
          break;
        }
        case "heal": {
          live[e.side] = live[e.side].map((p) => p.legs <= 0 ? p : { ...p, legs: Math.min(p.stats.legs, p.legs + Math.round(p.stats.legs * 0.4)) });
          if (open) open.heal = { amount: e.amount, pct: pctOf(pet(e.side)) };
          break;
        }
        case "effect":
          if (open && e.effect !== "teamHeal40") open.effects.push(e.effect);
          break;
        case "bonk":
          ;
          (open ? later : beats).push({ k: "bonk", side: e.side });
          break;
        case "extra": {
          close();
          const pct = hurt2(other(e.side), e.damage);
          beats.push({ k: "extra", side: e.side, name: e.name, damage: e.damage, eff: e.eff, pct });
          break;
        }
        case "in":
          close();
          bringIn(e.side, e.pet);
          break;
        case "win":
          close();
          won = true;
          beats.push({ k: "win", side: e.side });
          break;
      }
    }
    close();
    for (const side of ["a", "b"]) {
      const s = after[side];
      const p = s.pets[s.active];
      if (p.legs > 0 && (active[side] !== s.active || pet(side).id !== p.id)) {
        active[side] = s.active;
        live[side] = s.pets.map((q) => ({ ...q }));
        const i = won ? beats.findIndex((b2) => b2.k === "win") : -1;
        const beat = { k: "in", side, pet: show(side) };
        if (i >= 0) beats.splice(i, 0, beat);
        else beats.push(beat);
      }
    }
    if (after.winner && !won) beats.push({ k: "win", side: after.winner });
    return beats;
  }

  // ../CrankHog/src/core/battles/clean.ts
  var MIN_CLEAN = 0.5;
  var MAX_CLEAN = 1.15;
  var ERG_MAX_CLEAN = 1;
  var MIN_COVERAGE = 0.6;
  var OVERCOOKED_OVER = 0.1;
  var CLEAN_BONUS_AT = 1.05;
  var watts = (pct, ftp) => pct * ftp / 100;
  function cleanFromInBand(inBand, erg = false) {
    const f = Math.min(1, Math.max(0, inBand));
    const c = MIN_CLEAN + (MAX_CLEAN - MIN_CLEAN) * f ** 1.5;
    return Math.round(Math.min(erg ? ERG_MAX_CLEAN : MAX_CLEAN, c) * 100) / 100;
  }
  function partInBand(p, s, ftp) {
    const w = s.watts;
    if (w < watts(p.lo, ftp)) return false;
    if (p.hi !== null && w > watts(p.hi, ftp)) return false;
    const rpm = s.rpm;
    if (rpm === null || rpm === void 0) return true;
    if (p.rpmMin !== void 0 && rpm < p.rpmMin) return false;
    if (p.rpmMax !== void 0 && rpm > p.rpmMax) return false;
    return true;
  }
  function judgeAsk(move, samples, battleFtp2, opts = {}) {
    let t = 0;
    let seen = 0;
    let read = 0;
    let inBand = 0;
    let over = 0;
    let overN = 0;
    let ergN = 0;
    for (const p of move.ask) {
      for (let i = 0; i < p.s; i++, t++) {
        seen++;
        const s = samples[t];
        if (!s || s.watts === null || !Number.isFinite(s.watts)) continue;
        read++;
        if (s.erg) ergN++;
        if (partInBand(p, s, battleFtp2)) inBand++;
        if (p.hi !== null) {
          over += s.watts / watts(p.hi, battleFtp2) - 1;
          overN++;
        }
      }
      t += p.restS ?? 0;
    }
    if (seen === 0 || battleFtp2 <= 0 || read / seen < MIN_COVERAGE) return { judged: false, clean: MIN_CLEAN, inBand: 0, overcooked: false };
    const share = inBand / read;
    return { judged: true, clean: cleanFromInBand(share, opts.erg || ergN * 2 > read), inBand: share, overcooked: overN > 0 && over / overN > OVERCOOKED_OVER };
  }
  function battleFtp(...candidates) {
    let best = null;
    for (const c of candidates) if (typeof c === "number" && Number.isFinite(c) && c > 0 && (best === null || c > best)) best = c;
    return best === null ? null : Math.round(best);
  }

  // ../CrankHog/src/core/battles/moves.ts
  var m = (id, name, type, kind2, power, grit, ask, effects, does) => ({ id, name, type, kind: kind2, power, grit, ask, effects, does });
  var PUSH_ON = "push-on";
  var MOVES = [
    { ...m(PUSH_ON, "Push on", "diesel", "strike", 25, 0, [{ s: 30, lo: 75, hi: 90 }], ["hit"], "A light hit any pet can make, with no charge."), free: true },
    m("snap", "Snap", "sprint", "strike", 40, 2, [{ s: 8, lo: 150, hi: null }], ["hit"], "Quick hit."),
    m("jump", "Jump", "sprint", "strike", 65, 4, [{ s: 15, lo: 130, hi: null }], ["hit"], "Solid hit."),
    m("double-kick", "Double kick", "sprint", "strike", 45, 6, [{ s: 8, lo: 150, hi: null, restS: 20 }, { s: 8, lo: 150, hi: null }], ["hit", "twoHits"], "Two hits."),
    m("rattle", "Rattle", "sprint", "trick", 0, 3, [{ s: 12, lo: 140, hi: null }], ["foeGritUp2"], "Foe's next move costs 2 more Grit."),
    m("root", "Root", "climb", "strike", 55, 3, [{ s: 40, lo: 105, hi: 115, rpmMax: 75 }], ["hit"], "Steady hit."),
    m("grind-down", "Grind down", "climb", "strike", 80, 5, [{ s: 60, lo: 100, hi: 108, rpmMax: 70 }], ["hit", "foeGuardDown"], "Hit, and the foe's Guard down a step."),
    m("dig-in", "Dig in", "climb", "guard", 0, 3, [{ s: 45, lo: 95, hi: 105, rpmMax: 75 }], ["blockHalf"], "Blocks half of this round."),
    m("switchback", "Switchback", "climb", "trick", 0, 3, [{ s: 10, lo: 120, hi: null, restS: 0 }, { s: 10, lo: 85, hi: 95, restS: 0 }, { s: 10, lo: 120, hi: null, restS: 0 }, { s: 10, lo: 85, hi: 95, restS: 0 }, { s: 10, lo: 120, hi: null, restS: 0 }, { s: 10, lo: 85, hi: 95 }], ["foeSnapDown"], "The foe's Snap down for 2 rounds."),
    m("steady-drip", "Steady drip", "diesel", "strike", 35, 1, [{ s: 60, lo: 85, hi: 92 }], ["hit", "gritBack1"], "Light hit, 1 Grit back."),
    m("long-pull", "Long pull", "diesel", "strike", 75, 5, [{ s: 60, lo: 92, hi: 98 }], ["hit", "ignoresGuard"], "Hit that goes through a guard."),
    m("draft", "Draft", "diesel", "guard", 0, 0, [{ s: 60, lo: 55, hi: 70 }], ["halfDamage", "gritBack2"], "Half damage this round, 2 Grit back."),
    m("tempo-wall", "Tempo wall", "diesel", "guard", 0, 3, [{ s: 60, lo: 80, hi: 90 }], ["reflectQuarter"], "Sends back a quarter of the hit."),
    m("whirl", "Whirl", "spin", "strike", 45, 2, [{ s: 30, lo: 75, hi: 90, rpmMin: 105 }], ["hit"], "Hit."),
    m("cyclone", "Cyclone", "spin", "strike", 75, 5, [{ s: 45, lo: 85, hi: 95, rpmMin: 110 }], ["hit", "goesFirst"], "Hit, goes first."),
    m("spin-up", "Spin-up", "spin", "trick", 0, 2, [{ s: 8, lo: 60, hi: null, rpmMin: 120, restS: 20 }, { s: 8, lo: 60, hi: null, rpmMin: 120, restS: 20 }, { s: 8, lo: 60, hi: null, rpmMin: 120 }], ["snapUp"], "Snap up for 2 rounds."),
    m("smooth-operator", "Smooth operator", "spin", "guard", 0, 3, [{ s: 60, lo: 85, hi: 95, rpmMin: 95, rpmMax: 100 }], ["guardUp"], "Guard up for 2 rounds."),
    // Power skills: earned by a riding feat, cost 8 Grit.
    m("threshold-blast", "Threshold blast", "climb", "skill", 150, 8, [{ s: 120, lo: 100, hi: 105 }], ["hit", "ignoresGuard"], "150 power, goes through a guard."),
    m("breakaway", "Breakaway", "sprint", "skill", 130, 8, [{ s: 15, lo: 160, hi: null }], ["hit", "goesFirst"], "130 power, always goes first."),
    m("breakthrough", "Breakthrough", "sprint", "skill", 0, 8, [{ s: 60, lo: 110, hi: null }], ["nextTwoDouble"], "Your next two hits count double."),
    m("second-wind", "Second wind", "diesel", "skill", 0, 8, [{ s: 120, lo: 75, hi: 85 }], ["teamHeal40"], "Every pet on your team gets 40 % of its Legs back."),
    m("wall-of-legs", "Wall of legs", "climb", "skill", 0, 8, [{ s: 60, lo: 105, hi: null, rpmMax: 70 }], ["blockAll2"], "Blocks every hit for 2 rounds.")
  ];
  var BY_ID = new Map(MOVES.map((x) => [x.id, x]));
  function moveById(id) {
    return BY_ID.get(id);
  }
  function askSeconds(move) {
    return move.ask.reduce((a, p) => a + p.s + (p.restS ?? 0), 0);
  }

  // ../CrankHog/src/core/battles/bank.ts
  var MAX_CHARGES = 3;
  var PASS_CLEAN = 0.85;
  var charges = (bank, moveId) => Math.max(0, Math.min(MAX_CHARGES, bank[moveId] ?? 0));
  function effortsIn(move, ride, ftp, opts = {}) {
    const len = askSeconds(move);
    const first = move.ask[0];
    const out = [];
    if (!first || len <= 0 || ftp <= 0) return out;
    const floor2 = first.lo * ftp / 100;
    for (let t = 0; t + len <= ride.length; t++) {
      const w = ride[t]?.watts;
      if (w === null || w === void 0 || w < floor2) continue;
      const j = judgeAsk(move, ride.slice(t, t + len), ftp, opts);
      if (j.judged && j.clean >= PASS_CLEAN) {
        out.push({ moveId: move.id, atS: t, clean: j.clean });
        t += len - 1;
      }
    }
    return out;
  }
  function bankRide(bank, ride, ftp, moveIds, opts = {}) {
    const next = { ...bank };
    const banked = [];
    for (const id of moveIds) {
      const move = moveById(id);
      if (!move || move.free) continue;
      const room2 = MAX_CHARGES - charges(next, id);
      if (room2 <= 0) continue;
      const found = effortsIn(move, ride, ftp, opts).slice(0, room2);
      if (found.length) next[id] = charges(next, id) + found.length;
      banked.push(...found);
    }
    return { bank: next, banked };
  }
  function spend(bank, moveId) {
    if (moveById(moveId)?.free) return bank;
    const n2 = charges(bank, moveId);
    return n2 > 0 ? { ...bank, [moveId]: n2 - 1 } : null;
  }
  function samplesOf(records) {
    return records.map((r) => ({ watts: r.power, rpm: r.cadence, erg: r.targetW !== null }));
  }
  var BANKABLE = MOVES.filter((m2) => !m2.free).map((m2) => m2.id);
  var KEPT_RIDES = 60;
  var EMPTY_BANK_RECORD = { charges: {}, rides: {} };
  var isBanked = (b2) => typeof b2 === "object" && b2 !== null && typeof b2.moveId === "string" && Number.isFinite(b2.atS) && Number.isFinite(b2.clean);
  function readBankRecord(value) {
    if (typeof value !== "object" || value === null) return EMPTY_BANK_RECORD;
    const v = value;
    const chargesOut = {};
    if (typeof v.charges === "object" && v.charges !== null) {
      for (const [id, n2] of Object.entries(v.charges)) {
        if (moveById(id) && typeof n2 === "number" && Number.isFinite(n2)) chargesOut[id] = Math.max(0, Math.min(MAX_CHARGES, Math.floor(n2)));
      }
    }
    const rides = {};
    if (typeof v.rides === "object" && v.rides !== null) {
      for (const [id, list] of Object.entries(v.rides)) if (Array.isArray(list)) rides[id] = list.filter(isBanked);
    }
    return { charges: chargesOut, rides };
  }
  function bankSavedRide(record, rideId, ride, ftp) {
    if (rideId in record.rides) return { record, banked: null };
    const { bank, banked } = bankRide(record.charges, ride, ftp, BANKABLE);
    const ids = [...Object.keys(record.rides), rideId].slice(-KEPT_RIDES);
    const rides = {};
    for (const id of ids) rides[id] = id === rideId ? banked : record.rides[id] ?? [];
    return { record: { charges: bank, rides }, banked };
  }

  // ../CrankHog/src/core/battles/stats.ts
  var MAX_LEVEL = 100;
  var HARDEST_UNLOCK_MIN = 15e4;
  var RANKED_LEVEL = 50;
  var STAT_KEYS = ["legs", "punch", "guard", "snap"];
  function levelOneShare(unlockMin) {
    const m2 = Math.max(0, Number.isFinite(unlockMin) ? unlockMin : 0);
    return Math.min(1, 0.07 + 0.6 * Math.sqrt(m2 / HARDEST_UNLOCK_MIN));
  }
  function clampLevel(level) {
    if (!Number.isFinite(level)) return 1;
    return Math.min(MAX_LEVEL, Math.max(1, Math.floor(level)));
  }
  function statAt(base, level, unlockMin) {
    const share = levelOneShare(unlockMin);
    const L = clampLevel(level);
    return Math.round(2 * base * (share + (1 - share) * (L - 1) / (MAX_LEVEL - 1)));
  }
  function statsAt(base, level, unlockMin) {
    return {
      legs: statAt(base.legs, level, unlockMin),
      punch: statAt(base.punch, level, unlockMin),
      guard: statAt(base.guard, level, unlockMin),
      snap: statAt(base.snap, level, unlockMin)
    };
  }
  var statTotal = (s) => s.legs + s.punch + s.guard + s.snap;

  // ../CrankHog/src/core/battles/types.ts
  var BATTLE_TYPES = ["sprint", "climb", "diesel", "spin"];
  var BEATS = { sprint: "diesel", diesel: "climb", climb: "spin", spin: "sprint" };
  var SUPER = 1.5;
  var RESISTED = 0.67;
  function effectiveness(move, target) {
    if (BEATS[move] === target) return SUPER;
    if (BEATS[target] === move) return RESISTED;
    return 1;
  }

  // ../CrankHog/src/core/battles/bout.ts
  var TEAM_SIZE = 3;
  var START_GRIT = 4;
  var MAX_GRIT = 10;
  var GRIT_A_ROUND = 2;
  var DAMAGE_SCALE = 0.6;
  var FLOOR_DRAIN_A_SECOND = 0.02;
  var FLOOR_SHARE = 0.5;
  var GLANCE = 0.5;
  var NO_MODS = { guardUp: 0, snapUp: 0, snapDown: 0, guardDown: 0, gritTax: 0, doubleHits: 0, blockAll: 0 };
  function petForBout(def, opts = {}) {
    const level = opts.level ?? (opts.levelCap !== void 0 ? Math.min(def.level, opts.levelCap) : def.level);
    const stats = statsAt(def.base, level, def.unlockMin);
    return { id: def.id, name: def.name, type: def.type, level, stats, legs: stats.legs, moves: [...def.moves.filter((id) => id !== PUSH_ON).slice(0, 5), PUSH_ON] };
  }
  function newBout(a, b2) {
    if (!a.length || !b2.length) throw new Error("A bout needs a pet on each side");
    const side = (pets2) => ({ pets: pets2.slice(0, TEAM_SIZE), active: 0, grit: START_GRIT, mods: NO_MODS });
    return { a: side(a), b: side(b2), round: 1, winner: null };
  }
  var other2 = (s) => s === "a" ? "b" : "a";
  var activePet = (side) => side.pets[side.active];
  var costOf = (side, move) => move.grit + side.mods.gritTax;
  function canUse(side, moveId) {
    const move = moveById(moveId);
    return !!move && activePet(side).moves.includes(moveId) && side.grit >= costOf(side, move);
  }
  var effSnap = (s) => activePet(s).stats.snap * (s.mods.snapUp > 0 ? 1.5 : 1) * (s.mods.snapDown > 0 ? 0.67 : 1);
  var effGuard = (s) => activePet(s).stats.guard * (s.mods.guardUp > 0 ? 1.5 : 1) * 0.85 ** s.mods.guardDown;
  function strikeDamage(power, punch, guard, eff, clean) {
    if (power <= 0) return 0;
    return Math.max(1, Math.round(DAMAGE_SCALE * (power / 100) * punch * Math.sqrt(punch / Math.max(1, guard)) * eff * clean));
  }
  var thaw = (s) => ({ pets: s.pets.map((p) => ({ ...p })), active: s.active, grit: s.grit, mods: { ...s.mods } });
  var freeze = (s) => ({ pets: s.pets, active: s.active, grit: s.grit, mods: { ...s.mods } });
  function hurt(live, side, damage, log) {
    const s = live[side];
    const p = s.pets[s.active];
    const legs = Math.max(0, p.legs - damage);
    s.pets[s.active] = { ...p, legs };
    if (legs === 0) log.push({ k: "bonk", side, pet: p.id });
  }
  function nextIn(live, side, log) {
    const s = live[side];
    if (s.pets[s.active].legs > 0) return true;
    const i = s.pets.findIndex((p) => p.legs > 0);
    if (i < 0) return false;
    s.active = i;
    s.mods = { ...NO_MODS, gritTax: s.mods.gritTax };
    log.push({ k: "in", side, pet: s.pets[i].id });
    return true;
  }
  function playRound(bout, actA, actB, opts = {}) {
    if (bout.winner) return { bout, log: [] };
    const log = [];
    const live = { a: thaw(bout.a), b: thaw(bout.b) };
    const acts = { a: null, b: null };
    const cleanOf = { a: 0, b: 0 };
    const said = { a: null, b: null };
    for (const side of ["a", "b"]) {
      const act = side === "a" ? actA : actB;
      const s = freeze(live[side]);
      const pet = activePet(s);
      if (!act) continue;
      const move = moveById(act.moveId);
      if (!move || !pet.moves.includes(move.id)) {
        log.push({ k: "rest", side, pet: pet.id, why: "unknown" });
        continue;
      }
      if (!canUse(s, move.id)) {
        log.push({ k: "rest", side, pet: pet.id, why: "grit" });
        continue;
      }
      const clean = Math.min(1.15, Math.max(MIN_CLEAN, Number.isFinite(act.clean) ? act.clean : MIN_CLEAN));
      live[side].grit -= costOf(s, move);
      live[side].mods.gritTax = act.overcooked ? 1 : 0;
      acts[side] = { move, clean, overcooked: !!act.overcooked };
      cleanOf[side] = clean;
      said[side] = { k: "move", side, pet: pet.id, move: move.id, clean };
    }
    const guard = { a: { half: false, blockHalf: false, reflect: false }, b: { half: false, blockHalf: false, reflect: false } };
    for (const side of ["a", "b"]) {
      const act = acts[side];
      if (!act) continue;
      for (const e of act.move.effects) {
        if (e === "halfDamage") guard[side].half = true;
        if (e === "blockHalf") guard[side].blockHalf = true;
        if (e === "reflectQuarter") guard[side].reflect = true;
        if (e === "gritBack2") live[side].grit += 2;
        if (e === "guardUp") live[side].mods.guardUp = 3;
        if (e === "blockAll2") live[side].mods.blockAll = 3;
      }
    }
    const first = (() => {
      const fa = acts.a?.move.effects.includes("goesFirst") ?? false;
      const fb = acts.b?.move.effects.includes("goesFirst") ?? false;
      if (fa !== fb) return fa ? "a" : "b";
      const sa = effSnap(freeze(live.a));
      const sb = effSnap(freeze(live.b));
      if (sa !== sb) return sb > sa ? "b" : "a";
      return bout.round % 2 === 1 ? "a" : "b";
    })();
    for (const side of [first, other2(first)]) {
      const act = acts[side];
      if (!act) continue;
      const me = live[side];
      if (me.pets[me.active].legs <= 0) continue;
      if (said[side]) log.push(said[side]);
      const foeId = other2(side);
      const foe = live[foeId];
      const { move, clean } = act;
      const fx = move.effects;
      if (move.power > 0) {
        const hits = fx.includes("twoHits") ? 2 : 1;
        for (let h = 0; h < hits; h++) {
          const target = foe.pets[foe.active];
          if (target.legs <= 0) break;
          const atk = me.pets[me.active];
          const pierce = fx.includes("ignoresGuard");
          const eff = effectiveness(move.type, target.type) * (target.glances === move.type ? GLANCE : 1);
          let dmg = strikeDamage(move.power, atk.stats.punch, pierce ? atk.stats.punch : effGuard(freeze(foe)), eff, clean);
          if (me.mods.doubleHits > 0) {
            dmg *= 2;
            me.mods.doubleHits--;
          }
          let blocked = false;
          if (foe.mods.blockAll > 0) {
            dmg = 0;
            blocked = true;
          } else if (!pierce && (guard[foeId].half || guard[foeId].blockHalf)) {
            dmg = Math.round(dmg / 2);
            blocked = true;
          }
          log.push({ k: "hit", side, target: target.id, damage: dmg, eff, blocked });
          hurt(live, foeId, dmg, log);
          if (!pierce && guard[foeId].reflect && dmg > 0) {
            const back = Math.round(dmg / 4);
            log.push({ k: "reflect", side: foeId, target: atk.id, damage: back });
            hurt(live, side, back, log);
          }
        }
      }
      for (const e of fx) {
        if (e === "gritBack1") live[side].grit += 1;
        else if (e === "foeGritUp2") foe.mods.gritTax += 2;
        else if (e === "foeGuardDown") foe.mods.guardDown = Math.min(3, foe.mods.guardDown + 1);
        else if (e === "foeSnapDown") foe.mods.snapDown = 3;
        else if (e === "snapUp") me.mods.snapUp = 3;
        else if (e === "nextTwoDouble") me.mods.doubleHits = 2;
        else if (e === "teamHeal40") {
          let healed = 0;
          me.pets = me.pets.map((p) => {
            if (p.legs <= 0) return p;
            const legs = Math.min(p.stats.legs, p.legs + Math.round(p.stats.legs * 0.4));
            healed += legs - p.legs;
            return { ...p, legs };
          });
          log.push({ k: "heal", side, amount: healed });
        } else continue;
        log.push({ k: "effect", side, effect: e });
      }
    }
    for (const x of opts.extra ?? []) {
      const foeId = other2(x.side);
      const target = live[foeId].pets[live[foeId].active];
      if (target.legs <= 0) continue;
      const eff = effectiveness(x.type, target.type);
      const full = live[foeId].mods.blockAll > 0 ? 0 : strikeDamage(x.power, x.punch, effGuard(freeze(live[foeId])), eff, 1);
      const damage = Math.round(full * (1 - Math.min(1, Math.max(0, x.deflected ?? 0))));
      log.push({ k: "extra", side: x.side, name: x.name, target: target.id, damage, eff });
      hurt(live, foeId, damage, log);
    }
    for (const side of ["a", "b"]) {
      const s = live[side];
      s.grit = Math.min(MAX_GRIT, s.grit + GRIT_A_ROUND + (acts[side] && cleanOf[side] >= CLEAN_BONUS_AT ? 1 : 0));
      for (const k of ["guardUp", "snapUp", "snapDown", "blockAll"]) s.mods[k] = Math.max(0, s.mods[k] - 1);
    }
    let winner = null;
    const aLeft = nextIn(live, "a", log);
    const bLeft = nextIn(live, "b", log);
    if (!aLeft || !bLeft) {
      winner = aLeft ? "a" : bLeft ? "b" : first;
      log.push({ k: "win", side: winner });
    }
    return { bout: { a: freeze(live.a), b: freeze(live.b), round: bout.round + 1, winner }, log };
  }
  function drainFloor(bout, side, seconds) {
    if (bout.winner || !(seconds > 0)) return { bout, log: [] };
    const log = [];
    const live = { a: thaw(bout.a), b: thaw(bout.b) };
    const pet = live[side].pets[live[side].active];
    hurt(live, side, Math.round(pet.stats.legs * FLOOR_DRAIN_A_SECOND * seconds), log);
    let winner = null;
    if (!nextIn(live, side, log)) {
      winner = other2(side);
      log.push({ k: "win", side: winner });
    }
    return { bout: { ...bout, a: freeze(live.a), b: freeze(live.b), winner }, log };
  }
  var floorWatts = (ftp) => Math.round(ftp * FLOOR_SHARE);
  function swapIn(bout, side, index) {
    const s = bout[side];
    const p = s.pets[index];
    if (!p || p.legs <= 0 || index === s.active || bout.winner) return bout;
    return { ...bout, [side]: { ...s, active: index, mods: { ...NO_MODS, gritTax: s.mods.gritTax } } };
  }

  // ../CrankHog/src/core/battles/pets.ts
  var kind = (id, name, type, [legs, punch, guard, snap], unlockMin) => ({
    id,
    name,
    type,
    base: { legs, punch, guard, snap },
    unlockMin
  });
  var PET_KINDS2 = [
    kind("pet.elder", "Elder dragon", "climb", [150, 145, 130, 115], 1e5),
    kind("pet.phoenix", "Phoenix", "sprint", [125, 140, 105, 150], 15e4),
    kind("pet.dragon", "Dragon", "climb", [130, 125, 115, 100], 6e4),
    kind("pet.geese", "Goose gang", "sprint", [110, 125, 95, 125], 48e3),
    kind("pet.ufo", "UFO", "spin", [105, 115, 110, 120], 33333),
    kind("pet.ghost", "Friendly ghost", "diesel", [115, 95, 115, 105], 23e3),
    kind("pet.drone", "Paparazzi drone", "spin", [95, 105, 100, 130], 16e3),
    kind("pet.ducks", "Duck family", "diesel", [120, 95, 110, 100], 14e3),
    kind("pet.drake", "Drake", "climb", [105, 110, 95, 95], 45e3),
    kind("pet.crab", "Crab", "climb", [110, 95, 125, 75], 5500),
    kind("pet.dog", "Sausage dog", "sprint", [90, 115, 85, 115], 2750),
    kind("pet.goose", "The goose", "sprint", [90, 110, 80, 110], 7500),
    kind("pet.pigeon", "Pigeon", "spin", [85, 85, 80, 110], 500),
    kind("pet.hatchling", "Hatchling", "climb", [75, 80, 70, 75], 3e4)
  ];
  var petKind = (id) => PET_KINDS2.find((k) => k.id === id);
  var SKILL = { climb: "threshold-blast", sprint: "breakaway", diesel: "second-wind", spin: "wall-of-legs" };
  var movesForType = (type) => [
    ...MOVES.filter((m2) => m2.type === type && m2.kind !== "skill" && !m2.free).map((m2) => m2.id),
    SKILL[type]
  ];
  function petDef(id, level) {
    const k = petKind(id);
    if (!k) return null;
    return { ...k, level, moves: movesForType(k.type) };
  }

  // ../CrankHog/src/core/battles/match.ts
  var OFF_BIKE_CLEAN = 1;
  var LIVE_TURN_S = 210;
  var MAX_UNDER_S = 120;
  var TURN_CLOCKS = { quick: 60, sameDay: 3600, relaxed: 86400, live: LIVE_TURN_S };
  var DEFAULT_CLOCK = "relaxed";
  var CLOCK_SECONDS = Object.values(TURN_CLOCKS);
  var MAX_ROUNDS = 60;
  function teamProblem(team) {
    if (team.length !== 3) return "Pick three pets.";
    for (const p of team) if (!petDef(p.id, 1)) return "One of these pets is from a newer version of CrankHog.";
    return null;
  }
  function startMatch(setup) {
    const pets2 = (team) => team.slice(0, 3).map((p) => {
      const def = petDef(p.id, clampLevel(p.level));
      if (!def) throw new Error(`Unknown pet ${p.id}`);
      return petForBout(def, setup.ranked ? { level: RANKED_LEVEL } : {});
    });
    return newBout(pets2(setup.a), pets2(setup.b));
  }
  function turnProblem(bout, side, turn, bank) {
    if (bout.winner) return "The bout is over.";
    const s = bout[side];
    if (turn.kind === "rest") return null;
    if (turn.kind === "swap") {
      const p = s.pets[turn.to];
      if (!p) return "No pet there.";
      if (turn.to === s.active) return "Already in.";
      return p.legs > 0 ? null : `${p.name} is bonked.`;
    }
    const move = moveById(turn.moveId);
    if (!move || !activePet(s).moves.includes(turn.moveId)) return `${activePet(s).name} doesn't know that.`;
    if (!canUse(s, turn.moveId)) return "Not enough Grit.";
    if (bank && !move.free && charges(bank, turn.moveId) <= 0) return "No charge banked. Ride it to bank one.";
    return null;
  }
  function playTurns(bout, ta, tb) {
    let b2 = bout;
    const act = (side, t) => {
      if (!t || turnProblem(b2, side, t)) return null;
      if (t.kind === "swap") {
        b2 = swapIn(b2, side, t.to);
        return null;
      }
      return t.kind === "move" ? { moveId: t.moveId, clean: t.clean === void 0 ? OFF_BIKE_CLEAN : clampClean(t.clean), overcooked: t.overcooked === true } : null;
    };
    for (const [side, t] of [["a", ta], ["b", tb]]) {
      const under = t?.kind === "move" ? Math.min(MAX_UNDER_S, Math.max(0, Math.floor(t.under ?? 0))) : 0;
      if (under > 0 && !b2.winner) b2 = drainFloor(b2, side, under).bout;
    }
    if (b2.winner) return { bout: { ...b2, round: b2.round + 1 }, log: [{ k: "win", side: b2.winner }] };
    const aAct = act("a", ta);
    const bAct = act("b", tb);
    const played = playRound(b2, aAct, bAct);
    if (played.bout.winner || played.bout.round <= MAX_ROUNDS) return played;
    return { bout: { ...played.bout, winner: onPoints(played.bout) }, log: played.log };
  }
  function onPoints(bout) {
    const left = (side) => {
      const pets2 = bout[side].pets;
      return pets2.reduce((a, p) => a + Math.max(0, p.legs), 0) / Math.max(1, pets2.reduce((a, p) => a + p.stats.legs, 0));
    };
    return left("a") > left("b") ? "a" : "b";
  }
  function replay(setup, rounds) {
    let bout = startMatch(setup);
    const logs = [];
    for (const [ta, tb] of rounds) {
      if (bout.winner) break;
      const r = playTurns(bout, ta, tb);
      bout = r.bout;
      logs.push(r.log);
    }
    return { bout, logs };
  }
  function readTurn(value) {
    if (typeof value !== "object" || value === null) return null;
    const v = value;
    if (v.kind === "rest") return { kind: "rest" };
    if (v.kind === "move" && typeof v.moveId === "string") {
      const r = value;
      const clean = typeof r.clean === "number" && Number.isFinite(r.clean) ? clampClean(r.clean) : void 0;
      const under = typeof r.under === "number" && Number.isFinite(r.under) ? Math.min(MAX_UNDER_S, Math.max(0, Math.floor(r.under))) : void 0;
      return {
        kind: "move",
        moveId: v.moveId,
        ...clean === void 0 ? {} : { clean },
        ...r.overcooked === true ? { overcooked: true } : {},
        ...under ? { under } : {}
      };
    }
    if (v.kind === "swap" && Number.isInteger(v.to)) return { kind: "swap", to: v.to };
    return null;
  }
  var STATUSES = ["asked", "on", "over", "declined", "disputed", "gone"];
  function readTeam(v) {
    if (!Array.isArray(v)) return null;
    const team = v.flatMap((p) => {
      const x = p;
      return typeof x?.id === "string" && typeof x.level === "number" ? [{ id: x.id, level: x.level }] : [];
    });
    return team.length === v.length ? team : null;
  }
  function readBoutRows(value) {
    if (!Array.isArray(value)) return [];
    return value.flatMap((r) => {
      const aTeam = readTeam(r?.a_team);
      const status = STATUSES.find((s) => s === r?.status);
      if (!r || typeof r.id !== "string" || typeof r.a !== "string" || typeof r.b !== "string" || !aTeam || !status) return [];
      const rounds = Array.isArray(r.rounds) ? r.rounds.map((x) => Array.isArray(x) ? [readTurn(x[0]), readTurn(x[1])] : [null, null]) : [];
      return [{
        id: r.id,
        a: r.a,
        b: r.b,
        aTeam,
        bTeam: readTeam(r.b_team),
        ranked: r.ranked === true,
        turnS: typeof r.turn_s === "number" && CLOCK_SECONDS.includes(r.turn_s) ? r.turn_s : TURN_CLOCKS.relaxed,
        status,
        round: typeof r.round === "number" ? r.round : 1,
        dueAt: typeof r.due_at === "string" ? Date.parse(r.due_at) : 0,
        winner: r.winner === "a" || r.winner === "b" ? r.winner : null,
        ended: r.ended === "won" || r.ended === "timeout" ? r.ended : null,
        rounds,
        mine: readTurn(r.mine),
        theirsIn: r.theirs_in === true
      }];
    });
  }
  function boutView(row, me) {
    const side = row.a === me ? "a" : row.b === me ? "b" : null;
    if (!side) return null;
    if (row.status === "asked") return { side, bout: null, logs: [], next: side === "b" ? "answer" : "wait" };
    if (!row.bTeam || teamProblem(row.aTeam) || teamProblem(row.bTeam)) return { side, bout: null, logs: [], next: row.status === "on" ? "wait" : "done" };
    const { bout, logs } = replay({ a: row.aTeam, b: row.bTeam, ranked: row.ranked }, row.rounds);
    if (row.status !== "on") return { side, bout, logs, next: "done" };
    if (bout.winner) return { side, bout, logs, next: "report" };
    return { side, bout, logs, next: row.mine ? "wait" : "go" };
  }
  var clampClean = (c) => Math.min(MAX_CLEAN, Math.max(MIN_CLEAN, c));
  var isLiveBout = (row) => row.turnS === LIVE_TURN_S;

  // ../CrankHog/src/core/battles/xp.ts
  var XP_CURVE = 6.4;
  function xpForLevel(level) {
    const L = clampLevel(level);
    return Math.round(XP_CURVE * (L - 1) ** 2);
  }
  function levelForXp(xp) {
    if (!Number.isFinite(xp) || xp <= 0) return 1;
    const L = Math.floor(Math.sqrt(xp / XP_CURVE)) + 1;
    if (L < MAX_LEVEL && xp >= xpForLevel(L + 1)) return L + 1;
    if (xp < xpForLevel(L)) return Math.max(1, L - 1);
    return Math.min(MAX_LEVEL, L);
  }

  // ../CrankHog/src/core/battles/catching.ts
  var ENCOUNTER_FROM_KM = 10;
  var ENCOUNTER_HOURS = 24;
  var MAX_OPEN = 3;
  var CHANCE_BASE = 0.25;
  var CHANCE_PER_NEW = 0.15;
  var CHANCE_MAX = 0.9;
  var OWNED_WEIGHT = 0.5;
  var WILD_LEVEL_OVER = 4;
  var WILD_LEGS = 2.5;
  var WILD_POWER = 1;
  var CATCH_BONUS_LEVELS = 5;
  var STARTERS = ["pet.pigeon", "pet.dog", "pet.crab"];
  var STARTER_LEVEL = 5;
  var MAX_FIGHT_ROUNDS = 60;
  var LOOKS = ["plain", "collar", "bandana", "bell", "bow", "cap", "scarf"];
  var EMPTY_PEN = { pets: [], encounters: [], rides: [] };
  var PEN_KEPT_RIDES = 120;
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function streamOf(seed) {
    let a = hash(seed);
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var possibleKinds = (minutes2) => PET_KINDS2.filter((k) => k.unlockMin <= minutes2);
  function encounterChance(possible, owned) {
    if (!possible.length) return 0;
    const fresh = possible.filter((k) => !owned.has(k.id)).length;
    return Math.min(CHANCE_MAX, CHANCE_BASE + CHANCE_PER_NEW * fresh);
  }
  var topLevel = (team) => team.reduce((a, p) => Math.max(a, clampLevel(p.level)), STARTER_LEVEL);
  function encounterFor(ride, minutes2, owned, team) {
    if (!ride.real || !(ride.km >= ENCOUNTER_FROM_KM)) return null;
    const possible = possibleKinds(minutes2);
    const r = streamOf(`catch:${ride.id}`);
    if (r() >= encounterChance(possible, owned)) return null;
    const weights = possible.map((k) => owned.has(k.id) ? OWNED_WEIGHT : 1);
    let pick2 = r() * weights.reduce((a, w) => a + w, 0);
    let kind2 = possible[possible.length - 1];
    for (let i = 0; i < possible.length; i++) {
      pick2 -= weights[i];
      if (pick2 < 0) {
        kind2 = possible[i];
        break;
      }
    }
    const atKm = Math.round((ENCOUNTER_FROM_KM + r() * (ride.km - ENCOUNTER_FROM_KM)) * 10) / 10;
    return {
      rideId: ride.id,
      kind: kind2.id,
      level: Math.min(MAX_LEVEL, topLevel(team) + WILD_LEVEL_OVER),
      atKm,
      endsAt: ride.endedAt + ENCOUNTER_HOURS * 36e5,
      turns: [],
      team: [],
      state: "open"
    };
  }
  var isOpen = (e, now) => (e.state === "open" || e.state === "won") && now < e.endsAt;
  function penAfterRide(pen, ride, minutes2, team, now) {
    if (pen.rides.includes(ride.id)) return { pen, met: null };
    const rides = [...pen.rides, ride.id].slice(-PEN_KEPT_RIDES);
    const waiting = pen.encounters.filter((e) => isOpen(e, now)).length;
    const owned = new Set(pen.pets.map((p) => p.kind));
    const met = waiting < MAX_OPEN ? encounterFor(ride, minutes2, owned, team) : null;
    const rested = ride.real ? restAfterRide(pen, ride.endedAt, ride.movingMin ?? 0) : pen;
    return { pen: { ...rested, rides, encounters: met ? [...pen.encounters, met] : pen.encounters }, met };
  }
  var TIRED_RIDE_MIN = 20;
  function tireTeam(pen, uids, now) {
    if (!uids.length) return pen;
    return { ...pen, tired: { ...pen.tired ?? {}, ...Object.fromEntries(uids.map((u) => [u, now])) } };
  }
  function restAfterRide(pen, endedAt, movingMin) {
    if (!pen.tired || movingMin < TIRED_RIDE_MIN) return pen;
    const left = Object.entries(pen.tired).filter(([, at2]) => at2 >= endedAt);
    if (left.length) return { ...pen, tired: Object.fromEntries(left) };
    const { tired: _gone, ...rest } = pen;
    return rest;
  }
  var isTired = (pen, uid) => uid in (pen.tired ?? {});
  var KEPT_BOUTS = 200;
  function tireForLostBouts(pen, rows, me, team, now) {
    const over = rows.filter((r) => r.status === "over");
    const seen = new Set(pen.bouts ?? []);
    const fresh = over.filter((r) => !seen.has(r.id));
    if (!fresh.length) return pen;
    const bouts = [...pen.bouts ?? [], ...fresh.map((r) => r.id)].slice(-KEPT_BOUTS);
    if (!pen.bouts) return { ...pen, bouts };
    const uids = /* @__PURE__ */ new Set();
    for (const r of fresh) {
      const side = r.a === me ? "a" : "b";
      if (r.ended !== "won" || !r.winner || r.winner === side) continue;
      const kinds = (side === "a" ? r.aTeam : r.bTeam ?? []).map((p) => p.id);
      for (const kind2 of kinds) {
        const pet = team.find((m2) => m2.id === kind2 && !uids.has(m2.uid)) ?? pen.pets.find((p) => p.kind === kind2 && !uids.has(p.uid));
        const uid = pet && ("uid" in pet ? pet.uid : void 0);
        if (uid) uids.add(uid);
      }
    }
    return tireTeam({ ...pen, bouts }, [...uids], now);
  }
  function wildPet(e, team) {
    const def = petDef(e.kind, e.level);
    if (!def || !team.length) return null;
    const p = petForBout(def);
    const mean = (s) => (s.punch + s.guard + s.snap) / 3;
    const shape = mean(def.base);
    const target = team.reduce((a, t) => a + mean(t.stats), 0) / team.length;
    const scale = (n2) => Math.max(1, Math.round(n2 / shape * target * WILD_POWER));
    const legs = Math.round(team.reduce((a, t) => a + t.stats.legs, 0) / team.length * WILD_LEGS);
    return { ...p, legs, stats: { legs, punch: scale(def.base.punch), guard: scale(def.base.guard), snap: scale(def.base.snap) } };
  }
  function startWildFight(e, team) {
    if (team.length !== 3) return null;
    const mine = [];
    for (const t of team) {
      const def = petDef(t.id, clampLevel(t.level));
      if (!def) return null;
      mine.push(petForBout(def));
    }
    const wild = wildPet(e, mine);
    return wild ? newBout(mine, [wild]) : null;
  }
  function wildTurn(bout) {
    const me = bout.b;
    const foe = activePet(bout.a);
    let best = null;
    for (const id of activePet(me).moves) {
      const move = moveById(id);
      if (!move || !canUse(me, id) || move.power <= 0) continue;
      const score = move.power * (move.effects.includes("twoHits") ? 2 : 1) * effectiveness(move.type, foe.type) * (move.effects.includes("ignoresGuard") ? 1.2 : 1);
      if (!best || score > best.score) best = { id, score };
    }
    if (best && !moveById(best.id)?.free) return { kind: "move", moveId: best.id };
    const real = activePet(me).moves.map((id) => moveById(id)).filter((m2) => !!m2 && m2.power > 0 && !m2.free);
    const cheapest = Math.min(...real.map((m2) => costOf(me, m2)));
    if (Number.isFinite(cheapest) && me.grit < cheapest && bout.round % 3 !== 0) return { kind: "rest" };
    return best ? { kind: "move", moveId: best.id } : { kind: "rest" };
  }
  function replayWild(e) {
    let bout = startWildFight(e, e.team);
    if (!bout) return null;
    const logs = [];
    for (const t of e.turns) {
      if (bout.winner) break;
      const r = playTurns(bout, t, wildTurn(bout));
      bout = r.bout;
      logs.push(r.log);
    }
    return { bout, logs };
  }
  function wildTurnProblem(e, bout, turn, bank, now) {
    if (!isOpen(e, now)) return "It has wandered off.";
    if (e.state === "won") return "Already beaten: keep it with a Hog ball.";
    if (bout.round > MAX_FIGHT_ROUNDS) return "Your team is worn out. Try again.";
    return turnProblem(bout, "a", turn, bank);
  }
  function fightWith(e, team) {
    return { ...e, team: team.slice(0, 3), turns: [] };
  }
  function takeWildTurn(e, turn, bank, now) {
    const replay2 = replayWild(e);
    if (!replay2) return { encounter: e, log: [], problem: "This pet is from a newer version of CrankHog.", lost: false };
    const problem = wildTurnProblem(e, replay2.bout, turn, bank, now);
    if (problem) return { encounter: e, log: [], problem, lost: false };
    const r = playTurns(replay2.bout, turn, wildTurn(replay2.bout));
    const turns = [...e.turns, turn];
    if (r.bout.winner === "a") return { encounter: { ...e, turns, state: "won" }, log: r.log, problem: null, lost: false };
    const lost = r.bout.winner === "b" || r.bout.round > MAX_FIGHT_ROUNDS;
    return { encounter: lost ? { ...e, turns: [] } : { ...e, turns }, log: r.log, problem: null, lost };
  }
  function catchBonus(bout) {
    const left = bout.a.pets.reduce((a, p) => a + p.legs, 0);
    const full = bout.a.pets.reduce((a, p) => a + p.stats.legs, 0);
    return full > 0 ? Math.round(CATCH_BONUS_LEVELS * left / full) : 0;
  }
  function nextLook(pets2, kind2) {
    const used = new Set(pets2.filter((p) => p.kind === kind2).map((p) => p.look));
    return LOOKS.find((l) => !used.has(l)) ?? LOOKS[pets2.filter((p) => p.kind === kind2).length % LOOKS.length];
  }
  function defaultName(pets2, kind2) {
    const name = petKind(kind2)?.name ?? "Pet";
    const n2 = pets2.filter((p) => p.kind === kind2).length;
    return n2 ? `${name} ${n2 + 1}` : name;
  }
  function keepCaught(pen, rideId, now, name) {
    const e = pen.encounters.find((x) => x.rideId === rideId);
    if (!e) return { pen, caught: null, problem: "Nothing to catch." };
    if (e.state === "caught") return { pen, caught: null, problem: "Already in your pen." };
    if (!isOpen(e, now)) return { pen, caught: null, problem: "It has wandered off." };
    if (e.state !== "won") return { pen, caught: null, problem: "Beat it first." };
    const replay2 = replayWild(e);
    if (!replay2 || replay2.bout.winner !== "a") return { pen, caught: null, problem: "Beat it first." };
    const level = 1 + catchBonus(replay2.bout);
    const given = name?.trim();
    const caught = {
      uid: rideId,
      kind: e.kind,
      name: given || defaultName(pen.pets, e.kind),
      look: nextLook(pen.pets, e.kind),
      xp: xpForLevel(level),
      caughtAt: now
    };
    return {
      pen: { ...pen, pets: [...pen.pets, caught], encounters: pen.encounters.map((x) => x === e ? { ...x, state: "caught" } : x) },
      caught,
      problem: null
    };
  }
  function letGo(pen, rideId) {
    return { ...pen, encounters: pen.encounters.map((x) => x.rideId === rideId && x.state !== "caught" ? { ...x, state: "gone" } : x) };
  }
  function pickStarter(pen, kind2, now, name) {
    if (!STARTERS.includes(kind2)) return { pen, problem: "Pick one of the three." };
    if (pen.pets.some((p) => p.uid === "starter")) return { pen, problem: "You have your starter." };
    const caught = { uid: "starter", kind: kind2, name: name?.trim() || defaultName(pen.pets, kind2), look: nextLook(pen.pets, kind2), xp: xpForLevel(STARTER_LEVEL), caughtAt: now };
    return { pen: { ...pen, pets: [...pen.pets, caught] }, problem: null };
  }
  function renamePet(pen, uid, name) {
    const n2 = name.trim().slice(0, 24);
    if (!n2) return pen;
    return { ...pen, pets: pen.pets.map((p) => p.uid === uid ? { ...p, name: n2 } : p) };
  }
  var pickOf = (p) => ({ id: p.kind, level: levelForXp(p.xp), uid: p.uid });
  var isLook = (v) => typeof v === "string" && LOOKS.includes(v);
  var num = (v) => typeof v === "number" && Number.isFinite(v);
  function readCaught(v) {
    if (typeof v !== "object" || v === null) return null;
    const c = v;
    if (typeof c.uid !== "string" || typeof c.kind !== "string" || typeof c.name !== "string" || !num(c.xp) || !num(c.caughtAt)) return null;
    return { uid: c.uid, kind: c.kind, name: c.name, look: isLook(c.look) ? c.look : "plain", xp: Math.max(0, c.xp), caughtAt: c.caughtAt };
  }
  function readPick(v) {
    if (typeof v !== "object" || v === null) return null;
    const p = v;
    return typeof p.id === "string" && num(p.level) ? { id: p.id, level: clampLevel(p.level) } : null;
  }
  function readEncounter(v) {
    if (typeof v !== "object" || v === null) return null;
    const e = v;
    const states = ["open", "won", "caught", "gone"];
    if (typeof e.rideId !== "string" || typeof e.kind !== "string" || !num(e.level) || !num(e.atKm) || !num(e.endsAt) || !states.includes(e.state)) return null;
    const turns = Array.isArray(e.turns) ? e.turns.map(readTurn) : [];
    const team = Array.isArray(e.team) ? e.team.map(readPick) : [];
    if (turns.some((t) => !t) || team.some((t) => !t)) return { rideId: e.rideId, kind: e.kind, level: clampLevel(e.level), atKm: e.atKm, endsAt: e.endsAt, turns: [], team: [], state: e.state === "won" ? "open" : e.state };
    return { rideId: e.rideId, kind: e.kind, level: clampLevel(e.level), atKm: e.atKm, endsAt: e.endsAt, turns, team, state: e.state };
  }
  function readPen(value) {
    if (typeof value !== "object" || value === null) return EMPTY_PEN;
    const v = value;
    const pets2 = Array.isArray(v.pets) ? v.pets.map(readCaught).filter((p) => !!p) : [];
    const encounters = Array.isArray(v.encounters) ? v.encounters.map(readEncounter).filter((e) => !!e) : [];
    const rides = Array.isArray(v.rides) ? v.rides.filter((r) => typeof r === "string").slice(-PEN_KEPT_RIDES) : [];
    const tired = typeof v.tired === "object" && v.tired !== null ? Object.entries(v.tired).filter(([, at2]) => num(at2)) : [];
    const bouts = Array.isArray(v.bouts) ? v.bouts.filter((b2) => typeof b2 === "string").slice(-KEPT_BOUTS) : null;
    return { pets: pets2, encounters, rides, ...tired.length ? { tired: Object.fromEntries(tired) } : {}, ...bouts ? { bouts } : {} };
  }
  function mergePens(a, b2) {
    const pets2 = /* @__PURE__ */ new Map();
    for (const p of [...a.pets, ...b2.pets]) {
      const had = pets2.get(p.uid);
      pets2.set(p.uid, !had || p.xp > had.xp ? p : had);
    }
    const rank = { caught: 4, gone: 3, won: 2, open: 1 };
    const encounters = /* @__PURE__ */ new Map();
    for (const e of [...a.encounters, ...b2.encounters]) {
      const had = encounters.get(e.rideId);
      if (!had || rank[e.state] > rank[had.state] || rank[e.state] === rank[had.state] && e.turns.length > had.turns.length) encounters.set(e.rideId, e);
    }
    const rides = [.../* @__PURE__ */ new Set([...a.rides, ...b2.rides])].slice(-PEN_KEPT_RIDES);
    const tired = { ...a.tired ?? {} };
    for (const [u, at2] of Object.entries(b2.tired ?? {})) tired[u] = Math.max(at2, tired[u] ?? 0);
    const out = { pets: [...pets2.values()], encounters: [...encounters.values()], rides };
    const bouts = a.bouts || b2.bouts ? [.../* @__PURE__ */ new Set([...a.bouts ?? [], ...b2.bouts ?? []])].slice(-KEPT_BOUTS) : null;
    return { ...out, ...Object.keys(tired).length ? { tired } : {}, ...bouts ? { bouts } : {} };
  }
  var chargesFor = (bank, moveId) => moveById(moveId)?.free ? Infinity : charges(bank, moveId);

  // ../CrankHog/src/core/battles/gyms.ts
  var GYMS = [
    { id: "gym.yard", leader: "Nell", place: "The farm yard", type: "spin", level: 5, team: ["pet.pigeon", "pet.pigeon", "pet.dog"], says: "Everyone starts here. Most leave in a hurry.", arena: "canyon" },
    { id: "gym.quay", leader: "Rook", place: "The harbour wall", type: "climb", level: 10, team: ["pet.crab", "pet.crab", "pet.pigeon"], says: "My crabs don\u2019t move. You\u2019ll have to move them.", arena: "reef" },
    { id: "gym.green", leader: "Mags", place: "The village green", type: "sprint", level: 16, team: ["pet.goose", "pet.dog", "pet.goose"], says: "The geese are not mine. They just follow me.", arena: "velodrome" },
    { id: "gym.mill", leader: "Otto", place: "The old mill", type: "diesel", level: 22, team: ["pet.ducks", "pet.ghost", "pet.ducks"], says: "Slow and steady. Then slower. Then you lose.", arena: "scrap" },
    { id: "gym.mast", leader: "Iris", place: "The radio mast", type: "spin", level: 30, team: ["pet.drone", "pet.ufo", "pet.drone"], says: "I\u2019ve been filming you since you turned in.", arena: "neon" },
    { id: "gym.quarry", leader: "Brannock", place: "The quarry", type: "climb", level: 40, team: ["pet.hatchling", "pet.drake", "pet.crab"], says: "Everything here is uphill. Including me.", arena: "volcano" },
    { id: "gym.flats", leader: "Wren", place: "The salt flats", type: "sprint", level: 52, team: ["pet.geese", "pet.dog", "pet.goose"], says: "Blink and it\u2019s over. I never blink.", arena: "ice" },
    { id: "gym.peak", leader: "The Warden", place: "The summit hut", type: "climb", level: 65, team: ["pet.drake", "pet.ghost", "pet.dragon"], says: "Nobody rides up here by accident.", arena: "summit" }
  ];
  var gymById = (id) => GYMS.find((g) => g.id === id);
  function leaderPets(gym) {
    const pets2 = [];
    for (const id of gym.team) {
      const def = petDef(id, gym.level);
      if (!def) return null;
      pets2.push(petForBout(def));
    }
    return pets2;
  }
  var NO_GYMS = { badges: {}, run: null };
  function gymOpen(gyms, id) {
    const i = GYMS.findIndex((g) => g.id === id);
    return i === 0 || i > 0 && GYMS[i - 1].id in gyms.badges;
  }
  function startGym(run) {
    const gym = gymById(run.gymId);
    if (!gym || run.team.length !== 3) return null;
    const mine = [];
    for (const t of run.team) {
      const def = petDef(t.id, clampLevel(t.level));
      if (!def) return null;
      mine.push(petForBout(def));
    }
    const theirs = leaderPets(gym);
    return theirs ? newBout(mine, theirs) : null;
  }
  function replayGym(run) {
    let bout = startGym(run);
    if (!bout) return null;
    const logs = [];
    for (const t of run.turns) {
      if (bout.winner) break;
      const r = playTurns(bout, t, wildTurn(bout));
      bout = r.bout;
      logs.push(r.log);
    }
    return { bout, logs };
  }
  var GYM_MAX_ROUNDS = 60;
  function enterGym(gyms, gymId, team) {
    if (!gymById(gymId)) return { gyms, problem: "No such gym." };
    if (!gymOpen(gyms, gymId)) return { gyms, problem: "Beat the gym before it first." };
    if (team.length !== 3) return { gyms, problem: "Pick your three first." };
    return { gyms: { ...gyms, run: { gymId, team: team.slice(0, 3), turns: [] } }, problem: null };
  }
  function takeGymTurn(gyms, turn, bank, now) {
    const run = gyms.run;
    const replay2 = run ? replayGym(run) : null;
    if (!run || !replay2) return { gyms, log: [], problem: "No fight on.", result: null };
    const problem = turnProblem(replay2.bout, "a", turn, bank);
    if (problem) return { gyms, log: [], problem, result: null };
    const r = playTurns(replay2.bout, turn, wildTurn(replay2.bout));
    if (r.bout.winner === "a") {
      return { gyms: { badges: { ...gyms.badges, [run.gymId]: gyms.badges[run.gymId] ?? now }, run: null }, log: r.log, problem: null, result: "won" };
    }
    if (r.bout.winner === "b" || r.bout.round > GYM_MAX_ROUNDS) return { gyms: { ...gyms, run: null }, log: r.log, problem: null, result: "lost" };
    return { gyms: { ...gyms, run: { ...run, turns: [...run.turns, turn] } }, log: r.log, problem: null, result: null };
  }
  function readGyms(value) {
    if (typeof value !== "object" || value === null) return NO_GYMS;
    const v = value;
    const badges = {};
    if (typeof v.badges === "object" && v.badges !== null) {
      for (const [id, at2] of Object.entries(v.badges)) if (gymById(id) && typeof at2 === "number" && Number.isFinite(at2)) badges[id] = at2;
    }
    let run = null;
    const r = v.run;
    if (r && typeof r.gymId === "string" && gymById(r.gymId) && Array.isArray(r.team) && Array.isArray(r.turns)) {
      const team = r.team.flatMap((p) => {
        const q = p;
        return typeof q?.id === "string" && typeof q.level === "number" ? [{ id: q.id, level: clampLevel(q.level) }] : [];
      });
      const turns = r.turns.map(readTurn);
      if (team.length === 3 && turns.every((t) => t)) run = { gymId: r.gymId, team, turns };
    }
    return { badges, run };
  }

  // ../CrankHog/src/core/battles/board.ts
  var BOARDS = [
    { by: "rating", label: "Rating" },
    { by: "wins", label: "Wins" },
    { by: "badges", label: "Badges" },
    { by: "caught", label: "Caught" }
  ];
  var int = (v) => typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0;
  function readBoardRows(value) {
    if (!Array.isArray(value)) return [];
    return value.flatMap((r) => {
      const x = r;
      if (!x || typeof x.user_id !== "string") return [];
      return [{
        userId: x.user_id,
        rating: int(x.rating) || 1200,
        ranked: int(x.ranked),
        wins: int(x.wins),
        losses: int(x.losses),
        topPet: typeof x.top_pet === "string" ? x.top_pet : null,
        badges: Math.min(GYMS.length, int(x.badges)),
        caught: int(x.caught),
        kinds: int(x.kinds)
      }];
    });
  }
  function sortBoard(rows, by) {
    const key = (r) => by === "rating" ? r.ranked ? r.rating : -Infinity : by === "wins" ? r.wins : by === "badges" ? r.badges : r.caught;
    return [...rows].sort((a, b2) => key(b2) - key(a) || a.losses - b2.losses || b2.wins + b2.losses - (a.wins + a.losses) || a.userId.localeCompare(b2.userId));
  }
  function cardOf(pen, badges) {
    const caught = pen.pets.filter((p) => p.uid !== "starter");
    return { badges: Math.min(GYMS.length, badges), caught: caught.length, kinds: new Set(caught.map((p) => p.kind)).size };
  }

  // ../CrankHog/src/core/battles/live.ts
  var LIVE_EASY_S = 30;
  var LIVE_PICK_S = 15;
  var FLOOR_HR_SHARE = 0.95;
  function livePhase(s, first, move, pickedAt) {
    const easy = first ? 0 : LIVE_EASY_S;
    if (s < easy) return { k: "easy", left: Math.ceil(easy - s) };
    if (pickedAt === null || !move) {
      const left = easy + LIVE_PICK_S - s;
      return left > 0 ? { k: "pick", left: Math.ceil(left) } : { k: "done" };
    }
    const start = Math.max(easy, pickedAt);
    const len = askSeconds(move);
    const t = s - start;
    return t < len ? { k: "ride", t: Math.max(0, Math.floor(t)), left: Math.ceil(len - Math.max(0, t)) } : { k: "done" };
  }
  function rideMove(move, samples, ftp, opts = {}) {
    const j = judgeAsk(move, samples, ftp, { erg: opts.erg });
    return { clean: j.clean, overcooked: j.overcooked, under: secondsUnder(move, samples, ftp, opts.maxHr ?? null), judged: j.judged };
  }
  function secondsUnder(move, samples, ftp, maxHr) {
    const floorPct = FLOOR_SHARE * 100;
    const floor2 = ftp * FLOOR_SHARE;
    let t = 0;
    let under = 0;
    for (const p of move.ask) {
      const counts = p.lo >= floorPct;
      for (let i = 0; i < p.s; i++, t++) {
        const s = samples[t];
        if (!counts || !s || s.watts === null || !Number.isFinite(s.watts)) continue;
        if (maxHr && s.hr && s.hr >= maxHr * FLOOR_HR_SHARE) continue;
        if (s.watts < floor2) under++;
      }
      t += p.restS ?? 0;
    }
    return under;
  }
  function bandAt(move, t, ftp) {
    let at2 = 0;
    for (const p of move.ask) {
      if (t < at2 + p.s)
        return { lo: Math.round(p.lo * ftp / 100), hi: p.hi === null ? null : Math.round(p.hi * ftp / 100), rest: false, rpmMin: p.rpmMin, rpmMax: p.rpmMax };
      at2 += p.s;
      if (t < at2 + (p.restS ?? 0)) return { lo: 0, hi: null, rest: true };
      at2 += p.restS ?? 0;
    }
    return null;
  }
  var LIVE_EASY_SHARE = 0.55;
  var LIVE_SPRINT_SHARE = 1.5;
  var LIVE_SPRINT_LEVEL = 40;
  function liveDesired(phase, move, ftp) {
    const easy = { mode: "erg", watts: Math.round(ftp * LIVE_EASY_SHARE) };
    if (phase.k !== "ride" || !move) return easy;
    const band = bandAt(move, phase.t, ftp);
    if (!band || band.rest) return easy;
    if (band.lo > ftp * LIVE_SPRINT_SHARE) return { mode: "resistance", pct: LIVE_SPRINT_LEVEL };
    return { mode: "erg", watts: band.hi === null ? band.lo : Math.round((band.lo + band.hi) / 2) };
  }

  // ../CrankHog/src/core/battles/rating.ts
  var START_RATING = 1200;
  var K2 = 32;
  var expected = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
  function ratingSwing(winner, loser, weight = 1) {
    return Math.max(1, Math.round(K2 * weight * (1 - expected(winner, loser))));
  }

  // ../CrankHog/src/core/battles/trainers.ts
  var TRAINERS = [
    {
      id: "tr.kit",
      name: "Kit",
      team: ["pet.pigeon", "pet.dog", "pet.pigeon"],
      over: -3,
      arena: "pen",
      says: "I only do short ones. Sprint, sprint, home.",
      won: "Told you. Short.",
      lost: "Fine. Longer next time."
    },
    {
      id: "tr.moss",
      name: "Moss",
      team: ["pet.crab", "pet.ducks", "pet.crab"],
      over: -1,
      arena: "reef",
      says: "Crabs don\u2019t go round. They go through.",
      won: "Through.",
      lost: "Round, then. Noted."
    },
    {
      id: "tr.vee",
      name: "Vee",
      team: ["pet.drone", "pet.pigeon", "pet.ufo"],
      over: 0,
      arena: "neon",
      says: "Smile. The drone\u2019s filming.",
      won: "Got that from three angles.",
      lost: "Deleting that one."
    },
    {
      id: "tr.gus",
      name: "Gus",
      team: ["pet.ducks", "pet.ghost", "pet.ducks"],
      over: 1,
      arena: "forest",
      says: "Steady does it. Always has.",
      won: "Steady.",
      lost: "Too steady. Happens."
    },
    {
      id: "tr.ash",
      name: "Ash",
      team: ["pet.goose", "pet.geese", "pet.dog"],
      over: 3,
      arena: "velodrome",
      says: "The geese have had a long day. Good luck.",
      won: "HONK.",
      lost: "They\u2019ll be talking about this all week."
    }
  ];
  var trainerById = (id) => TRAINERS.find((t) => t.id === id);
  function practiceLevel(trainer, team) {
    const avg = team.reduce((a, t) => a + t.level, 0) / Math.max(1, team.length);
    return clampLevel(Math.round(avg) + trainer.over);
  }
  function startPractice(p) {
    const tr = trainerById(p.trainerId);
    if (!tr || p.team.length !== 3) return null;
    const pets2 = (picks) => {
      const out = [];
      for (const t of picks) {
        const def = petDef(t.id, clampLevel(t.level));
        if (!def) return null;
        out.push(petForBout(def));
      }
      return out;
    };
    const lvl = practiceLevel(tr, p.team);
    const mine = pets2(p.team);
    const theirs = pets2(tr.team.map((id) => ({ id, level: lvl })));
    return mine && theirs ? newBout(mine, theirs) : null;
  }
  function replayPractice(p) {
    let bout = startPractice(p);
    if (!bout) return null;
    const logs = [];
    for (const t of p.turns) {
      if (bout.winner) break;
      const r = playTurns(bout, t, wildTurn(bout));
      bout = r.bout;
      logs.push(r.log);
    }
    return { bout, logs };
  }
  function takePracticeTurn(p, turn) {
    const r = replayPractice(p);
    if (!r) return { practice: p, problem: "No fight on." };
    const problem = turnProblem(r.bout, "a", turn);
    return problem ? { practice: p, problem } : { practice: { ...p, turns: [...p.turns, turn] }, problem: null };
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/arenas.js
  var ARENA_THEMES = /* @__PURE__ */ (() => {
    const AW3 = 320;
    const ring2 = (x, y) => Math.hypot((x - 160) / 138, (y - 140) / 40);
    const lap = (D, far) => {
      const an = D.reduce ? 3.6 : D.T * 1.4;
      if (Math.sin(an) < 0 !== far) return;
      const x = 160 + Math.cos(an) * 158, y = 140 + Math.sin(an) * 46.5, k = 0.55 + (y - 93) / 93 * 0.75, d = Math.sin(an) < 0 ? 1 : -1, c = D.reduce ? 0 : D.T * 9, q = (dx, dy) => [x + dx * k * d, y + dy * k];
      D.a(0.4);
      D.ell(x, y + 0.4 * k, 9 * k, 1.2 * k, "#2a1808");
      D.a(1);
      for (const w of [-5, 5]) {
        const [wx, wy] = q(w, -3.4);
        D.dot(wx, wy, 3.4 * k, "#11141c");
        D.dot(wx, wy, 2.7 * k, "#39435c");
      }
      D.line([q(-5, -3.4), q(-2, -9), q(4, -9), q(0, -3.4), q(-2, -9)], "#eff4fa", 0.8 * k);
      D.line([q(5, -3.4), q(4, -9), q(6.4, -9.4)], "#eff4fa", 0.8 * k);
      for (const o of [3.14, 0]) D.line([q(-2.4, -10.6), q(1.8 + Math.cos(c + o) * 0.8, -7.4 + Math.sin(c + o)), q(Math.cos(c + o) * 1.9, -3.4 + Math.sin(c + o) * 1.9)], o ? "#0b1022" : "#1c2338", 1.5 * k);
      D.line([q(-2.4, -11), q(3, -13.6)], "#e0383b", 3 * k);
      D.line([q(3, -13.2), q(6, -10)], "#d9a07a", 1.1 * k);
      const [hx, hy] = q(5, -15.2);
      D.ell(hx, hy, 2.1 * k, 1.7 * k, "#f2c23a");
    };
    const SKINS = ["#c58c6a", "#8a5a3c", "#e8b38a", "#5b3a26", "#d9a07a"];
    const FANS = [["#1e59cd", "#e0383b", "#eff4fa", "#77c3ff", "#f2c23a"], ["#3b4870", "#46557c", "#533f68", "#40544f", "#5e4567", "#37517a"]];
    const THEMES = [
      {
        id: "pen",
        name: "The Pen",
        blurb: "The home stadium. Floodlights, a full house, pyro on the wall.",
        crowd: true,
        beams: true,
        ribbon: true,
        board: true,
        pyro: true,
        bg(H4) {
          H4.sky(["#060916", "#0b1228", "#16224a", "#22325f"], 0, 60);
          H4.stars(90, 24);
          H4.tiers([[24, 12, "#141c36"], [36, 12, "#18223f"], [48, 12, "#1c2849"], [60, 14, "#213056"]], FANS, SKINS, (x, y) => y < 32 && x > 107 && x < 211 || x > 113 && x < 120.5 || x > 196 && x < 204.5 || x < 0);
          H4.board();
          for (const x of [13, 307]) {
            H4.poly([[x - 1.6, 12], [x + 1.6, 12], [x + 2.6, 86], [x - 2.6, 86]], "#2b3654");
            for (let i = 0; i < 9; i++) H4.line([[x - 2, 16 + i * 8], [x + 2, 22 + i * 8]], "#141b30", 0.6);
            H4.box(x - 9, 1.5, 18, 12, 1.2, "#1c2338");
            for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) H4.ell(x - 6.3 + i * 4.2, 3.9 + j * 3.6, 1.6, 1.3, "#fffbe8");
          }
          H4.r(0, 73.4, AW3, 12.6, "#05070f");
          H4.r(0, 73.4, AW3, 0.7, "#4a5a80");
          H4.r(0, 85.3, AW3, 0.7, "#4a5a80");
          H4.ground(86, ["#1a2030", "#2c3448", "#343d54"]);
          H4.fan(44, "rgba(255,255,255,.022)");
          for (const [k, c] of [[1.11, "#1e59cd"], [1.082, "#e0383b"], [1.054, "#eff4fa"], [1.027, "#77c3ff"]]) H4.ring(k, c);
          H4.inRing(1, () => {
            H4.ground(98, ["#14382b", "#1d5038", "#26663f"]);
            H4.fan(22, "rgba(170,240,180,.075)");
            H4.glow(160, 132, 130, "rgba(190,255,200,.32)", 0.8, 0.34);
            H4.scatter(150, 100, (x, y, k) => {
              H4.line([[x, y], [x + 0.9 * k, y - 2 * k]], "rgba(150,226,150,.2)", 0.4 * k);
              H4.line([[x + 1 * k, y], [x + 1.2 * k, y - 2.4 * k]], "rgba(10,40,28,.3)", 0.4 * k);
            });
          });
          H4.ringLine(0.94, "rgba(239,244,250,.35)", 0.5);
          H4.wheel("#143526", "#d9ecff", "THE PEN");
          for (const x of [40, 110, 210, 280]) {
            H4.ell(x, 91.6, 5, 1, "rgba(0,0,0,.4)");
            H4.box(x - 3.5, 86.6, 7, 5, 0.8, "#4a5574");
            H4.r(x - 3.5, 88.4, 7, 0.9, "#e0383b");
            H4.box(x - 2.2, 85, 4.4, 2, 0.6, "#11141c");
          }
          H4.vignette(0.5);
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.07);
          for (let i = 0; i < 6; i++) {
            const x = (D.T * (6 + i * 2) + i * 70) % 400 - 40;
            D.ell(x, 150 + i % 3 * 10, 50, 5, "#c9d6e6");
          }
          D.a(1);
        }
      },
      {
        id: "volcano",
        name: "The Caldera",
        blurb: "Rock pads on a lake of lava. It erupts when the hits get big.",
        pad: ["#6a524a", "#4a3730", "#33251f", "#140c0a"],
        lit: "rgba(255,180,90,.1)",
        shade: "rgba(120,24,0,.34)",
        bg(H4) {
          H4.sky(["#160505", "#2e0b09", "#5c1a0d", "#a03e16", "#d8691f"], 0, 80);
          H4.stars(26, 20, ["#ffb08a", "#a8502a"]);
          H4.glow(160, 14, 80, "rgba(255,140,50,.75)", 0.8);
          H4.poly([[143, 15], [150, 17], [160, 16], [170, 18], [177, 15], [204, 44], [250, 86], [70, 86], [116, 46]], "#2b1512");
          H4.poly([[160, 16], [170, 18], [177, 15], [204, 44], [250, 86], [178, 86]], "#1c0d0b");
          H4.path("M144,15.5C152,11 168,11 176,15.5C170,19 150,19 144,15.5Z", "#ff8a2e");
          H4.path("M149,15.2C155,12.8 165,12.8 171,15.2C166,17 154,17 149,15.2Z", "#fff0a0");
          for (const [c, w] of [["#c23a10", 2.6], ["#ff7a2a", 1.5], ["#ffd070", 0.6]]) {
            H4.line([[153, 17], [150, 26], [153, 34], [146, 46], [149, 56], [138, 72]], c, w);
            H4.line([[166, 17.5], [170, 28], [167, 38], [177, 52], [175, 60], [188, 76]], c, w * 0.85);
          }
          H4.ridge(68, 6, 22, "#1f0f0d", { sharp: true, lit: "#8a3416" });
          H4.ridge(78, 4, 16, "#140908", { sharp: true, lit: "#6a2510" });
          H4.ground(84, ["#ffcf62", "#ff8f2e", "#e8561a", "#b8340e"]);
          H4.scatter(46, 86, (x, y, k) => {
            const w = (9 + H4.rnd() * 13) * k;
            H4.path(`M${x - w},${y}C${x - w * 0.7},${y - w * 0.22} ${x - w * 0.1},${y - w * 0.12} ${x + w * 0.3},${y - w * 0.24}C${x + w * 0.9},${y - w * 0.2} ${x + w * 1.1},${y + w * 0.08} ${x + w * 0.5},${y + w * 0.16}C${x},${y + w * 0.3} ${x - w * 0.7},${y + w * 0.2} ${x - w},${y}Z`, H4.rnd() < 0.5 ? "#7a240c" : "#5a1a0c");
          }, (d) => d > 1.02);
          H4.a(0.7);
          H4.ring(1.05, "#fff0a0");
          H4.a(1);
          H4.ring(1.025, "#ff7a2a");
          H4.a(1);
          H4.inRing(1, () => {
            H4.ground(98, ["#2a1814", "#38231d", "#452c24"]);
            H4.scatter(26, 98, (x, y, k) => {
              const w = 11 * k, pts = [[x, y]];
              for (let i = 0; i < 4; i++) pts.push([pts[i][0] + (H4.rnd() - 0.35) * w, pts[i][1] + (H4.rnd() - 0.5) * w * 0.5]);
              H4.line(pts, "#1a0d0a", 1 * k);
              H4.a(0.5);
              H4.line(pts, "#ff6a20", 0.35 * k);
              H4.a(1);
            });
            H4.glow(160, 140, 130, "rgba(255,140,60,.16)", 1, 0.34);
          });
          H4.wheel("#1c100d", "#ffb347", "THE CALDERA");
          H4.vignette(0.45);
        },
        back(D) {
          D.lighter();
          const p = 0.5 + 0.5 * Math.sin(D.T * 1.3);
          D.glow(160, 150, 160, "rgba(255,122,42,.2)", 0.4 + 0.3 * p);
          D.glow(160, 14, 30, "rgba(255,179,71,.8)", 0.5 + 0.4 * p);
          if (!D.reduce) for (let i = 0; i < 9; i++) {
            const k = (D.T * 0.6 + i * 0.37) % 1, x = (i * 53 + 17) % 300 + 10, y = i % 2 ? 172 : 91 + i % 3 * 3;
            if (ring2(x, y) < 1.1) continue;
            D.a(1 - k);
            D.ell(x, y, 1 + k * 3, 0.5 + k * 1.3, "#fff0a0");
          }
          D.a(1);
          D.normal();
          for (let i = 0; i < 9; i++) {
            const k = (D.T * 0.06 + i / 9) % 1;
            D.a(0.3 * (1 - k) * Math.min(1, k * 6));
            D.ell(160 + Math.sin(i + D.T * 0.3) * 8 + k * 46, 12 - k * 26, 7 + k * 18, 5 + k * 9, i % 2 ? "#3a2826" : "#4a302a");
          }
          D.a(1);
          if (D.hype > 0.6 && !D.reduce) for (let i = 0; i < 4; i++) D.P(158 + Math.random() * 4, 14, { vx: (Math.random() - 0.5) * 90, vy: -80 - Math.random() * 60, g: 160, c: ["#fff0a0", "#ffb347", "#ff7a2a"][i % 3], life: 1.2, s: 2, glow: true, drag: 0.995 });
        },
        front(D) {
          if (D.reduce) return;
          D.lighter();
          for (let i = 0; i < 18; i++) {
            const k = (D.T * 0.22 + i * 0.071) % 1, x = i * 97 % 320 + Math.sin(D.T + i) * 6, y = 180 - k * 190;
            D.a(0.8 * (1 - k));
            D.dot(x, y, 0.4 + i % 3 * 0.22, i % 3 ? "#ffb347" : "#fff0a0");
          }
          D.a(1);
          D.normal();
        }
      },
      {
        id: "ice",
        name: "Frozen lake",
        blurb: "Northern lights over black ice. Snow comes down the whole bout.",
        pad: ["#eaf6ff", "#b6d4ec", "#7fa6c9", "#2c4664"],
        lit: "rgba(150,255,200,.1)",
        shade: "rgba(14,40,80,.32)",
        bg(H4) {
          H4.sky(["#030816", "#07122e", "#0e2148", "#1c3a68"], 0, 82);
          H4.stars(150, 56, ["#ffffff", "#8fa6d4"]);
          for (const [x, w, top] of [[34, 62, 40], [112, 50, 50], [196, 66, 38], [286, 60, 44]]) {
            H4.poly([[x, top], [x + w, 84], [x - w, 84]], "#38557f");
            H4.poly([[x, top], [x + w, 84], [x + w * 0.12, 84], [x - w * 0.05, top + 20]], "#1d3254");
            H4.poly([[x, top], [x + w * 0.3, top + 13], [x + w * 0.16, top + 11], [x + w * 0.05, top + 17], [x - w * 0.08, top + 11], [x - w * 0.2, top + 16], [x - w * 0.28, top + 12]], "#e6f2fb");
          }
          H4.ridge(74, 4, 30, "#14263f");
          const fir = (x, base, h) => {
            H4.r(x - 0.7, base - 3, 1.4, 4, "#1a1a22");
            for (let i = 0; i < 4; i++) {
              const y = base - 2 - i * h / 4.6, w = h * 0.34 * (1 - i * 0.21), t = h * 0.36;
              H4.poly([[x, y - t], [x + w, y], [x + w * 0.4, y - 0.9], [x, y + 0.3], [x - w * 0.4, y - 0.9], [x - w, y]], i % 2 ? "#0e2430" : "#0b1d29");
              H4.poly([[x, y - t], [x + w * 0.45, y - t * 0.5], [x + 0.4, y - t * 0.62], [x - w * 0.5, y - t * 0.42]], "#cfe3f3");
            }
          };
          for (let i = 0; i < 25; i++) fir((i * 37 + i % 3 * 11) % 330 - 5, 85, 13 + i * 13 % 14);
          H4.path("M0,86C40,81 70,84 110,83C160,80 210,85 250,82C280,80 300,83 320,82L320,96L0,96Z", "#e6f2fb");
          H4.ground(90, ["#cfe2f2", "#e2effa", "#f4faff"]);
          H4.scatter(26, 92, (x, y, k) => {
            H4.a(0.5);
            H4.ell(x, y, 16 * k, 2.4 * k, "#bcd3e8");
            H4.a(1);
          }, (d) => d > 1.1);
          H4.ring(1.1, "#aac6df");
          H4.ring(1.07, "#ffffff");
          H4.inRing(1.03, () => {
            H4.ground(98, ["#2a527c", "#17375c", "#0f2747"]);
            H4.glow(150, 112, 120, "rgba(120,255,190,.42)", 0.8, 0.26);
            H4.glow(215, 128, 70, "rgba(170,120,230,.4)", 0.7, 0.3);
            H4.scatter(15, 100, (x, y, k) => {
              let p = [[x, y]];
              for (let i = 0; i < 5; i++) p.push([p[i][0] + (5 + H4.rnd() * 9) * k, p[i][1] + (H4.rnd() - 0.5) * 6 * k]);
              H4.a(0.75);
              H4.line(p, "#8fc0e6", 0.45 * k);
              H4.line([p[2], [p[2][0] + 5 * k, p[2][1] + 5 * k], [p[2][0] + 7 * k, p[2][1] + 8 * k]], "#8fc0e6", 0.35 * k);
              H4.a(0.3);
              H4.line(p.map(([a, b2]) => [a, b2 + 0.8 * k]), "#050f22", 0.6 * k);
              H4.a(1);
            });
            for (const [x, y, w] of [[70, 126, 40], [240, 158, 50], [130, 170, 60]]) {
              H4.a(0.13);
              H4.poly([[x, y], [x + w, y - 5], [x + w + 10, y - 3], [x + 8, y + 3]], "#ffffff");
              H4.a(1);
            }
          });
          H4.ringLine(1.03, "#d7ecfa", 0.8);
          H4.wheel("#0c1f36", "#bfe2ff", "FROZEN LAKE");
          H4.vignette(0.42);
        },
        back(D) {
          const T7 = D.reduce ? 0 : D.T;
          D.lighter();
          for (let b2 = 0; b2 < 3; b2++) D.aurora((x) => 2 + b2 * 7 + Math.sin(x * 0.03 + T7 * 0.5 + b2) * 6 + Math.sin(x * 0.011 - T7 * 0.25) * 5, 20 + b2 * 3, b2 === 1 ? "162,106,213" : "96,232,150", (x) => 0.34 + 0.16 * Math.sin(x * 0.05 + T7 + b2 * 2));
          D.normal();
          if (!D.reduce) {
            D.a(0.2);
            const x = T7 * 34 % 420 - 60;
            D.poly([[x, 122], [x + 26, 119], [x + 34, 120], [x + 6, 124]], "#ffffff");
            D.a(1);
          }
        },
        front(D) {
          if (D.reduce) return;
          for (let i = 0; i < 74; i++) {
            const near = i % 5, k = (D.T * (0.06 + near * 0.022) + i * 0.137) % 1, x = (i * 61 + Math.sin(D.T * 0.8 + i) * 8) % 320, y = k * 190 - 5;
            D.a(near === 4 ? 0.95 : 0.7);
            D.dot(x, y, 0.35 + near * 0.17, "#ffffff");
          }
          D.a(1);
        }
      },
      {
        id: "neon",
        name: "Neon rooftop",
        blurb: "A helipad above the city in the rain. Signs buzz, the floor shines.",
        pad: ["#4a4a68", "#2c2c42", "#1c1c2b", "#07070c"],
        lit: "rgba(255,120,200,.1)",
        shade: "rgba(20,20,70,.34)",
        bg(H4) {
          H4.sky(["#080512", "#160c2c", "#35185a", "#6a2a72"], 0, 82);
          H4.glow(160, 84, 190, "rgba(255,90,170,.5)", 0.7, 0.4);
          for (const [far, lo, hi, a, b2, lamp] of [[1, 26, 60, "#2c1a4c", "#22143e", 0.22], [0, 16, 52, "#15102a", "#0e0a1e", 0.42]]) for (let x = -4; x < AW3; ) {
            const w = 11 + H4.rnd() * 22, h = lo + H4.rnd() * (hi - lo), top = 80 - h;
            H4.r(x, top, w, h, H4.grad(top, 80, [a, b2]));
            H4.r(x, top, 0.5, h, far ? "#4a2f74" : "#3a2c5c");
            H4.r(x, top, w, 0.5, far ? "#4a2f74" : "#4a3a70");
            for (let yy = top + 3; yy < 77; yy += 3.6) for (let xx = x + 2; xx < x + w - 2.4; xx += 2.7) if (H4.rnd() < lamp) {
              H4.a(far ? 0.5 : 0.95);
              H4.r(xx, yy, 1.3, 1.9, H4.rnd() < 0.72 ? "#fdc357" : "#8fd0ff");
              H4.a(1);
            }
            if (!far && H4.rnd() < 0.4) {
              H4.r(x + w / 2 - 0.3, top - 8, 0.6, 8, "#4a3a70");
              H4.glow(x + w / 2, top - 8, 3, "#ff4a4a");
              H4.ell(x + w / 2, top - 8, 0.6, 0.6, "#ff8a88");
            }
            x += w + (far ? 0 : 0.8);
          }
          H4.r(0, 78, AW3, 9, H4.grad(78, 87, ["#2a2540", "#15121f"]));
          H4.r(0, 78, AW3, 0.6, "#5a4f80");
          H4.ground(86, ["#1a1728", "#262238", "#322c48"]);
          H4.fan(40, "rgba(0,0,0,.13)");
          H4.rows(86, 9, "rgba(0,0,0,.35)", 0.7);
          for (const [x, c] of [[40, "#ff4fa3"], [150, "#6add88"], [266, "#77c3ff"]]) {
            H4.glow(x, 118, 60, c, 0.22, 0.9);
          }
          for (let i = 0; i < 9; i++) {
            const x = [30, 92, 250, 292, 180, 12, 300, 130, 220][i], y = [100, 172, 104, 140, 174, 150, 170, 96, 98][i];
            H4.a(0.5);
            H4.ell(x, y, 13, 2.6, "#0d0b18");
            H4.a(0.35);
            H4.ell(x - 2, y - 0.4, 8, 1, ["#ff4fa3", "#77c3ff"][i % 2]);
            H4.a(1);
          }
          H4.ringLine(1, "#fdc357", 1.4);
          H4.ringLine(0.6, "#fdc357", 1);
          H4.a(0.25);
          H4.ring(1, "#0d0b18");
          H4.a(1);
          H4.poly([[142, 124], [149, 124], [148.4, 130], [171.6, 130], [171, 124], [178, 124], [180, 142], [172.6, 142], [172, 135], [148, 135], [147.4, 142], [140, 142]], "#fdc357");
          for (let i = 0; i < 20; i++) {
            const a = i / 20 * 6.283, x = 160 + Math.cos(a) * 142, y = 140 + Math.sin(a) * 41.5;
            H4.glow(x, y, 4, "rgba(120,195,255,.9)", 0.8);
            H4.ell(x, y, 0.9, 0.7, "#dff1ff");
          }
          H4.vignette(0.45);
        },
        back(D) {
          const signs = [[24, 26, "GRIT", "#ff4fa3"], [250, 26, "OPEN 24H", "#77c3ff"], [138, 42, "NOODLES", "#6add88"]];
          signs.forEach(([x2, y2, t, c2], i) => {
            const on = D.reduce || Math.sin(D.T * (0.9 + i * 0.3) + i * 9) > -0.97;
            D.sign(t, x2, y2, c2, 7, on);
          });
          D.lighter();
          signs.forEach(([x2, , , c2], i) => {
            for (let k2 = 0; k2 < 6; k2++) {
              D.a(0.16 - k2 * 0.022);
              D.ell(x2 + 12 + (D.reduce ? 0 : Math.sin(D.T * 2 + k2 + i) * 2), 98 + k2 * 12, 11 - k2, 0.7, c2);
            }
          });
          D.a(1);
          D.normal();
          const k = D.reduce ? 0.4 : D.T * 0.05 % 1, x = k * 360 - 20, y = 10 + Math.sin(D.T) * 2, c = k * 10 % 1 > 0.5 ? "#e0383b" : "#77c3ff";
          D.glow(x, y, 4, c, 0.7);
          D.dot(x, y, 0.6, "#ffffff");
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.34);
          for (let i = 0; i < 90; i++) {
            const k = (D.T * 1.6 + i * 0.113) % 1, x = i * 47 % 330 - k * 8, y = k * 200 - 10;
            D.line([[x, y], [x - 0.5, y + 6]], "#b9caec", 0.35);
          }
          for (let i = 0; i < 12; i++) {
            const k = (D.T * 1.3 + i * 0.3) % 1;
            D.a(0.5 * (1 - k));
            D.ringAt(i * 83 % 300 + 10, 96 + i * 29 % 78, 1 + k * 7, 0.3 + k * 1.9, "#b9caec", 0.35);
          }
          D.a(1);
        }
      },
      {
        id: "canyon",
        name: "Red canyon",
        blurb: "Sunset in the mesas. Heat haze, a tumbleweed, vultures waiting.",
        pad: ["#eab678", "#c98f58", "#94602f", "#3a2010"],
        lit: "rgba(255,224,150,.16)",
        shade: "rgba(90,20,40,.3)",
        bg(H4) {
          H4.sky(["#2a1450", "#7a2558", "#cf4a46", "#f58a3c", "#ffd071"], 0, 84);
          H4.glow(222, 58, 90, "rgba(255,240,176,.85)", 0.9);
          H4.ell(222, 58, 16, 16, "#fff3bd");
          for (const [x, y, w, a] of [[60, 24, 44, 0.4], [150, 36, 60, 0.32], [270, 20, 50, 0.35], [96, 45, 34, 0.35], [292, 40, 40, 0.4]]) {
            H4.a(a);
            H4.path(`M${x - w},${y}C${x - w * 0.5},${y - 3} ${x},${y - 4} ${x + w * 0.4},${y - 2}C${x + w * 0.7},${y - 2.6} ${x + w},${y - 0.6} ${x + w},${y}C${x + w * 0.4},${y + 1.4} ${x - w * 0.4},${y + 1.4} ${x - w},${y}Z`, "#ffb08a");
          }
          H4.a(1);
          const mesa = (x, w, top, lit, dark, band) => {
            const b2 = 88, s = w * 0.16, side = [[x, top + 1], [x + w * 0.08, top], [x + w * 0.92, top], [x + w, top + 1.4], [x + w * 0.97, top + 7], [x + w + s * 0.4, 68], [x + w + s * 2, b2], [x - s * 2, b2], [x - s * 0.4, 68], [x + w * 0.03, top + 7]];
            H4.poly(side, lit);
            H4.poly([[x, top + 1], [x + w * 0.08, top], [x + w * 0.36, top], [x + w * 0.31, top + 9], [x + w * 0.37, top + 18], [x + w * 0.3, 70], [x + w * 0.34, b2], [x - s * 2, b2], [x - s * 0.4, 68], [x + w * 0.03, top + 7]], dark);
            for (let i = 1; i < 5; i++) {
              const y = top + i * (74 - top) / 5;
              H4.a(0.5);
              H4.line([[x + w * 0.02, y], [x + w * 0.4, y + 0.8], [x + w * 0.98, y]], band, 0.8);
              H4.a(1);
            }
            for (let i = 1; i < 6; i++) {
              const gx = x + w * i / 6;
              H4.a(0.35);
              H4.line([[gx, top + 2], [gx - 0.8, top + 12], [gx + 0.5, top + 26]], dark, 0.7);
              H4.a(1);
            }
          };
          H4.ridge(76, 5, 40, "#b8523c");
          mesa(112, 26, 50, "#b04a30", "#7e2e2a", "#8a3428");
          mesa(166, 18, 57, "#b04a30", "#7e2e2a", "#8a3428");
          mesa(8, 54, 33, "#a03e28", "#5e2024", "#742a22");
          mesa(246, 66, 27, "#94381f", "#5a1e22", "#6e281e");
          H4.ridge(83, 2, 34, "#8a4224");
          H4.ground(86, ["#a8602e", "#bf7a40", "#d29456"]);
          H4.scatter(44, 88, (x, y, k) => {
            H4.a(0.4);
            H4.line([[x - 12 * k, y], [x - 4 * k, y - 1 * k], [x + 5 * k, y - 0.6 * k], [x + 13 * k, y + 0.6 * k]], "#8f4e26", 0.7 * k);
            H4.a(1);
          }, (d) => d > 1.06);
          H4.ring(1.03, "#8a4c26");
          H4.inRing(1, () => {
            H4.ground(98, ["#c2803f", "#d69a58", "#e6b272"]);
            for (const k of [0.9, 0.78, 0.66, 0.54]) H4.ringLine(k, "rgba(146,84,40,.35)", 0.7);
            H4.glow(210, 118, 100, "rgba(255,240,180,.35)", 0.8, 0.3);
            H4.scatter(30, 100, (x, y, k) => {
              H4.ell(x + 0.4 * k, y + 0.4 * k, 1.5 * k, 0.6 * k, "rgba(90,44,20,.45)");
              H4.ell(x, y, 1.3 * k, 0.8 * k, "#b87840");
            });
          });
          const rock = (x, y, s) => {
            H4.ell(x + s * 0.4, y + 0.3, s * 1.5, s * 0.34, "rgba(60,24,14,.4)");
            H4.poly([[x - s, y], [x - s * 0.8, y - s * 0.7], [x - s * 0.1, y - s], [x + s * 0.7, y - s * 0.6], [x + s, y]], "#c4693c");
            H4.poly([[x - s, y], [x - s * 0.8, y - s * 0.7], [x - s * 0.1, y - s], [x - s * 0.2, y - s * 0.4], [x - s * 0.4, y]], "#86402a");
          };
          const cactus = (x, y, s) => {
            H4.ell(x + 2 * s, y + 0.2, 5 * s, 0.9 * s, "rgba(60,24,14,.4)");
            for (const [c, dx, w] of [["#24502f", 0, 3.4], ["#3f7d42", 0.5, 1.7]]) {
              H4.line([[x + dx * s, y - 1], [x + dx * s, y - 13 * s]], c, w * s);
              H4.line([[x, y - 5 * s], [x - 4 * s + dx, y - 5 * s], [x - 4 * s + dx, y - 9 * s]], c, w * 0.7 * s);
              H4.line([[x, y - 6.5 * s], [x + 4 * s + dx, y - 6.5 * s], [x + 4 * s + dx, y - 11 * s]], c, w * 0.7 * s);
            }
          };
          rock(70, 95, 5);
          rock(292, 100, 6);
          rock(150, 91, 3);
          cactus(18, 104, 1.15);
          cactus(106, 93, 0.7);
          cactus(304, 122, 1.4);
          cactus(196, 91, 0.6);
          rock(8, 168, 9);
          H4.wheel("#a8663a", "#fff0b0", "RED CANYON");
          H4.vignette(0.32);
        },
        back(D) {
          for (let i = 0; i < 3; i++) {
            const an = (D.reduce ? 0 : D.T * 0.4) + i * 2.1, x2 = 160 + Math.cos(an) * (60 + i * 20), y2 = 22 + Math.sin(an) * 8 + i * 4, f = D.reduce ? 1 : Math.sin(D.T * 3 + i) * 1.6;
            D.line([[x2 - 5, y2 - f], [x2 - 2, y2 - 0.4 - f * 0.4], [x2, y2], [x2 + 2, y2 - 0.4 - f * 0.4], [x2 + 5, y2 - f]], "#2a1018", 0.9);
            D.ell(x2, y2, 1.1, 0.7, "#2a1018");
          }
          const k = D.reduce ? 0.86 : D.T * 0.07 % 1, t = D.reduce ? 0 : D.T, x = -20 + k * 360, y = 170 - Math.abs(Math.sin(t * 3)) * 6;
          D.a(0.3);
          D.ell(x, 175.5, 6, 1.2, "#3a1a0e");
          D.a(1);
          for (let i = 0; i < 9; i++) {
            const a = i * 0.7 + t * 4;
            D.line([0, 1, 2, 3, 4].map((j) => [x + Math.cos(a + j * 1.1) * (5.4 - i % 3 * 1.3), y + Math.sin(a + j * 1.1) * (5.4 - i % 3 * 1.3)]), i % 2 ? "#7a5228" : "#a87a42", 0.55);
          }
        }
      },
      {
        id: "velodrome",
        name: "The velodrome",
        blurb: "Pine boards banked to 42 degrees, under the roof. Lap boards ticking.",
        crowd: true,
        beams: false,
        ribbon: true,
        board: true,
        pad: ["#f0c48a", "#c99456", "#966630", "#3a2410"],
        bg(H4) {
          H4.sky(["#0a0d17", "#161c2c", "#202840"], 0, 26);
          for (let i = -1; i < 13; i++) {
            const x = i * 28;
            H4.line([[x, 0], [x + 14, 11], [x + 28, 0]], "#36425f", 0.8);
          }
          H4.r(0, 10.6, AW3, 1, "#4a587c");
          H4.r(0, 0, AW3, 0.8, "#4a587c");
          for (let x = 20; x < AW3; x += 40) {
            H4.glow(x, 15, 20, "rgba(255,246,214,.55)", 0.8);
            H4.box(x - 7, 12.4, 14, 2, 0.8, "#39435c");
            H4.box(x - 6, 13.8, 12, 1, 0.5, "#fffbe8");
          }
          H4.tiers([[24, 12, "#1d2438"], [36, 12, "#222a40"], [48, 12, "#273049"], [60, 14, "#2c3652"]], [FANS[0].concat("#37b858"), FANS[1]], SKINS, (x, y) => y < 32 && x > 107 && x < 211 || x > 113 && x < 120.5 || x > 196 && x < 204.5);
          H4.board();
          H4.r(0, 73.4, AW3, 12.6, "#05070f");
          H4.r(0, 73.4, AW3, 0.7, "#4a587c");
          H4.r(0, 85.3, AW3, 0.7, "#4a587c");
          H4.ground(86, ["#8f6230", "#c08a4c", "#dba968"]);
          H4.clip("M0,86H320V180H0Z", () => {
            for (let i = 0; i < 26; i++) {
              const k = 1.02 + i * 0.034;
              H4.ringLine(k, i % 3 ? "rgba(120,76,32,.34)" : "rgba(255,226,170,.32)", 0.5);
            }
            H4.glow(160, 96, 150, "rgba(255,240,200,.35)", 0.8, 0.2);
            H4.ringLine(1.2, "#1e59cd", 1);
            H4.ringLine(1.085, "#e0383b", 1);
            H4.ringLine(1.05, "#14110e", 0.9);
          });
          H4.ring(1.02, "#5ab0e0");
          H4.ring(0.965, "#eff4fa");
          H4.inRing(0.955, () => {
            H4.ground(98, ["#17407a", "#1f5297", "#2a66b0"]);
            H4.fan(26, "rgba(255,255,255,.035)");
            H4.glow(160, 128, 120, "rgba(190,225,255,.3)", 0.8, 0.3);
          });
          H4.poly([[158.4, 180], [161.6, 180], [161, 176.5], [159, 176.5]], "#ffffff");
          H4.wheel("#16345e", "#eff4fa", "250 M");
          H4.vignette(0.4);
        },
        back(D) {
          lap(D, true);
        },
        front(D) {
          lap(D, false);
        }
      },
      {
        id: "summit",
        name: "The col",
        blurb: "Top of a mountain pass at dawn. Prayer flags, clouds below you.",
        pad: ["#b9bfca", "#8a90a0", "#5f6576", "#22252e"],
        lit: "rgba(255,220,170,.16)",
        shade: "rgba(40,30,80,.3)",
        bg(H4) {
          H4.sky(["#22357a", "#5b4a94", "#b45f8c", "#f0917a", "#ffd79a"], 0, 84);
          H4.glow(170, 80, 130, "rgba(255,236,190,.8)", 0.9, 0.6);
          const peak = (x, w, top, lit, dark) => {
            const y1 = 90, h = y1 - top;
            H4.poly([[x, top], [x + w * 0.24, top + h * 0.3], [x + w * 0.4, top + h * 0.36], [x + w, y1], [x - w, y1], [x - w * 0.46, top + h * 0.5], [x - w * 0.3, top + h * 0.26]], dark);
            H4.poly([[x, top], [x + w * 0.24, top + h * 0.3], [x + w * 0.4, top + h * 0.36], [x + w, y1], [x + w * 0.1, y1], [x + w * 0.02, top + h * 0.55], [x + w * 0.09, top + h * 0.3]], lit);
            H4.poly([[x, top], [x + w * 0.24, top + h * 0.3], [x + w * 0.15, top + h * 0.28], [x + w * 0.1, top + h * 0.38], [x + w * 0.07, top + h * 0.27]], "#fff1e2");
            H4.poly([[x, top], [x + w * 0.07, top + h * 0.27], [x + w * 0.02, top + h * 0.4], [x - w * 0.08, top + h * 0.27], [x - w * 0.17, top + h * 0.36], [x - w * 0.27, top + h * 0.24]], "#c3bfe0");
          };
          peak(150, 74, 36, "#9a6a90", "#5f4c86");
          peak(40, 80, 20, "#7d5a88", "#463c74");
          peak(272, 88, 14, "#7a5686", "#40376e");
          for (let i = 0; i < 15; i++) {
            const x = i * 24 - 8, y = 80 + i % 3 * 2.4;
            H4.ell(x, y, 21, 6.5, "#e6cfe0");
            H4.ell(x - 4, y - 2, 15, 5, "#fff3ee");
          }
          H4.ground(86, ["#2f5a38", "#41713e", "#568a48"]);
          H4.scatter(70, 88, (x, y, k) => {
            H4.line([[x - 1.4 * k, y - 2 * k], [x, y], [x + 0.2 * k, y - 2.8 * k], [x, y], [x + 1.6 * k, y - 1.8 * k]], H4.rnd() < 0.5 ? "#77a85a" : "#2a5232", 0.5 * k);
          }, (d) => d > 1.05);
          H4.scatter(16, 90, (x, y, k) => {
            H4.ell(x, y, 5 * k, 1.5 * k, "#eff4fa");
            H4.ell(x, y + 0.5 * k, 4 * k, 0.9 * k, "#cbd6ea");
          }, (d) => d > 1.08);
          H4.ring(1.035, "#38553a");
          H4.ring(1.01, "#eff4fa");
          H4.inRing(0.99, () => {
            H4.ground(98, ["#4a4b58", "#5b5d6b", "#6b6d7c"]);
            H4.fan(20, "rgba(255,255,255,.03)");
            H4.glow(180, 116, 110, "rgba(255,214,160,.35)", 0.8, 0.28);
            H4.scatter(12, 100, (x, y, k) => {
              H4.line([[x, y], [x + 5 * k, y - 1.4 * k], [x + 9 * k, y + 0.8 * k]], "#3c3d49", 0.5 * k);
            });
          });
          for (let i = 0; i < 48; i += 2) H4.line([0, 1, 2].map((j) => {
            const a = (i + j / 2) / 48 * 6.283;
            return [160 + Math.cos(a) * 118, 140 + Math.sin(a) * 34];
          }), "rgba(255,255,255,.75)", 0.8);
          H4.r(287, 94, 1.6, 16, "#6b5236");
          H4.r(306, 94, 1.6, 16, "#6b5236");
          H4.box(281, 84, 32, 12, 1.2, "#1e59cd");
          H4.box(281.8, 84.8, 30.4, 10.4, 0.8, "#eff4fa");
          H4.words("COL DU PEN", 297, 88.4, 4.4, "#0f2a5c");
          H4.words("2 178 m", 297, 92.8, 3.4, "#1e59cd");
          H4.wheel("#3e3e4a", "#ffd38a", "COL DU PEN");
          H4.vignette(0.3);
        },
        back(D) {
          const cols = ["#1e59cd", "#eff4fa", "#e0383b", "#37b858", "#f2c23a"], T7 = D.reduce ? 0 : D.T, at2 = (x2) => 68 + Math.sin(x2 / 320 * 3.14159) * 10;
          D.line(Array.from({ length: 33 }, (_, i) => [i * 10, at2(i * 10)]), "#3a2c4c", 0.5);
          for (let i = 0; i < 27; i++) {
            const x2 = 4 + i * 12, y2 = at2(x2), w = D.reduce ? 0.4 : Math.sin(T7 * 3 + i * 0.7) * 1.3;
            D.path(`M${x2},${y2}L${x2 + 8},${at2(x2 + 8)}C${x2 + 8 + w},${y2 + 3} ${x2 + 7 + w},${y2 + 5} ${x2 + 8 + w * 1.4},${y2 + 7.4}C${x2 + 5 + w},${y2 + 6.6} ${x2 + 3 + w},${y2 + 8} ${x2 + w * 1.4},${y2 + 7.2}C${x2 + w * 0.6},${y2 + 5} ${x2 + w},${y2 + 3} ${x2},${y2}Z`, cols[i % 5]);
          }
          for (let i = 0; i < 5; i++) {
            const x2 = (T7 * (3 + i) + i * 80) % 420 - 50;
            D.a(0.3);
            D.ell(x2, 80 + i * 1.6, 34, 4, "#fff6f0");
          }
          D.a(1);
          const x = 100 + Math.sin(T7 * 0.3) * 30, y = 44 + Math.sin(T7 * 0.7) * 3;
          D.path(`M${x - 7},${y - 1}C${x - 4},${y - 2.4} ${x - 2},${y - 1} ${x},${y - 0.6}C${x + 2},${y - 1} ${x + 4},${y - 2.4} ${x + 7},${y - 1}C${x + 4},${y - 0.6} ${x + 2},${y + 0.6} ${x + 0.8},${y + 1.4}L${x},${y + 2.6}L${x - 0.8},${y + 1.4}C${x - 2},${y + 0.6} ${x - 4},${y - 0.6} ${x - 7},${y - 1}Z`, "#2a1c34");
        }
      },
      {
        id: "scrap",
        name: "Scrapyard dome",
        blurb: "A cage of rebar over a junkyard. Sparks fly when anything lands.",
        crowd: false,
        board: true,
        pad: ["#a8a29a", "#77716a", "#4c4742", "#161412"],
        lit: "rgba(255,190,110,.12)",
        shade: "rgba(40,16,4,.34)",
        bg(H4) {
          H4.sky(["#120b09", "#2c1a12", "#5a3018", "#8a4a20"], 0, 88);
          H4.glow(160, 88, 180, "rgba(255,150,60,.45)", 0.8, 0.4);
          H4.ridge(60, 10, 26, "#2c1c16");
          H4.ridge(70, 8, 20, "#22150f");
          const car = (x, y, w, c, dark) => {
            H4.path(`M${x},${y}L${x + 0.6},${y - w * 0.17}L${x + w * 0.2},${y - w * 0.2}L${x + w * 0.3},${y - w * 0.34}L${x + w * 0.68},${y - w * 0.33}L${x + w * 0.8},${y - w * 0.2}L${x + w},${y - w * 0.16}L${x + w},${y}Z`, c);
            H4.path(`M${x},${y}L${x + 0.3},${y - w * 0.07}L${x + w},${y - w * 0.07}L${x + w},${y}Z`, dark);
            H4.path(`M${x + w * 0.27},${y - w * 0.2}L${x + w * 0.34},${y - w * 0.3}L${x + w * 0.47},${y - w * 0.3}L${x + w * 0.47},${y - w * 0.2}ZM${x + w * 0.51},${y - w * 0.2}L${x + w * 0.51},${y - w * 0.3}L${x + w * 0.65},${y - w * 0.29}L${x + w * 0.73},${y - w * 0.2}Z`, "#140e0e");
            for (const k of [0.2, 0.8]) {
              H4.ell(x + w * k, y, w * 0.095, w * 0.095, "#0e0b0b");
              H4.ell(x + w * k, y, w * 0.045, w * 0.045, "#5a524c");
            }
          };
          const tyre = (x, y, r) => {
            H4.ell(x, y, r, r, "#120e0e");
            H4.ell(x - 0.3, y - 0.3, r * 0.82, r * 0.82, "#2b2524");
            H4.ell(x, y, r * 0.46, r * 0.46, "#0c0909");
          };
          const pal = [["#8a3a26", "#5a2418"], ["#4a5a68", "#2e3a46"], ["#9a7a3a", "#64501f"], ["#5a6a4a", "#384430"], ["#7a4a2a", "#4e2e1a"]];
          for (let i = 0; i < 9; i++) car(-8 + i * 38 + i % 2 * 6, 74, 32, pal[i % 5][0], pal[i % 5][1]);
          for (let i = 0; i < 8; i++) if (i !== 4) car(-20 + i * 44, 86, 36, pal[(i + 2) % 5][0], pal[(i + 2) % 5][1]);
          for (const [x, y] of [[74, 84], [80, 84], [77, 79], [170, 83.5], [177, 83.5], [184, 83.5], [173.5, 78], [180.5, 78], [177, 73], [250, 84]]) tyre(x, y, 3.4);
          H4.line([[100, 86], [128, 56]], "#6a4a34", 1.8);
          H4.line([[222, 86], [204, 58]], "#4a3a34", 1.8);
          H4.board();
          H4.ground(86, ["#3a2a20", "#4c382a", "#5e4634"]);
          H4.fan(26, "rgba(0,0,0,.12)");
          H4.rows(86, 8, "rgba(18,10,6,.5)", 0.8);
          H4.scatter(16, 90, (x, y, k) => {
            H4.a(0.4);
            H4.ell(x, y, 11 * k, 2.4 * k, "#8a4a22");
            H4.a(1);
          });
          H4.ring(1.05, "#17120e");
          for (let i = 0; i < 72; i += 2) {
            const p = (j, k) => {
              const a = j / 72 * 6.283;
              return [160 + Math.cos(a) * 138 * k, 140 + Math.sin(a) * 40 * k];
            };
            H4.poly([p(i, 1.045), p(i + 1, 1.045), p(i + 1.7, 0.99), p(i + 0.7, 0.99)], "#e8b53a");
          }
          H4.inRing(0.985, () => {
            H4.ground(98, ["#443a34", "#564a42", "#695b51"]);
            for (let i = -7; i < 8; i++) H4.line([[160 + i * 13, 96], [160 + i * 26, 182]], "rgba(20,14,10,.5)", 0.7);
            H4.rows(96, 6, "rgba(20,14,10,.5)", 0.8);
            H4.scatter(12, 100, (x, y, k) => {
              H4.a(0.35);
              H4.ell(x, y, 13 * k, 3 * k, H4.rnd() < 0.5 ? "#1c1410" : "#9a5426");
              H4.a(1);
            });
            H4.glow(160, 130, 120, "rgba(255,190,110,.22)", 0.8, 0.3);
          });
          H4.dome("#8a7260", 1);
          H4.wheel("#2a231e", "#f2c23a", "SCRAPYARD");
          H4.vignette(0.45);
        },
        back(D) {
          const sw = D.reduce ? 0 : Math.sin(D.T * 0.5) * 4;
          D.r(19, 38, 4, 48, "#c08a2a");
          D.r(19, 38, 1.2, 48, "#e8b53a");
          D.r(14, 36, 74, 3, "#c08a2a");
          D.r(14, 36, 74, 0.9, "#e8b53a");
          D.line([[23, 52], [38, 39]], "#c08a2a", 1.4);
          const x = 78 + sw;
          D.line([[78, 39], [x, 52]], "#b8b2aa", 0.5);
          D.path(`M${x - 9},62L${x - 8.6},58.4L${x - 5},57.6L${x - 3},54L${x + 4},54.2L${x + 6},57.8L${x + 9},58.6L${x + 9},62Z`, "#a83c2a");
          D.path(`M${x - 4},57.6L${x - 2.4},55L${x + 3.4},55.2L${x + 4.8},57.8Z`, "#17100f");
          D.dot(x - 5.4, 62, 1.8, "#0e0b0b");
          D.dot(x + 5.4, 62, 1.8, "#0e0b0b");
          [[298, 84], [40, 92]].forEach(([x2, y]) => {
            D.r(x2 - 4, y - 8, 8, 12, "#4a4a56");
            D.r(x2 - 4, y - 8, 2, 12, "#6a6a7a");
            D.r(x2 - 4, y - 4, 8, 0.7, "#2a2a34");
            D.r(x2 - 4, y, 8, 0.7, "#2a2a34");
            D.ell(x2, y - 8, 4, 1.2, "#1a1210");
            D.lighter();
            D.glow(x2, y - 10, 18, "rgba(255,140,60,.8)", 0.55 + (D.reduce ? 0 : 0.12 * Math.sin(D.T * 4 + x2)));
            D.normal();
            if (D.reduce) D.path(`M${x2 - 3},${y - 8}C${x2 - 4},${y - 12} ${x2},${y - 13} ${x2},${y - 17}C${x2 + 3},${y - 13} ${x2 + 4},${y - 11} ${x2 + 3},${y - 8}Z`, "#ffb347");
            else if (Math.random() < 0.6) D.P(x2 + (Math.random() - 0.5) * 6, y - 9, { vy: -22 - Math.random() * 22, vx: (Math.random() - 0.5) * 8, c: ["#ffb347", "#ff7a2a", "#fff0a0"][Math.floor(Math.random() * 3)], life: 0.55, s: 2.6, glow: true, shrink: true, drag: 0.98 });
          });
          if (!D.reduce && Math.random() < 0.03 + D.hype * 0.3) {
            const x2 = 20 + Math.random() * 280, y = 34 + Math.random() * 40;
            for (let i = 0; i < 6; i++) D.P(x2, y, { vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 80, g: 220, c: "#fff0a0", life: 0.4, s: 1, glow: true });
          }
        }
      },
      {
        id: "moon",
        name: "Moon base",
        blurb: "Low gravity, Earth overhead. Dust hangs in the air after every hit.",
        pad: ["#eef1f8", "#b3b8c8", "#7b8093", "#1a1c24"],
        lit: "rgba(220,235,255,.16)",
        shade: "rgba(4,6,20,.42)",
        bg(H4) {
          H4.sky(["#000005", "#03040f", "#090c20"], 0, 90);
          H4.glow(110, 30, 120, "rgba(90,70,160,.35)", 0.7, 0.5);
          H4.stars(230, 82, ["#ffffff", "#8a92b8"]);
          H4.glow(250, 50, 34, "rgba(110,180,255,.6)", 0.9);
          H4.clip("M231,50a19,19 0 1 0 38,0a19,19 0 1 0 -38,0Z", () => {
            H4.r(228, 28, 44, 44, "#2468d8");
            H4.path("M236,38C241,34 247,36 249,40C247,44 250,46 246,50C243,49 242,54 238,52C236,48 233,44 236,38ZM252,48C258,45 263,48 262,54C260,60 256,63 254,60C254,56 250,53 252,48ZM240,60C244,58 247,62 245,66L240,66Z", "#3fae5c");
            for (const [x, y, w] of [[240, 44, 8], [254, 40, 9], [248, 56, 10], [240, 58, 6]]) {
              H4.a(0.85);
              H4.ell(x, y, w, 1.3, "#f4f9ff");
            }
            H4.a(0.8);
            H4.path("M256,28C264,40 262,62 250,72L276,72L276,28Z", "#030714");
            H4.a(1);
          });
          H4.ridge(80, 5, 36, "#555968", { lit: "#8d92a4" });
          H4.ridge(85, 3, 26, "#474a58", { lit: "#767b8d" });
          for (const [x, r] of [[56, 17], [92, 11]]) {
            H4.clip(`M${x - r},86a${r},${r} 0 0 1 ${r * 2},0Z`, () => {
              H4.r(x - r, 86 - r, r * 2, r, H4.grad(86 - r, 86, ["#eef3ff", "#a3adc6", "#66708c"]));
              H4.a(0.35);
              H4.path(`M${x + r * 0.2},${86 - r}C${x + r},${86 - r * 0.6} ${x + r},86 ${x + r},86L${x + r * 0.5},86C${x + r * 0.6},${86 - r * 0.5} ${x + r * 0.4},${86 - r * 0.8} ${x + r * 0.2},${86 - r}Z`, "#20263c");
              H4.a(1);
            });
            for (let i = -1; i < 2; i++) H4.box(x + i * r * 0.5 - 1.6, 79, 3.2, 3, 0.8, "#ffe39a");
          }
          H4.r(72, 81, 10, 5, "#8089a2");
          H4.r(72, 81, 10, 0.8, "#d6def0");
          H4.line([[36, 86], [36, 66]], "#b8bfd2", 0.6);
          H4.path("M31,66C33,70 39,70 41,66Z", "#d6def0");
          H4.ground(88, ["#5c606f", "#7d8191", "#a0a4b2"]);
          const crater = (x, y, r) => {
            H4.ell(x, y, r, r * 0.3, "#c3c7d4");
            H4.ell(x, y + r * 0.035, r * 0.9, r * 0.25, "#484c5a");
            H4.ell(x + r * 0.08, y + r * 0.09, r * 0.76, r * 0.17, "#6c7080");
          };
          for (const [x, y, r] of [[36, 98, 16], [282, 104, 14], [14, 156, 15], [304, 166, 20], [130, 94, 8], [214, 93, 7], [308, 128, 8]]) crater(x, y, r);
          H4.scatter(50, 90, (x, y, k) => {
            H4.ell(x + 0.6 * k, y + 0.3 * k, 1.9 * k, 0.6 * k, "rgba(20,22,34,.4)");
            H4.ell(x, y, 1.2 * k, 0.8 * k, "#c3c7d4");
          }, (d) => d > 1.08);
          H4.ring(1.04, "#4c5060");
          H4.ring(1.02, "#dfe4f0");
          H4.inRing(0.99, () => {
            H4.ground(98, ["#8a8e9e", "#a2a6b5", "#b9bdca"]);
            H4.glow(160, 124, 120, "rgba(255,255,255,.28)", 0.8, 0.3);
            for (let i = 0; i < 12; i++) {
              const a = i / 12 * 6.283;
              H4.line([[160 + Math.cos(a) * 54, 134 + Math.sin(a) * 16], [160 + Math.cos(a) * 138, 140 + Math.sin(a) * 40]], "rgba(70,74,90,.4)", 0.6);
            }
            H4.ringLine(0.72, "rgba(70,74,90,.4)", 0.6);
          });
          H4.wheel("#5f6474", "#ffffff", "MOON BASE");
          H4.vignette(0.45);
        },
        back(D) {
          D.r(180, 72, 0.7, 17, "#e4e8f2");
          D.path("M180.7,72L191,72.6L190.6,78.6L180.7,78.4Z", "#1e59cd");
          D.path("M180.7,74.8L190.9,75.2L190.8,76.4L180.7,76Z", "#eff4fa");
          const x = D.reduce ? 230 : D.T * 6 % 400 - 40;
          D.a(0.4);
          D.ell(x + 7, 98, 10, 1.2, "#1a1c28");
          D.a(1);
          for (const w of [1.6, 7, 12.4]) {
            D.dot(x + w, 96, 2, "#1c1f2a");
            D.dot(x + w, 96, 0.8, "#9aa0b2");
          }
          D.path(`M${x - 0.6},94.6L${x + 0.6},91L${x + 13.4},91L${x + 14.6},94.6Z`, "#eef1f8");
          D.path(`M${x - 0.6},94.6L${x},93.2L${x + 14},93.2L${x + 14.6},94.6Z`, "#a6acbe");
          D.r(x + 9.6, 85.6, 0.6, 5.4, "#a6acbe");
          D.path(`M${x + 7.6},85.8C${x + 9},88 ${x + 11},88 ${x + 12.4},85.8Z`, "#dfe4f0");
          if (D.reduce || Math.sin(D.T * 2) > 0) {
            D.glow(x + 2, 90.4, 3, "#ff5a5a", 0.8);
            D.dot(x + 2, 90.4, 0.6, "#ffb0b0");
          }
        },
        front(D) {
          if (D.reduce) return;
          for (let i = 0; i < 26; i++) {
            const x = (i * 71 + Math.sin(D.T * 0.2 + i) * 20) % 320, y = 100 + i * 37 % 70 + Math.sin(D.T * 0.5 + i) * 4;
            D.a(0.4);
            D.dot(x, y, 0.3 + i % 3 * 0.15, "#ffffff");
          }
          D.a(1);
        },
        lowg: true
      },
      {
        id: "forest",
        name: "Hollow wood",
        blurb: "A clearing in a haunted forest. Fog, fireflies, eyes in the dark.",
        pad: ["#8aa06a", "#5f7548", "#3f5030", "#10180c"],
        lit: "rgba(210,235,255,.12)",
        shade: "rgba(4,16,14,.42)",
        bg(H4) {
          H4.sky(["#060c18", "#0d1c2c", "#1b3a44", "#2e5a56"], 0, 90);
          H4.stars(50, 34);
          H4.glow(70, 26, 60, "rgba(210,230,220,.5)", 0.8);
          H4.ell(70, 26, 11, 11, "#f0f2e2");
          for (const [x, y, r] of [[66, 23, 2], [73, 28, 2.6], [70, 20, 1.3]]) H4.ell(x, y, r, r, "#d6dac8");
          const tree = (x, h, w, col, dir) => {
            const b2 = 92, t = b2 - h;
            H4.path(`M${x - w * 1.1},${b2}C${x - w * 0.5},${b2 - 8} ${x - w * 0.5},${b2 - h * 0.4} ${x - w * 0.35},${t}L${x + w * 0.35},${t}C${x + w * 0.5},${b2 - h * 0.4} ${x + w * 0.5},${b2 - 8} ${x + w * 1.1},${b2}Z`, col);
            for (let i = 0; i < 4; i++) {
              const y = b2 - h * (0.42 + i * 0.14), d = i % 2 ? dir : -dir, L = w * (3.4 - i * 0.4);
              H4.line([[x, y], [x + d * L * 0.45, y - L * 0.22], [x + d * L * 0.8, y - L * 0.62], [x + d * L, y - L * 1.05]], col, w * 0.3);
              H4.line([[x + d * L * 0.45, y - L * 0.22], [x + d * L * 0.95, y - L * 0.26], [x + d * L * 1.25, y - L * 0.5]], col, w * 0.17);
            }
          };
          for (let i = 0; i < 17; i++) tree(i * 20 + H4.rnd() * 8, 80 + H4.rnd() * 20, 3 + H4.rnd() * 1.6, "#23444a", i % 2 ? 1 : -1);
          H4.a(0.4);
          H4.ell(160, 84, 200, 14, "#4f8078");
          H4.a(1);
          for (let i = 0; i < 10; i++) tree(i * 36 - 4 + H4.rnd() * 12, 92 + H4.rnd() * 10, 5.6 + H4.rnd() * 2.4, i % 2 ? "#0b181c" : "#0e1f22", i % 2 ? -1 : 1);
          H4.ridge(88, 2, 20, "#0f2218");
          H4.ground(90, ["#13281a", "#1c3822", "#274a2a"]);
          H4.scatter(110, 91, (x, y, k) => {
            const c = H4.rnd() < 0.5 ? "#3d6a38" : "#122616";
            for (const d of [-1.6, 0, 1.6]) H4.line([[x, y], [x + d * k, y - (3.4 - Math.abs(d)) * k]], c, 0.5 * k);
          }, (d) => d > 1.04);
          H4.ring(1.03, "#0e1f14");
          H4.inRing(1, () => {
            H4.ground(98, ["#28442a", "#345634", "#42683e"]);
            H4.glow(130, 124, 120, "rgba(210,240,220,.3)", 0.8, 0.32);
            H4.scatter(34, 100, (x, y, k) => {
              H4.a(0.55);
              H4.path(`M${x - 2.4 * k},${y}C${x - 1 * k},${y - 1.4 * k} ${x + 1 * k},${y - 1.2 * k} ${x + 2.4 * k},${y}C${x + 1 * k},${y + 0.8 * k} ${x - 1 * k},${y + 0.9 * k} ${x - 2.4 * k},${y}Z`, ["#7a4a2a", "#8a6a30", "#5c3a4a"][Math.floor(H4.rnd() * 3)]);
              H4.a(1);
            });
          });
          [[22, 106, 1.2], [300, 112, 1.3], [268, 98, 0.9]].forEach(([x, y, s]) => {
            H4.ell(x + 2 * s, y, 7 * s, 1.2 * s, "rgba(4,10,8,.5)");
            H4.path(`M${x - 4 * s},${y}L${x - 4 * s},${y - 8 * s}C${x - 4 * s},${y - 13 * s} ${x + 4 * s},${y - 13 * s} ${x + 4 * s},${y - 8 * s}L${x + 4 * s},${y}Z`, "#5f6b76");
            H4.path(`M${x + 1.6 * s},${y}L${x + 1.6 * s},${y - 10.6 * s}C${x + 3.4 * s},${y - 10.4 * s} ${x + 4 * s},${y - 9.6 * s} ${x + 4 * s},${y - 8 * s}L${x + 4 * s},${y}Z`, "#3f4a54");
            H4.words("RIP", x - 0.8 * s, y - 7 * s, 3.4 * s, "#2a333b");
          });
          for (let i = 0; i < 26; i++) {
            const a = i / 26 * 6.283, x = 160 + Math.cos(a) * 145, y = 140 + Math.sin(a) * 42, k = 0.6 + (y - 98) / 84 * 0.7;
            H4.r(x - 0.6 * k, y - 3 * k, 1.2 * k, 3.2 * k, "#eadfcb");
            H4.path(`M${x - 2.4 * k},${y - 2.6 * k}C${x - 2.2 * k},${y - 5.8 * k} ${x + 2.2 * k},${y - 5.8 * k} ${x + 2.4 * k},${y - 2.6 * k}Z`, i % 3 ? "#c8433e" : "#a26ad5");
            H4.ell(x - 0.7 * k, y - 4 * k, 0.45 * k, 0.35 * k, "#fff4e4");
            H4.ell(x + 0.9 * k, y - 3.6 * k, 0.4 * k, 0.3 * k, "#fff4e4");
          }
          H4.wheel("#1c2f1c", "#c4f5cc", "HOLLOW WOOD");
          H4.vignette(0.52);
        },
        back(D) {
          for (let i = 0; i < 7; i++) {
            const x = 14 + i * 46 + i % 2 * 10, y = 44 + i * 13 % 32, s = D.reduce ? 1 : Math.min(1, Math.max(0, (Math.sin(D.T * (0.5 + i * 0.09) + i * 4) + 0.9) * 8));
            if (s <= 0) continue;
            const c = i % 3 ? "#ffd84a" : "#ff5a4a";
            for (const d of [-1.7, 1.7]) {
              D.glow(x + d, y, 3, c, 0.4 * s);
              D.ell(x + d, y, 1.1, 0.95 * s, c);
              D.ell(x + d, y, 0.3, 0.8 * s, "#0b1210");
            }
          }
          const T7 = D.reduce ? 3 : D.T;
          D.lighter();
          for (let i = 0; i < 16; i++) {
            const x = 160 + Math.cos(T7 * 0.3 + i * 1.7) * (40 + i * 7), y = 110 + Math.sin(T7 * 0.5 + i * 2.3) * 20 + i % 4 * 8, on = 0.5 + 0.5 * Math.sin(T7 * 1.8 + i);
            D.glow(x, y, 4.5, "rgba(200,255,120,.9)", on * 0.7);
            D.a(0.3 + 0.7 * on);
            D.dot(x, y, 0.55, "#f2ffc4");
            D.a(1);
          }
          D.normal();
        },
        front(D) {
          const T7 = D.reduce ? 0 : D.T;
          for (let i = 0; i < 6; i++) {
            const x = (T7 * (4 + i) + i * 76) % 460 - 70;
            D.mist(x, 126 + i % 3 * 20, 74, 9, "190,220,205", 0.17);
          }
        }
      },
      {
        id: "reef",
        name: "The reef dome",
        blurb: "A glass dome on the sea floor. Light ripples, bubbles rise, kelp sways.",
        pad: ["#fff0c8", "#dcc592", "#a88d5c", "#2f2714"],
        lit: "rgba(170,240,255,.18)",
        shade: "rgba(0,40,70,.32)",
        bg(H4) {
          H4.sky(["#2aa3c4", "#12719c", "#0a4a78", "#083660"], 0, 92);
          H4.glow(160, -6, 150, "rgba(210,255,255,.6)", 0.8, 0.6);
          H4.ridge(66, 8, 44, "#0b4470");
          H4.ridge(78, 5, 30, "#093759");
          const branch = (x, y, len, a, w, c) => {
            if (len < 2) return;
            const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
            H4.line([[x, y], [x2, y2]], c, w);
            branch(x2, y2, len * 0.72, a - 0.42, w * 0.74, c);
            branch(x2, y2, len * 0.7, a + 0.38, w * 0.74, c);
          };
          const fan = (x, y, s, c) => branch(x, y, 7 * s, -1.57, 2 * s, c), tube = (x, y, s, c, dark) => [[-3, 8], [0, 12], [3, 6.5]].forEach(([d, h]) => {
            H4.box(x + (d - 1.6) * s, y - h * s, 3.2 * s, h * s, 1.4 * s, c);
            H4.ell(x + d * s, y - h * s + 0.8 * s, 1.6 * s, 0.8 * s, dark);
          }), brain = (x, y, s, c, dark) => {
            H4.path(`M${x - 6 * s},${y}C${x - 6.4 * s},${y - 8 * s} ${x + 6.4 * s},${y - 8 * s} ${x + 6 * s},${y}Z`, c);
            for (let i = -2; i < 3; i++) H4.line([[x + i * 2.2 * s, y - 0.4], [x + i * 1.8 * s + 0.6 * s, y - 2.6 * s], [x + i * 1.3 * s, y - 4.6 * s]], dark, 0.5 * s);
          };
          const set = [["#ff6f7d", "#a8323f"], ["#ffb04a", "#a8641a"], ["#b884ec", "#6a3aa0"], ["#ffe07a", "#a88a2a"], ["#ff9ac2", "#a84a72"]];
          for (let i = 0; i < 17; i++) {
            const x = i * 20 + i % 3 * 5 - 2, [c, d] = set[i % 5], s = 0.85 + i % 4 * 0.2;
            [() => fan(x, 89, s, c), () => tube(x, 89, s, c, d), () => brain(x, 89, s, c, d)][i % 3]();
          }
          H4.ground(87, ["#a99a72", "#cdb988", "#ead7a4"]);
          H4.scatter(40, 90, (x, y, k) => {
            H4.a(0.5);
            H4.line([[x - 14 * k, y], [x - 5 * k, y - 1.2 * k], [x + 4 * k, y + 0.4 * k], [x + 14 * k, y - 0.6 * k]], "#97855a", 0.8 * k);
            H4.a(1);
          }, (d) => d > 1.05);
          const star = (x, y, r, c) => H4.poly(Array.from({ length: 10 }, (_, i) => {
            const a = i / 10 * 6.283 - 1.57, q = i % 2 ? r * 0.45 : r;
            return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.55];
          }), c);
          star(34, 108, 5, "#ff7a5a");
          star(296, 104, 4, "#ff9ac2");
          star(300, 172, 7, "#ffb04a");
          H4.ring(1.03, "#9c8a5e");
          H4.inRing(1, () => {
            H4.ground(98, ["#dcc690", "#efdcab", "#fbedc4"]);
            for (const k of [0.9, 0.78, 0.66]) H4.ringLine(k, "rgba(160,138,90,.4)", 0.7);
            H4.a(0.42);
            H4.scatter(56, 98, (x, y, k) => H4.line([[x - 8 * k, y], [x - 3 * k, y - 2 * k], [x + 3 * k, y - 0.4 * k], [x + 8 * k, y - 2.4 * k]], "#ffffff", 0.6 * k));
            H4.a(1);
          });
          H4.dome("#bfeeff", 0.8);
          H4.wheel("#c4ae78", "#08385a", "REEF DOME");
          H4.vignette(0.36);
        },
        back(D) {
          const T7 = D.reduce ? 1 : D.T;
          D.lighter();
          for (let i = 0; i < 6; i++) {
            const x = 20 + i * 55 + Math.sin(T7 * 0.4 + i) * 10;
            D.ray(x, 14, 40, "159,230,255", 0.13 + 0.06 * Math.sin(T7 + i));
          }
          D.normal();
          for (let i = 0; i < 6; i++) {
            const dir = i % 2 ? 1 : -1, k = (T7 * (0.04 + i * 8e-3) + i * 0.3) % 1, x = dir > 0 ? -20 + k * 360 : 340 - k * 360, y = 38 + i * 6.4 + Math.sin(T7 * 2 + i) * 2, c = ["#ffcf4a", "#ff6a4a", "#9ad8ff", "#ffffff", "#ff9a3a", "#c89aff"][i], w = Math.sin(T7 * 7 + i) * 0.8, p = (dx) => x + dx * dir;
            D.path(`M${p(-3)},${y}L${p(-7)},${y - 2.6 + w}L${p(-6)},${y}L${p(-7)},${y + 2.6 + w}Z`, c);
            D.ell(x, y, 4.4, 2.6, c);
            D.path(`M${p(-1)},${y - 2.4}C${p(0)},${y - 4.4} ${p(2)},${y - 3.6} ${p(2)},${y - 2.2}Z`, c);
            D.a(0.8);
            D.path(`M${p(0.4)},${y - 2.5}L${p(1.6)},${y - 2.3}L${p(1.4)},${y + 2.3}L${p(0.2)},${y + 2.5}Z`, "#ffffff");
            D.a(1);
            D.dot(p(2.7), y - 0.5, 0.6, "#0a1626");
          }
          for (let i = 0; i < 8; i++) {
            const bx = 8 + i * 43 + i % 2 * 12, at2 = (j) => [bx + Math.sin(T7 * 1.2 + j * 0.5 + i) * j * 0.42, 90 - j * 4.4];
            for (let j = 1; j < 9; j++) {
              const [x, y] = at2(j), d = j % 2 ? 1 : -1;
              D.path(`M${x},${y}C${x + d * 2},${y - 2.6} ${x + d * 5},${y - 3} ${x + d * 6.4},${y - 5}C${x + d * 5.4},${y - 0.6} ${x + d * 2},${y + 0.8} ${x},${y}Z`, j % 3 ? "#2f9a58" : "#4cc070");
            }
            D.line(Array.from({ length: 10 }, (_, j) => at2(j)), "#1f7a46", 0.9);
          }
        },
        front(D) {
          if (D.reduce) return;
          for (let i = 0; i < 26; i++) {
            const k = (D.T * (0.08 + i % 4 * 0.025) + i * 0.17) % 1, x = i * 53 % 320 + Math.sin(D.T * 2 + i) * 3, y = 185 - k * 195, r = 0.6 + i % 4 * 0.45;
            D.a(0.75);
            D.ringAt(x, y, r, r, "#e4fbff", 0.3);
            D.dot(x - r * 0.35, y - r * 0.35, r * 0.28, "#ffffff");
          }
          D.a(1);
        }
      },
      {
        id: "storm",
        name: "Storm cliff",
        blurb: "A headland in a thunderstorm. The sky splits on every big hit.",
        pad: ["#9aa2b2", "#6c7486", "#454c5c", "#0e1014"],
        lit: "rgba(200,220,255,.12)",
        shade: "rgba(6,10,28,.4)",
        bg(H4) {
          H4.sky(["#0c101c", "#1c2438", "#36425e", "#5a6a88"], 0, 78);
          for (let i = 0; i < 30; i++) {
            const x = i * 47 % 350 - 15, y = 2 + i % 5 * 6.5, w = 24 + i % 4 * 7;
            H4.ell(x, y, w, 8.5, ["#1c2334", "#262f44", "#323d56"][i % 3]);
            H4.a(0.4);
            H4.ell(x - 5, y - 3.4, w * 0.6, 3.6, "#5a6888");
            H4.a(1);
          }
          H4.r(0, 66, AW3, 24, H4.grad(66, 88, ["#3a5a78", "#1c3a58", "#0e2238"]));
          H4.r(0, 66, AW3, 0.5, "#8aa4c0");
          for (let i = 0; i < 60; i++) {
            const y = 68 + H4.rnd() * 14, x = H4.rnd() * AW3, w = 2 + (y - 66) * 0.4;
            H4.a(0.55);
            H4.line([[x - w, y], [x - w * 0.3, y - 0.6], [x + w * 0.4, y - 0.2], [x + w, y - 0.5]], "#a8c4dc", 0.4);
            H4.a(1);
          }
          H4.path("M246,90C254,82 262,80 270,79L306,78L320,80L320,92L246,92Z", "#2a303c");
          H4.path("M270,79L306,78L320,80L320,83C300,81 280,82 262,85Z", "#4a5464");
          H4.poly([[286, 44], [298, 44], [300.6, 80], [283.4, 80]], "#f4f7fb");
          for (let i = 0; i < 4; i += 2) {
            const y = 49 + i * 8, d = (y - 44) * 0.072;
            H4.poly([[286 - d, y], [298 + d, y], [298 + d + 0.55, y + 7.6], [286 - d - 0.55, y + 7.6]], "#e0383b");
          }
          H4.a(0.32);
          H4.poly([[294, 44], [298, 44], [300.6, 80], [294.6, 80]], "#101828");
          H4.a(1);
          H4.box(283.6, 42.6, 16.8, 2, 0.5, "#2a303c");
          H4.box(287, 35.6, 10, 7.2, 0.8, "#fff3c4");
          for (const x of [287, 291.7, 296.4]) H4.r(x, 35.6, 0.6, 7.2, "#2a303c");
          H4.path("M285.6,36L292,30.6L298.4,36Z", "#c03034");
          H4.box(290, 73, 4, 7, 1.6, "#2a303c");
          H4.ground(88, ["#24402e", "#2f5238", "#3d6642"]);
          H4.scatter(110, 89, (x, y, k) => {
            const c = H4.rnd() < 0.5 ? "#5a8a52" : "#1c3626";
            for (const d of [0.6, 2, 3.4]) H4.line([[x, y], [x + d * k, y - 1.8 * k], [x + (d + 1.6) * k, y - 2.8 * k]], c, 0.5 * k);
          }, (d) => d > 1.05);
          H4.ring(1.045, "#1a2a22");
          H4.ring(1.02, "#8b93a4");
          H4.inRing(0.99, () => {
            H4.ground(98, ["#4a5160", "#5b6373", "#6e7687"]);
            for (const k of [0.84, 0.68, 0.52]) H4.ringLine(k, "#3a404d", 0.8);
            for (let i = 0; i < 26; i++) {
              const a = i / 26 * 6.283, q = i % 2 ? [0.52, 0.84] : [0.68, 1];
              H4.line([[160 + Math.cos(a) * 138 * q[0], 140 + Math.sin(a) * 40 * q[0]], [160 + Math.cos(a) * 138 * q[1], 140 + Math.sin(a) * 40 * q[1]]], "#3a404d", 0.7);
            }
            for (const [x, y, w] of [[80, 122, 20], [230, 162, 26], [120, 170, 22], [250, 132, 14]]) {
              H4.a(0.45);
              H4.ell(x, y, w, w * 0.18, "#26303f");
              H4.a(0.35);
              H4.ell(x - w * 0.2, y - 0.5, w * 0.6, w * 0.06, "#c4d4ec");
              H4.a(1);
            }
          });
          H4.wheel("#2a2e3a", "#9fd2ff", "STORM CLIFF");
          H4.vignette(0.48);
        },
        back(D) {
          const an = D.reduce ? 2.6 : D.T * 1.2, dx = Math.cos(an);
          D.lighter();
          D.beam(292, 39, 292 + dx * 210, 39, 18, "255,246,214", 0.34 * Math.abs(dx));
          D.glow(292, 39, 12, "rgba(255,240,190,.9)", 0.7);
          D.normal();
          D.bolt = D.bolt || { t: -9 };
          if (!D.reduce && (Math.random() < 4e-3 || D.hype > 0.7 && D.T - D.bolt.t > 1.2)) D.bolt = { t: D.T, x: 30 + Math.random() * 240 };
          const k = D.T - D.bolt.t;
          if (k < 0.35 && !D.reduce) {
            D.a(0.35 * (1 - k / 0.35));
            D.r(0, 0, 320, 180, "#dfe8ff");
            D.a(1);
            D.zap(D.bolt.x, 0, D.bolt.x + 20, 70, "#ffffff");
          }
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.36);
          for (let i = 0; i < 110; i++) {
            const k = (D.T * 2.2 + i * 0.091) % 1, x = i * 43 % 360 - k * 40, y = k * 200 - 10;
            D.line([[x, y], [x - 1.4, y + 7]], "#c4d2e8", 0.35);
          }
          D.a(1);
        }
      }
    ];
    return THEMES;
  })();

  // ../CrankHog/src/renderer/src/features/battles/arena/backdrop.js
  var AW = 320;
  var AH = 180;
  var RING = { x: 160, y: 140, rx: 138, ry: 40 };
  var DISPLAY = (px2, weight = 700) => `${weight} semi-condensed ${px2}px "Saira Variable", sans-serif`;
  var HAIR = ["#1a1412", "#2e1f17", "#4a3222", "#7a5a34", "#22242c"];
  function backdropKit(g, S4, crowd, TC2) {
    let seed = 11;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const px2 = (v) => Math.round(v * S4);
    const shape = (pts) => {
      g.beginPath();
      pts.forEach(([x, y], i) => i ? g.lineTo(x * S4, y * S4) : g.moveTo(x * S4, y * S4));
      g.closePath();
    };
    const H4 = {
      rnd,
      a: (v) => {
        g.globalAlpha = v;
      },
      /** A box on whole device pixels, so two that meet never show a seam. */
      r: (x, y, w, h, f) => {
        g.fillStyle = f;
        g.fillRect(px2(x), px2(y), Math.max(1, px2(x + w) - px2(x)), Math.max(1, px2(y + h) - px2(y)));
      },
      box: (x, y, w, h, rad2, f) => {
        g.fillStyle = f;
        g.beginPath();
        g.roundRect(x * S4, y * S4, w * S4, h * S4, rad2 * S4);
        g.fill();
      },
      ell: (x, y, rx, ry, f) => {
        g.fillStyle = f;
        g.beginPath();
        g.ellipse(x * S4, y * S4, rx * S4, ry * S4, 0, 0, 7);
        g.fill();
      },
      poly: (pts, f) => {
        g.fillStyle = f;
        shape(pts);
        g.fill();
      },
      path: (d, f) => {
        g.save();
        g.scale(S4, S4);
        g.fillStyle = f;
        g.fill(new Path2D(d));
        g.restore();
      },
      /** Draws `fn` only inside the shape `d`. */
      clip: (d, fn) => {
        g.save();
        const m2 = new Path2D();
        m2.addPath(new Path2D(d), new DOMMatrix([S4, 0, 0, S4, 0, 0]));
        g.clip(m2);
        fn();
        g.restore();
      },
      words: (t, x, y, size, c) => {
        g.fillStyle = c;
        g.font = DISPLAY(size * S4);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(t, x * S4, y * S4);
      },
      line: (pts, c, w) => {
        g.strokeStyle = c;
        g.lineWidth = w * S4;
        g.lineCap = "round";
        g.lineJoin = "round";
        g.beginPath();
        pts.forEach(([x, y], i) => i ? g.lineTo(x * S4, y * S4) : g.moveTo(x * S4, y * S4));
        g.stroke();
      },
      /** Top to bottom through `cols`, evenly. */
      grad: (y0, y1, cols) => {
        const l = g.createLinearGradient(0, y0 * S4, 0, y1 * S4);
        cols.forEach((c, i) => l.addColorStop(i / Math.max(1, cols.length - 1), c));
        return l;
      },
      sky: (cols, y0, y1) => {
        g.fillStyle = H4.grad(y0, y1, cols);
        g.fillRect(0, px2(y0), px2(AW) + 1, px2(y1) - px2(y0));
      },
      glow: (x, y, r, c, a = 1, flat = 1) => {
        g.save();
        g.globalAlpha = a;
        g.translate(x * S4, y * S4);
        g.scale(1, flat);
        const l = g.createRadialGradient(0, 0, 0, 0, 0, r * S4);
        l.addColorStop(0, c);
        l.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = l;
        g.fillRect(-r * S4, -r * S4, 2 * r * S4, 2 * r * S4);
        g.restore();
      },
      stars: (n2, ymax, cols = ["#dfe9ff", "#7f92bd"]) => {
        for (let i = 0; i < n2; i++) {
          const x = rnd() * AW, y = rnd() * ymax, big = rnd() < 0.16;
          g.globalAlpha = 0.45 + rnd() * 0.55;
          H4.ell(x, y, big ? 0.55 : 0.32, big ? 0.55 : 0.32, big ? cols[0] : cols[1]);
        }
        g.globalAlpha = 1;
      },
      /** Hills across the whole width: a rolling line (`sharp`: peaks), lit along its top. */
      ridge: (base, amp, step, col, { sharp = false, lit = null } = {}) => {
        const pts = [];
        for (let x = -step; x <= AW + step; x += step) pts.push([x + (rnd() - 0.5) * step * 0.5, base + (rnd() - 0.6) * amp * 2]);
        const top = () => {
          g.moveTo(pts[0][0] * S4, pts[0][1] * S4);
          for (let i = 1; i < pts.length; i++) {
            const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
            if (sharp) g.lineTo(bx * S4, by * S4);
            else g.bezierCurveTo((ax + bx) / 2 * S4, ay * S4, (ax + bx) / 2 * S4, by * S4, bx * S4, by * S4);
          }
        };
        g.fillStyle = col;
        g.beginPath();
        top();
        g.lineTo((AW + step) * S4, AH * S4);
        g.lineTo(-step * S4, AH * S4);
        g.fill();
        if (lit) {
          g.strokeStyle = lit;
          g.lineWidth = 0.7 * S4;
          g.lineJoin = "round";
          g.beginPath();
          top();
          g.stroke();
        }
      },
      /** The floor from the back wall to the front. */
      ground: (y0, cols) => {
        g.fillStyle = H4.grad(y0, AH, cols);
        g.fillRect(0, px2(y0), px2(AW) + 1, px2(AH) - px2(y0) + 1);
      },
      /** The ring at `k` times its size. */
      ring: (k, f) => H4.ell(RING.x, RING.y, RING.rx * k, RING.ry * k, f),
      ringLine: (k, c, w) => {
        g.strokeStyle = c;
        g.lineWidth = w * S4;
        g.beginPath();
        g.ellipse(RING.x * S4, RING.y * S4, RING.rx * k * S4, RING.ry * k * S4, 0, 0, 7);
        g.stroke();
      },
      /** Draws `fn` only inside the ring (or, `out`, only outside it, below y0). */
      inRing: (k, fn, out = null) => {
        g.save();
        g.beginPath();
        if (out !== null) g.rect(0, out * S4, AW * S4 + 1, AH * S4);
        g.ellipse(RING.x * S4, RING.y * S4, RING.rx * k * S4, RING.ry * k * S4, 0, 0, 7);
        g.clip(out !== null ? "evenodd" : "nonzero");
        fn();
        g.restore();
      },
      /** Stripes running away to a point behind the back wall. */
      fan: (n2, f, vy = 20) => {
        for (let i = 0; i < n2; i += 2) {
          const x0 = -260 + i / n2 * 840, x1 = -260 + (i + 1) / n2 * 840;
          H4.poly([[160, vy], [x1, 190], [x0, 190]], f);
        }
      },
      /** Boards or courses across the floor, closer together the further off they are. */
      rows: (y0, n2, c, w = 0.5) => {
        for (let i = 1; i <= n2; i++) {
          const y = y0 + (AH + 6 - y0) * (i / n2) ** 1.9;
          H4.line([[0, y], [AW, y]], c, w * (0.35 + 0.65 * (i / n2)));
        }
      },
      /** `n` flat marks scattered on the floor, sized by how near they are: fn(x, y, size, i). */
      scatter: (n2, y0, fn, where = null) => {
        for (let i = 0, tries = 0; i < n2 && tries < n2 * 12; tries++) {
          const y = y0 + (AH - y0) * rnd() ** 0.8, x = rnd() * AW, d = Math.hypot((x - RING.x) / RING.rx, (y - RING.y) / RING.ry);
          if (where && !where(d, x, y)) continue;
          fn(x, y, 0.35 + 0.65 * ((y - y0) / (AH - y0)), i++);
        }
      },
      crowd: (x, y, shirt, skin) => crowd.push({ x, y, shirt, skin, hair: HAIR[Math.floor(rnd() * HAIR.length)], ph: rnd() * 6.28, hype: rnd() }),
      /** Rows of seats full of people; `skip(x, y)` leaves a place empty. */
      tiers: (tiers, shirts, skins, skip = () => false) => tiers.forEach(([y, h, f], t) => {
        H4.r(0, y, AW, h, H4.grad(y, y + h, [f, "#0a1020"]));
        H4.r(0, y + h - 0.8, AW, 0.8, "#070b16");
        H4.r(0, y + h - 0.3, AW, 0.3, "#3a4766");
        for (let x = 1.5 + t % 2 * 2.2; x < AW - 2; x += 4.4) {
          if (rnd() < 0.07) continue;
          const jx = x + (rnd() - 0.5) * 0.9;
          const set = rnd() < 0.2 ? shirts[0] : shirts[1], shirt = set[Math.floor(rnd() * set.length)], skin = skins[Math.floor(rnd() * skins.length)];
          if (!skip(jx, y)) H4.crowd(jx, y + 3.4, shirt, skin);
        }
      }),
      /** The wheel in the middle: the four types' colours round the arena's name. */
      wheel: (bg, fg, label2) => {
        const { x, y } = RING, cy = y - 8, cols = Object.values(TC2);
        for (let k = 0; k < 4; k++) {
          g.globalAlpha = 0.4;
          g.fillStyle = cols[k];
          g.beginPath();
          g.moveTo(x * S4, cy * S4);
          g.ellipse(x * S4, cy * S4, 46 * S4, 13 * S4, 0, k * Math.PI / 2 + 0.03, (k + 1) * Math.PI / 2 - 0.03);
          g.fill();
        }
        g.globalAlpha = 1;
        H4.ell(x, cy, 37, 10.2, bg);
        g.strokeStyle = fg;
        g.globalAlpha = 0.45;
        g.lineWidth = 0.5 * S4;
        g.beginPath();
        g.ellipse(x * S4, cy * S4, 47.6 * S4, 13.6 * S4, 0, 0, 7);
        g.stroke();
        g.beginPath();
        g.ellipse(x * S4, cy * S4, 35 * S4, 9.4 * S4, 0, 0, 7);
        g.stroke();
        g.save();
        g.globalAlpha = 0.85;
        g.translate(x * S4, cy * S4);
        g.scale(1, 0.62);
        g.fillStyle = fg;
        g.font = DISPLAY((label2.length > 10 ? 9 : label2.length > 8 ? 10.5 : 13) * S4);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(label2, 0, 0.4 * S4);
        g.restore();
        g.globalAlpha = 1;
      },
      /** A cage or a glass dome's ribs, over everything behind the ring. */
      dome: (col, w = 0.7) => {
        g.strokeStyle = col;
        g.globalAlpha = 0.55;
        g.lineWidth = w * S4;
        for (let i = 0; i <= 10; i++) {
          const x = i / 10 * AW;
          g.beginPath();
          g.moveTo(x * S4, 86 * S4);
          g.quadraticCurveTo((160 + (x - 160) * 0.3) * S4, -30 * S4, 160 * S4, -10 * S4);
          g.stroke();
        }
        for (let j = 0; j < 4; j++) {
          g.beginPath();
          g.ellipse(160 * S4, 86 * S4, (170 - j * 30) * S4, (70 - j * 22 + 0.01) * S4, 0, Math.PI, 2 * Math.PI);
          g.stroke();
        }
        g.globalAlpha = 1;
      },
      /** The big screen over the stands (the arena writes on it). */
      board: () => {
        for (const x of [116, 200]) {
          H4.r(x, 30, 4, 44, H4.grad(30, 74, ["#3a4668", "#1c2338"]));
          H4.r(x, 30, 0.8, 44, "#5a688c");
        }
        H4.box(110, 1.5, 100, 31, 2.5, "#05070f");
        H4.box(110.8, 2.3, 98.4, 29.4, 2, "#2b3654");
        H4.box(112.4, 3.4, 95.2, 27.2, 1.2, "#0b1430");
      },
      /** Darkens the picture's edges, so the eye goes to the ring. */
      vignette: (a = 0.5) => {
        const l = g.createRadialGradient(160 * S4, 112 * S4, 90 * S4, 160 * S4, 104 * S4, 215 * S4);
        l.addColorStop(0, "rgba(3,5,14,0)");
        l.addColorStop(1, `rgba(3,5,14,${a})`);
        g.fillStyle = l;
        g.fillRect(0, 0, px2(AW) + 1, px2(AH) + 1);
      },
      /** The pads the pets stand on. `pad`: top, inner, side, under. */
      pads: (list, pad) => {
        for (const [p, k] of list) {
          const d = 6.5 * k, x0 = p.x - p.rx, x1 = p.x + p.rx;
          const side = g.createLinearGradient(x0 * S4, 0, x1 * S4, 0);
          side.addColorStop(0, pad[3]);
          side.addColorStop(0.3, pad[2]);
          side.addColorStop(0.55, pad[1]);
          side.addColorStop(1, pad[3]);
          H4.glow(p.x, p.y + d, p.rx * 1.35, "rgba(0,0,0,.75)", 0.8, 0.3);
          g.fillStyle = side;
          g.beginPath();
          g.ellipse(p.x * S4, (p.y + d) * S4, p.rx * S4, p.ry * S4, 0, 0, Math.PI);
          g.lineTo(x0 * S4, p.y * S4);
          g.ellipse(p.x * S4, p.y * S4, p.rx * S4, p.ry * S4, 0, Math.PI, 0, true);
          g.lineTo(x1 * S4, (p.y + d) * S4);
          g.fill();
          g.strokeStyle = pad[3];
          g.lineWidth = 0.5 * S4;
          g.globalAlpha = 0.6;
          for (let i = 1; i < 14; i++) {
            const a = i / 14 * Math.PI, x = p.x + Math.cos(a) * p.rx, y = p.y + Math.sin(a) * p.ry;
            g.beginPath();
            g.moveTo(x * S4, y * S4);
            g.lineTo(x * S4, (y + d) * S4);
            g.stroke();
          }
          g.globalAlpha = 1;
          H4.ell(p.x, p.y, p.rx, p.ry, pad[0]);
          g.fillStyle = H4.grad(p.y - p.ry, p.y + p.ry, [pad[2], pad[1]]);
          g.beginPath();
          g.ellipse(p.x * S4, (p.y + 0.2) * S4, (p.rx - 3 * k) * S4, (p.ry - 1.1 * k) * S4, 0, 0, 7);
          g.fill();
          g.strokeStyle = pad[0];
          g.globalAlpha = 0.5;
          g.lineWidth = 0.4 * S4;
          g.beginPath();
          g.ellipse(p.x * S4, p.y * S4, p.rx * 0.6 * S4, p.ry * 0.6 * S4, 0, 0, 7);
          g.stroke();
          g.globalAlpha = 1;
        }
      }
    };
    return H4;
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pets/ink.ts
  var ONE = [1, 0, 0, 1, 0, 0];
  var mul = (m2, n2) => [
    m2[0] * n2[0] + m2[2] * n2[1],
    m2[1] * n2[0] + m2[3] * n2[1],
    m2[0] * n2[2] + m2[2] * n2[3],
    m2[1] * n2[2] + m2[3] * n2[3],
    m2[0] * n2[4] + m2[2] * n2[5] + m2[4],
    m2[1] * n2[4] + m2[3] * n2[5] + m2[5]
  ];
  var NIGHT2 = "#0b1428";
  var rgb = (hex2) => [1, 3, 5].map((i) => parseInt(hex2.slice(i, i + 2), 16));
  function mix2(a, b2, k) {
    const [p, q] = [rgb(a), rgb(b2)];
    return `#${p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
  }
  var BIG = "M-500,-500H500V500H-500Z";
  var paths = /* @__PURE__ */ new Map();
  function path2d(d) {
    let p = paths.get(d);
    if (!p) {
      if (paths.size > 600) paths.clear();
      p = new Path2D(d);
      paths.set(d, p);
    }
    return p;
  }
  var Ink = class {
    constructor() {
      __publicField(this, "shapes", []);
      __publicField(this, "m", ONE);
    }
    /** Draws `fn`'s shapes moved to (x, y), turned by `rot` radians and sized. */
    at(x, y, rot2, fn, sx = 1, sy = sx) {
      const was = this.m;
      const c = Math.cos(rot2);
      const s = Math.sin(rot2);
      this.m = mul(was, [c * sx, s * sx, -s * sy, c * sy, x, y]);
      fn();
      this.m = was;
    }
    /** A solid part, lit and shaded. */
    body(path2, fill2, o = {}) {
      this.shapes.push({
        kind: "body",
        path: path2,
        m: this.m,
        fill: fill2,
        hi: o.hi ?? mix2(fill2, "#fff4d8", 0.38),
        lo: o.lo ?? mix2(fill2, "#141a3c", 0.36),
        depth: o.depth ?? 2.4,
        width: 0,
        alpha: o.alpha ?? 1,
        outline: o.outline ?? true,
        edge: o.edge ?? false
      });
    }
    /** A flat patch on top: a marking, an eye. */
    mark(path2, fill2, alpha2 = 1) {
      this.shapes.push({ kind: "mark", path: path2, m: this.m, fill: fill2, hi: "", lo: "", depth: 0, width: 0, alpha: alpha2, outline: false, edge: false });
    }
    line(path2, fill2, width, alpha2 = 1) {
      this.shapes.push({ kind: "line", path: path2, m: this.m, fill: fill2, hi: "", lo: "", depth: 0, width, alpha: alpha2, outline: false, edge: false });
    }
    /** Puts it all down on `g`, whose transform says where and how big. */
    draw(g, outline2 = 1.5) {
      g.lineJoin = "round";
      g.lineCap = "round";
      g.strokeStyle = NIGHT2;
      for (const s of this.shapes) {
        if (!s.outline) continue;
        g.save();
        g.transform(...s.m);
        g.lineWidth = outline2 * 2 / Math.sqrt(Math.abs(s.m[0] * s.m[3] - s.m[1] * s.m[2]));
        g.stroke(path2d(s.path));
        g.restore();
      }
      for (const s of this.shapes) {
        const p = path2d(s.path);
        g.save();
        g.transform(...s.m);
        g.globalAlpha *= s.alpha;
        if (s.kind === "line") {
          g.strokeStyle = s.fill;
          g.lineWidth = s.width;
          g.stroke(p);
        } else {
          if (s.edge) {
            g.strokeStyle = mix2(s.lo, NIGHT2, 0.55);
            g.lineWidth = 1.5;
            g.stroke(p);
          }
          g.fillStyle = s.fill;
          g.fill(p);
          if (s.kind === "body" && s.depth > 0) {
            g.clip(p);
            for (const [dx, dy, c] of [
              [-0.25, -1, s.lo],
              [-0.3, 0.55, s.hi]
            ]) {
              const rim = new Path2D(BIG);
              rim.addPath(p, { a: 1, b: 0, c: 0, d: 1, e: dx * s.depth, f: dy * s.depth });
              g.fillStyle = c;
              g.fill(rim, "evenodd");
            }
          }
        }
        g.restore();
      }
    }
  };
  var n = (v) => Math.round(v * 100) / 100;
  var oval = (x, y, rx, ry = rx) => `M${n(x - rx)},${n(y)}a${n(rx)},${n(ry)} 0 1,0 ${n(rx * 2)},0a${n(rx)},${n(ry)} 0 1,0 ${n(-rx * 2)},0Z`;
  function limb(pts) {
    const left = [];
    const right = [];
    pts.forEach(([x, y, r], i) => {
      const [ax, ay] = pts[Math.max(0, i - 1)];
      const [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
      const len = Math.hypot(bx - ax, by - ay) || 1;
      const nx = -(by - ay) / len;
      const ny = (bx - ax) / len;
      left.push(`${n(x + nx * r)},${n(y + ny * r)}`);
      right.unshift(`${n(x - nx * r)},${n(y - ny * r)}`);
    });
    const smooth2 = (p) => {
      const v = p.map((s) => s.split(",").map(Number));
      let d = "";
      for (let i = 1; i < v.length - 1; i++) d += `Q${v[i][0]},${v[i][1]} ${n((v[i][0] + v[i + 1][0]) / 2)},${n((v[i][1] + v[i + 1][1]) / 2)}`;
      return `${d}L${v[v.length - 1][0]},${v[v.length - 1][1]}`;
    };
    const end = Math.max(0.1, pts[pts.length - 1][2]);
    const start = Math.max(0.1, pts[0][2]);
    return `M${left[0]}${smooth2(left)}A${end},${end} 0 0,0 ${right[0]}${smooth2(right)}A${start},${start} 0 0,0 ${left[0]}Z`;
  }
  function eye(k, x, y, r, m2, o) {
    const shut = m2.hurt || m2.t > 0 && (m2.t + x) % 3.7 < 0.12;
    if (shut) {
      k.line(m2.hurt ? `M${n(x - r)},${n(y - r * 0.8)}L${n(x + r * 0.7)},${n(y)}L${n(x - r)},${n(y + r * 0.8)}` : `M${n(x - r)},${n(y)}Q${n(x)},${n(y + r * 0.6)} ${n(x + r)},${n(y)}`, NIGHT2, r * 0.42);
      return;
    }
    k.mark(oval(x, y, r * 1.22), NIGHT2);
    k.mark(oval(x, y, r), o.white ?? "#fbfdff");
    k.mark(oval(x + r * 0.28, y + r * 0.08, r * 0.68, r * 0.76), o.iris ?? "#3a2412");
    k.mark(oval(x + r * 0.36, y + r * 0.1, r * 0.36, r * 0.46), "#05070f");
    k.mark(oval(x + r * 0.02, y - r * 0.34, r * 0.26), "#ffffff");
    const drop = o.brow ?? (m2.tired ? -0.1 : 0.3);
    k.mark(`M${n(x - r * 1.35)},${n(y - r * 1.35)}H${n(x + r * 1.35)}V${n(y - r * (0.72 - drop))}L${n(x - r * 1.35)},${n(y - r * (0.72 + drop * 0.6))}Z`, o.lid);
    k.line(`M${n(x - r * 1.2)},${n(y - r * (0.72 + drop * 0.6))}L${n(x + r * 1.25)},${n(y - r * (0.72 - drop))}`, NIGHT2, r * 0.32);
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pets/birds.ts
  var FOOT = "#ec7a1c";
  function webbed(k, x, h, colour, s = 1) {
    k.body(limb([[x, -h, 1.5 * s], [x + 0.4 * s, -2 * s, 1.3 * s]]), colour, { depth: 0.8 });
    k.body(`M${x - 3 * s},0Q${x - 2 * s},${-3.4 * s} ${x + 1 * s},${-3.2 * s}Q${x + 6 * s},${-2.6 * s} ${x + 8 * s},0Q${x + 5.6 * s},${-0.9 * s} ${x + 3.6 * s},${0.3 * s}Q${x + 1 * s},${-0.8 * s} ${x - 3 * s},0Z`, colour, { depth: 1 });
  }
  function pigeon(k, m2) {
    const b2 = Math.sin(m2.t * 3) * 0.6;
    const bob = Math.max(0, Math.sin(m2.t * 1.7)) ** 6 * 2.5;
    const grey = "#8f9bb2";
    k.body(`M-16,-19L-35,-11Q-36,-8.5 -33,-7.5L-14,-9Z`, "#5b6478", { depth: 1.6 });
    k.line("M-33,-9.4L-18,-13.4", "#3f475a", 1);
    webbed(k, -5, 12, "#c4543e", 0.85);
    webbed(k, 4, 12, "#d9644a", 0.95);
    k.body(`M-21,-17C-20,-29 -6,${-34 - b2} 7,-32C17,-30 19,-20 14,-13C9,-6 -6,-5 -14,-9C-19,-11 -21,-13 -21,-17Z`, grey, { depth: 3.4 });
    k.mark(`M-6,-8C2,-6 11,-8 14.5,-14C16,-20 14,-26 11,-28C10,-18 4,-11 -6,-8Z`, "#c3a5b8", 0.55);
    k.at(bob, -bob * 0.4, 0, () => {
      k.body(`M0,-28C3,-36 7,-42 13,-43C20,-42 21,-36 18,-30C17,-25 14,-20 9,-19C3,-20 0,-24 0,-28Z`, "#3f9f8c", { hi: "#8ff0cf", lo: "#5a4a9c", depth: 3.2 });
      k.line("M6,-32Q10,-29.5 15,-31M5,-28Q9.5,-25.5 15,-27.5M6.5,-24Q9.5,-22.6 12.6,-23.8", "#b08ae0", 1, 0.75);
      k.body(`M22.5,-44.5L31,-41.2Q31.6,-39.9 30,-39.6L22,-39.8Z`, "#3a4152", { depth: 1 });
      k.body(oval(16.5, -44.5, 8.2, 7.6), grey, { depth: 2.4 });
      k.body(oval(23, -44.6, 2.4, 1.7), "#f0f2f6", { depth: 0.7, outline: false });
      eye(k, 18.2, -45.4, 3, m2, { iris: "#1b1d22", white: "#ff9a2e", lid: grey });
    });
    k.body(`M4,-28C-6,${-31 - b2} -18,-26 -30,-13C-22,-11 -8,-10 1,-15C7,-19 8,-25 4,-28Z`, "#b4bfd1", { depth: 2.6, edge: true, outline: false });
    k.mark("M-9,-27.4L-4,-29L-8,-12.6L-13,-12.2ZM-17,-23.4L-12.6,-26L-16.4,-12.2L-21,-12.2Z", "#4a5266");
    k.line("M-29,-13.4C-20,-14 -10,-14 -1,-18", "#7a86a0", 1);
  }
  function oneGoose(k, m2, phase) {
    const t = m2.t + phase;
    const b2 = Math.sin(t * 2.6) * 0.6;
    const sway = Math.sin(t * 1.9) * 1.4;
    const honk = m2.t > 0 && t % 5 > 4.3 ? Math.abs(Math.sin(t * 16)) : 0;
    const white = "#f3f5f8";
    const shade8 = { lo: "#aebad0", hi: "#ffffff" };
    webbed(k, -7, 14, "#d0600f", 0.95);
    webbed(k, 3, 14, FOOT, 1.05);
    k.body(`M-22,-26L-36,-33Q-37.5,-30 -34,-27L-37,-25Q-34,-19 -20,-17Z`, white, { ...shade8, depth: 2 });
    k.body(`M-26,-22C-26,-33 -10,${-37 - b2} 4,-35C16,-33 20,-24 15,-16C9,-8 -8,-8 -18,-12C-23,-14 -26,-17 -26,-22Z`, white, { ...shade8, depth: 4 });
    k.at(0, 0, 0, () => {
      k.body(limb([[7, -25, 8], [13 + sway * 0.2, -36, 5.8], [11 + sway * 0.6, -48, 4.6], [16 + sway, -58, 4.8]]), white, { ...shade8, depth: 2.6 });
      k.at(17 + sway, -60, honk * -0.12, () => {
        k.body(`M6,0.6Q15,${1 + honk * 3} 17,${2.4 + honk * 4}Q14,${4 + honk * 4} 5,4Z`, "#c8590c", { depth: 1 });
        if (honk) k.mark(`M6,1L14,${1.6 + honk}L6,${2.6 + honk}Z`, "#a8212b");
        k.body(`M5,-4.6Q9,-3.4 18.4,0.2Q19.4,1.8 17,2Q10,2.2 5,1.8Z`, FOOT, { depth: 1.2 });
        k.mark(oval(11.4, -1.5, 0.9, 0.5), "#8a3a06");
        k.body(oval(0.6, -1.2, 8, 7), white, { ...shade8, depth: 2.4 });
        k.mark("M5.6,-5.6Q8,-3 7.4,2.8Q4.6,0 5.6,-5.6Z", FOOT);
        eye(k, 2.8, -2.4, 2.7, m2, { iris: "#1a2c55", lid: "#dfe5ee", brow: 0.55 });
      });
    });
    k.body(`M5,-31C-6,${-36 - b2} -21,-31 -33,-19C-28,-17 -26,-17 -24,-17C-22,-14.6 -19,-14.4 -16,-15C-8,-13 3,-15 7,-22C8.6,-26 8,-29 5,-31Z`, "#ffffff", { hi: "#ffffff", lo: "#b7c3d8", depth: 3, edge: true, outline: false });
    k.line("M-24,-17C-17,-19 -10,-20 -4,-25M-16,-15C-9,-16.6 -3,-19 1,-24M-32,-19.4C-23,-22 -14,-25 -8,-29", "#a5b2ca", 1.1);
  }
  function goose(k, m2) {
    oneGoose(k, m2, 0);
  }
  function geese(k, m2) {
    k.at(-25, -5, 0, () => oneGoose(k, m2, 1.7), 0.76);
    k.at(25, -5, 0, () => oneGoose(k, m2, 3.1), 0.76);
    k.at(0, 0, 0, () => oneGoose(k, m2, 0), 0.94);
  }
  function duckling(k, m2, phase) {
    const hop2 = Math.max(0, Math.sin(m2.t * 5 + phase)) * 1.6;
    const y = "#ffd84a";
    webbed(k, 0, 4 + hop2, FOOT, 0.55);
    k.at(0, -hop2, 0, () => {
      k.body("M-9,-10Q-11,-13 -8,-13C-4,-15 3,-15 6,-11C8,-6 4,-2.6 -1,-2.8C-6,-3 -8,-6 -9,-10Z", y, { depth: 2, lo: "#d99a1c" });
      k.body("M9.6,-17.4L14.4,-15.8Q14.6,-14.8 13,-14.4L9,-14.6Z", FOOT, { depth: 0.7 });
      k.body(oval(5.6, -17.4, 5.4, 5.1), y, { depth: 1.7, lo: "#d99a1c" });
      k.line("M4,-22.4Q3.4,-25 5.6,-25.6", "#e0a81e", 1.2);
      eye(k, 7, -17.8, 1.7, m2, { iris: "#1b1d22", lid: y, brow: 0 });
      k.body("M-1,-10.6C-5,-11.6 -8,-9.6 -9,-7.4C-5,-5 0,-5.4 1,-8Z", "#ffe684", { depth: 1, outline: false, edge: true, lo: "#e0a81e" });
    });
  }
  function ducks(k, m2) {
    const b2 = Math.sin(m2.t * 2.8) * 0.5;
    const brown = "#96683f";
    k.at(-39, 0, 0, () => duckling(k, m2, 0));
    k.at(-20, 1.5, 0, () => duckling(k, m2, 1.8));
    k.at(17, 0, 0, () => {
      webbed(k, -3, 9, "#d0600f", 0.85);
      webbed(k, 5, 9, FOOT, 0.95);
      k.body(`M-19,-22L-27,-28Q-28,-20 -18,-13Z`, "#7a5230", { depth: 1.6 });
      k.body(`M-21,-20C-18,-28 -4,${-30 - b2} 6,-28C16,-26 18,-17 13,-11C7,-5 -8,-5 -15,-10C-19,-13 -21,-16 -21,-20Z`, brown, { depth: 3.2 });
      k.line("M8,-12q2,1.6 4,0M5,-9q2,1.6 4,0M10,-16q2,1.4 4,0", "#5f3d20", 1.1);
      k.body(limb([[8, -22, 6], [12, -30, 4.8], [14, -36, 4.8]]), brown, { depth: 2 });
      k.body("M20,-40Q24,-38.6 30,-37.6Q31.4,-36 29,-35.2Q23,-34.6 19,-35.6Z", "#f0902a", { depth: 1.2 });
      k.body(oval(15, -39, 7.8, 7), brown, { depth: 2.4 });
      k.mark("M8,-40.6Q15,-43.4 22.4,-39.6Q15,-39.4 8,-38.6Z", "#5a3a1e");
      k.mark("M10,-34.6Q15,-32 20,-34.4Q17,-36.6 10,-36Z", "#e0c090", 0.8);
      eye(k, 17, -39.8, 2.6, m2, { iris: "#1b1d22", lid: "#7a5230" });
      k.body(`M6,-25C-4,-29 -15,-24 -24,-17C-15,-11 -2,-10 5,-15C9,-19 9,-23 6,-25Z`, "#ad7f52", { depth: 2.2, edge: true, outline: false });
      k.body("M-11,-19.6L-1,-21.6L-3,-14.6L-12,-14.2Z", "#2f6fe0", { depth: 0.9, outline: false, edge: true });
      k.line("M-23,-17C-16,-18 -13,-20 -9,-24M0,-12.4C4,-14 6,-17 6,-20", "#6b4526", 1.1);
    });
  }
  function flameWing(k, x, y, f, L, far) {
    const base = -2.45 + f * -0.42 + (far ? 0.3 : 0);
    const rows = far ? [[1, "#a8212b", 8], [0.7, "#c8401c", 6]] : [[1, "#e0383b", 8], [0.76, "#f07a1e", 7], [0.5, "#ffc23a", 5]];
    for (const [len, colour, count] of rows)
      for (let i = count - 1; i >= 0; i--) {
        const u = i / (count - 1);
        const a = base + (1 - u) * -0.06 - u * (1.05 + f * 0.25) * (far ? 0.8 : 1);
        const l = L * len * (1 - u * 0.42);
        const w = 4.1 * (0.7 + len * 0.4);
        k.at(x - u * 7, y + u * 3, a, () => k.body(`M0,${-w * 0.5}Q${l * 0.55},${-w} ${l},${-w * 0.1}Q${l * 0.62},${w * 0.95} 0,${w * 0.6}Z`, colour, { depth: 1.3, edge: true, hi: mix2(colour, "#fff0a0", 0.5) }));
      }
  }
  function phoenix2(k, m2) {
    const f = Math.sin(m2.t * 3.4);
    const y = -30 + f * -1.6;
    flameWing(k, 6, y - 6, f, 40, true);
    for (const [i, c] of ["#e0383b", "#f07a1e", "#ffc23a"].entries()) {
      const w = Math.sin(m2.t * 2.6 + i * 0.9) * 4;
      k.body(limb([[-12, y + 4, 4], [-26, y + 7 + i * 2 + w * 0.3, 3.2], [-40, y + 5 + i * 6 + w, 2.4], [-53 + i * 4, y + 9 + i * 8 - w * 0.6, 0.5]]), c, { depth: 1.3, edge: true });
      k.mark(oval(-42 + i * 2, y + 6 + i * 6.3 + w * 0.8, 2.2, 1.5), "#fff0a0");
    }
    k.body(`M-1,${y + 9}l-2,8l4,-2l3,3l1,-9Z`, "#d9a01e", { depth: 1 });
    k.body(`M-16,${y + 3}C-13,${y - 9} 4,${y - 13} 14,${y - 8}C20,${y - 3} 16,${y + 8} 6,${y + 11}C-4,${y + 13} -14,${y + 10} -16,${y + 3}Z`, "#f07a1e", { depth: 3.4, lo: "#a8212b" });
    k.mark(`M-6,${y + 10}C4,${y + 12} 14,${y + 7} 16.4,${y - 1}C10,${y + 5} 2,${y + 7} -6,${y + 10}Z`, "#ffd46a", 0.9);
    k.body(limb([[10, y - 3, 7], [17, y - 12, 5.4], [21, y - 20, 5.2]]), "#f58a26", { depth: 2.2, lo: "#c23a1c" });
    for (let i = 0; i < 3; i++) {
      const w = Math.sin(m2.t * 5 + i) * 1.2;
      k.body(`M${19 - i * 2},${y - 26 + i * 2}Q${15 - i * 3},${y - 36 + i * 3} ${8 - i * 4 + w},${y - 38 + i * 6}Q${13 - i * 2},${y - 28 + i * 2} ${16 - i},${y - 22 + i * 2}Z`, ["#ffc23a", "#f07a1e", "#e0383b"][i], { depth: 1, edge: true });
    }
    k.body(`M27,${y - 25}Q34,${y - 24} 37,${y - 18.6}Q34,${y - 19.6} 27,${y - 19.4}Z`, "#ffd23f", { depth: 1.2 });
    k.body(oval(22.4, y - 23, 7.4, 6.6), "#f58a26", { depth: 2.2, lo: "#c23a1c" });
    eye(k, 24.4, y - 23.8, 2.7, m2, { iris: "#a8212b", white: "#fff6c8", lid: "#d9541c", brow: 0.55 });
    flameWing(k, 8, y - 6, f, 46, false);
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pets/dragons.ts
  var GREEN = { body: "#2fa45e", belly: "#f4e38a", wing: "#1f7f58", bone: "#3fbf74", horn: "#f4efdc", iris: "#b3301e", spine: "#e8a52c" };
  var YOUNG = { ...GREEN, body: "#46b86e", wing: "#e58a3a", bone: "#56c980", spine: "#f0b43a" };
  var GOLD2 = { body: "#d9a62a", belly: "#fff2cf", wing: "#a83226", bone: "#edc354", horn: "#fff8e4", iris: "#c0261c", spine: "#b83a2a" };
  function wing2(k, x, y, L, f, c, far) {
    const up = -1.95 - (far ? -0.22 : 0) + f * 0.36;
    const ex = x + Math.cos(up) * L * 0.42;
    const ey = y + Math.sin(up) * L * 0.42;
    const a2 = up - 0.55 + f * 0.3;
    const wx = ex + Math.cos(a2) * L * 0.4;
    const wy = ey + Math.sin(a2) * L * 0.4;
    const tips = [0, 1, 2, 3].map((i) => {
      const a = a2 - 0.25 - i * (0.52 + f * 0.06);
      const l = L * (0.72 - i * 0.07);
      return [wx + Math.cos(a) * l, wy + Math.sin(a) * l];
    });
    const root = [x - L * 0.3, y + L * 0.1];
    const ends = [...tips, root];
    let d = `M${x},${y}L${ex},${ey}L${wx},${wy}L${tips[0][0]},${tips[0][1]}`;
    for (let i = 1; i < ends.length; i++) {
      const [ax, ay] = ends[i - 1];
      const [bx, by] = ends[i];
      d += `Q${(ax + bx) / 2 + (wx - (ax + bx) / 2) * 0.32},${(ay + by) / 2 + (wy - (ay + by) / 2) * 0.32} ${bx},${by}`;
    }
    const skin = far ? mix2(c.wing, "#141a3c", 0.42) : c.wing;
    const bone = far ? mix2(c.bone, "#141a3c", 0.42) : c.bone;
    k.body(`${d}Z`, skin, { depth: 2.2, hi: mix2(skin, "#ffffff", 0.18) });
    for (const [tx, ty] of tips) k.line(`M${wx},${wy}Q${(wx + tx) / 2},${(wy + ty) / 2 - L * 0.03} ${tx},${ty}`, bone, L * 0.034);
    k.body(limb([[x, y, L * 0.075], [ex, ey, L * 0.055], [wx, wy, L * 0.04]]), bone, { depth: 1.1, edge: true });
    k.body(`M${wx - 1.4},${wy + 0.6}L${wx + 2.6},${wy - 4.4}L${wx + 1.8},${wy + 1}Z`, c.horn, { depth: 0.6 });
  }
  function claws(k, x, y, c, s) {
    for (let i = 0; i < 3; i++) k.body(`M${x + i * 2.5 * s},${y - 1.6 * s}q${2.6 * s},${0.2 * s} ${3 * s},${2.2 * s}q${-2 * s},${0.3 * s} ${-3.4 * s},${-0.4 * s}Z`, c.horn, { depth: 0.5 });
  }
  function head(k, m2, c, age) {
    const jaw = m2.hurt ? 2.6 : 0.8 + Math.max(0, Math.sin(m2.t * 1.3)) * 0.8;
    const horn = 9 + age * 4;
    const far = mix2(c.horn, "#141a3c", 0.35);
    k.body(`M1,-8Q${-horn * 0.5},${-10 - horn * 0.3} ${-horn},${-9 - horn * 0.62}Q${-horn * 0.35},${-15 - horn * 0.1} 5,-10Z`, far, { depth: 1 });
    k.at(4, 1, jaw * 0.09, () => {
      k.body("M-3,-1Q8,1 17,0.4Q18.6,2.4 15,3.4Q5,6.4 -4,4Z", mix2(c.body, "#141a3c", 0.18), { depth: 1.4 });
      k.body("M10,0.8l1,-2.8l1.4,2.8Z", "#ffffff", { depth: 0, outline: false });
    });
    if (age === 3) {
      k.body(`M4,5Q6,${13 + Math.sin(m2.t * 2) * 1} 1,18Q1,11 -2,5Z`, "#f6f1e2", { depth: 1.2 });
      k.body(`M10,5Q11,${11 + Math.sin(m2.t * 2 + 1)} 7,15Q7,9 6,5Z`, "#f6f1e2", { depth: 1.2 });
    }
    k.body("M-8,-2C-8,-10 -1,-14 6,-12.6C10,-11.6 12,-8.6 16,-7.8C21,-7.4 24,-5.4 24,-2.4C24,0.8 20,1.8 14,1.6C6,2.4 0,5 -4,4.4C-7,3.6 -8,1 -8,-2Z", c.body, { depth: 2.5 });
    k.line("M22,0.2Q14,1.4 7,0.4", mix2(c.body, "#0b1428", 0.6), 1);
    k.mark("M15.4,1.2l1,2.6l1.2,-2.7ZM19.6,0.8l0.8,2.1l1,-2.3Z", "#ffffff");
    k.mark(oval(20.4, -5, 1.2, 0.8), mix2(c.body, "#0b1428", 0.7));
    k.body("M-3,-4L-13,-6.6L-7.4,-1.6L-13,2.6L-4,3Z", c.spine, { depth: 1.1, edge: true });
    k.body(`M4,-10.6Q${-horn * 0.4},${-13 - horn * 0.35} ${-horn * 0.85},${-12 - horn * 0.8}Q${-horn * 0.2},${-19 - horn * 0.2} 8.6,-11.4Z`, c.horn, { depth: 1.4, lo: "#b9a67c" });
    eye(k, 7.4, -6.6, 3, m2, { iris: c.iris, white: "#ffe98a", lid: mix2(c.body, "#141a3c", 0.18), brow: age ? 0.5 : 0.1 });
  }
  function grown(k, m2, c, age) {
    const speed = [0, 4.2, 3.2, 2.6][age];
    const f = Math.sin(m2.t * speed);
    const y = -30 - Math.sin(m2.t * speed - 0.6) * 2;
    const L = [0, 37, 44, 50][age];
    const dark = mix2(c.body, "#141a3c", 0.32);
    wing2(k, 5, y - 8, L * 0.94, f, c, true);
    const w = Math.sin(m2.t * 2) * 3;
    const tip = [-50, y - 1 + w];
    k.at(tip[0], tip[1], -0.35 + w * 0.05, () => k.body("M3,2Q-5,9 -15,0Q-5,-9 3,-2Q0,0 3,2Z", c.spine, { depth: 1.4 }));
    k.body(limb([[-10, y + 2, 8.6], [-24, y + 8, 6], [-38, y + 6 + w * 0.4, 3.6], [-50, y - 1 + w, 1.4]]), c.body, { depth: 2.4 });
    k.body(limb([[-6, y + 7, 5], [-10, y + 15, 3.4], [-7, y + 20, 2.6]]), dark, { depth: 1.4 });
    k.body(limb([[12, y + 6, 4], [15, y + 13, 2.8], [18, y + 16, 2.2]]), dark, { depth: 1.4 });
    for (let i = 0; i < 6; i++) {
      const x = -30 + i * 6.6;
      const by = y + 1 - Math.sin((i + 1) / 7 * Math.PI) * 9 + (i < 2 ? 3 - i * 2 : 0);
      k.body(`M${x - 3},${by + 3}L${x - 3.4},${by - 5}L${x + 4},${by + 2}Z`, c.spine, { depth: 1 });
    }
    k.body(`M-20,${y + 3}C-18,${y - 9} 0,${y - 14} 13,${y - 10}C22,${y - 6} 21,${y + 7} 11,${y + 11}C-1,${y + 15} -18,${y + 13} -20,${y + 3}Z`, c.body, { depth: 3.6 });
    const neck = Math.sin(m2.t * 1.6) * 1.2;
    k.body(limb([[11, y - 1, 9.5], [20, y - 10, 7], [22, y - 20, 5.6], [26 + neck, y - 27, 5.4]]), c.body, { depth: 2.6 });
    k.body(`M-10,${y + 12}C2,${y + 14.6} 15,${y + 11} 20,${y + 1}C25,${y - 6} 27,${y - 12} 27.4,${y - 20}L23.6,${y - 20}C22,${y - 11} 16,${y - 3} 11,${y + 3}C6,${y + 8} -2,${y + 9} -10,${y + 12}Z`, c.belly, { depth: 1.6, outline: false, lo: mix2(c.belly, "#7a4a1e", 0.4) });
    k.line(`M22.8,${y - 15}l4.6,0.8M20.6,${y - 9.6}l5,1.6M17,${y - 4.4}l4.8,2.6M12.6,${y + 1}l4.4,3.8M7,${y + 5.4}l3,4.8M0,${y + 8.6}l1.6,4.4`, mix2(c.belly, "#7a4a1e", 0.55), 1);
    for (let i = 0; i < 3; i++) k.body(`M${14 + i * 2.6},${y - 13 - i * 6}l-7,-3.4l5.4,-2.4Z`, c.spine, { depth: 0.9 });
    k.body(limb([[-9, y + 5, 7], [-15, y + 13, 4.4], [-11, y + 20, 3]]), c.body, { depth: 1.8, edge: true });
    claws(k, -11, y + 22.4, c, 0.9);
    k.body(limb([[8, y + 6, 5], [9, y + 14, 3.4], [13, y + 18, 2.6]]), c.body, { depth: 1.6, edge: true });
    claws(k, 13, y + 20, c, 0.8);
    k.at(28 + neck, y - 31, 0.08 + neck * 0.03, () => head(k, m2, c, age), 1 + age * 0.03);
    wing2(k, 2, y - 8, L, f, c, false);
  }
  var drake = (k, m2) => grown(k, m2, YOUNG, 1);
  var dragon3 = (k, m2) => grown(k, m2, GREEN, 2);
  var elder = (k, m2) => grown(k, m2, GOLD2, 3);
  function hatchling(k, m2) {
    const c = YOUNG;
    const b2 = Math.sin(m2.t * 3.2) * 0.7;
    const w = Math.sin(m2.t * 5) * 3;
    const f = Math.sin(m2.t * 6);
    wing2(k, -4, -20, 15, f, c, true);
    k.at(-29, -10 - w * 0.5, -0.5, () => k.body("M2,1.4Q-3,6 -9,0Q-3,-6 2,-1.4Z", c.spine, { depth: 1 }));
    k.body(limb([[-8, -10, 7.4], [-18, -7, 4.4], [-29, -10 - w * 0.5, 1.4]]), c.body, { depth: 2 });
    k.body(limb([[6, -8, 4.6], [8, -2.6, 3.4]]), mix2(c.body, "#141a3c", 0.3), { depth: 1.2 });
    k.body(`M-14,-12C-14,-22 -5,${-27 - b2} 4,-26C12,-24 14,-15 11,-8C7,-1.6 -6,-1 -11,-5C-13,-7 -14,-9 -14,-12Z`, c.body, { depth: 3 });
    k.body("M-3,-3C5,-2 11,-6 12.4,-13C12,-18 10,-21 8,-22C7,-14 3,-7 -3,-3Z", c.belly, { depth: 1.4, outline: false, lo: mix2(c.belly, "#7a4a1e", 0.4) });
    k.body(limb([[-6, -9, 5.8], [-7, -2.8, 4]]), c.body, { depth: 1.6, edge: true });
    claws(k, -7, 1, c, 0.8);
    claws(k, 7, 0.6, c, 0.7);
    wing2(k, -5, -20, 17, f, c, false);
    k.at(7, -32 - b2, Math.sin(m2.t * 1.6) * 0.05, () => {
      head(k, m2, c, 0);
      k.body("M-9.6,-9C-9,-19 9,-21 13,-11L9.6,-12.6L6.4,-8.8L2.4,-12.4L-1.6,-8.2L-5.2,-11.6Z", "#f3ead2", { depth: 1.7, lo: "#c3b48e" });
      k.mark(`${oval(0, -15.2, 1.7, 1.3)}${oval(6.4, -14.6, 1.2, 1)}${oval(-5, -12.8, 1, 0.8)}`, "#7cc79a");
    }, 1.28);
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pets/others.ts
  function dog(k, m2) {
    const b2 = Math.sin(m2.t * 3.4) * 0.6;
    const wag = Math.sin(m2.t * 11) * 0.32;
    const coat = "#a55a2a";
    const dark = "#5f2f16";
    const tan = "#e0a565";
    const leg3 = (x, near) => {
      const c = near ? coat : mix2(coat, "#141a3c", 0.34);
      k.body(limb([[x, -14, 5.4], [x - 0.6, -6, 3.8], [x + 0.6, -3, 3.4]]), c, { depth: 1.6, edge: near });
      k.body(`M${x - 3.6},0Q${x - 4.4},-5 ${x + 1},-5Q${x + 7.4},-4.6 ${x + 7},0Z`, near ? tan : mix2(tan, "#141a3c", 0.34), { depth: 1.3 });
      k.line(`M${x + 3},-0.4v-1.7M${x + 5.2},-0.4v-1.5`, "#5f2f16", 0.8);
    };
    k.at(-38, -23, -0.75 + wag, () => k.body(limb([[2, 0, 3.4], [-7, -0.4, 2.5], [-16, -3.6, 0.9]]), coat, { depth: 1.3 }));
    leg3(-22, false);
    leg3(20, false);
    k.body(`M-41,-20C-42,-29 -33,-31 -25,${-30 - b2 * 0.4}C-10,${-27.6 - b2} 6,${-28 - b2} 18,-32C28,-34 31,-23 27,-15C22,-8.6 6,-9 -6,-9.6C-18,-9 -28,-8.4 -34,-11C-39,-13 -41,-16 -41,-20Z`, coat, { depth: 3.6 });
    k.mark("M27,-24C28,-17 24,-10 14,-9.4C18,-14 21,-19 21,-26Z", tan);
    leg3(-31, true);
    leg3(12, true);
    k.body(limb([[20, -23, 9.6], [28, -33, 7.6], [32, -40, 7]]), coat, { depth: 2.4 });
    k.body("M17.6,-31.6Q26,-24 34,-27.4L35.4,-31.4Q28,-29 20.4,-35.4Z", "#e0383b", { depth: 1.2 });
    k.body(oval(30, -25, 2.8), "#f2c230", { depth: 0.9 });
    k.at(33, -43, m2.hurt ? 0.14 : Math.sin(m2.t * 1.7) * 0.045, () => {
      if (!m2.hurt) {
        const pant = Math.sin(m2.t * 9) * 0.9;
        k.body(`M9,5Q8,${12 + pant} 11.4,${13 + pant}Q15,${12.6 + pant} 14.6,4Z`, "#f0606c", { depth: 1, lo: "#b83248" });
        k.line(`M11.8,6v${4.6 + pant}`, "#b83248", 0.8);
      }
      k.body("M2,3Q12,8 20,4.6Q22,2 19,1L4,0Z", mix2(tan, "#141a3c", 0.18), { depth: 1.1 });
      k.body("M-8,-1C-8,-10 -1,-14 6,-12C11,-10.6 13,-6.4 18,-5.4C24,-5 26.6,-2.8 26,0.6C25,3.6 20,4 14,3.6C8,4 2,7 -3,6C-7,5 -8,2 -8,-1Z", coat, { depth: 2.4 });
      k.mark("M8,3.8C13,3.2 21,4.2 25,1.6C26,-1 22,-2.6 17,-2.2C12,-1.6 8,0.6 8,3.8Z", tan);
      k.mark(oval(9.4, -10.2, 1.9, 1.2), tan);
      k.line("M22.6,1.2Q16,3 11,1.6", dark, 1);
      k.body(oval(25, -2.6, 3, 2.5), "#1b1d22", { depth: 0.9, hi: "#8a94a8" });
      eye(k, 8, -5.4, 2.9, m2, { iris: "#4a2410", lid: mix2(coat, "#141a3c", 0.14), brow: 0.35 });
      k.at(-1, -8, 0.1 + Math.sin(m2.t * 3.4 - 0.8) * 0.05, () => k.body("M-3,-3C-10,-1 -14,8 -12,18C-10,23 -3,23 0,18C3,11 5,1 2,-2.4Z", dark, { depth: 2.2, edge: true }));
    });
  }
  function crab(k, m2) {
    const b2 = Math.sin(m2.t * 3) * 0.8;
    const red2 = "#e2453a";
    const deep = "#b52a2c";
    for (const s of [-1, 1])
      k.at(0, 0, 0, () => {
        for (let i = 0; i < 3; i++) {
          const lift = Math.max(0, Math.sin(m2.t * 5 + i * 2 + s)) * 1.6;
          k.body(limb([[14 + i * 1.5, -13 + i * 2, 3], [25 + i * 1.6, -17 + i * 5 - lift, 2.5], [30 - i * 2.4, -1 - lift * 0.6, 0.7]]), i % 2 ? red2 : deep, { depth: 1.1 });
        }
      }, s, 1);
    for (const s of [-1, 1]) k.body(limb([[s * 6, -26 - b2, 2.1], [s * 7.4, -36 - b2, 1.8]]), red2, { depth: 0.9 });
    for (const s of [-1, 1]) {
      const snap = m2.hurt ? 0.05 : 0.22 + Math.max(0, Math.sin(m2.t * 2.4 + s)) ** 3 * 0.3;
      const size = s > 0 ? 1.12 : 0.94;
      k.at(0, 0, 0, () => {
        k.body(limb([[17, -19, 3.8], [27, -23, 3.4], [29, -31 - b2, 3]]), deep, { depth: 1.4 });
        k.at(29, -33 - b2, -0.18 + Math.sin(m2.t * 2 + s) * 0.07, () => {
          k.at(-1, -3, -snap, () => k.body("M-5,3C-9,-6 -7,-16 1,-20C1,-13 3,-8 5,-3Z", red2, { depth: 1.8 }));
          k.body("M-6,2C-6,-4 1,-5 4,-7C6,-11 7,-14 6,-18C14,-12 14,1 6,5C1,7 -5,6 -6,2Z", red2, { depth: 2.4 });
          k.mark("M6.2,-15l-1.6,3l2.2,-0.4ZM5,-9.6l-2,2.2l2.6,0.4Z", "#ffd9c8");
        }, size);
      }, s, 1);
    }
    k.body(`M-23,-15C-23,-25 -12,${-30 - b2} 0,${-30 - b2}C12,${-30 - b2} 23,-25 23,-15C22,-7 11,-4 0,-4C-11,-4 -22,-7 -23,-15Z`, red2, { depth: 4 });
    k.mark("M-19,-11C-12,-5 12,-5 19,-11C14,-3.6 -14,-3.6 -19,-11Z", "#f6b08e", 0.9);
    k.mark(`${oval(-12, -23, 2.4, 1.5)}${oval(-6, -26, 1.6, 1)}${oval(12, -22.6, 2, 1.3)}${oval(16, -18.6, 1.2, 0.9)}`, "#ff9a80");
    k.line(m2.hurt ? "M-4,-11Q0,-14.6 4,-11" : "M-5,-13.4Q0,-9.6 5,-13.4", "#5a1218", 1.5);
    if (!m2.hurt) k.mark("M-3.4,-12.4l1.2,2.2l1.3,-1.6ZM3.4,-12.4l-1.2,2.2l-1.3,-1.6Z", "#ffffff");
    for (const s of [-1, 1]) {
      k.body(oval(s * 7.4, -38 - b2, 4.6), "#ffffff", { depth: 1, lo: "#b9c3d6" });
      k.at(0, 0, 0, () => eye(k, 7.4, -38 - b2, 3.6, m2, { iris: "#1b2a4a", lid: red2, brow: s > 0 ? -0.42 : 0.42 }));
      if (s < 0) k.at(-14.8, 0, 0, () => eye(k, 7.4, -38 - b2, 3.6, m2, { iris: "#1b2a4a", lid: red2, brow: 0.42 }));
    }
  }
  function ghost(k, m2) {
    const y = -26 + Math.sin(m2.t * 2) * 2;
    const wave = (i) => Math.sin(m2.t * 4 + i * 1.3) * 1.8;
    const pale = "#eef4ff";
    const o = { lo: "#a9bce6", hi: "#ffffff", alpha: 0.95 };
    k.at(-19, y - 2, 0.5 + wave(0) * 0.05, () => k.body("M4,-4C-3,-5 -9,-1 -9,3C-8,7 0,6 5,3Z", pale, { ...o, depth: 1.6 }));
    let hem = "";
    for (let i = 0; i < 5; i++) {
      const x0 = 20 - i * 8.6;
      hem += `Q${x0 - 1},${y + 25 + wave(i)} ${x0 - 4.3 - wave(i) * 0.3},${y + 24 + wave(i)}Q${x0 - 6.4},${y + 16} ${x0 - 8.6},${y + 17}`;
    }
    k.body(`M-22,${y - 4}C-22,${y - 34} 20,${y - 34} 20,${y - 4}L20,${y + 17}${hem}L-22,${y - 4}Z`, pale, { ...o, depth: 4.6 });
    k.mark(oval(-9, y - 18, 4.4, 6), "#ffffff", 0.9);
    k.mark(`${oval(-2, y + 0.6, 3.2, 1.9)}${oval(17, y + 0.6, 2.4, 1.8)}`, "#f7b9c4", 0.85);
    if (m2.hurt) k.line(`M0,${y - 9}l5,3l-5,3M17,${y - 9}l-4.6,3l4.6,3`, "#1b2340", 1.6);
    else {
      const blink = m2.t > 0 && m2.t % 4.1 < 0.12 ? 0.12 : 1;
      for (const x of [3, 14]) {
        k.mark(oval(x, y - 6, 2.9, 4.3 * blink), "#1b2340");
        if (blink === 1) k.mark(`${oval(x - 0.7, y - 7.8, 1.1)}${oval(x + 0.9, y - 4.2, 0.6)}`, "#ffffff");
      }
    }
    k.mark(oval(8.6, y + 3.6, 2.7, m2.hurt ? 1.4 : 2.8 + Math.sin(m2.t * 3) * 0.5), "#1b2340");
    k.mark(oval(8.8, y + 5, 1.7, 1), "#f0606c");
    k.at(21, y + 1, -0.35 + wave(2) * 0.05, () => k.body("M-5,-4C2,-6 9,-3 9,1C8,6 0,6 -5,4Z", pale, { ...o, depth: 1.6 }));
  }
  function drone(k, m2) {
    const y = -26 + Math.sin(m2.t * 3) * 1.6;
    const shell = "#475064";
    const rotor = (x, ry, far) => {
      const c = far ? "#333b4c" : "#5c667c";
      k.body(`M${x - 2.4},${ry + 1}h4.8v6h-4.8Z`, c, { depth: 1 });
      const a = m2.t ? Math.cos(m2.t * 47 + x) : 0.95;
      k.mark(oval(x, ry - 0.6, 16.5, 2.8), "#c9d6ea", 0.34);
      k.body(oval(x, ry - 0.6, 15.5 * Math.max(0.2, Math.abs(a)), 1.1), "#dfe7f2", { depth: 0.4, outline: false, alpha: 0.85 });
      k.body(oval(x, ry - 0.6, 2.4, 1.7), "#e0383b", { depth: 0.7 });
    };
    for (const s of [-1, 1]) {
      k.body(limb([[s * 8, y - 4, 2.4], [s * 24, y - 11, 1.8]]), "#333b4c", { depth: 0.9 });
      rotor(s * 24, y - 18, true);
    }
    k.body(limb([[-9, y + 7, 1.4], [-14, y + 17, 1.3], [-19, y + 17.6, 1.3]]), shell, { depth: 0.8 });
    k.body(limb([[9, y + 7, 1.4], [14, y + 17, 1.3], [19, y + 17.6, 1.3]]), shell, { depth: 0.8 });
    k.body(`M-20,${y}C-19,${y - 9} -9,${y - 12} 0,${y - 12}C9,${y - 12} 19,${y - 9} 20,${y}C19,${y + 7} 9,${y + 9} 0,${y + 9}C-9,${y + 9} -19,${y + 7} -20,${y}Z`, shell, { depth: 3.4, hi: "#aab6cc" });
    k.mark(`M-13,${y - 8.4}Q0,${y - 12} 13,${y - 8.4}Q0,${y - 6.4} -13,${y - 8.4}Z`, "#77c3ff");
    k.mark(oval(-15, y + 0.4, 1.4), m2.t % 1.2 < 0.6 ? "#ff5a4e" : "#6a1a1e");
    k.mark(oval(15.4, y + 0.4, 1.4), "#6add88");
    for (const s of [-1, 1]) {
      k.body(limb([[s * 13, y - 2, 2.8], [s * 32, y - 4, 2.1]]), "#5c667c", { depth: 1, edge: true });
      rotor(s * 32, y - 11, false);
    }
    const look = Math.sin(m2.t * 1.3) * 1.6;
    k.body(oval(2, y + 5, 10, 9.4), "#2b3242", { depth: 2.2, hi: "#8a97b0", edge: true });
    k.body(oval(3, y + 5, 7, 6.8), "#11151f", { depth: 0.8, outline: false });
    k.body(oval(3.4 + look * 0.6, y + 5, 4.8), "#2f7fe0", { depth: 1.4, outline: false, hi: "#bfe4ff", lo: "#12336e" });
    k.mark(oval(3.8 + look, y + 5, 2.3), "#05070f");
    k.mark(`${oval(1.6 + look, y + 2.6, 1.5)}${oval(5.6 + look, y + 7, 0.7)}`, "#ffffff");
    if (m2.hurt) k.line(`M-2,${y + 0.4}l9.4,9.4M7.4,${y + 0.4}l-9.4,9.4`, "#ff8a88", 1.4);
  }
  function ufo(k, m2) {
    const y = -25 + Math.sin(m2.t * 2.2) * 2;
    const tilt = Math.sin(m2.t * 1.6) * 0.06;
    k.at(0, y, tilt, () => {
      k.mark("M-11,9L-20,27H20L11,9Z", "#9ff0ff", 0.16 + Math.sin(m2.t * 5) * 0.04);
      k.body("M-7,-8C-9,-19 9,-19 7,-8C6,-4 -6,-4 -7,-8Z", "#7fd66a", { depth: 1.6, outline: false });
      if (m2.hurt) k.line("M-3.6,-12l3,2l-3,2M4.6,-12l-3,2l3,2", "#0b1428", 1.1);
      else {
        k.at(-2.2, -10.6, 0.35, () => k.mark(oval(0, 0, 1.7, 2.8), "#0b1428"));
        k.at(4, -10.6, -0.35, () => k.mark(oval(0, 0, 1.7, 2.8), "#0b1428"));
        k.mark(`${oval(-2.6, -11.8, 0.6)}${oval(3.6, -11.8, 0.6)}`, "#ffffff");
      }
      k.body("M-15,-3C-15,-26 15,-26 15,-3Z", "#77c3ff", { depth: 1.8, alpha: 0.42, hi: "#ffffff", lo: "#2f7fe0" });
      k.line("M-10.4,-8C-10,-14 -7,-17.4 -3,-18.6", "#ffffff", 1.8, 0.9);
      k.body("M-19,3C-14,13 14,13 19,3Z", "#6d7890", { depth: 2.4 });
      k.body("M-34,2C-30,-5 -16,-8 0,-8C16,-8 30,-5 34,2C28,8 14,9.4 0,9.4C-14,9.4 -28,8 -34,2Z", "#c5cedd", { depth: 3.4, hi: "#ffffff", lo: "#77839c" });
      k.line("M-29,0.6C-20,-4.6 20,-4.6 29,0.6", "#8d99b1", 1);
      for (let i = 0; i < 5; i++) {
        const on = m2.t === 0 || Math.floor(m2.t * 5) % 5 === i || i % 2 === 0;
        k.body(oval(-22 + i * 11, 3.4 + (2 - Math.abs(i - 2)) * 0.9, 2.5, 2), on ? "#ffe27a" : "#b8862b", { depth: 0.8, outline: false, edge: true });
      }
      k.line("M0,-20v-5", "#c5cedd", 1.4);
      k.body(oval(0, -26, 1.9), m2.t % 1 < 0.5 ? "#ff5a4e" : "#a8212b", { depth: 0.6 });
    });
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pets/index.ts
  var PET_DRAWINGS = {
    "pet.pigeon": { draw: pigeon, h: 52, w: 68, size: 1.02, flies: false },
    "pet.dog": { draw: dog, h: 58, w: 104, size: 0.9, flies: false },
    "pet.crab": { draw: crab, h: 56, w: 88, size: 0.94, flies: false },
    "pet.goose": { draw: goose, h: 69, w: 74, size: 0.92, flies: false },
    "pet.geese": { draw: geese, h: 66, w: 112, size: 0.84, flies: false },
    "pet.ducks": { draw: ducks, h: 47, w: 92, size: 0.98, flies: false },
    "pet.ghost": { draw: ghost, h: 58, w: 60, size: 0.96, flies: true },
    "pet.drone": { draw: drone, h: 46, w: 98, size: 0.86, flies: true },
    "pet.ufo": { draw: ufo, h: 54, w: 70, size: 1, flies: true },
    "pet.hatchling": { draw: hatchling, h: 60, w: 78, size: 0.86, flies: false },
    "pet.drake": { draw: drake, h: 74, w: 112, size: 0.74, flies: true },
    "pet.dragon": { draw: dragon3, h: 82, w: 122, size: 0.8, flies: true },
    "pet.elder": { draw: elder, h: 90, w: 132, size: 0.84, flies: true },
    "pet.phoenix": { draw: phoenix2, h: 76, w: 116, size: 0.78, flies: true }
  };

  // ../CrankHog/src/renderer/src/features/battles/arena/stage.js
  var AW2 = 320;
  var AH2 = 180;
  var TC = { sprint: "#e88826", climb: "#37b858", diesel: "#2997fe", spin: "#a26ad5" };
  var TL = { sprint: "#ffd08a", climb: "#a8f0b8", diesel: "#9fd2ff", spin: "#dcb8ff" };
  var ME = { x: 92, y: 158, rx: 38, ry: 10 };
  var FOE = { x: 234, y: 112, rx: 27, ry: 7 };
  var FAR = 0.72;
  var PAD = ["#5d6a86", "#46516b", "#39435c", "#0d1120"];
  var BUILT = {};
  function stadium(id, S4) {
    if (BUILT[id]?.S === S4) return BUILT[id];
    const th = ARENA_THEMES.find((t) => t.id === id) || ARENA_THEMES[0];
    const c = document.createElement("canvas");
    c.width = Math.round(AW2 * S4);
    c.height = Math.round(AH2 * S4);
    const g = c.getContext("2d"), crowd = [], H4 = backdropKit(g, S4, crowd, TC);
    th.bg(H4);
    H4.pads([[ME, 1], [FOE, FAR]], th.pad || PAD);
    return BUILT[id] = { S: S4, c, crowd, th };
  }
  var ribbon = (txt, S4) => {
    const c = document.createElement("canvas"), g = c.getContext("2d"), font = DISPLAY(7.4 * S4);
    g.font = font;
    const w = g.measureText(txt).width / S4 + 40;
    c.width = Math.ceil(w * S4);
    c.height = Math.ceil(10 * S4);
    g.font = font;
    g.textBaseline = "middle";
    g.fillStyle = "#f2c23a";
    g.shadowColor = "rgba(242,194,58,.7)";
    g.shadowBlur = 2 * S4;
    g.fillText(txt, 0, 5.4 * S4);
    return { c, w };
  };
  function createArena(cv2, opts = {}) {
    const ctx = cv2.getContext("2d");
    const fit = () => Math.min(7, Math.max(2, (cv2.clientWidth || 960) * (window.devicePixelRatio || 1) / AW2));
    let S4 = fit();
    cv2.width = Math.round(AW2 * S4);
    cv2.height = Math.round(AH2 * S4);
    let themeId = opts.theme || "pen", ARN = stadium(themeId, S4), th = ARN.th;
    let visible = true, stopped = false;
    const reduce = opts.reduce ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BEATS2 = { sprint: "diesel", diesel: "climb", climb: "spin", spin: "sprint" };
    const mk = (v, base, side) => {
      const u = v.art.size * (side > 0 ? 1 : FAR);
      return { k: v.id, art: v.art, u, layer: document.createElement("canvas"), hurtT: -9, at: { ...base, h: v.art.h * u }, lift: v.art.flies ? side > 0 ? 9 : 7 : 0, side, ox: 0, oy: 0, rot: 0, sc: 1, flash: 0, alpha: 1, legs: v.pct, shown: v.pct, lag: v.pct, n: v.name, sp: v.kind, t: v.type, lv: v.level, guard: 0, pending: [], clean: 1 };
    };
    let me = null, foe = null;
    let clock = 0, speed = 1;
    const waits = [], tws = [];
    const wait = (ms) => new Promise((res) => waits.push([clock + ms / 1e3, res]));
    const tween = (o, k, to, ms, ease2 = (t) => 1 - (1 - t) ** 3) => new Promise((res) => tws.push({ o, k, from: o[k], to, t0: clock, d: ms / 1e3, ease: ease2, res }));
    const both = (...p) => Promise.all(p);
    const parts = [], fx = [], texts = [];
    let shake = 0, flashA = 0, flashC = "#fff", dark = 0, bars2 = 0, banner = null, hype = 0, pyroT = -9, ribbonX = 0;
    const bump = (a) => {
      if (!reduce) shake = Math.max(shake, a);
    };
    const flash = (c, a) => {
      if (!reduce) {
        flashC = c;
        flashA = Math.min(0.22, a);
      }
    };
    const P4 = (x, y, o = {}) => parts.push({ x, y, vx: o.vx || 0, vy: o.vy || 0, g: (o.g || 0) * (th.lowg ? 0.3 : 1), life: o.life || 0.6, t: 0, s: o.s || 2, c: o.c || "#fff", drag: o.drag || 0.96, glow: o.glow, shrink: o.shrink !== false });
    const burst = (x, y, n2, col, sp = 80, o = {}) => {
      for (let i = 0; i < n2; i++) {
        const a = Math.random() * 6.28, v = sp * (0.3 + Math.random());
        P4(x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v * (o.flat || 1) - (o.up || 0), g: o.g || 0, life: 0.3 + Math.random() * (o.life || 0.6), s: o.s || 1 + Math.floor(Math.random() * 3), c: Array.isArray(col) ? col[i % col.length] : col, glow: o.glow });
      }
    };
    const FX = (dur, draw, front = true) => new Promise((res) => fx.push({ t0: clock, dur, draw, front, res }));
    const say = (txt, x, y, col = "#fff", size = 12, o = {}) => texts.push({ txt, x, y, col, size, t0: clock, dur: o.dur || 1.1, rise: o.rise ?? 14, pop: o.pop ?? true, stroke: o.stroke || "#05070f" });
    const centre = (p) => [p.at.x + p.ox, p.at.y - p.lift - p.at.h * 0.45 * p.sc + p.oy];
    async function hit(att, def, _power, type, o = {}) {
      const h = att.pending.shift();
      if (!h) return;
      const d = h.damage, eff = h.eff, [cx, cy] = centre(def);
      def.flash = 1;
      def.legs = h.pct;
      hype = Math.min(1, hype + 0.25 + d / 100);
      bump(o.big ? 7 : 3 + Math.min(d, 60) / 15);
      flash(o.big ? TL[type] : "#ffffff", o.big ? 0.35 : 0.12 + Math.min(d, 60) / 250);
      burst(cx, cy, o.big ? 70 : 26, ["#fff", TL[type], TC[type]], o.big ? 160 : 100, { glow: true });
      FX(0.35, (g, t) => {
        g.globalCompositeOperation = "lighter";
        ring2(g, cx, cy, 6 + t * (o.big ? 70 : 34), 1 - t, TL[type], 3);
      });
      tween(def, "ox", -def.side * -(o.big ? 14 : 7), 70).then(() => tween(def, "ox", 0, 380));
      say(`${d}`, cx + (def.side > 0 ? 14 : -14), cy - 18, "#fff", o.big ? 22 : 16);
      if (h.blocked) await wait(120), say(d ? "Blocked half" : "Blocked", cx, cy - 34, "#a8f0b8", 9, { dur: 1.2 });
      else if (eff > 1) await wait(160), say("It hits hard", cx, cy - 34, TL[type], 9, { dur: 1.3 });
      else if (eff < 1) await wait(160), say("It glances off", cx, cy - 34, "#9aadc4", 8, { dur: 1.2 });
      if (att.clean !== 1) say(`Clean ${att.clean.toFixed(2)}`, att.at.x, att.at.y - att.at.h - 8, "#77c3ff", 8, { dur: 1.2 });
      await wait(80);
      def.flash = 0.6;
      await wait(60);
      def.flash = 1;
      await wait(60);
      def.flash = 0;
    }
    async function bonk(p) {
      say("BONKED", p.at.x + p.ox, p.at.y - p.at.h - 18, "#ff8a88", 22, { dur: 1.8, rise: 4 });
      pyroT = clock;
      hype = 1;
      flash("#fff", 0.4);
      bump(8);
      await both(tween(p, "rot", p.side * 1.4, 600), tween(p, "oy", 10, 600), tween(p, "alpha", 0, 900));
      await wait(700);
    }
    const ring2 = (g, x, y, r, a, col, w = 2) => {
      g.globalAlpha = Math.max(0, a);
      g.strokeStyle = col;
      g.lineWidth = w * S4;
      g.beginPath();
      g.ellipse(x * S4, y * S4, r * S4, r * 0.42 * S4, 0, 0, 7);
      g.stroke();
      g.globalAlpha = 1;
    };
    const glow = (g, x, y, r, col, a = 1) => {
      const gr = g.createRadialGradient(x * S4, y * S4, 0, x * S4, y * S4, r * S4);
      gr.addColorStop(0, col);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.globalAlpha = a;
      g.fillStyle = gr;
      g.fillRect((x - r) * S4, (y - r) * S4, 2 * r * S4, 2 * r * S4);
      g.globalAlpha = 1;
    };
    const bolt = (g, x1, y1, x2, y2, col, w = 2, jit = 8) => {
      g.strokeStyle = col;
      g.lineWidth = w * S4;
      g.beginPath();
      g.moveTo(x1 * S4, y1 * S4);
      const n2 = 7;
      for (let i = 1; i < n2; i++) {
        const t = i / n2;
        g.lineTo((x1 + (x2 - x1) * t + (Math.random() - 0.5) * jit) * S4, (y1 + (y2 - y1) * t + (Math.random() - 0.5) * jit) * S4);
      }
      g.lineTo(x2 * S4, y2 * S4);
      g.stroke();
    };
    const rock = (x, y, r, rot2) => {
      const p = [1, 0.86, 1.04, 0.9, 1.06, 0.84, 0.98, 0.9].map((k, i) => {
        const a = rot2 + i / 8 * 6.283;
        return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k];
      });
      D.poly(p, "#6a5a44");
      D.line([...p, p[0]], "#0b1428", Math.min(1, r * 0.14));
      D.poly([p[0], p[1], p[2], [x, y]], "#8a7656");
      D.poly([p[4], p[5], p[6], [x, y]], "#4a3d2e");
    };
    const drawWall = (p, k, hex2) => {
      const u = p.side > 0 ? 1 : FAR, x = p.at.x + p.side * (p.art.w * p.u * 0.5 + 7 * u), y0 = p.at.y + 3 * u;
      if (hex2) {
        D.lighter();
        for (let j = 0; j < 7; j++) for (let i = 0; i < 2 + j % 2; i++) {
          if (j / 7 > k) continue;
          const cx = x + (i - 0.5 - j % 2 * 0.5) * 8 * u, cy = y0 - (5 + j * 6.9) * u, pts = Array.from({ length: 7 }, (_, n2) => [cx + Math.sin(n2 * 1.0472) * 4.2 * u, cy - Math.cos(n2 * 1.0472) * 4.2 * u]);
          D.a(0.22 + 0.1 * Math.sin(T7 * 2 + i + j));
          D.poly(pts, "#2997fe");
          D.a(0.9);
          D.line(pts, "#9fd2ff", 0.7 * u);
        }
        D.a(1);
        D.normal();
        return;
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, AW2 * S4, (y0 + 2) * S4);
      ctx.clip();
      const drop = (1 - k) * 46 * u;
      for (let j = 0; j < 6; j++) for (let i = 0; i < 2; i++) {
        const w = (j + i) % 2 ? 8.4 : 5.6, bx = x + (i ? j % 2 ? -1.4 : 1.4 : -7) * u, by = y0 - (j + 1) * 7 * u + drop;
        ctx.beginPath();
        ctx.roundRect(bx * S4, by * S4, w * u * S4, 7 * u * S4, 1.2 * u * S4);
        ctx.fillStyle = ["#7a6950", "#6a5a44", "#857459"][(i + j * 2) % 3];
        ctx.fill();
        ctx.strokeStyle = "#0b1428";
        ctx.lineWidth = 0.9 * u * S4;
        ctx.stroke();
        D.line([[bx + 1.3 * u, by + 1.3 * u], [bx + (w - 1.6) * u, by + 1.3 * u]], "#a8967a", 0.6 * u);
      }
      ctx.restore();
    };
    const dash = async (a, d, type) => {
      const [tx] = centre(d), dx = tx - a.at.x - a.side * 26, ty = d.at.y - a.at.y - (d.at.h - a.at.h) * 0.2;
      let trail = true;
      const ghosts = [];
      const keep = async () => {
        while (trail) {
          ghosts.push([a.ox, a.oy, clock]);
          await wait(16);
        }
      };
      keep();
      FX(0.4, (g, t) => {
        g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 14; i++) {
          const y = a.at.y - a.at.h * Math.random() + a.oy;
          g.globalAlpha = (1 - t) * 0.6;
          g.fillStyle = TL[type];
          g.fillRect((a.at.x + a.ox - a.side * (10 + Math.random() * 60)) * S4, y * S4, (20 + Math.random() * 40) * S4, S4);
        }
        g.globalAlpha = 1;
      }, false);
      a.ghosts = ghosts;
      await both(tween(a, "ox", dx, 170, (t) => t * t), tween(a, "oy", ty, 170, (t) => t * t), tween(a, "sc", 1 - (a === me ? 0.25 : -0.3), 170));
      trail = false;
      return async () => {
        await both(tween(a, "ox", 0, 320), tween(a, "oy", 0, 320), tween(a, "sc", 1, 320));
        a.ghosts = null;
      };
    };
    const charge = (a, col, ms = 600) => FX(ms / 1e3, (g, t) => {
      const [x, y] = centre(a);
      g.globalCompositeOperation = "lighter";
      glow(g, x, y, 20 + 20 * t, col, 0.6 * t);
      for (let i = 0; i < 4; i++) {
        const an = Math.random() * 6.28, r = 40 * (1 - t) + Math.random() * 10;
        P4(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 60, vy: -Math.sin(an) * 40, life: 0.25, c: col, s: 2, glow: true });
      }
    }, false);
    const MOVESET = {
      Snap: async (a, d) => {
        const back = await dash(a, d, "sprint");
        await hit(a, d, 40, "sprint");
        await back();
      },
      Jump: async (a, d) => {
        const [tx] = centre(d);
        a.ghosts = [];
        await both(tween(a, "oy", -70, 260, (t) => 1 - (1 - t) ** 2), tween(a, "ox", (tx - a.at.x) * 0.55, 260));
        await both(tween(a, "oy", d.at.y - a.at.y - 6, 140, (t) => t * t), tween(a, "ox", tx - a.at.x - a.side * 18, 140));
        FX(0.5, (g, t) => {
          g.globalCompositeOperation = "lighter";
          ring2(g, d.at.x, d.at.y, 10 + t * 50, 1 - t, "#ffd08a", 3);
        });
        burst(d.at.x, d.at.y, 30, ["#9a8f7a", "#c9b48a"], 90, { flat: 0.4, up: 40, g: 200 });
        await hit(a, d, 65, "sprint");
        await both(tween(a, "ox", 0, 360), tween(a, "oy", 0, 360));
        a.ghosts = null;
      },
      "Double kick": async (a, d) => {
        let back = await dash(a, d, "sprint");
        await hit(a, d, 45, "sprint");
        await back();
        await wait(80);
        back = await dash(a, d, "sprint");
        await hit(a, d, 45, "sprint");
        await back();
      },
      Rattle: async (a, d) => {
        const [x, y] = centre(d);
        await charge(a, "#ffd08a", 400);
        await FX(0.9, (g, t) => {
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 3; i++) {
            const an = Math.random() * 6.28;
            bolt(g, x + Math.cos(an) * 30, y + Math.sin(an) * 20 - 10, x, y, Math.random() < 0.5 ? "#ffd08a" : "#fff", 1.5, 10);
          }
          d.flash = Math.random() < 0.3 ? 1 : 0;
        });
        d.flash = 0;
        bump(3);
        say("Grit cost up", x, y - 30, "#ffd08a", 9);
      },
      Root: async (a, d) => {
        await charge(a, "#a8f0b8", 500);
        bump(4);
        const crack = FX(1.1, (g, t) => {
          for (let i = 0; i < 6; i++) {
            const an = i * 1.05 + 0.3, r = Math.min(1, t * 3), q = (k, w) => [d.at.x + Math.cos(an + w) * k * r * d.at.rx, d.at.y + Math.sin(an + w) * k * r * d.at.ry];
            D.line([q(0.1, 0), q(0.4, 0.16), q(0.65, -0.1), q(0.95, 0.06)], "#0a0f0c", 1);
          }
        }, false);
        for (let i = 0; i < 5; i++) {
          const sx = d.at.x - 18 + i * 9, h = 18 + i % 2 * 12;
          FX(0.9, (g, t) => {
            const k = t < 0.2 ? t / 0.2 : t > 0.75 ? (1 - t) / 0.25 : 1;
            g.fillStyle = "#5b4a36";
            g.beginPath();
            g.moveTo((sx - 5) * S4, d.at.y * S4);
            g.lineTo(sx * S4, (d.at.y - h * k) * S4);
            g.lineTo((sx + 5) * S4, d.at.y * S4);
            g.fill();
            g.fillStyle = "#8a7656";
            g.beginPath();
            g.moveTo((sx - 1) * S4, d.at.y * S4);
            g.lineTo(sx * S4, (d.at.y - h * k) * S4);
            g.lineTo((sx + 2) * S4, d.at.y * S4);
            g.fill();
          });
          burst(sx, d.at.y, 6, ["#8a7656", "#5b4a36"], 70, { up: 60, g: 260 });
          await wait(50);
        }
        await hit(a, d, 55, "climb");
        await crack;
      },
      "Grind down": async (a, d) => {
        await charge(a, "#a8f0b8", 500);
        const ball = { x: a.at.x + a.side * 20, y: a.at.y - 10, r: 0 };
        FX(1, (g, t) => {
          const k = Math.min(1, t * 1.6), x = ball.x + (d.at.x - ball.x) * k, y = ball.y + (d.at.y - 12 - ball.y) * k, R2 = 12 - 4 * k;
          ball.r += 0.4;
          rock(x, y, R2, ball.r);
          if (k < 1) P4(x, y + R2, { vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 30, g: 120, c: "#9a8f7a", life: 0.5 });
        });
        await wait(620);
        await hit(a, d, 80, "climb", { big: false });
        say("Guard down", d.at.x, d.at.y - d.at.h - 26, "#ff8a88", 9);
      },
      "Dig in": async (a) => {
        a.guard = 1;
        bump(3);
        await FX(0.7, (g, t) => drawWall(a, Math.min(1, t * 2.5), false));
        say("Guard up", a.at.x, a.at.y - a.at.h - 12, "#a8f0b8", 10);
        a.wall = true;
      },
      Switchback: async (a, d) => {
        for (let i = 0; i < 3; i++) {
          const [x, y] = centre(d), sx = a.at.x + a.side * 20, sy = a.at.y - 30;
          await FX(0.22, (g, t) => {
            const zx = sx + (x - sx) * t, zy = sy + (y - sy) * t + Math.sin(t * 9) * 12;
            rock(zx, zy, 4.2, t * 12);
            P4(zx, zy, { c: "#a8f0b8", life: 0.25, s: 2, glow: true });
          });
          bump(2);
          burst(x, y, 10, ["#a8f0b8", "#8a7656"], 70);
        }
        d.flash = 1;
        await wait(100);
        d.flash = 0;
        say("Snap down", d.at.x, d.at.y - d.at.h - 20, "#ff8a88", 9);
      },
      "Steady drip": async (a, d) => {
        const [x, y] = centre(d), [sx, sy] = centre(a);
        for (let i = 0; i < 6; i++) {
          FX(0.4, (g, t) => {
            const k = t, px2 = sx + (x - sx) * k, py = sy + (y - sy) * k - Math.sin(k * 3.14) * 30;
            D.path(`M${px2},${py - 5}C${px2 + 1},${py - 2.6} ${px2 + 3},${py - 1} ${px2 + 3},${py + 0.8}A3,3 0 0 1 ${px2 - 3},${py + 0.8}C${px2 - 3},${py - 1} ${px2 - 1},${py - 2.6} ${px2},${py - 5}Z`, "#6db9ff");
            D.dot(px2 - 1, py + 0.6, 0.9, "#eaf6ff");
          });
          await wait(70);
        }
        await wait(260);
        burst(x, y, 20, ["#9fd2ff", "#2997fe"], 70, { g: 200 });
        await hit(a, d, 35, "diesel");
        say("Grit +1", a.at.x, a.at.y - a.at.h - 20, "#9fd2ff", 9);
      },
      "Long pull": async (a, d) => {
        await charge(a, "#9fd2ff", 900);
        const [sx, sy] = centre(a), [x, y] = centre(d);
        for (let i = 0; i < 12; i++) P4(a.at.x - a.side * 10, a.at.y - 10, { vx: -a.side * 30, vy: -40 - Math.random() * 30, c: "#c9d6e6", life: 1, s: 4, drag: 0.98 });
        await FX(0.7, (g, t) => {
          const k = Math.min(1, t * 3);
          g.globalCompositeOperation = "lighter";
          const ex = sx + (x - sx) * k, ey = sy + (y - sy) * k;
          for (let w = 10; w > 0; w -= 3) {
            g.lineCap = "round";
            g.strokeStyle = w > 6 ? "#2997fe" : w > 3 ? "#9fd2ff" : "#fff";
            g.lineWidth = w * S4 * (1 - t * 0.6);
            g.beginPath();
            g.moveTo(sx * S4, sy * S4);
            g.lineTo(ex * S4, ey * S4);
            g.stroke();
          }
          for (let i = 0; i < 3; i++) ring2(g, sx + (x - sx) * ((t * 3 + i / 3) % 1), sy + (y - sy) * ((t * 3 + i / 3) % 1), 8, 0.8, "#9fd2ff", 1.5);
        });
        await hit(a, d, 75, "diesel");
      },
      Draft: async (a) => {
        a.guard = 1;
        await FX(1, (g, t) => {
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 8; i++) {
            const y = a.at.y - Math.random() * a.at.h, x = a.at.x + a.side * (40 - (t * 200 + i * 23) % 90);
            g.globalAlpha = 0.5;
            g.fillStyle = "#9fd2ff";
            g.fillRect(x * S4, y * S4, 16 * S4, S4);
          }
          g.globalAlpha = 1;
          glow(g, a.at.x, a.at.y - a.at.h / 2, 40, "rgba(41,151,254,.5)", 0.6);
        });
        say("Half damage \xB7 Grit +2", a.at.x, a.at.y - a.at.h - 12, "#9fd2ff", 9);
      },
      "Tempo wall": async (a) => {
        a.guard = 1;
        await FX(0.9, (g, t) => drawWall(a, Math.min(1, t * 2), true));
        say("Sends back a quarter", a.at.x, a.at.y - a.at.h - 12, "#9fd2ff", 9);
        a.wall = "hex";
      },
      Whirl: async (a, d) => {
        const [sx, sy] = centre(a), [x, y] = centre(d);
        for (let i = 0; i < 3; i++) {
          FX(0.45, (g, t) => {
            const px2 = sx + (x - sx) * t, py = sy + (y - sy) * t;
            g.globalCompositeOperation = "lighter";
            g.save();
            g.translate(px2 * S4, py * S4);
            g.rotate(t * 20);
            g.strokeStyle = "#dcb8ff";
            g.lineWidth = 2 * S4;
            g.beginPath();
            g.arc(0, 0, 7 * S4, 0, 4.5);
            g.stroke();
            g.restore();
          });
          await wait(90);
        }
        await wait(300);
        await hit(a, d, 45, "spin");
      },
      Cyclone: async (a, d) => {
        await charge(a, "#dcb8ff", 400);
        const [sx] = centre(a), base = { x: sx, y: a.at.y };
        const tw = FX(1.6, (g, t) => {
          const k = Math.min(1, t * 1.8), x = base.x + (d.at.x - base.x) * k, y = base.y + (d.at.y - base.y) * k;
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 16; i++) {
            const h = i * 4, w = 4 + i * 1.6, ph = clock * 18 + i * 0.7;
            g.globalAlpha = 0.55;
            g.strokeStyle = i % 2 ? "#a26ad5" : "#dcb8ff";
            g.lineCap = "round";
            g.lineWidth = 2 * S4;
            g.beginPath();
            g.ellipse((x + Math.sin(clock * 5 + i * 0.4) * 2) * S4, (y - h) * S4, w * S4, w * 0.28 * S4, 0, ph, ph + 3.6);
            g.stroke();
          }
          g.globalAlpha = 1;
          if (Math.random() < 0.6) P4(x + (Math.random() - 0.5) * 30, y - Math.random() * 60, { vx: (Math.random() - 0.5) * 80, vy: -30, c: "#dcb8ff", life: 0.4, glow: true });
        });
        await wait(560);
        await both(tween(d, "oy", -36, 400), tween(d, "rot", 6.28 * 2, 900, (t) => t));
        await hit(a, d, 75, "spin");
        await both(tween(d, "oy", 0, 260, (t) => t * t));
        d.rot = 0;
        bump(4);
        await tw;
      },
      "Spin-up": async (a) => {
        await FX(1, (g, t) => {
          const [x, y] = centre(a);
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 3; i++) ring2(g, x, y + 10 - i * 14, 20 + i * 3, 0.9 - t * 0.5, "#dcb8ff", 1.5);
          for (let i = 0; i < 6; i++) {
            const an = clock * 10 + i;
            P4(x + Math.cos(an) * 24, y + Math.sin(an) * 9, { c: "#dcb8ff", life: 0.2, glow: true });
          }
        });
        say("Snap up", a.at.x, a.at.y - a.at.h - 12, "#dcb8ff", 10);
      },
      "Smooth operator": async (a) => {
        a.guard = 1;
        await FX(1.1, (g, t) => {
          const [x, y] = centre(a);
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 10; i++) {
            const an = clock * 4 + i * 6.28 / 10;
            glow(g, x + Math.cos(an) * 30, y + Math.sin(an) * 12, 6, "rgba(162,106,213,.9)", 0.7);
            D.dot(x + Math.cos(an) * 30, y + Math.sin(an) * 12, 1.8, "#f0dcff");
          }
          glow(g, x, y, 36, "rgba(162,106,213,.5)", 0.5);
        });
        say("Guard up", a.at.x, a.at.y - a.at.h - 12, "#dcb8ff", 10);
      }
    };
    async function cinema(a, d, name, type, body) {
      await both(tween(api, "bars", 1, 300), tween(api, "dark", 0.75, 400));
      banner = { txt: name, t0: clock, type };
      hype = 1;
      await wait(900);
      await body();
      await wait(500);
      banner = null;
      await both(tween(api, "bars", 0, 400), tween(api, "dark", 0, 500));
    }
    const SKILLMOVES = {
      "Threshold blast": (a, d) => cinema(a, d, "Threshold blast", "climb", async () => {
        const [sx, sy] = centre(a), [x, y] = centre(d);
        await FX(1.2, (g, t) => {
          g.globalCompositeOperation = "lighter";
          glow(g, sx, sy, 30 + 50 * t, "rgba(242,194,58,.9)", t);
          for (let i = 0; i < 6; i++) {
            const an = Math.random() * 6.28, r = 70 * (1 - t) + 10;
            P4(sx + Math.cos(an) * r, sy + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 90, vy: -Math.sin(an) * 54, c: i % 2 ? "#f2c23a" : "#fff", life: 0.3, s: 2, glow: true });
          }
          bump(1.5);
        });
        bump(9);
        flash("#ffe08a", 0.4);
        FX(1.1, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const w = 26 * (1 - t) ** 0.5;
          for (let k = w; k > 0; k -= 5) {
            g.lineCap = "round";
            g.strokeStyle = k > 18 ? "#a8770f" : k > 9 ? "#f2c23a" : "#fff";
            g.lineWidth = k * S4;
            g.beginPath();
            g.moveTo(sx * S4, sy * S4);
            g.lineTo((x + (x - sx) * 0.4) * S4, (y + (y - sy) * 0.4) * S4);
            g.stroke();
          }
          glow(g, x, y, 60, "rgba(255,224,138,.9)", 1 - t);
        });
        for (let i = 0; i < 3; i++) {
          await wait(120);
          burst(x, y, 40, ["#f2c23a", "#fff", "#a8f0b8"], 180, { glow: true, life: 0.8 });
          bump(6);
        }
        pyroT = clock;
        await hit(a, d, 150, "climb", { big: true, clean: 1.08 });
      }),
      Breakaway: (a, d) => cinema(a, d, "Breakaway", "sprint", async () => {
        for (let i = 0; i < 4; i++) {
          const back = await dash(a, d, "sprint");
          bump(4);
          burst(...centre(d), 20, ["#ffd08a", "#fff"], 140, { glow: true });
          d.flash = 1;
          await wait(50);
          d.flash = 0;
          await back();
        }
        const [x, y] = centre(d);
        await FX(0.5, (g, t) => {
          g.globalCompositeOperation = "lighter";
          for (let i = 0; i < 4; i++) bolt(g, x, 0, x + (Math.random() - 0.5) * 20, y, "#fff", 3, 24);
          glow(g, x, y, 50, "rgba(255,208,138,.9)", 1 - t);
        });
        pyroT = clock;
        await hit(a, d, 130, "sprint", { big: true, clean: 1.12 });
      }),
      "Second wind": (a) => cinema(a, a, "Second wind", "diesel", async () => {
        await FX(1.6, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const [x, y] = centre(a);
          glow(g, x, y, 60, "rgba(106,221,136,.7)", Math.sin(t * 3.14));
          for (let i = 0; i < 5; i++) P4(a.at.x + (Math.random() - 0.5) * 60, a.at.y, { vy: -60 - Math.random() * 60, c: i % 2 ? "#6add88" : "#9fd2ff", life: 0.8, s: 2, glow: true, drag: 1 });
        });
        a.legs = a.heal ?? a.legs;
        say("+40 % Legs, whole team", a.at.x, a.at.y - a.at.h - 16, "#6add88", 12, { dur: 1.6 });
      }),
      "Cadence storm": (a, d) => cinema(a, d, "Cadence storm", "spin", async () => {
        const [x, y] = centre(d);
        for (let i = 0; i < 3; i++) {
          await FX(0.5, (g, t) => {
            g.globalCompositeOperation = "lighter";
            for (let r = 0; r < 4; r++) {
              const rr = 50 * (1 - t) + r * 6;
              g.strokeStyle = r % 2 ? "#a26ad5" : "#dcb8ff";
              g.lineWidth = 2 * S4;
              g.beginPath();
              g.arc(x * S4, y * S4, rr * S4, clock * 12 + r, clock * 12 + r + 3.5);
              g.stroke();
            }
          });
          await hit(a, d, 40, "spin", { clean: 1.04 });
        }
        pyroT = clock;
      })
    };
    Object.assign(MOVESET, {
      "Push on": async (a, d) => {
        const [sx, sy] = centre(a), [x, y] = centre(d);
        await FX(0.35, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const px2 = sx + (x - sx) * t, py = sy + (y - sy) * t;
          glow(g, px2, py, 10, "rgba(159,210,255,.9)", 1);
          ring2(g, px2, py, 6, 1 - t * 0.5, "#9fd2ff", 1.5);
        });
        await hit(a, d, 25, "diesel");
      }
    });
    Object.assign(SKILLMOVES, {
      Breakthrough: (a) => cinema(a, a, "Breakthrough", "sprint", async () => {
        const [x, y] = centre(a);
        await FX(1.2, (g, t) => {
          g.globalCompositeOperation = "lighter";
          glow(g, x, y, 24 + 30 * t, "rgba(255,208,138,.9)", 0.8);
          for (let i = 0; i < 2; i++) bolt(g, x + (Math.random() - 0.5) * 50, y - 50, x, y, "#ffd08a", 1.5, 12);
        });
        bump(5);
        say("Next two hits count double", a.at.x, a.at.y - a.at.h - 16, "#ffd08a", 11, { dur: 1.6 });
      }),
      "Wall of legs": (a) => cinema(a, a, "Wall of legs", "climb", async () => {
        a.wall = true;
        bump(6);
        await FX(1, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const [x, y] = centre(a);
          glow(g, x, y, 40, "rgba(168,240,184,.8)", Math.sin(t * 3.14));
        });
        say("Blocks every hit for two rounds", a.at.x, a.at.y - a.at.h - 16, "#a8f0b8", 10, { dur: 1.6 });
      })
    });
    const NAME = {
      snap: "Snap",
      jump: "Jump",
      "double-kick": "Double kick",
      rattle: "Rattle",
      root: "Root",
      "grind-down": "Grind down",
      "dig-in": "Dig in",
      switchback: "Switchback",
      "steady-drip": "Steady drip",
      "long-pull": "Long pull",
      draft: "Draft",
      "tempo-wall": "Tempo wall",
      whirl: "Whirl",
      cyclone: "Cyclone",
      "spin-up": "Spin-up",
      "smooth-operator": "Smooth operator",
      "push-on": "Push on",
      "threshold-blast": "Threshold blast",
      breakaway: "Breakaway",
      breakthrough: "Breakthrough",
      "second-wind": "Second wind",
      "wall-of-legs": "Wall of legs"
    };
    const GENERIC = { sprint: "Snap", climb: "Root", diesel: "Steady drip", spin: "Whirl" };
    async function moveBeat(b2, a, d) {
      a.pending = b2.hits.slice();
      a.clean = b2.clean;
      a.heal = b2.heal ? b2.heal.pct : null;
      const name = NAME[b2.move] || opts.moveName?.(b2.move) || b2.move;
      say(`${a.n} used ${name}`, 160, 60, "#eff4fa", 10, { rise: 0, dur: 1.2 });
      await wait(reduce ? 250 : 450);
      const fn = SKILLMOVES[NAME[b2.move]] || MOVESET[NAME[b2.move]] || (b2.hits.length ? MOVESET[GENERIC[a.t]] : null);
      if (fn) await fn(a, d);
      while (a.pending.length) await MOVESET["Push on"](a, d);
      if (b2.reflect) {
        const [x, y] = centre(a);
        FX(0.4, (g, t) => {
          g.globalCompositeOperation = "lighter";
          ring2(g, x, y, 8 + t * 30, 1 - t, "#9fd2ff", 2);
        });
        a.flash = 1;
        a.legs = b2.reflect.pct;
        say(`${b2.reflect.damage} sent back`, x, y - 20, "#9fd2ff", 10);
        await wait(300);
        a.flash = 0;
      }
      if (b2.heal) a.legs = b2.heal.pct;
      a.heal = null;
    }
    async function restBeat(a, why) {
      const [x, y] = centre(a);
      FX(0.9, (g, t) => {
        g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 3; i++) ring2(g, a.at.x, a.at.y - 2, 8 + (t + i / 3) % 1 * 24, 1 - (t + i / 3) % 1, "#9aadc4", 1);
      });
      say(why === "grit" ? "Out of Grit: rests" : "Rests \xB7 Grit back", x, y - 26, "#9aadc4", 9, { dur: 1.2 });
      await wait(900);
    }
    async function comeIn(side, v) {
      const old = side > 0 ? me : foe;
      if (old && old.alpha > 0.05) await both(tween(old, "ox", -side * 40, 300), tween(old, "alpha", 0, 300));
      const p = mk(v, side > 0 ? ME : FOE, side);
      p.alpha = 0;
      p.ox = -side * 40;
      if (side > 0) me = p;
      else foe = p;
      FX(0.5, (g, t) => {
        g.globalCompositeOperation = "lighter";
        ring2(g, p.at.x, p.at.y, 6 + t * p.at.rx, 1 - t, TC[p.t], 3);
      });
      say(`Go, ${p.n}`, p.at.x, p.at.y - p.at.h - 18, "#eff4fa", 11, { dur: 1.2 });
      await both(tween(p, "alpha", 1, 350), tween(p, "ox", 0, 350));
    }
    async function winBeat(side) {
      const w = side > 0 ? me : foe;
      pyroT = clock;
      hype = 1;
      flash("#fff", 0.3);
      say(side > 0 ? "You win" : "You lose", 160, 92, side > 0 ? "#f2c23a" : "#ff8a88", 22, { dur: 2.6, rise: 0 });
      if (w && w.alpha > 0.5) for (let i = 0; i < 3; i++) {
        await tween(w, "oy", -10, 160);
        await tween(w, "oy", 0, 160);
      }
      await wait(1200);
    }
    const short = (n2) => {
      const w = n2.replace(/^the /i, "").split(" ")[0].toUpperCase();
      return w.length > 9 ? w.slice(0, 8) : w;
    };
    let busy = Promise.resolve();
    function play(beats, mine) {
      busy = busy.then(async () => {
        if (stopped) return;
        for (const b2 of beats) {
          if (stopped) return;
          const side = b2.side === mine ? 1 : -1, a = side > 0 ? me : foe, d = side > 0 ? foe : me;
          if (b2.k === "move" && a && d) await moveBeat(b2, a, d);
          else if (b2.k === "rest" && a) await restBeat(a, b2.why);
          else if (b2.k === "bonk" && a) await bonk(a);
          else if (b2.k === "in") await comeIn(side, opts.petView(b2.pet));
          else if (b2.k === "extra" && d) {
            say(b2.name, 160, 60, "#eff4fa", 10, { rise: 0, dur: 1.2 });
            a && (a.pending = [{ damage: b2.damage, eff: b2.eff, blocked: false, pct: b2.pct }]);
            await wait(400);
            if (a) await MOVESET[GENERIC[a.t]](a, d);
            else {
              d.legs = b2.pct;
              d.flash = 1;
              bump(4);
              await wait(300);
              d.flash = 0;
            }
          } else if (b2.k === "win") await winBeat(side);
          await wait(reduce ? 150 : 300);
        }
        if (me) {
          me.guard = 0;
          me.wall = null;
        }
        if (foe) {
          foe.guard = 0;
          foe.wall = null;
        }
      });
      return busy;
    }
    function setPets(mine, theirs) {
      me = mk(mine, ME, 1);
      foe = mk(theirs, FOE, -1);
    }
    function sync(mine, theirs) {
      for (const [p, v] of [[me, mine], [foe, theirs]]) if (p && v && p.k === v.id) {
        p.legs = v.pct;
        p.alpha = v.pct > 0 ? 1 : p.alpha;
        p.rot = 0;
        p.oy = 0;
      }
    }
    let ribText = opts.ribbon || "CRANKHOG PEN  \xB7  CLEAN WINS  \xB7  ", rib = ribbon(ribText, S4);
    const drawPet = (p) => {
      const cx = p.at.x + p.ox, cy = p.at.y - p.lift + p.oy, half = Math.max(p.art.w, p.art.h) * p.u * 0.86, px2 = Math.ceil(half * 2 * S4 * Math.max(1, p.sc)), up = p.at.h * 0.5;
      if (p.layer.width !== px2) p.layer.width = p.layer.height = px2;
      const L = p.layer.getContext("2d");
      L.setTransform(1, 0, 0, 1, 0, 0);
      L.globalAlpha = 1;
      L.globalCompositeOperation = "source-over";
      L.clearRect(0, 0, px2, px2);
      if (p.flash > 0) p.hurtT = T7;
      const ink3 = new Ink();
      p.art.draw(ink3, { t: reduce ? 0 : T7 + (p.side > 0 ? 0 : 1.3), hurt: T7 - p.hurtT < 0.4, tired: p.shown < 25 });
      L.translate(px2 / 2, px2 / 2);
      L.rotate(p.rot);
      L.scale(p.side * p.u * p.sc * S4, p.u * p.sc * S4);
      L.translate(0, up / p.u);
      ink3.draw(L, 1.1 / p.u);
      L.setTransform(1, 0, 0, 1, 0, 0);
      L.globalCompositeOperation = "source-atop";
      const lit = L.createLinearGradient(0, px2 * 0.2, 0, px2 * 0.8);
      lit.addColorStop(0, th.lit || "rgba(255,246,214,.12)");
      lit.addColorStop(0.5, "rgba(255,246,214,0)");
      lit.addColorStop(1, th.shade || "rgba(9,14,34,.3)");
      L.fillStyle = lit;
      L.fillRect(0, 0, px2, px2);
      if (p.flash > 0) {
        L.globalAlpha = p.flash * 0.8;
        L.fillStyle = "#fff";
        L.fillRect(0, 0, px2, px2);
      }
      const put = (x, y, a) => {
        ctx.globalAlpha = a;
        ctx.drawImage(p.layer, x * S4 - px2 / 2, (y - up) * S4 - px2 / 2);
      };
      if (p.ghosts) p.ghosts.slice(-6).forEach(([gx, gy], i) => put(p.at.x + gx, p.at.y - p.lift + gy, (0.12 + i * 0.05) * p.alpha));
      const air = Math.min(1, (p.lift - p.oy) / 60), sw = p.art.w * p.u * 0.42 * (1 - air * 0.35), sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      sg.addColorStop(0, "rgba(3,6,16,.62)");
      sg.addColorStop(0.6, "rgba(3,6,16,.4)");
      sg.addColorStop(1, "rgba(3,6,16,0)");
      ctx.save();
      ctx.globalAlpha = p.alpha * (1 - Math.max(0, air) * 0.5);
      ctx.translate(cx * S4, (p.at.y - 0.5) * S4);
      ctx.scale(sw * S4, sw * 0.2 * S4);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, 7);
      ctx.fill();
      ctx.restore();
      put(cx, cy, p.alpha);
      ctx.globalAlpha = 1;
    };
    const disc = (x, y, r) => {
      ctx.beginPath();
      ctx.arc(x * S4, y * S4, r * S4, 0, 7);
      ctx.fill();
    };
    const pill = (x, y, w, h, c) => {
      if (w <= 0) return;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.roundRect(x * S4, y * S4, w * S4, h * S4, Math.min(w, h) * S4 / 2);
      ctx.fill();
    };
    const plate = (p, x, y, w, alignR) => {
      ctx.save();
      ctx.fillStyle = "rgba(11,20,40,.9)";
      ctx.strokeStyle = "#3d4f6b";
      ctx.lineWidth = 0.6 * S4;
      ctx.beginPath();
      ctx.roundRect(x * S4, y * S4, w * S4, 27 * S4, 3 * S4);
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = TC[p.t];
      ctx.fillRect((alignR ? x + w - 2.5 : x) * S4, y * S4, 2.5 * S4, 27 * S4);
      ctx.restore();
      ctx.stroke();
      const bx = x + (alignR ? 6 : 8), bw = w - 14;
      ctx.fillStyle = "#eff4fa";
      ctx.font = DISPLAY(9 * S4);
      ctx.textBaseline = "alphabetic";
      ctx.fillText(p.n, bx * S4, (y + 10.6) * S4);
      ctx.font = `600 ${5 * S4}px "Atkinson Hyperlegible Next Variable", sans-serif`;
      ctx.fillStyle = "#b3c2d6";
      ctx.textAlign = "right";
      ctx.fillText(p.sp && p.sp !== p.n ? `${p.sp} \xB7 Lv ${p.lv}` : `Lv ${p.lv}`, (bx + bw) * S4, (y + 10.4) * S4);
      ctx.textAlign = "left";
      pill(bx, y + 14, bw, 4, "#050a16");
      pill(bx, y + 14, bw * p.lag / 100, 4, "#ff8a88");
      const c = p.shown < 25 ? "#ff8a88" : p.shown < 50 ? "#fdc357" : "#6add88";
      pill(bx, y + 14, bw * p.shown / 100, 4, c);
      ctx.globalAlpha = 0.35;
      pill(bx + 1, y + 14.6, bw * p.shown / 100 - 2, 1, "#ffffff");
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#b3c2d6";
      ctx.font = `600 ${4.4 * S4}px "Atkinson Hyperlegible Next Variable", sans-serif`;
      ctx.fillText(`Legs ${Math.round(p.shown)} %`, bx * S4, (y + 24) * S4);
      ctx.restore();
    };
    let fans = /* @__PURE__ */ new Map();
    const fan = (c, cheer) => {
      const key = `${c.shirt}${c.skin}${c.hair}${cheer}`;
      let f = fans.get(key);
      if (f) return f;
      f = document.createElement("canvas");
      f.width = Math.ceil(7 * S4);
      f.height = Math.ceil(10 * S4);
      const g = f.getContext("2d");
      g.scale(S4, S4);
      g.translate(1.5, 2);
      g.lineCap = "round";
      if (cheer) {
        g.strokeStyle = c.skin;
        g.lineWidth = 0.75;
        g.beginPath();
        g.moveTo(0.4, 4);
        g.lineTo(-0.5, 0.2);
        g.moveTo(3.4, 4);
        g.lineTo(4.3, 0.2);
        g.stroke();
      }
      g.fillStyle = c.shirt;
      g.beginPath();
      g.roundRect(0, 3.3, 3.8, 5, [1.5, 1.5, 0, 0]);
      g.fill();
      g.fillStyle = c.skin;
      g.beginPath();
      g.arc(1.9, 2, 1.25, 0, 7);
      g.fill();
      g.fillStyle = c.hair;
      g.beginPath();
      g.arc(1.9, 1.8, 1.3, Math.PI, 0);
      g.fill();
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = "rgba(8,13,32,.34)";
      g.fillRect(-2, -2, 8, 11);
      fans.set(key, f);
      return f;
    };
    let checked = 0, fresh = false;
    const redraw = () => {
      for (const k in BUILT) delete BUILT[k];
      ARN = stadium(themeId, S4);
      rib = ribbon(ribText, S4);
    };
    document.fonts?.load(DISPLAY(20)).then((f) => {
      if (f.length && !stopped && !fresh) {
        fresh = true;
        redraw();
      }
    }, () => {
    });
    function resize() {
      if (T7 - checked < 0.4) return;
      checked = T7;
      const want = fit();
      if (Math.abs(want - S4) < 0.01) return;
      S4 = want;
      cv2.width = Math.round(AW2 * S4);
      cv2.height = Math.round(AH2 * S4);
      ARN = stadium(themeId, S4);
      fans = /* @__PURE__ */ new Map();
      rib = ribbon(ribText, S4);
    }
    let last = performance.now(), T7 = 0;
    const frame = (now) => {
      if (stopped) {
        running = false;
        return;
      }
      if (!me || !foe) {
        last = now;
        requestAnimationFrame(frame);
        return;
      }
      const real = Math.min(0.05, (now - last) / 1e3);
      last = now;
      const dt = real * speed;
      clock += dt;
      T7 += real;
      for (let i = waits.length - 1; i >= 0; i--) if (clock >= waits[i][0]) {
        const r = waits[i][1];
        waits.splice(i, 1);
        r();
      }
      for (let i = tws.length - 1; i >= 0; i--) {
        const w = tws[i], k = Math.min(1, (clock - w.t0) / w.d);
        w.o[w.k] = w.from + (w.to - w.from) * w.ease(k);
        if (k >= 1) {
          tws.splice(i, 1);
          w.res();
        }
      }
      ;
      [me, foe].forEach((p) => {
        p.shown += (p.legs - p.shown) * Math.min(1, dt * 10);
        p.lag += (p.shown - p.lag) * Math.min(1, dt * (p.lag > p.shown + 1 ? 1.6 : 20));
      });
      shake *= Math.pow(0.02, dt);
      flashA *= Math.pow(4e-3, dt);
      hype *= Math.pow(0.6, dt);
      const sx = (Math.random() - 0.5) * shake * S4, sy = (Math.random() - 0.5) * shake * S4;
      resize();
      ctx.setTransform(1, 0, 0, 1, sx, sy);
      ctx.drawImage(ARN.c, 0, 0);
      if (th.crowd) ARN.crowd.forEach((c) => {
        const up = !reduce && Math.sin(T7 * (4 + c.hype * 6) + c.ph) > 1 - hype * 1.4 - 0.08, f = fan(c, up && c.hype > 0.5);
        ctx.drawImage(f, Math.round((c.x - 1.5) * S4), Math.round((c.y - 2 - (up ? 1.2 : 0)) * S4));
      });
      const nflash = reduce || !th.crowd ? 0 : Math.floor(hype * 8);
      ctx.fillStyle = "#fff";
      for (let i = 0; i < nflash; i++) if (Math.random() < 0.15) {
        const fx2 = Math.random() * AW2, fy = 26 + Math.random() * 46;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(fx2 * S4, fy * S4, S4, S4);
        ctx.globalAlpha = 0.25;
        ctx.fillRect((fx2 - 1) * S4, (fy - 1) * S4, 3 * S4, 3 * S4);
      }
      ctx.globalAlpha = 1;
      if (th.board) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(114 * S4, 4 * S4, 92 * S4, 26 * S4);
        ctx.clip();
        ctx.fillStyle = "#0b1430";
        ctx.fillRect(114 * S4, 4 * S4, 92 * S4, 26 * S4);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = TC[me.t];
        ctx.font = DISPLAY(7.4 * S4);
        ctx.fillText(short(me.n), 136 * S4, 11 * S4);
        ctx.fillStyle = TC[foe.t];
        ctx.fillText(short(foe.n), 184 * S4, 11 * S4);
        ctx.fillStyle = "#eff4fa";
        ctx.fillText("VS", 160 * S4, 11 * S4);
        ctx.font = DISPLAY(9 * S4);
        ctx.fillStyle = "#f2c23a";
        ctx.fillText(`${Math.round(me.shown)}  \xB7  ${Math.round(foe.shown)}`, 160 * S4, 22 * S4);
        ctx.restore();
        ctx.textAlign = "left";
      }
      if (th.ribbon) {
        ribbonX = (ribbonX + real * 30) % rib.w;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 75.5 * S4, AW2 * S4, 9.5 * S4);
        ctx.clip();
        for (let x = -ribbonX; x < AW2; x += rib.w) ctx.drawImage(rib.c, x * S4, 75.2 * S4);
        ctx.restore();
      }
      ctx.globalCompositeOperation = "lighter";
      if (th.beams) [[13, 1], [307, -1]].forEach(([x, d], i) => {
        const sw = reduce ? 0 : Math.sin(T7 * 0.5 + i * 2) * 18;
        D.beam(x, 7, x + (110 + sw) * d, 190, 40, "255,246,214", 0.3);
        glow(ctx, x, 7, 14, "rgba(255,246,214,.9)", 0.8);
      });
      [[ME, me], [FOE, foe]].forEach(([p, q]) => {
        const pulse = 0.55 + 0.25 * Math.sin(T7 * 3 + p.x);
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = TC[q.t];
        ctx.lineWidth = 1.2 * S4;
        ctx.beginPath();
        ctx.ellipse(p.x * S4, p.y * S4, (p.rx - 1.5) * S4, (p.ry - 0.6) * S4, 0, 0, 7);
        ctx.stroke();
        glow(ctx, p.x, p.y, p.rx * 1.2, TC[q.t], 0.25 * pulse);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (clock - pyroT < 1.4 && !reduce && th.pyro) [40, 110, 210, 280].forEach((x) => {
        for (let i = 0; i < 3; i++) P4(x + (Math.random() - 0.5) * 3, 78, { vy: -120 - Math.random() * 90, vx: (Math.random() - 0.5) * 20, c: ["#fff6d6", "#fdc357", "#e88826", "#e0383b"][Math.floor(Math.random() * 4)], life: 0.5, s: 3, glow: true, drag: 0.97 });
      });
      if (api.dark > 0) {
        ctx.fillStyle = `rgba(3,5,12,${api.dark})`;
        ctx.fillRect(-20, -20, cv2.width + 40, cv2.height + 40);
      }
      D.T = T7;
      D.hype = hype;
      if (th.back) {
        ctx.save();
        th.back(D);
        ctx.restore();
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      fx.forEach((f) => {
        if (f.front) return;
        ctx.save();
        f.draw(ctx, Math.min(1, (clock - f.t0) / f.dur));
        ctx.restore();
      });
      drawPet(foe);
      drawPet(me);
      [me, foe].forEach((p) => {
        if (p.wall) drawWall(p, 1, p.wall === "hex");
      });
      fx.forEach((f) => {
        if (!f.front) return;
        ctx.save();
        f.draw(ctx, Math.min(1, (clock - f.t0) / f.dur));
        ctx.restore();
      });
      for (let i = fx.length - 1; i >= 0; i--) if (clock - fx[i].t0 >= fx[i].dur) {
        const f = fx[i];
        fx.splice(i, 1);
        f.res();
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.t += dt;
        if (p.t > p.life) {
          parts.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = 1 - p.t / p.life, s = Math.max(0.8, p.s * (p.shrink ? 0.4 + 0.6 * k : 1));
        if (p.glow) ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.fillStyle = p.c;
        if (p.glow) {
          const a = ctx.globalAlpha;
          ctx.globalAlpha = a * 0.25;
          disc(p.x, p.y, s * 1.3);
          ctx.globalAlpha = a;
        }
        disc(p.x, p.y, s * 0.55);
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.globalAlpha = 1;
      if (th.front) {
        ctx.save();
        th.front(D);
        ctx.restore();
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      plate(foe, 6, 4, 100, false);
      plate(me, 202, 142, 110, true);
      for (let i = texts.length - 1; i >= 0; i--) {
        const t = texts[i], k = (clock - t.t0) / t.dur;
        if (k >= 1) {
          texts.splice(i, 1);
          continue;
        }
        const pop = t.pop ? Math.min(1, k * 8) * (k < 0.15 ? 1 + (0.15 - k) * 3 : 1) : 1;
        ctx.save();
        ctx.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1;
        ctx.translate(t.x * S4, (t.y - t.rise * k) * S4);
        ctx.scale(pop, pop);
        ctx.font = DISPLAY(t.size * S4, 800);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 2.5 * S4;
        ctx.strokeStyle = t.stroke;
        ctx.strokeText(t.txt, 0, 0);
        ctx.fillStyle = t.col;
        ctx.fillText(t.txt, 0, 0);
        ctx.restore();
      }
      if (api.bars > 0) {
        ctx.fillStyle = "#000";
        ctx.fillRect(-20, -20, cv2.width + 40, 22 * S4 * api.bars + 20);
        ctx.fillRect(-20, cv2.height - 22 * S4 * api.bars, cv2.width + 40, 22 * S4 * api.bars + 20);
      }
      if (banner) {
        const k = Math.min(1, (clock - banner.t0) / 0.35), x = -120 + 280 * (1 - (1 - k) ** 3);
        ctx.save();
        ctx.translate(x * S4, 40 * S4);
        ctx.transform(1, 0, -0.25, 1, 0, 0);
        ctx.fillStyle = TC[banner.type];
        ctx.fillRect(-110 * S4, -12 * S4, 220 * S4, 24 * S4);
        ctx.fillStyle = "#05070f";
        ctx.fillRect(-110 * S4, 8 * S4, 220 * S4, 4 * S4);
        ctx.font = DISPLAY(16 * S4, 800);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#05070f";
        ctx.fillText(banner.txt.toUpperCase(), 1.5 * S4, -0.5 * S4);
        ctx.fillStyle = "#fff";
        ctx.fillText(banner.txt.toUpperCase(), 0, -2 * S4);
        ctx.font = `700 ${5 * S4}px "Atkinson Hyperlegible Next Variable", sans-serif`;
        ctx.fillStyle = "#eff4fa";
        ctx.fillText("POWER SKILL", 0, -17 * S4);
        ctx.restore();
      }
      if (flashA > 0.01) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = flashA;
        ctx.fillStyle = flashC;
        ctx.fillRect(0, 0, cv2.width, cv2.height);
        ctx.globalAlpha = 1;
      }
      if (visible && !stopped) requestAnimationFrame(frame);
      else running = false;
    };
    let running = true;
    const api = { dark: 0, bars: 0 };
    const D = {
      T: 0,
      hype: 0,
      reduce,
      P: (x, y, o) => P4(x, y, o),
      r: (x, y, w, h, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(x * S4, y * S4, w * S4, h * S4);
      },
      dot: (x, y, r, c) => {
        ctx.fillStyle = c;
        disc(x, y, r);
      },
      path: (d, c) => {
        ctx.save();
        ctx.scale(S4, S4);
        ctx.fillStyle = c;
        ctx.fill(new Path2D(d));
        ctx.restore();
      },
      at: (x, y, rot2, fn) => {
        ctx.save();
        ctx.translate(x * S4, y * S4);
        ctx.rotate(rot2);
        fn();
        ctx.restore();
      },
      line: (pts, c, w) => {
        ctx.strokeStyle = c;
        ctx.lineWidth = w * S4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        pts.forEach(([x, y], i) => i ? ctx.lineTo(x * S4, y * S4) : ctx.moveTo(x * S4, y * S4));
        ctx.stroke();
      },
      a: (v) => {
        ctx.globalAlpha = v;
      },
      lighter: () => {
        ctx.globalCompositeOperation = "lighter";
      },
      normal: () => {
        ctx.globalCompositeOperation = "source-over";
      },
      ell: (x, y, rx, ry, c) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(x * S4, y * S4, rx * S4, ry * S4, 0, 0, 7);
        ctx.fill();
      },
      glow: (x, y, r, c, al) => glow(ctx, x, y, r, c, al),
      poly: (pts, c) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        pts.forEach(([x, y], i) => i ? ctx.lineTo(x * S4, y * S4) : ctx.moveTo(x * S4, y * S4));
        ctx.fill();
      },
      ringAt: (x, y, rx, ry, c, w) => {
        ctx.strokeStyle = c;
        ctx.lineWidth = w * S4;
        ctx.beginPath();
        ctx.ellipse(x * S4, y * S4, rx * S4, ry * S4, 0, 0, 7);
        ctx.stroke();
      },
      /** A beam of light from a lamp to where it lands, soft at its sides (`rgb` as '255,246,214'). */
      beam: (x1, y1, x2, y2, w, rgb3, a) => {
        const len = Math.hypot(x2 - x1, y2 - y1);
        if (len < 1) return;
        ctx.save();
        ctx.translate(x1 * S4, y1 * S4);
        ctx.rotate(Math.atan2(y2 - y1, x2 - x1));
        const g = ctx.createLinearGradient(0, 0, len * S4, 0);
        g.addColorStop(0, `rgba(${rgb3},${a})`);
        g.addColorStop(1, `rgba(${rgb3},0)`);
        ctx.fillStyle = g;
        for (let i = 1; i <= 7; i++) {
          ctx.globalAlpha = 0.24;
          const e = w * i / 7;
          ctx.beginPath();
          ctx.moveTo(0, -0.4 * i * S4);
          ctx.lineTo(len * S4, -e * S4);
          ctx.lineTo(len * S4, e * S4);
          ctx.lineTo(0, 0.4 * i * S4);
          ctx.fill();
        }
        ctx.restore();
      },
      ray: (x, w, lean, rgb3, a) => D.beam(x, -8, x + lean, 178, w, rgb3, a),
      /** A bank of mist, gone at its edges. */
      mist: (x, y, rx, ry, rgb3, a) => {
        ctx.save();
        ctx.translate(x * S4, y * S4);
        ctx.scale(rx * S4, ry * S4);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, `rgba(${rgb3},${a})`);
        g.addColorStop(1, `rgba(${rgb3},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      },
      /** A curtain of northern light: its foot at y(x), h tall, a(x) bright. */
      aurora: (y, h, rgb3, a) => {
        for (let x = 0; x < AW2; x += 1.5) {
          const y0 = y(x), y1 = y0 + h, g = ctx.createLinearGradient(0, y0 * S4, 0, y1 * S4);
          g.addColorStop(0, `rgba(${rgb3},0)`);
          g.addColorStop(0.7, `rgba(${rgb3},${Math.max(0, a(x))})`);
          g.addColorStop(1, `rgba(${rgb3},0)`);
          ctx.fillStyle = g;
          const l = Math.round(x * S4), r = Math.round((x + 1.5) * S4);
          ctx.fillRect(l, y0 * S4, r - l, h * S4);
        }
      },
      /** A neon sign: tubes round its words, dark glass when it's off. */
      sign: (t, x, y, c, size, on) => {
        ctx.save();
        ctx.font = DISPLAY(size * S4);
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        const w = ctx.measureText(t).width / S4;
        ctx.fillStyle = "rgba(10,7,20,.88)";
        ctx.beginPath();
        ctx.roundRect((x - 3) * S4, (y - 2) * S4, (w + 6) * S4, (size + 4) * S4, 2 * S4);
        ctx.fill();
        ctx.strokeStyle = on ? c : "#3a3450";
        ctx.lineWidth = 0.6 * S4;
        if (on) {
          ctx.shadowColor = c;
          ctx.shadowBlur = 4 * S4;
        }
        ctx.stroke();
        ctx.fillStyle = on ? c : "#3a3450";
        ctx.fillText(t, x * S4, (y + size / 2 + 0.4) * S4);
        if (on) {
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.45;
          ctx.fillStyle = "#fff";
          ctx.fillText(t, x * S4, (y + size / 2 + 0.4) * S4);
        }
        ctx.restore();
      },
      zap: (x1, y1, x2, y2, c) => bolt(ctx, x1, y1, x2, y2, c, 2, 16),
      text: (t, x, y, c, size) => {
        ctx.font = DISPLAY(size * S4);
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        ctx.fillStyle = c;
        ctx.fillText(t, x * S4, y * S4);
      }
    };
    function setTheme(id) {
      themeId = id;
      ARN = stadium(id, S4);
      th = ARN.th;
      parts.length = 0;
      D.bolt = null;
    }
    const wake = () => {
      if (visible && !running && !stopped) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
    };
    const io = typeof IntersectionObserver === "function" ? new IntersectionObserver((es) => {
      visible = es[0].isIntersecting && !document.hidden;
      wake();
    }) : null;
    io?.observe(cv2);
    const onVis = () => {
      visible = !document.hidden;
      wake();
    };
    document.addEventListener("visibilitychange", onVis);
    requestAnimationFrame(frame);
    return {
      play,
      setPets,
      sync,
      setTheme,
      setRibbon: (txt) => {
        ribText = txt;
        rib = ribbon(txt, S4);
      },
      setSpeed: (k) => {
        speed = k;
      },
      busy: () => busy,
      destroy: () => {
        stopped = true;
        visible = false;
        io?.disconnect();
        document.removeEventListener("visibilitychange", onVis);
      }
    };
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/pet-sprite.ts
  var fallbacks = /* @__PURE__ */ new Map();
  function fromLocker(id) {
    const had = fallbacks.get(id);
    if (had) return had;
    const a = arenaPetArt(id);
    const w = a?.art.w ?? 16;
    const h = a?.art.h ?? 16;
    const runs = [];
    if (a)
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; ) {
          const c = a.art.px[y * w + x] ?? 0;
          let end = x + 1;
          while (end < w && a.art.px[y * w + end] === c) end++;
          if (c >>> 24) runs.push({ path: `M${x - w / 2},${y - h}h${end - x + 0.04}v1.04h${x - end - 0.04}Z`, fill: `#${[c & 255, c >> 8 & 255, c >> 16 & 255].map((v) => v.toString(16).padStart(2, "0")).join("")}`, alpha: (c >>> 24) / 255 });
          x = end;
        }
    const made = { w, h, size: 2, flies: a?.flies ?? false, draw: (k) => runs.forEach((r) => k.mark(r.path, r.fill, r.alpha)) };
    fallbacks.set(id, made);
    return made;
  }
  function stagePet(p) {
    return { ...p, kind: petKind(p.id)?.name ?? p.name, art: PET_DRAWINGS[p.id] ?? fromLocker(p.id) };
  }

  // ../CrankHog/src/core/campaign/world/types.ts
  var DIRS = ["down", "left", "up", "right"];
  var STEP = {
    down: [0, 1],
    left: [-1, 0],
    up: [0, -1],
    right: [1, 0]
  };
  var TILE = 16;

  // ../CrankHog/src/core/campaign/world/map.ts
  function mapSize(map) {
    return { w: map.rows[0]?.length ?? 0, h: map.rows.length };
  }
  function tileAt(map, x, y) {
    const ch = map.rows[y]?.[x];
    return ch === void 0 ? void 0 : map.legend[ch];
  }
  function ahead(x, y, dir) {
    const [dx, dy] = STEP[dir];
    return [x + dx, y + dy];
  }

  // ../CrankHog/src/core/campaign/world/move.ts
  var WALK_SPEED = 4;
  function standing(x, y, dir = "down") {
    return { x, y, fromX: x, fromY: y, t: 1, dir, steps: 0 };
  }
  var isWalking = (w) => w.t < 1;
  function position(w) {
    return { x: w.fromX + (w.x - w.fromX) * w.t, y: w.fromY + (w.y - w.fromY) * w.t };
  }
  function free(map, x, y, taken) {
    const { w, h } = mapSize(map);
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    return !!tileAt(map, x, y)?.walk && !taken(x, y);
  }
  function tryStep(w, dir, map, taken, turnFirst = true) {
    if (isWalking(w)) return w;
    if (turnFirst && w.dir !== dir) return { ...w, dir };
    const [nx, ny] = ahead(w.x, w.y, dir);
    if (!free(map, nx, ny, taken)) return { ...w, dir };
    return { x: nx, y: ny, fromX: w.x, fromY: w.y, t: 0, dir, steps: w.steps + 1 };
  }
  function advance(w, dt, speed = WALK_SPEED) {
    if (!isWalking(w)) return w;
    const t = Math.min(1, w.t + dt * speed);
    return t >= 1 ? { ...w, t: 1, fromX: w.x, fromY: w.y } : { ...w, t };
  }

  // ../CrankHog/src/core/campaign/world/paint.ts
  var Painter = class {
    constructor(w, h, fill2) {
      this.w = w;
      this.h = h;
      __publicField(this, "grid");
      this.grid = Array.from({ length: h }, () => Array.from({ length: w }, () => fill2));
    }
    rect(x, y, w, h, ch) {
      for (let j = y; j < y + h; j++) {
        const row = this.grid[j];
        if (row) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) row[i] = ch;
      }
      return this;
    }
    set(x, y, ch) {
      return this.rect(x, y, 1, 1, ch);
    }
    /** A row of characters starting at (x, y). */
    text(x, y, s) {
      ;
      [...s].forEach((ch, i) => this.set(x + i, y, ch));
      return this;
    }
    rows() {
      return this.grid.map((r) => r.join(""));
    }
  };

  // ../CrankHog/src/core/battles/hub/town.ts
  var T = (art, walk) => ({ art, walk });
  var OUTSIDE = {
    g: T("grass", true),
    p: T("path", true),
    c: T("cobble", true),
    t: T("tree", false),
    R: T("roof", false),
    H: T("housewall", false),
    W: T("housewindow", false),
    d: T("housedoor", true),
    f: T("fence", false),
    w: T("water", false),
    F: T("flowers", true),
    s: T("sign", false),
    K: T("barnroof", false),
    B: T("barnwall", false),
    o: T("barndoor", true),
    h: T("hedge", false)
  };
  var INSIDE = {
    "#": T("wall", false),
    x: T("window", false),
    ".": T("floor", true),
    r: T("rug", true),
    D: T("door", true),
    b: T("bench", false),
    T: T("table", false)
  };
  var bare = (id, name, rows, legend, indoors = false) => ({
    id,
    name,
    rows,
    legend,
    warps: [],
    npcs: [],
    indoors
  });
  var TOWN_W = 44;
  var TOWN_H = 28;
  var GYM_X = [3, 13, 25, 35];
  var gymDoor = (i) => [GYM_X[i % 4] + 2, i < 4 ? 4 : 25];
  var town = new Painter(TOWN_W, TOWN_H, "g").rect(0, 0, TOWN_W, 1, "t").rect(0, TOWN_H - 1, TOWN_W, 1, "t").rect(0, 0, 1, TOWN_H, "t").rect(TOWN_W - 1, 0, 1, TOWN_H, "t").rect(2, 6, 40, 1, "p").rect(2, 26, 40, 1, "p").rect(2, 6, 1, 21, "p").rect(41, 6, 1, 21, "p").rect(1, 13, 13, 2, "p").rect(30, 13, 12, 2, "p").rect(21, 7, 2, 3, "p").rect(21, 18, 2, 8, "p").rect(14, 10, 16, 8, "c").rect(20, 12, 4, 3, "w").set(17, 10, "s").rect(4, 9, 7, 2, "R").rect(4, 11, 7, 2, "H").set(5, 12, "W").set(9, 12, "W").set(7, 12, "d").rect(32, 9, 9, 2, "K").rect(32, 11, 9, 2, "B").rect(35, 12, 2, 1, "o").rect(14, 9, 3, 1, "F").rect(27, 9, 3, 1, "F").rect(14, 18, 3, 1, "F").rect(27, 18, 3, 1, "F").rect(3, 17, 8, 1, "h").rect(33, 17, 8, 1, "h");
  GYMS.forEach((_, i) => {
    const x = GYM_X[i % 4];
    const roof = i < 4 ? 1 : 22;
    const [dx, dy] = gymDoor(i);
    town.rect(x, roof, 6, 2, "R").rect(x, roof + 2, 6, 2, "H").set(x + 1, roof + 3, "W").set(x + 4, roof + 3, "W").set(dx, dy, "d").set(dx, dy + 1, "p").set(x + 5, dy + 1, "s");
  });
  var gymIdTail = (gymId) => gymId.replace(/^gym\./, "");
  var gymMapId = (gymId) => `hub.gym.${gymIdTail(gymId)}`;
  var trainerSays = (id) => trainerById(id)?.says ?? "";
  var TOWN = {
    map: bare("hub.town", "Pen Town", town.rows(), OUTSIDE),
    doors: [
      { x: 7, y: 12, to: { map: "hub.pen", x: 6, y: 7, dir: "up" } },
      { x: 35, y: 12, to: { map: "hub.hall", x: 8, y: 9, dir: "up" } },
      { x: 36, y: 12, to: { map: "hub.hall", x: 9, y: 9, dir: "up" } },
      ...GYMS.map((g, i) => {
        const [x, y] = gymDoor(i);
        return {
          x,
          y,
          to: { map: gymMapId(g.id), x: 7, y: 9, dir: "up" }
        };
      })
    ],
    people: [
      {
        id: "tr.kit",
        who: "tr.kit",
        name: "Kit",
        x: 8,
        y: 14,
        dir: "right",
        wander: 2,
        says: trainerSays("tr.kit"),
        action: { k: "trainer", trainerId: "tr.kit" }
      },
      {
        id: "tr.moss",
        who: "tr.moss",
        name: "Moss",
        x: 18,
        y: 16,
        dir: "up",
        wander: 2,
        says: trainerSays("tr.moss"),
        action: { k: "trainer", trainerId: "tr.moss" }
      },
      {
        id: "tr.vee",
        who: "tr.vee",
        name: "Vee",
        x: 27,
        y: 11,
        dir: "left",
        wander: 2,
        says: trainerSays("tr.vee"),
        action: { k: "trainer", trainerId: "tr.vee" }
      },
      {
        id: "tr.gus",
        who: "tr.gus",
        name: "Gus",
        x: 12,
        y: 21,
        dir: "down",
        wander: 3,
        says: trainerSays("tr.gus"),
        action: { k: "trainer", trainerId: "tr.gus" }
      },
      {
        id: "tr.ash",
        who: "tr.ash",
        name: "Ash",
        x: 31,
        y: 7,
        dir: "down",
        wander: 3,
        says: trainerSays("tr.ash"),
        action: { k: "trainer", trainerId: "tr.ash" }
      }
    ],
    things: [
      {
        x: 17,
        y: 10,
        says: "The noticeboard: who\u2019s top among your friends.",
        action: { k: "board" }
      },
      ...GYMS.map((g, i) => {
        const x = GYM_X[i % 4] + 5;
        return {
          x,
          y: gymDoor(i)[1] + 1,
          says: `Gym ${i + 1}: ${g.leader}, ${g.place}. Level ${g.level}.`
        };
      })
    ]
  };
  var room = (w, h, doorX) => new Painter(w, h, ".").rect(0, 0, w, 1, "#").rect(0, 0, 1, h, "#").rect(w - 1, 0, 1, h, "#").rect(0, h - 1, w, 1, "#").set(doorX, h - 1, "D");
  function gymPlace(gymId, i) {
    const g = GYMS[i];
    const p = room(15, 11, 7).rect(4, 3, 7, 5, "r").set(3, 0, "x").set(11, 0, "x");
    const [tx, ty] = gymDoor(i);
    return {
      map: bare(gymMapId(gymId), g.place, p.rows(), INSIDE, true),
      doors: [{ x: 7, y: 10, to: { map: "hub.town", x: tx, y: ty + 1, dir: "down" } }],
      people: [
        {
          id: `leader.${gymIdTail(gymId)}`,
          who: `leader.${gymIdTail(gymId)}`,
          name: g.leader,
          x: 7,
          y: 2,
          dir: "down",
          says: g.says,
          action: { k: "gym", gymId }
        }
      ],
      things: []
    };
  }
  var PEN = {
    map: bare("hub.pen", "Your pen", room(13, 9, 6).rect(1, 1, 3, 1, "b").rect(9, 1, 3, 1, "b").set(4, 0, "x").set(8, 0, "x").rows(), INSIDE, true),
    doors: [{ x: 6, y: 8, to: { map: "hub.town", x: 7, y: 13, dir: "down" } }],
    people: [
      {
        id: "keeper",
        who: "keeper",
        name: "Fen",
        x: 6,
        y: 2,
        dir: "down",
        says: "Your pets are fed and in. Want to see them?",
        action: { k: "pen" }
      }
    ],
    things: [
      {
        x: 1,
        y: 1,
        says: "Your pets\u2019 beds. Straw, mostly.",
        action: { k: "pen" }
      },
      {
        x: 9,
        y: 1,
        says: "The other beds. Room for plenty more.",
        action: { k: "pen" }
      }
    ]
  };
  var HALL = {
    map: bare(
      "hub.hall",
      "The live hall",
      room(17, 11, 8).set(9, 10, "D").rect(5, 2, 7, 1, "T").rect(1, 6, 3, 1, "b").rect(13, 6, 3, 1, "b").set(4, 0, "x").set(12, 0, "x").rows(),
      INSIDE,
      true
    ),
    doors: [
      { x: 8, y: 10, to: { map: "hub.town", x: 35, y: 13, dir: "down" } },
      { x: 9, y: 10, to: { map: "hub.town", x: 36, y: 13, dir: "down" } }
    ],
    people: [
      {
        id: "clerk",
        who: "clerk",
        name: "Ivy",
        x: 8,
        y: 1,
        dir: "down",
        says: "Welcome to the live hall. Challenges from your friends wait here.",
        action: { k: "desk" }
      }
    ],
    things: [
      ...[5, 6, 7, 9, 10, 11].map((x) => ({
        x,
        y: 2,
        says: "The front desk.",
        action: { k: "desk" }
      }))
    ]
  };
  var HUB = Object.fromEntries([TOWN, PEN, HALL, ...GYMS.map((g, i) => gymPlace(g.id, i))].map((p) => [p.map.id, p]));
  var HUB_START = {
    map: "hub.town",
    x: 7,
    y: 14,
    dir: "down"
  };
  var doorAt = (place, x, y) => place.doors.find((d) => d.x === x && d.y === y);
  function facing(place, x, y, dir, people) {
    const [ax, ay] = ahead(x, y, dir);
    const at2 = people.find((q) => q.x === ax && q.y === ay);
    const person = at2 ? place.people.find((p) => p.id === at2.id) : void 0;
    if (person) return { person };
    const thing = place.things.find((t) => t.x === ax && t.y === ay);
    if (thing) return { thing };
    const [bx, by] = ahead(ax, ay, dir);
    const over = people.find((q) => q.x === bx && q.y === by);
    if (over && thing === void 0 && tileAt(place.map, ax, ay)?.art === "table") return { person: place.people.find((p) => p.id === over.id) };
    return {};
  }
  var TRAINERS_IN_TOWN = TRAINERS.map((t) => t.id);

  // ../CrankHog/src/core/campaign/boss.ts
  var MAN_STAT = Math.round(100 / 0.6);

  // ../CrankHog/src/core/campaign/fights.ts
  var b = (name, type, level) => ({ name, type, level });
  var pair = (name, type, level, type2 = type) => [b(`${name} 1`, type, level), b(`${name} 2`, type2, level)];
  var FIGHTS = [
    // Act I
    { id: "c1-fox", chapter: 1, kind: "beast", name: "The fox in the hen house", beasts: [b("Fox", "sprint", 3)] },
    { id: "c1-beans", chapter: 1, kind: "set", name: "The bean field" },
    { id: "c2-badger", chapter: 2, kind: "beast", name: "The badger on the lane", beasts: [b("Badger", "climb", 5)], joins: ["mouse"] },
    { id: "c2-lane", chapter: 2, kind: "set", name: "The lane" },
    { id: "c2-hester", chapter: 2, kind: "man", name: "Hester's race to the bridge", man: { name: "Hester", legs: 330, grade: 1 } },
    { id: "c3-coyle", chapter: 3, kind: "set", name: "Coyle's tricycle", sideQuest: true },
    { id: "c3-fair", chapter: 3, kind: "boss", name: "The Lowfield Fair", beasts: [b("Bracken", "spin", 10)], man: { name: "Barnaby", legs: null, grade: 2, tss: 55 } },
    { id: "c4-road-out", chapter: 4, kind: "set", name: "The road out" },
    // Act II
    { id: "c5-toll-riders", chapter: 5, kind: "man", name: "Toll-riders on the bridge", man: { name: "Family toll-rider", legs: 80, grade: 1, called: "a Family toll-rider" } },
    { id: "c5-toll-dogs", chapter: 5, kind: "beast", name: "Toll dogs", beasts: pair("Yard dog", "sprint", 8) },
    // Gristle on the bridge, four years on a chain and fed on scraps: beaten by Push on (Diesel), never by spinning at him
    // (a spinner glances off his hide)
    { id: "c5-brannock", chapter: 5, kind: "boss", name: "Brannock on the bridge", beastsName: "Gristle on the bridge", beasts: [{ ...b("Gristle", "climb", 8), glances: "spin" }], man: { name: "Brannock", legs: 240, grade: 2, tss: 45 } },
    { id: "c5-counting-house", chapter: 5, kind: "man", name: "The counting house", man: { name: "Door guard", legs: 110, grade: 1, called: "the door guard" } },
    { id: "c6-kidlet", chapter: 6, kind: "wild", name: "Kidlet on the switchbacks", beasts: [b("Kidlet", "climb", 13)] },
    { id: "c6-climb", chapter: 6, kind: "set", name: "The climb up" },
    { id: "c6-agathe", chapter: 6, kind: "boss", name: "Mother Agathe", beasts: [b("Bell", "climb", 17), b("Moss", "diesel", 17)], man: { name: "Mother Agathe", legs: 320, grade: 4, tss: 55 } },
    { id: "c7-ambush", chapter: 7, kind: "man", name: "Night ambushes", man: { name: "Family night rider", legs: 80, grade: 2 } },
    { id: "c7-hootlet", chapter: 7, kind: "wild", name: "Hootlets in the canopy", beasts: [b("Hootlet", "spin", 16)] },
    { id: "c7-moth", chapter: 7, kind: "beast", name: "The lamp moth", beasts: [b("Lamp moth", "spin", 16)], joins: ["moth"] },
    { id: "c7-shadow", chapter: 7, kind: "scripted", name: "The Hogfather, shadow", man: { name: "The Hogfather", legs: null, grade: 3 } },
    { id: "c7-sable", chapter: 7, kind: "boss", name: "Sable", beasts: pair("Barn owl", "spin", 20), man: { name: "Sable", legs: 300, grade: 4, tss: 60 } },
    { id: "c8-heath", chapter: 8, kind: "man", name: "The heath hold-up", man: { name: "Family rider", legs: 70, grade: 3 } },
    { id: "c8-crab", chapter: 8, kind: "wild", name: "Pan crab under the start line", beasts: [b("Salt crab", "climb", 17)] },
    { id: "c8-twins", chapter: 8, kind: "boss", name: "The Dacre twins", beasts: [b("Ivo's lurcher", "sprint", 21), b("Squall", "sprint", 21)], man: { name: "Fenn Dacre", legs: 260, grade: 4, tss: 45 }, joins: ["squall"] },
    { id: "c9-vey", chapter: 9, kind: "boss", name: "Baron Lucan Vey", beasts: [b("Pride", "diesel", 24), b("Vanity", "diesel", 24)], man: { name: "Baron Lucan Vey", legs: 420, grade: 5, tss: 85 } },
    // Act III
    { id: "c10-fans", chapter: 10, kind: "man", name: "Fans on the road", man: { name: "A fan", legs: 90, grade: 2 } },
    { id: "c11-raid", chapter: 11, kind: "set", name: "The dawn raid" },
    { id: "c11-dogs", chapter: 11, kind: "beast", name: "The counting house dogs", beasts: [b("Yard dog", "sprint", 22), b("Yard dog", "sprint", 22), b("Yard dog", "sprint", 22)] },
    { id: "c12-agathe-dogs", chapter: 12, kind: "beast", name: "Agathe's dogs, feral", beasts: [b("Bell", "climb", 25), b("Moss", "diesel", 25)] },
    { id: "c12-quartermaster", chapter: 12, kind: "man", name: "The quartermaster's men", man: { name: "Quartermaster's guard", legs: 200, grade: 3 } },
    { id: "c12-sawtooth", chapter: 12, kind: "set", name: "The Sawtooth, again" },
    { id: "c13-duel", chapter: 13, kind: "boss", name: "The Hogfather, the duel", beasts: [b("Black lurcher", "sprint", 26), b("Black lurcher", "climb", 26)], man: { name: "The Hogfather", legs: null, grade: 6, tss: 85 } },
    { id: "c14-hounds", chapter: 14, kind: "beast", name: "Warden war-hounds", beasts: [b("War-hound", "sprint", 28), b("War-hound", "climb", 28), b("War-hound", "diesel", 28)] },
    { id: "c14-column", chapter: 14, kind: "scripted", name: "The Warden column", man: { name: "The Warden column", legs: null, grade: 6, tss: 60 } },
    // Act IV: no team
    { id: "c15-marsh", chapter: 15, kind: "set", name: "Halden to the marsh" },
    { id: "c16-tide", chapter: 16, kind: "set", name: "The tide", joins: ["gosling"] },
    { id: "c17-storm", chapter: 17, kind: "set", name: "The storm ride" },
    // Act V
    { id: "c18-rats", chapter: 18, kind: "beast", name: "Scrapyard rats", beasts: [b("Rat", "spin", 27), b("Rat", "spin", 27), b("Rat", "spin", 27)] },
    { id: "c18-patrol", chapter: 18, kind: "man", name: "Warden patrol", man: { name: "Bridgewater Warden", legs: 150, grade: 3 } },
    { id: "c19-perimeter", chapter: 19, kind: "set", name: "The perimeter road", joins: ["gristle"] },
    { id: "c19-mastiffs", chapter: 19, kind: "beast", name: "The kennel master's mastiffs", beasts: pair("Mastiff", "climb", 31) },
    { id: "c20-drain", chapter: 20, kind: "set", name: "Courthouse drain" },
    { id: "c20-rats", chapter: 20, kind: "beast", name: "Drain rats", beasts: [b("Rat", "spin", 30), b("Rat", "spin", 30), b("Rat", "spin", 30)] },
    { id: "c21-gaol", chapter: 21, kind: "man", name: "Sawtooth gaol", man: { name: "Gaoler", legs: 240, grade: 4 } },
    { id: "c21-hootspin", chapter: 21, kind: "wild", name: "Gloamwood without the moths", beasts: [b("Hootspin", "spin", 32)] },
    { id: "c21-vey", chapter: 21, kind: "boss", name: "Vey, the rematch", beasts: [b("Pride", "diesel", 35), b("Vanity", "diesel", 35)], man: { name: "Baron Lucan Vey", legs: 560, grade: 7, tss: 95 } },
    { id: "c22-leopard", chapter: 22, kind: "wild", name: "Snow line leopard", beasts: [b("Snow Line Leopard", "climb", 35)] },
    { id: "c22-spine", chapter: 22, kind: "set", name: "The Spine" },
    // Act VI
    { id: "c23-hogfather", chapter: 23, kind: "boss", name: "The Hogfather", beasts: [b("Black lurcher", "sprint", 35), b("Black lurcher", "climb", 35), b("Bracken", "spin", 40)], man: { name: "The Hogfather", legs: 700, grade: 9, tss: 115 } },
    { id: "c24-descent", chapter: 24, kind: "set", name: "Barnaby's descent" },
    { id: "c26-wardens", chapter: 26, kind: "man", name: "Wardens on every leg", man: { name: "Warden rider", legs: 150, grade: 4 } },
    { id: "c26-merrow", chapter: 26, kind: "boss", name: "Warden-General Merrow", beasts: [b("Hawk", "sprint", 37), b("Hawk", "sprint", 37), b("Hawk", "sprint", 37)], man: { name: "Aldous Merrow", legs: 800, grade: 10, tss: 100 } }
  ];

  // ../CrankHog/src/core/pixel-road/noise.ts
  var clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  var mod = (a, n2) => (a % n2 + n2) % n2;
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  function bayer(x, y) {
    return BAYER[(y & 3) << 2 | x & 3] ?? 0.5;
  }

  // ../CrankHog/src/core/pixel-road/road.ts
  var ROAD_HEIGHT_MAX = 20;
  var RELIEF_MAX = ROAD_HEIGHT_MAX - 2;

  // ../CrankHog/src/core/physics/bike.ts
  var G = 9.80665;
  var DEFAULT_BIKE = {
    riderKg: 75,
    bikeKg: 8.5,
    cda: 0.35,
    crr: 33e-4,
    drivetrainEff: 0.976,
    airDensity: 1.225,
    windMps: 0,
    wheelInertiaKgM2: 0.14,
    wheelRadiusM: 0.311
  };
  function forceModel(gradePct, p) {
    const theta = Math.atan((Number.isFinite(gradePct) ? gradePct : 0) / 100);
    const m2 = p.riderKg + p.bikeKg;
    return { a: m2 * G * (Math.sin(theta) + p.crr * Math.cos(theta)), b: 0.5 * p.airDensity * p.cda, w: p.windMps };
  }
  function force(fm, v) {
    const air = v + fm.w;
    return fm.a + fm.b * air * Math.abs(air);
  }
  function wheelPower(powerW, p) {
    return p.drivetrainEff * (Number.isFinite(powerW) ? Math.max(0, powerW) : 0);
  }
  function steadySpeedForPower(powerW, gradePct, p = DEFAULT_BIKE) {
    const fm = forceModel(gradePct, p);
    const target = wheelPower(powerW, p);
    const v0 = zeroForceSpeed(fm);
    if (!Number.isFinite(v0)) return Number.POSITIVE_INFINITY;
    if (target === 0) return v0;
    if (fm.b === 0) return target / fm.a;
    const g = (v2) => force(fm, v2) * v2 - target;
    let lo = v0;
    let hi = Math.max(30, 2 * v0);
    while (g(hi) < 0) hi *= 2;
    let v = hi;
    for (let i = 0; i < 100; i++) {
      const gv = g(v);
      if (Math.abs(gv) <= 1e-9 * Math.max(1, target)) return v;
      if (gv > 0) hi = v;
      else lo = v;
      const slope = force(fm, v) + 2 * fm.b * Math.abs(v + fm.w) * v;
      let next = slope > 0 ? v - gv / slope : Number.NaN;
      if (!(next > lo && next < hi)) next = 0.5 * (lo + hi);
      if (Math.abs(next - v) <= 1e-12 * Math.max(1, v)) return next;
      v = next;
    }
    return v;
  }
  function zeroForceSpeed(fm) {
    if (fm.b === 0) return fm.a > 0 ? 0 : Number.POSITIVE_INFINITY;
    const c = -fm.a / fm.b;
    const air = c >= 0 ? Math.sqrt(c) : -Math.sqrt(-c);
    return Math.max(0, air - fm.w);
  }

  // ../CrankHog/src/core/campaign/world/ride-road.ts
  var STAND_IN_FTP_W = 230;
  var HILL_GRADE = 6;
  var HILL_S = 8 * 60;
  var HILL_LOW = 0.85;
  var DIP_EVERY_M = 400;
  var DIP_DOWN_M = 150;
  var DIP_DOWN_PCT = -5;
  var ROWS_M = 260;
  var ROWS_PCT = 5;
  var ROLLING = [
    { m: 400, pct: 3 },
    { m: 250, pct: 0 },
    { m: 400, pct: -3 },
    { m: 250, pct: 0 }
  ];
  var LEGS = {
    climb: [{ m: 1e3, pct: HILL_GRADE }],
    descents: [{ m: DIP_DOWN_M, pct: DIP_DOWN_PCT }, { m: DIP_EVERY_M - DIP_DOWN_M, pct: 0 }],
    rows: [{ m: ROWS_M, pct: ROWS_PCT }, { m: ROWS_M, pct: -ROWS_PCT }],
    rolling: ROLLING
  };
  var HILL_TOP_M = Math.round(Math.min(22, steadySpeedForPower(HILL_LOW * STAND_IN_FTP_W, HILL_GRADE)) * HILL_S);

  // ../CrankHog/src/core/campaign/world/chapter1.ts
  var T2 = (art, walk) => ({ art, walk });
  var house = new Painter(20, 12, ".").rect(0, 0, 20, 1, "#").rect(0, 0, 1, 12, "#").rect(19, 0, 1, 12, "#").rect(0, 11, 20, 1, "#").set(4, 0, "w").set(10, 0, "w").set(15, 0, "w").rect(1, 1, 1, 2, "b").rect(17, 1, 1, 2, "b").rect(1, 8, 1, 2, "h").rect(7, 1, 2, 1, "S").rect(10, 1, 2, 1, "s").rect(5, 3, 5, 4, "r").rect(6, 4, 3, 2, "T").set(15, 4, "c").rect(8, 9, 2, 1, "k").rect(9, 11, 2, 1, "D");
  var FARMHOUSE = {
    id: "lowfield.house",
    name: "The farmhouse",
    indoors: true,
    rows: house.rows(),
    legend: {
      "#": T2("wall", false),
      w: T2("window", false),
      ".": T2("floor", true),
      r: T2("rug", true),
      b: T2("bed", false),
      h: T2("bed", false),
      S: T2("dresser", false),
      s: T2("stove", false),
      T: T2("table", false),
      c: T2("chair", false),
      k: T2("boots", false),
      D: T2("door", true)
    },
    warps: [
      { x: 9, y: 11, to: { map: "lowfield.yard", x: 22, y: 6, dir: "down" } },
      { x: 10, y: 11, to: { map: "lowfield.yard", x: 22, y: 6, dir: "down" } }
    ],
    npcs: [
      // in the kitchen until the evening, when he takes his chair out to the beans (tusker.beans)
      { id: "tusker", who: "tusker", x: 10, y: 4, dir: "left", when: ["!c1.slice"], talk: [{ when: ["!c1.tusker"], script: "c1.tusker" }, { when: ["c1.haul"], script: "c1.tusker.after" }, { script: "c1.tusker.again" }] },
      { id: "marjoram", who: "marjoram", x: 11, y: 2, dir: "up", talk: [{ when: ["!c1.told"], script: "c1.marjoram" }, { when: ["!c1.haul"], script: "c1.marjoram.go" }, { when: ["c1.slice", "!c2", "c1.m.eve"], script: "c1.marjoram.evening2" }, { when: ["c1.slice", "!c2"], script: "c1.marjoram.evening" }, { script: "c1.marjoram.after" }] },
      { id: "barnaby", who: "barnaby", x: 16, y: 4, dir: "left", when: ["!c1.told"], talk: [{ when: ["c1.barnaby.1"], script: "c1.barnaby.reading2" }, { script: "c1.barnaby.reading" }] }
    ],
    things: [
      { x: 1, y: 1, talk: [{ script: "c1.bed" }] },
      { x: 1, y: 2, talk: [{ script: "c1.bed" }] },
      { x: 1, y: 8, talk: [{ script: "c1.hesterbed" }] },
      { x: 1, y: 9, talk: [{ script: "c1.hesterbed" }] },
      ...[10, 11].map((x) => ({ x, y: 1, talk: [{ when: ["c1.slice", "!c2"], script: "c1.stove.evening" }, { script: "c1.stove" }] })),
      { x: 7, y: 1, talk: [{ script: "c1.dresser" }] },
      { x: 8, y: 1, talk: [{ script: "c1.dresser" }] },
      ...[4, 10, 15].map((x) => ({ x, y: 0, talk: [{ when: ["c1.slice", "!c2"], script: "c1.window.evening" }, { script: "c1.window" }] })),
      ...[8, 9].map((x) => ({ x, y: 9, talk: [{ when: ["c1.slice", "!c2"], script: "c1.boots.evening" }, { when: ["c1.told"], script: "c1.boots.out" }, { script: "c1.boots" }] })),
      { x: 15, y: 4, talk: [{ when: ["c1.told"], script: "c1.chair" }, { script: "c1.chair.reading" }] },
      ...[1, 2].map((y) => ({ x: 17, y, talk: [{ when: ["c1.slice", "!c2"], script: "c1.barnabybed.evening" }, { script: "c1.barnabybed" }] })),
      ...[[6, 4], [7, 4], [8, 4], [6, 5], [7, 5], [8, 5]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ script: "c1.table" }] }))
    ],
    triggers: [{ x: 3, y: 2, script: "c1.open", when: ["!c1.awake"], once: true }],
    // the book Barnaby left on his chair when he went out to the barn
    decor: [{ who: "book", x: 15, y: 4, when: ["c1.told"], dy: -5 }]
  };
  var yard = new Painter(32, 18, "g").rect(0, 0, 32, 1, "t").rect(0, 0, 1, 18, "t").rect(31, 0, 1, 18, "t").rect(2, 1, 10, 2, "K").rect(2, 3, 10, 3, "B").rect(5, 5, 2, 1, "o").rect(18, 1, 10, 2, "R").rect(18, 3, 10, 3, "H").set(20, 4, "W").set(25, 4, "W").set(22, 5, "d").rect(22, 6, 1, 5, "p").rect(15, 10, 8, 1, "p").rect(15, 11, 1, 7, "p").rect(5, 6, 2, 1, "p").rect(6, 7, 1, 3, "p").rect(6, 10, 10, 1, "p").rect(0, 14, 32, 1, "f").set(15, 14, "x").rect(24, 8, 6, 1, "v").rect(24, 10, 6, 1, "v").rect(24, 12, 6, 1, "v").rect(1, 15, 3, 3, "t").rect(28, 15, 3, 3, "t").set(19, 6, "F").set(26, 6, "F").set(27, 7, "F").set(1, 9, "t").set(1, 10, "t").rect(9, 6, 2, 1, "k").set(3, 7, "u").rect(13, 2, 3, 2, "L");
  var FARMYARD = {
    id: "lowfield.yard",
    name: "Lowfield farm",
    rows: yard.rows(),
    legend: {
      g: T2("grass", true),
      p: T2("path", true),
      t: T2("tree", false),
      K: T2("barnroof", false),
      B: T2("barnwall", false),
      o: T2("barndoor", true),
      R: T2("roof", false),
      H: T2("housewall", false),
      W: T2("housewindow", false),
      d: T2("housedoor", true),
      f: T2("fence", false),
      x: T2("gate", true),
      v: T2("beans", false),
      F: T2("flowers", true),
      k: T2("bike", false),
      u: T2("tub", false),
      L: T2("woodpile", false)
    },
    warps: [
      { x: 22, y: 5, to: { map: "lowfield.house", x: 9, y: 10, dir: "up" } },
      { x: 5, y: 5, to: { map: "lowfield.barn", x: 8, y: 9, dir: "up" } },
      { x: 6, y: 5, to: { map: "lowfield.barn", x: 9, y: 9, dir: "up" } }
    ],
    npcs: [
      { id: "barnaby.yard", who: "barnaby", x: 12, y: 7, dir: "left", when: ["c1.told", "!c1.haul"], talk: [{ when: ["c1.haul.asked"], script: "c1.barnaby.ready.again" }, { script: "c1.barnaby.ready" }] },
      { id: "bracken", who: "bracken", x: 8, y: 9, dir: "down", wander: 3, when: ["!c1.bracken.barn"], talk: [{ when: ["c1.told", "!c1.haul"], script: "c1.bracken.near" }, { when: ["c1.home", "!c2", "!c1.loop"], script: "c1.bracken.near" }, { script: "c1.bracken" }] },
      { id: "hester.yard", who: "hester", x: 18, y: 12, dir: "up", when: ["c1.home", "!c2"], wander: 2, talk: [{ when: ["c1.hester.1"], script: "c1.hester.after2" }, { script: "c1.hester.after" }] },
      // after the loop he goes in to bed, as he says
      { id: "barnaby.home", who: "barnaby", x: 14, y: 12, dir: "right", when: ["c1.home", "!c2", "!c1.loop"], talk: [{ when: ["c1.slice", "c1.loop.asked"], script: "c1.loop.ask.again" }, { when: ["c1.slice", "!c2"], script: "c1.loop.ask" }, { script: "c1.barnaby.home" }] },
      { id: "marjoram.yard", who: "marjoram", x: 16, y: 11, dir: "down", when: ["c1.home", "!c1.slice"], talk: [{ script: "c1.marjoram.after" }] },
      // the evening: Tusker in his chair at the bean rows, supervising
      { id: "tusker.beans", who: "tusker", x: 23, y: 11, dir: "down", when: ["c1.slice", "!c2"], talk: [{ when: ["!c1.tusker"], script: "c1.tusker" }, { when: ["!c1.beans", "c1.beans.asked"], script: "c1.beans.ask.again" }, { when: ["!c1.beans"], script: "c1.beans.ask" }, { when: ["c1.tusker.yard"], script: "c1.tusker.yard2" }, { script: "c1.tusker.yard" }] },
      // the hens: everyone's and no one's, never caught
      { id: "hens", who: "hens", x: 20, y: 12, dir: "left", when: ["!c4"], wander: 2, talk: [{ script: "c1.hens" }] }
    ],
    // his chair, under him
    decor: [{ who: "chair", x: 23, y: 11, dir: "down", when: ["c1.slice", "!c2"], dy: -3 }],
    things: [
      { x: 9, y: 6, talk: [{ when: ["!c1.told"], script: "c1.bike" }, { when: ["!c1.haul"], script: "c1.bike.full" }, { script: "c1.bike.after" }] },
      { x: 10, y: 6, talk: [{ when: ["!c1.told"], script: "c1.bike" }, { when: ["!c1.haul"], script: "c1.bike.full" }, { script: "c1.bike.after" }] },
      { x: 3, y: 7, talk: [{ script: "c1.tub" }] },
      // one state a day: full, the near rows picked for Bramblecross, the far rows too, coming on again
      ...[8, 10, 12].flatMap((y) => [24, 25, 26, 27, 28, 29].map((x) => ({ x, y, talk: [
        { when: ["c4.dawn"], script: "c4.beans" },
        { when: ["c2"], script: "c2.beans" },
        { when: ["c1.beans"], script: "c1.beans.all" },
        { when: ["c1.haul"], script: "c1.beans.picked" },
        { script: "c1.beans" }
      ] }))),
      // the chalk on the barn wall, either side of the door: the heights, then the scores
      ...[4, 7].map((x) => ({ x, y: 5, talk: [
        { when: ["c4.dawn"], script: "c4.chalk" },
        { when: ["c3-fair.done"], script: "c3.chalk" },
        { when: ["c2-hester.done"], script: "c2.chalk" },
        { script: "c1.chalk" }
      ] })),
      ...[[13, 2], [14, 2], [15, 2], [13, 3], [14, 3], [15, 3]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.woodpile" }, { script: "c1.woodpile" }] })),
      ...[[19, 6], [26, 6], [27, 7]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.flowers" }, { script: "c1.flowers" }] }))
    ],
    triggers: [
      { x: 15, y: 14, script: "c1.gate", when: ["!c1.haul"] },
      { x: 15, y: 17, script: "c1.lane.end" },
      // the bottom field's far edge: it answers, and steps you back
      ...Array.from({ length: 24 }, (_, i) => i + 4).filter((x) => x !== 15).map((x) => ({ x, y: 17, script: "c1.field.edge" }))
    ]
  };
  var barn = new Painter(18, 11, ":").rect(0, 0, 18, 1, "P").rect(0, 0, 1, 11, "P").rect(17, 0, 1, 11, "P").rect(0, 10, 18, 1, "P").rect(7, 0, 4, 1, "J").rect(1, 1, 3, 3, "Y").rect(1, 4, 2, 1, "Y").set(4, 1, "l").rect(8, 3, 2, 1, "Q").rect(14, 1, 3, 1, "E").rect(13, 7, 3, 1, "C").set(15, 6, "C").rect(2, 8, 2, 1, "Z").rect(10, 10, 2, 1, "N").rect(8, 10, 2, 1, "O");
  var BARN = {
    id: "lowfield.barn",
    name: "The barn",
    indoors: true,
    rows: barn.rows(),
    legend: {
      P: T2("plank", false),
      J: T2("hooks", false),
      ":": T2("straw", true),
      Y: T2("hay", false),
      l: T2("ladder", false),
      Q: T2("block", false),
      E: T2("bench", false),
      C: T2("crates", false),
      Z: T2("sacks", false),
      N: T2("rack", false),
      O: T2("barndoorin", true)
    },
    warps: [
      { x: 8, y: 10, to: { map: "lowfield.yard", x: 5, y: 6, dir: "down" } },
      { x: 9, y: 10, to: { map: "lowfield.yard", x: 6, y: 6, dir: "down" } }
    ],
    // the post holding up the middle of the roof, under the hooks, facing the door
    decor: [{ who: "post", x: 9, y: 5, block: true }],
    // after the evening loop, at his bench, as he said
    npcs: [
      { id: "barnaby.loop", who: "barnaby", x: 15, y: 2, dir: "up", when: ["c1.loop", "!c2"], talk: [{ script: "c1.barnaby.bench" }] },
      // Bracken padded in after him, and lies at the foot of his bench
      { id: "bracken.bench", who: "bracken.lying", x: 14, y: 2, dir: "right", when: ["c1.bracken.barn", "!c2"], talk: [{ script: "c1.bracken.bench" }] }
    ],
    things: [
      ...[[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [1, 4], [2, 4]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.barn.hay" }, { script: "c1.barn.hay" }] })),
      { x: 4, y: 1, talk: [{ script: "c1.barn.ladder" }] },
      ...[7, 8, 9, 10].map((x) => ({ x, y: 0, talk: [{ script: "c1.barn.hooks" }] })),
      { x: 8, y: 3, talk: [{ script: "c1.barn.block" }] },
      { x: 9, y: 3, talk: [{ script: "c1.barn.block" }] },
      ...[14, 15, 16].map((x) => ({ x, y: 1, talk: [{ script: "c1.barn.bench" }] })),
      ...[[13, 7], [14, 7], [15, 7], [15, 6]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["!c1.haul"], script: "c1.barn.crates" }, { when: ["c4.dawn"], script: "c4.barn.crates" }, { when: ["c2"], script: "c2.barn.crates" }, { when: ["c1.beans"], script: "c1.barn.crates.full" }, { script: "c1.barn.crates.after" }] })),
      { x: 2, y: 8, talk: [{ script: "c1.barn.sacks" }] },
      { x: 3, y: 8, talk: [{ script: "c1.barn.sacks" }] },
      { x: 9, y: 5, talk: [{ script: "c1.barn.post" }] },
      { x: 10, y: 10, talk: [{ script: "c1.barn.rack" }] },
      { x: 11, y: 10, talk: [{ script: "c1.barn.rack" }] }
    ],
    triggers: [
      { x: 8, y: 9, script: "c1.barn.in", when: ["!c1.barn"] },
      { x: 9, y: 9, script: "c1.barn.in", when: ["!c1.barn"] }
    ]
  };
  var bridge = new Painter(24, 13, "g").rect(0, 0, 24, 1, "t").rect(0, 12, 24, 1, "t").rect(0, 11, 4, 1, "t").rect(20, 11, 4, 1, "t").rect(9, 0, 4, 13, "~").rect(9, 4, 4, 1, "=").rect(9, 7, 4, 1, "=").rect(9, 5, 4, 2, "b").rect(0, 5, 9, 2, "p").rect(13, 5, 11, 2, "p").rect(17, 7, 1, 4, "p").rect(15, 1, 4, 2, "R").rect(15, 3, 4, 1, "H").set(16, 3, "W").rect(20, 1, 4, 2, "R").rect(20, 3, 4, 1, "H").set(22, 3, "W").rect(19, 8, 2, 1, "M").rect(22, 8, 2, 1, "M").rect(19, 10, 2, 1, "M").set(7, 3, "s").set(3, 8, "F").set(5, 9, "F").set(14, 9, "F");
  var BRIDGE = {
    id: "bramblecross.bridge",
    name: "The bridge at Bramblecross",
    rows: bridge.rows(),
    legend: {
      g: T2("grass", true),
      p: T2("path", true),
      t: T2("tree", false),
      "~": T2("water", false),
      "=": T2("bridgerail", false),
      b: T2("bridge", true),
      R: T2("roof", false),
      H: T2("housewall", false),
      W: T2("housewindow", false),
      M: T2("stall", false),
      s: T2("sign", false),
      F: T2("flowers", true)
    },
    // the road home
    warps: [
      { x: 0, y: 5, to: { map: "lowfield.yard", x: 15, y: 13, dir: "up" } },
      { x: 0, y: 6, to: { map: "lowfield.yard", x: 15, y: 13, dir: "up" } }
    ],
    npcs: [
      { id: "brannock", who: "brannock", x: 11, y: 5, dir: "left", keepsFacing: true, talk: [{ when: ["c1.brannock.talked"], script: "c1.brannock.again" }, { script: "c1.brannock" }] },
      // on the bridge at Brannock's feet, on the chain
      { id: "gristle", who: "gristle", x: 12, y: 5, dir: "left", talk: [{ when: ["c1.gristle.looked", "!c1.gristle.touched"], script: "c1.gristle.reach" }, { when: ["c1.gristle.touched"], script: "c1.gristle.after" }, { script: "c1.gristle" }] },
      { id: "barnaby.bridge", who: "barnaby", x: 6, y: 5, dir: "right", when: ["c1.haul", "!c1.home"], talk: [{ when: ["c1.bridge.asked"], script: "c1.barnaby.bridge.again" }, { script: "c1.barnaby.bridge" }] },
      // Ned Barrow and his cart of pears, past the stalls
      { id: "ned", who: "ned", x: 21, y: 9, dir: "left", when: ["c1.haul", "!c1.home"], talk: [{ when: ["!c1.pear.shared", "!c1.pear.eaten"], script: "c1.ned" }, { script: "c1.ned.after" }] },
      { id: "ama", who: "ama", x: 21, y: 4, dir: "down", when: ["c1.haul", "!c1.home"], talk: [{ when: ["c1.ama.1"], script: "c1.ama.again" }, { script: "c1.ama" }] }
    ],
    // walking west off the bridge is the road home: the rest of the day plays out
    triggers: [
      { x: 0, y: 5, script: "c1.home", when: ["c1.haul", "!c1.home"] },
      { x: 0, y: 6, script: "c1.home", when: ["c1.haul", "!c1.home"] },
      // the road on east, and the path down to the river: somewhere else, not today
      { x: 23, y: 5, script: "c1.east" },
      { x: 23, y: 6, script: "c1.east" },
      { x: 17, y: 10, script: "c1.south" },
      // the rest of the edges: fields to the west, the market round the corner to the east
      ...[1, 2, 3, 4, 7, 8, 9, 10].map((y) => ({ x: 0, y, script: "c1.west.edge", when: ["!c1.home"] })),
      ...[4, 7, 9, 10].map((y) => ({ x: 23, y, script: "c1.east.edge" }))
    ],
    things: [
      { x: 7, y: 3, talk: [{ script: "c1.sign" }] },
      ...[16, 22].map((x) => ({ x, y: 3, talk: [{ script: "c1.market.window" }] })),
      ...[[19, 8], [20, 8], [22, 8], [23, 8], [19, 10], [20, 10]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ script: "c1.stall" }] }))
    ]
  };
  var CHAPTER1_SCRIPTS = {
    "c1.open": [
      { chapter: 1, title: "The loudest house" },
      { narrate: "Lowfield. Rain, beans, a river and a bridge, at the bottom of a valley where every road runs uphill." },
      { narrate: "The farm is at the end of the lane past the bridge. You can hear it before you see it." },
      { say: "marjoram", text: "LOIN." },
      { say: "tusker", text: "LOIN, you lazy little shit. The sun\u2019s been up an hour.", mood: 2 },
      { say: "barnaby", text: "Loin." },
      { say: "hester", text: "LOIN! THE SLOW ONE\u2019S STILL ASLEEP! EVERYONE! LOIN\u2019S STILL ASLEEP!", mood: 1 },
      { narrate: "That last one came from the roof of Old Coyle\u2019s pigeon loft, half a mile away." },
      { fade: "in" },
      { set: "c1.awake" },
      { narrate: "Loin learns Last One In: 15 seconds, all out, the way you get down the stairs when four people are shouting." }
    ],
    "c1.bed": [{ narrate: "Still warm. You could get back in. Four people would kill you." }],
    "c1.bed.sleep": [
      { narrate: "Your bed. The day\u2019s done with you, if you\u2019re done with it." },
      { if: ["!c1.beans"], then: [{ narrate: "Tusker\u2019s still out at the far rows, waiting for someone to carry the beans." }] },
      { if: ["!c1.loop"], then: [{ narrate: "Barnaby\u2019s going round the loop before dark." }] },
      { choice: ["Sleep", "Not yet"], start: 1, cancel: 1, then: [[{ run: "c2.open" }], [{ narrate: "Not yet." }]] }
    ],
    "c1.hesterbed": [{ narrate: "Hester\u2019s bed. Made with hospital corners, to make a point. There\u2019s a pigeon feather on the pillow." }],
    "c1.stove": [{ narrate: "Porridge. Marjoram is guarding it." }],
    "c1.stove.evening": [{ narrate: "Supper\u2019s pot, scraped clean. Hester scraped it. Hester always scrapes it." }],
    "c1.dresser": [{ narrate: "Plates, a cracked jug, and twenty years of Tusker\u2019s race numbers pinned to the back of the cupboard door." }],
    "c1.marjoram": [
      { say: "marjoram", text: "Up. Finally. Your brother\u2019s done the milk, been for a ride, and read half a book." },
      { say: "loin", text: "I was up. I was thinking." },
      { say: "marjoram", text: "Think on the bike. Market haul with Barnaby. Beans in the crate, the crate on your bike.", mood: 0 },
      { say: "marjoram", text: "And if Ned gives you a pear, you share it with your brother.", mood: 1 },
      // he leaves the book on his chair (it's there all week) and walks out of the door, not out of the room's air
      { set: "c1.told" },
      { narrate: "Barnaby shuts his book, leaves it on his chair, and goes out to the barn without a word." },
      { walk: "barnaby", path: ["down", "down", "down", "down", "down", "down", "left", "left", "left", "left", "left", "left"] },
      { leave: "barnaby" }
    ],
    "c1.marjoram.go": [{ say: "marjoram", text: "Still here? Barnaby\u2019s at the barn, with your bike, being patient at it. Go." }],
    "c1.marjoram.evening": [
      { say: "marjoram", text: "Wash your hands. Your father\u2019s out at the beans in his chair, telling them about the bridge.", mood: 0 },
      { say: "marjoram", text: "Then bed. Big week." },
      { set: "c1.m.eve" }
    ],
    "c1.marjoram.evening2": [{ say: "marjoram", text: "Hands. I can see them from here.", mood: 1 }, { unset: "c1.m.eve" }],
    "c1.marjoram.after": [{ say: "marjoram", text: "Wash your hands. Your father wants to hear about the bridge. Then he wants to tell you about it.", mood: 0 }],
    "c1.tusker": [
      { say: "tusker", text: "Son. Stand there. Did I ever tell you about the Halden Classic?" },
      { choice: ["Every day.", "No?"], then: [
        [{ say: "tusker", text: "Then you know it was robbed from me.", mood: 2 }],
        [{ say: "tusker", text: "Liar. Stand there anyway.", mood: 1 }]
      ] },
      { say: "tusker", text: "Last year I rode it. Twenty kilometres out, I\u2019m on the front, legs like pistons." },
      { say: "tusker", text: "And if the fucking road hadn\u2019t been wet on the descent I\u2019d have dropped the lot of them.", mood: 2 },
      { say: "loin", text: "It wasn\u2019t wet. Barnaby said it wasn\u2019t wet." },
      { say: "tusker", text: "It was wet in my heart, son.", mood: 1 },
      { set: "c1.tusker" }
    ],
    "c1.tusker.again": [{ say: "tusker", text: "Go on, go. Your brother doesn\u2019t wait, and I\u2019m not explaining the descent twice." }],
    "c1.tusker.after": [{ say: "tusker", text: "Brannock? On the bridge? Ha. In my day we\u2019d have had that chain off him and round his neck.", mood: 2 }, { say: "marjoram", text: "Tusker." }, { say: "tusker", text: "In a nice way.", mood: 1 }],
    "c1.barnaby.reading": [{ say: "barnaby", text: "..." }, { say: "barnaby", text: "Bike\u2019s by the barn. Mum\u2019s got something to say to you first." }, { set: "c1.barnaby.1" }],
    "c1.barnaby.reading2": [{ say: "barnaby", text: "Mum. Stove. Go." }, { narrate: "He turns a page he hasn\u2019t read." }],
    "c1.barnaby.ready": [
      { say: "barnaby", text: "Ready?" },
      { set: "c1.haul.asked" },
      { choice: ["Ride the market haul (45 min, Zone 2)", "Not yet"], then: [
        [{ say: "barnaby", text: "Don\u2019t race me up the hill." }, { ride: "c1.haul" }],
        [{ say: "barnaby", text: "..." }]
      ] }
    ],
    "c1.barnaby.ready.again": [
      { say: "barnaby", text: "Now?" },
      { choice: ["Ride the market haul (45 min, Zone 2)", "Not yet"], then: [
        [{ say: "barnaby", text: "Don\u2019t race me up the hill." }, { ride: "c1.haul" }],
        [{ say: "barnaby", text: "The beans aren\u2019t getting younger." }]
      ] }
    ],
    "c1.bike": [{ narrate: "Your bike. Barnaby\u2019s old frame, re-painted red, which came out brown. The crate is strapped on the back, empty." }],
    "c1.bike.full": [{ narrate: "Somebody\u2019s filled the crate with beans and strapped it down. Barnaby, probably, ten minutes ago." }],
    "c1.bike.after": [{ narrate: "Mud to the axles. You\u2019ll clean it tomorrow. You won\u2019t clean it tomorrow." }],
    "c1.barn.in": [
      { narrate: "The barn. Hay, dust, oil, and the smell of last autumn, which never quite goes." },
      { set: "c1.barn" }
    ],
    "c1.barn.hay": [{ narrate: "Hay to the rafters. Barnaby stacks it so the bales lock together. Nobody else is allowed to stack it." }],
    "c1.barn.ladder": [{ narrate: "The ladder to the loft. Hester\u2019s pigeons mutter up there. She knows every one of them by name, and which ones are liars." }],
    "c1.barn.hooks": [{ narrate: "The hooks hang from the beam, clean and oiled. They come down once a year." }],
    "c1.barn.block": [{ narrate: "The block. Scrubbed pale. It was Tusker\u2019s grandfather\u2019s, and his grandfather\u2019s before that." }],
    "c1.barn.post": [{ narrate: "The post that holds up the middle of the barn. Barnaby\u2019s heights are notched into it too, a year above Tusker\u2019s." }],
    "c1.barn.rack": [{ narrate: "The long knives, in a row on the rack by the door, their edges wrapped in oilcloth. For the autumn." }],
    "c1.barn.bench": [{ narrate: "Barnaby\u2019s bench. Spokes, a chain soaking in a jar, and a list in his handwriting headed THINGS LOIN HAS BROKEN. It goes onto a second page." }],
    "c1.barn.crates": [{ narrate: "Bean crates, stacked and waiting. One of them is for your bike. All of them are heavy." }],
    "c1.barn.crates.after": [{ narrate: "Empty crates. Bramblecross took every bean." }],
    "c1.barn.crates.full": [{ narrate: "Full again: the far rows, every bean of them, counted in out loud by Tusker. Bramblecross can have these next week." }],
    "c2.barn.crates": [{ narrate: "Crates, some full, some empty, some with a badger\u2019s opinion of them scratched on the side. The beans keep coming." }],
    "c4.barn.crates": [{ narrate: "The crates are where they were. Nobody has taken the beans to Bramblecross. Nobody is going to." }],
    "c1.barnaby.bench.twice": [{ say: "barnaby", text: "Bed." }, { narrate: "He still doesn\u2019t look up." }],
    "c1.bracken.bench.twice": [{ narrate: "Her eyes go from you to Barnaby and back. You are not Barnaby. Her tail stays where it is." }],
    "c1.bracken.bench": [{ narrate: "Bracken is lying at the foot of Barnaby\u2019s bench, where she can see him and the door at once. Her tail thumps the straw, once. She doesn\u2019t get up." }],
    "c1.barnaby.bench": [{ narrate: "Barnaby is at his bench, truing a wheel by lamplight. He doesn\u2019t look up." }, { say: "barnaby", text: "Bed, Loin." }],
    "c1.barn.sacks": [{ narrate: "Bracken\u2019s bed: three sacks and somebody\u2019s old jumper. Yours, it turns out." }],
    "c1.tub": [{ narrate: "The scalding tub, cold, with a board over it. It comes out once a year." }],
    "c1.beans": [{ narrate: "Beans. Hundreds of beans, and every one of them is going to Bramblecross on the back of your bike." }],
    "c1.bracken.twice": [{ narrate: "Bracken leans harder. That\u2019s all the conversation you\u2019re getting." }],
    "c1.bracken": [{ narrate: "Bracken, Barnaby\u2019s sheepdog, leans her whole weight on your legs and looks past you for Barnaby." }],
    "c1.bracken.near.twice": [{ narrate: "Bracken leans harder, still watching Barnaby. That\u2019s all the conversation you\u2019re getting." }],
    "c1.bracken.near": [{ narrate: "Bracken, Barnaby\u2019s sheepdog, leans her whole weight on your legs and keeps one eye on Barnaby, in case he goes anywhere without her." }],
    "c1.gate": [{ say: "loin", text: "Not without Barnaby. Or the beans. Or my bike, come to think of it." }, { warp: { map: "lowfield.yard", x: 15, y: 13, dir: "up" } }],
    "c1.lane.end": [{ narrate: "The lane goes down to the bridge, and the bridge goes to the rest of the valley. Not today." }, { warp: { map: "lowfield.yard", x: 15, y: 15, dir: "up" } }],
    "c1.brannock": [
      { narrate: "Brannock stands across the bridge and doesn\u2019t move." },
      { say: "brannock", text: "Toll." },
      { say: "loin", text: "We paid." },
      { say: "brannock", text: "Then keep walking, piglet.", mood: 2 },
      { set: "c1.brannock.talked" }
    ],
    "c1.brannock.again": [{ say: "brannock", text: "You\u2019re still here. Why are you still here.", mood: 1 }, { say: "loin", text: "Public bridge." }, { say: "brannock", text: "Not today it isn\u2019t.", mood: 2 }],
    "c1.gristle": [{ narrate: "The razorback on the chain looks at you. Not at Brannock. At you. For a long time." }, { set: "c1.gristle.looked" }],
    "c1.gristle.reach": [
      { narrate: "He\u2019s still looking. The chain\u2019s worn a ring of bare skin round his neck." },
      { choice: ["Reach out a hand", "Leave him"], then: [
        [{ narrate: "You hold out your hand. He doesn\u2019t bite it. He breathes on it, once, and looks away first." }, { face: "gristle", dir: "left" }, { say: "brannock", text: "Hands off the stock, piglet.", mood: 1 }, { set: "c1.gristle.touched" }],
        [{ narrate: "You leave him. He watches you go." }]
      ] }
    ],
    // he doesn't look up: turned to Brannock as he was, whatever side he's talked to from
    "c1.gristle.after": [{ face: "gristle", dir: "left" }, { narrate: "The razorback doesn\u2019t look up this time. His ear turns your way, though." }],
    "c1.ned": [
      { say: "ned", text: "Loin. Here. Go on. Quick, before he looks." },
      { narrate: "A pear. The good kind, from last week." },
      { choice: ["Save half for Barnaby", "Eat it behind the cart"], cancel: null, then: [
        [{ narrate: "You cut it with your thumbnail and put the bigger half in your pocket for Barnaby, by accident." }, { say: "ned", text: "Soft. You\u2019re soft, you are.", mood: 0 }, { set: "c1.pear.shared" }],
        [{ narrate: "You eat it behind the cart, core and all. It\u2019s the best pear in the valley." }, { say: "ned", text: "Didn\u2019t see a thing." }, { set: "c1.pear.eaten" }]
      ] }
    ],
    "c1.ned.after": [{ say: "ned", text: "That\u2019s your lot. I\u2019ve got a family to feed. Mostly on pears." }],
    "c1.ama": [{ say: "ama", text: "Arms out. No, out." }, { narrate: "She measures you with a ribbon before you can stop her." }, { say: "ama", text: "You\u2019ve grown. Not up.", mood: 0 }, { set: "c1.ama.1" }],
    "c1.ama.again": [{ say: "ama", text: "I\u2019ve got your numbers. I\u2019ll let them out a bit for next year.", mood: 0 }],
    "c1.east": [{ say: "loin", text: "The road on to Halden. Dad\u2019s race. Not today; Barnaby\u2019s got the money." }, { warp: { map: "bramblecross.bridge", x: 22, y: 5, dir: "left" } }],
    "c1.south": [
      { if: ["c1.south.seen"], then: [{ narrate: "The river path. Not today." }], else: [{ narrate: "A path down to the river under the bridge. It smells of the Family\u2019s boats. You go back up." }, { set: "c1.south.seen" }] },
      { back: true }
    ],
    "c1.field.edge": [{ narrate: "The bottom field runs down to the river, and the river runs off with the valley. Not today." }, { back: true }],
    "c1.west.edge": [{ narrate: "Fields, and then more fields. Home is the road west, with Barnaby." }, { back: true }],
    "c1.east.edge": [{ narrate: "The market goes on round the corner. Not today; Barnaby\u2019s got the money." }, { back: true }],
    "c1.market.window": [{ narrate: "Shutters, painted Family gold. Somebody inside is counting." }],
    "c1.barnaby.bridge": [
      { if: ["c1.pear.shared"], then: [{ say: "barnaby", text: "You\u2019ve been to Ned\u2019s. I can smell it." }], else: [
        { if: ["c1.pear.eaten"], then: [{ say: "barnaby", text: "You\u2019ve been to Ned\u2019s. You\u2019ve got it down your front." }], else: [{ say: "barnaby", text: "Ned\u2019s cart is past the stalls. Don\u2019t start." }] }
      ] },
      { set: "c1.bridge.asked" },
      { run: "c1.barnaby.bridge.choice" }
    ],
    "c1.barnaby.bridge.again": [{ say: "barnaby", text: "Home?" }, { run: "c1.barnaby.bridge.choice" }],
    "c1.barnaby.bridge.choice": [
      { choice: ["Sell the beans and go home", "Look round first"], cancel: 1, then: [
        [{ say: "barnaby", text: "Come on, then." }, { run: "c1.home" }],
        [{ if: ["c1.pig.told"], then: [{ say: "barnaby", text: "Quick, then." }], else: [
          { if: ["c1.gristle.touched"], then: [{ say: "barnaby", text: "You touched the pig. Don\u2019t touch the pig again." }], else: [{ say: "barnaby", text: "Don\u2019t touch the pig." }] },
          { set: "c1.pig.told" }
        ] }]
      ] }
    ],
    "c1.sign": [{ narrate: "BRAMBLECROSS. Under it, newer paint: BRIDGE TOLL BY ORDER OF THE FAMILY. Under that, smaller, someone has written a word Marjoram would clip you for." }],
    "c1.stall": [{ narrate: "Market stalls. Turnips, rope, and a hog selling one very old cabbage at a price he says is fair." }],
    "c1.loop.ask": [
      { say: "barnaby", text: "Going round the loop before dark. Coming?" },
      { set: "c1.loop.asked" },
      { run: "c1.loop.choice" }
    ],
    "c1.loop.ask.again": [{ say: "barnaby", text: "Loop?" }, { run: "c1.loop.choice" }],
    "c1.loop.choice": [
      { choice: ["Ride the evening loop (20 min, easy)", "Not tonight"], then: [
        [{ say: "barnaby", text: "Easy, I said." }, { ride: "c1.loop" }],
        [{ say: "barnaby", text: "..." }]
      ] }
    ],
    "c1.loop.done": [
      { if: ["c1.loop.easy"], then: [{ say: "barnaby", text: "That was easy. Good.", mood: 1 }], else: [
        { if: ["c1.loop.under"], then: [{ say: "barnaby", text: "That was a walk, not a loop. Easy, I said. Not asleep." }], else: [{ say: "barnaby", text: "That wasn\u2019t easy. That was you racing a hedge." }] }
      ] },
      { say: "barnaby", text: "Bench, then bed. Don\u2019t touch my bench." },
      // across the yard and in at the barn door to his bench, never fading where he stood (the camera on the two of
      // them, then on Bracken once he's in)
      { camera: "barnaby.home+bracken" },
      { walk: "barnaby.home", to: [[6, 5], [5, 5]], off: true },
      // and Bracken gets up and pads in after him: she doesn't let him go anywhere without her
      { walk: "bracken", to: [[6, 5], [5, 5]], off: true },
      { set: "c1.bracken.barn" },
      { camera: null }
    ],
    "c1.beans.ask": [
      { say: "tusker", text: "Son. The far rows want picking before the rain. I\u2019ll supervise.", mood: 1 },
      { set: "c1.beans.asked" },
      { run: "c1.beans.choice" }
    ],
    "c1.beans.ask.again": [{ say: "tusker", text: "The far rows, son. The rain won\u2019t wait and neither will I.", mood: 1 }, { run: "c1.beans.choice" }],
    "c1.beans.choice": [
      { choice: ["Carry beans to the barn (six runs, 7 min, 60 to 120 %)", "Not tonight"], then: [
        [{ say: "tusker", text: "Crate on the bike. Up the rows and back. Six runs. Like I used to." }, { ride: "c1.beans" }],
        [{ say: "tusker", text: "Your brother would.", mood: 2 }]
      ] }
    ],
    "c1.beans.done": [
      { if: ["c1.beans.fast"], then: [{ say: "tusker", text: "Six runs. Not bad. Not Halden, but not bad.", mood: 1 }], else: [{ if: ["c1.beans.over"], then: [{ say: "tusker", text: "Six runs. You nearly had the crate off on four of them. Hard isn\u2019t the same as good, son.", mood: 2 }], else: [{ say: "tusker", text: "Six runs. Two of them were walks. I counted.", mood: 2 }] }] },
      { narrate: "Marjoram, from the kitchen window: \u201CBed. The pair of you.\u201D" },
      { if: ["c1.beans.fast"], then: [{ narrate: "Loin\u2019s Bean Carry gets sharper: six runs with the crate full, and your legs remember. It rides clean from 100 to 120 % now." }], else: [{ if: ["c1.beans.over"], then: [{ narrate: "Six runs with the crate full. Bean Carry stays as it was. Steadier, and it would have sharpened." }], else: [{ narrate: "Six runs with the crate full. Bean Carry stays as it was. Harder, and it would have sharpened." }] }] }
    ],
    "c1.beans.picked": [{ narrate: "The near rows, picked bare for Bramblecross. The far rows are still on, and Tusker has views about them." }],
    "c1.beans.all": [{ narrate: "Picked, the far rows too. Tusker counted every bean into the crates, out loud." }],
    "c2.beans": [{ narrate: "Beans again, coming on. They never stop. Tusker says that\u2019s the point of beans." }],
    "c1.chalk": [{ narrate: "Chalk marks on the barn wall: three children\u2019s heights, year by year. Yours stopped being the tallest four years ago. Hester\u2019s are on tiptoe." }],
    "c2.chalk": [
      { if: ["c2.hester.beaten"], then: [{ narrate: "New chalk under the heights: HESTER 5, LOIN 1. Next to the 1, in Hester\u2019s hand: CHAIN." }], else: [
        { if: ["c2.hester.let"], then: [{ narrate: "New chalk under the heights: HESTER 6, LOIN 0. Under it, very small: HE LET ME." }], else: [{ narrate: "New chalk under the heights: HESTER 6, LOIN 0. The 6 has been gone over three times." }] }
      ] }
    ],
    "c3.chalk": [{ narrate: "Under the heights and Hester\u2019s score, in Tusker\u2019s capitals: FAIR. BARNABY. TWENTY." }],
    "c1.tusker.yard": [
      { say: "tusker", text: "Brannock? On the bridge? Ha. In my day we\u2019d have had that chain off him and round his neck.", mood: 2 },
      { narrate: "From the kitchen window: \u201CTusker.\u201D" },
      { say: "tusker", text: "In a nice way.", mood: 1 },
      { set: "c1.tusker.yard" }
    ],
    "c1.tusker.yard2": [{ say: "tusker", text: "Go to bed, son. I\u2019ll tell the beans about the bridge myself. They listen.", mood: 1 }],
    "c1.woodpile": [{ narrate: "The woodpile. Barnaby split it, so it\u2019s straight. Tusker stacked the top row, so it isn\u2019t." }],
    "c1.flowers": [{ narrate: "Marjoram\u2019s marigolds. They keep the flies off the beans, she says. They don\u2019t." }],
    "c1.hens.twice": [{ narrate: "The hens have moved a yard to the left. On purpose." }],
    "c1.hens": [{ narrate: "The hens. Everyone\u2019s and nobody\u2019s. You\u2019ve never caught one, and neither has Bracken." }],
    "c1.window": [{ narrate: "Out of the window: the yard, the barn, and the beans going uphill in rows." }],
    "c1.window.evening": [{ narrate: "Out of the window: the yard going gold, and Tusker in his chair at the bean rows, talking to them." }],
    "c1.boots": [{ narrate: "Four pairs of boots. Hester\u2019s went before anyone was up. Tusker\u2019s are the muddiest and he hasn\u2019t been out." }],
    "c1.boots.out": [{ narrate: "Three pairs of boots. Barnaby\u2019s have gone out to the barn, and Hester\u2019s went at dawn. Tusker\u2019s are still the muddiest." }],
    "c1.boots.evening": [{ narrate: "Your boots and Marjoram\u2019s, all muddy now. Everyone else\u2019s are still out on their feet: Tusker\u2019s at the beans, which he will tell you about." }],
    "c1.chair.reading": [{ narrate: "Barnaby\u2019s chair. He reads standing up when you\u2019re late, so he can say he\u2019s been standing there an hour." }],
    "c1.chair": [{ narrate: "Barnaby\u2019s chair, with his book on it, face down to keep the page. Nobody touches it." }],
    "c1.barnabybed": [{ narrate: "Barnaby\u2019s bed. Made before you were up. There\u2019s a training diary under the pillow, and you\u2019re in it, not kindly." }],
    "c1.barnabybed.evening": [{ narrate: "Barnaby\u2019s bed, still made. The training diary has a new page. You\u2019re on it." }],
    "c1.table": [{ narrate: "The kitchen table, scrubbed white. Tusker\u2019s race numbers have scratched their way into the end he sits at." }],
    "c1.barnaby.home": [{ say: "barnaby", text: "Bike\u2019s filthy." }, { say: "loin", text: "I\u2019ll clean it tomorrow." }, { say: "barnaby", text: "...", mood: 1 }],
    "c1.hester.after": [
      { say: "hester", text: "Did you see Brannock? Did you fight him? You didn\u2019t, did you. Slow AND scared.", mood: 1 },
      { say: "loin", text: "I nearly did." },
      { say: "hester", text: "Nearly.", mood: 2 },
      { set: "c1.hester.1" }
    ],
    "c1.hester.after2": [{ say: "hester", text: "When I\u2019m big I\u2019m going to fight Brannock AND his pig. On the same day. Before breakfast.", mood: 0 }, { unset: "c1.hester.1" }],
    /** Runs when the haul is ridden. */
    "c1.haul.done": [
      { fade: "out" },
      { warp: { map: "bramblecross.bridge", x: 8, y: 5, dir: "right" } },
      { fade: "in" },
      { narrate: "Bramblecross. The bridge. A heavy hog in Family black and gold stands across it, a razorback on a chain at his feet." },
      { say: "brannock", text: "Toll." },
      { narrate: "Barnaby pays without a word." },
      { say: "loin", text: "Why did you pay him?" },
      { say: "barnaby", text: "The Family keeps the bridge up. That\u2019s that." },
      { say: "loin", text: "That\u2019s cowardice. That\u2019s what that is." },
      { set: "c1.toll" },
      { narrate: "Loin learns Market Haul and Bean Carry: what his legs found on the hills with a crate on the back." }
    ],
    /** The road home from the bridge: by Barnaby, or by walking west. */
    "c1.home": [
      { fade: "out" },
      { narrate: "The beans go to market. You go on about the toll all the way home. Barnaby lets you." },
      { if: ["c1.pear.shared"], then: [{ narrate: "Halfway up the valley you give him the bigger half of Ned\u2019s pear. He eats it without a word. That\u2019s thanks, from Barnaby." }] },
      { if: ["c1.gristle.touched", "!c1.pig.told"], then: [{ say: "barnaby", text: "You touched the pig." }, { say: "loin", text: "He let me." }, { say: "barnaby", text: "...", mood: 1 }] },
      { if: ["c1.gristle.touched", "c1.pig.told"], then: [{ say: "loin", text: "He let me, though. The pig." }, { say: "barnaby", text: "...", mood: 1 }] },
      { if: ["c1.haul.steady"], then: [{ say: "barnaby", text: "Good. You rode the hills steady.", mood: 1 }, { narrate: "You\u2019ll remember that." }], else: [{ narrate: "Barnaby says nothing up the last hill home. Not until the yard." }] },
      { set: "c1.home" },
      { warp: { map: "lowfield.yard", x: 15, y: 12, dir: "up" } },
      { fade: "in" },
      { say: "barnaby", text: "You\u2019d have fought him, would you? Him and the pig on the chain?" },
      { say: "barnaby", text: "With your mouth?", mood: 1 },
      { say: "loin", text: "With my fucking mouth, yes." },
      { shake: 0.3 },
      { say: "marjoram", text: "Language." },
      { narrate: "She clips you round the ear. Then Barnaby." },
      { say: "barnaby", text: "...What did I do?" },
      { say: "marjoram", text: "You laughed." },
      { if: ["c1.pear.eaten"], then: [{ say: "marjoram", text: "And you\u2019ve got pear down your front. Did you share it?" }, { say: "loin", text: "Yes." }, { say: "marjoram", text: "Hm." }] },
      // up the path and in at the house door while the line's up, as at the gate in Chapter 2
      { camera: "marjoram.yard" },
      { walk: "marjoram.yard", to: [[22, 5]], together: true, off: true },
      { narrate: "She goes back in. Supper, then bed." },
      { wait: 0, walks: true },
      { camera: null },
      { set: "c1.slice" }
    ]
  };

  // ../CrankHog/src/core/campaign/world/chapter2.ts
  var T3 = (art, walk) => ({ art, walk });
  var lane = new Painter(20, 30, "g").rect(0, 0, 20, 1, "t").rect(0, 0, 1, 30, "t").rect(19, 0, 1, 30, "t").rect(0, 29, 20, 1, "t").rect(1, 7, 18, 1, "f").set(9, 7, "x").rect(9, 0, 1, 19, "p").rect(9, 19, 5, 1, "p").rect(13, 19, 1, 3, "p").rect(5, 9, 2, 2, "t").rect(12, 10, 2, 2, "t").rect(4, 14, 2, 2, "t").rect(14, 14, 2, 2, "t").set(7, 12, "t").set(11, 15, "t").rect(8, 16, 1, 5, "h").rect(8, 20, 5, 1, "h").rect(1, 22, 18, 2, "w").rect(12, 22, 3, 2, "=").rect(13, 24, 1, 5, "p").rect(0, 26, 13, 1, "p").set(13, 29, "p").set(0, 26, "p").set(11, 25, "S").rect(15, 24, 4, 2, "K").rect(15, 26, 4, 1, "B");
  var LANE = {
    id: "lowfield.lane",
    name: "The lane",
    rows: lane.rows(),
    legend: {
      g: T3("grass", true),
      t: T3("tree", false),
      p: T3("path", true),
      f: T3("fence", false),
      x: T3("gate", true),
      h: T3("hedge", false),
      w: T3("water", false),
      "=": T3("bridge", true),
      S: T3("waystone", false),
      K: T3("barnroof", false),
      B: T3("barnwall", false)
    },
    warps: [
      { x: 9, y: 0, to: { map: "lowfield.yard", x: 15, y: 16, dir: "up" } },
      { x: 0, y: 26, to: { map: "lowfield.green", x: 22, y: 8, dir: "left" } }
    ],
    npcs: [
      { id: "tusker.bend", who: "tusker", x: 11, y: 18, dir: "left", when: ["c2", "!c2.lane"], talk: [{ when: ["c2.tusker.asked"], script: "c2.tusker.lane.again" }, { script: "c2.tusker.lane" }] },
      { id: "hester.top", who: "hester", x: 8, y: 5, dir: "down", when: ["c2", "!c2.lane"], talk: [{ when: ["c2.h.top"], script: "c2.hester.top2" }, { script: "c2.hester.top" }] },
      { id: "barnaby.top", who: "barnaby", x: 11, y: 5, dir: "down", when: ["c2", "!c2.lane"], talk: [{ when: ["c2.b.top"], script: "c2.barnaby.top2" }, { script: "c2.barnaby.top" }] },
      { id: "badger", who: "badger", x: 9, y: 13, dir: "left", when: ["pip", "!c2-badger.won"], talk: [{ when: ["c2.badger.asked"], script: "c2.badger.again" }, { script: "c2.badger" }] },
      // at his loft in Chapter 2; on Fair day he's on the green (coyle.fair), and back after it (coyle.loft4, a tile along, so the corner by the trike's bits stays open)
      // a tile along from the corner by his loft, never on its ways in (15,27 and 16,27), so the corner always opens
      { id: "coyle.loft", who: "coyle", x: 15, y: 28, dir: "up", when: ["c2", "!c3"], wander: 1, keepOff: [[15, 27], [16, 27]], talk: [{ when: ["!c2.coyle.toll"], script: "c2.coyle" }, { script: "c2.coyle.again" }] },
      // he never stands on 15,27, the only way into the corner where the pram wheel leans and the trike's top side
      { id: "coyle.loft4", who: "coyle", x: 14, y: 28, dir: "up", when: ["c3-fair.done", "!c4.lights"], wander: 1, keepOff: [[15, 27]], talk: [{ script: "c3.coyle.home" }] },
      // fishing off the bridge, as he does every morning
      { id: "jory", who: "jory", x: 14, y: 23, dir: "left", when: ["!c4.lights"], talk: [{ when: ["c3-fair.done"], script: "c3.jory" }, { when: ["c3.letter"], script: "c3.jory.morning" }, { when: ["c2.jory.1"], script: "c2.jory.2" }, { script: "c2.jory" }] },
      { id: "jory.after", who: "jory", x: 14, y: 23, dir: "left", when: ["c4.dawn"], talk: [{ script: "c4.jory" }] }
    ],
    decor: [
      { who: "soot.roof", x: 17, y: 24, when: ["!c4.lights"] },
      // Coyle's tricycle by the loft; after the Fair it's in bits ("It'll be in bits till next year")
      { who: "trike", x: 18, y: 28, dir: "left", when: ["c2", "!c3"], block: true },
      // in bits a tile in from the corner, out of the trees' shade, under Coyle's eye; a pram wheel leans on the loft wall
      { who: "trike.bits", x: 17, y: 28, dir: "left", when: ["c3-fair.done", "!c4.lights"], block: true },
      { who: "pramwheel", x: 18, y: 27, when: ["c3-fair.done", "!c4.lights"], block: true }
    ],
    things: [
      { x: 11, y: 25, talk: [{ when: ["c2.waystone"], script: "c2.waystone.known" }, { script: "c2.waystone" }] },
      ...[8, 9, 10, 11, 12].map((x) => ({ x, y: 20, talk: [{ when: ["c4.dawn"], script: "c4.hedge" }, { script: "c2.hedge" }] })),
      ...[16, 17, 18, 19].map((y) => ({ x: 8, y, talk: [{ when: ["c4.dawn"], script: "c4.hedge" }, { script: "c2.hedge" }] })),
      ...[15, 16, 17, 18].map((x) => ({ x, y: 26, talk: [{ when: ["away"], script: "c3.coyle.loft" }, { when: ["c4.dawn"], script: "c4.loft" }, { script: "c2.loft" }] })),
      ...[2, 4, 6, 8, 10, 16, 18].map((x) => ({ x, y: 22, talk: [{ when: ["c4.dawn"], script: "c4.river" }, { script: "c2.river" }] })),
      { x: 18, y: 28, talk: [{ when: ["c3-fair.done", "!c4.lights"], script: "c3.trike.bits" }, { when: ["c2", "!c3"], script: "c2.trike" }] },
      { x: 17, y: 28, talk: [{ when: ["c3-fair.done", "!c4.lights"], script: "c3.trike.bits" }] },
      { x: 18, y: 27, talk: [{ when: ["c3-fair.done", "!c4.lights"], script: "c3.pramwheel" }] }
    ],
    triggers: [
      { x: 13, y: 29, script: "c2.valley", when: ["!c4.dawn"] },
      { x: 13, y: 29, script: "c4.valley", when: ["c4.dawn"] },
      { x: 9, y: 8, script: "c2.lane.top", when: ["c2", "!c2.lane"], once: true }
    ]
  };
  var CHAPTER2_ADDS = {
    "lowfield.house": {
      things: [
        // the boots by the door: who's out, and who's been in the hedge
        ...[8, 9].map((x) => ({ x, y: 9, talk: [{ when: ["c2", "!c3", "!c2.lane"], script: "c2.boots" }, { when: ["c2", "!c3"], script: "c2.boots.after" }] })),
        // the stove through the day: porridge in the morning, supper on after the lane, banked down for the night
        ...[10, 11].map((x) => ({ x, y: 1, talk: [
          { when: ["c2-badger.won", "c2-hester.done", "!c3"], script: "c2.stove.bed" },
          { when: ["pip", "!c3"], script: "c2.stove.day3" },
          { when: ["c2.lane", "!c3"], script: "c2.stove.day" }
        ] })),
        // the evening before the Fair, after the badger: the window as the day goes
        ...[4, 10, 15].map((x) => ({ x, y: 0, talk: [{ when: ["c2-badger.won", "c2-hester.done", "!c3"], script: "c2.window.evening" }] })),
        ...[1, 2].map((y) => ({ x: 1, y, talk: [
          { when: ["c1.slice", "!c2"], script: "c1.bed.sleep" },
          { when: ["c2", "!c3", "c2-badger.won", "c2-hester.done"], script: "c2.bed.sleep" },
          { when: ["c2", "!c3"], script: "c2.bed.notyet" }
        ] }))
      ],
      // Chapter 1's kitchen is Chapter 1's: from here each chapter puts them where they are
      hide: { tusker: ["!c2"], marjoram: ["!c2"] },
      npcs: [
        { id: "marjoram.c2", who: "marjoram", x: 11, y: 2, dir: "up", when: ["c2", "!c3"], talk: [
          { when: ["!c2.lane", "c2.m.1"], script: "c2.marjoram.window2" },
          { when: ["!c2.lane"], script: "c2.marjoram.window" },
          { when: ["c2-badger.won", "c2-hester.done"], script: "c2.marjoram.bed" },
          // the next morning: yesterday's man at the gate is yesterday's
          { when: ["pip", "c2.m.3"], script: "c2.marjoram.day3b" },
          { when: ["pip"], script: "c2.marjoram.day3" },
          { when: ["c2.m.2"], script: "c2.marjoram.collector2" },
          { script: "c2.marjoram.collector" }
        ] },
        { id: "tusker.c2", who: "tusker", x: 10, y: 4, dir: "left", when: ["c2.lane", "!c3"], talk: [{ when: ["pip"], script: "c2.tusker.day3" }, { when: ["c2.t.1"], script: "c2.tusker.hedge2" }, { script: "c2.tusker.hedge" }] }
      ]
    },
    "lowfield.barn": {
      npcs: [{ id: "barnaby.bench", who: "barnaby", x: 15, y: 2, dir: "up", when: ["c2.lane", "!c3"], talk: [{ script: "c2.barnaby.bench" }] }]
    },
    "lowfield.yard": {
      triggers: [{ x: 15, y: 17, script: "c2.to.lane", when: ["c2"] }],
      things: [9, 10].map((x) => ({ x, y: 6, talk: [{ when: ["c2-badger.won", "!c3.packet"], script: "c2.bike.mouse" }] })),
      hide: { "hester.yard": ["!c2"], bracken: ["!c3.letter"] },
      npcs: [
        { id: "collector", who: "collector", x: 15, y: 15, dir: "up", when: ["c2.lane", "!c2.collector"], talk: [{ script: "c2.collector.again" }] },
        // his black bike, leant by the gate a tile off while he talks; he wheels it back down the lane
        { id: "collector.bike", who: "bike.rider", x: 17, y: 15, dir: "left", when: ["c2.lane", "!c2.collector"], talk: [{ script: "c2.collector.bike" }] },
        { id: "marjoram.gate", who: "marjoram", x: 15, y: 13, dir: "down", when: ["c2.lane", "!c2.collector"], talk: [{ script: "c2.collector.again" }] },
        { id: "hester.race", who: "hester", x: 17, y: 12, dir: "left", when: ["c2.collector", "!c2-hester.done"], talk: [{ when: ["c2.hester.asked"], script: "c2.hester.race.again" }, { script: "c2.hester.race" }] },
        { id: "hester.c2", who: "hester", x: 18, y: 9, dir: "left", when: ["c2-hester.done", "!c3"], wander: 2, talk: [{ when: ["c2.hester.let", "c2.h.let"], script: "c2.hester.let.after2" }, { when: ["c2.hester.let"], script: "c2.hester.let.after" }, { when: ["c2.hester.beaten", "c2.h.chain"], script: "c2.hester.beaten.after2" }, { when: ["c2.hester.beaten"], script: "c2.hester.beaten.after" }, { script: "c2.hester.after" }] },
        // kept for old saves' sake but never shown: Pip follows Loin from the night she joins (guide.ts)
        { id: "pip.yard", who: "pip", x: 19, y: 8, dir: "left", when: ["pip", "!pip"], talk: [{ script: "c2.pip" }] }
      ],
      // Hester's night: Pip on her hand, gone with the note, and back with Coyle's answer. Her arm is held out from her
      // shoulder while Pip is on it (the cast sprite has none to raise), and Pip stands on its forearm
      decor: [
        { who: "arm.hester", x: 18, y: 9, dir: "left", dx: 8, when: ["night", "!pip", "!c2.note.out"], held: true },
        { who: "arm.hester", x: 18, y: 9, dir: "left", dx: 8, when: ["night", "!pip", "c2.note.back"], held: true },
        { who: "pip", x: 18, y: 9, dir: "left", dx: 14, dy: -9, when: ["night", "!pip", "!c2.note.out"], held: true },
        { who: "pip", x: 18, y: 9, dir: "left", dx: 14, dy: -9, when: ["night", "!pip", "c2.note.back"], held: true }
      ]
    }
  };
  var CHAPTER2_SCRIPTS = {
    "c2.open": [
      { fade: "out" },
      { narrate: "You sleep like the dead. Barnaby says you snore like a hedge trimmer. Hester says like a hedge trimmer in a hedge." },
      { chapter: 2, title: "The lane" },
      { set: "c2" },
      { unset: "c1.bracken.barn" },
      { warp: { map: "lowfield.lane", x: 9, y: 6, dir: "down" } },
      { fade: "in" },
      { narrate: "The farm lane drops from the top field to the bridge. Three hundred metres, steep, with a bend at the bottom that Marjoram has forbidden twice." },
      { narrate: "Tusker is standing at the bend on his bad hip. He teaches all his children to descend here anyway, one at a time." }
    ],
    "c2.bed.notyet": [
      { narrate: "Not tired. Not yet." },
      { if: ["!c2.lane"], then: [{ narrate: "Tusker\u2019s waiting at the bend in the lane." }] },
      { if: ["c2.lane", "!c2-hester.done"], then: [{ narrate: "Hester wants a race. She will not stop wanting a race." }] },
      { if: ["pip", "!c2-badger.won"], then: [{ narrate: "And there\u2019s a badger sitting in the lane, in everybody\u2019s way." }] }
    ],
    "c2.bed.sleep": [
      { narrate: "Your bed. You could sleep for a week. Tomorrow\u2019s the Fair." },
      { choice: ["Sleep", "Not yet"], start: 1, cancel: 1, then: [[{ run: "c3.open" }], [{ narrate: "Not yet." }]] }
    ],
    "c2.boots": [{ narrate: "Marjoram\u2019s boots by the door, and nobody else\u2019s. Everyone else is out on the lane in theirs, being shouted at." }],
    "c2.boots.after": [{ narrate: "Boots by the door. Yours have hedge in the laces." }],
    "c2.to.lane": [{ warp: { map: "lowfield.lane", x: 9, y: 1, dir: "down" } }],
    "c2.lane.top": [{ say: "hester", text: "Me first. I\u2019m going first. Nobody\u2019s going before me.", mood: 0 }],
    "c2.hester.top": [{ say: "hester", text: "I don\u2019t brake. Braking is for people who want to live. Barnaby brakes.", mood: 1 }, { set: "c2.h.top" }],
    "c2.hester.top2": [{ say: "hester", text: "Why are you still up here? Dad\u2019s at the bend. GO. No, wait, ME first.", mood: 2 }],
    "c2.barnaby.top": [{ say: "barnaby", text: "Brake before the bend. Never in it." }, { say: "barnaby", text: "He\u2019ll tell you. He tells everyone." }, { set: "c2.b.top" }],
    "c2.barnaby.top2": [{ say: "barnaby", text: "Dad\u2019s at the bend. Go and be told." }],
    "c2.tusker.lane": [
      { say: "tusker", text: "Right. Three rules. Look where you want to go, not where you\u2019re afraid to go." },
      { say: "tusker", text: "Brake before the bend, never in it. And when in doubt, be heavier." },
      { say: "loin", text: "How do I be heavier?" },
      { say: "tusker", text: "You\u2019re halfway there, son.", mood: 1 },
      { say: "tusker", text: "And don\u2019t tell your fucking mother.", mood: 2 },
      { narrate: "Marjoram is standing at the kitchen window. She can see the whole lane from there. Everyone knows she can see the whole lane from there." },
      { set: "c2.tusker.asked" },
      { run: "c2.tusker.choice" }
    ],
    "c2.tusker.lane.again": [{ say: "tusker", text: "Look where you want to go. Brake before the bend. Be heavier. Ready, son?", mood: 1 }, { run: "c2.tusker.choice" }],
    "c2.tusker.choice": [
      { choice: ["Ride the lane (30 min of short descents, stay smooth)", "Not yet"], then: [
        [{ say: "tusker", text: "Hester first. Then Barnaby. Then you. Then the hedge, probably." }, { ride: "c2.lane" }],
        [{ say: "tusker", text: "The bend\u2019s not going anywhere. Neither\u2019s my hip." }]
      ] }
    ],
    "c2.lane.done": [
      { narrate: "Hester goes first and doesn\u2019t brake at all. Barnaby goes perfectly. You go into the hedge." },
      { if: ["c2.lane.steady"], then: [
        { say: "tusker", text: "Into the hedge. Every time. But smooth going in, and smooth coming out.", mood: 1 }
      ], else: [{ if: ["c2.lane.under"], then: [
        // too easy: rode it like a hill, braking all the way down
        { say: "tusker", text: "Into the hedge, and slowly. You rode it like it was a hill, son. Pedal. Be heavier. Let it carry you.", mood: 0 }
      ], else: [
        { say: "tusker", text: "Into the hedge. Again. You looked at the hedge, son. Look where you want to go.", mood: 0 }
      ] }] },
      { narrate: "Loin learns Lane Drop, Be Heavier and Hedge Line." },
      { fade: "out" },
      { narrate: "That afternoon a rider in Family colours comes up the lane. A collector, with a ledger." },
      { warp: { map: "lowfield.yard", x: 13, y: 12, dir: "right" } },
      { camera: "collector" },
      { fade: "in" },
      { narrate: "You see your mother meet him at the gate. You see her give him something." },
      { say: "collector", text: "...", mood: 1 },
      // his hat comes off as the line says so, and he carries it from here
      { look: "collector", as: "collector.bare" },
      { narrate: "The collector looks at it for a long time. Then he crosses a line out of his book, and takes his hat off, and doesn\u2019t put it back on." },
      { say: "collector", text: "Mrs Lowfield.", mood: 2 },
      { face: "collector", dir: "down" },
      { narrate: "He goes back down the lane with his hat in his hand." },
      // down the lane and out of sight past the bottom of the field, never fading in plain view
      // he takes his bike from by the gate, and wheels it down the lane beside him
      { walk: "collector.bike", path: ["left"] },
      { walk: "collector.bike", path: ["down", "down", "down", "down"], together: true, off: true },
      { walk: "collector", path: ["down", "down", "down", "down"], off: true },
      { say: "loin", text: "What did you give him?" },
      { say: "marjoram", text: "Mind your own beans.", mood: 0 },
      { narrate: "She goes back in." },
      // up the path to the house, and in at the door
      { camera: "marjoram.gate" },
      { walk: "marjoram.gate", to: [[22, 5]], off: true },
      { camera: null },
      { set: "c2.collector" },
      // the choice is a checkpoint of its own: a reload there opens just the choice, not the whole verdict again
      { run: "c2.collector.follow" }
    ],
    "c2.collector.follow": [
      { checkpoint: true },
      { choice: ["Follow him at a distance (20 min under 70 %, optional)", "Leave it"], then: [
        [{ narrate: "You give him a minute\u2019s start, and then you go." }, { ride: "c2.road" }],
        [{ narrate: "Your own beans. Right." }]
      ] }
    ],
    // a reload at the choice: a line to say who "him" is, then the choice
    "c2.collector.follow.resumed": [
      { narrate: "The collector\u2019s going down the lane, slowly." },
      { run: "c2.collector.follow" }
    ],
    "c2.collector.again": [{ narrate: "Whatever this is, it isn\u2019t yours." }],
    "c2.road.done": [
      { narrate: "He rides slowly, the way people ride when they\u2019re thinking." },
      { if: ["c2.road.unseen"], then: [
        { narrate: "At the Lowfield waystone, the old carved stone by the bridge, he puts out a hand and touches it as he passes." },
        { narrate: "That\u2019s all. You don\u2019t learn anything else. You ride home." },
        { set: "c2.waystone" }
      ], else: [{ if: ["c2.road.under"], then: [
        { narrate: "He pulls away round the bend by the river and is gone. When you get to the waystone there\u2019s nobody there." },
        { narrate: "You were never close enough for him to look round. You ride home not knowing anything at all." }
      ], else: [
        { narrate: "At the waystone he stops, and turns in the saddle, and looks straight at you. Then he touches his bare head where the hat was, to you, and rides on." },
        { say: "loin", text: "Blackberries. I was picking blackberries." },
        { narrate: "There are no blackberries. It\u2019s the wrong month. You ride home with your ears hot." }
      ] }] },
      { warp: { map: "lowfield.yard", x: 15, y: 12, dir: "up" } }
    ],
    "c2.waystone": [{ narrate: "The Lowfield waystone. Old, carved, mossy on the north side. Nobody can read what it says. Brother Ebb says it says \u201Cbe kind\u201D, but Brother Ebb says that about everything." }],
    "c2.waystone.known": [{ narrate: "The waystone. The collector touched it as he passed, the way you\u2019d touch a doorframe in a house you grew up in." }],
    "c2.hedge": [{ narrate: "The hedge at the bend. There is a Loin-shaped hole in it. There has been for years." }],
    "c4.hedge": [{ narrate: "The hedge at the bend. Beside the Loin-shaped hole there\u2019s a new gap, bike-wide, low down, with the twigs snapped the wrong way." }],
    "c2.loft": [{ narrate: "Old Coyle\u2019s pigeon loft. A hundred birds muttering. Somewhere in there is a pigeon who thinks you\u2019re the slow one." }],
    "c2.coyle": [
      { if: ["pip"], then: [{ say: "coyle", text: "Hester\u2019s pigeon. Pip. Best bird I ever bred, and she knows it.", mood: 1 }, { say: "coyle", text: "Don\u2019t let her ride in the crate. She\u2019ll want to steer." }], else: [{ say: "coyle", text: "Morning, Loin. Hester was on my roof at six, training a bird. The bird was training her back.", mood: 1 }] },
      { if: ["pip"], then: [{ set: "c2.coyle.pip" }] },
      { say: "loin", text: "Brannock makes people pay to cross the bridge at Bramblecross." },
      { say: "coyle", text: "Toll? Forty years I\u2019ve kept this bridge and never taken a penny. A bridge doesn\u2019t need paying. It needs walking over.", mood: 0 },
      { set: "c2.coyle.toll" }
    ],
    "c2.coyle.again": [{ if: ["pip"], then: [
      { if: ["c2.coyle.pip"], then: [{ say: "coyle", text: "Still here? She\u2019s brought you to me, has she. She does that. Go on home.", mood: 1 }], else: [
        { say: "coyle", text: "Hester\u2019s pigeon. Pip. Best bird I ever bred, and she knows it.", mood: 1 },
        { say: "coyle", text: "Your sister sent me a note with her last night. I wrote back. I KNOW, I put. I\u2019ve seen you on that hill.", mood: 1 },
        { say: "coyle", text: "Don\u2019t let her ride in the crate. She\u2019ll want to steer." },
        { set: "c2.coyle.pip" }
      ] }
    ], else: [{ say: "coyle", text: "Walk over it, Loin. That\u2019s what it\u2019s for.", mood: 1 }] }],
    "c3.coyle.home.twice": [{ narrate: "Coyle is sorting the trike\u2019s bits into the order they came off. He hums. He doesn\u2019t look up." }],
    "c3.coyle.home": [{ say: "coyle", text: "Back on my bridge. The trike\u2019s in bits. It\u2019ll be in bits till next year, and then it\u2019ll go round once more.", mood: 1 }],
    "c3.jory.twice": [{ say: "jory", text: "Quiet as anything. Even the fish went to the Fair." }],
    "c3.jory.morning": [{ say: "jory", text: "Fair day. The whole valley\u2019s on the green but me and the fish." }],
    "c3.jory.morning.twice": [{ say: "jory", text: "Go on. They won\u2019t ring the bell for you twice." }],
    "c3.jory": [{ say: "jory", text: "Nothing today either. They were all at the Fair." }],
    "c4.jory.twice": [{ narrate: "Jory reels in. There\u2019s nothing on the line. He casts again." }],
    "c4.jory": [{ narrate: "Old Jory is on the bridge with his line in the water. He doesn\u2019t say they\u2019re down there. He looks at the bend, where the current goes round, and then he doesn\u2019t look at it." }],
    "c4.loft": [{ narrate: "The loft is shut. Coyle\u2019s at the farm. He goes every day." }],
    "c2.trike": [{ narrate: "Coyle\u2019s tricycle, by the loft. He built it in his twenties. The back wheels are from a pram. Don\u2019t ask whose." }],
    "c3.pramwheel": [{ narrate: "One of the trike\u2019s pram wheels, leaning on the loft wall to dry. Coyle has washed it. Nobody washes a wheel." }],
    "c3.trike.bits": [{ narrate: "Coyle\u2019s tricycle, in bits on a sack. In bits till next year, he says, and then it\u2019ll go round once more." }],
    "c2.river": [{ narrate: "The river. Brown and quick, round the bend and away down the valley." }],
    "c4.river": [{ narrate: "The river. You don\u2019t look at the bend." }],
    "c4.valley": [{ narrate: "Not on foot. The bike\u2019s in the yard." }, { warp: { map: "lowfield.lane", x: 13, y: 27, dir: "up" } }],
    "c2.marjoram.window": [{ say: "marjoram", text: "I can see the whole lane from this window. Tell your father that. He knows. Tell him anyway.", mood: 0 }, { set: "c2.m.1" }],
    "c2.marjoram.collector": [
      { say: "marjoram", text: "Don\u2019t ask me about the man at the gate.", mood: 0 },
      { if: ["!c2-hester.done"], then: [{ say: "marjoram", text: "Your sister wants a race. Give her one, or she\u2019ll give one to the hens." }] },
      { if: ["pip", "!c2-badger.won"], then: [{ say: "marjoram", text: "And there\u2019s a badger in my lane. Shift it." }] },
      { set: "c2.m.2" }
    ],
    "c2.marjoram.bed.twice": [{ say: "marjoram", text: "Bed, I said. I\u2019m not saying it a third time.", mood: 0 }],
    "c2.marjoram.bed": [{ say: "marjoram", text: "The badger\u2019s out of my lane, your sister\u2019s had her race, and you\u2019re still in one piece. That\u2019s a day. Bed.", mood: 1 }],
    "c2.marjoram.window2": [{ say: "marjoram", text: "Still here? The lane\u2019s that way. I\u2019ll be watching it.", mood: 0 }],
    "c2.stove.day": [{ narrate: "A pot on the stove for supper. Marjoram won\u2019t say what\u2019s in it, which means it\u2019s whatever the collector didn\u2019t take." }],
    "c2.stove.day3": [{ narrate: "Porridge again. There\u2019s a saucer of oats on the side for Pip, and Marjoram is pretending she didn\u2019t put it there." }],
    "c2.stove.bed": [{ narrate: "The stove\u2019s banked down for the night. Something for the Fair is in the oven, and you\u2019re not to touch it." }],
    "c2.marjoram.day3": [
      { say: "marjoram", text: "Morning. There\u2019s a pigeon on your shoulder and a badger in my lane, and only one of them was invited.", mood: 1 },
      { if: ["!c2-badger.won"], then: [{ say: "marjoram", text: "Shift the badger." }] },
      { if: ["!c2-hester.done"], then: [{ say: "marjoram", text: "And your sister still wants her race." }] },
      { set: "c2.m.3" }
    ],
    "c2.marjoram.day3b": [{ if: ["!c2-badger.won"], then: [{ say: "marjoram", text: "The badger won\u2019t shift itself. I\u2019ve asked it.", mood: 0 }], else: [{ say: "marjoram", text: "Your sister. Her race. Go on.", mood: 0 }] }],
    "c2.marjoram.collector2": [{ say: "marjoram", text: "I said don\u2019t ask.", mood: 0 }, { narrate: "She goes on stirring something that doesn\u2019t need stirring." }],
    "c2.tusker.hedge": [
      { say: "tusker", text: "There\u2019s a hole in that hedge your shape. Your brother\u2019s never been in it. Your sister\u2019s been through it.", mood: 1 },
      { say: "tusker", text: "Don\u2019t tell your mother about the hip. She knows. Don\u2019t tell her.", mood: 0 },
      { set: "c2.t.1" }
    ],
    // the next day: his daughter's race, and the badger on his lane
    "c2.tusker.day3": [
      { if: ["c2.hester.beaten"], then: [{ say: "tusker", text: "Your sister says her chain slipped. Her chain has never slipped in its life. Well ridden, son.", mood: 1 }], else: [
        { if: ["c2.hester.let"], then: [{ say: "tusker", text: "Six out of six, your sister says. She held your hand the last bit home. I saw. I\u2019m saying nothing.", mood: 1 }], else: [
          { say: "tusker", text: "Six out of six. She\u2019s told the hens. She\u2019s told me twice.", mood: 1 }
        ] }
      ] },
      { if: ["c2-badger.won"], then: [{ say: "tusker", text: "And a badger off my lane, with a pigeon. I\u2019ve been asking that badger to move since Easter.", mood: 1 }], else: [
        { say: "tusker", text: "There\u2019s a badger sat halfway down my lane like it\u2019s paying rent. Take the bird.", mood: 0 }
      ] }
    ],
    "c2.tusker.day3.twice": [{ say: "tusker", text: "Don\u2019t tell your mother about the hip. She knows. Don\u2019t tell her.", mood: 0 }],
    // the bike after the badger: the field mouse moved into the crate, until the packet goes in under her
    "c2.bike.mouse": [{ narrate: "Mud to the axles, and a field mouse asleep in the crate on a bean sack. You\u2019ll clean it tomorrow, round her." }],
    "c2.tusker.hedge2": [{ say: "tusker", text: "Still picking hedge out of you? Leave a bit in. It\u2019s character.", mood: 1 }, { unset: "c2.t.1" }],
    "c2.barnaby.bench.twice": [{ narrate: "Barnaby turns the page over so you can\u2019t read it." }],
    "c2.barnaby.bench": [
      { narrate: "Barnaby is at his bench, adding to the list headed THINGS LOIN HAS BROKEN." },
      { if: ["c2-badger.won"], then: [{ say: "barnaby", text: "A badger. Pip did that? Put it on the other list.", mood: 1 }], else: [{ if: ["pip"], then: [{ say: "barnaby", text: "Hester\u2019s lent you her bird. Don\u2019t put her on the list." }], else: [{ say: "barnaby", text: "The hedge counts." }] }] }
    ],
    "c2.hester.beaten.after": [{ say: "hester", text: "My chain slipped. Everybody knows my chain slipped.", mood: 2 }, { say: "hester", text: "Five out of six. Say it. Say FIVE.", mood: 0 }, { set: "c2.h.chain" }],
    "c2.hester.beaten.after2": [{ say: "hester", text: "I\u2019m not talking to you. I\u2019m talking to the hens.", mood: 2 }, { unset: "c2.h.chain" }],
    "c2.jory": [{ say: "jory", text: "They\u2019re down there. I hear them." }, { set: "c2.jory.1" }],
    "c2.jory.2": [{ say: "jory", text: "Fish. Big ones. They go quiet when I put the line in. They know.", mood: 0 }, { unset: "c2.jory.1" }],
    "c2.valley": [{ narrate: "The valley road goes up toward Bramblecross, and the Family, and everything else. Not today." }, { warp: { map: "lowfield.lane", x: 13, y: 27, dir: "up" } }],
    "c2.hester.race": [
      { say: "hester", text: "Race me to the bridge. Six times. Short and hard, every time.", mood: 0 },
      { say: "loin", text: "You always win." },
      { say: "hester", text: "I know. That\u2019s why it\u2019s fun.", mood: 1 },
      { set: "c2.hester.asked" },
      { run: "c2.hester.choice" }
    ],
    "c2.hester.race.again": [{ say: "hester", text: "Race me. SIX TIMES. Or are you scared.", mood: 1 }, { run: "c2.hester.choice" }],
    "c2.hester.choice": [
      { choice: ["Race her (six heats to the bridge, short and hard)", "Not now"], then: [
        [{ fight: "c2-hester", phase: 2 }],
        [{ say: "hester", text: "SLOW. AND. SCARED.", mood: 1 }]
      ] }
    ],
    "c2-hester.after": [
      { if: ["c2-hester.won"], then: [
        { narrate: "She takes heat after heat by a wheel, and you\u2019re still there at the end of every one." },
        { narrate: "Five to her. The sixth is yours, if you want it. You can feel her legs going." },
        // both are real answers: the cancel key picks neither
        { choice: ["Take it", "Let her have it"], cancel: null, then: [
          [{ set: "c2.hester.beaten" }, { say: "hester", text: "That doesn\u2019t count. My chain slipped. It doesn\u2019t COUNT.", mood: 2 }, { narrate: "She doesn\u2019t speak to you until supper. At supper she tells everyone her chain slipped." }],
          [{ set: "c2.hester.let" }, { narrate: "You ease off a length from the line. She wins the sixth." }, { say: "hester", text: "You let me win.", mood: 2 }, { say: "loin", text: "I didn\u2019t." }, { say: "hester", text: "You LET me WIN.", mood: 2 }, { narrate: "She is furious. She is furious all the way home. She holds your hand the last bit of the way, and is furious about that too." }]
        ] }
      ], else: [
        { narrate: "Six to her. Six out of six." },
        { say: "hester", text: "SIX. Six out of SIX. I\u2019m telling the whole valley.", mood: 1 },
        { narrate: "She tells the whole valley." }
      ] },
      { narrate: "Loin learns Hester\u2019s Race." },
      { fade: "out" },
      { set: "night" },
      { warp: { map: "lowfield.yard", x: 17, y: 10, dir: "right" } },
      { fade: "in" },
      { narrate: "That night Hester teaches Pip to carry a note from the farm to the bridge loft." },
      { say: "hester", text: "Pip. Coyle\u2019s. Go on.", mood: 0 },
      { say: "pip", text: "...", mood: 2 },
      { set: "c2.note.out" },
      { narrate: "The note says LOIN IS THE SLOW ONE. Pip goes like a thrown stone." },
      { set: "c2.note.back" },
      { narrate: "Twenty minutes later she\u2019s back on Hester\u2019s hand with Old Coyle\u2019s answer. It says I KNOW." },
      { say: "hester", text: "Take her down the lane tomorrow. She\u2019ll tell me everything.", mood: 1 },
      { set: "pip" },
      { narrate: "Pip rides with you now. She looks at you as if you\u2019re a map she\u2019s been given that she doesn\u2019t trust." },
      { fade: "out" },
      { unset: "night" },
      { warp: { map: "lowfield.yard", x: 22, y: 6, dir: "down" } },
      { fade: "in" },
      { narrate: "Morning. Pip is waiting on the step when you come out, and she\u2019s been waiting a while." }
    ],
    "c2.hester.after": [{ say: "hester", text: "Six out of six. Say it.", mood: 1 }],
    "c2.hester.after.twice": [{ narrate: "Hester holds up six fingers. When you still don\u2019t say it, she holds up the other hand as well, for luck." }],
    "c2.collector.bike": [{ narrate: "His bike, leant by the gate. Black all over: no colours, no bell, no crate." }],
    "c2.window.evening": [{ narrate: "Out of the window: the yard going dark. Down on the green the stalls are up for tomorrow, and the bunting in a heap, waiting for dawn." }],
    "c2.hester.let.after": [{ say: "hester", text: "Don\u2019t you EVER do that again.", mood: 2 }, { say: "hester", text: "...Thanks.", mood: 0 }, { set: "c2.h.let" }],
    "c2.hester.let.after2": [{ narrate: "Hester is pretending you\u2019re not there. She\u2019s doing it very loudly." }],
    "c2.pip.after": [{ say: "pip", text: "...", mood: 1 }, { narrate: "Pip turns her head and looks at you with one eye, then the other. Neither eye is impressed." }],
    "c3.pip": [{ say: "pip", text: "...", mood: 1 }, { narrate: "Pip has a ribbon from the Fair in her beak. Nobody knows where she got it. She won\u2019t give it back." }],
    "c3.pip.after": [{ say: "pip", text: "...", mood: 1 }, { narrate: "Pip wants to go back to the loft for the night. She keeps looking toward the bridge, and then at you, and staying." }],
    "c2.pip": [{ say: "pip", text: "...", mood: 0 }, { narrate: "Pip looks at the lane, then at you, then at the lane. There\u2019s something down there she wants you to deal with." }],
    "c2.badger": [
      { narrate: "A badger is sitting in the middle of the lane, halfway down. It has been there since breakfast. It doesn\u2019t intend to move." },
      { say: "pip", text: "...", mood: 0 },
      { set: "c2.badger.asked" },
      { run: "c2.badger.choice" }
    ],
    "c2.badger.again": [{ narrate: "The badger. Still there. It looks at Pip as if it\u2019s been expecting her." }, { run: "c2.badger.choice" }],
    "c2.badger.choice": [
      { narrate: "Badgers dig in, and spinning mostly glances off them. Guarding just gives it time. Push, and push, and once it\u2019s tired, one Cyclone still gets through." },
      { choice: ["Send Pip in", "Leave it for now"], then: [
        [{ fight: "c2-badger", phase: 1 }],
        [{ narrate: "The badger watches you. It has all day." }]
      ] }
    ],
    "c2-badger.after": [
      { if: ["c2-badger.won"], then: [
        { narrate: "The badger gives up, all at once, and walks back into the hedge as if this was its idea." },
        // round whichever side of it Loin isn't, to the top of the hedge, and into it
        { walk: "badger", to: [[8, 15]], path: ["down"], off: true },
        { narrate: "When you get back to the bike there\u2019s a field mouse in the crate. It has made a nest out of a bean sack. It refuses to leave." },
        { say: "mouse", text: "...", mood: 2 },
        { narrate: "The field mouse rides with you now." },
        { narrate: "Pip goes up a level. She\u2019s learned what a badger\u2019s for." }
      ], else: [
        { narrate: "Pip comes back with her feathers on end and says nothing, loudly. The badger hasn\u2019t moved." },
        { narrate: "You can try again. The badger isn\u2019t going anywhere. That\u2019s the problem." }
      ] }
    ]
  };

  // ../CrankHog/src/core/campaign/world/chapter3.ts
  var T4 = (art, walk) => ({ art, walk });
  var green2 = new Painter(24, 16, "g").rect(0, 0, 24, 1, "t").rect(0, 15, 24, 1, "t").rect(0, 0, 1, 16, "t").rect(23, 0, 1, 16, "t").rect(2, 1, 5, 1, "R").rect(2, 2, 5, 2, "H").set(3, 3, "W").set(5, 3, "d").rect(9, 1, 6, 1, "R").rect(9, 2, 6, 2, "H").set(10, 3, "W").set(13, 3, "W").set(12, 3, "d").rect(17, 1, 5, 1, "R").rect(17, 2, 5, 2, "H").set(18, 3, "W").set(20, 3, "d").rect(1, 8, 23, 1, "p").set(23, 8, "p").set(6, 8, "|").set(6, 7, "|").set(6, 9, "|").rect(3, 11, 2, 1, "A").rect(8, 11, 2, 1, "A").rect(14, 11, 2, 1, "A").rect(18, 11, 2, 1, "C").rect(10, 13, 6, 1, "f").set(2, 13, "t").set(21, 13, "t").set(8, 5, "t").set(16, 5, "t");
  var GREEN2 = {
    id: "lowfield.green",
    name: "Lowfield green",
    rows: green2.rows(),
    legend: {
      g: T4("grass", true),
      t: T4("tree", false),
      p: T4("path", true),
      R: T4("roof", false),
      H: T4("housewall", false),
      W: T4("housewindow", false),
      // the start line and the cheese are fair-day dressing (decor below); the tiles under them are the road and a stall
      d: T4("shutdoor", false),
      "|": T4("path", true),
      A: T4("stall", false),
      C: T4("stall", false),
      f: T4("stonewall", false)
    },
    warps: [{ x: 23, y: 8, to: { map: "lowfield.lane", x: 1, y: 26, dir: "right" } }],
    npcs: [
      { id: "ebb", who: "ebb", x: 7, y: 6, dir: "down", when: ["c3.letter", "!c3-fair.done"], talk: [{ when: ["c3.ebb.asked"], script: "c3.ebb.again" }, { script: "c3.ebb" }] },
      { id: "mags", who: "mags", x: 18, y: 10, dir: "down", talk: [{ when: ["c4.dawn"], script: "c4.mags" }, { when: ["c3-fair.done"], script: "c3.mags.after" }, { when: ["c3.letter"], script: "c3.mags" }, { script: "c2.mags" }] },
      { id: "pell", who: "pell", x: 4, y: 7, dir: "right", when: ["c3.letter", "!c3-fair.done"], talk: [{ script: "c3.pell" }] },
      { id: "hob", who: "hob", x: 12, y: 12, dir: "up", when: ["!c4.lights"], talk: [{ when: ["c3-fair.done"], script: "c3.hob.after" }, { when: ["c3.letter"], script: "c3.hob" }, { when: ["pip"], script: "c2.hob.eve" }, { script: "c2.hob" }] },
      { id: "lark", who: "lark", x: 9, y: 9, dir: "up", when: ["c3.letter", "!c3-fair.done"], wander: 2, talk: [{ script: "c3.lark" }] },
      // beside their doors, not in front of them, so the doors can be read (Ottery round the school's end, so its door is
      // clear on both sides)
      { id: "dot", who: "dot", x: 6, y: 4, dir: "down", when: ["!c4.dot.loaf"], talk: [{ when: ["c4.dawn"], script: "c4.dot" }, { when: ["c3-fair.done"], script: "c3.dot.supper" }, { when: ["c3.letter"], script: "c3.dot.fair" }, { when: ["pip"], script: "c2.dot.eve" }, { script: "c3.dot" }] },
      { id: "bess", who: "bess", x: 13, y: 4, dir: "down", talk: [{ when: ["c4.dawn"], script: "c4.bess" }, { when: ["c3-fair.done"], script: "c3.bess.supper" }, { when: ["c3.letter"], script: "c3.bess.fair" }, { when: ["pip"], script: "c2.bess.eve" }, { script: "c3.bess" }] },
      { id: "ottery", who: "ottery", x: 22, y: 3, dir: "down", talk: [{ when: ["c4.dawn"], script: "c4.ottery" }, { when: ["c3-fair.done"], script: "c3.ottery.supper" }, { when: ["c3.letter"], script: "c3.ottery.fair" }, { when: ["pip"], script: "c2.ottery.eve" }, { script: "c3.ottery" }] },
      // the twins, both of them, never far apart
      { id: "tam", who: "tam", x: 15, y: 9, dir: "left", wander: 3, when: ["!c4.dawn", "!c3.prize"], talk: [{ when: ["c3-fair.done"], script: "c3.tam.supper" }, { when: ["c3.letter"], script: "c3.tam.fair" }, { when: ["pip"], script: "c2.tam.eve" }, { script: "c3.tam" }] },
      { id: "tibb", who: "tibb", x: 16, y: 9, dir: "left", wander: 2, when: ["!c4.dawn", "!c3.prize"], talk: [{ when: ["c3-fair.done"], script: "c3.tibb.supper" }, { when: ["c3.letter"], script: "c3.tibb.fair" }, { when: ["pip"], script: "c2.tibb.eve" }, { script: "c3.tibb" }] },
      { id: "tam.after", who: "tam", x: 15, y: 6, dir: "down", when: ["c4.dawn"], talk: [{ script: "c4.tam" }] },
      { id: "tibb.after", who: "tibb", x: 16, y: 6, dir: "down", when: ["c4.dawn"], talk: [{ script: "c4.tibb" }] },
      // the family and Coyle at the fair, and at the supper after it, until midsummer
      { id: "coyle.fair", who: "coyle", x: 18, y: 6, dir: "right", when: ["c3.letter", "!c3-fair.done"], talk: [{ when: ["c3.coyle.ridden", "!c3.coyle.steady"], script: "c3.coyle.retry" }, { when: ["!c3.coyle", "c3.coyle.asked"], script: "c3.coyle.again" }, { when: ["!c3.coyle"], script: "c3.coyle" }, { script: "c3.coyle.after" }] },
      { id: "hester.fair", who: "hester", x: 7, y: 10, dir: "left", when: ["c3.letter", "!c4", "!c3.prize", "!c3-fair.done"], talk: [{ when: ["c3-fair.done", "!c3.attack"], script: "c3.hester.scared" }, { when: ["c3-fair.done"], script: "c3.hester.supper" }, { script: "c3.hester" }] },
      { id: "barnaby.fair", who: "barnaby", x: 5, y: 9, dir: "right", when: ["c3.letter", "!c4", "!c3.prize", "!c3-fair.done"], talk: [{ when: ["c3-fair.done"], script: "c3.barnaby.supper" }, { when: ["c3.b.1"], script: "c3.barnaby2" }, { script: "c3.barnaby" }] },
      { id: "tusker.fair", who: "tusker", x: 13, y: 7, dir: "down", when: ["c3.letter", "!c4", "!c3-fair.done"], talk: [{ when: ["c3-fair.done"], script: "c3.tusker.supper" }, { script: "c3.tusker" }] },
      // the prize-giving: where he stood all day, telling the whole green
      { id: "tusker.prize", who: "tusker", x: 13, y: 7, dir: "down", when: ["c3.prize"], talk: [{ script: "c3.tusker.supper" }] },
      // the supper: at the family's stall, at the end of it, by the cheese he cut
      { id: "tusker.supper", who: "tusker", x: 11, y: 10, dir: "left", when: ["c3-fair.done", "!c4", "!c3.prize"], talk: [{ script: "c3.tusker.supper" }] },
      { id: "bracken.fair", who: "bracken.lying", x: 5, y: 10, dir: "down", when: ["c3.letter", "!c4", "!c3-fair.done"], talk: [{ when: ["!c3-fair.done"], script: "c3.bracken" }, { when: ["c3-fair.p1.lost"], script: "c3.bracken.supper.lost" }, { script: "c3.bracken.supper" }] },
      // the supper: the family at their own stall with the cheese, Bracken's paw on Barnaby's boot, Hester beyond her
      { id: "barnaby.supper", who: "barnaby", x: 8, y: 10, dir: "down", when: ["c3-fair.done", "!c4", "!c3.prize"], talk: [{ script: "c3.barnaby.supper" }] },
      { id: "bracken.supper", who: "bracken.lying", x: 7, y: 10, dir: "right", when: ["c3-fair.done", "!c4", "!c3.prize"], talk: [{ when: ["c3-fair.p1.lost"], script: "c3.bracken.supper.lost" }, { script: "c3.bracken.supper" }] },
      { id: "hester.supper", who: "hester", x: 6, y: 10, dir: "right", when: ["c3-fair.done", "!c4", "!c3.prize"], talk: [{ when: ["!c3.attack"], script: "c3.hester.scared" }, { script: "c3.hester.supper" }] },
      { id: "marjoram.supper", who: "marjoram", x: 10, y: 10, dir: "down", when: ["c3.packet", "!c4"], talk: [{ script: "c3.marjoram.supper" }] },
      // the prize-giving, for its own few lines: Barnaby goes up to Mags's stall for the cheese, a tile from her, facing
      // the green with it at his chest; Hester below Loin
      { id: "barnaby.prize", who: "barnaby", x: 16, y: 10, dir: "down", when: ["c3.prize"], talk: [{ script: "c3.barnaby.supper" }] },
      { id: "hester.prize", who: "hester", x: 14, y: 10, dir: "up", when: ["c3.prize"], talk: [{ script: "c3.hester.supper" }] },
      // Bracken goes where Barnaby goes: lying on the grass in front of him, past the gap between the stalls (she's longer
      // than a tile, so in the gap her ends would lie on the stalls), facing Mags, clear of the cheese he holds and of
      // Mags's rosette, so her face shows
      { id: "bracken.prize", who: "bracken.lying", x: 16, y: 12, dir: "right", when: ["c3.prize"], talk: [{ when: ["c3-fair.p1.lost"], script: "c3.bracken.supper.lost" }, { script: "c3.bracken.supper" }] },
      { id: "nettle", who: "nettle", x: 20, y: 13, dir: "left", wander: 2, when: ["!c4.lights"], talk: [{ when: ["c3-fair.done"], script: "c3.nettle.supper" }, { when: ["c3.letter"], script: "c3.nettle.fair" }, { script: "c3.nettle" }] }
    ],
    // fair day: the start line, the bunting, the hay bikes, and the cheese at Mags's stall until it's won, then on the
    // family's table at the supper
    decor: [
      { who: "startline", x: 6, y: 8, when: ["c3.letter", "!c3-fair.done"] },
      ...[3, 8, 14, 19].map((x) => ({ who: "bunting", x, y: 6, when: ["c3.letter", "!c4"] })),
      { who: "haybike", x: 2, y: 7, when: ["c3.letter", "!c3-fair.done"], block: true },
      { who: "haybike", x: 1, y: 10, when: ["c3.letter", "!c3-fair.done"], block: true },
      // Coyle's tricycle, until the race: up on the open grass by the school with him, where nobody stands near enough
      // to touch it (it's wider than a tile) and its pram wheels and basket show
      { who: "trike", x: 21, y: 6, dir: "left", when: ["c3.letter", "!c3-fair.done"], block: true },
      { who: "cheese", x: 18, y: 11, dx: 8, when: ["c3.letter", "!c3-fair.done"] },
      // on the family's stall from the evening: not while it's still being handed over at Mags's
      { who: "cheese", x: 8, y: 11, dx: 8, when: ["c3-fair.done", "!c4", "!c3.prize"] },
      // the supper's lanterns, as the house window says: either side of the family's stall and by the trestle at the
      // west end, on open grass with nobody standing over them
      ...[[2, 11], [7, 12], [10, 12]].map(([x, y]) => ({ who: "lantern", x: x ?? 0, y: y ?? 0, when: ["c3-fair.done", "!c4", "!c3.prize"], block: true })),
      // the prize-giving: on Mags's stall, then in Barnaby's arms
      { who: "cheese", x: 18, y: 11, dx: 8, when: ["c3.prize", "!c3.prize.given"] },
      { who: "cheese", x: 16, y: 10, dx: 0, dy: 4, when: ["c3.prize.given"], held: true }
    ],
    things: [
      // the supper's lanterns, looked at
      ...[[2, 11], [7, 12], [10, 12]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c3-fair.done", "!c4", "!c3.prize"], script: "c3.lantern" }] })),
      ...[18, 19].map((x) => ({ x, y: 11, talk: [{ when: ["c4.dawn"], script: "c4.cheese.stall" }, { when: ["c3-fair.done"], script: "c3.cheese.after" }, { when: ["c3.letter"], script: "c3.cheese" }, { when: ["pip"], script: "c2.stall.eve" }, { script: "c2.stall" }] })),
      ...[8, 9].map((x) => ({ x, y: 11, talk: [{ when: ["c4.dawn"], script: "c4.stall" }, { when: ["c3-fair.done", "!c4"], script: "c3.cheese.won" }, { when: ["c3.letter"], script: "c3.stall" }, { when: ["pip"], script: "c2.stall.eve" }, { script: "c2.stall" }] })),
      ...[3, 4, 14, 15].map((x) => ({ x, y: 11, talk: [{ when: ["c4.dawn"], script: "c4.stall" }, { when: ["c3.letter", "!c4"], script: "c3.stall" }, { when: ["pip"], script: "c2.stall.eve" }, { script: "c2.stall" }] })),
      ...[[3, 3], [10, 3], [13, 3], [18, 3]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.green.window" }, { when: ["c3-fair.done"], script: "c3.window.evening" }, { script: "c3.window" }] })),
      ...[5, 12, 20].map((x) => ({ x, y: 3, talk: [{ when: ["c4.dawn"], script: "c4.green.door" }, ...x === 5 ? [{ when: ["c3.letter", "!c3-fair.done"], script: "c3.door.5.fair" }, { when: ["c3-fair.done", "!c4"], script: "c3.door.5.supper" }] : [], { script: `c3.door.${x}` }] })),
      ...[10, 11, 12, 13, 14, 15].map((x) => ({ x, y: 13, talk: [{ when: ["c4.lights"], script: "c4.wall" }, { script: "c3.wall" }] })),
      { x: 21, y: 6, talk: [{ when: ["c3.letter", "!c3-fair.done"], script: "c3.trike" }] },
      ...[7, 8, 9].map((y) => ({ x: 6, y, talk: [{ when: ["c3.letter", "!c3-fair.done"], script: "c3.startline" }] }))
    ],
    triggers: [{ x: 22, y: 8, script: "c3.green.in", when: ["c3.letter", "!c3.green"] }]
  };
  var CHAPTER3_ADDS = {
    "lowfield.house": {
      things: [
        ...[1, 2].map((y) => ({ x: 1, y, talk: [
          { when: ["c3", "!c3.packet"], script: "c3.bed.notyet" }
        ] })),
        // the evening after the Fair: everyone at the supper on the green
        ...[10, 11].map((x) => ({ x, y: 1, talk: [{ when: ["c3-fair.done", "!c4"], script: "c3.stove.evening" }] })),
        ...[8, 9].map((x) => ({ x, y: 9, talk: [{ when: ["c3-fair.done", "!c4"], script: "c3.boots.evening" }, { when: ["c3", "!c3.letter"], script: "c3.boots.morning" }, { when: ["c3.letter", "!c4"], script: "c3.boots.out" }] })),
        ...[10, 11].map((x) => ({ x, y: 1, talk: [{ when: ["c3.letter", "!c3-fair.done"], script: "c3.stove.left" }] })),
        ...[4, 10, 15].map((x) => ({ x, y: 0, talk: [{ when: ["c3-fair.done", "!c4"], script: "c3.window.house" }] }))
      ],
      // at the fair all day
      hide: { tusker: ["!away"], marjoram: ["!away"] },
      // Barnaby's letter first: nobody goes anywhere until he's said it
      triggers: [9, 10].map((x) => ({ x, y: 11, script: "c3.door.notyet", when: ["c3", "!c3.letter"] })),
      npcs: [
        // at the table's top, a tile clear of Barnaby's end, so nobody stands in a pile round the letter
        { id: "tusker.c3", who: "tusker", x: 7, y: 3, dir: "down", when: ["c3", "!c3.letter"], talk: [{ script: "c3.tusker.breakfast" }] },
        { id: "marjoram.c3", who: "marjoram", x: 11, y: 2, dir: "up", when: ["c3", "!c3.letter"], talk: [{ script: "c3.marjoram.breakfast" }] },
        { id: "barnaby.letter", who: "barnaby", x: 9, y: 4, dir: "left", when: ["c3", "!c3.letter"], talk: [{ script: "c3.letter" }] },
        { id: "hester.letter", who: "hester", x: 7, y: 6, dir: "up", when: ["c3", "!c3.letter"], talk: [{ script: "c3.hester.breakfast" }] }
      ]
    },
    "lowfield.barn": {
      npcs: [{ id: "marjoram.barn", who: "marjoram", x: 12, y: 6, dir: "left", when: ["c3-fair.done", "!c3.packet", "!c3.bike.out"], talk: [{ script: "c3.packet" }] }]
    },
    "lowfield.yard": {
      // she takes you out to the bike against the barn wall for the packet
      npcs: [{ id: "marjoram.bike", who: "marjoram", x: 11, y: 6, dir: "left", when: ["c3.bike.out", "!c3.packet"], talk: [{ script: "c3.marjoram.bike" }] }],
      things: [9, 10].map((x) => ({ x, y: 6, talk: [{ when: ["c3.packet", "!c4"], script: "c3.bike.packet" }] })),
      // the packet's corner over the crate's edge, from the moment it goes in until the road out (an older save with the
      // packet in has it too)
      decor: [
        { who: "packet", x: 9, y: 6, when: ["c3.packet.in", "!c4.road"] },
        { who: "packet", x: 9, y: 6, when: ["c3.packet", "!c3.packet.in", "!c4.road"] }
      ],
      // the supper waits until Marjoram has had her word: she's in the barn
      triggers: [{ x: 15, y: 14, script: "c3.gate.packet", when: ["c3-fair.done", "!c3.packet", "!c4"] }]
    }
  };
  function counted(way, words, plain) {
    const say = (text) => ({ say: "coyle", text, mood: 0 });
    return { if: [`c3.coyle.${way}.all`], then: [say(words.all)], else: [{ if: [`c3.coyle.${way}.once`], then: [say(words.once)], else: [
      { if: [`c3.coyle.${way}.twice`], then: [say(words.twice)], else: [{ if: [`c3.coyle.${way}.often`], then: [say(words.often)], else: [say(plain)] }] }
    ] }] };
  }
  var CHAPTER3_SCRIPTS = {
    "c3.open": [
      { fade: "out" },
      { chapter: 3, title: "The Fair" },
      { set: "c3" },
      // across the table from Barnaby, so nobody stands in front of anybody
      { warp: { map: "lowfield.house", x: 5, y: 4, dir: "right" } },
      { fade: "in" },
      { narrate: "Fair day. The one day a year the village races. The course is the valley loop, the prize is a cheese, and the Lowfield family has won it nineteen years running." },
      { narrate: "Barnaby is standing at the table with a letter. It came yesterday with the post rider, and he hasn\u2019t said a word about it." }
    ],
    "c3.bed.notyet": [{ narrate: "Not now." }, { if: ["!c3.letter"], then: [{ narrate: "Barnaby\u2019s got something to say. He\u2019s been trying to say it since yesterday." }] }, { if: ["c3.letter", "!c3-fair.done"], then: [{ narrate: "The Fair. On the green, over the bridge." }] }, { if: ["c3-fair.done", "!c3.packet"], then: [{ narrate: "Marjoram wants you in the barn." }] }],
    "c3.hester.breakfast.twice": [{ say: "hester", text: "Ask Barnaby what it says. He won\u2019t tell ME.", mood: 2 }],
    "c3.hester.breakfast": [{ say: "hester", text: "I\u2019m riding it this year. The proper race. Not the children\u2019s start.", mood: 0 }, { say: "marjoram", text: "The children\u2019s start." }, { say: "hester", text: "MUM.", mood: 2 }],
    "c3.letter": [
      { say: "barnaby", text: "It\u2019s from Halden." },
      { narrate: "He reads it out. He\u2019s been invited to try out for the Wardens\u2019 road company. In Halden. In the spring." },
      { narrate: "Tusker cries, and pretends he isn\u2019t, and blows his nose on a tea towel." },
      { say: "tusker", text: "Dust. There\u2019s dust in here. Marjoram, this house is filthy.", mood: 1 },
      { say: "marjoram", text: "The Wardens are a lot of banners with nobody under them.", mood: 0 },
      // she comes round to him, to whichever side of him Loin isn't
      { walk: "marjoram.c3", to: [[10, 4], [9, 3], [9, 5], [10, 3]], toward: "barnaby.letter" },
      { narrate: "Then she hugs Barnaby for much longer than usual." },
      { say: "barnaby", text: "Loin. On the hill today. Breathe out." },
      { say: "loin", text: "I do." },
      { say: "barnaby", text: "You don\u2019t.", mood: 1 },
      { narrate: "Loin learns Breathe Out." },
      { set: "c3.letter" },
      { set: "away" },
      { narrate: "Then they\u2019re all out of the door at once, Hester first, shouting." },
      { walk: "hester.letter", to: [[9, 11], [10, 11]], together: true, off: true },
      { wait: 0.35 },
      { walk: "barnaby.letter", to: [[10, 11], [9, 11]], together: true, off: true },
      { wait: 0.35 },
      { walk: "marjoram.c3", to: [[10, 11], [9, 11]], together: true, off: true },
      { wait: 0.35 },
      { walk: "tusker.c3", to: [[9, 11], [10, 11]], together: true, off: true },
      { wait: 0.3, walks: true },
      { narrate: "The Fair is on the green, over the bridge and west. You\u2019re last. You\u2019re always last." }
    ],
    "c3.green.in": [{ narrate: "Lowfield green, on Fair day. Bunting, hay bikes, a cheese the size of a cartwheel, and the whole village shouting at once." }, { narrate: "Brother Ebb has the bell. He starts it when you\u2019re ready." }, { set: "c3.green" }],
    "c3.ebb": [
      { say: "ebb", text: "Bless the road, and all who ride it. Sheepdog trial first, Loin, then the race. Ready?" },
      { set: "c3.ebb.asked" },
      { run: "c3.ebb.choice" }
    ],
    "c3.ebb.again": [{ say: "ebb", text: "Ready now?" }, { run: "c3.ebb.choice" }],
    "c3.ebb.choice": [
      { choice: ["Ride the Fair (the trial, then about 12 minutes of race and the last kilometre)", "Not yet"], then: [
        [{ say: "ebb", text: "Then I\u2019ll ring the bell." }, { narrate: "Before the race, the sheepdog trial. Barnaby says Bracken will go easy on your pets. Bracken has never gone easy on anything." }, { fight: "c3-fair", phase: 1 }],
        [{ say: "ebb", text: "The bell will wait. Gaffer Pell won\u2019t." }]
      ] }
    ],
    "c3-fair.p1": [
      { if: ["c3-fair.p1.won"], then: [
        { narrate: "Bracken lies down at Barnaby\u2019s feet and rolls over, which in sheepdog means you won. Barnaby looks at her as if she\u2019s betrayed the family." }
      ], else: [
        { narrate: "Bracken herds your pets into a corner of the green and sits on them. The whole village claps. She\u2019ll be at Barnaby\u2019s wheel all race." }
      ] },
      { fade: "out" },
      { narrate: "Then Brother Ebb rings the bell, and the whole village goes off together. The children\u2019s start is a hundred metres up the road; they go at the same bell." },
      { narrate: "THE START. Three minutes hard to get clear of the hay bikes. Gaffer Pell is already shouting \u201Cthis is my year\u201D." },
      { ride: "c3.start" }
    ],
    "c3.start.done": [
      { fade: "out" },
      { if: ["c3.start.under"], then: [{ narrate: "Gaffer Pell\u2019s hay bike goes past you on the way out of the green. He\u2019s still shouting \u201Cmy year\u201D. It might be." }] },
      { narrate: "THE LONG HILL. Eight minutes. The children\u2019s race turns off at the bottom of it. Tusker drops here, on his bad hip, and spends the rest of the race heckling." },
      { ride: "c3.hill" }
    ],
    "c3.hill.done": [
      { fade: "out" },
      { if: ["c3.hill.under"], then: [{ narrate: "Barnaby waits for you at the top. He doesn\u2019t say anything. Tusker, from the verge at the bottom, says it for him." }] },
      { narrate: "The children\u2019s race was meant to turn off at the bottom of the hill. Hester didn\u2019t. She\u2019s ridden straight out of her own race into the big one, and at the top of the hill, she attacks." },
      { choice: ["Go with her (30 s at 130 to 150 %)", "Let her go"], then: [
        [{ ride: "c3.attack" }],
        [{ narrate: "You let her go. She rides off up the road in a race she isn\u2019t entered in, and tells everyone after that you were scared." }, { run: "c3.lastkm" }]
      ] }
    ],
    "c3.attack.done": [
      { fade: "out" },
      { if: ["c3.with.hester"], then: [
        { narrate: "You go with her. She looks back and sees you there and laughs out loud, the whole way, thrilled." },
        { say: "hester", text: "SLOW ONE. YOU CAME.", mood: 1 }
      ], else: [
        { narrate: "You go after her, and she goes again, and that\u2019s that. She looks back once, delighted." }
      ] },
      { run: "c3.lastkm" }
    ],
    "c3.lastkm": [
      // Bracken rides at Barnaby's wheel unless the trial put her down (story.ts: a beast joins unless `<id>.down.<i>`)
      { if: ["!c3-fair.down.0"], then: [
        { narrate: "Ebb\u2019s marshals pull Hester out at the top, kicking. THE LAST KILOMETRE. It\u2019s you and Barnaby, and Bracken at his wheel. For the first time in your life you think you might win." }
      ], else: [
        { narrate: "Ebb\u2019s marshals pull Hester out at the top, kicking. THE LAST KILOMETRE. It\u2019s you and Barnaby, alone. For the first time in your life you think you might win." }
      ] },
      { fight: "c3-fair", phase: 2 }
    ],
    "c3-fair.after": [
      { fade: "out" },
      { if: ["c3-fair.close"], then: [{ narrate: "Barnaby wins by a length. A length." }], else: [
        { if: ["c3-fair.dropped"], then: [{ narrate: "Barnaby wins by the length of the green. You finish with your head on the bars." }], else: [{ narrate: "Barnaby wins by a few lengths." }] }
      ] },
      { say: "barnaby", text: "..." },
      { if: ["c3-fair.dropped"], then: [
        { say: "barnaby", text: "You breathed out. Halfway up.", mood: 1 },
        { narrate: "It isn\u2019t much. From Barnaby it\u2019s a speech." }
      ], else: [{ if: ["c3-fair.close"], then: [
        { say: "barnaby", text: "Well ridden.", mood: 1 },
        { narrate: "He\u2019s never said that before. Not to anyone." }
      ], else: [
        // a few lengths: not a ride he'll praise, but he waited at the line (and if he waited on the hill too, it's again)
        { if: ["c3-fair.easy"], then: [{ narrate: "You never once got on his wheel. He noticed." }] },
        { say: "barnaby", text: "Next year.", mood: 0 },
        { if: ["c3.hill.under"], then: [{ narrate: "He waits for you at the line again, though, the way he did on the hill. Twice in one day." }], else: [
          { narrate: "He waits for you at the line, though. He\u2019s never done that before." }
        ] }
      ] }] },
      // the prize-giving on the green, the Fair's last look before the evening: Barnaby at Mags's stall for the cheese,
      // the camera on the two of them, then on Loin and Hester beside him
      { set: "c3.prize" },
      { warp: { map: "lowfield.green", x: 14, y: 8, dir: "down" } },
      { face: "mags", dir: "left" },
      { camera: "barnaby.prize+mags" },
      { fade: "in" },
      { set: "c3.prize.given" },
      { narrate: "Twenty years running, now. Mags Tolley gives Barnaby the cheese as if she\u2019s handing over a child." },
      { if: ["c3.start.under", "c3.hill.under"], then: [{ narrate: "Tusker tells the whole green you were saving yourself for next year. Nobody believes him, and they all say they do." }] },
      { camera: null },
      { if: ["c3.with.hester"], then: [{ say: "hester", text: "I beat you up the hill. Write that down. Somebody write it down.", mood: 1 }] },
      { narrate: "Loin learns Fair Day." },
      { fade: "out" },
      { unset: "c3.prize" },
      { unset: "c3.prize.given" },
      { narrate: "That evening, while everyone is at the Fair supper, Marjoram takes you aside." },
      { unset: "away" },
      { set: "c1.barn" },
      { set: "dusk" },
      { warp: { map: "lowfield.barn", x: 9, y: 6, dir: "right" } },
      { fade: "in" }
    ],
    "c3.packet": [
      { narrate: "She has an oilcloth packet, flat, tied with string. She takes you out to your bike against the barn wall." },
      { fade: "out" },
      { set: "c3.bike.out" },
      { leave: "marjoram.barn" },
      // a tile back from the bike, so the crate and what goes in it can be seen past his snout
      { warp: { map: "lowfield.yard", x: 7, y: 6, dir: "right" } },
      { fade: "in" },
      { set: "c3.packet.in" },
      { narrate: "She puts the packet in the crate on the back, under the mouse, and straps it in." },
      { say: "marjoram", text: "Don\u2019t open it. Don\u2019t lose it.", mood: 2 },
      { say: "marjoram", text: "If anyone asks, you don\u2019t know anything about it. Which is true.", mood: 2 },
      { say: "loin", text: "What is it?" },
      { say: "marjoram", text: "It\u2019s the reason I\u2019m tired.", mood: 2 },
      // round the bike to his free side, facing him (and he turns to her)
      { walk: "marjoram.bike", to: [[7, 7], [8, 6], [6, 6]], toward: "loin" },
      { narrate: "She kisses the top of your head, which she hasn\u2019t done since you were small, and goes back to the supper." },
      // down the yard, out of the gate and off down the lane toward the green, never fading where she stood
      { camera: "marjoram.bike" },
      { walk: "marjoram.bike", to: [[15, 16]], path: ["down", "down"], together: true, off: true },
      { set: "c3.packet" },
      { narrate: "The supper\u2019s on the green. Bed after, if you can sleep." },
      { wait: 0, walks: true },
      { camera: null }
    ],
    "c3.coyle": [
      { say: "coyle", text: "One more year, Loin. I built this trike in my twenties and I\u2019ll ride it round the loop if it kills me. Which it might.", mood: 1 },
      { say: "coyle", text: "Pace me? Not a wheel ahead of me, mind. I\u2019ll know." },
      { set: "c3.coyle.asked" },
      { run: "c3.coyle.choice" }
    ],
    "c3.coyle.again": [{ say: "coyle", text: "Changed your mind? Not a wheel ahead, mind.", mood: 1 }, { run: "c3.coyle.choice" }],
    "c3.coyle.choice": [
      { choice: ["Pace Coyle round the loop (40 min at 55 %, the band tight)", "Not now"], then: [
        [{ ride: "c3.coyle" }],
        [{ say: "coyle", text: "Suit yourself. I\u2019ll be here. I\u2019m always here." }]
      ] }
    ],
    "c3.coyle.done": [
      { if: ["c3.coyle.steady"], then: [
        { if: ["c3.coyle.ahead"], then: [{ say: "coyle", text: "Ahead of me once, on the flat. I saw. I\u2019ll let it go. Your dad never came back level.", mood: 1 }], else: [{ say: "coyle", text: "Not once ahead of me. Not once. Your dad couldn\u2019t do that.", mood: 1 }] },
        { say: "coyle", text: "Here. Low gear, high heart. You hold a wall up like that, nobody gets past it." },
        { narrate: "Loin learns Low Gear Guard." }
      ], else: [{ if: ["c3.coyle.mixed"], then: [{ say: "coyle", text: "Ahead of me, then behind me. Pick one. Come back if you want another go.", mood: 0 }], else: [
        { if: ["c3.coyle.over"], then: [counted("ahead", {
          all: "You were a wheel ahead of me the whole way round. The one thing I asked.",
          once: "You went ahead of me on the flat. Once. I saw.",
          twice: "You went ahead of me on the flat. Twice. I saw.",
          often: "You kept going ahead of me on the flat. I stopped counting."
        }, "You went ahead of me on the flat. I saw.")], else: [counted("behind", {
          all: "You were behind me the whole way round. I had to wait for you, and I don\u2019t wait.",
          once: "You fell back on the flat. Once. I had to wait for you, and I don\u2019t wait.",
          twice: "You fell back on the flat. Twice. I had to wait for you, and I don\u2019t wait.",
          often: "You kept falling back on the flat. I had to keep waiting, and I don\u2019t wait."
        }, "You fell back on the flat. I had to wait for you, and I don\u2019t wait.")] },
        { say: "coyle", text: "Come back if you want another go." }
      ] }] },
      { set: "c3.coyle" }
    ],
    "c3.coyle.retry": [
      { if: ["c3.coyle.mixed"], then: [{ say: "coyle", text: "Back again? Ahead, behind. Make your mind up this time. I\u2019ve got another loop in me. Just.", mood: 1 }], else: [
        { if: ["c3.coyle.over"], then: [{ say: "coyle", text: "Back again? Behind my wheel this time, not in front of it. I\u2019ve got another loop in me. Just.", mood: 1 }], else: [{ say: "coyle", text: "Back again? On my wheel this time, not off the back of it. I\u2019ve got another loop in me. Just.", mood: 1 }] }
      ] },
      { choice: ["Pace Coyle again (40 min at 55 %, the band tight)", "Not now"], then: [[{ ride: "c3.coyle" }], [{ say: "coyle", text: "I\u2019ll be here." }]] }
    ],
    "c3.trike": [{ narrate: "Coyle\u2019s tricycle, polished for the Fair. A big front wheel, a pigeon basket, and two back wheels from a pram. Don\u2019t ask whose." }],
    "c3.coyle.after": [{ say: "coyle", text: "Same time next year. If I\u2019m spared.", mood: 1 }],
    "c3.coyle.loft": [{ narrate: "The loft\u2019s shut. Coyle\u2019s at the Fair, on that tricycle." }],
    "c3.tusker.breakfast.twice": [{ say: "tusker", text: "Not now, son. Your brother. Go and sit by him.", mood: 1 }],
    "c3.tusker.breakfast": [{ say: "tusker", text: "Fair day. Twenty in a row, son. Barnaby\u2019s got a letter. Let him tell it.", mood: 1 }],
    "c3.marjoram.breakfast.twice": [{ say: "marjoram", text: "Sit. Down. By your brother.", mood: 0 }],
    "c3.marjoram.breakfast": [{ say: "marjoram", text: "Your brother\u2019s got something to say. Sit down and let him.", mood: 0 }],
    "c3.bracken.twice": [{ narrate: "Bracken hasn\u2019t moved. Her eyes have. They follow your pets wherever they go." }],
    // whichever of the two you talk to first gives the advice; the other moves on from it
    // (c3.b.1 comes and goes as Barnaby's two lines take turns; c3.barnaby.advised stays once he's said it)
    "c3.bracken": [{ narrate: "Bracken is lying very still and watching your pets. She is not going to go easy on them." }, { if: ["c3.barnaby.advised"], then: [
      { say: "barnaby", text: "She heard every word of that, you know." },
      { say: "barnaby", text: "Doesn\u2019t matter. She can\u2019t help herself." }
    ], else: [{ say: "barnaby", text: "She\u2019ll go easy. Don\u2019t try to out-spin her, mind. She spins better than anything you\u2019ve got. Just wear her down." }] }, { set: "c3.bracken.heard" }],
    "c3.barnaby": [{ say: "barnaby", text: "Don\u2019t race me up the hill. I mean it this time." }, { if: ["c3.bracken.heard"], then: [{ say: "barnaby", text: "And you heard me about Bracken. Slow and steady." }], else: [
      { if: ["c3.barnaby.advised"], then: [{ say: "barnaby", text: "And remember what I said about Bracken. Slow and steady." }], else: [
        { say: "barnaby", text: "Bracken goes easy. Don\u2019t try to out-spin her. Just wear her down." }
      ] }
    ] }, { set: "c3.b.1" }, { set: "c3.barnaby.advised" }],
    "c3.barnaby2": [{ say: "barnaby", text: "Ebb\u2019s got the bell. Go and ask him." }, { unset: "c3.b.1" }],
    "c3.hester.supper.twice": [{ say: "hester", text: "Go away. I\u2019m being banned.", mood: 1 }],
    "c3.hester.supper": [{ say: "hester", text: "Ebb says I\u2019m banned from the big race till I\u2019m twelve. That\u2019s a compliment.", mood: 1 }],
    "c3.hester.scared.twice": [{ say: "hester", text: "Go away. I\u2019m being banned.", mood: 1 }],
    "c3.hester.scared": [{ say: "hester", text: "Scared. SCARED. Somebody write it down.", mood: 1 }, { say: "hester", text: "Ebb says I\u2019m banned from the big race till I\u2019m twelve. That\u2019s a compliment.", mood: 1 }],
    "c3.bracken.supper.twice": [{ narrate: "Bracken thumps her tail once and doesn\u2019t move her paw." }],
    "c3.bracken.supper.lost.twice": [{ narrate: "Bracken thumps her tail once. Your pets stay where they are." }],
    "c3.bracken.supper.lost": [{ narrate: "Bracken is lying by Barnaby with one paw on his boot, very pleased with herself. Your pets are keeping to the far side of the green." }],
    "c3.bracken.supper": [{ narrate: "Bracken is lying by Barnaby with one paw on his boot. She\u2019s forgiven him for the trial. He hasn\u2019t forgiven her." }],
    "c3.barnaby.supper.twice": [{ narrate: "Barnaby is still looking at the grass. Bracken\u2019s paw is still on his boot." }],
    "c3.barnaby.supper": [{ say: "barnaby", text: "Halden\u2019s in the spring." }, { narrate: "He says it to the grass, as if it might change its mind." }],
    "c3.tusker.supper.twice": [{ say: "tusker", text: "Twenty, son. Sit down. Have some cheese before Mags counts it.", mood: 1 }],
    "c3.tusker.supper": [{ say: "tusker", text: "Twenty. TWENTY. Bess, a round for the whole green. On my tab.", mood: 1 }, { say: "bess", text: "On your wife\u2019s." }],
    "c3.gate.packet": [{ narrate: "Marjoram\u2019s waiting for you in the barn. She wants a word first." }, { back: true }],
    "c3.marjoram.supper.twice": [{ say: "marjoram", text: "Eat. I\u2019m watching.", mood: 1 }],
    "c3.marjoram.supper": [{ set: "c3.supper" }, { say: "marjoram", text: "Eat something. Then home, and bed.", mood: 1 }, { narrate: "She doesn\u2019t look up the lane toward the farm, where the bike is. She doesn\u2019t look very carefully." }],
    "c3.marjoram.bike": [{ say: "marjoram", text: "Go on. The supper\u2019s on the green. I\u2019ll be down.", mood: 1 }],
    "c3.nettle.fair": [{ narrate: "Nettle has started on the bunting, one flag at a time, in order." }],
    "c3.nettle.fair.twice": [{ narrate: "Nettle has got to the yellow ones. She prefers the yellow ones." }],
    "c3.nettle.supper": [{ narrate: "Nettle has the cheese rind. Nobody is going to take it off her, and nobody has tried." }],
    "c3.nettle.supper.twice": [{ narrate: "Nettle is looking at the rest of the cheese." }],
    "c4.wall": [{ narrate: "Hob\u2019s wall. Nobody\u2019s leaning on it." }],
    "c3.dot.fair": [{ say: "dot", text: "Fair bread. I said not before six, and Hob was on the step at five." }],
    "c3.dot.fair.twice": [{ say: "dot", text: "After the race. If your brother wins it. He always wins it." }],
    "c3.bess.fair": [{ say: "bess", text: "Tab opens at noon. Your father\u2019s been stood by the door since eleven.", mood: 0 }],
    "c3.bess.fair.twice": [{ say: "bess", text: "Not yet. Not for him either." }],
    "c3.ottery.fair": [{ say: "ottery", text: "Loin. My hedge is still standing. Past the school and round, and keep it that way." }],
    "c3.ottery.fair.twice": [{ say: "ottery", text: "The other way. Your other way." }],
    "c3.tam.fair": [{ say: "tam", text: "We\u2019re racing! In the big one! Tibb\u2019s minding me!" }, { narrate: "Tam is not entered." }],
    "c3.tam.fair.twice": [{ say: "tam", text: "Don\u2019t tell Ebb!" }],
    "c3.nettle.twice": [{ narrate: "Nettle has finished the hat. She is looking at your ears." }],
    "c3.nettle": [{ narrate: "Nettle, Ottery\u2019s goat, is eating a hat. It isn\u2019t her hat." }],
    "c3.cheese.won": [{ narrate: "The cheese, on the family\u2019s stall for the supper. Tusker has cut it already. Mags hasn\u2019t forgiven him." }],
    "c3.window": [{ narrate: "A window. Somebody\u2019s cat watches you through it, and doesn\u2019t blink first." }],
    "c3.window.evening": [{ narrate: "A window with a candle in it. Somebody\u2019s cat watches you through it." }],
    "c3.stove.evening": [{ narrate: "Cold. Nobody cooked tonight. The whole village is eating off Mags\u2019s trestles." }],
    "c3.boots.evening": [{ narrate: "Three pairs of race shoes, kicked off in a hurry: Barnaby\u2019s, Hester\u2019s, and Tusker\u2019s, who only rode as far as the hill. They all went down to the supper in their boots." }],
    "c3.boots.morning": [{ narrate: "Five pairs of boots, laced and lined up. Nobody\u2019s going anywhere until Barnaby\u2019s said it." }],
    "c3.boots.out": [{ narrate: "Your boots, on their own by the door. Everyone else\u2019s went out of it shouting." }],
    "c3.stove.left": [{ narrate: "Porridge, left to go cold. Marjoram went to the Fair without guarding it. That has never happened." }],
    "c3.lantern": [{ narrate: "Mags\u2019s lanterns. One of them has a moth in it that has been there since the last Fair." }],
    "c3.window.house": [{ narrate: "Out of the window: the yard going gold, and lanterns down on the green." }],
    "c3.door.notyet": [{ say: "marjoram", text: "Sit down. Your brother\u2019s got something to say. Let him say it.", mood: 0 }, { back: true }],
    "c3.bike.packet": [{ narrate: "The crate. The mouse is asleep on something flat and tied with string. Don\u2019t open it." }],
    "c3.door.5": [{ narrate: "The bakery. Shut. It smells of tomorrow." }],
    "c3.door.5.fair": [{ narrate: "The bakery. Shut: Dot\u2019s out on the green selling the Fair bread, and the oven\u2019s still warm." }],
    "c3.door.5.supper": [{ narrate: "The bakery. Shut, and the oven\u2019s gone cold. Dot sold the last of the Fair bread hours ago." }],
    "c3.door.12": [{ narrate: "The Wheel and Plough. Shut, which means Bess is out here somewhere taking money." }],
    "c3.door.20": [{ narrate: "The school. Shut for the summer, and Miss Ottery\u2019s not sorry." }],
    "c3.wall": [{ narrate: "Hob\u2019s wall. It\u2019s worn to his shape." }],
    "c3.startline": [{ narrate: "The start line, chalked across the road. Gaffer Pell has rubbed it out twice to move it nearer the finish." }],
    "c2.stall": [{ narrate: "Stalls going up for the Fair, the day after tomorrow. Somebody has hung one flag and gone home." }],
    "c2.stall.eve": [{ narrate: "Stalls for the Fair, tomorrow. Still the one flag. The bunting goes up at dawn, Mags says, or heads roll." }],
    "c2.mags.twice": [{ say: "mags", text: "Don\u2019t look at me like that. It\u2019s a cheese, not a secret." }],
    "c2.mags": [{ say: "mags", text: "The cheese is in the cellar. Turning. Nobody goes in the cellar." }],
    "c2.hob.twice": [{ narrate: "Hob is still leaning on the wall. Still practising." }],
    "c2.hob": [{ say: "hob", text: "Practising." }, { narrate: "Practising what, he doesn\u2019t say. He\u2019s leaning on the wall." }],
    "c2.hob.eve.twice": [{ say: "hob", text: "Shh. Resting it." }],
    "c2.hob.eve": [{ say: "hob", text: "Tomorrow. Big day. I\u2019ve been resting my voice.", mood: 0 }],
    "c2.dot.eve.twice": [{ say: "dot", text: "Six. Not before. I mean it." }],
    "c2.dot.eve": [{ say: "dot", text: "Fair bread tomorrow. Don\u2019t come before six. Don\u2019t come at six either." }],
    "c2.bess.eve.twice": [{ say: "bess", text: "Opens at noon. Shut by one, I\u2019d say." }],
    "c2.bess.eve": [{ say: "bess", text: "Fair\u2019s tomorrow. Your father\u2019s tab opens at noon and shuts when your mother finds out." }],
    "c2.ottery.eve.twice": [{ say: "ottery", text: "That hedge. You know the one. It knows you." }],
    "c2.ottery.eve": [{ say: "ottery", text: "Loin. Mind my hedge tomorrow. You know the one." }],
    "c2.tam.eve.twice": [{ say: "tam", text: "Don\u2019t tell Mum!" }],
    "c2.tam.eve": [{ say: "tam", text: "We\u2019re racing tomorrow! We\u2019re not allowed! We\u2019re racing anyway!" }],
    "c3.dot.supper.twice": [{ say: "dot", text: "Six. He had six. I counted." }],
    "c3.dot.supper": [{ say: "dot", text: "Fair bread\u2019s all gone. Hob had six. He says he didn\u2019t." }],
    "c3.bess.supper.twice": [{ say: "bess", text: "Twenty-one rounds now, if you count the one he\u2019s buying.", mood: 0 }],
    "c3.bess.supper": [{ say: "bess", text: "Twenty years. Your father\u2019s drinking to every one of them.", mood: 0 }],
    "c3.ottery.supper.twice": [{ say: "ottery", text: "Straight back. Like on the hill. Good." }],
    "c3.ottery.supper": [{ say: "ottery", text: "Loin. You sat up straight on that hill. I saw." }],
    "c3.tam.supper.twice": [{ narrate: "Tam is picking cheese out of Tibb\u2019s ear. Tibb is allowing it." }],
    "c3.tam.supper": [{ say: "tam", text: "We didn\u2019t touch the cheese!" }, { narrate: "There\u2019s cheese on both of them, and in their ears." }],
    "c4.stall": [{ narrate: "The stalls from the Fair. Nobody got round to taking them down, and since midsummer nobody has had the heart to." }],
    "c4.cheese.stall": [{ narrate: "Mags\u2019s stall, shut since the Fair. The cloth\u2019s still on it, and the round mark where the cheese was. Nobody has taken it in." }],
    "c3.hob.after.twice": [{ say: "hob", text: "I\u2019ll be hoarse till Tuesday. Worth it." }],
    "c3.hob.after": [{ say: "hob", text: "Told you. Told you to pedal. You pedalled." }],
    "c4.mags": [{ say: "mags", text: "..." }, { narrate: "Mags Tolley has shut her stall and doesn\u2019t say anything else. There won\u2019t be a cheese next year. Nobody needs telling." }],
    "c4.dot": [{ narrate: "Dot Ferris puts a loaf in your hands and doesn\u2019t say anything, and goes back in." }, { walk: "dot", to: [[5, 4]], path: ["up"], off: true }, { set: "c4.dot.loaf" }],
    "c4.mags.twice": [{ narrate: "Mags doesn\u2019t look up." }],
    "c4.bess.twice": [{ narrate: "Bess still has one hand on her apron pocket, over the tab." }],
    "c4.ottery.twice": [{ narrate: "Miss Ottery is still looking at you. She nods, once." }],
    "c4.tam.twice": [{ narrate: "Tam and Tibb are still holding hands." }],
    "c4.tibb.twice": [{ narrate: "Tibb hasn\u2019t let go of Tam\u2019s sleeve." }],
    "c4.bess": [{ narrate: "Bess has taken Tusker\u2019s tab off the wall. She folds it up and puts it in her apron." }],
    "c4.ottery": [{ say: "ottery", text: "Loin." }, { narrate: "She doesn\u2019t tell you to sit down. She doesn\u2019t say anything else at all." }],
    "c4.tam": [{ narrate: "Tam and Tibb are standing together on the grass, not chasing anything. When you pass, one of them holds the other\u2019s hand." }],
    "c4.green.window": [{ narrate: "The curtain twitches, and falls back." }],
    "c4.green.door": [{ narrate: "Shut. Everything in Lowfield is shut this week." }],
    "c3.pell.twice": [{ say: "pell", text: "I know I said it last year. This year I\u2019ve moved the line." }],
    "c3.pell": [{ say: "pell", text: "This is my year." }],
    "c3.hob.twice": [{ say: "hob", text: "PEDAL!" }, { narrate: "You aren\u2019t on a bike. He\u2019s warming up." }],
    "c3.hob": [{ say: "hob", text: "Pedal, you pudding!" }, { narrate: "Hob Danter has never once been on a bike." }],
    "c3.lark.twice": [{ say: "lark", text: "She does. Watch her at the start. She goes on the B of the bell." }],
    "c3.lark": [{ say: "lark", text: "Hester cheats. Everyone knows." }],
    "c3.dot.twice": [{ say: "dot", text: "Still warm. Still not for you." }],
    "c3.dot": [{ say: "dot", text: "If it\u2019s warm, it\u2019s not for you." }],
    "c3.bess.twice": [{ say: "bess", text: "Still no." }],
    "c3.bess": [{ say: "bess", text: "Tusker\u2019s tab? Ask his wife." }],
    "c3.ottery.twice": [{ say: "ottery", text: "The other way. Your other way." }],
    "c3.ottery": [{ say: "ottery", text: "Loin. Sit down. No, the other way." }],
    "c3.tam.twice": [{ say: "tam", text: "We STILL didn\u2019t!" }],
    "c3.tam": [{ say: "tam", text: "We didn\u2019t!" }, { narrate: "Somewhere behind them, a hen screams." }],
    "c3.tibb.twice": [{ say: "tibb", text: "I\u2019m still watching." }],
    "c3.tibb": [{ say: "tibb", text: "Tam did. I watched." }, { narrate: "Tam, from behind a stall: \u201CTIBB.\u201D" }],
    "c3.tibb.fair.twice": [{ say: "tibb", text: "Somebody has to mind Tam. It\u2019s always me." }],
    "c3.tibb.fair": [{ say: "tibb", text: "I\u2019m not racing. I\u2019m minding Tam. Tam\u2019s racing.", mood: 1 }, { narrate: "Tam is not entered either." }],
    "c2.tibb.eve.twice": [{ say: "tibb", text: "...and also anyway." }],
    "c2.tibb.eve": [{ say: "tibb", text: "...anyway. That\u2019s what Tam means." }],
    "c3.tibb.supper.twice": [{ say: "tibb", text: "Don\u2019t tell Mags." }],
    "c3.tibb.supper": [{ say: "tibb", text: "It was Tam\u2019s idea. The cheese. And the ears." }],
    "c4.tibb": [{ narrate: "Tibb doesn\u2019t finish anyone\u2019s sentences today. She holds on to Tam\u2019s sleeve and watches you go by." }],
    "c3.mags.twice": [{ say: "mags", text: "Off you go. Nobody minds a cheese like I mind a cheese." }],
    "c3.mags": [{ say: "mags", text: "Nineteen years. It\u2019s a good cheese." }],
    "c3.mags.after.twice": [{ say: "mags", text: "Go and eat something. Not the cheese." }],
    "c3.mags.after": [{ say: "mags", text: "Twenty years. It\u2019ll be a better cheese next year. You\u2019ll see." }],
    "c3.cheese": [{ narrate: "The cheese. The size of a cartwheel. Nobody is allowed to touch it. Tam and Tibb have touched it." }],
    "c3.cheese.after": [{ narrate: "Where the cheese was there\u2019s a round mark on the cloth, and some crumbs, and Tam and Tibb." }],
    "c3.stall": [{ narrate: "Honey from Nan Briar\u2019s bees, flour from the mill, and a raffle nobody has ever seen drawn." }],
    "c3.hester.twice": [{ say: "hester", text: "Stop talking to me. I\u2019m saving my legs.", mood: 2 }],
    "c3.hester": [{ say: "hester", text: "The CHILDREN\u2019S start. I\u2019m going to win it by so much they have to change the rules.", mood: 2 }],
    "c3.tusker.twice": [{ say: "tusker", text: "Go on, get to the line. Ebb won\u2019t ring it for me.", mood: 1 }],
    "c3.tusker": [{ say: "tusker", text: "Nineteen years, son. First me, then your brother. Don\u2019t you dare be the one who loses it.", mood: 1 }, { say: "tusker", text: "Unless it\u2019s to Barnaby. That\u2019s allowed." }]
  };

  // ../CrankHog/src/core/campaign/world/chapter4.ts
  var T5 = (art, walk) => ({ art, walk });
  var ALIVE = ["c4", "!c4.dawn"];
  var NIGHT_RIDERS = ["c4.lights", "!c4.dawn"];
  var AFTER = ["c4.dawn", "!c4.road"];
  var RIDERS = [
    [3, 11, "right"],
    [5, 11, "right"],
    [7, 11, "right"],
    [15, 11, "left"],
    [17, 11, "left"],
    [19, 11, "left"],
    [8, 13, "right"],
    [10, 13, "up"],
    [12, 13, "up"],
    [14, 13, "up"],
    [16, 13, "left"]
  ];
  var LEADER_BIKE = [12, 11];
  var barnNight = new Painter(24, 23, "g").rect(0, 0, 24, 12, ":").rect(0, 0, 24, 2, "P").rect(0, 0, 1, 12, "P").rect(23, 0, 1, 12, "P").rect(0, 11, 24, 1, "P").rect(11, 11, 2, 1, "O").rect(1, 2, 3, 2, "Y").set(5, 1, "l").rect(2, 1, 2, 1, "N").rect(17, 2, 3, 1, "E").rect(1, 9, 2, 1, "Z").rect(8, 12, 9, 4, "p").rect(2, 13, 7, 2, "p").rect(2, 15, 2, 8, "p").rect(5, 17, 19, 1, "h").rect(12, 17, 2, 1, "p").rect(17, 19, 7, 2, "~").rect(13, 20, 6, 2, "~").rect(10, 21, 5, 2, "~").rect(14, 22, 10, 1, "~");
  var BARN_NIGHT = {
    id: "lowfield.barn.night",
    name: "The barn",
    indoors: true,
    rows: barnNight.rows(),
    legend: {
      P: T5("plank", false),
      ":": T5("straw", true),
      Y: T5("hay", false),
      l: T5("ladder", false),
      N: T5("rack", false),
      E: T5("bench", false),
      Z: T5("sacks", false),
      O: T5("barndoorin", true),
      g: T5("grass", true),
      p: T5("path", true),
      h: T5("hedge", false),
      "~": T5("water", false)
    },
    // out of the door into the yard, should anyone ever stand here outside the night
    warps: [
      { x: 11, y: 11, to: { map: "lowfield.yard", x: 5, y: 6, dir: "down" } },
      { x: 12, y: 11, to: { map: "lowfield.yard", x: 6, y: 6, dir: "down" } }
    ],
    npcs: []
  };
  var AT_POST = { map: BARN_NIGHT.id, x: 12, y: 6, dir: "down" };
  var SHORT_NIGHT = [
    { closeup: "loin", mood: 2 },
    { narrate: "Everyone in Lowfield knows what the tub is for. And the hooks in the barn roof, and the block, and the long knives on the rack by the door that come down once a year in autumn." },
    { closeup: "loin", mood: 2 },
    { narrate: "He starts screaming before anyone has touched him. A rider hits him in the mouth with a glove full of something hard, and he stops." },
    { closeup: "loin.hurt", mood: 2 },
    { narrate: "They tie him to the post in the middle of the barn, under the hooks, facing the door. They break two of his ribs so he won\u2019t pull at the rope." },
    { narrate: "A rider stands behind him with a fist in the bristles at the back of his neck, holding his head up. They tell him he\u2019s going to watch." },
    { narrate: "The leader pulls up a stool, sits down in front of him, and asks him where his mother keeps her papers." },
    { closeup: "loin.hurt", mood: 2 },
    { say: "loin", text: "I don\u2019t know. I don\u2019t know. I don\u2019t know what you mean.", mood: 2 },
    { say: "leader", text: "That\u2019s a shame.", mood: 2 },
    { narrate: "He nods to someone behind him." },
    { narrate: "Tusker. They take him first because he fights. Four of them drag him in, and he breaks one rider\u2019s arm on the way to the block, and laughs about it, bleeding." },
    { say: "tusker", text: "Look at me, son. Not at them. Look at me.", mood: 2 },
    { closeup: "loin.hurt", mood: 2 },
    { narrate: "Loin does." },
    { say: "tusker", text: "That bend at the bottom of the lane. You\u2019re the best of the three of them down it, did you know that? I never said. You\u2019re the best\u2026", mood: 0 },
    { narrate: "He means to finish the sentence. He doesn\u2019t." },
    { narrate: "They hang him from the first hook." },
    { narrate: "The sound the knife makes is a sound Loin has heard every autumn of his life, from the other side of the barn wall. He will never stop hearing it." },
    // the hours after are a scene of their own, and so is Barnaby at the end: a reload late in the night comes back to
    // the nearest, not to the riders' arrival
    { run: "c4.night.hours" }
  ];
  var FULL_NIGHT = [
    { checkpoint: true },
    { fade: "out" },
    { warp: AT_POST },
    { stage: "c4.barn" },
    { fade: "in" },
    { act: "barn.in" },
    { narrate: "Everyone in Lowfield knows what the tub is for. And the hooks in the barn roof, and the block, and the long knives on the rack by the door that come down once a year in autumn." },
    { act: "loin.punched" },
    { narrate: "He starts screaming before anyone has touched him. A rider hits him in the mouth with a glove full of something hard, and he stops." },
    { act: "loin.tied" },
    { narrate: "They tie him to the post in the middle of the barn, under the hooks, facing the door. They break two of his ribs so he won\u2019t pull at the rope." },
    { act: "loin.held" },
    { narrate: "A rider stands behind him with a fist in the bristles at the back of his neck, holding his head up. They tell him he\u2019s going to watch." },
    { act: "stool" },
    { narrate: "The leader pulls up a stool, sits down in front of him, and asks him where his mother keeps her papers." },
    { say: "loin", text: "I don\u2019t know. I don\u2019t know. I don\u2019t know what you mean.", mood: 2 },
    { say: "leader", text: "That\u2019s a shame.", mood: 2 },
    { act: "nod" },
    { narrate: "He nods to someone behind him." },
    { run: "c4.night.tusker" }
  ];
  var FULL_TUSKER = [
    { checkpoint: true },
    { warp: AT_POST },
    { stage: "c4.barn", at: "nod" },
    { act: "tusker.in" },
    { narrate: "Tusker. They take him first because he fights. Four of them drag him in, and he breaks one rider\u2019s arm on the way to the block, and laughs about it, bleeding." },
    { act: "tusker.block" },
    { say: "tusker", text: "Look at me, son. Not at them. Look at me.", mood: 2 },
    { act: "loin.looks" },
    { narrate: "Loin does." },
    { say: "tusker", text: "That bend at the bottom of the lane. You\u2019re the best of the three of them down it, did you know that? I never said. You\u2019re the best\u2026", mood: 0 },
    { act: "tusker.cut" },
    { narrate: "He means to finish the sentence. He doesn\u2019t." },
    { act: "tusker.hook" },
    { narrate: "They hang him from the first hook." },
    { act: "tusker.open" },
    { narrate: "The sound the knife makes is a sound Loin has heard every autumn of his life, from the other side of the barn wall. He will never stop hearing it." },
    { run: "c4.night.hours" }
  ];
  var NIGHT3 = [{ if: ["c4.full"], then: [{ run: "c4.night.barn" }], else: SHORT_NIGHT }];
  var SHORT_HOURS = [
    { closeup: "loin.hurt", mood: 2 },
    { narrate: "Every hour after that the leader comes back to the stool and takes his gloves off, one finger at a time." },
    { say: "leader", text: "Where is the receipt?", mood: 0 },
    { closeup: "loin.hurt", mood: 2 },
    { say: "loin", text: "I\u2019ll find it. I\u2019ll get it. Please. Fucking please. I don\u2019t know what it is. I swear on my dad. I swear on him.", mood: 2 },
    { narrate: "His father is hanging behind the leader\u2019s head. The leader listens to all of it, as if it\u2019s interesting, and nods. They bring someone else in." },
    { narrate: "Marjoram. She walks in. She won\u2019t be dragged. She doesn\u2019t beg and she doesn\u2019t cry and she doesn\u2019t say a word to them." },
    { narrate: "She looks at Loin the whole time, steady, the way she looked at him when he was small and had fallen off the bike and was deciding whether to cry." },
    { narrate: "She never once looks at the crate on the back of the bike against the barn." },
    { say: "leader", text: "Where is the receipt, Mrs Lowfield?", mood: 0 },
    { narrate: "She spits in the eye-slit of his mask." },
    { narrate: "They put her in the tub." },
    { narrate: "Hester gets out of the house through the scullery window and runs for the bridge, for Old Coyle, in her nightdress, barefoot, the way she ran in every race she ever lost." },
    { closeup: "loin.hurt", mood: 2 },
    { narrate: "A rider goes out of the yard after her on his bike. Loin hears it go down the lane, and the bend at the bottom, and a short sound he will spend the rest of his life telling himself was the bike going into the hedge." },
    { narrate: "Later he hears it come back up the lane, slowly, alone." },
    { narrate: "The rider hangs something small on the last hook without a word." },
    { closeup: "loin.hurt", mood: 2 },
    { say: "leader", text: "That was untidy.", mood: 0 }
  ];
  var FULL_HOURS = [
    { warp: AT_POST },
    { stage: "c4.barn", at: "tusker.open" },
    { act: "hours" },
    { narrate: "Every hour after that the leader comes back to the stool and takes his gloves off, one finger at a time." },
    { say: "leader", text: "Where is the receipt?", mood: 0 },
    { act: "loin.begs" },
    { say: "loin", text: "I\u2019ll find it. I\u2019ll get it. Please. Fucking please. I don\u2019t know what it is. I swear on my dad. I swear on him.", mood: 2 },
    { act: "leader.listens" },
    { narrate: "His father is hanging behind the leader\u2019s head. The leader listens to all of it, as if it\u2019s interesting, and nods. They bring someone else in." },
    { act: "marjoram.in" },
    { narrate: "Marjoram. She walks in. She won\u2019t be dragged. She doesn\u2019t beg and she doesn\u2019t cry and she doesn\u2019t say a word to them." },
    { act: "marjoram.looks" },
    { narrate: "She looks at Loin the whole time, steady, the way she looked at him when he was small and had fallen off the bike and was deciding whether to cry." },
    { act: "crate.door" },
    { narrate: "She never once looks at the crate on the back of the bike against the barn." },
    { act: "leader.asks" },
    { say: "leader", text: "Where is the receipt, Mrs Lowfield?", mood: 0 },
    { act: "marjoram.spits" },
    { narrate: "She spits in the eye-slit of his mask." },
    // her held under in the tub, the steam off it, then what's left of her lifted out and hung
    { act: "marjoram.tub" },
    { narrate: "They put her in the tub." },
    { act: "marjoram.hook" },
    { narrate: "They lift her out of the tub and hang her on the next hook, beside him." },
    { run: "c4.night.hester" }
  ];
  var FULL_HESTER = [
    { warp: AT_POST },
    { stage: "c4.barn", at: "marjoram.hook" },
    { still: "c4.hester" },
    { wait: 1.2 },
    { narrate: "Hester gets out of the house through the scullery window and runs for the bridge, for Old Coyle, in her nightdress, barefoot, the way she ran in every race she ever lost." },
    { still: null },
    { act: "rider.after" },
    { narrate: "A rider goes out of the yard after her on his bike. Loin hears it go down the lane, and the bend at the bottom, and a short sound he will spend the rest of his life telling himself was the bike going into the hedge." },
    { act: "lamp.back" },
    { narrate: "Later he hears it come back up the lane, slowly, alone." },
    { act: "lamp.hook" },
    { narrate: "The rider hangs something small on the last hook without a word." },
    { act: "untidy" },
    { say: "leader", text: "That was untidy.", mood: 0 }
  ];
  var NIGHT_HOURS = [
    { checkpoint: true },
    // the full version goes on through Hester's checkpoint, which goes on to Barnaby's; the shorter straight to Barnaby
    { if: ["c4.full"], then: FULL_HOURS, else: [...SHORT_HOURS, { run: "c4.night.barnaby" }] }
  ];
  var NIGHT_HESTER = [
    { checkpoint: true },
    { if: ["c4.full"], then: FULL_HESTER },
    { run: "c4.night.barnaby" }
  ];
  var SHORT_BARNABY = [
    { closeup: "loin.hurt", mood: 2 },
    { narrate: "Barnaby. They save him for the end because he\u2019s the strongest. They\u2019ve had him tied in the yard all night, listening." },
    { narrate: "Near dawn he gets his hands free on the edge of the plough, and kills one of them with it, a rider who never gets up again." },
    { narrate: "Then he fights the rest of them all the way down the yard and across the field to the river, roaring Loin\u2019s name." },
    { narrate: "Four of them hold him under at the bend. It takes a long time. Loin can see it through the barn door, past his father, and the rider holding his head makes sure he does." },
    { narrate: "The current takes Barnaby round the bend." },
    { say: "leader", text: "The river can have what\u2019s left.", mood: 0 },
    { narrate: "In the grey light the leader comes back into the barn one last time. He takes an iron from the forge, white at the tip, and presses it into Loin\u2019s shoulder, and holds it there while Loin screams himself hoarse." },
    { closeup: "loin.branded", mood: 2 },
    { narrate: "The Hogfather\u2019s mark. So that everyone who ever sees it will know who did this." },
    { narrate: "Then he crouches in front of the post, and wipes Loin\u2019s face with his own handkerchief, and tells him he\u2019s going to live, because someone has to tell the valley what the Family does." },
    { say: "leader", text: "Tell them everything. Leave nothing out.", mood: 1 },
    { say: "leader", text: "I\u2019ll know if you do.", mood: 1 }
  ];
  var FULL_BARNABY = [
    { warp: AT_POST },
    { stage: "c4.barn", at: "untidy" },
    { act: "barnaby.yard" },
    { narrate: "Barnaby. They save him for the end because he\u2019s the strongest. They\u2019ve had him tied in the yard all night, listening." },
    { act: "barnaby.free" },
    { narrate: "Near dawn he gets his hands free on the edge of the plough, and kills one of them with it, a rider who never gets up again." },
    // round 23: the run to the river is an act of its own, under its own line
    { act: "barnaby.fights" },
    { narrate: "Then he fights the rest of them all the way down the yard and across the field to the river, roaring Loin\u2019s name." },
    { act: "barnaby.river" },
    { narrate: "Four of them hold him under at the bend. It takes a long time. Loin can see it through the barn door, past his father, and the rider holding his head makes sure he does." },
    { act: "river.after" },
    { narrate: "The current takes Barnaby round the bend." },
    { say: "leader", text: "The river can have what\u2019s left.", mood: 0 },
    { run: "c4.night.iron" }
  ];
  var NIGHT_IRON = [
    { checkpoint: true },
    { warp: AT_POST },
    { stage: "c4.barn", at: "river.after" },
    { act: "iron" },
    { narrate: "In the grey light the leader comes back into the barn one last time. He takes an iron from the forge, white at the tip, and presses it into Loin\u2019s shoulder, and holds it there while Loin screams himself hoarse." },
    { act: "branded" },
    { narrate: "The Hogfather\u2019s mark. So that everyone who ever sees it will know who did this." },
    { act: "handkerchief" },
    { narrate: "Then he crouches in front of the post, and wipes Loin\u2019s face with his own handkerchief, and tells him he\u2019s going to live, because someone has to tell the valley what the Family does." },
    { say: "leader", text: "Tell them everything. Leave nothing out.", mood: 1 },
    { say: "leader", text: "I\u2019ll know if you do.", mood: 1 },
    { run: "c4.night.end" }
  ];
  var NIGHT_BARNABY = [
    { checkpoint: true },
    // the night's last lines and the morning are scenes of their own: a reload late in the night comes back here, not
    // to the riders' arrival (the full version through the iron's checkpoint, which goes on to the end)
    { if: ["c4.full"], then: FULL_BARNABY, else: [...SHORT_BARNABY, { run: "c4.night.end" }] }
  ];
  var NIGHT_END = [
    { checkpoint: true },
    { if: ["c4.full"], then: [
      { warp: AT_POST },
      { stage: "c4.barn", at: "handkerchief" },
      { act: "riders.go" },
      { narrate: "He puts his gloves back on, one finger at a time, and they ride away down the lane in no hurry at all, and the sun comes up on the farm." },
      { act: "crate" },
      { narrate: "They never looked in the crate." }
    ], else: [
      { closeup: "loin.branded", mood: 2 },
      { narrate: "He puts his gloves back on, one finger at a time, and they ride away down the lane in no hurry at all, and the sun comes up on the farm." },
      { narrate: "They never looked in the crate." }
    ] },
    { run: "c4.dawn" }
  ];
  var DAWN = [
    { checkpoint: true },
    // his face fades with the night, and the yard never shows in between
    { fade: "out" },
    { closeup: null },
    { stage: null },
    { still: null },
    { unset: "night" },
    { set: "c4.dawn" },
    // (round 23) them under the sheet from the line, and Loin sat beside them, till Coyle's cart takes them
    { set: "c4.dawn.sheet" },
    // told over the dark, before the farm comes back
    { narrate: "Old Coyle finds Loin in the morning." },
    { narrate: "Loin\u2019s got himself off the post somehow, ribs and all, and he\u2019s taken them down off the hooks, one at a time, all of them, which takes him most of the morning. He\u2019s sitting in the yard with them under a sheet from the line." },
    { narrate: "Coyle is sick in the hedge. Then he goes and gets a cart." },
    { warp: { map: "lowfield.yard", x: 12, y: 9, dir: "right" } },
    { fade: "in" },
    // (round 24) the yard comes up on Loin and the sheet, framed clear of the box, before the camera goes to Bracken
    { narrate: "He sits beside them in the grass with one hand on the sheet, and doesn\u2019t move." },
    { camera: "bracken.after" },
    { narrate: "Bracken lay across the barn door all night. They stepped over her. She hasn\u2019t let anyone near Barnaby\u2019s bench since." },
    { camera: null },
    { narrate: "Pip came back from the loft at first light and sat on the last hook in the barn, where Hester had been, and wouldn\u2019t come down. Then, when Loin went out to the yard, she wouldn\u2019t leave him." },
    // the cart's been: the sheet goes back on the line over the dark
    { fade: "out" },
    { unset: "c4.dawn.sheet" },
    { narrate: "The village buries them in the top field. Four graves, one with nobody in it. Loin doesn\u2019t speak at the funeral. He doesn\u2019t speak to anyone for a week." },
    { fade: "in" }
  ];
  var CHAPTER4_ADDS = {
    "lowfield.house": {
      things: [
        ...[1, 2].map((y) => ({ x: 1, y, talk: [
          { when: ["c3.packet", "!c4"], script: "c4.warn" },
          { when: ["c4.jumper.told", "!c4.jumper", ...ALIVE], script: "c4.jumper" },
          { when: ALIVE, script: "c4.bed" },
          { when: ["c4.dawn"], script: "c4.bed.after" }
        ] })),
        // the shortest night: everyone out in the yard
        ...[10, 11].map((x) => ({ x, y: 1, talk: [{ when: ALIVE, script: "c4.stove.night" }] })),
        ...[8, 9].map((x) => ({ x, y: 9, talk: [{ when: ALIVE, script: "c4.boots.night" }] })),
        ...[1, 2].map((y) => ({ x: 17, y, talk: [{ when: ALIVE, script: "c4.barnabybed.night" }] })),
        ...[8, 9].map((y) => ({ x: 1, y, talk: [{ when: ALIVE, script: "c4.hesterbed.night" }] })),
        ...[4, 10, 15].map((x) => ({ x, y: 0, talk: [{ when: ALIVE, script: "c4.window.night" }] })),
        // the morning after: the house as it was left
        ...[[10, 1], [11, 1]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.stove" }] })),
        ...[[7, 1], [8, 1]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.dresser" }] })),
        ...[8, 9].map((y) => ({ x: 1, y, talk: [{ when: ["c4.dawn"], script: "c4.hesterbed" }] })),
        ...[1, 2].map((y) => ({ x: 17, y, talk: [{ when: ["c4.dawn"], script: "c4.barnabybed" }] })),
        { x: 15, y: 4, talk: [{ when: ["c4.dawn"], script: "c4.chair" }] },
        ...[[6, 4], [7, 4], [8, 4], [6, 5], [7, 5], [8, 5]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c4.dawn"], script: "c4.table" }] })),
        ...[8, 9].map((x) => ({ x, y: 9, talk: [{ when: ["c4.dawn"], script: "c4.boots" }] })),
        ...[4, 10, 15].map((x) => ({ x, y: 0, talk: [{ when: ["c4.dawn"], script: "c4.window" }] }))
      ],
      hide: { tusker: ["!c4"], marjoram: ["!c4"] }
    },
    "lowfield.yard": {
      hide: { bracken: ["!c4"] },
      npcs: [
        { id: "tusker.mid", who: "tusker", x: 11, y: 8, dir: "right", when: ALIVE, talk: [{ when: ["c4.tusker.asked"], script: "c4.tusker.again" }, { script: "c4.tusker" }] },
        { id: "marjoram.mid", who: "marjoram", x: 13, y: 7, dir: "down", when: [...ALIVE, "!c4.hester.in"], talk: [{ when: ["c4.jumper", "!c4.m.jumper"], script: "c4.marjoram.jumper" }, { when: ["c4.m.1"], script: "c4.marjoram.2" }, { script: "c4.marjoram" }] },
        // back from carrying Hester in, beside Tusker's chair, for the night
        { id: "marjoram.night", who: "marjoram", x: 10, y: 8, dir: "right", when: ["c4.hester.in", "!c4.dawn"], talk: [{ script: "c4.nothing" }] },
        { id: "barnaby.mid", who: "barnaby", x: 14, y: 9, dir: "left", when: ALIVE, talk: [{ when: ["c4.b.1"], script: "c4.barnaby.2" }, { script: "c4.barnaby" }] },
        // asleep against Barnaby, lying on her own tile with her head on his arm, until Marjoram carries her in
        { id: "hester.mid", who: "hester", x: 15, y: 9, dir: "left", when: ["c4", "!c4"], talk: [{ script: "c4.hester" }] },
        { id: "hester.asleep", who: "hester.asleep", x: 15, y: 9, dir: "left", when: ["c4", "!c4.lights", "!c4.hester.in"], talk: [{ when: ["c4.h.1"], script: "c4.hester.2" }, { script: "c4.hester" }] },
        // twelve riders: the leader, who comes in astride his bike and gets off it to its left, and eleven more on
        // theirs (RIDERS), staggered so nobody stands in the tile under another (the sprites are taller than a tile)
        { id: "leader", who: "leader", x: LEADER_BIKE[0], y: LEADER_BIKE[1], dir: "up", when: NIGHT_RIDERS, talk: [{ script: "c4.nothing" }] },
        ...RIDERS.map(([x, y, dir], i) => ({ id: `rider.${i}`, who: "rider", x, y, dir, when: NIGHT_RIDERS, talk: [{ script: "c4.nothing" }] })),
        { id: "coyle.after", who: "coyle", x: 17, y: 11, dir: "left", when: AFTER, talk: [{ script: "c4.coyle" }] },
        // kept for old saves' sake but never shown: Pip follows Loin in the morning (guide.ts)
        { id: "pip.after", who: "pip", x: 10, y: 7, dir: "down", when: ["c4.dawn", "!c4.dawn"], talk: [{ script: "c4.pip" }] },
        // lying across the barn door, as she lay all night: the barn's other door tile still lets Loin by
        { id: "bracken.after", who: "bracken.lying", x: 6, y: 5, dir: "right", when: AFTER, talk: [{ script: "c4.bracken" }] }
      ],
      decor: [
        { who: "chair", x: 11, y: 8, dir: "right", when: ALIVE, dy: -3 },
        // on its post a row up, clear of whoever stands under it
        { who: "lantern", x: 12, y: 7, when: ALIVE, block: true },
        // the washing line stands in the way like the bikes do
        { who: "sheet", x: 18, y: 7, when: ["c4.dawn", "!c4.dawn.sheet"], block: true },
        // round 23: as the yard comes up in the morning, them under that sheet in the grass, Loin sat beside them
        { who: "sheet.over", x: 13, y: 9, when: ["c4.dawn.sheet"], block: true },
        { who: "sheet.over.end", x: 14, y: 9, when: ["c4.dawn.sheet"], block: true },
        // one of their bikes, left lying in the grass by the fence: its rider never got up again (Barnaby and the plough)
        { who: "bike.rider.down", x: 21, y: 13, dir: "left", when: ["c4.dawn"], block: true, dy: 4 },
        { who: "tubtipped", x: 3, y: 7, when: ["c4.dawn"] },
        // Pip on the handlebars of the bike against the barn, from the tenth day: she won't get off
        { who: "pip", x: 10, y: 6, dir: "right", when: ["c4.ny.3", "!c4.road"], dx: 3, dy: -14 },
        // the riders' black bikes, each under its rider: side on, over him (held), so he sits astride it; end on, only the
        // near wheel over him, between his legs. The leader's stands end on where he got off it: the whole bike under
        // him, its near wheel over him, so it's the same bike once he's off it
        { who: "bike.rider", x: LEADER_BIKE[0], y: LEADER_BIKE[1], dir: "up", when: NIGHT_RIDERS },
        ...[LEADER_BIKE, ...RIDERS.filter(([, , d]) => d === "up")].map(([x, y]) => ({ who: "bike.rider.near", x, y, dir: "up", when: NIGHT_RIDERS, held: true, dy: 1 })),
        ...RIDERS.filter(([, , d]) => d !== "up").map(([x, y, dir]) => ({ who: "bike.rider", x, y, dir, when: NIGHT_RIDERS, held: true }))
      ],
      things: [
        ...[9, 10].map((x) => ({ x, y: 6, talk: [{ when: AFTER, script: "c4.bike" }, { when: ALIVE, script: "c4.bike.night" }] })),
        { x: 15, y: 9, talk: [{ when: ["c4.h.1", "!c4.lights"], script: "c4.hester.2" }, { when: ["c4", "!c4.lights"], script: "c4.hester" }] },
        { x: 3, y: 7, talk: [{ when: ["c4.dawn"], script: "c4.tub" }] },
        { x: 18, y: 7, talk: [{ when: ["c4.dawn"], script: "c4.sheet" }] },
        { x: 21, y: 13, talk: [{ when: ["c4.dawn"], script: "c4.riderbike" }] },
        // the lantern everyone sits under on the shortest night
        { x: 12, y: 7, talk: [{ when: ["c4.lights", "!c4.dawn"], script: "c4.lantern.lights" }, { when: ALIVE, script: "c4.lantern" }] }
      ],
      // nobody leaves the yard on the shortest night
      triggers: [{ x: 15, y: 14, script: "c4.gate", when: ALIVE }]
    },
    "lowfield.barn": {
      things: [
        ...[7, 8, 9, 10].map((x) => ({ x, y: 0, talk: [{ when: ["c4.lights"], script: "c4.hooks" }] })),
        { x: 8, y: 3, talk: [{ when: ["c4.lights"], script: "c4.block" }] },
        { x: 9, y: 3, talk: [{ when: ["c4.lights"], script: "c4.block" }] },
        ...[14, 15, 16].map((x) => ({ x, y: 1, talk: [{ when: ["c4.dawn"], script: "c4.barn.bench" }] })),
        ...[2, 3].map((x) => ({ x, y: 8, talk: [{ when: ["c4.dawn"], script: "c4.barn.sacks" }] })),
        ...[10, 11].map((x) => ({ x, y: 10, talk: [{ when: ["c4.lights"], script: "c4.barn.rack" }] })),
        { x: 4, y: 1, talk: [{ when: ["c4.dawn"], script: "c4.barn.ladder" }] },
        { x: 9, y: 5, talk: [{ when: ["c4.dawn"], script: "c4.barn.post" }] }
      ]
    },
    "lowfield.lane": {
      npcs: [
        ...[11, 13, 15, 17].map((x, i) => ({ id: `grave.${i}`, who: i === 3 ? "grave.empty" : "grave", x, y: 3, dir: "down", when: ["c4.dawn"], talk: [{ script: i === 3 ? "c4.grave.empty" : `c4.grave.${i}` }] }))
      ]
    }
  };
  var CHAPTER4_SCRIPTS = {
    "c4.beans": [{ narrate: "Unpicked. They\u2019ll go over." }],
    "c4.woodpile": [{ narrate: "Tusker\u2019s crooked top row. You leave it." }],
    "c4.flowers": [{ narrate: "The marigolds. She was wrong about the flies." }],
    "c4.barn.hay": [{ narrate: "Barnaby\u2019s bales. Nobody else stacks them now." }],
    "c4.chalk": [{ narrate: "The heights, the scores, FAIR. BARNABY. TWENTY. The rain hasn\u2019t got to it yet. You don\u2019t want it to, and you do." }],
    "c4.jumper": [
      { narrate: "Your jumper, the proper one, on the end of the bed. Marjoram knitted it two winters ago, too big, so you\u2019d grow into it." },
      { choice: ["Put it on", "Leave it"], then: [
        [{ set: "c4.jumper" }, { narrate: "You put it on. It still smells of the cupboard. It\u2019s still too big." }],
        [{ narrate: "It\u2019s Midsummer. You\u2019re not cold." }]
      ] }
    ],
    "c4.marjoram.jumper": [{ say: "marjoram", text: "That\u2019s the one. Look at you. You\u2019ll grow into it.", mood: 1 }, { set: "c4.m.jumper" }],
    "c4.warn": [
      // the bed first, like every other night's, and what's left of the evening
      { narrate: "Your bed. Fair night, and the house is quiet with everyone down on the green." },
      { if: ["!c3.supper"], then: [{ narrate: "The supper\u2019s still going. Marjoram said she\u2019d see you there." }] },
      { narrate: "Before Chapter 4. This chapter shows the killing of Loin\u2019s family: torture, and butchery the way a farm would see it. It is the longest scene in the game, and it is not playable." },
      { narrate: "It is acted out in the barn as it happens, with Loin tied to the post, and all of it is shown in full: the blood, the wounds and what is done to the bodies. Every death is in it. There\u2019s no skip." },
      // the cursor starts on Not yet, so a key held from the line before never walks into the night
      { choice: ["Go on", "Not yet"], start: 1, cancel: 1, then: [
        [{ run: "c4.open" }],
        [{ narrate: "Whenever you\u2019re ready." }]
      ] }
    ],
    // a scene of its own, so it's saved as it starts (game.ts): closing the page brings it back from its first line
    // (`c4.full`: the night acted out in the barn; a game from before set `c4.short` here, and keeps its night as it began)
    "c4.open": [
      { set: "c4.full" },
      { fade: "out" },
      { chapter: 4, title: "Midsummer" },
      { set: "c4" },
      { unset: "dusk" },
      { set: "night" },
      { warp: { map: "lowfield.yard", x: 12, y: 9, dir: "up" } },
      { fade: "in" },
      { narrate: "Midsummer night, a few weeks after the Fair. The family sits up late in the yard, because it\u2019s the shortest night of the year and Tusker says it\u2019s bad luck to sleep through it." },
      { narrate: "Hester has fallen asleep anyway, on Barnaby. Pip is at the bridge loft. Loin is happy." },
      { narrate: "Stay out here with them as long as you want. When you\u2019re ready, sit down by Tusker." }
    ],
    // the night, from sitting down by Tusker: its own scene, saved as it starts
    "c4.night": [
      { set: "c4.sat" },
      { warp: { map: "lowfield.yard", x: 12, y: 8, dir: "down" } },
      { narrate: "You sit down in the grass with your back against his chair. He puts his hand on your head and leaves it there." },
      { narrate: "Then the lights come up the lane." },
      { say: "tusker", text: "Marjoram. Take Hester in.", mood: 0 },
      // she goes round to Hester, picks her up, and carries her across the yard and in at the door
      { camera: "marjoram.mid" },
      { walk: "marjoram.mid", path: ["right", "right", "down"], toward: "hester.asleep" },
      { leave: "hester.asleep" },
      { look: "marjoram.mid", as: "marjoram.carry" },
      { walk: "marjoram.mid", to: [[22, 5]], off: true },
      // a moment inside, then back out of the same door and across to Tusker while the line's up
      { wait: 0.8 },
      { come: "marjoram.night", at: [22, 5], dir: "down" },
      { camera: "marjoram.night" },
      { walk: "marjoram.night", to: [[10, 8]], together: true, toward: "tusker.mid" },
      { narrate: "Marjoram carries Hester into the house, still asleep, and puts her to bed, and bolts the door behind her as she comes back out to stand by Tusker." },
      { wait: 0, walks: true },
      { camera: null },
      // the riders come up the lane and into the yard under a short fade, never by a cut
      { set: "c4.hester.in" },
      { fade: "out" },
      { set: "c4.lights" },
      { warp: { map: "lowfield.yard", x: 12, y: 8, dir: "down" } },
      { camera: "tusker.mid+leader+marjoram.night" },
      { fade: "in" },
      { wait: 2.5 },
      { narrate: "Twelve riders, in black, in the Hogfather\u2019s iron masks. No colours, no banners, no hurry." },
      // he steps off his bike, to the side of it, as the line comes up, and turns back to the family
      { walk: "leader", path: ["left"], together: true },
      { narrate: "Their leader gets off his bike in the yard and takes his gloves off one finger at a time." },
      { wait: 0, walks: true },
      { face: "leader", dir: "up" },
      { say: "leader", text: "The Family has come to collect.", mood: 0 },
      { say: "tusker", text: "The fuck you have. That debt\u2019s paid. Get off my yard.", mood: 2 },
      { say: "leader", text: "It is. Paid in full. I\u2019m not here for the debt.", mood: 0 },
      { say: "leader", text: "I\u2019m here for the receipt.", mood: 2 },
      { narrate: "Nobody in the family says anything. Marjoram doesn\u2019t look at the bike leaning against the barn." },
      { narrate: "They put the fire under the scalding tub first." },
      { narrate: "That\u2019s how Loin knows." },
      { camera: null },
      ...NIGHT3
    ],
    "c4.night.barn": FULL_NIGHT,
    // round 22: two more checkpoints in the full version, Tusker from the door and Hester (add only: save keys)
    "c4.night.tusker": FULL_TUSKER,
    "c4.night.hester": NIGHT_HESTER,
    "c4.night.hours": NIGHT_HOURS,
    "c4.night.barnaby": NIGHT_BARNABY,
    // round 23: one more, at the iron (add only: save keys)
    "c4.night.iron": NIGHT_IRON,
    // the morning after the night: a checkpoint of its own
    "c4.dawn": DAWN,
    "c4.night.end": NIGHT_END,
    "c4.stove.night": [{ narrate: "Supper\u2019s pot, scraped clean. Hester scraped it, and then fell asleep." }],
    "c4.boots.night": [{ narrate: "Nobody\u2019s boots. Everyone\u2019s out in the yard in theirs." }],
    "c4.barnabybed.night": [{ narrate: "Nobody\u2019s in bed tonight. Barnaby\u2019s is made anyway." }],
    "c4.hesterbed.night": [{ narrate: "Hester\u2019s bed, turned down for her. She\u2019ll be carried to it." }],
    "c4.window.night": [{ narrate: "Out of the window: the lantern in the yard, and the four of them round it. The lane beyond, dark." }],
    "c4.bed": [{ narrate: "Not tonight. Nobody sleeps tonight." }],
    "c4.bed.after": [{ narrate: "You haven\u2019t slept in it. You sleep in the yard, where Coyle can find you." }],
    "c4.stove": [{ narrate: "Cold. Nobody has lit it since. Supper\u2019s pot is still on it, scraped clean. Hester scraped it." }],
    "c4.dresser": [{ narrate: "Twenty years of Tusker\u2019s race numbers on the back of the cupboard door. You leave them." }],
    "c4.hesterbed": [{ narrate: "Hospital corners. The pigeon feather is still on the pillow." }],
    "c4.barnabybed": [{ narrate: "Barnaby\u2019s bed, made. The training diary is under the pillow. You don\u2019t read it. You will, one day." }],
    "c4.chair": [{ narrate: "His book, face down, keeping the page. Nobody will turn it now." }],
    "c4.table": [{ narrate: "The table, scrubbed white. The end Tusker sat at." }],
    "c4.boots": [{ narrate: "Your boots by the door, and the space beside them where the others stood." }],
    "c4.window": [{ narrate: "Out of the window: the yard, and the barn, and the beans going uphill in rows, unpicked." }],
    "c4.tub": [{ narrate: "The tub is on its side where somebody kicked it over. Coyle, probably. Nobody has righted it." }],
    "c4.lantern": [{ narrate: "Mags lent it for the night. Moths have found it already." }],
    "c4.lantern.lights": [{ narrate: "The lantern is still burning. The moths haven\u2019t noticed anything." }],
    "c4.sheet": [{ narrate: "The sheet from the line, washed, and hung back on the line. Coyle did that too." }],
    "c4.bracken.twice": [{ narrate: "Bracken\u2019s ears go up at something down the yard, and then down again. She doesn\u2019t look round." }],
    "c4.bracken": [{ narrate: "Bracken lies across the barn door with her chin on her paws, looking down the yard toward the river. She lets you sit with her. She doesn\u2019t look at you, and she doesn\u2019t get off the door." }],
    "c4.barn.bench": [{ narrate: "Barnaby\u2019s bench. THINGS LOIN HAS BROKEN. Two pages. Bracken growls if you touch it, so you don\u2019t." }],
    "c4.barn.sacks": [{ narrate: "Bracken\u2019s bed. She hasn\u2019t slept in it. She sleeps at the door." }],
    "c4.barn.rack": [{ narrate: "The rack by the door. Two of the long knives aren\u2019t on it." }],
    "c4.barn.post": [{ narrate: "The post in the middle of the barn. The rope\u2019s gone. Somebody has cut it away and scrubbed the floor round the post, and you know who." }],
    "c4.barn.ladder": [{ narrate: "The loft ladder. Hester\u2019s pigeons are quiet up there. Pip won\u2019t go up." }],
    "c4.gate": [{ say: "tusker", text: "Where are you off to? Shortest night of the year. Nobody leaves the yard.", mood: 1 }, { warp: { map: "lowfield.yard", x: 15, y: 13, dir: "up" } }],
    "c4.marjoram.2": [{ say: "marjoram", text: "You were a terrible baby. Loud. Loudest in the house, and that\u2019s saying something in this house.", mood: 1 }, { say: "marjoram", text: "Still are.", mood: 1 }],
    "c4.marjoram.2.twice": [{ narrate: "Marjoram pulls her shawl round her and watches the lane. You stay where she can see you." }],
    "c4.barnaby.2": [
      { if: ["c1.pear.shared"], then: [{ say: "barnaby", text: "You gave me the big half of Ned\u2019s pear. I know you didn\u2019t mean to.", mood: 1 }, { say: "barnaby", text: "I\u2019m keeping it anyway." }], else: [{ say: "barnaby", text: "You ate Ned\u2019s pear. Behind the cart. I could see your ears.", mood: 1 }] }
    ],
    "c4.barnaby.2.twice": [{ narrate: "Barnaby\u2019s looking at the sky, getting light already at the edges. Hester snores on his arm." }],
    "c4.hester.2": [{ narrate: "Hester turns over on Barnaby\u2019s arm and says, clearly, \u201CSLOW ONE\u201D, and goes on sleeping." }, { unset: "c4.h.1" }],
    "c4.bike.ny.1": [{ narrate: "The ninth day. Coyle\u2019s bread is on the step. You eat some of it, which is new." }, { set: "c4.ny.2" }],
    "c4.bike.ny.2": [{ narrate: "The tenth day. Pip sits on the handlebars and won\u2019t get off. She\u2019s ready. You\u2019re not. You\u2019re not going to be." }],
    "c4.bike.ny.3": [{ narrate: "Not yet. Another day. Nobody counts them now. Pip has stopped getting off the handlebars; she sleeps there." }],
    "c4.bike.night": [{ narrate: "Your bike, leaning against the barn. The crate\u2019s on the back, strapped down, with the mouse asleep in it on top of something flat." }],
    "c4.tusker": [
      { say: "tusker", text: "Shortest night of the year. Bad luck to sleep through it. Ask anyone.", mood: 1 },
      { say: "tusker", text: "Your mother slept through one in \u201909 and that was the year of the flood. I\u2019m not saying. I\u2019m just saying.", mood: 0 },
      { say: "marjoram", text: "Tusker." },
      { set: "c4.tusker.asked" },
      { run: "c4.tusker.choice" }
    ],
    "c4.tusker.again": [
      { if: ["c4.t.1"], then: [{ say: "tusker", text: "Back again. Sit down, you\u2019re making the place look untidy.", mood: 1 }, { unset: "c4.t.1" }], else: [{ say: "tusker", text: "Still up? Good lad. Pull up some grass.", mood: 1 }, { set: "c4.t.1" }] },
      { run: "c4.tusker.choice" }
    ],
    "c4.tusker.choice": [
      { choice: ["Stay up a bit longer", "Sit down with them"], cancel: 0, then: [
        [{ say: "tusker", text: "That\u2019s my boy.", mood: 1 }],
        [{ run: "c4.night" }]
      ] }
    ],
    "c4.marjoram": [{ say: "marjoram", text: "Go and put a jumper on. No, a proper one. It\u2019s on your bed. Midsummer\u2019s still a night.", mood: 1 }, { set: "c4.m.1" }, { set: "c4.jumper.told" }],
    "c4.barnaby": [{ narrate: "Barnaby doesn\u2019t move. Hester is asleep on his arm and he\u2019d rather lose it." }, { say: "barnaby", text: "Halden\u2019s in the spring.", mood: 1 }, { say: "barnaby", text: "You\u2019ll come and watch." }, { say: "barnaby", text: "Bracken\u2019s off after something in the top field. She\u2019ll be back when she\u2019s caught it, or it\u2019s caught her." }, { set: "c4.b.1" }],
    "c4.hester": [
      { if: ["c2.hester.beaten"], then: [{ narrate: "Hester is asleep, with her mouth open, on Barnaby. She\u2019s muttering. It sounds like \u201Cmy chain slipped\u201D." }], else: [{ narrate: "Hester is asleep, with her mouth open, on Barnaby. She\u2019s muttering. It sounds like \u201Csix out of six\u201D." }] },
      { set: "c4.h.1" }
    ],
    "c4.nothing": [{ narrate: "Iron. No eyes behind it you can see." }],
    "c4.riderbike": [{ narrate: "One of their black bikes, lying in the grass by the fence where it went down. Its rider didn\u2019t ride away with the others. Nobody in Lowfield will touch it." }],
    "c4.hooks": [{ narrate: "The hooks." }],
    "c4.block": [{ narrate: "The block." }],
    "c4.coyle.twice": [{ narrate: "Coyle sits with you a while. Neither of you says anything." }],
    "c4.coyle": [{ say: "coyle", text: "...", mood: 2 }, { narrate: "Coyle comes every day. He doesn\u2019t say anything either. He brings bread, and leaves it, and takes yesterday\u2019s away untouched." }],
    "c4.pip": [{ say: "pip", text: "...", mood: 0 }, { narrate: "Pip won\u2019t leave you. She sits where she can see you, and when you move, she moves." }],
    "c4.grave.0": [{ narrate: "TUSKER. Somebody has scratched HALDEN CLASSIC under it, and then, under that, ROBBED." }],
    "c4.grave.1": [{ narrate: "MARJORAM." }, { narrate: "Nothing else would be right. She\u2019d have said so." }],
    "c4.grave.2": [{ narrate: "HESTER. There\u2019s a pigeon feather on it. There\u2019s a pigeon feather on it every morning." }],
    "c4.grave.empty": [{ narrate: "BARNABY. There\u2019s nobody in this one. The river kept him." }],
    "c4.bike": [
      { if: ["c4.ny.1"], then: [{ narrate: "You wheel the bike away from the barn wall again. Crate and all." }], else: [{ narrate: "On the eighth day you wheel the bike away from the barn wall. Crate and all." }] },
      { choice: ["Ride the road out (as long as you want)", "Not yet"], then: [
        [{ narrate: "Down the lane, past the bend. Over the bridge, past the waystone, and up the valley road toward the Family. Pip rides on the handlebars as far as the bridge, and then flies on ahead." }, { ride: "c4.road" }],
        // the week said once, then a day at a time to the tenth, then days that stop being counted
        [{ if: ["c4.ny.3"], then: [{ run: "c4.bike.ny.3" }], else: [{ if: ["c4.ny.2"], then: [{ narrate: "Not yet." }, { set: "c4.ny.3" }, { run: "c4.bike.ny.2" }], else: [{ if: ["c4.ny.1"], then: [{ narrate: "Not yet." }, { run: "c4.bike.ny.1" }], else: [{ narrate: "Not yet. Tomorrow. It\u2019s been tomorrow for a week." }, { set: "c4.ny.1" }] }] }] }]
      ] }
    ],
    "c4.road.done": [
      { fade: "out" },
      { narrate: "Old Coyle stands at the bridge and watches him go. He is the last person in Lowfield to see him for two years." },
      { narrate: "Loin learns Barn Door." },
      { set: "act1.done" },
      { end: 1 }
    ]
  };

  // ../CrankHog/src/core/campaign/world/chapter5.ts
  var T6 = (art, walk) => ({ art, walk });
  var SHELVES = [
    { flag: "c5.shelf.halden", xs: [2, 3, 4], script: "c5.shelf.halden" },
    { flag: "c5.shelf.pan", xs: [5, 6, 7], script: "c5.shelf.pan" },
    { flag: "c5.shelf.sawtooth", xs: [8, 9, 10], script: "c5.shelf.sawtooth" },
    { flag: "c5.shelf.valley", xs: [11, 12, 13], script: "c5.shelf.valley" }
  ];
  var LEDGER_HEAPS = [3, 7, 9, 11];
  var NIGHT_IN_TOWN = ["c5.stew", "!c5.done"];
  var DOORGUARD_SEATS = [11, 14, 16, 10, 17, 12];
  var HAT_SPOTS = [
    ...DOORGUARD_SEATS.map((x) => [x, ["c5.doorguard.left", `c5.doorguard.seat.${x}`, "!c5.done"]]),
    [11, ["c5.doorguard.left", ...DOORGUARD_SEATS.map((x) => `!c5.doorguard.seat.${x}`), "!c5.done"]]
  ];
  var town2 = new Painter(34, 22, "g").rect(0, 0, 34, 1, "t").rect(0, 21, 34, 1, "t").rect(0, 0, 1, 22, "t").rect(33, 0, 1, 22, "t").rect(2, 2, 6, 2, "R").rect(2, 4, 6, 2, "H").set(3, 5, "W").set(6, 5, "d").rect(10, 2, 8, 2, "R").rect(10, 4, 8, 2, "H").set(11, 5, "W").set(14, 5, "W").set(16, 5, "W").set(13, 5, "D").rect(20, 2, 5, 2, "R").rect(20, 4, 5, 2, "H").set(21, 5, "W").set(23, 5, "d").rect(26, 2, 6, 2, "R").rect(26, 4, 6, 2, "H").set(27, 5, "W").set(31, 5, "W").set(29, 5, "D").set(8, 6, "s").set(32, 6, "s").set(15, 6, "s").rect(0, 9, 34, 2, "p").rect(2, 11, 15, 8, "c").set(4, 13, "M").set(5, 13, "M").set(8, 13, "M").set(9, 13, "M").set(12, 13, "M").set(13, 13, "M").set(9, 17, "o").rect(20, 11, 1, 11, "p").set(24, 14, "t").set(28, 16, "t").set(30, 12, "t").set(23, 18, "t").set(26, 19, "t").set(31, 18, "t").set(1, 7, "F").set(18, 7, "F").set(19, 8, "F").set(25, 7, "F");
  var TOWN2 = {
    id: "bramblecross.town",
    name: "Bramblecross",
    rows: town2.rows(),
    legend: {
      g: T6("grass", true),
      t: T6("tree", false),
      p: T6("path", true),
      c: T6("cobble", true),
      F: T6("flowers", true),
      R: T6("roof", false),
      H: T6("housewall", false),
      W: T6("housewindow", false),
      d: T6("shutdoor", false),
      D: T6("housedoor", true),
      M: T6("stall", false),
      s: T6("sign", false),
      o: T6("trough", false)
    },
    warps: [
      // (three steps in off the bridge's east edge, so Gristle comes in straight behind him a length off, clear of the
      // edge and of the way back over, as he does at every other exit)
      { x: 0, y: 9, to: { map: "bramblecross.bridge", x: 20, y: 5, dir: "left" } },
      { x: 0, y: 10, to: { map: "bramblecross.bridge", x: 20, y: 6, dir: "left" } },
      // (two steps in, so Gristle comes in straight behind him a length off, clear of the door; the inn's table leaves
      // room for only one, so there he stands just inside the door, straight behind Loin, until Loin moves off)
      { x: 13, y: 5, to: { map: "bramblecross.counting", x: 7, y: 6, dir: "up" } },
      { x: 29, y: 5, to: { map: "bramblecross.inn", x: 6, y: 6, dir: "up" } },
      // three steps down the lane, so Gristle comes in behind him on the road, a length off and fully in sight, never in
      // the gap in the tree line at the top of the screen
      { x: 20, y: 21, to: { map: "bramblecross.ditch", x: 11, y: 3, dir: "down" } }
    ],
    npcs: [
      // the Wardens' post: the sergeant on the step, Corin with his satchel
      { id: "hollis", when: ["c5"], who: "warden", x: 4, y: 6, dir: "down", talk: [{ when: ["c5.done", "c5.hollis.morning.1"], script: "c5.hollis.again" }, { when: ["c5.done"], script: "c5.hollis" }, { when: ["c5.stew", "c5.hollis.1"], script: "c5.hollis.night" }, { when: ["c5.hollis.1"], script: "c5.hollis.again" }, { script: "c5.hollis" }] },
      { id: "corin.town", when: ["c5"], who: "corin", x: 7, y: 7, dir: "left", talk: [{ when: ["c5.done"], script: "c5.corin.morning" }, { when: ["c5.stew", "c5.corin.1"], script: "c5.corin.night" }, { when: ["c5.corin.1"], script: "c5.corin.again" }, { script: "c5.corin" }] },
      // in front of the counting house door, until he's moved
      // (walked off down the street and back is a new visit: his first line for it again, not "Still here?")
      { id: "doorguard", who: "doorguard", x: 13, y: 6, dir: "down", newVisitAfter: 3, when: ["!c5-counting-house.won"], talk: [{ when: ["c5-counting-house.lost"], script: "c5.doorguard.again" }, { script: "c5.doorguard" }] },
      { id: "bryn", when: ["c5"], who: "bryn", x: 22, y: 6, dir: "down", talk: [{ when: ["c5.done", "c5.bread.morning"], script: "c5.bryn.morning.after" }, { when: ["c5.done"], script: "c5.bryn" }, { when: ["c5.stew", "c5.bread"], script: "c5.bryn.night" }, { when: ["c5.bread"], script: "c5.bryn.after" }, { script: "c5.bryn" }] },
      { id: "pim", when: ["c5"], who: "pim", x: 18, y: 8, dir: "left", wander: 2, keepOff: [[13, 6], [20, 11]], talk: [{ when: ["c5.done"], script: "c5.pim.morning" }, { when: ["c5.stew", "c5.pim.1"], script: "c5.pim.night" }, { when: ["c5.pim.1"], script: "c5.pim.again" }, { script: "c5.pim" }] },
      // the market, through which Brannock went first and Loin after him
      { id: "ned.town", when: ["c5"], who: "ned", x: 6, y: 15, dir: "up", talk: [{ when: ["c5.done", "c5.pear"], script: "c5.ned.morning" }, { when: ["c5.stew", "c5.pear"], script: "c5.ned.night" }, { when: ["c5.pear"], script: "c5.ned.after" }, { script: "c5.ned" }] },
      { id: "ama.town", when: ["c5"], who: "ama", x: 11, y: 15, dir: "up", talk: [{ when: ["c5.done", "c5.ama.1"], script: "c5.ama.morning" }, { when: ["c5.stew", "c5.ama.1"], script: "c5.ama.night" }, { when: ["c5.ama.1"], script: "c5.ama.again" }, { script: "c5.ama" }] }
    ],
    // what the chase left on the square, until the morning
    decor: [
      // (the middle one in the gutter over a stall, not over the gap between two, where Gristle waits with it
      // behind his head)
      ...[[5, 14], [8, 12], [14, 16]].map(([x, y]) => ({ who: "pears.gutter", x: x ?? 0, y: y ?? 0, when: ["c5", "!c5.done"] })),
      // (the bolt by Ama's stall she folds up by nightfall: on the board under her shutters, as her night line says)
      { who: "cloth.trodden", x: 12, y: 14, when: ["c5", "!c5.stew"] },
      { who: "cloth.trodden", x: 7, y: 17, when: ["c5", "!c5.done"] },
      // after the stew, the town shut up for the night as everyone's lines say: Ned's cart (the stall west of him) under
      // its sheet, the other stalls shuttered, the bakery's window dark (never lit with the rest: DARK_WINDOWS)
      ...[4, 5].map((x) => ({ who: "stall.sheeted", x, y: 13, when: NIGHT_IN_TOWN })),
      ...[8, 9, 12, 13].map((x) => ({ who: "stall.shut", x, y: 13, when: NIGHT_IN_TOWN })),
      { who: "window.dark", x: 21, y: 5, when: NIGHT_IN_TOWN },
      // the door guard's hat, left on the bit of wall where he sat once he's gone (c5.doorguard.left), until the morning:
      // on the seat he took (c5.doorguard.seat.<x>), or by the door on a save from before the seats were kept
      // (in the way, as the ledger heaps are: lying at the wall's foot on its tile, and nobody stands on it,
      // so nobody is ever seen wearing it; it lies flat, so nobody steps aside for it either: LOW_DECOR)
      ...HAT_SPOTS.map(([x, when]) => ({ who: "hat.dropped", x, y: 6, block: true, when }))
    ],
    triggers: [
      // the road on east goes up the Sawtooth: Chapter 6
      ...[9, 10].flatMap((y) => [
        { x: 33, y, script: "c5.east.later", when: ["c5.done"] },
        { x: 33, y, script: "c5.east.dusk", when: ["c5.ledgers", "!c5.done"] },
        { x: 33, y, script: "c5.east", when: ["!c5.ledgers"] }
      ])
    ],
    things: [
      { x: 8, y: 6, talk: [{ when: ["c5.done"], script: "c5.post.sign.morning" }, { script: "c5.post.sign" }] },
      { x: 32, y: 6, talk: [{ script: "c5.inn.sign" }] },
      { x: 15, y: 6, talk: [{ script: "c5.counting.sign" }] },
      { x: 6, y: 5, talk: [{ when: ["c5.done"], script: "c5.post.door.morning" }, { script: "c5.post.door" }] },
      { x: 23, y: 5, talk: [{ when: ["c5.done"], script: "c5.bakery.door.morning" }, { when: ["c5.stew"], script: "c5.bakery.door.stew" }, { when: ["c5.bread"], script: "c5.bakery.door.bread" }, { script: "c5.bakery.door" }] },
      { x: 9, y: 17, talk: [{ script: "c5.trough" }] },
      // each house's windows their own line (the Wardens' post, the counting house, the bakery, the Toll Gate)
      ...[[3, "c5.window"], [11, "c5.window.counting"], [14, "c5.window.counting"], [16, "c5.window.counting"], [21, "c5.window.bakery"], [27, "c5.window.inn"], [31, "c5.window.inn"]].map(([x, script]) => ({ x, y: 5, talk: [
        { when: ["c5.done"], script: "c5.window.morning" },
        ...script === "c5.window.counting" ? [{ when: ["c5.ledgers"], script: "c5.window.counting.dusk" }] : [],
        ...script === "c5.window.bakery" ? [{ when: ["c5.stew"], script: "c5.window.bakery.night" }] : [],
        { script }
      ] })),
      ...[[4, 13], [5, 13], [8, 13], [9, 13], [12, 13], [13, 13]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c5.done"], script: "c5.stall.morning" }, { when: ["c5.stew"], script: "c5.stall.night" }, { script: "c5.stall" }] })),
      // his hat, where it lies (over the window behind it, as the pears are over their stall)
      // (one thing a tile: looked at from below or along the wall)
      ...DOORGUARD_SEATS.map((x) => ({ x, y: 6, talk: HAT_SPOTS.filter(([at2]) => at2 === x).map(([, when]) => ({ when, script: "c5.hat" })) }))
    ]
  };
  var counting = new Painter(16, 10, ".").rect(0, 0, 16, 1, "#").rect(0, 0, 1, 10, "#").rect(15, 0, 1, 10, "#").rect(0, 9, 16, 1, "#").set(4, 0, "w").set(11, 0, "w").rect(2, 1, 12, 1, "L").set(2, 1, "K").set(5, 1, "K").set(8, 1, "K").set(11, 1, "K").set(3, 1, "P").set(6, 1, "P").set(9, 1, "P").set(12, 1, "P").rect(5, 4, 3, 1, "T").set(14, 3, "S").set(14, 4, "S").rect(6, 6, 4, 2, "r").set(1, 6, "x").set(7, 9, "D").set(8, 9, "D");
  var COUNTING = {
    id: "bramblecross.counting",
    name: "The counting house",
    indoors: true,
    rows: counting.rows(),
    legend: {
      "#": T6("wall", false),
      w: T6("window", false),
      ".": T6("floor", true),
      r: T6("rug", true),
      L: T6("shelf", false),
      T: T6("table", false),
      K: T6("shelf.bay", false),
      P: T6("shelf.plaque", false),
      c: T6("chair", false),
      S: T6("pigeonholes", false),
      x: T6("strongbox", false),
      D: T6("door", true)
    },
    warps: [
      // two steps out from the door, so Gristle comes out behind him and stands on the step, a length off, clear of the door
      // (the first time out after the door guard's beaten, a line closing his thread: he's gone from the step; never
      // the morning after, which a save from before the line came in could otherwise reach first)
      ...[7, 8].map((x) => ({ x, y: 9, to: { map: "bramblecross.town", x: 13, y: 8, dir: "down" }, arrive: { script: "c5.doorguard.gone", when: ["c5-counting-house.won", "!c5.doorguard.gone", "!c5.done"] } }))
    ],
    npcs: [
      // sat at his desk on his stool, the pen still in his hand, finishing his line: talked to across the desk
      { id: "fell", who: "fell", x: 6, y: 3, dir: "down", keepsFacing: true, across: true, talk: [{ when: ["c5.done"], script: "c5.fell.morning" }, { when: ["c5.stew"], script: "c5.fell.bed" }, { when: ["c5.ledgers", "c5.fell.after.1"], script: "c5.fell.after.again" }, { when: ["c5.ledgers"], script: "c5.fell.after" }, { when: ["c5.shelf.any"], script: "c5.fell.again" }, { when: ["c5.fell.told"], script: "c5.fell.shelves.again" }, { when: ["c5.fell"], script: "c5.fell.shelves" }, { script: "c5.fell" }] }
    ],
    things: [
      ...SHELVES.flatMap((s) => s.xs.map((x) => ({ x, y: 1, talk: [{ when: ["!c5.fell"], script: "c5.fell" }, { when: ["c5.done"], script: "c5.shelf.morning" }, { when: [s.flag], script: "c5.shelf.done" }, { script: s.script }] }))),
      ...[5, 6, 7].map((x) => ({ x, y: 4, talk: [{ when: ["c5.done"], script: "c5.desk.morning" }, { when: ["c5.ledgers"], script: "c5.desk.after" }, { script: "c5.desk" }] })),
      { x: 1, y: 6, talk: [{ when: ["c5.done"], script: "c5.strongbox.morning" }, { when: ["c5.ledgers"], script: "c5.strongbox.after" }, { script: "c5.strongbox" }] },
      ...[3, 4].map((y) => ({ x: 14, y, talk: [{ when: ["c5.done"], script: "c5.cabinet.morning" }, { when: ["c5.ledgers"], script: "c5.cabinet.after" }, { script: "c5.cabinet" }] }))
    ],
    decor: [
      // the desk Loin split; each shelf's ledgers on the floor in front of it once searched; the hour he tore the room
      // apart (the strongbox forced, ledgers everywhere); all put back by the morning
      // (a stool, no back: nothing over his head)
      { who: "stool", x: 6, y: 3, dir: "down", block: true },
      // (split at the blow; a save from before the blow's flag has it from the end of the scene)
      { who: "desk.split", x: 6, y: 4, when: ["c5.desk.split"] },
      { who: "desk.split", x: 6, y: 4, when: ["c5.fell", "!c5.desk.split"] },
      // (at the foot of the shelves, up against them, so Loin searching stands in front of the heap, never in it; and
      // gaps in the bay itself where its ledgers came out)
      // (the Pan's off its middle, which is over Fell's head at the desk)
      // (a row out from the shelves, never on the tiles in front of them where Loin reads and Gristle stands, and in the
      // way: nobody stands on a heap of ledgers)
      ...SHELVES.map((sh, i) => ({ who: ["ledgers.floor", "ledgers.floor.2", "ledgers.floor.3"][i % 3] ?? "ledgers.floor", x: LEDGER_HEAPS[i] ?? sh.xs[1], y: 3, block: true, when: [sh.flag, "!c5.done"] })),
      ...SHELVES.flatMap((sh, i) => sh.xs.map((x, k) => ({ who: `shelf.gaps.${(i + k) % 3 + 1}`, x, y: 1, when: [sh.flag, "!c5.done"] }))),
      { who: "strongbox.open", x: 1, y: 6, when: ["c5.ledgers", "!c5.done"] },
      ...[[3, 5, "ledgers.floor.3"], [11, 6, "ledgers.floor"], [12, 3, "ledgers.floor.pile"], [4, 8, "ledgers.floor.3"], [9, 7, "ledgers.floor.pile"]].map(([x, y, who]) => ({ who, x, y, dir: x % 2 ? "right" : "down", block: true, when: ["c5.ledgers", "!c5.done"] }))
    ]
  };
  var inn = new Painter(14, 9, ".").rect(0, 0, 14, 1, "#").rect(0, 0, 1, 9, "#").rect(13, 0, 1, 9, "#").rect(0, 8, 14, 1, "#").set(3, 0, "w").set(10, 0, "w").set(6, 1, "s").set(7, 1, "s").rect(1, 3, 4, 1, "T").set(4, 2, "T").set(4, 1, "T").rect(6, 5, 2, 1, "T").set(5, 5, "c").set(8, 5, "c").set(12, 1, "b").set(12, 2, "b").rect(9, 2, 2, 1, "r").set(6, 8, "D").set(7, 8, "D");
  var INN = {
    id: "bramblecross.inn",
    name: "The Toll Gate",
    indoors: true,
    rows: inn.rows(),
    legend: {
      "#": T6("wall", false),
      w: T6("window", false),
      ".": T6("floor", true),
      r: T6("rug", true),
      s: T6("stove", false),
      T: T6("table", false),
      c: T6("chair", false),
      b: T6("bed", false),
      D: T6("door", true)
    },
    warps: [
      // (two steps out, as from the counting house: Gristle stands in front of the door, never in it)
      { x: 6, y: 8, to: { map: "bramblecross.town", x: 29, y: 8, dir: "down" } },
      { x: 7, y: 8, to: { map: "bramblecross.town", x: 29, y: 8, dir: "down" } }
    ],
    npcs: [
      { id: "wenna", who: "wenna", x: 2, y: 2, dir: "down", across: true, talk: [{ when: ["c5.done"], script: "c5.wenna.morning" }, { when: ["c5.stew"], script: "c5.wenna.after" }, { when: ["c5.ledgers"], script: "c5.wenna.stew" }, { when: ["c5.wenna.1"], script: "c5.wenna.again" }, { script: "c5.wenna" }] },
      { id: "jem", who: "jem", x: 9, y: 4, dir: "left", when: ["!c5.done"], talk: [{ when: ["c5.jem.1"], script: "c5.jem.again" }, { script: "c5.jem" }] }
    ],
    things: [
      ...[1, 2].map((y) => ({ x: 12, y, talk: [{ when: ["c5.done"], script: "c5.bed.morning" }, { when: ["c5.stew"], script: "c5.sleep" }, { when: ["c5.ledgers"], script: "c5.bed.wenna" }, { script: "c5.bed.notyet" }] })),
      ...[6, 7].map((x) => ({ x, y: 1, talk: [{ script: "c5.hearth" }] })),
      ...[6, 7].map((x) => ({ x, y: 5, talk: [{ script: "c5.inn.table" }] })),
      // the bar's end, up to the back wall (its front is Wenna's: she answers across it)
      ...[1, 2, 3].map((y) => ({ x: 4, y, talk: [{ script: "c5.inn.bar" }] })),
      ...[3, 10].map((x) => ({ x, y: 0, talk: [{ when: ["c5.done"], script: "c5.inn.window.morning" }, { when: ["c5.ledgers"], script: "c5.inn.window" }, { script: "c5.inn.window.day" }] }))
    ]
  };
  var ditch = new Painter(24, 16, "g").rect(0, 0, 24, 1, "t").rect(0, 15, 24, 1, "t").rect(0, 0, 1, 16, "t").rect(23, 0, 1, 16, "t").rect(19, 0, 4, 15, "~").rect(10, 1, 1, 8, "h").rect(13, 1, 1, 8, "h").rect(11, 0, 2, 12, "p").rect(8, 12, 8, 2, "x").set(3, 3, "t").set(6, 6, "t").set(2, 10, "t").set(16, 4, "t").set(17, 9, "t").set(4, 13, "t").set(5, 2, "F").set(15, 7, "F").set(7, 11, "F").set(17, 13, "F");
  var DITCH = {
    id: "bramblecross.ditch",
    name: "The river road",
    rows: ditch.rows(),
    legend: {
      g: T6("grass", true),
      t: T6("tree", false),
      p: T6("path", true),
      h: T6("hedge", false),
      "~": T6("water", false),
      x: T6("ditch", true),
      F: T6("flowers", true)
    },
    warps: [
      // (three steps up the river road, so Gristle comes in behind him on it, clear of the screen's bottom edge)
      { x: 11, y: 0, to: { map: "bramblecross.town", x: 20, y: 18, dir: "up" } },
      { x: 12, y: 0, to: { map: "bramblecross.town", x: 20, y: 18, dir: "up" } }
    ],
    npcs: [
      { id: "brannock.ditch", who: "brannock.down.asleep", x: 12, y: 12, dir: "down", keepsFacing: true, when: ["c5-brannock.won", "!c5.choice"], talk: [{ script: "c5.ditch.brannock" }] },
      { id: "gristle.ditch", who: "gristle", x: 13, y: 12, dir: "left", keepsFacing: true, when: ["c5-brannock.won", "!gristle"], talk: [{ when: ["c5.unclipped"], script: "c5.gristle.stays" }, { script: "c5.ditch.gristle" }] }
    ],
    decor: [{ who: "bike.rider.down", x: 9, y: 12, dir: "left", when: ["c5-brannock.won"], block: true, dy: 4 }],
    triggers: [
      // a mile up the road
      { x: 11, y: 3, script: "c5.gristle.follows", when: ["c5.unclipped", "!gristle"] },
      { x: 12, y: 3, script: "c5.gristle.follows", when: ["c5.unclipped", "!gristle"] }
    ],
    things: [
      { x: 9, y: 12, talk: [{ script: "c5.ditch.bike" }] },
      ...[8, 10, 11, 12, 13, 14, 15].map((x) => ({ x, y: 13, talk: [{ script: "c5.ditch.stones" }] }))
    ]
  };
  var BEFORE_DOGS = ["c5", "!c5-toll-dogs.won"];
  var CHAPTER5_ADDS = {
    "bramblecross.bridge": {
      npcs: [
        // Brannock's yard dogs, loose on the road where it comes down to the bridge
        { id: "yarddog.1", who: "yarddog", x: 6, y: 5, dir: "left", when: BEFORE_DOGS, talk: [{ script: "c5.dogs.look" }] },
        { id: "yarddog.2", who: "yarddog", x: 6, y: 6, dir: "left", when: BEFORE_DOGS, talk: [{ script: "c5.dogs.look" }] },
        // his two toll-riders, across the far end of the bridge, so nobody gets by without paying
        // one at the end of the bridge, one a length behind him on the road: never stacked into one two-headed rider
        { id: "tollrider.1", who: "tollrider", x: 13, y: 6, dir: "left", when: ["c5", "!c5-toll-riders.won"], talk: [{ script: "c5.tollrider" }] },
        { id: "tollrider.2", who: "tollrider", x: 14, y: 5, dir: "left", when: ["c5", "!c5-toll-riders.won"], talk: [{ script: "c5.tollrider" }] },
        // Quill, by the sign, writing it down
        { id: "quill.c5", who: "quill", x: 8, y: 4, dir: "down", when: ["c5"], talk: [{ when: ["c5.done"], script: "c5.quill.morning" }, { when: ["c5.quill.after.1"], script: "c5.quill.after.again" }, { when: ["c5-brannock.won"], script: "c5.quill.after" }, { when: ["c5.quill.1"], script: "c5.quill.again" }, { script: "c5.quill" }] }
      ],
      talk: {
        brannock: [{ when: ["c5", "c5-toll-riders.won"], script: "c5.brannock.again" }, { when: ["c5", "c5.brannock.asked"], script: "c5.brannock.asked" }, { when: ["c5"], script: "c5.brannock" }],
        gristle: [{ when: ["c5"], script: "c5.gristle.bridge" }]
      },
      hide: { brannock: ["!c5-brannock.won"], gristle: ["!c5-brannock.won"] },
      triggers: [
        // the dogs meet him wherever he comes down to the river
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((y) => ({ x: 4, y, script: "c5.dogs", when: BEFORE_DOGS })),
        // not home: there's nothing there
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => ({ x: 0, y, script: "c5.west", when: ["c5"] })),
        // over the bridge, once it's his to cross; until then, not round Brannock (and never Act I's road on to Halden)
        { x: 23, y: 5, script: "c5.to.town", when: ["c5-brannock.won"] },
        { x: 23, y: 6, script: "c5.to.town", when: ["c5-brannock.won"] },
        ...[5, 6].flatMap((y) => [{ x: 13, y, script: "c5.not.round", when: ["c5", "!c5-brannock.won"] }, { x: 23, y, script: "c5.not.round", when: ["c5", "!c5-brannock.won"] }]),
        ...[4, 7, 9, 10].map((y) => ({ x: 23, y, script: "c5.east.edge", when: ["c5"] })),
        { x: 17, y: 10, script: "c5.south", when: ["c5"] }
      ],
      things: [
        { x: 7, y: 3, talk: [{ when: ["c5-brannock.won"], script: "c5.sign.after" }, { when: ["c5"], script: "c5.sign" }] },
        ...[16, 22].map((x) => ({ x, y: 3, talk: [{ when: ["c5", "c5-brannock.won"], script: "c5.market.window.after" }, { when: ["c5"], script: "c5.market.window" }] })),
        ...[[19, 8], [20, 8], [22, 8], [23, 8], [19, 10], [20, 10]].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0, talk: [{ when: ["c5", "c5.done"], script: "c5.stall.bridge.morning" }, { when: ["c5", "c5-brannock.won"], script: "c5.stall.bridge.after" }, { when: ["c5"], script: "c5.stall.bridge" }] }))
      ]
    }
  };
  var ALL_SHELVES = SHELVES.map((s) => s.flag);
  var CHAPTER5_SCRIPTS = {
    // from the end of Act I's card
    "c5.open": [
      { chapter: 5, title: "The bridge" },
      { set: "c5" },
      { warp: { map: "bramblecross.bridge", x: 1, y: 5, dir: "right" } },
      { checkpoint: true },
      { fade: "in" },
      { narrate: "Eight days up the valley road and back down it, the long way round, sleeping in hedges. He hasn\u2019t eaten properly since the barn, and he doesn\u2019t notice." },
      { narrate: "Pip flew on ahead from the bridge the day he left, and was waiting for him at the top of the valley. She walks at his heel now, and won\u2019t look at him. The field mouse hasn\u2019t come out of the crate since Lowfield." },
      { narrate: "Bramblecross, on market day. The toll is still on the bridge. So is Brannock." }
    ],
    "c5.west": [{ narrate: "Back down the valley is Lowfield. There\u2019s nothing there now but what he left in the top field." }, { back: true }],
    "c5.east.edge": [{ narrate: "Houses, and the backs of the market. The way into town is the road, over the bridge." }, { back: true }],
    "c5.south": [{ narrate: "The path down to the water. Loin isn\u2019t here for the river." }, { back: true }],
    "c5.not.round": [
      { narrate: "Brannock lets the chain swing out across the planks in front of the wheel, and Gristle\u2019s head comes up. Nobody crosses this bridge round Brannock. Through him, or not at all." },
      { back: true }
    ],
    // (two steps in off the edge, so Gristle comes in behind him a length off, not at the screen's edge)
    "c5.to.town": [{ warp: { map: "bramblecross.town", x: 3, y: 9, dir: "right" } }],
    "c5.sign": [{ narrate: "BRAMBLECROSS. BRIDGE TOLL BY ORDER OF THE FAMILY. Somebody\u2019s word under it, the one Marjoram would clip you for, has been painted over. Someone\u2019s painted it back." }],
    "c5.sign.after": [{ narrate: "BRIDGE TOLL BY ORDER OF THE FAMILY. Quill has drawn a line through TOLL in ink, very neatly, with a ruler." }],
    "c5.market.window": [{ narrate: "Shutters, Family gold. Everybody behind them is watching the bridge." }],
    "c5.stall.bridge": [{ narrate: "Nobody\u2019s selling. Everybody on the market side has found a reason to stand still and look at the bridge." }],
    "c5.stall.bridge.after": [{ narrate: "Somebody\u2019s selling again. Nobody\u2019s charging a toll to get to them. People keep stopping on the planks, just to stand there." }],
    "c5.stall.bridge.morning": [{ narrate: "Market\u2019s up early. Half of it is talking about the bridge, and stops when it sees who\u2019s come back over it." }],
    "c5.market.window.after": [{ narrate: "The shutters are open again. The faces behind them are watching Loin now, not the bridge." }],
    /* the dogs */
    "c5.dogs": [
      { if: ["c5-toll-dogs.lost"], then: [
        { narrate: "The dogs are back across the road, sitting, as if nothing happened." }
      ], else: [{ if: ["c5.dogs.met"], then: [
        { narrate: "The dogs are still across the road, shoulder to shoulder, where they were. They haven\u2019t moved an inch." }
      ], else: [
        { narrate: "Two of Brannock\u2019s yard dogs come off the river bank and plant themselves across the road, shoulder to shoulder, hackles up. They don\u2019t bark. They\u2019ve been taught not to." },
        { narrate: "Brindle, heavy in the jaw, a ring of brass on each collar. Family dogs." },
        { say: "pip", text: "...", mood: 0 },
        { set: "c5.dogs.met" }
      ] }] },
      { narrate: "Yard dogs are sprinters: all teeth, then nothing left. Pip and the mouse spin, and a spinner goes round a sprinter. Let them blow up, then hit." },
      { choice: ["Send your pets in", "Back off"], then: [
        [{ run: "c5.dogs.go" }],
        [{ narrate: "The dogs watch him go back up the road. They don\u2019t follow. They don\u2019t need to." }, { back: true }]
      ] }
    ],
    "c5.dogs.go": [{ checkpoint: true }, { fight: "c5-toll-dogs", phase: 1 }],
    "c5.dogs.look": [{ narrate: "Brindle, heavy in the jaw, a ring of brass on each collar. Family dogs." }],
    "c5-toll-dogs.after": [
      { if: ["c5-toll-dogs.won"], then: [
        { narrate: "The first dog goes off up the bank with its tail between its legs. The second thinks better of it, and goes the other way." },
        { walk: "yarddog.1", path: ["up", "up", "up", "up"], together: true, off: true },
        { walk: "yarddog.2", path: ["down", "down", "down", "down", "down"], off: true },
        { narrate: "Pip and the field mouse go up a level each." },
        { say: "brannock", text: "Oi. OI. Those are my dogs.", mood: 1 }
      ], else: [
        { narrate: "The dogs run Pip into the hedge and the mouse back into the crate, and trot back to their places in the road." },
        { narrate: "Up on the bridge Brannock is laughing. You can try again." },
        { back: true }
      ] }
    ],
    /* Quill */
    "c5.quill": [
      { say: "quill", text: "Loin? From Lowfield? We heard. I\u2019m so... we all heard.", mood: 0 },
      { if: ["c5-brannock.p1.won"], then: [
        { say: "quill", text: "Don\u2019t. I saw Gristle go down, and it doesn\u2019t matter. He\u2019s still got the Family behind him.", mood: 0 }
      ], else: [{ if: ["c5-toll-riders.won"], then: [
        { say: "quill", text: "Don\u2019t. I saw the riders go in the river, and it doesn\u2019t matter. He\u2019s still got Gristle, and he\u2019s got the Family behind him.", mood: 0 }
      ], else: [{ if: ["c5-toll-dogs.won"], then: [
        { say: "quill", text: "Don\u2019t. Whatever you\u2019re going to do. The dogs were the easy part. He\u2019s got the riders, and he\u2019s got the Family behind him.", mood: 0 }
      ], else: [
        { say: "quill", text: "Don\u2019t. Whatever you\u2019re going to do. He\u2019s got the riders and the dogs and he\u2019s got the Family behind him.", mood: 0 }
      ] }] }] },
      { say: "loin", text: "Write it down." },
      { set: "c5.quill.1" }
    ],
    "c5.quill.again": [{ narrate: "Quill opens his book, and looks at the page, and doesn\u2019t write anything. His hand\u2019s shaking." }],
    "c5.quill.after": [
      { say: "quill", text: "I wrote it all down. The bridge, the market, the road. Every word.", mood: 0 },
      { say: "quill", text: "I\u2019m not going to send it anywhere.", mood: 0 },
      { set: "c5.quill.after.1" }
    ],
    "c5.quill.morning": [{ narrate: "Quill\u2019s book is shut, and tied with string. He nods at the bridge, at the people crossing it and nobody taking their pennies." }],
    "c5.quill.morning.twice": [{ narrate: "Quill has put his pencil behind his ear, and leaves it there." }],
    "c5.quill.after.again": [{ narrate: "Quill has torn the pages out of his book and is folding them very small, as if small enough would make them go away." }],
    /* the bridge */
    "c5.tollrider": [
      { if: ["c5.tollrider.1"], then: [
        { narrate: "The toll-rider taps the chain wrapped round his bars, and nods at Brannock. He\u2019s said it once." }
      ], else: [{ say: "tollrider", text: "Penny a wheel. Pay the man, or turn round.", mood: 0 }, { set: "c5.tollrider.1" }] }
    ],
    "c5.gristle.bridge": [
      { if: ["c5-brannock.p1.won"], then: [
        { narrate: "Gristle is back up on the end of his chain, slower about it than he was. He isn\u2019t looking at Loin\u2019s face. He\u2019s looking at the mark on his shoulder." }
      ], else: [
        { narrate: "Gristle is standing up on the end of his chain. He isn\u2019t looking at Loin\u2019s face. He\u2019s looking at the mark on his shoulder." }
      ] },
      { say: "gristle", text: "...", mood: 2 }
    ],
    // talked to again on the same visit
    "c5.gristle.bridge.twice": [
      { if: ["c5-brannock.p1.won"], then: [
        { narrate: "Gristle hasn\u2019t moved, except to breathe, and that\u2019s slower than it was. His eyes haven\u2019t moved either." }
      ], else: [
        { narrate: "Gristle hasn\u2019t moved. His eyes haven\u2019t moved either. The chain hasn\u2019t gone slack once." }
      ] }
    ],
    "c5.brannock": [
      { say: "brannock", text: "Toll. Penny a wheel, and you\u2019ve got two.", mood: 0 },
      { say: "brannock", text: "Christ, look at the state of you. Where\u2019d you sleep, a ditch?", mood: 2 },
      { narrate: "Loin doesn\u2019t answer. He doesn\u2019t get off the bike. He\u2019s looking at the chain in Brannock\u2019s fist." },
      { set: "c5.brannock.asked" },
      { run: "c5.brannock.choice" }
    ],
    "c5.brannock.asked": [{ say: "brannock", text: "You again. It\u2019s two pennies now, like I said. Two, or piss off back where you came from.", mood: 0 }, { set: "c5.brannock.two" }, { run: "c5.brannock.choice" }],
    "c5.brannock.choice": [
      { choice: ["Go through him (his toll-riders, then Gristle, then Brannock himself, live on the bike)", "Not yet"], then: [
        [
          { say: "brannock", text: "Lads.", mood: 1 },
          // he comes at Loin wherever Loin stands: up the planks to his face from below, or beside him on the lower lane
          // (beside him on the lower lane, a length to his left, never in front of him or under Brannock)
          { walk: "tollrider.1", to: [[9, 6], [10, 6], [11, 6], [12, 6]], together: true, toward: "loin" },
          { wait: 0.4, walks: true },
          { run: "c5.riders.go" }
        ],
        [{ if: ["c5.brannock.two"], then: [
          { say: "brannock", text: "Thought not. Two pennies. It won\u2019t be cheaper tomorrow.", mood: 2 }
        ], else: [
          { say: "brannock", text: "Thought not. Next time it\u2019s two.", mood: 2 },
          { set: "c5.brannock.two" }
        ] }]
      ] }
    ],
    "c5.riders.go": [
      { checkpoint: true },
      { narrate: "The first toll-rider comes at him off the bridge, standing on the pedals, laughing." },
      { fight: "c5-toll-riders", phase: 2 }
    ],
    "c5-toll-riders.after": [
      { if: ["c5-toll-riders.won"], then: [
        { narrate: "The first one goes off the end of the bridge and down the bank into the river, bike and all. The second remembers he\u2019s needed at home." },
        { walk: "tollrider.2", path: ["right", "right", "right", "right", "right"], together: true, off: true },
        { walk: "tollrider.1", to: [[13, 7]], path: ["down", "down"], off: true },
        { say: "brannock", text: "...Right.", mood: 1 },
        { narrate: "Brannock lets the chain out to its full length." },
        { run: "c5.gristle.in" }
      ], else: [
        { narrate: "They put him on the planks of the bridge and stand on his hands for a bit. Brannock doesn\u2019t even get up." },
        { say: "brannock", text: "Two pennies, next time.", mood: 2 },
        { set: "c5.brannock.two" },
        // and the rider goes back to his place at the end of the bridge
        { walk: "tollrider.1", to: [[13, 6]] },
        { face: "tollrider.1", dir: "left" },
        { narrate: "You can go again. They aren\u2019t going anywhere. Neither is he." }
      ] }
    ],
    "c5.gristle.in": [
      { checkpoint: true },
      { narrate: "Gristle comes off the bridge at your pets with his head down. He doesn\u2019t make a sound." },
      { narrate: "A razorback climbs: he digs in and grinds, and a spinner just glances off him. Push on is Diesel, and Diesel wears a climber down." },
      { fight: "c5-brannock", phase: 1 }
    ],
    "c5-brannock.p1": [
      { if: ["c5-brannock.p1.won"], then: [
        { narrate: "Gristle goes down on the planks and stays down, breathing hard. He looks up at Brannock as if he\u2019s waiting to be told what for." }
      ], else: [
        { narrate: "Gristle stands over your pets until they stop moving, then goes back to Brannock\u2019s boot. He\u2019ll be at his wheel." }
      ] },
      { say: "brannock", text: "Go on, then, bean boy. Catch me.", mood: 2 },
      { narrate: "Brannock gets on his bike. He goes hard at once, three times, trying to break you early. Then he sits on your wheel and talks." },
      { fight: "c5-brannock", phase: 2 }
    ],
    "c5.brannock.again": [
      { say: "brannock", text: "Back for more? It\u2019s two pennies now. Three for the pigeon.", mood: 2 },
      { choice: ["Go again (Brannock, live on the bike)", "Not yet"], then: [
        [{ narrate: "Brannock gets on his bike, grinning." }, { fight: "c5-brannock", phase: 2 }],
        [{ say: "brannock", text: "Take your time. I\u2019m not going anywhere.", mood: 0 }]
      ] }
    ],
    "c5-brannock.after": [
      { if: ["c5-brannock.won"], then: [
        { narrate: "He can\u2019t hold it. Loin chases him off the bridge and through the market, through Ned\u2019s pears and Ama\u2019s bolts of cloth, up the river road past the last houses, and down the other side." },
        { narrate: "At the bottom of the hill Brannock looks back once, and Loin\u2019s there, on his wheel, where he\u2019s been the whole way." },
        { narrate: "Brannock goes into the ditch with his bike on top of him." },
        { fade: "out" },
        { warp: { map: "bramblecross.ditch", x: 12, y: 11, dir: "down" } },
        { run: "c5.ditch" }
      ], else: [
        // (out of the fight to black, and in on the road where he lands, so the line is said over what it says)
        { fade: "out" },
        { warp: { map: "bramblecross.bridge", x: 7, y: 6, dir: "right" } },
        { fade: "in" },
        { narrate: "He drops Loin in the road at the foot of the bridge and freewheels back up onto the planks, laughing, and takes a penny off a woman with a goose while Loin\u2019s still getting his breath." },
        { say: "brannock", text: "Toll\u2019s gone up.", mood: 2 },
        { if: ["c5-brannock.p1.won"], then: [
          { narrate: "He\u2019s back on the bridge. So is Gristle, up on his feet again. You can go again." }
        ], else: [
          { narrate: "He\u2019s back on the bridge, with Gristle at his boot. You can go again." }
        ] }
      ] }
    ],
    /* the ditch */
    "c5.ditch": [
      { checkpoint: true },
      { fade: "in" },
      { narrate: "Loin gets off his bike." },
      { narrate: "He doesn\u2019t remember deciding to. He remembers the stones, and the noise, and that he doesn\u2019t stop when Brannock starts screaming." },
      { narrate: "He breaks Brannock\u2019s hands on the stones, the right and then the left, so he\u2019ll never hold a toll chain again." },
      { say: "brannock.down", text: "You mad little bastard. You mad little fucking...", mood: 1 },
      { say: "brannock.down", text: "What did I do? What the fuck did I DO?", mood: 1 },
      { say: "loin", text: "Lowfield.", mood: 2 },
      { say: "brannock.down", text: "What? The beans? The bean farm? I took a penny off you! I took a fucking PENNY off you!", mood: 2 },
      { narrate: "He\u2019s crying. He\u2019s never heard of it. He says so, over and over, and Loin watches him cry and doesn\u2019t believe a word of it." },
      { run: "c5.ditch.gristle" }
    ],
    "c5.ditch.gristle": [
      { narrate: "Gristle has come down into the ditch. He stands over his master for a long moment." },
      { narrate: "Then he looks at Loin." },
      { say: "gristle", text: "...", mood: 1 },
      { narrate: "The chain runs from his collar to Brannock\u2019s belt. Four years of it. Loin unclips it, and lets it drop in the water." },
      { set: "c5.unclipped" },
      { narrate: "Gristle doesn\u2019t move." },
      { run: "c5.ditch.choice" }
    ],
    "c5.ditch.brannock": [{ run: "c5.ditch.choice" }],
    "c5.ditch.choice": [
      // the three of them framed to the left of the answers' box, above the question's
      { camera: "brannock.ditch+gristle.ditch" },
      { narrate: "Nobody on this road is going to stop him. Up the hill to the Wardens, or let him go, or finish it here." },
      { choice: [
        "The Wardens. He lives.",
        "Let him go. He lives.",
        "Finish him. He dies."
      ], cancel: null, then: [
        [
          { set: "c5.choice" },
          { set: "c5.brannock.wardens" },
          { narrate: "Corin Vale, the Wardens\u2019 post rider, comes down the river road on his round twenty minutes later and finds the two of them." },
          { narrate: "He looks at Brannock\u2019s hands for a long time. Then he puts him across his saddle and walks him up the hill to the post, and doesn\u2019t ask Loin a single question." },
          { fade: "out" },
          { leave: "brannock.ditch" },
          { fade: "in" }
        ],
        [
          { set: "c5.choice" },
          { set: "c5.brannock.free" },
          { narrate: "Loin lets him go. Brannock gets up onto his knees, his hands held to his chest like two dead birds, and goes off along the river on foot, the long way, away from Bramblecross." },
          { narrate: "He doesn\u2019t look back. Nobody in the valley will ever pay him a toll again." },
          { fade: "out" },
          { leave: "brannock.ditch" },
          { fade: "in" }
        ],
        [
          { set: "c5.choice" },
          { set: "c5.brannock.dead" },
          { narrate: "Loin finishes it. It doesn\u2019t take long, and it isn\u2019t clean, and Gristle watches all of it." },
          { narrate: "He rolls the body into the river, and the current takes it round the bend." },
          { narrate: "The river can have what\u2019s left. He hears himself think it before he knows he\u2019s going to. He\u2019s heard someone say it before." },
          { fade: "out" },
          { leave: "brannock.ditch" },
          { fade: "in" }
        ]
      ] },
      { camera: null },
      { narrate: "Loin learns The Ditch and Toll Chain." },
      { narrate: "Gristle is still standing in the ditch when Loin turns for the road. He doesn\u2019t follow." }
    ],
    "c5.gristle.stays": [{ narrate: "Gristle looks at the water where the chain went in. He doesn\u2019t look up." }, { say: "gristle", text: "...", mood: 1 }],
    "c5.gristle.stays.twice": [{ narrate: "Gristle is still watching the water. The water isn\u2019t doing anything." }],
    "c5.ditch.bike": [{ narrate: "Brannock\u2019s bike, in the ditch, its front wheel folded in half. Family black. Gold on the head tube, where the paint isn\u2019t scraped off." }],
    "c5.ditch.stones": [{ narrate: "Stones. Some of them are darker than the others." }],
    "c5.gristle.follows": [
      { narrate: "A mile up the road, there\u2019s a sound behind him. Hooves on the stones, not hurrying." },
      // up the road from the ditch into sight, to a couple of lengths back, and Loin turns round to him
      { walk: "gristle.ditch", to: [[11, 5], [12, 5]], toward: "loin" },
      { narrate: "Gristle. He stops when Loin stops, a few lengths back, and looks at him as if Loin\u2019s the one who\u2019s late." },
      { say: "gristle", text: "...", mood: 1 },
      { set: "gristle" },
      { narrate: "Gristle walks with you now. Nobody told him to. Pip gets up on Loin\u2019s shoulder, as far from him as she can get, and stays there." }
    ],
    // (talked to close, he takes a length back as the line ends; at his length, he stays where he is)
    "c5.gristle.with": [{ say: "gristle", text: "...", mood: 1 }, { narrate: "Gristle keeps a length back from Loin wherever there\u2019s room for one, and takes it back whenever Loin closes it. When Loin stops, he stops. He hasn\u2019t taken his eyes off the brand." }, { set: "c5.gristle.with.1" }],
    "c5.gristle.with.again": [{ narrate: "Gristle looks at the brand. Then at Loin. Then at the brand." }],
    "c5.gristle.with.again.twice": [{ narrate: "Gristle glances back the way they came, the way he used to watch the bridge for Brannock. Nobody back there is Brannock." }],
    // (he followed Loin in and stood through the search: nothing about being away, nor a door he isn't at)
    "c5.gristle.with.after": [{ say: "gristle", text: "...", mood: 0 }, { narrate: "Gristle stood through the whole hour and never once looked at a ledger. He\u2019s looking at the brand again, and keeping his length back where he can." }],
    "c5.gristle.with.after.twice": [{ narrate: "Gristle sniffs at the ink on Loin\u2019s hands, and sneezes, and goes back to watching the brand." }],
    // (wherever Loin talks to him, the Toll Gate's taproom or the street in the dark: he keeps Loin and whatever's coming
    // both in sight)
    "c5.gristle.with.stew": [{ say: "gristle", text: "...", mood: 0 }, { narrate: "Gristle hasn\u2019t touched the turnips. Wherever Loin stops, Gristle stops where he can see Loin and whatever might be coming at once, and keeps a length back where there\u2019s room, to keep it so." }],
    "c5.gristle.with.stew.twice": [{ narrate: "Gristle\u2019s eyes go to the nearest shadow, then the brand, then the shadow again." }],
    "c5.gristle.with.morning": [{ say: "gristle", text: "...", mood: 0 }, { narrate: "Gristle was awake before Loin, and if he slept at all he did it on his feet, facing the door. He keeps his length back, where there\u2019s room, and waits to see which way Loin goes." }],
    "c5.gristle.with.morning.twice": [{ narrate: "Gristle yawns, all tusks, and pretends he didn\u2019t." }],
    "c5.pip.after": [{ say: "pip", text: "...", mood: 0 }, { narrate: "Pip won\u2019t look at the ditch. She looks at you instead, the way she looks at a cat." }],
    "c5.pip": [{ say: "pip", text: "...", mood: 0 }, { narrate: "Pip looks at you, then at the bridge, then at you. She\u2019s not going to tell you not to." }],
    /* the town */
    "c5.east": [{ narrate: "The road out east, up toward the Sawtooth. Not yet. Whatever\u2019s in the counting house first." }, { back: true }],
    "c5.east.dusk": [{ narrate: "The Sawtooth road, going up into the dark. Not tonight. Fell said bed, and for once Loin\u2019s legs agree with somebody." }, { back: true }],
    "c5.east.later": [{ narrate: "The Sawtooth road. Chapter 6 isn\u2019t built yet; this is as far as the story goes for now." }, { back: true }],
    "c5.post.sign": [{ narrate: "THE WARDENS\u2019 POST, BRAMBLECROSS. Under it, in chalk: CLOSED FOR DINNER. Under that, older chalk: CLOSED." }],
    "c5.counting.sign": [{ narrate: "THE FAMILY. COUNTING HOUSE. Under it their seal, in gold leaf: a hog in a ring, his tail curled round inside it. Somebody has spat on it, and somebody has wiped it off." }],
    "c5.inn.sign": [{ narrate: "THE TOLL GATE. ROOMS. STEW. A painted bridge, a painted gate across it, and a painted hog in Family gold with his hand out." }],
    "c5.post.door": [{ narrate: "Locked. There\u2019s a bell. There\u2019s a note on the bell: DO NOT RING." }],
    "c5.post.sign.morning": [{ narrate: "THE WARDENS\u2019 POST, BRAMBLECROSS. FOR DINNER has been rubbed out since last night. The older chalk is still there: CLOSED." }],
    "c5.post.door.morning": [{ narrate: "Still locked. The note\u2019s gone off the bell, and somebody has tied the clapper up with string instead." }],
    "c5.bakery.door": [{ narrate: "Warm through the wood. Loin\u2019s stomach turns over at the smell, hard enough to hurt." }],
    "c5.bakery.door.bread": [{ narrate: "Warm through the wood. Loin\u2019s stomach still turns over at the smell. Half a loaf hasn\u2019t touched eight days." }],
    "c5.bakery.door.stew": [{ narrate: "Shut for the night, the ovens banked, still warm through the wood. Three bowls of turnip in him, and Loin\u2019s stomach still sits up at the smell." }],
    "c5.bakery.door.morning": [{ narrate: "Warm through the wood, and the smell of the next batch. For the first time in nine days, Loin\u2019s stomach doesn\u2019t say anything about it." }],
    "c5.trough": [{ narrate: "A horse trough. Loin puts his whole head in it, and keeps it there until he has to come up." }],
    "c5.window": [{ narrate: "Faces, and then no faces, as the shutters go to. Bramblecross has seen what came over the bridge." }],
    "c5.window.counting.dusk": [{ narrate: "One lamp lit. Ledgers all over the floor, and in the middle of them a small man at his desk, writing, as if they were on the shelves." }],
    "c5.window.counting": [{ narrate: "Ledgers floor to ceiling, and a small man at a desk with his head down, writing. He doesn\u2019t look up at the window." }],
    "c5.window.bakery": [{ narrate: "Racks of loaves, and a floury handprint on the glass where somebody leaned to watch the bridge." }],
    "c5.window.bakery.night": [{ narrate: "Dark. The racks are empty. The handprint\u2019s still on the glass." }],
    "c5.window.inn": [{ narrate: "The Toll Gate\u2019s taproom. A fire, a few backs, and every one of them was turned to the window a moment ago." }],
    "c5.window.morning": [{ narrate: "Morning. People going about their business, and all of them doing it a long way from Loin." }],
    "c5.stall.morning": [{ narrate: "Swept, and set out again. Fresh pears, and a new bolt of blue cloth, folded. Nobody says a word about yesterday." }],
    "c5.stall.night": [{ narrate: "Shuttered for the night, and a sheet roped over Ned\u2019s cart. The pears in the gutter are still in the gutter." }],
    "c5.stall": [{ narrate: "Pears in the gutter, a bolt of blue cloth trodden flat. The stalls Brannock went through, and then Loin." }],
    "c5.hollis": [
      // (the morning's news, whether or not Loin asked him the day before)
      { if: ["c5.brannock.wardens", "c5.done"], then: [
        { say: "warden", text: "Brannock\u2019s still in the back. The doctor\u2019s been. He\u2019ll not hold a cup again, never mind a chain.", mood: 0 },
        { say: "warden", text: "He fell off his bike. It\u2019s in the book now, so that\u2019s what happened.", mood: 0 }
      ], else: [{ if: ["c5.brannock.wardens"], then: [
        { say: "warden", text: "Corin brought Brannock up across his saddle. He\u2019s in the back, and he\u2019s not holding anything with those hands again.", mood: 0 },
        { say: "warden", text: "I\u2019ve written down that he fell off his bike. I\u2019ve not written down where you were.", mood: 0 }
      ], else: [{ if: ["c5.brannock.dead"], then: [
        { if: ["c5.done"], then: [
          { say: "warden", text: "Post\u2019s shut. A lad from the bend says the river had something in it yesterday afternoon. There\u2019s men out in a boat now. I\u2019ve not been down to look.", mood: 0 }
        ], else: [
          { say: "warden", text: "Post\u2019s shut. A lad from the bend says the river had something in it this afternoon. I\u2019ve not been down to look.", mood: 0 }
        ] }
      ], else: [{ if: ["c5.brannock.free"], then: [
        { if: ["c5.done"], then: [
          { say: "warden", text: "Post\u2019s shut. Brannock was seen on the river path at first light, on foot, a long way off and going further, holding his hands like that. Nobody stopped him.", mood: 0 }
        ], else: [
          { say: "warden", text: "Post\u2019s shut. A lad saw Brannock on the river path an hour since, on foot, going away from town, holding his hands like that. Nobody stopped him.", mood: 0 }
        ] }
      ], else: [
        { say: "warden", text: "Post\u2019s shut to callers. Unless you\u2019ve something to report.", mood: 0 }
      ] }] }] }] },
      // (asked once: met again in the morning, the news is all he has)
      { if: ["c5.hollis.1"], then: [], else: [
        { say: "loin", text: "Where were you? Midsummer. Where were the Wardens?" },
        { say: "warden", text: "Where we always are, son. Halden, mostly.", mood: 0 }
      ] },
      { set: "c5.hollis.1" },
      { if: ["c5.done"], then: [{ set: "c5.hollis.morning.1" }] }
    ],
    "c5.hollis.night": [{ narrate: "Sergeant Hollis is locking up the post for the night. He tries the lock twice, and doesn\u2019t look round." }],
    "c5.hollis.night.twice": [{ narrate: "Hollis puts the key in his pocket, takes it out to look at it, and puts it back." }],
    "c5.hollis.again": [{ narrate: "Sergeant Hollis looks at the brand on Loin\u2019s shoulder, then at the counting house, and then at nothing at all." }],
    "c5.corin": [
      { if: ["c5.brannock.wardens"], then: [
        { say: "corin", text: "He cried all the way up the hill. I didn\u2019t ask you anything down there, and I\u2019m not going to now.", mood: 0 }
      ] },
      { say: "corin", text: "Loin. I took a letter up to your farm, once. A big one, for Barnaby.", mood: 0 },
      { say: "corin", text: "I go past it twice a week. I don\u2019t look any more.", mood: 0 },
      { set: "c5.corin.1" }
    ],
    "c5.corin.night": [{ narrate: "Corin has nowhere left to take his satchel tonight. He nods at Loin, once, and looks at the inn." }],
    "c5.corin.night.twice": [{ narrate: "Corin has started on the straps of his satchel again. It\u2019s that or go home." }],
    "c5.corin.again": [{ narrate: "Corin is doing up the straps on his satchel, and undoing them, and doing them up again." }],
    "c5.corin.morning": [
      { if: ["c5.corin.morning.1"], then: [
        { narrate: "Corin is reading the address on a letter for the third time, so he doesn\u2019t have to watch which way Loin goes." }
      ], else: [
        { say: "corin", text: "Sawtooth road\u2019s east. Steepest road in the valley. Go steady on the first mile. Everybody goes too hard on the first mile.", mood: 0 },
        { set: "c5.corin.morning.1" }
      ] }
    ],
    "c5.doorguard": [
      { say: "doorguard", text: "Counting house. Family business. Hop it.", mood: 0 },
      { say: "loin", text: "It\u2019s my business." },
      { choice: ["Move him (the door guard, live on the bike)", "Not yet"], then: [
        [{ run: "c5.doorguard.go" }],
        [{ narrate: "The door guard folds his arms. He has very large arms." }]
      ] }
    ],
    // (after a loss: they've met, so no opener; going again, straight to it. Thrown into the street, Loin coming back up
    // is "Back already?", once a loss; walked off and back again later, a shorter line; asked again where he stands,
    // without going anywhere, "Still here?" (`.twice`))
    "c5.doorguard.again": [
      { if: ["c5.doorguard.back"], then: [
        { say: "doorguard", text: "You again.", mood: 0 },
        { choice: ["Move him (the door guard, live on the bike)", "Not yet"], then: [
          [{ run: "c5.doorguard.go.again" }],
          [{ narrate: "The door guard settles his weight back against the door, and waits." }]
        ] }
      ], else: [
        { say: "doorguard", text: "Back already? The street not to your liking?", mood: 0 },
        { set: "c5.doorguard.back" },
        { choice: ["Move him (the door guard, live on the bike)", "Not yet"], then: [
          [{ run: "c5.doorguard.go.again" }],
          [{ narrate: "The door guard folds his arms again. They haven\u2019t got any smaller." }]
        ] }
      ] }
    ],
    "c5.doorguard.again.twice": [
      { say: "doorguard", text: "Still here?", mood: 0 },
      { choice: ["Move him (the door guard, live on the bike)", "Not yet"], then: [
        [{ run: "c5.doorguard.go.again" }],
        [{ narrate: "The door guard doesn\u2019t bother unfolding his arms this time." }]
      ] }
    ],
    "c5.hat": [{ narrate: "His hat. He didn\u2019t come back for it." }],
    // the first time Loin comes back out after the hour: the step's empty
    "c5.doorguard.gone": [
      { set: "c5.doorguard.gone" },
      // (a save from before the hat was left: it's there by the time the line points at the wall)
      { set: "c5.doorguard.left" },
      { narrate: "The bit of wall where the door guard sat is empty but for his hat. Wherever he went, he went slowly, one hand on the wall." }
    ],
    "c5.doorguard.go.again": [
      { checkpoint: true },
      { narrate: "The door guard rolls his shoulders, one and then the other, and comes down off the step." },
      { fight: "c5-counting-house", phase: 2 }
    ],
    // a reload mid-fight comes back to the door, not to the last map change
    "c5.doorguard.go": [
      { checkpoint: true },
      { say: "doorguard", text: "I saw what you did to Brannock\u2019s lads. I\u2019m not Brannock\u2019s lads.", mood: 0 },
      { fight: "c5-counting-house", phase: 2 }
    ],
    "c5-counting-house.after": [
      { if: ["c5-counting-house.won"], then: [
        // (off the step to a bit of wall with nobody a tile off it, sat, before the line says so: two along to the left
        // when that's clear, else along the wall the other way; round Loin and Gristle, never through them)
        { walk: "doorguard", to: DOORGUARD_SEATS.map((x) => [x, 6]), apart: true, marks: "c5.doorguard.seat" },
        { face: "doorguard", dir: "down" },
        { look: "doorguard", as: "doorguard.sat" },
        { narrate: "The door guard sits down against the wall, holding his ribs, and decides the books can look after themselves." },
        { fade: "out" },
        { leave: "doorguard" },
        { set: "c5.doorguard.left" },
        { warp: { map: "bramblecross.counting", x: 7, y: 6, dir: "up" } },
        { fade: "in" },
        { run: "c5.fell" }
      ], else: [
        // (out on the road below the step, looking back up at the door, Gristle coming after him; the line over it)
        { fade: "out" },
        { warp: { map: "bramblecross.town", x: 13, y: 9, dir: "up" } },
        { fade: "in" },
        { unset: "c5.doorguard.back" },
        { narrate: "He takes Loin by the back of the neck and the seat of his shorts and throws him into the street." },
        { say: "doorguard", text: "Hop. It.", mood: 0 },
        { narrate: "You can go again. He isn\u2019t going anywhere." }
      ] }
    ],
    "c5.bryn": [
      { if: ["c5.done"], then: [
        { if: ["c5.bread.night"], then: [
          { say: "bryn", text: "Ate the cold one already, I\u2019ll bet. Here, this one\u2019s still hot.", mood: 0 }
        ], else: [
          { say: "bryn", text: "Heard you ate Wenna out of turnips last night. Take this for the road anyway.", mood: 0 }
        ] },
        { say: "loin", text: "The Sawtooth." },
        { say: "bryn", text: "Then you\u2019ll want two. Pay me when you\u2019re... when you\u2019re back.", mood: 0 },
        { narrate: "Two loaves, still hot. Loin puts them in the crate. The field mouse is into the first one before the lid\u2019s shut." },
        { set: "c5.bread.morning" }
      ], else: [{ if: ["c5.stew"], then: [
        // (first met after the stew, out on her step while the ovens cool)
        { say: "bryn", text: "Wenna\u2019s turnips, was it? Here. Something for the morning.", mood: 0 },
        { say: "loin", text: "I\u2019ve eaten." },
        { say: "bryn", text: "No, take it. Pay me when you\u2019re... when you\u2019re better.", mood: 0 },
        { narrate: "The last loaf of the day, gone cold. Loin puts it in the crate. The field mouse is into it before the lid\u2019s shut." },
        { set: "c5.bread.night" }
      ], else: [
        { say: "bryn", text: "You look like you\u2019ve not eaten in a week.", mood: 0 },
        { say: "loin", text: "Eight days." },
        { say: "bryn", text: "Then that\u2019s yours. No, take it. Pay me when you\u2019re... when you\u2019re better.", mood: 0 },
        { narrate: "A loaf, still hot. Loin eats half of it standing in the street and puts the other half in the crate. The field mouse comes out for it. It\u2019s the first time in eight days." }
      ] }] },
      { set: "c5.bread" }
    ],
    "c5.bryn.night": [{ narrate: "Bryn is out on her step while the ovens cool, a shawl round her, and pretends not to see Loin\u2019s still up." }],
    "c5.bryn.night.twice": [{ narrate: "Bryn tucks the shawl tighter and says, to the street, that some people need their sleep." }],
    "c5.bryn.after": [{ say: "bryn", text: "Don\u2019t thank me. Just don\u2019t make a mess of my shop.", mood: 0 }],
    "c5.bryn.morning.after": [{ say: "bryn", text: "Go on, while they\u2019re hot. And go steady on that mountain. I want paying.", mood: 0 }],
    "c5.pim": [
      { if: ["c5.brannock.dead"], then: [
        { say: "pim", text: "Is it true about Brannock? Everyone\u2019s saying. Is he really... is he? Can I see your shoulder? Is that the Family\u2019s?", mood: 0 }
      ], else: [
        { say: "pim", text: "Did you really do Brannock? Did you? Can I see your shoulder? Is that the Family\u2019s?", mood: 0 }
      ] },
      { say: "pim", text: "My mam says if I talk to you she\u2019ll skin me. MAM. I\u2019m not talking to him.", mood: 0 },
      { set: "c5.pim.1" }
    ],
    "c5.pim.morning": [{ narrate: "Pim is on the step with a slice of bread, pretending not to be waiting for Loin to come by." }],
    "c5.pim.morning.twice": [{ narrate: "Pim takes a very big bite of his bread, so that nobody can expect him to say anything." }],
    "c5.pim.night": [{ narrate: "Pim should be in bed. He\u2019s still out in the street, in case Loin does something else." }],
    "c5.pim.night.twice": [{ narrate: "From a window up the street, somebody calls Pim\u2019s name in a voice that means it. Pim doesn\u2019t move." }],
    "c5.pim.again": [{ narrate: "Pim has edged a bit nearer than he was, and is very busy looking at the sky." }],
    "c5.ned": [
      { if: ["c5.done"], then: [
        { say: "ned", text: "You went through my pears yesterday. Through them. Every one.", mood: 0 }
      ], else: [
        { say: "ned", text: "You went through my pears. Through them. Every one.", mood: 0 }
      ] },
      { narrate: "He looks at Loin properly, then, and stops being angry." },
      { say: "ned", text: "Here. Go on. Don\u2019t tell...", mood: 0 },
      { narrate: "He stops. He knows who he was going to say. He gives Loin the pear anyway." },
      { narrate: "Loin eats it in four bites, standing up, the way Barnaby never let him." },
      { set: "c5.pear" }
    ],
    "c5.ned.morning": [{ narrate: "Ned has a cart of new pears, and puts the best one on the end, where Loin will pass it. He doesn\u2019t look up." }],
    "c5.ned.morning.twice": [{ narrate: "Ned turns the best pear so its good side faces the road." }],
    "c5.ned.night": [{ narrate: "Ned has roped a sheet over his cart for the night, and hasn\u2019t gone home. The pears in the gutter are still in the gutter." }],
    "c5.ned.night.twice": [{ narrate: "Ned looks over at the knots on the sheet, as if the cart might go somewhere in the night." }],
    "c5.ned.after": [{ narrate: "Ned is picking pears out of the gutter, one at a time, and putting them back on the cart as if he could still sell them." }],
    "c5.ama": [
      // (first met after the stew: her stall shut, the tape still round her neck)
      { if: ["c5.stew", "!c5.done"], then: [{ narrate: "Ama\u2019s stall is shuttered, but the tape is still round her neck. Habit." }] },
      { say: "ama", text: "Arms out. No...", mood: 0 },
      { narrate: "She stops with the tape in her hands. She\u2019s looking at his shoulder." },
      { say: "ama", text: "Who did that to you, love?", mood: 0 },
      { say: "loin", text: "You know who." },
      { narrate: "She opens her mouth, and closes it, and puts the tape away." },
      { set: "c5.ama.1" }
    ],
    "c5.ama.morning": [{ narrate: "Ama is setting out new cloth. She holds a length of it up against nothing, the shape of his shoulders, and puts it down again." }],
    "c5.ama.morning.twice": [{ narrate: "Ama measures the cloth again. It hasn\u2019t got any longer." }],
    "c5.ama.night": [{ narrate: "Ama\u2019s shutters are up, and she keeps looking back at them as if they might come down again. One bolt of trodden cloth is folded away behind them; the other still lies where it was trodden." }],
    "c5.ama.night.twice": [{ narrate: "Ama reaches back and tries a shutter. It holds. She looks at the cloth in the road, and leaves it there." }],
    "c5.ama.again": [{ narrate: "Ama is folding the trodden cloth very carefully, so as not to look at you." }],
    /* the counting house */
    "c5.fell": [
      { checkpoint: true },
      { narrate: "Tobin Fell doesn\u2019t run. He\u2019s a small exact man with reading glasses on a chain, and he finishes the line he\u2019s writing before he looks up." },
      { say: "fell", text: "You\u2019ll be from Lowfield.", mood: 0 },
      { say: "loin", text: "You know what you did.", mood: 2 },
      { narrate: "Fell looks at the mark on Loin\u2019s shoulder for a long time. He takes his glasses off to do it, and then puts them back on and looks again." },
      { say: "fell", text: "That\u2019s not ours.", mood: 0 },
      { say: "loin", text: "Don\u2019t." },
      { say: "fell", text: "The Family has never marked anyone. Not once, in thirty years of my books. And the iron\u2019s wrong. Look at the tail of it. Whoever made that has heard our seal described, and never seen it.", mood: 0 },
      // across the room to the desk before the blow, so the fist lands where the split is
      { walk: "loin", to: [[6, 5], [7, 5], [5, 5]], toward: "fell" },
      { shake: 0.4 },
      { set: "c5.desk.split" },
      { narrate: "Loin hits the desk hard enough to split the top. Fell doesn\u2019t flinch. He waits." },
      { say: "fell", text: "I\u2019m sorry about Marjoram.", mood: 0 },
      { say: "fell", text: "She was the most honest rider who ever brought me a haul. To the penny, every time, for twenty years. You don\u2019t know how rare that is.", mood: 0 },
      { narrate: "Loin doesn\u2019t hear the rest." },
      // round the desk to the back wall, to the first bay along it (Halden), facing the spines
      { walk: "loin", to: [[3, 2], [4, 2], [10, 2], [9, 2]], facing: "up" },
      { narrate: "He\u2019s already at the shelves." },
      { set: "c5.fell" }
    ],
    "c5.fell.again": [
      { if: ["c5.fell.again.1"], then: [
        { narrate: "Fell dips his pen. He\u2019s said it once. He doesn\u2019t look like a man who says things twice." }
      ], else: [
        { say: "fell", text: "The Lowfield page isn\u2019t on those shelves.", mood: 0 },
        { narrate: "He says it the way you\u2019d say it looks like rain. He doesn\u2019t say where it is." },
        { set: "c5.fell.again.1" }
      ] }
    ],
    "c5.fell.shelves": [
      { say: "fell", text: "By region, the back wall. Halden, the Pan, the Sawtooth, the Valley, left to right. Mind the spines.", mood: 0 },
      { narrate: "He goes back to his line. He doesn\u2019t seem worried about what Loin will find. That\u2019s the worst part." },
      { set: "c5.fell.told" }
    ],
    // (from behind him, at the back wall: he doesn't turn round, and the shelves are the ones Loin's standing at)
    "c5.fell.shelves.behind": [
      { narrate: "Fell doesn\u2019t turn round." },
      { say: "fell", text: "You\u2019re standing at them. By region: Halden, the Pan, the Sawtooth, the Valley, left to right. Mind the spines.", mood: 0 },
      { narrate: "He goes back to his line. He doesn\u2019t seem worried about what Loin will find. That\u2019s the worst part." },
      { set: "c5.fell.told" }
    ],
    "c5.fell.shelves.again.behind": [{ narrate: "Fell doesn\u2019t turn round. He says left to right to his ledger, and goes on writing." }],
    "c5.fell.shelves.again": [{ narrate: "Fell points his pen at the back wall without looking up. Left to right. He goes on writing." }],
    "c5.fell.bed": [
      { if: ["c5.fell.bed.1"], then: [
        { narrate: "Fell blots his line, and doesn\u2019t look up, and points his pen at the door." }
      ], else: [
        { narrate: "Fell doesn\u2019t look up from the clean page." },
        { say: "fell", text: "You\u2019ve eaten. Now bed, Lowfield. I\u2019m paying Wenna for a room, not for you to stand about in my counting house.", mood: 0 },
        { set: "c5.fell.bed.1" }
      ] }
    ],
    // (talked to from behind, at the shelves over his shoulder)
    "c5.fell.bed.behind": [
      { if: ["c5.fell.bed.1"], then: [
        { narrate: "Fell blots his line, and doesn\u2019t turn round, and points his pen past his own ear at the door." }
      ], else: [
        { narrate: "Fell doesn\u2019t turn round from the clean page." },
        { say: "fell", text: "You\u2019ve eaten. Now bed, Lowfield. I\u2019m paying Wenna for a room, not for you to read over my shoulder.", mood: 0 },
        { set: "c5.fell.bed.1" }
      ] }
    ],
    "c5.fell.after": [{ narrate: "Fell has turned to a clean page and is writing on it, as if the room weren\u2019t on the floor around him." }, { say: "fell", text: "Wenna will have the stew on. Go on.", mood: 0 }, { set: "c5.fell.after.1" }],
    "c5.fell.after.again": [{ narrate: "Fell taps his pen toward the street without looking up. The Toll Gate. The stew." }],
    "c5.fell.morning": [
      { if: ["c5.fell.morning.1"], then: [
        { narrate: "Fell turns a page." },
        { say: "fell", text: "The Sawtooth\u2019s east, Lowfield. You\u2019ve read the ledger. You don\u2019t need me to tell you.", mood: 0 }
      ], else: [
        { say: "fell", text: "Morning, Lowfield. Wenna says you shouted the Toll Gate down in your sleep. I didn\u2019t sleep at all.", mood: 0 },
        { narrate: "Every ledger is back on its shelf, in order. He\u2019s written down that he put them there." },
        { set: "c5.fell.morning.1" }
      ] }
    ],
    "c5.shelf.halden": [
      { narrate: "HALDEN. Rents, and toll receipts, and a long list of Warden officers with a sum beside every name. On the floor." },
      { set: "c5.shelf.halden" },
      { run: "c5.shelves" }
    ],
    "c5.shelf.pan": [
      { narrate: "THE PAN. Salt, horses, fines paid at the start line, and a race that was fixed four years running. On the floor." },
      { set: "c5.shelf.pan" },
      { run: "c5.shelves" }
    ],
    "c5.shelf.sawtooth": [
      { narrate: "THE SAWTOOTH. One farm at the top, MOTHER AGATHE in a big round hand, and more money going up that mountain than all the rest of the valley put together." },
      { narrate: "Loin reads the name twice. Then the ledger goes on the floor." },
      { set: "c5.shelf.sawtooth" },
      { run: "c5.shelves" }
    ],
    "c5.shelf.valley": [
      { narrate: "THE VALLEY. Bramblecross, Ferrow, Coldharbour... Lowfield should be next. There\u2019s a stub where the page was, cut close to the spine with a very sharp knife." },
      { set: "c5.shelf.valley" },
      { run: "c5.shelves" }
    ],
    "c5.shelf.done": [{ narrate: "On the floor now, with the rest." }],
    "c5.shelf.morning": [{ narrate: "Back on the shelf, spine by spine, in Fell\u2019s order. You\u2019d never know. That\u2019s the point." }],
    // after each shelf but the last, how many are left (the shelves can be searched in any order)
    "c5.shelves": [
      { set: "c5.shelf.any" },
      { if: ALL_SHELVES, then: [{ run: "c5.ledgers" }], else: [
        { if: ["c5.shelf.n2"], then: [{ set: "c5.shelf.n3" }, { narrate: "One shelf left." }], else: [
          { if: ["c5.shelf.n1"], then: [{ set: "c5.shelf.n2" }, { narrate: "Two shelves left." }], else: [
            { set: "c5.shelf.n1" },
            { narrate: "Three shelves left." }
          ] }
        ] }
      ] }
    ],
    "c5.ledgers": [
      { narrate: "Then he tears the counting house apart. Every drawer, the cabinet, the strongbox, the boards under the desk. It takes an hour." },
      { narrate: "Fell sits on his stool through all of it, with his hands folded, and lifts his feet when Loin needs the floor." },
      { say: "loin", text: "Where is it?", mood: 2 },
      { say: "fell", text: "Not here.", mood: 0 },
      { narrate: "It\u2019s the truth. It isn\u2019t the answer. Loin knows the difference, and can\u2019t make him give the other one." },
      { say: "fell", text: "Go to bed, Lowfield. The Toll Gate has rooms. Tell Wenna I\u2019m paying.", mood: 0 },
      { set: "c5.ledgers" },
      { set: "dusk" }
    ],
    "c5.desk": [{ narrate: "Fell\u2019s desk. A ledger open at today, a pen, a blotter, and the split where Loin\u2019s fist went." }],
    "c5.desk.after": [{ narrate: "The split runs right across the desk top. Fell has put his blotter over the worst of it, and his elbow on the blotter." }],
    "c5.strongbox": [{ narrate: "An iron strongbox. Locked. Loin will come back to it." }],
    "c5.desk.morning": [{ narrate: "Fell\u2019s desk, the split in its top still there. He\u2019s laid a ruler along it and goes on writing over it." }],
    "c5.strongbox.morning": [{ narrate: "The strongbox, shut again, the lid hammered back down near enough flat. Coins, seals, receipts. Still no page." }],
    "c5.strongbox.after": [{ narrate: "The strongbox, open, the lid bent back. Coins, and seals, and receipts. No page." }],
    "c5.cabinet": [{ narrate: "Pigeonholes, every one with a name in Fell\u2019s small square hand. None of them says Lowfield." }],
    "c5.cabinet.after": [{ narrate: "Pigeonholes, every one pulled out and emptied on the floor. Fell\u2019s small square hand on every slip, and none of them says Lowfield." }],
    "c5.cabinet.morning": [{ narrate: "Every slip back in its hole, every hole back in order. Fell must have been up all night. None of them says Lowfield. None of them ever did." }],
    /* the Toll Gate */
    "c5.wenna": [
      { say: "wenna", text: "Rooms are a shilling. Stew\u2019s a penny. You look like you can\u2019t afford either.", mood: 0 },
      { narrate: "She\u2019s right." },
      { set: "c5.wenna.1" }
    ],
    "c5.wenna.again": [{ say: "wenna", text: "Still a shilling. I don\u2019t do it cheaper for staring.", mood: 0 }],
    "c5.wenna.stew": [
      { say: "wenna", text: "Fell sent his boy round. You\u2019re paid for. Sit down.", mood: 0 },
      { narrate: "The stew is mostly turnip. Loin eats three bowls of it, and Pip eats the bread, and Gristle stands between him and the door, and nobody comes in." },
      { say: "wenna", text: "The bed in the back corner\u2019s yours. It\u2019s the only one I\u2019ve got that isn\u2019t let.", mood: 0 },
      { set: "c5.stew" }
    ],
    "c5.wenna.after": [{ say: "wenna", text: "Bed. You\u2019re asleep on your feet.", mood: 0 }],
    "c5.wenna.morning": [
      { if: ["c5.wenna.morning.1"], then: [
        { say: "wenna", text: "Room\u2019s paid till tonight. After that you\u2019re Fell\u2019s problem, not mine.", mood: 0 }
      ], else: [{ if: ["c5.brannock.dead"], then: [
        { say: "wenna", text: "You talked in your sleep. All night. About the river, mostly. I won\u2019t say what else.", mood: 0 }
      ], else: [
        { say: "wenna", text: "You talked in your sleep. All night. I won\u2019t say what.", mood: 0 }
      ] }, { set: "c5.wenna.morning.1" }] }
    ],
    "c5.jem": [
      { say: "jem", text: "Saw you come through the market like the devil was behind you. Then I saw what was in front of you.", mood: 0 },
      { say: "jem", text: "I drove cattle past Lowfield twenty years. Best beans in the valley. I\u2019m sorry, son.", mood: 0 },
      { set: "c5.jem.1" }
    ],
    "c5.jem.again": [{ narrate: "Jem raises his mug an inch toward you, and drinks, and doesn\u2019t say anything else." }],
    "c5.hearth": [{ narrate: "The fire. Loin stands too close to it, until his shins burn, and doesn\u2019t move." }],
    "c5.inn.bar": [{ narrate: "The end of Wenna\u2019s bar, worn pale where forty years of elbows have leaned on it. Her side of it is hers. She\u2019s watching your hands." }],
    "c5.inn.table": [{ narrate: "Rings from a hundred mugs, and a hog\u2019s name carved in the wood. Someone\u2019s carved a line through it." }],
    // the windows are in the back wall: the yard, and the backs of the houses along the same side of the street
    "c5.inn.window": [{ narrate: "Out of the back, the yard going dark. Along the backs of the houses, two doors down, past the bakery, one window still lit: the counting house." }],
    "c5.inn.window.day": [{ narrate: "Out of the back: a yard, a woodpile, and a goat on the woodpile looking in. The street\u2019s on the other side of the house." }],
    "c5.inn.window.morning": [{ narrate: "Out of the back, the yard in the morning sun, the goat still on the woodpile, and over the roofs to the east, the Sawtooth." }],
    "c5.bed.wenna": [{ narrate: "A bed, made up. Not his. Wenna is watching him from behind the counter, and she hasn\u2019t said yet whose it is." }],
    "c5.bed.notyet": [{ narrate: "A bed. Loin can\u2019t remember the last one. Not yet: there\u2019s the counting house first." }],
    "c5.bed.morning": [{ narrate: "Wenna has made the bed again already, tight as a drum, as if she knows what he did to the last lot of sheets." }],
    "c5.sleep": [
      { fade: "out" },
      { narrate: "He sleeps for fourteen hours, and dreams of the barn, and wakes up with his fists shut so tight his hands won\u2019t open." },
      { narrate: "Fell\u2019s people are frightened, and frightened people talk. By morning the whole inn has it: the big money goes up the Sawtooth, to the farm at the top, to Mother Agathe." },
      { narrate: "Jem says she feeds every rider who makes it up her mountain, and feeds them well. Wenna says she rides them into the ground on the way back down, and nobody has ever passed her." },
      { if: ["c5.brannock.wardens"], then: [{ narrate: "And the Wardens have a man in the back of the post with no use in his hands, and nobody will say his name." }] },
      { if: ["c5.brannock.free"], then: [{ narrate: "And somebody saw Brannock on the river path at first light, walking, a long way from Bramblecross and not looking back." }] },
      { if: ["c5.brannock.dead"], then: [{ narrate: "And there are men out in a boat at the bend, dragging the river, and they aren\u2019t finding anything." }] },
      { unset: "dusk" },
      { set: "c5.done" },
      { warp: { map: "bramblecross.inn", x: 11, y: 1, dir: "down" } },
      { fade: "in" },
      { narrate: "The Sawtooth, then. A woman at the top of a mountain, and all the Family\u2019s money going up to her." }
    ]
  };

  // ../CrankHog/src/core/campaign/world/extend.ts
  function extendMap(map, adds) {
    const npcs = map.npcs.map((n2) => {
      const more = adds.talk?.[n2.id];
      const when = adds.hide?.[n2.id];
      if (!more && !when) return n2;
      return { ...n2, talk: [...more ?? [], ...n2.talk], when: when ? [...n2.when ?? [], ...when] : n2.when };
    });
    const things = [...map.things ?? []];
    for (const t of adds.things ?? []) {
      const i = things.findIndex((o) => o.x === t.x && o.y === t.y);
      const old = things[i];
      if (old) things[i] = { ...old, talk: [...t.talk, ...old.talk] };
      else things.push(t);
    }
    return {
      ...map,
      npcs: [...npcs, ...adds.npcs ?? []],
      things,
      triggers: [...adds.triggers ?? [], ...map.triggers ?? []],
      warps: [...adds.warps ?? [], ...map.warps],
      decor: [...map.decor ?? [], ...adds.decor ?? []]
    };
  }
  function extendAll(maps, adds) {
    const out = { ...maps };
    for (const set of adds) for (const [id, a] of Object.entries(set)) {
      const m2 = out[id];
      if (m2) out[id] = extendMap(m2, a);
    }
    return out;
  }

  // ../CrankHog/src/core/campaign/world/index.ts
  var MAPS = extendAll(
    {
      [FARMHOUSE.id]: FARMHOUSE,
      [FARMYARD.id]: FARMYARD,
      [BARN.id]: BARN,
      [BRIDGE.id]: BRIDGE,
      [LANE.id]: LANE,
      [GREEN2.id]: GREEN2,
      [TOWN2.id]: TOWN2,
      [COUNTING.id]: COUNTING,
      [INN.id]: INN,
      [DITCH.id]: DITCH,
      [BARN_NIGHT.id]: BARN_NIGHT
    },
    [CHAPTER2_ADDS, CHAPTER3_ADDS, CHAPTER4_ADDS, CHAPTER5_ADDS]
  );
  var SCRIPTS = { ...CHAPTER1_SCRIPTS, ...CHAPTER2_SCRIPTS, ...CHAPTER3_SCRIPTS, ...CHAPTER4_SCRIPTS, ...CHAPTER5_SCRIPTS };
  var NEW_GAME = { chapter: 1, map: FARMHOUSE.id, x: 3, y: 2, dir: "left" };

  // ../CrankHog/src/core/campaign/story.ts
  var STORY_PETS = {
    pip: { id: "pip", name: "Pip", type: "spin", base: petKind("pet.pigeon")?.base ?? { legs: 85, punch: 85, guard: 80, snap: 110 }, unlockMin: 500, level: 7, moves: ["whirl", "cyclone", "spin-up", "smooth-operator"] },
    mouse: { id: "mouse", name: "The field mouse", type: "spin", base: { legs: 75, punch: 80, guard: 75, snap: 120 }, unlockMin: 500, level: 6, moves: ["whirl", "spin-up", "smooth-operator"] },
    // Brannock's razorback, who chose to come (Chapter 5)
    gristle: { id: "gristle", name: "Gristle", type: "climb", base: { legs: 110, punch: 105, guard: 115, snap: 70 }, unlockMin: 2e3, level: 13, moves: ["root", "grind-down", "dig-in", "switchback"] }
  };

  // ../CrankHog/src/renderer/src/features/pokehog/art/grid.ts
  var S = 1.5;

  // ../CrankHog/src/renderer/src/features/pokehog/art/cast.js
  var NIGHT4 = "#111d36";
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BAYER2 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  var rgb2 = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  var R = (v) => {
    const f = Math.floor(v), d = v - f;
    return d > 0.5 + 1e-9 ? f + 1 : d < 0.5 - 1e-9 ? f : f % 2 === 0 ? f : f + 1;
  };
  var SC = S;
  function withGrid(s, f) {
    const was = SC;
    SC = s;
    try {
      return f();
    } finally {
      SC = was;
    }
  }
  function cv(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.round(w * SC);
    c.height = Math.round(h * SC);
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    return [c, g];
  }
  function outline(c, col = NIGHT4) {
    const g = c.getContext("2d"), w = c.width, h = c.height, d = g.getImageData(0, 0, w, h), a = d.data, [r, gg, b2] = rgb2(col);
    for (let i = 3; i < a.length; i += 4) a[i] = a[i] > 110 ? 255 : 0;
    const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && a[(y * w + x) * 4 + 3] === 255, mark = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!solid(x, y) && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) mark.push((y * w + x) * 4);
    for (const i of mark) {
      a[i] = r;
      a[i + 1] = gg;
      a[i + 2] = b2;
      a[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    return c;
  }
  function kit(g, u = 1, ox = 0, oy = 0) {
    u = u * SC;
    const X0 = ox * u, Y0 = oy * u;
    g = shifted(g, X0, Y0);
    const K3 = {
      r(x, y, w, h, c) {
        g.fillStyle = c;
        const X = R(x * u), Y = R(y * u);
        g.fillRect(X, Y, Math.max(1, R((x + w) * u) - X), Math.max(1, R((y + h) * u) - Y));
      },
      /* a point: one pixel on the game's grid, more on a finer one (two thirds of a unit, never under a pixel) */
      p(x, y, c) {
        g.fillStyle = c;
        const n2 = Math.max(1, R(u * 2 / 3));
        g.fillRect(R(x * u), R(y * u), n2, n2);
      },
      e(cx, cy, rx, ry, c) {
        g.fillStyle = c;
        const RY = Math.round(ry * u);
        for (let y = -RY; y <= RY; y++) {
          const w = Math.round(rx * u * Math.sqrt(Math.max(0, 1 - y * y / (RY * RY || 1))));
          g.fillRect(Math.round(cx * u - w), Math.round(cy * u + y), w * 2 + (u > 1 ? 0 : 1), 1);
        }
      },
      d(cx, cy, rx, ry, c, l = 0.5) {
        g.fillStyle = c;
        const RY = Math.round(ry * u);
        for (let y = -RY; y <= RY; y++) {
          const w = Math.round(rx * u * Math.sqrt(Math.max(0, 1 - y * y / (RY * RY || 1))));
          for (let x = -w; x <= w; x++) {
            const X = Math.round(cx * u + x), Y = Math.round(cy * u + y);
            if (BAYER2[(Y & 3) * 4 + (X & 3)] < l) g.fillRect(X, Y, 1, 1);
          }
        }
      },
      dr(x, y, w, h, c, l = 0.5) {
        g.fillStyle = c;
        for (let Y = Math.round(y * u); Y < Math.round((y + h) * u); Y++) for (let X = Math.round(x * u); X < Math.round((x + w) * u); X++) if (BAYER2[(Y & 3) * 4 + (X & 3)] < l) g.fillRect(X, Y, 1, 1);
      },
      s(cx, cy, rx, ry, base, sh, dk, th = 0.35) {
        const RY = Math.round(ry * u);
        for (let y = -RY; y <= RY; y++) {
          const w = Math.round(rx * u * Math.sqrt(Math.max(0, 1 - y * y / (RY * RY || 1))));
          for (let x = -w; x <= w + (u > 1 ? -1 : 0); x++) {
            const X = Math.round(cx * u + x), Y = Math.round(cy * u + y);
            const v = (x / (rx * u) + y / (ry * u)) * 0.72;
            let c = base;
            if (v > th + 0.42 && dk) c = dk;
            else if (v > th + 0.36 && dk && BAYER2[(Y & 3) * 4 + (X & 3)] < 0.5) c = dk;
            else if (v > th) c = sh;
            else if (v > th - 0.07 && BAYER2[(Y & 3) * 4 + (X & 3)] < 0.5) c = sh;
            g.fillStyle = c;
            g.fillRect(X, Y, 1, 1);
          }
        }
      },
      /* a filled polygon, pixel by pixel: a pixel is in when its middle is, so edges stay hard */
      t(pts, c) {
        g.fillStyle = c;
        const P4 = pts.map((q) => [q[0] * u, q[1] * u]);
        let y0 = Infinity, y1 = -Infinity;
        for (const q of P4) {
          y0 = Math.min(y0, q[1]);
          y1 = Math.max(y1, q[1]);
        }
        for (let Y = Math.floor(y0); Y < Math.ceil(y1); Y++) {
          const yc = Y + 0.5, xs = [];
          for (let i = 0; i < P4.length; i++) {
            const a = P4[i], b2 = P4[(i + 1) % P4.length];
            if (a[1] <= yc !== b2[1] <= yc) xs.push(a[0] + (yc - a[1]) / (b2[1] - a[1]) * (b2[0] - a[0]));
          }
          xs.sort((a, b2) => a - b2);
          for (let k = 0; k + 1 < xs.length; k += 2) {
            const X02 = Math.ceil(xs[k] - 0.5), X1 = Math.floor(xs[k + 1] - 0.5);
            if (X1 >= X02) g.fillRect(X02, Y, X1 - X02 + 1, 1);
          }
        }
      },
      /* a one-pixel frame round a box, and a one-pixel ring, at the grid's own pixel */
      o(x, y, w, h, c) {
        g.fillStyle = c;
        const X = Math.round(x * u), Y = Math.round(y * u), W22 = Math.round((x + w) * u) - X, H22 = Math.round((y + h) * u) - Y;
        g.fillRect(X, Y, W22, 1);
        g.fillRect(X, Y + H22 - 1, W22, 1);
        g.fillRect(X, Y, 1, H22);
        g.fillRect(X + W22 - 1, Y, 1, H22);
      },
      ring(cx, cy, rad2, c) {
        g.fillStyle = c;
        const R2 = rad2 * u, n2 = Math.ceil(R2 * 8);
        const seen = /* @__PURE__ */ new Set();
        for (let i = 0; i < n2; i++) {
          const a = i / n2 * Math.PI * 2, X = Math.round(cx * u + Math.cos(a) * R2), Y = Math.round(cy * u + Math.sin(a) * R2), k = X + "," + Y;
          if (!seen.has(k)) {
            seen.add(k);
            g.fillRect(X, Y, 1, 1);
          }
        }
      },
      /* a size in units, in pixels */
      px(v) {
        return Math.round(v * u);
      }
    };
    return K3;
  }
  function shifted(g, X, Y) {
    if (!X && !Y) return g;
    X = Math.round(X);
    Y = Math.round(Y);
    return { set fillStyle(v) {
      g.fillStyle = v;
    }, get fillStyle() {
      return g.fillStyle;
    }, fillRect(x, y, w, h) {
      g.fillRect(x + X, y + Y, w, h);
    }, beginPath() {
      g.beginPath();
    }, moveTo(x, y) {
      g.moveTo(x + X, y + Y);
    }, lineTo(x, y) {
      g.lineTo(x + X, y + Y);
    }, closePath() {
      g.closePath();
    }, fill() {
      g.fill();
    } };
  }
  var C2 = {
    loin: {
      name: "Loin",
      role: "The middle child. Fifteen, loud, last in for supper. Tusks not in yet, his brother's old jersey, a crate on his bike.",
      hide: "#e9a2ab",
      sh: "#c8818d",
      dk: "#a86470",
      snout: "#f2b8bf",
      shirt: "#d7b24a",
      shirt2: "#b08f30",
      pants: "#3b4a6b",
      tusk: 1,
      hair: "tuft",
      hairC: "#c8818d",
      scarf: "#be222a",
      size: 1
    },
    tusker: {
      name: "Tusker",
      role: "The father. Best racer in the valley twenty years ago, and says so. Bad hip, a cane, an old racing cap, a great deal of swearing.",
      hide: "#a88a76",
      sh: "#7f6656",
      dk: "#5e4a3e",
      snout: "#b89a86",
      shirt: "#5d7044",
      shirt2: "#3e4b2e",
      pants: "#3a3a44",
      tusk: 4,
      whisk: true,
      hat: "cap",
      hatC: "#be222a",
      braces: "#3a2a22",
      cane: true,
      size: 1.1,
      heavy: true
    },
    marjoram: {
      name: "Marjoram",
      role: "The mother. Runs the farm, the house, the council and Tusker. Sharp, funny, tired. Never looks at the crate.",
      hide: "#d9a06a",
      sh: "#b07a40",
      dk: "#8a5a2c",
      snout: "#e6b484",
      shirt: "#7a5aa8",
      shirt2: "#5a3f80",
      pants: "#4a3a5a",
      tusk: 0,
      hair: "bun",
      hairC: "#8a4a2a",
      apron: true,
      kerchief: "#e8c95a",
      size: 1.02
    },
    barnaby: {
      name: "Barnaby",
      role: 'The eldest. Quiet, serious, ferociously fast. Lowfield blue kit, a letter from Halden in his pocket. "Breathe out on climbs."',
      hide: "#b98f6c",
      sh: "#8f6a4c",
      dk: "#6a4c34",
      snout: "#c8a080",
      shirt: "#3b6ea8",
      shirt2: "#2a5080",
      pants: "#2e3448",
      tusk: 2,
      hair: "short",
      hairC: "#5a3e2a",
      stripe: "#efe9dc",
      size: 1.12,
      tall: true
    },
    hester: {
      name: "Hester",
      role: "The youngest. Nine, fierce, small, outrageously competitive. Pigtails, dungarees, freckles, and a pigeon she trained herself.",
      hide: "#e3c09a",
      sh: "#bf9a74",
      dk: "#9a7650",
      snout: "#eccaa8",
      shirt: "#efe9dc",
      shirt2: "#cfc6b2",
      pants: "#5a7ab0",
      tusk: 0,
      hair: "tails",
      hairC: "#a0603a",
      ribbon: "#be222a",
      freckles: true,
      dungarees: "#5a7ab0",
      size: 0.82
    },
    coyle: {
      name: "Old Coyle",
      role: "The Lowfield bridge keeper. Has never once collected a toll. Keeps Hester's pigeon loft and a tricycle he built in his twenties.",
      hide: "#cdb8a6",
      sh: "#a8927e",
      dk: "#7e6a58",
      snout: "#dac6b4",
      shirt: "#8a6a4a",
      shirt2: "#6a4e34",
      pants: "#4a4a3a",
      tusk: 3,
      whisk: true,
      brows: "#f4efe4",
      hat: "flat",
      hatC: "#5a5a4a",
      glasses: true,
      hunch: true,
      size: 0.95
    },
    brannock: {
      name: "Brannock",
      role: "Toll-rider at the Bramblecross bridge. A bully in Family black and gold, with a razorback on a chain he doesn't deserve.",
      hide: "#8a7464",
      sh: "#66544a",
      dk: "#4a3c34",
      snout: "#9a8474",
      shirt: "#24242c",
      shirt2: "#14141a",
      pants: "#2a2a30",
      tusk: 5,
      scar: true,
      studs: "#d8b84a",
      band: "#d8b84a",
      size: 1.22,
      heavy: true
    },
    collector: {
      name: "The collector",
      role: "A Family rider with a ledger. Crosses a line out of his book at the Lowfield gate and leaves with his hat in his hand.",
      hide: "#b8a8a0",
      sh: "#948078",
      dk: "#6e5c56",
      snout: "#c8b8b0",
      shirt: "#24242c",
      shirt2: "#14141a",
      pants: "#2a2a30",
      tusk: 1,
      hat: "brim",
      hatC: "#1a1a20",
      band: "#d8b84a",
      ledger: true,
      thin: true,
      size: 1.02
    },
    leader: { name: "The masked leader", size: 1.3, role: "The main villain, a head taller than anyone. Comes up the lane on midsummer night. Speaks very softly. Takes his gloves off one finger at a time. Perfectly turned out under the mask: a long coat with a crimson lining, a polished steel mask etched in gold with the Hogfather's mark, and pale gloves he never seems to wear.", mask: true, lead: true, size: 1.08, pants: "#0c0f18" },
    rider: { name: "A masked rider", role: "Twelve of them, in black, in the Hogfather's iron masks. No colours, no banners, no hurry.", mask: true, size: 1.04, pants: "#0c0f18" }
  };
  var MOODS = { loin: ["Happy", "Cheeky", "Scared"], tusker: ["Telling a story", "Laughing", "Furious"], marjoram: ["Unimpressed", "Fond", "Steady"], barnaby: ["Serious", "Almost a smile", "Cold"], hester: ["Fierce", "Triumphant", "Sulking"], coyle: ["Kind", "Amused", "Grieving"], brannock: ["Sneer", "Threat", "Grin"], collector: ["Polite", "Reading", "Ashamed"], leader: ["Soft", "Gloves off", "Listening"], rider: ["Still", "Turned", "Close"] };
  var NPCS = [
    ["wynn", "Wynn Thatcher", "Lowfield", "Thatches every roof in the valley and swears the rain follows him from house to house.", '"Mind the ladder. Mind it."', { hide: "#d8b08a", sh: "#b08a64", dk: "#8a6a48", snout: "#e4c0a0", shirt: "#8a6a3a", shirt2: "#6a5028", pants: "#4a4030", tusk: 1, hat: "brim", hatC: "#e8c95a", band: "#8a6a3a", item: "sack" }],
    ["dot", "Dot Ferris", "Lowfield", "Runs the bakery. Up before Marjoram, which nobody else manages.", `"If it's warm, it's not for you."`, { hide: "#e8b4a8", sh: "#c8908a", dk: "#a06c68", snout: "#f2c6bc", shirt: "#e8e2d2", shirt2: "#c8bfa8", pants: "#6a5a4a", tusk: 0, hair: "bun", hairC: "#6a4a3a", kerchief: "#5a8ac8", apron: true, item: "bread", size: 1.04, heavy: true }],
    ["sorrel", "Sorrel", "Lowfield", "The farrier's apprentice. Soot to the elbows, a hammer always in hand.", '"Shoes, wheels, gates. Not swords."', { hide: "#9a7a68", sh: "#7a5e4e", dk: "#5a443a", snout: "#ac8c7a", shirt: "#5a4a3a", shirt2: "#3a2e24", pants: "#3a3a44", tusk: 2, hair: "short", hairC: "#2a2220", apron: true, apronC: "#6a4a2a", item: "hammer" }],
    ["pell", "Gaffer Pell", "Lowfield", "Has ridden every Lowfield Fair for sixty years on the same hay bike. Never finished one.", '"This is my year."', { hide: "#c8b4a4", sh: "#a8927e", dk: "#7e6a58", snout: "#d8c4b4", shirt: "#6a7a4a", shirt2: "#4a5a34", pants: "#5a4a3a", tusk: 3, whisk: true, brows: "#f4efe4", hat: "brim", hatC: "#e8c95a", band: "#be222a", hunch: true, size: 0.95 }],
    ["briar", "Nan Briar", "Lowfield", "Keeps bees on the hill above the bridge and talks to them more than to people.", `"They know when you're lying."`, { hide: "#e0b898", sh: "#bc9470", dk: "#94704c", snout: "#ecc8a8", shirt: "#e8e2d2", shirt2: "#c8bfa8", pants: "#8a7a5a", tusk: 0, hat: "veil", hatC: "#e8e2d2", band: "#8a7a5a", item: "jar", hunch: true }],
    ["ottery", "Miss Ottery", "Lowfield", "The schoolteacher. Taught all three Lowfield children, and has opinions about each.", '"Loin. Sit down. No, the other way."', { hide: "#eac0c4", sh: "#c89aa0", dk: "#a0747c", snout: "#f4ccd0", shirt: "#5a6a8a", shirt2: "#3e4a66", pants: "#3e4a66", tusk: 0, hair: "bun", hairC: "#d8d0c8", glasses: true, scarf: "#8a4a6a", item: "book", tall: true, thin: true }],
    ["rufus", "Rufus Crane", "Lowfield", "The miller. Flour in his whiskers, in his ears, in his tea.", `"Grind's Thursday. Always was."`, { hide: "#e0c8b8", sh: "#bca490", dk: "#948070", snout: "#ecd8c8", shirt: "#c8c0b0", shirt2: "#a8a090", pants: "#7a7266", tusk: 2, whisk: true, hat: "cap", hatC: "#e8e2d2", item: "sack", size: 1.1, heavy: true, dust: true }],
    ["bess", "Bess Hollin", "Lowfield", "Keeps the Wheel and Plough. Knows every rider's drink and every rider's debts.", `"Tusker's tab? Ask his wife."`, { hide: "#d8988a", sh: "#b4746a", dk: "#8a544c", snout: "#e4aca0", shirt: "#8a2a3a", shirt2: "#641e2a", pants: "#3a2a32", tusk: 0, hair: "tails", hairC: "#e8c95a", ribbon: "#8a2a3a", apron: true, item: "mug", heavy: true }],
    ["hob", "Hob Danter", "Lowfield", "Heckles every race in the valley from the same wall. Has never once been on a bike.", '"Pedal, you pudding!"', { hide: "#e8a0a0", sh: "#c47c7c", dk: "#9c5a5a", snout: "#d86a6a", shirt: "#6a5a7a", shirt2: "#4a3e58", pants: "#4a4a3a", tusk: 1, hat: "flat", hatC: "#4a4a3a", item: "bottle", heavy: true }],
    ["mags", "Mags Tolley", "Lowfield", "Makes the cheese the Fair is raced for. Takes it very seriously.", `"Nineteen years. It's a good cheese."`, { hide: "#d6b28c", sh: "#b28e68", dk: "#8a6a48", snout: "#e2c0a0", shirt: "#e8e2d2", shirt2: "#c8bfa8", pants: "#5a6a4a", tusk: 0, hair: "short", hairC: "#8a6a4a", apron: true, apronC: "#5a8ac8", stripes: true, item: "cheese", size: 1.04 }],
    ["lark", "Lark Ferris", "Lowfield", "Dot's girl, Hester's age, and her sworn enemy in the children's race.", '"Hester cheats. Everyone knows."', { hide: "#f0c0b8", sh: "#cc9a92", dk: "#a4766e", snout: "#f6d0c8", shirt: "#e8c95a", shirt2: "#c8a83a", pants: "#8a5a9a", tusk: 0, hair: "tails", hairC: "#3a2a22", ribbon: "#5a8ac8", size: 0.82 }],
    ["tam", "Tam and Tibb", "Lowfield", "Twin piglets who chase the hens, the goat and, given the chance, the post rider.", `"We didn't!"`, { hide: "#f2b0b8", sh: "#d08c96", dk: "#a86a74", snout: "#f8c4ca", shirt: "#5aa88a", shirt2: "#3e8a6e", pants: "#3b4a6b", tusk: 0, hair: "tuft", hairC: "#d08c96", size: 0.8 }],
    ["jory", "Old Jory", "Lowfield", "Fishes off the bridge every morning. Has caught nothing since the spring of the flood.", `"They're down there. I hear them."`, { hide: "#b8a898", sh: "#98887a", dk: "#726458", snout: "#c8b8a8", shirt: "#4a6a7a", shirt2: "#34505e", pants: "#4a4a3a", tusk: 3, whisk: true, hat: "flat", hatC: "#2e4a6a", item: "rod", hunch: true }],
    ["ebb", "Brother Ebb", "Lowfield", "Keeps the little chapel by the waystone. Rings the bell for weddings, funerals and the Fair.", '"Bless the road, and all who ride it."', { hide: "#c8b0a8", sh: "#a88e86", dk: "#806a64", snout: "#d6c0b8", shirt: "#3a3a44", shirt2: "#26262e", pants: "#3a3a44", tusk: 1, robe: true, item: "bell", tall: true }],
    ["corin", "Corin Vale", "On the road", "The Wardens' post rider. Comes through Lowfield twice a week; he brought Barnaby's letter from Halden.", '"Letter for Lowfield farm. Big one."', { hide: "#d8b0a0", sh: "#b48c7c", dk: "#8a6a5c", snout: "#e4c0b0", shirt: "#2a5080", shirt2: "#1e3a60", pants: "#2e3448", tusk: 2, hat: "cap", hatC: "#2a5080", stripe: "#d8b84a", item: "satchel" }],
    ["ama", "Ama Penn", "Bramblecross", "Sells cloth at the Bramblecross market. Has measured every rider in the valley for kit at least once.", '"Arms out. No, out."', { hide: "#b88a6a", sh: "#94684c", dk: "#6e4c34", snout: "#c89c7c", shirt: "#c8582a", shirt2: "#a03e1a", pants: "#5a3a6a", tusk: 0, hair: "bun", hairC: "#2a1a14", kerchief: "#e8c95a", item: "cloth" }],
    ["quill", "Tobias Quill", "Bramblecross", "The toll clerk at the Bramblecross bridge. Writes down what Brannock takes. Hates it.", '"I only write it down."', { hide: "#c0b0b8", sh: "#9c8c94", dk: "#766870", snout: "#d0c0c8", shirt: "#3a3a4a", shirt2: "#26262e", pants: "#2a2a30", tusk: 0, glasses: true, hair: "short", hairC: "#5a5a5a", band: "#d8b84a", item: "book", thin: true }],
    ["ned", "Ned Barrow", "Bramblecross", "Sells apples and pears from a cart. Gives Loin one every market day and tells him not to tell Barnaby.", '"Go on. Quick, before he looks."', { hide: "#e0a890", sh: "#bc846e", dk: "#94644e", snout: "#ecbca6", shirt: "#5a7a3a", shirt2: "#3e5a26", pants: "#5a4a3a", tusk: 2, hat: "cap", hatC: "#5a7a3a", apron: true, item: "apple", heavy: true }],
    ["warden", "Sergeant Hollis", "Bramblecross", "Runs the Wardens' post at Bramblecross, which is mostly shut. Has been told where the Family drinks, and has never once gone in.", `"Post's shut to callers."`, { hide: "#c4a890", sh: "#a08670", dk: "#7a6450", snout: "#d4b8a0", shirt: "#2a5080", shirt2: "#1e3a60", pants: "#2e3448", tusk: 3, whisk: true, hat: "cap", hatC: "#2a5080", stripe: "#d8b84a", heavy: true }],
    ["tollrider", "Family toll-rider", "Bramblecross", "One of Brannock's riders on the bridge. Black and gold, young, laughs too much.", '"Penny a wheel."', { hide: "#a8907e", sh: "#86705e", dk: "#644e40", snout: "#b8a08e", shirt: "#24242c", shirt2: "#14141a", pants: "#2a2a30", tusk: 2, band: "#d8b84a", hat: "cap", hatC: "#1a1a20", hair: "tuft", hairC: "#2a2220" }],
    ["doorguard", "The door guard", "Bramblecross", "Stands in front of the Family's counting house and is wider than the door.", '"Hop it."', { hide: "#94806e", sh: "#74604e", dk: "#544438", snout: "#a4907e", shirt: "#24242c", shirt2: "#14141a", pants: "#2a2a30", tusk: 4, scar: true, band: "#d8b84a", hat: "brim", hatC: "#1a1a20", heavy: true, tall: true, size: 1.12 }],
    ["fell", "Tobin Fell", "Bramblecross", "The Family's bookkeeper. A small exact man with reading glasses on a chain. Knows where every penny in the valley went.", '"To the penny."', { hide: "#d4c4b8", sh: "#b0a094", dk: "#887a70", snout: "#e0d2c6", shirt: "#4a4a52", shirt2: "#34343a", pants: "#2a2a30", tusk: 0, glasses: true, hair: "short", hairC: "#8a8a8a", band: "#d8b84a", item: "book", thin: true, size: 0.92 }],
    ["bryn", "Bryn Ashby", "Bramblecross", "Bakes for the market. Floury to the elbow, and gives away more than she sells.", `"If it's warm, eat it."`, { hide: "#e4b0a0", sh: "#c08c7c", dk: "#9a6a5c", snout: "#f0c2b2", shirt: "#c8a06a", shirt2: "#a07e4a", pants: "#5a4a3a", tusk: 0, hair: "bun", hairC: "#8a5a2a", kerchief: "#be222a", apron: true, item: "bread", heavy: true }],
    ["pim", "Pim", "Bramblecross", "A market kid who follows the toll-riders round and wants to be one. Not for much longer.", `"Is that the Family's?"`, { hide: "#e8b49a", sh: "#c69078", dk: "#a06e58", snout: "#f4c6ae", shirt: "#5a8ac8", shirt2: "#3e6aa0", pants: "#6a5a3a", tusk: 0, hair: "tuft", hairC: "#6a3a1a", freckles: true, size: 0.8, legs: true }],
    ["wenna", "Wenna Hale", "Bramblecross", "Keeps the Toll Gate inn. Has heard every story in the valley twice and believes about half.", `"Stew's a penny."`, { hide: "#d0a090", sh: "#ac7c6c", dk: "#865c4e", snout: "#dcb2a2", shirt: "#6a3a5a", shirt2: "#4a2840", pants: "#3a3040", tusk: 1, hair: "bun", hairC: "#3a2a2a", kerchief: "#e8c95a", apron: true, apronC: "#e8e2d2" }],
    ["jem", "Jem Coker", "On the road", "A drover. Has walked cattle past every farm in the valley for twenty years, and drinks at the Toll Gate in between.", '"Best beans in the valley."', { hide: "#b8907a", sh: "#946e5a", dk: "#6e5040", snout: "#c8a08a", shirt: "#6a5a3a", shirt2: "#4a3e26", pants: "#4a4030", tusk: 3, whisk: true, hat: "brim", hatC: "#5a4a30", band: "#3a2a1a", heavy: true }]
  ];
  C2["brannock.down"] = Object.assign({}, C2.brannock, { hurt: true, after: true });
  MOODS["brannock.down"] = ["Beaten", "Crying", "Begging"];
  for (const [id, name, place, role, line2, o] of NPCS) {
    C2[id] = Object.assign({ name, role: `${place}. ${role}` }, o);
    MOODS[id] = [line2];
  }
  C2.tibb = Object.assign({}, C2.tam, { name: "Tibb", shirt: "#d8a04a", shirt2: "#b07e30" });
  MOODS.tibb = MOODS.tam;
  C2["collector.bare"] = Object.assign({}, C2.collector, { hat: null, ledger: false, item: "hat", itemLeft: true, itemBack: true });
  MOODS["collector.bare"] = MOODS.collector;
  C2["marjoram.carry"] = Object.assign({}, C2.marjoram, { carry: true });
  MOODS["marjoram.carry"] = MOODS.marjoram;
  C2["loin.jumper"] = Object.assign({}, C2.loin, { shirt: "#c8b896", shirt2: "#a08e6c", shirtL: "#ddd0b0", jumper: true, scarf: null });
  MOODS["loin.jumper"] = MOODS.loin;
  C2["loin.hurt"] = Object.assign({}, C2.loin, { hurt: true });
  MOODS["loin.hurt"] = MOODS.loin;
  C2["loin.jumper.hurt"] = Object.assign({}, C2["loin.jumper"], { hurt: true });
  MOODS["loin.jumper.hurt"] = MOODS.loin;
  C2["loin.after"] = Object.assign({}, C2.loin, { hurt: true, after: true, hair: "flop" });
  MOODS["loin.after"] = MOODS.loin;
  C2["loin.jumper.after"] = Object.assign({}, C2["loin.jumper"], { hurt: true, after: true, hair: "flop" });
  MOODS["loin.jumper.after"] = MOODS.loin;
  C2["loin.branded"] = Object.assign({}, C2["loin.after"], { branded: true });
  MOODS["loin.branded"] = MOODS.loin;
  C2["loin.jumper.branded"] = Object.assign({}, C2["loin.jumper.after"], { branded: true });
  MOODS["loin.jumper.branded"] = MOODS.loin;
  var L0 = C2.loin;
  var STAGES = [
    ["loin", "Act I", "Loin", "Fifteen, soft round the middle, tusks not in."],
    ["loin2", "Act II", "The hunter", "Lean and hard from riding angry up the valley. The brand on his shoulder, tusks coming in.", { bulk: 1, tusk: 2, shirt: "#6a4a32", shirt2: "#4a3220", scarf: "#8a1a22", brand: true, browA: 1.2, hairC: "#a86470" }],
    ["loin3", "Act III", "Sir Loin", "Knighted. Broad in the Wardens' blue and gold, cleaner than he's ever been.", { bulk: 2, tusk: 3, shirt: "#2a5080", shirt2: "#1e3a60", tabard: "#d8b84a", scarf: null, browA: 0.6, hair: "short", hairC: "#a86470" }],
    ["loin4", "Act IV", "No one", "Stripped and left in the Reach. Nothing on but scars and rope burns, and still growing.", { bulk: 3, tusk: 4, bare: true, pants: "#4a4038", scarf: null, brand: true, scars: true, browA: 1.6, hair: "shag", hairC: "#a86470" }],
    ["loin5", "Act V", "The one who came back", "Huge now. Mended leather, and Hester's red ribbon tied round his arm.", { bulk: 4, tusk: 5, shirt: "#3a2a22", shirt2: "#24180f", ribbonArm: true, brand: true, scars: true, browA: 1, hair: "short", hairC: "#a86470", scarf: null }],
    ["loin6", "Act VI", "What it costs", "The title screen's Sir Loin: massive, bloodied, black and red, with the Legendary blade.", { bulk: 5, tusk: 6, shirt: "#1a1a22", shirt2: "#0e0e14", trim: "#be222a", brand: true, scars: true, blood: true, blade: true, browA: 2, hair: "shag", hairC: "#a86470", scarf: null, pants: "#1a1a22" }]
  ];
  for (const [id, , , , ov] of STAGES) if (ov) C2[id] = Object.assign({}, L0, { name: "Loin" }, ov);
  function sprite(o, dir, fr) {
    if (o.lead) {
      const [c2, g2] = cv(32, 40);
      const K4 = kit(g2, 1.3);
      const step2 = [0, 1, 0, -1][fr % 4], bob2 = fr % 2 ? 1 : 0;
      K4.r(8, 25, 3, 4, "#0c0f18");
      K4.r(13, 25, 3, 4, "#0c0f18");
      K4.r(8 + (step2 > 0 ? 0 : 0), 28, 3, 1.6, "#1a1a22");
      K4.r(13, 28, 3, 1.6, "#1a1a22");
      leaderBody(K4, dir, step2, bob2);
      outline(c2, "#05070c");
      return c2;
    }
    const [c, g] = cv(24, 30);
    const K3 = kit(g);
    const { r, e, d, t, p } = K3;
    const step = [0, 1, 0, -1][fr % 4], bob = fr % 2 ? 1 : 0, breathe = 0;
    const B = o.bulk || 0;
    const by = (o.tall ? -1 : 0) + (o.hunch ? 1 : 0) + (o.size < 0.9 ? o.legs ? 1 : 3 : 0) - Math.round(B * 0.4);
    const W4 = o.heavy ? 1 : 0, TH = o.thin ? -1 : 0;
    if (dir === 1) {
      r(10 + step, 24, 3, 4, o.pants);
      r(12 - step, 24, 3, 4, shade(o.pants));
      r(9 + step, 27, 4, 2, "#2a2a3a");
      r(11 - step, 27, 4, 2, "#2a2a3a");
    } else {
      const lw = 3 + (B > 2 ? 1 : 0), lx = B > 2 ? -1 : 0;
      r(8 + lx, 24 - (step > 0 ? 1 : 0), lw, 4, o.pants);
      r(13, 24 - (step < 0 ? 1 : 0), lw, 4, o.pants);
      r(8, 27 - (step > 0 ? 1 : 0), 3, 2, "#2a2a3a");
      r(13, 27 - (step < 0 ? 1 : 0), 3, 2, "#2a2a3a");
    }
    if (o.mask) {
      maskBody(K3, o, dir, step, bob);
      outline(c, "#05070c");
      return c;
    }
    const bw = 6 + W4 + TH + B * 0.7, ty = 16 + by + bob;
    if (o.bare) {
      K3.s(12, ty + 4, bw, 5 + B * 0.2, o.hide, o.sh, o.dk, 0.3);
      if (dir !== 2) {
        r(9, ty + 2, 6, 1, o.sh);
        r(11.5, ty + 3, 1, 5, o.sh);
        r(10, ty + 5, 5, 0.8, o.sh);
        r(10, ty + 7, 5, 0.8, o.sh);
      }
      r(12 - bw + 2, ty + 8, bw * 2 - 3, 2, o.pants);
    } else if (o.jumper) {
      K3.s(12, ty + 4.4, bw + 1, 5.6, o.shirt, o.shirt2, null, 0.3);
      r(12 - bw + 0.5, ty + 8.6, bw * 2 - 1, 1.2, o.shirt2);
      for (let x = 12 - bw + 1; x < 12 + bw - 0.5; x += 1.4) p(x, ty + 8.8, o.shirtL);
      r(8.5, ty - 1.2, 7, 1.8, o.shirtL);
      r(8.5, ty + 0.2, 7, 0.6, o.shirt2);
      if (dir === 0) for (const cx of [10, 14]) for (let y = ty + 1.6; y < ty + 8; y += 1.6) {
        p(cx + ((y - ty) % 3.2 < 1.6 ? 0 : 0.7), y, o.shirt2);
      }
      if (dir === 2) for (let x = 8.6; x < 16; x += 1.6) r(x, ty + 1, 0.6, 7, o.shirt2);
      if (o.after && dir !== 2) {
        const sx = dir === 1 ? 11 : 15.4;
        p(sx, ty + 1.2, "#8a4a3a");
        p(sx + 0.7, ty + 1.6, "#9a5a44");
      }
    } else K3.s(12, ty + 4, bw, 5 + B * 0.2, o.shirt, o.shirt2, null, 0.3);
    if (o.after && !o.jumper && dir !== 2) {
      p(10, ty + 5, o.shirt2);
      p(14.6, ty + 3.4, o.shirt2);
      p(12.4, ty + 7, o.shirt2);
    }
    if (o.legs) {
      if (dir === 1) {
        r(10 + step, 25.6, 2.4, 3, o.pants);
        r(12 - step, 25.6, 2.4, 3, shade(o.pants));
        r(9.4 + step, 28.4, 3.2, 1.4, "#2a2a3a");
        r(11.4 - step, 28.4, 3.2, 1.4, "#2a2a3a");
      } else {
        r(9.2, 25.6 - (step > 0 ? 0.6 : 0), 2.4, 3, o.pants);
        r(12.4, 25.6 - (step < 0 ? 0.6 : 0), 2.4, 3, o.pants);
        r(8.8, 28.4 - (step > 0 ? 0.6 : 0), 3, 1.4, "#2a2a3a");
        r(12.2, 28.4 - (step < 0 ? 0.6 : 0), 3, 1.4, "#2a2a3a");
      }
    }
    if (o.tabard && dir !== 2) {
      r(9, ty, 6, 9, o.tabard);
      r(10, ty + 1, 4, 7, o.shirt);
      p(12, ty + 3, o.tabard);
    }
    if (o.trim) {
      r(12 - bw + 1, ty + 1, bw * 2 - 1, 1, o.trim);
      if (dir !== 2) r(11.5, ty + 1, 1, 8, o.trim);
    }
    if (o.scars && dir !== 2) {
      p(9, ty + 3, "#d88a90");
      p(10, ty + 4, "#d88a90");
      p(15, ty + 5, "#d88a90");
      p(14, ty + 6, "#d88a90");
    }
    if (o.blood && dir !== 2) {
      r(13, ty + 2, 2, 2, "#b5161f");
      p(10, ty + 6, "#8a0f16");
    }
    if (o.robe) {
      r(12 - bw, ty + 4, bw * 2, 6, o.shirt);
      r(12 - bw, ty + 9, bw * 2, 1, o.shirt2);
      r(11.5, ty, 1, 9, "#d8b84a");
    }
    if (o.apron && dir !== 2) {
      const ac = o.apronC || "#e8e2d2";
      r(9, ty + 1, 6, 8, ac);
      r(9, ty + 1, 6, 1, shade(ac.length === 7 ? ac : "#e8e2d2"));
      if (o.stripes) for (let x = 9.5; x < 15; x += 2) r(x, ty + 2, 0.6, 7, "#e8e2d2");
    }
    if (o.dust && dir !== 2) {
      p(9, ty + 2, "#f4efe4");
      p(14, ty + 4, "#f4efe4");
      p(11, ty + 6, "#f4efe4");
    }
    if (o.dungarees && dir !== 2) {
      r(9, ty + 2, 6, 7, o.dungarees);
      r(9, ty, 1, 3, o.dungarees);
      r(14, ty, 1, 3, o.dungarees);
    }
    if (o.braces && dir !== 2) {
      r(9, ty, 1, 8, o.braces);
      r(14, ty, 1, 8, o.braces);
    }
    if (o.stripe) {
      r(12 - bw + 1, ty + 3, bw * 2 - 1, 1, o.stripe);
    }
    if (o.studs) {
      for (const x of [8, 11, 14]) p(x, ty + 2, o.studs);
    }
    if (o.band && !o.studs) {
      r(12 - bw + 1, ty + 6, bw * 2 - 1, 1, o.band);
    }
    if (o.scarf) {
      r(9, ty - 1, 6, 2, o.scarf);
      if (dir === 2) r(13, ty + 1, 2, 3, o.scarf);
    }
    if (o.kerchief) {
      r(9, ty - 1, 6, 1, o.kerchief);
    }
    const ay = ty + 3, ar = 2 + B * 0.35, ary = 2.5 + B * 0.35, arm3 = o.jumper ? o.shirt : o.hide;
    if (dir === 1) {
      e(12 - step, ay + 1, ar, ary, arm3);
      if (o.jumper) {
        r(10.6 - step, ay + 2.6, 2.8, 0.8, o.shirt2);
        p(11.4 - step, ay + 3.4, o.hide);
      } else if (o.after) {
        r(10.4 - step, ay - 0.6, 3.2, 1.2, "#e8e2d2");
        p(11.6 - step, ay - 0.4, "#9a4a3a");
      }
    } else {
      e(12 - bw - 0.5 + B * 0.2, ay + step * 0.5, ar, ary, arm3);
      e(12 + bw + 0.5 - B * 0.2, ay - step * 0.5, ar, ary, arm3);
      if (o.jumper) for (const [x, sg] of [[12 - bw - 0.5, 1], [12 + bw + 0.5, -1]]) {
        r(x - 1.6, ay + sg * step * 0.5 + 1.6, 3.2, 0.8, o.shirt2);
        p(x - 0.3, ay + sg * step * 0.5 + 2.4, o.hide);
      }
      else if (o.after) {
        const x = dir === 2 ? 12 - bw - 0.5 : 12 + bw + 0.5, sg = dir === 2 ? 1 : -1;
        r(x - 1.8, ay + sg * step * 0.5 - 1.6, 3.6, 1.2, "#e8e2d2");
        p(x - 0.2, ay + sg * step * 0.5 - 1.4, "#9a4a3a");
      }
      if (o.brand && !o.tabard) {
        const bx = dir === 2 ? 12 - bw + B * 0.2 : 12 + bw - B * 0.2;
        p(bx, ay - 1, "#7a2a30");
        p(bx + 1, ay - 1, "#7a2a30");
        p(bx, ay, "#7a2a30");
      }
      if (o.ribbonArm) r(12 - bw - 0.5 + B * 0.2 - ar, ay, ar * 2, 1, "#be222a");
    }
    if (o.carry) carried(K3, dir, ay);
    if (o.blade && dir !== 2) {
      const bx = dir === 1 ? 3 : 21;
      r(bx, ay - 12, 1.5, 15, "#d8dee8");
      r(bx + 1, ay - 12, 0.6, 15, "#ffffff");
      r(bx - 1.5, ay + 2, 4.5, 1, "#d8b84a");
      r(bx, ay + 3, 1.5, 3, "#3a2a22");
      p(bx, ay - 6, "#b5161f");
    }
    if (o.cane) {
      const cx = dir === 1 ? 7 : 19;
      r(cx, ay, 1, 10 - by, "#6a4a2a");
      r(cx - 1, ay, 3, 1, "#6a4a2a");
    }
    if (o.item && (dir !== 2 || o.itemBack)) item2(K3, o.item, dir === 1 ? 5 : o.itemLeft ? 3 : 17, ay);
    if (o.ledger && dir !== 2) {
      r(dir === 1 ? 6 : 16, ay, 5, 4, "#7a2a20");
      r(dir === 1 ? 6 : 16, ay, 5, 1, "#efe9dc");
    }
    if (dir === 2) {
      p(11, ty + 7, o.sh);
      p(12, ty + 6, o.sh);
      p(13, ty + 7, o.sh);
    }
    const hy = 8 + by + bob * 0.5;
    head2(K3, o, dir, hy, fr);
    outline(c);
    return c;
  }
  function carried(K3, dir, ay) {
    const { r, e, p } = K3;
    const H4 = C2.hester, gown = H4.dungarees, gownD = shade(H4.dungarees);
    if (dir === 2) {
      e(6.6, ay - 2.4, 3.4, 3, H4.hairC);
      e(6.2, ay - 1.2, 2.6, 1.8, H4.hide);
      r(4.4, ay - 0.4, 4.6, 2.6, H4.shirt);
      r(15.6, ay + 1.2, 7.4, 2.8, gown);
      r(15.6, ay + 3.4, 7.4, 0.6, gownD);
      r(22.4, ay + 0.8, 2, 3.6, H4.hide);
      r(22.4, ay + 3.8, 2, 0.6, H4.dk);
      return;
    }
    if (dir === 1) {
      e(8, ay + 2.6, 5.6, 2.2, gown);
      r(4, ay + 3.6, 8, 1, gownD);
      e(11.4, ay + 2, 2, 1.8, H4.shirt);
      e(13.6, ay + 1.4, 2.6, 2.3, H4.hide);
      e(13.8, ay - 0.4, 1.8, 1.1, H4.hairC);
      r(2.2, ay + 2.6, 1.6, 1.4, H4.hide);
      return;
    }
    e(12.6, ay + 2.6, 6.6, 2.2, gown);
    r(7, ay + 3.8, 11, 1, gownD);
    e(8.8, ay + 2, 2.2, 1.8, H4.shirt);
    e(6, ay + 1.2, 2.8, 2.4, H4.hide);
    e(5.4, ay - 0.6, 2, 1.2, H4.hairC);
    r(4.6, ay + 0.6, 1, 0.8, H4.sh);
    r(7.4, ay + 0.6, 1, 0.8, H4.sh);
    r(18.6, ay + 2.6, 2.2, 1.4, H4.hide);
    p(8, ay + 3.4, H4.dk);
  }
  function item2(K3, it, x, y) {
    const { r, p, e } = K3;
    const I = {
      sack: () => {
        e(x + 2, y + 2, 2.6, 3, "#c8a86a");
        r(x + 1, y - 1, 2, 1, "#8a6a3a");
      },
      bread: () => {
        e(x + 2, y + 1, 3, 1.6, "#c8843a");
        p(x + 1, y, "#e8a85a");
        p(x + 3, y, "#e8a85a");
      },
      hammer: () => {
        r(x + 1, y - 2, 1, 6, "#6a4a2a");
        r(x, y - 3, 3, 2, "#6a6e78");
      },
      jar: () => {
        r(x, y, 3, 4, "#e8a82a");
        r(x, y - 1, 3, 1, "#e8e2d2");
      },
      book: () => {
        r(x, y, 4, 3, "#5a2a6a");
        r(x, y, 4, 0.8, "#e8e2d2");
      },
      mug: () => {
        r(x, y, 3, 3, "#c8a86a");
        r(x, y - 1, 3, 1, "#f4efe4");
        p(x + 3, y + 1, "#c8a86a");
      },
      bottle: () => {
        r(x + 1, y - 1, 1, 2, "#3a6a3a");
        r(x, y + 1, 3, 3, "#3a6a3a");
      },
      cheese: () => {
        e(x + 2, y + 1, 3, 2, "#e8c95a");
        p(x + 1, y, "#c8a83a");
      },
      rod: () => {
        for (let i = 0; i < 10; i++) p(x + 1 + i * 0.3, y + 2 - i, "#8a6a4a");
        p(x + 4, y - 8, "#d8dee8");
      },
      bell: () => {
        e(x + 1.5, y + 1.5, 1.8, 2, "#d8b84a");
        p(x + 1, y - 1, "#6a4a2a");
      },
      satchel: () => {
        r(x, y, 4, 3, "#6a4a2a");
        r(x, y, 4, 1, "#8a6a3a");
      },
      cloth: () => {
        r(x - 1, y, 5, 2, "#5a8ac8");
        r(x - 1, y + 2, 5, 2, "#e86a7a");
      },
      hat: () => {
        e(x + 2, y + 3, 3.4, 1.1, "#1a1a20");
        r(x + 0.5, y, 3, 3, "#1a1a20");
        r(x + 0.5, y + 1.8, 3, 0.7, "#d8b84a");
      },
      apple: () => {
        e(x + 1.5, y + 1.5, 1.6, 1.6, "#c8302a");
        p(x + 1, y, "#5a8a3a");
      }
    };
    (I[it] || (() => {
    }))();
  }
  function shade(h) {
    const [a, b2, c] = rgb2(h);
    return `rgb(${a * 0.75 | 0},${b2 * 0.75 | 0},${c * 0.75 | 0})`;
  }
  function head2(K3, o, dir, hy, fr) {
    const { r, e, d, t, p } = K3;
    const blink = fr === 5;
    const sE = K3.s;
    const B = o.bulk || 0;
    if (o.after) {
      if (dir === 1) {
      } else {
        t([[9.5, hy - 6.4], [4.4, hy - 3.4], [0.6, hy + 2.6], [3.4, hy + 3.4]], o.hide);
        t([[14.5, hy - 6.4], [19.6, hy - 3.4], [23.4, hy + 2.6], [20.6, hy + 3.4]], o.hide);
        if (dir === 0) {
          t([[7.6, hy - 4.6], [4.6, hy - 2.6], [2.2, hy + 2], [3.8, hy + 2.2]], o.dk);
          t([[16.4, hy - 4.6], [19.4, hy - 2.6], [21.8, hy + 2], [20.2, hy + 2.2]], o.dk);
        }
      }
    } else if (dir === 1) {
      t([[13, hy - 4], [17, hy - 9], [17, hy - 2]], o.hide);
      t([[14, hy - 4], [16.5, hy - 7.5], [16.5, hy - 3]], o.dk);
    } else {
      t([[5, hy - 2], [6, hy - 9], [10, hy - 5]], o.hide);
      t([[14, hy - 5], [18, hy - 9], [19, hy - 2]], o.hide);
      if (dir === 0) {
        t([[6.5, hy - 3], [7, hy - 7], [9, hy - 5]], o.dk);
        t([[15, hy - 5], [17.3, hy - 7], [17.6, hy - 3]], o.dk);
      }
    }
    sE(12, hy, 8 + B * 0.2, 6.5 + B * 0.1, o.hide, o.sh, o.dk, 0.3);
    if (B && dir !== 2) r(12 - 3 - B * 0.3, hy + 4, 6 + B * 0.6, 1, o.sh);
    e(9, hy - 3, 2.5, 1.2, "rgba(255,255,255,.3)");
    if (o.after && dir === 1) {
      t([[13.6, hy - 6.6], [17.6, hy - 5.8], [21.2, hy + 2.6], [18.8, hy + 3.2]], o.hide);
      t([[14.6, hy - 5.6], [17.2, hy - 5], [20, hy + 1.8], [18.6, hy + 2.2]], o.dk);
    }
    hairHat(K3, o, dir, hy);
    if (dir === 2) return;
    if (dir === 1) {
      sE(5, hy + 2, 3, 2.4, o.snout, o.sh, null, 0.45);
      r(2.7, hy + 1, 0.67, 1.6, shade(o.dk));
      if (blink) r(8, hy - 1, 2, 1, NIGHT4);
      else if (o.after) {
        r(8, hy - 1.4, 2, 1.4, NIGHT4);
        r(7.6, hy - 2, 2.8, 0.7, o.dk);
      } else {
        r(8, hy - 2, 2, 2, NIGHT4);
        p(8, hy - 2, "#fff");
      }
      if (o.hurt) {
        p(7, hy + 4.4, "#b5161f");
        p(9.4, hy - 0.2, "#7a5a8a");
      }
      if (o.brows) r(7, hy - 4, 3, 1, o.brows);
      if (o.glasses) {
        r(7, hy - 3, 4, 3, "rgba(200,230,255,.35)");
        r(7, hy - 3, 4, 1, "#c9a86a");
      }
      if (o.tusk) r(5, hy + 4, 1, Math.min(3, o.tusk), "#f4efe4");
      if (o.whisk) r(6, hy + 4, 3, 1, "#e8e0d0");
      if (o.scar) r(9, hy + 1, 1, 3, "#d8a0a0");
      if (o.freckles) for (const [x, y] of [[8.7, 2], [10, 2.7], [11.3, 2], [10.6, 3.6]]) r(x, hy + y, 0.67, 0.67, o.dk);
      return;
    }
    sE(12, hy + 2.5, 3.6, 2.3, o.snout, o.sh, null, 0.45);
    r(10.4, hy + 2, 0.67, 1.34, shade(o.dk));
    r(13.4, hy + 2, 0.67, 1.34, shade(o.dk));
    if (blink) {
      r(7, hy - 1, 3, 1, NIGHT4);
      r(14, hy - 1, 3, 1, NIGHT4);
    } else if (o.after) {
      r(8, hy - 1.4, 2, 1.6, NIGHT4);
      r(14, hy - 1.4, 2, 1.6, NIGHT4);
      r(7.4, hy - 2, 3.2, 0.7, o.dk);
      r(13.4, hy - 2, 3.2, 0.7, o.dk);
    } else {
      r(8, hy - 2, 2, 2.5, NIGHT4);
      r(14, hy - 2, 2, 2.5, NIGHT4);
      p(8, hy - 2, "#fff");
      p(14, hy - 2, "#fff");
    }
    if (o.hurt) {
      p(15.4, hy + 0.8, "#7a5a8a");
      p(16.2, hy + 0.8, "#8a6a9a");
      p(12.6, hy + 4.6, "#b5161f");
    }
    if (o.brows) {
      r(7, hy - 4, 3, 1, o.brows);
      r(14, hy - 4, 3, 1, o.brows);
    }
    if (o.browA) {
      r(7, hy - 4, 1, 1, NIGHT4);
      r(8, hy - 3.4, 2, 1, NIGHT4);
      r(16, hy - 4, 1, 1, NIGHT4);
      r(14, hy - 3.4, 2, 1, NIGHT4);
    }
    if (o.blood) {
      r(15, hy - 4, 2, 1, "#b5161f");
      p(16, hy - 3, "#8a0f16");
    }
    if (o.glasses) {
      r(7, hy - 3, 4, 3, "rgba(200,230,255,.35)");
      r(13, hy - 3, 4, 3, "rgba(200,230,255,.35)");
      r(7, hy - 3, 10, 1, "#c9a86a");
    }
    if (o.tusk) {
      const L = Math.min(3, Math.ceil(o.tusk / 1.6));
      r(9, hy + 4, 1, L, "#f4efe4");
      r(14, hy + 4, 1, L, "#f4efe4");
    }
    if (o.whisk) {
      r(4, hy + 3, 3, 1, "#e8e0d0");
      r(17, hy + 3, 3, 1, "#e8e0d0");
      r(10, hy + 5, 4, 1, "#e8e0d0");
    }
    if (o.scar) {
      r(15, hy - 4, 1, 5, "#d8a0a0");
    }
    if (o.freckles) for (const [x, y] of [[6.7, 1], [8, 1.7], [7.4, 2.6], [16.7, 1], [15.4, 1.7], [16, 2.6]]) r(x, hy + y, 0.67, 0.67, o.dk);
  }
  function hairHat(K3, o, dir, hy) {
    const { r, e, d, t, p } = K3;
    if (o.hair === "tuft") {
      t([[10, hy - 6], [12, hy - 10], [13, hy - 6]], o.hairC);
      t([[12, hy - 6], [15, hy - 9], [14.5, hy - 5]], o.hairC);
    }
    if (o.hair === "flop") {
      t([[9, hy - 6], [15.5, hy - 7.6], [16, hy - 5.4]], o.hairC);
      t([[10, hy - 6.4], [13, hy - 8.2], [14, hy - 6.6]], o.hairC);
    }
    if (o.hair === "short") {
      e(12, hy - 5, 6, 2, o.hairC);
    }
    if (o.hair === "shag") {
      e(12, hy - 5, 7, 2.4, o.hairC);
      t([[6, hy - 4], [8, hy - 8], [11, hy - 5]], o.hairC);
      t([[13, hy - 5], [16, hy - 8], [18, hy - 4]], o.hairC);
    }
    if (o.hair === "bun") {
      e(12, hy - 5, 6.5, 2.2, o.hairC);
      e(12, hy - 8, 3, 2.5, o.hairC);
      if (o.kerchief) r(9, hy - 6, 7, 1, o.kerchief);
    }
    if (o.hair === "tails") {
      e(12, hy - 5, 6, 2, o.hairC);
      if (dir !== 1) {
        e(4, hy + 2, 1.3, 2.6, o.hairC);
        e(20, hy + 2, 1.3, 2.6, o.hairC);
        r(3, hy - 1, 2, 1, o.ribbon);
        r(19, hy - 1, 2, 1, o.ribbon);
      } else {
        e(18, hy + 2, 1.3, 2.6, o.hairC);
        r(17, hy - 1, 2, 1, o.ribbon);
      }
    }
    if (o.hat === "cap") {
      e(12, hy - 5, 7, 2.6, o.hatC);
      r(6, hy - 5, 12, 1, "#f4efe4");
      if (dir === 0) r(7, hy - 3, 10, 1.5, shade(o.hatC));
      if (dir === 1) r(3, hy - 4, 5, 1.5, shade(o.hatC));
    }
    if (o.hat === "flat") {
      e(12, hy - 5, 7.5, 2.4, o.hatC);
      d(12, hy - 6, 6, 1.5, shade(o.hatC), 0.5);
      if (dir === 0) r(6, hy - 4, 12, 1.2, shade(o.hatC));
      if (dir === 1) r(4, hy - 4, 5, 1.2, shade(o.hatC));
    }
    if (o.hat === "brim" || o.hat === "veil") {
      e(12, hy - 5, 9, 2, o.hatC);
      e(12, hy - 7, 5, 2.6, o.hatC);
      r(7, hy - 6, 10, 1, o.band);
    }
    if (o.hat === "veil" && dir !== 2) {
      K3.dr(4, hy - 4, 16, 9, "#e8e2d2", 0.3);
    }
  }
  var LS = { coat: "#2c3040", coatD: "#1e2130", coatL: "#464c60", red: "#9a1a24", redD: "#6a0f16", steel: "#cdd3dd", steelD: "#9aa2b0", steelL: "#f4f8ff", gold: "#d8b84a", glove: "#d8d0c0", hair: "#14141c" };
  function leaderBody(K3, dir, step, bob) {
    const { r, e, t, p } = K3;
    const y = bob * 0.5;
    if (dir === 1) {
      t([[8, 15 + y], [15, 15 + y], [18, 29], [5, 29]], LS.coat);
      t([[13, 15 + y], [15, 15 + y], [18, 29], [14, 29]], LS.coatD);
      t([[6, 26], [9, 26], [9, 29], [5, 29]], LS.red);
      r(8, 13 + y, 7, 3, LS.coat);
      r(8, 13 + y, 7, 1, LS.coatL);
      r(9 + step * 0.4, 20 + y, 2, 5, LS.coatD);
      r(9 + step * 0.4, 24 + y, 2, 2, LS.glove);
      r(8 + step * 0.4, 26 + y, 1, 3, LS.glove);
      r(10 + step * 0.4, 26 + y, 1, 3, LS.glove);
      e(12, 9 + y, 6, 6, LS.hair);
      r(5, 5 + y, 8, 10, LS.steel);
      r(5, 5 + y, 8, 1, LS.steelL);
      r(10, 6 + y, 3, 9, LS.steelD);
      r(5, 8 + y, 4, 1, "#000");
      r(5, 7 + y, 7, 1, LS.gold);
      r(3, 10 + y, 3, 3, LS.steel);
      r(3, 12 + y, 3, 1, LS.steelD);
      p(6, 5 + y, LS.gold);
      return;
    }
    t([[6, 15 + y], [18, 15 + y], [21, 29], [3, 29]], LS.coat);
    t([[14, 15 + y], [18, 15 + y], [21, 29], [14, 29]], LS.coatD);
    t([[6, 15 + y], [7, 15 + y], [5, 29], [3, 29]], LS.coatL);
    if (dir === 2) {
      r(11.5, 16 + y, 1, 9, LS.coatD);
      t([[11.3, 24], [12.7, 24], [14.6, 29], [9.4, 29]], LS.red);
      t([[12, 24], [12.7, 24], [14.6, 29], [12, 29]], LS.redD);
      r(6, 12 + y, 12, 4, LS.coat);
      r(6, 12 + y, 12, 1, LS.coatL);
      r(7, 15 + y, 10, 1, LS.coatD);
      e(12, 9 + y, 7, 6.5, LS.hair);
      r(4.4, 4 + y, 1.8, 10, LS.steel);
      r(17.8, 4 + y, 1.8, 10, LS.steelD);
      r(4.4, 4 + y, 1.8, 1, LS.steelL);
      r(5, 8 + y, 14, 1.6, LS.steelD);
      r(5, 8.6 + y, 14, 0.5, LS.gold);
      r(10.8, 7.4 + y, 2.4, 2.8, LS.gold);
      r(11.4, 8 + y, 1.2, 1.4, "#8a6a2a");
      p(7, 5 + y, "#3a3a48");
      p(15, 6 + y, "#3a3a48");
      return;
    }
    t([[11, 17 + y], [13, 17 + y], [15, 29], [9, 29]], LS.red);
    t([[12, 17 + y], [13, 17 + y], [15, 29], [12, 29]], LS.redD);
    r(6, 12 + y, 12, 4, LS.coat);
    r(6, 12 + y, 12, 1, LS.coatL);
    r(10, 14 + y, 4, 3, "#e8e2d2");
    for (const yy of [18, 21, 24]) p(10, yy + y, "#d8dee8");
    r(17, 19 + y - step * 0.5, 2, 3, LS.coatD);
    r(17, 22 + y - step * 0.5, 2, 2, LS.glove);
    r(16, 24 + y - step * 0.5, 1, 3, LS.glove);
    r(18, 24 + y - step * 0.5, 1, 4, LS.glove);
    r(5, 19 + y + step * 0.5, 2, 4, LS.coatD);
    e(12, 9 + y, 7, 6.5, LS.hair);
    r(7, 3 + y, 10, 11, LS.steel);
    r(13, 3 + y, 4, 11, LS.steelD);
    r(7, 3 + y, 10, 1, LS.steelL);
    r(7, 3 + y, 1, 11, LS.steelL);
    r(7, 6 + y, 10, 1, LS.gold);
    p(12, 4 + y, LS.gold);
    p(11, 5 + y, LS.gold);
    p(13, 5 + y, LS.gold);
    r(8, 8 + y, 3, 1, "#000");
    r(13, 8 + y, 3, 1, "#000");
    r(11.5, 9 + y, 1, 4, LS.steelD);
    r(8, 12 + y, 8, 1, LS.steelD);
    p(8, 3 + y, "#fff");
  }
  var IR = { iron: "#5e6470", ironD: "#40454f", ironL: "#9aa2ae", rivet: "#c8ced8", rust: "#7a4a38", tusk: "#b8bcc4", hood: "#1a1f2c", hoodD: "#10131c", jer: "#161b26", jerD: "#0c0f18", jerL: "#2a3242", glove: "#0a0c12" };
  function maskBody(K3, o, dir, step, bob) {
    const { r, e, t, p } = K3;
    if (o.lead) {
      leaderBody(K3, dir, step, bob);
      return;
    }
    const b2 = bob * 0.5, ty = 16 + bob;
    K3.s(12, ty + 4.4, 6.6, 5.4, IR.jer, IR.jerD, null, 0.3);
    r(6.5, ty + 0.4, 11, 1, IR.jerL);
    r(6.6, ty + 8.4, 10.8, 1, "#2a2216");
    if (dir === 2) r(11.5, ty + 1, 1, 7, IR.jerD);
    else if (dir === 0) {
      p(12, ty + 8.4, "#6a6250");
      r(11.5, ty + 1, 1, 2, IR.jerL);
    }
    if (dir === 1) {
      e(12 - step, ty + 3.6, 2, 3, IR.jerL);
      e(12 - step, ty + 6, 1.8, 1.6, IR.glove);
    } else {
      e(5.4, ty + 3.4 + step * 0.5, 2, 3, IR.jerL);
      e(18.6, ty + 3.4 - step * 0.5, 2, 3, IR.jerL);
      e(5.4, ty + 6 + step * 0.5, 1.7, 1.5, IR.glove);
      e(18.6, ty + 6 - step * 0.5, 1.7, 1.5, IR.glove);
    }
    if (dir === 1) t([[12, 6 + b2], [16, 1 + b2], [17, 7 + b2]], IR.hood);
    else {
      t([[5, 7 + b2], [6, 1 + b2], [10, 4.5 + b2]], IR.hood);
      t([[14, 4.5 + b2], [18, 1 + b2], [19, 7 + b2]], IR.hood);
    }
    e(12, 10.5 + b2, 7.6, 7, IR.hood);
    e(12, 15 + b2, 6, 2, IR.hoodD);
    e(9.4, 6.4 + b2, 2.4, 1.2, "#2a3142");
    if (dir === 2) {
      r(4.4, 9 + b2, 15.2, 1.4, IR.ironD);
      r(4.4, 9 + b2, 15.2, 0.5, IR.iron);
      r(10.6, 8.2 + b2, 2.8, 3, IR.iron);
      r(11.2, 8.8 + b2, 1.6, 1.8, IR.ironD);
      p(11.6, 9.2 + b2, IR.rivet);
      r(3.8, 7.6 + b2, 1.2, 7, IR.iron);
      r(19, 7.6 + b2, 1.2, 7, IR.iron);
      r(3.8, 7.6 + b2, 1.2, 1, IR.ironL);
      r(19, 7.6 + b2, 1.2, 1, IR.ironL);
      p(4, 14 + b2, IR.rust);
      return;
    }
    if (dir === 1) {
      t([[4.5, 5.5 + b2], [12, 5.5 + b2], [12.5, 16 + b2], [6, 16 + b2], [4, 12 + b2], [3.6, 8 + b2]], IR.iron);
      r(4.5, 5.5 + b2, 7.5, 0.8, IR.ironL);
      r(4, 7.6 + b2, 8, 1, IR.ironD);
      r(5, 9.4 + b2, 3.2, 1, "#000");
      r(0.8, 11 + b2, 4, 3, IR.iron);
      r(0.6, 11 + b2, 1, 3, IR.ironL);
      p(0.8, 12.2 + b2, "#000");
      t([[5.6, 15 + b2], [7, 15 + b2], [6, 18 + b2]], IR.tusk);
      r(12, 9 + b2, 7, 1.3, IR.ironD);
      p(18, 9.2 + b2, IR.rivet);
      p(5, 6.6 + b2, IR.rivet);
      p(11, 6.6 + b2, IR.rivet);
      p(11, 14.6 + b2, IR.rivet);
      p(9, 13 + b2, IR.rust);
      return;
    }
    t([[5.8, 5.6 + b2], [18.2, 5.6 + b2], [19.2, 11 + b2], [17.4, 16.2 + b2], [6.6, 16.2 + b2], [4.8, 11 + b2]], IR.iron);
    t([[13, 5.6 + b2], [18.2, 5.6 + b2], [19.2, 11 + b2], [17.4, 16.2 + b2], [13, 16.2 + b2]], IR.ironD);
    r(6.2, 5.6 + b2, 11.6, 0.8, IR.ironL);
    r(5.6, 7.8 + b2, 12.8, 1, IR.ironD);
    for (const [x, y] of [[6.6, 6.6], [17, 6.6], [5.4, 11.6], [18.2, 11.6], [7.2, 15], [16.4, 15]]) p(x, y + b2, IR.rivet);
    r(7.2, 9.4 + b2, 3.6, 1.1, "#000");
    r(13.2, 9.4 + b2, 3.6, 1.1, "#000");
    e(12, 13 + b2, 3.2, 2, IR.ironL);
    e(12, 13 + b2, 2.6, 1.5, IR.iron);
    p(10.8, 12.8 + b2, "#000");
    p(12.6, 12.8 + b2, "#000");
    t([[8.4, 15.6 + b2], [9.8, 15.6 + b2], [8.8, 18.4 + b2]], IR.tusk);
    t([[14.2, 15.6 + b2], [15.6, 15.6 + b2], [15.2, 18.4 + b2]], IR.tusk);
    p(16.6, 13.4 + b2, IR.rust);
    p(7, 12.6 + b2, IR.rust);
  }
  function bike(o = {}) {
    const [c, g] = cv(36, 24);
    const K3 = kit(g);
    const { r, e, p } = K3;
    const q = SC, line2 = (x0, y0, x1, y1, col, w = 1) => {
      const P4 = w > 1 ? Math.max(1, Math.round(w * q * 0.7)) : 1, n2 = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 * q);
      const seen = /* @__PURE__ */ new Set();
      g.fillStyle = col;
      for (let i = 0; i <= n2; i++) {
        const X = Math.round((x0 + (x1 - x0) * i / n2) * q), Y = Math.round((y0 + (y1 - y0) * i / n2) * q), k = X + "," + Y;
        if (seen.has(k)) continue;
        seen.add(k);
        g.fillRect(X, Y, P4, P4);
      }
    };
    const wheel = (cx, cy) => {
      const ringAt = (rad2, col) => {
        for (let a = 0; a < 96 * q; a++) {
          const t = a / (96 * q) * Math.PI * 2;
          g.fillStyle = typeof col === "function" ? col(t) : col;
          g.fillRect(Math.round((cx + Math.cos(t) * rad2) * q - 0.5), Math.round((cy + Math.sin(t) * rad2) * q - 0.5), 1, 1);
        }
      };
      ringAt(6.5, "#24242e");
      ringAt(6.5 - 0.7 / q, "#24242e");
      ringAt(5.8, "#3a3a46");
      ringAt(5, (t) => t > 3.6 && t < 5.4 ? "#e0e4ec" : "#9aa0ac");
      for (let k = 0; k < 6; k++) {
        const t = k / 6 * Math.PI + 0.3;
        line2(cx - Math.cos(t) * 4.4, cy - Math.sin(t) * 4.4, cx + Math.cos(t) * 4.4, cy + Math.sin(t) * 4.4, "rgba(150,156,168,.55)");
      }
      r(cx - 1, cy - 1, 2, 2, "#d8dee8");
      p(cx - 1, cy - 1, "#ffffff");
    };
    wheel(7.5, 16.5);
    wheel(28.5, 16.5);
    const RED = o.frame || "#9a4a2e", RD = o.dark || "#5e2a1a", RL = o.light || "#c27a58";
    line2(17, 17.5, 7.5, 16.5, RD);
    line2(13, 8, 7.5, 16.5, RD);
    line2(17, 17.5, 26, 9.5, RED, 2);
    line2(17, 17.5, 13.5, 8, RED);
    line2(13, 7.5, 25.5, 6.5, RED);
    line2(13.5, 7, 25, 6, RL);
    r(25, 5, 2, 5, RED);
    p(25, 5, RL);
    line2(26, 10, 28.5, 16.5, "#5a5e68");
    line2(27, 10, 29, 16, "#8a909c");
    line2(25.5, 5, 25.5, 3, "#9aa0ac");
    r(25, 3, 4, 1, "#c0c6d0");
    line2(29, 3, 30, 5, "#c0c6d0");
    line2(30, 5, 29, 7, "#c0c6d0");
    r(27, 7, 2, 1, "#c0c6d0");
    r(28, 3, 2, 1, "#3a2a22");
    line2(13, 7.5, 12, 5, "#b8bcc8");
    r(9, 4, 6, 1.6, "#6a4024");
    r(9, 4, 6, 0.6, "#9a6a40");
    r(14, 5, 1, 1, "#4a2a18");
    for (let a = 0; a < 30 * q; a++) {
      const t = a / (30 * q) * Math.PI * 2;
      g.fillStyle = "#8a909c";
      g.fillRect(Math.round((17 + Math.cos(t) * 2.3) * q - 0.5), Math.round((17.5 + Math.sin(t) * 2.3) * q - 0.5), 1, 1);
    }
    r(16, 16.5, 2, 2, "#d8dee8");
    line2(17, 15.2, 7.5, 15, "#3a3a46");
    line2(17, 19.8, 7.5, 18, "#3a3a46");
    line2(17, 17.5, 19, 21, "#c0c6d0");
    r(18, 21, 3, 1, "#2a2a34");
    line2(4, 9, 13, 8.5, "#6a6e78");
    line2(5, 9, 7, 15.5, "#6a6e78");
    if (o.crate !== false) {
      r(1, 2, 12, 7, "#a87a4a");
      r(1, 2, 12, 1, "#d0a26a");
      r(1, 5, 12, 0.8, "#7a5430");
      r(1, 8, 12, 1, "#7a5430");
      r(1, 2, 1, 7, "#c89a6a");
      r(12, 2, 1, 7, "#6a4628");
      r(6.5, 2, 1, 7, "#8a6038");
      line2(1, 3, 12, 8, "rgba(232,210,160,.9)");
      if (o.packet) {
        r(1.2, 3.4, 6.2, 1.8, "#3e5a48");
        r(1.2, 3.4, 6.2, 0.5, "#6a8a6e");
        r(5, 3.4, 0.6, 1.8, "#d8c8a0");
      }
      r(1, 1.6, 4.6, 1.6, "#4a3020");
      r(0.8, 0, 2, 2, "#b08a6a");
      r(1.3, 0.5, 1, 1.1, "#e8b0a8");
      r(3.4, 0, 2, 2, "#b08a6a");
      r(3.9, 0.5, 1, 1.1, "#e8b0a8");
      e(3, 2.6, 2.6, 1.6, "#b08a6a");
      r(1.4, 3.6, 3.4, 0.5, "#8a6a4a");
      p(1.8, 2.1, NIGHT4);
      p(0.4, 2.7, "#e8b0a8");
    }
    outline(c);
    return c;
  }

  // ../CrankHog/src/renderer/src/features/pokehog/art/tiles.ts
  var S2 = S;
  var TP = TILE * S2;
  var at = (v) => Math.round(v * S2);
  var BAYER3 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  var hash3 = (x, y, s = 0) => {
    const n2 = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
    return n2 - Math.floor(n2);
  };
  function rect(g, x, y, w, h, c) {
    g.fillStyle = c;
    const X = at(x), Y = at(y);
    g.fillRect(X, Y, Math.max(1, at(x + w) - X), Math.max(1, at(y + h) - Y));
  }
  function px(g, x, y, c) {
    rect(g, x, y, 1, 1, c);
  }
  function dot(g, X, Y, c) {
    g.fillStyle = c;
    g.fillRect(X, Y, 1, 1);
  }
  function dith(g, x, y, w, h, c, lvl) {
    g.fillStyle = c;
    for (let j = at(y); j < at(y + h); j++) for (let i = at(x); i < at(x + w); i++) if ((BAYER3[(j & 3) * 4 + (i & 3)] ?? 1) < lvl) g.fillRect(i, j, 1, 1);
  }
  function oval2(g, cx, cy, rx, ry, c) {
    g.fillStyle = c;
    const X0 = cx * S2, Y0 = cy * S2, RX = rx * S2, RY = ry * S2;
    for (let Y = Math.floor(Y0 - RY); Y <= Math.ceil(Y0 + RY); Y++) {
      const dy = (Y + 0.5 - Y0) / RY;
      if (dy * dy > 1) continue;
      const half = RX * Math.sqrt(1 - dy * dy);
      const a = Math.ceil(X0 - half - 0.5), b2 = Math.floor(X0 + half - 0.5);
      if (b2 >= a) g.fillRect(a, Y, b2 - a + 1, 1);
    }
  }
  function line(g, x0, y0, x1, y1, c) {
    g.fillStyle = c;
    const n2 = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * S2);
    for (let i = 0; i <= n2; i++) g.fillRect(Math.round((x0 + (x1 - x0) * i / n2) * S2 - 0.5), Math.round((y0 + (y1 - y0) * i / n2) * S2 - 0.5), 1, 1);
  }
  function ring(g, cx, cy, r, c) {
    g.fillStyle = c;
    const n2 = Math.ceil(r * S2 * 8);
    for (let i = 0; i < n2; i++) g.fillRect(Math.round((cx + Math.cos(i / n2 * Math.PI * 2) * r) * S2 - 0.5), Math.round((cy + Math.sin(i / n2 * Math.PI * 2) * r) * S2 - 0.5), 1, 1);
  }
  function cobble(g, x, y, tx, ty) {
    rect(g, x, y, TILE, TILE, "#4e4a48");
    g.save();
    g.beginPath();
    g.rect(at(x), at(y), at(x + TILE) - at(x), at(y + TILE) - at(y));
    g.clip();
    for (let j = -1; j < 5; j++) for (let i = -1; i < 4; i++) {
      const gx = tx * 3 + i, gy = ty * 4 + j;
      const cx = x + i * 5.4 + (gy % 2 ? 2.7 : 0) + (hash3(gx, gy, 7) - 0.5) * 0.8 + 2.6, cy = y + j * 4 + 2 + (hash3(gx, gy, 8) - 0.5) * 0.5;
      const c = ["#8e8884", "#9a948e", "#85807c", "#7c7874"][Math.floor(hash3(gx, gy) * 4)] ?? "#8e8884";
      oval2(g, cx, cy + 0.4, 2.3, 1.55, "#3e3a38");
      oval2(g, cx, cy, 2.2, 1.45, c);
      oval2(g, cx - 0.5, cy - 0.5, 1.1, 0.6, "#aaa49c");
    }
    g.restore();
  }
  function ground(g, x, y, tx, ty, map) {
    const on = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => tileAt(map, tx + (dx ?? 0), ty + (dy ?? 0))?.art === "cobble");
    if (on) cobble(g, x, y, tx, ty);
    else grass(g, x, y, tx, ty);
    return on;
  }
  function grass(g, x, y, tx, ty) {
    rect(g, x, y, TILE, TILE, "#5b8a3c");
    const X = at(x), Y = at(y);
    for (let j = 0; j < TP; j++)
      for (let i = 0; i < TP; i++) {
        const v = hash3(tx * TP + i, ty * TP + j, 1);
        if (v < 0.07) dot(g, X + i, Y + j, "#4a7530");
        else if (v > 0.95) dot(g, X + i, Y + j, "#78a854");
      }
    for (let k = 0; k < 5; k++) {
      const i = Math.floor(hash3(tx, ty, k + 4) * (TP - 3)), j = Math.floor(hash3(tx, ty, k + 9) * (TP - 4));
      g.fillStyle = "#3e6a28";
      g.fillRect(X + i, Y + j, 1, 3);
      dot(g, X + i + 1, Y + j, "#86b860");
    }
  }
  function path(g, x, y, tx, ty, map) {
    rect(g, x, y, TILE, TILE, "#b89a6a");
    dith(g, x, y, TILE, TILE, "#a4865a", 0.3);
    for (let k = 0; k < 3; k++) {
      const X = at(x) + Math.floor(hash3(tx, ty, k) * (TP - 2)), Y = at(y) + Math.floor(hash3(tx, ty, k + 7) * (TP - 2));
      g.fillStyle = "#8a6e48";
      g.fillRect(X, Y, 2, 1);
      dot(g, X, Y - 1, "#d8c094");
    }
    for (let k = 0; k < 5; k++) dot(g, at(x) + Math.floor(hash3(tx, ty, k + 20) * TP), at(y) + Math.floor(hash3(tx, ty, k + 27) * TP), k % 2 ? "#d8c094" : "#8a6e48");
    const isPath = (dx, dy) => ["path", "gate", "housedoor", "bridge", "startline", "cobble"].includes(tileAt(map, tx + dx, ty + dy)?.art ?? "path");
    if (!isPath(-1, 0)) dith(g, x, y, 2, TILE, "#5b8a3c", 0.6);
    if (!isPath(1, 0)) dith(g, x + TILE - 2, y, 2, TILE, "#5b8a3c", 0.6);
    if (!isPath(0, -1)) dith(g, x, y, TILE, 2, "#5b8a3c", 0.6);
    if (!isPath(0, 1)) dith(g, x, y + TILE - 2, TILE, 2, "#5b8a3c", 0.6);
  }
  function floor(g, x, y, tx, ty) {
    rect(g, x, y, TILE, TILE, "#8a6040");
    for (let j = 0; j < TILE; j += 4) {
      rect(g, x, y + j, TILE, 1, "#6e4a30");
      const seam = Math.floor(hash3(tx, ty + j, 3) * 16);
      rect(g, x + seam, y + j, 1, 4, "#6e4a30");
      rect(g, x, y + j + 1, TILE, 1, "#9a7050");
    }
    if (hash3(tx, ty, 5) > 0.7) px(g, x + 5, y + 10, "#5a3a24");
  }
  function rug(g, x, y, tx, ty, map) {
    floor(g, x, y, tx, ty);
    const is = (dx, dy) => tileAt(map, tx + dx, ty + dy)?.art === "rug" || tileAt(map, tx + dx, ty + dy)?.art === "table";
    const l = is(-1, 0) ? 0 : 2, r = is(1, 0) ? 0 : 2, t = is(0, -1) ? 0 : 2, b2 = is(0, 1) ? 0 : 2;
    rect(g, x + l, y + t, TILE - l - r, TILE - t - b2, "#8a2a32");
    dith(g, x + l, y + t, TILE - l - r, TILE - t - b2, "#a03a40", 0.25);
    if (!t) return;
    rect(g, x + l, y + t, TILE - l - r, 1, "#d8b84a");
  }
  function wall(g, x, y, tx, _ty, window2) {
    rect(g, x, y, TILE, TILE, "#d8c8a8");
    dith(g, x, y, TILE, TILE, "#c4b494", 0.3);
    rect(g, x, y + 12, TILE, 4, "#6a4a2a");
    rect(g, x, y + 12, TILE, 1, "#8a6a4a");
    if (tx % 3 === 0) rect(g, x + 7, y, 2, 12, "#7a5a3a");
    if (window2) {
      rect(g, x + 3, y + 2, 10, 8, "#7a5a3a");
      rect(g, x + 4, y + 3, 8, 6, "#9ad0ff");
      rect(g, x + 4, y + 3, 8, 2, "#c8e8ff");
      rect(g, x + 7, y + 3, 1, 6, "#7a5a3a");
      dith(g, x + 2, y + 10, 12, 2, "#fff2c0", 0.3);
    }
  }
  function straw(g, x, y, tx, ty) {
    rect(g, x, y, TILE, TILE, "#a88a52");
    dith(g, x, y, TILE, TILE, "#967846", 0.28);
    for (let k = 0; k < 7; k++) {
      const i = Math.floor(hash3(tx, ty, k) * 14), j = Math.floor(hash3(tx, ty, k + 11) * 15);
      rect(g, x + i, y + j, 3, 1, hash3(tx, ty, k + 30) > 0.5 ? "#d8bc78" : "#7a5e34");
    }
  }
  function plank(g, x, y, map, tx, ty) {
    rect(g, x, y, TILE, TILE, "#6a4024");
    for (let i = 0; i < TILE; i += 4) {
      rect(g, x + i, y, 1, TILE, "#4a2a16");
      dith(g, x + i + 1, y, 3, TILE, "#7a4c2c", 0.2);
    }
    if (tileAt(map, tx, ty + 1)?.walk) {
      rect(g, x, y + 13, TILE, 3, "#3a2010");
      rect(g, x, y + 13, TILE, 1, "#8a5a34");
    }
  }
  function wood(g, x, y, w, h, base, dark, light4) {
    rect(g, x, y, w, h, base);
    rect(g, x, y, w, 1, light4);
    rect(g, x, y + h - 1, w, 1, dark);
    rect(g, x + w - 1, y, 1, h, dark);
  }
  function water(g, x, y, tx, ty, map) {
    rect(g, x, y, TILE, TILE, "#3a6a9a");
    dith(g, x, y, TILE, TILE, "#2e5a88", 0.35);
    for (let k = 0; k < 3; k++) {
      const i = Math.floor(hash3(tx, ty, k + 90) * 12), j = Math.floor(hash3(tx, ty, k + 95) * 15);
      rect(g, x + i, y + j, 4, 1, "#8ac0e8");
    }
    const wet = (dx) => ["water", "bridge", "bridgerail"].includes(tileAt(map, tx + dx, ty)?.art ?? "water");
    if (!wet(-1)) {
      rect(g, x, y, 2, TILE, "#6a5034");
      dith(g, x + 2, y, 1, TILE, "#6a5034", 0.5);
    }
    if (!wet(1)) {
      rect(g, x + 14, y, 2, TILE, "#6a5034");
      dith(g, x + 13, y, 1, TILE, "#6a5034", 0.5);
    }
  }
  function paintTile(g, art, x, y, tx, ty, map) {
    const at2 = (dx, dy) => tileAt(map, tx + dx, ty + dy)?.art;
    switch (art) {
      case "grass":
        return grass(g, x, y, tx, ty);
      case "flowers": {
        grass(g, x, y, tx, ty);
        for (let k = 0; k < 5; k++) {
          const i = 2 + Math.floor(hash3(tx, ty, k) * 12), j = 2 + Math.floor(hash3(tx, ty, k + 3) * 12);
          px(g, x + i, y + j, ["#f4efe4", "#e8c95a", "#e86a7a", "#c88ae8"][k % 4] ?? "#f4efe4");
          px(g, x + i, y + j + 1, "#3e6a28");
        }
        return;
      }
      case "path":
      case "gate": {
        path(g, x, y, tx, ty, map);
        if (art === "gate") {
          rect(g, x, y + 4, 2, 10, "#8a6a4a");
          rect(g, x + 14, y + 4, 2, 10, "#8a6a4a");
        }
        return;
      }
      case "floor":
        return floor(g, x, y, tx, ty);
      case "straw":
        return straw(g, x, y, tx, ty);
      case "plank":
        return plank(g, x, y, map, tx, ty);
      case "hooks": {
        plank(g, x, y, map, tx, ty);
        rect(g, x, y + 1, TILE, 2, "#3a2010");
        for (const i of [4, 11]) {
          rect(g, x + i, y + 3, 1, 5, "#8a8a92");
          rect(g, x + i - 1, y + 8, 1, 2, "#b8bcc8");
          rect(g, x + i - 1, y + 10, 3, 1, "#b8bcc8");
          px(g, x + i + 1, y + 9, "#b8bcc8");
        }
        return;
      }
      case "hay": {
        straw(g, x, y, tx, ty);
        rect(g, x, y + 1, TILE, 15, "#c8a24a");
        dith(g, x, y + 1, TILE, 15, "#a8842e", 0.35);
        for (let k = 0; k < 6; k++) rect(g, x + Math.floor(hash3(tx, ty, k) * 14), y + 2 + Math.floor(hash3(tx, ty, k + 5) * 12), 2, 1, "#ecd27a");
        rect(g, x, y + 8, TILE, 1, "#7a5a24");
        if (at2(0, 1) !== "hay") {
          rect(g, x, y + 14, TILE, 2, "#7a5a24");
          dith(g, x, y + 15, TILE, 1, "#000000", 0.4);
        }
        if (at2(0, -1) !== "hay") rect(g, x, y + 1, TILE, 1, "#ecd27a");
        return;
      }
      case "ladder": {
        straw(g, x, y, tx, ty);
        rect(g, x + 3, y, 2, TILE, "#8a5a30");
        rect(g, x + 11, y, 2, TILE, "#8a5a30");
        for (let j = 2; j < TILE; j += 4) rect(g, x + 3, y + j, 10, 1, "#a8743e");
        dith(g, x + 3, y, 10, 3, "#000000", 0.5);
        return;
      }
      case "block": {
        straw(g, x, y, tx, ty);
        const l = at2(-1, 0) !== "block", r = at2(1, 0) !== "block";
        rect(g, x + (l ? 2 : 0), y + 4, TILE - (l ? 2 : 0) - (r ? 2 : 0), 9, "#c8b48e");
        rect(g, x + (l ? 2 : 0), y + 4, TILE - (l ? 2 : 0) - (r ? 2 : 0), 1, "#e8dcbe");
        dith(g, x + (l ? 2 : 0), y + 5, TILE - (l ? 2 : 0) - (r ? 2 : 0), 3, "#b09c76", 0.25);
        rect(g, x + (l ? 2 : 0), y + 13, TILE - (l ? 2 : 0) - (r ? 2 : 0), 2, "#6a5034");
        if (l) rect(g, x + 3, y + 13, 2, 3, "#4a3420");
        if (r) rect(g, x + 11, y + 13, 2, 3, "#4a3420");
        return;
      }
      case "bench": {
        straw(g, x, y, tx, ty);
        wood(g, x, y + 3, TILE, 9, "#7a5030", "#4a2e1a", "#9a6a40");
        rect(g, x + 1, y + 12, 2, 4, "#4a2e1a");
        rect(g, x + 13, y + 12, 2, 4, "#4a2e1a");
        if (at2(-1, 0) !== "bench") {
          rect(g, x + 4, y, 4, 5, "#9ad0ff");
          rect(g, x + 4, y + 2, 4, 3, "#5a5a66");
        } else if (at2(1, 0) !== "bench") ring(g, x + 8, y + 5, 4, "#8a8a92");
        else {
          rect(g, x + 3, y + 4, 9, 3, "#efe9dc");
          rect(g, x + 4, y + 5, 6, 1, "#5a5a66");
        }
        return;
      }
      case "crates": {
        straw(g, x, y, tx, ty);
        wood(g, x + 1, y + 2, 14, 13, "#9a7042", "#5a3a1e", "#c09a62");
        rect(g, x + 1, y + 8, 14, 1, "#5a3a1e");
        if (at2(0, -1) !== "crates") for (let i = 0; i < 5; i++) px(g, x + 3 + i * 2, y + 3, "#6a9a3c");
        return;
      }
      case "sacks": {
        straw(g, x, y, tx, ty);
        oval2(g, x + 8, y + 10, 7, 4, "#b8a27a");
        dith(g, x + 2, y + 7, 12, 6, "#9a8460", 0.3);
        if (at2(-1, 0) === "sacks") {
          rect(g, x, y + 8, 6, 3, "#4a6a9a");
          rect(g, x, y + 8, 6, 1, "#6a8aba");
        }
        return;
      }
      case "rack": {
        plank(g, x, y, map, tx, ty);
        rect(g, x, y + 2, TILE, 2, "#3a2010");
        for (let i = 2; i < TILE; i += 4) {
          rect(g, x + i, y + 4, 1, 7, "#c8ccd6");
          px(g, x + i, y + 4, "#ffffff");
          rect(g, x + i - 1, y + 2, 3, 2, "#5a3a20");
          rect(g, x + i - 1, y + 8, 3, 3, "#d8d0b0");
        }
        return;
      }
      case "barndoorin": {
        straw(g, x, y, tx, ty);
        rect(g, x, y + 10, TILE, 6, "#3a2416");
        dith(g, x, y, TILE, 10, "#fff2c0", 0.22);
        return;
      }
      case "rug":
        return rug(g, x, y, tx, ty, map);
      case "wall":
        return wall(g, x, y, tx, ty, false);
      case "window":
        return wall(g, x, y, tx, ty, true);
      case "door": {
        floor(g, x, y, tx, ty);
        rect(g, x, y + 10, TILE, 6, "#4a3020");
        dith(g, x, y, TILE, 10, "#fff2c0", 0.18);
        return;
      }
      case "bed": {
        floor(g, x, y, tx, ty);
        const top = at2(0, -1) !== "bed";
        wood(g, x + 1, y + (top ? 1 : 0), 14, top ? 15 : 14, "#7a4a2a", "#4a2a18", "#9a6a3a");
        if (top) {
          rect(g, x + 3, y + 3, 10, 5, "#efe9dc");
          rect(g, x + 3, y + 7, 10, 1, "#cfc6b2");
        } else {
          rect(g, x + 2, y, 12, 12, "#4a6a9a");
          dith(g, x + 2, y, 12, 12, "#3a5a8a", 0.4);
          rect(g, x + 2, y, 12, 1, "#6a8aba");
        }
        return;
      }
      case "dresser": {
        floor(g, x, y, tx, ty);
        wood(g, x + 1, y, 14, 15, "#7a5030", "#4a2e1a", "#9a6a40");
        rect(g, x + 2, y + 6, 12, 1, "#4a2e1a");
        px(g, x + 7, y + 3, "#d8b84a");
        px(g, x + 7, y + 10, "#d8b84a");
        if (at2(-1, 0) !== "dresser") {
          rect(g, x + 3, y - 1, 3, 3, "#e8e2d2");
          rect(g, x + 9, y - 2, 2, 4, "#5a8ac8");
        }
        return;
      }
      case "stove": {
        floor(g, x, y, tx, ty);
        const sl = at2(-1, 0) !== "stove", sr = at2(1, 0) !== "stove";
        rect(g, x + (sl ? 1 : 0), y + 1, TILE - (sl ? 1 : 0) - (sr ? 1 : 0), 14, "#2a2a32");
        rect(g, x + (sl ? 1 : 0), y + 1, TILE - (sl ? 1 : 0) - (sr ? 1 : 0), 1, "#5a5a66");
        if (sl && !sr) {
          rect(g, x + 9, y + 8, 7, 5, "#1a1a20");
          dith(g, x + 10, y + 9, 6, 3, "#ff9a2e", 0.5);
        } else if (sr && !sl) {
          rect(g, x, y + 8, 7, 5, "#1a1a20");
          dith(g, x, y + 9, 6, 3, "#ff9a2e", 0.5);
        } else {
          rect(g, x + 3, y + 8, 10, 5, "#1a1a20");
          dith(g, x + 4, y + 9, 8, 3, "#ff9a2e", 0.5);
        }
        if (at2(-1, 0) !== "stove") {
          rect(g, x + 5, y - 1, 7, 4, "#6a6e78");
          rect(g, x + 5, y - 1, 7, 1, "#9aa0ac");
        }
        return;
      }
      case "table": {
        rug(g, x, y, tx, ty, map);
        const l = at2(-1, 0) !== "table", r = at2(1, 0) !== "table", t = at2(0, -1) !== "table", b2 = at2(0, 1) !== "table";
        rect(g, x + (l ? 1 : 0), y + (t ? 2 : 0), TILE - (l ? 1 : 0) - (r ? 1 : 0), TILE - (t ? 2 : 0) - (b2 ? 3 : 0), "#9a6a40");
        dith(g, x, y + 2, TILE, TILE - 5, "#8a5a34", 0.25);
        if (t) rect(g, x + (l ? 1 : 0), y + 2, TILE - (l ? 1 : 0) - (r ? 1 : 0), 1, "#b88a5a");
        if (b2) rect(g, x + (l ? 1 : 0), y + 13, TILE - (l ? 1 : 0) - (r ? 1 : 0), 2, "#5a3a20");
        if ((tx + ty) % 2 === 0) {
          rect(g, x + 5, y + 6, 6, 4, "#e8e2d2");
          rect(g, x + 6, y + 7, 4, 2, "#c8a86a");
        }
        return;
      }
      case "chair": {
        floor(g, x, y, tx, ty);
        wood(g, x + 3, y + 1, 10, 6, "#7a4a2a", "#4a2a18", "#9a6a3a");
        wood(g, x + 3, y + 7, 10, 6, "#8a5a34", "#4a2a18", "#aa7a4a");
        rect(g, x + 4, y + 13, 1, 3, "#4a2a18");
        rect(g, x + 11, y + 13, 1, 3, "#4a2a18");
        return;
      }
      case "boots": {
        floor(g, x, y, tx, ty);
        rect(g, x + 1, y + 10, 14, 2, "#5a3a24");
        rect(g, x + 3, y + 5, 3, 5, "#3a2a22");
        rect(g, x + 3, y + 9, 5, 2, "#3a2a22");
        rect(g, x + 9, y + 4, 3, 6, "#5a4a3a");
        rect(g, x + 9, y + 9, 5, 2, "#5a4a3a");
        return;
      }
      case "tree": {
        grass(g, x, y, tx, ty);
        dith(g, x + 1, y + 10, 14, 6, "#1e3a1a", 0.55);
        oval2(g, x + 8, y + 7, 8, 8, "#2e5a24");
        oval2(g, x + 6, y + 5, 5, 5, "#3e7a30");
        dith(g, x + 2, y + 1, 7, 5, "#5a9a44", 0.4);
        rect(g, x + 7, y + 13, 2, 3, "#5a3a24");
        return;
      }
      case "barnroof":
      case "roof": {
        const base = art === "roof" ? "#8a3a2a" : "#5a2a1a", dark = art === "roof" ? "#6a2a1e" : "#3e1c12", lite = art === "roof" ? "#a84a36" : "#74382a";
        rect(g, x, y, TILE, TILE, base);
        for (let j = 0; j < TILE; j += 4) {
          rect(g, x, y + j + 3, TILE, 1, dark);
          for (let i = j / 4 % 2 ? 0 : 4; i < TILE; i += 8) rect(g, x + i, y + j, 1, 3, dark);
        }
        if (at2(0, -1) !== art) rect(g, x, y, TILE, 2, lite);
        if (at2(0, 1) !== art) {
          rect(g, x, y + 13, TILE, 3, dark);
          dith(g, x, y + 15, TILE, 1, "#000000", 0.5);
        }
        return;
      }
      case "barnwall":
      case "housewall":
      case "housewindow": {
        const barn2 = art === "barnwall";
        rect(g, x, y, TILE, TILE, barn2 ? "#7a4a2a" : "#d8c8a8");
        if (barn2) for (let i = 0; i < TILE; i += 4) {
          rect(g, x + i, y, 1, TILE, "#5a3420");
          dith(g, x + i + 1, y, 3, TILE, "#6a4024", 0.2);
        }
        else {
          dith(g, x, y, TILE, TILE, "#c4b494", 0.3);
          if (tx % 4 === 0) rect(g, x, y, 2, TILE, "#7a5a3a");
        }
        if (at2(0, -1) !== art && at2(0, -1) !== "housewindow" && at2(0, -1) !== "housewall") dith(g, x, y, TILE, 3, "#000000", 0.45);
        if (art === "housewindow") {
          rect(g, x + 3, y + 3, 10, 9, "#6a4a2a");
          rect(g, x + 4, y + 4, 8, 7, "#9ad0ff");
          rect(g, x + 4, y + 4, 8, 2, "#c8e8ff");
          rect(g, x + 7, y + 4, 1, 7, "#6a4a2a");
          rect(g, x + 2, y + 12, 12, 2, "#5a8a3c");
        }
        if (at2(0, 1) === "grass" || at2(0, 1) === "path" || at2(0, 1) === "flowers") rect(g, x, y + 15, TILE, 1, "#3a2a1a");
        return;
      }
      case "barndoor": {
        rect(g, x, y, TILE, TILE, "#3a2416");
        wood(g, x + 1, y + 1, 14, 15, "#5a3420", "#2a160c", "#7a4a2a");
        line(g, x + 2, y + 2, x + 14, y + 14, "#2a160c");
        if (at2(-1, 0) === "barndoor") rect(g, x, y + 7, 2, 2, "#8a8a92");
        return;
      }
      case "housedoor": {
        rect(g, x, y, TILE, TILE, "#d8c8a8");
        wood(g, x + 3, y + 2, 10, 14, "#5a3a24", "#3a2416", "#7a5a3a");
        px(g, x + 10, y + 9, "#d8b84a");
        rect(g, x + 2, y + 15, 12, 1, "#8a8a92");
        return;
      }
      case "fence": {
        grass(g, x, y, tx, ty);
        rect(g, x, y + 5, TILE, 2, "#a88a6a");
        rect(g, x, y + 10, TILE, 2, "#a88a6a");
        rect(g, x + 2, y + 3, 2, 11, "#8a6a4a");
        rect(g, x + 2, y + 3, 2, 1, "#c8aa8a");
        rect(g, x, y + 7, TILE, 1, "#6a4a2a");
        return;
      }
      case "beans": {
        grass(g, x, y, tx, ty);
        rect(g, x, y + 8, TILE, 7, "#6a4a2a");
        for (let i = 1; i < TILE; i += 5) {
          rect(g, x + i + 1, y, 1, 13, "#8a6a4a");
          rect(g, x + i, y + 2, 3, 3, "#4a8a3a");
          rect(g, x + i - 1, y + 5, 4, 3, "#3e7a30");
          px(g, x + i + 2, y + 6, "#9ad070");
        }
        return;
      }
      case "tub": {
        grass(g, x, y, tx, ty);
        oval2(g, x + 8, y + 10, 8, 5, "#3a3d44");
        oval2(g, x + 8, y + 8, 8, 5, "#5a5e68");
        rect(g, x + 1, y + 6, 14, 3, "#7a5434");
        rect(g, x + 1, y + 6, 14, 1, "#9a7450");
        return;
      }
      case "woodpile": {
        grass(g, x, y, tx, ty);
        for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
          const cx = x + 3 + i * 5 + j % 2 * 2, cy = y + 12 - j * 4;
          oval2(g, cx, cy, 2.4, 2.4, "#7a5434");
          oval2(g, cx, cy, 1, 1, "#c89a6a");
        }
        return;
      }
      case "bike": {
        grass(g, x, y, tx, ty);
        return;
      }
      case "hedge": {
        grass(g, x, y, tx, ty);
        rect(g, x, y + 2, TILE, 13, "#2e5a24");
        for (let k = 0; k < 9; k++) {
          const i = Math.floor(hash3(tx, ty, k + 30) * 14), j = 2 + Math.floor(hash3(tx, ty, k + 40) * 11);
          rect(g, x + i, y + j, 2, 2, k % 3 ? "#3e7a30" : "#1e3a1a");
        }
        dith(g, x, y + 2, TILE, 3, "#5a9a44", 0.35);
        if (at2(0, 1) !== "hedge") dith(g, x, y + 14, TILE, 2, "#0a140a", 0.5);
        if (tx === 9 && ty === 20) {
          rect(g, x + 5, y + 6, 6, 6, "#14260f");
          px(g, x + 7, y + 8, "#5a3a24");
        }
        return;
      }
      case "waystone": {
        grass(g, x, y, tx, ty);
        dith(g, x + 2, y + 13, 12, 3, "#0a140a", 0.5);
        rect(g, x + 4, y + 1, 8, 14, "#8a8a92");
        rect(g, x + 5, y, 6, 1, "#8a8a92");
        rect(g, x + 4, y + 1, 2, 14, "#a4a4ac");
        rect(g, x + 10, y + 1, 2, 14, "#6a6a72");
        for (let j = 3; j < 12; j += 3) rect(g, x + 6, y + j, 4, 1, "#5a5a62");
        dith(g, x + 4, y + 1, 3, 6, "#5a8a3c", 0.4);
        return;
      }
      case "shutdoor": {
        rect(g, x, y, TILE, TILE, "#d8c8a8");
        wood(g, x + 3, y + 2, 10, 14, "#4a7a8a", "#2e5060", "#6a9aaa");
        px(g, x + 10, y + 9, "#d8b84a");
        return;
      }
      case "startline": {
        path(g, x, y, tx, ty, map);
        for (let j = 0; j < TILE; j += 2) rect(g, x + 6 + j / 2 % 2 * 2, y + j, 2, 2, "#f4efe4");
        return;
      }
      /* the bridge at Bramblecross */
      case "water":
        return water(g, x, y, tx, ty, map);
      case "bridge":
      case "bridgerail": {
        water(g, x, y, tx, ty, map);
        if (art === "bridgerail") {
          const below = at2(0, 1) === "bridge";
          dith(g, x, y + (below ? 12 : 0), TILE, 4, "#0a1a2a", 0.4);
          rect(g, x, y + (below ? 9 : 2), TILE, 3, "#7a5434");
          rect(g, x, y + (below ? 9 : 2), TILE, 1, "#a47a50");
          if (tx % 2 === 0) rect(g, x + 2, y + (below ? 9 : 2), 2, below ? 7 : 6, "#5a3a20");
          return;
        }
        for (let j = 0; j < TILE; j += 4) {
          rect(g, x, y + j, TILE, 3, "#9a7048");
          rect(g, x, y + j, TILE, 1, "#b88a5a");
          rect(g, x, y + j + 3, TILE, 1, "#5a3a20");
        }
        px(g, x + 3, y + 1, "#3a2416");
        px(g, x + 12, y + 9, "#3a2416");
        return;
      }
      case "stall": {
        const setts = ground(g, x, y, tx, ty, map);
        const l = at2(-1, 0) !== "stall";
        dith(g, x, y + 13, TILE, 3, setts ? "#2a241e" : "#1a2a10", 0.5);
        wood(g, x, y + 7, TILE, 7, "#9a6a40", "#5a3a20", "#b88a5a");
        for (let i = 0; i < TILE; i += 4) rect(g, x + i, y + 1, 4, 5, (i / 4 + (l ? 0 : 1)) % 2 ? "#f4efe4" : "#be222a");
        rect(g, x, y + 5, TILE, 1, "#7e141a");
        for (let k = 0; k < 4; k++) {
          const i = 2 + Math.floor(hash3(tx, ty, k + 80) * 11);
          rect(g, x + i, y + 8, 3, 2, ["#e8c95a", "#c88ae8", "#9ad070", "#e86a7a"][k] ?? "#e8c95a");
        }
        if (l) rect(g, x + 1, y + 1, 1, 13, "#5a3a20");
        else rect(g, x + 14, y + 1, 1, 13, "#5a3a20");
        return;
      }
      case "cheese": {
        grass(g, x, y, tx, ty);
        rect(g, x, y + 8, TILE, 7, "#8a6a4a");
        rect(g, x, y + 8, TILE, 1, "#a88a6a");
        if (at2(-1, 0) === "cheese") {
          oval2(g, x, y + 7, 9, 5, "#e8c95a");
          oval2(g, x, y + 5, 9, 4, "#f2dc80");
        }
        return;
      }
      case "stonewall": {
        grass(g, x, y, tx, ty);
        rect(g, x, y + 4, TILE, 10, "#8a8a92");
        for (let j = 0; j < 2; j++) for (let i = j ? 4 : 0; i < TILE; i += 8) {
          rect(g, x + i, y + 4 + j * 5, 7, 4, "#a4a4ac");
          rect(g, x + i, y + 8 + j * 5, 7, 1, "#6a6a72");
        }
        dith(g, x, y + 13, TILE, 2, "#0a140a", 0.5);
        return;
      }
      case "sign": {
        grass(g, x, y, tx, ty);
        rect(g, x + 7, y + 8, 2, 8, "#5a3a20");
        wood(g, x + 1, y + 2, 14, 7, "#b88a5a", "#5a3a20", "#d8b07a");
        rect(g, x + 3, y + 4, 10, 1, "#3a2416");
        rect(g, x + 3, y + 6, 6, 1, "#3a2416");
        return;
      }
      case "cobble":
        return cobble(g, x, y, tx, ty);
      case "trough": {
        ground(g, x, y, tx, ty, map);
        dith(g, x + 1, y + 13, 14, 2, "#0a140a", 0.5);
        wood(g, x + 1, y + 5, 14, 9, "#7a7a82", "#4a4a52", "#a4a4ac");
        rect(g, x + 3, y + 7, 10, 4, "#3a6a9a");
        rect(g, x + 3, y + 7, 10, 1, "#8ab8d8");
        return;
      }
      case "shelf":
      case "shelf.bay":
      case "shelf.plaque": {
        rect(g, x, y, TILE, TILE, "#3a2416");
        const shelfy = (a) => !!a && a.startsWith("shelf");
        for (let j = 0; j < 3; j++) {
          const sy = y + 1 + j * 5;
          let bx = x + 1;
          for (let k = 0; bx < x + TILE - 1; k++) {
            const w = 2 + Math.floor(hash3(tx, ty + j, k) * 2);
            const c = ["#6a2a22", "#2a3e5a", "#4a5a2a", "#6a4a22", "#3a2a3a"][Math.floor(hash3(tx + k, j, 3) * 5)] ?? "#6a2a22";
            rect(g, bx, sy, Math.min(w, x + TILE - 1 - bx), 4, c);
            px(g, bx, sy + 1, "#c9a86a");
            bx += w;
          }
          rect(g, x, sy + 4, TILE, 1, "#5a3a20");
        }
        if (art === "shelf.bay" || !shelfy(at2(-1, 0))) {
          rect(g, x, y, 2, TILE, "#2a180c");
          rect(g, x + 1, y, 1, TILE, "#6a4628");
        }
        if (!shelfy(at2(1, 0))) {
          rect(g, x + TILE - 2, y, 2, TILE, "#2a180c");
          rect(g, x + TILE - 2, y, 1, TILE, "#6a4628");
        }
        if (art === "shelf.plaque") {
          rect(g, x + 3, y + 5, 10, 4, "#6a4a1a");
          rect(g, x + 4, y + 6, 8, 2, "#d8b84a");
          rect(g, x + 5, y + 7, 6, 0.6, "#6a4a1a");
        }
        return;
      }
      case "pigeonholes": {
        floor(g, x, y, tx, ty);
        const top = at2(0, -1) !== "pigeonholes", foot = at2(0, 1) !== "pigeonholes";
        rect(g, x + 3, y + (top ? 1 : 0), 12, TILE - (top ? 1 : 0) - (foot ? 1 : 0), "#4a2e1a");
        if (top) rect(g, x + 3, y + 1, 12, 1, "#7a5030");
        for (let j = top ? 3 : 1; j < TILE - (foot ? 3 : 1); j += 4) for (let i = 0; i < 3; i++) {
          rect(g, x + 3.8 + i * 3.7, y + j, 3.2, 3, "#22140a");
          if (hash3(tx * 3 + i, ty * 4 + j, 2) > 0.3) rect(g, x + 4.1 + i * 3.7, y + j + 1, 2.6, 2, hash3(tx + i, j, 4) > 0.5 ? "#e8e2d2" : "#d0c4a6");
        }
        if (foot) {
          rect(g, x + 3, y + 13, 12, 2, "#3a2416");
          dith(g, x + 3, y + 15, 12, 1, "#0a0604", 0.5);
        }
        return;
      }
      case "strongbox": {
        floor(g, x, y, tx, ty);
        dith(g, x + 2, y + 13, 13, 2, "#0a0604", 0.5);
        rect(g, x + 2, y + 4, 12, 10, "#3a3a42");
        rect(g, x + 2, y + 4, 12, 1, "#6a6a72");
        rect(g, x + 2, y + 7, 12, 1, "#1e1e24");
        rect(g, x + 7, y + 8, 2, 3, "#c9a86a");
        return;
      }
      case "ditch": {
        const top = tileAt(map, tx, ty - 1)?.art !== "ditch", foot = tileAt(map, tx, ty + 1)?.art !== "ditch";
        rect(g, x, y, TILE, TILE, "#4e3e2c");
        dith(g, x, y, TILE, TILE, "#3a2c1e", 0.4);
        dith(g, x, y, TILE, TILE, "#6a5840", 0.12);
        if (foot) for (let i = 0; i < TILE; i++) {
          const wy = y + 8 + Math.round(Math.sin((tx * TILE + i) / 5) * 1.5);
          rect(g, x + i, wy, 1, 3, "#2e4a66");
          if ((tx * TILE + i) % 5 < 2) rect(g, x + i, wy, 1, 1, "#8ab8d8");
        }
        for (let k = 0; k < 3; k++) {
          const sx = x + 2 + Math.floor(hash3(tx, ty, k) * 11), sy = y + (foot ? 2 : 3) + Math.floor(hash3(tx, ty, k + 4) * (foot ? 5 : 10));
          const r2 = 1.4 + hash3(tx, ty, k + 9) * 1.2;
          oval2(g, sx, sy + 0.8, r2 + 0.3, r2 * 0.7, "#2a2016");
          oval2(g, sx, sy, r2, r2 * 0.7, ["#7a7a76", "#8a8682", "#6a6864"][k] ?? "#7a7a76");
          oval2(g, sx - 0.5, sy - 0.4, r2 * 0.45, r2 * 0.3, "#b4b4ae");
        }
        if (top) {
          dith(g, x, y, TILE, 4, "#5b8a3c", 0.6);
          rect(g, x, y + 3, TILE, 1, "#2e2216");
        }
        if (foot) {
          rect(g, x, y + 13, TILE, 1, "#2e2216");
          dith(g, x, y + 13, TILE, 3, "#5b8a3c", 0.6);
        }
        return;
      }
      default:
        rect(g, x, y, TILE, TILE, "#ff00ff");
    }
  }
  function drawMap(map, s = S) {
    const was = S2;
    S2 = s;
    TP = TILE * s;
    try {
      return withGrid(s, () => paintMap(map));
    } finally {
      S2 = was;
      TP = TILE * was;
    }
  }
  function paintMap(map) {
    const { w, h } = mapSize(map);
    const c = document.createElement("canvas");
    c.width = w * TP;
    c.height = h * TP;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) {
      const t = tileAt(map, tx, ty);
      paintTile(g, t?.art ?? "grass", tx * TILE, ty * TILE, tx, ty, map);
    }
    for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++)
      if (tileAt(map, tx, ty)?.art === "bike" && tileAt(map, tx - 1, ty)?.art !== "bike") {
        const wide = tileAt(map, tx + 1, ty)?.art === "bike";
        const x0 = wide ? tx * TILE - 2 : tx * TILE - 10;
        dith(g, x0 + 4, ty * TILE + 13, 28, 3, "#0a140a", 0.5);
        g.drawImage(bike(), at(x0), at(ty * TILE - 8));
      }
    return c;
  }

  // ../CrankHog/src/core/pixel-road/sprite-parts.ts
  var PART = { none: 0, body: 1, outline: 2, tusk: 3, snout: 4, wheel: 5 };
  var W2 = 72;
  var H2 = 64;
  var OX = 34;
  var OY = 58;
  var Canvas = class {
    constructor() {
      __publicField(this, "px", new Uint32Array(W2 * H2));
      __publicField(this, "part", new Uint8Array(W2 * H2));
    }
    dot(x, y, c, part = PART.body) {
      const X = Math.round(x);
      const Y = Math.round(y);
      if (X < 0 || Y < 0 || X >= W2 || Y >= H2) return;
      this.px[Y * W2 + X] = c >>> 0;
      this.part[Y * W2 + X] = part;
    }
    rect(x, y, w, h, c, part = PART.body) {
      for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) this.dot(x + xx, y + yy, c, part);
    }
    line(x0, y0, x1, y1, c, th = 1, part = PART.body) {
      let X0 = Math.round(x0);
      let Y0 = Math.round(y0);
      const X1 = Math.round(x1);
      const Y1 = Math.round(y1);
      const dx = Math.abs(X1 - X0);
      const sx = X0 < X1 ? 1 : -1;
      const dy = -Math.abs(Y1 - Y0);
      const sy = Y0 < Y1 ? 1 : -1;
      let err = dx + dy;
      const o = Math.floor((th - 1) / 2);
      for (; ; ) {
        this.rect(X0 - o, Y0 - o, th, th, c, part);
        if (X0 === X1 && Y0 === Y1) break;
        const e2 = 2 * err;
        if (e2 >= dy) {
          err += dy;
          X0 += sx;
        }
        if (e2 <= dx) {
          err += dx;
          Y0 += sy;
        }
      }
    }
    circle(cx, cy, r, c, part = PART.body) {
      const X = Math.round(cx);
      const Y = Math.round(cy);
      let x = r;
      let y = 0;
      let err = 1 - r;
      while (x >= y) {
        for (const [a, b2] of [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]]) this.dot(X + a, Y + b2, c, part);
        y++;
        if (err < 0) err += 2 * y + 1;
        else {
          x--;
          err += 2 * (y - x) + 1;
        }
      }
    }
    disc(cx, cy, r, c, part = PART.body) {
      const X = Math.round(cx);
      const Y = Math.round(cy);
      const ri = Math.ceil(r);
      for (let dy = -ri; dy <= ri; dy++) {
        const q = r * r - dy * dy;
        if (q < 0) continue;
        const w = Math.round(Math.sqrt(q));
        this.rect(X - w, Y + dy, 2 * w + 1, 1, c, part);
      }
    }
    /** Lays `src`'s opaque pixels, and their parts, over this one's. */
    paste(src) {
      for (let i = 0; i < src.px.length; i++) {
        if (!alpha(src.px[i] ?? 0)) continue;
        this.px[i] = src.px[i];
        this.part[i] = src.part[i];
      }
    }
    /** Rings every opaque pixel in the outline colour, on its four sides. */
    outline(c) {
      const src = this.px.slice();
      for (let y = 0; y < H2; y++)
        for (let x = 0; x < W2; x++) {
          const i = y * W2 + x;
          if (alpha(src[i] ?? 0)) continue;
          const near = x > 0 && alpha(src[i - 1] ?? 0) || x < W2 - 1 && alpha(src[i + 1] ?? 0) || y > 0 && alpha(src[i - W2] ?? 0) || y < H2 - 1 && alpha(src[i + W2] ?? 0);
          if (near) {
            this.px[i] = c >>> 0;
            this.part[i] = PART.outline;
          }
        }
    }
  };

  // ../CrankHog/src/core/pixel-road/clav-head.ts
  var CLAV_PHOTO = { size: 288, crop: { x: 60, y: 6, w: 213, h: 279 } };
  var PHOTO_GROW = 1.35;
  function photoOver(x, y, w, h) {
    const ph = h * PHOTO_GROW;
    const pw = ph * CLAV_PHOTO.crop.w / CLAV_PHOTO.crop.h;
    return { x: x + w / 2 - pw / 2, y: y + h - ph, w: pw, h: ph };
  }
  var CLAV_ROAD = {
    rows: [
      "...aaa....",
      ".baaaaaa..",
      ".bccdcbaa.",
      "cceegffca.",
      "bdeghgfeba",
      "bcchhdccba",
      "cccdfcceba",
      "dfeeffggcb",
      "egfddhhgd.",
      "effffhhfd.",
      "efefefgf..",
      ".egghhgf..",
      ".dfhhfe...",
      "..dddd...."
    ],
    pal: { a: "#201a16", b: "#483229", c: "#7c4c3c", d: "#9e604c", e: "#b47c5c", f: "#c48967", g: "#cc9574", h: "#d4a285" },
    chin: 4
  };
  var CLAV_AVATAR = {
    rows: [
      "........bbb...........",
      ".......bbaaaabb.......",
      "....baaaaaaaaaaaa.....",
      "..ebaaaaaaaaaaaaa.....",
      "..cbbbbbccccbbbaaaa...",
      ".jbbceeefggggfdcbbaa..",
      "lcbdeggfgiihhhgecbba..",
      "lccefhigiiiiiihgfcaab.",
      "lbdfdighijiiiiihgdbab.",
      ".bdgggijkkjiiiiigdbaab",
      ".adfgijlllkkiihhgecbbb",
      ".acccceklljecccdeecbab",
      ".bdggggjlljhgiigcedbab",
      ".bgdceffikhfdcfhiedbaa",
      "ecfcbgfdiiffcadfjgdbb.",
      ".eghjhdehhhfhihhjgecb.",
      ".gikihdhkhhiikkkjhe.e.",
      ".gjkkiffifikkkllkge...",
      ".giikkhdhchklllkkge...",
      ".fiikkhhkihklllkife...",
      ".fhikihhiiikllkkife...",
      ".ghiiighhhhikkkiifg...",
      ".ghhkffjllffkkikif....",
      ".gghkhfhhhhhklikif....",
      ".gfhkkkkkkkllkiihg....",
      "..fgikkkikllkihhg.....",
      "..gfgikkllkiihhgj.....",
      "...edhjlllkigggj......",
      "....eegiiigffg........",
      "......eddde..........."
    ],
    pal: { a: "#1b1511", b: "#30241e", c: "#5a362b", d: "#814835", e: "#8e5c4d", f: "#a95c48", g: "#ad785a", h: "#c28460", i: "#c78e6d", j: "#c2967c", k: "#d49d7d", l: "#d3a991" },
    chin: 8
  };

  // ../CrankHog/src/core/pixel-road/costumes-shop.ts
  var along = (x, y) => (x + 5) * 0.78 - (y + 23) * 0.625;
  var across = (x, y) => (x + 5) * 0.62 + (y + 23) * 0.78;
  var mod2 = (n2, m2) => (n2 % m2 + m2) % m2;
  function shopCostumeColour(pattern2, x, y, part, skin) {
    const u = along(x, y);
    const d = across(x, y);
    const sh = part === "shade";
    const arm3 = part === "sleeve" || part === "far-sleeve";
    switch (pattern2) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        if (arm3) return mod2(y, 3) === 0 ? k.stripe : k.shirt;
        if (sh) return k.shirtD;
        return mod2(Math.round(u), 3) === 1 ? k.stripe : k.shirt;
      }
      case "farmer": {
        const k = COSTUME_INK.farmer;
        const check = mod2(x, 3) === 0 || mod2(y, 3) === 0 ? k.shirtD : k.shirt;
        if (arm3) return check;
        if (u <= 1.6) return sh ? k.denimD : k.denim;
        if (d >= 0.3 && u <= 8.2) {
          if (Math.round(u) === 7 && Math.round(d) === 1) return k.brass;
          return sh ? k.denimD : k.denim;
        }
        if (u > 7.6 && Math.abs(d - (0.6 - (u - 7.6) * 0.5)) < 0.65) return k.denim;
        return sh ? k.shirtD : check;
      }
      case "suit": {
        const k = COSTUME_INK.suit;
        if (arm3) return k.jacket;
        if (u >= 11.4 && d > 0.5) return k.tie;
        if (d > 0.9 && u > 5.5) return k.shirt;
        return sh ? k.jacketD : k.jacket;
      }
      case "banana": {
        const k = COSTUME_INK.banana;
        if (arm3) return mhash(x + 31, y + 5) < 0.08 ? k.spot : k.peel;
        if (u < 1.2 && d < 0.6) return k.tip;
        if (sh) return k.peelD;
        if (mhash(x + 11, y + 7) < 0.07) return k.spot;
        return Math.abs(d + 0.6) < 0.4 ? k.ridge : k.peel;
      }
      case "hotdog": {
        const k = COSTUME_INK.hotdog;
        if (arm3) return k.bun;
        if (d > 0.5) return sh ? k.sausageD : k.sausage;
        return d < -1.3 ? k.bunL : k.bun;
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        if (arm3) return k.green;
        if (sh) return darken(k.belly, 0.8);
        if (d > 1.1) return k.belly;
        return mhash(x + 3, y + 40) < 0.1 ? k.greenD : k.green;
      }
      case "astro": {
        const k = COSTUME_INK.astro;
        if (arm3) return k.suit;
        if (sh) return k.suitD;
        if (u > 5.5 && u < 9 && d > 0.6) return Math.round(u) === 7 && Math.round(d) === 1 ? k.light : k.panel;
        return Math.round(u) === 3 || Math.round(u) === 10 ? k.seam : k.suit;
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        if (arm3) return part === "sleeve" ? k.gold : k.red;
        const red2 = mod2(Math.floor((x + y) / 2) + Math.floor((x - y) / 2), 2) === 0;
        return sh ? red2 ? k.redD : k.goldD : red2 ? k.red : k.gold;
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        if (arm3) return k.brown;
        if (sh) return k.brownD;
        return d > 1.1 ? k.belly : k.brown;
      }
      case "chef": {
        const k = COSTUME_INK.chef;
        if (arm3) return k.white;
        if (sh) return k.whiteD;
        if (u >= 12) return k.whiteD;
        if ((Math.round(d) === 0 || Math.round(d) === 2) && [4, 7, 10].includes(Math.round(u))) return k.button;
        return k.white;
      }
      case "lifeguard": {
        const k = COSTUME_INK.lifeguard;
        if (arm3) return skin;
        if (u >= 11.8) return k.red;
        return sh ? k.topD : k.top;
      }
    }
  }

  // ../CrankHog/src/core/pixel-road/sprites-wardrobe.ts
  var NIGHT5 = hex(BRAND.night);
  var SHADES = { "#1e59cd": "#153f99", "#2e3a5c": "#1f2842", "#efb98f": "#c9906a", "#dfe5ee": "#9aa6b8" };
  var shade2 = (c) => SHADES[c] ? hex(SHADES[c]) : mix(hex(c), NIGHT5, 0.32);
  var shadeOf = shade2;
  var STEEL = hex("#c9ccd1");
  var RIM = hex("#3b4252");
  var DISC = hex("#2a2f3c");
  var ROMAN_RED2 = "#a8212b";
  var lerp3 = (a, b2, t) => [a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t];
  var keys = /* @__PURE__ */ new WeakMap();
  function lookKey(look) {
    let key = keys.get(look);
    if (key === void 0) {
      key = JSON.stringify(look);
      keys.set(look, key);
    }
    return key;
  }
  function lookKit(look) {
    const { jersey: j, pants: p, bike: b2, helmet: h } = look;
    return {
      jersey: hex(j.base),
      jerseyShade: shade2(j.base),
      shorts: hex(p.base),
      shortsFar: shade2(p.base),
      skin: hex(look.body.skin),
      skinFar: shade2(look.body.skin),
      shoe: hex(p.shoes ?? "#1a2034"),
      frame: hex(b2.colour),
      frameFar: shade2(b2.colour),
      tire: hex("#171b26"),
      spoke: hex(b2.spokes ?? "#8a94a8"),
      hub: hex("#c8cfdb"),
      helmet: hex(h.shell),
      stripe: hex(h.trim),
      head: "human"
    };
  }
  function fill(pen, pts, c) {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if (y0 <= y && y < y1 || y1 <= y && y < y0) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0));
      }
      xs.sort((a, b2) => a - b2);
      for (let i = 0; i + 1 < xs.length; i += 2) pen.L([xs[i], y], [xs[i + 1], y], c, 2);
    }
  }
  function wheelExtras(wheels2, cx, cy, r, b2, rear, tire, spin = 0) {
    if (b2.frame === "gravel" || b2.frame === "mtb") wheels2.circle(cx, cy, r + 1, tire, PART.wheel);
    if (b2.frame === "mtb") {
      wheels2.circle(cx, cy, r - 2, tire, PART.wheel);
      for (let k = 0; k < 8; k++) {
        const a = spin + k * Math.PI / 4;
        if (Math.sin(a) > 0.6) continue;
        wheels2.dot(cx + Math.cos(a) * (r + 2), cy + Math.sin(a) * (r + 2), tire, PART.wheel);
      }
    }
    if (b2.wheels === "disc" && rear) {
      wheels2.disc(cx, cy, r - 2, DISC, PART.wheel);
      for (const a of [-2.2, -1.8, -1.4]) wheels2.dot(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3), hex(b2.trim), PART.wheel);
      return true;
    }
    if (b2.wheels === "deep" || b2.wheels === "disc") {
      wheels2.circle(cx, cy, r - 2, RIM, PART.wheel);
      wheels2.dot(cx + r - 2, cy, hex(b2.trim), PART.wheel);
    }
    return false;
  }
  var tubeWidth = (b2) => b2.frame === "aero" || b2.frame === "tt" ? 3 : 2;
  function bars(pen, b2, c) {
    const { L } = pen;
    if (b2.frame === "track") {
      L([9, -20], [13, -21], c, 1);
      L([13, -21], [14, -23], c, 1);
    } else if (b2.frame === "tt") {
      L([9, -20], [12, -21], c, 1);
      L([9, -21], [16, -21], c, 1);
      L([10, -22], [12, -22], c, 1);
    } else if (b2.frame === "mtb") {
      L([9, -20], [12, -21], c, 1);
      L([12, -21], [13, -19], c, 1);
    } else {
      L([9, -20], [12, -20], c, 1);
      L([12, -20], b2.frame === "gravel" ? [13, -17] : [12, -17], c, 1);
    }
  }
  function fork(pen, b2, top, axle) {
    if (b2.frame !== "mtb") return;
    pen.L(top, lerp3(top, axle, 0.45), STEEL, 2);
    pen.L(lerp3(top, axle, 0.4), axle, hex(b2.trim), 3);
  }
  function lugs(pen, b2, joints) {
    if (b2.frame !== "steel") return;
    for (const [x, y] of joints) {
      const [X, Y] = pen.P(x, y);
      pen.body.dot(X, Y, hex(b2.trim));
    }
  }
  function chariot(pen, b2) {
    const bronze = hex(b2.trim);
    const red2 = hex(b2.spokes ?? ROMAN_RED2);
    fill(
      pen,
      [
        [-19, -8],
        [-19, -13],
        [-16, -16],
        [-10, -17],
        [-4, -17],
        [-4, -8]
      ],
      bronze
    );
    pen.L([-4, -17], [-2, -20], bronze, 2);
    pen.L([-17, -15], [-5, -16], red2, 1);
    pen.L([-11, -7], [-21, -8], STEEL, 1);
    pen.L([-21, -8], [-23, -11], STEEL, 1);
  }
  function horse(pen, b2) {
    const bronze = hex(b2.trim);
    pen.L([10, -19], [13, -26], bronze, 2);
    pen.L([13, -26], [17, -23], bronze, 2);
    pen.L([12, -28], [13, -27], bronze, 1);
    pen.L([9, -21], [11, -27], hex(b2.spokes ?? ROMAN_RED2), 1);
  }
  function horseEye(pen) {
    const [X, Y] = pen.P(15, -25);
    pen.body.dot(X, Y, NIGHT5);
  }
  function cape(pen, j, shoulder) {
    if (!j.cape) return;
    const [sx, sy] = [shoulder[0] - 5, shoulder[1] + 31];
    const at2 = (x, y) => [x + sx, y + sy];
    fill(pen, [at2(6, -32), at2(-6, -33), at2(-18, -30), at2(-25, -24), at2(-21, -23), at2(-23, -19), at2(-16, -21), at2(-12, -18), at2(-6, -24), at2(3, -28)], hex(j.cape));
  }
  function jerseyPattern(pen, j, kit3, hip, shoulder) {
    if (j.pattern === "plain") return;
    const A = pen.P(hip[0], hip[1]);
    const B = pen.P(shoulder[0], shoulder[1]);
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const d = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
    const n2 = [-d[1], d[0]];
    const trim = j.trim.map(hex);
    const at2 = (along2, across2, x, y) => {
      const u = along2 / len;
      switch (j.pattern) {
        case "stripes":
          return mod(x, 3) === 0 ? trim[0] : null;
        case "chevron": {
          const v = along2 - len * 0.3 - Math.abs(across2 - 0.5) * 1.2;
          return v >= 0 && v < 2.2 ? trim[0] : null;
        }
        case "halves":
          return across2 < 0.5 ? trim[0] : null;
        // the secret rider's brainrot kit is the deep-fried fade
        case "clav":
        case "fade": {
          const t = (u - 0.2) / 0.6;
          return t > bayer(x, y) ? trim[0] : null;
        }
        case "checker":
          return ((x >> 1) + (y >> 1)) % 2 === 1 ? trim[0] : null;
        case "flames": {
          const tip = len * 0.55 + 3 * Math.sin(across2 * 1.9 + 0.6);
          return along2 < tip - 3 ? trim[1] ?? trim[0] : along2 < tip ? trim[0] : null;
        }
        case "band":
          return u > 0.5 && u < 0.75 ? trim[0] : null;
        case "hoops":
          return Math.floor(along2 / 2) % 2 === 1 ? trim[0] : null;
        case "sash":
          return Math.abs(along2 - len * 0.5 + across2 * 1.6) < 1.1 ? trim[0] : null;
        case "dots":
          return (Math.round(along2) + 3 * Math.round(across2)) % 4 === 0 ? trim[0] : null;
        case "lanes": {
          if (u < 0.4) return null;
          const row = Math.min(3, Math.max(0, Math.floor(across2 + 2)));
          return trim[row] ?? null;
        }
        case "cuirass":
          return across2 < -1.2 ? trim[1] ?? null : across2 > 1.2 && u > 0.3 ? trim[0] ?? null : null;
        case "hog-rider":
          if (across2 < -1.2) return trim[0] ?? null;
          if (across2 > 0.9 && u > 0.1 && u < 0.85) return trim[1] ?? null;
          return mhash(x + 7, y + 3) < 0.16 ? trim[0] ?? null : null;
        default:
          return null;
      }
    };
    const box = { x0: Math.floor(Math.min(A[0], B[0]) - 3), x1: Math.ceil(Math.max(A[0], B[0]) + 3), y0: Math.floor(Math.min(A[1], B[1]) - 3), y1: Math.ceil(Math.max(A[1], B[1]) + 3) };
    const { body } = pen;
    for (let y = Math.max(0, box.y0); y <= Math.min(H2 - 1, box.y1); y++)
      for (let x = Math.max(0, box.x0); x <= Math.min(W2 - 1, box.x1); x++) {
        if (body.px[y * W2 + x] !== kit3.jersey >>> 0) continue;
        const vx = x - A[0];
        const vy = y - A[1];
        const c = at2(vx * d[0] + vy * d[1], vx * n2[0] + vy * n2[1], x, y);
        if (c !== null) body.dot(x, y, c);
      }
  }
  function arm(pen, j, kit3, shoulder, elbow, hand) {
    const shop2 = shopCostume(j);
    if (shop2) {
      const sleeve = shop2 === "lifeguard" ? kit3.skin : COSTUME_STAND_IN.sleeve;
      pen.L(shoulder, elbow, sleeve);
      pen.L(elbow, hand, LONG_SLEEVES.has(shop2) ? sleeve : kit3.skin);
      return;
    }
    if (j.pattern === "hog-rider") {
      pen.L(shoulder, elbow, kit3.jersey);
      pen.L(elbow, hand, kit3.skin);
      pen.L(lerp3(elbow, hand, 0.72), hand, hex(HOOF));
      return;
    }
    const bare2 = j.pattern === "cuirass" || j.pattern === "skeleton";
    pen.L(shoulder, elbow, bare2 ? kit3.skin : kit3.jersey);
    if (j.pattern === "skeleton") {
      pen.L(elbow, hand, kit3.skin);
      const [X, Y] = pen.P(...elbow);
      pen.body.dot(X, Y + 1, kit3.skin);
      return;
    }
    pen.L(elbow, hand, kit3.skin);
    if (bare2) pen.L(lerp3(elbow, hand, 0.25), lerp3(elbow, hand, 0.8), hex(j.base));
  }
  function farArm(pen, j, kit3, shoulder, elbow, hand) {
    const shop2 = shopCostume(j);
    if (shop2) {
      const sleeve = shop2 === "lifeguard" ? kit3.skinFar : COSTUME_STAND_IN.farSleeve;
      pen.L(shoulder, elbow, sleeve);
      pen.L(elbow, hand, LONG_SLEEVES.has(shop2) ? sleeve : kit3.skinFar);
      return;
    }
    const bare2 = j.pattern === "cuirass" || j.pattern === "skeleton";
    pen.L(shoulder, elbow, bare2 ? kit3.skinFar : kit3.jerseyShade);
    pen.L(elbow, hand, kit3.skinFar);
  }
  function leg(pen, p, kit3, at2) {
    const { hip, knee, pedal, far: isFar, foot = [3, 0], rider = null } = at2;
    const { L } = pen;
    const tone = (c) => isFar ? shade2(c) : hex(c);
    const shorts = isFar ? kit3.shortsFar : kit3.shorts;
    const skin = isFar ? kit3.skinFar : kit3.skin;
    if (rider === "hog-rider") {
      L(hip, knee, shorts, 3);
      L(knee, pedal, skin, 2);
      const [X, Y] = pen.P(...lerp3(hip, knee, 0.5));
      pen.body.dot(X, Y, tone(HIDE_DARK));
      L(lerp3(knee, pedal, 0.8), pedal, tone(HOOF), 2);
      L(pedal, [pedal[0] + 2, pedal[1]], tone(HOOF), 2);
      return;
    }
    if (rider === "skeleton") {
      L(hip, knee, shorts, 3);
      L(knee, pedal, shorts, 2);
      L(lerp3(hip, knee, 0.15), lerp3(hip, knee, 0.85), skin, 1);
      L(lerp3(knee, pedal, 0.15), lerp3(knee, pedal, 0.85), skin, 1);
      const [X, Y] = pen.P(...knee);
      pen.body.dot(X, Y, skin);
    } else if (p.pattern === "greaves") {
      L(hip, lerp3(hip, knee, 0.45), shorts, 3);
      L(lerp3(hip, knee, 0.45), knee, skin, 3);
      L(knee, pedal, skin, 2);
      L(lerp3(knee, pedal, 0.82), lerp3(knee, pedal, 0.98), tone(p.socks), 2);
      L(lerp3(knee, pedal, 0.08), lerp3(knee, pedal, 0.78), tone(p.trim), 3);
      L(knee, lerp3(knee, pedal, 0.12), tone(p.trim), 3);
    } else if (p.pattern === "baggies") {
      L(knee, pedal, skin, 2);
      L(hip, knee, shorts, 4);
      L(knee, lerp3(knee, pedal, 0.25), shorts, 3);
      L(lerp3(hip, knee, 0.45), lerp3(hip, knee, 0.7), tone(p.trim), 2);
    } else if (p.pattern === "jeans") {
      L(hip, knee, shorts, 3);
      L(knee, lerp3(knee, pedal, 0.66), shorts, 2);
      L(lerp3(knee, pedal, 0.66), lerp3(knee, pedal, 0.8), tone(p.trim), 3);
      L(lerp3(knee, pedal, 0.86), pedal, tone(p.socks), 2);
    } else {
      L(hip, knee, shorts, 3);
      if (p.pattern === "panel") L(lerp3(hip, knee, 0.1), lerp3(hip, knee, 0.9), tone(p.trim), 1);
      L(knee, pedal, p.pattern === "knickers" && p.trim === p.socks ? tone(p.socks) : skin, 2);
      const cover = p.pattern === "tights" ? 0.85 : p.pattern === "warmers" ? 0.5 : p.pattern === "knickers" ? 0.3 : 0;
      if (cover) L(knee, lerp3(knee, pedal, cover), shorts, 2);
      if (p.pattern === "knickers") {
        L(lerp3(knee, pedal, 0.3), pedal, tone(p.socks), 2);
        for (const t of [0.5, 0.75]) {
          const [X, Y] = pen.P(...lerp3(knee, pedal, t));
          pen.body.dot(X, Y, tone(p.trim));
        }
      }
    }
    L(pedal, [pedal[0] + foot[0], pedal[1] + foot[1]], p.pattern === "greaves" ? tone(p.socks) : kit3.shoe, 2);
  }
  function tunic(pen, p, hip) {
    if (p.pattern !== "greaves") return;
    const at2 = (x, y) => [hip[0] + x, hip[1] + y];
    fill(pen, [at2(-3, -1), at2(3, -1), at2(7, 3), at2(5, 5), at2(1, 4), at2(-3, 5), at2(-4, 2)], hex(p.base));
  }
  var COSTUME_STAND_IN = { jersey: hex("#010203"), shade: hex("#010204"), sleeve: hex("#010205"), farSleeve: hex("#010206") };
  var isCostume = (j) => COSTUME_PATTERNS.includes(j.pattern);
  var paintedOver = (j) => isCostume(j) ? j.pattern : j.pattern === "skeleton" ? "skeleton" : null;
  var SEATED_HIP = [-5, -23];
  var SEATED_SHOULDER = [5, -31];
  function costumeColour(pattern2, x, y, part = "torso", skin = "#efb98f") {
    const sh = part === "shade";
    const d = (x - SEATED_HIP[0]) * 0.62 + (y - SEATED_HIP[1]) * 0.78;
    switch (pattern2) {
      case "skeleton": {
        const u = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        const bone = sh ? "#b9b2a0" : BONE;
        const suit = sh ? "#0b0c0f" : SUIT;
        if (d < -1.1) return u > 1 && u < 12.5 && Math.round(u) % 2 === 0 ? bone : suit;
        if (u < 1.4) return bone;
        return u > 4 && u < 11 && Math.round(u) % 2 === 1 ? bone : suit;
      }
      case "hivis":
        return y === -27 || y === -30 || y === -24 ? sh ? "#b9c0c8" : "#e8ecf0" : sh ? "#9bbd1c" : "#c8f02a";
      case "hawaiian": {
        const h = mhash(x + 50, y + 80);
        if (h < 0.14) return "#f2c230";
        if (h < 0.24) return "#f4f4f0";
        if (h < 0.32) return "#e0383b";
        if (h < 0.42) return "#2fa35a";
        return sh ? "#0c5d62" : "#127f86";
      }
      case "muscles":
        if (sh) return darken(skin, 0.84);
        if (y <= -29 && x >= 2) return darken(skin, 0.91);
        if ((x + y) % 3 === 0 && d > 0) return darken(skin, 0.91);
        return skin;
      case "tux":
        if ((x === 4 || x === 5) && (y === -30 || y === -29)) return x === 4 ? "#1b1d22" : "#c8102e";
        if (d > 0.9 && y < -24 && x > -3) return "#f4f4f0";
        return sh ? "#0b0c0f" : "#15161a";
      case "surcoat": {
        const u = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        if (x >= 6 && y > -30) return (x + y) % 2 ? "#8d949c" : "#b9c0c8";
        if (Math.abs(u - (5.5 - d * 1.2)) < 0.9) return sh ? "#c9a227" : "#f2c230";
        return sh ? "#5c1723" : "#7a1f2e";
      }
      // the Hogbucks shop's coach outfits (core/wardrobe/costumes.ts COACH_INK), side on: `along` from the hip to the
      // shoulder, `d` across the body (the chest positive, the back negative)
      case "tracksuit": {
        const k = COACH_INK.tracksuit;
        const along2 = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        if (along2 < 1.2 || along2 > 11.6) return k.dark;
        if (Math.abs(d) < 0.7) return k.stripe;
        return sh ? k.dark : k.base;
      }
      case "toga": {
        const k = COACH_INK.toga;
        const along2 = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        if (along2 > 2.4 && along2 < 3.6) return k.belt;
        if (Math.abs(d - (3 - along2 * 0.5)) < 0.8) return k.border;
        return sh ? k.fold : k.cloth;
      }
      case "guard": {
        const k = COACH_INK.guard;
        const along2 = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        if (part === "sleeve" || part === "far-sleeve") return skin;
        if (along2 >= 11.8) return k.red;
        if (d > 1.8 && along2 > 7 && along2 < 8.6) return k.whistle;
        return sh ? k.topD : k.top;
      }
      case "santa": {
        const k = COACH_INK.santa;
        const along2 = (x - SEATED_HIP[0]) * 0.78 - (y - SEATED_HIP[1]) * 0.625;
        if (along2 < 1.6 || along2 > 11.4) return k.fur;
        if (along2 > 3 && along2 < 4.4) return d > 1.5 ? k.buckle : k.belt;
        return sh ? k.dark : k.red;
      }
      default:
        return shopCostumeColour(pattern2, x, y, part, skin);
    }
  }
  function costume(body, pattern2, toRider, hip, shoulder, skin) {
    const len = Math.hypot(shoulder[0] - hip[0], shoulder[1] - hip[1]);
    const u = [(shoulder[0] - hip[0]) / len, (shoulder[1] - hip[1]) / len];
    const n2 = [-u[1], u[0]];
    const sLen = Math.hypot(SEATED_SHOULDER[0] - SEATED_HIP[0], SEATED_SHOULDER[1] - SEATED_HIP[1]);
    const su = [(SEATED_SHOULDER[0] - SEATED_HIP[0]) / sLen, (SEATED_SHOULDER[1] - SEATED_HIP[1]) / sLen];
    const sn = [-su[1], su[0]];
    const seated = hip[0] === SEATED_HIP[0] && hip[1] === SEATED_HIP[1] && shoulder[0] === SEATED_SHOULDER[0] && shoulder[1] === SEATED_SHOULDER[1];
    const jersey = COSTUME_STAND_IN.jersey >>> 0;
    const shade8 = COSTUME_STAND_IN.shade >>> 0;
    const sleeve = COSTUME_STAND_IN.sleeve >>> 0;
    const farSleeve = COSTUME_STAND_IN.farSleeve >>> 0;
    for (let i = 0; i < W2 * H2; i++) {
      const v = body.px[i];
      if (v !== jersey && v !== shade8 && v !== sleeve && v !== farSleeve) continue;
      let [x, y] = toRider(i % W2, Math.floor(i / W2));
      if (v === sleeve || v === farSleeve) {
        const c = costumeColour(pattern2, Math.round(x), Math.round(y), v === sleeve ? "sleeve" : "far-sleeve", skin);
        body.px[i] = (v === sleeve ? hex(c) : shadeOf(c)) >>> 0;
        continue;
      }
      if (!seated) {
        const ax = x - hip[0];
        const ay = y - hip[1];
        const along2 = (ax * u[0] + ay * u[1]) * sLen / len;
        const across2 = ax * n2[0] + ay * n2[1];
        x = SEATED_HIP[0] + along2 * su[0] + across2 * sn[0];
        y = SEATED_HIP[1] + along2 * su[1] + across2 * sn[1];
      }
      body.px[i] = hex(costumeColour(pattern2, Math.round(x), Math.round(y), v === shade8 ? "shade" : "torso", skin)) >>> 0;
    }
  }
  function hogHead(body, X, Y) {
    const hide = hex(HIDE);
    body.rect(X - 2, Y + 3, 6, 2, hide);
    const snout = hex(SNOUT);
    body.rect(X + 3, Y + 1, 5, 2, snout);
    body.rect(X + 2, Y + 3, 6, 1, shade2(SNOUT));
    body.rect(X + 8, Y, 2, 4, hex(SNOUT_DISC));
    const ear = hex(HIDE_DARK);
    body.rect(X - 6, Y - 6, 3, 2, hide);
    body.rect(X - 6, Y - 7, 2, 1, hide);
    body.dot(X - 6, Y - 8, hide);
    body.dot(X - 7, Y - 9, hide);
    body.dot(X - 5, Y - 6, ear);
    body.dot(X - 5, Y - 7, ear);
  }
  function clavHeadBox(X, Y) {
    const { rows, chin } = CLAV_ROAD;
    return { x: X - chin, y: Y + 4 - rows.length + 1, w: rows[0].length, h: rows.length };
  }
  function clavHead(body, X, Y) {
    const { rows, pal } = CLAV_ROAD;
    const { x: left, y: top } = clavHeadBox(X, Y);
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = pal[row[i]];
        if (c) body.dot(left + i, top + j, hex(c));
      }
    });
  }
  var faceStyle = (j) => {
    const r = riderOf(j);
    return r === "skeleton" ? "skull" : r === "hog-rider" ? "hog" : r === "clav" ? "none" : "human";
  };
  function face(body, X, Y, style) {
    if (style === "skull") {
      body.rect(X + 1, Y, 2, 2, NIGHT5);
      body.dot(X + 3, Y + 1, NIGHT5);
      body.dot(X + 1, Y + 2, NIGHT5);
      body.dot(X + 3, Y + 2, NIGHT5);
      return;
    }
    if (style === "hog") {
      body.dot(X + 1, Y + 1, NIGHT5);
      body.dot(X + 9, Y + 1, NIGHT5);
      body.dot(X + 9, Y + 2, hex(darken(SNOUT_DISC, 0.75)));
      body.rect(X + 3, Y + 4, 3, 1, hex(darken(HIDE, 0.6)));
      body.dot(X + 6, Y + 4, hex(TUSK));
      body.dot(X + 7, Y + 3, hex(TUSK));
      return;
    }
    body.rect(X + 1, Y, 3, 1, NIGHT5);
  }
  function hair(body, b2, X, Y) {
    if (b2.sex !== "female") return;
    const c = hex(b2.hair);
    for (const [dx, dy] of PONYTAIL) body.dot(X + dx, Y + dy, c);
  }
  var PONYTAIL = [[-5, -1], [-5, 0], [-6, 0], [-6, 1], [-7, 1]];
  function dome(body, h, X, Y) {
    if (h.shape !== "cap" && h.shape !== "propeller") return false;
    const shell = hex(h.shell);
    const trim = hex(h.trim);
    const rows = h.shape === "cap" ? [2, 3, 4, 4] : [2, 3, 4, 4, 4];
    rows.forEach((w, i) => body.rect(X - w, Y - rows.length + i, 2 * w + 1, 1, shell));
    if (h.shape === "cap") {
      body.rect(X - 4, Y - 1, 9, 1, trim);
      body.rect(X + 5, Y - 2, 1, 2, trim);
      body.dot(X + 6, Y - 3, trim);
    } else {
      body.rect(X - 4, Y - 3, 9, 1, trim);
    }
    return true;
  }
  function helmet(body, h, X, Y, spin = 0) {
    const shell = hex(h.shell);
    if (h.shape === "mtb") {
      const trim = hex(h.trim);
      body.rect(X + 1, Y - 3, 4, 1, trim);
      body.rect(X + 5, Y - 2, 3, 1, trim);
      body.rect(X - 5, Y, 2, 1, shell);
    }
    if (h.shape === "propeller") {
      const trim = hex(h.trim);
      const blade = hex(h.crest ?? h.trim);
      body.rect(X, Y - 7, 1, 2, trim);
      const hub = Y - 8;
      const pose = mod(spin, 3);
      if (pose === 0) body.rect(X - 4, hub, 9, 1, blade);
      else
        for (let i = 1; i <= 3; i++) {
          const dy = i === 1 ? 0 : pose === 1 ? 1 : -1;
          body.dot(X - i, hub + dy, blade);
          body.dot(X + i, hub - dy, blade);
        }
      body.dot(X, hub, trim);
    }
    if (h.shape === "aero") {
      body.rect(X - 7, Y - 2, 3, 1, shell);
      body.rect(X - 6, Y - 3, 2, 1, shell);
      body.rect(X - 8, Y - 1, 2, 1, shell);
    }
    if (h.shape === "crested") {
      body.disc(X, Y, 4.2, shell);
      body.rect(X - 6, Y + 1, 2, 2, shell);
      const crest = hex(h.crest ?? h.trim);
      for (let dy = -11; dy <= -4; dy++)
        for (let dx = -9; dx <= 8; dx++) {
          const r = Math.hypot(dx + 0.5, dy + 1);
          if (r >= 5.6 && r <= 9.2) body.dot(X + dx, Y + dy, crest);
        }
    }
  }
  function helmetDetails(body, h, X, Y, kit3, e, style = "human") {
    if (style === "none") return;
    const trim = hex(h.trim);
    const eye2 = () => {
      face(body, X, Y, style);
      if (e) eyewear2(body, e, X, Y);
    };
    switch (h.shape) {
      case "road":
        if (h.dots) for (const [dx, dy] of [[-3, -3], [0, -5], [2, -3], [-1, -2]]) body.dot(X + dx, Y + dy, trim);
        else body.rect(X - 2, Y - 4, 3, 1, kit3.stripe);
        return eye2();
      case "aero":
        body.rect(X - 5, Y - 4, 5, 1, trim);
        return eye2();
      case "leather":
        body.rect(X - 3, Y - 5, 6, 1, trim);
        body.rect(X - 4, Y - 3, 8, 1, trim);
        return eye2();
      case "cap":
      case "mtb":
      case "propeller":
        return eye2();
      case "visor":
        if (style !== "human") face(body, X, Y, style);
        if (e) eyewear2(body, e, X, Y);
        body.rect(X + 1, Y - 1, 4, 2, trim);
        return;
      case "crested":
        body.rect(X + 1, Y - 1, 4, 1, NIGHT5);
        body.rect(X + 3, Y, 1, 3, NIGHT5);
        body.dot(X - 1, Y - 3, hex("#e8c374"));
        return;
    }
  }
  function eyewear2(body, e, X, Y) {
    if (e.shape === "none") return;
    const frame = hex(e.frame);
    const lens = hex(e.lens);
    switch (e.shape) {
      case "wrap":
        body.rect(X - 1, Y, 2, 1, frame);
        body.rect(X + 1, Y, 5, 1, lens);
        body.rect(X + 3, Y + 1, 2, 1, lens);
        body.dot(X + 4, Y, mix(lens, hex(BRAND.board), 0.45));
        return;
      case "round":
        body.rect(X - 1, Y, 2, 1, frame);
        body.dot(X + 3, Y - 1, frame);
        body.dot(X + 2, Y, frame);
        body.dot(X + 4, Y, frame);
        body.dot(X + 3, Y + 1, frame);
        body.dot(X + 3, Y, lens);
        return;
      case "shield":
        body.rect(X - 1, Y - 1, 7, 1, frame);
        body.rect(X + 1, Y, 5, 1, lens);
        body.rect(X + 1, Y + 1, 4, 1, lens);
        return;
      case "goggles":
        body.rect(X - 4, Y - 2, 5, 1, frame);
        body.rect(X + 1, Y - 1, 4, 3, frame);
        body.rect(X + 2, Y, 2, 1, lens);
        return;
    }
  }

  // ../CrankHog/src/core/pixel-road/extras/world.ts
  var PIGEON = { g: "#8a94a8", w: "#c9d1dc", n: "#3f8f86", o: C.orange, b: C.dark, f: "#c0604a", d: "#5b616b" };
  var GOOSE = { w: C.white, s: C.shade, o: C.orange, k: C.ink };
  var DOG = { b: "#8b4a22", e: "#5e2f14", d: "#5e2f14", k: C.ink, t: C.red };
  var CRAB = { w: C.white, k: C.ink, r: C.red, d: C.redD };
  var DUCK = { b: "#8a6a4a", d: "#5a3a1e", k: C.ink, o: C.orange };
  var DUCKLING = { y: "#f5d33a", k: C.ink, o: C.orange };
  var DRONE = { g: "#8a94a8", k: C.dark, c: C.azure, r: C.red };
  var GHOST = { w: "#eef3fa", k: C.ink, o: "#5b616b" };
  var UFO_GOLD2 = { c: C.azure, w: C.white, s: "#c9ccd1", d: "#8a94a8", y: C.gold };
  var UFO_PALE2 = { ...UFO_GOLD2, y: "#fff3b0" };
  var RIDING_PET_PICTURES = {
    pigeon: { rows: ART.pigeon[0], pal: PIGEON, ax: 4, ay: 6 },
    dog: { rows: ART.dog[0], pal: { b: "#8b4a22", e: "#5e2f14", d: "#5e2f14", k: C.ink, t: C.red }, ax: 8, ay: 5 },
    crab: { rows: ART.crab[0], pal: { w: C.white, k: C.ink, r: C.red, d: C.redD }, ax: 4, ay: 6 },
    goose: { rows: ART.goose[0], pal: GOOSE, ax: 7, ay: 10 },
    geese: { rows: ART.goose[0], pal: GOOSE, ax: 7, ay: 10 },
    ducks: { rows: ART.duck[0], pal: { b: "#8a6a4a", d: "#5a3a1e", k: C.ink, o: C.orange }, ax: 4, ay: 6 },
    ghost: { rows: ART.ghost[0], pal: { w: "#eef3fa", k: C.ink, o: "#5b616b" }, ax: 5, ay: 7 },
    shark: { rows: ART.shark[0], pal: SHARK, ax: 9, ay: 11 }
  };

  // ../CrankHog/src/core/pixel-road/sprites-shop-more.ts
  var TAU = Math.PI * 2;
  function ink2(c) {
    return hex(c);
  }
  var NIGHT6 = () => hex(BRAND.night);
  var STEEL2 = () => ink2("#c9ccd1");
  var DARK = () => ink2("#2a2f3c");
  var LEATHER = () => ink2("#5a3a1e");
  function crankAngle(key) {
    return key.frame / PEDAL_FRAMES * TAU;
  }
  function spokeAngle(key) {
    return key.spoke / SPOKE_FRAMES * (Math.PI / 2);
  }
  function ell(c, rx, ry, n2 = 20) {
    const out = [];
    for (let i = 0; i < n2; i++) out.push([c[0] + Math.cos(i / n2 * TAU) * rx, c[1] + Math.sin(i / n2 * TAU) * ry]);
    return out;
  }
  function kneeOf(hip, foot, l1, l2, back) {
    const dx = foot[0] - hip[0];
    const dy = foot[1] - hip[1];
    const d = Math.max(1e-3, Math.min(Math.hypot(dx, dy), l1 + l2 - 1e-6));
    const th = Math.atan2(dy, dx);
    const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const a = back ? th + al : th - al;
    return [hip[0] + Math.cos(a) * l1, hip[1] + Math.sin(a) * l1];
  }
  function landsOn(leg3) {
    return { farHind: 0, nearHind: 2, farFore: 4, nearFore: 6 }[leg3];
  }
  var FLUTTER = [0, -1, 0, 1];
  function gallopRise(f) {
    return f % 2;
  }
  function hoofAt(joint, lands, f, reach, lift) {
    const k = (f - lands + PEDAL_FRAMES) % PEDAL_FRAMES;
    if (k < 3) return [joint[0] + reach * (1 - k), -2];
    const s = (k - 2) / 6;
    return [joint[0] - reach + 2 * reach * s, -3 - lift * Math.sin(Math.PI * s)];
  }
  function mountLeg(t, joint, lands, f, o) {
    const hoof = hoofAt(joint, lands, f, o.reach, o.lift);
    const knee = kneeOf(joint, hoof, o.l1, o.l2, o.back);
    t.L(joint, knee, o.col, o.th[0]);
    t.L(knee, hoof, o.col, o.th[1]);
    t.L([hoof[0] - 1, hoof[1]], [hoof[0] + 1, hoof[1]], o.hoof, 2);
  }
  function moreSkeleton(frame, _standing, pedal) {
    switch (frame) {
      case "chair":
        return { hip: [-2, -14], shoulder: [-1, -26], head: [1, -30] };
      case "mower":
        return { hip: [-7, -16], shoulder: [-5, -28], head: [-2, -32] };
      case "horse": {
        const r = gallopRise(pedal);
        return { hip: [-2, -23 - r], shoulder: [2, -34 - r], head: [5, -38 - r] };
      }
      case "hover":
        return { hip: [-5, -26], shoulder: [5, -34], head: [9, -37] };
      case "tub":
        return { hip: [-2, -13], shoulder: [1, -25], head: [4, -29] };
      case "rickshaw":
        return { hip: [7, -22], shoulder: [10, -33], head: [13, -37] };
      case "warhog": {
        const r = gallopRise(pedal);
        return { hip: [-3, -23 - r], shoulder: [1, -34 - r], head: [4, -38 - r] };
      }
      default:
        return null;
    }
  }
  function turnOf(frame, phase) {
    if (frame !== "chair" || phase % 8 === 0) return void 0;
    return { axis: 0, angle: phase % 8 / 8 * TAU };
  }
  function chairFoot(a) {
    const u = (a % TAU + TAU) % TAU;
    if (u < Math.PI) return [12 - 10 * (u / Math.PI), -2];
    const s = (u - Math.PI) / Math.PI;
    return [2 + 10 * s, -2 - 4 * Math.sin(Math.PI * s)];
  }
  function chair(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = moreSkeleton("chair", false, key.frame);
    const a = crankAngle(key);
    const sa = spokeAngle(key);
    const fabric = K3.frame;
    const fabricD = K3.frameFar;
    const chrome = ink2(look.bike.trim);
    const castor = ink2(look.bike.spokes ?? "#1b1d22");
    t.L([-8, -4], [8, -4], chrome, 2);
    for (const x of [-8, 0, 8]) t.wheel([x, -2], 2, sa, 1, { tire: castor, spoke: castor, hub: chrome });
    t.L([0, -5], [0, -9], DARK(), 2);
    t.L([0, -10], [0, -11], chrome, 2);
    const near = chairFoot(a);
    const far = chairFoot(a + Math.PI);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L([-5, -11], [-8, -16], DARK(), 2);
    t.fill(
      [
        [-11, -15],
        [-7, -15],
        [-8, -27],
        [-12, -26]
      ],
      fabric
    );
    t.L([-11, -17], [-12, -25], fabricD, 1);
    t.fill(
      [
        [-7, -14],
        [6, -14],
        [6, -12],
        [-7, -11]
      ],
      fabric
    );
    t.L([-7, -11], [6, -11], fabricD, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    t.L([1, -12], [1, -16], DARK(), 1);
    t.L([-2, -17], [4, -17], DARK(), 2);
    t.arm(sk.shoulder, [2, -18]);
    return { ...sk, turn: turnOf("chair", key.phase ?? 0) };
  }
  function mower(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = moreSkeleton("mower", false, key.frame);
    const a = crankAngle(key);
    const sa = spokeAngle(key);
    const green3 = K3.frame;
    const greenD = K3.frameFar;
    const yellow = ink2(look.bike.trim);
    const REAR2 = [-10, -6];
    const FRONT2 = [11, -4];
    t.wheel(REAR2, 6, sa, 2, { wall: yellow, hub: yellow });
    t.wheel(FRONT2, 4, sa, 2, { wall: yellow, hub: yellow });
    t.fill(
      [
        [-4, -6],
        [8, -6],
        [9, -3],
        [-4, -3]
      ],
      mix(greenD, DARK(), 0.35)
    );
    t.fill(
      [
        [3, -4],
        [7, -4],
        [8, -2],
        [4, -2]
      ],
      DARK()
    );
    const BB = [4, -9];
    const [near, far] = t.pedals(BB, 3, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    t.L([-9, -12], [-9, -8], DARK(), 2);
    t.fill(
      [
        [-15, -14],
        [-12, -14],
        [-13, -25],
        [-16, -24]
      ],
      DARK()
    );
    t.fill(
      [
        [-14, -15],
        [-4, -15],
        [-4, -13],
        [-14, -13]
      ],
      DARK()
    );
    t.L([-14, -15], [-4, -15], yellow, 1);
    const fender = [];
    for (let s = -2.9; s <= -0.25; s += 0.3) fender.push([REAR2[0] + Math.cos(s) * 8, REAR2[1] + Math.sin(s) * 8]);
    t.path(fender, green3, 2);
    t.L([-6, -8], [2, -8], DARK(), 2);
    t.fill(
      [
        [4, -8],
        [15, -8],
        [16, -10],
        [14, -14],
        [7, -15],
        [4, -13]
      ],
      green3
    );
    t.L([6, -11], [14, -11], yellow, 1);
    for (const y of [-9, -11, -13]) t.D([15, y], DARK());
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near, 1);
    t.L([7, -14], [3, -19], DARK(), 1);
    t.L([0, -18], [5, -21], DARK(), 2);
    t.arm(sk.shoulder, [3, -20]);
    return sk;
  }
  var HORSE = { fore: [8, -12], hind: [-11, -12], l1: 6.5, l2: 6.5, reach: 4, lift: 4 };
  function horse2(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const f = key.frame % PEDAL_FRAMES;
    const r = gallopRise(f);
    const up = (p) => [p[0], p[1] - r];
    const ups = (ps) => ps.map(up);
    const sk = moreSkeleton("horse", false, f);
    const coat = K3.frame;
    const coatD = K3.frameFar;
    const mane = ink2(look.bike.trim);
    const cloth = ink2(look.bike.spokes ?? "#1f6f8b");
    const hoof = ink2("#2a2420");
    const blaze = ink2("#f4f1e6");
    const ph = key.phase ?? 0;
    const wave = (i) => ph ? FLUTTER[(ph - 1 + i) % 4] : 0;
    const fore = up(HORSE.fore);
    const hind = up(HORSE.hind);
    const leg3 = (joint, lands, back, col) => mountLeg(t, joint, lands, f, { l1: HORSE.l1, l2: HORSE.l2, reach: HORSE.reach, lift: HORSE.lift, back, col, hoof, th: [3, 2] });
    leg3(fore, landsOn("farFore"), false, coatD);
    leg3(hind, landsOn("farHind"), true, coatD);
    const root = up([-15, -19]);
    if (ph) t.path([root, up([-20, -18 + wave(1)]), up([-24, -15 + wave(2)])], mane, 2);
    else t.path([root, up([-17, -15]), up([-18, -9])], mane, 2);
    const stirrup = up([1, -11]);
    t.leg(sk.hip, [stirrup[0] + 1, stirrup[1]], true);
    t.fill(ell(up([-1, -15]), 11.5, 5), coat);
    t.fill(ell(up([8, -16]), 4.5, 5.5), coat);
    t.fill(ell(up([-10, -16]), 5.5, 5.5), coat);
    t.L(up([-9, -11]), up([7, -11]), coatD, 1);
    t.fill(
      ups([
        [4, -20],
        [12, -31],
        [15, -30],
        [16, -26],
        [12, -17]
      ]),
      coat
    );
    t.fill(
      ups([
        [12, -31],
        [16, -31],
        [22, -25],
        [22, -22],
        [18, -21],
        [15, -24],
        [14, -28]
      ]),
      coat
    );
    t.fill(
      ups([
        [12, -31],
        [13, -34],
        [15, -31]
      ]),
      coatD
    );
    t.L(up([16, -30]), up([21, -24]), blaze, 1);
    t.D(up([16, -28]), NIGHT6());
    t.D(up([21, -23]), coatD);
    for (let i = 0; i < 5; i++) {
      const b2 = up([12 - i * 1.75, -31 + i * 2.5]);
      t.L(b2, ph ? [b2[0] - 5, b2[1] + 1 + wave(i)] : [b2[0] - 2, b2[1] + 4], mane, 2);
    }
    t.L(up([12, -31]), up([14, -29]), mane, 1);
    t.fill(
      ups([
        [-8, -20],
        [4, -20],
        [3, -15],
        [-7, -15]
      ]),
      cloth
    );
    t.fill(
      ups([
        [-7, -22],
        [3, -22],
        [2, -20],
        [-6, -20]
      ]),
      LEATHER()
    );
    t.L(up([-7, -24]), up([-6, -22]), LEATHER(), 1);
    t.L(up([-1, -15]), up([-1, -11]), LEATHER(), 1);
    t.L(up([15, -30]), up([19, -23]), LEATHER(), 1);
    t.D(up([20, -23]), STEEL2());
    leg3(fore, landsOn("nearFore"), false, coat);
    leg3(hind, landsOn("nearHind"), true, coat);
    cape(t.pen, look.jersey, sk.shoulder);
    t.L(up([-1, -20]), stirrup, LEATHER(), 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, stirrup, false);
    t.L([stirrup[0] - 1, stirrup[1] + 1], [stirrup[0] + 3, stirrup[1] + 1], STEEL2(), 1);
    tunic(t.pen, look.pants, sk.hip);
    const hand = up([9, -26]);
    t.L(hand, up([20, -23]), LEATHER(), 1);
    t.arm(sk.shoulder, hand);
    return sk;
  }
  var HOG = { fore: [9, -10], hind: [-12, -10], l1: 5.5, l2: 5.5, reach: 3, lift: 3 };
  var HOG_BODY = [
    [-12, -14, 7.5, 6],
    [-2, -14, 12.5, 6.5],
    [8, -16, 8, 7.5]
  ];
  function hogTop(x) {
    let top = 0;
    for (const [cx, cy, rx, ry] of HOG_BODY) {
      const u = (x - cx) / rx;
      if (Math.abs(u) < 1) top = Math.min(top, cy - ry * Math.sqrt(1 - u * u));
    }
    return top;
  }
  function warhog(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const f = key.frame % PEDAL_FRAMES;
    const r = gallopRise(f);
    const up = (p) => [p[0], p[1] - r];
    const ups = (ps) => ps.map(up);
    const sk = moreSkeleton("warhog", false, f);
    const hide = K3.frame;
    const hideD = K3.frameFar;
    const belly = mix(hide, ink2("#d9c7a0"), 0.25);
    const bristle = ink2("#2e2018");
    const snout = ink2("#3e302a");
    const hoof = ink2("#211812");
    const tusk = ink2("#f2ecd8");
    const banner = ink2(look.bike.trim);
    const gold = ink2("#f2c230");
    const steel = ink2(look.bike.spokes ?? "#9aa3ad");
    const steelHi = mix(steel, ink2("#ffffff"), 0.45);
    const steelD = mix(steel, NIGHT6(), 0.35);
    const ph = key.phase ?? 0;
    const wave = (i) => ph ? FLUTTER[(ph - 1 + i) % 4] : 0;
    const fore = up(HOG.fore);
    const hind = up(HOG.hind);
    const leg3 = (joint, lands, back, col) => mountLeg(t, joint, lands, f, { l1: HOG.l1, l2: HOG.l2, reach: HOG.reach, lift: HOG.lift, back, col, hoof, th: [4, 3] });
    leg3(fore, landsOn("farFore"), false, hideD);
    leg3(hind, landsOn("farHind"), true, hideD);
    const top = up([-11, -42]);
    t.L(up([-8, -22]), top, ink2("#7a5230"), 1);
    t.D([top[0], top[1] - 1], gold);
    if (ph) {
      t.fill([top, up([-19, -41 + wave(0)]), up([-16, -38 + wave(1)]), up([-19, -35 + wave(2)]), up([-11, -36])], banner);
      t.L(up([-12, -39]), up([-16, -39 + wave(1)]), gold, 1);
    } else t.fill([top, up([-14, -34]), up([-12, -35]), up([-11, -36])], banner);
    t.path(ups([[-19, -16], [-21, -18], [-22, -16], [-21, -15]]), hideD, 1);
    const stirrup = up([-1, -11]);
    t.leg(sk.hip, [stirrup[0] + 1, stirrup[1]], true);
    for (const [cx, cy, rx, ry] of HOG_BODY) t.fill(ell(up([cx, cy]), rx, ry), hide);
    t.L(up([-13, -9]), up([9, -9]), belly, 2);
    t.fill(
      ups([
        [12, -21],
        [18, -18],
        [25, -13],
        [27, -12],
        [27, -8],
        [23, -7],
        [16, -6],
        [12, -9]
      ]),
      hide
    );
    t.L(up([13, -9]), up([15, -18]), hideD, 1);
    t.L(up([27, -12]), up([27, -9]), snout, 2);
    t.D(up([28, -10]), NIGHT6());
    t.fill(
      ups([
        [11, -22],
        [12, -26],
        [15, -22]
      ]),
      hideD
    );
    t.D(up([18, -15]), NIGHT6());
    for (let x = 13; x >= -18; x -= 3) {
      const y = hogTop(x);
      t.L(up([x, y + 1]), up([x - 2, y - 2]), bristle, 1);
    }
    t.fill(
      ups([
        [-8, -17],
        [4, -18],
        [5, -11],
        [-7, -10]
      ]),
      steel
    );
    t.L(up([-7, -17]), up([4, -18]), steelHi, 1);
    t.L(up([-7, -10]), up([5, -11]), steelD, 1);
    for (const p of [up([-6, -15]), up([3, -16]), up([3, -12]), up([-5, -11])]) t.D(p, steelD);
    t.L(up([12, -21]), up([13, -8]), steel, 2);
    t.L(up([12, -21]), up([12, -14]), steelHi, 1);
    t.fill(
      ups([
        [15, -19],
        [19, -17],
        [23, -13],
        [22, -12],
        [17, -15],
        [15, -17]
      ]),
      steel
    );
    t.L(up([17, -18]), up([17, -21]), steelHi, 1);
    t.fill(
      ups([
        [-9, -21],
        [3, -22],
        [2, -16],
        [-8, -15]
      ]),
      banner
    );
    t.L(up([-8, -15]), up([2, -16]), gold, 1);
    t.fill(
      ups([
        [-8, -23],
        [2, -23],
        [1, -21],
        [-7, -21]
      ]),
      LEATHER()
    );
    t.L(up([-8, -25]), up([-7, -23]), LEATHER(), 1);
    t.L(up([23, -8]), up([24, -11]), tusk, 1);
    t.D(up([25, -12]), tusk);
    leg3(fore, landsOn("nearFore"), false, hide);
    leg3(hind, landsOn("nearHind"), true, hide);
    cape(t.pen, look.jersey, sk.shoulder);
    t.L(up([-2, -20]), stirrup, LEATHER(), 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, stirrup, false);
    t.L([stirrup[0] - 1, stirrup[1] + 1], [stirrup[0] + 3, stirrup[1] + 1], STEEL2(), 1);
    tunic(t.pen, look.pants, sk.hip);
    const hand = up([7, -26]);
    t.L(hand, up([21, -9]), LEATHER(), 1);
    t.arm(sk.shoulder, hand);
    return sk;
  }
  function hover(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = moreSkeleton("hover", false, key.frame);
    const a = crankAngle(key);
    const deck = K3.frame;
    const glow = ink2(look.bike.trim);
    const post = ink2(look.bike.spokes ?? "#2a2f3c");
    const BB = [0, -12];
    const [near, far] = t.pedals(BB, 3, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L([-4, -7], [-6, -23], post, 1);
    t.saddle([-6, -24], 5, post);
    t.L([9, -7], [11, -25], post, 1);
    t.L([10, -25], [13, -25], post, 2);
    t.fill(
      [
        [-16, -7],
        [-13, -8],
        [12, -8],
        [15, -7],
        [13, -6],
        [-14, -6]
      ],
      deck
    );
    t.L([-12, -8], [11, -8], mix(deck, ink2("#ffffff"), 0.45), 1);
    t.L([-12, -5], [10, -5], glow, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    t.arm(sk.shoulder, [12, -25]);
    return sk;
  }
  function fillPen(pen, pts, col) {
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        if (y0 <= y && y < y1 || y1 <= y && y < y0) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0));
      }
      xs.sort((p, q) => p - q);
      for (let i = 0; i + 1 < xs.length; i += 2) pen.L([xs[i], y], [xs[i + 1], y], col, 1);
    }
  }
  function rocketPack(pen, b2) {
    const white = ink2(b2.trim);
    const whiteD = mix(white, NIGHT6(), 0.22);
    const red2 = ink2(b2.colour);
    const redD = mix(red2, NIGHT6(), 0.3);
    pen.L([-15, -15], [-12, -8], STEEL2(), 1);
    pen.L([-8, -15], [-8, -12], STEEL2(), 1);
    fillPen(
      pen,
      [
        [-19, -18],
        [-6, -18],
        [-6, -15],
        [-19, -15]
      ],
      white
    );
    pen.L([-19, -15], [-6, -15], whiteD, 1);
    pen.L([-12, -18], [-12, -16], red2, 1);
    fillPen(
      pen,
      [
        [-6, -18],
        [-2, -16.5],
        [-6, -15]
      ],
      red2
    );
    fillPen(
      pen,
      [
        [-19, -18],
        [-23, -21],
        [-16, -18]
      ],
      red2
    );
    fillPen(
      pen,
      [
        [-19, -15],
        [-23, -12],
        [-16, -15]
      ],
      redD
    );
    fillPen(
      pen,
      [
        [-20, -18],
        [-22, -19],
        [-22, -14],
        [-20, -15]
      ],
      DARK()
    );
  }
  var DUCK3 = ["..yy.", ".yyko", "yyyy.", ".yyy."];
  var DUCK_PAL = { y: "#ffd23a", k: "#1b1d22", o: "#ec7a1c" };
  function tub(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = moreSkeleton("tub", false, key.frame);
    const a = crankAngle(key);
    const sa = spokeAngle(key);
    const enamel = K3.frame;
    const enamelD = mix(enamel, ink2("#8a94a8"), 0.45);
    const gold = ink2(look.bike.trim);
    const chrome = ink2(look.bike.spokes ?? "#c9ccd1");
    const foam = ink2("#ffffff");
    const foamD = ink2("#cfe6f7");
    for (const x of [-11, 6]) t.wheel([x, -4], 4, sa, 2, { spoke: chrome });
    const BB = [13, -19];
    const [near, far] = t.pedals(BB, 3, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    t.fill(
      [
        [-17, -17],
        [10, -17],
        [9, -13],
        [6, -10],
        [2, -9],
        [-11, -9],
        [-15, -11],
        [-17, -14]
      ],
      enamel
    );
    t.fill(
      [
        [-16, -12],
        [8, -12],
        [6, -10],
        [2, -9],
        [-11, -9],
        [-15, -11]
      ],
      enamelD
    );
    for (const x of [-11, 6]) {
      t.L([x, -9], [x, -5], gold, 2);
      t.D([x - 1, -9], gold);
      t.D([x + 2, -9], gold);
    }
    t.L([9, -15], BB, chrome, 2);
    t.L([-18, -18], [11, -18], enamel, 2);
    t.L([-17, -16], [10, -16], enamelD, 1);
    for (let i = 0; i < 9; i++) {
      const x = -15 + i * 3;
      const y = -19 - i % 2;
      const [X, Y] = c.P(x, y);
      c.body.disc(X, Y, i % 3 === 1 ? 2.2 : 1.8, foam);
      c.body.dot(X + 1, Y + 1, foamD);
    }
    crankFront(t, c, BB, near, 1);
    t.art(DUCK3, DUCK_PAL, [-14, -19], 2, 3);
    t.arm(sk.shoulder, [7, -19]);
    return sk;
  }
  var WAVE_HANDS = [
    [-10, -9],
    [-9, -10],
    [-7, -10],
    [-9, -10]
  ];
  function sirLoinWave(phase) {
    if (!phase) return null;
    return { elbow: [-7, -2], hand: WAVE_HANDS[(phase - 1) % 4] };
  }
  function rickshaw(c) {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = moreSkeleton("rickshaw", false, key.frame);
    const a = crankAngle(key);
    const sa = spokeAngle(key);
    const body = K3.frame;
    const bodyD = K3.frameFar;
    const hood = ink2(look.bike.trim);
    const hoodD = mix(hood, NIGHT6(), 0.4);
    const FRONT2 = [19, -7];
    const REAR2 = [-12, -7];
    for (const w of [REAR2, FRONT2]) t.wheel(w, 7, sa, 2);
    const BB = [10, -7];
    const [near, far] = t.pedals(BB, 4, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.fill(
      [
        [-24, -18],
        [-24, -27],
        [-22, -31],
        [-18, -32],
        [-18, -30],
        [-21, -27],
        [-21, -18]
      ],
      hood
    );
    t.L([-23, -19], [-23, -27], hoodD, 1);
    t.L([-21, -10], [1, -10], bodyD, 2);
    t.L(BB, [1, -10], K3.frame, 2);
    t.L(BB, REAR2, DARK(), 1);
    const HK = hogKit();
    const hip = [-13, -15];
    const shoulder = [-11, -24];
    const wave = sirLoinWave(key.phase ?? 0);
    if (wave) {
      const e = [shoulder[0] + wave.elbow[0], shoulder[1] + wave.elbow[1]];
      const h = [shoulder[0] + wave.hand[0], shoulder[1] + wave.hand[1]];
      t.L(shoulder, e, HK.jerseyShade, 2);
      t.L(e, h, HK.skinFar, 2);
    } else {
      t.L(shoulder, [-8, -20], HK.jerseyShade, 2);
      t.L([-8, -20], [-5, -19], HK.skinFar, 2);
    }
    t.L(hip, shoulder, HK.jersey, 4);
    t.L([hip[0] + 1, hip[1] + 2], [shoulder[0] + 1, shoulder[1] + 2], HK.jerseyShade, 1);
    const [hx, hy] = c.P(-8, -29);
    const X = Math.round(hx);
    const Y = Math.round(hy);
    hogHead2(c.body, X, Y, HK);
    t.fill(
      [
        [-21, -18],
        [-3, -18],
        [-3, -10],
        [-21, -10]
      ],
      body
    );
    t.L([-20, -17], [-4, -17], mix(body, ink2("#ffffff"), 0.35), 1);
    t.L([-20, -12], [-4, -12], bodyD, 1);
    t.L([-3, -16], [-1, -11], HK.jersey, 2);
    t.L([-2, -10], [1, -10], HK.shoe, 2);
    t.L(shoulder, [-9, -20], HK.jersey, 2);
    t.L([-9, -20], [-5, -19], HK.skin, 2);
    const seatTop = [6, -20];
    const headTop = [16, -20];
    const headBot = [17, -15];
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    t.L(BB, seatTop, K3.frame);
    t.L(seatTop, headTop, K3.frame);
    t.L(BB, headBot, K3.frame);
    t.L(headTop, headBot, K3.frame);
    t.L(headBot, FRONT2, K3.frame);
    t.saddle([5, -21], 5);
    t.L(headTop, [16, -24], K3.frameFar, 1);
    t.L([16, -24], [14, -24], K3.frameFar, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near);
    t.arm(sk.shoulder, [14, -24]);
    return { ...sk, details: (b2) => hogFace(b2, X, Y) };
  }
  function moreShopSprites() {
    return { chair, mower, horse: horse2, hover, tub, rickshaw, warhog };
  }
  function moreWheelSpots() {
    return {
      chair: [],
      mower: [
        { at: [-10, -6], r: 6 },
        { at: [11, -4], r: 4 }
      ],
      horse: [],
      hover: [],
      tub: [
        { at: [-11, -4], r: 4 },
        { at: [6, -4], r: 4 }
      ],
      rickshaw: [
        { at: [-12, -7], r: 7 },
        { at: [19, -7], r: 7 }
      ],
      warhog: []
    };
  }
  function moreShopLamps() {
    return {
      chair: { front: null, rear: [-10, -21] },
      mower: { front: [16, -11], rear: [-15, -18] },
      horse: { front: null, rear: [-7, -23] },
      hover: { front: [15, -7], rear: [-16, -7] },
      rocket: { front: [12, -19], rear: [-21, -20] },
      tub: { front: [11, -19], rear: [-18, -19] },
      rickshaw: { front: [17, -23], rear: [-24, -19] },
      warhog: { front: null, rear: [-8, -24] }
    };
  }

  // ../CrankHog/src/core/pixel-road/sprites-shop.ts
  var NIGHT7 = hex(BRAND.night);
  var STEEL3 = hex("#c9ccd1");
  var DARK2 = hex("#2a2f3c");
  var LEATHER2 = hex("#5a3a1e");
  var BREAD = hex("#d9a44a");
  var CRUST = hex("#a8702e");
  var WICKER = hex("#b98a4e");
  var WICKER_D = hex("#8a6236");
  var add = (a, b2) => [a[0] + b2[0], a[1] + b2[1]];
  var lerp4 = (a, b2, t) => [a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t];
  var crankAngle2 = (k) => k.frame / PEDAL_FRAMES * Math.PI * 2;
  var spokeAngle2 = (k) => k.spoke / SPOKE_FRAMES * (Math.PI / 2);
  var TANDEM_DX = 5;
  function shopSkeleton(frame, standing2, pedal) {
    switch (frame) {
      case "penny": {
        const bob = pedal % 4 < 2 ? -1 : 0;
        return { hip: [-1, -25 + bob], shoulder: [5, -35 + bob], head: [8, -38 + bob] };
      }
      case "tandem":
        return standing2 ? { hip: [TANDEM_DX, -26], shoulder: [TANDEM_DX + 8, -31], head: [TANDEM_DX + 12, -34] } : { hip: [TANDEM_DX - 5, -23], shoulder: [TANDEM_DX + 5, -31], head: [TANDEM_DX + 9, -34] };
      case "bmx":
        return standing2 ? { hip: [0, -22], shoulder: [8, -28], head: [12, -31] } : { hip: [-5, -17], shoulder: [3, -25], head: [7, -28] };
      case "cruiser":
        return { hip: [-6, -21], shoulder: [-3, -33], head: [0, -36] };
      case "recumbent":
        return { hip: [-4, -10], shoulder: [-11, -20], head: [-9, -24] };
      case "unicycle":
        return { hip: [0, -24], shoulder: [2, -36], head: [4, -40] };
      case "cart":
        return { hip: [-7, -12], shoulder: [-7, -24], head: [-5, -28] };
      case "bigwheel":
        return { hip: [-5, -9], shoulder: [-4, -21], head: [-1, -25] };
      default:
        return moreSkeleton(frame, standing2, pedal);
    }
  }
  function elbowFor(s, h, l1 = 6, l2 = 6.5) {
    const dx = h[0] - s[0];
    const dy = h[1] - s[1];
    const d = Math.hypot(dx, dy);
    if (d >= l1 + l2 - 0.01) return lerp4(s, h, l1 / (l1 + l2));
    const th = Math.atan2(dy, dx);
    const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    return [s[0] + Math.cos(th + al) * l1, s[1] + Math.sin(th + al) * l1];
  }
  function tools(c) {
    const { body, wheels: wheels2, P: P4, K: K3, look } = c;
    const L = (a, b2, col, th = 2) => {
      const A = P4(a[0], a[1]);
      const B = P4(b2[0], b2[1]);
      body.line(A[0], A[1], B[0], B[1], col, th);
    };
    const D = (p, col) => {
      const [X, Y] = P4(p[0], p[1]);
      body.dot(X, Y, col);
    };
    const pen = { body, P: P4, L };
    const path2 = (pts, col, th = 2) => {
      for (let i = 1; i < pts.length; i++) L(pts[i - 1], pts[i], col, th);
    };
    const fill2 = (pts, col) => {
      const ys = pts.map((p) => p[1]);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        const xs = [];
        for (let i = 0; i < pts.length; i++) {
          const [x0, y0] = pts[i];
          const [x1, y1] = pts[(i + 1) % pts.length];
          if (y0 <= y && y < y1 || y1 <= y && y < y0) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0));
        }
        xs.sort((a, b2) => a - b2);
        for (let i = 0; i + 1 < xs.length; i += 2) L([xs[i], y], [xs[i + 1], y], col, 2);
      }
    };
    const wheel = (at2, r, a, n2, opts = {}) => {
      const [cx, cy] = P4(at2[0], at2[1]);
      const tire = opts.tire ?? K3.tire;
      wheels2.circle(cx, cy, r, tire, PART.wheel);
      if (r >= 5) wheels2.circle(cx, cy, r - 1, tire, PART.wheel);
      if (opts.wall) wheels2.circle(cx, cy, r - 2, opts.wall, PART.wheel);
      const reach = r - (r >= 5 ? 1.5 : 0.8) - (opts.wall ? 1 : 0);
      for (let i = 0; i < n2; i++) {
        const s = a + i * Math.PI / n2;
        const dx = Math.cos(s) * reach;
        const dy = Math.sin(s) * reach;
        wheels2.line(cx - dx, cy - dy, cx + dx, cy + dy, opts.spoke ?? K3.spoke, 1, PART.wheel);
      }
      wheels2.dot(cx, cy, opts.hub ?? K3.hub, PART.wheel);
    };
    const pedals = (bb, r, a) => [
      [bb[0] + Math.cos(a) * r, bb[1] + Math.sin(a) * r],
      [bb[0] + Math.cos(a + Math.PI) * r, bb[1] + Math.sin(a + Math.PI) * r]
    ];
    const rider = riderOf(look.jersey);
    const leg3 = (hip, pedal, far, foot) => leg(pen, look.pants, K3, { hip, knee: solveKnee(hip, pedal, 10, 10), pedal, far, foot, rider });
    const torso = (hip, shoulder, scratch) => {
      const T7 = (a, b2, col, th) => {
        const A = P4(a[0], a[1]);
        const B = P4(b2[0], b2[1]);
        scratch.line(A[0], A[1], B[0], B[1], col, th);
      };
      T7(hip, shoulder, K3.jersey, 4);
      T7([hip[0] + 1, hip[1] + 2], [shoulder[0] + 1, shoulder[1] + 2], K3.jerseyShade, 1);
      jerseyPattern({ ...pen, body: scratch }, look.jersey, K3, hip, shoulder);
      body.paste(scratch);
    };
    const arm3 = (shoulder, hand) => arm(pen, look.jersey, K3, shoulder, elbowFor(shoulder, hand), hand);
    const farArm2 = (shoulder, elbow, hand) => farArm(pen, look.jersey, K3, shoulder, elbow, hand);
    const saddle = (at2, w, col = DARK2) => L([at2[0] - w / 2, at2[1]], [at2[0] + w / 2, at2[1]], col, 2);
    const art = (rows, pal, at2, ax, ay, clipY = Infinity) => {
      const [X, Y] = P4(at2[0], at2[1]);
      for (let j = 0; j < rows.length; j++) {
        if (at2[1] + (j - ay) > clipY) continue;
        const row = rows[j];
        for (let i = 0; i < row.length; i++) {
          const col = pal[row[i]];
          if (col === void 0) continue;
          body.dot(Math.round(X) + i - ax, Math.round(Y) + j - ay, hex(col));
        }
      }
    };
    return { L, D, pen, path: path2, fill: fill2, wheel, pedals, leg: leg3, torso, arm: arm3, farArm: farArm2, saddle, art };
  }
  function crankFront(t, c, bb, near, ring2 = 2) {
    const [X, Y] = c.P(bb[0], bb[1]);
    if (ring2 > 0) c.body.circle(X, Y, ring2, c.K.frameFar);
    t.L(bb, near, c.K.hub, 1);
  }
  function ridingPet(t, look, at2, clipY = Infinity) {
    if (!petRides(look)) return false;
    const pic = RIDING_PET_PICTURES[look.pet.kind];
    if (!pic) return false;
    t.art(pic.rows, pic.pal, at2, pic.ax, pic.ay, clipY);
    const head3 = look.pet.hat ? petHeadIn(pic.rows) : null;
    if (head3 && look.pet.hat) {
      const hat = PET_HAT_ART[look.pet.hat];
      t.art(hat.rows, hat.pal, [at2[0] + Math.round(head3[0] - pic.ax), at2[1] + head3[1] - pic.ay], Math.floor(hat.rows[0].length / 2), hat.rows.length);
    }
    return true;
  }
  var penny = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("penny", false, key.frame);
    const a = crankAngle2(key);
    const HUB4 = [2, -12];
    const R2 = 12;
    t.wheel(HUB4, R2, a, 5);
    t.wheel([-15, -3], 3, spokeAngle2(key), 1);
    const [near, far] = t.pedals(HUB4, 3, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(HUB4, far, K3.frameFar, 1);
    const head3 = [1, -25];
    t.L(HUB4, head3, K3.frame, 2);
    const bone = [head3, [-3, -25], [-7, -24], [-11, -20], [-13, -15], [-15, -8], [-15, -3]];
    t.path(bone, K3.frame, 2);
    const shine = hex(look.bike.trim);
    t.path(bone.slice(0, 5), shine, 1);
    t.L(HUB4, head3, shine, 1);
    t.L([-14, -11], [-12, -11], STEEL3, 1);
    t.saddle([sk.hip[0] - 1, -25], 5, LEATHER2);
    t.L(head3, [4, -27], K3.frameFar, 1);
    t.L([4, -27], [5, -25], K3.frameFar, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, HUB4, near, 1);
    t.arm(sk.shoulder, [5, -25]);
    return sk;
  };
  var tandem = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const st = key.standing;
    const sk = shopSkeleton("tandem", st, key.frame);
    const a = crankAngle2(key);
    const dx = TANDEM_DX;
    const sa = spokeAngle2(key);
    const FRONT2 = [11 + dx, -7];
    const REAR2 = [-23, -7];
    for (const w of [REAR2, FRONT2]) t.wheel(w, 7, sa, 2);
    const BB = [-1 + dx, -6];
    const BB2 = [-14, -6];
    const [near, far] = t.pedals(BB, 4, a);
    const [near2, far2] = t.pedals(BB2, 4, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    t.L(BB2, far2, K3.frameFar, 1);
    t.L(far2, [far2[0] + 3, far2[1]], K3.frameFar, 1);
    t.L([BB2[0], BB2[1] - 2], [BB[0], BB[1] - 2], DARK2, 1);
    t.L([BB2[0], BB2[1] + 2], [BB[0], BB[1] + 2], DARK2, 1);
    const seatTop = [-5 + dx, -19];
    const headTop = [7 + dx, -18];
    const headBot = [8 + dx, -14];
    const seat2 = [-18, -19];
    t.L(BB, seatTop, K3.frame);
    t.L(seatTop, headTop, K3.frame);
    t.L(BB, headBot, K3.frame);
    t.L(headTop, headBot, K3.frame);
    t.L(headBot, FRONT2, K3.frame);
    t.L(BB2, seat2, K3.frame);
    t.L(seat2, seatTop, K3.frame);
    t.L(seat2, BB, K3.frame, 1);
    t.L(BB2, BB, K3.frame);
    t.L(BB2, REAR2, K3.frame, 1);
    t.L(seat2, REAR2, K3.frame, 1);
    t.L([-8 + dx, -21], [-3 + dx, -21], K3.shorts);
    t.L([seatTop[0] - 1, seatTop[1] - 1], [seatTop[0] - 4, seatTop[1] - 2], K3.frameFar, 1);
    t.L([seatTop[0] - 4, seatTop[1] - 2], [seatTop[0] - 4, seatTop[1]], K3.frameFar, 1);
    t.saddle([seat2[0] - 2, -21], 5);
    t.L(headTop, [9 + dx, -20], K3.frameFar, 1);
    t.L([9 + dx, -20], [12 + dx, -20], K3.frameFar, 1);
    t.L([12 + dx, -20], [12 + dx, -17], K3.frameFar, 1);
    ridingPet(t, look, [seat2[0] - 1, -22]);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near);
    crankFront(t, c, BB2, near2);
    t.L(near2, [near2[0] + 3, near2[1]], K3.frameFar, 1);
    t.arm(sk.shoulder, [11 + dx, -20]);
    return sk;
  };
  var bmx = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const st = key.standing;
    const sk = shopSkeleton("bmx", st, key.frame);
    const a = crankAngle2(key);
    const sa = spokeAngle2(key);
    const REAR2 = [-9, -5];
    const FRONT2 = [9, -5];
    for (const w of [REAR2, FRONT2]) t.wheel(w, 5, sa, 2);
    const BB = [0, -6];
    const [near, far] = t.pedals(BB, 4, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    const seatTop = [-4, -13];
    const headTop = [6, -14];
    const headBot = [7, -10];
    t.L(BB, seatTop, K3.frame);
    t.L(seatTop, headTop, K3.frame);
    t.L(BB, headBot, K3.frame);
    t.L(headTop, headBot, K3.frame);
    t.L(headBot, FRONT2, K3.frame);
    t.L(BB, REAR2, K3.frame, 1);
    t.L(seatTop, REAR2, K3.frame, 1);
    for (const w of [REAR2, FRONT2]) t.L([w[0] - 1, w[1]], [w[0] + 1, w[1]], STEEL3, 2);
    t.L(seatTop, [-5, -15], DARK2, 1);
    t.saddle([-6, -16], 5);
    t.L(headTop, [6, -20], K3.frameFar, 1);
    t.L([6, -20], [8, -21], K3.frameFar, 1);
    t.L([5, -17], [7, -17], K3.frameFar, 1);
    t.D([6, -15], hex(look.bike.trim));
    t.D([6, -16], hex(look.bike.trim));
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near);
    t.arm(sk.shoulder, [7, -20]);
    return sk;
  };
  var cruiser = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("cruiser", false, key.frame);
    const a = crankAngle2(key);
    const sa = spokeAngle2(key);
    const trim = hex(look.bike.trim);
    const REAR2 = [-12, -7];
    const FRONT2 = [12, -7];
    for (const w of [REAR2, FRONT2]) t.wheel(w, 7, sa, 2, { wall: trim });
    const BB = [-2, -6];
    const [near, far] = t.pedals(BB, 4, a);
    cape(t.pen, look.jersey, sk.shoulder);
    t.leg(sk.hip, far, true);
    t.L(BB, far, K3.frameFar, 1);
    for (const w of [REAR2, FRONT2]) {
      const pts = [];
      for (let s = -2.9; s <= -0.25; s += 0.35) pts.push([w[0] + Math.cos(s) * 8.5, w[1] + Math.sin(s) * 8.5]);
      t.path(pts, trim, 1);
    }
    const headTop = [8, -19];
    const headBot = [9, -15];
    const seatTop = [-6, -18];
    t.L(BB, seatTop, K3.frame);
    t.L(headTop, headBot, K3.frame);
    t.L(headBot, FRONT2, K3.frame);
    t.path([headTop, [3, -16], [-1, -12], [-5, -10], [-9, -9], REAR2], K3.frame, 2);
    t.path([headBot, [4, -11], [1, -8], BB], K3.frame, 2);
    t.L(BB, REAR2, K3.frame, 1);
    t.L(seatTop, REAR2, K3.frame, 1);
    t.saddle([sk.hip[0] - 1, -20], 6, LEATHER2);
    t.D([sk.hip[0] - 3, -18], STEEL3);
    t.D([sk.hip[0], -18], STEEL3);
    t.L(headTop, [8, -24], K3.frameFar, 1);
    t.path([[8, -24], [6, -24], [3, -23]], K3.frameFar, 1);
    const lift = -(c.key.phase ?? 0);
    const b0 = [10, -21 + lift];
    t.L(headTop, [10, -20 + lift], K3.frameFar, 1);
    if (!ridingPet(t, look, [14, -17 + lift], -19 + lift)) {
      t.L([12, -18 + lift], [17, -27 + lift], BREAD, 2);
      t.D([14, -22 + lift], CRUST);
      t.D([15, -24 + lift], CRUST);
    }
    t.fill([b0, [18, -21 + lift], [17, -15 + lift], [11, -15 + lift]], WICKER);
    for (let x = 11; x <= 17; x += 2) t.L([x, -20 + lift], [x, -16 + lift], WICKER_D, 1);
    t.L([10, -21 + lift], [18, -21 + lift], WICKER_D, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near);
    t.arm(sk.shoulder, [3, -23]);
    return sk;
  };
  var recumbent = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("recumbent", false, key.frame);
    const a = crankAngle2(key);
    const sa = spokeAngle2(key);
    const REAR2 = [-14, -7];
    const FRONT2 = [10, -5];
    t.wheel(REAR2, 7, sa, 2);
    t.wheel(FRONT2, 5, sa, 2);
    const BB = [12, -14];
    const [near, far] = t.pedals(BB, 3, a);
    const sole = [0, -3];
    t.leg(sk.hip, far, true, sole);
    t.L(BB, far, K3.frameFar, 1);
    t.L([-7, -8], [BB[0], BB[1]], K3.frame, 2);
    t.L([9, -13], FRONT2, K3.frame, 2);
    t.L([-7, -8], REAR2, K3.frame, 2);
    t.L([-12, -18], REAR2, K3.frame, 1);
    t.L(BB, REAR2, DARK2, 1);
    const mesh = mix(DARK2, NIGHT7, 0.2);
    t.L([-8, -8], [-1, -9], mesh, 3);
    t.L([-8, -8], [-14, -20], mesh, 3);
    for (const s of [0.2, 0.45, 0.7]) t.D(lerp4([-9, -9], [-14, -19], s), hex("#5b616b"));
    const ph = c.key.phase ?? 0;
    const level = Math.floor(ph / 4);
    const tip = [0, -1, 0, 1][ph % 4];
    const mid = [1, 0, -1, 0][ph % 4];
    const top = [-15, -42];
    t.L([-14, -18], top, STEEL3, 1);
    const flag = hex(look.bike.trim);
    if (level === 0) t.fill([top, [-17, -37], [-15, -36]], flag);
    else if (level === 1) t.fill([top, [-18, -41 + mid], [-20, -39 + tip], [-19, -38 + tip], [-15, -38]], flag);
    else t.fill([top, [-19, -42 + mid], [-22, -41 + tip], [-19, -40 + mid], [-15, -39]], flag);
    t.L([5, -12], [1, -16], K3.frameFar, 1);
    t.L([0, -16], [2, -16], K3.frameFar, 1);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false, sole);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near);
    t.arm(sk.shoulder, [1, -16]);
    return sk;
  };
  function unicycleArms(phase) {
    return UNICYCLE_ARMS[phase >= 8 ? 8 + (phase - 8) % 8 : phase % 8];
  }
  var UNICYCLE_ARMS = Array.from({ length: 16 }, (_, phase) => {
    if (phase >= 8) {
      const th = (phase - 8) / 8 * Math.PI * 2 - Math.PI / 2;
      const at2 = (s, r) => [Math.cos(th + s) * r, Math.sin(th + s) * r];
      return { near: [at2(0, 6), at2(0, 12)], far: [at2(Math.PI, 6), at2(Math.PI, 12)] };
    }
    const w = [0, 1, 1, 0, 0, -1, -1, 0][phase];
    return { near: [[4, 1 - w], [9, 1 - 2 * w]], far: [[-4, 1 + w], [-9, 2 + 2 * w]] };
  });
  var unicycle = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("unicycle", false, key.frame);
    const a = crankAngle2(key);
    const HUB4 = [0, -7];
    t.wheel(HUB4, 7, a / 3, 3);
    const [near, far] = t.pedals(HUB4, 3, a);
    const arms = unicycleArms(key.phase ?? 0);
    cape(t.pen, look.jersey, sk.shoulder);
    t.farArm(sk.shoulder, add(sk.shoulder, arms.far[0]), add(sk.shoulder, arms.far[1]));
    t.leg(sk.hip, far, true);
    t.L(HUB4, far, K3.frameFar, 1);
    const crown = [0, -16];
    t.L([HUB4[0] - 1, HUB4[1]], [crown[0] - 1, crown[1]], K3.frame, 1);
    t.L([HUB4[0] + 1, HUB4[1]], [crown[0] + 1, crown[1]], K3.frame, 1);
    t.L(crown, [0, -21], K3.frame, 2);
    t.saddle([0, -22], 6);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, HUB4, near, 1);
    arm(t.pen, look.jersey, K3, sk.shoulder, add(sk.shoulder, arms.near[0]), add(sk.shoulder, arms.near[1]));
    return sk;
  };
  var cart = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("cart", false, key.frame);
    const a = crankAngle2(key);
    const sa = spokeAngle2(key);
    const wire = K3.frame;
    const wireFar = K3.frameFar;
    const castor = hex(look.bike.spokes ?? "#1b1d22");
    const shimmy = [0, 1, 0, -1][(c.key.phase ?? 0) % 4];
    const REAR2 = [-11, -2];
    const FRONT2 = [6 + shimmy, -2];
    for (const w of [REAR2, FRONT2]) t.wheel(w, 2, sa, 1, { tire: castor, spoke: castor });
    t.L([-11, -5], REAR2, wireFar, 1);
    t.L([6, -5], FRONT2, wireFar, 1);
    const BB = [10, -12];
    const [near, far] = t.pedals(BB, 3, a);
    const sole = [0, -3];
    t.leg(sk.hip, far, true, sole);
    t.L(BB, far, K3.frameFar, 1);
    t.L(BB, FRONT2, DARK2, 1);
    t.L([7, -14], [BB[0], BB[1]], STEEL3, 2);
    t.L([7, -10], [BB[0], BB[1]], STEEL3, 1);
    const top0 = [-15, -21];
    const top1 = [9, -19];
    const bot0 = [-12, -9];
    const bot1 = [7, -9];
    for (let i = 0; i <= 8; i++) t.L(lerp4(top0, top1, i / 8), lerp4(bot0, bot1, i / 8), wireFar, 1);
    t.L([-13, -5], [8, -5], wireFar, 2);
    t.L(bot0, [-13, -5], wireFar, 1);
    t.L(bot1, [7, -5], wireFar, 1);
    t.L(top0, [-18, -24], wire, 1);
    t.L([-20, -24], [-17, -24], hex(look.bike.trim), 2);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false, sole);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, BB, near, 1);
    t.L(top0, top1, wire, 1);
    t.L(bot0, bot1, wire, 1);
    t.L(lerp4(top0, bot0, 0.5), lerp4(top1, bot1, 0.5), wire, 1);
    for (const i of [0, 8]) t.L(lerp4(top0, top1, i / 8), lerp4(bot0, bot1, i / 8), wire, 1);
    t.arm(sk.shoulder, [1, -20]);
    return sk;
  };
  var bigwheel = (c) => {
    const t = tools(c);
    const { key, K: K3, look } = c;
    const sk = shopSkeleton("bigwheel", false, key.frame);
    const a = crankAngle2(key);
    const sa = spokeAngle2(key);
    const red2 = K3.frame;
    const yellow = hex(look.bike.trim);
    const blue2 = hex(look.bike.spokes ?? "#2456c9");
    const HUB4 = [8, -8];
    const blur = (c.key.phase ?? 0) === 1;
    const [cx, cy] = c.P(HUB4[0], HUB4[1]);
    c.wheels.disc(cx, cy, 6, blur ? mix(blue2, hex("#c9d1dc"), 0.45) : blue2, PART.wheel);
    t.wheel(HUB4, 8, a / 3, blur ? 0 : 3, { spoke: mix(blue2, NIGHT7, 0.35), hub: yellow });
    if (blur) for (const s of [0.4, 2.5, 4.6]) c.wheels.line(cx + Math.cos(s) * 7, cy + Math.sin(s) * 7, cx + Math.cos(s + 0.7) * 7, cy + Math.sin(s + 0.7) * 7, hex("#8a94a8"), 1, PART.wheel);
    c.wheels.disc(cx, cy, 1.5, yellow, PART.wheel);
    t.wheel([-12, -3], 3, sa, 1, { hub: yellow });
    const [near, far] = t.pedals(HUB4, 3, a);
    const sole = [1, -3];
    t.leg(sk.hip, far, true, sole);
    t.L(HUB4, far, K3.frameFar, 1);
    t.fill([[5, -13], [7, -11], [-2, -6], [-13, -4], [-13, -6], [-4, -9]], red2);
    t.L([-12, -3], [-12, -6], red2, 2);
    t.L([HUB4[0], HUB4[1]], [6, -17], red2, 2);
    t.fill([[-10, -7], [-1, -7], [-1, -5], [-10, -5]], yellow);
    t.fill([[-11, -6], [-9, -6], [-10, -15], [-12, -14]], yellow);
    t.L([6, -17], [4, -19], red2, 2);
    t.L([4, -19], [2, -18], blue2, 2);
    t.torso(sk.hip, sk.shoulder, new Canvas());
    t.leg(sk.hip, near, false, sole);
    tunic(t.pen, look.pants, sk.hip);
    crankFront(t, c, HUB4, near, 0);
    t.arm(sk.shoulder, [2, -18]);
    return sk;
  };
  var SHOP_SPRITES = { penny, tandem, bmx, cruiser, recumbent, unicycle, cart, bigwheel, ...moreShopSprites() };
  var SHOP_WHEEL_SPOTS = {
    penny: [{ at: [2, -12], r: 12 }],
    tandem: [
      { at: [-23, -7], r: 7 },
      { at: [11 + TANDEM_DX, -7], r: 7 }
    ],
    bmx: [
      { at: [-9, -5], r: 5 },
      { at: [9, -5], r: 5 }
    ],
    cruiser: [
      { at: [-12, -7], r: 7 },
      { at: [12, -7], r: 7 }
    ],
    recumbent: [
      { at: [-14, -7], r: 7 },
      { at: [10, -5], r: 5 }
    ],
    unicycle: [{ at: [0, -7], r: 7 }],
    cart: [],
    bigwheel: [{ at: [8, -8], r: 8 }],
    ...moreWheelSpots()
  };
  var SHOP_LAMPS = {
    penny: { front: [4, -28], rear: [-15, -9] },
    tandem: { front: [12 + TANDEM_DX, -19], rear: [-22, -18] },
    bmx: { front: [8, -18], rear: [-6, -13] },
    cruiser: { front: [19, -19], rear: [-12, -15] },
    recumbent: { front: [13, -15], rear: [-15, -21] },
    unicycle: { front: null, rear: [-3, -22] },
    cart: { front: [10, -18], rear: [-16, -20] },
    bigwheel: { front: [7, -18], rear: [-13, -8] },
    ...moreShopLamps()
  };

  // ../CrankHog/src/core/pixel-road/sprites.ts
  var PEDAL_FRAMES = 8;
  var SPOKE_FRAMES = 3;
  var TILT_DEG = 3;
  function solveKnee(hip, pedal, l1, l2) {
    const dx = pedal[0] - hip[0];
    const dy = pedal[1] - hip[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1e-6);
    const th = Math.atan2(dy, dx);
    const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    return [hip[0] + Math.cos(th - al) * l1, hip[1] + Math.sin(th - al) * l1];
  }
  var GESTURE_ARM = {
    raise: { elbow: [3, 0], hand: [6, -6], front: true },
    waveUp: { elbow: [-1, -6], hand: [0, -13], front: true },
    waveR: { elbow: [-1, -6], hand: [4, -12], front: true },
    waveL: { elbow: [-1, -6], hand: [-4, -12], front: true },
    catch: { elbow: [4, -4], hand: [9, -9], front: true },
    drink: { elbow: [7, 3], hand: [7, -3], front: true },
    toss: { elbow: [-4, -4], hand: [-9, -8], front: false },
    dab: { elbow: [4, -6], hand: [10, -13], front: true },
    salute: { elbow: [10, -1], hand: [8, -7], front: true },
    flex: { elbow: [10, 2], hand: [11, -6], front: true },
    guns: { elbow: [6, 3], hand: [13, 4], front: true },
    gunsUp: { elbow: [6, 2], hand: [13, 1], front: true },
    moon: { elbow: [-3, -8], hand: [3, -11], front: true },
    flexBoth: { elbow: [5, -3], hand: [4, -10], front: true },
    thumbs: { elbow: [4, -3], hand: [8, -8], front: true },
    swat0: { elbow: [5, -5], hand: [9, -10], front: true },
    swat1: { elbow: [3, -6], hand: [2, -12], front: true },
    zap: { elbow: [6, -2], hand: [11, -4], front: true },
    slump: { elbow: [3, 7], hand: [7, 10], front: false },
    tuck: { elbow: [5, 6], hand: [8, 10], front: false },
    strain: { elbow: [7, 3], hand: [6, 11], front: false },
    pose: { elbow: [3, 4], hand: [-3, 9], front: false },
    situp: { elbow: [0, 6], hand: [-2, 11], front: false }
  };
  var GESTURE_FAR = {
    dab: { elbow: [7, -5], hand: [3, -9] },
    flexBoth: { elbow: [-4, -2], hand: [-3, -9] },
    zap: { elbow: [-4, -2], hand: [-9, -4] }
  };
  function windmill(k) {
    const arm3 = (a2) => ({ elbow: [Math.cos(a2 - 0.5) * 6, Math.sin(a2 - 0.5) * 6], hand: [Math.cos(a2) * 11, Math.sin(a2) * 11] });
    const a = k / 8 * Math.PI * 2;
    return { near: arm3(a), far: arm3(a + Math.PI) };
  }
  var isWobble = (g) => g.startsWith("wob");
  function openHand(L, g, hand, K3) {
    if (g === "waveUp" || g === "waveR" || g === "waveL" || g === "catch" || g === "salute" || g === "dab" || g === "swat0" || g === "swat1" || g === "zap") L(hand, [hand[0], hand[1] - 1], K3.skin, 2);
    if (g === "guns" || g === "gunsUp") {
      L(hand, [hand[0] + 2, hand[1]], K3.skin, 1);
      L(hand, [hand[0], hand[1] - 2], K3.skin, 1);
    }
    if (g === "flexBoth" || g === "thumbs") L(hand, [hand[0] + 1, hand[1]], K3.skin, 2);
    if (g === "thumbs") L([hand[0], hand[1] - 1], [hand[0], hand[1] - 3], K3.skin, 1);
  }
  function shopGesture(g, shoulder, look, K3, P4, body) {
    const L = (a, b2, c, th = 2) => {
      const A = P4(a[0], a[1]);
      const B = P4(b2[0], b2[1]);
      body.line(A[0], A[1], B[0], B[1], c, th);
    };
    const pen = { body, P: P4, L };
    const at2 = (d) => [shoulder[0] + d[0], shoulder[1] + d[1]];
    const far = GESTURE_FAR[g];
    const arms = isWobble(g) ? [windmill(Number(g.slice(3))).near, windmill(Number(g.slice(3))).far] : far ? [GESTURE_ARM[g], far] : [GESTURE_ARM[g]];
    return () => {
      for (const a of arms) arm(pen, look.jersey, K3, shoulder, at2(a.elbow), at2(a.hand));
      openHand(L, g, at2(arms[0].hand), K3);
    };
  }
  var NIGHT8 = hex(BRAND.night);
  var BASE = {
    shorts: hex("#2e3a5c"),
    shortsFar: hex("#1f2842"),
    tire: hex("#171b26"),
    spoke: hex("#8a94a8"),
    hub: hex("#c8cfdb")
  };
  var JERSEY_HUES = { from: 20, to: 290, skip: [200, 240] };
  function coachJersey(hue) {
    const [s0, s1] = JERSEY_HUES.skip;
    const span = JERSEY_HUES.to - JERSEY_HUES.from - (s1 - s0);
    let h = JERSEY_HUES.from + mod(hue, 360) / 360 * span;
    if (h >= s0) h += s1 - s0;
    return { jersey: hsl(h, 0.72, 0.5), shade: hsl(h, 0.72, 0.36) };
  }
  var GHOST_KIT = {
    jersey: "#d6d9de",
    jerseyShade: "#a8acb2",
    shorts: "#7c8088",
    shortsFar: "#5f6269",
    skin: "#e7e8eb",
    skinFar: "#babdc2",
    shoe: "#5f6269",
    frame: "#eff0f2",
    frameFar: "#a8acb2",
    tire: "#4b4e54",
    spoke: "#91959c",
    hub: "#cacdd2",
    helmet: "#f5f6f7",
    stripe: "#babdc2"
  };
  var wearsLook = (kind2) => kind2 === "rider" || kind2 === "coach" || kind2 === "friend";
  function kit2(k) {
    if (k.kind === "ghost") {
      const g = GHOST_KIT;
      return {
        jersey: hex(g.jersey),
        jerseyShade: hex(g.jerseyShade),
        shorts: hex(g.shorts),
        shortsFar: hex(g.shortsFar),
        skin: hex(g.skin),
        skinFar: hex(g.skinFar),
        shoe: hex(g.shoe),
        frame: hex(g.frame),
        frameFar: hex(g.frameFar),
        tire: hex(g.tire),
        spoke: hex(g.spoke),
        hub: hex(g.hub),
        helmet: hex(g.helmet),
        stripe: hex(g.stripe),
        head: "human"
      };
    }
    if (wearsLook(k.kind) && k.look) return lookKit(k.look);
    if (k.kind === "rider")
      return { ...BASE, jersey: hex(BRAND.stayer), jerseyShade: hex("#153f99"), skin: hex("#efb98f"), skinFar: hex("#c9906a"), shoe: hex("#1a2034"), frame: hex("#dfe5ee"), frameFar: hex("#9aa6b8"), helmet: hex("#f2f6fb"), stripe: hex(BRAND.azure), head: "human" };
    if (k.kind === "coach" || k.kind === "friend") {
      const { jersey, shade: shade8 } = coachJersey(k.jerseyHue ?? 40);
      return { ...BASE, jersey, jerseyShade: shade8, skin: hex("#a8754f"), skinFar: hex("#865a3a"), shoe: hex("#f2f6fb"), frame: hex("#2a2f3c"), frameFar: hex("#1b1f29"), helmet: hex("#1a2034"), stripe: jersey, head: "human" };
    }
    return hogKit();
  }
  function hogKit() {
    return { ...BASE, jersey: hex(BRAND.hog), jerseyShade: hex(BRAND.hogShade), skin: hex(BRAND.hog), skinFar: hex(BRAND.hogShade), shoe: hex("#4a2e36"), frame: hex(BRAND.board), frameFar: hex("#a9b4c4"), helmet: hex(BRAND.azure), stripe: hex(BRAND.sprinter), head: "hog" };
  }
  function hogHead2(body, X, Y, K3) {
    const hr = 6;
    body.disc(X, Y, hr, K3.skin);
    body.rect(X + 3, Y + 1, 6, 4, K3.skin, PART.snout);
    body.rect(X + 9, Y + 1, 2, 4, K3.skinFar, PART.snout);
    body.rect(X - 3, Y + hr - 1, 6, 1, K3.skinFar);
    for (let dy = -Math.ceil(hr + 1); dy <= -2; dy++) {
      const q = (hr + 0.6) * (hr + 0.6) - dy * dy;
      if (q < 0) continue;
      const w = Math.round(Math.sqrt(q));
      body.rect(X - w, Y + dy, 2 * w + 1, 1, K3.helmet);
    }
    body.rect(X + hr - 1, Y - 3, 4, 1, K3.helmet);
    body.rect(X - 6, Y - 3, 12, 1, K3.stripe);
    body.rect(X - 5, Y - 4, 10, 1, hex(BRAND.board));
    body.rect(X - 4, Y - 6, 3, 1, K3.skinFar);
    body.rect(X - 3, Y - 5, 3, 1, K3.skinFar);
    body.rect(X - 2, Y - 4, 3, 1, K3.skinFar);
    body.rect(X + 7, Y - 2, 1, 2, hex(BRAND.tusk), PART.tusk);
    body.dot(X + 8, Y - 3, hex(BRAND.tusk), PART.tusk);
  }
  function hogFace(body, X, Y) {
    body.rect(X + 1, Y - 1, 4, 1, NIGHT8);
    body.rect(X + 2, Y, 2, 1, NIGHT8);
    body.dot(X + 4, Y, hex(BRAND.board));
    body.dot(X + 1, Y + 2, NIGHT8);
    body.dot(X, Y + 3, NIGHT8);
    body.dot(X + 10, Y + 2, NIGHT8, PART.snout);
    body.dot(X + 10, Y + 4, NIGHT8, PART.snout);
  }
  function rasterSprite(key) {
    const look = wearsLook(key.kind) ? key.look : void 0;
    const dressed = look ? paintedOver(look.jersey) : null;
    const rider = look ? riderOf(look.jersey) : null;
    const K3 = dressed ? { ...kit2(key), jersey: COSTUME_STAND_IN.jersey, jerseyShade: COSTUME_STAND_IN.shade } : kit2(key);
    const tilt = key.tilt * TILT_DEG * Math.PI / 180;
    const cs = Math.cos(tilt);
    const sn = Math.sin(tilt);
    const P4 = (x, y) => [OX + x * cs - y * sn, OY + x * sn + y * cs];
    const wheels2 = new Canvas();
    const body = new Canvas();
    const shop2 = look ? SHOP_SPRITES[look.bike.frame] : void 0;
    let hip;
    let shoulder;
    let head3;
    let details;
    let turn;
    const g = key.kind === "rider" ? key.gesture ?? null : null;
    let lateArm = null;
    if (shop2 && look) {
      ({ hip, shoulder, head: head3, details, turn } = shop2({ key, look, K: K3, P: P4, body, wheels: wheels2 }));
      if (g) lateArm = shopGesture(g, shoulder, look, K3, P4, body);
    } else {
      const r = 7;
      const sa = key.spoke / SPOKE_FRAMES * (Math.PI / 2);
      for (const hx2 of [-11, 11]) {
        const [cx, cy] = P4(hx2, -7);
        wheels2.circle(cx, cy, r, K3.tire, PART.wheel);
        wheels2.circle(cx, cy, r - 1, K3.tire, PART.wheel);
        if (look && wheelExtras(wheels2, cx, cy, r, look.bike, hx2 < 0, K3.tire, sa)) continue;
        for (const a of [sa, sa + Math.PI / 2]) {
          const dx = Math.cos(a) * (r - 1.5);
          const dy = Math.sin(a) * (r - 1.5);
          wheels2.line(cx - dx, cy - dy, cx + dx, cy + dy, K3.spoke, 1, PART.wheel);
        }
        wheels2.dot(cx, cy, K3.hub, PART.wheel);
      }
      const st = key.standing;
      const BB = [-1, -6];
      hip = st ? [0, -26] : [-5, -23];
      shoulder = st ? [8, -31] : [5, -31];
      head3 = K3.head === "hog" ? st ? [12, -36] : [9, -36] : st ? [12, -34] : [9, -34];
      const elbow = st ? [11, -25] : [8, -26];
      const hand = [11, -20];
      const wob = g && isWobble(g) ? windmill(Number(g.slice(3))) : null;
      const gArm = g && !isWobble(g) ? GESTURE_ARM[g] : null;
      const nearArm = wob ? wob.near : gArm;
      const nearElbow = nearArm ? [shoulder[0] + nearArm.elbow[0], shoulder[1] + nearArm.elbow[1]] : elbow;
      const nearHand = nearArm ? [shoulder[0] + nearArm.hand[0], shoulder[1] + nearArm.hand[1]] : hand;
      const styleFar = g ? GESTURE_FAR[g] : void 0;
      const farArm2 = wob ? [[shoulder[0] + wob.far.elbow[0], shoulder[1] + wob.far.elbow[1]], [shoulder[0] + wob.far.hand[0], shoulder[1] + wob.far.hand[1]]] : styleFar ? [[shoulder[0] + styleFar.elbow[0], shoulder[1] + styleFar.elbow[1]], [shoulder[0] + styleFar.hand[0], shoulder[1] + styleFar.hand[1]]] : g ? [[shoulder[0] + 3, shoulder[1] + 5], hand] : null;
      const armOverHead = (gArm?.front ?? false) || wob !== null && wob.near.hand[1] < -6;
      const ang = key.frame / PEDAL_FRAMES * Math.PI * 2;
      const pedal = (a) => [BB[0] + Math.cos(a) * 4, BB[1] + Math.sin(a) * 4];
      const near = pedal(ang);
      const far = pedal(ang + Math.PI);
      const L = (a, b2, c, th = 2) => {
        const A = P4(a[0], a[1]);
        const B = P4(b2[0], b2[1]);
        body.line(A[0], A[1], B[0], B[1], c, th);
      };
      const pen = { body, P: P4, L };
      const leg3 = (p, isFar) => {
        const kn = solveKnee(hip, p, 10, 10);
        if (look) return leg(pen, look.pants, K3, { hip, knee: kn, pedal: p, far: isFar, rider });
        L(hip, kn, isFar ? K3.shortsFar : K3.shorts, 3);
        L(kn, p, isFar ? K3.skinFar : K3.skin, 2);
        L(p, [p[0] + 3, p[1]], K3.shoe, 2);
      };
      if (look) cape(pen, look.jersey, shoulder);
      leg3(far, true);
      L(BB, far, K3.frameFar, 1);
      const seatTop = [-5, -19];
      const headTop = [7, -18];
      const headBot = [8, -14];
      const tube = look ? tubeWidth(look.bike) : 2;
      L(BB, seatTop, K3.frame, tube);
      L(seatTop, headTop, K3.frame);
      L(BB, headBot, K3.frame, tube);
      L(headTop, headBot, K3.frame);
      L(headBot, [11, -7], K3.frame);
      if (look) fork(pen, look.bike, headBot, [11, -7]);
      L(BB, [-11, -7], K3.frame, 1);
      L(seatTop, [-11, -7], K3.frame, 1);
      L([-8, -21], [-3, -21], K3.shorts);
      L(headTop, [9, -20], K3.frameFar, 1);
      if (look) {
        bars(pen, look.bike, K3.frameFar);
        lugs(pen, look.bike, [seatTop, headTop, headBot]);
        if (look.bike.frame === "chariot") chariot(pen, look.bike);
        if (look.bike.frame === "rocket") rocketPack(pen, look.bike);
      } else {
        L([9, -20], [12, -20], K3.frameFar, 1);
        L([12, -20], [12, -17], K3.frameFar, 1);
      }
      if (farArm2) {
        L(shoulder, farArm2[0], look && look.jersey.pattern === "cuirass" ? K3.skinFar : K3.jerseyShade);
        L(farArm2[0], farArm2[1], K3.skinFar);
      }
      const torso = new Canvas();
      const T7 = (a, b2, c, th) => {
        const A = P4(a[0], a[1]);
        const B = P4(b2[0], b2[1]);
        torso.line(A[0], A[1], B[0], B[1], c, th);
      };
      T7(hip, shoulder, K3.jersey, 4);
      T7([hip[0] + 1, hip[1] + 2], [shoulder[0] + 1, shoulder[1] + 2], K3.jerseyShade, 1);
      if (look) jerseyPattern({ ...pen, body: torso }, look.jersey, K3, hip, shoulder);
      body.paste(torso);
      leg3(near, false);
      if (look) tunic(pen, look.pants, hip);
      {
        const c = P4(BB[0], BB[1]);
        body.circle(c[0], c[1], 2, K3.frameFar);
      }
      L(BB, near, K3.hub, 1);
      const nearArmDraw = () => {
        if (look) arm(pen, look.jersey, K3, shoulder, nearElbow, nearHand);
        else {
          L(shoulder, nearElbow, K3.jersey);
          L(nearElbow, nearHand, K3.skin);
        }
        openHand(L, g, nearHand, K3);
      };
      if (armOverHead) lateArm = nearArmDraw;
      else nearArmDraw();
      if (look && look.bike.frame === "chariot") horse(pen, look.bike);
    }
    const [hx, hy] = P4(head3[0], head3[1]);
    const X = Math.round(hx);
    const Y = Math.round(hy);
    let photo;
    if (rider === "clav") {
      const b2 = clavHeadBox(X, Y);
      photo = photoOver(b2.x - OX, b2.y - OY, b2.w, b2.h);
      if (!key.photoHead) clavHead(body, X, Y);
    } else if (K3.head === "human") {
      const hr = 3.6;
      body.disc(X, Y, hr, K3.skin);
      if (look && !rider) hair(body, look.body, X, Y);
      if (rider === "hog-rider") hogHead(body, X, Y);
      if (!look || !dome(body, look.helmet, X, Y)) {
        for (let dy = -Math.ceil(hr + 1); dy <= 0; dy++) {
          const q = (hr + 1) * (hr + 1) - dy * dy;
          if (q < 0) continue;
          const w = Math.round(Math.sqrt(q));
          body.rect(X - w, Y + dy - 1, 2 * w + 1, 1, K3.helmet);
        }
        body.rect(Math.round(X + hr), Y - 2, 2, 1, K3.helmet);
      }
      if (look) helmet(body, look.helmet, X, Y, key.spoke);
    } else hogHead2(body, X, Y, K3);
    lateArm?.();
    if (dressed) {
      const toRider = (px3, py) => {
        const dx = px3 - OX;
        const dy = py - OY;
        return [dx * cs + dy * sn, -dx * sn + dy * cs];
      };
      costume(body, dressed, toRider, hip, shoulder, look?.body.skin);
    }
    body.outline(NIGHT8);
    if (look) {
      helmetDetails(body, look.helmet, X, Y, K3, look.eyewear, faceStyle(look.jersey));
      if (look.bike.frame === "chariot") horseEye({ body, P: P4, L: () => void 0 });
    } else if (K3.head === "human") {
      body.rect(X - 2, Y - 4, 3, 1, K3.stripe);
      body.rect(X + 1, Y, 3, 1, NIGHT8);
    } else hogFace(body, X, Y);
    details?.(body);
    const px2 = new Uint32Array(W2 * H2);
    const part = new Uint8Array(W2 * H2);
    for (let i = 0; i < W2 * H2; i++) {
      const b2 = body.px[i] ?? 0;
      const w = wheels2.px[i] ?? 0;
      if (alpha(b2)) {
        px2[i] = b2;
        part[i] = body.part[i] ?? 0;
      } else if (alpha(w)) {
        px2[i] = w;
        part[i] = PART.wheel;
      }
    }
    if (turn) turnAbout(px2, part, P4(turn.axis, 0)[0], turn.angle);
    let x0 = W2;
    let y0 = H2;
    let x1 = -1;
    let y1 = -1;
    for (let y = 0; y < H2; y++)
      for (let x = 0; x < W2; x++)
        if (alpha(px2[y * W2 + x] ?? 0)) {
          x0 = Math.min(x0, x);
          y0 = Math.min(y0, y);
          x1 = Math.max(x1, x);
          y1 = Math.max(y1, y);
        }
    const sprite2 = { w: W2, h: H2, ox: OX, oy: OY, px: px2, part, box: { x0: x0 - OX, y0: y0 - OY, x1: x1 - OX, y1: y1 - OY } };
    if (photo) sprite2.photo = turn ? turnedPhoto(photo, P4(turn.axis, 0)[0] - OX, turn.angle) : photo;
    return sprite2;
  }
  function turnedPhoto(p, axis, angle) {
    const c = Math.cos(angle);
    const k = Math.sign(c || 1) * Math.max(0.2, Math.abs(c));
    const a = axis + (p.x - axis) * k;
    const b2 = axis + (p.x + p.w - axis) * k;
    const turned = { x: Math.min(a, b2), y: p.y, w: Math.abs(b2 - a), h: p.h };
    if (k < 0) turned.back = true;
    return turned;
  }
  function turnAbout(px2, part, axis, angle) {
    const c = Math.cos(angle);
    const k = Math.sign(c || 1) * Math.max(0.2, Math.abs(c));
    const src = px2.slice();
    const srcPart = part.slice();
    px2.fill(0);
    part.fill(0);
    for (let x = 0; x < W2; x++) {
      const from = Math.round(axis + (x - axis) / k);
      if (from < 0 || from >= W2) continue;
      for (let y = 0; y < H2; y++) {
        px2[y * W2 + x] = src[y * W2 + from];
        part[y * W2 + x] = srcPart[y * W2 + from];
      }
    }
  }
  var SPRITES_PER_RIDER = 48;
  var SpriteCache = class {
    constructor(least = 256) {
      this.least = least;
      __publicField(this, "map", /* @__PURE__ */ new Map());
      __publicField(this, "max");
      this.max = least;
    }
    get size() {
      return this.map.size;
    }
    /** Room for a cast of `riders` (friends riding along make it bigger), never under what it started with. */
    fit(riders) {
      this.max = Math.max(this.least, riders * SPRITES_PER_RIDER);
    }
    /** Lets every sprite go, for when the view closes or the ride ends. */
    clear() {
      this.map.clear();
    }
    get(k) {
      const look = wearsLook(k.kind) ? k.look : void 0;
      const photo = k.photoHead && look && riderOf(look.jersey) === "clav" ? 1 : 0;
      const key = `${k.kind}|${k.frame}|${k.spoke}|${k.tilt}|${k.standing ? 1 : 0}|${k.kind === "coach" ? Math.round(k.jerseyHue ?? 40) : ""}|${k.kind === "rider" ? k.gesture ?? "" : ""}|${look ? lookKey(look) : ""}|${k.phase ?? 0}|${photo}`;
      let s = this.map.get(key);
      if (s) {
        this.map.delete(key);
        this.map.set(key, s);
        return s;
      }
      s = rasterSprite(k);
      this.map.set(key, s);
      if (this.map.size > this.max) {
        const oldest = this.map.keys().next().value;
        if (oldest !== void 0) this.map.delete(oldest);
      }
      return s;
    }
  };

  // ../CrankHog/src/core/pixel-road/extras/costume.ts
  var TAU2 = Math.PI * 2;

  // ../CrankHog/src/core/pixel-road/extras/bikes.ts
  var GLINT_PATH = [
    [-5, -19],
    [7, -18],
    [8, -14],
    [-1, -6],
    [-5, -19]
  ];
  var GLINT_LENS = GLINT_PATH.slice(1).map((p, i) => Math.hypot(p[0] - GLINT_PATH[i][0], p[1] - GLINT_PATH[i][1]));
  var GLINT_ROUND = GLINT_LENS.reduce((a, b2) => a + b2, 0);

  // ../CrankHog/src/core/pixel-road/extras/compose.ts
  var AFTERIMAGES = [
    { dx: 42, alpha: 1 / 8, frame: 5 },
    { dx: 28, alpha: 2 / 8, frame: 6 },
    { dx: 14, alpha: 3 / 8, frame: 7 }
  ];

  // ../CrankHog/src/core/pixel-road/extras/latch.ts
  var SPIN_OFF = BLUR_RPM * 0.95;

  // ../CrankHog/src/core/avatar/shop-bikes.ts
  var NIGHT9 = hex(BRAND.night);
  var TYRE = hex("#171b26");
  var HUB2 = hex("#c8cfdb");
  var STEEL4 = hex("#c9ccd1");
  var SADDLE = hex("#1b1d22");
  var TAPE = hex("#2a2f3c");
  var LEATHER3 = hex("#5a3a1e");
  var WICKER2 = hex("#b98a4e");
  var WICKER_D2 = hex("#8a6236");
  var BREAD2 = hex("#d9a44a");
  var CRUST2 = hex("#a8702e");
  var GOLD3 = hex("#f2c230");
  var ENAMEL_SHADE = hex("#8a94a8");

  // ../CrankHog/src/core/avatar/costumes.ts
  var P = (c) => hex(c);
  var NIGHT10 = P(BRAND.night);
  var shade3 = (c, t = 0.25) => mix(P(c), NIGHT10, t);
  var mod3 = (n2, m2) => (n2 % m2 + m2) % m2;
  function costumeTorso(p, x, o, arm3, skin, back = false) {
    const X = Math.abs(x);
    switch (p) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        return P(mod3(o, 3) === 0 ? k.stripe : k.shirt);
      }
      case "farmer": {
        const k = COSTUME_INK.farmer;
        const check = P(mod3(x + 40, 3) === 0 || mod3(o, 3) === 0 ? k.shirtD : k.shirt);
        if (arm3) return check;
        if (o <= 27) return P(k.denim);
        if (back) return o <= 44 && Math.abs(X - (o - 28) * 0.38) < 1 ? P(k.denim) : check;
        if (X <= 5 && o <= 40) return X === 4 && o === 39 ? P(k.brass) : P(k.denim);
        if (o > 40 && Math.abs(X - 5.5) < 1) return P(k.denim);
        return check;
      }
      case "suit": {
        const k = COSTUME_INK.suit;
        if (arm3) return P(k.jacket);
        if (back) return x === 0 && o <= 31 ? P(k.jacketD) : P(k.jacket);
        if (o >= 32 && X <= (o - 32) * 0.45) return P(k.shirt);
        if (o >= 32 && X <= (o - 32) * 0.45 + 1) return P(k.jacketD);
        return x === 0 && (o === 28 || o === 31) ? P(k.jacketD) : P(k.jacket);
      }
      case "banana": {
        const k = COSTUME_INK.banana;
        if (mhash(x + 70, o + 13) < 0.06) return P(k.spot);
        if (!arm3 && (X === 5 || o <= 25)) return P(k.ridge);
        return P(k.peel);
      }
      case "hotdog": {
        const k = COSTUME_INK.hotdog;
        if (arm3) return P(k.bun);
        if (x === -4) return P(k.sausageL);
        return P(k.sausage);
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        if (arm3) return P(k.green);
        if (!back && X <= 4 && o <= 42) return mod3(o, 3) === 0 ? shade3(k.belly, 0.15) : P(k.belly);
        return mhash(x + 9, o + 21) < 0.08 ? P(k.greenD) : P(k.green);
      }
      case "astro": {
        const k = COSTUME_INK.astro;
        if (arm3) return o === 38 ? P(k.seam) : P(k.suit);
        if (o === 29 || o === 43) return P(k.seam);
        if (!back && X <= 3 && o >= 33 && o <= 38) return X === 2 && o === 37 ? P(k.light) : P(k.panel);
        return P(k.suit);
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        if (arm3) return P(x < 0 ? k.red : k.gold);
        return P(mod3(Math.floor((x + o) / 3) + Math.floor((x - o) / 3), 2) === 0 ? k.red : k.gold);
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        if (!arm3 && !back && X <= 5 && o >= 27 && o <= 42) return P(k.belly);
        return P(k.brown);
      }
      case "chef": {
        const k = COSTUME_INK.chef;
        if (arm3) return P(k.white);
        if (o >= 45) return P(k.whiteD);
        if (!back && X === 3 && (o === 31 || o === 35 || o === 39)) return P(k.button);
        return P(k.white);
      }
      case "lifeguard": {
        const k = COSTUME_INK.lifeguard;
        if (arm3) return P(skin);
        return o >= 44 ? P(k.red) : P(k.top);
      }
    }
  }
  function costumeCoversHelmet(look) {
    const c = shopCostume(look.jersey);
    return c !== null && c !== "banana" && c !== "hotdog" && c !== "suit" && c !== "lifeguard" && costumeHat(look);
  }
  function drawCostumeBehind(a, look, cx, U, back, pose) {
    const c = shopCostume(look.jersey);
    const s = back ? -1 : 1;
    switch (c) {
      case "farmer": {
        const k = COSTUME_INK.farmer;
        const B = [cx + s * 11, U(14)];
        const T7 = [cx - s * 22, U(75)];
        a.line(B[0], B[1], T7[0], T7[1], P(k.wood), 2);
        const d = [T7[0] - B[0], T7[1] - B[1]];
        const len = Math.hypot(d[0], d[1]);
        const u = [d[0] / len, d[1] / len];
        const n2 = [-u[1], u[0]];
        a.line(T7[0] - n2[0] * 4, T7[1] - n2[1] * 4, T7[0] + n2[0] * 4, T7[1] + n2[1] * 4, P(k.tine), 1);
        for (const o of [-4, 0, 4]) a.line(T7[0] + n2[0] * o, T7[1] + n2[1] * o, T7[0] + n2[0] * o + u[0] * 7, T7[1] + n2[1] * o + u[1] * 7, P(k.tine), 1);
        if (back) for (const o of [32, 41]) a.line(cx - 9, U(o + 3), cx + 9, U(o - 3), P("#5a3a1e"), 1);
        return;
      }
      case "banana": {
        const k = COSTUME_INK.banana;
        a.ellipse(cx, U(36), 12, 14, P(k.peel));
        a.ellipse(cx, U(36), 12, 14, P(k.ridge), (x) => Math.abs(x - cx) >= 11);
        a.ellipse(cx, U(21), 3, 2, P(k.tip));
        return;
      }
      case "hotdog": {
        const k = COSTUME_INK.hotdog;
        a.ellipse(cx, U(70), 9, 13, P(k.sausage));
        a.ellipse(cx - 4, U(78), 2, 3, P(k.sausageL));
        a.ellipse(cx, U(35), 15, 21, P(k.bun));
        a.ellipse(cx, U(35), 15, 21, P(k.bunL), (x, y) => x < cx - 11 && y < U(40));
        a.ellipse(cx, U(35), 15, 21, P(k.bunD), (x) => x > cx + 13);
        return;
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        const sw = pose.swing;
        a.poly(
          [
            [cx + s * 4, U(30)],
            [cx + s * 14, U(18)],
            [cx + s * (25 + sw), U(6)],
            [cx + s * 12, U(16)],
            [cx + s * 2, U(23)]
          ],
          P(k.green)
        );
        a.line(cx + s * 6, U(22), cx + s * (22 + sw), U(8), P(k.belly), 1);
        if (back) for (const o of [30, 36, 42]) a.poly([[cx - 2, U(o)], [cx + 2, U(o)], [cx, U(o + 4)]], P(k.greenD));
        return;
      }
      case "astro": {
        const k = COSTUME_INK.astro;
        a.rect(cx - 12, U(48), 25, 20, P(k.suitD));
        a.rect(cx - 10, U(46), 21, 16, P(k.suit));
        if (back) {
          a.rect(cx - 6, U(42), 13, 2, P(k.seam));
          a.dot(cx + 6, U(36), P(k.light));
        }
        const tx = cx + s * 12;
        a.line(tx, U(30), tx + s * 10, U(18), P(k.seam), 1);
        a.line(tx + s * 10, U(18), tx + s * 16, U(4), P(k.seam), 1);
        a.line(tx + s * 16, U(4), tx + s * 24, U(1), P(k.seam), 1);
        return;
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        const x = back ? cx : cx + 10;
        for (const [dx, dy] of [[0, 0], [1, -1], [2, -1], [3, 0], [3, 1], [2, 2], [1, 1]]) a.dot(x + dx, U(25) + dy, P(k.brownD));
        return;
      }
      default:
        return;
    }
  }
  function drawCostumeFront(a, look, cx, U, back, pose) {
    const c = shopCostume(look.jersey);
    switch (c) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        a.rect(cx - 9, U(28), 19, 1, P(k.strap));
        if (back) return;
        a.rect(cx - 5, U(29), 11, 4, P(k.bag));
        a.rect(cx - 4, U(28), 9, 1, P(k.bagD));
        a.rect(cx - 3, U(40), 7, 5, P(k.camera));
        a.rect(cx - 3, U(40), 2, 1, P(k.silver));
        return;
      }
      case "hotdog":
        if (back) a.ellipse(cx, U(35), 13, 19, P(COSTUME_INK.hotdog.bun));
        return;
      case "farmer":
      case "astro":
        if (back) drawCostumeBehind(a, look, cx, U, true, pose);
        return;
      case "dino": {
        if (back) {
          drawCostumeBehind(a, look, cx, U, true, pose);
          return;
        }
        const k = COSTUME_INK.dino;
        const f = pose.breath + (pose.swing > 0 ? 1 : 0);
        for (const s of [-1, 1]) {
          a.line(cx + s * 4, U(39), cx + s * 7, U(37 - f), P(k.greenD), 2);
          a.dot(cx + s * 8, U(37 - f), P(k.claw));
        }
        return;
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        for (let i = -2; i <= 2; i++) a.poly([[cx + i * 4 - 2, U(46)], [cx + i * 4 + 2, U(46)], [cx + i * 4, U(41)]], P(i % 2 ? k.gold : k.red));
        return;
      }
      case "chef": {
        if (back) return;
        const k = COSTUME_INK.chef;
        a.rect(cx - 8, U(27), 17, 18, P(k.white));
        a.rect(cx + 8, U(27), 1, 18, P(k.whiteD));
        a.rect(cx - 9, U(27), 19, 1, P(k.whiteD));
        return;
      }
      case "hogsuit":
        if (back) drawCostumeBehind(a, look, cx, U, true, pose);
        return;
      default:
        return;
    }
  }
  function drawCostumeHat(a, look, hx, hy, back, pose) {
    if (!costumeHat(look)) return;
    const c = shopCostume(look.jersey);
    switch (c) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        a.ellipse(hx, hy - 14, 11, 7, P(k.hat), (_x, y) => y <= hy - 9);
        a.rect(hx - 11, hy - 11, 23, 2, P(k.band));
        a.poly(
          [
            [hx - 12, hy - 9],
            [hx + 12, hy - 9],
            [hx + 16, hy - 5],
            [hx - 16, hy - 5]
          ],
          P(k.hat)
        );
        a.rect(hx - 15, hy - 5, 31, 1, P(k.hatD));
        return;
      }
      case "farmer": {
        const k = COSTUME_INK.farmer;
        a.ellipse(hx, hy - 15, 13, 7, P(k.straw), (_x, y) => y <= hy - 10);
        a.rect(hx - 13, hy - 12, 27, 2, P(k.band));
        a.ellipse(hx, hy - 8, 20, 3, P(k.straw));
        a.rect(hx - 19, hy - 7, 39, 1, P(k.strawD));
        a.rect(hx - 13, hy - 6, 27, 2, P(k.strawD));
        return;
      }
      case "banana": {
        const k = COSTUME_INK.banana;
        a.line(hx, hy - 16, hx - 1, hy - 23, P(k.peel), 5);
        a.line(hx - 1, hy - 24, hx - 3, hy - 29, P(k.stalk), 3);
        return;
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        a.ellipse(hx, hy - 14, 14, 9, P(k.green), (_x, y) => y <= hy - 6);
        a.rect(hx - 13, hy - 8, 27, 4, P(k.green));
        for (const s of [-1, 1]) a.poly([[hx + s * 5, hy - 21], [hx + s * 13, hy - 19], [hx + s * 12, hy - 16]], P(k.greenD));
        return;
      }
      case "astro": {
        const k = COSTUME_INK.astro;
        a.ellipse(hx, hy - 3, 16, 16, P(k.suit));
        if (back) return;
        a.ellipse(hx, hy, 11, 11, P(look.body.skin));
        a.ellipse(hx, hy - 9, 11, 3, P(k.visor), (_x, y) => y <= hy - 8);
        return;
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        const bob = pose.breath;
        a.ellipse(hx, hy - 9, 13, 10, P(k.red), (x, y) => y <= hy - 5 && x < hx);
        a.ellipse(hx, hy - 9, 13, 10, P(k.gold), (x, y) => y <= hy - 5 && x >= hx);
        a.line(hx - 9, hy - 14, hx - 17, hy - 17, P(k.gold), 4);
        a.line(hx - 17, hy - 17, hx - 21, hy - 10 + bob, P(k.gold), 3);
        a.line(hx + 9, hy - 14, hx + 17, hy - 17, P(k.red), 4);
        a.line(hx + 17, hy - 17, hx + 21, hy - 10 + bob, P(k.red), 3);
        a.line(hx, hy - 17, hx + 1, hy - 27, P(k.red), 4);
        a.line(hx + 1, hy - 27, hx + 6, hy - 30 - bob, P(k.red), 3);
        for (const [x, y] of [[hx - 21, hy - 8 + bob], [hx + 21, hy - 8 + bob], [hx + 8, hy - 30 - bob]]) a.ellipse(x, y, 2, 2, P(k.bell));
        return;
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        a.ellipse(hx, hy - 9, 13, 10, P(k.brown), (_x, y) => y <= hy - 4);
        for (const s of [-1, 1])
          a.poly(
            [
              [hx + s * 5, hy - 18],
              [hx + s * 12, hy - 17],
              [hx + s * 15, hy - 10]
            ],
            P(k.brownD)
          );
        if (!back) a.ellipse(hx, hy - 10, 5, 3, P(k.snout));
        return;
      }
      case "chef": {
        const k = COSTUME_INK.chef;
        a.rect(hx - 9, hy - 36, 19, 18, P(k.white));
        a.ellipse(hx, hy - 36, 11, 4, P(k.white));
        a.rect(hx - 11, hy - 19, 23, 4, P(k.white));
        return;
      }
      default:
        return;
    }
  }
  function drawCostumeDetails(a, look, cx, U, hx, hy, back, pose) {
    const c = shopCostume(look.jersey);
    const hat = costumeHat(look);
    switch (c) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        if (!back) {
          for (const s of [-1, 1]) a.line(cx + s * 4, U(46), cx + s * 2, U(40), P(k.strap), 1);
          a.ellipse(cx, U(38), 1, 1, P(k.lens));
          a.rect(cx - 3, U(30), 7, 1, P(k.bagD));
        }
        return;
      }
      case "farmer":
        if (hat) for (const [x, y] of [[-6, -17], [-1, -19], [4, -16], [7, -18], [-14, -8], [13, -8]]) a.dot(hx + x, hy + y, P(COSTUME_INK.farmer.strawD));
        return;
      case "suit": {
        if (back) return;
        const k = COSTUME_INK.suit;
        const sw = Math.round(pose.swing * 0.5);
        a.rect(cx - 1, U(46), 3, 2, P(k.tie));
        a.line(cx, U(44), cx + sw, U(32), P(k.tie), 3);
        a.dot(cx + sw, U(31), P(k.tie));
        a.dot(cx + sw, U(38), P(k.stripe));
        return;
      }
      case "banana":
        if (hat) a.dot(hx - 4, hy - 30, P(COSTUME_INK.banana.stalkD));
        return;
      case "hotdog": {
        if (back) return;
        const k = COSTUME_INK.hotdog;
        for (let o = 27; o <= 45; o++) a.dot(cx + [-2, -1, 0, 1, 2, 1, 0, -1][mod3(o, 8)], U(o), P(k.mustard));
        a.dot(cx - 1, U(25), P(k.mustard));
        a.dot(cx - 1, U(23), P(k.mustardD));
        return;
      }
      case "dino": {
        if (!hat || back) return;
        const k = COSTUME_INK.dino;
        for (const s of [-1, 1]) {
          a.rect(hx + s * 9 - 1, hy - 16, 2, 2, P(k.eye));
          a.dot(hx + s * 9, hy - 15, P(k.pupil));
          a.rect(hx + s * 3 - (s < 0 ? 1 : 0), hy - 11, 2, 1, P(k.greenD));
        }
        for (let x = -12; x <= 12; x += 3) {
          a.rect(hx + x, hy - 5, 2, 1, P(k.teeth));
          a.dot(hx + x + (x < 0 ? 1 : 0), hy - 4, P(k.teeth));
        }
        return;
      }
      case "astro": {
        if (!hat || back) return;
        const k = COSTUME_INK.astro;
        a.rect(hx - 8, hy - 10, 3, 1, P(k.visorL));
        a.dot(hx - 9, hy - 5, P("#ffffff"));
        a.dot(hx - 8, hy - 6, P("#ffffff"));
        a.rect(cx - 8, U(47), 17, 1, P(k.seam));
        return;
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        if (!back) for (let i = -2; i <= 2; i++) a.dot(cx + i * 4, U(40) + pose.breath, P(k.bell));
        if (hat) for (const [x, y] of [[hx - 21, hy - 7 + pose.breath], [hx + 21, hy - 7 + pose.breath], [hx + 8, hy - 29 - pose.breath]]) a.dot(x, y, P(k.bellD));
        return;
      }
      case "hogsuit": {
        if (!hat || back) return;
        const k = COSTUME_INK.hogsuit;
        a.rect(hx - 2, hy - 11, 1, 2, P(k.nostril));
        a.rect(hx + 2, hy - 11, 1, 2, P(k.nostril));
        a.dot(hx - 6, hy - 15, P(k.nostril));
        a.dot(hx + 6, hy - 15, P(k.nostril));
        return;
      }
      case "chef": {
        const k = COSTUME_INK.chef;
        if (hat) for (let x = -6; x <= 6; x += 3) a.rect(hx + x, hy - 33, 1, 13, P(k.whiteD));
        if (hat) a.rect(hx - 11, hy - 16, 23, 1, P(k.whiteD));
        if (!back) for (const s of [-1, 1]) a.dot(cx + s * 10, U(27), P(k.whiteD));
        return;
      }
      case "lifeguard": {
        if (back) return;
        const k = COSTUME_INK.lifeguard;
        for (const s of [-1, 1]) a.line(cx + s * 3, U(46), cx, U(37), P(k.cord), 1);
        a.rect(cx - 1, U(36), 3, 2, P(k.whistle));
        a.dot(cx - 1, U(35), P("#5b616b"));
        a.rect(hx + pose.look - 1, hy + 3 + (pose.lookDown ? 1 : 0), 3, 2, P(k.zinc));
        return;
      }
      default:
        return;
    }
  }

  // ../CrankHog/src/core/avatar/extras.ts
  var P2 = (c) => hex(c);
  var C3 = {
    white: P2("#f4f4f0"),
    shade: P2("#c9d1dc"),
    ink: P2("#1b1d22"),
    gold: P2("#f2c230"),
    goldD: P2("#b8862b"),
    red: P2("#e0383b"),
    redD: P2("#a8212b"),
    orange: P2("#ff7a1a"),
    steel: P2("#d9dde3"),
    steelD: P2("#9aa3ad"),
    leather: P2("#5a3a1e"),
    wood: P2("#b07a45"),
    woodD: P2("#7a5230"),
    green: P2("#37b858"),
    cyan: P2("#5ff2ff"),
    hair: P2("#3b2518"),
    yellow: P2("#ffe27a")
  };
  var SWORDS = {
    "sword-wood": { blade: C3.wood, edge: P2("#d9a46a"), grip: P2("#e8ecf0"), pommel: C3.woodD, guard: C3.woodD, len: 4, w: 3 },
    sword: { blade: C3.steel, edge: C3.white, grip: C3.leather, pommel: C3.gold, guard: C3.goldD, len: 7, w: 3 },
    greatsword: { blade: P2("#4a4f5c"), edge: P2("#ff8a3a"), grip: C3.ink, pommel: C3.red, guard: P2("#7a1520"), len: 10, w: 4 },
    legend: { blade: P2("#e8fbff"), edge: C3.cyan, grip: P2("#2a2f3c"), pommel: C3.cyan, guard: C3.gold, len: 11, w: 4 }
  };
  function sword3(a, o, s, cx, U, t) {
    const top = [cx + s * 9, U(57)];
    const guard = [cx + s * 6, U(51)];
    const tip = [cx - s * (13 + o.len * 0.3), U(22 - o.len)];
    a.line(guard[0], guard[1], tip[0], tip[1], o.blade, o.w);
    if (o.edge) a.line(guard[0] - s, guard[1] + 2, tip[0] + s, tip[1] - 2, o.edge, 1);
    a.line(top[0], top[1], guard[0], guard[1], o.grip, 2);
    a.rect(top[0] - 1, top[1] - 2, 3, 2, o.pommel);
    a.line(guard[0] - 4, guard[1] - 2, guard[0] + 4, guard[1] + 2, o.guard, 2);
    if (o === SWORDS.greatsword)
      for (let k = 0; k < 6; k++) {
        const x = tip[0] + s * k * 1.2;
        const h = 2 + Math.floor(mhash(k, t) * 4);
        a.line(x, tip[1] - 1, x, tip[1] - 1 - h, k % 2 ? C3.yellow : C3.orange, 1);
      }
    if (o === SWORDS.legend) for (let k = 0; k < 3; k++) a.dot(tip[0] + s * (k * 3 + 2), tip[1] - k * 3 - 2, (k + Math.floor(t / 13)) % 2 ? C3.white : C3.cyan);
  }
  function drawBackExtra(a, look, cx, U, back, t = 0) {
    const k = look.back.kind;
    const s = back ? -1 : 1;
    switch (k) {
      case "none":
        return;
      case "sword-wood":
      case "sword":
      case "greatsword":
      case "legend":
        sword3(a, SWORDS[k], s, cx, U, t);
        return;
      case "twin":
        sword3(a, SWORDS.sword, 1, cx, U, t);
        sword3(a, SWORDS.sword, -1, cx, U, t);
        return;
      case "bat":
        a.line(cx + s * 11, U(62), cx - s * 3, U(42), C3.wood, 5);
        a.line(cx - s * 3, U(42), cx - s * 11, U(25), C3.wood, 3);
        a.dot(cx - s * 12, U(24), C3.woodD);
        a.line(cx + s * 9, U(60), cx + s * 4, U(52), P2("#d9a46a"), 1);
        return;
      case "baguette":
        a.line(cx + s * 10, U(60), cx - s * 12, U(24), P2("#d9a050"), 4);
        for (let i = 0; i < 4; i++) a.rect(cx + s * (8 - i * 5), U(56 - i * 9), 2, 1, P2("#f2d29b"));
        return;
      case "shell":
        a.ellipse(cx, U(36), 14, 13, P2("#4f7a3a"));
        a.ellipse(cx, U(36), 14, 13, P2("#2f4f24"), (x, y) => (x + y) % 5 === 0);
        for (const d of [-1, 1]) a.line(cx + d * 14, U(28), cx + d * 14, U(44), P2("#c9b37a"), 1);
        return;
      case "hero-cape": {
        const w = Math.round(Math.sin(t * 0.7) * 1.5);
        const cloth = P2("#5b2fa8");
        a.poly(
          [
            [cx - 11, U(47)],
            [cx + 11, U(47)],
            [cx + 18 + w, U(2)],
            [cx + 11, U(7)],
            [cx + 6 + w, U(1)],
            [cx, U(6)],
            [cx - 6 + w, U(1)],
            [cx - 11, U(7)],
            [cx - 18 + w, U(2)]
          ],
          back ? cloth : P2("#3d1d78")
        );
        if (back) {
          const y = U(32);
          a.poly(
            [
              [cx, y - 6],
              [cx + 6, y],
              [cx, y + 6],
              [cx - 6, y]
            ],
            C3.gold
          );
          a.line(cx + 2, y - 4, cx - 2, y, P2("#c8102e"), 2);
          a.line(cx - 2, y, cx + 2, y, P2("#c8102e"), 1);
          a.line(cx + 2, y, cx - 2, y + 4, P2("#c8102e"), 2);
        }
        for (const d of [-1, 1]) a.poly([[cx + d * 5, U(46)], [cx + d * 11, U(46)], [cx + d * 10, U(52)], [cx + d * 6, U(51)]], C3.gold);
        return;
      }
      case "cape": {
        const w = Math.sin(t * 0.7) * 1.5;
        a.poly(
          [
            [cx - 10, U(46)],
            [cx + 10, U(46)],
            [cx + 15 + w, U(4)],
            [cx + 5, U(6)],
            [cx - 5 + w, U(4)],
            [cx - 15, U(6)]
          ],
          back ? P2("#c8102e") : P2("#8f0b20")
        );
        return;
      }
      case "jetpack":
        for (const d of [-1, 1]) {
          a.rect(cx + d * 13 - 3, U(49), 6, 18, P2("#c9ccd1"));
          a.rect(cx + d * 13 - 3, U(42), 6, 2, C3.red);
          a.rect(cx + d * 13 - 2, U(31), 4, 2, P2("#2a2f3c"));
          for (let i = 0; i < 4; i++) a.dot(cx + d * 13 + (mhash(i, t) > 0.5 ? 1 : -1) * (i % 2), U(29 - i), i < 2 ? C3.yellow : C3.orange);
        }
        return;
      case "egg": {
        const x = cx + s * 11;
        const y = U(53);
        a.ellipse(x, y, 5, 7, P2("#efe6cf"));
        for (const [dx, dy] of [
          [-2, -3],
          [2, -1],
          [-1, 2],
          [2, 3]
        ])
          a.dot(x + dx, y + dy, P2("#5f8f4a"));
        const cracks = 1 + Math.min(4, look.back.grow ?? 0);
        for (let i = 0; i < cracks; i++) a.dot(x - 2 + i, y - 4 + i % 2 * 2 + i, P2("#6b5a3a"));
        return;
      }
      case "wings": {
        const f = Math.sin(t * 0.35) * 3;
        for (const d of [-1, 1]) {
          a.poly(
            [
              [cx + d * 6, U(46)],
              [cx + d * 26, U(64 + f)],
              [cx + d * 36, U(58 + f)],
              [cx + d * 32, U(44)],
              [cx + d * 26, U(34)],
              [cx + d * 16, U(30)]
            ],
            C3.white
          );
          for (let i = 1; i < 4; i++) a.line(cx + d * 8, U(44), cx + d * (14 + i * 6), U(36 + i * 7 + f / 2), C3.shade, 1);
        }
        return;
      }
    }
  }
  function drawHatExtra(a, look, hx, hy, t = 0) {
    const top = hy - 18;
    switch (look.hat.kind) {
      case "none":
        return;
      case "party":
        for (let y = 0; y < 16; y++) {
          const w = Math.round((16 - y) * 0.42);
          a.rect(hx - w, top - y, w * 2 + 1, 1, Math.floor(y / 3) % 2 ? C3.gold : C3.red);
        }
        a.ellipse(hx, top - 17, 2, 2, C3.white);
        return;
      case "cone":
        for (let y = 0; y < 20; y++) {
          const w = Math.round(2 + (20 - y) * 0.38);
          a.rect(hx - w, top + 1 - y, w * 2 + 1, 1, y === 7 || y === 8 || y === 13 || y === 14 ? C3.white : C3.orange);
        }
        a.rect(hx - 12, top + 1, 25, 2, P2("#c45a10"));
        return;
      case "foil":
        for (let y = 0; y < 14; y++) {
          const w = Math.round((14 - y) * 0.7);
          for (let x = -w; x <= w; x++) a.dot(hx + x, top + 1 - y, mhash(x + 30, y) < 0.33 ? P2("#f4f4f0") : mhash(x, y + 9) < 0.5 ? P2("#c9ccd1") : P2("#8a94a8"));
        }
        return;
      case "viking":
        for (const d of [-1, 1]) {
          a.line(hx + d * 10, hy - 11, hx + d * 16, hy - 15, P2("#efe6cf"), 3);
          a.line(hx + d * 16, hy - 15, hx + d * 18, hy - 24, P2("#efe6cf"), 2);
          a.dot(hx + d * 18, hy - 25, P2("#c9b37a"));
        }
        return;
      case "mullet": {
        const w = Math.round(Math.sin(t * 0.8));
        for (const d of [-1, 1]) a.poly(
          [
            [hx + d * 9, hy + 2],
            [hx + d * 13, hy + 2],
            [hx + d * (15 + w), hy + 14],
            [hx + d * 10, hy + 12]
          ],
          C3.hair
        );
        return;
      }
      case "chef":
        a.rect(hx - 9, top - 9, 19, 10, C3.white);
        a.ellipse(hx, top - 13, 12, 7, C3.white);
        a.rect(hx - 9, top - 1, 19, 2, C3.shade);
        for (const x of [-5, 0, 5]) a.dot(hx + x, top - 14, C3.shade);
        return;
      case "devil":
        for (const d of [-1, 1]) {
          a.poly(
            [
              [hx + d * 5, top + 2],
              [hx + d * 10, top + 2],
              [hx + d * 10, top - 7]
            ],
            P2("#d7263d")
          );
          a.dot(hx + d * 9, top - 3, P2("#8f0b20"));
        }
        return;
      case "top":
        a.rect(hx - 14, top, 29, 2, C3.ink);
        a.rect(hx - 9, top - 20, 19, 20, C3.ink);
        a.rect(hx - 9, top - 4, 19, 3, C3.red);
        a.rect(hx - 7, top - 19, 1, 14, P2("#3a3d44"));
        return;
      case "unicorn":
        for (let y = 0; y < 16; y++) {
          const w = Math.max(0, Math.round((16 - y) * 0.16));
          a.rect(hx - w, hy - 13 - y, w * 2 + 1, 1, y % 4 === 1 ? C3.gold : P2("#f4f1e6"));
        }
        return;
      case "wizard": {
        const f = Math.round(Math.sin(t * 0.6));
        a.rect(hx - 16, top, 33, 2, P2("#3b2a7a"));
        a.poly(
          [
            [hx - 10, top],
            [hx + 10, top],
            [hx + 4, top - 14],
            [hx - 6 + f, top - 24],
            [hx - 2, top - 12]
          ],
          P2("#3b2a7a")
        );
        a.rect(hx - 10, top - 2, 21, 1, C3.gold);
        for (const [x, y] of [
          [-3, -6],
          [3, -9],
          [-1, -14]
        ])
          a.dot(hx + x, top + y, C3.gold);
        return;
      }
      case "crown":
        a.rect(hx - 10, top - 3, 21, 4, C3.gold);
        for (const x of [-10, -5, 0, 5, 10]) a.poly(
          [
            [hx + x - 2, top - 2],
            [hx + x + 2, top - 2],
            [hx + x, top - 8]
          ],
          C3.gold
        );
        a.rect(hx - 10, top, 21, 1, C3.goldD);
        a.dot(hx, top - 2, C3.red);
        for (const d of [-1, 1]) a.dot(hx + d * 6, top - 2, P2("#2997fe"));
        return;
      case "cappuccino":
        a.rect(hx - 11, top - 1, 23, 2, P2("#e2e4e8"));
        for (let y = 0; y < 6; y++) {
          const w = 6 + Math.round(y * 0.4);
          a.rect(hx - w, top - 2 - y, w * 2 + 1, 1, y === 0 ? C3.shade : C3.white);
        }
        a.ellipse(hx, top - 8, 8, 1, P2("#f3e3c6"));
        for (const d of [-1, 1]) a.dot(hx + d * 8, top - 8, P2("#8a5a33"));
        a.ring(hx + 10, top - 4, 2, C3.shade);
        return;
      case "halo": {
        const b2 = Math.round(Math.sin(t * 0.4));
        for (let x = -11; x <= 11; x++) {
          const y = Math.round(Math.sqrt(Math.max(0, 1 - x * x / 121)) * 3);
          a.dot(hx + x, top - 8 + b2 - y, C3.yellow);
          a.dot(hx + x, top - 8 + b2 + y, C3.gold);
        }
        return;
      }
      case "duck": {
        const wob = Math.round(Math.sin(t * 0.9));
        a.ellipse(hx, top - 3, 9, 5, DUCK4.y);
        a.ellipse(hx, top, 8, 2, DUCK4.d);
        for (const d of [-1, 1]) a.ellipse(hx + d * 7, top - 3, 2, 3, DUCK4.d);
        a.ellipse(hx + wob, top - 11, 5, 5, DUCK4.y);
        a.ellipse(hx + wob, top - 9, 3, 1.5, DUCK4.o);
        for (const d of [-1, 1]) a.dot(hx + wob + d * 2, top - 13, C3.ink);
        return;
      }
      case "beanie":
        beanie(a, hx, hy, t, false);
        return;
      case "googly": {
        const roll = Math.round(Math.sin(t * 0.9) * 1.4);
        for (const d of [-1, 1]) {
          a.ellipse(hx + d * 6, top + 7, 4, 4, C3.ink);
          a.ellipse(hx + d * 6, top + 7, 3, 3, C3.white);
          a.ellipse(hx + d * 6 + roll, top + 8, 1, 1, C3.ink);
        }
        return;
      }
    }
  }
  var DUCK4 = { y: P2("#ffd23f"), d: P2("#e0a81e"), o: P2("#ec7a1c") };
  var BEANIE_STRIPES = ["#e0383b", "#f2c230", "#2456c9", "#37b858"].map(P2);
  function beanie(a, hx, hy, t, stripes) {
    const stripe = (y) => y >= hy - 7 ? -1 : Math.floor((hy - 8 - y) / 2) % BEANIE_STRIPES.length;
    a.ellipse(hx, hy - 7, 14, 12.5, P2("#1b2a4a"), (_x, y) => y <= hy - 6 && stripe(y) < 0);
    BEANIE_STRIPES.forEach((c, i) => a.ellipse(hx, hy - 7, 14, 12.5, c, (_x, y) => y <= hy - 6 && stripe(y) === i));
    if (stripes) return;
    const top = hy - 20;
    a.rect(hx - 1, top - 1, 3, 2, P2("#f2c230"));
    a.rect(hx, top - 4, 1, 3, P2("#2a2f3c"));
    const half = [14, 9, 2, 9][Math.floor(t * 0.3) % 4];
    a.rect(hx - half, top - 6, half, 2, C3.red);
    a.rect(hx + 1, top - 6, half, 2, P2("#2456c9"));
    a.rect(hx - 1, top - 6, 3, 2, P2("#f2c230"));
  }
  function drawHatOver(a, look, hx, hy, t = 0) {
    if (look.hat.kind === "beanie") beanie(a, hx, hy, t, true);
  }
  var FOAM = { foam: P2("#ffd23f"), shade: P2("#e0a81e"), print: P2("#1b2a4a") };
  function foamFinger(a, el, x, y, lean) {
    a.line(el[0], el[1], x, y, FOAM.foam, 4);
    a.rect(x - 3, y - 3, 7, 7, FOAM.foam);
    a.rect(x + 2, y - 2, 2, 5, FOAM.shade);
    const tip = [x + lean * 5, y - 17];
    a.line(x, y - 3, tip[0], tip[1], FOAM.foam, 3);
    a.rect(x - 3, y + 1, 2, 2, FOAM.shade);
    a.rect(x, y - 2, 1, 4, FOAM.print);
    a.dot(x - 1, y - 1, FOAM.print);
  }
  function drawFaceShape(a, look, hx, hy, t = 0) {
    if (look.face.kind !== "beard") return;
    const w = Math.round(Math.sin(t * 0.8));
    const L = 20 + (look.face.grow ?? 0);
    a.poly(
      [
        [hx - 9, hy + 4],
        [hx + 9, hy + 4],
        [hx + 6, hy + L * 0.6],
        [hx + w, hy + L],
        [hx - 6, hy + L * 0.6]
      ],
      P2("#eef1f5")
    );
    a.line(hx - 2, hy + 9, hx + w, hy + L - 3, C3.shade, 1);
  }
  function drawMarkerMustache(a, hx, hy) {
    const ink3 = P2("#1b1410");
    a.rect(hx - 5, hy + 4, 11, 2, ink3);
    a.rect(hx - 1, hy + 3, 3, 1, ink3);
    for (const d of [-1, 1]) {
      a.dot(hx + d * 6, hy + 3, ink3);
      a.dot(hx + d * 7, hy + 3, ink3);
      a.dot(hx + d * 7, hy + 2, ink3);
      a.dot(hx + d * 8, hy + 1, ink3);
    }
  }
  function drawFaceExtra(a, look, hx, hy, t = 0) {
    switch (look.face.kind) {
      case "handlebar":
        a.rect(hx - 5, hy + 4, 11, 2, C3.hair);
        for (const d of [-1, 1]) {
          a.dot(hx + d * 6, hy + 3, C3.hair);
          a.dot(hx + d * 7, hy + 2, C3.hair);
        }
        return;
      case "3d":
        a.rect(hx - 9, hy - 3, 19, 1, C3.white);
        for (const d of [-1, 1]) {
          a.rect(hx + d * 4 - (d < 0 ? 2 : 1), hy - 2, 4, 4, C3.white);
          a.rect(hx + d * 4 - (d < 0 ? 1 : 0), hy - 1, 2, 2, d < 0 ? C3.red : P2("#2fc4e8"));
        }
        return;
      case "monocle":
        a.ring(hx + 4, hy, 3, C3.gold);
        for (let i = 0; i < 6; i++) a.dot(hx + 7 + i % 2, hy + 3 + i * 2, C3.goldD);
        return;
      case "tape":
        a.rect(hx - 4, hy + 4, 9, 3, P2("#eee7d6"));
        a.line(hx - 4, hy + 4, hx + 4, hy + 6, P2("#cfc4ab"), 1);
        return;
      case "lasers":
        for (const d of [-1, 1]) {
          a.rect(hx + d * 4 - (d > 0 ? 1 : 0), hy - 1, 2, 3, P2("#e8231f"));
          a.dot(hx + d * 4 - (d > 0 ? 1 : 0), hy - 1, Math.floor(t / 13) % 2 === 0 ? P2("#fff6e8") : C3.red);
        }
        return;
      default:
        return;
    }
  }
  function costumeAt(j, x, o, arm3, skin = "#efb98f", back = false) {
    const X = Math.abs(x);
    switch (j.pattern) {
      case "hivis":
        if (arm3) return P2("#1e59cd");
        return o >= 30 && o <= 31 || o >= 37 && o <= 38 ? P2("#e8ecf0") : P2("#c8f02a");
      case "hawaiian": {
        const h = mhash(x + 50, o + 80);
        if (h < 0.14) return P2("#f2c230");
        if (h < 0.24) return P2("#f4f4f0");
        if (h < 0.32) return P2("#e0383b");
        if (h < 0.42) return P2("#2fa35a");
        return P2("#127f86");
      }
      case "muscles": {
        const base = P2(skin);
        const line2 = P2(darken(skin, 0.82));
        if (arm3) return o % 5 === 0 ? line2 : base;
        if (o === 39 - (X > 4 ? 1 : 0) && X < 8) return line2;
        if (x === 0 && o >= 28 && o < 39) return line2;
        if ((o === 31 || o === 34) && X <= 3) return line2;
        return base;
      }
      case "tux":
        if (arm3) return P2("#15161a");
        if (o >= 43 && X <= 2) return x === 0 ? C3.ink : P2("#c8102e");
        if (o >= 27 && X <= (o - 25) * 0.33) return x === 0 && o % 3 === 0 ? C3.ink : P2("#f4f4f0");
        return P2("#15161a");
      case "skeleton": {
        if (arm3) return P2(BONE);
        if (o === 26 && X >= 2 && X <= 7) return P2(BONE);
        if (x === 0 && o >= 30 && o <= 44) return P2(BONE);
        if (o >= 31 && o <= 43 && X >= 2 && X <= 8 - Math.max(0, 37 - o) * 0.25 && (o - X * 0.3 - 31) % 3 < 1) return P2(BONE);
        return P2(SUIT);
      }
      case "hog-rider":
        if (!arm3 && !back && (X / 6.5) ** 2 + ((o - 33) / 7.5) ** 2 < 1) return P2(BELLY);
        return mhash(x + 40, o + (arm3 ? 90 : 0)) < 0.14 ? P2(HIDE_DARK) : P2(HIDE);
      case "surcoat":
        if (arm3) return (x + o) % 2 ? P2("#b9c0c8") : P2("#6d747c");
        if (o === 26 || o === 27) return P2("#5a3a1e");
        if (X <= 9 && Math.abs(o - (32 + X * 0.9)) < 1.3) return P2("#f2c230");
        return P2("#7a1f2e");
      // the Hogbucks shop's coach outfits (core/hogbucks/coach-shop.ts; colours in COACH_INK)
      case "tracksuit": {
        const k = COACH_INK.tracksuit;
        if (arm3) return X >= 11 ? P2(k.stripe) : P2(k.base);
        if (X === 6 && o >= 27 && o <= 44) return P2(k.stripe);
        if (o <= 26 || o >= 45) return P2(k.dark);
        if (x === 0 && !back) return P2(k.zip);
        return P2(k.base);
      }
      case "toga": {
        const k = COACH_INK.toga;
        const left = back ? x > 0 : x < 0;
        if (arm3) return left ? P2(k.cloth) : P2(skin);
        const edge = (back ? -x : x) - (9 - (o - 25) * 0.75);
        if (edge > 1.2) return P2(skin);
        if (edge > -0.6) return P2(k.border);
        if (o === 30 || o === 31) return P2(k.belt);
        return (x + 40) % 3 === 0 ? P2(k.fold) : P2(k.cloth);
      }
      case "guard": {
        const k = COACH_INK.guard;
        if (arm3) return P2(skin);
        if (o >= 44) return P2(k.red);
        if (!back && o >= 37 && Math.abs(X - (o - 37) * 0.4) < 0.6) return P2(k.red);
        if (!back && (o === 35 || o === 36) && X <= 1) return P2(k.whistle);
        return P2(k.top);
      }
      case "santa": {
        const k = COACH_INK.santa;
        if (arm3) return P2(k.red);
        if (o <= 27 || o >= 45) return P2(k.fur);
        if (o === 29 || o === 30) return X <= 1 && !back ? P2(k.buckle) : P2(k.belt);
        if (X <= 1 && !back) return P2(k.fur);
        return P2(k.red);
      }
      default: {
        const shop2 = shopCostume(j);
        return shop2 ? costumeTorso(shop2, x, o, arm3, skin, back) : null;
      }
    }
  }

  // ../CrankHog/src/core/avatar/coach-face.ts
  var NIGHT11 = hex(BRAND.night);
  var WHITE = hex("#ffffff");
  var EYE = hex("#1b1d22");
  var MOUTH = hex("#7a3b2e");
  var shade4 = (c, t = 0.28) => mix(c, NIGHT11, t);
  var light = (c, t = 0.4) => mix(c, WHITE, t);
  var coachHasHair = (f) => f.hair !== "bald" && f.hair !== "none";
  function coachHead(body, f, hx, hy, rx, skin, hair2, back) {
    const under = (rim) => (_x, y) => y <= rim;
    if (f.chins && !back) body.ellipse(hx, hy + 9, 7, 3, skin);
    if (f.ears === "trumpet")
      for (const s of [-1, 1]) {
        body.rect(s < 0 ? hx - rx - 2 : hx + rx, hy - 7, 3, 3, skin);
        body.rect(s < 0 ? hx - rx - 4 : hx + rx + 2, hy - 10, 3, 3, skin);
      }
    if (f.hat === "none" || f.hat === "sweatband" || f.hat === "crown" || f.hat === "laurel") {
      if (f.hair === "buzz") body.ellipse(hx, hy - 4, rx, 8, hair2, under(hy - 8));
      else if (f.hair === "parting" || f.hair === "tidy") body.ellipse(hx, hy - 5, rx + 0.5, 8, hair2, under(hy - 6));
    }
    if (f.spikes) {
      body.poly(
        [
          [hx - 9, hy - 8],
          [hx - 7, hy - 15],
          [hx - 4, hy - 10],
          [hx - 1, hy - 17],
          [hx + 1, hy - 10],
          [hx + 4, hy - 16],
          [hx + 6, hy - 10],
          [hx + 8, hy - 14],
          [hx + 10, hy - 8]
        ],
        hex(f.spikes)
      );
    }
    const hat = hex(f.hatColour ?? "#5b616b");
    switch (f.hat) {
      case "campaign":
        body.poly(
          [
            [hx - 7, hy - 8],
            [hx - 6, hy - 16],
            [hx - 2, hy - 14],
            [hx, hy - 17],
            [hx + 2, hy - 14],
            [hx + 6, hy - 16],
            [hx + 7, hy - 8]
          ],
          hat
        );
        body.ellipse(hx, hy - 7, 15, 1.8, hat);
        return;
      case "crown":
        body.poly(
          [
            [hx - 9, hy - 8],
            [hx - 9, hy - 16],
            [hx - 5, hy - 11],
            [hx, hy - 18],
            [hx + 5, hy - 11],
            [hx + 9, hy - 16],
            [hx + 9, hy - 8]
          ],
          hat
        );
        return;
      case "safari":
        body.ellipse(hx, hy - 11, 8.5, 5.5, hat, under(hy - 7));
        body.ellipse(hx, hy - 7, 14.5, 1.8, hat);
        return;
      case "bucket":
        body.poly(
          [
            [hx - 9, hy - 6],
            [hx - 7, hy - 15],
            [hx + 7, hy - 15],
            [hx + 9, hy - 6]
          ],
          hat
        );
        body.poly(
          [
            [hx - 13, hy - 3],
            [hx - 10, hy - 7],
            [hx + 10, hy - 7],
            [hx + 13, hy - 3]
          ],
          hat
        );
        return;
      case "sweatband":
        body.rect(hx - rx, hy - 9, rx * 2 + 1, 3, hat);
        return;
      case "santa": {
        const fur = hex(f.hatTrim ?? "#f4f4f0");
        body.poly(
          [
            [hx - 10, hy - 8],
            [hx - 7, hy - 15],
            [hx - 1, hy - 19],
            [hx + 6, hy - 19],
            [hx + 12, hy - 15],
            [hx + 13, hy - 11],
            [hx + 9, hy - 13],
            [hx + 8, hy - 8]
          ],
          hat
        );
        body.rect(hx - 11, hy - 9, 23, 4, fur);
        body.ellipse(hx + 13, hy - 10, 2.5, 2.5, fur);
        return;
      }
      case "laurel":
        return;
    }
  }
  function laurel(body, hx, hy, rx, leaf, dark, back) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = hx + s * (rx - i * 2);
        const y = hy - 8 - Math.round(i * 0.6) + (back ? 1 : 0);
        body.rect(s < 0 ? x : x - 1, y, 2, 1, leaf);
        body.dot(x, y - 1, i % 2 === 0 ? dark : leaf);
      }
    }
    if (!back) body.dot(hx, hy - 11, hex("#d9a82a"));
  }
  function coachDetails(body, f, pose, hx, hy, rx, skin, hair2, neckY, back) {
    const hat = hex(f.hatColour ?? "#5b616b");
    const trim = f.hatTrim ? hex(f.hatTrim) : shade4(hat, 0.35);
    if (f.hat === "campaign") {
      body.rect(hx - 6, hy - 10, 13, 1, trim);
      body.line(hx, hy - 16, hx, hy - 12, shade4(hat, 0.3));
    } else if (f.hat === "crown") {
      body.rect(hx - 8, hy - 10, 17, 1, shade4(hat, 0.3));
      for (const dx of [-5, 0, 5]) body.dot(hx + dx, hy - 9 - (dx === 0 ? 3 : 0), trim);
      body.dot(hx - 6, hy - 13, light(hat));
    } else if (f.hat === "safari") body.rect(hx - 8, hy - 9, 17, 2, trim);
    else if (f.hat === "bucket") body.rect(hx - 8, hy - 8, 17, 1, trim);
    else if (f.hat === "sweatband") body.rect(hx - rx, hy - 8, rx * 2 + 1, 1, trim);
    else if (f.hat === "santa") body.rect(hx - 10, hy - 6, 21, 1, shade4(hex(f.hatTrim ?? "#f4f4f0"), 0.18));
    else if (f.hat === "laurel") laurel(body, hx, hy, rx, hat, trim, back);
    if (f.hair === "parting" && f.hat === "none") body.line(hx - 4, hy - 13, hx - 3, hy - 7, shade4(hair2, 0.45));
    if (f.hair === "bald" && f.hat === "none") body.rect(hx - 5, hy - 8, 2, 1, light(skin, 0.45));
    if (back) return;
    const lx = pose.look;
    const dy = pose.lookDown ? 1 : 0;
    const brow = f.hair === "bald" || f.hair === "none" ? shade4(skin, 0.45) : hair2;
    for (const s of [-1, 1]) {
      const ex = hx + s * 4 + lx - (s > 0 ? 1 : 0);
      const ey = hy - 1 + dy;
      switch (f.brows) {
        case "flat":
          body.rect(ex - (s < 0 ? 1 : 0), ey - 3, 3, 1, brow);
          break;
        case "up":
          body.rect(ex - (s < 0 ? 1 : 0), ey - 5, 3, 1, brow);
          break;
        case "one-up":
          body.rect(ex - (s < 0 ? 1 : 0), s > 0 ? ey - 5 : ey - 3, 3, 1, brow);
          break;
        case "heavy":
          body.rect(ex - (s < 0 ? 2 : 0), ey - 4, 4, 2, brow);
          break;
        case "scowl":
          body.line(ex - (s < 0 ? 1 : -2), ey - 5, ex + (s < 0 ? 2 : -1), ey - 3, brow);
          break;
      }
      const shut = pose.eyes === "closed" && f.eyes !== "none";
      switch (shut ? "closed" : f.eyes) {
        case "open":
          body.rect(ex, ey, 2, 3, EYE);
          body.dot(ex, ey, WHITE);
          break;
        case "closed":
          body.rect(ex - (s < 0 ? 1 : 0), ey + 2, 3, 1, EYE);
          body.dot(ex - (s < 0 ? 1 : 0), ey + 1, EYE);
          body.dot(ex + (s < 0 ? 1 : 2), ey + 1, EYE);
          break;
        case "half":
          body.rect(ex, ey + 1, 2, 2, EYE);
          body.rect(ex - 1, ey, 4, 1, shade4(skin, 0.35));
          break;
        case "slit":
          body.rect(ex - (s < 0 ? 1 : 0), ey + 1, 3, 1, EYE);
          break;
        case "mismatched":
          if (s < 0) {
            body.rect(ex - 1, ey - 1, 3, 4, WHITE);
            body.rect(ex, ey, 2, 2, EYE);
          } else body.rect(ex + 1, ey - 1, 1, 2, EYE);
          break;
      }
      if (f.specs) {
        const frame = hex(f.specs.frame);
        if (f.specs.shape === "round") body.ring(ex + 0.5, ey + 1, 2.5, frame);
        else {
          body.rect(ex - 2, ey - 1, 6, 1, frame);
          body.rect(ex - 2, ey + 3, 6, 1, frame);
          body.rect(ex - 2, ey - 1, 1, 5, frame);
          body.rect(ex + 3, ey - 1, 1, 5, frame);
        }
      }
    }
    if (f.specs) body.rect(hx - 1 + lx, hy, 2, 1, hex(f.specs.frame));
    const mx = hx + lx;
    const my = hy + 7 + dy;
    if (f.mouth !== "none") body.dot(hx + lx, hy + 4 + dy, shade4(skin, 0.25));
    if (f.moustache) body.rect(mx - 3, my - 2, 7, 2, hex(f.moustache));
    const mouth = f.mouth === "none" ? "none" : pose.mouth === "yawn" || pose.mouth === "open" || pose.mouth === "shout" ? pose.mouth : f.mouth;
    switch (mouth) {
      case "smile":
        body.dot(mx - 2, my - 1, MOUTH);
        body.dot(mx + 2, my - 1, MOUTH);
        body.rect(mx - 1, my, 3, 1, MOUTH);
        break;
      case "grin":
        body.rect(mx - 2, my - 1, 5, 1, MOUTH);
        body.rect(mx - 1, my, 3, 1, MOUTH);
        body.rect(mx - 1, my - 1, 3, 1, WHITE);
        break;
      case "beam":
        body.rect(mx - 3, my - 1, 7, 2, MOUTH);
        body.rect(mx - 2, my - 1, 5, 1, WHITE);
        body.rect(mx - 1, my + 1, 3, 1, MOUTH);
        break;
      case "bellow":
        body.rect(mx - 2, my - 1, 5, 3, MOUTH);
        body.rect(mx - 1, my, 3, 1, shade4(MOUTH, 0.5));
        break;
      case "smirk":
        body.rect(mx - 2, my, 3, 1, MOUTH);
        body.dot(mx + 1, my - 1, MOUTH);
        body.dot(mx + 2, my - 1, MOUTH);
        break;
      case "frown":
        body.rect(mx - 1, my - 1, 3, 1, MOUTH);
        body.dot(mx - 2, my, MOUTH);
        body.dot(mx + 2, my, MOUTH);
        break;
      case "straight":
        body.rect(mx - 2, my, 5, 1, MOUTH);
        break;
      case "scream":
        body.ellipse(mx, my + 1, 2.5, 2.5, MOUTH);
        for (const dx of [-2, 0, 2]) body.dot(mx + dx, my - 1, WHITE);
        break;
      case "snaggle":
        body.rect(mx - 3, my, 7, 1, MOUTH);
        body.dot(mx + 1, my - 1, WHITE);
        break;
      case "yawn":
        body.ellipse(mx, my, 1.4, 2, MOUTH);
        break;
      case "open":
        body.rect(mx - 1, my - 1, 3, 2, MOUTH);
        break;
      case "shout":
        body.rect(mx - 2, my - 1, 5, 4, MOUTH);
        body.rect(mx - 1, my, 3, 2, shade4(MOUTH, 0.55));
        body.rect(mx - 1, my - 1, 3, 1, WHITE);
        break;
    }
    if (f.chins) body.rect(hx - 4, hy + 10, 9, 1, shade4(skin, 0.25));
    if (f.sweat) {
      const drop = hex("#9fd0f0");
      body.rect(hx + 8, hy - 5, 2, 2, drop);
      body.dot(hx + 8, hy - 6, drop);
    }
    if (f.headset) {
      const dark = hex("#1b1d22");
      body.rect(hx - rx - 1, hy - 2, 2, 4, dark);
      body.line(hx - rx, hy + 2, mx - 4, my - 1, dark);
      body.rect(mx - 5, my - 2, 2, 2, dark);
    }
    if (f.neck) {
      const c = hex(f.neck.colour);
      if (f.neck.kind === "bowtie") {
        body.poly(
          [
            [hx - 4, neckY - 1],
            [hx, neckY + 1],
            [hx - 4, neckY + 3]
          ],
          c
        );
        body.poly(
          [
            [hx + 4, neckY - 1],
            [hx, neckY + 1],
            [hx + 4, neckY + 3]
          ],
          c
        );
        body.rect(hx - 1, neckY, 2, 2, shade4(c, 0.3));
      } else if (f.neck.kind === "tie") {
        body.rect(hx - 1, neckY, 3, 2, c);
        body.line(hx, neckY + 2, hx, neckY + 11, c, 2);
        body.dot(hx, neckY + 12, c);
      } else {
        body.poly(
          [
            [hx - 2, neckY],
            [hx + 2, neckY],
            [hx, neckY + 4]
          ],
          skin
        );
        for (const s of [-1, 1])
          body.poly(
            [
              [hx + s * 2, neckY - 1],
              [hx + s * 5, neckY - 1],
              [hx + s * 3, neckY + 3]
            ],
            c
          );
      }
    }
  }

  // ../CrankHog/src/core/avatar/figure.ts
  var AVATAR_W = 120;
  var AVATAR_H = 120;
  var GROUND = 113;
  var CX = 80;
  var NIGHT12 = hex(BRAND.night);
  var WHITE2 = hex("#ffffff");
  var EYE2 = hex("#1b1d22");
  var MOUTH2 = hex("#7a3b2e");
  var SHOE = hex("#1a2034");
  var SADDLE2 = hex("#1b1d22");
  var TAPE2 = hex("#2a2f3c");
  var TYRE2 = hex("#171b26");
  var RIM2 = hex("#3b4252");
  var DISC2 = hex("#2a2f3c");
  var HUB3 = hex("#c8cfdb");
  var STEEL5 = hex("#c9ccd1");
  var shade5 = (c, t = 0.28) => mix(c, NIGHT12, t);
  var light2 = (c, t = 0.35) => mix(c, WHITE2, t);
  function halfWidth(o, female) {
    if (female) return o <= 26 ? 9 : o <= 29 ? 8 : o <= 33 ? 7 : o <= 37 ? 8 : 9;
    return o <= 26 ? 8 : o <= 31 ? 7 : o <= 35 ? 8 : o <= 38 ? 9 : 10;
  }
  var ARMS = {
    down: { e: [1, 10], h: [2, 19] },
    rest: { e: [3, 9], h: [8, 16] },
    // swung forward mid-stride, seen face on: the hand up a little and out
    walk: { e: [2, 9], h: [4, 16] },
    hip: { e: [6, 8], h: [0, 15] },
    wave1: { e: [6, -4], h: [9, -12] },
    wave2: { e: [6, -4], h: [4, -13] },
    up: { e: [3, -9], h: [5, -18] },
    flex: { e: [8, 2], h: [7, -7] },
    watch: { e: [2, 10], h: [-7, 12] },
    chin: { e: [5, 6], h: [-4, -6] },
    mouth: { e: [5, 7], h: [-7, -8] },
    stretch: { e: [10, -1], h: [19, -3] },
    // the shop's wave styles: a dab (one arm up and out, the other bent across the face), a salute to the brow
    dabUp: { e: [8, -6], h: [16, -13] },
    dabFace: { e: [8, -9], h: [-7, -13] },
    salute: { e: [9, -8], h: [0, -17] },
    // finger guns, pointed out at whoever's looking, and the kick of one going off
    gun: { e: [6, 5], h: [12, 1] },
    gunUp: { e: [6, 4], h: [12, -4] },
    // a coach's hand signals (coach-talk.ts): hands cupped either side of the mouth, a megaphone held to it, a point out
    // at the track and the jab that goes with it, a fist pump, a clap, a beckon, the "keep it rolling" roll, arms folded
    cup: { e: [7, 4], h: [-5, -8] },
    megaphone: { e: [6, 4], h: [-1, -5] },
    point: { e: [7, -2], h: [16, -5] },
    jab: { e: [6, 0], h: [12, -3] },
    pump: { e: [4, -9], h: [3, -18] },
    pumpLow: { e: [8, 0], h: [6, -9] },
    clap: { e: [5, 9], h: [-8, 5] },
    clapOpen: { e: [6, 8], h: [-3, 3] },
    beckon: { e: [8, 2], h: [15, -3] },
    beckonIn: { e: [8, 2], h: [10, -8] },
    roll1: { e: [4, 9], h: [-5, 3] },
    roll2: { e: [4, 9], h: [-7, 9] },
    fold: { e: [2, 10], h: [-13, 8] }
  };
  var BAYER4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];
  function jerseyAt(j, x, o, arm3, skin, back = false) {
    const dressed = costumeAt(j, x, o, arm3, skin, back);
    if (dressed !== null) return dressed;
    const base = hex(j.base);
    const t = j.trim.map(hex);
    const v = (o - 25) / 21;
    const X = x + 40;
    switch (j.pattern) {
      case "band":
        return !arm3 && v > 0.5 && v < 0.78 ? t[0] : base;
      case "hoops":
        return Math.floor(o / 2) % 2 === 1 ? t[0] : base;
      case "sash":
        return !arm3 && Math.abs(x - (-9 + (1 - v) * 17)) < 1.8 ? t[0] : base;
      case "dots": {
        const row = Math.floor(o / 4);
        return o % 4 < 2 && (X + row % 2 * 2) % 4 < 2 ? t[0] : base;
      }
      case "lanes": {
        const i = 43 - o;
        return !arm3 && i >= 0 && i < 4 ? t[i] ?? base : base;
      }
      case "cuirass":
        return base;
      case "stripes":
        return X % 3 === 0 ? t[0] : base;
      case "chevron":
        return !arm3 && Math.abs(o - (34 + Math.abs(x) * 0.9)) < 1.6 ? t[0] : base;
      case "halves":
        return x >= 0 ? t[0] : base;
      // the secret rider's brainrot kit is the deep-fried fade
      case "clav":
      case "fade":
        return (BAYER4[o % 4][X % 4] + 0.5) / 16 < Math.max(0, Math.min(1, arm3 ? 0.85 : v * 1.15 - 0.05)) ? t[0] : base;
      case "checker":
        return (Math.floor(X / 3) + Math.floor(o / 3)) % 2 === 1 ? t[0] : base;
      case "flames": {
        if (arm3) return base;
        const h = 4 + 3 * Math.abs(Math.sin(x * 0.8)) + 2.5 * Math.abs(Math.sin(x * 0.33 + 1.3));
        const up = o - 25;
        return up < h - 2.5 ? t[1] ?? t[0] : up < h ? t[0] : base;
      }
      default:
        return base;
    }
  }
  function legAt(p, o, skin) {
    const base = hex(p.base);
    const socks = hex(p.socks);
    if (o <= 3) return p.pattern === "greaves" ? skin : p.shoes ? hex(p.shoes) : SHOE;
    switch (p.pattern) {
      case "tights":
        return base;
      case "warmers":
        return o >= 11 ? base : o >= 8 ? skin : socks;
      case "knickers":
        return o >= 12 ? base : socks;
      case "greaves":
        return o >= 18 ? base : skin;
      case "baggies":
        return o >= 12 ? base : o >= 8 ? skin : socks;
      case "jeans":
        return o >= 6 ? base : socks;
      default:
        return o >= 16 ? base : o >= 8 ? skin : socks;
    }
  }
  var SPRING_H = 4;
  function drawFigure(look, pose, g, opts = {}) {
    const { body, arms } = drawFigureLayers(look, pose, g, opts);
    body.paste(arms);
    return body;
  }
  function drawFigureLayers(look, pose, g, opts = {}) {
    const back = !!opts.back;
    const bobble = opts.bobble;
    const coach = bobble ? void 0 : opts.face;
    const female = look.body.sex === "female";
    const hwAt = (o) => halfWidth(o, female) + (coach?.wide ? 2 : 0);
    const skin = hex(look.body.skin);
    const hair2 = hex(look.body.hair);
    const j = look.jersey;
    const p = look.pants;
    const body = new Art(AVATAR_W, AVATAR_H);
    const arms = new Art(AVATAR_W, AVATAR_H);
    const cx = CX + pose.sway;
    const lift = pose.breath;
    const U = (o) => g - o - lift;
    const bare2 = j.pattern === "cuirass";
    const pantsBase = hex(p.base);
    const rider = coach || bobble ? null : riderOf(j);
    const shop2 = coach || bobble ? null : shopCostume(j);
    if (!back && !coach) drawBackExtra(body, look, cx, U, false);
    if (!back && shop2) drawCostumeBehind(body, look, cx, U, false, pose);
    if (j.cape) {
      const c = hex(j.cape);
      body.poly(
        [
          [cx - 9, U(45)],
          [cx + 9, U(45)],
          [cx + 13, g - 5],
          [cx + 6, g - 7],
          [cx, g - 5],
          [cx - 6, g - 7],
          [cx - 13, g - 5]
        ],
        back ? c : shade5(c, 0.35)
      );
    }
    const { hx, hy } = headAt(pose, g);
    if (female && !back && !bobble && !rider && (!coach || coachHasHair(coach))) {
      const s = pose.swing;
      body.line(hx + 8, hy - 6, hx + 13 + s, hy + 1, hair2, 4);
      body.line(hx + 13 + s, hy + 1, hx + 12 + s * 2, hy + 8, hair2, 3);
      body.dot(hx + 11 + s * 2, hy + 10, hair2);
    }
    const legW = p.pattern === "baggies" ? 7 : 5;
    for (const side of [-1, 1]) {
      const lx = cx - pose.sway + side * 4;
      const up = pose.step === side ? 2 : 0;
      const hog = rider === "hog-rider";
      for (let o = 0; o <= 24; o++) {
        const c = hog && o <= 3 ? hex(HOOF) : legAt(p, o, skin);
        const w = o <= 3 ? 6 : o > 11 || p.pattern !== "baggies" ? legW : 5;
        const x0 = o <= 3 ? side < 0 ? lx - 4 : lx - 1 : lx - Math.floor(w / 2);
        body.rect(x0, g - o - up, w, 1, c);
        body.dot(x0 + w - 1, g - o - up, shade5(c, 0.18));
      }
      for (let o = 21; o <= 24; o++) body.rect(cx - hwAt(25), g - o, hwAt(25) * 2 + 1, 1, pantsBase);
      if (p.pattern === "panel") for (let o = 16; o <= 23; o++) body.dot(lx + side * 2, g - o, hex(p.trim));
      if (p.pattern === "baggies") body.rect(side < 0 ? lx - 3 : lx + 2, g - 19, 2, 4, hex(p.trim));
      if (p.pattern === "jeans") {
        body.rect(lx - 3, g - 7, 7, 2, hex(p.trim));
        body.dot(lx + side, g - 15, shade5(pantsBase, 0.35));
      }
      if (p.pattern === "knickers")
        for (const [dx, o] of [
          [0, 6],
          [-1, 9],
          [1, 9]
        ])
          body.dot(lx + dx, g - o, hex(p.trim));
      if (p.pattern === "greaves") {
        body.rect(lx - 2, g - 13, 5, 8, hex(p.trim));
        body.rect(lx - 2, g - 13, 1, 8, light2(hex(p.trim)));
        body.rect(lx - 2, g - 3, 5, 1, hex(p.socks));
        body.rect(lx - 1, g - 1, 3, 1, hex(p.socks));
      }
      if (hog) {
        for (const [dx, o] of [
          [-1, 8],
          [1, 13],
          [-1, 17],
          [0, 21]
        ])
          body.dot(lx + dx * side, g - o - up, hex(HIDE_DARK));
        body.rect(side < 0 ? lx - 1 : lx + 1, g - 1 - up, 1, 2, light2(hex(HOOF), 0.18));
      } else if (p.pattern !== "greaves") body.rect(side < 0 ? lx - 3 : lx, g - 2, 3, 1, hex("#3a4256"));
      if (rider === "skeleton") {
        const up2 = pose.step === side ? 2 : 0;
        for (let o = 5; o <= 23; o++) if (o !== 12) body.dot(lx, g - o - up2, o > 12 ? skin : shade5(skin, 0.1));
        body.rect(lx - 1, g - 13 - up2, 3, 2, skin);
      }
    }
    for (let o = 25; o <= 46; o++) {
      const hw = hwAt(o);
      for (let x = -hw; x <= hw; x++) body.dot(cx + x, U(o), jerseyAt(j, back ? -x : x, o, false, look.body.skin, back));
      body.dot(cx + hw, U(o), shade5(body.get(cx + hw, U(o)), 0.2));
    }
    if (p.pattern === "greaves") {
      for (let o = 17; o <= 26; o++) {
        const hw = hwAt(26) + Math.round((26 - o) * 0.35);
        for (let x = -hw; x <= hw; x++) if (o > 17 || (x + 40) % 3 !== 0) body.dot(cx + x, U(o), pantsBase);
      }
    }
    if (bare2) cuirass(body, j, cx, U, back);
    if (back) {
      const hw = hwAt(28);
      for (let x = -hw + 1; x <= hw - 1; x++) body.dot(cx + x, U(30), shade5(body.get(cx + x, U(30)), 0.3));
      for (const x of [-hw + 1 + Math.round((2 * hw - 2) / 3), -hw + 1 + Math.round(2 * (2 * hw - 2) / 3)]) for (let o = 26; o <= 30; o++) body.dot(cx + x, U(o), shade5(body.get(cx + x, U(o)), 0.3));
    }
    if (j.cape && back) body.poly([[cx - 9, U(45)], [cx + 9, U(45)], [cx + 12, U(20)], [cx - 12, U(20)]], hex(j.cape));
    if (shop2) drawCostumeFront(body, look, cx, U, back, pose);
    if (rider === "hog-rider" && back) {
      for (let o = 27; o <= 46; o++) body.rect(cx - (o > 32 && o < 44 ? 1 : 0), U(o), o > 32 && o < 44 ? 3 : 1, 1, hex(HIDE_DARK));
      body.ring(cx + 1, U(23), 2, skin);
      body.dot(cx + 3, U(26), skin);
    }
    const faceRx = female ? 10 : 11;
    if (bobble) {
      const steel = hex("#9aa3b2");
      for (let i = 0; i < SPRING_H; i++) body.rect(hx - 2 + i % 2, U(47 + i), 4, 1, i % 2 ? steel : shade5(steel, 0.3));
    } else if (rider === "clav") {
      body.rect(hx - 3, U(49), 7, 4, shade5(skin, 0.22));
      if (!opts.photoHead) clavHead2(body, hx, hy, back);
    } else {
      body.rect(hx - 3, U(49), 7, 4, shade5(skin, 0.22));
      body.ellipse(hx, hy, faceRx, 11, skin);
      for (const s of [-1, 1]) body.rect(s < 0 ? hx - faceRx - 1 : hx + faceRx, hy - 1, 2, 4, shade5(skin, 0.15));
    }
    if (bobble || rider) {
    } else if (coach && !coachHasHair(coach)) {
      if (coach.hair === "bald") {
        if (back) body.ellipse(hx, hy - 1, faceRx, 8, hair2, (_x, y) => y >= hy - 3 && y <= hy + 4);
        else for (const s of [-1, 1]) body.rect(s < 0 ? hx - faceRx : hx + faceRx - 1, hy - 4, 2, 4, hair2);
      }
    } else if (back) {
      body.ellipse(hx, hy - 1, faceRx, female ? 10 : 8, hair2, (_x, y) => y <= hy + (female ? 9 : 5));
      if (female) {
        body.line(hx + pose.swing, hy - 3, hx + pose.swing * 2, hy + 14, hair2, 4);
        body.dot(hx + pose.swing * 2, hy + 16, hair2);
      }
    } else if (female) {
      for (const s of [-1, 1]) body.rect(s < 0 ? hx - faceRx - 2 : hx + faceRx - 1, hy - 5, 3, 11, hair2);
    } else {
      for (const s of [-1, 1]) body.rect(s < 0 ? hx - faceRx : hx + faceRx - 1, hy - 5, 2, 3, hair2);
    }
    if (back && !coach && !bobble) drawBackExtra(body, look, cx, U, true);
    if (bobble || rider === "clav") {
    } else if (coach) coachHead(body, coach, hx, hy, faceRx, skin, hair2, back);
    else {
      if (rider === "hog-rider") hogEars(body, hx, hy, skin);
      helmetShape(body, look.helmet, hx, hy, hair2, back, pose);
      drawHatExtra(body, look, hx, hy);
      if (shop2) drawCostumeHat(body, look, hx, hy, back, pose);
      if (!back) drawFaceShape(body, look, hx, hy);
    }
    body.outline(NIGHT12);
    if (!bare2 && !back) {
      for (let o = 37; o <= 46; o++) body.dot(cx, U(o), shade5(body.get(cx, U(o)), 0.25));
      body.rect(cx - 2, U(46), 5, 1, shade5(body.get(cx - 2, U(46)), 0.3));
    }
    if (bobble) {
      if (!back) body.poly([[hx - 3, U(46)], [hx + 3, U(46)], [hx, U(40)]], WHITE2);
      if (bobble.tie && !back) {
        const c = hex(bobble.tie.colour);
        const len = Math.round(11 * bobble.tie.length);
        body.rect(hx - 1, U(46), 3, 2, c);
        body.line(hx, U(44), hx, U(44) + len, c, 2);
        body.dot(hx, U(44) + len + 1, shade5(c, 0.2));
      }
    } else if (coach) coachDetails(body, coach, pose, hx, hy, faceRx, skin, hair2, U(46), back);
    else if (rider === "clav") {
    } else {
      if (!back) face2(body, look, pose, hx, hy);
      if (!back) drawFaceExtra(body, look, hx, hy);
      if (!back && look.mustache) drawMarkerMustache(body, hx, hy);
      if (!back && look.helmet.shape !== "crested") eyewear3(body, look.eyewear, hx, hy);
      else if (back && look.eyewear.shape === "goggles") body.rect(hx - faceRx, hy, faceRx * 2 + 1, 2, shade5(hex(look.eyewear.frame), 0.2));
      if (!costumeCoversHelmet(look)) helmetDetails2(body, look.helmet, hx, hy, back, hair2, skin);
      if (shop2) drawCostumeDetails(body, look, cx, U, hx, hy, back, pose);
      drawHatOver(body, look, hx, hy);
    }
    const mouthX = bobble ? bobble.mouthHalf : 3;
    const mouthY = bobble ? U(bobble.mouthO) : hy + 7;
    for (const side of [-1, 1]) {
      const posed = back ? side < 0 ? pose.armR : pose.armL : side < 0 ? pose.armL : pose.armR;
      const foam = look.bits.kind === "foam-finger" && !coach && !bobble && (back ? side < 0 : side > 0);
      const pose1 = foam && posed !== "wave1" && posed !== "wave2" ? "up" : posed;
      const a = bobble && pose1 === "cup" ? bobbleCup(hwAt(46), bobble, U(45) - mouthY) : ARMS[pose1];
      const hw = hwAt(46);
      const sh = [cx + side * (hw - 1), U(45)];
      const el = [sh[0] + side * a.e[0], sh[1] + a.e[1]];
      const hand = [sh[0] + side * a.h[0], sh[1] + a.h[1]];
      if (pose1 === "megaphone") megaphone(arms, hx + side * mouthX, mouthY, side);
      const arm3 = bobble ? hex(j.base) : skin;
      arms.line(sh[0], sh[1], el[0], el[1], arm3, 3);
      arms.line(el[0], el[1], hand[0], hand[1], arm3, 3);
      if (bobble) {
      } else if (bare2) {
        arms.line(el[0] + (hand[0] - el[0]) * 0.3, el[1] + (hand[1] - el[1]) * 0.3, el[0] + (hand[0] - el[0]) * 0.75, el[1] + (hand[1] - el[1]) * 0.75, hex(j.base), 3);
      } else {
        const long = shop2 !== null && LONG_SLEEVES.has(shop2);
        const sx = long ? hand[0] : sh[0] + (el[0] - sh[0]) * 0.5;
        const sy = long ? hand[1] : sh[1] + (el[1] - sh[1]) * 0.5;
        if (long) arms.line(el[0], el[1], sx, sy, WHITE2, 3);
        arms.line(sh[0], sh[1], long ? el[0] : sx, long ? el[1] : sy, WHITE2, 4);
        arms.each(
          (_x, _y, c) => c === WHITE2 >>> 0,
          (x, y) => jerseyAt(j, (back ? -1 : 1) * (x - cx), g - y - lift, true, look.body.skin, back)
        );
      }
      if (pose1 === "flex") arms.rect(Math.round(el[0] - side * 3), Math.round(el[1] - 3), 3, 2, skin);
      const hx0 = Math.round(hand[0]);
      const hy0 = Math.round(hand[1]);
      const palm = bobble ? hex(bobble.hands) : coach ? shade5(skin, 0.06) : rider === "hog-rider" ? hex(HOOF) : hex(GLOVES);
      if (foam) foamFinger(arms, el, hx0, hy0, side * (pose1 === "wave1" ? 0.7 : pose1 === "wave2" ? -0.7 : 0.2));
      else if (rider === "hog-rider") {
        arms.rect(hx0 - 1, hy0 - 1, 3, 3, palm);
        arms.rect(hx0, hy0, 1, 2, light2(palm, 0.18));
      } else if (pose1 === "cup") arms.rect(hx0 - 1, hy0 - 2, 3, 5, palm);
      else arms.rect(hx0 - 1, hy0 - 1, 3, 3, palm);
      if (pose1 === "point" || pose1 === "jab" || pose1 === "gun" || pose1 === "gunUp") arms.rect(side < 0 ? hx0 - 4 : hx0 + 2, hy0 - 1, 2, 1, bobble ? palm : skin);
      if (pose1 === "gun" || pose1 === "gunUp") arms.dot(hx0, hy0 - 2, bobble ? palm : skin);
    }
    arms.outline(NIGHT12);
    return { body, arms };
  }
  function bobbleCup(hw, b2, up) {
    const sh = hw - 1;
    return { e: [8, 2 - Math.round(up / 3)], h: [b2.mouthHalf + 1 - sh, -up] };
  }
  function megaphone(art, x, y, side) {
    const shell = hex(BRAND.board);
    const band = hex(BRAND.sprinter);
    const len = 12;
    const at2 = (d) => x + side * d;
    art.poly(
      [
        [at2(0), y - 1],
        [at2(len), y - 5],
        [at2(len), y + 5],
        [at2(0), y + 1]
      ],
      shell
    );
    for (let d = 6; d <= 7; d++) art.line(at2(d), y - 1 - Math.round(d * 4 / len), at2(d), y + 1 + Math.round(d * 4 / len), band);
    art.line(at2(len), y - 5, at2(len), y + 5, shade5(shell, 0.35));
  }
  function cuirass(body, j, cx, U, back) {
    const shadow = hex(j.trim[0] ?? "#7a5a1e");
    const shine = hex(j.trim[1] ?? "#e8c374");
    if (back) {
      for (let o = 28; o <= 44; o++) body.dot(cx, U(o), shine);
      return;
    }
    for (let x = -6; x <= 6; x++) body.dot(cx + x, U(39 - Math.round(x * x * 0.08)), shadow);
    for (let o = 29; o <= 38; o++) body.dot(cx, U(o), shadow);
    for (const o of [31, 34]) body.rect(cx - 3, U(o), 7, 1, shadow);
    body.rect(cx - 7, U(26), 15, 1, shadow);
    for (let o = 40; o <= 44; o++) body.dot(cx - 6, U(o), shine);
    body.dot(cx - 5, U(44), shine);
  }
  function headAt(pose, g) {
    return { hx: CX + pose.sway, hy: g - 60 - pose.breath + (pose.slump ? 1 : 0) };
  }
  function clavHeadBox2(hx, hy, back = false) {
    const { rows, chin } = CLAV_AVATAR;
    const w = rows[0].length;
    return { x: back ? hx + chin - (w - 1) : hx - chin, y: hy + 11 - rows.length, w, h: rows.length };
  }
  function clavHead2(body, hx, hy, back) {
    const { rows, pal, chin } = CLAV_AVATAR;
    const top = clavHeadBox2(hx, hy).y;
    const hair2 = hex(CLAV_HAIR);
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = pal[row[i]];
        if (!c) continue;
        const x = back ? hx + chin - i : hx - chin + i;
        body.dot(x, top + j, back ? j < rows.length * 0.78 ? hair2 : shade5(hex(c), 0.1) : hex(c));
      }
    });
  }
  function hogEars(body, hx, hy, skin) {
    for (const s of [-1, 1]) {
      body.poly(
        [
          [hx + s * 7, hy - 10],
          [hx + s * 14, hy - 8],
          [hx + s * 15, hy - 26]
        ],
        s < 0 ? skin : shade5(skin, 0.12)
      );
      body.poly(
        [
          [hx + s * 10, hy - 11],
          [hx + s * 13, hy - 10],
          [hx + s * 14, hy - 21]
        ],
        hex(HIDE_DARK)
      );
    }
  }
  function hogFace2(body, pose, hx, hy) {
    const lx = pose.look;
    const dy = pose.lookDown ? 1 : 0;
    for (const s of [-1, 1]) {
      const ex = hx + s * 6 + lx - (s > 0 ? 1 : 0);
      const ey = hy - 2 + dy;
      body.rect(ex - (s < 0 ? 1 : 0), ey - 2, 3, 1, hex(HIDE_DARK));
      if (pose.eyes === "open") body.rect(ex, ey, 2, 2, EYE2);
      else body.rect(ex, ey + 1, 2, 1, EYE2);
    }
    const sx = hx + lx;
    const sy = hy + 4 + dy;
    body.ellipse(sx, sy, 6.5, 5, hex(SNOUT));
    body.ellipse(sx, sy, 5, 3.8, hex(SNOUT_DISC));
    for (const s of [-1, 1]) body.rect(sx + s * 2 - (s < 0 ? 1 : 0), sy - 1, 2, 3, EYE2);
    for (const s of [-1, 1]) {
      const tx = sx + s * 7;
      body.dot(tx, sy + 4, hex(TUSK));
      body.dot(tx, sy + 3, hex(TUSK));
      body.dot(tx + s, sy + 2, hex(TUSK));
    }
    const open = pose.mouth === "open" || pose.mouth === "yawn";
    body.rect(sx - (open ? 1 : 2), sy + 6, open ? 3 : 5, open ? 2 : 1, MOUTH2);
  }
  function skull(body, pose, hx, hy) {
    const lx = pose.look;
    const dy = pose.lookDown ? 1 : 0;
    for (const s of [-1, 1]) body.ellipse(hx + s * 4 + lx - (s > 0 ? 1 : 0), hy - 1 + dy, 2.5, 2.8, EYE2);
    body.dot(hx + lx, hy + 3 + dy, EYE2);
    body.rect(hx + lx - 1, hy + 4 + dy, 3, 1, EYE2);
    const open = pose.mouth === "open" || pose.mouth === "yawn" || pose.mouth === "grin" ? 1 : 0;
    const my = hy + 6 + dy;
    body.rect(hx + lx - 4, my, 9, 1 + open, EYE2);
    for (const x of [-3, -1, 1, 3]) body.dot(hx + lx + x, my + 1 + open, EYE2);
  }
  function face2(body, look, pose, hx, hy) {
    const r = riderOf(look.jersey);
    if (r === "skeleton") return skull(body, pose, hx, hy);
    if (r === "hog-rider") return hogFace2(body, pose, hx, hy);
    const lx = pose.look;
    const dy = pose.lookDown ? 1 : 0;
    const female = look.body.sex === "female";
    const hair2 = hex(look.body.hair);
    const skin = hex(look.body.skin);
    for (const s of [-1, 1]) {
      const ex = hx + s * 4 + lx - (s > 0 ? 1 : 0);
      const ey = hy - 1 + dy;
      body.rect(ex - (s < 0 ? 1 : 0), ey - 3, 3, 1, hair2);
      if (pose.eyes === "open") {
        body.rect(ex, ey, 2, 3, EYE2);
        body.dot(ex, ey, WHITE2);
        if (female) body.dot(s < 0 ? ex - 1 : ex + 2, ey - 1, EYE2);
      } else if (pose.eyes === "half") {
        body.rect(ex, ey + 1, 2, 2, EYE2);
        body.rect(ex - 1, ey + 1, 4, 1, shade5(skin, 0.3));
      } else {
        body.rect(ex - (s < 0 ? 1 : 0), ey + 2, 3, 1, EYE2);
      }
    }
    body.dot(hx + lx, hy + 4 + dy, shade5(skin, 0.25));
    const my = hy + 7 + dy;
    const mx = hx + lx;
    switch (pose.mouth) {
      case "smile":
        body.dot(mx - 2, my - 1, MOUTH2);
        body.dot(mx + 2, my - 1, MOUTH2);
        body.rect(mx - 1, my, 3, 1, MOUTH2);
        break;
      case "grin":
        body.rect(mx - 2, my - 1, 5, 1, MOUTH2);
        body.rect(mx - 1, my, 3, 1, MOUTH2);
        body.rect(mx - 1, my - 1, 3, 1, WHITE2);
        break;
      case "open":
        body.rect(mx - 1, my - 1, 3, 2, MOUTH2);
        body.dot(mx, my, shade5(MOUTH2, 0.4));
        break;
      case "yawn":
        body.ellipse(mx, my, 1.4, 2, MOUTH2);
        body.dot(mx, my + 1, shade5(MOUTH2, 0.5));
        break;
      case "flat":
        body.rect(mx - 1, my, 3, 1, MOUTH2);
        break;
    }
  }
  function helmetShape(body, h, hx, hy, hair2, back, pose) {
    const shell = hex(h.shell);
    const trim = hex(h.trim);
    const under = (rim) => (_x, y) => y <= rim;
    switch (h.shape) {
      case "aero":
        body.ellipse(hx, hy - 7, 12, 12, shell, under(hy - 5));
        break;
      case "leather":
        body.ellipse(hx, hy - 6, 12, 10, hair2, under(hy - 5));
        break;
      case "crested":
        body.ellipse(hx, hy - 5, 13, 11, shell, under(hy - 3));
        body.ellipse(hx, hy - 20, 3.5, 6.5, hex(h.crest ?? h.trim));
        if (!back)
          for (const s of [-1, 1])
            body.poly(
              [
                [hx + s * 12, hy - 4],
                [hx + s * 8, hy - 4],
                [hx + s * 8, hy + 5],
                [hx + s * 11, hy + 4]
              ],
              shell
            );
        break;
      case "cap":
        body.ellipse(hx, hy - 6, 11.5, 8, shell, under(hy - 5));
        if (!back)
          body.poly(
            [
              [hx - 6, hy - 8],
              [hx + 6, hy - 8],
              [hx + 5, hy - 13],
              [hx - 5, hy - 13]
            ],
            trim
          );
        break;
      case "propeller": {
        body.ellipse(hx, hy - 6, 12, 9.5, shell, under(hy - 5));
        body.rect(hx - 1, hy - 18, 3, 2, trim);
        body.rect(hx, hy - 21, 1, 3, TAPE2);
        const half = [6, 3, 0, 3][pose.spin % 4];
        body.rect(hx - half, hy - 22, half * 2 + 1, 2, hex(h.crest ?? h.trim));
        break;
      }
      case "mtb":
        body.ellipse(hx, hy - 6, 13, 11, shell, under(hy - 5));
        if (!back)
          body.poly(
            [
              [hx - 12, hy - 7],
              [hx + 12, hy - 7],
              [hx + 13, hy - 4],
              [hx - 13, hy - 4]
            ],
            trim
          );
        break;
      default:
        body.ellipse(hx, hy - 6, 13, 11, shell, under(hy - 5));
    }
    if (!back && (h.shape === "road" || h.shape === "aero" || h.shape === "visor" || h.shape === "mtb" || h.shape === "leather"))
      for (const s of [-1, 1]) body.line(hx + s * 10, hy - 4, hx + s * 6, hy + 9, h.shape === "leather" ? shell : TAPE2);
  }
  function helmetDetails2(body, h, hx, hy, back, hair2, skin) {
    const shell = hex(h.shell);
    const trim = hex(h.trim);
    const vents = (ys) => {
      for (const [dx, dy] of ys) body.rect(hx + dx, hy + dy, 2, 3, shade5(shell, 0.55));
    };
    const shine = () => {
      body.rect(hx - 8, hy - 13, 2, 1, light2(shell, 0.55));
      body.rect(hx - 9, hy - 12, 1, 2, light2(shell, 0.45));
    };
    switch (h.shape) {
      case "road":
        if (h.dots) for (const [dx, dy] of [[-7, -10], [-2, -14], [3, -11], [7, -8], [-4, -7], [1, -8]]) body.rect(hx + dx, hy + dy, 2, 2, trim);
        else body.rect(hx - 1, hy - 16, 2, 11, trim);
        vents([
          [-7, -13],
          [5, -13],
          [-5, -16],
          [3, -16]
        ]);
        shine();
        return;
      case "aero":
        body.rect(hx - 11, hy - 6, 23, 1, trim);
        shine();
        return;
      case "leather":
        for (const dx of [-8, -3, 2, 7]) for (let y = hy - 16; y <= hy - 5; y++) if (body.get(hx + dx, y) === hair2 >>> 0) body.rect(hx + dx, y, 2, 1, shell);
        body.rect(hx - 11, hy - 6, 23, 1, shell);
        return;
      case "visor":
        if (!back) {
          body.poly(
            [
              [hx - 11, hy - 4],
              [hx + 11, hy - 4],
              [hx + 10, hy + 3],
              [hx - 10, hy + 3]
            ],
            trim
          );
          body.line(hx - 6, hy + 2, hx - 2, hy - 3, light2(trim, 0.5));
        }
        shine();
        return;
      case "crested":
        body.rect(hx - 12, hy - 5, 25, 1, trim);
        body.dot(hx - 6, hy - 12, hex("#e8c374"));
        body.dot(hx - 5, hy - 13, hex("#e8c374"));
        return;
      case "cap":
        body.rect(hx - 11, hy - 7, 23, 2, trim);
        return;
      case "propeller":
        body.rect(hx - 11, hy - 9, 23, 2, trim);
        return;
      case "mtb":
        vents([
          [-6, -14],
          [4, -14]
        ]);
        if (!back) {
          for (let x = hx - 9; x <= hx + 9; x++) if (body.get(x, hy - 3) === skin >>> 0) body.dot(x, hy - 3, shade5(skin, 0.3));
        }
        shine();
        return;
    }
  }
  function eyewear3(body, e, hx, hy) {
    if (e.shape === "none") return;
    const frame = hex(e.frame);
    const lens = hex(e.lens);
    const ey = hy - 1;
    switch (e.shape) {
      case "wrap":
        body.rect(hx - 11, ey - 1, 23, 1, frame);
        for (const s of [-1, 1]) {
          body.rect(s < 0 ? hx - 10 : hx + 1, ey, 10, 3, lens);
          body.rect(s < 0 ? hx - 9 : hx + 2, ey, 2, 1, light2(lens, 0.5));
        }
        body.dot(hx, ey, frame);
        return;
      case "shield":
        body.rect(hx - 11, ey - 2, 23, 1, frame);
        body.rect(hx - 11, ey - 1, 23, 4, lens);
        body.rect(hx - 10, ey + 3, 21, 1, lens);
        body.line(hx - 8, ey + 2, hx - 5, ey - 1, light2(lens, 0.5));
        return;
      case "round":
      case "goggles": {
        const r = e.shape === "round" ? 2.5 : 3;
        for (const s of [-1, 1]) {
          const ex = hx + s * 4 + (s < 0 ? 0 : -1) + 0.5;
          body.each(
            (x, y) => Math.hypot(x - ex, y - (ey + 1)) <= r - 0.3,
            (_x, _y, c) => mix(c, lens, 0.5)
          );
          body.ring(ex, ey + 1, r, frame, e.shape === "goggles" ? 2 : 1);
        }
        body.rect(hx - 1, ey + 1, 2, 1, frame);
        if (e.shape === "goggles") for (const s of [-1, 1]) body.rect(s < 0 ? hx - 12 : hx + 9, ey, 4, 2, shade5(frame, 0.2));
        return;
      }
    }
  }
  var RIDING_GROUND = 55;
  var sprites = new SpriteCache(96);
  var RIDING_AT = { x: 30, y: RIDING_GROUND + 1 };

  // ../CrankHog/src/core/avatar/side-costumes.ts
  var P3 = (c) => hex(c);
  var NIGHT13 = P3(BRAND.night);
  var EYE3 = P3("#1b1d22");
  var shade6 = (c, t = 0.25) => mix(P3(c), NIGHT13, t);
  var STILL = {
    lift: 0,
    breath: 0,
    sway: 0,
    look: 0,
    lookDown: false,
    eyes: "open",
    mouth: "smile",
    armL: "down",
    armR: "down",
    turn: 1,
    slump: false,
    swing: 0,
    spin: 0
  };
  function costumeBehindSide(a, c, cx, U, g, stride) {
    switch (c) {
      case "farmer": {
        const k = COSTUME_INK.farmer;
        a.line(cx + 6, U(12), cx - 12, U(74), P3(k.wood), 2);
        const T7 = [cx - 12, U(74)];
        a.line(T7[0] - 4, T7[1] - 1, T7[0] + 4, T7[1] + 1, P3(k.tine), 1);
        for (const o of [-4, 0, 4]) a.line(T7[0] + o, T7[1] + o * 0.25, T7[0] + o - 2, T7[1] + o * 0.25 - 7, P3(k.tine), 1);
        return;
      }
      case "banana": {
        const k = COSTUME_INK.banana;
        a.ellipse(cx, U(36), 10, 14, P3(k.peel));
        a.ellipse(cx, U(36), 10, 14, P3(k.ridge), (x) => Math.abs(x - cx) >= 9);
        a.ellipse(cx, U(21), 3, 2, P3(k.tip));
        return;
      }
      case "hotdog": {
        const k = COSTUME_INK.hotdog;
        a.ellipse(cx - 1, U(70), 9, 13, P3(k.sausage));
        a.ellipse(cx - 4, U(78), 2, 3, P3(k.sausageL));
        a.ellipse(cx, U(35), 11, 21, P3(k.bun));
        a.ellipse(cx, U(35), 11, 21, P3(k.bunL), (x, y) => x < cx - 7 && y < U(40));
        return;
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        a.poly(
          [
            [cx - 4, U(30)],
            [cx - 14, U(18)],
            [cx - 25 + stride, U(6)],
            [cx - 12, U(16)],
            [cx - 2, U(23)]
          ],
          P3(k.green)
        );
        a.line(cx - 6, U(22), cx - 22 + stride, U(8), P3(k.belly), 1);
        for (const o of [30, 36, 42])
          a.poly(
            [
              [cx - 6, U(o)],
              [cx - 6, U(o + 4)],
              [cx - 9, U(o + 2)]
            ],
            P3(k.greenD)
          );
        return;
      }
      case "astro": {
        const k = COSTUME_INK.astro;
        a.rect(cx - 13, U(48), 9, 20, P3(k.suitD));
        a.rect(cx - 12, U(46), 7, 16, P3(k.suit));
        a.line(cx - 12, U(30), cx - 18, U(18), P3(k.seam), 1);
        a.line(cx - 18, U(18), cx - 22, U(4), P3(k.seam), 1);
        a.line(cx - 22, U(4), cx - 30, g - 1, P3(k.seam), 1);
        return;
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        for (const [dx, dy] of [
          [0, 0],
          [-1, -1],
          [-2, -1],
          [-3, 0],
          [-3, 1],
          [-2, 2],
          [-1, 1]
        ])
          a.dot(cx - 7 + dx, U(25) + dy, P3(k.brownD));
        return;
      }
      default:
        return;
    }
  }
  function costumeFrontSide(a, c, cx, U) {
    switch (c) {
      case "tourist": {
        const k = COSTUME_INK.tourist;
        a.rect(cx - 6, U(28), 13, 1, P3(k.strap));
        a.rect(cx + 6, U(29), 4, 4, P3(k.bag));
        a.rect(cx + 6, U(28), 4, 1, P3(k.bagD));
        a.rect(cx + 6, U(40), 4, 5, P3(k.camera));
        a.dot(cx + 9, U(38), P3(k.lens));
        return;
      }
      case "hotdog":
        a.ellipse(cx + 3, U(35), 7, 19, P3(COSTUME_INK.hotdog.bun), (x) => x >= cx + 6);
        return;
      case "dino": {
        const k = COSTUME_INK.dino;
        a.line(cx + 5, U(39), cx + 9, U(37), P3(k.greenD), 2);
        a.dot(cx + 10, U(37), P3(k.claw));
        return;
      }
      case "jester": {
        const k = COSTUME_INK.jester;
        for (let i = -1; i <= 2; i++)
          a.poly(
            [
              [cx + i * 4 - 2, U(46)],
              [cx + i * 4 + 2, U(46)],
              [cx + i * 4 + 1, U(41)]
            ],
            P3(i % 2 ? k.gold : k.red)
          );
        return;
      }
      case "chef": {
        const k = COSTUME_INK.chef;
        a.rect(cx + 5, U(27), 4, 18, P3(k.white));
        a.rect(cx - 6, U(27), 15, 1, P3(k.whiteD));
        return;
      }
      default:
        return;
    }
  }
  function costumeHatSide(a, look, c, hx, hy) {
    if (!costumeHat(look)) return;
    switch (c) {
      case "astro": {
        const k = COSTUME_INK.astro;
        a.ellipse(hx - 1, hy - 3, 15, 16, P3(k.suit));
        a.ellipse(hx + 4, hy, 8, 10, P3(look.body.skin));
        a.ellipse(hx + 4, hy - 8, 8, 3, P3(k.visor), (_x, y) => y <= hy - 7);
        return;
      }
      case "dino": {
        const k = COSTUME_INK.dino;
        a.ellipse(hx - 1, hy - 14, 13, 9, P3(k.green), (_x, y) => y <= hy - 6);
        a.poly(
          [
            [hx - 12, hy - 9],
            [hx + 11, hy - 11],
            [hx + 18, hy - 7],
            [hx + 17, hy - 4],
            [hx - 12, hy - 4]
          ],
          P3(k.green)
        );
        a.poly(
          [
            [hx - 3, hy - 21],
            [hx - 12, hy - 19],
            [hx - 10, hy - 16]
          ],
          P3(k.greenD)
        );
        return;
      }
      case "hogsuit": {
        const k = COSTUME_INK.hogsuit;
        a.ellipse(hx - 1, hy - 9, 13, 10, P3(k.brown), (_x, y) => y <= hy - 4);
        a.poly(
          [
            [hx - 2, hy - 18],
            [hx + 6, hy - 18],
            [hx + 8, hy - 11]
          ],
          P3(k.brownD)
        );
        a.ellipse(hx + 12, hy - 9, 3, 3.5, P3(k.snout));
        return;
      }
      default:
        drawCostumeHat(a, look, hx - 1, hy, false, STILL);
    }
  }
  function costumeDetailsSide(a, look, c, cx, U, hx, hy) {
    const hat = costumeHat(look);
    switch (c) {
      case "suit": {
        const k = COSTUME_INK.suit;
        a.rect(cx + 5, U(46), 2, 2, P3(k.shirt));
        a.line(cx + 6, U(44), cx + 7, U(32), P3(k.tie), 1);
        return;
      }
      case "hotdog": {
        const k = COSTUME_INK.hotdog;
        for (let o = 27; o <= 45; o++) a.dot(cx + 6 + [0, 1, 0, -1][o % 4], U(o), P3(k.mustard));
        return;
      }
      case "dino":
        if (!hat) return;
        a.rect(hx + 4, hy - 16, 2, 2, P3(COSTUME_INK.dino.eye));
        a.dot(hx + 5, hy - 15, P3(COSTUME_INK.dino.pupil));
        for (let x = 4; x <= 16; x += 3) a.rect(hx + x, hy - 4, 2, 1, P3(COSTUME_INK.dino.teeth));
        return;
      case "hogsuit":
        if (!hat) return;
        a.rect(hx + 14, hy - 10, 1, 2, P3(COSTUME_INK.hogsuit.nostril));
        a.dot(hx + 4, hy - 15, P3(COSTUME_INK.hogsuit.nostril));
        return;
      case "astro":
        if (!hat) return;
        a.rect(hx + 1, hy - 9, 3, 1, P3(COSTUME_INK.astro.visorL));
        a.rect(cx - 6, U(47), 13, 1, P3(COSTUME_INK.astro.seam));
        return;
      case "jester":
        for (let i = -1; i <= 2; i++) a.dot(cx + i * 4 + 1, U(40), P3(COSTUME_INK.jester.bell));
        return;
      case "chef":
        if (hat) for (let x = -6; x <= 6; x += 3) a.rect(hx - 1 + x, hy - 33, 1, 13, P3(COSTUME_INK.chef.whiteD));
        return;
      case "lifeguard": {
        const k = COSTUME_INK.lifeguard;
        a.line(cx + 4, U(46), cx + 6, U(37), P3(k.cord), 1);
        a.rect(cx + 6, U(36), 2, 2, P3(k.whistle));
        a.rect(hx + 9, hy + 1, 3, 2, P3(k.zinc));
        return;
      }
      case "farmer":
        if (hat)
          for (const [x, y] of [
            [-7, -17],
            [-2, -19],
            [3, -16],
            [6, -18]
          ])
            a.dot(hx + x, hy + y, P3(COSTUME_INK.farmer.strawD));
        return;
      default:
        return;
    }
  }
  function hogEarSide(a, hx, hy, skin) {
    a.poly(
      [
        [hx - 8, hy - 12],
        [hx, hy - 12],
        [hx - 9, hy - 30]
      ],
      skin
    );
    a.poly(
      [
        [hx - 6, hy - 14],
        [hx - 2, hy - 13],
        [hx - 8, hy - 25]
      ],
      P3(HIDE_DARK)
    );
  }
  function hogSnoutSide(a, hx, hy) {
    a.ellipse(hx + 10, hy + 4, 5, 4.5, P3(SNOUT));
    a.ellipse(hx + 14, hy + 4, 1.6, 4, P3(SNOUT_DISC));
  }
  function hogFaceSide(a, hx, hy, blink) {
    a.rect(hx + 3, hy - 4, 4, 1, P3(HIDE_DARK));
    if (blink) a.rect(hx + 4, hy - 1, 2, 1, EYE3);
    else a.rect(hx + 4, hy - 2, 2, 2, EYE3);
    a.rect(hx + 14, hy + 3, 1, 2, EYE3);
    a.dot(hx + 10, hy + 9, P3(TUSK));
    a.dot(hx + 10, hy + 8, P3(TUSK));
    a.dot(hx + 11, hy + 7, P3(TUSK));
    a.rect(hx + 6, hy + 9, 3, 1, shade6(SNOUT, 0.5));
  }
  function skullSide(a, hx, hy) {
    a.ellipse(hx + 5, hy - 1, 2.5, 2.8, EYE3);
    a.rect(hx + 9, hy + 2, 1, 2, EYE3);
    a.rect(hx + 4, hy + 6, 6, 1, EYE3);
    for (const x of [5, 7, 9]) a.dot(hx + x, hy + 7, EYE3);
  }

  // ../CrankHog/src/core/avatar/side.ts
  var NIGHT14 = hex(BRAND.night);
  var WHITE3 = hex("#ffffff");
  var EYE4 = hex("#1b1d22");
  var MOUTH3 = hex("#7a3b2e");
  var GLOVE = hex("#2a2f3c");
  var SOLE = hex("#3a4256");
  var TAPE3 = hex("#2a2f3c");
  var shade7 = (c, t = 0.28) => mix(c, NIGHT14, t);
  var light3 = (c, t = 0.35) => mix(c, WHITE3, t);
  function drawsSideOn(look) {
    return riderOf(look.jersey) !== "clav";
  }
  function drawSideFigure(look, step, g) {
    const body = new Art(AVATAR_W, AVATAR_H);
    const near = new Art(AVATAR_W, AVATAR_H);
    const female = look.body.sex === "female";
    const skin = hex(look.body.skin);
    const hair2 = hex(look.body.hair);
    const j = look.jersey;
    const p = look.pants;
    const s = step.stride;
    const bob = s === 0 ? 1 : 0;
    const cx = CX;
    const U = (o) => g - o - bob;
    const hx = cx + 1;
    const hy = U(60);
    const rider = riderOf(j);
    const hog = rider === "hog-rider";
    const costume2 = shopCostume(j);
    const hairy = rider === null;
    if (j.cape) {
      const c = shade7(hex(j.cape), 0.2);
      body.poly(
        [
          [cx - 3, U(45)],
          [cx - 6, U(45)],
          [cx - 13 - s, g - 6],
          [cx - 4, g - 8]
        ],
        c
      );
    }
    if (costume2) costumeBehindSide(body, costume2, cx, U, g, s);
    arm2(body, look, cx, U, -s, true);
    leg2(body, look, cx, g, U, -s, true);
    if (female && hairy) {
      const sw = s;
      body.line(hx - 9, hy - 5, hx - 14 - sw, hy + 1, hair2, 4);
      body.line(hx - 14 - sw, hy + 1, hx - 13 - sw * 2, hy + 9, hair2, 3);
      body.dot(hx - 12 - sw * 2, hy + 11, hair2);
    }
    leg2(body, look, cx, g, U, s, false);
    for (let o = 21; o <= 24; o++) body.rect(cx - 6, U(o), 12, 1, hex(p.base));
    for (let o = 25; o <= 46; o++) {
      const front = o >= 34 && o <= 43 ? 7 : 6;
      const backX = o >= 44 ? -5 : -6;
      for (let x = backX; x <= front; x++) body.dot(cx + x, U(o), jerseyAt(j, x, o, false, look.body.skin));
      body.dot(cx + backX, U(o), shade7(body.get(cx + backX, U(o)), 0.22));
    }
    if (costume2) costumeFrontSide(body, costume2, cx, U);
    else if (hog) {
      for (let o = 27; o <= 46; o++) body.dot(cx - 5, U(o), hex(HIDE_DARK));
      body.ring(cx - 8, U(24), 2, skin);
      body.dot(cx - 10, U(27), skin);
    } else {
      for (let o = 26; o <= 30; o++) body.dot(cx - 5, U(o), shade7(body.get(cx - 5, U(o)), 0.3));
      body.rect(cx - 6, U(30), 4, 1, shade7(body.get(cx - 6, U(30)), 0.3));
    }
    body.rect(hx - 2, U(50), 5, 4, shade7(skin, 0.22));
    body.ellipse(hx, hy, 10, 11, skin);
    if (hog) hogSnoutSide(body, hx, hy);
    else body.rect(hx + 10, hy + 1, 2, 3, skin);
    if (hog) hogEarSide(body, hx, hy, skin);
    if (!hairy) {
    } else if (female) body.ellipse(hx - 3, hy, 8, 10, hair2, (x, y) => x <= hx - 2 && y <= hy + 9);
    else body.ellipse(hx - 3, hy - 2, 8, 8, hair2, (x, y) => x <= hx - 3 && y <= hy + 4);
    helmetSide(body, look.helmet, hx, hy, hair2);
    drawHatExtra(body, look, hx, hy);
    if (costume2) costumeHatSide(body, look, costume2, hx, hy);
    body.outline(NIGHT14);
    if (rider) {
      if (hog) hogFaceSide(body, hx, hy, !!step.blink);
      else skullSide(body, hx, hy);
      body.rect(hx - 3, hy - 1, 3, 4, shade7(skin, 0.18));
    } else humanFace(body, look, hx, hy, !!step.blink);
    if (costume2) costumeDetailsSide(body, look, costume2, cx, U, hx, hy);
    if (!costume2 || !costumeCoversHelmet(look)) helmetDetailsSide(body, look.helmet, hx, hy, hair2);
    if (!costume2 && !hog) body.rect(cx + 2, U(46), 5, 1, shade7(body.get(cx + 3, U(46)), 0.3));
    arm2(near, look, cx, U, s, false);
    near.outline(NIGHT14);
    body.paste(near);
    return body;
  }
  function humanFace(body, look, hx, hy, blink) {
    const female = look.body.sex === "female";
    const skin = hex(look.body.skin);
    const hair2 = hex(look.body.hair);
    const ex = hx + 5;
    const ey = hy - 1;
    body.rect(ex - 1, ey - 3, 3, 1, hair2);
    if (blink) body.rect(ex - 1, ey + 2, 3, 1, EYE4);
    else {
      body.rect(ex, ey, 2, 3, EYE4);
      body.dot(ex + 1, ey, WHITE3);
      if (female) body.dot(ex + 2, ey - 1, EYE4);
    }
    body.rect(hx - 3, hy - 1, 3, 4, shade7(skin, 0.18));
    body.dot(hx - 2, hy, shade7(skin, 0.32));
    body.dot(hx + 10, hy + 3, shade7(skin, 0.25));
    body.rect(hx + 6, hy + 7, 3, 1, MOUTH3);
    body.dot(hx + 5, hy + 6, MOUTH3);
    eyewearSide(body, look, hx, hy);
  }
  function arm2(a, look, cx, U, swing, far) {
    const skin = hex(look.body.skin);
    const dim = (c) => far ? shade7(c, 0.25) : c;
    const sh = [cx + (far ? 1 : 0), U(44)];
    const el = [sh[0] + swing * 3, sh[1] + 9];
    const hand = [sh[0] + swing * 7, sh[1] + 17 - Math.abs(swing)];
    a.line(sh[0], sh[1], el[0], el[1], dim(skin), 3);
    a.line(el[0], el[1], hand[0], hand[1], dim(skin), 3);
    const mx = sh[0] + (el[0] - sh[0]) * 0.55;
    const my = sh[1] + (el[1] - sh[1]) * 0.55;
    const costume2 = shopCostume(look.jersey);
    const sleeve = costume2 ? jerseyAt(look.jersey, 0, 40, true, look.body.skin) : hex(look.jersey.base);
    if (costume2 && LONG_SLEEVES.has(costume2)) a.line(el[0], el[1], hand[0], hand[1], dim(sleeve), 3);
    a.line(sh[0], sh[1] - 1, mx, my, dim(sleeve), 4);
    a.rect(Math.round(hand[0]) - 1, Math.round(hand[1]) - 1, 3, 3, dim(riderOf(look.jersey) === "hog-rider" ? hex(HOOF) : GLOVE));
  }
  function leg2(a, look, cx, g, U, swing, far) {
    const skin = hex(look.body.skin);
    const p = look.pants;
    const dim = (c) => far ? shade7(c, 0.22) : c;
    const hipX = cx + (far ? -1 : 0);
    const footX = hipX + swing * 6;
    const heel = swing < 0 ? 2 : 0;
    const w = p.pattern === "baggies" ? 6 : 5;
    const top = g - U(24);
    for (let o = 0; o <= top; o++) {
      const t = o / top;
      const x = Math.round(footX + (hipX - footX) * t);
      const c = dim(legAt(p, o, skin));
      if (o <= 3) continue;
      a.rect(x - Math.floor(w / 2), g - o - heel * (1 - t), w, 1, c);
      a.dot(x - Math.floor(w / 2), g - o - heel * (1 - t), shade7(c, 0.15));
      if (riderOf(look.jersey) === "skeleton" && o >= 5 && o !== 12) a.dot(x, g - o - heel * (1 - t), dim(o > 12 ? skin : shade7(skin, 0.1)));
    }
    const shoe = dim(riderOf(look.jersey) === "hog-rider" ? hex(HOOF) : legAt(p, 0, skin));
    const y = g - heel;
    a.rect(footX - 3, y - 3, 8, 3, shoe);
    a.rect(footX - 3, y, 8, 1, dim(SOLE));
    a.dot(footX + 5, y - 1, shoe);
    if (p.pattern === "panel") for (let o = 15; o <= 22; o++) a.dot(Math.round(footX + (hipX - footX) * (o / top)) + 1, g - o, dim(hex(p.trim)));
  }
  function helmetSide(a, h, hx, hy, hair2) {
    const shell = hex(h.shell);
    const trim = hex(h.trim);
    const under = (rim) => (_x, y) => y <= rim;
    switch (h.shape) {
      case "aero":
        a.ellipse(hx, hy - 7, 12, 12, shell, under(hy - 4));
        a.poly(
          [
            [hx - 6, hy - 16],
            [hx - 17, hy - 4],
            [hx - 16, hy - 2],
            [hx - 7, hy - 4]
          ],
          shell
        );
        break;
      case "leather":
        a.ellipse(hx, hy - 6, 12, 10, hair2, under(hy - 5));
        break;
      case "crested":
        a.ellipse(hx, hy - 5, 13, 11, shell, under(hy - 3));
        a.ellipse(hx - 2, hy - 17, 11, 4.5, hex(h.crest ?? h.trim), (_x, y) => y <= hy - 15);
        a.poly(
          [
            [hx + 2, hy - 4],
            [hx + 9, hy - 4],
            [hx + 8, hy + 6],
            [hx + 3, hy + 5]
          ],
          shell
        );
        break;
      case "cap":
        a.ellipse(hx - 1, hy - 6, 11, 8, shell, under(hy - 5));
        a.poly(
          [
            [hx + 7, hy - 6],
            [hx + 13, hy - 9],
            [hx + 13, hy - 11],
            [hx + 8, hy - 9]
          ],
          trim
        );
        break;
      case "propeller":
        a.ellipse(hx - 1, hy - 6, 12, 9.5, shell, under(hy - 5));
        a.rect(hx - 2, hy - 18, 3, 2, trim);
        a.rect(hx - 1, hy - 21, 1, 3, TAPE3);
        a.rect(hx - 6, hy - 22, 11, 2, hex(h.crest ?? h.trim));
        break;
      case "mtb":
        a.ellipse(hx - 1, hy - 6, 13, 11, shell, under(hy - 5));
        a.poly(
          [
            [hx + 6, hy - 9],
            [hx + 16, hy - 7],
            [hx + 15, hy - 5],
            [hx + 6, hy - 5]
          ],
          trim
        );
        break;
      default:
        a.ellipse(hx - 1, hy - 6, 13, 11, shell, under(hy - 4));
        a.rect(hx - 13, hy - 5, 4, 2, shell);
    }
  }
  function helmetDetailsSide(a, h, hx, hy, hair2) {
    const shell = hex(h.shell);
    const trim = hex(h.trim);
    const shine = () => {
      a.rect(hx + 2, hy - 15, 3, 1, light3(shell, 0.55));
      a.rect(hx + 5, hy - 14, 2, 1, light3(shell, 0.45));
    };
    switch (h.shape) {
      case "road":
      case "visor":
        if (h.dots)
          for (const [dx, dy] of [
            [-9, -9],
            [-4, -14],
            [2, -12],
            [7, -9],
            [-6, -6],
            [0, -8]
          ])
            a.rect(hx + dx, hy + dy, 2, 2, trim);
        else for (let x = hx - 11; x <= hx + 7; x++) a.dot(x, Math.round(hy - 16 + ((x - hx + 2) / 10) ** 2 * 5), trim);
        for (const dx of [-8, -3, 2]) a.rect(hx + dx, hy - 12, 3, 2, shade7(shell, 0.55));
        if (h.shape === "visor") {
          a.poly(
            [
              [hx + 4, hy - 5],
              [hx + 12, hy - 4],
              [hx + 12, hy + 3],
              [hx + 7, hy + 3]
            ],
            trim
          );
          a.line(hx + 8, hy + 1, hx + 10, hy - 3, light3(trim, 0.5));
        }
        shine();
        return;
      case "aero":
        a.line(hx + 9, hy - 6, hx - 15, hy - 3, trim);
        shine();
        return;
      case "leather":
        for (const dx of [-9, -4, 1, 6]) for (let y = hy - 16; y <= hy - 5; y++) if (a.get(hx + dx, y) === hair2 >>> 0) a.rect(hx + dx, y, 2, 1, shell);
        a.rect(hx - 11, hy - 6, 23, 1, shell);
        return;
      case "crested":
        a.rect(hx - 12, hy - 5, 23, 1, trim);
        a.dot(hx + 4, hy - 12, hex("#e8c374"));
        a.dot(hx + 5, hy - 13, hex("#e8c374"));
        return;
      case "cap":
        a.rect(hx - 11, hy - 7, 19, 2, trim);
        return;
      case "propeller":
        a.rect(hx - 12, hy - 9, 22, 2, trim);
        return;
      case "mtb":
        for (const dx of [-7, -1]) a.rect(hx + dx, hy - 13, 3, 2, shade7(shell, 0.55));
        shine();
        return;
    }
  }
  function eyewearSide(a, look, hx, hy) {
    const e = look.eyewear;
    if (e.shape === "none" || look.helmet.shape === "crested") return;
    const frame = hex(e.frame);
    const lens = hex(e.lens);
    const ey = hy - 1;
    switch (e.shape) {
      case "wrap":
      case "shield":
        a.rect(hx - 1, ey - 1, 9, 1, frame);
        a.rect(hx + 3, ey, e.shape === "shield" ? 8 : 7, e.shape === "shield" ? 4 : 3, lens);
        a.rect(hx + 5, ey, 2, 1, light3(lens, 0.5));
        return;
      case "round":
        a.line(hx - 1, ey, hx + 3, ey, frame);
        a.ring(hx + 6, ey + 1, 2.2, frame);
        a.dot(hx + 6, ey + 1, mix(a.get(hx + 6, ey + 1), lens, 0.5));
        return;
      case "goggles":
        a.rect(hx - 10, ey, 13, 2, shade7(frame, 0.2));
        a.rect(hx + 3, ey - 1, 6, 5, frame);
        a.rect(hx + 4, ey, 4, 3, lens);
        return;
    }
  }

  // ../CrankHog/src/renderer/src/features/battles/town/avatar-sprite.ts
  function townPose(dir, frame) {
    return {
      lift: 0,
      breath: 0,
      sway: frame === 1 ? -1 : frame === 3 ? 1 : 0,
      look: dir === "left" ? -1 : dir === "right" ? 1 : 0,
      lookDown: false,
      eyes: frame === 5 ? "closed" : "open",
      mouth: "smile",
      // the arms swing against the legs
      armL: frame === 3 ? "walk" : "down",
      armR: frame === 1 ? "walk" : "down",
      turn: dir === "up" ? -1 : 1,
      slump: false,
      swing: frame === 1 ? -1 : frame === 3 ? 1 : 0,
      spin: frame % 4,
      step: frame === 1 ? -1 : frame === 3 ? 1 : 0
    };
  }
  function avatarArt(look, dir, frame) {
    if ((dir === "left" || dir === "right") && drawsSideOn(look)) {
      const stride = frame === 1 ? 1 : frame === 3 ? -1 : 0;
      return { art: drawSideFigure(look, { stride, blink: frame === 5 }, GROUND), flip: dir === "left" };
    }
    return { art: drawFigure(look, townPose(dir, frame), GROUND, { back: dir === "up" }), flip: false };
  }
  function avatarSprite(look, dir, frame) {
    const { art, flip } = avatarArt(look, dir, frame);
    let x0 = art.w;
    let x1 = -1;
    let y0 = art.h;
    for (let y = 0; y < art.h; y++)
      for (let x = 0; x < art.w; x++)
        if (art.px[y * art.w + x]) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
        }
    const full = document.createElement("canvas");
    full.width = art.w;
    full.height = art.h;
    full.getContext("2d").putImageData(new ImageData(Uint8ClampedArray.from(new Uint8Array(art.px.buffer, art.px.byteOffset, art.px.byteLength)), art.w, art.h), 0, 0);
    if (x1 < 0) return full;
    const w = x1 - x0 + 1;
    const h = GROUND + 2 - y0;
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    const g = out.getContext("2d");
    g.imageSmoothingEnabled = false;
    if (flip) {
      g.translate(w, 0);
      g.scale(-1, 1);
    }
    g.drawImage(full, x0, y0, w, h, 0, 0, w, h);
    return out;
  }

  // ../CrankHog/src/renderer/src/features/battles/town/looks.ts
  var pig = (name, look) => ({
    name,
    role: "",
    hide: "#e9b0a8",
    sh: "#c88c86",
    dk: "#a06a66",
    snout: "#f2c0b8",
    shirt: "#3b6ea8",
    shirt2: "#2a5080",
    pants: "#2e3448",
    tusk: 1,
    size: 1,
    ...look
  });
  var GUESTS = [
    { shirt: "#e0383b", shirt2: "#a82a2c", hair: "short", hairC: "#2a2236" },
    { shirt: "#37b858", shirt2: "#26863e", hat: "cap", hatC: "#e8c95a", hide: "#d8a890", sh: "#b4846c", dk: "#8c624e", snout: "#e4b8a0" },
    { shirt: "#e88826", shirt2: "#b0661a", hair: "tails", hairC: "#8a4a2a", tusk: 0 },
    { shirt: "#2997fe", shirt2: "#1e6ec0", hair: "flop", hairC: "#e8d8a8", hide: "#f0d0c0", sh: "#ccac9c", dk: "#a4847c", snout: "#f8dccc" },
    { shirt: "#a26ad5", shirt2: "#7a4aa8", hat: "flat", hatC: "#3a3a44", tusk: 2, whisk: true },
    {
      shirt: "#eff4fa",
      shirt2: "#c8d0dc",
      hair: "bun",
      hairC: "#3a2a22",
      glasses: true,
      tusk: 0,
      hide: "#c89a86",
      sh: "#a47866",
      dk: "#7c5648",
      snout: "#d8ac98"
    },
    { shirt: "#24486a", shirt2: "#18324a", hair: "shag", hairC: "#7a4a2a", heavy: true, size: 1.08 },
    { shirt: "#e8c95a", shirt2: "#b89a3a", hair: "tuft", hairC: "#2a2236", freckles: true, size: 0.95 }
  ];
  var LOOKS2 = {
    ...Object.fromEntries(GUESTS.map((g, i) => [`guest.${i}`, pig("Friend", g)])),
    // the rider: CrankHog blue
    you: pig("You", {
      shirt: "#1e59cd",
      shirt2: "#163f94",
      pants: "#1a2236",
      hair: "short",
      hairC: "#5a3e2a",
      stripe: "#eff4fa",
      size: 1.02
    }),
    "tr.kit": pig("Kit", {
      hide: "#e8c0a0",
      sh: "#c49c7c",
      dk: "#9c7656",
      snout: "#f2d0b4",
      shirt: "#e88826",
      shirt2: "#b0661a",
      pants: "#3a3a44",
      hair: "tuft",
      hairC: "#7a4a2a",
      size: 0.9
    }),
    "tr.moss": pig("Moss", {
      hide: "#b89a86",
      sh: "#947662",
      dk: "#6e5444",
      snout: "#c8aa96",
      shirt: "#37b858",
      shirt2: "#26863e",
      pants: "#2e3a2e",
      tusk: 2,
      hat: "cap",
      hatC: "#26863e"
    }),
    "tr.vee": pig("Vee", {
      hide: "#eac0c4",
      sh: "#c89aa0",
      dk: "#a0747c",
      snout: "#f4ccd0",
      shirt: "#a26ad5",
      shirt2: "#7a4aa8",
      pants: "#2a2236",
      tusk: 0,
      hair: "bun",
      hairC: "#2a2236",
      glasses: true
    }),
    "tr.gus": pig("Gus", {
      hide: "#c8b4a4",
      sh: "#a8927e",
      dk: "#7e6a58",
      snout: "#d8c4b4",
      shirt: "#2997fe",
      shirt2: "#1e6ec0",
      pants: "#4a4a3a",
      tusk: 3,
      whisk: true,
      hat: "flat",
      hatC: "#4a4a3a",
      size: 1.08,
      heavy: true
    }),
    "tr.ash": pig("Ash", {
      hide: "#d8988a",
      sh: "#b4746a",
      dk: "#8a544c",
      snout: "#e4aca0",
      shirt: "#eff4fa",
      shirt2: "#c8d0dc",
      pants: "#3a3a44",
      tusk: 1,
      hair: "tails",
      hairC: "#3a2a22",
      ribbon: "#e0383b"
    }),
    "leader.yard": pig("Nell", {
      hide: "#e3c09a",
      sh: "#bf9a74",
      dk: "#9a7650",
      snout: "#eccaa8",
      shirt: "#a26ad5",
      shirt2: "#7a4aa8",
      pants: "#5a7ab0",
      tusk: 0,
      hair: "tails",
      hairC: "#a0603a",
      dungarees: "#5a7ab0",
      freckles: true,
      size: 0.92
    }),
    "leader.quay": pig("Rook", {
      hide: "#9a8a7e",
      sh: "#7a6a5e",
      dk: "#5a4c42",
      snout: "#aa9a8e",
      shirt: "#24486a",
      shirt2: "#18324a",
      pants: "#2a2a30",
      tusk: 3,
      hat: "flat",
      hatC: "#24486a",
      size: 1.1,
      heavy: true
    }),
    "leader.green": pig("Mags", {
      hide: "#e8b4a8",
      sh: "#c8908a",
      dk: "#a06c68",
      snout: "#f2c6bc",
      shirt: "#e88826",
      shirt2: "#b0661a",
      pants: "#3a2a32",
      tusk: 0,
      hair: "bun",
      hairC: "#8a4a2a",
      apron: true
    }),
    "leader.mill": pig("Otto", {
      hide: "#e0c8b8",
      sh: "#bca490",
      dk: "#948070",
      snout: "#ecd8c8",
      shirt: "#2997fe",
      shirt2: "#1e6ec0",
      pants: "#7a7266",
      tusk: 2,
      whisk: true,
      hat: "flat",
      hatC: "#c8c0b0",
      size: 1.05
    }),
    "leader.mast": pig("Iris", {
      hide: "#eac0c4",
      sh: "#c89aa0",
      dk: "#a0747c",
      snout: "#f4ccd0",
      shirt: "#a26ad5",
      shirt2: "#5a3f80",
      pants: "#1a1a26",
      tusk: 0,
      hair: "short",
      hairC: "#1a1a26",
      glasses: true,
      thin: true
    }),
    "leader.quarry": pig("Brannock", {
      hide: "#8a7464",
      sh: "#66544a",
      dk: "#4a3c34",
      snout: "#9a8474",
      shirt: "#37b858",
      shirt2: "#26863e",
      pants: "#2a2a30",
      tusk: 5,
      size: 1.2,
      heavy: true
    }),
    "leader.flats": pig("Wren", {
      hide: "#f0d8c8",
      sh: "#ccb4a4",
      dk: "#a48c7c",
      snout: "#f8e4d4",
      shirt: "#eff4fa",
      shirt2: "#c8d0dc",
      pants: "#e88826",
      tusk: 0,
      hair: "tails",
      hairC: "#e8d8a8",
      ribbon: "#e88826",
      tall: true,
      size: 1.05
    }),
    "leader.peak": pig("The Warden", {
      hide: "#a88a76",
      sh: "#7f6656",
      dk: "#5e4a3e",
      snout: "#b89a86",
      shirt: "#5d7044",
      shirt2: "#3e4b2e",
      pants: "#3a3a44",
      tusk: 4,
      whisk: true,
      brows: "#f4efe4",
      hat: "brim",
      hatC: "#3e4b2e",
      band: "#37b858",
      scarf: "#37b858",
      size: 1.15,
      tall: true
    }),
    keeper: pig("Fen", {
      hide: "#d9a06a",
      sh: "#b07a40",
      dk: "#8a5a2c",
      snout: "#e6b484",
      shirt: "#8a6a4a",
      shirt2: "#6a4e34",
      pants: "#4a4a3a",
      tusk: 1,
      apron: true,
      kerchief: "#e8c95a"
    }),
    clerk: pig("Ivy", {
      hide: "#e8b4a8",
      sh: "#c8908a",
      dk: "#a06c68",
      snout: "#f2c6bc",
      shirt: "#e0383b",
      shirt2: "#a82a2c",
      pants: "#2a2236",
      tusk: 0,
      hair: "bun",
      hairC: "#5a3e2a",
      glasses: true
    })
  };

  // ../CrankHog/src/renderer/src/features/battles/town/hub-game.ts
  var TOWN_S = 2.5;
  var S3 = TOWN_S;
  var TP2 = TILE * S3;
  var W3 = 640;
  var H3 = 360;
  var DIR_INDEX = { down: 0, left: 1, up: 2, right: 1 };
  var KEYS = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    s: "down",
    a: "left",
    d: "right",
    W: "up",
    S: "down",
    A: "left",
    D: "right",
    Enter: "act",
    " ": "act",
    z: "act",
    Z: "act"
  };
  var HubGame = class {
    constructor(canvas, onTalk, onPlace) {
      this.canvas = canvas;
      this.onTalk = onTalk;
      this.onPlace = onPlace;
      __publicField(this, "ctx");
      __publicField(this, "place");
      __publicField(this, "me");
      __publicField(this, "actors", []);
      /** People who come and go, by map: friends in the live hall. */
      __publicField(this, "guests", /* @__PURE__ */ new Map());
      __publicField(this, "held", /* @__PURE__ */ new Set());
      __publicField(this, "order", []);
      __publicField(this, "maps", /* @__PURE__ */ new Map());
      __publicField(this, "sprites", /* @__PURE__ */ new Map());
      /** Riders drawn as their own avatars: 'you', and friends by their person id (friend:<user id>). */
      __publicField(this, "looks", /* @__PURE__ */ new Map());
      __publicField(this, "paused", false);
      __publicField(this, "stopped", false);
      __publicField(this, "last", 0);
      __publicField(this, "time", 0);
      __publicField(this, "fade", 0);
      __publicField(this, "raf", 0);
      __publicField(this, "down", (e) => {
        const k = KEYS[e.key];
        if (!k || this.paused || isTyping(e)) return;
        e.preventDefault();
        if (e.repeat && k === "act") return;
        this.press(k, true);
      });
      __publicField(this, "up", (e) => {
        const k = KEYS[e.key];
        if (!k || k === "act") return;
        this.held.delete(k);
        this.order = this.order.filter((d) => d !== k);
      });
      __publicField(this, "taken", (x, y) => this.actors.some((a) => a.w.x === x && a.w.y === y || isWalking(a.w) && a.w.fromX === x && a.w.fromY === y));
      __publicField(this, "frame", (now) => {
        if (this.stopped) return;
        const dt = this.last ? Math.min(0.05, (now - this.last) / 1e3) : 0;
        this.last = now;
        this.time += dt;
        if (!this.paused) this.step(dt);
        this.draw();
        this.raf = requestAnimationFrame(this.frame);
      });
      canvas.width = W3;
      canvas.height = H3;
      this.ctx = canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.place = HUB[HUB_START.map];
      this.me = standing(HUB_START.x, HUB_START.y, HUB_START.dir);
      this.enter(HUB_START.map, HUB_START.x, HUB_START.y, HUB_START.dir);
      window.addEventListener("keydown", this.down);
      window.addEventListener("keyup", this.up);
      this.raf = requestAnimationFrame(this.frame);
    }
    destroy() {
      this.stopped = true;
      cancelAnimationFrame(this.raf);
      window.removeEventListener("keydown", this.down);
      window.removeEventListener("keyup", this.up);
    }
    /**
     * Sets who else is standing on a map (friends in the live hall). Those already there stay where they are; anyone
     * new appears on their spot, unless the rider is standing on it, when they come at the next change.
     */
    setGuests(mapId, people) {
      this.guests.set(mapId, people);
      if (this.place.map.id !== mapId) return;
      const fixed = this.actors.filter((a) => !a.p.id.startsWith("friend:"));
      const kept2 = people.flatMap((p) => {
        const had = this.actors.find((a) => a.p.id === p.id);
        if (had) return [{ ...had, p }];
        const mine = this.me.x === p.x && this.me.y === p.y || isWalking(this.me) && this.me.fromX === p.x && this.me.fromY === p.y;
        return mine ? [] : [{ p, w: standing(p.x, p.y, p.dir), next: 3 }];
      });
      this.actors = [...fixed, ...kept2];
    }
    /** Draws `key` ('you', or a friend's person id) as their own avatar in `look`; null goes back to the town's look. */
    setLook(key, look) {
      if (look) this.looks.set(key, look);
      else this.looks.delete(key);
      for (const k of [...this.sprites.keys()]) if (k.startsWith(`${key}|`)) this.sprites.delete(k);
    }
    /** Holds the town still (a bout or a panel up), or lets it go. */
    pause(on) {
      this.paused = on;
      this.held.clear();
      this.order = [];
    }
    /** The on-screen pad: a direction held or let go, or the action button. */
    press(k, down) {
      if (this.paused) return;
      if (k === "act") {
        if (down) this.act();
        return;
      }
      if (down) {
        this.held.add(k);
        this.order = [k, ...this.order.filter((d) => d !== k)];
      } else {
        this.held.delete(k);
        this.order = this.order.filter((d) => d !== k);
      }
    }
    enter(mapId, x, y, dir) {
      const place = HUB[mapId];
      if (!place) return;
      this.place = place;
      this.me = standing(x, y, dir);
      this.actors = [...place.people, ...this.guests.get(mapId) ?? []].filter((p) => p.x !== x || p.y !== y).map((p, i) => ({
        p,
        w: standing(p.x, p.y, p.dir),
        next: 2 + i * 0.7
      }));
      this.fade = 1;
      this.onPlace?.(place.map.id, place.map.name);
    }
    act() {
      if (isWalking(this.me)) return;
      const got = facing(
        { ...this.place, people: this.actors.map((q) => q.p) },
        this.me.x,
        this.me.y,
        this.me.dir,
        this.actors.map((a) => ({ id: a.p.id, x: a.w.x, y: a.w.y }))
      );
      if (got.person) {
        const a = this.actors.find((q) => q.p.id === got.person.id);
        if (a) a.w = { ...a.w, dir: opposite(this.me.dir) };
        this.onTalk({
          name: got.person.name,
          says: got.person.says,
          action: got.person.action
        });
      } else if (got.thing) this.onTalk({ name: "", says: got.thing.says, action: got.thing.action });
    }
    step(dt) {
      this.fade = Math.max(0, this.fade - dt * 3);
      const wasWalking = isWalking(this.me);
      this.me = advance(this.me, dt);
      if (wasWalking && !isWalking(this.me)) {
        const door = doorAt(this.place, this.me.x, this.me.y);
        if (door) {
          this.enter(door.to.map, door.to.x, door.to.y, door.to.dir);
          return;
        }
      }
      const dir = this.order[0];
      if (dir && !isWalking(this.me)) this.me = tryStep(this.me, dir, this.place.map, this.taken, !wasWalking);
      for (const a of this.actors) {
        a.w = advance(a.w, dt, 2);
        a.next -= dt;
        if (a.next > 0 || isWalking(a.w) || !a.p.wander) continue;
        if (Math.abs(a.w.x - this.me.x) + Math.abs(a.w.y - this.me.y) <= 3) continue;
        a.next = 1.5 + Math.random() * 3;
        const d = DIRS[Math.floor(Math.random() * 4)];
        const [nx, ny] = [a.w.x + (d === "right" ? 1 : d === "left" ? -1 : 0), a.w.y + (d === "down" ? 1 : d === "up" ? -1 : 0)];
        const home = Math.abs(nx - a.p.x) <= a.p.wander && Math.abs(ny - a.p.y) <= a.p.wander;
        const meThere = (x, y) => this.me.x === x && this.me.y === y || isWalking(this.me) && this.me.fromX === x && this.me.fromY === y;
        const others = (x, y) => meThere(x, y) || this.actors.some((o) => o !== a && o.w.x === x && o.w.y === y);
        if (home && free(this.place.map, nx, ny, others) && !doorAt(this.place, nx, ny)) a.w = tryStep(a.w, d, this.place.map, others, false);
        else a.w = { ...a.w, dir: d };
      }
    }
    spriteFor(who, dir, frame, id = who) {
      const look = this.looks.get(id);
      const key = look ? `${id}|${dir}.${frame}` : `${who}.${dir}.${frame}`;
      let s = this.sprites.get(key);
      if (!s && look) {
        s = avatarSprite(look, dir, frame);
        this.sprites.set(key, s);
      }
      if (!s) {
        const base = withGrid(S3, () => sprite(LOOKS2[who] ?? LOOKS2.you, DIR_INDEX[dir], frame));
        if (dir === "right") {
          s = document.createElement("canvas");
          s.width = base.width;
          s.height = base.height;
          const g = s.getContext("2d");
          g.translate(base.width, 0);
          g.scale(-1, 1);
          g.drawImage(base, 0, 0);
        } else s = base;
        this.sprites.set(key, s);
      }
      return s;
    }
    frameOf(w, seed) {
      if (isWalking(w)) return w.t < 0.5 ? w.steps % 2 ? 1 : 3 : 0;
      return Math.floor(this.time * 2 + seed) % 11 === 0 ? 5 : 0;
    }
    draw() {
      const g = this.ctx;
      let art = this.maps.get(this.place.map.id);
      if (!art) {
        art = drawMap(this.place.map, S3);
        this.maps.set(this.place.map.id, art);
      }
      const { w, h } = mapSize(this.place.map);
      const p = position(this.me);
      const camX = w * TP2 <= W3 ? (w * TP2 - W3) / 2 : Math.max(0, Math.min(w * TP2 - W3, p.x * TP2 + TP2 / 2 - W3 / 2));
      const camY = h * TP2 <= H3 ? (h * TP2 - H3) / 2 : Math.max(0, Math.min(h * TP2 - H3, p.y * TP2 + TP2 / 2 - H3 / 2));
      const ox = Math.round(-camX);
      const oy = Math.round(-camY);
      g.fillStyle = this.place.map.indoors ? "#0b0d14" : "#1e3a1e";
      g.fillRect(0, 0, W3, H3);
      g.drawImage(art, ox, oy);
      const who = [];
      const put = (look, wk, seed, name, id = look) => {
        const pos = position(wk);
        const s = this.spriteFor(look, wk.dir, this.frameOf(wk, seed), id);
        const x = Math.round(ox + pos.x * TP2 + TP2 / 2 - s.width / 2);
        const y = Math.round(oy + pos.y * TP2 + TP2 - s.height + 1);
        who.push({
          y: pos.y,
          draw: () => {
            g.fillStyle = "rgba(10,20,10,.3)";
            g.beginPath();
            g.ellipse(x + s.width / 2, y + s.height - 3, 14, 4, 0, 0, 7);
            g.fill();
            g.drawImage(s, x, y);
            if (name) label(g, name, x + s.width / 2, y - 3);
          }
        });
      };
      this.actors.forEach((a, i) => put(a.p.who, a.w, i * 3.1, a.p.name, a.p.id));
      put("you", this.me, 0);
      who.sort((a, b2) => a.y - b2.y).forEach((q) => q.draw());
      if (this.fade > 0) {
        g.fillStyle = `rgba(0,0,0,${this.fade})`;
        g.fillRect(0, 0, W3, H3);
      }
    }
  };
  function label(g, text, cx, top) {
    const y = Math.max(16, top);
    g.font = "700 13px Saira, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "bottom";
    const w = g.measureText(text).width + 8;
    g.fillStyle = "rgba(5,7,15,.6)";
    g.fillRect(Math.round(cx - w / 2), y - 15, Math.round(w), 15);
    g.fillStyle = "#eff4fa";
    g.fillText(text, cx, y - 1);
    g.textAlign = "left";
  }
  var opposite = (d) => d === "up" ? "down" : d === "down" ? "up" : d === "left" ? "right" : "left";
  var isTyping = (e) => {
    const t = e.target;
    return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
  };

  // ../CrankHog/src/core/battles/hub/hall.ts
  var GUEST_LOOKS = 8;
  var HALL_SPOTS = [
    [3, 4, "right"],
    [13, 4, "left"],
    [2, 8, "right"],
    [14, 8, "left"],
    [5, 5, "down"],
    [11, 5, "down"],
    [4, 8, "up"],
    [12, 8, "up"],
    [2, 4, "down"],
    [14, 4, "down"]
  ];
  function guestLook(userId) {
    let h = 0;
    for (let i = 0; i < userId.length; i++) h = h * 31 + userId.charCodeAt(i) >>> 0;
    return `guest.${h % GUEST_LOOKS}`;
  }
  function hallGuests(friends, nameOf) {
    const byId = [...friends].sort((a, b2) => a.userId.localeCompare(b2.userId));
    return byId.slice(0, HALL_SPOTS.length).map((f, i) => {
      const [x, y, dir] = HALL_SPOTS[i];
      const name = nameOf(f.userId);
      return { id: `friend:${f.userId}`, who: guestLook(f.userId), name, x, y, dir, says: `${name} is here for a bout.`, action: { k: "friend", userId: f.userId } };
    });
  }
  return __toCommonJS(town_entry_exports);
})();
