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
  await expect(page.getByRole('status').filter({ hasText: 'Draft saved to isolated mock GitHub.' })).toBeVisible()
  const emitted = JSON.parse(await page.getByTestId('emitted-puck-data').innerText())
  expect(emitted.content[0].props.headline).toBe(replacement)
  const report = { package: '@puckeditor/core (existing engine pin)', textEdit: true, puckDataEmitted: true,
    scriptNodesPreserved: before.scripts.length, styleNodesPreserved: before.styles.length,
    sectionsPreserved: before.sections, mediaNodesPreserved: before.media,
    limitations: 'Sandboxed static preview; isolated mock GitHub draft save, no live persistence or motion/render parity claim.' }
  await info.attach('puck-region-report', { body: JSON.stringify(report, null, 2), contentType: 'application/json' })
  console.log('PUCK_REGION_REPORT', JSON.stringify(report))
})


test('same editor switches real Vercel static site and reloads isolated Git-backed drafts', async ({page, request}, info) => {
  test.setTimeout(120_000)
  const first = await request.get(donor, {timeout: 40000})
  const second = await request.get('https://olgapoloverceltestv1.vercel.app/about', {timeout: 40000})
  expect(first.ok()).toBeTruthy()
  expect(second.ok()).toBeTruthy()
  const vesper = await first.text(), olga = await second.text()
  const firstSelector = '.sie-home-hero_5-text b'
  const secondSelector = 'h1'
  async function load(site: string, source: string, selector: string) {
    await page.getByLabel('Site', {exact:true}).selectOption(site)
    await page.getByLabel('Source HTML', {exact:true}).fill(source)
    await page.getByLabel('Text leaf selector').fill(selector)
    await page.getByRole('button', {name:'Load source into Puck'}).click()
    await expect(page.frameLocator('iframe[title="Imported source"]').locator(selector)).toHaveCount(1)
  }
  async function edit(value: string, selector: string) {
    const field = page.getByRole('textbox', {name:'Imported headline', exact:true})
    await field.fill(value)
    await field.press('Tab')
    await expect(page.frameLocator('iframe[title="Imported source"]').locator(selector)).toHaveText(value)
    await page.locator('.visual-editor-status').getByRole('button',{name:'Save draft',exact:true}).click()
    await expect(page.getByRole('status').filter({hasText:'Draft saved to isolated mock GitHub.'})).toBeVisible()
  }
  // Use the same source but a distinct selector spelling so parallel tests do
  // not share a draft key in the existing mock Git server.
  const isolatedFirstSelector = firstSelector + ':first-child'
  await page.goto('/editor-import-pilot')
  await load('vesper-home', vesper, isolatedFirstSelector)
  await edit('Vesper isolated draft', isolatedFirstSelector)
  await page.getByRole('button',{name:'Switch site'}).click()
  await load('olga-about', olga, secondSelector)
  await edit('Olga isolated draft', secondSelector)
  await page.reload()
  await load('vesper-home', vesper, isolatedFirstSelector)
  await expect(page.frameLocator('iframe[title="Imported source"]').locator(isolatedFirstSelector)).toHaveText('Vesper isolated draft')
  await page.getByRole('button',{name:'Switch site'}).click()
  await load('olga-about', olga, secondSelector)
  await expect(page.frameLocator('iframe[title="Imported source"]').locator(secondSelector)).toHaveText('Olga isolated draft')
  const report = {sites:2, sameShell:true, switchSite:true, persistedReload:true, isolatedDrafts:true, storage:'existing Git Data API against CI mock', livePublish:false}
  await info.attach('editor-multisite-report',{body:JSON.stringify(report,null,2),contentType:'application/json'})
  console.log('EDITOR_MULTISITE_REPORT',JSON.stringify(report))
})


test('existing externally controlled Puck adapter: changes and external state share one renderer and save callback', async ({page, request}, info) => {
  test.setTimeout(120_000)
  const response = await request.get('https://olgapoloverceltestv1.vercel.app/about', {timeout:40000})
  expect(response.ok()).toBeTruthy()
  const source = await response.text()
  // Distinct selector identity avoids sharing draft state with earlier tests.
  const selector = 'h1[class]'
  await page.goto('/editor-import-pilot?controlled=1')
  await page.getByLabel('Site', {exact:true}).selectOption('olga-about')
  await page.getByLabel('Source HTML', {exact:true}).fill(source)
  await page.getByLabel('Text leaf selector').fill(selector)
  await page.getByRole('button', {name:'Load source into Puck'}).click()
  const target = page.frameLocator('iframe[title="Imported source"]').locator(selector)
  await expect(target).toHaveCount(1)
  const original = (await target.textContent())?.trim() || ''
  expect(original).not.toBe('')
  const field = page.getByRole('textbox', {name:'Imported headline', exact:true})
  await field.fill('Controlled adapter draft')
  await field.press('Tab')
  await expect(target).toHaveText('Controlled adapter draft')
  await expect(page.getByTestId('controlled-headline')).toHaveText('Controlled adapter draft')
  await page.locator('.visual-editor-status').getByRole('button', {name:'Save draft', exact:true}).click()
  await expect(page.getByRole('status').filter({hasText:'Draft saved to isolated mock GitHub.'})).toBeVisible()
  const emitted = JSON.parse(await page.getByTestId('emitted-puck-data').innerText())
  expect(emitted.content[0].props.headline).toBe('Controlled adapter draft')
  await page.getByRole('button', {name:'Reset external state'}).click()
  await expect(page.getByTestId('controlled-headline')).toHaveText(original)
  await expect(target).toHaveText(original)
  await expect.poll(async () => (await field.inputValue()).trim()).toBe(original)
  await page.locator('.visual-editor-status').getByRole('button', {name:'Save draft', exact:true}).click()
  await expect.poll(async () => JSON.parse(await page.getByTestId('emitted-puck-data').innerText()).content[0].props.headline.trim()).toBe(original)
  const report = {controlledOnChange:true, externalResetRendered:true, saveCallback:true, persistence:'existing mock Git API', livePublish:false}
  await info.attach('controlled-editor-report', {body:JSON.stringify(report),contentType:'application/json'})
  console.log('CONTROLLED_EDITOR_REPORT', JSON.stringify(report))
})
