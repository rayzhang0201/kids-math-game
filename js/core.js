/* 共用工具：亂數、語音、音效、出題小幫手、單元登錄。每個單元檔只需要呼叫 unit(...)。 */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},one=a=>a[R(0,a.length-1)],rng=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i),rep=(v,n)=>Array(n).fill(v);
const pickN=(a,n)=>shuf(a).slice(0,n);

/* 語音 */
const tts='speechSynthesis'in self;let U;
const say4=t=>t.replace(/～/g,'到').replace(/ ?\+ ?/g,'加').replace(/ ?− ?/g,'減').replace(/ ?= ?/g,'，等於').replace(/(^|[^0-9第])2(?=[個條輛枝根隻盤本張棵點天排串組塊])/g,'$1兩');
const speak=t=>{try{speechSynthesis.cancel();const u=U=new SpeechSynthesisUtterance(say4(t)),v=speechSynthesis.getVoices().find(x=>/^zh[-_]TW/i.test(x.lang));if(v)u.voice=v;u.lang='zh-TW';u.rate=.85;speechSynthesis.speak(u)}catch(e){}};
let ac;const tone=(...f)=>{try{ac=ac||new AudioContext();ac.resume();f.forEach((h,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}};

/* 畫面小零件 */
const many=(k,n,c=5)=>`<span class="objs" style="--c:${Math.min(c,Math.max(n,1))}">${rep(thing(k),n).join('')}</span>`;
const face=k=>`<span class="face">${animal(k)}</span>`;
const DOT=svg('<circle cx="50" cy="53" r="38" fill="#a52b1d"/><circle cx="50" cy="48" r="38" fill="#d23c2b"/><ellipse cx="38" cy="34" rx="10" ry="7" fill="#f08a7d"/>','圓片','ob');

/* 選項：digits(正確答案, 範圍) 會做出不重複的數字按鈕 */
const digits=(ans,lo,hi,n=4)=>{const w=rng(lo,hi).filter(x=>x!==ans).sort((a,b)=>Math.abs(a-ans)-Math.abs(b-ans)||Math.random()-.5).slice(0,n+1);return[ans,...pickN(w,n-1)].sort((a,b)=>a-b).map(x=>({h:''+x,ok:x===ans}))};
/* 從幾種題型輪流出 n 題，同一關不重複。題型函式要回傳一個純資料的題目 */
const mixq=(fns,n=5)=>{const o=[],seen=new Set,f=shuf(fns);for(let t=0;o.length<n&&t<400;t++){const q=f[o.length%f.length](),k=q.key||q.say;if(!seen.has(k)||t>300){seen.add(k);o.push(q)}}return o};

/* 單元登錄。levels: {id, n 名稱, pic, st 貼紙代號, make()} */
const UNITS={};
/* dress 換裝主題：最後一個動物給小挑戰。例 'chef bear pig dog' */
const unit=(id,levels,dress)=>{
 if(dress){const[d,...a]=dress.split(' ');levels.forEach((l,i)=>l.st=d+':'+a[i]);levels.prize=d+':'+a[levels.length]}
 levels.forEach(l=>{const m=l.make;l.make=()=>PAD.mix(m())});/* 每關最多 2 題改成手寫 */
 const src=[...levels];
 levels.push({id:id+'-x',n:'小挑戰',st:levels.prize,pic:'<svg class="ob big" viewBox="0 0 100 100">'+ITEM[22][1]+'</svg>',make:()=>{const o=[];for(let i=0;o.length<8;i++){const l=src[i%src.length],q=one(l.make());if(!o.some(x=>(x.key||x.say)===(q.key||q.say))||i>60)o.push(q)}return shuf(o)}});
 UNITS[id]=levels};
