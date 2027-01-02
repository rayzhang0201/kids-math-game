"""手寫測試：辨識模型和訓練時一致、各種筆跡的辨識率、描寫判斷，以及實際用滑鼠寫完一關。加資料夾參數會存截圖。"""
import os,sys,json,http.server,threading,random
from playwright.sync_api import sync_playwright
shots=sys.argv[1] if len(sys.argv)>1 else None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':390,'height':844});g.route('**/fonts.g*/**',lambda r:r.abort());errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    g.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    g.goto(f'http://127.0.0.1:{srv.server_port}/'+os.environ.get('PAGE','index.html'));g.fill('#uname','測試');g.click('#uok')
    try:
        import numpy as np;z=np.load('/tmp/check.npz');d=max(abs(np.array(g.evaluate('x=>[...PAD.logits(Float32Array.from(x))]',z['x'][i].flatten().tolist()))-z['l'][i]).max() for i in range(30));print('和訓練程式的差距',round(float(d),4));assert d<.01
    except FileNotFoundError:pass
    # 大小、傾斜、歪扭隨機的筆跡
    r=g.evaluate("""()=>{const out={};const N=(s)=>(Math.random()+Math.random()+Math.random()-1.5)*s;for(let d=0;d<10;d++){let ok=0,no=0;for(let t=0;t<150;t++){const a=N(.25),k=.35+Math.random()*.6,w=.7+Math.random()*.5,f=Math.random()*6;
      const ink=PAD.shape4(d).map(s=>{const ox=N(5),oy=N(5);return s.map(([x,y])=>{x+=ox+Math.sin(y/12+f)*2.5;y+=oy+Math.sin(x/11+f)*2.5;x=(x-50)*w*k;y=(y-50)*k;return[50+x*Math.cos(a)-y*Math.sin(a),50+x*Math.sin(a)+y*Math.cos(a)]})});const v=PAD.read(ink);v===d?ok++:v==null&&no++}out[d]=[ok,no,150-ok-no]}return out}""")
    print('每個數字 [看對, 看不清楚, 看錯] / 150：',r);assert all(v[0]>=130 for v in r.values())
    bad=g.evaluate("""()=>{let n=0;for(let d=0;d<10;d++){if(!PAD.follow(PAD.shape4(d).map(s=>s.map(([x,y])=>[x+4,y-4])),d))n++;if(d!==5&&PAD.follow(PAD.shape4((d+3)%10),d))n+=100;if(PAD.follow([PAD.shape4(d)[0].slice(0,6)],d))n+=1000}return n}""");print('描寫判斷錯誤',bad);assert bad==0
    def draw(n,boxes):
        ds=str(n).rjust(boxes)
        for i,d in enumerate(ds):
            if d==' ':continue
            b=g.locator('#pad canvas').nth(i).bounding_box()
            for s in g.evaluate('d=>PAD.shape4(d)',int(d)):
                P=[(b['x']+x*b['width']/100,b['y']+y*b['height']/100) for x,y in s];g.mouse.move(*P[0]);g.mouse.down()
                for q in P[1:]:g.mouse.move(*q)
                g.mouse.up()
    c=lambda a:g.click(f'[data-a="{a}"]');w=lambda a:g.click(f'[data-w="{a}"]');fb=lambda:g.inner_text('#fb')
    def put(q):g.evaluate("q=>{const l=UNITS['g1a-1'][0];l.make=()=>JSON.parse(JSON.stringify(q))}",q);c('unit:g1a-1');c('start:g1a-1:0')
    A=dict(t='write',say='有12個。寫寫看。',why='12',tip='提示一',tip2='提示二',n=12,boxes=2,u='');B=dict(t='trace',say='跟著虛線，寫寫看7。',why='這就是7',n=7,boxes=1)
    # 看不清楚、重寫都不算錯；確認後才算
    put([A,B]);draw(12,2);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png');snap('w1');w('ok');assert '你寫的是12' in g.inner_text('#pad');snap('w2');w('again')
    b=g.locator('#pad canvas').nth(0).bounding_box();g.mouse.move(b['x']+10,b['y']+20);g.mouse.down()
    for i in range(30):g.mouse.move(b['x']+10+(i*37)%150,b['y']+15+(i*53)%140)
    g.mouse.up();w('ok');t=g.inner_text('#pad');assert '看不清楚' in t or '你寫的是' in t,t
    if '你寫的是' in t:w('again')
    assert g.locator('#fb').count()==0;w('keys');snap('w3');w('k1');w('k2');w('ok');assert '答對' in fb();c('next')
    snap('w4');draw(1,1);w('ok');assert '再描一次' in g.inner_text('#pad') and g.locator('#fb').count()==0;draw(7,1);w('ok');assert '答對' in fb();snap('w5');c('next');assert '得到「' in g.inner_text('.end');print('看不清楚、重寫、描不準都不扣貼紙 OK')
    c('unit:g1a-1');c('home');put([A]);
    for k in range(3):draw(21,2);w('ok');w('yes');assert '再試' in fb()
    assert '答案是12' in fb();snap('w6');draw(12,2);w('ok');assert '答對' in fb();c('next');assert '再接再厲' in g.inner_text('.end');print('寫錯三次給虛線、沒有貼紙 OK')
    # 畫面重畫時，寫到一半的字要留著
    c('unit:g1a-1');c('home');put([{**A,'objs':{'k':'apple','n':12}}]);draw(12,2);c('cnt:0');w('ok');assert '你寫的是12' in g.inner_text('#pad');print('點物品做記號，字還在 OK')
    c('unit:g1a-1');c('home')
    r=g.evaluate("()=>Object.values(UNITS).flat().map(l=>{let n=0;for(let i=0;i<40;i++)n+=l.make().filter(q=>q.t==='write'||q.t==='trace').length;return[l.id,n/40]})");print('每關平均手寫題數',{k:round(v,1) for k,v in r if v and not k.endswith('-x')},'沒有手寫的關卡',sum(1 for k,v in r if not v))
    g.set_viewport_size({'width':360,'height':700});
    for _ in range(6):
        put([A]);assert g.evaluate('document.documentElement.scrollWidth')<=360;c('unit:g1a-1');c('home')
    print('錯誤',errs);assert not errs
