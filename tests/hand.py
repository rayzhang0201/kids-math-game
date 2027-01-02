"""測試共用：用滑鼠在手寫格裡寫出數字。"""
def write(g,n,root='#app',confirm=True):
    cs=g.locator(root+' #pad canvas')
    for i,d in enumerate(str(n).rjust(cs.count())):
        if d==' ':continue
        cs.nth(i).scroll_into_view_if_needed();b=cs.nth(i).bounding_box()
        for s in g.evaluate('d=>PAD.shape4(d)',int(d)):
            P=[(b['x']+x*b['width']/100,b['y']+y*b['height']/100) for x,y in s];g.mouse.move(*P[0]);g.mouse.down()
            for q in P[1::2]+[P[-1]]:g.mouse.move(*q)
            g.mouse.up()
    g.click(root+' [data-w="ok"]')
    if confirm:assert f'你寫的是{n}，' in g.inner_text(root+' #pad'),(n,g.inner_text(root+' #pad'));g.click(root+' [data-w="yes"]')
