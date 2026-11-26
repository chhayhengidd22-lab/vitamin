/* AUTH — accounts, PBKDF2 password hashing, sessions (30 min idle), lockout, roles, audit log. */
const UK = 'kroma_users';
const LK = 'kroma_log';
const SK = 'kroma_sess';
const LOCK = 'kroma_lock';
const IDLE = 30 * 60 * 1000;
const PERM = {
  owner: ['dash', 'prod', 'ord', 'cus', 'msg', 'usr', 'log', 'set'],
  manager: ['dash', 'prod', 'ord', 'cus', 'msg', 'log', 'set'],
  staff: ['dash', 'ord', 'msg', 'set']
};

const jget = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
const jset = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
};

let users = jget(UK, []);
let me = null;
const saveUsers = () => jset(UK, users);
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function hashPw(pw, salt) {
  if (!(window.crypto && crypto.subtle)) throw new Error('nocrypto');
  const s = salt || b64(crypto.getRandomValues(new Uint8Array(16)));
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64(s), iterations: 150000 }, k, 256);
  return { salt: s, hash: b64(bits) };
}

const pwOk = p => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p);
const can = tab => !!me && PERM[me.role].includes(tab);
const owners = () => users.filter(u => u.role == 'owner' && u.on !== false);

function audit(a, d, who) {
  const l = jget(LK, []);
  l.unshift({ t: Date.now(), u: who || (me ? me.un : '-'), a, d: d || '' });
  jset(LK, l.slice(0, 300));
}

function touch() {
  if (me) try { sessionStorage.setItem(SK, JSON.stringify({ id: me.id, exp: Date.now() + IDLE })); } catch (e) {}
}

function restore() {
  try {
    const s = JSON.parse(sessionStorage.getItem(SK));
    if (s && s.exp > Date.now()) {
      const u = users.find(x => x.id == s.id && x.on !== false);
      if (u) {
        me = u;
        touch();
      }
    }
  } catch (e) {}
}

function logout(why) {
  if (me) audit(why || 'logout');
  me = null;
  try { sessionStorage.removeItem(SK); } catch (e) {}
}

async function login(un, pw) {
  un = un.trim().toLowerCase();
  const lk = jget(LOCK, {});
  const l = lk[un] || { n: 0, until: 0 };
  if (l.until > Date.now()) return { err: 'locked', min: Math.ceil((l.until - Date.now()) / 60000) };
  const u = users.find(x => x.un == un && x.on !== false);
  let ok = false;
  if (u) {
    ok = (await hashPw(pw, u.salt)).hash == u.hash;
  } else {
    await hashPw(pw);
  }
  if (!ok) {
    l.n++;
    if (l.n >= 5) {
      l.until = Date.now() + 5 * 60000;
      l.n = 0;
    }
    lk[un] = l;
    jset(LOCK, lk);
    audit('login failed', un, un);
    return { err: 'bad' };
  }
  delete lk[un];
  jset(LOCK, lk);
  u.last = Date.now();
  saveUsers();
  me = u;
  touch();
  audit('login');
  return { ok: 1 };
}
