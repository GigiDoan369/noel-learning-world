/* Bomb Arena shared Google account: private progress, bounded idempotent bests. */
const $=id=>document.getElementById(id),base='https://www.gstatic.com/firebasejs/11.10.0/';
const subjects=['math','science','ela','history','geography','toan','khtn','van','boss'];
const keys=new Set(subjects.flatMap(x=>['classic:'+x,'relay:'+x]));
let sdk,auth,db,user=null,remote={best:{},points:{}},pending={best:{},points:{}},ready=false,busy=false,epoch=0,queue=Promise.resolve();
const empty=()=>({best:{},points:{}});
const cacheKey=uid=>'nlw-bomb-pending-v1:'+uid;
function clean(s){const n=empty();for(const k of keys){const p=s?.best?.[k],v=s?.points?.[k];if(Number.isInteger(p)&&p>=0&&p<=100)n.best[k]=p;if(Number.isInteger(v)&&v>=0&&v<=1000000)n.points[k]=v}return n}
function merge(a,b){const n=clean(a);b=clean(b);for(const field of ['best','points'])for(const [k,v] of Object.entries(b[field]))n[field][k]=Math.max(n[field][k]||0,v);return n}
function read(uid){try{return clean(JSON.parse(localStorage.getItem(cacheKey(uid))||'{}'))}catch{return empty()}}
function store(uid,s){try{localStorage.setItem(cacheKey(uid),JSON.stringify(s));return true}catch{return false}}
const status=t=>{$('bombAccountStatus').textContent=t};
const error=e=>e?.code==='permission-denied'?'Google signed in · Firebase Bomb Arena rules not published. Progress pending.':String(e?.code||e?.message||e);
function render(){const u=user; $('bombSignIn').hidden=!!u;$('bombSignIn').disabled=!auth||busy;$('bombSignOut').hidden=!u;$('bombSignOut').disabled=busy;$('bombRetry').hidden=!u;$('bombRetry').disabled=busy;$('bombProfile').textContent=u?(u.displayName||'Google player'):'Guest';const s=merge(remote,pending);$('bombAccountBest').textContent=u?Object.values(s.best).filter(v=>v>=80).length+'/18 reward milestones':''}
function flush(){const u=user,gen=epoch;if(!u)return Promise.resolve(false);const task=async()=>{if(epoch!==gen||user?.uid!==u.uid)return false;busy=true;render();status('Syncing Google progress…');try{
const snap=merge(pending,read(u.uid));const ref=sdk.doc(db,'players_bomb',u.uid);
const saved=await sdk.runTransaction(db,async tx=>{const d=await tx.get(ref),old=d.exists()?d.data():null,prev=clean(old?.state),state=merge(prev,snap);if(!old||JSON.stringify(state)!==JSON.stringify(prev))tx.set(ref,{state,rev:old?old.rev+1:0,updatedAt:sdk.serverTimestamp()});return state});
if(epoch!==gen)return false;remote=saved;const rest=merge(pending,read(u.uid));for(const f of ['best','points'])for(const k of Object.keys(rest[f]))if((saved[f][k]??-1)>=rest[f][k])delete rest[f][k];pending=rest;store(u.uid,rest);ready=true;status(Object.keys(rest.best).length?'More progress pending · Sync again':'✓ Google progress saved');return true;
}catch(e){if(epoch===gen){ready=false;status(error(e))}return false}finally{if(epoch===gen){busy=false;render()}}};queue=queue.catch(()=>{}).then(task);return queue}
window.BombAccount={capture:()=>user?.uid||null,record:(uid,{mode,subject,best,points})=>{if(!uid||uid!==user?.uid)return false;const k=mode+':'+subject;if(!keys.has(k)||!Number.isInteger(best)||best<0||best>100)return false;const record=clean({best:{[k]:best},points:{[k]:Math.min(1000000,Math.max(0,Math.floor(points||0)))}});pending=merge(merge(pending,read(uid)),record);const durable=store(uid,pending);status(durable?'Progress queued · syncing…':'Local storage unavailable · keep this page open until saved');render();flush();return true}};
window.addEventListener('beforeunload',e=>{if(user&&busy){e.preventDefault();e.returnValue=''}});
$('bombRetry').onclick=flush;
$('bombSignIn').onclick=async()=>{try{const provider=new sdk.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await sdk.signInWithPopup(auth,provider)}catch(e){status(error(e))}};
$('bombSignOut').onclick=async()=>{if(busy)return;try{if(!await flush()&&!confirm('Progress is pending on this device. Sign out anyway?'))return;await sdk.signOut(auth)}catch(e){status(error(e))}};
render();
try{const [a,b,c]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);sdk={...b,...c};const app=a.getApps().find(x=>x.name==='[DEFAULT]')||a.initializeApp(window.MK_FIREBASE_CONFIG);auth=b.getAuth(app);db=c.getFirestore(app);b.onAuthStateChanged(auth,u=>{epoch++;busy=false;ready=false;queue=Promise.resolve();user=u&&!u.isAnonymous&&u.emailVerified?u:null;remote=empty();pending=user?read(user.uid):empty();render();if(user)flush();else status('Guest mode · Sign in before starting a round to save rewards. Friend mode is excluded.');});}catch(e){status('Google connection unavailable · Guest mode still works. '+error(e))}
