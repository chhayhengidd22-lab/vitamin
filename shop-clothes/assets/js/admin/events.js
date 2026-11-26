/* ADMIN EVENTS — one delegated dispatcher. */
ACTS.lang = () => setLang(nextLang());
ACTS.tab = v => {
  S.tab = v;
  S.pg = 1;
  S.q = '';
  S.cf = 'all';
  S.sf = 'all';
  S.ost = 'all';
  admin();
};
ACTS.out = () => {
  logout();
  admin();
};
ACTS.pg = v => {
  S.pg += +v;
  drawPage();
};
ACTS.mclose = closeModal;

document.addEventListener('click', e => {
  if (e.target.id == 'amo') {
    closeModal();
    return;
  }
  const b = e.target.closest('[data-act]');
  if (!b || b.tagName == 'SELECT') return;
  touch();
  const f = ACTS[b.dataset.act];
  if (f) f(b.dataset.v, b);
});

document.addEventListener('submit', async e => {
  const f = FORMS[e.target.dataset.form];
  if (!f) return;
  e.preventDefault();
  touch();
  await f(Object.fromEntries(new FormData(e.target)), e.target);
});

document.addEventListener('change', e => {
  const s = e.target;
  const f = CHG[s.dataset.chg];
  if (f) {
    touch();
    f(s.value, s);
  }
});

CHG.q = v => {
  S.q = v;
  S.pg = 1;
  drawPage();
};

document.addEventListener('input', e => {
  const s = e.target;
  if (s.dataset.inp == 'q') {
    S.q = s.value;
    S.pg = 1;
    const p = s.selectionStart;
    drawPage();
    const n = $('#q');
    if (n) {
      n.focus();
      n.setSelectionRange(p, p);
    }
  }
});

document.addEventListener('keydown', e => {
  touch();
  if (e.key == 'Escape') closeModal();
});
