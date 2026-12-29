(()=>{
'use strict';
const $=id=>document.getElementById(id),R=Reef,{maps,friends,clamp}=Tide;
const c=$('sea').getContext('2d',{alpha:false}),f=$('fx').getContext('2d'),app=$('app');
let w,h,lane,unit,px,py,heroX,horizon,wide,gl,stage,cam,actors={},sprites={},particles=[],last=performance.now(),clock=0;
let s=null,mode='home',saved={},idx=0,notice=0,art,swimmer=null,keyboard=false;
const key='ocean.reef.v1';
try{saved=JSON.parse(localStorage.getItem(key))||{};idx=maps[saved.level]?.id||0}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({...saved,level:idx}))}catch{}}
function ping(type){window.GameSound?.play(type)}
function switchMode(to){
 mode=to;app.dataset.mode=to;$('dialog').hidden=['home','play'].includes(to);
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
 release();last=performance.now()
}
function label(t,d=2){$('bubbleTip').textContent=t;notice=d}
function home(){
 switchMode('home');s=null;particles=[];art=R.panorama(idx);$('spot').textContent='第 '+(idx+1)+' 关　'+maps[idx].name;save()
}
function start(n){
 idx=n;resize();switchMode('play');art=R.panorama(idx);s=Tide.journey(idx,event);particles=[];
 $('title').textContent=(idx+1)+' · '+s.map.name;
 label('收集星星，躲开粉色水母',3.3);hud();save()
}
function hud(){
 const life=$('hearts');
 if(life.dataset.hearts!==String(s.hearts)){
  life.dataset.hearts=s.hearts;life.innerHTML=[0,1,2].map(i=>'<span class="'+(i<s.hearts?'':'empty')+'">♥</span>').join('');
  life.setAttribute('aria-label',s.hearts+' 颗心')
 }
 const ink=$('ink'),energy=$('energy'),text=s.charge===8?'点我！':Math.floor(s.charge)+' / 8';
 if(energy.textContent!==text)energy.textContent=text;
 ink.style.setProperty('--fill',s.charge/8*100+'%');ink.classList.toggle('ready',s.charge===8);
 if($('score').textContent!=='★ '+s.count)$('score').textContent='★ '+s.count;
 document.querySelector('#track i').style.width=100*s.t/s.map.length+'%';
 if(notice<=0&&$('bubbleTip').textContent)label('',0);
}
function dialog(title,body,actions){
 $('panel').innerHTML='<h2>'+title+'</h2>'+body+'<div class="choices"></div>';
 for(const [text,fn,style='ice'] of actions){
  const b=document.createElement('button');b.className=style;b.textContent=text;b.onclick=()=>{ping('button');fn()};$('panel').querySelector('.choices').append(b)
 }
 $('panel').scrollTop=0
}
function choose(){
 switchMode('maps');
 dialog('想去哪片海？','<div id="maps"></div>',[['回到首页',home]]);
 for(const m of maps){
  const b=document.createElement('button'),cv=document.createElement('canvas');cv.width=356;cv.height=182;
  const ctx=cv.getContext('2d'),temp=R.panorama(m.id,true);R.drawSea(ctx,356,182,temp,.5,0,false);
  b.append(cv);b.append(document.createTextNode((m.id+1)+' · '+m.name));
  if(saved[m.id]){const stars=document.createElement('b');stars.textContent='★'.repeat(saved[m.id]);b.append(stars)}
  b.classList.toggle('selected',m.id===idx);
  b.onclick=()=>{ping('button');start(m.id)};$('maps').append(b)
 }
}
function pause(){
 if(mode!=='play')return;switchMode('paused');
 dialog('休息一下','<p>按住屏幕往上游，松手慢慢下潜。<br>游满 8 秒，点喷墨赶跑鲨鱼。<br>碰到伙伴的泡泡，就能请它帮忙！</p>',[['选关',choose],['重玩',()=>start(idx)],['继续游',()=>switchMode('play'),'gold']])
}
function finish(ok){
 switchMode(ok?'won':'lost');
 if(ok){
  saved[idx]=Math.max(saved[idx]||0,s.rate);save();
  const all=maps.every(m=>saved[m.id]>0);
  const crew='<div class="crew">'+['octopus',...s.help].map(id=>'<img width="80" height="80" src="portraits/'+id+'.webp" alt="'+(id==='octopus'?'小章鱼':friends[id][0])+'">').join('')+'</div>';
  dialog(idx===7&&all?'八片海都游过啦！':s.map.name+'过关啦！',crew+'<div class="rate">'+'★'.repeat(s.rate)+'☆'.repeat(3-s.rate)+'</div><p>星星 '+s.count+' / '+s.all+'　·　喷墨 '+s.casts+' 次<br>好伙伴　'+s.help.map(k=>friends[k][0]).join('、')+'</p>',[['选关',choose],['再玩',()=>start(idx)],[idx<7?'下一关':'回到首页',()=>idx===7?(idx=0,home()):start(idx+1),'gold']])
 }else dialog('鲨鱼追上来啦！','<p>粉色水母会让你慢下来。<br>等喷墨按钮亮起来，点一下就能冲过去！</p>',[['选关',choose],['再试一次',()=>start(idx),'gold']])
}
function event(name,o){
 ping(name);
 if(o)burst(heroX+(o.at-s.t)*horizon,py+s.lane(o)*lane,name==='star'?'#ffdf39':'#f8fffe',name==='star'?6:13);
 switch(name){
  case 'spray':label('噗！鲨鱼看不见啦！',2.2);break;
  case 'ready':label('墨汁满啦，点右下角！',2.6);break;
  case 'bump':label(s.hearts===1?'只剩一颗心，快躲开水母！':'哎呀，碰到水母啦！',1.65);break;
  case 'block':label('护盾挡住了水母！',1.5);break;
  case 'help':{const [who,move,why]=friends[o.name];label(who+'来啦！'+(o.name==='clownfish'&&!o.addedLife?'送你一层护盾':why),2.35);break}
  case 'won':case 'lost':finish(name==='won');break;
 }
}
function burst(x,y,color,n){
 for(let j=0;j<n;j++)particles.push({x,y,color,vx:(Math.random()-.5)*4.6,vy:-1.3+(Math.random()-.5)*4.9,t:.48+Math.random()*.3})
}
function release(){swimmer=null;keyboard=false;if(s)s.press(false)}
$('swim').onpointerdown=e=>{
 e.preventDefault();if(mode!=='play'||swimmer!==null)return;
 swimmer=e.pointerId;e.currentTarget.setPointerCapture(swimmer);s.press(true)
};
$('swim').onlostpointercapture=$('swim').onpointerup=$('swim').onpointercancel=e=>{if(e.pointerId===swimmer){swimmer=null;if(!keyboard)s?.press(false)}};
function ink(){
 if(mode!=='play')return;
 if(!s.spray())label('再游 '+Math.ceil(8-s.charge)+' 秒就能喷墨',1)
}
// Secondary fingers do not dispatch a click. Trigger on press while the other hand swims.
$('ink').onpointerdown=e=>{e.preventDefault();ink()};
$('ink').onclick=e=>{if(e.detail===0)ink()};$('pause').onclick=pause;$('choose').onclick=()=>{ping('button');choose()};$('go').onclick=()=>{ping('button');start(idx)};
if(location.protocol==='file:')$('hub').style.display='none';
window.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyP'){if(mode==='paused')switchMode('play');else if(mode==='maps')home();else pause();return}
 if(e.code==='Space'&&mode==='home'&&document.activeElement===document.body){e.preventDefault();$('go').click();return}
 if(mode!=='play')return;
 if(['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();keyboard=true;s.press(true)}
 if(['KeyX','KeyI','Enter','ArrowDown'].includes(e.code)){e.preventDefault();ink()}
});
window.addEventListener('keyup',e=>{if(['Space','ArrowUp','KeyW'].includes(e.code)){keyboard=false;if(swimmer===null)s?.press(false)}});
window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
document.addEventListener('contextmenu',e=>e.preventDefault());
function init(){
 try{
  gl=new THREE.WebGLRenderer({canvas:$('cast'),alpha:true,antialias:true,powerPreference:'low-power'});
  stage=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,8000);cam.position.z=4000;
  stage.add(new THREE.HemisphereLight(0xfffeff,0xb6d7ff,1.45));
  const key=new THREE.DirectionalLight(0xfff4dc,1.5);key.position.set(-4,6,6);stage.add(key);
  const rim=new THREE.DirectionalLight(0x7defff,1.12);rim.position.set(2,4,-5);stage.add(rim);
  for(const k of ['shark','octopus',...Object.keys(friends)]){const actor=SeaAnimal(k);stage.add(actor);actors[k]=actor}
  resize();previous=0;$('cast').hidden=false;
  $('cast').addEventListener('webglcontextlost',e=>{e.preventDefault();backup()})
 }catch(e){backup()}
}
// Neither Three.js nor the optional models can delay the first turn.
function portrait(k){
 if(!sprites[k]){
  const img=new Image();sprites[k]=img;img.src='portraits/'+k+'.webp'
 }
 return sprites[k]
}
function backup(){
 gl=null;$('cast').hidden=true;previous=0;
 portrait('shark');portrait('octopus')
}
function enhance(){
 const load=(src,next)=>{
  const js=document.createElement('script');js.src=src;js.fetchPriority='low';
  js.onload=next;js.onerror=backup;document.head.append(js)
 };
 load('three.js',()=>{if(window.THREE)load('animals.js',()=>{if(window.SeaAnimal)init()})});

}
// A missing portrait should never hide the player or a helper.
function token(k,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size);
 c.fillStyle=k==='octopus'?'#ff634c':k==='shark'?'#3672ae':'#ffc847';
 c.strokeStyle='#fff';c.lineWidth=.055;
 if(k==='octopus'){
  for(let j=-2;j<=2;j++){c.beginPath();c.ellipse(j*.26,.45,.15,.32,-.19*j,0,Math.PI*2);c.fill()}
 }else{
  c.beginPath();c.moveTo(-.5,0);c.lineTo(-1.27,-.48);c.lineTo(-1.27,.48);c.fill()
 }
 c.beginPath();c.ellipse(0,0,k==='octopus'?.73:1,.62,0,0,Math.PI*2);c.fill();c.stroke();
 for(let i of [0,.42]){
  c.fillStyle='#fff';c.beginPath();c.arc(i,-.07,.17,0,Math.PI*2);c.fill();
  c.fillStyle='#17345b';c.beginPath();c.arc(i+.035,-.06,.085,0,Math.PI*2);c.fill()
 }
 c.restore()
}
function resize(){
 w=app.clientWidth;h=app.clientHeight;wide=w>h;
 const scale=Math.min(2,devicePixelRatio||1,1850/Math.max(w,h));unit=Math.min(h*.103,w*(wide?.069:.078));
 for(const cc of [c,f]){cc.canvas.width=w*scale;cc.canvas.height=h*scale;cc.setTransform(scale,0,0,scale,0,0)}
 if(gl){gl.setPixelRatio(Math.min(1.55,scale));gl.setSize(w,h,false);cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix()}
 heroX=w*(wide?.347:.369);px=heroX;py=Math.max((wide?64:112)+unit*.55,h*(wide?.232:.21));
 lane=Math.max(h*.34,h-py-Math.max(wide?62:152,h*.211));
 horizon=(w-heroX)/(3.95-idx*.152);
}
function animal(k,x,y,size,tilt,mood='normal'){
 if(gl){
  const a=actors[k];a.visible=true;a.userData.swim(clock,mood);
  a.position.set(x-w/2,h/2-y,k==='octopus'?3:0);a.rotation.z=tilt;a.scale.setScalar(size);
 }else{
  const img=portrait(k==='shark'&&mood==='inked'?'dizzy':k);
  if(img?.naturalWidth){const d=(k==='shark'?3.6:2.32)*size;c.save();c.translate(x,y);c.rotate(-tilt);c.drawImage(img,-d/2,-d/2,d,d);c.restore()}else token(k,x,y,size)
 }
}
function front(){
 const u=Math.min(w*(wide?.15:.20),h*(wide?.215:.199)),drift=Math.sin(clock*1.65),center=h*(wide?.488:.46);
 const sx=w*(wide?.294:.342)+u*.045*Math.cos(clock*1.55),sy=center+u*((wide?.14:.56)+.073*drift),ox=w*(wide?.665:.69)+u*.07*drift,oy=center-u*((wide?.012:.63)+.078*drift);
 animal('shark',sx,sy,u*.794,.096+.063*Math.cos(clock));
 animal('octopus',ox,oy,u*.906,-.092+.1*Math.sin(clock*1.3),'happy');
 for(let i=0;i<10;i++){
  const a=(clock*.66+i*.17)%1;R.bubble(c,ox-u*(.54+a*.76),oy+u*(.04+Math.sin(i*19)*.22-.33*a),u*(.023+.05*a),1-a)
 }
 for(let i=0;i<3;i++)R.star(c,ox+u*(.93+i*(wide?.23:.20)),oy+u*(.16-i*.22+Math.sin(clock*2+i)*.05),u*(.088+i*.012),.24*Math.sin(i+clock*2));
}
function race(dt){
 const y=py+s.y*lane,U=unit,boost=s.ink||s.safe>0&&s.hit<=0;
 const evade=clamp(0,Math.min((3.15-s.ink)*2.1,s.ink),1),stunned=s.stun>0?Math.min(1,s.stun,(3.4-s.stun)*3):0;
 const gap=U*(2.24+.37*(s.hearts-1)+evade*1.36+.68*stunned);
 const sx=Math.max(-U*.4,heroX-gap),sy=clamp(py-.39*U,y+(py+lane/2-y)*.22+Math.sin(4*clock)*U*.23-(s.buddy==='whale'?stunned*1.42*U:0),py+lane+.5*U);
 const kick=Math.sin(s.t*6.4);
 // Fetch only the next helper if the 3D cast is still unavailable.
 if(!gl){
  if(s.charge>=5)portrait('dizzy');
  for(const o of s.items)if(o.type==='friend'&&!o.used&&o.at-s.t<5)portrait(o.name)
 }
 if(s.buddy==='dolphin'){
  for(let j=0;j<8;j++){
   const x=((s.t*2+j*.327)%1)*-w+w;
   R.line(c,'#e1ffff91',U*.05,x,y+U*Math.sin(j*6.9),x+U*.82,y+U*Math.sin(j*6.9));
  }
 }
 animal('shark',sx,sy,U*1.035,(s.stun>0?.25*kick:.044*kick)-evade*.28,s.ink?'inked':s.stun?'scared':'normal');
 animal('octopus',heroX,y,U*(s.hit>0?.85+.06*kick:.91),-s.vy*.49,s.hit?'scared':boost?'happy':'normal');
 if(s.shield||boost){
  const r=U*(.95+.04*Math.sin(clock*6));R.bubble(f,heroX,y,r);f.strokeStyle=s.shield?'#a2ff68':'#fffca2';f.lineWidth=3;f.stroke()
 }
 for(let i=0;i<11;i++){
  const a=(clock*.99+i*.219)%1;R.bubble(c,heroX-(.4+a*1.45)*U,y+U*(Math.sin(i*79)*.26-a*.35),U*(.02+a*.076),.93-a*.86)
 }
 if(s.ink){
  const spent=3.15-s.ink;
  for(let i=0;i<25;i++){
   const v=clamp(0,(spent-i*.012)*1.87,1),q=clamp(0,s.ink*1.65,1);
   if(v<=0)continue;
   const x=heroX-.49*U+(sx+U*1.08-heroX+.49*U)*v+Math.sin(i*11)*v*U*.55;
   const yy=y+(sy-y)*v+Math.cos(i*5+clock)*U*.66*v;
   const r=q*U*(.075+.39*v)*(1-.2*Math.sin(i*7));
   f.globalAlpha=(1-.59*v)*q;R.oval(f,x,yy,r*1.17,r,'#231853');f.globalAlpha=1;
  }
 }
 if(s.buddy){
  const t=3.4-s.timeLeft,k=s.buddy,appear=Math.min(1,t*3,s.timeLeft*2);
  const tail=k==='crab',ax=tail?Math.max(U*.8,sx-U):heroX+1.21*U+Math.sin(4*t)*U*.18;
  const ay=tail?sy+.56*U:y+(s.y>.57?-1.12:1.12)*U;
  animal(k,ax,ay,U*appear*(k==='puffer'&&t<1?1:.71),Math.sin(5*t)*.16,'happy');
  if(k==='whale')for(let j=0;j<13;j++)R.bubble(c,sx+U*.19*Math.sin(j),sy+U*(.5+((j*.39-clock*2)%2+2)%2),U*.14)
 }
 for(const o of s.items){
  if(o.used||o.at-s.t< -.4)continue;
  const x=heroX+(o.at-s.t)*horizon,b=py+s.lane(o)*lane;
  if(x>w+U*1.5)break;
  if(o.type==='jelly')R.jelly(c,x,b,.56*U,s.t+o.at);
  else if(o.type==='star')R.star(c,x,b+Math.sin(s.t*3+o.at*4)*U*.044,.298*U,Math.sin(o.at+s.t*3)*.24);
  else if(s.buddy!==o.name){
   R.bubble(c,x,b,.93*U);c.lineWidth=3;c.strokeStyle='#ffef9e';c.stroke();
   animal(o.name,x,b,U*.795,.09*Math.sin(s.t*3),'happy');
   R.spark(f,x+.53*U,b-.62*U,.2*U)
  }
 }
 if(s.map.length-s.t<4){
  const x=heroX+(s.map.length-s.t)*horizon;
  for(let i=0;i<13;i++)R.bubble(c,x+Math.sin(i*.6)*U*.18,py+lane*i/12,U*.22);
  R.star(c,x,py+lane*.5,U*.78)
 }
 for(const p of particles){p.t-=dt;p.x+=p.vx*U*dt;p.y+=p.vy*U*dt;p.vy+=dt*6;R.spark(f,p.x,p.y,U*p.t*.19,p.color)}
 particles=particles.filter(p=>p.t>0)
}
let previous=0;
function loop(now){
 requestAnimationFrame(loop);
 const dt=clamp(0,(now-last)/1000,.1);last=now;
 if(document.hidden)return;
 if(mode==='play'){notice-=dt;s.advance(dt);hud()}
 if(mode!=='play'&&mode!=='home'&&previous===mode)return;
 previous=mode;clock+=dt;
 f.clearRect(0,0,w,h);if(gl)for(const a of Object.values(actors))a.visible=false;
 R.drawSea(c,w,h,art,clock,s?s.t:clock*.14,!s);
 if(s)race(dt);else front();
 if(gl)gl.render(stage,cam);
 if(app.hasAttribute('data-boot')){
  app.removeAttribute('data-boot');setTimeout(enhance,80)
 }
}
window.addEventListener('resize',()=>{resize();previous=0});backup();home();resize();requestAnimationFrame(loop);
})();
