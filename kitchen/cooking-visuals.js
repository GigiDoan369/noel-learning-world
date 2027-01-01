/* Local visual compositor for cooking-engine.js.
 * All geometry depends only on actual ingredient state, quantities and method.
 * Existing approved transparent artwork is reused; custom combinations use
 * deterministic cut-out textures and vector food material, never raw packaging.
 */
(function(root){
 'use strict';
 const E=root.NLWKitchenCook;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function img(asset,label=''){return '<img class="food-img" src="food-'+esc(asset)+'.webp" alt="'+esc(label)+'" draggable="false">'}
 function pos(x,y,w,h=w,rot=0){return 'left:'+x.toFixed(2)+'%;top:'+y.toFixed(2)+'%;width:'+w.toFixed(2)+'%;height:'+h.toFixed(2)+'%;transform:translate(-50%,-50%) rotate('+rot.toFixed(1)+'deg)'}
 function spiral(n,total,rx=30,ry=27){const radius=Math.sqrt((n+.55)/Math.max(1,total)),a=n*2.399963;return [50+Math.cos(a)*radius*rx,51+Math.sin(a)*radius*ry]}
 // Ingredient material for premium ingredients or otherwise unavailable cutout.
 function material(p,heat,part=false){
   let color=p.color||'#c5a479';
   if(p.coated)color='#c68a35';
   const outline=heat==='roasted'||heat==='baked'?'#885025':heat==='steamed'||heat==='poached'||heat==='boiled'?'#a89777':'#97613e';
   const glow=heat==='steamed'||heat==='poached'||heat==='boiled'?'#fff0d2':'#ffbd77';
   let sh='';
   if(p.id==='shrimp')sh='<path d="M75 19Q45 -1 19 24Q-3 47 24 72Q55 94 80 55L63 42Q43 70 29 49Q20 31 43 25Q56 19 66 34Z" fill="'+color+'" stroke="#a9563b" stroke-width="3"/><path d="M22 23L33 36M16 37L31 43M18 55L34 52M33 70L45 59M50 75L58 62" stroke="#ffcf99" stroke-width="5" fill="none"/><path d="M72 19L93 9L90 32L67 34" fill="#ef8a68" stroke="#a9563b" stroke-width="2"/>';
   else if(p.id==='tofu')sh='<path d="M12 27L67 13L89 35L37 52Z" fill="#fff6de" stroke="#c9b58c" stroke-width="2"/><path d="M12 27V66L37 84V52Z" fill="#e8d2a4"/><path d="M37 52L89 35V70L37 84Z" fill="'+(heat==='raw'?'#f4e7ca':'#dbc48e')+'" stroke="#c9b58c" stroke-width="2"/>';
   else if(p.id==='cabbage')sh='<circle cx="50" cy="45" r="39" fill="#729b40" stroke="#50792f" stroke-width="3"/><path d="M18 41Q30 5 51 22Q76 8 83 42Q90 69 54 78Q20 72 18 41Z" fill="#aacc73"/><path d="M49 76Q52 48 29 24M49 73Q78 56 75 24M49 67Q33 53 14 45M52 47Q65 43 79 48" fill="none" stroke="#d9ebac" stroke-width="3"/>';
   else if(p.id==='ginger')sh='<path d="M17 36L9 19Q20 6 31 19L42 37L48 12Q62 3 70 15L64 39L81 30Q96 38 84 49L65 60L70 74Q55 88 46 71L36 58L21 66Q8 60 17 36Z" fill="'+color+'" stroke="#946830" stroke-width="3"/><path d="M20 28L37 40M53 25L62 29M36 54L54 64M68 44L79 40" fill="none" stroke="#f9daa0" stroke-width="4"/>';
   else if(p.id==='scallion')sh='<path d="M20 78Q19 38 79 5M32 79Q38 44 91 26M24 81Q8 39 51 4" fill="none" stroke="#3f7e29" stroke-width="13" stroke-linecap="round"/><path d="M20 78Q22 51 34 42M32 79Q39 56 52 46M24 81Q17 56 23 42" fill="none" stroke="#cce1a5" stroke-width="10" stroke-linecap="round"/>';
   else if(p.id==='potato')sh='<path d="M14 29Q35 4 66 15Q95 18 90 51Q94 82 52 78Q13 77 14 29" fill="'+color+'" stroke="#a17a38" stroke-width="3"/><path d="M24 29Q45 13 61 22" stroke="#f9db9a" stroke-width="6" fill="none" opacity=".65"/>';
   else if(p.id==='mushroom')sh='<path d="M43 42L37 77Q48 86 64 76L59 41Z" fill="#e6d5b5" stroke="#98724f" stroke-width="2"/><path d="M8 47Q8 7 50 7Q91 9 92 47Q64 60 8 47Z" fill="#b58b60" stroke="#785234" stroke-width="3"/><path d="M18 32Q36 14 55 18" stroke="#e5c298" stroke-width="5" fill="none"/>';
   else if(p.id==='lemon')sh='<ellipse cx="50" cy="45" rx="40" ry="27" fill="#e7c43b" stroke="#b9a13b" stroke-width="3"/><ellipse cx="50" cy="43" rx="31" ry="20" fill="#fff49c"/><path d="M50 22V64M19 43H81M28 28L71 57M28 57L71 28" stroke="#fffbe0" stroke-width="2"/>';
   else if(['water','broth','coconutmilk'].includes(p.id))sh='<ellipse cx="50" cy="49" rx="38" ry="30" fill="#e9e1ca" stroke="#987b4c" stroke-width="3"/><ellipse cx="50" cy="43" rx="32" ry="23" fill="'+color+'" stroke="#f7ead1" stroke-width="2"/><path d="M26 38Q43 27 69 34" fill="none" stroke="#fff" opacity=".65" stroke-width="3"/>';
   else if(p.id==='riceflour')sh='<path d="M13 62Q28 25 50 20Q73 22 87 62Q52 78 13 62" fill="#f1e4c8" stroke="#cebb96" stroke-width="2"/>';
   else if(p.id==='salmon')sh='<path d="M15 27 Q38 8 83 21 L87 50 Q66 78 18 66 Q7 48 15 27Z" fill="'+color+'" stroke="'+outline+'" stroke-width="2"/><path d="M24 30 Q29 55 25 63 M42 24 Q47 48 43 68 M60 22 Q69 45 62 61" fill="none" stroke="#ffe0b0" stroke-width="3" opacity=".8"/>';
   else if(p.id==='lobster')sh='<path d="M19 54 Q10 8 49 12 Q86 10 80 50 Q75 78 52 75 Q29 76 19 54Z" fill="'+color+'" stroke="#8b3c21" stroke-width="3"/><path d="M22 28 Q49 45 77 27 M20 43 Q49 60 80 40 M25 58 Q49 73 74 55" fill="none" stroke="#f1a16d" stroke-width="5"/>';
   else if(p.id==='abalone')sh='<ellipse cx="50" cy="45" rx="39" ry="31" fill="#94784e" stroke="#644c37" stroke-width="3"/><ellipse cx="49" cy="43" rx="32" ry="24" fill="'+color+'"/><ellipse cx="46" cy="35" rx="23" ry="13" fill="#f9dfab" opacity=".58"/>';
   else if(p.id==='truffle')sh='<path d="M15 32 Q21 10 47 12 Q65 5 82 24 Q95 46 76 65 Q59 78 35 69 Q12 68 15 32Z" fill="'+color+'" stroke="#503c2b" stroke-width="2"/><path d="M25 30L47 46 69 22M47 46L66 60M47 46L31 60" stroke="#e7cb95" opacity=".6" stroke-width="2" fill="none"/>';
   else if(p.id==='cheese'||p.id==='mozzarella')sh='<path d="M13 64L23 30L83 16L91 58L46 81Z" fill="'+color+'" stroke="#a0803d" stroke-width="3"/><path d="M23 30L46 48L91 58L83 16Z" fill="#fff1bc" stroke="#be9b50" stroke-width="2"/>'+([[46,58,5],[70,39,4],[33,40,3],[63,67,4]].map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+a[2]+'" fill="#ae8b42" opacity=".45"/>').join(''));
   else if(p.id==='rosemary')sh='<path d="M15 80Q42 44 79 8M27 63L12 33M35 53L64 56M45 43L27 17M54 32L82 42M65 22L65 5" stroke="#5b854a" stroke-width="4" fill="none" stroke-linecap="round"/>'+Array.from({length:12},(_,i)=>'<path d="M'+(18+i*5)+' '+(75-i*5)+'l-12 -12m12 12l13 4" stroke="#3d773d" stroke-width="4" stroke-linecap="round" fill="none"/>').join('');
   else if(p.id==='cinnamon')sh='<path d="M20 75L62 13Q70 6 81 15L39 79Q27 86 20 75M39 77L81 23Q91 23 90 36L54 81Z" fill="'+color+'" stroke="#774528" stroke-width="3"/><ellipse cx="70" cy="16" rx="10" ry="7" fill="#d49a64" stroke="#754325" stroke-width="2"/><path d="M66 16q4 -5 8 0q-3 4 -5 0" fill="none" stroke="#754325" stroke-width="2"/>';
   else if(p.id==='bellpepper')sh='<path d="M49 20Q22 7 14 40Q10 81 35 83Q50 91 58 81Q82 88 88 49Q91 14 58 20Z" fill="'+color+'" stroke="#9f3928" stroke-width="3"/><path d="M51 24Q46 9 56 4L64 7Q56 15 57 25" fill="#43803b"/><path d="M32 28Q16 47 34 70M62 29Q78 46 64 74" fill="none" stroke="#ffb678" stroke-width="4" opacity=".6"/>';
   else if(p.id==='arugula')sh='<path d="M50 80Q47 57 50 15L49 6L43 17L30 13L36 30L18 26L30 43L12 44L29 57L24 65L49 73L51 86Z" fill="'+color+'" stroke="#2a6030" stroke-width="2"/><path d="M51 15L61 5L66 18L78 16L73 32L89 27L80 43L93 43L78 57L83 65L55 75L52 86" fill="#52964a" stroke="#2a6030" stroke-width="2"/><path d="M51 83V13M50 42L29 31M52 52L78 43M50 63L28 56" stroke="#bdd48a" stroke-width="2" fill="none"/>';
   else if(p.id==='salad')sh='<path d="M50 84Q13 83 10 53Q3 41 20 33Q11 13 33 14Q45 -1 58 12Q81 5 84 25Q99 39 88 55Q90 78 50 84Z" fill="'+color+'" stroke="#56823e" stroke-width="3"/><path d="M51 79Q22 58 25 27Q40 17 50 32Q62 17 78 28Q82 59 51 79Z" fill="#c6dca1"/><path d="M51 79V31M51 64L26 45M51 61L72 43" fill="none" stroke="#658e48" stroke-width="3"/>';
   else if(p.id==='peas')sh='<path d="M12 59Q22 23 76 14Q92 13 89 31Q77 64 30 78Q16 80 12 59Z" fill="#528c3a" stroke="#3e672e" stroke-width="3"/>'+[[25,60],[39,50],[53,42],[67,33],[82,22]].map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="9" fill="'+color+'" stroke="#3e672e" stroke-width="2"/><circle cx="'+(a[0]-2)+'" cy="'+(a[1]-3)+'" r="2.5" fill="#c6e39a"/>').join('');
   else if(p.id==='miso')sh='<path d="M12 61Q21 39 34 35Q37 16 59 27Q69 24 78 42Q89 49 86 63Q64 83 30 76Z" fill="'+color+'" stroke="#855632" stroke-width="3"/><path d="M28 55Q40 45 53 51Q69 49 74 58M40 36Q48 31 62 37" stroke="#edc38b" stroke-width="4" opacity=".7" fill="none" stroke-linecap="round"/>';
   else if(p.id==='bun'||p.id==='banhpho'){const wide=p.id==='banhpho';sh='<ellipse cx="50" cy="72" rx="43" ry="10" fill="#42331e" opacity=".13"/>'+Array.from({length:wide?9:15},(_,i)=>{let y=21+i*(wide?5.2:3.4);return '<path d="M12 '+y+'Q24 '+(y-17)+' 43 '+y+'T71 '+y+'Q87 '+(y+12)+' 89 '+(y-2)+'" fill="none" stroke="#ae9e72" stroke-width="'+(wide?9:3.2)+'" stroke-linecap="round"/><path d="M12 '+(y-1)+'Q24 '+(y-18)+' 43 '+(y-1)+'T71 '+(y-1)+'Q87 '+(y+11)+' 89 '+(y-3)+'" fill="none" stroke="'+color+'" stroke-width="'+(wide?6.8:2.2)+'" stroke-linecap="round"/>'}).join('')}
   else if(p.id==='spinach')sh='<path d="M49 80Q8 58 18 18Q47 10 51 45Q67 9 88 19Q99 52 54 72L53 86Z" fill="'+color+'" stroke="#2d6331" stroke-width="3"/><path d="M51 78L36 29M52 76L77 30M40 49L22 40M62 52L86 44" stroke="#aac784" stroke-width="3" fill="none"/>';
   else if(p.id==='broccoli')sh='<path d="M40 44L33 80Q52 88 65 78L60 45Z" fill="#86ac61" stroke="#4f7237" stroke-width="3"/>'+[[24,37,18],[43,25,23],[67,33,22],[78,48,15],[43,46,19]].map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+a[2]+'" fill="'+color+'" stroke="#2d673c" stroke-width="2"/>').join('');
   else if(p.id==='cucumber')sh='<path d="M16 57Q25 22 74 12Q91 12 93 27Q90 53 43 75Q17 85 16 57Z" fill="'+color+'" stroke="#326332" stroke-width="3"/><path d="M25 58Q36 34 82 22M34 68Q56 54 81 33" stroke="#cce6a1" stroke-width="4" fill="none" opacity=".6"/>';
   else if(p.id==='apple')sh='<path d="M50 25Q24 7 14 32Q1 61 29 80Q44 91 51 80Q63 91 77 75Q99 48 83 28Q71 10 50 25Z" fill="'+color+'" stroke="#952e2d" stroke-width="3"/><path d="M50 25L56 8" stroke="#704326" stroke-width="5"/><path d="M54 13Q72 -1 84 10Q71 26 54 13Z" fill="#5c8e3d"/>';
   else if(p.id==='banana')sh='<path d="M11 22Q18 78 70 79Q88 79 94 64L88 56Q43 73 25 15L17 9Z" fill="'+color+'" stroke="#b19a36" stroke-width="3"/><path d="M20 31Q44 84 86 66" fill="none" stroke="#fff1a2" stroke-width="5"/>';
   else if(p.id==='strawberry')sh='<path d="M16 30Q20 12 49 18Q78 11 86 31Q88 52 54 81Q25 64 16 30Z" fill="'+color+'" stroke="#ad3845" stroke-width="3"/><path d="M49 21L22 9L40 8L50 1L61 10L80 8L63 25" fill="#57923f"/>'+[[30,36],[49,32],[68,35],[40,49],[60,50],[50,65]].map(a=>'<ellipse cx="'+a[0]+'" cy="'+a[1]+'" rx="2" ry="3" fill="#f9e1a2"/>').join('');
   else if(p.id==='corn')sh='<path d="M22 59Q23 11 69 9Q88 12 79 43Q69 70 36 79Z" fill="'+color+'" stroke="#b89834" stroke-width="3"/>'+Array.from({length:15},(_,i)=>'<ellipse cx="'+(39+i%3*13)+'" cy="'+(22+Math.floor(i/3)*9)+'" rx="6" ry="4" fill="#f6d85e" stroke="#c7a13b" stroke-width="1"/>').join('')+'<path d="M18 35Q22 64 47 80Q24 88 18 35M78 43Q67 69 47 80Q85 73 78 43" fill="#61964a"/>';
   else if(['oats','chickpeas'].includes(p.id))sh=Array.from({length:12},(_,i)=>{const xy=spiral(i,12,31,24);return '<ellipse cx="'+xy[0]+'" cy="'+xy[1]+'" rx="'+(p.id==='oats'?10:8)+'" ry="'+(p.id==='oats'?4:7)+'" fill="'+color+'" stroke="#ad8c58" stroke-width="2" transform="rotate('+i*32+' '+xy[0]+' '+xy[1]+')"/>'}).join('');
   else if(['cream','yogurt','vanilla','honey','vinegar'].includes(p.id))sh='<ellipse cx="50" cy="51" rx="39" ry="31" fill="#ece4cf" stroke="#88704c" stroke-width="3"/><ellipse cx="50" cy="44" rx="32" ry="23" fill="'+color+'" stroke="#fff1cb" stroke-width="2"/><path d="M28 42Q41 28 67 36" stroke="#fff3c9" stroke-width="4" fill="none" opacity=".65"/>';
   else if(['gelatin','yeast','bakingpowder','cocoa'].includes(p.id))sh='<ellipse cx="50" cy="63" rx="39" ry="14" fill="#aa8c64" opacity=".5"/><path d="M13 62Q28 36 44 27Q62 20 87 62Q52 78 13 62Z" fill="'+color+'" stroke="#a58b67" stroke-width="2"/><path d="M25 57Q41 36 55 35" stroke="#fff1d3" stroke-width="3" fill="none" opacity=".5"/>';
   else if(p.kind==='protein')sh='<path d="M14 35 Q8 13 37 14 Q62 4 88 31 Q86 51 65 69 Q41 74 19 63 Q9 51 14 35Z" fill="'+color+'" stroke="'+outline+'" stroke-width="3"/><path d="M21 27 Q45 13 73 29 M22 54 Q41 65 65 55" stroke="'+glow+'" stroke-width="4" opacity=".5" fill="none"/>';
   else sh='<ellipse cx="50" cy="45" rx="35" ry="25" fill="'+color+'" stroke="'+outline+'" stroke-width="2"/>';
   // Small deterministic texture highlights; no generic emoji or packaging.
   for(let i=0;i<17;i++){const a=i*2.399963,r=Math.sqrt((i+.5)/17),x=50+Math.cos(a)*r*28,y=44+Math.sin(a)*r*21;sh+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="1.8" ry="1.2" fill="'+(i%3?glow:outline)+'" opacity=".27"/>'}
   return '<svg class="cook-material" viewBox="0 0 100 90" aria-hidden="true">'+sh+'</svg>';
 }
 function partTexture(p,heat){return p.asset?img(p.asset,p.id):material(p,heat)}
 function shapeClass(p){return ['cube','slice','fine','paste','curds','grains','strand'].includes(p.shape)?p.shape:'whole'}
 function morsel(p,heat,x,y,w,rot,fragment){
   return '<span class="cook-layer '+(fragment?'cook-fragment shape-'+shapeClass(p):'cook-intact')+(p.coated?' is-coated':'')+(p.marinated?' is-marinated':'')+(p.outcome==='burnt'?' cook-charred':p.outcome==='raw'||p.outcome==='underdone'?' cook-underdone':p.outcome==='overdone'?' cook-overdone':'')+'" data-ingredient="'+esc(p.id)+'" style="'+pos(x,y,w,w,rot)+'">'+partTexture(p,heat)+'</span>';
 }
 function prepCluster(p,heat,x,y,w,rot){
   const cut=shapeClass(p)!=='whole', direct=['tomato','carrot','onion','garlic'].includes(p.id)&&p.shape!=='strand';
   if(p.id==='fish'&&p.shape==='slice'){
     let h='<span class="cook-layer cook-cut-cluster fish-steak-cluster" style="'+pos(x,y,w,w,rot)+'">';
     for(let i=0;i<3;i++)h+=morsel(p,heat,[36,65,48][i],[36,49,69][i],48,(i-1)*12,false);
     return h+'</span>';
   }
   if(!cut||direct||p.id==='egg'||p.kind==='grain')return morsel(p,heat,x,y,w,rot,false);
   const count=clamp(p.fragments||7,3,16),shape=shapeClass(p);
   let html='<span class="cook-layer cook-cut-cluster shape-'+shape+'" style="'+pos(x,y,w,w,rot)+'">';
   for(let i=0;i<count;i++){const xy=spiral(i,count,29,28),s=shape==='fine'?19:shape==='paste'?28:shape==='slice'?39:32;
      html+=morsel(p,heat,xy[0],xy[1],s,(i*53)%180-60,true)}
   return html+'</span>';
 }
 function mixtureArt(m){
   const parts=m.parts,base=m.base;
   if(!base&&parts.length===1&&parts[0].id==='egg')return '<span class="cook-base">'+img('egg-scrambled','Scrambled eggs')+'</span>';
   let h=base?'<span class="cook-base '+(base==='rice-cooked'?'fried-grain':'')+'">'+img(base,'Cooked grain')+'</span>':'';
   // For stir fry, distribute every ingredient through the same mound.
   // Whole ingredients remain whole—mince is not silently invented.
   const expanded=[];
   for(const p of parts){
      const cut=shapeClass(p)!=='whole'||p.kind==='aromatic';
      if(!cut){const copies=clamp(p.quantity,1,3);for(let i=0;i<copies;i++)expanded.push({p,whole:true});}
      else {let n=shapeClass(p)==='fine'?16:shapeClass(p)==='slice'?7:shapeClass(p)==='paste'?10:11;
        n=clamp(n+Math.min(6,p.quantity-1),3,20);for(let i=0;i<n;i++)expanded.push({p,whole:false})}
   }
   // Interleave ingredient groups before placing. An ingredient type cannot
   // occupy one quadrant simply because it was purchased first.
   const by=new Map();for(const x of expanded)(by.get(x.p.id)||by.set(x.p.id,[]).get(x.p.id)).push(x);
   const queue=[];while([...by.values()].some(a=>a.length)&&queue.length<130){for(const a of by.values())if(a.length&&queue.length<130)queue.push(a.shift())}
   queue.forEach((x,i)=>{const xy=spiral(i,queue.length,base?26:32,base?23:28);const shape=shapeClass(x.p);let w=x.whole?(base?31:queue.length<=2?59:47):shape==='fine'?(base?6.4:9.5):shape==='slice'?(base?13:20):shape==='paste'?(base?9:15):(base?9.5:17);
     h+=morsel(x.p,m.heat,xy[0],xy[1],w,(i*47)%180-90,!x.whole)});
   return h;
 }
 function platedArt(m){
   const parts=m.parts,expanded=[];
   for(const p of parts)for(let i=0;i<clamp(p.quantity,1,3);i++)expanded.push(p);
   if(expanded.length===1)return prepCluster(expanded[0],m.heat,50,50,86,0);
   const sorted=expanded.sort((a,b)=>(b.kind==='protein'?2:b.kind==='grain'?1:0)-(a.kind==='protein'?2:a.kind==='grain'?1:0));
   const spots=[[49,42],[31,64],[68,62],[28,30],[72,30],[49,72],[49,22],[18,45],[80,45],[47,53]];
   return sorted.map((p,i)=>{
     const c=sorted.length>10?spiral(i,sorted.length,37,30):spots[i%spots.length],w=sorted.length<=2?(p.kind==='protein'?66:57): sorted.length<=4?(p.kind==='protein'?56:p.kind==='grain'?47:38):sorted.length<=7?35:Math.max(13,Math.min(27,100/Math.sqrt(sorted.length)));
     return prepCluster(p,m.heat,c[0],c[1],w,(i%3-1)*15)
   }).join('');
 }
 function brothArt(m){
   const bowl='<span class="cook-broth-bowl">'+img('broth-bowl','Clear broth')+'</span>';
   let h=bowl+'<span class="cook-pool '+(m.cream?'cream-broth':'brown-broth')+'"></span>';
   const parts=m.parts,queue=[];
   for(const p of parts){
     const n=shapeClass(p)==='whole'?clamp(p.quantity,1,3):clamp((p.fragments||5)/2|0,3,8);
     for(let i=0;i<n;i++)queue.push(p)
   }
   // Preserve each component, submerged into one bowl rather than a pile on a plate.
   queue.forEach((p,i)=>{const xy=spiral(i,queue.length,27,16);const shape=shapeClass(p);const w=shape==='whole'?Math.min(48,88/Math.sqrt(queue.length)):shape==='fine'?6:shape==='slice'?15:12;h+=morsel(p,m.heat,xy[0],xy[1]-6,w,(i*37)%160-70,shape!=='whole')});
   return h+'<span class="cook-broth-sheen"></span>';
 }
 function loafArt(sliced=false){
   const crust='#a6602c',crumb='#f2d4a0';
   let sh='<ellipse cx="50" cy="82" rx="41" ry="9" fill="#1d170e" opacity=".17"/>';
   if(sliced){for(let i=3;i>=0;i--){let x=9+i*13,y=14+i*7;sh+='<g transform="translate('+x+' '+y+')"><path d="M4 29Q0 15 16 7Q29 -2 47 9Q58 16 54 31L53 66Q29 74 5 63Z" fill="'+crust+'" stroke="#754521" stroke-width="2"/><path d="M9 30Q5 17 19 13Q31 6 43 14Q51 20 49 34L48 60Q29 67 11 58Z" fill="'+crumb+'" stroke="#d6b37d" stroke-width="2"/><path d="M18 34l5 -3m10 8l5 3m-18 10l4 -2m20 -7l-4 -4" stroke="#bb925d" stroke-width="2" fill="none"/></g>'}}
   else sh+='<path d="M10 46Q12 13 45 9Q79 5 90 40L89 66Q53 86 13 61Z" fill="'+crust+'" stroke="#78451f" stroke-width="3"/><path d="M16 39Q35 13 62 17Q80 20 85 39Q58 56 20 50Z" fill="#d29241"/><path d="M29 30L41 20M48 35L61 21M67 39L76 29" stroke="#f7dca0" stroke-width="5" stroke-linecap="round"/>';
   return '<svg class="cook-material cooked-loaf" viewBox="0 0 120 100" role="img" aria-label="'+(sliced?'Sliced bread':'Baked loaf')+'">'+sh+'</svg>';
 }
 function gelatinArt(m){let color=m.portions.some(x=>x.id==='strawberry')?'#e35573':m.portions.some(x=>x.id==='cocoa'||x.id==='choco')?'#946039':m.hasMilk?'#f5e0ab':'#efb45e';return '<svg class="cook-material gelatin-dessert" viewBox="0 0 100 90" role="img" aria-label="Set gelatin dessert"><ellipse cx="50" cy="77" rx="39" ry="8" fill="#201509" opacity=".19"/><path d="M18 65L27 22Q50 8 73 22L82 65Q50 89 18 65Z" fill="'+color+'" fill-opacity=".88" stroke="#ad7948" stroke-width="2"/><ellipse cx="50" cy="22" rx="24" ry="9" fill="'+color+'" stroke="#fff2c0" stroke-width="2"/><path d="M32 29L27 60M45 31L43 68M58 31L60 68M70 29L75 60" stroke="#fff5d1" stroke-width="4" opacity=".52" stroke-linecap="round"/></svg>'}
 function cutArt(inside,action){
   const n=action==='slice'?3:action==='shred'?5:2,rows=action==='chop'?2:1;
   let out='<span class="postcut-art" data-cut="'+esc(action)+'">';
   for(let y=0;y<rows;y++)for(let x=0;x<n;x++){const l=x*100/n,r=100-(x+1)*100/n,t=y*100/rows,b=100-(y+1)*100/rows,dx=(x-(n-1)/2)*4,dy=(y-(rows-1)/2)*5;out+='<span class="postcut-fragment" style="clip-path:inset('+t+'% '+r+'% '+b+'% '+l+'%);transform:translate('+dx+'%,'+dy+'%)">'+inside+'</span>'}
   return out+'</span>';
 }
 function onionRingArt(m){
   const rings=m.layout==='onion-rings',count=m.portions.filter(p=>p.id==='onion'&&(rings?p.form==='slice':['chop','mince','shred'].includes(p.form))).reduce((n,p)=>n+p.quantity,0);
   const total=clamp(count*(rings?5:3),3,10),positions=[[44,43,25],[75,48,20],[24,59,18],[61,68,19],[45,76,17],[86,71,15],[31,29,16],[67,25,15],[17,39,14],[50,18,13]],out=[];
   for(let i=0;i<total;i++){const [x,y,w]=positions[i];let art='';
    if(rings){
     // Golden cut-out torus with a transparent center, rather than a pancake disc.
     art='<ellipse cx="'+x+'" cy="'+(y+3)+'" rx="'+(w+1)+'" ry="'+(w*.71)+'" fill="#4d321d" opacity=".19"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+(w*.72)+'" fill="none" stroke="#854b1f" stroke-width="10"/><ellipse cx="'+x+'" cy="'+(y-1)+'" rx="'+w+'" ry="'+(w*.72)+'" fill="none" stroke="#d99032" stroke-width="7.8"/><ellipse cx="'+x+'" cy="'+(y-2)+'" rx="'+w+'" ry="'+(w*.72)+'" fill="none" stroke="#f4bc59" stroke-width="3.4" stroke-dasharray="6 4 2 3"/>';
     for(let k=0;k<12;k++){const a=k*2*Math.PI/12+(i*.33),cx=x+Math.cos(a)*w,cy=y+Math.sin(a)*w*.72;art+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="1.1" fill="'+(k%3===0?'#8b501d':'#f9d081')+'" opacity=".88"/>'}
    }else{art='<ellipse cx="'+x+'" cy="'+(y+3)+'" rx="'+w+'" ry="'+(w*.72)+'" fill="#4d321d" opacity=".2"/><path d="M'+(x-w)+' '+y+'Q'+(x-w)+' '+(y-w*.65)+' '+(x-5)+' '+(y-w*.72)+'Q'+(x+w*.75)+' '+(y-w*.8)+' '+(x+w)+' '+(y-2)+'Q'+(x+w*.85)+' '+(y+w*.8)+' '+(x-w*.12)+' '+(y+w*.73)+'Q'+(x-w*.9)+' '+(y+w*.6)+' '+(x-w)+' '+y+'Z" fill="#d9983f" stroke="#985421" stroke-width="2.5"/>';
     for(let k=0;k<7;k++){const xy=spiral(k,7,w*.63,w*.43);art+='<path d="M'+(x+xy[0]-50)+' '+(y+xy[1]-51)+'l4 2 -3 3" fill="#f8daa1" stroke="#e5b471" stroke-width="1"/>'}}
    out.push(art);
   }
   let h='<span class="cook-baked onion-ring-plate"><svg class="cook-material" viewBox="0 0 118 105" role="img" aria-label="'+(rings?'Crispy onion rings':'Onion fritters')+'">'+out.join('')+'</svg></span>';
   return h+m.parts.map((p,i)=>{const q=spiral(i,m.parts.length,21,17);return prepCluster(p,m.heat,q[0],q[1]-8,18,i*23)}).join('');
 }
 function bakedMaterial(m){
   const variants={'pancake':'pancake','baked-batter':'sponge-cake','steamed-cake':'steamed-cake','dumpling':'dumplings','batter-curds':'egg-scrambled','custard':'egg-custard','baked-custard':'egg-custard'};
   const asset=variants[m.layout]||'sponge-cake';
   let h='<span class="cook-baked '+(m.hasChocolate?'chocolate-batter':'')+(m.layout==='baked-custard'?'baked-custard':'')+'">'+img(asset,'Cooked '+m.layout)+'</span>';
   return h+m.parts.map((p,i)=>{const q=spiral(i,m.parts.length,22,19);return prepCluster(p,m.heat,q[0],q[1]-10,22,i*23)}).join('');
 }
 function seasonArt(m){
   const season=m.season.filter(k=>['pepper','herbs','garlic','saffron','rosemary','cinnamon'].includes(k));
   if(!season.length)return '';
   let html='<span class="cook-seasoning">';
   for(let i=0;i<Math.min(32,season.length*7);i++){
     const k=season[i%season.length],q=spiral(i,season.length*7,28,22),c=E.defs[k].color;
     html+='<i style="'+pos(q[0],q[1],k==='pepper'?1.3:2.4,k==='herbs'?1.6:1.3,i*43)+';background:'+c+'"></i>'
   }
   return html+'</span>';
 }
 function drinkArt(m){
   const color=m.hasChocolate?'#80502f':m.hasMilk?'#f4e5c9':m.portions.some(p=>p.id==='lemon')?'#efda80':'#b8e1ef';
   const label=m.hasChocolate?'Chocolate drink':m.hasMilk?'Milk drink':'Drink';
   return '<svg class="drink-glass" viewBox="0 0 120 140" role="img" aria-label="'+label+'"><ellipse cx="60" cy="126" rx="42" ry="8" fill="#181511" opacity=".18"/><path d="M22 27L31 111Q33 126 60 127Q87 126 89 111L98 27Z" fill="#d7e7ec" fill-opacity=".31" stroke="#657e8e" stroke-width="2"/><g class="drink-liquid"><path d="M26 43L33 111Q35 122 60 122Q85 122 87 111L94 43Z" fill="'+color+'"/><ellipse cx="60" cy="43" rx="34" ry="9" fill="'+color+'" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/><ellipse cx="48" cy="40" rx="17" ry="3" fill="#fff" opacity=".22"/></g><ellipse cx="60" cy="27" rx="38" ry="11" fill="#ffffff" fill-opacity=".14" stroke="#b5cbd1" stroke-width="2.5"/><path d="M28 34L36 105M88 36L81 105" stroke="#fff" stroke-opacity=".66" stroke-width="4" stroke-linecap="round"/><path d="M35 118Q60 128 85 118" fill="none" stroke="#f2f5f4" stroke-width="3" opacity=".72"/></svg>';
 }
 function render(p){
   if(Array.isArray(p?.components)&&p.components.length>1){
     const sauces=p.components.filter(c=>E.dish(c).layout==='sauce'||(E.dish(c).layout==='liquid'&&E.dish(c).cream));
     const solids=p.components.filter(c=>!sauces.includes(c)),shown=solids.length?solids:p.components;
     let art=shown.map((c,i)=>'<span class="assembled-part" style="--part-i:'+i+';--part-n:'+shown.length+';--component-x:'+((i%2)*42+28)+'%;--component-y:'+(Math.floor(i/2)*28+28)+'%">'+render(c)+'</span>').join('');
     if(sauces.length&&solids.length)art+='<span class="assembled-sauce" aria-hidden="true"></span>';
     return '<span class="dish-food-cluster finished-recipe cook-result assembled-result '+(sauces.length&&solids.length?'has-sauce':'')+'" data-count="'+shown.length+'" data-layout="assembled" data-cook-phase="finished" aria-label="'+esc(p.name||'Assembled dish')+'"><span class="assembled-visual">'+art+'</span></span>';
   }
   const m=E.dish(p),l=m.layout,phase=p?.phase||'finished';
   let inside='';
   if(l==='onion-rings'||l==='onion-fritters')inside=onionRingArt(m);
   else if(l==='bread')inside='<span class="cook-baked">'+loafArt(p?.postPrep?.at(-1)==='slice')+'</span>';
   else if(l==='gelatin')inside='<span class="cook-baked">'+gelatinArt(m)+'</span>';
   else if(['steamed-cake','baked-batter','pancake','batter-curds','dumpling','custard','baked-custard'].includes(l))inside=bakedMaterial(m);
   else if(l==='broth'||l==='stewed')inside=brothArt(m);
   else if(l==='cold-mix')inside='<span class="cold-salad-bed" aria-hidden="true"></span>'+mixtureArt(m)+(m.season.includes('oil')||m.sauce?'<span class="cold-dressing" aria-hidden="true"></span>':'');
   else if(l==='mixed')inside=(m.cream&&!m.base?'<span class="cook-pool cream-broth"></span>':'')+mixtureArt(m);
   else if(l==='sauce')inside='<span class="cook-pool cream-broth sauce-pool"></span><span class="cook-drizzle"></span>';
   else if(l==='drink')inside=drinkArt(m)+'<span class="drink-in-pan cook-pool '+(m.hasChocolate?'chocolate-pool':'cream-broth')+'"></span>';
   else if(l==='liquid')inside='<span class="cook-pool '+(m.hasChocolate?'chocolate-pool':'cream-broth')+'"></span>';
   else if(l==='crumbs')inside='<span class="cook-crumbs"></span>'+platedArt(m);
   else inside=(m.cream?'<span class="cook-pool cream-broth"></span>':l==='poached'?'<span class="cook-juice"></span>':'')+platedArt(m);
   if(m.sauce&&m.sauce!=='cream'&&l!=='broth'&&l!=='stewed')inside+='<span class="cook-glaze sauce-'+m.sauce+'"></span>';
   if(m.cream&&l!=='broth'&&l!=='stewed')inside+='<span class="cook-drizzle"></span>';
   if(m.hasChocolate&&!['liquid','drink'].includes(l)&&!['pancake','baked-batter','steamed-cake'].includes(l))inside+='<span class="cook-drizzle chocolate"></span>';
   if(l!=='drink')inside+=seasonArt(m);
   if(m.curdled)inside+='<span class="curdled-visual"></span>';
   if(m.dirty)inside+='<span class="cook-spoiled" aria-label="Spoiled dish"></span>';
   if(m.method==='deepfry'&&phase==='heating')inside='<span class="fryer-oil" aria-hidden="true"><i></i><i></i><i></i></span>'+inside;
   const cut=p?.postPrep?.at(-1);if(['slice','chop','shred'].includes(cut)&&!(l==='bread'&&cut==='slice'))inside=cutArt(inside,cut);
   return '<span class="dish-food-cluster finished-recipe cook-result" data-method="'+esc(m.method)+'" data-layout="'+esc(l)+'" data-cook-phase="'+esc(phase)+'" data-post-prep="'+esc(cut||'')+'" data-outcome="'+esc(m.outcome||'ready')+'" aria-label="'+esc(p.name||m.method+' cooked dish')+'"><span aria-hidden="true" class="cook-visual heat-'+m.heat+' layout-'+l+'">'+inside+'</span></span>';
 }
 function prep(raw){
   const p=E.prepPiece(raw);if(!p)return '';if(p.id==='fish'&&p.form!=='whole')p.raw='fish-steak-raw';if(p.coated&&p.kind==='protein')return '<span class="coated-prep">'+(p.raw?img(p.raw,p.id):material(p,'raw'))+'<i></i></span>';
   if(p.id==='egg'&&(p.form==='crack'||p.form==='whisk'))return img('egg-'+p.form,'Egg '+p.form);
   const exact=['carrot','tomato','onion','garlic'].includes(p.id);
   if(exact&&['chop','slice','mince','crush'].includes(p.form))return img(p.id+'-'+(p.form==='crush'&&p.id!=='garlic'?'mince':p.form),p.id+' '+p.form);
   if(p.shape==='whole')return p.raw?img(p.raw,p.id):material(p,'raw');
   if(p.id==='herbs'){p.asset='herbs';p.fragments=E.PREP[p.form].fragments;}
   else {p.asset=p.raw;p.fragments=E.PREP[p.form].fragments;}
   let h='<span class="cook-prep-result">';
   // Cropped texture chips form a mound and have distinct cut silhouettes.
   if(p.id==='fish'&&p.shape==='slice'){let h='<span class="cook-prep-result fish-steak-cluster">';for(let i=0;i<3;i++)h+=morsel(p,'raw',[36,65,48][i],[36,49,69][i],48,(i-1)*12,false);return h+'</span>'}
   const count=clamp(p.fragments||5,3,16);
   for(let i=0;i<count;i++){const xy=spiral(i,count,30,23);h+=morsel(p,'raw',xy[0],xy[1],p.shape==='fine'?16:p.shape==='slice'?40:30,i*39,true)}
   return h+'</span>'
 }
 function blendPrep(pieces,zone){
   const all=pieces.map(E.prepPiece).filter(Boolean),ids=new Set(all.map(p=>p.id)),hasLiquids=all.some(x=>x.kind==='liquid'),hasOil=ids.has('oil')||ids.has('butter'),hasSauce=ids.has('soy');
   const batter=zone==='mix'&&(ids.has('flour')||ids.has('riceflour'))&&(hasLiquids||all.some(x=>x.id==='egg'&&x.shape==='liquid'));
   const pool=zone==='marinate'?'marinade':batter?'batter':hasSauce?'marinade':hasOil?'oilmix':hasLiquids?(ids.has('choco')?'chocolate-liquid':'plain-liquid'):null;
   const h0=pool?'<span class="cook-prep-pool '+pool+'"></span>':'';
   let a=all.filter(p=>!['season','liquid','binder','melt'].includes(p.kind)&&!(batter&&p.kind==='egg')),q=[];
   for(const p of a){p.asset=p.id==='egg'&&p.form==='whisk'?'egg-whisk':p.id==='egg'&&p.form==='crack'?'egg-crack':['carrot','tomato','onion','garlic'].includes(p.id)&&['chop','slice','mince','crush'].includes(p.form)?p.id+'-'+(p.form==='crush'&&p.id!=='garlic'?'mince':p.form):p.raw;if(p.id==='fish'&&p.form!=='whole')p.asset='fish-steak-raw';p.fragments=E.PREP[p.form]?.fragments||1;for(let i=0;i<Math.min(10,p.fragments);i++)q.push(p)}
   const seasonIds=all.filter(p=>p.kind==='season'&&!['oil','butter','soy'].includes(p.id));
   let flecks=seasonIds.map((p,i)=>Array.from({length:Math.min(12,5+seasonIds.length)},(_,j)=>{const xy=spiral(j+i*8,Math.max(12,seasonIds.length*9),25,18);return '<i class="prep-season-fleck" style="'+pos(xy[0],xy[1],p.id==='pepper'?2.4:3,2,j*47)+';background:'+p.color+'"></i>'}).join('')).join('');
   let dryBinder=!pool&&!q.length&&all.some(p=>p.kind==='binder')?'<span class="prep-dry-flour"></span>':'';
   return '<span class="cook-prep-blend" aria-hidden="true">'+h0+dryBinder+q.map((p,i)=>{const xy=spiral(i,q.length,27,23),shape=shapeClass(p);return morsel(p,'raw',xy[0],xy[1],shape==='whole'?Math.min(62,q.length<=2?63:49):shape==='fine'?10:23,i*39,shape!=='whole')}).join('')+flecks+'</span>'
 }

 root.NLWKitchenVisuals=Object.freeze({render,prep,blendPrep});
})(globalThis);
