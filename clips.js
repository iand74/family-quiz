/* Animated clips. makeClip(number, level) plans one; .svg is its first frame and .frame(t, root) draws it at t milliseconds. */
{
const E=(e,s)=>`<svg x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" viewBox="0 0 36 36">${PICS.em[e]}</svg>`;
const at=(n,x,y,k=1,r=0)=>n&&n.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${Math.max(.001,k).toFixed(3)})`);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t<.5?2*t*t:1-2*(1-t)**2;
const COL=[['Red','#e02b3c'],['Blue','#2b62f0'],['Green','#129a5c'],['Yellow','#ffc400']],ORD=['first','second','third','fourth','fifth','sixth'];
const wrap=(bg,inner)=>`<svg viewBox="0 0 360 220" role="img" aria-label="An animated clip">${bg}${inner}</svg>`;
const sky='<path fill="#bfe6ff" d="M0 0h360v220H0z"/>',nums=(v,B,r,min=0)=>{const s=new Set();while(s.size<3){const x=v+B.int(r,-3,3);if(x!==v&&x>=min)s.add(x)}return[...s].map(String)};
const G=(root,k)=>root.querySelectorAll('.'+k);

const KIND=[
/* cups */(r,B,lv)=>{const n=3+lv*2,step=620-lv*110,start=B.int(r,0,2),sw=[];let pos=[0,1,2];for(let i=0;i<n;i++){const a=B.int(r,0,2),b=(a+B.int(r,1,2))%3;sw.push([a,b])}
 const X=[75,180,285];const trace=[pos.slice()];for(const[a,b]of sw){const p=trace.at(-1).slice();const i=p.indexOf(a),j=p.indexOf(b);p[i]=b;p[j]=a;trace.push(p)}
 const names=['Left','Middle','Right'],end=trace.at(-1)[start];
 return{q:'Which cup is the ball under?',right:names[end],wrong:names.filter((_,i)=>i!==end),dur:1900+n*step+300,
 svg:wrap('<path fill="#0d7a55" d="M0 0h360v220H0z"/><path fill="#8a4b22" d="M0 172h360v48H0z"/><path fill="#a96232" d="M0 172h360v10H0z"/>',`<g class="b"><circle r="13" fill="#ffc400" stroke="#22123f" stroke-width="3"/></g>`+[0,1,2].map(()=>'<g class="c"><path d="M-34 38L-25-38h50L34 38z" fill="#e02b3c"/><path d="M-34 38L-25-38h16L-14 38z" fill="#ff6070"/><path d="M-36 30h72v12h-72z" fill="#fff"/></g>').join('')),
 frame(t,root){const c=G(root,'c'),b=G(root,'b')[0],lift=t<1500?Math.sin(cl(t/1500)*Math.PI)*62:0;at(b,X[start],162);b.style.opacity=t<1600?1:0;const u=(t-1800)/step,k=cl(Math.floor(u),0,n-1),f=ease(cl(u-k));
  for(let i=0;i<3;i++){const p=u<0?trace[0][i]:trace[k][i],q=u<0?p:trace[k+1][i],mv=p!==q;at(c[i],X[p]+(X[q]-X[p])*f,134-(i===start?lift:0)+(mv?Math.sin(f*Math.PI)*(q>p?22:-26):0))}}}},
/* race */(r,B,lv)=>{const T=5200,rank=B.shuffle([0,1,2,3],r),fin=[];rank.forEach((c,i)=>fin[c]=T*(.8+i*(.075-lv*.012)));const w=[0,1,2,3].map(()=>[r()*6,B.int(r,2,3),.05+r()*.07]);const want=lv===1?0:B.int(r,0,3);
 return{q:want===3?'Which car came last?':want?`Which car came ${ORD[want]}?`:'Which car won the race?',right:COL[rank[want]][0],wrong:rank.filter((_,i)=>i!==want).map(c=>COL[c][0]),dur:T+500,
 svg:wrap('<path fill="#3ba55d" d="M0 0h360v220H0z"/><path fill="#4a4a57" d="M0 18h360v184H0z"/>'+[64,110,156].map(y=>`<path d="M0 ${y}h360" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>`).join('')+[...Array(24)].map((_,i)=>`<path fill="${(i+(i/12|0))%2?'#fff':'#16161d'}" d="M${300+(i/12|0)*8} ${18+i%12*15.34}h8v15.34h-8z"/>`).join(''),
  COL.map(c=>`<g class="k"><path d="M-26-8q2-3 9-3l6-9h16l9 9q11 1 12 8v8h-52z" fill="${c[1]}" stroke="#16161d" stroke-width="2"/><path d="M-8-10l4-7h8l6 7z" fill="#dff3ff"/><circle cx="-14" cy="6" r="7" fill="#16161d"/><circle cx="14" cy="6" r="7" fill="#16161d"/><circle cx="-14" cy="6" r="3" fill="#ccc"/><circle cx="14" cy="6" r="3" fill="#ccc"/></g>`).join('')),
 frame(t,root){G(root,'k').forEach((k,i)=>{const p=t/fin[i],[a,f,m]=w[i];const x=p<1?p+Math.sin(p*Math.PI*f+a)*m*Math.sin(p*Math.PI):p;at(k,30+x*270,45+i*46+Math.sin(t/60+i)*.8)})}}},
/* fish */(r,B,lv)=>{const n=B.int(r,3,4+lv*2),m=3+lv*2,T=6500;const F=B.shuffle([...Array(n).fill('🐠'),...[...Array(m)].map(()=>['🐟','🐙','🐟'][B.int(r,0,2)])],r).map((e,i,L)=>({e,t0:i/L.length*(T-2600)+r()*200,y:B.int(r,28,178),d:r()<.5?1:-1,s:2100+r()*500}));
 return{q:'How many yellow fish swam past?',right:String(n),wrong:nums(n,B,r,1),dur:T+200,svg:wrap('<path fill="#0b6fb3" d="M0 0h360v220H0z"/><path fill="#0a5c96" d="M0 90q90-26 180 0t180 0v130H0z"/><path fill="#e8c67a" d="M0 200q90-16 180 0t180 0v20H0z"/>',F.map(f=>`<g class="f">${E(f.e,44)}</g>`).join('')),
 frame(t,root){G(root,'f').forEach((g,i)=>{const f=F[i],p=(t-f.t0)/f.s,x=-30+p*420;g.setAttribute('transform',`translate(${f.d>0?x:360-x} ${f.y+Math.sin(t/160+i)*5}) scale(${f.d>0?-1:1} 1)`)})}}},
/* tray */(r,B,lv)=>{const n=4+lv,L=B.shuffle(PICS.objects.filter(o=>o[2]<3),r),on=L.slice(0,n),off=L.slice(n),neg=lv>1&&r()<.5;const T=3200+n*500;
 return{q:neg?'Which of these was NOT there?':'Which of these did you see?',right:(neg?off:on)[0][1],wrong:(neg?on:off).slice(neg?0:0,3).map(o=>o[1]),dur:T+700,svg:wrap('<path fill="#d91f5a" d="M0 0h360v220H0z"/><rect x="20" y="18" width="320" height="184" rx="24" fill="#fff"/>',on.map(o=>`<g class="o">${E(o[0],62)}</g>`).join('')+'<path class="cv" fill="#22123f" d="M0-220h360V0q-30 14-60 0t-60 0-60 0-60 0-60 0-60 0z"/>'),
 frame(t,root){const top=Math.ceil(n/2);G(root,'o').forEach((g,i)=>{const row=i<top?0:1,c=row?i-top:i,w=row?n-top:top;at(g,180+(c-(w-1)/2)*76,66+row*88,ease(cl((t-i*90)/300)))});at(G(root,'cv')[0],0,ease(cl((t-T)/500))*222)}}},
/* parade */(r,B,lv)=>{const n=3+lv,L=B.shuffle(PICS.animals.filter(a=>a[2]<3),r).slice(0,Math.max(n,4)+0),seq=L.slice(0,n),S=1250-lv*150,w=B.int(r,0,n-1);
 return{q:w===n-1?'Which animal came last?':`Which animal came ${ORD[w]}?`,right:seq[w][1],wrong:B.shuffle(L.filter(a=>a!==seq[w]),r).slice(0,3).map(a=>a[1]),dur:n*S+200,svg:wrap(sky+'<path fill="#5fbf4a" d="M0 150q90-30 180 0t180 0v70H0z"/>',seq.map(a=>`<g class="o">${E(a[0],110)}</g>`).join('')),
 frame(t,root){G(root,'o').forEach((g,i)=>{const p=(t-i*S)/S;at(g,420-p*480,118-Math.abs(Math.sin(p*Math.PI*3))*22)})}}},
/* bounces */(r,B,lv)=>{const n=B.int(r,4,5+lv*3),d=[...Array(n)].map(()=>430+r()*(420-lv*60)),cum=[260];d.forEach(x=>cum.push(cum.at(-1)+x));const T=cum[n-1]+500;
 return{q:'How many times did the ball bounce on the ground?',right:String(n),wrong:nums(n,B,r,1),dur:Math.round(T+100),svg:wrap(sky+'<path fill="#e36a1c" d="M0 186h360v34H0z"/>','<ellipse class="sh" rx="20" ry="5" fill="#22123f" opacity=".3"/><g class="o">'+E('⚽',42)+'</g>'),
 frame(t,root){let y,x=20+390*cl(t/T);if(t<cum[0])y=165-80*(1-(t/cum[0])**2);else{let i=0;while(i<n-1&&t>cum[i+1])i++;const p=(t-cum[i])/(i===n-1?700:d[i]);const h=(i===n-1?700:d[i])/5.4;y=165-4*h*p*(1-p)}at(G(root,'o')[0],x,Math.min(165,y),1,t/4);const s=G(root,'sh')[0];s.setAttribute('cx',x);s.setAttribute('cy',188)}}},
/* bus */(r,B,lv)=>{let c=B.int(r,1,4);const s0=c,st=[];for(let i=0;i<2+lv;i++){const off=B.int(r,0,Math.min(c,2+(lv>1))),on=B.int(r,off?0:1,3);st.push([off,on]);c+=on-off}const S=2100-lv*150,T=1500+st.length*S;
 const man=(k,f)=>`<g class="${k}"><circle cy="-13" r="7" fill="#f3b98a"/><path d="M-8 12v-10q0-7 8-7t8 7v10z" fill="${f}"/></g>`;
 return{q:'How many people are on the bus at the end?',right:String(c),wrong:nums(c,B,r),dur:T+300,svg:wrap(sky+'<path fill="#4a4a57" d="M0 168h360v52H0z"/><path fill="#c9c9d2" d="M0 160h360v10H0z"/>','<g class="bus"><rect x="-92" y="-62" width="184" height="84" rx="12" fill="#e02b3c"/><path d="M-80-50h150v32h-150z" fill="#dff3ff"/><path d="M54-50h26v62h-26z" fill="#22123f"/><circle cx="-54" cy="24" r="15" fill="#16161d"/><circle cx="42" cy="24" r="15" fill="#16161d"/><text class="n" x="-12" y="8" text-anchor="middle" font-size="21" font-weight="800" fill="#fff"></text></g>'+st.map(([a,b])=>`<g>${man('x',"#ff7a1a").repeat(a)}${man('i',"#2b62f0").repeat(b)}</g>`).join('').replace(/<g>/g,'<g class="s">')),
 frame(t,root){const bus=G(root,'bus')[0];at(bus,150+Math.sin(t/90),140);G(root,'n')[0].textContent=t<1400?s0+' on board':'';G(root,'s').forEach((g,i)=>{const u=(t-1500-i*S)/S,X=g.querySelectorAll('.x'),I=g.querySelectorAll('.i');
  X.forEach((m,j)=>{const p=cl((u-j*.09)/.42);m.style.opacity=u>j*.09&&p<1?1:0;at(m,216+p*130,146+0*Math.sin(p*9))});I.forEach((m,j)=>{const p=cl((u-.42-j*.1)/.34);m.style.opacity=u>.05&&u<1&&p<1?1:0;at(m,262+j*24-p*(46+j*24),194-p*48)})})}}},
/* lights */(r,B,lv)=>{const n=3+lv,seq=[];for(let i=0;i<n;i++){let c;do c=B.int(r,0,3);while(c===seq.at(-1));seq.push(c)}const S=900-lv*110,w=B.int(r,0,n-1),X=[[110,65],[250,65],[110,155],[250,155]];
 return{q:w===n-1?'Which colour lit up last?':`Which colour lit up ${ORD[w]}?`,right:COL[seq[w]][0],wrong:COL.filter((_,i)=>i!==seq[w]).map(c=>c[0]),dur:500+n*S+200,svg:wrap('<path fill="#22123f" d="M0 0h360v220H0z"/>',COL.map((c,i)=>`<g class="o"><circle r="40" fill="${c[1]}"/><circle class="h" r="40" fill="none" stroke="#fff" stroke-width="7"/><circle cx="-13" cy="-14" r="8" fill="#fff" opacity=".5"/></g>`).join('')),
 frame(t,root){const u=(t-500)/S,k=Math.floor(u),on=u>=0&&k<n&&u-k<.68?seq[k]:-1;G(root,'o').forEach((g,i)=>{at(g,...X[i],i===on?1.12:.92);g.style.opacity=i===on?1:.28;g.children[1].style.opacity=i===on?1:0})}}}];
window.makeClip=(i,lv)=>{const B=window.BANK;return KIND[i%8](B.rng('clip'+i),B,lv)};
window.CLIP_KINDS=KIND.length;
}
