/* SHELL — state, layout (sidebar/topbar), login & first-run setup screens, modal, shared helpers. */
const S = { tab: 'dash', pg: 1, q: '', cf: 'all', sf: 'all', ost: 'all' };
const ACTS = {};
const FORMS = {};
const CHG = {};
const INP = {};
const PER = 8;

const fmtD = d => (d ? new Date(d).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' }) : '-');
const badge = (x, k) => `<span class="badge b-${k}">${x}</span>`;
const sku = p => p.sku || 'KR-' + String(p.id).padStart(3, '0');
const thumb = p => {
  const u = pimgUrl(p);
  return u
    ? `<img class="thumb" src="${esc(u)}" alt="" referrerpolicy="no-referrer">`
    : `<i class="dot" style="background:${esc(p.col || '#12163F')}"></i>`;
};
const sel = (chg, opts, cv) => `<select class="in" data-chg="${chg}">${opts.map(([v, l]) => `<option value="${v}" ${v == cv ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
const sbar = extra => `<div class="tbar"><input class="in grow" id="q" data-inp="q" placeholder="${t('search')}" value="${esc(S.q)}">${extra || ''}</div>`;
const slice = l => {
  const n = Math.max(1, Math.ceil(l.length / PER));
  S.pg = Math.min(Math.max(1, S.pg), n);
  return [l.slice((S.pg - 1) * PER, S.pg * PER), n];
};
const pager = n => (n <= 1 ? '' : `<div class="pager"><button class="btn ghost sm" data-act="pg" data-v="-1" ${S.pg <= 1 ? 'disabled' : ''}>${t('prev')}</button><span>${S.pg} / ${n}</span><button class="btn ghost sm" data-act="pg" data-v="1" ${S.pg >= n ? 'disabled' : ''}>${t('next')}</button></div>`);
const csv = rows => '\ufeff' + rows.map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\n');

function download(name, text, type) {
  const u = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 500);
}

function modal(h) {
  const m = $('#amo');
  m.innerHTML = '<div class="abox">' + h + '</div>';
  m.classList.add('open');
}

function closeModal() {
  const m = $('#amo');
  if (m) {
    m.classList.remove('open');
    m.innerHTML = '';
  }
}

const PAGES = {};
function drawPage() {
  $('#pg').innerHTML = PAGES[S.tab]();
}

const card = (title, sub, body) => `<div class="login"><div class="brand">KROMA</div><h3>${title}</h3><p class="mut">${sub}</p>${body}<p class="lk">${LB()} <a href="../index.html">${t('backstore')}</a></p></div>`;
const F = (label, name, type, ac) => `<label>${label}<input class="in" name="${name}" type="${type || 'text'}" required autocomplete="${ac || 'off'}"></label>`;

function admin() {
  if (!users.length) {
    app.innerHTML = card(
      t('setupT'),
      t('setupP'),
      `<form data-form="setup">${F(t('fullname'), 'name')}${F(t('user'), 'un', 'text', 'username')}${F(t('pw'), 'pw', 'password', 'new-password')}${F(t('pw2'), 'pw2', 'password', 'new-password')}<p class="err" id="err"></p><button class="btn red" style="width:100%">${t('create')}</button></form>`
    );
    return;
  }
  if (!me) {
    app.innerHTML = card(
      t('adminarea'),
      t('signinP'),
      `<form data-form="login">${F(t('user'), 'un', 'text', 'username')}${F(t('pw'), 'pw', 'password', 'current-password')}<p class="err" id="err"></p><button class="btn red" style="width:100%">${t('signin')}</button></form>`
    );
    return;
  }
  if (!can(S.tab)) S.tab = 'dash';
  app.innerHTML = `<div class="adm">
    <aside class="side">
      <div class="brand">KROMA</div>
      ${PERM[me.role].map(k => `<button class="${S.tab == k ? 'on' : ''}" data-act="tab" data-v="${k}">${t(k)}</button>`).join('')}
      <div class="sp"></div>
      ${LB()}
      <a class="back" href="../index.html">${t('backstore')}</a>
    </aside>
    <main class="main">
      <div class="topbar">
        <h2>${t(S.tab)}</h2>
        <div class="who">
          <span><b>${esc(me.name)}</b><small>${t(me.role)}</small></span>
          <button class="btn ghost sm" data-act="out">${t('out')}</button>
        </div>
      </div>
      <div id="pg"></div>
    </main>
  </div>
  <div class="amo" id="amo"></div>`;
  drawPage();
}

FORMS.setup = async fd => {
  const err = m => { $('#err').textContent = m; };
  if (!fd.name.trim() || !fd.un.trim()) return err(t('fillall'));
  if (!pwOk(fd.pw)) return err(t('pwrule'));
  if (fd.pw != fd.pw2) return err(t('pwmatch'));
  try {
    const h = await hashPw(fd.pw);
    users.push({ id: 1, un: fd.un.trim().toLowerCase(), name: fd.name.trim(), role: 'owner', ...h, on: true, created: Date.now() });
    saveUsers();
    me = users[0];
    touch();
    audit('owner account created');
    admin();
  } catch (e) {
    err(t('nocrypto'));
  }
};

FORMS.login = async fd => {
  const err = m => { $('#err').textContent = m; };
  try {
    const r = await login(fd.un, fd.pw);
    if (r.ok) return admin();
    err(r.err == 'locked' ? `${t('locked')} ${r.min} ${t('min')}` : t('badlogin'));
  } catch (e) {
    err(t('nocrypto'));
  }
};
