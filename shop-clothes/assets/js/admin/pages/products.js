/* PAGE: Products — search/filter/paginate, add/edit/delete, image upload + reset, draft status. */
let pImg = null;

PAGES.prod = () => {
  const q = S.q.toLowerCase();
  const l = db.p.filter(
    p =>
      (S.cf == 'all' || p.c == S.cf) &&
      (S.sf == 'all' || (p.status || 'active') == S.sf) &&
      (p.n + ' ' + sku(p)).toLowerCase().includes(q)
  );
  const [rows, n] = slice(l);
  return (
    sbar(
      sel('cf', [['all', t('all')], ...Object.entries(CATS)], S.cf) +
        sel('sf', [['all', t('all')], ['active', t('active')], ['draft', t('draft')]], S.sf) +
        `<button class="btn red sm" data-act="padd">+ ${t('addp')}</button>`
    ) +
    `<div class="panel tw">${
      rows.length
        ? `<table><tr><th>${t('name')}</th><th>${t('cat')}</th><th>${t('price')}</th><th>${t('stock')}</th><th>${t('status')}</th><th></th></tr>${rows
            .map(
              p =>
                `<tr><td>${thumb(p)}<span>${esc(p.n)}<br><small class="mut">${esc(sku(p))}</small></span></td><td>${CATS[p.c] || ''}</td><td>${money(p.pr)}</td><td class="acts"><button class="btn ghost sm" type="button" data-act="pst" data-v="${p.id}|-1">−</button> <span style="margin:0 .35rem">${p.st <= 3 ? badge(p.st, 'bad') : p.st}</span> <button class="btn ghost sm" type="button" data-act="pst" data-v="${p.id}|1">+</button></td><td>${p.status == 'draft' ? badge(t('draft'), 'warn') : badge(t('active'), 'ok')}</td><td class="acts"><button class="btn ghost sm" data-act="ped" data-v="${p.id}">${t('edit')}</button> <button class="btn ghost sm" data-act="pdel" data-v="${p.id}">${t('del')}</button></td></tr>`
            )
            .join('')}</table>`
        : `<p class="empty">${t('empty')}</p>`
    }</div>` +
    pager(n)
  );
};

function prodForm(id) {
  pImg = null;
  const p = db.p.find(x => x.id == id) || { n: '', c: 'shirt', pr: '', st: '', col: '#232A7A', status: 'active', sku: '', mat: '', desc: '' };
  const previewSrc = pimgUrl(p);
  modal(`<h3>${id ? t('editp') : t('addp')}</h3>
  <form data-form="product">
    <input type="hidden" name="id" value="${id || ''}">
    <div class="fg">
      <label class="full">${t('name')}<input class="in" name="n" value="${esc(p.n)}" required></label>
      <label>${t('sku')}<input class="in" name="sku" value="${esc(p.sku || '')}" placeholder="KR-001"></label>
      <label>${t('cat')}<select class="in" name="c">${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${p.c == k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>${t('price')}<input class="in" name="pr" type="number" min="0" step="0.5" value="${p.pr}" required></label>
      <label>${t('stock')}<input class="in" name="st" type="number" min="0" value="${p.st}" required></label>
      <label>${t('color')}<input class="in" name="col" type="color" value="${p.col || '#232A7A'}"></label>
      <label>${t('status')}<select class="in" name="status"><option value="active" ${p.status != 'draft' ? 'selected' : ''}>${t('active')}</option><option value="draft" ${p.status == 'draft' ? 'selected' : ''}>${t('draft')}</option></select></label>
      <label class="full">${t('mat')}<input class="in" name="mat" value="${esc(p.mat || '')}" placeholder="100% Khmer Cotton"></label>
      <label class="full">${t('desc')}<input class="in" name="desc" value="${esc(p.desc || '')}"></label>
      <label class="full">${t('image')}<input class="in" type="file" accept="image/*" data-chg="img"></label>
      <div class="full" id="pprev" style="display:flex;align-items:center;gap:.8rem">${previewSrc ? `<img class="thumb big" src="${esc(previewSrc)}" alt="" referrerpolicy="no-referrer">` : ''}${p.img ? `<button type="button" class="btn ghost sm" data-act="pclrimg">${t('clearImg')}</button>` : ''}</div>
      <label class="full chk"><input type="checkbox" name="nw" ${p.nw ? 'checked' : ''}> ${t('isnew')}</label>
    </div>
    <div class="mact">
      <button type="button" class="btn ghost sm" data-act="mclose">${t('cancel')}</button>
      <button class="btn red sm">${t('save')}</button>
    </div>
  </form>`);
}

FORMS.product = fd => {
  const id = +fd.id;
  const n = fd.n.trim();
  const pr = parseFloat(fd.pr);
  const st = parseInt(fd.st, 10);
  if (!n || isNaN(pr) || isNaN(st) || pr < 0 || st < 0) {
    toast(t('fillall'));
    return;
  }
  const d = { n, c: fd.c, pr, st, col: fd.col, status: fd.status, sku: fd.sku.trim(), mat: (fd.mat || '').trim(), desc: (fd.desc || '').trim(), nw: fd.nw ? 1 : 0 };
  if (pImg === '') d.img = undefined;
  else if (pImg !== null) d.img = pImg;
  let p = db.p.find(x => x.id == id);
  if (p) Object.assign(p, d);
  else {
    p = { id: Math.max(0, ...db.p.map(x => x.id)) + 1, ...d };
    db.p.push(p);
  }
  audit(id ? 'product edited' : 'product added', p.n);
  save();
  closeModal();
  drawPage();
  toast(t('saved'));
};

CHG.img = (v, el) => {
  const f = el.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 600 / Math.max(im.width, im.height));
      const c = document.createElement('canvas');
      c.width = im.width * k;
      c.height = im.height * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      pImg = c.toDataURL('image/jpeg', 0.82);
      $('#pprev').innerHTML = `<img class="thumb big" src="${pImg}" alt="">`;
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
};

ACTS.pclrimg = () => {
  pImg = '';
  $('#pprev').innerHTML = '';
};

CHG.cf = v => { S.cf = v; S.pg = 1; drawPage(); };
CHG.sf = v => { S.sf = v; S.pg = 1; drawPage(); };
ACTS.padd = () => prodForm();
ACTS.ped = v => prodForm(+v);
ACTS.pst = v => {
  const [id, d] = v.split('|');
  const p = db.p.find(x => x.id == +id);
  if (!p) return;
  p.st = Math.max(0, Number(p.st || 0) + Number(d));
  audit('stock updated', `${p.n}: ${p.st}`);
  save();
  drawPage();
  toast(t('saved'));
};
ACTS.pdel = v => {
  if (!confirm(t('confirmDel'))) return;
  const p = db.p.find(x => x.id == +v);
  db.p = db.p.filter(x => x.id != +v);
  audit('product deleted', p && p.n);
  save();
  drawPage();
  toast(t('deleted'));
};
