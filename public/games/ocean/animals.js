// Original swimmers. A draw batch per animated joint, no textures or external assets.
(() => {
  'use strict';
  const T=window.THREE, {PI,sin,cos}=Math, tau=PI*2;
  const navy=0x161f44, white=0xfffef4, coral=0xff5947, gold=0xffb623, rose=0xff7684;
  const mat=new T.MeshPhongMaterial({vertexColors:true,shininess:28,specular:0x282332});
  const orb=new T.SphereGeometry(1,16,11), smooth=new T.SphereGeometry(1,32,21);
  const dot=new T.SphereGeometry(1,10,7);
  const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const tint=h=>new T.Color(h).multiplyScalar(1.39);
  function joint(parent,x=0,y=0,z=0) {
    const g=new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
  }

  // Combine indexed geometry once at construction, preserving normals on tapered curves.
  function sculpt() {
    const parts=new Map();
    const matrix=new T.Matrix4(), normal=new T.Matrix3(), p=V(), n=V(), q=new T.Quaternion();
    function add(node,geo,h,x=0,y=0,z=0,a=1,b=1,c=1,rx=0,ry=0,rz=0) {
      if(!parts.has(node))parts.set(node,{pos:[],norm:[],col:[],idx:[]});
      const {pos,norm,col,idx}=parts.get(node), off=pos.length/3;
      matrix.compose(V(x,y,z),q.setFromEuler(new T.Euler(rx,ry,rz)),V(a,b,c));
      normal.getNormalMatrix(matrix);
      const {position:P,normal:N}=geo.attributes, base=typeof h==='function'?null:tint(h);
      for(let i=0;i<P.count;i++){
        p.fromBufferAttribute(P,i).applyMatrix4(matrix); n.fromBufferAttribute(N,i).applyNormalMatrix(normal);
        const color=base || h(p,n,i), occlusion=.95+.07*n.y;
        pos.push(p.x,p.y,p.z); norm.push(n.x,n.y,n.z);
        col.push(color.r*occlusion,color.g*occlusion,color.b*occlusion);
      }
      const ix=geo.index;
      for(let i=0;i<(ix?ix.count:P.count);i++)idx.push(off+(ix?ix.array[i]:i));
    }
    function bake(){
      for(const [g,b] of parts){
        const geo=new T.BufferGeometry();
        for(const [key,list] of [['position',b.pos],['normal',b.norm],['color',b.col]])geo.setAttribute(key,new T.Float32BufferAttribute(list,3));
        geo.setIndex(b.idx);
        const mesh=new T.Mesh(geo,mat);
        g.add(mesh);
      }
      parts.clear();
    }
    function ball(g,h,x,y,z,a,b=a,c=a,rx=0,ry=0,rz=0){
      const size=Math.max(a,b,c)*(g.parent?.scale.x || 1);
      add(g,size>.41?smooth:size<.066?dot:orb,h,x,y,z,a,b,c,rx,ry,rz);
    }
    function line(g,h,coords,r,segments=Math.max(7,coords.length*2),sides=7){
      const curve=new T.CatmullRomCurve3(coords.map(v=>V(...v)));
      const geometry=new T.TubeGeometry(curve,segments,1,sides,false), pos=geometry.attributes.position;
      const axis=V();
      for(let i=0;i<=segments;i++){
        const u=i/segments; curve.getPointAt(u,axis);
        const radius=typeof r==='number'?r:r(u);
        for(let j=0;j<=sides;j++){
          const k=i*(sides+1)+j;
          p.fromBufferAttribute(pos,k).sub(axis).multiplyScalar(radius).add(axis);
          pos.setXYZ(k,p.x,p.y,p.z);
        }
      }
      add(g,geometry,h); geometry.dispose();
    }
    // Each ring is [x, centreY, radiusY, radiusZ], ordered tail to nose.
    function fish(g,rows,h){
      const geo=new T.BufferGeometry(), positions=[],indices=[],count=32;
      for(let j=0;j<rows.length;j++){
        const [x,y,a,b]=rows[j];
        for(let i=0;i<count;i++){
          const angle=tau*i/count;
          positions.push(x,y+a*cos(angle),b*sin(angle));
          if(j){
            const f=(j-1)*count+i,e=(j-1)*count+(i+1)%count;
            indices.push(f,e,f+count,e,e+count,f+count);
          }
        }
      }
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setIndex(indices);geo.computeVertexNormals();add(g,geo,h);geo.dispose();
    }
    // A candy-shaped dorsal or tail fin. Rows are [height, x, horizontal half-width, depth].
    function fin(g,h,rows,angle=0){
      const geo=new T.BufferGeometry(),positions=[],indices=[],count=12;
      rows.forEach(([y,x,a,b],j)=>{
        for(let i=0;i<count;i++){
          const ang=tau*i/count,u=x+a*cos(ang);
          positions.push(u,y*cos(angle)-b*sin(ang)*sin(angle),y*sin(angle)+b*sin(ang)*cos(angle));
          if(j){
            const f=(j-1)*count+i,e=(j-1)*count+(i+1)%count;
            indices.push(f,f+count,e,e,f+count,e+count);
          }
        }
      });
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);
      geo.computeVertexNormals();add(g,geo,h);geo.dispose();
    }
    return {add,ball,line,fish,fin,bake};
  }

  function make(kind) {
    const root=new T.Group(), body=joint(root);
    root.name='Sea • '+kind;
    const {add,ball,line,fish,fin,bake}=sculpt();
    const eyes=[];
    const blink=(t,m)=>{
      const w=(t+kind.length*.17)%3.84;
      const blinkScale=m==='scared'?1.13:1-.925*Math.max(0,1-Math.abs(w-2.35)/.098);
      for(const e of eyes)e.scale.y=blinkScale;
    };
    function eye(g,x,y,z,r,yaw=0){
      const e=joint(g,x,y,z);
      e.rotation.y=yaw;e.scale.setScalar(r);
      const lid=joint(e);eyes.push(lid);
      ball(lid,white,0,0,0,1,1.14,.54);
      ball(lid,navy,.092,.005,.379,.774,.901,.345);
      ball(lid,0x1c3561,.115,-.138,.533,.674,.692,.245);
      ball(lid,0x14132c,.12,.079,.588,.605,.657,.252);
      ball(lid,0xffffff,-.11,.408,.807,.231,.229,.113);
      ball(lid,0xb8f9ff,.452,-.229,.782,.11,.11,.071);
      return e;
    }
    function happyFace(node,rx,ry,rz,yaw,s=1) {
      const base=joint(node);
      base.scale.set(rx,ry,rz);
      const f=joint(base); f.rotation.y=yaw;
      for(const side of [-1,1]){
        const e=eye(f,side*.394,.116,.942,.246*s,side*.25);
        e.scale.y*=rx/ry;
        ball(f,rose,side*.616,-.202,.776,.152,.093,.069,0,side*.6);
      }
      if(kind!=='dolphin')line(f,navy,[[-.196,-.206,.968],[0,-.311,.97],[.196,-.206,.968]],.041);
      const holder=joint(f);
      holder.scale.set(1/rx,1/ry,1/rz);
      return holder;
    }
    function star(g,x,y,z,rad,color=gold){
      ball(g,color,x,y,z,rad*.65,rad*.65,rad*.27);
      for(let i=0;i<5;i++){
        const ang=tau*i/5;
        ball(g,color,x+rad*.54*sin(ang),y+rad*.54*cos(ang),z,rad*.288,rad*.546,rad*.226,0,0,-ang);
      }
    }
    let swim;
    if(kind==='octopus'){
      const mantle=joint(body,0,.085,0);
      const top=tint(0xff6940), shade=tint(0xed334d);
      ball(mantle,(p)=>shade.clone().lerp(top,Math.min(1,Math.max(0,.72+p.y))),0,0,0,.603,.556,.542);
      const face=joint(mantle); face.rotation.y=.31;
      const normal=joint(face),surprised=joint(face),eyesOpen=joint(face),eyesHappy=joint(face);
      for(const side of [-1,1]){
        eye(eyesOpen,side*.23,.025,.497,.151,side*.254);
        line(eyesHappy,navy,[[side*.118,.006,.548],[side*.22,.086,.515],[side*.31,.02,.472]],.029);
        ball(face,0xff9a8d,side*.361,-.143,.411,.106,.057,.046,0,side*.593);
        ball(face,0xffd7b1,side*.343,-.127,.451,.027,.011,.01,0,side*.56);
        for(let i=0;i<3;i++)ball(mantle,0xffb05e,side*(.487-i*.064),.161+i*.074,.259+i*.035,.033-i*.004);
      }
      ball(normal,0x702240,0,-.17,.505,.115,.11,.041);
      ball(normal,rose,.005,-.215,.532,.078,.048,.016);
      line(normal,0x6a2139,[[-.114,-.121,.522],[-.064,-.134,.527],[0,-.14,.538],[.064,-.134,.527],[.114,-.121,.522]],.017);
      ball(surprised,0xff9c77,0,-.173,.536,.104,.111,.088);
      ball(surprised,0x652341,0,-.173,.586,.067,.073,.052);
      // Tiny tilted captain's cap, candy enamel badge and stitched brim.
      const hat=joint(mantle,-.148,.499,-.01);
      hat.rotation.z=.26;hat.rotation.x=.1;hat.rotation.y=.25;
      ball(hat,0x143870,0,.008,0,.273,.073,.241);
      ball(hat,0x08bbbc,-.011,.097,0,.306,.137,.267);
      ball(hat,0x69efe6,-.07,.152,.074,.181,.072,.139);
      ball(hat,0x0d587c,.027,.007,.184,.24,.032,.164,.101);
      ball(hat,0x21ded6,.013,.032,.087,.268,.027,.171);
      ball(hat,0x124875,0,.11,.247,.092,.09,.027);
      star(hat,0,.113,.279,.072,0xffcf47);
      ball(hat,0xffcb48,-.022,.231,-.003,.044,.028,.045);
      const arms=[];
      for(let i=0;i<8;i++){
        const a=i*tau/8+.235, side=sin(a), depth=cos(a);
        const g=joint(body,.271*side,-.201,.246*depth);
        g.rotation.y=a;
        const arm=joint(g), length=.48+.057*sin(3*a+.102), bend=sin(a*2-.4)*.112;
        const lift=(Math.abs(side)>.71? .255:0)+.051*sin(3*a);
        const points=[[0,.12,0],[0,-.132,.077],[bend*.25,-.27+lift*.27,.24],[bend,-.332+lift,.404],[bend*.8,-.27+lift,length]];
        const colorA=tint(i%2?0xf94342:0xff5f43),colorB=tint(0xffac73);
        add(arm,dot,i%2?0xf94342:0xff5f43,0,.077,0,.165,.165,.165);
        line(arm,(p,n)=>colorA.clone().lerp(colorB,Math.max(0,-n.y*.9)),points,r=>.164-.104*r**1.41,15,11);
        ball(arm,i%2?0xff6640:0xff7542,...points[4],.06);
        for(let k=0;k<2;k++){
          const v=points[k+2];
          ball(arm,0xffd9ac,v[0]+.006,v[1]-.093+k*.038,v[2]+.016,.053-k*.009,.052,.05);
        }
        arms.push(arm);
      }
      swim=(t,m)=>{
        const panic=m==='scared'||m==='inked', win=m==='win', a=t*(panic?9.2:5.417);
        body.rotation.z=-.049+.066*sin(a*.5)+(win?.114*sin(8*t):0);
        body.rotation.y=.064*sin(a*.36);body.rotation.x=-.038+.047*sin(a);
        mantle.scale.set(1-.028*sin(a),1+.048*sin(a),1-.024*sin(a));
        hat.rotation.z=.249+.073*cos(a);
        for(let i=0;i<8;i++){
          const g=arms[i], phase=a+i*1.46;
          g.rotation.x=.175+.317*sin(phase)+(win?-.203:0);
          g.rotation.y=.144*cos(phase*.87);g.rotation.z=.088*sin(phase-.12);
        }
        eyesHappy.visible=win||m==='happy'&&sin(a*1.4)>.28;eyesOpen.visible=!eyesHappy.visible;
        normal.visible=!panic;surprised.visible=panic;
      };
    }
    else if(kind==='shark'){
      const blue=0x287ad4,deep=0x2053ad,light=0x6ad8ff;
      const seaBlue=tint(blue),sky=tint(light),cream=tint(0xe1faff);
      const skin=(p)=>p.y<-.09?cream:p.y<-.013?cream.clone().lerp(seaBlue,(p.y+.09)/.077):seaBlue.clone().lerp(sky,Math.min(.67,p.y*.92));
      // Continuous countershaded spindle, thick rubbery dorsal and forked tail.
      const rows=[[-1.19,.05,.001,.001],[-1.15,.052,.14,.11],[-.94,.043,.193,.187],[-.69,.032,.279,.285],[-.37,.017,.425,.419],[-.06,.005,.591,.613],[.212,0,.69,.763],[.46,0,.73,.813]];
      for(let j=1;j<=16;j++){
        const a=PI*.5*j/16; rows.push([.46+1.086*sin(a),0,.73*cos(a),.813*cos(a)]);
      }
      fish(body,rows,skin);
      fin(body,deep,[[.28,.085,.412,.096],[.5,.038,.325,.139],[.685,-.021,.243,.108],[.826,-.123,.161,.084],[.944,-.239,.084,.045],[.966,-.293,.019,.008],[.963,-.295,.001,.001]]);
      const tail=joint(body,-1.06,.05,0);
      fin(tail,blue,[[-.616,-.513,.005,.005],[-.592,-.48,.069,.037],[-.481,-.39,.113,.065],[-.341,-.293,.154,.075],[-.179,-.223,.175,.097],[0,-.117,.207,.125],[.193,-.204,.163,.088],[.368,-.29,.148,.077],[.526,-.39,.107,.059],[.681,-.498,.074,.038],[.716,-.539,.005,.004]]);
      const fins=[];
      for(const side of [-1,1]){
        const flipper=joint(body,.051,-.233,side*.498);
        ball(flipper,deep,-.237,-.161,side*.174,.471,.164,.16,0,side*.499,.489);
        ball(flipper,blue,-.218,-.126,side*.167,.448,.137,.171,0,side*.494,.46);
        fins.push(flipper);
      }
      // The lower lip, teeth and cheeks sit on concentric curved shells.
      const skull=joint(body,.46);skull.scale.set(1.086,.73,.813);
      const face=joint(skull);face.rotation.y=.628;
      const arc=(x,y,d=0)=>[x,y,Math.sqrt(Math.max(.02,1-x*x-y*y))+d];
      const open=joint(face),dizzy=joint(face),ink=joint(face),jaw=joint(face);
      const dizzyEyes=[],stars=[];
      const eyesSide=[-.362,.362];
      for(const x of eyesSide){
        const side=Math.sign(x);
        const [u,v,w]=arc(x,.176,.036);
        const e=eye(open,u,v,w,.211,side*.32);
        e.scale.set(.181,.249,.18);
        const d=joint(dizzy,u,v,w);
        d.rotation.y=side*.31;
        ball(d,white,0,0,0,.189,.256,.132);
        const swirl=joint(d,0,0,.139);swirl.scale.y=1.275;
        const spiral=Array.from({length:36},(_,i)=>[cos(i*.33)*(.012+i*.004),sin(i*.33)*(.012+i*.004),0]);
        line(swirl,0x30215b,spiral,.022,42);
        dizzyEyes.push(swirl);
        line(open,navy,[arc(x-.111,.499-.018*side,.021),arc(x,.537,.027),arc(x+.105,.52+.018*side,.023)],.025);
        ball(face,0x104083,...arc(side*.076,.017,.029),.027,.039,.022);
        ball(face,0xf6899e,...arc(side*.593,-.087,.024),.105,.056,.033,0,side*.66);
        for(let i=0;i<4;i++){
          const xx=x+side*.062*sin(i*1.9), yy=.26+.092*i;
          ball(ink,0x292052,...arc(xx,yy,.014),.193-.017*i,.177-i*.008,.087,0,side*.39);
        }
        const st=joint(dizzy,side*.433,1.12,.34);
        star(st,0,0,0,.128,0xffcd34);stars.push(st);
      }
      for(const [x,y,r] of [[.023,.437,.19],[-.648,.372,.123],[-.714,.233,.049],[.526,.522,.105],[.099,.678,.084],[-.176,.589,.138]]){
        ball(ink,0x292052,...arc(x,y,.014),r,r*1.27,r*.573);
      }
      function mouthPatch(g,color,rows){
        const geo=new T.BufferGeometry(),pos=[],idx=[];
        const steps=22;
        for(let i=0;i<=steps;i++){
          const u=-1+i*2/steps;
          for(const f of rows)pos.push(...arc(...f(u)));
          if(i)idx.push((i-1)*2,(i-1)*2+1,i*2,(i-1)*2+1,i*2+1,i*2);
        }
        geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
        add(g,geo,color);geo.dispose();
      }
      mouthPatch(jaw,0x471940,[u=>[u*.517,-.236+.091*u*u,.027],u=>[u*.517,-.707+.562*u*u,.027]]);
      mouthPatch(jaw,0xff6b84,[u=>[u*.252,-.514-.038*u*u,.065],u=>[u*.252,-.659+.107*u*u,.064]]);
      const spline=(g,h,fn,r)=>line(g,h,Array.from({length:13},(_,i)=>arc(...fn(-1+i/6))),r,22);
      spline(jaw,0x253267,u=>[u*.518,-.244+.097*u*u,.039],.019);
      for(let i=0;i<7;i++){
        const u=(i-3)/3, x=.128*(i-3), y=-.248+.052*u*u, length=.144-.049*u*u;
        const cone=new T.ConeGeometry(.072,length,12);
        add(jaw,cone,white,...arc(x,y-length*.41,.053),.967,1,.55,PI-.293,x,-x*.46);
        cone.dispose();
      }
      for(const side of [-1,1])for(const i of [0,1]){
        const x=side*(.218+i*.11),y=-.557+i*.106;
        const cone=new T.ConeGeometry(.053,.119,12);
        add(jaw,cone,white,...arc(x,y,.042),1,1,.64,.47,x,x*1.05);
        cone.dispose();
      }
      // Gills are recessed looking cobalt strokes on the near flank.
      for(let i=0;i<3;i++){
        const x=.179-i*.097,z=.745-i*.053;
        line(body,deep,[[x,.212,z-.035],[x-.045,.092,z-.004],[x-.027,-.051,z-.004]],.019);
      }
      swim=(t,m)=>{
        const stunned=m==='inked'||m==='scared', a=t*5.918;
        body.rotation.y=-.164+.061*sin(a);
        body.rotation.x=stunned?.159*sin(8*t):.048*cos(.55*a);
        body.rotation.z=stunned?.192*cos(t*9):.038*cos(a);
        tail.rotation.y=.68*sin(a-.24);tail.rotation.z=.175*cos(a);
        fins[0].rotation.x=.287*cos(a*.65);
        fins[1].rotation.x=-.387*cos(a*.65);
        jaw.rotation.x=.035*cos(a*1.73)-.004;
        jaw.position.z=.016-.012*cos(a*1.73);
        jaw.scale.y=1+.034*cos(a*1.73);
        open.visible=!stunned;dizzy.visible=stunned;ink.visible=m==='inked';
        if(stunned)for(let j=0;j<2;j++){
          dizzyEyes[j].rotation.z=(j?1:-1)*t*7;
          stars[j].rotation.z=t*4+j;stars[j].position.y=1.186+.109*cos(a+PI*j);
        }
      };
    }
    else if(kind==='turtle'){
      const green=0x6dda60,sage=0x39c573;
      const shell=joint(body,-.219,.041);
      ball(shell,0x0c8159,0,0,0,.561,.402,.401);
      for(let i=0;i<6;i++){
        const a=tau*i/6+.22;
        ball(shell,i%2?0xa4e341:0x63d052,.46*cos(a),.012,.321*sin(a),.141,.233,.155,0,-a,-.149*cos(a));
      }
      ball(shell,0x74d351,0,.299,0,.354,.145,.291);
      ball(shell,0xace848,-.076,.397,.025,.182,.057,.152);
      ball(shell,0xfadb71,0,-.144,0,.563,.195,.412);
      ball(shell,0xfff29b,0,-.12,0,.606,.081,.445);
      ball(shell,sage,-.533,-.128,0,.184,.064,.089,0,0,-.158);
      const head=joint(body,.454,.087);
      ball(head,green,0,0,0,.388,.353,.358);
      const face=happyFace(head,.388,.353,.358,.59,1.04);
      for(const side of [-1,1]){
        ball(face,0x37ad58,side*.107,.246,.231,.053,.042,.024);
        ball(face,0x37ad58,side*.159,.212,.224,.025);
      }
      const flippers=[];
      for(const side of [-1,1]){
        const front=joint(body,.064,-.173,.302*side);
        ball(front,green,.073,-.128,.088*side,.139,.295,.101,0,0,.46);
        ball(front,0xb7f967,.102,-.211,.166*side,.059,.078,.029,0,0,.46);
        const back=joint(body,-.511,-.165,.232*side);
        ball(back,sage,-.112,-.08,.062*side,.196,.098,.093,0,0,.7);
        flippers.push(front,back);
      }
      swim=t=>{
        const a=5*t;
        body.rotation.z=.064*sin(.5*a);body.rotation.y=-.116+.067*cos(.5*a);
        head.rotation.z=.164*cos(.5*a);head.position.y=.098+.055*sin(a);
        for(let i=0;i<4;i++){
          flippers[i].rotation.z=.634*sin(a+i*1.76);
          flippers[i].rotation.x=(i<2?-1:1)*.517*cos(a+i*1.76);
        }
      };
    }
    else if(kind==='crab'){
      const amber=0xff671b;
      ball(body,coral,0,0,0,.527,.348,.382);
      ball(body,0xffb052,0,-.156,0,.466,.24,.338);
      const feet=[],claws=[];
      for(const side of [-1,1]){
        const x=.213*side;
        ball(body,coral,x,.262,.149,.156,.239,.148,0,0,-side*.18);
        eye(body,x,.332,.228,.142,side*.144);
        ball(body,0xff978b,x*1.284,.069,.318,.074,.039,.032);
        for(let i=0;i<3;i++){
          const leg=joint(body,side*(.143+i*.118),-.233,.181-i*.171);
          line(leg,amber,[[0,0,0],[side*.118,-.096,.012],[side*.189,-.215,.037]],u=>.071-.035*u,8);
          ball(leg,0xff8a2d,side*.189,-.215,.037,.042);
          feet.push(leg);
        }
        const arm=joint(body,side*.399,.01,.03);
        line(arm,coral,[[0,0,0],[side*.181,-.057,.05],[side*.241,.121,.094]],.065);
        const claw=joint(arm,side*.28,.143,.098);
        ball(claw,0xf3322e,0,.049,0,.179,.181,.146);
        ball(claw,coral,side*.081,.184,0,.101,.175,.114,0,0,-side*.22);
        const finger=joint(claw,-side*.086,.111,0);
        ball(finger,0xff7539,0,.082,.014,.073,.131,.092,0,0,side*.27);
        ball(claw,0xffad58,side*.12,.223,.096,.034,.061,.021,0,0,-side*.22);
        claws.push({arm,finger,side});
      }
      line(body,navy,[[-.11,.033,.384],[0,-.042,.391],[.11,.033,.384]],.023);
      for(const x of [-.12,0,.12])ball(body,0xffac62,x,.177,.323,.023);
      swim=t=>{
        body.rotation.y=.209+.071*sin(t*4);body.rotation.z=.154*sin(t*6);
        feet.forEach((g,i)=>{g.rotation.z=.311*cos(t*13+i*2)});
        for(const c of claws){
          c.arm.rotation.z=c.side*.159+.476*sin(t*6);
          c.finger.rotation.z=c.side*(.249+.437*sin(t*12));
        }
      };
    }
    else if(kind==='puffer'){
      const puff=joint(body,.048,0);
      const orange=tint(0xff961e),lemon=tint(0xffdd36),belly=tint(0xfff6b8);
      ball(puff,p=>p.y<-.105?belly:orange.clone().lerp(lemon,.36+p.y),0,0,0,.607,.572,.587);
      for(let i=0;i<12;i++){
        const a=tau*i/12;
        const cone=new T.ConeGeometry(.094,.239,12);
        add(puff,cone,0xff9d24,.627*sin(a),.598*cos(a),0,1,1,1,0,0,-a);
        ball(puff,0xffa31f,.71*sin(a),.686*cos(a),0,.032);
        cone.dispose();
      }
      const f=joint(puff);f.rotation.y=.356;
      for(const side of [-1,1]){
        eye(f,.244*side,.088,.538,.135,side*.213);
        ball(f,0xff8d68,.348*side,-.097,.482,.101,.059,.029,0,.478*side);
        ball(f,0xff6c39,side*.063,-.103,.579,.104,.068,.079,0,0,.178*side);
        ball(f,0xff6c39,side*.044,-.164,.579,.081,.057,.067,0,0,-.082*side);
        for(let i=0;i<3;i++){
          const a=i*.227+.048;
          ball(f,0xeb8723,.229*side*cos(a*2.35),.358+.122*sin(a*3),.388-.046*i,.039);
        }
      }
      ball(f,0x982b31,0,-.126,.649,.087,.033,.018);
      const tail=joint(body,-.488,0);
      ball(tail,0xff822f,-.114,0,0,.181,.243,.078);
      const fins=[];
      for(const side of [-1,1]){
        const g=joint(puff,side*.495,-.069,.232);
        ball(g,0xff7a19,.139*side,-.038,0,.181,.127,.064,0,0,.28*side);
        ball(g,0xffb229,.204*side,-.017,.047,.082,.035,.029);
        fins.push(g);
      }
      swim=(t,m)=>{
        const a=5*t,q=(m==='win'||m==='happy')?1.05:.968+.076*sin(a*.6);
        puff.scale.set(q,q,q);
        body.rotation.y=.087*cos(a);body.rotation.z=.111*sin(a*.87);
        fins[0].rotation.z=sin(t*16)*.58;fins[1].rotation.z=-sin(t*16)*.58;
        tail.rotation.y=.632*sin(2*a);
      };
    }
    else if(['whale','clownfish','dolphin'].includes(kind)){
      const whale=kind==='whale', clown=kind==='clownfish';
      const skin=whale?0x7454dd:clown?0xff7826:0x2fbbea, dark=whale?0x5e38bb:clown?0xe94623:0x168ece;
      const head=joint(body,whale?.224:clown?.249:.286,.05);
      const w=whale?.553:clown?.519:.384,h=whale?.456:clown?.391:.317,d=whale?.47:clown?.348:.307;
      const a=tint(skin),b=tint(dark),cream=tint(whale?0xf5eafa:0xd2fbff);
      const shade=p=>p.y<-.122&&!clown?cream:b.clone().lerp(a,Math.min(1,.79+p.y));
      ball(head,shade,0,0,0,w,h,d);
      fish(body,[[-.661,.064,.002,.002],[-.606,.061,.084,.086],[-.49,.043,.124,.105],[-.327,.018,.177,.149],[-.14,.026,h*.752,d*.72],[.064,.038,h*.936,d*.912],[.23,.05,h*.935,d*.92],[.332,.063,.012,.01]],shade);
      const f=happyFace(head,w,h,d,.533,clown?.922:1.1);
      const fins=[],water=[];
      for(const side of [-1,1]){
        const flipper=joint(body,.012,-.062,side*.687*d);
        ball(flipper,dark,-.113,-.08,.108*side,.237,.085,.113,0,side*.334,.656);
        ball(flipper,skin,-.101,-.058,.106*side,.204,.08,.124,0,side*.335,.679);
        fins.push(flipper);
      }
      const tail=joint(body,-.561,.069);
      if(whale){
        for(let i=0;i<3;i++){
          const g=joint(head,-.073,.413,0),x=(i-1)*.146;
          line(g,0x4fe6ff,[[0,0,0],[x*.317,.13,0],[x,.247-Math.abs(x)*.431,.016]],u=>.048-.021*u);
          ball(g,0x8ef7ff,x,.275-Math.abs(x)*.431,.014,.051,.066,.047);
          water.push(g);
        }
        for(let i=0;i<3;i++)ball(head,0xbca0ff,-.259+.074*i,.191+i*.039,.315,.04);
      }else if(clown){
        // White saddle bands wrap all the way around the fish, each with a dark rim.
        const band=(x,y,ay,az,rx)=>{
          ball(body,navy,x,y,0,rx,ay,az);
          ball(body,white,x,y,0,rx*.721,ay+.009,az+.009);
        };
        band(-.049,.052,.37,.326,.146);band(-.366,.025,.206,.169,.089);
        ball(body,0x19224d,-.128,.298,0,.281,.166,.068,0,0,.299);
        ball(body,0xff6f23,-.107,.29,0,.263,.144,.075,0,0,.294);
      }else {
        fin(body,dark,[[.147,-.021,.178,.062],[.264,-.049,.146,.077],[.411,-.093,.085,.052],[.517,-.171,.041,.03],[.523,-.202,.001,.001]]);
        ball(f,0xa9e8f3,.046,-.103,.323,.152,.081,.248,0,.329);
        ball(f,0x39c4f7,.046,-.076,.314,.149,.071,.253,0,.329);
        line(f,navy,[[-.099,-.093,.341],[-.027,-.127,.488],[.142,-.116,.572],[.211,-.103,.466]],.014);
      }
      if(clown){
        ball(tail,navy,-.128,0,0,.171,.295,.073);
        ball(tail,skin,-.097,0,0,.166,.259,.079);
        ball(tail,white,-.014,0,0,.044,.167,.083);
      }else{
        fin(tail,skin,[[-.434,-.227,.005,.005],[-.402,-.194,.053,.042],[-.324,-.137,.092,.063],[-.242,-.092,.113,.072],[-.143,-.068,.113,.073],[0,-.017,.107,.076],[.146,-.066,.113,.073],[.249,-.09,.114,.074],[.339,-.141,.093,.061],[.411,-.198,.057,.042],[.443,-.229,.003,.004]]);
        tail.rotation.x=.8;
      }
      if(!clown&&!whale)body.scale.setScalar(1.035);
      swim=t=>{
        const a=t*(whale?4.25:clown?8.23:6.311);
        body.rotation.y=-.081+.083*sin(a);body.rotation.z=(whale?.089:clown?.05:.155)*sin(a);
        tail.rotation.y=clown?.7*sin(a*1.42):.192*sin(a);
        tail.rotation.z=(clown?.17:.587)*cos(a);
        tail.position.y=.091+.071*cos(a);
        fins[0].rotation.z=.442*sin(a*.86);
        fins[1].rotation.z=.422*cos(a*.86);
        for(let i=0;i<water.length;i++)water[i].scale.y=.767+.359*cos(a*.9+i*.552);
      };
    }
    else throw new RangeError('Unknown swimmer '+kind);
    bake();
    root.userData.swim=(t,mood='normal')=>{swim(t,mood);blink(t,mood)};
    root.userData.swim(0);
    return root;
  }
  window.SeaAnimal=make;
})();
