(() => {
  'use strict';
// Silent 12-second illustration. No file access or real browser controls.
function drawGuide(ctx, t, brand, bg, accent) {
  const c=ctx, white='#fff', ink='#1b2431', grey='#536173', line='#dce2ea';
  const size=1120;
  const box=(x,y,w,h,r,color)=>{ c.fillStyle=color; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill() };
  const type=(x,y,s,n=30,color=ink,weight=600,max=900)=>{
    c.font=weight+' '+n+'px "Segoe UI",sans-serif';c.fillStyle=color;c.fillText(s,x,y,max);
  };
  const stroke=(xy,color,w=4,fill)=>{
    c.beginPath();xy.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.strokeStyle=color;c.lineWidth=w;c.lineCap=c.lineJoin='round';
    if(fill){c.fillStyle=fill;c.fill()}c.stroke();
  };
  const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  const phase=t<3?0:t<5.4?1:t<7.55?2:t<9.8?3:4;
  c.save();
  c.fillStyle=bg;c.fillRect(0,0,size,630);
  const glow=c.createRadialGradient(944,127,16,944,127,760);
  glow.addColorStop(0,accent+'39');glow.addColorStop(1,accent+'00');
  c.fillStyle=glow;c.fillRect(0,0,size,630);
  for(let x=16;x<size;x+=32)for(let y=16;y<630;y+=32)box(x,y,2,2,1,'#ffffff25');
  type(65,67,brand,34,accent,750,355);
  type(890,64,'EDGE    /    0'+(phase+1),24,white,650);
  box(60,98,1000,449,27,'#00000028');
  box(60,91,1000,449,27,white);
  type(104,158,'Downloads',40,ink,680);
  stroke([[934,125],[934,152],[923,141],[934,152],[945,141]],ink);
  stroke([[918,159],[950,159]],ink);
  type(989,157,'×',41);
  box(100,185,920,2,1,line);
  const label=brand+'  ·  Windows';
  if(phase<2){
    box(103,221,53,53,12,bg);stroke([[129,232],[129,259],[118,248],[129,259],[140,248]],accent,4);
    type(180,261,label,35,ink,650,660);
    box(893,211,103,69,14,phase===0&&t>1?'#e4ebf2':'#f3f5f8');
    for(let k=0;k<3;k++)box(921+k*19,242,10,10,5,ink);
    type(107,333,'This file isn’t commonly downloaded.',33,grey,500);
    if(phase===1){
      c.save();c.translate(0,-9*(1-ease((t-3)*6)));
      box(558,277,435,219,18,'#11182c23');box(554,269,435,219,18,'#f3f6fa');
      box(568,281,407,92,12,bg);
      stroke([[600,324],[610,335],[629,312]],accent);
      type(660,340,'Keep',37,white,650);
      type(660,437,'Delete',35,grey,500);c.restore();
    }
  }else if(phase<4){
    type(107,254,label,34,ink,650,860);
    type(107,312,'This file isn’t commonly downloaded.',32,grey,500);
    box(525,350,456,77,13,'#e7ecf2');
    type(638,400,'Delete',34,ink);
    box(894,350,87,77,13,bg);
    stroke([[922,381],[937,397],[951,381]],accent,5);
    if(phase===3){
      box(525,432,456,88,13,bg);
      type(579,489,'Keep anyway',38,accent,650);
    }
  }else{
    type(107,255,'SHA-256',40,ink,700);
    for(let i=0;i<2;i++){
      type(107,338+i*80,i?'File':'Site',31,grey);
      for(let k=0;k<15;k++)box(215+k*41,302+i*80,31,44,6,['#254359','#658798','#2c6377','#b5c9cf'][k*k%7%4]);
    }
    const check=ease((t-10.4)*2);
    box(876,317,100,100,50,'#ddf5e7');
    stroke([[901,366],[919,384],[952,347]],'#137449',8);
    box(215,454,606*check,9,4,'#137449');
  }
  const stops=[[0,621,430],[1.65,945,245],[3,945,245],[4,785,325],[5.4,785,325],[6.3,935,388],[7.55,935,388],[8.36,835,475],[9.8,835,475]];
  if(t<9.8){
    let k=stops.findIndex(a=>a[0]>t);
    const [s,x,y]=stops[k-1],[u,X,Y]=stops[k],p=ease((t-s)/(u-s));
    c.save();c.translate(x+(X-x)*p,y+(Y-y)*p);
    const ripple=[2.7,5.1,7.25,9.5].map(q=>t-q).find(q=>q>=0&&q<.32);
    if(ripple!==undefined){c.beginPath();c.arc(0,0,12+ripple*120,0,7);c.lineWidth=7;c.strokeStyle=accent;c.stroke()}
    stroke([[0,0],[3,59],[18,45],[31,70],[44,63],[31,39],[52,38],[0,0]],white,4,'#131b27');c.restore();
  }
  for(let i=0;i<5;i++)box(60+i*203,577,186,6,3,i<=phase?accent:'#ffffff35');
  c.restore();
}

  const [brand,bg,accent,domain,film] = ["Versa","#232239","#ffe14d","versa.danielpro.dev",""];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const en = () => /^en/i.test(document.documentElement.lang);
  const t = (pt, eng) => en() ? eng : pt;
  const inline = document.getElementById('dp-guide-inline');
  const stream = () => window.framexPreview?.['edge-guide.mp4'] || film;
  const sample = inline?.querySelector('video');
  let visible = false, userPaused = false, popup = null;
  const sync = () => {
    if (!sample) return;
    if (!visible || popup || document.hidden || document.querySelector('dialog[open]')) {
      if (!sample.paused) sample.pause();
    } else if (!reduced.matches && !userPaused) sample.play().catch(()=>{});
  };
  if (sample) {
    sample.src = stream();
    sample.muted = true;
    sample.addEventListener('pause', () => {
      if (visible && !popup && !document.hidden && !document.querySelector('dialog[open]')) userPaused=true;
    });
    sample.addEventListener('play', () => {userPaused=false;});
    inline.querySelector('button').addEventListener('click', e => openGuide(e.currentTarget, ''));
    if (window.IntersectionObserver) new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=0.45;
      sync();
    },{threshold:[0,.45]}).observe(sample);
    reduced.addEventListener('change',()=>{if(reduced.matches)sample.pause();else sync()});
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('close',sync,true);
  }
  function openGuide(trigger, filename) {
    if (popup || !window.HTMLDialogElement || document.querySelector('dialog[open]')) return;
    const d=document.createElement('dialog');
    d.id='dp-guide';
    d.setAttribute('aria-labelledby','dp-guide-title');
    d.setAttribute('aria-describedby','dp-guide-stop');
    d.lang=en()?'en':'pt-MZ';
    const instructions=[
      t('Confirma o domínio, a versão e o nome do ficheiro.','Check the domain, version and file name.'),
      t('Só para o aviso de transferência pouco frequente, abre o menu ⋯ do ficheiro e escolhe Manter (Keep).','Only for an uncommon download notice, open the file menu ⋯ and select Keep.'),
      t('Se aparecer outra confirmação, abre a seta junto a Eliminar (Delete).','If prompted again, open the arrow beside Delete.'),
      t('Manter mesmo assim (Keep anyway) guarda o ficheiro. Deixa-o fechado.','Keep anyway saves the file. Leave it closed.'),
      t('Antes de abrir, compara o SHA-256 com o valor oficial desta versão.','Before opening, compare the SHA-256 with the official value for this version.')
    ];
    d.innerHTML='<div class="dg-card"><div class="dg-top"><div><div class="dg-brand"></div><h2 id="dp-guide-title"></h2></div><button type="button" autofocus class="dg-x">×</button></div>'+
      '<div class="dg-file" dir="ltr"></div><p id="dp-guide-stop"></p>'+
      '<div class="dg-stage"></div><div class="dg-controls"><button type="button" class="dg-toggle"></button><input type="range" min="0" max="1200" step="1" value="0"><button type="button" class="dg-again">↺</button></div>'+
      '<div class="dg-caption"><span></span><p></p></div><details><summary></summary><ol></ol></details></div>';
    const q=s=>d.querySelector(s);
    const label=(el,str)=>{el.title=str;el.setAttribute('aria-label',str)};
    q('.dg-brand').textContent=brand+'   /   MICROSOFT EDGE';
    q('h2').textContent=t('Antes de abrir o ficheiro','Before you open the file');
    q('.dg-file').textContent=filename || domain;
    label(q('.dg-x'),t('Fechar guia','Close guide'));
    q('#dp-guide-stop').textContent=t('Só para o aviso de ficheiro pouco frequente. Se houver perigo, bloqueio ou dúvida sobre a origem, pára. Mantém as protecções activas.','Only for uncommon downloads. Stop if the file is flagged as unsafe, blocked or from an uncertain source. Keep protections on.');
    q('summary').textContent=t('Ler os passos de verificação','Read the verification steps');
    for(const message of instructions){
      const li=document.createElement('li');li.textContent=message;q('ol').append(li);
    }
    const area=q('.dg-stage'), play=q('.dg-toggle'), bar=q('input');
    label(bar,t('Posição no guia','Guide position'));
    label(q('.dg-again'),t('Rever desde o início','Replay from start'));
    const motion=document.createElement(film?'video':'canvas');
    motion.width=1120;motion.height=630;
    motion.setAttribute('aria-hidden','true');
    area.append(motion);
    let running=false,at=0,prev=0,raf=0,lastStep=-1,unavailable=false;
    const duration=()=>film && Number.isFinite(motion.duration) && motion.duration>0?motion.duration:12;
    function render(){
      if (!film) drawGuide(motion.getContext('2d'),at,brand,bg,accent);
      const progress=at/duration();
      bar.value=Math.round(progress*1200);
      const step=film && brand!=='FRAMEX'?Math.min(4,Math.floor(progress*5)):at<3?0:at<5.4?1:at<7.55?2:at<9.8?3:4;
      if(lastStep!==step){
        lastStep=step;
        q('.dg-caption span').textContent='0'+(step+1)+' / 05';
        q('.dg-caption p').textContent=instructions[step];
      }
    }
    function tick(now){
      if(!running || !d.open)return;
      at=film?motion.currentTime:(at+Math.min((now-prev)/1000,.15))%12;
      prev=now;render();raf=requestAnimationFrame(tick);
    }
    function setPlay(active){
      cancelAnimationFrame(raf);
      running=active && !unavailable && d.open;
      play.textContent=running?'Ⅱ':'▶';
      label(play,running?t('Pausar guia','Pause guide'):t('Reproduzir guia','Play guide'));
      if(film){
        if(!running)motion.pause();
        else motion.play().catch(()=>{if(d.open && motion.paused)setPlay(false)});
      }
      if(running){prev=performance.now();raf=requestAnimationFrame(tick)}
    }
    function seek(pos){
      at=pos*duration();
      if(film)motion.currentTime=at;
      render();
    }
    if(film){
      motion.loop=true; motion.muted=true; motion.playsInline=true;
      motion.addEventListener('error',()=>{
        if(!d.open)return;
        unavailable=true;setPlay(false);area.hidden=true;
        q('.dg-controls').hidden=true;q('.dg-caption').hidden=true;q('details').open=true;
      });
      motion.src=stream();
    }
    bar.addEventListener('input',()=>{setPlay(false);seek(+bar.value/1200)});
    play.onclick=()=>setPlay(!running);
    q('.dg-again').onclick=()=>{seek(0);setPlay(true)};
    q('.dg-x').onclick=()=>d.close();
    d.addEventListener('click',e=>{if(e.target===d)d.close()});
    const hide=()=>{if(document.hidden)setPlay(false)};
    document.addEventListener('visibilitychange',hide);
    const stop=()=>{setPlay(false);document.removeEventListener('visibilitychange',hide);d.remove();popup=null;sync()};
    d.addEventListener('close',()=>{
      stop();
      if(trigger.isConnected)trigger.focus({preventScroll:true});
    },{once:true});
    popup=d;
    document.body.append(d);
    try{d.showModal();sync();render();setPlay(!reduced.matches)}
    catch{stop()}
  }
  // Observe a normal click without cancelling, replacing or reissuing its download.
  document.addEventListener('click',event=>{
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented)return;
    const a=event.target.closest?.('a[href]');
    if(!a || a.matches('[aria-disabled="true"]'))return;
    const url=new URL(a.href,document.baseURI);
    if(url.origin!==location.origin && !(url.origin==='https://github.com' && /^\/danielcodemoz\/[^/]+\/releases\/download\//i.test(url.pathname)))return;
    if(!/\.(?:exe|msi)$/i.test(url.pathname) && !/-windows-x64\.zip$/i.test(url.pathname))return;
    let file=url.pathname.split('/').pop();
    try{file=decodeURIComponent(file)}catch{return}
    openGuide(a,file);
  });
})();
