import('../../learning-review.js?v=1').catch(()=>{});
/* Presentation only: match the Journal's existing full-text home link, never the compact map controls. */
(() => {
  const root = new URL('../../', location.href);
  const apply = () => {
    const link = [...document.querySelectorAll('a[href]')].find(a => {
      const target = new URL(a.href, location.href);
      const label = a.textContent.replace(/\s+/g, ' ').trim().replace(/^[←‹⟵]\s*/, '');
      return target.origin === root.origin &&
        (target.pathname === root.pathname || target.pathname === root.pathname + 'index.html') &&
        /^(?:Back to |Noel )?Learning World$/i.test(label);
    });
    if (!link) return false;
    if (!document.querySelector('link[data-nlw-home-style]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = new URL('learning-cover.css?v=3', root).href;
      css.dataset.nlwHomeStyle = ''; document.head.append(css);
    }
    link.classList.add('nlw-home-back'); link.textContent = '← Learning World';
    return true;
  };
  if (!apply()) document.addEventListener('DOMContentLoaded', apply, {once:true});
})();

/* The map-level home icon returns one level at a time; intro navigation is unchanged. */
(() => {
  const home=document.querySelector('#mapHead .world-home');
  if(!home)return;
  const worldHref=home.getAttribute('href');
  function syncHome(){
    const atlas=scene===7;
    const label=atlas?'Back to Learning World':'Back to the Traveller’s Atlas';
    home.setAttribute('href',atlas?worldHref:'#atlas');
    home.setAttribute('aria-label',label);
    home.title=label;
  }
  home.addEventListener('click',event=>{
    if(scene===7)return;
    event.preventDefault();
    go(7);
  });
  const previousHeader=showMapHeader;
  showMapHeader=function(...args){const result=previousHeader.apply(this,args);syncHome();return result;};
  syncHome();
})();

/* Island quizzes: reads the Journal's existing treasure data and progress only. */
(() => {
  'use strict';
  const complete = r => entries(r).length > 0 && entries(r).every(x => saved.found[x.k]);
  const seenComplete = DATA.map((_,r)=>complete(r));
  const shuffle = xs => { const a=[...xs]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a };
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g,'');
  function makeQuestions(r) {
    const pool = entries(r).map(x=>({...x,answer:x.t[0],clue:x.t[2]}));
    // One retrieval question per station, using the exact discovered definition.
    const picks=DATA[r].map((_,i)=>{
      const options=pool.filter(x=>x.i===i && x.clue && !norm(x.clue).includes(norm(x.answer)));
      return shuffle(options.length?options:pool.filter(x=>x.i===i))[0];
    }).filter(Boolean);
    return shuffle(picks).slice(0,8).map(x=>{
      const distractors=shuffle(pool.filter(y=>y.t[1]===x.t[1] && y.answer!==x.answer)).concat(shuffle(pool.filter(y=>y.answer!==x.answer)));
      const unique=[...new Set(distractors.map(y=>y.answer))].slice(0,3);
      return {question:x.clue,answer:x.answer,options:shuffle([x.answer,...unique]),explanation:x.t[3].split('|').slice(1).join(' | ')};
    });
  }
  const style=document.createElement('style');
  style.textContent=`
    #journal-quiz{width:min(530px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;background:#f8e5bc;border:2px solid #94632d;border-radius:12px;color:#38200e;padding:clamp(14px,4vw,24px);font-family:Georgia,serif;box-shadow:0 8px 32px #140e0966}
    #journal-quiz::backdrop{background:#140e09aa}
    #journal-quiz h2{font-size:clamp(20px,4.5vw,27px);margin:0 0 10px}
    #journal-quiz p{line-height:1.4}
    #journal-quiz .quiz-options{display:grid;gap:8px}
    #journal-quiz button{min-height:44px;white-space:normal;overflow-wrap:anywhere}
    #journal-quiz .quiz-options button{text-align:left;background:#fff4d8}
    #journal-quiz .quiz-options button[data-correct]{background:#d6e7b5;border-color:#527b3f}
    #journal-quiz .quiz-options button[data-wrong]{background:#f1c0ac;border-color:#a4563b}
    #journal-quiz .quiz-footer{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px}
    #journal-quiz .quiz-feedback{min-height:1.5em}
    #mapTools .quiz-launch{min-height:44px;align-self:center;max-width:100%;font-weight:bold}
  `;
  document.head.append(style);
  const dialog=document.createElement('dialog');dialog.id='journal-quiz';dialog.setAttribute('aria-labelledby','journal-quiz-title');
  document.body.append(dialog);
  function element(tag,text,parent=dialog,cls='') { const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;parent.append(n);return n }
  function button(text,action,parent=dialog,cls='chip'){const n=element('button',text,parent,cls);n.type='button';n.addEventListener('click',action);return n}
  async function openQuiz(r) {
    if(!complete(r)||dialog.open)return;
    const api=await import('../../learning-results.js?v=4-unified').catch(()=>null);const session=api?await api.waitBrief(api.getResultSession()):null;if(dialog.open||!complete(r))return;let questions=makeQuestions(r),index=0,score=0,missed=[],recorded=false;
    const heading=()=>{dialog.replaceChildren();const h=element('h2',names[r]+' · Pop Quiz');h.id='journal-quiz-title'};
    function show(){
      heading();
      if(index===questions.length){
        element('p','Quiz completed! '+score+' / '+questions.length+' correct.');window.NLWReview?.mount(dialog,missed);if(!recorded&&session?.scope?.startsWith('uid:')&&session.matches()&&questions.length){recorded=true;const result={game:'travellers-journal',skill:'treasure-island-'+(r+1),setId:'treasure-quiz-v1',correct:score,total:questions.length,assisted:0,independent:true,finishedAt:Date.now(),missed:missed.map((_,i)=>'question-'+i)};const saved=session.record(api.freshResultId(),result);const status=element('p','Wallet reward · checking cloud…');session.sync().then(()=>{if(status.isConnected)status.textContent=session.confirmed(saved.id)?'Treasure quiz saved · eligible rewards sync to shared wallet.':'Cloud pending · reward not confirmed.';});}
        const footer=element('div','',dialog,'quiz-footer');
        button('Back to island',()=>dialog.close(),footer);
        button('Try again',()=>{questions=makeQuestions(r);index=0;score=0;missed=[];recorded=false;show()},footer);
        return;
      }
      const q=questions[index];
      element('p','Question '+(index+1)+' of '+questions.length);
      element('p','Which treasure matches this clue?');
      element('p',q.question);
      const opts=element('div','',dialog,'quiz-options');
      const feedback=element('p','',dialog,'quiz-feedback');feedback.setAttribute('role','status');
      const footer=element('div','',dialog,'quiz-footer');
      button('Close',()=>dialog.close(),footer);
      const next=button(index===questions.length-1?'See results':'Next question',()=>{index++;show()},footer);next.disabled=true;
      for(const answer of q.options)button(answer,e=>{
        if(!next.disabled)return;
        const correct=answer===q.answer;if(correct)score++;
        for(const b of opts.children){b.disabled=true;if(b.textContent===q.answer)b.dataset.correct='';}
        if(!correct){e.currentTarget.dataset.wrong='';missed.push({question:q.question,answer:q.answer,why:q.explanation});}
        feedback.textContent=(correct?'Correct! ':'Not quite. The answer is '+q.answer+'. ')+q.question+(q.explanation?' '+q.explanation:'');
        next.disabled=false;next.focus();
      },opts);
    }
    show();dialog.showModal();
  }
  const originalRender=renderMapTools;
  renderMapTools=function(r,mode){
    originalRender(r,mode);
    if(r===null || !complete(r))return;
    const tools=document.getElementById('mapTools');
    const launch=button('✦ Pop Quiz',()=>openQuiz(r),tools,'chip quiz-launch');launch.setAttribute('aria-label','Pop Quiz — '+names[r]);
    if(!seenComplete[r]){
      seenComplete[r]=true;
      // Wait for the final treasure's existing claim handler to finish.
      queueMicrotask(()=>{if(regionScenes.includes(scene)&&region===r)openQuiz(r)});
    }
  };
  // Existing completed islands unlock on revisit, without resetting progress.
  if(regionScenes.includes(scene))draw();
})();

/* Island lessons: integrate into the original illustrated map toolbar. */
import('../../english-programme.js?v=7-recall').then(({mountEnglishProgramme})=>{
  const shell=document.getElementById('shell'),tools=document.getElementById('mapTools');
  if(!shell||!tools)return;
  const style=document.createElement('style');style.textContent=`
  #mapTools.journal-learning-tools{gap:clamp(4px,1.25vw,18px);flex-wrap:wrap;align-content:center}
  #mapTools.journal-learning-tools .tool{font-size:clamp(11px,1.35vw,17px);gap:4px;white-space:nowrap;padding:0 3px}
  #mapTools.journal-learning-tools .tool img{width:clamp(31px,4.3vw,54px);height:42px}
  #mapTools.journal-learning-tools .journal-lesson-tool img{mask-image:none}
  @media(max-width:650px){
    #mapTools.journal-learning-tools{gap:2px 6px;padding:3px 5px}
    #mapTools.journal-learning-tools .tool{flex-direction:column;justify-content:center;gap:1px;font-size:11px;min-height:44px}
    #mapTools.journal-learning-tools .tool img{width:32px;height:29px}
  }
  body.journal-lesson-active{background:#f4e7c9}
  body.journal-lesson-active #shell{display:none!important}
  body.journal-lesson-active .nlw-english-programme.ep-inline{width:100%;max-width:none;min-height:100vh;min-height:100dvh;margin:0;box-sizing:border-box;overflow-wrap:anywhere}
  `;document.head.append(style);
  // Original, warm parchment-and-ink pictograms in the same image slots as the existing tools.
  const glyphs={
    study:'<path d="M32 14Q20 5 8 11L5 39Q19 34 32 43Q45 34 59 39L56 11Q44 5 32 14Z" fill="#8c4c24"/><path d="M32 14Q21 6 10 10L8 36Q21 32 32 41Q43 32 56 36L54 10Q43 6 32 14Z" fill="url(#paper)"/><path d="M32 14V40M14 16Q22 14 27 19M13 22Q21 20 27 25M12 28Q20 27 27 31M37 19Q44 14 50 16M37 25Q44 20 51 22M37 31Q45 26 52 28" fill="none"/>',
    practice:'<path d="M13 10H44L51 17V42H13Z" fill="url(#paper)"/><path d="M44 10V17H51M18 21H34M18 27H31M18 33H28" fill="none"/><path d="M28 37Q38 20 58 5Q52 23 37 30L28 37Z" fill="#b46b32"/><path d="M29 38L53 12M37 30L42 29" fill="none"/><path d="M21 39L28 37L24 42Z" fill="#65401f"/>',
    exam:'<path d="M12 8Q9 8 9 12V34H49V12Q49 8 45 8Z" fill="url(#paper)"/><path d="M9 12Q9 7 15 8V37Q15 42 20 42H49Q54 42 54 36V33H15" fill="url(#paper)"/><path d="M21 15H43M21 20H43M22 26H36" fill="none"/><circle cx="43" cy="33" r="7" fill="#a34429"/><path d="M39 38L37 46L43 43L48 46L47 38" fill="#a34429"/><path d="M40 33L42 35L46 30" stroke="#f7d28c" fill="none"/>'
  };
  function icon(mode){
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48"><defs><linearGradient id="paper" x2=".9" y2="1"><stop stop-color="#f8dea3"/><stop offset="1" stop-color="#c8914f"/></linearGradient></defs><g stroke="#75481f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+glyphs[mode]+'</g></svg>';
    const im=document.createElement('img');im.alt='';im.src='data:image/svg+xml,'+encodeURIComponent(svg);return im;
  }
  let lastFocus=null,lastMode=null,scrollBefore=0;
  const programme=mountEnglishProgramme({islandNames:Array.from(names),inline:true,onEnter:()=>{lastFocus=document.activeElement;scrollBefore=window.scrollY;document.body.classList.add('journal-lesson-active');},onExit:()=>{document.body.classList.remove('journal-lesson-active');window.scrollTo(0,scrollBefore);const target=lastFocus?.isConnected?lastFocus:tools.querySelector('[data-lesson-mode="'+lastMode+'"]');target?.focus({preventScroll:true});}});
  const skills=['Reading comprehension','Gapped text','True / False / Not Given & Summary','Word Formation & Error Correction','Sentence Transformation'];
  function displayLessons(r,mode){
    const active=mode==='map'&&regionScenes.includes(scene)&&r===regionScenes.indexOf(scene);
    tools.classList.toggle('journal-learning-tools',active);
    tools.querySelectorAll('.journal-lesson-tool').forEach(b=>b.remove());
    if(!active)return;
    for(const [label,kind] of [['Study','study'],['Practice','practice'],['Exam','exam']]){
      const b=document.createElement('button');b.type='button';b.className='tool journal-lesson-tool';b.dataset.lessonMode=kind;b.setAttribute('aria-label',label+' — '+skills[r]);b.title=skills[r]+' · '+label;
      const text=document.createElement('span');text.textContent=label;b.append(icon(kind),text);
      b.addEventListener('click',()=>{lastMode=kind;programme.open(r,kind)});tools.append(b);
    }
  }
  const previousRender=renderMapTools;
  renderMapTools=function(r,mode){previousRender(r,mode);displayLessons(r,mode);};
  if(!tools.hidden&&regionScenes.includes(scene))displayLessons(regionScenes.indexOf(scene),'map');
}).catch(error=>console.warn('Island lessons unavailable',error));

/* Shared read-only public content catalog. Do not read saved.found, favourites or identity. */
(()=>{
  window.NLW_JOURNAL_PUBLIC={data:DATA,names};
  Promise.all([import('../../english-content.js?v=3'),import('../../ela/questions.js?v=1')]).then(([{englishProgramme}])=>{
    window.NLW_ENGLISH_PROGRAMME=englishProgramme;
    return import('../../bomb-arena/bank.js?v=shared-context7');
  }).catch(error=>console.warn('Shared English content catalog unavailable',error));
})();
