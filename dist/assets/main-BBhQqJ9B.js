const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/native-DWG6AD85.js","assets/rolldown-runtime-COiEfhsA.js","assets/native-window-DssSaGQs.js","assets/logo-dark-BEYCmoAn.js","assets/logo-dark-B0UB27DU.css","assets/native-window-B4LdJSGj.css","assets/engine-D0Z8sva5.js","assets/input-limit-DH6jx1NC.js","assets/browser-CEmm-GVL.js","assets/types-DD1jAFvm.js"])))=>i.map(i=>d[i]);
import{a as e,d as t,f as n,i as r,l as i,n as a,o,r as s,s as c,t as l,u as ee}from"./logo-dark-BEYCmoAn.js";import{a as te,i as ne,o as u,r as d,t as re}from"./handoff-BB9qqs_Q.js";import{i as f,n as p,t as m}from"./logo-light-BUHcFZzH.js?v=0110";import{n as ie,t as h}from"./engine-D0Z8sva5.js";var g=new Map([[`pdf`,`pdf`],[`doc`,`docs`],[`docx`,`docs`],[`odt`,`docs`],[`txt`,`docs`],[`xlsx`,`docs`],[`ppt`,`slides`],[`pptx`,`slides`],...[`jpg`,`png`,`webp`,`avif`,`gif`,`bmp`,`tif`,`tiff`,`svg`,`ico`,`heic`,`heif`].map(e=>[e,`image`])]),ae=new Map([[`application/msword`,`docs`],[`application/vnd.oasis.opendocument.text`,`docs`],[`text/plain`,`docs`],[`application/vnd.ms-powerpoint`,`slides`]]);function _(t){let n=e(t.name),r=n&&g.get(n);if(r)return r;if(t.type.startsWith(`image/`))return`image`;let i=c(t.type);return i?g.get(i):ae.get(t.type)}function v(e){let t=e[0]&&_(e[0]);return t&&e.every(e=>_(e)===t)?t:void 0}var y=e=>!!e.load,oe=(e,t,n,r)=>h(e.id,t,n,r),se=(e,t)=>{let n=t*Math.PI/180;return[220+Math.cos(n)*e,220+Math.sin(n)*e]},b=(e,t)=>se(e,t).map(e=>e.toFixed(2)).join(` `),ce=(e,t,n,r)=>`M${b(e,n)} A${e} ${e} 0 0 1 ${b(e,r)} L${b(t,r)} A${t} ${t} 0 0 0 ${b(t,n)}Z`,x=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),le=e=>e.dataTransfer?.types.includes(`Files`),ue=()=>new Promise(e=>requestAnimationFrame(()=>e()));function S(e,n){let l=e.querySelector(`.wheel`),te=l.querySelector(`svg`),u=l.querySelector(`.wheel-buttons`),f=l.querySelector(`.wheel-centre`),m=e.querySelector(`.file-input`),h=e.querySelector(`.wheel-status`),g=e.querySelector(`.wheel-message`),ae=e.querySelector(`[data-pick]`),_=e.querySelector(`.wheel-settings`),S=e.querySelector(`[data-back]`),C=e.querySelector(`[data-clear]`),de=e.querySelector(`.lab-tag`),w=e.querySelector(`.wheel-suggest`),T=document.querySelector(`.drag-shade`),E=matchMedia(`(prefers-reduced-motion: reduce)`),D,O=[],k,A=[],j=[],M,N={},P=!1,F=0,I=[],L=!1,R,z=0,B,fe,V,H,U,W,G=!1,K,q=()=>fe?void fe():m.click(),pe=()=>L?W:M,J=e=>t(n(),ne[e]);function Y(e){k!==e&&(k=e,l.querySelectorAll(`[data-slice]`).forEach(t=>{t.classList.toggle(`is-active`,t.dataset.slice===e)}),me())}function me(){let e=O.find(e=>e.id===k),o=e?.recipe??(e?i.find(t=>t.category===e.category&&a(t,I.length?I:j)):void 0);f.setAttribute(`aria-label`,J(`pick`)),f.disabled=R!==void 0,f.classList.toggle(`is-progress`,R!==void 0);let s=A.length>1?`${A.length} ${J(`files`)}`:A[0]?.name;if(R!==void 0)f.innerHTML=`<span class="progress-track" style="--progress:${R}%"></span><strong>${R}%</strong><small>${J(`progress`)}</small>`;else if(P||pe()||L&&!e)f.innerHTML=`${p(pe()?`lock`:`file`,28)}<strong>${J(P?`verifying`:pe()?`locked`:`drop`)}</strong>`;else if(e){let i=o&&!e.disabled?`${[...new Set(o.inputs.map(e=>e.toUpperCase()))].length===1?o.inputs[0].toUpperCase():t(n(),r(e.category).name)} → ${o.output}`:e.name,a=o?{PDF:`pdf`,DOCX:`docs`,JPG:`image`,PNG:`image`,AVIF:`image`,WEBP:`image`}[o.output]??`file`:e.category;f.innerHTML=`${p(e.disabled?`lock`:a,26)}<strong>${x(e.name)}</strong><small>${x(e.disabled?J(`locked`):i)}</small>`}else K?f.innerHTML=`${p(`check`,29)}<strong>${J(`done`)}</strong>`:f.innerHTML=`${p(`file`,31)}<strong>${x(s??J(`wheelHint`))}</strong><small>${J(D?`chooseAction`:A.length?`select`:`pick`)}</small>`}function X(){let o=L?I:j,c=pe(),ee=!!(c||P||R!==void 0),ne=e=>c?J(c):P?J(`verifying`):e.some(e=>y(e)&&a(e,o))?void 0:e.some(y)?J(`wrong`):t(n(),[`Disponível em breve.`,`Coming soon.`]);O=D?i.filter(e=>e.category===D).map(e=>{let r=ne([e]);return{id:e.id,category:e.category,recipe:e,name:t(n(),e.name),disabled:ee||!!r,reason:r}}):s.map(e=>{let r=ne(i.filter(t=>t.category===e.id));return{id:e.id,category:e.id,name:t(n(),e.name),disabled:ee||!!r,reason:r}});let d=D?206:198,re=D?88:84,f=360/O.length;te.innerHTML=`<defs>${s.map(e=>`<linearGradient id="paint-${e.id}" x2="100%" y2="100%"><stop stop-color="${e.color}"/><stop offset="1" stop-color="${e.color}" stop-opacity=".68"/></linearGradient>`).join(``)}</defs>
      <circle class="wheel-dial" cx="220" cy="220" r="${d+9}"/>
      ${O.map((e,t)=>{let n=-90+f*t,i=r(e.category),[a,o]=se(6,n).map(e=>e-220);return`<g class="wedge${e.disabled?` is-disabled`:``}" data-slice="${e.id}" style="--slice:${i.color};--slice-ink:${i.ink};--paint:url(#paint-${i.id});--dx:${a}px;--dy:${o}px;--order:${t}">
          <path class="wedge-shadow" d="${ce(d,re,n-f/2+1.4,n+f/2-1.4)}"/>
          <path class="wedge-face" data-hit="${e.id}" fill="${i.color}" d="${ce(d,re,n-f/2+1.4,n+f/2-1.4)}"/>
          <path class="wedge-marker" d="M${b(d-8,n-f/2+4)} A${d-8} ${d-8} 0 0 1 ${b(d-8,n+f/2-4)}"/>
        </g>`}).join(``)}`,u.innerHTML=O.map((e,t)=>{let[n,i]=se(D?148:141,-90+f*t),a=r(e.category);return`<button type="button" data-slice="${e.id}" ${e.disabled?`aria-disabled="true"`:``} ${e.reason?`title="${x(e.reason)}" aria-label="${x(e.name+` — `+e.reason)}"`:``} style="--x:${n/4.4}%;--y:${i/4.4}%;--slice-ink:${a.ink};--slice:${a.color}">${p(e.disabled?`lock`:e.recipe?`arrow`:e.category,25)}<span>${x(e.name)}</span></button>`}).join(``),l.classList.toggle(`is-subring`,!!D),l.classList.toggle(`is-busy`,R!==void 0);let m=D===`pdf`||D===`tools`||D===`image`||D===`school`,ie=_.querySelector(`details`)?.open;if(_.hidden=!m||!!M||!A.length||R!==void 0,_.hidden||(_.innerHTML=`<details ${ie?`open`:``}><summary>${t(n(),[`Opções de saída`,`Output options`])}</summary>
      ${D===`school`?`
        <label>${t(n(),[`Nome da escola`,`School name`])} <input type="text" maxlength="100" value="${x(N.header??``)}" placeholder="Escola" data-option="header"></label>
        <input type="file" accept=".png,.jpeg,.jpg,.webp" data-option="logo" hidden>
        <button class="quiet logo-picker" type="button" data-logo-picker aria-describedby="logo-status">${t(n(),[`Escolher logótipo`,`Choose a logo`])}</button>
        <span class="logo-label" id="logo-status" role="status">${x(N.logo?.name??t(n(),[`Nenhum ficheiro seleccionado`,`No file selected`]))}</span>
      `:`<label>${t(n(),[`Qualidade`,`Quality`])} <input type="range" min="20" max="100" value="${Math.round((N.quality??(D===`pdf`?.58:.88))*100)}" data-option="quality"></label>
      ${D===`pdf`?`<label>${t(n(),[`Rotação`,`Rotation`])} <select data-option="rotation">${[90,180,270].map(e=>`<option value="${e}" ${N.rotation===e?`selected`:``}>${e}°</option>`).join(``)}</select></label>`:`<label>${t(n(),[`Dimensão máxima (px)`,`Maximum dimension (px)`])}<input type="number" min="64" max="8192" placeholder="1200" value="${N.maxDimension??``}" data-option="maxDimension"></label>`}`}
      ${D===`pdf`?`<label>${t(n(),[`Texto da marca de água`,`Watermark text`])} <input type="text" maxlength="100" placeholder="Versa" value="${x(N.watermark??``)}" data-option="watermark"></label>`:``}
      </details>`),S.hidden=!D,S.innerHTML=`${p(`arrow`,14)} ${J(`back`)}`,de.hidden=!!D,C.hidden=!!D||!A.length,C.innerHTML=`${p(`close`,14)} ${J(`close`)}`,h.textContent=c?J(c):P?J(`verifying`):L?J(G?`ready`:`drop`):A.length?J(`ready`):``,g.hidden=!M&&!K||L,M&&!L)g.innerHTML=`<p>${p(`lock`,18)} ${J(M)}</p>${M===`password`||M===`wrong-password`?`<form><label>${J(`passwordLabel`)} <input type="password" required autocomplete="off"></label><button type="submit">${J(`unlock`)}</button><p role="status"></p></form>`:``}`,g.querySelector(`form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=e.currentTarget.querySelector(`input`);be(A,{password:t.value}).then(()=>{M&&g.querySelector(`input`)?.focus({preventScroll:!0})})});else if(K){let r=new Intl.NumberFormat(n(),{style:`unit`,unit:`kilobyte`,maximumFractionDigits:2});g.innerHTML=`<strong>${x(K.name)}</strong>
        <p>${J(`before`)} ${r.format(K.before/1e3)} · ${J(`after`)} ${r.format(K.blob.size/1e3)}</p>
        <div>${K.native?`<button class="button button-small" type="button" data-open>${t(n(),[`Abrir`,`Open`])}</button>
        <button class="quiet" type="button" data-reveal>${t(n(),[`Mostrar na pasta`,`Show in folder`])}</button>`:`<a class="button button-small" href="${K.url}" download="${x(K.name)}">${p(`down`,16)} ${J(`save`)}</a>`}
        <button class="quiet" type="button" data-reset>${J(`reset`)}</button></div>`;let i=e=>void K?.native?.open(e).catch(()=>{h.textContent=t(n(),[`Ficheiro indisponível.`,`File unavailable.`])});g.querySelector(`[data-open]`)?.addEventListener(`click`,()=>i(!1)),g.querySelector(`[data-reveal]`)?.addEventListener(`click`,()=>i(!0)),g.querySelector(`[data-reset]`)?.addEventListener(`click`,()=>{let t=B;xe(),e.querySelector(`[data-dismiss]`)?V?.():(ae.focus(),t?.idle().catch(()=>{}))})}_e();let v=k;k=void 0,Y(v&&O.some(e=>e.id===v)?v:void 0),me()}let he,ge=``;function _e(){let e=A.length&&!D&&!P&&!M&&!L&&R===void 0&&!K?ee(j):void 0,t=j.length===1&&j[0]===`pdf`&&!B&&!(`__TAURI_INTERNALS__`in window);e||(ge=``);let r=e?[e.id,A.length,j.join(),t,n()].join(`|`):``;if(he=e,w.hidden=!e,!e||r===ge)return;ge=r,w.setAttribute(`aria-label`,J(`suggestion`));let i=A.length>1?`${A.length} ${J(`files`)}`:j[0].toUpperCase();w.innerHTML=`<p class="suggest-label">${J(`suggestion`)}</p>
      <div><button class="button suggest-run" type="button" data-suggest>${p(`arrow`,18)} ${J(`convertNow`)} ${i} → ${e.output} <kbd aria-hidden="true">Enter</kbd></button>
      ${t?`<button class="quiet" type="button" data-edit>${J(`editPdf`)}</button>`:``}</div>`}let ve=()=>{he&&!w.hidden&&Se(he)};w.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.hasAttribute(`data-suggest`)?ve():t?.hasAttribute(`data-edit`)&&A[0]&&re(A[0]).then(()=>{location.href=`/editor#abrir`})});let ye=()=>{K&&URL.revokeObjectURL(K.url),K=void 0};async function be(e,{recipe:t,password:n,preflight:r,inferred:o}={}){if(!e.length||R!==void 0)return;let s=++z;ye(),A=e,j=[],M=void 0,P=!0,o?Z(o,!1):X(),N={...N,password:n};let c=r??await ie(e,n);s===z&&(P=!1,j=c.kinds,M=c.problem,D&&D!==o&&!M&&!i.some(e=>e.category===D&&y(e)&&a(e,j))&&(D=void 0),X(),t&&!M&&y(t)&&a(t,j)?await Se(t):w.hidden||w.querySelector(`[data-suggest]`)?.focus({preventScroll:!0}))}function xe(){++z,ye(),B=void 0,A=[],j=[],M=void 0,N={},P=!1,D=void 0,k=void 0,X()}function Z(e,t=!0){D=e,k=void 0,X(),E.matches||te.animate([{transform:`scale(.88) rotate(-30deg)`,opacity:.55},{transform:`scale(1) rotate(0)`,opacity:1}],{duration:360,easing:`cubic-bezier(.19,1,.36,1)`}),t&&u.querySelector(`button:not([aria-disabled])`)?.focus({preventScroll:!0})}async function Se(e){if(R=0,k=void 0,X(),h.textContent=J(`progress`),!E.matches){let e=document.createElement(`span`);e.className=`suction`,e.innerHTML=p(`file`,36),l.append(e),await e.animate([{transform:`translate(60px,-54px) rotate(-20deg)`},{transform:`translate(0,0) scale(.1)`,opacity:0}],{duration:420,easing:`cubic-bezier(.5,0,.85,.3)`}).finished,e.remove()}let i=B;try{await i?.activity(!0);let t=A.reduce((e,t)=>e+t.size,0),n=await i?.office(e,A)??await oe(e,A,N,e=>{R=i?Math.min(96,e):e,me()});i&&(R=96,me());let a=await i?.save(n);if(R=100,me(),await ue(),K={...n,name:a?.name??n.name,before:t,url:a?``:URL.createObjectURL(n.blob),native:a},!E.matches){let t=document.createElement(`div`);t.className=`confetti`,t.style.color=r(e.category).color,t.innerHTML=Array.from({length:9},(e,t)=>`<i style="--turn:${t*40}deg"></i>`).join(``),l.append(t),setTimeout(()=>t.remove(),720)}}catch(e){R=void 0,X();let r=e instanceof Error?e.message:``;h.textContent=t(n(),[`Não foi possível preparar o resultado.`,`Could not prepare the result.`])+(r?` ${r}`:``);return}finally{i?.activity(!1).catch(()=>{})}if(R=void 0,X(),h.textContent=J(`done`),i){let e=K;setTimeout(()=>{K===e&&R===void 0&&i.idle().catch(()=>{})},3200)}g.querySelector(`a, [data-open]`)?.focus({preventScroll:!0})}function Ce(e){let t=O.find(t=>t.id===e);t&&!t.disabled&&(t.recipe?A.length?Se(t.recipe):q():Z(t.category))}function Q(e){return e instanceof Element?e.closest(`[data-hit], [data-slice]`)?.dataset.hit??e.closest(`[data-slice]`)?.dataset.slice:void 0}function we(e){let t=!D&&e instanceof Node&&l.contains(e),n=t?void 0:Q(e);return{initialWheel:t,slice:O.find(e=>e.id===n)}}function $(){L&&(L=!1,F=0,I=[],W=void 0,G=!1,clearTimeout(H),U=void 0,T.classList.remove(`visible`),e.classList.remove(`is-dragging`),k=void 0,X())}_.addEventListener(`click`,e=>{e.target.closest(`[data-logo-picker]`)&&_.querySelector(`[data-option="logo"]`)?.click()}),_.addEventListener(`input`,e=>{let t=e.target;t.dataset.option===`header`&&(N.header=t.value),t.dataset.option===`watermark`&&(N.watermark=t.value)}),_.addEventListener(`change`,e=>{let r=e.target;if(r.dataset.option===`logo`){let e=r.files?.[0];N.logo=void 0;let i=_.querySelector(`.logo-label`);if(!e){i.textContent=t(n(),[`Nenhum ficheiro seleccionado`,`No file selected`]);return}let a=N;/\.(png|jpe?g|webp)$/i.test(e.name)&&e.size<=8*1024**2?createImageBitmap(e).then(t=>{t.close(),a===N&&i.isConnected&&r.files?.[0]===e&&(N.logo=e,i.textContent=e.name)},()=>{i.textContent=t(n(),[`Logótipo inválido.`,`Invalid logo.`])}):i.textContent=t(n(),[`Escolhe um PNG, JPG ou WebP até 8 MB.`,`Choose a PNG, JPG or WebP up to 8 MB.`])}let i=Number(r.value);r.dataset.option===`quality`&&(N.quality=i/100),r.dataset.option===`rotation`&&(N.rotation=i),r.dataset.option===`maxDimension`&&(N.maxDimension=r.value?Math.max(64,Math.min(8192,i)):void 0)}),l.addEventListener(`pointerover`,e=>Y(Q(e.target))),l.addEventListener(`pointerleave`,()=>Y(Q(document.activeElement))),u.addEventListener(`focusin`,e=>Y(Q(e.target))),u.addEventListener(`focusout`,e=>{u.contains(e.relatedTarget)||Y()}),l.addEventListener(`click`,e=>{let t=Q(e.target);t&&Ce(t)}),ae.addEventListener(`click`,q),f.addEventListener(`click`,q),e.querySelector(`[data-dismiss]`)?.addEventListener(`click`,()=>void V?.()),e.querySelector(`[data-example]`).addEventListener(`click`,()=>void be([d()])),S.addEventListener(`click`,()=>{let e=D;D=void 0,k=void 0,X(),u.querySelector(`[data-slice="${e}"]`)?.focus({preventScroll:!0})}),C.addEventListener(`click`,()=>{xe(),ae.focus()}),m.addEventListener(`change`,()=>{be([...m.files??[]]),m.value=``}),window.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.defaultPrevented&&!e.isComposing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!w.hidden&&!e.target?.closest?.(`button, a, input, select, textarea, summary, [contenteditable]`)?(e.preventDefault(),ve()):e.key===`Escape`&&(L?$():D?S.click():R===void 0&&V?.())}),window.addEventListener(`dragenter`,t=>{if(!le(t)||(t.preventDefault(),R!==void 0)||(++F,L))return;L=!0;let n=[...t.dataTransfer?.items??[]].map(e=>{let t=e.getAsFile();return t?o(t):c(e.type)});I=n.every(e=>!!e)?n:[],T.classList.add(`visible`),e.classList.add(`is-dragging`);let r=l.getBoundingClientRect();(r.top<0||r.bottom>innerHeight)&&e.scrollIntoView({block:`center`}),X()}),window.addEventListener(`dragover`,e=>{le(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),Y(Q(e.target)))}),window.addEventListener(`dragleave`,e=>{le(e)&&--F<=0&&$()}),window.addEventListener(`drop`,e=>{if(!le(e))return;e.preventDefault();let t=[...e.dataTransfer?.files??[]],{initialWheel:n,slice:r}=we(e.target);$(),t.length&&R===void 0&&(r&&!r.disabled&&Z(r.category,!1),B=void 0,be(t,{recipe:r?.disabled?void 0:r?.recipe,inferred:n?v(t):void 0}))});function Te(e,t){return O.find(n=>n.id===Q(document.elementFromPoint(e,t)))}function Ee(e,t){if(!L)return;let n=Te(e,t);Y(n?.id),n?.id!==U&&(U=n?.id,clearTimeout(H),n&&!n.recipe&&!n.disabled&&(H=setTimeout(()=>{L&&U===n.id&&!W&&(Z(n.category,!1),Y(Te(e,t)?.id))},430)))}return X(),{render:X,openCategory:Z,reset:xe,nativeOver:Ee,nativeDropTarget:(e,t)=>we(document.elementFromPoint(e,t)),nativeLeave:$,nativeEnter(t,n,r,i){R===void 0&&(L=!0,I=t,W=i,G=!1,e.classList.add(`is-dragging`),X(),Ee(n,r))},nativeInspect(e){L&&(I=e.kinds,W=e.problem,G=!e.problem,X())},nativeReading(){$(),R===void 0&&(M=void 0,ye(),P=!0,X())},async stageNative(e,t,n,r){if(R!==void 0)return;B=t;let o=r?.slice;o&&!o.disabled&&Z(o.category,!1);let s=o?.recipe??(o?i.find(e=>e.category===o.category&&y(e)&&a(e,n.kinds)):void 0);await be(e,{recipe:o?.disabled?void 0:s,preflight:n,inferred:r?.initialWheel?v(e):void 0})},lock(e){$(),R===void 0&&(xe(),M=e,X())},setPicker(e){fe=e},setDismiss(e){V=e},report(e){h.textContent=e}}}var C=document.querySelector(`#app`),de=e=>{try{return localStorage.getItem(e)}catch{return null}},w=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},T=new URLSearchParams(location.search).get(`desktop`),E=T===`gesture`,D=de(`versa-language`)===`en`?`en`:`pt`,O=de(`versa-theme`)??(matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`),k=e=>t(D,ne[e]),A=e=>`<span data-copy="${e}">${k(e)}</span>`,j=()=>`<button class="switch theme-switch" type="button" data-theme-switch aria-label="${k(`theme`)}"></button>`,M=()=>`<button class="switch language-switch" type="button" data-language-switch aria-label="${k(`language`)}"></button>`,N=()=>`<img class="brand brand-light" src="${m}" width="118" height="42" alt="Versa"><img class="brand brand-dark" src="${l}" width="118" height="42" alt="Versa">`,P=e=>`<span aria-hidden="true" class="spark ${e}">${p(`spark`,28)}</span>`,F=e=>`<h2>${A(e)}</h2>`;C.innerHTML=`
  <a class="skip" href="#roda">${A(`skip`)}</a>
  <header class="masthead">
    <div class="shell masthead-inner">
      <a class="brand-link" href="#top" aria-label="Versa">${N()}</a>
      <nav aria-label="Versa">
        <a href="#categorias">${A(`categories`)}</a>
        <a href="#escolas">${A(`school`)}</a>
        ${T===null?`<a class="nav-editor" href="/editor">${A(`editor`)}</a><a href="#codigo">${A(`source`)}</a>`:``}
        <a href="#faq">${A(`help`)}</a>
      </nav>
      <div class="switches">${M()}${j()}</div>
    </div>
  </header>
  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="shell hero-grid">
        <div class="hero-copy">
          ${P(`hero-spark`)}
          <h1 id="hero-title"><span class="title-line"><span data-copy="title1">${k(`title1`)}</span></span>
          <span class="title-line"><span data-copy="title2">${k(`title2`)}</span></span>
          <span class="title-line marker"><span data-copy="title3">${k(`title3`)}</span></span></h1>
          <p class="tagline" data-copy="tag">${k(`tag`)}</p>
          <p class="hero-description" data-copy="description">${k(`description`)}</p>
          <p class="oss-badge">${A(`ossBadge`)}</p>
          <div class="hero-actions">
            <a class="button download" href="${f}">${p(`windows`,20)} ${A(`download`)}</a>
            <a class="text-link" href="#roda">${A(`browser`)} ${p(`down`,16)}</a>
          </div>
          <p class="download-info">${A(`downloadInfo`)} · <a href="${T===null?`/windows`:`/windows.html`}">${A(`downloadOptions`)}</a></p>
        </div>
        <section class="lab" id="roda" tabindex="-1" aria-labelledby="wheel-title">
          ${E?`<button class="switch gesture-close" type="button" data-dismiss aria-label="${t(D,[`Fechar a roda`,`Close wheel`])}">${p(`close`,19)}</button>`:``}
          <div class="lab-heading">
            <h2 id="wheel-title" data-copy="wheel">${k(`wheel`)}</h2>
            <span class="lab-tag"><i></i>${A(`demo`)}</span>
            <button class="quiet wheel-back" type="button" data-back hidden></button>
          </div>
          <div class="wheel-stage">
            <span class="wheel-note" data-note>${t(D,[`larga aqui!`,`drop it here!`])}</span>
            <svg class="note-arrow" viewBox="0 0 58 48" fill="none" aria-hidden="true"><path d="M3 3q44-5 42 38M34 34l12 10 9-15"/></svg>
            ${P(`wheel-spark`)}
            <div class="wheel">
              <svg class="wheel-graphic" viewBox="0 0 440 440" aria-hidden="true"></svg>
              <div class="wheel-buttons"></div>
              <button class="wheel-centre" type="button"></button>
            </div>
          </div>
          <div class="wheel-controls">
            <input class="file-input" type="file" hidden multiple accept=".pdf,.docx,.xlsx,.pptx,.png,.jpg,.jpeg,.webp,.avif">
            <button class="button button-small pick" type="button" data-pick>${p(`upload`,17)} ${A(`pick`)}</button>
            <button class="quiet" type="button" data-example>${A(`example`)}</button>
          </div>
          <button class="quiet wheel-clear" type="button" data-clear hidden></button>
          <div class="wheel-settings" hidden></div>
          <div class="wheel-status" role="status"></div>
          <div class="wheel-suggest" role="region" aria-label="${k(`suggestion`)}" hidden></div>
          <div class="wheel-message" hidden></div>
        </section>
        ${T===`main`?`<a class="button button-small desktop-editor-link" href="/desktop-editor.html">${p(`pdf`,18)} ${A(`editorLink`)}</a>`:``}
      </div>
      ${T?`<section class="native-settings shell" hidden></section>`:``}
      <div class="shell hero-bottom"><span>${p(`lock`,15)} ${A(`bytes`)}</span><a href="#categorias">${A(`categories`)} ${p(`down`,15)}</a></div>
    </section>
    <section class="band shell" id="categorias">
      ${F(`categoryTitle`)}
      <p data-copy="categoryHint">${k(`categoryHint`)}</p>
      <div class="category-grid"></div>
    </section>
    <section class="windows-band" id="windows">
      <div class="band shell feature">
        <div>
          <p class="kicker" data-copy="windows">${k(`windows`)}</p>
          ${F(`windowsTitle`)}
          <p data-copy="windowsInfo">${k(`windowsInfo`)}</p>
        </div>
        <div class="windows-demo">
          <div class="explorer" aria-hidden="true">
            <div class="explorer-bar"><i></i><i></i><i></i> <span>Versa / Escola</span></div>
            <div class="explorer-body">
              <div class="explorer-file">${p(`pdf`,31)} ficha.pdf</div>
              <div class="explorer-moving">${p(`file`,36)}</div>
              <kbd>Shift</kbd>
              <div class="explorer-wheel"></div>
              <div class="explorer-result">${p(`docs`,31)} ficha (Versa).docx</div>
            </div>
          </div>
          <ol class="windows-steps"></ol>
        </div>
      </div>
    </section>
    ${T===null?`<section class="band shell feature editor-band" id="editor">
      <div><p class="kicker" data-copy="editor">${k(`editor`)}</p>${F(`editorTitle`)}<p data-copy="editorInfo">${k(`editorInfo`)}</p>
      <a class="button" href="/editor">${p(`pdf`,20)} ${A(`editorLink`)}</a></div>
      <div class="lock-sticker" aria-hidden="true">${p(`pdf`,72)}</div>
    </section>`:``}
    <section class="band shell feature privacy" id="privacidade">
      <div><div class="lock-sticker">${p(`lock`,72)}</div><p class="bytes" data-copy="bytes">${k(`bytes`)}</p></div>
      <div>${F(`privacy`)}<p data-copy="privacyInfo">${k(`privacyInfo`)}</p></div>
    </section>
    ${T===null?`<section class="oss-band" id="codigo">
      <div class="band shell feature">
        <div>
          <p class="kicker" data-copy="ossKicker">${k(`ossKicker`)}</p>
          ${F(`ossTitle`)}
          <p data-copy="ossInfo">${k(`ossInfo`)}</p>
          <a class="button" href="https://github.com/danielcodemoz/versa">${p(`arrow`,20)} ${A(`ossLink`)}</a>
        </div>
        <div class="oss-sticker" aria-hidden="true"><strong>MIT</strong><span>Open Source</span></div>
      </div>
    </section>`:``}
    <section class="school-band" id="escolas">
      <div class="band shell feature">
        <div><p class="kicker" data-copy="school">${k(`school`)}</p>${F(`schoolTitle`)}<p data-copy="schoolInfo">${k(`schoolInfo`)}</p>
        <button class="button button-small" type="button" data-school>${A(`schoolLink`)} ${p(`arrow`,16)}</button></div>
        <ul class="school-list"></ul>
      </div>
    </section>
    <section class="band shell faq" id="faq">${F(`faq`)}<div class="questions"></div></section>
  </main>
  <footer><div class="shell footer-inner"><a class="brand-link" href="#top" aria-label="Versa">${N()}</a><p>${A(`footer`)} <a href="https://danielpro.dev">Daniel Marcos</a> · <a href="https://github.com/danielcodemoz/versa">${A(`sourceLink`)}</a></p><div class="switches">${M()}${j()}</div></div></footer>
  <div class="drag-shade" aria-hidden="true"></div>`;var I=C.querySelector(`.lab`),L=S(I,()=>D),R=C.querySelector(`.category-grid`),z=C.querySelector(`.windows-steps`),B=C.querySelector(`.school-list`),fe=C.querySelector(`.questions`);function V(e){I.scrollIntoView({block:`center`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}),L.openCategory(e)}function H(){document.documentElement.dataset.theme=O,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,O===`dark`?`#172825`:`#f4efe3`),C.querySelectorAll(`[data-theme-switch]`).forEach(e=>{e.innerHTML=p(O===`dark`?`sun`:`moon`,19),e.setAttribute(`aria-pressed`,String(O===`dark`))})}var U=[[`Pôr cabeçalho e logótipo num PDF`,`Add a header and logo to a PDF`],[`Transformar fotos de fichas num PDF limpo`,`Turn worksheet photos into a clean PDF`],[`Imprimir duas fichas por folha A4`,`Print two worksheets on one A4 sheet`],[`Juntar os testes da turma num PDF`,`Merge class tests into one PDF`]],W=0;function G(){document.documentElement.lang=D===`pt`?`pt-MZ`:`en`,document.title=`Versa — `+k(`tag`),C.querySelectorAll(`[data-copy]`).forEach(e=>{e.textContent=k(e.dataset.copy)}),C.querySelector(`[data-note]`).textContent=t(D,[`larga aqui!`,`drop it here!`]),C.querySelectorAll(`[data-language-switch]`).forEach(e=>{e.textContent=D===`pt`?`EN`:`PT`,e.setAttribute(`aria-label`,k(`language`))}),C.querySelectorAll(`[data-theme-switch]`).forEach(e=>e.setAttribute(`aria-label`,k(`theme`))),R.innerHTML=s.map(e=>`<button class="category-card" type="button" data-category="${e.id}" style="--card:${e.color};--card-ink:${e.ink}">
    <span class="card-rotator"><span class="card-face">${p(e.id,35)}<strong>${t(D,e.name)}</strong>${p(`arrow`,20)}</span>
    <span class="card-face card-back" aria-hidden="true">${i.filter(t=>t.category===e.id).map(e=>t(D,e.name)).join(` · `)}</span></span>
    <span class="sr-only">${t(D,[`Na roda`,`In the wheel`])}: ${i.filter(t=>t.category===e.id).map(e=>t(D,e.name)).join(`, `)}</span>
  </button>`).join(``),z.innerHTML=u.map((e,n)=>`<li${W===n?` class="current"`:``}>${t(D,e)}</li>`).join(``),B.innerHTML=U.map(e=>`<li>${p(`check`,21)} ${t(D,e)}</li>`).join(``),fe.innerHTML=te.map(([e,n])=>`<details><summary>${t(D,e)}${p(`plus`,20)}</summary><div><p>${t(D,n)}</p></div></details>`).join(``),L.render()}C.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(`themeSwitch`in t.dataset?(O=O===`dark`?`light`:`dark`,w(`versa-theme`,O),H()):`languageSwitch`in t.dataset?(D=D===`pt`?`en`:`pt`,w(`versa-language`,D),G()):t.dataset.category?V(t.dataset.category):`school`in t.dataset&&V(`school`))});var K=matchMedia(`(prefers-reduced-motion: reduce)`),q=C.querySelector(`.hero`);q.addEventListener(`pointermove`,e=>{K.matches||e.pointerType===`touch`||(q.style.setProperty(`--mx`,`${(e.clientX/innerWidth-.5)*18}px`),q.style.setProperty(`--my`,`${(e.clientY/innerHeight-.5)*18}px`))}),q.addEventListener(`pointerleave`,()=>{q.style.removeProperty(`--mx`),q.style.removeProperty(`--my`)}),C.querySelectorAll(`.hero-actions .button`).forEach(e=>{e.addEventListener(`pointermove`,t=>{if(K.matches||t.pointerType===`touch`)return;let n=e.getBoundingClientRect();e.style.translate=`${(t.clientX-n.x-n.width/2)*.07}px ${(t.clientY-n.y-n.height/2)*.1}px`}),e.addEventListener(`pointerleave`,()=>{e.style.translate=``})});var pe=C.querySelector(`.explorer`);function J(){!K.matches&&!document.hidden&&(W=(W+1)%u.length),pe.dataset.step=String(W),Array.from(z.children).forEach((e,t)=>e.classList.toggle(`current`,t===W))}T||setInterval(J,1800),T!==null&&(document.documentElement.classList.add(`desktop`),E&&document.documentElement.classList.add(`gesture`),n(async()=>{let{mountNative:e}=await import(`./native-DWG6AD85.js`).then(e=>e.n);return{mountNative:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(({mountNative:e})=>e(L,()=>D,E)).catch(()=>{`__TAURI_INTERNALS__`in window&&L.report(t(D,[`A ligação com Windows falhou.`,`Could not connect to Windows.`]))})),H(),G(),J();