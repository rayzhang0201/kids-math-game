/* 一上 第一單元 數到 10 */
{
const K=Object.keys(THING),u=k=>THING[k][1],nm=k=>THING[k][0];
const howmany=(a,b)=>()=>{const n=R(a,b),k=one(K);return{key:'h'+n,t:'pick',objs:{k,n},say:`有幾${u(k)}${nm(k)}？`,opts:digits(n,Math.max(1,a-1),Math.min(10,b+1)),tip:'點一個，數一個。數過的會畫圈圈。',tip2:'從1開始，一個一個慢慢點。最後數到的，就是答案。',why:`${rng(1,n).join('、')}，有${n}${u(k)}${nm(k)}`}};
const which=(a,b)=>()=>{const n=R(a,b),k=one(K),o=pickN(rng(Math.max(1,a-1),Math.min(10,b+1)).filter(x=>x!==n&&Math.abs(x-n)<4),2);return{key:'w'+n,t:'pick',cols:1,stage:`<div class="bignum">${n}</div>`,say:`哪一盤有${n}${u(k)}${nm(k)}？`,opts:shuf([n,...o]).map(x=>({h:many(k,x),ok:x===n,tip:x<n?'這一盤太少了，再找找看。':'這一盤太多了，再找找看。'})),tip2:'一盤一盤數，慢慢來。',why:`這一盤有${n}${u(k)}`}};
const put=(a,b)=>()=>{const n=R(a,b),k=one(K);return{key:'p'+n,t:'put',k,n,stage:`<div class="bignum">${n}</div>`,say:`請放${n}${u(k)}${nm(k)}到盤子裡。`,tip2:`數一數盤子裡的，剛好數到${n}就對了。`,why:`${rng(1,n).join('、')}，剛好${n}${u(k)}`}};
const dots=(a,b)=>()=>{const n=R(a,b),k=one(K);return{key:'d'+n,t:'put',k:'dot',n,objs:{k,n},say:`有幾${u(k)}${nm(k)}，就放幾個圓片。`,tip2:`一${u(k)}${nm(k)}，放一個圓片，一個對一個。`,why:`${nm(k)}有${n}${u(k)}，圓片也有${n}個`}};
const same=(a,b)=>()=>{const n=R(a,b),k=one(K),o=pickN([n-2,n-1,n+1,n+2].filter(x=>x>0&&x<11),2);return{key:'s'+n,t:'pick',cols:1,objs:{k,n},say:`${nm(k)}和哪一排圓片一樣多？`,opts:shuf([n,...o]).map(x=>({h:`<span class="objs" style="--c:${Math.min(5,x)}">${rep(DOT,x).join('')}</span>`,ok:x===n,tip:x<n?'這排圓片比較少。':'這排圓片比較多。'})),tip2:'先數上面有幾個，再找一樣多的圓片。',why:`都有${n}個，一樣多`}};
const gap=(lo,hi)=>()=>{const s=R(lo,hi-4),i=R(1,3),n=s+i;return{key:'g'+n,t:'pick',stage:`<div class="seq">${rng(s,s+4).map((x,j)=>j===i?'<span class="q">?</span>':`<span>${x}</span>`).join('')}</div>`,say:'數字排隊，黃色格子是多少？',opts:digits(n,Math.max(1,n-3),Math.min(10,n+3)),tip:'從最前面的數字開始，一個一個唸唸看。',tip2:`${n-1}的下一個，是多少呢？`,why:`${rng(s,s+4).join('、')}，黃色格子是${n}`}};
const L=[
 {id:'g1a-1-1',n:'1～5 的數',st:'bear',pic:many('apple',3,3),make:()=>mixq([howmany(1,5),which(2,5),put(1,5),howmany(2,5),PAD.trace(1,5)])},
 {id:'g1a-1-2',n:'6～10 的數',st:'rabbit',pic:'<b>6 7 8</b>',make:()=>mixq([howmany(6,10),which(6,10),put(6,10),gap(1,10),PAD.trace(6,10)])},
 {id:'g1a-1-3',n:'表示數量',st:'panda',pic:rep(DOT,3).join(''),make:()=>mixq([dots(2,5),same(3,9),dots(5,10),PAD.hear(1,10),gap(1,10)])}];
L.prize='lion';unit('g1a-1',L);
}
