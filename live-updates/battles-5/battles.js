var Battles = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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

  // entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    BANKABLE: () => BANKABLE,
    BATTLE_TYPES: () => BATTLE_TYPES,
    BEATS: () => BEATS,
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
    GRIT_A_ROUND: () => GRIT_A_ROUND,
    GYMS: () => GYMS,
    GYM_MAX_ROUNDS: () => GYM_MAX_ROUNDS,
    HARDEST_UNLOCK_MIN: () => HARDEST_UNLOCK_MIN,
    K: () => K,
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
    PET_KINDS: () => PET_KINDS,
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
    askSeconds: () => askSeconds,
    bankRide: () => bankRide,
    bankSavedRide: () => bankSavedRide,
    battleFtp: () => battleFtp,
    boutView: () => boutView,
    canUse: () => canUse,
    catchBonus: () => catchBonus,
    charges: () => charges,
    chargesFor: () => chargesFor,
    clampLevel: () => clampLevel,
    cleanFromInBand: () => cleanFromInBand,
    costOf: () => costOf,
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
    mergePens: () => mergePens,
    moveById: () => moveById,
    movesForType: () => movesForType,
    newBout: () => newBout,
    nextLook: () => nextLook,
    onPoints: () => onPoints,
    other: () => other,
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
    spend: () => spend,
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
    tireTeam: () => tireTeam,
    turnProblem: () => turnProblem,
    wildPet: () => wildPet,
    wildTurn: () => wildTurn,
    wildTurnProblem: () => wildTurnProblem,
    xpForLevel: () => xpForLevel
  });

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
  var NO_MODS = { guardUp: 0, snapUp: 0, snapDown: 0, guardDown: 0, gritTax: 0, doubleHits: 0, blockAll: 0 };
  function petForBout(def, opts = {}) {
    const level = opts.level ?? (opts.levelCap !== void 0 ? Math.min(def.level, opts.levelCap) : def.level);
    const stats = statsAt(def.base, level, def.unlockMin);
    return { id: def.id, name: def.name, type: def.type, level, stats, legs: stats.legs, moves: [...def.moves.filter((id) => id !== PUSH_ON).slice(0, 5), PUSH_ON] };
  }
  function newBout(a, b) {
    if (!a.length || !b.length) throw new Error("A bout needs a pet on each side");
    const side = (pets) => ({ pets: pets.slice(0, TEAM_SIZE), active: 0, grit: START_GRIT, mods: NO_MODS });
    return { a: side(a), b: side(b), round: 1, winner: null };
  }
  var other = (s) => s === "a" ? "b" : "a";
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
    for (const side of [first, other(first)]) {
      const act = acts[side];
      if (!act) continue;
      const me = live[side];
      if (me.pets[me.active].legs <= 0) continue;
      if (said[side]) log.push(said[side]);
      const foeId = other(side);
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
          const eff = effectiveness(move.type, target.type);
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
      const foeId = other(x.side);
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
      winner = other(side);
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
  var PET_KINDS = [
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
  var petKind = (id) => PET_KINDS.find((k) => k.id === id);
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
    const pets = (team) => team.slice(0, 3).map((p) => {
      const def = petDef(p.id, clampLevel(p.level));
      if (!def) throw new Error(`Unknown pet ${p.id}`);
      return petForBout(def, setup.ranked ? { level: RANKED_LEVEL } : {});
    });
    return newBout(pets(setup.a), pets(setup.b));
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
      const pets = bout[side].pets;
      return pets.reduce((a, p) => a + Math.max(0, p.legs), 0) / Math.max(1, pets.reduce((a, p) => a + p.stats.legs, 0));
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
  var possibleKinds = (minutes) => PET_KINDS.filter((k) => k.unlockMin <= minutes);
  function encounterChance(possible, owned) {
    if (!possible.length) return 0;
    const fresh = possible.filter((k) => !owned.has(k.id)).length;
    return Math.min(CHANCE_MAX, CHANCE_BASE + CHANCE_PER_NEW * fresh);
  }
  var topLevel = (team) => team.reduce((a, p) => Math.max(a, clampLevel(p.level)), STARTER_LEVEL);
  function encounterFor(ride, minutes, owned, team) {
    if (!ride.real || !(ride.km >= ENCOUNTER_FROM_KM)) return null;
    const possible = possibleKinds(minutes);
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
  function penAfterRide(pen, ride, minutes, team, now) {
    if (pen.rides.includes(ride.id)) return { pen, met: null };
    const rides = [...pen.rides, ride.id].slice(-PEN_KEPT_RIDES);
    const waiting = pen.encounters.filter((e) => isOpen(e, now)).length;
    const owned = new Set(pen.pets.map((p) => p.kind));
    const met = waiting < MAX_OPEN ? encounterFor(ride, minutes, owned, team) : null;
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
    return left.length ? { ...pen, tired: Object.fromEntries(left) } : { pets: pen.pets, encounters: pen.encounters, rides: pen.rides };
  }
  var isTired = (pen, uid) => uid in (pen.tired ?? {});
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
  function nextLook(pets, kind2) {
    const used = new Set(pets.filter((p) => p.kind === kind2).map((p) => p.look));
    return LOOKS.find((l) => !used.has(l)) ?? LOOKS[pets.filter((p) => p.kind === kind2).length % LOOKS.length];
  }
  function defaultName(pets, kind2) {
    const name = petKind(kind2)?.name ?? "Pet";
    const n = pets.filter((p) => p.kind === kind2).length;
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
    const pets = Array.isArray(v.pets) ? v.pets.map(readCaught).filter((p) => !!p) : [];
    const encounters = Array.isArray(v.encounters) ? v.encounters.map(readEncounter).filter((e) => !!e) : [];
    const rides = Array.isArray(v.rides) ? v.rides.filter((r) => typeof r === "string").slice(-PEN_KEPT_RIDES) : [];
    const tired = typeof v.tired === "object" && v.tired !== null ? Object.entries(v.tired).filter(([, at]) => num(at)) : [];
    return tired.length ? { pets, encounters, rides, tired: Object.fromEntries(tired) } : { pets, encounters, rides };
  }
  function mergePens(a, b) {
    const pets = /* @__PURE__ */ new Map();
    for (const p of [...a.pets, ...b.pets]) {
      const had = pets.get(p.uid);
      pets.set(p.uid, !had || p.xp > had.xp ? p : had);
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
    const out = { pets: [...pets.values()], encounters: [...encounters.values()], rides };
    return Object.keys(tired).length ? { ...out, tired } : out;
  }
  var chargesFor = (bank, moveId) => moveById(moveId)?.free ? Infinity : charges(bank, moveId);

  // ../CrankHog/src/core/battles/gyms.ts
  var GYMS = [
    { id: "gym.yard", leader: "Nell", place: "The farm yard", type: "spin", level: 5, team: ["pet.pigeon", "pet.pigeon", "pet.dog"], says: "Everyone starts here. Most leave in a hurry." },
    { id: "gym.quay", leader: "Rook", place: "The harbour wall", type: "climb", level: 10, team: ["pet.crab", "pet.crab", "pet.pigeon"], says: "My crabs don\u2019t move. You\u2019ll have to move them." },
    { id: "gym.green", leader: "Mags", place: "The village green", type: "sprint", level: 16, team: ["pet.goose", "pet.dog", "pet.goose"], says: "The geese are not mine. They just follow me." },
    { id: "gym.mill", leader: "Otto", place: "The old mill", type: "diesel", level: 22, team: ["pet.ducks", "pet.ghost", "pet.ducks"], says: "Slow and steady. Then slower. Then you lose." },
    { id: "gym.mast", leader: "Iris", place: "The radio mast", type: "spin", level: 30, team: ["pet.drone", "pet.ufo", "pet.drone"], says: "I\u2019ve been filming you since you turned in." },
    { id: "gym.quarry", leader: "Brannock", place: "The quarry", type: "climb", level: 40, team: ["pet.hatchling", "pet.drake", "pet.crab"], says: "Everything here is uphill. Including me." },
    { id: "gym.flats", leader: "Wren", place: "The salt flats", type: "sprint", level: 52, team: ["pet.geese", "pet.dog", "pet.goose"], says: "Blink and it\u2019s over. I never blink." },
    { id: "gym.peak", leader: "The Warden", place: "The summit hut", type: "climb", level: 65, team: ["pet.drake", "pet.ghost", "pet.dragon"], says: "Nobody rides up here by accident." }
  ];
  var gymById = (id) => GYMS.find((g) => g.id === id);
  function leaderPets(gym) {
    const pets = [];
    for (const id of gym.team) {
      const def = petDef(id, gym.level);
      if (!def) return null;
      pets.push(petForBout(def));
    }
    return pets;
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

  // ../CrankHog/src/core/battles/rating.ts
  var START_RATING = 1200;
  var K = 32;
  var expected = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
  function ratingSwing(winner, loser, weight = 1) {
    return Math.max(1, Math.round(K * weight * (1 - expected(winner, loser))));
  }
  return __toCommonJS(entry_exports);
})();
