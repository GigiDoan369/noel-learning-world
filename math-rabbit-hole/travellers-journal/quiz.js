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
  function openQuiz(r) {
    if(!complete(r)||dialog.open)return;
    let questions=makeQuestions(r),index=0,score=0,missed=[];
    const heading=()=>{dialog.replaceChildren();const h=element('h2',names[r]+' · Pop Quiz');h.id='journal-quiz-title'};
    function show(){
      heading();
      if(index===questions.length){
        element('p','Quiz completed! '+score+' / '+questions.length+' correct.');window.NLWReview?.mount(dialog,missed);
        const footer=element('div','',dialog,'quiz-footer');
        button('Back to island',()=>dialog.close(),footer);
        button('Try again',()=>{questions=makeQuestions(r);index=0;score=0;missed=[];show()},footer);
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

/* Island lessons: use the existing artwork and map, never add a toolbar tab. */
import('../../english-programme.js?v=7-recall').then(({mountEnglishProgramme})=>{
  const shell=document.getElementById('shell'),stage=document.getElementById('stage');
  if(!shell||!stage)return;
  const lessons=document.createElement('section');lessons.id='journal-island-lessons';lessons.hidden=true;
  stage.after(lessons);
  const style=document.createElement('style');style.textContent=`
  #journal-island-lessons[hidden]{display:none!important}
  #journal-island-lessons{margin:5px auto 60px;padding:5px 8px;max-width:780px;border:1px solid #9c6b34;background:linear-gradient(100deg,#e4c28b,#f8e7bb 18%,#f8e7bb 82%,#e4c28b);color:#4a2916;border-radius:6px;box-shadow:inset 0 0 0 1px #f8e4b7;font-family:Georgia,serif}
  #journal-island-lessons h2{font-size:clamp(12px,2.8vw,16px);line-height:1.25;font-weight:normal;font-style:italic;margin:0 0 3px;text-align:center}
  #journal-island-lessons .lesson-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
  #journal-island-lessons button{min-height:36px;padding:3px 4px;border:1px solid #795329;background:#fff1ce;border-radius:5px;box-shadow:0 1px 2px #7b532d33;font-size:clamp(12px,2.8vw,15px);line-height:1.2;white-space:normal}
  @media(min-width:600px){#journal-island-lessons:not([hidden]){display:flex;align-items:center;justify-content:space-between;gap:12px}#journal-island-lessons h2{margin:0;flex:1;text-align:left}#journal-island-lessons .lesson-actions{flex:1;max-width:50%}}
  body.journal-lesson-active #shell{display:none!important}
  `;document.head.append(style);
  let lastFocus=null,scrollBefore=0;
  const programme=mountEnglishProgramme({islandNames:Array.from(names),inline:true,onEnter:()=>{lastFocus=document.activeElement;scrollBefore=window.scrollY;document.body.classList.add('journal-lesson-active');},onExit:()=>{document.body.classList.remove('journal-lesson-active');window.scrollTo(0,scrollBefore);lastFocus?.focus({preventScroll:true});}});
  const originalDraw=draw;
  const skills=['Reading comprehension','Gapped text','True / False / Not Given & Summary','Word Formation & Error Correction','Sentence Transformation'];
  function displayLessons(){
    lessons.hidden=!regionScenes.includes(scene);
    lessons.replaceChildren();
    if(lessons.hidden)return;
    const r=regionScenes.indexOf(scene);
    const title=document.createElement('h2');title.textContent=skills[r];lessons.append(title);
    const actions=document.createElement('div');actions.className='lesson-actions';lessons.append(actions);
    for(const [label,mode] of [['Study','study'],['Practice','practice'],['Exam','exam']]){
      const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>programme.open(r,mode));actions.append(b);
    }
  }
  draw=function(){originalDraw();displayLessons();};
  displayLessons();
}).catch(error=>console.warn('Island lessons unavailable',error));

/* Shared read-only public content catalog. Do not read saved.found, favourites or identity. */
(()=>{
  window.NLW_JOURNAL_PUBLIC={data:DATA,names};
  Promise.all([import('../../english-content.js?v=3'),import('../../ela/questions.js?v=1')]).then(([{englishProgramme}])=>{
    window.NLW_ENGLISH_PROGRAMME=englishProgramme;
    return import('../../bomb-arena/bank.js?v=shared-context7');
  }).catch(error=>console.warn('Shared English content catalog unavailable',error));
})();
