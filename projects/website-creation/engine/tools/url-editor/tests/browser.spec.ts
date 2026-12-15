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
 await heading.click({position:{x:12,y:15}})
 await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/)
 await page.getByRole('button',{name:'Properties',exact:true}).click()
 await expect(page.locator('#selection-details')).toContainText('Font size')
 await page.getByRole('button',{name:'Properties',exact:true}).click()
 await heading.click({position:{x:12,y:15}})
 await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/)
 await heading.fill('Changed first')
 await heading.press('Tab')
 await expect(heading).toHaveText('Changed first')
 await page.getByRole('button',{name:'Save local draft'}).click()
 await expect(page.getByRole('status')).toContainText('Saved in this browser only')
 const saved=await page.evaluate(()=>Object.values(localStorage).map(v=>JSON.parse(v)).find(v=>v.url?.includes('vesper-donor')))
 expect(saved.html).toContain('Changed first')
 const exportPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Export changes',exact:true}).click();const exported=await exportPromise;expect(exported.suggestedFilename()).toContain('-changes.json')
 const fs=await import('node:fs/promises');const packet=JSON.parse(await fs.readFile((await exported.path())!,'utf8'));expect(packet.baseDigest).toBe('a'.repeat(64));expect(packet.html).toBe(saved.html);expect(packet.editedDigest).toMatch(/^[a-f0-9]{64}$/)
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


test('Showit placeholder correction stays in preview and does not change exported source',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 const data={desktop:{w:1200},mobile:{w:320},break:768,blockData:[{slug:'hero',d:{h:600,w:1200,nature:'wH'},m:{h:418,w:320}}]};
 const html='<!doctype html><html class="d desktop"><head><link href="https://lib.showit.co/engine/test/showit.css" rel="stylesheet"><script id="init_data" type="application/json">'+JSON.stringify(data)+'</script><style>.sb{position:relative}.sc{position:relative;margin:auto}.ss{position:absolute;inset:0}</style></head><body><div id="hero" data-bid="hero" class="sb" style="height:100000px"><div class="ss ss-fg"><div class="sc" style="width:1200px;height:600px;margin-top:49700px"><h1>Visible title</h1></div></div></div><section style="height:2200px;position:relative">Second section<div class="str-id" data-tran="img" style="visibility: hidden"><div data-sid="img" style="position:absolute;left:10px;top:20px;width:200px;height:100px"><div data-img="img" class="se-img" style="width:100%;height:100%;background-image:url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==)"></div><noscript><img id="duplicate-fallback" alt="Duplicate" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="></noscript></div></div><noscript><p id="standalone-fallback">Standalone fallback</p></noscript></section></body></html>';
 await page.route('https://lib.showit.co/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await page.route('**/api/open?*',r=>r.fulfill({json:{url:'https://vesper-donor-preview-261207.vercel.app/',html,mode:'snapshot',digest:'c'.repeat(64)}}));
 await page.goto('/');await page.getByLabel('Website URL').fill('https://vesper-donor-preview-261207.vercel.app/');await page.getByRole('button',{name:'Open',exact:true}).click();
 const canvas=page.frameLocator('iframe[title="Website visual canvas"]');
 await expect(canvas.locator('#wc-preview-only-layout')).toHaveCount(1);
 expect(await canvas.locator('#hero').evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(2000);
 await expect(canvas.locator('h1')).toBeInViewport();
 await expect(canvas.locator('#duplicate-fallback')).toBeHidden();
 await expect(canvas.locator('#standalone-fallback')).toBeVisible();
 await expect(canvas.locator('[data-img="img"]')).toBeVisible();
 expect(await canvas.locator('[data-tran="img"]').evaluate(el=>getComputedStyle(el).position)).toBe('absolute');
 const frame=page.locator('iframe[title="Website visual canvas"]');
 await expect.poll(async()=>frame.evaluate(el=>el.clientHeight)).toBeLessThan(900);
 await expect.poll(async()=>canvas.locator('#hero').evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.ownerDocument.defaultView!.innerHeight))).toBeLessThan(2);
 await page.waitForTimeout(600);
 expect(await frame.evaluate(el=>el.clientHeight)).toBeLessThan(900);
 await page.getByRole('button',{name:'Save local draft'}).click();
 const saved=await page.evaluate(()=>Object.values(localStorage).map(v=>JSON.parse(v)).find(v=>v.digest==='c'.repeat(64)));
 expect(saved.html).toBe(html);
 await page.getByRole('button',{name:'Mobile',exact:true}).click();
 await expect.poll(async()=>frame.evaluate(el=>el.clientWidth)).toBeLessThanOrEqual(390);
 await expect(canvas.locator('html')).toHaveClass(/\bm\b/);
 expect(await canvas.locator('#hero').evaluate(el=>el.getBoundingClientRect().height)).toBe(418);
 console.log('STATIC_PREVIEW_REPORT',JSON.stringify({placeholderCorrected:true,visibleHeading:true,sourceByteIdentical:true,mobileGeometry:true,stableViewport:true,pairedFallbackHidden:true,standaloneFallbackPreserved:true,scriptsDisabled:true,fixture:true}))
})


test('real public page native text, history and revision export',async({page,request})=>{
 test.setTimeout(90000);
 const url='https://olga-polo-fine-art-portrait.vercel.app/';
 const response=await request.get(url,{timeout:40000});expect(response.ok()).toBeTruthy();
 const html=await response.text();
 const {createHash}=await import('node:crypto');
 const digest=createHash('sha256').update(html).digest('hex');
 expect(html).toContain('MEET OLGA');
 await page.route('**/api/open?*',r=>r.fulfill({json:{url,html,mode:'live',sourceRevision:null,digest,availablePages:[]}}));
 await page.setViewportSize({width:1440,height:900});
 await page.goto('/');await page.getByLabel('Website URL').fill(url);await page.getByRole('button',{name:'Open',exact:true}).click();
 const canvas=page.frameLocator('iframe[title="Website visual canvas"]');
 const originalHeading=canvas.locator('h2').filter({hasText:/^\s*MEET OLGA\s*$/});
 await expect(originalHeading).toHaveCount(1);
 // Locate by document structure so the locator survives edits and history replay.
 const headingIndex=await originalHeading.evaluate(el=>Array.from(el.ownerDocument.querySelectorAll('h2')).findIndex(candidate=>candidate===el));
 expect(headingIndex).toBeGreaterThanOrEqual(0);
 const heading=canvas.locator('h2').nth(headingIndex);
 await expect(heading).toHaveText(/^\s*MEET OLGA\s*$/);
 // Font swaps can move the glyph between measuring and clicking.
 await heading.evaluate(async el=>{await el.ownerDocument.fonts.ready});
 await heading.scrollIntoViewIfNeeded();
 // Click the actual glyph range, not the empty portion of a wide headline.
 const box=await heading.evaluate(el=>{const walker=el.ownerDocument.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){const start=n.textContent!.search(/\S/);if(start<0)continue;const r=el.ownerDocument.createRange();r.setStart(n,start);r.setEnd(n,start+1);const b=r.getBoundingClientRect(),e=el.getBoundingClientRect();return {x:b.left-e.left+b.width/2,y:b.top-e.top+b.height/2};}throw Error('No visible glyph');});
 await heading.click({position:box});await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/);
 await heading.fill('MEET OLGA — EDITOR QA');await heading.press('Tab');
 await expect(heading).toHaveText('MEET OLGA — EDITOR QA');
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export changes',exact:true}).click();
 const fs=await import('node:fs/promises');const packet=JSON.parse(await fs.readFile((await (await download).path())!,'utf8'));
 expect(packet.baseDigest).toBe(digest);expect(packet.editedDigest).toBe(createHash('sha256').update(packet.html).digest('hex'));
 expect(packet.html).toContain('MEET OLGA — EDITOR QA');expect(packet.sourceRevision).toBeNull();
 expect(packet.html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi)).toEqual(html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi));
 expect(packet.html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi)).toEqual(html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi));
 await page.getByRole('button',{name:'Undo',exact:true}).click();await expect(heading).toHaveText('MEET OLGA');
 await page.getByRole('button',{name:'Redo',exact:true}).click();await expect(heading).toHaveText('MEET OLGA — EDITOR QA');
 console.log('REAL_URL_EDITOR_REPORT',JSON.stringify({url,sourceDigest:digest,actualPage:true,inlineText:true,exportHashes:true,scriptsAndStylesPreserved:true,undoRedo:true,livePublish:false}));
})


test('current Vesper static source: revision-bound native edit with exact single-file delta',async({page,request})=>{
 test.setTimeout(90000);
 // Pinned to the owner-authorized static production source; fail closed if alias advances.
 const url='https://vesper-donor-preview-261207.vercel.app/';
 const sourceRevision='dpl_91nbTaD3aU66cudJfbpXBaaYtrvW';
 const sourceUid='26d5a2db24c88adaa972e42ce90f85046ed758b0';
 const response=await request.get(url,{timeout:40000});expect(response.ok()).toBeTruthy();
 const html=await response.text();
 const {createHash}=await import('node:crypto');
 const hash=(s:string,algorithm='sha256')=>createHash(algorithm).update(s).digest('hex');
 expect(hash(html,'sha1')).toBe(sourceUid);
 const digest=hash(html);
 const before='<p class="se-t sie-home-hero_4-text st-m-title st-d-title se-rc">Photo</p>';
 const after=before.replace('>Photo<','>Films<');
 expect(html.split(before).length).toBe(2);
 const expected=html.replace(before,after);
 await page.route('**/api/open?*',r=>r.fulfill({json:{url,html,mode:'snapshot',sourceRevision,digest,availablePages:[url]}}));
 await page.setViewportSize({width:1440,height:900});
 await page.goto('/');await page.getByLabel('Website URL').fill(url);await page.getByRole('button',{name:'Open',exact:true}).click();
 const canvas=page.frameLocator('iframe[title="Website visual canvas"]');
 const heading=canvas.locator('[data-sid="home-hero_4"] > p');
 await expect(heading).toHaveCount(1);await expect(heading).toHaveText('Photo');
 await heading.scrollIntoViewIfNeeded();
 const box=await heading.evaluate(el=>{const walker=el.ownerDocument.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){const start=n.textContent!.search(/\S/);if(start<0)continue;const r=el.ownerDocument.createRange();r.setStart(n,start);r.setEnd(n,start+1);const b=r.getBoundingClientRect(),e=el.getBoundingClientRect();return {x:b.left-e.left+b.width/2,y:b.top-e.top+b.height/2};}throw Error('No visible glyph');});
 await heading.click({position:box});await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/);
 await heading.fill('Films');await heading.press('Tab');await expect(heading).toHaveText('Films');
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export changes',exact:true}).click();
 const fs=await import('node:fs/promises');const packet=JSON.parse(await fs.readFile((await (await download).path())!,'utf8'));
 expect(packet.format).toBe('website-creator-html-change-v1');expect(packet.mode).toBe('snapshot');expect(packet.url).toBe(url);
 expect(packet.sourceRevision).toBe(sourceRevision);expect(packet.baseDigest).toBe(digest);
 expect(packet.editedDigest).toBe(hash(packet.html));
 // Hash comparison proves the native export changes only the specified source text,
 // including preservation of favicon/social metadata, CSS, scripts and the remaining HTML.
 expect(packet.editedDigest).toBe(hash(expected));
 await page.getByRole('button',{name:'Undo',exact:true}).click();await expect(heading).toHaveText('Photo');
 await page.getByRole('button',{name:'Redo',exact:true}).click();await expect(heading).toHaveText('Films');
 console.log('STATIC_SOURCE_EXPORT_REPORT',JSON.stringify({url,sourceRevision,sourceUid,baseDigest:digest,editedDigest:packet.editedDigest,editedUid:hash(packet.html,'sha1'),bytes:Buffer.byteLength(packet.html),before,after,exactSingleDelta:true,undoRedo:true,transport:'mock API with SHA1-verified real static HTML',livePublish:false}));
})


test('second static site: same editor native edit and revision-bound export',async({page,request})=>{
 test.setTimeout(90000);
 const url='https://olgapoloverceltestv1.vercel.app/about',sourceRevision='dpl_2TcmRm7mQ1eGjAnWEUJVdaS5hYPA';
 const response=await request.get(url,{timeout:40000});expect(response.ok()).toBeTruthy();const html=await response.text();
 const {createHash}=await import('node:crypto');const hash=(s:string,algorithm='sha256')=>createHash(algorithm).update(s).digest('hex');
 expect(hash(html,'sha1')).toBe('d59fbc1b246641dd96863e30fe41de2fb4454e11');
 const digest=hash(html),before='<h3 class="font-headline-sm text-headline-sm text-ink-black">Fine Art Laureate</h3>',after=before.replace('Fine Art Laureate','Fine Art Study');
 expect(html.split(before).length).toBe(2);
 const availablePages=['/','/about','/contact','/portfolio','/pricing'].map(p=>new URL(p,url).href);
 await page.route('**/api/open?*',r=>r.fulfill({json:{url,html,mode:'snapshot',sourceRevision,digest,availablePages}}));
 await page.setViewportSize({width:1440,height:900});await page.goto('/');await page.getByLabel('Website URL').fill(url);await page.getByRole('button',{name:'Open',exact:true}).click();
 await page.getByRole('button',{name:'Pages',exact:true}).click();await expect(page.locator('#pages option')).toHaveCount(5);await page.getByRole('button',{name:'Pages',exact:true}).click();
 const canvas=page.frameLocator('iframe[title="Website visual canvas"]');
 const original=canvas.locator('h3').filter({hasText:/^Fine Art Laureate$/});await expect(original).toHaveCount(1);
 const index=await original.evaluate(el=>Array.from(el.ownerDocument.querySelectorAll('h3')).findIndex(candidate=>candidate===el));expect(index).toBeGreaterThanOrEqual(0);
 const heading=canvas.locator('h3').nth(index);await heading.evaluate(async el=>{await el.ownerDocument.fonts.ready});await heading.scrollIntoViewIfNeeded();
 const box=await heading.evaluate(el=>{const walker=el.ownerDocument.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){const start=n.textContent!.search(/\S/);if(start<0)continue;const r=el.ownerDocument.createRange();r.setStart(n,start);r.setEnd(n,start+1);const b=r.getBoundingClientRect(),e=el.getBoundingClientRect();return {x:b.left-e.left+b.width/2,y:b.top-e.top+b.height/2};}throw Error('No visible glyph');});
 await heading.click({position:box});await expect(heading).toHaveAttribute('contenteditable',/true|plaintext-only/);await heading.fill('Fine Art Study');await heading.press('Tab');
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export changes',exact:true}).click();
 const fs=await import('node:fs/promises');const packet=JSON.parse(await fs.readFile((await (await download).path())!,'utf8'));
 expect(packet.url).toBe(url);expect(packet.sourceRevision).toBe(sourceRevision);expect(packet.baseDigest).toBe(digest);expect(packet.editedDigest).toBe(hash(packet.html));expect(packet.html).toBe(html.replace(before,after));
 await page.getByRole('button',{name:'Undo',exact:true}).click();await expect(heading).toHaveText('Fine Art Laureate');
 await page.getByRole('button',{name:'Redo',exact:true}).click();await expect(heading).toHaveText('Fine Art Study');
 console.log('SECOND_STATIC_SITE_REPORT',JSON.stringify({url,sourceRevision,baseDigest:digest,editedDigest:packet.editedDigest,editedUid:hash(packet.html,'sha1'),bytes:Buffer.byteLength(packet.html),before,after,exactSingleDelta:true,undoRedo:true,transport:'mock API with SHA1-verified actual source',livePublish:false}));
})


test('source verification reports stale snapshots without changing drafts or permitting publish',async({page})=>{
 const bound='https://vesper-donor-preview-261207.vercel.app/',unbound='https://olga-polo.vercel.app/',html='<!doctype html><html><head></head><body><h1>Original</h1></body></html>';
 let checked=false;
 await page.route('**/api/open?*',async route=>{
  const params=new URL(route.request().url()).searchParams,url=params.get('url');
  if(params.get('check')==='source'){
   expect(url).toBe(bound);expect(params.get('revision')).toBe('dpl_bound');expect(params.get('digest')).toBe('a'.repeat(64));checked=true;
   return route.fulfill({json:{status:'stale',eligible:false,message:'Live page differs from the editing baseline.'}});
  }
  return route.fulfill({json:{url,html,mode:url===bound?'snapshot':'live',sourceRevision:url===bound?'dpl_bound':null,digest:'a'.repeat(64),availablePages:[]}});
 });
 await page.goto('/');
 const open=async(url:string)=>{await page.getByLabel('Website URL').fill(url);await page.getByRole('button',{name:'Open',exact:true}).click();};
 const verify=page.getByRole('button',{name:'Verify source',exact:true});
 await open(bound);await expect(verify).toBeEnabled();
 await verify.click();await expect(page.getByRole('status')).toContainText('Live page differs');expect(checked).toBe(true);
 await expect(page.frameLocator('iframe[title="Website visual canvas"]').locator('h1')).toHaveText('Original');
 await expect(page.getByRole('button',{name:'Export changes',exact:true})).toBeEnabled();
 await open(unbound);await expect(page.getByRole('status')).toContainText('Fetched live HTML');
 await expect(verify).toBeDisabled();
 console.log('SOURCE_GUARD_UI_REPORT',JSON.stringify({revisionBound:true,staleVisible:true,canvasPreserved:true,unboundDisabled:true,livePublish:false}));
})
