"""離線版測試：下載一次 → 關掉伺服器並斷網 → 重新打開，每個單元都要能玩、紀錄要保留；再測新版更新。"""
import http.server,threading,shutil,tempfile,os,sys
from playwright.sync_api import sync_playwright
d=tempfile.mkdtemp();site=d+'/ios-offline';shutil.copytree('ios-offline',site,ignore=shutil.ignore_patterns('src'))
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=d,**k)
    def log_message(s,*a):pass
def serve(port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q);threading.Thread(target=s.serve_forever,daemon=True).start();return s
s=serve();port=s.server_port;url=f'http://127.0.0.1:{port}/ios-offline/'
with sync_playwright() as p:
    ctx=p.chromium.launch_persistent_context(tempfile.mkdtemp(),viewport={'width':390,'height':844});errs=[];ext=[]
    ctx.on('request',lambda r:None if r.url.startswith(url) or r.url.startswith('data:') else ext.append(r.url))
    g=ctx.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.goto(url)
    g.wait_for_function("document.getElementById('net').textContent.includes('下載好了')");print('下載提示正常')
    if len(sys.argv)>1:g.screenshot(path=sys.argv[1]+'/off1.png')
    g.close();s.shutdown();s.server_close();ctx.set_offline(True)
    g=ctx.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.goto(url);c=lambda a:g.click(f'[data-a="{a}"]')
    assert g.evaluate("document.fonts.load('20px Huninn','數').then(f=>f.length)")==1,'字型沒載入'
    n=0
    for k,u in enumerate(['a','b']):
        c(f'grade:{k}')
        for i in range(1,10):
            i=f'g1{u}-{i}';c('unit:'+i)
            if i=='g1b-7':g.click('#coins [data-a="start:7"]');g.wait_for_selector('#coins .opts');g.click('#coins [data-a="home"]');g.click('#coins [data-a="street"]')
            else:
                c(f'start:{i}:0');assert g.inner_text('.bub h2');c('unit:'+i);c('home')
            n+=1
    print('斷網後可以玩的單元',n)
    g.evaluate("localStorage.setItem('math-street-v1',JSON.stringify({g:0,cnt:{'g1a-1-1':3}}))");g.close();g=ctx.new_page();g.goto(url);assert '3 張' in g.inner_text('.stick');print('紀錄保留')
    if len(sys.argv)>1:g.wait_for_timeout(300);g.screenshot(path=sys.argv[1]+'/off2.png')
    g.close()
    for f in('index.html','sw.js'):
        v=open('ios-offline/sw.js').read().split("math-street-")[1][:8];t=open(f'{site}/{f}').read().replace(v,'newver01');open(f'{site}/{f}','w').write(t)
    ctx.set_offline(False);s=serve(port);g=ctx.new_page();g.goto(url);g.wait_for_function("document.getElementById('net').textContent.includes('有新版本')");g.click('#net button');g.wait_for_function("document.getElementById('net').textContent.includes('下載好了')")
    assert g.evaluate("caches.keys().then(k=>k.join())")=='math-street-newver01' and '3 張' in g.inner_text('.stick');print('更新正常，紀錄還在')
    print('錯誤',errs,'連到外面',ext)
