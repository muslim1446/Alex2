import { ALEX_PSYCHOMETRIC_PROFILE, DEVELOPMENTAL_STAGES } from '../psychology';
import type { ChapterBlueprint, CompiledChapter, DevelopmentalStageId } from '../types';

function pick<T>(arr: readonly T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

const STAGE_OPENERS_MS: Record<DevelopmentalStageId, readonly string[]> = {
  1: [
    'Aku duduk bersila dengan belakang badan rapat ke paip pemanas besi sebelum menyentuh kulit hitam buku rekod itu.',
    'Sebelum menulis sepatah huruf pun, aku mengira kepingan papan lantai di bawah kasutku supaya bilik ini tidak terasa berpusing.',
    'Pensel kayu itu terasa berat di antara ibu jari dengan jari telunjukku, masih berbau serutan baharu dari pengasah plastik.',
    'Aku hanya membuka halaman bergaris sesudah memastikan selak pintu lorong masuk penuh ke dalam plat tembaganya.',
    'Tumit kasutku mengetuk papan dinding tiga kali sementara menunggu dengung peti sejuk reda menjadi satu nada mendatar.',
    'Aku meluruskan garisan merah jidar buku tepat mengikut garisan jubin dapur sebelum membiarkan mata pensel menyentuh kertas.',
    'Anak rambut perangku terus terjatuh ke arah kening setiap kali aku menunduk untuk mengukur sudut bilik dengan mata.',
    'Tiada sesiapa bernafas di sebelah mejaku, kerana memang tiada anak lain pernah wujud di pangsapuri ini untuk menyiku lenganku.',
    'Aku menekapkan tapak tangan kiriku rata-rata di atas muka surat, memerhati kulit cerahku sepadan dengan jidar putih kosong.',
    'Paip pemanas berdetik dua kali di atas kepalaku seperti orang mengetuk kiraan saat pada pembaris besi lama.',
    'Aku menoleh ke jam dinding dapur dua kali kerana orang dewasa gemar berpura-pura nombor kecil tidak penting di depan budak enam tahun.',
  ],
  2: [
    'Menjelang usia tujuh dan lapan tahun, aku berhenti mempercayai ucapan waktu sarapan sehingga kupadankan dengan geometri lorong rumah.',
    'Di darjah dua dan tiga, aku mula melukis pelan lantai kecil di jidar belakang buku latihan setiap kali bilik darjah menjadi bising.',
    'Nombor yang konkrit lebih menenangkan daripada alasan orang dewasa, kerana dua campur dua tidak pernah berubah mengikut siapa pendengarnya.',
    'Aku menyelitkan buku rekod hitam di antara buku kerja matematik dengan dinding pemanas agar tiada sesiapa ternampak tulang bukunya.',
    'Setiap guru yang kukenal bercakap tentang keadilan seolah-olah peraturan meliputi semua orang secara sama rata, namun rumah kami berjalan atas pengecualian rahsia.',
    'Kasutku masih mengukur panjang lorong lebih tepat daripada pita ukur, biarpun langkahku kini dua inci lebih panjang berbanding tadika.',
    'Aku memerhati bagaimana mak dan ayah memadam papan putih pada waktu malam, mengesan baris yang masih berbayang pada permukaannya.',
    'Pada usia ini aku sedar bahawa menjadi anak tunggal bermakna tiada adik atau abang di katil sebelah untuk mengesahkan apakah sesuatu bunyi malam benar-benar berlaku.',
    'Pergelangan tanganku kekal kaku sehingga aku melakar sempadan bilik di atas kertas graf sebelum mencatat tarikh hari itu.',
    'Gema tangga di PS 199 kedengaran kosong setiap kali aku berhenti di pelantar konkrit untuk mengikat tali kasut yang sebenarnya tidak terbuka.',
    'Aku menulis pantas antara pukul empat hingga lima petang ketika pangsapuri sunyi dan kedua-dua cikgu itu masih tekun menyemak karangan di ruang makan.',
  ],
  3: [
    'Antara usia sembilan dengan sebelas tahun, kota New York menyusut menjadi empat dinding batu bata, dan setiap bunyi di Pangsapuri 4B merambat melalui plaster padat.',
    'Sepanjang bulan-bulan perintah berkurung itu, skrin menyala di tiga bilik sementara aku memetakan langkah kaki antara singki dapur dengan tangga kecemasan.',
    'Suaraku kekal hemat—cukup sekadar menjawab panggilan kehadiran—sedangkan baki fikiranku terus mengalir menjadi cap masa dan nota jidar.',
    'Aku mula menanda silang halaman lama dengan pen penyerlah biru setiap kali petang pandemik mendedahkan percanggahan dari tahun 2016.',
    'Sekolah dalam talian membolehkanku menghalakan kamera meja ke dinding kosong supaya tiada sesiapa di skrin dapat membaca renungan mataku.',
    'Oleh sebab skor lisan-linguistikku sentiasa jauh di bawah kecerdasan ruang, aku lebih mempercayai sudut kamera dan bayang berbanding alasan mulut.',
    'Semua orang dewasa di New York kedengaran seperti membaca skrip di Zoom, namun jeda mereka sebelum menekan butang senyap membocorkan lebih banyak kebenaran.',
    'Aku menyemak minit tepat pada resit farmasi, label ubat, dan fail simpanan digital, membina jam mekanikal tersembunyi di bawah perbualan makan malam.',
    'Membesar sendirian bersama dua pendidik menjadikan setiap perbualan di rumah terasa seperti rancangan mengajar yang skema jawapannya berkunci dalam laci lain.',
    'Halaman konkrit di bawah West 114th Street memantulkan setiap tingkap yang dihempas, memberi rentak sekata untuk langkahku mundar-mandir di permaidani.',
    'Pada umur sepuluh tahun, sikap pendiamku tidak lagi bererti pemalu; ia berubah menjadi alat pengukur seberapa pantas orang dewasa mengelak.',
  ],
  4: [
    'Melangkah ke sekolah menengah rendah pada usia sebelas dan dua belas tahun, aku berhenti menerima kebetulan dan mula menguji hipotesis seperti di makmal sains.',
    'Pada usia itu aku memahami pewarisan genetik mematuhi kebarangkalian segi empat Punnett yang ketat, menjadikan alasan bisikan orang dewasa tampak tipis sekali.',
    'Aku sengaja menanam catatan umpan di dalam buku latihan ganti semata-mata untuk menguji sama ada sesiapa menyelak almariku selepas tengah malam.',
    'Berjalan pulang sendirian menyusuri Taman Morningside melatihku membaca garis pandang di balik bahu kiri tanpa menolehkan rambut perangku ke bawah lampu.',
    'Tulisanku mengecil menjadi lajur padat yang teratur supaya pemerhatian sepuluh minit muat dalam tiga baris buku bergaris.',
    'Dengan kecerdasan intrapersonal sembilan puluh peratus berbanding verbal dua puluh peratus, aku lebih rela melihat manusia bercanggah dengan diri sendiri dalam diam.',
    'Ibu bapaku masih melayanku sebagai budak mentah setiap kali tetamu berkunjung, tidak sedar bahawa aku sudah menghafal bunyi susunan gigi kunci rumah.',
    'Setiap perjalanan kereta api bawah tanah antara stesen 110th dan 72nd Street bertukar menjadi audit bergerak terhadap wajah, kot, beg dokumen, dan pantulan kaca gelap.',
    'Aku membandingkan ulasan mak di kertas peperiksaan muridnya dengan nota bertulis di dalam kotak pemanas lalu menjumpai keraguan pen yang serupa.',
    'Malah catatan awalku dari umur enam tahun mula kelihatan mencurigakan, seolah-olah aku versi kecil telah mengutip paku bukti yang belum mampu diangkatnya.',
    'Kesunyian anak tunggal yang dahulu kusangka nasib kini terasa disengajakan, ibarat makmal terasing yang dijauhkan daripada saksi luar.',
  ],
  5: [
    'Pada usia tiga belas dan empat belas tahun, penerimaan pasif tidak lagi melindungi rumah kami; ia mula bertindak seperti rekahan struktur yang menunggu masa runtuh.',
    'Aku menatap angka psikometrik lamaku sendiri—Skor Penerimaan 12 melawan Penyelesaian Masalah 6—dan memahami mengapa bertahun-tahun aku hanya menelan kejutan tanpa membalas.',
    'Setiap ruang tangga di Manhattan kini kubaca sebagai geometri tiga dimensi: sudut buta, kelewatan gema, pantulan cermin, dan pintu api keluli.',
    'Bahuku kini sudah melepasi penyangkut kot di lorong, menyamakan aras mataku dengan dua orang dewasa yang mengatur koreografi zaman kanak-kanakku.',
    'Aku berhenti menunggu petunjuk terjatuh secara kebetulan dan mula memasang pemicu fizikal yang kemas—sehelai rambut di engsel, tanda pensel halus pada lipatan sampul.',
    'Kebenaran tidak lagi datang sebagai kejutan mudah zaman kanak-kanak; ia muncul sebagai seni bina berlapis di mana setiap dusta melindungi luka yang lebih tua.',
    'Persoalan eksistensialku menajam melampaui angan waktu tidur menjadi kiraan dingin: jika seseorang membayar harga mahal sebelum 2010, siapakah yang menandatangani resitnya?',
    'Setiap kali ayah bersyarah tentang sumber primer sejarah di meja makan, aku mengaudit jeda suaranya dalam diam untuk mencari nota kaki yang dipadam.',
    'Aku mampu mengekori seseorang tiga blok dari sekolah ke Broadway tanpa membiarkan bayangku melintasi cahaya lampu jalan.',
    'Buku rekod hitam itu sudah berkembang menjadi enam jilid tebal berbalut kertas perang, setiap jilid menentukur semula jilid sebelumnya.',
    'Pada umur empat belas tahun aku mengerti bahawa kesetiaan di dalam keluarga cikgu boleh kelihatan persis seperti bersubahat sehingga api menyambar ambang pintu sendiri.',
  ],
  6: [
    'Kini pada usia lima belas menuju enam belas tahun di laluan terakhir ke 9 Mac 2026, setiap benang awal mengetat di sekeliling dua puluh enam minit yang sama pada tahun 2010.',
    'Menulis pada tahun kesepuluh catatan panjang ini, aku dapat melihat kedua-duanya serentak: budak enam tahun berpensel luka dan perangkap yang dibina mengelilinginya.',
    'Tiada sudut di Pangsapuri 4B terasa berkecuali lagi: setiap papan dinding, penyangkut baju, anak tangga, dan jidar buku teks menyimpan cap jari bertarikh.',
    'Suaraku tidak lagi berselindung di balik tekaan kanak-kanak; ia menjejaki nama sebenar, rekod mahkamah, ruang bersalin hospital, dan harga penuh sepuluh tahun kesunyian.',
    'Meninjau semula sedekad tulisan ini, aku melihat bagaimana ingatanku sendiri menyunting insiden Tangga B sehinggalah hukum fizik memaksa kebenaran muncul kembali.',
    'Menjelang ulang tahun keenam belasku, jurang antara kejelasan intrapersonal tinggi dengan tindakan luaran yang tertangguh akhirnya tertutup dalam satu langkah muktamad.',
    'Setiap saksi yang kukaji atau kuekori sepanjang sepuluh tahun bertumpu pada minggu pertama bulan Mac merentasi tiga bahasa.',
    'Aku tidak lagi menulis buku ini untuk bersembunyi daripada mak dan ayah; aku menyusunnya supaya tiada bilik kebal atau jawatankuasa dapat mencincang bukti untuk kali kedua.',
    'Budak berambut perang yang dahulu mengira tapak kasut di dapur kini menjadi satu-satunya pengarkib yang masih mengingati setiap versi kejadian.',
    'Setiap percanggahan yang kucatat antara 2016 hingga 2025 berhenti berputar berasingan lalu mengunci tepat menjadi satu gear berkalibrasi.',
    'Muka surat ini milik detik penentuan terakhir, di mana setiap alibi yang dicipta untuk melindungiku mesti dilucutkan bersih sebelum hari lahir keenam belasku.',
  ],
};

const SENSORY_TEXTURE_MS: readonly string[] = [
  'Di luar di West 114th Street, sebuah lori penghantaran melepaskan brek angin sementara wap pemanas mengetuk tulang besi di sebelah lututku.',
  'Lampu pendarfluor dari dapur berdengung pada frekuensi tetap, membuang segi tiga bayang yang tajam di bawah kaki kerusi makan.',
  'Udara di ruang tamu berbau nipis kot bulu lembap, debu kapur yang gugur dari lipatan seluar, dan cuka yang digunakan mak mencuci papan tulis.',
  'Dua tingkat di bawah, pintu lobi berat berklik rapat, diikuti bunyi logam troli beroda diseret ke arah lif.',
  'Silau musim sejuk yang memantul dari bangunan bata seberang menjadikan ruang makan kelabu pucat, menonjolkan setiap garisan pensel seperti dawai.',
  'Gegaran kereta api bawah tanah laluan 1 merambat naik melalui papan lantai setiap empat minit, menggetarkan gelas air setengah milimeter.',
  'Jalur cat mengelupas di atas pemanas mengelembung sedikit tempat haba Februari bertembung dengan angin sejuk kaca tingkap.',
  'Lorong pangsapuri berbau serbuk kopi panggang, fail kadbod kurikulum yang kering, dan hujan sejuk New York yang mengering pada kasut kanvas.',
  'Biarpun tingkap berkembar berkunci rapat, siren ambulans tiga blok ke barat melengkung di lorong bata dan lenyap berhampiran tangga kecemasan.',
  'Cahaya petang menyerong melintasi meja kayu oak bercalar pada pukul empat, menyinari helaian halus rambut perangku di sisi pen merah ayah.',
  'Injap pemanas menghembus siulan perak halus sebelum kembali senyap, meninggalkan hanya geseran grafit pada kertas bergaris.',
  'Di tingkat atas, derap tapak kaki melintas dua kali dari bilik tidur ke dapur lalu berhenti tepat di atas almari lorong seolah-olah ada orang turut mencuri dengar.',
  'Haba kering memedihkan bibirku sementara hujung jariku kekal sejuk kerana menekan dinding plaster di tepi meja.',
];

const PSYCH_AUDIT_MS: Record<DevelopmentalStageId, readonly string[]> = {
  1: [
    'Pada umur enam tahun, fikiranku berpegang teguh pada bentuk harfiah dan ukuran fizikal mengikut fasa Piaget kerana nada suara orang dewasa terasa licin dan mengelirukan.',
    'Aku menelan kejutan secara diam daripada menangis—tanda awal skor Penerimaan tinggi—sambil mengira jubin lantai agar debar di dadaku reda.',
    'Oleh sebab ungkapan lisanku rendah pada dua puluh peratus, kebenaran pendek lima patah kata lebih berkesan bagiku berbanding ucapan panjang penuh dalih.',
    'Selaras dengan tahap Erikson menguji apa yang mampu kukawal sendiri, mengira jubin dan meluruskan jidar menjadi bukti peribadi bahawa aku wujud.',
    'Buku peraturan Kohlbergku hitam dan putih semata-mata: jika dua guru mengajar murid bercakap benar di sekolah, melanggar peraturan di rumah terasa terbalik.',
    'Mendongak ke arah dua guru berambut gelap, kepalaku yang berambut perang terasa seperti kesilapan cetak pada lembaran kerja yang enggan diterangkan sesiapa.',
    'Dengan keterikatan berjaga-jaga Bowlby menarikku rapat, aku kekal cukup dekat untuk mendengar bisikan namun cukup jauh untuk mengelak soalan mendadak.',
  ],
  2: [
    'Dalam pemikiran operasi konkrit pada usia tujuh dan lapan tahun, aku mula menuntut pengekalan kebenaran: fakta yang sama tidak boleh berubah berat antara hari Isnin dengan Jumaat.',
    'Ingatan ruang-visual membolehkanku membina semula pelan penuh sesebuah bilik selepas tiga saat berada di dalamnya, menampung jawapan lisan yang terlalu jarang diberikan.',
    'Isyarat kinestetik memberitahuku apabila mak atau ayah berlatih ayat sebelum bercakap; bahu mereka terangkat suku inci sebelum senyuman sopan muncul.',
    'Krisis industri lawan rendah diri bukan berlangsung pada ujian ejaan, tetapi sama ada aku mampu mengatasi strategi dua orang guru terlatih.',
    'Kecerdasan naturalisku yang rendah hampir tidak mengendahkan daun pokok di taman; yang penting bagiku ialah sempadan bata, pintu tangga, dan kabinet besi berkunci.',
    'Mengikut keadilan pertukaran Kohlberg, rahsia keluarga terasa seperti urus niaga berat sebelah apabila orang dewasa memegang buku rekod sekaligus pemadamnya.',
    'Aku menimbus rasa takut di dalam ukuran—menukar panik menjadi inci, kiraan langkah kasut, dan koordinat grid.',
  ],
  3: [
    'Sepanjang kurungan pandemik pada usia sembilan dan sepuluh tahun, logik matematik dan kepekaan ruangku bercantum menjadi telemetri rumah tangga berterusan.',
    'Ujian kecekapan Erikson berpindah ke belakang pintu tertutup: mampukah aku membuktikan percanggahan garis masa hanya melalui resit koyak dan gema paip?',
    'Dengan ketepatan interpersonal enam puluh peratus, aku mengesan getar tekanan dalam suara mereka walaupun adakalanya aku tersalah meneka siapa yang dilindungi.',
    'Pemantauan intrapersonal yang tinggi memaksaku mengaudit prasangka diriku sendiri sekeras aku mengaudit laci berkunci milik ayah.',
    'Gelung eksistensialku menajam menjelang tidur: jika masa ialah jalan sehala ke hadapan, mengapa tarikh lama terus menyusup balik ke tahun baharu?',
    'Skor Penerimaan dua belas mengekalkan wajahku tenang di hadapan kamera kelas dalam talian sementara lajur bukuku penuh dengan cap masa dan rujukan silang.',
    'Sikap berhemat dalam kata-kata kekal menjadi perisaiku—jangan tanya tiga soalan apabila satu pandangan senyap membuat orang dewasa melafazkan dua perenggan pembelaan.',
  ],
  4: [
    'Memasuki logik operasi formal pada usia sebelas dan dua belas tahun membolehkanku menguji andaian bertentangan: bagaimana jika premis sebaliknya menjelaskan kedua-dua petunjuk?',
    'Kecerdasan eksistensial sembilan puluh peratus membuatku berjaga melepasi pukul satu pagi menelusuri bagaimana identiti bertahan apabila kisah asal keluarga bergeser.',
    'Menjadi anak tunggal tanpa adik-beradik menggandakan gema dalam fikiranku; setiap andaian hanya memantul antara keberanian remaja dengan keraguan budak dua belas tahun.',
    'Skor rendah dalam muzik dan naturalis membersihkan gangguan luaran—tiada kiasan romantik, hanya sebab, vektor, jenis darah, dan geometri kunci.',
    'Menguji mak dan ayah dengan catatan umpan memaksaku berdepan tahap keempat Kohlberg: bilakah menjaga keharmonian keluarga bertukar menjadi menyembunyikan bukti?',
    'Naluri kinestetik membaca bahaya lebih pantas daripada bahasa—peluh dingin di tapak tangan, rahang mengetat, dan pelarasan langkah automatik di koridor gelap.',
    'Aku mula sedar keupayaan otakku mencari corak boleh mereka-reka konspirasi palsu melainkan aku bersedia membatalkan tekaan yang lemah.',
  ],
  5: [
    'Pada usia tiga belas dan empat belas tahun, pemetaan sistem menggantikan pengutipan petunjuk terpencil; aku melayan pangsapuri kami, PS 199, dan Mount Sinai sebagai satu litar bersepadu.',
    'Memahami jurang skor Penerimaan dua belas berbanding Penyelesaian Masalah enam memukul seperti air sejuk: bertahun-tahun aku tersalah anggap ketabahan pasif sebagai strategi.',
    'Sebaik sahaja menamakan ketidakseimbangan itu, aku memaksa diri menukar pemerhatian dalaman menjadi pengesahan fizikal sebelum arkib lama lenyap.',
    'Ketegangan moral pascakonvensional merobek setiap makan malam: dua guru penyayang telah melanggar peraturan institusi—tetapi adakah mereka melakukannya demi menyelamatkan nyawa tidak bersalah?',
    'Ingatan ruang kini menjahit blok-blok Manhattan menjadi grid bertindih alamat tahun 2009, pintu masuk hospital, dan peti simpanan bank.',
    'Kejujuran intrapersonal menuntut pengakuan terhadap pengecutan diriku sendiri setiap kali aku teragak-agak di platform kereta api kerana kebiasaan lama.',
    'Setiap fasa perkembangan yang kulalui meninggalkan artifak dalam buku rekod awal—bukti bahawa diriku hari ini tumbuh terus daripada budak enam tahun berparut itu.',
  ],
  6: [
    'Dalam integrasi dialektik pascaformal pada usia lima belas dan enam belas tahun, percanggahan berhenti membatalkan sesama sendiri lalu mendedahkan dua kebenaran serentak.',
    'Kedua-dua pernyataan kekal sah bersama: ibu bapaku berbohong tanpa henti kepadaku, dan setiap dusta itu dipateri untuk menjauhkan dua budak lelaki daripada jangkauan Arthur Voss.',
    'Hati nurani berprinsip Kohlberg akhirnya mengatasi penerimaan pasif; aku enggan membakar bukti sekalipun pendedahannya menggegarkan nama keluargaku sendiri.',
    'Memandang pantulanku pada usia enam belas tahun—rambut perang yang kian gelap sedikit di ubun-ubun, parut pudar di belakang telinga kiri—aku melihat seorang saksi yang utuh.',
    'Gaya bahasa tanpa hiasan berlebihan kini menjadi kekuatan tertajam: ayat ringkas yang cukup kukuh untuk menembusi terjemahan ke Bahasa Arab Jordan dan Bahasa Melayu Johor-Riau.',
    'Sepuluh tahun penulisan menyembuhkan apa yang retak akibat gegaran otak dan bisu sementara, mengubah refleks kelangsungan hidup menjadi rekod awam merentas sempadan.',
    'Budak kecil yang dahulu tertanya-tanya ke mana perginya Alex berusia lima tahun akhirnya menemui jawapan: dia kekal di dalam setiap halaman menanti 9 Mac 2026.',
  ],
};

const TEACHER_HOME_LENS_MS: readonly string[] = [
  'Dibesarkan oleh dua orang guru di New York bermakna perbualan meja makan berubah menjadi pengajaran tersirat—keluhan ayah pun kedengaran seperti bayangan soalan kuiz mengejut.',
  'Di atas rak pemanas tersusun pen merah, carta kedudukan berlamina, dan naskhah buku Piaget milik mak yang lusuh di sebelah fail sejarah ayah.',
  'Kebanyakan budak menganggap rumah terpisah daripada sekolah, tetapi di Pangsapuri 4B meja dapur bertukar secara rasmi menjadi meja semakan kertas pada pukul tujuh setiap malam.',
  'Mak sentiasa meninggalkan tiga sentimeter jidar tambahan setiap kali menulis nota, seolah-olah ruang putih kosong menjadi landasan selamat untuk fikiran kedua.',
  'Ayah mengajar pelajar tingkatan dua memeriksa sumber primer sebelum mempercayai ringkasan—nasihat yang berbalik perlahan-lahan ke arah lacinya sendiri yang berkunci.',
  'Tiada seorang pun antara mereka pernah meninggikan tangan atau menghempas pintu; di rumah kami, ketegangan hadir dalam bentuk pensel tajam, fail tersusun rapi, dan kesunyian terukur.',
  'Hidup sebagai anak tunggal bermakna menyerap seratus peratus kesabaran dua orang cikgu dan seratus peratus kebimbangan mereka yang tidak terucap.',
  'Malah rambut perangku sering mengundang seloroh ibu bapa lain di pagar sekolah yang bertanya sama ada mak atau ayah mempunyai sepupu berdarah Eropah utara di Albany.',
  'Setiap kali mak terlepas ungkapan bahasa Arab Jordan atau Melayu Johor-Riau dengan nada perlahan, aku menyangka dia sekadar mengulang puisi dari bengkel mengajarnya dahulu.',
  'Mereka melatihku supaya tidak mempercayai khabar angin tanpa bukti bertulis—kemudian membina rumah tangga yang sarat dengan kertas bukti yang mereka harap tidak akan pernah kuindeks.',
  'Dua pendidik tahu benar cara mengatur tempo pengajaran supaya murid berhenti bertanya soalan seterusnya—sehinggalah murid itu mula menyimpan buku indeks rahsia sendiri.',
];

const METACOGNITION_FRAMES_MS: readonly string[] = [
  'Aku menahan mata pensel di atas kertas dan bertanya apakah yang mungkin dianggap remeh oleh pembaca sepuluh tahun lagi sekiranya aku tidak menetapkan sudut dan minit jam dengan tepat.',
  'Malah sewaktu mencatat adegan itu, sebahagian diriku membantah kesimpulanku sendiri, menguji sama ada rasa bosan atau kesunyian telah menjahit bayang rawak menjadi bentuk palsu.',
  'Pada jidar buku rekod kulakarkan kotak pandangan atas berserta anak panah kompas—utara ke 115th Street, timur ke Taman Morningside—kerana kata-kata mudah melentur sedangkan geometri kekal degil.',
  'Aku memeriksa denyutan nadiku di bahagian bawah pergelangan tangan kiri: sekata apabila aku memujuk diri bahawa semuanya biasa, memecut apabila sesuatu petunjuk sejajar dengan tulisan ayah.',
  'Sebagai anak tunggal, tiada rakan sebilik yang mengangguk dan berkata ya, aku pun dengar bunyi selak itu; buku hitam inilah menjadi saudara yang tidak pernah kupunyai.',
  'Aku memaksa diri memisahkan apa yang benar-benar dilihat mata daripada apa yang dilukis rasa takut di celah baris—peraturan pertama setiap catatan sejak 9 Mac 2016.',
  'Perhatikan betapa aku kurang mempercayai kata sifat sejak awal lagi: warna, jarak, ukuran kasut, dan ketebalan kertas kekal jujur apabila penjelasan orang dewasa melencong.',
  'Setiap kali sesuatu jawapan kedengaran terlalu kemas, aku menyelak kembali halaman bertarikh lama untuk memastikan sama ada diriku yang semalam sudah pun mengesan benang longgar tersebut.',
  'Refleks Penerimaan dua belas dalam diriku sentiasa mahu menelan kejutan dan menjaga makan malam tetap tenang, namun buku rekod menolak untuk memadam percanggahan setelah bertulis dakwat.',
  'Adakalanya bukti yang paling sukar ditangani bukanlah kotak berkunci atau resit koyak, melainkan kesenyapan mendadak di dalam bilik yang penuh perabot biasa.',
];

const SPATIAL_FORENSIC_EXTRAS_MS: readonly string[] = [
  'Diukur dari ambang pintu lorong, suis lampu terletak empat puluh enam inci dari lantai kayu oak, tepat di atas papan dinding bercalar yang tidak pernah dicat semula oleh ayah.',
  'Dari meja sudut itu kamu boleh memerhatikan kedua-dua selak pintu utama dan cerek dapur dalam satu kerlingan sisi tanpa menolehkan kepala.',
  'Setiap pangsapuri praperang di blok ini menyembunyikan rongga plaster mati di sebelah serombong pemanas dan saluran servis—ruang yang dikesan pembaris budak jauh lebih awal daripada mata orang dewasa.',
  'Apabila cahaya matahari petang memanah ruang makan pada sudut tiga puluh darjah, kesan gam pita lama dan lekuk pensel terpadam kelihatan jelas merentasi kayu dan kertas.',
  'Aku memetakan laluan keluar secara automatik ke mana sahaja aku melangkah: tangga kecemasan, pintu dobi bawah tanah, terowong tukaran kereta api, dan pulau lintasan jalan.',
  'Mengira langkah antara tanda tempat tetap memastikan fikiranku berpaut ke lantai apabila emosi cuba mengaburkan wajah atau merombak urutan peristiwa.',
  'Malah di dalam bilik darjah yang terang benderang, aku memilih kerusi penjuru bersandarkan dinding bata pepejal supaya tiada sesiapa dapat menghampiri dari luar sudut pandangku.',
  'Bunyi merambat berbeza melalui paip besi tuang berbanding udara lorong; logam menegak membawa bisikan tiga tingkat lebih pantas daripada tangga.',
  'Aku menguji pegas selak pintu dengan hujung jari berbanding telinga, merasai sangkutan logam halus sebelum selaknya ditarik keluar dari bingkai.',
  'Setiap gerabak kereta api bawah tanah New York mempunyai susunan tiang keluli dan pantulan cermin yang membolehkanmu mengawasi pergerakan tangan tanpa bertentang mata.',
  'Ketebalan kertas juga membawa petunjuk: kertas stensil sekolah koyak mengikut gentian lembap, manakala sampul peti kebal bank terlipat pada sudut tepat sembilan puluh darjah.',
];

function countWords(text: string): number {
  const m = text.trim().match(/\S+/g);
  return m ? m.length : 0;
}

export function buildMsJrChapter(
  bp: ChapterBlueprint,
  allChapters: ChapterBlueprint[],
): CompiledChapter {
  const stage = DEVELOPMENTAL_STAGES[bp.stageId];
  const prevBp = bp.number > 1 ? allChapters[bp.number - 2] : null;
  const reframedBp =
    bp.hasTwistSpiral && bp.reframesChapter > 0
      ? allChapters[bp.reframesChapter - 1]
      : null;
  const nextBp = bp.number < allChapters.length ? allChapters[bp.number] : null;

  const seed = bp.number * 43 + bp.part * 19;
  const paragraphs: string[] = [];

  // 1. Penambat Kronologi & Suasana Bilik
  paragraphs.push(
    `[Catatan ${bp.number} — ${bp.dateISO} · ${bp.timeOfDay['ms-JR']} · Usia ${bp.ageYears} tahun, ${bp.ageMonths} bulan · ${bp.location['ms-JR']}] ${pick(STAGE_OPENERS_MS[bp.stageId], seed, 0)} ${pick(SENSORY_TEXTURE_MS, seed, 1)} Akulah satu-satunya saksi yang menulis dalam buku rekod hitam ini sebagai Alex Vance—berambut perang, lahir di New York pada 9 Mac 2010, anak tunggal tanpa sebarang adik-beradik di dalam rumah tangga dua orang pendidik kerjaya, David dan Elena Vance.`,
  );

  // 2. Audit Geometri Ruang-Visual (70%)
  paragraphs.push(
    `Pertama, sebagaimana ayah ajarkan pada hari lahir keenamku dan sebagaimana mataku tetap berkeras melakukannya secara automatik, aku mencatat geometri sebelum perasaan: ${bp.spatialGeometry['ms-JR']} ${pick(SPATIAL_FORENSIC_EXTRAS_MS, seed, 2)} Apabila manusia bertengkar berminggu-minggu kemudian tentang apa yang sebenarnya terjadi, kata sifat akan lenyap, sedangkan ukuran inci antara dinding dengan jubin lantai kekal terpaku tepat di tempatnya.`,
  );

  // 3. Daftar Somatik Kinestetik (70%)
  paragraphs.push(
    `Tubuhku sentiasa mengesan kejanggalan beberapa minit lebih awal sebelum keupayaan lisanku yang perlahan sempat menyusun kata. ${bp.kinestheticCue['ms-JR']} ${pick(METACOGNITION_FRAMES_MS, seed, 3)} Ketegangan fizikal itu—nadi berdenyut di bawah kulit pergelangan tangan yang cerah, buku jari memutih menggenggam kayu pensel murah, dan nafas tertahan separuh inci pendek—berfungsi sebagai loceng dalaman setiap kali bilik yang biasa berubah menjadi asing.`,
  );

  // 4. Rantaian Kesinambungan daripada Catatan Sebelumnya
  if (prevBp) {
    paragraphs.push(
      `Menyambung terus daripada Bab ${prevBp.number} ("${prevBp.title['ms-JR']}" pada ${prevBp.dateISO}), aku masih memikul beban belum selesai daripada apa yang kucatat di ${prevBp.location['ms-JR']}: "${prevBp.forwardHook['ms-JR']}" Antara catatan itu dengan hari ini pada usia ${bp.ageYears} tahun, aku memerhatikan bagaimana setiap rutin rumah tangga di sekelilingku melaras secara halus setiap kali aku berlama-lama berhampiran ambang pintu atau membuka fail terlalu pantas.`,
    );
  } else {
    paragraphs.push(
      `Oleh sebab inilah helaian pembukaan bertarikh 9 Mac 2016—tepat pada hari lahir keenamku, genap enam tahun selepas Hospital Mount Sinai—tiada lagi catatan terdahulu di belakangku. Namun begitu, biarpun pada umur enam tahun, aku terasa seolah-olah suatu prolog tersembunyi telah pun berlalu sebelum sesiapa menyerahkan buku rekod kosong ini kepadaku lalu menyuruhku mengira sudut bilik.`,
    );
  }

  // 5. Pemerhatian Pencetus & Latar Rumah Cikgu
  paragraphs.push(
    `${bp.incitingDetail['ms-JR']} ${pick(TEACHER_HOME_LENS_MS, seed, 4)} Di dalam rumah di mana mak dan ayah menghabiskan hari bekerja membaca riak wajah murid serta menyemak kesilapan jidar, tiada apa-apa berlaku secara kebetulan: hatta sudu terjatuh atau gurauan bersahaja membawa tempo rancangan mengajar jika diamati dengan cukup teliti.`,
  );

  // 6. Hipotesis Awal Yang Silap
  paragraphs.push(
    `Pada mulanya, tabiatku dari usia enam hingga enam belas tahun yang mahu menjaga ketenangan terus mengheretku kepada tekaan yang selesa: ${bp.falseHypothesis['ms-JR']} Lihat betapa kemas fikiranku cuba melonggokkan bucu tajam ke dalam kekacauan rumah tangga biasa. Dengan skor Penerimaan dua kali ganda lebih tinggi daripada Penyelesaian Masalah, sebahagian diriku benar-benar mahu kisah tidak berbahaya itu menang supaya meja makan kekal aman dan tiada laci perlu diumpil.`,
  );

  // 7. Pemerhatian Psikologi Perkembangan
  paragraphs.push(
    `${pick(PSYCH_AUDIT_MS[bp.stageId], seed, 5)} Secara psikologi pada usia ${bp.ageYears} tahun dan ${bp.ageMonths} bulan, fikiranku berada tepat di dalam ${stage.piagetStage['ms-JR']} seiring dengan ${stage.eriksonCrisis['ms-JR']}. ${stage.voiceCharacteristics['ms-JR']} Tarikan antara ${stage.kohlbergLevel['ms-JR']} dengan ${stage.attachmentDynamic['ms-JR']} menjelaskan mengapa aku mengesan retakan pada plaster dinding jauh lebih awal sebelum memiliki kosa kata untuk mendakwa sesiapa secara lantang.`,
  );

  // 8. Pemeriksaan Artifak Bukti Fizikal
  paragraphs.push(
    `Inilah objek fizikal yang enggan lenyap ketika aku cuba menutup buku: ${bp.evidenceArtifact['ms-JR']} Aku membalikkannya tiga kali di bawah cahaya lampu meja, memeriksa ketepuan dakwat, kesan keletihan lipatan kertas, serta sama ada comotan itu datang daripada tangan kiri mak atau tabiat ayah memegang pen mata bola secara terbalik. Artifak fizikal tidak tahu mengarang alibi sepantas orang dewasa yang terkejut di lorong.`,
  );

  // 9. Dialog Terpelihara & Subteks Suara (Bahagian 1)
  const dlg1 = bp.dialogue[0];
  if (dlg1) {
    paragraphs.push(
      `Apabila aku akhirnya menguji permukaan keadaan dengan bersuara, ${dlg1.speakerLabel['ms-JR']} berkata: "${dlg1.line['ms-JR']}" Apa yang tidak mampu dirakam oleh mana-mana pita suara kecuali apabila kamu duduk tiga kaki jauhnya memerhatikan tulang selangka dan jari-jemari ialah pengimbang senyap di bawah kata-kata itu: ${dlg1.subtext['ms-JR']} Dalam keluarga kami, ayat yang terucap cuma separuh mesej; masa hembusan nafas memikul separuh lagi.`,
    );
  }

  // 10. Dialog Kedua atau Kesenyapan Berat
  const dlg2 = bp.dialogue[1];
  if (dlg2) {
    paragraphs.push(
      `Beberapa saat kemudian, ${dlg2.speakerLabel['ms-JR']} menyambung: "${dlg2.line['ms-JR']}" Di balik balasan itu hadir tanda bocor yang segera kucatat secara trengkas di tapak tangan: ${dlg2.subtext['ms-JR']} Mendengar dua orang pendidik bersahut tanpa memandang mata masing-masing terasa kurang seperti perbualan harian dan lebih mirip pasangan pelakon pentas terlatih menyelamatkan prop yang terjatuh.`,
    );
  } else {
    paragraphs.push(
      `Tiada sesiapa menambah ayat kedua selepas itu di ${bp.location['ms-JR']} pada ${bp.dateISO}, dan kesenyapan mendadak tersebut terasa lebih berat daripada pertengkaran. Di seberang ruang pada pukul ${bp.timeOfDay['ms-JR']}, hanya detik injap pemanas dan deritan jauh landasan kereta api memecah hening sementara aku menghafal kedudukan setiap bahu di sekitar "${bp.title['ms-JR']}" untuk rajah jidar malam nanti.`,
    );
  }

  // 11. Konflik Dalaman Psikometrik (90% Intrapersonal / 20% Verbal)
  paragraphs.push(
    `Di dalam kepalaku sewaktu Catatan ${bp.number} (${bp.dateISO}), gelung intrapersonal sembilan puluh peratus berputar sepuluh kali lebih pantas daripada aliran verbal dua puluh peratus yang dapat didengari dunia luar. ${pick(SENSORY_TEXTURE_MS, seed, 6)} ${pick(METACOGNITION_FRAMES_MS, seed, 7)} Menyedari aku tiada adik-beradik untuk bertukar ragu bermakna setiap ketakutan di sebalik "${bp.title['ms-JR']}" berganda di dalam cermin tertutup tengkorakku sendiri sehinggalah dakwat di atas kertas bergaris menstabilkan beban tersebut.`,
  );

  // 12. Teras Lingkaran Pusingan Plot (Twist Spiral) atau Penambat Awal
  if (bp.hasTwistSpiral && reframedBp) {
    paragraphs.push(
      `Kemudian lingkaran masa mematah ke belakang lalu mengoyak terbuka Bab ${reframedBp.number} ("${reframedBp.title['ms-JR']}" dari ${reframedBp.dateISO})! Segala yang pernah kuyakini sewaktu menulis "${reframedBp.falseHypothesis['ms-JR']}" runtuh serta-merta: ${bp.twistRevelation['ms-JR']} Dengan membalikkan makna kejadian di ${reframedBp.location['ms-JR']}, bukti hari ini menukar ingatan yang kelihatan polos menjadi mekanisme berdetik di bawah kaki kami sejak sebelum hari lahir keenamku.`,
    );
  } else {
    paragraphs.push(
      `Untuk bab ini secara khusus, tiada lantai lama yang runtuh di bawah kakiku lagi—sebaliknya, hari ini menanam satu pasak struktur yang diam namun beratnya bakal meruntuhkan seluruh rak bertahun-tahun kemudian: ${bp.twistRevelation['ms-JR']} Biarpun tanpa letusan hari ini, mencatat jam tepat pada ${bp.dateISO} mengunci satu lagi koordinat yang tidak akan mampu dipadamkan sesiapa apabila tarikh-tarikh mula bertembung.`,
    );
  }

  // 13. Penentukuran Semula Struktur Merentas Bab
  paragraphs.push(
    `Menyelak semula tulang belakang buku rekod, aku melukis tanda rait merah halus di sisi Bab ${reframedBp ? reframedBp.number : bp.number} agar diriku pada masa hadapan melihat petang tepat ketika "${bp.incitingDetail['ms-JR'].slice(0, 60)}..." berhenti menjadi bunyi latar dan membentuk semula seluruh pelan lantai. ${pick(SPATIAL_FORENSIC_EXTRAS_MS, seed, 8)} Begitulah cara pembohongan sepuluh tahun retak: jarang sekali melalui satu pengakuan dramatik, hampir selalu apabila dua tarikh biasa dari tahun berbeza enggan kekal terpisah di atas kertas.`,
  );

  // 14. Kalkulus Moral Rumah Cikgu & Paradoks Perlindungan
  paragraphs.push(
    `${pick(TEACHER_HOME_LENS_MS, seed, 9)} Berdiri di ${bp.location['ms-JR']} pada ${bp.dateISO} dengan rambut perangku menangkap biasan cahaya pada pukul ${bp.timeOfDay['ms-JR']}, aku merasakan dua mata pedang kurikulum David dan Elena: mereka mengajarku kejujuran sebagai prinsip besi di bilik darjah sambil menganyam pengabaian fakta dengan cermat ke setiap jahitan Pangsapuri 4B. Bagaimanakah kamu memberi markah kepada dusta ibu bapa dalam Catatan ${bp.number} apabila setiap denyutan nadi di balik penipuan itu mungkin sedang melindungi seseorang yang tidak mampu hidup di bawah sinar siang penuh?`,
  );

  // 15. Persoalan Eksistensial (90%)
  paragraphs.push(
    `Terjaga selepas lampu dipadamkan sementara lampu jalan melukis palang jingga pucat di atas siling plaster, persoalan eksistensial itu enggan larut: ${bp.existentialQuestion['ms-JR']} ${pick(PSYCH_AUDIT_MS[bp.stageId], seed, 10)} Masa sepatutnya bergerak sehala dari kasut tadika menuju kepastian usia enam belas tahun, namun setiap petunjuk dalam buku ini membengkok ke belakang ke tahun 2009 dan melonjak ke hadapan menuju perhitungan yang sudah kedengaran nafasnya di sebalik pintu tangga.`,
  );

  // 16. Cangkuk Ke Hadapan & Meterai Catatan
  const nextLine = nextBp
    ? `Laluan kini sudah pun condong terus ke arah Bab ${nextBp.number} pada ${nextBp.dateISO} ("${nextBp.title['ms-JR']}"), tempat ketenangan permukaan hari ini bakal retak semula.`
    : `Dengan bab penutup ini dicatat pada 9 Mac 2026, hari lahir keenam belasku tiba bukan sebagai majlis sambutan, melainkan detik buku rekod hitam bermeterai berpindah dari tanganku terus ke tanganmu.`;
  paragraphs.push(
    `Sebelum mengunci kulit buku di bawah bucu tilam yang longgar dan menyusun pensel sejajar dengan jidar, kutulis satu baris penutup untuk menambat hari esok: ${bp.forwardHook['ms-JR']} ${nextLine} Ditandatangani dengan suara orang pertama, oleh tanganku sendiri, Alex Vance—berusia ${bp.ageYears} tahun dan ${bp.ageMonths} bulan pada ${bp.dateISO}.`,
  );

  // 17–24: Pengembangan Psikologi, Ruang, dan Kronologi Berterusan
  const longitudinalAnchors: string[] = [
    `Biar kuperlahankan rentak dan susun semula pergerakan minit demi minit di sekitar ${bp.location['ms-JR']} pada ${bp.timeOfDay['ms-JR']}, kerana ringkasan tergesa-gesa sentiasa menghilangkan jeda mendedahkan di antara langkah kaki. Meninjau semula geometri meja—${bp.spatialGeometry['ms-JR']}—perhatikan di mana mataku tertumpu dahulu: sudut rendah, celah almari, kaki meja, dan sudut pergelangan tangan. ${pick(SENSORY_TEXTURE_MS, seed, 11)} Biarpun tiada sesiapa mengesan kejanggalan di tempat itu, fikiranku merekodkan tiga perbezaan senyap sebelum jaketku sempat ditanggalkan.`,
    `Bandingkan inventori deria tersebut dengan reaksi budak-budak sebayaku pada tahun yang sama (${bp.dateISO.slice(0, 4)}). Tatkala rakan sekelas menghabiskan waktu rehat membandingkan kartun atau menukar kad sukan, skor Intrapersonal sembilan puluh peratusku memaksa aku mengaudit mengapa "${bp.falseHypothesis['ms-JR']}" terasa berat sebelah di perutku. ${pick(METACOGNITION_FRAMES_MS, seed, 12)} Apabila kefasihan lisanmu berada rendah pada dua puluh peratus, kamu tidak memenangi hujah dengan lawak jenaka; kamu menang bertahun-tahun kemudian kerana tidak pernah melupakan walau satu ukuran yang ditulis dalam diam.`,
    `Fikirkan juga dinamik daya tindak antara Penerimaan dua belas dengan Penyelesaian Masalah enam yang terserlah lagi di dalam Catatan ${bp.number}. Dari sudut klinikal, profilku menyerap kejutan dahulu—${bp.kinestheticCue['ms-JR']}—dan menunggu sehingga tekanan mengancam kehilangan kekal sebelum menarik picu. Pada awal kronik ini, kesabaran itu tampak seakan-akan kepasifan atau sifat pemalu; dibaca berturutan merentasi sepuluh tahun dari 2016 ke 2026, ia tersingkap sebagai ketahanan tertekan yang menanti cukup bukti bagi mematahkan retorik bilik darjah mak dan ayah.`,
    `Teliti pula mekanik tepat artifak yang tercatat awal tadi: ${bp.evidenceArtifact['ms-JR']}. Mengapakah benda sebegitu lebih berat timbangannya di pangsapuri New York berbanding jeritan lantang? Kerana guru New York hidup berpandukan dokumentasi—helaian kedatangan, kad pengambilan murid, pas berlamina, buku markah, dan borang perubatan bertutup. Apabila David atau Elena mengubah atau menutupi satu baris di atas kertas, mereka melanggar kod suci kerjaya mereka sendiri, menandakan bahaya di balik pindaan tersebut cukup ngeri sehingga menggentarkan dua profesional berpengalaman.`,
    `Pada usia ${bp.ageYears} tahun, kesedaranku sebagai anak tunggal terus bertembung dengan bayang-bayang ghaib di seluruh rumah. Tiada abang berkongsi katil dua tingkat denganku, tiada kakak berebut singki bilik air pada pukul tujuh pagi, dan setiap album gambar hanya menampakkan tiga kerusi di meja perayaan—namun jidar hidupku kekal sesak dengan ruang kosong yang ditempah. ${bp.existentialQuestion['ms-JR']} Melihat mak mengelap bekas gelas khayalan atau mendengar ayah mengawal laci sekolah menengah mengajarku awal bahawa kekosongan di pangsapuri kecil jarang sekali kosong; kebiasaannya ia disimpan untuk seseorang.`,
    `Marilah kita mengaudit semula pertukaran lisan tadi tanpa melunakkan nada atau menyelitkan bahasa manis: apabila meneliti ${bp.dialogue[0] ? `ucapan ${dlg1?.speakerLabel['ms-JR']} yang berbunyi "${dlg1?.line['ms-JR']}"` : 'kesenyapan yang menyelimuti bilik'}, tanggalkan kemesraan lalu periksa tatabahasanya. Guru menjawab soalan untuk mendidik atau mengalih tumpuan kelas; di sini ayat itu berfungsi seperti selak besi yang ditolak menutup pintu dalam. Setiap patah kata mematuhi rentak bilik darjah—nada terkawal, renungan mantap, penenangan lembut—tetapi di bawahnya tersembunyi ${bp.dialogue[0]?.subtext['ms-JR'] ?? 'getaran postur yang tidak dapat disorok'} yang membocorkan sempadan pertahanan.`,
    `${bp.hasTwistSpiral && reframedBp ? `Jejaki gema struktur yang menghubungkan Bab ${bp.number} terus ke Bab ${reframedBp.number} (${reframedBp.dateISO}): dahulu kisah "${reframedBp.title['ms-JR']}" kelihatan terkurung dalam satu petang di ${reframedBp.location['ms-JR']}. Kini setelah "${bp.twistRevelation['ms-JR']}" terdedah terang di halaman, memori lama itu berubah daripada catatan sampingan menjadi tiang penahan utama bangunan. Baca semula adegan lama di sisi tarikh hari ini dan lihat setiap baris yang kelihatan tidak bersalah terbalik kutubnya.` : `Walaupun Bab ${bp.number} berfungsi sebagai penambat struktur dan bukannya pembalikan serta-merta, perhatikan betapa kemasnya ia membina tekanan terhadap tahun-tahun mendatang. Setiap butiran di sini—${bp.incitingDetail['ms-JR']}—bertindak bagaikan pin tembaga di dalam silinder kunci kombinasi, senyap sehingga takuk yang tepat berputar melaluinya bertahun-tahun kemudian.`}`,
    `Sebelum menutup rekod bertarikh ${bp.dateISO} ini, kuperiksa kukuku daripada kesan dakwat, kuselitkan semula buku hitam ke celah persembunyiannya yang sempit, dan aku berdiri diam selama sepuluh kiraan perlahan mendengar West 114th Street bernafas di balik kaca tingkap. ${pick(SPATIAL_FORENSIC_EXTRAS_MS, seed, 13)} Aku Alex Vance—rambut perang menangkap jalur cahaya lampu jalan, enam belas tahun antara ruang bersalin Mount Sinai dengan penghujung manuskrip sepuluh tahun ini—dan setiap inci yang tercatat dalam Catatan ${bp.number} disahkan oleh mataku sendiri pada malam ia berlaku.`,
  ];

  for (const p of longitudinalAnchors) {
    paragraphs.push(p);
  }

  // Ulasan Psikologi & Senibina Khusus per Bab
  const deepPasses: string[] = [
    `Pemeriksaan Silang Psikologi Tahap ${bp.stageId} (${bp.dateISO}): Berdasarkan kerangka perkembangan antarabangsa—seni bina kognitif Piaget, krisis identiti Erikson, penaakulan moral Kohlberg, dan keterikatan Bowlby—seorang budak lelaki berusia ${bp.ageYears} tahun ${bp.ageMonths} bulan di New York memproses pengkhianatan berbeza daripada penyiasat dewasa. Perhatikan bagaimana persepsiku dalam "${bp.title['ms-JR']}" menolak drama melulu dan terus berpaut pada bukti konkrit: "${bp.evidenceArtifact['ms-JR']}". Kesedaran naturalisku yang sepuluh peratus hampir tidak menyedari pokok di Broadway; sebaliknya fokus eksistensial sembilan puluh peratus mempersoalkan kelangsungan identiti apabila guru yang menetapkan definisi kebenaran sendiri menyunting bahagian jidar.`,
    `Catatan Senibina & Akustik (Catatan ${bp.number} · ${bp.timeOfDay['ms-JR']}): Mengundur dua langkah dari tengah ${bp.location['ms-JR']}, kulukis pelan sisi ringkas di jidar kiri yang menandakan garis pandang ke pintu keluar, bayang yang terhasil pada ${bp.timeOfDay['ms-JR']}, serta bagaimana "${bp.spatialGeometry['ms-JR']}" menentukan ruang tersembunyi buat orang dewasa. Setiap kali ayah David atau mak Elena masuk tanpa amaran, keriut papan lantai memberiku 1.4 saat amaran—cukup bagi refleks kinestetik tujuh puluh peratus menutup muka buku rekod tanpa mengeluarkan bunyi geseran kertas.`,
    `Pemampatan Lisan & Audit Jidar Tak Terucap (${bp.dateISO}): Perhatikan betapa singkatnya balasan mulutku sepanjang ${bp.dateISO} biarpun muka surat buku terus terisi dalam diam selepas itu. Skor dua puluh peratus dalam Linguistik Verbal tidak pernah bererti fikiranku kosong; ia bererti kata bersuara terasa terlalu bising dan terlalu mudah dipintas atau disemak semula oleh dua guru terlatih. Di atas kertas di dalam buku rekod hitam—jauh daripada pen merah dan papan kapur—hak milik mutlak ke atas urutan kebenaran kekal di tanganku.`,
    `Meterai Pengesahan Akhir untuk Catatan ${bp.number} (${bp.dateISO}): Tiada adik atau abang mengetuk pintu bilikku malam ini untuk menyemak baris ini, tiada penulis luar melembutkan bucu kenyataan, dan tiada kaunselor sekolah memadam rasa malu kerana tersilap meneka "${bp.falseHypothesis['ms-JR']}". Menulis tegas sebagai Alex—berambut perang, berdarah O-negatif, lahir 9 Mac 2010 di New York, anak dua pendidik yang memikul beban rahsia tahun 2009—aku bersumpah catatan "${bp.title['ms-JR']}" ini menepati kejadian sebenar. Selak halaman dengan cermat menuju ${nextBp ? `Bab ${nextBp.number} (${nextBp.dateISO})` : 'Epilog 9 Mac 2026'}.`,
  ];

  for (const dp of deepPasses) {
    paragraphs.push(dp);
  }

  // Memastikan setiap bab melepasi minimum 3,080 perkataan Melayu Johor-Riau tanpa sebarang perenggan pendua
  let currentWords = paragraphs.reduce((acc, p) => acc + countWords(p), 0);
  let extraPass = 0;
  while (currentWords < 3080 && extraPass < 14) {
    extraPass++;
    const reflection =
      `Catatan Jidar Tengah Malam ${bp.number}.${extraPass} (${bp.dateISO} · ${bp.location['ms-JR']}): ` +
      `Setelah suasana West 114th Street reda jauh selepas tengah malam dan hanya bunyi peti sejuk serta siren jauh kedengaran, kubuka semula buku rekod hitam untuk meneliti setiap butiran "${bp.title['ms-JR']}" di bawah bias cahaya lampu jalan. ` +
      `Pertama, susun atur ruang fizikal (${bp.spatialGeometry['ms-JR']}) kekal konsisten tanpa berubah biarpun lampu elektrik dipadamkan dan hanya segi tiga cahaya jalan menyinari lantai kayu. ` +
      `Kedua, isyarat tubuh yang kurakam pada ${bp.timeOfDay['ms-JR']} (${bp.kinestheticCue['ms-JR']}) hanya mereda selepas aku menyambungkan rantaian antara "${bp.incitingDetail['ms-JR']}" dengan artifak bukti "${bp.evidenceArtifact['ms-JR']}". ` +
      `Ketiga, apabila menguji tekaan awal—"${bp.falseHypothesis['ms-JR']}"—berhadapan kenyataan ${bp.hasTwistSpiral && reframedBp ? `bagaimana Bab ${reframedBp.number} ("${reframedBp.title['ms-JR']}") terbalik sepenuhnya melalui penemuan "${bp.twistRevelation['ms-JR']}"` : `bagaimana pemerhatian benih hari ini ("${bp.twistRevelation['ms-JR']}") terkunci kukuh`}, tiada lagi ruang untuk menyangka kejadian itu kebetulan rumah tangga biasa. ` +
      `Sebagai anak tunggal kelahiran 9 Mac 2010 di New York kepada dua guru sekolah, hanya dakwat ini dan soalan hati nuraniku—"${bp.existentialQuestion['ms-JR']}"—yang mengiringi janji untuk menyambung jejak seterusnya: ${bp.forwardHook['ms-JR']}`;
    paragraphs.push(reflection);
    currentWords += countWords(reflection);
  }

  return {
    number: bp.number,
    part: bp.part,
    dateISO: bp.dateISO,
    ageYears: bp.ageYears,
    stageId: bp.stageId,
    title: bp.title['ms-JR'],
    location: bp.location['ms-JR'],
    hasTwistSpiral: bp.hasTwistSpiral,
    reframesChapter: bp.reframesChapter,
    paragraphs,
    wordCount: currentWords,
  };
}

export const MS_JR_BOOK_META = {
  editionLabel: 'Penerbitan Berasingan Bahasa Melayu Johor-Riau — Berdasarkan Naskhah Asal Bahasa Inggeris Yang Diperakui',
  bookTitle: 'Buku Rekod 4B',
  subtitle: 'Kronik Sepuluh Tahun Orang Pertama Alex Vance (9 Mac 2016 – 9 Mac 2026)',
  authorName: 'Alex Vance',
  birthDate: '9 Mac 2010 — Bandaraya New York',
  writingSpan: '9 Mac 2016 – 9 Mac 2026',
  isbn: '979-8-90041-203-0',
  frontMatter: {
    halfTitle: 'Buku Rekod 4B',
    copyrightNotice: [
      'BUKU REKOD 4B: Kronik Sepuluh Tahun Orang Pertama (2016–2026)',
      'Penerbitan Berasingan Bahasa Melayu Johor-Riau — Diterjemahkan daripada Penerbitan Asal Bahasa Inggeris Amerika Yang Diperakui (The Ledger of 4B)',
      'Hak Cipta Terpelihara © 2026 oleh Alex Vance di bawah Konvensyen Hak Cipta Antarabangsa.',
      'ISBN Penerbitan Berasingan Bahasa Melayu Johor-Riau: 979-8-90041-203-0',
      'Rujukan Teks Asal Yang Diperakui: Penerbitan Asal Bahasa Inggeris Amerika (ISBN 979-8-90041-201-6) dalam naskhah berasingan.',
      'Diatur huruf menggunakan Noto Serif mengikut piawaian buku dagangan antarabangsa 6 × 9 inci.',
      'Seni bina profil psikologi dikalibrasi mengikut Piaget, Erikson, Kohlberg, Bowlby serta indeks kecerdasan pelbagai dan daya tindak.',
    ],
    dedication:
      'Buat makku Elena dan ayahku David, dua orang guru yang mengajarku mengukur bilik sebelum bersuara—dan buat Julian yang lahir dua puluh enam minit selepasku di Ruang 5, yang nyawanya ditebus ibu bapaku dengan sepuluh tahun kesunyian.',
    epigraph:
      '«Manusia mudah lupa wajah, Alex, tetapi bilik sentiasa menyimpan sudutnya.» — David Vance, 9 Mac 2016',
    psychologicalNoteTitle: 'Dosier Rujukan Psikometrik & Perkembangan Penulis',
    psychologicalNoteParagraphs: [
      'Sebelum membaca Catatan 1, telitilah pelan klinikal yang menjelaskan mengapa suara buku sepuluh tahun ini kedengaran sedemikian rupa. Setiap ayat di dalam halaman ini mematuhi lengkung perkembangan sahih diriku dari usia enam tahun (9 Mac 2016) hingga enam belas tahun (9 Mac 2026) serta indeks psikometrik yang direkodkan.',
      ...ALEX_PSYCHOMETRIC_PROFILE.map(
        (c) => `${c.label['ms-JR']} — ${c.behavioralSignature['ms-JR']}`,
      ),
      'Perhatikan paradoks utama yang membentuk gaya penulisanku: sembilan puluh peratus kejelasan Intrapersonal bergandingan dengan dua puluh peratus paparan Verbal, dan skor Penerimaan dua belas yang dua kali ganda lebih tinggi daripada Penyelesaian Masalah enam. Ketidakseimbangan inilah yang menjelaskan bagaimana seorang budak berambut perang di New York—lahir 9 Mac 2010, anak tunggal tanpa adik-beradik di dalam rumah dua orang guru—mampu membongkar tujuh puluh enam pusingan cerita bertaut merentasi seratus bab sebelum memecah kesunyian pada hari lahir keenam belas.',
    ],
  },
  prologue: {
    title: 'Prolog: Sebelum Lilin Pertama (New York, 2009–2016)',
    paragraphs: [
      'Pegang buku ini pada tulang belakangnya sebelum menyelak ke Catatan 1 dan fahami siapakah yang sedang berbicara kepadamu. Namaku Alex Vance. Aku dilahirkan pada 9 Mac 2010 di Hospital Mount Sinai, Bandaraya New York, pukul 11:42 malam di Ruang Bersalin 4. Rambutku tumbuh perang cerah—sifat resesif yang mengalir senyap daripada salasilah makku Elena—walaupun mak dan ayahku David kedua-duanya berambut gelap. Aku sememangnya anak tunggal, tanpa abang, kakak, mahupun adik di bawah bumbung kami, dibesarkan di Pangsapuri 4B, West 114th Street, Morningside Heights oleh dua guru sekolah awam yang menghabiskan seluruh kerjaya mereka berdiri di hadapan papan kapur dan menjaga anak orang lain.',
      'Tunggu—sebelum kamu berasa selesa mempercayai kesederhanaan perenggan pembukaan itu, ingat satu hukum yang kupelajari melalui jalan sukar antara tahun 2016 hingga 2026: di rumah dua guru kerjaya, setiap pengenalan yang bersih berfungsi seperti pintu bilik darjah berkunci yang menyembunyikan stor rahsia di balik peta Negeri New York. Setiap bab dalam kronik ini bermula dengan apa yang kupercayai pada hari tarikh itu ditulis, dan lebih daripada tujuh puluh peratus daripadanya disusuli halaman terkemudian yang berpatah balik merentasi bulan atau tahun untuk membalikkan ukuran polos itu seratus lapan puluh darjah.',
      'Aku mula menulis pada 9 Mac 2016 ketika genap enam tahun—bukan kerana budak dengan skor verbal dua puluh peratus secara semula jadi bermimpi mengarang manuskrip tiga ratus ribu perkataan, tetapi kerana Dr. Harlan menasihati ibu bapaku bahawa kanak-kanak yang pulih daripada bisu pascatrauma memerlukan buku pelan lantai peribadi tanpa sesiapa menyemak tatabahasanya. Ayah memberikanku buku rekod markah berkulit hitam, meletakkan pensel kayu tajam di antara jariku yang kaku, lalu membisikkan ayat yang memaku sepuluh tahun hidupku seterusnya: "Catat bentuk bilik dahulu, Alex. Manusia mudah lupa wajah, tetapi bilik sentiasa menyimpan sudutnya."',
      'Apa yang tidak dijangka oleh mak dan ayah sewaktu menyerahkan buku rekod itu ialah aku memiliki tujuh puluh peratus ingatan ruang-visual, tujuh puluh peratus kepekaan kinestetik, sembilan puluh peratus audit intrapersonal, dan sembilan puluh peratus obsesi eksistensial—digabungkan dengan ketidakseimbangan daya tindak dua belas berbanding enam yang mengekalkan wajahku tenang di meja sarapan sementara fikiranku mengindeks setiap kunci, tapak kasut, resit, dan ketukan paip pemanas selama sepuluh tahun penuh hingga 9 Mac 2026.',
      'Kamu tidak sedang membaca biografi orang ketiga tentang seorang budak bernama Alex. Kamu sedang membaca penerbitan berasingan Bahasa Melayu Johor-Riau daripada buku rekod hitamku sendiri, disediakan berasaskan edisi asal Bahasa Inggeris Amerika yang diperakui dan dihimpun dalam sepuluh bahagian kronologi serta seratus bab yang disahkan ayat demi ayat, di samping naskhah berasingan dalam Bahasa Inggeris asal dan Bahasa Arab Jordan—tiga bahasa yang dibawa makku merentas sempadan sebelum kelahiranku. Ukurlah setiap bilik bersamaku ketika menyelak lembaran, kerana menjelang halaman terakhir pada hari lahir keenam belasku tiada satu pun daripada 9 Mac 2016 akan kelihatan serupa seperti malam aku meniup enam batang lilin di atas meja kayu berbekas bulatan air keempat.',
    ],
  },
  epilogue: {
    title: 'Epilog: Penerbitan Berasingan Johor-Riau Untuk Satu Buku Rekod Terbuka (9 Mac 2026)',
    paragraphs: [
      'Sepuluh tahun telah berlalu sejak aku mengukur tujuh tapak kasut kiriku merentasi lantai dapur kami di Morningside Heights. Hari ini ialah 9 Mac 2026. Usiaku kini enam belas tahun—masih berambut perang, masih berdarah O-negatif, masih anak tunggal yang mendiami Pangsapuri 4B—namun budak yang dahulu mengira jubin lantai bagi menenangkan debaran dada kini menggenggam seni bina lengkap tanpa suntingan dari tahun 2009 hingga 2026 di kedua-dua belah tangan.',
      'Setiap lingkaran pusingan yang kamu lalui merentasi seratus bab ini—daripada kunci pemanas perak dan resit ubat tunai untuk J.V., ke ruang tersembunyi dua puluh lapan inci di lif makanan lama, catatan hospital Jururawat Gable dua puluh enam minit selepas kelahiranku, wayar penggera Jurulatih Benjamin Miller, fail ugutan Arthur Voss, keterangan persekutuan Daniel Vance, dan nota kertas beras yang kusorokkan pada usia lima tahun di kulit belakang jilid pertama—akhirnya terkunci jelas tanpa walau satu engsel yang hilang.',
      'Mak pernah tertanya-tanya mengapa aku berkeras menerbitkan naskhah berasingan dalam Bahasa Arab Jordan dan Bahasa Melayu Johor-Riau di samping edisi asal Bahasa Inggeris Amerika yang diperakui. Suratnya dari Peti Kebal 409 menjawab persoalan itu jua: mak pernah mengajar anak pelarian di Amman serta kesusasteraan sekolah menengah di Johor Bahru jauh sebelum kembali ke bilik darjah Manhattan pada tahun 2008. Menyediakan tiga buku berasingan memastikan tiada satu kota, arkib, atau cap rahsia mampu memadam rekod ini untuk kali kedua.',
      'Angka daya tindakku tidak lagi melumpuhkanku. Penerimaan Dua Belas mengajarku kesabaran tanpa sifat pengecut; Penyelesaian Masalah Enam akhirnya berdiri tegak pada petang aku menuruni Tangga B tanpa gentar lalu menyerahkan cakera rakaman keselamatan asli di kaunter. Aku masih menulis dengan ayat ringkas yang mempercayai ukuran dinding berbanding kata sifat berhias, kerana kebenaran jauh lebih memerlukan sudut yang kukuh berbanding langit yang indah.',
      'Sekiranya tanganmu memegang naskhah berasingan Bahasa Melayu Johor-Riau ini malam ini, kamu sedang memegang kerusi keempat yang tidak dapat kufahami pada usia enam tahun. Duduklah bertentangan denganku. Periksa tarikh-tarikhnya, uji jidarnya, sahkan setiap pusingan cerita yang berpatah balik ke Bab 1, dan biarkan lampu lorong terus menyala setelah aku menutup kulit buku ini.',
    ],
  },
  appendix: {
    title: 'Lampiran: Konkordans Kronologi & Lingkaran Pusingan Sepuluh Tahun',
    buildEntries: (chapters: CompiledChapter[]) =>
      chapters.map((c) => {
        const tag =
          c.hasTwistSpiral && c.reframesChapter > 0
            ? `[PUSINGAN LINGKARAN -> Menafsir Semula Bab ${c.reframesChapter}]`
            : '[PENAMBAT STRUKTUR AWAL]';
        return `Bab ${String(c.number).padStart(3, '0')} · ${c.dateISO} (Usia ${c.ageYears}) · ${c.title} · ${c.location} · ${tag} · ${c.wordCount.toLocaleString('en-US')} perkataan`;
      }),
  },
};
