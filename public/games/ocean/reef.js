/* Layered paper-cut reefs. Cache the dense silhouettes offscreen and scroll by depth. */
(()=>{
'use strict';
const TAU=2*Math.PI, sin=Math.sin,cos=Math.cos;
function buf(w,h,thumb){
 const c=document.createElement('canvas'),scale=thumb?.25:1;
 c.width=w*scale;c.height=h*scale;
 const ctx=c.getContext('2d');ctx.scale(scale,scale);return ctx
}
function oval(c,x,y,rx,ry,col,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fill()}
function poly(c,p,col){c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
function line(c,col,w,...p){c.beginPath();c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
function gradient(c,y,h,...cols){const g=c.createLinearGradient(0,y,0,h);cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g}
function bubble(c,x,y,r,a=1){
 c.save();c.globalAlpha*=a;oval(c,x,y,r,r,'#b8fcff20');c.lineWidth=Math.max(.7,r*.057);c.strokeStyle='#ccffff9e';c.stroke();
 c.beginPath();c.arc(x,y,r*.8,3.76,4.58);c.strokeStyle='#fff';c.lineWidth=r*.116;c.lineCap='round';c.stroke();
 oval(c,x+r*.52,y+r*.48,r*.18,r*.08,'#b5ffffdf',-.61);c.restore()
}
function spark(c,x,y,r,col='#fffeed'){
 c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+.15*r,y-.08*r,x+.8*r,y);c.quadraticCurveTo(x+.16*r,y+.12*r,x,y+r);c.quadraticCurveTo(x-.15*r,y+.13*r,x-.8*r,y);c.quadraticCurveTo(x-.13*r,y-.1*r,x,y-r);c.fillStyle=col;c.fill()
}
function star(c,x,y,r,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);
 const p=[];for(let i=0;i<10;i++){const b=i*Math.PI/5,rr=r*(i%2?.53:.93);p.push(rr*sin(b),-rr*cos(b))}
 c.lineJoin='round';poly(c,p,'#f68f24');c.lineWidth=r*.27;c.strokeStyle='#fff6bf';c.stroke();
 c.translate(0,-r*.05);poly(c,p,gradient(c,-r,r,'#fffbb5','#ffdc20','#ff9b00'));c.lineWidth=r*.126;c.strokeStyle='#ffcd26';c.stroke();
 oval(c,-.2*r,-.19*r,.16*r,.085*r,'#ffffffca',-.48);c.restore()
}
function jelly(c,x,y,r,t,evil=true,col='#ff579b'){
 c.save();c.translate(x,y);c.scale(r,r);const body=gradient(c,-.94,.44,'#ffe2f8',col,'#ac2696');
 for(let i=-2;i<3;i++){const a=i*.31,b=.122*sin(t*5+i);line(c,'#7a327e',.192,a,0,a-b,.4,a+b,.72-.08*Math.abs(i));line(c,'#ffabdb',.125,a,0,a-b,.4,a+b,.72-.08*Math.abs(i))}
 c.scale(1+.045*sin(5*t),1-.04*sin(5*t));c.beginPath();c.moveTo(-1,.11);c.bezierCurveTo(-1,-1.39,1,-1.39,1,.11);for(let i=0;i<4;i++)c.quadraticCurveTo(.75-i*.5,.42,.5-i*.5,.11);
 c.closePath();c.fillStyle=body;c.fill();c.lineWidth=.063;c.strokeStyle='#ffe8f8';c.stroke();
 for(let i=0;i<3;i++)oval(c,-.5+i*.35,-.66-.08*sin(i*2),.12,.064,'#ffffff8f',-.35+i*.23);
 if(evil){
  for(const a of [-1,1]){oval(c,a*.36,-.27,.165,.2,'white');oval(c,a*.33,-.255,.086,.128,'#462352');line(c,'#6d2159',.075,.21*a,-.41,.53*a,-.55)}
  line(c,'#591746',.056,-.12,.002,0,-.066,.12,.002);
 }
 c.restore()
}
function coral(c,x,y,s,col,phase){
 c.save();c.translate(x,y);c.scale(s,s);
 const form=[0,0,2,-48,16,-78,11,-117,19,-148];
 const branches=[form,[4,-68,-21,-83,-27,-117],[13,-109,41,-119,46,-142],[0,-32,-35,-43,-50,-58,-49,-80],[-47,-62,-70,-66,-77,-88],[5,-52,42,-63,57,-94],[41,-65,73,-72,81,-92],[14,-82,27,-94]];
 for(let i=0;i<branches.length;i++){
  const b=branches[i];line(c,col,i?13:20,...b);line(c,'#ffffff47',i?3:5,...b.map((n,k)=>n-(k%2?2:3)));
  const a=b.at(-2),v=b.at(-1);oval(c,a,v,7,7,col);oval(c,a-1,v-2,4,3,'#fff5d16b')
 }
 c.restore()
}
function kelp(c,x,y,s,col,seed){
 c.save();c.translate(x,y);c.scale(s,s);
 for(let i=0;i<6;i++){
  const f=seed+i*1.33,k=sin(f)*48,h=75+90*Math.abs(cos(f));c.save();c.rotate((i-2.5)*.32);
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-32,-h*.42,k-34,-h*.78,k,-h);c.bezierCurveTo(k-2,-h*.76,45,-h*.37,0,0);c.fillStyle=col;c.fill();
  c.strokeStyle='#f2ffff29';c.lineWidth=4;c.beginPath();c.moveTo(0,-6);c.quadraticCurveTo(7,-h*.62,k,-h+12);c.stroke();c.restore()
 }c.restore()
}
function crystal(c,x,y,s,col){
 c.save();c.translate(x,y);c.scale(s,s);
 for(let i=-2;i<=2;i++){c.save();c.rotate(i*.32);let h=158-34*Math.abs(i);poly(c,[-18,0,-21,30-h,0,-h,19,30-h,14,0],col);poly(c,[-16,0,-21,30-h,0,-h,-4,-22],'#ffffff85');poly(c,[0,-h,19,30-h,-4,40-h],'#eeeaffcc');c.restore()}
 c.restore()
}
function landmark(c,id,x,y,s,p){
 c.save();c.translate(x,y);c.scale(s,s);
 if(id===2){
  c.rotate(-.17);const wood='#885053';
  line(c,wood,9,-17,6,-17,-195);line(c,'#a8634a',7,-77,-171,57,-171);
  poly(c,[-67,-166,38,-166,69,-85,17,-91,-5,-77,-51,-83,-35,-93,-72,-88,-54,-111],'#ffde9a');
  poly(c,[-124,-68,105,-68,62,5,-65,6],'#75444d');line(c,'#e39248',10,-120,-62,105,-62);
  for(let i=-1;i<=1;i++){oval(c,47*i,-37,14,14,'#ffbb55');oval(c,47*i,-37,9,9,'#392e4b')}
  poly(c,[-13,-195,36,-182,-13,-174],'#fc7254')
 }else if(id===7){
  for(let i=-1;i<=1;i++){const h=i===0?160:102,x=i*62;c.fillStyle='#ffebc0';c.fillRect(x-27,-h,54,h);poly(c,[x-40,-h,x,-h-68,x+40,-h],'#ff6c95');oval(c,x,-h-67,10,10,'#ffe977');oval(c,x,-h+34,11,17,'#7c68ae');}
  oval(c,0,-12,29,46,'#5e5892');oval(c,0,-233,22,22,'#fff1e3');oval(c,-6,-240,7,6,'white')
 }else if(id===6){
  poly(c,[-178,12,-54,-155,44,-155,155,14],'#452653');poly(c,[-84,-113,-53,-157,44,-157,93,-87,43,-113,30,-55,4,-130,-22,-98,-35,-142],p[4]);oval(c,-5,-153,49,10,'#ffdc63');
  for(let j=0;j<8;j++) oval(c,38*sin(j*2),-170-j*12,7-j*.6,7-j*.6,'#ffab43')
 }else if(id===5){
  for(let j=-1;j<2;j++){c.save();c.translate(75*j,0);c.rotate(.23*j);line(c,'#fff6cf',12,0,0,0,-120);oval(c,0,-120,47,47,j?'#76efdd':'#ff709d');c.beginPath();for(let i=0;i<130;i++)c.lineTo(.317*i*cos(i*.12),-120+.317*i*sin(i*.12));c.lineWidth=9;c.strokeStyle='#fffada';c.stroke();c.restore()}
 }else if(id===3){for(let n=0;n<3;n++)jelly(c,80*n-76,-90-74*n,34+8*n,n,false,'#91ffee')}
 else if(id===4)crystal(c,0,0,1.7,p[4]);
 else if(id===1)kelp(c,0,0,1.65,p[4],5);
 else coral(c,0,0,1.3,p[4],2);
 c.restore()
}
function panorama(id,thumb=false){
 const p=Tide.maps[id].colors;let seed=(id+2)*5563;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const W=1440,H=800, sky=buf(W,H,thumb),mid=buf(W,H,thumb),bed=buf(W,H,thumb);
 let c=sky;
 c.fillStyle=gradient(c,-22,950,...p.slice(0,4));c.fillRect(0,0,W,H);
 const flare=c.createRadialGradient(705,-100,25,705,-100,680);flare.addColorStop(0,'#fffed2bd');flare.addColorStop(1,'#cffeff00');c.fillStyle=flare;c.fillRect(0,0,W,H);
 for(let i=0;i<32;i++){
  const x=rand()*1650-90,w=rand()*90+4;
  poly(c,[x,-30,x+w,-20,x+w-165,670,x-305,670],gradient(c,0,590,'#fffeed26','#ffffff00'));
 }
 for(let j=0;j<150;j++){const x=W*rand(),y=rand()**2*76;oval(c,x,y,rand()*108+8,1+rand()*4,'#e6fff738',sin(x)*.05)}
 for(let j=0;j<290;j++){const r=rand()**3*2.5+.5;oval(c,rand()*W,rand()*H,r,r,'#d9ffff51')}
 c=mid;
 for(let i=0;i<3;i++){
  c.globalAlpha=.16+i*.13;
  for(let j=0;j<23;j++){
   const x=j*65,h=175*rand()+52;oval(c,x,H-i*8,rand()*110+50,h+40,p[3]);
   if(j%3===1)kelp(c,x,H-h*.81,.58+rand()*.36,p[3],j);
  }
 }
 c.globalAlpha=thumb?.95:.37;
 for(let j=0;j<3;j++)landmark(c,id,215+j*496,thumb?691:709,j===1?(thumb?1.43:.98):.85,p);
 c.globalAlpha=1;
 c=bed;
 for(let x=0;x<W;x+=28){
  const y=753-22*cos(x/115)-9*sin(x/63);
  oval(c,x,y,77,43,p[3]);oval(c,x,y,57,38,p[2]);
  if(x%7===0&&rand()<.26)kelp(c,x,y-12,.36+rand()*.45,rand()<.45?'#23ac9c':'#106a80',x);
 }
 for(let i=0;i<14;i++){
  const x=48+103*i,y=762-16*cos(x/115),s=.38+rand()*.5;
  if(i%4===0)kelp(c,x,y,s+.4,'#109886',i);
  if(i%3===1||i===0)(id===4?crystal:coral)(c,x,y,s+.16,p[4],i);
  if(i%3===2)for(let n=0;n<4;n++){const j=x+n*14,h=24+rand()*64;line(c,p[5],18,j,y,j+n*3,y-h);oval(c,j+n*3,y-h,11,6,'#fff0bd');oval(c,j+n*3,y-h,7,4,'#94466c')}
 }
 for(let j=0;j<80;j++){const x=rand()*W;oval(c,x,782+rand()*34,15+rand()*52,11+rand()*34,rand()<.5?p[3]:'#155281')}
 for(let j=0;j<25;j++)kelp(c,rand()*W,835,.46+rand()*.42,p[3],j);
 return {sky:sky.canvas,mid:mid.canvas,bed:bed.canvas};
}
function drawSea(c,w,h,art,t,scroll,home){
 const scale=Math.min(h/800,w/790),span=1440*scale;
 c.drawImage(art.sky,0,0,w,h);
 function strip(img,speed){const off=(scroll*speed*scale+span/2-w/2)%span;
  for(let x=-off-span;x<w;x+=span)c.drawImage(img,Math.floor(x),h-scale*800,Math.ceil(span)+1,scale*800)}
 strip(art.mid,22);
 c.save();c.globalAlpha=.21;
 for(let k=0;k<19;k++){
   const x=((k*83+t*(15+k%3*4))%1660-100)*w/1440,y=h*(.23+.11*sin(k*3.1)+.021*cos(t+k)+(k%3===2?.41:0)),r=scale*(6+(k%6));
   oval(c,x,y,r,r*.49,'#064675');poly(c,[x-r*.6,y,x-r*1.6,y-r*.59,x-r*1.6,y+r*.59],'#064675');
 }
 c.restore();strip(art.bed,79);
 for(let i=1;i<46;i++){
   const x=((i*37.51-scroll*3)%100+100)%100*w/100+14*sin(t*.71+i),y=(1-((t*(8+i%5*6)+i*437.7)%900)/800)*h;
   const r=(2.6+(i%7)**2*.38)*scale;
   bubble(c,x,y,r,.38+.3*(1+sin(i)));
 }
 if(home){
  for(let i=0;i<14;i++)spark(c,w*(.1+i*.251%1*.81),h*(.18+i*.421%1*.52),scale*(4+6*(1+sin(t*2+i*3))),'#ffffdbdc');
 }
}
window.Reef={panorama,drawSea,bubble,spark,star,jelly,oval,gradient,poly,line};
})();
