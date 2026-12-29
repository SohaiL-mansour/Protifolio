const videos = [
 {file:'longvideo1.mp4',poster:'poster-longvideo1.jpg',title:'Football — Long Form',category:'football',type:'long',cls:'v-long1',anim:'wipe',speed:.05},
 {file:'reel1.mp4',poster:'poster-reel1.jpg',title:'Football Reel 01',category:'football',type:'reel',cls:'v-reel1',anim:'drop',speed:.1},
 {file:'Neymar-story-web.mp4',poster:'neystory-poster.jpg',title:'Neymar Story',category:'football',type:'long',cls:'v-neystory',anim:'flip',speed:.12},
 {file:'reel2.mp4',poster:'poster-reel2.jpg',title:'Football Reel 02',category:'football',type:'reel',cls:'v-reel2',anim:'flip',speed:.15},
 {file:'fullmotion1.mp4',poster:'fullmotion1-poster.jpg',title:'Motion Graphics — Full Process',category:'motion',type:'long',cls:'v-fullmotion',anim:'right',speed:.18},
 {file:'longvideo2.mp4',poster:'poster-longvideo2.jpg',title:'Pharma — Long Form',category:'pharma',type:'long',cls:'v-long2',anim:'iris',speed:.2},
 {file:'reel3.mp4',poster:'reel3-poster.jpg',title:'Football Reel 03',category:'football',type:'reel',cls:'v-reel3',anim:'spin',speed:.25},
 {file:'reel4.mp4',poster:'reel4-poster.jpg',title:'Chukwueze Reel',category:'football',type:'reel',cls:'v-reel4',anim:'zoom',speed:.3,home:false},
 {file:'Webpromo.mp4',poster:'webpromo-poster.jpg',title:'Website Promo',category:'web',type:'long',cls:'v-webpromo',anim:'left',speed:.35},
];
const work=document.querySelector('#work');
work.innerHTML='<div class="work-heading"><div><p class="eyebrow">SELECTED WORK / PORTFOLIO</p><h2 class="glitch" data-text="Selected cuts">Selected cuts</h2></div><div class="filters"><button class="active" data-filter="all">All</button><button data-filter="football">Football</button><button data-filter="pharma">Pharma</button><button data-filter="web">Web</button><button data-filter="motion">Motion</button></div></div><div class="work"></div>';
const grid=work.querySelector('.work');let activeVideo=null;
for(const item of videos){const outer=document.createElement('div');outer.className=`video-card ${item.cls}`;outer.dataset.anim=item.anim;outer.dataset.category=item.category;outer.dataset.home=item.home===false?'false':'true';outer.dataset.speed=item.speed;const anim=document.createElement('div');anim.className='anim';const card=document.createElement('div');card.className='card';const video=document.createElement('video');video.src=item.file;if(item.poster)video.poster=item.poster;video.preload='metadata';video.controls=true;video.playsInline=true;video.setAttribute('webkit-playsinline','');video.muted=true;video.addEventListener('play',()=>{if(activeVideo&&activeVideo!==video)activeVideo.pause();activeVideo=video});const meta=document.createElement('div');meta.className='meta';meta.innerHTML=`<div><h3>${item.title}</h3><p>${item.category.toUpperCase()}</p></div><span class="play">▶ PLAY</span>`;card.append(video,meta);anim.append(card);outer.append(anim);grid.append(outer)}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelector('.filters .active')?.classList.remove('active');b.classList.add('active');activeVideo?.pause();activeVideo=null;work.classList.toggle('filtered',b.dataset.filter!=='all');document.querySelectorAll('.video-card').forEach(c=>{c.hidden=b.dataset.filter==='all'?c.dataset.home==='false':c.dataset.category!==b.dataset.filter})});
const anims={wipe:[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],drop:[{opacity:0,transform:'translateY(-70px)'},{opacity:1,transform:'none'}],flip:[{opacity:0,transform:'perspective(700px) rotateY(-70deg)'},{opacity:1,transform:'none'}],iris:[{opacity:0,clipPath:'circle(0% at 50% 50%)'},{opacity:1,clipPath:'circle(75% at 50% 50%)'}],spin:[{opacity:0,transform:'rotate(-14deg) scale(.75)'},{opacity:1,transform:'none'}],zoom:[{opacity:0,transform:'scale(.72)'},{opacity:1,transform:'scale(1)'}],left:[{opacity:0,transform:'translateX(-60vw)'},{opacity:1,transform:'none'}],fold:[{opacity:0,transform:'perspective(500px) rotateX(-70deg)'},{opacity:1,transform:'none'}],right:[{opacity:0,transform:'translateX(60vw)'},{opacity:1,transform:'none'}],glitch:[{opacity:0,filter:'blur(12px)',transform:'translateY(20px)'},{opacity:1,filter:'none',transform:'none'}]};
const seen=new IntersectionObserver(entries=>entries.forEach(e=>{const el=e.target;el.classList.toggle('shown',e.isIntersecting);if(e.isIntersecting){const type=el.dataset.anim;if(anims[type]){const node=el.querySelector('.anim');node?.getAnimations().forEach(a=>a.cancel());node?.animate(anims[type],{duration:850,delay:Number(el.dataset.speed||0)*1000,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});}}}),{threshold:.15});document.querySelectorAll('[data-anim]').forEach(el=>seen.observe(el));
function splitTitle(root){let n=0;root.setAttribute('aria-label',root.textContent.replace(/\s+/g,' ').trim());const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>{const out=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(part=>{if(!part)return;if(/^\s+$/.test(part)){out.append(document.createTextNode(' '));return}const word=document.createElement('span');word.className='word';word.setAttribute('aria-hidden','true');[...part].forEach(c=>{const ch=document.createElement('span');ch.className='ch';ch.textContent=c;ch.style.setProperty('--i',n++);word.append(ch)});out.append(word)});node.replaceWith(out)})}
splitTitle(document.querySelector('.split'));
setTimeout(()=>{document.body.classList.add('ready');document.querySelector('#loader')?.classList.add('done');document.querySelector('.wipe')?.classList.add('run')},550);
const bar=document.querySelector('.playhead');addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max?scrollY/max:0})`},{passive:true});



// Always start at the top on a fresh load or refresh.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('load', () => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); });






// Pointer-following 3D tilt for video cards and tool logos.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.work .video-card .card, #skills .tool-grid .card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width;
      const y = (event.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 12;
      const ry = (x - 0.5) * 16;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`;
      card.style.setProperty('--glow-x', `${x * 100}%`);
      card.style.setProperty('--glow-y', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.style.removeProperty('--glow-x');
      card.style.removeProperty('--glow-y');
    });
  });
}









