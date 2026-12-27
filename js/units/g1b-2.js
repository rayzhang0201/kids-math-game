/* 一下 第二單元 18 以內的加法 */
{
const pr=()=>{const a=R(3,9);return[a,R(Math.max(2,11-a),9)]};
const box=()=>{const p=pr(),a=Math.max(...p),b=Math.min(...p);return addq(a,b,`<div class="frames"><div class="frame">${rng(0,9).map(i=>`<span>${i<a?DOT:''}</span>`).join('')}</div><div class="frame">${rng(0,9).map(i=>`<span>${i<b?DOTB:''}</span>`).join('')}</div></div>`,{tip:'紅色的盒子還空幾格？先搬藍色的來填滿。',tip2:`填滿一盒就是10。再看藍色的還剩幾個。`,why:`${a}加${10-a}是10，再加${b-10+a}，${a} + ${b} = ${a+b}`})};
const ten=()=>{const n=R(1,8);return addq(10,n,tenbox(10)+'<div style="height:10px"></div>'+tenbox(n),{tip:'滿滿的一盒是10，再接著數。',tip2:`從10開始，往上數${n}下。`})};
unit('g1b-2',[
 {id:'g1b-2-1',n:'湊成 10 再加',pic:'<b>9+5</b>',make:()=>mixq([box,box,ten,()=>storyAdd(...pr(),1)])},
 {id:'g1b-2-2',n:'加法心算',pic:'<b>8+7</b>',make:()=>mixq([()=>addq(...pr()),()=>sumCards(R(11,17),3),()=>storyAdd(...pr()),()=>addq(...pr())])}
],'cool dog mouse lion');
}
