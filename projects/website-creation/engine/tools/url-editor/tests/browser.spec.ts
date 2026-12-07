import { test, expect } from '@playwright/test'
test('one URL entry point uses the real Deckflow canvas and isolates drafts',async({page})=>{
 const first='https://vesper-donor-preview-261207.vercel.app/',second='https://olga-polo-fine-art-portrait.vercel.app/'
 await page.route('**/api/open?*',async route=>{
  const url=new URL(route.request().url()).searchParams.get('url')
  if(url!==first&&url!==second)return route.fulfill({status:400,json:{error:'Rejected'}})
  const headline=url===first?'Original first':'Original second'
  const html='<!doctype html><html><head><style>h1{font-family:serif;color:#333}</style><script>window.__notAllowed=1</script></head><body><h1 id="headline">'+headline+'</h1><p>Other text unchanged.</p></body></html>'
  return route.fulfill({json:{url,html,mode:'snapshot',digest:(url===first?'a':'b').repeat(64)}})
 })
 await page.goto('/')
 async function open(url:string){await page.getByLabel('Website URL').fill(url);await page.getByRole('button',{name:'Open',exact:true}).click();await expect(page.getByRole('status')).toContainText('Pinned authenticated snapshot')}
 const canvas=page.frameLocator('iframe[title="Website visual canvas"]')
 await open(first)
 const heading=canvas.locator('#headline')
 await expect(heading).toHaveText('Original first')
 await heading.click()
 await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/)
 await heading.fill('Changed first')
 await heading.press('Control+Enter')
 await expect(heading).toHaveText('Changed first')
 await page.getByRole('button',{name:'Save local draft'}).click()
 await expect(page.getByRole('status')).toContainText('Saved in this browser only')
 const saved=await page.evaluate(()=>Object.values(localStorage).map(v=>JSON.parse(v)).find(v=>v.url?.includes('vesper-donor')))
 expect(saved.html).toContain('Changed first')
 expect(saved.html).toContain('Other text unchanged.')
 expect(saved.html).toContain('<script>window.__notAllowed=1</script>')
 expect(await heading.evaluate(el=>Boolean((el.ownerDocument.defaultView as any).__notAllowed))).toBe(false)
 await open(second)
 await expect(heading).toHaveText('Original second')
 await page.getByRole('button',{name:'Restore draft'}).click()
 await expect(page.getByRole('status')).toContainText('No draft')
 await open(first)
 await page.getByRole('button',{name:'Restore draft'}).click()
 await expect(heading).toHaveText('Changed first')
 await expect(canvas.locator('p')).toHaveText('Other text unchanged.')
 console.log('URL_EDITOR_REPORT',JSON.stringify({nativeCanvas:true,inlineText:true,saveLocal:true,restore:true,siteIsolation:true,scriptsDisabled:true,fixture:'synthetic API mock',livePublish:false}))
})
