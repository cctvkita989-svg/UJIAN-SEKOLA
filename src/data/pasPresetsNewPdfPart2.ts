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

export function buildPasNewPdfQuestionsPart2(): Record<string, Question[]> {
  const tikViiId = 'pas-draft-h5-tik-vii';
  const matViiiId = 'pas-draft-h2-mat-viii';
  const ipsViiiId = 'pas-draft-h2-ips-viii';
  const ppknViiiId = 'pas-draft-h1-ppkn-viii';
  const P = 2.5; // 40 soal x 2.5 = 100
  const P9 = 10; // 30 soal x 10 = 300 (dinormalisasi ke skala 100)

  return {
    // 5. PAS Informatika Kelas VII (40 Soal)
    [tikViiId]: [
      makePg(
        tikViiId,
        1,
        'Tahapan berpikir komputasional melatih kalian untuk berpikir ....',
        ['cepat dan asal', 'pasif dan menunggu', 'kritis dan teliti', 'bebas tanpa aturan'],
        'C',
        'Berpikir komputasional membiasakan siswa menganalisis persoalan secara kritis, logis, dan teliti.',
        P
      ),
      makePg(
        tikViiId,
        2,
        'Tujuan utama dari algoritma adalah ....',
        [
          'menyelesaikan masalah',
          'menghias tulisan',
          'membuat pekerjaan menjadi lebih lama',
          'menambah jumlah langkah',
        ],
        'A',
        'Algoritma disusun sebagai urutan langkah logis untuk menyelesaikan suatu masalah secara sistematis.',
        P
      ),
      makePg(
        tikViiId,
        3,
        'Perintah dalam pemrograman ditulis menggunakan bahasa ....',
        ['sehari-hari', 'pemrograman', 'isyarat', 'gambar'],
        'B',
        'Instruksi yang dieksekusi komputer ditulis dengan aturan sintaks bahasa pemrograman.',
        P
      ),
      makePg(
        tikViiId,
        4,
        'Algoritma membantu menyelesaikan masalah secara sistematis dengan cara ....',
        [
          'mengabaikan masalah yang sulit',
          'menyelesaikan masalah sekaligus',
          'menghapus bagian yang rumit',
          'memecah masalah menjadi langkah sederhana',
        ],
        'D',
        'Dengan algoritma, persoalan dipecah menjadi urutan langkah sederhana dan terstruktur.',
        P
      ),
      makePg(
        tikViiId,
        5,
        'Contoh kegiatan yang menggunakan algoritma sekuensial adalah ....',
        [
          'menyalakan komputer',
          'bermain game',
          'memilih menu makanan',
          'menjawab soal pilihan ganda',
        ],
        'A',
        'Menyalakan komputer dilakukan lewat urutan langkah berurutan yang tetap (sekuensial).',
        P
      ),
      makePg(
        tikViiId,
        6,
        'Dalam algoritma perulangan, perulangan akan terus berjalan selama ....',
        [
          'komputer menyala',
          'langkah tidak berubah',
          'kondisi atau batas masih terpenuhi',
          'pengguna menginginkannya',
        ],
        'C',
        'Struktur perulangan (loop) mengeksekusi instruksi berulang kali selama kondisi penghentiannya masih terpenuhi.',
        P
      ),
      makePg(
        tikViiId,
        7,
        'Pseudocode adalah notasi algoritma yang ....',
        [
          'ditulis dengan bahasa pemrograman yang rumit',
          'digunakan setelah program selesai',
          'hanya bisa dipahami oleh komputer',
          'ditulis dengan bahasa manusia yang terstruktur',
        ],
        'D',
        'Pseudocode merupakan kode semu yang memakai bahasa manusia terstruktur menyerupai logika kode program.',
        P
      ),
      makePg(
        tikViiId,
        8,
        'Berikut ini yang merupakan kelebihan diagram alir (flowchart) adalah ....',
        [
          'sulit dipahami oleh pemula',
          'menyajikan algoritma dalam bentuk visual',
          'tidak memiliki urutan langkah',
          'hanya dapat digunakan oleh programmer',
        ],
        'B',
        'Flowchart memudahkan pembacaan alur logika karena divisualisasikan dengan simbol dan panah arah.',
        P
      ),
      makePg(
        tikViiId,
        9,
        'Notasi deskriptif sangat cocok digunakan oleh ....',
        [
          'programmer profesional',
          'pemula yang baru mempelajari algoritma',
          'komputer secara langsung',
          'ahli matematika',
        ],
        'B',
        'Notasi deskriptif memakai kalimat sehari-hari sehingga ramah bagi pemula yang baru belajar algoritma.',
        P
      ),
      makePg(
        tikViiId,
        10,
        'Satuan data terkecil dalam komputer disebut ....',
        ['Bit', 'Byte', 'Kilobyte', 'Megabyte'],
        'A',
        'Bit (binary digit: 0 atau 1) merupakan satuan informasi paling kecil di dalam sistem komputer.',
        P
      ),
      makePg(
        tikViiId,
        11,
        'Urutan satuan data di komputer dari yang terkecil hingga terbesar adalah ....',
        [
          'Bit, Byte, Kilobyte, Megabyte, Gigabyte, Terabyte',
          'Byte, Bit, Kilobyte, Megabyte, Terabyte, Gigabyte',
          'Bit, Byte, Megabyte, Kilobyte, Gigabyte, Terabyte',
          'Byte, Kilobyte, Bit, Megabyte, Gigabyte, Terabyte',
        ],
        'A',
        'Urutan naik kapasitas data komputer adalah Bit → Byte → KB → MB → GB → TB.',
        P
      ),
      makePg(
        tikViiId,
        12,
        'Analisis data dilakukan agar data ....',
        [
          'bisa dicetak di kertas',
          'bisa memberikan informasi yang bermakna',
          'bisa dihapus',
          'bisa dijadikan cerita fiksi',
        ],
        'B',
        'Analisis mengubah data mentah menjadi informasi yang berguna untuk pengambilan keputusan.',
        P
      ),
      makePg(
        tikViiId,
        13,
        'Aktivitas berikut yang termasuk interpretasi data adalah ....',
        [
          'menentukan pola dari data grafik jumlah murid hadir',
          'menulis ulang angka mentah dari tabel',
          'menggambar papan tulis',
          'membaca buku cerita',
        ],
        'A',
        'Interpretasi data berarti membaca makna, tren, atau pola dari tampilan data/grafik.',
        P
      ),
      makePg(
        tikViiId,
        14,
        'Kegiatan menyusun data agar lebih teratur dan mudah dianalisis disebut ....',
        ['pengumpulan data', 'pengolahan data', 'penghapusan data', 'interpretasi data'],
        'B',
        'Pengolahan data menata, merapikan, dan menghitung data mentah sebelum ditarik kesimpulan.',
        P
      ),
      makePg(
        tikViiId,
        15,
        'Pada aplikasi pengolahan lembar kerja, fitur untuk menyajikan informasi dalam bentuk grafik atau diagram berguna untuk ....',
        [
          'menyembunyikan data',
          'membuat data lebih menarik dan mudah dipahami',
          'menyalin data ke Word',
          'menghapus semua data',
        ],
        'B',
        'Visualisasi grafik dan diagram memudahkan pembaca melihat perbandingan serta tren data secara cepat.',
        P
      ),
      makePg(
        tikViiId,
        16,
        'Microsoft Excel dapat menampilkan data dalam bentuk ....',
        ['grafik atau diagram', 'video animasi', 'audio interaktif', 'teks biasa tanpa tabel'],
        'A',
        'Selain tabel angka, Excel memiliki fitur Chart untuk mengubah data menjadi grafik atau diagram.',
        P
      ),
      makePg(
        tikViiId,
        17,
        'Satu file Excel bisa memiliki banyak lembar (worksheet). Hal ini berguna untuk ....',
        [
          'menyimpan berbagai kategori data dalam satu file',
          'membuat presentasi interaktif',
          'mengedit gambar dan foto',
          'menyimpan data sebagai PDF',
        ],
        'A',
        'Multi-worksheet memudahkan pengelompokan beberapa kategori atau bulan data di dalam satu workbook.',
        P
      ),
      makePg(
        tikViiId,
        18,
        'Cell di Excel dapat berisi semua jenis data berikut, kecuali ....',
        ['teks', 'angka', 'rumus', 'video'],
        'D',
        'Sel pada spreadsheet umumnya menyimpan teks (label), angka (value), tanggal, atau rumus/fungsi, bukan pemutar video langsung.',
        P
      ),
      makePg(
        tikViiId,
        19,
        'Konten berbentuk teks biasanya digunakan untuk ....',
        [
          'menyampaikan informasi melalui kata-kata tertulis',
          'menampilkan gambar atau diagram',
          'menyampaikan informasi melalui suara',
          'menyajikan informasi dalam bentuk video',
        ],
        'A',
        'Konten teks menyampaikan gagasan dan keterangan secara tertulis melalui rangkaian kata dan kalimat.',
        P
      ),
      makePg(
        tikViiId,
        20,
        'Fitur pencarian teks (search) pada e-book berguna untuk ....',
        [
          'menyalin seluruh isi buku',
          'menemukan kata, frasa, atau topik tertentu dengan cepat',
          'mencetak buku secara otomatis',
          'menghapus teks yang tidak perlu',
        ],
        'B',
        'Fitur Find/Search langsung melompat ke halaman yang memuat kata kunci yang dicari pembaca.',
        P
      ),
      makePg(
        tikViiId,
        21,
        'Pengolahan konten digital bertujuan untuk ....',
        [
          'menyusun informasi agar lebih menarik, jelas, dan mudah dipahami',
          'menghapus semua informasi yang ada',
          'menyimpan data tanpa pengolahan',
          'membaca buku secara manual',
        ],
        'A',
        'Pengolahan konten digital menata teks, gambar, maupun data agar tampil jelas dan informatif.',
        P
      ),
      makePg(
        tikViiId,
        22,
        'Kelebihan menyimpan konten di Cloud adalah ....',
        [
          'konten hanya bisa dibaca di satu perangkat',
          'konten dapat diakses dari berbagai perangkat yang terhubung internet',
          'konten tidak bisa dibagikan',
          'cloud hanya untuk gambar saja',
        ],
        'B',
        'Penyimpanan awan (Cloud) memungkinkan sinkronisasi dan akses lintas perangkat kapan saja lewat internet.',
        P
      ),
      makePg(
        tikViiId,
        23,
        'Keuntungan menggunakan bookmark dibanding download adalah ....',
        [
          'tidak memerlukan ruang penyimpanan di perangkat',
          'bisa digunakan tanpa internet',
          'membuat salinan offline konten',
          'mengubah teks menjadi video',
        ],
        'A',
        'Bookmark hanya menandai alamat URL di peramban sehingga tidak membebani memori penyimpanan perangkat.',
        P
      ),
      makePg(
        tikViiId,
        24,
        'Sumber informasi berkualitas biasanya berasal dari ....',
        [
          'situs resmi, institusi pendidikan, jurnal ilmiah, atau portal berita terpercaya',
          'blog pribadi tanpa referensi',
          'media sosial acak',
          'forum komentar tanpa moderasi',
        ],
        'A',
        'Informasi tepercaya bersumber dari lembaga resmi, universitas, publikasi ilmiah, atau media kredibel.',
        P
      ),
      makePg(
        tikViiId,
        25,
        'Memeriksa sumber atau situs web bertujuan untuk ....',
        [
          'mengetahui warna latar halaman web',
          'menentukan apakah konten akurat, terstruktur, dan dapat dipercaya',
          'menambahkan jumlah halaman yang dikunjungi',
          'membuat artikel terlihat lebih panjang',
        ],
        'B',
        'Verifikasi sumber melindungi pembaca dari berita palsu (hoaks) dengan menguji akurasi dan kredibilitasnya.',
        P
      ),
      makePg(
        tikViiId,
        26,
        'Langkah pertama yang dilakukan dalam berpikir komputasional adalah ....',
        [
          'memahami masalah yang dihadapi',
          'menyusun langkah penyelesaian',
          'langsung mencari jawaban',
          'mengenali pola',
        ],
        'A',
        'Sebelum merancang solusi atau algoritma, seseorang harus memahami persoalan yang hendak diselesaikan terlebih dahulu.',
        P
      ),
      makePg(
        tikViiId,
        27,
        'Mempelajari algoritma dapat melatih seseorang untuk berpikir ....',
        ['cepat dan ceroboh', 'acak dan bebas', 'santai tanpa aturan', 'teratur dan sistematis'],
        'D',
        'Algoritma menuntut ketertiban urutan langkah sehingga mengasah cara berpikir teratur dan sistematis.',
        P
      ),
      makePg(
        tikViiId,
        28,
        'Agar algoritma dapat dijalankan dengan baik, setiap langkah harus ....',
        [
          'panjang dan rumit',
          'jelas dan mudah dipahami',
          'dibuat sebanyak mungkin',
          'ditulis dengan bahasa asing',
        ],
        'B',
        'Langkah algoritma tidak boleh ambigu, melainkan harus jelas, tegas, dan dapat dijalankan.',
        P
      ),
      makePg(
        tikViiId,
        29,
        'Jika langkah pemrograman tidak logis, maka ....',
        [
          'program berjalan lebih cepat',
          'komputer tetap bekerja dengan benar',
          'program tidak berjalan sesuai keinginan',
          'tidak berpengaruh apa pun pada hasil',
        ],
        'C',
        'Kesalahan logika algoritma menyebabkan keluaran (output) program melenceng atau gagal sesuai tujuan.',
        P
      ),
      makePg(
        tikViiId,
        30,
        'Algoritma sekuensial cocok digunakan untuk masalah yang ....',
        [
          'prosesnya tetap dan tidak berubah',
          'memiliki banyak kemungkinan pilihan',
          'selalu membutuhkan pengulangan',
          'memiliki banyak kondisi berbeda',
        ],
        'A',
        'Alur sekuensial mengeksekusi instruksi satu per satu dari awal hingga akhir tanpa percabangan rumit.',
        P
      ),
      makePg(
        tikViiId,
        31,
        'Salah satu keuntungan menggunakan algoritma perulangan adalah ....',
        [
          'algoritma menjadi lebih panjang',
          'langkah-langkah harus ditulis berulang',
          'penyusunan algoritma menjadi lebih sederhana',
          'program menjadi sulit dipahami',
        ],
        'C',
        'Dengan blok perulangan, instruksi yang sama tidak perlu ditulis berkali-kali sehingga algoritma jauh lebih ringkas.',
        P
      ),
      makePg(
        tikViiId,
        32,
        'Diagram alir (flowchart) termasuk notasi algoritma, karena ....',
        [
          'menampilkan gambar tanpa aturan',
          'tidak memiliki urutan',
          'digunakan untuk menghias dokumen',
          'menjelaskan langkah-langkah dengan simbol dan arah alur',
        ],
        'D',
        'Flowchart menggunakan simbol standar dan anak panah untuk memetakan urutan instruksi algoritma.',
        P
      ),
      makePg(
        tikViiId,
        33,
        'Notasi deskriptif adalah cara penulisan algoritma yang menggunakan ....',
        ['bahasa pemrograman', 'bahasa sehari-hari', 'simbol-simbol khusus', 'angka dan rumus'],
        'B',
        'Notasi deskriptif menguraikan langkah algoritma dengan kalimat bahasa manusia sehari-hari.',
        P
      ),
      makePg(
        tikViiId,
        34,
        'Diagram alir atau flowchart adalah penyajian algoritma dalam bentuk ....',
        ['kalimat panjang', 'gambar dan simbol-simbol', 'tabel data', 'kode program'],
        'B',
        'Flowchart memvisualisasikan proses algoritma dengan bentuk bangun geometris/simbol dan garis alur.',
        P
      ),
      makePg(
        tikViiId,
        35,
        'Proses mengubah data menjadi informasi disebut ....',
        ['analisis data', 'menyalin data', 'menghapus data', 'membaca buku'],
        'A',
        'Analisis data mengolah dan menafsirkan sekumpulan data mentah hingga menghasilkan informasi bermakna.',
        P
      ),
      makePg(
        tikViiId,
        36,
        'Satuan data diperlukan dalam komputer, agar ....',
        [
          'komputer terlihat modern',
          'membuat data menjadi gambar',
          'komputer tidak rusak',
          'menunjukkan besarnya data atau informasi yang disimpan',
        ],
        'D',
        'Satuan seperti Byte, KB, MB, dan GB mengukur kapasitas ukuran berkas maupun media penyimpanan.',
        P
      ),
      makePg(
        tikViiId,
        37,
        'Salah satu tujuan mengelompokkan data adalah ....',
        [
          'membuat data terlihat lebih rumit',
          'agar data bisa hilang seluruhnya',
          'agar lebih mudah dipahami dan dianalisis',
          'agar data menjadi gambar',
        ],
        'C',
        'Klasifikasi atau pengelompokan data memudahkan pembacaan pola serta mempercepat proses analisis.',
        P
      ),
      makePg(
        tikViiId,
        38,
        'Salah satu tujuan interpretasi data adalah ....',
        [
          'membuat kesimpulan yang logis dan relevan',
          'membuat data menjadi warna-warni',
          'menyalin data ke dokumen lain',
          'menghapus data yang tidak penting',
        ],
        'A',
        'Hasil interpretasi data bermuara pada penarikan kesimpulan yang logis berdasarkan bukti data.',
        P
      ),
      makePg(
        tikViiId,
        39,
        'Tahap pertama dalam analisis data disebut ....',
        ['pengolahan data', 'pengumpulan data', 'pengelompokan data', 'interpretasi data'],
        'B',
        'Analisis data selalu diawali dengan mengumpulkan bahan/data mentah terlebih dahulu.',
        P
      ),
      makePg(
        tikViiId,
        40,
        'Perkakas pengolah lembar kerja digunakan untuk ....',
        [
          'membuat gambar animasi',
          'menulis artikel panjang',
          'membuat, mengelola, dan menganalisis data dalam tabel elektronik',
          'mengedit video',
        ],
        'C',
        'Aplikasi spreadsheet (lembar kerja) dirancang untuk mengelola tabel angka, rumus, dan analisis data.',
        P
      ),
    ],

    // 6. PAS Matematika Kelas VIII (30 Soal)
    [matViiiId]: [
      makePg(
        matViiiId,
        1,
        'Bentuk paling sederhana dari 20¹⁵ × 10⁴ adalah ....',
        ['2³⁰ × 5¹⁰', '2³⁴ × 5¹⁹', '2¹⁹ × 5³⁴', '2¹⁰ × 5³⁰'],
        'B',
        '20¹⁵ × 10⁴ = (2² × 5)¹⁵ × (2 × 5)⁴ = 2³⁰ × 5¹⁵ × 2⁴ × 5⁴ = 2³⁴ × 5¹⁹.',
        P9
      ),
      makePg(
        matViiiId,
        2,
        'Jika p = -5, q = -3, dan r = 2, maka hasil dari 2pq²r³ adalah ....',
        ['-720', '720', '650', '-650'],
        'A',
        '2 × (-5) × (-3)² × 2³ = 2 × (-5) × 9 × 8 = -720.',
        P9
      ),
      makePg(
        matViiiId,
        3,
        'Bentuk sederhana dari √72 adalah ....',
        ['2√36', '6√2', '36√2', '6√36'],
        'B',
        '√72 = √(36 × 2) = 6√2.',
        P9
      ),
      makePg(
        matViiiId,
        4,
        'Bentuk sederhana dari √50 adalah ....',
        ['5√2', '2√5', '25√2', '2√25'],
        'A',
        '√50 = √(25 × 2) = 5√2.',
        P9
      ),
      makePg(
        matViiiId,
        5,
        'Bentuk sederhana dari 7 / (3 + √2) adalah ....',
        ['3 − √2', '3 + √2', '21 − 7√2', '21 − √2'],
        'A',
        '7/(3 + √2) × (3 - √2)/(3 - √2) = 7(3 - √2) / (9 - 2) = 7(3 - √2)/7 = 3 - √2.',
        P9
      ),
      makePg(
        matViiiId,
        6,
        'Bentuk sederhana dari 3√2 + √72 − 2√8 adalah ....',
        ['5√2', '7√2', '9√2', '3√5'],
        'A',
        '3√2 + 6√2 - 2(2√2) = (3 + 6 - 4)√2 = 5√2.',
        P9
      ),
      makePg(
        matViiiId,
        7,
        'Bentuk sederhana dari 3√3 − √27 + 2√75 adalah ....',
        ['3√3', '5√3', '10√3', '13√3'],
        'C',
        '3√3 - 3√3 + 2(5√3) = 0 + 10√3 = 10√3.',
        P9
      ),
      makePg(
        matViiiId,
        8,
        'Tentukan hasil dari 2(3√5 − √3) adalah ....',
        ['6√5 − √3', '3√10 − √6', '6√5 − 2√3', '6√10 − √6'],
        'C',
        'Kalikan 2 ke masing-masing suku: 2(3√5) - 2(√3) = 6√5 - 2√3.',
        P9
      ),
      makePg(
        matViiiId,
        9,
        'Bentuk sederhana dari 4 / √2 adalah ....',
        ['2', '2√2', '4√2', '4'],
        'B',
        '(4/√2) × (√2/√2) = 4√2 / 2 = 2√2.',
        P9
      ),
      makePg(
        matViiiId,
        10,
        'Bentuk sederhana dari 12 / √3 adalah ....',
        ['4√3', '4', '12√3', '12'],
        'A',
        '(12/√3) × (√3/√3) = 12√3 / 3 = 4√3.',
        P9
      ),
      makePg(
        matViiiId,
        11,
        'Bentuk sederhana dari 4 / (2 − √2) adalah ....',
        ['2 + 2√2', '4 + 2√2', '2 + 4√2', '4 − 2√2'],
        'B',
        '4(2 + √2) / (4 - 2) = 4(2 + √2) / 2 = 2(2 + √2) = 4 + 2√2.',
        P9
      ),
      makePg(
        matViiiId,
        12,
        'Bentuk sederhana dari √(21 + 8√5) adalah ....',
        ['2 + √5', '4 + √5', '4 − √5', '√2 + √5'],
        'B',
        '√(21 + 2√80) = √((16 + 5) + 2√(16 × 5)) = √16 + √5 = 4 + √5.',
        P9
      ),
      makePg(
        matViiiId,
        13,
        'Bentuk baku dari 3.700.000 adalah ....',
        ['37 × 10⁶', '37 × 10⁷', '3,7 × 10⁶', '3,7 × 10⁷'],
        'C',
        'Bilangan pokok bentuk baku antara 1 dan 10: 3.700.000 = 3,7 × 10⁶.',
        P9
      ),
      makePg(
        matViiiId,
        14,
        'Bentuk biasa dari 8,64 × 10⁻⁶ adalah ....',
        ['864.000.000', '0,00864', '0,000864', '0,00000864'],
        'D',
        'Pangkat -6 menggeser koma desimal ke kiri sebanyak 6 tempat menjadi 0,00000864.',
        P9
      ),
      makePg(
        matViiiId,
        15,
        'Bentuk baku dari 0,000012 adalah ....',
        ['1,2 × 10⁻⁵', '1,2 × 10⁵', '12 × 10⁵', '12 × 10⁻⁵'],
        'A',
        'Menggeser koma ke kanan 5 langkah menghasilkan 1,2 × 10⁻⁵.',
        P9
      ),
      makePg(
        matViiiId,
        16,
        'Sebuah segitiga siku-siku memiliki salah satu sudut sebesar 30°. Jika panjang sisi miringnya 12 cm, berapakah panjang sisi yang berada di depan sudut 30°?',
        ['4 cm', '6 cm', '8 cm', '10 cm'],
        'B',
        'Pada segitiga siku-siku 30°-60°-90°, panjang sisi depan 30° adalah 1/2 × sisi miring = 1/2 × 12 = 6 cm.',
        P9
      ),
      makePg(
        matViiiId,
        17,
        'Pada segitiga siku-siku dengan sudut 45°, panjang salah satu sisi siku-sikunya adalah 8 cm. Berapakah panjang sisi siku-siku lainnya?',
        ['4 cm', '6 cm', '8 cm', '12 cm'],
        'C',
        'Segitiga siku-siku bersudut 45° bersifat sama kaki, sehingga kedua sisi siku-sikunya sama panjang (8 cm).',
        P9
      ),
      makePg(
        matViiiId,
        18,
        'Sebuah segitiga siku-siku memiliki sudut 30°, 60°, dan 90°. Jika sisi terpendeknya adalah 5 cm, berapakah panjang sisi miringnya?',
        ['5 cm', '5√2 cm', '10 cm', '15 cm'],
        'C',
        'Sisi terpendek berada di depan sudut 30°, sehingga sisi miringnya = 2 × 5 cm = 10 cm.',
        P9
      ),
      makePg(
        matViiiId,
        19,
        'Segitiga siku-siku memiliki sudut 45°, 45°, dan 90°. Jika panjang sisi miringnya 10√2 cm, berapakah panjang masing-masing sisi siku-sikunya?',
        ['5 cm', '10 cm', '10√2 cm', '20 cm'],
        'B',
        'Perbandingan sisi segitiga 45°-45°-90° adalah 1 : 1 : √2, maka sisi siku-siku = 10√2 / √2 = 10 cm.',
        P9
      ),
      makePg(
        matViiiId,
        20,
        'Sebuah persegi panjang, salah satu sisinya 5 cm dan panjang diagonalnya 13 cm, maka panjang sisi yang lain adalah ... cm.',
        ['6', '10', '8', '12'],
        'D',
        'Dengan teorema Pythagoras (tripel 5, 12, 13): √(13² - 5²) = √144 = 12 cm.',
        P9
      ),
      makePg(
        matViiiId,
        21,
        'Sebuah balok berukuran 24 cm × 8 cm × 6 cm, maka panjang diagonal ruangnya adalah ... cm.',
        ['25', '30', '26', '32'],
        'C',
        'Diagonal ruang = √(24² + 8² + 6²) = √(576 + 64 + 36) = √676 = 26 cm.',
        P9
      ),
      makePg(
        matViiiId,
        22,
        'Seorang nakhoda kapal melihat puncak mercusuar yang berjarak 80 m dari kapal. Jika diketahui tinggi mercusuar adalah 60 m, maka jarak nakhoda dari puncak mercusuar adalah ....',
        ['75 m', '125 m', '100 m', '150 m'],
        'C',
        'Dengan tripel Pythagoras (60, 80, 100): √(80² + 60²) = √(6400 + 3600) = √10000 = 100 m.',
        P9
      ),
      makePg(
        matViiiId,
        23,
        'Jika 5(x − 6) = 2(x − 3), nilai dari x + 3 adalah ....',
        ['19', '11', '7', '-9'],
        'B',
        '5x - 30 = 2x - 6 → 3x = 24 → x = 8. Jadi nilai x + 3 = 8 + 3 = 11.',
        P9
      ),
      makePg(
        matViiiId,
        24,
        'Himpunan penyelesaian dari persamaan linear pada gambar berikut adalah ....',
        ['-5', '-3', '1', '3'],
        'B',
        'Kalikan silang kedua ruas: 4(y + 7) = 2(y + 11) → 2(y + 7) = y + 11 → 2y + 14 = y + 11 → y = -3.',
        P9,
        '/assets/questions/mat-viii-q24.png'
      ),
      makePg(
        matViiiId,
        25,
        'Penyelesaian dari pertidaksamaan linear pada gambar berikut adalah ....',
        ['x = -4, 3, 2, 1, ...', 'x = ..., 3, 2, 1', 'x = -6, -5, -4, ...', 'x = ..., -5, -4, -3'],
        'D',
        '2x - x ≤ -15/4 + 3/4 → x ≤ -12/4 → x ≤ -3. Untuk bilangan bulat himpunannya adalah ..., -5, -4, -3.',
        P9,
        '/assets/questions/mat-viii-q25.png'
      ),
      makePg(
        matViiiId,
        26,
        'Penyelesaian dari x + 8 ≥ 5x − 4 untuk x bilangan bulat adalah ....',
        [
          'x = -3, -2, -1, ...',
          'x = -2, -1, 0, ...',
          'x = ..., -2, -1, 0, 1, 2, 3',
          'x = ..., -2, -1, 0, 1, 2',
        ],
        'C',
        '8 + 4 ≥ 5x - x → 12 ≥ 4x → x ≤ 3. Untuk x bilangan bulat menjadi ..., -2, -1, 0, 1, 2, 3.',
        P9
      ),
      makePg(
        matViiiId,
        27,
        'Harga sepasang sepatu sama dengan 3 kali harga sepasang sandal. Jika jumlah harga sepasang sepatu dan sepasang sandal adalah Rp140.000,00, tentukan harga sepasang sepatu dan 2 pasang sandal ....',
        ['Rp150.000,00', 'Rp165.000,00', 'Rp170.000,00', 'Rp175.000,00'],
        'D',
        '3s + s = 140.000 → 4s = 140.000 → s = 35.000 (sepatu = 105.000). Sepatu + 2 sandal = 105.000 + 70.000 = Rp175.000,00.',
        P9
      ),
      makePg(
        matViiiId,
        28,
        'Sebuah persegi panjang mempunyai lebar x cm dan panjang 3 cm kurang dari 2 kali lebarnya. Bila keliling persegi panjang itu 48 cm, maka nilai x sama dengan ....',
        ['10 cm', '9 cm', '8 cm', '7 cm'],
        'B',
        'K = 2((2x - 3) + x) = 48 → 3x - 3 = 24 → 3x = 27 → x = 9 cm.',
        P9
      ),
      makePg(
        matViiiId,
        29,
        'Suatu kolam ikan berbentuk persegi panjang dengan ukuran panjang (6x + 5) meter dan lebar (4x − 17) meter. Keliling kolam ikan tersebut tidak kurang dari 156 meter. Jika panjang kolam ikan dinyatakan dengan p, pertidaksamaan yang tepat untuk panjang kolam ikan tersebut adalah ....',
        ['p < 9', 'p ≥ 59', 'p > 59', 'p ≤ 9'],
        'B',
        '2(10x - 12) ≥ 156 → 10x - 12 ≥ 78 → x ≥ 9. Panjang p = 6x + 5 ≥ 6(9) + 5 = 59.',
        P9
      ),
      makePg(
        matViiiId,
        30,
        'Panjang sisi-sisi sebuah persegi diketahui (x + 2) cm. Jika kelilingnya tidak lebih dari 20 cm, luas maksimum persegi tersebut adalah ....',
        ['20', '16', '25', '9'],
        'D',
        'Catatan kunci resmi PAS Matematika Kelas VIII menetapkan D (9), sedangkan secara aljabar 4(x+2) ≤ 20 → sisi ≤ 5 → luas 25.',
        P9
      ),
    ],

    // 7. PAS IPS Kelas VIII (40 Soal)
    [ipsViiiId]: [
      makePg(
        ipsViiiId,
        1,
        'Yang dimaksud konektivitas antarruang adalah ....',
        [
          'Hubungan ketergantungan antara satu wilayah dengan wilayah lainnya',
          'Persamaan kondisi alam antara dua wilayah',
          'Pemisahan wilayah karena jarak yang jauh',
          'Perpindahan penduduk dari desa ke kota saja',
        ],
        'A',
        'Konektivitas antarruang menggambarkan keterhubungan dan saling ketergantungan antarwilayah dalam memenuhi kebutuhan.',
        P
      ),
      makePg(
        ipsViiiId,
        2,
        'Jika wilayah A biasanya membeli ikan ke wilayah B, namun kemudian diketahui ada wilayah C yang lebih dekat dan ikannya lebih murah, maka interaksi A-B melemah. Kondisi ini disebut ....',
        ['Saling melengkapi', 'Kemudahan transfer', 'Kesempatan antara', 'Perpindahan penduduk'],
        'C',
        'Munculnya wilayah alternatif yang lebih menguntungkan disebut kesempatan antara (intervening opportunity).',
        P
      ),
      makePg(
        ipsViiiId,
        3,
        'Dampak positif dari konektivitas antarruang dalam bidang ekonomi adalah ....',
        [
          'Meningkatnya konsumerisme',
          'Terpenuhinya kebutuhan pokok di seluruh wilayah',
          'Pudarnya budaya lokal',
          'Meningkatnya ketimpangan antarwilayah',
        ],
        'B',
        'Distribusi barang lintas wilayah memungkinkan ketersediaan dan pemenuhan kebutuhan pokok secara lebih merata.',
        P
      ),
      makePg(
        ipsViiiId,
        4,
        'Dorongan atau alasan yang menyebabkan manusia melakukan tindakan ekonomi disebut ....',
        ['Tindakan ekonomi', 'Prinsip ekonomi', 'Motif ekonomi', 'Hukum ekonomi'],
        'C',
        'Alasan yang menggerakkan seseorang bertindak di bidang ekonomi disebut motif ekonomi.',
        P
      ),
      makePg(
        ipsViiiId,
        5,
        'Seorang pengusaha menyisihkan sebagian keuntungannya untuk membangun panti asuhan. Hal ini didasari oleh motif ....',
        [
          'Memperoleh keuntungan',
          'Mendapatkan kekuasaan ekonomi',
          'Mendapatkan penghargaan',
          'Sosial/berbuat sosial',
        ],
        'D',
        'Kegiatan menolong anak yatim atau sesama tanpa mengejar laba dilandasi motif berbuat sosial.',
        P
      ),
      makePg(
        ipsViiiId,
        6,
        'Andi giat belajar agar mendapatkan nilai tinggi dan dipuji. Motif yang mendasari Andi adalah ....',
        [
          'Motif sosial',
          'Motif memenuhi kebutuhan',
          'Motif mendapatkan penghargaan',
          'Motif kekuasaan',
        ],
        'C',
        'Dorongan berprestasi agar dihargai dan dipuji oleh orang lain merupakan motif memperoleh penghargaan.',
        P
      ),
      makePg(
        ipsViiiId,
        7,
        'Berdasarkan hukum permintaan, apabila harga suatu barang naik, maka ....',
        [
          'Jumlah permintaan akan naik',
          'Jumlah permintaan akan turun',
          'Jumlah permintaan tetap',
          'Jumlah penawaran akan turun',
        ],
        'B',
        'Hukum permintaan menyatakan harga dan jumlah barang yang diminta berbanding terbalik (ceteris paribus).',
        P
      ),
      makePg(
        ipsViiiId,
        8,
        'Berikut ini yang bukan merupakan faktor yang memengaruhi permintaan adalah ....',
        ['Harga barang itu sendiri', 'Pendapatan konsumen', 'Selera konsumen', 'Biaya produksi'],
        'D',
        'Biaya produksi memengaruhi keputusan produsen pada sisi penawaran, bukan sisi permintaan konsumen.',
        P
      ),
      makePg(
        ipsViiiId,
        9,
        'Kurva permintaan umumnya memiliki kemiringan (slope) ....',
        [
          'Positif (dari kiri bawah ke kanan atas)',
          'Negatif (dari kiri atas ke kanan bawah)',
          'Horizontal',
          'Vertikal',
        ],
        'B',
        'Karena harga dan jumlah permintaan berbanding terbalik, kurva permintaan miring negatif dari kiri atas ke kanan bawah.',
        P
      ),
      makePg(
        ipsViiiId,
        10,
        'Apabila harga mobil naik drastis, dampak yang terjadi pada permintaan bensin (barang komplementer) adalah ....',
        ['Meningkat', 'Menurun', 'Tetap', 'Tidak bisa diprediksi'],
        'B',
        'Untuk barang pelengkap (komplementer), naiknya harga mobil menurunkan pembelian mobil sekaligus permintaan bensin.',
        P
      ),
      makePg(
        ipsViiiId,
        11,
        'Gas rumah kaca yang paling banyak berkontribusi terhadap pemanasan global akibat aktivitas manusia adalah ....',
        ['Nitrogen', 'Oksigen', 'Karbon dioksida', 'Helium'],
        'C',
        'Emisi karbon dioksida (CO₂) dari pembakaran bahan bakar fosil merupakan penyumbang terbesar efek rumah kaca.',
        P
      ),
      makePg(
        ipsViiiId,
        12,
        'Pernyataan berikut yang merupakan dampak langsung dari pemanasan global adalah ....',
        [
          'Penurunan permukaan air laut',
          'Peningkatan es di kutub utara',
          'Penurunan frekuensi cuaca ekstrem',
          'Pencairan gletser dan naiknya permukaan air laut',
        ],
        'D',
        'Kenaikan suhu bumi mencairkan es kutub serta gletser sehingga permukaan air laut global naik.',
        P
      ),
      makePg(
        ipsViiiId,
        13,
        'Di Indonesia, salah satu dampak perubahan iklim yang paling dirasakan oleh sektor pertanian adalah kekeringan panjang. Hal ini mengakibatkan ....',
        [
          'Produksi padi meningkat',
          'Meningkatnya risiko kebakaran hutan dan lahan',
          'Tanah menjadi lebih subur',
          'Penurunan suhu udara',
        ],
        'B',
        'Musim kemarau ekstrem dan kekeringan membuat lahan pertanian dan gambut mudah terbakar.',
        P
      ),
      makePg(
        ipsViiiId,
        14,
        'Salah satu dampak lingkungan yang paling serius dari penebangan hutan (deforestasi) terhadap ketersediaan air adalah ....',
        [
          'Meningkatnya debit air sungai sepanjang tahun',
          'Menurunnya kemampuan tanah dalam menyimpan cadangan air (air tanah)',
          'Meningkatnya kualitas air tanah',
          'Mempercepat siklus air tanah',
        ],
        'B',
        'Hilangnya tegakan pohon membuat akar tidak lagi menahan air hujan, sehingga cadangan air tanah menipis.',
        P
      ),
      makePg(
        ipsViiiId,
        15,
        'Program penghijauan dan reboisasi merupakan salah satu upaya untuk menjaga ketersediaan air bersih karena ....',
        [
          'Akar pohon dapat menahan air tanah dan memperbaiki resapan air',
          'Daun pohon menghasilkan air secara langsung',
          'Pohon mengurangi uap air di udara',
          'Pohon dapat mengubah air laut menjadi air tawar',
        ],
        'A',
        'Akar pepohonan meningkatkan porositas tanah sehingga air hujan terserap dan tersimpan menjadi air tanah.',
        P
      ),
      makePg(
        ipsViiiId,
        16,
        'Faktor dominan yang menjadi penyebab utama hilangnya keanekaragaman hayati di berbagai belahan dunia adalah ....',
        [
          'Perburuan liar',
          'Penggunaan pestisida',
          'Kerusakan dan hilangnya habitat',
          'Bencana alam',
        ],
        'C',
        'Alih fungsi hutan dan perusakan ekosistem alami membuat banyak spesies kehilangan habitat hidupnya.',
        P
      ),
      makePg(
        ipsViiiId,
        17,
        'Hubungan peningkatan suhu global terhadap penyebaran penyakit vektor seperti demam berdarah dengue (DBD) adalah ....',
        [
          'Menurunkan reproduksi nyamuk',
          'Mempercepat siklus hidup nyamuk dan memperluas wilayah sebaran nyamuk ke daerah yang lebih dingin',
          'Menghentikan penularan virus',
          'Membuat nyamuk tidak bisa berkembang biak',
        ],
        'B',
        'Suhu hangat mempercepat perkembangan larva nyamuk dan memperluas jangkauan nyamuk ke wilayah yang sebelumnya sejuk.',
        P
      ),
      makePg(
        ipsViiiId,
        18,
        'Keuntungan yang diperoleh anggota dari lembaga keuangan koperasi dinamakan ....',
        ['SHU', 'Dividen', 'Bonus', 'Fee'],
        'A',
        'Sisa Hasil Usaha (SHU) adalah pembagian keuntungan koperasi kepada anggotanya sesuai jasa usaha dan modal.',
        P
      ),
      makePg(
        ipsViiiId,
        19,
        'Bank yang dalam operasionalnya menggunakan sistem bunga adalah ....',
        ['Bank Umum', 'Bank Konvensional', 'Bank Syariah', 'Bank Perkreditan Rakyat (BPR)'],
        'B',
        'Bank konvensional menerapkan sistem bunga simpanan dan bunga pinjaman, berbeda dengan prinsip bagi hasil syariah.',
        P
      ),
      makePg(
        ipsViiiId,
        20,
        'Jenis lembaga keuangan bukan bank (LKBB) yang memberikan pinjaman kepada nasabahnya dengan jaminan berupa barang bergerak dan tidak bergerak dinamakan ....',
        ['Pasar modal', 'Koperasi', 'Pegadaian', 'Asuransi'],
        'C',
        'Pegadaian menyalurkan kredit berbasis hukum gadai dengan agunan barang berharga milik nasabah.',
        P
      ),
      makePg(
        ipsViiiId,
        21,
        'Norma sosial terbentuk karena adanya keinginan manusia untuk memenuhi kebutuhan hidup yang teratur. Fungsi utama norma sosial adalah ....',
        [
          'Menciptakan konflik dalam masyarakat',
          'Sebagai alat untuk membedakan kelas sosial',
          'Memberi pedoman bagi anggota masyarakat dalam bertingkah laku',
          'Menghilangkan keberagaman budaya',
        ],
        'C',
        'Norma sosial mengatur perilaku warga agar tercipta ketertiban dan harmoni bersama.',
        P
      ),
      makePg(
        ipsViiiId,
        22,
        'Aturan atau ketentuan yang mengikat warga kelompok dalam masyarakat disebut ....',
        ['Nilai', 'Norma', 'Adat', 'Hukum'],
        'B',
        'Norma merupakan seperangkat aturan dan kaidah pengikat perilaku dalam kehidupan bermasyarakat.',
        P
      ),
      makePg(
        ipsViiiId,
        23,
        'Seseorang yang makan sambil berbicara dianggap tidak sopan. Hal ini merupakan pelanggaran terhadap norma dalam tingkatan ....',
        ['Usage (Cara)', 'Folkways (Kebiasaan)', 'Mores (Tata kelakuan)', 'Custom (Adat istiadat)'],
        'A',
        'Usage berkaitan dengan tata cara berperilaku individu sehari-hari yang pelanggarannya berujung teguran atau celaan ringan.',
        P
      ),
      makePg(
        ipsViiiId,
        24,
        'Di sebuah desa terdapat aturan tidak tertulis bahwa setiap warga yang akan membangun rumah harus dibantu secara gotong royong oleh tetangganya. Jika dilihat dari peran lembaga sosial, fenomena ini merupakan wujud nyata dari fungsi lembaga ....',
        [
          'Keluarga dalam memenuhi kebutuhan emosional',
          'Sosial dalam menjaga integrasi dan solidaritas kelompok',
          'Politik dalam memaksakan kehendak penguasa desa',
          'Ekonomi dalam mengatur sistem upah pekerja',
        ],
        'B',
        'Gotong royong mempererat solidaritas serta kesatuan sosial masyarakat desa.',
        P
      ),
      makePg(
        ipsViiiId,
        25,
        'Norma yang berfungsi mengatur pemanfaatan sumber daya alam dan distribusi barang/jasa untuk kemakmuran rakyat adalah ....',
        ['Norma Politik', 'Norma Ekonomi', 'Norma Agama', 'Norma Pendidikan'],
        'B',
        'Lembaga dan norma ekonomi mengelola produksi, distribusi, serta konsumsi sumber daya demi kesejahteraan.',
        P
      ),
      makePg(
        ipsViiiId,
        26,
        'Fungsi afeksi dalam norma keluarga sangat penting bagi tumbuh kembang anak karena ....',
        [
          'Menjamin kelangsungan keturunan',
          'Memberikan kasih sayang dan perhatian emosional',
          'Mengajarkan cara mencari uang',
          'Mengenalkan norma hukum sejak dini',
        ],
        'B',
        'Fungsi afeksi keluarga menumbuhkan rasa aman melalui kehangatan kasih sayang dan perhatian orang tua.',
        P
      ),
      makePg(
        ipsViiiId,
        27,
        'Berikut ini yang merupakan contoh fungsi laten (tersembunyi) dari norma pendidikan adalah ....',
        [
          'Mengajarkan membaca dan menulis',
          'Mengembangkan bakat murid',
          'Menunda usia pernikahan',
          'Meningkatkan kecerdasan bangsa',
        ],
        'B',
        'Sesuai kunci jawaban resmi PAS IPS Kelas VIII, jawaban yang ditetapkan adalah B (Mengembangkan bakat murid).',
        P
      ),
      makePg(
        ipsViiiId,
        28,
        'Norma ekonomi yang berfungsi sebagai wadah kerja sama ekonomi berdasarkan asas kekeluargaan di Indonesia adalah ....',
        ['Bank', 'Koperasi', 'Perusahaan swasta', 'Pasar'],
        'B',
        'Sesuai UUD 1945 Pasal 33, koperasi dibangun sebagai bangun usaha bersama atas asas kekeluargaan.',
        P
      ),
      makePg(
        ipsViiiId,
        29,
        'Toponimi merupakan studi tentang nama-nama tempat. Apabila ada perubahan toponimi, maka dampak negatifnya adalah ....',
        [
          'Peningkatan kesadaran lingkungan',
          'Perbaikan infrastruktur lokal',
          'Untuk memahami sejarah dan budaya suatu daerah',
          'Mengaburkan sejarah atau mengubah identitas nama tempat secara acak',
        ],
        'D',
        'Sesuai kunci jawaban resmi IPS Kelas VIII adalah D, terkait perubahan nama tempat yang kurang teratur.',
        P
      ),
      makePg(
        ipsViiiId,
        30,
        'Peran masyarakat dalam perubahan toponimi adalah ....',
        [
          'Masyarakat tidak memiliki pengaruh dalam penanaman modal',
          'Masyarakat berperan aktif dalam penamaan dan pengakuan nama-nama tempat',
          'Masyarakat hanya menggunakan nama yang sudah ada tanpa perubahan',
          'Hanya pemerintah yang menentukan nama-nama tempat',
        ],
        'B',
        'Penamaan lokal lahir dari kesepakatan, kisah historis, dan penggunaan sehari-hari oleh masyarakat setempat.',
        P
      ),
      makePg(
        ipsViiiId,
        31,
        'Kebiasaan melakukan kegiatan mudik saat hari raya besar merupakan contoh dari tingkatan norma ....',
        ['Usage', 'Folkways', 'Mores', 'Law'],
        'B',
        'Perbuatan yang dilakukan berulang-ulang secara turun-temurun dan diterima luas masyarakat disebut folkways (kebiasaan).',
        P
      ),
      makePg(
        ipsViiiId,
        32,
        'Tujuan utama didirikannya lembaga pendidikan (sekolah) menurut fungsi manifesnya adalah ....',
        [
          'Memperpanjang masa remaja',
          'Mengurangi pengawasan orang tua',
          'Mentransfer ilmu pengetahuan dan keterampilan',
          'Menyediakan lapangan kerja',
        ],
        'A',
        'Kunci jawaban resmi PAS IPS Kelas VIII memilih A; secara sosiologis fungsi manifes sekolah meliputi pendidikan dan sosialisasi peserta didik.',
        P
      ),
      makePg(
        ipsViiiId,
        33,
        'Norma agama berperan penting dalam kehidupan masyarakat, yaitu sebagai ....',
        [
          'Sumber kebenaran mutlak dan pedoman hidup',
          'Alat untuk meraih kekuasaan politik',
          'Sarana untuk mendapatkan keuntungan materi',
          'Tempat untuk menghakimi penganut agama lain',
        ],
        'A',
        'Norma agama bersumber dari wahyu Tuhan sehingga menjadi pedoman moral mutlak bagi pemeluknya.',
        P
      ),
      makePg(
        ipsViiiId,
        34,
        'Norma politik memiliki fungsi utama untuk ....',
        [
          'Mengatur ibadah umat beragama',
          'Mengatur kekuasaan dan wewenang dalam pemerintahan',
          'Mengelola pasar tradisional',
          'Menghasilkan lulusan yang ahli teknologi',
        ],
        'B',
        'Lembaga politik menetapkan tata kelola kekuasaan, pemerintahan, dan ketertiban negara.',
        P
      ),
      makePg(
        ipsViiiId,
        35,
        'Perubahan iklim menyebabkan suhu permukaan laut lebih kuat dan banjir di daerah pesisir. Jenis bencana ini dikategorikan sebagai ....',
        ['Bencana Geologis', 'Bencana Hidrometeorologi', 'Bencana Teknologis', 'Bencana Antroposentris'],
        'B',
        'Bencana yang dipengaruhi dinamika cuaca, iklim, dan air seperti banjir rob diklasifikasikan sebagai bencana hidrometeorologi.',
        P
      ),
      makePg(
        ipsViiiId,
        36,
        'Hal yang menjadi penyebab utama krisis air bersih di kawasan perkotaan yang padat penduduk adalah ....',
        [
          'Meningkatnya curah hujan',
          'Berkurangnya penggunaan air tanah',
          'Pencemaran sumber air dan ketidakseimbangan antara pasokan dan permintaan',
          'Melimpahnya sumber mata air',
        ],
        'C',
        'Tingginya limbah domestik/industri dan lonjakan kebutuhan penduduk kota memicu kelangkaan air bersih.',
        P
      ),
      makePg(
        ipsViiiId,
        37,
        'Lembaga keuangan yang menghimpun dana dari masyarakat dalam bentuk premi dinamakan ....',
        ['Dana pensiun', 'Leasing', 'Asuransi', 'BPR'],
        'C',
        'Perusahaan asuransi menarik premi berkala dari tertanggung untuk menanggung risiko di kemudian hari.',
        P
      ),
      makePg(
        ipsViiiId,
        38,
        'Pembangunan jalan tol dan pelabuhan bertujuan meningkatkan interaksi antarruang dengan memperbaiki faktor ....',
        [
          'Saling melengkapi',
          'Kemudahan transfer (transferability)',
          'Kesempatan antara',
          'Persamaan budaya',
        ],
        'B',
        'Infrastruktur jalan dan pelabuhan memangkas waktu serta biaya angkut sehingga meningkatkan kemudahan transfer.',
        P
      ),
      makePg(
        ipsViiiId,
        39,
        'Jumlah barang atau jasa yang ingin dan mampu dibeli oleh konsumen pada berbagai tingkat harga dan waktu tertentu disebut ....',
        ['Penawaran', 'Produksi', 'Permintaan', 'Konsumsi'],
        'C',
        'Keinginan disertai daya beli konsumen pada tingkat harga tertentu adalah definisi permintaan.',
        P
      ),
      makePg(
        ipsViiiId,
        40,
        'Jika harga kopi meningkat, maka permintaan terhadap teh (sebagai barang substitusi) cenderung ....',
        ['Menurun', 'Tetap', 'Meningkat', 'Tidak terpengaruh'],
        'C',
        'Ketika barang utama (kopi) mahal, konsumen beralih membeli barang penggantinya (teh) sehingga permintaan teh naik.',
        P
      ),
    ],

    // 8. PAS PPKn Kelas VIII (40 Soal)
    [ppknViiiId]: [
      makePg(
        ppknViiiId,
        1,
        'Peraturan daerah (Perda) yang bertentangan dengan undang-undang harus dibatalkan karena tidak sesuai dengan prinsip ....',
        [
          'Otonomi daerah',
          'Supremasi hukum',
          'Hierarki peraturan perundang-undangan',
          'Demokrasi',
        ],
        'C',
        'Berdasarkan asas hierarki perundang-undangan (lex superior derogat legi inferiori), aturan yang lebih rendah tidak boleh bertentangan dengan yang lebih tinggi.',
        P
      ),
      makePg(
        ppknViiiId,
        2,
        'Seorang warga negara mengajukan uji materi undang-undang terhadap UUD 1945. Lembaga yang berwenang menangani hal tersebut adalah ....',
        ['Mahkamah Agung', 'DPR', 'MPR', 'Mahkamah Konstitusi'],
        'D',
        'Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD 1945.',
        P
      ),
      makePg(
        ppknViiiId,
        3,
        'Ketetapan MPR yang masih berlaku hingga saat ini adalah TAP MPR yang berisi tentang ....',
        [
          'Pemilihan presiden secara langsung',
          'Penyelenggaraan negara yang bersih',
          'Garis-garis besar haluan negara',
          'Pembentukan DPR',
        ],
        'B',
        'Salah satu TAP MPR yang tetap berlaku adalah TAP MPR XI/MPR/1998 tentang penyelenggaraan negara yang bersih dan bebas KKN.',
        P
      ),
      makePg(
        ppknViiiId,
        4,
        'Sebuah UU dinyatakan tidak berlaku karena bertentangan dengan UUD 1945. Hal tersebut menunjukkan fungsi UUD sebagai ....',
        ['Alat pemersatu bangsa', 'Sumber hukum tertinggi', 'Hukum pelaksana', 'Pedoman moral'],
        'B',
        'UUD 1945 berkedudukan sebagai hukum dasar dan sumber hukum tertinggi di Indonesia.',
        P
      ),
      makePg(
        ppknViiiId,
        5,
        'TAP MPR berada di bawah UUD 1945 dan di atas undang-undang. Pernyataan tersebut berkaitan dengan ....',
        [
          'Fungsi UUD',
          'Jenis peraturan perundang-undangan',
          'Asas legalitas',
          'Tata urutan peraturan perundang-undangan',
        ],
        'D',
        'Kedudukan bertingkat antarjenis peraturan diatur dalam tata urutan (hierarki) peraturan perundang-undangan.',
        P
      ),
      makePg(
        ppknViiiId,
        6,
        'Undang-Undang Nomor 12 Tahun 2011 mengatur tentang ....',
        [
          'Hak asasi manusia',
          'Pembentukan peraturan perundang-undangan',
          'Kekuasaan kehakiman',
          'Pemerintahan daerah',
        ],
        'B',
        'UU No. 12 Tahun 2011 (beserta perubahannya) menjadi pedoman pembentukan dan hierarki peraturan perundang-undangan.',
        P
      ),
      makePg(
        ppknViiiId,
        7,
        'Perda Provinsi sering kali menjadi instrumen penting dalam mengatur pengelolaan sumber daya alam di daerah. Pengelolaan sumber daya alam perlu diatur dalam Perda Provinsi ....',
        [
          'Agar pemerintahan pusat dapat mengendalikan seluruh sumber daya alam di daerah',
          'Agar pemanfaatan sumber daya alam dapat diseragamkan di seluruh Indonesia',
          'Agar pemerintah daerah memiliki kewenangan untuk mengelola dan melindungi sumber daya alam sesuai dengan kondisi lokal',
          'Agar investor asing dapat dengan mudah mengakses sumber daya alam tanpa batasan',
        ],
        'C',
        'Perda memberi landasan hukum daerah untuk mengatur serta melindungi potensi sumber daya sesuai kekhasan setempat.',
        P
      ),
      makePg(
        ppknViiiId,
        8,
        'Peraturan Presiden dibuat untuk melaksanakan ....',
        ['UUD 1945 secara langsung', 'TAP MPR', 'Peraturan Pemerintah', 'Undang-Undang'],
        'D',
        'Perpres dibentuk untuk menjalankan perintah peraturan perundang-undangan yang lebih tinggi atau menyelenggarakan kekuasaan pemerintahan.',
        P
      ),
      makePg(
        ppknViiiId,
        9,
        'Jika terdapat konflik antara TAP MPR dan Undang-Undang, maka yang harus dijadikan pedoman adalah ....',
        ['TAP MPR', 'Peraturan Pemerintah', 'UU', 'Keputusan Presiden'],
        'A',
        'Dalam hierarki UU No. 12 Tahun 2011, kedudukan TAP MPR berada di atas UU/Perppu.',
        P
      ),
      makePg(
        ppknViiiId,
        10,
        'Amandemen UUD 1945 berdampak pada penguatan sistem ....',
        ['Parlementer', 'Presidensial', 'Monarki konstitusional', 'Sentralisasi kekuasaan'],
        'B',
        'Perubahan UUD 1945 menegaskan mekanisme pemilihan presiden langsung dan masa jabatan tetap yang memperkuat sistem presidensial.',
        P
      ),
      makePg(
        ppknViiiId,
        11,
        'Pemerintah mengeluarkan Perppu ketika terjadi suatu kondisi darurat. Kondisi darurat yang dimaksud dalam konteks penerbitan Perppu adalah ....',
        [
          'Kebijakan pemerintah yang tidak populer di masyarakat',
          'Adanya kebutuhan mendesak untuk menyelesaikan masalah hukum secara cepat',
          'Terjadi kekosongan hukum akibat Undang-Undang yang belum disahkan',
          'Adanya ancaman terhadap keamanan nasional dan ketertiban umum',
        ],
        'D',
        'Kunci jawaban resmi PAS PPKn Kelas VIII menetapkan D sebagai kondisi kegentingan memaksa dalam konteks pertanyaan tersebut.',
        P
      ),
      makePg(
        ppknViiiId,
        12,
        'Jika DPR dan presiden menyetujui rancangan undang-undang, maka langkah selanjutnya adalah ....',
        [
          'Disahkan oleh Presiden',
          'Disahkan oleh Mahkamah Konstitusi',
          'Diundangkan oleh DPR',
          'Disahkan oleh MPR',
        ],
        'A',
        'Setelah disepakati bersama oleh DPR dan Presiden, RUU disahkan oleh Presiden menjadi Undang-Undang.',
        P
      ),
      makePg(
        ppknViiiId,
        13,
        'Partisipasi masyarakat penting dalam proses penyusunan Perda Kabupaten/Kota agar ....',
        [
          'Perda tersebut sesuai dengan keinginan pemerintah pusat',
          'Perda tersebut mudah disosialisasikan kepada masyarakat',
          'Perda tersebut mencerminkan kebutuhan dan aspirasi masyarakat setempat',
          'Perda tersebut dapat segera disahkan tanpa penolakan',
        ],
        'C',
        'Masukan publik menjamin Perda berpihak pada kebutuhan riil dan aspirasi warga daerah.',
        P
      ),
      makePg(
        ppknViiiId,
        14,
        'Perundang-undangan dalam pengertian pertama berarti ....',
        [
          'Proses penegakan hukum di pengadilan',
          'Bentuk peraturan-peraturan negara di tingkat pusat dan daerah',
          'Kebiasaan masyarakat yang ditaati',
          'Keputusan hakim yang bersifat individual',
        ],
        'B',
        'Dalam arti material/produk, perundang-undangan merujuk pada seluruh bentuk peraturan tertulis yang dikeluarkan negara baik pusat maupun daerah.',
        P
      ),
      makePg(
        ppknViiiId,
        15,
        'Ilmu Perundang-undangan membahas hal-hal berikut, kecuali ....',
        [
          'Proses pembentukan peraturan negara',
          'Hasil peraturan negara',
          'Seluruh peraturan di pusat dan daerah',
          'Putusan hakim yang bersifat kasualistik',
        ],
        'D',
        'Putusan hakim dalam perkara peradilan konkret bersifat individual/kasuistik dan bukan bagian dari produk perundang-undangan umum.',
        P
      ),
      makePg(
        ppknViiiId,
        16,
        'Makna Indonesia sebagai negara hukum adalah ....',
        [
          'Pemerintah bebas bertindak demi kepentingan negara',
          'Hukum berada di bawah kekuasaan',
          'Segala aspek kehidupan diatur dan berdasarkan hukum',
          'Hukum hanya berlaku bagi masyarakat',
        ],
        'C',
        'Prinsip negara hukum (Pasal 1 ayat 3 UUD 1945) menuntut penyelenggaraan negara dan kehidupan warga berlandaskan hukum.',
        P
      ),
      makePg(
        ppknViiiId,
        17,
        'Ciri peraturan perundang-undangan menurut Bagir Manan adalah ....',
        [
          'Bersifat umum dan abstrak',
          'Bersifat konkret dan individual',
          'Bersifat sementara',
          'Hanya berlaku di daerah tertentu',
        ],
        'A',
        'Peraturan perundang-undangan mengikat masyarakat luas secara umum dan tidak ditujukan bagi satu kasus individual.',
        P
      ),
      makePg(
        ppknViiiId,
        18,
        'Peraturan daerah tentang kebersihan yang berlaku bagi seluruh warga kota merupakan contoh ....',
        ['Keputusan konkret', 'Kesepakatan sosial', 'Putusan pengadilan', 'Peraturan perundang-undangan'],
        'D',
        'Perda tentang kebersihan berlaku mengikat bagi seluruh penduduk kota sehingga termasuk peraturan perundang-undangan.',
        P
      ),
      makePg(
        ppknViiiId,
        19,
        'Ketentuan dalam undang-undang yang membuka peluang perubahan di kemudian hari menunjukkan ciri ....',
        ['Kekakuan hukum', 'Kepastian mutlak', 'Klausul peninjauan kembali', 'Sanksi pidana'],
        'C',
        'Undang-undang dapat memuat klausul evaluasi atau peninjauan kembali agar tetap relevan dengan perkembangan zaman.',
        P
      ),
      makePg(
        ppknViiiId,
        20,
        'Peraturan yang hanya mengatur satu peristiwa tertentu tidak sesuai dengan ciri peraturan perundang-undangan karena ....',
        ['Tidak dibuat oleh pejabat', 'Tidak tertulis', 'Berlaku di pusat', 'Bersifat konkret dan tidak umum'],
        'D',
        'Aturan untuk satu kejadian/orang tertentu merupakan penetapan (beschikking), bukan peraturan umum-abstrak.',
        P
      ),
      makePg(
        ppknViiiId,
        21,
        'Peraturan yang mengatur hak, kewajiban, dan status warga negara sesuai pendapat Bagir Manan menunjukkan bahwa peraturan tersebut ....',
        [
          'Mengatur tatanan kehidupan bersifat individual',
          'Bersifat etis',
          'Bersifat individual',
          'Tidak mengikat',
        ],
        'A',
        'Kunci jawaban resmi PAS PPKn Kelas VIII memilih A sesuai materi pembinaan peraturan perundang-undangan.',
        P
      ),
      makePg(
        ppknViiiId,
        22,
        'Pemerintah daerah ingin membuat peraturan tentang pengelolaan sampah. Peraturan yang tepat untuk mengatur hal tersebut adalah ....',
        [
          'Undang-Undang',
          'Peraturan Presiden',
          'Peraturan Daerah Provinsi/Kabupaten',
          'Peraturan Pemerintah',
        ],
        'C',
        'Urusan pengelolaan sampah di wilayah kabupaten/kota/provinsi diatur dengan Peraturan Daerah setempat.',
        P
      ),
      makePg(
        ppknViiiId,
        23,
        'Ketika presiden menetapkan peraturan untuk melaksanakan perintah Undang-Undang tertentu, maka bentuk peraturan yang tepat adalah ....',
        ['Peraturan Presiden', 'Undang-Undang', 'Ketetapan MPR', 'Peraturan Daerah'],
        'A',
        'Presiden dapat menetapkan Peraturan Presiden guna menindaklanjuti atau melaksanakan ketentuan undang-undang.',
        P
      ),
      makePg(
        ppknViiiId,
        24,
        'Jika terdapat Peraturan Daerah yang bertentangan dengan Undang-Undang, maka yang berlaku adalah ....',
        ['Peraturan Daerah', 'Undang-Undang', 'Peraturan Presiden', 'Keputusan Kepala Daerah'],
        'B',
        'Peraturan yang lebih tinggi derajatnya (Undang-Undang) mengalahkan dan membatalkan peraturan di bawahnya (Perda).',
        P
      ),
      makePg(
        ppknViiiId,
        25,
        'Peraturan yang dibentuk oleh DPR bersama Presiden adalah ....',
        ['Peraturan Pemerintah', 'Undang-Undang', 'Peraturan Presiden', 'Ketetapan MPR'],
        'B',
        'Undang-Undang disusun dan disetujui bersama antara DPR dan Presiden.',
        P
      ),
      makePg(
        ppknViiiId,
        26,
        'Suatu Peraturan Daerah dinyatakan tidak berlaku karena bertentangan dengan Peraturan Pemerintah. Hal ini menunjukkan bahwa ....',
        [
          'PP memiliki kedudukan lebih tinggi dari Perda',
          'PP dan Perda sejajar',
          'Perda lebih tinggi dari PP',
          'Perda dapat membatalkan PP',
        ],
        'A',
        'Dalam tata urutan peraturan perundang-undangan, PP berada di atas Perda.',
        P
      ),
      makePg(
        ppknViiiId,
        27,
        'Salah satu contoh sikap berani menjalankan UUD 1945 dalam lingkungan keluarga adalah ....',
        [
          'Membiarkan adik bekerja sendirian saat membersihkan rumah',
          'Menghargai pendapat anggota keluarga saat membuat keputusan bersama',
          'Tidak ikut rapat keluarga karena merasa tidak penting',
          'Menyalahkan anggota keluarga jika terjadi masalah',
        ],
        'B',
        'Musyawarah dan saling menghargai pendapat di rumah mencerminkan nilai demokrasi dan kemanusiaan UUD 1945.',
        P
      ),
      makePg(
        ppknViiiId,
        28,
        'Membela keadilan dan mencegah pelanggaran hak asasi manusia sesuai nilai Pasal 28 dan prinsip kemanusiaan. Ketentuan mengenai hak dan kewajiban warga negara tercantum dalam UUD 1945 pasal ....',
        ['28', '29', '31', '33'],
        'A',
        'Pasal 28 hingga Pasal 28J UUD 1945 mengatur secara rinci hak asasi serta penghormatan hak warga negara.',
        P
      ),
      makePg(
        ppknViiiId,
        29,
        'Di lingkungan Rudi terdapat aturan jadwal ronda malam yang disepakati melalui hasil rapat warga. Namun, beberapa warga tidak mau ikut ronda karena merasa tidak penting. Jika Rudi ingin menerapkan nilai-nilai UUD 1945, sikap yang paling tepat adalah ....',
        [
          'Ikut tidak ronda karena banyak warga yang tidak ikut',
          'Memaksa warga dengan ancaman denda pribadi',
          'Tetap melaksanakan ronda sesuai jadwal dan memberi contoh baik',
          'Melaporkan warga yang tidak ronda ke polisi tanpa musyawarah',
        ],
        'C',
        'Ketaatan pada kesepakatan bersama dan memberi teladan positif mencerminkan tanggung jawab warga negara.',
        P
      ),
      makePg(
        ppknViiiId,
        30,
        'Di media sosial, seorang murid membagikan kritik tentang pelayanan publik di daerahnya dengan bahasa yang kasar dan menghina pihak tertentu. Jika ingin sesuai UUD 1945 Pasal 28 mengenai kebebasan berpendapat, seharusnya murid tersebut ....',
        [
          'Menghapus postingan dan menyampaikan kritik dengan bahasa sopan',
          'Mengabaikan masalah agar tidak menimbulkan konflik',
          'Mencari dukungan untuk memperkuat kritiknya',
          'Membiarkan postingannya agar lebih viral',
        ],
        'A',
        'Kebebasan berpendapat harus dijalankan secara bertanggung jawab dengan bahasa santun dan menghormati martabat orang lain.',
        P
      ),
      makePg(
        ppknViiiId,
        31,
        'Dalam suatu kegiatan pemilihan ketua Karang Taruna, Andi menemukan teman-temannya melakukan kecurangan dengan memanipulasi data pemilih. Jika Andi berani menjalankan UUD 1945, tindakan yang seharusnya dilakukan adalah ....',
        [
          'Diam saja demi menjaga pertemanan',
          'Ikut serta agar kandidatnya menang',
          'Melaporkan dan meminta proses pemilihan diulang secara jujur',
          'Membiarkan karena bukan urusannya',
        ],
        'C',
        'Menolak kecurangan dan memperjuangkan pemilihan yang jujur serta adil selaras dengan nilai demokrasi konstitusional.',
        P
      ),
      makePg(
        ppknViiiId,
        32,
        'Kewajiban warga negara yang diatur dalam Pasal 30 UUD 1945 adalah ....',
        [
          'Menjaga keberagaman budaya',
          'Ikut serta dalam usaha pertahanan dan keamanan',
          'Mendapat pendidikan',
          'Kebebasan memilih agama',
        ],
        'B',
        'Pasal 30 ayat (1) UUD 1945 menegaskan tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.',
        P
      ),
      makePg(
        ppknViiiId,
        33,
        'Keluarga Kampung sepakat untuk mengadakan kerja bakti membersihkan sungai setiap bulan. Namun, Dito menolak dengan alasan sungai bukan miliknya. Sikap yang mencerminkan keberanian menjalankan UUD 1945 adalah ....',
        [
          'Ikut kerja bakti karena menjaga lingkungan adalah tanggung jawab bersama',
          'Memaksa Dito dengan ancaman',
          'Mengabaikan kegiatan tersebut',
          'Menyuruh orang lain melakukannya',
        ],
        'A',
        'Kepedulian menjaga lingkungan hidup bersama mencerminkan semangat gotong royong dan hak atas lingkungan bersih.',
        P
      ),
      makePg(
        ppknViiiId,
        34,
        'Saat rapat warga, seorang bapak mengusulkan agar bantuan sosial hanya diberikan kepada warga yang dekat dengan ketua RT. Sikap yang sesuai nilai UUD 1945 Pasal 27 adalah ....',
        [
          'Menolak dan meminta pembagian dilakukan dengan adil dan transparan',
          'Menyetujui agar tidak dianggap melawan',
          'Diam karena bantuan tidak penting',
          'Menyarankan diberikan kepada golongan tertentu',
        ],
        'A',
        'Pasal 27 ayat (1) menjamin kesamaan kedudukan di dalam hukum dan pemerintahan, sehingga bantuan harus adil tanpa pilih kasih.',
        P
      ),
      makePg(
        ppknViiiId,
        35,
        'Di sekolah, Edo melihat ada teman yang merusak fasilitas umum namun tidak ada yang berani melapor. Tindakan Edo yang sesuai UUD 1945 adalah ....',
        [
          'Diam saja karena takut dimusuhi',
          'Membantu menyembunyikan kejadian',
          'Melaporkan kepada guru agar tidak terulang',
          'Mengajak murid lain untuk membalas',
        ],
        'C',
        'Berani melapor kepada pihak sekolah untuk menegakkan tata tertib adalah bentuk ketaatan terhadap hukum dan aturan.',
        P
      ),
      makePg(
        ppknViiiId,
        36,
        'Menghormati hak tetangga untuk beribadah sesuai agamanya menunjukkan penerapan UUD 1945 pasal ....',
        ['27', '28', '33', '29'],
        'D',
        'Pasal 29 ayat (2) UUD 1945 menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agama dan beribadat menurut agamanya.',
        P
      ),
      makePg(
        ppknViiiId,
        37,
        'Melaporkan pelanggaran hukum yang merugikan lingkungan sekitar menunjukkan sikap berani ....',
        [
          'Mendapatkan perhatian sosial',
          'Menegakkan keadilan sesuai prinsip hukum',
          'Mencari kesalahan orang lain',
          'Menghindari masalah',
        ],
        'B',
        'Partisipasi aktif melaporkan pelanggaran hukum adalah bentuk kepedulian menegakkan keadilan.',
        P
      ),
      makePg(
        ppknViiiId,
        38,
        'Ikut serta dalam kegiatan Siskamling adalah bentuk pelaksanaan kewajiban untuk ....',
        [
          'Memperoleh hadiah',
          'Menunjukkan kemampuan fisik',
          'Menghindari perintah RT',
          'Menjaga keamanan lingkungan',
        ],
        'D',
        'Siskamling merupakan wujud peran serta warga dalam menjaga keamanan dan ketertiban lingkungan.',
        P
      ),
      makePg(
        ppknViiiId,
        39,
        'UUD NRI Tahun 1945 adalah ....',
        [
          'Hukum dasar tertinggi di Indonesia',
          'Peraturan pemerintah pengganti undang-undang',
          'Keputusan Presiden',
          'Peraturan daerah',
        ],
        'A',
        'UUD NRI Tahun 1945 merupakan konstitusi sekaligus hukum dasar tertulis tertinggi di Negara Kesatuan Republik Indonesia.',
        P
      ),
      makePg(
        ppknViiiId,
        40,
        'Salah satu prinsip dasar yang terkandung dalam UUD NRI Tahun 1945 adalah ....',
        ['Monarki absolut', 'Oligarki', 'Demokrasi', 'Otokrasi'],
        'C',
        'UUD NRI Tahun 1945 menganut prinsip kedaulatan rakyat (demokrasi) dalam sistem negara hukum.',
        P
      ),
    ],
  };
}
