import {mountShell} from '../components/shell.js';
import {store} from '../core/storage.js';
import {mk} from '../admin/data.js';
import {t} from '../core/i18n.js';

const s=store.get('session');
if(!s)location.replace('login.html');
await mountShell();

const box=document.getElementById('me');
function render(){
 const row=(k,v)=>{const d=mk('div','','kv-row');d.append(mk('span',t(k)),mk('strong',v||'—'));return d};
 box.replaceChildren(row('fl.name',s.name),row('fl.email',s.email),row('fl.phone',s.phone));
}
render();
document.addEventListener('langchange',render);
document.getElementById('out').onclick=()=>{store.set('session',null);location.href='index.html'};
