import {mountShell} from '../components/shell.js';import {t} from '../core/i18n.js';
await mountShell();const f=document.getElementById('form'),o=document.getElementById('out');
f.addEventListener('submit',e=>{e.preventDefault();const ok=f.n.value.trim()&&/^\S+@\S+\.\S+$/.test(f.e.value)&&f.m.value.trim();
 o.style.color=ok?'var(--green)':'#a32';o.textContent=t(ok?'ct.ok':'ct.err');if(ok)f.reset()});
