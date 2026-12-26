// Règles du jeu, sans affichage : même niveau + mêmes touches + même graine de hasard = même résultat.
const T = 40, RANGS = 12, HW = 26, HH = 34, DT = 1 / 120;
const PHY = { g: 2300, course: 265, saut: 770, ressort: 1120, chuteMax: 900, tir: 620, cadence: .28, porteeTir: .75 };
const VIES_CAISSE = 3, GABARIT = { m: [34, 28, 60], v: [36, 28, 80], g: [72, 66, 95] }; // largeur, hauteur, vitesse
const LIQ = (RANGS - .9) * T; // surface de l'eau, du sable mouvant ou de la lave

function compile(d) {
  const Y = y => (RANGS - y) * T, l = k => d[k] || [];
  const hautSol = x => { let y = Y(2); for (const [a, b, h = 2] of d.sol) if (x >= a && x < b) y = Y(h); return y; };
  return {
    d, dur: d.dur ?? Math.max(0, NIVEAUX.indexOf(d)) / 11, boss: d.boss ? { ...d.boss, ax: d.boss.ax * T, bx: d.boss.bx * T, sol: Y(2) } : null, glisse: !!d.glisse, g: PHY.g * (d.gravite || 1), W: Math.max(...d.sol.map(s => s[1])) * T, fin: d.fin * T, finY: hautSol(d.fin),
    solides: [...d.sol.map(([a, b, h = 2]) => ({ x: a * T, y: Y(h), w: (b - a) * T, h: h * T + 900, sol: 1 })),
      ...l("blocs").map(([x, y, w, h]) => ({ x: x * T, y: Y(y + h), w: w * T, h: h * T }))],
    planches: [...l("passerelles").map(([x, y, w]) => ({ k: "p", x: x * T, y: Y(y), w: w * T })),
      ...l("mobiles").map(([x, y, w, dx, dy, s]) => ({ k: "m", x: x * T, y: Y(y), w: w * T, dx: dx * T, dy: -dy * T, s })),
      ...l("fragiles").map(([x, y, w]) => ({ k: "f", x: x * T, y: Y(y), w: w * T }))],
    piques: l("piques").map(([x, y, w]) => ({ x: x * T, y: Y(y) - 22, w: w * T, h: 22 })),
    ennemis: l("ennemis").map(([a, b, y, type, vies = 1, lave = 0]) => { const [w, h, v] = GABARIT[type]; return { type, vies, v, lave, a: a * T, b: b * T - w, y: Y(y) - h, w, h }; }),
    poursuivants: l("poursuivants").map(([x, vies, s]) => ({ x: x * T, vies, s })),
    caisses: l("caisses").map(([x, y, w, h]) => ({ x: x * T, y: Y(y + h), w: w * T, h: h * T })),
    jets: l("jets").map(([x, s, p, h]) => ({ x: x * T, s, p, h: h * T })),
    ressorts: l("ressorts").map(([x, y]) => ({ x: x * T, y: Y(y) - 16, w: 34, h: 16 })),
    etoiles: l("etoiles").map(([x, y]) => ({ x: x * T, y: Y(y) })),
  };
}
// sup : mode « tous les pouvoirs » (voler, triple tir, invincible), gagné avec le trésor
const nouvelEtat = (sup = false, graine = 1) => ({ sup, graine, colis: [], proch: 2.5 + graine % 7 * .4, eff: {}, boss: null, proj: [], coeurs: 5, bouclier: 0, inv: 0, air: 0, pour: [], lave: [], t: 0, temps: 0, x: 2 * T, y: (RANGS - 2) * T - HH, vx: 0, vy: 0, sur: null, co: 0, bu: 0, coupe: 0,
  tenu: false, face: 1, casse: {}, blesse: {}, abime: {}, tirs: [], recharge: 0, et: [0, 0, 0], mort: 0, essais: 1, gagne: false });

const posPlanche = (o, t) => {
  if (o.k !== "m") return o;
  const p = (1 - Math.cos(2 * Math.PI * t / o.s)) / 2;
  return { x: o.x + o.dx * p, y: o.y + o.dy * p, w: o.w };
};
const posEnnemi = (e, t) => {
  const d = e.b - e.a, p = (t * e.v) % (2 * d), aller = p < d;
  return { x: e.a + (aller ? p : 2 * d - p), y: e.y + (e.type === "v" ? Math.sin(t * 3) * 16 : 0), w: e.w, h: e.h, dir: aller ? 1 : -1 };
};
const vivant = (s, L, i) => (s.blesse[i] || 0) < L.ennemis[i].vies;
const gardien = (s, L) => L.ennemis.findIndex((e, i) => e.type === "g" && vivant(s, L, i)); // -1 : arrivée ouverte
const posJet = (j, t) => { const p = (t / j.s + j.p) % 1; return p < .6 ? { x: j.x, y: LIQ + 20 - j.h * Math.sin(Math.PI * p / .6), monte: p < .3 } : null; };
const partie = (s, i) => s.casse[i] !== undefined && s.t - s.casse[i] > .5;
const touche = (s, r, m = 0) => s.x + HW > r.x + m && s.x < r.x + r.w - m && s.y + HH > r.y + m && s.y < r.y + r.h;

const murs = (s, L) => L.caisses.length ? L.solides.concat(L.caisses.filter((c, i) => (s.abime[i] || 0) < VIES_CAISSE)) : L.solides;

function bougeX(s, L, dx) {
  s.x += dx;
  for (const r of murs(s, L)) if (touche(s, r)) { s.x = dx > 0 ? r.x - HW : r.x + r.w; s.vx = 0; }
  s.x = Math.max(0, Math.min(L.W - HW, s.x));
}
// ---- les Ravageurs : ils volent, donc aucun trou ne les arrête
const boiteP = p => ({ x: p.x, y: p.y, w: 30, h: 38 });
const blesse = (p, sens, ev) => { p.v--; p.e = .4; p.vx = sens * 120; ev(p.v > 0 ? "aie" : "ravageur", { ...boiteP(p) }); };
function lance(s, x, y, ev) { // tir en cloche vers l'endroit où le héros sera
  const d = .95, a = 900; s.lave.push({ x, y, vx: (s.x + HW / 2 + s.vx * .7 - x) / d, vy: (s.y + 17 - y) / d - a * d / 2, t: 0 }); ev("lave", { x, y });
}
function ravageurs(s, L, ev, avant, vit) {
  const dt = DT, vers = (v, but, a) => v + Math.max(-a * dt, Math.min(a * dt, but - v)); let mort = false;
  for (let i = 0; i < Math.max(L.poursuivants.length, s.pour.length); i++) {
    const p = s.pour[i], q = L.poursuivants[i] || { x: 0, vies: 2, s: 2.8 }; // au-delà de la liste : Ravageurs appelés par un colis piégé
    if (!p) { if (s.x > q.x) { s.pour[i] = { x: s.x - 460, y: s.y - 130, vx: 0, vy: 0, v: q.vies, r: q.s * .55, e: 0 }; ev("poursuite", { i }); } continue; }
    if (p.v <= 0) continue;
    p.e = Math.max(0, p.e - dt);
    const dx = s.x - p.x, loin = Math.abs(dx) > 215 + i * 60, dy = Math.min(LIQ - 70, s.y - 6 + Math.sin(s.t * 2.4 + i * 2) * 15) - p.y;
    p.vx = vers(p.vx, p.e ? p.vx : Math.sign(dx) * (loin ? 310 : 190 / q.s), 700); p.vy = vers(p.vy, Math.max(-190, Math.min(190, dy * 3)), 900);
    p.x += p.vx * dt; p.y += p.vy * dt;
    if ((p.r -= dt) <= 0) { p.r = q.s; lance(s, p.x + 15, p.y + 4, ev); }
    if (touche(s, boiteP(p), 5)) { if (vit > 0 && avant < p.y + 16) { blesse(p, -Math.sign(dx) || -1, ev); s.vy = -500; s.sur = null; s.coupe = 0; } else mort = true; }
  }
  L.ennemis.forEach((e, i) => {
    if (!e.lave || !vivant(s, L, i) || Math.floor(s.t / e.lave) === Math.floor((s.t - dt) / e.lave)) return;
    const p = posEnnemi(e, s.t), x = p.x + p.w / 2; if (Math.abs(x - s.x) < 560) lance(s, x, p.y - 4, ev);
  });
  if (s.lave.length) s.lave = s.lave.filter(b => {
    b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.t += dt;
    if (Math.hypot(s.x + HW / 2 - b.x, s.y + HH / 2 - b.y) < 23) { mort = true; ev("eteint", b); return false; }
    if (b.t > 4 || b.y > LIQ + 10 || murs(s, L).some(r => b.x > r.x && b.x < r.x + r.w && b.y + 8 > r.y && b.y < r.y + r.h)) { ev("eteint", b); return false; }
    return true;
  });
  return mort;
}
// ---- les colis en parachute. Durées en secondes ; 0 = effet immédiat
const COLIS = {
  bouclier: { bon: 1, nom: "Bouclier", dit: "Bouclier ! Il te sauve une fois, même dans un trou.", duree: 0 },
  triple: { bon: 1, nom: "Triple tir", dit: "Triple tir !", duree: 12 },
  double: { bon: 1, nom: "Double saut", dit: "Double saut ! Appuie encore une fois en l'air.", duree: 12 },
  bombe: { bon: 1, nom: "Bombe", dit: "Boum ! Les méchants autour de toi sont touchés.", duree: 0 },
  coeur: { bon: 1, nom: "Cœurs", dit: "Deux cœurs de plus !", duree: 0 }, // seulement pendant le tour du monde
  lourd: { nom: "Chaussures lourdes", dit: "Piège ! Tes chaussures sont lourdes.", duree: 6 },
  inverse: { nom: "Gauche-droite inversées", dit: "Piège ! Gauche et droite sont inversées.", duree: 5 },
  enraye: { nom: "Tir bloqué", dit: "Piège ! Tu ne peux plus tirer.", duree: 6 },
  alarme: { nom: "Alarme", dit: "Piège ! L'alarme appelle un Ravageur.", duree: 0 },
};
const BONS = ["bouclier", "triple", "double", "bombe"], BONS_TOUR = ["bouclier", "coeur", "bombe"], PIEGES = Object.keys(COLIS).filter(c => !COLIS[c].bon);
const hasard = s => (s.graine = s.graine * 16807 % 2147483647) / 2147483647, tire = (s, l) => l[Math.floor(hasard(s) * l.length)];
const posColis = c => ({ x: c.x + (c.pose ? 0 : Math.sin(c.t * 2.2) * 14), y: c.y, w: 30, h: 30 });
function colis(s, L, ev) {
  const dt = DT;
  for (const e in s.eff) if ((s.eff[e] -= dt) <= 0) delete s.eff[e];
  s.inv = Math.max(0, s.inv - dt);
  if (!L.sansColis && (s.proch -= dt) <= 0) {
    s.proch = 6 + hasard(s) * 4;
    const h = hasard(s), genre = h < .5 - .12 * L.dur ? "bon" : h < .78 ? "piege" : "surprise"; // les pièges deviennent plus fréquents
    let k = tire(s, genre === "bon" || (genre === "surprise" && hasard(s) < .5) ? (L.boss ? BONS_TOUR : BONS) : PIEGES);
    if (k === "bombe" && !s.boss && !s.pour.some(p => p && p.v > 0)) k = L.boss ? "coeur" : "bouclier";
    const x = s.x + 170 + hasard(s) * 330 + Math.max(0, s.vx) * .9;
    if (x < L.fin - 40) { s.colis.push({ x, y: -40, genre, k, t: 0, pose: 0 }); ev("parachute"); }
  }
  if (s.colis.length) s.colis = s.colis.filter(c => {
    c.t += dt; if (c.pose) c.pose += dt;
    const sols = murs(s, L).concat(L.planches.filter(p => p.k === "p")), porte = q => q.find(r => c.x + 26 > r.x && c.x + 4 < r.x + r.w && c.y + 30 >= r.y && c.y + 30 < r.y + 12);
    const r = porte(sols); if (r) { c.y = r.y - 30; c.pose = c.pose || dt; } else { c.pose = 0; c.y += 115 * dt; }
    if (c.y > LIQ || c.pose > 7) return false;
    if (!touche(s, posColis(c))) return true;
    const q = COLIS[c.k]; ev("attrape", { ...posColis(c), k: c.k, bon: q.bon });
    if (q.duree) s.eff[c.k] = q.duree;
    if (c.k === "bouclier") s.bouclier = 1;
    if (c.k === "alarme") s.pour[Math.max(L.poursuivants.length, s.pour.length)] = { x: s.x - 460, y: s.y - 130, vx: 0, vy: 0, v: 2, r: 2, e: 0 };
    if (c.k === "coeur") s.coeurs = Math.min(5, s.coeurs + 2);
    if (c.k === "bombe") {
      if (s.boss) blesseMechant(s, L, 8, ev); s.proj = [];
      s.lave = []; for (const p of s.pour) if (p && p.v > 0) { p.v = 0; ev("ravageur", boiteP(p)); }
      L.ennemis.forEach((e, i) => { const p = posEnnemi(e, s.t); if (vivant(s, L, i) && Math.abs(p.x - s.x) < 520) { s.blesse[i] = (s.blesse[i] || 0) + 3; ev(vivant(s, L, i) ? "touche" : "ecrase", { ...p, i }); } });
    }
    return false;
  });
}
function pas(s, L, k, ev = () => {}) {
  const dt = DT; s.t += dt;
  if (s.gagne) return;
  if (s.mort > 0) {
    if ((s.mort -= dt) <= 0) { Object.assign(s, nouvelEtat(s.sup, s.graine), { essais: s.essais + 1, tenu: s.tenu }); ev("retour"); } // tout le niveau recommence
    return;
  }
  s.temps += dt;
  for (const i in s.casse) if (s.t - s.casse[i] > 2.6) delete s.casse[i];
  if (typeof s.sur === "number" && L.planches[s.sur].k === "m") {
    const o = L.planches[s.sur], a = posPlanche(o, s.t - dt), b = posPlanche(o, s.t);
    bougeX(s, L, b.x - a.x); s.y = b.y - HH;
  }
  colis(s, L, ev);
  const dir = ((k.d ? 1 : 0) - (k.g ? 1 : 0)) * (s.eff.inverse ? -1 : 1), course = PHY.course * (s.eff.lourd ? .62 : 1), pose = s.sur !== null;
  const acc = pose ? (L.glisse ? (dir ? 800 : 300) : (dir ? 2600 : 3000)) : (dir ? 1900 : 700);
  s.vx += Math.max(-acc * dt, Math.min(acc * dt, dir * course - s.vx));
  if (dir) s.face = dir;
  s.bu = k.s && !s.tenu ? .12 : Math.max(0, s.bu - dt); s.tenu = !!k.s;   // saut demandé un peu trop tôt
  s.co = pose ? .09 : Math.max(0, s.co - dt);                             // saut demandé un peu trop tard
  if (s.bu > 0 && s.co > 0) { s.vy = -PHY.saut; s.sur = null; s.bu = s.co = 0; s.coupe = 1; ev("saut"); }
  if (pose) s.air = 1; else if (s.bu > 0 && s.eff.double && s.air) { s.vy = -PHY.saut * .92; s.bu = s.air = 0; s.coupe = 1; ev("saut"); }
  if (s.coupe && !k.s && s.vy < -260) { s.vy = -260; s.coupe = 0; }       // appui court = petit saut
  if (s.vy >= 0) s.coupe = 0;
  if (s.sup && k.s && s.y > (L.boss ? 30 : -40)) s.vy = Math.max(Math.min(s.vy, -330), s.vy - 5200 * dt); // voler : garder saut appuyé
  s.vy = Math.min(s.vy + L.g * dt, PHY.chuteMax);
  bougeX(s, L, s.vx * dt);
  const avant = s.y + HH, vit = s.vy; s.y += s.vy * dt; let sur = null;
  for (const r of murs(s, L)) if (touche(s, r)) { if (s.vy > 0) { s.y = r.y - HH; sur = "sol"; } else s.y = r.y + r.h; s.vy = 0; }
  if (s.vy > 0) L.planches.forEach((o, i) => {
    if (sur !== null || (o.k === "f" && partie(s, i))) return;
    const a = posPlanche(o, s.t - dt), b = posPlanche(o, s.t);
    if (s.x + HW > b.x && s.x < b.x + b.w && avant <= a.y + 2 && s.y + HH >= b.y) {
      s.y = b.y - HH; s.vy = 0; sur = i;
      if (o.k === "f" && s.casse[i] === undefined) { s.casse[i] = s.t; ev("craque", b); }
    }
  });
  if (sur !== null && !pose && vit > 200) ev("pose");
  s.sur = sur;
  for (const r of L.ressorts) if (s.vy >= 0 && touche(s, r)) { s.vy = -PHY.ressort; s.sur = null; s.co = 0; s.coupe = 0; ev("ressort", r); }
  L.etoiles.forEach((e, i) => { if (!s.et[i] && Math.hypot(s.x + HW / 2 - e.x, s.y + HH / 2 - e.y) < 32) { s.et[i] = 1; ev("etoile", e); } });
  // tirs : on peut garder le bouton appuyé
  s.recharge = Math.max(0, s.recharge - dt);
  if (k.f && !s.recharge && !s.eff.enraye) { s.recharge = PHY.cadence; for (const h of s.sup || s.eff.triple ? [-150, 0, 150] : [0]) s.tirs.push({ x: s.x + HW / 2 + s.face * 20, y: s.y + 17, v: s.face * PHY.tir, h, t: 0 }); ev("tir"); }
  if (s.tirs.length) s.tirs = s.tirs.filter(b => {
    b.x += b.v * dt; b.y += (b.h || 0) * dt; b.t += dt;
    const dans = (r, m) => b.x > r.x - m && b.x < r.x + r.w + m && b.y > r.y - m && b.y < r.y + r.h + m;
    for (let i = 0; i < L.ennemis.length; i++) if (vivant(s, L, i)) {
      const p = posEnnemi(L.ennemis[i], s.t);
      if (dans(p, 6)) { s.blesse[i] = (s.blesse[i] || 0) + 1; ev(vivant(s, L, i) ? "touche" : "ecrase", { ...p, i }); return false; }
    }
    for (const p of s.pour) if (p && p.v > 0 && dans(boiteP(p), 8)) { blesse(p, Math.sign(b.v), ev); return false; }
    if (s.boss) {
      if (!s.boss.etat && !s.boss.f && dans(boiteM(s.boss, L.boss), 2)) { blesseMechant(s, L, 1, ev); return false; }
      const p = s.proj.find(p => p.k !== "o" && Math.hypot(p.x - b.x, p.y - b.y) < p.r + 9); if (p) { s.proj = s.proj.filter(z => z !== p); ev("eteint", p); return false; }
    }
    const f = s.lave.find(q => Math.hypot(q.x - b.x, q.y - b.y) < 20); // un tir éteint une boule de lave
    if (f) { s.lave = s.lave.filter(q => q !== f); ev("eteint", f); return false; }
    const c = s.colis.find(c => c.genre === "piege" && dans(posColis(c), 4)); // un tir détruit les pièges, jamais les bonus
    if (c) { s.colis = s.colis.filter(q => q !== c); ev("caisse", posColis(c)); return false; }
    for (let i = 0; i < L.caisses.length; i++) if ((s.abime[i] || 0) < VIES_CAISSE && dans(L.caisses[i], 3)) {
      s.abime[i] = (s.abime[i] || 0) + 1; ev(s.abime[i] < VIES_CAISSE ? "touche" : "caisse", L.caisses[i]); return false;
    }
    if (L.solides.some(r => dans(r, 0))) { ev("rate", b); return false; }
    return b.t < PHY.porteeTir;
  });
  const noye = s.y + HH > LIQ + 14 && !(s.inv && s.vy < 0); let mort = noye && !L.boss;
  if (noye && s.sup) { s.vy = -900; s.sur = null; ev("ressort", { x: s.x, y: LIQ }); } // invincible : on rebondit
  if (ravageurs(s, L, ev, avant, vit)) mort = true;
  for (const r of L.piques) if (touche(s, r, 6)) mort = true;
  for (const j of L.jets) { const p = posJet(j, s.t); if (p && Math.hypot(s.x + HW / 2 - p.x, s.y + HH / 2 - p.y) < 25) mort = true; }
  L.ennemis.forEach((e, i) => {
    if (!vivant(s, L, i)) return;
    const p = posEnnemi(e, s.t);
    if (!touche(s, p, 4)) return;
    if (e.type !== "g" && vit > 0 && avant < p.y + 18) { s.blesse[i] = e.vies; s.vy = -500; s.sur = null; s.coupe = 0; ev("ecrase", { ...p, i }); } else mort = true;
  });
  if (L.boss) { // tour du monde : chaque coup coûte un cœur, à zéro on recommence le pays
    if (combat(s, L, ev)) mort = true;
    if (mort && !s.inv && !s.gagne) {
      if (s.bouclier) { s.bouclier = 0; s.inv = 1.4; ev("brise"); }
      else if (--s.coeurs > 0) { s.inv = 1.3; ev("coup"); }
      else { s.mort = .9; s.tirs = []; s.lave = []; s.proj = []; ev("chute"); }
    }
    return;
  }
  if (mort && s.inv && !noye) mort = false; // clignote : intouchable un instant après avoir perdu le bouclier
  if (mort && !s.sup && s.bouclier) { mort = false; s.bouclier = 0; s.inv = 1.4; if (noye) { s.vy = -1050; s.sur = null; s.coupe = 0; } ev("brise"); }
  if (mort && !s.sup) { s.mort = .75; s.tirs = []; s.lave = []; ev("chute"); return; }
  if (s.x + HW / 2 >= L.fin && gardien(s, L) < 0) { s.gagne = true; ev("gagne"); }
}
