(() => {
"use strict";
const fish=[{id:"school",name:"晨光鱼群",en:"DAWN AT THE REEF",habitat:"晨光礁",fact:"天光落进浅海，三位邻居游出了珊瑚丛。把九块拼图拼起来，看看你能认出几条。",cols:3,rows:3}];
const $=id=>document.getElementById(id);
const board=$("board"), hint=$("hint"), reset=$("resetButton"), prev=$("preview"), win=$("win"), status=$("status");
const key="fish-school-dawn-v1";
const path=f=>"./art/"+f.id+".svg";
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const sequence=n=>Array.from({length:n},(_,i)=>i);
const solved=a=>a.every((p,i)=>p===i);
function shuffle(n){
  const a=sequence(n);
  for(let i=n-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(solved(a))[a[0],a[1]]=[a[1],a[0]];
  return a;
}
function load(){
  try{
    const d=JSON.parse(localStorage.getItem(key));
    if(d && Number.isInteger(d.best) && d.best>=0 && d.best<=fish.length && Number.isInteger(d.level) && d.level>=0 && d.level<fish.length && d.level<=d.best){
      const f=fish[d.level],n=f.rows*f.cols;
      if(Array.isArray(d.order)&&d.order.length===n&&new Set(d.order).size===n&&d.order.every(x=>Number.isInteger(x)&&x>=0&&x<n)&&Number.isInteger(d.moves)&&d.moves>=0)return d;
    }
  } catch {}
  return {level:0,best:0,order:shuffle(9),moves:0};
}
let game=load(), selected=-1, previewing=false, timer=0, pointer=null, drop=-1, suppress=0;
if(solved(game.order)&&game.level<fish.length-1&&game.best>game.level){
  const i=game.level+1;game={...game,level:i,order:shuffle(fish[i].cols*fish[i].rows),moves:0};
}
function save(){try{localStorage.setItem(key,JSON.stringify(game))}catch{}}
function announce(t){status.textContent=t}
function renderChips(){
  $("count").textContent=game.best?"特别关 · 已完成":"鱼群特别关 · 9 块";
  $("dots").innerHTML=sequence(9).map(()=>'<i'+(game.best?' class="filled"':'')+'></i>').join("");
}
function renderTiles(){
  const f=fish[game.level], done=solved(game.order);
  $("moves").textContent=game.moves+" 次交换";
  board.classList.toggle("solved",done);
  Array.from(board.children).forEach((t,i)=>{
    const p=game.order[i];
    t.style.backgroundPosition=(p%f.cols)/(f.cols-1)*100+"% "+Math.floor(p/f.cols)/(f.rows-1)*100+"%";
    t.classList.toggle("selected",selected===i);
    t.classList.toggle("drop",drop===i);
    t.setAttribute("aria-pressed",String(selected===i));
    t.disabled=done||previewing;
  });
  reset.lastChild.textContent=done?"再拼一次":"重新打乱";
  hint.disabled=done;
}
function setPreview(next){
  previewing=next;
  prev.hidden=!next;
  hint.setAttribute("aria-pressed",String(next));
  hint.querySelector("span").textContent=next?"返回拼图":"看原图";
  renderTiles();
}
function render(){
  const f=fish[game.level];
  $("name").textContent=f.name;$("subtitle").textContent=f.en;$("fact").textContent=f.fact;
  $("chapter").textContent="鱼群特别关 · "+f.habitat;
  $("dims").textContent=f.cols+" × "+f.rows+" 拼图";
  $("picture").src=path(f);$("picture").alt=f.name+"完整原图";
  board.style.setProperty("--cols",f.cols);board.style.setProperty("--rows",f.rows);
  board.setAttribute("aria-label",f.name+"，"+f.cols+"列"+f.rows+"行拼图");
  board.replaceChildren(...game.order.map((_,i)=>{
    const b=document.createElement("button");
    b.type="button";b.className="tile";b.dataset.pos=i;
    b.setAttribute("aria-label","第 "+(Math.floor(i/f.cols)+1)+" 行，第 "+(i%f.cols+1)+" 列");
    b.style.backgroundImage='url("'+path(f)+'")';
    b.style.backgroundSize=f.cols*100+"% "+f.rows*100+"%";
    return b;
  }));
  setPreview(false);
  renderChips();
}
function start(i){
  clearTimeout(timer);
  const f=fish[i]; game={...game,level:i,order:shuffle(f.rows*f.cols),moves:0};
  selected=-1;pointer=null;drop=-1;win.hidden=true;
  render();save();announce("九块拼图已打乱");
}
function complete(){
  game.best=Math.max(game.best,game.level+1);save();renderChips();
  win.hidden=false;$("winText").textContent=game.level===fish.length-1?"鱼群拼好啦！":"拼好啦！";
  $("winSub").textContent=game.level===fish.length-1?"你找到了珊瑚礁里的三条鱼":"下一条鱼马上游来";
  renderTiles();
  announce(game.level===fish.length-1?"晨光鱼群拼好了":"拼好啦，自动进入下一关");
  if(game.level<fish.length-1){
    const next=game.level+1, hadFocus=document.activeElement===document.body||board.contains(document.activeElement);
    timer=setTimeout(()=>{start(next);if(hadFocus)board.firstElementChild?.focus({preventScroll:true})},1100);
  }
}
function swap(a,b){
  if(a===b||previewing||solved(game.order))return;
  [game.order[a],game.order[b]]=[game.order[b],game.order[a]];
  selected=-1;drop=-1;game.moves++;
  renderTiles();
  const done=solved(game.order);
  window.GameSound?.play(done?'won':'star');
  if(done)complete();else{save();announce("已交换，累计 "+game.moves+" 次")}
}
function tap(i){
  if(solved(game.order)||previewing)return;
  if(selected===i){selected=-1;window.GameSound?.play('button');renderTiles();announce("已取消选择");return}
  if(selected<0){selected=i;window.GameSound?.play('pop');renderTiles();announce("已选中一块，请点另一块");return}
  swap(selected,i);
}
function tileAt(x,y){
  const e=document.elementFromPoint(x,y)?.closest(".tile");
  return e&&board.contains(e)?Number(e.dataset.pos):-1;
}
board.addEventListener("click",e=>{
  const t=e.target.closest(".tile");if(!t)return;
  if(e.detail>0&&performance.now()<suppress)return;
  tap(Number(t.dataset.pos));
});
board.addEventListener("pointerdown",e=>{
  const t=e.target.closest(".tile");
  if(!t||e.button!==0||solved(game.order)||previewing||pointer)return;
  suppress=0;
  pointer={id:e.pointerId,from:Number(t.dataset.pos),x:e.clientX,y:e.clientY,drag:false};
});
window.addEventListener("pointermove",e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>10)pointer.drag=true;
  if(pointer.drag){let d=tileAt(e.clientX,e.clientY);if(d!==drop){drop=d;renderTiles()}}
});
window.addEventListener("pointerup",e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  const p=pointer;pointer=null;drop=-1;
  if(p.drag){suppress=performance.now()+180;const t=tileAt(e.clientX,e.clientY);if(t!==-1&&t!==p.from)swap(p.from,t);else renderTiles()}
});
window.addEventListener("pointercancel",e=>{if(pointer?.id===e.pointerId){pointer=null;drop=-1;renderTiles()}});
hint.addEventListener("click",()=>setPreview(!previewing));
reset.addEventListener("click",()=>start(game.level));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&previewing)setPreview(false)});
render();if(solved(game.order)&&game.level===fish.length-1)complete();save();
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
