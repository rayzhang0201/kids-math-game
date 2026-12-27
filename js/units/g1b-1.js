/* 一下 第一單元 數到 100 */
{
const grp=()=>{const s=one([5,10]),k=s===10?R(2,6):R(2,6),n=k*s;return{key:'gr'+s+k,t:'pick',stage:`<div class="frames" style="grid-template-columns:1fr 1fr">${rep(`<div class="frame">${rep(`<span>${DOT}</span>`,s).join('')}</div>`,k).join('')}</div>`,say:`每一盒都有${s}個圓片。一共有幾個？`,opts:around(n,[n-s,n+s,k],1),tip:`${s}個${s}個一數，就會比較快。`,tip2:`指著一盒，數${s}。再指下一盒，接著數下去。`,why:`${rng(1,k).map(i=>i*s).join('、')}，一共${n}個`}};
const place=()=>{const t=R(1,9),o=one(rng(0,9).filter(x=>x!==t)),n=t*10+o,q=R(0,1),a=q?t:o;return{key:'pl'+n+q,t:'pick',stage:`<div class="bignum">${n}</div>`,say:`${n}的${q?'十位':'個位'}數字是多少？`,opts:around(a,[q?o:t]),tip:'左邊的是十位，右邊的是個位。',tip2:q?'十位在左邊，告訴我們有幾個十。':'個位在右邊，告訴我們有幾個一。',why:`${n}的${q?'十位':'個位'}是${a}`}};
const comp=()=>{const t=R(1,9),o=R(1,9),n=t*10+o;return{key:'cp'+n,t:'pick',say:`${t}個十，和${o}個一，合起來是多少？`,stage:`<div class="tens"><b style="font-size:40px">${t}</b>${block(10)}<b style="font-size:40px;margin-left:24px">${o}</b>${block(1)}</div>`,opts:around(n,[o*10+t,t+o,n+10].filter(x=>x!==n),1),tip:'先想，幾個十是多少？',tip2:'十放在左邊，一放在右邊。',why:`${t}個十，${o}個一，是${n}`}};
unit('g1b-1',[
 {id:'g1b-1-1',n:'100 以內的數',pic:'<b>98 99</b>',make:()=>mixq([()=>blockq(31,99),()=>gapq(30,100),()=>nextq(30,100),()=>bigq(20,100),()=>blockq(31,99)])},
 {id:'g1b-1-2',n:'5 個、10 個一數',pic:'<b>5 10</b>',make:()=>mixq([()=>gapq(5,50,5),grp,()=>gapq(10,100,10),grp,()=>gapq(5,100,5)])},
 {id:'g1b-1-3',n:'個位和十位',pic:block(10)+block(1),make:()=>mixq([place,comp,()=>buildq(21,69),place,comp])}
],'fire bear rabbit penguin tiger');
}
