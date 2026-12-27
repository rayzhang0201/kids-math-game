/* 一下 第八單元 二位數的加減（不進位、不退位） */
{
const two=(a,b)=>`<div class="plate" style="margin-bottom:8px">${blocks(a)}</div><div class="plate">${blocks(b)}</div>`;
const X=(a,b,r)=>({opts:around(r,[r+10,r-10,r+1,r-1].filter(x=>x>0),1)});
const at=()=>{const a=R(1,7),b=R(1,9-a);return[a*10,b*10]},ao=()=>{const t=R(1,8),o=R(1,8);return[t*10+o,R(1,9-o)]},aa=()=>{const t=R(1,6),o=R(0,7);return[t*10+o,R(1,8-t)*10+R(1,9-o)]};
const add=(f,p)=>()=>{const[a,b]=f();return addq(a,b,p?two(a,b):'',{...X(a,b,a+b),tip:'長條和長條放一起，小方塊和小方塊放一起。',tip2:'先算有幾個十，再算有幾個一。',why:`${tens(a+b)}，${a} + ${b} = ${a+b}`})};
const sub=(f,p)=>()=>{const[x,b]=f(),a=x+b;return subq(a,b,p?`<div class="plate">${blocks(a)}</div>`:'',{...X(a,b,a-b),tip:'十從長條拿走，一從小方塊拿走。',tip2:'先算十剩下幾個，再算一剩下幾個。',why:`剩下${tens(a-b)}，${a} − ${b} = ${a-b}`})};
const rel=()=>{const[a,b]=R(0,1)?ao():at(),c=a+b,m=R(0,1);return{key:'r'+a+','+b+m,t:'pick',stage:m?`<div class="eq">${a} + ${b} = ${c}</div>${eq(`${c} − ${b} = ?`)}`:`<div class="eq">${c} − ${b} = ${a}</div>${eq(`${a} + ${b} = ?`)}`,say:m?`${a}加${b}是${c}。那麼，${c}減${b}是多少？`:`${c}減${b}是${a}。那麼，${a}加${b}是多少？`,opts:around(m?a:c,[b,a+1,c-10,c+10,m?c:a].filter(x=>x>0&&x!==(m?a:c)),1),tip:'加上去，再拿走一樣多，會怎麼樣？',tip2:'看看上面那一行，三個數字是好朋友。',why:m?`加上去又拿走，回到${a}。${c} − ${b} = ${a}`:`拿走又加回來，回到${c}。${a} + ${b} = ${c}`}};
const miss=()=>{const[a,b]=ao(),c=a+b;return{key:'m'+a+','+b,t:'pick',stage:eq(`${a} + ? = ${c}`),say:`${a}加多少，會變成${c}？`,opts:around(b,[b+1,b-1].filter(x=>x>0),1),tip:`從${a}往上數，數到${c}。`,tip2:`也可以用減的，${c}減${a}。`,why:`${a} + ${b} = ${c}`}};
unit('g1b-8',[
 {id:'g1b-8-1',n:'二位數的加法',pic:'<b>24+13</b>',make:()=>mixq([add(at,1),add(ao,1),add(aa,1),add(ao,0),add(at,0)])},
 {id:'g1b-8-2',n:'二位數的減法',pic:'<b>37−13</b>',make:()=>mixq([sub(at,1),sub(ao,1),sub(aa,1),sub(ao,0),sub(at,0)])},
 {id:'g1b-8-3',n:'加法和減法的關係',pic:'<b>+ −</b>',make:()=>mixq([rel,miss,rel])}
],'police bear dog koala tiger');
}
