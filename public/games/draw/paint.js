(() => {
 'use strict';
 const $=id=>document.getElementById(id),paper=$('paper'),ctx=paper.getContext('2d'),side=paper.width,
   book=window.puzzleBook,stamps=window.artStickers,store='rainbow-art:v1:';
 function surface(size=side){
   const c=document.createElement('canvas');c.width=c.height=size;
   return c.getContext('2d',{willReadFrequently:true});
 }
 const paint=surface(),ink=surface(),thumbnail=surface(220);
 const colors=[['红色','#f14153'],['橙色','#ff8e24'],['黄色','#ffdb24'],['绿色','#89d936'],['青色','#00b596'],['天蓝','#45ccff'],
   ['蓝色','#2967f3'],['紫色','#8754e8'],['粉色','#ff86be'],['棕色','#9c5531'],['黑色','#202957'],['白色','#ffffff']];
 const notes={pen:'在画纸上画一画',bucket:'点一下图案里面，就能涂上颜色',rainbow:'动一动笔，颜色就会变',erase:'擦掉颜色，图案还在',stick:'选一张贴纸，再点画纸'};
 const photos=book.map(({src})=>{const img=new Image();img.src=src;return img;});
 const seal=stamps.map(({src})=>{const img=new Image();img.src=src;return img;});
 let tool='pen',color=0,w=1,sticker=0,stroke=null,lineMap=null,page=null,opening=false,dirty=false,hue=336;
 const past=[],future=[],drafts=new Map();
 let database=null;
 const localReady=(async()=>{
   try{
     const db=await new Promise((resolve,reject)=>{
       const req=indexedDB.open('rainbow-art',1);
       req.onupgradeneeded=()=>req.result.createObjectStore('pages',{keyPath:'id'});
       req.onsuccess=()=>resolve(req.result);req.onerror=req.onblocked=()=>reject(req.error);
     });
     database=db;
     const rows=await new Promise((resolve,reject)=>{
       const req=db.transaction('pages').objectStore('pages').getAll();
       req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
     });
     for(const row of rows)drafts.set(row.id,row);
   }catch{}
   try{
     for(let i=0;i<localStorage.length;i++){
       const key=localStorage.key(i);
       if(key?.startsWith(store)){
         const item=JSON.parse(localStorage.getItem(key));
         if(item?.id&&item.modified>(drafts.get(item.id)?.modified||0))drafts.set(item.id,item);
       }
     }
   }catch{}
   renderAlbum();
 })();
 async function persist(item){
   if(database)try{
     await new Promise((resolve,reject)=>{
       const t=database.transaction('pages','readwrite');
       t.oncomplete=resolve;t.onabort=t.onerror=reject;t.objectStore('pages').put(item);
     });
     return true;
   }catch{}
   try{
     localStorage.setItem(store+item.id,JSON.stringify(item));return true;
   }catch{return false;}
 }
 let write=Promise.resolve(true);
 function remember(){
   if(!page||!dirty)return write;
   dirty=false;
   thumbnail.drawImage(paper,0,0,220,220);
   const item={...page,preview:thumbnail.canvas.toDataURL(),paint:paint.canvas.toDataURL(),modified:Date.now()};
   drafts.set(item.id,item);
   write=persist(item).then(ok=>{
     if(!ok&&drafts.get(item.id)===item){
       if(page?.id===item.id)$('guide').textContent='浏览器空间不足，请点保存下载图片';
       $('notice').textContent='部分画作只在本次打开时保留，请下载图片';
     }
     return ok;
   });
   return write;
 }
 function card(container,title,src,fn){
   const b=document.createElement('button');b.className='cover';
   const img=new Image();img.src=src;img.alt='';img.draggable=false;
   b.append(img,document.createTextNode(title));b.onclick=fn;
   container.appendChild(b);
 }
 function renderAlbum(){
   const rows=Array.from(drafts.values()).sort((a,b)=>b.modified-a.modified);
   $('drafts').replaceChildren();
   rows.forEach(item=>{
     const time=new Date(item.modified);
     const label=(time.getMonth()+1)+'月'+time.getDate()+'日 '+String(time.getHours()).padStart(2,'0')+':'+String(time.getMinutes()).padStart(2,'0');
     card($('drafts'),label,item.preview,()=>open(item.index,item));
   });
   if(rows.length){
     $('drawings').disabled=false;
     $('resume').hidden=false;$('resume').querySelector('img').src=rows[0].preview;
     $('resume').onclick=()=>open(rows[0].index,rows[0]);
   }
 }
 if(location.protocol==='file:')$('park').style.visibility='hidden';
 book.forEach(({src,name},i)=>card($('gallery'),name,src,()=>open(i)));
 $('drawings').onclick=()=>{
   $('archive').hidden=!$('archive').hidden;$('shelf').hidden=!$('archive').hidden;
   $('drawings').textContent=$('archive').hidden?'我的画':'新画纸';window.scrollTo(0,0);
 };
 $('blank').onclick=()=>open(-1);

 // Preserve the solid navy contours. Add narrow contours wherever two flat colors meet.
 function trace(index){
   ink.clearRect(0,0,side,side);lineMap=null;
   if(index<0)return;
   ink.drawImage(photos[index],0,0,side,side);
   const raw=ink.getImageData(0,0,side,side).data,result=ink.createImageData(side,side);
   const cut=result.data;
   lineMap=new Uint8Array(side*side);
   for(let y=0;y<side;y++)for(let x=0;x<side;x++){
     const p=(y*side+x)*4,r=raw[p],g=raw[p+1],b=raw[p+2];
     let dark=Math.abs(32-r)+Math.abs(41-g)+Math.abs(87-b)<16;
     let contrast=0;
     for(let h=0;h<4&&!dark;h++){
       const q=p+(h===0?Math.min(2,x)*-4:h===1?Math.min(2,side-1-x)*4:h===2?Math.min(2,y)*-side*4:Math.min(2,side-1-y)*side*4);
       contrast=Math.max(contrast,Math.abs(r-raw[q])+Math.abs(g-raw[q+1])+Math.abs(b-raw[q+2]));
     }
     const alpha=dark?255:Math.max(0,Math.min(255,(contrast-21)*5));
     cut[p]=32;cut[p+1]=41;cut[p+2]=87;cut[p+3]=alpha;
     lineMap[y*side+x]=alpha>=144?1:0;
   }
   ink.putImageData(result,0,0);
 }
 function draw(){
   ctx.drawImage(paint.canvas,0,0);
   if(lineMap)ctx.drawImage(ink.canvas,0,0);
 }
 function bars(){
   $('undo').disabled=!past.length;$('redo').disabled=!future.length;
 }
 async function open(index,item){
   if(opening)return;
   opening=true;
   try{
     await localReady;
     if(index>=0)await photos[index].decode();
     const image=new Image();
     if(item){image.src=item.paint;await image.decode();}
     trace(index);paint.fillStyle='#ffffff';paint.fillRect(0,0,side,side);
     if(item)paint.drawImage(image,0,0);
     page={index,id:item?.id||Date.now()+'-'+Math.random().toString(36).slice(2)};
     dirty=false;past.length=future.length=0;
     $('album').hidden=true;$('studio').hidden=false;
     $('example').hidden=index<0;
     if(index>=0)$('example').querySelector('img').src=$('sample').src=book[index].src;
     $('paper').setAttribute('aria-label',index>=0?book[index].name+'涂色画纸':'自由画纸');
     selectTool(index>=0?'bucket':'pen');bars();draw();window.scrollTo(0,0);
   }catch(err){$('notice').textContent='这张画暂时打不开，请选另一张试试';console.warn(err);}
   finally{opening=false;}
 }
 $('exit').onclick=async()=>{
   if(opening)return;
   finish();opening=true;
   try{
     await remember();page=null;renderAlbum();$('studio').hidden=true;$('album').hidden=false;
     if(!$('archive').hidden)$('drawings').click();window.scrollTo(0,0);
   }finally{opening=false;}
 };
 function selectTool(t){
   if(stroke)return;
   tool=t;
   for(const b of $('tools').children)b.setAttribute('aria-pressed',String(t===b.dataset.tool));
   $('stickers').hidden=t!=='stick';$('palette').hidden=t==='stick';
   $('widths').classList.toggle('inactive',t==='bucket');
   for(const b of $('widths').children)b.disabled=t==='bucket';
   $('guide').textContent=notes[t];
 }
 for(const b of $('tools').children)b.onclick=()=>selectTool(b.dataset.tool);
 function choose(el,j){
   [...el.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 for(const b of $('widths').children)b.onclick=()=>{if(stroke)return;w=+b.dataset.width;choose($('widths'),w);};
 colors.forEach(([name,c],i)=>{
   const b=document.createElement('button');b.setAttribute('aria-label',name);
   b.style.setProperty('--paint',c);b.onclick=()=>{
     if(stroke)return;
     color=i;choose($('palette'),i);
     if(!['pen','bucket'].includes(tool))selectTool('pen');
   };
   $('palette').append(b);
 });
 stamps.forEach(({name,src},i)=>{
   const b=document.createElement('button');b.setAttribute('aria-label',name);
   b.innerHTML='<img alt="" draggable="false" src="'+src+'">';
   b.onclick=()=>{if(stroke)return;sticker=i;choose($('stickers'),i);};
   $('stickers').append(b);
 });
 choose($('widths'),w);choose($('palette'),color);choose($('stickers'),sticker);
 $('example').onclick=()=>{if(!stroke)$('reference').showModal();};
 $('finish').onclick=()=>$('reference').close();
 $('save').onclick=()=>{
   finish();const data=paper.toDataURL('image/png');
   $('downloadLink').href=$('copy').src=data;
   $('downloadLink').download=(book[page.index]?.name||'我的画')+'-'+Date.now()+'.png';
   $('result').showModal();
 };
 $('close').onclick=()=>$('result').close();
 for(const modal of document.querySelectorAll('dialog'))modal.onclick=e=>{if(e.target===modal)modal.close();};

 const snapshot=()=>paint.getImageData(0,0,side,side);
 function step(from,to){
   if(stroke||!from.length||opening)return;
   to.push(snapshot());paint.putImageData(from.pop(),0,0);
   dirty=true;draw();bars();remember();
 }
 $('undo').onclick=()=>step(past,future);$('redo').onclick=()=>step(future,past);
 // A pixel is queued at most once. The fixed outline remains a boundary after repeated fills.
 function bucket(x,y,source){
   const start=y*side+x;
   if(lineMap?.[start]){$('guide').textContent='点在线条里面试试';return false;}
   const c=colors[color][1],rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
   const image=new ImageData(new Uint8ClampedArray(source.data),side,side);
   const px=image.data,r=px[start*4],g=px[start*4+1],b=px[start*4+2];
   if(rgb[0]===r&&rgb[1]===g&&rgb[2]===b)return false;
   const q=new Int32Array(side*side),seen=new Uint8Array(q.length);
   let n=0;
   function add(i){
     if(seen[i]||lineMap?.[i])return;
     seen[i]=1;const k=i*4;
     if(Math.abs(px[k]-r)+Math.abs(px[k+1]-g)+Math.abs(px[k+2]-b)>55)return;
     q[n++]=i;px[k]=rgb[0];px[k+1]=rgb[1];px[k+2]=rgb[2];
   }
   add(start);
   for(let j=0;j<n;j++){
     const i=q[j];if(i%side)add(i-1);if(i%side!==side-1)add(i+1);
     if(i>=side)add(i-side);if(i<q.length-side)add(i+side);
   }
   paint.putImageData(image,0,0);return true;
 }
 function position(e){
   const rect=paper.getBoundingClientRect(),k=side/rect.width;
   return [Math.max(0,Math.min(side-1,Math.floor((e.clientX-rect.left)*k))),Math.max(0,Math.min(side-1,Math.floor((e.clientY-rect.top)*k)))];
 }
 function mark(x,y){
   const s=stroke;
   const size=(tool==='erase'?[26,62,115]:[8,25,53])[w];
   const length=Math.hypot(x-s.x,y-s.y);
   const count=tool==='rainbow'?Math.max(1,Math.ceil(length/5)):1;
   let ax=s.x,ay=s.y;
   for(let i=1;i<=count;i++){
     const bx=s.x+(x-s.x)*i/count,by=s.y+(y-s.y)*i/count;
     const c=tool==='erase'?'#ffffff':tool==='rainbow'?'hsl('+hue+',88%,55%)':colors[color][1];
     if(tool==='rainbow')hue=(hue+Math.max(1,length/count*.85))%360;
     paint.fillStyle=paint.strokeStyle=c;
     if(length===0){paint.beginPath();paint.arc(bx,by,size/2,0,Math.PI*2);paint.fill();}
     else{
       paint.lineCap='round';paint.lineJoin='round';paint.lineWidth=size;
       paint.beginPath();paint.moveTo(ax,ay);paint.lineTo(bx,by);paint.stroke();
     }
     ax=bx;ay=by;
   }
   s.x=x;s.y=y;
 }
 paper.onpointerdown=e=>{
   if(!page||stroke||!e.isPrimary||e.button!==0||opening)return;
   e.preventDefault();
   const [x,y]=position(e);paper.setPointerCapture(e.pointerId);
   stroke={x,y,id:e.pointerId,before:snapshot(),changed:true};
   $('guide').textContent=notes[tool];
   if(tool==='bucket')stroke.changed=bucket(x,y,stroke.before);
   else if(tool==='stick'){
     const size=[99,177,282][w],img=seal[sticker];
     if(img.complete&&img.naturalWidth)paint.drawImage(img,x-size/2,y-size/2,size,size);
     else stroke.changed=false;
   } else mark(x,y);
   draw();
 };
 paper.onpointermove=e=>{
   if(stroke?.id!==e.pointerId||tool==='bucket'||tool==='stick')return;
   e.preventDefault();
   const stream=e.getCoalescedEvents?.()||[];
   for(const sample of stream.length?stream:[e])mark(...position(sample));
   draw();
 };
 function finish(e){
   if(!stroke||(e&&stroke.id!==e.pointerId))return;
   if(e?.type==='pointerup'&&tool!=='bucket'&&tool!=='stick'){
     const [x,y]=position(e);
     if(stroke.x!==x||stroke.y!==y){mark(x,y);draw();}
   }
   if(stroke.changed){
     if(e?.type==='pointerup')window.GameSound?.play(tool==='stick'?'star':'pop');
     past.push(stroke.before);if(past.length>12)past.shift();future.length=0;dirty=true;
   }
   stroke=null;bars();remember();
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])paper.addEventListener(type,finish);
 window.addEventListener('blur',()=>finish());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish();});
 document.addEventListener('keydown',e=>{
   if(!page||document.querySelector('dialog[open]'))return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
     e.preventDefault();$(e.shiftKey?'redo':'undo').click();
   }
 });
})();
