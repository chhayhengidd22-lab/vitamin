/* STOREFRONT VIEWS — flagship boutique layout, interactive hero lookbook, 3-col grid, PDP + variants + reviews + related, bag + KHQR, receipt, tracker, contact. */
const CURSEL = () => `<select class="in cur" id="cur" aria-label="Currency">${Object.keys(RATES).map(c => `<option ${c == cur ? 'selected' : ''}>${c}</option>`).join('')}</select>`;

const HERO_SLIDES = [
  { img: '/assets/images/kroma_hero_atelier_1795712518918.jpg', tag: 'Lookbook 01 · Phnom Penh', title: 'សម្លៀកបំពាក់ប្រចាំថ្ងៃបែបសាមញ្ញ និងថ្លៃថ្នូរ' },
  { img: '/assets/images/kroma_prod_dress_krama_1795713226545.jpg', tag: 'Lookbook 02 · Krama Craft', title: 'រ៉ូបសក្រមា និងខ្សែក្រវាត់ត្បាញដោយដៃ' },
  { img: '/assets/images/kroma_prod_coat_denim_1795713226829.jpg', tag: 'Lookbook 03 · Atelier Denim', title: 'អាវក្រៅ Denim 12oz ធន់នឹងការប្រើប្រាស់' }
];

function drawHeroSlide() {
  const sl = HERO_SLIDES[heroSlide % HERO_SLIDES.length];
  const img = $('#himg');
  const cap = $('#hcap');
  if (img) {
    img.src = sl.img;
    img.alt = sl.title;
  }
  if (cap) {
    cap.innerHTML = `<small>${esc(sl.tag)}</small><b>${esc(sl.title)}</b>`;
  }
}

function shop() {
  const sl = HERO_SLIDES[heroSlide % HERO_SLIDES.length];
  app.innerHTML = `
  <div class="utilbar">
    <div class="util-inner">
      <span class="util-note">ដឹកជញ្ជូនឥតគិតថ្លៃសម្រាប់ការទិញលើស ${money(FREE_SHIP)} · ${esc(STORE_CFG.phone)}</span>
      <div class="util-ctrl">${CURSEL()}${LB()}</div>
    </div>
  </div>

  <header class="top">
    <div class="top-inner">
      <a href="index.html" class="brand">KROMA</a>
      <nav class="top-nav" aria-label="Primary navigation">
        <a href="#col">បណ្តុំ</a>
        <a href="#story">សិប្បកម្ម</a>
        <button class="navlink" type="button" data-act="trackopen">តាមដានការបញ្ជាទិញ</button>
        <button class="navlink" type="button" data-act="contactopen">ទាក់ទងហាង</button>
        <a href="admin/index.html">ចូលទៅ Admin</a>
      </nav>
      <button class="cartbtn" type="button" data-act="cart">ថង់ទិញ<b id="cc">0</b></button>
    </div>
  </header>

  <nav class="mob-nav" aria-label="Mobile quick links">
    <a href="#col">បណ្តុំ</a>
    <a href="#story">សិប្បកម្ម</a>
    <button type="button" data-act="trackopen">តាមដានការបញ្ជាទិញ</button>
    <button type="button" data-act="contactopen">ទាក់ទងហាង</button>
    <a href="admin/index.html">Admin</a>
  </nav>

  <section class="hero">
    <div class="hero-inner">
      <div class="hero-copy">
        <span class="hero-kicker">KROMA Phnom Penh · បណ្តុំរដូវកាល ២០២៦</span>
        <h1><span><i>ស្លៀកពាក់</i></span><span><i>ឲ្យមានរឿង</i></span></h1>
        <p class="hero-lead">បណ្តុំរដូវកាល ២០២៦ ដេរពីក្រណាត់ជ្រើសរើស កាត់ដេរយ៉ាងប៉ិនប្រសប់ ស្អាតសាមញ្ញ តែមានតម្លៃ។</p>
        <div class="row">
          <button class="btn" type="button" onclick="document.getElementById('col').scrollIntoView()">មើលបណ្តុំថ្មី</button>
          <button class="btn ghost-hero" type="button" onclick="document.getElementById('story').scrollIntoView()">ស្វែងយល់ពីសិប្បកម្ម</button>
        </div>
        <div class="hero-metrics">
          <div><b>${db.p.filter(p => p.status != 'draft').length}</b><small>ម៉ូដដើម</small></div>
          <div><b>100%</b><small>កប្បាស & Linen ១០០%</small></div>
          <div><b>7 Days</b><small>ប្តូរទំហំក្នុង ៧ ថ្ងៃ</small></div>
        </div>
      </div>
      <div class="hero-media" id="hmbox">
        <img id="himg" src="${esc(sl.img)}" alt="${esc(sl.title)}" referrerpolicy="no-referrer">
        <div class="hero-cap">
          <div class="hero-cap-txt" id="hcap">
            <small>${esc(sl.tag)}</small>
            <b>${esc(sl.title)}</b>
          </div>
          <div class="hero-nav">
            <button type="button" data-act="hprev" aria-label="Previous look">‹</button>
            <button type="button" data-act="hnext" aria-label="Next look">›</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="strip">
    <div><b>ដឹកជញ្ជូនទូទាំងប្រទេស</b><small>ដឹកដល់ផ្ទះរបស់អ្នក</small></div>
    <div><b>ប្តូរទំហំបានក្នុង ៧ ថ្ងៃ</b><small>បើទំហំមិនសមនឹងអ្នក</small></div>
    <div><b>ក្រណាត់ជ្រើសរើស</b><small>ទន់ ស្រាល ស្លៀកស្រួល</small></div>
    <div><b>ទូទាត់ COD ឬ ABA KHQR</b><small>បង់ប្រាក់ងាយស្រួលពេលទទួល ឬតាម QR</small></div>
  </div>

  <section class="sec" id="col">
    <div class="sec-head">
      <div>
        <span class="sec-kicker">Atelier Collection</span>
        <h2>បណ្តុំថ្មីៗ</h2>
      </div>
      <div class="tools">
        <button class="wish-filter ${onlySaved ? 'on' : ''}" type="button" id="wbtn" data-act="wishfilter">ចំណូលចិត្ត (<span id="wc">${wish.length}</span>)</button>
        <input class="in" id="q" placeholder="ស្វែងរកទំនិញ..." aria-label="ស្វែងរក">
        <select class="in" id="so" aria-label="តម្រៀប">
          <option value="n">ថ្មីបំផុត</option>
          <option value="a">តម្លៃ ទាប → ខ្ពស់</option>
          <option value="d">តម្លៃ ខ្ពស់ → ទាប</option>
        </select>
      </div>
    </div>
    <div class="chips" id="chips"></div>
    <div class="grid" id="grid"></div>
  </section>

  <section class="story" id="story">
    <div class="story-inner">
      <div class="story-media">
        <img src="/assets/images/kroma_story_craft_1795713226274.jpg" alt="KROMA Phnom Penh Textile Craftsmanship" referrerpolicy="no-referrer">
      </div>
      <div class="story-copy">
        <span class="sec-kicker">KROMA Atelier</span>
        <h2>ក្រណាត់មួយផ្ទាំង រឿងរ៉ាវមួយជីវិត</h2>
        <p class="story-lead">ក្រមាជានិមិត្តរូបនៃភាពសាមញ្ញ និងភាពស្វាហាប់របស់ខ្មែរ។ KROMA យកស្មារតីនោះមករចនាជាសម្លៀកបំពាក់ទំនើប ស្អាតសាមញ្ញ ស្លៀកបានរាល់ថ្ងៃ ហើយមានតម្លៃយូរអង្វែង។</p>
        <div class="pillars">
          <div class="pillar">
            <b>01. ក្រណាត់ធម្មជាតិជ្រើសរើស</b>
            <small>កប្បាស និងក្រណាត់ Linen ដកដង្ហើមបានល្អ សមស្របនឹងអាកាសធាតុកម្ពុជា។</small>
          </div>
          <div class="pillar">
            <b>02. ការកាត់ដេរដោយជាងខ្មែរ</b>
            <small>ដេរដោយផ្ចិតផ្ចង់ និងភ្ជាប់ស្នាមដៃក្រមាត្បាញប្រពៃណី។</small>
          </div>
          <div class="pillar">
            <b>03. រចនាសាមញ្ញប្រើបានយូរ</b>
            <small>ម៉ូដមិនចាស់តាមរដូវកាល ស្លៀកបានទាំងពេលធ្វើការ និងថ្ងៃសម្រាក។</small>
          </div>
        </div>
        <div style="margin-top:1.4rem">
          <button class="btn ghost sm" type="button" data-act="contactopen">ទាក់ទងហាង</button>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <div class="foot">
      <div>
        <div class="brand">KROMA</div>
        <p style="margin-top:.7rem">សម្លៀកបំពាក់ទំនើប ដែលមានស្នាមដៃខ្មែរ។</p>
      </div>
      <div>
        <h4>បណ្តុំ</h4>
        <div class="foot-list">
          ${Object.entries(CATS).map(([k, v]) => `<button class="flink" type="button" data-act="cat" data-v="${k}" onclick="document.getElementById('col').scrollIntoView()">${v}</button>`).join('')}
        </div>
      </div>
      <div>
        <h4>សេវាកម្មអតិថិជន</h4>
        <div class="foot-list">
          <button class="flink" type="button" data-act="trackopen">តាមដានការបញ្ជាទិញ</button>
          <button class="flink" type="button" data-act="guideopen">តារាងទំហំ (cm)</button>
          <button class="flink" type="button" data-act="contactopen">ទាក់ទងហាង</button>
          <a href="admin/index.html">ចូលទៅ Admin</a>
        </div>
      </div>
      <div>
        <h4>ហាង Phnom Penh</h4>
        <p>${esc(STORE_CFG.addr)}</p>
        <p>${esc(STORE_CFG.phone)} · ${esc(STORE_CFG.email)}</p>
        <p>${esc(STORE_CFG.hours)}</p>
      </div>
    </div>
    <div class="copy">
      <span>© 2026 KROMA. រក្សាសិទ្ធិគ្រប់យ៉ាង។</span>
      <span class="copy-links">
        <a href="admin/index.html">Admin</a>
        <a href="vitacare/index.html">VitaCare Archive</a>
      </span>
    </div>
  </footer>

  <div class="modal" id="mo"></div>
  <div class="modal" id="utilmo"></div>
  <aside class="drawer" id="dr" aria-label="កន្ត្រក">
    <div class="drawer-head">
      <h3>កន្ត្រករបស់អ្នក</h3>
      <button class="btn ghost sm" type="button" data-act="close">បិទ</button>
    </div>
    <div class="items" id="items"></div>
    <div id="co"></div>
  </aside>`;
  drawGrid();
  drawCart();
}

function drawGrid() {
  const cs = [['all', 'ទាំងអស់'], ...Object.entries(CATS)];
  $('#chips').innerHTML = cs.map(([k, v]) => `<button class="chip ${cat == k ? 'on' : ''}" type="button" data-act="cat" data-v="${k}">${v}</button>`).join('');
  const wb = $('#wbtn');
  const wc = $('#wc');
  if (wb) wb.classList.toggle('on', onlySaved);
  if (wc) wc.textContent = wish.length;

  const qs = ($('#q').value || '').trim().toLowerCase();
  const so = $('#so').value;
  const l = db.p.filter(
    p =>
      p.status != 'draft' &&
      (cat == 'all' || p.c == cat) &&
      (!onlySaved || isWished(p.id)) &&
      (p.n + ' ' + (p.mat || '')).toLowerCase().includes(qs)
  );
  if (so == 'a') l.sort((a, b) => a.pr - b.pr);
  if (so == 'd') l.sort((a, b) => b.pr - a.pr);
  if (so == 'n') l.reverse();

  $('#grid').innerHTML = l.length
    ? l
        .map(p => {
          const r = avgRating(p.id);
          const cols = p.cols && p.cols.length ? p.cols : [p.col || '#12163F'];
          return `
      <article class="card">
        <div class="ph" data-act="view" data-v="${p.id}">
          ${pimg(p)}
          <button class="wishbtn ${isWished(p.id) ? 'on' : ''}" type="button" data-act="wish" data-v="${p.id}" aria-label="រក្សាទុក">${isWished(p.id) ? '♥' : '♡'}</button>
        </div>
        <div class="info">
          <div class="info-cat">
            <span>${CATS[p.c] || ''}</span>
            ${p.mat ? `<span>·</span><span>${esc(p.mat)}</span>` : ''}
            ${p.nw ? `<span>·</span><span class="new-mark">ថ្មី</span>` : ''}
          </div>
          <div class="info-top">
            <span class="info-name">${esc(p.n)}</span>
            <span class="info-price">${money(p.pr)}</span>
          </div>
          <div class="info-meta">
            ${cols.slice(0, 3).map(c => `<i class="swatch" style="background:${esc(c)}"></i>`).join('')}
            <span>${p.st > 0 ? 'នៅសល់ ' + p.st : 'អស់ស្តុក'}${r ? ` · ${r.avg} ★ (${r.count})` : ''}</span>
          </div>
          <button class="btn sm" type="button" ${p.st < 1 ? 'disabled' : ''} data-act="view" data-v="${p.id}">${p.st < 1 ? 'អស់ស្តុក' : 'មើលលម្អិត និងជ្រើសទំហំ'}</button>
        </div>
      </article>`;
        })
        .join('')
    : '<p class="empty">មិនទាន់មានទំនិញក្នុងប្រភេទនេះទេ។</p>';
}

let pick = null;
let vsz = 'M';
let vcol = '';
let vqty = 1;
let showGuide = false;

const sizeTableHTML = () => `
<div class="guide-box">
  <table>
    <tr><th>ទំហំ</th><th>ទ្រូង (cm)</th><th>ចង្កេះ (cm)</th><th>ប្រវែង (cm)</th></tr>
    <tr><td>XS</td><td>86–90</td><td>70–74</td><td>66</td></tr>
    <tr><td>S</td><td>91–96</td><td>75–80</td><td>68</td></tr>
    <tr><td>M</td><td>97–102</td><td>81–86</td><td>71</td></tr>
    <tr><td>L</td><td>103–108</td><td>87–92</td><td>73</td></tr>
    <tr><td>XL</td><td>109–114</td><td>93–98</td><td>76</td></tr>
  </table>
</div>`;

function drawView() {
  const mo = $('#mo');
  if (!pick) {
    mo.classList.remove('open');
    mo.innerHTML = '';
    return;
  }
  const p = pick;
  const cols = p.cols && p.cols.length ? p.cols : [p.col || '#12163F'];
  if (!cols.includes(vcol)) vcol = cols[0];
  const soldOut = p.st < 1;
  const maxQ = Math.max(1, p.st);
  if (vqty > maxQ) vqty = maxQ;
  const revs = productReviews(p.id);
  const rel = db.p.filter(x => x.id != p.id && x.status != 'draft' && x.st > 0).slice(0, 2);

  mo.innerHTML = `
  <div class="mbox">
    <button class="btn ghost sm mx" type="button" data-act="vclose">បិទ</button>
    <div class="mbox-media">
      <div class="ph">${pimg(p)}</div>
      <div class="spec-list">
        <div><small>សមាសភាពក្រណាត់</small><b>${esc(p.mat || 'កប្បាសខ្មែរ ១០០%')}</b></div>
        <div><small>ប្រភពផលិត</small><b>ភ្នំពេញ, កម្ពុជា</b></div>
        <div><small>ការថែទាំ</small><b>បោកទឹកត្រជាក់</b></div>
        <div><small>SKU</small><b class="num">${esc(p.sku || 'KR-' + String(p.id).padStart(3, '0'))}</b></div>
      </div>
    </div>
    <div class="mi">
      <div class="info-meta">
        <span>${CATS[p.c] || ''} · ${p.st > 0 ? 'នៅសល់ ' + p.st : 'អស់ស្តុក'}</span>
      </div>
      <h3>${esc(p.n)}</h3>
      <b class="mp">${money(p.pr)}</b>
      ${p.desc ? `<p class="pdp-desc">${esc(p.desc)}</p>` : ''}
      <small>ជ្រើសពណ៌</small>
      <div class="col-row">${cols.map(c => `<button type="button" class="col-pick ${c == vcol ? 'on' : ''}" data-act="vcol" data-v="${esc(c)}" aria-label="${esc(c)}"><span style="background:${esc(c)}"></span></button>`).join('')}</div>
      <div class="sz-head">
        <small>ទំហំ</small>
        <button class="sz-guide-btn" type="button" data-act="toggleguide">តារាងទំហំ (cm)</button>
      </div>
      <div class="sizes">${SIZES.map(s => `<button class="sz ${s == vsz ? 'on' : ''}" type="button" data-act="sz" data-v="${s}">${s}</button>`).join('')}</div>
      ${showGuide ? sizeTableHTML() : ''}
      <div class="pdp-actions">
        <div class="qty">
          <button type="button" data-act="vdec" ${vqty <= 1 ? 'disabled' : ''}>−</button>
          <span>${vqty}</span>
          <button type="button" data-act="vinc" ${vqty >= maxQ ? 'disabled' : ''}>+</button>
        </div>
        <button class="btn red" type="button" ${soldOut ? 'disabled' : ''} data-act="addv">${soldOut ? 'អស់ស្តុក' : 'ដាក់ក្នុងកន្ត្រក'}</button>
        <button class="btn ghost sm" type="button" ${soldOut ? 'disabled' : ''} data-act="buynow">ទិញឥឡូវនេះ</button>
        <button class="btn ghost sm" type="button" data-act="wish" data-v="${p.id}" aria-label="រក្សាទុក">${isWished(p.id) ? '♥' : '♡'}</button>
      </div>

      ${
        rel.length
          ? `<div class="pdp-sub">
              <h4>ស្លៀកគូជាមួយ</h4>
              <div class="rel-grid">
                ${rel.map(x => `<button type="button" class="rel-card" data-act="view" data-v="${x.id}"><img src="${esc(pimgUrl(x))}" alt="" referrerpolicy="no-referrer"><span><b>${esc(x.n)}</b><br><small class="num">${money(x.pr)}</small></span></button>`).join('')}
              </div>
            </div>`
          : ''
      }

      <div class="pdp-sub">
        <h4>មតិយោបល់អតិថិជន (${revs.length})</h4>
        <div>${revs.length ? revs.slice(0, 3).map(r => `<div class="rev-item"><b>${esc(r.nm)}</b> · ${'★'.repeat(r.rt || 5)}<br><span style="color:var(--mut)">${esc(r.txt)}</span></div>`).join('') : '<small style="color:var(--mut)">មិនទាន់មានមតិយោបល់នៅឡើយទេ។</small>'}</div>
        <form class="rev-form" data-form="review">
          <input type="hidden" name="pid" value="${p.id}">
          <input class="in" name="nm" placeholder="ឈ្មោះរបស់អ្នក" required style="margin:0">
          <select class="in" name="rt" style="margin:0"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option></select>
          <input class="in full" name="txt" placeholder="សរសេរមតិយោបល់..." required style="margin:0">
          <button class="btn ghost sm full" type="submit">ផ្ញើមតិ</button>
        </form>
      </div>
    </div>
  </div>`;
  mo.classList.add('open');
}

function addLine(id, sz, qty = 1, col = '') {
  const p = P(id);
  const tot = cart.filter(i => i.id == id).reduce((a, i) => a + i.q, 0);
  if (tot + qty > p.st) {
    toast('ស្តុកមិនគ្រប់គ្រាន់');
    return false;
  }
  const c = col || p.col || '';
  const it = cart.find(i => i.id == id && i.sz == sz && (i.col || '') == c);
  if (it) it.q += qty;
  else cart.push({ id, sz, col: c, q: qty });
  drawCart();
  toast('បានដាក់ក្នុងកន្ត្រក');
  return true;
}

function calcCheckout(sum) {
  const pm = PROMOS[promoCode];
  let disc = 0;
  if (pm) disc = pm.type == 'pct' ? +(sum * (pm.val / 100)).toFixed(2) : Math.min(sum, pm.val);
  const after = Math.max(0, sum - disc);
  const ship = after >= FREE_SHIP || sum === 0 ? 0 : SHIP_FEE;
  return { sum, disc, ship, final: after + ship };
}

function drawCart() {
  const n = cart.reduce((a, i) => a + i.q, 0);
  const sum = cart.reduce((a, i) => a + P(i.id).pr * i.q, 0);
  const { disc, ship, final } = calcCheckout(sum);
  const left = FREE_SHIP - Math.max(0, sum - disc);

  $('#cc').textContent = n;
  $('#items').innerHTML = cart.length
    ? cart
        .map(i => {
          const p = P(i.id);
          const k = i.id + '|' + i.sz + '|' + (i.col || '');
          const u = pimgUrl(p);
          const th = u ? `<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">` : svg(p.c, p.col);
          return `<div class="ci">
        <div class="ci-thumb">${th}</div>
        <div class="ci-info">
          <b>${esc(p.n)}</b><br>
          <small>ទំហំ ${i.sz}${i.col ? ` · <i class="swatch" style="background:${esc(i.col)};vertical-align:middle"></i>` : ''} · ${money(p.pr)}</small>
        </div>
        <div class="qty">
          <button type="button" data-act="dec" data-v="${esc(k)}" aria-label="ដក">−</button>
          <span>${i.q}</span>
          <button type="button" data-act="inc" data-v="${esc(k)}" aria-label="បន្ថែម">+</button>
        </div>
      </div>`;
        })
        .join('')
    : '<p class="empty">កន្ត្រកនៅទទេ។ ជ្រើសរើសទំនិញដើម្បីចាប់ផ្តើម។</p>';

  $('#co').innerHTML = cart.length
    ? `<div class="ship">
        <small>${left > 0 ? 'ទិញបន្ថែម ' + money(left) + ' ដើម្បីទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ' : 'អ្នកទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ!'}</small>
        <div class="shipbar"><div style="width:${Math.min(100, (Math.max(0, sum - disc) / FREE_SHIP) * 100)}%"></div></div>
      </div>
      <div class="promo-row">
        <input class="in" id="pcode" value="${esc(promoCode)}" placeholder="លេខកូដបញ្ចុះតម្លៃ (ឧ. KROMA10)">
        <button class="btn ghost sm" type="button" data-act="promo">ប្រើកូដ</button>
      </div>
      <div class="sum-lines">
        <div><span>តម្លៃទំនិញ</span><span>${money(sum)}</span></div>
        ${disc > 0 ? `<div><span>បញ្ចុះតម្លៃ (${esc(promoCode)})</span><span>−${money(disc)}</span></div>` : ''}
        <div><span>ថ្លៃដឹកជញ្ជូន</span><span>${ship === 0 ? 'ឥតគិតថ្លៃ' : money(ship)}</span></div>
        <div class="grand"><span>សរុប</span><span>${money(final)} (${money(final, 'KHR')})</span></div>
      </div>
      <input class="in" id="nm" placeholder="ឈ្មោះរបស់អ្នក">
      <input class="in" id="ph" inputmode="tel" placeholder="លេខទូរស័ព្ទ">
      <select class="in" id="city">${CITIES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>
      <input class="in" id="ad" placeholder="អាសយដ្ឋានដឹកជញ្ជូន">
      <small style="display:block;margin-top:.4rem;color:var(--mut)">វិធីសាស្ត្រទូទាត់</small>
      <div class="pay-tabs">
        <button class="pay-tab ${payMethod == 'COD' ? 'on' : ''}" type="button" data-act="pay" data-v="COD">ទូទាត់ពេលទទួលទំនិញ (COD)</button>
        <button class="pay-tab ${payMethod == 'ABA KHQR' ? 'on' : ''}" type="button" data-act="pay" data-v="ABA KHQR">ABA KHQR</button>
      </div>
      ${
        payMethod == 'ABA KHQR'
          ? `<div class="khqr-card">${khqrSvg(STORE_CFG.abaNo + final)}<div><b>${esc(STORE_CFG.abaName)}</b><br><span class="num">${esc(STORE_CFG.abaNo)}</span><br><small style="color:var(--mut)">ស្កេន ABA KHQR ទៅកាន់ ${esc(STORE_CFG.abaName)} · ${money(final, 'USD')} / ${money(final, 'KHR')}</small></div></div>`
          : ''
      }
      <button class="btn red" type="button" style="width:100%;margin-top:.45rem" data-act="order">បញ្ជាទិញ</button>`
    : '';
}

function openReceiptModal(o) {
  const um = $('#utilmo');
  const sub = subtotal(o);
  const tgUrl = `https://t.me/${encodeURIComponent(STORE_CFG.telegram || 'kroma_atelier')}?text=${encodeURIComponent(formatOrderText(o))}`;
  um.innerHTML = `
  <div class="mbox single print-area">
    <button class="btn ghost sm mx noprint" type="button" data-act="uclose">បិទ</button>
    <span class="sec-kicker">KROMA Atelier Receipt</span>
    <h3 style="margin:0 0 .4rem;font:600 1.8rem/1.2 'Cormorant Garamond','Kantumruy Pro',serif">ការបញ្ជាទិញជោគជ័យ</h3>
    <p style="margin:0 0 1rem;color:var(--mut);font-size:.9rem">លេខបញ្ជាទិញ <b>#${o.id}</b> · ${esc(o.nm)} · ${esc(o.ph)}<br>${esc(o.city || 'Phnom Penh')} — ${esc(o.ad || '')} · ${esc(o.pay || 'COD')}</p>
    <table class="receipt-table">
      <tr><th>ទំនិញ</th><th>ទំហំ</th><th>ចំនួន</th><th>សរុប</th></tr>
      ${o.it.map(i => `<tr><td>${esc(P(i.id).n)}</td><td>${esc(i.sz)}</td><td>${i.q}</td><td>${money((i.pr ?? P(i.id).pr) * i.q)}</td></tr>`).join('')}
      <tr><td colspan="3">តម្លៃទំនិញ</td><td>${money(sub)}</td></tr>
      ${o.disc ? `<tr><td colspan="3">បញ្ចុះតម្លៃ</td><td>−${money(o.disc)}</td></tr>` : ''}
      <tr><td colspan="3">ថ្លៃដឹកជញ្ជូន</td><td>${o.ship ? money(o.ship) : 'ឥតគិតថ្លៃ'}</td></tr>
      <tr><th colspan="3">សរុប</th><th>${money(total(o))}</th></tr>
    </table>
    <div class="pdp-actions noprint">
      <button class="btn ghost sm" type="button" data-act="copyord" data-v="${o.id}">ចម្លងព័ត៌មាន</button>
      <a class="btn ghost sm" href="${esc(tgUrl)}" target="_blank" rel="noopener noreferrer">ផ្ញើទៅ Telegram ហាង</a>
      <button class="btn ghost sm" type="button" onclick="window.print()">បោះពុម្ពវិក្កយបត្រ</button>
      <button class="btn red sm" type="button" data-act="trackid" data-v="${o.id}">តាមដានការបញ្ជាទិញ</button>
    </div>
  </div>`;
  um.classList.add('open');
}

function openTrackerModal(query = '') {
  const um = $('#utilmo');
  const q = String(query || '').trim().toLowerCase();
  const found = q
    ? db.o.find(o => String(o.id) == q.replace(/^#/, '') || o.ph.toLowerCase().includes(q))
    : null;
  const idx = found ? STATUS.indexOf(found.s) : -1;
  const isCanc = found && found.s == CANC;
  const myList = myOrderIds.map(id => db.o.find(o => o.id == id)).filter(Boolean);

  um.innerHTML = `
  <div class="mbox single">
    <button class="btn ghost sm mx" type="button" data-act="uclose">បិទ</button>
    <span class="sec-kicker">KROMA Order Tracking</span>
    <h3 style="margin:0 0 .35rem;font:600 1.8rem/1.2 'Cormorant Garamond','Kantumruy Pro',serif">តាមដានការបញ្ជាទិញ</h3>
    <div class="track-form">
      <input class="in" id="tq" value="${esc(query)}" placeholder="បញ្ចូលលេខបញ្ជាទិញ (ឧ. 1001) ឬលេខទូរស័ព្ទ">
      <button class="btn red sm" type="button" data-act="trackfind">ស្វែងរកការបញ្ជាទិញ</button>
    </div>
    ${
      myList.length
        ? `<small style="color:var(--mut);display:block;margin-bottom:.35rem">ការបញ្ជាទិញថ្មីៗរបស់អ្នក</small><div class="recent-chips">${myList.map(o => `<button type="button" data-act="trackid" data-v="${o.id}">#${o.id} · ${esc(o.s)}</button>`).join('')}</div>`
        : ''
    }
    ${
      found
        ? `<div>
            <p style="margin:0;font-size:.92rem"><b>#${found.id}</b> · ${esc(found.nm)} · ${esc(found.ph)}<br><small style="color:var(--mut)">${esc(found.city || 'Phnom Penh')} — ${esc(found.ad || '')} · ${money(total(found))}</small></p>
            <div class="steps">
              ${
                isCanc
                  ? `<div class="step canc" style="grid-column:1/-1">${CANC}</div>`
                  : STATUS.slice(0, 4).map((st, i) => `<div class="step ${i <= idx ? 'on' : ''}">${st}</div>`).join('')
              }
            </div>
            <table class="receipt-table">
              ${found.it.map(i => `<tr><td>${esc(P(i.id).n)} (${esc(i.sz)})</td><td>×${i.q}</td><td style="text-align:right">${money((i.pr ?? P(i.id).pr) * i.q)}</td></tr>`).join('')}
            </table>
          </div>`
        : q
          ? `<p class="empty" style="padding:1rem 0">រកមិនឃើញការបញ្ជាទិញនេះទេ។</p>`
          : ''
    }
  </div>`;
  um.classList.add('open');
}

function openGuideModal() {
  const um = $('#utilmo');
  um.innerHTML = `
  <div class="mbox single">
    <button class="btn ghost sm mx" type="button" data-act="uclose">បិទ</button>
    <span class="sec-kicker">KROMA Fit & Sizing</span>
    <h3 style="margin:0 0 .85rem;font:600 1.8rem/1.2 'Cormorant Garamond','Kantumruy Pro',serif">តារាងទំហំ (cm)</h3>
    ${sizeTableHTML()}
  </div>`;
  um.classList.add('open');
}

function openContactModal() {
  const um = $('#utilmo');
  um.innerHTML = `
  <div class="mbox single">
    <button class="btn ghost sm mx" type="button" data-act="uclose">បិទ</button>
    <span class="sec-kicker">KROMA Client Concierge</span>
    <h3 style="margin:0 0 .4rem;font:600 1.8rem/1.2 'Cormorant Garamond','Kantumruy Pro',serif">ផ្ញើសារទៅហាង KROMA</h3>
    <p style="margin:0 0 1rem;color:var(--mut);font-size:.9rem">${esc(STORE_CFG.addr)} · ${esc(STORE_CFG.phone)}</p>
    <form data-form="contact">
      <input class="in" name="nm" placeholder="ឈ្មោះរបស់អ្នក" required>
      <input class="in" name="ph" inputmode="tel" placeholder="លេខទូរស័ព្ទ" required>
      <input class="in" name="subj" placeholder="ប្រធានបទ / កាត់ទំហំពិសេស" required>
      <textarea class="in" name="msg" rows="3" placeholder="សាររបស់អ្នក..." required></textarea>
      <button class="btn red" type="submit" style="width:100%;margin-top:.5rem">ផ្ញើសារ</button>
    </form>
  </div>`;
  um.classList.add('open');
}
