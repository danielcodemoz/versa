import"./style-CEE8CbCs.js";import{d as t,f as activateLicense,m as removeLicense,p as loadLicense}from"./catalog-pro-v1.js";import{n as icon,t as logoLight}from"./logo-light-Fq1C7WXC.js";import{t as logoDark}from"./logo-dark-ME5wp82u.js";

// Annual prices in MZN.
const plans = [
  { id: 'individual', name: ['Individual', 'Individual'], price: 1200, devices: ['1 computador', '1 computer'] },
  { id: 'school', name: ['Escola', 'School'], price: 6000, devices: ['até 10 computadores', 'up to 10 computers'] },
]

// Public payment details approved by the merchant.
// Each URL must be a separate verified one-year purchase for the matching plan.
const payment = {
  open: true,
  contact: 'danielmarcos173@gmail.com',
  individual: { price: 1200, checkout: '' },
  school: { price: 6000, checkout: '' },
  bci: { nib: '000800002080651710195', beneficiary: 'Daniel Marcos Domingos Manganhe' },
}









const app = document.querySelector                ('#pro-app')
const stored = (key        ) => { try { return localStorage.getItem(key) } catch { return null } }
const persist = (key        , value        ) => { try { localStorage.setItem(key, value) } catch { /* Private browsing. */ } }
let language           = stored('versa-language') === 'en' ? 'en' : 'pt'
let theme = stored('versa-theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
let current
let message = ''
let busy = false
const home = location.pathname === '/pro.html' && new URLSearchParams(location.search).get('desktop') === 'main' ? '/desktop.html?desktop=main' : '/'
const phrase = (text        ) => t(language, text)
const money = (value        ) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, language === 'pt' ? '.' : ',') + ' MT'
const problems                                 = {
  inactive: ['A chave não está activa ou atingiu o limite de activações. Contacta o apoio para mudar de dispositivo.', 'Inactive key or activation limit reached. Contact support to change devices.'],
  storage: ['Permite que o Versa guarde a activação neste navegador.', 'Allow Versa to save your activation in this browser.'],
  network: ['Não foi possível validar a chave. Verifica a ligação e tenta novamente.', 'Could not verify the key. Check your connection and try again.'],
  'not-configured': ['Usa a chave enviada pelo DanielPro.', 'Use the key provided by DanielPro.'],
  format: ['Copia a chave completa que recebeste por e-mail.', 'Copy the full key from your email.'],
  signature: ['Chave não reconhecida. Confirma que a copiaste sem alterações.', 'Key not recognised. Check that you copied it unchanged.'],
  expired: ['Esta licença já expirou. Pede a renovação.', 'This licence has expired. Ask for a renewal.'],
}
const features           = [
  ['Converte documentos do Office em PDF e imagens em JPG, PNG, WebP ou AVIF.', 'Convert Office files to PDF and images to JPG, PNG, WebP or AVIF.'],
  ['Comprime, roda, aplica marcas de água ou reconhece texto em lote. Recebe tudo num ZIP.', 'Compress, rotate, watermark or run OCR in batches. Get everything in one ZIP.'],
  ['Apoio directo por mensagem.', 'Direct support by message.'],
]
function status() {
  if (current?.ok) {
    const until = current.payload.e ? phrase([`válida até ${current.payload.e}`, `valid until ${current.payload.e}`]) : phrase(['sem data de fim', 'no end date'])
    return `<p class="pro-ok" role="status">${icon('arrow', 16)} ${phrase(['Licença activa ·', 'Active licence ·'])} <strong data-holder></strong> · ${until}</p>`
  }
  const problem = current && !current.ok ? phrase(problems[current.problem]) : message
  return `<p class="pro-problem" role="status">${problem}</p>`
}

let picked = 0
let bank = false
const purchase = () => {
  const plan = plans[picked]
  const offer = payment[plan.id]
  const method = bank ? 'BCI' : offer.checkout ? 'M-Pesa · EscalePay' : 'M-Pesa'
  const label = phrase(plan.name)
  const enabled = payment.open && offer.price === plan.price
  const url = enabled && /^https:\/\/checkout\.escalepay\.com\/\d{5,14}$/.test(offer.checkout) &&
    payment.individual.checkout !== payment.school.checkout ? offer.checkout : ''
  const transfer = enabled && /^0008\d{17}$/.test(payment.bci.nib) && payment.bci.beneficiary.trim()
  const subject = 'Versa Pro · '+label+' · '+method+' · '+money(plan.price)
  const mail = (reference        ) => {
    const body = phrase(reference ?
      ['Olá! Segue a referência da transacção para '+subject+'.','Hello! Here is the payment reference for '+subject+'.'] :
      ['Olá! Gostaria de adquirir '+subject+'. Podem enviar os dados de pagamento?', 'Hello! I would like to purchase '+subject+'. Please send the payment instructions.'])
    return 'mailto:'+payment.contact+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body+'\n\n'+phrase(['Nome ou escola','Name or school'])+': '+(reference?'\n'+phrase(['Referência','Reference'])+': ':''))
  }
  const ready = bank ? transfer : url || (enabled && !offer.checkout)
  return `<div class="vp-total"><span>${label} · ${phrase(['12 meses','12 months'])}</span><b>${money(plan.price)}</b></div>
    <p>${phrase(['Pagamento único com renovação manual. Confirmamos o pagamento e enviamos a chave por e-mail.', 'One payment with manual renewal. We verify payment and email your key.'])}</p>
    ${!ready ? `<a class="vp-action" href="${mail(false)}">${bank ? phrase(['Pedir dados do BCI','Request BCI details']) : phrase(['Pedir instruções M-Pesa','Request M-Pesa details'])} ${icon('arrow',19)}</a>
      <p>${phrase(['Aguarda as instruções antes de pagar.','Wait for instructions before paying.'])}</p>` :
    bank ? `<p>BCI · <strong data-beneficiary></strong></p><code>${payment.bci.nib}</code>
      <button class="vp-plain" type="button" data-copy>${phrase(['Copiar NIB','Copy NIB'])}</button>` :
    url ? `<a class="vp-action" href="${url}" rel="noreferrer">${phrase(['Pagar na EscalePay','Pay on EscalePay'])} ${icon('arrow',19)}</a>` :
    `<div class="vp-qr"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 29 29" class="qr" role="img" aria-label="QR M-Pesa"><path fill="#fff" d="M-2 -2h29v29h-29z"/><path class="qrline" stroke="#111" d="M2 2.5h7m2 0h4m1 0h7m-21 1h1m5 0h1m4 0h1m2 0h1m5 0h1m-21 1h1m1 0h3m1 0h1m1 0h2m2 0h1m1 0h1m1 0h3m1 0h1m-21 1h1m1 0h3m1 0h1m4 0h1m2 0h1m1 0h3m1 0h1m-21 1h1m1 0h3m1 0h1m1 0h2m4 0h1m1 0h3m1 0h1m-21 1h1m5 0h1m1 0h1m2 0h2m1 0h1m5 0h1m-21 1h7m1 0h1m1 0h1m1 0h1m1 0h7m-12 1h2m-10 1h1m2 0h1m1 0h1m1 0h1m2 0h3m1 0h2m1 0h1m-16 1h1m4 0h2m2 0h2m2 0h1m1 0h2m-19 1h11m3 0h2m3 0h1m-21 1h1m2 0h2m2 0h3m1 0h2m2 0h2m1 0h1m-19 1h5m1 0h4m1 0h1m1 0h1m1 0h1m1 0h4m-13 1h2m1 0h1m1 0h3m2 0h1m-19 1h7m2 0h1m3 0h8m-21 1h1m5 0h1m4 0h1m4 0h1m3 0h1m-21 1h1m1 0h3m1 0h1m1 0h4m1 0h2m2 0h2m1 0h1m-21 1h1m1 0h3m1 0h1m5 0h5m2 0h2m-21 1h1m1 0h3m1 0h1m2 0h2m1 0h1m2 0h2m1 0h1m-19 1h1m5 0h1m1 0h1m1 0h3m4 0h1m2 0h1m-21 1h7m2 0h1m1 0h1m1 0h3m2 0h3"/></svg><p>${phrase(['Lê o QR no M-Pesa. Confirma o nome do destinatário e paga ','Scan in the M-Pesa app, check the recipient and enter '])}<strong>${money(plan.price)}</strong>.</p></div>`}
    <a class="${ready && !url?'vp-action':'vp-free'}" href="${mail(true)}">${phrase(['Já paguei · enviar referência','Already paid · send reference'])}</a>
    <small>${phrase(['Envia só o nome e a referência. Nunca envies o PIN.','Send only your name and payment reference. Never send your PIN.'])} ${payment.contact}</small>`
}
function updateOrder() {
  const panel = app.querySelector('[data-order]')
  panel.innerHTML = purchase()
  const holder = panel.querySelector('[data-beneficiary]')
  if (holder) holder.textContent = payment.bci.beneficiary
}
function render() {
  document.documentElement.lang = language === 'pt' ? 'pt-MZ' : 'en'
  document.documentElement.dataset.theme = theme
  document.title = 'Versa Pro'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#172825' : '#f4efe3')
  const pending = !busy && !current ? app.querySelector                  ('input[name=key]')?.value : ''
  app.innerHTML = `
    <header class="masthead"><div class="shell masthead-inner">
      <a class="brand-link" href="${home}" aria-label="Versa"><img class="brand brand-light" src="${logoLight}" alt="Versa"><img class="brand brand-dark" src="${logoDark}" alt="Versa"></a>
      <div class="switches">
        <button class="switch language-switch" type="button" data-language aria-label="${phrase(['Mudar para inglês', 'Switch to Portuguese'])}">${language === 'pt' ? 'EN' : 'PT'}</button>
        <button class="switch theme-switch" type="button" data-theme aria-label="${phrase(['Mudar tema', 'Change theme'])}" aria-pressed="${theme === 'dark'}">${icon(theme === 'dark' ? 'sun' : 'moon', 19)}</button>
      </div>
    </div></header>
    <main class="hero vp"><div class="shell vp-wrap">
    <section class="vp-intro">
      <a class="text-link release-back" href="${home}#roda">${icon('arrow',16)} ${phrase(['Voltar à roda','Back to the wheel'])}</a>
      <h1>Versa <span>Pro</span></h1>
      <a class="vp-free" href="#activar">${phrase(['Já tenho uma chave','I have a key'])} ↓</a><br><br>
      <p>${phrase(['Converte vários ficheiros de uma só vez no Versa Web. Os ficheiros ficam no teu computador.','Convert several files at once in Versa Web. Your files stay on your computer.'])}</p>
      <svg viewBox="0 0 386 180" class="vp-art" aria-hidden="true" fill="none" stroke="#1a1a2e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M21 148H362" stroke="currentColor" stroke-dasharray="2 9"/>
  ${['PDF','XLS','JPG'].map((f,i)=>`<g transform="translate(${15+i*42} ${40-i*10}) rotate(${i*9-13} 40 55)">
    <path d="M6 0H53L78 25V98Q78 104 72 104H6Q0 104 0 98V6Q0 0 6 0Z" fill="#fffdf4"/>
    <path d="M53 0V25H78" fill="${['#ff765d','#72d6a7','#95b6ff'][i]}"/>
    <path d="M14 27H35M14 38H52"/><rect x="10" y="54" width="58" height="32" rx="5" fill="${['#ff765d','#72d6a7','#95b6ff'][i]}"/>
    <text x="39" y="76" text-anchor="middle" fill="#1a1a2e" stroke="none" font-size="19" font-weight="900">${f}</text></g>`).join('')}
  <path d="M195 81Q213 67 237 80M225 63L239 81L218 85" stroke="currentColor" stroke-width="4"/>
  <g transform="rotate(7 309 94)"><rect x="263" y="31" width="103" height="120" rx="11" fill="#1a1a2e"/>
  <rect x="258" y="25" width="103" height="120" rx="11" fill="#ffdf47"/>
  <path d="M302 26V73H317V26" fill="#fffdf4"/><path d="M303 32H310M309 40H316M303 48H310M309 56H316M303 64H310"/>
  <rect x="299" y="69" width="21" height="21" rx="5" fill="#fffdf4"/><path d="M308 83H312"/>
  <text x="310" y="127" text-anchor="middle" fill="#1a1a2e" stroke="none" font-size="32" font-weight="900">ZIP</text></g>
  <path d="M216 112Q215 132 197 134Q215 135 216 155Q217 135 235 134Q217 132 216 112Z" fill="#ff745d"/>
  <path d="M249 30L234 16M246 41L231 39M261 22L259 9" stroke="var(--red)" stroke-width="4"/></svg>
      <ul>${features.map(item=>`<li>${phrase(item)}</li>`).join('')}</ul>
      <a href="${home}#roda" class="vp-free">${phrase(['Converter grátis, um ficheiro de cada vez','Convert for free, one file at a time'])} ${icon('arrow',16)}</a>
    </section>
    <section class="vp-card">
      <h2>${phrase(['Escolhe o teu plano','Choose your plan'])}</h2>
      <fieldset><legend>${phrase(['Licença anual','Annual licence'])}</legend>
      <div class="vp-options">${plans.map((plan,i)=>`<label><input type="radio" name="plan" value="${i}" ${picked===i?'checked':''}>
        <strong>${phrase(plan.name)}</strong><b>${money(plan.price)}</b><small>${phrase(plan.devices)}</small></label>`).join('')}</div></fieldset>
      <fieldset><legend>${phrase(['Como preferes pagar?','How would you like to pay?'])}</legend>
      <div class="vp-options vp-pay"><label><input type="radio" name="method" value="mobile" ${bank?'':'checked'}><strong>M-Pesa</strong><small>${payment[plans[picked].id].checkout ? 'EscalePay' : phrase(['Código QR','QR code'])}</small></label>
      <label><input type="radio" name="method" value="bank" ${bank?'checked':''}><strong>BCI</strong><small>${phrase(['Transferência','Bank transfer'])}</small></label></div></fieldset>
      <div data-order aria-live="polite" aria-atomic="true"></div>
    </section>
    <section class="vp-activate" id="activar">
      <h2>${phrase(['Já tens uma chave?', 'Already have a key?'])}</h2>
      <p class="vp-note">${phrase(['Cada perfil de navegador ocupa um lugar no Versa Web. A validação precisa de Internet. Os ficheiros são processados localmente.', 'Activate in Versa Web. Each browser profile uses one seat. Verification requires Internet access. Files are processed locally.'])}</p>
      <form class="pro-form" novalidate>
        <label>${phrase(['Chave Pro', 'Pro key'])} <input type="password" name="key" maxlength="512" autocomplete="off" spellcheck="false" placeholder="${phrase(['Cola a chave recebida por e-mail','Paste the key from your email'])}"></label>
        <button class="button" type="submit" ${busy ? "disabled":""}>${phrase(['Activar', 'Activate'])}</button>
        ${current?.ok ? `<button class="button button-secondary" type="button" data-remove>${phrase(['Esquecer chave', 'Forget key'])}</button>` : ''}
      </form>
      ${status()}
    </section></div></main>`
  if (pending && !current) app.querySelector                  ('input[name=key]') .value = pending
  if (current?.ok) app.querySelector('[data-holder]') .textContent = current.payload.n
  updateOrder()
}

app.addEventListener('change', event => {
  const target = event.target
  if (target.name === 'plan') picked = target.value === '1' ? 1 : 0
  else if (target.name === 'method') bank = target.value === 'bank'
  else return
  updateOrder()
})

app.addEventListener('click', event => {
  const button = (event.target           ).closest                   ('button')
  if (!button) return
  if ('copy' in button.dataset) {
    const nib = app.querySelector('code')?.textContent
    if (nib) void (async () => {
      try { await navigator.clipboard.writeText(nib); button.textContent = phrase(['Copiado','Copied']) }
      catch { button.textContent = phrase(['Selecciona e copia o NIB','Select and copy the NIB']) }
    })()
    return
  }
  if ('remove' in button.dataset) { removeLicense(); current = undefined; message = ''; render(); return }
  const preference = 'language' in button.dataset ? 'language' : 'theme'
  if (preference === 'language') { language = language === 'pt' ? 'en' : 'pt'; persist('versa-language', language) }
  else if ('theme' in button.dataset) { theme = theme === 'dark' ? 'light' : 'dark'; persist('versa-theme', theme) }
  else return
  render()
  app.querySelector                   (`[data-${preference}]`)?.focus()
})
app.addEventListener('submit', async event => {
  event.preventDefault()
  if (busy) return
  busy = true
  const key = (app.querySelector                  ('input[name=key]') ).value
  app.querySelector                  ('input[name=key]') .value = ''
  const submit = app.querySelector                   ('[type=submit]')
  submit.disabled = true
  submit.textContent = phrase(['A validar…','Checking…'])
  current = await activateLicense(key)
  busy = false
  render()
  app.querySelector("#activar")?.scrollIntoView({block:"nearest"})
})
void loadLicense().then(check => { if (check && !busy && !current) { current = check; render() } })
render()
