from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch().new_page(); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    g.goto('file://'+__import__('os').path.abspath('coins/index.html')+'',wait_until='domcontentloaded'); g.wait_for_timeout(800)
    c=lambda a:g.click(f'[data-a="{a}"]')
    for m,l in ((0,11),(1,21),(1,22),(0,15)):
        c(f'mode:{m}'); g.evaluate('T.length=0'); c(f'start:{l}'); c('say')
        for k in range(3):
            if g.query_selector('[data-a="add:1"]'): c('add:1')
        if g.query_selector('[data-a="check"]:not([disabled])'): c('check')
        print(l,g.evaluate('T')); c('home')
    print(errs)
