/* PAGE: Activity log — who did what and when (logins, edits, status changes). */
PAGES.log = () => {
  const l = jget(LK, []).filter(e => (e.u + ' ' + e.a + ' ' + e.d).toLowerCase().includes(S.q.toLowerCase()));
  const [rows, n] = slice(l);
  return (
    sbar(me.role == 'owner' ? `<button class="btn ghost sm" data-act="lclr">${t('clearlog')}</button>` : '') +
    `<div class="panel tw">${
      rows.length
        ? `<table><tr><th>${t('time')}</th><th>${t('who')}</th><th>${t('what')}</th><th>${t('detail')}</th></tr>${rows
            .map(e => `<tr><td>${fmtD(e.t)}</td><td>${esc(e.u)}</td><td>${esc(e.a)}</td><td>${esc(e.d)}</td></tr>`)
            .join('')}</table>`
        : `<p class="empty">${t('empty')}</p>`
    }</div>` +
    pager(n)
  );
};

ACTS.lclr = () => {
  if (!confirm(t('confirmDel'))) return;
  jset(LK, []);
  audit('log cleared');
  drawPage();
};
