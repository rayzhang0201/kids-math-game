"""離線版測試：下載一次 → 關掉伺服器並斷網 → 重新打開，每個單元都要能玩、紀錄要保留；再測新版更新。"""
import http.server,threading,time,shutil,tempfile,os,sys
from playwright.sync_api import sync_playwright
d=tempfile.mkdtemp();site=d+'/ios-offline';# 只拿 git 會推上去的檔案來測，才抓得到漏傳
import subprocess
for f in subprocess.check_output(['git','ls-files','ios-offline'],text=True).split():
    if '/src/' not in f:os.makedirs(os.path.dirname(f'{d}/{f}'),exist_ok=True);shutil.copy(f,f'{d}/{f}')
HANG=threading.Event()
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=d,**k)
    def log_message(s,*a):pass
    def do_GET(s):
        if HANG.is_set() and 'huninn' in s.path:
            s.send_response(200);s.send_header('Content-Length','99999');s.end_headers()
            while HANG.is_set():time.sleep(.2)
            return
        super().do_GET()
def serve(port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),Q);threading.Thread(target=s.serve_forever,daemon=True).start();return s
s=serve();port=s.server_port;url=f'http://127.0.0.1:{port}/ios-offline/'
def enter(g):
    # 第一次要建立角色，之後選第一個
    g.wait_for_selector('#uok, #people button')
    if g.locator('#uok').count():g.fill('#uname','測試');g.click('#uok')
    else:g.click('#people button:nth-child(1)')
    g.wait_for_selector('.tabs')
with sync_playwright() as p:
    ctx=p.chromium.launch_persistent_context(tempfile.mkdtemp(),viewport={'width':390,'height':844});errs=[];ext=[]
    ctx.on('request',lambda r:None if r.url.startswith(url) or r.url.startswith('data:') else ext.append(r.url))
    g=ctx.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.goto(url)
    print('正常下載秒數',end=' ');t=time.time();g.wait_for_function("document.getElementById('net').textContent.includes('下載好了')");print(round(time.time()-t,1))
    # 另外開乾淨的瀏覽器測失敗：缺檔、網路卡住、按重試
    b2=p.chromium.launch();old=url
    for how in('缺檔','卡住'):
        x=b2.new_context().new_page()
        if how=='缺檔':os.rename(site+'/huninn.woff2',site+'/x')
        else:HANG.set()
        x.goto(url,wait_until='domcontentloaded')
        if how=='卡住':
            x.wait_for_selector('#net u');x.wait_for_timeout(1500)
            if len(sys.argv)>1:x.screenshot(path=sys.argv[1]+'/off3.png')
        x.wait_for_function("document.getElementById('net').textContent.includes('下載失敗')",timeout=40000);m=x.inner_text('#net')
        if how=='缺檔':os.rename(site+'/x',site+'/huninn.woff2')
        else:HANG.clear()
        x.click('#net button');x.wait_for_function("document.getElementById('net').textContent.includes('下載好了')");print(how,'→',m.replace('\n',' '),'→ 重試成功')
    x=b2.new_context().new_page();os.rename(site+'/icon-512.png',site+'/x');x.goto(url);x.wait_for_function("document.getElementById('net').textContent.includes('下載好了')");os.rename(site+'/x',site+'/icon-512.png');print('少圖示仍可離線');b2.close()
    if len(sys.argv)>1:g.screenshot(path=sys.argv[1]+'/off1.png')
    g.close();s.shutdown();s.server_close();ctx.set_offline(True)
    g=ctx.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.goto(url);enter(g);c=lambda a:g.click(f'[data-a="{a}"]')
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
    g.evaluate("localStorage.setItem(USERS.key(),JSON.stringify({g:0,cnt:{'g1a-1-1':3}}))");g.close();g=ctx.new_page();g.goto(url);enter(g);assert '3 張' in g.inner_text('.stick');print('紀錄保留')
    if len(sys.argv)>1:g.wait_for_timeout(300);g.screenshot(path=sys.argv[1]+'/off2.png')
    g.close()
    for f in('index.html','sw.js'):
        v=open('ios-offline/sw.js').read().split("math-street-")[1][:8];t=open(f'{site}/{f}').read().replace(v,'newver01');open(f'{site}/{f}','w').write(t)
    ctx.set_offline(False);s=serve(port);g=ctx.new_page();g.goto(url);g.wait_for_function("document.getElementById('net').textContent.includes('有新版本')");g.click('#net button');g.wait_for_function("document.getElementById('net').textContent.includes('下載好了')");enter(g)
    assert g.evaluate("caches.keys().then(k=>k.join())")=='math-street-newver01' and '3 張' in g.inner_text('.stick');print('更新正常，紀錄還在')
    print('錯誤',errs,'連到外面',ext)
