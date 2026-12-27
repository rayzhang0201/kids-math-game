/* 一下 第六單元 幾月幾日 */
{
const W='日一二三四五六',Y=2027,days=m=>new Date(Y,m,0).getDate(),dow=(m,d)=>new Date(Y,m-1,d).getDay(),head='<div class="week">'+[...W].map(x=>`<span>${x}</span>`).join('')+'</div>';
const cal=(m,mark)=>[...rep('',dow(m,1)),...rng(1,days(m)).map(d=>d===mark?`<em>${d}</em>`:''+d)],top=m=>`<div class="month">${m}月</div>`+head,at=(m,d)=>dow(m,1)+d-1;
const show=(m,mark)=>top(m)+`<div class="cells" style="--n:7">${cal(m,mark).map(c=>c?`<button tabindex="-1" style="pointer-events:none">${c}</button>`:'<span></span>').join('')}</div>`;
const page=(m,d)=>`<div class="day">${m}月<b>${d}</b>星期${W[dow(m,d)]}</div>`,md=(m,d)=>`${m}月${d}日`;
const read=()=>{const m=R(1,12),d=R(1,28);const o=[...new Set([md(d<=12&&d!==m?d:m%12+1,d<=12&&d!==m?m:d),md(m,d+2)])];return{key:'r'+m+'/'+d,t:'pick',cols:1,stage:page(m,d),say:'這張日曆是幾月幾日？',opts:shuf([md(m,d),...o]).map(x=>({h:x,ok:x===md(m,d),v:x})),tip:'上面小小的數字是幾月，中間大大的數字是幾日。',tip2:'按喇叭聽聽看，再和日曆比一比。',why:`這天是${md(m,d)}，星期${W[dow(m,d)]}`}};
const tmr=()=>{const m=R(1,12),d=R(2,days(m)-1),n=R(0,1);return{key:'t'+d+n,t:'pick',stage:page(m,d),say:`今天是${md(m,d)}。${n?'明天':'昨天'}是幾日？`,opts:around(n?d+1:d-1,[n?d-1:d+1,d],1),tip:n?'明天，就是再過1天。':'昨天，就是前1天。',tip2:n?'往後數1個數。':'往前退1個數。',why:`${n?'明天':'昨天'}是${n?d+1:d-1}日`}};
const mon=()=>{const m=R(2,11),n=R(0,1);return{key:'n'+m+n,t:'pick',stage:`<div class="bignum">${m}月</div>`,say:`現在是${m}月。${n?'下個月':'上個月'}是幾月？`,opts:around(n?m+1:m-1,[n?m-1:m+1],1).map(o=>({...o,h:o.h+'月'})),tip:'月份也是照數字排隊的。',tip2:n?'下個月，往後數1個。':'上個月，往前退1個。',why:`${n?'下個月':'上個月'}是${n?m+1:m-1}月`}};
const tap=()=>{const m=R(1,12),d=R(1,days(m));return{key:'p'+d,t:'mark',one:1,grid:7,pre:top(m),cells:cal(m),need:[at(m,d)],say:`在月曆上，找到${md(m,d)}，點點看。`,tip:'數字從左邊排到右邊，再換下一排。',tip2:`先想想，${d}在前面、中間，還是後面？`,why:`找到了，是${md(m,d)}`}};
const last=()=>{const m=R(1,12),n=days(m);return{key:'l'+m,t:'pick',stage:show(m),say:`這個月，一共有幾天？`,opts:[28,29,30,31].map(x=>({h:''+x,ok:x===n})),tip:'看看月曆最後一個數字。',tip2:'最後一天是幾日，就有幾天。',why:`最後一天是${n}日，所以有${n}天`}};
const wd=()=>{const m=R(1,12),d=R(1,days(m)),a=dow(m,d),o=pickN(rng(0,6).filter(x=>x!==a),2);return{key:'w'+m+'/'+d,t:'pick',cols:3,stage:show(m,d),say:`紅色圈起來的這一天，是星期幾？`,opts:shuf([a,...o]).map(x=>({h:`<span style="font-size:24px">星期${W[x]}</span>`,ok:x===a,v:'星期'+W[x]})),tip:'從這一天往上看，最上面寫什麼？',tip2:'最左邊是星期日，再來是星期一、星期二，往右邊一個一個數。',why:`${md(m,d)}是星期${W[a]}`}};
const after=()=>{const m=R(1,12),k=one([2,3,4,7]),d=R(1,days(m)-k),b=R(0,1)&&d>k;return{key:'a'+d+k+b,t:'mark',one:1,grid:7,pre:top(m),cells:cal(m,d),need:[at(m,b?d-k:d+k)],say:`紅色圈起來的是今天。${b?`${k}天前`:`再過${k}天`}是哪一天？點點看。`,tip:`從今天的${b?'前':'後'}一天開始數，那是第1天。`,tip2:b?'往回走，走到最左邊，就接上一排的最右邊。':'往後走，走到最右邊，就接下一排的最左邊。',why:`${b?`${k}天前`:`再過${k}天`}是${b?d-k:d+k}日`}};
const all=()=>{const m=R(1,12),w=one([0,6,3]),c=cal(m),need=c.map((x,i)=>x&&i%7===w?i:-1).filter(i=>i>=0);return{key:'z'+m+w,t:'mark',grid:7,pre:top(m),cells:c,need,say:`把這個月的星期${W[w]}，全部點起來。`,tip:'同一直排，都是同一個星期幾。',tip2:w===0?'星期日在最左邊那一直排。':w===6?'星期六在最右邊那一直排。':'星期三在正中間那一直排。',why:`這個月有${need.length}個星期${W[w]}`}};
unit('g1b-6',[
 {id:'g1b-6-1',n:'認識日曆',pic:UPIC['g1b-6'],make:()=>mixq([read,tmr,mon,read,tmr])},
 {id:'g1b-6-2',n:'認識月曆',pic:'<b>日一二</b>',make:()=>mixq([tap,wd,last,tap,wd])},
 {id:'g1b-6-3',n:'月曆的應用',pic:'<b>+3 天</b>',make:()=>mixq([after,all,after])}
],'farm rabbit pig cow mouse');
}
