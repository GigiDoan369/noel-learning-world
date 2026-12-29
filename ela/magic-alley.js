(()=>{'use strict';
const $=id=>document.getElementById(id),M=window.MK,dlg=$('worldDialog'),body=$('worldDialogContent');
function openDialog(){body.replaceChildren();if(!dlg.open){const focus=document.getElementById('worldClose');if(window.ELAOpenDialog)window.ELAOpenDialog(dlg,focus);else dlg.showModal()}}
const prompts=window.NLW_ELA_DATA.prompts;

function writing(){openDialog();const h=document.createElement('h2');h.textContent='Writing desk · parent review';body.append(h);const sel=document.createElement('select');prompts.forEach(([t],i)=>{const o=document.createElement('option');o.value=i;o.textContent=t;sel.append(o)});const p=document.createElement('p');p.style.whiteSpace='pre-wrap';const area=document.createElement('textarea');area.className='writing-box';area.maxLength=12000;area.placeholder='Write in complete sentences...';const count=document.createElement('p'),btn=document.createElement('button');btn.className='primary';btn.textContent='Save for parent review';const past=document.createElement('div');const countWords=()=>{count.textContent=(area.value.trim()?area.value.trim().split(/\s+/).length:0)+' words (approx.)';btn.disabled=!area.value.trim()||!!window.MKBusy;};function refreshPast(){past.replaceChildren();for(const e of [...(M.get().writings||[])].reverse()){const d=document.createElement('details'),sum=document.createElement('summary'),txt=document.createElement('p');sum.textContent=e.title+' · '+new Date(e.time).toLocaleString();txt.textContent=e.text;txt.style.whiteSpace='pre-wrap';d.append(sum,txt);past.append(d);}}function change(){p.textContent=prompts[+sel.value][1];area.value='';countWords();}sel.onchange=()=>{if(area.value.trim()&&!confirm('Discard the unsaved draft?')){sel.value=sel.dataset.prev||0;return;}sel.dataset.prev=sel.value;change()};area.oninput=countWords;btn.onclick=()=>{if(!area.value.trim()||window.MKBusy)return;if(M.saveWriting({title:prompts[+sel.value][0],text:area.value.trim(),time:new Date().toISOString()})){area.value='';countWords();refreshPast();$('worldMsg').textContent='Written response saved locally; check cloud status.';}};body.append(sel,p,area,count,btn,past);change();refreshPast();}

const miniSets=window.NLW_ELA_DATA.miniSets;
function bonus(kind){
 openDialog();const data=miniSets[kind];let at=0,score=0;
 const wrap=document.createElement('div');wrap.className='comic-bonus';body.append(wrap);
 const make=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;return e};
 function draw(){wrap.replaceChildren();wrap.append(make('h2',kind==='words'?'The Absurdly Long Word Factory':'Grammar Garage'));wrap.append(make('p','Professor Pencil: A ridiculously important bonus case! No points or seals required.'));
 if(at===data.length){wrap.append(make('h3','CASE CLOSED! '+score+' / '+data.length+' correct on first try.'));const retry=make('button','Play again');retry.onclick=()=>{at=score=0;draw()};wrap.append(retry);return}
 const [word,prompt,options,correct,why]=data[at];wrap.append(make('small','Bonus '+(at+1)+' / '+data.length),make('h3',word),make('p',prompt));const row=document.createElement('div');row.className='row';const feedback=make('p','');feedback.setAttribute('aria-live','polite');let tried=false,solved=false;
 const buttons=options.map((opt,i)=>{const b=make('button',opt);b.onclick=()=>{if(solved)return;if(i!==correct){tried=true;b.style.background='#f2a5a0';feedback.textContent='WAIT… SOMETHING’S FISHY! Try again.';return}solved=true;if(!tried)score++;b.style.background='#99cd69';feedback.textContent='BAM! '+why;buttons.forEach(x=>x.disabled=true);next.disabled=false};return b});
 row.append(...buttons);const next=make('button','Next →');next.disabled=true;next.onclick=()=>{at++;draw()};wrap.append(row,feedback,next);
 }draw();
}
$('wordFactory').onclick=()=>bonus('words');$('grammarGarage').onclick=()=>bonus('grammar');

$('writingBtn').onclick=writing;$('worldClose').onclick=()=>dlg.close();
$('worldGuide').onclick=()=>{$('alleyDirectory').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('alleyDirectory').querySelector('button')?.focus({preventScroll:true})};
const art=$('alleyArtwork');function loaded(){if(!art.naturalWidth)return;$('map').classList.remove('artMissing');$('alleyMissing').hidden=true}function missing(){$('map').classList.add('artMissing');$('alleyMissing').hidden=false}art.addEventListener('load',loaded);art.addEventListener('error',missing);if(art.complete){if(art.naturalWidth)loaded();else missing()}
})();