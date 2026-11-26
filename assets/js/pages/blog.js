import {mountShell} from '../components/shell.js';
import {load} from '../admin/modules.js';
import {mk} from '../admin/data.js';
import {t,getLang} from '../core/i18n.js';

await mountShell();
const ps=load('blog'),g=document.getElementById('grid');

const render=()=>g.replaceChildren(...(ps.length?ps.map(p=>{
 const c=mk('article','','card');
 const h=mk('h3'),a=mk('a',p.title[getLang()]);
 a.href='blog-detail.html?id='+p.id;
 h.append(a);
 const more=mk('a',t('cu.read'),'btn btn-ghost btn-sm');
 more.href='blog-detail.html?id='+p.id;
 more.style.marginTop='auto';
 more.style.width='fit-content';
 c.append(mk('p',p.date,'tag'),h,mk('p',p.body[getLang()].slice(0,110)+'…','card-desc'),more);
 return c;
}):[mk('p',t('cu.none'))]));

render();
document.addEventListener('langchange',render);
