(() => {
const covers=[
 ['universal-ip','UNIVERSAL / IP & COMMERCE','环球影城IP项目','让电影里的想象，走进真实的日常','围绕环球 IP，开展电商首页、活动海报、商品详情及线下场景设计，延展品牌体验。','#124de5','#ffffff'],
 ['henglife','HENGLIFE / BRAND & BUSINESS','恒生活品牌全业务','让品牌，走进每一种生活','覆盖智能零售产品、商业场景、IP 形象与营销物料，建立连贯的品牌视觉。','#18191b','#ff8a3d'],
 ['aigc','AIGC / APPLIED DESIGN','AIGC实际应用项目','从想象，到真实的应用','将 AIGC 融入商业视觉、活动海报与空间设计，探索创意的实际应用。','#121317','#f5f5f5'],
 ['graphic','GRAPHIC / VISUAL COMMUNICATION','平面设计','用图形、色彩和文字，建立视觉表达','涵盖包装、广告与品牌传播，以图形、色彩和文字传达品牌个性。','#d62a1b','#ffffff'],
 ['aigc-art','AIGC / VISUAL EXPLORATIONS','AIGC作品','想象之外，还有新的可能','通过生成图像与动态短片，探索视觉风格、场景氛围与叙事表达。','#d9d0f4','#251b3d']
];
covers.forEach(([id,label,title,line,detail,bg,fg])=>{
 const section=document.getElementById(id);
 const old=section.querySelector('.wall-heading,.real-heading,.linear-heading,.aigc-heading');
 const cover=document.createElement('div');cover.className='portfolio-category-cover';cover.style.setProperty('--cover-bg',bg);cover.style.setProperty('--cover-fg',fg);
 const eyebrow=document.createElement('span');eyebrow.textContent=label;
 const h=document.createElement('h2');h.textContent=title;
 const p=document.createElement('p');p.textContent=line;
 const sub=document.createElement('small');sub.textContent=detail;
 cover.append(eyebrow,h,p,sub);if(old)old.replaceWith(cover);else section.prepend(cover);
});
})();
