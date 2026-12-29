(() => {
'use strict';
const W='http://www.w3.org/2000/svg';
const key='fish-color-room-v1';
const colors=[
 ['orange','橙色','#ff9f58','●'],['red','红色','#ef6563','♥'],['yellow','黄色','#ffd45c','★'],['green','绿色','#75c96c','◆'],['mint','薄荷色','#63d6bf','✿'],
 ['blue','蓝色','#70b6ee','≈'],['purple','紫色','#b8a0ed','✦'],['pink','粉色','#f58eb6','●'],['brown','棕色','#ba8c71','◆'],['erase','橡皮擦','#fffdfa','↶']
];
const palette=new Map(colors.map(c=>[c[0],c]));
const P=(id,name,d)=>['path',id,name,{d}];
const E=(id,name,cx,cy,rx,ry)=>['ellipse',id,name,{cx,cy,rx,ry}];
const fish=[
 {id:'clown',title:'小丑鱼', accent:'#ffad68',badge:'orange',shapes:[
  P('tail','大尾巴','M459 177 Q509 141 561 132 Q592 185 561 239 Q513 231 457 202Z'),
  P('top','背鳍','M235 139 Q263 93 308 95 Q371 98 427 139 L382 157Z'),
  P('lower','肚子下面的鳍','M271 241 Q291 304 350 303 Q381 290 397 245Z'),
  P('rear','尾巴前的鱼身','M388 134 Q431 137 466 164 Q491 179 497 190 Q493 208 461 226 Q429 245 377 251 Q354 227 355 184 Q355 148 388 134Z'),
  P('mid','圆圆的鱼身','M253 131 Q328 111 395 133 Q374 157 372 185 Q370 224 394 251 Q329 271 258 256Z'),
  P('face','鱼脸','M277 123 Q254 154 260 191 Q261 226 287 263 Q226 264 153 238 Q113 220 109 193 Q110 157 162 139 Q210 121 277 123Z'),
  P('stripe1','第一道条纹','M233 123 Q215 156 222 191 Q224 228 250 260 L287 263 Q260 227 260 191 Q255 155 277 123Z'),
  P('stripe2','第二道条纹','M353 123 Q333 154 333 189 Q332 227 358 259 L394 251 Q369 221 372 184 Q372 155 395 133Z'),
  P('flipper','小胸鳍','M283 202 Q321 190 349 221 Q331 254 298 239Z')
 ], eyes:[[158,177,16]], details:['M113 206 q15 9 33 1','M306 213 q17 3 25 12','M530 157 q12 19 11 34']},
 {id:'tang',title:'蓝吊鱼',accent:'#83c7ff',badge:'blue',shapes:[
  P('tail','三角形尾巴','M471 177 Q518 153 560 129 Q582 182 559 241 Q513 214 470 205Z'),
  P('top','背上的长鱼鳍','M206 141 Q297 83 383 98 Q438 112 478 161 L415 147Z'),
  P('lower','肚子下面的鳍','M232 243 Q289 290 380 294 Q439 282 464 226Z'),
  P('body','大鱼身','M97 187 Q138 139 218 116 Q290 96 373 113 Q449 130 485 173 Q519 190 491 211 Q443 260 363 272 Q275 287 199 263 Q135 245 104 218 Q88 208 97 187Z'),
  P('belly','鱼肚子','M116 226 Q180 240 252 229 Q348 220 414 205 Q465 192 491 211 Q443 259 363 272 Q275 287 199 263 Q147 249 116 226Z'),
  P('pattern','鱼背上的弯纹','M189 147 Q265 107 364 124 Q446 139 477 174 L490 192 Q458 186 420 168 Q374 146 324 151 Q273 155 258 181 Q249 199 282 215 Q215 209 218 184 Q220 162 250 149 Q216 146 188 158Z'),
  P('flipper','小鱼鳍','M183 188 Q214 184 257 221 Q247 245 225 241 Q205 231 183 188Z')
 ],eyes:[[137,182,15]],details:['M99 215 q14 3 27 -3','M211 207 q14 6 27 18','M530 171 l29 -15','M532 210 l24 11']},
 {id:'puffer',title:'河豚',accent:'#ffe075',badge:'yellow',shapes:[
  P('tail','小尾巴','M437 175 Q489 139 524 148 Q557 184 522 230 Q489 229 437 204Z'),
  P('top','背上的小鳍','M303 113 Q339 68 381 96 Q400 110 399 133 Z'),
  P('body','圆滚滚的鱼身','M145 192 Q134 126 205 98 Q252 78 316 88 Q406 99 448 153 Q485 201 447 251 Q402 306 311 310 Q213 318 164 269 Q135 236 145 192Z'),
  P('belly','鼓起来的鱼肚子','M148 222 Q190 248 260 244 Q331 246 397 210 Q424 195 459 195 Q474 224 447 251 Q402 306 311 310 Q213 318 164 269 Q151 253 148 222Z'),
  P('mouth','嘟嘟嘴','M122 218 Q135 198 154 205 Q175 214 166 231 Q157 247 139 242 Q121 239 122 218Z'),
  P('flipper','圆圆的小鱼鳍','M306 192 Q355 166 400 193 Q380 233 321 231Z'),
  E('spot1','鱼头上的大圆点',234,119,22,15),E('spot2','鱼背上的大圆点',290,145,21,15),E('spot3','鱼背靠尾巴的圆点',396,146,22,14)
 ],eyes:[[196,181,19]],details:['M136 226 q12 -7 20 -1','M329 208 q23 -8 48 -12','M218 272 q52 23 119 14']},
 {id:'ray',title:'魔鬼鱼',accent:'#cbb4ff',badge:'purple',shapes:[
  P('tail','长尾巴','M306 238 Q305 299 372 327 Q402 339 433 333 Q450 330 451 341 Q449 352 430 354 Q351 358 308 317 Q280 290 283 246Z'),
  P('left','左边的大翅膀','M296 125 Q238 125 192 146 Q136 174 63 167 Q48 163 57 181 Q93 224 149 254 Q205 280 275 252 Q306 234 310 206Z'),
  P('right','右边的大翅膀','M343 124 Q392 120 446 143 Q500 169 570 166 Q593 159 580 180 Q549 223 492 251 Q440 279 367 248 Q336 237 329 208Z'),
  P('back','中间的鱼身','M234 170 Q250 133 285 124 Q316 112 350 124 Q388 132 405 169 Q417 210 381 234 Q345 270 317 267 Q270 262 240 228 Q222 203 234 170Z'),
  P('face','鱼脸','M249 159 Q270 133 316 129 Q367 130 392 162 Q375 194 320 200 Q263 195 249 159Z'),
  P('fin1','嘴旁左边的小鳍','M259 156 Q239 152 230 132 Q222 115 234 111 Q249 107 256 125 Q266 138 274 142Z'),
  P('fin2','嘴旁右边的小鳍','M382 151 Q401 151 412 131 Q420 114 408 109 Q394 106 386 125 Q376 138 369 143Z')
 ],eyes:[[276,158,12],[366,158,12]],details:['M297 166 q22 16 46 0','M81 185 q69 32 141 21','M554 186 q-58 32 -134 20','M273 223 q37 26 83 2']}
];
const by=id=>document.getElementById(id);
const store={open:fish[0].id,paint:{}};
try{
 const saved=JSON.parse(localStorage.getItem(key)||'null');
 if(saved&&fish.some(p=>p.id===saved.open))store.open=saved.open;
 if(saved&&saved.paint) for(const f of fish){
   const a=saved.paint[f.id];if(!a||typeof a!=='object')continue;
   const clean={};for(const [,id] of f.shapes)if(a[id]!=='erase'&&palette.has(a[id]))clean[id]=a[id];
   store.paint[f.id]=clean;
 }
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(store));}catch{}}
const stacks=Object.fromEntries(fish.map(f=>[f.id,[]]));
let selected='orange',parts={},board;
const here=()=>fish.find(x=>x.id===store.open);
function svg(tag,attrs={}){
 const n=document.createElementNS(W,tag);
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 return n;
}
function append(g,tag,attrs){const n=svg(tag,attrs);g.appendChild(n);return n;}
function shape(g,d,fill,stroke='none',w=3){return append(g,'path',{d,fill,stroke,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});}
function eye(g,x,y,r){
 append(g,'circle',{cx:x,cy:y,r,fill:'#fffef9',stroke:'#284956','stroke-width':3});
 append(g,'circle',{cx:x+0.6,cy:y+0.8,r:r*.58,fill:'#234956'});
 append(g,'circle',{cx:x-r*.20,cy:y-r*.25,r:r*.19,fill:'#fffef9'});
}
function sea(g,f){
 const defs=append(g,'defs',{});
 const grad=append(defs,'linearGradient',{id:'seaTint',x1:'0',x2:'0.4',y1:'0',y2:'1'});
 append(grad,'stop',{offset:'0%','stop-color':'#ccf3f1'});
 append(grad,'stop',{offset:'100%','stop-color':'#edf9eb'});
 append(g,'rect',{width:640,height:390,fill:'url(#seaTint)'});
 shape(g,'M0 318 Q117 305 214 336 T404 324 T640 312V390H0Z','#fff1c9');
 shape(g,'M0 349 Q128 318 252 352 T486 348 T640 344V390H0Z','#ffedb9');
 shape(g,'M0 48 Q46 62 105 46 T220 45 T348 47 T468 47 T640 40','none','#f5fffb',5);
 for(const [x,y,r] of [[83,106,14],[107,75,7],[56,136,7],[563,86,13],[590,59,7],[608,107,8],[505,289,10],[141,289,8],[118,310,5]]){
  append(g,'circle',{cx:x,cy:y,r,fill:'#eafff8',stroke:'#8bc7c6','stroke-width':2});
  append(g,'circle',{cx:x-r/4,cy:y-r/3,r:r/4,fill:'#fff'});
 }
 shape(g,'M36 338 Q35 303 19 273 Q47 280 49 319 Q56 285 72 261 Q79 296 54 333 Q68 313 89 304 Q82 338 54 349Z','#94cab1');
 shape(g,'M584 345 Q580 311 558 293 Q580 293 594 320 Q589 293 604 274 Q621 301 604 338 Q617 313 632 313 Q629 336 613 348Z','#a8cdaa');
 shape(g,'M71 348 Q85 341 105 348 Q110 355 90 358 Q70 357 71 348Z','#dfc68e');
 shape(g,'M527 352 Q547 339 564 350 Q565 359 545 361 Q530 359 527 352Z','#e4ca91');
 shape(g,'M468 345 L485 361 L503 352 L495 370 L508 383 L488 380 L475 388 L475 372 L457 363 L477 363Z',f.accent);
 for(const [x,y,r] of [[167,350,3],[215,368,4],[363,354,3],[418,375,2],[265,345,3],[317,372,4],[150,376,2]])append(g,'circle',{cx:x,cy:y,r,fill:'#dec78f'});
}
function mini(f){
 const g=svg('svg',{viewBox:'65 79 511 248','aria-hidden':'true',focusable:'false'});
 for(const [tag,id,_,a] of f.shapes)append(g,tag,{...a,fill:id.startsWith('stripe')||id==='belly'?'#fff4ce':f.accent,stroke:'#2e525d','stroke-width':6,'stroke-linejoin':'round'});
 for(const [x,y,r] of f.eyes)eye(g,x,y,r);
 return g;
}
const colorButtons=colors.map(([id,name,hex,mark])=>{
 const b=document.createElement('button');b.type='button';b.className='swatch';b.setAttribute('aria-label',name);
 const dot=document.createElement('span');dot.className='dot';dot.style.backgroundColor=hex;dot.textContent=mark;dot.setAttribute('aria-hidden','true');
 const label=document.createElement('span');label.className='colorname';label.textContent=name;
 b.append(dot,label);b.addEventListener('click',()=>choose(id));by('palette').appendChild(b);return b;
});
const fishButtons=fish.map((f)=>{
 const btn=document.createElement('button');btn.type='button';btn.className='fish-card';btn.setAttribute('aria-label','换画：'+f.title);
 const label=document.createElement('span');label.textContent=f.title;
 const complete=document.createElement('small');complete.setAttribute('aria-hidden','true');
 btn.append(mini(f),label,complete);btn.addEventListener('click',()=>show(f.id));by('fishList').appendChild(btn);return {btn,complete};
});
function choose(id){
 if(!palette.has(id))return;
 selected=id;
 colorButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(colors[i][0]===id)));
 by('currentColor').textContent=palette.get(id)[1];
}
function refresh(message){
 const f=here(), active=store.paint[f.id]||{};
 for(const [id,el] of Object.entries(parts)){
   const c=palette.get(active[id]);
   el.node.setAttribute('fill',c?c[2]:'#fffdf6');
   el.node.setAttribute('aria-label',el.name+'，'+(c?c[1]:'还没涂色'));
 }
 const total=Object.keys(active).length, done=total===f.shapes.length;
 for(let i=0;i<fish.length;i++){
   const badge=Object.keys(store.paint[fish[i].id]||{}).length===fish[i].shapes.length;
   fishButtons[i].btn.setAttribute('aria-pressed',String(f===fish[i]));
   fishButtons[i].complete.textContent=badge?'★':'';
 }
 by('undo').disabled=!stacks[f.id].length;
 by('reset').disabled=!total;
 by('praise').toggleAttribute('data-done',done);
 by('praise').textContent=done?'✦ 你给'+f.title+'涂好啦！也可以继续换颜色。':message||'选个颜色，点一点鱼身试试。';
}
function show(id){
 if(!fish.some(f=>f.id===id))return;
 store.open=id;
 by('askReset').hidden=true;
 const f=here();
 by('fishName').textContent=f.title;
 by('pageIndex').textContent='第 '+(fish.indexOf(f)+1)+' 张 / '+fish.length;
 board=svg('svg',{viewBox:'0 0 640 390',width:640,height:390,role:'group','aria-label':f.title+'涂色画'});
 sea(board,f);parts={};
 const layer=append(board,'g',{stroke:'#2c5361','stroke-width':5.4,'stroke-linejoin':'round','stroke-linecap':'round'});
 for(const [tag,id,name,a] of f.shapes){
   const node=append(layer,tag,{...a,fill:'#fffdf6',class:'paint',tabindex:'0',role:'button'});
   node.addEventListener('click',()=>paint(id));
   node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)paint(id);}});
   parts[id]={node,name};
 }
 const lines=append(board,'g',{'pointer-events':'none','aria-hidden':'true'});
 for(const [x,y,r] of f.eyes)eye(lines,x,y,r);
 for(const d of f.details)shape(lines,d,'none','#335864',3.6);
 by('canvas').replaceChildren(board);refresh();save();
}
function remember(f){
 const h=stacks[f.id];h.push({...store.paint[f.id]});if(h.length>50)h.shift();
}
function paint(id){
 const f=here(), map=store.paint[f.id]||(store.paint[f.id]={}), prev=map[id], next=selected==='erase'?undefined:selected;
 if(prev===next)return;
 by('askReset').hidden=true;
 remember(f);
 if(next)map[id]=next;else delete map[id];
 const completed=!prev&&next&&Object.keys(map).length===f.shapes.length;
 window.GameSound?.play(completed?'won':next?'pop':'button');
 refresh(next?parts[id].name+'涂成'+palette.get(next)[1]+'啦！':'这块颜色擦掉啦。');save();
}
by('undo').addEventListener('click',()=>{
 const f=here(),h=stacks[f.id];if(!h.length)return;
 by('askReset').hidden=true;store.paint[f.id]=h.pop();refresh('撤销刚才的涂色。');save();
});
by('reset').addEventListener('click',()=>{by('askReset').hidden=false;by('cancelReset').focus();});
by('cancelReset').addEventListener('click',()=>{by('askReset').hidden=true;by('reset').focus();});
by('confirmReset').addEventListener('click',()=>{
 const f=here();remember(f);store.paint[f.id]={};by('askReset').hidden=true;refresh('这张画擦干净啦，可以重新涂。');save();by('undo').focus();
});
choose(selected);show(store.open);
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
 if(location.protocol==='file:') document.getElementById('home').hidden=true;
})();

// Serialize the current local SVG as a self-contained PNG. No server upload.
(() => {
 const get=id=>document.getElementById(id), popup=get('export-modal'), button=get('fish-export');
 button.onclick=async()=>{
   const svg=get('canvas').querySelector('svg');
   const image=new Image(), title=get('fishName').textContent;
   button.disabled=true;
   try {
     image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
     await image.decode();
     const out=document.createElement('canvas');out.width=1280;out.height=780;
     out.getContext('2d').drawImage(image,0,0,1280,780);
     get('fish-png').href=get('fish-preview').src=out.toDataURL();
     get('fish-png').download=title+'-'+Date.now()+'.png';popup.showModal();
   }catch{get('praise').textContent='图片暂时保存不了，请再试一次。';}
   finally{button.disabled=false;}
 };
 get('back-to-color').onclick=()=>popup.close();
 popup.onclick=e=>{if(e.target===popup)popup.close();};
})();
