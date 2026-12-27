/* 一上 第八單元 減一減與加減應用 */
{
const pr=()=>{const a=R(3,10);return[a,R(1,a-1)]},ad=()=>{const a=R(1,7);return[a,R(1,9-a)]};
const pic=()=>{const[a,b]=pr();return subq(a,b,crossed(one(TK),a,b),{tip2:'有叉叉的是拿走的。數一數沒有叉叉的。'})};
const df=()=>{const a=R(4,9),b=R(1,a-1);return storyDiff(a,b,1)};
unit('g1a-8',[
 {id:'g1a-8-1',n:'10 以內的減法',pic:crossed('apple',3,1).replace('objs','pic'),make:()=>mixq([pic,()=>storySub(...pr(),1),pic])},
 {id:'g1a-8-2',n:'減法心算',pic:'<b>5−2</b>',make:()=>mixq([()=>subq(...pr())])},
 {id:'g1a-8-3',n:'加法和減法的應用',pic:'<b>+ −</b>',make:()=>mixq([()=>whichEq(...pr(),R(0,1)),()=>storyAdd(...ad(),1),df,()=>storySub(...pr(),1),()=>whichEq(...pr(),R(0,1))])}
],'magic rabbit pig dog owl');
}
