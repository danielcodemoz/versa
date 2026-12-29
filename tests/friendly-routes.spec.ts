import { expect, test } from '@playwright/test'
import { rewriteFriendlyRequest } from '../tools/friendly-routes'

test('only exact public routes are internally mapped; query and desktop/assets remain unchanged', () => {
  expect(rewriteFriendlyRequest('/editor?lang=en')).toBe('/editor.html?lang=en')
  expect(rewriteFriendlyRequest('/windows')).toBe('/windows.html')
  expect(rewriteFriendlyRequest('/pro')).toBe('/pro.html')
  for (const path of ['/editor.html', '/windows.html', '/pro.html', '/desktop.html?desktop=main', '/desktop-editor.html', '/assets/file.js', '/editor/unknown']) {
    expect(rewriteFriendlyRequest(path)).toBe(path)
  }
})

test('public navigation and direct deep links work with clean URLs, old entry points still load', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('a.nav-editor')).toHaveAttribute('href', '/editor')
  await expect(page.locator('a[href="#codigo"]')).toBeVisible()
  await expect(page.locator('a[href="/pro"]')).toHaveCount(0)
  await expect(page.locator('a[href="/windows"]')).toBeVisible()
  for (const [route, title] of [['editor', /Versa.*Editar PDF/], ['windows', /Versa para Windows/]] as const) {
    for (const suffix of ['', '.html']) {
      await page.goto('/' + route + suffix + '?source=regression')
      await expect(page).toHaveTitle(title)
      expect(new URL(page.url()).pathname).toBe('/' + route + suffix)
      expect(new URL(page.url()).searchParams.get('source')).toBe('regression')
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://versa.danielpro.dev/' + route)
    }
  }
})

test('legacy /pro URLs redirect to the free home page', async ({ page }) => {
  for (const path of ['/pro', '/pro.html']) {
    await page.goto(path)
    await expect(page).toHaveURL(/\/(?:\?.*)?$/)
    await expect(page).toHaveTitle(/Versa/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Arrasta\.\s*Escolhe\.\s*Versa\./)
    await expect(page.getByText('Versa Pro')).toHaveCount(0)
  }
})
