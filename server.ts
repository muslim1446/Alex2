import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EDITION_FILES: Record<string, string> = {
  'en-US': 'Alex_Vance_The_Ledger_of_4B_Original_English.pdf',
  'ar-JO': 'Alex_Vance_Daftar_Shuqqah_4B_Jordanian_Arabic.pdf',
  'ms-JR': 'Alex_Vance_Buku_Rekod_4B_Johor_Riau_Malay.pdf',
};

function resolveBookPdfPath(filename: string): string | null {
  const candidates = [
    path.resolve(__dirname, 'public/books', filename),
    path.resolve(__dirname, 'dist/books', filename),
    path.resolve(process.cwd(), 'public/books', filename),
    path.resolve(process.cwd(), 'dist/books', filename),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function streamBookPdf(res: express.Response, edition: string) {
  const filename = EDITION_FILES[edition];
  if (!filename) {
    res.status(404).send('Edition not found.');
    return;
  }
  const pdfPath = resolveBookPdfPath(filename);
  if (!pdfPath) {
    res.status(404).send('Book PDF not found.');
    return;
  }
  const stat = fs.statSync(pdfPath);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Length', String(stat.size));
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Cache-Control', 'no-store');
  const stream = fs.createReadStream(pdfPath);
  stream.on('error', (err) => {
    if (!res.headersSent) {
      res.status(500).send(err.message);
    }
  });
  stream.pipe(res);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.get('/api/book/download/:edition', (req, res) => {
    streamBookPdf(res, req.params.edition);
  });

  app.get('/api/book/download', (_req, res) => {
    streamBookPdf(res, 'en-US');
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
