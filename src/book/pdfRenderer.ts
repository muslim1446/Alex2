import { PDFDocument } from 'pdf-lib';
import { chromium } from 'playwright-core';
import { ALEX_PSYCHOMETRIC_PROFILE } from './psychology';
import type { CompiledBook, EditionId } from './types';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bookBaseCss(edition: EditionId): string {
  const isRtl = edition === 'ar-JO';
  const fontFamily = isRtl
    ? `'Noto Naskh Arabic', 'Noto Sans Arabic', serif`
    : `'Noto Serif', Georgia, serif`;

  return `
    @page {
      size: 6in 9in;
      margin: 0.78in 0.72in 0.82in 0.78in;
    }
    * {
      box-sizing: border-box;
    }
    html, body {
      margin: 0;
      padding: 0;
      font-family: ${fontFamily};
      font-size: ${isRtl ? '10.6pt' : '10.2pt'};
      line-height: ${isRtl ? '1.72' : '1.48'};
      color: #161616;
      background: #ffffff;
      direction: ${isRtl ? 'rtl' : 'ltr'};
      text-rendering: optimizeLegibility;
      -webkit-font-smoothing: antialiased;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
    /* Full-bleed dark matte cover sheet */
    .cover-sheet {
      width: 6in;
      height: 9in;
      background: #101216;
      color: #f4efe6;
      padding: 0.75in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid #101216;
      page-break-after: always;
      break-after: page;
    }
    .cover-frame {
      border: 1.5pt solid #c6a562;
      padding: 0.55in 0.45in;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
    }
    .cover-kicker {
      font-size: 8.5pt;
      letter-spacing: ${isRtl ? '0' : '0.18em'};
      text-transform: uppercase;
      color: #c6a562;
      font-weight: 700;
    }
    .cover-title {
      font-size: ${isRtl ? '30pt' : '27pt'};
      line-height: 1.25;
      font-weight: 700;
      margin: 0.25in 0 0.14in;
      color: #ffffff;
    }
    .cover-subtitle {
      font-size: 10.5pt;
      line-height: 1.5;
      color: #d6cfc2;
      margin: 0 auto;
      max-width: 3.9in;
    }
    .cover-rule {
      width: 1.2in;
      height: 1.2pt;
      background: #c6a562;
      margin: 0.22in auto;
    }
    .cover-author {
      font-size: 13pt;
      font-weight: 700;
      letter-spacing: ${isRtl ? '0' : '0.1em'};
      color: #f6eedf;
    }
    .cover-meta {
      font-size: 8.5pt;
      color: #a9a295;
      line-height: 1.55;
    }

    /* Front Matter */
    .half-title-page {
      height: 7.3in;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
    }
    .half-title-page h1 {
      font-size: 20pt;
      font-weight: 700;
      margin: 0;
    }
    .title-page {
      height: 7.3in;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      padding: 0.5in 0.2in;
    }
    .title-page h1 {
      font-size: 26pt;
      margin: 0 0 0.16in;
      line-height: 1.25;
    }
    .title-page .sub {
      font-size: 11pt;
      color: #3a3a3a;
      margin: 0 auto;
      max-width: 4in;
    }
    .title-page .byline {
      font-size: 13pt;
      font-weight: 700;
      margin-top: 0.5in;
    }
    .title-page .imprint {
      font-size: 9pt;
      color: #444;
      border-top: 0.75pt solid #888;
      padding-top: 0.14in;
      width: 3.4in;
      margin: 0 auto;
    }
    .copyright-page {
      height: 7.3in;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      font-size: 8.5pt;
      line-height: 1.55;
      color: #333;
    }
    .copyright-page p {
      margin: 0 0 0.09in;
      text-indent: 0;
    }
    .dedication-page, .epigraph-page {
      height: 7.2in;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: 0 0.45in;
    }
    .dedication-page p, .epigraph-page p {
      font-style: ${isRtl ? 'normal' : 'italic'};
      font-size: 11pt;
      line-height: 1.75;
      text-indent: 0;
    }

    /* Psychometric Table & TOC */
    .dossier-heading {
      font-size: 14pt;
      font-weight: 700;
      margin: 0 0 0.16in;
      border-bottom: 1pt solid #222;
      padding-bottom: 0.08in;
    }
    .dossier-table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.16in 0 0.2in;
      font-size: 8.4pt;
    }
    .dossier-table th, .dossier-table td {
      border: 0.6pt solid #999;
      padding: 4.5pt 6pt;
      text-align: ${isRtl ? 'right' : 'left'};
      vertical-align: top;
    }
    .dossier-table th {
      background: #f0eee9;
      font-weight: 700;
    }
    .toc-title {
      font-size: 15pt;
      font-weight: 700;
      text-align: center;
      margin: 0 0 0.22in;
      border-bottom: 1pt solid #222;
      padding-bottom: 0.1in;
    }
    .toc-part {
      font-size: 9.5pt;
      font-weight: 700;
      margin: 0.14in 0 0.05in;
      color: #111;
      break-after: avoid;
    }
    .toc-row {
      display: flex;
      justify-content: space-between;
      gap: 8pt;
      font-size: 8.3pt;
      line-height: 1.45;
      border-bottom: 0.35pt dotted #ccc;
      padding: 1.5pt 0;
    }

    /* Part Divider */
    .part-divider {
      height: 7.2in;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: 0 0.35in;
    }
    .part-year {
      font-size: 9.5pt;
      letter-spacing: ${isRtl ? '0' : '0.12em'};
      text-transform: uppercase;
      color: #555;
      margin-bottom: 0.16in;
    }
    .part-title {
      font-size: 21pt;
      font-weight: 700;
      line-height: 1.3;
      margin: 0 0 0.22in;
    }
    .part-rule {
      width: 1in;
      height: 1pt;
      background: #333;
      margin: 0 auto 0.2in;
    }
    .part-epigraph {
      font-size: 10.5pt;
      font-style: ${isRtl ? 'normal' : 'italic'};
      color: #333;
      max-width: 3.8in;
      margin: 0 auto;
    }

    /* Chapter Typography */
    .chapter {
      page-break-before: always;
      break-before: page;
    }
    .chapter-header {
      text-align: center;
      margin-bottom: 0.28in;
      padding-bottom: 0.14in;
      border-bottom: 0.75pt solid #333;
      break-after: avoid;
    }
    .chapter-num {
      font-size: 8.5pt;
      letter-spacing: ${isRtl ? '0' : '0.14em'};
      text-transform: uppercase;
      color: #555;
      margin-bottom: 0.06in;
    }
    .chapter-title {
      font-size: 15.5pt;
      font-weight: 700;
      line-height: 1.28;
      margin: 0 0 0.08in;
    }
    .chapter-meta {
      font-size: 8.3pt;
      color: #4a4a4a;
    }
    .prose p {
      margin: 0 0 0.08in;
      text-align: justify;
      text-indent: ${isRtl ? '0.22in' : '0.24in'};
      orphans: 2;
      widows: 2;
    }
    .prose p.first-para {
      text-indent: 0;
    }
    .prose p.first-para::first-letter {
      ${isRtl ? '' : 'font-size: 2.35em; font-weight: 700; float: left; line-height: 0.85; padding-right: 5pt; padding-top: 2pt;'}
    }
    .appendix-row {
      font-size: 8.1pt;
      line-height: 1.45;
      margin: 0 0 0.05in;
      border-bottom: 0.35pt solid #ddd;
      padding-bottom: 2.5pt;
      text-indent: 0;
      text-align: ${isRtl ? 'right' : 'left'};
    }
  `;
}

function renderCoversAndFrontMatterHtml(book: CompiledBook): string {
  const isRtl = book.direction === 'rtl';
  const chapterLabel =
    book.edition === 'ar-JO' ? 'الفصل' : book.edition === 'ms-JR' ? 'Bab' : 'Chapter';

  const tocHtml = book.parts
    .map((part) => {
      const chs = book.chapters.filter((c) => c.part === part.partNumber);
      return `
        <div class="toc-part">${escapeHtml(part.yearRange)} — ${escapeHtml(part.partTitle)}</div>
        ${chs
          .map(
            (c) => `
          <div class="toc-row">
            <span>${escapeHtml(chapterLabel)} ${c.number}: ${escapeHtml(c.title)}</span>
            <span>${escapeHtml(c.dateISO)}</span>
          </div>`,
          )
          .join('')}
      `;
    })
    .join('');

  const dossierRows = ALEX_PSYCHOMETRIC_PROFILE.map(
    (item) => `
      <tr>
        <td>${escapeHtml(item.label[book.edition])}</td>
        <td>${item.score}${item.scale === 'percent' ? '%' : ''}</td>
        <td>${escapeHtml(item.behavioralSignature[book.edition])}</td>
      </tr>
    `,
  ).join('');

  const prologueParas = book.prologue.paragraphs
    .map(
      (p, i) => `<p class="${i === 0 ? 'first-para' : ''}">${escapeHtml(p)}</p>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${book.edition}" dir="${book.direction}">
<head>
  <meta charset="utf-8" />
  <style>
    @page { size: 6in 9in; margin: 0; }
    ${bookBaseCss(book.edition)}
    .padded-front {
      padding: 0.85in 0.78in;
      page-break-before: always;
      break-before: page;
    }
  </style>
</head>
<body>
  <section class="cover-sheet">
    <div class="cover-frame">
      <div class="cover-kicker">${escapeHtml(book.editionLabel)} · ${escapeHtml(book.writingSpan)}</div>
      <div>
        <h1 class="cover-title">${escapeHtml(book.bookTitle)}</h1>
        <div class="cover-rule"></div>
        <p class="cover-subtitle">${escapeHtml(book.subtitle)}</p>
      </div>
      <div>
        <div class="cover-author">${escapeHtml(book.authorName)}</div>
        <div class="cover-meta">
          ${escapeHtml(book.birthDate)}<br/>
          ISBN ${escapeHtml(book.isbn)} · ${book.totalWordCount.toLocaleString('en-US')} ${
            book.edition === 'ar-JO' ? 'كلمة' : book.edition === 'ms-JR' ? 'perkataan' : 'words'
          }
        </div>
      </div>
    </div>
  </section>

  <section class="padded-front">
    <div class="half-title-page">
      <h1>${escapeHtml(book.frontMatter.halfTitle)}</h1>
    </div>
  </section>

  <section class="padded-front">
    <div class="title-page">
      <div style="font-size:9pt; color:#555;">${escapeHtml(book.editionLabel)}</div>
      <div>
        <h1>${escapeHtml(book.bookTitle)}</h1>
        <p class="sub">${escapeHtml(book.subtitle)}</p>
        <p class="byline">${escapeHtml(book.authorName)}</p>
      </div>
      <div class="imprint">
        ${escapeHtml(book.birthDate)}<br/>
        ISBN ${escapeHtml(book.isbn)}
      </div>
    </div>
  </section>

  <section class="padded-front">
    <div class="copyright-page">
      ${book.frontMatter.copyrightNotice.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
    </div>
  </section>

  <section class="padded-front">
    <div class="dedication-page">
      <p>${escapeHtml(book.frontMatter.dedication)}</p>
    </div>
  </section>

  <section class="padded-front">
    <div class="epigraph-page">
      <p>${escapeHtml(book.frontMatter.epigraph)}</p>
    </div>
  </section>

  <section class="padded-front">
    <h2 class="dossier-heading">${escapeHtml(book.frontMatter.psychologicalNoteTitle)}</h2>
    <div class="prose">
      <p class="first-para">${escapeHtml(book.frontMatter.psychologicalNoteParagraphs[0])}</p>
    </div>
    <table class="dossier-table">
      <thead>
        <tr>
          <th>${isRtl ? 'البُعد النفسي' : book.edition === 'ms-JR' ? 'Konstruk Psikometrik' : 'Psychometric Construct'}</th>
          <th>${isRtl ? 'الدرجة' : book.edition === 'ms-JR' ? 'Skor' : 'Score'}</th>
          <th>${isRtl ? 'الأثر السلوكي في السرد' : book.edition === 'ms-JR' ? 'Tandatangan Tingkah Laku' : 'Narrative Behavioral Signature'}</th>
        </tr>
      </thead>
      <tbody>${dossierRows}</tbody>
    </table>
    <div class="prose">
      <p>${escapeHtml(book.frontMatter.psychologicalNoteParagraphs[book.frontMatter.psychologicalNoteParagraphs.length - 1])}</p>
    </div>
  </section>

  <section class="padded-front">
    <h2 class="toc-title">${isRtl ? 'فهرس المحتويات' : book.edition === 'ms-JR' ? 'Isi Kandungan' : 'Table of Contents'}</h2>
    ${tocHtml}
  </section>

  <section class="padded-front">
    <div class="chapter-header">
      <div class="chapter-num">${isRtl ? 'الاستهلال' : book.edition === 'ms-JR' ? 'Prolog' : 'Prologue'}</div>
      <h2 class="chapter-title">${escapeHtml(book.prologue.title)}</h2>
    </div>
    <div class="prose">${prologueParas}</div>
  </section>
</body>
</html>`;
}

function renderChaptersChunkHtml(
  book: CompiledBook,
  startPart: number,
  endPart: number,
  includeBackSection: boolean,
): string {
  const partsHtml = book.parts
    .filter((p) => p.partNumber >= startPart && p.partNumber <= endPart)
    .map((part) => {
      const partChapters = book.chapters.filter((c) => c.part === part.partNumber);
      const chaptersHtml = partChapters
        .map((c) => {
          const entryPrefix =
            book.edition === 'ar-JO'
              ? `الفصل ${c.number}`
              : book.edition === 'ms-JR'
                ? `Bab ${c.number}`
                : `Chapter ${c.number}`;
          const agePrefix =
            book.edition === 'ar-JO'
              ? `العمر ${c.ageYears}`
              : book.edition === 'ms-JR'
                ? `Usia ${c.ageYears}`
                : `Age ${c.ageYears}`;

          return `
            <article class="chapter">
              <header class="chapter-header">
                <div class="chapter-num">${escapeHtml(entryPrefix)} · ${escapeHtml(c.dateISO)} · ${escapeHtml(agePrefix)}</div>
                <h2 class="chapter-title">${escapeHtml(c.title)}</h2>
                <div class="chapter-meta">${escapeHtml(c.location)}</div>
              </header>
              <div class="prose">
                ${c.paragraphs
                  .map(
                    (p, idx) =>
                      `<p class="${idx === 0 ? 'first-para' : ''}">${escapeHtml(p)}</p>`,
                  )
                  .join('')}
              </div>
            </article>
          `;
        })
        .join('');

      return `
        <section class="page-break">
          <div class="part-divider">
            <div class="part-year">${escapeHtml(part.yearRange)}</div>
            <h2 class="part-title">${escapeHtml(part.partTitle)}</h2>
            <div class="part-rule"></div>
            <p class="part-epigraph">${escapeHtml(part.partEpigraph)}</p>
          </div>
        </section>
        ${chaptersHtml}
      `;
    })
    .join('');

  let backHtml = '';
  if (includeBackSection) {
    const epilogueParas = book.epilogue.paragraphs
      .map(
        (p, idx) => `<p class="${idx === 0 ? 'first-para' : ''}">${escapeHtml(p)}</p>`,
      )
      .join('');

    const appendixRows = book.appendix.entries
      .map((entry) => `<p class="appendix-row">${escapeHtml(entry)}</p>`)
      .join('');

    backHtml = `
      <article class="chapter">
        <header class="chapter-header">
          <div class="chapter-num">${book.edition === 'ar-JO' ? 'الختام' : book.edition === 'ms-JR' ? 'Epilog' : 'Epilogue'}</div>
          <h2 class="chapter-title">${escapeHtml(book.epilogue.title)}</h2>
        </header>
        <div class="prose">${epilogueParas}</div>
      </article>
      <article class="chapter">
        <header class="chapter-header">
          <div class="chapter-num">${book.edition === 'ar-JO' ? 'الملحق المرجعي' : book.edition === 'ms-JR' ? 'Lampiran' : 'Appendix'}</div>
          <h2 class="chapter-title">${escapeHtml(book.appendix.title)}</h2>
        </header>
        <div>${appendixRows}</div>
      </article>
    `;
  }

  return `<!doctype html>
<html lang="${book.edition}" dir="${book.direction}">
<head>
  <meta charset="utf-8" />
  <style>${bookBaseCss(book.edition)}</style>
</head>
<body>
  ${partsHtml}
  ${backHtml}
</body>
</html>`;
}

function renderBackCoverHtml(book: CompiledBook): string {
  const blurb =
    book.edition === 'ar-JO'
      ? 'توثيق حيّ من عشر سنوات بقلم أليكس فانس—أشقر، مولود في ٩ آذار ٢٠١٠ بنيويورك، ابن وحيد في بيت معلمين—يروي بصوت المتكلم المباشر كيف تحوّل دفتر علامات أسود من سن السادسة إلى السادسة عشرة إلى خريطة كاشفة لستة وسبعين انقلاباً متشابكاً في الحقيقة.'
      : book.edition === 'ms-JR'
        ? 'Kesaksian sepuluh tahun tulisan tangan Alex Vance—berambut perang, lahir pada 9 Mac 2010 di New York, anak tunggal dua orang guru—yang merakamkan dalam suara orang pertama bagaimana sebuah buku rekod hitam dari usia enam hingga enam belas tahun membongkar tujuh puluh enam pusingan kebenaran bertaut.'
        : 'A ten-year first-person testimony written by Alex Vance—blond, born March 9, 2010 in New York, an only child raised by two teachers—tracing from age six to sixteen how a blank black grade ledger uncovered seventy-six interlocking plot-twist spirals beneath Apartment 4B.';

  return `<!doctype html>
<html lang="${book.edition}" dir="${book.direction}">
<head>
  <meta charset="utf-8" />
  <style>
    @page { size: 6in 9in; margin: 0; }
    ${bookBaseCss(book.edition)}
  </style>
</head>
<body>
  <section class="cover-sheet">
    <div class="cover-frame">
      <div class="cover-kicker">${escapeHtml(book.editionLabel)}</div>
      <div style="text-align:${book.direction === 'rtl' ? 'right' : 'left'}; font-size:10.5pt; line-height:1.7; color:#e5dfd3; padding: 0 0.15in;">
        ${escapeHtml(blurb)}
      </div>
      <div>
        <div class="cover-rule"></div>
        <div class="cover-meta">
          ${escapeHtml(book.authorName)} · ${escapeHtml(book.writingSpan)}<br/>
          ISBN ${escapeHtml(book.isbn)} · ${book.totalWordCount.toLocaleString('en-US')} ${
            book.edition === 'ar-JO' ? 'كلمة' : book.edition === 'ms-JR' ? 'perkataan' : 'words'
          }
        </div>
      </div>
    </div>
  </section>
</body>
</html>`;
}

export async function renderOmnibusPdf(
  books: CompiledBook[],
  outputPath: string,
): Promise<{ pageCount: number; fileSizeBytes: number }> {
  const browser = await chromium.launch({
    executablePath: '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const mergedPdf = await PDFDocument.create();
  mergedPdf.setTitle('The Ledger of 4B — Alex Vance (2016–2026) Trilingual Omnibus');
  mergedPdf.setAuthor('Alex Vance');
  mergedPdf.setSubject(
    'Original American English, Jordanian Arabic, and Johor-Riau Malay Editions',
  );
  mergedPdf.setCreator('International Trade Publishing Compiler');

  const appendPdfBytes = async (pdfBuffer: Buffer) => {
    const chunkDoc = await PDFDocument.load(pdfBuffer);
    const copiedPages = await mergedPdf.copyPages(chunkDoc, chunkDoc.getPageIndices());
    for (const pg of copiedPages) {
      mergedPdf.addPage(pg);
    }
  };

  try {
    const page = await browser.newPage();

    for (const book of books) {
      const isRtl = book.direction === 'rtl';
      const fontFamily = isRtl
        ? "'Noto Naskh Arabic', 'Noto Sans Arabic', serif"
        : "'Noto Serif', Georgia, serif";

      const headerTemplate = `
        <div style="width:100%; font-family:${fontFamily}; font-size:7.8pt; color:#666; padding: 0 0.75in; display:flex; justify-content:space-between; direction:${book.direction};">
          <span>${escapeHtml(book.authorName)}</span>
          <span>${escapeHtml(book.bookTitle)}</span>
        </div>`;

      const footerTemplate = `
        <div style="width:100%; font-family:${fontFamily}; font-size:8pt; color:#444; text-align:center;">
          <span class="pageNumber"></span>
        </div>`;

      // 1. Cover + Front Matter + Prologue
      await page.setContent(renderCoversAndFrontMatterHtml(book), { waitUntil: 'load' });
      const frontPdf = await page.pdf({
        width: '6in',
        height: '9in',
        printBackground: true,
        displayHeaderFooter: false,
        margin: { top: '0in', right: '0in', bottom: '0in', left: '0in' },
      });
      await appendPdfBytes(Buffer.from(frontPdf));

      // 2. Interior Chapters rendered cleanly in 2-part batches (5 chunks per edition) for bounded memory
      const partRanges: [number, number, boolean][] = [
        [1, 2, false],
        [3, 4, false],
        [5, 6, false],
        [7, 8, false],
        [9, 10, true],
      ];

      for (const [startP, endP, includeBack] of partRanges) {
        const html = renderChaptersChunkHtml(book, startP, endP, includeBack);
        await page.setContent(html, { waitUntil: 'load' });
        const bodyPdf = await page.pdf({
          width: '6in',
          height: '9in',
          printBackground: true,
          displayHeaderFooter: true,
          headerTemplate,
          footerTemplate,
          margin: { top: '0.78in', right: '0.72in', bottom: '0.82in', left: '0.78in' },
        });
        await appendPdfBytes(Buffer.from(bodyPdf));
      }

      // 3. Back Cover
      await page.setContent(renderBackCoverHtml(book), { waitUntil: 'load' });
      const backCoverPdf = await page.pdf({
        width: '6in',
        height: '9in',
        printBackground: true,
        displayHeaderFooter: false,
        margin: { top: '0in', right: '0in', bottom: '0in', left: '0in' },
      });
      await appendPdfBytes(Buffer.from(backCoverPdf));
    }
  } finally {
    await browser.close();
  }

  const finalBytes = await mergedPdf.save();
  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, finalBytes);

  return {
    pageCount: mergedPdf.getPageCount(),
    fileSizeBytes: finalBytes.byteLength,
  };
}
