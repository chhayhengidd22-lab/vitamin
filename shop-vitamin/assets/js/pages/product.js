import {mountShell,toast,updateCount} from '../components/shell.js';
import {productImg} from '../components/product-card.js';
import {loadProducts} from '../core/products.js';
import {add} from '../core/cart.js';
import {t,getLang} from '../core/i18n.js';
import {mk} from '../admin/data.js';
import {load,save} from '../admin/modules.js';
import {store} from '../core/storage.js';

let cur=0;
function gallery(p,l){
 const g=mk('div','','gallery');
 const im=p.images&&p.images.length?p.images:(p.img?[p.img]:[productImg(p)]);
 const main=new Image();
 main.src=im[Math.min(cur,im.length-1)];
 main.alt=p.name[l];
 main.referrerPolicy='no-referrer';
 main.className='gmain';
 g.append(main);
 if(im.length>1){
  const row=mk('div','','gthumbs');
  im.forEach((src,i)=>{
   const b=mk('button','','gt');
   b.type='button';
   b.dataset.gi=i;
   b.setAttribute('aria-label',p.name[l]+' '+(i+1));
   if(i===Math.min(cur,im.length-1))b.setAttribute('aria-current','true');
   const ti=new Image();
   ti.src=src;
   ti.alt='';
   ti.referrerPolicy='no-referrer';
   b.append(ti);
   row.append(b);
  });
  g.append(row);
 }
 return g;
}

await mountShell();
const ps=await loadProducts(),id=+new URLSearchParams(location.search).get('id'),p=ps.find(x=>x.id===id),box=document.getElementById('detail');

function renderReviews(){
 const sec=mk('section','','reviews-sec');
 const listCol=mk('div');
 listCol.append(mk('h2',t('p.reviews')));
 const revs=load('reviews').filter(r=>r.approved&&(r.product===p.name.en||r.product===p.name.km));
 if(!revs.length){
  listCol.append(mk('p',t('p.no_rev'),'tag'));
 }else{
  revs.forEach(r=>{
   const it=mk('div','','rev-item');
   const hd=mk('div','','rev-head');
   const n=Math.max(1,Math.min(5,Number(r.rating)||5));
   hd.append(mk('strong',r.author),mk('span','★'.repeat(n)+'☆'.repeat(5-n),'rev-stars'));
   it.append(hd,mk('p',r.comment,'tag'));
   listCol.append(it);
  });
 }

 const formCol=mk('div','','form-panel');
 formCol.append(mk('h3',t('p.rev_add')));
 const f=document.createElement('form');
 f.style.cssText='display:grid;gap:.75rem;margin-top:.75rem';
 const s=store.get('session');
 const mkField=(lblKey,el)=>{
  const l=mk('label');
  l.append(mk('span',t(lblKey)),el);
  return l;
 };
 const authIn=document.createElement('input');authIn.name='author';authIn.required=true;authIn.value=s?.name||'';authIn.style.width='100%';
 const rateSel=document.createElement('select');rateSel.name='rating';rateSel.style.width='100%';
 [5,4,3,2,1].forEach(n=>rateSel.append(new Option('★'.repeat(n)+' ('+n+')',String(n))));
 const msgIn=document.createElement('textarea');msgIn.name='comment';msgIn.rows=3;msgIn.required=true;msgIn.style.width='100%';
 const status=mk('p','','tag');status.setAttribute('role','status');
 const btn=mk('button',t('p.rev_send'),'btn btn-sm');
 f.append(mkField('fl.author',authIn),mkField('fl.rating',rateSel),mkField('fl.comment',msgIn),status,btn);
 f.addEventListener('submit',e=>{
  e.preventDefault();
  const author=authIn.value.trim(),comment=msgIn.value.trim();
  if(!author||!comment)return;
  const all=load('reviews');
  save('reviews',[...all,{id:Date.now(),product:p.name.en||p.name.km,author,rating:+rateSel.value,comment,approved:false}]);
  f.reset();
  if(s?.name)authIn.value=s.name;
  status.style.color='var(--green)';
  status.textContent=t('p.rev_ok');
 });
 formCol.append(f);
 sec.append(listCol,formCol);
 return sec;
}

function render(){
 box.replaceChildren();
 if(!p){box.append(mk('p',t('p.nf')));return}
 const l=getLang();
 const wrap=mk('div','','pdp-grid');
 const info=mk('div','','pdp-info');

 const meta=mk('div','','card-meta');
 meta.style.marginBottom='.6rem';
 meta.append(mk('span',p.cat,'card-cat'),mk('span','·'),mk('span',t(p.stock>0?'instock':'out')));

 const price=mk('p','','price pdp-price');
 price.append(mk('strong','$'+(p.sale??p.price).toFixed(2)));
 if(p.sale)price.append(mk('del','$'+p.price.toFixed(2)));

 const row=mk('div','','pdp-actions');
 const a=mk('button',t('add'),'btn'),b=mk('a',t('p.buy'),'btn btn-ghost');
 a.type='button';
 a.dataset.add=p.id;
 a.disabled=p.stock<=0;
 b.href='checkout.html';
 b.dataset.add=p.id;
 row.append(a,b);

 const specs=mk('div','','pdp-specs');
 const addSpec=(titleKey,val)=>{
  if(!val)return;
  const s=mk('div','','pdp-spec');
  s.append(mk('h2',t(titleKey)),mk('p',val));
  specs.append(s);
 };
 addSpec('p.ing',(p.ingredients||{})[l]||'');
 addSpec('p.use',(p.use||{})[l]||'');
 addSpec('p.warn',(p.warning||{})[l]||'');

 const mreg=[((p.maker||{})[l]||''),((p.reg||{})[l]||'')].filter(Boolean).join(' · ');
 if(mreg)specs.append(mk('p',mreg,'tag'));

 info.append(meta,mk('h1',p.name[l]),mk('p',(p.desc||{})[l]||''),price,row,specs);
 wrap.append(gallery(p,l),info);
 box.append(wrap,renderReviews());
}

box.addEventListener('click',e=>{
 const gt=e.target.closest('[data-gi]');
 if(gt){cur=+gt.dataset.gi;render();return}
 const d=e.target.dataset.add;
 if(d&&!e.target.disabled){add(+d);updateCount();if(e.target.tagName==='BUTTON')toast('added')}
});
render();
document.addEventListener('langchange',render);
