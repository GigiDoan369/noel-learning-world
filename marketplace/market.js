
const C=window.NLWMarketCore,$=id=>document.getElementById(id),base='https://www.gstatic.com/firebasejs/11.10.0/';
let sdk,db,auth,user=null,wallet=null,busy=false,filter=false,generation=0,sourceStatus=[];
const say=t=>$('status').textContent=t;
const paths=['math','lich-su-dia-ly','ngu-van','science','ela','math-mutts','khtn','toan-viet/battle','food-empire','bomb-arena'];
const back=new URLSearchParams(location.search).get('from');if(paths.includes(back))$('return').href='../'+back+'/';
function clean(v){const b=C.blank();if(v)for(const k of Object.keys(b))if(v[k]!==undefined)b[k]=v[k];return b}
const error=e=>e?.code==='permission-denied'?'Firebase chưa cấp quyền ví chung. Cần thêm rules; dữ liệu cũ không bị thay đổi.':String(e?.code||e?.message||e);
function render(){
 $('signIn').hidden=!!user;$('signIn').disabled=!auth||busy;$('signOut').hidden=!user;$('signOut').disabled=busy;$('sync').disabled=!user||busy;
 $('name').textContent=user?.displayName||'Chưa đăng nhập';$('avatar').textContent=C.catalog.find(i=>i.id===wallet?.equipped)?.icon||'🧭';$('level').textContent=wallet?'Level '+(1+Math.floor(wallet.xp/250)):'Hồ sơ chung';
 for(const k of ['gems','coins','xp'])$(k).textContent=wallet?String(wallet[k]):'—';
 $('filter').setAttribute('aria-pressed',String(filter));$('filter').textContent=filter?'Xem tất cả':'Chỉ đồ đã có';
 $('catalog').replaceChildren();for(const it of C.catalog){const own=wallet?.owned.includes(it.id),eq=wallet?.equipped===it.id;if(filter&&!own)continue;const box=document.createElement('div');box.className='item'+(eq?' equipped':'');const icon=document.createElement('div');icon.className='icon';icon.textContent=it.icon;const name=document.createElement('b');name.textContent=it.name;const b=document.createElement('button');b.textContent=eq?'Đang dùng':own?'Trang bị':it.cost+' '+(it.currency==='gems'?'💎':'🪙');b.disabled=busy||!wallet||eq||(!own&&wallet[it.currency]<it.cost);b.onclick=()=>purchase(it.id);const perks=window.NLWSharedGear?.skills(it.id);const info=document.createElement('small');info.style.cssText='white-space:pre-line;line-height:1.4;text-align:left;min-height:70px';info.textContent=perks?['⚔️ ATK +'+perks.attack+'% · 🛡 DEF '+perks.defence+'%', '🍳 Tip +'+perks.tip+'%', '🐶 Speed +'+perks.speed+'%'].join('\n'):'Không có bonus';box.append(icon,name,info,b);$('catalog').append(box)}
 $('sources').replaceChildren();for(const w of C.worlds){const r=document.createElement('div');r.className='source';const n=document.createElement('span');n.textContent=w.name;const d=document.createElement('span');d.textContent=sourceStatus.find(s=>s.id===w.id)?.text||'—';r.append(n,d);$('sources').append(r)}
}
async function trans(uid,op){const ref=sdk.doc(db,'universal_players',uid);return sdk.runTransaction(db,async tx=>{const snap=await tx.get(ref),before=clean(snap.exists()?snap.data():null),after=op(before);if(snap.exists()&&JSON.stringify(before)===JSON.stringify(after))return before;after.rev=snap.exists()?before.rev+1:0;tx.set(ref,{...after,updatedAt:sdk.serverTimestamp()});return after})}
async function sync(){if(!user||busy)return;const u=user,gen=generation;busy=true;render();say('Đang đọc thành tích Google…');try{
 const sources=await Promise.all(C.worlds.map(async world=>{try{const d=await sdk.getDocFromServer(sdk.doc(db,world.collection,u.uid));const state=d.exists()?d.data().state:null;return{world,state,text:state?C.milestones(world,state).length+' mốc':'Chưa có hồ sơ'}}catch(e){return{world,state:null,text:e?.code==='permission-denied'?'Chưa có quyền đọc':'Chưa kết nối'}}}));
 if(gen!==generation||user?.uid!==u.uid)return;sourceStatus=sources.map(x=>({id:x.world.id,text:x.text}));
 const result=await trans(u.uid,b=>C.apply(b,sources));if(gen!==generation)return;wallet=result;say('✓ Ví chung đã đồng bộ. Các mốc đã nhận không được cộng lại.');
 }catch(e){if(gen===generation){wallet=null;say(error(e))}}finally{if(gen===generation){busy=false;render()}}}
async function purchase(id){if(busy||!wallet||!user)return;const u=user,gen=generation;busy=true;render();say('Đang lưu giao dịch…');try{const n=await trans(u.uid,b=>C.buy(b,id));if(gen===generation){wallet=n;say('✓ Đã cập nhật kho trang bị chung.')}}catch(e){if(gen===generation)say(error(e))}finally{if(gen===generation){busy=false;render()}}}
$('filter').onclick=()=>{filter=!filter;render()};$('sync').onclick=sync;
$('signIn').onclick=async()=>{try{const p=new sdk.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await sdk.signInWithPopup(auth,p)}catch(e){say(error(e))}};
$('signOut').onclick=async()=>{if(busy)return;try{await sdk.signOut(auth)}catch(e){say(error(e))}};
render();
try{const [a,b,c]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);sdk={...b,...c};const app=a.getApps().find(x=>x.name==='[DEFAULT]')||a.initializeApp(window.MK_FIREBASE_CONFIG);auth=b.getAuth(app);db=c.getFirestore(app);b.onAuthStateChanged(auth,u=>{generation++;busy=false;wallet=null;sourceStatus=[];user=u&&!u.isAnonymous&&u.emailVerified?u:null;render();if(user)sync();else say('Đăng nhập cùng tài khoản Google đã dùng trong các môn học. Không dùng nickname để nhận Gem.');});}catch(e){say('Không kết nối được Firebase: '+error(e))}
