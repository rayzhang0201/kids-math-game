/* 一上 第五單元 數到 30 */
{
const count=(a,b)=>()=>{const n=R(a,b),k=one(TK),u=tu(k);return{key:'c'+n,t:'pick',...(n<=20&&R(0,1)?{objs:{k,n}}:{stage:tenbox(n,k)}),say:`有幾${u}${tn(k)}？`,opts:around(n,[n-10,n+10].filter(x=>x>0&&x<=31),1),tip:'一排有5個。先找到10個，再接著數。',tip2:'滿滿的一盒是10。從10接著往上數。',why:`${tens(n)}，一共${n}${u}`}};
const which=(a,b)=>()=>{const n=R(a,b),o=pickN([n-3,n-2,n+2,n+3].filter(x=>x>=5&&x<=30),2);return{key:'w'+n,t:'pick',cols:1,stage:`<div class="bignum">${n}</div>`,say:`哪一邊有${n}個圓片？`,opts:shuf([n,...o]).map(x=>({h:tenbox(x),ok:x===n,tip:x<n?'這邊太少了，再找找看。':'這邊太多了，再找找看。'})),tip2:'滿滿的一盒是10，再數沒滿的那一盒。',why:`${tens(n)}，是${n}`}};
const more=()=>{const a=R(8,27),b=a+R(2,Math.min(5,30-a)),m=R(0,1),t=m?b:a;return{key:'m'+a+b+m,t:'pick',cols:1,say:`哪一邊的圓片比較${m?'多':'少'}？`,opts:shuf([a,b]).map(x=>({h:tenbox(x),ok:x===t})),tip:'先看看滿滿的盒子有幾盒。',tip2:'滿滿的盒子一樣多，就比沒滿的那一盒。',why:`${b}比${a}多`}};
unit('g1a-5',[
 {id:'g1a-5-1',n:'11～20 的數',pic:'<b>11 12</b>',make:()=>mixq([count(11,20),which(11,20),()=>buildq(11,20),()=>gapq(5,20),PAD.hear(11,20)])},
 {id:'g1a-5-2',n:'21～30 的數',pic:'<b>21 22</b>',make:()=>mixq([count(21,30),()=>gapq(14,30),()=>nextq(12,30),PAD.hear(21,30),which(21,30)])},
 {id:'g1a-5-3',n:'表示數量',pic:DOT+DOT+DOT,make:()=>mixq([more,()=>buildq(11,30),()=>blockq(11,30),()=>bigq(5,30),()=>buildq(11,30)])}
],'chef bear rabbit pig dog');
}
