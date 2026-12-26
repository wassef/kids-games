// Les zombies de lave et les loups de lave.
const LAVE=['#ff7a1e','#ffd45c','#4a3038'],BRAISE='*#ff7a1e';
Object.assign(snd,{loup(){tone(260,640,.35,'sawtooth',.06);tone(640,610,.5,'sawtooth',.06,.33);tone(610,280,.45,'sawtooth',.05,.82)},zombie(){tone(120,75,.6,'sawtooth',.08);tone(90,130,.4,'sawtooth',.05,.5)}});

/* ---------- Modèles (ils regardent vers +z) ---------- */
function loup(){const R='#a03a22',S='#6a2420',g=new THREE.Group(),c=noeud(g),m={g,c,jambes:[],bras:[],qs:[],haut:1.75};
 c.add(forme('luc',()=>[['s',R,[0,1.15,-.15],[.5,.52,.95]],['s',S,[0,1.25,.5],[.58,.62,.55]],...[[.42,1.25,.35,.5],[-.42,1.1,-.2,-.4],[.4,1.05,-.6,.3],[-.44,1.35,.5,.5]].map(([x,y,z,r])=>['b',BRAISE,[x,y,z],[.12,.4,.09],[r,0,0]]),...[0,1,2,3,4].map(i=>['k',i%2?'*#ffd45c':BRAISE,[0,1.85-i*.1,.62-i*.36],[.24,.72-i*.05,.24],[-.65,0,0]]),...[...Array(9)].map((_,i)=>{const a=(i-4)*.42;return['k',i%2?'*#ffd45c':BRAISE,[sin(a)*.62,1.42+cos(a)*.62,.62],[.17,.55,.17],[.25,0,-a]]}),['b',BRAISE,[0,1.05,1.04],[.13,.45,.08],[0,0,.35]]]));
 m.tete=noeud(c,0,1.68,.95);m.tete.add(forme('lut',()=>[['s',R,[0,0,0],[.43,.4,.44]],['s',S,[0,-.08,.48],[.24,.2,.42]],['p',NOIR,[0,.03,.88],[.09,.07,.07]],...D2.flatMap(q=>[['y',R,[q*.27,.48,-.06],[.17,.46,.12],[0,PI/4,-q*.2]],['y',BRAISE,[q*.265,.45,0],[.09,.28,.08],[0,PI/4,-q*.2]],['s','*#ffe04a',[q*.2,.1,.37],[.12,.09,.06],[0,0,q*.35]],['p',NOIR,[q*.19,.09,.42],[.035,.07,.03]],['k','#fffbe8',[q*.13,-.25,.72],[.045,.17,.045],[PI,0,0]],['k','#fffbe8',[q*.16,-.25,.5],[.04,.13,.04],[PI,0,0]]])]));
 m.gueule=noeud(m.tete,0,-.16,.18);m.gueule.add(forme('lug',()=>[['s',S,[0,-.08,.3],[.19,.09,.36]],['s',BRAISE,[0,-.02,.3],[.13,.05,.3]],...D2.map(q=>['k','#fffbe8',[q*.11,.05,.52],[.035,.12,.035]])]));
 for(const[x,z]of[[.32,.5],[-.32,.5],[.32,-.75],[-.32,-.75]]){const j=noeud(c,x,.95,z);j.add(forme('luj',()=>[['c',R,[0,-.35,0],[.13,.75,.14]],['s',S,[0,-.8,.08],[.17,.13,.24]],['b',BRAISE,[0,-.62,.12],[.16,.09,.08]]]));m.jambes.push(j)}
 let p=noeud(c,0,1.3,-1);for(let i=0;i<4;i++){p.add(forme('luq'+i,()=>[i<2?['s',R,[0,0,-.14],[.15,.15,.24]]:['s',i<3?BRAISE:'*#ffd45c',[0,0,-.14],[.2-(i-2)*.06,.2-(i-2)*.06,.26]]]));m.qs.push(p);p=noeud(p,0,.04,-.27)}return m}
// Un grand chef de meute et deux loups à côté de lui
function meute(){const m=loup();m.suite=D2.map(q=>{const l=loup();l.g.scale.setScalar(.62);l.g.position.set(q*1.5,0,-.5);m.g.add(l.g);return l});return m}
TETES.zombie=(a,b,f)=>[['s',f,[0,0,0],[.46,.45,.42]],['s','#3a2530',[0,.24,-.06],[.44,.27,.4]],...[[-.24,.5,.05,.35],[0,.58,0,0],[.22,.5,-.05,-.35]].map(([x,y,z,r])=>['k',x?BRAISE:'*#ffd45c',[x,y,z],[.13,.4,.13],[0,0,r]]),['b',BRAISE,[.27,.13,.33],[.06,.28,.06],[-.2,.5,.5]],['b',BRAISE,[-.33,-.14,.26],[.06,.24,.06],[0,-.6,-.6]],['s','*#ffe04a',[-.17,.04,.38],[.15,.16,.08]],['p',NOIR,[-.16,.02,.45],[.055,.07,.04]],['s','*#ffe04a',[.17,.03,.385],[.1,.1,.07]],['p',NOIR,[.17,.02,.445],[.04,.05,.035]],['b','#2a1218',[.02,-.21,.38],[.34,.13,.1]],...[-.1,.02,.13].map((x,i)=>['b','#fffbe8',[x,i%2?-.25:-.17,.43],[.07,.08,.04]])];
const zombie=()=>{const h=bonhomme('zombie',['#5d6f7d','#ff7a1e','#ffc93c','#7a5560','#33232c']);h.c.add(forme('zlave',()=>[['b',BRAISE,[-.14,.82,.27],[.09,.34,.08],[-.15,0,.5]],['b',BRAISE,[.17,.62,.28],[.08,.3,.08],[0,0,-.6]]]));return h};
function zombieGeant(){const h=zombie(),m={g:h.g,c:h.c,jambes:h.jambes,bras:[],qs:[],tete:h.tete,gueule:new THREE.Group(),haut:1.55};h.bras.forEach((b,i)=>b.rotation.set(-1.5+i*.25,0,D2[i]*.1));return m}
const flaque=()=>forme('flaque',()=>[['c','*#ff5a12',[0,.03,0],[1.25,.05,1.1]],['c',BRAISE,[.1,.05,0],[.95,.05,.8]],['c','*#ffd45c',[.05,.07,.05],[.5,.05,.42]]],{trait:0,ombre:0});

/* ---------- À pied ---------- */
const bond=(o,h)=>J.vy<-2&&!vole()&&J.y>h-1.2&&J.y<h+1&&Math.abs(J.x-o.x)<1.7&&Math.abs(J.d-o.d)<2&&(J.vy=13,J.sauts=1,detruit(o,60),dire(hero.g,'Boing !',.9),1);
const ZOMBIE={y:1.6,sol:1,b:[.8,1.5,.6],pv:4,mot:'Beurk, un zombie !',f:o=>{const g=new THREE.Group();o.z=zombie();o.z.g.scale.setScalar(1.75);o.z.g.position.y=-4;o.z.g.visible=false;o.fl=flaque();o.fl.scale.setScalar(.01);g.add(o.z.g,o.fl);o.on=false;return g},
 maj(o,dt){const dd=o.d-J.d;if(dd<40)o.sort=(o.sort||0)+dt*1.25;const u=o.sort||0;if(u&&!o.cri){o.cri=1;if(Math.random()<.6)snd.zombie();if(Math.random()<.4)dire(o.m,['Graaou !','Bonbooons…','Chaud, chaud !'][ent(0,2)],1.4,3.9)}o.fl.scale.setScalar(clamp(u*2.5,.01,1)*1.35*(u>1?Math.max(.01,1-(u-1)*.6):1));o.z.g.visible=u>.1;o.z.g.position.y=-3.7*(1-lisse((u-.2)/.8));o.on=u>.75;if(u>.2&&u<1&&Math.random()<dt*16)eclat(o.x,.3,-o.d,2,LAVE,5,.22);
  pose(o.z,'zombie',T+o.n);if(u>1&&dd>1){o.d-=1.7*dt;o.x=clamp(o.x+clamp(J.x-o.x,-1,1)*dt*pal([.4,.8,1.1]),-3.7,3.7);if(lv&&dd<26&&dd>13&&!o.jet&&(o.at=(o.at||0)+dt)>.5){o.jet=1;tirMechant(o.x,2.6,o.d-.6,'feu',15)}}o.m.position.x=o.x;if(o.on)bond(o,3.2)}};
const LOUP={y:1.35,sol:1,b:[.72,1.05,1.35],pv:4,mot:'Aïe, un loup de lave !',f:o=>{const g=new THREE.Group();o.l=loup();o.l.g.scale.setScalar(1.45);g.add(o.l.g);return g},
 maj(o,dt){const dd=o.d-J.d;if(dd<62&&!o.cri){o.cri=1;o.cx=o.x;if(!(o.n%2))snd.loup();if(o.n%3===0)dire(o.m,'Ahouuuu !',1.5,3.6)}if(dd<62&&dd>-6)o.d-=pal([5.5,7,8.5])*dt;if(dd<28&&!o.vise){o.vise=1;o.cx=J.x}if(o.cx!=null)o.x+=clamp(o.cx-o.x,-1,1)*dt*4.5;
  if(!o.bond&&dd<vitesse()*.62+3&&dd>2){o.bond=.001;tone(180,420,.18,'sawtooth',.06)}if(o.bond&&o.bond<1)o.bond=Math.min(1,o.bond+dt*1.5);const h=o.bond?1.7*sin(o.bond*PI):0;o.y=1.35+h;o.m.position.set(o.x,h,-o.d);animeMonstre(o.l,T+o.n,{open:o.bond&&o.bond<1?.9:.35,court:15});o.l.g.rotation.x=o.bond&&o.bond<1?-.5+o.bond:0;if(Math.random()<dt*9)eclat(o.x,1.2+h,-o.d-1,1,LAVE,2,.2);if(!o.bond||o.bond>=1)bond(o,2.7)}};
// Suites d'obstacles pour le chemin (r : première rangée)
const MOTIFS_LAVE={zombies(r){const l=QUIZ.mix([0,1,2]);for(let i=0;i<2+(lv>1?1:0);i++)met('zombie',voie(l[i]),ran(r+2)+i*7);ligne(voie(l[2]),ran(r+1),4);return 5+(lv>1?2:0)},loups(r){const c=ent(0,2);for(let i=0;i<2+(lv?1:0);i++)met('loup',voie((c+i)%3),ran(r+6)+i*11,{n:ent(0,20)*2+i});return 8+(lv?3:0)}};
let hordes=[];
function genHorde(r){const n=Math.ceil(LV[lv].vit*8.5/LONG);hordes.push(ran(r)-34);for(let k=0;k<n-1;k+=2){const l=QUIZ.mix([0,1,2]);met('zombie',voie(l[0]),ran(r+k));if(k%4===(lv?0:2)||lv>=2)met('zombie',voie(l[1]),ran(r+k)+2);met('bonbon',voie(l[2]),ran(r+k))}met('surprise',0,ran(r+n));return n+1}
function majHorde(){if(hordes.length&&J.d>hordes[0]&&!tu){hordes.shift();banniere('Les zombies de lave !',2.2);snd.zombie();tremble(.4);if(!dits.has('z')){dits.add('z');aide('Garde le doigt sur Tir, ou saute-leur sur la tête !',4.5)}}}
const MEUTE={f:meute,n:'La meute des loups de lave !',ko:'Kaï kaï kaï !',s:3.4,cri:()=>snd.loup()};

/* ---------- Sur les montagnes russes ---------- */
const surPiste=(f,k)=>o=>{const g=new THREE.Group(),m=f();o[k]=m;m.g.position.y=-.95;m.g.rotation.y=PI;g.add(m.g);return g};
Object.assign(RY,{loup:{f:surPiste(loup,'l'),h:.95,b:[1.2,1.5],pv:2,haut:1.35,mot:'Aïe, un loup de lave !',k:LAVE,maj(o,dt,ds){if(ds<85&&ds>-4)o.s-=6*dt;animeMonstre(o.l,T+o.n,{open:.5,court:15})}},
 zombie:{f:surPiste(zombie,'z'),h:.95,b:[1.15,1.2],pv:2,haut:1.5,mot:'Beurk, un zombie !',k:LAVE,maj(o,dt,ds){if(ds<60&&ds>-4)o.s-=1.5*dt;pose(o.z,'zombie',T+o.n)}}});
