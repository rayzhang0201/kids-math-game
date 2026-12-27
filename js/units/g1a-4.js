/* 一上 第四單元 順序和多少 */
{
const K=Object.keys(THING),A=Object.keys(ANIMAL),u=k=>THING[k][1],nm=k=>THING[k][0];
const FLAG='<svg viewBox="0 0 40 44" role="img" aria-label="旗子"><path d="M8 2v40" stroke="#7b3f17" stroke-width="5" stroke-linecap="round"/><path d="M10 4l28 10-28 11z" fill="#d23c2b"/></svg>';
const way=r=>`<div class="way ${r?'r':''}">${FLAG}<i></i></div>`,side=r=>r?'右邊':'左邊';
const setup=()=>{const n=R(5,7),a=pickN(A,n),r=R(0,1);return{n,a,r,at:i=>a[r?n-i:i-1]}};
const nth=()=>{const{n,a,r,at}=setup(),i=R(2,n-1);return{key:'n'+i+r,t:'mark',one:1,pre:way(r),cells:a.map(animal),need:[r?n-i:i-1],say:`從${side(r)}的旗子開始數，第${i}隻是誰？點點看。`,tip:'從旗子那邊開始，旗子旁邊的是第1隻。',tip2:`一隻一隻點著數，數到${i}就停下來。`,why:`第${i}隻是${ANIMAL[at(i)][0]}`}};
const rank=()=>{const{n,a,r,at}=setup(),i=R(1,n),k=at(i);return{key:'r'+i+r,t:'pick',cols:3,stage:way(r)+`<div class="line" style="--n:${n}">${a.map(animal).join('')}</div>`,say:`從${side(r)}的旗子開始數，${ANIMAL[k][0]}排第幾？`,opts:digits(i,1,n,3).map(o=>({...o,h:`第${o.h}`})),face:k,tip:'旗子旁邊的是第1。往後一隻一隻數。',tip2:`用手指從旗子開始，數到${ANIMAL[k][0]}就停。`,why:`${ANIMAL[k][0]}排第${i}`}};
const first=()=>{const{n,a,r}=setup(),i=R(2,Math.min(4,n-1));return{key:'f'+i+r,t:'mark',pre:way(r),cells:a.map(animal),need:rng(1,i).map(j=>r?n-j:j-1).sort((x,y)=>x-y),say:`從${side(r)}的旗子開始，把前面${i}隻小動物都點起來。`,tip:`要點${i}隻，不是只點1隻喔。`,tip2:`從旗子旁邊開始，點滿${i}隻。`,why:`前面${i}隻，都點到了`}};
const two=()=>{const a=R(2,9),b=one(rng(2,9).filter(x=>x!==a&&Math.abs(x-a)<4)),[k,j]=pickN(K,2),m=R(0,1),t=m?Math.max(a,b):Math.min(a,b);return{key:'m'+a+b+m,t:'pick',cols:1,say:`哪一種比較${m?'多':'少'}？${nm(k)}，還是${nm(j)}？`,opts:shuf([[a,k],[b,j]]).map(([x,y])=>({h:many(y,x),ok:x===t})),tip:'兩邊都數數看。',tip2:'上面一個對下面一個，看看哪一種有剩下來。',why:`${Math.max(a,b)}比${Math.min(a,b)}多，所以${t===a?nm(k):nm(j)}比較${m?'多':'少'}`}};
const num=()=>{const n=R(2,3),o=pickN(rng(1,10),n),m=R(0,1),t=m?Math.max(...o):Math.min(...o);return{key:'d'+o.join()+m,t:'pick',cols:n,say:`哪一個數字${n===2?'比較':'最'}${m?'大':'小'}？`,opts:o.map(x=>({h:''+x,ok:x===t})),tip:m?'從1開始數，越後面數到的越大。':'從1開始數，越早數到的越小。',tip2:'伸出手指頭比比看，每個數字要伸幾根？',why:`${t}${n===2?'比較':'最'}${m?'大':'小'}`}};
const enough=()=>{const a=R(3,7),y=R(0,1),b=y?R(a,a+2):R(Math.max(1,a-2),a-1),k=one(['apple','ball','balloon','bread','cake']),z=one(A);return{key:'e'+a+b,t:'pick',stage:`<div class="plate" style="margin-bottom:8px"><span class="objs" style="--c:5">${rep(animal(z),a).join('')}</span></div><div class="plate"><span class="objs" style="--c:5">${rep(thing(k),b).join('')}</span></div>`,say:`每隻${ANIMAL[z][0]}都要1個${nm(k)}。${nm(k)}夠不夠？夠，按勾勾。不夠，按叉叉。`,opts:[{h:`<span style="color:#1c8a4e">${ic('ok')}</span>`,ok:!!y},{h:`<span style="color:#d23c2b">${ic('no')}</span>`,ok:!y}],tip:'一隻小動物，對一個，連連看。',tip2:'先數有幾隻小動物，再數有幾個。',why:`有${a}隻${ANIMAL[z][0]}，${b}個${nm(k)}，${y?'夠了':'不夠'}`}};
const L=[
 {id:'g1a-4-1',n:'第幾個',st:'cow',pic:'<b>第3</b>'+animal('rabbit'),make:()=>mixq([nth,rank,first,nth,rank])},
 {id:'g1a-4-2',n:'比多少',st:'penguin',pic:many('apple',3,3)+many('ball',2,2),make:()=>mixq([two,num,enough,two,num])}];
L.prize='robot';unit('g1a-4',L);
}
