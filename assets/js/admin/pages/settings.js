/* PAGE: Settings — change own password (all roles); store config, ABA/Telegram, & data tools (owner only). */
PAGES.set = () => {
  const own = me.role == 'owner';
  const R = RATES;
  const SC = STORE_CFG;
  return (
    `<div class="two"><div class="panel"><b class="panel-title">${t('changepw')}</b><form data-form="pw">${F(t('curpw'), 'cur', 'password', 'current-password')}${F(t('newpw'), 'pw', 'password', 'new-password')}${F(t('pw2'), 'pw2', 'password', 'new-password')}<p class="err" id="err"></p><button class="btn red sm">${t('save')}</button></form></div>` +
    (own
      ? `<div class="panel"><b class="panel-title">${t('shipping')}</b><form data-form="cfg"><input class="in" name="fs" type="number" min="0" step="1" value="${FREE_SHIP}"><b style="display:block;margin-top:.85rem">${t('rates')}</b><div class="fg"><label>EUR<input class="in" name="eur" type="number" step="any" min="0" value="${R.EUR}"></label><label>THB<input class="in" name="thb" type="number" step="any" min="0" value="${R.THB}"></label><label>KHR<input class="in" name="khr" type="number" step="any" min="0" value="${R.KHR}"></label></div><b style="display:block;margin-top:.85rem">${t('storeinfo')}</b><div class="fg"><label>${t('phone')}<input class="in" name="phone" value="${esc(SC.phone)}"></label><label>${t('tguser')}<input class="in" name="telegram" value="${esc(SC.telegram)}"></label><label class="full">${t('addr')}<input class="in" name="addr" value="${esc(SC.addr)}"></label><label>${t('abaname')}<input class="in" name="abaName" value="${esc(SC.abaName)}"></label><label>${t('abano')}<input class="in" name="abaNo" value="${esc(SC.abaNo)}"></label></div><button class="btn red sm" style="margin-top:.85rem">${t('save')}</button></form></div>`
      : '<div></div>') +
    `</div>` +
    (own
      ? `<div class="panel"><b class="panel-title">${t('data')}</b><div class="tbar" style="margin-top:.6rem"><button class="btn ghost sm" data-act="dexp">${t('exportj')}</button><label class="btn ghost sm">${t('importj')}<input type="file" accept="application/json" data-chg="dimp" hidden></label><button class="btn ghost sm" data-act="dcp">${t('exportp')}</button><button class="btn ghost sm" data-act="dco">${t('exporto')}</button><span class="grow"></span><button class="btn ghost sm" data-act="drst">${t('reset')}</button></div></div>`
      : '')
  );
};

FORMS.pw = async fd => {
  const err = m => { $('#err').textContent = m; };
  if (!pwOk(fd.pw)) return err(t('pwrule'));
  if (fd.pw != fd.pw2) return err(t('pwmatch'));
  try {
    if ((await hashPw(fd.cur, me.salt)).hash != me.hash) return err(t('wrongcur'));
    Object.assign(me, await hashPw(fd.pw));
    saveUsers();
    audit('password changed');
    drawPage();
    toast(t('pwchanged'));
  } catch (e) {
    err(t('nocrypto'));
  }
};

FORMS.cfg = fd => {
  const rates = { EUR: +fd.eur, THB: +fd.thb, KHR: +fd.khr };
  if (+fd.fs < 0 || Object.values(rates).some(v => !(v > 0))) {
    toast(t('fillall'));
    return;
  }
  FREE_SHIP = +fd.fs;
  Object.assign(RATES, rates);
  Object.assign(STORE_CFG, {
    phone: (fd.phone || '').trim() || STORE_CFG.phone,
    telegram: (fd.telegram || '').trim().replace(/^@/, '') || STORE_CFG.telegram,
    addr: (fd.addr || '').trim() || STORE_CFG.addr,
    abaName: (fd.abaName || '').trim() || STORE_CFG.abaName,
    abaNo: (fd.abaNo || '').trim() || STORE_CFG.abaNo
  });
  jset('kroma_cfg', { freeShip: FREE_SHIP, rates: RATES, store: STORE_CFG });
  save();
  audit('settings saved');
  toast(t('saved'));
};

ACTS.dexp = () => {
  audit('data exported');
  download('kroma-data.json', JSON.stringify({ p: db.p, o: db.o, r: db.r, inq: db.inq }, null, 1), 'application/json');
};
ACTS.dcp = () =>
  download('products.csv', csv([['SKU', 'Name', 'Category', 'Price', 'Stock', 'Status'], ...db.p.map(p => [sku(p), p.n, p.c, p.pr, p.st, p.status || 'active'])]), 'text/csv');
ACTS.dco = () =>
  download(
    'orders.csv',
    csv([
      ['No', 'Date', 'Customer', 'Phone', 'City', 'Address', 'Payment', 'Items', 'Total', 'Status'],
      ...db.o.map(o => [
        o.id,
        fmtD(o.d),
        o.nm,
        o.ph,
        o.city || '',
        o.ad || '',
        o.pay || 'COD',
        o.it.map(i => P(i.id).n + ' (' + (i.sz || '-') + ') x' + i.q).join('; '),
        total(o).toFixed(2),
        ST[o.s] || o.s
      ])
    ]),
    'text/csv'
  );

CHG.dimp = (v, el) => {
  const f = el.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!Array.isArray(d.p) || !Array.isArray(d.o)) throw 0;
      db = normalizeDb(d);
      save();
      audit('data imported');
      drawPage();
      toast(t('imported'));
    } catch (e) {
      toast(t('badfile'));
    }
  };
  r.readAsText(f);
};

ACTS.drst = () => {
  if (!confirm(t('resetq'))) return;
  db = seed();
  save();
  audit('data reset');
  drawPage();
  toast(t('saved'));
};
