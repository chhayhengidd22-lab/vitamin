import {getOrders,saveOrders} from '../admin/data.js';
import {store} from './storage.js';
export async function placeOrder(info,items){
 const os=await getOrders();
 let n=1001+os.length;
 while(os.some(o=>o.id==='VC-'+n))n++;
 const id='VC-'+n;
 const rec={
  id,
  customer:info.name,
  phone:info.phone,
  address:info.address,
  payment:info.payment||'cod',
  discount:info.discount||0,
  date:new Date().toISOString().slice(0,10),
  status:'pending',
  items:items.map(x=>({id:x.id,qty:x.qty}))
 };
 saveOrders([...os,rec]);
 store.set('my_orders',[...store.get('my_orders',[]),id]);
 return id;
}
export async function myOrders(){
 const ids=store.get('my_orders',[]);
 const os=await getOrders();
 return os.filter(o=>ids.includes(o.id)).reverse();
}
