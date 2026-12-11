import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PDF_FILENAME = 'Alex_2016_2026_International_Three_Editions.pdf';

function resolveBookPdfPath(): string | null {
  const candidates = [
    path.resolve(__dirname, 'public/books', PDF_FILENAME),
    path.resolve(__dirname, 'dist/books', PDF_FILENAME),
    path.resolve(process.cwd(), 'public/books', PDF_FILENAME),
    path.resolve(process.cwd(), 'dist/books', PDF_FILENAME),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.get('/api/book/download', (_req, res) => {
    const pdfPath = resolveBookPdfPath();
    if (!pdfPath) {
      res.status(404).send('Book PDF not found.');
      return;
    }
    const stat = fs.statSync(pdfPath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Content-Disposition', `attachment; filename="${PDF_FILENAME}"`);
    res.setHeader('Cache-Control', 'no-store');
    const stream = fs.createReadStream(pdfPath);
    stream.on('error', (err) => {
      if (!res.headersSent) {
        res.status(500).send(err.message);
      }
    });
    stream.pipe(res);
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
