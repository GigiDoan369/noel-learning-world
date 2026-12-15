import './firebase-config.js';
import { readEnglishLocal } from './english-sync.js';

const modules = {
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
function render() {
  const [focus,recent,activity,subjects] = ['focus','recent','activity','subjects'].map($);
  for (const el of [focus,recent,activity,subjects]) el.replaceChildren();
  if (!model) {
    node('p','Kết quả và bài cần ôn sẽ hiện khi tài khoản có dữ liệu đọc được.',focus);
    return;
  }
  const {hg,placement,archive,rabbit,million,pendingHG,pendingRabbit} = model;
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
  if (!focus.childElementCount) node('p','Chưa đủ dữ liệu để đề xuất bài tiếp theo.',focus);

  if (latestExam) node('p',modules.hg.name+' · '+examSummary(latestExam),recent);
  if (current) node('p','English Placement Quest · '+[placementSummary(current),dated(current.date)].filter(Boolean).join(' · '),recent);
  if (!recent.childElementCount) node('p','Chưa có kết quả thi để hiển thị.',recent);

  const entries = [
    ...exams.map(r=>[r.submittedAt,'World Explorer · '+examName(r)]),
    ...history.map(r=>[r.date,'English Placement Quest']),
    ...Object.entries({rabbit,million}).map(([key,r])=>[r?.data?.value?.lastStarted,'Rabbit Hole · Lần chơi gần nhất của '+chapterNames[key]])
  ].filter(([at])=>withinPeriod(at,$('period').value)).sort((a,b)=>time(b[0])-time(a[0]));
  if (entries.length) list(activity,entries.map(([at,label])=>dated(at)+' · '+label));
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
  const [hg,placement,archive,rabbit,million] = await Promise.all([readDoc(['players_hg',uid]),english('placement'),readArchive(uid),english('rabbit'),english('million')]);
  if (request!==generation || auth.currentUser?.uid!==uid) return;
  model = {hg,placement,archive,rabbit,million,
    pendingHG:localPending('lsdl-mock-pending-v2:'+uid),
    pendingRabbit:localPending(null,()=>readEnglishLocal('nlw.englishRoundQueue.v1',{},uid))};
  $('notice').textContent = [hg,placement,archive,rabbit,million].some(r=>r.error) ?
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
