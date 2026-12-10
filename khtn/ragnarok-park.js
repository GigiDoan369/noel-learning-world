'use strict';window.CQRPGPark=function(ops){
const $=id=>document.getElementById(id),map=$('parkMap'),art=$('parkArtwork'),hint=$('parkHint'),host=$('parkDoors'),Z=CQData.zones;
const labelPositions={scope:[20,41],cell:[46,33],division:[72,32.5],body:[88,49],forest:[20,77],chem:[80,78],boss:[48,89]};
const buttons=new Map();
function refresh(){Z.forEach((z,i)=>{let b=buttons.get(z.id);if(!b)return;let done=ops.done(z.id),locked=z.id==='boss'&&!ops.unlocked();b.classList.toggle('done',done);b.classList.toggle('locked',locked);b.querySelector('.parkNo').textContent=done?'◆':locked?'🔒':String(i+1);b.title=z.name+(done?' · Đã nhận tinh thể':locked?' · Thử thách cần sáu tinh thể':' · Vào khám phá');b.setAttribute('aria-label',b.title)})}
Z.forEach(z=>{let b=document.createElement('button');b.type='button';b.className='parkDoor';b.style.left=labelPositions[z.id][0]+'%';b.style.top=labelPositions[z.id][1]+'%';const n=document.createElement('span'),t=document.createElement('span');n.className='parkNo';t.className='parkName';t.textContent=z.name;b.append(n,t);b.onclick=()=>ops.enter(z.id);host.append(b);buttons.set(z.id,b)});
function load(){if(!art.naturalWidth)return;map.classList.remove('artMissing');hint.textContent='Chọn tên công trình để vào khám phá.';refresh()}
function missing(){map.classList.add('artMissing');hint.textContent='Không tải được ảnh bản đồ. Chọn trạm nghiên cứu ở danh sách bên cạnh.'}
art.addEventListener('load',load);art.addEventListener('error',missing);if(art.complete){if(art.naturalWidth)load();else missing()}refresh();return {refresh};
};