import type { DevelopmentalStageId, EditionId, LocalizedText } from './types';

export interface PsychometricConstruct {
  key: string;
  score: number;
  scale: 'percent' | 'raw-coping';
  label: LocalizedText;
  behavioralSignature: LocalizedText;
}

/**
 * Psychometric profile calibrated to the attached assessment:
 * Part A (Multiple Intelligences %):
 *   Verbal Linguistics 20%, Mathematical Logic 60%, Space Visual 70%,
 *   Music 20%, Kinesthetics 70%, Intrapersonal 90%, Interpersonal 60%,
 *   Naturalist 10%, Existential 90%
 * Section B (Coping Skills):
 *   Acceptance Skills 12, Problem Solving Skills 6
 */
export const ALEX_PSYCHOMETRIC_PROFILE: PsychometricConstruct[] = [
  {
    key: 'intrapersonal',
    score: 90,
    scale: 'percent',
    label: {
      'en-US': 'Intrapersonal Intelligence (90%)',
      'ar-JO': 'الذكاء الذاتي الداخلي (٩٠٪)',
      'ms-JR': 'Kecerdasan Intrapersonal (90%)',
    },
    behavioralSignature: {
      'en-US': 'Relentless inward auditing, self-interrogation, and private emotional indexing inside the black ledger.',
      'ar-JO': 'مراقبة داخلية ما بتهدى، ومساءلة للنفس، وتوثيق كل شعور بالدفتر الأسود.',
      'ms-JR': 'Audit dalaman yang tidak pernah berhenti, soal siasat kendiri, dan pengindeksan emosi dalam buku rekod hitam.',
    },
  },
  {
    key: 'existential',
    score: 90,
    scale: 'percent',
    label: {
      'en-US': 'Existential Intelligence (90%)',
      'ar-JO': 'الذكاء الوجودي (٩٠٪)',
      'ms-JR': 'Kecerdasan Eksistensial (90%)',
    },
    behavioralSignature: {
      'en-US': 'Early preoccupation with time continuity, identity persistence across sleep, truth versus pedagogy, and mortality.',
      'ar-JO': 'انشغال مبكر باستمرارية الزمن، وهل أنا نفس الشخص بعد ما أصحى، والفرق بين الحقيقة والمنهج.',
      'ms-JR': 'Keasyikan awal tentang kesinambungan masa, keutuhan identiti selepas tidur, dan jurang antara kebenaran dengan pengajaran.',
    },
  },
  {
    key: 'space_visual',
    score: 70,
    scale: 'percent',
    label: {
      'en-US': 'Spatial-Visual Intelligence (70%)',
      'ar-JO': 'الذكاء المكاني البصري (٧٠٪)',
      'ms-JR': 'Kecerdasan Ruang-Visual (70%)',
    },
    behavioralSignature: {
      'en-US': 'Encodes memory as floorplans, sightlines, radiator angles, shadow lengths, and classroom seating geometry.',
      'ar-JO': 'تخزين الذكريات على شكل مخططات غرف، وزوايا نظر، وطول الظل، وترتيب مقاعد الصف.',
      'ms-JR': 'Mengekod ingatan sebagai pelan lantai, garis penglihatan, sudut pemanas besi, panjang bayang, dan geometri susunan meja.',
    },
  },
  {
    key: 'kinesthetics',
    score: 70,
    scale: 'percent',
    label: {
      'en-US': 'Bodily-Kinesthetic Intelligence (70%)',
      'ar-JO': 'الذكاء الحركي الجسدي (٧٠٪)',
      'ms-JR': 'Kecerdasan Kinestetik (70%)',
    },
    behavioralSignature: {
      'en-US': 'Registers truth through physical tension: pulse in the wrist, grip pressure on pencils, sneaker pacing, and stair counts.',
      'ar-JO': 'قراءة الحقيقة من خلال الجسد: نبض المعصم، شدة مسكة القلم، خطوات البوت، وعدّ الدرج.',
      'ms-JR': 'Membaca kebenaran melalui tindak balas tubuh: denyutan nadi pergelangan tangan, cengkaman pensel, langkah kasut, dan kiraan anak tangga.',
    },
  },
  {
    key: 'math_logic',
    score: 60,
    scale: 'percent',
    label: {
      'en-US': 'Mathematical-Logical Intelligence (60%)',
      'ar-JO': 'الذكاء المنطقي الرياضي (٦٠٪)',
      'ms-JR': 'Kecerdasan Logik-Matematik (60%)',
    },
    behavioralSignature: {
      'en-US': 'Audits dates, timestamps, grading discrepancies, Mendelian hair-color odds, and architectural gaps.',
      'ar-JO': 'تدقيق التواريخ والساعات وفروقات العلامات واحتمالات لون الشعر الأشقر بالوراثة.',
      'ms-JR': 'Mengaudit tarikh, cap masa, percanggahan markah ujian, kebarangkalian genetik rambut perang, dan ruang tersorok.',
    },
  },
  {
    key: 'interpersonal',
    score: 60,
    scale: 'percent',
    label: {
      'en-US': 'Interpersonal Intelligence (60%)',
      'ar-JO': 'الذكاء الاجتماعي التفاعلي (٦٠٪)',
      'ms-JR': 'Kecerdasan Interpersonal (60%)',
    },
    behavioralSignature: {
      'en-US': 'Reads adult micro-hesitations and teacher performance masks well enough to spot deception without always grasping the motive.',
      'ar-JO': 'لقط التردد البسيط بعيون الكبار وأقنعة المعلمين، كفاية ليكشف الكذبة حتى لو ما فهم سببها فوراً.',
      'ms-JR': 'Membaca keraguan halus pada wajah orang dewasa dan topeng guru sehingga mampu mengesan dusta walaupun puncanya belum jelas.',
    },
  },
  {
    key: 'verbal',
    score: 20,
    scale: 'percent',
    label: {
      'en-US': 'Verbal-Linguistic Intelligence (20%)',
      'ar-JO': 'الذكاء اللغوي اللفظي (٢٠٪)',
      'ms-JR': 'Kecerdasan Verbal-Linguistik (20%)',
    },
    behavioralSignature: {
      'en-US': 'Distrusts ornamental adjectives; writes in stripped, structural, concrete clauses that tighten under stress.',
      'ar-JO': 'ما بحب الزخرفة بالكلام؛ بكتب بجمل مباشرة وخشنة وواضحة بتنضغط لما يتوتر.',
      'ms-JR': 'Tidak gemar kata sifat yang berbunga; menulis dengan ayat yang ringkas, keras, berstruktur, dan padat ketika tertekan.',
    },
  },
  {
    key: 'music',
    score: 20,
    scale: 'percent',
    label: {
      'en-US': 'Musical Intelligence (20%)',
      'ar-JO': 'الذكاء الموسيقي (٢٠٪)',
      'ms-JR': 'Kecerdasan Muzik (20%)',
    },
    behavioralSignature: {
      'en-US': 'Treats sound strictly as mechanical rhythm—radiator knocks, subway brakes, and door clicks—never melody.',
      'ar-JO': 'بتعامل مع الصوت كإيقاع آلي بس—طقّة الدفاية، فرامل القطار، وصوت القفل—مش كنغم.',
      'ms-JR': 'Menganggap bunyi sekadar rentak mekanikal—ketukan paip pemanas, brek kereta api, dan klik kunci—bukan melodi.',
    },
  },
  {
    key: 'naturalist',
    score: 10,
    scale: 'percent',
    label: {
      'en-US': 'Naturalist Intelligence (10%)',
      'ar-JO': 'الذكاء الطبيعي (١٠٪)',
      'ms-JR': 'Kecerdasan Naturalis (10%)',
    },
    behavioralSignature: {
      'en-US': 'Hyper-urban New York perception; trees, parks, and weather exist only as concrete obstacles or light filters.',
      'ar-JO': 'إدراك مديني بحت لنيويورك؛ الشجر والجو ما إلهم قيمة إلا كعوائق أو إضاءة.',
      'ms-JR': 'Persepsi bandar New York yang tepu; pokok dan cuaca hanya wujud sebagai halangan jalan atau penapis cahaya.',
    },
  },
  {
    key: 'acceptance_skills',
    score: 12,
    scale: 'raw-coping',
    label: {
      'en-US': 'Section B — Acceptance Skills (Score: 12)',
      'ar-JO': 'القسم ب — مهارات التقبّل (العلامة: ١٢)',
      'ms-JR': 'Bahagian B — Kemahiran Penerimaan (Skor: 12)',
    },
    behavioralSignature: {
      'en-US': 'Absorbs shocks silently and adapts internal maps rather than staging immediate external rebellions.',
      'ar-JO': 'امتصاص الصدمات بسكوت وتعديل الخريطة الداخلية بدل المواجهة السريعة.',
      'ms-JR': 'Menyerap kejutan secara senyap dan menyusun semula peta dalaman berbanding memberontak secara melulu.',
    },
  },
  {
    key: 'problem_solving_skills',
    score: 6,
    scale: 'raw-coping',
    label: {
      'en-US': 'Section B — Problem Solving Skills (Score: 6)',
      'ar-JO': 'القسم ب — مهارات حل المشكلات (العلامة: ٦)',
      'ms-JR': 'Bahagian B — Kemahiran Penyelesaian Masalah (Skor: 6)',
    },
    behavioralSignature: {
      'en-US': 'Chronic hesitation before overt intervention until the existential cost forces a sudden spatial counter-move.',
      'ar-JO': 'تردّد طويل قبل أي خطوة عملية لحد ما يوصل الضغط الوجودي لنقطة الانفجار.',
      'ms-JR': 'Keraguan yang berpanjangan sebelum bertindak secara nyata sehingga tekanan eksistensial memaksa langkah balas.',
    },
  },
];

export interface DevelopmentalStageSpec {
  id: DevelopmentalStageId;
  ageRange: string;
  yearsRange: string;
  piagetStage: LocalizedText;
  eriksonCrisis: LocalizedText;
  kohlbergLevel: LocalizedText;
  attachmentDynamic: LocalizedText;
  voiceCharacteristics: LocalizedText;
}

export const DEVELOPMENTAL_STAGES: Record<DevelopmentalStageId, DevelopmentalStageSpec> = {
  1: {
    id: 1,
    ageRange: '6–7',
    yearsRange: '2016–2017',
    piagetStage: {
      'en-US': 'Piaget: Preoperational–Concrete Transition (Centration & Transductive Reasoning)',
      'ar-JO': 'بياجيه: الانتقال من ما قبل العمليات إلى العمليات المادية',
      'ms-JR': 'Piaget: Peralihan Praoperasi ke Operasi Konkrit',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Initiative vs. Guilt entering Industry vs. Inferiority',
      'ar-JO': 'إريكسون: المبادرة مقابل الذنب وبداية الإنجاز مقابل الدونية',
      'ms-JR': 'Erikson: Inisiatif lawan Rasa Bersalah memasuki Industri lawan Rendah Diri',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Preconventional Stage 1 (Obedience & Punishment)',
      'ar-JO': 'كولبرغ: ما قبل التقليدية — المرحلة الأولى (الطاعة والعقاب)',
      'ms-JR': 'Kohlberg: Prakonvensional Tahap 1 (Kepatuhan dan Hukuman)',
    },
    attachmentDynamic: {
      'en-US': 'Bowlby/Ainsworth: Hyper-vigilant secure-anxious hybrid watching teacher-parents',
      'ar-JO': 'بولبي: تعلّق قلق متيقّظ لمراقبة الأهل المعلمين',
      'ms-JR': 'Bowlby: Keterikatan cemas-waspada memerhatikan ibu bapa yang bergelar guru',
    },
    voiceCharacteristics: {
      'en-US': 'Short literal sentences, shoe-length measurements, literal confusion over adult teacher words.',
      'ar-JO': 'جمل قصيرة ومباشرة، قياس الغرفة بطول البوت، وحيرة بريئة من مصطلحات الأهل المدرسية.',
      'ms-JR': 'Ayat pendek yang harfiah, ukuran bilik mengikut tapak kasut, dan kekeliruan jujur terhadap istilah guru.',
    },
  },
  2: {
    id: 2,
    ageRange: '7–9',
    yearsRange: '2017–2019',
    piagetStage: {
      'en-US': 'Piaget: Concrete Operational (Conservation, Seriation & Rule Contradictions)',
      'ar-JO': 'بياجيه: العمليات المادية (الثبات والترتيب وكشف تناقض القوانين)',
      'ms-JR': 'Piaget: Operasi Konkrit (Pengekalan, Siri dan Percanggahan Peraturan)',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Industry vs. Inferiority (Classroom Mastery vs. Domestic Secrecy)',
      'ar-JO': 'إريكسون: الإنجاز مقابل الدونية (إتقان المدرسة مقابل أسرار البيت)',
      'ms-JR': 'Erikson: Industri lawan Rendah Diri (Kecekapan Sekolah lawan Rahsia Rumah)',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Preconventional Stage 2 (Instrumental Exchange & Fairness Audits)',
      'ar-JO': 'كولبرغ: المرحلة الثانية (التبادل والعدالة الظاهرية)',
      'ms-JR': 'Kohlberg: Prakonvensional Tahap 2 (Pertukaran dan Audit Keadilan)',
    },
    attachmentDynamic: {
      'en-US': 'Ainsworth: Avoidant masking paired with silent ledger-keeping',
      'ar-JO': 'إينسورث: قناع التجنّب مع تسجيل صامت في الدفتر',
      'ms-JR': 'Ainsworth: Topeng pengelakan sambil mencatat rekod secara diam-diam',
    },
    voiceCharacteristics: {
      'en-US': 'Compares classroom fairness rules against hidden household exceptions; draws margin floorplans.',
      'ar-JO': 'مقارنة قوانين الصف باستثناءات البيت المخفية، ورسم مخططات الغرف على الهوامش.',
      'ms-JR': 'Membandingkan peraturan adil bilik darjah dengan pengecualian tersembunyi di rumah.',
    },
  },
  3: {
    id: 3,
    ageRange: '9–11',
    yearsRange: '2019–2021',
    piagetStage: {
      'en-US': 'Piaget: Late Concrete Operational Entering Early Formal Logic',
      'ar-JO': 'بياجيه: أواخر العمليات المادية وبداية التفكير التجريدي',
      'ms-JR': 'Piaget: Akhir Operasi Konkrit Memasuki Logik Formal Awal',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Pandemic Isolation & Competence Testing',
      'ar-JO': 'إريكسون: اختبار الكفاءة تحت عزلة الإغلاق',
      'ms-JR': 'Erikson: Ujian Kecekapan dalam Pengasingan Pandemik',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Conventional Stage 3 (Good-Boy Performance vs. Private Suspicion)',
      'ar-JO': 'كولبرغ: التقليدية — المرحلة الثالثة (دور الولد المطيع مقابل الشك الداخلي)',
      'ms-JR': 'Kohlberg: Konvensional Tahap 3 (Watak Anak Baik lawan Syak Wasangka)',
    },
    attachmentDynamic: {
      'en-US': 'Disrupted spatial proximity during 2020 remote teaching; acoustic surveillance of apartment',
      'ar-JO': 'اضطراب القرب المكاني أثناء التعليم عن بُعد ومراقبة أصوات الشقة',
      'ms-JR': 'Gangguan jarak ruang semasa pengajaran dalam talian 2020 dan pengawasan akustik rumah',
    },
    voiceCharacteristics: {
      'en-US': 'Forensic timestamping, discovery of psychometric profile scores, blunt distrust of Zoom scripts.',
      'ar-JO': 'تأريخ دقيق بالساعة، اكتشاف ملف التقييم النفسي، وعدم تصديق مسرحيات الشاشة.',
      'ms-JR': 'Cap masa forensik, penemuan skor profil psikometrik, dan kecurigaan terhadap skrip skrin.',
    },
  },
  4: {
    id: 4,
    ageRange: '11–13',
    yearsRange: '2021–2023',
    piagetStage: {
      'en-US': 'Piaget: Formal Operational (Hypothetico-Deductive Testing & Genetics)',
      'ar-JO': 'بياجيه: العمليات المجردة (الفرضية والاستنتاج واختبار الوراثة)',
      'ms-JR': 'Piaget: Operasi Formal (Pengujian Hipotesis-Deduktif dan Genetik)',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Early Identity vs. Role Confusion (Only-Child Mirror Paradox)',
      'ar-JO': 'إريكسون: الهوية مقابل تشوّش الدور (مفارقة الابن الوحيد)',
      'ms-JR': 'Erikson: Identiti Awal lawan Kekeliruan Peranan (Paradoks Anak Tunggal)',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Conventional Stage 4 (Institutional Authority vs. Truth)',
      'ar-JO': 'كولبرغ: المرحلة الرابعة (النظام المؤسسي مقابل الحقيقة)',
      'ms-JR': 'Kohlberg: Konvensional Tahap 4 (Autoriti Institusi lawan Kebenaran)',
    },
    attachmentDynamic: {
      'en-US': 'Ambivalent detachment; tests parents with deliberate decoy ledger entries',
      'ar-JO': 'انفصال متناقض؛ اختبار الأهل بصفحات طعم داخل الدفتر',
      'ms-JR': 'Jarak emosi yang berbelah bahagi; menguji ibu bapa dengan catatan umpan dalam buku rekod',
    },
    voiceCharacteristics: {
      'en-US': 'Clipped analytical sentences, Punnett-square logic, sharp awareness of unreliable memory.',
      'ar-JO': 'جمل تحليلية قاطعة، منطق الاحتمالات، ووعي حاد بعدم موثوقية الذاكرة.',
      'ms-JR': 'Ayat analitik yang tajam, logik segi empat Punnett, dan kesedaran terhadap memori yang tidak boleh dipercayai.',
    },
  },
  5: {
    id: 5,
    ageRange: '13–15',
    yearsRange: '2023–2025',
    piagetStage: {
      'en-US': 'Piaget: Consolidated Formal Operational & Systems Mapping',
      'ar-JO': 'بياجيه: اكتمال التفكير المجرد ورسم الأنظمة المعقدة',
      'ms-JR': 'Piaget: Operasi Formal Mantap dan Pemetaan Sistem',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Peak Identity vs. Role Confusion (Overcoming Acceptance-12 Paralysis)',
      'ar-JO': 'إريكسون: ذروة صراع الهوية (كسر شلل التقبّل ١٢)',
      'ms-JR': 'Erikson: Kemuncak Krisis Identiti (Memecahkan Kelumpuhan Penerimaan 12)',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Transitional Stage 4.5 to Postconventional Critique',
      'ar-JO': 'كولبرغ: الانتقال نحو ما بعد التقليدية ونقد المعايير',
      'ms-JR': 'Kohlberg: Peralihan ke Pascakonvensional dan Kritikan Prinsip',
    },
    attachmentDynamic: {
      'en-US': 'Earned-autonomy counter-surveillance; confronts both parents as fallible moral agents',
      'ar-JO': 'استقلال حذر ومراقبة مضادة؛ مواجهة الأهل كبشر يخطئون ويخفون',
      'ms-JR': 'Autonomi berjaga-jaga; berdepan ibu bapa sebagai manusia yang boleh tersilap',
    },
    voiceCharacteristics: {
      'en-US': 'Architectural precision, deliberate dismantling of passive acceptance, kinetic counter-traps.',
      'ar-JO': 'دقة معمارية، تفكيك مقصود للتقبّل السلبي، وفخاخ حركية مضادة.',
      'ms-JR': 'Ketepatan seni bina, pembongkaran sedar terhadap sikap pasif, dan perangkap balas kinestetik.',
    },
  },
  6: {
    id: 6,
    ageRange: '15–16',
    yearsRange: '2025–2026',
    piagetStage: {
      'en-US': 'Piaget / Post-Formal Dialectical Integration (Synthesizing Contradictory Timelines)',
      'ar-JO': 'بياجيه / التكامل الجدلي لما بعد العمليات المجردة',
      'ms-JR': 'Piaget / Integrasi Dialektik Pascaformal',
    },
    eriksonCrisis: {
      'en-US': 'Erikson: Consolidated Identity & Moral Ownership at Age 16',
      'ar-JO': 'إريكسون: حسم الهوية وتحمّل المسؤولية الأخلاقية في سن السادسة عشرة',
      'ms-JR': 'Erikson: Penyatuan Identiti dan Tanggungjawab Moral pada Usia 16 Tahun',
    },
    kohlbergLevel: {
      'en-US': 'Kohlberg: Postconventional Stage 5–6 (Principled Conscience Over Self-Preservation)',
      'ar-JO': 'كولبرغ: ما بعد التقليدية (الضمير المبدئي فوق حماية الذات)',
      'ms-JR': 'Kohlberg: Pascakonvensional Tahap 5–6 (Hati Nurani Berprinsip Melampaui Perlindungan Diri)',
    },
    attachmentDynamic: {
      'en-US': 'Tragic-lucid reconciliation with fallible teacher-parents before sealing the archive',
      'ar-JO': 'تصالح واعٍ ومؤلم مع الأهل قبل إغلاق الأرشيف',
      'ms-JR': 'Pendamaian sedar yang pedih bersama ibu bapa sebelum mengunci arkib sepuluh tahun',
    },
    voiceCharacteristics: {
      'en-US': 'Spare, exact, devastating first-person reckoning addressed directly to "you" on March 9, 2026.',
      'ar-JO': 'صوت متقشّف وحاد ومباشر بضمير المتكلم يتوجّه لك أنت في ٩ آذار ٢٠٢٦.',
      'ms-JR': 'Suara orang pertama yang jimat, tepat, dan menggegarkan ditujukan terus kepada "kau" pada 9 Mac 2026.',
    },
  },
};

export function stageLabel(stageId: DevelopmentalStageId, edition: EditionId): string {
  const s = DEVELOPMENTAL_STAGES[stageId];
  return `${s.piagetStage[edition]} | ${s.eriksonCrisis[edition]}`;
}
