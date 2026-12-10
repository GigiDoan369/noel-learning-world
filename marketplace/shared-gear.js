/* Read-only bridge: shared wardrobe, never modifies subject saves or wallet. */
(function(g){
 const skins={
 explorer:['#487da2','#e6c879','#315d86','🧭','Explorer'],
 wizard:['#7653a7','#f1cc75','#49356d','🧙','Wizard'],
 elf:['#438c72','#e8cf86','#285a47','🧝','Elf'],
 ninja:['#363e56','#94b9d8','#222a39','🥷','Ninja'],
 robot:['#8b9da9','#6ce0df','#445d70','🤖','Robot'],
 fox:['#cb7839','#fff0cf','#914e30','🦊','Fox'],
 dragon:['#4c8c5e','#e9c65f','#2b5841','🐲','Dragon'],
 detective:['#9a7953','#e5c69b','#5c4638','🕵️','Detective'],
 diver:['#358eaa','#9ee8eb','#235d7a','🤿','Diver'],
 hero:['#3669b6','#f4c758','#203e79','🦸','Superhero']
 };

 // Percent bonuses: attack, defence, customer tip, movement. Explorer is baseline.
 const skillTable={
  explorer:[0,0,0,0],wizard:[10,0,3,10],elf:[0,10,4,15],
  ninja:[15,0,4,35],robot:[0,20,6,10],fox:[5,5,12,25],
  dragon:[25,10,8,20],detective:[5,5,5,15],diver:[0,15,5,15],hero:[15,10,10,30]
 };
 function skills(id){const [attack,defence,tip,speed]=Object.hasOwn(skillTable,id)?skillTable[id]:skillTable.explorer;return {attack,defence,tip,speed}}
 function currentSkills(){return skills(active?.id)}
 function damage(base,side,targetSide,enabled=true){const x=enabled?currentSkills():skills('explorer');const n=side==='blue'?Math.round(base*(100+x.attack)/100):targetSide==='blue'?Math.max(1,Math.round(base*(100-x.defence)/100)):base;return {value:n,boosted:n!==base}}
 function tip(amount){return Math.floor(Math.max(0,amount)*currentSkills().tip/100)}
 function speed(){return 1+currentSkills().speed/100}
 let active=null,detach=null,unwatch=null,seq=0,status='Chơi khách · trang bị riêng';
 const get=id=>document.getElementById(id);
 function resolve(data){const id=data?.equipped;if(!Array.isArray(data?.owned)||!data.owned.includes(id)||!Object.hasOwn(skins,id))return null;const [primary,accent,dark,icon,name]=skins[id];return {id,primary,accent,dark,icon,name}}
 function render(){const bar=get('sharedGearStatus');if(bar){bar.textContent=active?active.icon+' '+active.name+' · '+status+(active.id!=='explorer'?' · Skill ON':''):status;bar.title=bar.textContent}document.documentElement.dataset.sharedGear=active?.id||'';if(active){for(const k of ['primary','accent','dark'])document.documentElement.style.setProperty('--shared-gear-'+k,active[k])}else for(const k of ['primary','accent','dark'])document.documentElement.style.removeProperty('--shared-gear-'+k);g.dispatchEvent(new CustomEvent('nlw-shared-gear',{detail:active}));}
 function set(v,t){active=v;status=t;render()}
 function attach(auth,db,sdk){
  if(detach)detach();if(unwatch)unwatch();unwatch=null;seq++;set(null,'Đang kiểm tra trang bị chung…');
  detach=sdk.onAuthStateChanged(auth,u=>{const token=++seq;if(unwatch)unwatch();unwatch=null;set(null,u&&!u.isAnonymous&&u.emailVerified?'Đang đọc kho đồ chung…':'Chơi khách · trang bị riêng');if(!u||u.isAnonymous||!u.emailVerified)return;
   const ref=sdk.doc(db,'universal_players',u.uid);
   unwatch=sdk.onSnapshot(ref,{includeMetadataChanges:true},snap=>{if(token!==seq||auth.currentUser?.uid!==u.uid||snap.metadata.fromCache)return;const v=snap.exists()?resolve(snap.data()):null;set(v,v?'Trang bị chung':'Chưa có ví chung · mở Marketplace')},err=>{if(token===seq)set(null,err?.code==='permission-denied'?'Ví chung chưa được cấp quyền':'Không tải được trang bị chung')});
  });
 }
 g.NLWSharedGear={attach,current:()=>active,resolve,skins,skills,currentSkills,damage,tip,speed};
 render();
})(window);
