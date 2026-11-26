import {mountShell} from '../components/shell.js';
import {productImg} from '../components/product-card.js';
import {loadProducts} from '../core/products.js';
import {load} from '../admin/modules.js';
import {mk} from '../admin/data.js';
import {t,getLang} from '../core/i18n.js';

await mountShell();
const cs=load('categories'),ps=await loadProducts(),g=document.getElementById('grid');

const render=()=>g.replaceChildren(...cs.map(c=>{
 const matching=ps.filter(p=>p.cat===c.slug);
 const a=mk('a','','card card-link');
 a.href='products.html?cat='+encodeURIComponent(c.slug);
 const th=mk('div','','thumb');
 const im=new Image();
 im.src=matching[0]?productImg(matching[0]):productImg({cat:c.slug});
 im.alt=c.name[getLang()];
 im.referrerPolicy='no-referrer';
 th.append(im);
 const title=mk('h3',c.name[getLang()]);
 const meta=mk('p',`${matching.length} ${t('fl.items_count')}`,'tag');
 a.append(th,title,meta);
 return a;
}));

render();
document.addEventListener('langchange',render);
