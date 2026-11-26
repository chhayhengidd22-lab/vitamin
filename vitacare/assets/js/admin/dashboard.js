import {mountAdmin} from './shell.js';
import {getProducts,getOrders,orderTotal,mk} from './data.js';
import {t,getLang} from '../core/i18n.js';

await mountAdmin();
const ps=await getProducts(),os=await getOrders();
const live=os.filter(o=>o.status!=='cancelled');

function render(){
 const $=id=>document.getElementById(id);
 const sales=live.reduce((s,o)=>s+orderTotal(o,ps),0);
 const cards=[
  ['a.sales','$'+sales.toFixed(2)],
  ['a.orders_n',os.length],
  ['a.products_n',ps.length],
  ['a.pending',os.filter(o=>o.status==='pending').length],
  ['a.done',os.filter(o=>o.status==='delivered').length],
  ['a.low',ps.filter(p=>p.stock<=20).length]
 ];
 $('stats').replaceChildren(...cards.map(([k,v])=>{
  const c=mk('div','','card stat');
  c.append(mk('span',t(k),'tag'),mk('strong',String(v)));
  return c;
 }));

 const days={};
 live.forEach(o=>days[o.date]=(days[o.date]||0)+orderTotal(o,ps));
 const d=Object.entries(days).sort(),max=Math.max(1,...d.map(x=>x[1]));
 $('chart').replaceChildren(...d.map(([k,v])=>{
  const col=mk('div','','bar-col');
  const fill=mk('div','','bar-fill');
  fill.style.height=Math.max(8,Math.round(v/max*100))+'%';
  fill.title=`${k}: $${v.toFixed(2)}`;
  fill.append(mk('span','$'+v.toFixed(0),'bar-val'));
  const lbl=mk('span',k.slice(5),'bar-lbl');
  col.append(fill,lbl);
  return col;
 }));

 const rb=$('recent');
 rb.replaceChildren(...os.slice(-5).reverse().map(o=>{
  const r=document.createElement('tr');
  r.append(mk('td',o.id),mk('td',o.customer),mk('td',t('st.'+o.status)),mk('td','$'+orderTotal(o,ps).toFixed(2)));
  return r;
 }));

 const q={};
 live.forEach(o=>o.items.forEach(i=>q[i.id]=(q[i.id]||0)+i.qty));
 $('topn').replaceChildren(...Object.entries(q).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,n],idx)=>{
  const p=ps.find(x=>x.id==id);
  const li=mk('li');
  const left=mk('span');
  left.append(mk('span','0'+(idx+1),'top-rank'),document.createTextNode(p?p.name[getLang()]:id));
  const right=mk('span',n+' ×','top-qty');
  li.append(left,right);
  return li;
 }));
}

render();
document.addEventListener('langchange',render);
