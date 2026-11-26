import {mountAdmin} from './shell.js';import {getProducts,getOrders,saveOrders,orderTotal,mk} from './data.js';import {t} from '../core/i18n.js';
await mountAdmin();const ps=await getProducts();let os=await getOrders();
const ST=['pending','confirmed','processing','shipping','delivered','cancelled'],$=id=>document.getElementById(id);
const opts=(sel,all)=>{sel.replaceChildren(...(all?[['',t('a.all')]]:[]).concat(ST.map(s=>[s,t('st.'+s)])).map(([v,l])=>{const o=mk('option',l);o.value=v;return o}))};
function render(){const q=$('q').value.trim().toLowerCase(),s=$('flt').value;
 $('rows').replaceChildren(...os.filter(o=>(!s||o.status===s)&&(!q||(o.id+o.customer).toLowerCase().includes(q))).map(o=>{const r=document.createElement('tr');
  r.append(mk('td',o.id),mk('td',o.customer),mk('td',o.date),mk('td','$'+orderTotal(o,ps).toFixed(2)));
  const c=mk('td'),sel=document.createElement('select');opts(sel);sel.value=o.status;sel.dataset.id=o.id;sel.setAttribute('aria-label',t('a.status'));c.append(sel);
  const x=mk('td');if(o.status!=='cancelled'&&o.status!=='delivered'){const b=mk('button',t('a.cancel_order'),'btn btn-ghost btn-sm');b.type='button';b.dataset.cancel=o.id;x.append(b)}
  r.append(c,x);return r}))}
const keep=$('flt').value;opts($('flt'),true);$('flt').value=keep;
$('q').oninput=render;$('flt').onchange=render;
const set=(id,st)=>{os=os.map(o=>o.id===id?{...o,status:st}:o);saveOrders(os);render()};
$('rows').addEventListener('change',e=>{if(e.target.dataset.id)set(e.target.dataset.id,e.target.value)});
$('rows').addEventListener('click',e=>{if(e.target.dataset.cancel)set(e.target.dataset.cancel,'cancelled')});
document.addEventListener('langchange',()=>{const v=$('flt').value;opts($('flt'),true);$('flt').value=v;render()});
render();
