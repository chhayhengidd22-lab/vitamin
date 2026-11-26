import {initI18n,setLang,getLang,t} from '../core/i18n.js';
import {count} from '../core/cart.js';
import {store} from '../core/storage.js';
import {load} from '../admin/modules.js';

export function updateCount(bump=true){
 const el=document.getElementById('cart-count');
 if(!el)return;
 const n=count();
 el.textContent=n>0?' ('+n+')':'';
 if(bump&&n>0){
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
 }
}

export function toast(key){
 document.querySelector('.toast')?.remove();
 const d=document.createElement('div');
 d.className='toast';
 d.setAttribute('role','status');
 d.textContent=t(key);
 document.body.append(d);
 setTimeout(()=>d.remove(),2200);
}

export async function mountShell(){
 const s=store.get('settings',{sitename:'VitaCare',phone:'',email:'',address:''});
 if(s.bg){
  const ov=(s.overlay??88)/100;
  document.body.style.backgroundImage=`linear-gradient(rgba(250,249,246,${ov}),rgba(250,249,246,${ov})),url("${s.bg}")`;
  document.body.style.backgroundSize='cover';
  document.body.style.backgroundAttachment='fixed';
  document.body.style.backgroundPosition='center';
 }
 const session=store.get('session');
 const here=location.pathname.split('/').pop()||'index.html';
 const top=document.getElementById('shell-top');
 const banner=load('banners').find(b=>b.active);
 if(top){
  const navLinks=[
   ['index.html','nav.home'],
   ['products.html','nav.products'],
   ['categories.html','cu.cats'],
   ['promotions.html','cu.promos'],
   ['blog.html','cu.blog']
  ];
  top.innerHTML=`<div class="topbar"><span id="top-msg" data-i18n="demo"></span></div>
<header class="site-header"><div class="container">
<a class="logo" href="index.html"></a>
<nav id="main-nav" aria-label="Main">
${navLinks.map(([h,k])=>`<a href="${h}" data-i18n="${k}" ${h===here?'aria-current="page"':''}></a>`).join('')}
<a class="mobile-only" href="orders.html" data-i18n="nav.orders"></a>
<a class="mobile-only" href="admin/index.html" data-i18n="a.brand"></a>
<a class="mobile-only" href="${session?'profile.html':'login.html'}" data-i18n="${session?'nav.account':'nav.login'}"></a>
</nav>
<div class="header-actions">
<div class="lang" role="group" aria-label="Language"><button type="button" data-l="km">ខ្មែរ</button><button type="button" data-l="en">EN</button></div>
<a class="nav-action" href="orders.html" data-i18n="nav.orders"></a>
<a class="nav-action" href="admin/index.html" data-i18n="a.brand"></a>
<a class="nav-action" href="${session?'profile.html':'login.html'}" data-i18n="${session?'nav.account':'nav.login'}"></a>
<a class="nav-cart" href="cart.html"><span data-i18n="nav.cart"></span><span id="cart-count"></span></a>
<button type="button" id="menu-toggle" class="menu-btn" aria-expanded="false" aria-controls="main-nav">Menu</button>
</div>
</div></header>`;
  top.querySelector('.logo').textContent=s.sitename||'VitaCare';
  top.querySelector('.lang').addEventListener('click',e=>{if(e.target.dataset.l)setLang(e.target.dataset.l)});
  const mb=top.querySelector('#menu-toggle'),nav=top.querySelector('#main-nav');
  if(mb&&nav){
   mb.addEventListener('click',()=>{const open=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(open))});
  }
 }
 const bot=document.getElementById('shell-bottom');
 if(bot){
  bot.innerHTML=`<footer class="site-footer"><div class="container">
<div class="footer-grid">
<div>
<p style="font-family:var(--head);font-size:1.25rem;font-weight:700;color:var(--ink);margin-bottom:.5rem" id="foot-brand"></p>
<p class="tag" data-i18n="note"></p>
<p class="tag" id="foot-info" style="margin-top:.6rem"></p>
</div>
<div class="footer-links">
<strong style="color:var(--ink);font-size:.85rem;margin-bottom:.25rem" data-i18n="nav.products"></strong>
<a href="products.html" data-i18n="nav.products"></a>
<a href="categories.html" data-i18n="cu.cats"></a>
<a href="promotions.html" data-i18n="cu.promos"></a>
<a href="blog.html" data-i18n="cu.blog"></a>
<a href="orders.html" data-i18n="nav.orders"></a>
</div>
<div class="footer-links">
<strong style="color:var(--ink);font-size:.85rem;margin-bottom:.25rem" data-i18n="f.about"></strong>
<a href="about.html" data-i18n="f.about"></a>
<a href="faq.html" data-i18n="f.faq"></a>
<a href="contact.html" data-i18n="f.contact"></a>
<a href="privacy.html" data-i18n="f.privacy"></a>
<a href="terms.html" data-i18n="f.terms"></a>
<a href="admin/index.html" data-i18n="a.brand"></a>
</div>
</div>
<div class="footer-bottom">
<span data-i18n="footer"></span>
<span data-i18n="demo"></span>
</div>
</div></footer>`;
  bot.querySelector('#foot-brand').textContent=s.sitename||'VitaCare';
  const info=[s.phone,s.email,s.address].filter(Boolean).join(' · ');
  const fi=bot.querySelector('#foot-info');
  if(info)fi.textContent=info;else fi.remove();
 }
 const syncBanner=()=>{
  const el=document.getElementById('top-msg');
  if(!el||!banner)return;
  const a=document.createElement('a');
  a.href=banner.link||'products.html';
  a.textContent=(banner.title&&banner.title[getLang()])||'';
  a.style.cssText='color:#fff;text-decoration:underline;text-underline-offset:3px';
  el.replaceChildren(a);
 };
 const sync=()=>document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===getLang()));
 document.addEventListener('langchange',()=>{sync();syncBanner()});
 await initI18n();
 sync();
 syncBanner();
 updateCount(false);
}
