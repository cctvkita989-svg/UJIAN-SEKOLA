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

export function buildPasNewPdfQuestionsPart1(): Record<string, Question[]> {
  const pakIxId = 'pas-draft-h5-pak-ix';
  const sbkViiiId = 'pas-draft-h3-sbk-viii';
  const binIxId = 'pas-draft-h3-bin-ix';
  const binViiId = 'pas-draft-h3-bin-vii';
  const P = 2.5; // 40 soal x 2.5 = 100

  const pantaiKutaiText =
    'Bacalah teks berikut untuk menjawab soal!\n\nPantai Kutai\nPantai Kutai merupakan salah satu pantai yang memiliki pemandangan alam yang menarik. Pantai ini memiliki hamparan pasir yang halus dengan air laut yang jernih. Pepohonan di sekitar pantai menambah kesejukan suasana. Deburan ombak yang terdengar dari kejauhan membuat pengunjung merasa nyaman. Keindahan alam Pantai Kutai menjadi daya tarik bagi wisatawan untuk berkunjung.';

  const perpusSekolahText =
    'Bacalah teks berikut!\n\nPerpustakaan Sekolah\nPerpustakaan sekolah terletak di sebelah ruangan komputer. Ruangan itu cukup luas dan bersih. Dindingnya dihiasi dengan poster pendidikan yang menarik.\nDi dalam perpustakaan terdapat banyak rak buku yang tersusun rapi. Di setiap rak terdapat buku pelajaran, cerita, ensiklopedia, dan majalah tersedia di sana.\nDi dekat jendela terdapat beberapa meja dan kursi yang digunakan siswa untuk membaca. Suasana perpustakaan sangat tenang. Udara di dalamnya terasa sejuk karena terdapat beberapa jendela besar. Siswa senang membaca buku di perpustakaan karena tempatnya nyaman dan tenang.';

  const keluargaCemaraText =
    'Bacalah teks berikut!\n\n"Keluarga Cemara" adalah sebuah istilah yang menggambarkan keluarga yang kuat dan bersatu dalam menghadapi segala tantangan hidup, terinspirasi oleh judul novel dan film populer dengan nama yang sama. Keluarga Cemara adalah contoh nyata dari kekuatan keluarga yang saling mendukung dan menciptakan ikatan yang tak tergantikan. Dalam keluarga ini, anggota keluarga saling mengasihi, menghormati, dan memahami satu sama lain. Mereka berbagi momen-momen suka dan duka bersama, menciptakan kenangan indah dalam perjalanan hidup mereka. Keluarga Cemara adalah contoh bagaimana cinta, ketulusan, dan kepedulian dalam keluarga dapat membantu melewati masa-masa sulit dan merayakan kebahagiaan bersama-sama. Keluarga Cemara adalah keluarga yang membantu dan mendukung satu sama lain dalam meraih impian dan mengatasi rintangan sehingga mengilhami kita untuk menjaga kekuatan dan keharmonisan dalam keluarga kita sendiri.';

  const pantunSusunVii =
    'Bacalah pantun acak berikut!\nJangan lupa membawa tali\nPasti sukses di masa depan nanti\nJika kita rajin belajar\nNaik perahu ke Pulau Bakar';

  const nenekIkanVii =
    'Bacalah teks berikut dengan saksama!\n\nDengan tertatih-tatih, seorang nenek tua berjalan menelusuri danau yang kekeringan. Dilihatnya ada seekor ikan yang menggelepar-gelepar kekurangan air. Kemudian nenek mengambil ikan itu dan membawanya ke tempat yang berair. Tak disangka ternyata ikan itu berkata, "Nenek yang baik, kau telah menolongku dengan ikhlas. Sekarang ambillah emas ini untuk hidupmu sehari-hari!"';

  const pantunSahabatVii =
    'Bacalah pantun berikut!\nSiang-siang makan buah markisa\nDimakan bersama kawan-kawanmu\nKau memang jauh dari sempurna\nTapi aku bangga jadi sahabatmu';

  return {
    // 1. PAS Pendidikan Agama Kristen Kelas IX (40 Soal)
    [pakIxId]: [
      makePg(
        pakIxId,
        1,
        'Tujuan utama pelayanan Yesus selama berada di dunia adalah ....',
        [
          'Mencari kekayaan',
          'Menyelamatkan dan melayani manusia',
          'Mendapatkan kekuasaan',
          'Membangun kerajaan dunia',
        ],
        'B',
        'Sesuai misi penyelamatan Allah, Yesus datang ke dunia bukan untuk dilayani, melainkan untuk melayani dan menyelamatkan manusia.',
        P
      ),
      makePg(
        pakIxId,
        2,
        'Pelayanan Yesus menjangkau seluruh aspek kehidupan manusia, artinya ....',
        [
          'Hanya memperhatikan kehidupan rohani',
          'Hanya memperhatikan orang kaya',
          'Memperhatikan kebutuhan jasmani, rohani, sosial, dan emosional manusia',
          'Hanya melayani orang Yahudi',
        ],
        'C',
        'Pelayanan Yesus bersifat holistik dengan memedulikan aspek jasmani, rohani, sosial, serta emosional manusia.',
        P
      ),
      makePg(
        pakIxId,
        3,
        'Ketika Yesus menyembuhkan orang sakit, hal tersebut menunjukkan bahwa Yesus ....',
        [
          'Peduli terhadap kesehatan manusia',
          'Membenci orang sakit',
          'Mengutamakan orang kaya',
          'Tidak peduli kepada sesama',
        ],
        'A',
        'Mujizat penyembuhan merupakan wujud kepedulian Yesus terhadap kesehatan jasmani manusia.',
        P
      ),
      makePg(
        pakIxId,
        4,
        'Salah satu contoh pelayanan Yesus kepada orang yang lapar adalah ....',
        [
          'Mengusir orang banyak',
          'Memberi makan lima ribu orang',
          'Mengabaikan orang banyak',
          'Menyuruh mereka pulang tanpa makan',
        ],
        'B',
        'Yesus menunjukkan belas kasihan pada kebutuhan jasmani dengan memberi makan lima ribu orang.',
        P
      ),
      makePg(
        pakIxId,
        5,
        'Kisah Yesus memberi makan lima ribu orang terdapat dalam ....',
        ['Matius 14:13-21', 'Kejadian 1:1', 'Keluaran 20:1-17', 'Mazmur 23:1'],
        'A',
        'Kisah mujizat Yesus memberi makan lima ribu orang dengan lima roti dan dua ikan dicatat dalam Matius 14:13-21.',
        P
      ),
      makePg(
        pakIxId,
        6,
        'Yesus menunjukkan kasih kepada orang yang tersisih dengan cara ....',
        [
          'Menjauhi mereka',
          'Menghakimi mereka',
          'Menerima dan memperhatikan mereka',
          'Mengabaikan mereka',
        ],
        'C',
        'Yesus merangkul, menerima, dan memperhatikan orang-orang yang tersisih di masyarakat.',
        P
      ),
      makePg(
        pakIxId,
        7,
        'Dalam pelayanan-Nya, Yesus sering mengajar orang banyak tentang ....',
        [
          'Kekayaan dan kekuasaan',
          'Kasih dan Kerajaan Allah',
          'Persaingan hidup',
          'Kepentingan pribadi',
        ],
        'B',
        'Inti pengajaran Yesus kepada orang banyak adalah tentang kasih Allah dan Kerajaan Allah.',
        P
      ),
      makePg(
        pakIxId,
        8,
        'Ketika Yesus menyembuhkan orang buta, Ia menunjukkan kepedulian terhadap aspek ....',
        ['Ekonomi', 'Kesehatan jasmani', 'Politik', 'Kekuasaan'],
        'B',
        'Penyembuhan orang buta merupakan bentuk kepedulian Yesus terhadap pemulihan kesehatan jasmani.',
        P
      ),
      makePg(
        pakIxId,
        9,
        'Pelayanan Yesus kepada perempuan Samaria menunjukkan bahwa ....',
        [
          'Kasih Allah hanya untuk orang Yahudi',
          'Yesus membeda-bedakan manusia',
          'Kasih Allah menjangkau semua orang tanpa diskriminasi',
          'Perempuan tidak boleh dilayani',
        ],
        'C',
        'Percakapan Yesus dengan perempuan Samaria membuktikan bahwa kasih Allah terbuka bagi semua orang tanpa memandang suku atau latar belakang.',
        P
      ),
      makePg(
        pakIxId,
        10,
        'Sikap yang harus diteladani dari pelayanan Yesus adalah ....',
        ['Sombong', 'Egois', 'Rendah hati dan penuh kasih', 'Mementingkan diri sendiri'],
        'C',
        'Teladan utama Yesus adalah kerendahan hati dan kasih yang tulus dalam melayani sesama.',
        P
      ),
      makePg(
        pakIxId,
        11,
        'Yesus membangkitkan Lazarus sebagai bukti bahwa ....',
        [
          'Yesus memiliki kuasa atas kehidupan',
          'Yesus takut kepada kematian',
          'Yesus tidak peduli kepada manusia',
          'Yesus hanya mengasihi keluarga-Nya',
        ],
        'A',
        'Kebangkitan Lazarus menyatakan bahwa Yesus berkuasa atas hidup dan mati.',
        P
      ),
      makePg(
        pakIxId,
        12,
        'Pelayanan Yesus kepada orang berdosa bertujuan untuk ....',
        [
          'Menghukum tanpa pengampunan',
          'Membawa manusia kepada pertobatan',
          'Mempermalukan manusia',
          'Menjauhi manusia',
        ],
        'B',
        'Yesus memanggil orang berdosa agar bertobat dan menerima pemulihan hidup dari Allah.',
        P
      ),
      makePg(
        pakIxId,
        13,
        'Contoh pelayanan dalam aspek sosial adalah ....',
        [
          'Menolong orang yang membutuhkan',
          'Menghina teman',
          'Memusuhi orang lain',
          'Mementingkan diri sendiri',
        ],
        'A',
        'Menolong sesama yang kesusahan adalah wujud nyata pelayanan dalam aspek sosial.',
        P
      ),
      makePg(
        pakIxId,
        14,
        'Yesus mengajarkan bahwa hukum yang terutama adalah ....',
        [
          'Mengasihi Allah dan sesama',
          'Mengumpulkan harta',
          'Mencari kedudukan',
          'Mengutamakan diri sendiri',
        ],
        'A',
        'Hukum yang terutama dan pertama menurut pengajaran Yesus adalah mengasihi Tuhan Allah dan mengasihi sesama manusia.',
        P
      ),
      makePg(
        pakIxId,
        15,
        'Dalam Matius 25:35-40, Yesus mengajarkan bahwa melayani orang yang membutuhkan sama dengan ....',
        ['Melayani diri sendiri', 'Melayani Tuhan', 'Mencari pujian', 'Mendapatkan kekayaan'],
        'B',
        'Dalam Matius 25:40 ditegaskan bahwa segala sesuatu yang dilakukan untuk sesama yang paling hina sama dengan melakukannya untuk Tuhan.',
        P
      ),
      makePg(
        pakIxId,
        16,
        'Pelayanan Yesus tidak membedakan manusia berdasarkan ....',
        ['Status sosial', 'Kekayaan', 'Suku dan latar belakang', 'Semua jawaban benar'],
        'D',
        'Pelayanan Yesus bersifat inklusif tanpa memandang status sosial, kekayaan, suku, maupun latar belakang.',
        P
      ),
      makePg(
        pakIxId,
        17,
        'Salah satu bentuk pelayanan Yesus dalam aspek rohani adalah ....',
        [
          'Mengajarkan firman Tuhan',
          'Mengumpulkan kekayaan',
          'Mencari popularitas',
          'Menghindari orang banyak',
        ],
        'A',
        'Pengajaran firman Tuhan dan pembinaan iman merupakan pelayanan dalam aspek rohani.',
        P
      ),
      makePg(
        pakIxId,
        18,
        'Ketika Yesus mengampuni perempuan yang berdosa, Ia mengajarkan tentang ....',
        ['Kebencian', 'Pengampunan dan kasih', 'Kesombongan', 'Pembalasan'],
        'B',
        'Tindakan Yesus mengampuni orang berdosa mengajarkan pentingnya pengampunan dan kasih.',
        P
      ),
      makePg(
        pakIxId,
        19,
        'Pelayanan Yesus yang menjangkau seluruh aspek manusia menjadi teladan bagi ....',
        ['Para murid saja', 'Orang dewasa saja', 'Semua orang percaya', 'Para pemimpin saja'],
        'C',
        'Setiap orang percaya dipanggil untuk meneladani pelayanan Yesus yang holistik dan penuh kasih.',
        P
      ),
      makePg(
        pakIxId,
        20,
        'Sebagai siswa Kristen, kita dapat meneladani pelayanan Yesus dengan cara ....',
        [
          'Mengejek teman',
          'Membantu teman yang mengalami kesulitan',
          'Memilih teman berdasarkan kekayaan',
          'Tidak peduli kepada lingkungan',
        ],
        'B',
        'Menolong teman yang sedang kesulitan mencerminkan kasih Kristus dalam kehidupan pelajar.',
        P
      ),
      makePg(
        pakIxId,
        21,
        'Yesus memberi perhatian kepada orang yang mengalami kesedihan. Hal ini menunjukkan kepedulian terhadap aspek ....',
        ['Emosional', 'Politik', 'Kekuasaan', 'Perdagangan'],
        'A',
        'Empati dan penghiburan terhadap kesedihan merupakan bentuk kepedulian pada aspek emosional.',
        P
      ),
      makePg(
        pakIxId,
        22,
        'Tujuan pelayanan Yesus bukan hanya menyembuhkan penyakit, tetapi juga ....',
        [
          'Membuat manusia terkenal',
          'Memulihkan hubungan manusia dengan Allah',
          'Mendapatkan keuntungan',
          'Mencari kekuasaan',
        ],
        'B',
        'Karya penyelamatan Yesus bertujuan memulihkan kembali relasi manusia yang rusak akibat dosa dengan Allah.',
        P
      ),
      makePg(
        pakIxId,
        23,
        'Kisah orang Samaria yang baik hati mengajarkan kita untuk ....',
        [
          'Menolong sesama tanpa membeda-bedakan',
          'Menghindari orang yang kesusahan',
          'Membenci orang asing',
          'Mengutamakan kepentingan sendiri',
        ],
        'A',
        'Perumpamaan orang Samaria yang baik hati menegaskan bahwa siapa pun yang membutuhkan pertolongan adalah sesama kita.',
        P
      ),
      makePg(
        pakIxId,
        24,
        'Pelayanan yang memperhatikan kebutuhan jasmani dan rohani disebut pelayanan yang ....',
        ['Sepihak', 'Menyeluruh', 'Terbatas', 'Pribadi'],
        'B',
        'Pelayanan yang menyentuh jasmani maupun rohani disebut pelayanan menyeluruh (holistik).',
        P
      ),
      makePg(
        pakIxId,
        25,
        'Melalui pelayanan-Nya, Yesus menghendaki manusia hidup dalam ....',
        ['Perselisihan', 'Ketakutan', 'Kasih, damai, dan keselamatan', 'Permusuhan'],
        'C',
        'Buah dari karya keselamatan Yesus adalah kehidupan yang penuh kasih, damai sejahtera, dan keselamatan.',
        P
      ),
      makePg(
        pakIxId,
        26,
        'Gereja disebut sebagai agen perubahan karena ....',
        [
          'Hanya melayani orang kaya',
          'Membawa kabar baik dan nilai-nilai Kristus kepada dunia',
          'Fokus pada kegiatan internal saja',
          'Menghindari keterlibatan sosial',
        ],
        'B',
        'Gereja hadir membawa kabar baik serta nilai-nilai kasih, kebenaran, dan keadilan Kristus bagi dunia.',
        P
      ),
      makePg(
        pakIxId,
        27,
        'Gereja harus hadir untuk membawa ... di setiap krisis yang terjadi.',
        ['Kemerosotan', 'Perubahan', 'Kemudahan', 'Kerumitan'],
        'B',
        'Di tengah krisis sosial dan moral, gereja dipanggil menghadirkan perubahan yang membangun.',
        P
      ),
      makePg(
        pakIxId,
        28,
        'Pornografi termasuk tantangan gereja untuk menghadirkan perubahan dalam hal ....',
        ['Diskriminasi', 'Moral', 'Lingkungan', 'Kemiskinan'],
        'B',
        'Pornografi merusak kesucian hidup dan menjadi tantangan serius dalam pembinaan moral.',
        P
      ),
      makePg(
        pakIxId,
        29,
        'Dalam membentuk masyarakat, memberikan panduan moral, dan menjadi tempat perlindungan spiritual bagi banyak individu dan masyarakat merupakan ... gereja.',
        ['Hukum', 'Tanggung jawab', 'Harapan', 'Iman'],
        'B',
        'Membentuk moralitas masyarakat dan menjadi ruang pemulihan rohani merupakan tanggung jawab pelayanan gereja.',
        P
      ),
      makePg(
        pakIxId,
        30,
        'Gereja hendaknya ... dalam mengatasi masalah-masalah sosial.',
        ['Terlibat', 'Tertidur', 'Terdiam', 'Cuek'],
        'A',
        'Gereja harus aktif terlibat menyatakan kepedulian di tengah persoalan sosial masyarakat.',
        P
      ),
      makePg(
        pakIxId,
        31,
        'Teladan utama iman Kristen dalam kehadirannya menjadi agen perubahan adalah ....',
        ['Yesus Kristus', 'Polisi', 'Peraturan pemerintah', 'Pendeta'],
        'A',
        'Yesus Kristus adalah pusat iman Kristen dan teladan utama dalam membawa pembaruan hidup.',
        P
      ),
      makePg(
        pakIxId,
        32,
        'Sebagai teladan perubahan, Yesus hadir membawa ... hidup.',
        ['Penderitaan', 'Kesusahan', 'Pembaruan', 'Pergantian'],
        'C',
        'Kehadiran Yesus membawa pembaruan hidup bagi setiap orang yang percaya kepada-Nya.',
        P
      ),
      makePg(
        pakIxId,
        33,
        'Pengikut Kristus diharapkan untuk memberikan pengaruh yang berarti, membawa perubahan ... dalam kehidupan sehari-hari dan masyarakat sekitar mereka.',
        ['Negatif', 'Pasif', 'Positif', 'Alternatif'],
        'C',
        'Murid Kristus dipanggil menghadirkan dampak dan perubahan positif di lingkungan sekitar.',
        P
      ),
      makePg(
        pakIxId,
        34,
        'Tugas utama gereja di dunia adalah ....',
        [
          'Membangun gedung yang megah',
          'Menjadi penguasa dunia',
          'Menjadi terang dan garam dunia',
          'Menguasai bidang ekonomi',
        ],
        'C',
        'Amanat Yesus dalam Khotbah di Bukit menegaskan panggilan orang percaya sebagai garam dan terang dunia.',
        P
      ),
      makePg(
        pakIxId,
        35,
        'Menghadirkan perubahan di tengah krisis sosial multidimensi saat ini merupakan tanggung jawab ....',
        ['Pemerintah', 'Nabi', 'Allah', 'Semua orang'],
        'D',
        'Tanggung jawab menghadapi krisis sosial bukan milik satu pihak saja, melainkan panggilan semua orang.',
        P
      ),
      makePg(
        pakIxId,
        36,
        'Gereja harus terpanggil menjadi "agen" Allah menanggulangi setiap persoalan yang dihadapi. Menjadi "agen" dapat dimaknai sebagai ....',
        ['Tandingan', 'Musuh', 'Mitra', 'Pedoman'],
        'D',
        'Kunci jawaban resmi PAS Kristen Kelas IX menetapkan D (Pedoman) sebagai teladan peran pembimbing moral di tengah masyarakat.',
        P
      ),
      makePg(
        pakIxId,
        37,
        'Yesus menolong perempuan yang ingin dirajam karena dosanya (Yoh. 8:1-11). Dalam peristiwa tersebut, Yesus justru berbicara bahwa siapa di antara mereka yang tidak berbuat dosa maka ia boleh lebih dahulu melempar perempuan tersebut. Peristiwa ini menunjukkan bahwa semua manusia ....',
        ['Suci', 'Mati', 'Mulia', 'Berdosa'],
        'D',
        'Teguran Yesus menyadarkan para penuduh bahwa semua manusia telah berbuat dosa sehingga perlu berbelas kasih.',
        P
      ),
      makePg(
        pakIxId,
        38,
        'Sebelumnya, Zakheus merupakan seorang kepala pemungut cukai. Dia bertobat melalui perjumpaan dengan Yesus. Ini merupakan bukti bahwa Yesus menekankan nilai kemanusiaan (Luk. 19:1-10). Yesus memutuskan untuk masuk rumah Zakheus dan makan sehidangan dengannya. Kehadiran Yesus di rumah Zakheus dapat digolongkan sebagai ... etika.',
        ['Penistaan', 'Pelanggaran', 'Pembaruan', 'Pengubahan'],
        'D',
        'Perjumpaan dengan Yesus membawa pengubahan hidup dan cara pandang etis bagi Zakheus.',
        P
      ),
      makePg(
        pakIxId,
        39,
        'Matius 5:13 berbunyi "Kamu adalah garam dunia. Jika garam itu menjadi tawar, dengan apakah ia diasinkan? Tidak ada lagi gunanya selain dibuang dan diinjak orang". Pesan moral yang terkandung pada ayat di atas adalah agar orang Kristen memiliki ....',
        ['Doa', 'Dunia', 'Dampak', 'Pembaruan'],
        'C',
        'Seperti garam memberi rasa, kehidupan orang Kristen harus berdampak baik bagi lingkungannya.',
        P
      ),
      makePg(
        pakIxId,
        40,
        'Perumpamaan "terang dunia" dalam Alkitab menggambarkan remaja sebagai sumber penerangan di tengah krisis moral, etika, dan spiritual. Di zaman Yesus, terang memiliki makna khusus sebagai penunjuk jalan di malam hari. Hal ini mencerminkan peran remaja dalam memberikan ....',
        ['Keteladanan', 'Penginjilan', 'Krisis moral', 'Perumpamaan'],
        'A',
        'Sebagai terang dunia, remaja Kristen memberi keteladanan hidup yang menuntun orang lain kepada kebaikan.',
        P
      ),
    ],

    // 2. PAS Seni Budaya Kelas VIII (40 Soal)
    [sbkViiiId]: [
      makePg(
        sbkViiiId,
        1,
        'Perpaduan warna kuning dan ungu disebut warna ....',
        ['Analogus', 'Sekunder', 'Komplementer', 'Tersier'],
        'C',
        'Kuning dan ungu terletak berseberangan pada lingkaran warna sehingga disebut pasangan warna komplementer.',
        P
      ),
      makePg(
        sbkViiiId,
        2,
        'Unsur rupa yang dapat diamati dengan cara meraba permukaan daun disebut ....',
        ['Warna', 'Garis', 'Tekstur', 'Bentuk'],
        'C',
        'Tekstur adalah nilai raba suatu permukaan benda, baik halus maupun kasar.',
        P
      ),
      makePg(
        sbkViiiId,
        3,
        'Prinsip perspektif digunakan dalam menggambar tumbuhan untuk memberikan kesan ....',
        [
          'Keseimbangan warna',
          'Ruang dan kedalaman',
          'Gerak dan ritme',
          'Tekstur dan permukaan',
        ],
        'B',
        'Perspektif menciptakan ilusi ruang, jarak, dan kedalaman tiga dimensi pada bidang gambar.',
        P
      ),
      makePg(
        sbkViiiId,
        4,
        'Tujuan utama dari kegiatan mengeksplorasi ekspresi wajah manusia adalah ....',
        [
          'Menghafal bentuk wajah manusia',
          'Menyalin gambar wajah dari tokoh',
          'Memahami dan menggambarkan emosi melalui wajah',
          'Membuat wajah tampak realistis',
        ],
        'C',
        'Eksplorasi ekspresi bertujuan memahami dan memvisualisasikan ragam emosi manusia melalui raut wajah.',
        P
      ),
      makePg(
        sbkViiiId,
        5,
        'Ekspresi wajah merupakan ....',
        [
          'Gerakan tubuh yang menunjukkan karakter',
          'Perubahan bentuk atau gerakan otot-otot wajah yang menunjukkan perasaan',
          'Gerak tangan dan kepala dalam tari',
          'Cara berpakaian seseorang',
        ],
        'B',
        'Ekspresi wajah muncul melalui perubahan posisi alis, mata, mulut, dan otot wajah sebagai cerminan perasaan.',
        P
      ),
      makePg(
        sbkViiiId,
        6,
        'Ekspresi bahagia pada wajah ditunjukkan dengan ....',
        [
          'Mata melebar dan dahi berkerut',
          'Hidung mengkerut dan bibir menekuk ke bawah',
          'Senyum, mata menyipit dan pipi terangkat',
          'Alis berkerut dan mata tajam',
        ],
        'C',
        'Perasaan bahagia umumnya tampak dari bibir tersenyum, pipi terangkat, dan sudut mata sedikit menyipit.',
        P
      ),
      makePg(
        sbkViiiId,
        7,
        'Ekspresi marah biasanya ditunjukkan dengan ....',
        [
          'Mata tajam, alis berkerut, bibir menekan',
          'Mata sayu, bibir tersenyum',
          'Mata menyipit, pipi terangkat',
          'Mata melebar, mulut terbuka',
        ],
        'A',
        'Kemarahan ditandai dengan alis menurun/berkerut, tatapan mata tajam, dan bibir yang terkatup menekan.',
        P
      ),
      makePg(
        sbkViiiId,
        8,
        'Alat yang digunakan untuk membentuk detail diorama adalah ....',
        ['Kuas', 'Pisau kecil atau spatula', 'Cat air', 'Kertas warna'],
        'B',
        'Pisau kecil atau spatula dipakai untuk mengukir, memotong halus, dan membentuk detail diorama.',
        P
      ),
      makePg(
        sbkViiiId,
        9,
        'Teknik cutting dan shaping bertujuan untuk ....',
        [
          'Memberi warna pada objek',
          'Memotong dan membentuk bahan utama sesuai bentuk yang diinginkan',
          'Menata objek berdasarkan kedalaman ruang',
          'Menempel detail kecil pada diorama',
        ],
        'B',
        'Cutting berarti memotong dan shaping berarti membentuk material utama menjadi objek diorama.',
        P
      ),
      makePg(
        sbkViiiId,
        10,
        'Teknik layering dalam diorama berfungsi untuk ....',
        [
          'Memberi warna pada miniatur',
          'Menata objek berdasarkan kedalaman ruang',
          'Membuat detail kecil pada objek',
          'Mengatur bahan sebelum dipotong',
        ],
        'B',
        'Layering menyusun lapisan latar depan, tengah, dan belakang agar tercipta kedalaman ruang.',
        P
      ),
      makePg(
        sbkViiiId,
        11,
        'Alat musik khas Betawi yang merupakan perpaduan budaya Betawi dan Tionghoa adalah ....',
        ['Gamelan', 'Angklung', 'Gambang kromong', 'Sasando'],
        'C',
        'Gambang kromong adalah ansambel musik tradisional Betawi hasil akulturasi budaya Betawi dan Tionghoa.',
        P
      ),
      makePg(
        sbkViiiId,
        12,
        'Gamelan merupakan alat musik khas dari daerah ....',
        ['Jawa Tengah dan Jawa Timur', 'Sumatera Selatan', 'Sulawesi Utara', 'Maluku'],
        'A',
        'Gamelan berkembang luas sebagai ansambel musik tradisional masyarakat Jawa Tengah, Yogyakarta, dan Jawa Timur.',
        P
      ),
      makePg(
        sbkViiiId,
        13,
        'Lagu Bubuy Bulan dan Manuk Dadali berasal dari daerah ....',
        ['Jawa Tengah', 'Jawa Barat', 'Sumatera Utara dan Bali', 'Sulawesi Selatan'],
        'B',
        'Lagu Bubuy Bulan dan Manuk Dadali merupakan lagu daerah berbahasa Sunda dari Jawa Barat.',
        P
      ),
      makePg(
        sbkViiiId,
        14,
        'Musik gondang merupakan musik tradisional yang berasal dari ....',
        ['Aceh', 'Sumatera Utara', 'Sulawesi Selatan', 'Nusa Tenggara Timur'],
        'B',
        'Gondang adalah perangkat musik tradisional suku Batak dari Provinsi Sumatera Utara.',
        P
      ),
      makePg(
        sbkViiiId,
        15,
        'Alat musik kulintang yang dimainkan dengan cara dipukul berasal dari daerah ....',
        ['Jawa', 'Sulawesi', 'Riau', 'Kalimantan'],
        'B',
        'Kolintang/kulintang merupakan alat musik perkusi kayu khas Minahasa, Sulawesi Utara.',
        P
      ),
      makePg(
        sbkViiiId,
        16,
        'Alat musik ritmis memiliki fungsi utama sebagai ....',
        [
          'Penghasil melodi',
          'Pengatur tempo dan irama',
          'Penghasil harmoni lagu',
          'Pengiring vokal utama',
        ],
        'B',
        'Alat musik ritmis tidak bernada tinggi-rendah, melainkan menjaga ketukan, tempo, dan irama musik.',
        P
      ),
      makePg(
        sbkViiiId,
        17,
        'Alat musik yang hanya menghasilkan satu nada pada satu waktu disebut alat musik ....',
        ['Ritmis', 'Melodis', 'Harmonis', 'Elektronik'],
        'B',
        'Alat musik melodis seperti suling atau rekorder menghasilkan rangkaian nada tunggal untuk membentuk melodi.',
        P
      ),
      makePg(
        sbkViiiId,
        18,
        'Alat musik yang dapat dimainkan beberapa nada secara bersamaan adalah ....',
        ['Ritmis', 'Melodis', 'Harmonis', 'Perkusi'],
        'C',
        'Alat musik harmonis (misalnya gitar dan piano) mampu membunyikan akor atau beberapa nada sekaligus.',
        P
      ),
      makePg(
        sbkViiiId,
        19,
        'Berikut yang termasuk alat musik ritmis adalah ....',
        [
          'Seruling dan bonang',
          'Kendang dan rebana',
          'Gambang dan kulintang',
          'Saron dan gender',
        ],
        'B',
        'Kendang dan rebana termasuk alat musik pukul ritmis yang berfungsi menjaga irama.',
        P
      ),
      makePg(
        sbkViiiId,
        20,
        'Calung termasuk jenis alat musik tradisional berbentuk ....',
        ['Tabung', 'Bilah', 'Pencon', 'Gesek'],
        'A',
        'Calung dibuat dari ruas-ruas bambu berbentuk tabung yang dipukul untuk menghasilkan nada.',
        P
      ),
      makePg(
        sbkViiiId,
        21,
        'Alat musik yang dimainkan dengan cara dipetik dari Sumatera Utara adalah ....',
        ['Gondang', 'Hasapi', 'Taganing', 'Gong'],
        'B',
        'Hasapi adalah alat musik dawai tradisional Batak dari Sumatera Utara yang dimainkan dengan cara dipetik.',
        P
      ),
      makePg(
        sbkViiiId,
        22,
        'Alat musik yang dimainkan dengan cara dipukul dari Sumatera Utara adalah ....',
        ['Hasapi', 'Gong', 'Gitar', 'Sarune'],
        'B',
        'Gong/ogung dalam ansambel gondang Sumatera Utara dimainkan dengan cara dipukul menggunakan pemukul khusus.',
        P
      ),
      makePg(
        sbkViiiId,
        23,
        'Alat musik yang berasal dari Tapanuli di bawah ini adalah ....',
        ['Gondang', 'Gamelan', 'Pencon', 'Gromong'],
        'A',
        'Gondang merupakan warisan alat musik tradisional masyarakat Tapanuli / Batak.',
        P
      ),
      makePg(
        sbkViiiId,
        24,
        'Istilah penamaan musik yang berasal dari suku Batak Toba adalah ....',
        ['Gondang', 'Gendang', 'Drum', 'Gitar'],
        'A',
        'Dalam tradisi musik suku Batak Toba, ansambel dan sajian musik tradisional disebut Gondang.',
        P
      ),
      makePg(
        sbkViiiId,
        25,
        'Penamaan alat musik tiup yang berasal dari Tapanuli yang benar di bawah ini adalah ....',
        ['Seruling', 'Suling', 'Sruling', 'Saluing'],
        'B',
        'Suling adalah sebutan umum alat musik tiup bambu dari Tapanuli sebagaimana tercantum dalam kunci resmi.',
        P
      ),
      makePg(
        sbkViiiId,
        26,
        'Alat musik pianika adalah termasuk kelompok alat musik ....',
        ['Melodis', 'Harmonis', 'Ritmis', 'Melodis dan harmonis'],
        'D',
        'Pianika memiliki bilah tuts bernada yang dapat memainkan melodi sekaligus akor sederhana (melodis dan harmonis).',
        P
      ),
      makePg(
        sbkViiiId,
        27,
        'Alat musik rekorder termasuk kelompok alat musik ....',
        ['Melodis', 'Harmonis', 'Ritmis', 'Melodis dan ritmis'],
        'A',
        'Rekorder dimainkan satu nada pada satu waktu sehingga termasuk alat musik melodis.',
        P
      ),
      makePg(
        sbkViiiId,
        28,
        'Yang dimaksud dengan musik ansambel yang benar di bawah ini adalah ....',
        [
          'Dimainkan secara bersama-sama',
          'Dimainkan berbeda-beda',
          'Dimainkan tidak bersama',
          'Dimainkan dengan keras',
        ],
        'A',
        'Ansambel adalah penyajian musik yang dimainkan secara bersama-sama menggunakan beberapa alat musik.',
        P
      ),
      makePg(
        sbkViiiId,
        29,
        'Yang dimaksud dengan akapela dalam bernyanyi adalah ....',
        [
          'Bernyanyi tanpa iringan musik',
          'Bernyanyi tanpa suara',
          'Bernyanyi tanpa nada',
          'Bernyanyi secara diam-diam',
        ],
        'A',
        'Akapela adalah teknik bernyanyi secara solo maupun vokal grup tanpa iringan instrumen musik.',
        P
      ),
      makePg(
        sbkViiiId,
        30,
        'Yang dimaksud dengan unisono dalam bernyanyi adalah ....',
        [
          'Dinyanyikan dengan satu suara',
          'Dinyanyikan dengan 2 suara',
          'Dinyanyikan dengan 3 suara',
          'Dinyanyikan dengan 4 suara',
        ],
        'A',
        'Unisono berarti menyanyikan lagu secara bersama-sama dalam satu suara atau satu melodi pokok.',
        P
      ),
      makePg(
        sbkViiiId,
        31,
        'Dalam bernyanyi ada pembagian jenis suara, jenis suara tinggi untuk wanita disebut dengan ....',
        ['Sopran', 'Bass', 'Tenor', 'Alto'],
        'A',
        'Sopran adalah wilayah register suara tertinggi untuk penyanyi wanita.',
        P
      ),
      makePg(
        sbkViiiId,
        32,
        'Suara rendah wanita dalam bernyanyi disebut dengan suara ....',
        ['Sopran', 'Alto', 'Bass', 'Tenor'],
        'B',
        'Alto adalah jenis suara rendah pada penyanyi wanita.',
        P
      ),
      makePg(
        sbkViiiId,
        33,
        'Suara tinggi laki-laki dalam bernyanyi disebut dengan suara ....',
        ['Sopran', 'Tenor', 'Bass', 'Alto'],
        'B',
        'Tenor merupakan wilayah suara tertinggi bagi penyanyi laki-laki dewasa.',
        P
      ),
      makePg(
        sbkViiiId,
        34,
        'Dalam bernyanyi perlu penghayatan yang mendalam, hal ini disebut dengan ....',
        ['Ekspresi', 'Mimik', 'Teknik vokal', 'Materi suara'],
        'A',
        'Penghayatan terhadap isi dan jiwa lagu saat bernyanyi disebut ekspresi.',
        P
      ),
      makePg(
        sbkViiiId,
        35,
        'Ciri-ciri lagu daerah yang benar di bawah ini adalah ....',
        [
          'Berasal dari daerah setempat',
          'Berasal dari perkotaan',
          'Berasal dari pedesaan',
          'Berasal dari pegunungan',
        ],
        'A',
        'Lagu daerah lahir dan berkembang dari budaya serta bahasa daerah setempat.',
        P
      ),
      makePg(
        sbkViiiId,
        36,
        'Salah satu alasan mengapa lagu daerah bisa bertahan sampai sekarang yang benar di bawah ini adalah ....',
        [
          'Diwariskan secara turun-temurun',
          'Dinyanyikan setiap hari',
          'Dinyanyikan di setiap pesta',
          'Dinyanyikan di kamar mandi',
        ],
        'A',
        'Pelestarian secara turun-temurun dari generasi ke generasi menjaga eksistensi lagu daerah.',
        P
      ),
      makePg(
        sbkViiiId,
        37,
        'Fungsi musik dalam pertunjukan seni tari yang benar di bawah ini adalah ....',
        [
          'Pengatur irama dan tempo',
          'Pengatur pakaian',
          'Pengatur gerakan',
          'Pengatur jalan raya',
        ],
        'A',
        'Dalam seni tari, musik berperan utama mengatur ketukan, irama, serta tempo gerak penari.',
        P
      ),
      makePg(
        sbkViiiId,
        38,
        'Salah satu fungsi utama musik tradisional di Indonesia adalah sebagai sarana ....',
        [
          'Hiburan semata',
          'Komersial budaya',
          'Upacara adat dan keagamaan',
          'Pertunjukan modern',
        ],
        'C',
        'Musik tradisional Nusantara banyak difungsikan sebagai pengiring upacara adat maupun ritual keagamaan.',
        P
      ),
      makePg(
        sbkViiiId,
        39,
        'Cara memainkan alat musik angklung adalah ....',
        ['Dipetik', 'Digesek', 'Ditiup', 'Digoyangkan'],
        'D',
        'Angklung mengeluarkan bunyi ketika tabung bambunya digetarkan dengan cara digoyangkan.',
        P
      ),
      makePg(
        sbkViiiId,
        40,
        'Lagu Jali-Jali berasal dari daerah ....',
        ['Jawa Barat', 'Jawa Tengah', 'Betawi', 'Sumatera Barat'],
        'C',
        'Lagu Jali-Jali merupakan lagu rakyat yang sangat populer dari daerah Betawi (DKI Jakarta).',
        P
      ),
    ],

    // 3. PAS Bahasa Indonesia Kelas IX (40 Soal)
    [binIxId]: [
      makePg(
        binIxId,
        1,
        `${pantaiKutaiText}\n\nIde pokok teks deskripsi tersebut adalah ....`,
        [
          'Aktivitas wisatawan di Pantai Kutai',
          'Keindahan dan daya tarik Pantai Kutai',
          'Jenis pepohonan yang terdapat di Pantai Kutai',
          'Suara ombak yang terdengar di Pantai Kutai',
        ],
        'B',
        'Paragraf secara keseluruhan membahas keindahan alam Pantai Kutai dan daya tariknya bagi wisatawan.',
        P
      ),
      makePg(
        binIxId,
        2,
        `${pantaiKutaiText}\n\nTujuan penulis menggambarkan Pantai Kutai dalam teks tersebut adalah ....`,
        [
          'Mengajak pembaca menjaga kebersihan pantai',
          'Menceritakan pengalaman berlibur di pantai',
          'Memberikan gambaran tentang keindahan Pantai Kutai',
          'Menjelaskan sejarah terbentuknya Pantai Kutai',
        ],
        'C',
        'Sebagai teks deskripsi, tujuan penulis adalah melukiskan keindahan alam Pantai Kutai secara jelas.',
        P
      ),
      makePg(
        binIxId,
        3,
        `${pantaiKutaiText}\n\nKalimat yang menunjukkan penggunaan pancaindra pendengaran adalah ....`,
        [
          'Pantai ini memiliki hamparan pasir yang halus',
          'Air lautnya terlihat jernih',
          'Pepohonan di sekitar pantai menambah kesejukan',
          'Deburan ombak yang terdengar dari kejauhan membuat pengunjung merasa nyaman',
        ],
        'D',
        'Frasa "deburan ombak yang terdengar" melibatkan pancaindra pendengaran.',
        P
      ),
      makePg(
        binIxId,
        4,
        'Teks deskripsi adalah teks yang bertujuan untuk ....',
        [
          'Menceritakan suatu peristiwa secara berurutan',
          'Menggambarkan suatu objek secara jelas dan terperinci',
          'Menjelaskan langkah-langkah melakukan sesuatu',
          'Menyampaikan pendapat tentang suatu masalah',
        ],
        'B',
        'Teks deskripsi bertujuan menggambarkan objek secara jelas, spesifik, dan terperinci.',
        P
      ),
      makePg(
        binIxId,
        5,
        'Tujuan utama teks deskripsi adalah ....',
        [
          'Menghibur pembaca',
          'Memengaruhi pembaca',
          'Membuat pembaca seolah-olah melihat atau merasakan objek yang dideskripsikan',
          'Menyampaikan berita terbaru',
        ],
        'C',
        'Deskripsi mengajak pembaca seolah-olah ikut melihat, mendengar, dan merasakan langsung objek yang dipaparkan.',
        P
      ),
      makePg(
        binIxId,
        6,
        'Salah satu ciri teks deskripsi adalah ....',
        [
          'Menggunakan banyak fakta berupa angka',
          'Menggambarkan objek secara khusus dan terperinci',
          'Selalu menggunakan dialog',
          'Berisi langkah-langkah kerja',
        ],
        'B',
        'Ciri utama teks deskripsi adalah penggambaran objek secara khusus, konkret, dan terperinci.',
        P
      ),
      makePg(
        binIxId,
        7,
        'Struktur teks deskripsi yang tepat adalah ....',
        [
          'Orientasi - komplikasi - resolusi',
          'Identifikasi - deskripsi bagian - simpulan',
          'Tesis - argumentasi - penegasan ulang',
          'Tujuan - bahan - langkah-langkah',
        ],
        'B',
        'Struktur baku teks deskripsi meliputi identifikasi (gambaran umum), deskripsi bagian, dan simpulan/kesan.',
        P
      ),
      makePg(
        binIxId,
        8,
        'Bagian identifikasi dalam teks deskripsi berisi ....',
        [
          'Rincian bagian-bagian objek',
          'Kesimpulan cerita',
          'Pengenalan atau gambaran umum objek',
          'Konflik yang dialami tokoh',
        ],
        'C',
        'Bagian identifikasi berfungsi mengenalkan nama objek, lokasi, dan gambaran umum tentang hal yang dibahas.',
        P
      ),
      makePg(
        binIxId,
        9,
        'Kalimat berikut yang merupakan kalimat deskripsi adalah ....',
        [
          'Rina pergi ke sekolah pukul tujuh pagi.',
          'Pantai itu memiliki pasir putih yang lembut dan air laut berwarna biru jernih.',
          'Mereka belajar bersama di kelas.',
          'Ayah membeli buah di pasar.',
        ],
        'B',
        'Kalimat B melukiskan keadaan objek secara inderawi ("pasir putih yang lembut dan air laut berwarna biru jernih").',
        P
      ),
      makePg(
        binIxId,
        10,
        'Kata yang menunjukkan sifat atau keadaan objek adalah ....',
        ['Berlari', 'Membaca', 'Indah', 'Membawa'],
        'C',
        '"Indah" adalah kata sifat (adjektiva) yang menjelaskan keadaan suatu objek, sedangkan lainnya kata kerja.',
        P
      ),
      makePg(
        binIxId,
        11,
        '"Bunga mawar itu memiliki kelopak berwarna merah cerah dan harum semerbak."\nKalimat tersebut menggunakan indra ....',
        [
          'Penglihatan dan penciuman',
          'Pendengaran dan peraba',
          'Pengecap dan pendengaran',
          'Peraba dan pengecap',
        ],
        'A',
        '"Berwarna merah cerah" merujuk pada indra penglihatan, sedangkan "harum semerbak" merujuk pada indra penciuman.',
        P
      ),
      makePg(
        binIxId,
        12,
        'Kata "indah, luas, sejuk, harum" dalam teks deskripsi termasuk ....',
        ['Kata kerja', 'Kata sifat', 'Kata benda', 'Kata bilangan'],
        'B',
        'Keempat kata tersebut merupakan kata sifat (adjektiva) untuk melukiskan mutu atau keadaan objek.',
        P
      ),
      makePg(
        binIxId,
        13,
        'Langkah pertama dalam prosedur mencuci tangan yang benar adalah ....',
        [
          'Menggosok telapak tangan',
          'Menggosok kuku',
          'Mengeluarkan sabun',
          'Membasahi tangan dengan air bersih',
        ],
        'D',
        'Prosedur mencuci tangan selalu diawali dengan membasahi kedua tangan menggunakan air bersih mengalir.',
        P
      ),
      makePg(
        binIxId,
        14,
        `${perpusSekolahText}\n\nObjek yang dideskripsikan dalam teks tersebut adalah ....`,
        ['Ruang guru', 'Perpustakaan sekolah', 'Kelas', 'Halaman sekolah'],
        'B',
        'Keseluruhan paragraf membahas kondisi, isi, dan suasana perpustakaan sekolah.',
        P
      ),
      makePg(
        binIxId,
        15,
        `${perpusSekolahText}\n\nLetak perpustakaan adalah ....`,
        [
          'Di sebelah ruang komputer',
          'Di belakang kelas',
          'Di depan kantin',
          'Di samping lapangan',
        ],
        'A',
        'Kalimat pertama bacaan secara eksplisit menyatakan perpustakaan sekolah terletak di sebelah ruangan komputer.',
        P
      ),
      makePg(
        binIxId,
        16,
        `${perpusSekolahText}\n\nAlasan siswa senang membaca di perpustakaan adalah ....`,
        [
          'Banyak siswa di sana',
          'Tempatnya nyaman dan tenang',
          'Letaknya dekat ruang guru',
          'Banyak poster pendidikan',
        ],
        'B',
        'Kalimat terakhir menjelaskan siswa senang membaca di perpustakaan karena tempatnya nyaman dan tenang.',
        P
      ),
      makePg(
        binIxId,
        17,
        'Bacalah penggalan teks berikut!\n\nKi Hajar Dewantara berasal dari keluarga keraton Yogyakarta. Akan tetapi, ia begitu dekat dengan rakyatnya.\n\nKonjungsi yang digunakan pada teks di atas menunjukkan hubungan ....',
        ['Antarkalimat', 'Intrakalimat', 'Perbandingan', 'Pertentangan'],
        'A',
        'Kata penghubung "Akan tetapi," berada di awal kalimat untuk menghubungkan antar kalimat (konjungsi antarkalimat).',
        P
      ),
      makePg(
        binIxId,
        18,
        'Bacalah penggalan teks berikut!\n\nIwan memiliki kucing yang diberi nama Koko. Kucing itu pemberian Om Rian. Kucing ini tingkahnya lucu. Warna bulunya putih bersih. Kucing ini memiliki ekor yang panjang yang sering digerak-gerakkan.\n\nObjek yang digambarkan dalam penggalan teks deskripsi di atas adalah ....',
        ['Iwan', 'Kucing', 'Keluarga Iwan', 'Rian'],
        'B',
        'Seluruh rincian ciri fisik dan tingkah laku dalam paragraf menggambarkan kucing milik Iwan yang bernama Koko.',
        P
      ),
      makePg(
        binIxId,
        19,
        'Cermati kalimat berikut!\n(1) Warna batunya merah menyala seperti api, jika terkena sinar matahari akan menyilaukan mata.\n(2) Ayah memiliki batu akik yang sangat ia sukai.\n(3) Batu akik ini sungguh ajaib karena seakan menyala saat lampu mati.\n(4) Tidak salah jika ayah sangat suka dengan batu akik itu.\n\nUrutan kalimat di atas agar menjadi paragraf deskripsi yang padu adalah ....',
        ['(1)-(4)-(2)-(3)', '(1)-(3)-(2)-(4)', '(2)-(1)-(3)-(4)', '(2)-(3)-(4)-(1)'],
        'C',
        'Paragraf dimulai dengan pengenalan umum (2), rincian warna dan keistimewaan (1) dan (3), lalu simpulan (4).',
        P
      ),
      makePg(
        binIxId,
        20,
        `${keluargaCemaraText}\n\nIde pokok dalam teks tersebut adalah ....`,
        [
          'Deskripsi tentang keluarga',
          'Film "Keluarga Cemara"',
          'Kekuatan dan keharmonisan dalam keluarga',
          'Judul novel terkenal',
        ],
        'C',
        'Paragraf berfokus pada kekuatan, kasih sayang, dan keharmonisan yang terjalin dalam keluarga.',
        P
      ),
      makePg(
        binIxId,
        21,
        `${keluargaCemaraText}\n\nIde pendukung dalam teks tersebut adalah ....`,
        [
          'Cara mengatasi konflik dalam keluarga',
          'Kenangan indah dalam keluarga',
          'Kekuatan dan dukungan dalam keluarga',
          'Kisah seorang tokoh dalam film "Keluarga Cemara"',
        ],
        'C',
        'Kunci jawaban resmi menetapkan C sebagai gagasan pendukung yang menjelaskan saling mendukung di antara anggota keluarga.',
        P
      ),
      makePg(
        binIxId,
        22,
        'Kata ganti "kau" merupakan sudut pandang orang ....',
        ['Pertama', 'Kedua', 'Ketiga', 'Keempat'],
        'B',
        'Kata ganti "kau/kamu/engkau" merujuk pada lawan bicara sehingga termasuk sudut pandang orang kedua.',
        P
      ),
      makePg(
        binIxId,
        23,
        'Bacalah teks berikut!\nSabun pepaya sangat ramah lingkungan dan mudah dibuat. Selain itu, juga terbukti bermanfaat bagi tubuh karena dapat membantu mencerahkan kulit. Sabun ini juga dapat mengurangi munculnya bintik-bintik hitam atau bekas luka.\n\nObjek yang dideskripsikan dalam teks tersebut adalah ....',
        ['Sabun pepaya', 'Tips mencerahkan kulit', 'Bekas luka', 'Buah pepaya'],
        'A',
        'Topik utama yang dijabarkan manfaat serta keunggulannya dalam paragraf adalah sabun pepaya.',
        P
      ),
      makePg(
        binIxId,
        24,
        'Teks prosedur adalah teks yang berisi ....',
        [
          'Cerita tentang pengalaman seseorang',
          'Langkah-langkah untuk melakukan atau membuat sesuatu',
          'Pendapat penulis terhadap suatu masalah',
          'Gambaran tentang suatu tempat',
        ],
        'B',
        'Teks prosedur memuat petunjuk langkah demi langkah secara urut untuk membuat atau melakukan suatu hal.',
        P
      ),
      makePg(
        binIxId,
        25,
        'Tujuan utama teks prosedur adalah ....',
        [
          'Menghibur pembaca',
          'Menceritakan suatu peristiwa',
          'Memberikan petunjuk agar pembaca dapat melakukan sesuatu dengan benar',
          'Menjelaskan pendapat penulis',
        ],
        'C',
        'Teks prosedur disusun untuk memandu pembaca mengerjakan sesuatu secara tepat dan aman.',
        P
      ),
      makePg(
        binIxId,
        26,
        'Berikut yang termasuk contoh teks prosedur adalah ....',
        [
          'Cerita liburan ke Danau Toba',
          'Cara membuat teh manis',
          'Keindahan Pantai Parangtritis',
          'Pengalaman mengikuti lomba',
        ],
        'B',
        '"Cara membuat teh manis" berisi tahapan dan bahan untuk menghasilkan minuman sehingga termasuk teks prosedur.',
        P
      ),
      makePg(
        binIxId,
        27,
        'Salah satu ciri kebahasaan teks prosedur adalah penggunaan kata ....',
        ['Perintah', 'Sifat', 'Kiasan', 'Serapan'],
        'A',
        'Teks prosedur banyak memakai kalimat/kata perintah (imperatif) agar pembaca mengikuti instruksi.',
        P
      ),
      makePg(
        binIxId,
        28,
        'Kata berikut yang merupakan kata kerja imperatif adalah ....',
        ['Memasak', 'Masakan', 'Masaklah', 'Pemasak'],
        'C',
        'Akhiran "-lah" pada "masaklah" membentuk kata kerja perintah (imperatif).',
        P
      ),
      makePg(
        binIxId,
        29,
        'Bacalah teks berikut!\nTeks prosedur menjelaskan kegiatan yang harus dilakukan agar pembaca dapat secara tepat dan akurat mengikuti proses membuat, melakukan sesuatu pekerjaan, atau menggunakan suatu alat.\n\nPernyataan tersebut merupakan ... teks prosedur.',
        ['Tujuan', 'Uraian', 'Ciri', 'Ringkasan'],
        'A',
        'Pernyataan tersebut merumuskan tujuan utama dari teks prosedur.',
        P
      ),
      makePg(
        binIxId,
        30,
        'Struktur teks prosedur yang tepat adalah ....',
        [
          'Orientasi - konflik - resolusi',
          'Tujuan - alat dan bahan - langkah-langkah',
          'Identifikasi - deskripsi bagian',
          'Tesis - argumentasi - penegasan ulang',
        ],
        'B',
        'Struktur umum teks prosedur terdiri atas tujuan, alat dan bahan (opsional), langkah-langkah, dan penegasan ulang/penutup.',
        P
      ),
      makePg(
        binIxId,
        31,
        'Bacalah kutipan teks prosedur berikut!\n(1) Hindari makan tiga sampai 4 jam sebelum tidur, agar tidak terjadi penumpukan lemak!\n(2) Kurangi ... lemak dalam menu sehari-hari! Pilih makanan berkadar lemak rendah!\n(3) Pilihlah makanan yang dibakar, dipanggang, atau direbus!\n(4) Kurangi penggunaan margarin saat makan roti!\n\nKata serapan yang tepat untuk melengkapi bagian rumpang pada teks tersebut adalah ....',
        ['Konsumtif', 'Konserver', 'Konsumen', 'Konsumsi'],
        'D',
        'Kata serapan "konsumsi" berarti pemakaian atau asupan makanan, sehingga tepat untuk kalimat "Kurangi konsumsi lemak...".',
        P
      ),
      makePg(
        binIxId,
        32,
        'Salah satu ciri-ciri dari teks prosedur adalah ....',
        [
          'Menggunakan kata kerja sifat',
          'Gaya bahasanya rumit',
          'Menggunakan kata keterangan untuk merinci waktu, tempat, dan cara yang akurat',
          'Menggunakan kata kerja pasif',
        ],
        'C',
        'Keterangan waktu, tempat, alat, dan cara sangat penting agar setiap langkah prosedur dilaksanakan secara akurat.',
        P
      ),
      makePg(
        binIxId,
        33,
        'Struktur teks prosedur secara urut adalah ....',
        [
          'Tujuan, alat dan bahan, langkah-langkah',
          'Alat dan bahan serta langkah-langkah',
          'Pembukaan, isi, penutup',
          'Langkah-langkah, isi, dan penutup',
        ],
        'A',
        'Urutan struktur teks prosedur yang sistematis adalah tujuan diikuti alat/bahan lalu langkah-langkah pengerjaan.',
        P
      ),
      makePg(
        binIxId,
        34,
        'Tujuan dari langkah terakhir dalam teks prosedur pembuatan es kopi susu adalah ....',
        [
          'Mengaduk bahan-bahan hingga rata',
          'Mencampurkan kopi dan susu',
          'Menyajikan es kopi susu siap untuk dinikmati',
          'Mendinginkan kopi agar lebih segar',
        ],
        'C',
        'Langkah penutup prosedur pembuatan minuman bertujuan menyajikan hasil jadi yang siap dinikmati.',
        P
      ),
      makePg(
        binIxId,
        35,
        'Berikut merupakan hal-hal yang harus diperhatikan dalam membuat teks prosedur, kecuali ....',
        [
          'Menggunakan kalimat dan kata-kata yang sesuai berdasarkan karakteristik teks prosedur tersebut',
          'Bahasa yang digunakan harus disesuaikan dengan calon pembaca',
          'Urutan instruksi atau langkah dalam teks prosedur harus sistematis',
          'Menyusun teks prosedur secara utuh',
        ],
        'D',
        'Sesuai kunci jawaban resmi PAS Bahasa Indonesia Kelas IX, opsi pengecualian yang ditandai benar adalah D.',
        P
      ),
      makePg(
        binIxId,
        36,
        'Masalah dalam perkembangan alat komunikasi berdasarkan teks adalah ....',
        [
          'Semua orang memiliki akses yang sama ke alat komunikasi canggih',
          'Kesempatan untuk penelitian',
          'Kesalahan dalam perkembangan teknologi komunikasi',
          'Kesenjangan digital yang signifikan di seluruh dunia',
        ],
        'D',
        'Meskipun teknologi komunikasi maju pesat, masih terjadi kesenjangan digital dalam akses di berbagai belahan dunia.',
        P
      ),
      makePg(
        binIxId,
        37,
        'Arti kosakata "kesenjangan digital" dalam teks tersebut adalah ....',
        [
          'Perkembangan atau peningkatan dalam teknologi atau proses',
          'Divisi atau ketimpangan dalam akses dan penggunaan teknologi digital antara kelompok yang berbeda dalam masyarakat',
          'Proses menyebarkan informasi atau berita kepada orang banyak melalui media massa atau internet',
          'Proses memperoleh pengetahuan, keterampilan, atau pemahaman melalui pendidikan atau pengalaman',
        ],
        'B',
        'Kesenjangan digital merujuk pada ketimpangan akses serta pemanfaatan teknologi informasi antar kelompok masyarakat.',
        P
      ),
      makePg(
        binIxId,
        38,
        'Bacalah teks berikut!\nKelas IX F sangat bersih, tidak ada sampah berserakan atau coretan-coretan. Mereka kompak membersihkan kelasnya bersama-sama. Setiap hari mereka bergantian membersihkan kelas. Tidak heran kalau kelas mereka menjadi kelas terbersih tahun ini.\n\nKalimat perincian pada teks deskripsi di atas terdapat pada kalimat ....',
        ['Pertama', 'Kedua', 'Ketiga', 'Keempat'],
        'C',
        'Sesuai kunci jawaban resmi PAS Bahasa Indonesia Kelas IX, kalimat perincian ditetapkan pada kalimat ketiga (opsi C).',
        P
      ),
      makePg(
        binIxId,
        39,
        'Bacalah teks berikut!\nPanaskan malam atau lilin di wajan dengan api kecil sampai mencair! Jangan menggunakan api yang besar untuk menjaga kestabilan suhu kompor! Ambil malam dengan menggunakan canting! Lukislah kain putih dengan canting tersebut sesuai pola yang ada di kain!\n\nKata-kata yang bermakna perintah adalah ....',
        [
          'panaskan, mencair, menggunakan',
          'panaskan, menjaga, ambil',
          'panaskan, ambil, lukislah',
          'panaskan, lukislah, sesuai',
        ],
        'C',
        '"Panaskan", "ambil", dan "lukislah" merupakan kata kerja bermakna perintah (imperatif).',
        P
      ),
      makePg(
        binIxId,
        40,
        'Teks cerita rekon tidak dapat disamakan dengan teks cerita lainnya karena cerita lampau ....',
        [
          'Bersumber pada peristiwa sejarah atau pengalaman nyata yang benar-benar terjadi',
          'Tidak bersumber pada peristiwa sejarah yang benar-benar terjadi',
          'Mengandung nilai-nilai kemanusiaan yang patut diteladani',
          'Bersumber pada hasil imajinasi si pengarangnya',
        ],
        'A',
        'Teks rekon (recount) menyajikan peristiwa faktual di masa lampau yang benar-benar terjadi, bukan fiksi semata.',
        P
      ),
    ],

    // 4. PAS Bahasa Indonesia Kelas VII (40 Soal)
    [binViiId]: [
      makePg(
        binViiId,
        1,
        'Unsur intrinsik yang berhubungan dengan urutan kejadian dalam cerita disebut ....',
        ['Latar', 'Tokoh', 'Alur', 'Amanat'],
        'C',
        'Alur (plot) adalah rangkaian peristiwa atau urutan kejadian yang membentuk jalannya cerita.',
        P
      ),
      makePg(
        binViiId,
        2,
        'Penulisan judul teks prosedur sesuai ejaan Bahasa Indonesia yang benar adalah ....',
        [
          'Cara mudah Membuat Nasi Goreng Kampung',
          'cara mudah membuat donat kentang',
          'Cara mudah membuat DONAT KENTANG',
          'Cara Mudah Membuat Nasi Goreng Kampung',
        ],
        'D',
        'Sesuai PUEBI/EYD, setiap kata pada judul ditulis diawali huruf kapital (kecuali kata tugas di tengah judul).',
        P
      ),
      makePg(
        binViiId,
        3,
        `${pantunSusunVii}\n\nSusunan pantun di atas yang benar adalah ....`,
        [
          'Jangan lupa membawa tali / Pasti sukses di masa depan nanti / Naik perahu ke Pulau Bakar / Jika kita rajin belajar',
          'Jangan lupa membawa tali / Jika kita rajin belajar / Pasti sukses di masa depan nanti / Naik perahu ke Pulau Bakar',
          'Naik perahu ke Pulau Bakar / Jangan lupa membawa tali / Jika kita rajin belajar / Pasti sukses di masa depan nanti',
          'Jika kita rajin belajar / Naik perahu ke Pulau Bakar / Jangan lupa membawa tali / Pasti sukses di masa depan nanti',
        ],
        'C',
        'Pantun bersajak a-b-a-b dengan baris 1-2 sampiran ("Pulau Bakar" / "tali") dan baris 3-4 isi ("rajin belajar" / "masa depan nanti").',
        P
      ),
      makePg(
        binViiId,
        4,
        'Yang merupakan unsur intrinsik dalam sebuah cerita ....',
        [
          'Tema, judul, penerbit',
          'Latar, alur, penokohan',
          'Tokoh, penerbit, sudut pandang',
          'Judul, amanat, penokohan',
        ],
        'B',
        'Latar, alur, dan penokohan termasuk unsur pembangun dari dalam karya sastra (unsur intrinsik). Penerbit adalah unsur ekstrinsik.',
        P
      ),
      makePg(
        binViiId,
        5,
        'Teks yang berisi petunjuk atau langkah-langkah untuk melakukan sesuatu disebut ....',
        ['Teks deskripsi', 'Teks prosedur', 'Teks eksposisi', 'Cerita rakyat'],
        'B',
        'Teks prosedur menjelaskan langkah-langkah terstruktur untuk melakukan kegiatan atau membuat produk.',
        P
      ),
      makePg(
        binViiId,
        6,
        'Ciri bahasa teks prosedur sebagai berikut:\n1. Kalimat yang mengandung perintah.\n2. Menggunakan kata baku.\n3. Menggunakan kata tanya.\n4. Bersifat objektif.\n\nYang termasuk ciri bahasa teks prosedur adalah ....',
        ['1 dan 2', '2 dan 3', '3 dan 4', '1 dan 3'],
        'A',
        'Teks prosedur ditandai penggunaan kalimat perintah (imperatif) dan bahasa/kata yang baku serta jelas.',
        P
      ),
      makePg(
        binViiId,
        7,
        `${nenekIkanVii}\n\nKeajaiban yang dimunculkan dalam cerita tersebut adalah ....`,
        [
          'Seekor ikan yang menggelepar-gelepar kekurangan air',
          'Seekor ikan yang ditangkap oleh seorang nenek tua',
          'Seekor ikan yang dapat berbicara',
          'Seekor ikan yang dapat berubah menjadi manusia',
        ],
        'C',
        'Ciri cerita fantasi/keajaiban pada kutipan tersebut ditunjukkan oleh tokoh ikan yang bisa berbicara kepada sang nenek.',
        P
      ),
      makePg(
        binViiId,
        8,
        `${nenekIkanVii}\n\nKesimpulan isi cerita di atas adalah ....`,
        [
          'Manusia dan ikan sama-sama makhluk ciptaan Tuhan',
          'Nenek tua menolong ikan. Nenek tua pun senang karena kebaikannya selama ini membuahkan hasil',
          'Nenek tua menolong ikan. Ikan membalas jasa nenek tua yang telah menolongnya dengan memberikan emas',
          'Nenek mengambil ikan dan dibawa ke tempat berair',
        ],
        'C',
        'Ringkasan peristiwa utama mencakup pertolongan tulus nenek kepada ikan dan balasan emas dari ikan tersebut.',
        P
      ),
      makePg(
        binViiId,
        9,
        'Struktur teks prosedur dengan urutan yang benar adalah ....',
        [
          'Pembuka, Material, Penutup',
          'Pembuka, Alat dan Bahan',
          'Tujuan, Langkah-Langkah, Material, Kesimpulan',
          'Tujuan, Alat dan Bahan, Langkah-Langkah, Kesimpulan',
        ],
        'D',
        'Struktur teks prosedur tersusun dari bagian tujuan, alat dan bahan, langkah-langkah pelaksanaan, hingga kesimpulan/penutup.',
        P
      ),
      makePg(
        binViiId,
        10,
        'Bacalah teks prosedur berikut!\n(1) Tutup kembali bagian yang sudah dibuka.\n(2) Buka tutup bagian belakang.\n(3) Tekan tombol dengan baik.\n(4) Masukkan baterai dengan kepala ke arah depan semuanya.\n\nUrutan penggunaan lampu senter secara tepat adalah ....',
        ['(1)-(2)-(3)-(4)', '(2)-(4)-(1)-(3)', '(3)-(2)-(4)-(1)', '(4)-(3)-(1)-(2)'],
        'B',
        'Langkah yang logis adalah membuka tutup belakang (2), memasukkan baterai (4), menutup kembali (1), lalu menekan tombol (3).',
        P
      ),
      makePg(
        binViiId,
        11,
        `${pantunSahabatVii}\n\nTema pantun tersebut adalah ....`,
        ['Persahabatan', 'Perjuangan', 'Kekeluargaan', 'Percintaan'],
        'A',
        'Baris isi "Tapi aku bangga jadi sahabatmu" menegaskan bahwa pantun bertema persahabatan.',
        P
      ),
      makePg(
        binViiId,
        12,
        'Yang termasuk kata kerja imperatif (perintah) berikut ini adalah ....',
        [
          'saringan, berlangsung, dan mencapai',
          'mencapai, berlangsung, dan menghilangkan',
          'tambahkan, panaskan, masukkan',
          'pemanasan, masukkan, dan mencapai',
        ],
        'C',
        'Tambahkan, panaskan, dan masukkan seluruhnya berakhiran "-kan" yang menyatakan instruksi/perintah.',
        P
      ),
      makePg(
        binViiId,
        13,
        'Kalimat berikut yang menggunakan kata penghubung waktu ditunjukkan oleh ....',
        [
          'Campurkan tepung takoyaki dengan air dan telur dalam sebuah mangkuk.',
          'Masukkan potongan gurita ke dalam setiap cetakan yang sudah berisi adonan.',
          'Tambahkan saus takoyaki dan katsuobushi di atas takoyaki sebelum disajikan.',
          'Setelah adonan setengah matang, balik takoyaki agar bentuknya menjadi bulat.',
        ],
        'D',
        'Konjungsi "Setelah" di awal kalimat D merupakan kata penghubung penanda urutan waktu.',
        P
      ),
      makePg(
        binViiId,
        14,
        'Cermati kutipan teks berikut!\nSeekor gagak terbang berputar-putar di sebuah taman. Rupanya ia sedang mencari air. Gagak itu kehausan. [...], gagak itu belum juga menemukan air. Gagak itu tidak putus asa. Ia terus berputar-putar mengelilingi taman hingga akhirnya menemukan sebuah tempat berisi air.\n\nKonjungsi yang tepat untuk melengkapi kutipan cerita fantasi tersebut adalah ....',
        ['Oleh karena itu', 'Meskipun begitu', 'Akan tetapi', 'Dengan demikian'],
        'C',
        'Kalimat membutuhkan konjungsi antarkalimat bermakna pertentangan ("Akan tetapi,").',
        P
      ),
      makePg(
        binViiId,
        15,
        'Bacalah kutipan cerita berikut!\nNano, si Anak Rembulan, berangkat sendiri berlibur ke Wlingi, tempat tinggal Mbah Sastro. Ia selalu suka liburan di sana karena ia bisa bersepeda keliling Wlingi dan bermandi-mandi di Sungai Lekso yang menyegarkan.\n\nLatar tempat yang tergambar pada teks cerita fantasi tersebut adalah ....',
        ['Wlingi', 'Tempat liburan di desa', 'Sungai Lekso', 'Tempat tinggal Mbah Sastro'],
        'A',
        'Tempat utama tujuan berlibur Nano yang disebut berulang dalam kutipan adalah Wlingi.',
        P
      ),
      makePg(
        binViiId,
        16,
        'Salah satu ciri puisi rakyat berupa gurindam adalah ....',
        [
          'Baris pertama sampiran, baris kedua isi',
          'Baris pertama sebab, baris kedua isi',
          'Baris pertama isi, baris kedua isi',
          'Baris pertama sebab, baris kedua akibat',
        ],
        'D',
        'Gurindam terdiri atas dua baris dalam satu bait: baris pertama berisi soal/sebab dan baris kedua berisi jawaban/akibat.',
        P
      ),
      makePg(
        binViiId,
        17,
        'Bacalah kutipan teks berikut!\nMengarungi Sungai Maron dengan perahu memberi suasana menyerupai di Sungai Amazon. Bagian kanan dan kiri dihiasi pepohonan, termasuk pohon kelapa yang tumbuh tinggi berjajar dan semak yang rimbun.\n\nTeks deskripsi tersebut disajikan berdasarkan indra ....',
        ['Perasaan', 'Penglihatan', 'Penciuman', 'Pendengaran'],
        'B',
        'Gambaran pepohonan berjajar, pohon kelapa tinggi, dan semak rimbun ditangkap melalui indra penglihatan.',
        P
      ),
      makePg(
        binViiId,
        18,
        'Pertama, kedua, selanjutnya, berikutnya, lalu, merupakan contoh dari ....',
        ['Tujuan', 'Konjungsi urutan', 'Verba', 'Struktur'],
        'B',
        'Kata-kata tersebut berfungsi mengurutkan tahapan kegiatan sehingga disebut konjungsi urutan.',
        P
      ),
      makePg(
        binViiId,
        19,
        'Kata yang bermakna perintah adalah ....',
        ['dicuci', 'telah', 'letakkan', 'paling'],
        'C',
        '"Letakkan" adalah kata kerja imperatif yang meminta seseorang menaruh sesuatu.',
        P
      ),
      makePg(
        binViiId,
        20,
        'Perhatikan kalimat berikut!\n"Sebaiknya, cuci buah sebelum dikupas kulitnya."\nKalimat tersebut merupakan kalimat ....',
        ['Perintah', 'Berita', 'Tanya', 'Saran'],
        'D',
        'Penggunaan kata "Sebaiknya," menandakan kalimat anjuran atau saran.',
        P
      ),
      makePg(
        binViiId,
        21,
        'Kalimat berikut yang menyatakan perintah, kecuali ....',
        [
          'Rebus ayam hingga mengeluarkan kaldu',
          'Campur pewarna ke dalam adonan',
          'Sebaiknya, diamkan adonan selama satu jam agar mengembang maksimal',
          'Panaskan minyak untuk menggoreng',
        ],
        'C',
        'Kalimat C diawali "Sebaiknya," sehingga merupakan kalimat saran, bukan kalimat perintah langsung.',
        P
      ),
      makePg(
        binViiId,
        22,
        '"Cara Menggunakan Kartu ATM" dapat dikategorikan dalam jenis teks prosedur ....',
        [
          'Cara menggunakan suatu alat',
          'Membuat sesuatu',
          'Menghasilkan sesuatu',
          'Memandu cara melakukan sebuah kegiatan',
        ],
        'A',
        'Teks tersebut menjelaskan tata cara mengoperasikan sebuah perangkat/alat (kartu & mesin ATM).',
        P
      ),
      makePg(
        binViiId,
        23,
        'Ciri utama dari teks prosedur adalah ....',
        ['Memuat dialog', 'Memuat opini', 'Memuat khayalan', 'Memuat instruksi'],
        'D',
        'Teks prosedur selalu memuat instruksi atau langkah petunjuk agar pembaca berhasil melakukan suatu tindakan.',
        P
      ),
      makePg(
        binViiId,
        24,
        'Bagian dalam struktur teks prosedur yang selalu ada adalah ....',
        ['Tujuan', 'Alat dan bahan', 'Langkah-langkah', 'Penutup'],
        'C',
        'Meskipun bagian alat/bahan dan penutup bersifat opsional pada prosedur tertentu, langkah-langkah wajib ada.',
        P
      ),
      makePg(
        binViiId,
        25,
        'Pengertian teks prosedur adalah ....',
        [
          'Teks yang mengandung struktur tujuan dan langkah-langkah',
          'Teks yang menjelaskan sesuatu berisi langkah-langkah atau tahapan untuk melakukan suatu hal secara berurutan',
          'Teks yang menjelaskan suatu hal yang menggunakan struktur',
          'Teks yang mengandung tujuan dan struktur untuk melakukan sesuatu hal yang memiliki alat dan bahan',
        ],
        'B',
        'Teks prosedur memaparkan tahapan atau langkah secara berurutan guna melakukan/membuat suatu hal.',
        P
      ),
      makePg(
        binViiId,
        26,
        'Bacalah penggalan teks prosedur berikut!\n"Siapkan 200 gram gula aren, 500 ml air, dan panci kecil. Rebus gula aren bersama air dengan api kecil hingga larut dan mendidih."\n\nPenggalan teks tersebut termasuk ke dalam bagian struktur teks prosedur, yaitu ....',
        [
          'Tujuan dan penutup',
          'Alat/bahan dan langkah-langkah',
          'Penutup dan saran',
          'Orientasi dan komplikasi',
        ],
        'B',
        'Kalimat pertama merinci bahan serta alat, sedangkan kalimat kedua berisi instruksi pengerjaan (langkah-langkah).',
        P
      ),
      makePg(
        binViiId,
        27,
        'Kalimat manakah yang termasuk kalimat imperatif (perintah) dalam teks prosedur?',
        [
          'Kopi Sidikalang memiliki aroma khas yang kuat.',
          'Mengapa air harus direbus hingga mendidih?',
          'Aduk adonan secara perlahan hingga merata.',
          'Proses pembuatan kue ini memakan waktu sekitar 45 menit.',
        ],
        'C',
        '"Aduk adonan secara perlahan hingga merata." diawali verba perintah "Aduk".',
        P
      ),
      makePg(
        binViiId,
        28,
        'Perhatikan ciri-ciri puisi rakyat berikut!\n1. Terdiri atas 4 baris dalam satu bait.\n2. Bersajak a-a-a-a.\n3. Semua baris merupakan isi.\n4. Berasal dari Arab.\n\nCiri-ciri di atas merupakan karakteristik dari ....',
        ['Syair', 'Pantun', 'Gurindam', 'Karmina'],
        'A',
        'Syair berasal dari tradisi kesusastraan Arab, terdiri dari 4 baris bersajak a-a-a-a yang seluruhnya merupakan isi.',
        P
      ),
      makePg(
        binViiId,
        29,
        'Perhatikan bait pantun berikut!\n(1) Gigi kancil lari dikejar,\n(2) Rusa melompat ke dalam semak.\n(3) Dari kecil rajin belajar,\n(4) Selesai besar senanglah emak.\n\nBagian sampiran pada pantun di atas ditunjukkan oleh baris ....',
        ['(1) dan (3)', '(2) dan (4)', '(1) dan (2)', '(3) dan (4)'],
        'C',
        'Dalam pantun empat baris, dua baris awal yakni baris (1) dan (2) selalu merupakan sampiran.',
        P
      ),
      makePg(
        binViiId,
        30,
        'Perhatikan daftar berikut!\n1. Blender\n2. 2 buah pisang ambon\n3. Pisau dapur\n4. 200 ml susu cair\n5. Sendok makan\n6. Es batu secukupnya\n\nBerdasarkan daftar di atas, yang termasuk ke dalam kategori bahan untuk membuat smoothie pisang adalah nomor ....',
        ['1), 3), dan 5)', '1), 2), dan 4)', '2), 4), dan 6)', '3), 5), dan 6)'],
        'C',
        'Nomor 1, 3, dan 5 adalah alat, sedangkan 2 (pisang ambon), 4 (susu cair), dan 6 (es batu) merupakan bahan.',
        P
      ),
      makePg(
        binViiId,
        31,
        'Perhatikan kalimat berikut!\n"Saya akan pergi ke perpustakaan sebentar," kata Budi.\n\nKalimat tersebut termasuk kalimat ....',
        ['Tidak langsung', 'Langsung', 'Campuran', 'Penjelasan'],
        'B',
        'Adanya tanda petik ganda yang mengutip ucapan asli penutur menandakan kalimat langsung.',
        P
      ),
      makePg(
        binViiId,
        32,
        'Ciri-ciri kalimat tidak langsung adalah ....',
        [
          'Menggunakan tanda kutip, intonasi tinggi, dan tidak ada kata penghubung',
          'Tidak menggunakan tanda kutip, ada kata penghubung "bahwa", dan ada perubahan kata ganti',
          'Menggunakan tanda kutip, kalimat berdiri sendiri, dan tidak berubah kata',
          'Tidak ada perubahan kata, selalu menggunakan kata "katanya", dan tidak ada kata penghubung',
        ],
        'B',
        'Kalimat tidak langsung disampaikan ulang tanpa tanda kutip, sering disertai konjungsi "bahwa", serta menyesuaikan kata ganti orang.',
        P
      ),
      makePg(
        binViiId,
        33,
        'Teks prosedur berbentuk grafis utamanya menyampaikan langkah-langkah dengan bantuan ....',
        [
          'Hanya tulisan yang panjang',
          'Gambar, ikon, atau simbol',
          'Rekaman suara',
          'Cerita pendek',
        ],
        'B',
        'Teks prosedur grafis memadukan teks singkat dengan elemen visual berupa gambar, ikon, atau simbol.',
        P
      ),
      makePg(
        binViiId,
        34,
        'Berikut ini merupakan keuntungan menggunakan teks prosedur berbentuk gambar/grafis, kecuali ....',
        [
          'Lebih mudah dipahami dengan cepat',
          'Lebih menarik perhatian',
          'Dapat dipahami oleh orang yang kurang bisa membaca tulisan',
          'Selalu lebih panjang penjelasannya daripada teks biasa',
        ],
        'D',
        'Prosedur grafis justru lebih ringkas daripada uraian teks biasa, bukan lebih panjang.',
        P
      ),
      makePg(
        binViiId,
        35,
        'Perhatikan ciri-ciri berikut:\n1. Menggabungkan gambar dan tulisan singkat\n2. Langkah-langkah disusun secara berurutan\n3. Penjelasan dilakukan hanya dengan tulisan yang panjang\n\nYang merupakan ciri teks prosedur berbentuk gambar/grafis adalah ....',
        ['1 dan 2', '1 dan 3', '2 dan 3', 'Semua benar'],
        'A',
        'Prosedur grafis memadukan gambar dan teks singkat (1) secara berurutan (2).',
        P
      ),
      makePg(
        binViiId,
        36,
        'Urutan struktur yang benar dalam menyusun teks prosedur adalah ....',
        [
          'Tujuan → Alat dan Bahan → Langkah-langkah → Penutup/Saran',
          'Langkah-langkah → Tujuan → Alat dan Bahan → Penutup',
          'Alat dan Bahan → Tujuan → Langkah-langkah → Penutup',
          'Tujuan → Langkah-langkah → Alat dan Bahan → Penutup',
        ],
        'A',
        'Susunan baku dimulai dari Tujuan, lalu Alat dan Bahan, dilanjutkan Langkah-langkah, dan diakhiri Penutup/Saran.',
        P
      ),
      makePg(
        binViiId,
        37,
        'Kalimat yang tepat digunakan dalam teks prosedur adalah ....',
        [
          'Kamu sebaiknya menuangkan air pelan-pelan saja',
          'Tuangkan air ke dalam wadah secara perlahan',
          'Saya menyarankan untuk menuangkan air perlahan',
          'Mungkin tuangkan air agak pelan',
        ],
        'B',
        'Kalimat prosedur harus lugas, efektif, dan berbentuk perintah langsung seperti "Tuangkan air ke dalam wadah secara perlahan".',
        P
      ),
      makePg(
        binViiId,
        38,
        'Teks prosedur kompleks adalah teks yang berisi cara melakukan sesuatu yang disajikan secara ....',
        [
          'Singkat dan sederhana',
          'Lengkap, terperinci, dan memiliki aturan yang ketat',
          'Hanya berupa urutan langkah tanpa penjelasan',
          'Menggunakan cerita dan kiasan',
        ],
        'B',
        'Prosedur kompleks terdiri atas banyak langkah beserta sub-langkah serta ketentuan syarat yang terperinci.',
        P
      ),
      makePg(
        binViiId,
        39,
        'Perhatikan contoh berikut!\n1. Cara mengurus perpanjangan SIM\n2. Cara membuat nasi goreng sederhana\n3. Cara mendaftar sekolah\n4. Cara memasak air\n\nYang termasuk contoh teks prosedur kompleks adalah ....',
        ['1 dan 2', '1 dan 3', '2 dan 4', 'Semua benar'],
        'B',
        'Mengurus perpanjangan SIM (1) dan mendaftar sekolah (3) memiliki banyak persyaratan dan tahapan administratif yang ketat.',
        P
      ),
      makePg(
        binViiId,
        40,
        'Pernyataan yang benar mengenai perbedaan teks prosedur protokol dengan prosedur biasa adalah ....',
        [
          'Protokol langkahnya harus berurutan ketat, prosedur biasa tidak',
          'Protokol langkahnya bisa diubah urutannya, prosedur sederhana harus berurutan',
          'Protokol selalu lebih singkat dari prosedur sederhana',
          'Tidak ada perbedaan di antara keduanya',
        ],
        'B',
        'Pada teks prosedur protokol, urutan langkah lebih fleksibel selama tujuan akhirnya tetap tercapai.',
        P
      ),
    ],
  };
}
