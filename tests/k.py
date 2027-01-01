from playwright.sync_api import sync_playwright
import re
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':844}); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.add_init_script("window.T=[];const o=SpeechSynthesis.prototype.speak;SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    g.goto('file://'+__import__('os').path.abspath('coins/index.html')+'',wait_until='domcontentloaded'); g.wait_for_timeout(500)
    c=lambda a:g.click(f'[data-a="{a}"]')
    vals=lambda sel:g.eval_on_selector_all(sel,'e=>e.map(x=>+x.textContent)')
    for rr in range(6):
      for l in range(7,16):
        miss=False;c(f'start:{l}'); N=8 if l==15 else 5
        for i in range(N):
            say=g.inner_text('.bub h2')
            if rr==0 and i==(3 if l!=11 else 1): g.screenshot(path=f's{l}.png')
            if g.query_selector('.opts'):
                os=g.eval_on_selector_all('.opts button','e=>e.map(x=>[x.dataset.a,[...x.querySelectorAll(".m")].map(y=>+y.textContent)])')
                show=vals('.card>.pile .m'); sm={a:sum(v) for a,v in os}
                if '夠不夠' in say: a='pick:1' if sum(show)>=int(re.search(r'賣(\d+)',say)[1]) else 'pick:0'
                elif '比較多' in say: a=max(sm,key=sm.get)
                elif '是' in say: a=next(k for k in sm if sm[k]==int(re.search(r'是(\d+)',say)[1]))
                else: a=next(k for k in sm if sm[k]==sum(show))
                bad=next(k for k in sm if k!=a); 
                if rr%2:c(bad);miss=True;assert '再試' in g.inner_text('#fb')
                c(a)
            else:
                T=int(re.search(r'賣(\d+)',say)[1]) if '賣' in say else sum(vals('.card>.pile .m'))
                cur=sum(vals('.tray .m')); bk=vals('.bank .m'); v=bk[0]
                while cur<T: c(f'add:{v}'); cur+=v
                c('check')
            assert '答對' in g.inner_text('#fb h2'),(say,g.inner_text('#fb'))
            c('next')
        e=g.inner_text('.end');assert ('再接再厲' in e and '沒有貼紙' in g.evaluate('T.at(-1)')) if miss else '得到「' in e,(l,e)
        if rr==1 and l==7:g.wait_for_timeout(600);g.screenshot(path='/tmp/km.png')
        g.wait_for_timeout(5 if rr else 550); g.screenshot(path='e.png') if l==15 and rr==0 else 0; c('home')
    c('stick:15'); g.wait_for_timeout(700); assert '3張' in g.evaluate('T.at(-1)'); g.screenshot(path='h.png',full_page=True)
    c('desk:10'); c('sel:0'); c('split:5:2'); c('sel:0'); g.screenshot(path='k.png')
    t=g.evaluate('T'); print(len(t)); print('\n'.join(dict.fromkeys(x for x in t[:170] if len(x)>3)))
    c('home'); g.set_viewport_size({'width':360,'height':740}); print(g.evaluate('document.documentElement.scrollWidth'),errs)
