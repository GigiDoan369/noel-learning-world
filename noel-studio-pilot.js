// Shared Studio entry. The approved public gateway URL is not an authorization credential.
import { mountNoelStudio } from './noel-studio.js';
const game=new URL(import.meta.url).searchParams.get('game') || 'travellers-journal';
const journal=game==='travellers-journal';
mountNoelStudio({
  game,
  endpoint:"https://script.google.com/macros/s/AKfycbzhDpV4IMWS_C5WNU2BKXEE4WkoXWT8EmxYCQhwOjh79AnHgvuWkR0Nh92Xx5JNWRWd/exec",
  launchers:journal?[
    {container:document.getElementById('introNav'),placement:'intro'},
    {container:document.getElementById('mapHead'),placement:'map'}
  ]:[{container:document.body,placement:'floating'}]
});
