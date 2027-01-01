import './wallet-core.js?v=4-unified';
import '../new-year-rewards.js?v=20270101';
const C=globalThis.NLWMarketCore;
const verified=u=>!!(u?.uid&&u.emailVerified&&!u.isAnonymous&&u.providerData?.some(p=>p.providerId==='google.com'));
export function cleanWallet(data){
 const b=C.blank();if(!data)return b;
 for(const k of Object.keys(b))if(data[k]!==undefined)b[k]=data[k];
 if(!['coins','gems','xp','rev'].every(k=>Number.isSafeInteger(b[k])&&b[k]>=0)||!b.claims||typeof b.claims!=='object'||Array.isArray(b.claims)||!Array.isArray(b.owned)||typeof b.equipped!=='string')throw Error('Invalid wallet – no write');
 return b;
}
export function walletTransaction(auth,db,sdk,uid,operation){
 const owner=()=>{if(!verified(auth.currentUser)||auth.currentUser.uid!==uid)throw Error('Account changed');};
 owner();const ref=sdk.doc(db,'universal_players',uid);
 return sdk.runTransaction(db,async tx=>{owner();const snap=await tx.get(ref);owner();const before=cleanWallet(snap.exists()?snap.data():null),after=operation(structuredClone(before));owner();
 if(JSON.stringify(before)===JSON.stringify(after))return before;
 after.rev=snap.exists()?before.rev+1:0;cleanWallet(after);tx.set(ref,{...after,updatedAt:sdk.serverTimestamp()});return after;});
}
export const reconcile=(auth,db,sdk,uid,sources)=>walletTransaction(auth,db,sdk,uid,b=>C.apply(b,sources));
export const purchase=(auth,db,sdk,uid,id)=>walletTransaction(auth,db,sdk,uid,b=>C.buy(b,id));
// Future approved in-game checkout: a stable operation ID identifies one order.
// No consumer may use this to convert game-bound balances or mint currency.
export function spend(auth,db,sdk,uid,{id,coins=0,gems=0}){
 if(typeof id!=='string'||!/^[a-zA-Z0-9_-]{16,80}$/.test(id)||![coins,gems].every(n=>Number.isSafeInteger(n)&&n>=0)||!(coins||gems))throw Error('Invalid purchase');
 const prefix='debit:'+id+':',key=prefix+coins+':'+gems;
 return walletTransaction(auth,db,sdk,uid,b=>{if(b.claims[key]===true)return b;if(Object.keys(b.claims).some(k=>k.startsWith(prefix)))throw Error('Purchase ID conflict');if(b.coins<coins||b.gems<gems)throw Error('Insufficient balance');b.coins-=coins;b.gems-=gems;b.claims[key]=true;return b;});
}
const legacyFields={ela:'coins',science:'coins',history:'coins',literature:'coins',cell:'gems'};
export async function transferLegacyBatch(auth,db,sdk,uid,entries){
 if(!Array.isArray(entries)||!entries.length||entries.length>5||new Set(entries.map(x=>x.id)).size!==entries.length)throw Error('Invalid transfer list');
 const plans=entries.map(({id,expected})=>{const field=legacyFields[id],world=C.worlds.find(w=>w.id===id);if(!field||!world||!Number.isSafeInteger(expected)||expected<0)throw Error('Invalid transfer');return {id,expected,field,ref:sdk.doc(db,world.collection,uid),key:'legacy-v4:'+id+':'+field};});
 const owner=()=>{if(!verified(auth.currentUser)||auth.currentUser.uid!==uid)throw Error('Account changed');};owner();
 const ref=sdk.doc(db,'universal_players',uid);
 return sdk.runTransaction(db,async tx=>{owner();const ws=await tx.get(ref),snaps=await Promise.all(plans.map(x=>tx.get(x.ref)));owner();const b=cleanWallet(ws.exists()?ws.data():null),updates=[];
 for(let i=0;i<plans.length;i++){const {field,expected,key,ref:source}=plans[i],snap=snaps[i];if(!snap.exists())throw Error('Source not found');
 const d=snap.data(),state=d.state;
 if(state?.walletMigrationV4?.[field]!==undefined&&b.claims[key]===true)continue;
 if(state?.walletMigrationV4?.[field]!==undefined||b.claims[key]===true)throw Error('Migration receipt mismatch; no changes');
 if(!state||!Number.isSafeInteger(d.rev)||d.rev<0||!Number.isSafeInteger(state[field])||state[field]!==expected)throw Error('Balance changed – audit again');
 const next={...state,[field]:0,walletMigrationV4:{...(state.walletMigrationV4||{}),[field]:expected}};b[field]+=expected;b.claims[key]=true;updates.push([source,{state:next,rev:d.rev+1,updatedAt:sdk.serverTimestamp()}]);
 }
 if(!updates.length)return b;b.rev=ws.exists()?b.rev+1:0;cleanWallet(b);owner();for(const [source,data] of updates)tx.update(source,data);tx.set(ref,{...b,updatedAt:sdk.serverTimestamp()});return b;});
}
export const transferLegacy=(auth,db,sdk,uid,id,expected)=>transferLegacyBatch(auth,db,sdk,uid,[{id,expected}]);
export async function readResults(auth,db,sdk,uid){
 const owner=()=>{if(!verified(auth.currentUser)||auth.currentUser.uid!==uid)throw Error('Account changed');};
 const root=sdk.collection(db,'learning_results',uid,'attempts'),rows=[];let cursor=null;
 do{owner();const q=[sdk.orderBy(sdk.documentId()),sdk.limit(100)];if(cursor)q.push(sdk.startAfter(cursor));const page=await sdk.getDocsFromServer(sdk.query(root,...q));owner();rows.push(...page.docs.map(d=>d.data()));cursor=page.docs.length===100?page.docs[99]:null;}while(cursor);
 return rows;
}
export const resultSources=rows=>C.worlds.filter(w=>w.result).map(world=>({world,state:{results:rows}}));
export function needsClaim(wallet,sources){return sources.some(({world,state})=>C.milestones(world,state).some(m=>wallet?.claims?.[m.key]!==true));}
function badge(){let b=document.getElementById('nlwWalletHUD');if(b)return b;b=document.createElement('a');b.id='nlwWalletHUD';b.href=new URL('./',import.meta.url).href;b.target='_blank';b.rel='noopener';b.setAttribute('aria-live','polite');b.style.cssText='position:fixed;bottom:max(8px,env(safe-area-inset-bottom));left:max(8px,env(safe-area-inset-left));z-index:1000;padding:5px 10px;background:#183e35;color:#fff7dc;border:1px solid #bd9e57;border-radius:16px;font:600 12px/1.4 system-ui;text-decoration:none;max-width:calc(100vw - 24px);box-shadow:0 2px 5px #0004';document.body.append(b);return b;}
let current=null;
export function attachWallet(auth,db,sdk,ids=[]){
 if(current?.auth===auth){current.add(ids);return current;}
 current?.stop();let uid=null,epoch=0,offAuth,offWallet,offs=[],wallet=null,ready=false,failed=false,pending=false,busy=false,closed=false,sourceMap=new Map(),wanted=new Set();const ui=badge();
 const render=()=>{if(closed)return;ui.hidden=!uid;ui.textContent=!ready?'Wallet · connecting…':wallet?'🪙 '+wallet.coins+'  💎 '+wallet.gems+(failed?' · retry in Marketplace':pending?' · syncing…':''):'Wallet · unavailable';ui.title='Grand Marketplace · shared Google wallet';};
 function schedule(){if(closed||!uid||!ready||!wallet||busy||failed)return;const sources=[...sourceMap.values()];if(!needsClaim(wallet,sources)){pending=false;render();return;}const token=epoch,owner=uid;busy=true;pending=true;render();reconcile(auth,db,sdk,owner,sources).then(next=>{if(token!==epoch)return;if(!wallet||next.rev>=wallet.rev)wallet=next;pending=false;}).catch(()=>{if(token===epoch)failed=true;}).finally(()=>{if(token===epoch){busy=false;render();if(!failed)schedule();}});}
 function subscribe(id){const world=C.worlds.find(w=>w.id===id&&!w.result);if(!world||!uid)return;const token=epoch;offs.push(sdk.onSnapshot(sdk.doc(db,world.collection,uid),{includeMetadataChanges:true},snap=>{if(token!==epoch||snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;sourceMap.set(id,{world,state:snap.exists()?snap.data().state:null});schedule();},()=>{if(token===epoch){failed=true;render();}}));}
 function reset(u){epoch++;offWallet?.();for(const fn of offs)fn();offs=[];sourceMap.clear();wallet=null;ready=busy=failed=pending=false;uid=verified(u)?u.uid:null;render();if(!uid)return;const token=epoch;
 offWallet=sdk.onSnapshot(sdk.doc(db,'universal_players',uid),{includeMetadataChanges:true},snap=>{if(token!==epoch||auth.currentUser?.uid!==uid||snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;try{wallet=cleanWallet(snap.exists()?snap.data():null);ready=true;render();schedule();}catch{failed=true;ready=false;render();}},()=>{if(token===epoch){ready=true;wallet=null;render();}});
 for(const id of wanted)subscribe(id);
 }
 const retry=()=>{if(!uid||closed)return;failed=false;schedule();};
 const instance={auth,add(next){for(const id of next)if(!wanted.has(id)){wanted.add(id);subscribe(id);}},acceptResults(rows,expected){if(uid!==expected||!verified(auth.currentUser)||auth.currentUser.uid!==expected)return;for(const src of resultSources(rows))sourceMap.set(src.world.id,src);failed=false;schedule();},stop(){closed=true;epoch++;offAuth?.();offWallet?.();offs.forEach(fn=>fn());window.removeEventListener('online',retry);window.removeEventListener('focus',retry);ui.hidden=true;}};
 current=instance;for(const id of ids)wanted.add(id);offAuth=auth.onAuthStateChanged(reset);window.addEventListener('online',retry);window.addEventListener('focus',retry);return instance;
}
