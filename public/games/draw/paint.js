(() => {
 'use strict';
 const $=id=>document.getElementById(id),paper=$('paper'),ctx=paper.getContext('2d'),side=paper.width,
   book=window.puzzleBook,stamps=window.artStickers,M=window.ColorMix,store='rainbow-art:v1:';
 const MAX_DROPS=6;

 function surface(size=side){
   const c=document.createElement('canvas');c.width=c.height=size;
   return c.getContext('2d',{willReadFrequently:true});
 }
 const paint=surface(),ink=surface(),strokeMask=surface(),thumbnail=surface(220);

 // Paired with ColorMix pigment IDs so ratios & Chinese recipes match accurately
 const colors=[
   ['red','红色','#ef444d'],['orange','橙色','#ff8e24'],['yellow','黄色','#ffd829'],['green','绿色','#4fc95b'],
   ['cyan','青色','#00b596'],['sky','天蓝色','#45ccff'],['blue','蓝色','#2668f0'],['purple','紫色','#8e5ce6'],
   ['pink','粉色','#ff82b8'],['brown','棕色','#9c5c34'],['black','黑色','#222b4d'],['white','白色','#fffdf8']
 ];
 const notes={
   pen:'混色画笔：叠画两次就能调出新颜色！',
   bucket:'混色填色：点一下涂色，再点一次叠色变比例',
   rainbow:'动一动笔，颜色就会变',
   erase:'擦掉颜色，图案还在',
   stick:'选一张贴纸，再点画纸'
 };
 const photos=book.map(({src})=>{const img=new Image();img.src=src;return img;});
 const seal=stamps.map(({src})=>{const img=new Image();img.src=src;return img;});
 let tool='pen',color=0,w=1,sticker=0,mixMode=true,stroke=null,lineMap=null,page=null,opening=false,dirty=false,hue=336;
 // Maps flood-fill region pixel ID (minimum pixel index in component) -> pigment drop array
 let regionDrops=new Map();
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

 // Preserve solid navy contours. Add narrow contours wherever two flat colors meet.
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

 function setBadge(hexOrGradient,text){
   if($('mixBadge'))$('mixBadge').style.background=hexOrGradient;
   $('guide').textContent=text;
 }

 const RAINBOW_DOT='conic-gradient(#ef444d,#ffd829,#4fc95b,#2668f0,#8e5ce6,#ef444d)';

 function updateMixToggle(){
   const btn=$('mixToggle');
   if(!btn)return;
   btn.setAttribute('aria-pressed',String(mixMode));
   btn.textContent=mixMode?'🎨 混色':'🖌️ 覆盖';
   if(mixMode){
     setBadge(RAINBOW_DOT,tool==='bucket'?'混色填色：黄+蓝=绿，再点一次调比例！':'混色画笔：叠画两次就能调出新颜色！');
   }else{
     setBadge(colors[color][2],'覆盖模式：直接涂成「'+colors[color][1]+'」');
   }
 }
 $('mixToggle')?.addEventListener('click',()=>{
   if(stroke)return;
   mixMode=!mixMode;
   updateMixToggle();
 });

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
     regionDrops=new Map();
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
   if(mixMode&&(t==='pen'||t==='bucket')){
     setBadge(RAINBOW_DOT,notes[t]);
   }else{
     setBadge(colors[color][2],t==='bucket'?'覆盖填色：点图案里面直接换色':notes[t]);
   }
 }
 for(const b of $('tools').children)b.onclick=()=>selectTool(b.dataset.tool);

 function choose(el,j){
   [...el.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 for(const b of $('widths').children)b.onclick=()=>{if(stroke)return;w=+b.dataset.width;choose($('widths'),w);};
 colors.forEach(([,name,c],i)=>{
   const b=document.createElement('button');b.setAttribute('aria-label',name);
   b.style.setProperty('--paint',c);b.onclick=()=>{
     if(stroke)return;
     color=i;choose($('palette'),i);
     if(!['pen','bucket'].includes(tool))selectTool('pen');
     else setBadge(c,mixMode?'当前颜料：'+name+'（叠涂就能混色！）':'当前颜色：'+name);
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

 function cloneDrops(map){
   const copy=new Map();
   for(const [k,v] of map.entries())copy.set(k,v.slice());
   return copy;
 }
 const snapshot=()=>({pixels:paint.getImageData(0,0,side,side),drops:cloneDrops(regionDrops)});
 function step(from,to){
   if(stroke||!from.length||opening)return;
   to.push(snapshot());
   const s=from.pop();
   paint.putImageData(s.pixels,0,0);
   regionDrops=cloneDrops(s.drops);
   dirty=true;draw();bars();remember();
 }
 $('undo').onclick=()=>step(past,future);$('redo').onclick=()=>step(future,past);

 // Flood fill with real pigment mixing & ratio memory per region!
 function bucket(x,y,source){
   const start=y*side+x;
   if(lineMap?.[start]){setBadge(colors[color][2],'点在线条里面试试');return false;}
   const [pigId,pigName,pigHex]=colors[color];
   const image=new ImageData(new Uint8ClampedArray(source.data),side,side);
   const px=image.data,r0=px[start*4],g0=px[start*4+1],b0=px[start*4+2];
   const isWhitePaper=r0>242&&g0>242&&b0>242;

   // Find connected component first so we can identify the region stably by its min pixel index
   const q=new Int32Array(side*side),seen=new Uint8Array(q.length);
   let n=0,minIdx=start;
   function add(i){
     if(seen[i]||lineMap?.[i])return;
     seen[i]=1;const k=i*4;
     if(Math.abs(px[k]-r0)+Math.abs(px[k+1]-g0)+Math.abs(px[k+2]-b0)>55)return;
     if(i<minIdx)minIdx=i;
     q[n++]=i;
   }
   add(start);
   for(let j=0;j<n;j++){
     const i=q[j];if(i%side)add(i-1);if(i%side!==side-1)add(i+1);
     if(i>=side)add(i-side);if(i<q.length-side)add(i+side);
   }
   if(n===0)return false;

   let fillRgb,badgeHex,msg;
   if(!mixMode||isWhitePaper){
     fillRgb=M.hexToRgb(pigHex);
     if(fillRgb[0]===r0&&fillRgb[1]===g0&&fillRgb[2]===b0&&!mixMode)return false;
     regionDrops.set(minIdx,[pigId]);
     badgeHex=pigHex;
     msg=isWhitePaper&&mixMode
       ?pigName+'！再点别的颜色试试混色'
       :'涂成了「'+pigName+'」';
   }else{
     const prev=regionDrops.get(minIdx);
     if(prev&&prev.length){
       const next=prev.length>=MAX_DROPS?prev.slice(1).concat(pigId):prev.concat(pigId);
       regionDrops.set(minIdx,next);
       const res=M.describeMix(next);
       fillRgb=M.hexToRgb(res.hex);
       badgeHex=res.hex;
       msg=res.formula+' → '+res.name+'（'+next.length+'/'+MAX_DROPS+'）';
     }else{
       // Fallback for untracked regions (e.g., reloaded saved PNG or brush-painted area)
       const inc=M.hexToRgb(pigHex);
       fillRgb=M.mixRGB(r0,g0,b0,inc[0],inc[1],inc[2],0.48);
       badgeHex=M.rgbToHex(...fillRgb);
       regionDrops.delete(minIdx);
       msg='混出了「'+M.nameFromHex(badgeHex)+'」！再点还能调比例';
     }
   }

   for(let j=0;j<n;j++){
     const k=q[j]*4;
     px[k]=fillRgb[0];px[k+1]=fillRgb[1];px[k+2]=fillRgb[2];px[k+3]=255;
   }
   paint.putImageData(image,0,0);
   setBadge(badgeHex,msg);
   return true;
 }

 function position(e){
   const rect=paper.getBoundingClientRect(),k=side/rect.width;
   return [Math.max(0,Math.min(side-1,Math.floor((e.clientX-rect.left)*k))),Math.max(0,Math.min(side-1,Math.floor((e.clientY-rect.top)*k)))];
 }

 // Smooth dirty-bbox wet-on-wet blending for pen strokes:
 // Each stroke paints into strokeMask once, then blends against stroke.before.
 // That keeps a single drag completely smooth and streak-free while crossing
 // strokes or painting twice shifts the pigment ratio cleanly!
 function blendDirtyBox(x0,y0,x1,y1,brushRgb){
   const pad=Math.ceil(([10,28,58][w])/2)+3;
   const bx=Math.max(0,Math.floor(Math.min(x0,x1))-pad);
   const by=Math.max(0,Math.floor(Math.min(y0,y1))-pad);
   const bw=Math.min(side-bx,Math.ceil(Math.abs(x1-x0))+pad*2);
   const bh=Math.min(side-by,Math.ceil(Math.abs(y1-y0))+pad*2);
   if(bw<=0||bh<=0)return;

   const baseData=stroke.before.pixels.data;
   const maskData=strokeMask.getImageData(bx,by,bw,bh).data;
   const outImg=paint.getImageData(bx,by,bw,bh);
   const out=outImg.data;
   let sampleMixed=null;

   for(let row=0;row<bh;row++){
     const globalRow=(by+row)*side;
     for(let col=0;col<bw;col++){
       const mi=(row*bw+col)*4;
       const ma=maskData[mi+3];
       if(ma===0)continue;
       const gi=(globalRow+bx+col)*4;
       const br=baseData[gi],bg=baseData[gi+1],bb=baseData[gi+2];
       const alpha=ma/255;
       const mixed=M.mixRGB(br,bg,bb,brushRgb[0],brushRgb[1],brushRgb[2],0.5);
       if(!sampleMixed&&!(br>246&&bg>246&&bb>246)&&alpha>0.85)sampleMixed=mixed;
       if(alpha>=0.99){
         out[mi]=mixed[0];out[mi+1]=mixed[1];out[mi+2]=mixed[2];out[mi+3]=255;
       }else{
         out[mi]=Math.round(br*(1-alpha)+mixed[0]*alpha);
         out[mi+1]=Math.round(bg*(1-alpha)+mixed[1]*alpha);
         out[mi+2]=Math.round(bb*(1-alpha)+mixed[2]*alpha);
         out[mi+3]=255;
       }
     }
   }
   paint.putImageData(outImg,bx,by);
   if(sampleMixed){
     const hx=M.rgbToHex(...sampleMixed);
     stroke.lastMixHex=hx;
   }
 }

 function mark(x,y){
   const s=stroke;
   const size=(tool==='erase'?[26,62,115]:[10,28,58])[w];
   const ax=s.x,ay=s.y;

   if(tool==='pen'&&mixMode){
     // Draw opaque stroke onto strokeMask, then Beer-Lambert blend dirty bbox
     strokeMask.fillStyle=strokeMask.strokeStyle='#ffffff';
     strokeMask.lineCap='round';strokeMask.lineJoin='round';strokeMask.lineWidth=size;
     if(ax===x&&ay===y){
       strokeMask.beginPath();strokeMask.arc(x,y,size/2,0,Math.PI*2);strokeMask.fill();
     }else{
       strokeMask.beginPath();strokeMask.moveTo(ax,ay);strokeMask.lineTo(x,y);strokeMask.stroke();
     }
     blendDirtyBox(ax,ay,x,y,s.brushRgb);
     s.x=x;s.y=y;
     return;
   }

   const length=Math.hypot(x-ax,y-ay);
   const count=tool==='rainbow'?Math.max(1,Math.ceil(length/5)):1;
   let px=ax,py=ay;
   for(let i=1;i<=count;i++){
     const bx=ax+(x-ax)*i/count,by=ay+(y-ay)*i/count;
     const c=tool==='erase'?'#ffffff':tool==='rainbow'?'hsl('+hue+',88%,55%)':colors[color][2];
     if(tool==='rainbow')hue=(hue+Math.max(1,length/count*.85))%360;
     paint.fillStyle=paint.strokeStyle=c;
     if(length===0){paint.beginPath();paint.arc(bx,by,size/2,0,Math.PI*2);paint.fill();}
     else{
       paint.lineCap='round';paint.lineJoin='round';paint.lineWidth=size;
       paint.beginPath();paint.moveTo(px,py);paint.lineTo(bx,by);paint.stroke();
     }
     px=bx;py=by;
   }
   s.x=x;s.y=y;
 }

 paper.onpointerdown=e=>{
   if(!page||stroke||!e.isPrimary||e.button!==0||opening)return;
   e.preventDefault();
   const [x,y]=position(e);paper.setPointerCapture(e.pointerId);
   const before=snapshot();
   stroke={x,y,id:e.pointerId,before,changed:true,brushRgb:M.hexToRgb(colors[color][2]),lastMixHex:null};
   if(tool==='pen'&&mixMode)strokeMask.clearRect(0,0,side,side);
   if(tool==='bucket')stroke.changed=bucket(x,y,before.pixels);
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
     if(tool==='pen'&&mixMode&&stroke.lastMixHex){
       setBadge(stroke.lastMixHex,'混出了「'+M.nameFromHex(stroke.lastMixHex)+'」！再叠画一次可调比例');
     }else if(tool==='pen'&&!mixMode){
       setBadge(colors[color][2],'覆盖画笔：'+colors[color][1]);
     }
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
 updateMixToggle();
})();
