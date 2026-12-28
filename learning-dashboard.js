import './firebase-config.js';
import { readEnglishLocal } from './english-sync.js';
import { createResultStore } from './learning-results.js?v=1';

const practiceSources = [
  {id:'ela',name:'ELA',url:'./ela/',collection:'players_ela',journal:'log',topic:'realm'},
  {id:'khtn',name:'Atlantis · KHTN',url:'./khtn/',collection:'cq_players',journal:'log',topic:'zone',question:'q',expected:'expected'},
  {id:'literature',name:'Language Legends · Ngữ Văn',url:'./ngu-van/',collection:'players_lit',journal:'log',topic:'realm'},
  {id:'atlantis',name:'Atlantis · Science',url:'./science/',collection:'players_science',journal:'log',topic:'realm'},
  {id:'mathcraft',name:'Mathcraft · Toán Việt',url:'./toan-viet/battle/',collection:'players_vn_battle',journal:'history',topic:'topic'}
];
const profileSources=[{id:'mutts',name:'Math Mutts',url:'./math-mutts/',collection:'players_mutts'}, {id:'plant',name:'Atlantis · Plant Cell',url:'./khtn/plant-cell/',collection:'pc_players'}, {id:'bomb',name:'Bomb Arena',url:'./bomb-arena/',collection:'players_bomb'}];
const resultSources=[{id:'travellers-journal',name:'Traveller’s Journal',url:'./math-rabbit-hole/travellers-journal/'},{id:'noelionaire',name:'Noelionaire',url:'./challenge-arena.html?lang=en'},{id:'noel-ba-khi',name:'Noel Bá Khí',url:'./challenge-arena.html?lang=vi'}];
const modules = {
 ...Object.fromEntries([...profileSources,...resultSources].map(s=>[s.id,{...s,practice:'Mở '+s.name}])) ,
  ...Object.fromEntries(practiceSources.map(source=>[source.id,{...source,practice:'Mở '+source.name}])),
  hg: {name:'World Explorer · LSĐL HK1', url:'./lich-su-dia-ly/review-hk1.html#mockRemedialStart', practice:'Mở trạm sửa sai trong Ôn tập HK1'},
  placement: {name:'English Placement Quest', url:'./english-placement/', practice:'Mở English Placement Quest'},
  rabbit: {name:'Rabbit Hole', url:'./math-rabbit-hole/', practice:'Chọn Hop Hop hoặc Dig Dig'}
};
const chapterNames = {rabbit:'Hop Hop to the Moon', million:'Dig Dig into the Earth'};
const $ = id => document.getElementById(id);
const fmt = new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'});
const dateKey = new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});
const dataValues = value => value && typeof value === 'object' ? Object.values(value).filter(x=>x && typeof x === 'object') : [];
function time(value) {
  const ms = typeof value?.toMillis === 'function' ? value.toMillis() :
    typeof value === 'string' ? Date.parse(value) : value;
  return Number.isFinite(ms) && ms > 0 && ms <= 8.64e15 ? ms : null;
}
const score = (value,max) => Number.isFinite(value) ? String(value) + (Number.isFinite(max) ? '/'+max : '') : '';
const dated = value => time(value) ? fmt.format(time(value)) : '';
function withinPeriod(value, period, now = Date.now()) {
  if (!time(value)) return false;
  const today = dateKey.format(now), key = dateKey.format(time(value));
  if (key > today) return false;
  if (period === 'day') return key === today;
  if (period === 'month') return key.slice(0,7) === today.slice(0,7);
  const monday = new Date(today+'T00:00:00Z');
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay()+6)%7);
  return key >= monday.toISOString().slice(0,10);
}
function placementSummary(p) {
  const tiers = dataValues(p.tiers);
  const total = tiers.length && tiers.every(t=>Number.isFinite(t.n)) ? tiers.reduce((n,t)=>n+t.n,0) : null;
  return [score(p.score,total),typeof p.level === 'string' && p.level].filter(Boolean).join(' · ');
}
function placementHistory(active, archived) {
  const entries = new Map();
  for (const r of [...archived,active]) if (r && time(r.date)) entries.set(time(r.date),r);
  const history = [...entries.values()].sort((a,b)=>time(b.date)-time(a.date));
  return active && !time(active.date) ? [active,...history] : history;
}

let auth, authSDK, db, fs, currentUser, generation = 0, model;
const google = u => u?.emailVerified && u.providerData.some(p=>p.providerId==='google.com');
function node(tag,text,parent) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}
function link(parent,id,label = modules[id].practice) {
  const a = node('a',label,parent);
  a.href = modules[id].url;
}
function list(parent,items) {
  const ul = node('ul','',parent);
  items.forEach(s=>node('li',s,ul));
}
function state(result) {
  if (!result) return 'Đang đọc dữ liệu…';
  if (result.error) return result.error;
  return result.data ? '' : 'Chưa có dữ liệu trên tài khoản.';
}
function content(result) { return result?.data || null; }
function syncLine(parent, results) {
  for (const [label,result] of results) {
    if (!result?.readAt) continue;
    const saved = dated(result.data?.updatedAt);
    node('p',label+' · Đọc từ Firebase '+dated(result.readAt)+(saved ? ' · Nguồn cập nhật '+saved : ''),parent);
  }
}
function examsFrom(result) {
  return dataValues(content(result)?.state?.mockExams)
    .sort((a,b)=>(time(b.submittedAt)||0)-(time(a.submittedAt)||0));
}
function examName(r) {
  return Number.isInteger(r.exam) ? 'Đề '+r.exam : 'Thi thử HK1';
}
function examSummary(r) {
  return [examName(r),score(r.total,10),r.essayConfirmed === false && 'tự luận tạm tính',dated(r.submittedAt)].filter(Boolean).join(' · ');
}
function focusItem(root,id,title,description) {
  const section = node('div','',root);
  node('h3',title,section);
  node('p',description,section);
  link(section,id);
}
function practiceAnswers(source,result) {
  const journal = content(result)?.state?.[source.journal];
  if (!Array.isArray(journal)) return [];
  return journal.filter(entry=>typeof entry?.correct==='boolean').map(entry=>({
    ...entry,question:entry[source.question||'question'],correctAnswer:entry[source.expected||'correctAnswer'], topic:typeof entry[source.topic]==='string' && entry[source.topic].trim() || 'Chưa rõ chủ đề'
  }));
}
function practiceTopics(answers) {
  const topics = new Map();
  for (const answer of answers) {
    const tally = topics.get(answer.topic) || {name:answer.topic,total:0,correct:0};
    tally.total++;
    if (answer.correct) tally.correct++;
    topics.set(answer.topic,tally);
  }
  return [...topics.values()];
}
function practiceMistakes(answers) {
  const latest = new Map();
  for (const answer of answers) {
    if (typeof answer.question === 'string' && answer.question.trim()) {
      latest.set(JSON.stringify([answer.topic,answer.question]),answer);
    }
  }
  return [...latest.values()].filter(answer=>!answer.correct).reverse();
}
function practiceActivity(answers,name,period) {
  const days = new Map();
  for (const answer of answers) {
    if (!withinPeriod(answer.time,period)) continue;
    const at = time(answer.time), day = dateKey.format(at);
    const entry = days.get(day) || {at,count:0};
    entry.at = Math.max(entry.at,at);
    entry.count++;
    days.set(day,entry);
  }
  return [...days.values()].map(({at,count})=>[at,name+' · '+count+' lượt trả lời',true]);
}
function renderPractice(panel,source,result,answers) {
  if (!answers.length) node('p',state(result)||'Chưa có lượt trả lời đã lưu.',panel);
  if (answers.length) {
    const correct = answers.filter(answer=>answer.correct).length;
    node('p',correct+'/'+answers.length+' lượt trả lời đúng trong nhật ký đã lưu.',panel);
    const latest = answers.reduce((at,answer)=>Math.max(at,time(answer.time)||0),0);
    if (latest) node('p','Lần luyện gần nhất · '+dated(latest),panel);
    node('h3','Kết quả theo chủ đề',panel);
    list(panel,practiceTopics(answers).map(topic=>topic.name+' · '+topic.correct+'/'+topic.total+' lượt đúng'));
    const mistakes = practiceMistakes(answers);
    if (mistakes.length) {
      const review = node('details','',panel);
      node('summary','Câu cần xem lại ('+mistakes.length+')',review);
      for (const answer of mistakes) {
        const item = node('details','',review);
        node('summary',answer.question,item);
        node('p',answer.topic,item);
        if (['string','number'].includes(typeof answer.answer)) node('p','Câu trả lời của em · '+answer.answer,item);
        if (['string','number'].includes(typeof answer.correctAnswer)) node('p','Đáp án · '+answer.correctAnswer,item);
      }
    }
  }
  link(panel,source.id);
  syncLine(panel,[['Nhật ký luyện tập',result]]);
}
function render() {
  const [focus,recent,activity,subjects] = ['focus','recent','activity','subjects'].map($);
  for (const el of [focus,recent,activity,subjects]) el.replaceChildren();
  if (!model) {
    node('p','Kết quả và bài cần ôn sẽ hiện khi tài khoản có dữ liệu đọc được.',focus);
    return;
  }
  const {hg,placement,archive,rabbit,million,pendingHG,pendingRabbit,results,profiles} = model;
 const newResults=(content(results)||[]).slice().sort((a,b)=>b.finishedAt-a.finishedAt);
 const resultName=r=>modules[r.game]?.name||r.game;
 const resultLine=r=>resultName(r)+' · '+r.skill+' · '+r.correct+'/'+r.total+' · '+dated(r.finishedAt);
 for(const source of resultSources){const latest=newResults.find(r=>r.game===source.id);if(latest&&latest.correct<latest.total)focusItem(focus,source.id,source.name,latest.skill+' · '+latest.correct+'/'+latest.total+' câu đúng. Xem lại nội dung chưa đạt.');}
  const exams = examsFrom(hg), latestExam = exams[0];
  const current = content(placement)?.value;
  const history = placementHistory(current,content(archive)||[]);
  const skills = Object.entries(current?.skills || {}).filter(([,v])=>Number.isFinite(v?.n)&&v.n>0&&Number.isFinite(v.c)&&v.c>=0&&v.c<=v.n);
  const weak = skills.filter(([,v])=>v.c<v.n).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n)[0];
  const misses = dataValues(latestExam?.mistakes);
  if (misses.length) {
    const results = dataValues(latestExam.topics).filter(t=>Number.isFinite(t.got)&&Number.isFinite(t.max)&&t.got<t.max&&typeof t.name==='string');
    focusItem(focus,'hg',modules.hg.name,examName(latestExam)+' · '+misses.length+' câu hoặc ý cần xem lại'+(results.length?' · '+results.slice(0,3).map(t=>t.name).join(', '):'')+'.');
  }
  if (weak) focusItem(focus,'placement','English Placement Quest',weak[0]+' · '+weak[1].c+'/'+weak[1].n+' câu đúng. Ôn nhóm kỹ năng này trước lần làm tiếp theo.');
  if (['B1','B2','C1','C2'].includes(current?.level)) {
    const next = !rabbit?.data?.value && rabbit?.readAt ? 'rabbit' :
      !million?.data?.value && million?.readAt ? 'million' : null;
    if (next) focusItem(focus,'rabbit','Rabbit Hole',chapterNames[next]+' · Đủ điều kiện theo Placement '+current.level+'.');
  }
  const practice = practiceSources.map(source=>{
    const result = model.practice?.[source.id];
    const answers = practiceAnswers(source,result);
    const next = practiceMistakes(answers)[0];
    if (next && next.topic !== 'Chưa rõ chủ đề') {
      focusItem(focus,source.id,source.name,'Xem lại chủ đề '+next.topic+' từ lần luyện đã lưu.');
    }
    return {source,result,answers};
  });
  if (!focus.childElementCount) node('p','Chưa đủ dữ liệu để đề xuất bài tiếp theo.',focus);

  if (latestExam) node('p',modules.hg.name+' · '+examSummary(latestExam),recent);
  if (current) node('p','English Placement Quest · '+[placementSummary(current),dated(current.date)].filter(Boolean).join(' · '),recent);
  for(const r of newResults.slice(0,6))node('p',resultLine(r),recent);
  if (!recent.childElementCount) node('p','Chưa có kết quả thi để hiển thị.',recent);

  const entries = [
    ...newResults.map(r=>[r.finishedAt,resultName(r)+' · '+r.correct+'/'+r.total]),
    ...profileSources.flatMap(s=>(Array.isArray(content(profiles?.[s.id])?.state?.history)?content(profiles?.[s.id]).state.history:[]).map(r=>[r.time||r.date,s.name+' · '+(r.id||'Lượt hoàn thành')])),
    ...practice.flatMap(({source,answers})=>practiceActivity(answers,source.name,$('period').value)),
    ...exams.map(r=>[r.submittedAt,'World Explorer · '+examName(r)]),
    ...history.map(r=>[r.date,'English Placement Quest']),
    ...Object.entries({rabbit,million}).map(([key,r])=>[r?.data?.value?.lastStarted,'Rabbit Hole · Lần chơi gần nhất của '+chapterNames[key]])
  ].filter(([at])=>withinPeriod(at,$('period').value)).sort((a,b)=>time(b[0])-time(a[0]));
  if (entries.length) list(activity,entries.map(([at,label,byDay])=>(byDay ? dateKey.format(time(at)).split('-').reverse().join('/') : dated(at))+' · '+label));
  else node('p','Chưa có hoạt động có thời điểm trong khoảng này.',activity);

  const detail = id => {
    const panel = node('details','',subjects);
    node('summary',modules[id].name,panel);
    return panel;
  };
  const hgDetail = detail('hg');
  if (!exams.length) node('p',state(hg)||'Chưa có bài thi thử đã lưu.',hgDetail);
  if (pendingHG) node('p','Chưa đồng bộ · Thiết bị này còn kết quả LSĐL đang chờ.',hgDetail);
  for (const r of exams) {
    const box = node('details','',hgDetail);
    node('summary',examSummary(r),box);
    const sections = [['Trắc nghiệm',r.scores?.mc,3],['Đúng/sai',r.scores?.tf,4],['Tự luận',r.scores?.essay,3]];
    const known = sections.filter(([,n])=>Number.isFinite(n));
    if (known.length) node('p',known.map(([label,n,max])=>label+' '+score(n,max)).join(' · '),box);
    if (Number.isFinite(r.durationSec) && r.durationSec>0) node('p','Thời gian làm bài '+Math.floor(r.durationSec/60)+' phút '+(r.durationSec%60)+' giây',box);
    const topics = dataValues(r.topics).filter(t=>Number.isFinite(t.got)&&Number.isFinite(t.max)&&t.max>0);
    if (topics.length) {
      node('h4','Kết quả theo chủ đề trong lần thi này',box);
      list(box,topics.map(t=>t.name+' · '+score(t.got,t.max)+(t.got<t.max?' · Cần củng cố':' · Đạt trọn điểm lần này')));
    }
    for (const m of dataValues(r.mistakes)) {
      const issue = node('details','',box);
      node('summary',m.question||'Ý cần đối chiếu',issue);
      if (typeof m.answer==='string') node('p','Câu trả lời của em · '+m.answer,issue);
      if (typeof m.correct==='string') node('p','Đáp án hoặc ý cần đạt · '+m.correct,issue);
    }
  }
  link(hgDetail,'hg');
  syncLine(hgDetail,[['Hồ sơ LSĐL',hg]]);
  const pl = detail('placement');
  if (!history.length) node('p',state(placement)||'Chưa có kết quả Placement đã lưu.',pl);
  if (archive?.error) node('p','Lịch sử lần thi cũ · '+archive.error,pl);
  if (archive?.more) node('p','Hiển thị tối đa 30 lần thi gần nhất trong kho lưu.',pl);
  if (history.length) list(pl,history.map(r=>[placementSummary(r),dated(r.date),Number.isFinite(r.minutes)&&r.minutes>0&&r.minutes+' phút làm bài'].filter(Boolean).join(' · ')));
  if (skills.length) list(pl,skills.map(([name,v])=>name+' · '+v.c+'/'+v.n+' câu đúng'+(v.c<v.n?' · Cần củng cố':' · Đúng hết lần này')));
  if (current) node('p','Điểm hiển thị là phần được chấm tự động. Không có điểm Writing trong bản ghi này.',pl);
  link(pl,'placement');
  syncLine(pl,[['Kết quả hiện hành',placement]]);
  const rh = detail('rabbit');
  if (pendingRabbit) node('p','Chưa đồng bộ · Thiết bị này còn lượt chơi Rabbit Hole đang chờ.',rh);
  for (const [key,r] of Object.entries({rabbit,million})) {
    node('h3',chapterNames[key],rh);
    const p = r?.data?.value;
    node('p',p?.plays === 0 ? 'Chưa học · 0 lượt đã lưu.' : p ? [p.level,Number.isFinite(p.plays)&&p.plays+' lượt đã lưu',Number.isFinite(p.best)&&'Kết quả tốt nhất · '+p.best+' câu đúng'].filter(Boolean).join(' · ') :
      state(r)||'Chưa có tiến độ đã lưu.',rh);
  }
  link(rh,'rabbit');
  syncLine(rh,[['Hop Hop',rabbit],['Dig Dig',million]]);
  for (const {source,result,answers} of practice) renderPractice(detail(source.id),source,result,answers);
 for(const s of resultSources){const panel=detail(s.id),rows=newResults.filter(r=>r.game===s.id);if(!rows.length)node('p',state(results)||'Chưa có kết quả trên cloud.',panel);else{node('p',rows.length+' lượt đã đọc từ cloud.',panel);list(panel,rows.slice(0,30).map(resultLine));if(rows.length>30)node('p','Hiển thị 30 lượt gần nhất.',panel);}link(panel,s.id);syncLine(panel,[['Kết quả học tập',results]]);}
 for(const s of profileSources){const panel=detail(s.id),r=profiles?.[s.id],p=content(r)?.state;if(!p)node('p',state(r),panel);else{const history=Array.isArray(p.history)?p.history:[];if(history.length)list(panel,history.slice(-30).reverse().map(x=>[x.id||'Lượt hoàn thành',Number.isFinite(x.score)?score(x.score,s.id==='mutts'?100:x.total):'',dated(x.time||x.date)].filter(Boolean).join(' · ')));const best=Object.entries(p.best||{}).filter(([,n])=>Number.isFinite(n));if(best.length)list(panel,best.map(([k,n])=>k+' · '+n));if(!history.length&&!best.length)node('p','Hồ sơ đã đọc; chưa có kết quả đủ cấu trúc để hiển thị.',panel);}link(panel,s.id);syncLine(panel,[['Hồ sơ',r]]);}
}

function localPending(key, read) {
  try { return dataValues(read ? read() : JSON.parse(localStorage.getItem(key)||'{}')).length > 0; }
  catch { return false; }
}
function message(error) {
  if (['permission-denied','unauthenticated'].includes(error?.code)) return 'Tài khoản hiện không có quyền đọc nguồn này.';
  return 'Lỗi kết nối · Chưa đọc được dữ liệu từ Firebase.';
}
async function readDoc(path) {
  try {
    const snap = await fs.getDocFromServer(fs.doc(db,...path));
    if (snap.metadata.hasPendingWrites) return {error:'Chưa đồng bộ · Bản ghi trên thiết bị còn thay đổi đang chờ.'};
    return {data:snap.exists()?snap.data():null,readAt:Date.now()};
  } catch(error) { return {error:message(error)}; }
}
async function readArchive(uid) {
  try {
    const q = fs.query(fs.collection(db,'english_learning',uid,'attempts'),fs.orderBy(fs.documentId(),'desc'),fs.limit(31));
    const snap = await fs.getDocsFromServer(q);
    return {data:snap.docs.filter(d=>!d.metadata.hasPendingWrites).slice(0,30).map(d=>d.data()?.value).filter(Boolean),more:snap.size>30};
  } catch(error) { return {error:message(error)}; }
}
async function load(user) {
  currentUser = user;
  const request = ++generation;
  model = null;
  render();
  $('refresh').hidden = !google(user);
  $('signin').hidden = google(user);
  if (!google(user)) {
    $('notice').textContent = 'Đăng nhập tài khoản Google đã xác minh dùng trong Noel Learning World.';
    return;
  }
  $('notice').textContent = 'Đang đọc dữ liệu học tập…';
  const uid = user.uid;
  const english = id => readDoc(['english_learning',uid,'records',id]);
  const practiceReads = practiceSources.map(async source=>[source.id,await readDoc([source.collection,uid])]);
  const profileReads=profileSources.map(async s=>[s.id,await readDoc([s.collection,uid])]);
  const resultRead=createResultStore(db,fs,auth,uid).list().then(data=>({data,readAt:Date.now()})).catch(e=>({error:message(e)}));
  const [hg,placement,archive,rabbit,million,practice,profiles,results] = await Promise.all([
    readDoc(['players_hg',uid]),english('placement'),readArchive(uid),english('rabbit'),english('million'),
    Promise.all(practiceReads).then(Object.fromEntries),Promise.all(profileReads).then(Object.fromEntries),resultRead
  ]);
  if (request!==generation || auth.currentUser?.uid!==uid) return;
  model = {hg,placement,archive,rabbit,million,practice,profiles,results,
    pendingHG:localPending('lsdl-mock-pending-v2:'+uid),
    pendingRabbit:localPending(null,()=>readEnglishLocal('nlw.englishRoundQueue.v1',{},uid))};
  $('notice').textContent = [hg,placement,archive,rabbit,million,results,...Object.values(practice),...Object.values(profiles)].some(r=>r.error) ?
    'Một số nguồn chưa đọc được. Xem trạng thái trong từng môn.' : 'Đã kiểm tra các nguồn học tập.';
  render();
}
$('period').addEventListener('change',render);
$('refresh').addEventListener('click',()=>load(currentUser));
$('signin').addEventListener('click',async()=>{
  $('signin').disabled = true;
  try { await authSDK.signInWithPopup(auth,new authSDK.GoogleAuthProvider()); }
  catch { $('notice').textContent = 'Chưa đăng nhập được. Hãy thử lại.'; }
  finally { $('signin').disabled = false; }
});
async function boot() {
  try {
    const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
    const [app,a,f] = await Promise.all(['app','auth','firestore'].map(name=>import(base+'firebase-'+name+'.js')));
    const instance = app.getApps().length ? app.getApp() : app.initializeApp(globalThis.MK_FIREBASE_CONFIG);
    authSDK = a;
    fs = f;
    auth = a.getAuth(instance);
    db = f.getFirestore(instance);
    a.onAuthStateChanged(auth,load,()=>{$('notice').textContent='Lỗi kết nối tài khoản.';});
  } catch { $('notice').textContent='Không kết nối được Firebase. Hãy tải lại Dashboard.'; }
}
boot();
