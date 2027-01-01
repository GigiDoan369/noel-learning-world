import './firebase-config.js';
import { verifiedGoogleUser } from './shared-site-auth.js';
import {attachWallet} from './marketplace/wallet-client.js?v=4-unified';
export const RESULT_GAMES = Object.freeze(['travellers-journal','noelionaire','noel-ba-khi']);
const validId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{16,100}$/.test(value);
const token = value => typeof value === 'string' && /^[A-Za-z0-9_.:-]{1,100}$/.test(value);
const fields = ['game','skill','setId','correct','total','assisted','independent','finishedAt','missed'];
export function validateResult(d) {
 return d && Object.keys(d).length===fields.length && fields.every(k=>Object.hasOwn(d,k)) &&
 RESULT_GAMES.includes(d.game) && token(d.skill) && token(d.setId) &&
 Number.isInteger(d.total) && d.total>=1 && d.total<=60 &&
 (d.game==='travellers-journal'||d.total===15) &&
 Number.isInteger(d.correct) && d.correct>=0 && d.correct<=d.total &&
 Number.isInteger(d.assisted) && d.assisted>=0 && d.assisted<=d.total &&
 typeof d.independent==='boolean' && Number.isSafeInteger(d.finishedAt) &&
 d.finishedAt>=1735689600000 && d.finishedAt<=4102444800000 &&
 Array.isArray(d.missed) && d.missed.length<=d.total && d.missed.every(token);
}
const errorCode=e=>{const code=typeof e?.code==='string'?e.code.split('/').at(-1):null;return ['permission-denied','unauthenticated','unavailable','deadline-exceeded','failed-precondition','resource-exhausted','aborted','internal','invalid-argument','cancelled','network-request-failed'].includes(code)?code:code==='unknown'?'unknown':'unconfirmed';};
const equal=(a,b)=>fields.every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]));
export function createResultStore(db,sdk,auth,uid){
 function owner(){const u=auth.currentUser;if(!u||u.uid!==uid||u.isAnonymous||!u.emailVerified||!u.providerData?.some(p=>p.providerId==='google.com'))throw Error('Account changed or not verified');}
 const ref=id=>sdk.doc(db,'learning_results',uid,'attempts',id);
 return {
 async upload(id,result){
  owner();if(!validId(id)||!validateResult(result))throw Error('Invalid result');
  const target=ref(id);
  await sdk.runTransaction(db,async tx=>{
   owner();const old=await tx.get(target);owner();
   if(old.exists()){if(!equal(old.data(),result))throw Error('Attempt ID conflicts with existing record');return;}
   tx.set(target,{...result,updatedAt:sdk.serverTimestamp()});
  });
  owner();const confirmed=await sdk.getDocFromServer(target);owner();
  if(!confirmed.exists()||!equal(confirmed.data(),result))throw Error('Result not confirmed by server');
  return {id,confirmed:true};
 },
 async list(){
  owner();const base=sdk.collection(db,'learning_results',uid,'attempts');const output=[];let cursor=null;
  do{owner();const options=[sdk.orderBy(sdk.documentId()),sdk.limit(100)];if(cursor)options.push(sdk.startAfter(cursor));
    const page=await sdk.getDocsFromServer(sdk.query(base,...options));owner();
    for(const doc of page.docs){const {updatedAt,...result}=doc.data();if(validateResult(result))output.push({id:doc.id,...result});}
    cursor=page.docs.length===100?page.docs[99]:null;
  }while(cursor);return output;
 }
 };}

const prefix=scope=>'nlw.learning-results.v1:'+scope+':';
const scopedKey=(scope,id)=>prefix(scope)+id;
function getLocal(scope){
 const rows=new Map();if(!scope)return rows;
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.startsWith(prefix(scope)))continue;const id=k.slice(prefix(scope).length);let x;try{x=JSON.parse(localStorage.getItem(k));}catch{continue;}if(validId(id)&&validateResult(x?.result))rows.set(id,x);}}catch{}
 return rows;
}
function putLocal(scope,id,row){if(!scope)return false;try{localStorage.setItem(scopedKey(scope,id),JSON.stringify(row));return true;}catch{return false;}}
export async function stableResultId(result){
 if(!validateResult(result))throw Error('Invalid result');
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(fields.map(k=>result[k]))));
 return 'legacy-'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
export const freshResultId=()=>crypto.randomUUID();
let connection;
function connect(){
 if(!connection)connection=(async()=>{
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 const [a,f,s]=await Promise.all(['app','auth','firestore'].map(n=>import(base+'firebase-'+n+'.js')));
 const app=a.getApps().find(x=>x.name==='[DEFAULT]')||a.initializeApp(globalThis.MK_FIREBASE_CONFIG);
 const auth=f.getAuth(app);await auth.authStateReady();return {auth,db:s.getFirestore(app),sdk:s};
 })().catch(e=>{connection=null;throw e;});
 return connection;
}
export function createSession(scope, matches, cloud, wallet=null){
 let sessionRows=getLocal(scope), active=null, status=scope==='guest'?'guest':'local',readError=null,writeError=null;
 const report=()=>({status,readError,writeError,pending:[...sessionRows.values()].filter(x=>!x.confirmed).length});
 const refreshLocal=()=>{for(const [id,x] of getLocal(scope))if(!sessionRows.get(id)?.confirmed||x.confirmed)sessionRows.set(id,x);};
 const rows=game=>{if(!matches())return [];refreshLocal();return [...sessionRows].map(([id,x])=>({id,...x.result,confirmed:!!x.confirmed})).filter(x=>!game||x.game===game).sort((a,b)=>a.finishedAt-b.finishedAt||a.id.localeCompare(b.id));};
 function record(id,result){
  if(!matches())return {saved:false,changed:true};
  if(!validId(id)||!validateResult(result))return {saved:false,invalid:true};
  refreshLocal();const old=sessionRows.get(id);
  if(old&&!equal(old.result,result))return {saved:false,conflict:true};
  const row=old||{result,confirmed:false};sessionRows.set(id,row);
  return {saved:putLocal(scope,id,row),id};
 }
 async function sync(){
  if(!cloud||!matches())return status;
  if(active)return active;
  active=(async()=>{
   status='syncing';readError=null;writeError=null;refreshLocal();let failure=false,verifiedRows=[];
   try{
    const incoming=await cloud.list();verifiedRows=incoming.slice();
    if(!matches())return status='changed';
    for(const {id,...result} of incoming){const old=sessionRows.get(id);if(old&&!equal(old.result,result)){failure=true;readError='conflict';continue;}
      const row={result,confirmed:true};sessionRows.set(id,row);putLocal(scope,id,row);}
   }catch(error){failure=true;readError=errorCode(error);}
   for(const [id,row] of sessionRows){
    if(!matches())return status='changed';
    if(row.confirmed)continue;
    try{await cloud.upload(id,row.result);if(!matches())return status='changed';verifiedRows.push({id,...row.result});const confirmed={...row,confirmed:true};sessionRows.set(id,confirmed);putLocal(scope,id,confirmed);}
    catch(error){failure=true;writeError=errorCode(error);}
   }
   if(matches()&&wallet&&verifiedRows.length)wallet.acceptResults(verifiedRows,scope.slice(4));status=failure?'pending':'synced';return status;
  })().finally(()=>{active=null;});return active;
 }
 return {scope,matches,rows,record,sync,status:()=>status,report,confirmed:id=>matches()&&sessionRows.get(id)?.confirmed===true};
}
export async function getResultSession(){
 try {
 const {auth,db,sdk}=await connect();
 const user=auth.currentUser;
 const scope=verifiedGoogleUser(user)?'uid:'+user.uid:(!user||user.isAnonymous?'guest':null);
 const matches=()=>scope===null?false:scope==='guest'?(!auth.currentUser||auth.currentUser.isAnonymous):verifiedGoogleUser(auth.currentUser)&&'uid:'+auth.currentUser.uid===scope;
 let wallet=null;try{if(scope?.startsWith('uid:'))wallet=attachWallet(auth,db,sdk);}catch{}
 return createSession(scope,matches,scope?.startsWith('uid:')?createResultStore(db,sdk,auth,user.uid):null,wallet);
 }catch{return createSession(null,()=>true,null);}
}
export function waitBrief(promise,ms=4000){return Promise.race([promise,new Promise(resolve=>setTimeout(()=>resolve(null),ms))]);}

export function syncDiagnostic(session){
 const r=session?.report?.();if(!r)return '';
 if(r.status==='syncing')return 'Checking cloud…';
 if(r.status==='synced')return 'Cloud checked';
 if(r.status!=='pending')return '';
 return ['Cloud pending',r.readError?'read: '+r.readError:null,r.writeError?'write: '+r.writeError:null,r.pending+' awaiting confirmation'].filter(Boolean).join(' · ');
}
