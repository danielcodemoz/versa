import { expect, test } from '@playwright/test'

test('the home page announces that Versa is free and open source in PT and EN', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByText('100% gratuito · código aberto (MIT)')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'O Versa é 100% gratuito e open source.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver o código no GitHub' })).toHaveAttribute('href', 'https://github.com/danielcodemoz/versa')
  await expect(page.getByRole('link', { name: 'Código no GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/danielcodemoz/versa')
  await expect(page.getByRole('link', { name: 'Daniel Marcos' })).toHaveAttribute('href', 'https://danielpro.dev')
  await expect(page.locator('a[href="/pro"], a[href="/pro.html"]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Mudar para inglês' }).first().click()
  await expect(page.getByText('100% free · open source (MIT)')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Versa is 100% free and open source.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'View the code on GitHub' })).toBeVisible()
  await page.getByRole('button', { name: 'Change theme' }).first().click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/)
})
