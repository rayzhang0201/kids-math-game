/* 畫面與流程。題目型別：pick 選一個、put 放剛好、mark 點出來、order 依序點、split 分兩盤、build 用十和一湊數、dial 撥時鐘、write 手寫答案、trace 描數字（後兩種在 write.js） */
{
/* P：現在這個角色的紀錄 */
let P;const load=()=>{P={cnt:{},stat:{},g:0,mute:false,...(USERS.me()&&USERS.rd(USERS.key()))}};load();
const save=()=>{if(USERS.me())USERS.wr(USERS.key(),P)};
const coinP=()=>USERS.me()&&USERS.rd(USERS.coinKey())||{};
const beep=(...f)=>P.mute||tone(...f),tell=t=>P.mute||speak(t);
const ALL=()=>GRADES.flatMap(g=>g.units).flatMap(([id])=>UNITS[id]||[]);
const uname=id=>GRADES.flatMap(g=>g.units).find(x=>x[0]===id)[1];
const CUBE='<svg viewBox="0 0 30 30" preserveAspectRatio="none" role="img" aria-label="方塊"><path d="M1 1h28v28H1z" fill="#ffcb3d" stroke="#8a5f00" stroke-width="2"/></svg>',objOf=k=>k==='dot'?DOT:k==='cube'?CUBE:thing(k);
let S={v:'home'},wipe=false;

const scene=()=>`<svg id="scene" viewBox="0 0 720 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label="貓咪老闆站在數學街上，兩旁是紅白遮雨棚的小店">
<circle cx="610" cy="62" r="34" fill="#ffe07a"/><g fill="#fff" opacity=".9"><path d="M110 76q4-24 28-20 10-20 32-8 22-4 22 28zM430 58q4-18 22-16 10-16 28-6 18-2 18 22z"/></g>
<path d="M-900 250Q-500 130-160 220T360 190t420 20 840 20v140H-900z" fill="#7cc06a"/><path d="M-900 270Q-300 200 80 250t640-10 900 20v110H-900z" fill="#5fa84e"/>
${[[-330,'#f4b942',7],[-150,'#79b8de',3],[30,'#f29a86',8],[500,'#79b8de',13],[680,'#f4b942',18],[860,'#f29a86',5]].map(([x,c,k])=>`<path d="M${x} 130h160v180H${x}z" fill="${c}"/><path d="M${x+134} 130h26v180h-26z" fill="#0002"/><path d="M${x+16} 212h86v66H${x+16}z" fill="#fff8e6"/><svg x="${x+28}" y="214" width="62" height="62" viewBox="0 0 100 100">${ITEM[k][1]}</svg><path d="M${x+114} 212h34v98h-34z" fill="#7b3f17"/><path d="M${x-8} 116h176v16H${x-8}z" fill="#9c5726"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${x-8+i*22} 160h22v32a11 10 0 0 1-22 0z" fill="${i%2?'#fff':'#d23c2b'}"/>`).join('')}`).join('')}
<path d="M-900 306h2520v60H-900z" fill="#e2c48e"/><path d="M-900 306h2520v8H-900z" fill="#c9a566"/>
<svg x="252" y="128" width="216" height="213" viewBox="0 0 140 138">${catG('happy')}</svg></svg>`;

const badge=l=>P.cnt[l.id]?svg(STICK(l.st)[1],'已得到貼紙','got'):'';
/* 整關每一題都第一次就答對，才有貼紙 */
const perfect=()=>S.first===S.q.length;
const V={
home(){const g=GRADES[P.g],c=coinP(),cs=c.stars||{},won=[...Array(23).keys()].filter(i=>cs[i]===3);
 return scene()+`<main><div class="intro"><div><h1>貓咪數學街</h1><p>選一間店，進去玩數學</p></div><button id="me" data-a="who" aria-label="換人玩"><span class="av">${USERS.avatar(USERS.me().av)}</span><b>${USERS.esc(USERS.me().name)}</b></button></div>
 <div class="tabs">${GRADES.map((x,i)=>`<button data-a="grade:${i}" aria-pressed="${P.g===i}">${x.n}</button>`).join('')}</div>
 <div class="tiles">${g.units.map(([id,n],i)=>{const L=UNITS[id],coin=id==='g1b-7',on=L||coin,k=L?L.filter(l=>P.cnt[l.id]).length:0;return`<button class="shop" data-a="unit:${id}" ${on?'':'disabled'}><span class="pic">${UPIC[id]}</span><span>${i+1}. ${n}<br><small>${coin?`貼紙 ${won.length} / 23`:L?`貼紙 ${k} / ${L.length}`:'準備中'}</small></span>${L&&k===L.length?svg(ITEM[15][1],'全部完成','got'):''}</button>`}).join('')}</div>
 <h2>我的貼紙</h2><p>整關都沒有答錯，就送一張。點貼紙聽名字</p><p>一共收集了 ${ALL().filter(l=>P.cnt[l.id]).length+won.length} 種</p>
 <div class="stick">${g.units.flatMap(([id])=>UNITS[id]||[]).map(l=>`<button data-a="stick:${l.id}" class="${P.cnt[l.id]?'':'no'}">${svg(STICK(l.st)[1],STICK(l.st)[0])}${P.cnt[l.id]?`<em>${P.cnt[l.id]} 張</em>`:''}</button>`).join('')}${won.map(i=>`<button data-a="coinst:${i}">${svg(ITEM[i][1],ITEM[i][0])}<em>${(c.cnt||{})[i]||1} 張</em></button>`).join('')}</div>
 <details id="adult"><summary>給大人看：學習狀況與設定</summary><div><p>${USERS.esc(USERS.me().name)}第一次就答對的比例</p>${ALL().filter(l=>P.stat[l.id]).map(l=>{const[a,b]=P.stat[l.id];return`<div class="bar"><span>${uname(l.id.split('-').slice(0,2).join('-')).slice(0,4)}：${l.n}</span><span><u style="width:${a/b*100}%"></u></span><span>${a} / ${b} 題</span></div>`}).join('')||'<p>玩過的關卡會顯示在這裡。</p>'}<p>錢幣單元的紀錄，請到「錢幣」裡面看。</p>
 <div class="row" style="margin-top:14px"><button class="btn plain" data-a="mute">聲音：${P.mute?'關':'開'}</button>${tts?'<button class="btn plain" data-a="test">試聽語音</button>':'<span>這台裝置不支援語音</span>'}<button class="btn plain" data-a="wipe">${wipe?'確定清除？再按一次':'清除紀錄（不含錢幣）'}</button></div></div></details></main>`},
unit(){const L=UNITS[S.u];return`<main><div class="top"><button class="btn plain" data-a="home" aria-label="回首頁">${ic('home')}</button><h2>${uname(S.u)}</h2></div>
 <div class="tiles">${L.map((l,i)=>`<button data-a="start:${S.u}:${i}"><span class="pic">${l.pic}</span>${l.n}${badge(l)}</button>`).join('')}</div></main>`},
play(){const q=S.q[S.i],done=S.fb&&S.fb.done;let b='';
 if(q.objs)b+=`<div class="stage objs" style="--c:${Math.min(5,q.objs.n||9)}">${rng(0,(q.objs.list?q.objs.list.length:q.objs.n)-1).map(i=>`<button data-a="cnt:${i}" class="${S.m.includes(i)?'on':''}" aria-label="做記號">${objOf(q.objs.list?q.objs.list[i]:q.objs.k)}</button>`).join('')}</div>`;
 if(q.stage)b+=`<div class="stage">${q.stage}</div>`;
 if(q.t==='pick')b+=`<div class="opts" style="--k:${q.cols||2}">${q.opts.map((o,i)=>{const b=`<button data-a="pick:${i}" ${done||S.bad.includes(i)?'disabled':''} class="${done&&o.ok?'good':S.bad.includes(i)?'bad':''}">${o.h}</button>`;return o.v?`<div class="talk ${(q.cols||2)>1?'under':''}">${b}<button data-a="hear:${i}" aria-label="聽這個選項">${ic('say')}</button></div>`:b}).join('')}</div>`;
 if(q.t==='write'||q.t==='trace')b+='<div id="pad"></div>';
 if(q.t==='order')b+=`<div class="opts order" style="--k:${q.cols||2}">${q.opts.map((o,i)=>`<button data-a="ord:${i}" ${done||S.m.includes(i)?'disabled':''} class="${S.m.includes(i)?'good':''}">${o.h}${S.m.includes(i)?`<b>${S.m.indexOf(i)+1}</b>`:''}</button>`).join('')}</div>`;
 if(q.t==='mark')b+=(q.pre||'')+`<div class="${q.grid?'cells':'line'}" style="--n:${q.grid||q.cells.length}">${q.cells.map((c,i)=>c===''?'<span></span>':`<button data-a="mark:${i}" ${done?'disabled':''} class="${done&&q.need.includes(i)?'good':S.m.includes(i)?'on':''}">${c}</button>`).join('')}</div>${q.one||done?'':ok(S.m.length)}`;
 if(q.t==='put')b+=`${q.ruler||''}<div class="${q.ruler?'ruler':'plate'}"><div class="${q.ruler?'':'objs'}">${rng(0,S.c-1).map(i=>`<button data-a="less" ${done?'disabled':''} class="${i===S.c-1&&S.nw?'new':''}" aria-label="拿回來">${objOf(q.k)}</button>`).join('')||'<span class="dim" style="grid-column:1/-1;text-align:center">盤子是空的</span>'}</div></div>${done?'':`<div class="ctl"><button class="addb" data-a="more" aria-label="放一個">${objOf(q.k)}</button><button class="btn" data-a="check" ${S.c?'':'disabled'}>${ic('ok')}我好了</button></div><p class="dim" style="text-align:center;margin-top:8px">點大圖放一個，點盤子裡的拿回來</p>`}`;
 if(q.t==='build')b+=`<div class="plate"><div class="tens">${S.m.map((v,i)=>`<button data-a="unb:${i}" ${done?'disabled':''} aria-label="拿回來">${block(v)}</button>`).join('')||'<span class="dim">盤子是空的</span>'}</div></div>${done?'':`<div class="ctl">${[10,1].map(v=>`<button class="addb" data-a="bld:${v}" aria-label="放一個${v}">${block(v)}</button>`).join('')}<button class="btn" data-a="check" ${S.m.length?'':'disabled'}>${ic('ok')}我好了</button></div>`}`;
 if(q.t==='dial')b+=`<div class="stage big">${clock(S.c)}</div>${done?'':`<div class="ctl"><button class="btn alt" data-a="turn:-1" aria-label="往回轉"><span style="display:inline-block;transform:scaleX(-1)">${ic('again')}</span></button><button class="btn alt" data-a="turn:1" aria-label="往前轉">${ic('again')}</button><button class="btn" data-a="check">${ic('ok')}我好了</button></div>`}`;
 if(q.t==='split'){const side=r=>`<div class="plate"><div class="objs">${rng(0,q.n-1).filter(i=>S.m.includes(i)===r).map(i=>`<button data-a="mark:${i}" ${done?'disabled':''} aria-label="移到另一盤">${objOf(q.k)}</button>`).join('')}</div></div>`;b+=`<div class="two">${side(false)}${side(true)}</div>${done?'':ok(S.m.length)}`}
 return`<main><div class="top"><button class="btn plain" data-a="unit:${S.u}" aria-label="離開">${ic('home')}</button><div class="dots" role="img" aria-label="第 ${S.i+1} 題，共 ${S.q.length} 題">${S.q.map((_,i)=>`<i class="${i<S.i||(i===S.i&&done)?'y':i===S.i?'c':''}"></i>`).join('')}</div></div>
 <div class="ask"><button class="catb" data-a="say" aria-label="再聽一次題目">${cat(S.fb?(S.fb.good?'happy':'oops'):'')}</button><div class="bub"><h2>${q.say}</h2><button class="btn alt" data-a="say">${ic('say')}再聽一次</button></div></div>
 <div class="card">${b}</div>${S.fb?`<div class="fb ${S.fb.good?'':'no'}" id="fb"><h2>${S.fb.h}</h2><p>${S.fb.p}</p>${done?`<button class="btn" data-a="next" style="margin-top:10px">${ic('go')}${S.i+1<S.q.length?'下一題':perfect()?'拿貼紙':'看成績'}</button>`:''}</div>`:''}</main>`},
end(){const l=UNITS[S.u][S.l],s=STICK(l.st),more=S.l+1<UNITS[S.u].length;if(!perfect())return`<main><div class="card end">${cat('')}<h1>再接再厲！</h1><p>第一次就答對 ${S.first} 題，一共 ${S.q.length} 題</p>${svg(s[1],s[0],'prize yet')}<p>全部都答對，就能拿到這張貼紙</p>
 <div class="row"><button class="btn" data-a="start:${S.u}:${S.l}">${ic('again')}再玩一次</button>${more?`<button class="btn alt" data-a="start:${S.u}:${S.l+1}">${ic('go')}下一關</button>`:''}<button class="btn plain" data-a="unit:${S.u}">${ic('home')}回去</button></div></div></main>`;return`<main><div class="card end">${cat('happy')}<h1>全部完成！</h1><p>第一次就答對 ${S.first} 題，一共 ${S.q.length} 題</p>${svg(s[1],s[0],'prize')}<p>得到「${s[0]}」貼紙，現在有 ${P.cnt[l.id]} 張</p>
 <div class="row">${more?`<button class="btn" data-a="start:${S.u}:${S.l+1}">${ic('go')}下一關</button>`:''}<button class="btn alt" data-a="start:${S.u}:${S.l}">${ic('again')}再玩一次</button><button class="btn plain" data-a="unit:${S.u}">${ic('home')}回去</button></div></div></main>`},
coins(){return''},who(){return''}
};
const ok=on=>`<div class="ctl"><button class="btn" data-a="check" ${on?'':'disabled'}>${ic('ok')}我好了</button></div>`;

const app=document.getElementById('app');
/* 手寫板；寫錯三次就給虛線，讓他跟著寫 */
const pad=()=>{const el=app.querySelector('#pad');if(!el)return;const q=S.q[S.i];PAD.mount(el,S.w??={},q,{done:busy(),guide:S.tries>2,answer:n=>judge(n===q.n),talk:tell,beep})};
const draw=()=>{const a=document.activeElement?.dataset?.a,o=document.getElementById('adult')?.open;app.innerHTML=V[S.v]();const d=document.getElementById('adult');if(d&&o)d.open=true;S.nw=0;if(a)app.querySelector(`[data-a="${a}"]:not(:disabled)`)?.focus({preventScroll:true});pad();
 const on=S.v==='coins',w=document.getElementById('users'),c=document.getElementById('coins');document.getElementById('css-app').media=on?'not all':'all';document.getElementById('css-coins').media=on?'all':'not all';
 if(on){if(!c.firstChild)COINS.mount(c,()=>A.home(),S.c,USERS.coinKey())}else c.innerHTML='';
 if(S.v!=='who')w.innerHTML='';else if(!w.firstChild)USERS.mount(w,()=>{load();A.home()},S.d)};
const go=()=>{draw();scrollTo(0,0)};
const fresh=()=>{S.tries=0;S.bad=[];S.m=[];S.c=0;S.fb=null;S.w={}};
const judge=(good,tip)=>{const q=S.q[S.i];S.tries++;if(S.tries===1){const s=P.stat[S.id]||[0,0];P.stat[S.id]=[s[0]+(good?1:0),s[1]+1];if(good)S.first++}
 S.fb=good?{good:1,done:1,h:'答對了！'+one(['好棒！','真厲害！','太好了！']),p:q.why+'。'}:{h:'再試試看',p:q.t==='write'&&S.tries>2?`答案是${q.n}，跟著虛線寫一次。`:S.tries>1&&q.tip2?q.tip2:tip||q.tip};
 good?beep(660,880,1100):beep(440);save();draw();document.getElementById('fb').scrollIntoView({block:'nearest'});tell(S.fb.h+(good?'':'！')+S.fb.p)};
const busy=()=>S.fb&&S.fb.done;
const A={
 home(){S={v:'home'};try{speechSynthesis.cancel()}catch(e){}go()},
 who(){S={v:'who'};go()},
 grade(i){P.g=+i;save();draw();tell(GRADES[P.g].n)},
 unit(id){if(id==='g1b-7')S={v:'coins'};else S={v:'unit',u:id};go();tell(id==='g1b-7'?'錢幣':uname(id)+'。選一關來玩吧！')},
 start(u,l){const L=UNITS[u][+l];S={v:'play',u,l:+l,id:L.id,q:L.make(),i:0,first:0};fresh();go();tell(L.n+'。'+(S.q[0].v||S.q[0].say))},
 say(){const q=S.q[S.i];speak(q.v||q.say)},
 hear(i){speak(S.q[S.i].opts[+i].v)},
 bld(v){if(busy()||S.m.length>=24)return;S.m.push(+v);S.m.sort((a,b)=>b-a);S.fb=null;beep(520);draw()},
 unb(i){if(busy())return;S.m.splice(+i,1);S.fb=null;beep(400);draw()},
 turn(d){if(busy())return;S.c=(S.c+ +d*(S.q[S.i].half?1:2)+24)%24;S.fb=null;beep(520);draw()},
 cnt(i){i=+i;S.m=S.m.includes(i)?S.m.filter(x=>x!==i):[...S.m,i];beep(520);draw()},
 pick(i){if(busy())return;const o=S.q[S.i].opts[i=+i];if(!o.ok)S.bad.push(i);judge(o.ok,o.tip)},
 ord(i){if(busy())return;const q=S.q[S.i];i=+i;if(q.opts[i].r!==S.m.length)return judge(false);S.m.push(i);S.fb=null;if(S.m.length===q.opts.length)return judge(true);beep(520+S.m.length*80);draw()},
 mark(i){if(busy())return;const q=S.q[S.i];i=+i;if(q.one)return judge(q.need[0]===i);S.m=S.m.includes(i)?S.m.filter(x=>x!==i):[...S.m,i];S.fb=null;beep(520);draw()},
 more(){if(busy()||S.c>=12)return;S.c++;S.nw=1;S.fb=null;beep(520);draw()},
 less(){if(busy())return;S.c--;S.fb=null;beep(400);draw()},
 check(){const q=S.q[S.i];if(q.t==='put')return judge(S.c===q.n,S.c<q.n?'還不夠，再放一些。':'太多了，拿一些回來。');
 if(q.t==='build'){const s=S.m.reduce((a,b)=>a+b,0);return judge(s===q.n&&S.m.length===Math.floor(q.n/10)+q.n%10,s===q.n?'數量對了！如果有10個方塊，可以換成1條。':s<q.n?'還不夠，再放一些。':'太多了，拿一些回來。')}
  if(q.t==='dial')return judge(S.c===q.want);
  if(q.t==='split')return judge(S.m.length===q.want,S.m.length<q.want?'右邊還不夠，再分一些過去。':'右邊太多了，點一下拿回左邊。');
  judge([...S.m].sort((a,b)=>a-b).join()===q.need.join())},
 next(){if(S.i+1<S.q.length){S.i++;fresh();go();return tell(S.q[S.i].v||S.q[S.i].say)}
  if(!perfect()){S.v='end';beep(523,587);go();return tell('這一關玩完了！這次有答錯，所以沒有貼紙。再接再厲，再玩一次，全部答對就有貼紙！')}
  const L=UNITS[S.u],had=L.every(l=>P.cnt[l.id]);P.cnt[S.id]=(P.cnt[S.id]||0)+1;save();S.v='end';beep(523,659,784,1047);go();
  tell(`全部完成！送你一張${STICK(L[S.l].st)[0]}貼紙！`+(!had&&L.every(l=>P.cnt[l.id])?`${uname(S.u)}全部完成了，再送你一頂皇冠！`:''))},
 stick(id){const l=ALL().find(x=>x.id===id),e=app.querySelector(`[data-a="stick:${id}"]`),n=P.cnt[id];e.classList.remove('hop');void e.offsetWidth;if(n)e.classList.add('hop');beep(n?880:400);tell(n?`${STICK(l.st)[0]}！你有${n}張。`:`這張是${STICK(l.st)[0]}。${uname(id.split('-').slice(0,2).join('-'))}的「${l.n}」，全部答對就送你。`)},
 coinst(i){const e=app.querySelector(`[data-a="coinst:${i}"]`);e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');beep(880);tell(ITEM[i][0]+`！你有${(coinP().cnt||{})[i]||1}張。`)},
 mute(){P.mute=!P.mute;save();beep(660);draw()},test(){speak('你好，我是貓咪老闆。我們來玩數學吧！')},
 wipe(){if(!wipe){wipe=true;return draw()}wipe=false;P={cnt:{},stat:{},g:P.g,mute:P.mute};save();draw()}
};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[f,...x]=b.dataset.a.split(':');if(f!=='wipe')wipe=false;A[f](...x)});
/* 打開時先問誰要玩；換新版而重新載入時，回到剛才的畫面 */
const start=d=>{S=d?.S&&V[d.S.v]&&(!d.S.u||UNITS[d.S.u])&&(USERS.me()||d.S.v==='who')?d.S:{v:'who'};draw()};
const hot=self.claude?.hot;hot?.snapshot?.(()=>({S:S.v==='coins'?{v:'coins',c:COINS.state()}:S.v==='who'?{v:'who',d:USERS.draft()}:S}));
hot?.ready?hot.ready(start):start(hot?.data);
}
