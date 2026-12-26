/* Shared data: players, games and scores. Two ways to share it, one interface.
   - On Claude: the page's own database.
   - Anywhere else (GitHub Pages): phones talk directly to each other (WebRTC, through PeerJS) and every phone keeps a copy of the scores. */
{
const KEY='fq.data',KINDS=['players','games','scores'],subs=new Set();
const S={players:{},games:{},scores:{},mode:'starting',canWrite:false,ready:false,online:0,note:''};
let tick=0;const changed=()=>{cancelAnimationFrame(tick);tick=requestAnimationFrame(()=>subs.forEach(f=>f()))};
S.on=f=>subs.add(f);
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
S.ls=ls;
const okDoc=d=>d&&typeof d==='object'&&!Array.isArray(d);

/* ---- Claude database ---- */
const viaClaude=async()=>{
 const[db,user]=await Promise.all([claude.use('db').catch(()=>null),claude.use('user').catch(()=>null)]);
 if(!db){S.mode='alone';S.ready=true;changed();return}
 S.mode='db';S.canWrite=true;
 const can=await user?.can?.('data.write').catch(()=>null);if(can===false)S.canWrite=false;
 S.isOwner=!!(await user?.isOwner?.().catch(()=>false));
 const got=new Set();
 for(const k of KINDS)db.collection(k).onSnapshot(q=>{const m={};for(const d of q.docs)if(okDoc(d.data()))m[d.id]=d.data();S[k]=m;if(!q.metadata.fromCache||q.docs.length)got.add(k);S.ready=got.size===3;changed()},()=>{S.mode='alone';S.canWrite=false;S.ready=true;changed()});
 setTimeout(()=>{if(!S.ready){S.ready=true;S.note='The scoreboard is slow to answer. You can still play.';changed()}},10000);
 const busy={},next={};
 const run=async p=>{if(busy[p])return;busy[p]=1;while(p in next){const d=next[p];delete next[p];let tries=0;for(;;)try{d===null?await db.doc(p).delete():await db.doc(p).set(d);break}catch(e){if(e.code==='unavailable'&&tries++<2){await new Promise(r=>setTimeout(r,500+Math.random()*900));continue}
   if(e.code==='invalid_argument'||e.code==='not_granted'||e.code==='revoked')S.canWrite=false;else S.note='A score could not be saved just now.';changed();break}}delete busy[p]};
 S.put=(k,id,d)=>{S[k]={...S[k],[id]:d};changed();if(S.canWrite){next[k+'/'+id]=d;run(k+'/'+id)}};
 S.del=(k,id)=>{const m={...S[k]};delete m[id];S[k]=m;changed();if(S.canWrite){next[k+'/'+id]=null;run(k+'/'+id)}};
 S.host=()=>{};S.join=async()=>true;changed();
};

/* ---- phone to phone ---- */
const viaPhones=()=>{
 S.mode='phones';S.canWrite=true;S.ready=true;S.isOwner=true;
 const raw=ls(KEY)||{};const all={};for(const k of KINDS)all[k]=raw[k]||{};
 const show=()=>{for(const k of KINDS)S[k]=Object.fromEntries(Object.entries(all[k]).filter(([,d])=>!d.gone));changed()};
 let t=0;const save=()=>{clearTimeout(t);t=setTimeout(()=>ls(KEY,all),200)};
 const conns=new Set(),hubs={};
 const send=(m,not)=>{for(const c of conns)if(c!==not&&c.open)try{c.send(m)}catch{}};
 const clean=x=>/^[\w-]{1,60}$/.test(x);
 const take=(list,from)=>{const fresh=[];for(const m of Array.isArray(list)?list.slice(0,9000):[]){const[k,id,d]=m||[];if(!KINDS.includes(k)||!clean(String(id))||!okDoc(d)||JSON.stringify(d).length>3000)continue;const old=all[k][id];if(old&&(old.at||0)>=(d.at||0))continue;all[k][id]=d;fresh.push([k,id,d])}
  if(fresh.length){save();show();send(fresh,from)}};
 const full=()=>KINDS.flatMap(k=>Object.entries(all[k]).map(([id,d])=>[k,id,d]));
 const wire=c=>{const up=()=>{conns.add(c);S.online=conns.size;c.send(full());changed()};c.open?up():c.on('open',up);c.on('data',d=>take(d,c));const off=()=>{conns.delete(c);S.online=conns.size;changed()};c.on('close',off);c.on('error',off)};
 let lib;const peerjs=()=>lib??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/peerjs.min.js';s.onload=()=>ok(window.Peer);s.onerror=no;document.head.append(s)});
 const opt=window.PEER_OPTIONS;const name=code=>'fquiz7-'+code.toLowerCase();
 S.put=(k,id,d)=>take([[k,id,{...d,at:Math.max(Date.now(),(all[k][id]?.at||0)+1)}]]);
 S.del=(k,id)=>S.put(k,id,{gone:1});
 S.host=async code=>{if(hubs[code])return;hubs[code]=1;try{const Peer=await peerjs();const p=hubs[code]=new Peer(name(code),opt);p.on('connection',wire);p.on('open',()=>{S.hosting=code;S.note='';changed()});p.on('disconnected',()=>{setTimeout(()=>{if(!p.destroyed)p.reconnect()},1500)});p.on('error',e=>{if(e.type==='unavailable-id'){p.destroy();delete hubs[code];setTimeout(()=>S.host(code),4000)}else if(e.type!=='peer-unavailable'){S.note='No internet link right now. Others can still play by typing the code.';changed()}});navigator.wakeLock?.request('screen').catch(()=>{})}catch{delete hubs[code]}};
 let me,want;const dial=async code=>{const Peer=await peerjs();me??=await new Promise((ok,no)=>{const p=new Peer(undefined,opt);p.on('open',()=>ok(p));p.on('error',e=>{if(!p.open)no(e);else p.emit('trouble',e)});p.on('disconnected',()=>setTimeout(()=>{if(!p.destroyed)p.reconnect()},1500))});
  return new Promise(ok=>{const c=me.connect(name(code),{reliable:true}),z=setTimeout(()=>ok(false),9000);const bad=()=>{clearTimeout(z);ok(false)};me.once('trouble',bad);wire(c);c.on('open',()=>{clearTimeout(z);ok(true);S.note='';changed()});c.on('close',()=>{if(want===code)setTimeout(()=>retry(code),2500)})})};
 const retry=async(code,n=0)=>{if(want!==code||n>20||[...conns].some(c=>c.peer===name(code)))return;const ok=await dial(code).catch(()=>false);if(!ok)setTimeout(()=>retry(code,n+1),4000)};
 S.join=async code=>{if(hubs[code])return true;want=code;if([...conns].some(c=>c.open&&c.peer===name(code)))return true;if(all.games[code]&&conns.size)return true;const ok=await dial(code).catch(()=>{me=null;return false});if(!ok)setTimeout(()=>retry(code),4000);return ok};
 show();
};
S.put=(k,id,d)=>{S[k]={...S[k],[id]:d};changed()};S.del=(k,id)=>{const m={...S[k]};delete m[id];S[k]=m;changed()};S.host=()=>{};S.join=async()=>true;
S.start=()=>window.claude?.use?viaClaude():viaPhones();
window.NET=S;
}
