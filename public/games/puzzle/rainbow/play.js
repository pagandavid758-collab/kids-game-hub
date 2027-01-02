(() => {
  'use strict';
  const $=id=>document.getElementById(id), images=window.puzzleBook;
  const store='rainbow-puzzle:v1', svgNS='http://www.w3.org/2000/svg';
  const urlTab = new URLSearchParams(location.search).get('tab');
  let tab = ['dino', 'all', 'other'].includes(urlTab) ? urlTab : 'all';
  let n=2, picture=0, placed=new Set(), selected=-1, drag=null, peek=false, key='', returnY=0;
  let paths=[], saved={};
  try {saved=JSON.parse(localStorage.getItem(store))||{};} catch {}
  function save(){
    try {localStorage.setItem(store,JSON.stringify(saved));} catch {}
  }
  if([2,3,4].includes(saved.lastSize)) n=saved.lastSize;

  function visibleIndices(){
    const out=[];
    images.forEach((img,i)=>{
      const isDino=img.cat==='dino';
      if(tab==='all'||(tab==='dino'&&isDino)||(tab==='other'&&!isDino)) out.push(i);
    });
    return out;
  }

  for(const b of $('sizes').children){
    b.style.setProperty('--n',b.dataset.size);
    b.onclick=()=>{n=Number(b.dataset.size); saved.lastSize=n; save(); album(); window.scrollTo(0,0);};
  }
  for(const b of $('tabs').children){
    b.onclick=()=>{
      tab=b.dataset.tab; returnY=0;
      try{
        const u=new URL(location.href);
        if(tab==='all') u.searchParams.delete('tab'); else u.searchParams.set('tab',tab);
        history.replaceState(null,'',u);
      }catch{}
      album(); window.scrollTo(0,0);
    };
  }
  function album(){
    for(const b of $('sizes').children) b.setAttribute('aria-pressed',String(Number(b.dataset.size)===n));
    for(const b of $('tabs').children) b.setAttribute('aria-pressed',String(b.dataset.tab===tab));
    $('book').hidden=false; $('game').hidden=true;
    $('gallery').replaceChildren();
    const list=visibleIndices();
    let done=0;
    list.forEach((i,idx)=>{
      const {name,src}=images[i];
      const b=document.createElement('button');
      b.className='cover';
      const completed=saved[i+'-'+n]?.won, pending=saved[i+'-'+n]?.pieces?.length;
      if(completed) done++;
      b.innerHTML='<img draggable="false" loading="'+(idx<4?'eager':'lazy')+'" src="'+src+'" alt=""><span>'+name+'</span>'+
        (completed?'<svg class="badge" aria-label="已拼好"><use href="#star"/></svg>':'')+
        (pending?'<span class="partial">继续 '+pending+'/'+n**2+'</span>':'');
      b.onclick=()=>{returnY=window.scrollY; start(i);};
      $('gallery').appendChild(b);
    });
    $('count').textContent=done+' / '+list.length;
    window.scrollTo(0,returnY);
  }
  // Adjacent pieces share one curve. Reversing an edge also reverses its normal.
  function outline(i){
    const x=i%n,y=Math.floor(i/n);
    let px=x*100,py=y*100,s='M'+px+' '+py;
    function edge(dx,dy,side){
      function point(u,v){return (px+dx*u-dy*v*side)+' '+(py+dy*u+dx*v*side)}
      if(side) s+=' L'+point(33,0)+' C'+point(46,0)+' '+point(31,18)+' '+point(50,18)+' C'+point(69,18)+' '+point(54,0)+' '+point(67,0);
      s+=' L'+point(100,0);px+=dx*100;py+=dy*100;
    }
    const sign=(x+y)%2?1:-1;
    edge(1,0,y>0?sign:0);
    edge(0,1,x<n-1?(y%2?-1:1):0);
    edge(-1,0,y<n-1?sign:0);
    edge(0,-1,x>0?(y%2?1:-1):0);
    return s+'Z';
  }
  function svgNode(tag,attrs,parent){
    const el=document.createElementNS(svgNS,tag);
    Object.entries(attrs).forEach(([a,v])=>el.setAttribute(a,v));parent.appendChild(el);return el;
  }
  function clipped(parent,i,id){
    const mask=svgNode('clipPath',{id},parent);
    svgNode('path',{d:paths[i]},mask);
    return svgNode('image',{'clip-path':'url(#'+id+')',width:n*100,height:n*100,href:images[picture].src},parent);
  }
  const slot=i=>$('slot'+i),piece=i=>$('piece'+i);
  function start(i){
    if(drag) endDrag();
    picture=i; key=i+'-'+n;
    const size=n*100, image=images[i], board=$('board');
    placed=new Set((saved[key]?.pieces||[]).filter(j=>Number.isInteger(j)&&j>=0&&j<n*n));
    selected=-1;peek=false;
    $('game').hidden=$('work').hidden=false; $('book').hidden=$('win').hidden=true;
    $('help').disabled=false;
    $('name').textContent=image.name;
    document.title=image.name+' · 彩虹拼图';
    const cols=[0,0,4,5,6][n], ratio=cols/Math.ceil(n*n/cols);
    $('game').dataset.size=n;
    for(const [prop,value] of Object.entries({n,cols,ratio,factor:ratio/(1+ratio)})) $('game').style.setProperty('--'+prop,value);
    board.replaceChildren();$('tray').replaceChildren();
    board.setAttribute('viewBox','0 0 '+size+' '+size);
    svgNode('image',{id:'base',href:image.src,width:size,height:size},board);
    const tiles=svgNode('g',{id:'tiles'},board),guides=svgNode('g',{id:'guides'},board);
    paths=Array.from({length:n*n},(_,j)=>outline(j));
    const order=paths.map((_,j)=>j);
    for(let j=order.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]];
    }
    if(order.every((v,j)=>v===j)) order.reverse();
    paths.forEach((shape,j)=>{
      const img=clipped(tiles,j,'board-mask'+j); img.id='fixed'+j; img.style.display='none';
      const target=svgNode('path',{class:'slot',id:'slot'+j,d:shape,tabindex:0,role:'button','aria-label':'第'+(Math.floor(j/n)+1)+'行，第'+(j%n+1)+'列'},guides);
      target.onclick=()=>trySlot(j);
      target.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();trySlot(j);}};
    });
    order.forEach((j,r)=>{
      const b=document.createElement('button'); b.id='piece'+j;b.className='piece';
      b.setAttribute('aria-label','第'+(r+1)+'块拼图');b.setAttribute('aria-pressed','false');
      const x=j%n*100,y=Math.floor(j/n)*100;
      const svg=svgNode('svg',{viewBox:[x-22,y-22,144,144].join(' '),'aria-hidden':true},b);
      clipped(svg,j,'tray-mask'+j);
      svgNode('path',{d:paths[j],fill:'none',stroke:'#222d50','stroke-width':2.4,'stroke-linejoin':'round'},svg);
      b.onpointerdown=ev=>begin(ev,j);
      b.onclick=ev=>{if(ev.detail===0){pick(j);window.GameSound?.play('pop');}};
      $('tray').appendChild(b);
      if(placed.has(j)) showPlaced(j);
    });
    togglePeek(false);status();window.scrollTo(0,0);
  }
  function showPlaced(i){
    $('fixed'+i).style.display='';
    slot(i).classList.add('fixed');slot(i).setAttribute('tabindex','-1');
    piece(i).classList.add('done');piece(i).disabled=true;
  }
  function togglePeek(flag){
    peek=flag;
    $('peek').setAttribute('aria-pressed',flag);
    $('peek').querySelector('span').textContent=flag?'继续拼':'看原图';
    $('base').style.opacity=flag?'1':'.41';
    $('guides').style.visibility=flag?'hidden':'visible';
    $('guide').textContent=flag?'再点一次就能接着拼':selected===-1?'拖到画里，或先点拼图再点位置':'在画里点一点它的位置';
  }
  function status(){
    $('score').textContent=placed.size+' / '+n*n;
  }
  function pick(j){
    if(placed.has(j))return;
    if(selected!==-1){
      piece(selected).setAttribute('aria-pressed','false');
      slot(selected).classList.remove('light','target');
    }
    selected=j;togglePeek(false);
    if(j!==-1) piece(j).setAttribute('aria-pressed','true');
  }
  function trySlot(j){
    if(drag||placed.has(j))return;
    if(selected===-1){
      $('guide').textContent='先点一块小拼图吧';
      return;
    }
    if(selected===j) snap(j);
    else {
      window.GameSound?.play('block');
      const b=piece(selected);
      b.classList.remove('wiggle');void b.offsetWidth;b.classList.add('wiggle');
      slot(selected).classList.add('light');
      $('guide').textContent='再试试亮起来的地方';
    }
  }
  function snap(j){
    pick(-1);placed.add(j);showPlaced(j);status();
    const won=placed.size===n*n;
    window.GameSound?.play(won?'won':'star');
    saved[key]={won:won||Boolean(saved[key]?.won),pieces:won?[]:[...placed]};save();
    if(won){
      $('base').style.opacity='1';$('guides').style.visibility='hidden';
      $('work').hidden=true;$('win').hidden=false;
      $('next').focus({preventScroll:true});
    }else{
      $('guide').textContent=['好眼力！再拼一块吧','拼对了！继续加油','真棒！找找下一块'][placed.size%3];
    }
  }
  $('help').onclick=()=>{
    if(drag)return;
    const j=selected!==-1?selected:Number($('tray').querySelector('.piece:not(.done)').id.slice(5));
    pick(j);slot(j).classList.add('light');
    $('guide').textContent='把选中的这块放在亮起来的地方';
  };
  $('peek').onclick=()=>{if(!drag)togglePeek(!peek);};
  $('choose').onclick=()=>{if(drag)endDrag();document.title='彩虹拼图';album();};
  $('again').onclick=()=>start(picture);
  $('next').onclick=()=>{
    const list=visibleIndices();
    const pos=list.indexOf(picture);
    start(list[(pos+1+list.length)%list.length]);
  };
  function begin(ev,j){
    if(drag||!ev.isPrimary||ev.button!==0||placed.has(j))return;
    ev.preventDefault();pick(j);
    piece(j).setPointerCapture(ev.pointerId);
    drag={pointer:ev.pointerId,j,x:ev.clientX,y:ev.clientY,offset:0};
  }
  function aligned(x,y){
    const {j,offset}=drag,b=$('board').getBoundingClientRect(),s=b.width/n;
    const cx=b.left+(j%n+.5)*s,cy=b.top+(Math.floor(j/n)+.5)*s;
    return Math.abs(x-cx)<s*.64&&Math.min(Math.abs(y-cy),Math.abs(y-offset-cy))<s*.64;
  }
  function move(ev){
    if(!drag||drag.pointer!==ev.pointerId)return;
    ev.preventDefault();
    const {clientX:x,clientY:y}=ev,j=drag.j;
    if(!drag.node){
      if(Math.hypot(x-drag.x,y-drag.y)<7)return;
      const w=$('board').getBoundingClientRect().width/n;
      drag.offset=ev.pointerType==='touch'?Math.min(w*.36,36):0;
      const held=document.createElement('div');held.id='held';
      held.style.width=held.style.height=w*1.44+'px';
      const svg=piece(j).firstChild.cloneNode(true);
      svg.querySelector('clipPath').id='heldMask';
      svg.querySelector('image').setAttribute('clip-path','url(#heldMask)');
      held.appendChild(svg);
      document.body.appendChild(held);drag.node=held;piece(j).classList.add('faded');
    }
    drag.node.style.left=x+'px';drag.node.style.top=y-drag.offset+'px';drag.node.style.transform='translate(-50%,-50%)';
    slot(j).classList.toggle('target',aligned(x,y));
  }
  function endDrag(){
    const {node,j}=drag;
    drag=null;
    if(node)node.remove();
    piece(j).classList.remove('faded');slot(j).classList.remove('target');
  }
  function up(ev){
    if(!drag||drag.pointer!==ev.pointerId)return;
    const {j,node}=drag,hit=aligned(ev.clientX,ev.clientY);
    endDrag();
    if(node){
      if(hit) snap(j);
      else trySlot(-1);
    }else window.GameSound?.play('pop');
  }
  $('tray').addEventListener('pointermove',move);
  $('tray').addEventListener('pointerup',up);
  for(const type of ['pointercancel','lostpointercapture']) $('tray').addEventListener(type,ev=>{if(drag?.pointer===ev.pointerId)endDrag()});
  window.addEventListener('blur',()=>{if(drag)endDrag();});
  document.addEventListener('keydown',ev=>{
    if(ev.key==='Escape'&&!$('game').hidden){
      if(drag)endDrag();
      if(peek)togglePeek(false);else if(selected!==-1)pick(-1);else $('choose').click();
    }
  });
  album();
})();
