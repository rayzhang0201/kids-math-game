/* 一下 第四單元 18 以內的減法 */
{
const pr=()=>{const b=R(3,9);return[R(11,Math.min(18,b+9)),b]},ad=()=>{const a=R(3,9);return[a,R(Math.max(2,11-a),9)]};
const box=()=>{const[a,b]=pr();return subq(a,b,tenbox(a),{tip:'先從滿滿的那一盒拿走，再把剩下的合起來。',tip2:`從10裡面拿走${b}，剩下的，再和另一盒的${a-10}合起來。`,why:`10減${b}是${10-b}，再加${a-10}，${a} − ${b} = ${a-b}`})};
const ten=()=>{const a=R(11,18);return subq(a,a-10,tenbox(a),{key:'t'+a,tip:'把沒滿的那一盒拿走，還剩什麼？',tip2:'滿滿的一盒是多少？'})};
unit('g1b-4',[
 {id:'g1b-4-1',n:'從 10 拿走再合起來',pic:'<b>13−6</b>',make:()=>mixq([box,box,ten,()=>storySub(...pr(),1)])},
 {id:'g1b-4-2',n:'減法心算',pic:'<b>15−8</b>',make:()=>mixq([()=>subq(...pr()),()=>storySub(...pr()),()=>subq(...pr())])},
 {id:'g1b-4-3',n:'用加法還是減法',pic:'<b>+ −</b>',make:()=>mixq([()=>whichEq(...pr(),0),()=>whichEq(...ad(),1),()=>storyDiff(...pr(),0),()=>storyAdd(...ad()),()=>storySub(...pr())])}
],'king bear dog mouse owl');
}
