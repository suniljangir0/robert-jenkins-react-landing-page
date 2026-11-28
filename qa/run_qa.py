from playwright.sync_api import sync_playwright
import json
URL='http://127.0.0.1:5173/'
OUT='/home/claude/rj2/qa/screenshots/'
res={}
def scroll_through(pg):
    h=pg.evaluate('document.documentElement.scrollHeight')
    y=0
    while y<h:
        pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(120); y+=400
    pg.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)'); pg.wait_for_timeout(900)
    pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(500)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in [320,390,768,1440]:
        pg=b.new_page(viewport={'width':w,'height':900})
        logs=[]
        pg.on('console',lambda m,logs=logs: logs.append((m.type,m.text)) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e,logs=logs: logs.append(('pageerror',str(e))))
        pg.goto(URL); pg.wait_for_load_state('networkidle')
        scroll_through(pg)
        res[f'overflow_{w}']=pg.evaluate('''(()=>{const vw=window.innerWidth;const bad=[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>vw+1||r.left<-1)}).map(e=>e.tagName+"."+(e.className.baseVal??e.className)).slice(0,6);return {scrollWidth:document.documentElement.scrollWidth,vw,elementsOutside:bad}})()''')
        res[f'console_{w}']=logs
        res[f'hidden_after_scroll_{w}']=pg.evaluate('[...document.querySelectorAll("section")].filter(s=>getComputedStyle(s).opacity<0.99).map(s=>s.id)')
        pg.screenshot(path=f'{OUT}page_{w}px.png',full_page=True)
        pg.close()
    pg=b.new_page(viewport={'width':1440,'height':900}); pg.goto(URL); pg.wait_for_load_state('networkidle')
    res['semantic']=pg.evaluate('''["header","nav","main","section","form","footer"].map(t=>[t,document.querySelectorAll(t).length])''')
    res['anchors']={a:pg.evaluate(f'!!document.querySelector("{a}")') for a in ['#about','#approach','#audience','#register','#privacy']}
    pg.click('nav[aria-label=Primary] a[href="#approach"]'); pg.wait_for_timeout(1200)
    res['nav_click_scrollY']=pg.evaluate('window.scrollY')
    res['active_after_click']=pg.evaluate('document.querySelector("nav[aria-label=Primary] [aria-current]")?.textContent')
    pg.close()
    pg=b.new_page(viewport={'width':390,'height':800}); pg.goto(URL)
    btn=pg.locator('button[aria-expanded]')
    s0=btn.get_attribute('aria-expanded'); v0=pg.locator('#primary-navigation').is_visible()
    btn.focus(); pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
    s1=btn.get_attribute('aria-expanded'); v1=pg.locator('#primary-navigation').is_visible()
    pg.screenshot(path=OUT+'mobile_menu_390px.png')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    res['menu']=dict(initial=(s0,v0),after_enter=(s1,v1),after_escape=btn.get_attribute('aria-expanded'),focus_back_on_button=pg.evaluate('document.activeElement.hasAttribute("aria-expanded")'))
    pg.close()
    pg=b.new_page(viewport={'width':1440,'height':900}); pg.goto(URL); pg.wait_for_load_state('networkidle')
    pg.evaluate('document.getElementById("register").scrollIntoView()'); pg.wait_for_timeout(1000)
    reqs=[]; pg.on('request',lambda r: reqs.append(r.url) if '/api/register' in r.url else None)
    pg.click('button[type=submit]'); pg.wait_for_timeout(400)
    res['empty_errors']=pg.locator('[id$="-error"]').all_inner_texts(); res['empty_api_calls']=len(reqs)
    pg.screenshot(path=OUT+'form_empty_errors_1440px.png')
    pg.fill('#fullName','Anita Rao'); pg.fill('#email','not-an-email'); pg.check('#consent'); pg.click('button[type=submit]'); pg.wait_for_timeout(300)
    res['invalid_email']=pg.locator('[id$="-error"]').all_inner_texts(); res['invalid_email_api_calls']=len(reqs)
    pg.fill('#email','anita.rao@example.com'); pg.uncheck('#consent'); pg.click('button[type=submit]'); pg.wait_for_timeout(300)
    res['no_consent']=pg.locator('[id$="-error"]').all_inner_texts(); res['no_consent_api_calls']=len(reqs)
    res['aria_consent']=pg.evaluate('(()=>{const i=document.getElementById("consent");return [i.getAttribute("aria-invalid"),i.getAttribute("aria-describedby")]})()')
    pg.check('#consent')
    def slow(route):
        pg.wait_for_timeout(1200); route.continue_()
    pg.route('**/api/register',slow); pg.fill('#organisation','Horizon Team')
    before=len(reqs)
    pg.click('button[type=submit]'); pg.click('button[type=submit]',force=True,no_wait_after=True); pg.wait_for_timeout(200)
    res['btn_disabled_inflight']=pg.locator('button[type=submit]').is_disabled()
    pg.wait_for_selector('text=Thanks — your registration has been received.',timeout=8000)
    res['valid_api_calls_made']=len(reqs)-before
    pg.wait_for_timeout(600); pg.screenshot(path=OUT+'form_success_1440px.png')
    pg.unroute('**/api/register')
    pg3=b.new_page(viewport={'width':1440,'height':900}); pg3.goto(URL)
    order=[]
    for _ in range(16):
        pg3.keyboard.press('Tab')
        order.append(pg3.evaluate('(()=>{const e=document.activeElement;return (e.tagName+" "+(e.getAttribute("href")||e.id||e.getAttribute("aria-label")||e.textContent||"").trim()).slice(0,36)})()'))
    res['tab_order']=order
    res['focus_outline']=pg3.evaluate('getComputedStyle(document.activeElement).outlineStyle+" "+getComputedStyle(document.activeElement).outlineWidth')
    # reduced motion
    ctx=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':800}); rp=ctx.new_page(); rp.goto(URL); rp.wait_for_timeout(500)
    res['reduced_motion_sections_visible']=rp.evaluate('[...document.querySelectorAll("section")].every(s=>getComputedStyle(s).opacity>0.99)')
    b.close()
print(json.dumps(res,indent=1,ensure_ascii=False))
