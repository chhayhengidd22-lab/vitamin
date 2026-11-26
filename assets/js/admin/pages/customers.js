/* PAGE: Customers — built from orders (grouped by phone), CSV export. */
const custs = () => {
  const m = {};
  db.o
    .filter(o => o.s != CANC)
    .forEach(o => {
      const c = m[o.ph] || (m[o.ph] = { ph: o.ph, nm: o.nm, ad: o.ad || '', n: 0, sp: 0, last: 0 });
      c.n++;
      c.sp += total(o);
      if ((o.d || 0) >= c.last) {
        c.last = o.d || 0;
        c.nm = o.nm;
        c.ad = o.ad || c.ad;
      }
    });
  return Object.values(m).sort((a, b) => b.sp - a.sp);
};

PAGES.cus = () => {
  const q = S.q.toLowerCase();
  const l = custs().filter(c => (c.nm + ' ' + c.ph).toLowerCase().includes(q));
  const [rows, n] = slice(l);
  return (
    sbar(`<button class="btn ghost sm" data-act="ccsv">${t('exportcsv')}</button>`) +
    `<div class="panel tw">${
      rows.length
        ? `<table><tr><th>${t('name')}</th><th>${t('phone')}</th><th>${t('addr')}</th><th>${t('nOrders')}</th><th>${t('spent')}</th><th>${t('lastOrder')}</th></tr>${rows
            .map(
              c =>
                `<tr><td>${esc(c.nm)}</td><td>${esc(c.ph)}</td><td>${esc(c.ad)}</td><td>${c.n}</td><td>${money(c.sp)}</td><td>${fmtD(c.last)}</td></tr>`
            )
            .join('')}</table>`
        : `<p class="empty">${t('empty')}</p>`
    }</div>` +
    pager(n)
  );
};

ACTS.ccsv = () =>
  download('customers.csv', csv([['Name', 'Phone', 'Address', 'Orders', 'Spent (USD)'], ...custs().map(c => [c.nm, c.ph, c.ad, c.n, c.sp.toFixed(2)])]), 'text/csv');
