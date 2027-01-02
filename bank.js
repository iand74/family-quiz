/* Turns the written questions and the pictures into subject pools, and a game code into a fixed list of questions. */
{
const P=window.PICS,W=window.WRITTEN;
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=seed=>{let a=typeof seed==='string'?hash(seed):seed;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const shuffle=(L,r)=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=r()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};
const int=(r,a,b)=>a+(r()*(b-a+1)|0);
const others=(L,not,n,r)=>shuffle([...new Set(L)].filter(x=>x!==not),r).slice(0,n);

const SUBJECTS=[['animals','Animals','🦒'],['geo','Geography','🌕'],['science','Science and space','🚀'],['history','History','🏰'],['sport','Sport','🏆'],['music','Music','🎸'],['film','Film and TV','👻'],['food','Food and drink','🍓'],['books','Books and stories','📖'],['xmas','Christmas','🎄'],['world','Flags and maps','🗽'],['pics','Picture puzzles','🔍'],['clips','Watch the clip','🚗'],['numbers','Numbers','🔢'],['shop','Shopping','🛒'],['logos','Logos and brands','🏷️'],['langs','Foreign languages','💬']];

const near=(right,r,step=1)=>{const s=new Set();let k=0;while(s.size<3&&k++<60){const v=right+int(r,-4,4)*step;if(v!==right&&v>=0)s.add(v)}return[...s]};
const roman=n=>[[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].reduce((o,[v,c])=>{while(n>=v){o+=c;n-=v}return o},'');
const clock=(h,m)=>{const ha=(h%12+m/60)*30,ma=m*6;return`<svg viewBox="0 0 200 200" role="img" aria-label="A clock face"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#22123f" stroke-width="8"/>${[...Array(12)].map((_,i)=>{const a=(i+1)*Math.PI/6;return`<text x="${100+72*Math.sin(a)}" y="${107-72*Math.cos(a)}" text-anchor="middle" font-size="20" font-weight="800" fill="#22123f">${i+1}</text>`}).join('')}<path d="M100 100V56" stroke="#22123f" stroke-width="9" stroke-linecap="round" transform="rotate(${ha} 100 100)"/><path d="M100 100V32" stroke="#d91f5a" stroke-width="6" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="7" fill="#22123f"/></svg>`};
const t2=(h,m)=>h+':'+String(m).padStart(2,'0');
const money=p=>p<100?p+'p':p%100?`£${(p/100).toFixed(2)}`:`£${p/100}`;

const NUM=[
 [1,r=>{const a=int(r,2,10),b=int(r,3,10);return[`What is ${a} × ${b}?`,a*b,[a*(b+1),a*(b-1),a*b+int(r,1,3)*2+1].map((x,i,L)=>L.indexOf(x)<i?x+11:x)]}],
 [1,r=>{const a=int(r,12,60),b=int(r,5,38);return[`What is ${a} + ${b}?`,a+b,[a+b+10,a+b-10,a+b+1]]}],
 [1,r=>{const h=int(r,1,12),m=int(r,0,3)*15;return['What time does the clock show?',t2(h,m),[t2(h%12+1,m),t2(h,(m+30)%60),t2((h+4)%12+1,(m+15)%60)],clock(h,m)]}],
 [1,r=>{const n=int(r,7,16),pts=[];let g=0;while(pts.length<n&&g++<2000){const x=int(r,20,300),y=int(r,20,160);if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>30))pts.push([x,y])}const k=pts.length;return['How many stars are there?',k,[k+1,k-1,k+2],`<svg viewBox="0 0 320 180" role="img" aria-label="Scattered stars">${pts.map(p=>`<svg x="${p[0]-13}" y="${p[1]-13}" width="26" height="26" viewBox="0 0 36 36">${P.em['⭐']}</svg>`).join('')}</svg>`]}],
 [2,r=>{const p=[10,20,25,50,75][int(r,0,4)],b=int(r,2,15)*20;const v=b*p/100;return[`What is ${p}% of ${b}?`,v,[v+10,v*2,v+5]]}],
 [2,r=>{const a=int(r,1,12),d=int(r,3,9),k=int(r,0,1);const s=k?[0,1,2,3].map(i=>(a%3+1)*2**i):[0,1,2,3].map(i=>a+d*i);const v=k?s[3]*2:s[3]+d;return[`What comes next: ${s.join(', ')}…?`,v,[v+1,v-2,v+(k?4:d)]]}],
 [2,r=>{const c=int(r,3,95)*5+int(r,0,1)*100;const n=c<500?500:1000,v=n-c;return[`You buy something for ${money(c)} and pay with a ${money(n)} note. What change do you get?`,money(v),[money(v+10),money(v+100),money(Math.max(5,v-5)===v?v+20:Math.max(5,v-5))]]}],
 [2,r=>{const a=int(r,6,25),h=int(r,2,6);return[`A train goes ${a*10} km every hour. How far does it go in ${h} hours?`,`${a*10*h} km`,[`${a*10*(h+1)} km`,`${a*10*h+50} km`,`${a*10+h} km`]]}],
 [3,r=>{const n=int(r,14,99);return[`Which number is ${roman(n)} in Roman numerals?`,n,near(n,r,int(r,0,1)?1:10)]}],
 [3,r=>{const n=int(r,11,25);return[`What is ${n} squared?`,n*n,[n*n+n,(n+1)**2-2,n*n-10]]}]];

NUM.push(
 [1,r=>{const a=int(r,20,60),b=int(r,3,19);return[`What is ${a} − ${b}?`,a-b,[a-b+10,a-b+1,a-b-1]]}],
 [1,r=>{const a=int(r,6,40)*2;return[`What is half of ${a}?`,a/2,[a/2+1,a/2+5,a/2-1]]}],
 [1,r=>{const[n,k]=[['triangle',3],['square',4],['pentagon',5],['hexagon',6],['octagon',8],['rectangle',4],['heptagon',7],['decagon',10]][int(r,0,7)],c=int(r,2,6);return[`How many sides do ${c} ${n}s have altogether?`,k*c,[k*c+k,k*c+1,k*c-1]]}],
 [2,r=>{const b=int(r,3,12),q=int(r,4,15);return[`What is ${b*q} ÷ ${b}?`,q,[q+1,q-1,q+3]]}],
 [2,r=>{const h=int(r,2,9),m=int(r,1,3)*15;return[`How many minutes are in ${h} hours and ${m} minutes?`,h*60+m,[h*60+m+10,h*100+m,(h+1)*60+m]]}],
 [3,r=>{const a=int(r,3,9),b=int(r,4,12),c=int(r,2,9);return[`What is ${a} + ${b} × ${c}?`,a+b*c,[(a+b)*c,a+b*c+c,a+b*c-2]]}]);
/* shopping: goods with price tags to add up, compare and haggle over */
const GOODS=[['🍎','Apple',30,90],['🍌','Banana',20,60],['🍓','Strawberries',150,350],['🥕','Carrot',10,50],['🍍','Pineapple',90,250],['🥐','Croissant',80,220],['🍦','Ice cream',150,400],['🧁','Cupcake',120,300],['🍔','Burger',350,900],['🎈','Balloon',50,200],['🧦','Socks',200,600],['🧤','Gloves',400,1200],['☂️','Umbrella',600,1800],['🎩','Top hat',900,2500],['🧸','Teddy bear',800,2400],['⚽','Football',500,1900],['🕯️','Candle',200,900],['👓','Glasses',1500,6000],['🪁','Kite',700,1800],['🎮','Game controller',2000,5500]];
const cash=p=>p<100?p+'p':'£'+(p/100).toFixed(2);
const pick=(r,n,lo=0,hi=99999,step=10)=>shuffle(GOODS.filter(g=>g[2]>=lo&&g[3]<=hi),r).slice(0,n).map(([e,n,a,b])=>({e,n,p:Math.round((a+r()*(b-a))/step)*step}));
const shelf=L=>{const w=360/L.length,s=Math.min(96,w-14);return`<svg viewBox="0 0 360 200" role="img" aria-label="Shop shelf: ${L.map(g=>`${g.n} ${g.tag||cash(g.p)}`).join(', ')}"><path fill="#ffe1ea" d="M0 0h360v200H0z"/><path fill="#d91f5a" d="M0 0h360v22H0z"/>${[...Array(9)].map((_,i)=>`<path fill="${i%2?'#fff':'#d91f5a'}" d="M${i*40} 20h40v10a20 14 0 0 1-40 0z"/>`).join('')}<path fill="#a96232" d="M0 142h360v12H0z"/><path fill="#8a4b22" d="M0 154h360v46H0z"/>${L.map((g,i)=>{const x=w*(i+.5);return`<svg x="${x-s/2}" y="${142-s}" width="${s}" height="${s}" viewBox="0 0 36 36">${P.em[g.e]}</svg><rect x="${x-w/2+5}" y="159" width="${w-10}" height="31" rx="7" fill="#fff"/><text x="${x}" y="181" text-anchor="middle" font-size="${L.length>3?17:20}" font-weight="900" font-family="Nunito,Arial,sans-serif" fill="#22123f">${g.tag||cash(g.p)}</text>`}).join('')}</svg>`};
const off=(v,r,max=1e9,step=10)=>{const s=new Set;let k=0;while(s.size<3&&k++<99){const x=v+[-10,-5,-3,-2,-1,1,2,3,5,10][int(r,0,9)]*step;if(x>0&&x!==v&&x<max)s.add(x)}return[...s].map(cash)};
const SHOP=[
 [1,r=>{const L=pick(r,2,0,600,10),v=L[0].p+L[1].p;return['How much do these cost altogether?',cash(v),off(v,r),shelf(L)]}],
 [1,r=>{const top=r()<.5,L=pick(r,4);const S=[...L].sort((a,b)=>a.p-b.p),w=S[top?3:0];if(S[0].p===S[1].p)S[1].p+=20;if(S[3].p===S[2].p)S[3].p+=50;return[`Which costs the ${top?'most':'least'}?`,w.n,S.filter(g=>g!==w).map(g=>g.n),shelf(L)]}],
 [1,r=>{const L=pick(r,1,0,400,10),n=L[0].p<100?100:500,v=n-L[0].p;return[`You pay with ${n===100?'a £1 coin':'a £5 note'}. How much change do you get?`,cash(v),off(v,r,n),shelf(L)]}],
 [2,r=>{const L=pick(r,3,0,900,10),v=L.reduce((a,g)=>a+g.p,0);return['How much do all three cost?',cash(v),off(v,r),shelf(L)]}],
 [2,r=>{const L=pick(r,1,200,6000,100),d=[10,20,25,50][int(r,0,3)],was=Math.max(4,Math.round(L[0].p/400)*4)*100,v=was*(100-d)/100;L[0].tag='Was '+cash(was);return[`The sale takes ${d}% off. What is the new price?`,cash(v),[...new Set([cash(was*d/100),cash(v+100),cash(v+50),cash(Math.max(50,v-100)),cash(v+200)])].filter(x=>x!==cash(v)).slice(0,3),shelf(L)]}],
 [2,r=>{const L=pick(r,1,0,400,10),g=L[0],n=int(r,3,9),m=Math.ceil(g.p*n/100)*100,v=Math.floor(m/g.p);return[`You have ${cash(m).replace('.00','')}. How many can you buy?`,v,[v+1,v+2,v-1],shelf(L)]}],
 [3,r=>{const g=pick(r,1,0,400,10)[0],n=int(r,2,4)*3,v=g.p*n*2/3;return[`It is 3 for the price of 2. How much do ${n} cost?`,cash(v),[cash(g.p*n),cash(v+g.p),cash(v-g.p)],shelf([g])]}],
 [3,r=>{const g=pick(r,1,0,400,10)[0],base=int(r,3,9)*10,S=shuffle([2,3,4,5,6,8],r).slice(0,4),D=shuffle([0,4,7,10],r),L=S.map((c,i)=>[`${c} for ${cash(c*(base+D[i]))}`,D[i]]);return['Which pack is the best value for each one?',L.find(x=>!x[1])[0],L.filter(x=>x[1]).map(x=>x[0]),`<svg viewBox="0 0 36 36" role="img" aria-label="${g.n}">${P.em[g.e]}</svg>`]}]];
const numKind=i=>i<300?i%10:10+i%6;
const pool={};
for(const k in W)pool[k]=W[k].split('\n').map((l,i)=>{const[q,...o]=l.slice(1).split('|');return{id:k+':'+i,lv:+l[0],q,right:o[0],wrong:o.slice(1)}});
pool.world=P.countries.flatMap(([cc,n,cap,lv,rg])=>{const sim=P.countries.filter(c=>c[4]===rg&&Math.abs(c[3]-lv)<2&&c[0]!==cc),r=rng(cc),three=k=>shuffle(sim,r).slice(0,3).map(c=>c[k]);
 const L=[{id:'w:f'+cc,lv,q:'Which country has this flag?',right:n,wrong:three(1),pic:{flag:cc}},{id:'w:g'+cc,lv,q:`Which is the flag of ${/^(United|Neth|Phil|Baha|Mald|Gamb|Seyc)/.test(n)?'the ':''}${n}?`,right:cc,wrong:three(0),kind:'flags'}];
 L.push({id:'w:c'+cc,lv:Math.min(3,lv+(cc==='fr'||cc==='gb'?0:lv<2&&!'es it de ie'.includes(cc)?1:0)),q:`What is the capital of ${/^(United|Neth|Phil|Baha|Mald|Gamb|Seyc)/.test(n)?'the ':''}${n}?`,right:cap,wrong:three(2)});
 if(P.shapes[cc])L.push({id:'w:s'+cc,lv:lv,q:'Which country is this shape?',right:n,wrong:three(1),pic:{shape:cc}});return L});
const things=[[P.animals,'What animal is this?'],[P.objects,'What is this?']];
pool.pics=things.flatMap(([L,q])=>L.flatMap(([e,n,lv])=>{const r=rng(n),d=()=>others(L.map(x=>x[1]),n,3,r);return[{id:'p:s'+n,lv,q:q.replace('is this','casts this shadow').replace('What animal','Which animal').replace('What casts','What makes'),right:n,wrong:d(),pic:{shadow:e}},{id:'p:z'+n,lv,q:'What are we zooming out from?',right:n,wrong:d(),pic:{zoom:e}}]})).concat(
 P.rebus.map(([g,lv,em,a])=>({id:'p:r'+a,lv,q:{f:'Which film do these pictures make?',s:'Which saying do these pictures make?',w:'Which word do these pictures make?'}[g],right:a,wrong:others(P.rebus.filter(x=>x[0]===g).map(x=>x[3]),a,3,rng(a)),pic:{row:em}})));
pool.clips=[...Array(528)].map((_,i)=>({id:'c:'+i,lv:1+(i>>3)%3,clip:i}));
pool.numbers=[...Array(528)].map((_,i)=>({id:'n:'+i,lv:NUM[numKind(i)][0],num:i}));
pool.shop=pool.shop.concat([...Array(176)].map((_,i)=>({id:'h:'+i,lv:SHOP[i%8][0],num:i,till:1})));
/* each word is asked both ways in both languages, and by picture where there is one; words that are the same in English are left out */
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
for(const grp in window.LANGS){const L=window.LANGS[grp].split('\n').map(l=>l.split('|'));for(const w of L)for(const[c,lang]of[[1,'French'],[2,'Spanish']]){if(plain(w[c])===plain(w[0]))continue;
 const r=rng(grp+w[0]+lang),three=k=>others(L.filter(x=>plain(x[k])!==plain(w[k])).map(x=>x[k]),w[k],3,r),lv=+w[3],key=grp+'.'+w[0].replace(/\W/g,'')+'.'+lang[0];
 pool.langs.push({id:'l:m'+key,lv,q:`What does the ${lang} word ${w[c]} mean?`,right:w[0],wrong:three(0)},{id:'l:r'+key,lv:Math.max(2,lv),q:`What is the ${lang} word for ${w[0]}?`,right:w[c],wrong:three(c)});
 if(w[4])pool.langs.push({id:'l:p'+key,lv:Math.max(2,lv),q:`What is this called in ${lang}?`,right:w[c],wrong:three(c),pic:{show:w[4]}})}}
const byId={};for(const k in pool)for(const q of pool[k]){q.sub=k;byId[q.id]=q}

/* full question, ready to show: clips and sums are worked out here from their number */
const resolve=id=>{const q=byId[id];if(!q)return null;
 if(q.num!=null&&!q.q){const[t,a,w,svg]=q.till?SHOP[q.num%8][1](rng('shop'+q.num)):NUM[numKind(q.num)][1](rng('num'+q.num));q.q=t;q.right=String(a);q.wrong=w.map(String);if(svg)q.pic={svg}}
 if(q.clip!=null&&!q.q){const c=window.makeClip(q.clip,q.lv);q.q=c.q;q.right=c.right;q.wrong=c.wrong;q.play=c}
 return q};

/* ---- game codes: subjects, length, level, deck and block packed into seven characters ---- */
/* change STAMP whenever questions are added: phones with a different list then refuse the code instead of showing other questions */
const STAMP='k8';
const AB='0123456789ABCDEFGHJKMNPQRSTVWXYZ',LENS=[5,10,15,20];
const pack=(n,len)=>{let s='';for(let i=0;i<len;i++){s=AB[Number(n&31n)]+s;n>>=5n}return s};
const unpack=s=>{let n=0n;for(const c of s){const i=AB.indexOf(c);if(i<0)return null;n=n<<5n|BigInt(i)}return n};
const tidy=s=>s.toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');
const encode=g=>{if(g.rounds===3)g={...g,len:g.lives&3,block:g.block|(g.lives>>2)<<6};const n=BigInt(g.rounds||0)<<32n|BigInt(g.mask)<<15n|BigInt(g.len)<<13n|BigInt(g.level)<<11n|BigInt(g.deck)<<8n|BigInt(g.block);return pack(n<<6n|BigInt(hash(STAMP+n)&63),8)};
/* eight characters. Codes from earlier versions (14 subjects, or seven characters) are still read, but only for the score history */
const ALL=(1<<SUBJECTS.length)-1;
/* how the numbers were packed in each version: stamps, bits for the deck, bits for the subjects */
const LAYOUT=[[[STAMP],3,17],[['k7','k6','k5'],4,16],[['k4','k3'],5,15],[['k'],6,14]];
const decode=s=>{s=tidy(s);const seven=s.length===7;if(!seven&&s.length!==8)return null;let n=unpack(s);if(n===null)return null;const m=seven?7:63,c=Number(n&BigInt(m));n>>=seven?3n:6n;
 const at=seven?((hash('k'+n)&7)===c?3:-1):LAYOUT.findIndex(l=>l[0].some(k=>(hash(k+n)&63)===c));if(at<0)return null;const[,d,w]=LAYOUT[at];let p=0;const take=k=>{const v=Number(n>>BigInt(p)&((1n<<BigInt(k))-1n));p+=k;return v};
 const g={block:take(8),deck:take(d),level:take(2),len:take(2),mask:take(w),rounds:0,old:at>0,code:s};if(!seven)g.rounds=take(2);if(g.rounds===3&&!g.old){g.lives=g.len|(g.block>>6&1)<<2;g.block&=63}return g.mask&&g.level<3&&(g.rounds<3||at<2)?g:null};
/* rounds 0 to 2 mean one to three rounds; 3 means the gloop game, which can last up to 40 questions and keeps its lives where the length and the two unused top bits of the block would be */
const GLOOP=3,LIVES=[6,7,8,9,10],livesOf=g=>LIVES[g.lives]||8,count=g=>g.rounds===GLOOP?40:LENS[g.len]*((g.rounds||0)+1);
const perms={};
const perm=(sub,level,deck,need)=>{let L=pool[sub].filter(q=>level===0?q.lv===1:level===2?q.lv>1:true);const more=L.length<need,key=[sub,level,deck,more].join();return perms[key]??=(()=>{if(more)L=L.concat(pool[sub].filter(q=>!L.includes(q)));return shuffle(L.map(q=>q.id),rng(key))})()};
const list=g=>{const n=count(g),subs=shuffle(SUBJECTS.map(s=>s[0]).filter((_,i)=>g.mask>>i&1),rng('s'+g.deck)),k=subs.length,need=Math.ceil(n/k);
 return[...Array(n)].map((_,i)=>{const x=g.block*n+i,p=perm(subs[x%k],g.level,g.deck,need);return p[(x/k|0)%p.length]})};
/* choose the block of questions this family has met least */
const choose=(set,seen,taken,start)=>{let best=null,cost=1e9;const d0=start??Math.random()*8|0,n=count(set);
 for(let d=0;d<8&&cost;d++)for(let b=0;b<256&&cost;b++){const g={...set,deck:(d0+d)%8,block:b};const L=list(g);if(new Set(L).size<n)continue;let c=0;for(const id of L)c+=seen[id]||0;if(c<cost){const code=encode(g);if(taken(code))continue;cost=c;best={...g,code}}if(b*n>2500||(g.rounds===3&&b>=63))break}
 return best};
/* short result codes for phones that are not connected */
const resultCode=(code,score,right)=>pack(BigInt(Math.min(16383,Math.round(score/10)))<<16n|BigInt(right)<<10n|BigInt(hash(code+score+'/'+right)&1023),6);
const readResult=(s,codes)=>{s=tidy(s);if(s.length!==6)return null;const n=unpack(s);if(n===null)return null;const score=Number(n>>16n)*10,right=Number(n>>10n&63n),c=Number(n&1023n);const code=codes.find(k=>(hash(k+score+'/'+right)&1023)===c);return code?{code,score,right}:null};
window.BANK={LIVES,livesOf,SUBJECTS,ALL,GLOOP,LENS,count,pool,resolve,encode,decode,list,choose,resultCode,readResult,tidy,rng,shuffle,int,hash,total:Object.values(pool).reduce((a,b)=>a+b.length,0)};
}
