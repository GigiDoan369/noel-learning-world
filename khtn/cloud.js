'use strict';(()=>{const G=window.CQGame,KEY='cellquest-v1:outbox',read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}},store=a=>{try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch{return false}};let loading,api,privApp,rankApp,privateAuth,privateDB,rankingAuth,rankingDB,session=null,chain=Promise.resolve(),rankChain=Promise.resolve();const err=e=>String(e?.code||e?.message||e);function report(t){G.status(t)}
async function setup(){if(api)return api;if(loading)return loading;loading=(async()=>{if(!window.MK_FIREBASE_CONFIG){await new Promise((resolve,reject)=>{let s=document.createElement('script');s.src='../firebase-config.js';s.onload=resolve;s.onerror=()=>reject(Error('Không tìm thấy firebase-config.js ở thư mục gốc'));document.head.append(s)})}const cfg=window.MK_FIREBASE_CONFIG;if(!cfg?.projectId||!cfg?.apiKey)throw Error('Thiếu cấu hình Firebase');let base='https://www.gstatic.com/firebasejs/11.10.0/';let [a,b,c]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);api={...a,...b,...c};const {siteOrModuleApp}=await import('../shared-site-auth.js');privApp=await siteOrModuleApp(a,b,cfg,'cq-private-v1');rankApp=a.getApps().find(x=>x.name==='cq-ranking-v1')||a.initializeApp(cfg,'cq-ranking-v1');privateAuth=b.getAuth(privApp);privateDB=c.getFirestore(privApp);void import('../marketplace/wallet-client.js?v=4-unified').then(m=>m.attachWallet(privateAuth,privateDB,api,["cell"])).catch(()=>{});rankingAuth=b.getAuth(rankApp);rankingDB=c.getFirestore(rankApp);return api})();try{return await loading}finally{loading=null}}
async function rankConnect(){let s=await setup();await rankingAuth.authStateReady();if(rankingAuth.currentUser&&!rankingAuth.currentUser.isAnonymous)await s.signOut(rankingAuth);if(!rankingAuth.currentUser)await s.signInAnonymously(rankingAuth);return {s,uid:rankingAuth.currentUser.uid}}
async function upload(item){let {s,uid}=await rankConnect(),r=item.result,nickKey=item.profileId.replace(/^nick-/,'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,64),board='cq_v1_'+r.zone,d={nickname:r.nickname,nickKey,correct:r.correct,total:r.total,score:r.score,seconds:r.seconds,updatedAt:s.serverTimestamp()},id=uid+'_'+nickKey;let h=s.doc(rankingDB,'cq_runs',uid,'runs',r.id),best=s.doc(rankingDB,'cq_boards',board,'scores',id);await s.runTransaction(rankingDB,async tx=>{let [hist,old]=await Promise.all([tx.get(h),tx.get(best)]);if(hist.exists())return;tx.set(h,{board,result:d});if(!old.exists()||d.score>old.data().score)tx.set(best,d)});}
async function flush(){for(let item of read()){await upload(item);if(!store(read().filter(x=>x.result.id!==item.result.id)))throw Error('Không thể cập nhật danh sách điểm chờ')}}
function queue(){rankChain=rankChain.catch(()=>{}).then(flush);return rankChain}
function submitScore(r,p){let q=read();if(!q.some(x=>x.result.id===r.id))q.push({result:r,profileId:p.id});if(!store(q)){report('Không lưu được điểm chờ trên máy.');return}report('Điểm đã lưu trên máy · đang đồng bộ online…');queue().then(()=>report('✓ Điểm online đã lưu.')).catch(e=>report('Điểm lưu trên máy, online chưa đồng bộ: '+err(e)))}
async function retry(out){out.textContent='Đang đồng bộ…';try{await queue();out.textContent='✓ Không còn điểm chờ.';report('✓ Đã đồng bộ điểm online.')}catch(e){out.textContent='Chưa đồng bộ: '+err(e)+' · '+read().length+' lượt chờ.'}}
async function loadBoard(zone,out){out.textContent='Đang tải bảng online…';try{let {s}=await rankConnect();let snap=await s.getDocsFromServer(s.query(s.collection(rankingDB,'cq_boards','cq_v1_'+zone,'scores'),s.orderBy('score','desc'),s.limit(50)));out.replaceChildren();if(snap.empty){out.textContent='Chưa có thành tích online.';return}let table=document.createElement('table');table.className='table';let add=(tag,t,p)=>{let e=document.createElement(tag);e.textContent=t;p.append(e);return e};let h=add('tr','',table);['Hạng','Nickname','Điểm','Đúng'].forEach(t=>add('th',t,h));let rank=0,last=-1;snap.docs.forEach((d,i)=>{let v=d.data();if(v.score!==last)rank=i+1;last=v.score;let r=add('tr','',table);[rank,v.nickname,v.score,Math.round(100*v.correct/v.total)+'%'].forEach(x=>add('td',String(x),r))});out.append(table)}catch(e){out.textContent='Không tải được bảng online: '+err(e)+'. Kiểm tra Anonymous Authentication và Rules KHTN.'}}
function privateRef(uid){return api.doc(privateDB,'cq_players',uid)}
function mergeLocalProgress(base,guest){
 const out={...base}, union=(a=[],b=[])=>[...new Set([...a,...b])], num=v=>Number.isFinite(v)&&v>=0?v:0;
 const attempts=new Map((base.attempts||[]).map(x=>[x.id,x]));
 const previous=new Set([...(base.guestImportedRuns||[]),...attempts.keys()]);
 let addedCorrect=0;
 for(const a of guest.attempts||[]){if(!a.id)continue;if(!previous.has(a.id)){addedCorrect+=num(a.correct);previous.add(a.id)}if(!attempts.has(a.id))attempts.set(a.id,a)}
 out.attempts=[...attempts.values()].sort((a,b)=>String(a.at||'').localeCompare(String(b.at||'')));
 out.guestImportedRuns=[...previous];
 const logKey=x=>x.run?JSON.stringify([x.run,x.id]):JSON.stringify([x.id,x.time,x.answer]);
 const logs=new Map((base.log||[]).map(x=>[logKey(x),x]));
 for(const x of guest.log||[]){const k=logKey(x);if(!logs.has(k))logs.set(k,x)}
 out.log=[...logs.values()].sort((a,b)=>String(a.time||'').localeCompare(String(b.time||'')));
 const newVisits=(guest.visited||[]).filter(x=>!(base.visited||[]).includes(x));
 const newCrystals=(guest.crystals||[]).filter(x=>!(base.crystals||[]).includes(x));
 for(const k of ['visited','crystals','items'])out[k]=union(base[k],guest[k]);
 out.equipped=(base.equipped?.length?base.equipped:guest.equipped||[]).filter(x=>out.items.includes(x));
 out.best={...base.best};for(const [k,v] of Object.entries(guest.best||{}))out.best[k]=Math.max(num(out.best[k]),num(v));
 out.xp=num(base.xp)+addedCorrect*10+newVisits.length*5;
 out.gems=base.walletMigrationV4?.gems!==undefined?num(base.gems):num(base.gems)+addedCorrect+newCrystals.length*20;
 out.writings={...base.writings};
 for(const [k,w] of Object.entries(guest.writings||{})){if(!out.writings[k])out.writings[k]=w;else if(out.writings[k].text!==w.text){const alt=k+'__guest_'+String(w.at||'undated').replace(/[^a-zA-Z0-9_-]/g,'_');let id=alt,n=1;while(out.writings[id]&&out.writings[id].text!==w.text)id=alt+'_'+n++;if(!out.writings[id])out.writings[id]=w}}
 if(!out.active&&guest.active&&!previous.has(guest.active.id))out.active=guest.active;
 return out;
}
function localSources(){
 const key='cellquest-v1:', current=G.profile();
 const snapshot=id=>{
  try{const state=current.id===id?G.state():JSON.parse(localStorage.getItem(key+'state:'+id)||'null');
   return state&&(state.attempts?.length||state.log?.length||state.visited?.length||state.crystals?.length||state.items?.length||state.active||Object.keys(state.writings||{}).length)?state:null;
  }catch{return null}
 };
 let nickId;
 try{const map=JSON.parse(localStorage.getItem(key+'nickmap')||'{}');if(typeof map.loftical==='string'&&/^[a-zA-Z0-9_-]+$/.test(map.loftical))nickId='nick-'+map.loftical}catch{}
 if(!nickId&&current.kind==='nickname'&&current.name.toLowerCase()==='loftical'&&/^nick-[a-zA-Z0-9_-]+$/.test(current.id))nickId=current.id;
 const candidates=nickId?[{id:nickId,name:'Loftical'}]:[];
 candidates.push({id:'guest',name:'Guest'});
 return candidates.flatMap(source=>{const state=snapshot(source.id);return state?[{...source,state}]:[]});
}
function canonical(value){
 if(Array.isArray(value))return value.map(canonical);
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
 return value;
}
const sameState=(left,right)=>JSON.stringify(canonical(left))===JSON.stringify(canonical(right));
let accountBusy=false;
async function signIn(out,sourceId=null){
 if(accountBusy){out.textContent='Đang xử lý hồ sơ. Vui lòng chờ.';return}
 accountBusy=true;
 let stage='Kết nối Firebase',importing=sourceId!==null;
 const source=importing?localSources().find(row=>row.id===sourceId):null;
 try{
  if(importing&&!source)throw Error('Không tìm thấy bản đã chọn trên thiết bị này.');
  out.textContent='Đang kết nối Google…';
  await setup();
  await privateAuth.authStateReady();
  let u=privateAuth.currentUser;
  if(importing&&(privApp.name!=='[DEFAULT]'||!u||u.isAnonymous)){
   out.textContent='Đăng nhập tài khoản Google chính thức ở trang chủ, rồi mở lại Natura Lab trên trình duyệt này để nhập tiến độ.';
   return;
  }
  if(!u||u.isAnonymous){
   stage='Đăng nhập Google';
   const provider=new api.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
   u=(await api.signInWithPopup(privateAuth,provider)).user;
  }
  stage='Xác minh Google';
  const token=await u.getIdTokenResult(true);
  if(!u.emailVerified||token.claims.email_verified!==true||!u.providerData?.some(p=>p.providerId==='google.com'))throw Error('Cần tài khoản Google có email đã xác minh.');
  await chain;
  if(session?.blocked)throw Error('Hồ sơ hiện tại chưa đồng bộ. Bản cục bộ vẫn giữ trên máy.');
  if(session&&session.uid!==u.uid)throw Error('Tài khoản đã thay đổi. Mở lại Natura Lab trước khi nhập.');
  if(importing&&!confirm('Nhập '+source.name+' trên máy này vào '+(u.email||u.displayName||'tài khoản Google đang đăng nhập')+'? Chỉ đồng ý nếu tiến độ này là của em. Bản gốc sẽ được giữ lại.')){
   out.textContent='Đã hủy nhập tiến độ.';return;
  }
  stage='Đọc cq_players';
  const ref=privateRef(u.uid);
  out.textContent=importing?'Đang hợp nhất tiến độ cục bộ…':'Đang tải hồ sơ học tập…';
  const result=await api.runTransaction(privateDB,async tx=>{
   const snap=await tx.get(ref);
   if(privateAuth.currentUser?.uid!==u.uid)throw Error('Tài khoản đã thay đổi.');
   const current=snap.exists()?snap.data():{state:G.blank(),parentEmail:'',rev:0};
   if(!importing){
    if(!snap.exists())tx.set(ref,{...current,updatedAt:api.serverTimestamp()});
    return current;
   }
   if(session&&current.rev!==session.rev)throw Error('Hồ sơ đã thay đổi trên thiết bị khác. Mở lại Natura Lab trước khi thử lại.');
   const state=mergeLocalProgress({...G.blank(),...current.state},source.state);
   if(new TextEncoder().encode(JSON.stringify(state)).length>700000)throw Error('Hồ sơ quá lớn. Bản gốc vẫn còn trên máy.');
   if(snap.exists()&&sameState(state,current.state))return current;
   const next={state,parentEmail:current.parentEmail||'',rev:snap.exists()?current.rev+1:0};
   tx.set(ref,{...next,updatedAt:api.serverTimestamp()});
   return next;
  });
  let confirmed=result;
  if(importing){
   stage='Đọc lại kết quả từ Firebase';
   const snap=await api.getDocFromServer(ref);
   confirmed=snap.exists()?snap.data():null;
   if(snap.metadata.hasPendingWrites||!confirmed||confirmed.rev!==result.rev||!sameState(confirmed.state,result.state)){
    throw Error('Chưa xác nhận được bản hợp nhất trên máy chủ. Mở lại Natura Lab trước khi thử lại.');
   }
  }
  if(privateAuth.currentUser?.uid!==u.uid)throw Error('Tài khoản đã thay đổi.');
  session={uid:u.uid,rev:confirmed.rev,email:confirmed.parentEmail||'',blocked:false};
  G.setProfile({kind:'google',id:'google-'+u.uid,name:u.displayName||'Học sinh'},confirmed.state);
  report(importing?'✓ Firebase đã xác nhận tiến độ · bản gốc còn trên máy.':'✓ Hồ sơ Google đã kết nối.');
  out.textContent=importing?'✓ Đã nhập và đọc lại từ máy chủ.':'Đã kết nối.';
  if(importing)G.notify('Đã nhập tiến độ '+source.name+' vào Google!');
 }catch(e){
  console.warn('Cell Quest account',stage,e?.code||e?.name);
  out.textContent=e?.code==='permission-denied'?'Firebase chưa cấp quyền cho thao tác này. Bản gốc vẫn còn trên máy.':
   e?.code==='auth/popup-blocked'?'Trình duyệt đã chặn cửa sổ Google. Cho phép cửa sổ bật lên rồi thử lại.':
   e?.code==='auth/popup-closed-by-user'?'Đã đóng cửa sổ đăng nhập.':
   (importing?'Chưa xác nhận nhập tiến độ. ':'Chưa kết nối được Google. ')+err(e);
  report('Chưa xác nhận đồng bộ · tiến độ cục bộ vẫn được giữ.');
 }finally{accountBusy=false}
}
function savePrivate(snapshot,email){if(!session||session.blocked)return Promise.resolve(false);let current=session;report('Đang lưu hồ sơ riêng…');chain=chain.catch(()=>{}).then(async()=>{if(session!==current||current.blocked)return false;try{if(JSON.stringify(snapshot).length>700000)throw Error('Hồ sơ quá lớn, xuất nhật ký và liên hệ quản trị');let nextEmail=email===undefined?current.email:email;await api.runTransaction(privateDB,async tx=>{let r=privateRef(current.uid),d=await tx.get(r);if(!d.exists()||d.data().rev!==current.rev)throw Error('Hồ sơ đã thay đổi trên máy khác. Không ghi đè.');tx.set(r,{state:snapshot,parentEmail:nextEmail,rev:current.rev+1,updatedAt:api.serverTimestamp()})});current.rev++;current.email=nextEmail;report('✓ Cloud saved · KHTN');return true}catch(e){current.blocked=true;report('Cloud chưa lưu: '+err(e)+'. Bản cục bộ còn trên máy; hãy xuất sổ tay.');return false}});return chain}
function disconnectPrivate(){session=null}
async function signOut(out){try{await chain;if(session?.blocked&&!confirm('Hồ sơ chưa đồng bộ. Hãy xuất nhật ký trước khi đăng xuất. Tiếp tục?'))return;session=null;await api.signOut(privateAuth);G.setProfile({kind:'guest',name:'Khách',id:'guest'})}catch(e){out.textContent=err(e)}}
function parentLink(host,out){if(!session){out.textContent='Đăng nhập Google trước.';return}let p=document.createElement('p');p.textContent='Mã học sinh: '+session.uid;let i=document.createElement('input');i.className='field';i.type='email';i.placeholder='Email Google của phụ huynh';i.value=session.email;let b=document.createElement('button');b.textContent='Lưu liên kết';b.onclick=async()=>{if(i.value&&!i.checkValidity()){out.textContent='Email không hợp lệ.';return}out.textContent=await savePrivate(G.state(),i.value.trim().toLowerCase())?'✓ Đã lưu liên kết':'Chưa lưu liên kết. Kiểm tra Cloud saved.'};host.append(p,i,b)}
function parentView(host,out){let inp=document.createElement('input');inp.className='field';inp.placeholder='Mã học sinh';let b=document.createElement('button');b.textContent='Xem tiến độ';b.onclick=async()=>{try{await setup();await privateAuth.authStateReady();if(!privateAuth.currentUser)throw Error('Đăng nhập Google của phụ huynh trước');let code=inp.value.trim();if(!code||code.includes('/'))throw Error('Mã học sinh không hợp lệ');let snap=await api.getDocFromServer(privateRef(code));if(!snap.exists())throw Error('Không tìm thấy học sinh');let s=snap.data().state;out.textContent=`${s.crystals?.length||0}/7 tinh thể · ${s.xp||0} XP · ${s.attempts?.length||0} lượt hoàn thành`;let reportBox=document.createElement('div');for(let z of CQData.zones){let p=document.createElement('p');p.textContent=z.name+': '+(s.best?.[z.id]??'—')+'/'+z.total;reportBox.append(p)}for(let x of (s.log||[]).filter(x=>!x.correct).slice(-50).reverse()){let d=document.createElement('details'),sum=document.createElement('summary'),p=document.createElement('p');sum.textContent=x.q;p.textContent='Trả lời: '+x.answer+' | Đáp án: '+x.expected;d.append(sum,p);reportBox.append(d)}for(let w of Object.values(s.writings||{})){let d=document.createElement('details'),sum=document.createElement('summary'),p=document.createElement('p');sum.textContent='Tự luận · '+w.q;p.textContent=w.text;d.append(sum,p);reportBox.append(d)}host.append(reportBox)}catch(e){out.textContent=err(e)}};host.append(inp,b)}
window.CQCloud={prepare:()=>setup().then(()=>privateAuth.authStateReady()),submitScore,retry,loadBoard,signIn,localProgressSources:()=>localSources().map(({id,name,state})=>({id,name,attempts:state.attempts?.length||0,crystals:state.crystals?.length||0,writings:Object.keys(state.writings||{}).length})),savePrivate,disconnectPrivate,signOut,parentLink,parentView};window.addEventListener('beforeunload',e=>{if(session?.blocked){e.preventDefault();e.returnValue=''}});})();
