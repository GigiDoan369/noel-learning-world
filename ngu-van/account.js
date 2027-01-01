const $ = id => document.getElementById(id);
const M = window.MK;
const cfg = window.MK_FIREBASE_CONFIG;
const status = text => $('syncStatus').textContent = text;
const notice = text => $('accountNotice').textContent = text;
const toggle = (id, on) => $(id).classList.toggle('hidden', !on);
const errText = e => String(e?.code || e?.message || e);
let user=null, rev=0, parentEmail='', queue=Promise.resolve(), blocked=false, onlineReady=false;
let auth, db, sdk, pending=0;
window.addEventListener('beforeunload',e=>{if(user&&(pending>0||blocked)){e.preventDefault();e.returnValue='';}});
const busy = on => {window.MKBusy=on; $('accountBack').disabled=on; $('accountBtn').disabled=on; $('signOut').disabled=on; $('linkParent').disabled=on; $('importGuest').disabled=on;};
const reference = uid => sdk.doc(db,'players_lit',uid);

const legacyEssayKey='nl_vanmap_langa_private_v2';
let privateEpoch=0,privateRev=null,privatePending=false;
const essayRef=uid=>sdk.doc(db,'private_langa',uid);
function validEssay(v){return v&&typeof v.title==='string'&&v.title.length>0&&v.title.length<=254&&Array.isArray(v.paragraphs)&&v.paragraphs.length===9&&v.paragraphs.every(x=>typeof x==='string'&&x.length>0&&x.length<=12000)&&Array.isArray(v.scores)&&v.scores.length===9&&v.scores.every(x=>Number.isInteger(x)&&x>=0&&x<=100)&&Number.isInteger(v.final)&&v.final>=0&&v.final<=100}
const summary=v=>({mastered:v.scores.filter(n=>n>=95).length,final:v.final});
const privateAPI=window.NLWPrivateEssay={
 ready:false,status:'Đăng nhập Google Noel để mở.',
 hasLegacy(){if(!this.ready)return false;try{return validEssay(JSON.parse(localStorage.getItem(legacyEssayKey)||'null'))}catch{return false}},
 legacy(){if(!this.ready)return null;try{const v=JSON.parse(localStorage.getItem(legacyEssayKey)||'null');return validEssay(v)?v:null}catch{return null}},
 clearLegacy(){if(this.ready)try{localStorage.removeItem(legacyEssayKey)}catch{}},
 async save(v){if(!this.ready||!user||!validEssay(v)||privatePending)return false;const uid=user.uid,epoch=privateEpoch,expected=privateRev;privatePending=true;try{
  const rev=await sdk.runTransaction(db,async tx=>{const r=essayRef(uid),old=await tx.get(r);if(old.exists()?(old.data().rev!==expected):expected!==null)throw Error('Private essay changed on another device');const next=expected===null?0:expected+1;tx.set(r,{essay:v,rev:next,updatedAt:sdk.serverTimestamp()});return next});
  if(epoch!==privateEpoch||user?.uid!==uid)return false;privateRev=rev;this.status='✓ Nội dung riêng đã lưu';return true;
 }catch(e){if(epoch===privateEpoch)this.status='Chưa lưu được: '+errText(e);return false}finally{privatePending=false}}
};
function resetPrivate(){privateEpoch++;privateRev=null;privateAPI.ready=false;privateAPI.status='Đăng nhập Google Noel để mở.';window.NLWMapProfileReady=false;window.NLWVanPrivateUpdate?.(null,false);window.NLWVanProfileUpdate?.(null)}
async function loadPrivate(u){const epoch=privateEpoch;try{const d=await sdk.getDocFromServer(essayRef(u.uid));if(epoch!==privateEpoch||user?.uid!==u.uid)return;if(d.exists()&&!validEssay(d.data().essay))throw Error('Invalid private essay format');privateRev=d.exists()?d.data().rev:null;privateAPI.ready=true;privateAPI.status='Chỉ tài khoản Noel';const v=d.exists()?d.data().essay:null;window.NLWVanPrivateUpdate?.(v,true);if(v&&onlineReady)M.saveMapSummary?.(summary(v));}catch(e){if(epoch!==privateEpoch)return;privateAPI.ready=false;privateAPI.status=e?.code==='permission-denied'?'Tài khoản này không có quyền hoặc Rules riêng chưa kích hoạt.':'Không tải được bài riêng: '+errText(e);window.NLWVanPrivateUpdate?.(null,false)}}
window.addEventListener('beforeunload',e=>{if(privatePending){e.preventDefault();e.returnValue=''}});

const isEmpty = s => !s.walletMigrationV4 && !(s.writings||[]).length && !s.log.length && !Object.keys(s.best).length && !s.coins && !s.xp && !s.world?.wood && !s.world?.stone && !Object.values(s.world?.built||{}).some(Boolean);
function cloudFailure(e){blocked=true;status('Cloud sync stopped · local copy retained');notice('Sync stopped: '+errText(e)+'. Export your Quest Journal before reloading cloud progress.');toggle('retrySync',true);}
function push(snapshot, email=parentEmail){
 if(!user || !onlineReady || blocked)return Promise.resolve(false);
 const uid=user.uid;
 status('Saving to cloud…');pending++;
 queue=queue.then(async()=>{
  if(blocked||user?.uid!==uid){pending--;return false;}
  try{
   const expected=rev;
   await sdk.runTransaction(db,async tx=>{
    const ref=reference(uid), old=await tx.get(ref);
    if(!old.exists()||old.data().rev!==expected)throw Error('Progress changed on another device');
    tx.set(ref,{state:snapshot,parentEmail:email,rev:expected+1,updatedAt:sdk.serverTimestamp()});
   });
   rev=expected+1;status('✓ Cloud saved');return true;
  }catch(e){cloudFailure(e);return false;}finally{pending--;}
 });return queue;
}
window.MKCloudSave = snapshot => {if(user&&onlineReady)push(snapshot);};
async function loadAccount(u){
 busy(true); onlineReady=false;blocked=false;toggle('retrySync',false);status('Loading account…');
 try{
  const ref=reference(u.uid);
  const data=await sdk.runTransaction(db,async tx=>{
   const doc=await tx.get(ref);
   if(doc.exists())return doc.data();
   const fresh={state:M.blank(),parentEmail:'',rev:0};
   tx.set(ref,{...fresh,updatedAt:sdk.serverTimestamp()});return fresh;
  });
  if(user?.uid!==u.uid)return;
  rev=data.rev;parentEmail=data.parentEmail||'';const cached=M.get();if(!isEmpty(cached)&&JSON.stringify(cached)!==JSON.stringify(data.state)){try{localStorage.setItem('ngu-van-backup:'+u.uid,JSON.stringify(cached))}catch{}}M.set(data.state,'ngu-van-account:'+u.uid);onlineReady=true;window.NLWMapProfileReady=true;window.NLWVanProfileUpdate?.(data.state.mapSummary||null);await loadPrivate(u);
  $('parentEmail').value=parentEmail;toggle('importGuest',isEmpty(data.state)&&!isEmpty(M.guest()));
  status('✓ Cloud connected');notice('Cloud tracking active. Finish or sync on one device before opening another.');
 }catch(e){cloudFailure(e);M.showAccount();}finally{busy(false);M.showAccount();}
}
async function boot(){
 if(!cfg?.apiKey||!cfg?.projectId||!cfg?.authDomain||!cfg?.appId){$('setupNotice').textContent='Cloud tracking is not configured. Ask the game owner to complete Firebase setup.';return;}
 try{
  const base='https://www.gstatic.com/firebasejs/11.10.0/';
  const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  sdk={...a,...f};const instance=app.initializeApp(cfg);auth=a.getAuth(instance);db=f.getFirestore(instance);void import('../marketplace/wallet-client.js?v=4-unified').then(m=>m.attachWallet(auth,db,sdk,["literature"])).catch(()=>{});
  $('signIn').disabled=false;$('setupNotice').textContent='Sign in with your own Google account.';
  a.onAuthStateChanged(auth,async u=>{
   resetPrivate();user=u;onlineReady=false;blocked=false;queue=Promise.resolve();$('parentReport').replaceChildren();
   toggle('loginBox',!u);toggle('signedBox',!!u);
   if(!u){M.set(M.guest(),M.guestKey);$('who').textContent='Guest adventurer';status('Local progress only');notice('Play as a guest or sign in to sync progress.');busy(false);return;}
   let cached=M.blank();try{cached={...cached,...JSON.parse(localStorage.getItem('ngu-van-account:'+u.uid)||'{}')}}catch{};M.set(cached,'ngu-van-account:'+u.uid);$('who').textContent=u.displayName||'Signed-in adventurer';$('signedEmail').textContent=u.email||'';$('studentCode').value=u.uid;
   await loadAccount(u);
  });
  $('signIn').onclick=async()=>{try{const provider=new a.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await a.signInWithPopup(auth,provider);}catch(e){notice('Sign-in failed: '+errText(e));}};
  $('signOut').onclick=async()=>{busy(true);try{await queue;if(privatePending){notice('Đang lưu bài riêng. Hãy thử đăng xuất lại sau khi lưu xong.');return;}if(blocked&&!confirm('Cloud sync is incomplete. Sign out anyway? Export the journal first to keep a copy.'))return;await a.signOut(auth);}catch(e){notice(errText(e));}finally{busy(false);}};
  $('linkParent').onclick=async()=>{if(!onlineReady||blocked)return;const email=$('parentEmail').value.trim();if(email&&!$('parentEmail').checkValidity()){notice('Enter a valid Google email address.');return;}busy(true);try{if(await push(M.get(),email)){parentEmail=email;notice(email?'Parent access granted to '+email:'Parent access removed.');}}finally{busy(false);}};
  $('copyCode').onclick=async()=>{try{await navigator.clipboard.writeText($('studentCode').value);notice('Student code copied.');}catch{$('studentCode').select();notice('Select and copy the code manually.');}};
  $('importGuest').onclick=async()=>{if(!onlineReady||blocked||!isEmpty(M.get()))return;if(!confirm('Import guest history into this empty account?'))return;busy(true);try{const guest=M.guest();if(await push(guest)){M.set(guest,'ngu-van-account:'+user.uid);toggle('importGuest',false);M.showAccount();notice('Guest history imported.');}}finally{busy(false);}};
  $('retrySync').onclick=async()=>{if(!user||!confirm('Replace the current local account state with the cloud copy? Export the journal first if needed.'))return;await queue;await loadAccount(user);};
  $('viewStudent').onclick=async()=>{const code=$('viewCode').value.trim();if(!code||code.includes('/')){notice('Enter a valid student code.');return;}const out=$('parentReport');out.textContent='Loading…';try{const snap=await f.getDocFromServer(reference(code));if(!snap.exists())throw Error('Student not found');renderParent(snap.data(),out);}catch(e){out.textContent='Cannot view this student. Check the code and linked Google email. ('+errText(e)+')';}};
 }catch(e){$('setupNotice').textContent='Cloud service unavailable: '+errText(e)+'. Guest mode remains available.';}
}
function renderParent(d,out){
 out.replaceChildren();const s={...M.blank(),...d.state};const log=s.log||[];const good=log.filter(x=>x.correct).length;const crystals=M.zones.slice(0,7).filter(z=>(s.best[z[0]]||0)>=80).length;
 const add=(tag,txt,par=out)=>{const el=document.createElement(tag);el.textContent=txt;par.append(el);return el;};
 add('h2','Student progress');add('p',`${log.length} answers · ${log.length?Math.round(100*good/log.length):0}% accuracy · ${crystals}/7 crystals · ${s.xp} XP`);
 const map=s.mapSummary||{};if(Number.isInteger(map.mastered))add('p','Favourites · Thuộc '+map.mastered+'/9 đoạn · Toàn bài '+(map.final||0)+'% (không hiển thị nguyên văn).');if(map.best&&typeof map.best==='object'){add('h3','Văn Map · Kết quả luyện tập');for(const [id,n] of Object.entries(map.best))add('p',id+': '+n+'%');}
 add('p','Last cloud update: '+(d.updatedAt?.toDate()?.toLocaleString()||'Unknown'));
 const table=add('table','');const head=add('tr','',table);['Realm','Best','Attempts','Accuracy'].forEach(v=>add('th',v,head));
 M.zones.forEach(z=>{const r=add('tr','',table);const a=log.filter(x=>x.realm===z[1]);[z[1],s.best[z[0]]===undefined?'—':s.best[z[0]]+'%',s.attempts[z[0]]||0,a.length?Math.round(100*a.filter(x=>x.correct).length/a.length)+'%':'—'].forEach(v=>add('td',v,r));});
 add('h3','Daily activity');const days=new Map();for(const x of log){const day=new Date(x.time).toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});const v=days.get(day)||[0,0];v[0]++;if(x.correct)v[1]++;days.set(day,v)};if(!days.size)add('p','No activity recorded.');for(const [day,v] of [...days].reverse())add('p',`${day}: ${v[1]}/${v[0]} correct · ${Math.round(v[1]*100/v[0])}%`);add('h3','Incorrect answers');const mistakes=log.filter(x=>!x.correct).reverse();if(!mistakes.length)add('p','No incorrect answers recorded.');
 mistakes.forEach(x=>{const row=add('details','');add('summary',x.realm+' · '+x.question,row);add('p',`Answer: ${x.answer} | Correct: ${x.correctAnswer} | ${new Date(x.time).toLocaleString()}`,row);});
 add('h3','Bài tự luận · chưa chấm');for(const w of [...(s.writings||[])].reverse()){const det=add('details','');add('summary',w.title+' · '+new Date(w.time).toLocaleString(),det);const p=add('p',w.text,det);p.style.whiteSpace='pre-wrap';p.style.overflowWrap='anywhere';} const btn=add('button','Export student CSV');btn.onclick=()=>{const fields=['time','realm','question','answer','correctAnswer','correct'];const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const csv=[fields.join(','),...log.map(x=>fields.map(k=>esc(x[k])).join(','))].join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='ngu-van-student.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}
boot();
