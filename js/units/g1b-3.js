/* 一下 第三單元 長度 */
{
const O=[['鉛筆',pencil],['緞帶',ribbon]],SQ=n=>STRIP(34,rng(0,n-1).map(i=>`<path d="M${i*30+1} 3h28v28h-28z" fill="#ffcb3d" stroke="#8a5f00" stroke-width="2"/>`).join(''),'方塊');
const icon=(f,c)=>f(140,c,80);
/* 繩子當中間人 */
const rope=()=>{const[x,y]=shuf(O),c=pickN(CO,2),r=R(120,190),d=one([-60,-45,45,60]),big=R(0,1),t=(d>0)===!!big?1:0,line=(x0)=>`<path d="M${x0+3} 60h${r-6}" stroke="#7b4a9c" stroke-width="8" stroke-linecap="round"/>`,row=(w,f,c,x0)=>`<svg class="strip" viewBox="0 0 300 74" role="img" aria-label="繩子和東西比長度"><svg x="0" y="0" width="300" height="44" viewBox="0 0 300 44">${f(w,c,x0).replace(/<\/?svg[^>]*>/g,'')}</svg>${line(x0)}</svg>`;
 return{key:'r'+x[0]+(d>0)+big,t:'pick',cols:1,stage:`<div class="plate" style="margin-bottom:8px">${row(r,x[1],c[0],4)}</div><div class="plate">${row(r+d,y[1],c[1],40)}</div>`,say:`紫色的繩子是同一條。繩子和${x[0]}一樣長。${x[0]}和${y[0]}，哪一個比較${big?'長':'短'}？`,opts:[[x,c[0]],[y,c[1]]].map(([o,k],i)=>({h:icon(o[1],k),ok:i===t,v:o[0]})),tip:`看看下面，${y[0]}和繩子，誰比較長？`,tip2:`繩子和${x[0]}一樣長。所以跟繩子比，就等於跟${x[0]}比。`,why:`${y[0]}比繩子${d>0?'長':'短'}，所以${[x,y][t][0]}比較${big?'長':'短'}`}};
const units=()=>{const n=R(3,9),[nm,f]=one(O),c=one(CO);return{key:'u'+n,t:'pick',stage:`<div class="plate">${f(n*30,c,0)}${SQ(n)}</div>`,say:`${nm}和幾個方塊一樣長？`,opts:around(n,[n+1,n-1],1),tip:'從最左邊開始，一個一個數方塊。',tip2:'方塊要從頭排到尾，數一數有幾個。',why:`${nm}和${n}個方塊一樣長`}};
const lay=()=>{const n=R(3,9),[nm,f]=one(O);return{key:'y'+n,t:'put',k:'cube',n,ruler:f(n*30,one(CO),0).replace('class="strip"','class="strip" style="width:calc(100% - 12px);margin:0 6px"'),say:`請在${nm}下面排方塊，排到一樣長。`,tip2:'看看右邊，方塊有沒有剛好和它對齊？',why:`${nm}和${n}個方塊一樣長`}};
const comp=(diff)=>()=>{const a=R(3,8),b=one(rng(2,9).filter(x=>x!==a&&Math.abs(x-a)<4)),c=pickN(CO,2),big=R(0,1),t=big?Math.max(a,b):Math.min(a,b),row=(n,k)=>`${pencil(n*30,k,0)}${SQ(n)}`,d=Math.abs(a-b);
 return diff?{key:'d'+a+b,t:'pick',stage:`<div class="plate" style="margin-bottom:8px">${row(a,c[0])}</div><div class="plate">${row(b,c[1])}</div>`,say:'兩枝鉛筆，相差幾個方塊長？',opts:around(d,[a,b],1),tip:'看看長的那一枝，多出來的地方。',tip2:'多出來的方塊，一個一個數。',why:`${Math.max(a,b)}個方塊，比${Math.min(a,b)}個方塊，多${d}個`}
 :{key:'c'+a+b+big,t:'pick',cols:2,say:`紅鉛筆和${a}個方塊一樣長，藍鉛筆和${b}個方塊一樣長。哪一枝比較${big?'長':'短'}？`,opts:[[a,CO[0],'紅鉛筆'],[b,CO[2],'藍鉛筆']].map(([n,k,v])=>({h:`<span style="width:100%">${icon(pencil,k)}<b>${n}</b></span>`,ok:n===t,v:`${v}，${n}個方塊`})),tip:'方塊都一樣大。看看誰用的方塊比較多？',tip2:'用的方塊越多，就越長。',why:`${t}個方塊的比較${big?'長':'短'}`}};
unit('g1b-3',[
 {id:'g1b-3-1',n:'用繩子幫忙比',pic:`<svg viewBox="0 0 100 40" width="90"><path d="M6 12h88" stroke="#d23c2b" stroke-width="10"/><path d="M6 30h88" stroke="#7b4a9c" stroke-width="6" stroke-linecap="round"/></svg>`,make:()=>mixq([rope])},
 {id:'g1b-3-2',n:'用方塊量一量',pic:`<div style="width:120px">${pencil(120,CO[0],0).replace('0 0 300 44','0 0 124 44')}${SQ(4).replace('0 0 300 34','0 0 124 34')}</div>`,make:()=>mixq([units,lay])},
 {id:'g1b-3-3',n:'比一比，差多少',pic:UPIC['g1b-3'],make:()=>mixq([comp(0),comp(1)])}
],'music rabbit pig cow fox');
}
