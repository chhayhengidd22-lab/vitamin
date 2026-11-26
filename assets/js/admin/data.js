// Demo data layer: LocalStorage seeded from JSON. Swap for fetch() to a real API later.
import {store} from '../core/storage.js';
const seed=async(k,f)=>{let v=store.get(k);if(!v){v=await (await fetch(new URL('../../../data/'+f,import.meta.url))).json();store.set(k,v)}return v};
export const getProducts=()=>seed('admin_products2','products.json');
export const saveProducts=v=>store.set('admin_products2',v);
export const getOrders=()=>seed('admin_orders','orders.json');
export const saveOrders=v=>store.set('admin_orders',v);
export const orderTotal=(o,ps)=>o.items.reduce((s,i)=>{const p=ps.find(x=>x.id===i.id);return s+(p?(p.sale??p.price)*i.qty:0)},0)*(1-(o.discount||0)/100);
export const mk=(tag,txt='',cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;return e};
