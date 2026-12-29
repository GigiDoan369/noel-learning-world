/* Shared, session-only active recall. Does not score, save or access user accounts. */
(()=>{'use strict';
 const obj=(tag,txt,parent)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=String(txt);if(parent)parent.append(e);return e};
 const str=x=>Array.isArray(x)?x.join(' → '):String(x??'');
 window.NLWReview=Object.freeze({mount(parent,items,{vi=false,transfer=null,mode='recall'}={}){
 if(!parent)return;const rows=Array.isArray(items)?items.filter(r=>r&&r.question&&str(r.answer)):[];if(!rows.length&&!transfer)return;
 const t=(en,v)=>vi?v:en,box=obj('details',null,parent);box.className='nlw-recall';box.style.cssText='margin:12px 0;padding:12px;border:1px solid currentColor;border-radius:10px;min-width:0;text-align:left;overflow-wrap:anywhere';
 const title=obj('summary',rows.length?t('Review '+rows.length+' tricky questions','Ôn lại '+rows.length+' câu chưa vững'):t('Apply what you learned','Vận dụng kiến thức'),box);title.style.cssText='font-weight:800;cursor:pointer;min-height:44px;padding:8px 0;display:list-item';
 obj('p',t('Recall the answer and explain why before revealing it. This does not change your score.','Tự trả lời và giải thích vì sao trước khi mở đáp án. Không tính vào điểm.'),box);
 const guide=mode==='science'?t('Use a scientific rule or evidence to justify your answer.','Dùng quy luật hoặc bằng chứng khoa học để giải thích.'):mode==='ela'?'Point to evidence or explain the language rule.':t('Say the rule or clue that helped you remember.','Nêu quy tắc hoặc dấu hiệu giúp em nhớ đáp án.');
 for(const item of [...rows,...(transfer?[transfer]:[])]){
  const card=obj('section',null,box);card.style.cssText='padding:10px 0;border-top:1px solid currentColor';
  if(item.context)obj('p',item.context,card).style.whiteSpace='pre-wrap';
  obj('strong',item.question,card);obj('p',item===transfer?t('New situation: predict, then explain.','Tình huống mới: dự đoán rồi giải thích.'):guide,card);
  const reveal=obj('details',null,card);const label=obj('summary',t('Reveal answer & explanation','Mở đáp án và giải thích'),reveal);label.style.cssText='cursor:pointer;min-height:44px;padding:8px 0;font-weight:700';
  obj('p',str(item.answer),reveal).style.whiteSpace='pre-wrap';if(item.why)obj('p',str(item.why),reveal).style.whiteSpace='pre-wrap';
 }
 return box;
 }});
})();
