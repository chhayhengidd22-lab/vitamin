// DEMO ONLY: not real authentication. Password is hashed (SHA-256) but LocalStorage is readable by anyone on this device.
import {mountShell} from '../components/shell.js';import {store} from '../core/storage.js';import {t} from '../core/i18n.js';
await mountShell();const f=document.getElementById('form'),err=document.getElementById('err'),reg=!!f.name&&f.name.tagName==='INPUT';
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
f.addEventListener('submit',async e=>{e.preventDefault();err.textContent='';const em=f.email.value.trim().toLowerCase(),pw=f.pw.value,us=store.get('auth_users',[]);
 if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6||(reg&&!f.name.value.trim())){err.textContent=t('au.err.field');return}
 const h=await hash(pw);let u;
 if(reg){if(us.some(x=>x.email===em)){err.textContent=t('au.err.exists');return}u={name:f.name.value.trim(),email:em,phone:f.phone.value.trim(),h};store.set('auth_users',[...us,u])}
 else{u=us.find(x=>x.email===em&&x.h===h);if(!u){err.textContent=t('au.err.bad');return}}
 store.set('session',{name:u.name,email:u.email,phone:u.phone});location.href='profile.html'});
