// Shared Studio entry. The approved public gateway URL is not an authorization credential.
import { mountNoelStudio } from './noel-studio.js?v=library2';
const game=new URL(import.meta.url).searchParams.get('game') || 'travellers-journal';
const library=new URL(import.meta.url).searchParams.get('library')==='1';
const journal=game==='travellers-journal';
const studio=mountNoelStudio({
  library,
  game,
  endpoint:"https://script.google.com/macros/s/AKfycbzhDpV4IMWS_C5WNU2BKXEE4WkoXWT8EmxYCQhwOjh79AnHgvuWkR0Nh92Xx5JNWRWd/exec",
  launchers:library?[]:journal?[
    {container:document.getElementById('introNav'),placement:'intro'},
    {container:document.getElementById('mapHead'),placement:'map'}
  ]:[{container:document.body,placement:'floating'}]
});

if(library&&studio){const button=document.getElementById('studioLauncher');if(button){button.disabled=false;button.addEventListener('click',()=>studio.open(button));}}
