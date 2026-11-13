/* XAN FAMILY — ko'p rasmni bir vaqtda yuklash (galereya) */
let PQ=[];
const rr=()=>{clearTimeout(rr.h);rr.h=setTimeout(render,200)};
document.head.insertAdjacentHTML('beforeend','<style>.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px}.gal img,.gph{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;cursor:zoom-in;border:1px solid var(--ln);background:rgba(128,128,128,.15)}.gph{min-height:90px}</style>');

/* 1. Fayl tanlash oynasi bir nechta rasmni qabul qiladi */
const _composer=composer;
composer=function(k,b){
  return _composer(k,b)
    .replace('type="file"','type="file" multiple')
    .replace('<span class="mut"></span>','<span class="mut">'+(PQ.length?PQ.length+' ta rasm tanlandi':'')+'</span>');
};

/* 2. Bir nechta rasm tanlanganda ularni kichraytirib navbatga qo'yadi */
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.dataset.c!=='file')return;
  if(t.files.length<2){PQ=[];return}
  e.stopImmediatePropagation();
  const list=[...t.files].filter(f=>f.type.startsWith('image/'));
  t.value='';PQ=[];pend=null;
  let n=0;
  for(const f of list){
    try{
      let d='';
      for(const [w,q] of [[1000,.7],[800,.6],[640,.5],[480,.45]]){d=await shrink(f,w,q);if(d.length*.75<=95000)break}
      if(d.length*.75<=95000)PQ.push({name:f.name.replace(/\.[^.]+$/,'')+'.jpg',type:'image/jpeg',size:Math.round(d.length*.75),data:d});
    }catch(x){}
    if(++n%10===0)toast('Tayyorlanmoqda: '+n+'/'+list.length);
  }
  if(!PQ.length)return toast('Rasm tanlanmadi');
  toast(PQ.length+' ta rasm tayyor. Endi yuborish tugmasini bosing');
  render();
},true);

/* 3. Yuborish: hamma rasm bitta xabarga joylanadi */
const _send=A.send;
A.send=async d=>{
  if(!PQ.length)return _send(d);
  const txt=(dr[d.k]||'').trim();
  let ti='',cc=null;
  if(d.k==='rp'){
    const T0=S.topics.find(t=>t.id===view.topic);
    if(T0&&!canReply(T0))return toast('Mavzu yopiq');
  }else{
    ti=(dr.nt||'').trim();
    if(!ti)return toast('Mavzu sarlavhasini kiriting');
    const pc=S.cats.filter(c=>staff()||!c.lock);
    cc=pc.find(c=>c.id===(dr.nc||view.cat))||pc[0];
    if(!cc)return toast('Kategoriya topilmadi');
  }
  const items=PQ;PQ=[];const metas=[];
  try{
    for(let i=0;i<items.length;i+=10){
      const b=db.batch();
      items.slice(i,i+10).forEach(a=>{
        const id='a'+Date.now()+Math.random().toString(36).slice(2,7);
        b.set(db.doc('att/'+id),{data:a.data});AC[id]=a.data;
        metas.push({id,name:a.name,type:a.type,size:a.size});
      });
      await b.commit();
      toast('Yuklanmoqda: '+Math.min(i+10,items.length)+'/'+items.length);
    }
  }catch(e){PQ=items;return toast('Rasmlar saqlanmadi: '+(e.message||e.code||''))}
  const at={...metas[0],more:metas.slice(1)};
  if(d.k==='rp'){
    mut(s=>s.topics.find(t=>t.id===view.topic).posts.push({by:me,ts:Date.now(),text:txt,att:at}));
    dr.rp='';
  }else{
    const id='t'+Date.now();
    mut(s=>s.topics.push({id,cat:cc.id,title:ti,posts:[{by:me,ts:Date.now(),text:txt,att:at}]}));
    dr.nt=dr.nb='';view.nt=false;view.topic=id;render();
  }
  toast('Hammasi yuklandi: '+items.length+' ta rasm');
};

/* 4. Galereya ko'rinishi */
const _attc=attc;
attc=function(a,t,i){
  if(!a||!a.more||!a.more.length)return _attc(a,t,i);
  const L=[a,...a.more];
  return '<div class="gal">'+L.map((x,j)=>{
    const dt=AC[x.id];
    if(!dt&&!AL[x.id]){AL[x.id]=1;db.doc('att/'+x.id).get().then(s=>{if(s.exists){AC[x.id]=s.data().data;rr()}}).catch(()=>{})}
    return dt?'<img src="'+esc(dt)+'" alt="'+esc(x.name)+'" loading="lazy" data-a="gv" data-t="'+esc(t)+'" data-i="'+i+'" data-j="'+j+'">':'<div class="gph"></div>';
  }).join('')+'</div><div class="mut">'+L.length+' ta rasm</div>';
};

/* 5. Rasmni kattalashtirib ko'rish va oldinga/orqaga o'tish */
A.gv=d=>{
  const T=S.topics.find(t=>t.id===d.t),a=T&&T.posts[+d.i]&&T.posts[+d.i].att;
  if(!a)return;
  const L=[a,...(a.more||[])],j=+d.j,x=L[j];
  if(!x||!AC[x.id])return;
  const nav=n=>'data-a="gv" data-t="'+esc(d.t)+'" data-i="'+d.i+'" data-j="'+((j+n+L.length)%L.length)+'"';
  modal('<img src="'+esc(AC[x.id])+'" alt="'+esc(x.name)+'" style="display:block;max-width:100%;max-height:72vh;margin:0 auto;border-radius:12px"><div class="row" style="justify-content:space-between;align-items:center"><span class="mut">'+(j+1)+'/'+L.length+'</span><span style="flex:none"><button class="g" '+nav(-1)+'>←</button> <button class="g" '+nav(1)+'>→</button> <button class="g" data-a="close">Yopish</button></span></div>');
};
