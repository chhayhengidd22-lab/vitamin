import {mountShell,updateCount} from '../components/shell.js';
import {productImg} from '../components/product-card.js';
import {loadProducts} from '../core/products.js';
import {getCart,setQty,unit,totals} from '../core/cart.js';
import {t,getLang} from '../core/i18n.js';
import {mk} from '../admin/data.js';

await mountShell();
const all=await loadProducts(),lines=document.getElementById('lines'),sum=document.getElementById('sum'),go=document.getElementById('go');

function render(){
 const l=getLang();
 const items=getCart().map(x=>({...x,p:all.find(p=>p.id===x.id)})).filter(x=>x.p);
 if(!items.length){
  lines.replaceChildren(mk('p',t('cart.empty'),'tag'));
  sum.replaceChildren();
  if(go)go.hidden=true;
  return;
 }
 if(go)go.hidden=false;
 lines.replaceChildren(...items.map(({id,qty,p})=>{
  const row=mk('div','','cart-row');
  const item=mk('div','','cart-item');
  const th=new Image();th.src=productImg(p);th.alt=p.name[l];th.className='cart-thumb';th.referrerPolicy='no-referrer';
  const name=mk('a',p.name[l]);name.href='product.html?id='+p.id;
  item.append(th,name);
  const price=mk('span','$'+unit(p).toFixed(2));
  const inp=document.createElement('input');inp.type='number';inp.min=0;inp.value=qty;inp.dataset.qty=id;inp.style.width='76px';inp.setAttribute('aria-label',p.name[l]);
  const rm=mk('button',t('remove'),'btn btn-ghost btn-sm');rm.type='button';rm.dataset.rm=id;
  row.append(item,price,inp,rm);
  return row;
 }));
 const T=totals(items);
 const row=(k,v)=>{const d=mk('div');d.append(mk('span',t(k)),mk('strong',v));return d};
 sum.replaceChildren(
  row('subtotal','$'+T.sub.toFixed(2)),
  row('shipping',T.ship?'$'+T.ship.toFixed(2):t('free')),
  row('total','$'+T.total.toFixed(2))
 );
}

lines.addEventListener('change',e=>{
 const id=e.target.dataset.qty;
 if(id){setQty(+id,Math.max(0,parseInt(e.target.value)||0));updateCount();render()}
});
lines.addEventListener('click',e=>{
 const id=e.target.dataset.rm;
 if(id){setQty(+id,0);updateCount();render()}
});
document.addEventListener('langchange',render);
render();
