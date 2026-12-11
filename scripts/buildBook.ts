import path from 'node:path';
import { renderOmnibusPdf } from '../src/book/pdfRenderer';
import { compileBookEdition } from '../src/book/realizer';
import type { CompiledBook, EditionId } from '../src/book/types';
import { verifyCompiledBook, verifyCompiledPdf } from '../src/book/verifier';

async function main() {
  const editions: EditionId[] = ['en-US', 'ar-JO', 'ms-JR'];
  const books: CompiledBook[] = [];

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
    books.push(book);
  }

  const outPath = path.resolve(
    process.cwd(),
    'public/books/Alex_2016_2026_International_Three_Editions.pdf',
  );
  console.log(`Rendering trilingual 6x9 omnibus PDF to ${outPath}...`);
  const renderStats = await renderOmnibusPdf(books, outPath);
  console.log(
    `  ✓ Rendered PDF: ${renderStats.pageCount} pages, ${(renderStats.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`,
  );

  const pdfCheck = await verifyCompiledPdf(outPath);
  if (!pdfCheck.passed) {
    console.error('Compiled PDF verification failed:', pdfCheck.errors);
    process.exit(1);
  }
  console.log('✓ All 4 verification layers + compiled PDF integrity check passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
