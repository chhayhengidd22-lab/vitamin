import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = fs.existsSync(path.join(__dirname, 'shop-clothes', 'index.html')) ? __dirname : process.cwd();
const CLOTHES_ROOT = path.join(BASE, 'shop-clothes');
const VITAMIN_ROOT = path.join(BASE, 'shop-vitamin');
const DATA_DIR = path.join(CLOTHES_ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'kroma-db.json');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '6mb' }));

// Mount VitaCare cleanly under /shop-vitamin (and legacy /vitacare)
app.use('/shop-vitamin', express.static(VITAMIN_ROOT));
app.use('/vitacare', (_req, res) => res.redirect('/shop-vitamin/index.html'));

// Mount KROMA Fashion cleanly at root / and /shop-clothes
app.use('/shop-clothes', (_req, res) => res.redirect('/'));
app.use(express.static(CLOTHES_ROOT));

function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.p) && Array.isArray(parsed.o)) return parsed;
    }
  } catch (e) {}
  return null;
}

function writeDb(data) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (e) {
    return false;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, projects: ['shop-clothes', 'shop-vitamin'] });
});

app.get('/api/store', (_req, res) => {
  const db = readDb();
  if (!db) return res.json({ empty: true });
  res.json(db);
});

app.put('/api/store', (req, res) => {
  const body = req.body;
  if (!body || !Array.isArray(body.p) || !Array.isArray(body.o)) {
    return res.status(400).json({ error: 'Invalid store payload' });
  }
  writeDb({
    p: body.p,
    o: body.o,
    r: Array.isArray(body.r) ? body.r : [],
    inq: Array.isArray(body.inq) ? body.inq : [],
    cfg: body.cfg && typeof body.cfg === 'object' ? body.cfg : undefined
  });
  res.json({ ok: true });
});

app.post('/api/orders', (req, res) => {
  const order = req.body;
  if (!order || !order.nm || !order.ph || !Array.isArray(order.it)) {
    return res.status(400).json({ error: 'Invalid order payload' });
  }
  const db = readDb();
  if (db) {
    order.it.forEach(item => {
      const prod = db.p.find(x => x.id == item.id);
      if (prod) prod.st = Math.max(0, Number(prod.st) - Number(item.q || 0));
    });
    db.o.unshift(order);
    writeDb(db);
  }
  res.json({ ok: true, id: order.id });
});

app.post('/api/inquiries', (req, res) => {
  const inq = req.body;
  if (!inq || !inq.nm || !inq.ph || !inq.msg) {
    return res.status(400).json({ error: 'Invalid inquiry payload' });
  }
  const db = readDb();
  if (db) {
    db.inq = Array.isArray(db.inq) ? db.inq : [];
    db.inq.unshift(inq);
    writeDb(db);
  }
  res.json({ ok: true });
});

app.get('/admin', (_req, res) => {
  res.redirect('/admin/index.html');
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(CLOTHES_ROOT, 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Workspace server running at http://0.0.0.0:${PORT} (KROMA at /, VitaCare at /shop-vitamin)`);
  });
}

export default app;
