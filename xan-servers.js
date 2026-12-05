/* XAN FAMILY v2 — serverlar, modullar, dock, lightbox. Asosiy skriptdan KEYIN ulanadi */
(()=>{
const DEF=[{id:'server-15',name:'Server 15'},{id:'server-16',name:'Server 16'}],DAY=864e5;
let ADD=[],cur=null,open=false,TAG=null,ch='week',all=false,lastK='',an=true,SL=false,bi=-1;
const SVL=()=>[...DEF,...ADD.filter(s=>!DEF.some(d=>d.id===s.id))],SN=()=>(SVL().find(s=>s.id===cur)||{name:''}).name;
const slug=n=>n.toLowerCase().trim().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'').replace(/-+/g,'-').replace(/^-|-$/g,'');
function route(){const m=location.hash.match(/^#\/servers\/([a-z0-9-]+)/),id=m?m[1]:ls.get('xan-srv2');
 cur=id&&(SVL().some(s=>s.id===id)||!SL)?id:'server-15';if(!m||cur!==id)history.replaceState(null,'','#/servers/'+cur)}
const go=id=>{location.hash='#/servers/'+id};
addEventListener('hashchange',()=>{route();ls.set('xan-srv2',cur);open=false;an=true;view.cat=null;view.topic=null;view.nt=false;view.pg=null;render();scrollTo(0,0)});
fs.collection('servers').onSnapshot(q=>{ADD=[];q.forEach(d=>ADD.push({id:d.id,name:d.data().name,ts:d.data().ts||0}));ADD.sort((a,b)=>a.ts-b.ts);SL=true;route();render()},e=>{SL=true;toast('servers: '+(e.code||e.message))});
const _r=render;
render=function(){if(!cur)route();const al=S.topics;
 if(TAG)al.forEach(t=>{if(!t.server&&!TAG.b.has(t.id)&&t.posts[0]&&t.posts[0].by===me)t.server=TAG.s});
 S.topics=al.filter(t=>t.server===cur);try{_r()}finally{S.topics=al}deco()};
function top(P){const m={};P.forEach(p=>m[p.by]=(m[p.by]||0)+1);const L=Object.entries(m).sort((a,b)=>b[1]-a[1]),V=all?L:L.slice(0,5),C=['#f5c542','#c0c7d1','#cd8b4a'];
 return `<div class="pn card md"><div class="sl"><span class="lb">Top a'zolar</span>${L.length>5?`<button class="g sm" data-a="topall">${all?'Yopish':'Barchasini ko\'rish'}</button>`:''}</div>${V.length?V.map(([id,n],i)=>`<div class="rk"><b class="rn" ${i<3?`style="background:${C[i]};color:#111"`:''}>${i+1}</b>${av(UU(id))}<span class="rl">${esc(UU(id).name)}</span><i>${n} ball</i></div>`).join(''):`<p class="mut em">Hali faollik yo'q</p>`}</div>`}
function chart(P){const N=ch==='week'?7:ch==='month'?30:12,now=new Date(),tm=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1).getTime(),b=Array(N).fill(0),pb=Array(N).fill(0),lab=[];
 P.forEach(p=>{const d=new Date(p.ts),i=ch==='year'?(now.getFullYear()*12+now.getMonth())-(d.getFullYear()*12+d.getMonth()):Math.ceil((tm-p.ts)/DAY)-1;if(i<0)return;if(i<N)b[N-1-i]++;else if(i<2*N)pb[2*N-1-i]++});
 for(let i=N-1;i>=0;i--){const d=ch==='year'?new Date(now.getFullYear(),now.getMonth()-i,1):new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);lab.push(ch==='year'?MO[d.getMonth()]+' '+d.getFullYear():d.getDate()+' '+MO[d.getMonth()])}
 const W=600,H=170,pd=16,st=(W-2*pd)/(N-1),mx=Math.max(1,...b,...pb),X=i=>pd+i*st,Y=v=>H-pd-v/mx*(H-2*pd),pa=a=>a.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
 const c=b.reduce((x,y)=>x+y,0),p=pb.reduce((x,y)=>x+y,0),pc=p?Math.round((c-p)/p*100):c?100:0;
 return `<div class="pn card md"><div class="sl"><span class="lb">Hamjamiyat faolligi</span><div class="tabs">${[['week','Hafta'],['month','Oy'],['year','Yil']].map(([k,n])=>`<button class="${ch===k?'on':''}" data-a="chp" data-p="${k}">${n}</button>`).join('')}</div></div><div class="mut" style="margin-top:8px"><b style="font-size:24px;color:var(--ink)">${c}</b> xabar <span style="color:${pc>=0?'#34d399':'#f87171'}">${pc>=0?'↗ +':'↘ '}${pc}%</span> oldingi davrga nisbatan</div><svg class="cv" viewBox="0 0 600 170" data-b="${b}" data-p="${pb}" data-l="${lab.join('|')}"><path d="${pa(pb)}" fill="none" stroke="rgba(255,255,255,.28)" stroke-dasharray="4 5" stroke-width="2"/><path class="ln" pathLength="1000" d="${pa(b)}" fill="none" stroke="#7c9bff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${b.map((v,i)=>v?`<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#7c9bff"/>`:'').join('')}</svg></div>`}
function upd(T){const L=[...T].sort((a,b)=>lastTs(b)-lastTs(a)).slice(0,6);
 return `<div class="pn card md"><span class="lb">So'nggi yangiliklar</span>${L.length?L.map(t=>{const c=S.cats.find(x=>x.id===t.cat)||{};return `<div class="ra" data-a="topic" data-id="${esc(t.id)}"><div><b>${esc(t.title)}</b><span class="mut">${esc(c.name||'')} · ${ago(lastTs(t))}</span></div></div>`}).join(''):`<p class="mut em">Hali yangilik yo'q</p>`}</div>`}
function mods(){const T=S.topics.filter(t=>t.server===cur),P=T.flatMap(t=>t.posts),h=`<div class="mods ${an?'an':''}">${top(P)}${chart(P)}${upd(T)}</div>`;an=false;return h}
function md(){document.querySelectorAll('.msg').forEach(m=>{if(m.querySelector('pre'))return;let h=m.innerHTML;if(h.indexOf('*')<0&&h.indexOf('&gt;')<0)return;
 h=h.replace(/\*\*([^*<]+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s>])\*([^*<\s][^*<]*?)\*(?=[\s<.,:;!?]|$)/g,'$1<i>$2</i>').replace(/(^|<br>)&gt; ?([^<]*)(<br>|$)/g,'$1<blockquote>$2</blockquote>');m.innerHTML=h})}
function deco(){md();const dk=document.querySelector('.dock');if(dk)dk.hidden=!ok();
 const h=document.querySelector('.hero h1');if(!h)return;
 if(isOwner()&&!view.cat&&!view.topic&&!view.pg)document.querySelectorAll('.cols2>div>section.sec').forEach((sec,i)=>{const g=S.groups[i],ch=sec.querySelector('.sh .chip');if(g&&ch&&!sec.querySelector('[data-a=gdel]'))ch.outerHTML='<div class="ract">'+ch.outerHTML+`<button class="g ib" data-a="gdel" data-id="${esc(g.id)}" title="Guruhni o'chirish" aria-label="Guruhni o'chirish">🗑</button></div>`});
 const on=S.users.filter(u=>Date.now()-u.seen<12e4).length;
 h.insertAdjacentHTML('afterend',`<div class="srv ${open?'o':''}"><button class="srv-b" data-a="srvt"><span class="d"></span><b>${esc(SN())}</b><i>▾</i></button> <span class="mut">● ${on} online</span><div class="srv-g">${SVL().map(s=>`<button class="${cur===s.id?'on':''}" data-a="srv" data-id="${esc(s.id)}">${esc(s.name)}</button>`).join('')}${isOwner()?`<button class="all" data-a="srvadd">+ Server qo'shish</button>`:''}</div></div>`);
 const c=document.querySelector('.cols2');if(c&&!view.cat&&!view.topic&&!view.pg)c.insertAdjacentHTML('beforebegin',mods());
 const k=cur+'|'+view.cat+'|'+view.topic+'|'+view.pg;if(k!==lastK){lastK=k;const m=document.querySelector('.cols2>div');if(m)m.classList.add('pgin')}
 const pr=document.querySelector('.post .row');if(pr&&adm()&&S.poster.img&&!pr.querySelector('[data-a=pdel]'))pr.insertAdjacentHTML('beforeend','<button class="g" data-a="pdel">Rasmni olib tashlash</button>');
 const nb=document.querySelector('.sh [data-a=new]');if(nb&&!document.getElementById('bkin'))nb.outerHTML='<div class="ract">'+nb.outerHTML+'<button class="g" data-a="bulk">Ko\'p rasm yuklash</button><input type="file" id="bkin" accept="image/*" multiple hidden></div>';
 if(view.pg==='set'&&isOwner()){const g=document.querySelector('.sgrid');if(g&&!g.querySelector('#rst'))g.insertAdjacentHTML('beforeend',`<div class="mc" id="rst"><span class="lb">Xavfli zona</span><p class="mut">Barcha mavzu, xabar, fayl va kunlik rasm o'chiriladi. A'zolar va rollar qoladi. Qaytarib bo'lmaydi.</p><div class="fld"><input type="text" id="rtx" placeholder="TOZALASH deb yozing"><button data-a="wipe">Hammasini 0 ga tushirish</button></div></div>`)}}
A.srvt=()=>{open=!open;render()};
A.gdel=d=>{if(!isOwner())return;const g=S.groups.find(x=>x.id===d.id);if(!g)return;if(S.cats.some(c=>c.g===g.id))return toast("Guruhda bo'limlar bor: avval ularni o'chiring");modal(`<h2>Guruhni o'chirish</h2><p class="mut">"${esc(g.name)}" guruhi butunlay o'chiriladi.</p><div class="row"><button data-a="gdok" data-id="${esc(g.id)}">Ha, o'chirish</button><button class="g" data-a="close">Bekor qilish</button></div>`)};
A.gdok=d=>{if(!isOwner())return;closeM();mut(s=>{s.groups=s.groups.filter(x=>x.id!==d.id)})};
A.pdel=()=>{if(!adm())return;modal(`<h2>Kunlik rasmni olib tashlash</h2><p class="mut">Rasm butunlay o'chiriladi.</p><div class="row"><button data-a="pdok">Ha, o'chirish</button><button class="g" data-a="close">Bekor qilish</button></div>`)};
A.pdok=async()=>{if(!adm())return;closeM();try{await fs.doc('poster/main').set({title:'XAN FAMILY',by:'',topic:'',img:''});toast('Rasm olib tashlandi')}catch(e){toast('Xato: '+(e.code||e.message))}};
A.srv=d=>{open=false;d.id===cur?render():go(d.id)};
A.chp=d=>{ch=d.p;an=true;render()};A.topall=()=>{all=!all;render()};
A.srvadd=()=>{if(!isOwner())return toast("Server qo'shish faqat Owner uchun");open=false;modal(`<h2>Yangi server</h2><input type="text" id="svn" maxlength="24" placeholder="Server nomi" autocomplete="off"><div class="row"><button data-a="svok">Qo'shish</button><button class="g" data-a="close">Bekor qilish</button></div>`);setTimeout(()=>{const i=$('#svn');i&&i.focus()},50)};
A.svok=async()=>{if(!isOwner())return toast("Server qo'shish faqat Owner uchun");const n=($('#svn').value||'').trim().replace(/\s+/g,' ');if(!n)return toast('Nomini kiriting');const id=slug(n)||('s'+Date.now());
 if(SVL().some(s=>s.id===id||s.name.toLowerCase()===n.toLowerCase()))return toast('Bu nom band');
 try{await fs.doc('servers/'+id).set({name:n,ts:Date.now()});ADD.push({id,name:n,ts:Date.now()});closeM();go(id)}catch(e){toast(e.code==='permission-denied'?"Ruxsat yo'q: Firestore qoidalariga 'servers' ni qo'shing":'Xato: '+(e.code||e.message))}};
let busy=false;
A.bulk=()=>{const c=S.cats.find(x=>x.id===view.cat);if(!c||!(staff()||!c.lock))return toast("Bu bo'limga yozish mumkin emas");if(busy)return toast('Yuklash davom etmoqda');const i=document.getElementById('bkin');i&&i.click()};
document.addEventListener('change',async e=>{const t=e.target;if(t.id!=='bkin'||!t.files.length)return;
 const fl=[...t.files].filter(f=>f.type.startsWith('image/')).slice(0,20),cat=view.cat,sv=cur;t.value='';if(!fl.length||!cat)return;busy=true;let ok=0;
 for(let i=0;i<fl.length;i++){const f=fl[i];toast(`Yuklanmoqda ${i+1}/${fl.length}`);
  try{let d='';for(const [w,q] of [[1000,.7],[800,.6],[640,.5],[480,.45]]){d=await shrink(f,w,q);if(d.length*.75<=95000)break}if(d.length*.75>95000)continue;
   const id='a'+Date.now()+Math.random().toString(36).slice(2,6),nm=f.name.replace(/\.[^.]+$/,'').trim().slice(0,80)||'Rasm';
   await db.doc('att/'+id).set({data:d});AC[id]=d;const ts=Date.now()+i;
   await mut(s=>s.topics.push({id:'t'+ts+Math.random().toString(36).slice(2,5),cat,server:sv,title:nm,posts:[{by:me,ts,text:'',att:{id,name:nm+'.jpg',type:'image/jpeg',size:Math.round(d.length*.75)}}]}));ok++}catch(x){}}
 busy=false;toast(ok?`${ok} ta rasm alohida mavzu bo'lib yuklandi`:'Rasm yuklanmadi')});
const _so=au.signOut.bind(au);
au.signOut=async()=>{const u=au.currentUser;if(u&&L.users&&!D.users[u.uid]&&!regBusy){try{await u.delete();return}catch(e){}}return _so()};
const _s=A.send;A.send=async d=>{TAG=d.k!=='rp'?{s:cur,b:new Set(S.topics.map(t=>t.id))}:null;try{await _s(d)}finally{TAG=null}};
A.wipe=async()=>{if(!isOwner())return;if($('#rtx').value.trim()!=='TOZALASH')return toast('TOZALASH deb yozing');
 try{for(const c of ['posts','topics','att'])for(;;){const q=await fs.collection(c).limit(400).get();if(q.empty)break;const b=fs.batch();q.forEach(d=>b.delete(d.ref));await b.commit()}
 await fs.doc('poster/main').set({title:'XAN FAMILY',by:'',topic:'',img:''});toast("Ma'lumotlar 0 ga tushirildi")}catch(e){toast('Xato: '+(e.code||e.message))}};
A.bgn=async()=>{const L=[];S.topics.filter(t=>t.server===cur).forEach(t=>t.posts.forEach(p=>{if(p.att&&p.att.type&&p.att.type.startsWith('image/'))L.push(p.att)}));
 if(!L.length)return toast("Bu serverning galereyasida rasm yo'q");bi=(bi+1)%L.length;const a=L[bi];let d=a.data||AC[a.id];
 if(!d&&a.id){try{const s=await fs.doc('att/'+a.id).get();if(s.exists)d=AC[a.id]=s.data().data}catch(e){}}
 if(!d)return toast('Rasm yuklanmadi');if(!WP.ch){WP.op=.45;WP.ch=1}WP.img=d;ls.set('xan-wp',WP);applyWP()};
A.pview=()=>{const p=curP;if(!p||!p.full)return;let o=document.getElementById('lb');if(o)o.remove();o=document.createElement('div');o.id='lb';
 o.innerHTML=`<img src="${esc(p.full)}" alt=""><div class="lc"><span>${esc(p.title)}</span><button class="g">Yopish</button></div>`;o.onclick=e=>{if(e.target.tagName!=='IMG')o.remove()};document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('o'))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.getElementById('lb');o&&o.remove()}});
document.addEventListener('pointermove',e=>{let t=document.getElementById('tt');if(!t){t=document.createElement('div');t.id='tt';document.body.appendChild(t)}
 const s=e.target.closest&&e.target.closest('.cv');if(!s){t.style.display='none';return}
 const r=s.getBoundingClientRect(),b=s.dataset.b.split(','),p=s.dataset.p.split(','),l=s.dataset.l.split('|'),N=b.length,i=Math.max(0,Math.min(N-1,Math.round(((e.clientX-r.left)/r.width*600-16)/((600-32)/(N-1)))));
 t.innerHTML=`<b>${esc(l[i])}</b><br>${b[i]} ta xabar · oldingi davr: ${p[i]}`;t.style.display='block';t.style.left=Math.min(innerWidth-190,e.clientX+12)+'px';t.style.top=(e.clientY-52)+'px'});
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const DK=[['home','Bosh sahifa','<path d="M3 10.5 12 3l9 7.5V21H3z"/>'],['search','Qidiruv','<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'],['bgn','Fonni almashtirish','<rect x="3" y="4" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 15-4-4-6 6-3-3-5 5"/>'],['theme','Kun / tun','<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>'],['logout','Chiqish','<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>']];
document.body.insertAdjacentHTML('beforeend',`<nav class="dock" hidden aria-label="Navigatsiya">${DK.map(([a,t,p])=>`<button data-a="${a}" title="${t}" aria-label="${t}">${ic(p)}</button>`).join('')}</nav>`);
route();render();
})();
