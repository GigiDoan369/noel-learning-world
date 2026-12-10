const root='https://www.gstatic.com/firebasejs/11.10.0/';
const [App,A,F]=await Promise.all([import(root+'firebase-app.js'),import(root+'firebase-auth.js'),import(root+'firebase-firestore.js')]).catch(e=>{document.getElementById('status').textContent='Firebase failed to load: '+e.message;throw e});
const app=App.getApps().find(a=>a.name==='[DEFAULT]')||App.initializeApp(window.MK_FIREBASE_CONFIG);
const auth=A.getAuth(app),db=F.getFirestore(app),$=id=>document.getElementById(id);
const questions=[['12 − 5',7],['8 + 6',14],['6 × 7',42],['56 ÷ 8',7],['−4 + 9',5],['−3 − 4',-7],['25% of 80',20],['3² + 7',16],['LCM of 4 and 6',12],['Solve: 3x = 27',9]];
let user=null,room=null,id='',off=null,busy=false,epoch=0;
const status=t=>$('status').textContent=t;
const error=e=>status(e.code==='permission-denied'?'Access denied. Check the deployed pilot Firestore rules, room code, membership or expiry.':String(e.message||e.code||e));
const doc=code=>F.doc(db,'bomb_online_pilot',code);
const validCode=code=>/^[a-f0-9]{32}$/.test(code);
const mine=()=>!!(room&&user&&(room.step%2===0?room.a:room.b)===user.uid);
function controls(){const ok=!!user&&!busy;$('create').disabled=$('join').disabled=!ok;$('sign').disabled=busy;$('submit').disabled=$('skip').disabled=!ok||!mine()||!room?.b||room.step>=questions.length;}
function render(){if(!room){controls();return}const d=room,finished=d.step>=questions.length;
$('scoreA').textContent=d.scoreA;$('scoreB').textContent=d.scoreB;$('seatA').classList.toggle('active',!!d.b&&!finished&&d.step%2===0);$('seatB').classList.toggle('active',!!d.b&&!finished&&d.step%2===1);
$('turn').textContent=!d.b?'Waiting for Player 2…':finished?(d.scoreA===d.scoreB?'Draw!':(d.scoreA>d.scoreB?'Player 1':'Player 2')+' wins!'):(mine()?'Your turn!':'Waiting for your friend…')+' · '+(d.step+1)+' / '+questions.length;
$('question').textContent=d.b&&!finished?questions[d.step][0]:'';
$('feedback').textContent=d.step?('Previous turn: '+(d.last===null?'Skipped':d.last===questions[d.step-1][1]?'Correct · +1 point':'Incorrect · 0 points')+' · Answer: '+questions[d.step-1][1]):'You are Player '+(user?.uid===d.a?'1':'2');
$('form').hidden=!d.b||finished||!mine();$('again').hidden=!finished;controls();}
function leave(){epoch++;off?.();off=null;room=null;id='';$('lobby').hidden=false;$('room').hidden=true;$('answer').value='';controls();}
function watch(code){leave();id=code;const token=epoch;$('roomCode').textContent=code;$('lobby').hidden=true;$('room').hidden=false;$('turn').textContent='Loading room…';$('feedback').textContent='';$('question').textContent='';$('form').hidden=true;$('again').hidden=true;
try{localStorage.setItem('bomb-pilot:'+user.uid,code)}catch{}
off=F.onSnapshot(doc(code),s=>{if(token!==epoch)return;if(!s.exists()){leave();status('Room not found.');return}const d=s.data();if(d.a!==user?.uid&&d.b!==user?.uid){leave();status('Not a room member.');return}if(!room||room.step!==d.step)$('answer').value='';room=d;render();},e=>{if(token===epoch){leave();error(e)}});}
async function work(fn){if(busy||!user)return;busy=true;controls();try{await fn()}catch(e){error(e)}finally{busy=false;controls()}}
$('create').onclick=()=>work(async()=>{const code=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');await F.setDoc(doc(code),{a:user.uid,b:'',step:0,scoreA:0,scoreB:0,last:null,createdAt:F.serverTimestamp(),updatedAt:F.serverTimestamp()});watch(code);status('Room created. Copy the code for your friend.');});
$('join').onclick=()=>work(async()=>{const code=$('code').value.trim().toLowerCase();if(!validCode(code))throw Error('Enter a 32-character room code.');const uid=user.uid;await F.runTransaction(db,async tx=>{const s=await tx.get(doc(code));if(!s.exists())throw Error('Room not found.');const d=s.data();if(d.a===uid||d.b===uid)return;if(d.b!=='')throw Error('Room is full.');tx.update(doc(code),{b:uid,updatedAt:F.serverTimestamp()});});watch(code);status('Connected to room.');});
function pass(answer){if(!mine()||!room?.b||room.step>=questions.length)return;const code=id,step=room.step,uid=user.uid;return work(async()=>{await F.runTransaction(db,async tx=>{const s=await tx.get(doc(code));if(!s.exists())throw Error('Room not found.');const d=s.data();if(d.step!==step||!d.b||(step%2===0?d.a:d.b)!==uid||step>=questions.length)throw Error('Turn has changed.');const point=answer===questions[step][1]?1:0;tx.update(doc(code),{step:step+1,scoreA:d.scoreA+(step%2===0?point:0),scoreB:d.scoreB+(step%2===1?point:0),last:answer,updatedAt:F.serverTimestamp()});});$('answer').value='';status('Turn submitted.');});}
$('form').onsubmit=e=>{e.preventDefault();const raw=$('answer').value.trim(),n=Number(raw);if(raw&&Number.isSafeInteger(n))pass(n);else status('Enter a whole number.');};
$('skip').onclick=()=>pass(null);
$('leave').onclick=$('again').onclick=()=>{leave();status('Create another room or resume using its code.');};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(id);status('Room code copied.')}catch{status('Copy the visible room code manually.')}};
$('sign').onclick=async()=>{try{if(user)await A.signOut(auth);else{const p=new A.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await A.signInWithPopup(auth,p)}}catch(e){error(e)}};
A.onAuthStateChanged(auth,u=>{leave();user=u&&!u.isAnonymous&&u.emailVerified?u:null;$('sign').textContent=u?'Sign out':'Sign in with Google';if(user)try{$('code').value=localStorage.getItem('bomb-pilot:'+user.uid)||''}catch{}status(user?'Signed in. Create or join a private room.':u?'A verified Google account is required. Sign out to switch.':'Sign in to play.');controls();});
