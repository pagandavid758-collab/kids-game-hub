(() => {
'use strict';
const levels = [
 ['clownfish', '小丑鱼', 2, '先找橙色鱼身上的白条纹。'],
 ['blue-tang', '蓝吊鱼', 2, '先找亮黄色的尾巴。'],
 ['butterflyfish', '丝蝴蝶鱼', 3, '找找眼睛上那道黑带和身上的斜纹。'],
 ['seahorse', '海马', 3, '卷成一圈的尾巴最容易认。'],
 ['lionfish', '狮子鱼', 4, '先找展开的扇形胸鳍。'],
 ['pufferfish', '刺鲀', 4, '从圆鼓鼓的轮廓和一圈尖刺拼起。'],
 ['moorish-idol', '角镰鱼', 5, '先找背上那根长长的白色鳍条。'],
 ['betta', '暹罗斗鱼', 5, '找找像裙摆一样散开的彩色尾鳍。'],
 ['koi', '锦鲤', 6, '沿着白色鱼身上的红斑慢慢拼。'],
 ['arowana', '银龙鱼', 6, '先找嘴边的两根须，再沿着银色鱼鳞拼。']
].map(([id,name,n,clue])=>({id,name,n,clue,src:'./art/'+id+'.svg'}));
const tiers=['入门','轻松','进阶','挑战','大师'];
const originalKey='fish-world-10-v1';
const quick=new URLSearchParams(location.search).get('easy')==='1';
if(quick)for(const l of levels)l.n=2;
const key=originalKey+(quick?'-easy':'');
const by = id=>document.getElementById(id);
const board=by('board'), result=by('result'), status=by('status'), hint=by('hint');
const sorted=n=>Array.from({length:n*n},(_,i)=>i);
const solved=a=>a.every((x,i)=>x===i);
const valid=(a,n)=>Array.isArray(a)&&a.length===n*n&&a.every(x=>Number.isInteger(x)&&x>=0&&x<n*n)&&new Set(a).size===n*n;
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
const wins=new Set(Array.isArray(saved.done)?saved.done.filter(i=>Number.isInteger(i)&&i>=0&&i<levels.length):[]);
let current=Number.isInteger(saved.level)&&levels[saved.level]?saved.level:0;
let order=[], moves=0, picked=null, dragged=null, ticket=0, timer=null, done=false;
const runs=Object.create(null);
if (saved.runs && typeof saved.runs==='object') for(let i=0;i<levels.length;i++){
 const s=saved.runs[i];if(s&&valid(s.order,levels[i].n)&&!solved(s.order)&&Number.isSafeInteger(s.moves)&&s.moves>=0)runs[i]=s;
}
function save(){
 if(!done)runs[current]={order:order.slice(),moves};else delete runs[current];
 try{localStorage.setItem(key,JSON.stringify({level:current,done:[...wins],runs}));}catch{}
}
function shuffle(n){
 const a=sorted(n), min=Math.max(3,Math.ceil(a.length*.68));
 do{ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} }
 while(a.filter((x,i)=>x!==i).length<min);return a;
}
function updateCards(){
 by('progress').textContent=wins.size+' / '+levels.length;
 for(const b of document.querySelectorAll('.card')){
  const i=Number(b.dataset.level);b.setAttribute('aria-current',String(i===current));
  b.querySelector('em').textContent=wins.has(i)?'✓':'';
  b.setAttribute('aria-label',levels[i].name+(wins.has(i)?'，已完成':''));
 }
}
for(let t=0;t<tiers.length;t++){
 const section=document.createElement('section');section.className='tier';
 const h=document.createElement('h3');h.textContent=tiers[t];
 const s=document.createElement('span');s.textContent=quick?'2 × 2 · 4 块':(t+2)+' × '+(t+2)+' · '+((t+2)**2)+' 块';h.appendChild(s);
 const cards=document.createElement('div');cards.className='cards';
 for(let i=t*2;i<t*2+2;i++){
  const b=document.createElement('button');b.type='button';b.className='card';b.dataset.level=i;
  const img=document.createElement('img');img.loading='lazy';img.alt='';img.src=levels[i].src;img.width=48;img.height=48;
  const label=document.createElement('span');label.textContent=levels[i].name;
  const check=document.createElement('em');check.setAttribute('aria-hidden','true');
  b.append(img,label,check);b.addEventListener('click',()=>{load(i);by('name').scrollIntoView({block:'start'});});cards.appendChild(b);
 }
 section.append(h,cards);by('levels').appendChild(section);
}
function showHint(show){
 by('reference').hidden=!show;hint.setAttribute('aria-expanded',String(show));
 hint.textContent=show?'收起原图':'看原图';
 if(show){const level=levels[current];by('hintImage').src=level.src;by('hintImage').alt=level.name+'拼图原图';}
}
function paint(){
 const {n,src}=levels[current];
 Array.from(board.children).forEach((b,i)=>{
  const p=order[i];b.style.backgroundImage='url("'+src+'")';b.style.backgroundSize=(n*100)+'% '+(n*100)+'%';
  b.style.backgroundPosition=(p%n)/(n-1)*100+'% '+Math.floor(p/n)/(n-1)*100+'%';
  b.toggleAttribute('data-selected',picked===i);b.setAttribute('aria-pressed',String(picked===i));
  b.disabled=done;
 });by('moves').textContent=moves;board.classList.toggle('won',done);
}
function load(i,fresh=false){
 clearTimeout(timer);ticket++;current=i;picked=null;dragged=null;done=false;
 const {name,n,clue}=levels[i];const run=fresh?null:runs[i];
 order=run?run.order.slice():shuffle(n);moves=run?run.moves:0;
 by('name').textContent=name;by('badge').textContent='第 '+(i+1)+' / 10 关 · '+tiers[n-2]+' · '+n*n+' 块';
 by('name').setAttribute('tabindex','-1');
 result.hidden=true;showHint(false);status.textContent=clue;
 board.style.setProperty('--n',n);board.setAttribute('aria-label',name+'，'+n+'行'+n+'列');board.textContent='';
 for(let j=0;j<n*n;j++){
  const b=document.createElement('button');b.className='tile';b.type='button';b.dataset.index=j;b.draggable=true;
  b.setAttribute('aria-label','第 '+(Math.floor(j/n)+1)+' 行第 '+(j%n+1)+' 列');
  board.appendChild(b);
 }
 paint();updateCards();save();
}
function swap(a,b){
 if(done||a===b)return;
 const t=order[a];order[a]=order[b];order[b]=t;picked=null;moves++;
 if(solved(order)){
  done=true;wins.add(current);result.hidden=false;updateCards();
  const final=wins.size===levels.length;
  by('resultTitle').textContent=final?'十种鱼都集齐了！':'拼好了！';
  by('next').textContent=final?'回到第一关':'下一张';
  status.textContent=final?'十张图全部完成。':'马上进入下一张。';
  if(!final){const ver=ticket;timer=setTimeout(()=>{if(ver===ticket)advance();},1800);}
 } else status.textContent=levels[current].clue;
 window.GameSound?.play(done?'won':'star');
 paint();save();
}
function advance(){
 if(!done)return;
 if(wins.size===levels.length){load(0,true);return;}
 for(let j=1;j<=levels.length;j++){const i=(current+j)%levels.length;if(!wins.has(i)){load(i);return;}}
}
function indexFrom(target){const b=target.closest('.tile');return b&&board.contains(b)?Number(b.dataset.index):null;}
board.addEventListener('click',e=>{
 const i=indexFrom(e.target);if(i===null||done)return;
 if(picked===null||picked===i){picked=picked===i?null:i;window.GameSound?.play(picked===null?'button':'pop');paint();status.textContent=picked===null?levels[current].clue:'再点一块，交换它们的位置。';return;}swap(picked,i);
});
board.addEventListener('dragstart',e=>{const i=indexFrom(e.target);if(i===null||done){e.preventDefault();return;}dragged=i;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(i));});
board.addEventListener('dragover',e=>{if(dragged!==null){e.preventDefault();e.dataTransfer.dropEffect='move';}});
board.addEventListener('drop',e=>{if(dragged===null)return;e.preventDefault();const dest=indexFrom(e.target), from=dragged;dragged=null;if(dest!==null)swap(from,dest);});
board.addEventListener('dragend',()=>{dragged=null;});
hint.addEventListener('click',()=>showHint(by('reference').hidden));
by('restart').addEventListener('click',()=>load(current,true));
by('next').addEventListener('click',advance);
by('albumJump').addEventListener('click',()=>{by('catalog').focus({preventScroll:true});by('catalog').scrollIntoView({block:'start'});});
const choice=by('simple');
choice.textContent=quick?'标准难度':'玩 4 块';
choice.onclick=()=>location.href='./index.html?'+(quick?'':'easy=1&')+'level='+current;
let level=new URLSearchParams(location.search).get('level');
if(level!==null&&levels[Number(level)]){
 current=Number(level);
 try{history.replaceState(null,'',location.pathname+(quick?'?easy=1':''))}catch{}
}
if(quick)document.querySelector('.subtitle').textContent='轻松模式，每张只拼 4 块。';
load(current);
})();
