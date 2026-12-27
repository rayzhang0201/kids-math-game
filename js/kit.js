/* 各單元共用的教具和題目樣板 */
const CO=[['#d23c2b','#a52b1d','紅色'],['#ffcb3d','#d99a12','黃色'],['#2f86c9','#216aa3','藍色'],['#4c9a3f','#39782f','綠色']];
const STRIP=(h,inner,l)=>`<svg class="strip" viewBox="0 0 300 ${h}" role="img" aria-label="${l}">${inner}</svg>`;
const pencil=(w,c,x=4)=>STRIP(44,`<g transform="translate(${x})"><path d="M0 8h14v28H0z" fill="#f08a94"/><path d="M14 8h${w-44}v28H14z" fill="${c[0]}"/><path d="M14 27h${w-44}v9H14z" fill="${c[1]}"/><path d="M${w-30} 8L${w} 22l-30 14z" fill="#f2d3a8"/><path d="M${w-10} 17l10 5-10 5z" fill="#17302f"/></g>`,c[2]+'鉛筆');
const ribbon=(w,c,x=4)=>STRIP(44,`<path d="M${x} 8h${w}l-12 14 12 14H${x}z" fill="${c[0]}"/><path d="M${x} 27h${w-7}l7 9H${x}z" fill="${c[1]}"/>`,c[2]+'緞帶');

const AK=Object.keys(ANIMAL),TK=Object.keys(THING),tn=k=>THING[k][0],tu=k=>THING[k][1];
const GEK=['apple','ball','balloon','bread','cake'];/* 量詞都是「個」的東西 */
const DOTB=svg('<circle cx="50" cy="53" r="38" fill="#216aa3"/><circle cx="50" cy="48" r="38" fill="#2f86c9"/><ellipse cx="38" cy="34" rx="10" ry="7" fill="#8cc3ea"/>','藍圓片','ob');
const eq=s=>`<div class="eq">${s.replace('?','<span>?</span>')}</div>`;
/* 十格盒：a 個紅、接著（或另起一盒）b 個藍 */
const frames=(list)=>{const f=[];for(let i=0;i<list.length;i+=10)f.push(list.slice(i,i+10));return`<div class="frames">${f.map(x=>`<div class="frame">${rng(0,9).map(i=>`<span>${x[i]||''}</span>`).join('')}</div>`).join('')}</div>`};
const tenbox=(n,k)=>frames(rep(k?thing(k):DOT,n));
/* 十進位積木 */
const block=v=>v===10?`<svg class="b10" viewBox="0 0 22 200" role="img" aria-label="一條十">${rng(0,9).map(i=>`<path d="M1 ${i*20+1}h20v18H1z" fill="${i%2?'#e0a51a':'#ffcb3d'}" stroke="#8a5f00" stroke-width="1.500"/>`).join('')}</svg>`:'<svg class="b1" viewBox="0 0 22 22" role="img" aria-label="一個一"><path d="M1 1h20v20H1z" fill="#2f86c9" stroke="#154a75" stroke-width="1.500"/></svg>';
const blocks=n=>`<div class="tens">${rep(block(10),Math.floor(n/10)).join('')}<span class="ones">${rep(block(1),n%10).join('')}</span></div>`;
const tens=n=>`${Math.floor(n/10)}個十`+(n%10?`，${n%10}個一`:'');
/* 時鐘：t 是從12點起過了幾個半小時 */
const clock=t=>{const h=(t%24)*15,m=t%2?180:0,p=(a,r)=>[50+r*Math.sin(a*Math.PI/180),50-r*Math.cos(a*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');
 return`<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="時鐘"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#d23c2b" stroke-width="5"/>${rng(1,12).map(i=>{const[x,y]=p(i*30,36).split(' ');return`<text x="${x}" y="${+y+3.6}" font-size="10.500" text-anchor="middle" fill="#17302f">${i}</text>`}).join('')}<path d="M50 50L${p(m,29)}" stroke="#2f86c9" stroke-width="3.500" stroke-linecap="round"/><path d="M50 50L${p(h,18)}" stroke="#d23c2b" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="3.500" fill="#17302f"/></svg>`};
/* 圖形 */
const SH={tri:['三角形','<path d="M50 12L92 86H8z" fill="C"/>'],sq:['正方形','<path d="M16 16h68v68H16z" fill="C"/>'],rect:['長方形','<path d="M4 28h92v44H4z" fill="C"/>'],cir:['圓形','<circle cx="50" cy="50" r="38" fill="C"/>']};
const COL=['#d23c2b','#f0a91c','#2f86c9','#4c9a3f','#8a5fb0'];
const shape=(k,c,r=0,z=1)=>`<svg class="face" viewBox="0 0 100 100" role="img" aria-label="${SH[k][0]}"><g transform="rotate(${r} 50 50) translate(${50-50*z} ${50-50*z}) scale(${z})">${SH[k][1].replace('C',c)}</g></svg>`;
/* 選項：附近的數，也放進常見的錯誤 */
const around=(a,bad=[],lo=0,n=4)=>{const s=[...new Set([...shuf(bad),...shuf([a-1,a+1,a-2,a+2,a+3])])].filter(x=>x!==a&&x>=lo).slice(0,n-1);return[a,...s].sort((x,y)=>x-y).map(x=>({h:''+x,ok:x===a}))};
/* 加減法 */
const addq=(a,b,stage,x={})=>({key:`${a}+${b}`,t:'pick',stage:(stage||'')+eq(`${a} + ${b} = ?`),say:`${a}加${b}是多少？`,opts:around(a+b,a+b>10?[a+b-10,a+b-1,a+b+1]:[Math.abs(a-b)],1),tip:'從比較大的數開始，再往上數。',tip2:`從${Math.max(a,b)}開始，往上數${Math.min(a,b)}下。`,why:`${a} + ${b} = ${a+b}`,...x});
const subq=(a,b,stage,x={})=>({key:`${a}-${b}`,t:'pick',stage:(stage||'')+eq(`${a} − ${b} = ?`),say:`${a}減${b}是多少？`,opts:around(a-b,[a-b-1,a-b+1,b]),tip:'減，就是拿走。想想看，會變少還是變多？',tip2:`從${a}開始，往回數${b}下。`,why:`${a} − ${b} = ${a-b}`,...x});
const crossed=(k,a,b)=>`<div class="objs" style="--c:5">${rng(1,a).map(i=>i>a-b?`<span class="gone">${thing(k)}</span>`:thing(k)).join('')}</div>`;
const plates=(k,a,j,b)=>`<div class="two"><div class="plate">${many(k,a,3)}</div><div class="plate">${many(j,b,3)}</div></div>`;
const storyAdd=(a,b,pic)=>{const k=one(TK),u=tu(k);return{key:`sa${a},${b}`,t:'pick',stage:pic?plates(k,a,k,b):'',say:one([`盤子裡有${a}${u}${tn(k)}，又放進${b}${u}，一共有幾${u}？`,`小熊有${a}${u}${tn(k)}，小兔子有${b}${u}，合起來有幾${u}？`]),opts:around(a+b,[Math.abs(a-b)],1),tip:'放在一起，會變多。',tip2:`從${Math.max(a,b)}開始，往上數${Math.min(a,b)}下。`,why:`${a} + ${b} = ${a+b}`}};
const storySub=(a,b,pic)=>{const k=one(TK),u=tu(k),p=pic?{objs:{k,n:a}}:{};return{key:`ss${a},${b}`,t:'pick',...p,say:one([`有${a}${u}${tn(k)}，拿走${b}${u}，還剩幾${u}？`,`小狗有${a}${u}${tn(k)}，送給小豬${b}${u}，還剩幾${u}？`]),opts:around(a-b,[a+b]),tip:pic?'把拿走的點起來，再數數看剩下的。':'拿走以後，會變少。',tip2:`從${a}開始，往回數${b}下。`,why:`${a} − ${b} = ${a-b}`}};
const storyDiff=(a,b,pic)=>{const k=one(GEK);return{key:`sd${a},${b}`,t:'pick',stage:pic?`<div class="plate" style="margin-bottom:8px">${many(k,a)}</div><div class="plate">${many(k,b)}</div>`:'',say:`小熊有${a}個${tn(k)}，小兔子有${b}個。小熊比小兔子多幾個？`,opts:around(a-b,[a+b,a],1),tip:'一個對一個，看看小熊多出來的有幾個。',tip2:`從${b}往上數到${a}，數了幾下？`,why:`${a} − ${b} = ${a-b}，多${a-b}個`}};
const whichEq=(a,b,plus)=>{const k=one(GEK),o=s=>`${a} ${s} ${b}`;return{key:`we${a},${b},${plus}`,t:'pick',cols:1,say:plus?`有${a}個${tn(k)}，又來了${b}個。要知道一共有幾個，用哪個算式？`:`有${a}個${tn(k)}，吃掉${b}個。要知道還剩幾個，用哪個算式？`.replace('吃掉',k==='ball'||k==='balloon'?'拿走':'吃掉'),opts:shuf([{h:o('+'),ok:!!plus,v:o('+')},{h:o('−'),ok:!plus,v:o('−')}]),tip:plus?'東西變多了，還是變少了？':'東西變多了，還是變少了？',tip2:'變多用加，變少用減。',why:`${plus?'變多了，用加的':'變少了，用減的'}，${a} ${plus?'+':'−'} ${b} = ${plus?a+b:a-b}`}};
const sumCards=(n,lo=1)=>{const f=a=>`${a} + ${n-a}`,a=R(lo,n-lo),bad=shuf([-2,-1,1,2]).slice(0,2).map((d,i)=>{const x=R(lo,Math.max(lo,n+d-lo));return[x,n+d-x]}).filter(p=>p[1]>0);return{key:'sc'+n+a,t:'pick',cols:1,stage:`<div class="bignum">${n}</div>`,say:`哪一張卡片，加起來是${n}？`,opts:shuf([[a,n-a],...bad]).map(([x,y])=>({h:`${x} + ${y}`,ok:x+y===n,v:`${x} + ${y}`,tip:x+y>n?'這張加起來太多了。':'這張加起來還不夠。'})),tip2:'一張一張算算看，慢慢來。',why:`${a} + ${n-a} = ${n}`}};
/* 數列 */
const gapq=(lo,hi,st=1,n=5)=>{const s=lo+st*R(0,Math.floor((hi-lo)/st)-n+1),i=R(1,n-1),a=s+i*st,q=rng(0,n-1).map(j=>s+j*st);return{key:'g'+st+','+a+','+i,t:'pick',stage:`<div class="seq">${q.map((x,j)=>j===i?'<span class="q">?</span>':`<span>${x}</span>`).join('')}</div>`,say:st===1?'數字排隊，黃色格子是多少？':`${st}個一數，黃色格子是多少？`,opts:around(a,st===1?[a+10,a-10]:[a+1,a-1,a+st],lo>0?1:0),tip:'從最前面的數字開始，一個一個唸唸看。',tip2:st===1?`${a-1}的下一個，是多少呢？`:`${a-st}再多${st}，是多少呢？`,why:q.join('、')}};
const bigq=(lo,hi,n=R(2,3))=>{const o=pickN(rng(lo,hi),n),m=R(0,1),t=m?Math.max(...o):Math.min(...o),w=(n===2?'比較':'最')+(m?'大':'小');return{key:'big'+o+m,t:'pick',cols:n,say:`哪一個數字${w}？`,opts:o.map(x=>({h:''+x,ok:x===t})),tip:'先看前面的十，有幾個十？',tip2:'十一樣多的話，再比後面的一。',why:`${t}${w}`}};
const nextq=(lo,hi)=>{const n=R(lo+1,hi-1),d=R(0,1);return{key:'nx'+n+d,t:'pick',stage:`<div class="seq">${d?`<span>${n}</span><span class="q">?</span>`:`<span class="q">?</span><span>${n}</span>`}</div>`,say:d?`${n}的後面一個數，是多少？`:`${n}的前面一個數，是多少？`,opts:around(d?n+1:n-1,[d?n-1:n+1,n+10],1),tip:d?'往後數，會多1個。':'往前一個，會少1個。',tip2:`從${n-3>0?n-3:1}開始，慢慢往上數。`,why:d?`${n}、${n+1}，後面是${n+1}`:`${n-1}、${n}，前面是${n-1}`}};
const blockq=(lo,hi)=>{const n=R(lo,hi);return{key:'bk'+n,t:'pick',stage:blocks(n),say:'1條是10，1個小方塊是1。這裡是多少？',opts:around(n,[n+10,n-10,(n%10)*10+Math.floor(n/10)].filter(x=>x>0),1),tip:'先數有幾條，1條就是10。',tip2:'長條10個10個數，再接著數小方塊。',why:`${tens(n)}，是${n}`}};
const buildq=(lo,hi)=>{const n=R(lo,hi);return{key:'bd'+n,t:'build',n,stage:`<div class="bignum">${n}</div>`,say:`請用積木排出${n}。1條是10，1個小方塊是1。`,tip2:`${n}裡面，有幾個十？先放長條，再放小方塊。`,why:`${tens(n)}，是${n}`}};
