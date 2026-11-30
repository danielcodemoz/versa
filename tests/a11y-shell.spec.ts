import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { samplePdf } from '../src/sample'

const ready = async (page: Page) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('#app main')).toBeVisible()
}

test('the static HTML is a shell, so a noscript fallback keeps a heading and a landmark', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toMatch(/<html lang="pt-MZ">/)
  expect(html).toMatch(/<noscript>[\s\S]*<main[\s\S]*<h1[\s\S]*<\/noscript>/)
  expect(html).toContain('Enable JavaScript')
})

test('the rendered page exposes one h1, named landmarks and no unnamed controls', async ({ page }) => {
  await ready(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Arrasta\.\s*Escolhe\.\s*Versa\./)
  await expect(page.getByRole('banner')).toHaveCount(1)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('contentinfo')).toHaveCount(1)
  await expect(page.getByRole('navigation', { name: 'Versa' })).toBeVisible()
  const unnamed = await page.evaluate(() => {
    const controls = document.querySelectorAll<HTMLElement>('a[href], button, input:not([hidden]), select, textarea, [role=button]')
    return Array.from(controls)
      .filter(element => !element.hidden && element.getClientRects().length > 0)
      .filter(element => !(element.getAttribute('aria-label') || element.getAttribute('aria-labelledby') || element.textContent?.trim() || (element as HTMLInputElement).labels?.length))
      .map(element => element.outerHTML.slice(0, 120))
  })
  expect(unnamed).toEqual([])
  const headings = await page.evaluate(() => Array.from(document.querySelectorAll('h1,h2,h3,h4')).filter(h => h.getClientRects().length).map(h => Number(h.tagName[1])))
  headings.reduce((previous, level) => {
    expect(level - previous).toBeLessThanOrEqual(1)
    return level
  }, 0)
})

for (const theme of ['light', 'dark'] as const) {
  test(`axe finds no WCAG or best-practice violations in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
    expect(results.violations.map(violation => `${violation.id}: ${violation.nodes.map(node => node.target.join(' ')).join(', ')}`)).toEqual([])
  })
}

test('every control on the page shows a visible focus indicator', async ({ page }) => {
  await ready(page)
  const missing: string[] = []
  for (let index = 0; index < 60; index += 1) {
    await page.keyboard.press('Tab')
    const state = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null
      if (!element || element === document.body) return null
      const style = getComputedStyle(element)
      const outlined = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2
      const shadowed = style.boxShadow !== 'none'
      return { name: element.tagName + '.' + element.className + ' ' + (element.getAttribute('aria-label') ?? element.textContent?.trim().slice(0, 30)), visible: outlined || shadowed }
    })
    if (state && !state.visible) missing.push(state.name)
  }
  expect(missing).toEqual([])
})

test('the skip link jumps to the wheel and the main convert flow works with the keyboard alone', async ({ page }) => {
  await ready(page)
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Ir para a roda' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page.locator('#roda')).toBeFocused()
  const pick = page.locator('[data-pick]')
  await pick.focus()
  // Enter on the button must open the native chooser; the click is intercepted so the test stays deterministic in parallel headless pages.
  await page.locator('.file-input').evaluate(input => {
    input.addEventListener('click', event => { event.preventDefault(); input.setAttribute('data-opened', 'true') }, { once: true })
  })
  await page.keyboard.press('Enter')
  await expect(page.locator('.file-input')).toHaveAttribute('data-opened', 'true')
  await page.locator('.file-input').setInputFiles({ name: 'ficha.pdf', mimeType: 'application/pdf', buffer: Buffer.from(await samplePdf().arrayBuffer()) })
  await expect(page.getByRole('status')).toHaveText('Ficheiros verificados')
  await page.locator('.wheel-buttons [data-slice=pdf]').focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Conversão concluída')
  const download = page.getByRole('link', { name: 'Descarregar', exact: true })
  await download.focus()
  const file = page.waitForEvent('download')
  await page.keyboard.press('Enter')
  expect((await file).suggestedFilename()).toContain('(Versa)')
})

test('language and theme switches are keyboard operable and announce their state', async ({ page }) => {
  await ready(page)
  const theme = page.getByRole('button', { name: 'Mudar tema' }).first()
  await theme.focus()
  const before = await theme.getAttribute('aria-pressed')
  await page.keyboard.press('Enter')
  expect(await theme.getAttribute('aria-pressed')).not.toBe(before)
  await page.getByRole('button', { name: 'Mudar para inglês' }).first().focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
})

test('the page fits 390px without horizontal scroll and keeps controls tappable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await ready(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  const offscreen = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLElement>('main a, main button, header a, header button, footer a, footer button'))
    .filter(element => !element.hidden && element.getClientRects().length > 0 && !element.closest('.card-back, .sr-only, .skip, p, li'))
    .map(element => ({ name: element.className || element.tagName, ...element.getBoundingClientRect().toJSON() }))
    .filter(box => box.right > 391 || box.left < -1 || box.width < 24 || box.height < 24)
    .map(box => `${box.name} ${Math.round(box.left)}-${Math.round(box.right)} ${Math.round(box.width)}x${Math.round(box.height)}`))
  expect(offscreen).toEqual([])
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Escolher ficheiros', exact: true }).first()).toBeVisible()
})
