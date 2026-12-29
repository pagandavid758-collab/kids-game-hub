// Shared tap feedback. No downloads, no speech synthesis, no autoplay.
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const ocean = $('#audio');
  const pref = 'kids-game-hub:effects-muted';
  const effects = {
    button:[320,620,.15], star:[780,1240,.145], spray:[408,63,.43],
    pop:[164,635,.14], bump:[236,85,.21], won:[328,1120,.48],
    lost:[450,168,.39], ready:[414,1330,.28], help:[258,985,.29], block:[370,640,.21]
  };
  const cache = new Map(), rate = 22050;
  // Short original effects. The same samples are used for both playback paths.
  function clip(name) {
    if (cache.has(name)) return cache.get(name);
    const [a,b,d] = effects[name] || effects.button;
    const n = Math.round(rate*d);
    const data = new Uint8Array(44+2*n), header = new DataView(data.buffer);
    const put = (i,s) => { for(let j=0;j<s.length;j++) data[i+j]=s.charCodeAt(j); };
    const word = (i,v) => header.setUint16(i,v,true);
    const size = (i,v) => header.setUint32(i,v,true);
    put(0,'RIFF');size(4,36+2*n);put(8,'WAVEfmt ');size(16,16);word(20,1);word(22,1);
    size(24,rate);size(28,2*rate);word(32,2);word(34,16);put(36,'data');size(40,2*n);
    const samples = new Float32Array(n);
    let phase=0;
    for(let i=0;i<n;i++){
      const t=i/n;
      phase += 2*Math.PI*a*Math.pow(b/a,t)/rate;
      const wave=Math.sin(phase)+(name==='spray' ? .23*Math.sin(phase*3):0);
      samples[i]=.19*Math.min(1,i/165)*Math.pow(1-t,1.6)*wave;
      header.setInt16(44+i*2,samples[i]*32767,true);
    }
    const sound={samples, url:'data:audio/wav;base64,'+btoa(String.fromCharCode(...data))};
    cache.set(name,sound);
    return sound;
  }
  let muted=false, state='test', ctx, voice, attempt=0, timer, hideTimer;
  try {
    const saved=localStorage.getItem(pref);
    muted=saved===null ? !!JSON.parse(localStorage.getItem('ocean.reef.v1'))?.muted : saved==='1';
  } catch {}
  const player=document.createElement('audio');
  player.setAttribute('playsinline','');player.setAttribute('webkit-playsinline','');
  player.preload='none';player.hidden=true;
  document.body.append(player);
  const style=document.createElement('style');
  style.textContent=`
    button.game-audio{align-self:center;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;min-height:42px;min-width:42px;flex:0 0 42px!important;padding:0!important;border:1px solid #649caa;border-radius:50%;box-shadow:0 2px #548996;background:#f8fffd;color:#11596b;touch-action:manipulation}
    button.game-audio svg{width:24px;height:24px;fill:currentColor;pointer-events:none}
    button[data-sound=retry]{box-shadow:0 0 0 4px #ffbd38!important}
    #sfx-hint{position:fixed;z-index:99999;left:50%;transform:translateX(-50%);bottom:max(18px,env(safe-area-inset-bottom));font:750 15px/1.35 system-ui,sans-serif;color:white;background:#003d5d;border:2px solid #fff;border-radius:24px;padding:10px 18px;width:max-content;max-width:90vw;pointer-events:none}
    #sfx-hint:empty{display:none}
    .game-head-buttons .game-audio{display:none}
    .game-focus .game-head-buttons .game-audio{display:inline-flex}
    @media(max-width:490px){
      #book header h1{font-size:clamp(20px,6vw,26px);white-space:nowrap}
      #book .meter{gap:4px;padding:2px 4px 2px 7px;font-size:13px}
      #book .meter>svg{display:none}
      #history{gap:4px}
      #studio #exit,#studio #save{padding-inline:6px}
      #studio header{column-gap:4px}
      .game-focus .game-head-buttons{gap:4px}
      .game-focus .game-head-buttons :is(.moves,.page-index){display:none}
    }
    @media(max-width:350px){#studio #exit svg,#studio #save svg{display:none}}
    @media(max-width:370px){.game-room-nav a{padding-inline:6px!important}.rooms a{padding-inline:8px!important}}
  `;
  document.head.append(style);
  const hint=document.createElement('div');hint.id='sfx-hint';hint.setAttribute('role','status');document.body.append(hint);
  const buttons=[];
  if(ocean) buttons.push(ocean);
  else {
    const slots = $('#book') ? ['#book header .meter','#controls'] :
      $('#album') ? ['.rooms','#history'] : [$('.game-room-nav')?'.game-room-nav':$('.rooms')?'.rooms':'header'];
    if($('.game-head-buttons'))slots.push('.game-head-buttons');
    for(const selector of slots){
      const target=$(selector);
      if(!target)continue;
      const b=document.createElement('button');b.className='game-audio';b.type='button';
      target.append(b);buttons.push(b);
    }
  }
  function message(s) {
    clearTimeout(hideTimer);hint.textContent=s;
    if(s) hideTimer=setTimeout(()=>hint.textContent='',2300);
  }
  function icon(next){
    state=next;
    const label=muted?'打开音效':state==='retry'?'重试音效':state==='on'?'关闭音效':'试听音效';
    const mark=muted?'M16 9L22 15M22 9L16 15':state==='retry'?'M20 5V14M20 18V19':'M16 8q4 4 0 8M19 4q8 8 0 16';
    for(const b of buttons){
      b.dataset.sound=muted?'off':state;
      b.setAttribute('aria-label',label);b.title=label;
      b.innerHTML='<svg aria-hidden="true" viewBox="0 0 26 24"><path fill="currentColor" d="M2 8H7L14 2V22L7 16H2Z"/><path stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none" d="'+mark+'"/></svg>';
    }
  }
  function prepare(){
    if(muted || document.hidden)return;
    try {if(navigator.audioSession && navigator.audioSession.type!=='playback') navigator.audioSession.type='playback';}catch{}
    try {
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!ctx||ctx.state==='closed')ctx=new AC();
      if(ctx.state!=='running')ctx.resume()?.catch(()=>{});
    }catch{}
  }
  function stop(){
    ++attempt;clearTimeout(timer);
    player.onplaying=player.onerror=null;
    player.pause();
    if(voice){try{voice.stop()}catch{}voice=null;}
  }
  function play(name='button'){
    if(muted||document.hidden)return;
    stop();
    const serial=attempt, current=()=>serial===attempt&&!muted&&!document.hidden;
    let usingBackup=false;
    function ok(){
      if(!current())return;
      clearTimeout(timer);
      if(state!=='on'){message('');icon('on');}
    }
    function failed(){
      if(!current())return;
      ++attempt;
      if(state!=='retry')message('没听到声音？点小喇叭重试');
      icon('retry');
    }
    function backup(){
      if(!current()||usingBackup)return;
      usingBackup=true;clearTimeout(timer);
      player.onerror=player.onplaying=null;player.pause();
      const start=()=>{
        if(!current())return;
        clearTimeout(timer);
        if(ctx?.state!=='running'){failed();return;}
        try{
          const samples=clip(name).samples;
          const buf=ctx.createBuffer(1,samples.length,rate);
          buf.getChannelData(0).set(samples);
          voice=ctx.createBufferSource();voice.buffer=buf;voice.connect(ctx.destination);
          voice.start();ok();
        }catch{failed();}
      };
      try{
        if(ctx?.state==='running')start();
        else if(ctx){
          timer=setTimeout(failed,650);
          Promise.resolve(ctx.resume()).then(start,failed);
        } else failed();
      }catch{failed();}
    }
    // Call play in the gesture itself. Only mark it as successful on actual playback.
    try{
      prepare();
      player.src=clip(name).url;
      player.onplaying=()=>{if(!usingBackup&&!player.paused&&player.readyState>=2)ok();};
      player.onerror=backup;
      timer=setTimeout(backup,800);
      player.play()?.catch(backup);
    }catch{backup();}
  }
  function toggle(){
    if(!muted && state==='on'){
      muted=true;stop();icon('test');message('已静音');
    }else{
      muted=false;message('');icon('test');play('pop');
    }
    try{localStorage.setItem(pref,muted?'1':'0');}catch{}
  }
  for(const b of buttons)b.addEventListener('click',toggle);
  if(!ocean) document.addEventListener('click',e=>{
    if(!e.isTrusted||!e.target.closest('button')||e.target.closest('.game-audio,.tile,#board,#tray'))return;
    play('button');
  },true);
  function restore(){
    try{const s=localStorage.getItem(pref);if(s!==null)muted=s==='1';}catch{}
    if(muted)stop();
    icon(muted?'test':state);
  }
  window.addEventListener('pageshow',restore);
  window.addEventListener('storage',e=>{if(e.key===pref)restore();});
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else restore();});
  // Recover an interrupted context on the next touch, without starting a sound on page load.
  document.addEventListener('pointerup',e=>{if(e.isTrusted && ctx && ctx.state!=='running')prepare();},true);
  window.GameSound={play};
  icon(state);
})();
