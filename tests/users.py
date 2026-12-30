"""角色測試：舊紀錄轉給第一個角色、每個角色各自的貼紙（含錢幣）、照片大頭貼、修改與刪除。加一個資料夾參數會存截圖。"""
import os,sys,tempfile,http.server,threading
from playwright.sync_api import sync_playwright
shots=sys.argv[1] if len(sys.argv)>1 else None;K='math-street-v1';C='kam-a-tiam-v1'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();x=b.new_context(viewport={'width':390,'height':844});x.route('**/fonts.g*/**',lambda r:r.abort());errs=[]
    x.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    snap=lambda n,**k:shots and g.screenshot(path=f'{shots}/{n}.png',**k)
    g=x.new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.goto(f'http://127.0.0.1:{srv.server_port}/'+os.environ.get('PAGE','index.html'))
    c=lambda a:g.click(f'[data-a="{a}"]');num=lambda:g.inner_text('main').split('一共收集了 ')[1].split(' 種')[0]
    g.evaluate("""([K,C])=>{localStorage.setItem(K,JSON.stringify({g:0,cnt:{'g1a-1-1':3,'g1a-1-2':1},stat:{'g1a-1-1':[4,5]}}));localStorage.setItem(C,JSON.stringify({stars:{7:3},cnt:{7:2},mode:1,kid:true}))}""",[K,C]);g.reload()
    assert '3 種' in g.inner_text('#keep');snap('u1',full_page=True)
    g.fill('#uname','<b>安</b>');g.click('[data-u="food:strawberry"]');g.click('#uok');assert num()=='3' and '3 張' in g.inner_text('.stick') and g.inner_text('#me b')=='<b>安</b>';snap('u2')
    c('grade:1');c('unit:g1b-7');assert g.get_attribute('#coins [data-a="mode:1"]','aria-pressed')=='true' and '"7":2' in g.evaluate("localStorage.getItem(USERS.coinKey())")
    g.click('#coins [data-a="street"]');print('舊貼紙（含錢幣）轉移 OK')
    c('who');g.click('#addUser');assert g.locator('#keep').count()==0
    f=tempfile.mktemp('.png');q=b.new_page(viewport={'width':900,'height':500});q.set_content('<body style="margin:0;background:linear-gradient(90deg,#e55,#5b5,#55e)">');q.screenshot(path=f);q.close()
    g.set_input_files('#photo',f);g.wait_for_selector('#pv canvas');g.fill('#zoom','2');bx=g.locator('#pv').bounding_box();g.mouse.move(bx['x']+70,bx['y']+70);g.mouse.down();g.mouse.move(bx['x']+120,bx['y']+90);g.mouse.up()
    g.fill('#uname','妹妹');snap('u3',full_page=True);g.click('#uok');assert num()=='0'
    u=g.evaluate("k=>JSON.parse(localStorage.getItem(k+'-users'))",K);assert u['list'][1]['av'].startswith('data:image/jpeg');print('照片角色 OK，從 0 種開始；照片',len(u['list'][1]['av'])//1024,'KB')
    # 妹妹玩錢幣第 1 關、一般單元第 1 關，不能影響另一個角色
    c('grade:1');c('unit:g1b-7');assert g.get_attribute('#coins [data-a="mode:0"]','aria-pressed')=='true'
    g.click('#coins [data-a="start:7"]')
    for _ in range(5):
        v=g.inner_text('#coins .bub h2').split('是')[1].split('元')[0];g.click(f'#coins [data-a="pick:{v}"]');g.click('#coins [data-a="next"]')
    g.click('#coins [data-a="home"]');g.click('#coins [data-a="street"]')
    g.evaluate("(()=>{const l=UNITS['g1a-1'][0],m=l.make;l.make=()=>window.QS=[{t:'pick',say:'測試',opts:[{h:'1',ok:true}],why:'好'}]})()")
    c('grade:0');c('unit:g1a-1');c('start:g1a-1:0');c('pick:0');c('next');c('unit:g1a-1');c('home');assert num()=='2';print('各自得到貼紙 OK')
    g.click('#adult summary');c('mute')
    g.reload();g.wait_for_selector('#people');snap('u4');t=lambda i:g.inner_text(f'#people button:nth-child({i})');assert '<b>安</b>' in t(1) and '3 種' in t(1) and '2 種' in t(2)
    g.click('#pen');g.click('#people button:nth-child(1)');g.fill('#uname','小安');g.click('#uok');assert '小安' in t(1) and '3 種' in t(1);g.click('#people button:nth-child(1)');assert num()=='3';print('改名後貼紙還在，換人 OK，語音：',g.evaluate('T.at(-1)'))
    c('who');g.click('#pen');g.click('#people button:nth-child(2)');g.click('[data-u=kill]');snap('u5',full_page=True);g.click('[data-u=keep]');g.click('[data-u=kill]');g.click('[data-u=yes]');assert g.locator('#people button').count()==2
    g.click('#people button:nth-child(1)');g.click('[data-u=kill]');g.click('[data-u=yes]');assert g.locator('#uok').count()==1 and g.locator('#keep').count()==0;g.click('#uok');assert num()=='0';print('刪除 OK，舊貼紙不會復活')
    g.set_viewport_size({'width':360,'height':700});c('who');w=lambda:g.evaluate('document.documentElement.scrollWidth')<=360;assert w();g.click('#addUser');assert w()
    print('錯誤',errs);assert not errs
