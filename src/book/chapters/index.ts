import type { ChapterBlueprint, LocalizedText } from '../types';
import { PART_01_CHAPTERS } from './part01';
import { PART_02_CHAPTERS } from './part02';
import { PART_03_CHAPTERS } from './part03';
import { PART_04_CHAPTERS } from './part04';
import { PART_05_CHAPTERS } from './part05';
import { PART_06_CHAPTERS } from './part06';
import { PART_07_CHAPTERS } from './part07';
import { PART_08_CHAPTERS } from './part08';
import { PART_09_CHAPTERS } from './part09';
import { PART_10_CHAPTERS } from './part10';

export interface BookPartSpec {
  partNumber: number;
  yearRange: LocalizedText;
  partTitle: LocalizedText;
  partEpigraph: LocalizedText;
}

export const BOOK_PARTS: BookPartSpec[] = [
  {
    partNumber: 1,
    yearRange: {
      'en-US': 'Part I — Year One (2016–2017 · Age 6)',
      'ar-JO': 'الجزء الأول — السنة الأولى (٢٠١٦–٢٠١٧ · العمر ٦ سنوات)',
      'ms-JR': 'Bahagian I — Tahun Pertama (2016–2017 · Usia 6 Tahun)',
    },
    partTitle: {
      'en-US': 'Seven Sneakers and the Fourth Chair',
      'ar-JO': 'سبع دعسات والكرسي الرابع',
      'ms-JR': 'Tujuh Tapak Kasut dan Kerusi Keempat',
    },
    partEpigraph: {
      'en-US': 'People forget faces, Alex, but rooms keep their corners.',
      'ar-JO': 'الناس بنسوا الوجوه يا أليكس، بس الغرف بتحفظ زواياها.',
      'ms-JR': 'Manusia mudah lupa wajah, Alex, tetapi bilik sentiasa menyimpan sudutnya.',
    },
  },
  {
    partNumber: 2,
    yearRange: {
      'en-US': 'Part II — Year Two (2017–2018 · Age 7)',
      'ar-JO': 'الجزء الثاني — السنة الثانية (٢٠١٧–٢٠١٨ · العمر ٧ سنوات)',
      'ms-JR': 'Bahagian II — Tahun Kedua (2017–2018 · Usia 7 Tahun)',
    },
    partTitle: {
      'en-US': 'The Margin Geometry of 4B',
      'ar-JO': 'هندسة الهوامش في شقة ٤ب',
      'ms-JR': 'Geometri Jidar di Pangsapuri 4B',
    },
    partEpigraph: {
      'en-US': 'Every ruler measures straight lines until a wall hides twenty-eight inches.',
      'ar-JO': 'كل مسطرة بتقيس الخطوط المستقيمة لحد ما يخبي الحيط ثمانية وعشرين بوصة.',
      'ms-JR': 'Setiap pembaris mengukur garis lurus sehingga dinding menyembunyikan dua puluh lapan inci.',
    },
  },
  {
    partNumber: 3,
    yearRange: {
      'en-US': 'Part III — Year Three (2018–2019 · Age 8)',
      'ar-JO': 'الجزء الثالث — السنة الثالثة (٢٠١٨–٢٠١٩ · العمر ٨ سنوات)',
      'ms-JR': 'Bahagian III — Tahun Ketiga (2018–2019 · Usia 8 Tahun)',
    },
    partTitle: {
      'en-US': 'Locked Grades and Recessive Blond',
      'ar-JO': 'علامات مقفولة وشقار متنحٍّ',
      'ms-JR': 'Markah Terkunci dan Perang Resesif',
    },
    partEpigraph: {
      'en-US': 'Even a borrowed name leaves a dent in the attendance ledger.',
      'ar-JO': 'حتى الاسم المستعار بترك أثر غائر بدفتر الحضور.',
      'ms-JR': 'Malah nama pinjaman tetap meninggalkan lekuk di dalam buku kedatangan.',
    },
  },
  {
    partNumber: 4,
    yearRange: {
      'en-US': 'Part IV — Year Four (2019–2021 · Ages 9–10)',
      'ar-JO': 'الجزء الرابع — السنة الرابعة (٢٠١٩–٢٠٢١ · العمر ٩–١٠ سنوات)',
      'ms-JR': 'Bahagian IV — Tahun Keempat (2019–2021 · Usia 9–10 Tahun)',
    },
    partTitle: {
      'en-US': 'Acoustics of a Locked Apartment',
      'ar-JO': 'صوتيات شقة مغلقة',
      'ms-JR': 'Akustik Pangsapuri Terkunci',
    },
    partEpigraph: {
      'en-US': 'When the city went quiet, every radiator pipe started carrying voices.',
      'ar-JO': 'لما هديت المدينة، كل أنابيب الدفايات صارت تنقل الأصوات.',
      'ms-JR': 'Apabila kota menjadi sunyi, setiap paip pemanas mula membawa suara.',
    },
  },
  {
    partNumber: 5,
    yearRange: {
      'en-US': 'Part V — Year Five (2021–2023 · Ages 11–12)',
      'ar-JO': 'الجزء الخامس — السنة الخامسة (٢٠٢١–٢٠٢٣ · العمر ١١–١٢ سنة)',
      'ms-JR': 'Bahagian V — Tahun Kelima (2021–2023 · Usia 11–12 Tahun)',
    },
    partTitle: {
      'en-US': 'Punnett Squares and Decoy Ledgers',
      'ar-JO': 'مربعات الوراثة ودفاتر التمويه',
      'ms-JR': 'Segi Empat Punnett dan Buku Rekod Umpan',
    },
    partEpigraph: {
      'en-US': 'I began planting false entries just to see whose fingers turned the pages at night.',
      'ar-JO': 'بلشت أزرع سطور وهمية بس عشان أشوف أصابع مين اللي بتقلب الصفحات بالليل.',
      'ms-JR': 'Aku mula menanam catatan palsu semata-mata untuk melihat jari siapa yang menyelak helaian pada waktu malam.',
    },
  },
  {
    partNumber: 6,
    yearRange: {
      'en-US': 'Part VI — Year Six (2023–2024 · Age 13)',
      'ar-JO': 'الجزء السادس — السنة السادسة (٢٠٢٣–٢٠٢٤ · العمر ١٣ سنة)',
      'ms-JR': 'Bahagian VI — Tahun Keenam (2023–2024 · Usia 13 Tahun)',
    },
    partTitle: {
      'en-US': 'Two Bays Apart at Mount Sinai',
      'ar-JO': 'مقصورتان متجاورتان في ماونت سيناي',
      'ms-JR': 'Dua Ruang Bersalin Berdampingan di Mount Sinai',
    },
    partEpigraph: {
      'en-US': 'Twenty-six minutes on a March night split one birth date into two boys.',
      'ar-JO': 'ست وعشرين دقيقة بليلة آذار قسمت تاريخ ميلاد واحد بين ولدين.',
      'ms-JR': 'Dua puluh enam minit pada malam Mac membelah satu tarikh lahir kepada dua orang budak lelaki.',
    },
  },
  {
    partNumber: 7,
    yearRange: {
      'en-US': 'Part VII — Year Seven (2024–2025 · Age 14)',
      'ar-JO': 'الجزء السابع — السنة السابعة (٢٠٢٤–٢٠٢٥ · العمر ١٤ سنة)',
      'ms-JR': 'Bahagian VII — Tahun Ketujuh (2024–2025 · Usia 14 Tahun)',
    },
    partTitle: {
      'en-US': 'The Architecture of Acceptance Twelve',
      'ar-JO': 'هندسة التقبّل اثنا عشر',
      'ms-JR': 'Seni Bina Penerimaan Dua Belas',
    },
    partEpigraph: {
      'en-US': 'What looked like passivity on paper was the brake pedal keeping a house standing.',
      'ar-JO': 'اللي بان عالورق كاستسلام كان دعسة البريك اللي حمت البيت من الانهيار.',
      'ms-JR': 'Apa yang kelihatan seperti kepasifan di atas kertas sebenarnya ialah brek yang menahan rumah daripada runtuh.',
    },
  },
  {
    partNumber: 8,
    yearRange: {
      'en-US': 'Part VIII — Year Eight (2025–2026 · Age 15)',
      'ar-JO': 'الجزء الثامن — السنة الثامنة (٢٠٢٥–٢٠٢٦ · العمر ١٥ سنة)',
      'ms-JR': 'Bahagian VIII — Tahun Kelapan (2025–2026 · Usia 15 Tahun)',
    },
    partTitle: {
      'en-US': 'Stairwell B and the Scar Behind the Ear',
      'ar-JO': 'الدرج ب والندبة خلف الأذن',
      'ms-JR': 'Tangga B dan Parut di Belakang Telinga',
    },
    partEpigraph: {
      'en-US': 'The concussion erased the afternoon, not the angle of the hand I grabbed.',
      'ar-JO': 'الارتجاج مسح العصر، بس ما مسح زاوية الإيد اللي مسكتها.',
      'ms-JR': 'Gegaran otak memadamkan petang itu, tetapi tidak sudut tangan yang kucengkam.',
    },
  },
  {
    partNumber: 9,
    yearRange: {
      'en-US': 'Part IX — Year Nine Countdown (Feb 24 – Mar 5, 2026 · Age 15)',
      'ar-JO': 'الجزء التاسع — العد التنازلي (٢٤ شباط – ٥ آذار ٢٠٢٦ · العمر ١٥ سنة)',
      'ms-JR': 'Bahagian IX — Detik Penentuan (24 Feb – 5 Mac 2026 · Usia 15 Tahun)',
    },
    partTitle: {
      'en-US': 'Every Alibi Inverted',
      'ar-JO': 'انقلاب كل ذريعة',
      'ms-JR': 'Setiap Alibi Terbalik',
    },
    partEpigraph: {
      'en-US': 'Nine days before sixteen, the witness stopped looking outward and opened the mirror.',
      'ar-JO': 'قبل الستطعش بتسع أيام، الشاهد وقف يطلّع لبرا وفتح المراية.',
      'ms-JR': 'Sembilan hari sebelum genap enam belas tahun, saksi berhenti memandang ke luar lalu membuka cermin.',
    },
  },
  {
    partNumber: 10,
    yearRange: {
      'en-US': 'Part X — Year Ten Reckoning (Mar 6 – Mar 9, 2026 · Age 16)',
      'ar-JO': 'الجزء العاشر — الحسم في العام العاشر (٦ – ٩ آذار ٢٠٢٦ · العمر ١٦ سنة)',
      'ms-JR': 'Bahagian X — Perhitungan Tahun Kesepuluh (6 – 9 Mac 2026 · Usia 16 Tahun)',
    },
    partTitle: {
      'en-US': 'Amman, Johor Bahru, and Morningside Heights',
      'ar-JO': 'عمّان، وجوهور بهرو، ومورنينغسايد هايتس',
      'ms-JR': 'Amman, Johor Bahru, dan Morningside Heights',
    },
    partEpigraph: {
      'en-US': 'Three languages for one ten-year ledger—so no single lock can swallow it again.',
      'ar-JO': 'ثلاث لغات لدفتر عشر سنين—عشان ولا قفل واحد يقدر يبلعه من جديد.',
      'ms-JR': 'Tiga bahasa untuk satu buku rekod sepuluh tahun—agar tiada satu pun kunci dapat menelannya semula.',
    },
  },
];

export const ALL_CHAPTERS: ChapterBlueprint[] = [
  ...PART_01_CHAPTERS,
  ...PART_02_CHAPTERS,
  ...PART_03_CHAPTERS,
  ...PART_04_CHAPTERS,
  ...PART_05_CHAPTERS,
  ...PART_06_CHAPTERS,
  ...PART_07_CHAPTERS,
  ...PART_08_CHAPTERS,
  ...PART_09_CHAPTERS,
  ...PART_10_CHAPTERS,
];
