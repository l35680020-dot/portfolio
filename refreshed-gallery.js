// Synced from the author's current source folders, November 27.
(()=>{
 const counts={};
 function card(item){
  const el=document.createElement(item.type==='pdf'?'a':'button');el.className='viv-art';
  if(item.type==='pdf'){el.href=item.full;el.target='_blank';el.rel='noopener';el.classList.add('viv-document');el.textContent=item.name+' ↗';return el}
  el.type='button';el.setAttribute('aria-label','放大查看：'+item.name);
  const img=document.createElement('img');img.src=item.src;img.alt=item.name;img.width=item.width;img.height=item.height;img.loading='lazy';el.append(img);
  const label=document.createElement('span');label.textContent=item.name.replace(/^\d+[- ]?/,'');el.append(label);
  el.onclick=()=>{const d=document.getElementById('lightbox');d.querySelector('img').src=item.full;d.querySelector('img').alt=item.name;d.querySelector('p').textContent=item.name;d.showModal()};return el;
 }
 function wall(items){
  const w=document.createElement('div');w.className='viv-wall';
  const n=innerWidth<=600?2:innerWidth<=1000?3:5;w.style.setProperty('--columns',n);
  const offsets=[24,0,48,16,36],heights=offsets.slice(0,n).map(x=>x/280),buckets=Array.from({length:n},()=>[]);
  const images=items.filter(x=>x.type==='image');
  // Long pages establish the columns; smaller artworks fill their remaining lengths.
  const sorted=[...images].sort((a,b)=>b.height/b.width-a.height/a.width);
  sorted.forEach((item,i)=>{const k=i<n?i:heights.indexOf(Math.min(...heights));buckets[k].push(item);heights[k]+=item.height/item.width+.12});
  buckets.forEach((bucket,i)=>{const col=document.createElement('div');col.className='viv-column';col.style.paddingTop=offsets[i]+'px';bucket.forEach(item=>col.append(card(item)));w.append(col)});
  return w;
 }
 function note(title,text){const n=document.createElement('div');n.className='editorial-note';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;n.append(h,p);return n}
 function grid(items,columns=3){const g=document.createElement('div');g.className='editorial-grid';g.style.setProperty('--count',columns);items.forEach(i=>g.append(card(i)));return g}
 function curated(id,items,body){
  if(id==='universal-ip'){
   const proposal=items.filter(i=>i.category==='环球影城首页设计');
   const showcase=document.createElement('section');showcase.className='drift-proposal';showcase.id='universal-home-design';
   const lead=document.createElement('div');lead.className='drift-lead';lead.innerHTML='<span>UNIVERSAL / DIGITAL EXPERIENCE</span><h3>环球影城<br>首页设计<span>®</span></h3><p>让电影里的想象，<br>成为屏幕上的第一眼体验</p>';showcase.append(lead);
   const preview=grid(proposal.filter(x=>/^首页[12]$/.test(x.name)),2);preview.classList.add('drift-preview');
   const intro=document.createElement('div');intro.className='drift-preview-copy';intro.innerHTML='<span>01 — 体验与视觉</span><h4>从电影奇遇，<br>到日常心选</h4><p>以电影 IP 为线索，将游园体验、礼品与活动信息串联为清晰的店铺浏览路径。</p><a href="#proposal-detail">探索设计细节 ↓</a>';preview.append(intro);showcase.append(preview);
   const detail=document.createElement('div');detail.className='drift-detail';detail.id='proposal-detail';
   proposal.filter(x=>x.name.includes('设计构思')).forEach((item,i)=>{const row=document.createElement('section');row.className='drift-detail-row';const caption=document.createElement('div');caption.className='drift-detail-caption';caption.innerHTML='<span>0'+(i+1)+' / DESIGN DETAIL</span><h4>'+['首页与导航','信息与商品','产品与视觉'][i]+'</h4><p>'+['用角色、色彩与场景建立第一眼印象，让导航与活动入口清晰可见。','通过模块化编排组织商品与季节内容，形成连贯的浏览节奏。','从产品主图到展示细节，保持 IP 形象与商业信息之间的视觉一致。'][i]+'</p>';row.append(caption,card(item));detail.append(row)});showcase.append(detail);
   const summary=document.createElement('div');summary.className='drift-summary';summary.append(note('完整首页体验','将导航、活动与商品内容整合为一个完整的视觉系统。'),grid(proposal.filter(x=>x.name==='首页汇总'),1));showcase.append(summary);body.append(showcase);
   const flagshipTitle=note('环球影业天猫旗舰店','从首页活动到商品详情，通过鲜明的角色色彩与层级清晰的信息编排，连接品牌氛围与购物体验。');flagshipTitle.classList.add('flagship-cover');body.append(flagshipTitle);
   const names=[['01-2023开学季'],['02-2023情人节','02-详情页'],['03-焕新季首页设计','01-详情页2'],['04-专题页设计','02私域-新享卡二级页'],['05-新客专享','06-一件55折','04-南锣鼓巷banner1','01私域-新享卡']];
   const w=document.createElement('div');w.className='editorial-longwall';
   const buckets=names.map(list=>list.map(name=>items.find(x=>x.name===name)).filter(Boolean));
   const offsets=[100,0,190,55,250],width=Math.max(100,(innerWidth-60)/5);
   const size=i=>i.height/i.width*width+10;
   const heights=buckets.map((list,j)=>offsets[j]+list.reduce((sum,i)=>sum+size(i),0));
   // Relocate complete secondary images to reduce empty column tails.
   for(let pass=0;pass<80;pass++){
    const mean=heights.reduce((a,b)=>a+b,0)/5;let best=null;
    for(let from=0;from<5;from++)for(let at=1;at<buckets[from].length;at++)for(let to=0;to<5;to++)if(from!==to){
     const h=size(buckets[from][at]);const gain=(heights[from]-mean)**2+(heights[to]-mean)**2-(heights[from]-h-mean)**2-(heights[to]+h-mean)**2;
     if(gain>1&&(!best||gain>best.gain))best={from,at,to,h,gain};
    }
    if(!best)break;buckets[best.to].push(buckets[best.from].splice(best.at,1)[0]);heights[best.from]-=best.h;heights[best.to]+=best.h;
   }
   buckets.forEach((list,index)=>{const c=document.createElement('div');c.className='editorial-longcolumn';list.forEach(i=>c.append(card(i)));
   const descriptions=[['角色与识别','用熟悉的电影角色建立视觉记忆，让内容在不同触点保持连贯。'],['信息的节奏','从活动氛围到商品细节，逐层展开内容，形成清楚的浏览路径。'],['场景与情绪','以色彩和场景承接不同季节的活动主题。'],['会员与日常','将权益信息与商品内容结合，让品牌表达融入日常沟通。'],['统一的语言','从首页到横幅，以一致的角色语言连接多个设计触点。']];
   if(heights[index]<Math.max(...heights)-120){const n=note(...descriptions[index]);n.classList.add('column-design-note');c.append(n)}w.append(c)});
   const transition=document.createElement('section');transition.className='flagship-gradient';flagshipTitle.replaceWith(transition);transition.append(flagshipTitle,w);
   const after=note('从角色出发，保持一致表达','首页建立品牌印象，详情展开商品信息，推广与会员沟通延续相同的角色语言。');after.classList.add('flagship-afterword');transition.append(after);
   const resource=items.find(x=>x.name==='03小黄人站外资源海报设计');if(resource){const feature=document.createElement('section');feature.className='resource-feature';const title=note('站外资源海报设计','将 IP 视觉延展至站外传播，让不同活动与推广入口保持统一辨识。');feature.append(title,card(resource));transition.append(feature)}
   body.append(note('从屏幕，延伸到真实场景','将角色、产品与场景组合为多样的品牌触点：周边陈列、活动海报，以及线下空间的视觉表达。'));
   ['01-周边陈列','02轮播','04-FELIX','03-小黄人香蕉节线下返图'].forEach(name=>{const i=items.find(x=>x.name===name);if(i)body.append(grid([i],1))});return true;
  }
  if(id==='henglife'){
   const intro=document.createElement('div');intro.className='heng-selected';intro.innerHTML='<h3>品牌与生活</h3><p>SELECTED WORK / 恒生活</p>';body.append(intro);
   const chapters=[['产品研发','产品与场景','围绕设备的使用场景组织产品视觉，让机身设计、商品陈列与空间氛围形成完整的品牌体验。','产品视觉 · 空间场景'],['海外独立站','面向海外的品牌表达','通过产品效果图、空间场景与功能信息，呈现智能零售设备的使用方式与应用环境。','产品呈现 · 数字营销'],['五行系列','五行系列','以金、木、水、火、土为线索，将配色与角色形象延展至录音卡、机身及潮玩设计。','角色设计 · 系列配色']];
   chapters.forEach(([category,title,description,scope],index)=>{
    const list=items.filter(x=>x.category===category);if(category==='五行系列')list.sort((a,b)=>(a.name.includes('背壳')?-2:a.name.includes('T48')?-1:0)-(b.name.includes('背壳')?-2:b.name.includes('T48')?-1:0));
    const article=document.createElement('article');article.className='heng-chapter';
    if(category==='五行系列'){
     article.id='heng-five-ip';article.append(note('五路财神 IP 设计','以五行配色与角色特征为线索，展开五路财神及隐藏款的系列设计。'));
     const ips=grid(['比干','柴荣','关羽','王亥','赵公明','隐藏款'].map(name=>list.find(item=>item.name===name)).filter(Boolean),3);ips.classList.add('five-ip-grid');article.append(ips);body.append(article);return;
    }
    const hero=document.createElement('div');hero.className='heng-chapter-hero';hero.append(card(list[0]));
    const copy=document.createElement('div');copy.className='heng-chapter-copy';const titleNode=document.createElement('h4');titleNode.textContent=title;const desc=document.createElement('p');desc.textContent=description;const number=document.createElement('span');number.className='heng-chapter-number';number.textContent='(0'+(index+1)+')';
    const meta=document.createElement('div');meta.className='heng-chapter-meta';meta.innerHTML='<div><small>品牌 / BRAND</small><p>恒生活</p></div><div><small>设计范围 / SCOPE</small><p>'+scope+'</p></div><div><small>作品 / WORKS</small><p>'+list.length+' 件</p></div>';copy.append(number,titleNode,desc,meta);hero.append(copy);article.append(hero);
    if(category==='五行系列'){
     const machine=grid(list.filter(x=>x.name.includes('T48')),1);machine.classList.add('five-machine');article.append(machine);
     const ips=grid(list.filter(x=>!x.name.includes('T48')&&!x.name.includes('背壳')),3);ips.classList.add('five-ip-grid');article.append(ips);
    }else if(list.length>1){const gallery=grid(list.slice(1),2);if(category==='产品研发'){gallery.classList.add('product-equal-height');gallery.style.gridTemplateColumns=list.slice(1).map(item=>(item.width/item.height)+'fr').join(' ')}article.append(gallery)}body.append(article);
   });return true;
  }
  return false;
 }
 function graphicShowcase(items,body){
  const find=name=>items.find(x=>x.name===name);
  const feature=document.createElement('section');feature.className='linear-feature';
  const copy=document.createElement('div');copy.className='linear-copy';
  copy.innerHTML='<span>PACKAGING / VISUAL IDENTITY</span><div><h3>让品牌，<br>被看见</h3><p>以图形、色彩与材质，构建从包装到传播的视觉体验。</p><a class="linear-pill" href="#graphic-documents">浏览完整项目 PDF</a></div>';
  feature.append(copy,card(find('茶包装01')));body.append(feature);
  const docs=document.createElement('section');docs.id='graphic-documents';docs.className='linear-documents';
  items.filter(x=>x.type==='pdf').forEach(item=>{const link=document.createElement('a');link.href=item.full;link.target='_blank';link.rel='noopener';link.className='linear-pdf';link.innerHTML='<span>完整项目 · PDF</span><h3>'+item.name+'</h3><span class="linear-pill">打开作品集 PDF</span>';docs.append(link)});body.append(docs);
  const rest=document.createElement('section');rest.className='linear-works';
  const labels={'茶包装02':['包装的秩序','以结构和留白呈现产品气质。'],'茶包装3':['色彩与个性','让系列产品拥有清楚的视觉辨识。'],'banner':['数字传播','适应不同屏幕的品牌信息表达。'],'智能硬件':['产品与信息','以清楚的信息层次突出产品特点。'],'赛客球星卡':['运动与热爱','用鲜明的视觉语言呈现球星与品牌。'],'站台广告5':['走进日常','将品牌视觉延伸至公共空间。']};
  Object.entries(labels).forEach(([name,text])=>{const item=find(name);if(!item)return;const tile=document.createElement('article');tile.className='linear-work';tile.append(card(item));const caption=document.createElement('div');caption.innerHTML='<h3>'+text[0]+'</h3><p>'+text[1]+'</p>';tile.append(caption);rest.append(tile)});body.append(rest);
 }
 ['universal-ip','henglife','graphic'].forEach(id=>{
  const section=document.getElementById(id);section.dataset.refreshed='true';section.classList.add('viv-project');
  const cover=section.querySelector('.portfolio-category-cover');section.replaceChildren(cover);
  const body=document.createElement('div');body.className='viv-body';section.append(body);
  function render(){body.replaceChildren();const items=refreshedAssets[id];counts[id]=items.length;if(id==='graphic'){graphicShowcase(items,body);return;}if(curated(id,items,body))return;
   const groups=id==='universal-ip'?['环球影城首页设计','环球影业天猫旗舰店']:[''];
   groups.forEach(group=>{const set=group?items.filter(x=>x.category.split('/')[0]===group):items;const block=document.createElement('section');block.className='viv-block';
    if(group)block.append(note(group,'以统一的视觉语言连接不同品牌触点。'));
    block.append(wall(set));const pdfs=set.filter(x=>x.type==='pdf');if(pdfs.length){const docs=document.createElement('div');docs.className='viv-documents';pdfs.forEach(x=>docs.append(card(x)));block.append(docs)}body.append(block);
   });
  }render();let size=innerWidth<=600?2:innerWidth<=1000?3:5;
  addEventListener('resize',()=>{const next=innerWidth<=600?2:innerWidth<=1000?3:5;if(next!==size){size=next;render()}});
  const hover=document.querySelector(`.project-row[href="#${id}"] .project-hover-preview img`);if(hover)hover.src=refreshedAssets[id].find(x=>x.type==='image').src;
 });
const aiHover=document.querySelector('.project-row[href="#aigc-art"] .project-hover-preview img');if(aiHover)aiHover.src='assets/aigc-gallery/film-7.poster.jpg';
})();
