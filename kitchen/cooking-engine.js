/*
 * Noel's Kitchen — deterministic, ingredient/action-driven cooking model.
 * Never look at a recipe's title to decide what it looks like. No network,
 * currency, user records or mutation. The same model drives stove, serving,
 * eating and Recipe Book. Visual approximation, not a real-food safety model.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NLWKitchenCook = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const PREP = Object.freeze({
    whole:    { shape:'whole', fragments:1, size:1 },
    wash:     { shape:'unchanged', fragments:0, size:1, effect:'clean' },
    chop:     { shape:'cube', fragments:7, size:.36 },
    slice:    { shape:'slice', fragments:5, size:.48 },
    mince:    { shape:'fine', fragments:16, size:.18 },
    crush:    { shape:'paste', fragments:8, size:.24 },
    crack:    { shape:'cracked', fragments:1, size:1 },
    whisk:    { shape:'liquid', fragments:1, size:1 },
    mix:      { shape:'unchanged', fragments:0, size:1, effect:'combined' },
    marinate: { shape:'unchanged', fragments:0, size:1, effect:'coated' }
  });
  // Distinct, explicit thermal transformations for every existing cook action.
  const METHODS = Object.freeze({
    fry:       { family:'dry', layout:'seared',  heat:'seared',   surface:'golden', moisture:'oil',   mix:false },
    stir:      { family:'dry', layout:'mixed',   heat:'stirred',  surface:'glazed', moisture:'oil',   mix:true },
    boil:      { family:'wet', layout:'boiled',  heat:'boiled',   surface:'soft',   moisture:'water', mix:false },
    steam:     { family:'wet', layout:'steamed', heat:'steamed',  surface:'plump',  moisture:'steam', mix:false },
    slow:      { family:'wet', layout:'stewed',  heat:'braised',  surface:'tender', moisture:'broth', mix:true },
    sous:      { family:'wet', layout:'poached', heat:'poached',  surface:'pale',   moisture:'juice', mix:false },
    bake:      { family:'dry', layout:'baked',   heat:'baked',    surface:'golden', moisture:'dry',   mix:false },
    roast:     { family:'dry', layout:'roasted', heat:'roasted',  surface:'brown',  moisture:'dry',   mix:false },
    fishroast: { family:'dry', layout:'roasted', heat:'roasted',  surface:'brown',  moisture:'dry',   mix:false },
    porkroast: { family:'dry', layout:'roasted', heat:'roasted',  surface:'brown',  moisture:'dry',   mix:false },
    beefroast: { family:'dry', layout:'roasted', heat:'roasted',  surface:'brown',  moisture:'dry',   mix:false },
    pastry:    { family:'dry', layout:'baked',   heat:'pastry',   surface:'golden', moisture:'dry',   mix:false }
  });
  const defs = {
    egg:{kind:'egg',color:'#e6ac35',raw:'egg'},
    tomato:{kind:'veg',color:'#c94d36',raw:'tomato'},
    rice:{kind:'grain',color:'#f1deb1',raw:'rice'},
    chicken:{kind:'protein',color:'#b78048',raw:'chicken'},
    carrot:{kind:'veg',color:'#dc801b',raw:'carrot'},
    onion:{kind:'veg',color:'#d0b88a',raw:'onion'},
    pasta:{kind:'grain',color:'#dfb965',raw:'pasta'},
    fish:{kind:'protein',color:'#d4b892',raw:'fish'},
    flour:{kind:'binder',color:'#e5c98e',raw:'flour'},
    milk:{kind:'liquid',color:'#f4e6c8',raw:'milk'},
    beef:{kind:'protein',color:'#85513a'},
    salmon:{kind:'protein',color:'#dc9466'},
    pork:{kind:'protein',color:'#bd926f'},
    choco:{kind:'melt',color:'#794321'},
    lobster:{kind:'protein',color:'#c95d36'},
    truffle:{kind:'veg',color:'#74533c'},
    abalone:{kind:'protein',color:'#d8b78b'},
    salt:{kind:'season',color:'#f4e8db',raw:'salt'},
    pepper:{kind:'season',color:'#4b3526',raw:'pepper'},
    oil:{kind:'season',color:'#d9aa44',raw:'oil'},
    garlic:{kind:'aromatic',color:'#d9c58f',raw:'garlic'},
    soy:{kind:'season',color:'#61442c',raw:'soy'},
    sugar:{kind:'season',color:'#f0d9b2'},
    herbs:{kind:'aromatic',color:'#668835',raw:'herbs'},
    butter:{kind:'season',color:'#f2be50'},
    saffron:{kind:'aromatic',color:'#c77a22'}
  };
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const hasAction=(p,op)=>p.history.includes(op)||p.form===op;
  function prepPiece(raw) {
    const p=raw||{}, id=String(p.id||''), def=defs[id];
    if(!def)return null;
    const history=Array.isArray(p.history)?p.history.filter(h=>Object.hasOwn(PREP,h)):[];
    let form=Object.hasOwn(PREP,p.form)?p.form:'whole';
    if((form==='mix'||form==='marinate'||form==='wash')&&history.length){
      form=history.filter(h=>PREP[h].shape!=='unchanged').at(-1)||'whole';
    }
    const shape=PREP[form].shape==='unchanged'?'whole':PREP[form].shape;
    return {id,kind:def.kind,color:def.color,raw:def.raw||null,form,shape,history,
      clean:!!p.washed||history.includes('wash'),mixed:history.includes('mix'),
      marinated:history.includes('marinate'),dirty:!!p.dirtyPrep};
  }
  function transition(raw,action,{group=false}={}) {
    const p=prepPiece(raw);
    if(!p||!Object.hasOwn(PREP,action))return raw;
    let result={...raw,history:[...new Set([...p.history,action])]};
    if(action==='wash')result.washed=true;
    else if(['crack','whisk'].includes(action)||(!group&&PREP[action].shape!=='unchanged'))result.form=action;
    return result;
  }
  function spriteFor(part,rule,layout,coated){
    const {id,form,shape,kind}=part;
    if(id==='egg'){
      if(layout==='custard'||layout==='batter')return null;
      if(rule.heat==='boiled'&&shape==='whole')return 'egg-boiled';
      if(rule.heat==='steamed'&&shape==='whole')return 'egg-boiled';
      if(rule.mix||['liquid','cracked'].includes(shape)&&rule.family==='wet')return 'egg-scrambled';
      return shape==='liquid'?'egg-omelette':'egg-cooked';
    }
    if(id==='rice')return 'rice-cooked';
    if(id==='pasta')return 'pasta-cooked';
    if(id==='chicken'||id==='fish'){
      if(coated)return id+'-crispy';
      if(['steamed','boiled','poached','braised'].includes(rule.heat))return id==='chicken'?'chicken-steamed':'fish-steamed';
      return rule.heat==='roasted'||rule.heat==='baked'?id+'-cooked':id+'-seared';
    }
    if(['tomato','carrot','onion','garlic'].includes(id)){
      if(form==='whole')return id;
      if(form==='crush'&&id==='garlic')return 'garlic-crush';
      return id+'-'+(['slice','mince'].includes(form)?form:'chop');
    }
    if(id==='herbs')return 'herbs';
    // Remaining ingredients use shape/color geometry, never raw food emojis.
    return null;
  }
  function dish(input) {
    const p=input||{}, rule=METHODS[p.method]||METHODS.fry, ingredients=p.ingredients||{}, grouped={};
    for(const raw of Array.isArray(p.prepDetails)?p.prepDetails:[]){
      const part=prepPiece(raw);if(part)(grouped[part.id]??=[]).push(part)
    }
    let portions=[];
    for(const [id,qty] of Object.entries(ingredients)){
      if(!defs[id]||!Number.isFinite(Number(qty))||Number(qty)<=0)continue;
      const count=clamp(Math.floor(Number(qty)),1,96), variants=grouped[id]||[];
      const buckets={};
      for(let n=0;n<count;n++){
        const v=variants[n]||prepPiece({id,form:'whole'});
        const key=v.form+'|'+Number(v.mixed)+'|'+Number(v.marinated);
        if(!buckets[key])buckets[key]={...v,quantity:0};
        buckets[key].quantity++;
      }
      portions.push(...Object.values(buckets));
    }
    const ids=new Set(portions.map(x=>x.id)), has=x=>ids.has(x), proteins=portions.filter(x=>x.kind==='protein');
    const solids=portions.filter(x=>['protein','veg','egg','grain'].includes(x.kind));
    const eggs=portions.filter(x=>x.id==='egg'), whipped=eggs.some(x=>['cracked','liquid'].includes(x.shape));
    const hasBinder=has('flour'),hasMilk=has('milk'),hasChoc=has('choco'),haveGrain=has('rice')||has('pasta');
    const dry=rule.family==='dry', roast=rule.layout==='roasted', baked=rule.layout==='baked';
    const mixed=rule.mix||portions.some(x=>x.mixed);
    const batter=hasBinder&&(hasMilk||eggs.length>0)&&!proteins.length&&!haveGrain;
    const custard=!hasBinder&&eggs.length>0&&whipped&&(hasMilk||rule.heat==='steamed')&&!proteins.length&&!haveGrain&&solids.every(x=>x.kind==='egg');
    const coating=hasBinder&&proteins.length>0&&dry;
    // Ingredients become sauce/binder/glaze. Don't emit their original container pictures.
    let layout=rule.layout,base=null;
    if(batter)layout=rule.heat==='steamed'?'steamed-cake':baked||roast?'baked-batter':rule.heat==='seared'?'pancake':rule.heat==='stirred'?'batter-curds':'dumpling';
    else if(custard&&rule.family==='wet')layout='custard';
    else if(custard&&baked)layout='baked-custard';
    else if(rule.heat==='boiled'&&!proteins.length&&solids.every(x=>x.kind==='grain'||x.kind==='egg'))layout='boiled';
    else if((rule.heat==='boiled'||rule.heat==='braised')&&solids.length>1)layout='broth';
    else if(rule.mix&&rule.family==='dry')layout='mixed';
    else if(coating)layout='coated';
    if(layout==='mixed'&&haveGrain){
      base=has('rice')?(has('egg')?'egg-rice':'rice-cooked'):'pasta-cooked';
    }
    const cream=hasMilk&&!batter&&!custard&&solids.length>0&&!(eggs.length&&solids.every(x=>x.kind==='egg'));
    const sauce=cream?'cream':has('soy')?'soy':has('tomato')&&has('pasta')?'tomato':rule.heat==='braised'?'braise':null;
    const treats=['steamed-cake','baked-batter','pancake','batter-curds','dumpling','custard','baked-custard'];
    let parts=portions.filter(x=>!['season','binder','liquid','melt'].includes(x.kind)&&!(x.kind==='aromatic'&&solids.length));
    if(treats.includes(layout))parts=parts.filter(x=>!['egg','grain'].includes(x.kind));
    if(base)parts=parts.filter(x=>!(base!=='pasta-cooked'&&x.id==='rice')&&!(base==='egg-rice'&&x.id==='egg')&&!(base==='pasta-cooked'&&x.id==='pasta'));
    // Cake and custard bind ingredients into a single solid. Other additions
    // are topping/sauce; sugar and oil cannot appear as their raw containers.
    if(!solids.length&&!batter){layout=hasMilk||hasChoc?'liquid':'crumbs';parts=parts.filter(x=>x.kind==='aromatic')}
    parts=parts.map(x=>{
      const coat=coating&&x.kind==='protein';
      let shape=x.shape, fragments=PREP[x.form]?.fragments||1;
      if(x.kind==='aromatic'){shape=shape==='whole'?'fine':shape;fragments=Math.max(7,fragments)}
      if(layout==='mixed'&&x.kind==='egg'){shape='curds';fragments=10}
      if(layout==='mixed'&&x.kind==='grain'){shape='grains';fragments=13}
      // A whole vegetable/protein remains a whole piece, not magically diced.
      const asset=spriteFor(x,rule,layout,coat);
      return {...x,shape,fragments,asset:asset?.trim()||null,coated:coat}
    });
    return {version:1,method:METHODS[p.method]?p.method:'fry',heat:rule.heat,layout,rule,base,parts,portions,coating,cream,sauce,mixed,hasChocolate:hasChoc,hasMilk,hasBinder,season:portions.filter(x=>x.kind==='season'||x.kind==='aromatic').map(x=>x.id),dirty:!!p.dirty,volume:solids.reduce((n,x)=>n+x.quantity,0)};
  }
  return Object.freeze({PREP,METHODS,defs,prepPiece,transition,dish});
});
