import {store} from './storage.js';
const KEY='cart';
export const getCart=()=>store.get(KEY,[]);
export function add(id){const c=getCart(),i=c.find(x=>x.id===id);i?i.qty++:c.push({id,qty:1});store.set(KEY,c)}
export function setQty(id,q){let c=getCart().map(x=>x.id===id?{...x,qty:q}:x).filter(x=>x.qty>0);store.set(KEY,c)}
export const count=()=>getCart().reduce((s,x)=>s+x.qty,0);
export const unit=p=>p.sale??p.price;
export const SHIPPING=2,FREE_OVER=50; // demo values, USD
export function totals(items){const sub=items.reduce((s,x)=>s+unit(x.p)*x.qty,0);const ship=!sub||sub>=FREE_OVER?0:SHIPPING;return{sub,ship,total:sub+ship}}
