// Tout ce qui se dessine : décors des 4 mondes, héros, ennemis, pièges.
const TH = {
  nature: { ciel: ["#5fc6e6", "#e6f6c4"], sol: "#8a5a33", ombre: "#734827", dessus: "#4fb34a", clair: "#97e063", liq: "#2b97c0", ecume: "#a6e9f2", bloc: "#c98f4e", c: "#2f8f43", f: "#23703a" },
  ville:  { ciel: ["#3f74d8", "#ffc9ad"], sol: "#a8473a", ombre: "#8d382f", dessus: "#f0dcc4", clair: "#fff6e8", liq: "#333c78", ecume: "#5563ab", bloc: "#8894b8", c: "#3a5fc4", f: "#2c4a9e" },
  volcan: { ciel: ["#3b1026", "#ea5a2b"], sol: "#4b3040", ombre: "#38222f", dessus: "#86606f", clair: "#b48a96", liq: "#ff7a1a", ecume: "#ffe27a", bloc: "#7d5a66", c: "#c23a1c", f: "#8f2814" },
  espace: { ciel: ["#04141f", "#12606c"], sol: "#8b97ab", ombre: "#717d92", dessus: "#dfe7f0", clair: "#ffffff", liq: "#03101a", ecume: "#1a5561", bloc: "#5c7f94", c: "#0f5563", f: "#0a3d48" },
};
const TAU = Math.PI * 2, H0 = RANGS * T;
const alea = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
let g; // contexte de dessin courant
const F = c => { g.fillStyle = c; };
const cercle = (x, y, r, c) => { F(c); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const ovale = (x, y, a, b, c, rot = 0) => { F(c); g.beginPath(); g.ellipse(x, y, a, b, rot, 0, TAU); g.fill(); };
const boite = (x, y, w, h, r, c) => { F(c); g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const poly = (c, ...p) => { F(c); g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
const trait = (c, l, ...p) => { g.strokeStyle = c; g.lineWidth = l; g.lineCap = g.lineJoin = "round"; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
function etoile(x, y, r, c, rot = 0) { F(c); g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
const repete = (cam, par, pas_, W, f) => { const o = cam * par; for (let i = Math.floor(o / pas_) - 1; i * pas_ - o < W + pas_; i++) f(i * pas_ - o, i); };

// ---- décors : W = largeur visible, haut = premier y visible, bas = dernier y visible
const DECOR = {
  nature(cam, W, t, bas) {
    cercle(W * .78, 92, 44, "#fff6b8");
    repete(cam + t * 8, .08, 330, W, (x, i) => { const y = 60 + alea(i) * 90; ovale(x, y, 62, 18, "#ffffffcc"); ovale(x + 26, y - 14, 34, 20, "#ffffffcc"); });
    repete(cam, .15, 260, W, (x, i) => ovale(x + 130, 420, 210, 170 + alea(i) * 60, "#a5dc9f"));
    F("#a5dc9f"); g.fillRect(0, 410, W, bas - 410);
    repete(cam, .32, 170, W, (x, i) => {
      const h = 150 + alea(i) * 110, y = 470 - h;
      boite(x + 76, y, 18, h + 40, 6, "#5b9a5f"); cercle(x + 85, y, 56, "#6cbf6c"); cercle(x + 45, y + 26, 40, "#6cbf6c"); cercle(x + 124, y + 22, 42, "#5fb062"); cercle(x + 70, y - 16, 34, "#85d17c");
    });
    repete(cam, .55, 230, W, (x, i) => { for (let k = -2; k < 3; k++) ovale(x + 60 + k * 22, 432 - Math.abs(k) * -8, 15, 52, k % 2 ? "#3c9350" : "#48a659", k * .42); });
  },
  ville(cam, W, t, bas) {
    cercle(W * .7, 210, 58, "#fff0cf");
    repete(cam, .12, 92, W, (x, i) => { const h = 170 + alea(i) * 190; F("#93a4dd"); g.fillRect(x, 480 - h, 80, bas); if (i % 3 === 0) { g.fillRect(x + 36, 450 - h, 6, 40); } });
    repete(cam, .3, 150, W, (x, i) => {
      const h = 130 + alea(i + 40) * 180, y = 480 - h; F("#5a6cb6"); g.fillRect(x, y, 124, bas); F("#4a5aa0"); g.fillRect(x + 92, y, 32, bas);
      for (let a = 0; a < 3; a++) for (let b = 0; b < h / 38; b++) { F(alea(i * 31 + a * 7 + b) > .5 ? "#ffe08a" : "#4a5aa0"); g.fillRect(x + 14 + a * 26, y + 18 + b * 38, 13, 18); }
    });
    repete(cam, .5, 640, W, (x) => { trait("#e0563c", 9, x + 300, 520, x + 300, 90); trait("#e0563c", 7, x + 190, 110, x + 520, 110); trait("#e0563c", 4, x + 300, 70, x + 500, 108); trait("#2c376e", 3, x + 470, 110, x + 470, 210); boite(x + 452, 210, 36, 24, 3, "#ffd05a"); });
  },
  volcan(cam, W, t, bas) {
    repete(cam, .06, 900, W, (x) => {
      const m = x + 520; g.globalAlpha = .5; for (let k = 0; k < 4; k++) cercle(m + Math.sin(t * .3 + k) * 14 + k * 22, 96 - k * 34, 30 + k * 12, "#5a2438"); g.globalAlpha = 1;
      poly("#5e1d2c", m - 330, 520, m - 60, 130, m + 60, 130, m + 330, 520); poly("#4c1626", m + 10, 130, m + 60, 130, m + 330, 520, m + 80, 520);
      ovale(m, 131, 60, 11, "#ffd45e"); poly("#ff8a2b", m - 34, 132, m + 14, 132, m + 4, 210, m + 26, 300, m - 6, 380, m - 22, 270, m - 14, 200);
    });
    repete(cam, .25, 420, W, (x, i) => { // château
      const y = 250 + alea(i) * 50; F("#3d1828"); g.fillRect(x + 60, y, 170, bas); g.fillRect(x + 30, y - 60, 56, bas); g.fillRect(x + 206, y - 90, 60, bas);
      for (let k = 0; k < 3; k++) { g.fillRect(x + 30 + k * 21, y - 74, 14, 16); g.fillRect(x + 206 + k * 23, y - 104, 14, 16); }
      boite(x + 50, y - 34, 16, 28, 8, "#ffb545"); boite(x + 228, y - 60, 16, 28, 8, "#ffb545"); boite(x + 126, y + 30, 36, 60, 18, "#ff8a2b");
    });
    repete(cam, .5, 190, W, (x, i) => { const h = 50 + alea(i + 9) * 90; poly("#2b1120", x, 520, x + 40, 440 - h, x + 66, 450 - h * .6, x + 130, 520); });
    for (let k = 0; k < 14; k++) { const p = (t * .09 + alea(k)) % 1; cercle((alea(k + 50) * W * 1.2 + Math.sin(t + k) * 20) % W, 470 - p * 460, 2.5, "#ffc65a"); }
  },
  espace(cam, W, t, bas, haut) {
    for (let k = 0; k < 90; k++) { const x = ((alea(k) * 1400 - cam * .03) % 1400 + 1400) % 1400; if (x < W) cercle(x, haut + alea(k + 200) * (470 - haut), k % 7 ? 1.3 : 2.4, k % 5 ? "#e8fbff" : "#ffd98a"); }
    const px = W * .72 - cam * .02; cercle(px, 150, 74, "#f08a5d"); g.save(); g.beginPath(); g.arc(px, 150, 74, 0, TAU); g.clip(); cercle(px + 34, 176, 84, "#d86c49"); ovale(px - 24, 118, 50, 9, "#ffb48a"); g.restore();
    g.strokeStyle = "#ffe3bd"; g.lineWidth = 8; g.beginPath(); g.ellipse(px, 150, 118, 24, -.3, .15, Math.PI - .15); g.stroke();
    repete(cam, .2, 300, W, (x, i) => { const r = 120 + alea(i) * 60; cercle(x + 120, 520, r, "#1b6e7a"); cercle(x + 90, 520 - r * .6, 16, "#155a66"); cercle(x + 150, 520 - r * .45, 24, "#155a66"); });
    repete(cam, .42, 760, W, (x) => { boite(x + 420, 300, 44, 130, 22, "#e9f0f5"); boite(x + 442, 300, 22, 130, [0, 22, 0, 0], "#c3d0dc"); cercle(x + 442, 344, 11, "#1b6e7a"); poly("#e8342f", x + 420, 390, x + 400, 440, x + 420, 430); poly("#e8342f", x + 464, 390, x + 484, 440, x + 464, 430); F("#0f4853"); g.fillRect(x + 380, 432, 130, bas); });
  },
};

function terrain(r, m, th, bas) {
  const h = bas - r.y; boite(r.x, r.y, r.w, h, [12, 12, 0, 0], th.sol);
  g.save(); g.beginPath(); g.roundRect(r.x, r.y, r.w, h, [12, 12, 0, 0]); g.clip();
  F(th.ombre); g.fillRect(r.x + r.w - 10, r.y, 10, h);
  const n0 = Math.floor(r.x / 40);
  for (let i = 0; i < r.w / 40; i++) for (let j = 0; j < Math.min(9, h / 40); j++) {
    const a = alea((n0 + i) * 13 + j * 71), x = r.x + i * 40, y = r.y + 26 + j * 40;
    if (m === "ville" || m === "volcan") { F(th.ombre); g.fillRect(x, y, 40, 3); g.fillRect(x + (j % 2 ? 20 : 0), y - 37, 3, 38); }
    else if (a > .55) ovale(x + 20 * a, y + 8, m === "espace" ? 12 : 7, m === "espace" ? 7 : 4, th.ombre);
  }
  F(th.dessus); g.fillRect(r.x, r.y, r.w, 14);
  const herbe = m === "nature" || m === "campagne" || m === "montagne";
  if (herbe) for (let i = 0; i < r.w / 20; i++) cercle(r.x + i * 20 + 10, r.y + 13, 9 + 3 * alea(n0 + i), th.dessus);
  F(th.clair); g.fillRect(r.x, r.y, r.w, 5); g.restore();
  if (herbe) for (let i = 1; i < r.w / 40 - 1; i++) { const a = alea(n0 * 3 + i), x = r.x + i * 40; if (a > .7) { trait("#3c9a45", 3, x, r.y, x - 5, r.y - 11); trait("#3c9a45", 3, x, r.y, x + 6, r.y - 13); } else if (a < .12) { trait("#3c9a45", 3, x, r.y, x, r.y - 13); cercle(x, r.y - 16, 6, "#ff7aa8"); cercle(x, r.y - 16, 2.5, "#ffe27a"); } }
}
const planche = (p, k, m, th, tremble, parti) => {
  if (parti) return; const x = p.x + (tremble ? Math.sin(tremble * 70) * 2.5 : 0), y = p.y;
  if (k === "m") { boite(x, y, p.w, 18, 9, "#ffd21f"); boite(x, y + 10, p.w, 8, [0, 0, 9, 9], "#d99a00"); cercle(x + 14, y + 9, 4, "#8a5c00"); cercle(x + p.w - 14, y + 9, 4, "#8a5c00"); }
  else if (k === "f") { boite(x, y, p.w, 18, 5, th.clair); boite(x, y + 11, p.w, 7, [0, 0, 5, 5], th.dessus); const c = m === "espace" ? "#5b6678" : "#3a1f2a", q = p.w / 4; trait(c, 2.5, x + q, y, x + q + 6, y + 8, x + q - 2, y + 18); trait(c, 2.5, x + q * 2.4, y, x + q * 2.2, y + 9, x + q * 2.7, y + 18); }
  else { boite(x, y, p.w, 14, 6, th.bloc); boite(x, y, p.w, 5, [6, 6, 0, 0], "#ffffff66"); }
};
function pique(r, m, th) {
  for (let i = 0; i < Math.round(r.w / 20); i++) { const x = r.x + i * 20; if (m === "nature") { poly("#7a2b4f", x, r.y + 22, x + 10, r.y - 3, x + 20, r.y + 22); poly("#a94872", x, r.y + 22, x + 10, r.y - 3, x + 9, r.y + 22); } else { poly("#aeb9c9", x, r.y + 22, x + 10, r.y - 3, x + 20, r.y + 22); poly("#f4f8fc", x, r.y + 22, x + 10, r.y - 3, x + 8, r.y + 22); } }
}
function caisse(r, coups) {
  for (let y = 0; y < r.h; y += T) for (let x = 0; x < r.w; x += T) {
    const a = r.x + x, b = r.y + y; boite(a + 1, b + 1, 38, 38, 4, "#8e5a24"); boite(a + 5, b + 5, 30, 30, 2, "#e0a552"); trait("#b67a34", 5, a + 9, b + 31, a + 31, b + 9);
    if (coups) trait("#4a2c0e", 2.5, a + 8, b + 6, a + 18, b + 16, a + 13, b + 24); if (coups > 1) trait("#4a2c0e", 2.5, a + 32, b + 34, a + 23, b + 25, a + 29, b + 15);
  }
}
const CORPS = { nature: ["#c63d2f", "#8e2520"], ville: ["#4b5568", "#2f3746"], volcan: ["#ff9d2e", "#d9541a"], espace: ["#8fe05a", "#4ea636"] };
function yeux(x, y, d, e, r = 5) { for (const o of [-e, e]) { cercle(x + o + d * 2, y, r, "#fff"); cercle(x + o + d * (2 + r * .4), y, r * .5, "#1c2340"); } }
function ennemi(p, type, m, t, frappe) {
  const [c, o] = frappe ? ["#fff", "#ffd9d9"] : CORPS[m], x = p.x + p.w / 2, y = p.y + p.h;
  if (type === "m") {
    for (let k = -1; k < 2; k++) trait("#1c2340", 4, x + k * 10, y - 8, x + k * 11 + Math.sin(t * 14 + k * 2) * 4, y - 1);
    F(c); g.beginPath(); g.ellipse(x, y - 7, 18, 21, 0, Math.PI, TAU); g.fill(); F(o); g.beginPath(); g.ellipse(x - p.dir * 6, y - 7, 11, 17, 0, Math.PI, TAU); g.fill();
    if (m === "ville") { trait("#1c2340", 2, x, y - 28, x, y - 36); cercle(x, y - 37, 3.5, "#e8342f"); } if (m === "espace") { trait(o, 3, x - 7, y - 26, x - 11, y - 36); trait(o, 3, x + 7, y - 26, x + 11, y - 36); cercle(x - 11, y - 37, 3.5, "#ffd21f"); cercle(x + 11, y - 37, 3.5, "#ffd21f"); } if (m === "volcan") poly("#ffe27a", x - 10, y - 24, x - 4, y - 38, x + 1, y - 28, x + 7, y - 36, x + 11, y - 22);
    yeux(x + p.dir * 7, y - 15, p.dir, 5);
  } else if (type === "v") {
    const a = Math.sin(t * 18) * 12, cy = y - 14;
    if (m === "ville") { trait("#1c2340", 3, x - 18, cy - 14, x + 18, cy - 14); ovale(x - 18, cy - 16, 12, 2.5, "#dfe7f5"); ovale(x + 18, cy - 16, 12, 2.5, "#dfe7f5"); }
    else if (m === "espace") { ovale(x, cy - 7, 13, 13, "#bff3ff"); ovale(x, cy + 4, 25, 9, "#c9d4e0"); }
    else { poly(o, x - 6, cy, x - 32, cy - 10 - a, x - 24, cy + 8); poly(o, x + 6, cy, x + 32, cy - 10 - a, x + 24, cy + 8); }
    ovale(x, cy, 15, m === "espace" ? 9 : 13, c); yeux(x + p.dir * 3, cy - 3, p.dir, 5);
  } else {
    const s = Math.sin(t * 8) * 2; for (const k of [-1, 1]) boite(x + k * 20 - 11, y - 16 + Math.max(0, Math.sin(t * 9 + k) * 4) * -1, 22, 16, 6, o);
    poly("#fff3d6", x - 28, y - 56, x - 40, y - 86, x - 12, y - 66); poly("#fff3d6", x + 28, y - 56, x + 40, y - 86, x + 12, y - 66);
    boite(x - 36, y - 68 + s, 72, 60, 24, c); boite(x - 36, y - 30 + s, 72, 22, [0, 0, 24, 24], o); yeux(x + p.dir * 6, y - 44 + s, p.dir, 13, 9);
    trait("#1c2340", 5, x - 24 + p.dir * 6, y - 60 + s, x - 6 + p.dir * 6, y - 53 + s); trait("#1c2340", 5, x + 24 + p.dir * 6, y - 60 + s, x + 6 + p.dir * 6, y - 53 + s);
    for (let k = -2; k < 3; k++) poly("#fff", x + k * 9 - 4 + p.dir * 5, y - 24 + s, x + k * 9 + 4 + p.dir * 5, y - 24 + s, x + k * 9 + p.dir * 5, y - 15 + s);
  }
}
// ---- le héros : x,y = coin haut gauche de sa zone de contact (26 x 34)
function heros(x, y, o, look) {
  const { face = 1, vx = 0, vy = 0, sol = true, t = 0, tire = 0, casque = false, sup = false } = o, court = sol && Math.abs(vx) > 25;
  g.save(); g.translate(x + 13, y + 34); 
  if (sup) for (let k = 0; k < 3; k++) { g.globalAlpha = .16; cercle(0, -24, 34 + k * 9 + Math.sin(t * 6 + k) * 3, "#ffe27a"); } g.globalAlpha = 1;
  g.scale(face, 1);
  const a = court ? Math.sin(t * 19) : 0, saute = !sol, b = court ? Math.abs(Math.cos(t * 19)) * 2 : Math.sin(t * 3) * .7, H = look.cheveux, coif = look.coif, acc = look.acc;
  if (sup || acc === "cape") { const v = Math.min(18, Math.abs(vx) * .06) + (saute ? 5 : 0), w = Math.sin(t * 9) * 2.5; F(sup ? "#ffb400" : "#d3262a"); g.beginPath(); g.moveTo(3, -29 - b); g.lineTo(-7, -29 - b); g.quadraticCurveTo(-13 - v * .6, -20 - b + w, -13 - v, -5 - v * .35 + w); g.lineTo(-3 - v * .5, -4 - v * .1 - w); g.closePath(); g.fill(); }
  if (coif === "long") boite(-13, -46 - b, 14, 24, 7, H);
  const jambe = (q, c) => { const px = saute ? q * 7 : q * a * 9 + (court ? 0 : q * 4), py = saute ? (q > 0 ? -5 : -1) : -Math.max(0, q * Math.cos(t * 19)) * (court ? 5 : 0) - 3; trait(c, 7, q * 3, -14, px, py); boite(px - 4, py - 2, 12, 6, 3, "#e8342f"); };
  jambe(-1, look.pantO);
  trait(look.ombre, 5.5, -4, -25 - b, saute ? -12 : -7 - a * 7, saute ? -31 : -16 - b);
  jambe(1, look.pant);
  boite(-8.5, -29 - b, 17, 18, 6, look.habit); boite(-8.5, -29 - b, 6, 18, [6, 0, 0, 6], "#0002");
  if (coif === "afro") cercle(-1, -44 - b, 15.5, H);
  boite(-9.5, -47 - b, 20, 19, 8, look.peau); cercle(-7, -37 - b, 3, look.peau);
  // coiffure
  if (coif === "rase") { g.globalAlpha = .55; F(H); g.beginPath(); g.moveTo(-10, -39 - b); g.quadraticCurveTo(-10, -48 - b, 0, -48 - b); g.quadraticCurveTo(9, -48 - b, 10.5, -43 - b); g.closePath(); g.fill(); g.globalAlpha = 1; }
  else if (coif === "pics") poly(H, -11, -36 - b, -15, -47 - b, -9, -46 - b, -9, -56 - b, -2, -49 - b, 3, -58 - b, 6, -49 - b, 14, -52 - b, 11, -42 - b, 3, -44 - b, -6, -42 - b);
  else { F(H); g.beginPath(); g.moveTo(-11, -36 - b); g.quadraticCurveTo(-13, -52 - b, 0, -52 - b); g.quadraticCurveTo(13, -52 - b, 11.5, -42 - b); g.quadraticCurveTo(4, -45 - b, 0, -43 - b); g.quadraticCurveTo(-5, -42 - b, -6, -35 - b); g.closePath(); g.fill(); }
  if (acc === "masque") { boite(-9.5, -41.5 - b, 21, 8, 3, "#1f6fe0"); trait("#1f6fe0", 3, -9, -38 - b, -15, -35 - b + Math.sin(t * 9)); }
  const oeil = acc === "masque" ? "#fff" : "#1c2340";
  if (t % 3.4 > .12) { ovale(3, -37 - b, 1.9, 2.9, oeil); ovale(8.3, -37 - b, 1.7, 2.9, oeil); } else { trait(oeil, 1.6, 1, -37 - b, 5, -37 - b); trait(oeil, 1.6, 7, -37 - b, 10, -37 - b); }
  if (acc === "lunettes") { boite(-1, -41 - b, 7, 7, 2.5, "#14182b"); boite(6.5, -41 - b, 6, 7, 2.5, "#14182b"); trait("#14182b", 1.8, -8, -39 - b, 7, -39 - b); trait("#fff9", 1.2, 1, -39.5 - b, 3, -37 - b); }
  if (acc === "casquette") { F("#e8342f"); g.beginPath(); g.moveTo(-11.5, -42 - b); g.quadraticCurveTo(-11, -55 - b, 0, -55 - b); g.quadraticCurveTo(11, -55 - b, 11.5, -43 - b); g.closePath(); g.fill(); boite(5, -45 - b, 15, 4, 2, "#b81f22"); }
  trait("#8c3b2a", 1.6, 3.5, -32 - b, 6, -31.2 - b, 8, -32 - b);
  if (casque) { g.strokeStyle = "#f2f8fc"; g.lineWidth = 3; cercle(1, -40 - b, 18, "#bff3ff44"); g.stroke(); ovale(-5, -48 - b, 4, 2.4, "#ffffffcc", -.6); }
  if (tire > 0) { trait(look.peau, 5.5, 4, -24 - b, 17, -20 - b); cercle(21, -20 - b, 4 + tire * 14, "#bff6ff"); } else trait(look.peau, 5.5, 4, -24 - b, saute ? 13 : 7 + a * 7, saute ? -31 : -15 - b);
  g.restore();
}
// ---- les Ravageurs, leur lave et le trésor
function boule(x, y, vx, vy, r = 11) { const n = Math.hypot(vx, vy) || 1; for (let k = 3; k; k--) cercle(x - vx / n * k * 8, y - vy / n * k * 8, r * (1 - k * .2), "#ff7a1a77"); cercle(x, y, r, "#e8341a"); cercle(x, y, r * .68, "#ff9d2e"); cercle(x - r * .2, y - r * .2, r * .32, "#fff2a8"); }
function ravageur(x, y, dir, t, charge, touche_) {
  g.save(); g.translate(x + 15, y + 38); g.scale(dir, 1); const f = 1 + Math.sin(t * 40) * .25, n = touche_ ? "#fff" : "#4a2f73"; cercle(0, -24, 34, "#ff5a1a33"); cercle(0, -24, 26, "#ffd9a055");
  poly("#ff7a1a", -9, -1, 9, -1, 0, 17 * f); poly("#ffe27a", -5, -1, 5, -1, 0, 9 * f); boite(-15, -6, 30, 7, 3.5, "#8b93a7"); boite(-15, -6, 30, 3, 1.5, "#cdd4e2");
  const w = Math.sin(t * 11) * 4; poly("#e01f33", 2, -30, -8, -30, -27, -10 + w, -20, -7 - w * .4, -4, -12);
  trait("#120d1a", 6, -4, -14, -6, -6); trait(n, 6, 4, -14, 6, -6); boite(-8.5, -30, 17, 18, 5, n); F("#c81e2b"); g.fillRect(-8.5, -18, 17, 3);
  F(n); g.beginPath(); g.moveTo(-11, -27); g.quadraticCurveTo(-13, -51, 3, -50); g.quadraticCurveTo(13, -46, 12, -28); g.closePath(); g.fill(); poly(n, -8, -47, -16, -54, 2, -50);
  boite(-1, -43, 12.5, 12, 5, "#0b0710"); poly("#ff5a1a", 1, -40, 5.5, -37.5, 1.5, -36); poly("#ff5a1a", 11, -40, 7, -37.5, 10.5, -36);
  trait(n, 5, 4, -26, 15, charge > 0 ? -36 : -22); if (charge > 0) boule(17, -41, 0, 0, 3 + charge * 9); g.restore();
}
function coffre(x, y, ouvert, verrou, t) {
  if (ouvert) { for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .3 + Math.sin(t * .8) * .06; g.globalAlpha = .35; poly("#ffe27a", x, y - 30, x + Math.cos(a - .07) * 230, y - 30 + Math.sin(a - .07) * 230, x + Math.cos(a + .07) * 230, y - 30 + Math.sin(a + .07) * 230); } g.globalAlpha = 1; }
  if (ouvert) { boite(x - 40, y - 74, 80, 30, [16, 16, 0, 0], "#7a3f16"); boite(x - 34, y - 68, 68, 24, [10, 10, 0, 0], "#4c250b"); cercle(x, y - 46, 17, "#fffbd0"); cercle(x, y - 46, 11, "#fff"); for (let k = -2; k < 3; k++) cercle(x + k * 14, y - 37, 9, k % 2 ? "#ffd21f" : "#ffb400"); }
  boite(x - 40, y - 38, 80, 38, 5, "#a85a22"); F("#8a4716"); g.fillRect(x - 40, y - 12, 80, 5);
  if (!ouvert) { boite(x - 42, y - 62, 84, 28, [18, 18, 3, 3], "#c06c2c"); boite(x - 42, y - 62, 84, 8, [18, 18, 0, 0], "#d98a45"); }
  for (const q of [-30, 22]) { F("#ffc21f"); g.fillRect(x + q, y - (ouvert ? 38 : 61), 8, ouvert ? 38 : 61); }
  boite(x - 9, y - 42, 18, 18, 4, verrou ? "#8a93a8" : "#ffd21f"); cercle(x, y - 34, 3, "#1c2340"); poly("#1c2340", x - 1.5, y - 33, x + 1.5, y - 33, x + 2.5, y - 27, x - 2.5, y - 27);
}
// ---- colis en parachute : bleu = bonus, rouge = piège, jaune = surprise
function symbole(k, x, y, r, c = "#fff") {
  if (k === "bouclier") { F(c); g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * .85, y - r * .6); g.quadraticCurveTo(x + r * .8, y + r * .5, x, y + r); g.quadraticCurveTo(x - r * .8, y + r * .5, x - r * .85, y - r * .6); g.closePath(); g.fill(); }
  else if (k === "triple") for (const q of [-1, 0, 1]) { cercle(x + r * .45, y + q * r * .68, r * .28, c); trait(c, r * .2, x - r * .75, y + q * r * .68, x - r * .1, y + q * r * .68); }
  else if (k === "double") for (const q of [-.1, .75]) trait(c, r * .32, x - r * .7, y + q * r, x, y + q * r - r * .65, x + r * .7, y + q * r);
  else if (k === "coeur") { F(c); g.beginPath(); g.moveTo(x, y + r * .85); g.bezierCurveTo(x - r * 1.5, y - r * .2, x - r * .7, y - r * 1.1, x, y - r * .35); g.bezierCurveTo(x + r * .7, y - r * 1.1, x + r * 1.5, y - r * .2, x, y + r * .85); g.fill(); }
  else if (k === "bombe") { cercle(x - r * .1, y + r * .2, r * .72, c); trait(c, r * .22, x + r * .35, y - r * .35, x + r * .65, y - r * .8); cercle(x + r * .7, y - r * .85, r * .2, "#ffd21f"); }
  else if (k === "surprise") { trait(c, r * .3, x - r * .42, y - r * .42, x - r * .2, y - r * .78, x + r * .25, y - r * .78, x + r * .42, y - r * .4, x, y, x, y + r * .22); cercle(x, y + r * .72, r * .2, c); }
  else { ovale(x, y - r * .12, r * .82, r * .72, c); boite(x - r * .42, y + r * .3, r * .84, r * .6, r * .15, c); const n = "#7d1016"; cercle(x - r * .33, y - r * .08, r * .22, n); cercle(x + r * .33, y - r * .08, r * .22, n); trait(n, r * .1, x - r * .14, y + r * .55, x - r * .14, y + r * .85); trait(n, r * .1, x + r * .14, y + r * .55, x + r * .14, y + r * .85); }
}
const TEINTE = { bon: ["#1f7be0", "#8cc4ff"], piege: ["#d3262a", "#ff9a8f"], surprise: ["#e0a100", "#ffe48a"] };
function dessineColis(c, t) {
  if (c.pose > 5 && c.t * 8 % 2 < 1) return; const p = posColis(c), x = p.x + 15, [a, b] = TEINTE[c.genre];
  if (!c.pose) {
    for (const q of [-24, -8, 8, 24]) trait("#1c2340aa", 1.3, x + q, p.y - 30, x + Math.sign(q) * 11, p.y + 2);
    F(a); g.beginPath(); g.arc(x, p.y - 30, 27, Math.PI, 0); g.closePath(); g.fill(); F(b); g.beginPath(); g.ellipse(x, p.y - 30, 10, 27, 0, Math.PI, 0); g.closePath(); g.fill();
    for (const q of [-18, 0, 18]) { F(TH_CREUX); g.beginPath(); g.ellipse(x + q, p.y - 29, 9, 4, 0, Math.PI, 0); g.fill(); }
  } else cercle(x, p.y + 15, 25 + Math.sin(t * 6) * 3, b + "66");
  boite(p.x, p.y, 30, 30, 7, a); boite(p.x + 2, p.y + 2, 26, 9, [5, 5, 2, 2], b + "88"); symbole(c.genre === "piege" ? "piege" : c.genre === "surprise" ? "surprise" : c.k, x, p.y + 15.5, 9.5);
}
const TH_CREUX = "#0003";
// les images de l'histoire, dans un cadre de 320 x 150
function vignette(i, t, look) {
  F(["#1d5a6b", "#3b1026", "#5fc6e6", "#7fd0ea", "#5fc6e6"][i]); g.fillRect(0, 0, 320, 150);
  if (i === 0) { g.save(); g.translate(160, 132); g.scale(1.15, 1.15); coffre(0, 0, true, false, t); g.restore(); F("#0f3b47"); g.fillRect(0, 131, 320, 20); }
  if (i === 1) { ovale(160, 175, 110, 70, "#2b97c0"); ovale(130, 140, 40, 20, "#4fb34a"); ovale(200, 150, 34, 24, "#4fb34a"); for (const [x, y, k] of [[50, 62, 0], [142, 34, 1], [228, 66, 2]]) ravageur(x, y + Math.sin(t * 2.5 + k * 2) * 6, k === 2 ? -1 : 1, t, .5 + .5 * Math.sin(t * 3 + k), false); boule(110, 100 + Math.sin(t * 3) * 4, 60, 60, 8); boule(214, 118 + Math.cos(t * 3) * 4, -40, 60, 8); }
  if (i === 4) { F("#4fb34a"); g.fillRect(0, 126, 320, 24); g.save(); g.translate(40, 126); g.scale(.62, .62); mat(0, 0, "ch", true, t); g.restore(); dessineMechant({ ...mechant(2), i: 2 }, 232, 126, 74, 74, -1, t, { rend: true }); g.save(); g.translate(140, 78 + Math.sin(t * 2.5) * 8); g.scale(1.3, 1.3); heros(-13, -34, { t, vx: 200, sol: false, sup: true }, look); g.restore(); }
  if (i === 3) { F("#4fb34a"); g.fillRect(0, 128, 320, 22); [["bon", "bouclier"], ["surprise", ""], ["piege", ""]].forEach(([genre, k], q) => { g.save(); g.translate(42 + q * 98, 82 + Math.sin(t * 1.6 + q * 2) * 5); g.scale(1.15, 1.15); dessineColis({ x: 0, y: 0, genre, k, t: t + q, pose: 0 }, t); g.restore(); }); }
  if (i === 2) { ovale(270, 40, 26, 26, "#fff6b8"); F("#4fb34a"); g.fillRect(0, 122, 320, 30); F("#8a5a33"); g.fillRect(0, 132, 320, 20); ravageur(26, 62 + Math.sin(t * 3) * 5, 1, t, .7, false); boule(98, 46, 80, 30, 9); g.save(); g.translate(176, 122); g.scale(1.5, 1.5); heros(-13, -34, { t, vx: 200 }, look); g.restore(); for (let k = 0; k < 3; k++) etoile(230 + k * 26, 96 - k * 12, 9, "#ffd21f"); }
}
function drapeau(x, y, ouvert, t) {
  trait("#fff", 7, x, y, x, y - 130); cercle(x, y - 132, 7, "#ffd21f"); boite(x - 16, y - 10, 32, 10, 4, "#1c2340");
  const v = Math.sin(t * 4) * 6; F(ouvert ? "#e8342f" : "#8a93a8"); g.beginPath(); g.moveTo(x + 3, y - 126); g.quadraticCurveTo(x + 30, y - 134 + v, x + 62, y - 120 + v); g.lineTo(x + 62, y - 84 + v); g.quadraticCurveTo(x + 30, y - 94 + v, x + 3, y - 84); g.closePath(); g.fill();
  if (ouvert) etoile(x + 32, y - 107 + v * .6, 13, "#ffd21f"); else { boite(x + 22, y - 110 + v * .6, 20, 15, 3, "#1c2340"); g.strokeStyle = "#1c2340"; g.lineWidth = 3.5; g.beginPath(); g.arc(x + 32, y - 110 + v * .6, 6, Math.PI, 0); g.stroke(); }
}

// ---- une image complète. vue = {W, haut, bas, cam}
function scene(ctx, s, L, vue, o) {
  g = ctx; const m = L.d.monde, th = TH[m], { W, haut, bas, cam } = vue, t = s.t, vu = (x, w) => x + w > cam - 40 && x < cam + W + 40;
  const ciel = g.createLinearGradient(0, Math.min(haut, 0), 0, H0 - 60); const cl = (L.d.moment && MOMENTS[L.d.moment]) || th.ciel; ciel.addColorStop(0, cl[0]); ciel.addColorStop(1, cl[1]); F(ciel); g.fillRect(0, haut, W, bas - haut);
  if (L.d.moment === 2) for (let k = 0; k < 50; k++) cercle(alea(k) * W, haut + alea(k + 200) * (300 - haut), k % 6 ? 1.2 : 2.2, "#fff");
  DECOR[m](cam, W, t, bas, haut);
  g.save(); g.translate(-cam, 0);
  for (const [i, j] of L.jets.entries()) { const p = posJet(j, t); if (p && vu(p.x - 20, 40)) { const q = p.monte ? 1 : -1; if (m === "espace") { cercle(p.x, p.y + q * 14, 9, "#5de0ff88"); cercle(p.x, p.y, 15, "#29b8e8"); cercle(p.x, p.y, 8, "#e6fbff"); } else { cercle(p.x, p.y + q * 26, 6, "#ff7a1a99"); cercle(p.x, p.y + q * 14, 11, "#ff7a1acc"); cercle(p.x, p.y, 15, "#ff5a1a"); cercle(p.x, p.y, 9, "#ffe27a"); } } }
  // liquide au fond des trous
  F(th.liq); g.fillRect(cam, LIQ, W, bas - LIQ); F(th.ecume); g.beginPath(); g.moveTo(cam, LIQ + 8); for (let x = 0; x <= W + 12; x += 12) g.lineTo(cam + x, LIQ + Math.sin((cam + x) * .035 + t * 2) * 4); g.lineTo(cam + W + 12, LIQ + 8); g.closePath(); g.fill();
  const libre = o.menu || gardien(s, L) < 0; if (L.boss) mat(L.boss.ax + 30, L.boss.sol, L.d.pays, s.gagne, t); else if (L.d.tresor) coffre(L.fin + 26, L.finY, s.gagne, !libre, t); else drapeau(L.fin, L.finY, libre, t);
  for (const r of L.ressorts) if (vu(r.x, r.w)) { boite(r.x, r.y + 10, 34, 6, 3, "#1c2340"); trait("#c3ccd9", 4, r.x + 8, r.y + 11, r.x + 26, r.y + 7, r.x + 8, r.y + 4); boite(r.x - 2, r.y - 4, 38, 8, 4, "#e8342f"); }
  for (const r of L.piques) if (vu(r.x, r.w)) pique(r, m, th);
  for (const r of L.solides) if (vu(r.x, r.w)) { if (r.sol) terrain(r, m, th, bas); else { boite(r.x, r.y, r.w, r.h, 6, th.bloc); boite(r.x + 5, r.y + 5, r.w - 10, r.h - 10, 4, "#0001"); boite(r.x, r.y, r.w, 6, [6, 6, 0, 0], "#ffffff66"); } }
  L.caisses.forEach((r, i) => { if ((s.abime[i] || 0) < VIES_CAISSE && vu(r.x, r.w)) caisse(r, s.abime[i] || 0); });
  L.planches.forEach((q, i) => { const p = posPlanche(q, t); if (vu(p.x, p.w)) planche(p, q.k, m, th, s.casse[i] !== undefined ? t : 0, q.k === "f" && partie(s, i)); });
  L.etoiles.forEach((e, i) => { if (!s.et[i] && vu(e.x - 20, 40)) { const y = e.y + Math.sin(t * 3 + i) * 4; etoile(e.x, y, 19, "#b87400"); etoile(e.x, y - 2, 16, "#ffd21f"); etoile(e.x - 2, y - 4, 7, "#fff2a8"); } });
  L.ennemis.forEach((e, i) => {
    if (!vivant(s, L, i)) return; const p = posEnnemi(e, t); if (!vu(p.x - 20, p.w + 40)) return;
    ennemi(p, e.type, m, t, o.frappe && o.frappe.i === i && o.frappe.t > 0);
    if (e.type === "g") { const w = 84, q = 1 - (s.blesse[i] || 0) / e.vies, x = p.x + p.w / 2 - w / 2; boite(x - 3, p.y - 41, w + 6, 14, 7, "#1c2340"); boite(x, p.y - 38, w * q, 8, 4, "#e8342f"); }
  });
  L.poursuivants.forEach((q, i) => { const p = s.pour[i]; if (p && p.v > 0) ravageur(p.x, p.y, s.x > p.x ? 1 : -1, t, p.e ? 0 : Math.max(0, 1 - p.r / .7), p.e > .3); });
  if (s.boss) {
    const b = s.boss, q = L.boss, bx = b.x + q.w / 2, by = b.y + q.h; ovale(bx, q.sol + 3, q.w * .42, 5, "#0002");
    if (q.mouv === "charge" && !b.etat && !b.a && b.p < .45) trait("#ff3b2f88", 6, bx, b.y + q.h / 2, bx + b.dir * 420, b.y + q.h / 2); // annonce la charge
    dessineMechant(q, bx, by, q.w * 1.08, q.h * 1.05, b.dir || -1, t, { frappe: b.e > 0, rend: b.etat, voile: b.f > 0, tremble: q.mouv === "charge" && b.p < .45 && !b.a });
    if (s.gagne) cage(bx, by, q.w, q.h, 1);
    else if (!b.etat) { boite(bx - 53, b.y - 34, 106, 14, 7, "#1c2340"); boite(bx - 50, b.y - 31, 100 * b.v / q.vies, 8, 4, b.v < q.vies * .4 ? "#ff7a1a" : "#e8342f"); }
    else { const v = Math.abs(Math.sin(t * 5)) * 8; poly("#ffd21f", bx - 14, b.y - 52 - v, bx + 14, b.y - 52 - v, bx, b.y - 34 - v); }
  }
  for (const p of s.proj) projectile(p, contraste(L.boss));
  for (const c of s.colis) if (vu(c.x - 30, 90)) dessineColis(c, t);
  for (const b of s.lave) boule(b.x, b.y, b.vx, b.vy);
  for (const b of s.tirs) { ovale(b.x - Math.sign(b.v) * 10, b.y, 14, 5, "#35d6ff88"); cercle(b.x, b.y, 7.5, "#1aa7ff"); cercle(b.x, b.y, 4, "#f0fdff"); } // énergie bleue, lave rouge
  if (!s.mort && s.bouclier) { cercle(s.x + 13, s.y + 11, 33 + Math.sin(t * 5), "#7fd0ff44"); g.strokeStyle = "#e6f7ff"; g.lineWidth = 3; g.stroke(); }
  if (!s.mort && s.eff.lourd) for (const q of [-4, 14]) boite(s.x + q, s.y + 26, 16, 9, 3, "#4a5165");
  if (!s.mort && s.eff.inverse) for (let q = 0; q < 3; q++) { const a = t * 4 + q * 2.1; etoile(s.x + 13 + Math.cos(a) * 20, s.y - 24 + Math.sin(a) * 5, 6, "#c78bff"); }
  if (!s.mort && !(s.inv && t * 12 % 2 < 1)) heros(s.x, s.y, { face: s.face, vx: s.vx, vy: s.vy, sol: s.sur !== null || o.menu, t: t, tire: Math.max(0, s.recharge - .1), casque: m === "espace", sup: s.sup || (s.gagne && !!L.d.tresor) }, o.look);
  for (const p of o.grains) { g.globalAlpha = Math.min(1, p.v * 2); if (p.e) etoile(p.x, p.y, p.r, p.c, p.v * 6); else cercle(p.x, p.y, p.r, p.c); } g.globalAlpha = 1;
  g.restore();
  // un Ravageur hors de l'écran : flèche rouge au bord
  s.pour.forEach(p => { if (!p || p.v <= 0) return; const x = p.x + 15 - cam, y = Math.max(haut + 90, p.y + 14); if (x < -4) poly("#e8342f", 6, y, 24, y - 13, 24, y + 13); else if (x > W + 4) poly("#e8342f", W - 6, y, W - 24, y - 13, W - 24, y + 13); });
  if (s.boss && !s.gagne) { const x = s.boss.x + L.boss.w / 2 - cam, y = Math.max(haut + 90, s.boss.y + 30); if (x < -20) poly("#e8342f", 6, y, 26, y - 15, 26, y + 15); else if (x > W + 20) poly("#e8342f", W - 6, y, W - 26, y - 15, W - 26, y + 15); }
  if (L.glisse) { g.strokeStyle = "#ffffff88"; g.lineWidth = 1.5; g.beginPath(); for (let k = 0; k < 60; k++) { const x = (alea(k) * W + W - (t * 90 + cam) % W) % W, y = haut + (alea(k + 99) + t * 1.5) % 1 * (bas - haut); g.moveTo(x, y); g.lineTo(x - 4, y + 18); } g.stroke(); }
}
