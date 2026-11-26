/* STORAGE — instant localStorage load + transparent background sync with Express /api/store when available. */
let db;
try {
  db = JSON.parse(localStorage.getItem(K));
} catch (e) {}

function normalizeDb(d) {
  const base = seed0();
  if (!d || !Array.isArray(d.p) || !Array.isArray(d.o)) return seed();
  d.p.forEach(p => {
    const def = base.p.find(x => x.id == p.id);
    if (def) {
      if (!p.mat) p.mat = def.mat;
      if (!p.desc) p.desc = def.desc;
      if (!p.sku) p.sku = def.sku;
      if (!p.cols) p.cols = def.cols;
    }
  });
  d.o.forEach(o => { o.d = o.d || Date.now(); });
  if (!Array.isArray(d.r)) d.r = base.r;
  if (!Array.isArray(d.inq)) d.inq = base.inq;
  return d;
}

db = normalizeDb(db);

const syncToServer = () => {
  try {
    fetch('/api/store', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p: db.p,
        o: db.o,
        r: db.r,
        inq: db.inq,
        cfg: { freeShip: FREE_SHIP, rates: RATES, store: STORE_CFG }
      })
    }).catch(() => {});
  } catch (e) {}
};

const save = () => {
  try {
    localStorage.setItem(K, JSON.stringify(db));
  } catch (e) {}
  syncToServer();
};

(async () => {
  try {
    const res = await fetch('/api/store');
    if (!res.ok) return;
    const remote = await res.json();
    if (remote && remote.empty) {
      syncToServer();
      return;
    }
    if (remote && Array.isArray(remote.p) && Array.isArray(remote.o)) {
      db = normalizeDb(remote);
      if (remote.cfg) {
        if (remote.cfg.freeShip >= 0) FREE_SHIP = remote.cfg.freeShip;
        Object.assign(RATES, remote.cfg.rates || {});
        if (remote.cfg.store) Object.assign(STORE_CFG, remote.cfg.store);
        try { localStorage.setItem('kroma_cfg', JSON.stringify(remote.cfg)); } catch (e) {}
      }
      try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {}
      if (typeof route === 'function') route(true);
    }
  } catch (e) {}
})();
