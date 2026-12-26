// Sons et musique rock, fabriqués par le navigateur (repris du jeu en 2D).
let ac=null,mute=false;
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
function tone(f0,f1,d,type='sine',vol=.16,at=0){
 if(!ac||mute)return; const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.03);
}
function meow(p=1){
 if(!ac||mute)return; if(perso==='ninja'){tone(330*p,760*p,.12,'sawtooth',.1);tone(820*p,300*p,.26,'sawtooth',.12,.13);tone(2400,500,.2,'triangle',.05,.1);return}
 const t=ac.currentTime,o=ac.createOscillator(),b=ac.createBiquadFilter(),g=ac.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(430*p,t);o.frequency.linearRampToValueAtTime(760*p,t+.16);o.frequency.linearRampToValueAtTime(400*p,t+.55);
 b.type='bandpass';b.Q.value=3;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(2100,t+.2);b.frequency.linearRampToValueAtTime(800,t+.55);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.4,t+.07);g.gain.linearRampToValueAtTime(.0001,t+.58);
 o.connect(b).connect(g).connect(ac.destination);o.start(t);o.stop(t+.6);
}
const snd={fish:n=>tone(620+n*55,1000+n*70,.13,'triangle'),ring:()=>[0,1,2,3].forEach(i=>tone(520*1.26**i,560*1.26**i,.16,'triangle',.14,i*.06)),
 turbo:()=>{tone(180,1300,.7,'sawtooth',.09);meow(1.15)},hit:()=>{tone(210,50,.35,'square',.11);tone(900,300,.3,'triangle',.08,.05)},
 laugh:()=>[0,1,2].forEach(i=>tone(420-i*45,330-i*40,.12,'square',.05,i*.15)),beep:()=>tone(520,520,.18,'triangle'),
 rugit:()=>{tone(210,55,.9,'sawtooth',.15);tone(150,48,.95,'square',.07,.04)},ricaneA:()=>[0,1,2,3].forEach(i=>tone(260-i*26,170-i*20,.12,'sawtooth',.07,i*.13)),ricane:()=>[0,1,2,3,4,5].forEach(i=>tone(980-i*55,720-i*50,.1,'triangle',.13,i*.13)),coa:()=>[0,.22].forEach(d=>tone(150,260,.16,'sawtooth',.12,d)),
 vroum:()=>{tone(85,250,.35,'sawtooth',.1);tone(120,420,.5,'sawtooth',.08,.3)},grogne:()=>{tone(120,62,.5,'sawtooth',.13);tone(95,55,.45,'square',.05,.12)},clac:()=>{tone(900,130,.07,'square',.12);tone(240,90,.1,'triangle',.18,.02)},espace:()=>[0,1,2,3,4,5].forEach(i=>tone(330*1.189**(i*2),345*1.189**(i*2),.22,'sine',.1,i*.09)),
 win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,f,.24,'triangle',.17,i*.14)),lose:()=>[440,392,330].forEach((f,i)=>tone(f,f*.97,.3,'triangle',.13,i*.24))};

/* ---------- Musique rock (composée ici, jouée par le navigateur) ---------- */
const STEP=60/152/4, HZ=n=>82.41*2**(n/12);             // n = demi-tons au-dessus du mi grave
const CHORDS=[0,0,3,5,0,0,8,10], RIFF=[1,0,1,0,0,1,1,0,1,0,0,1,1,0,1,0];
const LEAD=[[0,24,3],[3,22,3],[6,19,2],[8,22,4],[12,24,4], [16,27,3],[19,24,3],[22,22,2],[24,19,8], [32,22,3],[35,24,3],[38,27,2],[40,29,4],[44,27,4], [48,24,3],[51,27,3],[54,24,2],[56,22,8],
 [64,24,2],[66,24,2],[68,27,2],[70,24,2],[72,22,4],[76,19,4], [80,15,3],[83,19,3],[86,22,2],[88,24,8], [96,20,3],[99,24,3],[102,27,2],[104,32,8], [112,22,3],[115,26,3],[118,29,2],[120,34,8]];
function rock(ctx){
 const out=ctx.createGain(),comp=ctx.createDynamicsCompressor(),dist=ctx.createWaveShaper(),lp=ctx.createBiquadFilter(),hp=ctx.createBiquadFilter(),gt=ctx.createGain();
 const cu=new Float32Array(1024);for(let i=0;i<1024;i++)cu[i]=Math.tanh((i/511.5-1)*7);dist.curve=cu;dist.oversample='2x';
 lp.type='lowpass';lp.frequency.value=3000;hp.type='highpass';hp.frequency.value=110;gt.gain.value=.2;
 dist.connect(hp).connect(lp).connect(gt).connect(comp);comp.connect(out);out.connect(ctx.destination);
 const nb=ctx.createBuffer(1,ctx.sampleRate*.3,ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const env=(t,v,l,to)=>{const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v,t+l*.6);g.gain.linearRampToValueAtTime(.0001,t+l);g.connect(to);return g};
 const osc=(ty,f,t,l,to,det=0)=>{const o=ctx.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);o.detune.value=det;o.connect(to);o.start(t);o.stop(t+l+.02);return o};
 const hiss=(t,l,v,fq,ty)=>{const b=ctx.createBufferSource(),q=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=nb;q.type=ty;q.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);b.connect(q).connect(g).connect(comp);b.start(t);b.stop(t+l)};
 return{out,play(n,t){
  const k=n%16,bar=Math.floor(n/16)%8,root=CHORDS[bar],solo=Math.floor(n/128)%2===1;
  if(k===0||k===6||k===8||(bar%2&&k===14)){const g=ctx.createGain();g.gain.setValueAtTime(.75,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);g.connect(comp);osc('sine',150,t,.2,g).frequency.exponentialRampToValueAtTime(42,t+.13)}
  if(k===4||k===12||(bar===7&&k>12)){hiss(t,.17,.42,1500,'highpass');const g=env(t,.22,.1,comp);osc('triangle',190,t,.1,g)}
  if(k%2===0)hiss(t,k%4===2?.09:.045,.13,7500,'highpass');
  if(n%128===0)hiss(t,.3,.3,5000,'highpass');
  if(k%2===0){const g=env(t,.26,STEP*1.8,comp);osc('triangle',HZ(root-12)*1,t,STEP*1.8,g);osc('sawtooth',HZ(root-12),t,STEP*1.8,env(t,.07,STEP*1.8,comp))}
  if(RIFF[k]){const l=STEP*(RIFF[(k+1)%16]?.9:1.8),g=env(t,.26,l,dist);for(const[u,e]of[[0,-6],[7,5],[12,3]])osc('sawtooth',HZ(root+u),t,l,g,e)}
  if(solo)for(const[a,u,l]of LEAD)if(a===n%128){const g=env(t,.085,l*STEP*.95,comp),o=osc('square',HZ(u),t,l*STEP,g),v=ctx.createOscillator(),h=ctx.createGain();v.frequency.value=6;h.gain.value=HZ(u)*.012;v.connect(h).connect(o.frequency);v.start(t);v.stop(t+l*STEP)}
 }}}
let band=null,beat=0,nextT=0;
const jam=()=>['pied','vol','boss','scene','end'].includes(mode)&&!paused&&!mute&&!document.hidden;
setInterval(()=>{
 if(!ac)return;const on=jam();if(!band){if(!on)return;band=rock(ac);band.out.gain.value=0}
 band.out.gain.setTargetAtTime(on?(mode==='end'?.17:.34):0,ac.currentTime,.06);
 if(!on)return;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
 while(nextT<ac.currentTime+.22){band.play(beat++,nextT);nextT+=STEP}
},50);

