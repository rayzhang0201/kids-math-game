/* 一上 第二單元 比長短 */
{
const CO=[['#d23c2b','#a52b1d','紅色'],['#ffcb3d','#d99a12','黃色'],['#2f86c9','#216aa3','藍色'],['#4c9a3f','#39782f','綠色']];
const S=(h,inner,l)=>`<svg class="strip" viewBox="0 0 300 ${h}" role="img" aria-label="${l}">${inner}</svg>`;
const pencil=(w,c,x=4)=>S(44,`<g transform="translate(${x})"><path d="M0 8h14v28H0z" fill="#f08a94"/><path d="M14 8h${w-44}v28H14z" fill="${c[0]}"/><path d="M14 27h${w-44}v9H14z" fill="${c[1]}"/><path d="M${w-30} 8L${w} 22l-30 14z" fill="#f2d3a8"/><path d="M${w-10} 17l10 5-10 5z" fill="#17302f"/></g>`,c[2]+'鉛筆');
const ribbon=(w,c,x=4)=>S(44,`<path d="M${x} 8h${w}l-12 14 12 14H${x}z" fill="${c[0]}"/><path d="M${x} 27h${w-7}l7 9H${x}z" fill="${c[1]}"/>`,c[2]+'緞帶');
const lens=n=>{const s=pickN([80,115,150,185,220,255,288],7).slice(0,n);return s};
const longer=n=>()=>{const w=lens(n),c=pickN(CO,n),big=R(0,1),t=big?Math.max(...w):Math.min(...w),P=one([[pencil,'枝','鉛筆'],[ribbon,'條','緞帶']]);
 return{key:'l'+big+P[2]+n,t:'pick',cols:1,say:`哪一${P[1]}${P[2]}最${big?'長':'短'}？`.replace('最',n===2?'比較':'最'),opts:w.map((x,i)=>({h:P[0](x,c[i]),ok:x===t})),tip:'它們的左邊都對齊了，看看右邊，誰伸得最遠？',tip2:big?'右邊伸得最遠的，就是最長的。':'右邊最早停下來的，就是最短的。',why:`${c[w.indexOf(t)][2]}的${n===2?'比較':'最'}${big?'長':'短'}`}};
const shift=()=>{const[a,b]=one([[190,120],[200,140],[170,110]]),c=pickN(CO,2),o=shuf([[a,4,0],[b,292-b,1]]);return{key:'z',t:'pick',cols:1,say:'小心看，兩條緞帶沒有對齊。哪一條比較長？',opts:o.map(([w,x,i])=>({h:ribbon(w,c[i],x),ok:!i})),tip:'比長短，要先把一邊對齊。想想看，把它移過去會怎麼樣？',tip2:'用手指量量看，從頭到尾，哪一條要走比較遠？',why:`對齊以後，${c[0][2]}的比較長`}};
const bend=()=>{const c=pickN(CO,2),big=R(0,1),w=R(200,280),n=R(3,5),st=w/n;let d='M10 30';for(let i=0;i<n;i++)d+=`q${st/2} ${i%2?44:-44} ${st} 0`;
 const L=p=>`<path d="${p[0]}" fill="none" stroke="${p[1][0]}" stroke-width="9" stroke-linecap="round"/>`;
 return{key:'b'+big,t:'pick',cols:1,say:`兩條繩子的頭尾都對齊了。拉直以後，哪一條比較${big?'長':'短'}？`,opts:shuf([{h:S(60,L([d,c[0]]),'彎彎的繩子'),ok:!!big},{h:S(60,L([`M10 30h${w}`,c[1]]),'直直的繩子'),ok:!big}]),tip:'彎彎的繩子拉直以後，會變得怎麼樣？',tip2:'彎彎的繩子拉直，會伸得更遠。',why:big?'彎彎的繩子拉直以後，會變得比較長':'直直的繩子比較短，彎彎的繩子拉直會更長'}};
const order=()=>{const w=lens(3),c=pickN(CO,3),up=R(0,1),r=[...w].sort((a,b)=>up?a-b:b-a);return{key:'o'+up,t:'order',cols:1,say:up?'從最短的開始，一個一個點到最長的。':'從最長的開始，一個一個點到最短的。',opts:w.map((x,i)=>({h:pencil(x,c[i]),r:r.indexOf(x)})),tip:up?'剩下的裡面，哪一枝最短？':'剩下的裡面，哪一枝最長？',why:up?'從短排到長，排好了':'從長排到短，排好了'}};
/* 直線和曲線 */
const LINE={s:['M10 80L90 20','M10 50H90','M50 8V92','M15 15L85 85','M8 62L92 40'],c:['M8 60Q30 5 50 50T92 40','M12 80Q50-20 88 80','M50 50q10-14 20 0t-20 20-34-20 34-36 42 30','M10 30q20 60 40 20t40 20','M20 15q70 10 30 40t30 32']};
const ln=(t,d,c)=>svg(`<path d="${d}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,t==='s'?'直線':'曲線','face');
const curve=()=>{const w=one(['s','c']),o=w==='s'?'c':'s',n=R(2,3);return{key:'c'+w+n+Math.random(),t:'pick',cols:n,say:`哪一條是${w==='s'?'直直的直線':'彎彎的曲線'}？`,opts:shuf([{h:ln(w,one(LINE[w]),one(CO)[0]),ok:true},...pickN(LINE[o],n-1).map(d=>({h:ln(o,d,one(CO)[0]),ok:false}))]),tip:w==='s'?'直線沒有轉彎。用手指沿著它走走看。':'曲線會轉彎。用手指沿著它走走看。',tip2:w==='s'?'找一條一路直直走，都不轉彎的。':'找一條走起來會轉彎的。',why:w==='s'?'這條直直的，是直線':'這條彎彎的，是曲線'}};
/* 高矮、厚薄、遠近 */
const tree=(h,l)=>`<svg class="face" viewBox="0 0 100 180" role="img" aria-label="${l}"><path d="M0 172h100v8H0z" fill="#7b3f17"/><path d="M44 ${172-h*.4}h12V172H44z" fill="#9c5726"/><path d="M50 ${172-h}L${50-30} ${172-h*.3}h60z" fill="#4c9a3f"/><path d="M50 ${172-h}l30 ${h*.7}H58z" fill="#39782f"/></svg>`;
const book=(h,c)=>S(100,`<path d="M20 ${96-h}h250v${h}H20z" fill="#fff" stroke="#b9c4c2" stroke-width="2"/><path d="M14 ${92-h}h262v8H14zM14 90h262v8H14z" fill="${c[0]}"/><path d="M14 ${92-h}h14v${h+6}H14z" fill="${c[1]}"/>`,c[2]+'的書');
const tall=()=>{const n=R(2,3),h=pickN([60,90,125,160],n),b=R(0,1),t=b?Math.max(...h):Math.min(...h);return{key:'t'+b+n,t:'pick',cols:n,say:`哪一棵樹${n===2?'比較':'最'}${b?'高':'矮'}？`,opts:h.map(x=>({h:tree(x,'樹'),ok:x===t})),tip:'它們都站在地上。看看樹的頂端，誰在上面？',tip2:b?'樹頂最上面的，就是最高的。':'樹頂最下面的，就是最矮的。',why:`這棵樹${n===2?'比較':'最'}${b?'高':'矮'}`}};
const thick=()=>{const h=pickN([12,34,58,78],2),c=pickN(CO,2),b=R(0,1),t=b?Math.max(...h):Math.min(...h);return{key:'k'+b,t:'pick',cols:1,say:`哪一本書比較${b?'厚':'薄'}？`,opts:h.map((x,i)=>({h:book(x,c[i]),ok:x===t})),tip:'看看書的旁邊，白白的紙，哪一本比較多？',tip2:b?'紙比較多的，就是比較厚的。':'紙比較少的，就是比較薄的。',why:`${c[h.indexOf(t)][2]}的書比較${b?'厚':'薄'}`}};
const far=()=>{const a=pickN(Object.keys(ANIMAL),3),x=shuf([110,175,242]),b=R(0,1),t=b?Math.max(...x):Math.min(...x);return{key:'f'+b,t:'pick',cols:3,stage:S(110,`<path d="M0 84h300v26H0z" fill="#e2c48e"/><path d="M8 84V46l32-26 32 26v38z" fill="#ffcb3d"/><path d="M0 50l40-34 40 34-6 7-34-28L6 57z" fill="#d23c2b"/><path d="M31 56h18v28H31z" fill="#7b3f17"/>${a.map((k,i)=>`<svg x="${x[i]-4}" y="38" width="58" height="58" viewBox="0 0 100 100">${ANIMAL[k][1]}</svg>`).join('')}`,'房子和三隻小動物'),say:`誰離房子最${b?'遠':'近'}？`,opts:a.map((k,i)=>({h:face(k),ok:x[i]===t})),tip:'從房子出發，用手指走到每隻小動物那邊。',tip2:b?'走最久才會到的，就是最遠的。':'最快走到的，就是最近的。',why:`${ANIMAL[a[x.indexOf(t)]][0]}離房子最${b?'遠':'近'}`}};
const L=[
 {id:'g1a-2-1',n:'哪個比較長',st:'pig',pic:UPIC['g1a-2'],make:()=>mixq([longer(2),longer(3),shift,bend,order])},
 {id:'g1a-2-2',n:'直線和曲線',st:'frog',pic:ln('s',LINE.s[0],'#d23c2b').replace('face','ob')+ln('c',LINE.c[0],'#2f86c9').replace('face','ob'),make:()=>mixq([curve])},
 {id:'g1a-2-3',n:'高矮、厚薄、遠近',st:'dog',pic:tree(80,'矮樹').replace('class="face"','width="44"')+tree(160,'高樹').replace('class="face"','width="44"'),make:()=>mixq([tall,thick,far,tall,far])}];
L.prize='fox';unit('g1a-2',L);
}
