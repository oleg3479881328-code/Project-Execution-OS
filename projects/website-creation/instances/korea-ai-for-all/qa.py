import json,sys,os
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/'
results=[]
with sync_playwright() as p:
  proxy=None
  if url.startswith('https:'):
    u=urlsplit(os.environ['HTTPS_PROXY']);proxy={'server':f'{u.scheme}://{u.hostname}:{u.port}'}
    if u.username:proxy.update(username=unquote(u.username),password=unquote(u.password or ''))
  browser=p.chromium.launch(proxy=proxy,executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-certificate-errors'])
  for width,height in [(1440,900),(390,844),(320,740),(768,1024),(900,900),(1024,900)]:
    page=browser.new_page(viewport={'width':width,'height':height},is_mobile=width<700,device_scale_factor=1,has_touch=width<700)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    response=page.goto(url,wait_until='networkidle',timeout=40000)
    motion=page.locator('#compare')
    motion.scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    actual_motion=motion.evaluate("e=>e.classList.contains('visible') && getComputedStyle(e).opacity==='1'")
    page.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));window.scrollTo({top:0,behavior:'instant'})")
    page.wait_for_timeout(800)
    page.screenshot(path=f"qa-{width}.png",full_page=True)
    checks={'http':response.status,'title':page.title(),'cards':page.locator('.wc-service-card').count(),'no_horizontal_overflow':page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'hero':page.locator('h1').is_visible(),'comparison':page.locator('#compare table').is_visible(),'funding':page.locator('.budget-bar').is_visible(),'developers':page.locator('#developers').is_visible(),'sources':page.locator('.source-list a').count(),'hover_duration':page.locator('.wc-service-card').first.evaluate("e=>getComputedStyle(e).transitionDuration"),'links':page.locator('.wc-service-card a').evaluate_all("els=>els.map(e=>e.href)"),'broken_anchors':page.evaluate("Array.from(document.querySelectorAll('a[href^=\"#\"]')).filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.href)"),'errors':errors,'scroll_animation':actual_motion}
    page.locator('.wc-hero .wc-button').first.click()
    page.wait_for_timeout(1100)
    checks['anchor_navigation']=page.evaluate("location.hash === '#services' && Math.abs(document.querySelector('#services').getBoundingClientRect().top)<180")
    checks['pass']=checks['http']==200 and checks['cards']==3 and checks['no_horizontal_overflow'] and all(checks[k] for k in ['hero','comparison','funding','developers','anchor_navigation','scroll_animation']) and checks['sources']==5 and checks['hover_duration']=='0.5s, 0.5s, 0.5s' and not checks['broken_anchors'] and not errors
    results.append({'viewport':[width,height],**checks})
    page.close()
  browser.close()
print(json.dumps(results,ensure_ascii=False,indent=2))
assert all(r['pass'] for r in results)
