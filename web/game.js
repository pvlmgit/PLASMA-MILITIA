(() => {
  'use strict';

  // =========================================================================
  // 1. PERSISTENT LOCAL SAVE (Profile, Settings, Campaign Levels 1-6)
  // =========================================================================
  const SAVE_KEY = 'plasma_militia_v9';
  const HELMET_COLORS = ['#d4962a', '#cbd5e1', '#64748b', '#b83b3b', '#475569', '#e2e8f0'];

  const HUD_PRESETS = {
    thumb: {
      leftStick:  { x: 10, y: 76, s: 1.0 },
      jet:        { x: 10, y: 46, s: 1.0 },
      slomo:      { x: 21, y: 64, s: 0.90 },
      power:      { x: 21, y: 82, s: 0.92 },
      dash:       { x: 75, y: 46, s: 0.90 },
      reload:     { x: 72, y: 65, s: 0.90 },
      grenade:    { x: 74, y: 83, s: 0.92 },
      rightStick: { x: 90, y: 76, s: 1.0 }
    },
    claw: {
      leftStick:  { x: 10, y: 76, s: 1.0 },
      jet:        { x: 16, y: 28, s: 1.05 },
      slomo:      { x: 26, y: 28, s: 0.90 },
      power:      { x: 36, y: 28, s: 0.92 },
      dash:       { x: 84, y: 28, s: 0.95 },
      reload:     { x: 74, y: 66, s: 0.90 },
      grenade:    { x: 75, y: 84, s: 0.92 },
      rightStick: { x: 90, y: 76, s: 1.0 }
    }
  };

  const CHARACTERS = [
    { id: 'viper',     name: 'VIPER-01',       price: 0,     vipTier: 0, hp: 120, shield: 50,  spd: 1.08, dmg: 1.02, fuel: 105, power: 'OVERDRIVE',      pDesc: '4s Rapid Fire + Speed Surge',        cd: 11 },
    { id: 'aegis',     name: 'AEGIS TITAN',    price: 3500,  vipTier: 0, hp: 175, shield: 85,  spd: 0.94, dmg: 1.05, fuel: 100, power: 'IRON DOME',      pDesc: '5s Full Shield + 60% Armor',         cd: 13 },
    { id: 'spectre',   name: 'SPECTRE GHOST',  price: 5000,  vipTier: 0, hp: 115, shield: 50,  spd: 1.15, dmg: 1.14, fuel: 110, power: 'PHASE CLOAK',    pDesc: '4s Stealth Cloak + 2x Ambush',       cd: 12 },
    { id: 'pyro',      name: 'PYRO BLAZE',     price: 6000,  vipTier: 0, hp: 130, shield: 55,  spd: 1.04, dmg: 1.12, fuel: 135, power: 'NOVA BLAST',     pDesc: '360° Shockwave Blast Around You',    cd: 10 },
    { id: 'vanguard',  name: 'IRON VANGUARD',  price: 6500,  vipTier: 0, hp: 160, shield: 75,  spd: 0.98, dmg: 1.08, fuel: 115, power: 'IRON DOME',      pDesc: '5s Full Shield + 60% Armor',         cd: 13 },
    { id: 'kestrel',   name: 'KESTREL HAWK',   price: 7000,  vipTier: 0, hp: 120, shield: 55,  spd: 1.18, dmg: 1.10, fuel: 155, power: 'OVERDRIVE',      pDesc: '4s Rapid Fire + Aerial Speed',       cd: 11 },
    { id: 'reaper',    name: 'REAPER-09',      price: 7500,  vipTier: 0, hp: 125, shield: 60,  spd: 1.12, dmg: 1.18, fuel: 115, power: 'VAMPIRIC SURGE', pDesc: 'Instant +60 HP + 4s Life Steal',     cd: 12 },
    { id: 'bastion',   name: 'BASTION HEAVY',  price: 8000,  vipTier: 0, hp: 195, shield: 95,  spd: 0.90, dmg: 1.12, fuel: 100, power: 'SHOCK PULSE',    pDesc: 'EMP Shockwave Stuns Nearby Bots',    cd: 12 },
    { id: 'nomad',     name: 'NOMAD SCOUT',    price: 8500,  vipTier: 0, hp: 125, shield: 55,  spd: 1.20, dmg: 1.10, fuel: 145, power: 'GRAVITY WELL',   pDesc: 'Launches & Damages Nearby Foes',     cd: 11 },
    { id: 'warden',    name: 'WARDEN MK-IV',   price: 9000,  vipTier: 0, hp: 165, shield: 80,  spd: 1.00, dmg: 1.14, fuel: 120, power: 'IRON DOME',      pDesc: '5s Full Shield + 60% Armor',         cd: 12 },
    { id: 'striker',   name: 'STRIKER PRIME',  price: 9500,  vipTier: 0, hp: 135, shield: 65,  spd: 1.10, dmg: 1.16, fuel: 125, power: 'PLASMA BARRAGE', pDesc: 'Fires 8-Bolt Plasma Fan Volley',     cd: 10 },
    { id: 'wraith',    name: 'WRAITH OPS',     price: 10000, vipTier: 0, hp: 120, shield: 60,  spd: 1.16, dmg: 1.20, fuel: 130, power: 'PHASE CLOAK',    pDesc: '4s Stealth Cloak + 2x Ambush',       cd: 12 },
    { id: 'sentinel',  name: 'SENTINEL-X',     price: 11000, vipTier: 1, hp: 155, shield: 80,  spd: 1.05, dmg: 1.16, fuel: 125, power: 'SHOCK PULSE',    pDesc: 'EMP Shockwave Stuns Nearby Bots',    cd: 11 },
    { id: 'valkyrie',  name: 'VALKYRIE WING',  price: 12000, vipTier: 1, hp: 135, shield: 70,  spd: 1.18, dmg: 1.18, fuel: 170, power: 'PLASMA BARRAGE', pDesc: 'Fires 8-Bolt Plasma Fan Volley',     cd: 10 },
    { id: 'ronin',     name: 'CYBER RONIN',    price: 13000, vipTier: 1, hp: 140, shield: 65,  spd: 1.22, dmg: 1.22, fuel: 135, power: 'OVERDRIVE',      pDesc: '4s Rapid Fire + Blade Dash Speed',   cd: 10 },
    { id: 'frostbite', name: 'FROSTBITE ZERO', price: 14000, vipTier: 2, hp: 145, shield: 75,  spd: 1.08, dmg: 1.18, fuel: 130, power: 'TIME FREEZE',    pDesc: '4s Freezes Nearby Bots & Bullets',   cd: 13 },
    { id: 'chrono',    name: 'CHRONO ZERO',    price: 15000, vipTier: 2, hp: 145, shield: 75,  spd: 1.12, dmg: 1.20, fuel: 135, power: 'TIME FREEZE',    pDesc: '4s Freezes Nearby Bots & Bullets',   cd: 13 },
    { id: 'juggernaut',name: 'JUGGERNAUT-9',   price: 16500, vipTier: 2, hp: 220, shield: 110, spd: 0.92, dmg: 1.20, fuel: 115, power: 'NOVA BLAST',     pDesc: '360° Heavy Shockwave Blast',         cd: 11 },
    { id: 'hydra',     name: 'HYDRA COMMANDER',price: 18000, vipTier: 3, hp: 160, shield: 85,  spd: 1.10, dmg: 1.24, fuel: 140, power: 'PLASMA BARRAGE', pDesc: 'Fires 8-Bolt Plasma Fan Volley',     cd: 9  },
    { id: 'nemesis',   name: 'NEMESIS SHADOW', price: 20000, vipTier: 3, hp: 150, shield: 80,  spd: 1.18, dmg: 1.26, fuel: 145, power: 'VAMPIRIC SURGE', pDesc: 'Instant +60 HP + 4s Life Steal',     cd: 11 },
    { id: 'atlas',     name: 'ATLAS MECH',     price: 22000, vipTier: 4, hp: 230, shield: 120, spd: 0.96, dmg: 1.25, fuel: 150, power: 'GRAVITY WELL',   pDesc: 'Launches & Crushes Nearby Foes',     cd: 10 },
    { id: 'hyperion',  name: 'HYPERION PRIME', price: 24000, vipTier: 4, hp: 170, shield: 95,  spd: 1.14, dmg: 1.28, fuel: 160, power: 'ORBITAL STRIKE', pDesc: 'Calls 3 Plasma Strikes on Enemies',  cd: 12 },
    { id: 'omega_op',  name: 'OMEGA OVERLORD', price: 28000, vipTier: 5, hp: 185, shield: 105, spd: 1.15, dmg: 1.32, fuel: 170, power: 'ORBITAL STRIKE', pDesc: 'Calls 3 Plasma Strikes on Enemies',  cd: 11 },
    { id: 'sovereign', name: 'APEX SOVEREIGN', price: 32000, vipTier: 5, hp: 195, shield: 115, spd: 1.16, dmg: 1.35, fuel: 180, power: 'ORBITAL STRIKE', pDesc: 'Calls 3 Plasma Strikes on Enemies',  cd: 10 }
  ];

  const VIP_TIERS = [
    { tier: 1, name: 'BRONZE VIP',    badge: 'VIP I',   perks: 'Unlocks Sentinel/Valkyrie/Ronin + 2x Lotto Luck' },
    { tier: 2, name: 'SILVER VIP',    badge: 'VIP II',  perks: 'Unlocks Chrono Zero + Frostbite + Juggernaut' },
    { tier: 3, name: 'GOLD VIP',      badge: 'VIP III', perks: 'Unlocks Hydra + Nemesis + Gold Brass Armor Set' },
    { tier: 4, name: 'PLATINUM VIP',  badge: 'VIP IV',  perks: 'Unlocks Atlas Mech + Hyperion + Heavy Prototypes' },
    { tier: 5, name: 'SOVEREIGN VIP', badge: 'VIP V',   perks: 'Unlocks ALL 100 Weapons, 24 Chars & Unlimited Spins' }
  ];

  const SUITS = [
    { id: 'olive', name: 'Olive Tactical', price: 0, filter: 'none', glow: '#64748b' },
    { id: 'shadow', name: 'Shadow Ops', price: 2500, filter: 'brightness(0.75) contrast(1.25) saturate(0.25)', glow: '#475569' },
    { id: 'steel', name: 'Titanium Steel', price: 4000, filter: 'brightness(1.15) saturate(0.2)', glow: '#cbd5e1' },
    { id: 'crimson', name: 'Crimson Guard', price: 5000, filter: 'hue-rotate(-45deg) saturate(1.1)', glow: '#b83b3b' },
    { id: 'obsidian', name: 'Obsidian Recon', price: 6000, filter: 'brightness(0.62) contrast(1.35) saturate(0.2)', glow: '#334155' },
    { id: 'desert', name: 'Desert Khaki', price: 6500, filter: 'sepia(0.55) brightness(1.05)', glow: '#b88b5a' },
    { id: 'frost', name: 'Arctic Frost', price: 7500, filter: 'brightness(1.22) contrast(1.08) saturate(0.35)', glow: '#94a3b8' },
    { id: 'gold_vip', name: 'Brass VIP Armor', price: 0, vip: true, filter: 'sepia(0.85) saturate(1.65) brightness(1.08)', glow: '#d4962a' }
  ];
  const TRAILS = [
    { id: 'steel', name: 'Steel Exhaust', price: 0, c1: '#cbd5e1', c2: '#d4962a' },
    { id: 'amber', name: 'Amber Thruster', price: 1800, c1: '#ebb44c', c2: '#fef08a' },
    { id: 'crimson', name: 'Afterburner Red', price: 2400, c1: '#b83b3b', c2: '#ebb44c' },
    { id: 'smoke', name: 'Stealth Smoke', price: 2800, c1: '#64748b', c2: '#cbd5e1' },
    { id: 'gold_vip', name: 'Gold VIP Trail', price: 0, vip: true, c1: '#d4962a', c2: '#f8fafc' }
  ];
  const VISORS = [
    { id: 'amber', name: 'Amber Laser', price: 0, color: '#ebb44c' },
    { id: 'steel', name: 'White Tactical', price: 1500, color: '#e2e8f0' },
    { id: 'crimson', name: 'Crimson Red', price: 1500, color: '#c94848' },
    { id: 'gold', name: 'Gold VIP', price: 0, vip: true, color: '#d4962a' }
  ];

  const DEFAULT_SAVE = {
    callsign: 'VIPER-01',
    colorIdx: 0,
    vip: true,
    vipTier: 5,
    credits: 999999999,
    unlockedLevel: 1,
    clearedLevels: [],
    charId: 'viper',
    ownedChars: CHARACTERS.map(c => c.id),
    ownedWeapons: ['plasma', 'psi', 'shotgun', 'sniper', 'railgun', 'rpg', 'minigun', 'bfg', 'smg', 'cryo', 'tesla', 'flak', 'carbine', 'omega'],
    ownedGear: ['olive', 'gold_vip', 'steel', 'amber', 'gold'],
    gear: { suit: 'olive', trail: 'steel', visor: 'amber' },
    hudLayout: structuredClone(HUD_PRESETS.thumb),
    settings: { gfx: 'med', maxFps: 60, showFps: true, music: 'industrial', jetMode: 'hold', haptics: true, autofire: true, shake: true, mute: false, sfxVol: 75 },
    stats: { kills: 0, wins: 0, bestStreak: 0, lottoWins: 0 }
  };

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const p = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...p,
        callsign: (p.callsign || 'VIPER-01').slice(0, 12).toUpperCase(),
        unlockedLevel: Math.max(1, Math.min(100, p.unlockedLevel || 1)),
        clearedLevels: Array.isArray(p.clearedLevels) ? p.clearedLevels : [],
        ownedChars: Array.isArray(p.ownedChars) ? p.ownedChars : DEFAULT_SAVE.ownedChars,
        ownedWeapons: Array.isArray(p.ownedWeapons) ? p.ownedWeapons : DEFAULT_SAVE.ownedWeapons,
        ownedGear: Array.isArray(p.ownedGear) ? p.ownedGear : DEFAULT_SAVE.ownedGear,
        gear: { ...DEFAULT_SAVE.gear, ...(p.gear || {}) },
        hudLayout: { ...structuredClone(HUD_PRESETS.thumb), ...(p.hudLayout || {}) },
        settings: { ...DEFAULT_SAVE.settings, ...(p.settings || {}) },
        stats: { ...DEFAULT_SAVE.stats, ...(p.stats || {}) }
      };
    } catch { return structuredClone(DEFAULT_SAVE); }
  }
  let save = loadSave();
  function persistSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
    refreshUI();
  }

  // =========================================================================
  // 2. NATIVE ANDROID + WEB HAPTICS (STRICTLY IN-GAME ONLY — NEVER ON HOMEPAGE/MENUS!)
  // =========================================================================
  const HAPTICS = (() => {
    let lastShot = 0;
    const canVibe = () => save.settings.haptics && currentScreen === 'game' && !isPaused && !hudEditing;
    function oneShot(ms, amp = 140) {
      if (!canVibe()) return;
      try {
        if (window.AndroidHaptics?.vibrate) window.AndroidHaptics.vibrate(ms, amp);
        else if (navigator.vibrate) navigator.vibrate(ms);
      } catch {}
    }
    function pattern(arr) {
      if (!canVibe()) return;
      try {
        if (window.AndroidHaptics?.vibratePattern) window.AndroidHaptics.vibratePattern(arr.join(','));
        else if (navigator.vibrate) navigator.vibrate(arr);
      } catch {}
    }
    return {
      tap: () => oneShot(10, 75), // Ignored automatically on homepage/menu!
      shot: (w) => {
        if (!canVibe()) return;
        const now = performance.now();
        if (now - lastShot < 38) return;
        lastShot = now;
        if (w.melee) pattern([14, 10, 22]);
        else if (w.omega || w.bfg) pattern([30, 16, 48]);
        else if (w.rail || w.tesla) pattern([16, 14, 34]);
        else if (w.rocket || w.flak) pattern([24, 16, 38]);
        else if (w.pellets) oneShot(28, 225);
        else if (w.dmg >= 75) oneShot(32, 245);
        else if (w.rate <= 0.08) oneShot(8, 85);
        else oneShot(12, 115);
      },
      hit: () => oneShot(15, 155),
      crit: () => pattern([14, 18, 28]),
      kill: () => pattern([22, 20, 52]),
      explode: () => pattern([40, 22, 68]),
      damage: () => pattern([28, 18, 34]),
      shieldBreak: () => pattern([34, 18, 24, 18, 42]),
      power: () => pattern([18, 14, 28, 14, 46]),
      reload: () => pattern([12, 26, 18]),
      pickup: () => pattern([10, 16, 16]),
      jump: () => oneShot(12, 90),
      dash: () => pattern([14, 12, 26]),
      pad: () => pattern([18, 12, 34])
    };
  })();

  // =========================================================================
  // 3. DISTINCT WEAPON SFX + NEARBY ENEMY AUDIO + 4-TRACK PROCEDURAL MUSIC
  // =========================================================================
  let timeScale = 1.0;
  let sharedAudioCtx = null;
  function getAudioCtx() {
    if (save.settings.mute || save.settings.sfxVol <= 0) return null;
    if (!sharedAudioCtx) { const C = window.AudioContext || window.webkitAudioContext; if (C) sharedAudioCtx = new C(); }
    if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
    return sharedAudioCtx;
  }

  const SFX = (() => {
    let noiseBuf = null;
    function getNoise(c) {
      if (noiseBuf && noiseBuf.sampleRate === c.sampleRate) return noiseBuf;
      const len = Math.floor(c.sampleRate * 0.5), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      noiseBuf = buf; return buf;
    }
    const vol = (s = 1) => Math.max(0.001, (save.settings.sfxVol / 100) * 0.28 * s);
    function connectOut(c, node, pan = 0) {
      if (pan && c.createStereoPanner) {
        const p = c.createStereoPanner();
        p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
        node.connect(p); p.connect(c.destination);
      } else node.connect(c.destination);
    }
    function tone(f1, f2, dur, type = 'square', s = 1, pan = 0, delay = 0) {
      const c = getAudioCtx(); if (!c) return;
      const p = timeScale < 0.8 ? 0.65 : 1.0;
      const now = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(Math.max(25, f1 * p), now);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f2 * p), now + dur);
      g.gain.setValueAtTime(vol(s), now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g); connectOut(c, g, pan); o.start(now); o.stop(now + dur + 0.01);
    }
    function noise(dur, s = 1, freq = 1300, filterType = 'lowpass', pan = 0, delay = 0) {
      const c = getAudioCtx(); if (!c) return;
      const src = c.createBufferSource(); src.buffer = getNoise(c);
      const flt = c.createBiquadFilter(); flt.type = filterType; flt.frequency.value = freq * (timeScale < 0.8 ? 0.6 : 1);
      const g = c.createGain(), now = c.currentTime + delay;
      g.gain.setValueAtTime(vol(s), now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(flt); flt.connect(g); connectOut(c, g, pan); src.start(now, Math.random() * 0.15, dur);
    }
    function playWeaponSound(w, s = 1, pan = 0) {
      switch (w.art || w.key) {
        case 'plasma':  tone(820, 210, 0.085, 'sine', 0.65 * s, pan); tone(410, 130, 0.06, 'triangle', 0.4 * s, pan); break;
        case 'psi':     tone(760, 190, 0.13, 'sawtooth', 0.65 * s, pan); noise(0.08, 0.42 * s, 2800, 'bandpass', pan); break;
        case 'shotgun': noise(0.17, 1.15 * s, 1150, 'lowpass', pan); tone(140, 38, 0.14, 'square', 0.78 * s, pan); tone(950, 620, 0.03, 'triangle', 0.25 * s, pan, 0.08); break;
        case 'sniper':  noise(0.16, 1.1 * s, 3200, 'bandpass', pan); tone(580, 75, 0.19, 'sawtooth', 0.9 * s, pan); tone(120, 34, 0.22, 'sine', 0.85 * s, pan); break;
        case 'railgun': tone(1480, 240, 0.24, 'sawtooth', 0.85 * s, pan); tone(2960, 480, 0.12, 'sine', 0.45 * s, pan); noise(0.14, 0.7 * s, 3600, 'highpass', pan); break;
        case 'rpg':     noise(0.28, 1.05 * s, 620, 'lowpass', pan); tone(180, 52, 0.26, 'sawtooth', 0.82 * s, pan); break;
        case 'minigun': noise(0.055, 0.72 * s, 2200, 'bandpass', pan); tone(310, 95, 0.05, 'square', 0.55 * s, pan); break;
        case 'bfg':     tone(220, 680, 0.14, 'sawtooth', 0.75 * s, pan); tone(160, 36, 0.34, 'sine', 1.05 * s, pan, 0.05); noise(0.3, 0.95 * s, 800, 'lowpass', pan, 0.04); break;
        case 'smg':     noise(0.045, 0.62 * s, 2800, 'bandpass', pan); tone(460, 170, 0.04, 'triangle', 0.48 * s, pan); break;
        case 'cryo':    noise(0.14, 0.65 * s, 4200, 'highpass', pan); tone(1120, 540, 0.14, 'sine', 0.55 * s, pan); break;
        case 'tesla':   tone(1650, 420, 0.11, 'sawtooth', 0.62 * s, pan); tone(2200, 900, 0.07, 'square', 0.35 * s, pan, 0.03); break;
        case 'flak':    noise(0.19, 1.05 * s, 900, 'lowpass', pan); tone(175, 48, 0.16, 'sawtooth', 0.8 * s, pan); break;
        case 'carbine': noise(0.06, 0.45 * s, 3400, 'highpass', pan); tone(640, 220, 0.06, 'triangle', 0.5 * s, pan); break;
        case 'omega':   tone(980, 120, 0.28, 'sawtooth', 0.95 * s, pan); tone(1960, 320, 0.18, 'sine', 0.55 * s, pan); noise(0.22, 0.9 * s, 1800, 'bandpass', pan); break;
        default:        noise(0.12, 0.9 * s, 2200, 'lowpass', pan); tone(420, 90, 0.12, 'sawtooth', 0.75 * s, pan);
      }
    }
    return {
      click: () => tone(520, 740, 0.035, 'triangle', 0.38),
      shoot: (w) => playWeaponSound(w, 1.0, 0),
      enemyShoot: (w, sx, sy) => {
        if (currentScreen !== 'game' || isPaused) return;
        const dx = sx - player.x, dy = sy - player.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= 820) return; // Too far away -> silent!
        const atten = Math.pow(1 - dist / 820, 1.6) * 0.52;
        if (atten < 0.04) return;
        playWeaponSound(w, atten, dx / 580);
      },
      explode: (dist = 0) => {
        const s = dist > 0 ? Math.max(0, Math.pow(1 - Math.min(1, dist / 1100), 1.4)) : 1;
        if (s < 0.05) return;
        noise(0.4, 1.3 * s, 480, 'lowpass'); tone(105, 26, 0.36, 'sawtooth', 0.95 * s);
      },
      hit: () => tone(290, 145, 0.05, 'triangle', 0.52),
      crit: () => { tone(880, 1340, 0.085, 'sine', 0.8); tone(440, 670, 0.075, 'triangle', 0.45); },
      deflect: () => tone(1020, 1540, 0.085, 'triangle', 0.72),
      pickup: () => { tone(520, 780, 0.07, 'sine', 0.6); tone(780, 1040, 0.08, 'sine', 0.55, 0, 0.06); },
      reload: () => { tone(280, 420, 0.06, 'triangle', 0.45); tone(420, 560, 0.05, 'triangle', 0.4, 0, 0.08); },
      dash: () => { tone(240, 720, 0.12, 'sine', 0.7); noise(0.09, 0.45, 2000, 'bandpass'); },
      pad: () => tone(220, 880, 0.20, 'triangle', 0.75),
      slomo: (on) => tone(on ? 520 : 240, on ? 180 : 620, 0.16, 'sine', 0.6),
      power: () => { tone(320, 960, 0.22, 'sawtooth', 0.7); tone(640, 1280, 0.18, 'sine', 0.55, 0, 0.06); },
      spinTick: () => tone(680, 920, 0.025, 'triangle', 0.35),
      jackpot: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, f * 1.02, 0.14, 'triangle', 0.65, 0, i * 0.075)); }
    };
  })();

  // 4-Track Procedural Music Engine (Industrial / Cyber Drift / Stealth Ops / Boss Overdrive)
  const MUSIC = (() => {
    const TRACKS = {
      industrial: { bpm: 122, bass: [55, 55, 0, 65, 55, 0, 73, 62, 55, 55, 0, 82, 73, 0, 65, 55], lead: [0, 0, 220, 0, 0, 196, 0, 0, 0, 0, 247, 0, 220, 0, 165, 0], kick: [1,0,0,0,1,0,1,0,1,0,0,0,1,0,0,1], snr: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], wave: 'sawtooth' },
      cyber:      { bpm: 132, bass: [73, 0, 73, 87, 98, 0, 87, 73, 65, 0, 65, 73, 87, 0, 73, 65], lead: [293, 349, 440, 349, 293, 440, 523, 440, 261, 329, 392, 329, 261, 392, 440, 392], kick: [1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0], snr: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], wave: 'triangle' },
      stealth:    { bpm: 96,  bass: [49, 0, 0, 0, 55, 0, 0, 49, 44, 0, 0, 0, 58, 0, 49, 0],       lead: [0, 0, 0, 196, 0, 0, 0, 0, 0, 0, 220, 0, 0, 174, 0, 0], kick: [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0], snr: [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0], wave: 'sine' },
      boss:       { bpm: 152, bass: [62, 62, 73, 62, 82, 62, 73, 55, 62, 62, 87, 82, 73, 65, 55, 62], lead: [247, 0, 293, 247, 329, 0, 293, 220, 247, 0, 349, 329, 293, 261, 220, 247], kick: [1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1], snr: [0,0,0,0,1,0,0,1,0,0,0,0,1,0,1,0], wave: 'sawtooth' }
    };
    let step = 0, timer = null;
    function tick() {
      const key = save.settings.music || 'industrial';
      if (key === 'off' || save.settings.mute || save.settings.sfxVol <= 0) return;
      const c = getAudioCtx(); if (!c || c.state !== 'running') return;
      const tr = TRACKS[key] || TRACKS.industrial;
      const mv = (save.settings.sfxVol / 100) * 0.085;
      const i = step++ % 16, now = c.currentTime;
      const p = timeScale < 0.8 ? 0.72 : 1.0;

      const bFreq = tr.bass[i];
      if (bFreq > 0) {
        const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(bFreq * p, now);
        f.type = 'lowpass'; f.frequency.value = 340;
        g.gain.setValueAtTime(mv * 1.15, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        o.connect(f); f.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.15);
      }
      const lFreq = tr.lead[i];
      if (lFreq > 0) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = tr.wave; o.frequency.setValueAtTime(lFreq * p, now);
        g.gain.setValueAtTime(mv * 0.45, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.17);
      }
      if (tr.kick[i]) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(115, now); o.frequency.exponentialRampToValueAtTime(36, now + 0.09);
        g.gain.setValueAtTime(mv * 1.6, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.11);
      }
      if (tr.snr[i]) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(240, now); o.frequency.exponentialRampToValueAtTime(95, now + 0.06);
        g.gain.setValueAtTime(mv * 0.85, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        o.connect(g); g.connect(c.destination); o.start(now); o.stop(now + 0.08);
      }
    }
    function restart() {
      if (timer) clearInterval(timer);
      const key = save.settings.music || 'industrial';
      if (key === 'off') return;
      const tr = TRACKS[key] || TRACKS.industrial;
      timer = setInterval(tick, Math.round((60000 / tr.bpm) / 4));
    }
    window.addEventListener('pointerdown', () => { getAudioCtx(); if (!timer && save.settings.music !== 'off') restart(); }, { once: false, passive: true });
    return { restart };
  })();

  // =========================================================================
  // 4. REAL IMAGE ASSETS (14 3D Metallic Weapons + Painted Backdrops + Sprites)
  // =========================================================================
  const BG_IMAGES = {};
  ['outpost', 'catacombs', 'hightower', 'jungle', 'arctic', 'desert'].forEach(k => {
    const img = new Image(); img.src = `assets/${k}.jpg`; BG_IMAGES[k] = img;
  });
  const SPRITES = {};
  ['player', 'enemy', 'barrel', 'crate', 'medkit'].forEach(k => {
    const img = new Image(); img.src = `assets/${k}.png`; SPRITES[k] = img;
  });
  const WEAPON_IMGS = {};
  ['plasma', 'psi', 'shotgun', 'sniper', 'railgun', 'rpg', 'minigun', 'bfg', 'smg', 'cryo', 'tesla', 'flak', 'carbine', 'omega'].forEach(k => {
    const img = new Image(); img.src = `assets/weapons/${k}.svg`; WEAPON_IMGS[k] = img;
  });

  // Procedural 3D-Shaded SVG Weapon Forge — gives EVERY ONE of the 100 weapons a unique visual design & style!
  const WEP_SVG_URL_CACHE = {};
  const WEP_IMG_CACHE = {};
  const WEP_FINISHES = [
    ['#94a3b8', '#334155', '#0f172a', '#ebb44c'], // Brushed Steel + Brass
    ['#cbd5e1', '#475569', '#141922', '#e2e8f0'], // Titanium + Chrome
    ['#78716c', '#3b332c', '#14110e', '#d4962a'], // Desert Bronze
    ['#64748b', '#1e2430', '#090c11', '#c94848'], // Obsidian + Crimson Trim
    ['#f3c462', '#a66d0e', '#3d2504', '#fef08a'], // Machined Gold VIP
    ['#7d8c7a', '#354033', '#121712', '#d4962a'], // Olive Mil-Spec
    ['#a1a1aa', '#27272a', '#09090b', '#f3c462']  // Carbon Graphite
  ];
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function getWeaponSvgUrl(w) {
    if (!w) return 'assets/weapons/plasma.svg';
    if (!w.key.includes('_v')) return `assets/weapons/${w.art || w.key}.svg`;
    if (WEP_SVG_URL_CACHE[w.key]) return WEP_SVG_URL_CACHE[w.key];
    const h = hashStr(w.key);
    const fin = WEP_FINISHES[(w.vip ? 4 : h) % WEP_FINISHES.length];
    const [hi, mid, lo, acc] = fin;
    const bodyStyle = h % 5;
    const opticStyle = (h >> 3) % 5;
    const barrelStyle = (h >> 6) % 5;
    const magStyle = (h >> 9) % 4;
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 46"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${hi}"/><stop offset="48%" stop-color="${mid}"/><stop offset="100%" stop-color="${lo}"/></linearGradient></defs>`;
    if (w.melee) {
      // Unique Energy Blades / Katanas / Halberds
      const bladeW = 68 + (h % 16);
      svg += `<rect x="8" y="19" width="26" height="8" rx="2" fill="url(#g)" stroke="#07090d" stroke-width="1.5"/>`;
      svg += `<rect x="31" y="12" width="6" height="22" rx="1.5" fill="${acc}" stroke="#07090d" stroke-width="1.4"/>`;
      svg += `<path d="M37 16 L${37 + bladeW} 18 L${45 + bladeW} 23 L${37 + bladeW} 28 L37 30 Z" fill="url(#g)" stroke="#07090d" stroke-width="1.4"/>`;
      svg += `<path d="M40 20 L${38 + bladeW} 22 L40 24 Z" fill="${acc}"/>`;
    } else {
      // Stock
      if (bodyStyle !== 2) svg += `<path d="M4 16 L24 14 L24 28 L6 31 Z" fill="${lo}" stroke="#07090d" stroke-width="1.5"/>`;
      else svg += `<rect x="6" y="17" width="20" height="5" rx="1.5" fill="${mid}" stroke="#07090d" stroke-width="1.3"/><rect x="6" y="24" width="18" height="4" rx="1" fill="${lo}"/>`;
      // Receiver Body (5 distinct silhouettes)
      if (bodyStyle === 0) svg += `<path d="M22 12 L80 12 L86 18 L82 28 L22 28 Z" fill="url(#g)" stroke="#07090d" stroke-width="1.6"/>`;
      else if (bodyStyle === 1) svg += `<rect x="20" y="11" width="66" height="19" rx="4" fill="url(#g)" stroke="#07090d" stroke-width="1.6"/>`;
      else if (bodyStyle === 2) svg += `<path d="M22 13 L74 10 L84 18 L78 29 L22 27 Z" fill="url(#g)" stroke="#07090d" stroke-width="1.6"/>`;
      else if (bodyStyle === 3) svg += `<path d="M18 14 L88 12 L92 22 L84 30 L18 29 Z" fill="url(#g)" stroke="#07090d" stroke-width="1.6"/>`;
      else svg += `<rect x="22" y="13" width="58" height="14" rx="2" fill="url(#g)" stroke="#07090d" stroke-width="1.6"/>`;
      // Top Specular Chamfer & Accent Core
      svg += `<rect x="28" y="14" width="46" height="2.5" rx="1" fill="rgba(255,255,255,0.3)"/>`;
      svg += `<rect x="34" y="19" width="${18 + (h % 24)}" height="4" rx="1.5" fill="${acc}"/>`;
      // Barrel / Muzzle (5 distinct silhouettes)
      if (barrelStyle === 0) svg += `<rect x="82" y="15" width="32" height="7" rx="2" fill="${mid}" stroke="#07090d" stroke-width="1.4"/><rect x="110" y="14" width="6" height="9" rx="1" fill="${acc}"/>`;
      else if (barrelStyle === 1) svg += `<rect x="82" y="14" width="30" height="4" fill="${hi}" stroke="#07090d" stroke-width="1"/><rect x="82" y="21" width="30" height="4" fill="${hi}" stroke="#07090d" stroke-width="1"/><rect x="92" y="13" width="4" height="13" fill="${acc}"/>`;
      else if (barrelStyle === 2) svg += `<rect x="80" y="14" width="36" height="9" rx="3" fill="${lo}" stroke="#07090d" stroke-width="1.5"/>`;
      else if (barrelStyle === 3) svg += `<rect x="82" y="16" width="26" height="6" fill="${mid}" stroke="#07090d" stroke-width="1.3"/><polygon points="106,13 118,16 118,22 106,25" fill="${acc}" stroke="#07090d" stroke-width="1.2"/>`;
      else svg += `<rect x="82" y="13" width="28" height="12" rx="2" fill="${mid}" stroke="#07090d" stroke-width="1.5"/><rect x="106" y="12" width="8" height="14" rx="1.5" fill="${acc}" stroke="#07090d" stroke-width="1.2"/>`;
      // Optic / Top Rail (5 distinct styles)
      if (opticStyle === 0) svg += `<rect x="38" y="6" width="28" height="6" rx="2" fill="${lo}" stroke="#07090d" stroke-width="1.2"/><rect x="44" y="7.5" width="16" height="2.5" fill="${acc}"/>`;
      else if (opticStyle === 1) svg += `<rect x="46" y="7" width="14" height="5" rx="1" fill="${mid}" stroke="#07090d" stroke-width="1.1"/><circle cx="53" cy="9.5" r="1.5" fill="${acc}"/>`;
      else if (opticStyle === 2) svg += `<path d="M34 12 L40 6 L68 6 L72 12 Z" fill="none" stroke="${hi}" stroke-width="2.2"/>`;
      else if (opticStyle === 3) svg += `<rect x="32" y="5" width="38" height="6" rx="3" fill="${mid}" stroke="#07090d" stroke-width="1.2"/><rect x="66" y="4" width="7" height="8" rx="1" fill="${lo}"/>`;
      // Grip & Magazine (4 distinct styles)
      svg += `<polygon points="28,28 38,28 34,42 24,42" fill="${lo}" stroke="#07090d" stroke-width="1.4"/>`;
      if (magStyle === 0) svg += `<polygon points="56,28 66,28 70,43 60,43" fill="${mid}" stroke="#07090d" stroke-width="1.4"/>`;
      else if (magStyle === 1) svg += `<circle cx="58" cy="34" r="8" fill="${lo}" stroke="${acc}" stroke-width="1.5"/><circle cx="58" cy="34" r="3" fill="${acc}"/>`;
      else if (magStyle === 2) svg += `<rect x="50" y="28" width="22" height="11" rx="2" fill="${mid}" stroke="#07090d" stroke-width="1.4"/><rect x="54" y="31" width="14" height="4" fill="${acc}"/>`;
      else svg += `<polygon points="58,28 67,28 63,43 54,43" fill="${lo}" stroke="#07090d" stroke-width="1.4"/>`;
    }
    svg += '</svg>';
    const url = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    WEP_SVG_URL_CACHE[w.key] = url;
    return url;
  }
  function getWeaponImage(w) {
    if (!w) return WEAPON_IMGS.plasma;
    if (!w.key.includes('_v')) return WEAPON_IMGS[w.art || w.key] || WEAPON_IMGS.plasma;
    if (WEP_IMG_CACHE[w.key]) return WEP_IMG_CACHE[w.key];
    const img = new Image();
    img.src = getWeaponSvgUrl(w);
    WEP_IMG_CACHE[w.key] = img;
    return img;
  }

  // =========================================================================
  // 5. ROUTER, ARMORY/VIP SHOP, HUD LAYOUT EDITOR & BACK HANDLER
  // =========================================================================
  const $ = (id) => document.getElementById(id);
  const screens = document.querySelectorAll('.screen');
  const backdropTint = $('backdrop-tint');
  const dmgVignette = $('damage-vignette');
  const slomoTint = $('slomo-tint');
  let currentScreen = 'splash', prevScreenBeforeSettings = 'menu', isPaused = false;
  let hudEditing = false, selectedHudKey = 'jet', activeShopTab = 'weapons';

  const LAYOUT_STYLES = ['Outpost Deck', 'Twin Spires', 'Catacombs', 'Sky Canopy', 'Fortress Siege', 'Reactor Core', 'Canyon Trench', 'Citadel Maze'];
  const CAMPAIGN_LEVELS = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const boss = (id % 5 === 0);
    const style = LAYOUT_STYLES[i % LAYOUT_STYLES.length];
    return {
      id,
      title: `SECTOR ${String(id).padStart(3, '0')}`,
      sub: boss ? `${style} · BOSS` : style,
      map: `map_${id}`,
      enemies: Math.min(12, 3 + Math.floor(id / 10) + (id % 3)),
      boss
    };
  });

  let activeLevelTier = 0;
  document.querySelectorAll('[data-lvl-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.click(); HAPTICS.tap();
      activeLevelTier = parseInt(btn.dataset.lvlTier, 10) || 0;
      document.querySelectorAll('[data-lvl-tier]').forEach(b => b.classList.toggle('active', b === btn));
      renderLevelGrid();
    });
  });

  function renderLevelGrid() {
    const grid = $('level-grid'); if (!grid) return;
    grid.innerHTML = '';
    const start = activeLevelTier * 20;
    CAMPAIGN_LEVELS.slice(start, start + 20).forEach(lv => {
      const unlocked = lv.id <= save.unlockedLevel;
      const cleared = save.clearedLevels.includes(lv.id);
      const btn = document.createElement('button');
      btn.className = 'lvl-card' + (!unlocked ? ' locked' : '') + (cleared ? ' cleared' : '');
      btn.innerHTML = `
        <div class="between text-xs"><strong class="${unlocked ? 'accent' : 'muted'}">L${lv.id}</strong><span class="mono" style="font-size:9px;color:${cleared ? '#52b884' : '#8b96a8'}">${cleared ? 'OK' : (lv.boss ? 'BOSS' : (unlocked ? 'GO' : 'LOCK'))}</span></div>
        <div class="bold" style="font-size:11px">${lv.title}</div>
        <div class="muted" style="font-size:9px">${lv.sub}</div>
      `;
      if (unlocked) btn.addEventListener('click', () => { SFX.click(); HAPTICS.tap(); startCampaignLevel(lv.id); });
      grid.appendChild(btn);
    });
  }

  // ARMORY / SHOP / CHARACTER WEAR / VIP PASS
  document.querySelectorAll('[data-shop-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.click(); HAPTICS.tap();
      activeShopTab = btn.dataset.shopTab;
      document.querySelectorAll('[data-shop-tab]').forEach(b => b.classList.toggle('active', b === btn));
      renderArmory();
    });
  });

  const LOTTO_PRIZES = [
    { label: 'OMEGA CANNON', kind: 'weapon', key: 'omega' },
    { label: 'APEX SOVEREIGN', kind: 'char', key: 'sovereign' },
    { label: 'TESLA ARC', kind: 'weapon', key: 'tesla' },
    { label: 'CHRONO ZERO', kind: 'char', key: 'chrono' },
    { label: 'BRASS VIP ARMOR', kind: 'suit', key: 'gold_vip' },
    { label: 'NOVA BFG', kind: 'weapon', key: 'bfg' },
    { label: 'PYRO BLAZE', kind: 'char', key: 'pyro' },
    { label: '+50,000 JACKPOT CR', kind: 'cr', amt: 50000 }
  ];
  let spinning = false;

  let activeWeaponCat = 'ALL';
  function renderArmory() {
    const grid = $('shop-grid'); if (!grid) return;
    const catsEl = $('shop-cats');
    grid.innerHTML = '';
    if (catsEl) {
      if (activeShopTab === 'weapons') {
        catsEl.style.display = 'flex';
        const cats = ['ALL', 'AR', 'SMG', 'SHOTGUN', 'SNIPER', 'ENERGY', 'HEAVY', 'MELEE'];
        catsEl.innerHTML = cats.map(c => `<button class="cat-pill${activeWeaponCat === c ? ' active' : ''}" data-wcat="${c}">${c === 'ALL' ? `ALL (${WEAPONS.length})` : c}</button>`).join('');
        catsEl.querySelectorAll('[data-wcat]').forEach(b => b.addEventListener('click', () => { SFX.click(); activeWeaponCat = b.dataset.wcat; renderArmory(); }));
      } else {
        catsEl.style.display = 'none';
      }
    }
    if (activeShopTab === 'weapons') {
      WEAPONS.forEach((w, idx) => {
        if (activeWeaponCat !== 'ALL' && w.cat !== activeWeaponCat) return;
        const owned = save.ownedWeapons.includes(w.key) || save.vip;
        const active = idx === weaponIdx;
        const card = document.createElement('div');
        card.className = 'shop-card' + (active ? ' equipped' : '');
        card.innerHTML = `
          <div class="between text-xs"><strong style="font-size:10px">${w.name}</strong>${w.vip ? '<span class="vip-tag">VIP</span>' : `<span class="mono muted" style="font-size:9px">${w.cat}</span>`}</div>
          <img src="${getWeaponSvgUrl(w)}" alt="${w.name}" loading="lazy" />
          <div class="between text-xs muted" style="font-size:9px"><span>DMG ${w.dmg}</span><span>MAG ${w.melee ? '∞' : w.mag}</span></div>
          <div class="stat-mini"><div style="width:${Math.min(100, Math.round(w.dmg / 1.8))}%"></div></div>
          <button class="btn ${active ? 'btn-green' : 'btn-primary'}" style="padding:5px;font-size:10px;width:100%">${active ? 'EQUIPPED' : (owned ? 'EQUIP' : 'BUY · ∞ CR')}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          SFX.click();
          if (!save.ownedWeapons.includes(w.key)) save.ownedWeapons.push(w.key);
          selectWeapon(idx); persistSave(); renderArmory();
        });
        grid.appendChild(card);
      });
    } else if (activeShopTab === 'chars') {
      const CHAR_SWATCH = ['#64748b', '#94a3b8', '#334155', '#b83b3b', '#78716c', '#d4962a', '#475569', '#cbd5e1'];
      CHARACTERS.forEach((ch, ci) => {
        const owned = save.ownedChars.includes(ch.id) || ch.price === 0;
        const active = save.charId === ch.id;
        const sw = ch.vipTier >= 3 ? '#ebb44c' : CHAR_SWATCH[ci % CHAR_SWATCH.length];
        const card = document.createElement('div');
        card.className = 'shop-card' + (active ? ' equipped' : '');
        card.innerHTML = `
          <div class="between text-xs"><span class="row" style="gap:5px"><span style="width:12px;height:12px;border-radius:3px;background:${sw};border:1px solid #e2e8f0"></span><strong>${ch.name}</strong></span>${ch.vipTier ? `<span class="vip-tag">VIP ${ch.vipTier}</span>` : '<span class="mono muted">∞ CR</span>'}</div>
          <div class="text-xs accent bold" style="font-size:10px">PWR: ${ch.power}</div>
          <div class="muted" style="font-size:9px;line-height:1.3">${ch.pDesc}</div>
          <div class="between mono muted" style="font-size:9px"><span>HP ${ch.hp}</span><span>SHD ${ch.shield}</span><span>DMG ${Math.round(ch.dmg * 100)}%</span></div>
          <button class="btn ${active ? 'btn-green' : 'btn-primary'}" style="padding:6px;font-size:10px;width:100%">${active ? 'SELECTED' : (owned ? 'SELECT' : 'BUY · ∞ CR')}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          SFX.click();
          if (!owned) save.ownedChars.push(ch.id);
          save.charId = ch.id;
          persistSave(); renderArmory();
          showToast(`${ch.name} · ${ch.power}`);
        });
        grid.appendChild(card);
      });
    } else if (activeShopTab === 'gear') {
      const addSection = (items, cat, label) => {
        items.forEach(item => {
          const owned = save.ownedGear.includes(item.id) || item.price === 0;
          const worn = save.gear[cat] === item.id;
          const card = document.createElement('div');
          card.className = 'shop-card' + (worn ? ' equipped' : '');
          const swatch = item.color || item.c1 || item.glow || '#64748b';
          card.innerHTML = `
            <div class="between text-xs"><span class="muted">${label}</span>${item.vip ? '<span class="vip-tag">VIP</span>' : ''}</div>
            <div class="row" style="padding:5px 0"><span style="width:16px;height:16px;border-radius:50%;background:${swatch};border:2px solid #cbd5e1"></span><strong class="text-xs">${item.name}</strong></div>
            <button class="btn ${worn ? 'btn-green' : 'btn-primary'}" style="padding:6px;font-size:10px;width:100%">${worn ? 'WEARING' : (owned ? 'WEAR' : 'BUY · ∞ CR')}</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            SFX.click();
            if (!owned) save.ownedGear.push(item.id);
            save.gear[cat] = item.id;
            persistSave(); renderArmory();
          });
          grid.appendChild(card);
        });
      };
      addSection(SUITS, 'suit', 'ARMOR');
      addSection(VISORS, 'visor', 'LASER');
      addSection(TRAILS, 'trail', 'JET TRAIL');
    } else if (activeShopTab === 'vip') {
      VIP_TIERS.forEach(v => {
        const unlocked = (save.vipTier || 3) >= v.tier;
        const card = document.createElement('div');
        card.className = 'shop-card' + (unlocked ? ' equipped' : '');
        card.innerHTML = `
          <div class="between text-xs"><strong class="accent">${v.name}</strong><span class="vip-tag">${v.badge}</span></div>
          <div class="muted" style="font-size:10px;line-height:1.4">${v.perks}</div>
          <button class="btn ${unlocked ? 'btn-green' : 'btn-primary'}" style="padding:6px;font-size:10px;width:100%">${unlocked ? 'ACTIVE · CLAIM SET' : 'ACTIVATE FREE'}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          SFX.jackpot();
          save.vipTier = Math.max(save.vipTier || 0, v.tier);
          if (v.tier >= 2) { save.gear = { suit: 'gold_vip', trail: 'gold_vip', visor: 'gold' }; }
          if (v.tier >= 3) { save.charId = 'sovereign'; if (!save.ownedChars.includes('sovereign')) save.ownedChars.push('sovereign'); }
          persistSave(); renderArmory(); showToast(`${v.name} EQUIPPED`);
        });
        grid.appendChild(card);
      });
    } else if (activeShopTab === 'lotto') {
      grid.innerHTML = `
        <div class="shop-card equipped" style="grid-column:1/-1;padding:12px;gap:10px">
          <div class="between">
            <strong class="accent" style="font-size:13px">TACTICAL SPIN WHEEL</strong>
            <span class="vip-tag">FREE VIP SPINS</span>
          </div>
          <div id="spin-display" class="panel mono bold" style="text-align:center;font-size:15px;padding:12px;letter-spacing:0.06em">PRESS SPIN TO WIN RARE GEAR</div>
          <button id="btn-spin-wheel" class="btn btn-primary" style="width:100%">SPIN WHEEL (FREE)</button>
        </div>
        <div class="shop-card" style="grid-column:1/-1;padding:12px;gap:10px">
          <div class="between">
            <strong class="steel" style="font-size:13px">LUCKY 3-DIGIT LOTTO</strong>
            <span class="mono text-xs muted">WINS: <span id="lotto-wins-val">${save.stats.lottoWins || 0}</span></span>
          </div>
          <div class="row" style="justify-content:center;gap:10px">
            <div id="lotto-n1" class="panel mono bold accent" style="width:54px;text-align:center;font-size:20px">7</div>
            <div id="lotto-n2" class="panel mono bold accent" style="width:54px;text-align:center;font-size:20px">7</div>
            <div id="lotto-n3" class="panel mono bold accent" style="width:54px;text-align:center;font-size:20px">7</div>
          </div>
          <button id="btn-play-lotto" class="btn btn-green" style="width:100%">DRAW LOTTO (FREE)</button>
        </div>
      `;
      $('btn-spin-wheel').addEventListener('click', () => {
        if (spinning) return;
        spinning = true;
        let ticks = 0, total = 18;
        const disp = $('spin-display');
        const iv = setInterval(() => {
          const p = LOTTO_PRIZES[ticks % LOTTO_PRIZES.length];
          if (disp) disp.textContent = `▶ ${p.label} ◀`;
          SFX.spinTick();
          if (++ticks >= total) {
            clearInterval(iv);
            const win = LOTTO_PRIZES[Math.floor(Math.random() * LOTTO_PRIZES.length)];
            if (disp) disp.textContent = `WON: ${win.label}`;
            if (win.kind === 'weapon' && !save.ownedWeapons.includes(win.key)) save.ownedWeapons.push(win.key);
            if (win.kind === 'char' && !save.ownedChars.includes(win.key)) save.ownedChars.push(win.key);
            if (win.kind === 'suit' && !save.ownedGear.includes(win.key)) save.ownedGear.push(win.key);
            save.stats.lottoWins = (save.stats.lottoWins || 0) + 1;
            persistSave(); SFX.jackpot(); showToast(`WON ${win.label}`);
            spinning = false;
          }
        }, 65);
      });
      $('btn-play-lotto').addEventListener('click', () => {
        if (spinning) return;
        spinning = true;
        let t = 0;
        const iv = setInterval(() => {
          const a = Math.floor(Math.random() * 9) + 1, b = Math.floor(Math.random() * 9) + 1, c = Math.floor(Math.random() * 9) + 1;
          if ($('lotto-n1')) { $('lotto-n1').textContent = a; $('lotto-n2').textContent = b; $('lotto-n3').textContent = c; }
          SFX.spinTick();
          if (++t >= 14) {
            clearInterval(iv);
            const matched = (a === b || b === c || a === c);
            if (matched) {
              save.stats.lottoWins = (save.stats.lottoWins || 0) + 1;
              persistSave(); SFX.jackpot();
              if ($('lotto-wins-val')) $('lotto-wins-val').textContent = save.stats.lottoWins;
              showToast('LOTTO JACKPOT!');
            } else showToast('TRY AGAIN!');
            spinning = false;
          }
        }, 60);
      });
    }
  }

  // DRAG-AND-DROP HUD LAYOUT EDITOR (Super Small 35% to Super Big 220%, Opacity, Hide/Show)
  const HUD_PRESET_PRO = {
    leftStick:  { x: 10, y: 78, s: 1.0,  a: 1 },
    jet:        { x: 14, y: 24, s: 1.15, a: 1 },
    slomo:      { x: 25, y: 24, s: 0.9,  a: 0.9 },
    power:      { x: 35, y: 24, s: 0.95, a: 1 },
    dash:       { x: 86, y: 24, s: 1.05, a: 1 },
    reload:     { x: 75, y: 24, s: 0.9,  a: 0.9 },
    grenade:    { x: 76, y: 80, s: 0.95, a: 1 },
    rightStick: { x: 90, y: 76, s: 1.0,  a: 1 }
  };

  function applyHudLayout() {
    const lay = save.hudLayout || HUD_PRESETS.thumb;
    document.querySelectorAll('.hud-ctrl').forEach(el => {
      const k = el.dataset.hud;
      const cfg = lay[k] || HUD_PRESETS.thumb[k];
      if (!cfg) return;
      el.style.left = cfg.x + '%';
      el.style.top = cfg.y + '%';
      el.style.transform = `translate(-50%, -50%) scale(${cfg.s || 1})`;
      if (cfg.hidden && !hudEditing) {
        el.style.visibility = 'hidden';
        el.style.pointerEvents = 'none';
      } else {
        el.style.visibility = 'visible';
        el.style.pointerEvents = 'auto';
        el.style.opacity = cfg.hidden ? '0.22' : String(cfg.a ?? 1);
      }
    });
  }

  function enterHudEditor() {
    hudEditing = true;
    gotoScreen('game');
    isPaused = true;
    $('screen-game').classList.add('hud-editing');
    $('hud-editor-bar').classList.add('active');
    applyHudLayout();
    selectHudControl('jet');
  }
  function exitHudEditor() {
    hudEditing = false;
    $('screen-game').classList.remove('hud-editing');
    $('hud-editor-bar').classList.remove('active');
    document.querySelectorAll('.hud-ctrl').forEach(el => el.classList.remove('selected'));
    applyHudLayout();
    persistSave();
    if (matchActive) { isPaused = false; gotoScreen('game'); }
    else gotoScreen('settings');
  }
  function selectHudControl(key) {
    selectedHudKey = key;
    document.querySelectorAll('.hud-ctrl').forEach(el => el.classList.toggle('selected', el.dataset.hud === key));
    const cfg = (save.hudLayout && save.hudLayout[key]) || HUD_PRESETS.thumb[key];
    if (cfg) {
      const pct = Math.round((cfg.s || 1) * 100);
      $('hud-scale-slider').value = pct;
      if ($('hud-scale-val')) $('hud-scale-val').textContent = pct + '%';
      if ($('hud-alpha-slider')) $('hud-alpha-slider').value = Math.round((cfg.a ?? 1) * 100);
      if ($('hud-sel-name')) $('hud-sel-name').textContent = key.toUpperCase();
      if ($('btn-hud-toggle-vis')) $('btn-hud-toggle-vis').textContent = cfg.hidden ? 'Show' : 'Hide';
    }
  }

  // Drag handler for every .hud-ctrl when hudEditing is true
  document.querySelectorAll('.hud-ctrl').forEach(el => {
    let dragging = false, pid = null;
    el.addEventListener('pointerdown', e => {
      if (!hudEditing) return;
      e.preventDefault(); e.stopPropagation();
      dragging = true; pid = e.pointerId;
      el.setPointerCapture(e.pointerId);
      selectHudControl(el.dataset.hud);
    }, true);
    el.addEventListener('pointermove', e => {
      if (!hudEditing || !dragging || e.pointerId !== pid) return;
      e.preventDefault(); e.stopPropagation();
      const x = Math.max(3, Math.min(97, (e.clientX / window.innerWidth) * 100));
      const y = Math.max(10, Math.min(96, (e.clientY / window.innerHeight) * 100));
      const k = el.dataset.hud;
      save.hudLayout[k] = { ...(save.hudLayout[k] || HUD_PRESETS.thumb[k]), x: +x.toFixed(1), y: +y.toFixed(1) };
      applyHudLayout();
    }, true);
    const stopDrag = e => { if (dragging && e.pointerId === pid) { dragging = false; pid = null; } };
    el.addEventListener('pointerup', stopDrag, true);
    el.addEventListener('pointercancel', stopDrag, true);
  });

  $('hud-scale-slider').addEventListener('input', e => {
    const pct = +e.target.value, s = pct / 100;
    if ($('hud-scale-val')) $('hud-scale-val').textContent = pct + '%';
    save.hudLayout[selectedHudKey] = { ...(save.hudLayout[selectedHudKey] || HUD_PRESETS.thumb[selectedHudKey]), s };
    applyHudLayout();
  });
  if ($('hud-alpha-slider')) $('hud-alpha-slider').addEventListener('input', e => {
    const a = (+e.target.value) / 100;
    save.hudLayout[selectedHudKey] = { ...(save.hudLayout[selectedHudKey] || HUD_PRESETS.thumb[selectedHudKey]), a };
    applyHudLayout();
  });
  if ($('btn-hud-toggle-vis')) $('btn-hud-toggle-vis').addEventListener('click', () => {
    SFX.click();
    const cur = save.hudLayout[selectedHudKey] || HUD_PRESETS.thumb[selectedHudKey];
    save.hudLayout[selectedHudKey] = { ...cur, hidden: !cur.hidden };
    selectHudControl(selectedHudKey);
    applyHudLayout();
  });
  $('preset-thumb').addEventListener('click', () => { SFX.click(); save.hudLayout = structuredClone(HUD_PRESETS.thumb); applyHudLayout(); selectHudControl(selectedHudKey); showToast('2-THUMB PRESET'); });
  $('preset-claw').addEventListener('click', () => { SFX.click(); save.hudLayout = structuredClone(HUD_PRESETS.claw); applyHudLayout(); selectHudControl(selectedHudKey); showToast('3-FINGER CLAW'); });
  if ($('preset-pro')) $('preset-pro').addEventListener('click', () => { SFX.click(); save.hudLayout = structuredClone(HUD_PRESET_PRO); applyHudLayout(); selectHudControl(selectedHudKey); showToast('4-FINGER PRO'); });
  $('btn-hud-reset').addEventListener('click', () => { SFX.click(); save.hudLayout = structuredClone(HUD_PRESETS.thumb); applyHudLayout(); selectHudControl(selectedHudKey); });
  $('btn-hud-done').addEventListener('click', () => { SFX.click(); exitHudEditor(); });
  $('btn-open-hud-editor').addEventListener('click', () => { SFX.click(); enterHudEditor(); });
  $('btn-pause-hud').addEventListener('click', () => { SFX.click(); enterHudEditor(); });

  function gotoScreen(id) {
    if (id === 'settings' && currentScreen !== 'settings') prevScreenBeforeSettings = currentScreen;
    currentScreen = id;
    screens.forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
    backdropTint.style.opacity = (id === 'game') ? '0' : '1';
    isPaused = hudEditing || (id === 'pause' || (id === 'settings' && prevScreenBeforeSettings === 'pause'));
    if (id === 'pause') renderScoreboard();
    if (id === 'lan') scanLanRooms();
    if (id === 'levels') renderLevelGrid();
    if (id === 'armory') renderArmory();
  }

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => { SFX.click(); HAPTICS.tap(); gotoScreen(btn.dataset.goto); });
  });

  window.__handleBackButton = function () {
    if (hudEditing) { exitHudEditor(); return true; }
    if (currentScreen === 'game') { gotoScreen('pause'); return true; }
    if (currentScreen === 'pause') { gotoScreen('game'); return true; }
    if (currentScreen === 'settings') { gotoScreen(prevScreenBeforeSettings); return true; }
    if (currentScreen === 'lobby') { leaveLanRoom(); gotoScreen('lan'); return true; }
    if (currentScreen === 'lan' || currentScreen === 'victory' || currentScreen === 'levels' || currentScreen === 'armory') { gotoScreen('menu'); return true; }
    return false;
  };

  $('btn-fullscreen').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  function showToast(msg) {
    const t = $('toast-banner'); t.textContent = msg; t.style.display = 'block';
    clearTimeout(t._timer); t._timer = setTimeout(() => { t.style.display = 'none'; }, 1200);
  }
  function showStreak(text) {
    const el = $('streak-banner'); el.textContent = text; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 1400);
  }
  function flashDamageVignette() {
    dmgVignette.style.opacity = '1';
    clearTimeout(dmgVignette._t); dmgVignette._t = setTimeout(() => { dmgVignette.style.opacity = '0'; }, 140);
  }

  function refreshUI() {
    $('callsign-input').value = save.callsign;
    $('stat-career-kills').textContent = save.stats.kills;
    $('stat-career-wins').textContent = save.stats.wins;
    $('stat-unlocked-lvl').textContent = save.unlockedLevel;
    $('opt-gfx').value = save.settings.gfx;
    $('opt-fps').value = String(save.settings.maxFps);
    $('opt-showfps').checked = save.settings.showFps;
    $('hud-fps-pill').style.display = save.settings.showFps ? 'inline' : 'none';
    if ($('opt-music')) $('opt-music').value = save.settings.music || 'industrial';
    $('opt-jetmode').value = save.settings.jetMode;
    $('opt-haptics').checked = save.settings.haptics;
    $('opt-autofire').checked = save.settings.autofire;
    $('opt-shake').checked = save.settings.shake;
    $('opt-mute').checked = save.settings.mute;
    $('opt-sfx').value = save.settings.sfxVol; $('val-sfx').textContent = save.settings.sfxVol + '%';
    if ($('btn-web-apk') && window.AndroidLAN) $('btn-web-apk').style.display = 'none';
    applyHudLayout();
  }

  $('callsign-input').addEventListener('change', e => { save.callsign = (e.target.value.trim() || 'VIPER-01').slice(0, 12).toUpperCase(); persistSave(); });
  $('opt-gfx').addEventListener('change', e => { save.settings.gfx = e.target.value; applyGraphicsScale(); persistSave(); });
  $('opt-fps').addEventListener('change', e => { save.settings.maxFps = parseInt(e.target.value, 10) || 60; persistSave(); });
  $('opt-showfps').addEventListener('change', e => { save.settings.showFps = e.target.checked; persistSave(); });
  if ($('opt-music')) $('opt-music').addEventListener('change', e => { save.settings.music = e.target.value; MUSIC.restart(); persistSave(); });
  $('opt-jetmode').addEventListener('change', e => { save.settings.jetMode = e.target.value; jetToggled = false; $('btn-jet').classList.remove('on'); persistSave(); });
  $('opt-haptics').addEventListener('change', e => { save.settings.haptics = e.target.checked; persistSave(); });
  $('opt-autofire').addEventListener('change', e => { save.settings.autofire = e.target.checked; persistSave(); });
  $('opt-shake').addEventListener('change', e => { save.settings.shake = e.target.checked; persistSave(); });
  $('opt-mute').addEventListener('change', e => { save.settings.mute = e.target.checked; persistSave(); });
  $('opt-sfx').addEventListener('input', e => { save.settings.sfxVol = +e.target.value; persistSave(); });
  $('btn-settings-close').addEventListener('click', () => { SFX.click(); gotoScreen(prevScreenBeforeSettings); });
  $('btn-reset-save').addEventListener('click', () => { save = structuredClone(DEFAULT_SAVE); applyGraphicsScale(); MUSIC.restart(); persistSave(); showToast('RESET'); });

  // =========================================================================
  // 6. REAL 1v1 & MULTIPLAYER LAN WEBSOCKET SYNC
  // =========================================================================
  const localPeerId = 'P_' + Math.random().toString(36).slice(2, 8);
  let lanSocket = null, lanRole = 'solo';
  let lanRoomInfo = { name: '1V1 DUEL', map: 'outpost', mode: '1v1', time: 300, bots: 0 };
  const remotePlayers = new Map();
  let discoveredRooms = [];

  function sendLan(obj) {
    if (lanSocket && lanSocket.readyState === 1) {
      try { lanSocket.send(JSON.stringify({ ...obj, pid: localPeerId })); } catch {}
    }
  }

  function detectLocalIp() {
    if (window.AndroidLAN?.getLocalIp) {
      const ip = window.AndroidLAN.getLocalIp();
      if (ip) { $('lan-ip-badge').textContent = ip; $('direct-ip-input').value = `ws://${ip}:7777/ws`; return ip; }
    }
    return '127.0.0.1';
  }
  window.__onLanRoomDiscovered = function (jsonStr) {
    try {
      const room = JSON.parse(jsonStr);
      const idx = discoveredRooms.findIndex(r => r.url === room.url);
      if (idx >= 0) discoveredRooms[idx] = room; else discoveredRooms.push(room);
      renderLanRooms();
    } catch {}
  };
  function renderLanRooms() {
    const list = $('lan-room-list'); list.innerHTML = '';
    if (!discoveredRooms.length) {
      list.innerHTML = `<div class="muted text-xs" style="padding:16px;text-align:center">No LAN hosts found. Tap Host LAN Room on one phone, then Scan or enter Host IP on the second phone.</div>`;
      return;
    }
    discoveredRooms.forEach(r => {
      const div = document.createElement('div'); div.className = 'list-row';
      div.innerHTML = `<div><div class="bold text-xs">${r.name}</div><div class="mono muted" style="font-size:11px">${(r.mode || '1v1').toUpperCase()} · ${(r.map || 'outpost').toUpperCase()}</div></div><button class="btn btn-green" style="padding:6px 12px">Join</button>`;
      div.querySelector('button').addEventListener('click', () => connectToLan(r.url, r));
      list.appendChild(div);
    });
  }
  function scanLanRooms() {
    discoveredRooms = []; renderLanRooms();
    if (window.AndroidLAN?.scanRooms) window.AndroidLAN.scanRooms();
    else if (location.protocol.startsWith('http')) {
      fetch('/api/lan/rooms').then(r => r.ok ? r.json() : []).then(arr => { if (Array.isArray(arr)) { discoveredRooms = arr; renderLanRooms(); } }).catch(() => {});
    }
  }
  $('btn-refresh-lan').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); scanLanRooms(); });

  function connectToLan(wsUrl, info) {
    leaveLanRoom();
    lanRole = info?.isHost ? 'host' : 'client';
    if (info) lanRoomInfo = { ...lanRoomInfo, ...info };
    $('lobby-title').textContent = lanRoomInfo.name;
    $('lobby-ip-text').textContent = `${lanRoomInfo.mode.toUpperCase()} · ${wsUrl}`;
    $('lobby-map-name').textContent = MAPS[lanRoomInfo.map].name;
    setMap(lanRoomInfo.map); gotoScreen('lobby'); renderLobbyRoster();
    try {
      lanSocket = new WebSocket(wsUrl);
      lanSocket.onopen = () => {
        $('lobby-net-state').textContent = 'Connected';
        sendLan({ type: 'join', name: save.callsign, color: HELMET_COLORS[save.colorIdx] });
      };
      lanSocket.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (!msg.pid || msg.pid === localPeerId) return;
          if (msg.type === 'join') {
            remotePlayers.set(msg.pid, {
              pid: msg.pid, name: msg.name || 'RIVAL', color: msg.color || '#ef4444',
              x: 4960, y: 980, vx: 0, vy: 0, aim: Math.PI, hp: 100, shield: 40, weaponIdx: 0,
              hw: 16, hh: 28, kills: 0, deaths: 0, isRemote: true, team: 'omega'
            });
            renderLobbyRoster();
            sendLan({ type: 'welcome', name: save.callsign, color: HELMET_COLORS[save.colorIdx], map: lanRoomInfo.map, mode: lanRoomInfo.mode });
          } else if (msg.type === 'welcome') {
            if (!remotePlayers.has(msg.pid)) {
              remotePlayers.set(msg.pid, {
                pid: msg.pid, name: msg.name || 'HOST', color: msg.color || '#ef4444',
                x: 380, y: 980, vx: 0, vy: 0, aim: 0, hp: 100, shield: 40, weaponIdx: 0,
                hw: 16, hh: 28, kills: 0, deaths: 0, isRemote: true, team: 'alpha'
              });
              renderLobbyRoster();
            }
          } else if (msg.type === 'start') {
            startMatch(msg.map || lanRoomInfo.map, msg.mode || lanRoomInfo.mode, msg.time || lanRoomInfo.time, msg.bots ?? lanRoomInfo.bots);
          } else if (msg.type === 'state') {
            const rp = remotePlayers.get(msg.pid) || { pid: msg.pid, hw: 16, hh: 28, isRemote: true, team: 'omega' };
            Object.assign(rp, {
              name: msg.name || rp.name, x: msg.x, y: msg.y, vx: msg.vx || 0, vy: msg.vy || 0,
              aim: msg.aim, hp: msg.hp, shield: msg.shield, weaponIdx: msg.weaponIdx || 0,
              crouching: !!msg.crouching, kills: msg.kills || 0, deaths: msg.deaths || 0, seen: performance.now()
            });
            remotePlayers.set(msg.pid, rp);
            if (activeMode === '1v1') updateScoreHUD();
          } else if (msg.type === 'shoot') {
            const rp = remotePlayers.get(msg.pid);
            if (rp) spawnRemoteShot(rp, msg.x, msg.y, msg.angle, msg.weaponIdx || 0);
          } else if (msg.type === 'grenade') {
            const rp = remotePlayers.get(msg.pid);
            if (rp) {
              bullets.push({
                x: msg.x, y: msg.y, vx: msg.vx, vy: msg.vy,
                hw: 7, hh: 7, rot: 0, vrot: 12, color: '#22c55e', grenade: true, owner: rp, life: 1.85
              });
            }
          } else if (msg.type === 'hit' && msg.targetPid === localPeerId) {
            const rp = remotePlayers.get(msg.pid);
            applyDamage(player, msg.dmg || 15, rp, !!msg.crit, msg.tag || 'x');
          }
        } catch {}
      };
      lanSocket.onerror = () => { $('lobby-net-state').textContent = 'Local'; };
    } catch { $('lobby-net-state').textContent = 'Local'; }
  }
  function leaveLanRoom() {
    if (lanSocket) { try { lanSocket.close(); } catch {} lanSocket = null; }
    if (lanRole === 'host' && window.AndroidLAN?.stopHost) window.AndroidLAN.stopHost();
    remotePlayers.clear(); lanRole = 'solo';
  }
  $('btn-host-room').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    const mode = $('host-mode-select').value;
    lanRoomInfo = {
      name: ($('host-room-name').value.trim() || '1V1 DUEL').toUpperCase(),
      map: $('host-map-select').value, mode,
      time: parseInt($('host-time-select').value, 10) || 300,
      bots: mode === '1v1' ? 0 : (parseInt($('host-bots-select').value, 10) || 4), isHost: true
    };
    let wsUrl = `ws://${location.host || '127.0.0.1:7777'}/ws`;
    if (window.AndroidLAN?.startHost) {
      const ip = window.AndroidLAN.startHost(lanRoomInfo.name, lanRoomInfo.map, lanRoomInfo.mode, 7777);
      wsUrl = `ws://${ip || '127.0.0.1'}:7777/ws`;
    }
    connectToLan(wsUrl, lanRoomInfo);
  });
  $('btn-direct-join').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    let url = $('direct-ip-input').value.trim();
    if (!url.startsWith('ws://') && !url.startsWith('wss://')) url = 'ws://' + url;
    connectToLan(url, { name: '1V1 LAN', map: 'outpost', mode: '1v1', time: 300, bots: 0, isHost: false });
  });
  $('btn-leave-lobby').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); leaveLanRoom(); gotoScreen('lan'); });
  $('btn-lobby-add-bot').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); lanRoomInfo.bots = Math.min(8, lanRoomInfo.bots + 1); renderLobbyRoster(); });
  $('btn-start-match').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    sendLan({ type: 'start', map: lanRoomInfo.map, mode: lanRoomInfo.mode, time: lanRoomInfo.time, bots: lanRoomInfo.bots });
    startMatch(lanRoomInfo.map, lanRoomInfo.mode, lanRoomInfo.time, lanRoomInfo.bots);
  });
  function renderLobbyRoster() {
    const r = $('lobby-roster'); r.innerHTML = '';
    const rows = [{ name: save.callsign, tag: lanRole === 'host' ? 'HOST' : 'YOU', color: '#38bdf8' }];
    remotePlayers.forEach(rp => rows.push({ name: rp.name, tag: 'LAN RIVAL', color: '#ef4444' }));
    for (let i = 1; i <= lanRoomInfo.bots; i++) rows.push({ name: `BOT-0${i}`, tag: 'AI', color: '#94a3b8' });
    rows.forEach(item => {
      const div = document.createElement('div'); div.className = 'list-row';
      div.innerHTML = `<div class="row"><span style="width:9px;height:9px;border-radius:50%;background:${item.color}"></span><strong class="text-xs">${item.name}</strong></div><span class="mono muted" style="font-size:11px">${item.tag}</span>`;
      r.appendChild(div);
    });
  }

  // =========================================================================
  // 7. 100 PROCEDURAL MAPS + SUPER-WIDE OPEN WORLD (Different Widths, Layouts, Styles)
  // =========================================================================
  const canvas = $('arena-canvas');
  const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
  const VIEW_W = 1280, VIEW_H = 720;
  let WORLD_W = 5400, WORLD_H = 1400, renderScale = 0.75;
  const FIXED_DT = 1 / 60;
  const BASE_GRAVITY = 1360;
  let GRAVITY = BASE_GRAVITY;
  const bgCache = {};

  function applyGraphicsScale() {
    renderScale = save.settings.gfx === 'low' ? 0.5625 : (save.settings.gfx === 'med' ? 0.75 : 1.0);
    canvas.width = Math.round(VIEW_W * renderScale);
    canvas.height = Math.round(VIEW_H * renderScale);
    ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0);
    for (const k in bgCache) delete bgCache[k];
  }
  applyGraphicsScale();

  function getCachedBg(key) {
    if (bgCache[key]) return bgCache[key];
    const img = BG_IMAGES[key] || BG_IMAGES.outpost;
    if (!img || !img.complete || img.naturalWidth === 0) return null;
    const c = document.createElement('canvas');
    c.width = VIEW_W; c.height = VIEW_H + 140;
    const cctx = c.getContext('2d', { alpha: false });
    cctx.drawImage(img, 0, 0, c.width, c.height);
    cctx.fillStyle = 'rgba(10, 12, 16, 0.34)';
    cctx.fillRect(0, 0, c.width, c.height);
    bgCache[key] = c;
    return c;
  }

  const MAP_THEMES = [
    { bg: 'outpost',   fill: '#26303b', top: '#7f93a8', border: '#0e1319', pool: 'water' },
    { bg: 'catacombs', fill: '#2c2934', top: '#7b748b', border: '#110f16', pool: 'acid'  },
    { bg: 'hightower', fill: '#25313d', top: '#94a8bd', border: '#0d131a', pool: 'water' },
    { bg: 'jungle',    fill: '#342e24', top: '#6d8450', border: '#14120c', pool: 'water' },
    { bg: 'arctic',    fill: '#23323e', top: '#9eb8c9', border: '#0c151d', pool: 'acid'  },
    { bg: 'desert',    fill: '#3c2e23', top: '#b88b5a', border: '#17110c', pool: 'acid'  },
    { bg: 'outpost',   fill: '#202630', top: '#a88749', border: '#0a0d12', pool: 'acid'  },
    { bg: 'hightower', fill: '#1e242e', top: '#8c99ab', border: '#0a0c10', pool: 'water' }
  ];

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildProceduralMap(idx, forcedW = 0, forcedH = 0, forcedName = '') {
    const rng = mulberry32(idx * 2654435761 + 1337);
    const styleIdx = (idx - 1) % 8;
    const theme = MAP_THEMES[(idx - 1 + Math.floor((idx - 1) / 8)) % MAP_THEMES.length];
    const W = forcedW || (3800 + ((idx * 373) % 5800));
    const H = forcedH || (1340 + ((idx * 137) % 440));
    const groundY = H - 96;

    const platforms = [
      { x: 0, y: groundY, w: W, h: 130, kind: 'ground' },
      { x: 0, y: 0, w: 36, h: H, kind: 'wall' },
      { x: W - 36, y: 0, w: 36, h: H, kind: 'wall' },
      { x: 0, y: 0, w: W, h: 32, kind: 'wall' }
    ];
    const elevators = [], pools = [], lasers = [], jumpPads = [], props = [], pickups = [], spawns = [];

    const segW = 680;
    const segCount = Math.max(5, Math.floor((W - 400) / segW));

    for (let s = 0; s < segCount; s++) {
      const bx = 220 + s * segW;
      const tierCount = styleIdx === 1 || styleIdx === 3 ? 4 : (styleIdx === 2 ? 2 : 3);
      for (let t = 0; t < tierCount; t++) {
        const yFrac = 0.22 + (t / tierCount) * 0.56 + (rng() - 0.5) * 0.08;
        const py = Math.round(Math.max(240, Math.min(groundY - 140, H * yFrac)));
        const pw = Math.round(280 + rng() * 340);
        const px = Math.round(bx + rng() * Math.max(40, segW - pw - 60));
        const kind = (styleIdx === 5 || styleIdx === 4) && rng() < 0.35 ? 'hazard' : 'steel';
        platforms.push({ x: px, y: py, w: pw, h: 28, kind });

        if (rng() < 0.45) {
          const isBarrel = rng() < 0.45;
          props.push({ x: px + pw * 0.5, y: py - 42, w: isBarrel ? 36 : 44, h: isBarrel ? 42 : 38, mass: isBarrel ? 1.4 : 1.8, hp: isBarrel ? 35 : 80, type: isBarrel ? 'barrel' : 'crate' });
        }
        if (rng() < 0.35) pickups.push({ x: px + pw * 0.35, y: py - 24, kind: rng() < 0.5 ? 'medkit' : 'ammo' });
      }
      if ((styleIdx === 1 || styleIdx === 4 || styleIdx === 7) && s > 0 && s < segCount - 1 && rng() < 0.55) {
        const vh = Math.round(180 + rng() * 200);
        platforms.push({ x: bx + 80, y: groundY - vh, w: 28, h: vh, kind: 'wall' });
      }
      if (s % 2 === 1 && elevators.length < 10) {
        const ey = Math.round(groundY - 340 - rng() * 220);
        elevators.push({ x: bx + 200, baseY: ey, y: ey, dy: 0, w: 130, h: 20, amp: 150 + Math.round(rng() * 110), speed: 1.0 + rng() * 0.6 });
      }
      if (s % 2 === 0 && jumpPads.length < 12) {
        jumpPads.push({ x: bx + 120, y: groundY - 12, w: 72, h: 12, power: -1020 - Math.round(rng() * 140) });
      }
      if (s > 0 && s < segCount - 1 && rng() < 0.35 && pools.length < 8) {
        pools.push({ x: bx + 60, y: groundY - 68, w: 280 + Math.round(rng() * 160), h: 70, kind: theme.pool });
      }
      if (idx > 2 && s > 0 && s < segCount - 1 && rng() < 0.28 && lasers.length < 8) {
        lasers.push({ x: bx + 320, y1: Math.round(H * 0.28), y2: Math.round(H * 0.60), period: 3.6 + rng() * 1.6, phase: rng() * 3 });
      }
    }

    for (let i = 0; i < 10; i++) {
      const sx = Math.round(280 + (i / 9) * (W - 560));
      spawns.push({ x: sx, y: groundY - 180, team: i < 5 ? 'alpha' : 'omega' });
    }
    const exitPortal = { x: W - 220, y: groundY - 110, w: 66, h: 106 };
    const name = forcedName || `SECTOR ${String(idx).padStart(3, '0')} · ${LAYOUT_STYLES[styleIdx].toUpperCase()}`;
    return { name, w: W, h: H, bgKey: theme.bg, platFill: theme.fill, platTop: theme.top, platBorder: theme.border, platforms, elevators, pools, lasers, jumpPads, spawns, props, pickups, exitPortal };
  }

  const MAPS = {
    openworld: buildProceduralMap(901, 14000, 1900, 'OPEN WORLD · 14K'),
    megaworld: buildProceduralMap(902, 18000, 2100, 'MEGA WORLD · 18K'),
    outpost:   buildProceduralMap(1, 5200, 1400, 'OUTPOST'),
    catacombs: buildProceduralMap(2, 5600, 1450, 'CATACOMBS'),
    hightower: buildProceduralMap(3, 5000, 1650, 'HIGH TOWER'),
    jungle:    buildProceduralMap(4, 6200, 1450, 'JUNGLE BASE'),
    arctic:    buildProceduralMap(5, 5800, 1500, 'ARCTIC LAB'),
    desert:    buildProceduralMap(6, 6600, 1420, 'DESERT REFINERY'),
  };

  function getMap(key) {
    if (MAPS[key]) return MAPS[key];
    const m = /^map_(\d+)$/.exec(key);
    if (m) {
      const idx = Math.max(1, Math.min(100, parseInt(m[1], 10)));
      MAPS[key] = buildProceduralMap(idx);
      return MAPS[key];
    }
    return MAPS.outpost;
  }

  function populateMapSelects() {
    const opts = [
      ['openworld', 'OPEN WORLD (14K)'],
      ['megaworld', 'MEGA WORLD (18K)'],
      ['outpost', 'OUTPOST'],
      ['catacombs', 'CATACOMBS'],
      ['hightower', 'HIGH TOWER'],
      ['jungle', 'JUNGLE'],
      ['arctic', 'ARCTIC'],
      ['desert', 'DESERT'],
    ];
    for (let i = 1; i <= 100; i++) opts.push([`map_${i}`, `SECTOR ${String(i).padStart(3, '0')} · ${LAYOUT_STYLES[(i - 1) % 8]}`]);
    ['menu-map-select', 'host-map-select'].forEach(id => {
      const sel = $(id); if (!sel) return;
      sel.innerHTML = opts.map(([v, label]) => `<option value="${v}">${label}</option>`).join('');
      sel.value = 'outpost';
    });
  }
  populateMapSelects();

  // 100-Weapon 3D Arsenal (14 Base Archetypes + 86 Named Variants Across 7 Categories)
  const BASE_WEAPONS = [
    { key: 'plasma',  art: 'plasma',  cat: 'AR',      name: 'PLASMA MK-II',    mag: 32, reserve: 192, rate: 0.11,  reload: 1.0, speed: 1320, color: '#ebb44c', spread: 0.02,  plasma: true, dmg: 28,  recoil: 32,  knockback: 160, drop: 24 },
    { key: 'psi',     art: 'psi',     cat: 'MELEE',   name: 'PSI BLADE',       mag: 99, reserve: 999, rate: 0.26,  reload: 0.1, speed: 0,    color: '#e2e8f0', spread: 0,     melee: true,  dmg: 75,  recoil: -260,knockback: 540, drop: 0  },
    { key: 'shotgun', art: 'shotgun', cat: 'SHOTGUN', name: 'CS-SHOTGUN',      mag: 8,  reserve: 40,  rate: 0.48,  reload: 1.2, speed: 1080, color: '#d4962a', spread: 0.15,  pellets: 6,   dmg: 20,  recoil: 210, knockback: 140, drop: 80 },
    { key: 'sniper',  art: 'sniper',  cat: 'SNIPER',  name: 'SNIPER',          mag: 6,  reserve: 30,  rate: 0.72,  reload: 1.3, speed: 2350, color: '#f1f5f9', spread: 0.001,               dmg: 98,  recoil: 175, knockback: 400, drop: 14 },
    { key: 'railgun', art: 'railgun', cat: 'ENERGY',  name: 'RAILGUN',         mag: 4,  reserve: 16,  rate: 0.78,  reload: 1.3, speed: 3200, color: '#ebb44c', spread: 0,     rail: true,   dmg: 115, recoil: 200, knockback: 460, drop: 0  },
    { key: 'rpg',     art: 'rpg',     cat: 'HEAVY',   name: 'HYDRA RPG',       mag: 3,  reserve: 12,  rate: 0.85,  reload: 1.5, speed: 600,  color: '#c94848', spread: 0.006, rocket: true, dmg: 120, recoil: 280, knockback: 720, drop: 40 },
    { key: 'minigun', art: 'minigun', cat: 'HEAVY',   name: 'VULCAN MINIGUN',  mag: 90, reserve: 360, rate: 0.055, reload: 1.6, speed: 1420, color: '#ebb44c', spread: 0.055,               dmg: 20,  recoil: 24,  knockback: 100, drop: 48, vip: true },
    { key: 'bfg',     art: 'bfg',     cat: 'ENERGY',  name: 'NOVA BFG',        mag: 4,  reserve: 16,  rate: 0.95,  reload: 1.6, speed: 720,  color: '#4ade80', spread: 0,     rocket: true, bfg: true, dmg: 160, recoil: 300, knockback: 850, drop: 8, vip: true },
    { key: 'smg',     art: 'smg',     cat: 'SMG',     name: 'VECTOR SMG',      mag: 42, reserve: 252, rate: 0.072, reload: 0.95,speed: 1380, color: '#e2e8f0', spread: 0.04,                dmg: 21,  recoil: 18,  knockback: 90,  drop: 30 },
    { key: 'cryo',    art: 'cryo',    cat: 'ENERGY',  name: 'CRYO CANNON',     mag: 18, reserve: 90,  rate: 0.24,  reload: 1.2, speed: 1100, color: '#cbd5e1', spread: 0.025, cryo: true,   dmg: 36,  recoil: 45,  knockback: 170, drop: 35 },
    { key: 'tesla',   art: 'tesla',   cat: 'ENERGY',  name: 'TESLA ARC',       mag: 16, reserve: 80,  rate: 0.28,  reload: 1.25,speed: 2400, color: '#f3c462', spread: 0.01,  tesla: true,  dmg: 48,  recoil: 38,  knockback: 210, drop: 0  },
    { key: 'flak',    art: 'flak',    cat: 'SHOTGUN', name: 'FLAK CANNON',     mag: 5,  reserve: 25,  rate: 0.62,  reload: 1.4, speed: 920,  color: '#d4962a', spread: 0.16,  pellets: 5, flak: true, dmg: 26, recoil: 230, knockback: 240, drop: 95 },
    { key: 'carbine', art: 'carbine', cat: 'AR',      name: 'PHANTOM CARBINE', mag: 24, reserve: 144, rate: 0.12,  reload: 1.0, speed: 1680, color: '#f1f5f9', spread: 0.008,               dmg: 38,  recoil: 26,  knockback: 180, drop: 16 },
    { key: 'omega',   art: 'omega',   cat: 'ENERGY',  name: 'OMEGA CANNON',    mag: 5,  reserve: 20,  rate: 0.72,  reload: 1.5, speed: 3000, color: '#ebb44c', spread: 0,     rail: true, omega: true, dmg: 175, recoil: 240, knockback: 620, drop: 0, vip: true },
  ];
  const W_PREFIX = ['KESTREL', 'SPECTRE', 'TITAN', 'VALKYRIE', 'CERBERUS', 'FENRIR', 'HELIX', 'DRACO', 'RONIN', 'AEGIS', 'APEX', 'HYPERION', 'KRAKEN', 'SOLARIS', 'VANGUARD', 'NEMESIS', 'COBALT', 'ATLAS', 'STRIKER', 'WRAITH', 'OBSIDIAN', 'IRONCLAD'];
  const W_SUFFIX = ['MK-III', 'MK-IV', 'PRO', 'ELITE', 'TAC', 'SPEC-OPS', 'PRIME', 'ULTRA', 'ZERO', 'X9'];
  const WEAPONS = [...BASE_WEAPONS];
  for (let i = 0; i < 86; i++) {
    const base = BASE_WEAPONS[i % BASE_WEAPONS.length];
    const tier = 1 + Math.floor(i / 14);
    const dmgBoost = 1 + tier * 0.07 + (i % 3) * 0.03;
    const rateBoost = Math.max(0.75, 1 - tier * 0.03);
    WEAPONS.push({
      ...base,
      key: `${base.key}_v${i + 1}`,
      art: base.art,
      name: `${W_PREFIX[i % W_PREFIX.length]} ${base.art.toUpperCase()} ${W_SUFFIX[i % W_SUFFIX.length]}`,
      dmg: Math.round(base.dmg * dmgBoost),
      mag: base.melee ? 99 : Math.round(base.mag * (1 + (i % 4) * 0.12)),
      reserve: base.melee ? 999 : Math.round(base.reserve * (1 + (i % 3) * 0.15)),
      rate: +(base.rate * rateBoost).toFixed(3),
      vip: tier >= 5 || base.vip
    });
  }

  // Open-World Free-Roam Live Config
  const freeRoamCfg = { world: 'openworld', grav: 1, bots: 4, botDiff: 'easy', dmgMult: 1, infFly: true, infAmmo: true, godMode: false };

  function getBotScale(lvl) {
    if (activeMode === 'freeroam') {
      const m = { passive: 0, easy: 0.22, normal: 0.45, hard: 0.85 }[freeRoamCfg.botDiff] ?? 0.22;
      return { dmgMult: m, hp: 75, shield: 10, fireRateMult: 2.8, spread: 0.18, passive: freeRoamCfg.botDiff === 'passive' };
    }
    if (activeMode !== 'campaign') {
      return { dmgMult: 0.45, hp: 85, shield: 20, fireRateMult: 2.4, spread: 0.14, passive: false };
    }
    const L = Math.max(1, Math.min(100, lvl || 1));
    return {
      dmgMult: +(0.24 + (L - 1) * 0.0085).toFixed(3),
      hp: Math.round(58 + (L - 1) * 1.45),
      shield: L < 5 ? 0 : Math.min(80, Math.round((L - 4) * 0.85)),
      fireRateMult: Math.max(1.25, 3.2 - (L - 1) * 0.02),
      spread: Math.max(0.05, 0.24 - (L - 1) * 0.0018),
      passive: false
    };
  }

  let activeMapKey = 'outpost', activeMode = 'campaign', activeLevelId = 1;
  let props = [], pickups = [], bots = [], bullets = [], shells = [], particles = [], shockwaves = [], floatTexts = [], beams = [], ghosts = [], slashes = [];
  let teamScore = { alpha: 0, omega: 0 };
  let matchTimer = 180, matchActive = false, simTime = 0, shake = 0, hitStop = 0, hitMarkerTimer = 0, hitMarkerCrit = false, netBroadcastAcc = 0;
  let reloadTimer = 0, reloadTotal = 0;
  let jetHeld = false, jetToggled = false, slomoActive = false, slomoEnergy = 100;
  const cam = { x: 0, y: 500 };

  function getEquippedChar() {
    return CHARACTERS.find(c => c.id === save.charId) || CHARACTERS[0];
  }

  function createSoldier(name, x, y, color, isPlayer, team = null, isBoss = false, lvl = activeLevelId) {
    const sc = getBotScale(lvl);
    const ch = isPlayer ? getEquippedChar() : null;
    const botHp = isBoss ? Math.round(sc.hp * 3.4) : sc.hp;
    const botShield = isBoss ? Math.round(40 + lvl * 1.1) : sc.shield;
    let botWep = 0;
    if (isBoss) botWep = lvl >= 20 ? 5 : 2;
    else if (activeMode === 'campaign') {
      if (lvl <= 4) botWep = 0;
      else if (lvl <= 12) botWep = [0, 2, 8][Math.floor(Math.random() * 3)];
      else if (lvl <= 30) botWep = [0, 2, 3, 8, 9][Math.floor(Math.random() * 5)];
      else botWep = [0, 2, 3, 4, 8, 12][Math.floor(Math.random() * 6)];
    } else {
      botWep = [0, 2, 3, 8][Math.floor(Math.random() * 4)];
    }
    return {
      name, x, y, vx: 0, vy: 0, hw: isBoss ? 24 : 16, hh: isBoss ? 40 : 28, mass: isBoss ? 2.4 : 1.0,
      grounded: false, wallDir: 0, coyote: 0, crouching: false, aim: isPlayer ? 0 : Math.PI,
      hp: isPlayer ? ch.hp : botHp, maxHp: isPlayer ? ch.hp : botHp,
      shield: isPlayer ? ch.shield : botShield, maxShield: isPlayer ? ch.shield : botShield, shieldDelay: 0,
      fuel: isPlayer ? ch.fuel : 100, maxFuel: isPlayer ? ch.fuel : 100, fuelDelay: 0,
      dashCd: 0, dashTimer: 0, pwrCd: 0, pwrTimer: 0, slowTimer: 0, freezeTimer: 0,
      lastShot: -10, gunKick: 0, lean: 0, walkPhase: 0, color, isPlayer, team, isBoss, alive: true,
      dmgMult: isPlayer ? ch.dmg : sc.dmgMult, spdMult: isPlayer ? ch.spd : 1, fireRateMult: isPlayer ? 1 : sc.fireRateMult, aiSpread: sc.spread,
      kills: 0, deaths: 0, streak: 0, lastKillTime: -10, multiKill: 0,
      weaponIdx: isPlayer ? 0 : botWep,
      aiDir: Math.random() > 0.5 ? 1 : -1, aiJet: 0
    };
  }

  function activatePower() {
    if (currentScreen !== 'game' || isPaused || player.pwrCd > 0) return;
    const ch = getEquippedChar();
    player.pwrCd = ch.cd;
    player.pwrTimer = 4.2;
    SFX.power(); HAPTICS.power();
    showToast(`${ch.power} ACTIVE!`);
    shockwaves.push({ x: player.x, y: player.y, r: 10, maxR: 135, life: 0.3, maxLife: 0.3, color: '#ebb44c' });
    if (ch.power === 'IRON DOME') {
      player.shield = player.maxShield;
      player.hp = Math.min(player.maxHp, player.hp + 35);
    } else if (ch.power === 'VAMPIRIC SURGE') {
      player.hp = Math.min(player.maxHp, player.hp + 60);
    } else if (ch.power === 'NOVA BLAST') {
      explodeAt(player.x, player.y, 270, 150, player);
    } else if (ch.power === 'SHOCK PULSE' || ch.power === 'TIME FREEZE') {
      for (let i = 0; i < bots.length; i++) {
        if (bots[i].alive && Math.hypot(bots[i].x - player.x, bots[i].y - player.y) < 760) {
          bots[i].freezeTimer = 4.0;
          if (ch.power === 'SHOCK PULSE') applyDamage(bots[i], 45, player, false, 'EMP');
        }
      }
    } else if (ch.power === 'GRAVITY WELL') {
      for (let i = 0; i < bots.length; i++) {
        if (bots[i].alive && Math.hypot(bots[i].x - player.x, bots[i].y - player.y) < 620) {
          bots[i].vy = -680; applyDamage(bots[i], 55, player, false, 'GRAV');
        }
      }
    } else if (ch.power === 'PLASMA BARRAGE') {
      for (let k = -3; k <= 4; k++) {
        const a = player.aim + k * 0.11;
        bullets.push({ x: player.x + Math.cos(a) * 28, y: player.y + Math.sin(a) * 28, px: player.x, py: player.y, vx: Math.cos(a) * 1450, vy: Math.sin(a) * 1450, color: '#ebb44c', plasma: true, dmg: 42, knockback: 180, drop: 15, owner: player, life: 2.0 });
      }
    } else if (ch.power === 'ORBITAL STRIKE') {
      const targets = bots.filter(b => b.alive).sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y)).slice(0, 3);
      targets.forEach(t => {
        beams.push({ x1: t.x, y1: 40, x2: t.x, y2: t.y, life: 0.35, maxLife: 0.35 });
        explodeAt(t.x, t.y, 170, 175, player);
      });
    }
  }
  if ($('btn-power')) $('btn-power').addEventListener('pointerdown', e => { if (hudEditing) return; e.stopPropagation(); activatePower(); });

  let player = createSoldier(save.callsign, 380, 980, HELMET_COLORS[save.colorIdx], true, 'alpha');
  let weaponIdx = 0, ammo = WEAPONS[0].mag, grenades = 4;

  function buildWeaponSlots() {
    const wrap = $('weapon-slots');
    if (wrap) {
      wrap.innerHTML = '';
      WEAPONS.forEach((w, idx) => {
        const btn = document.createElement('button');
        btn.className = 'w-slot' + (idx === weaponIdx ? ' active' : '');
        btn.title = `${idx + 1}. ${w.name}`;
        btn.innerHTML = `<img src="assets/weapons/${w.key}.svg" alt="${w.name}" />`;
        btn.addEventListener('pointerdown', e => { e.stopPropagation(); selectWeapon(idx); });
        wrap.appendChild(btn);
      });
    }
  }
  if ($('btn-prev-weapon')) $('btn-prev-weapon').addEventListener('pointerdown', e => { e.stopPropagation(); selectWeapon(weaponIdx - 1); });
  if ($('btn-next-weapon')) $('btn-next-weapon').addEventListener('pointerdown', e => { e.stopPropagation(); selectWeapon(weaponIdx + 1); });
  if ($('weapon-dock')) $('weapon-dock').addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    e.stopPropagation();
    selectWeapon(weaponIdx + 1);
  });

  function selectWeapon(idx) {
    const next = (idx + WEAPONS.length) % WEAPONS.length;
    if (next === weaponIdx) return;
    SFX.click(); HAPTICS.tap();
    weaponIdx = next; player.weaponIdx = weaponIdx;
    reloadTimer = 0; $('reload-track').style.display = 'none';
    ammo = WEAPONS[weaponIdx].mag;
    updateWeaponHUD();
  }

  function updateWeaponHUD() {
    const w = WEAPONS[weaponIdx];
    const inf = (activeMode === 'freeroam' && freeRoamCfg.infAmmo);
    $('hud-weapon-img').src = getWeaponSvgUrl(w);
    $('hud-weapon-name').textContent = w.name;
    $('hud-ammo-text').textContent = (w.melee || inf) ? '∞' : `${ammo}/${w.reserve === 999 ? '∞' : w.reserve}`;
    $('hud-grenades').textContent = inf ? '∞' : grenades;
    $('weapon-dock').classList.toggle('low', !w.melee && !inf && ammo <= Math.ceil(w.mag * 0.25));
    document.querySelectorAll('.w-slot').forEach((el, i) => el.classList.toggle('active', i === weaponIdx));
  }

  function updateScoreHUD() {
    if (activeMode === 'campaign') {
      const left = bots.filter(b => b.alive).length;
      $('hud-mode-tag').textContent = `L${activeLevelId}/100`;
      $('hud-score-wrap').innerHTML = left > 0 ? `<span class="accent">${left} LEFT</span>` : `<span style="color:#52b884">EXIT →</span>`;
    } else if (activeMode === 'freeroam') {
      $('hud-mode-tag').textContent = 'FREE ROAM';
      $('hud-score-wrap').innerHTML = `<span class="accent">${player.kills} K</span>`;
    } else if (activeMode === '1v1') {
      const rival = Array.from(remotePlayers.values())[0];
      $('hud-mode-tag').textContent = '1v1 LAN';
      $('hud-score-wrap').innerHTML = `<span class="accent">${player.kills}</span><span class="muted">-</span><span class="steel">${rival ? rival.kills : 0}</span>`;
    } else if (activeMode === 'tdm') {
      $('hud-mode-tag').textContent = 'TDM';
      $('hud-score-wrap').innerHTML = `<span class="accent">${teamScore.alpha}</span><span class="muted">-</span><span class="steel">${teamScore.omega}</span>`;
    } else {
      $('hud-mode-tag').textContent = activeMode.toUpperCase();
      $('hud-score-wrap').innerHTML = `<span id="hud-kills" class="accent">${player.kills}</span>`;
    }
  }

  function drawMiniMap() {
    const mc = $('minimap-preview'); if (!mc) return;
    const mctx = mc.getContext('2d'), m = getMap(activeMapKey);
    mctx.fillStyle = '#0c1015'; mctx.fillRect(0, 0, mc.width, mc.height);
    const sx = mc.width / WORLD_W, sy = mc.height / WORLD_H;
    m.platforms.forEach(p => { mctx.fillStyle = m.platTop; mctx.fillRect(p.x * sx, p.y * sy, p.w * sx, Math.max(2, p.h * sy)); });
  }

  function setMap(key) {
    const m = getMap(key);
    activeMapKey = MAPS[key] ? key : 'outpost';
    WORLD_W = m.w || 5400;
    WORLD_H = m.h || 1400;
    if ($('menu-map-select')) $('menu-map-select').value = activeMapKey;
    if ($('host-map-select')) $('host-map-select').value = activeMapKey;
    props = m.props.map(p => ({ ...p, vx: 0, vy: 0, grounded: false, alive: true }));
    pickups = m.pickups.map(p => ({ ...p, active: true, respawn: 0 }));
    drawMiniMap();
  }
  $('menu-map-select').addEventListener('change', e => { SFX.click(); HAPTICS.tap(); setMap(e.target.value); });
  $('host-map-select').addEventListener('change', e => setMap(e.target.value));
  $('menu-mode-select').addEventListener('change', e => { SFX.click(); HAPTICS.tap(); activeMode = e.target.value; });

  function addKillfeed(killer, victim, tag = 'x') {
    const kf = $('hud-killfeed');
    const el = document.createElement('div');
    el.className = 'kf-item';
    el.innerHTML = `<span class="accent">${killer}</span> <span class="muted">${tag}</span> <span class="steel">${victim}</span>`;
    kf.prepend(el);
    while (kf.children.length > 3) kf.lastChild.remove();
    setTimeout(() => el.remove(), 3800);
  }

  function isHostile(a, b) {
    if (!a || !b || a === b) return false;
    if (activeMode === 'freeroam' && freeRoamCfg.botDiff === 'passive') return a.isPlayer && !b.isPlayer;
    if (activeMode === 'tdm' || activeMode === 'campaign' || activeMode === 'freeroam') return a.team !== b.team;
    return true;
  }

  function startCampaignLevel(lvlId) {
    const lv = CAMPAIGN_LEVELS.find(l => l.id === lvlId) || CAMPAIGN_LEVELS[0];
    activeLevelId = lv.id; activeMode = 'campaign'; GRAVITY = BASE_GRAVITY;
    setMap(lv.map);
    const m = getMap(activeMapKey), sp = m.spawns;
    player = createSoldier(save.callsign, sp[0].x, sp[0].y, HELMET_COLORS[save.colorIdx], true, 'alpha', false, lv.id);
    cam.x = 0; cam.y = Math.max(0, player.y - VIEW_H / 2);
    bots = [];
    const names = ['CS-LITE', 'CS-GUARD', 'USURP-01', 'CS-HEAVY', 'ANDROID-X', 'SCOUT', 'REAPER', 'TITAN', 'VANGUARD'];
    const span = Math.max(1200, WORLD_W - 1400);
    for (let i = 0; i < lv.enemies; i++) {
      const xPos = 900 + i * (span / Math.max(1, lv.enemies));
      bots.push(createSoldier(names[i % names.length], xPos, Math.round(WORLD_H * 0.45) + (i % 3) * 120, '#c94848', false, 'omega', false, lv.id));
    }
    if (lv.boss) {
      bots.push(createSoldier(lv.id === 100 ? 'OMEGA TITAN L100' : `OVERLORD L${lv.id}`, WORLD_W - 640, Math.round(WORLD_H * 0.55), '#c94848', false, 'omega', true, lv.id));
    }
    resetMatchEntities(300, `LVL ${lv.id}/100 · ${lv.title}`);
  }

  function startFreeRoam() {
    freeRoamCfg.world = $('fr-world').value;
    freeRoamCfg.grav = parseFloat($('fr-grav').value) || 1;
    freeRoamCfg.bots = parseInt($('fr-bots').value, 10) || 0;
    freeRoamCfg.botDiff = $('fr-botdiff').value;
    freeRoamCfg.dmgMult = parseFloat($('fr-dmg').value) || 1;
    freeRoamCfg.infFly = $('fr-inf-fly').checked;
    freeRoamCfg.infAmmo = $('fr-inf-ammo').checked;
    freeRoamCfg.godMode = $('fr-god').checked;

    activeMode = 'freeroam';
    GRAVITY = BASE_GRAVITY * freeRoamCfg.grav;
    setMap(freeRoamCfg.world);
    const sp = getMap(activeMapKey).spawns;
    player = createSoldier(save.callsign, sp[0].x, sp[0].y, HELMET_COLORS[save.colorIdx], true, 'alpha');
    cam.x = 0; cam.y = Math.max(0, player.y - VIEW_H / 2);
    bots = [];
    const names = ['DRONE-A', 'SENTRY', 'SCOUT', 'GUARD', 'STRIKER', 'VANGUARD', 'REAPER', 'TITAN'];
    for (let i = 0; i < freeRoamCfg.bots; i++) {
      const xPos = 1100 + i * ((WORLD_W - 1800) / Math.max(1, freeRoamCfg.bots));
      bots.push(createSoldier(names[i % names.length], xPos, Math.round(WORLD_H * 0.5), '#c94848', false, 'omega', false, 1));
    }
    resetMatchEntities(9999, `FREE ROAM · ${getMap(activeMapKey).name}`);
    showToast(freeRoamCfg.infFly ? 'UNLIMITED FLIGHT ON' : 'FREE ROAM ACTIVE');
  }
  if ($('btn-launch-freeroam')) $('btn-launch-freeroam').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); lanRole = 'solo'; startFreeRoam(); });

  function startMatch(mapKey = activeMapKey, mode = activeMode, durationSec = 180, botCount = 6) {
    activeMode = mode;
    GRAVITY = (mode === 'freeroam') ? BASE_GRAVITY * freeRoamCfg.grav : BASE_GRAVITY;
    setMap(mapKey);
    teamScore = { alpha: 0, omega: 0 };
    const sp = getMap(activeMapKey).spawns;
    const pSpawn = (mode === '1v1' && lanRole === 'client') ? sp[sp.length - 1] : sp[0];
    player = createSoldier(save.callsign, pSpawn.x, pSpawn.y, HELMET_COLORS[save.colorIdx], true, mode === 'tdm' || mode === 'freeroam' ? 'alpha' : 'p0');
    cam.x = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x - VIEW_W / 2));
    cam.y = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y - VIEW_H / 2));
    bots = [];
    const names = ['SENTRY', 'REAPER', 'HAWK', 'TITAN', 'GHOST', 'COBRA', 'APEX', 'KILO'];
    for (let i = 0; i < botCount; i++) {
      const team = mode === 'tdm' ? (i < Math.floor(botCount / 2) ? 'alpha' : 'omega') : (mode === 'freeroam' ? 'omega' : `b${i}`);
      const teamSpawns = mode === 'tdm' ? sp.filter(p => p.team === team || p.team === 'any') : sp;
      const s = teamSpawns[(i + 1) % teamSpawns.length];
      bots.push(createSoldier(names[i % names.length], s.x, s.y, team === 'alpha' ? '#cbd5e1' : '#c94848', false, team));
    }
    resetMatchEntities(durationSec, `${mode.toUpperCase()} · ${getMap(activeMapKey).name}`);
  }

  function resetMatchEntities(durationSec, title) {
    bullets = []; shells = []; particles = []; shockwaves = []; floatTexts = []; beams = []; ghosts = []; slashes = [];
    weaponIdx = 0; player.weaponIdx = 0; ammo = WEAPONS[0].mag; grenades = 4; reloadTimer = 0;
    jetHeld = false; jetToggled = false; slomoActive = false; slomoEnergy = 100; timeScale = 1.0;
    slomoTint.style.opacity = '0'; $('btn-jet').classList.remove('on'); $('btn-slomo').classList.remove('on');
    $('reload-track').style.display = 'none';
    matchTimer = durationSec; matchActive = true;
    $('pause-title').textContent = title;
    buildWeaponSlots(); updateWeaponHUD(); updateScoreHUD();
    gotoScreen('game');
  }

  $('btn-solo-play').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap(); lanRole = 'solo';
    const mode = $('menu-mode-select').value;
    startMatch($('menu-map-select').value, mode, 180, mode === 'tdm' ? 7 : 6);
  });
  $('btn-pause').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); gotoScreen('pause'); });
  $('btn-resume').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); gotoScreen('game'); });
  $('btn-restart-match').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    if (activeMode === 'campaign') startCampaignLevel(activeLevelId);
    else if (activeMode === 'freeroam') startFreeRoam();
    else startMatch(activeMapKey, activeMode, 180, bots.length);
  });
  $('btn-quit-match').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); matchActive = false; leaveLanRoom(); gotoScreen('menu'); });
  $('btn-rematch').addEventListener('click', () => {
    SFX.click(); HAPTICS.tap();
    if (activeMode === 'campaign') startCampaignLevel(activeLevelId);
    else if (activeMode === 'freeroam') startFreeRoam();
    else startMatch(activeMapKey, activeMode, 180, bots.length);
  });
  $('btn-next-level').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); startCampaignLevel(Math.min(100, activeLevelId + 1)); });
  $('btn-end-menu').addEventListener('click', () => { SFX.click(); HAPTICS.tap(); matchActive = false; gotoScreen('menu'); });

  function renderScoreboard() {
    const list = [player, ...remotePlayers.values(), ...bots].sort((a, b) => (b.kills || 0) - (a.kills || 0));
    const body = $('scoreboard-body'); body.innerHTML = '';
    list.forEach((u, idx) => {
      const tr = document.createElement('tr');
      if (u.isPlayer) tr.style.background = 'rgba(245,158,11,0.12)';
      tr.innerHTML = `<td class="mono">${idx + 1}</td><td class="bold">${u.name}</td><td class="right mono">${u.kills || 0}</td><td class="right mono">${u.deaths || 0}</td>`;
      body.appendChild(tr);
    });
  }

  function finishMatch(campaignCleared = false) {
    matchActive = false; slomoActive = false; timeScale = 1.0; slomoTint.style.opacity = '0';
    let headline = '';
    $('btn-next-level').style.display = 'none';
    if (activeMode === 'campaign') {
      if (campaignCleared) {
        headline = `LEVEL ${activeLevelId} CLEAR`;
        if (!save.clearedLevels.includes(activeLevelId)) save.clearedLevels.push(activeLevelId);
        if (activeLevelId < 100 && save.unlockedLevel <= activeLevelId) save.unlockedLevel = activeLevelId + 1;
        save.stats.wins += 1; persistSave(); HAPTICS.kill();
        if (activeLevelId < 100) $('btn-next-level').style.display = 'inline-flex';
      } else {
        headline = `LEVEL ${activeLevelId} FAILED`;
      }
    } else if (activeMode === '1v1') {
      const rival = Array.from(remotePlayers.values())[0];
      const won = player.kills >= (rival ? rival.kills : 0);
      headline = won ? `${player.name} WINS 1v1` : `${rival.name} WINS 1v1`;
      if (won) { save.stats.wins += 1; persistSave(); HAPTICS.kill(); }
    } else if (activeMode === 'tdm') {
      const alphaWon = teamScore.alpha >= teamScore.omega;
      headline = alphaWon ? `ALPHA WINS (${teamScore.alpha}-${teamScore.omega})` : `OMEGA WINS (${teamScore.omega}-${teamScore.alpha})`;
      if (alphaWon) { save.stats.wins += 1; persistSave(); HAPTICS.kill(); }
    } else {
      const winner = [player, ...bots].sort((a, b) => b.kills - a.kills)[0];
      headline = `${winner.name} WINS`;
      if (winner.isPlayer) { save.stats.wins += 1; persistSave(); HAPTICS.kill(); }
    }
    $('victory-headline').textContent = headline;
    $('end-kills').textContent = player.kills;
    $('end-deaths').textContent = player.deaths;
    $('end-kd').textContent = (player.kills / Math.max(1, player.deaths)).toFixed(1);
    gotoScreen('victory');
  }

  // =========================================================================
  // 8. INPUTS: DEDICATED JETPACK (HOLD / TOGGLE), PB2 TIME-WARP, DUAL STICKS
  // =========================================================================
  const keys = {};
  const mouse = { sx: VIEW_W / 2, sy: VIEW_H / 2, down: false, active: false };
  const leftStick = { active: false, pid: null, dx: 0, dy: 0 };
  const rightStick = { active: false, pid: null, dx: 0, dy: 0 };

  function toggleSlomo() {
    if (slomoEnergy < 15 && !slomoActive) return;
    slomoActive = !slomoActive;
    SFX.slomo(slomoActive); HAPTICS.tap();
    $('btn-slomo').classList.toggle('on', slomoActive);
    slomoTint.style.opacity = slomoActive ? '1' : '0';
  }

  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'Escape' || e.code === 'Tab') {
      e.preventDefault();
      if (currentScreen === 'game') gotoScreen('pause');
      else if (currentScreen === 'pause') gotoScreen('game');
    }
    if (currentScreen !== 'game') return;
    if (e.code === 'KeyR') startReload();
    if (e.code === 'KeyQ') selectWeapon(weaponIdx + 1);
    if (e.code === 'KeyG') throwGrenade();
    if (e.code === 'KeyZ') toggleSlomo();
    if (e.code === 'KeyF') activatePower();
    if (e.code === 'KeyE') selectWeapon(1); // Quick Psi-Blade!
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') triggerDash(player);
    if (e.code >= 'Digit1' && e.code <= 'Digit8') selectWeapon(parseInt(e.code.slice(5), 10) - 1);
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });
  window.addEventListener('wheel', e => { if (currentScreen === 'game') selectWeapon(weaponIdx + (e.deltaY > 0 ? 1 : -1)); }, { passive: true });

  canvas.addEventListener('pointermove', e => {
    if (currentScreen !== 'game' || e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    mouse.sx = (e.clientX - r.left) * (VIEW_W / r.width);
    mouse.sy = (e.clientY - r.top) * (VIEW_H / r.height);
    mouse.active = true;
  });
  canvas.addEventListener('pointerdown', e => { if (currentScreen === 'game' && e.pointerType !== 'touch' && e.button === 0) mouse.down = true; });
  window.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') mouse.down = false; });

  function bindStick(elId, knobId, state) {
    const el = $(elId), knob = $(knobId), maxR = 38;
    function update(cx0, cy0) {
      const rect = el.getBoundingClientRect();
      let dx = cx0 - (rect.left + rect.width / 2), dy = cy0 - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = dx / dist * maxR; dy = dy / dist * maxR; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      state.dx = dx / maxR; state.dy = dy / maxR;
    }
    function end(e) {
      if (state.pid !== null && e.pointerId !== state.pid) return;
      state.active = false; state.pid = null; state.dx = 0; state.dy = 0;
      knob.style.transform = 'translate(0px, 0px)';
    }
    el.addEventListener('pointerdown', e => {
      e.stopPropagation(); if (state.pid !== null) return;
      state.pid = e.pointerId; state.active = true; el.setPointerCapture(e.pointerId);
      update(e.clientX, e.clientY);
    });
    el.addEventListener('pointermove', e => { if (state.active && e.pointerId === state.pid) update(e.clientX, e.clientY); });
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  bindStick('left-stick', 'left-knob', leftStick);
  bindStick('right-stick', 'right-knob', rightStick);

  // Dedicated JETPACK Button (Supports BOTH 1-Button Hold AND Toggle Mode!)
  const jetBtn = $('btn-jet');
  jetBtn.addEventListener('pointerdown', e => {
    e.stopPropagation(); HAPTICS.tap();
    if (save.settings.jetMode === 'toggle') {
      jetToggled = !jetToggled;
      jetBtn.classList.toggle('on', jetToggled);
    } else {
      jetBtn.setPointerCapture(e.pointerId);
      jetHeld = true;
      jetBtn.classList.add('on');
    }
  });
  const endJet = () => {
    if (save.settings.jetMode === 'hold') {
      jetHeld = false;
      jetBtn.classList.remove('on');
    }
  };
  jetBtn.addEventListener('pointerup', endJet);
  jetBtn.addEventListener('pointercancel', endJet);

  $('btn-slomo').addEventListener('pointerdown', e => { e.stopPropagation(); toggleSlomo(); });
  $('btn-reload').addEventListener('pointerdown', e => { e.stopPropagation(); startReload(); });
  $('btn-grenade').addEventListener('pointerdown', e => { e.stopPropagation(); throwGrenade(); });
  $('btn-dash').addEventListener('pointerdown', e => { e.stopPropagation(); triggerDash(player); });

  function startReload() {
    if (reloadTimer > 0) return;
    const w = WEAPONS[weaponIdx];
    if (w.melee || ammo >= w.mag) return;
    SFX.reload(); HAPTICS.reload();
    reloadTotal = w.reload; reloadTimer = w.reload;
    $('reload-track').style.display = 'block';
  }

  function triggerDash(u) {
    if (u.dashCd > 0) return;
    u.dashCd = 2.0; u.dashTimer = 0.16;
    const dirX = Math.abs(u.vx) > 40 ? Math.sign(u.vx) : Math.cos(u.aim);
    const dirY = Math.sin(u.aim) * 0.35;
    const len = Math.hypot(dirX, dirY) || 1;
    u.vx = (dirX / len) * 780; u.vy = (dirY / len) * 520 - 60;
    if (u.isPlayer) { SFX.dash(); HAPTICS.dash(); }
  }

  let gpPrev = [];
  function pollGamepad() {
    const gp = navigator.getGamepads ? navigator.getGamepads()[0] : null;
    if (!gp) return null;
    const dz = v => Math.abs(v) > 0.18 ? v : 0;
    const edge = i => gp.buttons[i]?.pressed && !gpPrev[i];
    if (currentScreen === 'game') {
      if (edge(2)) startReload();
      if (edge(3)) selectWeapon(weaponIdx + 1);
      if (edge(4)) triggerDash(player);
      if (edge(5)) throwGrenade();
      if (edge(8)) toggleSlomo();
      if (edge(9)) gotoScreen('pause');
    } else if (currentScreen === 'pause' && edge(9)) gotoScreen('game');
    gpPrev = gp.buttons.map(b => !!b.pressed);
    return {
      mx: dz(gp.axes[0] || 0), my: dz(gp.axes[1] || 0),
      ax: dz(gp.axes[2] || 0), ay: dz(gp.axes[3] || 0),
      jump: !!gp.buttons[0]?.pressed || !!gp.buttons[6]?.pressed,
      crouch: !!gp.buttons[1]?.pressed, fire: !!gp.buttons[7]?.pressed
    };
  }

  // =========================================================================
  // 9. PHYSICS, WALL-JUMP, ELEVATORS, PSI-BLADE DEFLECT & BALLISTICS
  // =========================================================================
  function segmentHitsRect(x1, y1, x2, y2, rx, ry, rw, rh) {
    let t0 = 0, t1 = 1;
    const dx = x2 - x1, dy = y2 - y1;
    const checks = [[-dx, x1 - rx], [dx, rx + rw - x1], [-dy, y1 - ry], [dy, ry + rh - y1]];
    for (const [p, q] of checks) {
      if (Math.abs(p) < 1e-8) { if (q < 0) return null; }
      else {
        const t = q / p;
        if (p < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
        else { if (t < t0) return null; if (t < t1) t1 = t; }
      }
    }
    return t0 <= t1 ? { t: t0, x: x1 + dx * t0, y: y1 + dy * t0 } : null;
  }

  function segmentHitsCircle(x1, y1, x2, y2, cx, cy, r) {
    const dx = x2 - x1, dy = y2 - y1, lenSq = dx * dx + dy * dy;
    let t = lenSq > 1e-6 ? ((cx - x1) * dx + (cy - y1) * dy) / lenSq : 0;
    t = Math.max(0, Math.min(1, t));
    const px = x1 + t * dx, py = y1 + t * dy;
    return Math.hypot(px - cx, py - cy) <= r ? { t, x: px, y: py } : null;
  }

  function setCrouchState(u, wantCrouch, platforms) {
    if (u.isBoss) return;
    const targetHh = wantCrouch ? 20 : 28;
    if (targetHh === u.hh) { u.crouching = wantCrouch; return; }
    if (targetHh > u.hh) {
      const footY = u.y + u.hh, newTop = footY - targetHh * 2;
      for (const p of platforms) {
        if (u.x + u.hw - 2 > p.x && u.x - u.hw + 2 < p.x + p.w && newTop < p.y + p.h && footY - 2 > p.y) return;
      }
    }
    const footY = u.y + u.hh; u.hh = targetHh; u.y = footY - u.hh; u.crouching = wantCrouch;
  }

  function moveAndCollideAABB(body, dt, platforms, elevators = [], bounceX = 0, bounceY = 0) {
    body.x += body.vx * dt;
    body.wallDir = 0;
    let hitX = false;
    for (const p of platforms) {
      if (body.x + body.hw > p.x && body.x - body.hw < p.x + p.w &&
          body.y + body.hh - 1.5 > p.y && body.y - body.hh + 1.5 < p.y + p.h) {
        if (body.vx > 0) { body.x = p.x - body.hw; body.wallDir = 1; }
        else if (body.vx < 0) { body.x = p.x + p.w + body.hw; body.wallDir = -1; }
        body.vx = -body.vx * bounceX; hitX = true;
      }
    }
    body.y += body.vy * dt;
    body.grounded = false;
    let hitY = false;
    const solids = elevators.length ? [...platforms, ...elevators] : platforms;
    for (const p of solids) {
      const py = p.y;
      if (body.x + body.hw - 1.5 > p.x && body.x - body.hw + 1.5 < p.x + p.w &&
          body.y + body.hh > py && body.y - body.hh < py + p.h) {
        if (body.vy >= 0) {
          body.y = py - body.hh;
          if (Math.abs(body.vy) > 95 && bounceY > 0) body.vy = -body.vy * bounceY;
          else { body.vy = 0; body.grounded = true; if (p.dy) body.y += p.dy; }
        } else { body.y = py + p.h + body.hh; body.vy = -body.vy * bounceY; }
        hitY = true;
      }
    }
    body.x = Math.max(38 + body.hw, Math.min(WORLD_W - 38 - body.hw, body.x));
    body.y = Math.max(34 + body.hh, Math.min(WORLD_H - 96 - body.hh, body.y));
    return { hitX, hitY };
  }

  function spawnFloatText(x, y, text, color) {
    floatTexts.push({ x, y, vy: -54, text, color, life: 0.72, maxLife: 0.72 });
  }

  function applyDamage(target, rawDmg, attacker, crit = false, tag = 'x') {
    if (!target || target.dashTimer > 0 || (target.alive === false)) return;
    if (target.isPlayer && activeMode === 'freeroam' && freeRoamCfg.godMode) return;
    const ch = getEquippedChar();
    let mult = (attacker?.isPlayer && activeMode === 'freeroam') ? (freeRoamCfg.dmgMult || 1) : 1;
    if (attacker?.isPlayer) {
      mult *= (attacker.dmgMult || 1);
      if (attacker.pwrTimer > 0 && ch.id === 'spectre') mult *= 2.0;
    }
    if (target.isPlayer && target.pwrTimer > 0 && ch.id === 'aegis') mult *= 0.4;
    const dmg = Math.max(1, Math.round(rawDmg * mult));
    if (target.isRemote) {
      if (attacker?.isPlayer) {
        hitMarkerTimer = 0.14; hitMarkerCrit = crit;
        if (crit) { SFX.crit(); HAPTICS.crit(); spawnFloatText(target.x, target.y - 34, `-${dmg} CRIT`, '#ebb44c'); }
        else { SFX.hit(); HAPTICS.hit(); spawnFloatText(target.x, target.y - 28, `-${dmg}`, '#f8fafc'); }
        sendLan({ type: 'hit', targetPid: target.pid, dmg, crit, tag });
      }
      return;
    }
    target.shieldDelay = 3.5;
    let rem = dmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, rem);
      target.shield -= absorbed; rem -= absorbed;
      if (target.shield <= 0) {
        spawnFloatText(target.x, target.y - 46, 'SHIELD BREAK', '#cbd5e1');
        if (target.isPlayer) HAPTICS.shieldBreak();
      }
    }
    target.hp -= rem;
    if (attacker?.isPlayer) {
      hitMarkerTimer = 0.14; hitMarkerCrit = crit;
      if (crit) { SFX.crit(); HAPTICS.crit(); spawnFloatText(target.x, target.y - 34, `-${dmg} CRIT`, '#fbbf24'); }
      else { SFX.hit(); HAPTICS.hit(); spawnFloatText(target.x, target.y - 28, `-${dmg}`, rem === 0 ? '#38bdf8' : '#f8fafc'); }
    } else if (target.isPlayer) {
      flashDamageVignette(); HAPTICS.damage();
    }
    if (target.hp <= 0) handleKill(attacker, target, crit ? 'HEADSHOT' : tag);
  }

  function handleKill(killer, victim, tag = 'x') {
    victim.deaths++; victim.streak = 0;
    if (killer?.isPlayer || victim.isPlayer) hitStop = 0.03;
    if (killer && killer !== victim) {
      killer.kills++; killer.streak++;
      if (activeMode === 'tdm') {
        if (killer.team === 'alpha') teamScore.alpha++;
        else if (killer.team === 'omega') teamScore.omega++;
      }
      if (killer.isPlayer) {
        HAPTICS.kill();
        if (simTime - killer.lastKillTime < 4.5) killer.multiKill++; else killer.multiKill = 1;
        killer.lastKillTime = simTime;
        if (killer.multiKill === 2) showStreak('DOUBLE KILL');
        else if (killer.multiKill === 3) showStreak('TRIPLE KILL');
        else if (killer.multiKill >= 4) showStreak('UNSTOPPABLE');
        save.stats.kills += 1;
        if (killer.streak > save.stats.bestStreak) save.stats.bestStreak = killer.streak;
        persistSave();
      }
      addKillfeed(killer.name, victim.name, tag);
    }

    // Campaign mode: enemies stay eliminated; player death fails level after 3 deaths
    if (activeMode === 'campaign') {
      if (!victim.isPlayer) {
        victim.alive = false;
        updateScoreHUD();
        if (bots.every(b => !b.alive)) showToast('PORTAL OPEN — HEAD EAST →');
        return;
      } else if (victim.deaths >= 3) {
        finishMatch(false); return;
      }
    }

    updateScoreHUD();
    if ((activeMode === '1v1' && killer && killer.kills >= 10) ||
        (activeMode === 'ffa' && killer && killer.kills >= 20) ||
        (activeMode === 'tdm' && (teamScore.alpha >= 25 || teamScore.omega >= 25))) {
      finishMatch(true); return;
    }

    const sp = MAPS[activeMapKey].spawns;
    const pool = activeMode === 'tdm' ? sp.filter(p => p.team === victim.team || p.team === 'any') : sp;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    victim.hp = victim.maxHp; victim.shield = victim.maxShield; victim.fuel = 100; victim.vx = 0; victim.vy = 0;
    victim.hh = victim.isBoss ? 40 : 28; victim.crouching = false;
    victim.x = pick.x; victim.y = pick.y;
  }

  function explode(ex, ey, radius, maxDmg, maxImpulse, ownerUnit) {
    SFX.explode(); if (Math.hypot(player.x - ex, player.y - ey) < 950) HAPTICS.explode();
    if (save.settings.shake && Math.hypot(player.x - ex, player.y - ey) < 950) shake = Math.max(shake, 14);
    shockwaves.push({ x: ex, y: ey, r: 8, maxR: radius, life: 0.26, maxLife: 0.26, color: '#fb923c' });
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2, spd = 90 + Math.random() * 440;
      particles.push({
        x: ex, y: ey, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 60,
        r: 4 + Math.random() * 6, color: i % 3 === 0 ? '#fef08a' : (i % 3 === 1 ? '#f97316' : '#64748b'),
        life: 0.28 + Math.random() * 0.34, maxLife: 0.62, grav: 320
      });
    }
    [player, ...bots.filter(b => b.alive), ...remotePlayers.values()].forEach(u => {
      if (ownerUnit && u !== ownerUnit && !isHostile(ownerUnit, u)) return;
      const dx = u.x - ex, dy = (u.y - 4) - ey, dist = Math.hypot(dx, dy);
      if (dist < radius && dist > 0.001) {
        const f = 1 - dist / radius;
        if (!u.isRemote) {
          u.vx += (dx / dist) * (maxImpulse * f / u.mass);
          u.vy += (dy / dist) * (maxImpulse * f / u.mass) - 180 * f;
          u.grounded = false;
        }
        if (currentScreen === 'game') applyDamage(u, u === ownerUnit ? maxDmg * f * 0.4 : maxDmg * f, ownerUnit, false, 'BLAST');
      }
    });
    props.forEach(pr => {
      if (!pr.alive) return;
      const cx = pr.x + pr.w / 2, cy = pr.y + pr.h / 2, dx = cx - ex, dy = cy - ey, dist = Math.hypot(dx, dy);
      if (dist < radius && dist > 0.001) {
        const f = 1 - dist / radius;
        pr.vx += (dx / dist) * (maxImpulse * 1.15 * f / pr.mass); pr.vy += (dy / dist) * (maxImpulse * 1.15 * f / pr.mass) - 220 * f;
        pr.hp -= maxDmg * f;
        if (pr.hp <= 0) { pr.alive = false; if (pr.type === 'barrel') setTimeout(() => explode(cx, cy, 200, 88, 760, ownerUnit), 70); }
      }
    });
  }

  function fireRailgun(shooter, angle, w) {
    const m = MAPS[activeMapKey];
    const sx = shooter.x + Math.cos(angle) * 28, sy = shooter.y - 4 + Math.sin(angle) * 28;
    let ex = sx + Math.cos(angle) * 1400, ey = sy + Math.sin(angle) * 1400;
    let bestWallT = 1;
    for (const p of m.platforms) {
      const h = segmentHitsRect(sx, sy, ex, ey, p.x, p.y, p.w, p.h);
      if (h && h.t < bestWallT) { bestWallT = h.t; ex = h.x; ey = h.y; }
    }
    beams.push({ x1: sx, y1: sy, x2: ex, y2: ey, life: 0.24, maxLife: 0.24 });
    [player, ...bots.filter(b => b.alive), ...remotePlayers.values()].forEach(t => {
      if (!isHostile(shooter, t)) return;
      const hit = segmentHitsRect(sx, sy, ex, ey, t.x - t.hw, t.y - t.hh, t.hw * 2, t.hh * 2);
      if (hit && currentScreen === 'game') {
        if (!t.isRemote) { t.vx += Math.cos(angle) * w.knockback; t.vy -= 120; }
        applyDamage(t, w.dmg, shooter, false, 'RAIL');
      }
    });
  }

  function swingPsiBlade(shooter, angle, w) {
    // PB2 Self-boost lunge + bullet deflection + melee slash!
    shooter.vx += Math.cos(angle) * 320;
    shooter.vy += Math.sin(angle) * 220 - 80;
    slashes.push({ x: shooter.x, y: shooter.y - 4, angle, life: 0.16, maxLife: 0.16 });
    // Deflect nearby hostile bullets!
    bullets.forEach(b => {
      if (!b.grenade && b.owner !== shooter && Math.hypot(b.x - shooter.x, b.y - shooter.y) < 76) {
        b.vx = -b.vx * 1.25; b.vy = -b.vy * 1.25; b.owner = shooter; b.color = '#7dd3fc';
        if (shooter.isPlayer) { SFX.deflect(); HAPTICS.crit(); spawnFloatText(b.x, b.y - 12, 'DEFLECT', '#38bdf8'); }
      }
    });
    // Melee hit hostiles in arc
    [player, ...bots.filter(b => b.alive), ...remotePlayers.values()].forEach(t => {
      if (!isHostile(shooter, t)) return;
      const dx = t.x - shooter.x, dy = t.y - shooter.y;
      if (Math.hypot(dx, dy) < 82) {
        if (!t.isRemote) { t.vx += Math.cos(angle) * w.knockback; t.vy -= 180; }
        applyDamage(t, w.dmg, shooter, false, 'PSI');
      }
    });
  }

  function spawnRemoteShot(rp, sx, sy, angle, wIdx) {
    const w = WEAPONS[wIdx] || WEAPONS[0];
    if (w.rail) { fireRailgun(rp, angle, w); return; }
    if (w.melee) { swingPsiBlade(rp, angle, w); return; }
    const count = w.pellets || 1;
    for (let i = 0; i < count; i++) {
      const a = angle + (Math.random() - 0.5) * w.spread;
      bullets.push({
        x: sx, y: sy, px: sx, py: sy, vx: Math.cos(a) * w.speed, vy: Math.sin(a) * w.speed,
        color: w.color, rocket: !!w.rocket, plasma: !!w.plasma, dmg: w.dmg, knockback: w.knockback, drop: w.drop, owner: rp, life: 2.2
      });
    }
  }

  function fireWeapon(shooter, angle) {
    const w = WEAPONS[shooter.isPlayer ? weaponIdx : shooter.weaponIdx];
    const infAmmo = shooter.isPlayer && activeMode === 'freeroam' && freeRoamCfg.infAmmo;
    if (shooter.isPlayer && !infAmmo && reloadTimer > 0) return;
    const overdrive = shooter.isPlayer && shooter.pwrTimer > 0 && save.charId === 'viper';
    const minRate = shooter.isPlayer ? (overdrive ? w.rate * 0.55 : w.rate) : Math.max(0.55, w.rate * (shooter.fireRateMult || 2.4));
    if (simTime - shooter.lastShot < minRate) return;
    if (shooter.isPlayer) {
      if (!w.melee && !infAmmo) {
        if (ammo <= 0) { startReload(); return; }
        ammo--; updateWeaponHUD();
      }
      if (save.settings.shake) shake = Math.max(shake, w.rail || w.rocket ? 8 : (w.pellets ? 5 : 2));
      SFX.shoot(w); HAPTICS.shot(w);
      sendLan({ type: 'shoot', x: Math.round(shooter.x + Math.cos(angle) * 28), y: Math.round(shooter.y - 4 + Math.sin(angle) * 28), angle: +angle.toFixed(3), weaponIdx });
    } else {
      // Nearby enemy gunfire sound (stereo panned; completely silent if >= 820px away!)
      SFX.enemyShoot(w, shooter.x, shooter.y);
    }
    shooter.lastShot = simTime;
    shooter.gunKick = w.melee ? -6 : (w.rail || w.rocket ? 7 : 3.5);
    const dmgScale = shooter.isPlayer ? 1 : (shooter.dmgMult ?? 0.35);
    const scaledW = dmgScale === 1 ? w : { ...w, dmg: Math.max(3, Math.round(w.dmg * dmgScale)) };
    if (w.melee) { swingPsiBlade(shooter, angle, scaledW); return; }

    shooter.vx -= Math.cos(angle) * ((shooter.isPlayer ? w.recoil : 24) / shooter.mass);
    shooter.vy -= Math.sin(angle) * ((shooter.isPlayer ? w.recoil : 24) * 0.8 / shooter.mass);
    if (w.rail) { fireRailgun(shooter, angle, scaledW); return; }

    if (!w.rocket && !w.plasma) {
      const back = angle + Math.PI + (Math.random() - 0.5) * 0.5;
      shells.push({
        x: shooter.x + Math.cos(angle) * 12, y: shooter.y - 4 + Math.sin(angle) * 12,
        vx: shooter.vx * 0.4 + Math.cos(back) * (95 + Math.random() * 65),
        vy: -135 - Math.random() * 75, rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 26, life: 1.5
      });
    }
    const count = w.pellets || 1;
    const spread = shooter.isPlayer ? w.spread : (w.spread + (shooter.aiSpread || 0.14));
    const mx = shooter.x + Math.cos(angle) * 28, my = shooter.y - 4 + Math.sin(angle) * 28;
    for (let i = 0; i < count; i++) {
      const a = angle + (Math.random() - 0.5) * spread;
      bullets.push({
        x: mx, y: my, px: mx, py: my,
        vx: Math.cos(a) * w.speed + shooter.vx * 0.1, vy: Math.sin(a) * w.speed + shooter.vy * 0.1,
        color: w.color, rocket: !!w.rocket, plasma: !!w.plasma, dmg: scaledW.dmg, knockback: w.knockback, drop: w.drop, owner: shooter, life: 2.2
      });
    }
    for (let i = 0; i < 4; i++) {
      particles.push({
        x: mx, y: my, vx: Math.cos(angle + (Math.random() - 0.5) * 0.5) * (170 + Math.random() * 140),
        vy: Math.sin(angle + (Math.random() - 0.5) * 0.5) * (170 + Math.random() * 140),
        r: 3 + Math.random() * 3, color: w.plasma ? '#ebb44c' : '#fef08a', life: 0.09, maxLife: 0.09, grav: 0
      });
    }
  }

  function throwGrenade() {
    const infAmmo = activeMode === 'freeroam' && freeRoamCfg.infAmmo;
    if ((!infAmmo && grenades <= 0) || currentScreen !== 'game') return;
    if (!infAmmo) grenades--;
    updateWeaponHUD(); SFX.click(); HAPTICS.tap();
    const gx = player.x + Math.cos(player.aim) * 18, gy = player.y - 10 + Math.sin(player.aim) * 18;
    const vx = player.vx * 0.5 + Math.cos(player.aim) * 620, vy = player.vy * 0.5 + Math.sin(player.aim) * 620 - 165;
    bullets.push({ x: gx, y: gy, vx, vy, hw: 7, hh: 7, rot: 0, vrot: 12, color: '#cbd5e1', grenade: true, owner: player, life: 1.85 });
    sendLan({ type: 'grenade', x: Math.round(gx), y: Math.round(gy), vx: Math.round(vx), vy: Math.round(vy) });
  }

  // =========================================================================
  // 10. SIMULATION STEP (PB2 Time-Warp, Elevators, Water/Acid, Lasers, Wall-Jump)
  // =========================================================================
  function isInPool(x, y, pools) {
    for (const pl of pools) if (x >= pl.x && x <= pl.x + pl.w && y >= pl.y && y <= pl.y + pl.h) return pl;
    return null;
  }

  function updateEnvEffects(u, dt, m) {
    if (u.shieldDelay > 0) u.shieldDelay -= dt;
    else if (u.shield < u.maxShield) u.shield = Math.min(u.maxShield, u.shield + 14 * dt);
    if (u.dashCd > 0) u.dashCd = Math.max(0, u.dashCd - dt);
    if (u.dashTimer > 0) {
      u.dashTimer -= dt;
      ghosts.push({ x: u.x, y: u.y, isPlayer: u.isPlayer, facing: Math.cos(u.aim) >= 0 ? 1 : -1, life: 0.16, maxLife: 0.16 });
    }
    // Kinetic Jump Pads
    for (const pad of m.jumpPads) {
      if (u.x + u.hw > pad.x && u.x - u.hw < pad.x + pad.w && u.y + u.hh >= pad.y - 4 && u.y + u.hh <= pad.y + pad.h + 10 && u.vy >= -80) {
        u.vy = pad.power; u.grounded = false;
        shockwaves.push({ x: pad.x + pad.w / 2, y: pad.y, r: 8, maxR: 72, life: 0.22, maxLife: 0.22, color: '#38bdf8' });
        if (u.isPlayer) { SFX.pad(); HAPTICS.pad(); }
      }
    }
    // PB2 Water / Acid Pools
    const pool = isInPool(u.x, u.y, m.pools);
    if (pool) {
      u.vx *= Math.exp(-3.5 * dt);
      u.vy *= Math.exp(-2.8 * dt);
      if (pool.kind === 'acid' && currentScreen === 'game' && Math.random() < 0.12) {
        applyDamage(u, 4, null, false, 'ACID');
      }
    }
    // PB2 Pulsing Kill Lasers
    for (const ls of m.lasers) {
      const on = ((simTime + ls.phase) % ls.period) < (ls.period * 0.45);
      if (on && Math.abs(u.x - ls.x) < u.hw + 4 && u.y + u.hh > ls.y1 && u.y - u.hh < ls.y2 && currentScreen === 'game') {
        if (Math.random() < 0.25) applyDamage(u, 14, null, false, 'LASER');
      }
    }
  }

  function physicsStep(realDt) {
    if (isPaused) return;
    if (hitStop > 0) { hitStop -= realDt; return; }

    // PB2 Time-Warp energy management
    if (slomoActive && currentScreen === 'game') {
      slomoEnergy = Math.max(0, slomoEnergy - 28 * realDt);
      if (slomoEnergy <= 0) { slomoActive = false; $('btn-slomo').classList.remove('on'); slomoTint.style.opacity = '0'; }
    } else {
      slomoEnergy = Math.min(100, slomoEnergy + 18 * realDt);
    }
    timeScale = slomoActive ? 0.35 : 1.0;
    const dt = realDt * timeScale;
    simTime += dt;
    if (hitMarkerTimer > 0) hitMarkerTimer -= realDt;
    const m = MAPS[activeMapKey];

    // Update Moving Elevators
    m.elevators.forEach(el => {
      const prevY = el.y;
      el.y = el.baseY + Math.sin(simTime * el.speed) * el.amp;
      el.dy = el.y - prevY;
    });

    if (matchActive && currentScreen === 'game') {
      matchTimer = Math.max(0, matchTimer - realDt);
      const mins = String(Math.floor(matchTimer / 60)).padStart(2, '0');
      const secs = String(Math.floor(matchTimer % 60)).padStart(2, '0');
      $('hud-timer').textContent = `${mins}:${secs}`;
      if (matchTimer <= 0) { finishMatch(false); return; }
    }

    if (reloadTimer > 0) {
      reloadTimer -= realDt;
      $('reload-fill').style.width = `${Math.min(100, (1 - reloadTimer / reloadTotal) * 100)}%`;
      if (reloadTimer <= 0) { ammo = WEAPONS[weaponIdx].mag; $('reload-track').style.display = 'none'; updateWeaponHUD(); }
    }

    const gp = pollGamepad();
    let mx = 0, firing = false, wantJump = false, wantJet = false, wantCrouch = false;
    if (currentScreen === 'game') {
      if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) mx += 1;
      if (keys['KeyW'] || keys['ArrowUp'] || keys['Space']) { wantJump = true; wantJet = true; }
      if (keys['KeyS'] || keys['ArrowDown'] || keys['ControlLeft']) wantCrouch = true;
      if (leftStick.active) {
        mx = leftStick.dx;
        if (leftStick.dy < -0.52) wantJump = true;
        if (leftStick.dy > 0.58) wantCrouch = true;
      }
      // Dedicated JETPACK Button (Hold or Toggle!)
      if (jetHeld || jetToggled) wantJet = true;
      if (gp) {
        if (gp.mx) mx = gp.mx;
        if (gp.my < -0.45 || gp.jump) { wantJump = true; wantJet = true; }
        if (gp.crouch) wantCrouch = true;
        if (Math.hypot(gp.ax, gp.ay) > 0.25) { player.aim = Math.atan2(gp.ay, gp.ax); if (save.settings.autofire || gp.fire) firing = true; }
        else if (gp.fire) firing = true;
      }
      if (rightStick.active && Math.hypot(rightStick.dx, rightStick.dy) > 0.18) {
        player.aim = Math.atan2(rightStick.dy, rightStick.dx);
        if (save.settings.autofire) firing = true;
      } else if (mouse.active) {
        const wx = mouse.sx + cam.x, wy = mouse.sy + cam.y;
        player.aim = Math.atan2(wy - (player.y - 4), wx - player.x);
        if (mouse.down) firing = true;
      }
    } else {
      mx = Math.sin(simTime * 0.85) * 0.55;
      wantJet = Math.sin(simTime * 1.6) < -0.45;
      if (bots[0]) player.aim = Math.atan2(bots[0].y - player.y, bots[0].x - player.x);
      if (Math.random() < 0.015) firing = true;
    }

    setCrouchState(player, wantCrouch && player.grounded, m.platforms);
    player.gunKick = Math.max(0, player.gunKick - 35 * realDt);
    if (player.grounded) player.coyote = 0.10; else player.coyote = Math.max(0, player.coyote - dt);

    // Ground Jump OR PB2 Wall-Jump!
    if (wantJump && player.coyote > 0) {
      player.vy = -465; player.grounded = false; player.coyote = 0;
      if (currentScreen === 'game') HAPTICS.jump();
    } else if (wantJump && !player.grounded && player.wallDir !== 0 && player.vy > -120) {
      player.vx = -player.wallDir * 440; player.vy = -480;
      if (currentScreen === 'game') HAPTICS.jump();
    }

    if (player.dashTimer <= 0) {
      player.vx += mx * (player.grounded ? (player.crouching ? 1200 : 2350) : 1380) * dt;
      player.vx *= player.grounded ? Math.exp(-8.6 * dt) : Math.exp(-1.8 * dt);
    }

    // Jetpack Thrust (Dedicated Hold/Toggle OR Space/W; Unlimited in Free-Roam)
    const infFly = (activeMode === 'freeroam' && freeRoamCfg.infFly);
    if (infFly) player.fuel = 100;
    if (wantJet && (infFly || player.fuel > 0)) {
      player.vy -= 2480 * dt; player.vx += mx * 340 * dt;
      player.grounded = false;
      if (!infFly) { player.fuel = Math.max(0, player.fuel - 36 * dt); player.fuelDelay = 0.35; }
      const facing = Math.cos(player.aim) >= 0 ? 1 : -1;
      const trail = TRAILS.find(t => t.id === save.gear.trail) || TRAILS[0];
      particles.push({
        x: player.x - facing * 14 + (Math.random() - 0.5) * 5, y: player.y + 12,
        vx: player.vx * 0.2 + (Math.random() - 0.5) * 60, vy: 175 + Math.random() * 120,
        r: 4 + Math.random() * 3, color: Math.random() > 0.4 ? trail.c1 : trail.c2, life: 0.20, maxLife: 0.20, grav: -60
      });
    } else {
      if (player.fuelDelay > 0) player.fuelDelay -= dt;
      else player.fuel = Math.min(100, player.fuel + 42 * dt);
    }

    player.vy = Math.max(-1050, Math.min(player.vy + GRAVITY * dt, 800));
    moveAndCollideAABB(player, dt, m.platforms, m.elevators, 0, 0);
    updateEnvEffects(player, dt, m);
    player.lean = Math.max(-0.18, Math.min(0.18, player.vx / 1600));
    if (player.grounded && Math.abs(player.vx) > 25) player.walkPhase += Math.abs(player.vx) * dt * 0.065;
    if (firing) fireWeapon(player, player.aim);

    // Campaign Extraction Portal Check
    if (activeMode === 'campaign' && currentScreen === 'game' && bots.every(b => !b.alive)) {
      const ep = m.exitPortal;
      if (player.x > ep.x - 20 && player.x < ep.x + ep.w + 20 && player.y > ep.y - 20 && player.y < ep.y + ep.h + 20) {
        finishMatch(true); return;
      }
    }

    // Smooth Follow Camera
    const lookX = Math.cos(player.aim) * 85, lookY = Math.sin(player.aim) * 45;
    const targetCamX = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x + lookX - VIEW_W / 2));
    const targetCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y + lookY - VIEW_H / 2));
    const camLerp = 1 - Math.exp(-8.5 * realDt);
    cam.x += (targetCamX - cam.x) * camLerp; cam.y += (targetCamY - cam.y) * camLerp;

    // Intelligent Tactical AI
    const activeBots = bots.filter(b => b.alive);
    const allUnits = [player, ...activeBots, ...remotePlayers.values()];
    activeBots.forEach(b => {
      b.gunKick = Math.max(0, b.gunKick - 35 * realDt);
      let goalX = b.x + b.aiDir * 240, goalY = b.y, target = null;
      if (b.hp < b.maxHp * 0.4) {
        let bestD = 9999;
        for (const pk of pickups) if (pk.active && pk.kind === 'medkit') {
          const d = Math.hypot(pk.x - b.x, pk.y - b.y);
          if (d < bestD) { bestD = d; goalX = pk.x; goalY = pk.y; }
        }
      }
      let bestDist = 9999;
      for (const other of allUnits) {
        if (!isHostile(b, other)) continue;
        const d = Math.hypot(other.x - b.x, other.y - b.y);
        if (d < bestDist) { bestDist = d; target = other; }
      }
      if (target && b.hp >= b.maxHp * 0.4) {
        if (bestDist > 350) { goalX = target.x; goalY = target.y - 40; }
        else if (bestDist < 170) { goalX = b.x - Math.sign(target.x - b.x) * 200; goalY = target.y - 60; }
        else { goalX = b.x + Math.sin(simTime * 2 + b.mass) * 120; goalY = target.y - 30; }
      }
      const desiredDir = Math.sign(goalX - b.x) || b.aiDir;
      b.vx += desiredDir * (b.grounded ? 1500 : 820) * dt;
      b.vx *= b.grounded ? Math.exp(-7.5 * dt) : Math.exp(-1.8 * dt);
      b.aiJet -= dt;
      if ((goalY < b.y - 75 || b.y > WORLD_H - 220) && b.aiJet <= 0 && b.fuel > 20) b.aiJet = 0.55;
      if (b.aiJet > 0 && b.fuel > 0) {
        b.vy -= 2160 * dt; b.fuel = Math.max(0, b.fuel - 35 * dt);
        particles.push({ x: b.x, y: b.y + 14, vx: (Math.random() - 0.5) * 50, vy: 165, r: 3.5, color: b.team === 'alpha' ? '#38bdf8' : '#fb923c', life: 0.16, maxLife: 0.16, grav: 0 });
      } else { b.fuel = Math.min(100, b.fuel + 30 * dt); }
      b.vy = Math.max(-1050, Math.min(b.vy + GRAVITY * dt, 780));
      const col = moveAndCollideAABB(b, dt, m.platforms, m.elevators, 0, 0);
      if (col.hitX) { b.aiDir *= -1; b.vy = -420; }
      updateEnvEffects(b, dt, m);
      b.lean = Math.max(-0.18, Math.min(0.18, b.vx / 1600));
      if (b.grounded && Math.abs(b.vx) > 25) b.walkPhase += Math.abs(b.vx) * dt * 0.06;
      if (target) {
        const w = WEAPONS[b.weaponIdx];
        const leadT = Math.min(0.45, bestDist / Math.max(400, w.speed || 1000));
        b.aim = Math.atan2((target.y + (target.vy || 0) * leadT * 0.5) - b.y, (target.x + (target.vx || 0) * leadT) - b.x);
        if (bestDist < (b.isBoss ? 920 : 760) && Math.random() < (b.isBoss ? 0.04 : 0.02)) fireWeapon(b, b.aim);
      }
    });

    pickups.forEach(pk => {
      if (!pk.active) { pk.respawn -= dt; if (pk.respawn <= 0) pk.active = true; return; }
      for (const u of [player, ...activeBots]) {
        if (Math.hypot(u.x - pk.x, u.y - pk.y) < 34) {
          pk.active = false; pk.respawn = 12;
          if (pk.kind === 'medkit') { u.hp = Math.min(u.maxHp, u.hp + 45); u.shield = Math.min(u.maxShield, u.shield + 20); if (u.isPlayer) { SFX.pickup(); HAPTICS.pickup(); spawnFloatText(u.x, u.y - 40, '+45 HP', '#4ade80'); } }
          else if (u.isPlayer) { ammo = WEAPONS[weaponIdx].mag; grenades = Math.min(6, grenades + 2); updateWeaponHUD(); SFX.pickup(); HAPTICS.pickup(); spawnFloatText(u.x, u.y - 40, '+AMMO', '#fbbf24'); }
          break;
        }
      }
    });

    props.forEach(pr => {
      if (!pr.alive) return;
      pr.vy = Math.min(pr.vy + GRAVITY * dt, 780);
      pr.vx *= pr.grounded ? Math.exp(-7.0 * dt) : Math.exp(-0.9 * dt);
      const body = { x: pr.x + pr.w / 2, y: pr.y + pr.h / 2, vx: pr.vx, vy: pr.vy, hw: pr.w / 2, hh: pr.h / 2, grounded: pr.grounded };
      moveAndCollideAABB(body, dt, m.platforms, m.elevators, 0.35, 0.25);
      pr.x = body.x - pr.w / 2; pr.y = body.y - pr.h / 2; pr.vx = body.vx; pr.vy = body.vy; pr.grounded = body.grounded;
      if (Math.abs((pr.x + pr.w / 2) - player.x) < pr.w / 2 + player.hw && Math.abs((pr.y + pr.h / 2) - player.y) < pr.h / 2 + player.hh) {
        pr.vx += ((pr.x + pr.w / 2) >= player.x ? 1 : -1) * 190 * dt + player.vx * 0.14;
      }
    });

    // Swept Raycast Bullets (PB2 Water Drag + Grenade Real-Time Fuse!)
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      if (b.grenade) {
        b.life -= realDt; // Classic PB2: grenade fuse ticks at normal speed during Time Warp!
        b.vy += GRAVITY * dt;
        const col = moveAndCollideAABB(b, dt, m.platforms, m.elevators, 0.56, 0.56);
        if (b.grounded) { b.vx *= Math.exp(-3.8 * dt); b.vrot = b.vx * 0.05; }
        if (col.hitX || col.hitY) b.vrot *= 0.7;
        b.rot += b.vrot * dt;
        if (b.life <= 0) { explode(b.x, b.y, 200, 92, 760, b.owner); bullets.splice(i, 1); }
        continue;
      }
      b.life -= dt;
      // PB2 Water slows bullets!
      const inWater = isInPool(b.x, b.y, m.pools);
      const speedMul = inWater ? 0.45 : 1.0;
      if (b.rocket) {
        const ang = Math.atan2(b.vy, b.vx);
        b.vx += Math.cos(ang) * 660 * dt; b.vy += Math.sin(ang) * 660 * dt + b.drop * dt;
        particles.push({ x: b.x, y: b.y, vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.5) * 30, r: 4, color: '#cbd5e1', life: 0.26, maxLife: 0.26, grav: -40 });
      } else { b.vy += (b.drop || 0) * dt; }

      b.px = b.x; b.py = b.y;
      const nx = b.x + b.vx * dt * speedMul, ny = b.y + b.vy * dt * speedMul;
      let bestT = 2, bestHit = null;
      for (const p of [...m.platforms, ...m.elevators]) {
        const h = segmentHitsRect(b.px, b.py, nx, ny, p.x, p.y, p.w, p.h);
        if (h && h.t < bestT) { bestT = h.t; bestHit = { type: 'wall', x: h.x, y: h.y }; }
      }
      for (const pr of props) {
        if (!pr.alive) continue;
        const h = segmentHitsRect(b.px, b.py, nx, ny, pr.x, pr.y, pr.w, pr.h);
        if (h && h.t < bestT) { bestT = h.t; bestHit = { type: 'prop', pr, x: h.x, y: h.y }; }
      }
      for (const t of allUnits) {
        if (!isHostile(b.owner, t)) continue;
        const headHit = segmentHitsCircle(b.px, b.py, nx, ny, t.x, t.y - t.hh + 12, t.isBoss ? 18 : 13);
        if (headHit && headHit.t < bestT) { bestT = headHit.t; bestHit = { type: 'soldier', target: t, crit: true, x: headHit.x, y: headHit.y }; }
        const bodyHit = segmentHitsRect(b.px, b.py, nx, ny, t.x - t.hw, t.y - t.hh + 12, t.hw * 2, t.hh * 2 - 12);
        if (bodyHit && bodyHit.t < bestT) { bestT = bodyHit.t; bestHit = { type: 'soldier', target: t, crit: false, x: bodyHit.x, y: bodyHit.y }; }
      }

      if (bestHit) {
        if (b.rocket) explode(bestHit.x, bestHit.y, 185, 88, 720, b.owner);
        else if (bestHit.type === 'wall') {
          for (let k = 0; k < 5; k++) particles.push({ x: bestHit.x, y: bestHit.y, vx: -b.vx * 0.12 + (Math.random() - 0.5) * 180, vy: -b.vy * 0.12 + (Math.random() - 0.5) * 180, r: 2.2, color: b.plasma ? '#38bdf8' : '#fde047', life: 0.16, maxLife: 0.16, grav: 360 });
        } else if (bestHit.type === 'prop') {
          const pr = bestHit.pr;
          pr.vx += Math.sign(b.vx) * (b.knockback * 0.7 / pr.mass); pr.vy -= 55 / pr.mass; pr.hp -= b.dmg;
          if (pr.hp <= 0) { pr.alive = false; if (pr.type === 'barrel') explode(pr.x + pr.w / 2, pr.y + pr.h / 2, 200, 88, 760, b.owner); }
        } else if (bestHit.type === 'soldier') {
          const t = bestHit.target, ang = Math.atan2(b.vy, b.vx);
          if (!t.isRemote) { t.vx += Math.cos(ang) * (b.knockback / t.mass); t.vy += Math.sin(ang) * (b.knockback * 0.5 / t.mass) - 40; }
          if (currentScreen === 'game') applyDamage(t, (t.isPlayer ? b.dmg * 0.45 : b.dmg) * (bestHit.crit ? 1.5 : 1), b.owner, bestHit.crit);
          for (let k = 0; k < 6; k++) particles.push({ x: bestHit.x, y: bestHit.y, vx: (Math.random() - 0.5) * 240, vy: (Math.random() - 0.5) * 240, r: 2.5, color: b.plasma ? '#38bdf8' : '#f97316', life: 0.22, maxLife: 0.22, grav: 500 });
        }
        bullets.splice(i, 1); continue;
      }
      b.x = nx; b.y = ny;
      if (b.life <= 0) bullets.splice(i, 1);
    }

    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i]; s.life -= dt; s.vy += GRAVITY * 0.85 * dt;
      const body = { x: s.x, y: s.y, vx: s.vx, vy: s.vy, hw: 2, hh: 2, grounded: false };
      const c = moveAndCollideAABB(body, dt, m.platforms, [], 0.45, 0.45);
      s.x = body.x; s.y = body.y; s.vx = body.vx; s.vy = body.vy;
      if (body.grounded) { s.vx *= Math.exp(-8 * dt); s.vrot *= 0.8; }
      if (c.hitY) s.vrot *= 0.6; s.rot += s.vrot * dt;
      if (s.life <= 0) shells.splice(i, 1);
    }
    if (particles.length > 120) particles.splice(0, particles.length - 120);
    for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; p.vy += (p.grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) particles.splice(i, 1); }
    for (let i = shockwaves.length - 1; i >= 0; i--) { const sw = shockwaves[i]; sw.life -= dt; sw.r = sw.maxR * (1 - sw.life / sw.maxLife); if (sw.life <= 0) shockwaves.splice(i, 1); }
    for (let i = floatTexts.length - 1; i >= 0; i--) { const ft = floatTexts[i]; ft.y += ft.vy * realDt; ft.life -= realDt; if (ft.life <= 0) floatTexts.splice(i, 1); }
    for (let i = beams.length - 1; i >= 0; i--) { beams[i].life -= realDt; if (beams[i].life <= 0) beams.splice(i, 1); }
    for (let i = ghosts.length - 1; i >= 0; i--) { ghosts[i].life -= realDt; if (ghosts[i].life <= 0) ghosts.splice(i, 1); }
    for (let i = slashes.length - 1; i >= 0; i--) { slashes[i].life -= realDt; if (slashes[i].life <= 0) slashes.splice(i, 1); }

    if (lanSocket && lanSocket.readyState === 1 && currentScreen === 'game') {
      netBroadcastAcc += realDt;
      if (netBroadcastAcc >= 0.05) {
        netBroadcastAcc = 0;
        sendLan({
          type: 'state', name: save.callsign, x: Math.round(player.x), y: Math.round(player.y),
          vx: Math.round(player.vx), vy: Math.round(player.vy), aim: +player.aim.toFixed(2),
          hp: Math.round(player.hp), shield: Math.round(player.shield), weaponIdx,
          crouching: player.crouching, kills: player.kills, deaths: player.deaths
        });
      }
    }

    const sPct = Math.max(0, Math.round((player.shield / player.maxShield) * 100));
    const hPct = Math.max(0, Math.round((player.hp / player.maxHp) * 100));
    const fPct = Math.round(player.fuel);
    const dReady = player.dashCd <= 0;
    if (sPct !== hudCache.s) { hudCache.s = sPct; $('hud-shield-bar').style.width = sPct + '%'; }
    if (hPct !== hudCache.h) { hudCache.h = hPct; $('hud-hp-bar').style.width = hPct + '%'; }
    if (fPct !== hudCache.f) { hudCache.f = fPct; $('hud-fuel-bar').style.width = fPct + '%'; }
    if (player.pwrCd > 0) player.pwrCd = Math.max(0, player.pwrCd - realDt);
    if (player.pwrTimer > 0) player.pwrTimer = Math.max(0, player.pwrTimer - realDt);
    const pwrLabel = player.pwrTimer > 0 ? 'ON' : (player.pwrCd > 0 ? Math.ceil(player.pwrCd) + 's' : 'PWR');
    if (dReady !== hudCache.d) { hudCache.d = dReady; $('btn-dash').style.opacity = dReady ? '1' : '0.42'; }
    if (pwrLabel !== hudCache.p) {
      hudCache.p = pwrLabel;
      if ($('hud-pwr-cd')) $('hud-pwr-cd').textContent = pwrLabel;
      if ($('btn-power')) {
        $('btn-power').style.opacity = player.pwrCd > 0 && player.pwrTimer <= 0 ? '0.45' : '1';
        $('btn-power').classList.toggle('on', player.pwrTimer > 0);
      }
    }
  }
  const hudCache = { s: -1, h: -1, f: -1, d: null, p: '' };

  // =========================================================================
  // 11. MULTI-LAYER PB2 RENDERER
  // =========================================================================
  function drawPlatform(p, m) {
    // 3D Extruded Underside Drop-Shadow & Bevel Depth (Zero-lag pure fillRect)
    if (p.kind !== 'wall' && p.y > 40 && p.y < WORLD_H - 120) {
      ctx.fillStyle = 'rgba(4, 6, 10, 0.42)';
      ctx.fillRect(p.x + 6, p.y + p.h, p.w - 2, 10);
    }
    // Main Steel Front Face
    ctx.fillStyle = m.platFill;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    // 3D Recessed Lower Shadow Lip
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.fillRect(p.x, p.y + p.h - 7, p.w, 7);
    // 3D Left-Side Lit Edge + Right-Side Dark Shadow Edge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(p.x + 1, p.y + 1, 3, p.h - 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.fillRect(p.x + p.w - 4, p.y + 1, 3, p.h - 2);

    if (p.kind === 'hazard') {
      ctx.fillStyle = '#d4962a'; ctx.fillRect(p.x, p.y, p.w, 7);
      ctx.fillStyle = '#12161f';
      for (let x = p.x; x < p.x + p.w - 10; x += 24) ctx.fillRect(x, p.y, 12, 7);
      ctx.fillStyle = 'rgba(255, 240, 200, 0.35)';
      ctx.fillRect(p.x, p.y, p.w, 2);
    } else if (p.w > 40 && p.y > 40) {
      // 3D Top Bevel Deck Plate + Specular Highlight
      ctx.fillStyle = m.platTop; ctx.fillRect(p.x, p.y, p.w, 7);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)'; ctx.fillRect(p.x + 2, p.y + 1, p.w - 4, 2);
      // 3D Structural Truss Panels & Rivets
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      for (let x = p.x + 18; x < p.x + p.w - 28; x += 56) {
        ctx.fillRect(x, p.y + 10, 34, Math.max(4, p.h - 19));
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      for (let x = p.x + 10; x < p.x + p.w - 10; x += 56) {
        ctx.fillRect(x, p.y + 11, 3, 3);
      }
    }
    ctx.strokeStyle = m.platBorder; ctx.lineWidth = 2; ctx.strokeRect(p.x, p.y, p.w, p.h);
  }

  let suitCacheId = null, suitCacheCanvas = null;
  function getPlayerSprite(suit) {
    const sp = SPRITES.player;
    if (!sp || !sp.complete || sp.naturalWidth === 0) return null;
    if (!suit || !suit.filter || suit.filter === 'none') return sp;
    if (suitCacheId === suit.id && suitCacheCanvas) return suitCacheCanvas;
    const c = document.createElement('canvas');
    c.width = sp.naturalWidth; c.height = sp.naturalHeight;
    const cctx = c.getContext('2d');
    cctx.filter = suit.filter;
    cctx.drawImage(sp, 0, 0);
    suitCacheId = suit.id; suitCacheCanvas = c;
    return c;
  }

  const CHAR_STYLES = [
    { leg: '#334155', boot: '#0f172a', trim: '#ebb44c', visor: '#ebb44c', helm: 'recon',     cape: false },
    { leg: '#475569', boot: '#1e293b', trim: '#cbd5e1', visor: '#e2e8f0', helm: 'heavy',     cape: false },
    { leg: '#1e2430', boot: '#090c11', trim: '#94a3b8', visor: '#c94848', helm: 'stealth',   cape: true  },
    { leg: '#4a2525', boot: '#1c0f0f', trim: '#d4962a', visor: '#ebb44c', helm: 'exo',       cape: false },
    { leg: '#3b4252', boot: '#161b24', trim: '#b9c5d6', visor: '#e2e8f0', helm: 'heavy',     cape: false },
    { leg: '#44403c', boot: '#1c1917', trim: '#ebb44c', visor: '#f3c462', helm: 'exo',       cape: true  },
    { leg: '#262626', boot: '#0a0a0a', trim: '#c94848', visor: '#c94848', helm: 'stealth',   cape: true  },
    { leg: '#334155', boot: '#0f172a', trim: '#d4962a', visor: '#ebb44c', helm: 'mech',      cape: false }
  ];

  function drawAnimatedLeg(hipX, hipY, angle, crouch, legCol, bootCol, trimCol) {
    const thigh = crouch ? 9 : 13, shin = crouch ? 9 : 13;
    const kneeX = hipX + Math.sin(angle) * thigh;
    const kneeY = hipY + Math.cos(angle) * thigh;
    const shinAng = angle - (crouch ? 0.85 : (angle > 0 ? 0.35 : 0.15));
    const footX = kneeX + Math.sin(shinAng) * shin;
    const footY = kneeY + Math.cos(shinAng) * shin;

    ctx.lineCap = 'round';
    ctx.strokeStyle = '#07090d'; ctx.lineWidth = 8.5;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
    ctx.strokeStyle = legCol; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
    // Armored Knee Pad + Boot
    ctx.fillStyle = trimCol; ctx.fillRect(kneeX - 2.5, kneeY - 2, 5, 4);
    ctx.fillStyle = bootCol; ctx.fillRect(footX - 3.5, footY - 2.5, 9, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(footX - 2.5, footY - 2, 6, 1.5);
  }

  function drawSoldier(u, suitOverride) {
    ctx.save(); ctx.translate(u.x, u.y);
    const scale = u.isBoss ? 1.45 : 1.0;
    const facing = Math.cos(u.aim) >= 0 ? 1 : -1;
    const moving = u.grounded && Math.abs(u.vx) > 18;
    const bob = moving ? Math.abs(Math.sin(u.walkPhase)) * -3.0 : 0;

    if (u.grounded) {
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath(); ctx.ellipse(0, u.hh, 18 * scale, 4.8, 0, 0, Math.PI * 2); ctx.fill();
    }

    const isAlly = u.isPlayer || ((activeMode === 'tdm' || activeMode === 'campaign') && u.team === 'alpha');
    const chIdx = u.isPlayer ? Math.max(0, CHARACTERS.findIndex(c => c.id === save.charId)) : (hashStr(u.name || 'B') % CHAR_STYLES.length);
    const chData = u.isPlayer ? CHARACTERS[chIdx] : null;
    const cStyle = CHAR_STYLES[chIdx % CHAR_STYLES.length];
    const legCol = u.isPlayer ? (chData?.vipTier >= 3 ? '#7c5514' : cStyle.leg) : (isAlly ? '#334155' : '#3a2224');
    const trimCol = u.isPlayer ? (chData?.vipTier >= 3 ? '#f3c462' : cStyle.trim) : (u.isBoss ? '#ebb44c' : '#c94848');
    const visorCol = u.isPlayer ? (chData?.vipTier >= 3 ? '#fef08a' : cStyle.visor) : '#c94848';

    ctx.save();
    ctx.rotate(u.lean || 0);
    ctx.scale(facing * scale, scale);

    // Flowing Tactical Cape / Scarf for Stealth & Elite VIP Characters
    if (u.isPlayer && (cStyle.cape || (chData && chData.vipTier >= 2))) {
      const flutter = Math.sin(simTime * 11) * 4 - Math.min(18, Math.abs(u.vx) * 0.04);
      ctx.fillStyle = chData?.vipTier >= 3 ? '#9a6712' : '#1e2430';
      ctx.strokeStyle = '#07090d'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-6, -12 + bob);
      ctx.lineTo(-22 + flutter, 12 + bob);
      ctx.lineTo(-10 + flutter * 0.6, 16 + bob);
      ctx.lineTo(-2, -4 + bob);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // 1. REAL ARTICULATED ANIMATED ARMORED LEGS (Swing on run, tuck on crouch, angle in air!)
    let strideA = 0, strideB = 0;
    if (moving) {
      strideA = Math.sin(u.walkPhase * 1.15) * 0.78;
      strideB = -strideA;
    } else if (!u.grounded) {
      strideA = 0.42; strideB = -0.35;
    } else if (u.crouching) {
      strideA = 0.52; strideB = -0.25;
    }
    const hipY = u.crouching ? 10 : 5;
    drawAnimatedLeg(-3, hipY + bob * 0.5, strideB, u.crouching, '#141922', '#07090d', '#475569');
    drawAnimatedLeg(3, hipY + bob * 0.5, strideA, u.crouching, legCol, cStyle.boot, trimCol);

    // 2. Upper Torso & Helmet (Top 70% of painted sprite — static frozen legs clipped out!)
    const sp = u.isPlayer ? getPlayerSprite(suitOverride) : (isAlly ? SPRITES.player : SPRITES.enemy);
    if (sp && (sp.naturalWidth || sp.width) > 0) {
      const sw = sp.naturalWidth || sp.width, sh = sp.naturalHeight || sp.height;
      const cropH = sh * 0.68;
      const drawH = 44 * (u.crouching ? 0.88 : 1), drawW = 64 * (sw / sh);
      ctx.drawImage(sp, 0, 0, sw, cropH, -drawW * 0.46, -32 + (u.crouching ? 6 : 0) + bob, drawW, drawH);
    }

    // 3. Distinct Per-Character Helmet Crest / Shoulder Pauldron / Visor Accent
    const headY = -24 + (u.crouching ? 6 : 0) + bob;
    if (u.isPlayer || u.isBoss) {
      if (cStyle.helm === 'heavy' || cStyle.helm === 'mech' || u.isBoss) {
        ctx.fillStyle = trimCol; ctx.fillRect(-10, headY + 12, 11, 7); // Heavy Shoulder Pauldron
        ctx.fillStyle = '#07090d'; ctx.strokeRect(-10, headY + 12, 11, 7);
      }
      if (cStyle.helm === 'exo' || (chData && chData.vipTier >= 3)) {
        // Aero Fin / Sovereign Crown Crest
        ctx.fillStyle = trimCol;
        ctx.beginPath(); ctx.moveTo(-6, headY - 2); ctx.lineTo(6, headY - 7); ctx.lineTo(4, headY + 1); ctx.closePath(); ctx.fill();
      }
      // Glowing Tactical Visor Slit
      ctx.fillStyle = visorCol;
      ctx.fillRect(3, headY + 2, 7, 3);
    }
    ctx.restore();

    // 4. Unique 3D Weapon Sprite (All 100 weapons have distinct silhouettes!)
    const wDef = WEAPONS[u.isPlayer ? weaponIdx : (u.weaponIdx || 0)];
    const wImg = getWeaponImage(wDef);
    if (wImg && wImg.complete && wImg.naturalWidth > 0) {
      ctx.save(); ctx.translate(0, -2 + (u.crouching ? 5 : 0) + bob); ctx.rotate(u.aim);
      if (facing < 0) ctx.scale(1, -1);
      const kick = -(u.gunKick || 0);
      ctx.drawImage(wImg, -4 + kick, -10, 44 * scale, 17 * scale);
      ctx.restore();
    }

    if (!u.isPlayer) {
      ctx.font = 'bold 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = u.isBoss ? '#ebb44c' : (isAlly ? '#cbd5e1' : 'rgba(237,241,247,0.92)');
      ctx.fillText(u.name, 0, -u.hh - 14);
      const bw = u.isBoss ? 64 : 36;
      ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(-bw / 2, -u.hh - 10, bw, 4);
      ctx.fillStyle = isAlly ? '#cbd5e1' : '#c94848';
      ctx.fillRect(-bw / 2, -u.hh - 10, bw * Math.max(0, (u.hp || 0) / (u.maxHp || 100)), 4);
    }
    ctx.restore();
  }

  function renderRadar() {
    if (currentScreen !== 'game') return;
    const rw = 128, rh = 30, rx = Math.round((VIEW_W - rw) / 2), ry = 46;
    const m = MAPS[activeMapKey], sx = rw / WORLD_W, sy = rh / WORLD_H;
    ctx.save();
    ctx.fillStyle = 'rgba(12, 15, 21, 0.78)'; ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'; ctx.lineWidth = 1;
    ctx.fillRect(rx, ry, rw, rh); ctx.strokeRect(rx, ry, rw, rh);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
    for (let i = 0; i < m.platforms.length; i++) {
      const p = m.platforms[i];
      if (p.y > 40 && p.y < WORLD_H - 110) ctx.fillRect(rx + p.x * sx, ry + p.y * sy, Math.max(2, p.w * sx), 1.5);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.strokeRect(rx + cam.x * sx, ry + cam.y * sy, VIEW_W * sx, VIEW_H * sy);
    for (let i = 0; i < bots.length; i++) {
      const b = bots[i]; if (!b.alive) continue;
      ctx.fillStyle = b.isBoss ? '#ebb44c' : ((activeMode === 'tdm' && b.team === 'alpha') ? '#cbd5e1' : '#c94848');
      ctx.fillRect(rx + b.x * sx - 1.5, ry + b.y * sy - 1.5, b.isBoss ? 4 : 3, b.isBoss ? 4 : 3);
    }
    remotePlayers.forEach(rp => {
      ctx.fillStyle = '#c94848';
      ctx.fillRect(rx + rp.x * sx - 2, ry + rp.y * sy - 2, 4, 4);
    });
    ctx.fillStyle = '#ebb44c'; ctx.fillRect(rx + player.x * sx - 2, ry + player.y * sy - 2, 4, 4);
    ctx.restore();
  }

  function renderScene() {
    const m = MAPS[activeMapKey];
    const minX = cam.x - 100, maxX = cam.x + VIEW_W + 100;
    ctx.save();
    if (shake > 0.2) { ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= 0.84; }

    // LAYER 0: Pre-Scaled 1:1 Parallax Backdrop Blit (Zero per-frame JPEG resampling!)
    const bg = getCachedBg(m.bgKey || activeMapKey);
    if (bg) {
      const pX = Math.floor(-(cam.x * 0.25) % VIEW_W), pY = Math.floor(-(cam.y * 0.14)) - 20;
      ctx.drawImage(bg, pX, pY);
      ctx.drawImage(bg, pX + VIEW_W, pY);
    } else { ctx.fillStyle = '#10141c'; ctx.fillRect(0, 0, VIEW_W, VIEW_H); }

    ctx.save(); ctx.translate(-cam.x, -cam.y);

    // LAYER 1: PB2 Facility Structural Columns (Medium/High Graphics)
    if (save.settings.gfx !== 'low') {
      for (let x = 400; x < WORLD_W - 200; x += 650) {
        if (x < minX || x > maxX) continue;
        ctx.fillStyle = 'rgba(16, 20, 28, 0.56)';
        ctx.fillRect(x, 32, 46, WORLD_H - 128);
        ctx.fillStyle = 'rgba(212, 150, 42, 0.22)';
        ctx.fillRect(x + 20, 120, 5, WORLD_H - 280);
      }
    }

    // LAYER 2: Water / Acid Pools, Pulsing Kill Lasers, Moving Elevators, Jump Pads (Frustum-Culled)
    for (let i = 0; i < m.pools.length; i++) {
      const pl = m.pools[i];
      if (pl.x + pl.w < minX || pl.x > maxX) continue;
      ctx.fillStyle = pl.kind === 'acid' ? 'rgba(60, 153, 107, 0.32)' : 'rgba(71, 95, 122, 0.38)';
      ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
      ctx.fillStyle = pl.kind === 'acid' ? 'rgba(110, 200, 150, 0.65)' : 'rgba(185, 197, 214, 0.55)';
      ctx.fillRect(pl.x, pl.y, pl.w, 3);
    }

    for (let i = 0; i < m.lasers.length; i++) {
      const ls = m.lasers[i];
      if (ls.x < minX || ls.x > maxX) continue;
      const on = ((simTime + ls.phase) % ls.period) < (ls.period * 0.45);
      ctx.fillStyle = '#1e2430'; ctx.fillRect(ls.x - 8, ls.y1 - 4, 16, 8); ctx.fillRect(ls.x - 8, ls.y2 - 4, 16, 8);
      if (on) {
        ctx.strokeStyle = 'rgba(201, 72, 72, 0.48)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(ls.x, ls.y1); ctx.lineTo(ls.x, ls.y2); ctx.stroke();
        ctx.strokeStyle = '#fde2e2'; ctx.lineWidth = 2; ctx.stroke();
      }
    }

    for (let i = 0; i < m.elevators.length; i++) {
      const el = m.elevators[i];
      if (el.x + el.w < minX || el.x > maxX) continue;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(el.x + el.w / 2, el.baseY - el.amp); ctx.lineTo(el.x + el.w / 2, el.baseY + el.amp); ctx.stroke();
      ctx.fillStyle = '#1c222d'; ctx.fillRect(el.x, el.y, el.w, el.h);
      ctx.fillStyle = '#d4962a'; ctx.fillRect(el.x + 4, el.y, el.w - 8, 3);
      ctx.strokeStyle = '#0c0f15'; ctx.lineWidth = 2; ctx.strokeRect(el.x, el.y, el.w, el.h);
    }

    const padGlow = 0.55 + Math.sin(simTime * 7) * 0.32;
    for (let i = 0; i < m.jumpPads.length; i++) {
      const pad = m.jumpPads[i];
      if (pad.x + pad.w < minX || pad.x > maxX) continue;
      ctx.fillStyle = '#141922'; ctx.fillRect(pad.x, pad.y, pad.w, pad.h);
      ctx.fillStyle = `rgba(235, 180, 76, ${padGlow})`; ctx.fillRect(pad.x + 4, pad.y - 3, pad.w - 8, 4);
    }

    if (activeMode === 'campaign') {
      const ep = m.exitPortal, open = bots.every(b => !b.alive);
      if (ep.x + ep.w >= minX && ep.x <= maxX) {
        ctx.fillStyle = open ? 'rgba(60, 153, 107, 0.26)' : 'rgba(100, 116, 139, 0.16)';
        ctx.strokeStyle = open ? '#52b884' : '#475569'; ctx.lineWidth = 3;
        ctx.fillRect(ep.x, ep.y, ep.w, ep.h); ctx.strokeRect(ep.x, ep.y, ep.w, ep.h);
        ctx.font = 'bold 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillStyle = open ? '#52b884' : '#94a3b8';
        ctx.fillText(open ? 'EXIT' : 'LOCKED', ep.x + ep.w / 2, ep.y - 8);
      }
    }

    // LAYER 3: Solid Platforms, Pickups, Props (Frustum-Culled)
    for (let i = 0; i < m.platforms.length; i++) {
      const p = m.platforms[i];
      if (p.x + p.w >= minX && p.x <= maxX) drawPlatform(p, m);
    }

    const bob = Math.sin(simTime * 4) * 3;
    for (let i = 0; i < pickups.length; i++) {
      const pk = pickups[i];
      if (!pk.active || pk.x < minX || pk.x > maxX) continue;
      if (pk.kind === 'medkit' && SPRITES.medkit.complete && SPRITES.medkit.naturalWidth > 0) {
        const h = 30, w = h * (SPRITES.medkit.naturalWidth / SPRITES.medkit.naturalHeight);
        ctx.drawImage(SPRITES.medkit, pk.x - w / 2, pk.y - h / 2 + bob, w, h);
      } else {
        ctx.fillStyle = '#b57714'; ctx.strokeStyle = '#0c0f15'; ctx.lineWidth = 2;
        ctx.fillRect(pk.x - 13, pk.y - 9 + bob, 26, 18); ctx.strokeRect(pk.x - 13, pk.y - 9 + bob, 26, 18);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(pk.x - 8, pk.y - 2 + bob, 16, 4);
      }
    }

    for (let i = 0; i < props.length; i++) {
      const pr = props[i];
      if (!pr.alive || pr.x + pr.w < minX || pr.x > maxX) continue;
      const sp = pr.type === 'barrel' ? SPRITES.barrel : SPRITES.crate;
      if (sp && sp.complete && sp.naturalWidth > 0) ctx.drawImage(sp, pr.x, pr.y, pr.w, pr.h);
    }

    // LAYER 4: Ghosts, Visor Laser, Soldiers, Slashes, Beams, Projectiles, Fast Rect Particles
    if (save.settings.gfx !== 'low') {
      for (let i = 0; i < ghosts.length; i++) {
        const g = ghosts[i];
        if (g.x < minX || g.x > maxX) continue;
        const sp = g.isPlayer ? SPRITES.player : SPRITES.enemy;
        if (!sp?.complete) continue;
        ctx.save(); ctx.globalAlpha = (g.life / g.maxLife) * 0.32;
        ctx.translate(g.x, g.y); ctx.scale(g.facing, 1);
        const h = 66, w = h * (sp.naturalWidth / sp.naturalHeight);
        ctx.drawImage(sp, -w * 0.45, -h * 0.52, w, h); ctx.restore();
      }
    }

    if (currentScreen === 'game' && !WEAPONS[weaponIdx].melee) {
      const visor = VISORS.find(v => v.id === save.gear.visor) || VISORS[0];
      const lx = player.x + Math.cos(player.aim) * 30, ly = player.y - 4 + Math.sin(player.aim) * 30;
      ctx.save();
      ctx.strokeStyle = visor.color; ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.cos(player.aim) * 280, ly + Math.sin(player.aim) * 280); ctx.stroke();
      ctx.restore();
    }

    if (save.settings.gfx === 'high') {
      ctx.fillStyle = '#d4962a';
      for (let i = 0; i < shells.length; i++) {
        const s = shells[i];
        if (s.x < minX || s.x > maxX) continue;
        ctx.fillRect(s.x - 2, s.y - 1, 5, 2.5);
      }
    }

    // Cached offscreen Armor Suit sprite (ZERO per-frame ctx.filter lag!)
    const suit = SUITS.find(s => s.id === save.gear.suit) || SUITS[0];
    drawSoldier(player, suit);

    for (let i = 0; i < bots.length; i++) {
      const b = bots[i];
      if (b.alive && b.x >= minX && b.x <= maxX) drawSoldier(b);
    }
    remotePlayers.forEach(rp => { if (rp.x >= minX && rp.x <= maxX) drawSoldier({ ...rp, isPlayer: false }); });

    for (let i = 0; i < slashes.length; i++) {
      const sl = slashes[i];
      ctx.save(); ctx.globalAlpha = Math.max(0, sl.life / sl.maxLife);
      ctx.translate(sl.x, sl.y); ctx.rotate(sl.angle);
      ctx.strokeStyle = '#ebb44c'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(10, 0, 52, -0.85, 0.85); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < beams.length; i++) {
      const bm = beams[i];
      ctx.save(); ctx.globalAlpha = Math.max(0, bm.life / bm.maxLife);
      ctx.strokeStyle = '#ebb44c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    }

    for (let i = 0; i < bullets.length; i++) {
      const b = bullets[i];
      if (b.x < minX || b.x > maxX) continue;
      if (b.grenade) {
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0c0f15'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (Math.floor(b.life * 10) % 2 === 0) { ctx.fillStyle = '#c94848'; ctx.fillRect(-2, -8, 4, 4); }
        ctx.restore();
      } else if (b.color === '#4ade80' && b.rocket) {
        ctx.fillStyle = 'rgba(235, 180, 76, 0.35)'; ctx.beginPath(); ctx.arc(b.x, b.y, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ebb44c'; ctx.beginPath(); ctx.arc(b.x, b.y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(b.x, b.y, 3.5, 0, Math.PI * 2); ctx.fill();
      } else if (b.rocket) {
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.atan2(b.vy, b.vx));
        ctx.fillStyle = '#c94848'; ctx.fillRect(-8, -3, 14, 6); ctx.fillStyle = '#ebb44c'; ctx.fillRect(-12, -2, 4, 4); ctx.restore();
      } else if (b.plasma) {
        ctx.strokeStyle = '#ebb44c'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.018, b.y - b.vy * 0.018); ctx.stroke();
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 1.8; ctx.stroke();
      } else {
        ctx.strokeStyle = b.color; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.015, b.y - b.vy * 0.015); ctx.stroke();
      }
    }

    for (let i = 0; i < shockwaves.length; i++) {
      const sw = shockwaves[i];
      ctx.save(); ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
      ctx.strokeStyle = sw.color; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }

    // Ultra-fast rect particles (5x faster than ctx.arc on mobile GPUs)
    const maxP = save.settings.gfx === 'low' ? 18 : (save.settings.gfx === 'med' ? 50 : 120);
    const stepP = particles.length > maxP ? Math.ceil(particles.length / maxP) : 1;
    for (let i = 0; i < particles.length; i += stepP) {
      const p = particles[i];
      if (p.x < minX || p.x > maxX) continue;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.fillStyle = p.color;
      const sz = p.r * 1.7;
      ctx.fillRect(p.x - p.r, p.y - p.r, sz, sz);
    }
    ctx.globalAlpha = 1;

    ctx.font = '900 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
    for (let i = 0; i < floatTexts.length; i++) {
      const ft = floatTexts[i];
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife); ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    renderRadar();
    if (currentScreen === 'game' && mouse.active && !hudEditing) {
      ctx.save(); ctx.translate(mouse.sx, mouse.sy);
      ctx.strokeStyle = hitMarkerTimer > 0 ? (hitMarkerCrit ? '#ebb44c' : '#c94848') : 'rgba(237,241,247,0.82)';
      ctx.lineWidth = 2;
      if (hitMarkerTimer > 0) {
        ctx.beginPath(); ctx.moveTo(-7, -7); ctx.lineTo(-3, -3); ctx.moveTo(7, -7); ctx.lineTo(3, -3);
        ctx.moveTo(-7, 7); ctx.lineTo(-3, 3); ctx.moveTo(7, 7); ctx.lineTo(3, 3); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ebb44c'; ctx.fillRect(-1, -1, 2, 2);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 12. BOOT + CONFIGURABLE FPS CAP (30 / 60 / 90 / 120)
  // =========================================================================
  refreshUI();
  setMap('outpost');
  buildWeaponSlots();
  bots = [createSoldier('CS-GUARD', 1180, 900, '#ef4444', false, 'omega')];
  detectLocalIp();

  requestAnimationFrame(() => { $('splash-fill').style.width = '100%'; });
  setTimeout(() => { if (currentScreen === 'splash') gotoScreen('menu'); }, 550);

  let lastFrame = performance.now(), lastRender = performance.now(), acc = 0, fpsFrames = 0, fpsClock = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const inGame = (currentScreen === 'game' && !isPaused);
    const targetFps = inGame ? Math.max(30, save.settings.maxFps || 60) : 10;
    const minInterval = 1000 / targetFps;
    if (now - lastRender < minInterval - 1.5) return;
    lastRender = now;

    const frameDt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (inGame) {
      acc += frameDt;
      let steps = 0;
      while (acc >= FIXED_DT && steps < 3) { physicsStep(FIXED_DT); acc -= FIXED_DT; steps++; }
      if (acc > FIXED_DT) acc = 0;
    } else {
      acc = 0;
    }
    renderScene();

    if (inGame) {
      fpsFrames++;
      if (now - fpsClock >= 500) {
        if (save.settings.showFps) $('hud-fps-pill').textContent = Math.round(fpsFrames * 1000 / (now - fpsClock)) + ' FPS';
        fpsFrames = 0; fpsClock = now;
      }
    }
  }
  requestAnimationFrame(loop);
})();
