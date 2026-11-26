/* PAGE: Users (owner only) — add/edit/disable/delete accounts, roles, password reset. */
PAGES.usr = () =>
  `<div class="tbar"><span class="grow"></span><button class="btn red sm" data-act="uadd">+ ${t('adduser')}</button></div>
  <div class="panel tw"><table><tr><th>${t('name')}</th><th>${t('user')}</th><th>${t('role')}</th><th>${t('status')}</th><th>${t('lastlogin')}</th><th></th></tr>${users
    .map(
      u =>
        `<tr><td>${esc(u.name)}${u.id == me.id ? ` <small class="mut">(${t('you')})</small>` : ''}</td><td>${esc(u.un)}</td><td>${t(u.role)}</td><td>${
          u.on !== false ? badge(t('active'), 'ok') : badge(t('disabled'), 'bad')
        }</td><td>${fmtD(u.last)}</td><td class="acts"><button class="btn ghost sm" data-act="ued" data-v="${u.id}">${t('edit')}</button> <button class="btn ghost sm" data-act="udel" data-v="${u.id}">${t('del')}</button></td></tr>`
    )
    .join('')}</table></div>`;

function userForm(id) {
  const u = users.find(x => x.id == id) || { name: '', un: '', role: 'staff', on: true };
  modal(`<h3>${id ? t('edituser') : t('adduser')}</h3><form data-form="user"><input type="hidden" name="id" value="${id || ''}"><div class="fg">
  <label>${t('fullname')}<input class="in" name="name" value="${esc(u.name)}" required></label>
  <label>${t('user')}<input class="in" name="un" value="${esc(u.un)}" ${id ? 'readonly' : 'required'} autocomplete="off"></label>
  <label>${t('role')}<select class="in" name="role">${Object.keys(PERM).map(r => `<option value="${r}" ${u.role == r ? 'selected' : ''}>${t(r)}</option>`).join('')}</select></label>
  <label>${id ? t('newpwOpt') : t('pw')}<input class="in" name="pw" type="password" ${id ? '' : 'required'} autocomplete="new-password"></label>
  <label class="full chk"><input type="checkbox" name="on" ${u.on !== false ? 'checked' : ''}> ${t('active')}</label></div><p class="err" id="err"></p>
  <div class="mact"><button type="button" class="btn ghost sm" data-act="mclose">${t('cancel')}</button><button class="btn red sm">${t('save')}</button></div></form>`);
}

FORMS.user = async fd => {
  const err = m => { $('#err').textContent = m; };
  const id = +fd.id;
  const un = fd.un.trim().toLowerCase();
  const on = !!fd.on;
  if (!fd.name.trim() || !un) return err(t('fillall'));
  if (fd.pw && !pwOk(fd.pw)) return err(t('pwrule'));
  let u = users.find(x => x.id == id);
  if (!u && users.some(x => x.un == un)) return err(t('exists'));
  if (u && u.role == 'owner' && (fd.role != 'owner' || !on) && owners().length < 2) return err(t('cantself'));
  if (u && u.id == me.id && !on) return err(t('cantself'));
  try {
    const h = fd.pw ? await hashPw(fd.pw) : null;
    if (u) Object.assign(u, { name: fd.name.trim(), role: fd.role, on }, h || {});
    else users.push({ id: Math.max(0, ...users.map(x => x.id)) + 1, un, name: fd.name.trim(), role: fd.role, on, created: Date.now(), ...h });
    audit(u ? 'user edited' : 'user added', un);
    saveUsers();
    me = users.find(x => x.id == me.id);
    closeModal();
    drawPage();
    toast(t('saved'));
  } catch (e) {
    err(t('nocrypto'));
  }
};

ACTS.uadd = () => userForm();
ACTS.ued = v => userForm(+v);
ACTS.udel = v => {
  const u = users.find(x => x.id == +v);
  if (!u) return;
  if (u.id == me.id || (u.role == 'owner' && owners().length < 2)) {
    toast(t('cantself'));
    return;
  }
  if (!confirm(t('confirmDel'))) return;
  users = users.filter(x => x.id != u.id);
  audit('user deleted', u.un);
  saveUsers();
  drawPage();
  toast(t('deleted'));
};
