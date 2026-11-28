// Actual portfolio assets, grouped by the author's source folders.
(() => {
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const show=item=>{const d=document.querySelector('#lightbox');d.querySelector('img').src=item.full;d.querySelector('img').alt=item.name;d.querySelector('p').textContent=item.name;d.showModal()};
 function card(item){
  const el=document.createElement(item.type==='video'?'figure':'button');el.className='real-card';
  if(item.type==='video')el.innerHTML=`<video controls playsinline preload="metadata" poster="${item.src.replace(/\.mp4$/i,'.poster.jpg')}" aria-label="${esc(item.name)}" src="${item.src}"></video>`;
  else {el.type='button';el.innerHTML=`<img loading="lazy" width="${item.width}" height="${item.height}" src="${item.src}" alt="${esc(item.name)}">`;el.onclick=()=>show(item)}
  const label=document.createElement('span');label.className='real-caption';label.innerHTML=`${esc(item.name)}<small>${esc(item.detail||item.category)}</small>`;el.append(label);return el;
 }
 const configs=[{id:'henglife',label:'HENGLIFE / BRAND & BUSINESS',title:'恒生活品牌全业务',line:'让品牌，走进每一种生活',desc:'业务支持 / 产品研发 / 互联网营销'},{id:'aigc',label:'AIGC / APPLIED DESIGN',title:'AIGC实际应用项目',line:'从想象，到真实的应用',desc:'空间场景、商业视觉与演出设计'}];
 configs.forEach(c=>{
  const section=document.getElementById(c.id),items=realAssets[c.id];section.className=`real-project real-${c.id}`;
  section.innerHTML=`<div class="real-heading"><span>${c.label}</span><h2>${c.title}</h2><p>${c.line}</p><small>${c.desc}</small></div><div class="real-filters" aria-label="${c.title}分类"></div><div class="real-masonry"></div><a class="real-back" href="#work">返回精选项目</a>`;
  const categories=['全部',...new Set(items.map(x=>x.category))],filters=section.querySelector('.real-filters'),wall=section.querySelector('.real-masonry');
  let selected='全部';
  function render(){
   const visible=items.filter(x=>selected==='全部'||x.category===selected);
   if(c.id==='henglife'){
    wall.classList.add('heng-free-wall');wall.replaceChildren();
    const columns=Array.from({length:3},()=>{const col=document.createElement('div');col.className='heng-free-column';return col});
    const heights=[0,0.35,0.15];
    visible.forEach(item=>{
     const index=heights.indexOf(Math.min(...heights));
     const artwork=card(item);artwork.querySelector('small')?.remove();
     columns[index].append(artwork);
     heights[index]+=Math.min(item.height/item.width,2.4)+0.2;
    });
    wall.append(...columns);
   }else wall.replaceChildren(...visible.map(card));
   filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===selected)));
  }
  categories.forEach(category=>{const b=document.createElement('button');b.textContent=category;b.onclick=()=>{wall.querySelectorAll('video').forEach(v=>v.pause());selected=category;render()};filters.append(b)});render();if(c.id==='henglife'){filters.remove();section.querySelector('.real-heading small')?.remove();}
 });
 const graphic=document.getElementById('graphic'),items=realAssets.graphic;
 graphic.className='real-project real-graphic';
 graphic.innerHTML='<div class="linear-heading"><span>GRAPHIC DESIGN / SELECTED WORK</span><h2>平面设计</h2><p>用图形、色彩和文字，建立鲜明的视觉表达</p></div><div class="linear-projects"></div><a class="real-back" href="#work">返回精选项目</a>';
 const groups=[{title:'茶 · 桃花源',tag:'PACKAGING / 包装设计',match:x=>x.name.includes('茶'),color:'tea'},{title:'智能硬件',tag:'PRODUCT / 产品视觉',match:x=>x.name.includes('智能硬件'),color:'hardware'},{title:'赛客球星卡',tag:'COLLECTIBLES / 卡片设计',match:x=>x.name.includes('赛客'),color:'sports'},{title:'让视觉走进日常',tag:'CAMPAIGN / 广告视觉',match:x=>x.name.includes('banner')||x.name.includes('站台'),color:'campaign'}];
 groups.forEach(g=>{const matched=items.filter(g.match),row=document.createElement('article');row.className=`linear-case linear-${g.color}`;const copy=document.createElement('div');copy.className='linear-copy';copy.innerHTML=`<span>${g.tag}</span><h3>${g.title}</h3><p>平面设计 / 精选作品</p>`;matched.filter(x=>x.type==='pdf').forEach(x=>{const a=document.createElement('a');a.href=x.src;a.target='_blank';a.rel='noopener';a.textContent='查看完整包装设计 PDF';copy.append(a)});const media=document.createElement('div');media.className='linear-media';matched.filter(x=>x.type==='image').forEach(x=>media.append(card(x)));row.append(copy,media);graphic.querySelector('.linear-projects').append(row)});
 // Use actual work in the directory hover previews as well.
 ['henglife','aigc','graphic'].forEach(id=>{const image=document.querySelector(`.project-row[href="#${id}"] .project-hover-preview img`);if(image)image.src=realAssets[id].find(x=>x.type==='image').src});
})();
