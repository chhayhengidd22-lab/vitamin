/* ADMIN ENTRY — runs last. Admin always shows USD. Auto sign-out after 30 min idle. */
const TITLE = { km: 'KROMA Admin', en: 'KROMA Admin' };
cur = 'USD';
restore();

function route(k) {
  applyLang(TITLE);
  admin();
  if (k !== true) scrollTo(0, 0);
  tx();
}

setInterval(() => {
  if (!me) return;
  try {
    const s = JSON.parse(sessionStorage.getItem(SK));
    if (!s || s.exp < Date.now()) {
      logout('session expired');
      route(true);
      toast(t('expired'));
    }
  } catch (e) {}
}, 15000);

route();
