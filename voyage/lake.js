(() => {
'use strict';

// All three reading paths remain visible in the static HTML without scripts.
(() => {
  const choices = [...document.querySelectorAll('.lake-reading button[aria-controls]')];
  function select(panel) {
    for (const button of choices) {
      const id = button.getAttribute('aria-controls');
      button.setAttribute('aria-pressed', String(id === panel));
      document.getElementById(id).hidden = id !== panel;
    }
  }
  const latest = () => select('latest-list');
  const sync = () => {
    const hash = location.hash.slice(1);
    if (hash === 'topics' || hash === 'start-reading') select(hash);
    else if (hash === 'latest' || hash === 'latest-list' || !hash) latest();
  };
  for (const button of choices) {
    button.addEventListener('click', () => {
      const panel = button.getAttribute('aria-controls');
      select(panel);
      history.replaceState(history.state, '', panel === 'latest-list' ? '#latest' : '#' + panel);
    });
  }
  window.addEventListener('hashchange', sync);
  window.addEventListener('lake:latest', latest);
  latest();
  sync();
})();

// Shared by the live home banner and the immersive view. All units are CSS pixels.
const TAU=Math.PI*2,{sin,cos,pow,abs,exp,sqrt,PI}=Math;
const mix=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.min(1,Math.max(0,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
function randomFrom(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}
function normal(r){return (r()+r()+r()+r()-2)*1.73}
function canvas(c,w,h,d=D){
  const el=c.canvas;el.width=Math.round(w*d);el.height=Math.round(h*d);
  c.setTransform(d,0,0,d,0,0);return c;
}
function buffer(w,h,d){return canvas(document.createElement('canvas').getContext('2d'),w,h,d)}
function glow(c,x,y,w,h,col,power=1){
  if(power<=0||w<=0||h<=0)return;
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=clamp(power);
  const grad=c.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore();
}
function flare(c,x,y,r,a,gold=false){
  if(a<=0)return;c.save();c.globalAlpha*=clamp(a);c.translate(x,y);
  const t=gold?'#ffcf76':'#94cfff';
  glow(c,0,0,r*1.6,r*1.6,t,.17);glow(c,0,0,r*.56,r*.56,t,.68);
  c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(.035*r,-.05*r,r*.72,0);c.quadraticCurveTo(.035*r,.05*r,0,r);
  c.quadraticCurveTo(-.035*r,.05*r,-r*.72,0);c.quadraticCurveTo(-.035*r,-.05*r,0,-r);
  c.fillStyle='#fffde9';c.fill();c.restore();
}
const foldPoints=[];
function makePaper(){
  // An origami hull made of independently lit, creased planes.
  const c=buffer(1040,510,1),r=randomFrom(5198);
  const stern=[10,239],bow=[1030,169],baseL=[342,486],baseR=[760,462],fold=[498,353],peak=[541,35],aft=[230,284],fore=[843,225];
  function plane(pts,from,to,colors,ink=0,angle=0){
    const grad=c.createLinearGradient(...from,...to);
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color));
    c.save();c.beginPath();pts.forEach(p=>c.lineTo(...p));c.closePath();
    c.fillStyle=grad;c.fill();c.strokeStyle='#ffefc5';c.lineWidth=1.45;c.stroke();c.clip();
    if(ink>0){
      c.save();c.translate(500,260);c.rotate(angle);c.fillStyle='#4c3627';
      const text='也许是从我的世界掠过的只言片语也许是念念不忘的一幅画面它们早在我的心中埋下种子静待发呆时的思索将它们浇灌成文字';
      c.font='17px "Songti SC",serif';
      for(let x=-580;x<590;x+=31){
        const k=Math.floor(r()*text.length);
        for(let j=0;j<42;j++){c.globalAlpha=ink*(.34+r()*.64);c.fillText(text[(j+k)%text.length],x,j*20-400)}
      }
      c.restore();
    }
    c.restore();
  }
  plane([stern,[512,197],bow,[520,406]],stern,bow,['#fff3c8','#b77840','#794121','#f4b968','#ffedb0']);
  plane([stern,[460,212],fold],stern,fold,['#f7dbac','#99744d','#6f371d']);
  plane([[647,202],bow,[792,314]],bow,[771,227],['#fff4c8','#ffca7b','#ba6b28']);
  plane([aft,peak,[588,387],[404,400]],aft,peak,['#e0a052','#ffcd73','#ffecb6','#fff6d6','#fffbe8'],.11,.1);
  plane([peak,fore,[822,303],[576,380]],peak,[810,285],['#dba35e','#ffdd92','#ffc56d','#c0722d'],.12,-.25);
  plane([peak,[577,358],[554,353]],peak,[573,343],['#fff6d4','#ffcb63']);
  plane([stern,fold,baseL],stern,fold,['#9faabc','#e4d3af','#ffedbe','#f9b95a'],.17,-.22);
  plane([baseL,fold,baseR],baseL,baseR,['#a66634','#cf873d','#8a4e29']);
  plane([fold,bow,baseR,baseL],[614,250],[725,498],['#fffde0','#fff1bd','#fdd492','#edaf5a','#ce8641'],.145,-.16);
  plane([fold,[1030,169],[798,273]],fold,bow,['#ef992c','#ffcf70','#fff4bf']);
  plane([baseL,fold,[446,365]],baseL,fold,['#b07a40','#bd6c27']);
  c.strokeStyle='#ffffec';c.lineWidth=4.2;c.beginPath();c.moveTo(...stern);c.lineTo(...fold);c.lineTo(...bow);c.stroke();
  c.beginPath();c.moveTo(...aft);c.lineTo(...peak);c.lineTo(...fore);c.strokeStyle='#fff8d8';c.stroke();
  c.globalCompositeOperation='source-atop';
  glow(c,546,318,280,184,'#fff3a6',.45);
  const px=c.getImageData(0,0,1040,510);
  for(let i=0;i<px.data.length;i+=4){if(px.data[i+3]){const z=normal(r)*7;px.data[i]+=z;px.data[i+1]+=z;px.data[i+2]+=z}}
  c.putImageData(px,0,0);paper=c.canvas;
  for(let i=0;i<50000&&foldPoints.length<N;i++){
    const x=Math.floor(r()*1040),y=Math.floor(r()*510),idx=(y*1040+x)*4;
    if(px.data[idx+3]>180)foldPoints.push([x/1040-.5,(y/510)*.481-.451]);
  }
}
function renderBoat(t,x,y,tilt,reflection){
  const b=B;
  glow(g,x,y-b*.14,b*.8,b*.6,'#ffac4b',.16);
  glow(g,x,y-b*.03,b*.6,b*.22,'#ffb042',.23);
  glow(g,x,y,b*.7,b*.032,'#ffe7a3',.51);
  glow(g,x,y+b*.15,b*.22,b*.46,'#e59c4a',.24);
  // Mirror the folds into strips with shorter, higher-frequency ripples near the hull.
  g.save();const a0=g.globalAlpha*reflection;
  for(let i=0;i<98;i++){
    const q=i/98,sy=480-462*q,dx=(sin(i*1.42+t*2.2)+cos(i*.51-t*.97)+sin(i*2.7+t))*b*(.004+q*.06);
    g.globalAlpha=a0*(1-q)**2*(.22+.19*sin(i*2.4+t*.72));
    g.drawImage(paper,0,sy,1040,4.4,x-b*.5+dx,y+q*b*.4,b,b*.0042);
  }
  g.restore();
  g.save();g.translate(x,y);g.rotate(tilt);
  g.drawImage(paper,-b*.50,-b*.451,b,b*.481);
  g.restore();
  const r=randomFrom(8002);
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<1100;i++){
    const u=normal(r),p=r()**2,d=p*b*.48,s=(.4+r()**4*6)*b/290,h=.44+r();
    const xx=x+u*b*(.15+p*.12)+6*sin(t+u*8+p*13),yy=y+d+u*.9;
    g.fillStyle=i%4===0?'#fff5be':'#ffbb61';g.globalAlpha=a0*(1-p)**2*(.46+.37*sin(t*1.41+p*62+u*50));
    g.fillRect(xx,yy,s,h);
  }
  g.restore();
}

// Keep the blog mounted throughout the voyage. The camera only borrows its
// foreground for the moments when articles and the lake are visible together.
const $=s=>document.querySelector(s);
const header=$('#page-header'),reading=$('#content-inner'),deck=$('#body-wrap');
if(!$('#lake')||!$('#sail'))return;
const lakeTitle=document.title,root=document.documentElement;
const g=$('#lake').getContext('2d'),sail=$('#sail'),motion=$('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,B,paper,x,y,phase=0,previous=0,id=0,paused=reduced.matches,afloat=true;
const N=0,dust=[],rand=randomFrom(3881);
for(let i=0;i<143;i++)dust.push([rand(),rand(),rand()**2,rand()*TAU]);
makePaper();
function geometry(){
  W=header.clientWidth;H=header.clientHeight;
  const width=Math.max(W,H*2400/1351);
  x=W*.5-width*.012;y=H-width*.061;
  B=Math.max(85,Math.min(139,width*.103,H*.282));
}
function measure(){
  geometry();canvas(g,W,H,Math.min(2,devicePixelRatio));
  Object.assign(sail.style,{left:x+'px',top:y+'px',width:B*1.15+'px',height:B*.67+'px'});
  draw();
}
function draw(){
  g.clearRect(0,0,W,H);
  for(const [a,b,c,f] of dust){
    const u=a*W+sin(f+.33*phase)*9,v=b*H+cos(f+.33*phase)*9-10*sin(phase*.2+f);
    const alpha=(.53+.43*sin(phase*(.35+c*.21)+f))*(.24+.75*c);
    if(c>.68)flare(g,u,v,3.4*c,alpha,true);
    else{g.globalAlpha=alpha;g.fillStyle='#fff6d7';g.fillRect(u,v,1+c,1+c);g.globalAlpha=1}
  }
  const xx=x+sin(phase*.48)*B*.042,yy=y+cos(phase*.95)*1.7;
  g.save();g.translate(xx,yy);
  for(let j=0;j<6;j++){
    const f=(j/6+phase*.126)%1;
    g.beginPath();g.ellipse(0,3+7*f,B*(.27+f*.53),B*(.012+.067*f),0,0,TAU);
    g.strokeStyle='rgba(255,233,163,'+(.45*sin(f*PI)*(1-f))+')';g.lineWidth=1;g.stroke();
  }
  renderBoat(phase,0,0,-.04+.037*sin(phase*.82),1);
  g.restore();
}
function tick(now){
  id=0;
  if(paused||document.hidden||!afloat||atSea)return;
  if(now-previous>=32){
    phase+=Math.min(66,now-previous)*.001;previous=now;draw();
  }
  id=requestAnimationFrame(tick);
}
function wake(){if(!id&&!paused&&afloat&&!atSea&&!document.hidden)id=requestAnimationFrame(tick)}
function sync(){
  motion.title=paused?'播放动画':'暂停动画';motion.setAttribute('aria-label',motion.title);
  motion.querySelector('use').setAttribute('href',paused?'#play':'#pause');wake();
}
motion.onclick=()=>{paused=!paused;sync()};

let atSea=false,frame=null,stopScroll=()=>{};
const resize=new ResizeObserver(measure);
const view=new IntersectionObserver(([entry])=>{afloat=entry.isIntersecting;wake()});
reduced.addEventListener('change',()=>{paused=reduced.matches;sync()});
document.addEventListener('visibilitychange',wake);
resize.observe(header);
view.observe(header);
measure();sync();

// Give the ripples a moment to settle before the reader takes over. All
// interaction cancels the whole move, including its short initial hold.
function readLatest(instant){
  const target=reading.querySelector('#latest');
  const settle=()=>{
    target.tabIndex=-1;target.focus({preventScroll:true});
  };
  const at=()=>target.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(target).scrollMarginTop);
  if(instant){window.scrollTo({top:at(),behavior:'instant'});settle();return}
  const interrupt=new AbortController(),{signal}=interrupt;
  let frame,elapsed=0,prev,expected=scrollY;
  stopScroll=()=>{interrupt.abort();cancelAnimationFrame(frame);stopScroll=()=>{}};
  for(const type of ['wheel','pointerdown','touchstart','keydown','popstate','hashchange']){
    addEventListener(type,stopScroll,{signal,passive:true});
  }
  function step(now){
    // A scrollbar drag or native navigation may move the viewport without
    // delivering a corresponding key or wheel event to the document.
    if(signal.aborted||abs(scrollY-expected)>1){stopScroll();return}
    elapsed+=Math.min(72,now-(prev??now));prev=now;
    const t=reduced.matches?1:clamp((elapsed-350)/1180);
    if(t>0){
      window.scrollTo({top:at()*(.5-.5*cos(PI*t)),behavior:'instant'});
      expected=scrollY;
    }
    if(t<1)frame=requestAnimationFrame(step);
    else{stopScroll();settle()}
  }
  frame=requestAnimationFrame(step);
}
// Only the top document owns browser history. A chapter replaces the current
// voyage entry, so Back always closes the experience in a single step.
function chapter(){
  const match=location.hash.match(/^#story(?:-(book|library|thoughts|years|works|again))?$/);
  return match&&(match[1]||'start');
}
function guardMenu(){
  // The "回到文章" link can be directly above a dropdown. A stationary
  // pointer should not open it as the fixed header slides into place.
  const menu=$('#nav'),guard=new AbortController();
  menu.classList.add('just-landed');
  // Keep the menu's normal pointer handler from announcing an expanded
  // submenu to screen readers while the cursor is still on the return link.
  menu.addEventListener('pointerenter',event=>{
    if(event.target.matches('.menus_item'))event.stopPropagation();
  },{capture:true,signal:guard.signal});
  function release(){
    menu.classList.remove('just-landed');
    guard.abort();
  }
  for(const type of ['pointermove','pointerdown','keydown']){
    window.addEventListener(type,release,{signal:guard.signal,passive:true});
  }
}
function resume(){
  if(!frame)return;
  if(atSea)guardMenu();
  frame.remove();
  frame=null;
  root.classList.remove('voyaging','near-lake','boarding');
  deck.inert=false;
  header.style.removeProperty('opacity');
  header.style.removeProperty('translate');
  reading.style.removeProperty('translate');
  document.title=lakeTitle;
  atSea=false;
  measure();sync();
}
function sessionFor(view,forest,entry){
  return {
    forest,dust,phase,paused,entry,
    skip:!!entry||paused||reduced.matches||!forest,
    position(){
      geometry();
      Object.assign(this,{W,H,B,viewHeight:innerHeight,top:header.getBoundingClientRect().top});
    },
    ready(){
      if(frame!==view)return;
      if(!entry)history.pushState(null,'','#story');
      root.classList.remove('boarding');
      root.classList.add('voyaging');
      document.title='言照，未完待续';
      atSea=true;
      deck.inert=true;
      view.focus({preventScroll:true});
    },
    chapter(id){
      history.replaceState(null,'',id==='start'?'#story':'#story-'+id);
    },
    foreground(opacity,offset,lift){
      root.classList.add('near-lake');
      header.style.opacity=opacity;
      header.style.translate='0 '+offset+'px';
      reading.style.translate='0 '+lift+'px';
    },
    hide(){
      root.classList.remove('near-lake');
    },
    returnToLake(){
      this.hide();
      window.dispatchEvent(new Event('lake:latest'));
      window.scrollTo({top:0,behavior:'instant'});
      this.position();
    },
    land(t,instant){
      phase=t;
      if(frame!==view)return;
      history.pushState(null,'','#latest');
      resume();
      readLatest(instant||paused);
    }
  };
}
async function embark(entry=null){
  if(frame)return;
  stopScroll();
  const view=frame=document.createElement('iframe');
  view.id='voyage-frame';
  view.title='言照，未完待续 · 星海漫游';
  view.src='/voyage/';
  root.classList.add('boarding');
  // Decode the same file the banner already uses so the boat never jumps
  // between a CSS crop and the camera's first frame.
  let forest=new Image();
  forest.src=$('.forest').dataset.src||'/img/bk1.webp';
  try{
    await forest.decode();
    if(new URL(forest.src).origin!==location.origin)forest=null;
  }catch{forest=null}
  if(frame!==view)return;
  if(header.getBoundingClientRect().bottom<0)window.scrollTo({top:0,behavior:'instant'});
  view.voyage=sessionFor(view,forest,entry);
  view.voyage.position();
  view.addEventListener('load',()=>{
    // A script or asset failure must never leave an invisible scroll lock.
    if(view===frame&&!atSea){
      resume();
      location.assign(view.src);
    }
  },{once:true});
  document.body.append(view);
}
function launch(event){
  if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
  event.preventDefault();
  embark();
}
sail.addEventListener('click',launch);
function followHistory(){
  const target=chapter();
  if(target){embark(target);return}
  if(frame){
    resume();
    if(location.hash==='#latest'){
      window.dispatchEvent(new Event('lake:latest'));
      readLatest(true);
    }else if(!location.hash)sail.focus({preventScroll:true});
  }
}
addEventListener('hashchange',followHistory);
followHistory();

})();