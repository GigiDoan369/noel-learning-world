/*
 * Recoverable Original Kitchen orders. No Firebase imports; the caller must supply
 * the verified owner, server wallet reader and existing idempotent wallet spend API.
 * No practice wallet or balance fields are accepted in the persisted game state.
 * Requires a cross-tab Web Lock. Never enable real debits without the isolated-account gate.
 */
export function createKitchenOrderJournal({uid,storage,locks,readWallet,spend,assertOwner,initialGame,idFactory}){
 if(typeof uid!=='string'||!uid||!locks?.request||!storage?.getItem||!storage?.setItem)throw Error('Secure order storage unavailable');
 const key='nlw_kitchen_original_v1:'+uid,lockKey=key+':lock';
 const copy=x=>JSON.parse(JSON.stringify(x));
 const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{16,80}$/.test(id);
 const validAmount=n=>Number.isSafeInteger(n)&&n>=0;
 const validGame=g=>!!g&&typeof g==='object'&&!Array.isArray(g)&&!Object.hasOwn(g,'coins')&&!Object.hasOwn(g,'gems')&&Number.isSafeInteger(g.xp)&&g.xp>=0&&Number.isSafeInteger(g.kitchen)&&g.kitchen>=3&&g.kitchen<=5&&g.stock&&typeof g.stock==='object'&&!Array.isArray(g.stock)&&g.draft&&typeof g.draft==='object'&&!Array.isArray(g.draft)&&Array.isArray(g.plates)&&Array.isArray(g.recipes)&&Array.isArray(g.tools)&&Array.isArray(g.held);
 const initial=()=>({schema:1,uid,rev:0,game:copy(initialGame()),pending:null,lastOrder:null});
 const receiptKey=o=>'debit:'+o.id+':'+o.coins+':'+o.gems;
 function validPending(o,rev){return o===null||!!o&&validId(o.id)&&validAmount(o.coins)&&validAmount(o.gems)&&(o.coins||o.gems)&&o.baseRev===rev&&validGame(o.nextGame)&&Number.isSafeInteger(o.attempts)&&o.attempts>=0}
 function validate(d){if(!d||d.schema!==1||d.uid!==uid||!Number.isSafeInteger(d.rev)||d.rev<0||!validGame(d.game)||!validPending(d.pending,d.rev))throw Error('Original progress record invalid; no debit');return d}
 function load(){assertOwner();const raw=storage.getItem(key);return raw===null?validate(initial()):validate(JSON.parse(raw))}
 function write(d){assertOwner();validate(d);const raw=JSON.stringify(d);storage.setItem(key,raw);if(storage.getItem(key)!==raw)throw Error('Could not verify saved order; no new debit');return d}
 function withLock(f){return locks.request(lockKey,{mode:'exclusive'},async()=>{assertOwner();return f()})}
 function verifyWallet(w){assertOwner();if(!w||!validAmount(w.coins)||!validAmount(w.gems)||!w.claims||Array.isArray(w.claims)||typeof w.claims!=='object')throw Error('Shared wallet unavailable');return w}
 async function wallet(){assertOwner();return verifyWallet(await readWallet(uid))}
 function receipt(w,o){const key=receiptKey(o),prefix='debit:'+o.id+':';if(Object.keys(w.claims).some(k=>k.startsWith(prefix)&&k!==key))return 'conflict';if(w.claims[key]===true)return 'paid';return 'absent'}
 function result(status,record,extra={}){return {status,rev:record.rev,game:copy(record.game),pending:record.pending?{id:record.pending.id,coins:record.pending.coins,gems:record.pending.gems,attempts:record.pending.attempts,diagnostic:record.pending.diagnostic||'',diagnosticCode:record.pending.diagnosticCode||''}:null,...extra}}
 function describeError(e,w,kind){
  const code=String(e?.code||'').split('/').at(-1),msg=String(e?.message||'');
  if(code==='permission-denied'||/permission.denied|missing or insufficient permissions/i.test(msg))return {code:'permission-denied',message:(kind==='read'?'The server refused the wallet read.':'The server refused the wallet debit.')+(w&&Object.keys(w.claims||{}).length>=500?' The wallet has 500+ receipts; its receipt limit may be reached.':'')+' Order saved; no confirmed new charge.'};
  if(code==='unauthenticated'||msg==='Account changed')return {code:'account',message:'The Google wallet session changed. Sign in to the same account; saved order retained.'};
  if(msg==='Insufficient balance')return {code:'insufficient',message:'Not enough shared Coins or Gems. No confirmed new charge; saved order retained.'};
  if(msg==='Purchase ID conflict')return {code:'conflict',message:'Saved receipt ID conflicts with the order. Do not retry until reviewed.'};
  if(msg==='Original wallet spending is locked')return {code:'locked-runtime',message:'Your browser loaded an older locked version. Refresh the Original Kitchen; saved order retained.'};
  if(['unavailable','deadline-exceeded','aborted','cancelled','failed-precondition'].includes(code))return {code,message:'Wallet connection returned '+code+'. Saved order retained; check receipt or retry the same order.'};
  if(msg==='Shared wallet not available from server')return {code:'server-read',message:'Could not verify a server-only wallet balance. Saved order retained.'};
  return {code:'unknown',message:kind==='read'?'Could not confirm the server receipt. Saved order retained.':'The wallet did not return a confirmed result. Saved order retained.'};
 }
 function retain(d,diagnostic,status='pending'){
  assertOwner();const next=write({...d,pending:{...d.pending,diagnostic:diagnostic.message,diagnosticCode:diagnostic.code}});
  return result(status,next,{message:diagnostic.message});
 }
 function deliver(d,w){const p=d.pending;if(!p||receipt(w,p)!=='paid')throw Error('Receipt not confirmed');const next=write({...d,rev:d.rev+1,game:copy(p.nextGame),pending:null,lastOrder:{id:p.id,coins:p.coins,gems:p.gems}});return result('delivered',next,{wallet:w})}
 async function recoverLocked(d,retry){
  if(!d.pending)return result('idle',d);
  let w;try{w=await wallet()}catch(e){return retain(d,describeError(e,null,'read'))}
  let found=receipt(w,d.pending);if(found==='paid')return deliver(d,w);if(found==='conflict')return retain(d,{code:'conflict',message:'Order receipt conflicts; no retry. Review in Marketplace.'},'blocked');if(!retry)return result('pending',d,{message:d.pending.diagnostic||'No confirmed debit. Check receipt or retry the same saved order.'});
  if(w.coins<d.pending.coins||w.gems<d.pending.gems)return retain(d,{code:'insufficient',message:'Not enough shared Coins or Gems for the saved order. No confirmed new charge.'});
  // Persist the attempt before sending; exactly the same ID and amounts on retry.
  d=write({...d,pending:{...d.pending,attempts:d.pending.attempts+1}});
  let debitError=null,returnedReceipt=null;
  try{
   assertOwner();
   // The existing Firestore wallet transaction resolves only after a successful
   // commit (or a server transaction read of this exact idempotent receipt).
   const committedWallet=await spend(uid,{id:d.pending.id,coins:d.pending.coins,gems:d.pending.gems});
   assertOwner();
   if(committedWallet){
    const acknowledged=verifyWallet(committedWallet);
    const committed=receipt(acknowledged,d.pending);
    if(committed==='conflict')return retain(d,{code:'conflict',message:'Order receipt conflicts; no retry. Review in Marketplace.'},'blocked');
    if(committed==='paid')returnedReceipt=acknowledged;
   }
  }catch(e){debitError=e;/* A dropped or rejected response still requires the exact receipt on a server read. */}
  // A matching receipt in the completed transaction result is authoritative.
  // Do not require a second read to repeat that same acknowledgement, and do not
  // treat a successful promise without the exact receipt as payment.
  if(returnedReceipt)return deliver(d,returnedReceipt);
  try{w=await wallet()}catch(e){return retain(d,describeError(e,null,'read'))}
  found=receipt(w,d.pending);if(found==='paid')return deliver(d,w);if(found==='conflict')return retain(d,{code:'conflict',message:'Order receipt conflicts; no retry. Review in Marketplace.'},'blocked');
  const diagnostic=debitError?describeError(debitError,w,'debit'):{code:'receipt-not-returned',message:'Wallet transaction did not return this exact receipt. No delivery or new order; retry only this saved order.'};return retain(d,diagnostic,diagnostic.code==='conflict'?'blocked':'pending')
 }
 return {
  async open(){return withLock(async()=>{let d=load();if(storage.getItem(key)===null)d=write(d);return recoverLocked(d,false)})},
  async saveGame(game,expectedRev){return withLock(async()=>{const d=load();if(d.pending)throw Error('Complete pending order before editing');if(d.rev!==expectedRev)throw Error('Kitchen changed in another tab; reload');const next=write({...d,rev:d.rev+1,game:copy(game)});return result('saved',next)})},
  async buy({coins=0,gems=0,nextGame,expectedRev}){return withLock(async()=>{
   let d=load();if(d.pending)throw Error('Complete pending order before a new purchase');if(d.rev!==expectedRev)throw Error('Kitchen changed in another tab; reload');if(!validAmount(coins)||!validAmount(gems)||!(coins||gems)||!validGame(nextGame))throw Error('Invalid purchase plan');
   const w=await wallet();if(w.coins<coins||w.gems<gems)return result('insufficient',d,{message:'Not enough shared Coins or Gems.'});
   const id=idFactory();if(!validId(id)||Object.keys(w.claims).some(k=>k.startsWith('debit:'+id+':')))throw Error('Order ID invalid or already used');
   // Local pending plan is durable and verified before the only wallet debit.
   d=write({...d,pending:{id,coins,gems,baseRev:d.rev,nextGame:copy(nextGame),attempts:0}});
   return recoverLocked(d,true);
  })},
  async recover({retry=false}={}){return withLock(async()=>recoverLocked(load(),retry))}
 };
}
