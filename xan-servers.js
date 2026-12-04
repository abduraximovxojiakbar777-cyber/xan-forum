/* XAN FAMILY — server tanlash, statistika kartalari va chap dock. index.html dagi asosiy skriptdan KEYIN ulanadi */
(()=>{
const SV=Array.from({length:16},(_,i)=>({id:'s'+(i+1),name:'Server '+(i+1)})); // nomlarni shu yerda o'zgartiring
let cur=ls.get('xan-srv')||'all',open=false,TAG=null;
const nameOf=()=>cur==='all'?'Barcha serverlar':(SV.find(s=>s.id===cur)||{name:'Server'}).name;
const vis=t=>cur==='all'||!t.server||t.server===cur;
const _r=render;
render=function(){
  const all=S.topics;
  if(TAG)all.forEach(t=>{if(!t.server&&!TAG.b.has(t.id)&&t.posts[0]&&t.posts[0].by===me)t.server=TAG.s});
  S.topics=all.filter(vis);
  try{_r()}finally{S.topics=all}
  deco();
};
const DAY=864e5;
const ser=ts=>{const a=Array(7).fill(0),n=Date.now();ts.forEach(t=>{const d=Math.floor((n-t)/DAY);if(d>=0&&d<7)a[6-d]++});return a};
const spark=a=>{const m=Math.max(1,...a),p=a.map((v,i)=>`${i*100/6},${34-v/m*30}`).join(' ');return `<svg viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><polyline points="${p}" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
function stats(){
  const T=S.topics.filter(vis),P=T.flatMap(t=>t.posts.map(p=>p.ts)),Tt=T.map(t=>t.posts[0]?t.posts[0].ts:0),Uj=S.users.map(u=>u.joined||0).filter(Boolean),on=S.users.filter(u=>Date.now()-u.seen<12e4).length;
  const card=(l,v,ts)=>{const a=ser(ts),n=a.reduce((x,y)=>x+y,0);return `<div class="pn card stc"><p>${l}</p><h3>${v}</h3><div class="ch">${n?`↗ +${n} <span class="mut">7 kunda</span>`:''}</div>${spark(a)}</div>`};
  return `<div class="stats">${card("A'zolar",S.users.length,Uj)}${card('Mavzular',T.length,Tt)}${card('Xabarlar',P.length,P)}<div class="pn card stc"><p>Hozir online</p><h3>${on}</h3><div class="ch">● jonli</div></div></div>`;
}
function deco(){
  const dk=document.querySelector('.dock');if(dk)dk.hidden=!ok();
  const h=document.querySelector('.hero h1');if(!h)return;
  h.insertAdjacentHTML('afterend',`<div class="srv ${open?'o':''}"><button class="srv-b" data-a="srvt"><span class="d"></span><b>${esc(nameOf())}</b><i>▾</i></button><div class="srv-g"><button class="all ${cur==='all'?'on':''}" data-a="srv" data-id="all">Barcha serverlar</button>${SV.map(s=>`<button class="${cur===s.id?'on':''}" data-a="srv" data-id="${s.id}">${esc(s.name)}</button>`).join('')}</div></div>`);
  const c=document.querySelector('.cols2');
  if(c&&!view.cat&&!view.topic&&!view.pg)c.insertAdjacentHTML('beforebegin',stats());
}
A.srvt=()=>{open=!open;render()};
A.srv=d=>{cur=d.id;open=false;ls.set('xan-srv',cur);view.cat=null;view.topic=null;view.nt=false;render()};
const _s=A.send;
A.send=async d=>{TAG=cur!=='all'&&d.k!=='rp'?{s:cur,b:new Set(S.topics.map(t=>t.id))}:null;try{await _s(d)}finally{TAG=null}};
const ic=p=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const DK=[['home','Bosh sahifa','<path d="M3 10.5 12 3l9 7.5V21H3z"/>'],['search','Qidiruv','<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'],['settings','Sozlamalar','<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'],['theme','Kun / tun','<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'],['logout','Chiqish','<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>']];
document.body.insertAdjacentHTML('beforeend',`<nav class="dock" hidden aria-label="Navigatsiya">${DK.map(([a,t,p])=>`<button data-a="${a}" title="${t}" aria-label="${t}">${ic(p)}</button>`).join('')}</nav>`);
render();
})();
