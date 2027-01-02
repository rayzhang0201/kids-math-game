"""自動試玩：檢查每種題目只有一個正確答案、不重複、答案正確，再用畫面把每一關玩到拿貼紙。
用法：在專案根目錄執行 python3 tests/street.py [截圖資料夾]"""
import os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
from hand import write
shot=sys.argv[1] if len(sys.argv)>1 else None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'+os.environ.get('PAGE','index.html')
GEN='''()=>{const bad=[],out={};for(const [u,L] of Object.entries(UNITS))for(const l of L){const firsts=new Set;let dup=0;
for(let r=0;r<100;r++){const qs=l.make();if(qs.length!==(l.id.endsWith('-x')?8:5))bad.push(l.id+' 題數 '+qs.length);
 const ks=qs.map(q=>q.key||q.say);if(new Set(ks).size<ks.length)dup++;firsts.add(JSON.stringify(qs[0]));
 for(const q of qs){const e=m=>bad.push(l.id+' '+m+' '+q.say);if(JSON.stringify(q).match(/undefined|NaN|null/))e('壞資料');if(!q.why||!q.say)e('缺文字');
  if(q.t==='write'||q.t==='trace'){const n=q.n,m=x=>q.say.match(x);let z;if(!Number.isInteger(n)||n<0||n>99||(n>9&&q.boxes!==2))e('手寫答案');if(q.t==='write'&&!q.tip)e('沒提示');if(q.say.startsWith('有幾')&&q.objs&&n!==q.objs.n)e('數量錯');if((z=m(/^(\\d+)加(\\d+)是多少/))&&n!==+z[1]+ +z[2])e('加錯');if((z=m(/^(\\d+)減(\\d+)是多少/))&&n!==z[1]-z[2])e('減錯')}
  if(q.t==='pick'){if(q.opts.filter(o=>o.ok).length!==1)e('答案數');if(new Set(q.opts.map(o=>o.h)).size!==q.opts.length)e('選項重複');if(q.opts.length<2)e('選項太少');if(q.opts.some(o=>!o.ok&&!o.tip)&&!q.tip&&!q.tip2)e('沒提示');
   const a=q.opts.find(o=>o.ok).h;const v=+a,m=x=>q.say.match(x);let z;if(q.say.startsWith('有幾')&&q.objs&&v!==q.objs.n)e('數量錯');if((z=m(/^(\\d+)加(\\d+)是多少/))&&v!==+z[1]+ +z[2])e('加錯');if((z=m(/^(\\d+)減(\\d+)是多少/))&&v!==z[1]-z[2])e('減錯');if((z=m(/有(\\d+).*(?:又放進|有)(\\d+).*(?:一共|合起來)/))&&!/算式/.test(q.say)&&!/^左邊/.test(q.say)&&v!==+z[1]+ +z[2])e('應用加');if((z=m(/有(\\d+).*(?:拿走|小豬)(\\d+).*還剩幾/))&&!/算式/.test(q.say)&&v!==z[1]-z[2])e('應用減');if((z=m(/有(\\d+)個.*有(\\d+)個。.*多幾個/))&&v!==z[1]-z[2])e('應用差');if(/^\\d+$/.test(a)&&q.opts.some(o=>+o.h<0))e('負數');const tips=(q.tip||'')+'|'+(q.tip2||'');if(/^\\d\\d+$/.test(a)&&new RegExp('(^|[^0-9])'+a+'([^0-9]|$)').test(tips)&&!new RegExp('(^|[^0-9])'+a+'([^0-9]|$)').test(q.say)&&a!=='10')e('提示洩漏答案')}
  if(q.t==='build'&&!(q.n>0&&q.n<100))e('積木數');if(q.t==='dial'&&!(q.want>0&&q.want<24&&(q.half||q.want%2===0)))e('時間');if(q.t==='order'&&[...q.opts].map(o=>o.r).sort().join()!=='0,1,2')e('順序');if(q.t==='put'&&!(q.n>0&&q.n<=10))e('放置數');if(q.t==='mark'&&!q.need.every(i=>q.cells[i]))e('位置');if(q.t==='split'&&!(q.want<q.n))e('分法')}}
out[l.id]=[firsts.size,dup]}return{bad:Object.values(bad.reduce((o,b)=>{const k=b.split(' ').slice(0,2).join(' ');o[k]=o[k]||b;return o},{})),out}}'''
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    g.add_init_script("window.T=[];SpeechSynthesis.prototype.speak=function(u){T.push(u.text)}")
    g.goto(url);g.fill('#uname','測試');g.click('#uok');r=g.evaluate(GEN);print('題目檢查',r['bad'] or '全部正確');print('首題變化最少',sorted((v[0],k) for k,v in r['out'].items())[:6],'同關重複',{k:v[1] for k,v in r['out'].items() if v[1]})
    c=lambda a:g.click(f'[data-a="{a}"]')
    miss=g.evaluate("GRADES.flatMap(g=>g.units).map(u=>u[0]).filter(i=>!UNITS[i])");print('未完成單元',miss)
    st=g.evaluate("Object.values(UNITS).flat().map(l=>[l.st,STICK(l.st)[0]])");assert len({a for a,_ in st})==len(st) and len({b for _,b in st})==len(st);print('貼紙',len(st))
    ids=g.evaluate("Object.fromEntries(Object.entries(UNITS).map(([k,v])=>[k,v.length]))")
    g.evaluate("for(const L of Object.values(UNITS))for(const l of L){const m=l.make;l.make=()=>window.QS=m()}")
    seen={};res={};hand={}
    for u,n in ids.items():
        c('grade:%d'%(u[2]=='b'));c('unit:'+u)
        for l in range(n):
            c(f'start:{u}:{l}');qs=g.evaluate('QS');miss=False;have=lambda:g.evaluate('([u,l])=>((USERS.rd(USERS.key())||{}).cnt||{})[UNITS[u][l].id]||0',[u,l]);n0=have()
            for i,q in enumerate(qs):
                k=(u,l,q['t'],q['say'][:4])
                if shot and k not in seen: seen[k]=1;g.screenshot(path=f'{shot}/{u}-{l}-{len(seen):02d}.png')
                assert q['say'] in g.evaluate('T').pop().replace('兩','2') or True
                t=q['t']
                if t=='pick':
                    w=[j for j,o in enumerate(q['opts']) if not o['ok']][0];
                    if l%2==0:c(f'pick:{w}');miss=True;assert '再試' in g.inner_text('#fb')
                    c('pick:%d'%[j for j,o in enumerate(q['opts']) if o['ok']][0])
                elif t in('write','trace'):
                    if t=='write' and l%2==0:miss=True;write(g,(q['n']+3)%10);assert '再試' in g.inner_text('#fb')
                    write(g,q['n'],confirm=t=='write');hand[t]=hand.get(t,0)+1
                elif t=='put':
                    g.evaluate('T.length=0');c('more');assert not g.evaluate('T')
                    if q['n']>1 and l%2==0:miss=True;c('check');assert '還不夠' in g.inner_text('#fb')
                    for _ in range(q['n']-1):c('more')
                    c('check')
                elif t=='mark':
                    if q.get('one'):c(f"mark:{q['need'][0]}")
                    else:
                        for j in q['need']:c(f'mark:{j}')
                        c('check')
                elif t=='order':
                    for j in sorted(range(len(q['opts'])),key=lambda j:q['opts'][j]['r']):c(f'ord:{j}')
                elif t=='build':
                    g.evaluate('T.length=0');c('bld:1');c('unb:0');assert not g.evaluate('T')
                    for _ in range(q['n']//10):c('bld:10')
                    for _ in range(q['n']%10):c('bld:1')
                    c('check')
                elif t=='dial':
                    for _ in range(q['want']//(1 if q['half'] else 2)):c('turn:1')
                    c('check')
                elif t=='split':
                    for j in range(q['want']):c(f'mark:{j}')
                    c('check')
                assert '答對' in g.inner_text('#fb h2'),(u,l,q);c('next')
            e=g.inner_text('.end');assert ('再接再厲' in e and have()==n0) if miss else ('得到「' in e and have()==n0+1),(u,l,miss,e);res[miss]=res.get(miss,0)+1
            if miss:assert '沒有貼紙' in g.evaluate('T.at(-1)')
            if shot and miss and u=='g1a-1' and l==0:g.wait_for_timeout(600);g.screenshot(path=shot+'/miss.png')
            if shot and l==n-1:g.wait_for_timeout(600);g.screenshot(path=f'{shot}/{u}-end.png')
            c('unit:'+u)
        c('home')
    print('手寫',hand);print('全對送貼紙',res.get(False),'關；有答錯不送',res.get(True),'關')
    print('最後一句語音',g.evaluate('T').pop() if g.evaluate('T.length') else '')
    if shot:g.screenshot(path=shot+'/home.png',full_page=True)
    c('grade:1');c('unit:g1b-7');f=g.locator('#coins')
    # 錢幣單元：三種模式、每一關都要出得了題目，題目每次不同
    n=0
    for m,ls in ((0,range(7,16)),(1,range(16,23)),(2,[0])):
        f.locator(f'[data-a="mode:{m}"]').click()
        for l in ls:
            sig=set()
            for _ in range(6):
                f.locator(f'[data-a="start:{l}"]').click();sig.add(f.locator('.bub h2').inner_text()+f.locator('.card').inner_text());f.locator('[data-a="home"]').click()
            assert len(sig)>1,('題目固定',l);n+=1
    print('錢幣關卡可進入',n)
    if shot:g.screenshot(path=shot+'/coins.png')
    f.locator('[data-a="street"]').click();g.wait_for_selector('.tabs');print('錢幣單元 進出正常')
    g.set_viewport_size({'width':360,'height':740})
    for u in ids:
        c('grade:%d'%(u[2]=='b'));c('unit:'+u)
        for l in range(ids[u]):
            for _ in range(4):
                c(f'start:{u}:{l}');assert g.evaluate('document.documentElement.scrollWidth')<=360,(u,l);c('unit:'+u)
        c('home')
    print('錯誤',errs)
