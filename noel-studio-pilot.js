// Traveller's Journal only. This public URL is not an authorization credential.
import { mountNoelStudio } from './noel-studio.js';
mountNoelStudio({
  game:'travellers-journal',
  endpoint:"https://script.google.com/macros/s/AKfycbzhDpV4IMWS_C5WNU2BKXEE4WkoXWT8EmxYCQhwOjh79AnHgvuWkR0Nh92Xx5JNWRWd/exec",
  launchers:[
    {container:document.getElementById('introNav'),placement:'intro'},
    {container:document.getElementById('mapHead'),placement:'map'}
  ]
});

