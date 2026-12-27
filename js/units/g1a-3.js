/* 一上 第三單元 分與合 */
{
const K=Object.keys(THING),u=k=>THING[k][1],nm=k=>THING[k][0];
const bond=(t,a,b)=>`<svg class="bond" viewBox="0 0 200 128" role="img" aria-label="分與合"><path d="M100 34L48 92M100 34l52 58" stroke="#8aa5a3" stroke-width="6"/>${[[100,32,t,'#d23c2b','#fff'],[48,94,a,'#2f86c9','#fff'],[152,94,b,'#ffcb3d','#3a2a00']].map(([x,y,v,c,f])=>`<circle cx="${x}" cy="${y}" r="30" fill="${c}"/><text x="${x}" y="${y+12}" font-size="34" text-anchor="middle" fill="${f}">${v}</text>`).join('')}</svg>`;
const BOX='<svg viewBox="0 0 100 90" width="96" role="img" aria-label="蓋起來的盒子"><path d="M10 34h80v50H10z" fill="#c98a4b"/><path d="M70 34h20v50H70z" fill="#a86c31"/><path d="M4 22h92v16H4z" fill="#dfa866"/><text x="50" y="72" font-size="36" text-anchor="middle" fill="#fff">?</text></svg>';
const split=()=>{const n=R(3,9),a=R(1,n-1),k=one(K);return{key:'s'+n+a,t:'split',k,n,want:a,say:`這裡有${n}${u(k)}${nm(k)}。點一點，把${a}${u(k)}分到右邊的盤子。`,tip2:`右邊的盤子，要剛好${a}${u(k)}。`,why:`${n}可以分成${n-a}和${a}`}};
const hide=(lo,hi)=>()=>{const n=R(lo,hi),a=R(1,n-1),k=one(K);return{key:'h'+n+a,t:'pick',stage:`<span class="chip">一共 ${n}</span><div class="two"><div class="plate">${many(k,a,3)}</div><div class="plate" style="justify-items:center">${BOX}</div></div>`,say:`一共有${n}${u(k)}${nm(k)}。外面有${a}${u(k)}，盒子裡藏了幾${u(k)}？`,opts:digits(n-a,1,Math.max(5,n)),tip:`外面是${a}。從${a}再往上數，數到${n}，數了幾下？`,tip2:`伸出${n}根手指頭，彎下${a}根，看看還有幾根？`,why:`${n}可以分成${a}和${n-a}`}};
const bq=(lo,hi)=>()=>{const n=R(lo,hi),a=R(1,n-1),l=R(0,1);return{key:'b'+n+a,t:'pick',stage:l?bond(n,a,'?'):bond(n,'?',a),say:`${n}可以分成${a}和多少？`,opts:digits(n-a,1,Math.max(5,n)),tip:`從${a}往上數到${n}，數了幾下？`,tip2:`伸出${n}根手指頭，彎下${a}根，看看還有幾根？`,why:`${n}可以分成${a}和${n-a}`}};
const join=()=>{const a=R(1,5),b=R(1,Math.min(5,10-a)),k=one(K);return{key:'j'+a+b,t:'pick',stage:`<div class="two"><div class="plate">${many(k,a,3)}</div><div class="plate">${many(k,b,3)}</div></div>`,say:`左邊有${a}${u(k)}，右邊有${b}${u(k)}。合起來是幾${u(k)}？`,opts:digits(a+b,1,10),tip:'兩邊都要數喔。',tip2:`左邊是${a}，從${a}接著往上數右邊的。`,why:`${a}和${b}，合起來是${a+b}`}};
const jb=()=>{const a=R(1,6),b=R(1,Math.min(6,9-a));return{key:'k'+a+b,t:'pick',stage:bond('?',a,b),say:`${a}和${b}，合起來是多少？`,opts:digits(a+b,1,10),tip:`從${a}開始，再往上數${b}下。`,tip2:a<6&&b<6?`左手伸${a}根，右手伸${b}根，一共有幾根手指頭？`:`從比較大的${Math.max(a,b)}開始，往上數${Math.min(a,b)}下。`,why:`${a}和${b}，合起來是${a+b}`}};
const ten=()=>{const a=R(1,9),k=one(K);return{key:'t'+a,t:'pick',stage:`<div class="frame">${rng(1,10).map(i=>`<span>${i<=a?thing(k):''}</span>`).join('')}</div>`,say:`盒子有10格，已經放了${a}${u(k)}。還要再放幾${u(k)}，才會滿？`,opts:digits(10-a,1,9),tip:'數一數，空空的格子有幾格？',tip2:'一排有5格。從空格開始，一格一格數。',why:`${a}和${10-a}，合起來是10`}};
const pair=()=>{const a=R(1,5),bad=shuf(rng(1,9).flatMap(x=>rng(x,9).filter(y=>x+y!==10&&Math.abs(x+y-10)<3).map(y=>[x,y]))).slice(0,2);return{key:'p'+a,t:'pick',cols:1,say:'哪兩個數字，合起來是10？',opts:shuf([[a,10-a],...bad]).map(([x,y])=>({h:`${x} 和 ${y}`,ok:x+y===10,tip:`${x}和${y}，合起來是${x+y}，${x+y<10?'還不到10':'超過10了'}。`})),tip2:'伸出10根手指頭，彎彎看，分成兩邊。',why:`${a}和${10-a}，合起來是10`}};
const tb=()=>{const q=bq(10,10)();return{...q,key:'q'+q.say}};
const L=[
 {id:'g1a-3-1',n:'分一分',st:'mouse',pic:`<b>5</b>${ic('go')}<b>3 2</b>`,make:()=>mixq([split,hide(3,6),split,bq(3,6),hide(5,9)])},
 {id:'g1a-3-2',n:'合起來',st:'koala',pic:many('apple',2,2)+'<b>+</b>'+many('apple',1,1),make:()=>mixq([join,join,jb])},
 {id:'g1a-3-3',n:'10 的分與合',st:'tiger',pic:'<b>10</b>',make:()=>mixq([ten,ten,pair,tb,pair])}];
L.prize='owl';unit('g1a-3',L);
}
