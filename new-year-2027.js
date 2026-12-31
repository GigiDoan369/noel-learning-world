import './firebase-config.js';
import { verifiedGoogleUser } from './shared-site-auth.js';

const GOALS=[
  {
    "id": "study",
    "name": "Study consistently",
    "color": "#60d6ff",
    "actions": [
      [
        "Study 30 minutes",
        "star"
      ],
      [
        "Review my notes",
        "ring"
      ],
      [
        "Ask when I don't understand",
        "bloom"
      ]
    ]
  },
  {
    "id": "ontime",
    "name": "Finish on time",
    "color": "#ffd36b",
    "actions": [
      [
        "Finish homework before the deadline",
        "comet"
      ],
      [
        "Check my task list",
        "ring"
      ],
      [
        "Start before the last minute",
        "bloom"
      ]
    ]
  },
  {
    "id": "practice",
    "name": "Practise and improve",
    "color": "#a9f27c",
    "actions": [
      [
        "Complete a practice set",
        "star"
      ],
      [
        "Correct my own mistakes",
        "bloom"
      ],
      [
        "Try a harder challenge",
        "comet"
      ]
    ]
  },
  {
    "id": "responsible",
    "name": "Be responsible",
    "color": "#f9a8d4",
    "actions": [
      [
        "Prepare my school things",
        "ring"
      ],
      [
        "Keep my promises",
        "star"
      ],
      [
        "Help without being asked",
        "heart"
      ]
    ]
  },
  {
    "id": "creative",
    "name": "Create something new",
    "color": "#bf9aff",
    "actions": [
      [
        "Sketch an idea",
        "bloom"
      ],
      [
        "Build or make something",
        "star"
      ],
      [
        "Invent a challenge",
        "comet"
      ]
    ]
  }
];
const ANNOUNCE=Date.parse('2026-12-31T17:00:00+07:00'), START=Date.parse('2027-01-01T07:00:00+07:00'), END=Date.parse('2027-01-01T22:00:00+07:00');
const SHAPES={star:'★',ring:'◎',bloom:'✿',comet:'➳',heart:'♥'};
const root=document.getElementById('ny2027Notice'), by=id=>document.getElementById(id);
const el={teaser:by('ny2027Teaser'),lab:by('ny2027Lab'),show:by('ny2027Show'),reopen:by('ny2027Reopen'),archive:by('ny2027ArchiveCard'),grid:by('nyGoalGrid'),palette:by('nyPalette'),count:by('nyCount'),launch:by('nyLaunch'),canvas:by('nyCanvas'),movie:by('nyMovie'),status:by('nyShowStatus'),list:by('nyPromiseList'),download:by('nyDownload'),replay:by('nyReplay'),revise:by('nyRevise'),save:by('nySave'),hint:by('nyArchiveHint')};
let activeTheme=null,themeBytes=null,noticeContext=null,noticePlayed=false;let userKey=null,userReady=false,scopeVersion=0,archiveRecord=null,working=null,objectURL=null,renderVersion=0,activeRecorder=null,raf=0,timer=0,shownNotice=false,shownEvent=false,currentView='teaser',editing=false;
const active=now=>now>=START&&now<END;
const storageKey=uid=>'nlw.2027.promise.'+uid;
const fresh=()=>new Promise((resolve,reject)=>{const req=indexedDB.open('nlw-2027-promises-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('promises');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
async function idbGet(uid){const db=await fresh();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('promises','readonly'),r=tx.objectStore('promises').get(uid);r.onsuccess=()=>resolve(r.result??null);r.onerror=()=>reject(r.error);});}finally{db.close();}}
async function idbPut(uid,record){const db=await fresh();try{await new Promise((resolve,reject)=>{const tx=db.transaction('promises','readwrite');tx.objectStore('promises').put(record,uid);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error??Error('Storage cancelled'));});}finally{db.close();}}
function cleanPlan(plan){
 if(!Array.isArray(plan))return [];
 return plan.filter(c=>GOALS.some(g=>g.id===c.goal)&&typeof c.text==='string'&&c.text.trim()&&Object.hasOwn(SHAPES,c.shape)).slice(0,20).map(c=>({goal:c.goal,text:c.text.trim().slice(0,90),shape:c.shape}));
}
function localRead(uid){try{const data=JSON.parse(localStorage.getItem(storageKey(uid))||'null');return data&&cleanPlan(data.plan).length?{...data,plan:cleanPlan(data.plan),blob:null}:null;}catch{return null;}}
async function readArchive(uid){const fallback=localRead(uid);try{const r=await idbGet(uid);if(r&&cleanPlan(r.plan).length){if(fallback&&fallback.createdAt>r.createdAt)return fallback;return {...r,plan:cleanPlan(r.plan)};}}catch{}return fallback;}
function text(tag,value,cls){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;}
function selectedPlan(){
 const plan=[];
 for(const g of GOALS){
  const card=el.grid.querySelector('[data-goal="'+g.id+'"]');
  if(!card.querySelector('[data-select-goal]').checked)continue;
  const checks=card.querySelectorAll('[data-action]');
  for(const n of checks){if(n.checked){const [label,shape]=g.actions[Number(n.dataset.action)];plan.push({goal:g.id,text:label,shape});}}
  const custom=card.querySelector('[data-custom]').value.trim();
  if(custom)plan.push({goal:g.id,text:custom,shape:card.querySelector('[data-shape]').value});
 }
 return cleanPlan(plan);
}
function updatePlan(){
 const plan=selectedPlan();el.palette.replaceChildren();
 let invalid=false;
 for(const g of GOALS){const card=el.grid.querySelector('[data-goal="'+g.id+'"]');const checked=card.querySelector('[data-select-goal]').checked;card.querySelector('.ny-actions').hidden=!checked;
 if(checked){const i=text('i');i.style.background=g.color;i.style.color=g.color;i.title=g.name;el.palette.append(i);if(!plan.some(p=>p.goal===g.id))invalid=true;}}
 el.count.textContent=plan.length+' commitment'+(plan.length!==1?'s':'')+' · '+plan.length+' firework'+(plan.length!==1?'s':'')+(invalid?' · Add a promise to each chosen goal.':'');
 el.launch.disabled=!active(Date.now())||!plan.length||invalid;
}
function buildGoals(){
 el.grid.replaceChildren();
 for(const g of GOALS){
  const card=text('article',undefined,'ny-goal');card.dataset.goal=g.id;card.style.setProperty('--goal-color',g.color);
  const label=text('label',undefined,'ny-goal-label'),check=text('input');check.type='checkbox';check.dataset.selectGoal='1';const sw=text('span',undefined,'ny-swatch');sw.setAttribute('aria-hidden','true');label.append(check,sw,text('span',g.name));card.append(label);
  const actions=text('div',undefined,'ny-actions');actions.hidden=true;
  for(const [idx,[title,shape]] of g.actions.entries()){
   const line=text('label',undefined,'ny-action'),cb=text('input');cb.type='checkbox';cb.dataset.action=String(idx);
   const sym=text('span',SHAPES[shape],'ny-shape');sym.title=shape+' firework';line.append(cb,text('span',title),sym);actions.append(line);
  }
  const custom=text('label',undefined,'ny-custom');custom.append(text('span','Or make your own promise:'));
  const inp=text('input');inp.type='text';inp.maxLength=90;inp.placeholder='My promise…';inp.dataset.custom='1';custom.append(inp);actions.append(custom);
  const shapeLabel=text('label',undefined,'ny-custom');shapeLabel.append(text('span','Custom firework shape'));
  const shape=text('select');shape.dataset.shape='1';for(const [key,symbol] of Object.entries(SHAPES)){const opt=text('option',symbol+' '+key);opt.value=key;shape.append(opt);}shapeLabel.append(shape);actions.append(shapeLabel);
  card.append(actions);el.grid.append(card);
  check.addEventListener('change',updatePlan);actions.addEventListener('change',updatePlan);inp.addEventListener('input',updatePlan);
 }
 updatePlan();
}
function fillPlan(plan){
 buildGoals();
 for(const g of GOALS){const card=el.grid.querySelector('[data-goal="'+g.id+'"]');const goals=plan.filter(p=>p.goal===g.id);card.querySelector('[data-select-goal]').checked=goals.length>0;for(const c of goals){const idx=g.actions.findIndex(a=>a[0]===c.text&&a[1]===c.shape);if(idx>=0)card.querySelector('[data-action="'+idx+'"]').checked=true;else{card.querySelector('[data-custom]').value=c.text;card.querySelector('[data-shape]').value=c.shape;}}}updatePlan();
}
function view(name){
 currentView=name;root.classList.toggle('ny-lab',name!=='teaser');el.teaser.hidden=name!=='teaser';el.lab.hidden=name!=='lab';el.show.hidden=name!=='show';
 root.setAttribute('aria-labelledby',name==='teaser'?'ny2027Title':name==='lab'?'nyLabHeading':'nyShowHeading');
 if(name==='lab')preloadTheme().catch(()=>{});
 if(name==='teaser')root.setAttribute('aria-describedby','ny2027Caption');else root.removeAttribute('aria-describedby');
}
function showModal(){if(document.querySelector('dialog[open]:not(#ny2027Notice)'))return false;if(!root.open){try{if(typeof root.showModal==='function')root.showModal();else root.setAttribute('open','');}catch{return false;}}return true;}
function revokeVideo(){el.movie.pause();el.movie.removeAttribute('src');el.movie.load();el.movie.hidden=true;el.canvas.hidden=false;el.download.hidden=true;el.download.removeAttribute('href');if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}}
function cancelAnimation(){renderVersion++;cancelAnimationFrame(raf);if(activeRecorder&&activeRecorder.state!=='inactive')try{activeRecorder.stop();}catch{}activeRecorder=null;stopTheme();}
function hide(){cancelAnimation();revokeVideo();if(root.open){if(typeof root.close==='function')root.close();else root.removeAttribute('open');}}
function playNoticeChime(){
 if(noticePlayed||currentView!=='teaser'||!root.open)return;
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 try{
  const ac=noticeContext||(noticeContext=new A());
  const ring=()=>{
   if(noticePlayed||ac.state!=='running'||currentView!=='teaser'||!root.open)return;
   noticePlayed=true;const t=ac.currentTime;
   // Brief original notification sparkle, not the fireworks soundtrack.
   for(const [i,f] of [880,1320,1760].entries()){
    const o=ac.createOscillator(),v=ac.createGain(),at=t+i*.095;
    o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(.001,at);v.gain.linearRampToValueAtTime(.085/(1+i*.35),at+.016);v.gain.exponentialRampToValueAtTime(.001,at+.26);o.connect(v);v.connect(ac.destination);o.start(at);o.stop(at+.28);
   }
   setTimeout(()=>{if(noticeContext===ac){noticeContext=null;ac.close().catch(()=>{});}},650);
  };
  if(ac.state==='running')ring();else ac.resume().then(ring).catch(()=>{});
 }catch{}
}
function openEvent(){
 const now=Date.now();if(now<ANNOUNCE||now>=END)return false;
 if(!showModal())return false;
 if(now<START){view('teaser');shownNotice=true;playNoticeChime();}
 else{shownEvent=true;if(archiveRecord&&!editing){showArchive();}else{view('lab');updatePlan();}}
 return true;
}
function refresh(){
 clearTimeout(timer);const now=Date.now();el.reopen.hidden=now<ANNOUNCE||now>=END;el.archive.hidden=!archiveRecord;
 if(now<ANNOUNCE){timer=setTimeout(refresh,Math.min(ANNOUNCE-now,2147483647));return;}
 if(now>=END){editing=false;el.revise.hidden=true;el.launch.disabled=true;if(root.open&&currentView!=='show')hide();return;}
 if(now<START){if(!shownNotice)openEvent();timer=setTimeout(refresh,!shownNotice?Math.min(5000,START-now):START-now);return;}
 if(root.open&&currentView==='teaser'){view('lab');shownEvent=true;updatePlan();}
 if(userReady&&!shownEvent&&!archiveRecord)openEvent();
 timer=setTimeout(refresh,!shownEvent&&!archiveRecord?Math.min(5000,END-now):END-now);
}
function showList(plan){el.list.replaceChildren();for(const p of plan){const g=GOALS.find(v=>v.id===p.goal),row=text('li');row.style.setProperty('--goal-color',g.color);row.append(text('strong',g.name+' · '+SHAPES[p.shape]),text('span',p.text));el.list.append(row);}}
const RNG=n=>{let x=(n+1)*2654435761>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;}};
const duration=plan=>Math.max(14.4,1.0+plan.length*1.9+4.4*Math.ceil(plan.length/5));
function wrap(ctx,str,width,maxLines){const words=str.split(/\s+/).flatMap(w=>{if(ctx.measureText(w).width<=width)return [w];const chunks=[];let part='';for(const ch of w){if(part&&ctx.measureText(part+ch).width>width){chunks.push(part);part=ch;}else part+=ch;}if(part)chunks.push(part);return chunks;}),lines=[];let line='';for(const word of words){let next=line?line+' '+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);if(lines.length>maxLines){lines.length=maxLines;lines[maxLines-1]+='…';}return lines;}
function inkText(ctx,msg,x,y,size,fill='#ffdf63',stroke='#111827'){
 ctx.font='900 '+size+'px system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=Math.max(2,size*.1);ctx.strokeStyle=stroke;ctx.strokeText(msg,x,y);ctx.fillStyle=fill;ctx.fillText(msg,x,y);
}
function draw(ctx,plan,t,reduced=false){
 const W=1080,H=720;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const mix=(a,b,p)=>a+(b-a)*p;
 const TWOPI=Math.PI*2;
 const scene=ctx.createLinearGradient(0,0,0,H);scene.addColorStop(0,'#060c24');scene.addColorStop(.48,'#151438');scene.addColorStop(1,'#24122f');
 ctx.clearRect(0,0,W,H);ctx.fillStyle=scene;ctx.fillRect(0,0,W,H);
 const sky=RNG(989);for(let i=0;i<115;i++){const x=sky()*W,y=sky()*H*.78,r=.45+sky()*1.5;ctx.globalAlpha=.18+sky()*.52;ctx.fillStyle='#ffedbf';ctx.beginPath();ctx.arc(x,y,r,0,TWOPI);ctx.fill();}ctx.globalAlpha=1;
 const pos=t-1,idx=Math.floor(pos/1.9),final=idx>=plan.length;
 const centers=[{x:255,y:315},{x:540,y:235},{x:825,y:315},{x:340,y:247},{x:735,y:250}];
 const glow=(x,y,r,colour,a)=>{if(a<=0||r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,colour);g.addColorStop(.22,colour+'7a');g.addColorStop(1,colour+'00');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalAlpha=1;};
 const sparkle=(x,y,s,a,colour)=>{if(a<.05)return;ctx.globalAlpha=a;ctx.fillStyle=colour;ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.23,y-s*.23);ctx.lineTo(x+s,y);ctx.lineTo(x+s*.23,y+s*.23);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.23,y+s*.23);ctx.lineTo(x-s,y);ctx.lineTo(x-s*.23,y-s*.23);ctx.closePath();ctx.fill();};
 ctx.save();ctx.beginPath();ctx.rect(32,145,W-64,383);ctx.clip();ctx.globalCompositeOperation='screen';
 for(let k=0;k<plan.length;k++){
  const phase=pos-k*1.9;if(phase<0||phase>3.65)continue;
  const item=plan[k],g=GOALS.find(x=>x.id===item.goal),r=RNG(k+42),base=centers[k%centers.length],cx=base.x+(k<3?0:(r()-.5)*65),cy=base.y+(k<3?0:(r()-.5)*32);
  const launch=.35;
  if(!reduced&&phase<launch){
   const p=clamp(phase/launch,0,1),ey=mix(525,cy,p),ex=cx+Math.sin(p*Math.PI)*24;glow(ex,ey,52,g.color,.8);
   ctx.lineCap='round';ctx.strokeStyle=g.color;ctx.globalAlpha=.66;ctx.lineWidth=3;ctx.beginPath();for(let j=0;j<14;j++){let q=clamp(p-j*.025,0,1),xx=cx+Math.sin(q*Math.PI)*24,yy=mix(525,cy,q);if(j===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);}ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ex,ey,4.5,0,TWOPI);ctx.fill();
   for(let i=0;i<36;i++){const f=r(),a=r()*TWOPI,spread=10+f*37;const xx=ex+Math.cos(a)*spread,yy=ey+f*105+Math.sin(a)*8;sparkle(xx,yy,2+r()*3,(1-f)*.75,i%4===0?'#fff5c4':g.color);}continue;
  }
  const age=reduced ? .8 :Math.max(0,phase-launch),fade=reduced?1:clamp(1-Math.max(0,age-.82)/2.5,0,1);
  const burstGlow=Math.exp(-age*2.4);glow(cx,cy,248,g.color,Math.max(.045,burstGlow*.71*fade));glow(cx,cy,86,'#ffffff',burstGlow*.95);
  // Depth-varying launch directions, with independent scatter and trailing embers.
  const n=152;
  for(let j=0;j<n;j++){
   const a=j/n*TWOPI+(r()-.5)*.09,depth=.46+r()*.7,jitter=.76+r()*.47,vel=165+105*r(),tilt=(r()-.5)*.28;
   let vx=Math.cos(a),vy=Math.sin(a),shapeScale=1;
   if(item.shape==='star')shapeScale=.64+.36*Math.abs(Math.cos(a*2.5));
   if(item.shape==='heart'){vx=Math.pow(Math.sin(a),3);vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17;shapeScale=1.12;}
   if(item.shape==='bloom')shapeScale=.79+.21*Math.cos(a*7);
   if(item.shape==='comet'){shapeScale=.82+r()*.44;vy*=.75;}
   if(item.shape==='ring')shapeScale=.98+(r()-.5)*.12;
   const speed=vel*depth*shapeScale*jitter;
   const point=(s)=>{const expansion=1-Math.exp(-s*2.28),gravity=16*s*s;return {x:cx+(vx+tilt)*speed*expansion,y:cy+vy*speed*expansion+gravity};};
   const cur=point(age),tail=point(Math.max(0,age-.12-(r()*.13))),life=clamp(1-age/(2.0+r()*1.5),0,1);
   const twinkle=.76+.24*Math.pow(Math.sin(age*(11+r()*12)+r()*TWOPI),2),alpha=clamp(fade*Math.min(1,life*1.7)*twinkle,0,1);
   if(alpha<.035)continue;
   ctx.lineCap='round';ctx.globalAlpha=alpha*.86;ctx.strokeStyle=g.color;ctx.lineWidth=2.3+r()*2.4;ctx.beginPath();ctx.moveTo(tail.x,tail.y);ctx.lineTo(cur.x,cur.y);ctx.stroke();
   ctx.globalAlpha=alpha;ctx.fillStyle=j%4===0?'#fff9e3':g.color;ctx.beginPath();ctx.arc(cur.x,cur.y,1.5+depth*1.8,0,TWOPI);ctx.fill();
   if(j%6===0){ctx.globalAlpha=alpha*.37;ctx.strokeStyle=g.color;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(tail.x,tail.y);ctx.lineTo(cur.x,cur.y);ctx.stroke();}
   if(j%6===0)sparkle(cur.x,cur.y,5.5+twinkle*9,alpha*.98,'#fffbe9');
   // Tiny cascading glitter fragments follow the larger trails instead of staying in a flat outline.
   if(j%3===0&&age>.35){
    const e=age-.35,fall=cur.y+e*e*(14+r()*18),xx=cur.x+(r()-.5)*16*e;const glowAlpha=alpha*(.5+.5*Math.sin(e*21+j));ctx.globalAlpha=glowAlpha*.55;ctx.fillStyle=j%2?'#ffed9f':g.color;ctx.beginPath();ctx.arc(xx,fall,1.1,0,TWOPI);ctx.fill();
   }
  }
  // Bright comic accent briefly appears off the center, leaving the burst and streaks visible.
  if(age>.14&&age<.94&&!final){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=clamp((.94-age)*2.5,0,1);inkText(ctx,['BOOM!','KAPOW!','POW!','TA-DAA!'][k%4],cx,Math.max(167,cy-105),35,g.color,'#111827');ctx.globalAlpha=1;ctx.globalCompositeOperation='screen';}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.restore();
 ctx.strokeStyle='#ffe3a0';ctx.lineWidth=8;ctx.strokeRect(14,14,W-28,H-28);ctx.strokeStyle='#20170f';ctx.lineWidth=3;ctx.strokeRect(24,24,W-48,H-48);
 inkText(ctx,'Supercalifragilisticexpialidocious 2027',540,72,40);inkText(ctx,'NOEL IZ DA BEST!',540,121,29,'#fff1c5');
 if(idx<0){inkText(ctx,'READY? AIM HIGH!',540,380,54,'#ffe270');}
 else if(final){
  // Keep the exact promises readable in the exported clip, paging five at a time.
  const pages=Math.ceil(plan.length/5),page=clamp(Math.floor((pos-plan.length*1.9)/4.4),0,pages-1),items=plan.slice(page*5,page*5+5);
  ctx.fillStyle='#10142bf2';ctx.strokeStyle='#ffe3a0';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(118,163,844,479,23);ctx.fill();ctx.stroke();
  inkText(ctx,'MY '+plan.length+' PROMISE'+(plan.length!==1?'S':''),540,211,51,'#ffec8a');
  if(pages>1)inkText(ctx,'PAGE '+(page+1)+' / '+pages,540,249,17,'#f4d69d');
  const rowsY=pages>1?272:261,rowH=Math.min(79,Math.floor(292/items.length));
  items.forEach((c,i)=>{
   const g=GOALS.find(g=>g.id===c.goal),y=rowsY+i*rowH;
   ctx.fillStyle='#fdf0c9';ctx.strokeStyle='#211a16';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(157,y,766,rowH-8,9);ctx.fill();ctx.stroke();
   ctx.fillStyle=g.color;ctx.strokeStyle='#211a16';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(171,y+10,37,rowH-28,6);ctx.fill();ctx.stroke();
   ctx.font='900 20px system-ui';ctx.fillStyle='#221921';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(page*5+i+1),189,y+(rowH-8)/2);
   let fs=Math.min(30,Math.floor((rowH-17)/2)),lines=[];for(;fs>=14;fs-=2){ctx.font='700 '+fs+'px system-ui';lines=wrap(ctx,c.text,690,6);if(lines.length<=2&&lines.every(l=>ctx.measureText(l).width<=690))break;}
   ctx.fillStyle='#2c211c';ctx.textAlign='left';ctx.textBaseline='middle';const step=fs+3,mid=y+(rowH-8)/2;lines.slice(0,2).forEach((l,j)=>ctx.fillText(l,225,mid+(j-(Math.min(lines.length,2)-1)/2)*step));
  });
  inkText(ctx,'I CAN DO BEST!',540,599,48,'#ffdf63');
 } else{
  const c=plan[idx],g=GOALS.find(x=>x.id===c.goal);
  ctx.fillStyle='#fff2cb';ctx.strokeStyle='#1f1b16';ctx.lineWidth=6;ctx.fillRect(85,535,910,126);ctx.strokeRect(85,535,910,126);
  inkText(ctx,(idx+1)+' / '+plan.length+'  •  '+g.name.toUpperCase(),540,561,24,g.color,'#271d16');
  ctx.fillStyle='#2c211c';ctx.textAlign='center';ctx.textBaseline='middle';
  let size=31,lines=[];for(;size>=16;size-=2){ctx.font='700 '+size+'px system-ui';lines=wrap(ctx,c.text,840,6);if(lines.length<=3&&lines.every(l=>ctx.measureText(l).width<=840))break;}const spacing=Math.min(26,size+1);lines.slice(0,3).forEach((l,i)=>ctx.fillText(l,540,588+i*spacing));
 }
 ctx.globalAlpha=1;
}

const themeURL=new URL('./new-year-2027-theme.m4a',import.meta.url);
function preloadTheme(){
 if(!themeBytes)themeBytes=fetch(themeURL).then(r=>{if(!r.ok)throw Error('Soundtrack unavailable');return r.arrayBuffer();}).catch(e=>{themeBytes=null;throw e;});
 return themeBytes;
}
function stopTheme(theme=activeTheme){
 if(!theme)return;
 if(activeTheme===theme)activeTheme=null;
 try{theme.source?.stop()}catch{}
 try{theme.destination?.stream.getTracks().forEach(t=>t.stop())}catch{}
 try{theme.context?.close().catch(()=>{})}catch{}
}
async function prepareTheme(seconds,version){
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
 const theme={context:null,source:null,destination:null};
 try{
  const ac=new A();theme.context=ac;activeTheme=theme;
  const resume=ac.resume(),[bytes]=await Promise.all([preloadTheme(),resume]);
  if(version!==renderVersion){stopTheme(theme);return null;}
  const buffer=await ac.decodeAudioData(bytes.slice(0));
  if(version!==renderVersion){stopTheme(theme);return null;}
  if(ac.state!=='running')throw Error('Audio not ready');
  const src=ac.createBufferSource(),gain=ac.createGain(),dest=ac.createMediaStreamDestination();
  theme.source=src;theme.destination=dest;src.buffer=buffer;src.loop=seconds>buffer.duration+.08;
  src.connect(gain);gain.connect(ac.destination);gain.connect(dest);
  theme.start=()=>{const t=ac.currentTime;gain.gain.setValueAtTime(1,t);if(src.loop){gain.gain.setValueAtTime(1,t+seconds-.35);gain.gain.linearRampToValueAtTime(0,t+seconds);}src.start(t);src.stop(t+seconds);};
  return theme;
 }catch{stopTheme(theme);return null;}
}
function recordCanvas(canvas,theme){
 if(typeof canvas.captureStream!=='function'||typeof MediaRecorder!=='function')return null;
 let stream=null,rec=null;
 try{
  stream=canvas.captureStream(30);
  const track=theme?.destination?.stream.getAudioTracks()[0];if(track)stream.addTrack(track.clone());
  const types=track?['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']:['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'];
  const options=types.find(m=>MediaRecorder.isTypeSupported?.(m));
  rec=options?new MediaRecorder(stream,{mimeType:options,videoBitsPerSecond:2500000}):new MediaRecorder(stream,{videoBitsPerSecond:2500000});
  const chunks=[];const result=new Promise(resolve=>{rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());resolve(chunks.length?new Blob(chunks,{type:rec.mimeType||chunks[0].type||'video/webm'}):null);};rec.onerror=()=>{stream.getTracks().forEach(t=>t.stop());resolve(null);};});
  rec.start(250);return{rec,result};
 }catch{stream?.getTracks().forEach(t=>t.stop());return null;}
}
function media(blob){
 revokeVideo();if(!blob||!blob.size)return false;
 objectURL=URL.createObjectURL(blob);el.movie.src=objectURL;el.movie.hidden=false;el.canvas.hidden=true;el.download.href=objectURL;el.download.download='Noel-2027-Promise.'+(blob.type.includes('mp4')?'mp4':'webm');el.download.hidden=false;return true;
}
function resetShow(){revokeVideo();el.replay.hidden=true;el.save.hidden=true;el.revise.hidden=true;el.hint.textContent='';}
function showArchive(){
 if(!archiveRecord)return;cancelAnimation();resetShow();view('show');working=null;editing=false;showList(archiveRecord.plan);
 el.status.textContent='Your '+archiveRecord.plan.length+' promises for 2027 — keep going!';
 el.hint.textContent=archiveRecord.blob?'Saved in this browser for your account. Download a copy anytime.':'Your promises are saved on this browser. Replay the show here; video export depends on your browser.';
 el.replay.hidden=false;el.revise.hidden=!active(Date.now());
 if(!media(archiveRecord.blob)){const ctx=el.canvas.getContext('2d');if(ctx)draw(ctx,archiveRecord.plan, duration(archiveRecord.plan)-.15,true);}
}
async function play(plan,capture=true,archiveMode=false){
 cancelAnimation();resetShow();view('show');showList(plan);
 const version=renderVersion,owner=userKey,token=scopeVersion,ctx=el.canvas.getContext('2d'),seconds=duration(plan);
 working=archiveMode?null:{plan,blob:null,owner,scope:token};el.status.textContent='Your promises are about to light up the sky…';
 if(!ctx){el.status.textContent='Your browser cannot draw the show. Your promises are ready to keep.';el.save.hidden=archiveMode||!owner;el.revise.hidden=!active(Date.now());return;}
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
 draw(ctx,plan,0,reduced);
 const theme=await prepareTheme(seconds,version);if(version!==renderVersion){stopTheme(theme);return;}
 const recording=capture?recordCanvas(el.canvas,theme):null;
 activeRecorder=recording?.rec??null;
 try{theme?.start();}catch{stopTheme(theme);}
 const begin=performance.now();
 const step=now=>{
  if(version!==renderVersion)return;
  const t=Math.min((now-begin)/1000,seconds-.02);draw(ctx,plan,t,reduced);
  if((now-begin)/1000<seconds){raf=requestAnimationFrame(step);return;}
  if(recording&&recording.rec.state!=='inactive')recording.rec.stop();
  activeRecorder=null;
  Promise.resolve(recording?.result??null).then(blob=>{
   stopTheme(theme);
   if(version!==renderVersion||scopeVersion!==token||userKey!==owner)return;
   if(!archiveMode)working.blob=blob;
   if(blob)media(blob);
   el.status.textContent=plan.length+' commitments. '+plan.length+' fireworks. Noel iz da best!';
   el.save.hidden=archiveMode||!owner;el.save.textContent=archiveRecord?'Update my promise':'Keep my promise';el.replay.hidden=false;el.revise.hidden=!active(Date.now());
   el.hint.textContent=archiveMode?'Your saved promises are unchanged. '+(blob?'Download this replay as a video.':'Video export is unavailable in this browser.'):owner?(blob?'Keep your promise to save the video and commitments in your Personal Space.':'Keep your promise to save your goals and replay. This browser could not export a video.'):'Sign in to keep a private corner for your account. '+(blob?'You can download this clip now.':'Video export is unavailable in this browser.');
   if(!theme)el.hint.textContent+=' Soundtrack unavailable on this browser.';
  });
 };
 raf=requestAnimationFrame(step);
}
async function save(){
 if(!working||!userKey||working.owner!==userKey||working.scope!==scopeVersion)return;
 const owner=userKey,version=scopeVersion,record={plan:cleanPlan(working.plan),blob:working.blob,createdAt:new Date().toISOString()};if(!record.plan.length)return;
 el.save.disabled=true;el.hint.textContent='Saving your promise…';
 let saved=false,clipSaved=false;
 try{await idbPut(owner,record);const check=await idbGet(owner);saved=Boolean(check&&JSON.stringify(check.plan)===JSON.stringify(record.plan));clipSaved=saved&&!!record.blob&&check.blob?.size===record.blob.size;if(saved&&record.blob&&!clipSaved)saved=false;}catch{}
 if(!saved){try{const fallback={plan:record.plan,createdAt:record.createdAt};localStorage.setItem(storageKey(owner),JSON.stringify(fallback));saved=JSON.stringify(localRead(owner)?.plan)===JSON.stringify(record.plan);record.blob=null;}catch{}}
 if(version!==scopeVersion||owner!==userKey){el.save.disabled=false;return;}
 el.save.disabled=false;
 if(!saved){el.hint.textContent='Could not save on this device. Download your video now, if available.';return;}
 archiveRecord=record;el.archive.hidden=false;el.save.hidden=true;editing=false;
 el.hint.textContent=clipSaved?'Saved! Your video and promises are now in Personal Space → My 2027 Promise (this browser).':'Saved your commitments and replay in Personal Space. If available, download the video separately.';
}
async function onUser(user){
 const key=verifiedGoogleUser(user)?user.uid:null;
 if(key===userKey&&scopeVersion>0)return;
 const first=scopeVersion===0,next=++scopeVersion;userKey=key;archiveRecord=null;el.archive.hidden=true;
 if(!first&&root.open&&currentView!=='teaser'){hide();working=null;buildGoals();}
 if(!key){userReady=true;refresh();return;}
 const saved=await readArchive(key);
 if(next!==scopeVersion||key!==userKey)return;
 archiveRecord=saved;el.archive.hidden=!saved;userReady=true;refresh();
}
async function connect(){
 try{
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 const [appSdk,authSdk]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js')]);
 const app=appSdk.getApps().find(item=>item.name==='[DEFAULT]')||appSdk.initializeApp(globalThis.MK_FIREBASE_CONFIG);const session=authSdk.getAuth(app);
 await session.authStateReady();authSdk.onAuthStateChanged(session,onUser);await onUser(session.currentUser);
 }catch{userReady=true;refresh();}
}
buildGoals();view('teaser');
el.reopen.addEventListener('click',openEvent);el.archive.addEventListener('click',()=>{if(archiveRecord&&showModal())showArchive();});
root.addEventListener('pointerdown',()=>{if(currentView==='teaser')playNoticeChime()});root.addEventListener('keydown',()=>{if(currentView==='teaser')playNoticeChime()});
by('ny2027Close').addEventListener('click',e=>{e.preventDefault();shownNotice=true;hide();});
by('nyLabClose').addEventListener('click',hide);by('nyShowClose').addEventListener('click',hide);
root.addEventListener('cancel',e=>{e.preventDefault();hide();});
el.launch.addEventListener('click',()=>{if(!active(Date.now()))return;const plan=selectedPlan();if(plan.length&&!el.launch.disabled)play(plan);});
el.save.addEventListener('click',save);
el.revise.addEventListener('click',()=>{if(!active(Date.now()))return;const plan=working?.plan??archiveRecord?.plan??[];cancelAnimation();revokeVideo();editing=true;fillPlan(plan);view('lab');});
el.replay.addEventListener('click',()=>{if(archiveRecord&&!working){if(!el.movie.hidden&&el.movie.src){el.movie.currentTime=0;el.movie.play().catch(()=>{});}else{const plan=archiveRecord.plan;play(plan,true,true);}}else if(working){if(working.blob){el.movie.currentTime=0;el.movie.play().catch(()=>{});}else if(active(Date.now()))play(working.plan);}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});window.addEventListener('pageshow',refresh);refresh();connect();setTimeout(()=>{if(!userReady){userReady=true;refresh();}},5000);
