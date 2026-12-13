/* Language Legends | Văn Map module | drop-in for /ngu-van/ */
(()=>{
'use strict';
const host=document.getElementById('home');
const MK=window.MK;
if(!host||!MK||document.getElementById('vanmap')) return;

const style=document.createElement('style');
style.textContent=`
#vanmap{border:1px solid #8f9a63;border-radius:18px;padding:16px;margin:16px 0;background:linear-gradient(180deg,#fffdf4,#f5f8eb);box-shadow:0 8px 26px rgba(0,0,0,.06);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
#vanmap *{box-sizing:border-box}
#vanmap .vm-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
#vanmap h2{margin:0;font-size:1.25rem}
#vanmap p{margin:.35rem 0 0;color:#556}
#vanmap .vm-quotes{font-size:.92rem;color:#635;padding:.6rem .8rem;border-left:4px solid #b7b36f;background:#fffbe6;border-radius:12px;max-width:520px}
#vanmap .vm-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
#vanmap button{border:0;border-radius:12px;padding:10px 12px;background:#e7edd2;color:#283018;font-weight:700;cursor:pointer}
#vanmap button.primary{background:#7b9150;color:#fff}
#vanmap button.ghost{background:#eef1e5;color:#425030}
#vanmap button.active{outline:2px solid #718646;outline-offset:2px}
#vanmap button:disabled{opacity:.55;cursor:not-allowed}
#vanmap .vm-layout{display:grid;grid-template-columns:1.18fr .92fr;gap:16px}
#vanmap .vm-map{position:relative;min-height:420px;border-radius:18px;padding:18px;background:radial-gradient(circle at 20% 20%,#f2f7d7,#d9e3b1 38%,#b0c386 100%);overflow:hidden}
#vanmap .vm-map:before,#vanmap .vm-map:after{content:"";position:absolute;inset:auto auto 0 0;border-radius:50%;filter:blur(1px);opacity:.28}
#vanmap .vm-map:before{width:280px;height:140px;background:#6a8453;left:-40px;bottom:-30px}
#vanmap .vm-map:after{width:220px;height:120px;background:#f5eaa5;right:-30px;top:-28px}
#vanmap .vm-node{position:absolute;transform:translate(-50%,-50%);width:118px;min-height:74px;border-radius:18px;background:rgba(255,255,255,.9);backdrop-filter:blur(6px);padding:8px 9px;box-shadow:0 8px 18px rgba(0,0,0,.10);display:flex;flex-direction:column;justify-content:center;gap:3px;text-align:center;color:#30401b}
#vanmap .vm-node small{display:block;font-weight:600;color:#59694b}
#vanmap .vm-node .icon{font-size:1.15rem}
#vanmap .vm-node.done{background:#f5f9df;border:2px solid #87a04f}
#vanmap .vm-node.locked{opacity:.6;filter:saturate(.7)}
#vanmap .vm-path{position:absolute;height:4px;background:rgba(70,95,43,.3);transform-origin:left center;border-radius:99px}
#vanmap .vm-panel{border-radius:18px;background:#fff;padding:14px;box-shadow:0 6px 18px rgba(0,0,0,.05);min-height:420px;display:flex;flex-direction:column}
#vanmap .vm-badge{display:inline-block;padding:.22rem .55rem;border-radius:999px;font-size:.8rem;background:#edf2df;color:#51603b;font-weight:700}
#vanmap .vm-title{margin:10px 0 6px;font-size:1.15rem}
#vanmap .vm-desc{color:#465;line-height:1.4}
#vanmap .vm-list{display:grid;gap:8px;margin:12px 0}
#vanmap .vm-list button{text-align:left;background:#f5f7ef;color:#2f3d24;font-weight:700}
#vanmap .vm-quest{margin-top:auto;border-top:1px solid #e7eadc;padding-top:12px}
#vanmap .vm-status{margin-top:8px;padding:10px 12px;border-radius:12px;background:#f6f7f2;color:#485}
#vanmap .vm-mini{margin-top:12px;padding:12px;border-radius:14px;background:#f8fbef;border:1px solid #e3ead0}
#vanmap .vm-mini h4{margin:0 0 8px}
#vanmap .vm-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#vanmap .vm-choice,.vm-chip{display:inline-flex;align-items:center;justify-content:center;padding:8px 10px;border-radius:12px;background:#fff;border:1px solid #dfe8c4;font-weight:700;cursor:pointer}
#vanmap .vm-choice.good{background:#e4f4d8;border-color:#8ebb69}
#vanmap .vm-choice.bad{background:#fde0d8;border-color:#d99482}
#vanmap .vm-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
#vanmap input[type=text]{width:100%;padding:10px 12px;border:1px solid #d9dfca;border-radius:12px;font:inherit}
#vanmap .vm-card{padding:10px 12px;border:1px solid #dde5c8;border-radius:12px;background:#fff}
#vanmap .vm-note{font-size:.9rem;color:#6b755f}
#vanmap .vm-story-steps{display:grid;gap:6px;margin:10px 0}
#vanmap .vm-story-step{padding:9px 10px;border-radius:12px;background:#fff;border:1px solid #dbe3c5}
#vanmap .vm-story-step.done{background:#eef6dc;border-color:#8fb362}
#vanmap .vm-foot{margin-top:12px;font-size:.9rem;color:#667}
@media (max-width:920px){#vanmap .vm-layout{grid-template-columns:1fr}#vanmap .vm-panel{min-height:unset}#vanmap .vm-map{min-height:380px}}

/* The new atlas replaces the old world, without replacing its question engine. */
#home.vm-atlas-active #map,#home.vm-atlas-active #worldWrap{display:none!important}
#vanmap{color-scheme:light;color:#302d24;background:#f7f0df;border:1px solid #a69466;padding:12px;box-shadow:0 18px 45px #081d1d70;isolation:isolate}
#vanmap h2,#vanmap h3,#vanmap h4{color:#29433b;font-family:Georgia,serif}
#vanmap .vm-head{padding:12px 14px;align-items:center}
#vanmap .vm-head h2{font-size:clamp(24px,4.4vw,40px);letter-spacing:-.7px;line-height:1.12}
#vanmap .vm-eyebrow{font-size:10px;font-weight:900;letter-spacing:3px;color:#886f43;margin-bottom:7px}
#vanmap .vm-head p{color:#645d48;font-size:14px}
#vanmap .vm-quotes{font-size:12px;background:#eee4ca;color:#594c32;border-color:#b09b64;max-width:290px}
#vanmap .vm-toolbar{padding:0 12px;margin:5px 0 14px}
#vanmap button.ghost{position:static;transform:none;pointer-events:auto;z-index:auto;box-shadow:none;white-space:normal}
#vanmap button{color:#344334;font-family:inherit}
#vanmap button.primary{background:#385f50;color:#fff8e2}
#vanmap .vm-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
#vanmap .vm-map{min-height:0;padding:0;position:relative;background:#355f66;border:2px solid #78694b;border-radius:12px;overflow:hidden;isolation:isolate;box-shadow:0 8px 20px #413b2935}
#vanmap .vm-map:before,#vanmap .vm-map:after{display:none}
#vanmap .vm-atlas-scroll{overflow-x:auto;overscroll-behavior-x:contain;scrollbar-color:#a78f5c #23434c}
#vanmap .vm-atlas-stage{position:relative;width:100%;aspect-ratio:1000/660;min-width:660px;background:url('lost-words-atlas.svg?v=1') center/100% 100% no-repeat}
#vanmap #vm-paths,#vanmap #vm-nodes{position:absolute;inset:0}
#vanmap #vm-nodes{pointer-events:none}
#vanmap button.vm-node{pointer-events:auto;width:17%;height:22%;min-height:0;max-width:none;padding:0;background:transparent;border:0;border-radius:10px;box-shadow:none;backdrop-filter:none;transform:translate(-50%,-68%);display:flex;justify-content:flex-end;align-items:center;color:#fff4d8;gap:0;z-index:1;outline:none}
#vanmap button.vm-node:hover,#vanmap button.vm-node:focus-visible{background:#f8e8ad20;outline:2px dashed #fff1c5;outline-offset:1px}
#vanmap .vm-node .vm-name{display:block;max-width:100%;padding:5px 9px;background:#263e37f5;border:1px solid #d4bc7c;border-radius:5px;box-shadow:0 3px 0 #1e3028a0;font-family:Georgia,serif;font-size:clamp(11px,1.45vw,17px);line-height:1.1;font-weight:700;text-align:center;color:#ffebbd}
#vanmap .vm-node .vm-name small{font:700 9px system-ui;color:#ecd8a6;margin-bottom:2px;letter-spacing:1.2px}
#vanmap .vm-node.selected{z-index:2}
#vanmap .vm-node.selected .vm-name{background:#f3d58b;color:#302f23;border-color:#fff4c6;box-shadow:0 0 0 2px #775b2d,0 5px 12px #24363070}
#vanmap .vm-node.selected .vm-name small{color:#66532c}
#vanmap .vm-node.done .vm-name:after{content:' ✓';color:#a5e0a6;font-weight:900}
#vanmap .vm-node.selected.done .vm-name:after{color:#326844}
#vanmap .vm-atlas-caption{padding:9px 13px;background:#1d383b;color:#e9d9b3;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px}
#vanmap .vm-atlas-caption strong{color:#f3d38b}
#vanmap .vm-traveler{position:absolute;z-index:3;pointer-events:none;width:27px;height:27px;border:2px solid #fff2b3;background:#e8a94c;border-radius:50%;display:grid;place-items:center;color:#263e37;font-size:15px;box-shadow:0 2px 8px #142c2b;transition:left .65s ease,top .65s ease;transform:translate(-50%,-50%)}
#vanmap .vm-panel{min-height:0;padding:20px;border:1px solid #b9ad8a;background:#fff9eb;color:#302d24;scroll-margin-top:12px}
#vanmap .vm-panel .vm-title{font:700 clamp(23px,3vw,30px) Georgia,serif;color:#29433b}
#vanmap .vm-panel .vm-mini{background:#f5f3e5;border:1px solid #d6cfaf}
#vanmap .vm-panel .vm-card{color:#302d24;background:#fffef7}
#vanmap .vm-panel input,#vanmap .vm-panel textarea,#vanmap dialog textarea,#vanmap dialog select{color:#302d24;background:#fffef7;border:1px solid #b9ad8a}
#vanmap dialog{max-width:min(780px,92vw);width:100%;max-height:85vh;overflow:auto;background:#fff9eb;color:#302d24;border:2px solid #a69466;border-radius:16px;padding:20px}
#vanmap dialog::backdrop{background:#122d32b0}
#vanmap dialog textarea{display:block;width:100%;min-height:170px;padding:10px;border-radius:9px;font:inherit}
#vanmap dialog select{display:block;width:100%;padding:10px;border-radius:9px;font:inherit;margin:10px 0}
#vanmap dialog details{margin:8px 0;padding:8px;border:1px solid #d9d0b4;border-radius:8px}
@media(max-width:720px){#vanmap .vm-atlas-stage{min-width:680px}#vanmap .vm-head{padding:8px}#vanmap .vm-panel{padding:12px}#vanmap .vm-atlas-caption{font-size:11px}}
@media(prefers-reduced-motion:reduce){#vanmap .vm-traveler{transition:none}}

/* Original painted illustration. Invisible semantic buttons follow the existing signs. */
#vanmap .vm-atlas-stage{aspect-ratio:1672/941;min-width:680px;background:#59745e url('storybook-map.svg?v=1') center/100% 100% no-repeat}
#vanmap button.vm-node{background:transparent;transform:translate(-50%,-50%);border:2px solid transparent;border-radius:12px;box-shadow:none;padding:0;display:block}
#vanmap button.vm-node:hover,#vanmap button.vm-node:focus-visible{border:2px solid #ffe5a1;outline:2px solid #755a35;background:#ffefaa18}
#vanmap button.vm-node.selected{border-color:#e7c16f;background:#ffe6ab12;box-shadow:0 0 8px #c99e51}
#vanmap button.vm-node.done:after{content:'✓';position:absolute;right:1%;top:-9%;background:#355d46;color:#fff4d4;border:1px solid #f4dfae;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-weight:800}
#vanmap .vm-map-profile{position:absolute;z-index:3;left:1.1%;top:1.3%;width:17.2%;height:11.5%;display:flex;align-items:center;justify-content:center;flex-direction:column;background:#f1dcb0;border:2px solid #987748;border-radius:12px;color:#4e3c25;font:700 clamp(10px,1.65vw,21px) Georgia,serif;text-align:center}
#vanmap .vm-map-profile small{color:#6d593b;font:600 clamp(9px,1.15vw,13px) system-ui,sans-serif}
#vanmap .vm-art-controls{position:absolute;inset:0;pointer-events:none;z-index:4}
#vanmap .vm-art-controls button{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;border:2px solid transparent;background:transparent;border-radius:9px;padding:0}
#vanmap .vm-art-controls button:hover,#vanmap .vm-art-controls button:focus-visible{border-color:#fce5ae;outline:1px solid #775a33;background:#ffeabc24}
#vanmap .vm-art-controls button[aria-pressed=true]{border-color:#fce5ae;box-shadow:0 0 7px #c89440}

#vanmap .vm-atlas-stage.vm-comic-ready{aspect-ratio:1672/941;background:#a9e55b url('noel-comic-map.png') center/100% 100% no-repeat}
#vanmap .vm-comic-ready .vm-map-profile{display:none}
#vanmap .vm-comic-ready button.vm-node,#vanmap .vm-comic-ready .vm-art-controls button{border:2px solid transparent;background:transparent;box-shadow:none}
#vanmap .vm-comic-ready button.vm-node:hover,#vanmap .vm-comic-ready button.vm-node:focus-visible,#vanmap .vm-comic-ready .vm-art-controls button:hover,#vanmap .vm-comic-ready .vm-art-controls button:focus-visible{outline:3px solid #fff;outline-offset:2px;border-color:#222;background:#fff1}
#vanmap .vm-comic-ready button.vm-node.selected{border-color:transparent;box-shadow:none}
#vanmap .vm-comic-ready .vm-art-controls .vm-favourites-art::after{content:'Favourites';position:absolute;left:41.5%;top:20%;width:52%;height:57%;display:flex;align-items:center;justify-content:center;background:linear-gradient(170deg,#d78af8 0%,#ca78f9 37%,#b567fb 100%);color:#171019;font-family:ui-rounded,'Arial Rounded MT Bold',system-ui,sans-serif;font-size:clamp(8px,2vw,23px);font-weight:900;line-height:1;letter-spacing:-.045em;border-radius:5px;pointer-events:none;white-space:nowrap;text-shadow:0 .5px #171019}

/* Storybook chapter navigation: same map, same mini-game DOM and saved data. */
#vanmap{overflow-anchor:none}
#vanmap .vm-layout{perspective:1600px;perspective-origin:left top;overflow-anchor:none}
#vanmap .vm-book.vm-turn-in,#vanmap .vm-map.vm-turn-back{transform-origin:left top}
#vanmap .vm-panel[hidden],#vanmap .vm-map[hidden]{display:none!important}
#vanmap .vm-panel.vm-book{position:relative;display:grid;grid-template-columns:minmax(0,.78fr) minmax(0,1.25fr);gap:0;padding:0;overflow:hidden;border:1px solid #a58c60;border-radius:10px 16px 16px 10px;background:#fff8e9;box-shadow:0 6px 0 #c8b58d,0 10px 0 #786044,0 18px 32px #2f261e38;min-height:430px;transform-origin:left center;backface-visibility:hidden;color:#433c2e}
#vanmap .vm-book-nav{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 19px;background:#eee0c0;border-bottom:1px solid #cbb78f}
#vanmap .vm-book-nav button{background:#e2d2af;border:1px solid #bba679;color:#4e4935}
#vanmap .vm-chapter-number{font:700 12px Georgia,serif;letter-spacing:1.4px;color:#735d3c}
#vanmap .vm-book-left,#vanmap .vm-book-right{min-width:0;padding:clamp(16px,3vw,32px);background:linear-gradient(90deg,#f9eed7,#fff9ed 9%,#fff9ed 92%,#e5d5b6);display:flex;flex-direction:column;gap:8px}
#vanmap .vm-book-right{background:linear-gradient(90deg,#d9c6a3,#fffaf0 5%,#fffaf0 95%,#efe2c7);border-left:1px solid #bba57c}
#vanmap .vm-book-left .vm-title{color:#435b42;font-size:clamp(25px,3.5vw,36px);line-height:1.18;margin:8px 0 6px;outline:none}
#vanmap .vm-book-left .vm-badge{align-self:flex-start;background:#ede4cd;color:#6f5b38}
#vanmap .vm-book-left .vm-desc{font:17px/1.65 Georgia,serif;color:#514a36}
#vanmap .vm-book-left .vm-quest{margin-top:10px;border-top:1px solid #d3c5a7}
#vanmap .vm-book-left .vm-list button{border:1px solid #d6c9a7;background:#f6f0df}
#vanmap .vm-book-right .vm-mini{margin-top:0;background:#fffdf5;border:1px solid #ded1b2;line-height:1.6;box-shadow:0 2px 5px #8b754514}
#vanmap .vm-book-right .vm-status{background:#f1ebd9;color:#4f6445;line-height:1.5}
#vanmap .vm-book-footer{grid-column:1/-1;text-align:center;padding:10px;color:#846b44;font:italic 12px Georgia,serif;background:#f7edd6;border-top:1px solid #d8c8a8}
#vanmap .vm-book.vm-turn-in{animation:vm-page-in .58s cubic-bezier(.2,.72,.24,1) both}
#vanmap .vm-map.vm-turn-back{transform-origin:left center;animation:vm-page-back .52s cubic-bezier(.2,.72,.24,1) both;backface-visibility:hidden}
@keyframes vm-page-in{0%{transform:rotateY(-78deg);filter:brightness(.85)}55%{filter:brightness(.97)}100%{transform:rotateY(0);filter:brightness(1)}}
@keyframes vm-page-back{0%{transform:rotateY(70deg);filter:brightness(.88)}100%{transform:rotateY(0);filter:brightness(1)}}
@media(max-width:720px){#vanmap .vm-panel.vm-book{grid-template-columns:minmax(0,1fr);min-height:0}#vanmap .vm-book-left,#vanmap .vm-book-right{padding:17px;background:#fff9ed}#vanmap .vm-book-right{border-left:0;border-top:1px solid #cbb78f}#vanmap .vm-book-nav{padding:10px;flex-wrap:wrap}}
@media(prefers-reduced-motion:reduce){#vanmap .vm-book.vm-turn-in,#vanmap .vm-map.vm-turn-back{animation:none}}

/* Comic map first, in the same stable viewport as the ELA cover. */
#vanmap{display:flex;flex-direction:column;gap:10px;padding:0;margin:0;background:transparent;border:0;border-radius:0;box-shadow:none}
#vanmap .vm-layout{order:0;min-width:0;perspective:none}
#vanmap .vm-head{order:2;padding:8px 0}
#vanmap .vm-toolbar{order:1;padding:0;margin:3px 0;gap:7px}
#vanmap .vm-foot{order:3;margin:0}
#vanmap .vm-map{min-width:0;width:100%;border:3px solid #252525;border-radius:9px;box-shadow:4px 4px #252525;background:#f9ebcf}
#vanmap .vm-atlas-scroll{overflow:hidden;width:100%;min-width:0}
#vanmap .vm-atlas-stage,#vanmap .vm-atlas-stage.vm-comic-ready{width:100%;min-width:0;max-width:100%;aspect-ratio:1672/941}
#vanmap .vm-atlas-caption{justify-content:center;flex-wrap:wrap;gap:3px 8px;background:#f4d642;color:#252525;border-top:3px solid #252525;padding:9px;text-align:center}
#vanmap .vm-atlas-caption strong{color:#252525;overflow-wrap:anywhere;max-width:100%;font-size:clamp(9px,2vw,15px);letter-spacing:.02em}
#vanmap .vm-atlas-caption span{font-size:12px}
#vanmap .vm-toolbar button{background:#fffdf6;border:2px solid #252525;border-radius:5px;color:#252525;min-height:40px;box-shadow:2px 2px #252525}
#vanmap .vm-toolbar button.active{background:#f4d642;outline:none}
#vanmap .vm-book.vm-turn-in,#vanmap .vm-map.vm-turn-back{animation:none;transform:none}
#vanmap .vm-book.vm-turn-in,#vanmap .vm-map.vm-turn-back,#vanmap .vm-traveler{transition:none}
#vanmap:has(.vm-book:not([hidden])) .vm-head,#vanmap:has(.vm-book:not([hidden])) .vm-toolbar,#vanmap:has(.vm-book:not([hidden])) .vm-foot{display:none}
@media(max-width:720px){#vanmap .vm-atlas-stage,#vanmap .vm-atlas-stage.vm-comic-ready{min-width:0}#vanmap .vm-atlas-caption{padding:8px 4px}#vanmap .vm-atlas-caption span{font-size:11px}#vanmap .vm-comic-ready .vm-art-controls .vm-favourites-art::after{font-size:clamp(5px,1.55vw,11px)}#vanmap .vm-head h2{font-size:24px}#vanmap .vm-map{box-shadow:3px 3px #252525}}
`;
style.textContent+=`
#vanmap .vm-crystal-route{position:relative;z-index:4;padding:12px;background:#fffdf6;border-top:3px solid #252525;color:#252525}
#vanmap .vm-crystal-route p{margin:5px 0 9px;color:#413b32;font-size:13px}
#vanmap .vm-crystal-buttons{display:flex;flex-wrap:wrap;gap:7px}
#vanmap .vm-crystal-route button{min-height:42px;border:2px solid #252525;border-radius:5px;background:#fffdf6;color:#252525;padding:7px 10px;font-size:13px;box-shadow:2px 2px #252525}
#vanmap .vm-crystal-route button.vm-outline-link,#vanmap .vm-crystal-route button.vm-boss-ready{background:#f4d642}
#vanmap .vm-crystal-route button.vm-crystal-done{background:#e0efd9}
`;
document.head.append(style);

const areas=[
 {id:'vocab',name:'Rừng ngôn từ',icon:'🌳',tag:'Từ vựng · từ láy · Hán Việt',x:17,y:22,zone:3,desc:'Rèn vốn từ theo chủ đề, tìm từ nối tiếp, săn từ láy và phân loại Hán Việt.'},
 {id:'sentence',name:'Xưởng câu chữ',icon:'⚙️',tag:'Ghép câu · diễn đạt',x:50,y:18,zone:2,desc:'Ghép các mảnh câu để tạo câu hoàn chỉnh, mở rộng câu và luyện diễn đạt rõ ràng.'},
 {id:'detective',name:'Làng bí ẩn',icon:'🔎',tag:'Đọc hiểu · suy luận',x:79,y:27,zone:0,desc:'Tìm bằng chứng trong văn bản, suy luận nhân vật và trả lời sát đề đọc hiểu.'},
 {id:'poetry',name:'Thung lũng thi ca',icon:'🎐',tag:'Thơ · biện pháp tu từ',x:68,y:54,zone:4,desc:'Nhận diện hình ảnh thơ, phép so sánh, nhân hóa và ghép nhịp điệu.'},
 {id:'memory',name:'Thư viện ký ức',icon:'📚',tag:'Tác phẩm · chi tiết',x:45,y:49,zone:1,desc:'Ghi nhớ tác phẩm, nhân vật, từ khóa và mở dần các mảnh ghép kiến thức.'},
 {id:'logic',name:'Thành phố lý lẽ',icon:'🏛️',tag:'Lập luận · cảm thụ',x:24,y:56,zone:5,desc:'Luyện nêu ý kiến, giải thích vì sao và chọn chi tiết hỗ trợ lập luận.'},
 {id:'story',name:'Vương quốc kể chuyện',icon:'🏕️',tag:'Sáng tác · tự luận',x:49,y:78,zone:6,desc:'Luyện kể chuyện và viết lại trải nghiệm theo mạch hợp lý.'}
];
const edges=[[0,1],[1,2],[1,4],[4,3],[4,5],[4,6]];
const key='nl_vanmap_v1';
const blank=()=>({done:{},best:{},laNga:{steps:[false,false,false,false,false,false],drafts:[]},notes:[]});
let state=blank();
let selected='story';
let mapMode='exam';

function load(){
  try{return {...blank(),...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return blank()}
}
function save(){if(window.NLWPrivateEssay?.ready){MK.saveMapSummary?.({best:{...state.best},mastered:storyMastery(),final:essay.final})}else if(window.NLWMapProfileReady)MK.saveMapSummary?.({best:{...state.best}})}
function $(q,root=document){return root.querySelector(q)}
function h(tag,attrs={},html=''){const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')el.className=v;else if(k==='html')el.innerHTML=v;else el.setAttribute(k,v)}if(html)el.innerHTML=html;return el}
function status(msg){$('#vm-status').textContent=msg}
function zoneScore(i){try{const s=MK.get();const z=MK.zones?.[i];return z?(s.best?.[z[0]]||0):0}catch{return 0}}
function zoneReady(i){return zoneScore(i)>=80}
function storyMastery(){return essay.scores.filter(n=>n>=85).length}
function areaObj(id){return areas.find(a=>a.id===id)||areas[0]}

const panel=h('section',{id:'vanmap'});
panel.innerHTML=`
  <div class="vm-head">
    <div>
      <div class="vm-eyebrow">LANGUAGE LEGENDS · WORLD ATLAS</div><h2>The Lost Words</h2>
      <p>Bảy vùng đất. Bảy chìa khóa ngôn từ. Chạm vào công trình để bắt đầu nhiệm vụ.</p>
    </div>
    <div class="vm-quotes"><div><b>Exam Mode</b>: ưu tiên ôn tập · <b>Adventure Mode</b>: mở rộng vốn từ và diễn đạt.</div></div>
  </div>
  <div class="vm-toolbar">
    <button id="vm-adventure">Adventure Mode</button>
    <button id="vm-exam" class="active">Exam Mode</button>
    <button id="vm-writing" class="ghost">✍ Sổ luyện viết</button><button id="vm-boss" class="ghost">🐉 Boss Văn Chương</button>
    <button id="vm-reset" class="ghost">Reset tiến độ map mới</button>
  </div>
  <div class="vm-layout">
    <div class="vm-map">
      <div class="vm-atlas-scroll"><div class="vm-atlas-stage" aria-label="Bản đồ bảy vùng đất"><div id="vm-paths"></div><div id="vm-nodes"></div><div class="vm-map-profile">Language Legends<small>7 vùng đất ngôn từ</small></div><div id="vm-art-controls" class="vm-art-controls"></div></div></div>
      <div class="vm-atlas-caption"><strong>THE KINGDOM OF WORDS</strong><span>Bấm bảng tên địa điểm để học · Không đếm ngược</span></div>
      <section class="vm-crystal-route" aria-label="Đường đến Boss"><strong id="vm-crystal-count"></strong><p id="vm-crystal-hint"></p><div id="vm-crystal-buttons" class="vm-crystal-buttons"></div></section>
    </div>
    <aside class="vm-panel vm-book" hidden aria-labelledby="vm-title">
      <div class="vm-book-nav"><button id="vm-book-back" type="button">← Về bản đồ</button><span id="vm-chapter-number" class="vm-chapter-number"></span></div>
      <div class="vm-book-left">
        <span id="vm-tag" class="vm-badge"></span>
        <div id="vm-title" class="vm-title" role="heading" aria-level="3" tabindex="-1"></div>
        <div id="vm-desc" class="vm-desc"></div>
        <div id="vm-list" class="vm-list"></div>
        <div class="vm-quest">
          <div class="vm-note">Bài luyện cũ giữ nguyên điểm thưởng. Câu trả lời ngắn dùng mẫu để tự đối chiếu.</div>
          <div class="vm-row" id="vm-actions"></div>
        </div>
      </div>
      <div class="vm-book-right">
        <div id="vm-mini"></div>
        <div id="vm-status" class="vm-status" aria-live="polite">Sẵn sàng khám phá.</div>
      </div>
      <div class="vm-book-footer">Language Legends · The Lost Words</div>
    </aside>
  </div>
  <div class="vm-foot">Ôn HK1: ưu tiên tự luận; luyện đọc hiểu, trắc nghiệm và trả lời ngắn ở sáu vùng còn lại.</div>
`;
host.prepend(panel);host.classList.add('vm-atlas-active');
const chapterBook=$('.vm-book',panel),chapterMap=$('.vm-map',panel);
function flipPage(el,cls){el.classList.remove('vm-turn-in','vm-turn-back');}
function resetVanViewport(){const main=document.querySelector('main');if(main){main.scrollTop=0;main.scrollLeft=0;}}
function openChapter(id){
 
 const a=areaObj(id);
 if(selected!==a.id){
   selected=a.id;renderInfo();renderMini();makeNodes();status('Sẵn sàng luyện tập.');
 }
 $('#vm-chapter-number',panel).textContent='CHƯƠNG '+String(areas.indexOf(a)+1).padStart(2,'0')+' / '+String(areas.length).padStart(2,'0');
 chapterMap.hidden=true;chapterBook.hidden=false;
 flipPage(chapterBook,'vm-turn-in');
 $('#vm-title',panel).focus({preventScroll:true});
 // Keep the current viewport; never scroll the book to the top automatically.
 resetVanViewport();
}
function closeChapter(){
 
 chapterBook.hidden=true;chapterMap.hidden=false;
 flipPage(chapterMap,'vm-turn-back');makeNodes();
 const activeNode=$('.vm-node.selected',panel);activeNode?.focus({preventScroll:true});
 resetVanViewport();
}
$('#vm-book-back',panel).onclick=closeChapter;


$('#vm-adventure',panel).onclick=()=>{mapMode='adventure';toggleMode();makeNodes()};
$('#vm-exam',panel).onclick=()=>{mapMode='exam';toggleMode()};
$('#vm-writing',panel).onclick=()=>openWritingNotebook();
$('#vm-boss',panel).onclick=()=>openLegacy(7);
$('#vm-reset',panel).onclick=async()=>{if(confirm('Xóa điểm luyện của Văn Map mới? Bài riêng và dữ liệu game cũ vẫn được giữ nguyên.')){if(essayAccess&&essay.paragraphs.length&&!await essaySave({...essay,scores:essay.paragraphs.map(()=>0),final:0})){status('Chưa lưu được. Không đặt lại điểm.');return}state=blank();save();render()}};

function openLegacy(i){
  try{if(window.MKBusy){status('Đang đồng bộ tài khoản, hãy thử lại.');return;}status('Đang mở bài luyện hiện có...'); MK.openQuest?.(i)}
  catch{status('Không mở được nhiệm vụ cũ.')}}

function toggleMode(){
  $('#vm-adventure',panel).classList.toggle('active',mapMode==='adventure');
  $('#vm-exam',panel).classList.toggle('active',mapMode==='exam');
  status(mapMode==='exam'?'Chế độ ôn thi: tự luận, đọc hiểu, trắc nghiệm và câu trả lời ngắn theo đề cương HK1.':'Chế độ phiêu lưu: mở rộng từ vựng, diễn đạt và cảm thụ.');
  renderMini();
}

const paintedLocations={vocab:[13.9,38,12.5,9],sentence:[38.7,41,13,9],detective:[63.3,45,12,9],poetry:[88.2,51.3,14,10],memory:[23.3,69.5,14,10],logic:[56.1,80.4,14.5,10],story:[86.7,79.4,16,11]};
const comicLocations={vocab:[9.3,44.8,12,12],sentence:[33.1,44.4,11.5,11.5],detective:[62.9,45.1,10.3,11.2],poetry:[90.7,47.3,14,12.1],memory:[17.2,78.2,12.6,11],logic:[53.3,77.6,12.5,11.3],story:[83.7,78.1,15.1,12]};
let comicReady=false;
function makePaths(){/* Existing paths are part of the original illustration. */}
function renderCrystalRoute(){
 const zones=MK.zones.slice(0,7),best=MK.get().best||{},missing=zones.filter(z=>(best[z[0]]||0)<80);
 $('#vm-crystal-count',panel).textContent='💎 Đường đến Boss · '+(7-missing.length)+'/7 pha lê';
 $('#vm-crystal-hint',panel).textContent=missing.length?'Còn thiếu: '+missing.map(z=>z[1]).join(', ')+'. Bấm nhiệm vụ bên dưới và đạt ít nhất 80%.':'Đủ 7 pha lê! Có thể vào Boss Văn Chương.';
 const wrap=$('#vm-crystal-buttons',panel);wrap.replaceChildren();
 zones.forEach((z,i)=>{const done=(best[z[0]]||0)>=80;const b=actionBtn((done?'✓ ':z[2]+' ')+z[1]+' · '+(best[z[0]]||0)+'%',()=>openLegacy(i),(done?'vm-crystal-done ':'')+(z[0]==='outline'?'vm-outline-link':''));wrap.append(b)});
 wrap.append(actionBtn(missing.length?'🔒 Boss Văn Chương':'🐉 Boss Văn Chương',()=>{if(missing.length){alert('Còn thiếu: '+missing.map(z=>z[1]).join(', '));return}openLegacy(7)},missing.length?'':'vm-boss-ready'));
}
function makeNodes(){
 renderCrystalRoute();
 const wrap=$('#vm-nodes',panel);wrap.replaceChildren();
 for(const a of areas){
  const done=a.id==='story'?(storyMastery()===9&&essay.final>=85):(zoneReady(a.zone)||state.done[a.id]);
  const b=h('button',{class:'vm-node'+(done?' done':'')+(selected===a.id?' selected':''),'aria-pressed':String(selected===a.id),'aria-label':a.name+' · '+a.tag,title:a.name});
  const [x,y,w,hh]=(comicReady?comicLocations:paintedLocations)[a.id];Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:hh+'%'});
  b.onclick=()=>openChapter(a.id);wrap.append(b);
 }
 const controls=$('#vm-art-controls',panel);controls.replaceChildren();
 function spot(name,x,y,w,hh,click,pressed){const b=h('button',{'aria-label':name,title:name});if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:hh+'%'});b.onclick=click;controls.append(b);}
 if(comicReady){
  spot('Trang chủ',4.2,6.6,7,11,()=>{window.location.href='../'});
  spot('Cài đặt',95.8,6.6,7,11,()=>{$('.vm-toolbar',panel).scrollIntoView({block:'start'});$('#vm-exam',panel).focus({preventScroll:true})});
  spot('Nhiệm vụ',24.6,93.5,24,12,()=>openChapter(selected));
  spot('Luyện viết',49.4,93.5,24,12,()=>openWritingNotebook());
  spot('Favourites',73.6,93.5,24,12,()=>openChapter('story'));
  controls.lastElementChild.classList.add('vm-favourites-art');
  return;
 }
 spot('Sổ luyện viết',81.3,6.8,6.5,10,()=>openWritingNotebook());
 spot('Thành tích',88.5,6.8,6.5,10,()=>document.getElementById('reportBtn')?.click());
 spot('Cài đặt',96,6.8,6.5,10,()=>{const t=$('.vm-toolbar',panel);t.scrollIntoView({block:'start'});$('#vm-reset',panel).focus({preventScroll:true})});
 spot('Adventure Mode',10.7,81.5,16,8,()=>{mapMode='adventure';toggleMode();makeNodes()},mapMode==='adventure');
 spot('Exam Mode',10.7,88.8,16,8,()=>{mapMode='exam';toggleMode();makeNodes()},mapMode==='exam');
}

function tasksFor(a){
  const lib={
    vocab:[['Nối từ theo chủ đề','Chọn đúng từ bắt đầu bằng tiếng cuối của từ trước.'],['Săn từ láy','Phân biệt từ láy và từ ghép.'],['Phân loại Hán Việt','Ghép nghĩa gần đúng.']],
    sentence:[['Ghép câu kể chuyện','Sắp xếp các mảnh câu theo thứ tự.'],['Mở rộng câu','Thêm trạng ngữ và từ gợi tả.'],['Mad Libs','Điền tính từ, động từ, danh từ sáng tạo.']],
    detective:[['Tìm bằng chứng','Chọn câu chứa chi tiết trả lời.'],['Đoán nhân vật','Dựa trên dấu hiệu để suy luận.'],['Câu trả lời mẫu','Tập trả lời theo khuôn lấy điểm.']],
    poetry:[['Nhận diện tu từ','Tìm câu có phép so sánh.'],['Nhận diện tu từ','So sánh, nhân hóa, điệp từ.'],['Ghép nhịp điệu','Tìm nhịp gần đúng của câu thơ.']],
    memory:[['Bingo từ khóa','Đánh dấu khi nghe gợi ý.'],['Lật mảnh ghép','Mở tranh bằng cách trả lời đúng.'],['Thẻ nhân vật','Ghép tác phẩm với nhân vật.']],
    logic:[['Ý kiến của em','Chọn câu có ý kiến và lí do.'],['Chi tiết hỗ trợ','Chọn bằng chứng cho lập luận.'],['Đồng ý / Không đồng ý','Tập bảo vệ quan điểm.']],
    story:[['Luyện tập','Nội dung cá nhân.']]
  };
  return lib[a.id]||[];
}

function render(){makePaths();makeNodes();renderInfo();renderMini()}
function renderInfo(){
  const a=areaObj(selected);
  $('#vm-tag',panel).textContent=a.tag;
  $('#vm-title',panel).textContent=`${a.icon} ${a.name}`;
  const story=a.id==='story';
  const desc=$('#vm-desc',panel);desc.textContent=story?'':a.desc;desc.hidden=story;
  const list=$('#vm-list',panel);list.replaceChildren();list.hidden=story;
  $('.vm-quest > .vm-note',panel).hidden=story;
  const actions=$('#vm-actions',panel);actions.replaceChildren();
  if(story){actions.append(actionBtn('Luyện tập',()=>runMini(a.id,0),'primary'),actionBtn('📚 Tháp Dàn Ý · '+zoneScore(6)+'%',()=>openLegacy(6),'ghost'));return;}
  const z=zoneScore(a.zone);
  actions.append(actionBtn(`Mở bài luyện cũ (${z||0}%)`,()=>openLegacy(a.zone),'ghost'));
}
function actionBtn(text,fn,cls=''){const b=h('button',{class:cls},text);b.onclick=fn;return b}


const quickReviewBank={"detective":{"title":"Đọc hiểu truyện","passages":[["Chiếc ô nhỏ","Tan học, Minh thấy một bạn nhỏ đứng nép dưới mái hiên vì trời mưa. Chiếc ô của Minh chỉ đủ che hai người. Minh rủ bạn đi cùng, dù phải vòng qua một con ngõ xa hơn. Khi về tới nhà, áo Minh hơi ướt, nhưng em thấy vui vì bạn đã về nhà an toàn."],["Chiếc diều giấy","Tôi thấy Nam đứng buồn bên sân, tay cầm chiếc diều rách. Tôi chạy lại và nói: “Nam ơi, mình cùng sửa diều nhé!” Nam mỉm cười. Chúng tôi cùng nhặt những mảnh giấy còn dùng được."]],"questions":[{"kind":"choice","prompt":"Truyện được kể theo ngôi nào?","options":["Ngôi thứ nhất","Ngôi thứ ba","Ngôi thứ hai"],"correct":1,"why":"Người kể không xưng tôi, gọi nhân vật bằng tên Minh."},{"kind":"choice","prompt":"Chi tiết nào chứng tỏ Minh biết quan tâm?","options":["Minh tan học","Minh có một chiếc ô","Minh rủ bạn đi cùng dù phải đi vòng xa hơn"],"correct":2,"why":"Hành động giúp bạn dù bất tiện là dẫn chứng."},{"kind":"choice","prompt":"Vì sao Minh cảm thấy vui?","options":["Vì giúp bạn về nhà an toàn","Vì được nghỉ học","Vì áo không bị ướt"],"correct":0,"why":"Câu cuối nêu rõ nguyên nhân."},{"kind":"short","prompt":"Nêu ngôi kể và một dấu hiệu nhận biết bằng 1–2 câu.","sample":"Truyện kể theo ngôi thứ ba. Người kể gọi nhân vật bằng tên Minh và kể lại hành động, cảm xúc của Minh.","check":"Nêu đúng ngôi thứ ba và có dấu hiệu từ văn bản.","lead":"Truyện được kể theo ngôi… Dấu hiệu nhận biết là…"},{"kind":"short","prompt":"Trong truyện Chiếc diều giấy, xác định ngôi kể và chép một lời người kể chuyện, một lời nhân vật.","sample":"Truyện kể theo ngôi thứ nhất, người kể xưng “tôi”. Lời người kể chuyện: “Nam mỉm cười.” Lời nhân vật: “Nam ơi, mình cùng sửa diều nhé!”","check":"Đúng ngôi kể, dấu hiệu và phân biệt đúng hai loại lời.","lead":"Truyện được kể theo… Dấu hiệu… Lời người kể chuyện… Lời nhân vật…"},{"kind":"short","prompt":"Trong truyện Chiếc diều giấy, tìm chi tiết thể hiện tâm trạng của Nam trước và sau khi được giúp. Nhận xét.","sample":"Ban đầu Nam đứng buồn bên sân, sau đó Nam mỉm cười khi được giúp. Những chi tiết đó cho thấy Nam buồn vì chiếc diều rách nhưng vui hơn khi có bạn quan tâm.","check":"Chọn chi tiết đúng trong truyện, nhận xét phù hợp; không cần chép cả đoạn.","lead":"Chi tiết thể hiện tâm trạng là… Qua đó, em thấy…"},{"kind":"short","prompt":"Từ truyện Chiếc ô nhỏ, nêu một hành động của Minh và nhận xét nhân vật.","sample":"Minh rủ bạn đi chung ô dù phải đi vòng xa hơn. Hành động đó cho thấy Minh biết quan tâm, sẵn sàng giúp người khác.","check":"Nêu hành động cụ thể rồi rút ra nhận xét về phẩm chất.","lead":"Hành động của nhân vật là… Qua đó, có thể thấy…"}]},"memory":{"title":"So sánh hai nhân vật","passages":[["Chiếc ô nhỏ","Tan học, Minh thấy một bạn nhỏ đứng nép dưới mái hiên vì trời mưa. Chiếc ô của Minh chỉ đủ che hai người. Minh rủ bạn đi cùng, dù phải vòng qua một con ngõ xa hơn. Khi về tới nhà, áo Minh hơi ướt, nhưng em thấy vui vì bạn đã về nhà an toàn."],["Chiếc bánh","Sáng thứ bảy, Lan mang theo hai chiếc bánh để ăn sau buổi tập. Thấy bạn quên mang đồ ăn, Lan chia cho bạn một chiếc. Bạn cảm ơn, còn Lan mỉm cười và nói rằng hai người có thể cùng ăn."]],"questions":[{"kind":"choice","prompt":"Minh và Lan giống nhau ở điểm nào?","options":["Cùng che ô","Cùng biết quan tâm và chia sẻ","Cùng đi tập"],"correct":1,"why":"Cả hai chủ động giúp người khác khi thấy họ cần."},{"kind":"choice","prompt":"Điểm khác nhau trong cách giúp đỡ là gì?","options":["Minh giúp bạn tránh mưa, Lan chia đồ ăn","Minh chia bánh, Lan che ô","Cả hai đều cho bạn mượn bút"],"correct":0,"why":"Hai nhân vật thể hiện sự chia sẻ bằng những hành động khác nhau."},{"kind":"choice","prompt":"Dẫn chứng nào thuộc về Lan?","options":["Đi vòng qua ngõ","Áo hơi ướt","Chia cho bạn một chiếc bánh"],"correct":2,"why":"Chi tiết này nằm trong văn bản thứ hai."},{"kind":"short","prompt":"Viết 2–3 câu nêu một điểm giống và một điểm khác nhau giữa Minh và Lan.","sample":"Minh và Lan đều biết quan tâm, chia sẻ với bạn. Minh che ô giúp bạn về nhà, còn Lan chia bánh cho bạn quên đồ ăn.","check":"Có cả điểm giống, điểm khác và hành động cụ thể của hai nhân vật.","lead":"Điểm giống nhau giữa hai nhân vật là… Điểm khác nhau là…"}]},"sentence":{"title":"Cụm từ và mở rộng câu","passages":[["Một buổi sáng","Những chú chim nhỏ đang hót líu lo trên cành. Bầu trời rất trong xanh. Lan vui vẻ bước ra sân."]],"questions":[{"kind":"choice","prompt":"Cụm danh từ trong câu đầu là gì?","options":["Những chú chim nhỏ","Đang hót líu lo trên cành","Rất trong xanh"],"correct":0,"why":"Cụm danh từ là “những chú chim nhỏ”. Danh từ trung tâm: chim; phụ trước “những chú” bổ sung thông tin về số lượng và đơn vị, phụ sau “nhỏ” bổ sung đặc điểm."},{"kind":"choice","prompt":"Cụm động từ trong câu đầu là gì?","options":["Những chú chim nhỏ","Đang hót líu lo trên cành","Bầu trời"],"correct":1,"why":"Cụm động từ là “đang hót líu lo trên cành”. Trung tâm: hót; “đang” bổ sung thời gian/ý nghĩa tiếp diễn, “líu lo trên cành” bổ sung cách thức và nơi chốn."},{"kind":"choice","prompt":"Cụm tính từ trong câu thứ hai là gì?","options":["Bầu trời","Lan","Rất trong xanh"],"correct":2,"why":"Cụm tính từ là “rất trong xanh”. Trung tâm: trong xanh; phụ trước “rất” bổ sung mức độ."},{"kind":"choice","prompt":"Mở rộng cả chủ ngữ và vị ngữ của câu “Chim hót” bằng cách nào?","options":["Chim hót.","Những chú chim nhỏ đang hót líu lo trên cành.","Chim."],"correct":1,"why":"Cả chủ ngữ và vị ngữ đều được mở rộng."},{"kind":"short","prompt":"Viết lại câu “Hoa nở” bằng cách mở rộng cả chủ ngữ và vị ngữ. Nêu tác dụng.","sample":"Những bông hoa hồng trong vườn đang nở rực rỡ dưới nắng. Việc mở rộng giúp câu cụ thể và sinh động hơn.","check":"Có chủ ngữ mở rộng, vị ngữ mở rộng và nêu tác dụng.","lead":"Câu mở rộng:… Tác dụng của việc mở rộng là…"},{"kind":"short","prompt":"Phân tích cụm danh từ “những chú chim nhỏ”: từ trung tâm, phần phụ và tác dụng.","sample":"Danh từ trung tâm là chim. Phụ trước “những chú” bổ sung thông tin về số lượng và đơn vị, phụ sau “nhỏ” bổ sung đặc điểm. Cụm từ giúp hình ảnh đàn chim cụ thể hơn.","check":"Nêu cụm từ, trung tâm, ý nghĩa từng phần phụ và tác dụng.","lead":"Cụm danh từ là… Từ trung tâm… Phụ trước/sau… Tác dụng…"},{"kind":"short","prompt":"Phân tích cụm động từ “đang hót líu lo trên cành” và cụm tính từ “rất trong xanh”.","sample":"Cụm động từ có trung tâm là hót; “đang” chỉ sự tiếp diễn, “líu lo trên cành” bổ sung cách thức và nơi chốn. Cụm tính từ có trung tâm là trong xanh; “rất” bổ sung mức độ. Các phần phụ làm ý nghĩa của từ trung tâm cụ thể hơn.","check":"Xác định đúng trung tâm, ý nghĩa bổ sung của các phần phụ và tác dụng.","lead":"Từ trung tâm là… Phần phụ bổ sung… Tác dụng…"}]},"vocab":{"title":"Đồng âm và đa nghĩa","passages":[["Hai tình huống","Lan đi trên đường đến chợ mua đường làm bánh.\nTrong lớp, Nam nhìn chân bàn bị lung lay rồi cúi xuống nhìn chân mình."]],"questions":[{"kind":"choice","prompt":"Hai từ “đường” ở câu đầu có quan hệ gì?","options":["Đồng âm","Đa nghĩa","Trái nghĩa"],"correct":0,"why":"Một từ chỉ lối đi, một từ chỉ chất tạo vị ngọt; hai nghĩa không liên quan."},{"kind":"choice","prompt":"Hai từ “chân” ở câu sau có quan hệ gì?","options":["Đồng âm","Đa nghĩa","Đồng nghĩa"],"correct":1,"why":"Hai nghĩa có liên hệ: bộ phận phía dưới, có chức năng nâng đỡ."},{"kind":"choice","prompt":"Trong câu “Lan mua đường làm bánh”, từ đường có nghĩa gì?","options":["Lối đi","Phương hướng","Chất tạo vị ngọt"],"correct":2,"why":"Ngữ cảnh làm bánh xác định nghĩa."},{"kind":"short","prompt":"Giải thích nghĩa của “mũi” trong “mũi người” và “mũi thuyền”. Hai từ có quan hệ gì?","sample":"Hai từ “mũi” là từ đa nghĩa. “Mũi người” mang nghĩa gốc, chỉ bộ phận trên khuôn mặt; “mũi thuyền” mang nghĩa chuyển, chỉ phần đầu nhô ra của thuyền. Hai nghĩa liên quan về vị trí và hình dạng.","check":"Giải thích cả hai nghĩa, nêu quan hệ đa nghĩa và sự liên hệ.","lead":"Hai từ là từ đa nghĩa vì… Nghĩa gốc… Nghĩa chuyển… Hai nghĩa liên quan ở…"},{"kind":"short","prompt":"Tìm một từ đồng âm với “đường” trong “đường đến chợ”. Giải thích nghĩa của từ vừa tìm và đặt câu.","sample":"Từ đồng âm là đường, chỉ chất có vị ngọt dùng trong thực phẩm. Đặt câu: Em cho một thìa đường vào bột bánh.","check":"Từ cùng âm nhưng nghĩa không liên quan; giải thích nghĩa và đặt câu đúng với nghĩa ấy.","lead":"Từ đồng âm em tìm được là… có nghĩa… Đặt câu:…"}]},"poetry":{"title":"Đọc thơ lục bát","passages":[["Nhớ quê","Chiều về gió nhẹ qua sông\nHàng tre đứng đợi bên dòng nước xanh\nCon đường rợp bóng cây lành\nDẫn em về mái nhà tranh thân thương.\nĐi xa vẫn nhớ con đường\nNhớ lời mẹ gọi, nhớ hương lúa đồng."]],"questions":[{"kind":"choice","prompt":"Bài thơ có bao nhiêu dòng?","options":["4","6","8"],"correct":1,"why":"Đếm từng dòng: có 6 dòng, tạo 3 cặp lục bát."},{"kind":"choice","prompt":"Dòng “Hàng tre đứng đợi bên dòng nước xanh” có bao nhiêu tiếng?","options":["6","7","8"],"correct":2,"why":"Hàng / tre / đứng / đợi / bên / dòng / nước / xanh."},{"kind":"choice","prompt":"Tiếng cuối dòng 1 hiệp vần với tiếng thứ sáu dòng 2 là cặp nào?","options":["sông – dòng","nhẹ – tre","qua – xanh"],"correct":0,"why":"Tiếng sông và dòng hiệp vần."},{"kind":"choice","prompt":"Cách ngắt nhịp 2/2/2 hợp lí cho dòng đầu là gì?","options":["Chiều / về gió nhẹ / qua sông","Chiều về / gió nhẹ / qua sông","Chiều về gió / nhẹ qua sông"],"correct":1,"why":"Chia dòng thành ba nhóm, mỗi nhóm hai tiếng."},{"kind":"short","prompt":"Tìm một cặp tiếng hiệp vần giữa dòng 4 và dòng 5; ghi số tiếng của hai dòng đó.","sample":"“thương – đường”; dòng 4 có 8 tiếng, dòng 5 có 6 tiếng.","check":"Đúng cặp vần và số tiếng của từng dòng.","lead":"Hai tiếng hiệp vần là… Dòng 4 có… tiếng, dòng 5 có… tiếng."}]},"logic":{"title":"Cảm xúc, hình ảnh và bài học","passages":[["Nhớ quê","Chiều về gió nhẹ qua sông\nHàng tre đứng đợi bên dòng nước xanh\nCon đường rợp bóng cây lành\nDẫn em về mái nhà tranh thân thương.\nĐi xa vẫn nhớ con đường\nNhớ lời mẹ gọi, nhớ hương lúa đồng."],["Chiếc ô nhỏ","Tan học, Minh thấy một bạn nhỏ đứng nép dưới mái hiên vì trời mưa. Chiếc ô của Minh chỉ đủ che hai người. Minh rủ bạn đi cùng, dù phải vòng qua một con ngõ xa hơn. Khi về tới nhà, áo Minh hơi ướt, nhưng em thấy vui vì bạn đã về nhà an toàn."]],"questions":[{"kind":"choice","prompt":"“Hàng tre đứng đợi” sử dụng biện pháp tu từ nào?","options":["So sánh","Nhân hóa","Nói quá"],"correct":1,"why":"Hàng tre được gán hành động đứng đợi của con người."},{"kind":"choice","prompt":"Từ “nhớ” lặp lại ở hai dòng cuối gợi điều gì?","options":["Nỗi nhớ da diết với quê hương và mẹ","Sự tức giận","Sự sợ hãi"],"correct":0,"why":"Điệp từ nhớ nhấn mạnh tình cảm gắn bó."},{"kind":"short","prompt":"Nêu tác dụng của hình ảnh “Hàng tre đứng đợi” bằng 1–2 câu.","sample":"Hình ảnh nhân hóa làm hàng tre như người thân đang chờ đón em. Nó gợi sự gần gũi, ấm áp của quê hương.","check":"Nêu biện pháp hoặc hình ảnh và tác dụng gắn với tình cảm.","lead":"Hình ảnh/biện pháp tu từ… có tác dụng… Qua đó thể hiện…"},{"kind":"short","prompt":"Từ truyện Chiếc ô nhỏ, em rút ra bài học gì? Nêu một việc em có thể làm.","sample":"Bài học em rút ra là cần quan tâm, giúp đỡ người gặp khó khăn. Sự giúp đỡ giúp mọi người vượt qua khó khăn và gắn bó hơn. Em sẽ cho bạn mượn bút khi bạn quên mang.","check":"Đủ 3 ý: bài học là gì, giá trị của bài học, hành động cụ thể của em.","lead":"Bài học em rút ra là… Bài học có ý nghĩa… Em sẽ…"},{"kind":"short","prompt":"Theo em, thông điệp của truyện Chiếc ô nhỏ là gì?","sample":"Thông điệp của văn bản là hãy biết quan tâm, chia sẻ và giúp đỡ người khác khi họ gặp khó khăn, dù đó chỉ là một việc nhỏ.","check":"Đọc nhan đề, câu đầu hoặc cuối và từ khóa lặp lại để xác định ý chính; diễn đạt thành thông điệp cụ thể.","lead":"Thông điệp mà văn bản gửi gắm là…"}]}};
function quickReview(id){
 const data=quickReviewBank[id], wrap=h('div',{class:'vm-mini vm-quick-review'});
 const title=h('h4');title.textContent=data.title;wrap.append(title);
 const note=h('p',{class:'vm-note'});note.textContent='Đọc ngữ liệu, chọn đáp án hoặc viết câu trả lời ngắn. Theo hướng dẫn sửa bài: câu đọc hiểu cần có lời dẫn, trả lời đúng trọng tâm và đủ ý. Ngữ liệu tự biên soạn.';wrap.append(note);
 for(const [name,passage] of data.passages){
   const card=h('div',{class:'vm-card'}),heading=h('strong'),body=h('p');heading.textContent=name;body.textContent=passage;body.style.whiteSpace='pre-wrap';body.style.lineHeight='1.65';card.append(heading,body);wrap.append(card);
 }
 const progress=h('p',{class:'vm-note','aria-live':'polite'}), solved=new Set();
 const count=data.questions.filter(q=>q.kind==='choice').length;
 const update=()=>{progress.textContent='Trắc nghiệm: '+solved.size+'/'+count+' đúng · Tự luận: đối chiếu mẫu, không tự chấm điểm.'};wrap.append(progress);update();
 data.questions.forEach((q,i)=>{
  const card=h('div',{class:'vm-card'}),prompt=h('p'),fb=h('p',{class:'vm-note','aria-live':'polite'});prompt.textContent=(i+1)+'. '+q.prompt;prompt.style.fontWeight='700';card.append(prompt);
  if(q.kind==='choice'){
   const row=h('div',{class:'vm-row'});const buttons=q.options.map((opt,j)=>{
    const b=h('button',{class:'vm-choice'});b.textContent=opt;b.style.whiteSpace='normal';b.onclick=()=>{
     if(solved.has(i))return;
     b.classList.add(j===q.correct?'good':'bad');
     if(j!==q.correct){fb.textContent='Chưa đúng. Đọc lại ngữ liệu và thử lại.';return}
     solved.add(i);buttons.forEach(btn=>btn.disabled=true);fb.textContent='✓ '+q.why;update();
     if(solved.size===count)reward(id,100,'Đã hoàn thành phần trắc nghiệm. Nhớ tự trả lời câu ngắn và đối chiếu mẫu.');
    };return b;
   });row.append(...buttons);card.append(row,fb);
  }else{
   if(q.lead){const lead=h('p',{class:'vm-note'});lead.textContent='Khung trả lời: '+q.lead;card.append(lead)}
   const input=h('textarea',{rows:'3',maxlength:'1800',placeholder:'Viết câu trả lời ngắn có lời dẫn…','aria-label':q.prompt});input.style.cssText='width:100%;font:inherit;padding:9px;border-radius:8px;resize:vertical';
   const sample=h('div',{class:'vm-status'});sample.hidden=true;
   const check=actionBtn('Đối chiếu câu trả lời',()=>{if(!input.value.trim()){fb.textContent='Viết câu trả lời trước nhé.';return;}fb.textContent='Tự kiểm tra ý và cách diễn đạt; câu khác mẫu vẫn có thể đúng.';sample.hidden=false;sample.textContent='Gợi ý: '+q.sample+' | Cần có: '+q.check;},'ghost');
   card.append(input,check,fb,sample);
  }
  wrap.append(card);
 });
 return wrap;
}

function renderMini(force){
  const a=areaObj(force||selected);
  const box=$('#vm-mini',panel);box.replaceChildren();
  if(a.id==='story')box.append(storyMini());
  else if(quickReviewBank[a.id])box.append(quickReview(a.id));
}

function reward(id,score=1,msg='Hoàn thành mini-game.'){
  state.done[id]=true;
  state.best[id]=Math.max(score,state.best[id]||0);
  save();
  status(msg);
  makeNodes();
}

function runMini(id,index){ selected=id; renderMini(id); status('Mini-game đã mở trên trang sách.'); }

function vocabMini(){
  const wrap=h('div',{class:'vm-mini'}); const chain=[['mưa','rào'],['rào','rạt'],['rạt','rào']];
  wrap.innerHTML=`<h4>🌳 Nối từ theo chủ đề</h4><div class="vm-note">Hãy chọn từ nối hợp lý cho cụm <b>mưa ___</b>. ${mapMode==='exam'?'Ưu tiên từ đúng nghĩa, dễ dùng trong văn miêu tả.':'Có thể thử những từ giàu nhạc điệu.'}</div>`;
  const row=h('div',{class:'vm-grid3'});
  [['rào','Cụm từ chỉ một trận mưa lớn'],['đẹp','Không nối đúng theo chủ đề'],['xanh','Không hợp ngữ cảnh']].forEach(([t,n],i)=>{
    const b=h('button',{class:'vm-choice'},t);b.onclick=()=>{b.classList.add(i===0?'good':'bad'); if(i===0)reward('vocab',100,'Đúng rồi. “mưa rào” là cụm từ hợp lý và giàu hình ảnh.'); else status('Chưa đúng. Hãy chọn từ vừa nối được, vừa đúng ngữ cảnh.');};row.append(b)
  });
  wrap.append(row); return wrap;
}
function sentenceMini(){
  const wrap=h('div',{class:'vm-mini'});
  wrap.innerHTML=`<h4>⚙️ Ghép câu kể chuyện</h4><div class="vm-note">Sắp xếp ba mảnh để thành câu kể tự nhiên.</div>`;
  const prompt=h('div',{class:'vm-card'},'1) “Buổi sáng ở công viên,” · 2) “em cùng gia đình đi dạo bên hồ” · 3) “trong không khí mát lành.”');
  const input=h('input',{type:'text',placeholder:'Ví dụ: 1-2-3'});
  const btn=actionBtn('Kiểm tra',()=>{const v=input.value.replace(/\s/g,''); if(v==='1-2-3'||v==='123'){reward('sentence',100,'Ghép đúng rồi. Câu kể đủ thời gian, hoạt động và bối cảnh.')} else status('Thử lại theo mạch: hoàn cảnh → hoạt động → cảm giác.');},'primary');
  wrap.append(prompt,input,btn); return wrap;
}
function detectiveMini(){
  const wrap=h('div',{class:'vm-mini'});
  wrap.innerHTML=`<h4>🔎 Thám tử đọc hiểu</h4><div class="vm-note">Đọc đoạn ngắn và chọn chi tiết làm bằng chứng cho câu hỏi.</div><div class="vm-card" style="margin:8px 0">“Buổi chiều, mặt hồ lấp lánh dưới nắng. Em ngồi trên bãi cỏ, nghe tiếng gió thổi và cảm thấy vô cùng thư giãn.”</div><div class="vm-note"><b>Câu hỏi:</b> Chi tiết nào cho thấy người kể cảm thấy yên bình?</div>`;
  const row=h('div',{class:'vm-row'});
  ['mặt hồ lấp lánh dưới nắng','nghe tiếng gió thổi và cảm thấy vô cùng thư giãn','buổi chiều'].forEach((txt,i)=>{const b=h('button',{class:'vm-choice'},txt);b.onclick=()=>{b.classList.add(i===1?'good':'bad'); if(i===1)reward('detective',100,'Chuẩn rồi. Đây là bằng chứng trực tiếp về cảm xúc của người kể.'); else status('Chi tiết đúng phải nói rõ cảm xúc hoặc gợi rất mạnh cảm xúc đó.');};row.append(b)});
  wrap.append(row); return wrap;
}
function poetryMini(){
  const wrap=h('div',{class:'vm-mini'});
  wrap.innerHTML=`<h4>🎐 Nhận diện biện pháp tu từ</h4><div class="vm-note">Câu nào có phép <b>so sánh</b>?</div>`;
  const row=h('div',{class:'vm-row'});
  ['Dòng sông như dải lụa mềm.','Gió hát trên cành cây.','Mặt trời lên cao.'].forEach((txt,i)=>{const b=h('button',{class:'vm-choice'},txt);b.onclick=()=>{b.classList.add(i===0?'good':'bad'); if(i===0)reward('poetry',100,'Đúng rồi. Từ “như” báo hiệu phép so sánh.'); else status('Tìm câu có sự đối chiếu hai sự vật bằng từ ngữ so sánh.');};row.append(b)});
  wrap.append(row); return wrap;
}
function memoryMini(){
  const wrap=h('div',{class:'vm-mini'});
  wrap.innerHTML=`<h4>📚 Bingo từ khóa</h4><div class="vm-note">Đánh dấu cả 5 ô liên quan đến một bài văn kể trải nghiệm.</div>`;
  const g=h('div',{class:'vm-grid3'}); const right=new Set([0,2,3,5,7]);
  ['thời gian','tam giác','cảm xúc','địa điểm','điện trở','diễn biến','magma','suy nghĩ','hình tròn'].forEach((txt,i)=>{const b=h('button',{class:'vm-choice'},txt);b.onclick=()=>{b.classList.toggle('good'); const selected=[...g.children].filter(x=>x.classList.contains('good')); if(selected.length===5){const ok=[...selected].every(el=>right.has([...g.children].indexOf(el))); if(ok)reward('memory',100,'Bingo chuẩn. Đây là các yếu tố cốt lõi của bài kể trải nghiệm.'); else status('Có ô chưa đúng. Hãy chọn những yếu tố thường có trong bài kể trải nghiệm.');}};g.append(b)});
  wrap.append(g); return wrap;
}
function logicMini(){
  const wrap=h('div',{class:'vm-mini'});
  wrap.innerHTML=`<h4>🏛️ Luyện lập luận</h4><div class="vm-note">Chọn câu trả lời có nêu ý kiến <i>và</i> giải thích.</div>`;
  const row=h('div',{class:'vm-row'});
  ['Em thích chuyến đi.','Em thích chuyến đi vì em được gần gũi thiên nhiên và thấy tinh thần thoải mái hơn.','Công viên đẹp.'].forEach((txt,i)=>{const b=h('button',{class:'vm-choice'},txt);b.onclick=()=>{b.classList.add(i===1?'good':'bad'); if(i===1)reward('logic',100,'Đúng rồi. Câu trả lời có ý kiến và lí do hỗ trợ.'); else status('Câu hay hơn cần có “vì...” hoặc cách giải thích rõ ràng.');};row.append(b)});
  wrap.append(row); return wrap;
}

// Personal essay content is imported locally; never bundle a child's work into the public repository.
let essay={title:'',paragraphs:[],scores:[],final:0};
const emptyEssay=()=>({title:'',paragraphs:[],scores:[],final:0});
let essayAccess=false,essaySaving=false;
let essayGeneration=0;
let essayIndex=0,essayMode='read',essayDifficulty=20,essayEdit=false;
const essayLabels=['Mở bài','Trước khi nhận phòng','Bắn cung và đua xe','Bắn ná và đua xe đạp','Ăn trưa và hockey','Lái mô tô nước','Bữa tối và chuyện ma','Trở về phòng','Kết bài'];
async function essaySave(next=essay){if(!essayAccess||essaySaving)return false;essaySaving=true;const gen=essayGeneration;try{const ok=await window.NLWPrivateEssay.save(structuredClone(next));if(!ok||gen!==essayGeneration||!essayAccess)return false;essay=structuredClone(next);save();return true}finally{essaySaving=false}}
window.NLWVanPrivateUpdate=(data,allowed)=>{essayGeneration++;essayAccess=!!allowed;essay=allowed&&data?structuredClone(data):emptyEssay();essayIndex=0;essayEdit=false;essayMode='read';try{speechSynthesis.cancel()}catch{};render()};
window.NLWVanProfileUpdate=(summary)=>{state=blank();if(summary?.best&&typeof summary.best==='object')for(const a of areas){const n=summary.best[a.id];if(Number.isFinite(n)&&n>=0&&n<=100){state.best[a.id]=n;state.done[a.id]=n>=80}}render()};
function essayParse(raw){
 let t=raw.trim().replace(/^\uFEFF/,'');
 if(t.startsWith('"')&&t.endsWith('"'))t=t.slice(1,-1).replace(/""/g,'"');
 const lines=t.replace(/\r\n?/g,'\n').split('\n').map(x=>x.trim()).filter(Boolean);
 if(lines.length!==10||!lines[0])throw Error('Cần đúng tiêu đề và 9 đoạn văn, mỗi đoạn trên một dòng. Hãy sao chép toàn bộ ô HOÀN THÀNH (B20).');
 return {title:lines[0],paragraphs:lines.slice(1),scores:Array(9).fill(0),final:0};
}
function essayWords(t){return (t.normalize('NFC').toLocaleLowerCase('vi').match(/[\p{L}\p{N}]+/gu)||[])}
function essayScore(source,answer){
 const a=essayWords(source),b=essayWords(answer);
 if(!a.length)return 0;
 // Word edit distance: errors include omitted, extra, and substituted words.
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));prev=row}
 return Math.max(0,Math.round(100*(1-prev[b.length]/a.length)));
}
function essayShuffled(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}if(b.length>1&&b.every((x,i)=>x===a[i]))b.push(b.shift());return b}
function essayText(tag,t,cls){const e=h(tag,cls?{class:cls}:{});e.textContent=t;return e}
function storyMini(){
 const wrap=h('div',{class:'vm-mini'});wrap.append(essayText('h4','Favourites'));
 const refresh=()=>{renderInfo();renderMini('story');makeNodes()};
 const note=(t)=>essayText('p',t,'vm-note');
 const feedback=essayText('div','','vm-status');feedback.setAttribute('aria-live','polite');
 if(!essayAccess){wrap.append(note('🔒 Nội dung riêng tư. '+(window.NLWPrivateEssay?.status||'Đăng nhập Google trong mục Tài khoản để mở.')),actionBtn('Tài khoản Google',()=>MK.showAccount(),'primary'));return wrap;}
 if(!essayEdit&&window.NLWPrivateEssay.hasLegacy()){wrap.append(note('Có bản bài riêng cũ trên máy này. Chỉ nhập nếu đây là bài của Noel.'),actionBtn('Chuyển bài cũ lên tài khoản riêng',async()=>{if(!confirm('Chuyển bài riêng đã lưu trên trình duyệt này vào tài khoản Noel?'))return;if(essay.paragraphs.length&&!confirm('Tài khoản đã có bài. Thay bài cloud bằng bản cũ trên máy?'))return;const old=window.NLWPrivateEssay.legacy();if(old&&await essaySave(old)){window.NLWPrivateEssay.clearLegacy();refresh()}else feedback.textContent='Chưa lưu được. Bản cũ vẫn được giữ.'},'primary'));}
 if(!essay.paragraphs.length||essayEdit){
  wrap.append(note('Dùng bản HOÀN THÀNH trong Sheet, giữ nguyên câu chữ. Bài được lưu trong Firebase riêng tư của Noel, không gửi lên GitHub hoặc hồ sơ phụ huynh.'));
  const input=h('textarea',{rows:'10',placeholder:'Dán tiêu đề và toàn bộ 9 đoạn văn từ ô B20…'});input.style.cssText='width:100%;font:inherit;padding:10px;border:1px solid #a8b68e;border-radius:10px';
  if(essay.paragraphs.length)input.value=[essay.title,...essay.paragraphs].join('\n');
  const load=actionBtn('Lưu bài và bắt đầu',async()=>{try{const next=essayParse(input.value);if(essay.paragraphs.length&&next.paragraphs.join('\n')===essay.paragraphs.join('\n')){essayEdit=false;refresh();return}if(essay.paragraphs.length&&!confirm('Thay bài sẽ đặt lại điểm luyện thuộc. Tiếp tục?'))return;if(!await essaySave(next)){feedback.textContent='Chưa lưu được bài. Hãy thử lại.';return}essayIndex=0;essayMode='read';essayEdit=false;refresh()}catch(e){feedback.textContent=e.message}},'primary');
  wrap.append(input,load);if(essay.paragraphs.length)wrap.append(actionBtn('Hủy',()=>{essayEdit=false;refresh()}));wrap.append(feedback);return wrap;
 }
 wrap.append(essayText('h4',essay.title),note('Thuộc '+storyMastery()+'/9 đoạn (từ 85% trở lên khi tự viết lại) · Toàn bài: '+essay.final+'%. Không giới hạn thời gian.'));
 const tabs=h('div',{class:'vm-row'});
 [['read','Đọc'],['order','Ghép câu'],['cloze','Điền khuyết'],['recall','Tự viết'],['final','Boss toàn bài']].forEach(([id,label])=>tabs.append(actionBtn(label,()=>{essayMode=id;refresh()},essayMode===id?'primary':'ghost')));
 wrap.append(tabs);
 if(essayMode!=='final'){
  const choices=h('div',{class:'vm-row'});essay.paragraphs.forEach((_,i)=>choices.append(actionBtn((i+1)+(essay.scores[i]>=85?' ✓':''),()=>{essayIndex=i;refresh()},essayIndex===i?'primary':'ghost')));wrap.append(choices,essayText('h4',(essayIndex+1)+'. '+(essayLabels[essayIndex]||'Đoạn văn')));
 }
 const src=essayMode==='final'?essay.paragraphs.join('\n\n'):essay.paragraphs[essayIndex];
 const source=()=>{const p=essayText('div',src,'vm-card');p.style.whiteSpace='pre-wrap';p.style.lineHeight='1.65';return p};
 if(essayMode==='read'){
  wrap.append(source(),note('Đọc thành tiếng, kể lại ý chính, sau đó chuyển sang Ghép câu hoặc Điền khuyết.'));
  if('speechSynthesis'in window){let read=actionBtn('🔊 Nghe đọc',()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(src);const voice=speechSynthesis.getVoices().find(v=>v.localService&&/^vi(?:[-_]|$)/i.test(v.lang));if(!voice){feedback.textContent='Chưa có giọng tiếng Việt cục bộ. Hãy đọc thành tiếng.';return}u.voice=voice;u.lang='vi-VN';u.rate=.85;u.onerror=()=>{feedback.textContent='Không có giọng đọc khả dụng. Hãy đọc thành tiếng.'};speechSynthesis.speak(u)});wrap.append(read,actionBtn('Dừng đọc',()=>speechSynthesis.cancel()))}
 }else if(essayMode==='order'){
  const sentences=(src.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)||[src]).map(t=>t.trim()).filter(Boolean);
  const order=essayShuffled(sentences.map((_,i)=>i)),picked=[];
  wrap.append(note('Chạm từng câu theo đúng thứ tự. Có thể hoàn tác hoặc thử lại.'));
  const bank=h('div',{class:'vm-list'}),result=h('div',{class:'vm-list'}),buttons=[];
  const redraw=()=>{result.replaceChildren();picked.forEach((n,i)=>{const p=essayText('div',(i+1)+'. '+sentences[n],'vm-card');result.append(p)});buttons.forEach(([b,n])=>b.disabled=picked.includes(n))};
  order.forEach(n=>{const b=actionBtn('',()=>{picked.push(n);redraw()});b.textContent=sentences[n];buttons.push([b,n]);bank.append(b)});
  wrap.append(bank,result,actionBtn('Hoàn tác',()=>{picked.pop();redraw()}),actionBtn('Kiểm tra thứ tự',()=>{feedback.textContent=picked.length!==sentences.length?'Chọn đủ câu trước nhé.':picked.every((n,i)=>n===i)?'Đúng thứ tự! Chuyển sang Điền khuyết.':'Chưa đúng. Thử lại theo mạch kể chuyện.'},'primary'));redraw();
 }else if(essayMode==='cloze'){
  const levels=h('div',{class:'vm-row'});[20,40,60,80].forEach(n=>levels.append(actionBtn('Ẩn '+n+'%',()=>{essayDifficulty=n;refresh()},essayDifficulty===n?'primary':'ghost')));wrap.append(levels,note('Điền đúng từ còn thiếu, bao gồm dấu tiếng Việt. Kiểm tra và sửa lại tùy ý.'));
  const parts=src.split(/([\p{L}\p{N}]+)/u);const indexes=parts.map((t,i)=>/^[\p{L}\p{N}]+$/u.test(t)?i:-1).filter(i=>i>=0);const hidden=new Set(essayShuffled(indexes).slice(0,Math.max(1,Math.round(indexes.length*essayDifficulty/100))));const body=h('div',{class:'vm-card'});body.style.lineHeight='2.4';const fields=[];
  parts.forEach((p,i)=>{if(!hidden.has(i)){body.append(document.createTextNode(p));return}const inp=h('input',{type:'text','aria-label':'Từ còn thiếu '+(fields.length+1),autocomplete:'off',spellcheck:'false'});inp.style.cssText='display:inline-block;width:'+Math.max(3,Math.min(10,p.length+2))+'ch;padding:3px 5px;margin:2px 0;vertical-align:middle';fields.push([inp,p]);body.append(inp)});
  wrap.append(body,actionBtn('Kiểm tra',()=>{let correct=0;fields.forEach(([inp,p])=>{const ok=essayWords(inp.value).join(' ')===essayWords(p).join(' ');correct+=Number(ok);inp.style.borderColor=ok?'#548b36':'#c35a45'});feedback.textContent=correct+'/'+fields.length+' từ đúng. '+(correct===fields.length?'Hoàn thành!':'Sửa các ô viền đỏ rồi kiểm tra lại.');},'primary'));
 }else{
  wrap.append(note(essayMode==='final'?'Viết lại toàn bộ 9 đoạn mà không xem mẫu.':'Viết lại đoạn này từ trí nhớ. Không cần giới hạn thời gian.'));
  const input=h('textarea',{rows:essayMode==='final'?'16':'8',placeholder:'Viết từ trí nhớ…',spellcheck:'false',autocomplete:'off'});input.style.cssText='width:100%;font:inherit;padding:10px;border:1px solid #a8b68e;border-radius:10px';
  const compare=h('details');compare.hidden=true;compare.append(essayText('summary','Xem nguyên văn để tự sửa'),source());
  wrap.append(input,actionBtn('Chấm mức độ ghi nhớ',async()=>{if(!input.value.trim()){feedback.textContent='Hãy viết trước khi chấm.';return}const pct=essayScore(src,input.value);const next=structuredClone(essay);if(essayMode==='final')next.final=Math.max(next.final,pct);else next.scores[essayIndex]=Math.max(next.scores[essayIndex]||0,pct);if(!await essaySave(next)){feedback.textContent='Chưa lưu được điểm. Hãy thử lại.';return}state.done.story=storyMastery()===9&&essay.final>=85;save();renderInfo();makeNodes();feedback.textContent='Độ khớp từ: '+pct+'%. '+(pct>=85?'Đạt mục tiêu ghi nhớ.':'Hãy xem lại các từ hoặc ý còn thiếu rồi thử lại.')+' Điểm này không phải điểm chấm Văn; chưa chấm dấu câu hay bố cục.';compare.hidden=false;},'primary'),compare);
 }
 wrap.append(feedback,actionBtn('Xem / thay bài gốc',()=>{essayEdit=true;refresh()},'ghost'));
 return wrap;
}

const notebookPrompts=[
 ['Đọc hiểu truyện','An đã gấp một chiếc diều để mang ra công viên. Trên đường đi, em thấy bạn nhỏ làm rơi một túi đồ. An dừng lại nhặt giúp, dù sợ đến muộn. Khi tới công viên, em kể lại chuyện cho bạn mình.\n1. Xác định ngôi kể và dấu hiệu.\n2. Nhận xét An, nêu dẫn chứng.\n3. Rút ra bài học và liên hệ bản thân.'],
 ['Đọc hiểu thơ','Bên hiên gió nhẹ qua nhà\nHương cau theo bước bà ra đầu đường\nCon nghe tiếng lá thân thương\nNhớ bàn tay mẹ vấn vương tháng ngày.\nXác định thể thơ, vần, nhịp hai dòng đầu và cảm xúc của người viết.'],
 ['Boss viết · khoảng 500 chữ','Kể lại một trải nghiệm đáng nhớ của bản thân. Dùng ngôi thứ nhất, kể theo trình tự hợp lí, có miêu tả, cảm xúc và bài học.']];
function openWritingNotebook(){
 if(window.MKBusy){status('Đang đồng bộ tài khoản, hãy thử lại.');return}
 const old=$('#vm-notebook',panel);if(old)old.remove();
 const dialog=h('dialog',{id:'vm-notebook'}),heading=h('h3');heading.textContent='Sổ luyện viết';dialog.append(heading);
 const select=h('select',{'aria-label':'Chọn bài luyện viết'});notebookPrompts.forEach(([title],i)=>{const option=h('option',{value:String(i)});option.textContent=title;select.append(option)});
 const prompt=h('p');prompt.style.whiteSpace='pre-wrap';const input=h('textarea',{rows:'9',maxlength:'12000',placeholder:'Viết bằng câu hoàn chỉnh…'}),count=h('p'),past=h('div');
 let prior=0;
 const loadPrompt=()=>{prompt.textContent=notebookPrompts[Number(select.value)][1]};
 function updateCount(){count.textContent=(input.value.trim()?input.value.trim().split(/\s+/).length:0)+' từ (ước tính)';}
 function renderPast(){past.replaceChildren();const title=h('h4');title.textContent='Bài đã lưu';past.append(title);for(const entry of [...(MK.get().writings||[])].reverse()){const detail=h('details'),summary=h('summary'),content=h('p');summary.textContent=entry.title+' · '+new Date(entry.time).toLocaleString('vi-VN');content.textContent=entry.text;content.style.whiteSpace='pre-wrap';detail.append(summary,content);past.append(detail)}}
 select.onchange=()=>{if(input.value.trim()&&!confirm('Bỏ bản nháp chưa lưu?')){select.value=String(prior);return}prior=Number(select.value);input.value='';loadPrompt();updateCount()};
 input.oninput=updateCount;
 const saveBtn=actionBtn('Lưu bài để phụ huynh xem',()=>{if(!input.value.trim()||window.MKBusy)return;if(MK.saveWriting({title:notebookPrompts[Number(select.value)][0],text:input.value.trim(),time:new Date().toISOString()})){input.value='';updateCount();renderPast();status('Đã lưu bài tự luận; kiểm tra trạng thái đồng bộ tài khoản.')}},'primary');
 const close=()=>{if(input.value.trim()&&!confirm('Đóng và bỏ bản nháp chưa lưu?'))return;dialog.close()};
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 dialog.append(select,prompt,input,count,saveBtn,actionBtn('Về bản đồ',close,'ghost'),past);panel.append(dialog);loadPrompt();updateCount();renderPast();dialog.showModal();
}

render();
const crystalHud=document.getElementById('hud');
if(crystalHud)new MutationObserver(()=>{if(!host.classList.contains('hidden')){renderCrystalRoute();}}).observe(crystalHud,{childList:true,subtree:true});
const comicImage=new Image();
comicImage.onload=()=>{comicReady=true;$('.vm-atlas-stage',panel).classList.add('vm-comic-ready');$('.vm-atlas-caption strong',panel).textContent='Chọn vùng đất để bắt đầu';makeNodes();};
comicImage.src='noel-comic-map.png';
})();
