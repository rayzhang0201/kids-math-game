"""把數學街打包成 iPhone 離線版。改完遊戲後執行：python3 ios-offline/src/build.py"""
import os,re,hashlib,json
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));ROOT=os.path.dirname(HERE);SRC=os.path.join(HERE,'src')
rd=lambda *p:open(os.path.join(*p),encoding='utf-8').read()
def used_chars():
    t=''.join(rd(d,f) for d,_,fs in os.walk(ROOT) for f in fs if f.endswith(('.js','.css','.html')) and 'ios-offline' not in d and 'tests' not in d)
    return {c for c in t+rd(SRC,'shell.js') if c.isprintable() and not c.isspace() or c==' '}
def main():
    h=rd(ROOT,'index.html')
    h=re.sub(r'<link[^>]+fonts\.googleapis[^>]+>\n','',h);h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
    def css(m):
        a=m[0];i=re.search(r'id="[^"]+"',a)[0];md=re.search(r'media="[^"]+"',a);return f'<style {i}{" "+md[0] if md else ""}>\n{rd(ROOT,re.search(r"href=.([^ ]+?).( |>)",a)[1])}</style>'
    h=re.sub(r'<link rel="stylesheet" href="css/[^>]+>',css,h)
    def js(m):
        s=rd(ROOT,m[1]);assert '</script' not in s,m[1];return f'<script>\n{s}</script>'
    h=re.sub(r'<script src="([^"]+)"></script>',js,h)
    h=h.replace('width=device-width,initial-scale=1','width=device-width,initial-scale=1,viewport-fit=cover')
    h=h.replace('</head>',rd(SRC,'head.html')+'</head>').replace('<div id="app">','<div id="net" hidden></div>\n<div id="app">',1)
    h=h.replace('</body>','<script>\n'+rd(SRC,'shell.js')+'</script>\n</body>')
    assert not re.search(r'(src|href)="https?:',h),'還有連到外面的檔案'
    files=['index.html','huninn.woff2','manifest.webmanifest','icon-180.png','icon-512.png']
    d=hashlib.sha256(h.encode()+rd(SRC,'sw.js').encode())
    for f in files[1:]:d.update(open(os.path.join(HERE,f),'rb').read())
    v=d.hexdigest()[:8];w=lambda n,t:open(os.path.join(HERE,n),'w',encoding='utf-8').write(t)
    h=h.replace('__VERSION__',v);size={f:os.path.getsize(os.path.join(HERE,f)) for f in files[1:]}
    n=len(h.replace('__SIZES__','').encode())+len(json.dumps({'index.html':100000,**size}))
    h=h.replace('__SIZES__',json.dumps({'index.html':n,**size}));w('index.html',h);w('sw.js',rd(SRC,'sw.js').replace('__VERSION__',v).replace('__FILES__',json.dumps(files)))
    print('版本',v,'大小',sum(os.path.getsize(os.path.join(HERE,f)) for f in files)//1024,'KB')
    try:
        from fontTools.ttLib import TTFont
        miss=used_chars()-{chr(c) for c in TTFont(os.path.join(HERE,'huninn.woff2')).getBestCmap()}
        if miss:print('這些字會改用手機內建字型：',''.join(sorted(miss)))
    except ImportError:pass
if __name__=='__main__':main()
