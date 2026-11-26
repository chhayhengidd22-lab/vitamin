/* UTILS — shared state, wishlist, reviews, recent orders, KHQR generator, formatting. */
let cart = [];
let cat = 'all';
let tab = 'dash';
let edit = null;
let onlySaved = false;
let promoCode = '';
let payMethod = 'COD';
let lastOrder = null;
let heroSlide = 0;
let authed = (() => {
  try { return sessionStorage.getItem('kroma_auth') == '1'; } catch (e) { return false; }
})();

let wish = [];
try {
  wish = JSON.parse(localStorage.getItem('kroma_wish') || '[]');
  if (!Array.isArray(wish)) wish = [];
} catch (e) { wish = []; }
const saveWish = () => {
  try { localStorage.setItem('kroma_wish', JSON.stringify(wish)); } catch (e) {}
};
const isWished = id => wish.includes(+id);

let myOrderIds = [];
try {
  myOrderIds = JSON.parse(localStorage.getItem('kroma_my_orders') || '[]');
  if (!Array.isArray(myOrderIds)) myOrderIds = [];
} catch (e) { myOrderIds = []; }
const pushMyOrder = id => {
  myOrderIds = [id, ...myOrderIds.filter(x => x != id)].slice(0, 8);
  try { localStorage.setItem('kroma_my_orders', JSON.stringify(myOrderIds)); } catch (e) {}
};

const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = id => db.p.find(p => p.id == id) || { n: '(លុបហើយ)', pr: 0, c: 'shirt', col: '#12163F', st: 0, mat: '', desc: '' };

const STUDIO_BY_ID = {
  1: '/assets/images/kroma_prod_shirt_1795712519898.jpg',
  2: '/assets/images/kroma_prod_shirt_crimson_1795713223988.jpg',
  3: '/assets/images/kroma_prod_pants_1795712519872.jpg',
  4: '/assets/images/kroma_prod_shorts_summer_1795713224350.jpg',
  5: '/assets/images/kroma_prod_dress_1795712520083.jpg',
  6: '/assets/images/kroma_prod_dress_krama_1795713226545.jpg',
  7: '/assets/images/kroma_prod_coat_1795712520957.jpg',
  8: '/assets/images/kroma_prod_coat_denim_1795713226829.jpg'
};

const STUDIO_IMG = {
  shirt: '/assets/images/kroma_prod_shirt_1795712519898.jpg',
  pants: '/assets/images/kroma_prod_pants_1795712519872.jpg',
  dress: '/assets/images/kroma_prod_dress_1795712520083.jpg',
  coat: '/assets/images/kroma_prod_coat_1795712520957.jpg'
};

const toast = t => {
  const e = $('#toast');
  if (!e) return;
  e.textContent = typeof tr === 'function' ? tr(t) : t;
  e.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.classList.remove('on'), 2400);
};

const svg = (c, col) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${PATH[c] || PATH.shirt}" fill="${esc(col || '#232A7A')}"/><path d="${PATH[c] || PATH.shirt}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/></svg>`;

let cur = 'USD';
try { cur = localStorage.getItem('kroma_cur') || 'USD'; } catch (e) {}

const money = (n, forceCur) => {
  const target = forceCur || cur;
  let v = Number(n) * (RATES[target] || 1);
  if (target == 'KHR') v = Math.round(v / 100) * 100;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: target,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: target == 'KHR' ? 0 : 2
  }).format(v);
};

const subtotal = o => o.it.reduce((a, i) => a + (i.pr ?? P(i.id).pr) * i.q, 0);
const total = o => Math.max(0, subtotal(o) - (o.disc || 0) + (o.ship || 0));
const pimgUrl = p => p.img || STUDIO_BY_ID[p.id] || STUDIO_IMG[p.c] || '';
const pimg = p => {
  const u = pimgUrl(p);
  return u
    ? `<img src="${esc(u)}" alt="${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer">`
    : svg(p.c, p.col);
};

const productReviews = pid => (db.r || []).filter(r => r.pid == pid);
const avgRating = pid => {
  const list = productReviews(pid);
  if (!list.length) return null;
  const avg = list.reduce((a, r) => a + Number(r.rt || 5), 0) / list.length;
  return { avg: avg.toFixed(1), count: list.length };
};

const khqrSvg = (seedStr = 'KROMA') => {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) h = Math.imul(h ^ seedStr.charCodeAt(i), 16777619);
  const cells = [];
  const N = 13;
  const isFinder = (r, c) =>
    (r < 4 && c < 4) || (r < 4 && c >= N - 4) || (r >= N - 4 && c < 4);
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (isFinder(r, c)) {
        const edge = r === 0 || c === 0 || r === 3 || c === 3 || r === N - 1 || c === N - 1 || r === N - 4 || c === N - 4;
        const center = (r === 1 || r === 2 || r === N - 3 || r === N - 2) && (c === 1 || c === 2 || c === N - 3 || c === N - 2);
        if (edge || center) cells.push(`<rect x="${c * 6}" y="${r * 6}" width="6" height="6" fill="#12163F"/>`);
      } else {
        h = Math.imul(h ^ (r * 31 + c), 16777619);
        if ((h >>> 0) % 2 === 0) cells.push(`<rect x="${c * 6}" y="${r * 6}" width="6" height="6" fill="#12163F"/>`);
      }
    }
  }
  return `<svg viewBox="0 0 ${N * 6} ${N * 6}" width="92" height="92" aria-label="ABA KHQR Code" style="background:#fff;padding:6px;border:1px solid var(--line);border-radius:2px">${cells.join('')}</svg>`;
};

const formatOrderText = o => {
  const lines = [
    `KROMA Order #${o.id}`,
    `Customer: ${o.nm} (${o.ph})`,
    `Delivery: ${o.city || 'Phnom Penh'} - ${o.ad || ''}`,
    `Payment: ${o.pay || 'COD'}`,
    ...o.it.map(i => `- ${P(i.id).n} [${i.sz}${i.col ? ' ' + i.col : ''}] x${i.q} = ${money((i.pr ?? P(i.id).pr) * i.q, 'USD')}`),
    `Total: ${money(total(o), 'USD')} (${money(total(o), 'KHR')})`
  ];
  return lines.join('\n');
};
