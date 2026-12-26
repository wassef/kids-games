// Dessins du tour du monde : décors des pays, méchants, drapeaux, album.
Object.assign(TH, {
  plage:    { ciel: ["#36b3e0", "#ffeec2"], sol: "#dcae6a", ombre: "#c2914d", dessus: "#f8e0a4", clair: "#fff4d0", liq: "#1593b8", ecume: "#b8f3f2", bloc: "#c98f5a", c: "#1593b8", f: "#0d6c89" },
  desert:   { ciel: ["#f0905a", "#ffe6b0"], sol: "#cf7d3f", ombre: "#b0652d", dessus: "#f3bd6c", clair: "#ffdc9b", liq: "#a5562a", ecume: "#e79b5c", bloc: "#b3683c", c: "#c2662a", f: "#8f481a" },
  neige:    { ciel: ["#6fa9e2", "#e9f6ff"], sol: "#6c96c4", ombre: "#547cab", dessus: "#ffffff", clair: "#ffffff", liq: "#2a5f96", ecume: "#c5e6fa", bloc: "#9cc3e4", c: "#3f7fb8", f: "#2a5f96" },
  montagne: { ciel: ["#4b9be0", "#dff1ff"], sol: "#7c7f8c", ombre: "#64677a", dessus: "#7dbb58", clair: "#b2e082", liq: "#2c7fae", ecume: "#b4e4f2", bloc: "#9a8f86", c: "#5b7a4a", f: "#435c36" },
  savane:   { ciel: ["#ff9a4d", "#ffe9a8"], sol: "#a9653a", ombre: "#8c502b", dessus: "#dcb44a", clair: "#f6dc82", liq: "#4a8f9c", ecume: "#b9e0d6", bloc: "#b57a45", c: "#b56a24", f: "#874b14" },
  campagne: { ciel: ["#62bdf0", "#f3fbd9"], sol: "#8b5e3a", ombre: "#754b2c", dessus: "#7cc24a", clair: "#bfe87e", liq: "#3a98c4", ecume: "#b9ebf4", bloc: "#c9a06a", c: "#5a9a34", f: "#417424" },
});
Object.assign(CORPS, { plage: ["#e8582f", "#b13a1a"], desert: ["#7a4b8f", "#553066"], neige: ["#3f6fb0", "#294d80"], montagne: ["#8a5fb8", "#61408a"], savane: ["#3f7f6b", "#2a5a4b"], campagne: ["#c2447c", "#8e2c58"] });
const MOMENTS = [null, ["#3f4fa6", "#ffae86"], ["#0b1740", "#41579c"]]; // jour, soir, nuit
const pic = (x, base, l, h, c, o, neige) => { poly(c, x - l, base, x, base - h, x + l, base); poly(o, x, base - h, x + l, base, x + l * .2, base); if (neige) poly(neige, x - l * .3, base - h * .7, x, base - h, x + l * .3, base - h * .7, x + l * .12, base - h * .62, x, base - h * .7, x - l * .14, base - h * .61); };
Object.assign(DECOR, {
  plage(cam, W, t, bas) {
    cercle(W * .75, 100, 46, "#fff3b0"); F("#2aa9cc"); g.fillRect(0, 300, W, bas - 300); F("#58c6dc"); g.fillRect(0, 300, W, 14);
    repete(cam, .1, 620, W, (x, i) => { ovale(x + 180, 302, 120, 34 + alea(i) * 22, "#4fae7c"); F("#2aa9cc"); g.fillRect(x + 40, 302, 290, 60); });
    repete(cam + t * 14, .2, 540, W, (x, i) => { const y = 330 + Math.sin(t + i) * 3; poly("#fff", x + 300, y - 74, x + 300, y - 10, x + 344, y - 10); poly("#ffd9c2", x + 294, y - 64, x + 294, y - 10, x + 262, y - 10); poly("#b1462f", x + 252, y - 6, x + 352, y - 6, x + 334, y + 12, x + 270, y + 12); });
    repete(cam, .5, 330, W, (x, i) => { const h = 130 + alea(i) * 60, px = x + 120, py = 440 - h; g.strokeStyle = "#a9713f"; g.lineWidth = 13; g.beginPath(); g.moveTo(px - 24, 500); g.quadraticCurveTo(px - 26, py + 60, px, py); g.stroke(); for (let k = 0; k < 6; k++) { const a = -Math.PI + k * Math.PI / 5; g.strokeStyle = k % 2 ? "#2f9a5b" : "#45b56d"; g.lineWidth = 11; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * 48, py + Math.sin(a) * 40 - 14, px + Math.cos(a) * 80, py + 30 + Math.sin(a) * 26); g.stroke(); } cercle(px - 6, py + 8, 7, "#7a4a24"); cercle(px + 7, py + 9, 7, "#8f5a2e"); });
    ovale(W * .3 - cam * .5 % 900, 520, 500, 90, "#eccb88");
  },
  desert(cam, W, t, bas) {
    cercle(W * .7, 130, 60, "#fff0bf");
    repete(cam, .12, 420, W, (x, i) => { const h = 90 + alea(i) * 90; g.fillStyle = "#e08a5a"; g.beginPath(); g.moveTo(x + 20, 520); g.lineTo(x + 60, 420 - h); g.lineTo(x + 230, 420 - h); g.lineTo(x + 280, 520); g.fill(); F("#cf7448"); g.fillRect(x + 56, 440 - h, 182, 12); });
    repete(cam, .28, 560, W, (x, i) => { ovale(x + 280, 520, 380, 130 + alea(i) * 40, "#eaa85f"); ovale(x + 420, 530, 260, 104, "#dd9549"); });
    repete(cam, .5, 280, W, (x, i) => { const h = 60 + alea(i + 3) * 60, px = x + 90, c = "#4f8a55"; trait(c, 22, px, 480, px, 420 - h); trait(c, 13, px, 440 - h * .4, px - 30, 440 - h * .4, px - 30, 408 - h * .5); if (i % 2) trait(c, 13, px, 424 - h * .3, px + 30, 424 - h * .3, px + 30, 392 - h * .4); cercle(px, 409 - h, 6, "#ff7aa8"); });
  },
  neige(cam, W, t, bas, haut) {
    cercle(W * .76, 100, 36, "#ffffff"); repete(cam, .1, 330, W, (x, i) => pic(x + 160, 480, 210, 230 + alea(i) * 90, "#a9c9e8", "#8fb4da", "#fff"));
    repete(cam, .28, 640, W, (x) => { boite(x + 300, 376, 120, 80, 3, "#a9503c"); poly("#fff", x + 284, 380, x + 360, 322, x + 436, 380); boite(x + 320, 400, 24, 24, 3, "#ffe08a"); boite(x + 372, 400, 26, 60, 3, "#6d2f22"); });
    repete(cam, .48, 150, W, (x, i) => { const h = 100 + alea(i + 5) * 90, px = x + 70; F("#5b3f2f"); g.fillRect(px - 6, 440, 12, 50); for (let k = 0; k < 3; k++) { const y = 460 - h * k * .3, l = 48 - k * 12; poly("#2f6b5e", px - l, y, px, y - h * .48, px + l, y); poly("#f4fbff", px - l * .5, y - h * .24, px, y - h * .48, px + l * .5, y - h * .24, px + l * .15, y - h * .2, px - l * .15, y - h * .27); } });
    F("#fffc"); for (let k = 0; k < 46; k++) { const x = ((alea(k) * W * 1.3 + Math.sin(t + k) * 18 - cam * .6) % W + W) % W, y = haut + (alea(k + 70) + t * .07) % 1 * (480 - haut); g.beginPath(); g.arc(x, y, 1.6 + alea(k + 9) * 1.8, 0, TAU); g.fill(); }
  },
  montagne(cam, W, t, bas) {
    cercle(W * .22, 90, 38, "#fff6b8"); repete(cam + t * 7, .06, 380, W, (x, i) => { ovale(x, 90 + alea(i) * 70, 66, 15, "#ffffffcc"); ovale(x + 30, 80 + alea(i) * 70, 34, 17, "#ffffffcc"); });
    repete(cam, .12, 300, W, (x, i) => pic(x + 150, 480, 220, 250 + alea(i) * 110, "#8ea6c4", "#7189ab", "#fff")); repete(cam, .26, 340, W, (x, i) => pic(x + 200, 490, 230, 140 + alea(i + 8) * 70, "#6c9a5e", "#578450"));
    repete(cam, .48, 210, W, (x, i) => { const px = x + 80, h = 80 + alea(i) * 70; for (let k = 0; k < 3; k++) poly(k % 2 ? "#3a7a4a" : "#2f6b41", px - 40 + k * 10, 470 - k * h * .3, px, 470 - h * .5 - k * h * .3, px + 40 - k * 10, 470 - k * h * .3); });
  },
  savane(cam, W, t, bas) {
    cercle(W * .62, 260, 74, "#fff1a6"); repete(cam, .12, 500, W, (x, i) => ovale(x + 250, 480, 330, 70 + alea(i) * 50, "#e29a4e")); F("#e29a4e"); g.fillRect(0, 450, W, bas - 450);
    repete(cam, .3, 420, W, (x, i) => { const px = x + 190, h = 120 + alea(i) * 60; trait("#6d4326", 12, px, 480, px + 6, 440 - h * .5); trait("#6d4326", 7, px + 6, 440 - h * .5, px - 34, 420 - h); trait("#6d4326", 7, px + 6, 440 - h * .5, px + 46, 418 - h); ovale(px + 4, 408 - h, 98, 20, "#6f8b34"); ovale(px + 30, 396 - h, 62, 16, "#87a544"); });
    repete(cam, .52, 60, W, (x, i) => { for (let k = -1; k < 2; k++) trait(k ? "#c08f2f" : "#d6a93e", 4, x + 30, 470, x + 30 + k * 13, 418 - alea(i) * 26); });
  },
  campagne(cam, W, t, bas) {
    cercle(W * .78, 92, 42, "#fff6b8"); repete(cam + t * 9, .07, 340, W, (x, i) => { const y = 70 + alea(i) * 80; ovale(x, y, 60, 17, "#ffffffdd"); ovale(x + 24, y - 13, 33, 19, "#ffffffdd"); });
    repete(cam, .14, 420, W, (x, i) => ovale(x + 210, 480, 300, 120 + alea(i) * 50, "#b5dc80")); repete(cam, .28, 700, W, (x) => {
      ovale(x + 350, 500, 420, 100, "#94c85c"); poly("#fff6e4", x + 318, 420, x + 330, 300, x + 364, 300, x + 376, 420); poly("#c8553a", x + 324, 302, x + 347, 268, x + 370, 302); for (let k = 0; k < 4; k++) { const a = t * .7 + k * TAU / 4; trait("#7a5236", 5, x + 347, 306, x + 347 + Math.cos(a) * 66, 306 + Math.sin(a) * 66); trait("#ffffffcc", 11, x + 347 + Math.cos(a + .1) * 28, 306 + Math.sin(a + .1) * 28, x + 347 + Math.cos(a + .06) * 62, 306 + Math.sin(a + .06) * 62); } });
    repete(cam, .5, 240, W, (x, i) => { boite(x + 92, 380, 14, 90, 4, "#7a5236"); cercle(x + 99, 362 - alea(i) * 20, 42, "#5ea53d"); cercle(x + 82, 372, 28, "#6fb84a"); cercle(x + 122, 376, 26, "#549636"); });
  },
});

// ---- drapeaux
const adresseDrapeau = c => "data:image/svg+xml," + encodeURIComponent(DRAPEAUX[c]), imagesDrapeau = {};
function drapeauPays(c, x, y, w, h) { let im = imagesDrapeau[c]; if (!im) { im = imagesDrapeau[c] = new Image(); im.src = adresseDrapeau(c); } boite(x - 1.5, y - 1.5, w + 3, h + 3, 2, "#fff"); if (im.complete && im.naturalWidth) g.drawImage(im, x, y, w, h); }
function mat(x, y, c, sauve, t) { // drapeau noir des Ravageurs, remplacé par celui du pays une fois le méchant capturé
  trait("#8b5a32", 8, x, y, x, y - 172); cercle(x, y - 175, 7, "#ffd21f"); const v = Math.sin(t * 3) * 2;
  if (sauve) drapeauPays(c, x + 5, y - 168 + v, 84, 56); else { poly("#1b1426", x + 4, y - 168, x + 84, y - 160 + v, x + 72, y - 140 + v, x + 86, y - 118 + v, x + 4, y - 112); symbole("piege", x + 38, y - 141 + v * .5, 15, "#fff"); }
}

// ---- méchants : (0,0) = milieu des pieds, environ 80 x 80, regard vers la droite
const CORPS_DESSIN = {
  robot(c, o, a, t) { boite(-30, -12, 60, 12, 6, "#2a3042"); for (let k = -2; k < 3; k++) cercle(k * 11, -6, 3.5, "#8d97ab"); trait(o, 9, -30, -40, -40, -24); trait(o, 9, 30, -40, 40, -26); cercle(-40, -22, 7, a); cercle(40, -24, 7, a); boite(-30, -72, 60, 62, 9, c); boite(-30, -72, 13, 62, [9, 0, 0, 9], o); boite(-18, -30, 36, 13, 3, "#1c2340"); for (let k = 0; k < 4; k++) cercle(-12 + k * 8, -23.5, 2.5, Math.sin(t * 6 + k) > 0 ? a : "#55607c"); },
  gelee(c, o, a, t) { const e = Math.sin(t * 5) * 2.5; F(c); g.beginPath(); g.moveTo(-38 - e, 0); g.bezierCurveTo(-46 - e, -44, -28, -78 + e, 0, -78 + e); g.bezierCurveTo(28, -78 + e, 46 + e, -44, 38 + e, 0); g.closePath(); g.fill(); F(o); g.beginPath(); g.moveTo(-38 - e, 0); g.quadraticCurveTo(-44 - e, -34, -28, -60); g.quadraticCurveTo(-30, -20, -6, 0); g.closePath(); g.fill(); cercle(20, -62, 6, "#ffffff88"); cercle(-14, -18, 5, a + "88"); cercle(22, -14, 7, a + "88"); },
  crabe(c, o, a, t) { for (const k of [-1, 1]) for (let j = 0; j < 3; j++) trait(o, 6, k * (16 + j * 5), -18, k * (30 + j * 6), -20 + j * 3, k * (32 + j * 6), Math.sin(t * 9 + j * 2 + k) * 3 - 2); for (const k of [-1, 1]) { const m = Math.sin(t * 4 + k) * 5; trait(o, 9, k * 28, -34, k * 38, -54 + m); cercle(k * 38, -62 + m, 14, c); poly(a, k * 38, -62 + m, k * 32, -82 + m, k * 48, -80 + m); } ovale(0, -32, 38, 25, c); ovale(-6, -24, 28, 14, o); },
  fantome(c, o, a, t) { F(c); g.beginPath(); g.moveTo(-32, -4); g.lineTo(-32, -46); g.bezierCurveTo(-32, -90, 32, -90, 32, -46); g.lineTo(32, -4); for (let k = 0; k < 4; k++) g.quadraticCurveTo(24 - k * 16, -20 + Math.sin(t * 6 + k) * 5, 16 - k * 16, -4 + (k % 2 ? 0 : 4)); g.closePath(); g.fill(); boite(-32, -52, 11, 44, 5, o); trait(c, 9, -30, -34, -44, -44 + Math.sin(t * 4) * 5); trait(c, 9, 30, -34, 44, -44 - Math.sin(t * 4) * 5); },
  golem(c, o, a, t) { boite(-26, -18, 20, 18, 5, o); boite(6, -18, 20, 18, 5, o); boite(-46, -52, 18, 36 + Math.sin(t * 4) * 3, 7, o); boite(28, -52, 18, 36 - Math.sin(t * 4) * 3, 7, o); boite(-32, -58, 64, 44, 10, c); boite(-20, -82, 42, 32, 8, c); boite(-32, -58, 16, 44, [10, 0, 0, 10], o); trait(a, 3, -8, -46, 2, -36, -4, -26, 8, -18); trait(a, 3, 18, -50, 14, -42); },
  oeil(c, o, a, t) { for (const k of [-1, 1]) { const m = Math.sin(t * 14) * 12; poly(o, k * 26, -48, k * 58, -70 - m, k * 50, -46, k * 54, -34 + m * .3, k * 26, -32); } cercle(0, -40, 34, c); g.fillStyle = o; g.beginPath(); g.arc(0, -40, 34, 1.9, 4.2); g.fill(); for (let k = -1; k < 2; k++) trait(o, 5, k * 14, -8, k * 16 + Math.sin(t * 5 + k) * 4, 0); },
  champignon(c, o, a, t) { boite(-17, -40, 34, 40, 12, "#fff0dc"); boite(-17, -40, 10, 40, [12, 0, 0, 12], "#e0c8a8"); F(c); g.beginPath(); g.moveTo(-44, -38); g.bezierCurveTo(-42, -92, 42, -92, 44, -38); g.quadraticCurveTo(0, -26, -44, -38); g.closePath(); g.fill(); cercle(-22, -60, 8, a); cercle(4, -72, 7, a); cercle(27, -56, 7, a); trait("#e0c8a8", 7, -15, -18, -28, -14 + Math.sin(t * 6) * 4); trait("#e0c8a8", 7, 15, -18, 28, -14 - Math.sin(t * 6) * 4); },
  dragon(c, o, a, t) { const m = Math.sin(t * 9) * 14; poly(o, -10, -52, -50, -84 - m, -46, -58, -56, -48 - m * .4, -14, -32); trait(c, 12, -18, -14, -38, -8, -48, -20 + Math.sin(t * 5) * 4); boite(-20, -8, 14, 8, 3, o); boite(4, -8, 14, 8, 3, o); ovale(-2, -26, 26, 24, c); ovale(6, -22, 15, 18, a); boite(-14, -78, 44, 34, 14, c); boite(10, -64, 32, 20, 9, c); cercle(36, -58, 2.4, "#1c2340"); poly(a, -12, -72, -20, -80, -8, -78); poly(a, -16, -56, -26, -60, -15, -48); },
  pieuvre(c, o, a, t) { for (let k = -3; k < 4; k++) { const m = Math.sin(t * 5 + k) * 6; g.strokeStyle = k % 2 ? c : o; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(k * 8, -30); g.quadraticCurveTo(k * 15, -10, k * 13 + m, -3); g.stroke(); } F(c); g.beginPath(); g.ellipse(0, -50, 33, 32, 0, 0, TAU); g.fill(); g.fillStyle = o; g.beginPath(); g.ellipse(0, -50, 33, 32, 0, 1.9, 4.1); g.fill(); cercle(18, -70, 4, a); cercle(8, -76, 3, a); cercle(25, -61, 3, a); },
  guepe(c, o, a, t) { const m = Math.sin(t * 40) * 6; ovale(-10, -70 + m * .4, 12, 24, "#ffffffaa", -.7); ovale(6, -72 - m * .4, 12, 24, "#ffffffaa", .3); poly("#1c2340", -34, -26, -56, -14, -34, -16); ovale(-12, -28, 30, 20, a); g.save(); g.beginPath(); g.ellipse(-12, -28, 30, 20, 0, 0, TAU); g.clip(); F("#1c2340"); for (let k = 0; k < 3; k++) g.fillRect(-36 + k * 16, -50, 7, 44); g.restore(); cercle(18, -44, 21, c); for (let k = 0; k < 3; k++) trait("#1c2340", 4, -18 + k * 12, -10, -20 + k * 13, 0); },
  chevalier(c, o, a, t) { const w = Math.sin(t * 5) * 4; poly(o, -10, -56, -40, -6 + w, 8, -8); boite(-20, -14, 15, 14, 4, "#2a3042"); boite(5, -14, 15, 14, 4, "#2a3042"); boite(-22, -48, 44, 38, 9, "#8d97ab"); boite(-22, -48, 12, 38, [9, 0, 0, 9], "#69738a"); boite(-6, -44, 12, 26, 2, c); boite(-20, -82, 42, 38, [18, 18, 8, 8], "#aab4c8"); boite(-14, -68, 38, 16, 5, "#141828"); trait("#8d97ab", 8, 22, -40, 34, -30); trait("#e9eef6", 6, 36, -14, 36, -62); trait(a, 6, 28, -28, 44, -28); },
  plante(c, o, a, t) { const m = Math.sin(t * 3) * 4; g.strokeStyle = "#3f8f3f"; g.lineWidth = 11; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-14, -20, m, -40); g.stroke(); ovale(-22, -10, 20, 8, "#4fa84a", .3); ovale(22, -10, 20, 8, "#3f8f3f", -.3); for (let k = 0; k < 9; k++) { const an = k * TAU / 9 + Math.sin(t) * .1; ovale(m + Math.cos(an) * 28, -54 + Math.sin(an) * 26, 14, 9, k % 2 ? a : c, an); } cercle(m, -54, 25, o); cercle(m + 2, -55, 22, c); },
};
const VISAGE = { robot: [4, -54], gelee: [6, -46], crabe: [2, -38], fantome: [6, -52], golem: [4, -66], oeil: [6, -40], champignon: [4, -30], dragon: [10, -66], pieuvre: [6, -52], guepe: [22, -46], chevalier: [6, -60], plante: [3, -58] };
const SOMMET = { robot: [0, -72], gelee: [0, -77], crabe: [0, -56], fantome: [0, -80], golem: [1, -82], oeil: [0, -74], champignon: [0, -80], dragon: [6, -78], pieuvre: [0, -81], guepe: [18, -64], chevalier: [1, -82], plante: [2, -82] };
function dessineMechant(m, x, y, w, h, dir, t, o = {}) {
  const [c, s2, a] = o.frappe ? ["#ffffff", "#ffe1e1", "#ffffff"] : TEINTES[m.teinte]; g.save(); g.translate(x, y); g.scale(w / 80 * dir, h / 80); if (o.tremble) g.translate(Math.sin(t * 60) * 2, 0); if (o.voile) g.globalAlpha = .25;
  if (m.i === DERNIER) for (let k = 0; k < 3; k++) cercle(0, -40, 48 + k * 9 + Math.sin(t * 5 + k) * 3, "#ff5a1a22");
  CORPS_DESSIN[m.corps](c, s2, a, t);
  const [vx, vy] = VISAGE[m.corps], n = m.corps === "oeil" ? 1 : m.yeux, r = n === 1 ? (m.corps === "oeil" ? 19 : 11) : n === 2 ? 7.5 : 6;
  for (let k = 0; k < n; k++) {
    const ex = vx + (k - (n - 1) / 2) * (n === 2 ? 17 : 14), ey = vy - (n === 3 && k === 1 ? 6 : 0); cercle(ex, ey, r, "#fff"); cercle(ex + r * .3, ey + (o.rend ? r * .3 : 0), r * .5, "#1c2340"); cercle(ex + r * .45, ey - r * .2, r * .16, "#fff");
    if (o.rend) trait(s2, 3.5, ex - r, ey - r * .75, ex + r, ey - r * .95 + (k ? -2 : 2) * -1); else trait("#1c2340", 3.4, ex - r, ey - r * (k < (n - 1) / 2 || n === 1 ? 1.25 : .55), ex + r, ey - r * (k > (n - 1) / 2 ? 1.25 : .55));
  }
  const by = vy + r + 7; if (o.rend) { g.strokeStyle = "#1c2340"; g.lineWidth = 3; g.beginPath(); g.arc(vx, by + 6, 7, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); ovale(vx - 20, vy + 4 + t * 30 % 14, 2.5, 4, "#8fdcff"); } else if (m.corps !== "champignon") { boite(vx - 12, by - 2, 24, 9, 4, "#1c2340"); for (let k = 0; k < 4; k++) poly("#fff", vx - 11 + k * 6, by - 2, vx - 6 + k * 6, by - 2, vx - 8.5 + k * 6, by + 3.5); }
  const [hx, hy] = SOMMET[m.corps]; g.translate(hx, hy + 3);
  if (m.tete === "couronne") { poly("#ffc21f", -16, 0, -19, -20, -8, -10, 0, -24, 8, -10, 19, -20, 16, 0); cercle(0, -5, 3, "#e8342f"); }
  else if (m.tete === "cornes") { poly("#fff3d6", -16, 2, -28, -22, -5, -4); poly("#fff3d6", 16, 2, 28, -22, 5, -4); }
  else if (m.tete === "chapeau") { boite(-22, -4, 44, 6, 3, "#1c2340"); boite(-13, -26, 26, 24, 3, "#1c2340"); F(a); g.fillRect(-13, -10, 26, 5); }
  else if (m.tete === "crete") for (let k = 0; k < 4; k++) poly(k % 2 ? a : s2, -15 + k * 7, 2, -13 + k * 7, -20 - (k % 3) * 4, -5 + k * 7, 1);
  else if (m.tete === "antennes") for (const k of [-1, 1]) { trait("#1c2340", 3, k * 6, 0, k * 14, -20 + Math.sin(t * 7 + k) * 2); cercle(k * 14, -22 + Math.sin(t * 7 + k) * 2, 5, a); }
  else if (m.tete === "bandeau") { boite(-18, -3, 36, 9, 3, "#e8342f"); poly("#e8342f", -17, 1, -32, -6 + Math.sin(t * 8) * 3, -30, 8); }
  g.restore();
  if (o.rend && !o.cage) { const fx = x + dir * w * .56, fy = y - h * .35, v = Math.sin(t * 7) * 6; trait("#7a5236", 5, fx, y - 6, fx, fy - 46); poly("#fff", fx, fy - 46, fx + dir * 36, fy - 42 + v, fx + dir * 34, fy - 16 + v, fx, fy - 20); }
}
function cage(x, y, w, h, p) { // bulle-prison qui se referme
  g.globalAlpha = p; F("#8fe0ff44"); g.beginPath(); g.ellipse(x, y - h * .5, w * .78, h * .72, 0, 0, TAU); g.fill(); g.strokeStyle = "#dff7ff"; g.lineWidth = 4; g.stroke(); g.lineWidth = 3; g.strokeStyle = "#9fe6ff"; for (const k of [-.5, 0, .5]) { g.beginPath(); g.ellipse(x, y - h * .5, Math.abs(w * .78 * k) || .1, h * .72, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
}
function projectile(p, a) {
  if (p.k === "o") { poly("#fff", p.x - 14, p.y + 17, p.x + Math.sign(p.vx) * 5, p.y - 19, p.x + 14, p.y + 17); poly(a, p.x - 9, p.y + 17, p.x + Math.sign(p.vx) * 4, p.y - 8, p.x + 9, p.y + 17); return; }
  if (p.k === "m") { const v = p.t < .8 && p.t * 12 % 2 < 1; for (let k = 0; k < 8; k++) trait("#1c2340", 4, p.x, p.y, p.x + Math.cos(k * .785) * 17, p.y + Math.sin(k * .785) * 17); cercle(p.x, p.y, 12, v ? "#8d97ab" : "#1c2340"); cercle(p.x, p.y, 5, v ? "#fff" : "#ff3b2f"); return; }
  if (p.k === "c") { const z = Math.atan2(p.vy, p.vx); g.save(); g.translate(p.x, p.y); g.rotate(z); poly("#ffb52e", -12, -5, -26 - Math.sin(p.t * 40) * 5, 0, -12, 5); boite(-12, -7, 22, 14, 5, "#e9eef6"); poly("#e8342f", 9, -7, 19, 0, 9, 7); poly("#e8342f", -12, -7, -18, -13, -4, -7); poly("#e8342f", -12, 7, -18, 13, -4, 7); g.restore(); return; }
  cercle(p.x, p.y, p.r + 4, "#ffffffaa"); cercle(p.x, p.y, p.r + 1, a); cercle(p.x - 3, p.y - 3, p.r * .4, "#ffffffcc");
}
const contraste = m => ({ "#fff0b8": "#e07a1f", "#b8f2ff": "#c93a8a" })[TEINTES[m.teinte][2]] || TEINTES[m.teinte][2];
function portrait(cv_, m, t, o = {}) { const d = cv_.width / 120; g = cv_.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, 120, 120); if (o.mystere) { g.filter = "none"; F("#0003"); g.beginPath(); g.arc(60, 60, 56, 0, TAU); g.fill(); g.font = "700 64px 'Titan One', sans-serif"; g.textAlign = "center"; F("#fff"); g.fillText("?", 60, 84); return; } dessineMechant(m, 60, 100, 76, 76, 1, t, o); if (o.cage) cage(60, 98, 72, 72, .9); }
