// Shared Studio entry. The approved public gateway URL is not an authorization credential.
import { mountNoelStudio } from './noel-studio.js?v=floating3';
const game=new URL(import.meta.url).searchParams.get('game') || 'travellers-journal';
const library=new URL(import.meta.url).searchParams.get('library')==='1';
const floating=new URL(import.meta.url).searchParams.get('floating')==='1';
// An embedded sub-map uses its parent's already-visible Studio; standalone maps still mount their own.
let parentLauncher=false;
try{parentLauncher=window.parent!==window&&!!window.parent.document.querySelector('[data-noel-studio-launcher]')}catch{}
const studio=parentLauncher?null:mountNoelStudio({
  library,
  game,
  endpoint:"https://script.google.com/macros/s/AKfycbzhDpV4IMWS_C5WNU2BKXEE4WkoXWT8EmxYCQhwOjh79AnHgvuWkR0Nh92Xx5JNWRWd/exec",
  launchers:library&&!floating?[]:[{container:document.body,placement:'floating'}]
});

if(library&&studio){const button=document.getElementById('studioLauncher');if(button){button.disabled=false;button.addEventListener('click',()=>studio.open(button));}}
