(() => {
'use strict';
const posts = [{"id":"8d48","title":"书评|《献给阿尔吉侬的花束》","date":"2021-11-10","quote":"当我们苦苦追寻着某样事物时，我们常常会忽略我们为此失去了什么。"},{"id":"38ea","title":"回家乡","date":"2022-01-05","quote":"我看到了蛋糕店，买了个最小的蛋糕，与以前一样，一元钱一个，但吃起来已经没有以前那份欢喜。"},{"id":"c5e8","title":"《目送》2022","date":"2022-01-08","quote":"我拖着一个行李箱下车，回头又看了看父母，他们看着我走进机场大厅，我再回头，已经看不到他们了，他们走了吗？"},{"id":"c7ac","title":"《三体》书评","date":"2022-02-05","quote":"《三体》最吸引我的也正是这些对人心的探讨。"},{"id":"b258","title":"三观的变化","date":"2022-02-12","quote":"早年的我，自认为还是很单纯的，以为凡事都有个答案，问题总是能解决的。"},{"id":"9be5","title":"书评《边城》","date":"2022-03-07","quote":"《边城》中没有出现一个坏人，每个人都有着热心肠，都非常淳朴，到最后却每个人都有悲伤。"},{"id":"20ec","title":"《心灵奇旅》有感","date":"2022-04-20","quote":"我似乎误会了一件事，把“目标”当作快乐的源泉，但实现目标只是暂时的结果，过程才是生活的常态，我的快乐应来自于过程和日常的生活。"},{"id":"5ea1","title":"关于悲剧","date":"2022-07-12","quote":"我不理解，美好的事物为什么不让它美好下去呢？"},{"id":"63db","title":"那些过往","date":"2022-07-12","quote":"我心里会觉得好神奇啊，这片天地，有着我的位置。"},{"id":"a34","title":"关于不确定性","date":"2022-07-12","quote":"许多人无畏外在的困难险阻，但害怕自己的内心动摇。"},{"id":"668b","title":"《流浪地球2》观后感","date":"2023-02-25","quote":"我感受到了一种浪漫，真正的，“星辰大海”的浪漫。整个人类的浪漫和理想。"},{"id":"f938","title":"关于写作和理想","date":"2023-04-03","quote":"我心中最好的文学，能够帮助各种各样的人，无论他的生活现状有多么贫瘠，他都可以从文学中获得抵御的力量。"},{"id":"7dd3","title":"《伤心者》书评","date":"2023-06-26","quote":"她只知道儿子很伤心，她也陪着他一起伤心。"},{"id":"2a0d","title":"二十岁生日随笔","date":"2023-08-26","quote":"希望自己能做想做的事，多从生活中发现快乐和幸福吧。"},{"id":"e9a9","title":"书评《朝闻道》","date":"2024-04-02","quote":"广义相对论跨越百年时光，将真理之美，如此清楚地展现在我面前。"},{"id":"3fe","title":"《基督山伯爵》：忍耐、等待和希望","date":"2024-04-13","quote":"报仇、弥补……永远回不到当初。"},{"id":"1ea8","title":"《战争与和平》","date":"2024-05-27","quote":"人应当在悲伤中沉浸多久？迅速摆脱是精神的强大，还是感情的浅薄？"},{"id":"7506","title":"《羊脂球》——莫泊桑短篇小说集","date":"2024-06-06","quote":"什么才是真正的教养和素养？是身份，阶级，行当？还是善良、爱国和一些内心的坚持。"},{"id":"48e3","title":"关于这个Blog的一些说明","date":"2024-07-15","quote":"可我想保留那些现在可能不再认同的话。"},{"id":"6db1","title":"生活只在现在——《我想吃掉你的胰脏》有感","date":"2026-10-26","quote":"生活一直在路上，生活早就开始了。"},{"id":"56a9","title":"带着勇气热爱生活——海贼王感悟系列1","date":"2026-10-27","quote":"从路飞冒险的黎明看到他成为四皇，我也从小学生成为了现在的大四学生。"}];
const shore = window.frameElement?.voyage || null;
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const byId=id=>posts.find(p=>p.id===id);
const two=n=>String(n).padStart(2,'0');
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const site=location.origin+'/';
const link=(url,t)=>'<a class="text-link" target="_blank" rel="noopener" href="'+new URL(url,site).href+'">'+t+' '+icon('out')+'</a>';
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const books=[
 ['668b','流浪地球 2',46,41],['c7ac','三体',24,13],['e9a9','朝闻道',57,6],
 ['7dd3','伤心者',85,25],['9be5','边城',72,57],['c5e8','目送',87,82],
 ['56a9','海贼王',49,88],['20ec','心灵奇旅',24,65],['8d48','献给阿尔吉侬的花束',14,39]
];
const ideas=[['成长与理想','2a0d'],['故乡与记忆','38ea'],['科幻与想象','e9a9'],['写作与文学','f938'],['爱与悲悯','1ea8'],['理解他人与社会','7506']];
const topics=['growing','hometown','imagination','writing','compassion','society'];
const works=[
 ['深度学习最优化实验室','改变学习率，在同一张曲面上，看不同的优化器怎样走向谷底。','dlopt2026-learning-notes/'],
 ['AI 自主机器人学习实验室','从感知周围的世界，到决定下一步往哪走，跟着机器人做一遍实验。','ai-autonomous-robots-learning-lab/#home'],
 ['EasyPub','在 Obsidian 写完一篇文章，预览它在公众号、博客、知乎和小红书里的不同模样。','easyPub/'],
 ['Bangumi Sync','把 Bangumi 的收藏、短评和观看进度，同步到自己的 Obsidian 笔记里。','bangumi-sync/'],
 ['孙燕姿音乐馆','从 2000 年的第一张唱片出发，重访孙燕姿的专辑和现场。','https://yanzi.threeyang.top/'],
 ['漫笺','按系列整理漫画，给喜欢的分镜写上注脚。再打开笔记，就能翻回那一页。','https://manjian.threeyang.top/']
];
const session=new AbortController();
const listen=(target,type,fn,options={})=>target.addEventListener(type,fn,{...options,signal:session.signal});
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motionPref.matches||!!shore?.paused,dirty=true,book=0,idea=0,work=0,when=posts.findIndex(p=>p.id==='48e3'),lastRandom=-1;
let formChanged=-10,themeChanged=-10,clock=0,bookChanged=-10,timeChanged=-10;
let previousWork=0,previousIdea=0,previousBook=0,previousTime=when;
function showLeaf(sel,id,detailed=false){
  const p=byId(id),el=$(sel);
  el.innerHTML='<q>'+safe(p.quote)+'</q><p class="by">'+(detailed?'博客发布于 '+p.date+'　 · 　':'')+safe(p.title)+'</p>'+link('posts/'+p.id+'/','读原文');
  if(sel==='#theme-leaf')el.insertAdjacentHTML('beforeend',link('topics/'+topics[idea]+'/','同主题文章'));
  if(!paused) el.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
  dirty=true;
}
function press(sel,n){all(sel).forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));dirty=true}
function setupPager(sel,step){
  const el=$(sel);
  el.innerHTML='<button class="prev" aria-label="上一篇">'+icon('arrow')+'</button><div></div><button aria-label="下一篇">'+icon('arrow')+'</button>';
  el.firstElementChild.onclick=()=>step(-1);
  el.lastElementChild.onclick=()=>step(1);
}
function page(sel,n,count){$(sel+' div').innerHTML=two(n+1)+' <span> / '+two(count)+'</span>'}
function showBook(n){
  previousBook=book;
  book=(n+books.length)%books.length;
  press('.star',book);showLeaf('#book-leaf',books[book][0]);
  page('#book-pager',book,books.length);
  bookChanged=paused?-10:clock;
}
for(const [i,[id,title,x,y]] of books.entries()){
  const el=document.createElement('button');el.className='star';
  el.style.left=x+'%';el.style.top=y+'%';el.innerHTML='<i></i>'+title;
  el.onclick=()=>showBook(i);
  $('.atlas').append(el);
}
$('#lines').innerHTML=[[0,1,8,7,0,4,3,2,1],[0,2],[7,6,4,5,6]].map(ids=>'<polyline points="'+ids.map(i=>books[i].slice(2).join(',')).join(' ')+'"/>').join('');
setupPager('#book-pager',d=>showBook(book+d));showBook(0);
function list(name,data,select){
  data.forEach(([t],i)=>{
    const b=document.createElement('button');b.innerHTML='<span>'+two(i+1)+'</span>'+t+(name==='.projects'?icon('arrow'):'');b.onclick=()=>select(i);$(name).append(b);
  });select(0);
}
list('.themes',ideas,i=>{
  previousIdea=idea;idea=i;press('.themes button',i);showLeaf('#theme-leaf',ideas[i][1]);themeChanged=paused?-10:clock;
});
list('.projects',works,i=>{
  previousWork=work;work=i;press('.projects button',i);
  $('#project-leaf').innerHTML='<p>'+works[i][1]+'</p>'+link(new URL(works[i][2],'https://threeyang.top/'),i<2?'进入实验室':i===4?'进入音乐馆':i===5?'打开漫笺官网':'查看项目');
  formChanged=paused?-10:clock;
});
function showTime(n){
  previousTime=when;timeChanged=paused?-10:clock;
  when=(n+posts.length)%posts.length;press('.point',when);
  showLeaf('#time-leaf',posts[when].id,true);
  page('#time-pager',when,posts.length);
}

posts.forEach((p,i)=>{
  const y=p.date.slice(0,4);
  const first=posts.findIndex(d=>d.date.startsWith(y)),count=posts.filter(d=>d.date.startsWith(y)).length;
  const el=document.createElement('button');el.className='point';el.title=p.date+'　'+p.title;el.setAttribute('aria-label',el.title);
  el.style.flexGrow=1+2/count;
  el.innerHTML='<i></i>'+(i===first+Math.floor((count-1)/2)?'<small>'+y+'</small>':'');
  el.onclick=()=>showTime(i);
  $('.ribbon').append(el);
});
setupPager('#time-pager',d=>showTime(when+d));showTime(when);
const found=$('#found');
function pick(){
  let n;do{n=Math.floor(Math.random()*posts.length)}while(n===lastRandom);
  lastRandom=n;showLeaf('#random-leaf',posts[n].id,true);
}
$('#drift').onclick=()=>{pick();found.showModal()};
$('#close').onclick=()=>found.close();
$('#more').onclick=pick;
found.addEventListener('click',e=>{
  const r=found.getBoundingClientRect();
  if(e.target===found&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))found.close();
});
function toggleMotion(stop){
  if(stop)formChanged=bookChanged=themeChanged=timeChanged=-10;
  paused=stop;document.documentElement.classList.toggle('still',paused);
  const el=$('#motion');el.title=paused?'播放动画':'暂停动画';el.setAttribute('aria-label',el.title);
  el.innerHTML=icon(paused?'play':'pause');dirty=true;
}
toggleMotion(paused);
$('#motion').onclick=()=>toggleMotion(!paused);
listen(motionPref,'change',e=>toggleMotion(e.matches));
for(const group of all('main [role=group]')){
  group.addEventListener('keydown',e=>{
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];if(!delta)return;
    const items=Array.from(group.querySelectorAll('button')),i=items.indexOf(e.target);if(i<0)return;
    e.preventDefault();const b=items[(i+delta+items.length)%items.length];b.focus({preventScroll:true});b.click();
  });
}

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

// All geometry is in CSS pixels. The sky, paper grain and thread bundles are cached.
const sky=$('#sky').getContext('2d'),g=$('#scene').getContext('2d');
let W,H,D,phone,boatX,boatY,B,paper,waves=[],stars=[],embers=[],skyDust=[],glints=[];
let aimX=0,aimY=0,mx=0,my=0;
function buildSky(){
  const r=randomFrom(27313);stars=[];skyDust=[];embers=[];
  sky.fillStyle='#040a16';sky.fillRect(0,0,W,H);
  glow(sky,W*.66,H*.56,W*.88,H*.78,'#102949',.72);
  glow(sky,W*.69,H*.63,W*.49,H*.46,'#134270',.65);
  const temp=buffer(W,H,Math.min(D,1.15)),img=temp.createImageData(temp.canvas.width,temp.canvas.height),pixels=img.data;
  const lut=Array.from({length:65536},()=>r());
  const noise=(x,y)=>{
    const ix=Math.floor(x),iy=Math.floor(y),a=ease(x-ix),b=ease(y-iy),i=ix+iy*256;
    return mix(mix(lut[i&65535],lut[i+1&65535],a),mix(lut[i+256&65535],lut[i+257&65535],a),b);
  };
  for(let j=0,k=0;j<img.height;j++)for(let i=0;i<img.width;i++,k+=4){
    const u=i/img.width,v=j/img.height,x=u*W/H,y=v+.48*u;
    let z=0,f=3;
    for(let o=0;o<6;o++,f*=2.15)z+=(noise(x*f+o*14,y*f)-.45)*pow(.56,o);
    const a=pow(clamp(1.65*(.55+z)),2)*exp(-pow((y-.82+z*.2)*5.2,2));
    const weight=a*(.09+ease((u-.33)*2)*.91)*.55;
    const grain=(r()-.5)*6;
    pixels[k]=12*weight+grain;pixels[k+1]=35*weight+grain;pixels[k+2]=56*weight+grain;pixels[k+3]=250;
  }
  temp.putImageData(img,0,0);
  sky.globalCompositeOperation='lighter';sky.drawImage(temp.canvas,0,0,W,H);sky.globalCompositeOperation='source-over';
  for(let i=0;i<Math.min(W*H/235,10000);i++){
    const x=r()*W,y=r()*H,s=.21+pow(r(),5)*1.15;
    const a=(.13+pow(r(),2)*.75)*(x<W*.43?.65:1);
    sky.fillStyle=r()<.18?'#ffdc98':'#c0e0ff';sky.globalAlpha=a;
    sky.fillRect(x,y,s,s);
    if(s>1.09&&a>.36){glow(sky,x,y,4,4,'#719cee',.6);if(r()<.32)stars.push([x,y,s*4,r()*TAU,r()<.38])}
  }
  sky.globalAlpha=1;
  for(let i=0;i<180;i++)skyDust.push([r(),r(),r()*TAU,.35+r()**3*1.8,r()]);
  for(let i=0;i<420;i++)embers.push([r(),normal(r),r(),r(),r()]);
  // Fine streaks at different depths, with a directional head.
  for(const [u,v,l,m] of [[.895,.153,.135,.47],[.596,.26,.105,.43],[.156,.22,.056,.32],[.948,.283,.05,.22],[.48,.375,.053,.29]]){
    const x=W*u,y=H*v,dx=Math.min(W,H*1.8)*l,dy=-dx*.43;
    const gr=sky.createLinearGradient(x,y,x+dx,y+dy);
    gr.addColorStop(0,'#fcdfb1bb');gr.addColorStop(.15,'#a7d6ff99');gr.addColorStop(1,'#71a6ef00');
    sky.beginPath();sky.moveTo(x,y);sky.lineTo(x+dx,y+dy);sky.lineWidth=.8;sky.strokeStyle=gr;sky.globalAlpha=m;sky.stroke();
    flare(sky,x,y,4,.75,true);
  }
  sky.globalAlpha=1;
}
function swell(u,v,layer){
  const clear=phone?0:exp(-pow((u-.258)*5.05,4));
  const raw=surface(u,v,layer);
  const gap=layer===0?.237:layer===1?.142:layer===2?.073:0;
  return raw*(1-.16*clear)+clear*gap*H;
}
function surface(u,v,layer){
  const strength=phone?.58:1;
  const dx=u-boatX/W,at=1-exp(-dx*dx*42),z=v-.5;
  if(layer===0)return (.026+(.082*sin(8.8*u-1.1+v*.79)-.055*sin(14*u+v*.9)+.026*sin(24.5*u+v*1.9)-.067)*at*strength+z*(.067+.15*at)+.015*sin(12*u+v*4.4))*H;
  if(layer===1)return (.023+(.059*sin(11.4*u-1.08+v*.9)+.034*sin(21*u-v*1.4)-.005)*at*strength+z*(.042+.1*at)+.012*sin(13*u+v*3.4))*H;
  if(layer===2)return (.115+(.11*sin(10*u-2.7+v*2.2)+.04*sin(18*u+v*.9)+.04*sin(6*u+5.4))*at*strength+z*(.18+.10*at)+.022*sin(9*u+v*3.5))*H;
  return (.226+(.084*sin(7*u+v*3.5)+.047*sin(15*u+1+v*1.8))*strength+z*.19)*H;
}
function makeWaves(){
  const r=randomFrom(708);
  waves=[];glints=[];
  for(let layer=0;layer<4;layer++){
    const c=buffer(W*1.1,H*.82,Math.min(1.65,D)),offset=H*.3;
    const lines=layer===0?76:58;
    const width=Math.min(1.36,Math.max(.78,W/1400));
    c.translate(.05*W,offset);
    c.globalCompositeOperation='lighter';
    for(let n=0;n<lines;n++){
      const v=(n+.35*r())/lines,phase=r()*TAU;
      const strand=r()>.89;
      c.beginPath();
      for(let i=-.05;i<=1.06;i+=.004)c.lineTo(i*W,swell(i,v,layer)+sin(i*37+phase)*1.65);
      c.strokeStyle=layer===1&&strand?'#face93':'#61b2ff';c.lineWidth=strand?.65:.45;c.globalAlpha=(strand?.33:.065)*(.4+r()*.6);c.stroke();
      for(let x=-.05*W;x<W*1.05;x+=width*(1.3+r()*5.1)){
        const u=x/W,level=abs(v-.45),ds=normal(r),hv=.08+.85*abs(cos(u*13+v*2+layer));
        const yy=swell(u,v,layer)+sin(u*37+phase)*1.65+ds*(.88+level*8.8)*width;
        const gold=layer===1&&r()<.11+exp(-((x-boatX)**2)/(B*B*.7))*.76;
        const size=width*(.32+r()**4*1.05)*(.77+layer*.16);
        c.globalAlpha=clamp((.15+r()*.8)*hv*(gold?1:.78)*(layer===0?.68:1));
        c.fillStyle=gold?'#ffbc62':r()<.12?'#e5f8ff':r()<.66?'#76ccff':'#428eff';
        c.fillRect(x,yy,size*(1+r()*.4),size);
        if(r()<.012)glints.push([x,yy,layer,r()*TAU,gold,size]);
      }
    }
    // A veil of tiny airborne droplets above the crests.
    for(let i=0;i<W*4;i++){
      const u=r()*1.1-.05,v=r(),y=swell(u,v,layer)+normal(r)*.034*H;
      c.fillStyle=layer===1&&r()<.2?'#f4d18f':'#8cc5ff';c.globalAlpha=r()**3*.7;const s=.3+r()*1.25;
      c.fillRect(u*W,y,s,s);
    }
    waves.push(c.canvas);
  }
}
function wavePass(layer,t,base,opacity){
  const dx=sin(t*.21+layer*1.9)*W*.012+mx*(layer+1)*1.4,dy=cos(t*.45+layer)*H*.005;
  g.save();g.globalAlpha*=opacity;g.globalCompositeOperation='lighter';
  g.drawImage(waves[layer],dx-.05*W,base+dy-H*.3,1.1*W,.82*H);
  g.translate(dx,base+dy);
  for(const [x,y,l,p,warm,s] of glints){
    if(l!==layer)continue;
    const a=sin(p+t*(.93+s*.41));
    if(a>.4)flare(g,x,y,s*4.3,clamp((a-.4)*1.34),warm);
  }
  g.restore();
}
function lightTrail(t,x,y){
  // Calligraphic traces rise from the paper into the upper sky.
  const bh=Math.min(H*.46,B*1.55);
  const trail=u=>[x+B*(.52*sin(u*5.4+.1)-.92*u+.08),y-B*.21-bh*(u+.065*sin(7*u))];
  const chars='星辰故乡海风理想光远方岁月';
  g.save();const alpha=g.globalAlpha;
  g.globalCompositeOperation='lighter';
  for(const [phase,d,k,m,n] of embers){
    const u=(phase+t*(.014+k*.028))%1,a=(1-u)**1.25;
    const point=trail(u),xx=point[0]+B*(d*(.04+u*.2)+.045*sin(m*9+t*.36+u*7)),yy=point[1]+B*(m-.5)*.31;
    g.globalAlpha=alpha*a*(.4+.58*(.5+.5*sin(t*1.1+n*19)));
    g.fillStyle=n>.24?'#ffd681':'#d0e8fb';let s=.35+2.1*n**4;
    g.fillRect(xx,yy,s,s);if(n>.85)glow(g,xx,yy,s*4.4,s*4.4,'#ffb34b',.38);
  }
  g.restore();
  const spots=[[.47,.33],[.54,.43],[.62,.22],[.71,.32],[.8,.25],[.853,.39],[.92,.32],[.59,.34],[.395,.52],[.9,.51],[.09,.43],[.193,.205],[.73,.16]];
  spots.forEach(([u,v],i)=>{
    if(phone&&i>9)return;
    const factor=phone?.78:1;
    const px=phone?((u-.4)*1.5+.08)*W:W*u,py=phone?H*(.43+v*.53):H*v;
    const phase=2.8*i+t*.35;
    g.save();g.translate(px+5*sin(phase)+mx*7,py+6*cos(phase)+my*8);g.rotate(sin(phase*.8)*.28);
    g.font=Math.max(13,Math.min(24,(14+i%3*4)*factor*W/(phone?420:1420)))+'px Ink,serif';g.fillStyle=i%3===1?'#ffdc99':'#c4dfff';
    g.globalAlpha*=.3+.13*sin(phase);g.fillText(chars[i],0,0);g.restore();
  });
}
function atmosphere(t){
  for(const [x,y,s,a,warm] of stars)flare(g,x,y,s,.42+.37*sin(.95*t+a),warm);
  g.save();
  for(const [u,v,p,s,q] of skyDust){
    const x=W*u+sin(t*.25+p)*7+mx*s*6,y=(v*H+H-(t*(s+1)*1.9)%H)%H+my*s*5;
    g.globalAlpha=.4+.34*sin(t*.93+p);g.fillStyle=q>.6?'#ffdc97':'#c3dbff';
    g.fillRect(x,y,s,s);if(s>1.5)glow(g,x,y,7,7,q>.6?'#ffbd63':'#689dff',.38);
  }
  g.restore();
}
function floatX(t){return boatX+mx*6+sin(t*.39)*3}
function floatY(t){return boatY+my*3+cos(t*.95)*B*.009}
// The boat drifts to the centre. Its folds become the opening pages.
function boatPose(t,p){
  const q=ramp(.025,.33,p);
  return {x:floatX(t),y:floatY(t)+B*.048*q,k:1+.08*q,tilt:-.024+sin(t*.87)*.022-.087*q};
}
function ocean(t,p,omitBoat=false){
  if(p>=.61)return;
  const {x,y,k,tilt}=boatPose(t,p),fade=1-ramp(.085,.368,p);
  const surface=floatY(t)+H*.12*ramp(.04,.61,p);
  g.save();
  g.globalAlpha=fade;
  glow(g,x,surface,W*.63,H*.26,'#2372c4',.26);
  wavePass(0,t,surface,.86);wavePass(1,t,surface,.94);
  lightTrail(t,x,y);
  g.save();g.translate(x,y);g.scale(k,k);
  g.globalAlpha=1-ramp(.152,.324,p);
  if(!omitBoat&&p<.34)renderBoat(t,0,0,tilt,1-ramp(.06,.205,p));
  g.restore();
  wavePass(2,t,surface,.82);wavePass(3,t,surface,.73);
  if(!phone)glow(g,W*.272,H*.5,W*.197,H*.21,'#051329',.36);
  g.restore();
}

// The same particles travel between reading, ideas, time, projects and the signature.
const N=2650,forms=[],points=[],inkPoints=[];
const tracks=all('.track'), acts=all('.act'), chapters=['序章','书影','思绪','年轮','作品','尾声'];
let rects=[],anchors=[],ticks=[],stops=[],ends=[],active=-1,formScale,orbitR,inkScale;
const ramp=(a,b,x)=>ease((x-a)/(b-a));
const gate=(a,b,c,d,x)=>ramp(a,b,x)*(1-ramp(c,d,x));
const fixedY=i=>rects[i].y-clampY(i);
let playhead=scrollY;
const clampY=i=>motionPref.matches?scrollY-stops[i]:Math.max(0,Math.min(playhead-stops[i],ends[i]-stops[i]));
function measure(){
  // Measure in chapter space even during a dolly or after a resize.
  const placements=acts.map(el=>el.style.transform);
  acts.forEach(el=>el.style.transform='none');
  const areas=acts.map(el=>el.getBoundingClientRect());
  tracks.forEach((slot,i)=>{
    const height=motionPref.matches?'':acts[i].offsetHeight+'px';
    if(slot.style.height!==height)slot.style.height=height;
  });
  stops=tracks.map(el=>el.offsetTop);
  $('#book').style.top=motionPref.matches?'0':leafStart*stops[1]+'px';
  ends=acts.map((el,i)=>stops[i]+Math.max(0,el.offsetHeight-H));
  const local=(el,i)=>{
    const b=el.getBoundingClientRect();
    return {x:b.x+b.width/2,y:b.y+b.height/2-areas[i].y,w:b.width,h:b.height};
  };
  rects=['.opening','.atlas','.orbit','.ribbon','#form','#last-mark'].map((s,i)=>local($(s),i));
  anchors=all('.star i').map(b=>local(b,1));
  ticks=all('.point i').map(b=>local(b,3));
  acts.forEach((el,i)=>el.style.transform=placements[i]);
  formScale=Math.min(rects[4].w*.43,rects[4].h*.58);
  orbitR=Math.min(rects[2].w*.56,rects[2].h*(phone?.534:.55));
  inkScale=Math.min(rects[5].h,phone?W*.42:W*.25);
  dirty=true;
}
function mark(){
  const c=buffer(800,390,1),r=randomFrom(165);
  c.font='354px Ink,"Songti SC",serif';c.textBaseline='middle';c.textAlign='center';c.fillText('言照',400,185);
  const mask=c.getImageData(0,0,800,390).data;
  inkPoints.length=0;
  for(let i=0;i<700000&&inkPoints.length<N;i++){
    const x=Math.floor(r()*800),y=Math.floor(r()*390);
    if(mask[(y*800+x)*4+3]>150)inkPoints.push([(x-400)/390,(y-195)/390]);
  }
}
function seedForms(){
  const r=randomFrom(13231);
  for(let i=0;i<N;i++){
    const a=r()*TAU,b=r(),s=r(),d=normal(r),p=r();
    const palette=i%5===0?'#ffe2a2':i%4===0?'#e1f5ff':i%3===0?'#8ccfff':'#69a3ea';
    points.push({a,b,s,d,p,palette});
    const u=r()*2-1,v=r()*2-1;
    const xx=(i%53-26)/26,yy=(Math.floor(i/53)-24.5)/24.5;
    const mesh=[xx,yy,sin(xx*3.8+yy*.87)*.18-.24*cos(yy*3.2)+.28*(xx*xx+yy*yy)];
    // Each segment describes one link of a planar arm, including the gripper.
    const arm=[[-.95,.67,-.29,.67],[-.78,.65,-.78,.32],[-.46,.65,-.46,.32],[-.78,.32,-.46,.32],[-.62,.35,-.36,-.62],[-.36,-.62,.51,-.29],[.51,-.29,.68,.03],[.54,.06,.82,.06],[.54,.06,.54,.31],[.82,.06,.82,.31]];
    const seg=i%18,idx=seg<10?seg:seg%2?4:5;
    const [x1,y1,x2,y2]=arm[idx],rad=(idx===4||idx===5)?.094:idx===6?.068:.012;
    let ax=mix(x1,x2,p)+rad*cos(a),ay=mix(y1,y2,p)+rad*sin(a),az=rad*sin(a)*.86;
    if(i%7===0){
      const j=i%3,[x,y]=[[-.62,.35],[-.36,-.62],[.51,-.29]][j];
      ax=x+.135*cos(a);ay=y+.135*sin(a);az=s*.18;
    }
    if(i%11===0){ax=.68+.125*cos(a)*s;ay=.44+.125*sin(a)*s;az=0}
    const z=(i%3)-1;
    const px=u*.47+.38*z,py=i%7===0?v*.64:(Math.round(v*6)*.094);
    const page=[i%7===0?Math.sign(u)*.52+.38*z:px,py-z*.14,z*.12];
    const t=TAU*p;
    const sync=[.86*cos(t),.53*sin(2*t)+.06*d,.24*sin(t)];
    forms.push([mesh,[ax,ay,az],page,sync]);
  }
  mark();
}

// Two miniature, silent illustrations. Both the outlines and particles use
// the same sheet projection and tonearm pivot, including during a reversal.
const extraProjectArt=(()=>{
  const tau=2*Math.PI, C=Math.cos, S=Math.sin;
  const blue='#8dcfff',ice='#e6f6ff',gold='#ffda90',cream='#ffefc7';
  const cx=-.185,cy=.018,tilt=.862,px=.808,py=-.466;
  const arm=[[-.042,-.192],[0,0],[.052,.36],[.001,.548],[-.395,.838],[-.51,.918]];
  const edges=[
    [[.074,.06],[.93,.06],[.93,.412],[.074,.535]],
    [[.074,.584],[.49,.522],[.49,.935],[.074,.935]],
    [[.538,.516],[.93,.456],[.93,.935],[.538,.935]],
    [[.074,.06],[.46,.06],[.395,.435],[.074,.46]],
    [[.51,.06],[.93,.06],[.93,.40],[.45,.432]],
    [[.074,.51],[.93,.45],[.93,.935],[.074,.935]]
  ];
  const disk=[],book=[];
  let seed=3929,prev=-Infinity,rot,angle,ca,sa,lift;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const lerp=(a,b,f)=>a+(b-a)*f;
  function frame(t){
    if(t===prev)return;
    prev=t;rot=.73*t;
    const swing=.035+.063*S(.43*t);
    ca=C(swing);sa=S(swing);
    const phase=.5-.5*C(.99*t+1.23);
    angle=Math.PI*(.015+.97*phase*phase*(3-2*phase));lift=S(angle);
  }
  function needle(u,v){return [px+u*ca-v*sa,py+u*sa+v*ca,.095]}
  function page(side,u,v,depth=0){
    const w=.976+.143*(v-.5),h=.102+.89*(v-.5)-.098*u-.105*S(Math.PI*u)+depth;
    const spine=(v-.5)*.043;
    if(side)return [spine+side*u*w,h,.091*S(Math.PI*u)-depth];
    // Integrate a bent strip as the page rotates about the binding. Each row
    // lags the one above it, so the free corner turns before the lower edge.
    const k=.78*lift*u,q=angle+lift*(.85+.24*(.5-v))-k;
    const len=w*u*(1-k*k/6+k*k*k*k/120),z=len*S(q);
    return [spine+len*C(q),h-.435*z,.1+z*.62];
  }
  const along=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
  function build(){
    // Stable samples keep each grain on its own groove or paper seam.
    for(let i=0;i<2650;i++){
      const a=r()*tau,section=i%100;
      if(section<80){
        const rad=section<13?.818+.027*r():section<21?.213+.012*r():
          section<25?.077+.09*r():.256+.536*Math.floor(22*r())/21+.003*r();
        disk.push([0,rad,a]);
      }else if(section<86){
        const rad=.102+.026*r();
        disk.push([1,px+rad*C(a),py+rad*S(a)]);
      }else{
        const j=r()<.21?4:Math.floor(4*r()),p=along(arm[j],arm[j+1],r());
        const rad=j===4?.031:.012;
        disk.push([2,p[0]+C(a)*rad,p[1]+S(a)*rad]);
      }
      const side=i%5===0?0:i%2?1:-1;
      let u=r(),v=r(),depth=0;
      if(section<39){
        if(r()<.56)v=r()<.5?0:1;
        else u=r()<.34?0:1;
        if(side&&r()<.5)depth=.021*Math.floor(r()*5);
      }else if(section<84){
        const j=Math.floor(4*r()),poly=edges[(side>0?3:0)+Math.floor(r()*3)];
        [u,v]=along(poly[j],poly[(j+1)%4],r());
      }else if(section<91){
        u=.353+.10*C(a);v=.239+.099*S(a);
        if(side>0)u=.20+.077*C(a);
      }
      book.push([side,u,v,depth]);
    }
  }
  function point(which,i,t){
    if(!disk.length)build();
    frame(t);
    if(which===5)return page(...book[i]);
    const [type,u,v]=disk[i];
    if(type===2)return needle(u,v);
    if(type===1)return [u,v,.05];
    const a=v+rot;
    return [cx+u*C(a),cy+tilt*u*S(a),-.18*u*S(a)];
  }
  function lines(which,t,scale){
    if(!(scale>0)||g.globalAlpha===0)return;
    frame(t);g.save();
    g.scale(scale,scale);g.lineCap='round';g.lineJoin='round';
    const alpha=g.globalAlpha,unit=Math.max(.0058,.78/scale);
    const pen=(color,opacity,width=1)=>{
      g.globalAlpha=alpha*opacity;g.strokeStyle=color;g.lineWidth=unit*width;g.stroke();
    };
    const fill=(color,opacity)=>{
      g.globalAlpha=alpha*opacity;g.fillStyle=color;g.fill();
    };
    const path=points=>{
      g.beginPath();
      for(let n=0;n<points.length;n++){
        const [x,y]=points[n];if(!n)g.moveTo(x,y);else g.lineTo(x,y);
      }
    };
    const ring=(x,y,w,h=w,start=0,end=tau)=>{
      g.beginPath();g.ellipse(x,y,w,h,0,start,end);
    };
    const gem=(x,y,s)=>{
      const halo=g.createRadialGradient(x,y,0,x,y,5*s);
      halo.addColorStop(0,which===5?'#93deffba':'#ffe8a9bd');halo.addColorStop(1,which===5?'#488eff00':'#ffc76800');
      ring(x,y,5*s);fill(halo,.9);
      path([[x-s,y],[x-.18*s,y-.18*s],[x,y-1.34*s],[x+.18*s,y-.18*s],[x+s,y],[x+.18*s,y+.18*s],[x,y+1.34*s],[x-.18*s,y+.18*s]]);
      fill(which===5?ice:'#fff8dc',1);
    };
    if(which===4){
      ring(cx,cy+.05,.847,.847*tilt);fill('#010818',.68);pen(blue,.34);
      ring(cx,cy,.849,.849*tilt);fill('#041124',.82);pen(ice,.77,1.4);
      ring(cx,cy,.812,.812*tilt);pen(gold,.53);
      for(let j=0;j<36;j++){
        const d=.254+.0155*j;
        ring(cx,cy,d,d*tilt);pen(blue,j%7===1?.36:.153,.84);
      }
      for(let j=0;j<2;j++){
        const a=.92+Math.PI*j+.09*S(.86*t);
        for(let k=-8;k<=8;k++){
          const start=a+k*.045,end=start+.048;
          ring(cx,cy,.806,.806*tilt,start,end);
          g.ellipse(cx,cy,.245,.245*tilt,0,end,start,true);g.closePath();
          fill(k%5===0?gold:blue,.114*(1-Math.abs(k)/9));
        }
      }
      for(let j=0;j<8;j++){
        const a=j*2.4+rot,d=.32+j*.063;
        ring(cx,cy,d,d*tilt,a,a+.54);pen(j%2?ice:gold,.78,1.22);
      }
      ring(cx,cy,.232,.232*tilt);fill('#9d622c',.43);pen(gold,.84,1.24);
      ring(cx,cy,.184,.184*tilt);pen(cream,.65);
      ring(cx,cy,.047,.047*tilt);fill('#061627',.94);pen(gold,.75);
      ring(cx,cy,.014);fill(ice,1);
      gem(cx+.137*C(rot),cy+.137*tilt*S(rot),.033);
      ring(px,py,.135);fill('#092544',.92);pen(gold,.8);
      ring(px,py,.075);pen(blue,.7,2);
      path(arm.map(p=>needle(...p)));
      pen('#041324',.94,8);pen(blue,.93,4.5);pen(cream,.88,1.7);
      path([needle(-.393,.838),needle(-.507,.92)]);pen(gold,.95,8);pen(ice,.87,2.1);
      ring(px,py,.04);fill(gold,.94);
      const tip=needle(-.51,.918);
      gem(tip[0],tip[1],.039+.008*S(t*3));
    }else if(which===5){
      function drawPage(side){
        const get=(u,v,z)=>page(side,u,v,z);
        const trace=(corners,closed=true,z=0)=>{
          const points=[];
          for(let j=0;j<corners.length-(closed?0:1);j++){
            const a=corners[j],b=corners[(j+1)%corners.length];
            const count=Math.max(1,Math.ceil(Math.abs(a[0]-b[0])*16));
            for(let k=0;k<count;k++)points.push(get(...along(a,b,k/count),z));
          }
          if(!closed)points.push(get(...corners[corners.length-1],z));
          path(points);if(closed)g.closePath();
        };
        if(side)for(let j=4;j>0;j--){
          trace([[0,1],[1,1],[1,0]],false,j*.021);
          pen(j===4?ice:blue,j===4?.85:.42,j===4?2:1);
        }
        trace([[0,0],[1,0],[1,1],[0,1]]);
        const ink=g.createLinearGradient(0,0,side||C(angle)||.001,.21);
        ink.addColorStop(0,'#071429');ink.addColorStop(.55,side?'#183d68':'#438ad3');ink.addColorStop(1,side?'#0c2845':'#183f5c');
        fill(ink,side?.75:.85);pen(ice,.85,1.28);
        const offset=side===1?3:0;
        for(let j=0;j<3;j++){
          trace(edges[offset+j]);fill('#02162e',.43);pen(side?blue:ice,.73);
        }
        const moon=side>0?.20:.353;
        trace(Array.from({length:36},(_,n)=>[moon+(.10-(side>0?.023:0))*C(tau*n/36),.239+.099*S(tau*n/36)]));
        fill(ice,.39);pen(ice,.82);
        if(side<=0){
          trace([[.075,.43],[.245,.31],[.39,.42],[.60,.20],[.79,.35],[.93,.265],[.93,.412],[.074,.535]]);
          fill(blue,.18);pen(blue,.7);
          const pt=get(.733,.695);gem(pt[0],pt[1],.063);
          for(let j=0;j<8;j++){
            const u=.10+.046*j;trace([[u,.91],[u+.055,.595]],false);pen(blue,.46);
          }
        }else{
          for(let j=0;j<8;j++){
            const y=.118+.036*j;trace([[.532,y],[.913,y-.04]],false);pen(ice,.45);
          }
          trace([[.077,.85],[.19,.785],[.273,.82],[.492,.566],[.54,.65],[.596,.627],[.927,.873],[.927,.933],[.074,.933]]);
          fill(blue,.2);pen(blue,.65);
          const pt=get(.772,.583);gem(pt[0],pt[1],.036);
        }
      }
      drawPage(-1);drawPage(1);drawPage(0);
      path([[.101,.518],[.11,.80],[.169,.749],[.23,.777],[.226,.466]]);
      fill('#55b2ee',.86);pen(ice,.82);
      path([page(-1,0,0),page(-1,0,1)]);pen(ice,.88,1.23);
    }
    g.restore();
  }
  return {point,lines};
})();
function extraProjectPoint(which,i,t){return extraProjectArt.point(which,i,t)}
function extraProjectLines(which,t,scale){extraProjectArt.lines(which,t,scale)}

// All contours are traced in the paper's own coordinates. Sample even the
// straight edges so the drawings follow the curved page as it turns.
function drawVignette(c,index,at){
  const ice='#e3f8ff',blue='#88cdff',faint='#7bc5ff94',wash='#062351c9',ink='#092959ef';
  const xy=(x,y)=>at(x/320,y/218);
  const path=(points,stroke=ice,width=2.3,fill=null)=>{
    c.beginPath();
    for(const [x,y] of points)c.lineTo(...xy(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  };
  const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  function poly(points,...style){
    const verts=[points[0]];
    for(let j=1;j<points.length;j++){
      const [x,y]=points[j-1],dx=points[j][0]-x,dy=points[j][1]-y;
      const m=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/16);
      for(let i=1;i<=m;i++)verts.push([x+dx*i/m,y+dy*i/m]);
    }
    path(verts,...style);
  }
  function bend([a,b],[d,e],[h,k],[m,n],steps=12){
    return sample(steps,q=>{
      const p=1-q;
      return [p*p*p*a+3*p*q*(p*d+q*h)+q*q*q*m,p*p*p*b+3*p*q*(p*e+q*k)+q*q*q*n];
    });
  }
  const oval=(x,y,rx,ry=rx,n=36)=>sample(n,q=>[x+rx*Math.cos(q*2*Math.PI),y+ry*Math.sin(q*2*Math.PI)]);
  const burst=(x,y,r)=>flare(c,...xy(x,y),r,1,false);
  const halo=(x,y,r,a)=>glow(c,...xy(x,y),r,r,'#75cfff',a);
  function stars(pts){
    for(const [x,y,r] of pts){
      if(r>4)burst(x,y,r);
      else path(oval(x,y,r,r,8),null,0,ice);
    }
  }
  c.save();c.lineCap='round';c.lineJoin='round';
  if(index===0){
    // A crescent over two ridges, with a lit window at the end of a path.
    halo(234,50,41,.48);
    path(bend([237,17],[191,17],[196,84],[238,81])
      .concat(bend([238,81],[253,81],[267,69],[269,56]),
        bend([269,56],[238,72],[216,38],[237,17])),ice,2.1,'#c6eeff');
    stars([[27,68,2],[56,23,6],[80,39,2],[145,46,8],[182,24,2.2],[194,64,2],[290,31,5],[289,70,2],[37,43,1.5]]);
    const far=[[8,113],[45,76],[62,89],[99,48],[150,101],[175,82],[207,110],[255,89],[311,119]];
    poly([...far,[311,158],[8,158]],null,0,'#154778c4');
    poly(far,blue,2.8);
    poly([[74,77],[87,72],[91,80],[99,67],[111,79],[116,74],[133,91]],ice,2.3);
    poly([[99,50],[94,63],[98,67]],ice,2);
    poly([[45,77],[52,97],[77,114]],faint,1.8);
    poly([[175,83],[167,104],[177,111]],faint,1.8);
    const near=[[8,101],[42,116],[67,110],[116,133],[164,125],[210,134],[264,109],[285,116],[311,103]];
    poly([...near,[311,167],[228,183],[125,175],[8,185]],null,0,wash);
    poly(near,ice,2.6);
    poly([[180,128],[180,111],[195,99],[211,111],[211,133]],blue,2.2,ink);
    poly([[175,114],[195,97],[215,114]],ice,3.2);
    poly([[207,105],[207,98]],ice,3.2);
    poly([[191,115],[199,115],[199,124],[191,124]],null,0,ice);
    halo(195,119,15,.72);
    for(const [x,y,h] of [[28,169,36],[44,166,56],[65,166,30],[266,152,36],[287,154,55],[301,159,29]]){
      poly([[x,y],[x,y-h]],blue,2.2);
      for(let j=0;j<3;j++){
        const v=y-h+j*h*.2,w=h*(.126+j*.051);
        poly([[x-w,v+h*.32],[x,v],[x+w,v+h*.32]],j?blue:ice,2.4,ink);
      }
    }
    path(bend([193,132],[152,132],[99,145],[161,151])
      .concat(bend([161,151],[285,163],[120,176],[104,206]),
        bend([138,206],[153,179],[295,159],[169,147]),
        bend([169,147],[125,144],[169,135],[193,132])),ice,2,'#9adaff98');
    path(bend([11,183],[55,172],[76,166],[122,166]),blue,2);
    path(bend([185,195],[220,173],[242,167],[310,167]),blue,2);
  }else if(index===1){
    // Lit carriages over a masonry viaduct.
    stars([[23,35,6],[48,65,2],[87,27,2],[123,17,6],[148,52,2],[184,37,8],[219,18,2],[263,53,2],[293,24,6],[282,78,2]]);
    poly([[9,108],[61,72],[105,104],[154,84],[188,106],[281,82],[311,112]],faint,1.9,'#1746759e');
    for(const x of [41,202]){
      poly([[x,98],[x,42],[x+23,42]],blue,2.3);
      poly([[x,61],[x+15,42]],blue,1.8);
    }
    path(bend([9,40],[88,53],[229,53],[311,39]),blue,1.8);
    poly([[127,70],[108,59],[133,47],[150,47]],ice,2.1);
    poly([[14,123],[14,170],[74,190],[122,164],[192,192],[243,164],[305,185],[305,122]],null,0,'#0f387456');
    for(let i=0;i<5;i++){
      const x=10+60*i;
      const arch=bend([x+6,169],[x+6,127],[x+54,127],[x+54,169]);
      path([[x,196],[x,122],[x+60,122],[x+60,196],[x+54,196],...arch.reverse(),[x+6,196]],blue,2.6,ink);
      path(bend([x+3,163],[x+5,122],[x+55,122],[x+57,163]),faint,1.8);
      stars([[x+30,133,1.8]]);
    }
    for(const y of [112,121])poly([[8,y],[312,y]],ice,3);
    for(let x=16;x<310;x+=13)poly([[x,114],[x,119]],blue,1.9);
    for(const x of [15,94,173]){
      const head=x===173;
      const roof=head?bend([246,70],[259,70],[290,93],[290,101]):[[x+74,70],[x+74,105]];
      poly([[x,105],[x,74],[x+4,70],...roof,[head?285:x+74,105],[x,105]],ice,2.8,wash);
      for(let j=0;j<5;j++){
        const a=x+7+j*13;
        poly([[a,78],[a+8,78],[a+8,88],[a,88]],null,0,'#d5f6ff');
      }
      poly([[x+3,96],[x+70,96]],blue,2.2);
      for(const a of [x+13,x+60])path(oval(a,108,4.2,4.2,16),blue,2,ink);
    }
    poly([[250,78],[259,78],[274,89],[256,89]],null,0,'#9adcff');
    halo(287,99,18,.68);burst(287,99,9);
    path(bend([42,204],[118,199],[193,207],[287,201]),faint,1.8);
  }else if(index===2){
    // Two overlapping whorls, exposed stamens and wind-borne petals.
    path(bend([87,208],[113,173],[83,143],[124,91]),ice,3.4);
    const leaf=(x,y,dx,dy,w)=>{
      const nx=-dy*w,ny=dx*w;
      const stroke=(a,b)=>bend([x,y],[x+dx*.3+a*nx,y+dy*.3+a*ny],[x+dx*.66+b*nx,y+dy*.66+b*ny],[x+dx,y+dy]);
      path(stroke(1.1,.85).concat(stroke(-.71,-.54).reverse()),blue,2.6,'#2465a7bd');
      path(stroke(.24,.09),ice,1.9);
    };
    leaf(98,186,-79,-39,.28);leaf(98,179,86,-30,.31);
    const cx=116,cy=86;
    halo(cx,cy,80,.65);
    for(let i=0;i<10;i++){
      const angle=(i%5)*2*Math.PI/5+(i<5?.44:1.05),r=(i<5?76:58)+4*Math.cos(i*12.6);
      const pos=(x,y)=>[cx+r*(x*Math.cos(angle)-y*Math.sin(angle))*1.16,cy+r*(x*Math.sin(angle)+y*Math.cos(angle))*.92];
      const petal=bend(pos(.12,0),pos(.27,-.45),pos(1.12,-.64),pos(.97,-.06))
        .concat(bend(pos(.97,-.06),pos(1.14,.39),pos(.58,.60),pos(.12,0)));
      path(petal,i<5?blue:ice,2.55,i<5?'#3068a7de':'#5189c9eb');
      path(bend(pos(.18,0),pos(.31,-.08),pos(.62,-.17),pos(.81,-.07)),i<5?faint:'#bde9ff',1.9);
    }
    path(oval(cx,cy,14,13),ice,2.4,ink);
    stars(Array.from({length:10},(_,i)=>[cx+17*Math.cos(i*.628),cy+17*Math.sin(i*.628),2.45]));
    burst(cx,cy,11);
    leaf(198,84,43,-41,.28);leaf(244,83,43,1,.3);
    leaf(266,38,33,-23,.27);leaf(207,123,33,-4,.33);leaf(266,138,36,17,.26);
    stars([[26,38,5],[73,28,2],[183,25,7],[232,19,2],[250,62,2],[296,99,6],[206,164,2.3],[151,194,6],[240,185,5]]);
  }else if(index===3){
    // The far arcs disappear behind the limb before returning across its face.
    const cx=158,cy=109;
    const orbit=(a,b,theta,u,v,n)=>sample(n,q=>{
      const angle=u+(v-u)*q,x=a*Math.cos(angle),y=b*Math.sin(angle);
      return [cx+x*Math.cos(theta)-y*Math.sin(theta),cy+x*Math.sin(theta)+y*Math.cos(theta)];
    });
    const rings=[[142,28,-.29],[127,19,-.29],[139,62,.47]];
    const half=(k,near)=>orbit(...rings[k],near?0:-Math.PI,near?Math.PI:0,40);
    for(let k=0;k<3;k++)path(half(k,false),faint,2.2);
    const planet=oval(cx,cy,69,69,72);
    halo(cx,cy,90,.46);
    const body=c.createLinearGradient(...xy(120,56),...xy(208,165));
    body.addColorStop(0,'#8bcaf7');body.addColorStop(.43,'#2866ad');body.addColorStop(.9,'#0b285a');
    path(planet,ice,3.3,body);
    c.save();c.clip();
    for(let j=0;j<7;j++){
      const y=36+j*20;
      path(bend([79,y+12],[119,y+32],[161,y+10],[239,y-29]),j%2?faint:'#c9f0ff9c',j%3===0?3.2:1.9);
    }
    c.restore();
    path(half(0,true).concat(half(1,true).reverse()),null,0,'#b3e0ff40');
    path(half(0,true),ice,3.1);path(half(1,true),blue,2.2);path(half(2,true),blue,1.9);
    for(const [k,a,r] of [[0,.79,7],[2,-2.49,10],[2,.47,9]]){
      const [x,y]=orbit(...rings[k],a,a,1)[0];
      halo(x,y,r*2.3,.4);path(oval(x,y,r,r,20),ice,2.3,'#558ed3');
    }
    stars([[27,85,6],[87,26,2],[205,26,5],[239,49,2],[288,24,7],[45,181,2],[85,171,6],[129,200,2],[220,188,4.5],[284,128,2]]);
  }
  c.restore();
}

// One spread per quotation. The date and original article come from the
// same published excerpts used in the timeline and library.
const folios=[
  ['63db','那些过往',['这片天地，','有着我的位置。']],
  ['6db1','生活只在现在',['生活一直在路上，','生活早就开始了。']],
  ['5ea1','关于悲剧',['美好的事物','为什么不让它','美好下去呢？']],
  ['e9a9','朝闻道',['将真理之美，','如此清楚地','展现在我面前。']],
  ['668b','流浪地球 2',['整个人类的','浪漫和理想。']]
].map(([id,title,rows])=>({...byId(id),title,rows}));
const leafSpacing=.12,leafStart=.24;
const leafRaw=i=>leafStart+i*leafSpacing;
const leafEnd=leafRaw(folios.length-1);
function openingProgress(raw){
  if(raw<leafStart)return .4*clamp(raw/leafStart);
  if(raw<=leafEnd)return .4+.2*(raw-leafStart)/(leafEnd-leafStart);
  return .6+.4*clamp((raw-leafEnd)/(.966-leafEnd));
}
function sheetState(p){
  const u=clamp((p-.4)/.2)*(folios.length-1);
  const left=Math.min(folios.length-2,Math.floor(u));
  const turn=clamp((u-left-.186)/.628);
  return {left,turn,visible:left+(turn>=.332?1:0)};
}
// Sheet geometry is shared by the ink, the moving page and the atlas.
function laid(side,u,v,depth=0){
  const arch=72*sin(PI*u**.78);
  return [side*u*(395+90*v+depth*.15),-82+323*v-68*u-arch+depth*(.2+.84*u)];
}
function bookPose(A){
  const {p,r,t}=A;
  const appear=ramp(.214,.364,p),k=r/500*(.87+.13*appear);
  const h=k*(.56+.44*appear);
  const angle=-.086*(1-appear)+.006*cos(t*.96);
  const dy=r*(.07*(1-appear)+.008*sin(t*1.2));
  const node=j=>{
    const [, ,a,b]=books[j];
    const [u,v]=laid(-1,.95-.0084*a,.1+.0084*b);
    return [u*k*cos(angle)-v*h*sin(angle),dy+u*k*sin(angle)+v*h*cos(angle)];
  };
  return {k,h,angle,dy,node};
}
const drawVolume=(()=>{
  let spread,frame,lastPosition;
  const makeLayer=()=>{
    const el=document.createElement('canvas');
    el.width=1120;el.height=760;
    const c=el.getContext('2d');
    c.translate(560,380);c.lineJoin='round';c.lineCap='round';
    return c;
  };
  function gradient(c,start,end,stops){
    const grad=c.createLinearGradient(...start,...end);
    stops.forEach(([u,col])=>grad.addColorStop(u,col));
    return grad;
  }
  function trace(c,points,fill,stroke,width=1){
    c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  function span(fn,lo=0,hi=1,n=32){
    return Array.from({length:n+1},(_,i)=>fn(mix(lo,hi,i/n)));
  }
  function face(c,side){
    const edge=(v,d)=>span(u=>laid(side,u,v,d));
    const outline=d=>edge(0,d).concat(edge(1,d).reverse());
    for(const d of [38,23,10]){
      const a=d===10?'#9aeaffaa':d===23?'#5baff998':'#5fa4f256';
      trace(c,outline(d),'#134a8d23',a,1.7);
    }
    const body=gradient(c,[0,0],[side*474,-53],[
      [0,'#aeefffc7'],[.028,'#5cbcf18a'],[.13,'#1d528ccb'],
      [.42,'#0a274dbf'],[.77,'#15488395'],[.96,'#509ef780'],[1,'#c0faffb8']
    ]);
    c.save();
    c.shadowColor='#42a1ff';c.shadowBlur=13;
    trace(c,outline(0),body,'#c3edff',2.5);
    c.shadowBlur=0;c.clip();
    // A fine grain follows the curvature, as if the sky were inside the glass.
    const rand=randomFrom(side===1?879:1155);
    for(let i=0;i<850;i++){
      const u=rand(),v=rand(),power=rand()**4;
      const [x,y]=laid(side,u,v);
      const d=.57+power*2.45;
      c.globalAlpha=(.25+.74*rand())*(side>0?.57:1);
      c.fillStyle=i%3?'#b6e1ff':'#ffffff';c.fillRect(x,y,d,d);
    }
    c.globalAlpha=1;
    for(let i=0;i<17;i++){
      const v=.02+i*.06;
      trace(c,edge(v,0),'',i===0||i===16?'#b1e7ff5a':'#96ceff18',1.1);
    }
    const shine=gradient(c,[side*148,0],[side*450,0],[[0,'#85ccff00'],[.55,'#92d1ff14'],[1,'#c5ebff66']]);
    trace(c,span(v=>laid(side,.48+.36*v,v)).concat([laid(side,1,1)],edge(0,0).reverse()),shine);
    c.restore();
    for(const v of [0,1]){
      trace(c,edge(v,0),'','#e3fbff',2);
      trace(c,span(u=>laid(side,u,v),.18,.54),'','#ffffff',2.8);
    }
  }

  // Project the local basis at each character instead of laying a flat
  // paragraph over the moving page. The first letter follows the hinge.
  function inscription(c,index,point,opacity=1){
    if(opacity<=.001)return;
    const {rows,date}=folios[index];
    const cols=Math.max(...rows.map(row=>row.length));
    const pitch=.71/Math.max(cols,6),start=.543-(Math.max(cols,6)-1)*pitch/2;
    const fs=Math.min(46,Math.round(pitch*394));
    c.save();c.globalAlpha*=opacity;c.textAlign='center';c.textBaseline='middle';
    c.font='400 '+fs+'px "PingFang SC","Microsoft YaHei",sans-serif';
    c.shadowColor='#89d7ff';c.shadowBlur=6;c.fillStyle='#effbff';
    function glyph(u,v,ch,size){
      const [x,y]=point(u,v),[du,dv]=point(u+.01,v),[dx,dy]=point(u,v+.01);
      c.save();c.translate(x,y);
      c.transform((du-x)/4.61,(dv-y)/6.6,(dx-x)/3.68,(dy-y)/3.27,0,0);
      c.fillText(ch,0,0,size);c.restore();
    }
    rows.forEach((row,j)=>{
      const v=rows.length===2?.33+.232*j:.22+.204*j;
      Array.from(row).forEach((ch,i)=>glyph(start+i*pitch,v,ch,fs));
    });
    c.shadowBlur=0;
    trace(c,span(u=>point(u,.817),.239,.34),'','#adebffba',1.8);
    c.font='24px "Helvetica Neue",sans-serif';c.fillStyle='#c5e7ff';
    Array.from(date.replaceAll('-',' · ')).forEach((ch,i)=>glyph(.383+i*.032,.817,ch,14));
    c.restore();
  }
  function illustration(c,index,point,alpha=1){
    if(index>=4||alpha<=.001)return;
    c.save();c.globalAlpha*=alpha;
    drawVignette(c,index,(u,v)=>point(.89-.742*u,.146+.701*v));
    c.restore();
  }
  function bind(){
    spread=makeLayer();frame=makeLayer();
    for(const side of [-1,1])face(spread,side);
    glow(spread,0,57,19,219,'#8ae8ff',.6);
    trace(spread,[[0,-82],[0,241]],'','#ebfcff',3.1);
  }
  function spreadAt(c,p){
    const {left,turn:q}=sheetState(p);
    const recto=(u,v)=>laid(1,u,v);
    const verso=(u,v)=>laid(-1,u,v);
    const angle=PI*ease(q),lift=sin(angle);
    // Before the spine, the departing quotation rides the recto. Once
    // turned over, the new illustration is visible on the reverse side.
    inscription(c,left+1,recto,ramp(.224,.446,q));
    illustration(c,left,verso,1-ramp(.55,.852,q));
    if(q===0){inscription(c,left,recto);return}
    if(q===1){illustration(c,left+1,verso);return}
    c.save();c.globalAlpha=1;
    // Integrate a changing tangent along the page. The leading corner has
    // a slightly different pitch so a curved edge crosses the spine first.
    function page(u,v){
      const bend=lift*(1.16*cos(angle)+.23);
      const mid=angle+bend*(.5-u*.5)+lift*(v-.5)*.32;
      const arc=bend*u*.5;
      const radius=u*(Math.abs(arc)>.0001?sin(arc)/arc:1);
      const z=radius*sin(mid),x=radius*cos(mid);
      const arch=72*sin(PI*u**.78)*(1-.71*lift);
      return [x*(395+90*v)*(1+.08*z),-82+323*v-68*u-arch-z*(207+23*v)];
    }
    const foot=span(u=>page(u,1)),head=span(u=>page(u,0));
    const topEdge=span(v=>page(1,v),0,1,8);
    const face=gradient(c,page(0,.5),page(1,.5),[
      [0,'#cefbff97'],[.125,'#2f85e262'],[.53,'#56aff939'],
      [.84,'#9dd6ff6c'],[.985,'#b1f1ff80'],[1,'#e9fcff99']
    ]);
    const pts=head.concat(topEdge,foot.reverse());
    c.globalAlpha=clamp(lift*2.5);c.shadowColor='#63d1ff';c.shadowBlur=10;
    trace(c,pts,face,'#d5faff',2.4);
    c.shadowBlur=0;c.clip();
    for(let i=1;i<16;i++){
      const u=i/16;
      trace(c,span(v=>page(u,v),0,1,10),'','#bfefff32',.88);
    }

    const rand=randomFrom(115+left);
    for(let i=0;i<172;i++){
      const [x,y]=page(rand(),rand()),s=rand()*2.5;
      c.fillStyle='#e9ffffb3';c.fillRect(x,y,s,s);
    }
    trace(c,topEdge,'','#f0ffff',4);
    c.globalAlpha=1;
    if(q<.5)inscription(c,left,page,1-ramp(.222,.398,q));
    if(q>.5)illustration(c,left+1,page,ramp(.56,.76,q));
    c.restore();
  }
  // As we approach the last sheet, the constellation continues forward
  // independently of the page and lands on the nine clickable stars.
  function liftStars(A,pose,alpha){
    const {p,r,t}=A;if(alpha<=0)return;
    const q=ramp(.644,.886,p);
    const nodes=books.map((_,j)=>{
      const [sx,sy]=projectXY(A.cam.middle,...pose.node(j));
      const [tx,ty]=projectXY(A.cam.next,anchors[j].x,anchors[j].y-clampY(1));
      const fly=ramp(.648+.004*j,.82+.004*j,p);
      const sway=sin(PI*fly);
      return [
        mix(sx,tx,fly)+r*.095*sway*sin(1.63*j),
        mix(sy,ty,fly)-r*.11*sway*cos(j)
      ];
    });
    g.save();g.setTransform(D,0,0,D,0,0);g.globalAlpha=alpha*(1-ramp(.825,.934,p));
    for(const [j,k] of edges){
      const line=[nodes[j],nodes[k]];
      pen(line,blue,.84-.31*q,.88);
      if(j===0)flare(g,...linePart(...line,(t*.20+.1*k+q)%1),5,.87);
    }
    for(const [i,[u,v]] of nodes.entries()){
      const size=(i===book?17:8+3*sin(t*1.54+i))*(phone?.74:1)*(1+.82*sin(PI*q));
      glow(g,u,v,size*1.52,size*1.52,'#53b8ff',.48);
      flare(g,u,v,size,1);
      arc(u,v,size*.27,'#efffff',.91,.88);
    }
    g.restore();
  }
  return function drawVolume(A){
    const {t,p,r:R}=A;
    if(p<=.214||p>=.934||R<=0)return;
    if(!spread)bind();
    const opacity=ramp(.214,.355,p)*(1-ramp(.685,.829,p));
    const pose=A.pose,{k,h,dy,angle}=pose;
    if(opacity>0){
      const {left,turn}=sheetState(p);
      const key=left+turn;
      if(lastPosition!==key){
        frame.clearRect(-560,-380,1120,760);
        frame.drawImage(spread.canvas,-560,-380);
        spreadAt(frame,p);lastPosition=key;
      }
      g.save();g.globalAlpha*=opacity;g.translate(0,dy);g.rotate(angle);g.scale(k,h);
      glow(g,0,47,546,316,'#267ce2',.29);
      g.drawImage(frame.canvas,-560,-380);
      for(const side of [-1,1]){
        const u=(.56+t*.174+side*.15+p)%1;
        glow(g,...laid(side,u,1),47,10,'#72e3ff',.56);
        flare(g,...laid(side,u,1),16,.92*sin(PI*u));
        flare(g,...laid(side,1,0),15,.89);
      }
      flare(g,0,241,27,.87);flare(g,0,-82,24,.98);g.restore();
    }
    liftStars(A,pose,ramp(.576,.590,p));
  };
})();

// Projection for a forward travelling camera. The three planes share a
// sight line: a chosen detail, the object in transit, then the next chapter.
// Distances always decrease; only the focal point and roll change direction.
function plane(k,angle,cx,cy,x,y){
  const a=k*cos(angle),b=k*sin(angle);
  return {k,a,b,x:cx-a*x+b*y,y:cy-b*x-a*y};
}
function projectXY(P,x,y){return [P.a*x-P.b*y+P.x,P.b*x+P.a*y+P.y]}
function mount(P){g.transform(P.a,P.b,-P.b,P.a,P.x,P.y)}
function cssPlane(P,offset=0){
  return 'matrix('+[P.a,P.b,-P.b,P.a,P.x-P.b*offset,P.y+P.a*offset].join(',')+')';
}
function focusAt(i){
  if(i===0)return [boatX,boatY-B*.162];
  if(i===1)return [anchors[book].x,anchors[book].y-clampY(1)];
  if(i===3)return [ticks[when].x,fixedY(3)];
  return [rects[i].x,fixedY(i)];
}
function camera(A){
  const {stage:i,p,r,x,y}=A;
  const [ox,oy]=focusAt(i),[nx,ny]=focusAt(i+1);
  const cx=W*.5,cy=H*.49,sign=[-1,1,-1,1,-1][i];
  const aim=ramp(.004,.258,p);
  const push=ramp(.012,.354,p);
  const swing=sign*.097;
  const previous=plane(1/(1-.89*push),swing*push,
    mix(ox,cx,aim),mix(oy,cy,aim),ox,oy);
  // Book and light pen have their own stopping distances. For the other
  // passages the eye crosses the subject's plane while its centre opens up.
  const enter=ramp(i===0?.137:.116,i===0?.392:.458,p);
  const through=ramp(i===0?.602:.508,i===0?.837:.876,p);
  const far=1-ramp(i===0?.666:.594,i===0?.988:.972,p);
  const endDepth= i===4?.84:i===0?.103:i===3?.162:.095;
  const z=mix(3.68,1,enter)-(1-endDepth)*through;
  let px=0,py=0;
  if(i===0){
    A.pose=bookPose(A);
    const [fx,fy]=A.pose.node(book);
    const lock=ramp(.602,.756,p);
    px=lock*fx;py=lock*fy;
  }
  const centerX=mix(cx,x,enter),centerY=mix(cy,y,enter);
  const tilt=i===4?0:swing*(enter-1)+through*sign*(i===0?.065:i===2?.179:.23);
  const middle=plane(1/z,tilt,centerX,centerY,px,py);
  // The destination first appears behind the subject, around its vanishing point.
  const next=plane(1/(1+2.89*far),-swing*far,
    mix(nx,cx,far),mix(ny,cy,far),nx,ny);
  const gaze=[mix(ox,cx,aim),mix(oy,cy,aim)];
  const drift=ramp(.61,1,p);
  gaze[0]=mix(gaze[0],nx,drift);gaze[1]=mix(gaze[1],ny,drift);
  if(i===0){
    const glance=gate(.58,.69,.706,.778,p);
    gaze[0]-=.29*r*glance;
  }
  const depth=i+.409*ramp(0,.368,p)+.104*p+.487*ramp(i===0?.595:.486,.999,p);
  const speed=Math.max(gate(.005,.128,.255,.411,p),gate(i===0?.598:.49,.714,.821,.987,p));
  const ink=i===4?plane(.69+.31*ramp(.624,.951,p),0,nx,mix(cy,ny,drift),nx,ny):null;
  return {previous,middle,next,ink,through,enter,depth,gaze,speed,roll:swing*sin(PI*p)};
}
// Stable, seeded points in 3D. Near points overtake the viewer, with a
// short projected exposure. Far ones are still visible through the next shot.
const flightStars=(()=>{
  const rand=randomFrom(42965);
  return Array.from({length:1680},(_,i)=>{
    const a=rand()*TAU,d=.032+rand()**1.39*1.27;
    return {x:cos(a)*d,y:sin(a)*d,z:rand()*2.5,
      size:.52+1.74*rand()**4,warm:i%9===0,lit:i%43===0,seed:rand()};
  });
})();
function flight(A,near){
  const {stage,p,cam}=A;
  const {depth,speed,gaze:[x,y],roll}=cam;
  const intensity=gate(.01,.15,.84,.997,p);
  if(!intensity)return;
  const reach=Math.max(W,H)*.89,cosA=cos(roll),sinA=sin(roll);
  const count=phone?840:flightStars.length;
  const cameraZ=depth*2.15;
  g.save();
  const cool=stage===0||stage===3;
  if(!near){
    glow(g,x,y,reach*.49,reach*.38,cool?'#3eabff':'#7d99ff',speed*.22);
    glow(g,x,y,reach*.12,reach*.115,cool?'#b1eeff':'#ffdb9a',speed*.25);
  }
  for(let i=0;i<count;i++){
    const star=flightStars[i];
    const z=(star.z+15-cameraZ)%2.5;
    if(z<.038||(z<.57)!==near)continue;
    const k=reach/z;
    const u=(star.x*cosA-star.y*sinA)*k,v=(star.y*cosA+star.x*sinA)*k;
    const sx=x+u,sy=y+v;
    if(sx< -8||sy< -8||sx>W+8||sy>H+8)continue;
    const op=intensity*gate(.038,.114,1.24,2.49,z)*(.11+.83*speed)*(.56+.44*star.seed);
    if(op<.018)continue;
    const size=Math.min(3.78,star.size/(.44+z))*(phone?.85:1);
    const color=star.warm&&!cool?'#ffdb98':star.seed>.54?'#cbefff':'#79baff';
    const trail=speed*(.014+.049*star.seed)/(z+.085);
    if(trail>.014){
      g.beginPath();g.moveTo(sx-u*trail,sy-v*trail);g.lineTo(sx,sy);
      g.strokeStyle=color;g.lineWidth=.5+size*.32;g.globalAlpha=op*.54;g.stroke();
    }
    g.fillStyle=color;g.globalAlpha=op;g.fillRect(sx-size*.5,sy-size*.5,size,size);
    if(star.lit)flare(g,sx,sy,size*5,.79,star.warm&&!cool);
  }
  g.restore();
}
// The camera flies inside the orbit, the watch mechanism, or the printed
// circuit. Depth separates the nearest rim from the contents behind it.
function crossing(A){
  const {stage,p,cam,r,t}=A;
  if(stage===4)return;
  const pass=cam.through;
  const alpha=gate(stage===0?.61:.555,.684,.812,.924,p);
  if(alpha<=.001)return;
  const [x,y]=cam.gaze;
  g.save();g.translate(x,y);
  const hue=stage===0?'#9fdcff':stage===1?'#d7c9ff':stage===2?'#ffdd9b':'#7ed6ff';
  for(let j=0;j<6;j++){
    const z=.61+j*.252-pass*1.62;
    if(z<.064)continue;
    const radius=r*(stage===0?.603:stage===1?.573:.512)/z;
    const strength=alpha*gate(.064,.19,1.06,1.864,z);
    const theta=cam.roll+j*.056+pass*(stage===3?.6:.2)+.04*sin(t*.23+j);
    const color=stage===2&&j%2===1?blue:hue;
    if(stage===3){
      const sq=sample(a=>polar(theta+a,radius*1.22),4,0,TAU);
      pen(sq,color,.5*strength,1.35);
      for(let n=0;n<4;n++){
        const a=sq[n],b=sq[n+1];
        pen([linePart(a,b,.28),linePart(a,b,.65)],cream,strength*.84,1.5);
        flare(g,...a,8,strength);
      }
    }else if(stage===0){
      // Constellation arcs surround the opening without forming a hard border.
      for(let n=0;n<4;n++){
        const a=theta+n*PI/2+j*1.3;
        arc(0,0,radius,hue,.31*strength,.84,a,a+.75,radius*.83,theta);
        const u=radius*cos(a),v=radius*.83*sin(a);
        flare(g,u*cos(theta)-v*sin(theta),v*cos(theta)+u*sin(theta),10,strength);
      }
    }else{
      const count=stage===1?6:12;
      for(let n=0;n<count;n++){
        const a=n*TAU/count+theta+(j%2===0?pass:-pass)*.23;
        arc(0,0,radius,color,.51*strength,1.12,a,a+TAU/count*.83);
        if(stage===2)pen([polar(a,radius*.934),polar(a,radius*1.035)],cream,strength*.71,1.44);
        else flare(g,...polar(a,radius),8,strength,j%3===1);
      }
      if(stage===2)arc(0,0,radius*.943,color,.37*strength,.74);
    }
  }
  g.restore();
}

// Each passage has an intermediate object with its own geometry. Both the
// animated ink and the foreground illustration take the same scroll sample.
const cream='#fff2cf',gold='#fcca7a',blue='#99d8ff';
function pen(points,color,opacity=.65,width=1,fill=null){
  if(opacity<.002)return;
  g.save();g.globalAlpha*=clamp(opacity);
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}
  if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
  g.restore();
}
function arc(x,y,r,color,opacity=.5,width=1,a=0,b=TAU,ry=r,turn=0){
  if(opacity<.001||r<0||ry<0)return;
  g.save();g.globalAlpha*=clamp(opacity);g.strokeStyle=color;g.lineWidth=width;
  g.beginPath();g.ellipse(x,y,r,ry,turn,a,b);g.stroke();g.restore();
}
function label(text,x,y,size,color,op=1,family='Baskerville, "Songti SC", serif'){
  g.save();g.textAlign='center';g.textBaseline='middle';g.font=size+'px '+family;
  g.globalAlpha*=clamp(op);g.fillStyle=color;g.shadowColor='#050a17';g.shadowBlur=6;
  g.fillText(text,x,y);g.restore();
}
function linePart(a,b,n){return [mix(a[0],b[0],n),mix(a[1],b[1],n)]}
function sample(fn,steps=64,from=0,to=1){
  const line=[];
  for(let j=0;j<=steps;j++)line.push(fn(mix(from,to,j/steps)));
  return line;
}
const polar=(a,r)=>[r*cos(a),r*sin(a)];
function passageFrame(stage,p,t){
  const mid=gate(.133,.369,.64,.876,p),R=Math.min(W*.37,H*.347);
  let x=.5*W,y=.50*H,r=R;
  if(stage===0){
    r=Math.min(W*.438,H*.455);
    y=H*(phone?.473:.477)-r*.025*ramp(.32,.408,p);
  }
  if(stage===1){
    r=Math.min(W*(phone?.39:.33),H*(phone?.3:.437));
    y=.495*H;
  }
  if(stage===2)r=Math.min(W*.373,H*.315);
  if(stage===3)r=Math.min(W*.29,H*.276);
  if(stage===4){r=Math.min(W*.395,H*.409);y=mix(.48*H,fixedY(5),ramp(.38,.93,p))}
  const rot=stage===1?.22+3.5*(p-.5)+.088*sin(t*.44):stage===3?.71+3.6*(p-.5)+.13*sin(t*.68):0;
  return {stage,p,t,mid,x,y,r,rot};
}
function volumeLight({t,p,r}){
  const q=gate(.18,.388,.59,.771,p);
  if(!q)return;
  g.save();g.globalAlpha=q;
  glow(g,0,0,r*1.58,r*1.06,'#4d97cf',.29);
  glow(g,0,r*.46,r*1.22,r*.22,'#5fbcff',.32);
  for(let i=0;i<7;i++)arc(0,.53*r,r*(.59+.12*i),i%3?blue:"#d8faff",.28-.03*i,.66,0,TAU,r*(.054+.023*i));
  for(let i=0;i<9;i++){
    const side=i%2?-1:1,base=TAU*i/9;
    const path=q=>[r*(.045+(.39+i*.091)*q**1.58)*side,r*(.07-q*(1+.08*sin(base+t*.45))+.34*q*q*cos(base))];
    const u=(i*.321+t*.099+1.7*p)%1;
    pen(sample(path,40),i%2?blue:"#addcff",.105,.7);
    pen(sample(path,16,Math.max(0,u-.18),u),"#bfefff",.55,.79);
    flare(g,...path(u),5+4*sin(u*PI),.85*sin(u*PI),false);
  }
  g.restore();
}
// Six spiral arms lead into six themes.
function spiral(u,j,A,splay=0,lift=0){
  const a=j*TAU/6+A.rot+3.63*(1-u)+splay;
  const radius=u*A.r,dx=radius*cos(a),dy=radius*sin(a)*(phone?.925:.69)+lift;
  return [dx*.979+dy*.203,dy*.979-dx*.203];
}
function galaxy(A,top){
  const {p,t,r,mid}=A;if(!mid)return;
  g.save();g.globalAlpha=mid;
  if(!top){
    g.rotate(-.21);
    glow(g,0,0,r*1.66,r*1.04,'#428af9',.31);
    glow(g,0,0,r*.71,r*.53,'#9aa7ff',.33);
    for(let j=0;j<5;j++)arc(0,0,r*(1.03+j*.04),j%3?blue:gold,.24-j*.03,.65,0,TAU,r*(phone?.92:.72)+j*r*.023);
    g.rotate(.21);
    for(let j=0;j<6;j++){
      for(let n=-4;n<=4;n++)pen(sample(u=>spiral(u,j,A,n*.024*(1-u)),78,.04,1),j%2?blue:gold,n===0?.45:.138,.72);
      const u=.08+.91*((.14*t+j/6+p*.8)%1);
      flare(g,...spiral(u,j,A),8,1,true);
    }
    g.globalAlpha*=1-ramp(.53,.714,p);
    glow(g,0,0,r*.29,r*.21,'#ffbb68',.78);
    glow(g,0,0,r*.36,r*.034,'#ffedb0',.87);
    flare(g,0,0,23,.94,true);
  }else{
    const appear=gate(.256,.377,.54,phone?.633:.677,p);
    for(let j=0;j<6;j++){
      const [u,v]=spiral(.93,j,A);
      flare(g,u,v,11,.95,j%2===1);
      arc(u,v,9,cream,.78,.7);
      const text=ideas[j][0],sz=phone?13:Math.max(15,Math.min(21,r*.057));
      if(!appear)continue;
      const [screenX,screenY]=projectXY(A.cam.middle,u,v);
      const fontSize=sz*Math.min(1,A.cam.middle.k);
      const margin=text.length*fontSize*.53+W*.036;
      const xp=Math.min(W-margin,Math.max(margin,screenX));
      const yp=screenY+(j<3?1:-1)*(fontSize+10);
      g.save();g.setTransform(D,0,0,D,0,0);
      glow(g,xp,yp,fontSize*(text.length*.7),fontSize*1.37,'#030b1b',appear*.96);
      label(text,xp,yp,fontSize,j%2?cream:'#deefff',appear);
      g.restore();
    }
  }
  g.restore();
}
function dial(A){
  const {r,p,t,mid}=A,phase=ramp(.25,.755,p);
  g.save();g.globalAlpha=mid;g.scale(1,.74+.26*A.cam.enter);
  glow(g,0,0,r*1.63,r*1.63,'#366cad',.34);
  glow(g,0,0,r*1.11,r*1.11,'#030a19',.86*(1-ramp(.555,.722,p)));
  for(const [k,col,opacity,w] of [[1.16,blue,.26,.55],[1.09,gold,.38,.68],[1.045,gold,.85,1.2],[.997,blue,.56,.46],[.946,gold,.6,.7],[.775,gold,.48,.75],[.754,blue,.4,.56],[.62,blue,.23,.62],[.35,gold,.26,.6],[.16,gold,.38,.66]]){
    arc(0,0,r*k,col,opacity,w);
  }
  for(let j=0;j<180;j++){
    const a=j*TAU/180-.5*PI;
    const long=j%15===0,second=j%3===0;
    pen([polar(a,r*(long?.903:second?.946:.983)),polar(a,r*1.02)],long?cream:gold,long?.93:second?.67:.31,long?1.7:.82);
    if(long)label(String(j/15||12),...polar(a,.841*r),Math.max(12,.077*r),cream);
  }
  for(let n=0;n<12;n++){
    const a=n*TAU/12-phase*PI*1.2;
    arc(0,0,1.114*r,blue,.63,.91,a,a+.34);
    const [x,y]=polar(a,1.114*r);flare(g,x,y,n%3?4:8,.8,n%3===0);
  }
  // The outer hand traverses the publication dates; the inner hand advances more slowly.
  const f=phase*(posts.length-1),k=Math.round(f);
  for(let j=0;j<posts.length;j++){
    const a=j*TAU/posts.length-PI*.5;
    const [x,y]=polar(a,r*.701);
    arc(x,y,j===k?5:2,j<=f?gold:blue,.86,.94);
    if(j===k)flare(g,x,y,12,.92,true);
  }
  const date=posts[k].date;
  g.globalAlpha*=1-ramp(.58,.723,p);

  function hand(a,len,w,col){
    g.save();g.rotate(a);
    pen([[-r*.15,0],[0,-w],[r*len,0],[0,w]],col,.96,.75,col);
    g.restore();
  }
  hand(-2.46+phase*1.36,.61,2.9,'#9fcdeb');
  hand(-PI*.5+f*TAU/posts.length,.69,1.69,'#ffe2ac');
  const second=phase*12.5-1.14;
  pen([polar(second,-r*.17),polar(second,r*.92)],gold,.68,.74);
  flare(g,...polar(second,r*.92),10,.9,true);flare(g,0,0,14,1,true);
  arc(0,0,8,cream,1,1);
  // A recessed window keeps the passing hands clear of the selected date.
  g.fillStyle='#081528';g.strokeStyle='#d6b57787';g.lineWidth=.68;
  g.beginPath();g.roundRect(-.295*r,.22*r,.59*r,.39*r,r*.047);g.fill();g.stroke();
  label(date.slice(0,4),0,r*.366,Math.max(22,r*.186),cream,.97);
  label(date.slice(5).replace('-','  /  '),0,r*.524,Math.max(11,r*.066),blue,.95);
  g.restore();
}
// Axonometric cube with three separate fabrication planes.
function projectCell(u,v,h,A){
  const c=cos(A.rot),s=sin(A.rot),dx=u*c-v*s,dz=u*s+v*c;
  // Turn towards the surface normal and pass between the three decks.
  const face=ramp(.50,.739,A.p);
  const pitch=.452+face*1.119;
  const near=sin(pitch)*h+cos(pitch)*dz;
  const k=A.r/(1-(.078+.645*face)*near);
  return [k*dx,k*(sin(pitch)*dz-cos(pitch)*h)];
}
function circuit(A){
  const {mid,r,t,p}=A;
  const project=(x,y,z)=>projectCell(x,y,z,A);
  g.save();g.globalAlpha=mid;
  glow(g,0,0,r*1.72,r*1.47,'#1e93c9',.34);
  const dive=ramp(.523,.71,p);
  g.save();g.globalAlpha*=1-dive;
  const X=W*.52;
  for(let i=0;i<posts.length;i++){
    const j=i%2?1:-1,d=i/20-.5;
    const offset=(((i*37)%11)-5)*.154*r;
    const start=j*X,xx=j*r*(1.28+.025*(i%6)),yy=d*r*2.55;
    const lines=[[start,yy],[xx+(start-xx)*.37,yy],[xx,offset],[j*r*.77,offset],[0,0]];
    pen(lines,i%4===0?gold:blue,.31,.8);
    const f=4*((1.42*p+i*.318+t*.156)%1),n=Math.floor(f);
    const end=linePart(lines[n],lines[n+1],f-n);
    flare(g,...end,7,.95,i%3===0);
    arc(xx,offset,2.6,blue,.68,.7);
  }
  g.restore();
  // A wire frame, then a solid luminous core and translucent slices.
  const plate=(h,s)=>[project(-s,-s,h),project(s,-s,h),project(s,s,h),project(-s,s,h)];
  for(const sign of [-1,1])for(const side of [-1,1]){
    pen([project(.71*sign,.71*side,-.76),project(.71*sign,.71*side,.76)],blue,.52,.7);
  }
  for(const k of [-1,1]){
    const path=plate(k*.76,.71);pen([...path,path[0]],blue,.52,.8);
  }
  const sep=.415+.19*sin(p*PI)+cos(t*.57)*.036;
  for(const j of [-1,0,1]){
    const z=j*sep;
    const layer=plate(z,.618);
    g.save();g.globalAlpha*=1-.965*dive;
    pen(layer,j===0?gold:blue,.68,1,j===0?'#53371ed1':'#123a5ccd');
    for(let n=-6;n<=6;n++){
      const v=n*.098;
      pen([project(v,-.61,z),project(v,.61,z)],blue,.44,.52);
      pen([project(-.61,v,z),project(.61,v,z)],blue,.44,.52);
    }
    g.restore();
    pen([...layer,layer[0]],j===0?gold:blue,.92,1.14);
    layer.forEach(x=>flare(g,...x,7,.91,true));
    if(j===0){
      g.save();g.globalAlpha*=1-dive;
      const bot=plate(-.193,.23),top=plate(.25,.23);
      for(let i=0;i<4;i++)pen([bot[i],top[i],top[(i+1)%4],bot[(i+1)%4]],cream,.69,.98,'#f9b34480');
      pen(top,cream,1,1,'#f5dc96cb');glow(g,0,0,r*.62,r*.62,'#ffa43e',.51);g.restore();
    }
  }
  const height=mix(-.73,.73,(t*.245+p*2)%1),target=plate(height,.71);
  pen([...target,target[0]],cream,.8,1);
  g.restore();
}
// A gold nib sweeps two written characters into the night.
function tipAt(q,r){
  const a=clamp(q);
  return [r*(-1.08+2.19*a),r*(.085-.22*sin(a*TAU)+.076*sin(a*TAU*2))];
}
function autograph(A){
  const {p,r,t,mid}=A;
  const stroke=ramp(.24,.74,p);
  if(mid<=0)return;
  g.save();g.globalAlpha=mid;
  const [xx,yy]=tipAt(stroke,r);
  glow(g,xx,yy,r*.73,r*.63,'#f4ae57',.26);
  for(let k=-7;k<=7;k++){
    const trace=u=>{let [x,y]=tipAt(u,r);return [x,y+k*.012*r*sin((u-stroke)*PI*2)+k*.008*r*sin((u-stroke)*PI*4)]};
    pen(sample(trace,80,Math.max(0,stroke-.59),stroke),k%3===0?cream:gold,.48-.04*Math.abs(k),k===0?1.6:.81);
  }
  g.translate(xx,yy);g.rotate(.62+.085*sin(stroke*TAU));g.scale(r/265,r/265);
  const shade=g.createLinearGradient(-29,0,26,0);
  [[0,'#875425'],[.24,'#eeb765'],[.44,'#fff2bd'],[.62,'#cf9346'],[1,'#725026']].forEach(([u,c])=>shade.addColorStop(u,c));
  const ink=g.createLinearGradient(0,-75,0,-221);
  ink.addColorStop(0,'#091323');ink.addColorStop(.65,'#152840');ink.addColorStop(1,'#0a132200');
  g.fillStyle=ink;g.fillRect(-19,-221,38,147);
  for(const s of [-1,1])pen([[s*19,-75],[s*19,-179]],gold,.53,.78);
  g.fillStyle=shade;g.fillRect(-22,-97,44,6);g.fillRect(-22,-86,44,3);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-6,-19,-25,-44);g.lineTo(-18,-81);g.lineTo(18,-81);g.lineTo(25,-44);g.quadraticCurveTo(6,-19,0,0);g.fill();g.strokeStyle=cream;g.lineWidth=1;g.stroke();
  pen([[0,-1],[0,-39]],'#281b11',.9,1.6);
  pen([[-20,-45],[-15,-75],[15,-75],[20,-45],[0,-21],[-20,-45]],'#61441f',.76,1.2);
  g.fillStyle='#4f2b12';g.beginPath();g.arc(0,-39,3.1,0,TAU);g.fill();
  flare(g,0,0,19+2*sin(t),1,true);
  g.restore();
}
function paintPassage(A,front){
  const {stage,p,r,t,mid,x,y}=A;if(mid===0&&!(stage===0&&front&&p>.86&&p<.93))return;
  g.save();mount(A.cam.middle);
  if(!front){
    glow(g,0,0,r*1.94,r*1.6,'#183d73',mid*.35);
    if(stage===0)volumeLight(A);
    if(stage===1)galaxy(A,false);
    if(stage===2)dial(A);
    if(stage===3)circuit(A);
  }else{
    if(stage===0)drawVolume(A);
    if(stage===1)galaxy(A,true);
    if(stage===4)autograph(A);
  }
  g.restore();
}

// Position-controlled paths allow the same scene to be read in both directions.
// All the destinations below use the actual centres of their corresponding DOM controls.
const edges=[[0,1],[1,8],[8,7],[7,0],[0,4],[4,3],[3,2],[2,1],[0,2],[7,6],[6,4],[4,5],[5,6]];
const age=(start,duration)=>paused?1:clamp((clock-start)/duration);
function chart(t,alpha){
  const offset=clampY(1),q=age(bookChanged,.72);
  const start=anchors[previousBook],end=anchors[book];
  g.save();g.translate(0,-offset);g.globalAlpha=alpha;
  glow(g,end.x,end.y,phone?80:155,phone?80:155,'#4c9edb',.28);
  if(!motionPref.matches){
    for(let j=0;j<edges.length;j++){
      const [u,v]=edges[j],a=anchors[u],b=anchors[v],near=u===book||v===book;
      const line=[[a.x,a.y],[b.x,b.y]],part=ramp(.035*j,.48+.03*j,alpha);
      const last=linePart(...line,part);
      pen([line[0],last],near?gold:blue,near?.68:.42,near?.94:.74);
      const tip=linePart(line[0],last,(t*.155+j*.618)%1);
      if(near)flare(g,...tip,5,.9,true);
    }
  }
  for(const [j,a] of anchors.entries()){
    const spark=.6+.35*sin(t*1.4+j);
    flare(g,a.x,a.y,(j===book?18:9)*spark,1,j===book);
    if(j===book)arc(a.x,a.y,14+26*((t+3)%3/3),gold,.6*(1-((t+3)%3/3)),.7);
  }
  if(q<1&&start!==end){
    const comet=u=>[mix(start.x,end.x,u),mix(start.y,end.y,u)-47*sin(u*PI)];
    pen(sample(comet,40,0,q),gold,.91*(1-q),1.6);flare(g,...comet(q),14,1,true);
  }
  g.restore();
}
function orbitLines(t,alpha){
  const x=rects[2].x,y=fixedY(2);
  g.save();g.translate(x,y);g.globalAlpha=alpha;
  glow(g,0,0,orbitR*1.39,orbitR*1.31,'#3779bb',.18);
  const n=mix(previousIdea,idea,ease(age(themeChanged,.85)));
  for(let i=0;i<7;i++){
    const angle=n*.64+sin(i)*.41+t*.059;
    const r=orbitR*(1+i*.02);
    arc(0,0,r,i===0?gold:blue,i===0?.52:.21,.65,0,TAU,orbitR*.8,angle);
    const u=i*TAU/7+t*(.134+i*.071);
    const x=r*cos(u),y=orbitR*.8*sin(u);
    flare(g,x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),i===idea?12:6,.86,i%2===0);
  }
  g.restore();
}
function thread(t,alpha){
  const r=rects[3],y=fixedY(3),x=mix(ticks[previousTime].x,ticks[when].x,ease(age(timeChanged,.57)));
  g.save();g.globalAlpha=alpha;
  for(let n=0;n<14;n++){
    const c=u=>[r.x+(u-.5)*r.w*1.53,y+H*(.063+.037*sin(u*13+n*.13+t*.27)+.018*sin(24*u+t*.39+n*.2)+.003*n)];
    pen(sample(c,100),n%4?blue:gold,.13,.64);
  }
  glow(g,x,y,phone?42:76,40,'#e3a65c',.28);flare(g,x,y,15,.93,true);
  g.restore();
}
function workPoint(which,i,t){
  if(which>3)return extraProjectPoint(which,i,t);
  let [u,v,z]=forms[i][which];
  const yaw=.26*sin(t*.28)+mx*.14;
  if(which===0){
    const a=yaw+.57;
    return [(u*cos(a)-v*sin(a))*.81,(u*sin(a)+v*cos(a))*.34-z*.84+.17,z];
  }
  if(which===1&&u>.47){
    u+=.14*sin(t*.84)*(v+.29);
    if(i%11===0)v-=.095*(1+sin(t*.84));
  }
  if(which===2){
    u+=.12*z*(1+sin(t*.71));
    v+=.174*sin(t*.77)*z;
  }
  if(which===3){const a=points[i].a+t*.23;u=.91*cos(a);v=.51*sin(2*a)+points[i].d*.062;z=.21*sin(a)}
  return [u*cos(yaw)+z*sin(yaw),v+.055*sin(t*.44+u)*z,z];
}
function projectDecorations(t,alpha){
  g.save();g.translate(rects[4].x,fixedY(4));g.globalAlpha=alpha;
  glow(g,0,0,formScale*1.57,formScale*1.12,'#308acc',.22);
  const f=ease(age(formChanged,1));
  if(previousWork>=4&&f<1){g.globalAlpha=alpha*(1-f);extraProjectLines(previousWork,t,formScale)}
  g.globalAlpha=alpha*f;
  if(work>=4)extraProjectLines(work,t,formScale);
  if(work===0){
    for(let n=3;n<50;n+=6){
      const path=[];
      for(let j=0;j<53;j++){
        const [x,y]=workPoint(0,53*n+j,t);path.push([x*formScale,y*formScale]);
      }
      pen(path,blue,.21,.65);
    }
    const trace=u=>{
      const k=1-u,a=t*.4+6*u;
      const j=Math.round(26+19*cos(a)*k),n=Math.round(23+17*sin(a)*k);
      const [x,y]=workPoint(0,n*53+j,t);return [x*formScale,y*formScale];
    };
    const phase=(t*.2)%1;
    pen(sample(trace,42,0,phase),gold,.78,1);flare(g,...trace(phase),12,.99,true);
  }
  if(work===3){
    const path=u=>[.91*cos(u)*formScale,.51*sin(u*2)*formScale];
    pen(sample(path,128,0,TAU),blue,.36,1);
    for(let j=0;j<2;j++)flare(g,...path(t*.93+PI*j),11,1,j===1);
  }
  g.restore();
}
function duskPose(t,p){
  const x=W*(.24+.1*p),y=H*(1.09-.245*p),b=phone?W*.136:Math.min(W*.086,H*.16);
  return {x,y,b,hullY:y+2*sin(t*.87),tilt:-.05+.044*sin(t*.72)};
}
function dusk(A,omitBoat){
  const p=ramp(.53,1,A.p);
  if(!p)return;
  g.save();g.globalAlpha=p;
  const {x,y,b:r,hullY,tilt}=duskPose(A.t,p);
  glow(g,W*.5,y,W*.79,H*.37,'#ce8145',.22);
  wavePass(0,A.t,y+.09*H,.42);
  wavePass(1,A.t,y+.054*H,.59);
  g.save();
  g.beginPath();g.rect(0,y-H*.145,W,H*.49);g.clip();
  for(let i=0;i<28;i++){
    const curve=u=>[u*W,y+H*(.025*sin(3.6*PI*u+i*.041+.25*sin(A.t*.49))+.004*i-.006)];
    pen(sample(curve,128),i%4?blue:gold,.13,.56);
  }
  for(let n=0;n<10;n++)arc(x,y+r*(.01+.025*n),r*(.51+.123*n),n%3?gold:blue,.31-n*.024,.63,0,TAU,1+r*(.019+.008*n));
  g.restore();
  glow(g,x,y,r*1.07,r*.45,'#ffc45e',.34);
  if(!omitBoat){
    g.save();g.translate(x,hullY);g.rotate(tilt);
    g.drawImage(paper,-r*.5,-r*.45,r,r*.48);g.restore();
  }
  glow(g,x,y,r*.73,r*.027,'#ffc274',.69);
  for(let i=0;i<63;i++){
    const offset=sin(i*5.29+A.t)*r*.12;
    g.globalAlpha=p*(1-i/63)*.71;g.fillStyle=i%3?cream:gold;
    g.fillRect(x+offset,y+i*r*.005,r*.12*(1-i/63),.65);
  }
  g.restore();
}
function baseState(which,i,S,A){
  const {a,p,s,d,b}=points[i],t=A.t;
  if(which===0){
    const [x,y]=foldPoints[i],{tilt,k,x:cx,y:cy}=S.pose;
    return [cx+B*k*(x*cos(tilt)-y*sin(tilt)),cy+B*k*(y*cos(tilt)+x*sin(tilt)),ramp(.086,.227,A.p),.6];
  }
  if(which===1){
    const n=i%anchors.length,node=anchors[n],r=pow(s,.74)*S.bookWidth*.203;
    return [node.x+r*cos(a+t*.04),node.y-S.bookOffset+r*sin(a+t*.04)*.72,(.16+.57*(1-s))*(n===book?1:.58),.18];
  }
  if(which===2){
    const u=a+t*(.05+b*.1),z=S.orbitAngle+.25*sin(idea+4*b)+.24*cos(a+2*t*.07);
    const r=orbitR*(1+.078*d+.057*sin(3*u+idea)+.16*sin(S.theme*PI));
    return [rects[2].x+r*(cos(u)*cos(z)-.8*sin(u)*sin(z)),S.orbitY+r*(cos(u)*sin(z)+.8*sin(u)*cos(z)),.16+s*.72,.14];
  }
  if(which===3){
    const x=ticks[i%ticks.length].x,jitter=i%3===0?.075:.02;
    return [x+rects[3].w*d*jitter,S.timeY+H*(.05+.044*sin(x/W*13+2*p+t*.16)+.022*d+.076*p),.11+s*.43,.06];
  }
  if(which===4){
    let [x,y,z]=workPoint(work,i,t);
    if(S.form<1&&previousWork!==work){
      const [a0,b0]=workPoint(previousWork,i,t);
      const q=ramp(s*.2,.8+s*.2,S.form),bend=.24*sin(q*PI);
      x=mix(a0,x,q)+d*bend;y=mix(b0,y,q)+sin(a)*bend;
    }
    return [rects[4].x+x*formScale,S.formY+y*formScale,.36+.61*b,work>=4?.11:.45];
  }
  const [x,y]=inkPoints[i]||[0,0];
  return [rects[5].x+x*inkScale,S.inkY+y*inkScale,.63+.36*b,.56];
}
function passagePoint(i,A){
  const {stage,p,r,t}=A,{b,d,s,a}=points[i];
  if(stage===0){
    // Focus the grains along the spine, then raise threads towards the nine stars.
    const n=i%9,side=n%2?-1:1;
    const u=clamp(.066+b*.88+.32*(p-.5));
    const x=side*(.045+(.39+n*.091)*u**1.58)+.053*d;
    const y=.07-u*(1+.08*sin(TAU*n/9+t*.45))+.34*u*u*cos(TAU*n/9)+.065*sin(a+t*.39);
    return [r*x,r*y,.24+.55*s,.37];
  }
  if(stage===1){
    const rad=.026+.998*b**1.32;
    const [x,y]=spiral(rad,i%6,A,.18*d+.079*sin(a+t*.52),r*.028*sin(a+t*.46));
    return [x,y,.43+.57*s,.66-.25*rad];
  }
  if(stage===2){
    // Concentric rings become the markers of the publication timeline.
    const distance=(i%7===0?.698:i%3===0?1.066:1.188)+.044*d;
    const angle=b*TAU+(p-.5)*(i%2?-3.3:4.1)+.029*t;
    return [...polar(angle,distance*r),.14+s*.75,.26];
  }
  if(stage===3){
    const z=(i%3-1)*(.415+.19*sin(p*PI)+cos(t*.57)*.036);
    return [...projectCell(((i%53)/52-.5)*1.22,(Math.floor(i/53)/49-.5)*1.23,z,A),.24+.68*s,.39];
  }
  const stroke=ramp(.24,.74,p),trail=clamp(stroke-.45*s);
  const [x,y]=tipAt(trail,r);
  return [x+r*.176*d*s,y+r*.28*sin(a)*s*(.7+.32*cos(t*.37+a)),.23+.7*b,.57];
}
function paintGrains(A){
  const {stage,p,t,mid,cam}=A;
  const S={pose:boatPose(t,p),bookWidth:rects[1].w,bookOffset:clampY(1),
    theme:ease(age(themeChanged,.87)),form:age(formChanged,1.02),orbitY:fixedY(2),
    timeY:fixedY(3),formY:fixedY(4),inkY:fixedY(5)};
  S.orbitAngle=mix(previousIdea,idea,S.theme)*.73+t*.042;
  const dpi=phone?.78:1,amplitude=Math.min(W,H);
  const which=p<.5?stage:stage+1;
  const plane=p<.5?cam.previous:cam.next,M=cam.middle;
  const push=ramp(.149,.353,p),dive=ramp(.554,.848,p);
  g.save();
  for(let i=0;i<N;i++){
    const {a,b,s,d,p:seed,palette}=points[i];
    let x,y,opacity,w,trail=0;
    const base=stage===4?null:baseState(which,i,S,A);
    let q=p<.5?ramp((stage===0?.087:.055)+seed*.145,.338+seed*.111,p):1-ramp(.565+seed*.15,.824+seed*.125,p);
    if(stage===4){
      const trigger=clamp(.5+.52*inkPoints[i][0]+.027*d);
      const leave=ramp(.025+seed*.266,.334+seed*.14,p);
      const arrive=ramp(.176+trigger*.398,.303+trigger*.429,p);
      const [x1,y1]=projectXY(cam.previous,...baseState(4,i,S,A));
      const [x2,y2]=projectXY(cam.ink,...baseState(5,i,S,A));
      const [xx,yy]=projectXY(M,...passagePoint(i,A)),flight=sin(leave*PI);
      x=mix(mix(x1,xx,leave)+d*.11*amplitude*flight,x2,arrive);
      y=mix(mix(y1,yy,leave)+sin(a)*.17*amplitude*flight,y2,arrive);
      opacity=mix(.38+.54*s,.64+.35*b,arrive);w=.41+.17*arrive;
      trail=flight;
    }else if(q>0){
      const m=passagePoint(i,A),flight=4*q*(1-q);
      const bend=stage===0?.094:stage===1?.112:stage===2?.079:.069;
      const [bx,by]=projectXY(plane,base[0],base[1]),[tx,ty]=projectXY(M,m[0],m[1]);
      // Some grains fly by the lens; the others remain in the far layer.
      // Re-forming that group at depth prevents the whole cloud reversing.
      const flyBy=seed<.48;
      const edge=flyBy?(p<.5?push:dive):0;
      const grip=p<.5?q*(1-edge):mix(q,1,edge);
      const land=p<.5?ramp(.25,.446,p):ramp(.695,.824+seed*.125,p);
      const focus=mix(grip,p<.5?1:0,flyBy?land:0);
      x=mix(bx,tx,focus)+sin(a+q*2.3)*flight*bend*amplitude;
      y=mix(by,ty,focus)+.88*d*flight*bend*amplitude;
      opacity=mix(base[2],m[2],focus)*(flyBy?1-.99*sin(PI*land)**2:1);
      w=mix(base[3],m[3],q)+Math.min(1.5,flight*edge*1.77);trail=flight;
    }else{
      [x,y]=projectXY(plane,base[0],base[1]);opacity=base[2];w=base[3];
    }
    if(x<0||y<0||x>W||y>H)continue;
    const useGold=stage===0?p<.185+.147*seed:(stage===4&&p>.035+seed*.3)||(mid>seed&&i%3!==0)||(which===2&&(i+idea)%6<2)||(which===4&&work===4&&i%4===0);
    const size=dpi*(.48+1.26*s*s+w+trail*.37);
    g.globalAlpha=opacity*(.86+.14*sin(1.25*t+a));
    const glass=(stage===0&&p<.74+seed*.17)||(which===4&&work===5);
    g.fillStyle=useGold?(i%3===0?gold:cream):glass&&i%5===0?'#c2eeff':palette;
    g.fillRect(x,y,size,size);
    if(i%47===0&&trail>.16){
      const length=trail*amplitude*.041,phi=Math.atan2(y-A.y,x-A.x);
      pen([[x,y],[x-length*cos(phi),y-length*sin(phi)]],useGold?gold:blue,.59*trail,.8);
      flare(g,x,y,6*trail,.94,useGold);
    }
  }
  g.restore();
}
function paintStory(A,omitBoat=false){
  const {stage,p,t,cam}=A;if(stage===0&&p===0)return;
  if(stage===4)dusk(A,omitBoat);
  for(let m=Math.max(stage,1);m<=Math.min(stage+1,4);m++){
    const alpha=1-ramp(.042,.348,abs(stage+p-m));if(!alpha)continue;
    g.save();mount(m===stage?cam.previous:cam.next);
    if(m===1)chart(t,alpha);else if(m===2)orbitLines(t,alpha);else if(m===3)thread(t,alpha);else projectDecorations(t,alpha);
    g.restore();
  }
  paintPassage(A,false);
  paintGrains(A);
  paintPassage(A,true);
}

// One continuous shot. Camera coordinates refer to the original 2400 × 1351
// illustration. The river bends before it reaches the light below the falls.
function crossLake(source,home=null){
  const {forest}=source;
  const start=home?clock:source.phase;
  const revealBoat=home&&!home.opening;
  if(home)source.returnToLake();
  const root=document.documentElement;
  const style=document.createElement('style');
  style.textContent=`
    html.sailing{overflow:hidden;overscroll-behavior:none}
    .sailing .space:after{opacity:var(--edge-fade)}
    .sailing :is(.mast,main,.edge,.bridge){opacity:var(--reveal);pointer-events:none}
    .sailing .signature{scale:var(--scale);translate:0 var(--rise);transform-origin:0 0}
    .sailing :is(.bridge,#leaves){filter:opacity(var(--reveal));pointer-events:none}
    .sailing .mast,.sailing .edge{opacity:var(--tools,var(--reveal))}
    #land{position:fixed;z-index:15;top:max(18px,env(safe-area-inset-top));right:var(--edge);
      color:#f6efd9;font:13px/1.6 var(--sans);letter-spacing:.16em;padding:10px 0 10px 12px;
      text-shadow:0 1px 8px #001a33;display:flex;gap:7px;align-items:center}
    #land svg{width:15px;height:15px}
  `;
  document.head.append(style);
  root.classList.add('sailing');
  const controls=all('.mast, main, .edge, #leaves').filter(el=>!el.inert);
  controls.forEach(el=>el.inert=true);
  const skip=document.createElement('button');
  skip.id='land';skip.type='button';skip.innerHTML='跳过'+icon('arrow');skip.setAttribute('aria-label',home?'跳过返程':'跳过开场');
  document.body.append(skip);

  // The orange sky and the river lose daylight first. Keep the real profiles
  // of the trees against the new sky. Sample the ridge for drifting embers.
  const ridge=buffer(1560,878,1),w=ridge.canvas.width,h=ridge.canvas.height;
  ridge.drawImage(forest,0,0,w,h);
  const image=ridge.getImageData(0,0,w,h),pixels=image.data;
  const rng=randomFrom(98233),specks=[],foam=[];
  for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){
    const r=pixels[k],green=pixels[k+1],blue=pixels[k+2];
    const u=i/w,v=j/h;
    const bank=ramp(.04,.29,abs(u-.476)),floor=ramp(.63,.76,v);
    const dark=1-ramp(48,135,green*.66+r*.34);
    const land=Math.max(bank*ease((v+.02)*2.3),floor,1-ramp(24,40,green));
    const edge=dark*land*(1-ramp(4,62,r-blue));
    pixels[k+3]=255*edge;
    if(edge>.18&&j>4&&pixels[k-4*w*3+3]<50&&rng()<.18)
      specks.push([u*2400,v*1351,rng(),rng(),rng()]);
  }
  ridge.putImageData(image,0,0);
  for(let i=0;i<680;i++)foam.push([rng(),rng(),rng(),rng()>.5?1:-1,rng()]);
  const route=[[1171.2,1204.6],[1164,1165],[1151,1121],[1196,1070],[1160,1030],[1130,994]];
  function channel(q){
    const a=clamp(q)*(route.length-1),i=Math.min(Math.floor(a),route.length-2),v=a-i;
    return [0,1].map(axis=>{
      const l=route[Math.max(0,i-1)][axis],b=route[i][axis],c=route[i+1][axis],r=route[Math.min(route.length-1,i+2)][axis];
      return b+.5*v*(c-l+v*(2*l-5*b+4*c-r+v*(3*b-3*c+r-l)));
    });
  }
  // Stage properties are reprojected at the current viewport size, including
  // resizes in the middle of a passage. The last pose is the live boat's pose.
  function frame(t,p){
    const enter=ramp(0,.245,p),push=ramp(.055,.805,p),arrive=ramp(.524,.959,p);
    const [rx,ry]=channel(push);
    const wide=W/source.W,high=H/source.viewHeight;
    const height=source.H*high,top=source.top*high;
    const shotWidth=Math.max(W,height*2400/1351);
    const startX=W*.5-shotWidth*.012,startY=top+height-shotWidth*.061;
    const lookY=mix(startY,H*(phone?.72:.729),enter)-H*.115*ramp(.205,.626,p);
    const s=Math.max(lookY/ry,shotWidth/2400*(1+.33*enter)*exp(1.37*push));
    const drift=(rx-1171.2)*s*.43;
    const lookX=mix(startX,W*.49,enter)+drift;
    const craft=boatPose(t,0),stem=source.B*Math.min(wide,high);
    const width=mix(stem,B*(phone?.857:.793),ramp(.01,.362,p))*(1-.151*ramp(.28,.61,p));
    const xx=lookX+sin(t*.48)*stem*.042+sin(push*TAU)*W*.012;
    const yy=lookY+cos(t*.95)*1.7;
    const x=mix(xx,craft.x,arrive),y=mix(yy,craft.y,arrive),b=mix(width,B,arrive);
    const tilt=mix(-.04+.037*sin(t*.82)+sin(push*TAU*1.25)*.07,craft.tilt,arrive);
    return {x,y,b,tilt,s,ox:lookX-rx*s,oy:lookY-ry*s,top,height,enter,push};
  }
  function landscape(f,p,t){
    const {s,ox,oy,y,top,height}=f;
    const night=ramp(.167,.581,p),dissolve=ramp(.405,.759,p);
    const fx=ox+1136*s,fy=oy+959*s;
    if(dissolve===1)return;
    // The near bank moves past the lens faster than the distant mountain.
    const k=1+.48*ramp(.196,.756,p);
    const bx=fx+(ox-fx)*k,by=fy+(oy-fy)*k;
    const bottom=oy+1351*s;
    g.save();
    if(night<1){
      g.globalAlpha=1-night;
      g.drawImage(forest,ox,oy,2400*s,1351*s);
    }
    if(night>0){
      glow(g,fx,fy-H*.146,W*.58,H*.56,'#6e95e6',gate(.17,.46,.49,.76,p)*.48);
      glow(g,fx,fy,Math.min(W,H)*.54,H*.53,'#ed9a73',gate(.16,.354,.407,.611,p)*.45);
      g.globalAlpha=(1-dissolve)*ramp(.162,.37,p);
      g.drawImage(ridge.canvas,bx,by,2400*s*k,1351*s*k);
    }
    g.globalAlpha=1;
    // The exposed foreground continues into deep water under the wake.
    // Cover the image boundary before the article panel passes below it.
    const edge=gate(0,.07,.338,.546,p);
    if(edge>0){
      const low=g.createLinearGradient(0,y+8,0,Math.max(y+9,bottom-2));
      low.addColorStop(0,'#05182f00');low.addColorStop(1,'#05182f');
      g.fillStyle=low;g.globalAlpha=edge;g.fillRect(0,0,W,H);
      glow(g,f.x,y+H*.17,W*.46,H*.29,'#1079ab',.2);
    }
    g.globalAlpha=1;
    // Match the exact initial CSS shading, then lift it to reveal the valley.
    const shade=1-ramp(0,.212,p);
    if(shade>0){
      g.globalAlpha=shade;
      const v=g.createLinearGradient(0,top,0,top+height);
      if(W<=710){
        v.addColorStop(0,'#041629c9');v.addColorStop(.43,'#06182d9e');v.addColorStop(.72,'#06182d00');
      }else{
        const u=g.createLinearGradient(0,0,W,0);
        u.addColorStop(0,'#02122a91');u.addColorStop(.27,'#05183380');u.addColorStop(.52,'#05183300');
        g.fillStyle=u;g.fillRect(0,0,W,H);
        v.addColorStop(0,'#061427b5');v.addColorStop(.42,'#06142700');v.addColorStop(1,'#061b3326');
      }
      g.fillStyle=v;g.fillRect(0,0,W,H);
      for(const [a,b,c,z] of source.dust){
        const u=a*W+sin(z+.33*t)*9,v=top+b*height+cos(z+.33*t)*9-10*sin(t*.2+z);
        const alpha=(.53+.43*sin(t*(.35+c*.21)+z))*(.24+.75*c);
        g.globalAlpha=shade;
        if(c>.68)flare(g,u,v,3.4*c,alpha,true);
        else{g.globalAlpha=alpha*shade;g.fillStyle='#fff6d7';g.fillRect(u,v,1+c,1+c)}
      }
    }
    g.restore();
    // Sunset becomes the first star in the mountain gap.
    const star=gate(.144,.39,.46,.671,p);
    if(star){
      g.save();g.globalCompositeOperation='lighter';
      glow(g,fx,fy,H*.105,H*.105,'#ffd089',star*.6);
      glow(g,fx,fy,W*.212,H*.004,'#f6c287',star*.53);
      flare(g,fx,fy,Math.min(W,H)*.042,star,true);g.restore();
    }
    if(p<.18)return;
    g.save();g.globalCompositeOperation='lighter';
    for(const [u,v,z,l,j] of specks){
      const a=ramp(.18+.21*z,.56+.16*z,p);
      const uv=bx+u*s*k, vv=by+v*s*k;
      const dx=uv+(uv-fx)*a*(.09+.48*j)+8*sin(l*TAU+t)*a;
      const dy=vv-H*a*a*(.07+.36*l);
      if(dx<0||dx>W||dy<0||dy>H)continue;
      const size=.6+j*j*1.86;
      g.fillStyle=l>.56?'#fbd091':'#a5dfff';g.globalAlpha=sin(a*PI)*(.43+.4*j);
      g.fillRect(dx,dy,size,size);
      if(j>.94)flare(g,dx,dy,5,.74,l>.56);
    }
    g.restore();
  }
  function ripples(t,p,f){
    const {x,y,b}=f;
    const wake=gate(.03,.235,.515,.867,p);
    g.save();g.translate(x,y);
    for(let j=0;j<6;j++){
      const q=(1+j/6+t*.126+(home?-p:p)*.68)%1;
      g.beginPath();g.ellipse(0,3+7*q,b*(.27+q*.53),b*(.012+.067*q),0,0,TAU);
      g.strokeStyle='rgba(255,233,163,'+(.45*sin(q*PI)*(1-q)*(1-ramp(.025,.263,p)))+')';g.lineWidth=1;g.stroke();
    }
    if(wake>0){
      g.globalCompositeOperation='lighter';
      const reach=H*.57,bank=sin(f.push*TAU*1.25)*.25;
      // Foreshortened ripples and flecks on a widening wake, shed in pairs.
      for(const [q,u,v,sign,l] of foam){
        const d=(q+t*(.31+.063*l)+(home?1-p:p)*.58)%1;
        const z=.78*d*d+.22*d;
        const sx=b*(.16+(v-.5)*(.15+.28*z))*sign+z*reach*(sign*(.48+l*.47)+bank*z);
        const sy=reach*z+2*sin(47*u+t);
        const size=(.6+u*u*2.4)*(phone?.75:1);
        g.globalAlpha=wake*(1-d)*(.28+.65*l)*(.62+.38*sin(t*1.43+q*56));
        g.fillStyle=u>.63?'#a7dfff':'#ffd395';
        g.fillRect(sx,sy,size*(1+z*2.4),.55+v);
        if(v>.94)flare(g,sx,sy,2+4*l,.7,u<.63);
      }
      g.lineWidth=.85;
      for(let j=0;j<22;j++){
        const d=(j/22+(home?1-p:p)*1.83)%1,z=d*d,sy=reach*z,dx=b*.158+sy*.736;
        for(const side of [-1,1]){
          const sx=side*dx+sy*bank*z;
          g.globalAlpha=wake*.48*(1-d)*(1-d);g.strokeStyle=j%4?'#86c5fc':'#ffe0a7';
          g.beginPath();g.moveTo(sx*.47,sy+7);g.quadraticCurveTo(sx*.89,sy+8,sx*1.15,sy-2);g.stroke();
        }
      }
    }
    g.restore();
  }
  function paintWater(f,p,t){
    const {x,y,b,tilt}=f,k=b/B;
    const swell=ramp(.263,.753,p)*f.water,tide=ramp(.35,.884,p)*f.water;
    const boat=boatPose(t,0);
    const lift=(1-tide)*H*.13;
    const wavesAtHull=()=>{
      const span=Math.max(x/boat.x,(W-x)/(W-boat.x));
      g.translate(x,y);g.scale(span,k);g.translate(-boat.x,-boat.y);
    };
    if(swell>0){
      g.save();wavesAtHull();g.globalAlpha=swell;
      glow(g,boat.x,boat.y,W*.63,H*.26,'#2372c4',.26);
      wavePass(0,t,boat.y+lift,.86);wavePass(1,t,boat.y+lift*.54,.94);
      g.globalAlpha=ramp(.535,.873,p)*f.water;lightTrail(t,boat.x,boat.y);
      g.restore();
    }
    ripples(t,p,f);
    if(f.hull>0){
      g.save();g.translate(x,y);g.scale(k,k);g.globalAlpha=f.hull;
      renderBoat(t,0,0,tilt,f.reflection);g.restore();
    }
    if(tide){
      g.save();wavesAtHull();g.globalAlpha=tide;
      wavePass(2,t,boat.y+lift,.82);wavePass(3,t,boat.y+lift*1.44,.73);
      g.restore();
      if(!phone)glow(g,W*.272,H*.5,W*.197,H*.21,'#051329',.36*tide);
    }
  }
  // Only the camera retraces its path. The hull, reflection and expanding
  // ripples all advance on the live clock, including the final mooring.
  let done=false;
  const keys=new AbortController();
  function end(instant=false){
    if(done)return;
    done=true;keys.abort();
    root.classList.remove('sailing');
    for(const key of ['--edge-fade','--reveal','--rise','--scale','--tools'])root.style.removeProperty(key);
    controls.forEach(el=>el.inert=false);
    if(!home&&document.activeElement===skip)$('.brand').focus({preventScroll:true});
    source.hide();skip.remove();style.remove();
    if(home){
      stopStory();
      source.land(clock,instant);
    }else requestDraw();
  }
  skip.addEventListener('click',()=>end(true));
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();end(true)}
  },{signal:keys.signal});
  const duration=home?4.35:4.65;
  function paint(t){
    const elapsed=t-start;
    const u=clamp(elapsed/duration);
    if(done||motionPref.matches||u>=1){end(motionPref.matches);return false}
    if(home&&(W!==source.W||H!==source.viewHeight))source.position();
    // In a chapter, start with the frame already on screen. Let it recede
    // once, without fast-scrolling through unrelated chapters.
    const p=home?(revealBoat?1-u-.145*(1-ramp(0,.49,u)):1-u):u;
    const f=frame(t,p);
    const rise=revealBoat?ramp(0,.167,u):1-ramp(.721,.976,p);
    root.style.setProperty('--reveal',1-rise);
    root.style.setProperty('--scale',1-.106*rise);
    root.style.setProperty('--rise',rise*24+'px');
    root.style.setProperty('--edge-fade',ramp(.225,.683,p));
    if(p<.26){
      source.foreground(1-ramp(.003,.107,p), -ramp(0,.128,p)*31,
        f.enter*Math.max(0,H-f.top-f.height+3));
    }else if(!home)source.hide();
    skip.style.opacity=home?gate(.082,.162,.839,.925,u):gate(.093,.177,.659,.742,p);
    if(home)root.style.setProperty('--tools',1-ramp(0,.113,u));
    g.clearRect(0,0,W,H);
    atmosphere(t);
    f.water=f.hull=f.reflection=1;
    if(revealBoat){
      const {snapshot,pose,cam}=home;
      const dissolve=ramp(0,.206,u);
      const join=ramp(0,.39,u);
      const weight=1-join;
      sky.canvas.style.transform='scale('+(1+.064*cam.depth*weight)+') rotate('+(cam.depth*1.02*weight)+'deg)';
      sky.canvas.style.opacity=1-.48*cam.speed*weight;
      if(dissolve<1){
        g.save();g.globalAlpha=1-dissolve;
        g.translate(W*.5,H*.5);
        const s=pose?1:1+.048*dissolve;
        g.scale(s,s);g.drawImage(snapshot,-W*.5,-H*.5,W,H);g.restore();
      }
      const settle=ramp(.014,.365,u);
      const startX=pose?pose.x:W*.5;
      const startY=pose?pose.y:H*.591;
      f.x=mix(startX,mix(W*.5,f.x,join),settle);
      f.y=mix(startY,f.y,settle);
      f.b=mix(pose?pose.b:B*.225,f.b,settle);
      f.tilt=mix(pose?pose.tilt:-.086,f.tilt,settle);
      f.water=ramp(.04,.247,u);
      f.hull=mix(pose?.opacity??0,1,ramp(.053,.207,u));
      f.reflection=mix(pose?.reflection??0,1,ramp(0,.153,u));
    }
    landscape(f,p,t);
    const flightP=ramp(.176,.887,p);
    const stage={stage:1,p:flightP,cam:{
      depth:ramp(.101,.892,p)*1.3,roll:-.033*sin(PI*flightP),
      gaze:[mix(f.ox+1134*f.s,f.x,ramp(.302,.658,p)),mix(f.oy+959*f.s,f.y-f.b*.33,ramp(.29,.57,p))],
      speed:gate(.155,.443,.524,.824,p)*.92
    }};
    flight(stage,false);
    paintWater(f,p,t);
    flight(stage,true);
    return true;
  }
  return {start,paint,returning:!!home};
}
let arrival=shore&&!shore.skip?crossLake(shore):null;
function returnToArticles(e){
  if(!shore||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  if(arrival)return;
  cancelGlide();
  if(motionPref.matches||paused||!shore.forest){
    stopStory();shore.returnToLake();shore.land(clock,true);
    return;
  }
  try{
    const [stage,p]=progress();
    const home={opening:stage===0&&p===0};
    if(!home.opening){
      const A=passageFrame(stage,p,clock);A.cam=camera(A);
      home.cam=A.cam;
      // Pick up the same hull even if the link was pressed halfway through
      // its drift into the book or while the small boat was rising at dusk.
      if(stage===0&&p<.324){
        const boat=boatPose(clock,p),plane=A.cam.previous;
        const [x,y]=projectXY(plane,boat.x,boat.y);
        home.pose={x,y,b:B*boat.k*plane.k,tilt:boat.tilt+Math.atan2(plane.b,plane.a),
          opacity:1-ramp(.152,.324,p),reflection:1-ramp(.06,.205,p)};
      }else if(stage===4&&p>.53){
        const opacity=ramp(.53,1,p),boat=duskPose(clock,opacity);
        home.pose={x:boat.x,y:boat.hullY,b:boat.b,tilt:boat.tilt,opacity,reflection:0};
      }
      paintScene(A,true);
      const still=buffer(W,H,Math.min(1.5,D));
      still.drawImage(g.canvas,0,0,W,H);
      home.snapshot=still.canvas;
    }
    arrival=crossLake(shore,home);
    requestDraw();
  }catch(error){
    console.warn('直接返回文章列表',error);
    stopStory();shore.returnToLake();shore.land(clock,true);
  }
}

for(const link of all('.lake-return'))link.addEventListener('click',returnToArticles);
const nav=all('nav a'),ticker=$('.folio i'),current=$('#current');
const paperHit=$('#drift'),bridge=$('.bridge'),skyLayer=$('#sky');
const blocks=acts.map(el=>Array.from(el.querySelectorAll('.signature,.intro,.after p,.end-links,.timeline h2,.timeline .number,#time-leaf,#time-pager,#theme-leaf,#project-leaf')));
let prevScroll=-1,last=0,run=0,glide=null,tour=null,artIndex=-1,resizeTimer;
function rebuild(){
  W=innerWidth;H=innerHeight;
  D=Math.min(2,devicePixelRatio,Math.max(1,Math.sqrt(4300000/(W*H))));
  phone=W<=760&&(H>550||H>=W);
  canvas(g,W,H);canvas(sky,W,H);
  boatX=W*(phone?.55:.694);boatY=H*(phone?.703:.599);
  B=phone?Math.min(W*.47,H*.27):Math.min(W*.249,H*.414);
  Object.assign(paperHit.style,{width:B+'px',height:B*.48+'px',left:(boatX-.5*B)+'px',top:(boatY-.455*B)+'px'});
  buildSky();makeWaves();measure();playhead=scrollY;prevScroll=-1;
}
// Content has a resting interval on either side of its anchor. Extra-tall
// chapters scroll through their text before the next illustration takes over.
function progress(){
  let i=0;while(i<4&&playhead>=stops[i+1])i++;
  const raw=clamp((playhead-ends[i])/(stops[i+1]-ends[i]));
  if(motionPref.matches)return [i,raw<.5?0:1];
  if(i===0)return [0,openingProgress(raw)];
  const lo=.105,hi=i===4?.97:.885;
  return [i,clamp((raw-lo)/(hi-lo))];
}
const leafBar=$('#leaves'),sourceLink=$('#origin'),pageIndex=$('#page-index');
let visibleLeaf=-1;
const leafPosition=n=>mix(ends[0],stops[1],leafRaw(n));
function goLeaf(n){
  cancelGlide();
  if(n<0||n>=folios.length){navigate(n<0?0:1,true);return}
  const to=leafPosition(n);
  if(paused){scrollTo(0,to);requestDraw();return}
  glide={from:playhead,to,slow:false,start:performance.now(),duration:570+Math.min(850,265*abs(n-visibleLeaf)),end:requestDraw};
  wake();
}
const leafButtons=folios.map(({title},i)=>{
  const el=document.createElement('button');
  el.setAttribute('aria-label','第'+(i+1)+'页，'+title);
  el.onclick=()=>goLeaf(i);
  pageIndex.append(el);return el;
});
$('#leaves .back').onclick=()=>goLeaf(visibleLeaf-1);
$('#leaves .forward').onclick=()=>goLeaf(visibleLeaf+1);
listen(window,'keydown',e=>{
  if(arrival||leafBar.inert||e.metaKey||e.altKey||e.ctrlKey||found.open)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();goLeaf(visibleLeaf+(e.key==='ArrowLeft'?-1:1));
  }
});
function updateLeaves(A){
  const {stage,p,y,r}=A;
  const alpha=stage===0?gate(.3,.382,.622,.683,p):0;
  if(!alpha&&leafBar.style.visibility==='hidden')return;
  leafBar.style.visibility=alpha?'visible':'hidden';
  leafBar.style.opacity=alpha;
  leafBar.inert=alpha<.72;
  if(!alpha)return;
  leafBar.style.top=Math.min(H*(H<490?.847:.808),y+r*.748+(phone?31:0))+'px';
  const {visible:n}=sheetState(p);
  if(visibleLeaf!==n){
    visibleLeaf=n;
    const f=folios[n];
    sourceLink.href=site+'posts/'+f.id+'/';
    sourceLink.firstElementChild.textContent=f.title;
    sourceLink.setAttribute('aria-label',f.rows.join('')+'　读原文《'+f.title+'》');
    leafButtons.forEach((el,i)=>{if(n===i)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
    $('#leaves .back').setAttribute('aria-label',n===0?'回到纸船':'上一页');
    $('#leaves .forward').setAttribute('aria-label',n===folios.length-1?'进入书影':'下一页');
  }
}
function positionActs(A){
  const {stage:i,p,cam}=A;
  updateLeaves(A);
  const calm=motionPref.matches,focus=Math.min(i+Math.round(p),4);
  if(active!==focus){
    active=focus;current.textContent=two(active);
    nav.forEach((a,k)=>{if(k===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  const rest=1-ramp(.015,.135,Math.min(p,1-p));
  document.documentElement.style.setProperty('--at-rest',rest);
  ticker.style.transform='scaleX('+clamp(.2+(i+p)*.2)+')';
  if(i!==artIndex){
    artIndex=i;bridge.firstElementChild.textContent=chapters[i];bridge.lastElementChild.textContent=chapters[i+1];
  }
  bridge.style.opacity=gate(.1,.29,.72,.92,p);
  bridge.style.setProperty('--cross',p*100+'%');
  skyLayer.style.transform=calm?'none':'scale('+(1+.064*cam.depth)+') rotate('+(cam.depth*1.02)+'deg)';
  skyLayer.style.opacity=1-.48*cam.speed;
  acts.forEach((el,j)=>{
    const dist=Math.abs(j-i-p),on=calm||dist<.305;
    if(!on&&el.style.visibility==='hidden')return;
    el.style.visibility=on?'visible':'hidden';
    const readable=calm||dist<.19;
    el.inert=!readable;
    if(readable)el.removeAttribute('aria-hidden');else el.setAttribute('aria-hidden','true');
    if(!on){el.style.opacity=0;return}
    const offset=-clampY(j);
    const outgoing=j===i;
    el.style.transform=calm?'none':cssPlane(outgoing?cam.previous:cam.next,offset);
    el.style.opacity=calm?1:1-ramp(.058,outgoing?.241:.281,dist);
    blocks[j].forEach((block,n)=>{
      const k=calm?0:ramp(.015+n*.012,.29,dist);
      block.style.translate='0 '+(k*(outgoing?-1:1)*Math.min(58,H*.074))+'px';
    });
    const next=el.querySelector('.descend');
    if(next)next.style.visibility=rest>.2?'visible':'hidden';
  });
}
function draw(){
  if(arrival?.returning){arrival.paint(clock);dirty=false;return}
  const [stage,p]=progress();
  const A=passageFrame(stage,p,clock);A.cam=camera(A);
  if(prevScroll!==playhead){positionActs(A);prevScroll=playhead}
  if(arrival){
    if(arrival.paint(clock)){dirty=false;return}
    arrival=null;
  }
  if(stage===0&&p<.31){
    const pose=boatPose(clock,p);
    paperHit.style.transform='translate('+(pose.x-boatX)+'px,'+(pose.y-boatY)+'px) scale('+pose.k+')';
  }
  paintScene(A);dirty=false;
}
function paintScene(A,separateBoat=false){
  const {p,stage}=A;
  g.clearRect(0,0,W,H);
  if(!separateBoat)atmosphere(clock);
  flight(A,false);
  if(stage===0&&p<.42){g.save();mount(A.cam.previous);ocean(clock,p,separateBoat);g.restore()}
  paintStory(A,separateBoat);
  crossing(A);flight(A,true);
}
// Keep the existing pace for the "向下探索" shortcut.
function passageTravel(u,first){
  if(!first)return u+.035*sin(TAU*u);
  const f=(u-.17)/.155;
  if(f<0){const q=u/.17;return leafStart*(q+.085*sin(PI*q))}
  if(f>4){const q=(u-.79)/.21;return mix(leafEnd,1,q-.13*sin(PI*q))}
  const i=Math.floor(f),local=f-i;
  return leafRaw(i+local-.089*sin(TAU*local));
}
function tick(now){
  run=0;
  const direct=!!(tour||glide||paused||motionPref.matches||found.open||!last);
  if(tour)advanceTour(now);
  if(glide){
    const v=clamp((now-glide.start)/glide.duration),way=glide.slow?passageTravel(v,glide.first):.5-.5*cos(PI*v);
    scrollTo(0,mix(glide.from,glide.to,way));dirty=true;
    if(v>=1){const end=glide.end;glide=null;end()}
  }
  // Smooth wheel notches in the renderer without intercepting native scroll.
  // A large jump, the pause button or a programmatic move snaps to its target.
  const gap=scrollY-playhead;
  playhead=direct||abs(gap)<.3||abs(gap)>H*1.65?scrollY:
    playhead+gap*(1-exp(-Math.max(1,Math.min(60,now-last))/67));
  if(!paused&&!found.open){
    clock+=last?Math.min(.067,(now-last)/1000):0;
    mx+=(aimX-mx)*.08;my+=(aimY-my)*.08;
  }
  if(dirty||(!paused&&!found.open)){last=now;draw()}
  if((glide||(!paused&&!found.open))&&!document.hidden)wake();
}
function wake(){if(!run&&!session.signal.aborted)run=requestAnimationFrame(tick)}
function requestDraw(){dirty=true;wake()}
const tourButton=$('#tour');
function setTour(value){
  tour=value;
  const caption=value?'停止漫游':'自动漫游';
  tourButton.title=caption;tourButton.setAttribute('aria-label',caption);
  tourButton.setAttribute('aria-pressed',String(!!value));
  tourButton.innerHTML=icon(value?'pause':'play')+'<span>'+caption+'</span>';
}
setTour(null);
tourButton.addEventListener('click',()=>{
  if(tour){setTour(null);return}
  if(motionPref.matches)return;
  if(paused)toggleMotion(false);
  glide=null;scrollTo(0,0);
  setTour({chapter:0,elapsed:0,previous:performance.now(),featured:-1});
  requestDraw();
});
// Autoplay alone holds each spread flat. Turning a sheet, approaching the
// book and leaving for the atlas have their own times, outside the reading time.
const bookTour=(()=>{
  const enter=2250,turn=1120,exit=2750;
  let elapsed=enter;
  const pages=folios.map(({rows},index)=>{
    const start=elapsed;
    const hold=rows.length>2?5000:4000;
    elapsed+=hold;
    const end=elapsed;
    if(index<folios.length-1)elapsed+=turn;
    return {index,start,end};
  });
  const duration=elapsed+exit;
  function travel(ms){
    if(ms<enter){
      const q=clamp(ms/enter);
      return leafStart*(q+q*q*(1-q));
    }
    for(const {index,start,end} of pages){
      if(ms<start)return leafRaw(index-(start-ms)/turn);
      if(ms<end)return leafRaw(index);
    }
    const q=clamp((ms-elapsed)/exit);
    return mix(leafEnd,1,q*q*(2-q));
  }
  return {duration,travel};
})();
function advanceTour(now){
  const a=tour;
  a.elapsed+=Math.max(0,Math.min(110,now-a.previous));a.previous=now;
  const i=a.chapter;
  const hold=[1420,3100,3350,3200,7800][i],duration=[bookTour.duration,5400,5720,5400,5460][i];
  if(i===4){
    const feature=a.elapsed>=4790?5:a.elapsed>=1720?4:-1;
    if(feature!==a.featured&&feature>=0){a.featured=feature;all('.projects button')[feature].click()}
  }
  const u=clamp((a.elapsed-hold)/duration);
  const travel=i===0?bookTour.travel(a.elapsed-hold):passageTravel(u,false);
  const readExtra=ramp(hold*.16,hold*.8,a.elapsed);
  scrollTo(0,mix(mix(stops[i],ends[i],readExtra),stops[i+1],travel));
  if(u>=1){
    if(i===4){setTour(null);return}
    a.chapter++;a.elapsed=0;
  }
}
function cancelGlide(e){
  if(e?.type==='keydown'&&e.defaultPrevented)return;
  if(e?.target instanceof Element&&e.target.closest('#tour')&&
    (e.type==='pointerdown'||e.type==='touchstart'||(e.type==='keydown'&&['Enter',' '].includes(e.key))))return;
  glide=null;if(tour)setTour(null);
}
// Only a deliberate link activation starts a glide. Wheel, touch and the
// scroll bar always control the document directly, even mid-transition.
function navigate(target,slow=false){
  const from=playhead,to=stops[target],dist=abs(from-to)/H;
  const id=tracks[target].id;
  cancelGlide();
  const end=()=>{
    if(shore)shore.chapter(id);
    else history.replaceState(null,'','#'+id);
    requestDraw();
  };
  if(paused||motionPref.matches||dist<.04){scrollTo(0,to);end();return}
  const first=target===1&&from<stops[1]*.1;
  const duration=slow?(first?10600:Math.max(990,4160*clamp(dist/1.63))):Math.min(2350,880+dist*330);
  glide={from,to,slow,first,start:performance.now(),duration,end};
  wake();
}
all('a[href^="#"]').forEach(link=>{
  const target=tracks.findIndex(el=>el.id===link.hash.slice(1));
  if(target<0)return;
  link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();navigate(target,link.classList.contains('descend'));
  });
});
for(const evt of ['wheel','pointerdown','touchstart','popstate','hashchange','keydown'])listen(window,evt,cancelGlide,{passive:true});
listen(document,'visibilitychange',()=>{last=performance.now();if(tour)tour.previous=last;if(!document.hidden)requestDraw()});
listen(window,'pointermove',e=>{if(e.pointerType!=='mouse')return;aimX=e.clientX/W*2-1;aimY=e.clientY/H*2-1},{passive:true});
listen(window,'scroll',requestDraw,{passive:true});
listen(window,'click',requestDraw);
found.addEventListener('close',requestDraw);
function syncPreference(){
  cancelGlide();
  document.documentElement.classList.toggle('reduce',motionPref.matches);
  measure();prevScroll=-1;requestDraw();
}
listen(motionPref,'change',syncPreference);
listen(window,'resize',()=>{
  cancelGlide();clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{if(W!==innerWidth||H!==innerHeight)rebuild();else measure();prevScroll=-1;requestDraw()},100);
});
document.documentElement.classList.toggle('reduce',motionPref.matches);
makePaper();seedForms();rebuild();
if(arrival)clock=arrival.start;
if(shore?.entry){
  const index=tracks.findIndex(el=>el.id===shore.entry);
  const to=shore.entry==='book'?leafPosition(0):stops[index];
  scrollTo(0,to||0);
  playhead=scrollY;
}
draw();wake();
shore?.ready();
const layoutChanges=new ResizeObserver(()=>{measure();prevScroll=-1;requestDraw()});
acts.forEach(el=>layoutChanges.observe(el));
document.fonts.ready.then(()=>{if(!session.signal.aborted){mark();measure();prevScroll=-1;requestDraw()}});
function stopStory(){
  session.abort();layoutChanges.disconnect();
  cancelAnimationFrame(run);clearTimeout(resizeTimer);
  arrival=null;
  document.documentElement.style.removeProperty('--at-rest');
  document.documentElement.classList.remove('still','reduce');
}

})();