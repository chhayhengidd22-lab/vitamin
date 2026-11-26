import {mountShell} from '../components/shell.js';
import {getOrders,orderTotal,mk} from '../admin/data.js';
import {loadProducts} from '../core/products.js';
import {t,getLang} from '../core/i18n.js';

await mountShell();
const ps=await loadProducts();
const id=new URLSearchParams(location.search).get('id'),o=(await getOrders()).find(x=>x.id===id),box=document.getElementById('detail');
const FLOW=['pending','confirmed','processing','shipping','delivered'];

function render(){
 box.replaceChildren();
 if(!o){box.append(mk('p',t('c.notfound')));return}
 box.append(mk('h1',o.id),mk('p',t('c.thanks2'),'tag'),mk('h2',t('c.track')));
 const tr=mk('ol','','steps');
 if(o.status==='cancelled'){
  tr.append(mk('li',t('st.cancelled')));
 }else{
  const idx=FLOW.indexOf(o.status);
  FLOW.forEach((s,i)=>{
   const li=mk('li',t('st.'+s),i===idx?'cur':i<idx?'done':'');
   tr.append(li);
  });
 }
 box.append(tr,mk('h2',t('c.items')));
 const ul=mk('ul');
 o.items.forEach(i=>{const p=ps.find(x=>x.id===i.id);ul.append(mk('li',(p?p.name[getLang()]:i.id)+' × '+i.qty))});
 box.append(ul,mk('p',t('a.total')+': $'+orderTotal(o,ps).toFixed(2),'tabular'),mk('p',(o.customer||'')+' · '+(o.phone||'')+' · '+(o.address||'')),mk('p',t(o.payment==='khqr'?'c.khqr':'c.cod'),'tag'));
}

render();
document.addEventListener('langchange',render);
