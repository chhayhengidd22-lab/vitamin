import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = fs.existsSync(path.join(__dirname, 'index.html')) ? __dirname : process.cwd();
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.static(ROOT));

app.get('/admin', (_req, res) => {
  res.redirect('/admin/index.html');
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VitaCare server running at http://0.0.0.0:${PORT}`);
  });
}

export default app;
