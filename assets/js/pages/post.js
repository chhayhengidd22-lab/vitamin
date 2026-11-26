import {mountShell} from '../components/shell.js';import {load} from '../admin/modules.js';import {mk} from '../admin/data.js';import {t,getLang} from '../core/i18n.js';
await mountShell();const id=new URLSearchParams(location.search).get('id'),p=load('blog').find(x=>x.id==id),b=document.getElementById('post');
const render=()=>b.replaceChildren(...(p?[mk('h1',p.title[getLang()]),mk('p',p.date,'tag'),mk('p',p.body[getLang()])]:[mk('p',t('cu.none'))]));
render();document.addEventListener('langchange',render);
