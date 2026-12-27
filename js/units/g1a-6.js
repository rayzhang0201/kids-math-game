/* 一上 第六單元 加一加 */
{
const pr=()=>{const a=R(1,8);return[a,R(1,Math.min(9-a+1,8))]};
const pic=()=>{const[a,b]=pr(),k=one(TK);return addq(a,b,plates(k,a,k,b))};
const swap=()=>{let a=R(1,7),b=R(1,9-a);if(a===b)b===1?b=3:b--;return{key:'w'+a+b,t:'pick',stage:frames([...rep(DOT,a),...rep(DOTB,b)])+`<div class="eq">${a} + ${b} = ${a+b}</div>`+eq(`${b} + ${a} = ?`),say:`${a}加${b}是${a+b}。換過來，${b}加${a}是多少？`,opts:around(a+b,[Math.abs(a-b)],1),tip:'圓片有變多，或是變少嗎？',tip2:'只是換位子，圓片一個都沒有少，也沒有多。',why:`換位子，還是一樣多。${b} + ${a} = ${a+b}`}};
const same=()=>{let a=R(1,7),b=R(1,9-a);if(a===b)a=b===1?4:b-1;const f=(x,y)=>`${x} + ${y}`;return{key:'s'+a+b,t:'pick',cols:1,stage:`<div class="eq">${f(a,b)}</div>`,say:`哪一張，和${a}加${b}一樣多？`,opts:shuf([[b,a],[b+1,a],[b,a+2]]).map(([x,y])=>({h:f(x,y),ok:x===b&&y===a,v:f(x,y)})),tip:'兩個數字換位子，還是一樣多。',tip2:`找一找，哪一張也有${a}，也有${b}？`,why:`${f(a,b)}和${f(b,a)}，都是${a+b}`}};
unit('g1a-6',[
 {id:'g1a-6-1',n:'10 以內的加法',pic:many('apple',2,2)+'<b>+</b>'+many('apple',1,1),make:()=>mixq([pic,()=>storyAdd(...pr(),1),pic])},
 {id:'g1a-6-2',n:'換位子一樣多嗎',pic:'<b>4+5</b>',make:()=>mixq([swap,same])},
 {id:'g1a-6-3',n:'加法心算',pic:'<b>3+2</b>',make:()=>mixq([()=>addq(...pr()),()=>sumCards(R(4,10)),()=>addq(...pr())])}
],'space bear panda mouse tiger');
}
