(() => {
'use strict';
const levels = [["sunflower", "向日葵", 2, 2, "蜜蜂在左上角，沿着金黄的花瓣把笑脸拼起来。"], ["lotus", "荷花", 2, 2, "粉色荷花在中间，两条小鱼在下方。"], ["strawberry", "草莓", 3, 2, "先拼红草莓的绿帽子，找到左下角的白花。"], ["cactus", "仙人球", 3, 2, "把头顶的粉花拼好，再找橙色花盆上的三角花纹。"], ["ginkgo", "银杏", 3, 3, "先找左上角的小鸟，顺着叶脉拼出金黄的小扇子。"], ["maple", "枫叶", 3, 3, "山顶有白雪，红枫叶的尖尖朝左上方。"], ["dandelion", "蒲公英", 4, 3, "把白绒球拼圆，找找飞向右上角的小种子。"], ["lavender", "薰衣草", 4, 3, "红屋顶在右边，沿着金色小路拼出两侧的紫花田。"], ["bamboo", "竹子", 4, 3, "先找大熊猫，再把竹竿上的黄色竹节对齐。"], ["wheat", "小麦", 4, 3, "风车在右上角，顺着金色麦穗往下找绿色长叶。"]].map(([id,name,cols,rows,clue],i)=>({id,name,cols,rows,clue,tier:Math.floor(i/2),count:cols*rows,src:"./art/"+id+".svg"}));
const tiers=['入门','轻松','进阶','挑战','大师'];
const originalKey='nature-puzzle-plants-v1';
const quick = location.search.includes('easy=1');
if(quick)for(const level of levels)Object.assign(level,{cols:2,rows:2,count:4});
const key='illustrated-v3-'+originalKey+(quick?'-easy':'');
const by = id=>document.getElementById(id);
const board=by('board'), result=by('result'), status=by('status'), hint=by('hint');
const sorted=count=>Array.from({length:count},(_,i)=>i);
const solved=a=>a.every((x,i)=>x===i);
const valid=(a,count)=>Array.isArray(a)&&a.length===count&&a.every(x=>Number.isInteger(x)&&x>=0&&x<count)&&new Set(a).size===count;
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
const wins=new Set(Array.isArray(saved.done)?saved.done.filter(i=>Number.isInteger(i)&&i>=0&&i<levels.length):[]);
let current=Number.isInteger(saved.level)&&levels[saved.level]?saved.level:0;
let order=[], moves=0, picked=null, dragged=null, ticket=0, timer=null, done=false;
const runs=Object.create(null);
if (saved.runs && typeof saved.runs==='object') for(let i=0;i<levels.length;i++){
 const s=saved.runs[i];if(s&&valid(s.order,levels[i].count)&&!solved(s.order)&&Number.isSafeInteger(s.moves)&&s.moves>=0)runs[i]=s;
}
function save(){
 if(!done)runs[current]={order:order.slice(),moves};else delete runs[current];
 try{localStorage.setItem(key,JSON.stringify({level:current,done:[...wins],runs}));}catch{}
}
function shuffle(count){
 const a=sorted(count), min=Math.max(3,Math.ceil(a.length*.68));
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
 const s=document.createElement('span');s.textContent=levels[t*2].rows+' × '+levels[t*2].cols+' · '+levels[t*2].count+' 块';h.appendChild(s);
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
 const {cols,rows,src}=levels[current];
 Array.from(board.children).forEach((b,i)=>{
  const p=order[i];b.style.backgroundImage='url("'+src+'")';b.style.backgroundSize=(cols*100)+'% '+(rows*100)+'%';
  b.style.backgroundPosition=(p%cols)/(cols-1)*100+'% '+Math.floor(p/cols)/(rows-1)*100+'%';
  b.toggleAttribute('data-selected',picked===i);b.setAttribute('aria-pressed',String(picked===i));
  b.disabled=done;
  b.classList.toggle('inplace',p===i&&!done);
  b.setAttribute('aria-label','第 '+(Math.floor(i/cols)+1)+' 行第 '+(i%cols+1)+' 列'+(p===i?'，拼对了':''));
 });by('moves').textContent=moves;board.classList.toggle('won',done);
}
function load(i,fresh=false){
 clearTimeout(timer);ticket++;current=i;picked=null;dragged=null;done=false;
 const {name,cols,rows,count,tier,clue}=levels[i];const run=fresh?null:runs[i];
 order=run?run.order.slice():shuffle(count);moves=run?run.moves:0;
 by('name').textContent=name;by('badge').textContent='第 '+(i+1)+' / 10 关 · '+tiers[tier]+' · '+count+' 块';
 by('name').setAttribute('tabindex','-1');
 result.hidden=true;showHint(false);status.textContent=clue;
 board.style.setProperty('--photo-aspect','4 / 3');board.style.setProperty('--cols',cols);board.style.setProperty('--rows',rows);board.setAttribute('aria-label',name+'，'+rows+'行'+cols+'列');board.textContent='';
 for(let j=0;j<count;j++){
  const b=document.createElement('button');b.className='tile';b.type='button';b.dataset.index=j;b.draggable=true;
  b.setAttribute('aria-label','第 '+(Math.floor(j/cols)+1)+' 行第 '+(j%cols+1)+' 列');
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
  by('resultTitle').textContent=final?'十张植物插画都拼好了！':'拼好了！';
  by('next').textContent=final?'回到第一关':'下一张';
  status.textContent=final?'十张图全部完成。':'马上进入下一张。';
  if(!final){const ver=ticket;timer=setTimeout(()=>{if(ver===ticket)advance();},3000);}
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
const easy=by('simple');
easy.textContent=quick?'标准难度':'玩 4 块';
easy.onclick=()=>{location.href='./index.html?'+(quick?'':'easy=1&')+'level='+current};
let requested=new URLSearchParams(location.search).get('level');
if(requested!==null&&levels[Number(requested)]){
 current=Number(requested);
 try{history.replaceState(null,'',location.pathname+(quick?'?easy=1':''))}catch{}
}
load(current);
})();

/* Game room: iPad focus mode and local game links. */
(() => {
 if(typeof window==='undefined') return;
 const toggle=document.getElementById('game-focus-toggle');
 if(!toggle) return;
 const panel=toggle.closest('[data-game-panel]');
 const surface=panel.querySelector('[data-game-surface]');
 const slot=surface.parentElement;
 const board=panel.querySelector('#board');
 const root=document.documentElement;
 const blocked=[];
 let active=false,nativeWasOn=false,wantsNative=false,scrollX=0,scrollY=0;
 const nativeElement=()=>document.fullscreenElement;
 function fit(){
   if(!active||!slot.clientWidth||!slot.clientHeight)return;
   const parts=board ? getComputedStyle(board).aspectRatio.split('/').map(Number) : [640,390];
   const ratio=parts[0]/(parts[1]||1)||4/3;
   const width=Math.floor(Math.min(slot.clientWidth,slot.clientHeight*ratio));
   if(width>0)surface.style.setProperty('--fit-width',width+'px');
 }
 if(window.ResizeObserver)new ResizeObserver(fit).observe(slot);
 if(board&&window.MutationObserver)new MutationObserver(fit).observe(board,{attributes:true,attributeFilter:['style']});
 window.addEventListener('resize',fit);
 function markSiblings(){
   for(let own=panel;own.parentElement&&own!==document.body;own=own.parentElement){
     for(const other of own.parentElement.children){
       if(other===own||other.hasAttribute('inert')||other.matches('script,style,link'))continue;
       other.setAttribute('inert','');blocked.push(other);
     }
   }
 }
 function restore(){
   if(!active)return;
   active=false;nativeWasOn=false;wantsNative=false;
   panel.classList.remove('game-focus');root.classList.remove('game-focus-open');
   surface.style.removeProperty('--fit-width');
   for(const other of blocked.splice(0))other.removeAttribute('inert');
   toggle.setAttribute('aria-pressed','false');
   toggle.querySelector('span').textContent='全屏';
   toggle.focus({preventScroll:true});
   window.scrollTo(scrollX,scrollY);
 }
 function enter(){
   scrollX=window.scrollX;scrollY=window.scrollY;
   active=true;panel.classList.add('game-focus');root.classList.add('game-focus-open');
   markSiblings();
   toggle.setAttribute('aria-pressed','true');
   toggle.querySelector('span').textContent='退出全屏';
   fit();
   if(document.fullscreenEnabled&&panel.requestFullscreen){
     wantsNative=true;
     try{Promise.resolve(panel.requestFullscreen()).catch(()=>{}).finally(()=>{
       wantsNative=false;
       if(!active&&nativeElement()===panel)document.exitFullscreen().catch(()=>{});
     });}catch(_){wantsNative=false;}
   }
 }
 function exit(){
   if(nativeElement()===panel){document.exitFullscreen().then(restore,restore);}
   else restore();
 }
 document.addEventListener('fullscreenchange',()=>{
   if(nativeElement()===panel){if(!active){document.exitFullscreen().catch(()=>{});return;} nativeWasOn=true;fit();}
   else if(active&&nativeWasOn)restore();
 });
 document.addEventListener('keydown',event=>{
   if(active&&!nativeElement()&&!wantsNative&&event.key==='Escape'){event.preventDefault();exit();}
 });
 toggle.addEventListener('click',()=>active?exit():enter());

})();
