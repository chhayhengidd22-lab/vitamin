import {t,getLang} from '../core/i18n.js';

const STUDIO={
 1:'assets/images/prod_vitamin_c_1795710232568.jpg',
 2:'assets/images/prod_vitamin_d3_1795710232536.jpg',
 3:'assets/images/prod_omega_3_1795710233985.jpg',
 4:'assets/images/prod_omega_3_1795710233985.jpg',
 5:'assets/images/prod_wellness_elixir_1795710233370.jpg',
 6:'assets/images/prod_wellness_elixir_1795710233370.jpg',
 7:'assets/images/prod_wellness_elixir_1795710233370.jpg',
 8:'assets/images/prod_vitamin_d3_1795710232536.jpg'
};
const CAT_IMG={
 vitamins:'assets/images/prod_vitamin_c_1795710232568.jpg',
 minerals:'assets/images/prod_omega_3_1795710233985.jpg',
 oils:'assets/images/prod_omega_3_1795710233985.jpg',
 protein:'assets/images/prod_wellness_elixir_1795710233370.jpg',
 wellness:'assets/images/prod_wellness_elixir_1795710233370.jpg'
};

export function productImg(p){
 return (p.images&&p.images[0])||p.img||STUDIO[p.id]||CAT_IMG[p.cat]||'assets/images/prod_vitamin_c_1795710232568.jpg';
}

export function productCard(p){
 const l=getLang(),a=document.createElement('article');
 a.className='card';

 const thLink=document.createElement('a');
 thLink.href='product.html?id='+p.id;
 thLink.className='thumb';
 const im=document.createElement('img');
 im.src=productImg(p);
 im.alt=p.name[l];
 im.loading='lazy';
 im.referrerPolicy='no-referrer';
 thLink.append(im);

 const meta=document.createElement('div');
 meta.className='card-meta';
 const cat=document.createElement('span');
 cat.className='card-cat';
 cat.textContent=p.cat;
 const sep=document.createElement('span');
 sep.setAttribute('aria-hidden','true');
 sep.textContent='·';
 const stock=document.createElement('span');
 stock.textContent=t(p.stock>0?'instock':'out');
 meta.append(cat,sep,stock);
 if(p.boost&&p.stock>0){
  const sep2=document.createElement('span');
  sep2.setAttribute('aria-hidden','true');
  sep2.textContent='·';
  const nw=document.createElement('span');
  nw.textContent=t('mq.badge');
  meta.append(sep2,nw);
 }

 const n=document.createElement('h3'),ln=document.createElement('a');
 ln.textContent=p.name[l];
 ln.href='product.html?id='+p.id;
 n.append(ln);

 const d=document.createElement('p');
 d.className='card-desc';
 d.textContent=(p.desc||{})[l]||'';

 const foot=document.createElement('div');
 foot.className='card-foot';

 const pr=document.createElement('p');
 pr.className='price';
 const cur=document.createElement('strong');
 cur.textContent='$'+(p.sale??p.price).toFixed(2);
 pr.append(cur);
 if(p.sale){
  const o=document.createElement('del');
  o.textContent='$'+p.price.toFixed(2);
  pr.append(o);
 }

 const b=document.createElement('button');
 b.className='btn btn-sm';
 b.type='button';
 b.textContent=t('add');
 b.disabled=p.stock<=0;
 b.dataset.add=p.id;

 foot.append(pr,b);
 a.append(thLink,meta,n,d,foot);
 return a;
}
