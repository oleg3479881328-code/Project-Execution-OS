import { expect, test } from '@playwright/test'

// This is a read-only characterization of public donor markup. Never save donor
// source or screenshots to this public repository; attach only numeric reports.
// The deployed Vercel baseline is separately immutable and is not changed here.
const donor = process.env.WC_DONOR_URL || 'https://vesper.tonicsiteshop.com/'
const selector = '.sie-home-hero_5-text b'

test('official GrapesJS import characterization, no motion acceptance claimed', async ({ page, request }, info) => {
  test.setTimeout(120_000)
  const sourceResponse = await request.get(donor, { timeout: 40_000 })
  expect(sourceResponse.ok()).toBeTruthy()
  const source = await sourceResponse.text()
  const library = await request.get('https://cdn.jsdelivr.net/npm/grapesjs@0.23.6/dist/grapes.min.js', { timeout: 40_000 })
  expect(library.ok()).toBeTruthy()
  await page.setContent('<div id="gjs"></div>')
  await page.addScriptTag({ content: await library.text() })
  const report = await page.evaluate(({ source, selector }) => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(source, 'text/html')
    const engine = (window as any).grapesjs
    const editor = engine.init({
      container: '#gjs', autorender: false, storageManager: false,
      parser: { optionsHtml: { allowScripts: false } },
    })
    const css = [...doc.querySelectorAll('style')].map(node => node.textContent ?? '').join('\n')
    editor.setComponents(doc.body.innerHTML)
    editor.setStyle(css)
    const html = editor.getHtml()
    const exportedCss = editor.getCss()
    const output = parser.parseFromString(html, 'text/html')
    const count = (d: Document) => ({
      elements: d.body.querySelectorAll('*').length,
      images: d.body.querySelectorAll('img,[data-img]').length,
      motionMarkers: d.body.querySelectorAll('[data-tran],[data-sid]').length,
      scripts: d.querySelectorAll('script').length,
      target: d.querySelectorAll(selector).length,
      sections: d.body.querySelectorAll('[data-bid]').length,
    })
    const original = count(doc), imported = count(output)
    editor.destroy()
    return {
      package: 'grapesjs@0.23.6', source: original, imported,
      cssCharacters: css.length, exportedCssCharacters: exportedCss.length,
      htmlCharacters: html.length, fullDocumentParity: false,
      limitations: 'Body/CSS model only; original head/runtime not round-tripped. No visual or motion proof.',
    }
  }, { source, selector })
  expect(report.source.elements).toBeGreaterThan(0)
  expect(report.source.target).toBe(1)
  expect(report.htmlCharacters).toBeGreaterThan(0)
  await info.attach('grapesjs-import-report', { body: JSON.stringify(report, null, 2), contentType: 'application/json' })
  console.log('GRAPESJS_IMPORT_REPORT', JSON.stringify(report))
})

test('existing Puck: source-region text edit preserves head scripts and styles in static preview', async ({ page, request }, info) => {
  test.setTimeout(120_000)
  const response = await request.get(donor, { timeout: 40_000 })
  expect(response.ok()).toBeTruthy()
  const source = await response.text()
  const navigation = await page.goto('/editor-import-pilot')
  expect(navigation?.status()).toBe(200)
  await page.getByLabel('Source HTML', { exact: true }).fill(source)
  await page.getByLabel('Text leaf selector').fill(selector)
  await page.getByRole('button', { name: 'Load source into Puck' }).click()
  const frame = page.frameLocator('iframe[title="Imported source"]')
  const target = frame.locator(selector)
  await expect(target).toHaveCount(1)
  const oldText = await target.textContent()
  expect(oldText?.trim()).toBeTruthy()
  const replacement = 'Editorial Photography'
  const before = await frame.locator('html').evaluate(el => ({
    scripts: [...el.querySelectorAll('script')].map(s => [s.getAttribute('src'), s.textContent]),
    styles: [...el.querySelectorAll('style')].map(s => s.textContent),
    sections: el.querySelectorAll('[data-bid]').length,
    media: el.querySelectorAll('img,[data-img]').length,
  }))
  // The Puck field UI, rather than direct DOM injection, drives the edit.
  const field = page.getByRole('textbox', { name: 'Imported headline', exact: true })
  await expect(field).toBeVisible()
  await field.fill(replacement)
  await field.press('Tab')
  await expect(target).toHaveText(replacement)
  const after = await frame.locator('html').evaluate(el => ({
    scripts: [...el.querySelectorAll('script')].map(s => [s.getAttribute('src'), s.textContent]),
    styles: [...el.querySelectorAll('style')].map(s => s.textContent),
    sections: el.querySelectorAll('[data-bid]').length,
    media: el.querySelectorAll('img,[data-img]').length,
  }))
  expect(after).toEqual(before)
  await page.locator('.visual-editor-status').getByRole('button', { name: 'Save draft', exact: true }).click({ timeout: 10000 })
  await expect(page.getByRole('status').filter({ hasText: 'Test data captured (not persisted).' })).toBeVisible()
  const emitted = JSON.parse(await page.getByTestId('emitted-puck-data').innerText())
  expect(emitted.content[0].props.headline).toBe(replacement)
  const report = { package: '@puckeditor/core (existing engine pin)', textEdit: true, puckDataEmitted: true,
    scriptNodesPreserved: before.scripts.length, styleNodesPreserved: before.styles.length,
    sectionsPreserved: before.sections, mediaNodesPreserved: before.media,
    limitations: 'Sandboxed static preview; no live persistence, image edits, or motion/render parity claim.' }
  await info.attach('puck-region-report', { body: JSON.stringify(report, null, 2), contentType: 'application/json' })
  console.log('PUCK_REGION_REPORT', JSON.stringify(report))
})
