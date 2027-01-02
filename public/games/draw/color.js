(() => {
'use strict';
const W='http://www.w3.org/2000/svg';
const key='fish-color-room-v1';
const M=window.ColorMix;
const MAX_DROPS=6;

const colors=[
 ['orange','橙色','#ff8e24','●'],['red','红色','#ef444d','♥'],['yellow','黄色','#ffd829','★'],['green','绿色','#4fc95b','◆'],
 ['mint','薄荷色','#38d3b8','✿'],['blue','蓝色','#2668f0','≈'],['purple','紫色','#8e5ce6','✦'],['pink','粉色','#ff82b8','●'],
 ['brown','棕色','#9c5c34','◆'],['black','黑色','#222b4d','●'],['white','白色','#fffdf8','○'],['erase','橡皮擦','#fffdfa','↶']
];
const palette=new Map(colors.map(c=>[c[0],c]));
const validPigment=id=>id&&id!=='erase'&&palette.has(id);

const P=(id,name,d)=>['path',id,name,{d}];
const E=(id,name,cx,cy,rx,ry)=>['ellipse',id,name,{cx,cy,rx,ry}];
const C=(id,name,cx,cy,r)=>['circle',id,name,{cx,cy,r}];

const fish=[
 // 1-4 Original ocean fish
 {id:'clown',title:'小丑鱼',theme:'sea',accent:'#ffad68',badge:'orange',shapes:[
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
 {id:'tang',title:'蓝吊鱼',theme:'sea',accent:'#83c7ff',badge:'blue',shapes:[
  P('tail','三角形尾巴','M471 177 Q518 153 560 129 Q582 182 559 241 Q513 214 470 205Z'),
  P('top','背上的长鱼鳍','M206 141 Q297 83 383 98 Q438 112 478 161 L415 147Z'),
  P('lower','肚子下面的鳍','M232 243 Q289 290 380 294 Q439 282 464 226Z'),
  P('body','大鱼身','M97 187 Q138 139 218 116 Q290 96 373 113 Q449 130 485 173 Q519 190 491 211 Q443 260 363 272 Q275 287 199 263 Q135 245 104 218 Q88 208 97 187Z'),
  P('belly','鱼肚子','M116 226 Q180 240 252 229 Q348 220 414 205 Q465 192 491 211 Q443 259 363 272 Q275 287 199 263 Q147 249 116 226Z'),
  P('pattern','鱼背上的弯纹','M189 147 Q265 107 364 124 Q446 139 477 174 L490 192 Q458 186 420 168 Q374 146 324 151 Q273 155 258 181 Q249 199 282 215 Q215 209 218 184 Q220 162 250 149 Q216 146 188 158Z'),
  P('flipper','小鱼鳍','M183 188 Q214 184 257 221 Q247 245 225 241 Q205 231 183 188Z')
 ],eyes:[[137,182,15]],details:['M99 215 q14 3 27 -3','M211 207 q14 6 27 18','M530 171 l29 -15','M532 210 l24 11']},
 {id:'puffer',title:'河豚',theme:'sea',accent:'#ffe075',badge:'yellow',shapes:[
  P('tail','小尾巴','M437 175 Q489 139 524 148 Q557 184 522 230 Q489 229 437 204Z'),
  P('top','背上的小鳍','M303 113 Q339 68 381 96 Q400 110 399 133 Z'),
  P('body','圆滚滚的鱼身','M145 192 Q134 126 205 98 Q252 78 316 88 Q406 99 448 153 Q485 201 447 251 Q402 306 311 310 Q213 318 164 269 Q135 236 145 192Z'),
  P('belly','鼓起来的鱼肚子','M148 222 Q190 248 260 244 Q331 246 397 210 Q424 195 459 195 Q474 224 447 251 Q402 306 311 310 Q213 318 164 269 Q151 253 148 222Z'),
  P('mouth','嘟嘟嘴','M122 218 Q135 198 154 205 Q175 214 166 231 Q157 247 139 242 Q121 239 122 218Z'),
  P('flipper','圆圆的小鱼鳍','M306 192 Q355 166 400 193 Q380 233 321 231Z'),
  E('spot1','鱼头上的大圆点',234,119,22,15),E('spot2','鱼背上的大圆点',290,145,21,15),E('spot3','鱼背靠尾巴的圆点',396,146,22,14)
 ],eyes:[[196,181,19]],details:['M136 226 q12 -7 20 -1','M329 208 q23 -8 48 -12','M218 272 q52 23 119 14']},
 {id:'ray',title:'魔鬼鱼',theme:'sea',accent:'#cbb4ff',badge:'purple',shapes:[
  P('tail','长尾巴','M306 238 Q305 299 372 327 Q402 339 433 333 Q450 330 451 341 Q449 352 430 354 Q351 358 308 317 Q280 290 283 246Z'),
  P('left','左边的大翅膀','M296 125 Q238 125 192 146 Q136 174 63 167 Q48 163 57 181 Q93 224 149 254 Q205 280 275 252 Q306 234 310 206Z'),
  P('right','右边的大翅膀','M343 124 Q392 120 446 143 Q500 169 570 166 Q593 159 580 180 Q549 223 492 251 Q440 279 367 248 Q336 237 329 208Z'),
  P('back','中间的鱼身','M234 170 Q250 133 285 124 Q316 112 350 124 Q388 132 405 169 Q417 210 381 234 Q345 270 317 267 Q270 262 240 228 Q222 203 234 170Z'),
  P('face','鱼脸','M249 159 Q270 133 316 129 Q367 130 392 162 Q375 194 320 200 Q263 195 249 159Z'),
  P('fin1','嘴旁左边的小鳍','M259 156 Q239 152 230 132 Q222 115 234 111 Q249 107 256 125 Q266 138 274 142Z'),
  P('fin2','嘴旁右边的小鳍','M382 151 Q401 151 412 131 Q420 114 408 109 Q394 106 386 125 Q376 138 369 143Z')
 ],eyes:[[276,158,12],[366,158,12]],details:['M297 166 q22 16 46 0','M81 185 q69 32 141 21','M554 186 q-58 32 -134 20','M273 223 q37 26 83 2']},

 // 5-10 New rich multi-region drawings!
 {id:'turtle',title:'小海龟',theme:'sea',accent:'#7ee089',badge:'green',shapes:[
  P('tail','小尾巴','M455 215 Q498 205 516 226 Q490 250 451 240Z'),
  P('fl_back','后脚鳍','M402 246 Q442 292 405 314 Q366 300 364 252Z'),
  P('fl_front','前大脚鳍','M216 246 Q189 316 242 325 Q282 308 269 246Z'),
  P('head','圆圆龟头','M195 190 Q176 138 128 144 Q82 152 84 198 Q87 242 136 241 Q178 238 197 215Z'),
  P('rim','龟壳裙边','M188 228 Q210 258 326 258 Q442 258 462 224 Q452 204 326 202 Q200 202 188 228Z'),
  P('shell','大龟壳','M190 218 Q195 110 326 105 Q456 110 462 218 Q390 226 326 226 Q256 226 190 218Z'),
  P('tile1','前龟壳花纹','M232 206 Q236 148 286 142 L292 184 L268 214Z'),
  P('tile2','中间龟壳花纹','M298 134 L354 134 L370 176 L326 206 L282 176Z'),
  P('tile3','后龟壳花纹','M366 142 Q416 148 420 206 L384 214 L360 184Z')
 ],eyes:[[122,182,15]],details:['M94 211 q18 9 36 -1','M254 274 q-8 18 -20 28']},

 {id:'whale',title:'大蓝鲸',theme:'sea',accent:'#68b8ff',badge:'blue',shapes:[
  P('spout1','左边水花','M206 119 Q175 68 144 82 Q128 96 154 114 Q174 114 206 119Z'),
  P('spout2','右边水花','M216 118 Q232 58 268 72 Q288 86 260 110 Q238 112 216 118Z'),
  P('spout3','中间水柱','M206 122 Q202 64 212 48 Q226 62 218 122Z'),
  P('tail','大尾鳍','M475 202 Q522 150 568 138 Q566 184 534 204 Q568 228 572 268 Q522 252 475 222Z'),
  P('body','大鲸鱼身','M98 206 Q116 122 246 116 Q388 114 480 198 Q494 214 476 226 Q374 282 222 280 Q112 278 98 206Z'),
  P('belly','条纹白肚皮','M106 232 Q196 228 298 242 Q382 252 470 218 Q402 278 232 280 Q138 278 106 232Z'),
  P('fin','小胸鳍','M234 228 Q276 236 296 286 Q256 300 226 264Z'),
  C('dot1','泡泡圆点',352,158,15),C('dot2','小圆点',394,174,11)
 ],eyes:[[168,186,14]],details:['M110 226 q26 15 62 6','M176 254 q46 12 96 6','M298 262 q38 6 76 -4']},

 {id:'octopus',title:'小章鱼',theme:'sea',accent:'#ff8cb4',badge:'pink',shapes:[
  P('arm1','左边触手','M224 232 Q146 218 120 278 Q106 312 138 318 Q166 318 176 288 Q194 268 232 262Z'),
  P('arm2','左中触手','M254 244 Q202 268 186 324 Q188 352 218 344 Q246 328 262 280Z'),
  P('arm3','右中触手','M374 244 Q428 268 446 324 Q444 352 414 344 Q386 328 368 280Z'),
  P('arm4','右边触手','M402 232 Q484 218 512 278 Q526 312 492 318 Q464 318 452 288 Q434 268 396 262Z'),
  P('midarm','中间小触手','M294 252 Q278 308 316 336 Q356 308 340 252Z'),
  P('head','圆圆章鱼头','M206 184 Q204 82 316 80 Q428 82 426 184 Q422 262 316 262 Q210 262 206 184Z'),
  P('crown','金色小皇冠','M266 90 L276 46 L300 72 L316 40 L332 72 L356 46 L366 90Z'),
  C('spot1','左边头斑',248,132,16),C('spot2','右边头斑',386,136,14)
 ],eyes:[[274,178,16],[358,178,16]],details:['M298 206 q18 16 36 0','M144 294 a5 5 0 1 0 1 0','M486 294 a5 5 0 1 0 1 0']},

 {id:'butterfly',title:'花蝴蝶',theme:'meadow',accent:'#ff9df0',badge:'purple',shapes:[
  P('lw_top','左上大翅膀','M304 176 Q220 74 128 98 Q84 126 106 196 Q134 236 296 206Z'),
  P('rw_top','右上大翅膀','M336 176 Q420 74 512 98 Q556 126 534 196 Q506 236 344 206Z'),
  P('lw_bot','左下小翅膀','M298 214 Q168 214 148 278 Q154 334 238 318 Q286 294 306 242Z'),
  P('rw_bot','右下小翅膀','M342 214 Q472 214 492 278 Q486 334 402 318 Q354 294 334 242Z'),
  C('ls1','左翅大圆斑',192,152,28),C('rs1','右翅大圆斑',448,152,28),
  C('ls2','左翅小圆斑',214,274,20),C('rs2','右翅小圆斑',426,274,20),
  E('body','蝴蝶身体',320,224,24,78),
  C('head','圆圆小头',320,126,28)
 ],eyes:[[310,122,7],[330,122,7]],details:['M308 102 Q284 56 260 66','M332 102 Q356 56 380 66','M308 136 q12 10 24 0','M298 206 h44','M298 238 h44']},

 {id:'dino',title:'小剑龙',theme:'meadow',accent:'#75d966',badge:'green',shapes:[
  P('plate1','第一块背板','M208 148 L228 96 L256 138Z'),
  P('plate2','第二块背板','M264 126 L292 70 L322 122Z'),
  P('plate3','第三块背板','M330 124 L362 72 L386 132Z'),
  P('plate4','第四块背板','M392 146 L426 106 L438 164Z'),
  P('tail','长尾巴','M430 198 Q504 188 566 150 Q556 218 456 250Z'),
  P('leg1','前小腿','M216 264 H260 V320 Q238 330 216 320Z'),
  P('leg2','后小腿','M344 260 H392 V320 Q368 330 344 320Z'),
  P('body','圆圆恐龙身','M178 214 Q182 122 326 122 Q446 126 458 216 Q456 286 324 286 Q188 286 178 214Z'),
  P('belly','暖暖大肚皮','M220 242 Q320 226 416 248 Q386 286 318 286 Q246 286 220 242Z'),
  P('head','可爱恐龙头','M192 204 Q158 146 96 168 Q62 190 78 226 Q102 252 192 246Z')
 ],eyes:[[120,196,14]],details:['M86 224 q18 10 38 1','M264 176 a9 9 0 1 0 1 0','M372 184 a11 11 0 1 0 1 0','M526 186 l22 -12']},

 {id:'balloon',title:'彩虹热气球',theme:'sky',accent:'#ffd95c',badge:'yellow',shapes:[
  P('p1','最左花瓣','M222 258 C166 216 146 112 242 64 Q198 156 254 258Z'),
  P('p2','左二花瓣','M254 258 Q198 156 242 64 Q292 50 320 50 Q284 156 292 258Z'),
  P('p3','右二花瓣','M292 258 Q284 156 320 50 Q350 50 398 64 Q360 156 348 258Z'),
  P('p4','最右花瓣','M348 258 Q360 156 398 64 C494 112 474 216 418 258Z'),
  P('band','中间装饰带','M188 154 Q320 184 452 154 L448 186 Q320 214 192 186Z'),
  P('collar','气球口环','M260 256 H380 V278 H260Z'),
  P('basket','小藤篮','M274 306 H366 L356 364 H284Z'),
  C('badge1','中间大徽章',320,175,26)
 ],eyes:[],details:['M274 278 L286 306','M366 278 L354 306','M286 328 H354','M290 346 H350','M294 316 V358','M346 316 V358']}
];

const by=id=>document.getElementById(id);

function normalizeDrops(val){
  if(Array.isArray(val)){
    const clean=val.filter(validPigment).slice(-MAX_DROPS);
    return clean.length?clean:null;
  }
  if(typeof val==='string'&&validPigment(val))return [val];
  return null;
}

const store={open:fish[0].id,mixMode:true,paint:{}};
try{
 const saved=JSON.parse(localStorage.getItem(key)||'null');
 if(saved&&fish.some(p=>p.id===saved.open))store.open=saved.open;
 if(saved&&typeof saved.mixMode==='boolean')store.mixMode=saved.mixMode;
 if(saved&&saved.paint) for(const f of fish){
   const a=saved.paint[f.id];if(!a||typeof a!=='object')continue;
   const clean={};
   for(const [,id] of f.shapes){
     const drops=normalizeDrops(a[id]);
     if(drops)clean[id]=drops;
   }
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

function backdrop(g,f){
 const defs=append(g,'defs',{});
 const grad=append(defs,'linearGradient',{id:'bgTint',x1:'0',x2:'0.3',y1:'0',y2:'1'});
 if(f.theme==='meadow'){
   append(grad,'stop',{offset:'0%','stop-color':'#bcefff'});
   append(grad,'stop',{offset:'72%','stop-color':'#eefbe6'});
   append(grad,'stop',{offset:'100%','stop-color':'#d7f2c2'});
   append(g,'rect',{width:640,height:390,fill:'url(#bgTint)'});
   shape(g,'M0 302 Q170 264 330 304 T640 288 V390 H0Z','#b8e89e');
   shape(g,'M0 336 Q190 310 380 340 T640 328 V390 H0Z','#96d97e');
   for(const [x,y,s] of [[96,64,1],[512,72,.85]]){
     append(g,'circle',{cx:x,cy:y,r:22*s,fill:'#fffef9'});
     append(g,'circle',{cx:x+22*s,cy:y-6*s,r:26*s,fill:'#fffef9'});
     append(g,'circle',{cx:x+46*s,cy:y,r:20*s,fill:'#fffef9'});
   }
   for(const [x,y,c] of [[72,344,'#ff9fbe'],[560,336,'#ffd84f'],[126,358,'#fffdf6'],[490,356,'#bfa6ff']]){
     append(g,'circle',{cx:x,cy:y,r:7,fill:c,stroke:'#477a52','stroke-width':1.5});
     append(g,'circle',{cx:x,cy:y,r:3,fill:'#ffe04a'});
   }
 }else if(f.theme==='sky'){
   append(grad,'stop',{offset:'0%','stop-color':'#9ee3ff'});
   append(grad,'stop',{offset:'100%','stop-color':'#fff5d9'});
   append(g,'rect',{width:640,height:390,fill:'url(#bgTint)'});
   append(g,'circle',{cx:548,cy:68,r:36,fill:'#ffe67d',opacity:'.85'});
   for(const [x,y,s] of [[76,92,1.1],[508,210,1.0],[112,262,.85],[550,295,.7]]){
     append(g,'circle',{cx:x,cy:y,r:22*s,fill:'#fffef9',opacity:'.92'});
     append(g,'circle',{cx:x+22*s,cy:y-7*s,r:27*s,fill:'#fffef9',opacity:'.92'});
     append(g,'circle',{cx:x+48*s,cy:y,r:19*s,fill:'#fffef9',opacity:'.92'});
   }
   shape(g,'M0 342 Q180 302 360 342 T640 330 V390 H0Z','#fff9ea');
 }else{
   append(grad,'stop',{offset:'0%','stop-color':'#ccf3f1'});
   append(grad,'stop',{offset:'100%','stop-color':'#edf9eb'});
   append(g,'rect',{width:640,height:390,fill:'url(#bgTint)'});
   shape(g,'M0 318 Q117 305 214 336 T404 324 T640 312V390H0Z','#fff1c9');
   shape(g,'M0 349 Q128 318 252 352 T486 348 T640 344V390H0Z','#ffedb9');
   shape(g,'M0 48 Q46 62 105 46 T220 45 T348 47 T468 47 T640 40','none','#f5fffb',5);
   for(const [x,y,r] of [[83,106,14],[107,75,7],[56,136,7],[563,86,13],[590,59,7],[608,107,8],[505,289,10],[141,289,8],[118,310,5]]){
    append(g,'circle',{cx:x,cy:y,r,fill:'#eafff8',stroke:'#8bc7c6','stroke-width':2});
    append(g,'circle',{cx:x-r/4,cy:y-r/3,r:r/4,fill:'#fff'});
   }
   shape(g,'M36 338 Q35 303 19 273 Q47 280 49 319 Q56 285 72 261 Q79 296 54 333 Q68 313 89 304 Q82 338 54 349Z','#94cab1');
   shape(g,'M584 345 Q580 311 558 293 Q580 293 594 320 Q589 293 604 274 Q621 301 604 338 Q617 313 632 313 Q629 336 613 348Z','#a8cdaa');
   shape(g,'M468 345 L485 361 L503 352 L495 370 L508 383 L488 380 L475 388 L475 372 L457 363 L477 363Z',f.accent);
   for(const [x,y,r] of [[167,350,3],[215,368,4],[363,354,3],[418,375,2],[265,345,3],[317,372,4],[150,376,2]])append(g,'circle',{cx:x,cy:y,r,fill:'#dec78f'});
 }
}

function mini(f){
 const g=svg('svg',{viewBox:'60 35 520 340','aria-hidden':'true',focusable:'false'});
 for(const [tag,id,_,a] of f.shapes)append(g,tag,{...a,fill:id.startsWith('stripe')||id==='belly'||id==='tile2'||id==='p2'?'#fff4ce':f.accent,stroke:'#2e525d','stroke-width':7,'stroke-linejoin':'round'});
 for(const [x,y,r] of f.eyes)eye(g,x,y,r);
 return g;
}

const colorButtons=colors.map(([id,name,hex,mark])=>{
 const b=document.createElement('button');b.type='button';b.className='swatch';b.setAttribute('aria-label',name);
 const dot=document.createElement('span');dot.className='dot';dot.style.backgroundColor=hex;dot.textContent=mark;dot.setAttribute('aria-hidden','true');
 if(id==='black')dot.style.color='#fff';
 if(id==='white')dot.style.border='1.5px solid #6b888c';
 const label=document.createElement('span');label.className='colorname';label.textContent=name;
 b.append(dot,label);b.addEventListener('click',()=>choose(id));by('palette').appendChild(b);return b;
});

const fishButtons=fish.map((f)=>{
 const btn=document.createElement('button');btn.type='button';btn.className='fish-card';btn.setAttribute('aria-label','换画：'+f.title);
 const label=document.createElement('span');label.textContent=f.title;
 const complete=document.createElement('small');complete.setAttribute('aria-hidden','true');
 btn.append(mini(f),label,complete);btn.addEventListener('click',()=>show(f.id));by('fishList').appendChild(btn);return {btn,complete};
});

function setMixMode(on){
 store.mixMode=Boolean(on);
 by('modeMix').setAttribute('aria-pressed',String(store.mixMode));
 by('modeSolid').setAttribute('aria-pressed',String(!store.mixMode));
 by('mixReadout').textContent=store.mixMode
   ?'混色提示：黄+蓝=绿 · 红+黄=橙 · 红+蓝=紫 · 多点几次调深浅'
   :'覆盖模式：再点一次会直接换成新颜色';
 by('mixDot').style.background=store.mixMode
   ?'conic-gradient(#ef444d,#ffd829,#4fc95b,#2668f0,#8e5ce6,#ef444d)'
   :palette.get(selected)[2];
 save();
}
by('modeMix').addEventListener('click',()=>setMixMode(true));
by('modeSolid').addEventListener('click',()=>setMixMode(false));

function choose(id){
 if(!palette.has(id))return;
 selected=id;
 colorButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(colors[i][0]===id)));
 by('currentColor').textContent=palette.get(id)[1];
 if(!store.mixMode)by('mixDot').style.background=palette.get(id)[2];
}

function showMixResult(drops,label){
 if(!drops||!drops.length){
   by('mixDot').style.background='conic-gradient(#ef444d,#ffd829,#4fc95b,#2668f0,#8e5ce6,#ef444d)';
   by('mixReadout').textContent='混色提示：黄+蓝=绿 · 红+黄=橙 · 红+蓝=紫 · 多点几次调深浅';
   return;
 }
 const res=M.describeMix(drops);
 by('mixDot').style.background=res.hex;
 if(drops.length===1){
   by('mixReadout').textContent=label+'：'+res.name+'（再点一种颜色就能混色！）';
 }else{
   by('mixReadout').textContent=label+'：'+res.formula+' → '+res.name+'（'+drops.length+'/'+MAX_DROPS+'）';
 }
}

function refresh(message){
 const f=here(), active=store.paint[f.id]||{};
 for(const [id,el] of Object.entries(parts)){
   const drops=active[id];
   if(drops&&drops.length){
     const res=M.describeMix(drops);
     el.node.setAttribute('fill',res.hex);
     el.node.setAttribute('aria-label',el.name+'，'+res.formula+' '+res.name);
   }else{
     el.node.setAttribute('fill','#fffdf6');
     el.node.setAttribute('aria-label',el.name+'，还没涂色');
   }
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
 by('praise').textContent=done?'✦ 你给'+f.title+'涂好啦！继续叠色还能调出更多颜色。':message||'选个颜色，点一点图案试试。';
}

function show(id){
 if(!fish.some(f=>f.id===id))return;
 store.open=id;
 by('askReset').hidden=true;
 const f=here();
 by('fishName').textContent=f.title;
 by('pageIndex').textContent='第 '+(fish.indexOf(f)+1)+' 张 / '+fish.length;
 board=svg('svg',{viewBox:'0 0 640 390',width:640,height:390,role:'group','aria-label':f.title+'涂色画'});
 backdrop(board,f);parts={};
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
 by('canvas').replaceChildren(board);showMixResult(null);refresh();save();
}

function remember(f){
 const h=stacks[f.id];
 const snap={};
 for(const [k,v] of Object.entries(store.paint[f.id]||{}))snap[k]=v.slice();
 h.push(snap);
 if(h.length>50)h.shift();
}

function paint(id){
 const f=here(), map=store.paint[f.id]||(store.paint[f.id]={});
 const prev=map[id]?map[id].slice():null;
 by('askReset').hidden=true;

 if(selected==='erase'){
   if(!prev)return;
   remember(f);
   delete map[id];
   window.GameSound?.play('button');
   showMixResult(null);
   refresh(parts[id].name+'擦干净啦。');
   save();
   return;
 }

 let next;
 if(store.mixMode&&prev&&prev.length){
   // Append drop to shift ratio (up to MAX_DROPS so kids can adjust 1:1 -> 2:1 -> 3:1!)
   if(prev.length>=MAX_DROPS){
     // Keep rolling newest drops so mixing stays responsive
     next=prev.slice(1).concat(selected);
   }else{
     next=prev.concat(selected);
   }
 }else{
   if(prev&&prev.length===1&&prev[0]===selected&&!store.mixMode)return;
   next=[selected];
 }

 remember(f);
 map[id]=next;
 const res=M.describeMix(next);
 const completed=!prev&&Object.keys(map).length===f.shapes.length;
 window.GameSound?.play(completed?'won':'pop');
 showMixResult(next,parts[id].name);
 const msg=next.length>1
   ?parts[id].name+'混出了「'+res.name+'」！（'+res.formula+'）'
   :parts[id].name+'涂成'+res.name+'啦！'+(store.mixMode?'再点别的颜色试试混色！':'');
 refresh(msg);
 save();
}

by('undo').addEventListener('click',()=>{
 const f=here(),h=stacks[f.id];if(!h.length)return;
 by('askReset').hidden=true;store.paint[f.id]=h.pop();showMixResult(null);refresh('撤销刚才的涂色。');save();
});
by('reset').addEventListener('click',()=>{by('askReset').hidden=false;by('cancelReset').focus();});
by('cancelReset').addEventListener('click',()=>{by('askReset').hidden=true;by('reset').focus();});
by('confirmReset').addEventListener('click',()=>{
 const f=here();remember(f);store.paint[f.id]={};by('askReset').hidden=true;showMixResult(null);refresh('这张画擦干净啦，可以重新涂。');save();by('undo').focus();
});

setMixMode(store.mixMode);
choose(selected);
show(store.open);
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
