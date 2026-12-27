/* Ancient Worlds: Chronos | drop-in module for lich-su-dia-ly/index.html */
(()=>{
'use strict';
const host=document.getElementById('home'), MK=window.MK;
if(!host||!MK||document.getElementById('chronos'))return;
const style=document.createElement('style');style.textContent=`
#chronos{border:1px solid #a89b65;border-radius:18px;padding:16px;margin:16px 0;background:#172e35;color:#f5e8cb}#chronos h2{font-size:clamp(24px,4vw,38px);letter-spacing:2px}#chronos .ch-head{text-align:center;padding:10px 0 17px}#chronos .ch-quote{font-family:Georgia,serif;font-style:italic;line-height:1.6;margin:3px}#chronos .ch-tabs,#chronos .ch-controls,#chronos .ch-missions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#chronos #ch-civic{display:inline-flex;align-items:center;min-height:40px;padding:8px 12px;border:1px solid #c8b478;border-radius:9px;background:#2d4949;color:#f5e8cb;font-weight:800;text-decoration:none}#chronos #ch-civic:focus-visible{outline:2px solid #e6c37f}#chronos button[aria-pressed=true]{background:#e6c37f;color:#172e35;border-color:#e6c37f;font-weight:bold}#chronos .ch-time{padding:12px;margin:12px 0;background:#213d43;border-radius:12px}#chronos .ch-time input{width:100%;accent-color:#e6c37f;padding:0}#chronos .ch-year{font-size:26px;color:#e6c37f;font-weight:bold}#chronos .ch-steps{display:flex;gap:6px;overflow:auto;padding:6px 0}#chronos .ch-steps button{white-space:nowrap;font-size:12px;padding:7px 10px}#chronos .ch-layout{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(220px,1fr);gap:12px}#chronos-map{height:clamp(350px,60vh,620px);border:1px solid #8c956e;border-radius:12px;background:#29454d;z-index:0}#chronos .ch-side{background:#213d43;border-radius:12px;padding:12px;max-height:620px;overflow:auto}#chronos .ch-site{display:block;width:100%;text-align:left;margin:6px 0;font-size:14px}#chronos .ch-site small{display:block}#chronos .ch-missions{margin:12px 0}#chronos .ch-missions button{font-size:13px}#chronos .ch-pin{background:transparent;border:0;filter:drop-shadow(0 2px 3px #0009);font-size:24px;text-align:center;line-height:36px}#chronos .leaflet-popup-content-wrapper,#chronos .leaflet-popup-tip{background:#17343b;color:#f5e8cb}#chronos .leaflet-popup-content button{margin:6px 0;display:block;width:100%;font-size:13px}#chronos .leaflet-tooltip{font-weight:bold}#chronos .ch-note{font-size:12px;color:#b7c9c3;line-height:1.5}#chronos .ch-status{min-height:20px;font-size:13px;color:#e6c37f}#home.ch-active>#map,#home.ch-active #worldWrap{display:none!important}@media(max-width:760px){#chronos .ch-layout{grid-template-columns:1fr}#chronos .ch-side{max-height:300px}#chronos{padding:10px}}

html:has(#home.ch-active:not(.hidden)),body:has(#home.ch-active:not(.hidden)){overflow-anchor:none}#chronos{overflow-anchor:none}#chronos-map{overflow:hidden;overscroll-behavior:contain}
/* CHRONOS single-screen dashboard. Keep map, timeline and missions visible. */
#chronos{margin:0;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:0}
#chronos .ch-head{padding:0;text-align:left;display:flex;flex-wrap:wrap;align-items:center;gap:3px 14px}
#chronos .ch-head .eyebrow,#chronos .ch-head h2{display:none}
#chronos .ch-quote{margin:0;font-size:12px;line-height:1.35;color:#d4d7bd}
#chronos .ch-tabs{gap:6px;flex-shrink:0}
#chronos .ch-tabs button,#chronos .ch-controls button{font-size:13px;padding:6px 10px;border-radius:8px;min-height:34px}
#chronos .ch-time{margin:0;padding:8px 10px;display:grid;grid-template-columns:minmax(150px,1fr) minmax(200px,2fr);gap:4px 14px;align-items:center}
#chronos .ch-time[hidden]{display:none}
#chronos .ch-era-summary{min-width:0;line-height:1.3}
#chronos .ch-year{font-size:20px;line-height:1.15}
#chronos #ch-era{font-size:14px}
#chronos #ch-desc{margin:3px 0;font-size:12px;line-height:1.35}
#chronos .ch-timeline-controls{min-width:0;display:grid;gap:5px}
#chronos .ch-timeline-controls label{font-size:11px;color:#c1d4ca}
#chronos .ch-timeline-controls .ch-controls{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:5px}
#chronos #ch-era-select{width:100%;min-width:0;font:inherit;font-size:13px;color:#f5e8cb;background:#172e35;border:1px solid #658179;border-radius:7px;padding:5px}
#chronos .ch-time input{height:18px;margin:0}
#chronos .ch-layout{flex:1;min-height:0;grid-template-columns:minmax(0,1fr) minmax(230px,300px);gap:8px}
#chronos-map{height:100%;min-height:230px}
#chronos .ch-side{min-height:0;max-height:none;overflow:hidden;display:flex;flex-direction:column;padding:8px;gap:6px}
#chronos .ch-side h3{margin:0;font-size:14px;color:#f5e8cb}
#chronos .ch-missions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:0;flex-shrink:0}
#chronos .ch-missions button{font-size:12px;padding:6px;min-height:40px;text-align:left;line-height:1.25;overflow-wrap:anywhere}
#chronos .ch-site-list{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;flex:1}
#chronos .ch-site{margin:4px 0;padding:6px 8px;font-size:12px;line-height:1.35;border-radius:8px}
#chronos .ch-site small{font-size:11px}
#chronos .ch-note{margin:0;font-size:11px;line-height:1.3}
#chronos .ch-bottom{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;flex-shrink:0}
#chronos .ch-status{min-height:0;font-size:12px}
#chronos .ch-bottom details{font-size:11px;color:#c1d4ca;position:relative}
#chronos .ch-bottom details[open] .ch-note{position:absolute;bottom:22px;right:0;width:min(360px,80vw);padding:10px;background:#213d43;border:1px solid #658179;border-radius:8px;z-index:500}
@media(min-width:800px) and (min-height:650px){main:has(>#home:not(.hidden).ch-active) #chronos{flex:1}#chronos .ch-layout{overflow:hidden}}
@media(max-width:799px),(max-height:649px){#chronos-map{height:clamp(300px,52vh,500px)}#chronos .ch-layout{grid-template-columns:minmax(0,1fr) minmax(190px,250px)}#chronos .ch-site-list{max-height:220px}}
@media(max-width:620px){#chronos .ch-layout,#chronos .ch-time{grid-template-columns:minmax(0,1fr)}#chronos .ch-side{overflow:visible}#chronos-map{height:340px}#chronos .ch-tabs button{font-size:12px;padding:6px 8px}}
`;document.head.append(style);
const panel=document.createElement('section');panel.id='chronos';panel.innerHTML=`<div class="ch-head"><div class="eyebrow">NOEL’S LEARNING WORLD</div><h2>WORLD EXPLORER</h2><p class="ch-quote">“History is written by the winners.”</p><p class="ch-quote">“A country's policy lies in its geography.”</p></div><div class="ch-tabs"><a class="nlw-map-return" href="../">← Learning World</a><button id="ch-history" aria-pressed="true">⌛ Lịch sử</button><button id="ch-geo" aria-pressed="false">🌍 Địa lý</button><a id="ch-civic" href="../guest/gdcd-hk1.html">🧭 GDCD</a><button id="ch-writing">✍ Sổ tự luận</button><button id="ch-review" type="button" onclick="location.href=\'review-hk1.html\'">🗺 Ôn tập HK1</button></div><div class="ch-time" id="ch-time"><div class="ch-era-summary"><div class="ch-year" id="ch-year"></div><b id="ch-era"></b><p id="ch-desc"></p></div><div class="ch-timeline-controls"><label for="ch-range">Du hành thời gian · Quá khứ → Hiện tại</label><input id="ch-range" type="range" min="0" step="1"><div class="ch-controls"><button id="ch-prev" aria-label="Mốc trước">←</button><select id="ch-era-select" aria-label="Chọn mốc thời gian"></select><button id="ch-next" aria-label="Mốc sau">→</button></div></div></div><div class="ch-layout"><div id="chronos-map" aria-label="Bản đồ thế giới tương tác"></div><aside class="ch-side"><h3>Nhiệm vụ HK1</h3><div class="ch-missions" id="ch-missions"></div><h3 id="ch-side-title">Địa điểm</h3><div class="ch-site-list" id="ch-sites"></div><p class="ch-note" id="ch-context"></p></aside></div><div class="ch-bottom"><div class="ch-status" id="ch-status" role="status"></div><details><summary>Ghi chú bản đồ</summary><p class="ch-note">Bản đồ nền hiện đại dùng để định vị, không thể hiện biên giới cổ đại hay sự dịch chuyển lục địa. Các mốc là lát cắt minh họa, không theo tỉ lệ thời gian. Các địa điểm cổ là di tích hoặc khu vực đại diện.</p></details></div>`;host.prepend(panel);host.classList.add("ch-active");const tabs=panel.querySelector(".ch-tabs");const overview=document.createElement("button");overview.id="ch-overview";overview.type="button";overview.textContent="◎ Toàn thế giới";tabs.append(overview);for(const id of ["shopBtn","reportBtn"]){const b=document.getElementById(id);if(b){tabs.append(b);b.textContent=id==="shopBtn"?"🛍 Cửa hàng":"📜 Nhật ký"}}
const get=id=>document.getElementById(id);
const eras=[
[null,'4,6 tỷ năm trước','Trái Đất hình thành','Khởi nguyên địa chất. Bản đồ ngày nay chỉ dùng để tham chiếu, không phải hình dạng lục địa lúc đó.'],
[-10000,'10.000 TCN','Cuối thời tiền sử','Nông nghiệp và định cư dần xuất hiện ở một số khu vực.'],
[-3000,'3000 TCN','Những nền văn minh đầu tiên','Nhà nước, chữ viết và đô thị phát triển ở lưu vực sông Nin và Lưỡng Hà.'],
[-2500,'2500 TCN','Văn minh lưu vực sông','Ai Cập, Lưỡng Hà và văn minh sông Ấn phát triển đồng thời.'],
[-1200,'1200 TCN','Thời đại đồ đồng','Các trung tâm văn minh ở châu Á và Địa Trung Hải có những chuyển biến lớn.'],
[-500,'500 TCN','Thời đại cổ điển','Hy Lạp, La Mã, Ấn Độ và Trung Quốc có nhiều hình thức tổ chức xã hội khác nhau.'],
[200,'200 SCN','Các đế chế và giao thương','La Mã, Đông Hán, các vương quốc Nam Á và Phù Nam kết nối qua thương mại.'],
[800,'800 SCN','Đông Nam Á trung đại sơ kỳ','Các vương quốc khu vực phát triển; Srivijaya giữ vai trò quan trọng trong thương mại biển.'],
[1000,'1000 SCN','Thế giới trung đại','Mở rộng sau HK1: các vương quốc, đô thị và mạng lưới giao thương.'],
[1500,'1500 SCN','Thời đại hàng hải','Mở rộng sau HK1: các tuyến hàng hải liên châu lục.'],
[1800,'1800 SCN','Thời đại công nghiệp','Mở rộng sau HK1: sản xuất cơ giới và đô thị hóa.'],
[2026,'2026 SCN','Thế giới hiện tại','Quay về hiện tại, quan sát địa hình, sông ngòi và vị trí các quốc gia.']];
// [name, latitude, longitude, first year, last year, existing realm index, icon, note]
const sites=[
['Ai Cập · Giza',29.9792,31.1342,-3100,-30,1,'🔺','Sông Nin cung cấp nước và phù sa. Kim tự tháp Giza được xây vào thiên niên kỉ III TCN.'],
['Lưỡng Hà · Ur',30.9625,46.103,-3500,-539,1,'📜','Vùng giữa sông Ti-gơ-rơ và Ơ-phơ-rát; chữ hình nêm và thành bang.'],
['Văn minh sông Ấn · Mohenjo-daro',27.324,68.138,-2600,-1900,2,'🏺','Một đô thị tiêu biểu của văn minh Harappa.'],
['Trung Quốc · vùng Hoàng Hà',35.5,113.5,-1600,220,2,'🐉','Lưu vực Hoàng Hà; nhà Thương, chữ giáp cốt và các triều đại sau.'],
['Ấn Độ · lưu vực sông Hằng',25.31,83.01,-1200,550,2,'🪷','Lưu vực sông Hằng, các nhà nước cổ và thành tựu văn hóa.'],
['Hy Lạp · Athens',37.975,23.734,-800,-146,3,'🏛️','Địa hình núi và biển; thành bang Athens và thương mại hàng hải.'],
['La Mã · Rome',41.89,12.49,-753,476,3,'⚔️','Từ thành bang tới đế chế; năm 27 TCN mở đầu thời đế chế.'],
['Phù Nam · vùng Óc Eo',10.251,105.15,1,650,4,'🛕','Vùng hạ lưu Mekong, một trung tâm giao thương cổ.'],
['Chăm-pa · miền Trung Việt Nam',15.77,108.12,192,1832,4,'🗿','Vị trí ven biển thuận lợi cho giao thương; di tích Mỹ Sơn là địa điểm tham chiếu.'],
['Srivijaya · Palembang',-2.99,104.76,650,1300,4,'⛵','Trung tâm thương mại biển ở Sumatra.']];
const geo=[['Xích đạo · Kenya',0,37.5,5,'🧭','Vĩ tuyến 0°, chia Trái Đất thành bán cầu Bắc và Nam.'],['Greenwich',51.48,0,5,'🕰️','Kinh tuyến gốc 0°, dùng làm mốc xác định kinh độ.'],['Himalaya',28,86.9,6,'🏔️','Ví dụ về tạo núi khi các mảng lục địa hội tụ.'],['Núi lửa Fuji',35.36,138.73,6,'🌋','Núi lửa nằm trong vùng hoạt động kiến tạo quanh Thái Bình Dương.'],['Grand Canyon',36.1,-112.1,6,'🏜️','Ví dụ về tác động xói mòn của dòng nước qua thời gian dài.'],['TP. Hồ Chí Minh',10.776,106.7,5,'📍','Điểm xuất phát của Noel; xác định vị trí ở bán cầu Bắc và Đông.']];
let mode='history', selected=0, map=null, layer=null;
const status=t=>get('ch-status').textContent=t;
function score(i){const state=MK.get();const zone=MK.zones[i];return state.best?.[zone[0]];}
function launch(i){if(window.MKBusy){status('Đang đồng bộ tài khoản. Hãy thử lại sau.');return;}if(i===7&&MK.crystals()<7){status('Cần đủ 7 pha lê để mở Boss.');return;}if(window.NLWConfig?.nicknameMode&&!window.NLWReady){status('Hãy bắt đầu phiên chơi nickname trước.');return;}MK.openQuest(i);}
function btn(text,action,cls){const b=document.createElement('button');b.type='button';b.textContent=text;if(cls)b.className=cls;b.addEventListener('click',action);return b;}
function mission(i){const z=MK.zones[i],p=score(i);return btn(`${z[2]} ${z[1]}${p===undefined?'':` · ${p}%`}${i===7&&MK.crystals()<7?' 🔒':''}`,()=>launch(i));}
function drawMissions(){const box=get('ch-missions');box.replaceChildren();let ids=mode==='geo'?[5,6]:[0,1,2,3,4];ids.forEach(i=>box.append(mission(i)));box.append(mission(7));}
function activeSites(){if(mode==='geo')return geo.map(x=>({name:x[0],lat:x[1],lng:x[2],zone:x[3],icon:x[4],note:x[5]}));let y=eras[selected][0];if(y===null||y===2026)return [];return sites.filter(x=>y>=x[3]&&y<=x[4]).map(x=>({name:x[0],lat:x[1],lng:x[2],zone:x[5],icon:x[6],note:x[7]}));}
function popup(p){const box=document.createElement('div'),h=document.createElement('b'),t=document.createElement('p');h.textContent=p.name;t.textContent=p.note;box.append(h,t,btn('⚔️ Mở nhiệm vụ liên quan',()=>launch(p.zone)));return box;}
function draw(){get('ch-history').setAttribute('aria-pressed',String(mode==='history'));get('ch-geo').setAttribute('aria-pressed',String(mode==='geo'));get('ch-time').hidden=mode==='geo';const e=eras[selected];get('ch-year').textContent=e[1];get('ch-era').textContent=e[2];get('ch-desc').textContent=e[3];get('ch-range').value=selected;get('ch-prev').disabled=selected===0;get('ch-next').disabled=selected===eras.length-1;get('ch-era-select').value=String(selected);get('ch-side-title').textContent=mode==='geo'?'Địa điểm & hiện tượng':'Thế giới ở mốc này';const list=get('ch-sites');list.replaceChildren();if(layer)layer.clearLayers();const active=activeSites();active.forEach(p=>{let marker;if(map){marker=L.marker([p.lat,p.lng],{icon:L.divIcon({className:'ch-pin',html:p.icon,iconSize:[36,36],iconAnchor:[18,18]}),title:p.name,autoPanOnFocus:false}).addTo(layer).bindPopup(popup(p)).bindTooltip(p.name);}const b=btn(`${p.icon} ${p.name}`,()=>{if(map){map.setView([p.lat,p.lng],5);marker.openPopup();}else{list.append(popup(p));}},'ch-site');const small=document.createElement('small');small.textContent=p.note;b.append(small);list.append(b);});if(!active.length){const p=document.createElement('p');p.textContent=selected===eras.length-1?'Chuyển sang Địa lý để khám phá Trái Đất ngày nay.':'Chưa có địa điểm hoặc nhiệm vụ bản đồ riêng cho mốc này.';list.append(p);}get('ch-context').textContent=mode==='geo'?'Các điểm là ví dụ địa lý. Chọn điểm để tìm hiểu, sau đó mở bài luyện tương ứng.':'Các nhiệm vụ HK1 vẫn có thể mở từ thanh bên dưới, kể cả khi một địa điểm không xuất hiện ở lát cắt này.';drawMissions();requestAnimationFrame(()=>map?.invalidateSize({pan:false}));}
function choose(i){selected=Math.max(0,Math.min(eras.length-1,i));draw();}
get('ch-range').max=eras.length-1;get('ch-range').oninput=e=>choose(+e.target.value);eras.forEach((e,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=e[1]+' · '+e[2];get('ch-era-select').append(o)});get('ch-era-select').onchange=e=>choose(+e.target.value);get('ch-prev').onclick=()=>choose(selected-1);get('ch-next').onclick=()=>choose(selected+1);get('ch-overview').onclick=()=>map?.setView([20,40],2);get('ch-history').onclick=()=>{mode='history';draw();};get('ch-geo').onclick=()=>{mode='geo';draw();};
get('ch-writing').onclick=()=>openWriting();
const prompts=[
['Lịch sử · tự luận','Giải thích vì sao các nền văn minh Ai Cập, Lưỡng Hà hình thành ven sông. Nêu một thành tựu văn hóa và ý nghĩa của nó.'],
['Địa lí · tự luận','Giải thích vì sao có ngày đêm luân phiên và các mùa. Phân biệt tác động nội sinh, ngoại sinh đối với địa hình núi.']];
function openWriting(){
 if(window.MKBusy){status('Đang đồng bộ tài khoản.');return}
 const dlg=document.createElement('dialog');dlg.style.cssText='width:min(760px,92vw);max-height:85vh;overflow:auto;background:#213d43;color:#f5e8cb;border:1px solid #a89b65;border-radius:14px;padding:20px';
 const title=document.createElement('h2');title.textContent='Sổ tự luận · không tự chấm';
 const sel=document.createElement('select');prompts.forEach(([t],i)=>{const o=document.createElement('option');o.value=i;o.textContent=t;sel.append(o)});
 const p=document.createElement('p'),area=document.createElement('textarea'),past=document.createElement('div'),msg=document.createElement('p');
 area.maxLength=12000;area.placeholder='Viết bằng câu hoàn chỉnh…';area.style.cssText='display:block;width:100%;min-height:180px;font:inherit;padding:10px;margin:12px 0';
 let prior=0;function change(){p.textContent=prompts[+sel.value][1]}
 function refresh(){past.replaceChildren();const h=document.createElement('h3');h.textContent='Bài đã lưu';past.append(h);for(const e of [...(MK.get().writings||[])].reverse()){const d=document.createElement('details'),sum=document.createElement('summary'),t=document.createElement('p');sum.textContent=e.title+' · '+new Date(e.time).toLocaleString('vi-VN');t.textContent=e.text;t.style.whiteSpace='pre-wrap';d.append(sum,t);past.append(d)}}
 sel.onchange=()=>{if(area.value.trim()&&!confirm('Bỏ bản nháp chưa lưu?')){sel.value=prior;return}prior=+sel.value;area.value='';change()};
 const close=()=>{if(area.value.trim()&&!confirm('Bỏ bản nháp chưa lưu?'))return;dlg.close()};
 dlg.addEventListener('cancel',e=>{e.preventDefault();close()});dlg.addEventListener('close',()=>dlg.remove());
 dlg.append(title,sel,p,area,btn('Lưu bài để phụ huynh xem',()=>{if(!area.value.trim()||window.MKBusy)return;if(MK.saveWriting({title:prompts[+sel.value][0],text:area.value.trim(),time:new Date().toISOString()})){area.value='';msg.textContent='Đã lưu bài. Kiểm tra trạng thái đồng bộ.';refresh()}},'primary'),btn('Về bản đồ',close),msg,past);panel.append(dlg);change();refresh();dlg.showModal();
}
const obs=new MutationObserver(()=>{if(!host.classList.contains('hidden')){drawMissions();requestAnimationFrame(()=>map?.invalidateSize({pan:false,debounceMoveend:true}));}});obs.observe(host,{attributes:true,attributeFilter:['class']});if(window.ResizeObserver)new ResizeObserver(()=>{if(!host.classList.contains('hidden'))map?.invalidateSize({pan:false})}).observe(get('chronos-map'));
function loadLeaflet(){if(window.L)return Promise.resolve();return new Promise((resolve,reject)=>{const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(css);const js=document.createElement('script');js.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';js.onload=resolve;js.onerror=reject;document.head.append(js);});}
status('Đang tải bản đồ…');draw();loadLeaflet().then(()=>{map=L.map('chronos-map',{minZoom:2,maxZoom:13,worldCopyJump:true,scrollWheelZoom:false}).setView([20,40],2);const relief=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:9,maxZoom:13,attribution:'Tiles © Esri — USGS, NOAA'});const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:13,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'});let failures=0;relief.on('tileerror',()=>{if(++failures===4&&map.hasLayer(relief)){map.removeLayer(relief);osm.addTo(map);status('Bản đồ địa hình chưa tải được; đã chuyển sang bản đồ hiện đại.');}});osm.on('tileerror',()=>status('Một số ô bản đồ không tải được. Vẫn có thể mở nhiệm vụ bên dưới.'));relief.addTo(map);L.control.layers({'Địa hình':relief,'Bản đồ hiện đại':osm},{},{position:'topright'}).addTo(map);L.control.scale({imperial:false}).addTo(map);layer=L.layerGroup().addTo(map);draw();status('Chọn một mốc thời gian hoặc địa điểm để khám phá.');map.invalidateSize({pan:false,debounceMoveend:true});document.dispatchEvent(new Event('chronos-ready'));}).catch(()=>{status('Không tải được thư viện bản đồ. Các nhiệm vụ bên dưới vẫn dùng được.');get('chronos-map').textContent='Bản đồ cần kết nối Internet.';});
})();
