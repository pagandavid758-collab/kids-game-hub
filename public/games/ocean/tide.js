/* All motion is measured in seconds and fractions of the usable swim lane. */
(function(root){
'use strict';
const friends={
 turtle:['小海龟','龟壳护盾','挡下一次碰撞'],
 dolphin:['海豚','冲浪快车','带你冲过水母'],
 puffer:['河豚','气球炸弹','吹走前面的水母'],
 crab:['小螃蟹','大钳子','夹住鲨鱼尾巴'],
 whale:['小鲸鱼','喷水柱','把鲨鱼顶起来'],
 clownfish:['小丑鱼','爱心泡泡','送你一颗爱心']
};
const maps=[
 ['珊瑚湾',34,'turtle dolphin clownfish','#56ecdf','#11b6d7','#0564a1','#093e72','#ff7472','#ffc563'],
 ['海藻森林',36,'dolphin turtle crab','#bcf996','#14beaa','#057685','#064869','#62db6d','#ffda5f'],
 ['沉船宝藏',38,'puffer crab whale','#ffda87','#1db6b5','#166ea1','#163872','#ff9851','#ffdb6d'],
 ['水母星河',40,'crab whale puffer','#8eacff','#655dd0','#3d3594','#1d256c','#fc80cd','#61efe5'],
 ['冰晶海峡',42,'whale clownfish turtle','#d6fff7','#45c8ee','#3980d3','#253678','#7deaff','#dbdaff'],
 ['糖果海山',44,'clownfish puffer dolphin','#ffcee2','#df81ba','#8e54ad','#432884','#ffa7bc','#f9df6e'],
 ['海底火山',46,'dolphin whale crab puffer','#ffb483','#bd6198','#623582','#312455','#ff7957','#ffce54'],
 ['珍珠王国',48,'turtle puffer dolphin clownfish','#fff28e','#1fc9c5','#127acc','#2b378d','#fe87a6','#ffd049']
].map(([name,length,team,...colors],id)=>({id,name,length,team:team.split(' '),colors}));
const clamp=(a,x,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>x*x*(3-2*x);
function journey(id,emit=()=>{}){
 const map=maps[id], end=map.length;
 const s={id,map,mode:'play',t:0,y:.5,vy:0,hold:false,charge:0,casts:0,shield:0,ink:0,safe:0,stun:0,hit:0,hearts:3,count:0,all:0,help:[],items:[],buddy:null,timeLeft:0,clear:0,rate:0};
 const place=(type,at,y,extra={})=>s.items.push({type,at,y,used:false,...extra});
 const times=map.team.length===3?[4,end*.48,end*.77]:[4,end*.35,end*.6,end*.815];
 map.team.forEach((name,i)=>place('friend',times[i],[.5,.69,.32,.58][i],{name,first:i===0}));
 const lanes=[[.9,.1,.91,.1,.9,.12],[.89,.08,.92,.14,.9,.1],[.07,.93,.09,.92,.13,.92],[.91,.08,.65,.08,.94,.51],[.89,.13,.66,.1,.58,.86],[.91,.26,.91,.1,.95,.42,.16],[.77,.15,.88,.54,.13,.83],[.9,.08,.78,.29,.89,.47,.18]][id];
 let j=0;
 for(let at=6.2;at<end-1.25;at+=3.15-id*.182){
   if(times.some(t=>Math.abs(t-at)<.92)) continue;
   const lane=lanes[j%lanes.length], moving=id>=2 && j%3===1;
   const gap=id>=4 && j%4===3;
   if(gap){
    const middle=j%2?.43:.6;
    place('jelly',at,middle-.345);place('jelly',at,middle+.345);
   }else place('jelly',at,lane,{drift:moving?.135:0});
   j++;
 }
 for(let i=0;i<end-2;i+=2.2){
   const t=1.7+i;
   if(times.some(v=>Math.abs(v-t)<1.2)) continue;
   const near=s.items.find(q=>q.type==='jelly'&&Math.abs(q.at-t)<1.1);
   const line=near?(near.y>.5?.25:.74):.49+.25*Math.sin(i*1.27+id);
   for(let n=-1;n<=1;n++){
     const at=t+n*.36;
     if(at>end-.7||s.items.some(q=>q.type==='jelly'&&Math.abs(q.at-at)<.8&&Math.abs(q.y-line)<.34)) continue;
     place('star',at,line+.075*n);s.all++;
   }
 }
 s.items.sort((a,b)=>a.at-b.at);
 s.lane=o=>o.drift?clamp(.04,o.y+o.drift*Math.sin((s.t-o.at)*2.6+.8),.96):o.y;
 s.press=down=>{if(down&&!s.hold&&s.mode==='play')s.vy=-.46;s.hold=down};
 s.spray=()=>{
  if(s.mode!=='play'||s.charge<8)return false;
  s.charge=0;s.ink=3.15;s.casts++;s.safe=Math.max(s.safe,3.15);emit('spray');return true;
 };
 function help(o){
  o.addedLife=o.name==='clownfish'&&s.hearts<3;s.help.push(o.name);s.buddy=o.name;s.timeLeft=3.4;
  switch(o.name){
   case 'turtle':s.shield=1;break;
   case 'clownfish':if(s.hearts<3)s.hearts++;else s.shield=1;break;
   case 'puffer':s.clear=3.4;break;
   case 'dolphin':s.safe=Math.max(s.safe,3.4);break;
   default:s.stun=3.4;s.safe=Math.max(s.safe,3.4);
  }
  emit('help',o);
 }
 function step(dt){
  // A dolphin pulls us ahead, but the skill clock always uses real swim time.
  s.t=Math.min(end,s.t+dt*(s.buddy==='dolphin'?1.48:1));
  if(end-s.t<1e-7)s.t=end;
  const before=s.charge;
  s.charge=Math.min(8,s.charge+dt);
  if(s.charge>7.999999)s.charge=8;
  if(before<8&&s.charge===8)emit('ready');
  for(const k of ['ink','safe','stun','timeLeft','hit','clear'])s[k]=Math.max(0,s[k]-dt);
  if(!s.timeLeft)s.buddy=null;
  s.vy+=(s.hold?-.67-s.vy:.475-s.vy)*(1-Math.exp(-dt*8));
  s.y=clamp(0,s.y+s.vy*dt,1);
  if(s.y===1||s.y===0)s.vy=0;
  for(const o of s.items){
   if(o.used)continue;
   const d=o.at-s.t,a=Math.abs(s.y-s.lane(o));
   if(d>3.2)break;
   if(d<-.32)continue;
   if(o.type==='jelly' && s.clear>0 && d<2.4){o.used=true;emit('pop',o);continue;}
   if(o.type==='friend'){
     if((o.first&&d<=0)||(Math.abs(d)<.27&&a<.267)){o.used=true;help(o)}
   }else if(o.type==='star'){
     if(Math.abs(d)<.19&&a<.183){o.used=true;s.count++;emit('star',o)}
   }else if(Math.hypot(d/.207,a/(id<2?.155:.182))<1){
     o.used=true;
     if(s.safe>0){emit('pop',o);continue}
     if(s.shield){s.shield=0;s.safe=1.05;emit('block',o);continue}
     s.hit=1.25;s.safe=1.65;s.hearts--;emit('bump',o);
     if(!s.hearts){s.mode='lost';s.hold=false;emit('lost');return}
   }
  }
  if(s.t>=end){
   s.mode='won';s.hold=false;
   s.rate=1+Number(s.count>=Math.ceil(s.all*.25))+Number(s.help.length===map.team.length);
   emit('won');
  }
 }
 s.advance=seconds=>{while(seconds>1e-9&&s.mode==='play'){const dt=Math.min(seconds,1/90);step(dt);seconds-=dt}};
 return s;
}
root.Tide={friends,maps,journey,clamp,smooth};
})(typeof window==='object'?window:module.exports);
