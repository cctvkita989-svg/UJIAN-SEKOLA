import { Question } from '../types/cbt';

function makePg(
  examId: string,
  number: number,
  questionText: string,
  options: [string, string, string, string],
  correctAnswer: 'A' | 'B' | 'C' | 'D',
  explanation: string,
  points = 2.5,
  imageUrl?: string
): Question {
  return {
    id: `${examId}-q${number}`,
    examId,
    number,
    type: 'pg',
    questionText,
    ...(imageUrl ? { imageUrl } : {}),
    options: [
      { id: 'A', text: options[0] },
      { id: 'B', text: options[1] },
      { id: 'C', text: options[2] },
      { id: 'D', text: options[3] },
    ],
    correctAnswer,
    explanation,
    points,
  };
}

export function buildPasNewPdfQuestionsPart3(): Record<string, Question[]> {
  const ppknIxId = 'pas-draft-h1-ppkn-ix';
  const tikViiiId = 'pas-draft-h5-tik-viii';
  const matViiId = 'pas-draft-h2-mat-vii';
  const ipsIxId = 'pas-draft-h2-ips-ix';
  const sbkViiId = 'pas-draft-h3-sbk-vii';
  const pakViiiId = 'pas-draft-h5-pak-viii';
  const ipsViiId = 'pas-draft-h2-ips-vii';

  const P = 2.5; // 40 soal x 2.5 = 100
  const P9 = 10; // 30 soal x 10 = 300 (dinormalisasi ke skala 100)
  const MEGAMART_TABLE_IMG = '/assets/questions/tik-viii-megamart.svg';
  const MEGAMART_PREAMBLE =
    'Perhatikan tabel berikut untuk menjawab soal!\n' +
    'Toko swalayan MegaMart ingin mempermudah pencarian stok barang dengan sistem otomatis di Excel. Manajer meminta kalian sebagai analis data untuk membantu menyusun sistem pencarian menggunakan HLOOKUP. Berikut adalah data daftar stok barang di MegaMart:';

  return {
    // 1. PAS Pendidikan Pancasila / PPKn Kelas IX (40 Soal)
    [ppknIxId]: [
      makePg(
        ppknIxId,
        1,
        'Makna dari sila pertama Pancasila, "Ketuhanan Yang Maha Esa" di atas adalah ....',
        [
          'Menghormati ajaran agama dan kepercayaan orang lain',
          'Menganut satu agama resmi negara',
          'Tidak mengakui adanya kepercayaan selain agama resmi',
          'Tidak mematuhi ajaran agama',
        ],
        'A',
        'Sila pertama mengajarkan toleransi serta sikap saling menghormati ajaran agama dan kepercayaan orang lain.',
        P
      ),
      makePg(
        ppknIxId,
        2,
        'Sila kedua Pancasila "Kemanusiaan yang adil dan beradab" mengajarkan pada kita untuk ....',
        [
          'Membeda-bedakan suku dan keturunan',
          'perlakukan adil terhadap manusia saja',
          'Memperlakukan orang lain tanpa membeda-bedakan',
          'membeda-bedakan berdasarkan warna kulit',
        ],
        'C',
        'Sila kedua menjunjung persamaan derajat manusia dan memperlakukan sesama tanpa diskriminasi.',
        P
      ),
      makePg(
        ppknIxId,
        3,
        'Masyarakat Indonesia dapat menerapkan semangat Pancasila dalam kehidupan sehari-hari yaitu dengan ....',
        [
          'Hanya mengetahui nilai-nilai Pancasila tanpa',
          'mengamalkannya menciptakan ketidaksetaraan di antara anggota masyarakat',
          'Mempromosikan kerusuhan dan konflik di masyarakat',
          'mengamalkan nilai-nilai Pancasila dalam tindakan sehari-hari seperti gotong royong, menghormati keragaman, dan berpartisipasi dalam proses demokrasi',
        ],
        'D',
        'Semangat Pancasila diwujudkan melalui pengamalan nyata seperti gotong royong, menghormati keragaman, dan partisipasi demokrasi.',
        P
      ),
      makePg(
        ppknIxId,
        4,
        'Hal yang harus diperhatikan dalam penerapan sila kelima Pancasila terkait peluang yang sama adalah ....',
        [
          'Gender, suku, agama, dan kelas sosial',
          'usia dan pekerjaan',
          'keberhasilan individu',
          'pilihan politik',
        ],
        'A',
        'Keadilan sosial menjamin peluang yang setara tanpa diskriminasi gender, suku, agama, maupun kelas sosial.',
        P
      ),
      makePg(
        ppknIxId,
        5,
        'Pancasila dianggap penting dalam masyarakat Indonesia, sebab ....',
        [
          'Pancasila adalah hukum tertulis',
          'Pancasila mengandung nilai-nilai yang hendaknya diterapkan masyarakat',
          'Pancasila adalah dokumen sejarah',
          'Pancasila adalah prinsip politik',
        ],
        'B',
        'Pancasila menjadi pedoman hidup bangsa karena berisi nilai luhur yang harus diterapkan dalam kehidupan bermasyarakat.',
        P
      ),
      makePg(
        ppknIxId,
        6,
        'Negara harus mampu mewujudkan persatuan sehingga dapat mengantisipasi berkembangnya paham golongan dan individualistik. Hal ini merupakan bentuk pelaksanaan pokok pikiran pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945 yaitu pokok pikiran ....',
        ['Kesatu', 'Kedua', 'Ketiga', 'Keempat'],
        'C',
        'Sesuai kunci jawaban PAS Pendidikan Pancasila Kelas IX, pilihan yang ditetapkan adalah C (Ketiga).',
        P
      ),
      makePg(
        ppknIxId,
        7,
        'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. Hal ini sesuai dengan pokok pikiran dalam Pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945, yaitu pokok pikiran ....',
        ['Kesatu', 'Kedua', 'Ketiga', 'Keempat'],
        'D',
        'Sesuai kunci jawaban PAS Pendidikan Pancasila Kelas IX, pilihan yang ditetapkan adalah D (Keempat).',
        P
      ),
      makePg(
        ppknIxId,
        8,
        'Apakah Pancasila dapat diubah?',
        [
          'Iya, Pancasila dapat diubah sesuai dengan kebijakan pemerintah.',
          'Tidak, Pancasila memiliki kedudukan yang kuat dan tidak dapat diubah.',
          'Pancasila dapat diubah jika ada konsensus nasional.',
          'Pancasila hanya dapat diubah melalui amandemen UUD 1945.',
        ],
        'B',
        'Sebagai dasar negara yang tercantum dalam Pembukaan UUD 1945, kedudukan Pancasila bersifat tetap dan tidak dapat diubah.',
        P
      ),
      makePg(
        ppknIxId,
        9,
        'Dalam Sumpah Pemuda, kalimat pertama menyatakan bertumpah darah yang satu, tanah air Indonesia, sedangkan kesatuan bertanah air merupakan ....',
        [
          'Komponen yang menjadi satu',
          'Keadaan yang merupakan satu tanah air',
          'Satu keutuhan di dalam wilayah yang dihuni secara turun-temurun oleh bangsa Indonesia',
          'Satu keutuhan karena perasaan senasib',
        ],
        'C',
        'Kesatuan bertanah air bermakna satu keutuhan wilayah Nusantara yang dihuni turun-temurun oleh bangsa Indonesia.',
        P
      ),
      makePg(
        ppknIxId,
        10,
        'Dampak tidak adanya persatuan dan kesatuan dalam kehidupan berbangsa dan bernegara adalah ....',
        [
          'Menimbulkan kesan buruk terhadap suatu bangsa',
          'Mempermudah tujuan bangsa',
          'Menimbulkan perpecahan dalam suatu bangsa dan negara',
          'Menimbulkan rasa aman bagi warga negara',
        ],
        'C',
        'Ketiadaan persatuan dan kesatuan memicu konflik serta perpecahan dalam kehidupan berbangsa dan bernegara.',
        P
      ),
      makePg(
        ppknIxId,
        11,
        'Contoh perilaku yang menunjukkan bangga sebagai bangsa Indonesia adalah ....',
        [
          'Berkomunikasi dengan orang tua menggunakan bahasa asing',
          'Berbelanja menggunakan dolar di daerah wisata Kuta',
          'Lebih sering menonton siaran-siaran luar negeri',
          'Turut serta dalam promosi budaya daerah',
        ],
        'D',
        'Mempromosikan dan melestarikan budaya daerah merupakan wujud nyata kebanggaan terhadap bangsa Indonesia.',
        P
      ),
      makePg(
        ppknIxId,
        12,
        'Persatuan yang utuh dalam konteks persatuan kesatuan berbangsa Indonesia adalah ....',
        [
          'Kesatuan erat dengan keutuhan',
          'Perpecahan antar suku bangsa',
          'Keadaan yang tidak utuh',
          'Keragaman yang tidak diakui',
        ],
        'A',
        'Persatuan yang utuh berarti keterikatan yang erat dan harmonis untuk menjaga keutuhan bangsa.',
        P
      ),
      makePg(
        ppknIxId,
        13,
        'Salah satu tujuan Pancasila adalah mencerdaskan kehidupan bangsa yang tercermin dalam upaya ....',
        [
          'Pembatasan akses pendidikan',
          'Pembentukan kelompok ekstrimis',
          'Keterbatasan akses informasi',
          'Pengembangan sistem pendidikan yang merata',
        ],
        'D',
        'Pemerataan akses dan pengembangan sistem pendidikan mencerminkan tujuan mencerdaskan kehidupan bangsa.',
        P
      ),
      makePg(
        ppknIxId,
        14,
        'Konsep Ketuhanan Yang Maha Esa dalam Pancasila mengindikasikan ....',
        [
          'Ketergantungan pada agama tertentu',
          'Toleransi beragama',
          'Eksklusivitas agama resmi Indonesia',
          'Penindasan terhadap keyakinan agama lain',
        ],
        'B',
        'Nilai Ketuhanan Yang Maha Esa menegaskan pengakuan atas keberagaman agama serta sikap toleransi antarumat beragama.',
        P
      ),
      makePg(
        ppknIxId,
        15,
        'Salah satu prinsip dasar negara Republik Indonesia yang menegaskan bahwa kekuasaan negara berasal dari rakyat adalah ....',
        [
          'Kemanusiaan yang adil dan beradab',
          'Persatuan Indonesia',
          'Ketuhanan Yang Maha Esa',
          'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan',
        ],
        'D',
        'Sila keempat menegaskan prinsip kedaulatan rakyat dan demokrasi permusyawaratan/perwakilan.',
        P
      ),
      makePg(
        ppknIxId,
        16,
        'Nilai-nilai Pancasila dinyatakan dalam Pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945 sebagai ....',
        [
          'Sumber konflik dalam masyarakat Indonesia',
          'Dasar pembentukan negara Indonesia',
          'Tidak penting dalam pembentukan negara',
          'Ideologi yang hanya sesuai dengan sebagian masyarakat',
        ],
        'B',
        'Pembukaan UUD 1945 menetapkan Pancasila sebagai dasar pembentukan Negara Kesatuan Republik Indonesia.',
        P
      ),
      makePg(
        ppknIxId,
        17,
        'Cara mencapai keseimbangan antara hak dan kewajiban yaitu ....',
        [
          'Melupakan aturan-aturan yang ada',
          'Mengetahui dan memahami hak dan kewajiban masing-masing',
          'Menghindari tanggung jawab individu',
          'Meningkatkan hak tanpa memikirkan kewajiban',
        ],
        'B',
        'Keseimbangan terwujud apabila setiap warga memahami serta menjalankan hak dan kewajibannya secara proporsional.',
        P
      ),
      makePg(
        ppknIxId,
        18,
        'Hak searah menurut Prof. Soerjono Soekanto adalah ....',
        [
          'Hak berkaitan dengan kebebasan individu',
          'Hak yang berkaitan dengan perjanjian dalam hukum',
          'Hak yang bersifat absolut dalam tata negara',
          'Hak yang terdiri dari hak kepribadian',
        ],
        'B',
        'Menurut Soerjono Soekanto, hak searah (relatif) umumnya muncul dari hubungan perikatan atau perjanjian dalam hukum.',
        P
      ),
      makePg(
        ppknIxId,
        19,
        'Kewajiban primer menurut Prof. Soerjono Soekanto mengacu pada ....',
        [
          'Kewajiban terhadap diri sendiri',
          'Kewajiban untuk mematuhi hukum',
          'Kewajiban yang berlaku secara umum bagi warga negara',
          'Kewajiban yang dilakukan sehari-hari, berhubungan dengan orang-orang sekitar',
        ],
        'D',
        'Kewajiban primer berkaitan dengan tindakan yang dilakukan dalam pergaulan sehari-hari dengan orang-orang di sekitar.',
        P
      ),
      makePg(
        ppknIxId,
        20,
        'Hak pribadi meliputi ....',
        [
          'Hak dalam hukum tata negara',
          'Hak kehidupan, hak tubuh, hak kehormatan dan kebebasan',
          'Hak paten, hak cipta, hak dagang merek',
          'Hak suami, hak istri, hak orang tua, hak anak',
        ],
        'B',
        'Hak pribadi mencakup hak atas kehidupan, keutuhan tubuh, kehormatan, serta kebebasan pribadi.',
        P
      ),
      makePg(
        ppknIxId,
        21,
        'Kewajiban warga negara dalam proses demokrasi mencakup hal berikut, kecuali ....',
        [
          'Hak untuk memilih',
          'Kewajiban menaati hukum',
          'Kewajiban untuk dipilih',
          'Kewajiban untuk memperoleh keuntungan pribadi',
        ],
        'D',
        'Proses demokrasi berorientasi pada kepentingan bersama dan ketaatan hukum, bukan mencari keuntungan pribadi.',
        P
      ),
      makePg(
        ppknIxId,
        22,
        'Fasilitas sekolah yang biasa dimanfaatkan oleh peserta didik meliputi ....',
        [
          'Penggunaan fasilitas olahraga saja',
          'Menggunakan fasilitas sesuai dengan aturan sekolah',
          'Mengambil semua fasilitas yang ada tanpa batasan',
          'Menggunakan fasilitas yang diinginkan tanpa izin',
        ],
        'B',
        'Peserta didik berhak memanfaatkan fasilitas sekolah dengan tetap mematuhi tata tertib dan aturan sekolah.',
        P
      ),
      makePg(
        ppknIxId,
        23,
        'Salah satu bentuk kewajiban warga negara adalah ....',
        [
          'Mengabaikan peraturan yang berlaku',
          'Tidak peduli terhadap kebersihan lingkungan',
          'Tidak mematuhi proses demokrasi',
          'Menjaga kebersihan lingkungan',
        ],
        'D',
        'Menjaga kebersihan dan kelestarian lingkungan merupakan wujud kewajiban sosial warga negara.',
        P
      ),
      makePg(
        ppknIxId,
        24,
        'Tujuan dari peminjaman buku di perpustakaan sekolah adalah ....',
        [
          'Hanya untuk koleksi pribadi',
          'Membuat perpustakaan ramai',
          'Menambah pengetahuan dan mendukung pembelajaran',
          'Menghabiskan waktu luang',
        ],
        'C',
        'Fasilitas peminjaman buku perpustakaan bertujuan menambah wawasan dan menunjang proses belajar siswa.',
        P
      ),
      makePg(
        ppknIxId,
        25,
        'Hak yang dijamin oleh UUD 1945 kepada setiap warga negara Indonesia termasuk ....',
        [
          'Hak hidup dan kebebasan',
          'Hak untuk memilih dan dipilih',
          'Hak untuk menyalahgunakan kekuasaan',
          'Hak untuk menyalurkan kekerasan',
        ],
        'A',
        'Hak hidup dan kebebasan merupakan hak asasi dasar yang dijamin dalam UUD 1945.',
        P
      ),
      makePg(
        ppknIxId,
        26,
        'Lahirnya perundang-undangan HAM nasional terutama didorong oleh keperluan ....',
        [
          'Mencegah berkembangnya individualisme',
          'Memenuhi tuntutan masyarakat internasional',
          'Melindungi tindakan sewenang-wenang yang dilakukan penguasa maupun pihak lain',
          'Mengembangkan hak-hak warga negara agar sejajar dengan bangsa lain',
        ],
        'C',
        'Peraturan HAM dibentuk untuk melindungi warga dari tindakan sewenang-wenang oleh penguasa maupun pihak lain.',
        P
      ),
      makePg(
        ppknIxId,
        27,
        'Hak untuk berkomunikasi dan menyampaikan pendapat diatur dalam pasal ....',
        ['26 ayat 1', '27 ayat 1', '28E ayat 3', '30 ayat 2'],
        'C',
        'Pasal 28E ayat (3) UUD 1945 menjamin kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.',
        P
      ),
      makePg(
        ppknIxId,
        28,
        'Pasal 29 ayat 2 berbunyi negara menjamin kemerdekaan tiap-tiap penduduk untuk ....',
        [
          'Memeluk agamanya dan untuk beribadah menurut agama dan kepercayaannya',
          'Menjalankan agamanya sebaik-baiknya',
          'Beriman dan bertakwa kepada Tuhan Yang Maha Esa',
          'Memilih salah satu agama dan kepercayaannya',
        ],
        'A',
        'Pasal 29 ayat (2) UUD 1945 menjamin kebebasan memeluk agama dan beribadat menurut agama dan kepercayaannya itu.',
        P
      ),
      makePg(
        ppknIxId,
        29,
        'Berikut yang tidak termasuk dalam upaya meningkatkan kesadaran akan hak dan kewajiban warga negara adalah ....',
        [
          'Kampanye penyuluhan hukum',
          'Seminar tentang hukum dan konstitusi',
          'Program edukasi tentang hukum bagi masyarakat',
          'Promosi komersial produk',
        ],
        'D',
        'Promosi komersial produk bersifat bisnis dan bukan merupakan program edukasi kesadaran hukum warga negara.',
        P
      ),
      makePg(
        ppknIxId,
        30,
        'Lembaga yang memiliki kewenangan untuk mengadili seseorang yang melanggar hukum adalah ....',
        ['Kejaksaan', 'Kepolisian', 'Hakim', 'Lembaga investigasi'],
        'C',
        'Hakim melalui lembaga peradilan berwenang memeriksa, mengadili, dan memutus perkara hukum.',
        P
      ),
      makePg(
        ppknIxId,
        31,
        'Peran utama dari lembaga penegak hukum adalah ....',
        [
          'menjatuhkan hukuman',
          'Menegakkan hukum',
          'Melakukan penyidikan memberikan',
          'Perlindungan kepada terdakwa',
        ],
        'B',
        'Fungsi pokok lembaga penegak hukum ialah menegakkan keadilan dan kepastian hukum di masyarakat.',
        P
      ),
      makePg(
        ppknIxId,
        32,
        'Lembaga penegak hukum yang bertugas melakukan penuntutan di pengadilan adalah ....',
        ['Kepolisian', 'Advokat', 'Hakim', 'Jaksa'],
        'D',
        'Jaksa bertugas mengajukan dakwaan dan melakukan penuntutan terhadap terdakwa di sidang pengadilan.',
        P
      ),
      makePg(
        ppknIxId,
        33,
        'Makna dari kemerdekaan berpendapat adalah ....',
        [
          'Keterikatan dalam menyampaikan pendapat',
          'Ketergantungan dalam menyatakan ide',
          'Kebebasan untuk menyampaikan pendapat',
          'pembatasan dalam berpikir',
        ],
        'C',
        'Kemerdekaan berpendapat bermakna kebebasan warga negara untuk menyampaikan pikiran dan gagasan secara bertanggung jawab.',
        P
      ),
      makePg(
        ppknIxId,
        34,
        'Hal yang dilakukan R. A. Kartini untuk menyuarakan hak-hak perempuan adalah ....',
        [
          'Mengirimkan surat kepada teman-temannya',
          'Mengadakan perlawanan fisik',
          'Melakukan demonstrasi besar-besaran',
          'Mendirikan sekolah khusus perempuan',
        ],
        'A',
        'R. A. Kartini menuangkan gagasan emansipasi perempuan melalui korespondensi surat kepada sahabat-sahabatnya di Belanda.',
        P
      ),
      makePg(
        ppknIxId,
        35,
        'Perubahan dalam posisi perempuan atas perjuangan Kartini adalah ....',
        [
          'Perempuan menjadi lebih diabaikan',
          'Perempuan menjadi nomor dua setelah laki-laki',
          'Perempuan memiliki posisi yang lebih rendah',
          'Perempuan memiliki posisi sederajat dengan lelaki laki-laki',
        ],
        'D',
        'Perjuangan Kartini memperjuangkan kesetaraan hak dan pendidikan agar perempuan berkedudukan sederajat dengan laki-laki.',
        P
      ),
      makePg(
        ppknIxId,
        36,
        'Peran utama dari kemerdekaan berpendapat terhadap penyelenggaraan pemerintahan adalah ....',
        [
          'Menyebabkan ketidakstabilan politik',
          'Mendorong masyarakat untuk diam terhadap kebijakan pemerintah',
          'Memberikan kontrol atau pengawasan terhadap jalannya pemerintahan',
          'Meniadakan kebebasan berekspresi individu',
        ],
        'C',
        'Kebebasan berpendapat menjadi mekanisme kontrol sosial dan pengawasan publik terhadap kebijakan pemerintah.',
        P
      ),
      makePg(
        ppknIxId,
        37,
        'Penyampaian pendapat di muka umum secara hukum mendapatkan ....',
        [
          'Keputusan otoriter pemerintah',
          'Perlindungan melalui peraturan perundang-undangan',
          'Keterlibatan politikus dalam proses pendapat',
          'Ketidakpedulian negara terhadap aspirasi masyarakat',
        ],
        'B',
        'Penyampaian pendapat di muka umum dijamin dan dilindungi oleh undang-undang (UU No. 9 Tahun 1998).',
        P
      ),
      makePg(
        ppknIxId,
        38,
        'Berikut yang bukan merupakan bentuk pelanggaran terhadap kebebasan berpendapat adalah ....',
        [
          'Mengkritik kebijakan pemerintah dengan argumen yang jelas',
          'Menyebarkan informasi palsu yang dapat membahayakan orang lain',
          'Memiliki pendapat yang berbeda dengan mayoritas masyarakat',
          'Membuat ancaman kekerasan terhadap individu atau kelompok',
        ],
        'B',
        'Sesuai kunci jawaban PAS Pendidikan Pancasila Kelas IX, pilihan yang ditetapkan adalah B (Menyebarkan informasi palsu yang dapat membahayakan orang lain).',
        P
      ),
      makePg(
        ppknIxId,
        39,
        'Pernyataan berikut yang merupakan jaminan kebebasan berpendapat menurut pasal 28F Undang-Undang Dasar Negara Republik Indonesia tahun 1945 adalah ....',
        [
          'Hak untuk berserikat dan berkumpul',
          'Hak untuk menyampaikan pikiran dan sikap sesuai hati nurani',
          'Hak untuk memperoleh dan menyampaikan informasi dengan segala jenis saluran yang tersedia',
          'Hak untuk mengeluarkan pendapat dengan memperhatikan nilai-nilai agama',
        ],
        'C',
        'Pasal 28F UUD 1945 menjamin hak berkomunikasi serta mencari, memperoleh, memiliki, menyimpan, mengolah, dan menyampaikan informasi dengan segala jenis saluran yang tersedia.',
        P
      ),
      makePg(
        ppknIxId,
        40,
        'Ketetapan MPR nomor XVII Tahun 1998 menegaskan hak yang berkaitan dengan penggunaan segala jenis saluran untuk memperoleh dan menyampaikan informasi adalah ....',
        [
          'Hak atas kebebasan berserikat',
          'Hak untuk mencari, memperoleh, memiliki, dan menyampaikan informasi',
          'Hak atas kebebasan meyakini kepercayaan',
          'Hak untuk mengeluarkan pendapat sesuai hati nurani',
        ],
        'B',
        'TAP MPR No. XVII/MPR/1998 tentang HAM menegaskan hak setiap orang untuk mencari, memperoleh, memiliki, dan menyampaikan informasi.',
        P
      ),
    ],

    // 2. PAS Informatika / TIK Kelas VIII (40 Soal)
    [tikViiiId]: [
      makePg(
        tikViiiId,
        1,
        'Data yang sesuai untuk menggunakan fungsi HLOOKUP adalah data yang disusun ....',
        ['secara acak', 'tanpa judul', 'secara vertical', 'secara horizontal'],
        'D',
        'HLOOKUP (Horizontal Lookup) mencari nilai referensi pada baris paling atas dari tabel yang disusun secara mendatar (horizontal).',
        P
      ),
      makePg(
        tikViiiId,
        2,
        'Fungsi menerima masukan yang disebut dengan istilah ....',
        ['output', 'data akhir', 'proses', 'input'],
        'D',
        'Masukan data ke dalam sistem komputer atau fungsi disebut input.',
        P
      ),
      makePg(
        tikViiiId,
        3,
        'Hasil yang diberikan oleh fungsi MATCH berupa ....',
        ['nomor urut posisi', 'isi sel', 'nilai total', 'nama data'],
        'A',
        'Fungsi MATCH mengembalikan posisi relatif (nomor urut posisi) suatu nilai di dalam rentang sel.',
        P
      ),
      makePg(
        tikViiiId,
        4,
        'Sistem bilangan digunakan oleh komputer untuk ....',
        [
          'menyimpan perangkat keras',
          'merepresentasikan dan mengolah data',
          'mengatur jaringan internet',
          'menggambar grafik',
        ],
        'B',
        'Komputer merepresentasikan dan mengolah seluruh data menggunakan sistem bilangan (seperti biner, oktal, desimal, heksadesimal).',
        P
      ),
      makePg(
        tikViiiId,
        5,
        'Agar fungsi CHOOSE dapat bekerja dengan benar, nilai index_num harus ....',
        ['berupa angka negatif', 'berupa tanggal', 'berupa teks', 'berupa angka positif'],
        'D',
        'Parameter index_num pada fungsi CHOOSE harus berupa bilangan bulat positif sesuai urutan argumen nilai.',
        P
      ),
      makePg(
        tikViiiId,
        6,
        'Agar fungsi lookup dapat digunakan dengan baik, pengguna perlu memahami ....',
        [
          'warna latar belakang sel',
          'jenis font dan ukuran huruf',
          'struktur tabel dan susunan data',
          'cara mencetak dokumen',
        ],
        'C',
        'Pemilihan fungsi VLOOKUP/HLOOKUP bergantung pada pemahaman struktur tabel dan arah susunan datanya.',
        P
      ),
      makePg(
        tikViiiId,
        7,
        'Contoh bentuk visualisasi data adalah ....',
        ['Paragraf panjang', 'Tabel angka', 'Daftar tulisan', 'Grafik dan diagram'],
        'D',
        'Grafik dan diagram menyajikan data numerik secara visual agar tren dan perbandingannya mudah dipahami.',
        P
      ),
      makePg(
        tikViiiId,
        8,
        'Argumen dalam fungsi HLOOKUP yang menentukan nomor baris dari data yang ingin diambil nilainya adalah ....',
        ['Col_index_num', 'Row_index_num', 'Lookup_array', 'Match_type'],
        'B',
        'Pada HLOOKUP, argumen Row_index_num menunjuk urutan baris dalam table_array yang nilainya akan diambil.',
        P
      ),
      makePg(
        tikViiiId,
        9,
        'Proses kerja timbangan digital mirip dengan cara komputer bekerja, yaitu ....',
        [
          'menyimpan data tanpa diproses',
          'menggambar grafik',
          'menghasilkan suara',
          'menerima input dan menghasilkan output',
        ],
        'D',
        'Timbangan menerima masukan beban (input), memprosesnya secara digital, lalu menampilkan hasil berat (output).',
        P
      ),
      makePg(
        tikViiiId,
        10,
        'Menu pada Excel yang digunakan untuk membuat grafik adalah ....',
        ['Insert', 'Home', 'File', 'Data'],
        'A',
        'Pilihan Chart/Grafik pada Microsoft Excel berada di tab menu Insert.',
        P
      ),
      makePg(
        tikViiiId,
        11,
        'Pencarian data dalam Microsoft Excel bertujuan untuk ....',
        [
          'Mengelola informasi secara lebih efisien',
          'Memperindah tampilan tabel',
          'Mencetak laporan dengan cepat',
          'Menambah jumlah kolom data',
        ],
        'A',
        'Fungsi pencarian (Lookup) mempercepat pengambilan data dari tabel besar sehingga pengelolaan informasi menjadi efisien.',
        P
      ),
      makePg(
        tikViiiId,
        12,
        'Berikut ini yang termasuk fungsi lookup dan reference dalam Excel adalah ....',
        ['IF dan AND', 'VLOOKUP dan MATCH', 'COUNT dan MAX', 'SIM dan AVERAGE'],
        'B',
        'VLOOKUP dan MATCH termasuk kategori fungsi Lookup & Reference di Microsoft Excel.',
        P
      ),
      makePg(
        tikViiiId,
        13,
        'Rumus umum fungsi MATCH yang benar adalah ....',
        [
          '=MATCH(lookup_array; match_type)',
          '=MATCH(array; value)',
          '=MATCH(lookup_value; lookup_array; [match_type])',
          '=MATCH(match_type; lookup_value)',
        ],
        'C',
        'Sintaks fungsi MATCH yang benar adalah =MATCH(lookup_value; lookup_array; [match_type]).',
        P
      ),
      makePg(
        tikViiiId,
        14,
        'Untuk mencari total nilai di Excel, rumus dasar yang digunakan adalah ....',
        ['=AVERAGE', '=SUM', '=INDEX', '=CHOOSE'],
        'B',
        'Fungsi =SUM digunakan untuk menjumlahkan keseluruhan nilai dalam suatu rentang sel.',
        P
      ),
      makePg(
        tikViiiId,
        15,
        'Informasi yang diterima komputer tidak langsung dipahami, melainkan harus ....',
        [
          'disimpan tanpa diubah',
          'dicetak ke layar',
          'diubah ke bentuk bilangan',
          'dihapus terlebih dahulu',
        ],
        'C',
        'Komputer mengonversi informasi menjadi kode bilangan (biner) agar dapat diproses oleh CPU.',
        P
      ),
      makePg(
        tikViiiId,
        16,
        'Struktur data yang menyimpan hubungan antar simpul dan sering digunakan pada peta jalan adalah ....',
        ['Array', 'Stack', 'Graph', 'Queue'],
        'C',
        'Struktur data Graph terdiri dari simpul (node) dan sisi (edge) untuk merepresentasikan jaringan atau rute peta.',
        P
      ),
      makePg(
        tikViiiId,
        17,
        'Fungsi reference pada Microsoft Excel digunakan untuk ....',
        [
          'Menghitung jumlah data',
          'Mencari data berdasarkan posisi sel',
          'Mencetak lembar kerja',
          'Mengubah warna tabel',
        ],
        'B',
        'Fungsi reference (seperti INDEX, MATCH, OFFSET) mengambil data berdasarkan posisi baris atau kolom sel.',
        P
      ),
      makePg(
        tikViiiId,
        18,
        'Sistem bilangan biner menggunakan angka ....',
        ['0 dan 1', '0 sampai 9', '0 sampai 7', '1 sampai 8'],
        'A',
        'Sistem bilangan biner (basis 2) hanya menggunakan dua digit angka, yaitu 0 dan 1.',
        P
      ),
      makePg(
        tikViiiId,
        19,
        'Sistem bilangan desimal menggunakan angka ....',
        ['0 dan 1', '0 sampai 9', '0 sampai 7', '1 sampai 8'],
        'B',
        'Sistem bilangan desimal (basis 10) menggunakan sepuluh digit dari 0 sampai 9.',
        P
      ),
      makePg(
        tikViiiId,
        20,
        'Fungsi reference membuat proses pencarian data menjadi lebih ....',
        ['Terstruktur', 'Rumit', 'Lambat', 'Acak'],
        'A',
        'Dengan fungsi reference, pencarian dan pemetaan sel dalam lembar kerja menjadi terstruktur dan rapi.',
        P
      ),
      makePg(
        tikViiiId,
        21,
        'Tujuan utama penggunaan struktur data adalah agar data dapat ....',
        [
          'disimpan, diakses, dan diolah dengan efisien',
          'Disembunyikan',
          'diubah bentuknya',
          'dihapus lebih cepat',
        ],
        'A',
        'Struktur data dirancang agar penyimpanan, akses, dan pengolahan data berjalan optimal dan efisien.',
        P
      ),
      makePg(
        tikViiiId,
        22,
        'Perubahan keluaran pada fungsi linear bersifat sebanding dengan perubahan ....',
        ['Inti', 'masukan', 'biner', 'proses'],
        'B',
        'Pada fungsi linear, perubahan nilai keluaran (output) berbanding lurus dengan perubahan masukan (input).',
        P
      ),
      makePg(
        tikViiiId,
        23,
        'Rumus umum fungsi VLOOKUP yang benar adalah ....',
        [
          '=VLOOKUP(lookup_value; table_array; row_index_num; [range_lookup])',
          '=VLOOKUP(table_array; lookup_value; [col_index_num])',
          '=VLOOKUP(lookup_value; table_array; col_index_num; [range_lookup])',
          '=VLOOKUP(lookup_value; lookup_array; [row_index_num])',
        ],
        'C',
        'VLOOKUP membutuhkan col_index_num (indeks kolom): =VLOOKUP(lookup_value; table_array; col_index_num; [range_lookup]).',
        P
      ),
      makePg(
        tikViiiId,
        24,
        'Penggunaan fungsi membuat program menjadi lebih mudah ....',
        ['dihentikan', 'dihapus', 'dirusak', 'diperbaiki'],
        'D',
        'Kode yang terorganisir dalam fungsi (modular) lebih mudah ditelusuri dan diperbaiki jika ada kesalahan.',
        P
      ),
      makePg(
        tikViiiId,
        25,
        'Langkah pertama sebelum membuat grafik di Excel adalah ....',
        [
          'Menyesuaikan warna grafik',
          'Menyiapkan data dalam tabel',
          'Membuka menu insert',
          'Memilih jenis chart',
        ],
        'B',
        'Data harus disiapkan dan disusun rapi dalam tabel terlebih dahulu sebelum diubah menjadi grafik.',
        P
      ),
      makePg(
        tikViiiId,
        26,
        'Peringkasan data adalah proses ....',
        [
          'Menyederhanakan data tanpa menghilangkan makna penting',
          'Memindahkan data ke lembar lain',
          'Menambah jumlah data',
          'Menghapus semua data lama',
        ],
        'A',
        'Peringkasan data menyajikan intisari atau rangkuman dari sekumpulan data tanpa mengurangi informasi utamanya.',
        P
      ),
      makePg(
        tikViiiId,
        27,
        'Rumus umum fungsi INDEX yang benar adalah ....',
        [
          '=INDEX(lookup_value; array; [column_num])',
          '=INDEX(tabel_array; lookup_value; [row_num])',
          '=INDEX(array; row_num; [column_num])',
          '=INDEX(lookup_value; array; [row_num])',
        ],
        'C',
        'Sintaks fungsi INDEX yang benar adalah =INDEX(array; row_num; [column_num]).',
        P
      ),
      makePg(
        tikViiiId,
        28,
        `${MEGAMART_PREAMBLE}\n\nStok barang P003 pada hari Selasa adalah ....`,
        ['50', '55', '60', '48'],
        'B',
        'Pada baris 3 (Selasa) dan kolom D (P003), nilai stok barang adalah 55.',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        29,
        `${MEGAMART_PREAMBLE}\n\nBarang yang memiliki stok 25 pada hari Kamis adalah ....`,
        ['P002', 'P003', 'P004', 'P005'],
        'C',
        'Pada baris 5 (Kamis): P001=35, P002=20, P003=48, P004=25, P005=15. Jadi barang dengan stok 25 adalah P004.',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        30,
        `${MEGAMART_PREAMBLE}\n\nPada hari Jumat, barang dengan stok paling sedikit adalah ....`,
        ['P002', 'P003', 'P004', 'P005'],
        'D',
        'Pada baris 6 (Jumat): P001=30, P002=18, P003=45, P004=20, P005=10. Stok paling sedikit dimiliki P005 (10).',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        31,
        `${MEGAMART_PREAMBLE}\n\nStok barang P001 dari Senin sampai Jumat mengalami perubahan yaitu ....`,
        ['Selalu bertambah', 'Selalu berkurang', 'Tetap sama', 'Naik lalu turun'],
        'B',
        'Stok P001 berturut-turut Senin–Jumat adalah 50, 45, 40, 35, 30 sehingga selalu berkurang.',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        32,
        `${MEGAMART_PREAMBLE}\n\nPada hari Rabu, urutan barang dari stok terbanyak ke paling sedikit adalah ....`,
        [
          'P003 – P001 – P004 – P002 – P005',
          'P001 – P003 – P004 – P005 – P002',
          'P003 – P004 – P001 – P002 – P005',
          'P001 – P002 – P003 – P004 – P005',
        ],
        'A',
        'Pada hari Rabu: P003 (50), P001 (40), P004 (30), P002 (25), P005 (18).',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        33,
        `${MEGAMART_PREAMBLE}\n\nJumlah seluruh stok barang P005 selama satu minggu (Senin–Jumat) adalah ....`,
        ['88', '90', '98', '100'],
        'A',
        'Total stok P005 (Senin–Jumat) = 25 + 20 + 18 + 15 + 10 = 88.',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        34,
        `${MEGAMART_PREAMBLE}\n\nStok barang P003 mencapai angka 60 pada hari ....`,
        ['Senin', 'Selasa', 'Rabu', 'Kamis'],
        'A',
        'Stok P003 bernilai 60 tercatat pada baris 2, yaitu hari Senin.',
        P,
        MEGAMART_TABLE_IMG
      ),
      makePg(
        tikViiiId,
        35,
        'Prinsip kerja stack adalah ....',
        [
          'data pertama keluar lebih dahulu',
          'data terakhir keluar lebih dahulu',
          'data diambil secara acak',
          'semua data keluar bersamaan',
        ],
        'B',
        'Stack menerapkan prinsip LIFO (Last In First Out): data yang terakhir masuk akan keluar paling awal.',
        P
      ),
      makePg(
        tikViiiId,
        36,
        'Struktur data yang cocok untuk menyimpan data bertingkat seperti folder dan subfolder adalah ....',
        ['Tree', 'Stack', 'Queue', 'Array'],
        'A',
        'Struktur data Tree merepresentasikan hubungan hierarkis bertingkat dari induk (root) ke cabang/subfolder.',
        P
      ),
      makePg(
        tikViiiId,
        37,
        'Nilai desimal dari bilangan biner 1011₂ adalah ....',
        ['14', '13', '12', '11'],
        'D',
        '1011₂ = (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰) = 8 + 0 + 2 + 1 = 11.',
        P
      ),
      makePg(
        tikViiiId,
        38,
        'Nilai biner dari bilangan desimal 25₁₀ adalah ....',
        ['1101', '101010', '11001', '11101'],
        'C',
        '25₁₀ = 16 + 8 + 0 + 0 + 1 = 11001₂.',
        P
      ),
      makePg(
        tikViiiId,
        39,
        'Nilai desimal dari bilangan oktal 47₈ adalah ....',
        ['25', '39', '132', '264'],
        'B',
        '47₈ = (4 × 8¹) + (7 × 8⁰) = 32 + 7 = 39.',
        P
      ),
      makePg(
        tikViiiId,
        40,
        'Nilai oktal dari bilangan desimal 78₁₀ adalah ....',
        ['116', '125', '210', '225'],
        'A',
        '78 ÷ 8 = 9 sisa 6; 9 ÷ 8 = 1 sisa 1; 1 ÷ 8 = 0 sisa 1. Dibaca dari bawah: 116₈.',
        P
      ),
    ],

    // 3. PAS Matematika Kelas VII (30 Soal)
    [matViiId]: [
      makePg(
        matViiId,
        1,
        '3 kodi : 4 lusin = ....',
        ['3 : 4', '5 : 4', '4 : 5', '5 : 3'],
        'B',
        '1 kodi = 20 buah dan 1 lusin = 12 buah. Jadi (3 × 20) : (4 × 12) = 60 : 48 = 5 : 4.',
        P9
      ),
      makePg(
        matViiId,
        2,
        'Urutan bilangan -6, -10, 0, -4, 3, 1 dari yang terkecil adalah ....',
        [
          '-10, -6, -4, 0, 1, 3',
          '-6, -10, -4, 0, 1, 3',
          '3, 1, 0, -4, -6, -10',
          '-10, -4, -6, 0, 1, 3',
        ],
        'A',
        'Semakin besar angka negatif nilainya semakin kecil. Urutan naik: -10, -6, -4, 0, 1, 3.',
        P9
      ),
      makePg(
        matViiId,
        3,
        'Aira latihan baris-berbaris maju-mundur. Ia menandai titik awal berdiri sebagai titik 0. Aira maju 3 langkah, mundur empat langkah, maju lagi 5 langkah, dan terakhir mundur 8 langkah. Di manakah posisi Aira dari titik awal berdiri?',
        [
          '4 langkah di belakang titik awal',
          '2 langkah di belakang titik awal',
          '4 langkah di depan titik awal',
          '2 langkah di depan titik awal',
        ],
        'A',
        'Posisi akhir = 0 + 3 − 4 + 5 − 8 = -4, artinya 4 langkah di belakang titik awal.',
        P9
      ),
      makePg(
        matViiId,
        4,
        'Sebuah lilin terbakar dan panjangnya berkurang 12 cm dalam waktu 3 jam. Laju perubahan satuan panjang lilin tersebut adalah ....',
        ['0,4 cm/menit', '6 cm/jam', '4 cm/jam', '36 cm/jam'],
        'C',
        'Laju pengurangan panjang = 12 cm ÷ 3 jam = 4 cm/jam.',
        P9
      ),
      makePg(
        matViiId,
        5,
        'Hasil dari -14 + (-9) adalah ....',
        ['-5', '5', '23', '-23'],
        'D',
        '-14 + (-9) = -(14 + 9) = -23.',
        P9
      ),
      makePg(
        matViiId,
        6,
        'Suhu di suatu ruang pendingin -23°C. Jika suhu dinaikkan 5°C maka suhu ruangan tersebut menjadi ....',
        ['28°C', '-18°C', '-28°C', '18°C'],
        'B',
        '-23°C + 5°C = -18°C.',
        P9
      ),
      makePg(
        matViiId,
        7,
        'Jumlah uang Andi dan Bondan adalah Rp10.500. Jika uang Andi dan Bondan berbanding 3 : 4 maka uang Andi dan Bondan berturut-turut adalah ....',
        [
          'Rp4.000 dan Rp6.500',
          'Rp4.500 dan Rp6.000',
          'Rp5.000 dan Rp6.500',
          'Rp5.500 dan Rp6.500',
        ],
        'B',
        'Total rasio = 3 + 4 = 7. Uang Andi = (3/7) × 10.500 = Rp4.500; Uang Bondan = (4/7) × 10.500 = Rp6.000.',
        P9
      ),
      makePg(
        matViiId,
        8,
        'Nilai dari 28 : (-4) − 12 × (-3) adalah ....',
        ['-29', '28', '29', '-28'],
        'C',
        '(28 ÷ -4) − (12 × -3) = -7 − (-36) = -7 + 36 = 29.',
        P9
      ),
      makePg(
        matViiId,
        9,
        'Umur Amira lebih tua 3 tahun dari umur Bella. Bella usianya 4 tahun lebih muda dari Clara. Ketika Clara berusia 22 tahun, Amira berusia ....',
        ['23 tahun', '17 tahun', '21 tahun', '16 tahun'],
        'C',
        'Usia Bella = 22 − 4 = 18 tahun. Usia Amira = 18 + 3 = 21 tahun.',
        P9
      ),
      makePg(
        matViiId,
        10,
        'Dalam kompetisi sepak bola antarsekolah, ditentukan bahwa setiap kesebelasan yang menang mendapat poin 3, kalah mendapat poin 0, dan seri mendapat poin 1. Suatu kesebelasan dalam 10 kali pertandingan menang 6 kali dan kalah 1 kali, maka poin kesebelasan tersebut adalah ....',
        ['21', '20', '18', '19'],
        'A',
        'Jumlah seri = 10 − 6 − 1 = 3 kali. Total poin = (6 × 3) + (1 × 0) + (3 × 1) = 18 + 0 + 3 = 21.',
        P9
      ),
      makePg(
        matViiId,
        11,
        'Sebuah peta memiliki skala 1 : 500.000. Arti dari skala tersebut adalah ....',
        [
          '1 cm di peta sama dengan 500 cm di lapangan',
          '1 cm di peta sama dengan 50 km di lapangan',
          '1 cm di peta sama dengan 500 km di lapangan',
          '1 cm di peta sama dengan 5 km di lapangan',
        ],
        'D',
        '500.000 cm = 500.000 ÷ 100.000 = 5 km. Jadi 1 cm pada peta mewakili 5 km di lapangan.',
        P9
      ),
      makePg(
        matViiId,
        12,
        '(45 − 18 : 3) : [8 − (-4) + 1] = ....',
        ['1', '-3', '-1', '3'],
        'D',
        '(45 − 6) : (8 + 4 + 1) = 39 : 13 = 3.',
        P9
      ),
      makePg(
        matViiId,
        13,
        'Sebuah sepeda motor memerlukan 3 liter bensin untuk menempuh jarak 150 km. Jika tangki sepeda motor berisi 5 liter bensin, jarak yang dapat ditempuh adalah ....',
        ['250 km', '200 km', '280 km', '300 km'],
        'A',
        'Perbandingan senilai: (5 / 3) × 150 km = 5 × 50 km = 250 km.',
        P9
      ),
      makePg(
        matViiId,
        14,
        'Hasil dari 5/2 × 8/3 × 6/25 adalah ....',
        ['1 1/2', '1 2/5', '1 3/5', '1 2/3'],
        'C',
        '(5 × 8 × 6) / (2 × 3 × 25) = 240 / 150 = 8 / 5 = 1 3/5.',
        P9
      ),
      makePg(
        matViiId,
        15,
        'Jarak antara kota X dan kota Y pada peta adalah 4 cm. Jika skala peta 1 : 1.200.000, maka jarak sebenarnya adalah ....',
        ['48 km', '36 km', '30 km', '24 km'],
        'A',
        'Jarak sebenarnya = 4 × 1.200.000 cm = 4.800.000 cm = 48 km.',
        P9
      ),
      makePg(
        matViiId,
        16,
        'Hasil dari 4,16 × 3,1 adalah ....',
        ['12.986', '12,896', '12,796', '12,769'],
        'B',
        '4,16 × 3,1 = 12,896.',
        P9
      ),
      makePg(
        matViiId,
        17,
        'Bentuk desimal dari 7/5 adalah ....',
        ['1,7', '1,6', '1,5', '1,4'],
        'D',
        '7/5 = 14/10 = 1,4.',
        P9
      ),
      makePg(
        matViiId,
        18,
        'Hasil dari 53 − 23 + (-33) adalah ....',
        ['-63', '3', '-3', '63'],
        'C',
        '53 − 23 − 33 = 30 − 33 = -3.',
        P9
      ),
      makePg(
        matViiId,
        19,
        'Jarak sebenarnya antara dua kota adalah 75 km, sedangkan jarak pada peta 5 cm. Skala peta tersebut adalah ....',
        ['1 : 1.500.000', '1 : 150.000', '1 : 30.000', '1 : 3.000'],
        'A',
        '75 km = 7.500.000 cm. Skala = 5 : 7.500.000 = 1 : 1.500.000.',
        P9
      ),
      makePg(
        matViiId,
        20,
        'Penskoran kompetisi matematika, jawaban benar tiap nomor diberi skor 3, salah diberi skor -1, dan jika tidak dijawab skornya 0. Jajang mengerjakan 35 soal dari 40 soal yang disediakan. Sebanyak 30 soal dijawab dengan benar. Skor yang diperoleh Jajang adalah ....',
        ['85', '90', '75', '80'],
        'A',
        'Benar = 30 (×3 = 90), salah = 35 − 30 = 5 (× -1 = -5), tidak dijawab = 5 (×0 = 0). Total skor = 90 − 5 = 85.',
        P9
      ),
      makePg(
        matViiId,
        21,
        'Untuk membuat 60 pasang pakaian, seorang penjahit memerlukan waktu 18 hari. Jika penjahit tersebut bekerja selama 24 hari, banyak pakaian yang dibuat adalah ....',
        ['75', '40', '80', '90'],
        'C',
        'Perbandingan senilai: (24 / 18) × 60 = (4 / 3) × 60 = 80 pasang pakaian.',
        P9
      ),
      makePg(
        matViiId,
        22,
        'Sebuah perusahaan mebel mempunyai 376 karyawan. Karyawan wanita di perusahaan itu ada 213 orang. Ternyata ada 12 karyawan pria lanjut usia yang telah dipensiunkan. Banyak karyawan pria di perusahaan itu sekarang adalah ....',
        ['151 orang', '175 orang', '155 orang', '170 orang'],
        'A',
        'Karyawan pria awal = 376 − 213 = 163 orang. Setelah 12 pensiun: 163 − 12 = 151 orang.',
        P9
      ),
      makePg(
        matViiId,
        23,
        '2/3 .... 5/7\nTanda yang tepat untuk mengisi titik-titik di atas adalah ....',
        ['>', '<', '≥', '≤'],
        'B',
        'Samakan penyebut: 2/3 = 14/21 dan 5/7 = 15/21. Karena 14/21 < 15/21, tandanya adalah <.',
        P9
      ),
      makePg(
        matViiId,
        24,
        '23,51 + 8,76 − 3,44 = ....',
        ['83,28', '28,38', '23,38', '28,83'],
        'D',
        '23,51 + 8,76 = 32,27. Lalu 32,27 − 3,44 = 28,83.',
        P9
      ),
      makePg(
        matViiId,
        25,
        'Bilangan terkecil dari bilangan di bawah ini adalah ....',
        ['0', '-23', '-19', '-10'],
        'B',
        'Di antara 0, -23, -19, dan -10, bilangan yang letaknya paling kiri di garis bilangan adalah -23.',
        P9
      ),
      makePg(
        matViiId,
        26,
        'Hasil dari 65 × (-4) adalah ....',
        ['-270', '-260', '-120', '-240'],
        'B',
        'Bilangan positif dikali negatif menghasilkan negatif: -(65 × 4) = -260.',
        P9
      ),
      makePg(
        matViiId,
        27,
        'Persediaan makanan ternak 50 sapi cukup untuk 18 hari. Jika sapi bertambah 10 ekor, makanan itu hanya cukup untuk ....',
        ['13 hari', '15 hari', '14 hari', '16 hari'],
        'B',
        'Perbandingan berbalik nilai: jumlah sapi menjadi 60 ekor. Lama cukup = (50 × 18) ÷ 60 = 900 ÷ 60 = 15 hari.',
        P9
      ),
      makePg(
        matViiId,
        28,
        'Bentuk paling sederhana dari 25 cm : 1 m adalah ....',
        ['1 : 4', '2 : 3', '4 : 7', '5 : 6'],
        'A',
        '1 m = 100 cm. Perbandingan 25 cm : 100 cm disederhanakan menjadi 1 : 4.',
        P9
      ),
      makePg(
        matViiId,
        29,
        'Petani buah memetik 315 buah melon. Sebanyak 36 buah dibagikan ke tetangga dekatnya. Ia memetik lagi 64 buah melon. Kemudian, datang 24 pembeli yang masing-masing membeli 6 buah. Banyak buah melon yang tersisa adalah ....',
        ['199', '209', '219', '189'],
        'A',
        'Sisa melon = 315 − 36 + 64 − (24 × 6) = 343 − 144 = 199 buah.',
        P9
      ),
      makePg(
        matViiId,
        30,
        'Hasil dari 27 × 3² adalah ....',
        ['241', '242', '243', '244'],
        'C',
        '27 × 3² = 27 × 9 = 243.',
        P9
      ),
    ],

    // 4. PAS Ilmu Pengetahuan Sosial (IPS) Kelas IX (40 Soal)
    [ipsIxId]: [
      makePg(
        ipsIxId,
        1,
        'Lembaga Keuangan Bukan Bank (LKBB) berbeda dengan Bank karena ....',
        [
          'Tidak boleh menghimpun dana berupa tabungan',
          'Berfungsi sebagai Bank sentral bagi negara',
          'Dapat mencetak dan menyebarkan uang kartal',
          'Hanya melayani masyarakat kalangan atas saja',
        ],
        'A',
        'Berbeda dari bank umum, LKBB (seperti asuransi, pegadaian, dana pensiun) tidak diperbolehkan menghimpun dana langsung dalam bentuk tabungan, giro, atau deposito.',
        P
      ),
      makePg(
        ipsIxId,
        2,
        'Berikut yang termasuk kekurangan uang logam adalah ....',
        [
          'Mudah rusak dan tidak tahan terhadap air',
          'Sangat ringan sehingga mudah terbawa angin',
          'Mudah dipalsukan karena bahan yang sederhana',
          'Nilainya kecil dan berat jika jumlahnya banyak',
        ],
        'D',
        'Uang logam umumnya memiliki nominal pecahan kecil dan terasa berat dibawa dalam jumlah banyak.',
        P
      ),
      makePg(
        ipsIxId,
        3,
        'Konsep masyarakat modern yang struktur sosialnya dibentuk oleh jaringan teknologi informasi dan komunikasi disebut ....',
        [
          'masyarakat industri',
          'Masyarakat informasi',
          'Masyarakat jaringan',
          'Masyarakat global',
        ],
        'C',
        'Masyarakat jaringan (network society) adalah masyarakat modern yang struktur sosial dan interaksinya terbentuk lewat jaringan TIK.',
        P
      ),
      makePg(
        ipsIxId,
        4,
        'Berikut yang merupakan contoh dari komunikasi virtual adalah ....',
        [
          'Kelompok arisan di lingkungan RT',
          'Perkumpulan penggemar K-POP di media sosial',
          'Organisasi karang taruna desa',
          'Koperasi karyawan di suatu desa',
        ],
        'B',
        'Interaksi komunitas di media sosial merupakan komunikasi virtual karena berlangsung melalui ruang digital/internet.',
        P
      ),
      makePg(
        ipsIxId,
        5,
        'Kemajuan teknologi telah mengubah sistem barter menjadi perdagangan modern, salah satu dampak utamanya yaitu ....',
        [
          'Interaksi menjadi lambat dan rumit',
          'Jangkauan pasar menjadi semakin sempit',
          'Proses transaksi menjadi cepat dan mudah',
          'Interaksi sosial langsung semakin meningkat',
        ],
        'C',
        'Perdagangan modern berbasis teknologi menjadikan proses transaksi berlangsung cepat, praktis, dan efisien.',
        P
      ),
      makePg(
        ipsIxId,
        6,
        'Pada era awal digitalisasi (1990-an), ciri utama perdagangan elektronik adalah ....',
        [
          'Penggunaan AI untuk rekomendasi produk',
          'Kemunculan marketplace seperti Tokopedia',
          'Sistem pembayaran elektronik yang masih terbatas',
          'Pengiriman sameday yang sudah umum',
        ],
        'C',
        'Pada dekade 1990-an, sistem pembayaran elektronik belum berkembang luas seperti sekarang sehingga opsinya masih terbatas.',
        P
      ),
      makePg(
        ipsIxId,
        7,
        'Marketplace memanfaatkan Big Data dan AI untuk berbagai keperluan, kecuali ....',
        [
          'Memberikan rekomendasi produk yang personal',
          'Memprediksi tren pasar yang akan datang',
          'Mengelola logistik dan persediaan barang',
          'Menghilangkan semua interaksi dengan pelanggan',
        ],
        'D',
        'Big Data dan AI justru digunakan untuk meningkatkan layanan serta personalisasi interaksi pelanggan, bukan menghilangkannya.',
        P
      ),
      makePg(
        ipsIxId,
        8,
        'Teknologi logistik yang terintegrasi memberikan manfaat utama yaitu ....',
        [
          'Memperlambat proses distribusi pasar',
          'Mempercepat dan mempermudah distribusi barang',
          'Meningkatkan biaya pengiriman secara signifikan',
          'Mengurangi akurasi pelacakan paket',
        ],
        'B',
        'Integrasi sistem logistik mempercepat pengiriman, memudahkan pelacakan, dan mengefisienkan distribusi barang.',
        P
      ),
      makePg(
        ipsIxId,
        9,
        'Membayar gorengan dengan uang kertas termasuk contoh transaksi ....',
        [
          'Barang secara kredit',
          'Tunai dengan uang fisik',
          'Non-tunai dengan scan QR',
          'Jasa secara langsung',
        ],
        'B',
        'Pembayaran langsung memakai uang kertas merupakan transaksi tunai dengan uang kartal fisik.',
        P
      ),
      makePg(
        ipsIxId,
        10,
        'Dampak positif literasi finansial terhadap kesehatan mental adalah ....',
        [
          'Meningkatkan popularitas di media sosial',
          'Mengurangi stres akibat masalah keuangan',
          'Menambah beban pikiran tentang masa depan',
          'Memperbanyak waktu untuk bersantai',
        ],
        'B',
        'Pengelolaan keuangan yang baik melalui literasi finansial membantu menekan kecemasan dan stres akibat masalah keuangan.',
        P
      ),
      makePg(
        ipsIxId,
        11,
        'Uang kertas yang tidak memiliki jaminan emas, melainkan nilainya ditentukan oleh kepercayaan masyarakat terhadap pemerintah dan bank sentral yang mengeluarkannya disebut ....',
        ['Uang giral', 'Uang fiat', 'Uang elektronik', 'QRIS'],
        'B',
        'Uang fiat memperoleh nilai tukarnya dari ketetapan hukum pemerintah dan kepercayaan masyarakat, bukan cadangan emas fisik.',
        P
      ),
      makePg(
        ipsIxId,
        12,
        'Cek dan bilyet giro merupakan contoh dari ....',
        ['Uang giral', 'Uang kartal', 'Uang fiat', 'Uang elektronik'],
        'A',
        'Cek dan bilyet giro termasuk instrumen uang giral yang diterbitkan melalui rekening bank umum.',
        P
      ),
      makePg(
        ipsIxId,
        13,
        'Harga buku Rp30.000 sedangkan harga sepatu Rp60.000. Hal ini menunjukkan bahwa uang berfungsi sebagai ....',
        [
          'Satuan hitung',
          'Alat tukar',
          'Uang sebagai alat pembayaran yang sah',
          'Uang sebagai standar pembayaran yang ditangguhkan',
        ],
        'A',
        'Penentuan nominal harga barang menunjukkan fungsi uang sebagai satuan hitung (unit of account).',
        P
      ),
      makePg(
        ipsIxId,
        14,
        'Bank yang ada di Indonesia yang memiliki fungsi utama sebagai pengatur dan pengawas sistem keuangan nasional adalah ....',
        ['Bank Indonesia', 'Bank Umum', 'LKBB', 'OJK'],
        'A',
        'Bank Indonesia sebagai bank sentral mengatur kebijakan moneter, sistem pembayaran, dan stabilitas keuangan nasional.',
        P
      ),
      makePg(
        ipsIxId,
        15,
        'Kartu kredit, QRIS, dan payment gateway merupakan contoh alat pembayaran ....',
        ['Elektronik', 'Uang kartal', 'Uang giral', 'Uang fiat'],
        'A',
        'Ketiganya memproses pembayaran secara digital menggunakan jaringan elektronik.',
        P
      ),
      makePg(
        ipsIxId,
        16,
        'Mengelola pengeluaran atau spending adalah salah satu kemampuan paling penting dalam literasi ....',
        ['Perbankan', 'Finansial', 'Akademik', 'Akuntansi'],
        'B',
        'Literasi finansial mencakup keterampilan mengatur pemasukan, pengeluaran (spending), tabungan, dan investasi.',
        P
      ),
      makePg(
        ipsIxId,
        17,
        'Fungsi utama Bank secara umum adalah ....',
        [
          'Mencetak dan mengedarkan uang kartal',
          'Menetapkan kebijakan moneter negara',
          'Menghimpun dan mengeluarkan dana masyarakat',
          'Memberikan jasa asuransi dan pembiayaan',
        ],
        'C',
        'Sesuai UU Perbankan, fungsi pokok bank adalah menghimpun dana dari masyarakat dan menyalurkannya kembali kepada masyarakat.',
        P
      ),
      makePg(
        ipsIxId,
        18,
        'Fenomena di mana suatu konten menyebar dengan sangat cepat di internet disebut ....',
        ['Fenomena sosial', 'Fenomena digital', 'Fenomena jaringan', 'Fenomena viral'],
        'D',
        'Penyebaran konten secara masif dan cepat di media digital dikenal dengan istilah fenomena viral.',
        P
      ),
      makePg(
        ipsIxId,
        19,
        'Kemampuan individu untuk memengaruhi opini publik melalui jejaring digital mencerminkan peran ....',
        ['Tokoh masyarakat', 'Elite politik', 'Influencer digital', 'Produser konten'],
        'C',
        'Influencer digital adalah figur di media sosial yang mampu memengaruhi pandangan maupun keputusan audiensnya.',
        P
      ),
      makePg(
        ipsIxId,
        20,
        'Seorang siswa membayar jasa uang les privat menggunakan aplikasi dompet digital. Transaksi ini termasuk jenis ....',
        [
          'Transaksi tunai karena melibatkan pembayaran langsung',
          'Transaksi non tunai karena menggunakan perantara digital',
          'Transaksi barang karena membeli benda fisik tertentu',
          'Transaksi berbagi karena untuk kepentingan menambah ilmu',
        ],
        'B',
        'Penggunaan dompet digital tanpa uang kertas fisik termasuk transaksi non-tunai.',
        P
      ),
      makePg(
        ipsIxId,
        21,
        'Modus penipuan yang mengirim SMS palsu untuk mencuri data akun Bank disebut ....',
        ['Skema ponzi', 'Penipuan online', 'Pinjol ilegal', 'Phishing'],
        'D',
        'Phishing adalah upaya penipuan dengan menyamar sebagai lembaga resmi lewat pesan/tautan palsu guna mencuri data sensitif.',
        P
      ),
      makePg(
        ipsIxId,
        22,
        'Seorang pelajar yang menyisihkan uang jajan untuk membeli tas termasuk praktik ....',
        [
          'Membuat praktik berbagi',
          'Menghindari transaksi tunai',
          'Belajar membuat perencanaan',
          'Mempersiapkan dana darurat',
        ],
        'C',
        'Menabung sebagian uang jajan untuk tujuan pembelian tertentu merupakan latihan perencanaan keuangan.',
        P
      ),
      makePg(
        ipsIxId,
        23,
        'Berikut merupakan jenis pembayaran digital, kecuali ....',
        [
          'Internet banking dan mobile banking',
          'Dompet digital',
          'Cash payment',
          'Contactless payment (NFC)',
        ],
        'C',
        'Cash payment adalah pembayaran tunai menggunakan uang fisik, bukan metode pembayaran digital.',
        P
      ),
      makePg(
        ipsIxId,
        24,
        'Berikut yang termasuk kelebihan uang logam adalah ....',
        [
          'Sangat praktis untuk transaksi bernilai besar',
          'Memiliki nilai intrinsik yang sangat tinggi',
          'Tahan lama dan tidak mudah rusak',
          'Ringan dan mudah dibawa dalam jumlah banyak',
        ],
        'C',
        'Bahan logam memiliki daya tahan tinggi sehingga uang logam awet dan tidak mudah sobek atau rusak.',
        P
      ),
      makePg(
        ipsIxId,
        25,
        'OVO, GoPay, dan DANA merupakan alat pembayaran modern berupa ....',
        ['E-Wallet', 'Internet Banking', 'Mobile Banking', 'Cash Payment'],
        'A',
        'OVO, GoPay, dan DANA merupakan aplikasi dompet digital (E-Wallet).',
        P
      ),
      makePg(
        ipsIxId,
        26,
        'Penemuan aplikasi dompet digital telah mengurangi kebiasaan transaksi masyarakat dari tunai ke non tunai. Faktor pendorong utama perubahan sosial ini adalah ....',
        [
          'Kemunculan konflik sosial antarkelompok masyarakat',
          'Penemuan baru di bidang teknologi informatika',
          'Pergeseran nilai tradisional tentang gotong royong',
          'Perubahan sistem politik dari kepemimpinan nasional',
        ],
        'B',
        'Inovasi teknologi informatika di bidang keuangan (fintech) mendorong peralihan kebiasaan transaksi masyarakat.',
        P
      ),
      makePg(
        ipsIxId,
        27,
        'Perkembangan sistem online ride-hailing mengubah sistem transportasi dan membuka lapangan kerja baru, tetapi sekaligus bersaing dengan angkutan tradisional. Fenomena ini menunjukkan perubahan sosial yaitu ....',
        [
          'Selalu membawa dampak positif bagi semua orang',
          'Hanya terjadi pada masyarakat berkembang',
          'Berlangsung sangat lambat dan tidak terasa',
          'Dapat menghasilkan dampak yang bersifat ganda',
        ],
        'D',
        'Perubahan sosial kerap berdampak ganda: membawa peluang kemudahan baru sekaligus menimbulkan tantangan persaingan.',
        P
      ),
      makePg(
        ipsIxId,
        28,
        'Perhatikan pernyataan berikut!\n1. Berorientasi pada masa depan dan dalam jangka panjang\n2. Sistem hukumnya bersifat tertulis, rasional, dan tegas\n3. Pembagian kerja bersifat umum dan tidak terspesialisasi\n4. Lebih mengandalkan hukum adat yang tidak tertulis.\n\nPernyataan yang benar tentang masyarakat modern ditunjukkan nomor ....',
        ['1 dan 2', '2 dan 2', '3 dan 4', '1 dan 4'],
        'A',
        'Ciri masyarakat modern antara lain berorientasi masa depan (1) dan memiliki hukum tertulis yang rasional serta tegas (2).',
        P
      ),
      makePg(
        ipsIxId,
        29,
        'Globalisasi bukan hanya fenomena modern, tetapi juga sudah ada sejak zaman kuno. Jalur sutra menjadi salah satu jalur utama yang menghubungkan Asia, Timur Tengah hingga Eropa. Faktor utama yang menjadikan jalur sutra mungkin berkembang adalah ....',
        [
          'Kebutuhan militer untuk memperluas wilayah kekuasaan di Asia dan Eropa',
          'Keinginan bangsa-bangsa kuno untuk menaklukkan kerajaan-kerajaan lain demi kekuasaan',
          'Kebutuhan manusia untuk memperdagangkan barang bernilai ekonomi antar wilayah',
          'Usaha politik untuk menyatukan seluruh bangsa kuno dalam satu pemerintahan',
        ],
        'C',
        'Jalur Sutra berkembang pesat didorong kebutuhan pertukaran dan perdagangan komoditas ekonomi lintas wilayah.',
        P
      ),
      makePg(
        ipsIxId,
        30,
        'Pada abad pertengahan, perdagangan internasional berkembang pesat, salah satu bukti peran Afrika dalam jaringan globalisasi kuno adalah ....',
        [
          'Afrika mengekspor kain wol ke Eropa dan menerima sutra dari Asia',
          'Afrika menjual emas, garam dan budak ke Timur Tengah serta ke Mediterania',
          'Afrika mendominasi produksi rempah-rempah yang dikirim ke seluruh Asia',
          'Afrika menjadi pusat perdagangan porselen yang berasal dari Tiongkok',
        ],
        'B',
        'Dalam jaringan perdagangan Trans-Sahara dan lintas benua, Afrika berperan memasok emas, garam, serta komoditas ke Timur Tengah dan Mediterania.',
        P
      ),
      makePg(
        ipsIxId,
        31,
        'Ciri masyarakat modern yang memiliki sistem "Hukum yang rasional dan tegas" paling tepat ditunjukkan oleh pernyataan ....',
        [
          'Aturan-aturan bersifat tertulis dan dapat ditegakkan secara adil',
          'Pembagian kerja semakin spesifik sesuai dengan bidang keahlian',
          'Masyarakat lebih berfokus pada perencanaan jangka panjang',
          'Terjadi konflik dan pertentangan dalam perubahan sosial',
        ],
        'A',
        'Sistem hukum modern bersandar pada peraturan tertulis yang pasti, rasional, dan ditegakkan secara adil.',
        P
      ),
      makePg(
        ipsIxId,
        32,
        'Perubahan sosial yang berlangsung perlahan dan bertahap dalam jangka waktu panjang disebut ....',
        ['Revolusi sosial', 'Evolusi sosial', 'Perubahan sosial', 'Kearifan sosial'],
        'B',
        'Evolusi sosial merupakan perubahan yang terjadi secara lambat dalam rentang waktu panjang tanpa gejolak mendadak.',
        P
      ),
      makePg(
        ipsIxId,
        33,
        'Pergeseran dalam pola interaksi, struktur, nilai atau lembaga masyarakat disebut ....',
        ['Kearifan lokal', 'Modernisasi', 'Perubahan sosial', 'Globalisasi'],
        'C',
        'Perubahan pada struktur, nilai, lembaga, dan pola hubungan antarwarga merupakan definisi perubahan sosial.',
        P
      ),
      makePg(
        ipsIxId,
        34,
        'Transformasi masyarakat yang dilakukan dengan tujuan dan perencanaan tertentu disebut ....',
        [
          'Perubahan sosial direncanakan',
          'Perubahan sosial tidak direncanakan',
          'Perubahan sosial progresif',
          'Perubahan sosial regresif',
        ],
        'A',
        'Perubahan yang dirancang dan diarahkan sebelumnya oleh agen perubahan disebut perubahan sosial direncanakan.',
        P
      ),
      makePg(
        ipsIxId,
        35,
        'Nilai dan pengetahuan masyarakat yang diwariskan secara turun-temurun sebagai pedoman hidup disebut ....',
        ['Kearifan lokal', 'Modernisasi', 'Perubahan sosial', 'Globalisasi'],
        'A',
        'Kearifan lokal berisi nilai, pengetahuan, dan kebijaksanaan masyarakat setempat yang diwariskan antar generasi.',
        P
      ),
      makePg(
        ipsIxId,
        36,
        'Aturan dan kebiasaan tradisional yang berlaku dalam suatu masyarakat disebut ....',
        ['Kearifan lokal', 'Adat istiadat', 'Akulturasi', 'Asimilasi'],
        'B',
        'Adat istiadat adalah tata kelakuan dan kebiasaan turun-temurun yang diakui serta dipatuhi anggota masyarakat.',
        P
      ),
      makePg(
        ipsIxId,
        37,
        'Perhatikan pernyataan berikut!\n1. Berubah dari industri manufaktur ke industri kerajinan manual\n2. Produksi massal dengan teknologi otomatisasi mulai diterapkan\n3. Industri tradisional mulai digantikan oleh industri modern\n4. Semua sektor usaha kembali ke model usaha keluarga\n\nPernyataan yang benar tentang modernisasi ditunjukkan nomor ....',
        ['1 dan 2', '2 dan 3', '3 dan 4', '1 dan 4'],
        'B',
        'Modernisasi ekonomi ditandai penerapan teknologi otomatisasi produksi massal (2) dan pergeseran industri tradisional ke industri modern (3).',
        P
      ),
      makePg(
        ipsIxId,
        38,
        'Salah satu faktor ekonomi yang mempercepat globalisasi adalah liberalisasi perdagangan. Dampak dari kebijakan ini adalah ....',
        [
          'Makin ketatnya hambatan impor untuk melindungi produk dalam negeri',
          'Makin bebasnya aliran barang, jasa, modal dan tenaga kerja antar negara',
          'Makin terbatasnya pasar global karena proteksi negara-negara maju',
          'Makin sulitnya perusahaan multinasional beroperasi di negara berkembang',
        ],
        'B',
        'Liberalisasi perdagangan mengurangi tarif dan hambatan sehingga aliran barang, jasa, modal, serta tenaga kerja lintas negara semakin bebas.',
        P
      ),
      makePg(
        ipsIxId,
        39,
        'Sistem ladang berpindah (huma) yang diterapkan masyarakat adat, meski sering dipandang negatif, sebenarnya mengandung kearifan ekologis. Kearifan tersebut terletak pada ....',
        [
          'Menggunakan mesin modern untuk meningkatkan produktivitas',
          'Penyerahan kedaulatan pada lembaga adat yang ketat',
          'Perubahan struktur sosial masyarakat secara drastis dan cepat',
          'Pemberian waktu bagi tanah untuk memulihkan kesuburan alami',
        ],
        'D',
        'Masa bera (mengistirahatkan lahan) pada sistem huma tradisional memberi waktu bagi tanah dan vegetasi memulihkan kesuburannya secara alami.',
        P
      ),
      makePg(
        ipsIxId,
        40,
        'Konstruksi rumah panggung di Kalimantan dan Sumatera yang tahan banjir dan menjaga sirkulasi udara merupakan bentuk adaptasi budaya terhadap ....',
        [
          'Kondisi alam dan lingkungan setempat',
          'Tren arsitektur global yang modern',
          'Tekanan dari revolusi sosial industri',
          'Sistem hukum nasional yang baru',
        ],
        'A',
        'Arsitektur rumah panggung lahir sebagai respons cerdas masyarakat terhadap lingkungan rawa, sungai, dan iklim tropis setempat.',
        P
      ),
    ],

    // 5. PAS Seni Budaya Kelas VII (40 Soal)
    [sbkViiId]: [
      makePg(
        sbkViiId,
        1,
        'Unsur seni rupa yang merupakan gabungan titik-titik yang bersambung adalah ....',
        ['warna', 'garis', 'volume', 'bidang'],
        'B',
        'Garis terbentuk dari rangkaian atau deretan titik-titik yang saling bersambungan.',
        P
      ),
      makePg(
        sbkViiId,
        2,
        'Di bawah ini yang bukan termasuk dalam teknik pernapasan adalah ....',
        ['tenggorokan', 'dada', 'perut', 'diafragma'],
        'A',
        'Teknik pernapasan dalam bernyanyi meliputi pernapasan dada, perut, dan diafragma (bukan tenggorokan).',
        P
      ),
      makePg(
        sbkViiId,
        3,
        'Gerakan tarian yang menggunakan keindahan disebut gerak ....',
        ['estetik', 'maknawi', 'imitatiif', 'surgawi'],
        'A',
        'Gerak yang menonjolkan nilai keindahan semata tanpa mengandung maksud cerita khusus disebut gerak murni/estetik.',
        P
      ),
      makePg(
        sbkViiId,
        4,
        'Salah satu cara yang dilakukan untuk mengembangkan dan melestarikan tari di Indonesia adalah ....',
        [
          'mempelajari tarian yang ada di Indonesia',
          'mengapresiasi pertunjukan tari yang ada di sekitar kita',
          'turut mendukung program pemerintah/swasta dalam melestarikan seni tari',
          'semua jawaban benar',
        ],
        'D',
        'Mempelajari, mengapresiasi, dan mendukung program pelestarian tari daerah semuanya membantu melestarikan seni tari Indonesia.',
        P
      ),
      makePg(
        sbkViiId,
        5,
        'Warna yang dihasilkan dari penggabungan warna kuning dan merah dengan perbandingan 50 : 50 adalah warna ....',
        ['ungu', 'oranye', 'biru', 'hijau'],
        'B',
        'Campuran warna primer kuning dan merah dengan porsi seimbang menghasilkan warna sekunder oranye/jingga.',
        P
      ),
      makePg(
        sbkViiId,
        6,
        'Karya seni rupa yang memiliki ukuran panjang, lebar, dan hanya dapat dilihat dari depan merupakan hasil karya seni ....',
        ['trimatra', 'dwimatra', 'kriya', 'sketsa'],
        'B',
        'Karya seni rupa dua dimensi (dwimatra) hanya mempunyai ukuran panjang dan lebar sehingga dinikmati dari satu arah pandang.',
        P
      ),
      makePg(
        sbkViiId,
        7,
        'Ungkapan perasaan melalui melodi dan irama adalah ....',
        ['seni rupa', 'seni musik', 'seni tari', 'seni teater'],
        'B',
        'Seni musik mengekspresikan gagasan dan perasaan melalui bunyi, melodi, ritme/irama, serta harmoni.',
        P
      ),
      makePg(
        sbkViiId,
        8,
        'Gerak dalam tari yang memiliki makna disebut dengan gerak ....',
        ['simbolis', 'surgawi', 'tradisi', 'maknawi'],
        'D',
        'Gerak maknawi merupakan gerak tari yang telah distilasi dan mengandung arti atau pesan tertentu.',
        P
      ),
      makePg(
        sbkViiId,
        9,
        'Sikap badan yang dianjurkan ketika bernyanyi adalah ....',
        ['membungkuk', 'tegak lurus', 'tegak lurus rileks', 'miring'],
        'C',
        'Bernyanyi membutuhkan postur tegak namun tetap rileks agar rongga pernapasan terbuka leluasa.',
        P
      ),
      makePg(
        sbkViiId,
        10,
        'Tarian yang tumbuh dan berkembang di masyarakat setempat menurut letak geografis merupakan tari ....',
        ['adat', 'klasik', 'modern', 'tradisional'],
        'D',
        'Tari tradisional berkembang secara turun-temurun di suatu wilayah masyarakat setempat.',
        P
      ),
      makePg(
        sbkViiId,
        11,
        'Seni dapat digunakan sebagai sarana melepas kejenuhan atau mengurangi kesedihan. Pernyataan tersebut menunjukkan bahwa seni memiliki fungsi sebagai ....',
        ['religi', 'edukasi', 'kreasi', 'komunikasi'],
        'C',
        'Seni sebagai sarana menyegarkan jiwa, berekspresi, dan hiburan memenuhi fungsi kreasi/rekreasi.',
        P
      ),
      makePg(
        sbkViiId,
        12,
        'Lagu yang bertujuan membangkitkan semangat nasionalisme, patriotisme disebut ....',
        ['lagu daerah', 'lagu tradisional', 'lagu pop', 'lagu wajib'],
        'D',
        'Lagu wajib nasional diciptakan untuk menumbuhkan rasa cinta tanah air, persatuan, dan patriotisme.',
        P
      ),
      makePg(
        sbkViiId,
        13,
        'Lagu Padamu Negeri diciptakan oleh Kusbini untuk mengimbangi pemerintah militer Jepang yang sangat masif menanamkan pengaruhnya, termasuk propaganda melalui lagu. Hal tersebut menjadi gagasan terciptanya lagu ini dengan cara menyanyikan dengan kesan penjiwaan ....',
        [
          'pergolakan ketidakadilan',
          'perjuangan para pahlawan',
          'suasana pemandangan alam Indonesia',
          'membangkitkan rasa cinta tanah air',
        ],
        'D',
        'Lagu Padamu Negeri dibawakan dengan khidmat untuk membangkitkan pengabdian dan rasa cinta tanah air.',
        P
      ),
      makePg(
        sbkViiId,
        14,
        'Keserasian dalam pengaturan objek gambar sehingga benda-benda yang diatur satu sama lain memiliki kesan ruang, kedalaman dan antar objek gambar saling mendukung merupakan definisi dari ....',
        ['proporsi', 'kesatuan', 'komposisi', 'subjek'],
        'B',
        'Kesatuan (unity) menciptakan keserasian hubungan antarobjek gambar agar saling mendukung dalam ruang gambar.',
        P
      ),
      makePg(
        sbkViiId,
        15,
        'Ungkapan perasaan melalui gerakan yang berirama adalah ....',
        ['seni musik', 'seni tari', 'seni rupa', 'seni lukis'],
        'B',
        'Seni tari mengekspresikan jiwa dan perasaan manusia lewat gerak tubuh yang ritmis dan indah.',
        P
      ),
      makePg(
        sbkViiId,
        16,
        'Dalam bernyanyi, cara pengucapan kata demi kata yang baik dan jelas disebut ....',
        ['intonasi', 'artikulasi', 'phrasering', 'improvisasi'],
        'B',
        'Artikulasi adalah kejelasan pengucapan huruf dan suku kata lirik lagu saat bernyanyi.',
        P
      ),
      makePg(
        sbkViiId,
        17,
        'Benda atau model yang menjadi objek gambar diletakkan pada posisi seimbang antara sebelah kiri dan sebelah kanannya dan memiliki keseimbangan merupakan komposisi ....',
        ['simetris', 'asimetri', 'sentral', 'konstruktif'],
        'A',
        'Komposisi simetris menempatkan objek pada bagian kiri dan kanan dengan ukuran serta tata letak yang sepadan.',
        P
      ),
      makePg(
        sbkViiId,
        18,
        'Unsur-unsur tari terdiri dari ....',
        [
          'ruang, tenaga, waktu',
          'irama, ruang, waktu',
          'gerak, ekspresi, waktu',
          'ruang, waktu, iringan',
        ],
        'A',
        'Tiga unsur pokok dalam seni tari adalah ruang, tenaga, dan waktu.',
        P
      ),
      makePg(
        sbkViiId,
        19,
        'Menggunakan pensil gambar dengan memberi titik-titik dalam menentukan gelap terang disebut ....',
        ['pointilis', 'aquarel', 'blok', 'arsir'],
        'A',
        'Teknik pointilis membentuk bayangan gelap terang melalui kerapatan titik-titik.',
        P
      ),
      makePg(
        sbkViiId,
        20,
        'Unsur keutamaan dalam bernyanyi adalah intonasi. Pengertian intonasi adalah kemampuan vokal untuk mencapai .... nada secara tepat.',
        ['tinggi rendah', 'panjang lebar', 'besar kecil', 'tebal tipis'],
        'A',
        'Intonasi berkaitan dengan ketepatan bidikan tinggi rendahnya suatu nada (pitch) saat bernyanyi.',
        P
      ),
      makePg(
        sbkViiId,
        21,
        'Sebuah karya seni yang memiliki unsur panjang, lebar, dan tinggi yaitu ....',
        ['dwimatra', 'trimatra', 'sketsa', 'kriya'],
        'B',
        'Karya seni rupa tiga dimensi (trimatra) memiliki ukuran panjang, lebar, serta tinggi/volume.',
        P
      ),
      makePg(
        sbkViiId,
        22,
        'Menyanyikan suatu lagu secara perseorangan atau sendiri disebut dengan bernyanyi ....',
        ['duet', 'trio', 'Solo', 'quartet'],
        'C',
        'Penyajian vokal yang dibawakan oleh satu orang penyanyi disebut menyanyi solo.',
        P
      ),
      makePg(
        sbkViiId,
        23,
        'Salah satu unsur utama dalam bernyanyi yaitu ....',
        ['pernapasan', 'penglihatan', 'pendengaran', 'ekspresi'],
        'A',
        'Pernapasan merupakan teknik dasar paling utama yang menopang kualitas suara dalam bernyanyi.',
        P
      ),
      makePg(
        sbkViiId,
        24,
        'Kostum dan properti adalah alat penunjang konsep sebuah tarian, jadi harus disesuaikan dengan konsep yang diambil. Properti yang biasa dipakai oleh tari topeng adalah ....',
        ['caping', 'kacamata', 'topeng', 'jarik'],
        'C',
        'Sesuai namanya, properti utama yang menjadi ciri khas tari topeng adalah topeng.',
        P
      ),
      makePg(
        sbkViiId,
        25,
        'Pola yang sering kita temukan pada alam sekitar merupakan pengertian dari ....',
        ['bentuk kreatif', 'bentuk aerodinamis', 'bentuk organis', 'bentuk geometris'],
        'C',
        'Bentuk organis (non-geometris) adalah bentuk tidak beraturan yang banyak dijumpai di alam seperti daun, awan, dan batu.',
        P
      ),
      makePg(
        sbkViiId,
        26,
        'Tari yang diperagakan oleh seorang penari, baik perempuan maupun laki-laki, disebut ....',
        ['tari berpasangan', 'tari massa', 'tari tunggal', 'tari berkelompok'],
        'C',
        'Tari tunggal dibawakan oleh satu orang penari secara mandiri.',
        P
      ),
      makePg(
        sbkViiId,
        27,
        'Ungkapan gagasan atau perasaan estetis dan bermakna yang diwujudkan melalui media titik, garis, bidang, bentuk, warna, tekstur, dan gelap terang yang ditata dengan prinsip-prinsip tertentu merupakan pengertian dari ....',
        ['seni musik', 'seni kerajinan', 'seni rupa', 'seni kriya'],
        'C',
        'Seni rupa mewujudkan ekspresi estetis melalui unsur visual titik, garis, bidang, bentuk, warna, tekstur, dan gelap terang.',
        P
      ),
      makePg(
        sbkViiId,
        28,
        'Pada saat bernyanyi yang benar akan terjadi lapisan otot yang memisahkan rongga tempat jantung dan paru-paru berada bersama dengan organ dalam tubuh. Teknik pernapasan yang dimaksud adalah ....',
        ['perut', 'dada', 'bahu', 'diafragma'],
        'D',
        'Diafragma adalah sekat otot yang memisahkan rongga dada dan rongga perut; teknik pernapasan diafragma merupakan teknik terbaik dalam bernyanyi.',
        P
      ),
      makePg(
        sbkViiId,
        29,
        'Yang dimaksud dengan elemen tari adalah ....',
        ['gerak tari', 'fungsi tari', 'unsur tari', 'pengertian tari'],
        'C',
        'Elemen tari sama dengan unsur pembentuk tari, yakni ruang, tenaga, dan waktu.',
        P
      ),
      makePg(
        sbkViiId,
        30,
        'Sifat dan keadaan suatu permukaan bidang atau permukaan benda pada suatu karya seni rupa merupakan definisi dari ....',
        ['lebar', 'ruang', 'warna', 'tekstur'],
        'D',
        'Tekstur menunjukkan nilai raba atau kondisi permukaan benda (halus, kasar, licin) dalam karya seni rupa.',
        P
      ),
      makePg(
        sbkViiId,
        31,
        'Berikut ini yang merupakan ciri-ciri bernyanyi solo adalah ....',
        ['memecah suara', 'melakukan harmonisasi', 'bernyanyi seorang diri', 'grup'],
        'C',
        'Ciri utama vokal solo adalah lagu dibawakan oleh satu orang penyanyi seorang diri.',
        P
      ),
      makePg(
        sbkViiId,
        32,
        'Keluar masuknya udara melalui paru-paru merupakan pengertian teknik ....',
        ['pernapasan', 'intonasi', 'artikulasi', 'resonansi'],
        'A',
        'Teknik pernapasan mengatur pengambilan, penyimpanan, dan pengeluaran udara dari paru-paru saat bernyanyi.',
        P
      ),
      makePg(
        sbkViiId,
        33,
        'Iringan musik dalam penyusunan kreasi tari perlu memperhatikan kesesuaian dengan ....',
        ['tata rias', 'tema', 'judul', 'gerak'],
        'D',
        'Iringan musik harus selaras dengan tempo, irama, dan dinamika gerak tari.',
        P
      ),
      makePg(
        sbkViiId,
        34,
        'Artikulasi sangat erat kaitannya dengan bahasa yang biasanya dalam musik digunakan sebagai lirik. Dengan kata lain, artikulasi merupakan cara .... dengan baik dan benar.',
        ['berpikir', 'berdiri', 'pengucapan', 'mengeluarkan nafas'],
        'C',
        'Artikulasi berkaitan dengan teknik pengucapan kata demi kata agar lirik terdengar jelas.',
        P
      ),
      makePg(
        sbkViiId,
        35,
        'Warna yang dihasilkan dari campuran merah dan biru dengan rasio 50 : 50 adalah warna ....',
        ['ungu', 'hijau', 'cokelat', 'abu-abu'],
        'A',
        'Perpaduan seimbang warna merah dan biru menghasilkan warna ungu.',
        P
      ),
      makePg(
        sbkViiId,
        36,
        'Warna yang dihasilkan dari penggabungan warna kuning dan biru dengan perbandingan 50 : 50 adalah warna ....',
        ['cokelat', 'hijau', 'putih', 'perak'],
        'B',
        'Campuran warna kuning dan biru dengan perbandingan sama menghasilkan warna hijau.',
        P
      ),
      makePg(
        sbkViiId,
        37,
        'Tanda yang menunjukkan cepat atau lambatnya lagu (kecepatan lagu) merupakan pengertian dari ....',
        ['ritme', 'dinamika', 'tempo', 'birama'],
        'C',
        'Tempo adalah ukuran atau tanda yang menyatakan cepat lambatnya sebuah lagu dimainkan atau dinyanyikan.',
        P
      ),
      makePg(
        sbkViiId,
        38,
        'Teknik latihan kelenturan suara atau fleksibilitas, dengan cara menyanyikan nada-nada dengan teknik staccato dan legato. Staccato merupakan teknik bernyanyi dengan ....',
        [
          'cara menyanyi dengan menyambung',
          'cara menyanyi dengan patah-patah',
          'cara menyanyi dengan tersedu-sedu',
          'cara menyanyi dengan membungkuk',
        ],
        'B',
        'Staccato berarti menyanyikan nada-nada secara terputus atau patah-patah, sedangkan legato secara tersambung.',
        P
      ),
      makePg(
        sbkViiId,
        39,
        'Jika objek sisi kanan lapisan gambar tidak identik atau tidak mirip dengan objek sisi kiri area gambar tetapi seimbang, merupakan komposisi ....',
        ['simetris', 'sentral', 'asimetris', 'konstruktif'],
        'C',
        'Komposisi asimetris menata objek yang tidak sama bentuk/ukurannya antara kiri dan kanan namun tetap seimbang secara visual.',
        P
      ),
      makePg(
        sbkViiId,
        40,
        'Cara kita menyusun dan mengatur objek gambar yang digunakan sebagai model gambar sehingga hasil gambar tampak menarik dan indah merupakan definisi dari ....',
        ['komposisi', 'ruang', 'proporsi', 'keseimbangan'],
        'A',
        'Komposisi adalah tata susun atau pengaturan objek gambar dalam bidang gambar agar tampak harmonis dan menarik.',
        P
      ),
    ],

    // 6. PAS Pendidikan Agama Kristen Protestan Kelas VIII (40 Soal)
    [pakViiiId]: [
      makePg(
        pakViiiId,
        1,
        'Pesan utama dari perumpamaan talenta dalam Matius 25:14-30 adalah ....',
        [
          'Setiap orang harus memiliki kekayaan',
          'Manusia tidak perlu bekerja',
          'Setiap orang harus bertanggung jawab mengembangkan pemberian Tuhan',
          'Talenta hanya diberikan kepada orang kaya',
        ],
        'C',
        'Perumpamaan talenta menegaskan tanggung jawab setiap orang percaya untuk mengelola dan mengembangkan karunia dari Tuhan.',
        P
      ),
      makePg(
        pakViiiId,
        2,
        'Dalam kehidupan sehari-hari, menggunakan talenta untuk membantu teman merupakan bentuk ....',
        ['Kesombongan', 'Pelayanan kasih', 'Persaingan', 'Kemalasan'],
        'B',
        'Memakai kemampuan diri untuk menolong sesama merupakan wujud pelayanan kasih kepada orang lain.',
        P
      ),
      makePg(
        pakViiiId,
        3,
        'Talenta bukan hanya berupa kemampuan bernyanyi, tetapi juga ....',
        [
          'Kemampuan mengajar dan menolong',
          'Kemampuan menyombongkan diri',
          'Kemampuan mengejek teman',
          'Kemampuan berbohong',
        ],
        'A',
        'Talenta mencakup berbagai karunia positif seperti mengajar, menolong, dan berkarya untuk kebaikan.',
        P
      ),
      makePg(
        pakViiiId,
        4,
        'Ketika teman memiliki talenta yang lebih baik daripada kita, sikap yang tepat adalah ....',
        ['Iri hati', 'Membencinya', 'Menghargai dan mendukung', 'Menjauhinya'],
        'C',
        'Sikap Kristiani yang benar terhadap kelebihan teman adalah saling menghargai dan memberi dukungan.',
        P
      ),
      makePg(
        pakViiiId,
        5,
        'Orang yang tidak mau mengembangkan talentanya menunjukkan sikap ....',
        ['Rajin', 'Bertanggung jawab', 'Malas', 'Setia'],
        'C',
        'Hamba yang mengubur talentanya ditegur karena sikap malas dan tidak mau bertanggung jawab.',
        P
      ),
      makePg(
        pakViiiId,
        6,
        'Perumpamaan tentang talenta mengajarkan kita untuk setia dalam ....',
        [
          'Menggunakan pemberian Tuhan',
          'Mengumpulkan kekayaan saja',
          'Mencari pujian manusia',
          'Menghindari tanggung jawab',
        ],
        'A',
        'Kesetiaan diukur dari kesungguhan kita memakai dan mengembangkan pemberian Tuhan.',
        P
      ),
      makePg(
        pakViiiId,
        7,
        'Hamba yang menerima dua talenta berhasil memperoleh ....',
        ['Satu talenta lagi', 'Dua talenta lagi', 'Lima talenta lagi', 'Tidak memperoleh apa-apa'],
        'B',
        'Dalam Matius 25:17, hamba yang diberi dua talenta berusaha hingga memperoleh laba dua talenta lagi.',
        P
      ),
      makePg(
        pakViiiId,
        8,
        'Setiap orang memiliki talenta yang ....',
        ['Selalu sama', 'Berbeda-beda', 'Tidak berguna', 'Tidak perlu dikembangkan'],
        'B',
        'Tuhan menganugerahkan talenta yang beragam dan berbeda-beda kepada setiap pribadi sesuai kesanggupannya.',
        P
      ),
      makePg(
        pakViiiId,
        9,
        'Dalam Matius 25:14-30, Yesus menceritakan perumpamaan tentang ....',
        ['Orang Samaria', 'Anak yang hilang', 'Talenta', 'Penabur'],
        'C',
        'Matius 25:14-30 berisi perumpamaan tentang talenta yang dipercayakan seorang tuan kepada hamba-hambanya.',
        P
      ),
      makePg(
        pakViiiId,
        10,
        'Yesus Kristus adalah teladan bagi orang Kristen dalam ....',
        ['Mencari kekayaan', 'Kehidupan sehari-hari', 'Mencari pujian', 'Mengejar kekuasaan'],
        'B',
        'Kristus menjadi panutan utama umat Kristen dalam bersikap, bertutur kata, dan melayani di kehidupan sehari-hari.',
        P
      ),
      makePg(
        pakViiiId,
        11,
        'Salah satu sifat Yesus yang patut kita teladani adalah ....',
        ['Kesombongan', 'Keserakahan', 'Kerendahan hati', 'Kebencian'],
        'C',
        'Yesus menunjukkan kerendahan hati melalui sikap lemah lembut dan kerelaan melayani sesama.',
        P
      ),
      makePg(
        pakViiiId,
        12,
        'Yesus mengajarkan kepada murid-murid-Nya untuk saling ....',
        ['Membenci', 'Mengasihi', 'Menjatuhkan', 'Memusuhi'],
        'B',
        'Perintah utama yang Yesus ajarkan kepada para murid adalah agar mereka saling mengasihi.',
        P
      ),
      makePg(
        pakViiiId,
        13,
        'Dalam Matius 5:9, Yesus menyebut berbahagia orang yang ....',
        ['Kaya', 'Berkuasa', 'Membawa damai', 'Terkenal'],
        'C',
        'Matius 5:9 berbunyi: "Berbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah."',
        P
      ),
      makePg(
        pakViiiId,
        14,
        'Salah satu contoh meneladani Yesus di lingkungan sekolah adalah ....',
        [
          'Mengejek teman',
          'Menolong teman yang kesulitan',
          'Menyontek saat ujian',
          'Bertengkar dengan teman',
        ],
        'B',
        'Membantu teman yang membutuhkan pertolongan merupakan cerminan kasih Yesus di lingkungan sekolah.',
        P
      ),
      makePg(
        pakViiiId,
        15,
        'Dalam Yohanes 13:14-15, Yesus memberikan teladan kepada murid-murid-Nya melalui tindakan ....',
        [
          'Mengajari berdoa',
          'Membasuh kaki murid-murid-Nya',
          'Mengumpulkan harta',
          'Membuat mukjizat',
        ],
        'B',
        'Yesus membasuh kaki para murid sebagai teladan kerendahan hati dan pelayanan tanpa memandang status.',
        P
      ),
      makePg(
        pakViiiId,
        16,
        'Yesus disebut sebagai gembala yang baik dalam ....',
        ['Yohanes 10:11', 'Kejadian 1:1', 'Mazmur 23:1', 'Matius 1:1'],
        'A',
        'Dalam Yohanes 10:11, Yesus menyatakan diri-Nya sebagai Gembala yang baik yang memberikan nyawa bagi domba-domba-Nya.',
        P
      ),
      makePg(
        pakViiiId,
        17,
        'Salah satu bukti kasih Yesus kepada manusia adalah ....',
        [
          'Mengusir iblis',
          'Memberikan pengajaran dan pertolongan',
          'Membasuh kaki murid-murid-Nya',
          'Membuat mukjizat',
        ],
        'B',
        'Selama pelayanan-Nya, Yesus senantiasa mengajarkan kebenaran dan memberi pertolongan kepada orang banyak.',
        P
      ),
      makePg(
        pakViiiId,
        18,
        'Tujuan utama meneladani Yesus dalam kehidupan adalah ....',
        [
          'Mendapatkan pujian manusia',
          'Menjadi terkenal',
          'Hidup sesuai dengan kehendak Tuhan',
          'Menjadi lebih hebat dari orang lain.',
        ],
        'C',
        'Meneladani Kristus bertujuan membentuk karakter agar hidup kita berkenan dan selaras dengan kehendak Tuhan.',
        P
      ),
      makePg(
        pakViiiId,
        19,
        'Roh Kudus adalah ....',
        ['Malaikat Tuhan', 'Roh Allah', 'Manusia', 'Nabi Tuhan'],
        'B',
        'Roh Kudus adalah Roh Allah sendiri yang menuntun, menghibur, dan menguatkan orang percaya.',
        P
      ),
      makePg(
        pakViiiId,
        20,
        'Roh Kudus merupakan pribadi ....',
        [
          'Ketiga dalam Allah Tritunggal',
          'Kedua dalam Allah Tritunggal',
          'Pertama dalam Allah Tritunggal',
          'Keempat dalam Allah Tritunggal',
        ],
        'A',
        'Dalam pengakuan iman Tritunggal (Bapa, Putra, Roh Kudus), Roh Kudus adalah pribadi ketiga.',
        P
      ),
      makePg(
        pakViiiId,
        21,
        'Peristiwa turunnya Roh Kudus atas para rasul terjadi pada hari ....',
        ['Natal', 'Paskah', 'Pentakosta', 'Jumat Agung'],
        'C',
        'Pencurahan Roh Kudus atas para rasul diperingati pada hari raya Pentakosta.',
        P
      ),
      makePg(
        pakViiiId,
        22,
        'Kisah turunnya Roh Kudus dicatat dalam kitab ....',
        ['Kejadian', 'Amsal', 'Kisah Para Rasul', 'Mazmur'],
        'C',
        'Peristiwa turunnya Roh Kudus pada hari Pentakosta tercatat dalam kitab Kisah Para Rasul pasal 2.',
        P
      ),
      makePg(
        pakViiiId,
        23,
        'Roh Kudus turun atas para murid Yesus dalam bentuk ....',
        ['Lidah-lidah seperti nyala api', 'Air hujan', 'Awan gelap', 'Cahaya matahari'],
        'A',
        'Dalam Kisah Para Rasul 2:3, tampaklah kepada mereka lidah-lidah seperti nyala api yang hinggap pada masing-masing murid.',
        P
      ),
      makePg(
        pakViiiId,
        24,
        'Jumlah murid Yesus yang berkumpul ketika Roh Kudus turun adalah ....',
        [
          '5 orang',
          '10 orang',
          '12 orang',
          '11 orang karena Yudas Iskariot sudah berkhianat',
        ],
        'B',
        'Sesuai kunci jawaban PAS Pendidikan Agama Kristen Kelas VIII, pilihan yang ditetapkan adalah B (10 orang).',
        P
      ),
      makePg(
        pakViiiId,
        25,
        'Dalam Yohanes 14:26, Yesus menjanjikan bahwa Roh Kudus akan ....',
        [
          'Menghukum semua manusia',
          'Mengajarkan dan mengingatkan firman Tuhan',
          'Menggantikan Allah Bapa',
          'Menghilangkan semua masalah',
        ],
        'B',
        'Yesus berjanji bahwa Roh Penghibur akan mengajarkan segala sesuatu dan mengingatkan murid pada ajaran-Nya.',
        P
      ),
      makePg(
        pakViiiId,
        26,
        'Salah satu buah Roh terdapat dalam Galatia 5:22-23, yaitu ....',
        ['Kesombongan', 'Kebencian', 'Kasih', 'Iri hati'],
        'C',
        'Buah Roh dalam Galatia 5:22-23 meliputi kasih, sukacita, damai sejahtera, kesabaran, kemurahan, kebaikan, kesetiaan, kelemahlembutan, dan penguasaan diri.',
        P
      ),
      makePg(
        pakViiiId,
        27,
        'Buah Roh yang berarti mampu mengendalikan diri adalah ....',
        ['Kesabaran', 'Kemurahan', 'Kesetiaan', 'Pengendalian diri'],
        'D',
        'Penguasaan atau pengendalian diri memampukan orang percaya menahan hawa nafsu dan bertindak bijaksana.',
        P
      ),
      makePg(
        pakViiiId,
        28,
        'Dalam Kisah Para Rasul 1:8 Roh Kudus memberi kuasa untuk ....',
        [
          'Menjadi saksi Kristus',
          'Menjadi saksi Kristus dalam melakukan segala perkara',
          'Menaklukkan kuasa kegelapan',
          'Menjadi pribadi yang dapat melakukan mukjizat',
        ],
        'A',
        'Kisah Para Rasul 1:8 menyatakan para murid akan menerima kuasa kalau Roh Kudus turun dan menjadi saksi Kristus.',
        P
      ),
      makePg(
        pakViiiId,
        29,
        'Orang yang membuka hati untuk dipimpin oleh Roh Kudus akan menghasilkan ....',
        [
          'Kehidupan yang benar bagi Kristus',
          'Kehidupan yang menjadi berkat',
          'Buah Roh',
          'Hidup orang percaya',
        ],
        'C',
        'Hidup yang dipimpin oleh Roh Kudus akan bertumbuh dan menghasilkan buah-buah Roh.',
        P
      ),
      makePg(
        pakViiiId,
        30,
        'Perumpamaan tentang talenta seorang tuan memberikan kepada masing-masing hamba talenta merupakan suatu bentuk ....',
        ['Tanggung jawab', 'Pemberian', 'Berkat', 'Kesetiaan'],
        'A',
        'Setiap talenta yang dipercayakan tuan kepada hambanya mengandung amanah dan tanggung jawab untuk dikelola.',
        P
      ),
      makePg(
        pakViiiId,
        31,
        'Dari kehidupan Yesus, kita bisa melihat bahwa kesederhanaan-Nya dapat memberikan kita sikap ....',
        [
          'Keterbukaan Allah dalam menerima manusia tanpa memandang dari segi kehidupan.',
          'Pemilihan Allah dalam memilih manusia',
          'Manusia dan pilihan-Nya',
          'Pengajaran iman supaya manusia tetap datang dan bertobat.',
        ],
        'A',
        'Kesederhanaan dan pergaulan Yesus memperlihatkan keterbukaan kasih Allah bagi semua orang tanpa membedakan status hidup.',
        P
      ),
      makePg(
        pakViiiId,
        32,
        'Salah satu sifat Yesus yang harus kita teladani adalah ....',
        ['Sombong', 'Pemarah', 'Rendah hati', 'Iri hati'],
        'C',
        'Kerendahan hati merupakan salah satu keteladanan utama Yesus Kristus.',
        P
      ),
      makePg(
        pakViiiId,
        33,
        'Dalam Matius 5:9, Yesus berkata bahwa orang yang membawa damai disebut ....',
        ['Anak-anak Allah', 'Orang kaya', 'Orang terkenal', 'Orang berkuasa'],
        'A',
        'Pembawa damai disebut sebagai anak-anak Allah karena meneladani sifat Allah yang penuh damai.',
        P
      ),
      makePg(
        pakViiiId,
        34,
        'Yesus mengajarkan bahwa kita harus mengampuni sesama sebanyak ....',
        ['Tujuh kali', 'Tujuh puluh kali tujuh', 'Dua kali', 'Sepuluh kali'],
        'B',
        'Dalam Matius 18:22, Yesus menjawab bahwa pengampunan diberikan sampai tujuh puluh kali tujuh kali, artinya tanpa batas.',
        P
      ),
      makePg(
        pakViiiId,
        35,
        'Jika melihat teman dikucilkan, tindakan yang mencerminkan teladan Yesus adalah ....',
        ['Ikut menjauhinya', 'Membiarkannya', 'Mengajak dan menerimanya', 'Mengejeknya'],
        'C',
        'Yesus menerima orang yang tersisih; maka kita meneladani-Nya dengan merangkul dan menerima teman yang dikucilkan.',
        P
      ),
      makePg(
        pakViiiId,
        36,
        'Tujuan utama meneladani kehidupan Yesus adalah ....',
        [
          'Mendapatkan pujian manusia',
          'Menjadi terkenal',
          'Hidup sesuai kehendak Allah',
          'Memperoleh kekayaan',
        ],
        'C',
        'Mengikuti teladan Yesus menuntun orang percaya agar hidup seturut firman dan kehendak Allah.',
        P
      ),
      makePg(
        pakViiiId,
        37,
        'Ketika Yesus melihat orang yang menderita, Ia menunjukkan sikap ....',
        ['Tidak peduli', 'Menghindar', 'Belas kasihan', 'Memberikan mujizat'],
        'C',
        'Hati Yesus selalu tergerak oleh belas kasihan saat melihat penderitaan sesama.',
        P
      ),
      makePg(
        pakViiiId,
        38,
        'Providensia Allah berarti ....',
        [
          'Kekuasaan manusia',
          'Pemeliharaan Allah terhadap ciptaan-Nya',
          'Kehebatan manusia',
          'Kekayaan dunia',
        ],
        'B',
        'Providensia Allah adalah pemeliharaan, perlindungan, dan penyertaan Tuhan atas seluruh ciptaan-Nya.',
        P
      ),
      makePg(
        pakViiiId,
        39,
        'Dalam Matius 6:26, Yesus mengajarkan agar kita memperhatikan ....',
        [
          'Burung-burung di langit',
          'Kekayaan manusia',
          'Bangunan yang tinggi',
          'Perumpamaan tentang talenta',
        ],
        'A',
        'Yesus memberi perumpamaan burung-burung di langit yang dipelihara Bapa di surga agar manusia tidak khawatir berlebihan.',
        P
      ),
      makePg(
        pakViiiId,
        40,
        'Allah memelihara manusia melalui ....',
        [
          'Alam dan sesama manusia',
          'Kekayaan saja',
          'Gambar dan rupa Allah',
          'Manusia bertanggungjawab.',
        ],
        'A',
        'Allah memelihara kehidupan manusia melalui keteraturan alam semesta serta kepedulian sesama manusia.',
        P
      ),
    ],
    // 7. PAS IPS Kelas VII (40 Soal)
    [ipsViiId]: [
      makePg(
        ipsViiId,
        1,
        'Perbedaan waktu antara Sabang dan Merauke disebabkan oleh ....',
        [
          'Bentuk bumi yang bulat',
          'Rotasi bumi mengelilingi matahari',
          'Revolusi bumi mengelilingi matahari',
          'Perbedaan ketinggian tempat',
        ],
        'C',
        'Sesuai kunci jawaban soal PAS IPS Kelas VII resmi: pilihan C.',
        P
      ),
      makePg(
        ipsViiId,
        2,
        'Keluarga yang hanya terdiri dari ayah, ibu, dan anak disebut ....',
        ['Keluarga besar', 'Keluarga inti', 'Keluarga luas', 'Kerabat'],
        'B',
        'Keluarga inti (nuclear family) terdiri dari ayah, ibu, dan anak.',
        P
      ),
      makePg(
        ipsViiId,
        3,
        'Yang dimaksud dengan keluarga inti adalah ....',
        [
          'Kakek, nenek, dan sepupu',
          'Ayah, ibu, dan anak',
          'Sepupu, ibu, dan kakek',
          'Paman, bibi, dan anak',
        ],
        'B',
        'Anggota keluarga inti adalah ayah, ibu, dan anak.',
        P
      ),
      makePg(
        ipsViiId,
        4,
        'Anak pertama dalam sebuah keluarga sering juga disebut dengan istilah ....',
        ['Anak bungsu', 'Anak sulung', 'Anak pungut', 'Anak tiri'],
        'B',
        'Anak pertama dalam keluarga disebut anak sulung.',
        P
      ),
      makePg(
        ipsViiId,
        5,
        'Peran utama seorang ayah dalam keluarga secara umum adalah ....',
        [
          'Kepala keluarga yang bertanggung jawab mencari nafkah utama',
          'Mengurus seluruh pekerjaan rumah tangga',
          'Mengatur keuangan harian anak di sekolah',
          'Menjadi satu-satunya pembuat keputusan tanpa diskusi',
        ],
        'A',
        'Secara umum peran utama ayah adalah sebagai kepala keluarga yang bertanggung jawab mencari nafkah utama.',
        P
      ),
      makePg(
        ipsViiId,
        6,
        'Negara tetangga Indonesia yang terletak di sebelah barat adalah ....',
        ['Samudra Hindia', 'Filipina', 'Timor Leste', 'Papua Nugini'],
        'A',
        'Di sebelah barat wilayah Indonesia berbatasan dengan Samudra Hindia.',
        P
      ),
      makePg(
        ipsViiId,
        7,
        'Salah satu dampak negatif dari letak geografis Indonesia adalah ....',
        [
          'Keanekaragaman budaya yang tinggi',
          'Potensi bencana alam yang tinggi',
          'Kualitas udara yang sangat baik',
          'Sumber daya air yang melimpah',
        ],
        'B',
        'Potensi bencana alam yang tinggi merupakan salah satu dampak negatif kondisi wilayah Indonesia.',
        P
      ),
      makePg(
        ipsViiId,
        8,
        'Letak astronomis Indonesia menyebabkan Indonesia beriklim ....',
        ['Tropis', 'Muson', 'Darat', 'Laut'],
        'A',
        'Karena berada di sekitar garis khatulistiwa (6° LU – 11° LS), Indonesia beriklim tropis.',
        P
      ),
      makePg(
        ipsViiId,
        9,
        'Indonesia terletak antara Samudra Pasifik dan Samudra Hindia serta antara Benua Asia dan Benua Australia, merupakan letak ....',
        ['Astronomis', 'Geologis', 'Geografis', 'Ekonomis'],
        'C',
        'Posisi silang di antara dua benua dan dua samudra disebut letak geografis.',
        P
      ),
      makePg(
        ipsViiId,
        10,
        'Sebelah utara negara Indonesia berbatasan dengan ....',
        [
          'Papua Nugini, Australia, dan Samudra Hindia',
          'Malaysia, Singapura, dan Laut Cina Selatan',
          'Samudra Hindia dan Samudra Pasifik',
          'Papua Nugini dan Samudra Pasifik',
        ],
        'B',
        'Di sebelah utara, Indonesia berbatasan dengan Malaysia, Singapura, dan Laut Cina Selatan.',
        P
      ),
      makePg(
        ipsViiId,
        11,
        'Pengaruh letak geologis terhadap wilayah Indonesia adalah ....',
        ['Beriklim tropis', 'Beriklim muson', 'Letaknya strategis', 'Tanahnya subur'],
        'D',
        'Aktivitas vulkanik akibat letak geologis menghasilkan abu vulkanik yang membuat tanah Indonesia subur.',
        P
      ),
      makePg(
        ipsViiId,
        12,
        'Pada daerah pegunungan aktivitas masyarakat yang dapat dilakukan adalah dengan ....',
        ['Berkebun', 'Bertani', 'Berlayar', 'Industri'],
        'A',
        'Di daerah pegunungan yang sejuk, masyarakat umumnya berkebun tanaman sayuran, buah, atau teh.',
        P
      ),
      makePg(
        ipsViiId,
        13,
        'Teknologi komunikasi yang canggih memungkinkan ....',
        [
          'Informasi berpindah dengan cepat',
          'Keterbatasan akses informasi',
          'Mengurangi interaksi sosial',
          'Penurunan kualitas pendidikan',
        ],
        'A',
        'Kemajuan teknologi komunikasi membuat penyampaian dan perpindahan informasi berlangsung sangat cepat.',
        P
      ),
      makePg(
        ipsViiId,
        14,
        'Faktor utama yang menyebabkan wilayah Indonesia rawan terhadap bencana gempa bumi dan gunung meletus adalah ....',
        [
          'Letak astronomis',
          'Letak geologis',
          'Letak geografis',
          'Pengaruh garis khatulistiwa',
        ],
        'B',
        'Letak geologis Indonesia pada pertemuan tiga lempeng tektonik menyebabkan rawan gempa bumi dan gunung meletus.',
        P
      ),
      makePg(
        ipsViiId,
        15,
        'Salah satu tanda-tanda akan datangnya tsunami adalah ....',
        [
          'Air laut surut secara tiba-tiba',
          'Angin bertiup sangat kencang',
          'Hujan deras terus menerus',
          'Terlihat pelangi di langit',
        ],
        'A',
        'Surutnya air laut secara tiba-tiba jauh dari garis pantai merupakan tanda khas akan datangnya tsunami.',
        P
      ),
      makePg(
        ipsViiId,
        16,
        'Salah satu dampak positif letusan gunung api adalah ....',
        [
          'Munculnya tsunami',
          'Kesuburan tanah',
          'Lahar dingin menghancurkan rumah',
          'Korban jiwa',
        ],
        'B',
        'Material vulkanik yang dikeluarkan gunung api menyuburkan tanah di sekitarnya dalam jangka panjang.',
        P
      ),
      makePg(
        ipsViiId,
        17,
        'Daerah yang sering mengalami tanah longsor adalah ....',
        [
          'Pegunungan dengan lereng curam',
          'Pantai yang landai',
          'Gurun pasir',
          'Daerah rawa-rawa',
        ],
        'A',
        'Tanah longsor paling sering terjadi di wilayah pegunungan atau perbukitan dengan lereng curam.',
        P
      ),
      makePg(
        ipsViiId,
        18,
        'Beberapa jenis bencana alam yang terjadi di Indonesia, kecuali ....',
        ['Banjir', 'Gempa bumi', 'Tsunami', 'Korban jiwa'],
        'D',
        'Korban jiwa adalah dampak bencana, bukan jenis bencana alam.',
        P
      ),
      makePg(
        ipsViiId,
        19,
        'Posisi suatu wilayah berdasarkan kenyataan di permukaan bumi adalah ....',
        ['Letak geografis', 'Letak astronomis', 'Letak geologis', 'Peta'],
        'A',
        'Letak geografis merupakan posisi suatu wilayah berdasarkan kenyataan di permukaan bumi.',
        P
      ),
      makePg(
        ipsViiId,
        20,
        'Luas lautan Indonesia mencapai ....',
        ['5,8 juta km2', '1,5 juta km2', '3 juta km2', '3,5 juta km2'],
        'A',
        'Total luas wilayah perairan/lautan Indonesia mencapai sekitar 5,8 juta km².',
        P
      ),
      makePg(
        ipsViiId,
        21,
        'Orang yang melakukan kegiatan menyalurkan barang dan jasa disebut ....',
        ['Konsumen', 'Distributor', 'Produsen', 'Kontraktor'],
        'B',
        'Distributor adalah pihak yang menyalurkan barang dan jasa dari produsen ke konsumen.',
        P
      ),
      makePg(
        ipsViiId,
        22,
        'Kegiatan yang menghasilkan barang atau jasa dinamakan kegiatan ....',
        ['Produksi', 'Aplikasi', 'Konsumen', 'Distribusi'],
        'A',
        'Produksi adalah kegiatan menciptakan atau menambah nilai guna barang dan jasa.',
        P
      ),
      makePg(
        ipsViiId,
        23,
        'Pabrik roti Latanza menjual hasil produknya ke masyarakat dengan membuka toko roti Latanza. Ini merupakan aktivitas ....',
        [
          'Distribusi langsung',
          'Distribusi semi langsung',
          'Distribusi tidak langsung',
          'Distribusi',
        ],
        'A',
        'Produsen menyalurkan langsung hasil produksinya kepada masyarakat tanpa melalui pedagang perantara pihak luar.',
        P
      ),
      makePg(
        ipsViiId,
        24,
        'Di bawah ini merupakan faktor-faktor produksi, kecuali ....',
        [
          'Sumber daya alam',
          'Sarana transportasi',
          'Faktor modal',
          'Faktor keahlian',
        ],
        'B',
        'Empat faktor produksi utama adalah alam, tenaga kerja, modal, dan kewirausahaan (keahlian); sarana transportasi bukan bagian darinya.',
        P
      ),
      makePg(
        ipsViiId,
        25,
        'Ibu membeli sabun di toko. Dalam kegiatan ekonomi, ibu berperan sebagai ....',
        ['Produsen', 'Konsumen', 'Distributor', 'Pelayan'],
        'B',
        'Pembeli yang memakai atau menghabiskan barang berperan sebagai konsumen.',
        P
      ),
      makePg(
        ipsViiId,
        26,
        'Tujuan utama dari kegiatan konsumsi adalah ....',
        [
          'Menghasilkan barang',
          'Menyalurkan barang',
          'Mengurangi dan menghabiskan nilai guna barang dan jasa',
          'Mencari keuntungan besar',
        ],
        'C',
        'Kegiatan konsumsi bertujuan mengurangi atau menghabiskan nilai guna barang dan jasa untuk memenuhi kebutuhan.',
        P
      ),
      makePg(
        ipsViiId,
        27,
        'Tiga kegiatan pokok ekonomi yang dilakukan manusia adalah ....',
        [
          'Bekerja, istirahat, tidur',
          'Produksi, distribusi, konsumsi',
          'Membeli, menjual, menabung',
          'Reboisasi, produksi, konsumsi',
        ],
        'B',
        'Tiga kegiatan pokok ekonomi manusia meliputi produksi, distribusi, dan konsumsi.',
        P
      ),
      makePg(
        ipsViiId,
        28,
        'Orang atau lembaga yang melakukan kegiatan konsumsi adalah ....',
        ['Produsen', 'Distribusi', 'Konsumen', 'Contributor'],
        'C',
        'Pelaku kegiatan konsumsi disebut konsumen.',
        P
      ),
      makePg(
        ipsViiId,
        29,
        'Tujuan utama dari kegiatan distribusi adalah ....',
        [
          'Menghasilkan nilai guna barang',
          'Menambah bentuk barang mentah',
          'Menyalurkan barang dari produsen ke konsumen',
          'Menentukan harga jual tertinggi',
        ],
        'C',
        'Distribusi bertujuan menyalurkan barang dan jasa dari produsen hingga sampai ke tangan konsumen.',
        P
      ),
      makePg(
        ipsViiId,
        30,
        'Faktor-faktor yang memengaruhi permintaan, kecuali ....',
        [
          'Harga barang',
          'Pendapatan masyarakat',
          'Kualitas barang',
          'Fungsi promosi',
        ],
        'D',
        'Sesuai kunci jawaban PAS IPS VII: fungsi promosi tidak termasuk faktor utama permintaan dalam opsi soal.',
        P
      ),
      makePg(
        ipsViiId,
        31,
        'Pencemaran udara disebabkan oleh berbagai sumber, salah satunya adalah transportasi. Gas yang paling banyak dihasilkan oleh kendaraan bermotor adalah ....',
        [
          'Oksigen (O2)',
          'Karbon dioksida (CO2)',
          'Metana (CH4)',
          'Hidrogen (H2)',
        ],
        'B',
        'Pembakaran bahan bakar fosil pada kendaraan bermotor paling banyak menghasilkan gas karbon dioksida (CO2).',
        P
      ),
      makePg(
        ipsViiId,
        32,
        'Di antara berikut ini yang merupakan langkah efektif untuk mengurangi pencemaran udara adalah ....',
        [
          'Meningkatkan konsumsi bahan bakar fosil',
          'Menggunakan kendaraan listrik',
          'Menebang pohon di perkotaan',
          'Mengurangi penggunaan transportasi umum',
        ],
        'B',
        'Penggunaan kendaraan listrik mengurangi emisi gas buang ke udara secara signifikan.',
        P
      ),
      makePg(
        ipsViiId,
        33,
        'Pencemaran udara dapat diukur menggunakan alat bernama ....',
        ['Barometer', 'Anemometer', 'Spektrometer', 'Air quality monitor'],
        'D',
        'Air quality monitor digunakan untuk mengukur tingkat polutan dan kualitas udara.',
        P
      ),
      makePg(
        ipsViiId,
        34,
        'Zat pencemar utama yang berasal dari limbah rumah tangga adalah ....',
        [
          'Plastik dan deterjen',
          'Nitrat dan fosfat',
          'Logam berat',
          'Minyak mentah',
        ],
        'A',
        'Limbah domestik/rumah tangga paling banyak menyumbangkan sampah plastik dan limbah deterjen.',
        P
      ),
      makePg(
        ipsViiId,
        35,
        'Pencemaran minyak di laut sering terjadi akibat dari ....',
        [
          'Limbah rumah tangga',
          'Kebocoran kapal tanker',
          'Pencucian pakaian',
          'Perubahan iklim',
        ],
        'B',
        'Kebocoran atau kecelakaan kapal tanker pengangkut minyak merupakan penyebab utama pencemaran minyak di laut.',
        P
      ),
      makePg(
        ipsViiId,
        36,
        'Efek negatif pencemaran air bagi ekosistem adalah ....',
        [
          'Pertumbuhan tanaman meningkat',
          'Berkurangnya keanekaragaman hayati',
          'Penurunan jumlah limbah',
          'Meningkatnya kadar oksigen terlarut',
        ],
        'B',
        'Air yang tercemar merusak habitat perairan dan menurunkan keanekaragaman hayati di dalamnya.',
        P
      ),
      makePg(
        ipsViiId,
        37,
        'Efek pencemaran air terhadap kesehatan manusia dapat berupa ....',
        [
          'Penyakit kulit dan diare',
          'Gangguan penglihatan',
          'Penyakit tulang',
          'Peningkatan tekanan darah',
        ],
        'A',
        'Air yang tercemar bakteri maupun bahan kimia dapat memicu penyakit kulit dan diare.',
        P
      ),
      makePg(
        ipsViiId,
        38,
        'Bahan pencemar yang dapat terurai secara alami disebut ....',
        ['Limbah organik', 'Limbah non organik', 'Logam berat', 'Pestisida'],
        'A',
        'Limbah organik berasal dari makhluk hidup sehingga mudah terurai secara alami oleh mikroorganisme.',
        P
      ),
      makePg(
        ipsViiId,
        39,
        'Bentuk perubahan sosial yang dilihat berdasarkan waktu adalah ....',
        [
          'Evolusi dan revolusi',
          'Dikehendaki dan tidak dikehendaki',
          'Besar dan kecil',
          'Progress dan regres',
        ],
        'A',
        'Berdasarkan kecepatannya (waktu), perubahan sosial dibedakan menjadi evolusi (lambat) dan revolusi (cepat).',
        P
      ),
      makePg(
        ipsViiId,
        40,
        'Berikut ini terdapat faktor penghambat terjadinya perubahan, kecuali ....',
        [
          'Penyimpangan budaya',
          'Kontak sosial kurang',
          'Kepuasan terhadap budaya yang ada',
          'Pengetahuan terbatas',
        ],
        'A',
        'Kurangnya kontak sosial, sikap puas terhadap budaya yang ada, dan keterbatasan pengetahuan adalah faktor penghambat perubahan, sedangkan penyimpangan budaya tidak.',
        P
      ),
    ],
  };
}
