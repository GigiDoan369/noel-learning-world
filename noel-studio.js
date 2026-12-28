/* Noel's Studio V1 — shared, original comic UI. Private data never lives in this bundle. */
import './firebase-config.js';
import { verifiedGoogleUser } from './shared-site-auth.js';
const sdkRoot = 'https://www.gstatic.com/firebasejs/11.10.0/';
const avatars = {Noel:'🎮',Momy:'👩🏻',LoftAi:'🐶'};
const gameLabels = {'travellers-journal':"Traveller's Journal",'math-mutts':'Math Mutts','mathlionaire':'Mathlionaire','math-rabbit-hole':'Rabbit Hole','math':'Math Kingdom','toan-viet':'Toán Việt','science':'Atlantis','khtn':'Natura Lab','ela':'ELA','ngu-van':'Language Legends','lich-su-dia-ly':'World Explorer','english-placement':'English Placement Quest','ancient-worlds':'Ancient Worlds','bomb-arena':'Bomb Arena','bomb-arena-online':'Bomb Arena Online','bomb-arena-relay':'Bomb Arena Relay','food-empire':'Food Empire','marketplace':'Marketplace','gdcd-hk1':'The Compass of Choices','world-explorer-ix':'World Explorer IX'};
const endpointPattern = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const css = `
:host{font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#26374b;color-scheme:light;display:block}
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
button,textarea,select{font:inherit;color:#18283b;color-scheme:light}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #287bcb;outline-offset:2px}
button:disabled{opacity:.48;cursor:default}
dialog{margin:0;max-width:none;max-height:none;position:fixed;inset:12px 12px 12px auto;width:min(430px,calc(100vw - 24px));height:auto;border:3px solid #26374b;border-radius:20px;overflow:hidden;padding:0;background:#fff9e9;color:#26374b;box-shadow:5px 6px 0 #26374b;z-index:100000;overscroll-behavior:contain;color-scheme:light}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:rgba(20,25,40,.25)}
.head{padding:15px 14px 12px;background:#ffda53;border-bottom:3px solid #26374b;display:flex;gap:9px;align-items:flex-start}
.head h2{font-size:23px;font-weight:1000;margin:0;letter-spacing:-.6px;line-height:1.1;color:#26374b;transform:rotate(-1deg)}
.sub{font-size:11px;font-weight:800;letter-spacing:.4px;margin:5px 0 0;color:#26374b}
.close{margin-left:auto;background:#fff9e9;border:2px solid #26374b;border-radius:10px;min-width:40px;min-height:40px;font-size:23px;font-weight:900;box-shadow:2px 2px 0 #26374b}
.toolbar{display:flex;align-items:center;gap:8px;background:#fff4ca;padding:8px 12px;border-bottom:2px solid #26374b;flex-wrap:wrap}
select{font-size:14px;font-weight:650;background:#fff;border:2px solid #26374b;min-height:36px;border-radius:10px;padding:5px 8px;min-width:100px;max-width:100%;-webkit-text-fill-color:#18283b}
.signed{margin-left:auto;font-size:12px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.thread{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;background:#fff9e9;background-image:radial-gradient(#d6b97755 .8px,transparent .8px);background-size:14px 14px;padding:14px 12px;scrollbar-color:#b8b0a2 transparent}
.empty{margin:auto;padding:24px 12px;max-width:260px;text-align:center;font-size:14px;font-weight:700;line-height:1.5}
.threadInner{display:flex;flex-direction:column;gap:14px}
.message{display:flex;align-items:flex-start;gap:8px;min-width:0}
.message.mine{flex-direction:row-reverse}
.avatar{display:grid;place-items:center;flex:0 0 35px;height:35px;background:#ffda53;border:2px solid #26374b;border-radius:50%;font-size:19px;box-shadow:1px 2px 0 #26374b}
.bubbleWrap{max-width:calc(100% - 47px);min-width:0}
.mine .bubbleWrap{display:flex;flex-direction:column;align-items:flex-end}
.meta{font-size:11px;font-weight:760;color:#42556b;line-height:1.3;margin:0 3px 4px;overflow-wrap:anywhere}
.mine .meta{text-align:right}
.bubble{font-size:15px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;color:#18283b;background:#fff;border:2px solid #26374b;border-radius:4px 15px 15px 15px;padding:9px 12px;box-shadow:2px 2px 0 #26374b;max-width:100%}
.message[data-sender=Noel] .bubble{background:#b9dfff}
.mine .bubble{border-radius:15px 4px 15px 15px}
.image{max-width:100%;max-height:240px;display:block;border-radius:8px;object-fit:contain;margin-top:6px;cursor:pointer}
.imageBtn,.more,.retry,.signin,.switch{font-size:13px;font-weight:800;background:#fff;border:2px solid #26374b;border-radius:9px;padding:7px 10px;min-height:34px;box-shadow:1px 2px 0 #26374b}
.more{align-self:center;margin:2px auto 5px}
.status{min-height:22px;padding:3px 12px;font-size:12px;font-weight:650;background:#fff9e9;color:#42556b}
.status.error{color:#932e34}
.composer{padding:10px 12px max(12px,env(safe-area-inset-bottom));border-top:2px solid #26374b;background:#fff4ca;display:flex;flex-direction:column;gap:6px}
.composerRow{display:flex;align-items:flex-end;gap:8px}
textarea{flex:1;min-width:0;max-height:108px;min-height:44px;resize:none;border:2px solid #26374b;border-radius:12px;padding:10px;background:#fff!important;color:#18283b!important;-webkit-text-fill-color:#18283b!important;caret-color:#1565c0!important;font-size:16px;line-height:1.35;opacity:1}
textarea::placeholder{color:#697788!important;-webkit-text-fill-color:#697788!important;opacity:1}
textarea:disabled{opacity:.65}
.attach,.send{width:44px;height:44px;display:grid;place-items:center;flex-shrink:0;background:#fff;border:2px solid #26374b;border-radius:12px;font-size:20px;box-shadow:2px 2px 0 #26374b}
.send{background:#ffda53}
.preview{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:800}
.preview img{width:52px;height:52px;object-fit:cover;border:2px solid #26374b;border-radius:8px}
.preview button{background:#fff;border:1px solid #26374b;border-radius:6px;min-height:32px}
.gate{flex:1;display:grid;place-content:center;justify-items:center;padding:25px;text-align:center;gap:12px}
.gate p{margin:0;line-height:1.5;font-size:15px}
.signin{background:#ffda53;min-height:44px;font-size:15px}
.switch{font-size:11px;min-height:32px;box-shadow:none}
@media (max-width:767px),(pointer:coarse) and (max-height:600px){
 dialog{inset:var(--studio-top,0px) 0 auto 0;width:100%;height:var(--studio-vh,100dvh);border-radius:0;border:0;box-shadow:none;max-height:none}
 .head{padding-top:max(12px,env(safe-area-inset-top));padding-left:max(14px,env(safe-area-inset-left));padding-right:max(14px,env(safe-area-inset-right))}
 .head h2{font-size:21px}
}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
`;

function el(tag, props={}, children=[]) {
 const n=document.createElement(tag);
 for(const [k,v] of Object.entries(props)) {
  if(k==='text') n.textContent=v;
  else if(k==='class') n.className=v;
  else if(k==='hidden') n.hidden=v;
  else if(k==='type') n.type=v;
  else n.setAttribute(k,String(v));
 }
 n.append(...children);
 return n;
}
function iconButton(label,text,cls) {
 return el('button',{type:'button',class:cls,'aria-label':label,title:label,text});
}
function niceGame(id) {return gameLabels[id] || String(id).split('-').map(w=>w[0]?.toUpperCase()+w.slice(1)).join(' ')}
function formatTime(iso) {
 const d=new Date(iso);
 return Number.isFinite(d.valueOf()) ? new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'}).format(d) : '';
}
function safeError(code) {
 return ({ACCESS_DENIED:'This Studio is only for Noel and Momy.',AUTH_REQUIRED:'Sign in again to open Studio.',
  AUTH_UNAVAILABLE:'Could not verify your account. Try again.',NOT_READY:'Studio is not connected yet.',
  INVALID_IMAGE:'Choose a JPEG, PNG or WebP image.',INVALID_MESSAGE:'Check the message and try again.',
  BUSY:'Studio is busy. Try again.',ID_CONFLICT:'Could not confirm this message. Refresh the conversation.',
  ATTACHMENT_NOT_FOUND:'This image is unavailable.',STORE_ERROR:'Could not confirm cloud storage. Try again.'})[code] || 'Connection interrupted. Try again.';
}
async function connectAuth() {
 const [a,s]=await Promise.all([import(sdkRoot+'firebase-app.js'),import(sdkRoot+'firebase-auth.js')]);
 const app=a.getApps().find(x=>x.name==='[DEFAULT]')||a.initializeApp(globalThis.MK_FIREBASE_CONFIG);
 const auth=s.getAuth(app);
 await auth.authStateReady();
 return {auth,observe:cb=>s.onAuthStateChanged(auth,cb),signIn:async()=>{
  const p=new s.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  return s.signInWithPopup(auth,p);
 }};
}
async function rpc(endpoint,user,action,data={}) {
 if(!endpointPattern.test(endpoint)) throw Error('NOT_READY');
 const token=await user.getIdToken();
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch(endpoint,{method:'POST',redirect:'follow',credentials:'omit',
   cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=utf-8'},
   body:JSON.stringify({action,token,...data}),signal:controller.signal});
  if(!response.ok)throw Error('STORE_ERROR');
  const result=await response.json();
  if(!result.ok)throw Error(result.code||'STORE_ERROR');
  return result;
 }finally{clearTimeout(timeout)}
}
async function imagePayload(file) {
 if(!file || !/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)||file.size>20*1024*1024)throw Error('INVALID_IMAGE');
 const src=URL.createObjectURL(file);
 try{
  const img=new Image();
  img.src=src;await img.decode();
  if(!img.naturalWidth||!img.naturalHeight)throw Error('INVALID_IMAGE');
  const scale=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight));
  const can=document.createElement('canvas');
  can.width=Math.max(1,Math.round(img.naturalWidth*scale));can.height=Math.max(1,Math.round(img.naturalHeight*scale));
  const context=can.getContext('2d');context.fillStyle='#fff';context.fillRect(0,0,can.width,can.height);context.drawImage(img,0,0,can.width,can.height);
  for(const quality of [.88,.72,.55,.40]){
   const blob=await new Promise(resolve=>can.toBlob(resolve,'image/jpeg',quality));
   if(!blob||blob.size>1048576)continue;
   const data=await new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)});
   return {mime:'image/jpeg',base64:String(data).split(',')[1],preview:String(data)};
  }
  throw Error('INVALID_IMAGE');
 }finally{URL.revokeObjectURL(src)}
}
function makeLauncher(container,open) {
 const host=el('span',{'data-noel-studio-launcher':'true'});
 host.style.cssText='display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;vertical-align:middle;';
 const root=host.attachShadow({mode:'open'});
 const style=el('style',{text:`button{box-sizing:border-box;display:grid;place-items:center;width:40px;height:40px;min-width:40px;background:#ffda53;border:2px solid #26374b;border-radius:12px;box-shadow:2px 2px 0 #26374b;color:#26374b;font:21px system-ui;cursor:pointer;color-scheme:light}button:focus-visible{outline:3px solid #fff;outline-offset:2px}`});
 const b=iconButton('Messages — Noel’s Studio','💬','launch');
 b.addEventListener('click',()=>open(b));root.append(style,b);container.append(host);
 return host;
}

export function mountNoelStudio({game,endpoint,connect=connectAuth,request=rpc,launchers=[],library=false}) {
 if(document.querySelector('[data-noel-studio]'))return;
 if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(game))throw Error('Invalid Studio game');
 const host=el('div',{'data-noel-studio':'true'});
 host.style.setProperty('visibility','visible','important');
 document.body.append(host);
 const root=host.attachShadow({mode:'open'});
 const style=el('style',{text:css});
 const dialog=el('dialog',{'aria-labelledby':'studioTitle'});
 const close=iconButton('Close Studio','×','close');
 const header=el('header',{class:'head'},[el('div',{},[
   el('h2',{id:'studioTitle',text:"NOEL’S STUDIO!"}),
   el('p',{class:'sub',text:'THE IDEA SQUAD · Noel, Momy & LoftAi'})]),close]);
 const gateText=el('p',{text:'Connecting to Studio…'});
 const signIn=el('button',{type:'button',class:'signin',text:'Sign in with Google',hidden:true});
 const gate=el('section',{class:'gate'},[gateText,signIn]);
 const filter=el('select',{'aria-label':'Filter by game'},[el('option',{value:'all',text:'All Games'}),el('option',{value:game,text:niceGame(game)})]);
 filter.value=library?'all':game;
 const signed=el('span',{class:'signed'});
 const switcher=el('button',{type:'button',class:'switch',text:'Switch account'});
 const toolbar=el('div',{class:'toolbar',hidden:true},[filter,signed,switcher]);
 const older=el('button',{class:'more',type:'button',text:'Earlier messages',hidden:true});
 const inner=el('div',{class:'threadInner'},[older]);
 const thread=el('section',{class:'thread',hidden:true,'aria-label':'Messages',role:'log','aria-live':'polite'},[inner]);
 const status=el('div',{class:'status',role:'status',hidden:true});
 const upload=el('input',{type:'file',accept:'image/jpeg,image/png,image/webp,image/heic,image/heif',hidden:true});
 const attach=iconButton('Attach image','📎','attach'),send=iconButton('Send message','➜','send');
 const input=el('textarea',{placeholder:'Message about '+niceGame(game)+'…','aria-label':'Message',maxlength:'6000',rows:'1'});
 const previewImg=el('img',{alt:'Attachment preview'});
 const remove=iconButton('Remove attachment','×','remove');remove.textContent='Remove';
 const preview=el('div',{class:'preview',hidden:true},[previewImg,el('span',{text:'Image ready'}),remove]);
 const retry=el('button',{type:'button',class:'retry',text:'Retry send',hidden:true});
 const composer=el('form',{class:'composer',hidden:true},[preview,retry,el('div',{class:'composerRow'},[upload,attach,input,send])]);
 dialog.append(header,gate,toolbar,thread,status,composer);root.append(style,dialog);
 let session,setup,unsub,uid=null,user=null,actor=null,generation=0,pollTimer=null,lastFocus=null,
  rows=new Map(),newest=1,oldest=2,hasOlder=false,loading=false,posting=false,preparing=false,
  image=null,pending=null,authBusy=false,refreshing=false;
 const images=new Map();
 function showStatus(message='',error=false){status.textContent=message;status.classList.toggle('error',error)}
 function setReady(ready){gate.hidden=ready;for(const x of [toolbar,thread,status,composer])x.hidden=!ready}
 function clearMessages(){
  rows.clear();images.clear();newest=1;oldest=2;hasOlder=false;inner.replaceChildren(older);older.hidden=true;
 }
 function clearDraft(){pending=null;image=null;input.value='';previewImg.removeAttribute('src');preview.hidden=true;upload.value='';updateControls()}
 function updateControls(){
  const chosen=library?(Object.hasOwn(gameLabels,filter.value)?filter.value:null):game;const locked=posting||!!pending||preparing||!actor||!chosen;if(library){filter.disabled=posting||!!pending;input.placeholder=chosen?'Message about '+niceGame(chosen)+'…':'Choose a game to send a message…';}
  input.disabled=locked;attach.disabled=locked;remove.disabled=locked;send.disabled=locked||(!input.value.trim()&&!image);
  retry.hidden=!pending||posting;retry.disabled=posting||!actor;
 }
 function current(g,u){return dialog.open&&g===generation&&user&&user.uid===u.uid}
 async function call(action,data={},g=generation,u=user){
  if(!u||!current(g,u))throw Error('AUTH_REQUIRED');
  const res=await request(endpoint,u,action,data);
  if(!current(g,u)||session?.auth.currentUser?.uid!==u.uid)throw Error('STALE');
  return res;
 }
 function filterOptions(){
  const old=filter.value;const games=new Set([game,...(library?Object.keys(gameLabels):[]),...Array.from(rows.values(),x=>x.game)]);
  filter.replaceChildren(el('option',{value:'all',text:'All Games'}),...Array.from(games).sort().map(id=>el('option',{value:id,text:niceGame(id)})));
  filter.value=games.has(old)?old:'all';
 }
 function render(scroll='keep'){
  const initialHeight=thread.scrollHeight,initialTop=thread.scrollTop;
  const nearBottom=initialHeight-initialTop-thread.clientHeight<80;
  filterOptions();older.hidden=!hasOlder;
  const matching=Array.from(rows.values()).sort((a,b)=>a.row-b.row).filter(m=>filter.value==='all'||m.game===filter.value);
  const frag=document.createDocumentFragment();frag.append(older);
  if(!matching.length)frag.append(el('p',{class:'empty',text:'No messages here yet. What shall we create?'}));
  for(const m of matching){
   const wrap=el('div',{class:'bubbleWrap'});
   const bubble=el('div',{class:'bubble'});
   if(m.text)bubble.append(document.createTextNode(m.text));
   if(m.attachment){
    if(images.has(m.attachment)){
     const img=el('img',{class:'image',alt:'Shared image',src:images.get(m.attachment)});
     bubble.append(img);
    }else{
     const btn=el('button',{class:'imageBtn',type:'button',text:'View image'});
     btn.addEventListener('click',async()=>{
      btn.disabled=true;btn.textContent='Loading…';
      const g=generation;
      try{
       const res=await call('attachment',{id:m.attachment},g);
       if(!/^image\/(jpeg|png|webp)$/.test(res.mime)||typeof res.base64!=='string'||res.base64.length>1400000)throw Error('INVALID_IMAGE');
       images.set(m.attachment,'data:'+res.mime+';base64,'+res.base64);render('keep');
      }catch(e){if(e.message!=='STALE'&&g===generation){btn.disabled=false;btn.textContent='Retry image';showStatus(safeError(e.message),true);}}
     });
     bubble.append(btn);
    }
   }
   wrap.append(el('div',{class:'meta',text:m.sender+' · '+formatTime(m.timestamp)+' · '+niceGame(m.game)}),bubble);
   const li=el('article',{class:'message'+(m.sender===actor?' mine':''),'data-sender':m.sender},[el('div',{class:'avatar','aria-hidden':'true',text:avatars[m.sender]||'💬'}),wrap]);
   frag.append(li);
  }
  inner.replaceChildren(frag);
  requestAnimationFrame(()=>{
   if(scroll==='bottom'||(scroll==='new'&&nearBottom))thread.scrollTop=thread.scrollHeight;
   else if(scroll==='older')thread.scrollTop=initialTop+thread.scrollHeight-initialHeight;
   else thread.scrollTop=initialTop;
  });
 }
 function merge(result){
  for(const m of result.messages||[])if(m&&m.id&&Number.isSafeInteger(m.row)&&avatars[m.sender])rows.set(m.id,m);
 }
 function stopPoll(){clearTimeout(pollTimer);pollTimer=null}
 function schedulePoll(){stopPoll();if(dialog.open&&actor)pollTimer=setTimeout(poll,15000)}
 async function poll(){
  if(!dialog.open||!actor)return;
  if(document.hidden||posting||loading||refreshing){schedulePoll();return}
  refreshing=true;const g=generation;
  try{
   let res;let n=0,changed=false;
   do{res=await call('read',{after:newest},g);merge(res);changed=changed||!!res.messages?.length;newest=Math.max(newest,res.newest);n++}while(res.hasNewer&&n<5);
   if(changed)render('new');
   if(!pending)showStatus('Synced');
  }catch(e){if(g===generation&&e.message!=='STALE'){
   if(['ACCESS_DENIED','AUTH_REQUIRED'].includes(e.message)){deny(e.message)}
   else showStatus(safeError(e.message),true);
  }}finally{refreshing=false;if(g===generation)schedulePoll()}
 }
 function deny(code){stopPoll();actor=null;generation++;clearMessages();clearDraft();setReady(false);gateText.textContent=safeError(code);signIn.textContent='Switch Google account';signIn.hidden=false}
 async function loadInitial(g){
  try{
   const res=await call('read',{},g);
   actor=res.role; if(!['Noel','Momy'].includes(actor))throw Error('ACCESS_DENIED');
   merge(res);newest=res.newest;oldest=res.oldest;hasOlder=res.hasOlder;
   signed.textContent=avatars[actor]+' '+actor;setReady(true);render('bottom');
   showStatus('Synced');updateControls();schedulePoll();
  }catch(e){if(g===generation&&e.message!=='STALE')deny(e.message)}
 }
 async function handleAuth(u){
  if(!dialog.open)return;
  stopPoll();const newUid=u?.uid||null;
  if(uid!==newUid){clearDraft();uid=newUid}
  actor=null;user=u;const g=++generation;clearMessages();setReady(false);
  if(!verifiedGoogleUser(u)){gateText.textContent='Sign in with your Learning World Google account to join.';signIn.textContent='Sign in with Google';signIn.hidden=false;return}
  gateText.textContent='Connecting to Studio…';signIn.hidden=true;await loadInitial(g);
 }
 async function connectOpen(){
  try{
   if(!setup)setup=connect().catch(e=>{setup=null;throw e});
   session=await setup;
   if(!dialog.open)return;
   if(!unsub)unsub=session.observe(handleAuth);
   else await handleAuth(session.auth.currentUser);
  }catch(_){if(dialog.open){gateText.textContent='Could not connect. Close and reopen Studio.';signIn.hidden=true}}
 }
 async function chooseAccount(){
  if(!session||authBusy)return;
  authBusy=true;signIn.disabled=true;switcher.disabled=true;
  try{await session.signIn()}catch(_){if(dialog.open){if(actor)showStatus('Sign-in cancelled or unavailable.',true);else gateText.textContent='Sign-in cancelled or unavailable. Try again.'}}
  finally{authBusy=false;signIn.disabled=false;switcher.disabled=false}
 }
 function syncViewport(){
  const vv=window.visualViewport;
  dialog.style.setProperty('--studio-vh',(vv?.height||window.innerHeight)+'px');
  dialog.style.setProperty('--studio-top',(vv?.offsetTop||0)+'px');
 }
 function open(b){
  if(dialog.open)return;lastFocus=b;syncViewport();dialog.showModal();
  setReady(false);gateText.textContent='Connecting to Studio…';signIn.hidden=true;connectOpen();
 }
 function cleanup(){
  stopPoll();generation++;actor=null;user=null;clearMessages();setReady(false);
  // The draft exists only in memory for the same signed-in UID; never written to browser storage.
  if(lastFocus?.isConnected)lastFocus.focus();
 }
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',cleanup);
 dialog.addEventListener('cancel',()=>{});
 signIn.addEventListener('click',chooseAccount);switcher.addEventListener('click',chooseAccount);
 window.visualViewport?.addEventListener('resize',syncViewport);window.visualViewport?.addEventListener('scroll',syncViewport);window.addEventListener('resize',syncViewport);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dialog.open&&actor){stopPoll();poll()}});
 filter.addEventListener('change',()=>{render('bottom');updateControls()});
 older.addEventListener('click',async()=>{
  if(loading||!actor||!hasOlder)return;loading=true;older.disabled=true;const g=generation;
  try{const res=await call('read',{before:oldest},g);merge(res);oldest=res.oldest;hasOlder=res.hasOlder;render('older')}
  catch(e){if(g===generation&&e.message!=='STALE')showStatus(safeError(e.message),true)}
  finally{loading=false;older.disabled=false}
 });
 input.addEventListener('input',updateControls);
 attach.addEventListener('click',()=>upload.click());
 upload.addEventListener('change',async()=>{
  const file=upload.files?.[0];upload.value='';if(!file)return;preparing=true;updateControls();const currentUid=uid;
  try{const payload=await imagePayload(file);if(uid!==currentUid||!actor)return;image=payload;previewImg.src=payload.preview;preview.hidden=false;showStatus('Image ready')}
  catch(e){if(uid===currentUid)showStatus(safeError(e.message),true)}
  finally{preparing=false;updateControls()}
 });
 remove.addEventListener('click',()=>{image=null;previewImg.removeAttribute('src');preview.hidden=true;updateControls()});
 async function sendMessage(){
  if(!actor||posting||preparing)return;
  if(!pending){if(!input.value.trim()&&!image)return;const target=library?(Object.hasOwn(gameLabels,filter.value)?filter.value:null):game;if(!target)return;pending={id:crypto.randomUUID(),game:target,text:input.value,image:image?{mime:image.mime,base64:image.base64}:null}}
  posting=true;updateControls();showStatus('Sending…');const g=generation;
  try{
   const res=await call('send',pending,g);
   if(res.message?.id!==pending.id)throw Error('STORE_ERROR');
   merge({messages:[res.message]});
   clearDraft();render('bottom');showStatus('Saved');
   // Do not advance the polling cursor here; intermediate messages from other devices must be fetched.
  }catch(e){if(g===generation&&e.message!=='STALE'){
   if(['ACCESS_DENIED','AUTH_REQUIRED'].includes(e.message))deny(e.message);
   else showStatus('Not confirmed. Retry the same message safely. '+safeError(e.message),true);
  }}finally{posting=false;updateControls();schedulePoll()}
 }
 send.addEventListener('click',sendMessage);retry.addEventListener('click',sendMessage);
 composer.addEventListener('submit',e=>{e.preventDefault();sendMessage()});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();sendMessage()}});
 // Game entry points all use one viewport-anchored launcher, including legacy Journal callers.
 const wantsLauncher=launchers.length>0;
 if(wantsLauncher){
  const launch=makeLauncher(document.body,open);
  launch.style.cssText+='position:fixed;right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));z-index:2147483647;width:44px;height:44px;';
  // Illustrated cover screens hide other body children; the Studio must remain accessible above them.
  launch.style.setProperty('visibility','visible','important');
 }

 updateControls();
 return {open,close:()=>dialog.close()};
}
