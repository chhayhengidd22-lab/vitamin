/* STOREFRONT EVENTS — hero lookbook, filters, PDP variants/reviews/buy-now, promo codes, payment, checkout & inquiry. */
document.addEventListener('click', e => {
  if (e.target.id == 'mo') {
    pick = null;
    drawView();
    return;
  }
  if (e.target.id == 'utilmo') {
    $('#utilmo').classList.remove('open');
    $('#utilmo').innerHTML = '';
    return;
  }
  const b = e.target.closest('[data-act]');
  if (!b || b.tagName == 'SELECT') return;
  const a = b.dataset.act;
  const v = b.dataset.v;

  if (a == 'lang') setLang(nextLang());
  else if (a == 'hprev') {
    heroSlide = (heroSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    drawHeroSlide();
  } else if (a == 'hnext') {
    heroSlide = (heroSlide + 1) % HERO_SLIDES.length;
    drawHeroSlide();
  } else if (a == 'cart') $('#dr').classList.add('open');
  else if (a == 'close') $('#dr').classList.remove('open');
  else if (a == 'cat') {
    cat = v;
    drawGrid();
  } else if (a == 'wishfilter') {
    onlySaved = !onlySaved;
    drawGrid();
  } else if (a == 'wish') {
    e.stopPropagation();
    const id = +v;
    if (isWished(id)) {
      wish = wish.filter(x => x != id);
      toast('បានដកចេញពីចំណូលចិត្ត');
    } else {
      wish.push(id);
      toast('បានរក្សាទុកក្នុងចំណូលចិត្ត');
    }
    saveWish();
    drawGrid();
    if (pick) drawView();
  } else if (a == 'view') {
    pick = P(v);
    vsz = 'M';
    vcol = (pick.cols && pick.cols[0]) || pick.col || '';
    vqty = 1;
    showGuide = false;
    drawView();
  } else if (a == 'vclose') {
    pick = null;
    drawView();
  } else if (a == 'uclose') {
    $('#utilmo').classList.remove('open');
    $('#utilmo').innerHTML = '';
  } else if (a == 'toggleguide') {
    showGuide = !showGuide;
    drawView();
  } else if (a == 'guideopen') openGuideModal();
  else if (a == 'contactopen') openContactModal();
  else if (a == 'trackopen') openTrackerModal(lastOrder ? lastOrder.id : myOrderIds[0] || '');
  else if (a == 'trackid') openTrackerModal(v);
  else if (a == 'trackfind') openTrackerModal($('#tq') ? $('#tq').value : '');
  else if (a == 'sz') {
    vsz = v;
    drawView();
  } else if (a == 'vcol') {
    vcol = v;
    drawView();
  } else if (a == 'vdec') {
    if (vqty > 1) {
      vqty--;
      drawView();
    }
  } else if (a == 'vinc') {
    if (pick && vqty < pick.st) {
      vqty++;
      drawView();
    }
  } else if (a == 'addv') {
    if (pick && addLine(pick.id, vsz, vqty, vcol)) {
      pick = null;
      drawView();
    }
  } else if (a == 'buynow') {
    if (pick && addLine(pick.id, vsz, vqty, vcol)) {
      pick = null;
      drawView();
      $('#dr').classList.add('open');
    }
  } else if (a == 'inc') {
    const [id, sz, col] = v.split('|');
    addLine(+id, sz, 1, col);
  } else if (a == 'dec') {
    const [id, sz, col] = v.split('|');
    const it = cart.find(i => i.id == +id && i.sz == sz && (i.col || '') == (col || ''));
    if (it) it.q--;
    cart = cart.filter(i => i.q > 0);
    drawCart();
  } else if (a == 'promo') {
    const raw = ($('#pcode') ? $('#pcode').value : '').trim().toUpperCase();
    if (!raw) {
      promoCode = '';
      drawCart();
      return;
    }
    if (PROMOS[raw]) {
      promoCode = raw;
      drawCart();
      toast('បានប្រើកូដបញ្ចុះតម្លៃ');
    } else {
      toast('កូដបញ្ចុះតម្លៃមិនត្រឹមត្រូវ');
    }
  } else if (a == 'pay') {
    payMethod = v;
    drawCart();
  } else if (a == 'copyord') {
    const ord = db.o.find(x => x.id == +v);
    if (ord && navigator.clipboard) {
      navigator.clipboard.writeText(formatOrderText(ord)).then(() => toast('បានចម្លងព័ត៌មានការបញ្ជាទិញ')).catch(() => {});
    }
  } else if (a == 'order') {
    const nm = $('#nm').value.trim();
    const ph = $('#ph').value.trim();
    const city = $('#city').value;
    const ad = $('#ad').value.trim();
    if (!nm || !ph || !ad) {
      toast('សូមបំពេញព័ត៌មានឲ្យគ្រប់');
      return;
    }
    const sum = cart.reduce((acc, i) => acc + P(i.id).pr * i.q, 0);
    const { disc, ship } = calcCheckout(sum);
    cart.forEach(i => {
      const p = P(i.id);
      p.st = Math.max(0, p.st - i.q);
    });
    const ord = {
      id: Math.max(1000, ...db.o.map(o => o.id)) + 1,
      nm,
      ph,
      city,
      ad,
      pay: payMethod,
      disc,
      ship,
      promo: promoCode || undefined,
      d: Date.now(),
      it: cart.map(i => ({ ...i, pr: P(i.id).pr })),
      s: 'ថ្មី'
    };
    db.o.unshift(ord);
    lastOrder = ord;
    pushMyOrder(ord.id);
    save();
    cart = [];
    promoCode = '';
    drawCart();
    drawGrid();
    $('#dr').classList.remove('open');
    openReceiptModal(ord);
    toast('បានបញ្ជាទិញ! យើងនឹងទាក់ទងអ្នកឆាប់ៗ');
  }
});

document.addEventListener('submit', e => {
  const f = e.target.dataset && e.target.dataset.form;
  if (!f) return;
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target));
  if (f == 'review') {
    const pid = +fd.pid;
    const nm = (fd.nm || '').trim();
    const txt = (fd.txt || '').trim();
    const rt = Math.min(5, Math.max(1, parseInt(fd.rt, 10) || 5));
    if (!nm || !txt) return;
    db.r = Array.isArray(db.r) ? db.r : [];
    db.r.unshift({ id: Date.now(), pid, nm, rt, txt, d: Date.now() });
    save();
    drawGrid();
    drawView();
    toast('អរគុណសម្រាប់មតិយោបល់របស់អ្នក!');
  } else if (f == 'contact') {
    const nm = (fd.nm || '').trim();
    const ph = (fd.ph || '').trim();
    const subj = (fd.subj || '').trim();
    const msg = (fd.msg || '').trim();
    if (!nm || !ph || !msg) {
      toast('សូមបំពេញព័ត៌មានឲ្យគ្រប់');
      return;
    }
    db.inq = Array.isArray(db.inq) ? db.inq : [];
    db.inq.unshift({ id: Date.now(), nm, ph, subj, msg, st: 'ថ្មី', d: Date.now() });
    save();
    $('#utilmo').classList.remove('open');
    $('#utilmo').innerHTML = '';
    toast('បានផ្ញើសារជោគជ័យ! ក្រុមការងារនឹងទាក់ទងអ្នកឆាប់ៗ។');
  }
});

document.addEventListener('change', e => {
  const s = e.target;
  if (s.id == 'so') drawGrid();
  if (s.id == 'cur') {
    cur = s.value;
    try { localStorage.setItem('kroma_cur', cur); } catch (x) {}
    drawGrid();
    drawCart();
    if (pick) drawView();
  }
});
