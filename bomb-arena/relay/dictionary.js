'use strict';(()=>{const S=window.RELAY_SOURCES,sets={},info=document.getElementById('dictionaryStatus'),cats={'Từ láy':'Thể loại:Từ láy tiếng Việt','Từ ghép':'Thể loại:Từ ghép tiếng Việt'},clean=w=>String(w).normalize('NFC').trim(),valid=w=>/^[\p{L}\p{M}][\p{L}\p{M} -]{1,50}$/u.test(w)&&w.includes(' ');let loading;
async function category(title){const key='relay-wiktionary-v1:'+title;try{let x=JSON.parse(localStorage.getItem(key)||'null');if(x&&Date.now()-x.time<7*86400000&&Array.isArray(x.words)&&x.words.length>100)return {words:x.words,complete:true}}catch{}let words=[],cont={},complete=false;const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),10000);try{for(let i=0;i<12;i++){let p=new URLSearchParams({action:'query',list:'categorymembers',cmtitle:title,cmnamespace:'0',cmlimit:'500',format:'json',origin:'*',...cont});let res=await fetch('https://vi.wiktionary.org/w/api.php?'+p,{signal:ac.signal});if(!res.ok)throw Error('HTTP '+res.status);let j=await res.json();if(!j.query?.categorymembers)throw Error('No category data');words.push(...j.query.categorymembers.map(x=>clean(x.title)).filter(valid));if(!j.continue){complete=true;break}cont=j.continue}}catch(e){console.warn('Wiktionary unavailable',title,e)}finally{clearTimeout(timeout)}words=[...new Set(words)];if(complete&&words.length>100)try{localStorage.setItem(key,JSON.stringify({words,time:Date.now()}))}catch{}return {words,complete}}
function load(){if(loading)return loading;const sub=new URLSearchParams(location.search).get('subject');if(sub!=='van'&&sub!=='boss')return Promise.resolve();info.textContent='Đang tải từ láy, từ ghép từ Wiktionary…';loading=Promise.all(Object.entries(cats).map(async([key,title])=>{sets[key]=await category(title)})).then(()=>{let n=Object.values(sets).reduce((a,x)=>a+x.words.length,0);info.textContent=n?'Wiktionary: '+n.toLocaleString('vi-VN')+' mục từ'+(Object.values(sets).every(x=>x.complete)?' đã tải.':' đã tải một phần; vẫn có bộ ôn offline.'):'Chưa kết nối được Wiktionary. Dùng bộ ôn offline.'});return loading}

/* English lexical verification: exact headword + English lexical section.
   Do not expose definitions or examples in this school game. */
const englishSpecial=['psychoneuroendocrinoimmunology','psychoneuroimmunology'];
const englishCache=new Map();
async function verifyEnglish(value){
 const word=clean(value).toLowerCase();
 if(!/^[a-z]{2,128}$/.test(word))return 'missing';
 if(englishSpecial.includes(word))return 'valid';
 if(englishCache.has(word))return englishCache.get(word);
 const ac=new AbortController(),timeout=setTimeout(()=>ac.abort(),6500);
 try{
  const params=new URLSearchParams({action:'parse',page:word,prop:'sections',format:'json',formatversion:'2',origin:'*'});
  const res=await fetch('https://en.wiktionary.org/w/api.php?'+params,{signal:ac.signal,credentials:'omit'});
  if(!res.ok)return 'unavailable';
  const data=await res.json();
  if(data.error){if(data.error.code==='missingtitle'){englishCache.set(word,'missing');return 'missing'}return 'unavailable'}
  if(!Array.isArray(data.parse?.sections)||data.parse.title!==word)return 'unavailable';
  let english=false,found=false;
  const lexical=/^(Noun|Verb|Adjective|Adverb|Pronoun|Determiner|Preposition|Conjunction|Interjection|Numeral|Participle)$/i;
  for(const section of data.parse.sections){const level=Number(section.level??section.toclevel+1),line=String(section.line||'').trim();if(level===2)english=line==='English';else if(english&&lexical.test(line)){found=true;break}}
  const result=found?'valid':'missing';englishCache.set(word,result);return result;
 }catch{return 'unavailable'}finally{clearTimeout(timeout)}
}
function expand(id,title,answers){let entries=answers.map(a=>a.split('|')),base=entries.map(a=>a[0]),seen=new Set(entries.flat().map(w=>clean(w).toLowerCase()));let extra=[];if(id==='ela'&&title.startsWith('Contains '))extra=[...S.english,...englishSpecial].filter(w=>w.includes(title.slice(9).toLowerCase()));else if(id==='van'&&sets[title])extra=sets[title].words;for(const w of extra){let key=clean(w).toLowerCase();if(!seen.has(key)){seen.add(key);entries.push([w])}}const source=id==='ela'&&title.startsWith('Contains ')?S.credits.ela['*']:S.credits[id]?.[title]||null;return {entries,source,botWords:base,expanded:extra.length,live:id==='van'&&Object.hasOwn(cats,title),loaded:!!sets[title]?.complete}}
window.RelayDictionary={load,expand,verifyEnglish};load();})();