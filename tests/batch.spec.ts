import { expect, test } from '@playwright/test'
import { unzipSync } from 'fflate'
import { available, recipes } from '../packages/engine/catalog'
import { runBatch } from '../packages/engine/batch'
import { localName, type Handler } from '../packages/engine/types'
import { samplePdf } from '../src/sample'

test('batch actions accept many files without a licence', () => {
  const rotate = recipes.find(recipe => recipe.id === 'pdf-rotate')!
  const merge = recipes.find(recipe => recipe.id === 'pdf-merge')!
  const split = recipes.find(recipe => recipe.id === 'pdf-split')!
  expect(available(rotate, ['pdf'])).toBe(true)
  expect(available(rotate, ['pdf', 'pdf'])).toBe(true)
  expect(available(rotate, ['pdf', 'pdf', 'pdf'])).toBe(true)
  expect(available(rotate, ['pdf', 'jpg'])).toBe(false)
  expect(available(merge, ['pdf', 'pdf'])).toBe(true)
  expect(available(split, ['pdf', 'pdf'])).toBe(false)
})

test('runBatch zips every result, keeps names unique and reports rising progress', async () => {
  const handler: Handler = async ({ files: [file], progress }) => {
    progress(50)
    return { blob: new Blob([file.name]), name: localName(file, 'txt') }
  }
  const files = [new File(['1'], 'a.pdf'), new File(['2'], 'b.pdf'), new File(['3'], 'a.pdf')]
  const seen: number[] = []
  const result = await runBatch(handler, files, {}, value => seen.push(value))
  expect(result.name).toBe('a + 2 (Versa).zip')
  const entries = unzipSync(new Uint8Array(await result.blob.arrayBuffer()))
  expect(Object.keys(entries)).toEqual(['a (Versa).txt', 'b (Versa).txt', 'a (Versa) 2.txt'])
  expect(Object.values(entries).map(bytes => new TextDecoder().decode(bytes))).toEqual(['a.pdf', 'b.pdf', 'a.pdf'])
  expect(seen.at(-1)).toBe(100)
  expect(seen).toEqual([...seen].sort((a, b) => a - b))
})

test('the wheel converts many PDFs at once and downloads a ZIP', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const pdf = Buffer.from(await samplePdf().arrayBuffer())
  await page.locator('input[type=file]').setInputFiles([
    { name: 'one.pdf', mimeType: 'application/pdf', buffer: pdf },
    { name: 'two.pdf', mimeType: 'application/pdf', buffer: pdf },
  ])
  await expect(page.getByRole('status')).toHaveText('Ficheiros verificados')
  await page.locator('.wheel-buttons [data-slice=pdf]').click()
  await expect(page.locator('.wheel-buttons [data-slice=pdf-rotate]')).not.toHaveAttribute('aria-disabled')
  await page.locator('.wheel-buttons [data-slice=pdf-rotate]').click()
  await expect(page.getByRole('status')).toHaveText('Conversão concluída')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Descarregar', exact: true }).click()
  expect((await download).suggestedFilename()).toMatch(/\.zip$/)
})
