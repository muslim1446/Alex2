import fs from 'node:fs/promises';
import path from 'node:path';
import { renderStandaloneBookPdf } from '../src/book/pdfRenderer';
import { compileBookEdition } from '../src/book/realizer';
import type { EditionId } from '../src/book/types';
import { verifyCompiledBook, verifyCompiledPdf } from '../src/book/verifier';

export const EDITION_PDF_FILES: Record<EditionId, string> = {
  'en-US': 'Alex_Vance_The_Ledger_of_4B_Original_English.pdf',
  'ar-JO': 'Alex_Vance_Daftar_Shuqqah_4B_Jordanian_Arabic.pdf',
  'ms-JR': 'Alex_Vance_Buku_Rekod_4B_Johor_Riau_Malay.pdf',
};

async function main() {
  const outDir = path.resolve(process.cwd(), 'public/books');
  await fs.mkdir(outDir, { recursive: true });

  // Remove old omnibus PDF if present
  await fs
    .rm(path.join(outDir, 'Alex_2016_2026_International_Three_Editions.pdf'), { force: true })
    .catch(() => {});

  const editions: EditionId[] = ['en-US', 'ar-JO', 'ms-JR'];

  for (const ed of editions) {
    console.log(`Compiling & running 4-layer verification for ${ed}...`);
    const book = compileBookEdition(ed);
    const report = verifyCompiledBook(book);
    if (!report.passed) {
      console.error(`Verification failed for ${ed}:`, JSON.stringify(report, null, 2));
      process.exit(1);
    }
    console.log(
      `  ✓ ${ed}: ${report.totalWordCount.toLocaleString('en-US')} words | twists ${(report.twistRatio * 100).toFixed(0)}% | unique ${(report.uniqueParagraphRatio * 100).toFixed(2)}% | typoErrors ${report.typographyErrors.length}`,
    );

    const outPath = path.join(outDir, EDITION_PDF_FILES[ed]);
    console.log(`  Rendering standalone 6x9 PDF -> ${EDITION_PDF_FILES[ed]}...`);
    const renderStats = await renderStandaloneBookPdf(book, outPath);
    console.log(
      `  ✓ ${EDITION_PDF_FILES[ed]}: ${renderStats.pageCount} pages, ${(renderStats.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`,
    );

    const pdfCheck = await verifyCompiledPdf(outPath, 700);
    if (!pdfCheck.passed) {
      console.error(`Compiled PDF verification failed for ${ed}:`, pdfCheck.errors);
      process.exit(1);
    }
  }

  console.log('✓ All 3 separate standalone PDFs compiled and verified across all 4 layers.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
