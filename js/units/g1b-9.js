/* 一下 第九單元 做紀錄 */
{
const data=(n,lo,hi)=>{const ks=pickN(GEK,n),v=pickN(rng(lo,hi),n);return ks.map((k,i)=>[k,v[i]])};
const mess=d=>({list:shuf(d.flatMap(([k,n])=>rep(k,n)))});
const count=()=>{const d=data(3,2,6),[k,n]=one(d);return{key:'c'+k+n,t:'pick',objs:mess(d),say:`東西混在一起了。${tn(k)}有幾個？`,opts:around(n,d.map(x=>x[1]),1),tip:`只要數${tn(k)}。數過的點一下，做記號。`,tip2:`先把${tn(k)}一個一個都點起來，再數紅圈圈。`,why:`${tn(k)}有${n}個`}};
const rec=()=>{const d=data(3,2,6),[k,n]=one(d);return{key:'r'+k+n,t:'put',k:'dot',n,objs:mess(d),say:`幫老闆做紀錄。有幾個${tn(k)}，就放幾個圓片。`,tip2:`找到一個${tn(k)}，就放一個圓片。不要數到別的東西。`,why:`${tn(k)}有${n}個，記下${n}個圓片`}};
const most=()=>{const d=data(3,2,6),m=R(0,1),v=d.map(x=>x[1]),t=m?Math.max(...v):Math.min(...v);return{key:'x'+d+m,t:'pick',cols:3,objs:mess(d),say:`哪一種東西最${m?'多':'少'}？`,opts:d.map(([k,n])=>({h:`<span class="face">${thing(k)}</span>`,ok:n===t})),tip:'一種一種分開數。',tip2:'先數完一種，把數字記在心裡，再數下一種。',why:`${tn(d[v.indexOf(t)][0])}最${m?'多':'少'}，有${t}個`}};
const table=(d,num)=>`<table class="rec"><tr>${d.map(([k])=>`<td>${thing(k)}</td>`).join('')}</tr><tr>${d.map(([,n])=>`<td>${num?n:rep(DOT,n).join('')}</td>`).join('')}</tr></table>`;
const T=()=>{const d=data(4,1,9),num=R(0,1);return[d,`<p style="text-align:center;font-size:20px;margin-bottom:6px">老闆的紀錄</p>${table(d,num)}`]};
const how=()=>{const[d,s]=T(),[k,n]=one(d);return{key:'h'+k+n,t:'pick',stage:s,say:`看看老闆的紀錄。${tn(k)}有幾個？`,opts:around(n,d.map(x=>x[1]),0),tip:`先找到${tn(k)}的圖，再看它的下面。`,tip2:'下面的數字，或是圓片，就是有幾個。',why:`${tn(k)}有${n}個`}};
const top=()=>{const[d,s]=T(),m=R(0,1),v=d.map(x=>x[1]),t=m?Math.max(...v):Math.min(...v);return{key:'t'+d+m,t:'pick',stage:s,say:`看看老闆的紀錄。哪一種最${m?'多':'少'}？`,opts:d.map(([k,n])=>({h:`<span class="face">${thing(k)}</span>`,ok:n===t})),tip:'比一比下面那一排。',tip2:m?'找找看，哪一個的數量最大？':'找找看，哪一個的數量最小？',why:`${tn(d[v.indexOf(t)][0])}最${m?'多':'少'}，有${t}個`}};
const diff=()=>{const[d,s]=T(),[a,b]=pickN(d,2).sort((x,y)=>y[1]-x[1]),p=R(0,1)&&a[1]+b[1]<=18,n=p?a[1]+b[1]:a[1]-b[1];return{key:'d'+a+b+p,t:'pick',stage:s,say:p?`看看老闆的紀錄。${tn(a[0])}和${tn(b[0])}，一共有幾個？`:`看看老闆的紀錄。${tn(a[0])}比${tn(b[0])}多幾個？`,opts:around(n,[a[1],b[1],p?a[1]-b[1]:a[1]+b[1]].filter(x=>x>0),1),tip:'先找到這兩種東西，各有幾個。',tip2:p?'合起來，用加的。':'比多少，用減的。或是從少的往上數到多的。',why:p?`${a[1]} + ${b[1]} = ${n}`:`${a[1]} − ${b[1]} = ${n}`}};
unit('g1b-9',[
 {id:'g1b-9-1',n:'分類和記錄',pic:thing('apple')+thing('ball')+thing('apple'),make:()=>mixq([count,rec,most,count,rec])},
 {id:'g1b-9-2',n:'看懂統計表',pic:UPIC['g1b-9'],make:()=>mixq([how,top,diff,diff,how])}
],'cowboy bear rabbit lion');
}
