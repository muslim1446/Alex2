import { ALL_CHAPTERS, BOOK_PARTS } from './chapters';
import { AR_JO_BOOK_META, buildArJoChapter } from './lexicon/ar_jo';
import { EN_US_BOOK_META, buildEnUsChapter } from './lexicon/en_us';
import { MS_JR_BOOK_META, buildMsJrChapter } from './lexicon/ms_jr';
import type { CompiledBook, CompiledChapter, EditionId } from './types';

export function normalizeBookText(input: string): string {
  return input
    .replace(/\uFFFD/g, '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/ +\n/g, '\n')
    .replace(/ ,/g, ',')
    .replace(/ \./g, '.')
    .replace(/ ،/g, '،')
    .replace(/ ؛/g, '؛')
    .trim();
}

export function countBookWords(text: string): number {
  const matches = text.trim().match(/\S+/g);
  return matches ? matches.length : 0;
}

function sanitizeChapter(chapter: CompiledChapter): CompiledChapter {
  const paragraphs = chapter.paragraphs.map(normalizeBookText);
  const wordCount = paragraphs.reduce((sum, p) => sum + countBookWords(p), 0);
  return {
    ...chapter,
    title: normalizeBookText(chapter.title),
    location: normalizeBookText(chapter.location),
    paragraphs,
    wordCount,
  };
}

export function compileBookEdition(edition: EditionId): CompiledBook {
  const meta =
    edition === 'en-US'
      ? EN_US_BOOK_META
      : edition === 'ar-JO'
        ? AR_JO_BOOK_META
        : MS_JR_BOOK_META;

  const rawChapters: CompiledChapter[] = ALL_CHAPTERS.map((bp) => {
    if (edition === 'en-US') return buildEnUsChapter(bp, ALL_CHAPTERS);
    if (edition === 'ar-JO') return buildArJoChapter(bp, ALL_CHAPTERS);
    return buildMsJrChapter(bp, ALL_CHAPTERS);
  });

  const chapters = rawChapters.map(sanitizeChapter);

  const frontParagraphs = [
    meta.frontMatter.halfTitle,
    ...meta.frontMatter.copyrightNotice,
    meta.frontMatter.dedication,
    meta.frontMatter.epigraph,
    meta.frontMatter.psychologicalNoteTitle,
    ...meta.frontMatter.psychologicalNoteParagraphs,
  ].map(normalizeBookText);

  const prologueParagraphs = meta.prologue.paragraphs.map(normalizeBookText);
  const prologueWords =
    countBookWords(meta.prologue.title) +
    prologueParagraphs.reduce((s, p) => s + countBookWords(p), 0);

  const epilogueParagraphs = meta.epilogue.paragraphs.map(normalizeBookText);
  const epilogueWords =
    countBookWords(meta.epilogue.title) +
    epilogueParagraphs.reduce((s, p) => s + countBookWords(p), 0);

  const appendixEntries = meta.appendix.buildEntries(chapters).map(normalizeBookText);
  const appendixWords =
    countBookWords(meta.appendix.title) +
    appendixEntries.reduce((s, p) => s + countBookWords(p), 0);

  const frontWords = frontParagraphs.reduce((s, p) => s + countBookWords(p), 0);
  const chaptersWords = chapters.reduce(
    (s, c) => s + c.wordCount + countBookWords(c.title) + countBookWords(c.location),
    0,
  );

  const totalWordCount =
    frontWords + prologueWords + chaptersWords + epilogueWords + appendixWords;

  const twistChapterCount = chapters.filter((c) => c.hasTwistSpiral).length;
  const twistRatio = chapters.length > 0 ? twistChapterCount / chapters.length : 0;

  return {
    edition,
    editionLabel: meta.editionLabel,
    direction: edition === 'ar-JO' ? 'rtl' : 'ltr',
    bookTitle: meta.bookTitle,
    subtitle: meta.subtitle,
    authorName: meta.authorName,
    birthDate: meta.birthDate,
    writingSpan: meta.writingSpan,
    isbn: meta.isbn,
    frontMatter: {
      halfTitle: normalizeBookText(meta.frontMatter.halfTitle),
      copyrightNotice: meta.frontMatter.copyrightNotice.map(normalizeBookText),
      dedication: normalizeBookText(meta.frontMatter.dedication),
      epigraph: normalizeBookText(meta.frontMatter.epigraph),
      psychologicalNoteTitle: normalizeBookText(meta.frontMatter.psychologicalNoteTitle),
      psychologicalNoteParagraphs: meta.frontMatter.psychologicalNoteParagraphs.map(normalizeBookText),
    },
    prologue: {
      title: normalizeBookText(meta.prologue.title),
      paragraphs: prologueParagraphs,
      wordCount: prologueWords,
    },
    parts: BOOK_PARTS.map((p) => ({
      partNumber: p.partNumber,
      yearRange: normalizeBookText(p.yearRange[edition]),
      partTitle: normalizeBookText(p.partTitle[edition]),
      partEpigraph: normalizeBookText(p.partEpigraph[edition]),
    })),
    chapters,
    epilogue: {
      title: normalizeBookText(meta.epilogue.title),
      paragraphs: epilogueParagraphs,
      wordCount: epilogueWords,
    },
    appendix: {
      title: normalizeBookText(meta.appendix.title),
      entries: appendixEntries,
      wordCount: appendixWords,
    },
    totalWordCount,
    twistChapterCount,
    twistRatio,
  };
}
