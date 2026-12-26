// Musiques jouées par le navigateur, note par note. 8 mesures de 8 croches ; nombre = demi-tons au-dessus de la tonique, "." = silence.
const MUSIQUES = {
  aventure: { nom: "Aventure", bpm: 138, ton: 60, onde: "square", vol: .035, basse: [0, 7, 9, 5, 0, 7, 5, 7], pied: "x...x...", caisse: "..x...x.", cym: "xxxxxxxx",
    air: "0 . 4 7 . 4 7 . 11 . 7 . 2 . 4 . 9 . 12 . 9 7 4 . 5 . 9 . 7 . . . 0 . 4 7 . 4 7 . 14 . 11 . 7 . 11 . 12 . 9 . 5 . 9 . 7 . 11 . 12 . . ." },
  electro: { nom: "Électro", bpm: 128, ton: 57, onde: "sawtooth", vol: .028, basse: [0, 8, 10, 7, 0, 8, 10, 0], pied: "x.x.x.x.", caisse: "..x...x.", cym: ".x.x.x.x",
    air: "0 . 12 . 7 . 10 7 3 . 8 . 12 . 8 . 5 . 10 . 14 . 10 . 2 . 7 . 10 . 7 . 12 . 12 . 15 . 14 . 12 . 8 . 15 . 12 . 14 . 10 . 17 . 14 . 12 . 10 . 7 . . ." },
  heros: { nom: "Super-héros", bpm: 112, ton: 62, onde: "sawtooth", vol: .032, basse: [0, 8, 10, 7, 8, 3, 5, 0], pied: "x..xx...", caisse: "....x.xx", cym: "x...x...",
    air: "0 . . 0 7 . . . 8 . 7 . 5 . 3 . 5 . . 5 10 . . . 7 . . . . . 7 8 12 . . 12 10 . 8 . 7 . 8 . 10 . 7 . 8 . 5 . 3 . 2 . 0 . . . . . . ." },
  espace: { nom: "Calme spatial", bpm: 88, ton: 64, onde: "triangle", vol: .075, basse: [0, 0, 9, 9, 5, 5, 7, 7], pied: "x.......", caisse: "........", cym: "....x...",
    air: "0 . . 7 . . 11 . . . 14 . . . 11 . 9 . . 4 . . 12 . . . 11 . . . . . 5 . . 12 . . 16 . . . 14 . . . 12 . 11 . . 7 . . 14 . . . 11 . . . . ." },
  combat: { nom: "Combat", bpm: 152, ton: 57, onde: "square", vol: .03, basse: [0, 0, 3, 5, 0, 0, 8, 7], pied: "x.x.x.x.", caisse: "..x...xx", cym: "xxxxxxxx",
    air: "0 0 . 3 . 0 7 . 0 0 . 3 . 10 7 . 3 3 . 7 . 3 10 . 5 5 . 8 . 12 8 . 12 12 . 15 . 12 7 . 12 . 10 . 7 . 3 . 8 . 12 . 15 . 12 . 11 . 7 . 14 . 11 ." },
};
const PAR_MONDE = { nature: "aventure", ville: "electro", volcan: "heros", espace: "espace", plage: "aventure", desert: "heros", neige: "espace", montagne: "aventure", savane: "electro", campagne: "aventure" };
const orchestre = {
  ac: null, cle: null, i: 0, quand: 0, bus: null, bruit: null,
  branche(ac) { // appelé après un premier toucher : les navigateurs interdisent le son avant
    if (this.ac) return; this.ac = ac; const n = ac.sampleRate * .2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.bruit = b; setInterval(() => this.tour(), 60);
  },
  joue(cle) { if (cle === this.cle) return; this.cle = MUSIQUES[cle] ? cle : null; if (!this.ac) return; const t = this.ac.currentTime;
    if (this.bus) { this.bus.gain.setTargetAtTime(0, t, .05); const v = this.bus; setTimeout(() => v.disconnect(), 500); }
    this.bus = this.ac.createGain(); this.bus.connect(this.ac.destination); this.i = 0; this.quand = t + .1; },
  note(f, t, d, onde, v, f2) { const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = onde; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(this.bus); o.start(t); o.stop(t + d + .02); },
  frappe(t, d, v, haut) { const s = this.ac.createBufferSource(), g = this.ac.createGain(), f = this.ac.createBiquadFilter(); s.buffer = this.bruit; f.type = "highpass"; f.frequency.value = haut; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f).connect(g).connect(this.bus); s.start(t); s.stop(t + d); },
  tour() {
    const m = MUSIQUES[this.cle]; if (!m || !this.bus || this.ac.state !== "running") return;
    if (this.quand < this.ac.currentTime) this.quand = this.ac.currentTime + .05;
    const pas_ = 30 / m.bpm, air = m.air.split(" "), hz = n => 440 * 2 ** ((n - 69) / 12);
    while (this.quand < this.ac.currentTime + .25) {
      const i = this.i % air.length, q = i % 8, t = this.quand, b = m.basse[i >> 3];
      if (air[i] !== ".") { let l = 1; while (air[i + l] === "." && l < 4) l++; this.note(hz(m.ton + +air[i]), t, pas_ * l * .95, m.onde, m.vol); }
      if (q % 2 === 0) this.note(hz(m.ton - 24 + (b > 6 ? b - 12 : b) + (q === 6 ? 12 : 0)), t, pas_ * 1.6, "triangle", .11);
      if (m.pied[q] === "x") this.note(150, t, .14, "sine", .16, 45);
      if (m.caisse[q] === "x") this.frappe(t, .12, .06, 1500);
      if (m.cym[q] === "x") this.frappe(t, .04, .022, 7000);
      this.i++; this.quand += pas_;
    }
  },
};
