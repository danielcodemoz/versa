import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'
import { recipes } from '../packages/engine/catalog'
import { convertLocal } from '../packages/engine'
import { inspectFiles } from '../packages/engine/preflight'
import { nativeOffice, packet } from './native'

type Batch = [string, string[]]
const queue = document.querySelector('ol')!
const status = document.getElementById('status')!
const target = document.getElementById('target')!
const dismiss = document.querySelector('button')!
const english = () => localStorage.getItem('versa-language') === 'en'
const say = (pt: string, en: string) => english() ? en : pt
let running = false
let requested = false
let timer: number | undefined
let failed = false

function close() {
  clearInterval(timer)
  void invoke('quick_done', { hide: true })
}
dismiss.onclick = close

async function render([recipeId, names]: Batch) {
  const recipe = recipes.find(item => item.id === recipeId)
  if (!recipe) throw Error('Unsupported recipe')
  target.textContent = '→ ' + recipe.output
  document.documentElement.dataset.theme = localStorage.getItem('versa-theme') || 'light'
  document.documentElement.lang = english() ? 'en' : 'pt'
  const rows = names.map(name => {
    const row = document.createElement('li')
    const title = document.createElement('strong')
    title.textContent = name
    const bar = document.createElement('progress')
    bar.max = 100
    bar.value = 0
    bar.setAttribute('aria-label', name)
    const detail = document.createElement('span')
    detail.textContent = say('Em espera', 'Waiting')
    row.append(title, bar, detail)
    queue.append(row)
    return { row, detail, bar }
  })
  for (const [index, {row, bar, detail}] of rows.entries()) {
    status.textContent = say('A converter', 'Converting') + '  ' + (index+1) + ' / ' + rows.length
    row.scrollIntoView({block:'nearest'})
    detail.textContent = say('A verificar…', 'Checking…')
    try {
      const offer = await invoke<{id: number|null} | null>('quick_source', {index})
      if (!offer?.id) throw Error('Invalid file')
      const id = offer.id
      const bytes = await invoke<ArrayBuffer>('read_file', {id, index: 0})
      const files = [new File([bytes], names[index])]
      if ((await inspectFiles(files)).problem) throw Error('Invalid input')
      detail.textContent = say('A converter…', 'Converting…')
      bar.value = 5
      const output = await nativeOffice(recipe, files) ??
        await convertLocal(recipeId, files, {}, value => { bar.value = Math.min(value, 96) })
      const extension = output.name.split('.').at(-1)
      const header = JSON.stringify({id, extension, english: english()})
      const saved = await invoke<{name: string}>('save_result', packet(header, await output.blob.arrayBuffer()))
      detail.textContent = '✓ ' + saved.name
      bar.value = 100
    } catch {
      failed = true
      row.classList.add('failed')
      detail.textContent = say('Falhou. Verifique o ficheiro e a pasta de destino.', 'Failed. Check the file and destination folder.')
    }
  }
}

async function drain() {
  requested = true
  if (running) return
  running = true
  clearInterval(timer)
  if (!failed) queue.replaceChildren()
  dismiss.hidden = true
  try {
    do {
      requested = false
      const batch = await invoke<Batch|null>('quick_batch')
      if (!batch) {
        if (!requested) break
      } else {
        await render(batch)
        requested = true
      }
    } while (requested)
    if (!queue.childElementCount) return
    await invoke('quick_done', {hide:false})
    dismiss.textContent = say('Fechar', 'Close')
    dismiss.hidden = false
    if (failed) {
      status.textContent = say('Há ficheiros por converter.', 'Some conversions failed.')
      failed = false
      return
    }
    let seconds = 3
    const tick = () => {
      status.textContent = say('Concluído. A fechar em ', 'Done. Closing in ') + seconds + ' s'
      if (seconds-- === 0) close()
    }
    timer = window.setInterval(tick, 1000)
    tick()
  } finally {
    running = false
    if (requested) void drain()
  }
}

void listen('quick-ready', drain).then(drain)
