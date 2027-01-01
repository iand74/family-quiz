/* The gloop game's picture: one rising platform per player above a big pot of gloop.
   GLOOP.draw(el, rows, mon) builds it; GLOOP.update(el, rows, mon) raises, tips and drops players.
   A row is {id, name, av, w (wrong answers so far), out (fell in)}. */
{
/* GLOOP.LAST is the step that tips: one less than the number of lives. Platforms climb from 154 up to 6 whatever the number. */
const last=()=>window.GLOOP.LAST,top=w=>154-148*Math.min(1,w/last()),MC=['#173fae','#9d0f3d','#08704a','#b34b00','#5f1fc0','#087380','#ad1f55','#4a3120','#24243c','#3f7010','#a01424','#8c6400'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const size=n=>({col:360/n,m:Math.min(58,360/n-5)});
const faller=(r,x,m,mon,drop)=>`<g transform="translate(${x} 0)" data-f="${esc(r.id)}"><g class="${drop?'plunge':'bob'}" style="--up:${(6-206-m*.35).toFixed(0)}px">${mon(r.av,'sad',`x="${-m/2}" y="${206-m*.72}" width="${m}" height="${m*1.1}"`)}<path class="goo" d="M${-m*.34} ${208-m*.62}q${m*.34} ${-m*.24} ${m*.68} 0v${m*.2}q${-m*.06} ${m*.16} ${-m*.12} 0v${-m*.06}q${-m*.08} ${-m*.05} ${-m*.14} ${m*.04}v${m*.12}q${-m*.06} ${m*.12} ${-m*.12} 0v${-m*.14}q${-m*.1} ${-m*.06} ${-m*.16} 0v${m*.06}q${-m*.07} ${m*.1} ${-m*.14} 0z" fill="#8ae234"/></g></g>`;
const splash=x=>{let h='';for(let i=0;i<20;i++){const a=(-90+(i-9.5)*8)*Math.PI/180,d=50+((i*37)%60);h+=`<circle class="blob" cx="${x}" cy="200" r="${4+i%4*2}" fill="${i%3?'#8ae234':'#5cb81a'}" style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*1.5).toFixed(0)}px;--z:${(Math.cos(a)*d*1.7).toFixed(0)}px"/>`}return`<g class="splash">${h}<ellipse class="ripple" cx="${x}" cy="206" rx="34" ry="7" fill="none" stroke="#d5ff9e" stroke-width="4"/><path class="crown" d="M${x-38} 208q-8-46-20-58 20 10 26 34 2-44-4-66 20 26 22 62 8-40 20-58-4 30 0 60 10-24 30-34-16 20-22 60z" fill="#8ae234"/></g>`};
const draw=(el,rows,mon)=>{const n=Math.max(1,rows.length),{col,m}=size(n);el._ids=rows.map(r=>r.id).join();el._last=last();el._s={};
 const label=rows.map(r=>`${r.name}: ${r.out?'in the gloop':r.w>=last()?'on the last ledge':`step ${r.w||0} of ${last()}`}`).join(', ');
 el.innerHTML=`<svg class="gloop" viewBox="0 -70 360 328" role="img" aria-label="${esc(label)}"><path fill="#bfe6ff" d="M0-70h360v328H0z"/><path fill="#dff3ff" d="M34 40q4-16 22-12 12-14 28 0 18-2 18 12zM250 26q4-14 18-10 12-12 24 2 16-2 16 8z"/>${Array.from({length:Math.max(0,last()-1)},(_,i)=>`<path d="M0 ${top(i+1).toFixed(1)}h360" stroke="#fff" stroke-width="2" opacity=".7"/>`).join('')}<path d="M0 6h360" stroke="#d91f5a" stroke-width="3" stroke-dasharray="9 8"/>
 ${rows.map((r,i)=>{const x=col*(i+.5),w=Math.min(64,col-4),cut=Math.max(3,Math.floor(w/7.6)),nm=r.name.length>cut?r.name.slice(0,cut-1)+'…':r.name;return`<g transform="translate(${x} 0)"><g class="lift" data-l="${esc(r.id)}"><path d="M${-w*.36} 4h${w*.72}v300h${-w*.72}z" fill="${MC[(+r.av||0)%12]}"/><path d="M${w*.16} 4h${w*.2}v300h${-w*.2}z" fill="#000" opacity=".18"/><g class="ledge"><path d="M${-w/2} 0h${w}q0 13-10 13h${-w+20}q-10 0-10-13z" fill="#fff"/><g class="rider">${mon(r.av,'',`x="${-m/2}" y="${-m*1.07}" width="${m}" height="${m*1.1}"`)}</g></g><text y="28" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${esc(nm)}</text></g></g>`}).join('')}
 <ellipse cx="180" cy="206" rx="178" ry="15" fill="#5cb81a"/><ellipse cx="180" cy="208" rx="168" ry="11" fill="#8ae234"/>
 <clipPath id="gc"><path d="M0-130h360v340H0z"/></clipPath><g class="in" clip-path="url(#gc)"></g><g class="fx"></g>
 <path d="M2 208q178 26 356 0l-10 50H12z" fill="#3b3b58"/><path d="M2 208q178 26 356 0v9q-178 27-356 0z" fill="#56567a"/><path d="M40 219q-2 22 8 22t8-21zM214 226q-2 20 7 20t7-20zM300 221q-1 16 6 16t6-17z" fill="#8ae234"/>
 ${[70,140,205,290].map((x,i)=>`<circle class="bubble" cx="${x}" cy="207" r="${5+i%3*2}" fill="#b6f26a" style="animation-delay:${i*.6}s"/>`).join('')}</svg>`;
 rows.forEach(r=>set(el,r,rows,mon,false))};
/* returns the ids of players who have just fallen */
const set=(el,r,rows,mon,live)=>{const i=rows.indexOf(r),{col,m}=size(rows.length),x=col*(i+.5),g=el.querySelector(`[data-l="${CSS.escape(r.id)}"]`),was=el._s[r.id]||{},w=Math.min(last(),+r.w||0),out=!!r.out;if(!g)return false;
 el._s[r.id]={w,out};g.style.transform=`translateY(${top(w)}px)`;g.classList.toggle('tipping',w>=last()&&!out);g.querySelector('.rider').style.display=out?'none':'';
 if(out&&!was.out){el.querySelector('.in').insertAdjacentHTML('beforeend',faller(r,x,m,mon,live));if(live&&!still()){const f=el.querySelector('.fx');setTimeout(()=>{f.insertAdjacentHTML('beforeend',splash(x));const s=f.lastElementChild;setTimeout(()=>s.remove(),1500)},850)}return live}return false};
const update=(el,rows,mon)=>{const ids=rows.map(r=>r.id).join();if(el._ids!==ids||el._last!==last()){const old=el._s||{};draw(el,rows.map(r=>({...r,...(old[r.id]||{})})),mon)}return rows.filter(r=>set(el,r,rows,mon,true)).map(r=>r.id)};
window.GLOOP={LAST:2,draw,update};
}
