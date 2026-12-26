// Les 12 niveaux. Unité : la case (40 px). x va vers la droite, y monte depuis le bas (le sol est à y = 2).
// sol         [début, fin, hauteur=2]            terrain plein ; entre deux sols, c'est un trou
// blocs       [x, y, largeur, hauteur]           blocs solides
// caisses     [x, y, largeur, hauteur]           murs à casser en tirant (3 tirs)
// passerelles [x, y, largeur]                    planches traversables par dessous
// mobiles     [x, y, largeur, dx, dy, secondes]  plateformes qui font l'aller-retour
// fragiles    [x, y, largeur]                    s'effondrent une demi-seconde après l'atterrissage
// piques      [x, y, largeur]
// ennemis     [x1, x2, y, type, vies]            "m" marche, "v" vole, "g" gardien : il faut le battre pour ouvrir l'arrivée
//             gardien avec un 6e nombre : il lance une boule de lave toutes les n secondes
// poursuivants [x, vies, secondes]              un Ravageur arrive quand le héros passe x, le suit partout et lance de la lave ; plus « secondes » est petit, plus il fonce
// tresor      true : le coffre remplace le drapeau
// jets        [x, secondes, décalage 0-1, hauteur]  boules de feu qui sortent des trous
// ressorts    [x, y]    etoiles [x, y] (3 par niveau)    fin : x du drapeau
const MONDES = [
  { id: "nature", nom: "Nature" }, { id: "ville", nom: "Ville" }, { id: "volcan", nom: "Volcan" }, { id: "espace", nom: "Espace" },
];
const NIVEAUX = [
  // ---------- Nature
  { nom: "La clairière", monde: "nature", astuce: "Saute par-dessus les trous et tire sur les scarabées.",
    sol: [[0,14],[16,27],[29,38],[41,58]], blocs: [[20,2,2,1],[32,2,2,1],[34,2,2,2]], passerelles: [[8,4,3],[22,4.2,3]],
    ennemis: [[23,26.8,2,"m"],[43,47,2,"m"]], etoiles: [[9.5,5],[23.5,5.2],[35,5.2]], fin: 50 },
  { nom: "Les ronces", monde: "nature", astuce: "Casse les caisses en tirant. Un Ravageur te cherche !",
    sol: [[0,12],[15,29],[32,44],[47,72]], piques: [[7,2,1],[19,2,2],[36,2,1],[51,2,2]], caisses: [[22.5,2,1,4]],
    ennemis: [[25,28.6,2,"m"],[38,43,3.4,"v"],[55,60,2,"m"]], poursuivants: [[33,2,3.2]], etoiles: [[20,4.8],[30.5,5],[45.5,5]], fin: 64 },
  { nom: "Le grand arbre", monde: "nature", astuce: "Un gardien bloque l'arrivée. Tire-lui dessus de loin.",
    sol: [[0,12],[15,25],[33,44],[48,58],[60,70],[73,100]], passerelles: [[26,3.4,2],[29.5,4.6,2],[45,3.6,2],[52,4.2,3],[55.5,6.2,2.5]],
    piques: [[19,2,2],[38,2,2],[64,2,2]], caisses: [[50,2,1,2]],
    ennemis: [[21.5,24.8,2,"m"],[40.6,43.8,2,"m"],[78,86,2,"g",6]], poursuivants: [[34,2,3]], etoiles: [[30.5,6.6],[56.7,7.4],[65,4.8]], fin: 91 },

  // ---------- Ville
  { nom: "Les toits", monde: "ville", astuce: "Les ressorts t'envoient très haut.",
    sol: [[0,10],[12,20,3],[22,30,5],[33,40,3],[42,50,2],[52,58,4],[61,76,2]], ressorts: [[46.5,2]], passerelles: [[15,5.2,2.5],[48,7,2.5]],
    piques: [[26,5,1],[55,4,1]], ennemis: [[14,19.6,3,"m"],[34.6,39.6,3,"m"],[62,68,4,"v"]],
    poursuivants: [[23,3,2.8]], etoiles: [[16.2,6.2],[31.5,6.5],[49.3,8]], fin: 70 },
  { nom: "Sous la pluie", monde: "ville", astuce: "Les toits mouillés glissent : freine à l'avance.", glisse: true,
    sol: [[0,11],[18,28],[31,38,4],[45,54],[56,62,3],[69,86]], mobiles: [[11.6,2.6,2.6,3.6,0,4],[38.8,3.6,2.6,3.4,0,4],[62.8,3,2.6,3.4,0,4]],
    piques: [[23,2,1],[51,2,1]], caisses: [[47.5,2,1,4]], ennemis: [[33,37.6,4,"m"],[58,61.6,3,"m"],[71,76,3.6,"v"]],
    poursuivants: [[31.5,3,2.6]], etoiles: [[14.8,5.4],[34.5,7],[66,6]], fin: 80 },
  { nom: "La grande grue", monde: "ville", astuce: "Attends la plateforme avant de sauter.",
    sol: [[0,10],[12,20,3],[27,36,3],[39,47,5],[47,56],[64,72],[72,80,4],[83,110]],
    mobiles: [[20.6,3.4,2.4,3.6,0,3.8],[56.8,3,2.4,0,3,3.6],[60.4,3.4,2.4,0,2.4,3]], ressorts: [[33.4,3]], passerelles: [[34.8,8,2.2]],
    piques: [[31,3,1],[43,5,1],[68,2,1]], ennemis: [[14,19.6,3,"m"],[49.5,55,2,"m"],[74.5,79.6,4,"m"],[88,96,2,"g",8]],
    poursuivants: [[28,4,2.5],[64.5,3,2.5]], etoiles: [[35.8,9.2],[45.5,8],[61.6,8]], fin: 101 },

  // ---------- Château et volcan
  { nom: "Les remparts", monde: "volcan", astuce: "Passe juste après la boule de feu.",
    sol: [[0,10],[13,22],[25,33],[42,50],[53,74]], jets: [[11.5,2.4,0,5.5],[23.5,2.4,.4,5.5]], fragiles: [[34,2.8,1.9],[36.8,3.6,1.9],[39.6,2.8,1.9]],
    piques: [[17,2,1],[29,2,1],[45,2,1]], caisses: [[47.5,2,1,4]], ennemis: [[18.6,21.8,2,"m"],[55,60,2,"m"]],
    poursuivants: [[25.5,4,2.3]], etoiles: [[11.5,5.2],[37.7,6.4],[45.5,5]], fin: 66 },
  { nom: "Le donjon", monde: "volcan", astuce: "Ne reste jamais longtemps sur une dalle fissurée.",
    sol: [[0,9],[17,25],[25,31,4],[40,48],[50,56,4],[64,86]], mobiles: [[9.8,2.8,2.4,0,2.6,3.2],[13.4,3.2,2.4,0,2.4,2.6],[31.8,4,2.4,3.4,0,3.4]],
    fragiles: [[57,3.6,1.9],[60.4,3,1.9]], jets: [[38.8,2.6,.3,5]], piques: [[20,2,2],[28,4,1],[44,2,1],[53,4,1]], caisses: [[68,2,1,4]],
    ennemis: [[45.4,47.8,2,"m"],[70,75,3.6,"v"]], poursuivants: [[21,4,2.2],[50.5,4,2.2]], etoiles: [[14.5,8],[36.5,7],[58.2,6.6]], fin: 80 },
  { nom: "Le cœur du volcan", monde: "volcan", astuce: "Tous les pièges du volcan, et son gardien.",
    sol: [[0,10],[13,20],[23,30],[39,47],[47,52,4],[62,70],[80,88],[92,120]], jets: [[11.5,2.4,0,5.5],[21.5,2.4,.4,5.5],[90,2.2,0,5.5]],
    fragiles: [[31,2.8,1.9],[33.8,3.6,1.9],[36.6,2.8,1.9],[59.6,3.2,1.9],[77.6,3,1.9]], mobiles: [[53,4,2.4,3.5,0,3.6],[71,2.6,2.2,0,2.5,3],[74.5,3,2.2,0,2.5,2.6]],
    piques: [[16,2,1],[26,2,2],[44,2,1],[49,4,1],[84,2,1]], ennemis: [[64.5,69.6,2,"m"],[98,106,2,"g",10,3]],
    poursuivants: [[23.5,5,2],[62.5,4,2]], etoiles: [[34.7,6.4],[49.5,7],[75.6,8]], fin: 111 },

  // ---------- Espace : gravité plus faible, donc de très grands sauts
  { nom: "La lune", monde: "espace", gravite: .6, astuce: "Ici tu es léger : tes sauts vont bien plus loin.",
    sol: [[0,10],[15,23],[29,36,4],[42,50],[56,62,5],[67,84]], passerelles: [[24.5,6,2.5]], piques: [[18.5,2,2],[46,2,2]],
    ennemis: [[31,35.6,4,"m"],[58,61.6,5,"m"],[69,74,4,"v"]], poursuivants: [[16,5,1.9],[42.5,5,1.9]], etoiles: [[25.7,7.4],[39,8],[53,8]], fin: 77 },
  { nom: "Les astéroïdes", monde: "espace", gravite: .6, astuce: "Les astéroïdes fissurés cassent. Enchaîne les sauts.",
    sol: [[0,9],[30,38],[62,70],[78,100]], fragiles: [[12,3,2.2],[17,4.4,2.2],[22.5,3.4,2.2]], mobiles: [[40,3,2.6,4,0,4],[49,4,2.6,0,3.5,3.6],[55,3,2.6,3,0,3.4]],
    passerelles: [[73,4,2]], piques: [[32.5,2,1],[66,2,1]], caisses: [[36,2,1,7]], ennemis: [[80,85,2,"m"],[81,88,5,"v"]],
    poursuivants: [[30.5,6,1.8],[62.5,5,1.8]], etoiles: [[18,8],[50.3,10],[74,8]], fin: 92 },
  { nom: "La station", monde: "espace", gravite: .6, astuce: "Le trésor est au bout, derrière le chef des Ravageurs.",
    sol: [[0,10],[16,24],[24,30,5],[36,44],[66,74],[82,88,5],[94,130]], fragiles: [[46.5,3.5,2.2],[51.5,5,2.2],[56.5,4,2.2],[61.5,3,2.2]],
    mobiles: [[75,3,2.6,3.6,0,3.6]], jets: [[33,2.6,0,8]], passerelles: [[90,6,2]], piques: [[19.5,2,2],[39,2,2],[85,5,1]], caisses: [[42,2,1,7]],
    ennemis: [[26,29.6,5,"m"],[68.5,73.6,2,"m"],[100,110,2,"g",14,2]], poursuivants: [[16.5,5,1.7],[36.5,6,1.6],[67,7,1.5]], etoiles: [[27,9],[52.5,9],[91,9.4]], tresor: true, fin: 119 },
];
