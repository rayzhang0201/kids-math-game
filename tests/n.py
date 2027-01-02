from playwright.sync_api import sync_playwright
from hand import write
import re
import http.server,threading
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
W=[0]
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':844}); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)};if(!localStorage.k){localStorage.k=1;localStorage.setItem('kam-a-tiam-v1',JSON.stringify({stars:{7:3},cnt:{7:2},pts:50,kid:true}))}")
    g.goto(f'http://127.0.0.1:{srv.server_port}/coins/index.html',wait_until='domcontentloaded'); g.wait_for_timeout(500)
    c=lambda a:g.click(f'[data-a="{a}"]')
    assert g.get_attribute('[data-a="mode:0"]','aria-pressed')=='true'; assert '2 張' in g.inner_text('[data-a="stick:7"]')
    c('mode:1')
    for rr in range(5):
      for l in range(16,23):
        c(f'start:{l}')
        for i in range(8 if l==22 else 5):
            q=g.evaluate("null") ; say=g.inner_text('.bub h2')
            if rr==0 and i==(4 if l!=19 else 0):
                for k in range(2):
                    if g.query_selector(f'[data-a="cnt:{k}"]'): c(f'cnt:{k}')
                g.screenshot(path=f's{l}.png')
            V=lambda sel:g.eval_on_selector_all(sel,'e=>e.map(x=>+x.textContent)')
            if g.query_selector('#pad'):
                n=sum(V('.card .pile [data-a^=cnt]'));W[0]+=1
                if rr%2:write(g,(n+3)%10);assert '再試' in g.inner_text('#fb')
                write(g,n)
            elif g.query_selector('.opts'):
                os=g.eval_on_selector_all('.opts button','e=>e.map(x=>[x.dataset.a,[...x.querySelectorAll(".m")].map(y=>+y.textContent).reduce((a,b)=>a+b,0)||parseInt(x.textContent)])')
                n=sum(V('.card .pile [data-a^=cnt]')) or 50
                a=[k for k,v in os if v==n]; assert len(a)==1,(say,os); a=a[0]
                for k,_ in os:
                    if k!=a: c(k); assert '再試' in g.inner_text('#fb')
                c(a)
            else:
                m1=re.search(r'賣(\d+)元，客人給你(\d+)',say); m2=re.search(r'拆成(\d+)個',say)
                bk=sorted(V('.bank .m'),reverse=True)
                T=int(m1[2])-int(m1[1]) if m1 else int(re.search(r'賣(\d+)',say)[1]) if '賣' in say else sum(V('.card>.pile .m'))
                c('add:%d'%bk[-1]); c('check') if T!=bk[-1] else 0
                if T!=bk[-1]:
                    c('check'); assert g.query_selector('#fb .pile'),say
                    if rr==0: g.screenshot(path='hint.png')
                    d=V('#fb .pile .m'); assert sum(d)==T; c('clear')
                else: d=[];
                for v in d: c(f'add:{v}')
                c('check')
            assert '答對' in g.inner_text('#fb h2'),(say,g.inner_text('#fb')); c('next')
        c('home')
    g.screenshot(path='h.png',full_page=True)
    t=g.evaluate('T'); print('\n'.join(dict.fromkeys(x for x in t[:0] if len(x)>4)))
    assert W[0]>5;print('中階手寫題',W[0]);k=len(t); c('mode:2'); c('start:0'); c('home')
    g.evaluate("localStorage.setItem('kam-a-tiam-v1',JSON.stringify({all:true,mode:2}))"); g.reload(); g.wait_for_timeout(400)
    print(errs,g.evaluate('localStorage.getItem("kam-a-tiam-v1")'),g.inner_text('body'), g.eval_on_selector_all('[data-a]','e=>e.map(x=>x.dataset.a+x.disabled)'))
    for l in (3,5):
        c(f'start:{l}'); c('add:1'); c('add:50'); c('check'); c('check'); print(g.evaluate('T').__str__()); g.evaluate('T.length=0'); g.screenshot(path=f'a{l}.png'); c('home')
    g.set_viewport_size({'width':360,'height':740}); print(g.evaluate('document.documentElement.scrollWidth'),errs)

