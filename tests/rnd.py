from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':390,'height':844}); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    g.goto('file://'+__import__('os').path.abspath('coins/index.html')+'',wait_until='domcontentloaded'); g.wait_for_timeout(800)
    g.evaluate("localStorage.setItem('kam-a-tiam-v1',JSON.stringify({all:true,mode:2}))"); g.reload(); g.wait_for_timeout(800)
    for l in range(23):
        firsts=[];sets=set()
        for r in range(8):
            g.evaluate(f"document.querySelector('#app').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
            g.evaluate(f"(()=>{{const b=document.createElement('button');b.dataset.a='start:{l}';document.getElementById('app').appendChild(b);b.click()}})()")
            sig=g.inner_text('.bub h2')+'|'+g.inner_text('.card')
            firsts.append(sig); g.evaluate("(()=>{const b=document.createElement('button');b.dataset.a='home';document.getElementById('app').appendChild(b);b.click()})()")
        print(l, len(set(firsts)),'/8')
    print(errs)
