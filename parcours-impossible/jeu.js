// Menu, commandes, son, sauvegarde et boucle de jeu.
{
const $ = id => document.getElementById(id), CLE = "parcours-v1";
const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" ${extra}>${d}</svg>`;
const IC = {
  pause: svg('<rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/>'),
  g: svg('<path d="M16 4 6 12l10 8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'), d: svg('<path d="m8 4 10 8-10 8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
  saut: svg('<path d="M12 3 3 13h5v8h8v-8h5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),
  tir: svg('<circle cx="15" cy="12" r="6"/><path d="M1 8h7M3 12h4M1 16h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
  cle: svg('<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/>'),
  son: svg('<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.500a5 5 0 0 1 0 7M18.5 5.500a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
  muet: svg('<path d="M3 9v6h4l6 5V4L7 9z"/><path d="m16 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
  heros: svg('<circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 21a8.5 7.5 0 0 1 17 0z"/>'),
  note: svg('<path d="M9 4.5 20 2v14.500a3.5 3 0 1 1-2.5-2.900V7L11.5 8.400v10.100A3.5 3 0 1 1 9 15.600z"/>'),
  livre: svg('<path d="M11 5C8 3 5 3 2 4v15c3-1 6-1 9 1zM13 5c3-2 6-2 9-1v15c-3-1-6-1-9 1z"/>'),
  monde: svg('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" fill="none" stroke="currentColor" stroke-width="2"/>'),
  retour: svg('<path d="M14 5 7 12l7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  plus: svg('<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'), moins: svg('<path d="M5 12h14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'),
  coeur: on => svg(`<path d="M12 21C2 14 2 4 8 4c2 0 3.3 1.3 4 2.600C12.7 5.3 14 4 16 4c6 0 6 10-4 17z" fill="${on ? "#e8342f" : "#d5d9e6"}"/>`),
  plein: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  et: (on, c = "#ffb400") => svg(`<path d="m12 2 3 6.6 7 .8-5.2 4.9 1.4 7.100L12 17.9 5.8 21.400l1.4-7.100L2 9.400l7-.8z" fill="${on ? c : "#d5d9e6"}"/>`),
};
const PAL = { peau: ["#ffdcc0", "#f0bd92", "#cf9262", "#9b623b", "#6b4128"], cheveux: ["#2a1b14", "#6b3f1f", "#c9782b", "#f0c653", "#d8402f", "#2f9fe0"], habit: ["#ffc21f", "#2f7de0", "#35a853", "#e8582f", "#8e4fd0", "#f4f6fb"], pant: ["#33407a", "#2b2b33", "#8a6a45", "#3f7d4b", "#9c2f3a", "#c9ced9"] };
const PANT_O = ["#26305c", "#19191f", "#6d5234", "#2f6139", "#78222c", "#a3a9b8"];
const CHOIX = { coif: [["court", "Courts"], ["long", "Longs"], ["pics", "Pics"], ["afro", "Afro"], ["rase", "Rasés"]], acc: [["rien", "Rien"], ["cape", "Cape"], ["masque", "Masque"], ["casquette", "Casquette"], ["lunettes", "Lunettes"]] };

let sv = { ouverts: 1, faits: {}, look: { peau: 1, cheveux: 0, habit: 0, pant: 0, coif: 0, acc: 0 }, son: true, musique: "monde", histoire: false, sup: false, tour: 0, tourVu: false, epoque: 0 };
const tresor = () => !!sv.faits[NIVEAUX.length - 1];
try { const lu = JSON.parse(localStorage.getItem(CLE)); if (lu) sv = { ...sv, ...lu, look: { ...sv.look, ...lu.look } }; } catch {}
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(sv)); } catch {} partage(); };
// ---- progression partagée entre les appareils du même compte (rien ne change si ce n'est pas disponible)
let nuage = null, lu_ = false, envoi = 0, dernier = "";
const progres = () => ({ epoque: sv.epoque, ouverts: sv.ouverts, faits: sv.faits, tour: sv.tour });
function fusionne(d) { // garde le meilleur des deux ; une remise à zéro (époque plus grande) l'emporte
  if (!d || typeof d !== "object") return false; const avant_ = JSON.stringify(progres()), e = +d.epoque || 0; if (e < sv.epoque) return false;
  if (e > sv.epoque) Object.assign(sv, { epoque: e, ouverts: 1, faits: {}, tour: 0 });
  sv.ouverts = Math.max(1, Math.min(NIVEAUX.length, Math.max(sv.ouverts, +d.ouverts || 1))); sv.tour = Math.max(0, Math.min(PAYS.length, Math.max(sv.tour, +d.tour || 0)));
  NIVEAUX.forEach((_, i) => { const f = d.faits?.[i]; if (Array.isArray(f)) sv.faits[i] = [0, 1, 2].map(j => (sv.faits[i]?.[j] || f[j]) ? 1 : 0); });
  return avant_ !== JSON.stringify(progres());
}
function partage() { if (!nuage || !lu_) return; clearTimeout(envoi); envoi = setTimeout(async () => { const p = JSON.stringify(progres()); if (p === dernier) return; try { await nuage.set(JSON.parse(p)); dernier = p; } catch {} }, 1200); }
async function connecte() {
  try {
    const [db, user] = await Promise.all([window.claude?.use?.("db"), window.claude?.use?.("user")]); if (!db || !user) return; const id = await user.id(); if (!id) return;
    nuage = db.doc(`data/users/${id}/partie`);
    nuage.onSnapshot(z => { const frais = !z.metadata?.fromCache; if (!z.exists && !frais) return; const neuf = z.exists && fusionne(z.data()); if (frais) lu_ = true; // on n'écrit rien avant d'avoir lu la vraie version
      if (neuf) { try { localStorage.setItem(CLE, JSON.stringify(sv)); } catch {} if (vue === "menu") menu(); else if (vue === "tour") tour(); } if (z.exists) dernier = JSON.stringify(z.data()); partage(); }, () => {});
  } catch {}
}
const look = () => ({ peau: PAL.peau[sv.look.peau], cheveux: PAL.cheveux[sv.look.cheveux], habit: PAL.habit[sv.look.habit], pant: PAL.pant[sv.look.pant], pantO: PANT_O[sv.look.pant], coif: CHOIX.coif[sv.look.coif][0], acc: CHOIX.acc[sv.look.acc][0], ombre: PAL.peau[Math.min(4, sv.look.peau + 1)] });

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches, doigt = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
const cv = $("c"), cx = cv.getContext("2d"), k = { g: 0, d: 0, s: 0, f: 0 };
let vue = "menu", pays = null, choixPays = 0, zoom = 1, n = 0, L, s, grains = [], secousse = 0, frappe = null, camX = 0, reste = 0, avant = 0, minuterie = 0;

// ---- son
let ac = null;
const bip = (f1, f2, d, type = "square", v = .05, q = 0) => {
  if (!sv.son || !ac) return; const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + q;
  o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d);
};
const reveil = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); orchestre.branche(ac); musiqueDuMoment(); } catch {} };
const musiqueDuMoment = () => { const c = sv.musique === "monde" ? (s?.boss && !s.boss.etat ? "combat" : vue === "tour" ? "aventure" : PAR_MONDE[L.d.monde]) : sv.musique; if (orchestre.ac && !orchestre.bus) orchestre.cle = undefined; orchestre.joue(c); };
addEventListener("pointerup", reveil); addEventListener("keydown", reveil);
const SON = { lave: () => bip(140, 420, .22, "sawtooth", .045), eteint: () => bip(300, 80, .12, "triangle", .06), aie: () => bip(700, 300, .1, "square", .06), ravageur: () => { bip(600, 60, .35, "sawtooth", .08); bip(900, 120, .3, "square", .04, .06); }, poursuite: () => { bip(110, 90, .28, "sawtooth", .1); bip(110, 70, .4, "sawtooth", .1, .3); },
  saut: () => bip(300, 620, .13), tir: () => bip(900, 260, .09, "sawtooth", .035), etoile: () => { bip(880, 890, .08); bip(1320, 1330, .16, "square", .05, .08); }, ressort: () => bip(200, 1100, .25, "triangle", .12), craque: () => bip(160, 70, .16, "sawtooth"),
  touche: () => bip(420, 200, .07, "square", .05), ecrase: () => bip(500, 90, .18, "square", .07), caisse: () => bip(220, 50, .22, "sawtooth", .08), chute: () => bip(440, 60, .5, "triangle", .14), gagne: () => [523, 659, 784, 1047].forEach((f, i) => bip(f, f + 2, .22, "square", .05, i * .12)) };
const poudre = (x, y, nb, c, o = {}) => { for (let i = 0; i < (calme ? nb / 3 : nb); i++) { const a = Math.random() * 6.3, v = (o.v || 160) * (.3 + Math.random()); grains.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.haut || 0), v: .4 + Math.random() * .5, r: (o.r || 5) * (.5 + Math.random() * .7), c, e: o.e }); } };

const defi = () => pays === null ? NIVEAUX[n] : niveauPays(pays), relance = () => pays === null ? lancer(n) : lancerPays(pays);
function evenement(nom, p) {
  SON[nom]?.(); const th = TH[L.d.monde], px = s.x + HW / 2, py = s.y + HH;
  if (nom === "saut" || nom === "pose") poudre(px, py, 5, th.clair, { v: 70, r: 4 });
  if (nom === "etoile") { poudre(p.x, p.y, 12, "#ffd21f", { e: 1, r: 8 }); hud(); }
  if (nom === "touche") { frappe = { i: p.i, t: .1 }; poudre(p.x + p.w / 2, p.y + Math.min(p.h, 60) / 2, 5, "#ffb52e", { r: 4 }); }
  if (nom === "ecrase") { poudre(p.x + p.w / 2, p.y + p.h / 2, p.w > 50 ? 40 : 14, CORPS[L.d.monde][0], { v: p.w > 50 ? 340 : 180, r: 8 }); if (p.w > 50) { secousse = .4; bulle("Gardien battu, l'arrivée est ouverte !", 3); } }
  if (nom === "caisse") { for (let y = 20; y < p.h; y += 40) poudre(p.x + p.w / 2, p.y + y, 7, "#e0a552", { v: 200, r: 8 }); secousse = .2; }
  if (nom === "rate") poudre(p.x, p.y, 3, "#35d6ff", { v: 80, r: 3 });
  if (nom === "eteint") poudre(p.x, p.y, 8, "#ff7a1a", { v: 130, r: 5 });
  if (nom === "aie") poudre(p.x + 15, p.y + 15, 6, "#35d6ff", { r: 4 });
  if (nom === "ravageur") { poudre(p.x + 15, p.y + 15, 16, "#4a2f73", { v: 220, r: 8 }); poudre(p.x + 15, p.y + 15, 10, "#ff7a1a", { v: 260, r: 6 }); }
  if (nom === "parachute" && !sv.colisVu) { sv.colisVu = true; garde(); bulle("Un parachute ! Bleu : bonus. Rouge : piège. Jaune : surprise.", 4.5); }
  if (nom === "attrape") { bip(...(p.bon ? [520, 1200, .25, "square", .06] : [380, 90, .4, "sawtooth", .08])); poudre(p.x + 15, p.y + 15, 16, p.bon ? "#8cc4ff" : "#ff5a4f", { v: 220, r: 7, e: p.bon }); bulle(COLIS[p.k].dit, 2.8); if (p.k === "bombe") secousse = .5; }
  if (nom === "brise") { bip(900, 120, .3, "triangle", .12); poudre(px, py - 18, 22, "#bfe8ff", { v: 280, r: 6 }); secousse = .25; bulle("Ton bouclier t'a sauvé !", 1.8); }
  if (nom === "poursuite" && s.essais === 1) bulle("Un Ravageur te poursuit ! Retourne-toi et tire.", 2.5);
  if (nom === "ressort") poudre(p.x + 17, p.y, 6, "#fff", { v: 100 });
  if (nom === "chute") { poudre(px, py - 20, 22, look().habit, { v: 240, haut: 120, r: 7 }); secousse = .3; }
  if (nom === "retour") { frappe = null; hud(); musiqueDuMoment(); }
  if (nom === "mechant") { bip(90, 60, .6, "sawtooth", .12); bip(180, 90, .5, "square", .06, .2); secousse = .4; bulle(`${L.boss.nom} !`, 2.6); musiqueDuMoment(); }
  if (nom === "attaque") bip(240, 420, .12, "triangle", .06);
  if (nom === "magie") { bip(900, 300, .2, "sine", .06); poudre(p.x + p.w / 2, p.y + p.h / 2, 14, TEINTES[L.boss.teinte][2], { v: 200, r: 6 }); }
  if (nom === "cogne") { if (Math.random() < .5) bip(300 + Math.random() * 120, 160, .05, "square", .03); poudre(p.x + p.w * Math.random(), p.y + p.h * Math.random(), 2, "#fff", { v: 120, r: 3 }); }
  if (nom === "coup") { bip(500, 90, .3, "sawtooth", .1); poudre(px, py - 18, 14, "#e8342f", { v: 220, r: 6 }); secousse = .3; hud(); }
  if (nom === "rendu") { bip(700, 100, .7, "triangle", .12); poudre(p.x + p.w / 2, p.y + p.h / 2, 40, TEINTES[L.boss.teinte][0], { v: 340, r: 8 }); secousse = .5; bulle("Il se rend ! Touche-le pour le capturer.", 4); musiqueDuMoment(); }
  if (nom === "capture") { SON.gagne(); bulle("Capturé !", 1.8); for (const c of ["#ffd21f", "#e8342f", "#2f7de0", "#35a853"]) poudre(p.x + p.w / 2, p.y, 12, c, { v: 320, haut: 160, r: 9, e: 1 }); setTimeout(sauve, 1900); }
  if (nom === "attrape" && p.k === "coeur") hud();
  if (nom === "gagne") { for (let i = 0; i < 5; i++) poudre(L.fin + i * 20 - 40, L.finY - 120, 8, ["#ffd21f", "#e8342f", "#2f7de0", "#35a853", "#fff"][i], { v: 260, haut: 160, r: 9, e: i % 2 }); if (L.d.tresor) { poudre(L.fin + 26, L.finY - 50, 50, "#ffd21f", { v: 380, haut: 200, r: 10, e: 1 }); secousse = .5; } setTimeout(reussi, L.d.tresor ? 2600 : 1100); }
}

// ---- écrans
const etoiles = (l, c) => l.map(v => IC.et(v, c)).join("");
const compte = l => l.reduce((a, b) => a + b, 0);
function bulle(t, sec) { const b = $("bulle"); b.textContent = t; b.classList.remove("off"); clearTimeout(minuterie); minuterie = setTimeout(() => b.classList.add("off"), sec * 1000); }
let effVus = "";
function effets() { // les pastilles sous la barre du haut, avec le temps qui reste
  const l = s.bouclier ? ["bouclier"] : []; l.push(...Object.keys(s.eff)); const cle = l.join(), z = $("effets");
  if (cle !== effVus) { effVus = cle; z.innerHTML = l.map(e => `<div class="${COLIS[e].bon ? "bon" : "piege"}">${COLIS[e].nom}<i></i></div>`).join(""); }
  l.forEach((e, i) => { z.children[i].lastChild.style.width = (COLIS[e].duree ? s.eff[e] / COLIS[e].duree * 100 : 100) + "%"; });
}
function hud() { $("hNom").textContent = `${(pays ?? n) + 1}. ${L.d.nom}`; $("hEt").innerHTML = L.boss ? [1, 2, 3, 4, 5].map(i => IC.coeur(i <= s.coeurs)).join("") : etoiles(s.et); $("hEt").ariaLabel = L.boss ? `Cœurs : ${s.coeurs} sur 5` : "Étoiles"; $("hEssais").textContent = `Essai ${s.essais}`; }
function choisir(i) {
  n = i; pays = null; L = compile(NIVEAUX[n]); s = nouvelEtat(tresor() && sv.sup, 1 + Math.floor(Math.random() * 2e9)); musiqueDuMoment(); grains = []; camX = 0;
  $("menu").className = NIVEAUX[n].monde; $("cNom").textContent = NIVEAUX[n].nom; $("cTxt").textContent = NIVEAUX[n].astuce;
  document.querySelectorAll(".niv").forEach((b, j) => b.setAttribute("aria-pressed", j === n));
}
function menu() {
  vue = "menu"; $("menu").hidden = false; $("tour").hidden = true; $("hud").hidden = $("effets").hidden = $("tact").hidden = $("dlg").hidden = true; $("bulle").classList.add("off");
  $("mondes").innerHTML = MONDES.map(m => `<section style="--c:${TH[m.id].c};--f:${TH[m.id].f}"><h2>${m.nom}</h2><div>${NIVEAUX.map((l, i) => l.monde !== m.id ? "" : i < sv.ouverts
    ? `<button class="niv" data-i="${i}" aria-label="Niveau ${i + 1}, ${l.nom}">${i + 1}${sv.faits[i] ? `<i>${etoiles(sv.faits[i])}</i>` : ""}</button>`
    : `<button class="niv ferme" data-i="${i}" aria-disabled="true" aria-label="Niveau ${i + 1}, fermé">${IC.cle}</button>`).join("")}</div></section>`).join("");
  $("sup").hidden = !tresor(); $("sup").setAttribute("aria-pressed", sv.sup); $("sup").textContent = sv.sup ? "Pouvoirs activés" : "Pouvoirs coupés";
  $("oTour").classList.toggle("ferme", !tresor()); $("oTour").innerHTML = `${tresor() ? IC.monde : IC.cle}<span>Tour du monde</span><span>${tresor() ? `${sv.tour} / ${PAYS.length} pays` : "Trouve d'abord le trésor"}</span>`;
  choisir(Math.min(n, sv.ouverts - 1));
}
function entre() {
  reveil(); vue = "jeu"; Object.assign(k, { g: 0, d: 0, s: 0, f: 0 }); document.activeElement?.blur(); musiqueDuMoment();
  $("menu").hidden = $("dlg").hidden = $("tour").hidden = true; $("hud").hidden = $("effets").hidden = false; $("tact").hidden = !doigt; hud();
}
function lancerPays(i) { pays = choixPays = i; L = compile(niveauPays(i)); s = nouvelEtat(true, 1 + Math.floor(Math.random() * 2e9)); grains = []; camX = 0; frappe = null; entre(); bulle(i < 3 ? L.d.astuce : `Trouve ${L.boss.nom} !`, 4); }
function lancer(i) {
  choisir(i); entre();
  bulle(n === 0 && !doigt ? "Flèches pour courir, espace pour sauter, X pour tirer." : L.d.astuce, 4.5);
}
function dialogue(html, actions, classe = "") {
  $("boite").className = classe;
  $("boite").innerHTML = html + `<div class="rang">${actions.map(([t, , cl], i) => `<button class="${cl || "sec"}" id="act${i}">${t}</button>`).join("")}</div>`;
  $("dlg").hidden = false; actions.forEach(([, f], i) => { $("act" + i).onclick = f; }); $("act0").focus({ preventScroll: true });
}
const fermer = v => { $("dlg").hidden = true; vue = v; document.activeElement?.blur(); };
function pause() {
  if (vue !== "jeu" || s.gagne) return; vue = "pause"; Object.assign(k, { g: 0, d: 0, s: 0, f: 0 });
  dialogue(`<h2>Pause</h2><p>${L.d.astuce}</p>`, [["Continuer", () => fermer("jeu"), "go"], ["Recommencer", relance], ["Musique", () => musique(pause2)], pays === null ? ["Niveaux", menu] : ["Carte du monde", tour]]);
}
const pause2 = () => { vue = "jeu"; pause(); };
function reussi() {
  if (vue !== "jeu" || !s.gagne) return; vue = "fin";
  if (s.sup) return dialogue(`<h2>Trop facile !</h2><p>Avec tous les pouvoirs, les étoiles ne comptent pas.</p>`, [[n < NIVEAUX.length - 1 ? "Niveau suivant" : "Rejouer", () => lancer(Math.min(n + 1, NIVEAUX.length - 1)), "go"], ["Niveaux", menu]]);
  sv.faits[n] = (sv.faits[n] || [0, 0, 0]).map((v, i) => v | s.et[i]); sv.ouverts = Math.max(sv.ouverts, Math.min(NIVEAUX.length, n + 2)); garde();
  const fini = n === NIVEAUX.length - 1, total = Object.values(sv.faits).reduce((a, l) => a + compte(l), 0);
  if (fini) return dialogue(`<h2>Tu as le trésor !</h2><canvas class="vign" data-v="0" width="640" height="300"></canvas><p>Les Ravageurs ont perdu et le monde est sauvé. Tu as maintenant <b>tous les pouvoirs</b> : voler (garde le saut appuyé), triple tir et invincible.</p><p>Réussi à l'essai ${s.essais}. ${total} étoile${total > 1 ? "s" : ""} sur ${NIVEAUX.length * 3}.</p>`,
    [["Tour du monde", () => { sv.sup = true; garde(); tour(); }, "go"], ["Essayer mes pouvoirs", () => { sv.sup = true; garde(); lancer(0); }], ["Niveaux", menu]]);
  dialogue(`<h2>Niveau réussi !</h2><div class="grandes">${etoiles(s.et)}</div><p>${s.essais === 1 ? "Du premier coup !" : `Réussi à l'essai ${s.essais}.`} ${total} étoile${total > 1 ? "s" : ""} sur ${NIVEAUX.length * 3} en tout.</p>`,
    [["Niveau suivant", () => lancer(n + 1), "go"], ["Rejouer", () => lancer(n)], ["Niveaux", () => { n++; menu(); }]]);
}
// ---- tour du monde
const nomCourt = m => m.nom.split(" ")[0];
function dessineCarte() { // une seule fois : ensuite seules les classes changent
  if ($("tSvg").childElementCount) return;
  const cur = c => PAYS.findIndex(p => p.c === c);
  $("tSvg").innerHTML = `<path class="autre" d="${CARTE_AUTRES}"/>` + Object.entries(CARTE).map(([c, d]) => `<path data-i="${cur(c)}" d="${d}"/>`).join("") + PAYS.map((p, i) => `<circle data-i="${i}" cx="${p.x}" cy="${p.y}" r="${CARTE[p.c] ? 3 : 4.5}"/>`).join("") + `<circle id="tIci" r="12"/>`;
}
function tour() {
  pays = null; vue = "tour"; $("menu").hidden = $("hud").hidden = $("effets").hidden = $("tact").hidden = $("dlg").hidden = true; $("tour").hidden = false; $("bulle").classList.add("off");
  dessineCarte(); $("tNb").textContent = `${sv.tour} / ${PAYS.length} pays sauvés`; $("tBarre").style.width = sv.tour / PAYS.length * 100 + "%";
  for (const e of $("tSvg").querySelectorAll("[data-i]")) { const i = +e.dataset.i; e.classList.toggle("ok", i < sv.tour); e.classList.toggle("la", i === sv.tour); }
  voirPays(Math.min(PAYS.length - 1, sv.tour), true); musiqueDuMoment();
  if (!sv.tourVu) { sv.tourVu = true; garde(); dialogue(`<canvas class="vign" data-v="4" width="640" height="300"></canvas><h2>Le tour du monde</h2><p>Les Ravageurs ont envoyé un méchant dans chacun des ${PAYS.length} pays. Avec tes pouvoirs, vole jusqu'à lui et bats-le.</p><p>Quand il agite le drapeau blanc, <b>touche-le pour le capturer</b>. Ses attaques te coûtent un cœur : à zéro, tu recommences le pays.</p>`, [["C'est parti", () => { $("dlg").hidden = true; }, "go"]]); }
}
function voirPays(i, centre) {
  choixPays = i; const p = PAYS[i], m = mechant(i), ouvert = i <= sv.tour, pris = i < sv.tour;
  $("tDrap").src = adresseDrapeau(p.c); $("tNiv").textContent = `Niveau ${i + 1}`; $("tNom").textContent = p.n;
  $("tTxt").textContent = pris ? `${m.nom} est capturé.` : ouvert ? `${m.nom} t'attend.` : `Pays fermé. Il faut d'abord sauver : ${PAYS[sv.tour].n}.`; $("tJouer").textContent = pris ? "Rejouer" : ouvert ? "Jouer" : "Fermé"; $("tJouer").disabled = !ouvert; $("tAv").disabled = i === 0; $("tAp").disabled = i === PAYS.length - 1;
  const ici = $("tIci"); ici.setAttribute("cx", p.x); ici.setAttribute("cy", p.y); if (centre) centrer();
}
function centrer() { const z = $("tCarte"), v = $("tSvg"), p = PAYS[choixPays], e = v.clientWidth / 2000; z.scrollTo(p.x * e - z.clientWidth / 2, (p.y + 30) * e - z.clientHeight / 2); }
function sauve() {
  if (vue !== "jeu" || !s.gagne || pays === null) return; vue = "fin"; const i = pays, neuf = i === sv.tour; if (neuf) { sv.tour++; garde(); }
  const der = i === PAYS.length - 1, tout = sv.tour === PAYS.length;
  dialogue(`<h2>${tout && der ? "Le monde entier est sauvé !" : "Pays sauvé !"}</h2><div class="prise"><img id="pDrap" alt=""><canvas id="pMech" width="260" height="260"></canvas></div><p><b>${L.boss.nom}</b> est capturé.</p><p>${s.essais === 1 ? "Du premier coup !" : `Réussi à l'essai ${s.essais}.`} ${sv.tour} pays sauvé${sv.tour > 1 ? "s" : ""} sur ${PAYS.length}.</p>`,
    [der ? ["Voir l'album", album, "go"] : [`Suivant : ${PAYS[i + 1].n}`, () => lancerPays(i + 1), "go"], ["Rejouer", () => lancerPays(i)], ["Carte du monde", tour]]);
  $("pDrap").src = adresseDrapeau(PAYS[i].c);
}
function album() {
  vue = "tour"; const l = PAYS.slice(0, sv.tour);
  dialogue(`<h2>Mes méchants capturés</h2><p>${l.length ? `${l.length} sur ${PAYS.length}` : "Encore aucun. Le premier t'attend en Suisse !"}</p><div class="album">${l.map((p, i) => `<div><canvas width="168" height="168"></canvas><img alt="" data-c="${p.c}"><b>${nomCourt(mechant(i))}</b><span>${p.n}</span></div>`).join("")}</div>`, [["Fermer", tour, "go"]], "large albums");
  document.querySelectorAll(".album>div").forEach((e, i) => { portrait(e.firstChild, { ...mechant(i), i }, i, { rend: true, cage: true }); e.children[1].src = adresseDrapeau(PAYS[i].c); });
}
const zoome = f => { const z = Math.max(0, Math.min(3, zoom + f)); if (z === zoom) return; zoom = z; $("tSvg").style.width = [700, 1500, 2800, 4600][z] + "px"; centrer(); };
$("tRet").innerHTML = IC.retour; $("tPlus").innerHTML = IC.plus; $("tMoins").innerHTML = IC.moins; $("tAv").innerHTML = IC.g; $("tAp").innerHTML = IC.d;
$("oTour").onclick = () => { if (tresor()) tour(); else { $("cNom").textContent = "Tour du monde"; $("cTxt").textContent = "Réussis les 12 niveaux et prends le trésor pour partir."; } };
$("tRet").onclick = () => menu(); $("tPlus").onclick = () => zoome(1); $("tMoins").onclick = () => zoome(-1); $("tAv").onclick = () => voirPays(choixPays - 1, true); $("tAp").onclick = () => voirPays(choixPays + 1, true);
$("tJouer").onclick = () => lancerPays(choixPays); $("tAlbum").onclick = album; $("tSvg").onclick = e => { const i = e.target.dataset?.i; if (i !== undefined) voirPays(+i); };

function habiller() {
  vue = "heros"; const noms = { peau: "Peau", coif: "Coiffure", cheveux: "Couleur des cheveux", habit: "T-shirt", pant: "Pantalon", acc: "Accessoire" };
  const rang = p => `<div class="${PAL[p] ? "pal" : "mots"}"><b>${noms[p]}</b>${(PAL[p] || CHOIX[p]).map((c, i) => `<button ${PAL[p] ? `style="--c:${c}" aria-label="${noms[p]} ${i + 1}"` : ""} data-p="${p}" data-j="${i}" aria-pressed="${sv.look[p] === i}">${PAL[p] ? "" : c[1]}</button>`).join("")}</div>`;
  dialogue(`<h2>Ton héros</h2><canvas id="apercu" width="260" height="260"></canvas><div class="regl">${Object.keys(noms).map(rang).join("")}</div>`, [["C'est bon", () => fermer("menu"), "go"], ["Effacer la progression", effacer]], "large");
  document.querySelectorAll("[data-p]").forEach(b => { b.onclick = () => { sv.look[b.dataset.p] = +b.dataset.j; garde(); document.querySelectorAll(`[data-p=${b.dataset.p}]`).forEach(x => x.setAttribute("aria-pressed", x === b)); }; });
}
function musique(retour) {
  if (vue === "menu") vue = "musique";
  const liste = [["monde", "Une par monde"], ...Object.entries(MUSIQUES).map(([c, m]) => [c, m.nom]), ["aucune", "Sans musique"]];
  dialogue(`<h2>Musique</h2><p>Touche une musique pour l'écouter.</p><div class="liste">${liste.map(([c, nom]) => `<button data-m="${c}" aria-pressed="${sv.musique === c}">${nom}</button>`).join("")}</div>`, [["C'est bon", retour, "go"]]);
  document.querySelectorAll("[data-m]").forEach(b => { b.onclick = () => { sv.musique = b.dataset.m; garde(); reveil(); document.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x === b)); }; });
}
const HISTOIRE = [["Le trésor", "Au bout du parcours impossible est caché un trésor. Il donne le super pouvoir dont tous les super-héros rêvent : <b>avoir tous les pouvoirs</b>."],
  ["Les Ravageurs", "Ces méchants veulent le même pouvoir pour détruire le monde. Ils te poursuivent en volant et te lancent des boules de lave."],
  ["Ta mission", "Réussis les 12 niveaux avant eux. Tes boules d'énergie peuvent même éteindre leur lave. Attention : à chaque chute, le niveau recommence."],
  ["Les parachutes", "Des colis tombent du ciel. <b>Bleu</b> : un bonus. <b>Rouge</b> avec un crâne : un piège, évite-le ou tire dessus. <b>Jaune</b> : une surprise, bonne ou mauvaise."]];
function histoire(i, suite) {
  vue = "histoire"; const der = i === HISTOIRE.length - 1, fin = () => { sv.histoire = true; garde(); suite(); };
  dialogue(`<canvas class="vign" data-v="${i}" width="640" height="300"></canvas><h2>${HISTOIRE[i][0]}</h2><p>${HISTOIRE[i][1]}</p>`, [[der ? "C'est parti" : "Suite", der ? fin : () => histoire(i + 1, suite), "go"], ...(der ? [] : [["Passer", fin]])]);
}
const effacer = () => dialogue("<h2>Tout effacer ?</h2><p>Les niveaux ouverts, les étoiles et les pays sauvés seront perdus, sur tous tes appareils. Le héros reste le même.</p>", [["Non, garder", () => { fermer("menu"); }, "go"], ["Oui, effacer", () => { sv.epoque++; sv.ouverts = 1; sv.faits = {}; sv.sup = false; sv.tour = 0; sv.tourVu = false; n = choixPays = 0; garde(); menu(); }]]);

const outils = () => {
  $("outils").innerHTML = `<button class="ic" id="oHeros" aria-label="Changer le héros">${IC.heros}</button><button class="ic" id="oMus" aria-label="Choisir la musique">${IC.note}</button><button class="ic" id="oSon" aria-label="Bruitages" aria-pressed="${sv.son}">${sv.son ? IC.son : IC.muet}</button><button class="ic" id="oHist" aria-label="Lire l'histoire">${IC.livre}</button>${document.fullscreenEnabled ? `<button class="ic" id="oPlein" aria-label="Plein écran">${IC.plein}</button>` : ""}`;
  $("oHeros").onclick = habiller; $("oMus").onclick = () => musique(() => fermer("menu")); $("oHist").onclick = () => histoire(0, () => fermer("menu")); $("oSon").onclick = () => { sv.son = !sv.son; garde(); reveil(); outils(); SON.etoile(); };
  if ($("oPlein")) $("oPlein").onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else { await document.documentElement.requestFullscreen(); await screen.orientation?.lock?.("landscape"); } } catch {} };
};
$("mondes").onclick = e => { const b = e.target.closest(".niv"); if (!b) return; const i = +b.dataset.i; if (i < sv.ouverts) choisir(i); else { $("cNom").textContent = "Niveau fermé"; $("cTxt").textContent = `Réussis d'abord le niveau ${i}.`; } };
$("jouer").onclick = () => sv.histoire ? lancer(n) : histoire(0, () => lancer(n));
$("sup").onclick = () => { sv.sup = !sv.sup; garde(); menu(); }; $("pause").innerHTML = IC.pause; $("pause").onclick = pause;

// ---- commandes
const TOUCHES = { ArrowLeft: "g", KeyA: "g", ArrowRight: "d", KeyD: "d", ArrowUp: "s", Space: "s", KeyW: "s", KeyX: "f", KeyF: "f", ShiftLeft: "f", ShiftRight: "f" };
addEventListener("keydown", e => {
  if (vue === "jeu") { if (TOUCHES[e.code]) { k[TOUCHES[e.code]] = 1; e.preventDefault(); } if (e.code === "Escape" || e.code === "KeyP") pause(); }
  else if (vue === "pause" && e.code === "Escape") fermer("jeu");
});
addEventListener("keyup", e => { if (TOUCHES[e.code]) k[TOUCHES[e.code]] = 0; });
addEventListener("blur", () => { Object.assign(k, { g: 0, d: 0, s: 0, f: 0 }); pause(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) { pause(); ac?.suspend(); } else ac?.resume(); });
addEventListener("contextmenu", e => { if (vue === "jeu") e.preventDefault(); });
const pad = $("pad"), [pg, pd] = pad.children; pg.innerHTML = IC.g; pd.innerHTML = IC.d; $("bSaut").innerHTML = IC.saut; $("bTir").innerHTML = IC.tir;
const glisse = e => { if (e.type === "pointerdown") pad.setPointerCapture(e.pointerId); else if (!pad.hasPointerCapture(e.pointerId)) return; const r = pad.getBoundingClientRect(), d = e.clientX > r.x + r.width / 2; k.d = +d; k.g = +!d; pd.classList.toggle("on", d); pg.classList.toggle("on", !d); };
const lache = () => { k.g = k.d = 0; pg.classList.remove("on"); pd.classList.remove("on"); };
pad.onpointerdown = pad.onpointermove = glisse; pad.onpointerup = pad.onpointercancel = pad.onlostpointercapture = lache;
for (const [id, t] of [["bSaut", "s"], ["bTir", "f"]]) { const b = $(id), off = () => { k[t] = 0; b.classList.remove("on"); }; b.onpointerdown = e => { b.setPointerCapture(e.pointerId); k[t] = 1; b.classList.add("on"); }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = off; }

// ---- boucle
function image(ms) {
  requestAnimationFrame(image); const dt = Math.min(.05, (ms - avant) / 1000 || 0); avant = ms;
  if (vue === "jeu" || vue === "fin") { reste += dt; while (reste >= DT) { reste -= DT; pas(s, L, k, evenement); } } else if (vue !== "pause") s.t += dt;
  if (vue !== "pause") { grains = grains.filter(p => { p.v -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; return p.v > 0; }); secousse = Math.max(0, secousse - dt); if (frappe) frappe.t -= dt; }
  if (vue === "tour") { portrait($("tPort"), { ...mechant(choixPays), i: choixPays }, ms / 1000, choixPays < sv.tour ? { rend: true, cage: true } : { mystere: choixPays > sv.tour }); vignettes(ms); return; }
  const pm = $("pMech"); if (vue === "fin" && pm && L.boss) portrait(pm, L.boss, ms / 1000, { rend: true, cage: true });
  if (vue !== "menu") effets();
  const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!w || !h) return;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const enMenu = ["menu", "heros", "musique", "histoire"].includes(vue), chasse = s.pour.some(p => p && p.v > 0), carte = $("carte"), large = carte.clientWidth > w * .8;
  const ech = Math.min(h / (doigt && !enMenu ? H0 + 70 : H0), w / Math.max(430, 300 + .37 * w)), Hu = h / ech, marge = Math.max(0, Hu - H0);
  const sous = enMenu ? (large ? carte.offsetHeight / ech - 30 : 0) : doigt ? Math.min(marge, 150 / ech) : marge * .35;
  const haut = H0 + sous - Hu, W = w / ech, duel = s.boss ? Math.max(s.x - W + 90, Math.min(s.x - 90, (s.x + s.boss.x + L.boss.w / 2) / 2 - W / 2)) : 0, but = enMenu ? 0 : Math.max(0, Math.min(L.W - W, s.boss ? duel : s.x - W * (s.face > 0 && !chasse ? .36 : .5)));
  if (!s.mort || enMenu) camX += (but - camX) * (s.t < .1 || enMenu ? 1 : Math.min(1, dt * 6));
  const q = calme ? 0 : secousse * 14;
  cx.setTransform(ech * dpr, 0, 0, ech * dpr, (Math.random() - .5) * q * dpr, (-haut * ech + (Math.random() - .5) * q) * dpr);
  scene(cx, s, L, { W: W + 2, haut: haut - 10, bas: haut + Hu + 10, cam: camX }, { look: look(), grains, frappe, menu: enMenu });
  const ap = $("apercu"); if (vue === "heros" && ap) { g = ap.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 260, 260); g.setTransform(3.4, 0, 0, 3.4, 88, 112); ovale(13, 36, 20, 4, "#0002"); heros(0, 0, { t: s.t, vx: 200 }, look()); }
  vignettes(ms);
}
function vignettes(ms) { for (const v of document.querySelectorAll("#dlg:not([hidden]) .vign")) { g = v.getContext("2d"); g.setTransform(2, 0, 0, 2, 0, 0); vignette(+v.dataset.v, ms / 1000, look()); } }
const demarre = d => {
  outils(); n = Math.min(sv.ouverts - 1, d?.n ?? sv.ouverts - 1); menu();
  if (d?.vue === "tour") tour();
  if (d?.s && d.vue === "jeu") { if (d.pays != null) lancerPays(d.pays); else lancer(d.n); s = { ...s, ...d.s }; hud(); pause(); }
  connecte(); requestAnimationFrame(image);
};
window.claude?.hot?.snapshot?.(() => ({ vue: vue === "pause" ? "jeu" : vue, n, pays, s: { ...s, tirs: [] } }));
if (window.claude?.hot?.ready) window.claude.hot.ready(demarre); else demarre(window.claude?.hot?.data);
window.__jeu = { get s() { return s; }, get L() { return L; }, get vue() { return vue; }, k, lancer, lancerPays, tour, voirPays };
}
