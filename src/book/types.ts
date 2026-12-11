export type EditionId = 'en-US' | 'ar-JO' | 'ms-JR';

export type DevelopmentalStageId = 1 | 2 | 3 | 4 | 5 | 6;

export interface LocalizedText {
  'en-US': string;
  'ar-JO': string;
  'ms-JR': string;
}

export interface DialogueTurn {
  speaker: 'alex' | 'father' | 'mother' | 'other';
  speakerLabel: LocalizedText;
  line: LocalizedText;
  subtext: LocalizedText;
}

export interface ChapterBlueprint {
  number: number; // 1..100
  part: number; // 1..10 (Year 1..Year 10, 2016-2026)
  dateISO: string; // YYYY-MM-DD
  ageYears: number;
  ageMonths: number;
  stageId: DevelopmentalStageId;
  title: LocalizedText;
  location: LocalizedText;
  timeOfDay: LocalizedText;
  hasTwistSpiral: boolean;
  reframesChapter: number; // 0 if opening seed, otherwise 1..(number-1)
  twistType:
    | 'false-premise-collapse'
    | 'timeline-inversion'
    | 'identity-recontextualization'
    | 'double-agent-motive'
    | 'self-implication'
    | 'archive-tampering'
    | 'seed-anchor';
  spatialGeometry: LocalizedText;
  kinestheticCue: LocalizedText;
  incitingDetail: LocalizedText;
  falseHypothesis: LocalizedText;
  evidenceArtifact: LocalizedText;
  dialogue: DialogueTurn[];
  twistRevelation: LocalizedText;
  existentialQuestion: LocalizedText;
  forwardHook: LocalizedText;
}

export interface CompiledChapter {
  number: number;
  part: number;
  dateISO: string;
  ageYears: number;
  stageId: DevelopmentalStageId;
  title: string;
  location: string;
  hasTwistSpiral: boolean;
  reframesChapter: number;
  paragraphs: string[];
  wordCount: number;
}

export interface CompiledBook {
  edition: EditionId;
  editionLabel: string;
  direction: 'ltr' | 'rtl';
  bookTitle: string;
  subtitle: string;
  authorName: string;
  birthDate: string;
  writingSpan: string;
  isbn: string;
  frontMatter: {
    halfTitle: string;
    copyrightNotice: string[];
    dedication: string;
    epigraph: string;
    psychologicalNoteTitle: string;
    psychologicalNoteParagraphs: string[];
  };
  prologue: {
    title: string;
    paragraphs: string[];
    wordCount: number;
  };
  parts: {
    partNumber: number;
    yearRange: string;
    partTitle: string;
    partEpigraph: string;
  }[];
  chapters: CompiledChapter[];
  epilogue: {
    title: string;
    paragraphs: string[];
    wordCount: number;
  };
  appendix: {
    title: string;
    entries: string[];
    wordCount: number;
  };
  totalWordCount: number;
  twistChapterCount: number;
  twistRatio: number;
}

export interface LayerCheckResult {
  layer: 1 | 2 | 3 | 4;
  name: string;
  passed: boolean;
  details: string[];
}

export interface VerificationReport {
  edition: EditionId;
  passed: boolean;
  totalWordCount: number;
  chapterCount: number;
  twistChapterCount: number;
  twistRatio: number;
  uniqueParagraphRatio: number;
  typographyErrors: string[];
  layers: LayerCheckResult[];
}
