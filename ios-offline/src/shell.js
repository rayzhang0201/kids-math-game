/* 離線外殼：註冊快取、告訴大人現在能不能離線。遊戲本身不知道有這一段。 */
{
const V='__VERSION__',bar=document.getElementById('net'),app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const show=(t,b,f)=>{bar.hidden=false;bar.replaceChildren(Object.assign(document.createElement('span'),{textContent:t}));if(b)bar.append(Object.assign(document.createElement('button'),{textContent:b,onclick:f}))};
const get=k=>{try{return localStorage.getItem(k)}catch(e){}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* 真的去看檔案在不在手機裡，不是只看有沒有註冊 */
const saved=async()=>{const n='math-street-'+V;if(!await caches.has(n))return false;const c=await caches.open(n);return(await Promise.all(['index.html','huninn.woff2'].map(f=>c.match(new URL(f,location).href)))).every(Boolean)};
const ready=()=>{if(!app)return show('下載好了。請按 Safari 的分享鈕，選「加入主畫面」，再從主畫面打開一次');
 if(get('math-street-seen')!==V)show('可以離線玩了！版本 '+V,'知道了',()=>{set('math-street-seen',V);bar.hidden=true});else bar.hidden=true};
const bad=()=>show('離線檔還沒下載完成。請連上網路，再重新打開');
if(!('serviceWorker'in navigator))show('這個網址不能離線使用，請用 https 網址，以 Safari 打開');
else(async()=>{
 const had=!!navigator.serviceWorker.controller;
 if(await saved())ready();else show('正在下載離線檔，請先不要關網路');
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)show('有新版本了','更新',()=>location.reload())});
 try{const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready;
  for(let i=0;i<40&&!await saved();i++)await new Promise(f=>setTimeout(f,500));
  if(!had)await saved()?ready():bad();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
 }catch(e){if(!await saved())bad()}
 navigator.storage?.persist?.().catch(()=>{});
})();
}
