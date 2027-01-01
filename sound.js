/* Every sound is worked out once when the page opens, then played one of two ways:
   'clip' : as an ordinary audio clip, like a music page. Best on iPhones, where live sound is often silenced. Used there by default.
   'live' : through the browser's sound engine. Quicker to start, and used everywhere else.
   The sound check screen lets a player swap between them, and the choice is remembered on that phone. */
{
const ls=NET.ls,RATE=44100;
const isApple=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let mute=!!ls('fq.mute'),way=['clip','live'].includes(ls('fq.way'))?ls('fq.way'):isApple?'clip':'live',problem='';

/* ---- making the sounds ---- */
const kit=(A,out)=>({
 note(f,t=0,d=.13,type='triangle',v=.3){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d)},
 slide(a,b,t,d,v=.3){const o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d)},
 splosh(t){const n=RATE*.7|0,b=A.createBuffer(1,n,RATE),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**2;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(320,t+.6);g.gain.value=.8;s.connect(f);f.connect(g);g.connect(out);s.start(t)},
 tone(f,t,d,type,v,slip=0,cut){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slip)o.frequency.linearRampToValueAtTime(f*slip,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.5,d*.2));g.gain.linearRampToValueAtTime(.0001,t+d);let n=o;if(cut){const q=A.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q);n=q}n.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}});
/* creepy music: a wobbling low drone, a heartbeat and a slow, slightly wrong music box, in a 16-second loop */
const creepy=s=>{const box=[880,932.3,1046.5,1244.5,1318.5,830.6];for(let bar=0;bar<4;bar++){const t=bar*4,low=[110,110,103.8,116.5][bar],L=bar<3?4.3:3.98;
  s.tone(low,t,L,'sawtooth',.13,1.01,700);s.tone(low*1.007,t,L,'sawtooth',.13,.99,700);s.tone(low*2*Math.SQRT2,t+.4,3.5,'triangle',.06,1.02);
  for(let b=0;b<4;b++){s.tone(150,t+b,.16,'triangle',.5,.6);s.tone(130,t+b+.24,.18,'triangle',.36,.6)}
  for(let i=0;i<4;i++)if(i===0||Math.random()<.75){const f=box[Math.random()*box.length|0],at=t+Math.min(2.8,i+(Math.random()<.3?.5:0));s.tone(f,at,1.1,'sine',.14,.985);s.tone(f*2.01,at,.5,'sine',.04)}
  if(bar%2)s.tone(620,t+2.2,1.7,'sine',.06,1.5)}};
const MAKE={yes:[.5,s=>{s.note(660);s.note(880,.1);s.note(1175,.2,.28)}],no:[.5,s=>{s.note(220,0,.2,'sawtooth');s.note(165,.16,.3,'sawtooth')}],tick:[.1,s=>s.note(620,0,.09)],go:[.4,s=>s.note(990,0,.38)],
 win:[.95,s=>[523,659,784,1047,784,1047].forEach((f,i)=>s.note(f,i*.13,.26))],tap:[.08,s=>s.note(480,0,.07)],up:[.65,s=>s.slide(240,520,.05,.55)],first:[.45,s=>{s.note(988,0,.15);s.note(1319,.1,.33)}],
 splash:[2.1,s=>{s.slide(1000,180,.1,.75);s.splosh(.85);s.splosh(1);[1.25,1.5,1.8].forEach((t,i)=>s.slide(190+i*40,360+i*50,t,.14,.25))}],creep:[16,creepy]};
const bufs={},urls={};
const wav=x=>{const n=x.length,b=new ArrayBuffer(44+n*2),v=new DataView(b),t=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');v.setUint32(4,36+n*2,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);t(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const LOUD={tick:.5,tap:.35,creep:.75};
const render=async k=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,[d,f]=MAKE[k],A=new O(1,Math.ceil(RATE*(d+.02)),RATE);f(kit(A,A.destination));
 const b=await new Promise((ok,no)=>{A.oncomplete=e=>ok(e.renderedBuffer);const p=A.startRendering();p?.then?.(ok,no)});const x=b.getChannelData(0);let m=.0001;for(const s of x)m=Math.max(m,Math.abs(s));const g=.92*(LOUD[k]||.85)/m;for(let i=0;i<x.length;i++)x[i]*=g;bufs[k]=b;urls[k]=wav(x)};
const ready=(async()=>{for(const k in MAKE)try{await render(k)}catch(e){problem='could not make '+k}})();

/* ---- way 1: ordinary clips. Each player has to be started once by a tap; after that it may play by itself ---- */
const quiet=wav(new Float32Array(2205)),pool=[],POOL=5;let loop=null,turn=0;
const maker=()=>{const a=new Audio();a.preload='auto';a.setAttribute('playsinline','');a.ok=false;return a};
const unlock=a=>{if(a.ok||a.busy)return;a.busy=true;a.src=quiet;const p=a.play();if(p?.then)p.then(()=>{a.ok=true;a.busy=false},()=>{a.busy=false});else{a.ok=true;a.busy=false}};
const clip=k=>{if(!urls[k])return;const free=pool.filter(a=>a.ok),a=free.find(a=>a.paused||a.ended)||free[turn++%(free.length||1)]||pool[0];if(!a)return;a.src=urls[k];a.play()?.then?.(()=>{problem='';a.ok=true},e=>{if(e?.name!=='AbortError'){a.ok=false;problem=e?.name||'blocked'}})};

/* ---- way 2: the live engine. Restarted only when it has really stopped ---- */
let ac,stale=false,born=0,seenAt=0,seenClock=0,eerie=null;
const start=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();born=performance.now();seenAt=0;stale=false;const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,RATE);s.connect(ac.destination);s.start(0);ac.resume?.()?.catch?.(()=>{})};
const live=(k,lp)=>{if(!ac||!bufs[k])return null;const go=()=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=bufs[k];s.loop=!!lp;s.connect(g);g.connect(ac.destination);s.start();return{s,g,A:ac}};try{if(ac.state==='running')return go();ac.resume().then(go).catch(()=>{})}catch(e){problem=e.name}return null};

/* ---- on every tap ---- */
const wake=()=>{if(mute)return;try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
 if(way==='clip'){while(pool.length<POOL)pool.push(maker());loop??=maker();pool.forEach(unlock);unlock(loop);return}
 try{const now=performance.now(),stuck=ac&&seenAt&&now-seenAt>500&&ac.currentTime-seenClock<(now-seenAt)/4000;if(!ac||(now-born>1000&&(stale||stuck||ac.state!=='running')))start();else if(ac.state!=='running')ac.resume?.()?.catch?.(()=>{});seenAt=now;seenClock=ac.currentTime}catch(e){problem=e.name}};
for(const k of['touchend','click','keydown'])document.addEventListener(k,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stale=true;creep(false)}else if(ac&&!mute)ac.resume?.()?.catch?.(()=>{})});
addEventListener('pageshow',e=>{if(e.persisted){stale=true;pool.forEach(a=>a.ok=false)}});

/* ---- what the game calls ---- */
const play=k=>{if(mute)return;if(!urls[k]){ready.then(()=>urls[k]&&play(k));return}way==='clip'?clip(k):live(k)};
let wants=false;
const creep=on=>{if(mute||document.hidden)on=false;if(on===wants&&(!on||way==='clip'||eerie?.A===ac))return;wants=on;
 if(eerie){try{const{s,g,A}=eerie,n=A.currentTime;g.gain.setValueAtTime(1,n);g.gain.linearRampToValueAtTime(0,n+.15);s.stop(n+.2)}catch{}eerie=null}
 if(loop&&loop.creeping){loop.pause();loop.creeping=false}
 if(!on)return;if(!urls.creep){wants=false;return}if(way==='clip'){if(!loop?.ok){wants=false;return}loop.src=urls.creep;loop.loop=true;loop.creeping=true;loop.play()?.catch?.(e=>{problem=e.name;loop.ok=false;loop.creeping=false;wants=false})}else if(!(eerie=live('creep',true)))wants=false};
window.SOUND={play,creep,ready,
 get mute(){return mute},set mute(v){mute=!!v;ls('fq.mute',mute);if(mute){creep(false);pool.forEach(a=>a.pause())}else wake()},
 get way(){return way},set way(v){creep(false);way=v;ls('fq.way',v);wake()},
 /* one line that says what is going on, for the sound check screen */
 info(){const v=navigator.userAgent.match(/OS (\d+[_.]\d+)/)||navigator.userAgent.match(/Android (\d+)/);return[v?(isApple?'iOS ':'Android ')+v[1].replace('_','.'):'computer',navigator.standalone||matchMedia('(display-mode:standalone)').matches?'home screen icon':'browser',way==='clip'?`clips ${pool.filter(a=>a.ok).length} of ${POOL} ready`:`live ${ac?ac.state:'not started'}`,Object.keys(urls).length+' sounds made',problem&&'problem: '+problem].filter(Boolean).join(', ')}};
}
