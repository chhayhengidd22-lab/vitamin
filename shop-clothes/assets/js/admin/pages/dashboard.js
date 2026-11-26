/* PAGE: Dashboard — KPIs, 7-day revenue chart, best sellers, recent orders, low stock. */
PAGES.dash = () => {
  const O = db.o.filter(o => o.s != CANC);
  const rev = O.reduce((a, o) => a + total(o), 0);
  const low = db.p.filter(p => p.st <= 3);
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - 6 + i);
    return +d;
  });
  const vals = days.map(d => O.filter(o => o.d >= d && o.d < d + 864e5).reduce((a, o) => a + total(o), 0));
  const mx = Math.max(1, ...vals);
  const bars = vals.map((v, i) => {
    const h = (v / mx) * 120;
    const x = 18 + i * 76;
    const dd = new Date(days[i]);
    return `<rect class="cb" x="${x}" y="${140 - h}" width="44" height="${h}" rx="2"/><text x="${x + 22}" y="${135 - h}">${v ? '$' + Math.round(v) : ''}</text><text x="${x + 22}" y="158">${dd.getDate()}/${dd.getMonth() + 1}</text>`;
  }).join('');

  const u = {};
  O.forEach(o => o.it.forEach(i => {
    const p = db.p.find(x => x.id == i.id);
    if (p) u[p.n] = (u[p.n] || 0) + i.q;
  }));
  const top = Object.entries(u).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const mt = Math.max(1, ...top.map(x => x[1]));
  const rec = db.o.slice().sort((a, b) => (b.d || 0) - (a.d || 0)).slice(0, 5);

  return `
  <div class="stats">
    <div class="stat"><b>${money(rev)}</b><small>${t('rev')}</small></div>
    <div class="stat"><b>${db.o.length}</b><small>${t('ords')}</small></div>
    <div class="stat"><b>${db.o.filter(o => o.s == STATUS[0]).length}</b><small>${t('newo')}</small></div>
    <div class="stat"><b>${new Set(O.map(o => o.ph)).size}</b><small>${t('custs')}</small></div>
    <div class="stat"><b>${low.length}</b><small>${t('low')}</small></div>
  </div>
  <div class="two">
    <div class="panel">
      <b class="panel-title">${t('last7')}</b>
      <svg class="chart" viewBox="0 0 560 170">${bars}</svg>
    </div>
    <div class="panel">
      <b class="panel-title">${t('top')}</b>
      ${top.map(([n, q]) => `<div class="bar"><em>${esc(n)}</em><div style="width:${(q / mt) * 100}%"></div><span>${q} ${t('units')}</span></div>`).join('') || `<p class="empty">${t('empty')}</p>`}
    </div>
  </div>
  <div class="two">
    <div class="panel tw">
      <b class="panel-title">${t('recent')}</b>
      <table>${rec.map(o => `<tr><td>#${o.id}</td><td>${esc(o.nm)}</td><td>${money(total(o))}</td><td>${badge(sl(o.s), BADGE[o.s] || 'info')}</td></tr>`).join('')}</table>
    </div>
    <div class="panel tw">
      <b class="panel-title">${t('low')}</b>
      <table>${low.map(p => `<tr><td>${thumb(p)}${esc(p.n)}</td><td>${badge(p.st, 'bad')}</td></tr>`).join('') || `<tr><td class="mut">${t('empty')}</td></tr>`}</table>
    </div>
  </div>`;
};
