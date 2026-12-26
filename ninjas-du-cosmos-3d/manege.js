// Montagnes russes, trous noirs et tremblements de terre.

/* ---------- Montagnes russes : le tracé ---------- */
let rail=null;
// Chaque mètre de piste garde sa position et ses trois axes : devant (T), dessus (N), droite (B).
function tracer(){const P=[],F=[],N=[],B=[],zone=[],pos=V(0,7,0);let p=0,y=0,r=0;
 const seg=(n,{dp=0,dy=0,dr=0,dx=0,z='libre'}={})=>{for(let i=0;i<n;i++){const w=(1-cos(TAU*(i+.5)/n))/n;p+=dp*w;y+=dy*w;r+=dr*w;const a=clamp(dy*w*11,-.58,.58)+r,t=V(sin(y)*cos(p),sin(p),-cos(y)*cos(p)),n0=V(-sin(y)*sin(p),cos(p),cos(y)*sin(p)),b0=V().crossVectors(t,n0);
  P.push(pos.clone());F.push(t);N.push(n0.clone().multiplyScalar(cos(a)).addScaledVector(b0,sin(a)));B.push(b0.clone().multiplyScalar(cos(a)).addScaledVector(n0,-sin(a)));zone.push(z);pos.add(t).addScaledVector(b0,dx*w)}};
 const aller=(h,a,z)=>{const D=h-pos.y,n=18,q=Math.min(a,2*Math.asin(Math.min(1,Math.abs(D)/(2*n)))),s=Math.sign(D),k=Math.round((Math.abs(D)-2*n*sin(q/2))/sin(q));seg(n,{dp:s*q,z});if(k>0)seg(k,{z});seg(n,{dp:-s*q,z})};
 const BL={looping(){seg(8);if(calm){aller(18,.5);aller(7,.5)}else seg(104,{dp:TAU,dx:(Math.random()<.5?-1:1)*11,z:'looping'});seg(12)},
  virages(){const s=Math.random()<.5?-1:1;seg(28,{dy:s*.7});seg(50,{dy:-s*1.4});seg(28,{dy:s*.7})},
  bosses(){aller(20,.6);aller(7,.6);aller(17,.55);aller(7,.55)},
  vrille(){seg(8);if(calm)seg(40);else seg(58,{dr:(Math.random()<.5?-1:1)*TAU,z:'vrille'});r=0;seg(10)},
  sommet(){aller(34,.62,'monte');seg(20,{dy:.35,z:'monte'});seg(20,{dy:-.35,z:'monte'});aller(7,.95,'descente')}};
 seg(26,{z:'gare'});aller(42,.66,'monte');seg(8,{z:'monte'});aller(7,1,'descente');
 BL.looping();const m=['virages'];for(const k of QUIZ.mix(['bosses','vrille','sommet']))m.push(k);m.push('looping','virages');m.forEach(k=>BL[k]());rail.monstreS=0;seg(34,{z:'arrivee'});
 const X=[];P.forEach(q=>{const k=Math.floor(-q.z);while(X.length<=k)X.push(q.x)});Object.assign(rail,{P,F,N,B,zone,L:P.length,X})}
const railX=d=>rail.X[clamp(Math.round(d),0,rail.X.length-1)]||0;
const _t=V(),_n=V(),_b=V(),_m=new THREE.Matrix4();
function axes(s){const q=clamp(s,0,rail.L-1.01),k=Math.floor(q),u=q-k;_t.copy(rail.F[k]).lerp(rail.F[k+1],u).normalize();_n.copy(rail.N[k]).lerp(rail.N[k+1],u).normalize();_b.crossVectors(_t,_n);return[k,u]}
function railPt(s,x,h,o=V()){const[k,u]=axes(s);return o.copy(rail.P[k]).lerp(rail.P[k+1],u).addScaledVector(_b,x).addScaledVector(_n,h)}
function railQ(s,q){axes(s);_m.makeBasis(_b.clone().negate(),_n,_t);return q.setFromRotationMatrix(_m)}

/* ---------- La piste arc-en-ciel, les poteaux, les wagons ---------- */
const PISTE=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});let POTEAU=null;
function construire(){const{P,N,B,L}=rail,pts=[],col=[],k=new THREE.Color(),a=V(),pt=(i,x,h)=>{a.copy(P[i]).addScaledVector(B[i],x).addScaledVector(N[i],h);return[a.x,a.y,a.z]},quad=(i,x0,h0,x1,h1,c,l)=>{const A=pt(i,x0,h0),Q=pt(i,x1,h1),C=pt(i+1,x0,h0),E=pt(i+1,x1,h1);pts.push(...A,...Q,...C,...Q,...E,...C);k.set(c).multiplyScalar(l);for(let j=0;j<6;j++)col.push(k.r,k.g,k.b)};
 for(let i=0;i<L-1;i++){const l=Math.floor(i/3)%2?1:.8;for(let j=0;j<5;j++)quad(i,-3.2+j*1.28,0,-1.92+j*1.28,0,ARC[j],l);for(const q of D2){const m=Math.floor(i/6)%2?'#ffffff':'#ff5a6e';quad(i,q*3.2,.42,q*3.55,.42,m,1);quad(i,q*3.55,.42,q*3.55,-.3,m,.72);quad(i,q*3.2,.42,q*3.2,0,m,.85)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,PISTE);m.frustumCulled=false;rail.g.add(m);
 const bas=[-6.5,-46,-6,-6][monde];if(bas!==null){const l=[];for(let i=6;i<L;i+=11)if(N[i].y>.75&&rail.zone[i]!=='looping')for(const q of D2)l.push([i,q]);POTEAU=POTEAU||new THREE.MeshToonMaterial({color:'#f3ecff',gradientMap:degrade});const c=new THREE.InstancedMesh(GEO.c,POTEAU,l.length);c.frustumCulled=false;l.forEach(([i,q],n)=>{const o=pt(i,q*3,-.3);TUILE.position.set(o[0],(o[1]+bas)/2,o[2]);TUILE.rotation.set(0,0,0);TUILE.scale.set(.2,o[1]-bas,.2);TUILE.updateMatrix();c.setMatrixAt(n,TUILE.matrix)});rail.g.add(c);rail.pot=c}
 for(const s of[20,L-16]){const o=OBJ.porte();railPt(s,0,0,o.position);railQ(s,o.quaternion);rail.g.add(o)}}
const wagon=(k,l)=>forme('wagon'+k,()=>[['b',k,[0,.55,0],[1.75,.75,2]],['b','#3b2a44',[0,.94,-.1],[1.4,.04,1.45]],['s',k,[0,.55,1],[.87,.42,.6]],['e',l,[0,.72,1.62],[.3,.3,.3]],['b',l,[0,.95,-.95],[1.8,.75,.22]],['b',l,[.85,.95,0],[.14,.16,2]],['b',l,[-.85,.95,0],[.14,.16,2]],...D2.flatMap(q=>[-.65,.65].map(z=>['c','#4a4552',[q*.88,.26,z],[.27,.2,.27],[0,0,PI/2]])),...D2.map(q=>['k','*#ffb02e',[q*.5,.5,-1.35],[.2,.7,.2],[-PI/2,0,0]])]);

/* ---------- Ce qu'on trouve sur la piste ---------- */
const RY={bonbon:{f:o=>(o.n%3===2?OBJ.donut:OBJ.bonbon)(o.n),h:.95,p:1.45,prend(){croque()}},
 etoile:{f:()=>OBJ.etoile(),h:3,p:1.7,prend(o){av.et++;av.points+=100;snd.ring();gain(100,...o.m.position);eclat(...o.m.position,20,['#ffd93b','#fff'],8)}},
 coeur:{f:()=>OBJ.coeur(),h:1.2,p:1.6,prend(){TY.coeur.prend()}},surprise:{f:()=>OBJ.surprise(),h:1.2,p:1.8,s:.85,prend(o){eclat(...o.m.position,24,ARC,9);surprise()}},
 caisse:{f:()=>OBJ.caisse(),h:.75,s:.64,b:[1.35,1.35],pv:2,haut:1.15,mot:'Boum, la caisse !',k:['#d08a45','#a5632b','#ffd93b']},
 barriere:{f:()=>OBJ.barriere(),h:.5,s:.74,b:[9,.9],haut:.75,mot:'Aïe, la barrière !',k:['#e5322d','#fff']},
 chute:{f:()=>{const c=MONDES[monde].chute;return c==='lave'?OBJ.rocher(2):OBJ[c]()},h:.95,b:[1.35,1.25],pv:2,haut:1.3,mot:'Aïe, sur la tête !',k:['#ff7a2e','#ffd45c','#59c94f']},
 turbo:{f:()=>forme('turbo',()=>[0,1,2].flatMap(i=>D2.map(q=>['b','*#ffffff',[q*.42,.06,-1+i*1],[1.1,.06,.36],[0,q*.7,0]])),{trait:0,ombre:0}),h:.06,plat:1}};
const metR=(t,x,s,o={})=>rail.plan.push({t,x,s,n:ent(0,99),...o});
function garnir(){const{zone,L}=rail,E=pal([40,34,29]),V3=[-2.1,0,2.1];rail.plan=[];let s=30,l=[],av0='',et=0;const cand=(x,a,n,h)=>{for(let i=0;i<n;i++)metR('bonbon',typeof x==='function'?x(i):x,a+i*3.4,h?{h:h(i/(n-1))}:{})};
 while(s<L-46){if(zone[s]!=='libre'||zone[Math.min(L-1,s+22)]!=='libre'){if(zone[s]==='descente'&&zone[s-5]!=='descente')metR('turbo',0,s+6);metR('bonbon',sin(s*.09)*2,s);s+=4;continue}
  if(!l.length)l=QUIZ.mix(['deux','mur','barriere','chute','barriere','zigzag','turbo','loups','zombies','loups']);let k=l.pop();if(k===av0)k=l.pop()||'deux';av0=k;const c=ent(0,2);
  if(k==='deux'){V3.forEach((x,i)=>i!==c&&metR('caisse',x,s+12));cand(V3[c],s+4,6)}
  if(k==='mur'){V3.forEach(x=>metR('caisse',x,s+16));cand(0,s,3)}
  if(k==='barriere'){metR('barriere',0,s+14);cand(0,s+7.5,5,u=>.95+2*sin(u*PI));if(et<2&&s>L*(.3+et*.35)){et++;metR('etoile',0,s+14,{h:3.6})}}
  if(k==='chute')for(let i=0;i<Math.min(4,2+lv);i++)metR('chute',V3[(c+i)%3],s+10+i*12);
  if(k==='zigzag')for(let i=0;i<3;i++){metR('caisse',V3[(c+i)%3],s+8+i*13);metR('bonbon',V3[(c+i+1)%3],s+8+i*13)}
  if(k==='loups')for(let i=0;i<2+(lv>1?1:0);i++)metR('loup',V3[(c+i)%3],s+22+i*9);
  if(k==='zombies'){V3.forEach((x,i)=>i!==c&&metR('zombie',x,s+14+i*2));cand(V3[c],s+4,6)}
  if(k==='turbo'){metR('turbo',V3[c],s+6);cand(V3[c],s+10,5)}
  if(Math.random()<.35)metR(Math.random()<.45?'coeur':'surprise',V3[ent(0,2)],s+E-6);s+=E}
 while(et<2){et++;metR('etoile',V3[ent(0,2)],Math.round(L*(.42+et*.2)),{h:2.4})}rail.plan.sort((a,b)=>a.s-b.s)}
function casserR(o,pts){o.fin=1;const p=o.m.position;if(pts){av.points+=pts;gain(pts,p.x,p.y+1,p.z)}eclat(p.x,p.y,p.z,22,RY[o.t].k||['#ffd93b','#fff'],10,.4);tone(300,60,.3,'square',.1)}

/* ---------- Jouer sur les rails ---------- */
function startRails(){neuf('rails');rail={plan:[],objs:[],g:new THREE.Group(),amis:[]};scene.add(rail.g);tracer();construire();garnir();decG++;fin=rail.L-18;J.d=4;J.v=9;J.x=J.tx=0;J.zone='';
 rail.w=wagon('#e5322d','#ffc93c');rail.g.add(rail.w);sv.libres.forEach((q,i)=>{if(!q||rail.amis.length>2)return;const w=wagon(['#2fa36b','#ff6fa5','#3f8ff0','#a98be0'][i],'#fff8e8'),a=AMIS3D[i]();a.g.scale.setScalar(.72);a.g.position.y=.3;w.add(a.g);rail.g.add(w);rail.amis.push({w,a})});
 const i=rail.zone.findIndex((z,k)=>z==='libre'&&k>rail.L*.3),S=SUITE[monde],m=S.f(),e=S.s*2.1,c=V();m.g.scale.setScalar(e);railPt(i+34,0,0,c);const q=rail.F[i+34].x>0?1:-1;c.x+=q*20;c.y=m.vole||monde===1?c.y-m.haut*e*.72:-6.5;m.g.position.copy(c);rail.g.add(m.g);rail.mo={m,S,s:i+34,dit:0};
 banniere('Montagnes russes !',2.4);if(!dits.has('r')){dits.add('r');aide('Penche-toi avec ton doigt et saute par-dessus les barrières !',6)}snd.beep()}
function finRails(){if(!rail)return;scene.remove(rail.g);rail.g.children.forEach(o=>{if(o.isMesh)o.geometry.dispose();if(o.isInstancedMesh)o.dispose()});rail.objs.forEach(o=>{scene.remove(o.m);if(o.r)scene.remove(o.r)});rail=null;decG++;if(cam.fov!==(W/H<1?78:62)){cam.fov=W/H<1?78:62;cam.updateProjectionMatrix()}}
const CRIS={looping:'Youhouuu, looping !',vrille:'Ça tourne !',descente:'Accroche-toi !',monte:'On monte…'};
function majRails(dt){if(commun(dt))return;if(doigt)J.tx=(doigt.x/W-.5)*9.5;J.tx=clamp(J.tx+(K.d-K.g)*dt*11,-2.4,2.4);if(K.s&&!J.dernS)sauter();J.dernS=K.s;
 const i=clamp(Math.floor(J.d),0,rail.L-2),z=rail.zone[i],b=pal([18,21,23]);J.v+=(-rail.F[i].y*(z==='looping'?9:22)+(b-J.v)*.5+(J.boost>0?16:0))*dt;J.v=clamp(J.v,z==='gare'?8:z==='monte'?15:z==='looping'?25:14,pal([33,36,39]));if(J.fini)J.v=5;J.d+=J.v*dt;
 if(z!==J.zone){J.zone=z;const c=CRIS[z];if(c){banniere(c,1.3);if(z!=='monte')snd.turbo()}}if(z==='monte'&&(J.clic=(J.clic||0)-dt)<0){J.clic=.16;tone(900,500,.03,'square',.02)}
 const ax=J.x;J.x+=clamp((J.tx-J.x)*Math.min(1,dt*10),-dt*15,dt*15);J.vx=(J.x-ax)/dt;J.vy-=36*dt;J.y+=J.vy*dt;if(J.y<=0){if(!J.sol&&J.vy<-9){tone(140,60,.12,'triangle',.12);const p=rail.w.position;eclat(p.x,p.y,p.z,8,['#ffd93b','#fff'],5,.18)}J.y=0;J.vy=0;J.sol=true;J.sauts=0}
 const h=hero.g,w=rail.w,g=grand();railPt(J.d,J.x,J.y,w.position);railQ(J.d,w.quaternion);w.rotateZ(clamp(J.vx*.03,-.35,.35));w.scale.setScalar(g);h.scale.setScalar(1.05*g);h.quaternion.copy(w.quaternion);h.position.copy(w.position).addScaledVector(_n,.42*g);pose(hero,'wagon',T,rail.F[i].y<-.25||z==='looping'?1:0);bras();
 rail.amis.forEach(({w,a},k)=>{const s=Math.max(0,J.d-2.75*(k+1));railPt(s,J.x*(1-.12*(k+1)),J.y*(.6-.2*k),w.position);railQ(s,w.quaternion);w.visible=s>.5;pose(a,'wagon',T+k,1)});
 if(J.v>24&&!calm&&Math.random()<dt*26){const p=railPt(J.d+16,rnd(-6,6),rnd(1,7));eclat(p.x,p.y,p.z,1,['#fff'],1,.16)}
 pistolet(dt);objetsRails(dt);monstreRails(dt);bulleH.visible=false;if(mode==='rails'&&J.d>fin){flash(1);etapeFinie()}}
function objetsRails(dt){while(rail.plan.length&&rail.plan[0].s<J.d+105){const q=rail.plan.shift(),t=RY[q.t],o={h:t.h,...q,pv:t.pv||0};o.m=t.f(o);if(t.s)o.m.scale.setScalar(t.s);railPt(o.s,o.x,o.h,o.m.position);railQ(o.s,o.m.quaternion);o.q=o.m.quaternion.clone();scene.add(o.m);if(o.t==='chute'){o.r=new THREE.Mesh(ombreG,rondM('#c40000',.55));railPt(o.s,o.x,.05,o.r.position);o.r.quaternion.copy(o.q);o.r.scale.setScalar(1.4);scene.add(o.r)}rail.objs.push(o)}
 const e=grand();for(const o of rail.objs){const t=RY[o.t],ds=o.s-J.d;if(ds<-9){o.fin=1;continue}if(t.maj){t.maj(o,dt,ds);railPt(o.s,o.x,o.h,o.m.position);railQ(o.s,o.m.quaternion)}
  if(o.t==='chute'){const v=o.h+Math.max(0,ds-15)*.42;railPt(o.s,o.x,v,o.m.position);if(ds>15)o.m.rotateX(dt*3);else if(!o.pose){o.pose=1;tone(120,40,.2,'triangle',.12)}o.r.material.opacity=.4+.25*sin(T*16)}
  else if(t.prend){o.m.quaternion.copy(o.q);o.m.rotateY(T*2.4+o.n)}
  if(t.prend){if(Math.abs(ds)<1.7&&Math.hypot(o.x-J.x,o.h-J.y-.95)<t.p+(e-1)){o.fin=1;t.prend(o)}}
  else if(t.plat){if(!o.vu&&Math.abs(ds)<1.6&&Math.abs(o.x-J.x)<1.5&&J.y<1){o.vu=1;J.boost=Math.max(J.boost,.8);snd.turbo();eclat(...o.m.position,12,['#ffd93b','#fff'],8)}}
  else if(!J.fini&&Math.abs(ds)<t.b[1]&&Math.abs(o.x-J.x)<t.b[0]&&J.y<t.haut){if(J.geant>0)casserR(o,40);else if(blesser(t.mot))casserR(o,0)}}
 rail.objs=rail.objs.filter(o=>{if(o.fin){scene.remove(o.m);if(o.r)scene.remove(o.r)}return!o.fin})}
function monstreRails(dt){const o=rail.mo,p=hero.g.position,g=o.m.g,dd=o.s-J.d;g.visible=dd<130&&dd>-30;if(!g.visible)return;g.rotation.y=Math.atan2(p.x-g.position.x,p.z-g.position.z);const pres=dd<52;animeMonstre(o.m,T,{open:pres?.6+.4*sin(T*9):.2});if(pres&&!o.dit){o.dit=1;banniere(o.S.n,1.8);o.S.cri();tremble(.5);dire(g,'Je te vois !',2,o.m.haut*o.S.s*2.1+4)}}
function cameraRails(P){const e=1+(grand()-1)*.4,f=(W/H<1?78:62)+(calm?0:clamp((J.v-20)*.8,0,12));if(Math.abs(cam.fov-f)>.05){cam.fov+=(f-cam.fov)*.12;cam.updateProjectionMatrix()}
 // plus la piste se courbe, plus on regarde près du wagon
 const s=secousse*1.3;axes(Math.max(0,J.d-6));const n0=_n.clone();axes(J.d+5);const c=1-n0.dot(_n);rail.reg=(rail.reg??0)+(clamp(c*1.5,0,1)-(rail.reg??0))*.15;const z=rail.zone[Math.floor(clamp(J.d,0,rail.L-1))],u=rail.reg,ht=(rail.amis.length?6:5.1)*e+J.y*.3;
 const a=railPt(J.d-7.8*e*(1-u*.12),0,0,V());axes(J.d-(z==='vrille'?0:2.6));a.addScaledVector(_n,ht*(1-u*.12)).addScaledVector(_b,J.x*.5);const up=_n.clone();const b=railPt(J.d+9-7*u,J.x*.5,1.2+J.y*.25+u*.8,V());if(z==='vrille'){railPt(J.d+7,0,0,b);b.addScaledVector(up,1.6)}if(J.d<9)a.addScaledVector(rail.F[0],J.d-7.8*e);
 cam.up.copy(up);cam.position.copy(a);cam.position.x+=sin(T*61)*s*.5;cam.position.y+=sin(T*73)*s*.4;cam.lookAt(b);cam.up.set(0,1,0);
 railPt(J.d,J.x,.05,ombreH.position);railQ(J.d,ombreH.quaternion);ombreH.scale.setScalar(1.1);ombreH.visible=J.y>.25}

/* ---------- Trous noirs ---------- */
let SPIR=null;const spirale=()=>SPIR||(SPIR=(()=>{const k=document.createElement('canvas');k.width=k.height=256;const c=k.getContext('2d');c.translate(128,128);const cols=['#ff9a3c','#ff5fa8','#8e6bff','#5cd6ff','#ffd45c'];for(let a=0;a<5;a++)for(let i=0;i<90;i++){const u=i/90,r=34+u*90,t=a/5*TAU+u*3.6;c.globalAlpha=(1-u)*.5;c.fillStyle=cols[a];c.beginPath();c.arc(cos(t)*r,sin(t)*r,3+10*(1-u)+u*7,0,TAU);c.fill()}const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false})})());
const DISQUE=new THREE.CircleGeometry(8,40);
const TROUNOIR={y:6,f:()=>{const g=new THREE.Group(),d=new THREE.Mesh(DISQUE,spirale()),r=forme('noirr',()=>[...Array(9)].map((_,i)=>['r',i%2?'#8d8a99':'#6a6488',[cos(i*.698)*(4.6+i%3),sin(i*.698)*(4.6+i%3),.3],.28+(i%3)*.12]));g.add(d,r,forme('noirb',()=>[['s','*#05020c',[0,0,0],2.2],['t','*#ffe0a0',[0,0,0],[2.35,2.35,.5]]],{ombre:0}));g.userData={d,r};return g},
 maj(o,dt){const u=o.m.userData,dd=o.d-J.d;u.d.rotation.z-=dt*2.4;u.r.rotation.z-=dt*1.6;if(dd<62&&!o.dit){o.dit=1;banniere('Un trou noir !',2);aide('Il t’aspire ! Vole loin du milieu !',4);tone(160,40,1.4,'sawtooth',.07)}
  if(dd<48&&dd>-1.5&&!J.fini&&!tu){const dx=o.x-J.x,dy=o.y-J.y,q=Math.hypot(dx,dy)||1,f=pal([10,14,17])*lisse(1-dd/48)*clamp(1.45-q/13,.4,1.2);J.x+=dx/q*Math.min(q,f*dt);J.y+=dy/q*Math.min(q,f*dt);if(Math.random()<dt*14)eclat(o.x+dx*-.7,o.y+dy*-.7,-o.d+dd*.6,1,['#c9a4ff','#ffd45c'],2,.2);
   if(Math.abs(dd)<2.4&&q<2.7&&!o.mal&&blesser('Gloups, avalé !')){o.mal=1;J.vrille=1.2;flash(.7);tone(500,50,.7,'sawtooth',.12)}}
  if(dd<-1.5&&!o.ok){o.ok=1;if(!o.mal){av.points+=100;gain(100,J.x,J.y+1,-J.d);dire(hero.g,'Ouf, échappé !',1.3)}}}};
const metNoir=d=>{const x=rnd(-3.5,3.5);met('noir',x,d,{y:6});for(let i=0;i<8;i++)met('bonbon',clamp(x+cos(i*.785)*5.2,-8.5,8.5),d-3+(i%2),{y:clamp(6+sin(i*.785)*4.4,2,10.6)})};

/* ---------- Tremblements de terre ---------- */
let seisme=null,quakes=[];const casse=new Map();
function finSeisme(){seisme=null;quakes=[];casse.clear()}
function majSeisme(dt){for(const[k,c]of casse){c.t+=dt;if(c.t>=1&&!c.f){c.f=1;const r=Math.floor(k/3),q=k%3;trous.set(r,(trous.get(r)||0)|1<<q);eclat((q-1)*3,0,-(r+.5)*4,7,MONDES[monde].dalle,6,.4);tone(110,35,.22,'triangle',.13)}if(c.t>2.6)casse.delete(k)}
 if(!seisme){if(!quakes.length||J.d<quakes[0]||poursuite||tu||J.arret)return;const q=quakes.shift();if(J.d>q+30)return;seisme={t:0,sur:ent(0,2),a:.5,b:1.2};banniere('Tremblement de terre !',2.4);aide('Suis les bonbons, le sol tombe !',4);for(let i=0;i<20;i++)met('bonbon',(seisme.sur-1)*3,J.d+13+i*3);plan.sort((a,b)=>a.d-b.d);return}
 const s=seisme;s.t+=dt;if(s.t>6.4){seisme=null;dire(hero.g,'Ouf, ça s’arrête !',1.4);av.points+=100;return}tremble(.16);if((s.son=(s.son||0)-dt)<0){s.son=.22;tone(rnd(38,58),28,.32,'sawtooth',.09)}if(Math.random()<dt*7)eclat(rnd(-4,4),.2,-J.d-rnd(3,26),3,MONDES[monde].dalle,5,.25);if(s.t>5)return;
 const libre=r=>!(trous.get(r)||0)&&!casse.has(r*3)&&!casse.has(r*3+1)&&!casse.has(r*3+2),cote=()=>(s.sur+ent(1,2))%3;
 if((s.a-=dt)<0){s.a=pal([.55,.4,.3]);const r=Math.floor((J.d+rnd(17,40))/4);if(libre(r)){const c=cote();casse.set(r*3+c,{t:0});if(lv>=2&&Math.random()<.6)casse.set(r*3+(3-s.sur-c),{t:-.2})}}
 if((s.b-=dt)<0){s.b=pal([1.7,1.3,1]);const d=J.d+vitesse()*2.6;naitre({t:'geyser',x:(cote()-1)*2.9,d,n:ent(0,99)})}}
