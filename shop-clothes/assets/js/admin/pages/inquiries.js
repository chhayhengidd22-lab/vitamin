/* PAGE: Inquiries — view customer contact/custom-sizing messages, mark replied, delete. */
PAGES.msg = () => {
  const q = S.q.toLowerCase();
  const list = (db.inq || []).filter(m => (m.nm + ' ' + m.ph + ' ' + m.subj + ' ' + m.msg).toLowerCase().includes(q));
  const [rows, n] = slice(list);
  return (
    sbar() +
    `<div class="panel tw">${
      rows.length
        ? `<table><tr><th>${t('date')}</th><th>${t('customer')}</th><th>${t('subj')}</th><th>${t('status')}</th><th></th></tr>${rows
            .map(
              m =>
                `<tr><td>${fmtD(m.d)}</td><td>${esc(m.nm)}<br><small class="mut">${esc(m.ph)}</small></td><td><b>${esc(m.subj)}</b><br><small class="mut">${esc(m.msg)}</small></td><td>${
                  m.st == 'បានឆ្លើយ' ? badge(t('replied'), 'ok') : badge(t('unread'), 'info')
                }</td><td class="acts"><button class="btn ghost sm" data-act="mmark" data-v="${m.id}">${m.st == 'បានឆ្លើយ' ? t('unread') : t('replied')}</button> <button class="btn ghost sm" data-act="mdel" data-v="${m.id}">${t('del')}</button></td></tr>`
            )
            .join('')}</table>`
        : `<p class="empty">${t('empty')}</p>`
    }</div>` +
    pager(n)
  );
};

ACTS.mmark = v => {
  const m = (db.inq || []).find(x => x.id == +v);
  if (!m) return;
  m.st = m.st == 'បានឆ្លើយ' ? 'ថ្មី' : 'បានឆ្លើយ';
  audit('inquiry updated', m.nm);
  save();
  drawPage();
  toast(t('saved'));
};

ACTS.mdel = v => {
  if (!confirm(t('confirmDel'))) return;
  db.inq = (db.inq || []).filter(x => x.id != +v);
  audit('inquiry deleted', v);
  save();
  drawPage();
  toast(t('deleted'));
};
