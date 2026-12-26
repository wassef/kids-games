// Le tour du monde : les 197 méchants, leurs niveaux et leurs combats (sans affichage).
const MOUVS = ["marche", "vol", "bonds", "charge", "rebond", "plonge", "magie", "huit"];
const ARMES = ["visee", "cloche", "onde", "eventail", "mines", "chercheur", "pluie", "anneau"];
const CADENCE = { visee: 1.5, cloche: 2.3, onde: 2.2, eventail: 2.4, mines: 3.4, chercheur: 3.2, pluie: 3, anneau: 2.8 };
const CORPS_M = ["robot", "gelee", "crabe", "fantome", "golem", "oeil", "champignon", "dragon", "pieuvre", "guepe", "chevalier", "plante"];
const TETES = ["rien", "couronne", "cornes", "chapeau", "crete", "antennes", "bandeau"];
const TEINTES = [["#d8402f", "#9c2318", "#ffd21f"], ["#7a4fd0", "#53309c", "#8cf0c0"], ["#2f9e6b", "#1d6e49", "#ffb347"], ["#e07a1f", "#a8530c", "#fff0b8"], ["#2f6fe0", "#1d489c", "#ffd21f"], ["#c93a8a", "#8f215f", "#b8f2ff"],
  ["#4c5568", "#2f3647", "#ff6a4d"], ["#a3b02c", "#6f7a14", "#5b2a86"], ["#1f97a8", "#116674", "#ffe27a"], ["#8a5a3a", "#5f3a22", "#9be36a"], ["#e9e4d8", "#b4ab97", "#d8402f"]];
const DEBUTS = ["Kro", "Zar", "Mor", "Gri", "Vul", "Bra", "Tor", "Xen", "Dra", "Skor", "Gor", "Fra", "Blor", "Rax", "Zy", "Nek", "Kal"], FINS = ["gnar", "bax", "dak", "mir", "tok", "zar", "lax", "mok", "rux", "vak", "nox", "gol"];
const SURNOMS = ["le Vorace", "le Tordu", "l'Invisible", "le Glacial", "le Rusé", "l'Affamé", "le Bruyant", "le Colossal", "le Grincheux", "le Foudroyant", "l'Insatiable", "le Cruel", "le Sournois", "l'Énorme", "le Rouillé", "le Puant", "l'Increvable", "le Maudit", "le Hurleur", "le Terrible", "le Baveux", "le Fourbe", "l'Enragé"];
const DERNIER = 196;
const ALLEGES = [149, 166, 171, 181, 188, 189, 195]; // combats mesurés bien plus durs que leurs voisins : moins de vies

function mechant(i) {
  const a = i % 17, k = Math.floor(i / 17), j = i % 64, tour_ = Math.floor(i / 64), m = j % 8, w = (Math.floor(j / 8) + m * 3) % 8;
  return {
    nom: DEBUTS[a] + FINS[(a * 5 + k) % 12] + " " + (i === DERNIER ? "le Chef suprême" : SURNOMS[(i * 7 + 3) % 23]), corps: CORPS_M[(i + Math.floor(i / 12)) % 12], tete: i === DERNIER ? "couronne" : TETES[(i * 3 + Math.floor(i / 12)) % 7], teinte: (i * 5 + Math.floor(i / 11)) % 11, yeux: [2, 1, 3][(i + Math.floor(i / 3)) % 3],
    mouv: MOUVS[m], armes: tour_ ? [ARMES[w], ARMES[(w + tour_ * 2 - 1) % 8]] : [ARMES[w]],
  };
}

function niveauPays(i) {
  const p = PAYS[i], dur = i / DERNIER, mm = mechant(i); let r = (i + 3) * 48271 % 2147483647; const h = () => (r = r * 16807 % 2147483647) / 2147483647, R = v => Math.round(v * 10) / 10;
  const d = { nom: p.n, pays: p.c, monde: p.b, moment: [0, 0, 1, 0, 2][i % 5], dur, sol: [], blocs: [], caisses: [], piques: [], ennemis: [], jets: [], passerelles: [], poursuivants: [], astuce: `Trouve ${mm.nom} et bats-le. Garde le saut appuyé pour voler.` };
  let x = 9, deb = 0, sac = [];
  const SECTIONS = {
    portes() { const nb = 1 + Math.round(dur * 2), e = 4.8 - 1.3 * dur; for (let j = 0; j < nb; j++) { const px = x + 2 + j * 6, hb = R(h() * 4.6); if (hb > .6) d.blocs.push([px, 2, 1.4, hb]); d.blocs.push([px, R(2 + (hb > .6 ? hb : 0) + e), 1.4, 14]); } return 2 + nb * 6; },
    lac() { const w = Math.round(6 + h() * 4 + dur * 4), nb = 1 + Math.round(dur * 2); d.sol.push([deb, x]); deb = x + w; for (let j = 0; j < nb; j++) d.jets.push([R(x + w * (j + 1) / (nb + 1)), R(2.2 + h()), R(h()), R(5 + h() * 5)]); return w + 2; },
    mur() { d.caisses.push([x + 3, 2, 1, 13]); d.ennemis.push([x + 5, x + 10, 2, "m"]); if (dur > .4) d.caisses.push([x + 11, 2, 1, 13]); return 13; },
    patrouille() { const nb = 1 + Math.round(dur * 2); d.piques.push([x + 5, 2, 2]); d.ennemis.push([x + 1, x + 4.8, 2, "m"], [x + 7.4, x + 12, 2, "m"]); for (let j = 0; j < nb; j++) d.ennemis.push([x + j * 2, x + 8 + j * 2, R(4.5 + j * 2.4), "v", 1 + Math.round(dur)]); return 13; },
    grotte() { d.blocs.push([x + 1, R(6.4 - dur * .7), 9, 14]); d.piques.push([x + 3, 2, 1], [x + 7, 2, 1]); return 11; },
    marches() { d.blocs.push([x + 1, 2, 3, 2], [x + 5, 2, 3, 4], [x + 9, 2, 3, 2]); d.piques.push([x + 6, 6, 1]); d.ennemis.push([x + 1, x + 4, 4, "m"], [x + 4, x + 12, 8.6, "v", 1 + Math.round(dur)]); return 13; },
  };
  for (let j = 0, nb = 2 + Math.floor(dur * 3.99); j < nb; j++) {
    if (!sac.length) sac = Object.keys(SECTIONS).map(c => [h(), c]).sort((a, b) => a[0] - b[0]).map(c => c[1]);
    if ((j === 0 && i >= 15) || (j === 2 && i >= 90)) d.poursuivants.push([x, 2 + Math.round(dur * 3), R(3 - dur * 1.2)]);
    x += SECTIONS[sac.pop()]();
  }
  x += 2; const fin = x + 22; d.sol.push([deb, fin]); d.fin = fin - 1.5;
  if (i % 3 === 1) d.passerelles.push([x + 6, 5, 3], [x + 14, 5, 3]); else if (i % 3 === 2) d.passerelles.push([x + 9.5, 6, 4]);
  const t = 62 + (i * 13 % 5) * 8 + dur * 18;
  d.boss = { ...mm, i, dur, ax: x, bx: fin, w: Math.round(t), h: Math.round(t * [1, .95, 1.1][i % 3]), vies: Math.round((14 + i * .3) * (ALLEGES.includes(i + 1) ? .6 : 1)) + (i === DERNIER ? 40 : 0) };
  return d;
}

// ---- le combat. b.etat : 0 il se bat, 1 il se rend (il faut le toucher pour le capturer)
const boiteM = (b, q) => ({ x: b.x, y: b.y, w: q.w, h: q.h });
function blesseMechant(s, L, nb, ev) {
  const b = s.boss, q = L.boss; if (!b || b.etat || b.f) return;
  b.v -= nb; b.e = .08;
  if (b.v > 0) return ev("cogne", boiteM(b, q));
  Object.assign(b, { v: 0, etat: 1, vx: 0, vy: -260, t: 0 }); s.proj = []; s.lave = []; s.pour.forEach(p => { if (p) p.v = 0; }); ev("rendu", boiteM(b, q));
}
function attaque(s, q, b, arme, ev) {
  const x = b.x + q.w / 2, y = b.y + q.h * .45, hx = s.x + HW / 2, hy = s.y + HH / 2, a = Math.atan2(hy - y, hx - x), D = q.dur;
  const jette = (k, v, an, o) => s.proj.push({ k, x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, t: 0, r: 10, ...o });
  if (arme === "visee") jette("d", 270 + 110 * D, a);
  if (arme === "cloche") for (const e of [-90, 0, 90]) { const T_ = 1; jette("l", 0, 0, { vx: (hx + s.vx * .5 + e - x) / T_, vy: (hy - y) / T_ - 450 * T_, r: 11 }); }
  if (arme === "eventail") { const nb = D < .55 ? 3 : D < .8 ? 4 : 5; for (let i = 0; i < nb; i++) jette("d", 235 + 70 * D, a + (i - (nb - 1) / 2) * .3); }
  if (arme === "anneau") { const nb = 8 + Math.round(D * 4); for (let i = 0; i < nb; i++) jette("d", 170 + 50 * D, a + .2 + i * TOUR / nb); }
  if (arme === "chercheur") for (let i = 0; i < 1 + Math.round(D); i++) jette("c", 150 + 50 * D, a + (i ? 2.6 : -.6), { r: 12 });
  if (arme === "onde") for (const e of [-1, 1]) s.proj.push({ k: "o", x, y: q.sol - 17, vx: e * (250 + 90 * D), vy: 0, t: 0, r: 15 });
  if (arme === "pluie") { const nb = 4 + Math.round(D * 2); for (let i = 0; i < nb; i++) s.proj.push({ k: "d", x: hx + (i - (nb - 1) / 2) * 92 + hasard(s) * 30, y: -30 - hasard(s) * 150, vx: 0, vy: 230 + 60 * D, t: 0, r: 10 }); }
  if (arme === "mines") for (let i = 0; i < 3 + Math.round(D); i++) { const an = hasard(s) * TOUR, e = 110 + hasard(s) * 130; s.proj.push({ k: "m", x: Math.max(q.ax + 20, Math.min(q.bx - 20, hx + Math.cos(an) * e)), y: Math.max(40, Math.min(q.sol - 14, hy + Math.sin(an) * e)), vx: 0, vy: 0, t: 0, r: 13 }); }
  ev("attaque", { x, y });
}
const TOUR = Math.PI * 2;
function combat(s, L, ev) {
  const q = L.boss, dt = DT, bas = q.sol - q.h, hx = s.x + HW / 2, hy = s.y + HH / 2; let b = s.boss, mal = false;
  if (!b) { if (s.x > q.ax + 50) { s.boss = { x: q.bx - q.w - 90, y: bas - 140, vx: -120, vy: 0, v: q.vies, e: 0, f: 0, p: 1.2, a: 0, r: [1.8, 3], dir: -1, t: 0, etat: 0 }; ev("mechant"); } return false; }
  if (s.x < q.ax) { s.x = q.ax; s.vx = 0; } // on ne fuit pas un combat
  b.t += dt; b.e = Math.max(0, b.e - dt);
  if (b.etat) {
    b.vy += 1500 * dt; b.y = Math.min(bas, b.y + b.vy * dt);
    if (b.y >= bas && b.t > .5 && touche(s, boiteM(b, q))) { s.gagne = true; ev("capture", boiteM(b, q)); }
    return false;
  }
  const rage = b.v < q.vies * .4 ? 1.3 : 1, v = (95 + 75 * q.dur) * rage, cx = b.x + q.w / 2, cy = b.y + q.h / 2, dir = Math.sign(hx - cx) || 1;
  const vers = (c, but, a) => c + Math.max(-a * dt, Math.min(a * dt, but - c)), borne = (x, a, z) => Math.max(a, Math.min(z, x));
  b.dir = dir; b.p -= dt;
  if (q.mouv === "marche") { b.vx = vers(b.vx, Math.abs(hx - cx) < 60 ? b.vx : dir * v * .72, 380); b.vy = Math.min(b.vy + 1500 * dt, 700); }
  else if (q.mouv === "bonds") { b.vy += 1500 * dt; if (b.y >= bas) { b.vx = 0; if (b.p <= 0) { b.vy = -560 - hasard(s) * 240; b.vx = dir * Math.min(v * 1.15, Math.abs(hx - cx) * .9); b.p = 2.3 / rage; } } }
  else if (q.mouv === "vol") { b.vx = vers(b.vx, borne((hx - dir * 230 - cx) * 2, -v * 1.4, v * 1.4), 420); b.vy = borne((hy - 20 + Math.sin(b.t * 1.7) * 90 - cy) * 2, -v, v); }
  else if (q.mouv === "charge") {
    if (b.a) { b.vx = b.a * (430 + 170 * q.dur); b.vy = 0; if (b.x <= q.ax || b.x >= q.bx - q.w) { b.a = 0; b.p = 1.5 / rage; } }
    else { b.vx = vers(b.vx, 0, 1500); b.vy = b.p > .45 ? borne((hy - cy) * 3, -190, 190) : 0; if (b.p <= 0) b.a = dir; }
  }
  else if (q.mouv === "rebond") { if (!b.a) { b.a = 1; b.vx = -v; b.vy = -v * .75; } if (b.x <= q.ax) b.vx = Math.abs(b.vx); if (b.x >= q.bx - q.w) b.vx = -Math.abs(b.vx); if (b.y <= 12) b.vy = Math.abs(b.vy); if (b.y >= bas) b.vy = -Math.abs(b.vy); }
  else if (q.mouv === "plonge") {
    if (b.a === 1) { b.vx = 0; b.vy = 560; if (b.y >= bas) { b.a = 2; ev("pose"); } } else if (b.a === 2) { b.vy = -210; if (b.y < 60) { b.a = 0; b.p = 1.7 / rage; } }
    else { b.vx = vers(b.vx, borne((hx - cx) * 2.4, -v * 1.6, v * 1.6), 700); b.vy = borne((40 - b.y) * 3, -240, 240); if (b.p <= 0 && Math.abs(hx - cx) < 90) b.a = 1; }
  }
  else if (q.mouv === "magie") {
    b.vx = 0; b.vy = Math.sin(b.t * 3) * 24; b.f = Math.max(0, b.f - dt);
    if (b.p <= 0) { const c = hasard(s) < .5 ? -1 : 1, x = hx + c * (190 + hasard(s) * 150); b.x = (x < q.ax + 40 || x > q.bx - 40 ? hx - c * 230 : x) - q.w / 2; b.y = 40 + hasard(s) * (bas - 40); b.f = .4; b.p = 2.7 / rage; ev("magie", boiteM(b, q)); }
  }
  else { b.a += dt * (.5 + q.dur * .2) * rage; const A = (q.bx - q.ax - q.w) / 2; b.vx = borne((q.ax + A + Math.cos(b.a) * A * .92 - b.x) * 5, -v * 2.6, v * 2.6); b.vy = borne((bas * .52 + Math.sin(b.a * 2) * bas * .42 - b.y) * 5, -v * 2.6, v * 2.6); } // un grand huit dans l'arène
  b.x = borne(b.x + b.vx * dt, q.ax, q.bx - q.w); b.y = borne(b.y + b.vy * dt, 10, bas);
  q.armes.forEach((a, i) => { if ((b.r[i] -= dt) <= 0) { b.r[i] = CADENCE[a] * (1.3 - .33 * q.dur) * (q.armes.length > 1 ? 1.65 : 1) / rage; if (!b.f) attaque(s, q, b, a, ev); } });
  if (!b.f && touche(s, boiteM(b, q), q.w * .16)) mal = true;
  const M = murs(s, L);
  s.proj = s.proj.filter(p => {
    p.t += dt; if (p.k === "l") p.vy += 900 * dt;
    if (p.k === "c") { const a = Math.atan2(hy - p.y, hx - p.x), z = Math.atan2(p.vy, p.vx), e = Math.atan2(Math.sin(a - z), Math.cos(a - z)), n = z + borne(e, -2.1 * dt, 2.1 * dt), vv = Math.hypot(p.vx, p.vy); p.vx = Math.cos(n) * vv; p.vy = Math.sin(n) * vv; }
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.t > { d: 6, l: 5, c: 5, o: 4, m: 5 }[p.k] || p.x < q.ax - 60 || p.x > q.bx + 60 || p.y > q.sol + 20) return false;
    if ((p.k === "d" || p.k === "l" || p.k === "c") && M.some(r => p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h)) { ev("eteint", p); return false; }
    if (p.k === "m" && p.t < .8) return true; // les mines clignotent avant d'être dangereuses
    if (Math.hypot(hx - p.x, (hy - p.y) * (p.k === "o" ? 1.05 : 1)) > p.r + 12) return true;
    mal = true; ev("eteint", p); return false;
  });
  return mal;
}
