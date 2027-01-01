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
    marinate: { shape:'unchanged', fragments:0, size:1, effect:'marinated' },
    coat: {shape:'unchanged',fragments:0,size:1,effect:'coated'},
    shred:{shape:'strand',fragments:12,size:.24}
  });
  // Distinct, explicit thermal transformations for every existing cook action.
  const METHODS = Object.freeze({
    cold:      { family:'cold',layout:'cold-mix',heat:'cold',surface:'fresh',moisture:'dressing',mix:true },
    fry:       { family:'dry', layout:'seared',  heat:'seared',   surface:'golden', moisture:'oil',   mix:false },
    deepfry:   { family:'dry', layout:'deepfried',heat:'deepfried',surface:'crisp',  moisture:'oil',   mix:false },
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
    saffron:{kind:'aromatic',color:'#c77a22'},
    cookedRice:{kind:'grain',color:'#e9dfc7',raw:'rice-cooked',ready:true},
    water:{kind:'liquid',color:'#a8dcee'}, broth:{kind:'liquid',color:'#bb8740'},
    shrimp:{kind:'protein',color:'#f18c66'}, tofu:{kind:'protein',color:'#f3e6c8',ready:true},
    cabbage:{kind:'veg',color:'#8dbb56'}, ginger:{kind:'aromatic',color:'#e3b866'},
    scallion:{kind:'aromatic',color:'#61aa49'}, potato:{kind:'veg',color:'#e2b25e'},
    mushroom:{kind:'veg',color:'#b78f64'}, riceflour:{kind:'binder',color:'#ede4d3'},
    coconutmilk:{kind:'liquid',color:'#fff2d9'}, lemon:{kind:'acid',color:'#e5cc4f'},
    gelatin:{kind:'gel',color:'#e9d3a2'},
    rosemary:{kind:'aromatic',color:'#477e3e'},
    cheese:{kind:'dairy',color:'#e7b23e',ready:true},
    yeast:{kind:'season',color:'#ba8854'},
    bakingpowder:{kind:'season',color:'#eee5d6'},
    vanilla:{kind:'season',color:'#a87740'},
    cinnamon:{kind:'aromatic',color:'#a05c34'},
    cocoa:{kind:'melt',color:'#764426'},
    honey:{kind:'season',color:'#d89625'},
    vinegar:{kind:'acid',color:'#b9ac71'},
    cream:{kind:'liquid',color:'#fff1d1'},
    yogurt:{kind:'liquid',color:'#f7f1dc'},
    mozzarella:{kind:'dairy',color:'#f6e8ba',ready:true},
    bellpepper:{kind:'veg',color:'#e35b30'},
    spinach:{kind:'veg',color:'#478c37'},
    broccoli:{kind:'veg',color:'#39854c'},
    cucumber:{kind:'veg',color:'#64a34d'},
    apple:{kind:'veg',color:'#d84b42'},
    banana:{kind:'veg',color:'#e5c950'},
    strawberry:{kind:'veg',color:'#e34958'},
    oats:{kind:'grain',color:'#e4c993',ready:true},
    chickpeas:{kind:'protein',color:'#d9bb76',ready:true},
    corn:{kind:'veg',color:'#ecca48'},
    arugula:{kind:'veg',color:'#3d813f'},salad:{kind:'veg',color:'#93b85e'},miso:{kind:'season',color:'#aa7446'},bun:{kind:'grain',color:'#f3ebd2',ready:true},banhpho:{kind:'grain',color:'#f1e9d1',ready:true},peas:{kind:'veg',color:'#70aa46'}
  };
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const hasAction=(p,op)=>p.history.includes(op)||p.form===op;
  // A completed sink rinse clears the old pre-wash marker, including older saves.
  const isClean=p=>p?.washed===true||(Array.isArray(p?.history)&&p.history.includes('wash'));
  const needsRinse=id=>defs[id]?.kind==='veg'||['ginger','scallion','lemon','herbs','rosemary'].includes(id);
  function prepPiece(raw) {
    const p=raw||{}, id=String(p.id||''), def=defs[id];
    if(!def)return null;
    const history=Array.isArray(p.history)?p.history.filter(h=>Object.hasOwn(PREP,h)):[];
    let form=Object.hasOwn(PREP,p.form)?p.form:'whole';
    if(['mix','marinate','wash','coat'].includes(form)&&history.length){
      form=history.filter(h=>PREP[h].shape!=='unchanged').at(-1)||'whole';
    }
    const shape=PREP[form].shape==='unchanged'?'whole':PREP[form].shape;
    return {id,kind:def.kind,color:def.color,raw:def.raw||null,form,shape,history,
      clean:isClean(p),mixed:history.includes('mix'),
      marinated:history.includes('marinate'),coated:history.includes('coat'),mixBatch:p.mixBatch||null,cooked:!!p.cooked||!!def.ready,lastHeat:p.lastHeat||null,outcome:p.outcome||null,dirty:!!p.dirtyPrep&&!isClean(p)};
  }
  function transition(raw,action,{group=false}={}) {
    const p=prepPiece(raw);
    if(!p||!Object.hasOwn(PREP,action))return raw;
    let result={...raw,history:[...new Set([...p.history,action])]};
    if(action==='wash'){result.washed=true;delete result.dirtyPrep;}
    else if(['crack','whisk'].includes(action)||(!group&&PREP[action].shape!=='unchanged'))result.form=action;
    return result;
  }
  function spriteFor(part,rule,layout,coated){
    const {id,form,shape,kind}=part;
    if(id!=='fish'&&['raw','underdone'].includes(part.outcome)&&part.raw&&['protein','grain','egg'].includes(kind))return part.raw;
    if(id==='egg'){
      if(layout==='custard'||layout==='batter')return null;
      if(rule.heat==='boiled'&&shape==='whole')return 'egg-boiled';
      if(rule.heat==='steamed'&&shape==='whole')return 'egg-boiled';
      if(rule.mix||['liquid','cracked'].includes(shape)&&rule.family==='wet')return 'egg-scrambled';
      return shape==='liquid'?'egg-omelette':'egg-cooked';
    }
    if(id==='rice'||id==='cookedRice')return 'rice-cooked';
    if(id==='pasta')return 'pasta-cooked';
    if(id==='fish'){
      const whole=shape==='whole',wet=['steamed','boiled','poached','braised'].includes(rule.heat),roast=['roasted','baked','pastry'].includes(rule.heat);
      if(['raw','underdone'].includes(part.outcome))return whole?'fish':'fish-steak-raw';
      if(whole)return coated?'fish-whole-crispy':wet?'fish-whole-steamed':roast?'fish-whole-roasted':'fish-whole-fried';
      return wet?'fish-steak-steamed':roast?'fish-steak-roasted':'fish-steak-fried';
    }
    if(id==='chicken'){
      if(coated||rule.heat==='deepfried')return id+'-crispy';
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
        const key=[v.form,Number(v.mixed),Number(v.marinated),Number(v.coated),v.lastHeat,v.outcome,v.mixBatch].join('|');
        if(!buckets[key])buckets[key]={...v,quantity:0};
        buckets[key].quantity++;
      }
      portions.push(...Object.values(buckets));
    }
    const ids=new Set(portions.map(x=>x.id)), has=x=>ids.has(x), proteins=portions.filter(x=>x.kind==='protein');
    const solids=portions.filter(x=>['protein','veg','egg','grain','dairy'].includes(x.kind));
    const eggs=portions.filter(x=>x.id==='egg'), whipped=eggs.some(x=>['cracked','liquid'].includes(x.shape));
    const modern=Number(p.engineVersion)>=2, hasBinder=has('flour')||has('riceflour'),hasMilk=['milk','coconutmilk','cream','yogurt'].some(has),hasChoc=has('choco')||has('cocoa'),haveGrain=has('rice')||has('cookedRice')||has('pasta')||has('bun')||has('banhpho');
    const hasLiquid=portions.some(x=>x.kind==='liquid'), addedBroth=has('water')||has('broth')||hasMilk;
    const mixedBinder=portions.some(x=>x.kind==='binder'&&x.mixed),mixedLiquid=portions.some(x=>x.kind==='liquid'&&x.mixed),mixedEgg=eggs.some(x=>x.mixed&&x.form==='whisk');
    const mixedTogether=(a,b)=>portions.some(x=>a(x)&&x.mixBatch&&portions.some(y=>b(y)&&y.mixBatch===x.mixBatch));
    const binderAndLiquid=mixedTogether(x=>x.kind==='binder',x=>x.kind==='liquid'||x.id==='egg'&&x.form==='whisk');
    const actualBatter=!modern||binderAndLiquid;
    const yolkMix=!modern||whipped&&eggs.every(x=>x.form==='whisk');
    const sauceOnly=modern&&['boil','slow','stir'].includes(p.method)&&hasBinder&&hasMilk&&binderAndLiquid&&!solids.length;
    const wetSauce=modern&&addedBroth&&['boil','slow'].includes(p.method);
    const hasAcid=has('lemon')||has('tomato')||has('vinegar');
    const dry=rule.family==='dry', roast=rule.layout==='roasted', baked=rule.layout==='baked';
    const mixed=rule.mix||portions.some(x=>x.mixed);
    const gelled=has('gelatin')&&hasLiquid&&mixedTogether(x=>x.id==='gelatin',x=>x.kind==='liquid')&&rule.family==='wet';
    const batter=hasBinder&&(hasLiquid||eggs.length>0)&&actualBatter&&!proteins.length&&!haveGrain&&!sauceOnly;
    // A sliced onion in a properly mixed batter and oil is a ring, not a generic batter cake.
    const onionFrying=['fry','deepfry'].includes(p.method)&&has('flour')&&has('oil')&&batter;
    const ringOnions=portions.filter(x=>x.id==='onion'&&x.form==='slice');
    const fritterOnions=portions.filter(x=>x.id==='onion'&&['chop','mince','shred'].includes(x.form));
    const onionRings=onionFrying&&ringOnions.length>0, onionFritters=onionFrying&&!onionRings&&fritterOnions.length>0;
    const custard=!hasBinder&&eggs.length>0&&whipped&&yolkMix&&(hasMilk||rule.heat==='steamed')&&!proteins.length&&!haveGrain&&solids.every(x=>x.kind==='egg');
    const coating=hasBinder&&proteins.length>0&&dry&&(!modern||proteins.some(x=>x.coated));
    // Ingredients become sauce/binder/glaze. Don't emit their original container pictures.
    let layout=rule.layout,base=null;
    if(onionRings)layout='onion-rings';
    else if(onionFritters)layout='onion-fritters';
    else if(gelled)layout='gelatin';
    else if(sauceOnly)layout='sauce';
    else if(batter&&has('yeast')&&has('flour')&&(baked||roast))layout='bread';
    else if(batter)layout=rule.heat==='steamed'?'steamed-cake':baked||roast?'baked-batter':rule.heat==='seared'?'pancake':rule.heat==='stirred'?'batter-curds':'dumpling';
    else if(custard&&rule.family==='wet')layout='custard';
    else if(custard&&baked)layout='baked-custard';
    else if(has('miso')&&hasLiquid&&rule.family==='wet')layout='broth';
    else if(rule.heat==='boiled'&&!proteins.length&&solids.every(x=>x.kind==='grain'||x.kind==='egg'))layout='boiled';
    else if((rule.heat==='boiled'||rule.heat==='braised')&&(modern?wetSauce:solids.length>1))layout='broth';
    else if(rule.mix&&rule.family==='dry')layout='mixed';
    else if(coating)layout='coated';
    if(layout==='mixed'&&haveGrain){
      base=has('rice')||has('cookedRice')?(has('egg')?'egg-rice':'rice-cooked'):has('pasta')?'pasta-cooked':null;
    }
    const cream=hasMilk&&!batter&&!custard&&(sauceOnly||solids.length>0&&!(eggs.length&&solids.every(x=>x.kind==='egg')))&&(!modern||sauceOnly||mixedLiquid||wetSauce);
    const sauce=cream?'cream':has('soy')?'soy':has('tomato')&&has('pasta')?'tomato':rule.heat==='braised'?'braise':null;
    const treats=['onion-rings','onion-fritters','bread','gelatin','steamed-cake','baked-batter','pancake','batter-curds','dumpling','custard','baked-custard'];
    let parts=portions.filter(x=>!['season','binder','liquid','melt','gel'].includes(x.kind)&&!(x.kind==='aromatic'&&solids.length));
    if(treats.includes(layout))parts=parts.filter(x=>!['egg','grain'].includes(x.kind));
    if(layout==='onion-rings')parts=parts.filter(x=>!(x.id==='onion'&&x.form==='slice'));
    if(layout==='onion-fritters')parts=parts.filter(x=>!(x.id==='onion'&&['chop','mince','shred'].includes(x.form)));
    if(base)parts=parts.filter(x=>!(base!=='pasta-cooked'&&['rice','cookedRice'].includes(x.id))&&!(base==='egg-rice'&&x.id==='egg')&&!(base==='pasta-cooked'&&x.id==='pasta'));
    // Cake and custard bind ingredients into a single solid. Other additions
    // are topping/sauce; sugar and oil cannot appear as their raw containers.
    if(!solids.length&&!batter&&!sauceOnly&&!gelled){layout=hasLiquid||hasChoc?'liquid':'crumbs';parts=parts.filter(x=>x.kind==='aromatic');if(hasLiquid&&!hasBinder&&!has('broth')&&portions.every(x=>['milk','coconutmilk','water','choco','sugar','lemon','salt'].includes(x.id))&&!(hasMilk&&hasAcid)&&!['bake','pastry','roast','fishroast','porkroast','beefroast'].includes(p.method))layout='drink';else if((has('broth')||has('miso')&&hasLiquid&&rule.family==='wet')&&!hasBinder)layout='broth'}
    if(rule.family==='cold')layout=solids.length?'cold-mix':hasLiquid?'drink':'cold-mix';
    parts=parts.map(x=>{
      const coat=coating&&x.kind==='protein'&&(!modern||x.coated);
      let shape=x.shape, fragments=PREP[x.form]?.fragments||1;
      if(x.kind==='aromatic'){shape=shape==='whole'?'fine':shape;fragments=Math.max(7,fragments)}
      if(layout==='mixed'&&x.kind==='egg'){shape='curds';fragments=10}
      if(layout==='mixed'&&x.kind==='grain'){shape=['bun','banhpho'].includes(x.id)?'strand':'grains';fragments=13}
      // A whole vegetable/protein remains a whole piece, not magically diced.
      const visualRule=modern&&x.lastHeat?{...rule,heat:x.lastHeat}:rule;
      const asset=spriteFor(x,visualRule,layout,coat);
      return {...x,shape,fragments,asset:asset?.trim()||null,coated:coat}
    });
    return {version:modern?2:1,outcome:p.outcome||null,curdled:modern&&hasMilk&&hasAcid&&dry,method:METHODS[p.method]?p.method:'fry',heat:rule.heat,layout,rule,base,parts,portions,coating,cream,sauce,mixed,hasChocolate:hasChoc,hasMilk,hasBinder,season:portions.filter(x=>x.kind==='season'||x.kind==='aromatic').map(x=>x.id),dirty:!!p.dirty,volume:solids.reduce((n,x)=>n+x.quantity,0)};
  }
  // Game-only simulation: no numeric result is a real food-safety determination.
  const SETTINGS=Object.freeze({heat:{low:.72,medium:1,high:1.38},time:{short:.55,normal:1,long:1.65}});
  const pairHints=[
    [['chicken','ginger'], 'Ginger and chicken: fragrant savoury pairing.'],
    [['egg','tomato'], 'Tomato and egg: bright acidity balances richness.'],
    [['fish','milk'], 'Fish and milk can form a creamy chowder or sauce.'],
    [['shrimp','garlic'], 'Garlic brings out shrimp’s savoury flavour.'],
    [['milk','lemon'], 'Acid and milk may separate or curdle when heated.'],
    [['coconutmilk','lemon'], 'Add acid late for a smoother coconut sauce.'],
    [['rice','soy'], 'Soy adds salt and colour to rice; use a little.'],
    [['cookedRice','soy'], 'Soy adds salt and colour to rice; use a little.'],
    [['tofu','tomato'], 'Tomato adds tang to mild tofu.'],
    [['flour','milk'], 'Mixing flour and milk can thicken a sauce.'],
    [['ginger','scallion'], 'Ginger and scallion add fresh aromatics.'],
    [['flour','yeast'], 'Mix yeast with the bread dough before baking.'],
    [['cheese','rosemary'], 'Cheese and rosemary add a savoury finish.'],
    [['gelatin','water'], 'Gelatin dissolves in liquid and sets as it cools.'],
    [['cream','vanilla'], 'Vanilla adds fragrance to cream.'],
    [['miso','water'], 'Miso and water make a savoury broth.'],
    [['banhpho','broth'], 'Flat rice noodles fit a broth.'],
    [['bun','peas'], 'Rice vermicelli and peas make a colourful combination.'],
    [['onion','flour'], 'Slice the onion for rings, or chop it for savoury fritters.']
  ];
  // Game-only cold assembly: do not grant cooked status to raw food.
  function coldStage(input){
    const settings={heat:'none',time:'none'},issues=[],output=[],hints=[],warnings=[];
    let dirty=!!input.dirty,unsafe=!!input.unsafe,underdone=false;
    const issue=(id,code,action,message)=>{const prior=issues.find(x=>x.id===id&&x.code===code);if(prior)prior.count++;else issues.push({id,code,action,message,count:1});warnings.push(message)};
    const rawParts=Array.isArray(input.prepDetails)?input.prepDetails:[];
    for(const raw of rawParts){
      const p=prepPiece(raw);if(!p){unsafe=true;issue(raw?.id||'food','cold-unknown','prep','Unrecognized ingredient.');continue;}
      const rawNeedsHeat=(['protein','egg','binder','gel'].includes(p.kind)||['rice','pasta','potato','mushroom','yeast','bakingpowder'].includes(p.id))&&!p.cooked;
      if(rawNeedsHeat||['raw','underdone'].includes(p.outcome)){unsafe=true;underdone=true;issue(p.id,'cold-needs-cooking','heat','Cook this ingredient first, then add it to your cold dish.');}
      if(p.dirty||needsRinse(p.id)&&!p.clean){dirty=true;issue(p.id,'unwashed','hygiene','Rinse this fresh ingredient before serving.');}
      const next=transition(raw,'mix',{group:true});next.mixBatch=input.batchId||raw.mixBatch||'cold-serve';next.cooked=p.cooked;next.outcome=rawNeedsHeat?'raw':p.outcome|| (p.cooked?'ready':'fresh');next.lastHeat=p.lastHeat||'cold';
      if(p.clean){next.washed=true;delete next.dirtyPrep;}output.push(next);
    }
    const ids=new Set(output.map(p=>p.id));for(const [pair,hint] of pairHints)if(pair.every(id=>ids.has(id)))hints.push(hint);
    return {settings,prepDetails:output,dirty,unsafe,underdone,burnt:false,overcooked:false,outcome:dirty?'dirty':unsafe?'underdone':'ready',warnings:[...new Set(warnings)],issues,hints};
  }
  function stage(input) {
    if(input.method==='cold')return coldStage(input);
    const rule=METHODS[input.method]||METHODS.fry;
    const settings={heat:SETTINGS.heat[input.settings?.heat]?input.settings.heat:'medium',time:SETTINGS.time[input.settings?.time]?input.settings.time:'normal'};
    const power=SETTINGS.heat[settings.heat]*SETTINGS.time[settings.time];
    const inputParts=(input.prepDetails||[]).filter(p=>defs[p.id]);
    const output=[], warnings=[], hints=[], issues=[];
    const issue=(id,code,action,message)=>{const prior=issues.find(i=>i.id===id&&i.code===code);if(prior)prior.count++;else issues.push({id,code,action,message,count:1});warnings.push(message)};
    const ids=new Set(inputParts.map(p=>p.id));
    const bound=p=>p.history?.includes('coat')&&p.mixBatch&&inputParts.some(q=>q.mixBatch===p.mixBatch&&defs[q.id].kind==='protein')||p.history?.includes('mix')&&p.mixBatch&&inputParts.some(q=>q.mixBatch===p.mixBatch&&(defs[q.id].kind==='liquid'||q.id==='egg'&&['crack','whisk'].includes(q.form)));
    const wet=['boil','steam','slow','sous'].includes(input.method);
    let dirty=!!input.dirty, unsafe=false, burnt=false, underdone=false;
    if(input.method==='deepfry'){
      if(!ids.has('oil')){unsafe=true;issue('oil','deepfry-oil','prep','Deep Fry needs oil in the game. Add oil to the batch before starting.');}
      if(!inputParts.some(p=>['protein','egg','veg','grain','binder','dairy'].includes(defs[p.id].kind))){unsafe=true;issue(inputParts[0]?.id||'oil','deepfry-solid','method','Select a solid food for Deep Fry, not a liquid by itself.');}
    }
    for(const raw of inputParts){
      const p=prepPiece(raw), def=defs[p.id];let status='cooked',cooked=p.cooked;
      const isRawGrain=['rice','pasta'].includes(p.id)&&!p.cooked;
      const needsHeat=(p.kind==='protein'&&!def.ready||p.kind==='egg'||p.kind==='binder'||p.kind==='gel'||p.id==='potato'||isRawGrain)&&!p.cooked;
      const large=p.shape==='whole'&&p.kind==='protein'&&!def.ready, small=['fine','paste','strand'].includes(p.shape);
      const minimum=large&&['stir','fry','deepfry'].includes(input.method)?1:small?.45:.75;
      const priorHeat=!p.cooked&&raw.outcome==='underdone'?Math.max(0,Math.min(.99,Number(raw.heatProgress)||0)):0;let heatProgress=priorHeat;
      const max=def.kind==='veg'&&small?1.65:wet?2.3:input.method==='deepfry'?1.72:1.85;
      if(['protein','egg','grain','veg','binder','gel','dairy'].includes(p.kind)){
        if(isRawGrain&&!['boil','steam','slow'].includes(input.method)){status='raw';issue(p.id,'grain-method','method',p.id==='rice'?'Raw rice: boil or steam first, then stir-fry.':'Raw pasta: boil first, then add to your next step.')}
        else if(p.id==='egg'&&p.form==='whole'&&!p.cooked&&!['boil','steam'].includes(input.method)){status='raw';issue(p.id,'egg-shell','prep','Egg in shell: crack it in Prep, or boil/steam it whole.')}
        else if(p.kind==='gel'&&!p.cooked&&(!bound(raw)||!wet)){status='raw';issue(p.id,!bound(raw)?'gel-mix':'gel-method',!bound(raw)?'prep':'method',!bound(raw)?'Gelatin: mix with water or another liquid first.':'Gelatin: use gentle wet heat, then set aside to cool.')}
        else if(p.kind==='binder'&&!p.cooked&&!bound(raw)){status='raw';issue(p.id,'unbound-flour','prep',(p.id==='riceflour'?'Rice flour':'Flour')+': mix with liquid or cracked egg, or coat a protein using the mixing bowl.')}
        else if(needsHeat&&priorHeat+power/minimum<1-1e-9){status='underdone';heatProgress=priorHeat+power/minimum;issue(p.id,'low-heat','heat','Needs more heat or time; cook further at medium heat / normal time.')}
        else if(power>max){status=wet?'overdone':'burnt';cooked=true;burnt=burnt||status==='burnt';issue(p.id,wet?'overdone':'scorched','quality',wet?'Texture is very soft; use a shorter time next time.':'Scorched; use lower heat or shorter time next time.')}
        else {cooked=true;status=wet?'tender':'cooked'}
        if(cooked)heatProgress=1;
      }
      if(['raw','underdone'].includes(status)){underdone=true;if(needsHeat)unsafe=true}
      if(p.dirty)dirty=true;
      if(needsRinse(p.id)&&!p.clean){dirty=true;issue(p.id,'unwashed','hygiene','Rinse this ingredient before cooking.');}
      const next={...raw,cooked,heatProgress,lastHeat:rule.heat,outcome:status};if(p.clean){next.washed=true;delete next.dirtyPrep;}output.push(next);
    }
    for(const [pair,hint] of pairHints)if(pair.every(id=>ids.has(id)))hints.push(hint);
    if(input.method==='slow'&&!['water','broth','milk','coconutmilk','tomato'].some(id=>ids.has(id)))hints.push('A little liquid will keep a slow-cooked dish moist.');
    const overcooked=issues.some(i=>i.action==='quality');
    return {settings,prepDetails:output,dirty,unsafe,underdone,burnt,overcooked,outcome:dirty?'dirty':unsafe?'underdone':burnt?'burnt':overcooked?'overcooked':'ready',warnings:[...new Set(warnings)],issues,hints};
  }
  function combine(components){
    const list=components.filter(Boolean),ingredients={},prepDetails=[],stages=[];
    for(const c of list){for(const [id,n] of Object.entries(c.ingredients||{}))ingredients[id]=(ingredients[id]||0)+n;prepDetails.push(...(c.prepDetails||[]));stages.push(...(c.stages||[]))}
    return {engineVersion:2,components:list,ingredients,prepDetails,stages,method:list.at(-1)?.method||'fry',
      dirty:list.some(c=>c.dirty),unsafe:list.some(c=>c.unsafe),underdone:list.some(c=>c.underdone),burnt:list.some(c=>c.burnt),overcooked:list.some(c=>c.overcooked||c.issues?.some(i=>i.action==='quality')),
      outcome:list.some(c=>c.dirty)?'dirty':list.some(c=>c.unsafe)?'underdone':list.some(c=>c.burnt)?'burnt':list.some(c=>c.overcooked||c.issues?.some(i=>i.action==='quality'))?'overcooked':'ready',
      warnings:[...new Set(list.flatMap(c=>c.warnings||[]))],issues:list.flatMap(c=>c.issues||[]),hints:[...new Set(list.flatMap(c=>c.hints||[]))]};
  }
  function cutActions(p) {
    if(!p||p.dirty||p.unsafe||p.eaten||p.discarded||['raw','underdone','dirty'].includes(p.outcome))return [];
    const m=dish(p);
    if(['drink','liquid','sauce','broth','stewed','crumbs','mixed','cold-mix'].includes(m.layout))return [];
    if(!['bread','gelatin','baked-batter','steamed-cake','pancake','custard','baked-custard','dumpling'].includes(m.layout)&&!m.parts.some(q=>['protein','egg','veg','dairy'].includes(q.kind)))return [];
    return ['slice','chop',...(m.parts.some(q=>q.kind==='protein'||q.kind==='dairy')?['shred']:[])];
  }
  function canCutCooked(p){return cutActions(p).length>0;}
  function cutCooked(p,action){
    if(!cutActions(p).includes(action)||p.postPrep?.at(-1)===action)return p;
    const history=[...(p.postPrep||[]),action],stages=(p.stages||[]).map(s=>({...s,afterPrep:[...(s.afterPrep||[])]}));
    if(stages.length)stages.at(-1).afterPrep.push({action,name:p.name||'food'});
    return {...p,postPrep:history,stages};
  }
  return Object.freeze({PREP,METHODS,defs,prepPiece,transition,dish,stage,combine,SETTINGS,pairHints,cutActions,canCutCooked,cutCooked,isClean,needsRinse});
});
