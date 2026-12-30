/* 角色：名字、大頭貼、各自的貼紙和紀錄，全部存在這台裝置，不會上傳。
   做法和冰雪動物拼圖相同。畫面用 USERS.mount(元素, 選好角色後要做的事) 顯示。 */
{
const KEY='math-street-v1',COIN='kam-a-tiam-v1',UKEY=KEY+'-users',MAX=12;
/* 存檔；存不進去時（例如私密瀏覽）至少這次玩得下去 */
const mem={},rd=k=>{try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(e){}return mem[k]??null};
const wr=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const rm=k=>{delete mem[k];try{localStorage.removeItem(k)}catch(e){}};
/* 加角色以前的紀錄存在 KEY 和 COIN，會交給第一個建立的角色（原檔留著不刪） */
let US=rd(UKEY)||{cur:null,list:[],old:false};
const kid=id=>US.list.find(u=>u.id===id),kinds=(a,b)=>Object.values(a?.cnt||{}).filter(Boolean).length+Object.values(b?.stars||{}).filter(x=>x===3).length;
const count=id=>kinds(rd(KEY+':'+id),rd(COIN+':'+id)),played=o=>o&&(Object.keys(o.cnt||{}).length||Object.keys(o.stat||{}).length||Object.keys(o.stars||{}).length||o.pts);
const old=()=>US.old?null:[rd(KEY),rd(COIN)],hasOld=()=>!!old()?.some(played);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* 食物貼圖：[代號, 名字, 底色, 圖案] */
const el=(x,y,rx,ry,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${t}/>`,L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,P=(d,f,t='')=>`<path d="${d}" fill="${f}" ${t}/>`;
const face=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${el(-10,0,3.4,4,'#1b2340')}${el(10,0,3.4,4,'#1b2340')}${el(-8.9,-1.4,1.2,1.2,'#fff')}${el(11.1,-1.4,1.2,1.2,'#fff')}${el(-17,6,4,2.6,'#ff8f9b')}${el(17,6,4,2.6,'#ff8f9b')}${L('M-4 5q4 5 8 0','#1b2340',2.4)}</g>`;
const leaf=(x,y,r=0,c='#4faf5a')=>`<path d="M0 0Q4-14 20-12Q16 2 0 0Z" transform="translate(${x} ${y}) rotate(${r})" fill="${c}"/>`;
const FOOD=[
['apple','蘋果','#d5f0d0',()=>L('M50 30Q50 20 55 14','#7a4b36',4)+leaf(53,24)+P('M50 32Q34 22 23 36Q14 54 27 74Q38 90 50 82Q62 90 73 74Q86 54 77 36Q66 22 50 32Z','#e8434f')+el(33,43,5,9,'#ff8088','transform="rotate(25 33 43)"')+face(50,56)],
['strawberry','草莓','#ffe3e6',()=>P('M50 90Q18 68 20 42Q24 28 50 30Q76 28 80 42Q82 68 50 90Z','#f0525e')+P('M50 34L30 40L34 27L22 22L40 20L50 10L60 20L78 22L66 27L70 40Z','#4faf5a')+[[32,48],[68,48],[36,70],[64,70],[50,78],[50,43]].map(a=>el(a[0],a[1],1.6,2.6,'#ffe08a')).join('')+face(50,57)],
['watermelon','西瓜','#fff0c2',()=>P('M10 38H90Q86 84 50 86Q14 84 10 38Z','#3f9d56')+P('M16 38H84Q80 77 50 79Q20 77 16 38Z','#eaf7d0')+P('M21 38H79Q75 72 50 73Q25 72 21 38Z','#f0525e')+[[32,45],[68,45],[42,68],[58,68]].map(a=>el(a[0],a[1],1.8,3,'#1b2340')).join('')+face(50,53)],
['banana','香蕉','#d8effb',()=>P('M66 10L76 12Q92 56 60 80Q38 94 18 80Q14 74 20 71Q52 68 66 10Z','#ffd34d')+P('M76 12Q92 56 60 80Q38 94 18 80Q58 82 72 36Z','#f5b52a')+P('M64 6H77L76 16L65 14Z','#7a4b36')+face(56,60,.72)],
['orange','橘子','#dff3d4',()=>el(50,55,34,32,'#ff9a2e')+el(36,40,7,5,'#ffbd70')+el(50,24,4,3,'#7a4b36')+leaf(52,24)+leaf(48,24,-75)+[[28,66],[72,66],[50,80],[40,76],[62,77]].map(a=>el(a[0],a[1],1.3,1.3,'#e57d18')).join('')+face(50,56)],
['grape','葡萄','#fff3c9',()=>L('M50 24V12L60 9','#7a4b36',4)+leaf(52,20,10)+[[29,38],[50,34],[71,38],[36,57],[64,57],[50,52],[42,74],[58,74],[50,88]].map((a,i)=>el(a[0],a[1],12.5,12.5,i%2?'#8c5fd0':'#7a4cc0')+el(a[0]-4,a[1]-5,3,3,'#b795e8')).join('')+face(50,52)],
['peach','水蜜桃','#e3f1fb',()=>P('M50 24Q20 18 16 50Q18 78 50 88Q82 78 84 50Q80 18 50 24Z','#ffb0a0')+P('M50 24Q80 18 84 50Q82 78 50 88Q74 60 50 24Z','#ff9488')+leaf(50,24,8)+leaf(50,24,-80,'#6cc276')+face(48,56)],
['pineapple','鳳梨','#ffe1d6',()=>P('M50 36L26 22L40 20L34 6L48 14L50 2L52 14L66 6L60 20L74 22Z','#3f9d56')+el(50,62,27,30,'#ffc83d')+L('M28 50L58 90M27 66L48 91M40 35L74 78M72 50L42 90M73 66L52 91M60 35L26 78','#eda621',2.2)+el(50,62,19,12,'#ffc83d')+face(50,61,.9)],
['onigiri','飯糰','#ffd9c7',()=>P('M50 12Q58 12 64 23L86 66Q92 82 76 84H24Q8 82 14 66L36 23Q42 12 50 12Z','#fff')+P('M34 62H66V85H34Z','#29443f')+P('M34 62H40V85H34Z','#3a5b54')+face(50,48)],
['hotdog','熱狗','#d3f0ea',()=>`<g transform="rotate(-14 50 54)">${P('M14 44Q14 30 30 30H70Q86 30 86 44V54H14Z','#e9a75c')}<rect x="5" y="40" width="90" height="25" rx="12.5" fill="#d9503f"/>${L('M15 47q6-6 11 0t11 0t11 0t11 0t11 0t11 0','#ffd34d',4)}${P('M12 58H88Q88 80 70 80H30Q12 80 12 58Z','#f5bf78')}${face(50,67,.85)}</g>`],
['burger','漢堡','#d9ecff',()=>P('M14 46Q16 16 50 16Q84 16 86 46Z','#e9a04d')+[[36,27],[50,22],[64,27]].map(a=>el(a[0],a[1],3,1.8,'#fff3d6')).join('')+`<rect x="11" y="56" width="78" height="13" rx="6" fill="#7a4030"/>`+P('M12 52H88L74 63L64 53L52 62L40 53L28 62Z','#ffd34d')+L('M13 50q6 7 12 0t12 0t12 0t12 0t12 0t12 0','#5cb85c',6)+P('M14 69H86Q86 86 70 86H30Q14 86 14 69Z','#e9a04d')+face(50,36,.85)],
['donut','甜甜圈','#dcf3e4',()=>el(50,52,38,36,'#d9964f')+P('M50 17Q86 18 86 50Q82 60 76 70Q66 66 62 78Q52 74 42 82Q36 72 26 74Q22 62 14 54Q12 18 50 17Z','#ff8fb3')+el(50,40,10,8,'#dcf3e4')+[[26,40,'#fff'],[70,30,'#ffd34d'],[34,26,'#7fd7e8'],[76,50,'#fff'],[22,54,'#ffd34d'],[60,24,'#fff']].map(a=>el(a[0],a[1],3.6,1.700,a[2],`transform="rotate(${a[0]*5} ${a[0]} ${a[1]})"`)).join('')+face(50,61,.9)],
['icecream','冰淇淋','#e4e0fa',()=>P('M30 52H70L52 95Q50 98 48 95Z','#e9a75c')+L('M36 62L54 84M44 56L60 76M64 62L46 84M56 56L40 76','#c98440',2)+el(50,38,28,26,'#fff1dc')+P('M22 44Q26 60 34 50Q40 62 50 52Q60 62 66 50Q74 60 78 44Q78 30 50 32Q22 30 22 44Z','#fff1dc')+P('M23 34Q28 12 50 12Q72 12 77 34Q68 42 62 32Q54 42 46 32Q36 42 23 34Z','#8a5238')+el(50,10,6,6,'#e8434f')+face(50,45,.85)],
['pudding','布丁','#d2ecf7',()=>el(50,84,42,7,'#fff')+P('M28 30H72L84 80Q50 90 16 80Z','#ffd873')+P('M28 30Q50 20 72 30L75 44Q68 52 62 43Q54 54 46 43Q36 52 25 44Z','#9a5429')+el(50,27,22,5,'#b56a38')+face(50,62)],
['sushi','蝦壽司','#fbe7b8',()=>P('M16 58Q16 50 26 50H74Q84 50 84 58V74Q84 84 72 84H28Q16 84 16 74Z','#fff')+P('M8 54Q8 28 42 26Q72 24 80 38L95 30L91 44L96 54L82 52Q50 48 26 60Q10 64 8 54Z','#ff9a6b')+L('M26 32Q22 44 28 56M42 27Q38 40 44 51M58 27Q55 38 60 48','#fff',4.500)+face(50,69,.85)],
['toast','吐司','#f3dcf0',()=>P('M20 44Q8 38 14 26Q22 14 50 14Q78 14 86 26Q92 38 80 44V78Q80 86 72 86H28Q20 86 20 78Z','#c98440')+P('M26 42Q16 36 21 28Q28 20 50 20Q72 20 79 28Q84 36 74 42V74Q74 80 68 80H32Q26 80 26 74Z','#ffe9c2')+`<rect x="40" y="25" width="20" height="14" rx="4" fill="#ffd34d" transform="rotate(-8 50 32)"/>`+face(50,57)]
];
const avatar=a=>{if(a?.startsWith('data:image/'))return`<img src="${esc(a)}" alt="">`;const f=FOOD.find(x=>'f:'+x[0]===a)||FOOD[0];return`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${f[2]}"/><g transform="translate(50 50) scale(.8) translate(-50 -51)">${f[3]()}</g></svg>`};
const line=d=>`<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,PEN='M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',PLUS='M12 5v14M5 12h14',CAM='M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.500 3.500 0 1 0 .01 0z';

let box=null,done=null,pen=false,ED=null;
const $=s=>box.querySelector(s),quiet=()=>!!(US.cur&&rd(KEY+':'+US.cur)?.mute),talk=t=>quiet()||speak(t),beep=(...f)=>quiet()||tone(...f);/* 跟著目前角色的聲音設定 */
/* 誰要玩 */
const who=still=>{ED=null;if(!US.list.length)return edit();
 box.innerHTML=`<main><div class="top"><h1>${pen?'要改誰？':'誰要玩？'}</h1><button class="btn ${pen?'alt':'plain'}" id="pen" data-u="pen" aria-pressed="${pen}">${line(PEN)}修改</button></div>
 <div id="people">${US.list.map(u=>`<button data-u="go:${u.id}"><span class="av">${avatar(u.av)}</span><b>${esc(u.name)}</b><small>貼紙 ${count(u.id)} 種</small></button>`).join('')}${US.list.length<MAX?`<button data-u="add" id="addUser"><span class="av add">${line(PLUS)}</span><b>新增角色</b></button>`:''}</div></main>`;
 if(!still)talk(pen?'要改誰？':'誰要玩呢？')};
/* 新增或修改。draft：換新版時帶回還沒存的內容 */
const edit=(u,draft)=>{ED={id:u?.id||null,name:u?.name||'',av:u?.av||'f:'+one(FOOD)[0],img:null,...draft};const n=US.list.length?0:kinds(...(old()||[]));
 box.innerHTML=`<main><div class="top">${US.list.length?`<button class="btn plain" type="button" data-u="list" aria-label="回到角色">${line('M15 5l-7 7 7 7')}</button>`:''}<h1>${ED.id?'修改角色':'新增角色'}</h1></div>
 <form class="card" id="uform" autocomplete="off"><div id="pv"></div><label id="crop" hidden>拖曳照片可以移動，拉桿可以放大<input id="zoom" type="range" min="1" max="4" step="0.01" value="1"></label>
 <label class="btn plain" id="pick">${line(CAM)}上傳照片<input id="photo" type="file" accept="image/*"></label>
 <div id="foods" role="group" aria-label="選一個貼圖">${FOOD.map(f=>`<button type="button" data-u="food:${f[0]}" aria-label="${f[1]}">${avatar('f:'+f[0])}</button>`).join('')}</div>
 <label>名字<input id="uname" type="text" maxlength="10" placeholder="例如：小安" enterkeyhint="done" value="${esc(ED.name)}"></label>
 ${!US.list.length&&hasOld()?`<p id="keep">之前玩的紀錄${n?`和 ${n} 種貼紙`:''}，會給這個角色</p>`:''}<p id="umsg" role="alert"></p>
 <button class="btn" id="uok" type="submit">${ic('ok')}完成</button>
 ${ED.id?`<button class="kill" type="button" data-u="kill">刪除這個角色</button><div id="sure" hidden><p></p><button class="btn plain" type="button" data-u="keep">不刪除</button><button class="btn" type="button" data-u="yes">確定刪除</button></div>`:''}</form></main>`;
 $('#uname').oninput=e=>{ED.name=e.target.value};$('#uform').onsubmit=e=>{e.preventDefault();store()};
 $('#photo').onchange=photo;$('#zoom').oninput=e=>{if(!ED.img)return;const z=+e.target.value,r=z/ED.z;ED.x=128-(128-ED.x)*r;ED.y=128-(128-ED.y)*r;ED.z=z;pic()};
 let p=null;const v=$('#pv');v.onpointerdown=e=>{if(ED.img){p=[e.clientX,e.clientY];v.setPointerCapture(e.pointerId)}};
 v.onpointermove=e=>{if(!p||!ED.img)return;const k=256/v.clientWidth;ED.x+=(e.clientX-p[0])*k;ED.y+=(e.clientY-p[1])*k;p=[e.clientX,e.clientY];pic()};v.onpointerup=v.onpointercancel=()=>p=null;
 pic();scrollTo(0,0)};
const pic=()=>{box.querySelectorAll('#foods button').forEach(b=>b.setAttribute('aria-pressed',!ED.img&&'food:'+ED.av.slice(2)===b.dataset.u));$('#crop').hidden=!ED.img;
 if(!ED.img){$('#pv').innerHTML=avatar(ED.av);return}
 let c=$('#pv canvas');if(!c){$('#pv').innerHTML='<canvas width="256" height="256"></canvas>';c=$('#pv canvas')}
 const m=ED.img,k=256/Math.min(m.width,m.height)*ED.z,w=m.width*k,h=m.height*k;ED.x=Math.min(0,Math.max(256-w,ED.x));ED.y=Math.min(0,Math.max(256-h,ED.y));
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);g.drawImage(m,ED.x,ED.y,w,h)};
/* 照片先縮小再用；最後只存 256×256 */
const photo=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image(),u=URL.createObjectURL(f),ed=ED;$('#umsg').textContent='';
 im.onerror=()=>{URL.revokeObjectURL(u);if(ED===ed)$('#umsg').textContent='這張照片打不開，換一張試試'};
 im.onload=()=>{URL.revokeObjectURL(u);if(ED!==ed||!im.width)return;const k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,im.width*k);c.height=Math.max(1,im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  const s=256/Math.min(c.width,c.height);ED.img=c;ED.z=1;ED.x=(256-c.width*s)/2;ED.y=(256-c.height*s)/2;$('#zoom').value=1;pic()};im.src=u};
const draftAv=()=>ED.img?$('#pv canvas').toDataURL('image/jpeg',.85):ED.av;
const store=()=>{const av=draftAv(),name=ED.name.trim().slice(0,10)||(FOOD.find(f=>'f:'+f[0]===av)||[0,'小朋友'])[1],next=JSON.parse(JSON.stringify(US)),fresh=!ED.id,id=ED.id||Date.now().toString(36)+R(0,1295).toString(36);
 if(fresh){next.list.push({id,name,av});next.cur=id;if(!US.list.length&&hasOld()){const[a,b]=old();if(a)wr(KEY+':'+id,a);if(b)wr(COIN+':'+id,b)}next.old=true}else Object.assign(next.list.find(u=>u.id===id),{name,av});
 if(!wr(UKEY,next)&&av.startsWith('data:')){mem[UKEY]=US;$('#umsg').textContent='這台裝置存不下這張照片，請改選貼圖';return}
 US=next;document.activeElement?.blur();beep(660,880);if(fresh){leave();talk(`${name}，你好！選一間店來玩吧！`)}else{pen=false;who(true)}};
const leave=()=>{ED=null;pen=false;box.innerHTML='';done()};
const A={
 pen(){pen=!pen;beep(520);who()},add(){edit()},list(){who(true)},
 go(id){const u=kid(id);if(pen)return edit(u);US.cur=id;wr(UKEY,US);beep(660,880);leave();talk(u.name+'，歡迎回來！')},
 food(k){ED.av='f:'+k;ED.img=null;pic();beep(600);talk(FOOD.find(f=>f[0]===k)[1])},
 kill(){const u=kid(ED.id);$('#sure p').textContent=`要刪除「${u.name}」嗎？${count(u.id)} 種貼紙和所有紀錄會一起刪除，不能復原。`;$('#sure').hidden=false;$('.kill').hidden=true;$('#sure').scrollIntoView({block:'nearest'})},
 keep(){$('#sure').hidden=true;$('.kill').hidden=false},
 yes(){const id=ED.id;rm(KEY+':'+id);rm(COIN+':'+id);US.list=US.list.filter(u=>u.id!==id);if(US.cur===id)US.cur=null;wr(UKEY,US);who(true)}
};
self.USERS={rd,wr,avatar,esc,me:()=>kid(US.cur),key:()=>KEY+':'+US.cur,coinKey:()=>COIN+':'+US.cur,
 draft:()=>ED&&{id:ED.id,name:ED.name,av:draftAv()},
 mount(el,f,d){box=el;done=f;if(!el.dataset.on){el.dataset.on=1;el.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const[k,v]=b.dataset.u.split(':');A[k](v)})}
  if(d)edit(kid(d.id),{...d,id:kid(d.id)?d.id:null});else who()}};
}
