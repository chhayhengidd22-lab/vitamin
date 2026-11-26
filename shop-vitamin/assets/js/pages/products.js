import {mountShell,toast,updateCount} from '../components/shell.js';
import {loadProducts} from '../core/products.js';
import {productCard} from '../components/product-card.js';
import {add} from '../core/cart.js';
import {t,getLang} from '../core/i18n.js';
import {load} from '../admin/modules.js';

await mountShell();
const items=await loadProducts(),cats=load('categories');
const q=document.getElementById('q'),cat=document.getElementById('cat'),sort=document.getElementById('sort'),grid=document.getElementById('grid');
const initCat=new URLSearchParams(location.search).get('cat')||'';

function fillCats(){
 const cur=cat.value||initCat;
 const l=getLang();
 const opts=[['',t('all')],...cats.map(c=>[c.slug,c.name[l]||c.slug])];
 cat.replaceChildren(...opts.map(([v,txt])=>{const o=document.createElement('option');o.value=v;o.textContent=txt;return o}));
 cat.value=cur;
}

function render(){
 const term=q.value.trim().toLowerCase(),c=cat.value,s=sort.value;
 let list=items.filter(p=>(!c||p.cat===c)&&(!term||Object.values(p.name).some(n=>n.toLowerCase().includes(term))||Object.values(p.desc||{}).some(d=>d.toLowerCase().includes(term))));
 if(s==='low')list=[...list].sort((a,b)=>(a.sale??a.price)-(b.sale??b.price));
 if(s==='high')list=[...list].sort((a,b)=>(b.sale??b.price)-(a.sale??a.price));
 if(list.length)grid.replaceChildren(...list.map(productCard));
 else{const p=document.createElement('p');p.textContent=t('cu.none');grid.replaceChildren(p)}
}

fillCats();render();
q.addEventListener('input',render);
cat.addEventListener('change',render);
sort.addEventListener('change',render);
document.addEventListener('langchange',()=>{fillCats();render()});
grid.addEventListener('click',e=>{const id=e.target.dataset.add;if(id&&!e.target.disabled){add(+id);updateCount();toast('added')}});
