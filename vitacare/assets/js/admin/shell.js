import {initI18n,setLang,getLang} from '../core/i18n.js';

const groups=[
 {g:'Overview',links:[['index.html','a.dash'],['reports.html','m.reports']]},
 {g:'Catalog',links:[['products.html','a.products'],['categories.html','m.categories'],['inventory.html','m.inventory'],['reviews.html','m.reviews']]},
 {g:'Sales',links:[['orders.html','a.orders'],['customers.html','m.customers'],['payments.html','m.payments'],['shipping.html','m.shipping']]},
 {g:'Marketing',links:[['promotions.html','m.promotions'],['coupons.html','m.coupons'],['banners.html','m.banners'],['blog.html','m.blog']]},
 {g:'System',links:[['users.html','m.users'],['settings.html','m.settings']]}
];

export async function mountAdmin(){
 const here=location.pathname.split('/').pop()||'index.html';
 const navHtml=groups.map(sec=>`<div class="side-group">${sec.g}</div>`+sec.links.map(([h,k])=>`<a href="${h}" data-i18n="${k}" ${h===here?'aria-current="page"':''}></a>`).join('')).join('');
 document.getElementById('side').innerHTML=`<a class="logo" href="index.html">VitaCare</a>${navHtml}`;
 document.getElementById('top').innerHTML=`<span class="tag" data-i18n="a.sample"></span>
<div class="adm-top-actions">
<a href="../index.html" class="btn btn-ghost btn-sm" data-i18n="a.shop"></a>
<div class="lang" role="group" aria-label="Language"><button type="button" data-l="km">ខ្មែរ</button><button type="button" data-l="en">EN</button></div>
</div>`;
 document.querySelector('.lang').addEventListener('click',e=>{if(e.target.dataset.l)setLang(e.target.dataset.l)});
 const sync=()=>document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===getLang()));
 document.addEventListener('langchange',sync);
 await initI18n();
 sync();
}
