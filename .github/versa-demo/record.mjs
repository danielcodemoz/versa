// Record real conversions in the built Versa web app, using only synthetic classroom documents.
import {chromium} from '@playwright/test';
import {PDFDocument,StandardFonts,rgb} from 'pdf-lib';
import {preview} from 'vite';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import graphics from './capture/node_modules/@napi-rs/canvas/index.js';
const {createCanvas,loadImage}=graphics;
const lang=process.argv[2],pt=lang==='pt', W=1408,H=880;
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
const browser=await chromium.launch({channel:'msedge'});
const page=await browser.newPage({viewport:{width:W,height:H},deviceScaleFactor:1.5,reducedMotion:'reduce',locale:pt?'pt-PT':'en-GB'});
page.setDefaultTimeout(10000);
const frames=[],points=[],taps=[];
const el=s=>page.locator(s).first();
const point=(t,x,y)=>points.push([t,x,y]);
async function shot(t){
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(140);
  frames.push([t,await loadImage(await page.screenshot({animations:'disabled'}))]);
}
async function hit(t,s,act=null,fx=.5,fy=.5){
  const item=el(s);
  await item.waitFor();
  await item.scrollIntoViewIfNeeded();
  const r=await item.boundingBox(),x=r.x+r.width*fx,y=r.y+r.height*fy;
  console.log('Step',t,s,Math.round(x),Math.round(y));
  point(t-.12,x,y);point(t+.18,x,y);taps.push([t,x,y]);
  if(act)await act(item);else await item.click();
  await shot(t+.09);
}
async function save(t,s,extension){
  const file=page.waitForEvent('download');
  await hit(t,s);
  const download=await file;
  assert(download.suggestedFilename().endsWith(extension));
  assert(readFileSync(await download.path()).length>12);
  console.log('Download OK',extension);
}
async function worksheet(){
  const pdf=await PDFDocument.create(),sheet=pdf.addPage([650,445]);
  const bold=await pdf.embedFont(StandardFonts.HelveticaBold),regular=await pdf.embedFont(StandardFonts.Helvetica);
  const ink=rgb(.095,.10,.20), green=rgb(.04,.29,.23);
  function rect(x,y,w,h,color){sheet.drawRectangle({x,y,width:w,height:h,color})}
  function line(txt,x,y,size=15,font=regular,color=ink){sheet.drawText(txt,{x,y,size,font,color})}
  rect(0,0,650,445,rgb(1,.994,.96));
  rect(0,344,650,101,green);
  line(pt?'GEOGRAFIA    /    FICHA 01':'GEOGRAPHY    /    SHEET 01',32,410,12,bold,rgb(1,.89,.22));
  line(pt?'Rios de Moçambique':'Rivers of Mozambique',32,366,31,bold,rgb(1,1,1));
  rect(32,283,586,35,rgb(1,.90,.44));
  line(pt?'01    Onde desagua o rio Zambeze?':'01    Where does the Zambezi River flow into the sea?',43,295,15,bold);
  line(pt?'No oceano Índico, na costa de Moçambique.':'In the Indian Ocean, off the coast of Mozambique.',44,252,15);
  rect(32,179,586,35,rgb(.76,.91,.89));
  line(pt?'02    Indica dois outros rios do país.':'02    Name two other rivers in the country.',43,191,15,bold);
  line(pt?'O Limpopo e o Rovuma.':'The Limpopo and the Rovuma.',44,147,15);
  line(pt?'VERSA   /   EXEMPLO':'VERSA   /   EXAMPLE',36,27,10,bold,green);
  return Buffer.from(await pdf.save());
}
try{
  const url='http://127.0.0.1:4173/';
  await page.addInitScript(code=>localStorage.setItem('versa-language',code),lang);
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.goto(url);await el('.wheel-centre').waitFor();
  const pdf=await worksheet();
  // Keep the working wheel intact. Put the instructional titles in the marketing column only.
  await page.addStyleTag({content:'.hero-grid{padding-block:14px!important;min-height:790px}.hero-bottom{display:none}.hero{justify-content:flex-start}.lab{align-self:center}.wheel{width:390px}.hero-copy .step{font:400 36px var(--brush);color:var(--red);display:block;margin-bottom:23px;transform:rotate(-3deg)}.hero-copy .verb{display:block;font:800 74px/.99 var(--display);letter-spacing:-.055em}.hero-copy mark{line-height:1.25;display:inline-block;transform:rotate(-2deg);background:var(--marker);color:#1a1a2e;padding:0 14px 5px 8px}.hero-copy .explain{font:580 26px/1.24 var(--body);display:block;margin-top:23px;max-width:450px}'});
  async function caption(t,n,title,mark,sub){
    await page.locator('.hero-copy').evaluate((area,[number,title,mark,sub])=>{
      area.innerHTML='<span class="step"></span><strong class="verb"></strong><strong class="verb"><mark></mark></strong><span class="explain"></span>';
      area.querySelector('.step').textContent=number;
      area.querySelector('.verb').textContent=title;
      area.querySelector('mark').textContent=mark;
      area.querySelector('.explain').textContent=sub;
    },[n,title,mark,sub]);await shot(t);
  }
  const files=[1,2].map(n=>({name:(pt?'Ficha-':'Sheet-')+n+'.pdf',mimeType:'application/pdf',buffer:pdf}));
  point(0,554,656);point(.53,554,656);
  await shot(0);
  await caption(1.05,'01 / 04',pt?'Escolhe':'Choose',pt?'um PDF.':'a PDF.',pt?'Podes começar com a ficha de exemplo.':'Try the sample worksheet.');
  await hit(1.68,'[data-example]');
  await el('[data-suggest]').waitFor();await shot(2.15);
  await caption(3.03,'02 / 04',pt?'Extrai':'Extract',pt?'o texto.':'the text.',pt?'Na roda, escolhe PDF e depois «Para texto».':'On the wheel, choose PDF, then the text option.');
  await hit(3.47,'.wheel-buttons [data-slice=pdf]');
  await hit(5.23,'.wheel-buttons [data-slice=pdf-text]');
  await el('.wheel-message a[download]').waitFor();await shot(5.75);
  await caption(5.95,'02 / 04',pt?'Guarda':'Save',pt?'o resultado.':'the result.',pt?'O texto já está pronto para descarregar.':'Your text file is ready to download.');
  await save(7.25,'.wheel-message a[download]','.txt');
  await hit(8.27,'[data-reset]');
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await caption(8.79,'03 / 04',pt?'Duas fichas,':'Two files,',pt?'um ZIP.':'one ZIP.',pt?'Roda os dois PDFs de uma só vez.':'Rotate both PDFs in one go.');
  await hit(9.47,'[data-pick]',async b=>{
    const chooser=page.waitForEvent('filechooser');
    await b.click();await (await chooser).setFiles(files);
  });
  await el('[data-suggest]').waitFor();await shot(10.05);
  await hit(11.24,'.wheel-buttons [data-slice=pdf]');
  await hit(12.52,'.wheel-buttons [data-slice=pdf-rotate]');
  await el('.wheel-message a[download]').waitFor();await shot(13.04);
  await save(14.58,'.wheel-message a[download]','.zip');
  await hit(15.42,'[data-reset]');
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await shot(15.83);
  await caption(15.97,'04 / 04',pt?'Carimba':'Stamp',pt?'a ficha.':'the sheet.',pt?'Abre o editor e guarda uma cópia.':'Open the editor and save a copy.');
  await hit(16.75,'.nav-editor');
  await el('input[data-open]').setInputFiles(files[0]);
  await el('[data-thumbs] img').waitFor();
  await shot(17.38);
  await hit(18.92,'[data-stamp]',async b=>b.selectOption('approved'));
  await page.locator('[data-wrap]').evaluate(e=>e.scrollIntoView({block:'end',behavior:'instant'}));
  await shot(19.33);
  await hit(20.15,'[data-sheet]',async b=>{
    const r=await b.boundingBox();
    await b.click({position:{x:r.width*.66,y:r.height*.77}});
  },.66,.77);
  await el('.ed-stamp').waitFor();await shot(20.53);
  await save(22.18,'[data-act=save]','.pdf');
  await shot(22.8);
  await page.goto(url);await el('.wheel-centre').waitFor();await shot(23.64);
  await hit(24.1,'[data-theme-switch]');
  await hit(25.38,'[data-theme-switch]');
  point(26.1,554,656);frames.push([26.1,frames[0][1]]);
  console.log('Captured',frames.length,lang);
}finally{await browser.close();await new Promise(done=>server.httpServer.close(done))}
const camera=[
 [0,1,0,0],[19.12,1,0,0],[20.08,1.225,213,160],[21.37,1.225,213,160],[22,1,0,0]
];
function interpolate(track,t){
  let i=0;
  while(i<track.length-1&&track[i+1][0]<=t)i++;
  const a=track[i],b=track[i+1]||a;
  const u=a===b?0:(1-Math.cos(Math.PI*(t-a[0])/(b[0]-a[0])))/2;
  return a.slice(1).map((x,j)=>x+(b[j+1]-x)*u);
}
const out='versa-'+lang+'.mp4';
const ff=spawn('./capture/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',[
  '-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1280x800','-r','30','-i','pipe:0',
  '-an','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out
],{stdio:['pipe','inherit','inherit']});
const done=once(ff,'close');
const canvas=createCanvas(1280,800),ctx=canvas.getContext('2d');
const strip=createCanvas(1440,1200),review=strip.getContext('2d');
let current=0,k=0;
for(let f=0;f<786;f++){
  const t=f/30,[z,left,top]=interpolate(camera,t),[x,y]=interpolate(points,t);
  while(frames[current+1]?.[0]<=t)current++;
  ctx.save();ctx.scale(1280/W,800/H);ctx.scale(z,z);ctx.translate(-left,-top);
  ctx.drawImage(frames[current][1],0,0,W,H);
  for(const [time,m,n] of taps){
    const d=(t-time)/.55;if(d<0||d>=1)continue;
    ctx.beginPath();ctx.arc(m,n,10+d*23,0,Math.PI*2);
    ctx.strokeStyle='rgba(235,67,30,'+(1-d)+')';ctx.lineWidth=3;ctx.stroke();
  }
  ctx.translate(x,y);ctx.scale(1/z,1/z);
  ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);ctx.fillStyle='#ffce1e99';ctx.fill();
  ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fillStyle='#c63518';ctx.fill();
  ctx.strokeStyle='white';ctx.lineWidth=2.3;ctx.stroke();ctx.restore();
  if(f===138)writeFileSync('versa-'+lang+'.webp',canvas.toBuffer('image/webp',91));
  if([0,80,142,203,249,318,385,444,525,604,632,735].includes(f)){
    review.drawImage(canvas,k%3*480,Math.floor(k/3)*300,480,300);k++;
  }
  if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain');
}
ff.stdin.end();
assert.equal((await done)[0],0);
writeFileSync('tour-review.jpg',strip.toBuffer('image/jpeg',86));
console.log('Recorded 26.2 s',readFileSync(out).length,'bytes');
