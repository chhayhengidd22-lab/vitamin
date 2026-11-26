import {mountShell,updateCount} from '../components/shell.js';
import {loadProducts} from '../core/products.js';
import {getCart,totals,FREE_OVER} from '../core/cart.js';
import {placeOrder} from '../core/orders.js';
import {store} from '../core/storage.js';
import {t} from '../core/i18n.js';
import {load,save} from '../admin/modules.js';
import {saveProducts} from '../admin/data.js';

const f=document.getElementById('form'),err=document.getElementById('err');
await mountShell();
const all=await loadProducts(),zones=load('shipping');

const ses=store.get('session');
if(ses){
 if(ses.name&&!f.cname.value)f.cname.value=ses.name;
 if(ses.phone&&!f.phone.value)f.phone.value=ses.phone;
}

zones.forEach(z=>{
 f.zone.append(new Option(`${z.zone} ($${Number(z.fee).toFixed(2)})`,String(z.id)));
});

const items=()=>getCart().map(x=>({...x,p:all.find(p=>p.id===x.id)})).filter(x=>x.p);
let pct=0;

const calc=()=>{
 const T=totals(items());
 const z=zones.find(x=>String(x.id)===f.zone.value)||zones[0];
 const zFee=z?Number(z.fee)||0:T.ship;
 const ship=!T.sub||T.sub>=FREE_OVER?0:zFee;
 const tot=T.sub*(1-pct/100)+ship;
 return{sub:T.sub,ship,tot};
};

const sum=()=>{
 const {ship,tot}=calc();
 document.getElementById('sum').textContent=t('total')+': $'+tot.toFixed(2)+' ('+t('shipping')+': '+(ship?'$'+ship.toFixed(2):t('free'))+')';
 const ka=document.getElementById('khqr-amt');
 if(ka)ka.textContent='VitaCare · $'+tot.toFixed(2);
};

sum();
f.zone.addEventListener('change',sum);
document.addEventListener('langchange',sum);
document.getElementById('applyc').onclick=()=>{
 const c=load('coupons').find(x=>x.active&&x.code.toLowerCase()===f.coupon.value.trim().toLowerCase());
 pct=c?c.percent:0;
 document.getElementById('cmsg').textContent=t(c?'c.cok':'c.cbad');
 sum();
};
f.pay.forEach?.call(f.pay,r=>r.addEventListener('change',()=>document.getElementById('khqr').hidden=f.pay.value!=='khqr'));

f.addEventListener('submit',async e=>{
 e.preventDefault();err.textContent='';
 const it=items(),name=f.cname.value.trim(),phone=f.phone.value.replace(/\s/g,''),addr=f.addr.value.trim();
 const msg=!it.length?'c.err.empty':!name?'c.err.name':!/^\d{8,10}$/.test(phone)?'c.err.phone':!addr?'c.err.addr':'';
 if(msg){err.textContent=t(msg);return}
 const {tot}=calc();
 const id=await placeOrder({name,phone,address:addr,payment:f.pay.value,discount:pct},it);
 // Decrement product inventory, record payment, and register customer
 const updated=all.map(p=>{
  const line=it.find(x=>x.id===p.id);
  return line?{...p,stock:Math.max(0,p.stock-line.qty)}:p;
 });
 saveProducts(updated);
 const pays=load('payments');
 save('payments',[...pays,{id:Date.now(),order:id,method:f.pay.value,amount:Number(tot.toFixed(2)),status:'pending'}]);
 const custs=load('customers');
 if(!custs.some(c=>c.phone===phone)){
  save('customers',[...custs,{id:Date.now(),name,phone,email:ses?.email||''}]);
 }
 store.set('cart',[]);
 updateCount();
 location.href='order.html?id='+encodeURIComponent(id);
});
