import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { compileBookEdition } from './realizer';
import type { EditionId } from './types';
import { verifyCompiledBook, verifyCompiledPdf } from './verifier';

const EDITIONS: EditionId[] = ['en-US', 'ar-JO', 'ms-JR'];

for (const edition of EDITIONS) {
  test(`4-layer verification passes completely for ${edition}`, () => {
    const book = compileBookEdition(edition);
    const report = verifyCompiledBook(book);

    for (const layer of report.layers) {
      assert.equal(
        layer.passed,
        true,
        `${edition} failed ${layer.name}: ${layer.details.join(' | ')}`,
      );
    }

    assert.equal(report.passed, true, `${edition} overall verification failed`);
    assert.ok(
      report.totalWordCount >= 300_000,
      `${edition} word count ${report.totalWordCount} is below 300,000`,
    );
    assert.ok(
      report.twistRatio >= 0.7,
      `${edition} twist ratio ${report.twistRatio} is below 0.70`,
    );
    assert.equal(
      report.typographyErrors.length,
      0,
      `${edition} typography errors: ${report.typographyErrors.join(', ')}`,
    );
    assert.ok(
      report.uniqueParagraphRatio >= 0.99,
      `${edition} unique paragraph ratio ${report.uniqueParagraphRatio} is below 0.99`,
    );
  });
}

const STANDALONE_PDFS: { edition: EditionId; file: string }[] = [
  { edition: 'en-US', file: 'Alex_Vance_The_Ledger_of_4B_Original_English.pdf' },
  { edition: 'ar-JO', file: 'Alex_Vance_Daftar_Shuqqah_4B_Jordanian_Arabic.pdf' },
  { edition: 'ms-JR', file: 'Alex_Vance_Buku_Rekod_4B_Johor_Riau_Malay.pdf' },
];

for (const item of STANDALONE_PDFS) {
  test(`Standalone compiled PDF for ${item.edition} passes binary & page integrity checks`, async () => {
    const pdfPath = path.resolve(process.cwd(), 'public/books', item.file);
    assert.equal(fs.existsSync(pdfPath), true, `Missing standalone PDF: ${item.file}`);
    const pdfResult = await verifyCompiledPdf(pdfPath, 700);
    assert.equal(
      pdfResult.passed,
      true,
      `${item.file} integrity failed: ${pdfResult.errors.join('; ')}`,
    );
    assert.ok(pdfResult.pageCount >= 700, `Unexpected low page count: ${pdfResult.pageCount}`);
  });
}
