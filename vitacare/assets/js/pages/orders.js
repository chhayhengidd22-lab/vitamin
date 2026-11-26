import {mountShell} from '../components/shell.js';
import {myOrders} from '../core/orders.js';
import {loadProducts} from '../core/products.js';
import {orderTotal,mk} from '../admin/data.js';
import {t} from '../core/i18n.js';

await mountShell();
const ps=await loadProducts(),os=await myOrders(),box=document.getElementById('list');

function render(){
 if(!os.length){box.replaceChildren(mk('p',t('c.none'),'tag'));return}
 box.replaceChildren(...os.map(o=>{
  const c=mk('article','','card');
  const h=mk('h3',o.id);
  const meta=mk('p',`${o.date} · ${t('st.'+o.status)}`,'tag');
  const tot=mk('p',`${t('a.total')}: $${orderTotal(o,ps).toFixed(2)}`);
  const a=mk('a',t('c.view'),'btn btn-ghost');a.href='order.html?id='+encodeURIComponent(o.id);
  c.append(h,meta,tot,a);
  return c;
 }));
}

document.addEventListener('langchange',render);
render();
