/* PAGE: Orders — filter/search, detail + invoice print, status workflow (cancel restocks, un-cancel deducts). */
PAGES.ord = () => {
  const q = S.q.toLowerCase();
  const l = db.o
    .filter(o => (S.ost == 'all' || o.s == S.ost) && (o.id + ' ' + o.nm + ' ' + o.ph).toLowerCase().includes(q))
    .sort((a, b) => (b.d || 0) - (a.d || 0));
  const [rows, n] = slice(l);
  return (
    sbar(sel('ost', [['all', t('all')], ...STATUS.map(s => [s, sl(s)])], S.ost)) +
    `<div class="panel tw">${
      rows.length
        ? `<table><tr><th>${t('ordno')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('status')}</th><th></th></tr>${rows
            .map(
              o =>
                `<tr><td>#${o.id}</td><td>${fmtD(o.d)}</td><td>${esc(o.nm)}<br><small class="mut">${esc(o.ph)}</small></td><td>${money(total(o))}</td><td><select class="in" style="margin:0;padding:.25rem .4rem;font-size:.82rem;width:auto" data-chg="orow" data-id="${o.id}">${STATUS.map(s => `<option value="${s}" ${o.s == s ? 'selected' : ''}>${sl(s)}</option>`).join('')}</select></td><td class="acts"><button class="btn ghost sm" data-act="oview" data-v="${o.id}">${t('view')}</button></td></tr>`
            )
            .join('')}</table>`
        : `<p class="empty">${t('empty')}</p>`
    }</div>` +
    pager(n)
  );
};

function setStatus(id, s) {
  const o = db.o.find(x => x.id == id);
  if (!o || o.s == s) return;
  const adj = k =>
    o.it.forEach(i => {
      const p = db.p.find(x => x.id == i.id);
      if (p) p.st = Math.max(0, p.st + k * i.q);
    });
  if (s == CANC) adj(1);
  else if (o.s == CANC) adj(-1);
  audit('order status', `#${o.id}: ${ST[o.s]} → ${ST[s]}`);
  o.s = s;
  save();
}

function orderView(id) {
  const o = db.o.find(x => x.id == id);
  if (!o) return;
  modal(`<div class="pa"><h3>${t('odetail')} #${o.id}</h3><p>${fmtD(o.d)} · ${esc(o.pay || 'COD')}<br><b>${esc(o.nm)}</b> · ${esc(o.ph)}<br>${esc(o.city ? o.city + ' — ' : '')}${esc(o.ad || '')}</p>
  <table><tr><th>${t('name')}</th><th>${t('size')}</th><th>${t('qty')}</th><th>${t('price')}</th></tr>${o.it
    .map(i => {
      const p = P(i.id);
      return `<tr><td>${esc(p.n)}</td><td>${i.sz || '-'}</td><td>${i.q}</td><td>${money((i.pr ?? p.pr) * i.q)}</td></tr>`;
    })
    .join('')}${o.disc ? `<tr><td colspan="3">${t('disc')}</td><td>−${money(o.disc)}</td></tr>` : ''}${o.ship ? `<tr><td colspan="3">${t('shipfee')}</td><td>${money(o.ship)}</td></tr>` : ''}<tr><th colspan="3">${t('total')}</th><th>${money(total(o))}</th></tr></table></div>
  <div class="mact noprint"><select class="in" data-chg="ostat" data-id="${o.id}">${STATUS.map(s => `<option value="${s}" ${o.s == s ? 'selected' : ''}>${sl(s)}</option>`).join('')}</select><button class="btn ghost sm" data-act="oprint">${t('print')}</button><button class="btn red sm" data-act="mclose">${t('close')}</button></div>`);
}

CHG.ost = v => { S.ost = v; S.pg = 1; drawPage(); };
CHG.orow = (v, el) => { setStatus(+el.dataset.id, v); drawPage(); toast(t('saved')); };
CHG.ostat = (v, el) => { setStatus(+el.dataset.id, v); drawPage(); orderView(+el.dataset.id); toast(t('saved')); };
ACTS.oview = v => orderView(+v);
ACTS.oprint = () => window.print();
