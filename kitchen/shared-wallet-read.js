// No wallet writes: subscribe and fetch from the server only.
export function createReadOnlyWallet({auth,db,sdk,cleanWallet,update}){
 let gen=0,uid=null,unwatch=null,offAuth=null,closed=false,lastRev=-1;
 const verified=u=>!!(u?.uid&&u.emailVerified&&!u.isAnonymous&&u.providerData?.some(p=>p.providerId==='google.com'));
 const live=(g,u)=>!closed&&g===gen&&uid===u&&auth.currentUser?.uid===u&&verified(auth.currentUser);
 function accept(snap,g,u){
  if(!live(g,u)||snap.metadata?.fromCache||snap.metadata?.hasPendingWrites)return;
  if(!snap.exists()){update({state:'missing',signedIn:true});return}
  try{const w=cleanWallet(snap.data());if(w.rev<lastRev)return;lastRev=w.rev;update({state:'ready',signedIn:true,coins:w.coins,gems:w.gems})}
  catch{update({state:'invalid',signedIn:true})}
 }
 async function refresh(){const g=gen,u=uid;if(!live(g,u))return;if(lastRev<0)update({state:'checking',signedIn:true});try{const snap=await sdk.getDocFromServer(sdk.doc(db,'universal_players',u));accept(snap,g,u)}catch{if(live(g,u))update({state:'unavailable',signedIn:true})}}
 function account(u){gen++;lastRev=-1;unwatch?.();unwatch=null;uid=verified(u)?u.uid:null;if(!uid){update({state:'signed-out',signedIn:false});return}const g=gen,id=uid;update({state:'checking',signedIn:true});unwatch=sdk.onSnapshot(sdk.doc(db,'universal_players',id),{includeMetadataChanges:true},s=>accept(s,g,id),()=>{if(live(g,id))update({state:'unavailable',signedIn:true})});refresh();}
 offAuth=sdk.onAuthStateChanged(auth,account);
 return {refresh,close(){closed=true;gen++;unwatch?.();offAuth?.();uid=null;}};
}
