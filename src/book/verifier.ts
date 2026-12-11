import fs from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { ALEX_PSYCHOMETRIC_PROFILE, DEVELOPMENTAL_STAGES } from './psychology';
import type {
  CompiledBook,
  DevelopmentalStageId,
  LayerCheckResult,
  VerificationReport,
} from './types';

const TYPOGRAPHY_BAD_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'literal undefined token', regex: /\bundefined\b/ },
  { label: 'literal NaN token', regex: /\bNaN\b/ },
  { label: 'literal [object Object]', regex: /\[object Object\]/ },
  { label: 'replacement char U+FFFD', regex: /\uFFFD/ },
  { label: 'zero-width invisible char', regex: /[\u200B-\u200D\uFEFF]/ },
  { label: 'double consecutive spaces', regex: / {2,}/ },
  { label: 'space before punctuation', regex: / +[,.،؛]/ },
];

export function verifyCompiledBook(book: CompiledBook): VerificationReport {
  const layers: LayerCheckResult[] = [];

  // LAYER 1: Quantitative & International Publishing Structure
  const l1Details: string[] = [];
  const hasMinWords = book.totalWordCount >= 300_000;
  l1Details.push(`Total word count: ${book.totalWordCount} (min 300,000)`);

  const hasAllChapters = book.chapters.length === 100;
  l1Details.push(`Chapter count: ${book.chapters.length} (expected 100)`);

  const firstDate = book.chapters[0]?.dateISO ?? '';
  const lastDate = book.chapters[book.chapters.length - 1]?.dateISO ?? '';
  const validTimeline = firstDate === '2016-03-09' && lastDate === '2026-03-09';
  l1Details.push(`Timeline span: ${firstDate} -> ${lastDate}`);

  const hasPublishingParts =
    book.parts.length === 10 &&
    book.frontMatter.copyrightNotice.length >= 5 &&
    book.prologue.paragraphs.length >= 3 &&
    book.epilogue.paragraphs.length >= 3 &&
    book.appendix.entries.length === 100;
  l1Details.push(`International parts & apparatus complete: ${hasPublishingParts}`);

  const joinedCopyright = book.frontMatter.copyrightNotice.join(' ');
  const standaloneLabelValid =
    book.edition === 'en-US'
      ? book.editionLabel.includes('Mandated Original') &&
        book.editionLabel.includes('Original American English') &&
        !/omnibus/i.test(joinedCopyright)
      : !/omnibus|الثلاثي/i.test(joinedCopyright);
  l1Details.push(`Standalone publication labeling valid (English Original mandated): ${standaloneLabelValid}`);

  const l1Passed =
    hasMinWords && hasAllChapters && validTimeline && hasPublishingParts && standaloneLabelValid;
  layers.push({
    layer: 1,
    name: 'Layer 1: Word Count >= 300,000 & International Book Structure',
    passed: l1Passed,
    details: l1Details,
  });

  // LAYER 2: Plot Twist Spiral Ratio (>= 70%) & First-Person Persona Invariants
  const l2Details: string[] = [];
  const meetsTwistRatio = book.twistRatio >= 0.7;
  l2Details.push(
    `Twist spiral ratio: ${(book.twistRatio * 100).toFixed(1)}% (${book.twistChapterCount}/100, min 70%)`,
  );

  const invalidSpirals = book.chapters.filter(
    (c) => c.hasTwistSpiral && !(c.reframesChapter > 0 && c.reframesChapter < c.number),
  );
  l2Details.push(`Invalid spiral back-references: ${invalidSpirals.length}`);

  const combinedText = [
    ...book.prologue.paragraphs,
    ...book.chapters.flatMap((c) => c.paragraphs),
    ...book.epilogue.paragraphs,
  ].join('\n');

  let personaChecks = false;
  if (book.edition === 'en-US') {
    personaChecks =
      combinedText.includes('I ') &&
      combinedText.includes('Alex Vance') &&
      combinedText.includes('March 9, 2010') &&
      combinedText.includes('blond') &&
      combinedText.includes('only child') &&
      combinedText.includes('teachers') &&
      !/\bAlex (looked|walked|thought|wrote) his\b/i.test(combinedText);
  } else if (book.edition === 'ar-JO') {
    personaChecks =
      combinedText.includes('أنا') &&
      combinedText.includes('أليكس فانس') &&
      combinedText.includes('٩ آذار ٢٠١٠') &&
      combinedText.includes('أشقر') &&
      combinedText.includes('ابن وحيد') &&
      (combinedText.includes('معلمين') || combinedText.includes('التدريس'));
  } else {
    personaChecks =
      combinedText.includes('aku') &&
      combinedText.includes('Alex Vance') &&
      combinedText.includes('9 Mac 2010') &&
      combinedText.includes('rambut perang') &&
      combinedText.includes('anak tunggal') &&
      (combinedText.includes('guru') || combinedText.includes('pendidik'));
  }
  l2Details.push(`First-person Alex persona & immutable biography intact: ${personaChecks}`);

  const l2Passed = meetsTwistRatio && invalidSpirals.length === 0 && personaChecks;
  layers.push({
    layer: 2,
    name: 'Layer 2: >= 70% Plot Twist Spiral & First-Person Persona Invariants',
    passed: l2Passed,
    details: l2Details,
  });

  // LAYER 3: Developmental Psychology Calibration & Anti-Laziness Uniqueness
  const l3Details: string[] = [];
  const presentStages = new Set(book.chapters.map((c) => c.stageId));
  const allStagesPresent = ([1, 2, 3, 4, 5, 6] as DevelopmentalStageId[]).every((id) =>
    presentStages.has(id),
  );
  l3Details.push(`Developmental psychology stages represented: ${presentStages.size}/6`);

  const dossierJoined = book.frontMatter.psychologicalNoteParagraphs.join('\n');
  const expectedConstructsPresent = ALEX_PSYCHOMETRIC_PROFILE.every((c) =>
    dossierJoined.includes(c.label[book.edition]),
  );
  const stageTheoryMarkers = Object.values(DEVELOPMENTAL_STAGES).every(
    (s) => s.piagetStage[book.edition].length > 5 && s.eriksonCrisis[book.edition].length > 5,
  );
  l3Details.push(`Psychometric dossier (20/60/70/20/70/90/60/10/90 & 12/6) embedded: ${expectedConstructsPresent}`);

  const allParagraphs = book.chapters.flatMap((c) => c.paragraphs);
  const uniqueParagraphCount = new Set(allParagraphs).size;
  const uniqueParagraphRatio =
    allParagraphs.length > 0 ? uniqueParagraphCount / allParagraphs.length : 0;
  l3Details.push(
    `Unique chapter paragraphs: ${uniqueParagraphCount}/${allParagraphs.length} (${(uniqueParagraphRatio * 100).toFixed(2)}%)`,
  );

  const l3Passed =
    allStagesPresent &&
    expectedConstructsPresent &&
    stageTheoryMarkers &&
    uniqueParagraphRatio >= 0.99;
  layers.push({
    layer: 3,
    name: 'Layer 3: Psychological Profiling Fidelity & Non-Repetition Audit',
    passed: l3Passed,
    details: l3Details,
  });

  // LAYER 4: Zero Typography Errors
  const typographyErrors: string[] = [];
  const allTextBlocks: { loc: string; text: string }[] = [
    { loc: 'bookTitle', text: book.bookTitle },
    { loc: 'subtitle', text: book.subtitle },
    { loc: 'dedication', text: book.frontMatter.dedication },
    { loc: 'epigraph', text: book.frontMatter.epigraph },
    ...book.frontMatter.copyrightNotice.map((t, i) => ({ loc: `copyright[${i}]`, text: t })),
    ...book.frontMatter.psychologicalNoteParagraphs.map((t, i) => ({
      loc: `psychNote[${i}]`,
      text: t,
    })),
    ...book.prologue.paragraphs.map((t, i) => ({ loc: `prologue[${i}]`, text: t })),
    ...book.parts.map((p) => ({
      loc: `part[${p.partNumber}]`,
      text: `${p.yearRange} ${p.partTitle} ${p.partEpigraph}`,
    })),
    ...book.chapters.flatMap((c) => [
      { loc: `ch${c.number}.title`, text: c.title },
      { loc: `ch${c.number}.loc`, text: c.location },
      ...c.paragraphs.map((p, idx) => ({ loc: `ch${c.number}.p${idx}`, text: p })),
    ]),
    ...book.epilogue.paragraphs.map((t, i) => ({ loc: `epilogue[${i}]`, text: t })),
    ...book.appendix.entries.map((t, i) => ({ loc: `appendix[${i}]`, text: t })),
  ];

  for (const item of allTextBlocks) {
    for (const pat of TYPOGRAPHY_BAD_PATTERNS) {
      if (pat.regex.test(item.text)) {
        typographyErrors.push(`${item.loc}: ${pat.label}`);
        if (typographyErrors.length >= 25) break;
      }
    }
    if (typographyErrors.length >= 25) break;
  }

  const l4Passed = typographyErrors.length === 0;
  layers.push({
    layer: 4,
    name: 'Layer 4: Zero Typography Errors & Clean Publishing Markup',
    passed: l4Passed,
    details: [
      `Scanned ${allTextBlocks.length} text units; typography defects: ${typographyErrors.length}`,
      ...typographyErrors,
    ],
  });

  const passed = layers.every((l) => l.passed);

  return {
    edition: book.edition,
    passed,
    totalWordCount: book.totalWordCount,
    chapterCount: book.chapters.length,
    twistChapterCount: book.twistChapterCount,
    twistRatio: book.twistRatio,
    uniqueParagraphRatio,
    typographyErrors,
    layers,
  };
}

export interface PdfIntegrityResult {
  passed: boolean;
  fileSizeBytes: number;
  pageCount: number;
  errors: string[];
}

export async function verifyCompiledPdf(
  pdfPath: string,
  minPages = 700,
): Promise<PdfIntegrityResult> {
  const errors: string[] = [];
  const bytes = await fs.readFile(pdfPath);
  const fileSizeBytes = bytes.byteLength;

  if (!bytes.subarray(0, 5).toString('ascii').startsWith('%PDF-')) {
    errors.push('Missing %PDF- header signature');
  }
  if (fileSizeBytes < 1_000_000) {
    errors.push(`PDF unexpectedly small (${fileSizeBytes} bytes)`);
  }

  let pageCount = 0;
  try {
    const doc = await PDFDocument.load(bytes);
    pageCount = doc.getPageCount();
    if (pageCount < minPages) {
      errors.push(`Expected >= ${minPages} pages, got ${pageCount}`);
    }
  } catch (err) {
    errors.push(`PDFDocument.load failed: ${(err as Error).message}`);
  }

  return {
    passed: errors.length === 0,
    fileSizeBytes,
    pageCount,
    errors,
  };
}
