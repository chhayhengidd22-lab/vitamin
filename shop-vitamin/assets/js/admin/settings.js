import {mountAdmin} from './shell.js';import {store} from '../core/storage.js';import {t} from '../core/i18n.js';
await mountAdmin();
const f=document.getElementById('form'),o=document.getElementById('out'),pv=document.getElementById('bgprev'),del=document.getElementById('bgdel'),K=['sitename','phone','email','address'];
let s=store.get('settings',{sitename:'VitaCare',phone:'',email:'',address:''});
K.forEach(k=>f[k].value=s[k]||'');f.overlay.value=s.overlay??85;
const show=()=>{pv.src=s.bg||'';pv.hidden=!s.bg;del.hidden=!s.bg};show();
// Background photo is resized in the browser and kept in LocalStorage (demo only)
const shrink=file=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.7))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)});
f.bgfile.addEventListener('change',async e=>{const fl=e.target.files[0];o.textContent='';if(!fl)return;
 if(!fl.type.startsWith('image/')||fl.size>8e6){o.textContent=t('a.imgbad');return}
 try{s.bg=await shrink(fl);show()}catch{o.textContent=t('a.imgbad')}e.target.value=''});
del.onclick=()=>{delete s.bg;show()};
f.addEventListener('submit',e=>{e.preventDefault();s={...s,...Object.fromEntries(K.map(k=>[k,f[k].value.trim()])),overlay:+f.overlay.value};store.set('settings',s);
 o.textContent=t(JSON.stringify(store.get('settings'))===JSON.stringify(s)?'a.saved':'a.nospace')});
