/* Stationary cover. No fullscreen API, no reparenting of game DOM. */
(()=>{'use strict';const root=document.documentElement,cover=document.getElementById('nlwCover'),enter=document.getElementById('nlwEnter');if(!cover||!enter){root.classList.remove('nlw-cover-active');return}
const gameRoots=[...document.body.children].filter(el=>el!==cover&&['MAIN','HEADER','FOOTER','NAV','SECTION'].includes(el.tagName));const changed=gameRoots.filter(el=>!el.inert);changed.forEach(el=>el.inert=true);
function open(){if(!root.classList.contains('nlw-cover-active'))return;enter.blur();root.classList.remove('nlw-cover-active');cover.hidden=true;changed.forEach(el=>el.inert=false);requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));document.dispatchEvent(new Event('nlw-game-open'))})}
enter.addEventListener('click',open,{once:true});})();
