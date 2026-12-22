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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // arena-entry.ts
  var arena_entry_exports = {};
  __export(arena_entry_exports, {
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
    EMPTY_BANK_RECORD: () => EMPTY_BANK_RECORD,
    EMPTY_PEN: () => EMPTY_PEN,
    ENCOUNTER_FROM_KM: () => ENCOUNTER_FROM_KM,
    ENCOUNTER_HOURS: () => ENCOUNTER_HOURS,
    ERG_MAX_CLEAN: () => ERG_MAX_CLEAN,
    FLOOR_DRAIN_A_SECOND: () => FLOOR_DRAIN_A_SECOND,
    FLOOR_SHARE: () => FLOOR_SHARE,
    GLANCE: () => GLANCE,
    GRIT_A_ROUND: () => GRIT_A_ROUND,
    GYMS: () => GYMS,
    GYM_MAX_ROUNDS: () => GYM_MAX_ROUNDS,
    HARDEST_UNLOCK_MIN: () => HARDEST_UNLOCK_MIN,
    K: () => K2,
    KEPT_BOUTS: () => KEPT_BOUTS,
    KEPT_RIDES: () => KEPT_RIDES,
    LOOKS: () => LOOKS,
    MAX_CHARGES: () => MAX_CHARGES,
    MAX_CLEAN: () => MAX_CLEAN,
    MAX_FIGHT_ROUNDS: () => MAX_FIGHT_ROUNDS,
    MAX_GRIT: () => MAX_GRIT,
    MAX_LEVEL: () => MAX_LEVEL,
    MAX_OPEN: () => MAX_OPEN,
    MAX_ROUNDS: () => MAX_ROUNDS,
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
    isOpen: () => isOpen,
    isTired: () => isTired,
    judgeAsk: () => judgeAsk,
    keepCaught: () => keepCaught,
    leaderPets: () => leaderPets,
    letGo: () => letGo,
    levelForXp: () => levelForXp,
    levelOneShare: () => levelOneShare,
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
    replayWild: () => replayWild,
    restAfterRide: () => restAfterRide,
    samplesOf: () => samplesOf,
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
    takeWildTurn: () => takeWildTurn,
    teamProblem: () => teamProblem,
    tireForLostBouts: () => tireForLostBouts,
    tireTeam: () => tireTeam,
    turnProblem: () => turnProblem,
    wildPet: () => wildPet,
    wildTurn: () => wildTurn,
    wildTurnProblem: () => wildTurnProblem,
    xpForLevel: () => xpForLevel
  });

  // ../CrankHog/src/core/pixel-road/color.ts
  function hex(h) {
    const n = parseInt(h.slice(1), 16);
    return pack(n >> 16 & 255, n >> 8 & 255, n & 255);
  }
  function pack(r, g, b, a = 255) {
    return (a & 255) << 24 | (b & 255) << 16 | (g & 255) << 8 | r & 255;
  }
  function alpha(p) {
    return p >>> 24 & 255;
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
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x <= Math.round(xs[i + 1]); x++) this.dot(x, y, c);
      }
    }
    /** Repaints the opaque pixels `where` says, with what `paint` gives (null leaves one). */
    each(where, paint) {
      for (let y = 0; y < this.h; y++)
        for (let x = 0; x < this.w; x++) {
          const c = this.px[y * this.w + x];
          if (!alpha(c) || !where(x, y, c)) continue;
          const n = paint(x, y, c);
          if (n !== null) this.px[y * this.w + x] = n >>> 0;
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
  var SHOP_COSTUMES = ["tourist", "farmer", "suit", "banana", "hotdog", "dino", "astro", "jester", "hogsuit", "chef", "lifeguard"];
  var COACH_COSTUMES = ["tracksuit", "toga", "santa", "guard"];
  var COSTUME_PATTERNS = ["hivis", "hawaiian", "muscles", "tux", "surcoat", ...SHOP_COSTUMES, ...COACH_COSTUMES];

  // ../CrankHog/src/core/wardrobe/costumes.ts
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

  // ../CrankHog/src/core/wardrobe/riders.ts
  var DEEP = { purple: "#2b0046", violet: "#a83bff", yellow: "#fffb00", cyan: "#00ffea" };
  var BONE = "#e9e4d4";
  var SUIT = "#15161a";
  var HIDE = "#8a5a3a";
  var HIDE_DARK = "#5e3b24";
  var BELLY = "#b08560";

  // ../CrankHog/src/core/wardrobe/catalog.ts
  var FREE = { kind: "free" };
  var SPQR = { kind: "secret", id: "spqr" };
  var MOG = { kind: "secret", id: "mog" };
  var BRONZE = "#b8862b";
  var ROMAN_RED = "#a8212b";
  var GOLD = "#d4a72c";
  var CHROME = "#c9ccd1";
  var achievement = (...ids) => ({ kind: "achievement", ids });
  var item = (slot, name, label, look, unlock) => ({
    id: `${slot}.${name}`,
    slot,
    name: label,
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
  function rung(slot, name, label, look, min, blurb, more = {}) {
    return { ...item(slot, name, label, look, minutes(min)), blurb, ...more };
  }
  var extra = (slot, kind2, label, min, blurb, more = {}) => rung(slot, kind2, label, { kind: kind2 }, min, blurb, more);
  var none = (slot, label = "None") => item(slot, "none", label, { kind: "none" }, FREE);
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
  var rot = (slot, name, label, look, blurb) => ({ ...item(slot, name, label, look, MOG), blurb });
  var rotExtra = (slot, kind2, label, blurb) => rot(slot, kind2, label, { kind: kind2 }, blurb);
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
  var shopExtra = (slot, kind2, label, price, blurb) => ({
    ...item(slot, kind2, label, { kind: kind2 }, bought(price)),
    blurb
  });
  var shopBike = (name, label, look, price, blurb) => ({
    ...item("bike", name, label, { frame: name, ...look }, bought(price)),
    blurb
  });
  var shopCostume = (name, label, price, base, trim, blurb) => ({
    ...item("jersey", name, label, { pattern: name, base, trim }, bought(price)),
    blurb
  });
  var K = COSTUME_INK;
  var shopRider = (name, label, look, price, blurb) => ({ ...item("jersey", name, label, look, bought(price)), blurb });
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
    shopCostume("tourist", "Tourist", 3750, K.tourist.shirt, [K.tourist.stripe, K.tourist.hat, K.tourist.bag], "Bum bag, socks with sandals, a bucket hat and a camera."),
    shopCostume("farmer", "Farmer", 3750, K.farmer.denim, [K.farmer.shirt, K.farmer.straw, K.farmer.wood], "Dungarees, a straw hat and a pitchfork on the back."),
    shopCostume("suit", "Business casual", 3750, K.suit.jacket, [K.suit.shirt, K.suit.tie, K.suit.case], "A tie that flaps in the wind and a briefcase on the rack."),
    shopCostume("banana", "Banana suit", 2250, K.banana.peel, [K.banana.ridge, K.banana.tip, K.banana.stalk], "Full peel, the stalk sticking out of the helmet."),
    shopCostume("hotdog", "Hot dog suit", 2250, K.hotdog.sausage, [K.hotdog.bun, K.hotdog.mustard], "Bun and mustard. The mustard drips in the red line."),
    shopCostume("dino", "Inflatable dinosaur", 4500, K.dino.green, [K.dino.belly, K.dino.teeth], "The tiny arms can\u2019t reach the bars, so they flap."),
    shopCostume("astro", "Astronaut", 6e3, K.astro.suit, [K.astro.visor, K.astro.panel, K.astro.seam], "Visor, backpack, a tether trailing behind."),
    shopCostume("jester", "Jester", 3750, K.jester.red, [K.jester.gold, K.jester.green], "Bells that bob in time with your cadence."),
    shopCostume("hogsuit", "Hog costume", 4500, K.hogsuit.brown, [K.hogsuit.belly, K.hogsuit.snout], "Dress as a hog. Brown, because only Sir Loin is pink."),
    shopCostume("chef", "Chef", 3e3, K.chef.white, [K.chef.button, K.chef.trousers], "A tall hat, an apron and a whisk in the bottle cage."),
    shopCostume("lifeguard", "Lifeguard", 2700, K.lifeguard.top, [K.lifeguard.red, K.lifeguard.zinc], "Whistle, red shorts, zinc on the nose."),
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

  // ../CrankHog/src/core/wardrobe/pet-growth.ts
  var PET_FULL = 50;
  var PET_STEP = 0.06;
  function fedOf(v) {
    const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
    return Number.isFinite(n) ? Math.max(0, Math.min(PET_FULL, Math.round(n))) : 0;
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
    const W2 = w * 2;
    const out = new Uint16Array(W2 * h * 2);
    const at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : cells[y * w + x];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const p = cells[y * w + x];
        const a = at(x, y - 1);
        const b = at(x + 1, y);
        const c = at(x - 1, y);
        const d = at(x, y + 1);
        const i = y * 2 * W2 + x * 2;
        out[i] = c === a && c !== d && a !== b ? a : p;
        out[i + 1] = a === b && a !== c && b !== d ? b : p;
        out[i + W2] = d === c && d !== b && c !== a ? c : p;
        out[i + W2 + 1] = b === d && b !== a && d !== c ? d : p;
      }
    return { w: W2, h: h * 2, cells: out };
  }
  var kept = /* @__PURE__ */ new WeakMap();
  function doubled(rows, n) {
    let list = kept.get(rows);
    if (!list) {
      list = [gridOf(rows)];
      kept.set(rows, list);
    }
    while (list.length <= n) list.push(scale2x(list[list.length - 1]));
    return list[n];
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
      const n = this.w * this.h;
      this.layers = { back: new Uint32Array(n), backfx: new Uint32Array(n), front: new Uint32Array(n), fx: new Uint32Array(n), pet: new Uint32Array(n), petfx: new Uint32Array(n) };
      this.drawn = { back: empty(), backfx: empty(), front: empty(), fx: empty(), pet: empty(), petfx: empty() };
      this.cur = this.layers.front;
      this.box = this.drawn.front;
    }
    /** Clears what was drawn last time, and sets the road's tilt (radians, nose up negative) and the rider's bob. */
    reset(tilt = 0, bob = 0) {
      for (const l of LAYERS) {
        const b = this.drawn[l];
        if (b.x1 >= b.x0) for (let y = b.y0; y <= b.y1; y++) this.layers[l].fill(0, y * this.w + b.x0, y * this.w + b.x1 + 1);
        Object.assign(b, empty());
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
    back(px, py) {
      const x = px - this.ox;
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
      const R = Math.ceil(r);
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + y * y <= r * r + 0.3) this.put(x0 + x, y0 + y, v);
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
      const P = pts.map((p) => this.at(p[0], p[1]));
      const ys = P.map((p) => p[1]);
      const flat = typeof c === "function" ? null : ink(c);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        const yc = y + 0.5;
        const xs = [];
        for (let i = 0; i < P.length; i++) {
          const [x0, y0] = P[i];
          const [x1, y1] = P[(i + 1) % P.length];
          if (y0 <= yc && yc < y1 || y1 <= yc && yc < y0) xs.push(x0 + (yc - y0) / (y1 - y0) * (x1 - x0));
        }
        xs.sort((a, b) => a - b);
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
      const R = Math.ceil(r);
      for (let y = -R; y <= R; y++)
        for (let x = -R; x <= R; x++) {
          const d = Math.hypot(x, y);
          if (d <= r) this.soft(cx + x, cy + y, c, a * (1 - d / r) * (1 - d / r));
        }
    }
    /** A stroke along a path, `th0` thick at the start to `th1` at the end. */
    taper(pts, c, th0, th1) {
      const P = pts.map((p) => this.at(p[0], p[1]));
      const v = ink(c);
      for (let i = 1; i < P.length; i++) {
        const [x0, y0] = P[i - 1];
        const [x1, y1] = P[i];
        const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
        for (let k = 0; k <= n; k++) {
          const s = (i - 1 + k / n) / (P.length - 1);
          const r = Math.max(0.4, (th0 + (th1 - th0) * s) / 2);
          const cx = Math.round(x0 + (x1 - x0) * k / n);
          const cy = Math.round(y0 + (y1 - y0) * k / n);
          const R = Math.ceil(r);
          for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + y * y <= r * r + 0.3) this.put(cx + x, cy + y, v);
        }
      }
    }
    /**
     * Pixel art from rows of characters: (x, y) is where the art's (ax, ay) lands, '.' is clear, and `pal` names each
     * character's colour. Square to the screen; `flip` mirrors it; `k` draws each of its pixels k across (the avatar's
     * pets are twice the road's size), and `smooth` (or a `k` that isn't whole) smooths it up to that size instead.
     */
    art(rows, pal, x, y, ax, ay, flip = false, k = 1, smooth = false) {
      const [X, Y] = this.at(x, y);
      const x0 = Math.round(X);
      const y0 = Math.round(Y);
      if (this.turned && !this.attached) flip = !flip;
      if (smooth && k !== 1 || !Number.isInteger(k)) {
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
          const px = x0 + (flip ? ax - i : i - ax) * k;
          const py = y0 + (j - ay) * k;
          for (let dy = 0; dy < k; dy++) for (let dx = 0; dx < k; dx++) this.put(px + dx, py + dy, v);
        }
      }
    }
    /**
     * `art` at any size `k`, smoothed (smooth.ts): doubled by Scale2x until it's at least that big, then sampled down to it,
     * so a pet four times its size has rounder edges rather than bigger blocks. The same box as `art` would fill.
     */
    smoothArt(rows, pal, X, Y, ax, ay, flip, k) {
      const n = doublingsFor(k);
      const g = doubled(rows, n);
      const f = 2 ** n / k;
      const cols = g.w / 2 ** n;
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
      const ty1 = Math.round(top + g.h / 2 ** n * k);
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
      const px = this.layers[l];
      for (const r of rects) {
        const x0 = Math.max(0, Math.floor(r.x - X + this.ox));
        const y0 = Math.max(0, Math.floor(r.y - Y + this.oy));
        const x1 = Math.min(this.w, Math.ceil(r.x + r.w - X + this.ox));
        const y1 = Math.min(this.h, Math.ceil(r.y + r.h - Y + this.oy));
        for (let y = y0; y < y1; y++) px.fill(0, y * this.w + x0, Math.max(y * this.w + x0, y * this.w + x1));
      }
    }
    /** The Night outline round every solid shape on the outlined layers. */
    outline() {
      for (const l of OUTLINED) {
        const b = this.drawn[l];
        if (b.x1 < b.x0) continue;
        const px = this.layers[l];
        const x0 = Math.max(0, b.x0 - 1);
        const x1 = Math.min(this.w - 1, b.x1 + 1);
        const y0 = Math.max(0, b.y0 - 1);
        const y1 = Math.min(this.h - 1, b.y1 + 1);
        const src = px.slice(y0 * this.w, (y1 + 1) * this.w);
        const solid = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && (src[(y - y0) * this.w + x] ?? 0) >>> 24 === 255;
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            if ((src[(y - y0) * this.w + x] ?? 0) !== 0) continue;
            if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) px[y * this.w + x] = NIGHT;
          }
        Object.assign(b, { x0, y0, x1, y1 });
      }
    }
  };
  var SMOOTH_INKS = /* @__PURE__ */ new WeakMap();
  var empty = () => ({ x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
  function grow(b, x, y) {
    if (x < b.x0) b.x0 = x;
    if (x > b.x1) b.x1 = x;
    if (y < b.y0) b.y0 = y;
    if (y > b.y1) b.y1 = y;
  }
  function mhash(a, b) {
    let h = a * 374761393 + b * 668265263 | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  var lerp = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
  var rad = (d) => d * Math.PI / 180;
  function bez(p0, p1, p2, n) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const s = i / n;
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
    const W2 = [Aa[0] + L * Math.cos(t0), Aa[1] + L * Math.sin(t0)];
    const E = [Aa[0] + 0.52 * L * Math.cos(t0 + 0.42), Aa[1] + 0.52 * L * Math.sin(t0 + 0.42)];
    const pts = [Aa, E, W2];
    const k = opts.scallops ?? 3;
    const qs = [];
    for (let i = 1; i <= k; i++) {
      const mid = lerp(W2, R0, (i - 0.5) / k);
      const q = lerp(W2, R0, i / k);
      pts.push(lerp(mid, Aa, opts.feather ? 0.08 : 0.28));
      pts.push(q);
      qs.push(q);
    }
    g.poly(pts, mem);
    if (bone) {
      g.line(Aa[0], Aa[1], E[0], E[1], bone, th);
      g.line(E[0], E[1], W2[0], W2[1], bone, 1);
      for (const q of qs.slice(0, -1)) g.line(E[0], E[1], q[0], q[1], bone, 1);
    }
    return { W: W2, E };
  }
  var DRAGON = { body: "#2f9e5a", dark: "#1d6b3f", belly: "#f2e27a", wing: "#58c27f", far: "#24744a", farB: "#174f32", horn: "#f4f1e6", eye: "#f2c230" };
  var ELDER = { body: "#d4a72c", dark: "#8a6a1e", belly: "#f4f1e6", wing: "#e8c374", far: "#a8822a", farB: "#6e5416", horn: "#fff8e0", eye: "#e0383b" };
  function dragon2(g, cx, cy, s, P, t, o = {}) {
    const S = (x, y) => [cx + x * s, cy + y * s];
    const f = o.flap ?? Math.sin(t * (o.speed ?? 0.6));
    const L = 13 * s * (o.wingK ?? 1);
    g.use("back");
    wing(g, S(1.2, -3.2), S(-5, -2.4), L * 0.96, f, P.far, P.farB, 1, { dth: -0.12 });
    g.use("front");
    const w = Math.sin(t * 0.35) * 1.4;
    const tail = bez(S(-5, 0.4), S(-11, 3 + w), S(-17, -1.5 - w), 14);
    g.taper(tail, P.body, 2.8 * s, 0.9 * s);
    const e = tail[tail.length - 1];
    g.poly(
      [
        [e[0] + 0.6 * s, e[1] - 0.2 * s],
        [e[0] - 1.8 * s, e[1] - 1.9 * s],
        [e[0] - 3 * s, e[1] + 0.2 * s],
        [e[0] - 1.4 * s, e[1] + 1.7 * s]
      ],
      P.dark
    );
    const legs = (a, b, th) => g.line(a[0], a[1], b[0], b[1], P.dark, th);
    if (o.walk) {
      const st = [0, 1, 2, 1][t % 4];
      legs(S(4, 2), S(4.6 + st * 0.5, 4.8), Math.max(1, Math.round(s)));
      legs(S(-3.5, 2), S(-3.2 - st * 0.5, 4.8), Math.max(1, Math.round(s)));
    } else {
      legs(S(4, 2), S(2.4, 4.3), Math.max(1, Math.round(s * 1.2)));
      legs(S(-3.6, 2), S(-6.2, 3.6), Math.max(1, Math.round(s * 1.2)));
    }
    g.ell(cx, cy, 7 * s, 3.3 * s, P.body);
    g.ell(cx + 0.8 * s, cy + 1.5 * s, 5.2 * s, 1.5 * s, P.belly);
    g.taper(bez(S(4.5, -1), S(9.5, -1.6), S(10.8, -6.2), 10), P.body, 3.2 * s, 2.4 * s);
    g.ell(...S(12, -7), 2.7 * s, 2 * s, P.body);
    g.ell(...S(14.8, -6.4), 2.3 * s, 1.3 * s, P.body);
    const ht = Math.max(1, Math.round(s * 0.9));
    g.line(...S(10.6, -8.3), ...S(7.8, -10.9), P.horn, ht);
    g.line(...S(11.8, -8.8), ...S(9.8, -11.6), P.horn, ht);
    if (s >= 1)
      for (let i = 0; i < 5; i++) {
        const p = S(-4 + i * 2.4, -3.2 - Math.sin(i / 4 * Math.PI) * 0.4);
        g.poly(
          [
            [p[0] - 0.9 * s, p[1] + 0.4],
            [p[0], p[1] - 1.5 * s],
            [p[0] + 0.9 * s, p[1] + 0.4]
          ],
          P.dark
        );
      }
    wing(g, S(2, -2.8), S(-4.2, -1.6), L, f, P.wing, P.dark, Math.max(1, Math.round(s)));
    g.use("fx");
    g.dot(...S(12.8, -7.7), P.eye);
    if (s >= 1.1) g.dot(...S(12.8 + 1 / s, -7.7), P.eye);
    g.dot(...S(16.5, -7), P.dark);
    g.line(...S(13.6, -5.7), ...S(16.6, -5.6), P.dark, 1);
    if (o.shell) {
      g.use("front");
      g.art(["w.w.w", "wwwww"], { w: C.white }, ...S(12, -9.6), 2, 1);
    }
    if (o.fire) breath(g, S(17, -6.2), s, t, o.fire);
    if (o.smoke) puff(g, S(17, -6.4), t);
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
    const room = walks ? y - GROW.sky : GROW.ground - GROW.sky;
    if ((above + (walks ? 0 : down)) * size > room) size = Math.max(1, room / (above + (walks ? 0 : down)));
    GROW.size = size;
    const at = walks ? y : Math.max(Math.min(y, GROW.ground - down * size), Math.min(GROW.sky + above * size, GROW.ground - down * size));
    const pen = GROW.pen;
    if (pen) {
      pen.offY = Math.max(pen.offY, Math.min(0, GROW.sky - (at - above * size)));
      POSE.dy = pen.offY;
    }
    return { size, y: at };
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
    const grown = GROW.size !== 1;
    k *= GROW.size;
    g.art(upside ? upsideDown(rows) : rows, pal, x, y, ax, ay, false, k, grown);
    if (!mark) return;
    const head = HEADS.get(rows);
    if (!head) return;
    const turned = g.turned;
    let hy = y + (head[1] - ay) * k;
    if (upside) hy = 2 * (y - ay * k) + rows.length * k - hy;
    setMark(x + (turned ? -1 : 1) * (head[0] - ax) * k, hy, x, y, k, upside, turned);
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
  function onHead(g, a, k, lift, smooth) {
    const ax = Math.floor(a.rows[0].length / 2);
    g.use("front");
    if (PET_MARK.upside) g.art(upsideDown(a.rows), a.pal, PET_MARK.hx, PET_MARK.hy + lift, ax, 0, false, k, smooth);
    else g.art(a.rows, a.pal, PET_MARK.hx, PET_MARK.hy - lift, ax, a.rows.length, false, k, smooth);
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
  var F2 = (t, n = 2) => Math.floor(t / n) % 2;
  var UFO_GOLD = { ...PAL.ufo, y: C.gold };
  var UFO_PALE = { ...PAL.ufo, y: "#fff3b0" };
  function dragonAt(g, x, y, s, P, t, o) {
    const fit = fitFlyer(y, 15 * s, 5 * s, s * 0.9);
    const X = grownX(x, 12.3 * s * fit.size, fit.size);
    dragon2(g, X, fit.y, s * fit.size, P, t, o);
    markDragon(X, fit.y, s * fit.size);
  }
  function phoenix(g, x, y, s0, t) {
    const fit = fitFlyer(y, 18 * s0, 8 * s0, s0);
    const s = s0 * fit.size;
    const cx = grownX(x, 5.4 * s, fit.size);
    const cy = fit.y;
    const f = Math.sin(t * 0.55);
    const S = (x2, y2) => [cx + x2 * s, cy + y2 * s];
    g.use("backfx");
    g.glow(cx, cy, 16 * s, "#ff9a3a", 0.25);
    for (let k = 0; k < 18; k++) {
      const age = (t * 1.2 + k * 1.7) % 22;
      g.soft(cx - 6 * s - age * 1.8 * s, cy + 1 + Math.sin(age * 0.5 + k) * (1 + age * 0.12), age < 6 ? C.yellow : age < 13 ? "#ff9a3a" : C.red, 1 - age / 22);
    }
    g.use("back");
    wing(g, S(1, -1.6), S(-3, -0.8), 15 * s, f, "#e0383b", null, 1, { dth: -0.14, scallops: 4, feather: true });
    g.use("front");
    g.taper(bez(S(-4, 0.5), S(-10, 3 + f), S(-16, 2 - f), 10), C.red, 2.4 * s, 0.6);
    g.taper(bez(S(-4, 0), S(-11, -2 - f), S(-17, -3 + f), 10), C.orange, 2 * s, 0.6);
    g.ell(cx, cy, 4.8 * s, 2.3 * s, C.orange);
    g.disc(...S(5.4, -3), 1.9 * s, "#ff9a3a");
    g.poly([S(7, -3.4), S(9.4, -2.6), S(7, -2)], C.gold);
    wing(g, S(1.6, -1.4), S(-2.6, -0.4), 16 * s, f, "#ffb347", C.red, 1, { scallops: 4, feather: true });
    g.use("fx");
    g.dot(...S(6, -3.4), C.ink);
    markPhoenix(cx, cy, s);
  }
  var headTo = null;
  var grownX = (x, head, size) => size === 1 ? x : headTo === null ? x - head / size * 0.5 * (size - 1) : x + (headTo - head - x) * Math.min(1, (size - 1) / 3);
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
      const b = Math.round(Math.sin(t * 0.5) * 1.5);
      petArt(g.use("front"), ART.drone[t % 2], PAL.drone, x, y + b, 5, 3, o.k);
      if (t > 0 && t % 40 < 2) g.use("fx").glow(x, y + b, 8 * o.k, C.white, 0.9);
    },
    ghost(g, x, y, t, o) {
      const b = Math.round(Math.sin(t * 0.4) * 2);
      petArt(g.use("front"), ART.ghost[F2(t, 3)], PAL.ghost, x, y + b, 5, 7, o.k);
      g.use("backfx").glow(x, y - 4 * o.k + b, 8 * o.k, "#bfe9ff", 0.25);
    },
    hatchling(g, x, y, t, o) {
      const s = (o.s ?? 0.6) * fitFlyer(y, 21 * (o.s ?? 0.6), 0, (o.s ?? 0.6) * 0.9, true).size;
      const hop2 = [0, 1, 2, 2, 1, 0, 0, 0][t % 8] * s / 0.6;
      dragon2(g, x, y - 5.3 * s - hop2, s, DRAGON, t, { walk: true, shell: true, wingK: 0.5, speed: 1.6 });
      markDragon(x, y - 5.3 * s - hop2, s);
    },
    ufo(g, x, y, t, o) {
      const b = Math.round(Math.sin(t * 0.4) * 1.5);
      petArt(g.use("front"), ART.ufo, Math.floor(t / 13) % 2 ? UFO_GOLD : UFO_PALE, x, y + b, 6, 4, o.k);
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
  function petAlone(pet, x, y, t, w, h, act, still, room) {
    if (pet.kind === "none") return null;
    const id = pet.kind;
    const [, , s, k] = BESIDE[id];
    const pen = penFor(`alone:${w}x${h}`, w, h);
    headTo = null;
    const at = { k: k || 1, away: -1, back: 14, hand: [x + 24, y - 40], still, ...room };
    beginAct(pen, act, id, at, PROCEDURAL.has(id), pet.fed ?? 0, pet.hat);
    DRAW[id](pen, x, y, Math.max(0, Math.floor(t)), { s: s || void 0, k: k || 1, quiet: true });
    endAct(pen, act, id, pet.hat, at);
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
        const i = won ? beats.findIndex((b) => b.k === "win") : -1;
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
    const floor = first.lo * ftp / 100;
    for (let t = 0; t + len <= ride.length; t++) {
      const w = ride[t]?.watts;
      if (w === null || w === void 0 || w < floor) continue;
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
      const room = MAX_CHARGES - charges(next, id);
      if (room <= 0) continue;
      const found = effortsIn(move, ride, ftp, opts).slice(0, room);
      if (found.length) next[id] = charges(next, id) + found.length;
      banked.push(...found);
    }
    return { bank: next, banked };
  }
  function spend(bank, moveId) {
    if (moveById(moveId)?.free) return bank;
    const n = charges(bank, moveId);
    return n > 0 ? { ...bank, [moveId]: n - 1 } : null;
  }
  function samplesOf(records) {
    return records.map((r) => ({ watts: r.power, rpm: r.cadence, erg: r.targetW !== null }));
  }
  var BANKABLE = MOVES.filter((m2) => !m2.free).map((m2) => m2.id);
  var KEPT_RIDES = 60;
  var EMPTY_BANK_RECORD = { charges: {}, rides: {} };
  var isBanked = (b) => typeof b === "object" && b !== null && typeof b.moveId === "string" && Number.isFinite(b.atS) && Number.isFinite(b.clean);
  function readBankRecord(value) {
    if (typeof value !== "object" || value === null) return EMPTY_BANK_RECORD;
    const v = value;
    const chargesOut = {};
    if (typeof v.charges === "object" && v.charges !== null) {
      for (const [id, n] of Object.entries(v.charges)) {
        if (moveById(id) && typeof n === "number" && Number.isFinite(n)) chargesOut[id] = Math.max(0, Math.min(MAX_CHARGES, Math.floor(n)));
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
  function newBout(a, b) {
    if (!a.length || !b.length) throw new Error("A bout needs a pet on each side");
    const side = (pets2) => ({ pets: pets2.slice(0, TEAM_SIZE), active: 0, grit: START_GRIT, mods: NO_MODS });
    return { a: side(a), b: side(b), round: 1, winner: null };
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
  var TURN_CLOCKS = { quick: 60, sameDay: 3600, relaxed: 86400 };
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
    let b = bout;
    const act = (side, t) => {
      if (!t || turnProblem(b, side, t)) return null;
      if (t.kind === "swap") {
        b = swapIn(b, side, t.to);
        return null;
      }
      return t.kind === "move" ? { moveId: t.moveId, clean: OFF_BIKE_CLEAN } : null;
    };
    const aAct = act("a", ta);
    const bAct = act("b", tb);
    const played = playRound(b, aAct, bAct);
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
    if (v.kind === "move" && typeof v.moveId === "string") return { kind: "move", moveId: v.moveId };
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
  function streamOf(seed2) {
    let a = hash(seed2);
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
    let pick = r() * weights.reduce((a, w) => a + w, 0);
    let kind2 = possible[possible.length - 1];
    for (let i = 0; i < possible.length; i++) {
      pick -= weights[i];
      if (pick < 0) {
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
    const left = Object.entries(pen.tired).filter(([, at]) => at >= endedAt);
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
    const scale = (n) => Math.max(1, Math.round(n / shape * target * WILD_POWER));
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
    const n = pets2.filter((p) => p.kind === kind2).length;
    return n ? `${name} ${n + 1}` : name;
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
    const n = name.trim().slice(0, 24);
    if (!n) return pen;
    return { ...pen, pets: pen.pets.map((p) => p.uid === uid ? { ...p, name: n } : p) };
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
    const tired = typeof v.tired === "object" && v.tired !== null ? Object.entries(v.tired).filter(([, at]) => num(at)) : [];
    const bouts = Array.isArray(v.bouts) ? v.bouts.filter((b) => typeof b === "string").slice(-KEPT_BOUTS) : null;
    return { pets: pets2, encounters, rides, ...tired.length ? { tired: Object.fromEntries(tired) } : {}, ...bouts ? { bouts } : {} };
  }
  function mergePens(a, b) {
    const pets2 = /* @__PURE__ */ new Map();
    for (const p of [...a.pets, ...b.pets]) {
      const had = pets2.get(p.uid);
      pets2.set(p.uid, !had || p.xp > had.xp ? p : had);
    }
    const rank = { caught: 4, gone: 3, won: 2, open: 1 };
    const encounters = /* @__PURE__ */ new Map();
    for (const e of [...a.encounters, ...b.encounters]) {
      const had = encounters.get(e.rideId);
      if (!had || rank[e.state] > rank[had.state] || rank[e.state] === rank[had.state] && e.turns.length > had.turns.length) encounters.set(e.rideId, e);
    }
    const rides = [.../* @__PURE__ */ new Set([...a.rides, ...b.rides])].slice(-PEN_KEPT_RIDES);
    const tired = { ...a.tired ?? {} };
    for (const [u, at] of Object.entries(b.tired ?? {})) tired[u] = Math.max(at, tired[u] ?? 0);
    const out = { pets: [...pets2.values()], encounters: [...encounters.values()], rides };
    const bouts = a.bouts || b.bouts ? [.../* @__PURE__ */ new Set([...a.bouts ?? [], ...b.bouts ?? []])].slice(-KEPT_BOUTS) : null;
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
      for (const [id, at] of Object.entries(v.badges)) if (gymById(id) && typeof at === "number" && Number.isFinite(at)) badges[id] = at;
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
    return [...rows].sort((a, b) => key(b) - key(a) || a.losses - b.losses || b.wins + b.losses - (a.wins + a.losses) || a.userId.localeCompare(b.userId));
  }
  function cardOf(pen, badges) {
    const caught = pen.pets.filter((p) => p.uid !== "starter");
    return { badges: Math.min(GYMS.length, badges), caught: caught.length, kinds: new Set(caught.map((p) => p.kind)).size };
  }

  // ../CrankHog/src/core/battles/rating.ts
  var START_RATING = 1200;
  var K2 = 32;
  var expected = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
  function ratingSwing(winner, loser, weight = 1) {
    return Math.max(1, Math.round(K2 * weight * (1 - expected(winner, loser))));
  }

  // ../CrankHog/src/renderer/src/features/battles/arena/arenas.js
  var ARENA_THEMES = /* @__PURE__ */ (() => {
    const AW2 = 320, AH2 = 180;
    const bands = (H2, cols, y0, y1) => {
      const h = (y1 - y0) / cols.length;
      cols.forEach((c, i) => H2.r(0, Math.floor(y0 + i * h), AW2, Math.ceil(h) + 1, c));
    };
    const stars = (H2, n, ymax, cols = ["#9fb3d8", "#4b5a80"]) => {
      for (let i = 0; i < n; i++) H2.r(Math.floor(H2.rnd() * AW2), Math.floor(H2.rnd() * ymax), 1, 1, H2.rnd() < 0.3 ? cols[0] : cols[1]);
    };
    const ridge = (H2, base, amp, step, col, seedK = 1) => {
      let y = base;
      for (let x = 0; x < AW2; x += step) {
        y += (H2.rnd() - 0.5) * amp * 2 * seedK;
        y = Math.max(base - amp * 2, Math.min(base + amp, y));
        H2.r(x, Math.floor(y), step, AH2 - Math.floor(y), col);
      }
    };
    const floor = (H2, y0, fn) => {
      for (let y = y0; y < AH2; y++) for (let x = 0; x < AW2; x++) H2.r(x, y, 1, 1, fn(x, y));
    };
    const ring = (x, y) => {
      const ix = (x - 160) / 138, iy = (y - 140) / 40;
      return Math.sqrt(ix * ix + iy * iy);
    };
    const crowdTiers = (H2, tiers, shirts, skins) => tiers.forEach(([y, h, f], t) => {
      H2.r(0, y, AW2, h, f);
      H2.r(0, y + h - 1, AW2, 1, "#0c1224");
      for (let x = 2 + t % 2 * 2; x < AW2 - 2; x += 4) {
        if (H2.rnd() < 0.08) continue;
        H2.crowd(x, y + 3, H2.rnd() < 0.18 ? shirts[0][Math.floor(H2.rnd() * shirts[0].length)] : shirts[1][Math.floor(H2.rnd() * shirts[1].length)], skins[Math.floor(H2.rnd() * skins.length)]);
      }
    });
    const SKINS = ["#c58c6a", "#8a5a3c", "#e8b38a", "#5b3a26", "#d9a07a"];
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
        bg(H2) {
          bands(H2, ["#070b18", "#0a1022", "#0d142c", "#111a36", "#151f40"], 0, 40);
          stars(H2, 60, 26);
          crowdTiers(H2, [[24, 12, "#141c33"], [36, 12, "#18213b"], [48, 12, "#1b2643"], [60, 14, "#1f2a4a"]], [["#1e59cd", "#e0383b", "#eff4fa", "#77c3ff", "#f2c23a"], ["#2b3550", "#33405f", "#3c2f4a", "#2f3b3a", "#45324a", "#283a52"]], SKINS);
          H2.r(112, 2, 96, 30, "#05070f");
          H2.r(113, 3, 94, 28, "#0b1430");
          H2.r(112, 32, 4, 30, "#2a3352");
          H2.r(204, 32, 4, 30, "#2a3352");
          [10, 304].forEach((x) => {
            H2.r(x + 2, 12, 3, 74, "#262f48");
            H2.r(x + 3, 12, 1, 74, "#323d5c");
            for (let i = 0; i < 9; i++) H2.r(x + 1, 16 + i * 8, 5, 1, "#1b2238");
            H2.r(x - 5, 2, 17, 11, "#1c2338");
            for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) H2.r(x - 4 + i * 4, 3 + j * 3, 3, 2, "#fff6d6");
          });
          H2.r(0, 74, AW2, 12, "#05070f");
          H2.r(0, 74, AW2, 1, "#3a4664");
          H2.r(0, 85, AW2, 1, "#3a4664");
          floor(H2, 86, (x, y) => {
            const ex = (x - 160) / 176, ey = (y - 140) / 56, e = ex * ex + ey * ey, d = ring(x, y);
            if (d < 1) return Math.floor((x + (y - 86) * 1.6) / 14) % 2 ? "#14241f" : "#17291f";
            if (e < 1) return d < 1.035 ? "#77c3ff" : d < 1.06 ? "#eff4fa" : d < 1.085 ? "#e0383b" : d < 1.11 ? "#1e59cd" : (x + y) % 9 === 0 ? "#323848" : "#2a2f3c";
            return "#20252f";
          });
          H2.wheel("#13211b", "#77c3ff", "THE PEN");
          [40, 110, 210, 280].forEach((x) => {
            H2.r(x - 3, 80, 7, 6, "#2a2f3c");
            H2.r(x - 2, 78, 5, 2, "#11141c");
            H2.r(x - 2, 81, 5, 1, "#e0383b");
          });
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
        pad: ["#4a3a34", "#3a2c27", "#2b201c", "#140c0a"],
        bg(H2) {
          bands(H2, ["#1a0606", "#2a0a08", "#3d100a", "#5a1a0c", "#7a2a10", "#9a3c14"], 0, 70);
          stars(H2, 20, 20, ["#ffb08a", "#7a2a10"]);
          for (let y = 14; y < 76; y++) {
            const w = 30 + (y - 14) * 2.4;
            H2.r(Math.floor(160 - w / 2), y, Math.ceil(w), 1, y < 18 ? "#ff7a2a" : "#2a1614");
          }
          H2.r(146, 12, 28, 4, "#ffb347");
          H2.r(150, 10, 20, 2, "#fff0a0");
          for (let i = 0; i < 6; i++) {
            const x = 152 + i * 3, len = 10 + i * 7 % 30;
            H2.r(x, 18, 1, len, "#ff7a2a");
          }
          ridge(H2, 62, 6, 4, "#1c0f0e");
          ridge(H2, 72, 4, 3, "#140a09");
          floor(H2, 78, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.21 + y * 0.6) + Math.sin(x * 0.07 - y * 0.3);
            if (d < 0.86) return n > 1.1 ? "#2b1a16" : (x * 7 + y * 13) % 23 === 0 ? "#3c2420" : "#22130f";
            if (d < 0.92) return "#ff7a2a";
            return n > 1.2 ? "#fff0a0" : n > 0.4 ? "#ffb347" : n > -0.6 ? "#ff7a2a" : "#c23a10";
          });
          H2.wheel("#1c100d", "#ffb347", "THE CALDERA");
        },
        back(D) {
          D.lighter();
          const p = 0.5 + 0.5 * Math.sin(D.T * 1.3);
          D.glow(160, 150, 160, "rgba(255,122,42,.35)", 0.4 + 0.3 * p);
          D.glow(160, 12, 30, "rgba(255,179,71,.9)", 0.5 + 0.4 * p);
          for (let i = 0; i < 7; i++) {
            const k = (D.T * 0.6 + i * 0.37) % 1, x = (i * 53 + 17) % 300 + 10, y = i % 2 ? 168 : 96 + i % 3 * 4;
            if (ring(x, y) < 0.95) continue;
            D.a(1 - k);
            D.r(x, y - k * 3, 2 + k * 2, 2, "#fff0a0");
          }
          D.a(1);
          D.normal();
          for (let i = 0; i < 8; i++) {
            const k = (D.T * 0.08 + i / 8) % 1;
            D.a(0.25 * (1 - k));
            D.ell(160 + Math.sin(i + D.T * 0.3) * 10 + k * 40, 10 - k * 30, 8 + k * 16, 4 + k * 6, "#3a2a28");
          }
          D.a(1);
          if (D.hype > 0.6 && !D.reduce) for (let i = 0; i < 4; i++) D.P(158 + Math.random() * 4, 12, { vx: (Math.random() - 0.5) * 90, vy: -80 - Math.random() * 60, g: 160, c: ["#fff0a0", "#ffb347", "#ff7a2a"][i % 3], life: 1.2, s: 2, glow: true, drag: 0.995 });
        },
        front(D) {
          if (D.reduce) return;
          D.lighter();
          for (let i = 0; i < 14; i++) {
            const k = (D.T * 0.25 + i * 0.071) % 1, x = i * 97 % 320 + Math.sin(D.T + i) * 6, y = 180 - k * 190;
            D.a(0.8 * (1 - k));
            D.r(x, y, 1, 1, i % 3 ? "#ffb347" : "#fff0a0");
          }
          D.a(1);
          D.normal();
        }
      },
      {
        id: "ice",
        name: "Frozen lake",
        blurb: "Northern lights over black ice. Snow comes down the whole bout.",
        pad: ["#d7ecfa", "#b6d4ec", "#8fb4d4", "#3a5574"],
        bg(H2) {
          bands(H2, ["#040a18", "#06102a", "#0a1838", "#0e2046", "#122a54"], 0, 70);
          stars(H2, 90, 50, ["#eff4fa", "#5a6e98"]);
          ridge(H2, 58, 5, 5, "#1c2c48");
          ridge(H2, 66, 3, 4, "#24385a");
          for (let i = 0; i < 26; i++) {
            const x = (i * 37 + i % 3 * 11) % 330 - 5, h = 10 + i * 13 % 14, base = 80;
            for (let j = 0; j < h; j++) {
              const w = Math.max(1, Math.floor(j / h * 7));
              H2.r(x - w, base - h + j, w * 2 + 1, 1, "#0a1626");
            }
            H2.r(x, base, 1, 3, "#0a1626");
          }
          H2.r(0, 80, AW2, 6, "#e6f2fb");
          for (let x = 0; x < AW2; x += 6) H2.r(x, 79 + (x % 12 ? 0 : -1), 6, 1, "#ffffff");
          floor(H2, 86, (x, y) => {
            const c = Math.abs(Math.sin(x * 0.11 + y * 0.31) + Math.sin(x * 0.043 - y * 0.17) * 1.3);
            if (c < 0.03) return "#b6d4ec";
            const d = ring(x, y);
            if (d > 1.18) return (x + y) % 5 ? "#dcebf7" : "#eff7fd";
            return y < 110 ? "#122a46" : (x * 3 + y) % 37 === 0 ? "#3a6a94" : "#0f2440";
          });
          H2.wheel("#0c1f36", "#9fd2ff", "FROZEN LAKE");
        },
        back(D) {
          if (D.reduce) {
            D.a(0.25);
            D.r(0, 14, 320, 8, "#6add88");
            D.a(1);
            return;
          }
          D.lighter();
          for (let b = 0; b < 3; b++) for (let x = 0; x < 320; x += 2) {
            const y = 16 + b * 8 + Math.sin(x * 0.03 + D.T * 0.6 + b) * 6 + Math.sin(x * 0.011 - D.T * 0.3) * 4, a = 0.18 + 0.12 * Math.sin(x * 0.05 + D.T + b * 2);
            D.a(Math.max(0, a));
            D.r(x, y, 2, 10 + b * 3, b === 1 ? "#a26ad5" : "#6add88");
          }
          D.a(1);
          D.normal();
          D.a(0.15);
          D.r(D.T * 40 % 380 - 40, 120, 30, 1, "#ffffff");
          D.r((D.T * 40 + 140) % 380 - 40, 160, 40, 1, "#ffffff");
          D.a(1);
        },
        front(D) {
          if (D.reduce) return;
          for (let i = 0; i < 60; i++) {
            const k = (D.T * (0.08 + i % 5 * 0.02) + i * 0.137) % 1, x = (i * 61 + Math.sin(D.T * 0.8 + i) * 8) % 320, y = k * 190 - 5;
            D.a(0.85);
            D.r(x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2, "#eff4fa");
          }
          D.a(1);
        }
      },
      {
        id: "neon",
        name: "Neon rooftop",
        blurb: "A helipad above the city in the rain. Signs buzz, the floor shines.",
        pad: ["#2a2a3c", "#1e1e2e", "#15151f", "#07070c"],
        bg(H2) {
          bands(H2, ["#0a0614", "#120a22", "#1a0e30", "#24123c", "#2e1646"], 0, 80);
          const towers = [];
          for (let x = 0; x < AW2; ) {
            const w = 10 + Math.floor(H2.rnd() * 22), h = 20 + Math.floor(H2.rnd() * 56);
            towers.push([x, w, h]);
            x += w + 1;
          }
          towers.forEach(([x, w, h], i) => {
            const top = 80 - h, col = i % 2 ? "#0d0a18" : "#120e20";
            H2.r(x, top, w, h, col);
            for (let yy = top + 3; yy < 78; yy += 4) for (let xx = x + 2; xx < x + w - 2; xx += 3) if (H2.rnd() < 0.35) H2.r(xx, yy, 1, 2, H2.rnd() < 0.7 ? "#fdc357" : "#77c3ff");
            if (i % 5 === 0) {
              H2.r(x + w / 2, top - 6, 1, 6, "#2a2440");
              H2.r(x + w / 2, top - 7, 1, 1, "#e0383b");
            }
          });
          H2.r(0, 78, AW2, 8, "#16131f");
          H2.r(0, 78, AW2, 1, "#3a3450");
          floor(H2, 86, (x, y) => {
            const d = ring(x, y);
            if (d < 1 && d > 0.96) return "#fdc357";
            if (d < 0.62 && d > 0.58) return "#fdc357";
            return (Math.floor(x / 16) + Math.floor((y - 86) / 8)) % 2 ? "#1c1a26" : "#201e2c";
          });
          const hx = 160, hy = 132;
          H2.r(hx - 12, hy - 8, 3, 16, "#fdc357");
          H2.r(hx + 9, hy - 8, 3, 16, "#fdc357");
          H2.r(hx - 9, hy - 1, 18, 3, "#fdc357");
        },
        back(D) {
          const signs = [[28, 30, "GRIT", "#ff4fa3"], [250, 22, "OPEN 24H", "#77c3ff"], [120, 40, "NOODLES", "#6add88"]];
          signs.forEach(([x, y, t, c], i) => {
            const on = D.reduce || Math.sin(D.T * (3 + i) + i * 9) > -0.85 || Math.random() > 0.3;
            if (!on) return;
            D.lighter();
            D.glow(x + t.length * 3, y + 3, 26, c, 0.35);
            D.normal();
            D.text(t, x, y, c, 7);
          });
          D.lighter();
          signs.forEach(([x, , , c], i) => {
            for (let k2 = 0; k2 < 6; k2++) {
              D.a(0.14 - k2 * 0.02);
              D.r(x + 6 + Math.sin(D.T * 2 + k2 + i) * 2, 100 + k2 * 12, 12 - k2, 1, c);
            }
          });
          D.a(1);
          D.normal();
          const k = D.T * 0.05 % 1;
          D.r(k * 360 - 20, 8 + Math.sin(D.T) * 2, 2, 1, k * 20 % 2 > 1 ? "#e0383b" : "#77c3ff");
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.5);
          for (let i = 0; i < 90; i++) {
            const k = (D.T * 1.6 + i * 0.113) % 1, x = i * 47 % 330 - k * 8, y = k * 200 - 10;
            D.r(x, y, 1, 4, "#9fb3d8");
          }
          D.a(1);
          for (let i = 0; i < 8; i++) {
            const k = (D.T * 2 + i * 0.3) % 1;
            if (k > 0.4) continue;
            D.a(0.6 * (1 - k / 0.4));
            const x = i * 83 % 300 + 10, y = 100 + i * 29 % 70;
            D.ell(x, y, 2 + k * 10, 1 + k * 3, "#9fb3d8");
          }
          D.a(1);
        }
      },
      {
        id: "canyon",
        name: "Red canyon",
        blurb: "Sunset in the mesas. Heat haze, a tumbleweed, vultures waiting.",
        pad: ["#c9905a", "#b07848", "#8a5a34", "#3a2414"],
        bg(H2) {
          bands(H2, ["#2a1440", "#5a1e4a", "#9a2e44", "#d4553a", "#f0883a", "#fbbd5a"], 0, 80);
          H2.ell(220, 64, 18, 18, "#fff0b0");
          H2.ell(220, 64, 14, 14, "#ffe08a");
          const mesa = (x, w, top, col) => {
            H2.r(x, top, w, 90 - top, col);
            H2.r(x - 2, top + 3, w + 4, 2, col);
            for (let i = 0; i < w; i += 5) H2.r(x + i, top + 6, 1, 90 - top, "#00000022");
          };
          mesa(10, 50, 38, "#7a2e22");
          mesa(240, 70, 30, "#6a2a20");
          mesa(110, 30, 52, "#8a3a26");
          mesa(170, 22, 58, "#7e3424");
          ridge(H2, 76, 3, 4, "#6a2c1c");
          floor(H2, 84, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.09 + y * 0.4) * Math.sin(y * 0.7);
            if (d < 1) return n > 0.5 ? "#c58a52" : n < -0.6 ? "#a8703e" : "#b87e48";
            return (x * 5 + y * 3) % 17 === 0 ? "#7a4a28" : "#9a6234";
          });
          for (let i = 0; i < 6; i++) {
            const x = 14 + i * 58 + i % 2 * 20, y = 96 + i % 3 * 30;
            if (ring(x, y) < 1.05) continue;
            H2.r(x, y - 10, 3, 10, "#3a6a2a");
            H2.r(x - 3, y - 7, 3, 2, "#3a6a2a");
            H2.r(x - 3, y - 9, 1, 3, "#3a6a2a");
            H2.r(x + 3, y - 6, 3, 2, "#3a6a2a");
            H2.r(x + 5, y - 9, 1, 4, "#3a6a2a");
          }
          H2.wheel("#a06a3c", "#fff0b0", "RED CANYON");
        },
        back(D) {
          for (let i = 0; i < 3; i++) {
            const an = D.T * 0.4 + i * 2.1, x2 = 160 + Math.cos(an) * (60 + i * 20), y2 = 22 + Math.sin(an) * 8 + i * 4, f = Math.sin(D.T * 6 + i) > 0 ? 1 : 0;
            D.r(x2 - 4, y2 - f, 3, 1, "#1a0e10");
            D.r(x2 - 1, y2, 3, 1, "#1a0e10");
            D.r(x2 + 2, y2 - f, 3, 1, "#1a0e10");
          }
          if (!D.reduce) {
            D.a(0.06);
            for (let y2 = 86; y2 < 120; y2 += 3) D.r(Math.sin(D.T * 3 + y2) * 3, y2, 320, 1, "#fff0b0");
            D.a(1);
          }
          const k = D.T * 0.07 % 1, x = -20 + k * 360, y = 170 - Math.abs(Math.sin(D.T * 3)) * 6;
          D.a(0.9);
          for (let a = 0; a < 6.28; a += 0.5) {
            const rr = 5;
            D.r(x + Math.cos(a + D.T * 4) * rr, y + Math.sin(a + D.T * 4) * rr, 1, 1, "#7a5a30");
          }
          D.ell(x, y, 3, 3, "#8a6a3a");
          D.a(1);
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
        pad: ["#d9a86a", "#c99456", "#a87840", "#3a2814"],
        bg(H2) {
          bands(H2, ["#0c0e16", "#10131e", "#141826"], 0, 24);
          for (let x = 0; x < AW2; x += 16) {
            H2.r(x, 0, 2, 24, "#20263a");
            for (let y = 0; y < 24; y += 6) H2.r(x, y, 16, 1, "#1a2030");
          }
          for (let x = 20; x < AW2; x += 50) {
            H2.r(x, 18, 10, 3, "#2a3044");
            H2.r(x + 1, 21, 8, 1, "#fff6d6");
          }
          crowdTiers(H2, [[24, 12, "#1a1e2c"], [36, 12, "#1e2232"], [48, 12, "#222638"], [60, 12, "#262a3e"]], [["#1e59cd", "#e0383b", "#eff4fa", "#f2c23a", "#37b858"], ["#2b3550", "#3a3448", "#2f3b3a", "#45324a", "#283a52", "#4a3a2a"]], SKINS);
          H2.r(112, 2, 96, 30, "#05070f");
          H2.r(113, 3, 94, 28, "#0b1430");
          H2.r(0, 72, AW2, 14, "#05070f");
          H2.r(0, 72, AW2, 1, "#3a4664");
          H2.r(0, 85, AW2, 1, "#3a4664");
          floor(H2, 86, (x, y) => {
            const d = ring(x, y), ex = (x - 160) / 176, ey = (y - 140) / 56, e = ex * ex + ey * ey;
            if (d < 0.92) return (x + Math.floor(y * 0.5)) % 7 === 0 ? "#1a3a6a" : "#1e4478";
            if (e < 1.2) {
              if (d < 0.95) return "#5ab0e0";
              const band = d - 1;
              if (Math.abs(band - 0.06) < 8e-3) return "#e0383b";
              if (Math.abs(band - 0.14) < 8e-3) return "#1e59cd";
              if (Math.abs(band - 0.02) < 6e-3) return "#111";
              return Math.floor(y * 1.5 + x * 0.05) % 3 === 0 ? "#b88a52" : "#d4a464";
            }
            return "#20252f";
          });
          H2.wheel("#16345e", "#eff4fa", "250 M");
        },
        back(D) {
          const an = D.T * 1.4, x = 160 + Math.cos(an) * 150, y = 140 + Math.sin(an) * 46, back = Math.sin(an) < 0;
          if (back) {
            D.r(x - 3, y - 6, 6, 3, "#e0383b");
            D.r(x - 3, y - 3, 2, 2, "#111");
            D.r(x + 1, y - 3, 2, 2, "#111");
          }
        },
        front(D) {
          const an = D.T * 1.4, x = 160 + Math.cos(an) * 150, y = 140 + Math.sin(an) * 46;
          if (Math.sin(an) < 0) return;
          D.r(x - 4, y - 8, 8, 4, "#e0383b");
          D.r(x - 1, y - 11, 3, 3, "#f2c23a");
          D.r(x - 5, y - 4, 3, 3, "#111");
          D.r(x + 2, y - 4, 3, 3, "#111");
        }
      },
      {
        id: "summit",
        name: "The col",
        blurb: "Top of a mountain pass at dawn. Prayer flags, clouds below you.",
        pad: ["#8a8f9a", "#74798a", "#5a5f6e", "#22252e"],
        bg(H2) {
          bands(H2, ["#1a2a5a", "#3a3a7a", "#7a4a8a", "#d46a7a", "#f4a26a", "#ffd38a"], 0, 70);
          const peak = (cx, w, top, col, snow) => {
            for (let y = top; y < 90; y++) {
              const k = (y - top) / (90 - top), hw = w * k;
              H2.r(Math.floor(cx - hw), y, Math.ceil(hw * 2), 1, col);
              if (snow && k < 0.28) H2.r(Math.floor(cx - hw), y, Math.ceil(hw * 2), 1, (y + cx) % 3 ? "#eff4fa" : "#c9d6e6");
            }
          };
          peak(40, 70, 20, "#3a3a5a", true);
          peak(270, 80, 14, "#34345a", true);
          peak(150, 60, 34, "#2a2c48", true);
          peak(200, 40, 46, "#262840", false);
          for (let i = 0; i < 9; i++) H2.ell(20 + i * 40, 78 + i % 2 * 3, 26, 5, "#f4e8f0");
          floor(H2, 84, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.3) * Math.sin(y * 0.9 + x * 0.1);
            if (d < 1) return n > 0.6 ? "#5a5a62" : "#4a4a52";
            return n > 0.3 ? "#3e5a32" : (x * 7 + y * 13) % 53 === 0 ? "#eff4fa" : "#344c2a";
          });
          H2.r(296, 92, 2, 18, "#5b4a36");
          H2.r(282, 86, 30, 8, "#eff4fa");
          H2.r(283, 87, 28, 6, "#e8e2d2");
          H2.r(285, 89, 24, 1, "#1e59cd");
          H2.r(285, 91, 16, 1, "#1e59cd");
          H2.wheel("#3e3e46", "#ffd38a", "COL DU PEN");
        },
        back(D) {
          const cols = ["#1e59cd", "#eff4fa", "#e0383b", "#37b858", "#f2c23a"];
          for (let i = 0; i < 26; i++) {
            const x2 = 8 + i * 12, sag = Math.sin(i / 25 * 3.14) * 10, y2 = 70 + sag, w = Math.sin(D.T * 3 + i * 0.7) * (D.reduce ? 0 : 1.5);
            D.r(x2, y2, 1, 1, "#2a2440");
            D.r(x2 - 3 + w, y2 + 1, 7, 6, cols[i % 5]);
          }
          for (let i = 0; i < 5; i++) {
            const x2 = (D.T * (3 + i) + i * 80) % 400 - 40;
            D.a(0.35);
            D.ell(x2, 72 + i * 2, 30, 4, "#fff6f0");
          }
          D.a(1);
          const x = 90 + Math.sin(D.T * 0.3) * 30, y = 30 + Math.sin(D.T * 0.7) * 3;
          D.r(x - 5, y, 4, 1, "#1a1420");
          D.r(x - 1, y - 1, 2, 2, "#1a1420");
          D.r(x + 1, y, 4, 1, "#1a1420");
        }
      },
      {
        id: "scrap",
        name: "Scrapyard dome",
        blurb: "A cage of rebar over a junkyard. Sparks fly when anything lands.",
        crowd: false,
        board: true,
        pad: ["#6a6a6a", "#555555", "#3e3e3e", "#141414"],
        bg(H2) {
          bands(H2, ["#140e0a", "#1a120c", "#22160e", "#2a1a10"], 0, 86);
          for (let i = 0; i < 40; i++) {
            const x = Math.floor(H2.rnd() * AW2), y = 50 + Math.floor(H2.rnd() * 30), w = 6 + Math.floor(H2.rnd() * 18), h = 4 + Math.floor(H2.rnd() * 10);
            H2.r(x, y, w, h, ["#3a2a22", "#4a3a2e", "#2e2a2a", "#5a3a22", "#3a3a44"][i % 5]);
            if (i % 4 === 0) {
              H2.r(x + 2, y + 1, 3, 3, "#141414");
              H2.r(x + w - 5, y + 1, 3, 3, "#141414");
            }
          }
          H2.r(112, 2, 96, 30, "#05070f");
          H2.r(113, 3, 94, 28, "#0b1430");
          H2.r(158, 32, 4, 20, "#2a2222");
          floor(H2, 86, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.4 + y * 0.2) * Math.cos(y * 0.6);
            if (d < 1) return (x + y) % 13 === 0 ? "#5a4a3a" : n > 0.6 ? "#3e352c" : "#332b24";
            return d < 1.04 ? "#c8a030" : (Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? "#2a2420" : "#241f1b";
          });
          H2.dome("#4a4038");
          H2.wheel("#2a231e", "#f2c23a", "SCRAPYARD");
        },
        back(D) {
          const sw = Math.sin(D.T * 0.5) * 14;
          D.r(20, 10, 3, 70, "#5a4a2a");
          D.r(20, 10, 70, 3, "#5a4a2a");
          D.r(70 + sw * 0.3, 13, 1, 22, "#888");
          D.r(62 + sw * 0.3, 35, 18, 7, "#7a2a22");
          D.r(64 + sw * 0.3, 41, 4, 3, "#111");
          D.r(74 + sw * 0.3, 41, 4, 3, "#111");
          [[296, 74], [28, 82]].forEach(([x, y]) => {
            D.r(x - 4, y, 8, 10, "#3a3a44");
            D.lighter();
            D.glow(x, y - 2, 16, "rgba(255,140,60,.8)", 0.6 + 0.3 * Math.sin(D.T * 9 + x));
            D.normal();
            if (!D.reduce && Math.random() < 0.5) D.P(x + (Math.random() - 0.5) * 6, y - 1, { vy: -30 - Math.random() * 30, vx: (Math.random() - 0.5) * 8, c: ["#ffb347", "#ff7a2a", "#fff0a0"][Math.floor(Math.random() * 3)], life: 0.5, s: 1, glow: true, drag: 0.98 });
          });
          if (!D.reduce && Math.random() < 0.06 + D.hype * 0.3) {
            const x = 20 + Math.random() * 280, y = 10 + Math.random() * 60;
            for (let i = 0; i < 6; i++) D.P(x, y, { vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 80, g: 220, c: "#fff0a0", life: 0.4, s: 1, glow: true });
          }
        }
      },
      {
        id: "moon",
        name: "Moon base",
        blurb: "Low gravity, Earth overhead. Dust hangs in the air after every hit.",
        pad: ["#b0b4c0", "#9498a6", "#6a6e7c", "#1a1c24"],
        bg(H2) {
          bands(H2, ["#000004", "#02020a", "#04040e"], 0, 80);
          stars(H2, 160, 80, ["#ffffff", "#6a6e8a"]);
          for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) {
            if (x * x + y * y > 196) continue;
            const n = Math.sin(x * 0.6 + y * 0.3) + Math.sin(x * 0.2 - y * 0.7);
            H2.r(250 + x, 30 + y, 1, 1, x > 6 ? "#0a1a3a" : n > 0.6 ? "#37b858" : n > 0.4 ? "#eff4fa" : "#1e59cd");
          }
          H2.ell(60, 80, 26, 14, "#6a7a94");
          H2.ell(60, 80, 22, 11, "#8a9ab4");
          H2.r(30, 80, 60, 6, "#3a3e4a");
          H2.r(84, 70, 2, 10, "#888");
          H2.r(80, 66, 10, 4, "#aab");
          ridge(H2, 80, 3, 6, "#4a4c56");
          floor(H2, 84, (x, y) => {
            const d = ring(x, y), cr = [[60, 100, 14], [270, 170, 18], [40, 160, 10], [290, 100, 9]].some(([cx, cy, r]) => {
              const ex = (x - cx) / r, ey = (y - cy) / (r * 0.35);
              const e = ex * ex + ey * ey;
              return e < 1 && e > 0.6;
            });
            if (cr) return "#5a5c66";
            if (d < 1) return (x * 3 + y * 7) % 19 === 0 ? "#7a7c86" : "#8a8c96";
            return (x + y * 2) % 13 === 0 ? "#5a5c66" : "#6e707a";
          });
          H2.wheel("#7a7c86", "#eff4fa", "MOON BASE");
        },
        back(D) {
          D.r(180, 78, 1, 14, "#ccc");
          D.r(181, 78, 9, 6, "#1e59cd");
          D.r(181, 81, 9, 1, "#eff4fa");
          const x = D.T * 6 % 400 - 40;
          D.r(x, 90, 14, 4, "#d8d8e0");
          D.r(x + 1, 94, 3, 3, "#333");
          D.r(x + 10, 94, 3, 3, "#333");
          D.r(x + 6, 86, 1, 4, "#999");
          D.r(x + 4, 85, 5, 2, "#bbb");
          if (Math.sin(D.T * 2) > 0.9) D.r(x + 6, 84, 1, 1, "#e0383b");
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.5);
          for (let i = 0; i < 26; i++) {
            const x = (i * 71 + Math.sin(D.T * 0.2 + i) * 20) % 320, y = 100 + i * 37 % 70 + Math.sin(D.T * 0.5 + i) * 4;
            D.r(x, y, 1, 1, "#c9ccd8");
          }
          D.a(1);
        },
        lowg: true
      },
      {
        id: "forest",
        name: "Hollow wood",
        blurb: "A clearing in a haunted forest. Fog, fireflies, eyes in the dark.",
        pad: ["#4a5a3a", "#3a4a2e", "#2a3622", "#0c120a"],
        bg(H2) {
          bands(H2, ["#05080c", "#070c12", "#0a1018", "#0c141c"], 0, 86);
          stars(H2, 30, 30);
          H2.ell(70, 24, 12, 12, "#e8eadc");
          H2.ell(74, 22, 10, 10, "#0a1018");
          for (let i = 0; i < 18; i++) {
            const x = i * 19 + Math.floor(H2.rnd() * 8), h = 60 + Math.floor(H2.rnd() * 30), w = 4 + Math.floor(H2.rnd() * 5), col = i % 2 ? "#0e1612" : "#121c16";
            H2.r(x, 90 - h, w, h, col);
            for (let b = 0; b < 4; b++) {
              const by = 90 - h + 8 + b * 12, dir = b % 2 ? 1 : -1;
              for (let k = 0; k < 10; k++) H2.r(x + w / 2 + dir * k, by - Math.floor(k / 2) + (k > 6 ? 2 : 0), 1, 2, col);
            }
          }
          floor(H2, 86, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.5 + y) * Math.sin(y * 0.4 - x * 0.2);
            if (d < 1) return n > 0.5 ? "#26321c" : "#1e2a16";
            return n > 0.3 ? "#16200f" : (x * 7 + y) % 29 === 0 ? "#6a3a5a" : "#121a0c";
          });
          for (let i = 0; i < 16; i++) {
            const a = i / 16 * 6.28, x = 160 + Math.cos(a) * 150, y = 140 + Math.sin(a) * 44;
            if (y < 100) continue;
            H2.r(x, y - 2, 1, 2, "#d8d0c0");
            H2.r(x - 1, y - 3, 3, 1, i % 3 ? "#a83a3a" : "#a26ad5");
          }
          ;
          [[20, 104], [300, 110], [268, 98]].forEach(([x, y]) => {
            H2.r(x - 3, y - 9, 7, 9, "#4a4e56");
            H2.r(x - 2, y - 10, 5, 1, "#4a4e56");
            H2.r(x - 1, y - 7, 3, 1, "#2a2e36");
          });
          H2.wheel("#16200f", "#a8f0b8", "HOLLOW WOOD");
        },
        back(D) {
          for (let i = 0; i < 7; i++) {
            const x = 12 + i * 46 + i % 2 * 10, y = 40 + i * 13 % 34, open = D.reduce || Math.sin(D.T * (0.7 + i * 0.13) + i * 4) > -0.7;
            if (!open) continue;
            D.r(x, y, 1, 1, i % 3 ? "#f2c23a" : "#e0383b");
            D.r(x + 3, y, 1, 1, i % 3 ? "#f2c23a" : "#e0383b");
          }
          D.lighter();
          for (let i = 0; i < 16; i++) {
            const x = 160 + Math.cos(D.T * 0.3 + i * 1.7) * (40 + i * 7), y = 110 + Math.sin(D.T * 0.5 + i * 2.3) * 20 + i % 4 * 8, on = 0.5 + 0.5 * Math.sin(D.T * 3 + i);
            D.glow(x, y, 4, "rgba(200,255,120,.9)", on * 0.8);
            D.r(x, y, 1, 1, "#eaffb0");
          }
          D.normal();
        },
        front(D) {
          if (D.reduce) return;
          D.a(0.12);
          for (let i = 0; i < 8; i++) {
            const x = (D.T * (4 + i) + i * 60) % 420 - 50;
            D.ell(x, 140 + i % 4 * 10, 60, 6, "#c9d6c0");
          }
          D.a(1);
        }
      },
      {
        id: "reef",
        name: "The reef dome",
        blurb: "A glass dome on the sea floor. Light ripples, bubbles rise, kelp sways.",
        pad: ["#d8c8a0", "#c4b48a", "#a09068", "#2a2414"],
        bg(H2) {
          bands(H2, ["#03182a", "#04223a", "#062c4a", "#08385a", "#0a4468"], 0, 90);
          for (let i = 0; i < 22; i++) {
            const x = (i * 29 + 7) % 330, h = 10 + i * 7 % 18;
            H2.r(x, 86 - h, 6, h, ["#e05a6a", "#f2a03a", "#a26ad5", "#e8c060"][i % 4]);
            H2.r(x + 1, 86 - h - 2, 2, 2, ["#e05a6a", "#f2a03a", "#a26ad5", "#e8c060"][i % 4]);
          }
          floor(H2, 86, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.2 + y * 0.5) + Math.sin(x * 0.07);
            if (d < 1) return n > 1 ? "#e8d8b0" : "#dccaa0";
            return n > 0.6 ? "#c8b488" : (x + y * 3) % 23 === 0 ? "#f0e8d0" : "#bca87c";
          });
          H2.dome("#5aa8c8");
          H2.wheel("#c8b488", "#08385a", "REEF DOME");
        },
        back(D) {
          D.lighter();
          for (let i = 0; i < 6; i++) {
            const x = 30 + i * 55 + Math.sin(D.T * 0.4 + i) * 10;
            D.a(0.06 + 0.04 * Math.sin(D.T + i));
            D.poly([[x, 0], [x + 14, 0], [x + 40, 180], [x + 20, 180]], "#9fe6ff");
          }
          D.a(1);
          D.normal();
          for (let i = 0; i < 5; i++) {
            const dir = i % 2 ? 1 : -1, k = (D.T * (0.04 + i * 0.01) + i * 0.3) % 1, x = dir > 0 ? -20 + k * 360 : 340 - k * 360, y = 20 + i * 11 + Math.sin(D.T * 2 + i) * 2, col = ["#f2c23a", "#e0383b", "#77c3ff", "#eff4fa", "#e88826"][i];
            D.r(x, y, 5, 3, col);
            D.r(x - dir * 2, y + 1 - 1, 2, 3, col);
            D.r(x + (dir > 0 ? 4 : 0), y, 1, 1, "#111");
          }
          for (let i = 0; i < 8; i++) {
            const bx = 10 + i * 42 + i % 2 * 14;
            for (let j = 0; j < 18; j++) D.r(bx + Math.sin(D.T * 1.2 + j * 0.3 + i) * (j * 0.25), 86 - j * 2.4, 2, 3, j % 4 ? "#2a8a4a" : "#3aa85a");
          }
        },
        front(D) {
          if (D.reduce) return;
          for (let i = 0; i < 30; i++) {
            const k = (D.T * (0.1 + i % 4 * 0.03) + i * 0.17) % 1, x = i * 53 % 320 + Math.sin(D.T * 2 + i) * 3, y = 185 - k * 195;
            D.a(0.7);
            D.r(x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#cff4ff");
          }
          D.a(1);
        }
      },
      {
        id: "storm",
        name: "Storm cliff",
        blurb: "A headland in a thunderstorm. The sky splits on every big hit.",
        pad: ["#5a5e66", "#4a4e56", "#363a42", "#0e1014"],
        bg(H2) {
          bands(H2, ["#0e1016", "#141720", "#1a1e2a", "#20263a", "#262e44"], 0, 76);
          for (let i = 0; i < 14; i++) H2.ell(i * 26, 10 + i % 3 * 8, 30, 9, i % 2 ? "#2a3040" : "#22283a");
          H2.r(0, 66, AW2, 18, "#0a1a2a");
          for (let x = 0; x < AW2; x += 3) H2.r(x, 66 + x * 7 % 16, 2, 1, "#2a4a6a");
          floor(H2, 80, (x, y) => {
            const d = ring(x, y), n = Math.sin(x * 0.17 + y * 0.6) * Math.sin(x * 0.05 - y * 0.2);
            if (d < 1) return n > 0.4 ? "#3a3e46" : "#30343c";
            return n > 0.2 ? "#2a4a2a" : "#22401f";
          });
          H2.r(286, 40, 10, 42, "#eff4fa");
          for (let y = 46; y < 82; y += 10) H2.r(286, y, 10, 4, "#e0383b");
          H2.r(284, 34, 14, 6, "#2a2e36");
          H2.r(287, 35, 8, 4, "#fff6d6");
          H2.wheel("#2a2e36", "#77c3ff", "STORM CLIFF");
        },
        back(D) {
          const an = D.T * 1.2, dx = Math.cos(an);
          D.lighter();
          D.a(0.18 * Math.abs(dx));
          D.poly([[291, 37], [291 + dx * 200, 20], [291 + dx * 200, 54]], "#fff6d6");
          D.a(1);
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
          D.a(0.55);
          for (let i = 0; i < 110; i++) {
            const k = (D.T * 2.2 + i * 0.091) % 1, x = i * 43 % 360 - k * 40, y = k * 200 - 10;
            D.r(x, y, 1, 5, "#a8b8d0");
          }
          D.a(1);
        }
      }
    ];
    return THEMES;
  })();

  // ../CrankHog/src/renderer/src/features/battles/arena/stage.js
  var AW = 320;
  var AH = 180;
  var TC = { sprint: "#e88826", climb: "#37b858", diesel: "#2997fe", spin: "#a26ad5" };
  var TL = { sprint: "#ffd08a", climb: "#a8f0b8", diesel: "#9fd2ff", spin: "#dcb8ff" };
  var ME = { x: 92, y: 158, rx: 34, ry: 9, h: 62 };
  var FOE = { x: 234, y: 112, rx: 24, ry: 6, h: 40 };
  var seed = 11;
  var rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  var PAD = ["#5d6a86", "#46516b", "#39435c", "#0d1120"];
  var BUILT = {};
  function stadium(id = "pen") {
    if (BUILT[id]) return BUILT[id];
    const th = ARENA_THEMES.find((t) => t.id === id) || ARENA_THEMES[0];
    const c = document.createElement("canvas");
    c.width = AW;
    c.height = AH;
    const g = c.getContext("2d");
    seed = 11;
    const crowd = [];
    const H2 = {
      rnd,
      r: (x, y, w, h, f) => {
        g.fillStyle = f;
        g.fillRect(x, y, w, h);
      },
      ell: (x, y, rx, ry, f) => {
        g.fillStyle = f;
        g.beginPath();
        g.ellipse(x, y, rx, ry, 0, 0, 7);
        g.fill();
      },
      crowd: (x, y, shirt, skin) => crowd.push({ x, y, shirt, skin, ph: rnd() * 6.28, hype: rnd() }),
      wheel: (bg, fg, label) => {
        for (let k = 0; k < 4; k++) {
          g.globalAlpha = 0.22;
          g.fillStyle = Object.values(TC)[k];
          g.beginPath();
          g.moveTo(160, 132);
          g.ellipse(160, 132, 46, 13, 0, k * Math.PI / 2, (k + 1) * Math.PI / 2);
          g.fill();
        }
        g.globalAlpha = 1;
        g.fillStyle = bg;
        g.beginPath();
        g.ellipse(160, 132, 30, 8, 0, 0, 7);
        g.fill();
        g.globalAlpha = 0.55;
        g.fillStyle = fg;
        g.font = `700 ${label.length > 9 ? 6 : 8}px Saira, sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(label, 160, 132);
        g.globalAlpha = 1;
      },
      dome: (col) => {
        g.strokeStyle = col;
        g.globalAlpha = 0.5;
        g.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
          const x = i / 10 * AW;
          g.beginPath();
          g.moveTo(x, 86);
          g.quadraticCurveTo(160 + (x - 160) * 0.3, -30, 160, -10);
          g.stroke();
        }
        for (let j = 0; j < 4; j++) {
          g.beginPath();
          g.ellipse(160, 86, 170 - j * 30, 70 - j * 22, 0, Math.PI, 2 * Math.PI);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
    };
    th.bg(H2);
    const pad = th.pad || PAD;
    [ME, FOE].forEach((p) => {
      const k = p === ME ? 1 : 0.7;
      g.fillStyle = pad[3];
      g.beginPath();
      g.ellipse(p.x, p.y + 6 * k, p.rx + 2, p.ry + 2, 0, 0, 7);
      g.fill();
      g.fillStyle = pad[2];
      g.fillRect(p.x - p.rx, p.y, p.rx * 2, 6 * k);
      g.fillStyle = pad[3];
      for (let i = -p.rx; i < p.rx; i += 6) g.fillRect(p.x + i, p.y, 1, 6 * k);
      g.fillStyle = pad[1];
      g.beginPath();
      g.ellipse(p.x, p.y + 6 * k, p.rx, p.ry, 0, 0, Math.PI);
      g.fill();
      g.fillStyle = pad[0];
      g.beginPath();
      g.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, 7);
      g.fill();
      g.fillStyle = pad[1];
      g.beginPath();
      g.ellipse(p.x, p.y, p.rx * 0.8, p.ry * 0.8, 0, 0, 7);
      g.fill();
    });
    return BUILT[id] = { c, crowd, th };
  }
  var ribbon = (txt) => {
    const c = document.createElement("canvas"), g = c.getContext("2d");
    g.font = "700 8px Saira, sans-serif";
    const w = Math.ceil(g.measureText(txt).width) + 40;
    c.width = w;
    c.height = 10;
    g.font = "700 8px Saira, sans-serif";
    g.textBaseline = "middle";
    g.fillStyle = "#f2c23a";
    g.fillText(txt, 0, 5.5);
    return c;
  };
  function createArena(cv, opts = {}) {
    const ctx = cv.getContext("2d"), S = 3;
    cv.width = AW * S;
    cv.height = AH * S;
    const layer = document.createElement("canvas");
    layer.width = cv.width;
    layer.height = cv.height;
    let ARN = stadium(opts.theme || "pen"), BG = ARN.c, CROWD = ARN.crowd, th = ARN.th;
    let visible = true, stopped = false;
    const reduce = opts.reduce ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BEATS2 = { sprint: "diesel", diesel: "climb", climb: "spin", spin: "sprint" };
    const mk = (v, base, side) => {
      const k = v.img.height ? v.img.height : 16, h = Math.round(k * (side > 0 ? 2.2 : 1.5));
      return { k: v.id, img: v.img, at: { ...base, h }, lift: v.flies ? side > 0 ? 26 : 18 : 0, side, ox: 0, oy: 0, rot: 0, sc: 1, flash: 0, alpha: 1, legs: v.pct, shown: v.pct, lag: v.pct, n: v.name, sp: v.kind, t: v.type, lv: v.level, guard: 0, pending: [], clean: 1 };
    };
    let me = null, foe = null;
    let clock = 0, speed = 1;
    const waits = [], tws = [];
    const wait = (ms) => new Promise((res) => waits.push([clock + ms / 1e3, res]));
    const tween = (o, k, to, ms, ease2 = (t) => 1 - (1 - t) ** 3) => new Promise((res) => tws.push({ o, k, from: o[k], to, t0: clock, d: ms / 1e3, ease: ease2, res }));
    const both = (...p) => Promise.all(p);
    const parts = [], fx = [], texts = [];
    let shake = 0, flashA = 0, flashC = "#fff", dark = 0, bars = 0, banner = null, hype = 0, pyroT = -9, ribbonX = 0;
    const bump = (a) => {
      if (!reduce) shake = Math.max(shake, a);
    };
    const flash = (c, a) => {
      if (!reduce) {
        flashC = c;
        flashA = Math.min(0.22, a);
      }
    };
    const P = (x, y, o = {}) => parts.push({ x, y, vx: o.vx || 0, vy: o.vy || 0, g: (o.g || 0) * (th.lowg ? 0.3 : 1), life: o.life || 0.6, t: 0, s: o.s || 2, c: o.c || "#fff", drag: o.drag || 0.96, glow: o.glow, shrink: o.shrink !== false });
    const burst = (x, y, n, col, sp = 80, o = {}) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.28, v = sp * (0.3 + Math.random());
        P(x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v * (o.flat || 1) - (o.up || 0), g: o.g || 0, life: 0.3 + Math.random() * (o.life || 0.6), s: o.s || 1 + Math.floor(Math.random() * 3), c: Array.isArray(col) ? col[i % col.length] : col, glow: o.glow });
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
        ring(g, cx, cy, 6 + t * (o.big ? 70 : 34), 1 - t, TL[type], 3);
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
    const ring = (g, x, y, r, a, col, w = 2) => {
      g.globalAlpha = Math.max(0, a);
      g.strokeStyle = col;
      g.lineWidth = w * S;
      g.beginPath();
      g.ellipse(x * S, y * S, r * S, r * 0.42 * S, 0, 0, 7);
      g.stroke();
      g.globalAlpha = 1;
    };
    const glow = (g, x, y, r, col, a = 1) => {
      const gr = g.createRadialGradient(x * S, y * S, 0, x * S, y * S, r * S);
      gr.addColorStop(0, col);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.globalAlpha = a;
      g.fillStyle = gr;
      g.fillRect((x - r) * S, (y - r) * S, 2 * r * S, 2 * r * S);
      g.globalAlpha = 1;
    };
    const bolt = (g, x1, y1, x2, y2, col, w = 2, jit = 8) => {
      g.strokeStyle = col;
      g.lineWidth = w * S;
      g.beginPath();
      g.moveTo(x1 * S, y1 * S);
      const n = 7;
      for (let i = 1; i < n; i++) {
        const t = i / n;
        g.lineTo((x1 + (x2 - x1) * t + (Math.random() - 0.5) * jit) * S, (y1 + (y2 - y1) * t + (Math.random() - 0.5) * jit) * S);
      }
      g.lineTo(x2 * S, y2 * S);
      g.stroke();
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
          g.fillRect((a.at.x + a.ox - a.side * (10 + Math.random() * 60)) * S, y * S, (20 + Math.random() * 40) * S, S);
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
        P(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 60, vy: -Math.sin(an) * 40, life: 0.25, c: col, s: 2, glow: true });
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
          ring(g, d.at.x, d.at.y, 10 + t * 50, 1 - t, "#ffd08a", 3);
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
          g.fillStyle = "#0a0f0c";
          for (let i = 0; i < 6; i++) {
            const an = i * 1.05;
            g.fillRect((d.at.x + Math.cos(an) * t * 26) * S, (d.at.y + Math.sin(an) * t * 7) * S, 3 * S, S);
          }
        }, false);
        for (let i = 0; i < 5; i++) {
          const sx = d.at.x - 18 + i * 9, h = 18 + i % 2 * 12;
          FX(0.9, (g, t) => {
            const k = t < 0.2 ? t / 0.2 : t > 0.75 ? (1 - t) / 0.25 : 1;
            g.fillStyle = "#5b4a36";
            g.beginPath();
            g.moveTo((sx - 5) * S, d.at.y * S);
            g.lineTo(sx * S, (d.at.y - h * k) * S);
            g.lineTo((sx + 5) * S, d.at.y * S);
            g.fill();
            g.fillStyle = "#8a7656";
            g.beginPath();
            g.moveTo((sx - 1) * S, d.at.y * S);
            g.lineTo(sx * S, (d.at.y - h * k) * S);
            g.lineTo((sx + 2) * S, d.at.y * S);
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
          const k = Math.min(1, t * 1.6), x = ball.x + (d.at.x - ball.x) * k, y = ball.y + (d.at.y - 12 - ball.y) * k, R = 12 - 4 * k;
          ball.r += 0.4;
          g.save();
          g.translate(x * S, y * S);
          g.rotate(ball.r);
          g.fillStyle = "#6a5a44";
          g.beginPath();
          g.arc(0, 0, R * S, 0, 7);
          g.fill();
          g.fillStyle = "#8a7656";
          g.fillRect(-R * 0.6 * S, -R * 0.6 * S, R * 0.5 * S, R * 0.4 * S);
          g.fillStyle = "#4a3d2e";
          g.fillRect(R * 0.1 * S, R * 0.2 * S, R * 0.5 * S, R * 0.3 * S);
          g.restore();
          if (k < 1) P(x, y + R, { vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 30, g: 120, c: "#9a8f7a", life: 0.5 });
        });
        await wait(620);
        await hit(a, d, 80, "climb", { big: false });
        say("Guard down", d.at.x, d.at.y - d.at.h - 26, "#ff8a88", 9);
      },
      "Dig in": async (a) => {
        a.guard = 1;
        bump(3);
        await FX(0.7, (g, t) => {
          const h = 44 * Math.min(1, t * 2.5);
          for (let i = -2; i <= 2; i++) {
            const x = a.at.x + a.side * 34 + i * 2, y = a.at.y - 8 + Math.abs(i) * 4;
            g.fillStyle = i % 2 ? "#5b4a36" : "#6a5a44";
            g.fillRect((x - 4) * S, (y - h) * S, 8 * S, h * S);
            g.fillStyle = "#8a7656";
            g.fillRect((x - 4) * S, (y - h) * S, 8 * S, 2 * S);
          }
        });
        say("Guard up", a.at.x, a.at.y - a.at.h - 12, "#a8f0b8", 10);
        a.wall = true;
      },
      Switchback: async (a, d) => {
        for (let i = 0; i < 3; i++) {
          const [x, y] = centre(d), sx = a.at.x + a.side * 20, sy = a.at.y - 30;
          await FX(0.22, (g, t) => {
            const zx = sx + (x - sx) * t, zy = sy + (y - sy) * t + Math.sin(t * 9) * 12;
            g.fillStyle = "#8a7656";
            g.fillRect((zx - 3) * S, (zy - 3) * S, 6 * S, 6 * S);
            P(zx, zy, { c: "#a8f0b8", life: 0.25, s: 2, glow: true });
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
            const k = t, px = sx + (x - sx) * k, py = sy + (y - sy) * k - Math.sin(k * 3.14) * 30;
            g.fillStyle = "#9fd2ff";
            g.fillRect((px - 2) * S, (py - 3) * S, 4 * S, 5 * S);
            g.fillStyle = "#fff";
            g.fillRect((px - 1) * S, (py - 2) * S, S, S);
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
        for (let i = 0; i < 12; i++) P(a.at.x - a.side * 10, a.at.y - 10, { vx: -a.side * 30, vy: -40 - Math.random() * 30, c: "#c9d6e6", life: 1, s: 4, drag: 0.98 });
        await FX(0.7, (g, t) => {
          const k = Math.min(1, t * 3);
          g.globalCompositeOperation = "lighter";
          const ex = sx + (x - sx) * k, ey = sy + (y - sy) * k;
          for (let w = 10; w > 0; w -= 3) {
            g.strokeStyle = w > 6 ? "#2997fe" : w > 3 ? "#9fd2ff" : "#fff";
            g.lineWidth = w * S * (1 - t * 0.6);
            g.beginPath();
            g.moveTo(sx * S, sy * S);
            g.lineTo(ex * S, ey * S);
            g.stroke();
          }
          for (let i = 0; i < 3; i++) ring(g, sx + (x - sx) * ((t * 3 + i / 3) % 1), sy + (y - sy) * ((t * 3 + i / 3) % 1), 8, 0.8, "#9fd2ff", 1.5);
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
            g.fillRect(x * S, y * S, 16 * S, S);
          }
          g.globalAlpha = 1;
          glow(g, a.at.x, a.at.y - a.at.h / 2, 40, "rgba(41,151,254,.5)", 0.6);
        });
        say("Half damage \xB7 Grit +2", a.at.x, a.at.y - a.at.h - 12, "#9fd2ff", 9);
      },
      "Tempo wall": async (a) => {
        a.guard = 1;
        await FX(0.9, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const x = a.at.x + a.side * 32;
          g.globalAlpha = Math.min(1, t * 3) * 0.8;
          for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) {
            const hx = x + i * 7 - 7 + j % 2 * 3.5, hy = a.at.y - 6 - j * 7;
            g.strokeStyle = "#9fd2ff";
            g.lineWidth = S;
            g.strokeRect((hx - 3) * S, (hy - 3) * S, 6 * S, 6 * S);
          }
          g.globalAlpha = 1;
        });
        say("Sends back a quarter", a.at.x, a.at.y - a.at.h - 12, "#9fd2ff", 9);
        a.wall = "hex";
      },
      Whirl: async (a, d) => {
        const [sx, sy] = centre(a), [x, y] = centre(d);
        for (let i = 0; i < 3; i++) {
          FX(0.45, (g, t) => {
            const px = sx + (x - sx) * t, py = sy + (y - sy) * t;
            g.globalCompositeOperation = "lighter";
            g.save();
            g.translate(px * S, py * S);
            g.rotate(t * 20);
            g.strokeStyle = "#dcb8ff";
            g.lineWidth = 2 * S;
            g.beginPath();
            g.arc(0, 0, 7 * S, 0, 4.5);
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
            g.fillStyle = i % 2 ? "#a26ad5" : "#dcb8ff";
            g.fillRect((x + Math.sin(ph) * w - 3) * S, (y - h) * S, 6 * S, 2 * S);
            g.fillRect((x - Math.sin(ph) * w * 0.7 - 2) * S, (y - h - 2) * S, 4 * S, S);
          }
          g.globalAlpha = 1;
          if (Math.random() < 0.6) P(x + (Math.random() - 0.5) * 30, y - Math.random() * 60, { vx: (Math.random() - 0.5) * 80, vy: -30, c: "#dcb8ff", life: 0.4, glow: true });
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
          for (let i = 0; i < 3; i++) ring(g, x, y + 10 - i * 14, 20 + i * 3, 0.9 - t * 0.5, "#dcb8ff", 1.5);
          for (let i = 0; i < 6; i++) {
            const an = clock * 10 + i;
            P(x + Math.cos(an) * 24, y + Math.sin(an) * 9, { c: "#dcb8ff", life: 0.2, glow: true });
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
            g.fillStyle = "#dcb8ff";
            g.fillRect((x + Math.cos(an) * 30 - 2) * S, (y + Math.sin(an) * 12 - 2) * S, 4 * S, 4 * S);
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
            P(sx + Math.cos(an) * r, sy + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 90, vy: -Math.sin(an) * 54, c: i % 2 ? "#f2c23a" : "#fff", life: 0.3, s: 2, glow: true });
          }
          bump(1.5);
        });
        bump(9);
        flash("#ffe08a", 0.4);
        FX(1.1, (g, t) => {
          g.globalCompositeOperation = "lighter";
          const w = 26 * (1 - t) ** 0.5;
          for (let k = w; k > 0; k -= 5) {
            g.strokeStyle = k > 18 ? "#a8770f" : k > 9 ? "#f2c23a" : "#fff";
            g.lineWidth = k * S;
            g.beginPath();
            g.moveTo(sx * S, sy * S);
            g.lineTo((x + (x - sx) * 0.4) * S, (y + (y - sy) * 0.4) * S);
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
          for (let i = 0; i < 5; i++) P(a.at.x + (Math.random() - 0.5) * 60, a.at.y, { vy: -60 - Math.random() * 60, c: i % 2 ? "#6add88" : "#9fd2ff", life: 0.8, s: 2, glow: true, drag: 1 });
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
              g.lineWidth = 2 * S;
              g.beginPath();
              g.arc(x * S, y * S, rr * S, clock * 12 + r, clock * 12 + r + 3.5);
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
          const px = sx + (x - sx) * t, py = sy + (y - sy) * t;
          glow(g, px, py, 10, "rgba(159,210,255,.9)", 1);
          ring(g, px, py, 6, 1 - t * 0.5, "#9fd2ff", 1.5);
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
    async function moveBeat(b, a, d) {
      a.pending = b.hits.slice();
      a.clean = b.clean;
      a.heal = b.heal ? b.heal.pct : null;
      const name = NAME[b.move] || opts.moveName?.(b.move) || b.move;
      say(`${a.n} used ${name}`, 160, 60, "#eff4fa", 10, { rise: 0, dur: 1.2 });
      await wait(reduce ? 250 : 450);
      const fn = SKILLMOVES[NAME[b.move]] || MOVESET[NAME[b.move]] || (b.hits.length ? MOVESET[GENERIC[a.t]] : null);
      if (fn) await fn(a, d);
      while (a.pending.length) await MOVESET["Push on"](a, d);
      if (b.reflect) {
        const [x, y] = centre(a);
        FX(0.4, (g, t) => {
          g.globalCompositeOperation = "lighter";
          ring(g, x, y, 8 + t * 30, 1 - t, "#9fd2ff", 2);
        });
        a.flash = 1;
        a.legs = b.reflect.pct;
        say(`${b.reflect.damage} sent back`, x, y - 20, "#9fd2ff", 10);
        await wait(300);
        a.flash = 0;
      }
      if (b.heal) a.legs = b.heal.pct;
      a.heal = null;
    }
    async function restBeat(a, why) {
      const [x, y] = centre(a);
      FX(0.9, (g, t) => {
        g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 3; i++) ring(g, a.at.x, a.at.y - 2, 8 + (t + i / 3) % 1 * 24, 1 - (t + i / 3) % 1, "#9aadc4", 1);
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
        ring(g, p.at.x, p.at.y, 6 + t * p.at.rx, 1 - t, TC[p.t], 3);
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
    const short = (n) => {
      const w = n.split(" ")[0].toUpperCase();
      return w.length > 9 ? w.slice(0, 8) : w;
    };
    let busy = Promise.resolve();
    function play(beats, mine) {
      busy = busy.then(async () => {
        if (stopped) return;
        for (const b of beats) {
          if (stopped) return;
          const side = b.side === mine ? 1 : -1, a = side > 0 ? me : foe, d = side > 0 ? foe : me;
          if (b.k === "move" && a && d) await moveBeat(b, a, d);
          else if (b.k === "rest" && a) await restBeat(a, b.why);
          else if (b.k === "bonk" && a) await bonk(a);
          else if (b.k === "in") await comeIn(side, opts.petView(b.pet));
          else if (b.k === "extra" && d) {
            say(b.name, 160, 60, "#eff4fa", 10, { rise: 0, dur: 1.2 });
            a && (a.pending = [{ damage: b.damage, eff: b.eff, blocked: false, pct: b.pct }]);
            await wait(400);
            if (a) await MOVESET[GENERIC[a.t]](a, d);
            else {
              d.legs = b.pct;
              d.flash = 1;
              bump(4);
              await wait(300);
              d.flash = 0;
            }
          } else if (b.k === "win") await winBeat(side);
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
    let rib = ribbon(opts.ribbon || "CRANKHOG PEN  \xB7  CLEAN WINS  \xB7  ");
    const drawPet = (p) => {
      if (!p.img.width) return;
      const h = p.at.h * p.sc, w = p.img.width / p.img.height * h, x = p.at.x + p.ox, y = p.at.y - p.lift + p.oy;
      if (p.ghosts) {
        const n = p.ghosts.length;
        p.ghosts.slice(-6).forEach(([gx, gy], i) => {
          ctx.globalAlpha = 0.12 + i * 0.05;
          ctx.save();
          ctx.translate((p.at.x + gx) * S, 0);
          ctx.scale(p.side, 1);
          ctx.drawImage(p.img, -w / 2 * S, (p.at.y + gy - h) * S, w * S, h * S);
          ctx.restore();
        });
        ctx.globalAlpha = 1;
      }
      ctx.globalAlpha = 0.35 * p.alpha;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.ellipse(p.at.x * S + p.ox * S, (p.at.y - 1) * S, w / 2.6 * S, 3 * S, 0, 0, 7);
      ctx.fill();
      const L = layer.getContext("2d");
      L.setTransform(1, 0, 0, 1, 0, 0);
      L.clearRect(0, 0, layer.width, layer.height);
      L.imageSmoothingEnabled = false;
      L.save();
      L.translate(x * S, (y - h / 2) * S);
      L.rotate(p.rot);
      L.scale(p.side, 1);
      L.drawImage(p.img, -w / 2 * S, -h / 2 * S, w * S, h * S);
      L.restore();
      if (p.flash > 0) {
        L.globalCompositeOperation = "source-atop";
        L.globalAlpha = p.flash * 0.9;
        L.fillStyle = "#fff";
        L.fillRect(0, 0, layer.width, layer.height);
        L.globalCompositeOperation = "source-over";
        L.globalAlpha = 1;
      }
      ctx.globalAlpha = p.alpha;
      ctx.save();
      ctx.drawImage(layer, 0, 0);
      ctx.restore();
      ctx.globalAlpha = 1;
    };
    const plate = (p, x, y, w, alignR) => {
      ctx.save();
      ctx.fillStyle = "rgba(11,20,40,.88)";
      ctx.strokeStyle = "#32425a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x * S, y * S, w * S, 27 * S, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = TC[p.t];
      ctx.fillRect((alignR ? x + w - 3 : x) * S, y * S, 3 * S, 27 * S);
      ctx.fillStyle = "#eff4fa";
      ctx.font = `700 ${9 * S}px Saira, sans-serif`;
      ctx.textBaseline = "top";
      ctx.fillText(p.n, (x + 7) * S, (y + 3) * S);
      ctx.font = `600 ${5 * S}px "Atkinson Hyperlegible Next", sans-serif`;
      ctx.fillStyle = "#9aadc4";
      ctx.textAlign = "right";
      ctx.fillText(p.sp && p.sp !== p.n ? `${p.sp} \xB7 Lv ${p.lv}` : `Lv ${p.lv}`, (x + w - 7) * S, (y + 5) * S);
      ctx.textAlign = "left";
      const bw = w - 14;
      ctx.fillStyle = "#0b1428";
      ctx.fillRect((x + 7) * S, (y + 16) * S, bw * S, 4 * S);
      ctx.fillStyle = "#ff8a88";
      ctx.fillRect((x + 7) * S, (y + 16) * S, bw * p.lag / 100 * S, 4 * S);
      ctx.fillStyle = p.shown < 25 ? "#ff8a88" : p.shown < 50 ? "#fdc357" : "#6add88";
      ctx.fillRect((x + 7) * S, (y + 16) * S, bw * p.shown / 100 * S, 4 * S);
      ctx.fillStyle = "#9aadc4";
      ctx.font = `600 ${4 * S}px "Atkinson Hyperlegible Next", sans-serif`;
      ctx.fillText(`Legs ${Math.round(p.shown)} %`, (x + 7) * S, (y + 21.5) * S);
      ctx.restore();
    };
    let last = performance.now(), T = 0;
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
      T += real;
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
      const sx = (Math.random() - 0.5) * shake * S, sy = (Math.random() - 0.5) * shake * S;
      ctx.setTransform(1, 0, 0, 1, sx, sy);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(BG, 0, 0, AW * S, AH * S);
      if (th.crowd) CROWD.forEach((c) => {
        const up = !reduce && Math.sin(T * (4 + c.hype * 6) + c.ph) > 1 - hype * 1.4 - 0.08 ? 1 : 0;
        ctx.fillStyle = c.shirt;
        ctx.fillRect(c.x * S, (c.y + 3 - up) * S, 3 * S, 4 * S);
        ctx.fillStyle = c.skin;
        ctx.fillRect((c.x + 0.5) * S, (c.y + 1 - up) * S, 2 * S, 2 * S);
        if (up && c.hype > 0.5) {
          ctx.fillRect((c.x - 1) * S, (c.y - 1) * S, S, 3 * S);
          ctx.fillRect((c.x + 3) * S, (c.y - 1) * S, S, 3 * S);
        }
      });
      const nflash = reduce || !th.crowd ? 0 : Math.floor(hype * 8);
      ctx.fillStyle = "#fff";
      for (let i = 0; i < nflash; i++) if (Math.random() < 0.15) {
        const fx2 = Math.random() * AW, fy = 26 + Math.random() * 46;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(fx2 * S, fy * S, S, S);
        ctx.globalAlpha = 0.25;
        ctx.fillRect((fx2 - 1) * S, (fy - 1) * S, 3 * S, 3 * S);
      }
      ctx.globalAlpha = 1;
      if (th.board) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(114 * S, 4 * S, 92 * S, 26 * S);
        ctx.clip();
        ctx.fillStyle = "#0b1430";
        ctx.fillRect(114 * S, 4 * S, 92 * S, 26 * S);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = TC[me.t];
        ctx.font = `700 ${7 * S}px Saira, sans-serif`;
        ctx.fillText(short(me.n), 136 * S, 11 * S);
        ctx.fillStyle = TC[foe.t];
        ctx.fillText(short(foe.n), 184 * S, 11 * S);
        ctx.fillStyle = "#eff4fa";
        ctx.fillText("VS", 160 * S, 11 * S);
        ctx.font = `700 ${9 * S}px Saira, sans-serif`;
        ctx.fillStyle = "#f2c23a";
        ctx.fillText(`${Math.round(me.shown)}  \xB7  ${Math.round(foe.shown)}`, 160 * S, 22 * S);
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = "#000";
        for (let y = 4; y < 30; y += 1) ctx.fillRect(114 * S, y * S + S - 1, 92 * S, 1);
        ctx.restore();
        ctx.globalAlpha = 1;
        ctx.textAlign = "left";
      }
      if (th.ribbon) {
        ribbonX = (ribbonX + real * 30) % rib.width;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 76 * S, AW * S, 9 * S);
        ctx.clip();
        for (let x = -ribbonX; x < AW; x += rib.width) ctx.drawImage(rib, x * S, 75.5 * S, rib.width * S, 10 * S);
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = "#05070f";
        for (let x = 0; x < AW * S; x += S) ctx.fillRect(x, 76 * S, 1, 9 * S);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = "lighter";
      if (th.beams) [[13, 1], [307, -1]].forEach(([x, d], i) => {
        const sw = reduce ? 0 : Math.sin(T * 0.5 + i * 2) * 18;
        const gr = ctx.createLinearGradient(0, 7 * S, 0, AH * S);
        gr.addColorStop(0, "rgba(255,246,214,.26)");
        gr.addColorStop(1, "rgba(255,246,214,0)");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo((x - 6) * S, 7 * S);
        ctx.lineTo((x + 6) * S, 7 * S);
        ctx.lineTo((x + d * 160 + sw) * S, AH * S);
        ctx.lineTo((x + d * 80 + sw) * S, AH * S);
        ctx.fill();
        glow(ctx, x, 7, 14, "rgba(255,246,214,.9)", 0.8);
      });
      [[ME, me], [FOE, foe]].forEach(([p, q]) => {
        const pulse = 0.55 + 0.25 * Math.sin(T * 3 + p.x);
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = TC[q.t];
        ctx.lineWidth = 2 * S;
        ctx.beginPath();
        ctx.ellipse(p.x * S, p.y * S, p.rx * S, p.ry * S, 0, 0, 7);
        ctx.stroke();
        glow(ctx, p.x, p.y, p.rx * 1.2, TC[q.t], 0.25 * pulse);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (clock - pyroT < 1.4 && !reduce && th.pyro) [40, 110, 210, 280].forEach((x) => {
        for (let i = 0; i < 3; i++) P(x + (Math.random() - 0.5) * 3, 78, { vy: -120 - Math.random() * 90, vx: (Math.random() - 0.5) * 20, c: ["#fff6d6", "#fdc357", "#e88826", "#e0383b"][Math.floor(Math.random() * 4)], life: 0.5, s: 3, glow: true, drag: 0.97 });
      });
      if (api.dark > 0) {
        ctx.fillStyle = `rgba(3,5,12,${api.dark})`;
        ctx.fillRect(-20, -20, cv.width + 40, cv.height + 40);
      }
      D.T = T;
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
        if (!p.wall) return;
        ctx.save();
        ctx.globalAlpha = 0.85;
        if (p.wall === "hex") {
          ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = "#9fd2ff";
          ctx.lineWidth = S;
          for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) ctx.strokeRect((p.at.x + p.side * 32 + i * 7 - 10 + j % 2 * 3.5) * S, (p.at.y - 9 - j * 7) * S, 6 * S, 6 * S);
        } else for (let i = -2; i <= 2; i++) {
          const x = p.at.x + p.side * 34 + i * 2, y = p.at.y - 8 + Math.abs(i) * 4;
          ctx.fillStyle = i % 2 ? "#5b4a36" : "#6a5a44";
          ctx.fillRect((x - 4) * S, (y - 44) * S, 8 * S, 44 * S);
          ctx.fillStyle = "#8a7656";
          ctx.fillRect((x - 4) * S, (y - 44) * S, 8 * S, 2 * S);
        }
        ctx.restore();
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
        const k = 1 - p.t / p.life, s = Math.max(1, Math.round(p.s * (p.shrink ? 0.4 + 0.6 * k : 1)));
        if (p.glow) ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.fillStyle = p.c;
        ctx.fillRect(Math.round(p.x) * S, Math.round(p.y) * S, s * S, s * S);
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
        ctx.translate(t.x * S, (t.y - t.rise * k) * S);
        ctx.scale(pop, pop);
        ctx.font = `800 ${t.size * S}px Saira, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 2.5 * S;
        ctx.strokeStyle = t.stroke;
        ctx.strokeText(t.txt, 0, 0);
        ctx.fillStyle = t.col;
        ctx.fillText(t.txt, 0, 0);
        ctx.restore();
      }
      if (api.bars > 0) {
        ctx.fillStyle = "#000";
        ctx.fillRect(-20, -20, cv.width + 40, 22 * S * api.bars + 20);
        ctx.fillRect(-20, cv.height - 22 * S * api.bars, cv.width + 40, 22 * S * api.bars + 20);
      }
      if (banner) {
        const k = Math.min(1, (clock - banner.t0) / 0.35), x = -120 + 280 * (1 - (1 - k) ** 3);
        ctx.save();
        ctx.translate(x * S, 40 * S);
        ctx.transform(1, 0, -0.25, 1, 0, 0);
        ctx.fillStyle = TC[banner.type];
        ctx.fillRect(-110 * S, -12 * S, 220 * S, 24 * S);
        ctx.fillStyle = "#05070f";
        ctx.fillRect(-110 * S, 8 * S, 220 * S, 4 * S);
        ctx.font = `800 ${16 * S}px Saira, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#05070f";
        ctx.fillText(banner.txt.toUpperCase(), 1.5 * S, -0.5 * S);
        ctx.fillStyle = "#fff";
        ctx.fillText(banner.txt.toUpperCase(), 0, -2 * S);
        ctx.font = `700 ${5 * S}px "Atkinson Hyperlegible Next", sans-serif`;
        ctx.fillStyle = "#eff4fa";
        ctx.fillText("POWER SKILL", 0, -17 * S);
        ctx.restore();
      }
      if (flashA > 0.01) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = flashA;
        ctx.fillStyle = flashC;
        ctx.fillRect(0, 0, cv.width, cv.height);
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
      P: (x, y, o) => P(x, y, o),
      r: (x, y, w, h, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S);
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
        ctx.ellipse(x * S, y * S, rx * S, ry * S, 0, 0, 7);
        ctx.fill();
      },
      glow: (x, y, r, c, al) => glow(ctx, x, y, r, c, al),
      poly: (pts, c) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        pts.forEach(([x, y], i) => i ? ctx.lineTo(x * S, y * S) : ctx.moveTo(x * S, y * S));
        ctx.fill();
      },
      zap: (x1, y1, x2, y2, c) => bolt(ctx, x1, y1, x2, y2, c, 2, 16),
      text: (t, x, y, c, size) => {
        ctx.font = `700 ${size * S}px Saira, sans-serif`;
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        ctx.fillStyle = c;
        ctx.fillText(t, x * S, y * S);
      }
    };
    function setTheme(id) {
      ARN = stadium(id);
      BG = ARN.c;
      CROWD = ARN.crowd;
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
    io?.observe(cv);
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
        rib = ribbon(txt);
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
  var made = /* @__PURE__ */ new Map();
  function picture(id) {
    const had = made.get(id);
    if (had) return had;
    const c = document.createElement("canvas");
    const a = arenaPetArt(id);
    c.width = a?.art.w ?? 16;
    c.height = a?.art.h ?? 16;
    const ctx = c.getContext("2d");
    if (ctx && a) {
      const img = new ImageData(a.art.w, a.art.h);
      new Uint32Array(img.data.buffer).set(a.art.px);
      ctx.putImageData(img, 0, 0);
    } else if (ctx) {
      ctx.fillStyle = "#9aadc4";
      ctx.fillRect(4, 4, 8, 8);
    }
    const got = { img: c, flies: a?.flies ?? false };
    made.set(id, got);
    return got;
  }
  function stagePet(p) {
    const { img, flies } = picture(p.id);
    return { ...p, kind: petKind(p.id)?.name ?? p.name, img, flies };
  }
  return __toCommonJS(arena_entry_exports);
})();
