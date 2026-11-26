import {mountAdmin} from './shell.js';
import {getProducts,getOrders,orderTotal,mk} from './data.js';
import {t} from '../core/i18n.js';

await mountAdmin();
const ps=await getProducts(),os=await getOrders();
const ST=['pending','confirmed','processing','shipping','delivered','cancelled'];

function render(){
 const live=os.filter(o=>o.status!=='cancelled');
 const rev=live.reduce((a,x)=>a+orderTotal(x,ps),0);
 const avg=live.length?rev/live.length:0;
 const kpis=[
  ['a.sales','$'+rev.toFixed(2)],
  ['a.orders_n',os.length],
  ['rp.avg','$'+avg.toFixed(2)],
  ['a.products_n',ps.length]
 ];
 document.getElementById('kpis').replaceChildren(...kpis.map(([k,v])=>{
  const c=mk('div','','card stat');
  c.append(mk('span',t(k),'tag'),mk('strong',String(v)));
  return c;
 }));
 document.getElementById('rows').replaceChildren(...ST.map(s=>{
  const o=os.filter(x=>x.status===s),r=document.createElement('tr');
  r.append(mk('td',t('st.'+s)),mk('td',String(o.length)),mk('td','$'+o.reduce((a,x)=>a+orderTotal(x,ps),0).toFixed(2)));
  return r;
 }));
}

render();
document.addEventListener('langchange',render);
