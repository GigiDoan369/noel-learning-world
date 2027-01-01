import {cleanWallet,spend as walletSpend} from '../marketplace/wallet-client.js?v=4-unified-kitchen-receipt';
import {createKitchenOrderJournal} from './shared-wallet-order.js?v=3';
// The owner must authorize this release gate directly. A URL parameter cannot enable it.
export const ORIGINAL_SPENDING_ENABLED=true;
const verified=u=>!!(u?.uid&&u.emailVerified&&!u.isAnonymous&&u.providerData?.some(p=>p.providerId==='google.com'));
export async function connectOriginalKitchen({initialGame,onAccount,onWallet,onOpen,onError}){
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 if(!window.MK_FIREBASE_CONFIG)throw Error('Missing shared wallet configuration');
 const [app,a,d]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const sdk={...a,...d},root=app.getApps().find(x=>x.name==='[DEFAULT]')||app.initializeApp(window.MK_FIREBASE_CONFIG),auth=a.getAuth(root),db=d.getFirestore(root);
 let generation=0,offWallet=null,offAuth=null,closed=false;
 const assertOwner=uid=>{if(closed||!verified(auth.currentUser)||auth.currentUser.uid!==uid)throw Error('Account changed')};
 const readWallet=async uid=>{assertOwner(uid);const snap=await sdk.getDocFromServer(sdk.doc(db,'universal_players',uid));assertOwner(uid);if(!snap.exists()||snap.metadata?.fromCache||snap.metadata?.hasPendingWrites)throw Error('Shared wallet not available from server');return cleanWallet(snap.data())};
 function idFactory(){if(!crypto?.getRandomValues)throw Error('Secure order ID unavailable');const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return 'kit-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')}
 offAuth=a.onAuthStateChanged(auth,async u=>{
  const epoch=++generation;offWallet?.();offWallet=null;
  if(!verified(u)){onAccount({epoch,verified:false,enabled:false});return}
  const uid=u.uid;let journal;
  onAccount({epoch,verified:true,enabled:ORIGINAL_SPENDING_ENABLED});
  try{
   if(!navigator.locks?.request)throw Error('This browser cannot safely lock Kitchen orders; no debit.');
   journal=createKitchenOrderJournal({uid,storage:localStorage,locks:navigator.locks,initialGame,idFactory,assertOwner:()=>assertOwner(uid),readWallet,spend:(owner,order)=>{
    assertOwner(owner);
    if(!ORIGINAL_SPENDING_ENABLED)throw Error('Original wallet spending is locked');
    return walletSpend(auth,db,sdk,owner,order);
   }});
   const still=()=>!closed&&epoch===generation&&auth.currentUser?.uid===uid&&verified(auth.currentUser);
   let rev=-1;
   const emit=w=>{if(!still()||w.rev<rev)return;rev=w.rev;onWallet({epoch,coins:w.coins,gems:w.gems,rev:w.rev})};
   offWallet=sdk.onSnapshot(sdk.doc(db,'universal_players',uid),{includeMetadataChanges:true},s=>{if(!still()||s.metadata.fromCache||s.metadata.hasPendingWrites)return;try{if(!s.exists())throw Error('Shared wallet does not exist');emit(cleanWallet(s.data()))}catch(e){onError({epoch,message:e.message})}},()=>{if(still())onError({epoch,message:'Cannot read the shared wallet reliably.'})});
   const result=await journal.open();if(!still())return;onOpen({epoch,journal,result,enabled:ORIGINAL_SPENDING_ENABLED});
   const balance=await readWallet(uid);if(still())emit(balance);
  }catch(e){if(epoch===generation&&!closed)onError({epoch,message:e.message||'Original wallet unavailable.'})}
 });
 return {signIn:async()=>{const p=new sdk.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await sdk.signInWithPopup(auth,p)},close(){closed=true;generation++;offWallet?.();offAuth?.()}};
}
