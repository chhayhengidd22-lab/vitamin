/* UTILS — shared state, DOM helpers, escaping, toast, currency formatting. */
let cart=[],cat='all',tab='dash',edit=null,authed=(()=>{try{return sessionStorage.getItem('kroma_auth')=='1'}catch(e){return false}})();
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=id=>db.p.find(p=>p.id==id)||{n:'(លុបហើយ)',pr:0,c:'shirt'};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const svg=(c,col)=>`<svg viewBox="0 0 100 100"><path d="${PATH[c]||PATH.shirt}" fill="${esc(col)}"/><path d="${PATH[c]||PATH.shirt}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/></svg>`;
let cur='USD';try{cur=localStorage.getItem('kroma_cur')||'USD'}catch(e){}
const money=n=>{let v=Number(n)*(RATES[cur]||1);if(cur=='KHR')v=Math.round(v/100)*100;return new Intl.NumberFormat('en-US',{style:'currency',currency:cur,currencyDisplay:'narrowSymbol',maximumFractionDigits:cur=='KHR'?0:2}).format(v)};
const total=o=>o.it.reduce((a,i)=>a+(i.pr??P(i.id).pr)*i.q,0);   // uses price at time of purchase
const pimg=p=>p.img?`<img src="${p.img}" alt="${esc(p.n)}">`:svg(p.c,p.col);
