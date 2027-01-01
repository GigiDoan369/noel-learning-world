'use strict';
const $=id=>document.getElementById(id), root=$('screen'), key='nlw-math-mutts-2030-v1';
const quests=CHAPTERS.flatMap(c=>c.quests), nicknameMode=new URLSearchParams(location.search).get('nickname')==='1';
const blank=()=>({best:{},history:[],notes:{},sound:true,checkpoint:null,equipment:{},position:{x:-11,z:9},boostUsed:{}});
function readGuest(){try{return {...blank(),...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return blank()}}
let s=nicknameMode?blank():readGuest();let world=null;let active=null,idx=0,correct=0,locked=false,attempts=[],toastTimer;
function make(tag,txt,parent=root,cl=''){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cl)e.className=cl;parent.append(e);return e}
function btn(txt,fn,parent=root,cl=''){let b=make('button',txt,parent,cl);b.type='button';b.onclick=fn;return b}
let replacing=false;function save(){if(replacing||nicknameMode)return true;if(window.MMCloudSave)return window.MMCloudSave(structuredClone(s));try{localStorage.setItem(key,JSON.stringify(s));return true}catch{ $('remaining').textContent='Không thể lưu trên trình duyệt.';return false}}
window.MM={recordDrill(id,pct,scope){if(!scope||scope!==window.MMWalletScope?.()||!/^drill-(en|vi)-(0[1-9]|10)$/.test(id)||!Number.isInteger(pct)||pct<0||pct>100)return false;window.NLWNewYearRewards?.markBest(s,id,pct);s.best[id]=Math.max(s.best[id]||0,pct);return save()},blank,guest:readGuest,state:()=>structuredClone(s),replace(v){replacing=true;try{stopWorld();s={...blank(),...structuredClone(v)};active=null;if(document.body.classList.contains('mm-cover-view'))cover();else map()}finally{replacing=false}},nicknameMode,quests};
function clearRank(){if($('nlwResult')){$('nlwResult').hidden=true;$('nlwResult').replaceChildren()}}
function passed(q){return (s.best[q.id]||0)>=80}
function count(){return quests.filter(q=>s.best[q.id]===100).length}
function hud(){$('progress').textContent=`💎 ${count()}/${quests.length} gem`; $('gem-fill').style.width=`${quests.length?count()/quests.length*100:0}%`; $('gem-meter').setAttribute('aria-valuemax',quests.length); $('gem-meter').setAttribute('aria-valuenow',count()); $('gear').textContent=`🎒 Túi đồ (${ITEMS.filter(it=>s.best[it.quest]===100).length}/${ITEMS.length})`; $('sound').setAttribute('aria-pressed',String(s.sound)); $('gems').replaceChildren();quests.forEach(q=>{const x=make('span','💎',$('gems'),s.best[q.id]===100?'gem got':'gem');x.title=q.title});$('remaining').textContent=count()===quests.length?'Hoàn thành chương mở đầu!':`Còn ${quests.length-count()} gem để hoàn thành chương mở đầu.`;$('sound').textContent=s.sound?'🔊 Âm thanh: Bật':'🔇 Âm thanh: Tắt'}
let audioContext=null;function playSound(kind){if(!s.sound)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioContext=audioContext||new Audio();if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});const notes=kind==='reward'?[523.25,659.25,783.99,1046.50]:kind==='correct'?[523.25,659.25]:kind==='wrong'?[330,247]:[440];const start=audioContext.currentTime;notes.forEach((freq,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain(),t=start+i*.095;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0.0001,t);gain.gain.exponentialRampToValueAtTime(.055,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.15);osc.connect(gain);gain.connect(audioContext.destination);osc.start(t);osc.stop(t+.16)})}catch{}}
function announce(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,5500);if(s.sound&&'speechSynthesis' in window){try{const u=new SpeechSynthesisUtterance(msg);u.lang='vi-VN';speechSynthesis.speak(u)}catch{}}}
function stopWorld(){if(world){world.destroy();world=null}}
function leave(){stopWorld();return true}
const ITEMS=[{id:'cape',slot:'accessory',title:'Áo choàng Cực Hạn',icon:'🦸',color:'#f2bd2d',quest:'tournament'},{id:'hat',slot:'head',title:'Mũ Thám Tử Chia Hết',icon:'🧢',color:'#8b46cd',quest:'divisibility'},{id:'suit',slot:'body',title:'Áo Giáp Bánh Quy',icon:'👕',color:'#df4b55',quest:'money'},{id:'shoes',slot:'feet',title:'Giày Siêu Tốc',icon:'👟',color:'#3cc4de',quest:'money'}];
window.addEventListener('nlw-shared-gear',()=>world?.refresh());
function equipment(){let e={};for(let item of ITEMS)if(s.equipment[item.slot]===item.id&&s.best[item.quest]===100)e[item.slot]=item;const shared=window.NLWSharedGear?.current();if(shared&&shared.id!=='explorer'&&!nicknameMode){e.body={color:shared.primary};e.head={color:shared.dark};e.accessory={color:shared.accent};e.feet={color:shared.dark};}return e}

const episodeTitles={tournament:'Sân bóng mất điểm',divisibility:'Máy khóa số bị lỗi',money:'Két tiền bánh thưởng'};
const episodeMethods={tournament:'Đếm hai cách · Cực hạn',divisibility:'Đặt ẩn · Chia hết · Ước lượng',money:'Đặt ẩn · Tìm cận dưới · Tối ưu'};
const stepLabels={tournament:['Đếm trận','Tìm kết quả A','Hai trận hòa','Tổng điểm','Kết luận'],divisibility:['Xét x = y','Tìm quan hệ','Thay vào','Tìm ước','Kiểm tra nghiệm'],money:['Lập biểu thức','Điều kiện chia hết','Cận dưới','Lắp bộ tiền','Chứng minh']};
const episodeIndex=q=>quests.indexOf(q);
const episodeNumber=q=>String(episodeIndex(q)+1).padStart(2,'0');
const episodeName=q=>episodeTitles[q.id]||q.title;
const episodeArt={tournament:'ep01.webp',divisibility:'ep02.webp',money:'ep03.webp'};
const englishTitles={tournament:'The Missing Points',divisibility:'The Broken Code',money:'The Bonus Vault'};
function makeEpisodeArt(q,parent){const file=episodeArt[q.id];if(!file){const art=make('span',q.icon,parent,'mm-art mm-future-art');art.setAttribute('aria-hidden','true');return art}const im=make('img',undefined,parent,'mm-art mm-illustration');im.src=file;im.width=480;im.height=480;im.alt='';im.decoding='async';return im}
const episodeHeading=q=>'EPISODE '+episodeNumber(q)+' · '+episodeName(q);
function focusTop(){const p=root.querySelector('h2,h1');if(p){p.tabIndex=-1;p.focus({preventScroll:true})}}
let hasEntered=false;
function openCoverEpisode(q){if(!q)return;start(q);if(active===q||!document.body.classList.contains('mm-cover-view'))window.scrollTo({top:0,behavior:'instant'})}
function cover(){document.body.classList.add('mm-cover-view');clearRank();stopWorld();active=null;root.replaceChildren();
 const c=make('section',undefined,root,'mm-cover');const menu=make('div',undefined,c,'mm-cover-menu');const im=make('img',undefined,menu,'mm-cover-image');im.src='frenchie-cover.webp';im.width=1200;im.height=800;im.alt='Math Mutts: The Comic Adventures. Frenchie thám tử cầm kính lúp cạnh quân cờ.';
 const row=make('div',undefined,menu,'mm-cover-actions');btn('📚 Tất cả Episode / Hồ sơ',()=>{map();window.scrollTo({top:0,behavior:'instant'})},row);
 if(s.checkpoint){const q=quests.find(x=>x.id===s.checkpoint.id);if(q)btn('Tiếp tục Episode '+episodeNumber(q)+' →',()=>openCoverEpisode(q),row,'primary')}
 const mathlionaire=make('a','♛ Mathlionaire',c,'mm-mathlionaire');mathlionaire.href='./mathlionaire.html';
 addMathTabs(c);
 hud()}
function addMathTabs(parent){const tabs=make('div',undefined,parent,'mm-math-tabs');btn('Holy Silly Endlessly Math probs',openDrills,tabs,'mm-mathlionaire mm-drill-tab');addMathcraft(tabs)}
function addMathcraft(parent){const link=make('a','⚔️ Mathcraft · Toán Việt',parent,'mm-mathlionaire mm-mathcraft');link.href='../toan-viet/battle/?from=math-mutts';return link}
function openDrills(){document.body.classList.remove('mm-cover-view');hasEntered=true;clearRank();stopWorld();active=null;window.MMDrillsUI.open(root,map);hud();focusTop();window.scrollTo({top:0,behavior:'instant'})}
function map(){document.body.classList.remove('mm-cover-view');hasEntered=true;clearRank();stopWorld();active=null;root.replaceChildren();const p=make('section',undefined,root,'panel');make('div','MATH MUTTS · THE COMIC ADVENTURES',p,'eyebrow');make('h2','Chọn vụ án tiếp theo!',p);make('p','Mỗi tập luyện một dạng toán. Chọn tập cần luyện, không cần mở khóa tập trước.',p);if(s.checkpoint){const q=quests.find(x=>x.id===s.checkpoint.id);if(q)btn('Tiếp tục Episode '+episodeNumber(q)+' →',()=>resume(q),p,'primary')}
 const g=make('div',undefined,p,'mm-episode-list');quests.forEach((q,i)=>{const b=btn('',()=>{start(q);if(active===q)window.scrollTo({top:0,behavior:'instant'})},g,'mm-episode');makeEpisodeArt(q,b);make('span','EPISODE '+episodeNumber(q),b,'mm-tag');make('strong',episodeName(q),b);make('small',episodeMethods[q.id]||q.method,b);make('small',s.checkpoint?.id===q.id?'Đang làm dở · tiếp tục':s.best[q.id]===100?'💎 Đã nhận gem':s.best[q.id]!==undefined?'Kỷ lục '+s.best[q.id]+'%':q.questions.length+' bước giải',b)});
 addMathTabs(p);
 const row=make('div',undefined,p,'row');btn('← Bìa truyện',()=>{cover();window.scrollTo({top:0,behavior:'instant'})},row);btn('📜 Nhật ký luyện tập',journal,row);hud();focusTop()}
function questUnlocked(i){return Number.isInteger(i)&&i>=0&&i<quests.length}
function renderTrack(q,parent){const track=make('div',undefined,parent,'mm-step-track');track.setAttribute('aria-label','Tiến trình các bước giải');q.questions.forEach((step,i)=>{const n=make('div',undefined,track,'mm-step '+(i<idx?'done':i===idx?'current':'pending'));if(i===idx)n.setAttribute('aria-current','step');make('b',i<idx?'✓':String(i+1),n);make('span',stepLabels[q.id]?.[i]||'Bước '+(i+1),n)})}
function gear(){document.body.classList.remove('mm-cover-view');clearRank();stopWorld();active=null;root.replaceChildren();let p=make('section',undefined,root,'panel');make('h2','🎒 Tủ đồ siêu anh hùng',p);make('p',`Đã mở ${ITEMS.filter(it=>s.best[it.quest]===100).length}/${ITEMS.length} món · Đang mặc ${Object.keys(equipment()).length} món · ${count()} gem`,p);make('p','Giải hoàn hảo từng vụ án để mở đồ. Trang bị nhiệm vụ giữ nguyên; skin Marketplace vẫn được lưu trong hồ sơ, không tăng điểm Toán.',p);let g=make('div',undefined,p,'gearlist');ITEMS.forEach(it=>{let card=make('div',undefined,g,'gearitem');make('b',it.icon+' '+it.title,card);let unlocked=s.best[it.quest]===100,chosen=s.equipment[it.slot]===it.id;make('small',unlocked?(chosen?'Đang trang bị':'Đã mở khóa'):'🔒 Đạt 100% vụ tương ứng',card);let b=btn(chosen?'Tháo ra':'Trang bị',()=>{if(!unlocked)return;if(chosen)delete s.equipment[it.slot];else s.equipment[it.slot]=it.id;playSound("equip");save();gear()},card);b.disabled=!unlocked});make('h3','⚡ Vật phẩm hỗ trợ',p);make('p','Thẻ Gợi Ý: mỗi vụ đã mở có thể dùng gợi ý miễn phí. Bình năng lượng và các vật phẩm đặc biệt sẽ được bổ sung ở các tập sau; không tăng điểm xếp hạng.',p);btn('Về danh sách Episode →',map,p,'primary')}
function checkpoint(){if(!active)return;s.checkpoint={id:active.id,idx,correct,attempts:attempts.slice()};save()}
function start(q){if(nicknameMode&&!window.NLWReady){announce('Hãy chọn nickname trước.');return}if(s.checkpoint&&s.checkpoint.id!==q.id&&!confirm('Bắt đầu vụ án khác? Lượt đang dở sẽ được thay bằng lượt mới.'))return;document.body.classList.remove('mm-cover-view');if(s.checkpoint&&s.checkpoint.id===q.id){resume(q);return}active=q;idx=0;correct=0;attempts=[];window.NLWStart?.();checkpoint();render()}
function resume(q){document.body.classList.remove('mm-cover-view');let c=s.checkpoint;if(!c||c.id!==q.id)return;active=q;idx=c.idx;correct=c.correct;attempts=c.attempts||[];if(idx>=q.questions.length){finish();return}render()}
function validNumber(raw,answer){const t=raw.trim().replace(/−/g,'-').replace(/,/g,'.');const last=(t.includes('=')?t.split('=').at(-1).trim():t).replace(/\s*(trận|điểm|tờ)$/i,'').trim();return /^[-+]?\d+(?:\.\d+)?$/.test(last)&&Number(last)===answer}
function validAllocation(v){return v.every(x=>Number.isInteger(x)&&x>=1&&x<=50)&&v[0]===5&&v[0]+5*v[1]+10*v[2]===100}

/* Interactions use the original question IDs and scoring rules. */
function renderComicPuzzle(q,area,commit){
 const ids=['t2','t3','d1','d2','d5','m1','m2','m5'];if(!ids.includes(q.id))return false;
 const p=make('div',undefined,area,'mm-puzzle');
 function field(label,value,parent=p,min=0,max=1000){const l=make('label',label,parent),input=make('input',undefined,l);input.type='number';input.inputMode='numeric';input.min=min;input.max=max;input.step=1;if(value!==null)input.value=value;return input}
 const value=x=>x.value.trim()===''?NaN:Number(x.value);
 const valid=xs=>xs.every(x=>Number.isInteger(x));
 const submit=(check,label='Kiểm tra')=>btn(label,check,p,'primary');
 if(q.id==='t2'){
  make('h3','Bảng kết quả đội A',p);const row=make('div',undefined,p,'mm-fields'),inputs=[field('Thắng',0,row,0,3),field('Hòa',0,row,0,3),field('Thua',0,row,0,3)],read=make('p','',p,'mm-readout');function readout(){const [a,b,c]=inputs.map(value);read.textContent='Số trận: '+(a+b+c)+' / 3 · Điểm: '+(3*a+b)+' / 6'}inputs.forEach(x=>x.oninput=readout);readout();submit(()=>{const a=inputs.map(value);if(!valid(a)||a.some(v=>v<0||v>3)||a.reduce((s,x)=>s+x,0)!==3){read.textContent='Điền ba số nguyên không âm, tổng cộng đúng 3 trận.';return}commit(a[0]===2&&a[1]===0&&a[2]===1,a[0]+' thắng, '+a[1]+' hòa, '+a[2]+' thua')});
 }else if(q.id==='t3'){
  make('p','Chạm hai đội mà B đã hòa.',p);const row=make('div',undefined,p,'mm-opponents'),chosen=new Set(),buttons=[];const read=make('p','0 / 2 trận hòa',p,'mm-readout');const check=submit(()=>{if(chosen.size===2)commit(chosen.has('C')&&chosen.has('D'),[...chosen].sort().join(' và '))});check.disabled=true;
  for(const team of ['A','C','D']){const b=btn('B – '+team,()=>{if(chosen.has(team))chosen.delete(team);else if(chosen.size<2)chosen.add(team);buttons.forEach(([t,x])=>x.setAttribute('aria-pressed',String(chosen.has(t))));check.disabled=chosen.size!==2;read.textContent=chosen.size+' / 2 trận hòa'},row);b.setAttribute('aria-pressed','false');buttons.push([team,b])}
 }else if(q.id==='d1'){
  make('p','Thay y = x. Điền biểu thức còn thiếu, không cần chọn đáp án.',p);const line=make('div',undefined,p,'mm-equation');make('span','x + 1 chia hết cho',line);const input=make('input',undefined,line);input.setAttribute('aria-label','Biểu thức thay cho y');input.placeholder='?';submit(()=>{if(input.value.trim())commit(input.value.trim().toLowerCase()==='x','x + 1 chia hết cho '+input.value.trim())});
 }else if(q.id==='d2'){
  make('p','Vì y + 1 là bội dương của x, hãy tìm hệ số k.',p);const row=make('div',undefined,p,'mm-fields');make('b','y + 1 = k × x',row);const input=field('k',null,row,1,1000);submit(()=>{const k=value(input);if(Number.isInteger(k)&&k>0)commit(k===1,'y + 1 = '+k+'x')});
 }else if(q.id==='d5'){
  make('p','Điền cả hai cặp nghiệm (thứ tự hai cặp không quan trọng).',p);const row=make('div',undefined,p,'mm-fields');const a=['x₁','y₁','x₂','y₂'].map(label=>field(label,null,row,2,1000));submit(()=>{const [x,y,u,v]=a.map(value);if(!valid([x,y,u,v]))return;const pair1=x===3&&y===2,pair2=x===2&&y===3;commit((pair1&&u===2&&v===3)||(pair2&&u===3&&v===2),'('+x+', '+y+') và ('+u+', '+v+')')});
 }else if(q.id==='m1'){
  make('p','Lắp phương trình bằng cách điền bốn hệ số.',p);const row=make('div',undefined,p,'mm-equation');const ins=[];for(const [label,after] of [['Hệ số x','x +'],['Hệ số y','y +'],['Hệ số z','z ='],['Vế phải','']]){const x=make('input',undefined,row);x.type='number';x.inputMode='numeric';x.min=0;x.setAttribute('aria-label',label);ins.push(x);if(after)make('span',after,row)}submit(()=>{const a=ins.map(value);if(valid(a))commit(a[0]===1&&a[1]===5&&a[2]===10&&a[3]===100,a[0]+'x + '+a[1]+'y + '+a[2]+'z = '+a[3])});
 }else if(q.id==='m2'){
  make('p','Từ x = 100 − 5y − 10z, tìm số lớn nhất mà cả ba hạng tử bên phải chắc chắn chia hết cho.',p);const row=make('div',undefined,p,'mm-fields');const input=field('x chia hết cho',null,row,1,1000);submit(()=>{const n=value(input);if(Number.isInteger(n)&&n>0)commit(n===5,'x chia hết cho '+n)});
 }else if(q.id==='m5'){
  make('p','Ghép hai mảnh chứng minh: cận dưới và một cách đạt được cận.',p);
  const slots=make('div',undefined,p,'mm-proof'),bank=make('div',undefined,p,'mm-chip-bank'),labels=['Cận dưới','Đạt được cận'],parts=[['a','Vì x ≥ 5 nên không thể dùng ít hơn 5 tờ.'],['b','Có bộ x = 5, y = 1, z = 9 thỏa điều kiện.'],['c','Vì chỉ có duy nhất một cách đổi tiền.'],['d','Vì tổng số tờ tiền bằng 5.']],placed=[null,null];
  const ordered=[parts[2],parts[1],parts[3],parts[0]],cells=[],buttons=[];let solved=false,drag=null,ghost=null;
  const check=submit(()=>{if(placed.some(x=>!x))return;solved=true;commit(placed[0]==='a'&&placed[1]==='b',placed.map(id=>parts.find(x=>x[0]===id)[1]).join(' '))});
  function refresh(){cells.forEach((cell,i)=>{cell.replaceChildren();make('small',labels[i],cell);if(placed[i])btn(parts.find(x=>x[0]===placed[i])[1],()=>{if(!solved){placed[i]=null;refresh()}},cell);else make('p','Kéo hoặc chạm một mảnh vào đây.',cell,'muted')});buttons.forEach(([id,b])=>b.disabled=placed.includes(id));check.disabled=placed.some(x=>!x)}
  function add(id,index=placed.findIndex(v=>!v)){if(solved||index<0||index>1)return;const prev=placed.indexOf(id);if(prev>=0)placed[prev]=null;placed[index]=id;refresh()}
  labels.forEach(()=>{cells.push(make('div',undefined,slots,'mm-proof-slot'))});
  function clean(){ghost?.remove();ghost=null;drag=null;cells.forEach(c=>c.classList.remove('over'))}
  for(const [id,t] of ordered){const b=btn(t,()=>{},bank,'mm-chip');buttons.push([id,b]);b.onclick=e=>{if(e.detail===0)add(id)};b.onpointerdown=e=>{if(solved||b.disabled||!e.isPrimary||e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}};b.onpointermove=e=>{if(drag?.id!==e.pointerId)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){drag.moved=true;ghost=make('div',t,document.body,'mm-drag-ghost')}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';cells.forEach(c=>{const r=c.getBoundingClientRect();c.classList.toggle('over',e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)})}};b.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const moved=drag.moved,i=cells.findIndex(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom});clean();if(!moved)add(id);else if(i>=0)add(id,i)};b.onpointercancel=clean;b.onlostpointercapture=clean}
  refresh();
 }
 return true
}

function render(){stopWorld();locked=false;root.replaceChildren();let p=make('section',undefined,root,'panel');let top=make('div',undefined,p,'row');make('div','EPISODE '+episodeNumber(active)+' · '+(episodeMethods[active.id]||active.method),top,'eyebrow');btn('← Các Episode',()=>{map();window.scrollTo({top:0,behavior:'instant'})},top);make('h2',englishTitles[active.id]||episodeName(active),p);if(englishTitles[active.id])make('p',episodeName(active),p,'mm-episode-subtitle');const story=make('div',undefined,p,'mm-story');makeEpisodeArt(active,story);make('p',active.intro,story);renderTrack(active,p);make('small',`Bước ${idx+1}/${active.questions.length} · ${correct} đúng`,p);let q=active.questions[idx];let task=make('div',undefined,p,'mm-task');make('p',q.q,task,'question');let area=make('div',undefined,task,'options');let actions=make('div',undefined,p,'row');let hint=btn('Gợi ý',()=>{hintText.textContent=q.hint},actions);let hintText=make('p','',p,'muted');let fb=make('div',undefined,p,'feedback');fb.hidden=true;let next=btn(idx===active.questions.length-1?'Xem kết quả':'Tiếp tục →',()=>{if(!locked)return;if(++idx===active.questions.length)finish();else{checkpoint();render()}},p,'primary');next.hidden=true;
function commit(ok,response){if(locked)return;locked=true;correct+=ok?1:0;attempts.push({question:q.q,response,correct:ok,explanation:q.why});s.checkpoint={id:active.id,idx:idx+1,correct,attempts:attempts.slice()};save();playSound(ok?"correct":"wrong");area.querySelectorAll('button,input').forEach(x=>x.disabled=true);hint.disabled=true;fb.hidden=false;make('b',ok?'Chính xác!':'Chưa đúng. Cùng xem cách suy luận:',fb,ok?'good':'bad');make('p',q.why,fb);next.hidden=false;next.focus({preventScroll:true})}
if(renderComicPuzzle(q,area,commit)){}else if(q.type==='choice'){q.options.forEach((o,i)=>btn(o,()=>commit(i===q.answer,o),area))}else if(q.type==='number'){let input=make('input',undefined,area);input.placeholder='Nhập đáp số hoặc phép tính = đáp số';input.setAttribute('aria-label','Đáp số');let check=btn('Kiểm tra',()=>{if(input.value.trim())commit(validNumber(input.value,q.answer),input.value)},area,'primary');input.onkeydown=e=>{if(e.key==='Enter')check.click()}}else{let a=make('div',undefined,area,'allocation'),inputs=[];[1000,5000,10000].forEach((v,i)=>{let l=make('label',v.toLocaleString('vi-VN')+' đ',a),input=make('input',undefined,l);input.type='number';input.min=0;input.max=50;input.step=1;input.value='1';let controls=make('div',undefined,l,'stepcontrols');controls.append(input);let minus=btn('−',()=>{input.value=Math.max(0,Number(input.value)-1);input.dispatchEvent(new Event('input'))},controls);controls.prepend(minus);btn('+',()=>{input.value=Math.min(50,Number(input.value)+1);input.dispatchEvent(new Event('input'))},controls);inputs.push(input)});let total=make('p','',area);const update=()=>{let vs=inputs.map(x=>Number(x.value));total.textContent='Tổng tiền: '+(1000*vs[0]+5000*vs[1]+10000*vs[2]).toLocaleString('vi-VN')+' đ'};inputs.forEach(x=>x.oninput=update);update();btn('Kiểm tra bộ tiền',()=>{if(inputs.some(x=>x.value===''))return;let v=inputs.map(x=>Number(x.value));commit(validAllocation(v),v.join(', '))},area,'primary')}}
// A correction round is intentionally session-only; it cannot award gems or modify a checkpoint.
function repairItems(quest,runAttempts){
 const missed=new Set((Array.isArray(runAttempts)?runAttempts:[]).filter(a=>a?.correct===false).map(a=>a.question));
 return quest.questions.filter(q=>missed.has(q.q)).map(q=>window.MM_REPAIR?.[q.id]).filter(Boolean);
}
function renderRepair(quest,runAttempts,parent){
 const items=repairItems(quest,runAttempts);
 if(!items.length)return;
 const box=make('section',undefined,parent,'mm-lesson mm-repair');
 make('h3','🔎 Sửa lỗi cùng Math Mutts',box);
 make('p','Thử câu tương tự với dữ kiện mới. Không tính vào điểm Episode.',box);
 const host=make('div',undefined,box);
 function begin(){
  let index=0,solved=0;
  function draw(){
   host.replaceChildren();
   if(index===items.length){
    make('b','✓ Đã làm đúng '+solved+'/'+items.length+' câu sửa lỗi.',host,'good');
    btn('Ôn lại',begin,host);return;
   }
   const q=items[index];let done=false;
   make('small','Câu '+(index+1)+'/'+items.length,host);
   make('p',q.q,host,'question');
   const area=make('div',undefined,host,'options');
   const feedback=make('p','',host,'muted');feedback.setAttribute('aria-live','polite');
   const hint=btn('Gợi ý',()=>{if(!done)feedback.textContent=q.hint},host);
   const next=btn(index===items.length-1?'Hoàn tất':'Câu tiếp →',()=>{if(done){index++;draw()}},host,'primary');next.hidden=true;
   function check(ok){
    if(done)return;
    if(!ok){feedback.textContent='Chưa đúng. '+q.hint;return;}
    done=true;solved++;feedback.textContent='✓ '+q.why;
    area.querySelectorAll('button,input').forEach(el=>el.disabled=true);
    hint.disabled=true;next.hidden=false;next.focus({preventScroll:true});
   }
   if(q.type==='choice'){
    q.options.forEach((option,i)=>btn(option,()=>check(i===q.answer),area));
   }else{
    const input=make('input',undefined,area);input.inputMode='numeric';input.placeholder='Nhập đáp số';input.setAttribute('aria-label','Đáp số');
    const submit=btn('Kiểm tra',()=>{if(input.value.trim())check(validNumber(input.value,q.answer));else feedback.textContent='Nhập đáp số trước nhé.'},area,'primary');
    input.onkeydown=e=>{if(e.key==='Enter')submit.click()};
   }
  }
  draw();
 }
 btn('Sửa '+items.length+' câu',begin,host,'primary');
}

function finish(){document.body.classList.remove('mm-cover-view');let q=active;active=null;s.checkpoint=null;let pct=Math.round(correct/q.questions.length*100),first=pct===100&&s.best[q.id]!==100;window.NLWNewYearRewards?.markBest(s,q.id,pct);s.best[q.id]=Math.max(s.best[q.id]||0,pct);s.history.push({id:q.id,time:new Date().toISOString(),score:pct,attempts});save();hud();root.replaceChildren();let p=make('section',undefined,root,'panel');make('h2',pct===100?'📜 VỤ ÁN ĐÃ PHÁ!':pct>=80?'Vụ án hoàn thành!':'Vụ án chưa khép lại, thử lại nhé',p);make('p',`${q.title} · ${correct}/${q.questions.length} · ${pct}%`,p);if(first){playSound("reward");announce(`Đã nhận gem và mở trang bị! Bạn có ${count()} trên ${quests.length} gem.${count()===quests.length?' Hoàn thành chương mở đầu!':''}`);}make('p',pct===100?'Đã nhận gem của Episode này.':'Có thể luyện lại hoặc chọn Episode khác bất kỳ.',p,'progresslabel');const lesson=make('div',undefined,p,'mm-lesson');make('h3','Bí kíp Toán học',lesson);make('p',q.id==='tournament'?'Đếm hai cách: đếm số trận và tổng điểm theo loại kết quả; dùng các điều kiện để loại trừ.':q.id==='divisibility'?'Khi hai điều kiện đối xứng, xét một thứ tự trước. Tìm cận cho bội dương, rồi kiểm tra nghiệm và nghiệm đối xứng.':q.id==='money'?'Đặt ẩn để lập phương trình. Tìm cận dưới bằng chia hết, rồi đưa ra một bộ giá trị đạt cận để chứng minh tối ưu.':q.method,lesson);renderRepair(q,attempts,p);make('p','Hãy thử viết lại lời giải hoàn chỉnh bằng lập luận của chính em. Bài này không tự chấm.',p);let n=make('textarea',undefined,p);n.placeholder='Giả thiết, lập luận, kết luận, kiểm tra điều kiện…';n.maxLength=12000;n.value=s.notes[q.id]||'';let st=make('small','',p);btn('Lưu lời giải',()=>{s.notes[q.id]=n.value;st.textContent=save()?(nicknameMode?' Đã lưu trong lượt này.':' Đã ghi lời giải; xem trạng thái đồng bộ bên trên.'):' Không lưu được.'},p);let row=make('div',undefined,p,'row');btn('Luyện lại',()=>start(q),row);const following=quests[quests.indexOf(q)+1];if(following)btn('Episode '+episodeNumber(following)+' →',()=>start(following),row,'primary');btn('Các Episode',map,row);window.NLWComplete?.(q.id,correct,q.questions.length)}
function journal(){document.body.classList.remove('mm-cover-view');clearRank();stopWorld();active=null;root.replaceChildren();let p=make('section',undefined,root,'panel');make('h2','Nhật ký luyện tập',p);if(!s.history.length)make('p','Chưa có lượt hoàn thành.',p);s.history.slice().reverse().forEach(run=>{let d=make('details',undefined,p);make('summary',`${quests.find(q=>q.id===run.id)?.title||run.id} · ${run.score}% · ${new Date(run.time).toLocaleString('vi-VN')}`,d);run.attempts.forEach(a=>{make('p',(a.correct?'✓ ':'✗ ')+a.question,d);make('p','Đáp án: '+a.response+' | '+a.explanation,d,'muted')})});Object.entries(s.notes).forEach(([id,n])=>{make('h3',quests.find(q=>q.id===id)?.title||id,p);make('p',n,p)});btn('Các Episode',map,p,'primary')}
$('gear').onclick=gear;$('coverBtn').onclick=()=>{cover();window.scrollTo({top:0,behavior:'instant'})};$('home').onclick=()=>{if(leave()){map();window.scrollTo({top:0,behavior:'instant'})}};$('journal').onclick=()=>{if(leave())journal()};$('sound').onclick=()=>{s.sound=!s.sound;if(!s.sound&&'speechSynthesis' in window)speechSynthesis.cancel();if(!s.sound&&audioContext)audioContext.suspend().catch(()=>{});if(s.sound)playSound('equip');save();hud()};$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else announce('Trình duyệt chưa hỗ trợ toàn màn hình.')}catch{announce('Không mở được toàn màn hình.')}};document.addEventListener('fullscreenchange',()=>$('full').textContent=document.fullscreenElement?'⛶ Thoát toàn màn hình':'⛶ Toàn màn hình');cover();
