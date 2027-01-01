/* Screens and play. Every screen is a function that fills #app; the parts marked [data-live] refresh when shared data changes. */
{
const app=document.getElementById('app'),B=BANK,N=NET,ls=N.ls;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const em=k=>`<svg viewBox="0 0 36 36" aria-hidden="true">${PICS.em[k]||''}</svg>`;
const flag=(cc,alt='')=>`<img class="flag" alt="${alt}" src="data:image/svg+xml,${encodeURIComponent(PICS.flags[cc])}">`;
const id=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const fmt=n=>Math.round(+n||0).toLocaleString('en-GB');
const ICON={sound:'<path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',mute:'<path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',back:'<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',num:'<rect x="3" y="3" width="30" height="30" rx="7" fill="#2257e7"/><path d="M10 13h8M14 9v8M21 13h6M10 24h8M22 21l5 5M27 21l-5 5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const subIcon=k=>k==='numbers'?`<svg viewBox="0 0 36 36" aria-hidden="true">${ICON.num}</svg>`:em({science:'🚀',geo:'🗼',xmas:'🎄',film:'👻',food:'🍓',books:'📖',animals:'🦒',history:'🏰',sport:'🏆',music:'🎸',world:'🗽',pics:'🔍',clips:'🚗',shop:'🛒',logos:'🏷️'}[k]);

/* ---- monsters ---- */
const MC=[['#2257e7','#173fae'],['#d91f5a','#9d0f3d'],['#0f9d63','#08704a'],['#ff7a1a','#c65300'],['#8a3ffc','#5f1fc0'],['#0fa3b1','#087380'],['#e8447f','#ad1f55'],['#6b4a2f','#4a3120'],['#3b3b58','#24243c'],['#5f9e1c','#3f7010'],['#e02b3c','#a01424'],['#c08a00','#8c6400']];
const BODY=['M14 104V52a36 36 0 0 1 72 0v52l-12-9-12 9-12-9-12 9-12-9z','M18 104q-12-52 10-74 22-18 44 0 22 22 10 74z','M12 104V44q0-20 20-20h36q20 0 20 20v60z','M50 20q46 24 38 84H12q-8-60 38-84z'];
const TOP=[c=>`<path d="M26 32L16 8l22 14zM74 32l10-24-22 14z" fill="${c}"/>`,c=>`<path d="M50 24V8" stroke="${c}" stroke-width="5"/><circle cx="50" cy="8" r="7" fill="#fff"/>`,c=>`<circle cx="24" cy="24" r="12" fill="${c}"/><circle cx="76" cy="24" r="12" fill="${c}"/>`,()=>'<path d="M32 26l18-26 18 26z" fill="#fff"/><path d="M38 17l24 0 3 5H35z" fill="#ffc81e"/>',c=>`<path d="M30 28l4-18 9 12 7-16 7 16 9-12 4 18z" fill="${c}"/>`];
const mon=(i,mood='',x)=>{i=(+i||0)%12;const[c,d]=MC[i],b=BODY[i%4],eyes=[2,1,3][i%3],k='m'+i+Math.random().toString(36).slice(2,7);
 const ey=(eyes===1?[[50,50,15]]:eyes===2?[[35,50,11],[65,50,11]]:[[28,52,8.5],[50,44,10],[72,52,8.5]]).map(([a,y,r])=>`<circle cx="${a}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${a+1}" cy="${y+(mood==='sad'?3:0)}" r="${r*.5}" fill="#16102a"/><circle cx="${a+r*.25}" cy="${y-r*.25}" r="${r*.17}" fill="#fff"/>`).join('');
 const mouth=mood==='sad'?'<path d="M37 82q13-13 26 0" fill="none" stroke="#16102a" stroke-width="4.5" stroke-linecap="round"/>':mood==='yay'?'<path d="M30 69h40q-2 21-20 21T30 69z" fill="#16102a"/><path d="M40 84q10-8 20 0-10 9-20 0z" fill="#ff7d9f"/><path d="M36 69h9l-4 7zM55 69h9l-5 7z" fill="#fff"/>':'<path d="M34 70q16 15 32 0" fill="none" stroke="#16102a" stroke-width="4.5" stroke-linecap="round"/><path d="M42 74h8l-4 7z" fill="#fff"/>';
 return`<svg viewBox="0 0 100 110" aria-hidden="true" ${x||''}><g class="mon ${mood}" style="animation-delay:-${i*.17}s"><clipPath id="${k}"><path d="${b}"/></clipPath>${TOP[i%5](d)}<path d="${b}" fill="${c}"/><g clip-path="url(#${k})"><path d="M72 0h40v110H66q18-50 6-110z" fill="${d}"/><circle cx="26" cy="92" r="5" fill="${d}"/><circle cx="40" cy="98" r="3.5" fill="${d}"/><circle cx="27" cy="36" r="6" fill="#fff" opacity=".25"/></g><g class="lid">${ey}</g>${mouth}</g></svg>`};
const hero=()=>{const pod=(x,y,w,m,c)=>`<ellipse cx="${x}" cy="258" rx="${w*.72}" ry="8" fill="#22123f" opacity=".22"/>${mon(m,'yay',`x="${x-52}" y="${y-98}" width="104" height="114"`)}<path d="M${x-w/2} ${y}h${w}l-6 ${256-y}h${-w+12}z" fill="${c}"/><path d="M${x+w/2-14} ${y}h14l-6 ${256-y}h-12z" fill="#22123f" opacity=".22"/><rect x="${x-w/2-5}" y="${y-7}" width="${w+10}" height="13" rx="6" fill="#fff"/><ellipse cx="${x}" cy="${y-9}" rx="15" ry="7" fill="#d91f5a"/><text x="${x-2}" y="${y+46}" text-anchor="middle" font-family="Lilita One,Arial Black" font-size="36" fill="#fff">?</text>`;
 return`<svg class="stage" viewBox="0 0 400 262" role="img" aria-label="Three cartoon monsters behind quiz podiums"><path fill="#ffc81e" d="M0 0h400v262H0z"/>${[...Array(9)].map((_,i)=>{const a=(i*22.5-90)*Math.PI/180,b=a+.2;return`<path fill="#ffd95c" d="M200 262L${200+420*Math.sin(a)} ${262-420*Math.cos(a)} ${200+420*Math.sin(b)} ${262-420*Math.cos(b)}z"/>`}).join('')}<path d="M-6 20q206 64 412 0" fill="none" stroke="#22123f" stroke-width="4"/>${[...Array(13)].map((_,i)=>{const t=(i+.5)/13,y=20*(1-t)**2+168*t*(1-t)+20*t*t;return`<circle class="lamp" cx="${-6+412*t}" cy="${y+8}" r="7" fill="#fff" stroke="#22123f" stroke-width="3"/>`}).join('')}<path fill="#f0a800" d="M0 236h400v26H0z"/>${pod(76,176,86,0,'#2257e7')}${pod(324,176,86,2,'#0b7a4b')}${pod(200,154,98,1,'#22123f')}</svg>`};

/* ---- sound ---- */
/* iPhones: sound must be woken inside a tap, falls asleep after calls or a locked screen, and is silenced by the ring switch
   unless the page counts as media playback. audioSession does that on newer iPhones; a silent looping track does it on older ones. */
let ac,hush,mute=ls('fq.mute')||false;
const quietTrack=()=>{const n=4410,b=new Uint8Array(44+n*2),v=new DataView(b.buffer),t=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');v.setUint32(4,36+n*2,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8820,true);v.setUint32(28,17640,true);v.setUint16(32,2,true);v.setUint16(34,16,true);t(36,'data');v.setUint32(40,n*2,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const isApple=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
/* An iPhone can leave the sound "running" but silent (after a lock, a call, or another app). So on a tap we start a fresh one whenever
   the page was hidden, the sound is not running, its clock has stopped, or a game is about to begin. */
let stale=true,born=0,seenAt=0,seenClock=0;
const fresh=()=>{const old=ac;try{const s=navigator.audioSession;if(s){if(old)s.type='auto';s.type='playback'}}catch{}
 ac=new(window.AudioContext||window.webkitAudioContext)();born=performance.now();seenAt=0;stale=false;
 const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,22050);s.connect(ac.destination);s.start(0);ac.resume?.()?.catch?.(()=>{});try{if(old&&old.state!=='closed')old.close()?.catch?.(()=>{})}catch{}};
const wake=ev=>{if(mute)return;try{const now=performance.now(),young=now-born<1000,starting=ev?.type==='click'&&ev.target.closest?.('[data-do=create],[data-do=start],[data-do=solo],[data-do=again],[data-do=enter],[data-do=resume],#jf button,#pf .go');
  const stuck=ac&&seenAt&&now-seenAt>500&&ac.currentTime-seenClock<(now-seenAt)/4000;
  if(!ac||(!young&&(stale||stuck||starting||ac.state!=='running')))fresh();else if(ac.state!=='running')ac.resume?.()?.catch?.(()=>{});
  seenAt=now;seenClock=ac.currentTime}catch{}
 if(isApple&&!navigator.audioSession){try{if(!hush){hush=new Audio(quietTrack());hush.loop=true;hush.setAttribute('playsinline','')}if(hush.paused)hush.play()?.catch?.(()=>{})}catch{}}};
for(const k of['touchend','click','keydown'])document.addEventListener(k,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stale=true;hush?.pause()}else if(ac&&!mute)ac.resume?.()?.catch?.(()=>{})});
addEventListener('pageshow',ev=>{if(ev.persisted)stale=true});
const beep=(f,t,d,type,v)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t+.01;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)};
const note=(f,t=0,d=.13,type='triangle',v=.3)=>{if(mute||!ac)return;try{if(ac.state==='running')beep(f,t,d,type,v);else ac.resume().then(()=>beep(f,t,d,type,v)).catch(()=>{})}catch{}};
const slide=(f1,f2,t,d,v=.25)=>{if(mute||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type='sine';o.frequency.setValueAtTime(f1,s);o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d+.05);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.06)}catch{}};
const splosh=t=>{if(mute||!ac)return;try{const n=ac.sampleRate*.7|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),at=ac.currentTime+t;s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(2600,at);f.frequency.exponentialRampToValueAtTime(260,at+.6);g.gain.value=.7;s.connect(f).connect(g).connect(ac.destination);s.start(at)}catch{}};
/* creepy music for the last ledge: a wobbling low drone, a heartbeat and a slow, slightly wrong music box, made up as it goes along */
let eerie=null,bar=0;
const gloomy=()=>{const A=ac,t=A.currentTime+.05,out=A.createGain(),L=4;out.gain.setValueAtTime(.9,t);out.connect(A.destination);eerie={A,out,until:performance.now()+L*1000-120};
 const tone=(f,at,d,type,v,slip=0,cut)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t+at);if(slip)o.frequency.linearRampToValueAtTime(f*slip,t+at+d);g.gain.setValueAtTime(.0001,t+at);g.gain.linearRampToValueAtTime(v,t+at+Math.min(.5,d*.2));g.gain.linearRampToValueAtTime(.0001,t+at+d);let n=o;if(cut){const q=A.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q);n=q}n.connect(g).connect(out);o.start(t+at);o.stop(t+at+d+.02)};
 const low=[110,110,103.8,116.5][bar%4];tone(low,0,L+.3,'sawtooth',.1,1.01,520);tone(low*1.007,0,L+.3,'sawtooth',.1,.99,520);tone(low*Math.SQRT2,.4,L-.3,'triangle',.07,1.02);
 for(let b=0;b<4;b++){tone(92,b,.16,'triangle',.4,.6);tone(80,b+.24,.18,'triangle',.28,.6)}
 const box=[880,932.3,1046.5,1244.5,1318.5,830.6];for(let i=0;i<4;i++)if(i===0||Math.random()<.75){const f=box[Math.random()*box.length|0],at=i+(Math.random()<.3?.5:0);tone(f,at,1.1,'sine',.1,.985);tone(f*2.01,at,.5,'sine',.03)}
 if(bar%2)tone(620,2.2,1.7,'sine',.05,1.5);bar++};
const hushed=()=>{if(!eerie)return;try{const g=eerie.out.gain,n=eerie.A.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(.9,n);g.linearRampToValueAtTime(.0001,n+.15);const o=eerie.out;setTimeout(()=>o.disconnect(),250)}catch{}eerie=null};
setInterval(()=>{const want=!mute&&!document.hidden&&ac?.state==='running'&&run?.tip&&(screen==='play'||screen==='hold');if(!want){if(eerie)hushed();return}if(eerie&&eerie.A!==ac)eerie=null;if(!eerie||performance.now()>eerie.until)try{gloomy()}catch{}},60);
const sfx={yes(){note(660);note(880,.1);note(1175,.2,.25)},no(){note(220,0,.2,'sawtooth',.14);note(165,.16,.3,'sawtooth',.14)},tick(){note(520,0,.06)},go(){note(990,0,.35)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>note(f,i*.13,.22))},tap(){note(400,0,.05)}};
const confetti=n=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<n;i++){const b=document.createElement('i');b.className='bit';b.style.cssText=`left:${Math.random()*100}%;background:${['#d91f5a','#2257e7','#0b7a4b','#fff','#22123f'][i%5]};--dx:${Math.random()*160-80}px;animation-delay:${Math.random()*.7}s`;document.body.append(b);setTimeout(()=>b.remove(),3800)}};
let tt;const toast=s=>{const t=document.getElementById('toast');t.textContent=s;clearTimeout(tt);tt=setTimeout(()=>t.textContent='',3800)};

/* ---- state ---- */
let me=ls('fq.me'),screen='',code=null,run=null,loop=0,cd=0,period='week',setup={rounds:0,lives:8,mask:B.ALL,len:1,level:1,...ls('fq.setup')},form=null,armed='',mine=ls('fq.mine')||{},joinMsg='';
/* anyone who had every subject on keeps every subject on when new ones arrive */
if(setup.v!==3){if([16383,32767].includes(setup.mask))setup.mask=B.ALL;setup.v=3}
if(!B.LIVES.includes(setup.lives))setup.lives=8;
const seenLocal=ls('fq.seen')||{};
const seen=()=>{const s={...seenLocal};for(const c of Object.keys(N.games).slice(-400)){const g=B.decode(c);if(g)for(const q of B.list(g))s[q]=(s[q]||0)+1}return s};
const games=()=>Object.entries(N.games).map(([c,g])=>({code:c,...g})).filter(g=>B.decode(g.code)).sort((a,b)=>(b.created||0)-(a.created||0));
const rowsOf=c=>{const L=Object.values(N.scores).filter(s=>s.g===c&&typeof s.name==='string');if(mine[c]&&mine[c].pid===me?.id){const i=L.findIndex(s=>s.pid===me.id);if(i<0)L.push(mine[c]);else if((mine[c].n||0)>=(L[i].n||0))L[i]=mine[c]}return L.sort(ranked(c))};
/* in the gloop game whoever stays up longest is ahead, and points only settle a tie */
const isGloop=c=>B.decode(c||'')?.rounds===B.GLOOP;
const ranked=c=>isGloop(c)?(a,b)=>((+b.out||1e6)-(+a.out||1e6))||(b.score||0)-(a.score||0):(a,b)=>(b.score||0)-(a.score||0);
const who=s=>{const p=N.players[s.pid];return{name:p?.name||s.name,av:p?.av??s.av??0}};
const push=()=>{const s={g:code,pid:me.id,name:me.name,av:me.av,score:run.score,right:run.right,n:run.i,of:run.over?run.i:run.ids.length,best:run.best,done:run.over||run.i>=run.ids.length?1:0,created:Date.now(),t:run.t||0,...(isGloop(code)?{w:run.w||0,out:run.out||0,ok:run.ok||0,ms:run.ms??-1,fi:run.fi||0,f:run.f||''}:{})};mine[code]=s;const keep=Object.entries(mine).slice(-80);mine=Object.fromEntries(keep);ls('fq.mine',mine);N.put('scores',code+'_'+me.id,s)};
const connected=()=>N.mode==='db'?N.canWrite:N.mode==='phones'?(N.hosting===code||N.online>0):false;
const saveRun=()=>ls('fq.run',run&&!run.over&&run.i<run.ids.length?{code,w:run.w||0,i:run.i,score:run.score,right:run.right,streak:run.streak,best:run.best,solo:run.solo,from:run.from,fromRight:run.fromRight,pid:me.id}:null);
const stop=()=>{cancelAnimationFrame(loop);clearInterval(cd)};
const show=(name,html)=>{stop();screen=name;app.innerHTML=html;scrollTo(0,0);live()};
const top=(left='')=>`<div class="row top">${left||'<span></span>'}<div class="row"><button class="ico" id="mute" data-do="mute" aria-label="${mute?'Turn sound on':'Turn sound off'}">${ico(mute?'mute':'sound')}</button>${me?`<button class="me" id="who" data-do="profile" aria-label="Change player: ${e(me.name)}">${mon(me.av)}${e(me.name)}</button>`:''}</div></div>`;
const back=(to='home')=>`<button class="ico" id="back" data-do="${to}" aria-label="Back">${ico('back')}</button>`;

/* ---- live parts ---- */
const raceHTML=(c,max=8)=>{const L=rowsOf(c);if(!L.length)return'';const m=Math.max(1,...L.map(s=>+s.score||0)),gl=isGloop(c);return`<div class="race">${L.slice(0,max).map(s=>{const w=who(s);return`<div class="r ${s.pid===me?.id?'you':''}">${mon(w.av)}<div class="t"><i style="width:${Math.max(2,100*(+s.score||0)/m)}%"></i><span>${e(w.name)}${gl?(s.out?' · in the gloop':s.done?' · still standing':` · step ${+s.w||0}`):s.done?'':` · ${+s.n||0}/${+s.of||0}`}</span></div><b>${fmt(s.score)}</b></div>`}).join('')}</div>`};
const podium=c=>{const L=rowsOf(c).slice(0,3);const cell=(s,p)=>{if(!s)return'<div></div>';const w=who(s);return`<div class="p${p}">${mon(w.av,p===1?'yay':'')}${e(w.name)}<br><b>${fmt(s.score)}</b><span>${p}</span></div>`};return`<div class="pod">${cell(L[1],2)}${cell(L[0],1)}${cell(L[2],3)}</div>`};
const monday=()=>{const d=new Date;d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return+d};
const table=()=>{const T={},from=period==='week'?monday():0,G={};const all={...N.scores};for(const c in mine)all[c+'_'+mine[c].pid]??=mine[c];
 for(const s of Object.values(all)){if(!s.done||typeof s.name!=='string')continue;(G[s.g]??=[]).push(s);if((+s.created||0)<from)continue;const w=who(s),t=T[s.pid]??={pid:s.pid,...w,pts:0,n:0,wins:0,right:0,of:0};t.pts+=+s.score||0;t.n++;t.right+=+s.right||0;t.of+=+s.of||0}
 for(const L of Object.values(G))if(L.length>1){const[top]=[...L].sort(ranked(L[0].g)),same=ranked(L[0].g);for(const s of L)if(same(s,top)===0&&(+s.created||0)>=from&&T[s.pid])T[s.pid].wins++}
 return Object.values(T).sort((a,b)=>b.pts-a.pts)};
const boardHTML=max=>{const L=table();if(!L.length)return`<p class="small">${period==='week'?'Nobody has finished a game this week.':'Nobody has finished a game yet.'} The first score goes straight to the top.</p>`;return`<ol class="list">${L.slice(0,max).map((t,i)=>`<li><strong>${i+1}</strong>${mon(t.av,i?'':'yay')}<div>${e(t.name)}<em>${t.wins} ${t.wins===1?'win':'wins'}, ${t.n} ${t.n===1?'game':'games'}, ${Math.round(100*t.right/(t.of||1))}% right</em></div><strong>${fmt(t.pts)}</strong></li>`).join('')}</ol>`};
const openGames=()=>{const L=games().filter(g=>!B.decode(g.code).old&&Date.now()-(g.created||0)<108e5&&!(mine[g.code]?.pid===me?.id&&mine[g.code]?.done)).slice(0,3);return L.length?`<div class="card"><h3>Games to join</h3>${L.map(g=>`<button class="alt row" data-do="enter" data-code="${e(g.code)}">${mon(g.av,'','width="34" height="38"')}<span class="fill" style="text-align:left">${e(g.by)}'s game, ${sizeOf(B.decode(g.code))}</span><span>Join</span></button>`).join('')}</div>`:''};
const crewHTML=()=>{const L=rowsOf(code);return L.length?L.map(s=>{const w=who(s);return`<div>${mon(w.av)}${e(w.name)}</div>`}).join(''):'<p class="small">Waiting for players…</p>'};
const offline=()=>N.mode==='starting'?'':connected()?'':N.mode==='phones'?'Not linked to the host phone yet. You can play now, and your score will catch up when the link is back.':'This phone can play but cannot save to the shared scoreboard. You will get a short score code at the end to give to the host.';
const LIVE={open:openGames,board5:()=>boardHTML(5),board:()=>boardHTML(50),crew:crewHTML,race:()=>raceHTML(code),podium:()=>podium(code),race5:()=>raceHTML(code,5),
 link:()=>{const t=offline()||N.note;const w=N.relays?.(),d=w?`<p class="small" style="text-align:center">Connection: ${N.hosting?'game open':'joining'}, ${w[0]} of ${w[1]} relays ready</p>`:'';return(t?`<p class="note">${e(t)}</p>`:N.mode==='phones'?`<p style="text-align:center">${N.online} other ${N.online===1?'phone':'phones'} linked</p>`:'')+d},
 left:()=>{const L=rowsOf(code).filter(s=>!s.done&&s.pid!==me.id);return L.length?`<p class="small">Still playing: ${L.map(s=>e(who(s).name)).join(', ')}</p>`:''},
 rematch:()=>{const g=games()[0];return g&&g.code!==code&&(g.created||0)>(N.games[code]?.created||0)&&!mine[g.code]?.done&&g.pid!==me.id?`<button class="go" style="width:100%" data-do="enter" data-code="${e(g.code)}">Join ${e(g.by)}'s next game</button>`:''},
 chips:()=>{const L=Object.entries(N.players).filter(([i,p])=>i!==me?.id&&typeof p.name==='string').slice(0,24);return L.length?`<h3>Played before?</h3><div class="row wrap">${L.map(([i,p])=>`<button class="me" data-do="be" data-id="${e(i)}">${mon(p.av)}${e(p.name)}</button>`).join('')}</div>`:''},
 people:()=>N.mode==='db'&&!N.canWrite?'':Object.entries(N.players).map(([i,p])=>`<div class="row"><span class="fill">${e(p.name)}</span><button data-do="remove" data-id="${e(i)}" style="background:var(--soft)">${armed===i?'Tap again to remove':'Remove'}</button></div>`).join('')};
/* ---- keeping together: after answering, wait for everyone who is on the same question ---- */
const together=()=>!run.solo&&connected()&&rowsOf(code).length>1;
const waitingFor=()=>(N.games[code]?.skip||0)>=run.i||performance.now()>run.now.limit?[]:rowsOf(code).filter(s=>s.pid!==me.id&&!s.done&&(+s.n||0)===run.i-1);
/* One agreed moment for everyone: a fixed wait after the last player's answer, which every phone knows. Phones set their own clocks from the
   network, so they agree closely; if a clock is clearly wrong, that phone counts from when it heard the last answer instead. */
const agreed=gap=>{const T=rowsOf(code).filter(s=>(+s.n||0)===run.i&&+s.t>0).map(s=>+s.t),left=Math.max(0,...T)+gap-Date.now();return performance.now()+(left>gap-2500&&left<gap+300?left:gap)};
const gate=()=>{const box=document.getElementById('gate');if(!box||!run.now?.done)return;const L=run.now.open?[]:waitingFor();
 if(L.length){const names=L.map(s=>who(s).name),h=`<p class="note" role="status">Waiting for ${names.map(e).join(', ')}…</p>${N.games[code]?.pid===me.id?'<button data-do="skip" style="background:var(--soft);width:100%">Go on without them</button>':''}`;if(box._h!==h){box._h=h;box.innerHTML=h}return}
 if(!run.now.open){run.now.open=agreed(isGloop(code)?6000:4000);if(isGloop(code))reveal();box.innerHTML='<p class="note soon" id="next" role="timer"></p>'}
 const ms=run.now.open-performance.now();if(ms<=0)return onward();const t=`${run.over?(run.out?'See who wins':'See the result'):roundOver()?'Round scores':'Next question'} in ${Math.ceil(ms/1000)}`,b=document.getElementById('next');if(b.textContent!==t)b.textContent=t};
/* ---- the gloop game ---- */
const lives=()=>B.livesOf(B.decode(code)),lastStep=()=>lives()-1;
/* where everybody stands. Each phone works out each question's result from the same answers, then saves its own player's place */
const perch=()=>{GLOOP.LAST=lastStep();const L=rowsOf(code).filter(s=>+s.n>0||s.pid===me.id||!run||run.i<2);return L.sort((a,b)=>(b.pid===me.id)-(a.pid===me.id)||(+!!a.out)-(+!!b.out)).slice(0,8).sort((a,b)=>a.pid<b.pid?-1:1).map(s=>({id:s.pid,...who(s),w:+s.w||0,out:+s.out||0}))};
const settle=()=>{const old=run.base||{},B2={};for(const s of rowsOf(code))if(s.pid===me.id||!run.solo){const o=old[s.pid];B2[s.pid]=s.pid===me.id?{w:run.w,out:run.out||0}:o&&(+s.n||0)<run.i?o:{w:+s.w||0,out:+s.out||0}}run.base=B2};
const stand=T=>perch().map(p=>({...p,...(T[p.id]||{})}));
const splashSound=n=>{slide(900,160,.1,.75);for(let i=0;i<Math.min(3,n);i++)splosh(.85+i*.12);[1.25,1.5,1.8].forEach((t,i)=>slide(140+i*40,260+i*50,t,.12,.2))};
const spray=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<46;i++){const b=document.createElement('i'),z=14+Math.random()*46;b.className='goo-bit';b.style.cssText=`width:${z}px;height:${z}px;left:${Math.random()*100}%;background:${i%3?'#8ae234':'#5cb81a'};--gx:${Math.random()*200-100}px;--gy:${-(25+Math.random()*75)}vh;animation-delay:${.85+Math.random()*.25}s`;document.body.append(b);setTimeout(()=>b.remove(),3000)}};
const climb=el=>{const fell=GLOOP.update(el,perch(),mon);if(fell.length){splashSound(fell.length);if(fell.includes(me?.id))spray()}return fell};
/* everyone has answered: the first right answer stays still, everybody else goes up, and the last ledge drops its player */
const verdict=()=>{const rows=rowsOf(code),told=rows.find(s=>s.pid!==me.id&&+s.fi===run.i&&typeof s.f==='string');if(!run.solo&&told)return told.f;
 if(!run.solo&&rows.some(s=>s.pid!==me.id&&(+s.n||0)>run.i))return'';const right=rows.filter(s=>(s.pid===me.id||!run.solo)&&(+s.n||0)===run.i&&s.ok&&+s.ms>=0);return right.sort((a,b)=>a.ms-b.ms||(a.pid<b.pid?-1:1))[0]?.pid||''};
const reveal=()=>{const el=document.getElementById('tower');if(!el||run.told===run.i)return;run.told=run.i;const first=verdict(),T={},L=lives();
 for(const pid in run.base){const o=run.base[pid];if(o.out){T[pid]=o;continue}const w=o.w+(pid===first?0:1);T[pid]={w:Math.min(w,L),out:w>=L?run.i:0}}
 const mineNow=T[me.id],others=Object.keys(T).filter(p=>p!==me.id),rows=rowsOf(code),here=others.filter(p=>!T[p].out&&rows.some(s=>s.pid===p&&(+s.n||0)>=run.i));
 run.w=mineNow.w;run.out=mineNow.out;run.fi=run.i;run.f=first;run.now.up=first!==me.id;if(run.out||run.i>=run.ids.length||(together()&&others.length&&!here.length))run.over=true;run.base=T;push();saveRun();
 run.tip=!run.over&&run.w>=lastStep();const fell=GLOOP.update(el,stand(T),mon);if(fell.length){splashSound(fell.length);if(fell.includes(me.id))spray()}else if(run.now.up)slide(220,420,.1,.5,.2);else note(1175,.1,.3);
 const fr=rows.find(s=>s.pid===first),nm=fr&&who(fr).name,secs=fr?(fr.ms/1000).toFixed(1)+' seconds':'',alone=run.solo||!others.length;
 const say=document.getElementById('gsay');if(say)say.textContent=(alone?(first?'You stay where you are.':'Your ledge goes up a step.'):first===me.id?`You were first, in ${secs}. You stay still and everyone else goes up!`:first&&nm?`${nm} was first, in ${secs}. Everyone else goes up!`:'Nobody was right in time, so everyone goes up!')+(run.out?' SPLASH! You are in the gloop.':run.over?' You are the last one standing!':run.tip?' You are on the last ledge!':'')};
/* a phone that missed some questions (locked, or refreshed) goes up a step for each one and joins the others where they are */
const catchUp=()=>{if(!isGloop(code)||run.solo)return;const far=Math.max(0,...rowsOf(code).filter(s=>s.pid!==me.id&&!s.done).map(s=>+s.n||0));if(far>run.i+1||(far>run.i&&performance.now()>(run.now?.limit||0))){run.w=Math.min(lives(),run.w+far-run.i);run.i=far;if(run.w>=lives()){run.out=run.i;run.over=true}run.t=0;run.ok=0;push();saveRun();run.tip=!run.over&&run.w>=lastStep()}};
const live=()=>{for(const n of app.querySelectorAll('[data-live]')){const h=LIVE[n.dataset.live](),bare=h.replace(/m\d+[a-z0-9]{3,5}(?=["\)])/g,'');if(n._h!==bare){n._h=bare;n.innerHTML=h}}
 if(screen==='play')gate();
 if(screen==='finish'&&isGloop(code)){const t=document.getElementById('tower');if(t)climb(t)}
 if(screen==='lobby'){const g=N.games[code];if(g?.live&&!run){const left=g.live-Date.now();countdown(false,left>1200&&left<4000?left:3500)}}
 const st=document.getElementById('startbtn');if(st)st.hidden=N.games[code]?.pid!==me.id&&!!N.games[code]};
N.on(live);

/* ---- screens ---- */
const S={
profile(){form??={name:me?.name||'',av:me?.av??B.int(Math.random,0,11),junior:me?.junior||false,isNew:!me};
 show('profile',`${me?top(back()):hero()}<h1 style="font-size:40px">${me?'Who is playing?':'Family quiz night'}</h1>
 <form class="card" id="pf"><label for="name">Your name</label><input id="name" maxlength="14" autocomplete="off" autocapitalize="words" value="${e(form.name)}">
 <span id="ml">Pick your monster</span><div class="mons" role="group" aria-labelledby="ml">${MC.map((_,i)=>`<button type="button" data-do="av" data-i="${i}" aria-pressed="${form.av===i}" aria-label="Monster ${i+1}">${mon(i)}</button>`).join('')}</div>
 <button type="button" id="jr" data-do="junior" aria-pressed="${form.junior}" style="background:var(--soft);text-align:left">Junior player${form.junior?' is on':''}<br><span style="font-size:14px;font-weight:700">More time, and one wrong answer taken away</span></button>
 <button class="go">${me?'Save':"Let's play"}</button>${me?'<button type="button" data-do="fresh" style="background:var(--soft)">Add someone else on this phone</button>':''}</form><div class="card" data-live="chips" style="padding:14px"></div>`);
 const chips=app.querySelector('[data-live=chips]');chips.hidden=!chips.innerHTML;chips._o=1;
 document.getElementById('pf').onsubmit=ev=>{ev.preventDefault();const name=document.getElementById('name').value.trim();if(!name)return toast('Type your name first');
  const was=me;me={id:form.isNew?id():me.id,name,av:form.av,junior:form.junior};form=null;ls('fq.me',me);N.put('players',me.id,{name,av:me.av,junior:me.junior,at:Date.now()});sfx.yes();const c=hashCode();c&&!was?enter(c):S.home()}},
home(){code=null;run=null;const old=ls('fq.run'),ok=old&&old.pid===me.id&&B.decode(old.code)?.old===false;
 show('home',`${top()}${hero()}<h1 style="text-align:center">Family quiz night</h1>
 ${ok?`<button class="alt" data-do="resume">Carry on with question ${old.i+1}</button>`:''}
 <button class="go" data-do="setup">Start a new game</button>
 <form class="row" id="jf"><label class="sr" for="jc">Game code</label><input class="fill" id="jc" placeholder="Game code" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="alt" style="min-height:54px">Join</button></form>
 <div data-live="open"></div><div class="card"><div class="row top"><h3>Family leaderboard</h3><button class="link" data-do="board">See all</button></div><div data-live="board5"></div></div>
 <p class="small" style="color:var(--ink)">${fmt(B.total)} questions in ${B.SUBJECTS.length} subjects. Picture art by Twemoji (CC BY 4.0), flags by flag-icons, map outlines from Natural Earth.</p>`);
 document.getElementById('jf').onsubmit=ev=>{ev.preventDefault();const g=B.decode(document.getElementById('jc').value);if(!g||g.old)return toast('That code is not right. Check its eight letters and numbers. If it still fails, refresh this page on both phones.');enter(g.code)}},
setup(){const n=B.SUBJECTS.filter((_,i)=>setup.mask>>i&1).length;
 show('setup',`${top(back())}<h1>New game</h1><div class="card"><h3>Which game?</h3><div class="seg">${[['quiz','Classic quiz'],['gloop','Gloop drop']].map(([k,t])=>`<button data-do="game" data-i="${k}" aria-pressed="${(setup.game||'quiz')===k}">${t}</button>`).join('')}</div><p class="small">${setup.game==='gloop'?'The first player to get the right answer stays still, and everyone else goes up a ledge. The last ledge tips, then it is into the gloop! The last one standing wins.':'Score points for right answers, with more for quick ones.'}</p></div><div class="card"><div class="row top"><h3>Subjects</h3>${n===B.SUBJECTS.length?'':'<button class="link" data-do="allsubs">Pick all</button>'}</div><p class="small" role="status">${n===B.SUBJECTS.length?'All subjects are on. Tap one to play only that, then tap any others to add them.':n===0?'Pick at least one subject.':`${n} chosen: ${names(setup.mask)}`}</p><div class="subs">${B.SUBJECTS.map(([k,t],i)=>`<button data-do="sub" data-i="${i}" aria-pressed="${!!(setup.mask>>i&1)}">${subIcon(k)}${t}${k==='shop'?' (for Aimee)':''}</button>`).join('')}</div></div>
 <div class="card">${setup.game==='gloop'?`<h3>How many lives?</h3><div class="seg">${B.LIVES.map(x=>`<button data-do="lives" data-i="${x}" aria-pressed="${setup.lives===x}">${x}</button>`).join('')}</div>`:`<h3>How many rounds?</h3><div class="seg">${[1,2,3].map((x,i)=>`<button data-do="rounds" data-i="${i}" aria-pressed="${setup.rounds===i}">${x}</button>`).join('')}</div>
 <h3>Questions in each round</h3><div class="seg">${B.LENS.map((x,i)=>`<button data-do="len" data-i="${i}" aria-pressed="${setup.len===i}">${x}</button>`).join('')}</div>`}
 <h3>How hard?</h3><div class="seg">${['Easy','Mixed','Tricky'].map((x,i)=>`<button data-do="level" data-i="${i}" aria-pressed="${setup.level===i}">${x}</button>`).join('')}</div></div>
 <p style="text-align:center">${setup.game==='gloop'?'Up to 40 questions, until one player is left':B.count(setup)+' questions in total'}</p><button class="go" data-do="create">${n?'Create game':'Pick a subject'}</button>`)},
lobby(){const g=B.decode(code);const url=N.mode==='phones'&&/^https?:/.test(location.protocol)?location.href.split('#')[0]+'#'+code:'';
 show('lobby',`${top(back())}<div class="card"><p style="text-align:center">Game code</p><p class="code">${code}</p><p class="small" style="text-align:center">${sizeOf(g)}, ${['easy','mixed','tricky'][g.level]}.<br><strong>Subjects: ${names(g.mask)}</strong><br>${url?'Scan, or open the link, to join.':'Others open this same page and type the code, or tap your game on their front screen.'}</p>${url?`<img class="qr" id="qr" alt="QR code for the join link" hidden><button data-do="share" data-url="${e(url)}" style="background:var(--soft)">Share the link</button>`:''}</div>
 <div data-live="link"></div><div class="card"><h3>Players ready</h3><div class="crew" data-live="crew"></div></div><button class="go" id="startbtn" data-do="start">Start for everyone</button><button class="link" data-do="solo">Start on this phone only</button>`);
 if(url){const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=()=>{const q=window.qrcode(0,'M');q.addData(url);q.make();const i=document.getElementById('qr');if(i){i.src=q.createDataURL(6,8);i.hidden=false}};document.head.append(s)}},
board(){show('board',`${top(back())}<h1>Family leaderboard</h1><div class="seg">${[['week','This week'],['all','All time']].map(([k,t])=>`<button data-do="period" data-i="${k}" aria-pressed="${period===k}" style="background:#fff">${t}</button>`).join('')}</div><div class="card" data-live="board"></div>
 <form class="card" id="cf"><h3>Add a score code</h3><p class="small">For a phone that played without being linked.</p><label for="cn">Player's name</label><input id="cn" maxlength="14" autocomplete="off"><label for="cc">Score code</label><input id="cc" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="alt">Add score</button></form>
 <details class="card"><summary>Manage players</summary><div data-live="people" style="display:grid;gap:8px;margin-top:12px"></div></details>`);
 document.getElementById('cf').onsubmit=ev=>{ev.preventDefault();const f=ev.target,name=f.cn.value.trim();const r=B.readResult(f.cc.value,games().map(g=>g.code));if(!name)return toast('Type the player’s name');if(!r)return toast('That score code does not match any of your games');
  let pid=Object.keys(N.players).find(i=>String(N.players[i].name).toLowerCase()===name.toLowerCase());if(!pid){pid=id();N.put('players',pid,{name,av:B.int(Math.random,0,11),junior:false,at:Date.now()})}
  const d=B.decode(r.code),n=d.rounds===B.GLOOP?Math.max(r.right,1):B.count(d);N.put('scores',r.code+'_'+pid,{g:r.code,pid,name,av:N.players[pid]?.av??0,score:r.score,right:r.right,n,of:n,best:0,done:1,created:Date.now()});f.reset();sfx.yes();toast(`${name}: ${fmt(r.score)} points added`)}},
round(){const n=run.i/per(),got=run.score-run.from,ok=run.right-run.fromRight;run.from=run.score;run.fromRight=run.right;saveRun();const auto=together();
 show('round',`<h1 style="text-align:center">End of round ${n}</h1><p style="text-align:center">You got ${ok} of ${per()} right and scored ${fmt(got)} this round</p><div data-live="podium"></div><div class="card"><div data-live="race"></div></div>${auto?'<p class="note soon" id="next" role="timer"></p>':`<button class="go" id="next" data-do="go">Start round ${n+1}</button>`}`);sfx.win();confetti(40);
 if(auto){const t0=performance.now();const f=()=>{const left=Math.ceil((t0+10000-performance.now())/1000);if(left<=0)return play();const t=`Round ${n+1} starts in ${left}`,b=document.getElementById('next');if(b.textContent!==t)b.textContent=t};f();cd=setInterval(f,40)}},
finish(){const gl=isGloop(code);if(gl&&!run.over){run.over=true;push();saveRun()}if(gl)GLOOP.LAST=lastStep();const L=rowsOf(code),pos=L.findIndex(s=>s.pid===me.id)+1;const asked=gl?run.i:run.ids.length,t=run.right/asked;
 show('finish',`${top(back())}<h1 style="text-align:center">${gl?(run.out?'Splash! Into the gloop':L.length>1?'You win! Last one standing':'You stayed out of the gloop!'):pos===1&&L.length>1?'You are in the lead!':t>.8?'Brilliant round!':t>.5?'Good going!':'Game over'}</h1><p style="text-align:center">${gl?`You lasted ${run.i} questions and got ${run.right} right`:`${run.right} of ${asked} right, best streak ${run.best}`}</p>${gl?'<div class="card"><div id="tower"></div></div>':''}
 <div data-live="podium"></div><div class="card"><div data-live="race"></div><div data-live="left"></div></div>
 ${connected()?'':`<div class="card" style="text-align:center"><p>Your score code</p><p class="code">${B.resultCode(code,run.score,run.right)}</p><p class="small">Give this to the host. They add it under Family leaderboard, Add a score code.</p></div>`}
 <div data-live="rematch"></div><button class="go" data-do="again">New game, same subjects</button><button data-do="review">See the answers</button><button class="link" data-do="board">Family leaderboard</button>`);if(gl){GLOOP.draw(document.getElementById('tower'),perch(),mon);if(!run.out){sfx.win();confetti(90)}}else{sfx.win();confetti(pos===1?70:35)}},
review(){show('review',`${top(back('finish'))}<h1>The answers</h1><div class="card"><ol class="list">${run.ids.slice(0,run.i).map((q,i)=>{q=B.resolve(q);const a=run.log?.[i];return`<li style="grid-template-columns:26px minmax(0,1fr)"><strong>${i+1}</strong><div>${e(q.q)}<em style="font-size:16px;color:${a===1?'var(--green)':a===0?'var(--pink)':'var(--ink)'}">${e(q.kind==='flags'?'You '+(a?'found':'missed')+' it':q.right)}</em></div></li>`}).join('')}</ol></div>`)}
};

/* ---- join, start, play ---- */
const hashCode=()=>{const g=B.decode(location.hash.slice(1));return g&&!g.old?g.code:undefined};
const enter=async c=>{code=c;run=null;if(mine[c]?.done&&mine[c].pid===me.id){return toast('You have already played that game. Start a new one!')}
 const old=ls('fq.run');if(old&&old.code===c&&old.pid===me.id&&old.i>0)return act.resume();
 if(!mine[c]||mine[c].pid!==me.id){run={ids:B.list(B.decode(c)),i:0,score:0,right:0,best:0};push();run=null}
 S.lobby();const ok=await N.join(c);if(!ok&&screen==='lobby'&&code===c)toast('Cannot reach the host phone. You can still play with this code.')};
const create=()=>{const last=games()[0],g=B.choose(setup.game==='gloop'?{mask:setup.mask,level:setup.level,len:0,lives:B.LIVES.indexOf(setup.lives),rounds:B.GLOOP}:setup,seen(),c=>!!N.games[c],last?B.decode(last.code).deck:undefined);code=g.code;ls('fq.setup',setup);N.put('games',code,{by:me.name,av:me.av,pid:me.id,created:Date.now(),live:0});N.host(code);enter(code)};
const names=m=>m===B.ALL?'all subjects':B.SUBJECTS.filter((_,i)=>m>>i&1).map(s=>s[1]).join(', ');
const sizeOf=g=>g.rounds===B.GLOOP?`Gloop drop with ${B.livesOf(g)} lives, last one standing wins`:g.rounds?`${g.rounds+1} rounds of ${B.LENS[g.len]} questions`:`${B.LENS[g.len]} questions`;
const per=()=>isGloop(code)?40:B.LENS[B.decode(code).len],rounds=()=>isGloop(code)?1:B.decode(code).rounds+1;
const countdown=(solo=false,ms=3000)=>{run={solo,ids:B.list(B.decode(code)),i:0,from:0,fromRight:0,score:0,right:0,streak:0,best:0,w:0,log:[]};const end=performance.now()+ms;let was=0;
 show('count','<div class="count" aria-live="assertive"></div>');const f=()=>{const left=end-performance.now();if(left<=0){clearInterval(cd);sfx.go();return play()}const n=Math.min(3,Math.ceil(left/1000));if(n!==was){was=n;app.querySelector('.count').innerHTML=`<span>${n}</span>`;sfx.tick()}};f();cd=setInterval(f,40)};
const picHTML=q=>{const p=q.pic;if(q.play)return q.play.svg;if(!p)return'';if(p.flag)return flag(p.flag,'A flag');if(p.shape)return`<svg viewBox="0 0 240 180" role="img" aria-label="A country outline" style="padding:8px"><path d="${PICS.shapes[p.shape]}" fill="#22123f" fill-rule="evenodd"/></svg>`;if(p.shadow)return`<svg class="shadow" viewBox="-4 -4 44 44" role="img" aria-label="A shadow">${PICS.em[p.shadow]}</svg>`;if(p.zoom)return`<svg id="zoom" viewBox="0 0 36 36" role="img" aria-label="A close-up picture">${PICS.em[p.zoom]}</svg>`;if(p.row)return`<div class="rowp">${p.row.map(em).join('')}</div>`;return p.svg||''};
const rejoin=()=>{if(run.solo||!N.games[code]?.live)return play();let caught=false;const t0=performance.now(),gap=isGloop(code)?6000:4000;show('hold','<h1 style="text-align:center">Welcome back</h1><p class="note" style="text-align:center" role="status">Waiting to join the next question with everyone else…</p>');
 cd=setInterval(()=>{const now=performance.now(),rest=rowsOf(code).filter(s=>s.pid!==me.id&&!s.done);if(!caught&&now-t0>1100){caught=true;catchUp();if(run.over)return S.finish()}if(now-t0<1200||(rest.some(s=>(+s.n||0)===run.i-1)&&now-t0<42000))return;
  const left=Math.max(0,...rowsOf(code).filter(s=>(+s.n||0)===run.i&&+s.t>0).map(s=>+s.t))+gap-Date.now();if(!rest.length||left<=0||left>gap+300)play()},40)};
const roundOver=()=>run.i<run.ids.length&&run.i%per()===0;
const onward=()=>{catchUp();return onto()};
const onto=()=>run.over||run.i>=run.ids.length?S.finish():roundOver()?S.round():play();
const play=()=>{if(isGloop(code))settle();const q=B.resolve(run.ids[run.i]);seenLocal[q.id]=(seenLocal[q.id]||0)+1;ls('fq.seen',seenLocal);saveRun();
 let wrong=B.shuffle(q.wrong,Math.random);if(me.junior&&wrong.length>2)wrong=wrong.slice(0,2);const flags=q.kind==='flags';
 const opts=B.LENS&&['Left','Middle','Right'].includes(q.right)&&q.play?['Left','Middle','Right']:!isNaN(q.right)&&[q.right,...wrong].every(x=>!isNaN(x))?[q.right,...wrong].sort((a,b)=>a-b):B.shuffle([q.right,...wrong],Math.random);
 const media=picHTML(q),sub=B.SUBJECTS.find(s=>s[0]===q.sub)[1],T=(me.junior?32:20)*1000;
 show('play',`${isGloop(code)&&run.w>=lastStep()?`<p class="danger" role="status">${run.solo?'Last ledge! Get this right or it is the gloop.':'Last ledge! Be first with the right answer or it is the gloop.'}</p>`:''}<div class="row top"><span>${isGloop(code)?`Question ${run.i+1}, ${run.w>=lastStep()?'last ledge!':`${lives()-run.w} lives left`}`:rounds()>1?`Round ${(run.i/per()|0)+1} of ${rounds()}, question ${run.i%per()+1} of ${per()}`:`Question ${run.i+1} of ${run.ids.length}`}</span><span class="big" id="score" style="font-size:24px">${fmt(run.score)}</span></div><div class="bar" aria-hidden="true"><i id="tm"></i></div>
 ${media?`<div class="media" id="media">${media}</div>`:''}<div><p class="small" style="text-align:center;color:var(--ink)">${sub}${run.streak>1?`, ${run.streak} in a row`:''}</p><h2 class="q">${e(q.q)}</h2></div>
 <div class="opts ${flags?'flags':''} ${q.play?'wait':''}" id="opts">${opts.map((o,i)=>`<button data-do="pick" data-i="${i}" ${q.play?'disabled':''}><b>${'ABCD'[i]}</b>${flags?flag(o,'Flag '+'ABCD'[i]):e(o)}</button>`).join('')}</div><div id="after"></div>`);
 run.now={q,opts,T,t0:0,done:false,limit:performance.now()+(q.play?.dur||0)+32000+(roundOver()?18000:8000)};const tm=document.getElementById('tm'),z=document.getElementById('zoom'),root=document.getElementById('media');const zx=B.rng('z'+q.id),fx=11+zx()*14,fy=11+zx()*14;let c0=0,lastTick=0;
 const step=now=>{if(screen!=='play'||run.now.q!==q)return;
  if(q.play&&!run.now.t0){c0||=now;const t=now-c0;q.play.frame(Math.min(t,q.play.dur),root);tm.style.transform='scaleX(1)';if(t>=q.play.dur){run.now.t0=now;const o=document.getElementById('opts');o.classList.remove('wait');o.querySelectorAll('button').forEach(b=>b.disabled=false);sfx.go()}}
  else{run.now.t0||=now;const p=Math.min(1,(now-run.now.t0)/T);if(!run.now.done){tm.style.transform=`scaleX(${1-p})`;const left=Math.ceil((1-p)*T/1000);if(left<=5&&left!==lastTick&&left>0){lastTick=left;sfx.tick()}if(p>=1)return answer(-1)}
   if(z){const k=run.now.done?1:Math.min(1,p*1.25),s=5+31*k**1.3;z.setAttribute('viewBox',`${(fx-s/2)*(1-k)} ${(fy-s/2)*(1-k)} ${s} ${s}`)}if(run.now.done&&!z)return}
  if(!(run.now.done))loop=requestAnimationFrame(step)};
 if(z)z.setAttribute('viewBox',`${fx-2.5} ${fy-2.5} 5 5`);if(q.play)q.play.frame(0,root);loop=requestAnimationFrame(step)};
const answer=i=>{const n=run.now;if(!n||n.done||(i>=0&&!n.t0))return;n.done=true;run.t=Date.now();cancelAnimationFrame(loop);const ok=i>=0&&n.opts[i]===n.q.right,p=Math.min(1,(performance.now()-n.t0)/n.T);
 let pts=0;if(ok){run.streak++;run.best=Math.max(run.best,run.streak);run.right++;pts=Math.round((500+500*(1-p)+Math.min(5,run.streak-1)*100)/10)*10;run.score+=pts;sfx.yes();if(run.streak%3===0)confetti(24)}else{run.streak=0;sfx.no()}
 const gl=isGloop(code);n.miss=!ok;if(gl){run.ok=ok?1:0;run.ms=i<0?-1:Math.round(performance.now()-n.t0);n.held=stand(run.base||{})}(run.log??=[])[run.i]=ok?1:0;run.i++;push();saveRun();
 const o=document.getElementById('opts');o.classList.add('done');[...o.children].forEach((b,j)=>{b.disabled=true;if(n.opts[j]===n.q.right)b.className='right';else if(j===i)b.className='wrong'});
 document.getElementById('media')?.classList.add('shown');document.getElementById('zoom')?.setAttribute('viewBox','0 0 36 36');document.getElementById('score').textContent=fmt(run.score);
 const last=run.over||run.i>=run.ids.length,wait=together()&&(gl||!last);const a=document.getElementById('after');a.innerHTML=`<div class="card"><div class="say">${mon(me.av,ok?'yay':'sad')}<div class="fill"><h3>${ok?['Yes!','Spot on!','You got it!','Nice one!'][run.i%4]+' +'+pts:i<0?'Out of time!':'Not this time'}</h3>${ok||n.q.kind==='flags'?'':`<p>It was ${e(n.q.right)}.</p>`}</div></div>${gl?'<div id="tower"></div><p id="gsay" role="status" style="text-align:center"></p>':''}${wait?'<div id="gate" style="display:grid;gap:8px"></div>':`<button class="go" id="next" data-do="next">${last?'See the results':roundOver()?'See the round scores':'Next question'}</button>`}${gl?'':'<div data-live="race5"></div>'}</div>`;if(gl)GLOOP.draw(document.getElementById('tower'),n.held,mon);live();if(gl&&!wait)setTimeout(()=>{if(run?.now===n){reveal();const b=document.getElementById('next');if(b&&run.over)b.textContent='See the result'}},450);if(document.getElementById('gate'))cd=setInterval(gate,40);a.scrollIntoView({block:'end',behavior:'smooth'});document.getElementById('next')?.focus({preventScroll:true})};

const act={
 mute(b){mute=!mute;ls('fq.mute',mute);if(mute)hush?.pause();else{try{fresh()}catch{}wake();sfx.yes()}toast(mute?'Sound off':'Sound on. If you hear nothing, turn the volume up.');b.innerHTML=ico(mute?'mute':'sound');b.setAttribute('aria-label',mute?'Turn sound on':'Turn sound off')},
 home(){form=null;S.home()},profile(){form=null;S.profile()},setup:()=>S.setup(),board:()=>S.board(),finish:()=>S.finish(),review:()=>S.review(),
 av(b){form.av=+b.dataset.i;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b)},
 junior(){form.name=document.getElementById('name').value;form.junior=!form.junior;S.profile()},
 fresh(){form={name:'',av:B.int(Math.random,0,11),junior:false,isNew:true};S.profile();document.getElementById('name').focus()},
 be(b){const p=N.players[b.dataset.id];if(!p)return;me={id:b.dataset.id,name:p.name,av:p.av,junior:!!p.junior};ls('fq.me',me);form=null;const c=hashCode();c&&!mine[c]?enter(c):S.home()},
 sub(b){const bit=1<<b.dataset.i;setup.mask=setup.mask===B.ALL?bit:setup.mask^bit;const y=scrollY;S.setup();scrollTo(0,y)},allsubs(){setup.mask=B.ALL;S.setup()},
 lives(b){setup.lives=+b.dataset.i;const y=scrollY;S.setup();scrollTo(0,y)},
 game(b){setup.game=b.dataset.i;const y=scrollY;S.setup();scrollTo(0,y)},
 rounds(b){setup.rounds=+b.dataset.i;const y=scrollY;S.setup();scrollTo(0,y)},
 len(b){setup.len=+b.dataset.i;const y=scrollY;S.setup();scrollTo(0,y)},level(b){setup.level=+b.dataset.i;const y=scrollY;S.setup();scrollTo(0,y)},
 create(){setup.mask?create():toast('Pick at least one subject')},again(){const g=B.decode(code);setup=g.rounds===B.GLOOP?{...setup,mask:g.mask,level:g.level,lives:B.livesOf(g),game:'gloop'}:{...setup,game:'quiz',mask:g.mask,len:g.len,level:g.level,rounds:g.rounds};create()},
 enter(b){enter(b.dataset.code)},
 start(){const g=N.games[code];if(g)N.put('games',code,{by:g.by,av:g.av,pid:g.pid,created:g.created,live:Date.now()+3600});if(!run)countdown(false,3600)},solo(){countdown(true)},
 skip(){const g=N.games[code];if(g)N.put('games',code,{...g,skip:run.i});gate()},
 pick(b){answer(+b.dataset.i)},next(){onward()},go(){play()},
 resume(){const o=ls('fq.run');code=o.code;run={ids:B.list(B.decode(code)),i:o.i,score:o.score,right:o.right,streak:o.streak||0,best:o.best||0,solo:o.solo,from:o.from||0,fromRight:o.fromRight||0,w:o.w||0,log:[]};run.tip=isGloop(code)&&run.w>=lastStep();N.join(code);rejoin()},
 period(b){period=b.dataset.i;S.board()},
 remove(b){const i=b.dataset.id;if(armed!==i){armed=i;live();setTimeout(()=>{armed='';live()},3500);return}armed='';for(const k in N.scores)if(N.scores[k].pid===i)N.del('scores',k);N.del('players',i);for(const c in mine)if(mine[c].pid===i)delete mine[c];ls('fq.mine',mine);if(me.id===i){me=null;ls('fq.me',null);form=null;S.profile()}},
 async share(b){const url=b.dataset.url;try{if(navigator.share)await navigator.share({title:'Family quiz night',text:'Join my quiz: '+code,url});else{await navigator.clipboard.writeText(url);toast('Link copied')}}catch{}}
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-do]');if(!b||b.disabled)return;const k=b.dataset.do;if(k!=='pick'&&k!=='mute')sfx.tap();act[k](b)});
document.addEventListener('keydown',ev=>{if(screen==='play'&&!run.now.done&&/^[1-4a-d]$/i.test(ev.key)){const i='1234'.indexOf(ev.key)>=0?ev.key-1:'abcd'.indexOf(ev.key.toLowerCase());if(i<run.now.opts.length)answer(i)}});
addEventListener('hashchange',()=>{const c=hashCode();if(c&&me&&screen!=='play')enter(c)});
N.on(()=>{const c=app.querySelector('[data-live=chips]');if(c)c.hidden=!c.innerHTML});
N.start();const c=hashCode();if(!me)S.profile();else if(c&&!mine[c]?.done)enter(c);else S.home();
}
