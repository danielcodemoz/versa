// Web-only companion to the wheel. It never receives files or reads converter state.
function mountVersaTour() {
  const hero = document.querySelector('main .hero')
  if (!hero || new URLSearchParams(location.search).has('desktop') || !('IntersectionObserver' in window)) return
  const chapters = [
    [0, 'Escolher um PDF', 'Choose a PDF'],
    [3.03, 'Extrair o texto', 'Extract the text'],
    [8.79, 'Dois PDFs num ZIP', 'Two PDFs in one ZIP'],
    [15.97, 'Carimbar uma ficha', 'Stamp a worksheet']
  ]
  const svg = path => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>'
  const section = document.createElement('section')
  section.id = 'demonstracao'
  section.setAttribute('aria-labelledby', 'tour-title')
  section.innerHTML = `
    <div class="tour-layout shell band">
      <div class="tour-copy">
        <p class="tour-note"></p>
        <h2 id="tour-title"></h2>
        <div class="tour-chapters" role="group">
          ${chapters.map(([at], i) => '<button type="button" data-at="'+at+'"><b>0'+(i+1)+'</b><span></span><small>0:'+String(Math.round(at)).padStart(2,'0')+'</small></button>').join('')}
        </div>
      </div>
      <div class="tour-player">
        <video id="versa-film" width="1280" height="800" autoplay muted playsinline loop preload="none"></video>
        <div class="tour-controls">
          <button type="button" class="tour-play">${svg('M6 4v16l13-8Z')}</button>
          <span class="tour-time">0:00</span>
          <input type="range" min="0" max="1000" value="0">
          <span>0:26</span>
          <button type="button" class="tour-full">${svg('M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5')}</button>
        </div>
      </div>
    </div>`
  const get = selector => section.querySelector(selector)
  const film = get('video')
  if (!film.canPlayType('video/mp4')) return
  const player = get('.tour-player'), toggle = get('.tour-play'), seek = get('input'), full = get('.tour-full')
  const steps = [...section.querySelectorAll('[data-at]')]
  const link = document.createElement('a')
  link.className = 'tour-jump'
  link.href = '#demonstracao'
  link.innerHTML = svg('M6 4v16l13-8Z') + '<span></span>'
  hero.querySelector('.hero-bottom a').before(link)
  hero.after(section)
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const clock = t => '0:' + String(Math.floor(t)).padStart(2,'0')
  const label = (button, name) => { button.title = name; button.setAttribute('aria-label', name) }
  let visible = false, paused = reduced.matches, blocked = false, lang, target = null
  const tr = (pt,en) => lang === 'pt' ? pt : en

  function timeline() {
    const t = target ?? film.currentTime
    const active = steps.filter(step => Number(step.dataset.at) <= t).pop()
    for (const step of steps) {
      if (active === step) step.setAttribute('aria-current','true')
      else step.removeAttribute('aria-current')
    }
    get('.tour-time').textContent = clock(t)
    seek.value = Math.round(1000 * t / (film.duration || 26.2))
    seek.setAttribute('aria-valuetext', clock(t) + ' / 0:26')
    seek.style.setProperty('--pos', Number(seek.value) / 10 + '%')
  }
  function buttons() {
    label(toggle, film.paused ? tr('Reproduzir vídeo','Play video') : tr('Pausar vídeo','Pause video'))
    toggle.querySelector('path').setAttribute('d',film.paused ? 'M6 4v16l13-8Z' : 'M5 4h5v16H5zM14 4h5v16h-5z')
    label(full,document.fullscreenElement ? tr('Sair do ecrã inteiro','Exit full screen') : tr('Ecrã inteiro','Full screen'))
  }
  function sync() {
    const shown = (visible || document.fullscreenElement === player || film.webkitDisplayingFullscreen) &&
      !document.hidden && !document.querySelector('dialog[open]') && !section.hidden
    const run = !!shown && !paused && !blocked
    film.autoplay = run
    if (!run) film.pause()
    if (shown && (run || target !== null) && !film.hasAttribute('src')) {
      film.preload = 'metadata'
      film.src = 'https://github.com/danielcodemoz/versa/releases/download/site-demo-20261229/versa-' + lang + '.mp4'
    }
    if (run && film.paused) film.play().catch(e => {
      if (e.name === 'NotAllowedError') blocked = true
      buttons()
    })
    buttons()
  }
  function jump(time) {
    target = time
    if (film.readyState >= 1) {
      film.currentTime = Math.min(time, film.duration)
      target = null
    }
    timeline()
  }
  function translate() {
    const next = document.documentElement.lang.startsWith('en') ? 'en' : 'pt'
    if (lang === next) return
    lang = next
    link.querySelector('span').textContent = tr('Ver em acção','Watch demo')
    get('.tour-note').textContent = tr('26 segundos','26 seconds')
    get('h2').textContent = tr('Versa em acção','Versa in action')
    get('.tour-chapters').setAttribute('aria-label',tr('Capítulos do vídeo','Video chapters'))
    steps.forEach((b,i) => { b.querySelector('span').textContent = tr(chapters[i][1],chapters[i][2]) })
    seek.setAttribute('aria-label',tr('Posição no vídeo','Video position'))
    film.setAttribute('aria-label',tr('Demonstração do Versa com fichas de exemplo','Versa walkthrough with sample worksheets'))
    film.poster = '/tour-' + lang + '.webp'
    if (film.hasAttribute('src')) {
      target = target ?? film.currentTime
      film.pause()
      film.removeAttribute('src')
      film.load()
    }
    blocked = false
    sync()
  }
  film.muted = true
  film.onloadedmetadata = () => { if (target !== null) jump(target); timeline() }
  film.onplay = film.onpause = buttons
  film.ontimeupdate = timeline
  film.onerror = () => { section.hidden = true; link.hidden = true }
  toggle.onclick = film.onclick = () => { paused = !film.paused; blocked = false; sync() }
  seek.oninput = () => { jump(Number(seek.value) * (film.duration || 26.2) / 1000); sync() }
  for (const step of steps) step.onclick = () => {
    jump(Number(step.dataset.at))
    paused = blocked = false
    if (!visible) player.scrollIntoView({block:'center',behavior:'instant'})
    sync()
  }
  full.hidden = !player.requestFullscreen && !film.webkitEnterFullscreen
  full.onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (player.requestFullscreen) await player.requestFullscreen()
    else film.webkitEnterFullscreen()
  }
  reduced.addEventListener('change', () => { paused = reduced.matches; sync() })
  document.addEventListener('visibilitychange', sync)
  document.addEventListener('fullscreenchange', sync)
  new MutationObserver(translate).observe(document.documentElement, {attributes:true,attributeFilter:['lang']})
  new MutationObserver(sync).observe(document.body, {attributes:true,attributeFilter:['open'],subtree:true})
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .15
    sync()
  }, {threshold:[0,.15]}).observe(player)
  translate()
  timeline()
  if (location.hash === link.hash) section.scrollIntoView({behavior:'instant'})
}
document.addEventListener('DOMContentLoaded',mountVersaTour,{once:true})
