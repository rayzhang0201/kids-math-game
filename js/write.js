/* 手寫題。題目 t:'write'（寫答案）或 t:'trace'（描數字），n 是答案，boxes 格數，u 單位。
   辨識在裝置裡做，不用網路。看不清楚不算錯；看得懂也會先請孩子確認，才算作答。 */
const PAD=(()=>{
const ABC=atob,net=DIGITNET.map(({n,s,b})=>{const t=ABC(b),a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=(t.charCodeAt(i)<<24>>24)*s;return a});
/* 筆劃 → 28×28，和 tools/train_digits.py 的 raster 相同 */
const raster=ink=>{const all=ink.flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,k=19/Math.max(w,h,1e-6),r=1.6;
 const paint=(ox,oy)=>{const g=new Float32Array(784).fill(1e9);for(const s of ink){const P=s.map(([x,y])=>[(x-x0)*k+ox,(y-y0)*k+oy]);for(let i=0;i<Math.max(1,P.length-1);i++){const[a,b]=P[i],[c,d]=P[i+1]||P[i],vx=c-a,vy=d-b,L=Math.max(vx*vx+vy*vy,1e-9);
  for(let y=0;y<28;y++)for(let x=0;x<28;x++){const t=Math.min(1,Math.max(0,((x-a)*vx+(y-b)*vy)/L)),e=Math.hypot(x-a-t*vx,y-b-t*vy);if(e<g[y*28+x])g[y*28+x]=e}}}
  return g.map(e=>Math.min(1,Math.max(0,r-e+.5)))};
 const ox=(28-w*k)/2,oy=(28-h*k)/2,g=paint(ox,oy);let m=0,mx=0,my=0;g.forEach((v,i)=>{m+=v;mx+=v*(i%28);my+=v*(i/28|0)});return paint(ox+Math.round(13.5-mx/m),oy+Math.round(13.5-my/m))};
const conv=(x,n,c,w,b,k,o)=>{const N=(n-k>>1)+1,y=new Float32Array(N*N*o);for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let q=0;q<o;q++){let s=b[q];for(let u=0;u<k;u++)for(let v=0;v<k;v++)for(let p=0;p<c;p++)s+=x[((i*2+u)*n+j*2+v)*c+p]*w[((u*k+v)*c+p)*o+q];y[(i*N+j)*o+q]=s>0?s:0}return y};
const full=(x,w,b,o,relu)=>{const y=new Float32Array(o);for(let q=0;q<o;q++){let s=b[q];for(let i=0;i<x.length;i++)s+=x[i]*w[i*o+q];y[q]=relu&&s<0?0:s}return y};
const logits=g=>full(full(conv(conv(g,28,1,net[0],net[1],5,10),12,10,net[2],net[3],3,20),net[4],net[5],56,true),net[6],net[7],11);
/* 回傳 0～9；看不清楚回傳 null */
const read=ink=>{const l=logits(raster(ink)),m=Math.max(...l),e=[...l].map(x=>Math.exp(x-m)),s=e.reduce((a,b)=>a+b),i=l.indexOf(m);return i<10&&1/s>.5?i:null};

/* 描寫用的字形：把每一筆變成密密的點 */
const curve=p=>{if(p.length===2)return rng(0,8).map(i=>p[0].map((v,d)=>v+(p[1][d]-v)*i/8));const e=(a,b)=>a.map((v,i)=>2*v-b[i]),q=[e(p[0],p[1]),...p,e(p.at(-1),p.at(-2))],o=[];for(let i=1;i<q.length-2;i++)for(let t=0;t<1;t+=1/9)o.push([0,1].map(d=>{const[a,b,c,f]=[q[i-1][d],q[i][d],q[i+1][d],q[i+2][d]];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-f)*t*t+(3*b-a-3*c+f)*t*t*t)}));o.push(p.at(-1));return o};
const shape4=d=>STROKES[d].map(s=>s.flatMap(curve));
/* 有沒有跟著虛線：虛線大多有走到，而且沒有亂畫 */
const near=(p,A)=>Math.min(...A.map(a=>Math.hypot(a[0]-p[0],a[1]-p[1])));
const dense=ink=>ink.flatMap(s=>s.flatMap((p,i)=>{const q=s[i+1];if(!q)return[p];const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/3)||1;return rng(0,n-1).map(k=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])}));
const follow=(ink,d)=>{const T=shape4(d).flat(),I=dense(ink);if(!I.length)return false;return T.filter(p=>near(p,I)<13).length/T.length>.85&&I.filter(p=>near(p,T)>17).length/I.length<.2};

const L=d=>`<svg class="wi" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,ERASE=L('M8 20l-5-5L14 4l6 6-10 10zM9 9l6 6M9 20h12'),OK=L('M4 13l5 5L20 6'),KEYS=L('M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z');
/* 會寫的題目：答案是數字的選擇題 → 手寫題；不能改就回傳 null */
const from=q=>{if(q.t!=='pick'||/哪一個數字/.test(q.say))return null;const re=/^(\d+)(點|月)?$/,m=q.opts.map(o=>re.exec(o.h));if(!m.every(Boolean))return null;const a=m[q.opts.findIndex(o=>o.ok)],n=+a[1];if(n>99)return null;const{opts,cols,...r}=q;return{...r,t:'write',n,u:a[2]||'',boxes:m.some(x=>x[1]>9)?2:1,say:q.say+'寫寫看。'}};
/* 每 5 題最多換成 max 題手寫 */
const mix=(qs,max=2,f=from)=>{let k=max-qs.filter(q=>q.t==='write'||q.t==='trace').length;for(const i of shuf(rng(0,qs.length-1))){if(k<=0)break;const w=f(qs[i]);if(w){qs[i]=w;k--}}return qs};
const trace=(a,b)=>()=>{const n=R(a,b);return{key:'tr'+n,t:'trace',n,boxes:n>9?2:1,say:`跟著虛線，寫寫看${n}。`,why:`這就是${n}`}};
const hear=(a,b)=>()=>{const n=R(a,b);return{key:'he'+n,t:'write',n,u:'',boxes:b>9?2:1,say:tts?'聽一聽，寫出這個數字。':`請寫出${n}。`,v:`請寫出${n}。`,tip:`再聽一次。${n}，怎麼寫呢？`,why:`這就是${n}`}};

/* st：{ink:[每格的筆劃], ask, re 重寫次數, keys 按的數字, msg}，是純資料，重畫畫面時可以接著寫 */
const mount=(el,st,q,{done,guide,answer,talk,beep})=>{
 const B=q.boxes,ds=String(q.n).padStart(B,' ').split(''),guided=q.t==='trace'||guide;st.ink??=rep(0,B).map(()=>[]);
 const say=t=>{st.msg=t;talk(t);view()},clean=()=>{st.ink=rep(0,B).map(()=>[]);st.ask=null};
 const view=()=>{const ask=st.ask!=null,keys=st.keys!=null;
  el.innerHTML=`<div class="wb">${keys?`<output>${st.keys||'&nbsp;'}</output>`:rng(0,B-1).map(i=>`<canvas class="${B>1?'w2':''}" aria-label="寫字格"></canvas>`).join('')}${q.u?`<b>${q.u}</b>`:''}</div>${st.msg&&!done?`<p>${st.msg}</p>`:''}`+(done?'':
   ask?`<div class="wc"><button class="btn" data-w="yes">${OK}對</button><button class="btn alt" data-w="again">${ERASE}重寫</button></div>`:
   keys?`<div class="wk">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-w="k${k}">${k}</button>`).join('')}</div><div class="wc"><button class="btn plain" data-w="del">${ERASE}擦掉</button><button class="btn" data-w="ok">${OK}我好了</button></div>`:
   `<div class="wc"><button class="btn plain" data-w="clear">${ERASE}擦掉</button><button class="btn" data-w="ok">${OK}我好了</button>${st.re>1&&!guided?`<button class="btn plain" data-w="keys">${KEYS}用按的</button>`:''}</div>`);
  el.querySelectorAll('canvas').forEach((c,i)=>{c.width=c.height=Math.round(c.clientWidth*2)||400;const g=c.getContext('2d'),k=c.width/100;
   const path=(P,w,col,dash=[])=>{g.lineCap=g.lineJoin='round';g.lineWidth=w*k;g.strokeStyle=col;g.setLineDash(dash.map(x=>x*k));g.beginPath();P.forEach(([x,y],j)=>j?g.lineTo(x*k,y*k):g.moveTo(x*k,y*k));if(P.length===1)g.lineTo(P[0][0]*k+.1,P[0][1]*k);g.stroke()};
   const paint=()=>{g.clearRect(0,0,c.width,c.height);path([[50,4],[50,96]],.5,'#c5d6d3',[2,3]);path([[4,50],[96,50]],.5,'#c5d6d3',[2,3]);
    if(guided&&!done&&ds[i]!==' '){const T=shape4(ds[i]);T.forEach(s=>path(s,9,'#dbe9e6'));T.forEach(s=>path(s,1.6,'#5f8b86',[3,4]));T.forEach((s,j)=>{const[x,y]=s[0];g.fillStyle='#d23c2b';g.beginPath();g.arc((x+(j?7:0))*k,y*k,5*k,0,7);g.fill();g.fillStyle='#fff';g.font=`${7*k}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(j+1,(x+(j?7:0))*k,(y+.4)*k)})}
    st.ink[i].forEach(s=>path(s,6,'#17302f'))};paint();
   if(done||ask)return;let id=null;const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100].map(v=>Math.round(Math.min(99,Math.max(1,v))*10)/10)};
   c.onpointerdown=e=>{if(id!=null)return;e.preventDefault();id=e.pointerId;c.setPointerCapture(id);st.ink[i].push([at(e)]);paint()};
   c.onpointermove=e=>{if(e.pointerId!==id)return;const s=st.ink[i].at(-1);for(const v of e.getCoalescedEvents?.()||[e]){const p=at(v),l=s.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>1)s.push(p)}paint()};
   c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===id)id=null}})};
 const act={
  clear(){clean();st.msg='';beep(400);view()},again(){clean();st.re=(st.re||0)+1;st.msg='';beep(400);view()},
  keys(){clean();st.keys='';st.msg='';beep(520);view()},del(){st.keys=st.keys.slice(0,-1);beep(400);view()},
  yes(){const n=st.ask;st.ask=null;st.msg='';if(n!==q.n)clean();answer(n)},
  ok(){if(st.keys!=null){const n=+st.keys;if(!st.keys)return;if(n!==q.n)st.keys='';return answer(n)}const used=st.ink.filter(x=>x.length);if(!used.length)return say('用手指在格子裡寫寫看。');
   if(guided){if(ds.every((d,i)=>d===' '?!st.ink[i].length:follow(st.ink[i],d)))return answer(q.n);clean();return say('再描一次。從紅點開始，跟著虛線慢慢走。')}
   const r=st.ink.map(x=>x.length?read(x):'');if(r.includes(null)){clean();st.re=(st.re||0)+1;return say(B>1?'看不清楚，再寫一次。一個格子寫一個數字，寫大一點。':'看不清楚，再寫一次。寫大一點。')}
   st.ask=+r.join('');say(`你寫的是${st.ask}，對嗎？`)}};
 el.onclick=e=>{const w=e.target.closest('[data-w]')?.dataset.w;if(!w||done)return;if(/^k\d$/.test(w)){if(st.keys.length<B)st.keys+=w[1];beep(520);return view()}act[w]()};
 view()};
return{mount,mix,from,trace,hear,read,logits,raster,follow,shape4}})();
