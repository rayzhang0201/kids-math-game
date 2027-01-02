/* 錢幣單元（換錢柑仔店）。用 COINS.mount(元素, 回家函式) 顯示。 */
{
const MON=[1,5,10,50,100], R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const sum=a=>a.reduce((x,y)=>x+y,0), rep=(v,n)=>Array(n).fill(v), unit=v=>v===100?'張':'個', nm=v=>v+'元'+(v===100?'鈔票':'');
const few=n=>{const o=[];for(const v of [...MON].reverse())while(n>=v){o.push(v);n-=v}return o};
const m=(v,s=1,a='',cls='')=>a?`<button class="m m${v} ${cls}" style="--s:${s}" data-a="${a}" aria-label="${nm(v)}">${v}</button>`:`<span class="m m${v} ${cls}" style="--s:${s}" role="img" aria-label="${nm(v)}">${v}</span>`;
const scale=n=>n>40?.5:n>20?.62:n>10?.8:1;
const pile=(a,s)=>a.map(v=>m(v,s||scale(a.length))).join('');

/* 圖 */
const star=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.1.8-5.3 4.8 1.5 7L12 17.600l-6.300 3.600 1.500-7L1.900 9.400 9 8.600z" fill="${on?'#f5b400':'#8aa5a3'}" ${on?'stroke="#a86f00" stroke-width="1"':'opacity=".45"'}/></svg>`;
const stars=n=>`<span class="stars" role="img" aria-label="${n} 顆星">${[1,2,3].map(i=>star(i<=n)).join('')}</span>`;
const ITEM=[
 ['棒棒糖','<path d="M47 50h6v44h-6z" fill="#fff" stroke="#b9c4c2"/><circle cx="50" cy="34" r="27" fill="#e94f64"/><path d="M50 34c0-9 13-7 13 2s-12 16-22 9-9-25 6-29" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'],
 ['汽水','<path d="M40 8h20v16l8 14v50q0 6-6 6H38q-6 0-6-6V38l8-14z" fill="#79d3e6"/><path d="M60 24l8 14v50q0 6-6 6h-6V24z" fill="#4eb3cc"/><path d="M32 48h36v24H32z" fill="#fff"/><circle cx="50" cy="60" r="8" fill="#d23c2b"/><path d="M38 4h24v8H38z" fill="#d23c2b"/>'],
 ['冰棒','<path d="M45 68h10v26H45z" fill="#d9a766"/><path d="M28 34q0-28 22-28t22 28v36H28z" fill="#ff8c5a"/><path d="M60 8q12 5 12 26v36H60z" fill="#e66b3b"/><path d="M39 26v30M50 24v32" stroke="#ffd0b3" stroke-width="5" stroke-linecap="round"/>'],
 ['皮球','<circle cx="50" cy="52" r="39" fill="#fff" stroke="#17302f" stroke-width="3"/><path d="M50 14a38 38 0 0 1 33 19L50 52z" fill="#d23c2b"/><path d="M83 71a38 38 0 0 1-33 19V52z" fill="#ffcb3d"/><path d="M17 71a38 38 0 0 1 0-38l33 19z" fill="#2f86c9"/><circle cx="50" cy="52" r="7" fill="#17302f"/>'],
 ['鉛筆','<g transform="rotate(35 50 50)"><path d="M40 16h20v54H40z" fill="#ffcb3d"/><path d="M52 16h8v54h-8z" fill="#e0a51a"/><path d="M40 70h20L50 94z" fill="#f2d3a8"/><path d="M46 85h8l-4 9z" fill="#17302f"/><path d="M40 4h20v9H40z" fill="#f08a94"/><path d="M40 12h20v6H40z" fill="#b3bdc3"/></g>'],
 ['麵包','<path d="M12 60q0-34 38-34t38 34v14q0 8-8 8H20q-8 0-8-8z" fill="#d98b3c"/><path d="M12 64h76v10q0 8-8 8H20q-8 0-8-8z" fill="#b56a24"/><path d="M30 36l8 16M47 31l6 18M64 33l5 17" stroke="#ffe0a8" stroke-width="5" stroke-linecap="round"/>'],
 ['小汽車','<path d="M24 46l10-20h30l14 20z" fill="#bfe9f2"/><path d="M8 46h78q8 0 8 10v16H6V54q0-8 2-8z" fill="#d23c2b"/><path d="M6 62h88v10H6z" fill="#a52b1d"/><path d="M48 26v20" stroke="#d23c2b" stroke-width="5"/><g fill="#17302f"><circle cx="27" cy="73" r="12"/><circle cx="73" cy="73" r="12"/></g><g fill="#fff"><circle cx="27" cy="73" r="5"/><circle cx="73" cy="73" r="5"/></g>'],
 ['氣球','<path d="M50 72q-8 12 2 24" fill="none" stroke="#b9c4c2" stroke-width="4"/><ellipse cx="50" cy="38" rx="29" ry="34" fill="#2f86c9"/><path d="M62 7a29 34 0 0 1-6 64q18-30 6-64z" fill="#216aa3"/><path d="M44 78l6-8 6 8z" fill="#2f86c9"/><ellipse cx="38" cy="26" rx="6" ry="9" fill="#b7dcf5"/>'],
 ['蘋果','<path d="M50 28q-34-14-38 18-2 32 24 46 8 2 14-2 6 4 14 2 26-14 24-46-4-32-38-18z" fill="#d23c2b"/><path d="M72 23q16 4 16 23 2 32-24 46 20-32 8-69z" fill="#a52b1d"/><path d="M50 30q0-14 6-22" fill="none" stroke="#7b3f17" stroke-width="6" stroke-linecap="round"/><path d="M56 18q10-14 24-8-8 14-24 8z" fill="#4c9a3f"/>'],
 ['小魚','<path d="M66 50l28-24v48z" fill="#e66b3b"/><ellipse cx="42" cy="50" rx="36" ry="25" fill="#ffcb3d"/><path d="M42 26q14 24 0 48M56 28q12 22 0 44" fill="none" stroke="#e66b3b" stroke-width="6"/><circle cx="22" cy="44" r="5" fill="#17302f"/>'],
 ['香蕉','<path d="M22 12l10-4 4 12q0 40 50 46l2 10Q30 96 22 24z" fill="#ffd84d"/><path d="M22 24q8 72 66 52l0-4Q36 80 28 20z" fill="#dba51c"/><path d="M21 8l10-3 2 10-10 3z" fill="#7b3f17"/>'],
 ['雨傘','<path d="M50 46v38q0 10 10 10t10-9" fill="none" stroke="#7b3f17" stroke-width="6" stroke-linecap="round"/><path d="M8 52q2-42 42-42t42 42q-10-9-21 0-10-9-21 0-11-9-21 0-11-9-21 0z" fill="#d23c2b"/><path d="M50 10q-20 14-21 42 10-9 21 0 11-9 21 0Q70 24 50 10z" fill="#ffcb3d"/><path d="M50 4v8" stroke="#7b3f17" stroke-width="5" stroke-linecap="round"/>'],
 ['風箏','<path d="M50 66q-18 10-4 18t-6 14" fill="none" stroke="#e94f64" stroke-width="4" stroke-linecap="round"/><path d="M50 4l28 28-28 38-28-38z" fill="#2f86c9"/><path d="M50 4l28 28H50z" fill="#ffcb3d"/><path d="M50 70V32H22z" fill="#d23c2b"/>'],
 ['蛋糕','<path d="M12 56h76v32q0 6-6 6H18q-6 0-6-6z" fill="#f2c07a"/><path d="M12 72h76v7H12z" fill="#d23c2b"/><path d="M12 60V48q0-10 10-10h56q10 0 10 10v12q-6 9-13 0-6 9-12 0-7 9-13 0-6 9-13 0-6 9-12 0-7 9-13 0z" fill="#ffd9e0"/><path d="M46 18h8v20h-8z" fill="#2f86c9"/><path d="M50 2q8 9 0 14-8-5 0-14z" fill="#ff9d2e"/>'],
 ['小船','<path d="M47 8h5v56h-5z" fill="#7b3f17"/><path d="M54 12q30 18 32 44H54z" fill="#fff" stroke="#b9c4c2" stroke-width="2"/><path d="M45 20q-22 14-26 36h26z" fill="#ffcb3d"/><path d="M8 64h84q-6 26-22 26H30Q14 90 8 64z" fill="#d23c2b"/><path d="M8 64h84l-3 8H11z" fill="#a52b1d"/>'],
 ['皇冠','<path d="M10 28l20 20L50 14l20 34 20-20-8 50H18z" fill="#ffcb3d"/><path d="M50 14l20 34 20-20-8 50H50z" fill="#e0a51a"/><path d="M18 78h64v12H18z" fill="#d23c2b"/><g fill="#2f86c9"><circle cx="10" cy="26" r="6"/><circle cx="50" cy="12" r="7"/><circle cx="90" cy="26" r="6"/></g>'],
 ['火箭','<path d="M40 78h20l-10 20z" fill="#ff9d2e"/><path d="M32 52L16 76l18-2zM68 52l16 24-18-2z" fill="#a52b1d"/><path d="M50 4q22 22 18 60l-5 14H37l-5-14Q28 26 50 4z" fill="#fff"/><path d="M50 4q22 22 18 60l-5 14h-9Q64 40 50 4z" fill="#d5e0de"/><path d="M50 4q10 10 14 22H36Q40 14 50 4z" fill="#d23c2b"/><circle cx="50" cy="44" r="9" fill="#2f86c9" stroke="#17302f" stroke-width="3"/>'],
 ['恐龍','<path d="M58 14h22q12 0 12 12v12H70v14q0 34-34 34Q14 86 4 66q18 8 26-8 8-14 22-14z" fill="#4c9a3f"/><path d="M32 80h12v16H32zM54 78h12v18H54z" fill="#39782f"/><path d="M52 16l-9 6 8 6-10 7 8 6-12 6 4 8-12 2" fill="none" stroke="#ffcb3d" stroke-width="5" stroke-linejoin="round"/><circle cx="76" cy="24" r="4" fill="#17302f"/><path d="M92 32H76" stroke="#17302f" stroke-width="3"/>'],
 ['機器人','<path d="M50 4v14" stroke="#93a0a7" stroke-width="5"/><circle cx="50" cy="7" r="6" fill="#d23c2b"/><path d="M12 56h12v26H12zM76 56h12v26H76z" fill="#93a0a7"/><rect x="24" y="16" width="52" height="34" rx="9" fill="#79d3e6"/><rect x="24" y="53" width="52" height="34" rx="6" fill="#2f86c9"/><path d="M32 87h12v10H32zM56 87h12v10H56z" fill="#93a0a7"/><circle cx="39" cy="31" r="6" fill="#17302f"/><circle cx="61" cy="31" r="6" fill="#17302f"/><path d="M40 43h20" stroke="#17302f" stroke-width="4"/><circle cx="50" cy="69" r="8" fill="#ffcb3d"/>'],
 ['小雞','<path d="M38 84v12M62 84v12" stroke="#e66b3b" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="54" r="35" fill="#ffd84d"/><path d="M64 22a35 35 0 0 1-4 66q24-30 4-66z" fill="#e9b52a"/><path d="M42 20q0-12 8-14 8 4 6 14" fill="#ffd84d"/><circle cx="37" cy="46" r="5" fill="#17302f"/><circle cx="63" cy="46" r="5" fill="#17302f"/><path d="M42 54h16l-8 11z" fill="#e66b3b"/>'],
 ['星球','<circle cx="50" cy="50" r="29" fill="#e66b3b"/><path d="M60 23a29 29 0 0 1-18 55q36-12 18-55z" fill="#b94a20"/><path d="M24 40q20 8 40-6M23 56q24 8 46-8" fill="none" stroke="#ffb88a" stroke-width="5"/><path d="M23 60Q2 74 8 78q10 6 48-14 40-22 36-34-2-5-18 1" fill="none" stroke="#ffcb3d" stroke-width="6" stroke-linecap="round"/>'],
 ['火車','<path d="M46 18h44v50H46z" fill="#2f86c9"/><path d="M56 28h24v20H56z" fill="#bfe9f2"/><path d="M42 12h52v8H42z" fill="#a52b1d"/><path d="M8 42h40v30H8z" fill="#d23c2b"/><path d="M16 22h14v20H16z" fill="#17302f"/><path d="M12 16h22v8H12z" fill="#ffcb3d"/><path d="M4 68h90v8H4z" fill="#17302f"/><g fill="#ffcb3d" stroke="#17302f" stroke-width="5"><circle cx="22" cy="82" r="10"/><circle cx="46" cy="82" r="10"/><circle cx="76" cy="80" r="13"/></g>'],
 ['獎盃','<path d="M26 18H10q0 28 22 30M74 18h16q0 28-22 30" fill="none" stroke="#e0a51a" stroke-width="7"/><path d="M24 8h52q2 48-20 54v14H44V62Q22 56 24 8z" fill="#ffcb3d"/><path d="M62 8h14q2 48-20 54v14h-6V62q16-12 12-54z" fill="#e0a51a"/><path d="M30 76h40v16H30z" fill="#7b3f17"/><path d="M50 18l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff"/>']];
const ICO={say:'<path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',ok:'<path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>',no:'<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/>',go:'<path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>',home:'<path d="M2 12L12 3l10 9h-3v9h-5v-6h-4v6H5v-9z" fill="currentColor"/>',again:'<path d="M19 12a7 7 0 1 1-2-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M20 2v7h-7z" fill="currentColor"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const item=i=>`<svg viewBox="0 0 100 100" role="img" aria-label="${ITEM[i][0]}">${ITEM[i][1]}</svg>`;
const catG=mood=>`<path d="M22 138q-4-52 48-52t48 52z" fill="#d23c2b"/><path d="M96 92q24 12 22 46H98z" fill="#a52b1d"/><path d="M48 96h44v42H48z" fill="#fff"/><path d="M60 108h20v14H60z" fill="#ffcb3d"/>
<path d="M22 44L24 6l28 18zM118 44L116 6 88 24z" fill="#e08a35"/><path d="M29 30l1-14 12 9zM111 30l-1-14-12 9z" fill="#ffc7b5"/>
<ellipse cx="70" cy="58" rx="52" ry="42" fill="#f3a24a"/><path d="M104 27q18 14 18 31 0 34-38 41 26-22 20-72z" fill="#dd8430"/><ellipse cx="70" cy="74" rx="26" ry="19" fill="#fff2df"/>
<path d="M70 17v15M57 19l3 12M83 19l-3 12" stroke="#b5601a" stroke-width="5" stroke-linecap="round"/>
${mood==='happy'?'<path d="M40 56q8-11 16 0M84 56q8-11 16 0" fill="none" stroke="#2b2320" stroke-width="5" stroke-linecap="round"/>':'<ellipse cx="48" cy="54" rx="6" ry="8" fill="#2b2320"/><ellipse cx="92" cy="54" rx="6" ry="8" fill="#2b2320"/><circle cx="50" cy="51" r="2.500" fill="#fff"/><circle cx="94" cy="51" r="2.500" fill="#fff"/>'}
<path d="M65 66h10l-5 6z" fill="#b5483a"/>${mood==='oops'?'<circle cx="70" cy="81" r="5" fill="#7c2a20"/>':'<path d="M58 75q6 8 12 0 6 8 12 0" fill="none" stroke="#7c2a20" stroke-width="4" stroke-linecap="round"/>'}
<path d="M24 66l-16-4M24 74l-16 3M116 66l16-4M116 74l16 3" stroke="#fff2df" stroke-width="3" stroke-linecap="round"/>`;
const cat=mood=>`<svg viewBox="0 0 140 138" role="img" aria-label="貓咪老闆">${catG(mood)}</svg>`;
const put=(i,x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100">${ITEM[i][1]}</svg>`;
const coin=(x,y,r,v,a,b)=>`<circle cx="${x}" cy="${y+3}" r="${r}" fill="#5d2b12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${x}" cy="${y}" r="${r-4}" fill="${a}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" fill="#2b2320">${v}</text>`;
const scene=()=>`<svg id="scene" viewBox="0 0 720 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="貓咪老闆站在柑仔店櫃台後面，架上擺滿零食和玩具">
<path d="M-900 0h2520v400H-900z" fill="#f4b942"/><path d="M-900 90h2520v60H-900z" fill="#e2a22e"/>
<g fill="#9c5726"><path d="M-900 206h1120v12H-900zM500 206h1120v12H500z"/></g><g fill="#7b3f17"><path d="M-900 218h1120v6H-900zM500 218h1120v6H500z"/></g>
${[-280,-190,-100,-10,60,140,510,590,670,750,840,930].map((x,k)=>put(k%7,x,136,72)).join('')}
<svg x="245" y="92" width="230" height="227" viewBox="0 0 140 138">${catG('happy')}</svg>
<path d="M-900 300h2520v100H-900z" fill="#b5652c"/><path d="M-900 300h2520v16H-900z" fill="#dc8d49"/><path d="M-900 316h2520v7H-900z" fill="#834116"/>
<rect x="196" y="262" width="86" height="40" rx="5" fill="#e0726f"/><rect x="201" y="267" width="76" height="30" rx="3" fill="#f6bdb5"/><text x="239" y="290" text-anchor="middle" font-size="22" fill="#2b2320">100</text>
${coin(462,276,25,50,'#ffe07a','#c8931b')}${coin(510,279,22,10,'#eef1f2','#93a0a7')}${coin(552,281,20,5,'#eef1f2','#93a0a7')}${coin(590,283,18,1,'#eeb184','#a85f31')}
${Array.from({length:42},(_,k)=>{const x=-900+k*60,c=k%2?'#fff':'#d23c2b',d=k%2?'#dfe9e8':'#a52b1d';return`<path d="M${x} 0h60v62a30 26 0 0 1-60 0z" fill="${c}"/><path d="M${x} 52h60v10a30 26 0 0 1-60 0z" fill="${d}"/>`}).join('')}
</svg>`;

/* 關卡 */
const LV=[
 {k:'count',n:'數數有多少',d:'把錢加起來'},{k:'up',n:'小錢換大錢',d:'5個1元換1個5元'},{k:'down',n:'大錢換小錢',d:'100元能換幾個50元'},
 {k:'pay',n:'剛剛好付錢',d:'拿出正確的錢'},{k:'swap',n:'換錢高手',d:'換成指定的個數'},{k:'change',n:'小老闆找錢',d:'客人給太多，要找多少'},
 {k:'final',n:'總測驗',d:'10 題，每題只能答一次'},
 {k:'find',n:'認識錢幣',d:'找出老闆說的錢'},{k:'ones',n:'數 1 元',d:'一個一個數，最多到 10'},{k:'five',n:'5 個換 1 個',d:'5 個 1 元換 1 個 5 元'},
 {k:'more',n:'哪個錢多'},{k:'plus5',n:'從 5 開始數'},{k:'tens',n:'10、20、30'},{k:'ten',n:'換 10 元'},{k:'enough',n:'夠不夠買'},{k:'mix',n:'大挑戰'},
 {k:'join',n:'兩盤合起來'},{k:'mixc',n:'大錢先數'},{k:'pay2',n:'自己配錢'},{k:'big',n:'換 50 和 100'},{k:'part',n:'大錢拆開'},{k:'chg1',n:'數上去找錢'},{k:'mquiz',n:'中階挑戰'}];
const PIC=()=>[[5],[1,1,1],[1,1,1,1,1]].map(a=>a.map(v=>m(v,a.length>1?.72:1.2)).join('')).concat([m(5)+m(10),m(5,.95)+m(1,.8)+m(1,.8),rep(10,3).map(v=>m(v,.75)).join(''),m(5,.62)+m(5,.62)+ic('go')+m(10,.62),item(3)+ic('ok')+ic('no'),item(15),
 m(1,.7)+m(1,.7)+'<b>+</b>'+m(1,.7),m(10,.9)+m(1,.75)+m(1,.75),item(0)+m(10,.7)+m(1,.7),m(50,.85)+m(100,.6),m(10,.8)+ic('go')+m(5,.65)+m(5,.65),m(10,.8)+ic('go')+item(3),item(22)]);
const cum=(a,b=0)=>a.map(v=>b+=v);
const kid=()=>S.lv>6;
const PAIR=[[1,5,5],[5,2,10],[1,10,10],[10,5,50],[50,2,100],[10,10,100],[5,10,50]];
const SWAP=[[10,2,[5,5]],[10,6,[5,1,1,1,1,1]],[50,5,rep(10,5)],[50,6,[10,10,10,10,5,5]],[50,7,[10,10,10,5,5,5,5]],[100,2,[50,50]],[100,6,[50,10,10,10,10,10]],[100,7,[50,10,10,10,10,5,5]]];
const near=(a,x)=>shuf([a,...shuf([...new Set(x)].filter(v=>v>0&&v!==a)).slice(0,3)]);
const pairs=()=>{const p=shuf(PAIR);return p.slice(0,5)};
const G={
 count(i){const T=[[1,5,10],[1,5,10],[1,5,10,50],MON,MON][i],k=[2,R(2,3),3,3,4][i],P=shuf(T).slice(0,k).sort((a,b)=>a-b);const c=P.flatMap(v=>rep(v,v===100?1:R(1,v===50?2:3))).reverse(),a=sum(c);
  return{t:'pick',show:c,say:'這裡一共是多少元？',opts:near(a,[c.length,a+1,a-1,a+5,a-5,a+10]),ans:a,u:'元',why:'從最大的錢開始加：'+c.join(' + ')+' = '+a+'元',demo:c}},
 up(i,p){const[v,n,b]=p;return{t:'pick',show:rep(v,n),say:`${n}${unit(v)}${v}元，可以換成哪一個？`,opts:near(b,MON.slice(1)).sort((x,y)=>x-y),ans:b,coin:1,why:`${n}${unit(v)}${v}元加起來是${b}元，所以換1${unit(b)}${b}元`,demo:rep(v,n)}},
 down(i,p){const[v,n,b]=p;return{t:'pick',show:[b],say:`1${unit(b)}${b}元，可以換幾${unit(v)}${v}元？`,opts:near(n,[1,2,4,5,10,20]).sort((x,y)=>x-y),ans:n,u:unit(v),why:`${n}${unit(v)}${v}元，加起來剛好是${b}元`,demo:rep(v,n)}},
 pay(i){const p=R(...[[3,9],[11,19],[21,49],[51,79],[81,135]][i]),g=R(0,6);return{t:'tray',g,price:p,say:`${ITEM[g][0]}賣${p}元，請拿出剛剛好的錢。`,target:p,sumOn:1,demo:few(p),why:`${few(p).join(' + ')} = ${p}元`}},
 swap(i,p,x){const[b,n,d]=x;return{t:'tray',show:[b],say:`請把${b}元換成剛好${n}個錢幣。`,target:b,n,sumOn:1,demo:d,why:`${d.join(' + ')} = ${b}元，一共${n}個`}},
 change(i){const[P,a,b]=[[10,1,9],R(0,1)?[20,11,19]:[50,11,39],[50,20,45],[100,55,95],[100,21,79]][i],p=R(a,b),g=R(0,6),c=P-p;return{t:'tray',g,price:p,paid:P,say:`${ITEM[g][0]}賣${p}元，客人給你${P}元。要找客人多少錢？`,target:c,demo:few(c),why:`${P} − ${p} = ${c}元`}}
};
const dist=(a,b,n)=>shuf(Array.from({length:b-a+1},(_,i)=>a+i)).slice(0,n),asc=a=>a.sort((x,y)=>x-y),one=a=>a[R(0,a.length-1)],uniq=(f,n)=>{const o=[],k=new Set;for(let t=0;o.length<n&&t<300;t++){const x=f(),j=JSON.stringify(x);if(!k.has(j)){k.add(j);o.push(x)}}return o};
const KG={
 find(){return shuf(MON).map((v,i)=>({t:'pick',coin:1,say:`哪一${unit(v)}是${v}元？`,opts:near(v,MON).slice(0,9).filter((o,j,a)=>i>2||o===v||a.filter(x=>x!==v).indexOf(o)<2),ans:v,why:`這${unit(v)}就是${v}元`,demo:[v]}))},
 ones(){return asc(dist(1,10,5)).map(n=>{const g=R(0,15);return{t:'tray',g,price:n,bank:[1],target:n,sumOn:1,say:`${ITEM[g][0]}賣${n}元，請放${n}個1元。`,why:`數到${n}，就是${n}元`,demo:rep(1,n)}})},
 five(){const T=t=>({t:'tray',show:[5],bank:[1],target:5,sumOn:1,say:t,why:'5個1元，換到1個5元',demo:rep(1,5)}),Q=()=>({t:'pick',grp:1,show:[5],say:'哪一盤可以換5元？數數看。',opts:shuf([5,...shuf([2,3,4,6,7]).slice(0,R(1,2))]),ans:5,why:'這一盤有5個1元，可以換1個5元',demo:rep(1,5)});
  return shuf([T('老闆有1個5元。放5個1元，跟他換！'),Q(),{t:'pick',coin:1,show:rep(1,5),say:'5個1元，可以換哪一個？',opts:shuf([1,5,10]),ans:5,why:'5個1元，換1個5元',demo:rep(1,5)},Q(),T('要放幾個1元，才能換5元？自己數數看。')])},
 more(){const P=()=>{const t=R(0,3);if(!t){const[a,b]=asc(shuf(MON).slice(0,2));return[[a],[b]]}if(t===1){const a=R(1,4);return[rep(1,a),rep(1,a+R(1,3))]}return t===2?[rep(1,R(2,4)),[5]]:[rep(1,R(3,7)),[10]]};return uniq(P,5).map(([x,y],i)=>{const z=shuf([x,y]),w=z.indexOf(y);
  return{t:'pick',sets:z,say:x.length>1||y.length>1?'哪一盤的錢比較多？':'哪一個錢比較多？',opts:[0,1],ans:w,tips:{[1-w]:`這邊只有${sum(x)}元。另外一邊有${sum(y)}元，比較多。`},why:`${sum(y)}元比${sum(x)}元多`+(x.length>y.length?'。不是看有幾個，要看上面的數字':''),demo:y}})},
 plus5(){return shuf([6,7,8,9,10]).map(n=>{const g=R(0,15),c=[6,7,8,9,10].slice(0,n-5);return{t:'tray',g,price:n,pre:[5],bank:[1,5],target:n,sumOn:1,say:`${ITEM[g][0]}賣${n}元。盤子裡有5元了，再放1元，從5數到${n}。`,why:`5、${c.join('、')}，就是${n}元`,demo:[5,...rep(1,n-5)]}})},
 tens(){return shuf([2,3,4,5,6]).map((n,i)=>{const g=R(0,15);return{t:'tray',g,price:n*10,bank:[10],target:n*10,sumOn:1,say:`${ITEM[g][0]}賣${n*10}元。請放10元，10、20，數到${n*10}。`.replace('10、20，數到20','10、20'),why:`${rep(0,n).map((_,j)=>j*10+10).join('、')}，就是${n*10}元`,demo:rep(10,n)}})},
 ten(){const T={t:'tray',show:[10],target:10,sumOn:1};const F={...T,bank:[5],demo:[5,5],why:'2個5元，換到1個10元'},z=shuf([[5,5],...shuf([[5],[1,1,1],[5,1,1],rep(1,6),[5,1]]).slice(0,2)]),w=z.findIndex(a=>sum(a)===10);
  return shuf([{...F,say:'老闆有1個10元。放2個5元，跟他換！'},{t:'pick',coin:1,show:[5,5],say:'2個5元，可以換哪一個？',opts:shuf([1,10,50]),ans:10,tips:{1:'那是1元，太少了。找找看10元。',50:'那是50元，太多了。找找看10元。'},why:'2個5元，換1個10元',demo:[5,5]},
  {...T,bank:[1],demo:rep(1,10),say:'這次用1元換。放10個1元，換1個10元！',why:'10個1元，換到1個10元'},{t:'pick',show:[10],sets:z,opts:[0,1,2],ans:w,say:'哪一盤可以換10元？',tips:Object.fromEntries(z.map((a,i)=>[i,`這一盤只有${sum(a)}元，還不夠。`])),why:'2個5元，可以換1個10元',demo:[5,5]},{...F,say:'要放幾個5元，才能換10元？自己想想看。'}])},
 enough(){return uniq(()=>{const t=R(0,2),c=t===0?rep(1,R(2,6)):t===1?[5]:[10],s=sum(c);return[R(0,1)?R(Math.max(1,s-3),s):R(s+1,s+4),c]},5).map(([p,c])=>{const s=sum(c),y=s>=p?1:0,g=R(0,15),w=s===p?`剛剛好${p}元，夠買`:y?`你有${s}元，比${p}元多，夠買`:`你只有${s}元，還不到${p}元，不夠買`;
  return{t:'pick',yn:1,g,price:p,show:c,say:`${ITEM[g][0]}賣${p}元。你有${c.length}個${c[0]}元，夠不夠買？夠，按勾勾。不夠，按叉叉。`,opts:[1,0],ans:y,tips:{[1-y]:w+'。'},why:w,demo:c}})},
 join(){return uniq(()=>[R(1,5),R(1,4)],5).sort((x,y)=>sum(x)-sum(y)).map(([a,b])=>{const n=a+b;return{t:'pick',tap:1,two:[rep(1,a),rep(1,b)],u:'元',say:`這邊有${a}元，那邊有${b}元。合起來是多少元？`,opts:near(n,[n+1,n-1,n+2,a,b]).sort((x,y)=>x-y),ans:n,tip:'點錢幣，兩邊都要數到。',tip2:`這邊有${a}元了，從${a}再往上數${b}個。`,why:`${a}元加${b}元，是${n}元`,demo:rep(1,n)}})},
 mixc(){return uniq(()=>[...one([[10],[5],[10,5],[5,5],[10,10],[10,10,5],[10,5,5]]),...rep(1,R(1,4))],5).sort((x,y)=>sum(x)-sum(y)).map(c=>{const n=sum(c);return{t:'pick',tap:1,quiet:1,show:c,u:'元',say:'這裡一共是多少元？從最大的錢開始，自己數數看。',opts:near(n,[c.length,n+1,n-1,n+5]).sort((x,y)=>x-y),ans:n,tip:`從${c[0]}元開始，再加旁邊的錢。數過的點一下，做記號。`,tip2:`跟我一起數：${cum(c).slice(0,-1).join('、')}，再來呢？`,why:`${cum(c).join('、')}，一共${n}元`,demo:c}})},
 pay2(){return asc(dist(6,29,5)).map(p=>{const d=few(p),g=R(0,15);return{t:'tray',g,price:p,bank:[1,5,10],target:p,sumOn:1,say:`${ITEM[g][0]}賣${p}元。請你配出${p}元。`,tip2:`先放${d[0]}元，再慢慢加到${p}元。可以照著下面放。`,why:`${cum(d).join('、')}，就是${p}元`,demo:d}})},
 big(){const z=shuf([rep(10,5),...shuf([rep(10,3),rep(10,4),rep(5,5),[10,10,5]]).slice(0,2)]);return shuf([
  {t:'pick',tap:1,coin:1,show:rep(10,5),say:'5個10元，可以換哪一個？點錢幣，跟著數。',opts:[10,50,100],ans:50,tip:'點每一個10元：10、20，繼續數。',why:'10、20、30、40、50。5個10元，換1個50元',demo:rep(10,5)},
  {t:'tray',show:[50],bank:[10],target:50,sumOn:1,say:'老闆有1個50元。放10元，數到50，跟他換！',tip2:'要放5個10元。',why:'5個10元，換到1個50元',demo:rep(10,5)},
  {t:'pick',sets:z,opts:[0,1,2],ans:z.findIndex(a=>sum(a)===50),say:'哪一盤可以換1個50元？',tips:Object.fromEntries(z.map((a,i)=>[i,`這一盤只有${sum(a)}元，還不到50元。`])),why:'5個10元，可以換1個50元',demo:rep(10,5)},
  {t:'pick',tap:1,coin:1,show:[50,50],say:'2個50元，可以換哪一個？',opts:[10,50,100],ans:100,tip:'點一點，50，再加50，是多少？',why:'50、100。2個50元，換1張100元',demo:[50,50]},
  {t:'tray',show:[100],bank:[10,50],target:100,sumOn:1,say:'老闆有1張100元。你想放什麼錢，跟他換？',tip2:'放2個50元就可以了。',why:'加起來是100元，換到1張100元',demo:[50,50]}])},
 part(){return shuf([[10,2,[5,5]],[5,5,rep(1,5)],[50,5,rep(10,5)],[100,2,[50,50]],[10,6,[5,1,1,1,1,1]],[10,10,rep(1,10)],[50,10,rep(5,10)],[100,10,rep(10,10)],[50,6,[10,10,10,10,5,5]],[100,6,[50,10,10,10,10,10]]]).slice(0,5).map(([b,n,d])=>{const g=[...new Set(d)].map(v=>`${d.filter(x=>x===v).length}個${v}元`);return{t:'tray',show:[b],bank:MON.filter(v=>v<b),target:b,n,sumOn:1,say:`把${b}元拆成${n}個錢，加起來還是${b}元。`,tip2:g.length>1?`先放${g.join('，再放')}。`:`用${g[0]}試試看。`,why:`${cum(d).join('、')}。${n}個錢，還是${b}元`,demo:d}})},
 chg1(){return uniq(()=>{const P=one([5,10,10,10,20]);return[P,R(P===20?15:P-5||1,P-1)]},5).sort((x,y)=>x[0]-y[0]).map(([P,p])=>{const g=R(0,15),c=P-p;return{t:'tray',g,price:p,paid:P,base:p,bank:[1],target:c,say:`${ITEM[g][0]}賣${p}元，客人給你${P}元。從${p}往上數，數到${P}，就是要找的錢。`,tip2:`從${p}往上數：${cum(rep(1,c),p).join('、')}。`,why:`從${p}數到${P}，放了${c}元，所以找客人${c}元`,demo:rep(1,c)}})},
 mquiz(){return shuf(['join','mixc','mixc','pay2','big','part','chg1','pay2']).map(k=>({...one(KG[k]()),k}))},
 mix(){return shuf(['find','ones','five','more','plus5','tens','ten','enough']).map(k=>({...one(KG[k]()),k}))}
};
/* 答案是多少元、幾個的選擇題，可以改成手寫 */
const wr=q=>{if(q.t!=='pick'||!q.u||q.coin||q.sets||q.yn||q.grp||q.ans>99)return null;return{...q,t:'write',n:q.ans,boxes:q.opts.some(o=>o>9)?2:1,say:q.say+'寫寫看。'}};
const make=l=>PAD.mix(make0(l),l===6||l===22?3:2,wr);
const make0=l=>{
 if(l>6)return KG[LV[l].k]().map(q=>({k:LV[l].k,...q}));
 if(l<6){const p=pairs(),s=shuf(SWAP).slice(0,5).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return[0,1,2,3,4].map(i=>({...G[LV[l].k](i,p[i],s[i]),k:LV[l].k}))}
 const p=pairs(),s=shuf(SWAP);
 return shuf(['count','up','down','pay','swap','count','down','pay','change','change'].map((k,j)=>({...G[k](j<5?R(1,2):R(3,4),p[j%5],s[j%8]),k,sumOn:0})))};

/* 狀態 */
let KEY='kam-a-tiam-v1',P;/* 有角色時，mount 會給該角色自己的 KEY */
const load=()=>{P={stars:{},pts:0,best:0,stat:{},all:false,mute:false,kid:true};try{P={...P,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}if(P.mode==null)P.mode=P.kid?0:2};load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const RNG=[[7,16],[16,23],[0,7]],MODE=['幼兒模式','中階模式','闖關模式'],mid=()=>S.lv>15;
let S={v:'home'},fresh=-1,wipe=false;
const open=l=>l>6||P.all||l===0||(P.stars[l-1]||0)>0;
const title=()=>P.pts>=450?'換錢大王':P.pts>=250?'小店長':P.pts>=100?'小店員':'小學徒';
let ac;const beep=(...f)=>{if(P.mute)return;try{ac=ac||new AudioContext();ac.resume();f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}};
const tts='speechSynthesis'in self;
let U;const speak=t=>{try{speechSynthesis.cancel();const u=U=new SpeechSynthesisUtterance(t.replace(/ − /g,'減').replace(/ \+ /g,'加').replace(/ = /g,'，等於').replace(/\+(\d+) 分/g,'加$1分').replace(/−/g,'減').replace(/(^|[^0-9])2(?=[個元張])/g,'$1兩')),v=speechSynthesis.getVoices().filter(x=>/^zh[-_]TW/i.test(x.lang))[0];if(v)u.voice=v;u.lang='zh-TW';u.rate=.85;speechSynthesis.speak(u)}catch(e){}};

const tell=t=>{if(!P.mute&&tts)speak(t)};
const all=q=>q.two?q.two.flat():q.show,coins=(a,o)=>a.map((v,i)=>m(v,1,'cnt:'+(i+o),S.cnt.includes(i+o)?'on':'')).join('');
/* 畫面 */
const V={
home(){return scene()+`<main>${onHome?'<button class="btn alt" data-a="street" style="margin-bottom:14px">'+ic("home")+'回數學街</button>':''}<div class="intro"><div><h1>換錢柑仔店</h1><p>幫貓咪老闆數錢、換錢、找錢</p></div><div class="score">${title()}<br><b>${P.pts}</b> 分</div></div>
<div class="mode">${MODE.map((n,i)=>`<button data-a="mode:${i}" aria-pressed="${P.mode===i}">${n.slice(0,2)}</button>`).join('')}</div>
${P.mode<2?[[['入門',7,10],['再進一步',10,16]],[['學加法',16,19],['換錢和找錢',19,23]]][P.mode].map(([h,a,b])=>`<h2>${h}</h2><div class="tiles">${LV.slice(a,b).map((l,j)=>`<button data-a="start:${a+j}"><span class="pic">${PIC()[a+j-7]}</span>${l.n}${P.stars[a+j]?`<svg class="got" viewBox="0 0 100 100" role="img" aria-label="已完成">${ITEM[a+j][1]}</svg>`:''}</button>`).join('')}</div>`).join(''):''}
<div id="levels">${LV.map((l,i)=>P.mode<2||i>6?'':`<button class="lv ${i===6?'final':''}" data-a="start:${i}" ${open(i)?'':'disabled'}><i>${i===6?'考':i+1}</i><span><b>${l.n}</b><span class="dim">${open(i)?l.d:'先過前一關'}${i===6&&P.best?`，最高 ${P.best} 分`:''}</span></span>${open(i)?stars(P.stars[i]||0):'未開放'}</button>`).join('')}</div>
<div class="desk"><div><h2>自由換錢桌</h2><p>隨便換，看看總數會不會變</p></div><button class="btn alt" data-a="desk:${[10,50,100][P.mode]}">去換錢</button></div>
<h2>我的貼紙</h2><p>${P.mode<2?'整關都沒有答錯，就送一張。點貼紙聽名字':'拿到 3 顆星，就送一張貼紙'}</p><div class="stick">${ITEM.map((t,i)=>(i<RNG[P.mode][0]||i>=RNG[P.mode][1])&&P.stars[i]!==3?'':`<button data-a="stick:${i}" class="${P.stars[i]===3?'':'no'}">${item(i)}${P.stars[i]===3?`<em>${(P.cnt||{})[i]||1} 張</em>`:''}</button>`).join('')}</div>
<details id="adult"><summary>給大人看：學習狀況與設定</summary><div><p>第一次就答對的比例</p>${LV.slice(RNG[P.mode][0],RNG[P.mode][1]-1).map(l=>{const[a,b]=P.stat[l.k]||[0,0];return`<div class="bar"><span>${l.n}</span><span><u style="width:${b?a/b*100:0}%"></u></span><span>${b?a+' / '+b+' 題':'還沒玩'}</span></div>`}).join('')}
<div class="row" style="margin-top:14px">${P.mode<2?'':`<button class="btn plain" data-a="all">${P.all?'恢復依序闖關':'開放全部關卡'}</button>`}<button class="btn plain" data-a="mute">聲音：${P.mute?'關':'開'}</button>${tts?'<button class="btn plain" data-a="test">試聽語音</button>':'<span>這台裝置不支援語音</span>'}<button class="btn plain" data-a="wipe">${wipe?'確定清除？再按一次':'清除紀錄'}</button></div></div></details></main>`},
play(){const q=S.q[S.i],done=S.fb&&S.fb.done,F=S.lv===6;
 let b='';
 if(q.g!=null)b+=`<div class="goods">${item(q.g)}<span class="tag">${q.price}元</span>${q.paid?`<span>客人給</span>${few(q.paid).map(v=>m(v,q.paid===20?.7:.85)).join('')}`:''}</div>`;
 if(q.show)b+=`<div class="pile" style="margin-bottom:12px">${q.tap?coins(q.show,0):pile(q.show)}</div>`;
 if(q.t==='pick'||q.t==='write')b+=`${q.two?`<div class="two"><div class="pile">${coins(q.two[0],0)}</div>+<div class="pile">${coins(q.two[1],q.two[0].length)}</div></div>`:''}${q.tap?`<p class="heard">${q.quiet?'數過的點一下，做記號':S.cnt.length?`數到 ${sum(S.cnt.map(i=>all(q)[i]))} 元`:'點錢幣，跟著數'}</p>`:''}${q.t==='write'?'<div id="pad"></div>':`<div class="opts">${q.opts.map(o=>`<button data-a="pick:${o}" ${done||S.bad.includes(o)?'disabled':''} class="${done&&o===q.ans?'good':S.bad.includes(o)?'bad':''}">${q.yn?`<span aria-label="${o?'夠':'不夠'}" style="color:${o?'#1c8a4e':'#d23c2b'}">${ic(o?'ok':'no')}</span>`:q.sets?`<span class="pile">${pile(q.sets[o],q.sets[o].length>1?.85:1)}</span>`:q.coin?m(o,kid()&&o<100?1.25:1):q.grp?`<span class="pile">${pile(rep(1,o),.85)}</span>`:o+' '+q.u}</button>`).join('')}</div>`}`;
 else b+=`<div class="tray">${S.tray.map((v,i)=>m(v,scale(S.tray.length),done?'':'take:'+i,i===fresh?'new':'')).join('')||'<span class="dim">點下面的錢，放進盤子</span>'}</div>
 <div class="sum"><span>${q.base?`從 ${q.base} 元數到 <b>${q.base+sum(S.tray)}元</b>`:`${S.tray.length} 個${q.sumOn||done?`，共 <b>${sum(S.tray)}元</b>`:'，自己加加看'}`}</span><button class="btn plain" data-a="clear" ${done||!S.tray.length?'disabled':''}>清空</button></div>
 ${done?'':`<div class="bank">${(q.bank||MON).map(v=>m(v,q.bank?(q.bank.length<3?1.5:1.15):1,'add:'+v)).join('')}</div><p class="dim" style="text-align:center">放錯了？點盤子裡的錢拿回來</p><div style="text-align:center;margin-top:12px"><button class="btn" data-a="check" ${S.tray.length?'':'disabled'}>${ic('ok')}我好了</button></div>`}`;
 return`<main class="${kid()?'kid':''}"><div class="top"><button aria-label="離開" class="btn plain" data-a="home">${ic('home')}</button><div class="dots" role="img" aria-label="第 ${S.i+1} 題，共 ${S.q.length} 題">${S.q.map((_,i)=>`<i class="${S.ok[i]===1?'y':S.ok[i]===0?'n':i===S.i?'c':''}"></i>`).join('')}</div><b>${S.pts} 分</b></div>
 <div class="ask"><button class="catb" data-a="say" aria-label="再聽一次題目">${cat(S.fb?(S.fb.good?'happy':'oops'):'')}</button><div class="bub"><h2>${q.say}</h2>${tts?'<button class="btn plain" data-a="say">'+ic('say')+'再聽一次'+'</button>':''}</div></div>
 <div class="card">${b}</div>
 ${S.fb?`<div class="fb ${S.fb.good?'':'no'} ${done?'':'hint'}" id="fb"><h2>${S.fb.h}</h2><p>${S.fb.p}</p>${done&&!S.fb.good||S.fb.demo?`<div class="pile">${pile(q.demo,.62)}</div>`:''}${done?`<button class="btn" data-a="next" style="margin-top:10px">${ic('go')}${S.i+1<S.q.length?'下一題':'看成績'}</button>`:''}</div>`:''}</main>`},
end(){const F=S.lv===6,n=S.got,r=S.ok.filter(x=>x).length,miss=[...new Set(S.q.filter((q,i)=>!S.ok[i]).map(q=>LV.find(l=>l.k===q.k).n))];
 return`<main class="${kid()?'kid':''}"><div class="card end">${cat(n?'happy':'')}<h1>${n<3&&(kid()||n)?'再接再厲！':n?(F?'測驗通過！':kid()?'全部完成！':'過關了！'):'差一點點'}</h1>${kid()&&!n?'':stars(n)}<p class="big">${S.pts} 分</p><p>${S.q.length} 題${kid()?`都完成了，第一次就答對 ${S.first} 題`:`答對 ${r} 題`}${n?(n<3?'，過關了':''):kid()?'':`，答對 ${F?6:3} 題就過關`}</p>
 ${n===3?`<div style="margin-top:10px"><svg class="prize" viewBox="0 0 100 100" width="140" style="background:#095c59;border-radius:24px;padding:12px">${ITEM[S.lv][1]}</svg><p>得到「${ITEM[S.lv][0]}」貼紙</p></div>`:`<div style="margin-top:10px"><svg class="prize yet" viewBox="0 0 100 100" width="140" style="border-radius:24px;padding:12px">${ITEM[S.lv][1]}</svg><p>全部都答對，就能拿到這張貼紙</p></div>`}
 ${F&&miss.length?`<p style="margin-top:10px">可以再練習：${miss.join('、')}</p>`:''}
 <div class="row">${(n||kid())&&![6,15,22].includes(S.lv)?`<button class="btn" data-a="start:${S.lv+1}">${ic('go')}下一關</button>`:''}<button class="btn alt" ${n<3?'style="order:-1"':''} data-a="start:${S.lv}">${ic('again')}再玩一次</button><button class="btn plain" data-a="home">${ic('home')}回店裡</button></div></div></main>`},
desk(){const D=S.d,c=v=>D.filter(x=>x===v).length,sp={5:[[1,5]],10:[[5,2],[1,10]],50:[[10,5],[5,10]],100:[[50,2],[10,10]]},v=S.sel==null?0:D[S.sel];
 const up=[[1,5,5],[5,2,10],[10,5,50],[50,2,100]].filter(([a,n])=>c(a)>=n);
 return`<main><div class="top"><button class="btn plain" data-a="home">回店裡</button><h2>自由換錢桌</h2></div>
 <div class="card"><p class="total">總共 ${sum(D)}元</p><div class="tray">${D.map((x,i)=>m(x,scale(D.length)*(x===100?1.15:1),'sel:'+i,i===S.sel?'on':'')).join('')}</div>
 <p style="margin:14px 0 8px">${v?(v===1?'1元是最小的，不能再換小了。':`把這${unit(v)}${v}元換成：`):'點一個錢，把它換小'}</p><div class="row">${(sp[v]||[]).map(([a,n])=>`<button class="btn" data-a="split:${a}:${n}" aria-label="${n}個${a}元">${pile(rep(a,n),.55)}</button>`).join('')}</div>
 ${up.length?`<p style="margin:16px 0 8px">或是把小錢換大：</p><div class="row">${up.map(([a,n,b])=>`<button class="btn alt" data-a="merge:${a}:${n}:${b}" aria-label="${n}個${a}元換${b}元">${pile(rep(a,n),.55)+ic('go')+m(b,.7)}</button>`).join('')}</div>`:''}
 ${S.moved?`<p style="margin-top:16px">現在有 ${D.length} 個，樣子變了，但還是 ${sum(D)}元！</p>`:''}</div>
 <div class="row" style="margin-top:16px"><span>重新開始：</span>${[[5,10],[10,50],[10,50,100]][P.mode].map(x=>`<button class="btn plain" data-a="desk:${x}">${x}元</button>`).join('')}</div></main>`}
};
let app=null,onHome=null;
const draw=()=>{const a=document.activeElement?.dataset?.a,o=document.getElementById('adult')?.open;app.innerHTML=V[S.v]();const d=document.getElementById('adult');if(d&&o)d.open=true;if(a){const e=app.querySelector(`[data-a="${a}"]:not(:disabled)`);e&&e.focus({preventScroll:true})}fresh=-1;
 const el=app.querySelector('#pad');if(el){const q=S.q[S.i];PAD.mount(el,S.w??={},q,{done:!!S.fb?.done,guide:S.tries>2,answer:n=>A.pick(n),talk:tell,beep})}};
const go=()=>{draw();scrollTo(0,0)};

const judge=(good,tip,bonus)=>{const q=S.q[S.i],F=S.lv===6;S.tries++;
 if(S.tries===1){const s=P.stat[q.k]||[0,0];P.stat[q.k]=[s[0]+(good?1:0),s[1]+1]}
 if(kid()){const h2=mid()&&!good&&S.tries>1;if(h2&&q.tip2)tip=q.tip2;if(good){S.ok[S.i]=1;S.pts+=10;if(S.tries===1)S.first++;S.fb={good:1,done:1,h:'答對了！'+['好棒！','真厲害！','太好了！'][R(0,2)],p:q.why+'。'};beep(660,880,1100)}else{S.fb={good:0,done:0,h:'再試試看',p:tip,demo:h2&&q.t==='tray'};if(q.t==='write'&&S.tries>2)S.fb.p=`答案是${q.ans}，跟著虛線寫一次。`;beep(440)}
  save();draw();document.getElementById('fb')?.scrollIntoView({block:'nearest'});return tell(S.fb.h+(good?'':'！')+S.fb.p)}
 if(good){let p=S.tries===1?10:5,x='';S.ok[S.i]=1;if(S.tries===1){S.first++;S.streak++}else S.streak=0;
  if(!F&&S.streak>=3){p+=2;x+=`連對 ${S.streak} 題，多 2 分。`}if(!F&&bonus){p+=3;x+='用最少的錢幣，多 3 分。'}
  S.pts+=p;S.fb={good:1,done:1,h:`答對了！+${p} 分`,p:q.why+'。'+x+(q.t==='tray'&&!q.n&&!bonus?`其實最少用 ${q.demo.length} 個就可以喔。`:'')};beep(660,880,1100)}
 else{S.streak=0;beep(300,240);if(F||S.tries>=2){S.ok[S.i]=0;S.fb={good:0,done:1,h:'一起看看答案',p:q.why}}else S.fb={good:0,done:0,h:'再想一下，還有一次機會',p:tip}}
 save();draw();document.getElementById('fb')?.scrollIntoView({block:'nearest'});tell(S.fb.h+(good?'。':'！')+S.fb.p)};

const A={
 street(){try{speechSynthesis.cancel()}catch(e){}onHome()},
 home(){S={v:'home'};try{speechSynthesis.cancel()}catch(e){}go()},
 start(l){l=+l;S={v:'play',lv:l,i:0,q:make(l),tries:0,bad:[],tray:[],w:{},fb:null,ok:[],pts:0,first:0,streak:0,cnt:[]};S.tray=[...(S.q[0].pre||[])];go();tell(LV[l].n+'。'+S.q[0].say)},
 mode(v){P.mode=+v;save();draw();tell(MODE[P.mode])},
 cnt(i){if(S.fb?.done)return;i=+i;const q=S.q[S.i];if(q.quiet){S.cnt=S.cnt.includes(i)?S.cnt.filter(j=>j!==i):[...S.cnt,i];beep(520);return draw()}if(S.cnt.includes(i))S.cnt=[];S.cnt.push(i);beep(520);draw();tell(sum(S.cnt.map(j=>all(q)[j]))+'')},
 pick(o){if(S.fb?.done)return;o=+o;const q=S.q[S.i];if(o!==q.ans)S.bad.push(o);
  judge(o===q.ans,kid()?(q.tip?q.tip:q.tips?q.tips[o]:q.k==='find'?`那是${o}元。找找看有寫${q.ans}的。`:q.grp?`這一盤有${o}個，要5個才可以。`:'找找看，哪一個寫著5？'):q.k==='count'?(o===q.show.length?'你數的是有幾個錢幣。要看上面的數字，再加起來。':'從最大的錢開始，一個一個加。'):q.k==='up'?`把這些${q.show[0]}元一個一個加起來，是多少元？`:`想想看，${q.say.match(/幾.(\d+)元/)[1]}元要加幾次，才會變成${q.show[0]}元？`)},
 add(v){if(S.fb?.done||S.tray.length>=30)return;S.tray.push(+v);S.tray.sort((a,b)=>b-a);fresh=S.tray.lastIndexOf(+v);S.fb=null;beep(520);draw();const q=S.q[S.i];if(!q.pre&&!q.base)tell(q.sumOn?sum(S.tray)+'':v+'元')},
 take(i){S.tray.splice(+i,1);S.fb=null;beep(400);draw();const q=S.q[S.i];if(q.sumOn&&!q.pre&&!q.base)tell(sum(S.tray)+'')},
 clear(){S.tray=[...(S.q[S.i].pre||[])];S.fb=null;draw()},
 check(){const q=S.q[S.i],s=sum(S.tray),d=q.target-s,n=S.tray.length;
  judge(d===0&&(!q.n||n===q.n),kid()?(!d?`總共${s}元，對了！可是要剛好${q.n}個，你放了${n}個。`:q.base?`你數到${q.base+s}了，${d>0?`要數到${q.paid}才可以，再放一些。`:`超過${q.paid}了，拿一些回來。`}`:d>0?`現在有${s}元，還不夠，再放一些。`:`現在有${s}元，太多了，拿一些回來。`):d?(q.k==='change'?`想想看：從${q.price}元數到${q.paid}元，中間差多少？你放的錢${d>0?'太少':'太多'}了。`:`你放了${s}元，${d>0?'還差'+d:'多了'+-d}元。`):`總共${s}元沒錯！可是你用了${n}個，要剛好${q.n}個。${n<q.n?'把一個大的換成小的試試。':'把幾個小的換成大的試試。'}`,!q.n&&n===q.demo.length)},
 next(){if(S.i+1<S.q.length){S.i++;S.tries=0;S.w={};S.cnt=[];S.bad=[];S.tray=[...(S.q[S.i].pre||[])];S.fb=null;go();return tell(S.q[S.i].say)}
  const r=S.ok.filter(x=>x).length,F=S.lv===6;S.got=kid()?(S.first===S.q.length?3:0):F?(r===10?3:r>=8?2:r>=6?1:0):(S.first===5?3:r>=4?2:r>=3?1:0);
  P.stars[S.lv]=Math.max(P.stars[S.lv]||0,S.got);P.pts+=S.pts;if(S.got===3){P.cnt=P.cnt||{};P.cnt[S.lv]=(P.cnt[S.lv]||0)+1}if(F)P.best=Math.max(P.best,S.pts);save();S.v='end';if(S.got)beep(523,659,784,1047);go();tell(S.got===3?`${kid()?'全部完成':F?'測驗通過，滿分':'過關了，3顆星'}！送你一張${ITEM[S.lv][0]}貼紙！`:S.got?`${F?'測驗通過':'過關了'}！你得到${S.got}顆星。這次有答錯，沒有貼紙。再接再厲，全部答對就有貼紙！`:kid()?'這一關玩完了！這次有答錯，所以沒有貼紙。再接再厲，再玩一次，全部答對就有貼紙！':'差一點點。再接再厲，再玩一次！')},
 say(){speak(S.q[S.i].say)},
 desk(v){S={v:'desk',d:[+v],sel:null,moved:0};go();tell(`這裡有${v}元。點一個錢，把它換小。`)},
 sel(i){S.sel=S.sel===+i?null:+i;draw();if(S.sel!=null)tell(`這是${S.d[i]}元。${S.d[i]===1?'最小了，不能再換小。':'要換成什麼？'}`)},
 split(a,n){S.d.splice(S.sel,1,...rep(+a,+n));S.d.sort((x,y)=>y-x);S.sel=null;S.moved=1;beep(700,600,520);draw();tell(`換成${n}個${a}元。總共還是${sum(S.d)}元！`)},
 merge(a,n,b){for(let k=0;k<+n;k++)S.d.splice(S.d.indexOf(+a),1);S.d.push(+b);S.d.sort((x,y)=>y-x);S.sel=null;S.moved=1;beep(520,600,700);draw();tell(`換成1個${b}元。總共還是${sum(S.d)}元！`)},
 test(){speak('你好，我是貓咪老闆。這是5元。')},
 stick(i){const e=app.querySelector(`[data-a="stick:${i}"]`),y=P.stars[i]===3;e.classList.remove('hop');void e.offsetWidth;if(y)e.classList.add('hop');beep(y?880:400);tell(y?`${ITEM[i][0]}！你有${(P.cnt||{})[i]||1}張。`:`這張是${ITEM[i][0]}，${i<7?`在「${LV[i].n}」拿到3顆星`:`「${LV[i].n}」全部答對`}，就送你。`)},
 all(){P.all=!P.all;save();draw()},mute(){P.mute=!P.mute;save();beep(660);draw()},
 wipe(){if(!wipe){wipe=true;return draw()}wipe=false;P={stars:{},cnt:{},pts:0,best:0,stat:{},all:false,mute:P.mute,mode:P.mode};save();draw()}
};
/* 掛到畫面上。home：按「回數學街」要做的事，單獨執行時不給；d：上次的遊戲狀態 */
self.COINS={state:()=>S,mount(el,home,d,key){app=el;if(key)KEY=key;load();onHome=home||null;S=d?{cnt:[],...d}:{v:'home'};if(!el.dataset.coins){el.dataset.coins=1;el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[f,...x]=b.dataset.a.split(':');if(f!=='wipe')wipe=false;A[f](...x)});}go()}};
}
