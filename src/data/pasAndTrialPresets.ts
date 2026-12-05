import { Exam, Question } from '../types/cbt';
import { INITIAL_CLASSES } from './mockData';

const ALL_CLASSES_VII = INITIAL_CLASSES.filter(c => c.name.startsWith('VII-')).map(c => c.name);
const ALL_CLASSES_VIII = INITIAL_CLASSES.filter(c => c.name.startsWith('VIII-')).map(c => c.name);
const ALL_CLASSES_IX = INITIAL_CLASSES.filter(c => c.name.startsWith('IX-')).map(c => c.name);
const ALL_24_CLASSES = [...ALL_CLASSES_VII, ...ALL_CLASSES_VIII, ...ALL_CLASSES_IX];

interface PasScheduleBlueprint {
  code: string;
  dayLabel: string;
  examDate: string;
  startTime: string;
  endTime: string;
  subject: string;
  totalQuestions: number;
  teacherId: string;
  teacherName: string;
  requiredAgama?: 'Islam' | 'Kristen' | 'Katolik';
}

const PAS_BLUEPRINTS: PasScheduleBlueprint[] = [
  // Hari ke-1 (Senin, 7 Desember 2026)
  {
    code: 'h1-ipa',
    dayLabel: 'Hari ke-1',
    examDate: '2026-12-07',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Ilmu Pengetahuan Alam (IPA)',
    totalQuestions: 30,
    teacherId: 'usr-guru-3',
    teacherName: 'Ibu Rina Melati, S.Si',
  },
  {
    code: 'h1-ppkn',
    dayLabel: 'Hari ke-1',
    examDate: '2026-12-07',
    startTime: '09:30',
    endTime: '11:00',
    subject: 'Pendidikan Pancasila & Kewarganegaraan (PPKn)',
    totalQuestions: 40,
    teacherId: 'usr-guru-8',
    teacherName: 'Ibu Ratna Dewi, S.Pd',
  },
  // Hari ke-2 (Selasa, 8 Desember 2026)
  {
    code: 'h2-mat',
    dayLabel: 'Hari ke-2',
    examDate: '2026-12-08',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Matematika',
    totalQuestions: 30,
    teacherId: 'usr-guru-1',
    teacherName: 'Ibu Sri Wahyuni, S.Pd',
  },
  {
    code: 'h2-ips',
    dayLabel: 'Hari ke-2',
    examDate: '2026-12-08',
    startTime: '09:30',
    endTime: '11:00',
    subject: 'Ilmu Pengetahuan Sosial (IPS)',
    totalQuestions: 40,
    teacherId: 'usr-guru-7',
    teacherName: 'Ibu Dewi Astuti, M.Pd',
  },
  // Hari ke-3 (Rabu, 9 Desember 2026)
  {
    code: 'h3-bin',
    dayLabel: 'Hari ke-3',
    examDate: '2026-12-09',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Bahasa Indonesia',
    totalQuestions: 40,
    teacherId: 'usr-guru-2',
    teacherName: 'Bpk. Hendra Saputra, M.Pd',
  },
  {
    code: 'h3-sbk',
    dayLabel: 'Hari ke-3',
    examDate: '2026-12-09',
    startTime: '09:30',
    endTime: '11:00',
    subject: 'Seni Budaya',
    totalQuestions: 40,
    teacherId: 'usr-guru-2',
    teacherName: 'Ibu Maya Safitri, S.Pd',
  },
  // Hari ke-4 (Kamis, 10 Desember 2026)
  {
    code: 'h4-big',
    dayLabel: 'Hari ke-4',
    examDate: '2026-12-10',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Bahasa Inggris',
    totalQuestions: 40,
    teacherId: 'usr-guru-6',
    teacherName: 'Bpk. Danang Prasetyo, M.Hum',
  },
  {
    code: 'h4-pjok',
    dayLabel: 'Hari ke-4',
    examDate: '2026-12-10',
    startTime: '09:30',
    endTime: '11:00',
    subject: 'PJOK (Pendidikan Jasmani & Olahraga)',
    totalQuestions: 40,
    teacherId: 'usr-guru-6',
    teacherName: 'Bpk. Arif Rahman, S.Pd',
  },
  // Hari ke-5 (Jumat, 11 Desember 2026 — Agama hanya Islam, Kristen, Katolik + TIK/Informatika)
  {
    code: 'h5-pai',
    dayLabel: 'Hari ke-5',
    examDate: '2026-12-11',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Pendidikan Agama Islam & Budi Pekerti',
    totalQuestions: 40,
    teacherId: 'usr-guru-9',
    teacherName: 'Bpk. Ahmad Dahlan, S.Ag',
    requiredAgama: 'Islam',
  },
  {
    code: 'h5-pak',
    dayLabel: 'Hari ke-5',
    examDate: '2026-12-11',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Pendidikan Agama Kristen Protestan & Budi Pekerti',
    totalQuestions: 40,
    teacherId: 'usr-guru-10',
    teacherName: 'Pdt. Johanes Simanjuntak, M.Th',
    requiredAgama: 'Kristen',
  },
  {
    code: 'h5-pkt',
    dayLabel: 'Hari ke-5',
    examDate: '2026-12-11',
    startTime: '07:30',
    endTime: '09:00',
    subject: 'Pendidikan Agama Katolik & Budi Pekerti',
    totalQuestions: 40,
    teacherId: 'usr-admin-1',
    teacherName: 'Frater Antonius Maryadi, S.Ag',
    requiredAgama: 'Katolik',
  },
  {
    code: 'h5-tik',
    dayLabel: 'Hari ke-5',
    examDate: '2026-12-11',
    startTime: '09:30',
    endTime: '11:00',
    subject: 'Informatika',
    totalQuestions: 40,
    teacherId: 'usr-admin-1',
    teacherName: 'Bpk. Suryadi, M.Kom',
  },
];

const GRADE_TIERS: Array<{ key: 'vii' | 'viii' | 'ix'; label: string; classes: string[]; tokenSuffix: string }> = [
  { key: 'vii', label: 'Kelas VII (VII-1 s/d VII-8)', classes: ALL_CLASSES_VII, tokenSuffix: '7' },
  { key: 'viii', label: 'Kelas VIII (VIII-1 s/d VIII-8)', classes: ALL_CLASSES_VIII, tokenSuffix: '8' },
  { key: 'ix', label: 'Kelas IX (IX-1 s/d IX-8)', classes: ALL_CLASSES_IX, tokenSuffix: '9' },
];

export function buildPasDraftExams(): Exam[] {
  const drafts: Exam[] = [];
  const pasQuestionsMap = buildPasQuestionsMap();

  for (const tier of GRADE_TIERS) {
    for (let idx = 0; idx < PAS_BLUEPRINTS.length; idx++) {
      const bp = PAS_BLUEPRINTS[idx];
      const id = `pas-draft-${bp.code}-${tier.key}`;
      const hasPresetQuestions = (pasQuestionsMap[id]?.length || 0) > 0;
      const shortSubject =
        bp.subject === 'Ilmu Pengetahuan Alam (IPA)'
          ? 'IPA'
          : bp.subject === 'Ilmu Pengetahuan Sosial (IPS)'
          ? 'IPS'
          : bp.subject === 'Pendidikan Pancasila & Kewarganegaraan (PPKn)'
          ? 'PPKn'
          : bp.subject === 'PJOK (Pendidikan Jasmani & Olahraga)'
          ? 'PJOK'
          : bp.subject === 'Informatika'
          ? 'TIK / Informatika'
          : bp.subject;

      const tokenPrefix = bp.code.split('-')[1].toUpperCase().slice(0, 3);
      const token = `PAS${tokenPrefix}${tier.tokenSuffix}`.slice(0, 8);

      const exam: Exam = {
        id,
        title: `PAS - ${shortSubject} (${tier.key.toUpperCase()}-1 s/d ${tier.key.toUpperCase()}-8)`,
        subject: bp.subject,
        gradeLevel: tier.label,
        targetClasses: tier.classes,
        durationMinutes: 90,
        totalQuestions: bp.totalQuestions,
        token,
        isTokenActive: false,
        dayLabel: bp.dayLabel,
        examDate: bp.examDate,
        startTime: bp.startTime,
        endTime: bp.endTime,
        status: hasPresetQuestions ? 'published' : 'draft',
        createdByTeacherId: bp.teacherId,
        teacherName: bp.teacherName,
        subjectTeachers: [bp.teacherName],
        guruPengawas: 'Pengawas Ruang Terjadwal',
        kkm: 75,
        randomizeQuestions: true,
        randomizeOptions: true,
        showScoreImmediate: false,
        publishAnswers: false,
        maxViolationsAllowed: 3,
        examCategory: 'PAS',
      };

      if (bp.requiredAgama) {
        exam.requiredAgama = bp.requiredAgama;
      }

      drafts.push(exam);
    }
  }

  return drafts;
}

function makePg(
  examId: string,
  number: number,
  questionText: string,
  options: [string, string, string, string],
  correctAnswer: 'A' | 'B' | 'C' | 'D',
  explanation: string,
  points = 10,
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

export function buildTrialExamsAndQuestions(): {
  exams: Exam[];
  questionsMap: Record<string, Question[]>;
} {
  const trialPknId = 'trial-pkn-40-all';
  const trialIpaId = 'trial-ipa-40-all';
  const P = 2.5; // 40 soal x 2.5 = 100

  const exams: Exam[] = [
    {
      id: trialPknId,
      title: 'Uji Coba Serentak - PPKn (40 Soal Gabungan Mapel)',
      subject: 'Pendidikan Pancasila & Kewarganegaraan (PPKn)',
      gradeLevel: 'Semua Rombel (VII-1 s/d IX-8)',
      targetClasses: ALL_24_CLASSES,
      durationMinutes: 90,
      totalQuestions: 40,
      token: 'SMPN1PANDAN',
      isTokenActive: true,
      dayLabel: 'Uji Coba Serentak Sesi 1 (40 Soal)',
      examDate: '2026-12-05',
      startTime: '07:30',
      endTime: '11:00',
      status: 'published',
      createdByTeacherId: 'usr-guru-8',
      teacherName: 'Ibu Ratna Dewi, S.Pd',
      subjectTeachers: ['Ibu Ratna Dewi, S.Pd'],
      guruPengawas: 'Tim Proktor Sekolah',
      kkm: 75,
      randomizeQuestions: true,
      randomizeOptions: true,
      showScoreImmediate: false,
      publishAnswers: false,
      maxViolationsAllowed: 3,
    },
    {
      id: trialIpaId,
      title: 'Uji Coba Serentak - IPA (40 Soal)',
      subject: 'Ilmu Pengetahuan Alam (IPA)',
      gradeLevel: 'Semua Rombel (VII-1 s/d IX-8)',
      targetClasses: ALL_24_CLASSES,
      durationMinutes: 90,
      totalQuestions: 40,
      token: 'SMPN1PANDAN',
      isTokenActive: true,
      dayLabel: 'Uji Coba Serentak Sesi 2 (40 Soal)',
      examDate: '2026-12-05',
      startTime: '07:30',
      endTime: '11:00',
      status: 'published',
      createdByTeacherId: 'usr-guru-3',
      teacherName: 'Ibu Rina Melati, S.Si',
      subjectTeachers: ['Ibu Rina Melati, S.Si'],
      guruPengawas: 'Tim Proktor Sekolah',
      kkm: 75,
      randomizeQuestions: true,
      randomizeOptions: true,
      showScoreImmediate: false,
      publishAnswers: false,
      maxViolationsAllowed: 3,
    },
  ];

  const questionsMap: Record<string, Question[]> = {
    [trialPknId]: [
      // 1-6: PPKn
      makePg(trialPknId, 1, '[PPKn] Dasar negara Republik Indonesia yang tercantum dalam Pembukaan UUD NRI Tahun 1945 alinea keempat adalah...', ['Bhinneka Tunggal Ika', 'Pancasila', 'Sumpah Pemuda', 'Proklamasi Kemerdekaan'], 'B', 'Pancasila ditetapkan sebagai dasar negara Republik Indonesia dalam Pembukaan UUD 1945 alinea ke-4.', P),
      makePg(trialPknId, 2, '[PPKn] Lambang sila keempat Pancasila yang berbunyi "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan" adalah...', ['Bintang', 'Rantai emas', 'Pohon beringin', 'Kepala banteng'], 'D', 'Kepala banteng melambangkan sila keempat Pancasila.', P),
      makePg(trialPknId, 3, '[PPKn] Norma yang bersumber dari hati nurani manusia dan mengatur tentang baik dan buruknya suatu perbuatan disebut norma...', ['Hukum', 'Kesopanan', 'Kesusilaan', 'Adat'], 'C', 'Norma kesusilaan bersumber dari bisikan hati nurani manusia.', P),
      makePg(trialPknId, 4, '[PPKn] Semboyan "Bhinneka Tunggal Ika" yang berarti berbeda-beda tetapi tetap satu jua berasal dari kitab...', ['Negarakertagama', 'Sutasoma', 'Pararaton', 'Arjunawiwaha'], 'B', 'Semboyan Bhinneka Tunggal Ika tertulis dalam Kitab Sutasoma karya Mpu Tantular.', P),
      makePg(trialPknId, 5, '[PPKn] Bentuk negara Indonesia menurut Pasal 1 Ayat (1) UUD NRI Tahun 1945 adalah...', ['Negara Serikat', 'Negara Kesatuan yang berbentuk Republik', 'Negara Monarki Konstitusional', 'Negara Persemakmuran'], 'B', 'Pasal 1 Ayat (1) UUD 1945 menyatakan Indonesia adalah Negara Kesatuan yang berbentuk Republik.', P),
      makePg(trialPknId, 6, '[PPKn] Cara penyelesaian masalah bersama di kelas seperti pemilihan pengurus kelas sebaiknya dilakukan melalui...', ['Pemaksaan kehendak', 'Musyawarah untuk mufakat', 'Penunjukan sepihak', 'Pertikaian antar kelompok'], 'B', 'Musyawarah untuk mufakat adalah ciri utama demokrasi Pancasila.', P),

      // 7-12: IPA
      makePg(trialPknId, 7, '[IPA] Satuan Internasional (SI) untuk besaran pokok panjang dan massa berturut-turut adalah...', ['Sentimeter dan gram', 'Meter dan kilogram', 'Kilometer dan ton', 'Meter dan newton'], 'B', 'Dalam SI, satuan panjang adalah meter (m) dan satuan massa adalah kilogram (kg).', P),
      makePg(trialPknId, 8, '[IPA] Perubahan wujud zat dari padat langsung menjadi gas tanpa melalui fase cair disebut...', ['Mencair', 'Menguap', 'Menyublim', 'Mengkristal'], 'C', 'Perubahan wujud padat langsung menjadi gas disebut menyublim, misalnya kapur barus.', P),
      makePg(trialPknId, 9, '[IPA] Organel sel tumbuhan yang berfungsi sebagai tempat berlangsungnya proses fotosintesis adalah...', ['Mitokondria', 'Kloroplas', 'Ribosom', 'Lisosom'], 'B', 'Kloroplas mengandung klorofil yang berperan menangkap energi cahaya untuk fotosintesis.', P),
      makePg(trialPknId, 10, '[IPA] Sebuah benda bermassa 4 kg didorong sehingga mengalami percepatan 3 m/s². Besar gaya yang bekerja pada benda tersebut adalah...', ['7 N', '12 N', '1,33 N', '24 N'], 'B', 'Berdasarkan Hukum II Newton: F = m × a = 4 × 3 = 12 N.', P),
      makePg(trialPknId, 11, '[IPA] Bagian darah yang berfungsi mengikat dan mengedarkan oksigen ke seluruh tubuh adalah...', ['Sel darah putih (leukosit)', 'Sel darah merah (eritrosit)', 'Keping darah (trombosit)', 'Plasma darah'], 'B', 'Sel darah merah mengandung hemoglobin yang bertugas mengikat oksigen.', P),
      makePg(trialPknId, 12, '[IPA] Lapisan atmosfer bumi yang mengandung lapisan ozon untuk melindungi bumi dari radiasi sinar ultraviolet adalah...', ['Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'], 'B', 'Lapisan ozon berada di lapisan stratosfer.', P),

      // 13-18: Matematika
      makePg(trialPknId, 13, '[Matematika] Hasil dari -12 + 7 × (-4) - (-10) adalah...', ['-30', '-10', '30', '10'], 'A', 'Perkalian dikerjakan terlebih dahulu: -12 + (-28) + 10 = -40 + 10 = -30.', P),
      makePg(trialPknId, 14, '[Matematika] Bentuk paling sederhana dari perbandingan 45 menit : 1,5 jam adalah...', ['1 : 2', '2 : 3', '3 : 4', '1 : 3'], 'A', '1,5 jam = 90 menit, sehingga 45 : 90 = 1 : 2.', P),
      makePg(trialPknId, 15, '[Matematika] Jika 3x - 5 = 16, maka nilai x + 4 adalah...', ['7', '9', '11', '13'], 'C', '3x = 21 → x = 7, sehingga x + 4 = 7 + 4 = 11.', P),
      makePg(trialPknId, 16, '[Matematika] Sebuah segitiga siku-siku memiliki panjang sisi siku-siku 6 cm dan 8 cm. Panjang sisi miring (hipotenusa) segitiga tersebut adalah...', ['10 cm', '12 cm', '14 cm', '48 cm'], 'A', 'Menurut Teorema Pythagoras: √(6² + 8²) = √(36 + 64) = √100 = 10 cm.', P),
      makePg(trialPknId, 17, '[Matematika] Keliling sebuah lingkaran dengan panjang jari-jari 14 cm (π = 22/7) adalah...', ['44 cm', '66 cm', '88 cm', '154 cm'], 'C', 'Keliling = 2 × π × r = 2 × (22/7) × 14 = 88 cm.', P),
      makePg(trialPknId, 18, '[Matematika] Nilai ulangan lima siswa adalah 75, 80, 85, 90, dan 70. Nilai rata-rata (mean) kelima siswa tersebut adalah...', ['78', '80', '82', '85'], 'B', 'Jumlah nilai = 400, rata-rata = 400 / 5 = 80.', P),

      // 19-24: Bahasa Indonesia
      makePg(trialPknId, 19, '[B. Indonesia] Gagasan utama yang menjadi dasar pengembangan sebuah paragraf disebut...', ['Kalimat penjelas', 'Ide pokok', 'Sinonim', 'Konjungsi'], 'B', 'Ide pokok merupakan gagasan utama yang menjiwai keseluruhan paragraf.', P),
      makePg(trialPknId, 20, '[B. Indonesia] Kalimat "Angin malam berbisik lembut menyapa dedaunan" menggunakan majas...', ['Hiperbola', 'Personifikasi', 'Metafora', 'Simile'], 'B', 'Personifikasi mengumpamakan benda mati seolah-olah memiliki sifat atau perilaku manusia.', P),
      makePg(trialPknId, 21, '[B. Indonesia] Teks yang menjelaskan proses terjadinya suatu fenomena alam, sosial, atau budaya secara sebab akibat disebut teks...', ['Deskripsi', 'Prosedur', 'Eksplanasi', 'Persuasi'], 'C', 'Teks eksplanasi memaparkan proses mengapa dan bagaimana suatu fenomena terjadi.', P),
      makePg(trialPknId, 22, '[B. Indonesia] Penulisan kata baku yang tepat sesuai kaidah PUEBI/EYD berikut ini adalah...', ['Apotik dan praktek', 'Apotek dan praktik', 'Ijin dan nasehat', 'Resiko dan sistim'], 'B', 'Bentuk kata baku menurut KBBI adalah apotek dan praktik.', P),
      makePg(trialPknId, 23, '[B. Indonesia] Kalimat berikut yang merupakan kalimat efektif adalah...', ['Bagi para hadirin dimohon berdiri sejenak.', 'Hadirin dimohon berdiri sejenak.', 'Kepada semua para siswa harap berkumpul.', 'Para siswa-siswi sekalian diharapkan masuk kelas.'], 'B', 'Kalimat efektif tidak menggunakan kata ganda yang mubazir seperti "para hadirin" atau "semua para".', P),
      makePg(trialPknId, 24, '[B. Indonesia] Bagian teks berita yang memuat inti pokok peristiwa secara singkat (unsur ADIKSIMBA) di awal berita disebut...', ['Teras berita (lead)', 'Tubuh berita', 'Ekor berita', 'Daftar pustaka'], 'A', 'Teras berita (lead) berada di paragraf pembuka dan merangkum pokok informasi berita.', P),

      // 25-30: Bahasa Inggris
      makePg(trialPknId, 25, '[B. Inggris] Budi: "Thank you very much for lending me your dictionary." Rani: "..."', ['I am sorry to hear that', 'You are welcome', 'Nice to meet you', 'Good luck'], 'B', '"You are welcome" adalah respons sopan untuk menjawab ucapan terima kasih.', P),
      makePg(trialPknId, 26, '[B. Inggris] She always ... to school by bicycle every morning.', ['go', 'goes', 'went', 'going'], 'B', 'Simple Present Tense dengan subjek tunggal "She" menggunakan verb + s/es yaitu "goes".', P),
      makePg(trialPknId, 27, '[B. Inggris] Last Sunday, my family and I ... Lake Toba together.', ['visit', 'visits', 'visited', 'visiting'], 'C', 'Keterangan waktu lampau "Last Sunday" menggunakan Simple Past Tense (verb-2: visited).', P),
      makePg(trialPknId, 28, '[B. Inggris] What is the communicative purpose of a narrative text?', ['To describe a specific object in detail', 'To amuse or entertain the readers with a story', 'To tell how to make something step by step', 'To persuade people to buy a product'], 'B', 'Narrative text bertujuan menghibur pembaca melalui rangkaian kisah.', P),
      makePg(trialPknId, 29, '[B. Inggris] Look at the notice: "KEEP SILENT! EXAM IN PROGRESS." What does the notice mean?', ['Students must talk loudly inside the room', 'Students are not allowed to make noise during the exam', 'The exam has already finished', 'Everyone may enter the room freely'], 'B', '"Keep silent" berarti dilarang membuat keributan selama ujian berlangsung.', P),
      makePg(trialPknId, 30, '[B. Inggris] Choose the correct antonym (opposite meaning) of the word "diligent":', ['Smart', 'Honest', 'Lazy', 'Polite'], 'C', 'Lawan kata dari "diligent" (rajin) adalah "lazy" (malas).', P),

      // 31-34: IPS
      makePg(trialPknId, 31, '[IPS] Secara geografis, wilayah Indonesia terletak di antara dua samudra, yaitu...', ['Samudra Atlantik dan Samudra Arktik', 'Samudra Hindia dan Samudra Pasifik', 'Samudra Pasifik dan Samudra Atlantik', 'Samudra Hindia dan Samudra Arktik'], 'B', 'Indonesia diapit oleh Samudra Hindia dan Samudra Pasifik serta Benua Asia dan Benua Australia.', P),
      makePg(trialPknId, 32, '[IPS] Hubungan timbal balik antara individu dengan individu, individu dengan kelompok, maupun kelompok dengan kelompok disebut...', ['Stratifikasi sosial', 'Interaksi sosial', 'Mobilitas sosial', 'Konflik sosial'], 'B', 'Interaksi sosial adalah hubungan timbal balik yang dinamis antaranggota masyarakat.', P),
      makePg(trialPknId, 33, '[IPS] Pelaku kegiatan ekonomi yang bertugas menyalurkan barang dan jasa dari produsen kepada konsumen disebut...', ['Produsen', 'Distributor', 'Konsumen', 'Investor'], 'B', 'Distributor melakukan kegiatan distribusi untuk menyalurkan barang dari produsen ke konsumen.', P),
      makePg(trialPknId, 34, '[IPS] Naskah Proklamasi Kemerdekaan Indonesia pada tanggal 17 Agustus 1945 diketik oleh...', ['Sukarni', 'Sayuti Melik', 'Ahmad Soebardjo', 'B.M. Diah'], 'B', 'Sayuti Melik mengetik naskah autentik Proklamasi Kemerdekaan Indonesia.', P),

      // 35-37: PJOK
      makePg(trialPknId, 35, '[PJOK] Jumlah pemain inti dalam satu regu permainan bola voli di lapangan adalah...', ['5 orang', '6 orang', '9 orang', '11 orang'], 'B', 'Setiap regu bola voli terdiri atas 6 pemain inti di lapangan.', P),
      makePg(trialPknId, 36, '[PJOK] Teknik dasar menghentikan atau mengontrol bola dalam permainan sepak bola bertujuan untuk...', ['Membuang bola keluar lapangan', 'Menguasai bola agar mudah diarahkan pada gerakan berikutnya', 'Melanggar pemain lawan', 'Mengakhiri pertandingan'], 'B', 'Mengontrol bola bertujuan menguasai bola sebelum dioper atau ditembakkan.', P),
      makePg(trialPknId, 37, '[PJOK] Latihan lari jarak menengah atau joging secara teratur bermanfaat utama untuk meningkatkan...', ['Daya tahan jantung dan paru-paru', 'Ketajaman penglihatan', 'Tinggi badan secara instan', 'Keseimbangan pendengaran'], 'A', 'Latihan aerobik seperti joging melatih daya tahan kardiorespirasi (jantung dan paru-paru).', P),

      // 38-40: Seni Budaya & Informatika
      makePg(trialPknId, 38, '[Seni Budaya] Seni membuat motif hias di atas kain dengan menggunakan malam (lilin) dan canting disebut...', ['Tenun ikat', 'Batik', 'Bordir', 'Sulam'], 'B', 'Batik tradisional menggunakan canting dan malam untuk merintang warna pada kain.', P),
      makePg(trialPknId, 39, '[Informatika] Perangkat keras komputer yang berfungsi sebagai otak pemrosesan data dan perintah program adalah...', ['Printer', 'CPU / Processor', 'Scanner', 'Monitor'], 'B', 'CPU (Central Processing Unit) memproses seluruh instruksi dan perhitungan komputer.', P),
      makePg(trialPknId, 40, '[Informatika] Sikap bijak menjaga keamanan akun ujian maupun media sosial di era digital adalah...', ['Membagikan password kepada semua teman', 'Menggunakan kata sandi yang kuat dan merahasiakannya', 'Mengklik semua tautan mencurigakan tanpa memeriksa', 'Menggunakan tanggal lahir yang sama untuk semua akun publik'], 'B', 'Password harus kuat dan dijaga kerahasiaannya agar akun tidak disalahgunakan.', P),
    ],
    [trialIpaId]: [
      makePg(trialIpaId, 1, 'Besaran pokok dalam Sistem Internasional (SI) yang memiliki satuan kelvin (K) adalah...', ['Kuat arus listrik', 'Suhu', 'Intensitas cahaya', 'Jumlah zat'], 'B', 'Satuan SI untuk suhu adalah kelvin (K).', P),
      makePg(trialIpaId, 2, 'Alat ukur yang paling tepat digunakan untuk mengukur ketebalan sehelai pelat logam tipis hingga ketelitian 0,01 mm adalah...', ['Mistar', 'Meteran gulung', 'Mikrometer sekrup', 'Neraca ohaus'], 'C', 'Mikrometer sekrup memiliki ketelitian 0,01 mm.', P),
      makePg(trialIpaId, 3, 'Perubahan wujud zat dari gas menjadi cair seperti terbentuknya embun di pagi hari disebut...', ['Mencair', 'Membeku', 'Mengembun', 'Menyublim'], 'C', 'Gas berubah menjadi cair disebut mengembun (kondensasi).', P),
      makePg(trialIpaId, 4, 'Sifat partikel pada zat padat yang membedakannya dari zat cair dan gas adalah...', ['Letak partikel sangat berjauhan dan bergerak bebas', 'Gaya tarik antarpartikel sangat lemah', 'Letak partikel berdekatan dan tersusun teratur', 'Bentuk dan volumenya selalu berubah'], 'C', 'Partikel zat padat tersusun rapat, teratur, dan memiliki gaya tarik sangat kuat.', P),
      makePg(trialIpaId, 5, 'Perpindahan kalor yang tidak memerlukan zat perantara (medium), seperti panas matahari sampai ke bumi, disebut...', ['Konduksi', 'Konveksi', 'Radiasi', 'Evaporasi'], 'C', 'Radiasi adalah perpindahan panas secara pancaran tanpa medium.', P),
      makePg(trialIpaId, 6, 'Suhu air diukur menggunakan termometer Celcius menunjukkan angka 40°C. Jika dinyatakan dalam skala Reamur, suhu air tersebut adalah...', ['32°R', '40°R', '50°R', '72°R'], 'A', 'T(R) = (4/5) × 40 = 32°R.', P),
      makePg(trialIpaId, 7, 'Ciri makhluk hidup yang bertujuan mempertahankan kelestarian jenisnya agar tidak punah adalah...', ['Bernapas', 'Berkembang biak', 'Peka terhadap rangsang', 'Mengeluarkan zat sisa'], 'B', 'Berkembang biak (reproduksi) menghasilkan keturunan untuk melestarikan jenisnya.', P),
      makePg(trialIpaId, 8, 'Urutan tingkatan organisasi kehidupan dari yang paling sederhana hingga kompleks adalah...', ['Sel → jaringan → organ → sistem organ → organisme', 'Jaringan → sel → organ → organisme → sistem organ', 'Sel → organ → jaringan → sistem organ → organisme', 'Organisme → sistem organ → organ → jaringan → sel'], 'A', 'Urutan yang benar adalah sel → jaringan → organ → sistem organ → organisme.', P),
      makePg(trialIpaId, 9, 'Organel sel yang berfungsi sebagai tempat respirasi sel untuk menghasilkan energi (ATP) adalah...', ['Kloroplas', 'Mitokondria', 'Vakuola', 'Dinding sel'], 'B', 'Mitokondria dikenal sebagai pusat penghasil energi sel melalui respirasi seluler.', P),
      makePg(trialIpaId, 10, 'Dalam suatu ekosistem sawah, organisme yang berperan sebagai produsen utama adalah...', ['Belalang', 'Katak', 'Tanaman padi', 'Jamur pengurai'], 'C', 'Tumbuhan hijau seperti padi mampu membuat makanan sendiri melalui fotosintesis.', P),
      makePg(trialIpaId, 11, 'Hubungan antara benalu yang menempel pada pohon mangga dan menyerap sari makanan inangnya disebut simbiosis...', ['Mutualisme', 'Komensalisme', 'Parasitisme', 'Amensalisme'], 'C', 'Benalu untung sedangkan pohon mangga dirugikan sehingga disebut parasitisme.', P),
      makePg(trialIpaId, 12, 'Zat pencemar udara yang paling berbahaya karena mengikat hemoglobin lebih kuat daripada oksigen adalah...', ['Oksigen (O₂)', 'Karbon monoksida (CO)', 'Nitrogen (N₂)', 'Uap air (H₂O)'], 'B', 'Gas CO memiliki afinitas jauh lebih tinggi terhadap hemoglobin dibanding O₂.', P),
      makePg(trialIpaId, 13, 'Sebuah mobil menempuh jarak 120 km dalam waktu 2 jam. Kecepatan rata-rata mobil tersebut adalah...', ['40 km/jam', '60 km/jam', '80 km/jam', '240 km/jam'], 'B', 'v = s / t = 120 / 2 = 60 km/jam.', P),
      makePg(trialIpaId, 14, 'Ketika bus yang sedang melaju kencang direm mendadak, penumpang terdorong ke depan. Peristiwa ini sesuai dengan...', ['Hukum I Newton (Kelembaman)', 'Hukum II Newton', 'Hukum III Newton', 'Hukum Archimedes'], 'A', 'Hukum I Newton menjelaskan kecenderungan benda mempertahankan keadaan geraknya.', P),
      makePg(trialIpaId, 15, 'Usaha yang dilakukan oleh sebuah gaya sebesar 25 N untuk memindahkan benda sejauh 4 meter adalah...', ['6,25 Joule', '29 Joule', '100 Joule', '200 Joule'], 'C', 'W = F × s = 25 × 4 = 100 Joule.', P),
      makePg(trialIpaId, 16, 'Contoh pesawat sederhana yang termasuk pengungkit (tuas) jenis pertama adalah...', ['Sekop dan penjepit es', 'Gunting dan jungkat-jungkit', 'Gerobak dorong satu roda', 'Tangga dan papan miring'], 'B', 'Pada gunting dan jungkat-jungkit, titik tumpu berada di antara beban dan kuasa.', P),
      makePg(trialIpaId, 17, 'Sendi pada lutut dan siku yang hanya memungkinkan gerakan ke satu arah disebut...', ['Sendi peluru', 'Sendi engsel', 'Sendi putar', 'Sendi pelana'], 'B', 'Sendi engsel bergerak satu arah seperti engsel pintu, terdapat pada siku dan lutut.', P),
      makePg(trialIpaId, 18, 'Enzim pada lambung yang berfungsi mengubah protein menjadi pepton adalah...', ['Amilase', 'Pepsin', 'Lipase', 'Ptialin'], 'B', 'Pepsin bekerja di lambung untuk memecah protein menjadi pepton.', P),
      makePg(trialIpaId, 19, 'Pembuluh darah yang membawa darah kaya oksigen keluar dari bilik kiri jantung menuju seluruh tubuh adalah...', ['Vena kava', 'Arteri pulmonalis', 'Aorta', 'Vena pulmonalis'], 'C', 'Aorta adalah arteri terbesar yang mengalirkan darah beroksigen dari bilik kiri ke seluruh tubuh.', P),
      makePg(trialIpaId, 20, 'Tekanan hidrostatis pada dasar bejana berisi air dipengaruhi oleh faktor berikut, kecuali...', ['Massa jenis zat cair', 'Percepatan gravitasi', 'Kedalaman zat cair', 'Luas permukaan dasar bejana'], 'D', 'Tekanan hidrostatis P = ρ × g × h, tidak bergantung pada luas penampang bejana.', P),
      makePg(trialIpaId, 21, 'Pertukaran gas oksigen dan karbon dioksida di dalam paru-paru berlangsung pada bagian...', ['Trakea', 'Bronkus', 'Alveolus', 'Laring'], 'C', 'Alveolus memiliki dinding sangat tipis dan dikelilingi kapiler darah untuk difusi gas.', P),
      makePg(trialIpaId, 22, 'Organ ekskresi manusia yang berfungsi menyaring darah dan mengeluarkan zat sisa berupa urine adalah...', ['Hati', 'Ginjal', 'Paru-paru', 'Kulit'], 'B', 'Ginjal menyaring darah melalui nefron untuk menghasilkan urine.', P),
      makePg(trialIpaId, 23, 'Sebuah bandul bergetar sebanyak 120 kali dalam waktu 30 detik. Frekuensi getaran bandul tersebut adalah...', ['0,25 Hz', '4 Hz', '90 Hz', '3.600 Hz'], 'B', 'Frekuensi f = n / t = 120 / 30 = 4 Hz.', P),
      makePg(trialIpaId, 24, 'Bunyi tidak dapat merambat melalui...', ['Zat padat', 'Zat cair', 'Udara', 'Ruang hampa udara'], 'D', 'Bunyi adalah gelombang mekanik yang membutuhkan medium perambatan.', P),
      makePg(trialIpaId, 25, 'Bagian mata yang berfungsi mengatur jumlah cahaya yang masuk ke dalam mata dengan mengubah ukuran pupil adalah...', ['Kornea', 'Iris', 'Retina', 'Saraf optik'], 'B', 'Iris mengatur lebar pupil sesuai intensitas cahaya.', P),
      makePg(trialIpaId, 26, 'Cacat mata rabun jauh (miopi) dapat ditolong dengan menggunakan kacamata berlensa...', ['Cembung (+)', 'Cekung (-)', 'Rangkap', 'Silinder'], 'B', 'Penderita miopi dibantu lensa cekung (negatif) agar bayangan jatuh tepat di retina.', P),
      makePg(trialIpaId, 27, 'Muatan listrik pada benda yang digosokkan dapat berpindah karena adanya perpindahan partikel...', ['Proton', 'Neutron', 'Elektron', 'Inti atom'], 'C', 'Perpindahan elektron menyebabkan benda bermuatan positif atau negatif.', P),
      makePg(trialIpaId, 28, 'Hambatan pengganti dari dua buah resistor masing-masing 6 Ω dan 4 Ω yang dirangkai secara seri adalah...', ['2,4 Ω', '10 Ω', '24 Ω', '1,5 Ω'], 'B', 'Rangkaian seri: Rs = R₁ + R₂ = 6 + 4 = 10 Ω.', P),
      makePg(trialIpaId, 29, 'Sebuah lampu bertuliskan 220 V / 44 W dialiri tegangan 220 V. Besar kuat arus listrik yang mengalir adalah...', ['0,2 A', '0,5 A', '2 A', '5 A'], 'A', 'I = P / V = 44 / 220 = 0,2 A.', P),
      makePg(trialIpaId, 30, 'Cara membuat magnet dengan mengalirkan arus listrik searah (DC) pada kumparan berinti besi disebut...', ['Menggosok', 'Induksi', 'Elektromagnet', 'Pendinginan'], 'C', 'Elektromagnet dibuat dengan melilitkan kawat berarus DC pada inti besi.', P),
      makePg(trialIpaId, 31, 'Alat yang berfungsi mengubah energi listrik menjadi energi gerak adalah...', ['Generator', 'Motor listrik', 'Transformator', 'Akumulator'], 'B', 'Motor listrik mengubah energi listrik menjadi gerak putar.', P),
      makePg(trialIpaId, 32, 'Pembelahan sel yang menghasilkan dua sel anakan identik dengan jumlah kromosom sama dengan induknya disebut...', ['Mitosis', 'Meiosis', 'Amitosis', 'Fertilisasi'], 'A', 'Mitosis menghasilkan 2 sel anakan diploid (identik dengan induk).', P),
      makePg(trialIpaId, 33, 'Tempat terjadinya proses fertilisasi (pembuahan) sel ovum oleh sperma pada manusia adalah...', ['Ovarium', 'Tuba falopi (oviduk)', 'Uterus', 'Serviks'], 'B', 'Fertilisasi normal terjadi di saluran telur (tuba falopi).', P),
      makePg(trialIpaId, 34, 'Perkembangbiakan vegetatif alami pada tanaman stroberi menggunakan batang yang menjalar di atas permukaan tanah disebut...', ['Umbi lapis', 'Rizoma', 'Stolon (geragih)', 'Tunas adventif'], 'C', 'Stroberi dan pegagan berkembang biak dengan stolon (geragih).', P),
      makePg(trialIpaId, 35, 'Persilangan antara tanaman berbunga merah dominan (MM) dengan bunga putih resesif (mm) akan menghasilkan keturunan F1 dengan fenotipe...', ['100% putih', '100% merah', '50% merah, 50% putih', '75% merah, 25% putih'], 'B', 'MM × mm → 100% Mm (merah, karena M dominan penuh terhadap m).', P),
      makePg(trialIpaId, 36, 'Mikroorganisme yang dimanfaatkan dalam pembuatan tempe dari kedelai adalah jamur...', ['Saccharomyces cerevisiae', 'Rhizopus oryzae', 'Lactobacillus bulgaricus', 'Acetobacter xylinum'], 'B', 'Rhizopus oryzae memfermentasi kedelai menjadi tempe.', P),
      makePg(trialIpaId, 37, 'Larutan asam apabila diuji menggunakan kertas lakmus biru akan mengubah warna lakmus biru menjadi...', ['Tetap biru', 'Merah', 'Hijau', 'Kuning'], 'B', 'Asam mengubah kertas lakmus biru menjadi merah.', P),
      makePg(trialIpaId, 38, 'Rumus kimia untuk senyawa garam dapur yang tersusun dari unsur natrium dan klorin adalah...', ['H₂O', 'CO₂', 'NaCl', 'HCl'], 'C', 'Garam dapur adalah natrium klorida dengan rumus kimia NaCl.', P),
      makePg(trialIpaId, 39, 'Planet dalam tata surya yang memiliki cincin paling jelas dan tersusun dari es serta batuan adalah...', ['Mars', 'Jupiter', 'Saturnus', 'Uranus'], 'C', 'Saturnus terkenal dengan sistem cincinnya yang besar dan tampak jelas.', P),
      makePg(trialIpaId, 40, 'Fenomena gerhana matahari terjadi apabila posisi benda langit berada pada satu garis lurus dengan urutan...', ['Matahari – Bumi – Bulan', 'Matahari – Bulan – Bumi', 'Bumi – Matahari – Bulan', 'Bulan – Matahari – Bumi'], 'B', 'Gerhana matahari terjadi saat Bulan berada di antara Matahari dan Bumi.', P),
    ],
  };

  return { exams, questionsMap };
}

export function buildPasQuestionsMap(): Record<string, Question[]> {
  const ppknViiId = 'pas-draft-h1-ppkn-vii';
  const ipaViiId = 'pas-draft-h1-ipa-vii';
  const ipaViiiId = 'pas-draft-h1-ipa-viii';
  const ipaIxId = 'pas-draft-h1-ipa-ix';
  const bigIxId = 'pas-draft-h4-big-ix';
  const pjokViiId = 'pas-draft-h4-pjok-vii';
  const pjokIxId = 'pas-draft-h4-pjok-ix';
  const pktViiId = 'pas-draft-h5-pkt-vii';
  const pktViiiId = 'pas-draft-h5-pkt-viii';
  const pktIxId = 'pas-draft-h5-pkt-ix';
  const paiViiId = 'pas-draft-h5-pai-vii';
  const paiViiiId = 'pas-draft-h5-pai-viii';
  const paiIxId = 'pas-draft-h5-pai-ix';
  const binViiiId = 'pas-draft-h3-bin-viii';
  const sbkIxId = 'pas-draft-h3-sbk-ix';
  const matIxId = 'pas-draft-h2-mat-ix';
  const P = 2.5; // 40 soal x 2.5 = 100
  const P9 = 10; // 30 soal x 10 = 300 (dinormalisasi ke skala 100)

  return {
    [paiIxId]: [
      makePg(
        paiIxId,
        1,
        'Dalam ajaran Islam, mencari ilmu merupakan kewajiban bagi setiap muslim. Hal ini menunjukkan bahwa Islam sangat menghargai ....',
        [
          'Kekayaan dan jabatan',
          'Ilmu pengetahuan dan pendidikan',
          'Kekuatan fisik',
          'Keturunan dan kedudukan',
        ],
        'B',
        'Kewajiban menuntut ilmu menunjukkan betapa tingginya penghargaan Islam terhadap ilmu pengetahuan dan pendidikan.',
        P
      ),
      makePg(
        paiIxId,
        2,
        'Perhatikan perilaku berikut!\n1. Membaca buku setiap hari.\n2. Menghormati guru.\n3. Menyontek saat ujian.\n4. Mengamalkan ilmu yang diperoleh.\n\nPerilaku yang mencerminkan semangat mencari ilmu ditunjukkan oleh nomor ....',
        ['1, 2, dan 3', '1, 3, dan 4', '1, 2, dan 4', '2, 3, dan 4'],
        'C',
        'Membaca buku setiap hari (1), menghormati guru (2), dan mengamalkan ilmu (4) mencerminkan semangat mencari ilmu; menyontek (3) adalah perilaku curang.',
        P
      ),
      makePg(
        paiIxId,
        3,
        'Kandungan utama Q.S. Al-Mujadalah ayat 11 adalah ....',
        [
          'Allah memerintahkan manusia untuk berdagang',
          'Allah meninggikan derajat orang beriman dan berilmu',
          'Allah memerintahkan manusia untuk berpuasa',
          'Allah melarang manusia bekerja',
        ],
        'B',
        'Q.S. Al-Mujadalah ayat 11 menegaskan bahwa Allah akan mengangkat derajat orang-orang yang beriman dan berilmu pengetahuan beberapa derajat.',
        P
      ),
      makePg(
        paiIxId,
        4,
        'Seorang peserta didik selalu bertanya kepada guru ketika belum memahami pelajaran. Sikap tersebut menunjukkan ....',
        [
          'Kesombongan',
          'Rasa ingin tahu dan semangat belajar',
          'Sikap tidak percaya diri',
          'Keinginan mencari perhatian',
        ],
        'B',
        'Aktif bertanya ketika belum paham mencerminkan rasa ingin tahu dan semangat belajar yang tinggi.',
        P
      ),
      makePg(
        paiIxId,
        5,
        'Berikut ini yang termasuk adab terhadap guru adalah ....',
        [
          'Memotong pembicaraan guru',
          'Mengabaikan nasihat guru',
          'Mendengarkan penjelasan dengan sopan',
          'Membantah setiap perkataan guru',
        ],
        'C',
        'Mendengarkan penjelasan guru dengan sopan merupakan bagian penting dari adab murid kepada guru.',
        P
      ),
      makePg(
        paiIxId,
        6,
        'Ilmu yang bermanfaat adalah ilmu yang ....',
        [
          'Hanya disimpan untuk diri sendiri',
          'Digunakan untuk menyombongkan diri',
          'Diamalkan dan memberikan manfaat bagi orang lain',
          'Digunakan untuk merendahkan orang lain',
        ],
        'C',
        'Ilmu yang bermanfaat adalah ilmu yang diamalkan dan memberi kebaikan bagi diri sendiri maupun orang lain.',
        P
      ),
      makePg(
        paiIxId,
        7,
        'Ketika menghadapi kesulitan dalam memahami pelajaran, sikap yang tepat adalah ....',
        [
          'Menyerah dan tidak mau belajar',
          'Menyalahkan guru',
          'Berusaha kembali, bertanya, dan berdoa',
          'Menyalin pekerjaan teman',
        ],
        'C',
        'Saat mengalami kesulitan belajar, seorang muslim harus tetap berusaha, bertanya kepada yang lebih paham, serta berdoa.',
        P
      ),
      makePg(
        paiIxId,
        8,
        'Salah satu manfaat memiliki ilmu pengetahuan adalah ....',
        [
          'Mudah meremehkan orang lain',
          'Mampu membedakan yang benar dan salah',
          'Merasa paling hebat',
          'Tidak membutuhkan bantuan orang lain',
        ],
        'B',
        'Ilmu pengetahuan membimbing manusia agar dapat membedakan kebenaran dan kebatilan.',
        P
      ),
      makePg(
        paiIxId,
        9,
        'Dalam hadis disebutkan bahwa siapa yang menempuh jalan untuk mencari ilmu, Allah akan memudahkan baginya jalan menuju ....',
        ['Kekayaan', 'Kekuasaan', 'Surga', 'Kemewahan'],
        'C',
        'Rasulullah Saw. bersabda bahwa barang siapa menempuh jalan mencari ilmu, Allah akan memudahkan baginya jalan menuju surga.',
        P
      ),
      makePg(
        paiIxId,
        10,
        'Perhatikan ilustrasi berikut!\nRina menggunakan internet untuk mencari referensi pelajaran, membaca artikel pendidikan, dan mengikuti pembelajaran daring.\n\nPerilaku Rina mencerminkan ....',
        [
          'Penyalahgunaan teknologi',
          'Pemanfaatan teknologi untuk mencari ilmu',
          'Menghabiskan waktu tanpa tujuan',
          'Perilaku konsumtif',
        ],
        'B',
        'Menggunakan internet untuk mencari referensi belajar merupakan pemanfaatan teknologi secara positif dalam menuntut ilmu.',
        P
      ),
      makePg(
        paiIxId,
        11,
        'Sikap yang harus dihindari oleh orang berilmu adalah ....',
        [
          'Rendah hati',
          'Gemar berbagi ilmu',
          'Menghormati orang lain',
          'Sombong dan merasa paling pintar',
        ],
        'D',
        'Orang berilmu hendaknya bersikap tawadhu (rendah hati) dan menjauhi sifat sombong.',
        P
      ),
      makePg(
        paiIxId,
        12,
        'Menuntut ilmu hendaknya dilakukan sepanjang ....',
        ['Masa sekolah saja', 'Usia muda saja', 'Kehidupan', 'Waktu ujian saja'],
        'C',
        'Dalam Islam, menuntut ilmu dianjurkan sepanjang hayat (seumur hidup).',
        P
      ),
      makePg(
        paiIxId,
        13,
        'Contoh penerapan ilmu agama dalam kehidupan sehari-hari adalah ....',
        [
          'Mengetahui tata cara salat tetapi tidak melaksanakannya',
          'Mempelajari kejujuran dan menerapkannya',
          "Membaca Al-Qur'an tanpa berusaha memahami ajarannya",
          'Menasihati orang lain tetapi tidak memperbaiki diri',
        ],
        'B',
        'Mempelajari nilai kejujuran lalu mempraktikkannya dalam keseharian adalah wujud nyata pengamalan ilmu.',
        P
      ),
      makePg(
        paiIxId,
        14,
        'Hari akhir adalah hari ketika ....',
        [
          'Manusia memulai kehidupan di dunia',
          'Seluruh alam semesta mengalami kehancuran dan manusia dibangkitkan untuk mempertanggungjawabkan amalnya',
          'Manusia mendapatkan kekayaan',
          'Seluruh manusia berpindah tempat tinggal',
        ],
        'B',
        'Hari akhir ditandai hancurnya alam semesta dan dibangkitkannya manusia untuk mempertanggungjawabkan seluruh amal perbuatannya.',
        P
      ),
      makePg(
        paiIxId,
        15,
        'Kiamat dibagi menjadi dua macam, yaitu ....',
        [
          'Kiamat kecil dan kiamat besar',
          'Kiamat panjang dan kiamat pendek',
          'Kiamat dunia dan kiamat akhirat',
          'Kiamat sementara dan selamanya',
        ],
        'A',
        'Kiamat terbagi dua, yaitu kiamat sugra (kiamat kecil) dan kiamat kubra (kiamat besar).',
        P
      ),
      makePg(
        paiIxId,
        16,
        'Kiamat sugra berarti ....',
        [
          'Kehancuran seluruh alam semesta',
          'Berakhirnya kehidupan seseorang atau sebagian makhluk',
          'Hari kebangkitan manusia',
          'Hari pembalasan seluruh amal',
        ],
        'B',
        'Kiamat sugra adalah berakhirnya kehidupan sebagian makhluk, seperti kematian seseorang atau terjadinya bencana alam.',
        P
      ),
      makePg(
        paiIxId,
        17,
        'Contoh kiamat kubra adalah ....',
        [
          'Seseorang meninggal dunia',
          'Terjadinya kecelakaan',
          'Hancurnya seluruh alam semesta',
          'Bencana banjir di suatu wilayah',
        ],
        'C',
        'Kiamat kubra adalah kehancuran total seluruh alam semesta beserta isinya.',
        P
      ),
      makePg(
        paiIxId,
        18,
        "Yaumul Ba'ats adalah hari ....",
        [
          'Perhitungan amal',
          'Kebangkitan manusia dari alam kubur',
          'Penimbangan amal',
          'Pembalasan amal',
        ],
        'B',
        "Yaumul Ba'ats merupakan hari dibangkitkannya seluruh manusia dari alam kubur setelah tiupan sangkakala kedua.",
        P
      ),
      makePg(
        paiIxId,
        19,
        'Yaumul Hisab berarti hari ....',
        [
          'Perhitungan amal manusia',
          'Kebangkitan manusia',
          'Pengumpulan manusia',
          'Menimbang amal perbuatan manusia',
        ],
        'A',
        'Yaumul Hisab adalah hari diperhitungkannya seluruh amal perbuatan manusia selama hidup di dunia.',
        P
      ),
      makePg(
        paiIxId,
        20,
        'Tempat berkumpulnya manusia setelah dibangkitkan dari kubur disebut ....',
        ['Barzakh', 'Mahsyar', 'Mizan', 'Sirat'],
        'B',
        'Padang Mahsyar adalah tempat berkumpulnya seluruh umat manusia setelah dibangkitkan dari kubur.',
        P
      ),
      makePg(
        paiIxId,
        21,
        'Perhatikan perilaku berikut!\n1. Rajin beribadah.\n2. Membantu orang yang membutuhkan.\n3. Berbohong demi keuntungan.\n4. Menjauhi perbuatan maksiat.\n\nPerilaku yang mencerminkan iman kepada hari akhir adalah ....',
        ['1, 2, dan 4', '1, 2, dan 3', '2, 3, dan 4', '1, 3, dan 4'],
        'A',
        'Beriman kepada hari akhir mendorong seseorang rajin beribadah (1), menolong sesama (2), dan menjauhi maksiat (4).',
        P
      ),
      makePg(
        paiIxId,
        22,
        'Hikmah beriman kepada hari akhir adalah ....',
        [
          'Membuat manusia takut bekerja',
          'Mendorong manusia berbuat baik dan menjauhi kemaksiatan',
          'Membuat manusia tidak peduli dunia',
          'Membebaskan manusia dari tanggung jawab',
        ],
        'B',
        'Keyakinan akan adanya pembalasan di akhirat mendorong manusia senantiasa berbuat kebajikan dan menjauhi maksiat.',
        P
      ),
      makePg(
        paiIxId,
        23,
        'Ketika mendapatkan kesempatan untuk berbuat curang, seseorang mengurungkan niatnya karena yakin Allah akan membalas setiap perbuatannya. Sikap tersebut menunjukkan ....',
        [
          'Iman kepada kitab Allah',
          'Iman kepada hari akhir',
          'Iman kepada malaikat',
          'Iman kepada rasul',
        ],
        'B',
        'Menghindari kecurangan karena yakin akan balasan amal di akhirat merupakan wujud iman kepada hari akhir.',
        P
      ),
      makePg(
        paiIxId,
        24,
        'Dalam Islam, etika pergaulan disebut juga dengan istilah ....',
        ['Adab pergaulan', 'Muamalah ekonomi', 'Ibadah mahdah', 'Sejarah Islam'],
        'A',
        'Etika dalam berinteraksi dengan sesama dalam Islam dikenal dengan istilah adab pergaulan.',
        P
      ),
      makePg(
        paiIxId,
        25,
        'Tujuan utama menjaga etika pergaulan dalam Islam adalah ....',
        [
          'Agar disegani karena ditakuti',
          'Menciptakan hubungan yang harmonis dan saling menghormati',
          'Agar memiliki banyak pengikut',
          'Agar dapat menguasai orang lain',
        ],
        'B',
        'Menjaga adab pergaulan bertujuan membangun kerukunan, keharmonisan, serta sikap saling menghargai antarsesama.',
        P
      ),
      makePg(
        paiIxId,
        26,
        'Ghibah adalah perbuatan ....',
        [
          'Membicarakan kebaikan orang lain',
          'Membicarakan keburukan orang lain yang benar adanya ketika orang tersebut tidak menyukainya',
          'Memberikan nasihat secara langsung',
          'Menyampaikan informasi yang bermanfaat',
        ],
        'B',
        'Ghibah adalah membicarakan keburukan atau aib saudara kita saat ia tidak ada, yang seandainya ia dengar tentu ia tidak menyukainya.',
        P
      ),
      makePg(
        paiIxId,
        27,
        'Ketika menerima berita yang belum jelas kebenarannya di media sosial, tindakan yang tepat adalah ....',
        [
          'Langsung membagikannya',
          'Menambahkan cerita sendiri',
          'Memeriksa sumber dan kebenaran berita terlebih dahulu',
          'Menyebarkannya ke semua grup',
        ],
        'C',
        'Dalam Islam kita wajib melakukan tabayyun (klarifikasi) dengan memeriksa kebenaran sumber sebelum menyebarkan informasi.',
        P
      ),
      makePg(
        paiIxId,
        28,
        'Komunikasi Islami harus dilakukan dengan perkataan yang ....',
        [
          'Kasar dan keras',
          'Menyakiti hati',
          'Sopan, jujur, dan santun',
          'Mengandung ejekan',
        ],
        'C',
        'Islam mengajarkan berkomunikasi dengan kata-kata yang baik (qaulan ma’rufa), jujur, sopan, dan santun.',
        P
      ),
      makePg(
        paiIxId,
        29,
        'Salah satu contoh etika pergaulan dengan teman sebaya adalah ....',
        [
          'Mengejek kekurangan teman',
          'Memaksakan kehendak',
          'Menghargai pendapat dan perbedaan',
          'Mengucilkan teman',
        ],
        'C',
        'Menghargai pendapat dan perbedaan teman sebaya merupakan ciri pergaulan yang sehat dan Islami.',
        P
      ),
      makePg(
        paiIxId,
        30,
        'Ketika teman sedang berbicara, sikap yang baik adalah ....',
        [
          'Memotong pembicaraannya',
          'Mendengarkan dengan penuh perhatian',
          'Menertawakan perkataannya',
          'Mengabaikannya',
        ],
        'B',
        'Mendengarkan dengan baik saat teman berbicara adalah bentuk penghormatan dalam berkomunikasi.',
        P
      ),
      makePg(
        paiIxId,
        31,
        'Berikut ini yang termasuk perilaku menjaga kehormatan orang lain di media sosial adalah ....',
        [
          'Mengunggah foto teman tanpa mempertimbangkan izinnya',
          'Menulis komentar yang menghina',
          'Tidak menyebarkan rahasia dan aib orang lain',
          'Membuat akun untuk mengejek teman',
        ],
        'C',
        'Menjaga kehormatan sesama berarti menahan diri dari menyebarkan rahasia, privasi, atau aib orang lain.',
        P
      ),
      makePg(
        paiIxId,
        32,
        'Seorang peserta didik melihat temannya menjadi korban perundungan di grup kelas. Tindakan yang tepat adalah ....',
        [
          'Ikut mengejek agar diterima kelompok',
          'Membagikan tangkapan layar untuk hiburan',
          'Mendukung korban, tidak ikut menyebarkan, dan melaporkan kepada guru',
          'Membiarkan karena bukan urusannya',
        ],
        'C',
        'Sikap terpuji saat melihat perundungan adalah membela/mendukung korban, menghentikan penyebaran, dan melapor kepada guru.',
        P
      ),
      makePg(
        paiIxId,
        33,
        'Akikah adalah penyembelihan hewan sebagai bentuk rasa syukur kepada Allah atas ....',
        [
          'Keberhasilan berdagang',
          'Kelahiran seorang anak',
          'Kelulusan sekolah',
          'Pembangunan rumah',
        ],
        'B',
        'Akikah disyariatkan sebagai ungkapan rasa syukur kepada Allah Swt. atas kelahiran seorang anak.',
        P
      ),
      makePg(
        paiIxId,
        34,
        'Hukum melaksanakan akikah menurut jumhur ulama adalah ....',
        ['Wajib', 'Sunah muakkadah', 'Makruh', 'Haram'],
        'B',
        'Mayoritas (jumhur) ulama menetapkan hukum akikah adalah sunah muakkadah (sunah yang sangat dianjurkan).',
        P
      ),
      makePg(
        paiIxId,
        35,
        'Jumlah hewan akikah yang dianjurkan untuk anak laki-laki adalah ....',
        ['Satu ekor kambing', 'Dua ekor kambing', 'Tiga ekor kambing', 'Empat ekor kambing'],
        'B',
        'Sesuai tuntunan hadis Nabi Saw., akikah untuk anak laki-laki adalah dua ekor kambing.',
        P
      ),
      makePg(
        paiIxId,
        36,
        'Jumlah hewan akikah yang dianjurkan untuk anak perempuan adalah ....',
        ['Satu ekor kambing', 'Dua ekor kambing', 'Tiga ekor kambing', 'Empat ekor kambing'],
        'A',
        'Akikah yang dianjurkan untuk anak perempuan adalah satu ekor kambing.',
        P
      ),
      makePg(
        paiIxId,
        37,
        'Waktu yang paling utama untuk melaksanakan akikah adalah hari ke ....',
        [
          '3 setelah kelahiran',
          '5 setelah kelahiran',
          '7 setelah kelahiran',
          '10 setelah kelahiran',
        ],
        'C',
        'Waktu paling utama melaksanakan akikah adalah pada hari ketujuh setelah kelahiran bayi.',
        P
      ),
      makePg(
        paiIxId,
        38,
        'Salah satu hikmah pelaksanaan akikah adalah ....',
        [
          'Menunjukkan kekayaan keluarga',
          'Sebagai ungkapan syukur kepada Allah',
          'Mendapatkan pujian tetangga',
          'Meningkatkan status sosial',
        ],
        'B',
        'Hikmah utama akikah adalah mensyukuri karunia kelahiran anak dan mempererat silaturahmi dengan berbagi makanan.',
        P
      ),
      makePg(
        paiIxId,
        39,
        'Kurban dilaksanakan pada tanggal ....',
        ['1–10 Ramadan', '1–7 Syawal', '10–13 Zulhijah', '1–10 Muharam'],
        'C',
        'Penyembelihan hewan kurban dilaksanakan pada Hari Raya Iduladha (10 Zulhijah) dan hari-hari Tasyrik (11–13 Zulhijah).',
        P
      ),
      makePg(
        paiIxId,
        40,
        'Perbedaan utama akikah dan kurban adalah ....',
        [
          'Akikah berkaitan dengan kelahiran anak, sedangkan kurban berkaitan dengan ibadah Iduladha',
          'Akikah hanya dilakukan saat Iduladha',
          'Kurban hanya dilakukan ketika anak lahir',
          'Keduanya tidak memiliki perbedaan',
        ],
        'A',
        'Akikah dilaksanakan dalam rangka mensyukuri kelahiran anak, sedangkan kurban merupakan ibadah penyembelihan pada Iduladha dan hari Tasyrik.',
        P
      ),
    ],
    [paiViiId]: [
      makePg(
        paiViiId,
        1,
        'Ulil amri adalah pemimpin yang harus kita taati, kecuali jika ulil amri memerintahkan berbuat maksiat. Yang tidak termasuk ulil amri dalam surah An-Nisa ayat 59 adalah …',
        ['Ketua RT', 'Walikota atau Bupati', 'Kepala Desa', 'Mubaligh'],
        'D',
        'Mubaligh merupakan juru dakwah/penceramah agama, bukan pemegang otoritas pemerintahan/ulil amri dalam konteks ayat tersebut.',
        P
      ),
      makePg(
        paiViiId,
        2,
        'Sumber hukum pertama dan utama dalam Islam adalah …',
        ['Hadis', 'Ijtihad', "Al-Qur'an", 'Tafsir'],
        'C',
        "Al-Qur'an adalah wahyu Allah Swt. yang menjadi sumber hukum pertama dan utama dalam ajaran Islam.",
        P
      ),
      makePg(
        paiViiId,
        3,
        'Pernyataan yang benar tentang kandungan surah An-Nisa ayat 59 adalah …',
        [
          'Perintah taat kepada orang tua',
          'Larangan memakan harta anak yatim',
          'Perintah taat kepada Allah Swt., Rasulullah Saw., dan Ulil Amri',
          'Perintah melaksanakan Ibadah Haji',
        ],
        'C',
        'Q.S. An-Nisa ayat 59 berisi perintah bagi orang beriman untuk taat kepada Allah Swt., taat kepada Rasul-Nya, dan Ulil Amri.',
        P
      ),
      makePg(
        paiViiId,
        4,
        "Kata taat berasal dari bahasa Arab, yaitu Ta'at. Kata ini memiliki makna …",
        ['Meninggalkan', 'Kebaikan', 'Mengikuti atau menuruti', 'Berjuang'],
        'C',
        "Secara bahasa, kata ta'at berarti tunduk, patuh, mengikuti, atau menuruti perintah.",
        P
      ),
      makePg(
        paiViiId,
        5,
        'Berikut yang merupakan cara menunjukkan ketaatan kepada Allah Swt. adalah …',
        [
          'Melaksanakan salat tepat pada waktunya',
          'Suka mencela orang lain',
          'Durhaka kepada orang tua',
          'Tidak percaya pada kenabian Nabi Muhammad Saw.',
        ],
        'A',
        'Melaksanakan salat tepat pada waktunya merupakan wujud nyata ketaatan seorang hamba kepada perintah Allah Swt.',
        P
      ),
      makePg(
        paiViiId,
        6,
        "Apabila ada pemimpin yang mengajak kepada kemaksiatan, sikap kita sebagaimana dijelaskan pada Q.S. an-Nisa': 59 adalah …",
        [
          'Memeranginya dengan cara yang keras',
          'Menolaknya dengan cara yang halus',
          'Melakukan demo untuk menentangnya',
          'Membiarkan dan masa bodoh saja',
        ],
        'B',
        'Ketaatan kepada pemimpin gugur apabila ia mengajak pada kemaksiatan, dan penolakan dilakukan dengan cara yang baik/halus.',
        P
      ),
      makePg(
        paiViiId,
        7,
        "Al-Qur'an berfungsi sebagai hudan yang artinya …",
        ['Hiasan', 'Petunjuk', 'Penerang', 'Penyempurna'],
        'B',
        "Kata 'hudan' dalam bahasa Arab berarti petunjuk bagi umat manusia.",
        P
      ),
      makePg(
        paiViiId,
        8,
        'Nama-nama yang baik bagi Allah Swt. disebut dengan …',
        ['Asmaul Husna', 'Asmaut Tayyibah', 'Asmaul Hasanah', 'Asmaul Sittah'],
        'A',
        'Asmaul Husna artinya nama-nama Allah Swt. yang indah lagi baik.',
        P
      ),
      makePg(
        paiViiId,
        9,
        'Seorang yang meyakini bahwa Allah Swt. memiliki nama-nama yang baik disebut dengan …',
        ['Muslim', 'Musyrik', 'Mukmin', 'Mukhlis'],
        'C',
        'Orang yang beriman dan meyakini kebesaran Allah beserta Asmaul Husna disebut Mukmin.',
        P
      ),
      makePg(
        paiViiId,
        10,
        'Menyebutkan nama Allah menggunakan Asmaul Husna berarti ...',
        [
          'Perkara yang baru',
          'Perkara biasa saja',
          'Suatu cara yang tidak lazim',
          'Suatu cara untuk mengagungkan-Nya',
        ],
        'D',
        'Berdoa dan menyebut nama Allah melalui Asmaul Husna merupakan cara memuji serta mengagungkan-Nya.',
        P
      ),
      makePg(
        paiViiId,
        11,
        'Allah mempunyai nama al-Khabir, yang artinya …',
        ['Maha Melihat', 'Maha Teliti', 'Maha Mendengar', 'Maha Mengetahui'],
        'B',
        'Al-Khabir berarti Allah Maha Teliti hingga mengetahui perkara-perkara yang tersembunyi.',
        P
      ),
      makePg(
        paiViiId,
        12,
        "Di antara bentuk pengamalan dari keyakinan terhadap as-Sami' adalah ....",
        [
          'Introspeksi diri untuk kebaikan',
          "Amar Ma'ruf nahi Munkar",
          'Menjadi suri tauladan bagi orang lain',
          'Mau mendengarkan nasihat guru',
        ],
        'D',
        "Meneladani sifat as-Sami' (Maha Mendengar) diwujudkan dengan mau mendengarkan nasihat kebaikan, termasuk nasihat guru.",
        P
      ),
      makePg(
        paiViiId,
        13,
        'Bukti tentang kebenaran adanya Allah Swt. dapat dipahami dengan dalil naqli dan dalil aqli. Dalil naqli adalah dalil yang berdasarkan ....',
        ['Pemikiran yang matang', "Al-Qur'an dan Hadis", 'Pendapat cendekiawan', 'Hukum yang berlaku di negaranya'],
        'B',
        "Dalil naqli adalah dalil yang bersumber dari wahyu Allah, yakni Al-Qur'an dan Hadis.",
        P
      ),
      makePg(
        paiViiId,
        14,
        'Allah Swt. memiliki Asmaul Husna yang berjumlah … nama.',
        ['99', '88', '89', '100'],
        'A',
        'Jumlah Asmaul Husna Allah Swt. yang masyhur adalah 99 nama.',
        P
      ),
      makePg(
        paiViiId,
        15,
        'Mempelajari Asmaul Husna berarti memiliki ketertarikan untuk mengenal Allah Swt. Mengenal Allah Swt. merupakan salah satu bukti keimanan kepada Allah Swt. Iman kepada Allah Swt. merupakan rukun iman yang ke …',
        ['1', '2', '3', '4'],
        'A',
        'Rukun iman yang pertama adalah iman kepada Allah Swt.',
        P
      ),
      makePg(
        paiViiId,
        16,
        'Cara meneladani Asmaul Husna adalah dengan mengilhami dalam hati, mengucapkan dengan lisan serta ....',
        [
          'Melakukan zikir sepanjang waktu',
          'Menghafalkan seluruh Asmaul Husna',
          'Menulis di buku catatan',
          'Mengamalkan pada setiap perbuatan',
        ],
        'D',
        'Meneladani Asmaul Husna tidak cukup dihafal atau diucapkan, melainkan diamalkan dalam perilaku sehari-hari.',
        P
      ),
      makePg(
        paiViiId,
        17,
        'Pendengaran Allah Swt. tidak sama dengan pendengaran …',
        ['Khalik', 'Jin', 'Makhluk', 'Malaikat'],
        'C',
        'Pendengaran Allah Swt. bersifat mutlak dan tidak terbatas, berbeda dengan pendengaran makhluk ciptaan-Nya.',
        P
      ),
      makePg(
        paiViiId,
        18,
        'Nama Allah Swt. Al-Alim berarti …',
        ['Mendengar', 'Maha Mengetahui', 'Perasaan yang paling', 'Maha Melihat'],
        'B',
        'Al-Alim berarti Allah Swt. Maha Mengetahui segala sesuatu yang tampak maupun tersembunyi.',
        P
      ),
      makePg(
        paiViiId,
        19,
        'Berikut bukan tujuan Allah Swt. menciptakan dua telinga bagi manusia ....',
        [
          'Mendengar suara-suara di sekeliling kita',
          'Mendengar suara rintihan kaum papa yang mengharap pertolongan sesama',
          'Mendengar nasihat-nasihat yang datang dari berbagai penjuru arah untuk memaknai kebesaran-Nya',
          'Memusuhi sesama warga masyarakat',
        ],
        'D',
        'Memusuhi sesama warga masyarakat bertentangan dengan tujuan penciptaan pendengaran dan ajaran Islam.',
        P
      ),
      makePg(
        paiViiId,
        20,
        'Salat secara bahasa artinya …',
        ['Berdiri', 'Bergerak', 'Berdoa', 'Bersujud'],
        'C',
        'Secara bahasa (etimologi), salat berarti doa atau memohon kebaikan.',
        P
      ),
      makePg(
        paiViiId,
        21,
        'Ibadah yang dapat mencegah perbuatan keji dan munkar adalah …',
        ['Shalat', 'Zakat', 'Haji', 'Puasa'],
        'A',
        'Sebagaimana firman Allah Swt. dalam Q.S. Al-Ankabut ayat 45, sesungguhnya shalat itu mencegah dari perbuatan keji dan munkar.',
        P
      ),
      makePg(
        paiViiId,
        22,
        'Ucapan takbir yang pertama kali ketika hendak salat disebut …',
        ['Takbiratul Ihram', 'Takbirul ula', 'Takbir intiqal', 'Sujud'],
        'A',
        'Takbir pembuka dalam salat disebut Takbiratul Ihram.',
        P
      ),
      makePg(
        paiViiId,
        23,
        'Beriman kepada kitab-kitab Allah SWT. merupakan Rukun Iman yang ke....',
        ['Pertama', 'Kedua', 'Ketiga', 'Keempat'],
        'C',
        'Rukun Iman ke-1 Allah, ke-2 Malaikat, ke-3 Kitab-kitab Allah Swt.',
        P
      ),
      makePg(
        paiViiId,
        24,
        'Berikut adalah syarat wajibnya salat, kecuali …',
        ['Islam', 'Baligh', 'Telah sampai dakwah kepadanya', 'Berdiri bagi yang mampu'],
        'D',
        'Berdiri bagi yang mampu termasuk rukun salat, bukan syarat wajib salat.',
        P
      ),
      makePg(
        paiViiId,
        25,
        "Kitab suci Al-Qur'an diturunkan oleh Allah SWT. kepada Nabi…",
        ['Nabi Musa a.s.', 'Nabi Ibrahim a.s.', 'Nabi Isa a.s.', 'Nabi Muhammad Saw.'],
        'D',
        "Al-Qur'an diturunkan Allah Swt. kepada Nabi Muhammad Saw. sebagai nabi terakhir.",
        P
      ),
      makePg(
        paiViiId,
        26,
        'Kitab Taurat diturunkan kepada Nabi…',
        ['Nabi Musa a.s.', 'Nabi Ibrahim a.s.', 'Nabi Isa a.s.', 'Nabi Muhammad Saw.'],
        'A',
        'Kitab Taurat diturunkan kepada Nabi Musa a.s. untuk Bani Israil.',
        P
      ),
      makePg(
        paiViiId,
        27,
        'Kitab Injil diturunkan oleh Allah SWT. kepada Nabi…',
        ['Nabi Musa a.s.', 'Nabi Ibrahim a.s.', 'Nabi Isa a.s.', 'Nabi Muhammad Saw.'],
        'C',
        'Kitab Injil diturunkan kepada Nabi Isa a.s.',
        P
      ),
      makePg(
        paiViiId,
        28,
        'Berikut ini yang termasuk penyebab hadas kecil adalah ....',
        ['Haid dan nifas', 'Keluar air mani', 'Buang angin dan buang air kecil', 'Murtad'],
        'C',
        'Buang angin, buang air kecil, atau buang air besar menyebabkan hadas kecil yang disucikan dengan berwudhu.',
        P
      ),
      makePg(
        paiViiId,
        29,
        'Hal berikut yang dapat membatalkan wudu adalah ....',
        ['Makan sebelum wudu', 'Tertidur pulas hingga tidak sadar', 'Memakai pakaian bersih', 'Membaca doa setelah wudu'],
        'B',
        'Tidur nyenyak/pulas hingga hilang kesadaran termasuk hal yang membatalkan wudu.',
        P
      ),
      makePg(
        paiViiId,
        30,
        'Secara bahasa, arti dari thaharah adalah ....',
        ['Mandi wajib', 'Bersuci atau membersihkan diri', 'Berwudhu sebelum shalat', 'Menghilangkan hadas besar'],
        'B',
        'Thaharah secara bahasa berarti bersuci atau membersihkan diri dari hadas maupun najis.',
        P
      ),
      makePg(
        paiViiId,
        31,
        'Kotoran yang melekat pada badan, pakaian, atau tempat yang membuat shalat tidak sah disebut ....',
        ['Hadas', 'Najis', 'Istinja', 'Tayamum'],
        'B',
        'Najis adalah kotoran lahiriah yang melekat pada badan, pakaian, atau tempat ibadah sehingga menghalangi sahnya shalat.',
        P
      ),
      makePg(
        paiViiId,
        32,
        'Air kencing bayi laki-laki yang belum berusia dua tahun dan belum makan apa pun selain ASI termasuk najis ....',
        ['Mukhaffafah (ringan)', 'Mutawassithah (sedang)', 'Mughalladhah (berat)', 'Hukmiyah'],
        'A',
        'Air kencing bayi laki-laki di bawah dua tahun yang hanya minum ASI tergolong najis mukhaffafah (ringan).',
        P
      ),
      makePg(
        paiViiId,
        33,
        'Hal-hal berikut yang membatalkan wudhu adalah ....',
        ['Bersin', 'Sesuatu yang keluar dari kubul dan dubur', 'Berkeringat', 'Berbicara saat berwudhu'],
        'B',
        'Keluarnya sesuatu dari jalan depan (kubul) atau jalan belakang (dubur) membatalkan wudhu.',
        P
      ),
      makePg(
        paiViiId,
        34,
        'Menyapu wajah dan kedua tangan sampai siku menggunakan debu yang suci sebagai pengganti wudhu atau mandi wajib karena uzur disebut ....',
        ['Istinja', 'Tayamum', 'Masah khuf', 'Istijmar'],
        'B',
        'Tayamum adalah bersuci menggunakan debu yang suci sebagai pengganti wudhu atau mandi wajib saat ada uzur.',
        P
      ),
      makePg(
        paiViiId,
        35,
        'Cara menghilangkan hadas besar (seperti setelah haid atau junub) adalah dengan melakukan ....',
        ['Wudhu', 'Istinja', 'Mandi wajib', 'Tayamum'],
        'C',
        'Hadas besar dihilangkan dengan mandi wajib (mandi janabah).',
        P
      ),
      makePg(
        paiViiId,
        36,
        'Sujud sebagai bentuk terima kasih seorang hamba kepada Allah Swt. disebut …',
        ['Sujud Shalat', 'Sujud Tilawah', 'Sujud Syukur', 'Sujud Ibadah'],
        'C',
        'Sujud yang dilakukan untuk mengungkapkan rasa syukur kepada Allah Swt. disebut sujud syukur.',
        P
      ),
      makePg(
        paiViiId,
        37,
        'Hukum sujud syukur adalah …',
        ['Wajib', 'Makruh', 'Sunnah', 'Jaiz/Mubah'],
        'C',
        'Hukum melaksanakan sujud syukur adalah sunnah.',
        P
      ),
      makePg(
        paiViiId,
        38,
        'Sujud syukur dilaksanakan sebanyak …',
        ['Sekali', 'Tiga kali', 'Dua kali', 'Empat kali'],
        'A',
        'Sujud syukur dilaksanakan cukup satu kali sujud di luar shalat.',
        P
      ),
      makePg(
        paiViiId,
        39,
        'Sujud syukur dilakukan karena …',
        [
          'Mendapatkan nikmat',
          'Terhindar dari musibah',
          'Mendapat musibah',
          'Mendapat nikmat dan terhindar dari musibah',
        ],
        'D',
        'Dua sebab disunnahkannya sujud syukur adalah memperoleh nikmat besar atau terhindar dari musibah/bahaya.',
        P
      ),
      makePg(
        paiViiId,
        40,
        'Terhindar dari musibah merupakan sebab dilakukan sujud …',
        ['Syukur', 'Sahwi', 'Tilawah', 'Shalat'],
        'A',
        'Terhindar dari marabahaya atau musibah menjadi sebab dilakukannya sujud syukur.',
        P
      ),
    ],
    [paiViiiId]: [
      makePg(
        paiViiiId,
        1,
        'Menjaga dan melestarikan lingkungan meliputi lingkungan ....',
        ['hewani dan nabati', 'nabati dan jamadi', 'hewani', 'hewani, nabati, dan jamadi'],
        'A',
        'Sesuai kunci jawaban soal Sumatif 1 PAI Kelas VIII, menjaga dan melestarikan lingkungan meliputi lingkungan hewani dan nabati.',
        P
      ),
      makePg(
        paiViiiId,
        2,
        'Perhatikan potongan ayat berikut:\nظَهَرَ .... فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ\n\nLafal yang tepat untuk melengkapi bagian yang kosong adalah ....',
        ['يَرْحَمْكُمْ', 'الْفَسَادُ', 'خَزَائِنُهُ', 'وَتَقُولُوا'],
        'B',
        'Dalam Q.S. Ar-Rum ayat 41, lafal yang tepat setelah "zhahara" adalah "al-fasadu" (الْفَسَادُ) yang berarti kerusakan.',
        P
      ),
      makePg(
        paiViiiId,
        3,
        'Lingkungan alam dan sekitarnya harus senantiasa ....',
        ['dibiarkan saja', 'dijaga dan dipelihara', 'digunakan secara berlebihan', 'diperjualbelikan'],
        'B',
        'Islam mengajarkan umatnya untuk menjaga dan memelihara lingkungan alam sebagai amanah dari Allah Swt.',
        P
      ),
      makePg(
        paiViiiId,
        4,
        'Kata yang berarti "sayangilah oleh kalian" adalah ....',
        ['اِرْحَمُوا', 'فِي السَّمَاءِ', 'أَخِي', 'مَيْتَةً'],
        'A',
        'Kata "irhamu" (اِرْحَمُوا) merupakan kata kerja perintah yang berarti sayangilah oleh kalian.',
        P
      ),
      makePg(
        paiViiiId,
        5,
        'Allah Swt. menciptakan alam semesta untuk .... (HOTS)',
        ['menunjukkan kekuasaan-Nya', 'kepentingan manusia', 'memenuhi kewajiban-Nya', 'melengkapi kehendak-Nya'],
        'B',
        'Alam semesta beserta isinya diciptakan Allah Swt. dan ditundukkan untuk kepentingan serta kemaslahatan hidup manusia.',
        P
      ),
      makePg(
        paiViiiId,
        6,
        'Kata yang berarti "barang siapa" adalah ....',
        ['مَنْ', 'يَرْحَمْكُمْ', 'بَرَأَ', 'صَدَقَةٌ'],
        'A',
        'Kata "man" (مَنْ) dalam bahasa Arab berarti barang siapa atau siapa saja.',
        P
      ),
      makePg(
        paiViiiId,
        7,
        'Pemanfaatan lingkungan dan alam sekitar yang diciptakan Allah Swt. menjadi tanggung jawab ....',
        ['Allah Swt.', 'anak sekolah', 'manusia', 'pemerintah desa'],
        'C',
        'Sebagai khalifah di bumi, manusia bertanggung jawab atas pemanfaatan dan kelestarian alam sekitar.',
        P
      ),
      makePg(
        paiViiiId,
        8,
        'Perhatikan potongan ayat berikut: وَأَنْزَلَ مِنَ السَّمَاءِ مَاءً\nLafal yang bergaris bawah (مَاءً) artinya ....',
        ['air hujan', 'air mineral', 'air tangki', 'air mendidih'],
        'A',
        'Potongan ayat "wa anzala minas-sama\'i ma\'an" berarti dan Dia menurunkan air hujan dari langit.',
        P
      ),
      makePg(
        paiViiiId,
        9,
        'Terjemah potongan ayat وَتَقُولُوا سُبْحَانَ الَّذِي سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ tersebut adalah ....',
        [
          'agar kamu duduk di atas punggungnya kemudian kamu ingat nikmat Tuhanmu',
          'apabila kamu telah duduk di atasnya',
          'dan agar kamu mengucapkan, "Mahasuci (Allah) yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya"',
          'bahwa telah tampak kerusakan di laut dan di darat sebagai akibat dari perbuatan manusia',
        ],
        'C',
        'Potongan Q.S. Az-Zukhruf ayat 13 tersebut berarti "dan agar kamu mengucapkan, Mahasuci (Allah) yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya."',
        P
      ),
      makePg(
        paiViiiId,
        10,
        'Arti lafal yang bergaris bawah (مِنَ الثَّمَرَاتِ) dalam potongan ayat (فَأَخْرَجَ بِهِ مِنَ الثَّمَرَاتِ رِزْقًا لَكُمْ) adalah ....',
        ['menurunkan air hujan', 'berbagai buah-buahan', 'mengeluarkan dengan air hujan', 'menjadi rezeki untukmu'],
        'B',
        'Lafal "minats-tsamarati" (مِنَ الثَّمَرَاتِ) artinya berbagai buah-buahan.',
        P
      ),
      makePg(
        paiViiiId,
        11,
        'Kitab Al-Qur\'an diturunkan kepada Nabi Muhammad saw. menggunakan bahasa ....',
        ['Ibrani', 'Arab', 'Qibti', 'Suryani'],
        'B',
        'Al-Qur\'an diturunkan dalam bahasa Arab yang jelas dan fasih sebagaimana dijelaskan dalam Q.S. Yusuf ayat 2.',
        P
      ),
      makePg(
        paiViiiId,
        12,
        'Suhuf berarti sahifah yang artinya ....',
        ['lembaran wahyu Allah', 'firman-firman Allah', 'wahyu yang belum dibukukan', 'berita tentang keagamaan'],
        'A',
        'Kata suhuf berasal dari bentuk tunggal sahifah yang berarti lembaran wahyu Allah.',
        P
      ),
      makePg(
        paiViiiId,
        13,
        'Berikut nabi yang tidak menerima suhuf adalah Nabi ....',
        ['Syis a.s.', 'Isa a.s.', 'Muhammad saw.', 'Musa a.s.'],
        'C',
        'Nabi Muhammad saw. menerima wahyu berupa Kitab Al-Qur\'an, bukan suhuf.',
        P
      ),
      makePg(
        paiViiiId,
        14,
        'Berikut yang bukan keistimewaan Al-Qur\'an adalah .... (HOTS)',
        [
          'mukjizat Nabi Muhammad saw.',
          'dibacanya bernilai ibadah',
          'sebagai petunjuk untuk seluruh umat manusia',
          'bacaannya panjang-panjang',
        ],
        'D',
        'Keistimewaan Al-Qur\'an meliputi mukjizat terbesar Nabi Muhammad saw., bernilai ibadah saat dibaca, serta petunjuk bagi seluruh umat manusia.',
        P
      ),
      makePg(
        paiViiiId,
        15,
        'Khalifah yang mengusulkan pengumpulan lembaran-lembaran Al-Qur\'an adalah ....',
        ['Usman bin Affan', 'Abu Bakar as-Siddiq', 'Umar bin Khattab', 'Ali bin Abi Talib'],
        'C',
        'Umar bin Khattab r.a. mengusulkan kepada Khalifah Abu Bakar as-Siddiq agar lembaran Al-Qur\'an dikumpulkan karena banyak penghafal yang gugur di Perang Yamamah.',
        P
      ),
      makePg(
        paiViiiId,
        16,
        'Berikut bukan merupakan hikmah diturunkannya Al-Qur\'an secara berangsur-angsur adalah ....',
        [
          'memudahkan dalam menghafalkan',
          'memudahkan dalam memahami',
          'meringankan Nabi Muhammad saw. dalam menerima wahyu',
          'agar mudah menggantinya',
        ],
        'D',
        'Al-Qur\'an diturunkan berangsur-angsur agar mudah dihafal, dipahami, diamalkan, dan meringankan Nabi saw., bukan untuk diganti.',
        P
      ),
      makePg(
        paiViiiId,
        17,
        'Kitab suci yang harus kita amalkan seluruh isinya adalah ....',
        ['Taurat', 'Injil', 'Zabur', 'Al-Qur\'an'],
        'D',
        'Sebagai umat Islam, kitab suci yang wajib diimani sekaligus diamalkan seluruh ajarannya adalah Al-Qur\'an.',
        P
      ),
      makePg(
        paiViiiId,
        18,
        'Dalam Al-Qur\'an, ada kitab yang diturunkan kepada para rasul. Rasul-rasul tersebut adalah ....',
        [
          'Nuh, Ibrahim, Musa, Muhammad',
          'Nuh, Dawud, Isa, Muhammad',
          'Musa, Ibrahim, Isa, Muhammad',
          'Musa, Dawud, Isa, Muhammad',
        ],
        'D',
        'Empat kitab Allah diturunkan kepada Nabi Musa a.s. (Taurat), Nabi Dawud a.s. (Zabur), Nabi Isa a.s. (Injil), dan Nabi Muhammad saw. (Al-Qur\'an).',
        P
      ),
      makePg(
        paiViiiId,
        19,
        'Semua kitab Allah berisi ajaran yang benar dan baik sesuai dengan masanya. Ajaran yang sama dan tertuang dalam semua kitab Allah adalah tentang ....',
        ['tata cara bersuami istri', 'larangan membunuh', 'perintah mengesakan Allah Swt.', 'perintah bersatu padu'],
        'C',
        'Pokok ajaran tauhid, yakni perintah mengesakan Allah Swt., sama di seluruh kitab suci yang diturunkan Allah.',
        P
      ),
      makePg(
        paiViiiId,
        20,
        'Suhuf adalah ....',
        [
          'wahyu yang diterima para nabi dan dibukukan',
          'ucapan para nabi yang sudah tertulis dan dibukukan',
          'ketetapan para sahabat nabi yang telah dibukukan',
          'lembaran wahyu Allah Swt. yang tidak dibukukan',
        ],
        'D',
        'Suhuf adalah wahyu Allah Swt. yang disampaikan kepada nabi atau rasul berupa lembaran-lembaran yang tidak dibukukan.',
        P
      ),
      makePg(
        paiViiiId,
        21,
        'Seorang yang berperilaku jujur ketika berjanji, ia akan ....',
        ['mengabaikan', 'menepati janji', 'mengingkari', 'melupakan'],
        'B',
        'Orang yang jujur akan berusaha menepati janji yang telah diucapkannya.',
        P
      ),
      makePg(
        paiViiiId,
        22,
        'Seseorang yang terdorong untuk melakukan sesuatu karena Allah Swt. termasuk jujur dalam hal ....',
        ['perkataan', 'menepati janji', 'perbuatan', 'niat'],
        'C',
        'Sesuai kunci jawaban paket Sumatif 3 PAI Kelas VIII, perilaku tersebut termasuk kategori jujur dalam perbuatan.',
        P
      ),
      makePg(
        paiViiiId,
        23,
        'Salah satu bentuk perilaku jujur dalam penampilan adalah ....',
        [
          'berusaha mendapatkan sesuatu yang diinginkan dengan segala cara',
          'selalu mengikuti perkembangan model agar tidak ketinggalan',
          'berusaha keras untuk mendapatkan barang-barang yang mahal',
          'tidak memaksakan diri untuk memiliki sesuatu di luar kemampuan',
        ],
        'D',
        'Jujur dalam penampilan berarti tampil apa adanya dan tidak memaksakan diri di luar kemampuan.',
        P
      ),
      makePg(
        paiViiiId,
        24,
        'Memupuk sifat jujur dapat dilakukan dengan hal ....',
        [
          'membagikan hasil ulangan kepada teman-teman sekelas',
          'menjawab pertanyaan guru dengan benar tanpa melakukan kesalahan',
          'belajar kelompok untuk menyelesaikan tugas',
          'tidak menyontek saat ujian',
        ],
        'D',
        'Tidak menyontek saat ujian adalah wujud nyata kejujuran dan melatih integritas siswa.',
        P
      ),
      makePg(
        paiViiiId,
        25,
        'Jujur dalam perkataan artinya ....',
        [
          'berkata sesuai perkataan orang lain',
          'berkata sedikit berbeda dengan kenyataan',
          'bertindak dengan benar',
          'berkata sesuai kenyataan, tidak ditambah atau dikurangi',
        ],
        'D',
        'Jujur dalam perkataan (shidqul hadits) berarti menyampaikan sesuatu sesuai fakta yang sebenarnya tanpa menambah atau mengurangi.',
        P
      ),
      makePg(
        paiViiiId,
        26,
        'Berikut ciri-ciri siswa yang amanah adalah ....',
        [
          'selalu berkata jujur',
          'selalu taat kepada orang tua',
          'menjaga nama baiknya dan sekolahnya',
          'menggunakan tangan kanan jika memberikan sesuatu kepada teman',
        ],
        'C',
        'Menjaga nama baik diri sendiri dan sekolah merupakan bagian dari menjaga amanah sebagai pelajar.',
        P
      ),
      makePg(
        paiViiiId,
        27,
        'Pengertian amanah yakni pesan yang dititipkan dapat .... kepada orang yang berhak.',
        ['disampaikan', 'diberikan', 'memfungsikan', 'diperbantukan'],
        'A',
        'Secara bahasa dan istilah, amanah berarti dapat dipercaya serta menyampaikan pesan atau titipan kepada yang berhak menerimanya.',
        P
      ),
      makePg(
        paiViiiId,
        28,
        'Bentuk perilaku amanah dibagi menjadi tiga, yakni kepada Allah Swt., sesama manusia, dan ....',
        ['orang lain', 'diri sendiri', 'makhluk lain', 'lingkungan sekitar'],
        'B',
        'Tiga bentuk amanah meliputi amanah kepada Allah Swt., amanah kepada sesama manusia, dan amanah kepada diri sendiri.',
        P
      ),
      makePg(
        paiViiiId,
        29,
        'Amanah yang dijalani dengan memelihara dan menggunakan segenap kemampuannya demi menjaga kelangsungan hidup, kesejahteraan, dan kebahagiaan diri yaitu ....',
        [
          'amanah kepada Allah Swt.',
          'amanah kepada sesama manusia',
          'amanah kepada diri sendiri',
          'amanah kepada bangsa dan negara',
        ],
        'C',
        'Menjaga kesehatan, keselamatan, dan kebaikan bagi diri sendiri termasuk amanah kepada diri sendiri.',
        P
      ),
      makePg(
        paiViiiId,
        30,
        'لَا إِيمَانَ لِمَنْ لَا أَمَانَةَ لَهُ artinya ....',
        [
          'datangkanlah amanat yang diamanatkan pada kalian, dan jangan membalas khianat pada orang yang mengkhianati kalian',
          'orang yang beriman adalah orang yang menjaga amanat dan janjinya',
          'bukan orang iman jika dia tidak menjaga amanat',
          'sesungguhnya Allah memerintahkan kalian semua untuk mendatangkan amanat pada ahlinya',
        ],
        'C',
        'Hadis "La imana liman la amanata lahu" berarti tidak ada iman (tidak sempurna imannya) bagi orang yang tidak menjaga amanat.',
        P
      ),
      makePg(
        paiViiiId,
        31,
        'Salat gerhana bulan disebut juga ....',
        ['tahajud', 'kusuf', 'jenazah', 'khusyuf'],
        'D',
        'Salat gerhana bulan disebut salat khusuf/khusyuf, sedangkan salat gerhana matahari disebut salat kusuf.',
        P
      ),
      makePg(
        paiViiiId,
        32,
        'Berikut ini tata cara pelaksanaan salat gerhana yang benar adalah ....',
        [
          'salat 2 rakaat, pada rakaat pertama 7 kali takbir dan rakaat kedua 5 kali takbir',
          'salat 2 rakaat sebelum kita duduk di masjid',
          'salat 2 rakaat, setiap rakaat terdiri dari 2 qiyam dengan 2 rukuk',
          'salat 2 rakaat sebelum kita keluar dari masjid',
        ],
        'C',
        'Salat gerhana dilaksanakan 2 rakaat, dan pada setiap rakaatnya terdapat 2 kali berdiri membaca Al-Fatihah/surah (qiyam) dan 2 kali rukuk.',
        P
      ),
      makePg(
        paiViiiId,
        33,
        'Salat gerhana baik matahari maupun bulan dilaksanakan dengan melaksanakan rukuk dan sujud. Rukuk dan sujud sebanyak ....',
        [
          '4 kali rukuk dan 4 kali sujud',
          '4 kali rukuk dan 2 kali sujud',
          '2 kali rukuk dan 4 kali sujud',
          '2 kali rukuk dan 2 kali sujud',
        ],
        'C',
        'Sesuai kunci jawaban lembar soal Sumatif 4 PAI Kelas VIII (jawaban: C).',
        P
      ),
      makePg(
        paiViiiId,
        34,
        'Perhatikan pernyataan berikut:\n(1) Dilaksanakan di lapangan.\n(2) Berjumlah dua rakaat.\n(3) Berjumlah empat rakaat.\n(4) Melakukan rukuk empat kali.\n(5) Membaca takbir empat kali.\n\nPernyataan yang berhubungan dengan salat gerhana terdapat pada nomor .... (HOTS)',
        ['(1), (2), dan (3)', '(2), (3), dan (4)', '(1), (2), dan (4)', '(2), (4), dan (5)'],
        'C',
        'Salat gerhana dapat dilaksanakan di masjid/lapangan (1), berjumlah 2 rakaat (2), dengan total 4 kali rukuk (4).',
        P
      ),
      makePg(
        paiViiiId,
        35,
        'Pada suatu malam sekitar pukul 21.00 ayah mengajak Arman ke masjid. Sesampainya di masjid sudah banyak jamaah yang berkumpul. Sejenak kemudian imam salat mengajak jamaah untuk membentuk barisan salat. Salat dilaksanakan sebanyak dua rakaat. Di tiap satu rakaat ada dua kali rukuk yang dikerjakan. Salat yang dilakukan pada ilustrasi tersebut adalah salat ....',
        ['khusuf', 'istisqa\'', 'kusuf', 'jenazah'],
        'A',
        'Salat gerhana pada malam hari pukul 21.00 adalah salat gerhana bulan atau salat khusuf.',
        P
      ),
      makePg(
        paiViiiId,
        36,
        'إِنَّ الشَّمْسَ وَالْقَمَرَ لَا يَنْكَسِفَانِ لِمَوْتِ أَحَدٍ وَلَا لِحَيَاتِهِ وَلَكِنَّهُمَا آيَتَانِ مِنْ آيَاتِ اللَّهِ يُخَوِّفُ اللَّهُ بِهِمَا عِبَادَهُ\n\nLafal yang tepat untuk melengkapi titik-titik pada potongan hadis tersebut adalah ....',
        ['وَلَكِنَّ آيَاتِ اللَّهِ تَعَالَى', 'أُصَلِّي عَلَى الْبَيْتِ', 'آيَاتُ اللَّهِ', 'يُخَوِّفُ بِهَا عِبَادَهُ'],
        'A',
        'Sesuai kunci jawaban lembar soal PAI Kelas VIII, pilihan yang tepat adalah A.',
        P
      ),
      makePg(
        paiViiiId,
        37,
        'Sesungguhnya ketika tertutup cahaya matahari dan bulan (gerhana) bukanlah sebab karena ada yang mati atau karena ada yang hidup, namun itu adalah .... untuk menakut-nakuti hamba-Nya dengan terjadi gerhana tersebut.',
        ['tanda kuasa Allah', 'tanda tangan manusia', 'tanda hari kiamat', 'tanda kenabian'],
        'A',
        'Dalam hadis Nabi saw., gerhana matahari dan bulan merupakan tanda-tanda kekuasaan Allah Swt.',
        P
      ),
      makePg(
        paiViiiId,
        38,
        'Pernah terjadi gerhana di masa Rasulullah saw. saat kematian Ibrahim. Orang-orang beranggapan bahwa gerhana matahari itu terjadi karena ....',
        ['kematian Ibrahim', 'ulah manusia', 'campur tangan Allah', 'hembusan awan'],
        'A',
        'Sebagian masyarakat mengira gerhana matahari terjadi karena wafatnya putra Rasulullah saw., yaitu Ibrahim, lalu Rasulullah meluruskannya.',
        P
      ),
      makePg(
        paiViiiId,
        39,
        'Kusufus syamsi berarti ....',
        ['salat sunah gerhana matahari', 'salat sunah tasbih', 'salat sunah gerhana bulan', 'salat sunah puasa'],
        'A',
        'Kusufus syamsi berarti salat sunah gerhana matahari.',
        P
      ),
      makePg(
        paiViiiId,
        40,
        'Salat sunah untuk meminta diturunkan hujan oleh Allah yakni salat ....',
        ['salat khusuf', 'salat istisqa\'', 'salat rawatib', 'salat tarawih'],
        'B',
        'Salat istisqa\' adalah salat sunah dua rakaat yang dilakukan untuk memohon diturunkannya hujan kepada Allah Swt.',
        P
      ),
    ],
    [binViiiId]: (() => {
      const busKotaText =
        'Bacalah teks laporan hasil observasi berikut:\n"Bus kota adalah alat transportasi umum atau transportasi publik yang digunakan antara satu tempat ke tempat lain dalam suatu area perkotaan. Keberadaan bus kota membantu transportasi masyarakat perkotaan. Masyarakat perkotaan menggunakan jasa layanan transportasi bus kota ini disebut dengan penumpang bus kota. Mereka menggunakan bus kota untuk menuju tempat-tempat tertentu, seperti tempat kerja, sekolah, kantor, dan tempat tujuan lainnya. Bus kota beroperasi setiap hari di dalam kota dengan jadwal operasional sekitar pukul 05.00 WIB sampai dengan pukul 20.00 WIB. Pada pukul 07.00 WIB, bus kota nomor 17 melaju di sepanjang Jalan Jenderal Sudirman. Aktivitas penumpang di dalam bus kota cukup beragam. Sebagian penumpang sedang melihat-lihat layar ponsel mereka. Seorang laki-laki berumur sekitar 50 tahun dan mengenakan kemeja biru sedang berbicara melalui ponsel. Beberapa orang penumpang lain berdiri sambil berpegangan pada handle grip."';
      const sayurText =
        'Perhatikan teks artikel ilmiah populer berikut:\n"Kurang makan sayur memiliki dampak negatif bagi kesehatan anak. Pertumbuhan dan perkembangan anak bisa tidak optimal jika mereka kurang asupan gizi dari sayur. Orang tua perlu mencukupi kebutuhan gizi anak saat memasuki usia 1 tahun hingga 12 tahun agar dapat mengoptimalkan pertumbuhan dan perkembangan yang sehat pada anak, termasuk memperhatikan asupan sayur. Sayangnya, tidak jarang orang tua menghadapi tantangan ketika anak menjadi susah makan, termasuk tidak mau makan sayur. Jenama suplemen VegeBlend 21 Jr, seperti dikutip dari Antara pada Minggu (26/2/2023), menilai ada tiga cara yang bisa dilakukan orang tua supaya anak berselera untuk makan sayur, yaitu menyajikan sayur dalam bentuk yang menarik, membiarkan anak memilih sayur yang disukai saat berbelanja, dan mengajak mereka memasak sayur bersama. Ada tiga dampak negatif terhadap kesehatan jika anak kurang makan sayur, yaitu risiko obesitas dan masalah kesehatan lainnya, masalah mental dan emosional, dan masalah kesehatan gigi dan mulut."';
      const bisnisText =
        'Bacalah teks berikut:\n"Uang bukanlah modal utama yang diperlukan apabila seseorang hendak memulai bisnis. Menurut motivator dan pengusaha muda, Edvac Muhamad Kautsar, aspek penting yang dibutuhkan seseorang untuk memulai bisnis adalah ilmu dan pengetahuan tentang bisnis yang dirintis. Calon pengusaha dapat belajar langsung dengan praktisi yang telah terlebih dahulu menekuni bisnis. Cara itu memungkinkan para calon pengusaha dapat bereksperimen secara langsung dalam memilih bisnis yang sesuai."';

      return [
        makePg(
          binViiiId,
          1,
          'Struktur teks Laporan Hasil Observasi yang benar dimulai dari ....',
          [
            'Simpulan – deskripsi – pernyataan umum',
            'Pernyataan umum – deskripsi aspek – simpulan',
            'Deskripsi – simpulan – deskripsi',
            'Pernyataan umum – simpulan – deskripsi',
          ],
          'B',
          'Struktur teks Laporan Hasil Observasi tersusun dari pernyataan umum (definisi umum), deskripsi bagian/aspek, dan simpulan.',
          P
        ),
        makePg(
          binViiiId,
          2,
          'Berikut merupakan kalimat yang berisi data dalam laporan hasil observasi adalah ....',
          [
            'Dari pusat Kota Karanganyar, jaraknya sekitar 22 kilometer dengan waktu tempuh sekitar 40 menit.',
            'Air terjun Jumog terkenal dengan keindahan alam dan airnya yang bersih.',
            'Air terjun Jumog menjadi destinasi wisata alam yang ideal bagi wisatawan.',
            'Keindahan alam yang asri dan berbagai aktivitas yang dapat dilakukan menjadi air terjun Jumog sebagai tempat yang cocok untuk menghabiskan waktu bersama keluarga.',
          ],
          'A',
          'Kalimat data memuat informasi terukur/angka nyata, yaitu jarak 22 kilometer dan waktu tempuh 40 menit.',
          P
        ),
        makePg(
          binViiiId,
          3,
          `${busKotaText}\n\nGagasan pokok teks di atas adalah ....`,
          ['bus kota', 'transportasi kota', 'lalu-lalang di kota', 'aktivitas di Jalan Sudirman'],
          'A',
          'Keseluruhan paragraf membahas pengertian, operasional, dan aktivitas di dalam bus kota.',
          P
        ),
        makePg(
          binViiiId,
          4,
          `${busKotaText}\n\nBerikut informasi yang tidak terdapat dalam teks di atas adalah ....`,
          [
            'Bus kota adalah alat transportasi umum.',
            'Keberadaan bus kota membantu transportasi masyarakat kota.',
            'Aktivitas penumpang di dalam bus kota cukup beragam.',
            'Kebanyakan penumpang bus kota merupakan anak sekolah dan pegawai kantor.',
          ],
          'D',
          'Teks hanya menyebut tujuan perjalanan (tempat kerja, sekolah, kantor), tidak menyatakan bahwa kebanyakan penumpang adalah anak sekolah dan pegawai kantor.',
          P
        ),
        makePg(
          binViiiId,
          5,
          `${busKotaText}\n\nKalimat yang mengandung data adalah ....`,
          [
            'Bus kota adalah alat transportasi umum atau transportasi publik yang digunakan antara satu tempat ke tempat lain dalam suatu area perkotaan.',
            'Keberadaan bus kota membantu transportasi masyarakat perkotaan.',
            'Pada pukul 07.00 WIB, bus kota nomor 17 melaju di sepanjang Jalan Jenderal Sudirman.',
            'Beberapa orang penumpang lain berdiri sambil berpegangan pada handle grip.',
          ],
          'C',
          'Kalimat tersebut memuat data waktu spesifik (pukul 07.00 WIB), nomor bus (17), dan lokasi (Jalan Jenderal Sudirman).',
          P
        ),
        makePg(
          binViiiId,
          6,
          'Pada pukul 07.00 WIB, bus kota nomor 17 melaju di sepanjang Jalan Jenderal Sudirman...\nSinonim kata "melaju" pada kalimat di atas adalah ....',
          ['Meluncur', 'Berjalan', 'Berlalu', 'memancar'],
          'A',
          'Kata "melaju" bersinonim dengan bergerak cepat atau meluncur.',
          P
        ),
        makePg(
          binViiiId,
          7,
          'Berikut paragraf yang merupakan isi dalam laporan hasil observasi adalah ....',
          [
            'Bus kota adalah alat transportasi umum atau transportasi publik yang digunakan antara satu tempat ke tempat lain dalam suatu area perkotaan. Keberadaan bus kota membantu transportasi masyarakat perkotaan. Masyarakat perkotaan menggunakan jasa layanan transportasi bus kota ini disebut dengan penumpang bus kota. Mereka menggunakan bus kota untuk menuju tempat-tempat tertentu, seperti tempat kerja, sekolah, kantor, dan tempat tujuan lainnya.',
            'Penumpang prioritas merupakan penumpang yang didahulukan untuk mendapatkan tempat duduk dalam transportasi umum, seperti bus kota, pesawat terbang, dan kereta api.',
            'Seorang ibu hamil duduk sekitar satu meter dari peserta didik tersebut. Tepat di depan peserta didik itu, seorang ibu lain duduk sembari memangku anak balitanya. Tidak jauh dari ibu itu, duduk seorang laki-laki penyandang disabilitas atau difabel dengan kruk yang disandarkan pada kursi.',
            'Bendi adalah salah satu alat transportasi tradisional yang ditarik oleh kuda yang masih digunakan di Kota Padang. Bendi ada yang beroda dua, tiga, atau empat. Bendi dikendalikan oleh seorang kusir dengan cara menarik tali kekang. Tali kekang bermanfaat untuk mengatur langkah kuda dalam menjaga keseimbangan posisi penumpang ataupun barang yang ada di atas bendi.',
          ],
          'C',
          'Paragraf C berisi hasil pengamatan langsung secara faktual di lapangan yang merupakan bagian isi/deskripsi observasi.',
          P
        ),
        makePg(
          binViiiId,
          8,
          'Berikut teks yang merupakan paragraf deskripsi adalah ....',
          [
            'Aktivitas penumpang di dalam bus kota cukup beragam. Sebagian penumpang sedang melihat-lihat layar ponsel mereka. Seorang laki-laki berumur sekitar 50 tahun dan mengenakan kemeja biru sedang berbicara melalui ponsel. Beberapa orang penumpang lain berdiri sambil berpegangan pada handle grip.',
            'Bus kota adalah alat transportasi umum atau transportasi publik yang digunakan antara satu tempat ke tempat lain dalam suatu area perkotaan. Keberadaan bus kota membantu transportasi masyarakat perkotaan.',
            'Sepeda adalah kendaraan yang umum dipakai anak SMP Perwira. Setiap hari puluhan pelajar mengayuh sepeda ke sekolah dan menaruhnya di tempat parkir khusus sepeda yang dibangun sekolah dua tahun lalu.',
            'Bendi pertama kali ditemukan oleh sarjana Hindia Belanda bernama Charles Theodore Deeleman. Di beberapa daerah lain di Indonesia, bendi dikenal dengan sebutan delman sesuai dengan nama penemunya. Di Pulau Jawa, bendi dikenal dengan sebutan dokar, andong, dan kahar atau keretek. Di Nusa Tenggara Barat bendi dikenal dengan sebutan cidomo.',
          ],
          'A',
          'Paragraf A menggambarkan ciri fisik dan aktivitas penumpang secara rinci sehingga pembaca seolah dapat melihatnya langsung.',
          P
        ),
        makePg(
          binViiiId,
          9,
          'Perhatikan gambar berikut! Gambar di atas mengandung ....',
          ['Iklan', 'Poster', 'Slogan', 'semboyan'],
          'A',
          'Gambar tersebut mempromosikan produk Pocari Sweat 350 ml lengkap dengan manfaatnya sehingga termasuk iklan komersial.',
          P,
          '/assets/questions/bin-viii-q9-pocari.jpg'
        ),
        makePg(
          binViiiId,
          10,
          'Perhatikan gambar berikut! Berikut informasi yang tidak terdapat dalam gambar di atas adalah ....',
          [
            'Pocari Sweat dapat menjaga cairan tubuh di saat demam.',
            'Pocari Sweat memiliki berat bersih 350 ml.',
            'Pocari Sweat dapat disimpan di lemari es.',
            'Pocari Sweat berbentuk cair.',
          ],
          'C',
          'Pada gambar tertulis manfaat menjaga cairan tubuh saat demam dan ukuran 350 ml, namun tidak tercantum keterangan penyimpanan di lemari es.',
          P,
          '/assets/questions/bin-viii-q9-pocari.jpg'
        ),
        makePg(
          binViiiId,
          11,
          'Perhatikan iklan berikut!\nKalimat yang merupakan slogan adalah ....',
          [
            'Manis sih...',
            'Stop merokok!',
            'Sehat Itu Mahal!!!',
            'Satu batang rokok mengandung 4000 racun.',
          ],
          'C',
          'Kalimat "Sehat Itu Mahal!!!" merupakan ungkapan singkat yang menarik dan mudah diingat sebagai slogan kesehatan.',
          P,
          '/assets/questions/bin-viii-q11-rokok.jpg'
        ),
        makePg(
          binViiiId,
          12,
          'Perhatikan gambar berikut!\nInformasi yang terdapat dalam iklan di atas adalah ....',
          [
            'Lampu itu juga capek, jadi perlu istirahat',
            'Apabila tidak digunakan, sebaiknya lampu dimatikan.',
            'Ketika kita beristirahat, sebaiknya lampu juga beristirahat.',
            'Lampu akan tertidur jika lampu merasa capek dan perlu istirahat.',
          ],
          'B',
          'Tulisan "ISTIRAHATkan LAMPU bila tidak di gunakan" mengajak pembaca mematikan lampu saat tidak dipakai untuk menghemat energi.',
          P,
          '/assets/questions/bin-viii-q12-lampu.jpg'
        ),
        makePg(
          binViiiId,
          13,
          'Perhatikan iklan berikut!\nKalimat yang terdapat dalam iklan tersebut termasuk kalimat ....',
          ['imperatif', 'persuasif', 'deskriptif', 'naratif'],
          'A',
          'Kalimat "Istirahatkan lampu bila tidak digunakan" menggunakan kata kerja perintah sehingga termasuk kalimat imperatif.',
          P,
          '/assets/questions/bin-viii-q12-lampu.jpg'
        ),
        makePg(
          binViiiId,
          14,
          'Perhatikan iklan berikut!\nIklan di atas ditujukan kepada ....',
          ['para murid', 'semua orang', 'warga lingkungan RT', 'makhluk hidup di dunia'],
          'B',
          'Ajakan menghemat energi dengan mematikan lampu ditujukan kepada seluruh lapisan masyarakat atau semua orang.',
          P,
          '/assets/questions/bin-viii-q12-lampu.jpg'
        ),
        makePg(
          binViiiId,
          15,
          'Perhatikan gambar berikut!\nIklan di samping bertema ....',
          ['Pendidikan', 'Kesehatan', 'Lingkungan', 'Kebersihan'],
          'A',
          'Poster bertuliskan "BELAJAR TANPA MENGENAL PUTUS ASA" dengan ilustrasi buku dan pelajar bertemakan pendidikan.',
          P,
          '/assets/questions/bin-viii-q15-belajar.jpg'
        ),
        makePg(
          binViiiId,
          16,
          '"Hasil korupsi bukanlah rezeki"\nKalimat tersebut termasuk ....',
          ['Iklan', 'Slogan', 'Poster', 'Iklan baris'],
          'C',
          'Sesuai kunci jawaban pada lembar soal Bahasa Indonesia Kelas VIII (jawaban: C).',
          P
        ),
        makePg(
          binViiiId,
          17,
          '"Mulutmu harimaumu"\nMakna slogan di atas adalah ....',
          [
            'Kita harus menjaga ucapan',
            'Kita harus bersikap toleran',
            'Kita harus menghormati orang lain',
            'Kita perlu menjaga disiplin',
          ],
          'A',
          'Peribahasa/slogan "Mulutmu harimaumu" bermakna kita harus berhati-hati dalam berucap agar tidak mencelakai diri sendiri.',
          P
        ),
        makePg(
          binViiiId,
          18,
          'Berikut slogan yang tepat untuk digunakan di bidang kesehatan adalah ....',
          [
            'Prestasimu masa depanmu.',
            'Rokok akan membunuhmu.',
            'Sukses itu dimulai dari usaha.',
            'Jaga kebersihan dengan buang sampah di tempatnya.',
          ],
          'B',
          'Slogan "Rokok akan membunuhmu" berkaitan langsung dengan ajakan hidup sehat dan bahaya merokok.',
          P
        ),
        makePg(
          binViiiId,
          19,
          'Perhatikan gambar berikut!\nMaksud poster tersebut adalah ....',
          [
            'Jangan lupa matikan lampu kalau siang hari.',
            'Jangan lupa matikan lampu kalau meninggalkan ruangan.',
            'Jangan lupa matikan lampu kalau akan tidur.',
            'Kita harus menghemat listrik dengan mematikan lampu kalau tidak digunakan.',
          ],
          'D',
          'Poster bertuliskan "MATIKAN LAMPU KALAU TIDAK DIPAKAI" mengajak kita menghemat listrik dengan mematikan lampu saat tidak digunakan.',
          P,
          '/assets/questions/bin-viii-q19-lampu.jpg'
        ),
        makePg(
          binViiiId,
          20,
          'Perhatikan iklan berikut!\nTujuan iklan tersebut adalah ....',
          [
            'Supaya kita melestarikan bahasa Indonesia.',
            'Supaya kita selalu menggunakan bahasa Indonesia.',
            'Supaya kita melestarikan bahasa daerah kita masing-masing.',
            'Supaya kita selalu menggunakan bahasa yang digunakan oleh ibu kita.',
          ],
          'A',
          'Sesuai kunci jawaban pada lembar soal Bahasa Indonesia Kelas VIII (jawaban: A).',
          P,
          '/assets/questions/bin-viii-q20-bahasa-ibu.jpg'
        ),
        makePg(
          binViiiId,
          21,
          'Perhatikan kalimat-kalimat berikut!\n1) Perubahan zaman akan makin cepat dengan kemajuan teknologi.\n2) Salah satu kemajuan teknologi adalah kecerdasan buatan.\n3) Jika jangkauan internet merata, literasi digital masyarakat dapat meningkat.\n4) Indeks Literasi Digital Indonesia pada tahun 2021 adalah 3.49.\n\nKalimat fakta terdapat pada nomor ....',
          ['(1) dan (2)', '(1) dan (4)', '(2) dan (3)', '(2) dan (4)'],
          'D',
          'Kalimat (2) dan (4) menyatakan kenyataan yang dapat dibuktikan kebenarannya (keberadaan kecerdasan buatan dan angka indeks 3.49 tahun 2021).',
          P
        ),
        makePg(
          binViiiId,
          22,
          'Kalimat yang menggunakan bahasa perbandingan adalah ....',
          [
            'Para remaja lebih banyak menggunakan Tik Tok daripada Twitter.',
            'Mengatasi kecanduan gawai pada anak memang tidak seperti membalik telapak tangan.',
            'Layaknya jamur di musim penghujan, bisnis di jalur digital mulai bermunculan.',
            'Mengatasi hoaks di zaman sekarang adalah perkara yang cukup sulit.',
          ],
          'A',
          'Kalimat A membandingkan tingkat penggunaan dua platform oleh remaja menggunakan penanda perbandingan "lebih ... daripada ...".',
          P
        ),
        makePg(
          binViiiId,
          23,
          'Kalimat berikut yang mengandung antonim adalah ....',
          [
            'Di media sosial kita bisa membagikan cerita hidup kita maupun kisah orang lain.',
            'Banyak orang tidak sadar bahwa media sosial telah menjadi media curahan hati saat senang maupun susah.',
            'Di Instagram kita bisa mengunggah gambar, foto, maupun video pengalaman kita.',
            'Layaknya buku harian, media sosial bisa menjadi tempat menampung isi hati kita.',
          ],
          'B',
          'Kata "senang" dan "susah" merupakan pasangan kata yang berlawanan makna (antonim).',
          P
        ),
        makePg(
          binViiiId,
          24,
          'Kalimat berikut yang merupakan fakta adalah ....',
          [
            'Bersepeda selama 30 menit dapat menurunkan risiko penyakit jantung hingga 20%.',
            'Bersepeda adalah olahraga terbaik untuk semua orang.',
            'Lingkungan asri merupakan lingkungan terbaik untuk bersepeda.',
            'Setiap orang harus bersepeda setiap hari.',
          ],
          'A',
          'Kalimat A berisi pernyataan berbasis data/hasil pengukuran (30 menit dan hingga 20%), sedangkan opsi lain berupa opini.',
          P
        ),
        makePg(
          binViiiId,
          25,
          `${sayurText}\n\nTopik yang dibahas dalam artikel ilmiah populer di atas adalah ....`,
          ['Pendidikan', 'Kuliner', 'Kesehatan', 'Psikologi'],
          'B',
          'Sesuai kunci jawaban pada lembar soal Bahasa Indonesia Kelas VIII (jawaban: B).',
          P
        ),
        makePg(
          binViiiId,
          26,
          `${sayurText}\n\nBerdasarkan isi artikel ilmiah populer di atas, dampak negatif jika anak jarang makan sayur adalah ....`,
          [
            'Pertumbuhan anak bisa tidak optimal.',
            'Mengurangi resiko kegemukan',
            'Emosional anak lebih cepat berkembang.',
            'Mengurangi risiko terkena depresi.',
          ],
          'A',
          'Kalimat kedua teks menegaskan bahwa pertumbuhan dan perkembangan anak bisa tidak optimal jika kurang asupan gizi dari sayur.',
          P
        ),
        makePg(
          binViiiId,
          27,
          `${sayurText}\n\nCara agar anak tertarik makan sayur berdasarkan teks di atas adalah ....`,
          [
            'Mengajak anak untuk membeli sayur kesukaan.',
            'Menemani anak saat memakan sayur yang disajikan.',
            'Memberi nasihat tentang manfaat sayur kepada anak.',
            'Memberi nasihat tentang cara memasak sayur kepada anak.',
          ],
          'A',
          'Salah satu dari tiga cara dalam teks adalah membiarkan anak memilih sayur yang disukai saat berbelanja.',
          P
        ),
        makePg(
          binViiiId,
          28,
          `${sayurText}\n\nIde pokok paragraf teks artikel ilmiah populer di atas adalah ....`,
          [
            'Dampak negatif jika anak tidak mau makan sayuran.',
            'Manfaat yang didapat jika anak memakan sayur.',
            'Pengaruh nutrisi di dalam sayuran terhadap pertumbuhan.',
            'Cara-cara yang bisa dilakukan agar anak suka memakan sayuran.',
          ],
          'A',
          'Kalimat utama di awal paragraf menyatakan bahwa kurang makan sayur memiliki dampak negatif bagi kesehatan anak.',
          P
        ),
        makePg(
          binViiiId,
          29,
          `${sayurText}\n\nPernyataan yang sesuai dengan isi teks artikel ilmiah populer di atas adalah ....`,
          [
            'Mengonsumsi sayuran segar dapat membantu membersihkan gigi.',
            'Sayuran termasuk makanan yang memiliki kandungan serat yang rendah.',
            'Sayuran mengandung asam folat yang sangat baik untuk daya tahan tubuh.',
            'Makanan mengandung kalori yang tinggi menyebabkan anak menjadi kurus.',
          ],
          'A',
          'Dalam teks disebutkan salah satu dampak kurang makan sayur adalah masalah kesehatan gigi dan mulut, sehingga konsumsi sayur segar membantu menjaga kesehatan gigi.',
          P
        ),
        makePg(
          binViiiId,
          30,
          `${sayurText}\n\nArti kata "obesitas" dalam teks artikel ilmiah populer adalah ....`,
          [
            'Kurangnya konsentrasi seseorang',
            'Kondisi tubuh yang susah bergerak',
            'Kegemukan yang berlebihan',
            'Penumpukan kolesterol di dalam tubuh',
          ],
          'C',
          'Menurut KBBI, obesitas berarti penumpukan lemak yang berlebihan di dalam tubuh atau kegemukan yang berlebihan.',
          P
        ),
        makePg(
          binViiiId,
          31,
          'Berikut topik artikel yang tepat untuk tujuan penulisan mengetahui banyak murid di kelas yang sarapan sebelum sekolah adalah ....',
          [
            'Budaya membaca murid.',
            'Kebiasaan makan pagi bagi murid.',
            'Minat murid dalam mengonsumsi sayuran.',
            'Kebiasaan murid di kelas membawa bekal di sekolah.',
          ],
          'B',
          'Sarapan sebelum berangkat ke sekolah berkaitan langsung dengan topik kebiasaan makan pagi bagi murid.',
          P
        ),
        makePg(
          binViiiId,
          32,
          'Murid difabel sudah selayaknya mendapat layanan khusus saat berinteraksi di sekolah inklusi. Kata "difabel" memiliki arti ....',
          [
            'Orang yang suka cerita fabel',
            'Orang yang tidak suka cerita fabel',
            'Sebutan bagi orang penyandang disabilitas',
            'Orang yang tidak memiliki keterbatasan fisik',
          ],
          'C',
          'Difabel adalah istilah untuk menyebut penyandang disabilitas atau orang yang memiliki keterbatasan fisik, mental, intelektual, maupun sensorik.',
          P
        ),
        makePg(
          binViiiId,
          33,
          'Berikut bukan merupakan makna kata "motivator" adalah ....',
          [
            'Orang yang mendorong seseorang untuk melakukan sesuatu',
            'Orang yang menggerakkan seseorang untuk melakukan sesuatu',
            'Orang yang menginspirasi seseorang untuk melakukan sesuatu',
            'Orang yang melakukan praktikum',
          ],
          'D',
          'Motivator adalah orang yang mendorong, menggerakkan, atau menginspirasi orang lain, bukan orang yang melakukan praktikum.',
          P
        ),
        makePg(
          binViiiId,
          34,
          `${bisnisText}\n\nInformasi yang tidak terdapat dalam teks di atas adalah ....`,
          [
            'Uang bukan modal utama ketika hendak memulai bisnis.',
            'Edvac Muhamad Kautsar merupakan motivator dan pengusaha muda.',
            'Aspek penting dalam memulai bisnis adalah ilmu dan pengetahuan tentang bisnis.',
            'Calon pengusaha tidak perlu belajar langsung kepada praktisi.',
          ],
          'D',
          'Teks justru menyatakan bahwa calon pengusaha dapat belajar langsung dengan praktisi yang telah terlebih dahulu menekuni bisnis.',
          P
        ),
        makePg(
          binViiiId,
          35,
          `${bisnisText}\n\nDi bawah ini bukan merupakan contoh kalimat analogi adalah ....`,
          [
            'Membicarakan fasilitas untuk murid difabel cukup rumit, bak mencari jarum dalam jerami.',
            'Bagi murid difabel, menaiki tangga sekolah laksana mendaki gunung yang sangat tinggi.',
            'Pemerintah harus menyediakan fasilitas bagi kaum difabel seumpama menyediakan fasilitas bagi kaum sendiri.',
            'Murid difabel kesulitan mengikuti pelajaran di sekolah karena fasilitas yang mendukung',
          ],
          'D',
          'Kalimat A, B, dan C memakai kata pembanding analogi ("bak", "laksana", "seumpama"), sedangkan kalimat D merupakan pernyataan sebab akibat biasa.',
          P
        ),
        makePg(
          binViiiId,
          36,
          'Perhatikan penggalan wawancara berikut!\nPenanya: "Bagaimana caranya kita sebagai remaja terhindar dari dampak negatif penggunaan teknologi elektronika masa kini?"\nPenyaji: "Dengan memanfaatkan teknologi tersebut sebaik-baiknya sesuai kebutuhan."\n\nInformasi yang terdapat dalam penggalan wawancara di atas adalah ....',
          [
            'Penjelasan tentang dampak negatif penggunaan teknologi.',
            'Penjelasan tentang dampak positif penggunaan teknologi.',
            'Solusi pemanfaatan teknologi elektronik.',
            'Alasan diperlukannya teknologi.',
          ],
          'C',
          'Jawaban penyaji berisi cara/solusi memanfaatkan teknologi sebaik-baiknya sesuai kebutuhan.',
          P
        ),
        makePg(
          binViiiId,
          37,
          'Perhatikan teks berikut!\n"Kebersihan lingkungan sangat penting bagi kehidupan manusia. Lingkungan yang bersih akan memberikan udara yang segar, air yang bersih, dan bebas dari penyakit. Sayangnya, masih banyak masyarakat yang kurang peduli terhadap kebersihan lingkungan. Sampah berserakan di mana-mana, sungai tercemar, dan udara penuh polusi."\n\nTujuan utama penulis menulis artikel di atas adalah ....',
          [
            'Menjelaskan jenis-jenis sampah.',
            'Menyebutkan penyakit akibat lingkungan kotor.',
            'Mengimbau masyarakat untuk menjaga kebersihan lingkungan.',
            'Menjelaskan proses daur ulang sampah.',
          ],
          'C',
          'Penulis menekankan pentingnya kebersihan lingkungan sekaligus menyoroti kurangnya kepedulian masyarakat agar terdorong menjaga kebersihan.',
          P
        ),
        makePg(
          binViiiId,
          38,
          'Kalimat yang menggunakan bahasa perbandingan adalah ....',
          [
            'Kucing merupakan hewan karnivor yang sangat cantik.',
            'Kakak beradik itu sangat mirip laksana pinang dibelah dua.',
            'Topi itu terbuat dari daun pandan kering.',
            'Kami memilih perjalanan darat daripada perjalanan laut.',
          ],
          'B',
          'Kalimat B membandingkan kemiripan kakak beradik dengan perumpamaan "laksana pinang dibelah dua".',
          P
        ),
        makePg(
          binViiiId,
          39,
          'Kalimat yang di dalamnya mengandung antonim adalah ....',
          [
            'Kini Kota Solo menempati urutan ketiga kota terbaik yang dipilih masyarakat untuk menikmati masa tua.',
            'Dari sejumlah indikator yang ditawarkan, suasana kota yang tenang dan damai menjadi alasan paling tinggi bagi masyarakat untuk menghabiskan masa tua di suatu kota.',
            'Kota Solo tentu punya cerita dan kesan positif dan negatif yang tidak bisa dipisahkan.',
            'Hasil survei ini menambah citra positif Kota Solo di mata masyarakat luas.',
          ],
          'C',
          'Kata "positif" dan "negatif" adalah pasangan kata yang berlawanan makna (antonim).',
          P
        ),
        makePg(
          binViiiId,
          40,
          'Di antara judul di bawah ini yang termasuk kategori artikel ilmiah populer adalah ....',
          [
            'Misteri Gunung Merapi',
            'Berlibur ke Pantai Pangandaran',
            'Pengaruh Gadget terhadap Kesehatan Mata',
            'Perjalanan ke Desa Awan',
          ],
          'C',
          '"Pengaruh Gadget terhadap Kesehatan Mata" membahas topik faktual berbasis pengetahuan ilmiah dengan bahasa yang mudah dipahami masyarakat umum.',
          P
        ),
      ];
    })(),
    [sbkIxId]: [
      makePg(
        sbkIxId,
        1,
        'Penyusunan elemen desain pada poster membutuhkan penerapan prinsip...',
        [
          'Proporsi untuk warna poster',
          'Kedekatan untuk tekstur objek',
          'Hierarki untuk pencahayaan',
          'Keseimbangan untuk distribusi visual',
        ],
        'D',
        'Prinsip keseimbangan memastikan distribusi elemen visual pada poster tertata harmonis dan nyaman dipandang.',
        P
      ),
      makePg(
        sbkIxId,
        2,
        'Display pameran dari bahan kayu alami cocok untuk...',
        [
          'Menciptakan pola abstrak',
          'Menciptakan kontras yang kuat',
          'Menambah kedalaman warna',
          'Meningkatkan pengalaman visual',
        ],
        'D',
        'Penggunaan material kayu alami pada display pameran memperkaya tekstur ruang dan meningkatkan pengalaman visual pengunjung.',
        P
      ),
      makePg(
        sbkIxId,
        3,
        'Perencanaan properti pameran harus disesuaikan dengan...',
        [
          'Ruang pameran dan tujuan acara',
          'Tekstur properti yang dipilih',
          'Jenis aksesoris yang digunakan',
          'Warna pencahayaan display',
        ],
        'A',
        'Properti pameran dirancang menyesuaikan kondisi ruang pameran serta tujuan dan tema acara.',
        P
      ),
      makePg(
        sbkIxId,
        4,
        'Kontras dalam desain poster meningkatkan...',
        [
          'Fokus pada elemen utama',
          'Kecepatan pembacaan teks',
          'Harmoni warna di latar',
          'Proporsi objek yang seimbang',
        ],
        'A',
        'Kontras membedakan elemen penting dari latar belakang sehingga fokus pembaca tertuju pada elemen utama poster.',
        P
      ),
      makePg(
        sbkIxId,
        5,
        'Hierarki display pameran mempermudah...',
        [
          'Pencahayaan pada ruang pameran',
          'Penataan tekstur objek',
          'Pengunjung memahami pesan pameran',
          'Harmoni elemen dekorasi',
        ],
        'C',
        'Hierarki penataan membantu mengarahkan alur pandang sehingga pengunjung mudah menangkap pesan utama pameran.',
        P
      ),
      makePg(
        sbkIxId,
        6,
        'Prinsip kedekatan dalam desain poster membantu...',
        [
          'Menciptakan kontras yang lebih kuat',
          'Mengelompokkan elemen yang terkait',
          'Menonjolkan hierarki utama',
          'Menambahkan kesan dinamis',
        ],
        'B',
        'Prinsip kedekatan (proximity) menyatukan elemen-elemen yang saling berhubungan agar informasi lebih terstruktur.',
        P
      ),
      makePg(
        sbkIxId,
        7,
        'Ruang negatif pada poster berfungsi untuk...',
        [
          'Memberi keseimbangan visual',
          'Meningkatkan kontras warna',
          'Menambah proporsi objek',
          'Menciptakan pola yang jelas',
        ],
        'A',
        'Ruang negatif (white space) memberi ruang bernapas bagi mata sehingga tercipta keseimbangan visual.',
        P
      ),
      makePg(
        sbkIxId,
        8,
        'Display pameran yang menggantung efektif untuk...',
        [
          'Menciptakan kesan proporsional',
          'Mengurangi elemen hierarki',
          'Menambah tekstur dekorasi',
          'Menciptakan harmoni warna',
        ],
        'A',
        'Display gantung memanfaatkan ruang vertikal sehingga penataan pameran terlihat lebih proporsional.',
        P
      ),
      makePg(
        sbkIxId,
        9,
        'Elemen dasar dalam menggambar yang berbentuk titik-titik berurutan disebut...',
        ['Tekstur', 'Warna', 'Garis', 'Bentuk'],
        'C',
        'Garis terbentuk dari rangkaian atau deretan titik-titik yang saling berhubungan secara berurutan.',
        P
      ),
      makePg(
        sbkIxId,
        10,
        'Warna yang dihasilkan dari campuran warna merah dan biru disebut...',
        ['Ungu', 'Biru', 'Tosca', 'Emerald'],
        'A',
        'Pencampuran dua warna primer merah dan biru menghasilkan warna sekunder ungu (violet).',
        P
      ),
      makePg(
        sbkIxId,
        11,
        'Teknik menggambar yang menggunakan sapuan pensil lembut untuk memberikan efek bayangan disebut...',
        ['Akuarel', 'Arsir', 'Cetak', 'Doodle'],
        'B',
        'Teknik arsir menggunakan goresan pensil berulang untuk membentuk gradasi gelap terang serta efek bayangan.',
        P
      ),
      makePg(
        sbkIxId,
        12,
        'Prinsip desain yang memastikan semua elemen memiliki bobot visual yang sama adalah...',
        ['Keseimbangan', 'Hierarki', 'Kedekatan', 'Kontras'],
        'A',
        'Keseimbangan (balance) mengatur distribusi bobot visual elemen desain agar terasa stabil dan merata.',
        P
      ),
      makePg(
        sbkIxId,
        13,
        'Kumpulan lagu yang berasal dari berbagai daerah di Nusantara dan populer di kalangan masyarakat setempat disebut ...',
        ['Lagu wajib nasional', 'Lagu perjuangan', 'Lagu daerah', 'Lagu tembang kenangan'],
        'C',
        'Lagu daerah adalah lagu yang lahir dari budaya suatu daerah di Nusantara dan populer di tengah masyarakat setempat.',
        P
      ),
      makePg(
        sbkIxId,
        14,
        'Perhatikan gambar berikut!\nGambar tersebut adalah...',
        ['Kunci C', 'Kunci B', 'Kunci F', 'Kunci G'],
        'D',
        'Simbol pada gambar merupakan tanda Kunci G (treble clef) dalam notasi balok.',
        P,
        '/assets/questions/sbk-ix-q14-kunci-g.jpg'
      ),
      makePg(
        sbkIxId,
        15,
        'Pernapasan yang dianjurkan efektif digunakan saat bernyanyi adalah...',
        ['Dada', 'Diafragma', 'Hidung', 'Leher/Tenggorokan'],
        'B',
        'Pernapasan diafragma menghasilkan napas yang lebih panjang, stabil, dan bertenaga saat bernyanyi.',
        P
      ),
      makePg(
        sbkIxId,
        16,
        'Suara yang sering digunakan untuk mencapai nada-nada tinggi dalam vokal disebut...',
        ['Suara campuran', 'Suara dada', 'Suara kepala', 'Suara hidung'],
        'C',
        'Suara kepala (head voice) menghasilkan resonansi di rongga kepala untuk menjangkau nada-nada tinggi dengan ringan.',
        P
      ),
      makePg(
        sbkIxId,
        17,
        'Register vokal pada manusia yang sering digunakan untuk mengambil nada rendah adalah...',
        ['Suara mix voice', 'Suara dada', 'Suara kepala', 'Suara hidung'],
        'B',
        'Suara dada (chest voice) memberikan karakter suara yang tebal dan kuat untuk menjangkau nada-nada rendah.',
        P
      ),
      makePg(
        sbkIxId,
        18,
        'Perhatikan gambar berikut!\nHarga ketukan untuk gambar di atas adalah... ketuk',
        ['2', '4', '3', '1'],
        'C',
        'Not setengah bernilai 2 ketuk dan titik di belakangnya menambah setengah nilainya (1 ketuk), sehingga jumlahnya 3 ketuk.',
        P,
        '/assets/questions/sbk-ix-q18-not-titik.jpg'
      ),
      makePg(
        sbkIxId,
        19,
        'Perhatikan gambar berikut!\nJumlah not di atas adalah...',
        ['4', '3', '5', '6'],
        'B',
        'Not setengah (2 ketuk) ditambah not seperempat (1 ketuk) berjumlah 3 ketuk.',
        P,
        '/assets/questions/sbk-ix-q19-jumlah-not.jpg'
      ),
      makePg(
        sbkIxId,
        20,
        'Perhatikan gambar berikut!\nTeknik gambar yang digunakan pada gambar tersebut adalah...',
        ['Akuarel', 'Zentangle', 'Under painting', 'Doodle'],
        'D',
        'Gambar pada soal menampilkan berbagai karakter dan coretan imajinatif khas seni gambar Doodle.',
        P,
        '/assets/questions/sbk-ix-q20-doodle.jpg'
      ),
      makePg(
        sbkIxId,
        21,
        'Tari kreasi yang memadukan unsur tradisional dan modern disebut...',
        ['Tari kolaboratif', 'Tari kontemporer', 'Tari eksperimental', 'Tari fungsional'],
        'B',
        'Tari kontemporer merupakan tari kreasi masa kini yang memadukan unsur tradisi dan sentuhan modern.',
        P
      ),
      makePg(
        sbkIxId,
        22,
        'Gerak tari yang terinspirasi dari aktivitas sehari-hari termasuk gerak...',
        ['Murni', 'Maknawi', 'Kontemporer', 'Tradisional'],
        'B',
        'Gerak maknawi adalah gerak tari yang mengandung arti atau maksud tertentu, termasuk meniru aktivitas kehidupan sehari-hari.',
        P
      ),
      makePg(
        sbkIxId,
        23,
        'Fungsi utama dari tari tradisional yang sakral adalah...',
        [
          'Hiburan bagi masyarakat umum',
          'Media penyampaian pesan moral',
          'Sarana ritual atau keagamaan',
          'Pengembangan teknik dari kontemporer',
        ],
        'C',
        'Tari sakral dipentaskan secara khusus sebagai sarana upacara adat, ritual, atau kegiatan keagamaan.',
        P
      ),
      makePg(
        sbkIxId,
        24,
        'Fungsi utama dari gerak tari ritual adalah...',
        [
          'Untuk hiburan semata',
          'Mematuhi tradisi spiritual',
          'Menciptakan kesan modern',
          'Mengikuti perkembangan mode terkini',
        ],
        'B',
        'Gerak tari ritual memiliki aturan pakem yang dijalankan untuk mematuhi serta menghormati tradisi spiritual masyarakatnya.',
        P
      ),
      makePg(
        sbkIxId,
        25,
        'Pola lantai dalam tari estetik cenderung...',
        [
          'Berulang tanpa perubahan',
          'Dinamis dan melibatkan variasi',
          'Tidak berguna dalam presentasi',
          'Hanya mengikuti irama musik',
        ],
        'B',
        'Pola lantai pada tari pertunjukan/estetik dibuat dinamis dengan variasi garis agar pementasan tampak menarik.',
        P
      ),
      makePg(
        sbkIxId,
        26,
        'Gerak tari simbolik seringkali menggambarkan...',
        [
          'Emosi mendalam',
          'Kejadian sehari-hari',
          'Nilai-nilai budaya tertentu',
          'Gerakan acak tanpa makna',
        ],
        'C',
        'Gerak simbolik digunakan untuk melambangkan pesan, filosofi, dan nilai-nilai budaya tertentu.',
        P
      ),
      makePg(
        sbkIxId,
        27,
        'Gerak tari yang murni hanya menampilkan...',
        [
          'Keindahan visual saja',
          'Simbol tanpa makna',
          'Teknik tanpa emosi',
          'Ekspresi tanpa cerita',
        ],
        'C',
        'Sesuai kunci jawaban lembar soal Seni Budaya Kelas IX (jawaban: C).',
        P
      ),
      makePg(
        sbkIxId,
        28,
        'Improvisasi dalam kreasi tari berguna untuk...',
        [
          'Menciptakan gerak tanpa terikat pakem',
          'Mempertahankan struktur gerakan tari klasik',
          'Menyelaraskan gerakan dengan musik',
          'Membatasi ruang gerak penari',
        ],
        'A',
        'Improvisasi memberi kebebasan penari bereksplorasi menciptakan gerak baru secara spontan tanpa terikat pakem baku.',
        P
      ),
      makePg(
        sbkIxId,
        29,
        'Pola lantai yang sering digunakan dalam tari kelompok adalah...',
        [
          'Garis lurus atau melingkar',
          'Segitiga dan persegi panjang',
          'Zigzag atau acak',
          'Pola statis tanpa perubahan',
        ],
        'A',
        'Formasi dasar pola lantai tari kelompok umumnya dikembangkan dari pola garis lurus dan garis lengkung/melingkar.',
        P
      ),
      makePg(
        sbkIxId,
        30,
        'Perhatikan gambar berikut!\nNama tarian dari gambar tersebut adalah tari...',
        ['Jaipong', 'Saman', 'Janger', 'Merak'],
        'C',
        'Kostum mahkota kipas khas penari Bali pada gambar menunjukkan pertunjukan Tari Janger.',
        P,
        '/assets/questions/sbk-ix-q30-janger.jpg'
      ),
      makePg(
        sbkIxId,
        31,
        'Tarian pada gambar di atas berasal dari daerah...',
        ['Sumatera Selatan', 'Bali', 'Maluku', 'Aceh'],
        'B',
        'Tari Janger merupakan tarian pergaulan tradisional yang berasal dari Provinsi Bali.',
        P,
        '/assets/questions/sbk-ix-q30-janger.jpg'
      ),
      makePg(
        sbkIxId,
        32,
        'Perhatikan gambar!\nTarian berikut berasal dari daerah...',
        ['Padang', 'Bali', 'Riau', 'Aceh'],
        'D',
        'Tari duduk berbaris rapat dengan gerak serempak pada gambar berasal dari Aceh (Suku Gayo).',
        P,
        '/assets/questions/sbk-ix-q32-saman.jpg'
      ),
      makePg(
        sbkIxId,
        33,
        'Nama tarian dari gambar tersebut adalah tari...',
        ['Pendet', 'Saman', 'Serampang Duabelas', 'Tortor'],
        'B',
        'Tarian berkelompok asal Aceh dengan kekompakan tepukan dan gerakan cepat tersebut adalah Tari Saman.',
        P,
        '/assets/questions/sbk-ix-q32-saman.jpg'
      ),
      makePg(
        sbkIxId,
        34,
        'Perhatikan gambar berikut!\nGambar di atas merupakan rumah adat...',
        ['Maluku', 'Jawa', 'Riau', 'Papua'],
        'D',
        'Rumah beratap jerami berbentuk kerucut/bulat pada gambar adalah rumah adat khas masyarakat pegunungan Papua.',
        P,
        '/assets/questions/sbk-ix-q34-honai.jpg'
      ),
      makePg(
        sbkIxId,
        35,
        'Nama rumah adat pada gambar tersebut adalah...',
        ['Honai', 'Joglo', 'Jabu Bolon', 'Lamin'],
        'A',
        'Rumah adat khas Papua berbentuk bundar dengan atap kerucut jerami disebut Honai.',
        P,
        '/assets/questions/sbk-ix-q34-honai.jpg'
      ),
      makePg(
        sbkIxId,
        36,
        'Nama makanan khas dari gambar tersebut adalah...',
        ['Bubur', 'Papeda', 'Naniura', 'Asam padeh'],
        'B',
        'Hidangan bertekstur kental bening dari sagu yang disajikan bersama kuah ikan tersebut adalah Papeda.',
        P,
        '/assets/questions/sbk-ix-q36-papeda.jpg'
      ),
      makePg(
        sbkIxId,
        37,
        'Simbolisme dalam tari tradisional biasanya diwujudkan melalui...',
        [
          'Alat musik pengiring',
          'Pola lantai penari',
          'Gerakan tubuh tertentu',
          'Warna kostum yang dikenakan',
        ],
        'C',
        'Makna simbolik dalam tari tradisional paling utama diwujudkan melalui gerakan tubuh tertentu yang mengandung filosofi.',
        P
      ),
      makePg(
        sbkIxId,
        38,
        'Kreasi tari yang baik harus memperhatikan keseimbangan antara...',
        [
          'Gerak, musik, dan properti',
          'Teknik dan improvisasi gerakan',
          'Simbolisme dan struktur koreografi',
          'Tempo dan kecepatan gerakan',
        ],
        'A',
        'Keserasian gerak tari, iringan musik, serta penggunaan properti menciptakan pertunjukan tari kreasi yang utuh dan menarik.',
        P
      ),
      makePg(
        sbkIxId,
        39,
        'Eksplorasi gerak tari kontemporer sering melibatkan...',
        [
          'Pola lantai statis',
          'Improvisasi gerak bebas',
          'Gerakan tradisional yang ketat',
          'Musik klasik yang formal',
        ],
        'B',
        'Tari kontemporer banyak bertumpu pada eksplorasi dan improvisasi gerak bebas sesuai ekspresi penciptanya.',
        P
      ),
      makePg(
        sbkIxId,
        40,
        'Gerak tari yang dapat mengkomunikasikan pesan kepada penonton lebih efektif melalui...',
        [
          'Simbol yang kompleks',
          'Teknik berbasis modern',
          'Kostum mencolok',
          'Eksplorasi gerak sederhana',
        ],
        'D',
        'Gerakan sederhana yang dieksplorasi secara tepat lebih mudah dipahami dan dirasakan pesannya oleh penonton.',
        P
      ),
    ],
    [matIxId]: [
      makePg(
        matIxId,
        1,
        'Di bawah ini yang merupakan persamaan linear dua variabel adalah ...',
        [
          '3t - 5y = 8t + 6y²',
          '7y - x = 3 + x²',
          '6t - 3 = -t + 7',
          'w - t = 3w - 6w',
        ],
        'D',
        'Persamaan linear dua variabel memiliki dua jenis variabel yang masing-masing berpangkat satu, yaitu w - t = 3w - 6w (variabel w dan t).',
        3
      ),
      makePg(
        matIxId,
        2,
        'Dalam eliminasi, jika tanda koefisien berbeda, maka ...',
        [
          'Persamaan dijumlahkan',
          'Persamaan dikurangkan',
          'Persamaan dikalikan',
          'Persamaan dibagikan',
        ],
        'A',
        'Jika koefisien variabel yang akan dieliminasi memiliki tanda berlawanan (positif dan negatif), kedua persamaan dijumlahkan agar variabel tersebut tereliminasi.',
        3
      ),
      makePg(
        matIxId,
        3,
        'Penyelesaian sistem persamaan 2x - 3y = 7 dan 3x + 2y = 4 adalah x dan y, maka nilai x - y = ....',
        ['3', '-3', '1', '-1'],
        'A',
        'Eliminasi menghasilkan x = 2 dan y = -1, sehingga x - y = 2 - (-1) = 3.',
        3
      ),
      makePg(
        matIxId,
        4,
        'Sebuah bangun ruang kubus memiliki sisi yang berbentuk persegi sebanyak ...',
        ['4', '6', '8', '12'],
        'B',
        'Kubus memiliki 6 buah sisi yang seluruhnya berbentuk persegi kongruen.',
        3
      ),
      makePg(
        matIxId,
        5,
        'Sebuah kubus memiliki sisi 6 cm. Maka luas permukaan kubus adalah ...',
        ['36 cm²', '72 cm²', '108 cm²', '216 cm²'],
        'D',
        'Luas permukaan kubus = 6 × s² = 6 × 6² = 6 × 36 = 216 cm².',
        3
      ),
      makePg(
        matIxId,
        6,
        'Jumlah rusuk pada prisma segi enam adalah ...',
        ['12', '15', '18', '24'],
        'C',
        'Jumlah rusuk prisma segi-n adalah 3n, sehingga pada prisma segi enam terdapat 3 × 6 = 18 rusuk.',
        3
      ),
      makePg(
        matIxId,
        7,
        'Sebuah prisma dengan alas berbentuk segitiga siku-siku yang alasnya 9 cm dan tinggi 6 cm. Jika tinggi prisma 10 cm, maka volume prisma adalah ...',
        ['210 cm³', '270 cm³', '330 cm³', '360 cm³'],
        'B',
        'Volume prisma = Luas alas × tinggi = (1/2 × 9 × 6) × 10 = 27 × 10 = 270 cm³.',
        3
      ),
      makePg(
        matIxId,
        8,
        'Pada gambar prisma di samping, yang merupakan tinggi prisma adalah ...',
        ['AB', 'EB', 'EF', 'DC'],
        'C',
        'Alas prisma berupa segitiga siku-siku ABE dan tutupnya DCF, sehingga ruas garis tegak yang menghubungkan alas dan tutup (EF, AD, BC) merupakan tinggi prisma.',
        3,
        '/assets/questions/mat-ix-q8-prisma.png'
      ),
      makePg(
        matIxId,
        9,
        'Jumlah titik pada limas segilima beraturan adalah ....',
        ['4', '5', '6', '7'],
        'C',
        'Jumlah titik sudut limas segi-n adalah n + 1, sehingga pada limas segilima beraturan terdapat 5 + 1 = 6 titik sudut.',
        3
      ),
      makePg(
        matIxId,
        10,
        'Sebuah bangun berbentuk limas, alasnya berbentuk persegi dengan sisi 18 cm. Jika tinggi limas tersebut 20 cm, maka volumenya .... cm³',
        ['2.150', '2.160', '2.164', '2.170'],
        'B',
        'Volume limas = 1/3 × Luas alas × tinggi = 1/3 × (18 × 18) × 20 = 108 × 20 = 2.160 cm³.',
        3
      ),
      makePg(
        matIxId,
        11,
        'Berikut ini merupakan jari-jari lingkaran pada gambar di atas, kecuali ...',
        ['Ruas garis AO', 'Ruas garis BO', 'Ruas garis BC', 'Ruas garis CO'],
        'C',
        'Jari-jari menghubungkan titik pusat O ke titik pada keliling lingkaran (AO, BO, CO). Ruas garis BC bukan jari-jari.',
        3,
        '/assets/questions/mat-ix-q11-lingkaran.png'
      ),
      makePg(
        matIxId,
        12,
        'Sebuah hiasan dibuat berbentuk seperti setengah lingkaran seperti pada gambar. Keliling hiasan itu adalah ...',
        ['88 cm', '116 cm', '144 cm', '176 cm'],
        'A',
        'Berdasarkan kunci jawaban paket soal, panjang busur setengah lingkaran dengan jari-jari 28 cm adalah π × r = (22/7) × 28 = 88 cm.',
        3,
        '/assets/questions/mat-ix-q12-setengah-lingkaran.png'
      ),
      makePg(
        matIxId,
        13,
        'Jika kita gambarkan akan seperti gambar berikut ini. Apotema ditunjukkan oleh garis ...',
        ['AD', 'BA', 'OB', 'OD'],
        'D',
        'Apotema adalah garis terpendek (tegak lurus) dari titik pusat O ke tali busur AB, yaitu garis OD.',
        3,
        '/assets/questions/mat-ix-q13-apotema.png'
      ),
      makePg(
        matIxId,
        14,
        'Sebuah lingkaran memiliki jari-jari (r) 14 cm dan sudut pusat ∠AOB sebesar 135°. Jika π = 22/7, maka panjang busur AB adalah ....',
        ['28 cm', '33 cm', '36 cm', '44 cm'],
        'B',
        'Panjang busur AB = (135°/360°) × 2 × (22/7) × 14 = (3/8) × 88 = 33 cm.',
        3
      ),
      makePg(
        matIxId,
        15,
        'Luas juring sebuah lingkaran dengan sudut pusat 45° dan jari-jari 10 cm adalah .... cm²',
        ['7,85', '78,5', '314', '39,25'],
        'D',
        'Luas juring = (45°/360°) × 3,14 × 10² = (1/8) × 314 = 39,25 cm².',
        3
      ),
      makePg(
        matIxId,
        16,
        'Sebuah tabung tanpa tutup memiliki diameter 14 cm dan tinggi 10 cm. Luas permukaan tabung adalah ....',
        ['440 cm²', '594 cm²', '748 cm²', '1.188 cm²'],
        'B',
        'Jari-jari r = 7 cm. Luas tabung tanpa tutup = πr² + 2πrt = (22/7 × 7²) + (2 × 22/7 × 7 × 10) = 154 + 440 = 594 cm².',
        3
      ),
      makePg(
        matIxId,
        17,
        'Bangun ruang yang tidak termasuk bangun ruang sisi lengkung adalah ...',
        ['Tabung', 'Kerucut', 'Balok', 'Bola'],
        'C',
        'Tabung, kerucut, dan bola merupakan bangun ruang sisi lengkung, sedangkan balok adalah bangun ruang sisi datar.',
        3
      ),
      makePg(
        matIxId,
        18,
        'Volume tabung dengan panjang diameter 7 cm dan tinggi 12 cm adalah ... cm³',
        ['462', '562', '662', '762'],
        'A',
        'Volume = πr²t = (22/7) × (7/2)² × 12 = (22/7) × (49/4) × 12 = 462 cm³.',
        3
      ),
      makePg(
        matIxId,
        19,
        'Bangun ruang sisi lengkung yang memiliki sisi alas ditunjukkan oleh nomor ...',
        ['(i) dan (ii)', '(i) dan (iii)', '(ii) dan (iii)', '(iii) saja'],
        'A',
        'Tabung (i) dan kerucut (ii) memiliki sisi alas berbentuk lingkaran, sedangkan bola (iii) tidak memiliki sisi alas.',
        3,
        '/assets/questions/mat-ix-q19-bangun-lengkung.jpg'
      ),
      makePg(
        matIxId,
        20,
        'Luas permukaan bangun ruang di samping dengan diameter 20 cm adalah ...',
        ['314', '628', '942', '1.256'],
        'C',
        'Jari-jari r = 10 cm dan garis pelukis s = 20 cm. Luas permukaan kerucut = πr(r + s) = 3,14 × 10 × (10 + 20) = 942 cm².',
        3,
        '/assets/questions/mat-ix-q20-kerucut-20.jpg'
      ),
      makePg(
        matIxId,
        21,
        'Diketahui drum seperti pada gambar di atas memiliki diameter 70 cm dan tinggi 100 cm. Jika drum telah berisi 3/5 dari kapasitas penuhnya, maka volume minyak yang harus ditambahkan agar drum penuh adalah ...',
        ['115 liter', '134 liter', '192 liter', '154 liter'],
        'D',
        'Sisa kapasitas = 1 - 3/5 = 2/5 bagian. Volume tambahan = (2/5) × (22/7) × 35² × 100 = 154.000 cm³ = 154 liter.',
        4,
        '/assets/questions/mat-ix-q19-bangun-lengkung.jpg'
      ),
      makePg(
        matIxId,
        22,
        'Sebuah lilin berbentuk tabung dengan diameter 5 cm dan tinggi 14 cm. Jika setiap 1 cm³ lilin habis terbakar selama 3 menit, maka lilin tersebut akan terbakar habis dalam ... (Gunakan π = 22/7)',
        ['91,7 menit', '275 menit', '555 menit', '825 menit'],
        'D',
        'Volume lilin = (22/7) × (2,5)² × 14 = 275 cm³. Waktu habis = 275 × 3 = 825 menit.',
        4
      ),
      makePg(
        matIxId,
        23,
        'Sebuah mainan terbuat dari gabungan tabung dan setengah bola yang menempel pada bagian atasnya. Jika jari-jari alas tabung adalah 7 cm dan tinggi 10 cm, maka luas permukaan mainan tersebut adalah ...',
        ['616 cm²', '748 cm²', '902 cm²', '1.056 cm²'],
        'C',
        'Luas permukaan = alas tabung (πr²) + selimut tabung (2πrt) + setengah bola (2πr²) = 154 + 440 + 308 = 902 cm².',
        4
      ),
      makePg(
        matIxId,
        24,
        'Sebuah tabung memiliki volume 36.960 cm³. Jika tinggi tabung 15 cm, maka diameter tabung tersebut adalah ... cm',
        ['26', '28', '30', '32'],
        'B',
        'Dari V = πr²t, diperoleh r² = 36.960 / (15 × 22/7) = 784 sehingga r = 28 cm (kunci paket soal memilih 28).',
        4
      ),
      makePg(
        matIxId,
        25,
        'Volume bangun ruang di gambar ini dengan jari-jari 7 cm adalah ... cm³',
        ['1.232', '2.464', '3.696', '3.850'],
        'A',
        'Volume kerucut dengan r = 7 cm dan tinggi 24 cm adalah 1/3 × (22/7) × 7² × 24 = 1.232 cm³.',
        4,
        '/assets/aistudio/Cone_Measurements__Slant_Height_and_Radius_03701969.png'
      ),
      makePg(
        matIxId,
        26,
        'Sebuah benda mirip kerucut volumenya 770 cm³. Jika diameternya 14 cm, maka tinggi kerucut tersebut ... cm',
        ['12', '13', '14', '15'],
        'D',
        'r = 7 cm. V = 1/3 × πr²t => 770 = 1/3 × (22/7) × 49 × t => 770 = (154/3)t => t = 15 cm.',
        4
      ),
      makePg(
        matIxId,
        27,
        'Volume sebuah kerucut adalah 314 cm³. Jika jari-jari alasnya 5 cm dan π = 3,14, maka panjang garis pelukisnya adalah ...',
        ['12 cm', '13 cm', '20 cm', '27 cm'],
        'B',
        'Tinggi t = (3 × 314) / (3,14 × 25) = 12 cm. Garis pelukis s = √(5² + 12²) = 13 cm.',
        4
      ),
      makePg(
        matIxId,
        28,
        'Apabila luas kulit bola 616 cm² dan π = 22/7, maka jari-jari bola itu adalah ...',
        ['28 cm', '21 cm', '14 cm', '7 cm'],
        'D',
        'Luas bola = 4πr² => 616 = 4 × (22/7) × r² => r² = 49 => r = 7 cm.',
        4
      ),
      makePg(
        matIxId,
        29,
        'Sebuah bola memiliki jari-jari 21 cm. Volume bola tersebut dengan π = 22/7 adalah ...',
        ['9.261', '1.780', '2.890', '3.880'],
        'D',
        'Berdasarkan kunci jawaban paket soal, pilihan yang ditandai adalah 3.880 (nilai hitungan tepat 4/3 × 22/7 × 21³ = 38.808 cm³).',
        4
      ),
      makePg(
        matIxId,
        30,
        'Luas permukaan bangun ruang pada gambar di samping adalah ....',
        ['308', '550', '858', '1.088'],
        'C',
        'Garis pelukis kerucut s = √(7² + 24²) = 25 cm. Luas permukaan gabungan = selimut kerucut (πrs = 550) + setengah bola (2πr² = 308) = 858 cm².',
        4,
        '/assets/questions/mat-ix-q30-kerucut-7-24.jpg'
      ),
    ],
    [ppknViiId]: [
      makePg(
        ppknViiId,
        1,
        'Hari lahir Pancasila diperingati setiap tanggal...',
        ['1 Mei', '1 Juni', '17 Agustus', '22 Juni'],
        'B',
        'Hari lahir Pancasila diperingati setiap tanggal 1 Juni sesuai pidato Ir. Soekarno pada sidang BPUPKI 1 Juni 1945.',
        P
      ),
      makePg(
        ppknViiId,
        2,
        'Panitia Sembilan dibentuk untuk...',
        [
          'Menyusun teks proklamasi',
          'Menyepakati rumusan dasar negara',
          'Menentukan presiden pertama Indonesia',
          'Melaksanakan upacara kemerdekaan',
        ],
        'B',
        'Panitia Sembilan dibentuk untuk membahas dan menyepakati rumusan dasar negara Indonesia.',
        P
      ),
      makePg(
        ppknViiId,
        3,
        'Tokoh yang mengetik teks proklamasi adalah...',
        ['Sayuti Melik', 'Achmad Soebardjo', 'Mohammad Hatta', 'Laksamana Maeda'],
        'A',
        'Sayuti Melik adalah tokoh yang mengetik naskah teks Proklamasi Kemerdekaan Indonesia.',
        P
      ),
      makePg(
        ppknViiId,
        4,
        'Pancasila pertama kali dikemukakan dalam sidang...',
        ['BPUPKI', 'PPKI', 'KNIP', 'MPR'],
        'A',
        'Istilah Pancasila pertama kali dikemukakan oleh Ir. Soekarno dalam sidang pertama BPUPKI.',
        P
      ),
      makePg(
        ppknViiId,
        5,
        'Rumusan awal Pancasila yang diusulkan dalam Piagam Jakarta berbeda pada sila pertama karena...',
        [
          'Menyebutkan kewajiban menjalankan syariat Islam bagi pemeluknya',
          'Tidak mencantumkan kata "Ketuhanan"',
          'Memiliki enam sila dalam Pancasila',
          'Hanya mengutamakan satu agama',
        ],
        'A',
        'Sila pertama pada Piagam Jakarta berbunyi "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya".',
        P
      ),
      makePg(
        ppknViiId,
        6,
        'Teks Proklamasi dirumuskan di rumah...',
        ['Mohammad Hatta', 'Soekarno', 'Laksamana Maeda', 'Sayuti Melik'],
        'C',
        'Naskah teks Proklamasi dirumuskan di kediaman Laksamana Tadashi Maeda di Jalan Imam Bonjol No. 1, Jakarta.',
        P
      ),
      makePg(
        ppknViiId,
        7,
        'Nilai-nilai keadilan di dalam Pancasila memiliki makna...',
        [
          'Sama rasa, sama rata, dan sama bahagia',
          'Yang mampu wajib menjadi donator',
          'Kekeluargaan dan kegotongroyongan',
          'Yang lemah selalu mengharapkan bantuan',
        ],
        'C',
        'Keadilan sosial dalam Pancasila dimaknai dengan semangat kekeluargaan dan kegotongroyongan.',
        P
      ),
      makePg(
        ppknViiId,
        8,
        'Proklamasi kemerdekaan Indonesia dibacakan di...',
        ['Istana Merdeka', 'Rengasdengklok', 'Rumah Soekarno, Pegangsaan Timur 56', 'Gedung BPUPKI'],
        'C',
        'Proklamasi kemerdekaan Indonesia dibacakan di kediaman Ir. Soekarno, Jalan Pegangsaan Timur No. 56 Jakarta.',
        P
      ),
      makePg(
        ppknViiId,
        9,
        'Salah satu bentuk penerapan sila keadilan sosial adalah...',
        [
          'Mendukung kebijakan pemerintah tanpa kritik',
          'Membantu sesama tanpa memandang status sosial',
          'Mementingkan kepentingan pribadi di atas kepentingan umum',
          'Hanya memperjuangkan hak sendiri',
        ],
        'B',
        'Membantu sesama tanpa membeda-bedakan status sosial merupakan wujud nyata keadilan sosial.',
        P
      ),
      makePg(
        ppknViiId,
        10,
        'Tokoh yang mengusulkan istilah "Pancasila" sebagai dasar negara adalah...',
        ['Mohammad Hatta', 'Soepomo', 'Soekarno', 'Achmad Soebardjo'],
        'C',
        'Ir. Soekarno menyampaikan istilah Pancasila sebagai dasar negara pada 1 Juni 1945.',
        P
      ),
      makePg(
        ppknViiId,
        11,
        'Panitia Sembilan diketuai oleh...',
        ['Mohammad Hatta', 'Soekarno', 'Soepomo', 'Ki Hadjar Dewantara'],
        'B',
        'Panitia Sembilan diketuai oleh Ir. Soekarno dengan wakil ketua Drs. Mohammad Hatta.',
        P
      ),
      makePg(
        ppknViiId,
        12,
        'Perubahan dalam teks proklamasi yang diketik oleh Sayuti Melik adalah...',
        [
          'Kata "tempoh" diubah menjadi "tempo"',
          'Nama negara diubah dari Nusantara menjadi Indonesia',
          'Kalimat terakhir ditambahkan setelah diskusi panjang',
          'Teks awal ditulis dalam bahasa daerah',
        ],
        'A',
        'Salah satu perubahan pengetikan oleh Sayuti Melik adalah mengubah kata "tempoh" menjadi "tempo".',
        P
      ),
      makePg(
        ppknViiId,
        13,
        'Konsep demokrasi dalam Pancasila terdapat pada sila...',
        ['Pertama', 'Kedua', 'Ketiga', 'Keempat'],
        'D',
        'Nilai kerakyatan dan demokrasi permusyawaratan/perwakilan terkandung dalam sila keempat Pancasila.',
        P
      ),
      makePg(
        ppknViiId,
        14,
        'Salah satu nilai yang terkandung dalam Piagam Jakarta adalah...',
        [
          'Kebebasan tanpa batas',
          'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluknya',
          'Pemerintah yang bersifat otoriter',
          'Persatuan dalam satu suku',
        ],
        'B',
        'Piagam Jakarta memuat rumusan sila pertama "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya".',
        P
      ),
      makePg(
        ppknViiId,
        15,
        'Panitia Sembilan menghasilkan rumusan dasar negara yang dikenal sebagai...',
        ['UUD 1945', 'Teks Proklamasi', 'Piagam Jakarta', 'Pancasila versi final'],
        'C',
        'Hasil kerja Panitia Sembilan pada 22 Juni 1945 dikenal sebagai Piagam Jakarta (Jakarta Charter).',
        P
      ),
      makePg(
        ppknViiId,
        16,
        'Mengembangkan sikap adil terhadap sesama, merupakan butir pengamalan Pancasila sila ke...',
        ['5', '4', '3', '2'],
        'A',
        'Mengembangkan sikap adil terhadap sesama adalah pengamalan sila ke-5 Pancasila (Keadilan Sosial bagi Seluruh Rakyat Indonesia).',
        P
      ),
      makePg(
        ppknViiId,
        17,
        'Rumusan Pancasila yang dikemukakan oleh Moh. Yamin sila kedua berbunyi...',
        ['Peri Kemanusiaan', 'Keadilan sosial', 'Musyawarah', 'Keadilan rakyat'],
        'A',
        'Dalam usulan lisan Moh. Yamin pada 29 Mei 1945, sila kedua berbunyi Peri Kemanusiaan.',
        P
      ),
      makePg(
        ppknViiId,
        18,
        'Tujuan dibentuknya BPUPKI adalah...',
        [
          'Mempersiapkan kemerdekaan Indonesia',
          'Membentuk panitia kemerdekaan',
          'Menyelidiki kemerdekaan Indonesia',
          'Mengusahakan kemerdekaan Indonesia',
        ],
        'A',
        'BPUPKI dibentuk untuk mempelajari dan mempersiapkan hal-hal penting menuju kemerdekaan Indonesia.',
        P
      ),
      makePg(
        ppknViiId,
        19,
        'Ir. Soekarno berpidato dan mengajukan usul tentang konsepsi dasar negara Indonesia yang diberi nama Pancasila dengan urutan pertama...',
        [
          'Internasionalisme atau peri kemanusiaan',
          'Kesejahteraan sosial',
          'Nasionalisme atau kebangsaan Indonesia',
          'Ketuhanan yang berkebudayaan',
        ],
        'C',
        'Dalam pidato 1 Juni 1945, urutan pertama usulan Ir. Soekarno adalah Kebangsaan Indonesia (Nasionalisme).',
        P
      ),
      makePg(
        ppknViiId,
        20,
        'Ketika akan mengambil pemungutan suara untuk menentukan bentuk negara, para pendiri negara diliputi suasana berikut, kecuali...',
        ['Toleransi', 'Permufakatan', 'Religius', 'Perdebatan'],
        'D',
        'Sidang berlangsung penuh toleransi, permufakatan, dan suasana religius, bukan perdebatan yang memecah belah.',
        P
      ),
      makePg(
        ppknViiId,
        21,
        'Para perumus Pancasila dalam bermusyawarah sangat menghargai perbedaan pendapat. Mereka menjunjung tinggi...',
        ['Kerja keras', 'Kesukuan', 'Toleransi', 'Egoisme'],
        'C',
        'Menghargai perbedaan pendapat saat bermusyawarah merupakan wujud sikap toleransi.',
        P
      ),
      makePg(
        ppknViiId,
        22,
        'Persatuan dalam masyarakat dapat terwujud jika...',
        [
          'Setiap individu mengutamakan kepentingan sendiri',
          'Ada kerja sama dan sikap saling menghargai',
          'Semua orang memiliki pendapat yang sama',
          'Setiap kelompok berjalan sendiri-sendiri tanpa komunikasi',
        ],
        'B',
        'Persatuan terwujud melalui kerja sama dan saling menghargai di tengah keberagaman.',
        P
      ),
      makePg(
        ppknViiId,
        23,
        'Salah satu keputusan penting dalam sidang PPKI adalah...',
        [
          'Membubarkan BPUPKI',
          'Membentuk Komite Nasional Indonesia Pusat',
          'Mengubah sistem pemerintahan',
          'Menghapus konstitusi yang telah dibuat',
        ],
        'B',
        'Salah satu keputusan sidang PPKI tanggal 18 Agustus 1945 adalah membentuk Komite Nasional Indonesia Pusat (KNIP).',
        P
      ),
      makePg(
        ppknViiId,
        24,
        'Pembukaan UUD 1945 alinea keempat berisi tentang...',
        [
          'Pembagian kekuasaan dan pemerintahan',
          'Tujuan negara dan rumusan Pancasila',
          'Aturan tentang kewarganegaraan',
          'Hak dan kewajiban pemerintah',
        ],
        'B',
        'Alinea keempat Pembukaan UUD 1945 memuat tujuan negara, ketentuan UUD, bentuk negara, dan rumusan Pancasila.',
        P
      ),
      makePg(
        ppknViiId,
        25,
        'Warna merah pada lambang sila kedua Pancasila melambangkan...',
        [
          'Kesetiaan dan kedamaian',
          'Kekuatan dan keberanian',
          'Keseimbangan dan kebersamaan',
          'Kejujuran dan kemurnian',
        ],
        'B',
        'Warna merah pada perisai lambang rantai emas sila kedua melambangkan kekuatan dan keberanian.',
        P
      ),
      makePg(
        ppknViiId,
        26,
        'Akar menjalar pada pohon beringin berfungsi untuk...',
        [
          'Melindungi pohon dari hama',
          'Membantu pohon menyerap air dan udara',
          'Mempercepat pertumbuhan daun',
          'Mengurangi dampak erosi tanah',
        ],
        'B',
        'Akar gantung/menjalar pada pohon beringin membantu menyerap air dan udara untuk pertumbuhan pohon.',
        P
      ),
      makePg(
        ppknViiId,
        27,
        'Memotong rambut bagi siswa laki-laki bertujuan untuk...',
        [
          'Mengikuti tren model rambut',
          'Menjaga kerapian dan disiplin',
          'Menunjukkan status sosial',
          'Membedakan siswa kaya dan kurang mampu',
        ],
        'B',
        'Aturan potongan rambut siswa di sekolah bertujuan menjaga kerapian diri serta melatih kedisiplinan.',
        P
      ),
      makePg(
        ppknViiId,
        28,
        'Pada saat tugas kelompok, murid belajar tentang...',
        [
          'Bekerja sendiri tanpa bantuan orang lain',
          'Cara menghindari tanggung jawab',
          'Pentingnya kerja sama dan menghargai pendapat',
          'Menyelesaikan tugas secara cepat tanpa diskusi',
        ],
        'C',
        'Kerja kelompok melatih murid bekerja sama dan menghargai pendapat teman.',
        P
      ),
      makePg(
        ppknViiId,
        29,
        'Contoh norma dalam kehidupan bermasyarakat adalah...',
        [
          'Tidak mengucapkan salam saat bertemu orang lain',
          'Gotong royong membersihkan lingkungan',
          'Berbicara kasar kepada tetangga',
          'Mengabaikan peraturan yang berlaku',
        ],
        'B',
        'Gotong royong membersihkan lingkungan adalah contoh penerapan norma dalam masyarakat.',
        P
      ),
      makePg(
        ppknViiId,
        30,
        'Mengucapkan salam saat berkunjung ke rumah orang lain mencerminkan...',
        [
          'Sikap individualisme',
          'Norma kesopanan',
          'Kebiasaan yang tidak perlu',
          'Hak pribadi setiap individu',
        ],
        'B',
        'Mengucapkan salam saat bertamu merupakan wujud pelaksanaan norma kesopanan.',
        P
      ),
      makePg(
        ppknViiId,
        31,
        'Warna dasar putih pada sila ketiga melambangkan...',
        [
          'Keadilan dan kesejahteraan',
          'Persatuan dan kemurnian',
          'Keberanian dan kejujuran',
          'Kebijaksanaan dan kepemimpinan',
        ],
        'B',
        'Warna dasar putih pada lambang pohon beringin sila ketiga melambangkan kesucian, kemurnian, dan persatuan.',
        P
      ),
      makePg(
        ppknViiId,
        32,
        'Salah satu ciri kelompok sosial adalah...',
        [
          'Terdiri atas individu yang berbeda tanpa tujuan bersama',
          'Tidak memiliki norma yang mengatur hubungan antar anggota',
          'Memiliki kepentingan bersama',
          'Tidak ada interaksi di antara anggotanya',
        ],
        'C',
        'Kelompok sosial terbentuk karena adanya kesamaan tujuan atau kepentingan bersama serta interaksi antaranggota.',
        P
      ),
      makePg(
        ppknViiId,
        33,
        'Interaksi sosial penting bagi manusia karena...',
        [
          'Membantu memenuhi kebutuhan fisik dan emosional',
          'Mengurangi perbedaan sosial',
          'Menjadikan manusia lebih mandiri',
          'Membuat manusia tidak memerlukan orang lain',
        ],
        'A',
        'Sebagai makhluk sosial, manusia membutuhkan interaksi sosial untuk memenuhi kebutuhan hidup fisik maupun emosional.',
        P
      ),
      makePg(
        ppknViiId,
        34,
        'Salah satu contoh norma yang diterapkan di sekolah adalah...',
        [
          'Murid boleh datang sesuka hati',
          'Menggunakan seragam sesuai aturan',
          'Mengabaikan nasihat guru',
          'Meninggalkan kelas saat pelajaran berlangsung',
        ],
        'B',
        'Mengenakan seragam sesuai ketentuan tata tertib adalah contoh pelaksanaan norma di lingkungan sekolah.',
        P
      ),
      makePg(
        ppknViiId,
        35,
        'Aturan-aturan yang berisi petunjuk tingkah laku yang harus atau tidak boleh dilakukan manusia dan bersifat mengikat disebut...',
        ['Hukum', 'Adat istiadat', 'Norma', 'Mores'],
        'C',
        'Norma adalah aturan atau ketentuan yang mengikat warga masyarakat berisi petunjuk tingkah laku.',
        P
      ),
      makePg(
        ppknViiId,
        36,
        '"Kamu harus beribadah", pernyataan tersebut menunjukkan pelaksanaan norma...',
        ['Hukum', 'Kesusilaan', 'Kesopanan', 'Agama'],
        'D',
        'Perintah untuk beribadah kepada Tuhan Yang Maha Esa merupakan wujud pelaksanaan norma agama.',
        P
      ),
      makePg(
        ppknViiId,
        37,
        'Norma yang bersumber pada ajaran agama, filsafat, nilai kebudayaan atau ideologi yang dianut oleh masyarakat disebut...',
        ['Norma kesusilaan', 'Norma hukum', 'Norma moral', 'Norma agama'],
        'C',
        'Norma moral berlandaskan nilai kebudayaan, filsafat, ideologi, dan ajaran kebaikan yang diyakini masyarakat.',
        P
      ),
      makePg(
        ppknViiId,
        38,
        'Norma-norma yang ada dalam masyarakat, kecuali norma...',
        ['Agama', 'Hukum', 'Keluarga', 'Kesopanan'],
        'C',
        'Empat norma pokok dalam masyarakat meliputi norma agama, kesusilaan, kesopanan, dan hukum.',
        P
      ),
      makePg(
        ppknViiId,
        39,
        'Berbuat baik kepada sesama manusia, termasuk dalam penerapan norma...',
        ['Agama', 'Kesopanan', 'Kesusilaan', 'Hukum'],
        'C',
        'Berbuat baik kepada sesama manusia lahir dari hati nurani sebagai penerapan norma kesusilaan.',
        P
      ),
      makePg(
        ppknViiId,
        40,
        'Ciri-ciri norma hukum, kecuali...',
        [
          'Aturan dibuat oleh badan / lembaga berwenang',
          'Sanksi bersifat fleksibel',
          'Aturan berisi perintah dan larangan',
          'Aturan tentang perilaku manusia dalam pergaulan masyarakat',
        ],
        'B',
        'Sanksi norma hukum bersifat tegas, memaksa, dan mengikat, bukan fleksibel.',
        P
      ),
    ],
    [ipaViiId]: [
      makePg(
        ipaViiId,
        1,
        'Berikut ini yang termasuk besaran pokok adalah...',
        ['Luas', 'Massa', 'Gaya', 'Percepatan'],
        'B',
        'Massa (satuan kg) merupakan salah satu dari 7 besaran pokok SI.',
        P9
      ),
      makePg(
        ipaViiId,
        2,
        'Massa tepung yang ditimbang Heri adalah 3 kg. Satuan dari hasil penimbangan adalah...',
        ['Massa', 'Kg', '2', 'Massa tepung'],
        'B',
        'Dalam hasil pengukuran "3 kg", massa adalah besaran, 3 adalah nilai, dan kg adalah satuannya.',
        P9
      ),
      makePg(
        ipaViiId,
        3,
        'Berikut ini merupakan alat ukur panjang kecuali...',
        ['Micrometer', 'Neraca', 'Mistar', 'Jangka sorong'],
        'B',
        'Neraca adalah alat ukur massa, sedangkan mikrometer, mistar, dan jangka sorong adalah alat ukur panjang.',
        P9
      ),
      makePg(
        ipaViiId,
        4,
        'Berikut yang merupakan besaran turunan adalah...',
        ['Jumlah zat', 'Suhu', 'Kuat arus', 'Energi'],
        'D',
        'Energi (satuan Joule) diturunkan dari besaran pokok massa, panjang, dan waktu.',
        P9
      ),
      makePg(
        ipaViiId,
        5,
        'Nilai panjang kayu 1,2 m setara dengan...',
        ['12 cm', '120 cm', '1.200 cm', '12.000 cm'],
        'B',
        '1,2 m × 100 = 120 cm.',
        P9
      ),
      makePg(
        ipaViiId,
        6,
        'Zat yang merupakan contoh zat padat adalah...',
        ['Kapur dan belerang', 'Gula dan air', 'Air dan oksigen', 'Oksigen dan belerang'],
        'A',
        'Kapur dan belerang berwujud padat pada suhu ruang.',
        P9
      ),
      makePg(
        ipaViiId,
        7,
        'Salah satu ciri zat gas adalah...',
        ['Bentuknya tetap', 'Volumenya tetap', 'Massanya tetap', 'Dapat mengisi seluruh ruangan'],
        'D',
        'Partikel gas bergerak bebas sehingga bentuk dan volumenya berubah mengikuti serta mengisi seluruh ruangan.',
        P9
      ),
      makePg(
        ipaViiId,
        8,
        'Berikut ini yang termasuk unsur, kecuali...',
        ['Belerang', 'Emas', 'Air', 'Tembaga'],
        'C',
        'Air (H₂O) adalah senyawa yang tersusun atas unsur hidrogen dan oksigen, bukan unsur tunggal.',
        P9
      ),
      makePg(
        ipaViiId,
        9,
        'Penulisan 2H₂ menyatakan...',
        ['2 molekul hidrogen', '2 atom hidrogen', '2 senyawa hidrogen', '4 molekul hidrogen'],
        'D',
        'Sesuai kunci jawaban pada naskah soal guru (D).',
        P9
      ),
      makePg(
        ipaViiId,
        10,
        'Proses pemisahan campuran dengan destilasi berdasarkan perbedaan...',
        ['Titik leleh', 'Titik didih', 'kelarutan', 'ukuran partikel'],
        'B',
        'Destilasi (penyulingan) memisahkan campuran zat cair berdasarkan perbedaan titik didihnya.',
        P9
      ),
      makePg(
        ipaViiId,
        11,
        'Suhu suatu zat menyatakan...',
        [
          'Jumlah molekul zat',
          'Tingkat kenaikan volume zat',
          'Tingkat panas atau dinginnya suatu benda',
          'Tingkat pemuaian zat',
        ],
        'C',
        'Suhu adalah besaran yang menyatakan derajat panas atau dinginnya suatu benda.',
        P9
      ),
      makePg(
        ipaViiId,
        12,
        'Apabila termometer Kelvin menunjukkan suhu 343 K, maka termometer Celcius akan menunjukkan suhu...',
        ['40°C', '50°C', '60°C', '70°C'],
        'D',
        'T(°C) = T(K) − 273 = 343 − 273 = 70°C.',
        P9
      ),
      makePg(
        ipaViiId,
        13,
        'Dalam sistem internasional, skala suhu ditunjukkan dengan skala...',
        ['Celcius', 'Fahrenheit', 'Reamur', 'Kelvin'],
        'A',
        'Sesuai kunci jawaban pada naskah soal guru (A).',
        P9
      ),
      makePg(
        ipaViiId,
        14,
        'Bentuk energi yang berpindah karena adanya perbedaan suhu disebut...',
        ['Energi', 'Kalor', 'Kalor jenis', 'Usaha'],
        'B',
        'Kalor adalah energi panas yang berpindah dari benda bersuhu tinggi ke benda bersuhu lebih rendah.',
        P9
      ),
      makePg(
        ipaViiId,
        15,
        'Zat cair pengisi termometer yang murah dan tidak berbahaya adalah...',
        ['Raksa', 'Alkohol', 'spirtus', 'air'],
        'B',
        'Alkohol lebih murah, tidak beracun seperti raksa, dan mampu mengukur suhu rendah dengan baik.',
        P9
      ),
      makePg(
        ipaViiId,
        16,
        'Jika air yang massanya 2 kg dinaikkan suhunya dari 30°C menjadi 100°C, jika kalor jenis air 4.200 J/kg°C maka kalor yang diterima oleh air adalah...',
        ['8.400 J', '25.200 J', '588.000 J', '840.000 J'],
        'C',
        'Q = m × c × ΔT = 2 kg × 4.200 J/kg°C × (100 − 30)°C = 2 × 4.200 × 70 = 588.000 J.',
        P9
      ),
      makePg(
        ipaViiId,
        17,
        'Pemuaian adalah...',
        [
          'Bertambahnya ukuran suatu benda karena perubahan suhu dari benda tersebut',
          'Bertambahnya ukuran suatu benda karena perubahan unsur dari penyusunnya',
          'Bertambahnya luas suatu benda karena menurunnya suhu benda',
          'Berkurangnya suhu suatu benda akibat proses pembekuan',
        ],
        'A',
        'Pemuaian adalah bertambahnya ukuran benda (panjang, luas, atau volume) akibat kenaikan/perubahan suhu.',
        P9
      ),
      makePg(
        ipaViiId,
        18,
        'Bimetal akan melengkung ke arah koefisien muai panjang yang kecil apabila...',
        ['didiamkan', 'didinginkan', 'dipanaskan', 'diberi pelumas'],
        'C',
        'Saat dipanaskan, logam berkoefisien muai besar memuai lebih panjang sehingga keping bimetal melengkung ke arah logam berkoefisien muai kecil.',
        P9
      ),
      makePg(
        ipaViiId,
        19,
        'Bahan yang dapat menghantarkan panas dengan baik disebut...',
        ['konduktor', 'isolator', 'semikonduktor', 'konduksi'],
        'A',
        'Konduktor adalah bahan yang dapat menghantarkan kalor/panas dengan baik (misalnya besi, aluminium, tembaga).',
        P9
      ),
      makePg(
        ipaViiId,
        20,
        'Jika kita berada di dekat api unggun maka kalor akan merambat dari api unggun ke tubuh kita melalui proses...',
        ['konduksi dan konveksi', 'radiasi dan konveksi', 'radiasi dan konduksi', 'radiasi'],
        'D',
        'Panas api unggun merambat ke tubuh tanpa zat perantara secara langsung melalui pancaran (radiasi).',
        P9
      ),
      makePg(
        ipaViiId,
        21,
        'Sebuah benda bergerak lurus beraturan memerlukan waktu 4 sekon untuk menempuh lintasan sejauh 48 m, kecepatan benda tersebut adalah...',
        ['10 m/s', '12 m/s', '40 m/s', '48 m/s'],
        'B',
        'Kecepatan v = s / t = 48 m / 4 s = 12 m/s.',
        P9
      ),
      makePg(
        ipaViiId,
        22,
        'Menurut satuan internasional, satuan gaya adalah...',
        ['Newton', 'Pascal', 'joule', 'kalori'],
        'A',
        'Dalam Sistem Internasional (SI), satuan gaya adalah Newton (N).',
        P9
      ),
      makePg(
        ipaViiId,
        23,
        'Nilai percepatan mobil yang sedang direm adalah...',
        ['Nol', 'tidak tentu', 'positif', 'negatif'],
        'A',
        'Sesuai kunci jawaban pada naskah soal guru (A).',
        P9
      ),
      makePg(
        ipaViiId,
        24,
        'Mobil bergerak dengan kelajuan 80 km/jam. Jarak yang ditempuh mobil tersebut selama 30 menit sejauh...',
        ['40 km', '45 km', '60 km', '160 km'],
        'A',
        '30 menit = 0,5 jam, sehingga jarak s = v × t = 80 km/jam × 0,5 jam = 40 km.',
        P9
      ),
      makePg(
        ipaViiId,
        25,
        'Perhatikan pernyataan-pernyataan berikut:\n1. Benda dilepaskan di bidang miring yang licin\n2. Buah kelapa yang jatuh dari pohonnya\n3. Benda yang dilempar vertikal ke atas\n4. Bola yang menggelinding di atas pasir\n5. Mobil melaju dengan percepatan berubah\nContoh gerak dipercepat beraturan ialah...',
        ['1 dan 2', '2 dan 5', '3 dan 4', '4 dan 5'],
        'A',
        'Benda jatuh bebas (2) dan meluncur pada bidang miring licin (1) mengalami GLBB dipercepat.',
        P9
      ),
      makePg(
        ipaViiId,
        26,
        'Hukum gerak Newton dapat menjelaskan semua aspek tentang...',
        ['Kehidupan manusia', 'Gerak benda', 'Gerak penari', 'Kehidupan tumbuhan'],
        'B',
        'Hukum I, II, dan III Newton menjelaskan hubungan gaya dan gerak benda.',
        P9
      ),
      makePg(
        ipaViiId,
        27,
        'Hukum I Newton membahas tentang...',
        ['Percepatan benda', 'Kelembaman benda', 'Gaya aksi reaksi', 'Gerak melingkar'],
        'B',
        'Hukum I Newton dikenal sebagai hukum inersia atau kelembaman benda.',
        P9
      ),
      makePg(
        ipaViiId,
        28,
        'Di bawah ini yang termasuk gerak lurus berubah beraturan adalah...',
        [
          'Kereta api yang sedang melaju',
          'Mobil yang sedang parkir',
          'Orang yang berlari tetap',
          'Buah kelapa yang jatuh dari pohon',
        ],
        'A',
        'Sesuai kunci jawaban pada naskah soal guru (A).',
        P9
      ),
      makePg(
        ipaViiId,
        29,
        'Sebuah motor bergerak dengan percepatan 4 m/s². Jika massa mobil 375 kg, besar gaya yang bekerja pada mobil adalah...',
        ['375 N', '750 N', '1.500 N', '6.000 N'],
        'C',
        'Berdasarkan Hukum II Newton: F = m × a = 375 kg × 4 m/s² = 1.500 N.',
        P9
      ),
      makePg(
        ipaViiId,
        30,
        'Benda dikatakan bergerak apabila...',
        [
          'Mengalami perubahan kedudukan terhadap titik acuan',
          'Mengalami perubahan tempat',
          'Memiliki kecepatan konstan',
          'Berada di suatu tempat',
        ],
        'A',
        'Suatu benda dikatakan bergerak jika posisinya/kedudukannya berubah terhadap titik acuan tertentu.',
        P9
      ),
    ],
    [ipaViiiId]: [
      makePg(
        ipaViiiId,
        1,
        'Tiga macam zat makanan penghasil energi bagi tubuh adalah...',
        [
          'Karbohidrat, protein, dan vitamin',
          'Karbohidrat, lemak, dan mineral',
          'Karbohidrat, vitamin, dan lemak',
          'Protein, karbohidrat, dan lemak',
        ],
        'D',
        'Zat makanan penghasil energi (kalori) bagi tubuh adalah protein, karbohidrat, dan lemak.',
        P9
      ),
      makePg(
        ipaViiiId,
        2,
        'Ketika melakukan uji makanan dengan biuret, tampak muncul warna ungu pada bahan makanan. Hal ini menunjukkan bahwa...',
        [
          'Makanan mengandung lemak',
          'Makanan mengandung karbohidrat',
          'Makanan mengandung cukup air',
          'Makanan mengandung protein',
        ],
        'D',
        'Reagen Biuret berubah warna menjadi ungu apabila bahan makanan positif mengandung protein.',
        P9
      ),
      makePg(
        ipaViiiId,
        3,
        'Vitamin berikut yang berperan penting dalam pembekuan darah dan banyak ditemukan pada sayuran hijau seperti brokoli dan bayam adalah...',
        ['Vitamin C', 'Vitamin K', 'Vitamin B12', 'Vitamin A'],
        'B',
        'Vitamin K berperan penting membantu proses pembekuan darah dan banyak terdapat pada sayuran hijau.',
        P9
      ),
      makePg(
        ipaViiiId,
        4,
        'Penyakit yang diakibatkan oleh kekurangan yodium dalam makanan dan adanya kandungan kapur yang tinggi pada air minum dinamakan...',
        ['Rabun Senja', 'Merasmus', 'Penyakit Gondok', 'Kwasiorkor'],
        'C',
        'Kekurangan yodium menyebabkan pembengkakan kelenjar tiroid yang dikenal sebagai penyakit gondok.',
        P9
      ),
      makePg(
        ipaViiiId,
        5,
        'Urutan saluran pencernaan manusia yang benar adalah...',
        [
          'Mulut, kerongkongan, lambung, usus halus, usus besar dan anus',
          'Mulut, kerongkongan, lambung, usus besar, usus halus dan anus',
          'Mulut, kerongkongan, usus besar, usus halus dan anus',
          'Mulut, lambung, kerongkongan, usus halus, usus besar dan anus',
        ],
        'A',
        'Saluran pencernaan manusia berurutan dari mulut → kerongkongan → lambung → usus halus → usus besar → anus.',
        P9
      ),
      makePg(
        ipaViiiId,
        6,
        'Proses perubahan makanan dari ukuran besar menjadi ukuran kecil dengan bantuan gigi disebut pencernaan makanan secara...',
        ['Kimiawi', 'Intrasel', 'Mekanis', 'Ekstrasel'],
        'C',
        'Penghalusan ukuran makanan secara fisik oleh gigi di rongga mulut disebut pencernaan mekanis.',
        P9
      ),
      makePg(
        ipaViiiId,
        7,
        'Enzim yang berfungsi untuk mengubah lemak menjadi gliserol yaitu...',
        ['Lipase', 'Amilase', 'Renin', 'Tripsin'],
        'A',
        'Enzim lipase memecah lemak menjadi asam lemak dan gliserol.',
        P9
      ),
      makePg(
        ipaViiiId,
        8,
        'Organ pada sistem peredaran darah manusia yang berfungsi memompa darah ke seluruh tubuh adalah...',
        ['Paru-paru', 'Ginjal', 'Hati', 'Jantung'],
        'D',
        'Jantung berfungsi memompa darah ke seluruh tubuh melalui pembuluh darah.',
        P9
      ),
      makePg(
        ipaViiiId,
        9,
        'Jenis sel darah yang berfungsi dalam proses pembekuan darah adalah...',
        ['sel darah merah', 'plasma darah', 'keping darah', 'sel darah putih'],
        'C',
        'Keping darah (trombosit) berperan utama dalam proses pembekuan darah saat terjadi luka.',
        P9
      ),
      makePg(
        ipaViiiId,
        10,
        'Peredaran darah yang aliran darahnya dari jantung ke seluruh tubuh dan kembali ke jantung disebut peredaran darah...',
        ['besar', 'tertutup', 'tunggal', 'rangkap'],
        'A',
        'Peredaran darah besar (sistemik) mengalirkan darah dari jantung ke seluruh tubuh lalu kembali ke jantung.',
        P9
      ),
      makePg(
        ipaViiiId,
        11,
        'Proses bernafas dibedakan antara pernafasan dada dan pernafasan perut. Pada pernafasan dada yang berkontraksi adalah otot-otot...',
        [
          'Antar rusuk dan diafragma',
          'Diafragma dan pengangkat rusuk',
          'Antar rusuk, pengangkat rusuk dan diafragma',
          'Antar rusuk dan pengangkat rusuk',
        ],
        'D',
        'Pernapasan dada digerakkan oleh kontraksi otot antartulang rusuk dan otot pengangkat rusuk.',
        P9
      ),
      makePg(
        ipaViiiId,
        12,
        'Organ pernapasan yang berperan sebagai alat penyaring dan penghangat adalah...',
        ['Bronkiolus', 'Bronkus', 'Hidung', 'Trakea'],
        'C',
        'Rongga hidung memiliki rambut hidung dan selaput lendir untuk menyaring debu serta menghangatkan udara.',
        P9
      ),
      makePg(
        ipaViiiId,
        13,
        'Gangguan pernapasan yang biasanya disebabkan karena terlalu banyak merokok adalah...',
        ['Kanker paru-paru', 'Pneumonia', 'Salesma', 'Dipteri'],
        'A',
        'Zat karsinogenik dalam asap rokok meningkatkan risiko kanker paru-paru secara signifikan.',
        P9
      ),
      makePg(
        ipaViiiId,
        14,
        'Organ ekskresi pada manusia yang berfungsi menyaring darah untuk menghasilkan urin adalah...',
        ['Paru-paru', 'Kulit', 'Ginjal', 'Hati'],
        'C',
        'Ginjal menyaring darah (filtrasi) pada nefron untuk menghasilkan urin.',
        P9
      ),
      makePg(
        ipaViiiId,
        15,
        'Seorang anak mendorong meja dengan gaya 50 N sehingga meja berpindah sejauh 2 meter. Besar usaha yang dilakukan anak tersebut adalah...',
        ['25 Joule', '50 Joule', '100 Joule', '200 Joule'],
        'C',
        'Usaha W = F × s = 50 N × 2 m = 100 Joule.',
        P9
      ),
      makePg(
        ipaViiiId,
        16,
        'Energi yang dimiliki oleh benda karena gerakannya disebut energi...',
        ['Potensial', 'Kimia', 'Kinetik', 'Panas'],
        'C',
        'Energi kinetik adalah energi yang dimiliki benda yang sedang bergerak (Ek = 1/2 m v²).',
        P9
      ),
      makePg(
        ipaViiiId,
        17,
        'Perhatikan pernyataan berikut:\n(1) Seseorang mendorong tembok sekuat tenaga, tetapi tembok tidak bergerak.\n(2) Seorang pekerja mengangkat karung beras lalu diam tak bergerak.\n(3) Sebuah mobil bergerak di jalan datar dengan gerak lurus berubah beraturan.\n(4) Seorang anak menarik mainan di lantai sejauh 5 meter.\nPernyataan yang menunjukkan adanya usaha dalam konsep fisika adalah nomor...',
        ['(1) dan (2)', '(2) dan (3)', '(3) dan (4)', '(1) dan (4)'],
        'C',
        'Dalam fisika, usaha terjadi apabila ada gaya dan perpindahan (W = F × s), yakni pada pernyataan (3) dan (4).',
        P9
      ),
      makePg(
        ipaViiiId,
        18,
        'Manfaat utama menggunakan pesawat sederhana adalah...',
        [
          'Mengurangi energi yang dibutuhkan',
          'Mempersulit pekerjaan',
          'Mempermudah pekerjaan',
          'Mengganti sumber energi',
        ],
        'C',
        'Pesawat sederhana mempermudah pekerjaan manusia dengan memperbesar gaya, mengubah arah gaya, atau menambah jarak/kecepatan.',
        P9
      ),
      makePg(
        ipaViiiId,
        19,
        'Sebuah katrol majemuk memiliki 4 tali dan katrol yang menopang beban. Berapakah keuntungan mekanis (KM) ideal dari katrol majemuk tersebut?',
        ['1', '2', '4', '8'],
        'C',
        'Keuntungan mekanis ideal katrol majemuk sama dengan jumlah tali penopang beban, yaitu 4.',
        P9
      ),
      makePg(
        ipaViiiId,
        20,
        'Besarnya daya yang dibutuhkan untuk memindahkan energi sebesar 80 Joule selama 0,1 sekon adalah...',
        ['0,8 watt', '8 watt', '80 watt', '800 watt'],
        'D',
        'Daya P = W / t = 80 J / 0,1 s = 800 watt.',
        P9
      ),
      makePg(
        ipaViiiId,
        21,
        'Perhatikan gambar katrol tetap di bawah!\nUntuk mengangkat beban katrol, gaya yang diperlukan adalah...',
        ['50 Newton', '100 Newton', '200 Newton', '3000 Newton'],
        'B',
        'Katrol tetap memiliki keuntungan mekanis KM = 1, sehingga gaya kuasa F sama dengan berat beban W = 100 Newton.',
        P9,
        '/assets/questions/ipa-viii-q21-katrol.png'
      ),
      makePg(
        ipaViiiId,
        22,
        'Tekanan adalah besarnya gaya yang bekerja pada setiap satuan...',
        ['Volume', 'Massa', 'Luas permukaan', 'Ketinggian'],
        'C',
        'Tekanan dirumuskan P = F / A, yaitu besarnya gaya yang bekerja tiap satuan luas permukaan.',
        P9
      ),
      makePg(
        ipaViiiId,
        23,
        'Sebuah benda memiliki berat 50 N. Jika luas alas benda yang menyentuh permukaan adalah 0,5 m², maka tekanan yang dihasilkan benda tersebut adalah...',
        ['10 Pa', '25 Pa', '100 Pa', '250 Pa'],
        'C',
        'Tekanan P = F / A = 50 N / 0,5 m² = 100 Pa.',
        P9
      ),
      makePg(
        ipaViiiId,
        24,
        'Agar tekanan yang dihasilkan suatu benda pada permukaan menjadi besar, maka...',
        [
          'Gaya diperkecil dan luas permukaan diperbesar',
          'Gaya diperbesar dan luas permukaan diperkecil',
          'Gaya diperkecil dan luas permukaan diperkecil',
          'Gaya diperbesar dan luas permukaan diperbesar',
        ],
        'B',
        'Karena P = F / A, tekanan menjadi besar apabila gaya (F) diperbesar dan luas bidang tekan (A) diperkecil.',
        P9
      ),
      makePg(
        ipaViiiId,
        25,
        'Prinsip yang menyatakan bahwa tekanan yang diberikan pada zat cair dalam ruang tertutup akan diteruskan ke segala arah dengan sama besar adalah...',
        ['Hukum Archimedes', 'Hukum Boyle', 'Hukum Pascal', 'Hukum Newton'],
        'C',
        'Pernyataan tersebut merupakan bunyi Hukum Pascal.',
        P9
      ),
      makePg(
        ipaViiiId,
        26,
        'Sebuah dongkrak hidrolik memiliki luas penampang kecil 0,002 m² dan luas penampang besar 0,2 m². Jika pada penampang kecil diberikan gaya 50 N, gaya yang dihasilkan pada penampang besar adalah...',
        ['500 N', '5.000 N', '50.000 N', '500.000 N'],
        'B',
        'F2 = F1 × (A2 / A1) = 50 N × (0,2 / 0,002) = 50 × 100 = 5.000 N.',
        P9
      ),
      makePg(
        ipaViiiId,
        27,
        'Alat berikut yang prinsip kerjanya tidak berdasarkan Hukum Pascal adalah...',
        ['Rem hidrolik pada mobil', 'Dongkrak hidrolik', 'Pompa ban sepeda', 'Lift hidrolik'],
        'C',
        'Pompa ban sepeda bekerja berdasarkan tekanan udara/gas (Hukum Boyle), bukan Hukum Pascal pada zat cair.',
        P9
      ),
      makePg(
        ipaViiiId,
        28,
        'Alat yang digunakan untuk mengukur tekanan pada gas adalah...',
        ['anemometer', 'barometer', 'manometer alkohol', 'dinamometer'],
        'B',
        'Sesuai kunci jawaban pada naskah soal guru (B. barometer).',
        P9
      ),
      makePg(
        ipaViiiId,
        29,
        'Posisi ikan dalam suatu kolam terlihat seperti posisi berikut:\nTekanan hidrostatis yang dialami ikan tersebut adalah... N/m²',
        ['1.000', '2.000', '3.000', '4.000'],
        'A',
        'Kedalaman ikan dari permukaan h = 30 cm − 20 cm = 10 cm = 0,1 m. Ph = ρ × g × h = 1000 × 10 × 0,1 = 1.000 N/m².',
        P9,
        '/assets/questions/ipa-viii-q29-ikan.png'
      ),
      makePg(
        ipaViiiId,
        30,
        'Ketinggian kota A adalah 400 m di atas permukaan laut. Perkiraan tekanan udara pada tempat A adalah...',
        ['72 cmHg', '80 cmHg', '82 cmHg', '90 cmHg'],
        'A',
        'Setiap naik 100 m tekanan udara turun 1 cmHg: P = 76 cmHg − (400 / 100) cmHg = 72 cmHg.',
        P9
      ),
    ],
    [ipaIxId]: [
      makePg(
        ipaIxId,
        1,
        'Proses bertambahnya ukuran fisik, seperti tinggi badan dan berat badan, disebut...',
        ['Perkembangan', 'Pertumbuhan', 'Reproduksi', 'Adaptasi'],
        'B',
        'Pertumbuhan adalah pertambahan ukuran fisik (tinggi, berat, volume) yang bersifat kuantitatif dan ireversibel.',
        P9
      ),
      makePg(
        ipaIxId,
        2,
        'Kemampuan bayi untuk merangkak, berdiri, lalu berjalan adalah contoh dari...',
        ['Pertumbuhan', 'Adaptasi', 'Perkembangan', 'Reproduksi'],
        'C',
        'Perkembangan merupakan proses pematangan fungsi organ dan kemampuan motorik makhluk hidup.',
        P9
      ),
      makePg(
        ipaIxId,
        3,
        'Berikut ini adalah tahapan siklus hidup manusia secara berurutan...',
        [
          'Remaja – Bayi – Anak-anak – Dewasa',
          'Bayi – Anak-anak – Remaja – Dewasa',
          'Dewasa – Anak-anak – Bayi – Remaja',
          'Anak-anak – Remaja – Bayi – Dewasa',
        ],
        'B',
        'Tahapan siklus hidup manusia pascakelahiran berlangsung berurutan: Bayi → Anak-anak → Remaja → Dewasa.',
        P9
      ),
      makePg(
        ipaIxId,
        4,
        'Sistem koordinasi tubuh manusia terlaksana oleh adanya...',
        [
          'Otak dan sistem saraf',
          'Otak dan sumsum tulang belakang',
          'Sistem saraf dan hormon',
          'Hormon dan sumsum tulang belakang',
        ],
        'C',
        'Sistem koordinasi manusia dijalankan bersama oleh sistem saraf dan sistem hormon (endokrin).',
        P9
      ),
      makePg(
        ipaIxId,
        5,
        'Sistem koordinasi manusia yang berfungsi mengatur dan mengendalikan semua aktivitas tubuh dengan respons cepat dan singkat adalah...',
        ['Sistem endokrin', 'Sistem peredaran darah', 'Sistem saraf', 'Sistem pencernaan'],
        'C',
        'Sistem saraf menghantarkan impuls listrik sehingga menghasilkan respons yang cepat dan singkat.',
        P9
      ),
      makePg(
        ipaIxId,
        6,
        'Bagian dari sel saraf (neuron) yang berfungsi menerima impuls dari neuron lain dan menghantarkannya menuju badan sel adalah...',
        ['Akson', 'Dendrit', 'Mielin', 'Sinapsis'],
        'B',
        'Dendrit adalah juluran pendek neuron yang menerima rangsangan dan meneruskannya ke badan sel saraf.',
        P9
      ),
      makePg(
        ipaIxId,
        7,
        'Perhatikan gambar berikut!\nBagian otak yang berfungsi sebagai pusat keseimbangan tubuh ditunjukkan oleh...',
        ['1', '2', '3', '4'],
        'B',
        'Nomor 2 menunjuk otak kecil (cerebellum) yang berfungsi mengatur keseimbangan dan koordinasi gerak tubuh.',
        P9,
        '/assets/questions/ipa-ix-q7-otak.png'
      ),
      makePg(
        ipaIxId,
        8,
        'Ketika tangan tidak sengaja menyentuh benda panas, tubuh akan secara otomatis (Gerak Refleks) menarik tangan. Jalur impuls saraf pada peristiwa ini adalah...',
        [
          'Reseptor - saraf sensorik - otak - saraf motorik - efektor',
          'Reseptor - saraf sensorik - sumsum tulang belakang - saraf motorik - efektor',
          'Efektor - saraf motorik - otak - saraf sensorik - reseptor',
          'Saraf motorik - reseptor - sumsum tulang belakang - saraf sensorik - efektor',
        ],
        'B',
        'Gerak refleks diproses melalui sumsum tulang belakang: reseptor → saraf sensorik → sumsum tulang belakang → saraf motorik → efektor.',
        P9
      ),
      makePg(
        ipaIxId,
        9,
        'Penyakit kehilangan kemampuan untuk peduli terhadap diri sendiri adalah penyakit...',
        ['Epilepsi', 'Parkison', 'Alzheimer', 'Amnesia'],
        'C',
        'Alzheimer ditandai penurunan daya ingat progresif hingga kehilangan kemampuan mengurus diri sendiri.',
        P9
      ),
      makePg(
        ipaIxId,
        10,
        'Berikut ini adalah fungsi hormon adrenalin, kecuali...',
        [
          'Meningkatkan detak jantung',
          'Mempercepat pernapasan',
          'Menurunkan kadar gula darah',
          'Melebarkan pupil mata',
        ],
        'C',
        'Hormon adrenalin justru meningkatkan kadar gula darah (glukosa) sebagai energi siap pakai, bukan menurunkannya.',
        P9
      ),
      makePg(
        ipaIxId,
        11,
        'Jika seseorang mengalami kerusakan pada bagian retina matanya, dampak yang paling mungkin terjadi adalah...',
        [
          'Tidak dapat membedakan warna',
          'Kesulitan melihat dalam kondisi gelap',
          'Penglihatan menjadi kabur atau hilang',
          'Mata menjadi sangat sensitif terhadap cahaya',
        ],
        'C',
        'Retina berisi sel fotoreseptor penangkap bayangan cahaya; kerusakannya membuat penglihatan kabur hingga hilang.',
        P9
      ),
      makePg(
        ipaIxId,
        12,
        'Gangguan mata yang tidak bisa melihat benda dekat dengan jelas adalah...',
        ['Miopi', 'Atigmatisma', 'Presbiopi', 'Hipermetropi'],
        'D',
        'Hipermetropi (rabun dekat) terjadi ketika bayangan jatuh di belakang retina sehingga benda dekat tampak kabur.',
        P9
      ),
      makePg(
        ipaIxId,
        13,
        'Telinga kita hanya mampu mendengar suara yang frekuensinya antara...',
        ['20 Hz – 100 Hz', '20 Hz – 1000 Hz', '20 Hz – 20.000 Hz', '100 Hz – 50.000 Hz'],
        'C',
        'Bunyi audiosonik yang dapat didengar telinga manusia memiliki rentang frekuensi 20 Hz hingga 20.000 Hz.',
        P9
      ),
      makePg(
        ipaIxId,
        14,
        'Membran timpani yang menangkap getaran suara terdapat di bagian...',
        ['Telinga luar', 'Telinga tengah', 'Telinga dalam', 'Saluran eustachius'],
        'A',
        'Sesuai kunci jawaban pada naskah soal guru (A).',
        P9
      ),
      makePg(
        ipaIxId,
        15,
        'Perhatikan gambar di bawah ini!\nLidah manusia beserta bagian-bagiannya. Bagian yang bernomor 1, 2, dan 3 secara berturut-turut dapat merasakan...',
        [
          'Manis, asin, dan asam',
          'Manis, asin, dan pahit',
          'Manis, asam, dan pahit',
          'Asam, manis, dan pahit',
        ],
        'D',
        'Sesuai kunci jawaban pada naskah soal guru (D).',
        P9,
        '/assets/questions/ipa-ix-q15-lidah.png'
      ),
      makePg(
        ipaIxId,
        16,
        'Berikut ini yang bukan merupakan tujuan pemberian zat aditif adalah...',
        [
          'memberi cita rasa tertentu',
          'menambah nilai gizi',
          'mengawetkan',
          'menurunkan nilai jual',
        ],
        'D',
        'Penambahan zat aditif bertujuan meningkatkan mutu, daya simpan, rasa, atau tampilan makanan, bukan menurunkan nilai jual.',
        P9
      ),
      makePg(
        ipaIxId,
        17,
        'Bahan-bahan berikut ini termasuk pewarna alami, kecuali...',
        ['kunyit', 'tartrazin', 'karamel', 'daun suji'],
        'B',
        'Tartrazin merupakan pewarna makanan sintetis (buatan) berwarna kuning.',
        P9
      ),
      makePg(
        ipaIxId,
        18,
        'Monosodium Glutamat (MSG) adalah zat aditif pada makanan yang berfungsi sebagai...',
        ['pewarna', 'pemanis', 'pengawet', 'penyedap'],
        'D',
        'MSG adalah zat penyedap rasa buatan untuk menguatkan cita rasa gurih (umami) makanan.',
        P9
      ),
      makePg(
        ipaIxId,
        19,
        'Pengertian zat adiktif adalah yang dapat menimbulkan...',
        ['kesenangan', 'kesedihan', 'ketergantungan', 'kesembuhan'],
        'C',
        'Zat adiktif adalah zat yang pemakaiannya dapat menimbulkan kecanduan atau ketergantungan.',
        P9
      ),
      makePg(
        ipaIxId,
        20,
        'Di dalam memulihkan kondisi fisik dan kejiwaan pecandu narkoba, maka dilakukan upaya...',
        ['resuitasi jantung', 'detoksifikasi', 'rehabilitasi', 'imunisasi'],
        'C',
        'Rehabilitasi dilakukan untuk memulihkan kondisi fisik, psikis, dan sosial pecandu narkoba.',
        P9
      ),
      makePg(
        ipaIxId,
        21,
        'Fungsi dari testis pada alat reproduksi pria adalah...',
        ['Penghasil Sperma', 'Penghasil Ovum', 'Penghasil Urin', 'Saluran Anak'],
        'A',
        'Testis berfungsi menghasilkan sel kelamin jantan (sperma) serta hormon testosteron.',
        P9
      ),
      makePg(
        ipaIxId,
        22,
        'Perhatikan gambar organ reproduksi wanita berikut!\nYang ditunjukkan dengan huruf M berfungsi sebagai...',
        [
          'Tempat pertumbuhan embrio',
          'Tempat keluarnya janin',
          'Tempat penghasil sel telur',
          'Tempat terjadinya kelahiran',
        ],
        'C',
        'Huruf M menunjuk ovarium (indung telur) yang berfungsi menghasilkan sel telur (ovum).',
        P9,
        '/assets/questions/ipa-ix-q22-reproduksi-wanita.png'
      ),
      makePg(
        ipaIxId,
        23,
        'Perhatikan gambar berikut!\nBagian yang ditunjuk oleh huruf X berfungsi untuk...',
        [
          'Mematikan sperma',
          'Memproduksi sperma',
          'Menjaga suhu sperma',
          'Membuang sperma',
        ],
        'B',
        'Huruf X menunjuk testis yang berfungsi memproduksi sel sperma.',
        P9,
        '/assets/questions/ipa-ix-q23-reproduksi-pria.png'
      ),
      makePg(
        ipaIxId,
        24,
        'Berikut ini yang bukan termasuk organ reproduksi wanita adalah...',
        ['Testis', 'Oviduk', 'Ovarium', 'Uterus'],
        'A',
        'Testis merupakan organ reproduksi pada pria, bukan wanita.',
        P9
      ),
      makePg(
        ipaIxId,
        25,
        'Sistem perkembangbiakan pria tersusun dari organ luar yang terdiri dari...',
        ['Sperma dan ovum', 'Vagina dan rahim', 'Penis dan anus', 'Penis dan skrotum'],
        'D',
        'Organ reproduksi luar pria terdiri atas penis dan skrotum (kantung pelindung testis).',
        P9
      ),
      makePg(
        ipaIxId,
        26,
        'Pembentukan ovum terjadi di dalam...',
        ['Tuba fallopi', 'Ovarium', 'Rahim', 'Serviks'],
        'B',
        'Oogenesis (pembentukan sel telur/ovum) berlangsung di dalam ovarium.',
        P9
      ),
      makePg(
        ipaIxId,
        27,
        'Masa ketika seorang anak mengalami pematangan seksual yang disertai perubahan fisik dan psikis disebut masa...',
        ['Menopause', 'Balita', 'PAUD', 'Pubertas'],
        'D',
        'Pubertas adalah masa peralihan menuju dewasa yang ditandai pematangan organ reproduksi serta perubahan fisik dan psikis.',
        P9
      ),
      makePg(
        ipaIxId,
        28,
        'Seorang wanita sudah tidak produktif untuk bereproduksi yang ditandai dengan tidak mengalami menstruasi disebut...',
        ['Oogenis', 'Spermatogenesis', 'Ovulasi', 'Menopause'],
        'D',
        'Menopause adalah berhentinya siklus menstruasi secara alami sebagai tanda berakhirnya masa subur wanita.',
        P9
      ),
      makePg(
        ipaIxId,
        29,
        'Di bawah ini penyakit sistem reproduksi manusia yang dapat mengakibatkan menurunnya sistem kekebalan tubuh seseorang adalah...',
        ['Herpes', 'AIDS', 'Gonore', 'Sifilis'],
        'B',
        'AIDS disebabkan oleh virus HIV yang menyerang sel darah putih sehingga menurunkan sistem kekebalan tubuh.',
        P9
      ),
      makePg(
        ipaIxId,
        30,
        'Kemampuan manusia untuk menghasilkan keturunan baru disebut...',
        ['Respirasi', 'Regenerasi', 'Reproduksi', 'Reaktif'],
        'C',
        'Reproduksi adalah kemampuan makhluk hidup menghasilkan keturunan baru untuk melestarikan jenisnya.',
        P9
      ),
    ],
    [pjokViiId]: [
      makePg(
        pjokViiId,
        1,
        'Keterampilan gerak adalah kemampuan seseorang dalam melakukan...',
        [
          'Aktivitas belajar di kelas',
          'Gerakan tubuh secara terkoordinasi',
          'Kegiatan membaca dan menulis',
          'Aktivitas bermain tanpa aturan',
        ],
        'B',
        'Keterampilan gerak adalah kemampuan seseorang melakukan gerakan tubuh secara terkoordinasi dengan baik.',
        P
      ),
      makePg(
        pjokViiId,
        2,
        'Contoh gerak dasar yang menjadi pondasi keterampilan olahraga adalah...',
        [
          'Strategi permainan',
          'Kerja sama tim',
          'Berjalan, berlari, dan melompat',
          'Peraturan pertandingan',
        ],
        'C',
        'Gerak lokomotor dasar seperti berjalan, berlari, dan melompat menjadi fondasi berbagai cabang olahraga.',
        P
      ),
      makePg(
        pjokViiId,
        3,
        'Tujuan utama melatih keterampilan gerak dalam pembelajaran PJOK yaitu...',
        [
          'Meningkatkan nilai rapor',
          'Membuat murid cepat lelah',
          'Meningkatkan kemampuan bergerak dan kebugaran',
          'Menghafal aturan olahraga',
        ],
        'C',
        'Latihan keterampilan gerak bertujuan meningkatkan kemampuan motorik dan kebugaran jasmani siswa.',
        P
      ),
      makePg(
        pjokViiId,
        4,
        'Salah satu manfaat melatih keterampilan gerak secara rutin yaitu...',
        [
          'Menurunkan minat berolahraga',
          'Meningkatkan risiko cedera',
          'Membuat tubuh kaku',
          'Meningkatkan koordinasi dan keseimbangan',
        ],
        'D',
        'Latihan rutin melatih koordinasi gerak tubuh serta meningkatkan keseimbangan.',
        P
      ),
      makePg(
        pjokViiId,
        5,
        'Supaya latihan keterampilan gerak berjalan efektif, sebaiknya dilakukan dengan cara...',
        [
          'Langsung melakukan gerakan yang sulit',
          'Tanpa aturan dan tujuan',
          'Bertahap dari mudah ke sulit',
          'Dilakukan satu kali saja',
        ],
        'C',
        'Latihan efektif dilakukan secara progresif dan bertahap dari gerakan sederhana menuju kompleks.',
        P
      ),
      makePg(
        pjokViiId,
        6,
        'Gerak dasar berlari termasuk dalam jenis gerak...',
        ['Nonlokomotor', 'Manipulatif', 'Lokomotor', 'Ritmik'],
        'C',
        'Berlari memindahkan tubuh dari satu titik ke titik lain sehingga termasuk gerak lokomotor.',
        P
      ),
      makePg(
        pjokViiId,
        7,
        'Contoh keterampilan gerak dasar yang menjadi dasar untuk olahraga voli yaitu...',
        [
          'Meloncat dan menyeimbangkan tubuh',
          'Melempar dan menangkap bola',
          'Meliukkan tubuh dan membungkuk',
          'Berlari dan melangkah ke belakang',
        ],
        'B',
        'Penguasaan gerak manipulatif melempar dan menangkap bola mendasari pengendalian bola pada permainan voli.',
        P
      ),
      makePg(
        pjokViiId,
        8,
        'Gerakan menyeimbangkan tubuh sangat penting dalam olahraga...',
        ['Senam lantai', 'Sepak bola', 'Bulu tangkis', 'Bola basket'],
        'A',
        'Senam lantai sangat mengandalkan keseimbangan tubuh dalam berbagai sikap dan tumpuan.',
        P
      ),
      makePg(
        pjokViiId,
        9,
        'Latihan yang dilakukan secara teratur dan bertahap akan membantu tubuh...',
        [
          'Cepat lelah',
          'Menolak perubahan',
          'Beradaptasi dan menguatkan koordinasi',
          'Menjadi kaku',
        ],
        'C',
        'Latihan bertahap membantu otot dan saraf beradaptasi sehingga koordinasi gerak makin kuat.',
        P
      ),
      makePg(
        pjokViiId,
        10,
        'Memori otot (muscle memory) terbentuk karena...',
        [
          'Latihan dilakukan satu kali',
          'Latihan dilakukan secara berulang',
          'Tidak pernah melakukan gerakan',
          'Menghafal teori gerak',
        ],
        'B',
        'Pengulangan gerakan secara konsisten membentuk memori otot agar gerakan menjadi otomatis dan akurat.',
        P
      ),
      makePg(
        pjokViiId,
        11,
        'Ketika seseorang berlatih gerakan secara berulang-ulang, otak membentuk...',
        ['Jalur memori gerak', 'Sinyal suara', 'Pikiran abstrak', 'Koordinasi statis'],
        'A',
        'Latihan berulang memperkuat koneksi saraf membentuk jalur memori gerak di otak.',
        P
      ),
      makePg(
        pjokViiId,
        12,
        'Pihak yang dapat memberikan umpan balik dalam pembelajaran PJOK yaitu...',
        [
          'Guru dan teman',
          'Guru, teman, dan diri sendiri',
          'Penonton pertandingan',
          'Wasit saja',
        ],
        'B',
        'Umpan balik dalam PJOK dapat berasal dari guru, teman sebaya, maupun refleksi diri sendiri.',
        P
      ),
      makePg(
        pjokViiId,
        13,
        'Gerak yang melibatkan penggunaan alat atau benda disebut...',
        ['Gerak manipulatif', 'Gerak lokomotor', 'Gerak nonlokomotor', 'Gerak ritmik'],
        'A',
        'Gerak manipulatif adalah keterampilan gerak yang menggunakan objek atau alat seperti bola atau raket.',
        P
      ),
      makePg(
        pjokViiId,
        14,
        'Contoh umpan balik dalam pembelajaran PJOK yaitu...',
        [
          'Menghentikan permainan',
          'Memberikan hukuman',
          'Mengoreksi posisi tubuh saat bergerak',
          'Mengganti peralatan',
        ],
        'C',
        'Umpan balik konstruktif berupa koreksi posisi tubuh membantu perbaikan teknik gerak siswa.',
        P
      ),
      makePg(
        pjokViiId,
        15,
        'Melihat rekaman video latihan termasuk dalam bentuk umpan balik...',
        ['Visual', 'Tertulis', 'Demonstrasi', 'Verbal'],
        'A',
        'Umpan balik visual memanfaatkan pengamatan gambar atau rekaman video gerakan sendiri.',
        P
      ),
      makePg(
        pjokViiId,
        16,
        'Tujuan utama pembelajaran taktik dalam sepak bola yaitu...',
        [
          'Menghafal peraturan pertandingan',
          'Menguasai teknik menendang sejauh mungkin',
          'Membantu pemain mengambil keputusan yang tepat saat bermain',
          'Meningkatkan kekuatan otot kaki',
        ],
        'C',
        'Pembelajaran taktik melatih kecerdasan bermain untuk mengambil keputusan tepat di lapangan.',
        P
      ),
      makePg(
        pjokViiId,
        17,
        'Contoh penerapan pembelajaran taktik sepak bola di sekolah yaitu...',
        [
          'Latihan menendang ke gawang tanpa penjaga',
          'Bermain sepak bola dengan jumlah pemain lebih sedikit',
          'Lari mengelilingi lapangan beberapa putaran',
          'Melakukan peregangan sebelum bermain',
        ],
        'B',
        'Permainan modifikasi (small-sided game) dengan pemain lebih sedikit efektif melatih taktik dan ruang.',
        P
      ),
      makePg(
        pjokViiId,
        18,
        'Pada pembelajaran taktik sepak bola, pergerakan tanpa bola bertujuan untuk...',
        [
          'Menghindari permainan',
          'Membuka ruang dan memberikan dukungan kepada rekan satu tim',
          'Menunggu bola datang sendiri',
          'Mengurangi kerja sama tim',
        ],
        'B',
        'Gerak tanpa bola penting untuk membuka ruang operan dan mendukung rekan yang menguasai bola.',
        P
      ),
      makePg(
        pjokViiId,
        19,
        'Manfaat pembelajaran taktik dalam sepak bola bagi murid adalah...',
        [
          'Membuat murid hanya fokus pada kemenangan',
          'Menurunkan minat bermain sepak bola',
          'Meningkatkan pemahaman permainan, komunikasi, dan sportivitas',
          'Menggantikan pembelajaran teknik sepenuhnya',
        ],
        'C',
        'Pendekatan taktik menumbuhkan pemahaman permainan, kerja sama komunikasi tim, dan sikap sportif.',
        P
      ),
      makePg(
        pjokViiId,
        20,
        'Rotasi pemain dalam olahraga tim bertujuan untuk...',
        [
          'Membingungkan rekan setim',
          'Membuat lawan kehilangan fokus',
          'Mengurangi komunikasi',
          'Menghambat pergerakan sendiri',
        ],
        'B',
        'Rotasi posisi yang terencana mengacaukan penjagaan lawan sehingga mereka kehilangan fokus.',
        P
      ),
      makePg(
        pjokViiId,
        21,
        'Pada lompat jauh, pemanfaatan ruang terlihat pada...',
        ['Gerakan tangan saja', 'Awalan dan pendaratan', 'Kecepatan reaksi', 'Jumlah lompatan'],
        'B',
        'Pemanfaatan lintasan awalan serta bak pendaratan menentukan efektivitas lompatan dalam lompat jauh.',
        P
      ),
      makePg(
        pjokViiId,
        22,
        'Pemain bulu tangkis memanfaatkan ruang dengan cara...',
        [
          'Memukul shuttlecock sembarangan',
          'Menghindari pergerakan',
          'Diam di satu posisi',
          'Mengarahkan shuttlecock ke area kosong',
        ],
        'D',
        'Mengarahkan shuttlecock ke area lapangan yang kosong menyulitkan lawan mengembalikan bola.',
        P
      ),
      makePg(
        pjokViiId,
        23,
        'Tujuan utama melakukan pergerakan dengan bola dalam permainan tim yaitu...',
        [
          'Menunjukkan kemampuan individu semata',
          'Mengulur waktu permainan',
          'Mempertahankan penguasaan bola dan menciptakan peluang',
          'Menghindari kerja sama dengan tim',
        ],
        'C',
        'Membawa bola bertujuan menjaga penguasaan tim sekaligus membuka peluang mencetak skor.',
        P
      ),
      makePg(
        pjokViiId,
        24,
        'Menggiring bola yang baik ditandai dengan...',
        [
          'Bola selalu jauh dari kaki pemain',
          'Pemain berlari secepat mungkin tanpa kontrol',
          'Pemain berhenti setiap kali menyentuh bola',
          'Bola terkontrol dan pemain mampu mengubah arah gerak',
        ],
        'D',
        'Dribbling yang baik menjaga bola tetap dalam kendali dan mudah mengubah arah saat melewati lawan.',
        P
      ),
      makePg(
        pjokViiId,
        25,
        'Hal yang perlu diperhatikan saat mengoper bola yaitu...',
        ['Ketepatan sasaran', 'Posisi wasit di lapangan', 'Kekuatan tendangan saja', 'Kecepatan lari lawan'],
        'A',
        'Akurasi atau ketepatan sasaran ke rekan setim adalah kunci keberhasilan operan.',
        P
      ),
      makePg(
        pjokViiId,
        26,
        'Pertahanan zona menuntut pemain untuk...',
        ['Bermain sendiri', 'Bekerja sama dan berkomunikasi', 'Fokus individu', 'Menyerang cepat'],
        'B',
        'Dalam zone defense, koordinasi, kerja sama, dan komunikasi antarpenjaga wilayah sangat krusial.',
        P
      ),
      makePg(
        pjokViiId,
        27,
        'Pertahanan satu lawan satu lebih menekankan pada...',
        ['Penguasaan ruang', 'Penjagaan individu', 'Rotasi wilayah', 'Formasi tetap'],
        'B',
        'Strategi man-to-man defense menugaskan tiap pemain menjaga satu pemain lawan secara langsung.',
        P
      ),
      makePg(
        pjokViiId,
        28,
        'Pemilihan strategi bertahan yang tepat akan...',
        [
          'Menghambat kerja sama',
          'Mengurangi peran pemain',
          'Membingungkan tim sendiri',
          'Meningkatkan peluang menang',
        ],
        'D',
        'Pertahanan yang solid menutup peluang lawan dan memperbesar peluang tim meraih kemenangan.',
        P
      ),
      makePg(
        pjokViiId,
        29,
        'Gerakan mencari ruang kosong dalam basket disebut...',
        ['Dribbling', 'Cutting', 'Passing', 'Shooting'],
        'B',
        'Cutting adalah gerakan cepat pemain tanpa bola memotong ke area kosong untuk menerima umpan.',
        P
      ),
      makePg(
        pjokViiId,
        30,
        'Kontrol ruang lebih dominan pada strategi...',
        ['Satu lawan satu', 'Bertahan bebas', 'Pertahanan zona', 'Serangan cepat'],
        'C',
        'Pertahanan zona berfokus menjaga area atau ruang lapangan tertentu daripada individu spesifik.',
        P
      ),
      makePg(
        pjokViiId,
        31,
        'Gerak membungkuk termasuk ke dalam jenis gerak...',
        ['Lokomotor', 'Manipulatif', 'Nonlokomotor', 'Kombinasi'],
        'C',
        'Membungkuk dilakukan di tempat tanpa berpindah posisi sehingga tergolong gerak nonlokomotor.',
        P
      ),
      makePg(
        pjokViiId,
        32,
        'Tujuan utama melakukan gerak membungkuk dengan teknik yang benar yaitu...',
        [
          'Mempercepat gerakan tubuh',
          'Menunjukkan kekuatan otot kaki',
          'Memindahkan tubuh ke tempat lain',
          'Menghindari cedera',
        ],
        'D',
        'Teknik membungkuk yang tepat melindungi punggung dan persendian dari risiko cedera.',
        P
      ),
      makePg(
        pjokViiId,
        33,
        'Bagian tubuh yang paling berperan saat melakukan gerak membungkuk yaitu...',
        [
          'Lengan dan pergelangan tangan',
          'Pinggang dan tulang belakang',
          'Leher dan bahu',
          'Telapak kaki',
        ],
        'B',
        'Kelenturan pinggang dan tulang belakang menjadi poros utama ketika tubuh membungkuk.',
        P
      ),
      makePg(
        pjokViiId,
        34,
        'Tahap pertama dalam belajar gerak disebut...',
        ['Tahap asosiatif', 'Tahap otonom', 'Tahap kognitif', 'Tahap analisis'],
        'C',
        'Belajar gerak dimulai dari tahap kognitif (memahami konsep gerakan), lalu asosiatif, dan otonom.',
        P
      ),
      makePg(
        pjokViiId,
        35,
        'Taktik bertahan bertujuan untuk...',
        [
          'Menguasai bola terus-menerus',
          'Mencetak poin sebanyak-banyaknya',
          'Menghalangi lawan mencetak poin',
          'Mempercepat tempo permainan',
        ],
        'C',
        'Tujuan utama bertahan adalah menghambat serangan dan mencegah lawan mencetak skor.',
        P
      ),
      makePg(
        pjokViiId,
        36,
        'Teknik dan taktik berbeda dalam hal fokus utama, fokus teknik yaitu...',
        ['Kerja sama tim', 'Pengambilan keputusan', 'Strategi bermain', 'Keterampilan gerak'],
        'D',
        'Teknik berfokus pada penguasaan keterampilan gerak dasar, sedangkan taktik pada penerapan strategi.',
        P
      ),
      makePg(
        pjokViiId,
        37,
        'Tujuan utama mengoper bola adalah...',
        [
          'Memamerkan kemampuan',
          'Mengulur waktu',
          'Menghindari aturan permainan',
          'Melanjutkan serangan tim',
        ],
        'D',
        'Mengoper bola mengalirkan penguasaan ke rekan yang lebih bebas untuk melanjutkan serangan tim.',
        P
      ),
      makePg(
        pjokViiId,
        38,
        'Rotasi pertahanan dilakukan ketika...',
        ['Tim menyerang', 'Pemain kelelahan', 'Ada ruang kosong', 'Wasit meniup peluit'],
        'C',
        'Pemain bertahan melakukan rotasi saat muncul celah atau ruang kosong yang ditinggalkan rekan.',
        P
      ),
      makePg(
        pjokViiId,
        39,
        'Kelemahan pertahanan satu lawan satu yaitu...',
        [
          'Tidak membutuhkan stamina',
          'Mudah ditembus jika pemain lengah',
          'Tidak perlu konsentrasi',
          'Menutup semua ruang',
        ],
        'B',
        'Jika satu pemain kehilangan fokus atau kalah duel kecepatan, pertahanan satu lawan satu mudah ditembus.',
        P
      ),
      makePg(
        pjokViiId,
        40,
        'Umpan balik internal diperoleh dari...',
        ['Guru atau pelatih', 'Teman sekelompok', 'Pengalaman tubuh sendiri', 'Alat bantu latihan'],
        'C',
        'Umpan balik internal (intrinsik) dirasakan langsung dari kesadaran sensori dan pengalaman tubuh sendiri.',
        P
      ),
    ],
    [pjokIxId]: [
      makePg(
        pjokIxId,
        1,
        'Salah satu teknik badan pada permainan sepak bola adalah...',
        [
          'Cara menyundul',
          'Melempar bola',
          'Berlari dan merubah arah',
          'Menangkap dan menerkam bola',
        ],
        'C',
        'Teknik gerak badan (tanpa bola) dalam sepak bola antara lain berlari dan mengubah arah gerakan.',
        P
      ),
      makePg(
        pjokIxId,
        2,
        'Menendang bola mengenai tengah-tengah kaki bagian dalam merupakan teknik menendang bola menggunakan...',
        ['Kaki bagian dalam', 'Kaki bagian luar', 'Punggung kaki', 'Punggung kaki bagian dalam'],
        'A',
        'Perkenaan pada sisi tengah kaki bagian dalam adalah teknik menendang dengan kaki bagian dalam.',
        P
      ),
      makePg(
        pjokIxId,
        3,
        'Pada permainan sepak bola, offside terjadi apabila...',
        [
          'Saat pemain mencetak gol',
          'Saat pemain berada di depan garis gawang lawan tanpa ada dua pemain lawan di antara mereka dan garis gawang',
          'Saat pemain melakukan pelanggaran keras',
          'Saat pemain melakukan selebrasi setelah mencetak gol',
        ],
        'B',
        'Offside terjadi ketika pemain penyerang berada di area lawan lebih dekat ke garis gawang daripada bola dan pemain belakang kedua terakhir lawan saat bola diumpan.',
        P
      ),
      makePg(
        pjokIxId,
        4,
        'Formasi dalam permainan sepak bola dapat diartikan sebagai...',
        [
          'Pertahanan pemain belakang',
          'Penyerangan pemain depan',
          'Penempatan pemain',
          'Kombinasi serangan',
        ],
        'C',
        'Formasi adalah sistem pengaturan atau penempatan posisi pemain di lapangan dalam bertahan maupun menyerang.',
        P
      ),
      makePg(
        pjokIxId,
        5,
        'Barisan depan pada permainan sepak bola dipersiapkan terutama untuk...',
        ['Pertahanan', 'Penyerangan', 'Back', 'Pengumpan'],
        'B',
        'Pemain barisan depan (penyerang/striker) bertugas utama melakukan serangan dan mencetak gol.',
        P
      ),
      makePg(
        pjokIxId,
        6,
        'Bagian kaki yang digunakan untuk menggiring bola, sama dengan bagian kaki yang digunakan untuk...',
        ['Menendang', 'Menahan', 'Mengontrol', 'Menggiring'],
        'A',
        'Bagian kaki yang dipakai menggiring bola (kaki bagian dalam, luar, dan punggung kaki) sama dengan untuk menendang bola.',
        P
      ),
      makePg(
        pjokIxId,
        7,
        'Berikut yang bukan tujuan dari menggiring bola adalah...',
        [
          'Guna mendekati sasaran',
          'Melewati lawan',
          'Guna memberikan bola pada teman',
          'Menghambat permainan',
        ],
        'C',
        'Sesuai kunci jawaban pada naskah soal guru (C).',
        P
      ),
      makePg(
        pjokIxId,
        8,
        'Tujuan dari menyundul bola dengan gerakan melayang adalah...',
        ['Mencetak gol', 'Mengumpan', 'Menghambat pergerakan lawan', 'Melewati hadangan lawan'],
        'A',
        'Menyundul bola sambil melayang (diving header) umumnya dilakukan untuk menyambut umpan guna mencetak gol.',
        P
      ),
      makePg(
        pjokIxId,
        9,
        'Dribbling dalam sepak bola adalah...',
        [
          'Menendang bola ke arah gawang',
          'Mengoper bola kepada teman satu tim',
          'Menggiring bola melewati pemain lawan',
          'Melempar bola ke dalam gawang lawan',
        ],
        'C',
        'Dribbling adalah teknik membawa atau menggiring bola melewati penguasaan lawan.',
        P
      ),
      makePg(
        pjokIxId,
        10,
        'Pemain dalam sepak bola yang diperbolehkan menggunakan semua anggota badan selama dalam batas garis 16 meter adalah...',
        ['Pemain bertahan', 'Penjaga gawang', 'Pemain tengah', 'Penyerang'],
        'B',
        'Hanya penjaga gawang (kiper) yang diperbolehkan menyentuh bola dengan tangan di dalam kotak penaltinya.',
        P
      ),
      makePg(
        pjokIxId,
        11,
        'Umpan bola yang banyak dilakukan untuk memberikan bola jarak jauh antara satu pemain kepada pemain yang lain menggunakan kaki bagian...',
        ['Kaki bagian dalam', 'Kaki bagian luar', 'Telapak kaki', 'Punggung kaki'],
        'D',
        'Punggung kaki menghasilkan tendangan bertenaga untuk umpan lambung jarak jauh.',
        P
      ),
      makePg(
        pjokIxId,
        12,
        'Selain untuk mengumpan bola, gerakan menendang bola juga digunakan untuk...',
        ['Menahan', 'Menembak ke gawang', 'Menggiring', 'Mengontrol bola'],
        'B',
        'Menendang bola (shooting) digunakan untuk menembak keras ke arah gawang lawan.',
        P
      ),
      makePg(
        pjokIxId,
        13,
        'Berikut yang bukan bagian kaki yang dapat digunakan untuk mengontrol bola adalah...',
        ['Kaki bagian dalam', 'Punggung kaki', 'Kaki bagian luar', 'Telapak kaki'],
        'D',
        'Sesuai kunci jawaban pada naskah soal guru (D).',
        P
      ),
      makePg(
        pjokIxId,
        14,
        'Ketika wasit memberikan tendangan bebas, pemain harus...',
        [
          'Pemain boleh bermain dengan tangannya',
          'Pemain harus berdiri 9 meter dari bola',
          'Pemain boleh menggiring bola secepat mungkin',
          'Pemain harus mencetak gol langsung',
        ],
        'B',
        'Pemain bertahan wajib menjaga jarak minimal 9,15 meter (sekitar 9 meter) dari posisi bola tendangan bebas.',
        P
      ),
      makePg(
        pjokIxId,
        15,
        'Tendangan bebas langsung dalam sepak bola terjadi ketika...',
        [
          'Tendangan yang diambil dari sudut lapangan',
          'Tendangan yang diambil tanpa rintangan dari pemain lawan',
          'Tendangan yang diambil setelah terjadinya pelanggaran tertentu',
          'Tendangan yang diambil setelah bola keluar dari lapangan',
        ],
        'C',
        'Tendangan bebas langsung diberikan wasit setelah pemain lawan melakukan pelanggaran tertentu di luar kotak penalti.',
        P
      ),
      makePg(
        pjokIxId,
        16,
        'Jika pemain bertahan melakukan pelanggaran di dalam kotak penalti, maka keuntungan bagi tim lawan adalah...',
        [
          'Mendapatkan tendangan bebas',
          'Mendapatkan tendangan sudut',
          'Mendapatkan tendangan gawang',
          'Mendapatkan tendangan penalti',
        ],
        'D',
        'Pelanggaran oleh pemain bertahan di dalam kotak penaltinya sendiri berbuah hukuman tendangan penalti.',
        P
      ),
      makePg(
        pjokIxId,
        17,
        'Pertandingan atau event olahraga bola voli profesional disebut...',
        ['World cup', 'Europa cup', 'Indonesia open', 'Bundes liga cup'],
        'C',
        'Sesuai kunci jawaban pada naskah soal guru (C).',
        P
      ),
      makePg(
        pjokIxId,
        18,
        'Tosser merupakan pemain dalam olahraga, yaitu...',
        ['Bola voli', 'Softball', 'Bulu tangkis', 'Sepak bola'],
        'A',
        'Tosser (setter) adalah pengumpan bola dalam permainan bola voli.',
        P
      ),
      makePg(
        pjokIxId,
        19,
        'Pada permainan bola voli, istilah libero disebut juga...',
        ['Set upper', 'Striker', 'Offensive player', 'Defensive player'],
        'D',
        'Libero adalah pemain spesialis bertahan (defensive player) dalam tim bola voli.',
        P
      ),
      makePg(
        pjokIxId,
        20,
        'Teknik dalam bola voli yang dilakukan setelah gagal melakukan blocking adalah...',
        ['Servis', 'Tip', 'Passing', 'Dig'],
        'D',
        'Dig adalah teknik penyelamatan bola keras hasil smash lawan setelah bola lolos dari bendungan (block).',
        P
      ),
      makePg(
        pjokIxId,
        21,
        'Peran penting dalam permainan bola voli adalah sebagai berikut, kecuali...',
        ['Tosser', 'Defender', 'Jumper', 'Spiker'],
        'C',
        'Posisi resmi dalam bola voli meliputi tosser (setter), spiker (smasher), dan defender/libero; jumper bukan istilah posisi.',
        P
      ),
      makePg(
        pjokIxId,
        22,
        'Tosser dalam permainan bola voli memiliki tugas untuk...',
        ['Smasher', 'Pengumpan bola', 'Lob bola', 'Servis bola'],
        'B',
        'Tosser bertugas mengatur serangan dengan mengumpan bola matang kepada spiker/smasher.',
        P
      ),
      makePg(
        pjokIxId,
        23,
        'Pada waktu melakukan servis, posisi tangan yang akan memukul bola berada di bawah, maka disebut servis...',
        ['Atas', 'Bawah', 'Samping', 'Belakang'],
        'B',
        'Ayunan lengan memukul bola dari arah bawah pinggang disebut servis bawah.',
        P
      ),
      makePg(
        pjokIxId,
        24,
        'Satu regu dalam permainan bola voli memenangkan satu set bila telah mencapai angka...',
        ['25', '15', '21', '11'],
        'A',
        'Dalam sistem rally point bola voli, satu set reguler dimenangkan saat mencapai angka 25 (selisih minimal 2 poin).',
        P
      ),
      makePg(
        pjokIxId,
        25,
        'Posisi 3 pada pemain bola voli, yaitu...',
        ['Smasher', 'Tosser', 'Libero', 'Server'],
        'B',
        'Posisi 3 (tengah depan dekat net) umumnya ditempati oleh pengumpan (tosser) dalam formasi serangan.',
        P
      ),
      makePg(
        pjokIxId,
        26,
        'Pemain yang bertugas memberi umpan kepada penyerang dalam bola voli dinamakan...',
        ['Smasher', 'Tosser', 'Libero', 'Server'],
        'B',
        'Pemain pengumpan dalam bola voli disebut tosser atau setter.',
        P
      ),
      makePg(
        pjokIxId,
        27,
        'Pukulan sajian bola pertama yang dilakukan pada awal permainan bola voli disebut pukulan...',
        ['Servis', 'Smash', 'Passing', 'Block'],
        'A',
        'Servis merupakan pukulan pembuka untuk memulai permainan bola voli.',
        P
      ),
      makePg(
        pjokIxId,
        28,
        'Servis yang bolanya dilambungkan ke atas disebut...',
        ['Tennis servis', 'Servis atas', 'Servis bawah', 'Overhead servis'],
        'C',
        'Sesuai kunci jawaban pada naskah soal guru (C).',
        P
      ),
      makePg(
        pjokIxId,
        29,
        'Induk olahraga permainan bola voli di Indonesia adalah...',
        ['PSSI', 'PTMSI', 'PERBASASI', 'PBVSI'],
        'D',
        'PBVSI adalah singkatan dari Persatuan Bola Voli Seluruh Indonesia.',
        P
      ),
      makePg(
        pjokIxId,
        30,
        'Pemain yang bertugas sebagai penyerang dalam bola voli dinamakan...',
        ['Smasher', 'Tosser', 'Libero', 'Server'],
        'A',
        'Smasher (spiker) bertugas melakukan pukulan keras serangan ke daerah lawan.',
        P
      ),
      makePg(
        pjokIxId,
        31,
        'Gerakan guling depan sering disebut dengan istilah...',
        ['Forward roll', 'Back roll', 'Handspring', 'Headspring'],
        'A',
        'Guling ke depan dalam senam lantai disebut forward roll.',
        P
      ),
      makePg(
        pjokIxId,
        32,
        'Senam dengan menggunakan peti sebagai rintangan termasuk dalam senam...',
        ['Alat', 'Irama', 'Lantai', 'SKJ'],
        'C',
        'Sesuai kunci jawaban pada naskah soal guru (C).',
        P
      ),
      makePg(
        pjokIxId,
        33,
        'Gerakan handstand sangat membutuhkan kekuatan...',
        ['Kaki', 'Tangan', 'Badan', 'Tungkai'],
        'B',
        'Handstand menumpu seluruh berat badan pada kedua telapak tangan sehingga menuntut kekuatan otot lengan dan tangan.',
        P
      ),
      makePg(
        pjokIxId,
        34,
        'Gerakan meloncat dan melentingkan badan di udara membutuhkan...',
        ['Kekuatan kaki', 'Kelenturan', 'Kekuatan badan', 'Ketepatan'],
        'A',
        'Tolakan meloncat ke udara bertumpu utama pada kekuatan otot kaki.',
        P
      ),
      makePg(
        pjokIxId,
        35,
        'Berdiri dengan kepala dalam senam lantai disebut...',
        ['Sikap lilin', 'Headstand', 'Handstand', 'Meroda'],
        'B',
        'Headstand adalah gerakan sikap tegak terbalik bertumpu pada kepala dan kedua tangan.',
        P
      ),
      makePg(
        pjokIxId,
        36,
        'Senam pertama kali diperkenalkan pada zaman...',
        ['Yunani kuno', 'Prasejarah', 'Babilonia', 'Persia kuno'],
        'A',
        'Senam (gymnastics) mulai berkembang sejak zaman Yunani Kuno.',
        P
      ),
      makePg(
        pjokIxId,
        37,
        'Senam yang membutuhkan gerakan keseimbangan, kekuatan, dan kelentukan adalah senam...',
        ['Lantai', 'Irama', 'Kebugaran jasmani', 'Senam pagi'],
        'A',
        'Senam lantai memadukan unsur keseimbangan, kekuatan, ketangkasan, dan kelentukan tubuh.',
        P
      ),
      makePg(
        pjokIxId,
        38,
        'Fungsi senam lantai adalah...',
        [
          'Melatih keseimbangan',
          'Melatih kecepatan',
          'Pembentukan otot perut',
          'Pembentukan otot kaki',
        ],
        'A',
        'Berbagai gerakan senam lantai berfungsi utama melatih keseimbangan, kelenturan, dan koordinasi tubuh.',
        P
      ),
      makePg(
        pjokIxId,
        39,
        'Nama induk organisasi senam Indonesia adalah...',
        ['PSSI', 'PRSI', 'PERSANI', 'IAG'],
        'C',
        'PERSANI adalah Persatuan Senam Indonesia.',
        P
      ),
      makePg(
        pjokIxId,
        40,
        'Senam kebugaran pada kekuatan otot lengan dan otot dada adalah latihan...',
        ['Sit up', 'Pull up', 'Squat jump', 'Back up'],
        'B',
        'Pull up melatih kekuatan otot lengan, bahu, dan tubuh bagian atas.',
        P
      ),
    ],
    [pktViiId]: [
      makePg(
        pktViiId,
        1,
        'Tanggung jawab manusia terhadap kemampuan yang dianugerahi Allah adalah dengan cara...',
        [
          'Memahaminya dengan benar',
          'Mengakuinya dengan baik',
          'Mengembangkannya secara bertanggung jawab',
          'Menjalankan kehendak-Nya',
        ],
        'C',
        'Talenta dan kemampuan anugerah Allah wajib dikembangkan secara tekun dan bertanggung jawab.',
        P
      ),
      makePg(
        pktViiId,
        2,
        'Allah menempatkan manusia pertama di taman...',
        ['Taman Firdaus', 'Taman Getsemani', 'Bukit Zaitun', 'Taman Vatikan'],
        'A',
        'Allah menempatkan Adam dan Hawa di Taman Firdaus (Taman Eden).',
        P
      ),
      makePg(
        pktViiId,
        3,
        'Tindakan manusia yang mencerminkan diri sebagai citra Allah adalah...',
        [
          'Merenungkan segala kebaikan',
          'Membaca buku cerita',
          'Merenungkan segala kekurangan',
          'Memberi makan orang yang lapar',
        ],
        'D',
        'Tindakan kasih nyata seperti memberi makan sesama yang lapar mencerminkan diri sebagai citra Allah.',
        P
      ),
      makePg(
        pktViiId,
        4,
        'Perbedaan antara manusia dengan makhluk hidup ciptaan Tuhan yang lain adalah...',
        [
          'Dapat tumbuh dan berkembang',
          'Mempunyai naluri',
          'Membutuhkan makanan untuk hidup',
          'Memiliki akal budi dan kehendak',
        ],
        'D',
        'Manusia dianugerahi akal budi, hati nurani, dan kehendak bebas yang membedakannya dari ciptaan lain.',
        P
      ),
      makePg(
        pktViiId,
        5,
        'Perbuatan berikut yang tidak sesuai dengan martabat manusia sebagai citra Allah adalah...',
        [
          'Mengunjungi orang yang telah menyakitinya di rumah sakit',
          'Mendoakan orang yang telah membencinya',
          'Berteman dengan orang yang berbeda agama',
          'Membuang sampah di sembarangan tempat',
        ],
        'D',
        'Membuang sampah sembarangan merusak ciptaan Tuhan dan tidak mencerminkan tanggung jawab citra Allah.',
        P
      ),
      makePg(
        pktViiId,
        6,
        'Tujuan Allah menciptakan manusia di bumi adalah...',
        [
          'Ikut serta dalam karya penciptaan Allah',
          'Ikut menciptakan seperti Allah',
          'Menikmati ciptaan Allah di dunia ini',
          'Menguasai semua ciptaan Tuhan',
        ],
        'A',
        'Allah memanggil manusia untuk bekerja sama memelihara serta melanjutkan karya penciptaan-Nya.',
        P
      ),
      makePg(
        pktViiId,
        7,
        'Menurut Kej. 1: 26-28, manusia berkuasa atas..., kecuali',
        [
          'Manusia yang lain',
          'Burung-burung di udara',
          'Ikan-ikan di laut',
          'Binatang merayap di bumi',
        ],
        'A',
        'Allah memberi manusia kuasa atas ikan, burung, dan binatang di bumi, bukan untuk menindas sesama manusia.',
        P
      ),
      makePg(
        pktViiId,
        8,
        'Berikut perbuatan manusia, yang tidak mencerminkan citra Allah yang diberi kuasa atas bumi ini, yaitu...',
        [
          'Menanam dan merawat pohon',
          'Memakan buah-buahan yang enak',
          'Menangkap ikan dengan bahan peledak',
          'Ikut serta menjaga kelestarian alam di sekitarnya',
        ],
        'C',
        'Menangkap ikan memakai bahan peledak merusak ekosistem dan bertentangan dengan tugas menjaga alam.',
        P
      ),
      makePg(
        pktViiId,
        9,
        'Berikut perbuatan yang bukan merupakan konsekuensi sebagai citra Allah adalah saling...',
        ['Mengasihi', 'Menghormati', 'Bekerjasama', 'Membunuh'],
        'D',
        'Membunuh merusak martabat hidup manusia dan bertentangan dengan citra Allah yang penuh kasih.',
        P
      ),
      makePg(
        pktViiId,
        10,
        'Istilah "Citra" biasanya dikaitkan dengan suatu nilai yang dianggap baik berupa...',
        [
          'Tindakan, sifat atau karakter',
          'Perasaan positif-negatif',
          'Relasi-hobi',
          'Gaya',
        ],
        'A',
        'Citra mencerminkan sifat, karakter, dan tindakan baik yang memancarkan gambaran Allah.',
        P
      ),
      makePg(
        pktViiId,
        11,
        'Allah menciptakan manusia secitra dengan-Nya, sehingga manusia mempunyai tugas...',
        [
          'Melaksanakan kehendak Allah sesukanya',
          'Melaksanakan kehendak Allah dengan segala konsekuensinya',
          'Selalu mengingat kebaikan Allah',
          'Menceritakan kebaikan-kebaikan Allah',
        ],
        'B',
        'Manusia sebagai citra Allah dipanggil setia menjalankan kehendak-Nya beserta segala tanggung jawabnya.',
        P
      ),
      makePg(
        pktViiId,
        12,
        'Manusia sebagai makhluk yang diciptakan secitra dengan Allah mampu menampilkan kecitraan tersebut melalui...',
        [
          'Pemberontakan dan ketidakpuasan',
          'Keberanian dalam bertindak',
          'Kata dan perbuatan yang sopan',
          'Demonstrasi dan reformasi',
        ],
        'C',
        'Kecitraan dengan Allah tampak dalam tutur kata yang santun dan perbuatan baik sehari-hari.',
        P
      ),
      makePg(
        pktViiId,
        13,
        'Manusia dipanggil oleh Allah untuk memelihara dunia yang telah diciptakan-Nya dengan...',
        [
          'Keinginan dan kebahagiaan sendiri',
          'Kehendak Allah sehingga semua orang merasakan kebahagiaan yang adil dan damai',
          'Keinginan kelompok-kelompok yang kuat saja',
          'Taraf pendidikan yang tinggi',
        ],
        'B',
        'Memelihara dunia harus selaras dengan kehendak Allah demi keadilan dan damai sejahtera bersama.',
        P
      ),
      makePg(
        pktViiId,
        14,
        'Kelebihan manusia sebagai makhluk ciptaan Tuhan...',
        ['Dapat berkembang biak', 'Bisa berbicara', 'Mempunyai nafsu', 'Memiliki akal budi'],
        'D',
        'Akal budi memampukan manusia berpikir, menimbang moral, dan mengenal Tuhan.',
        P
      ),
      makePg(
        pktViiId,
        15,
        'Berikut adalah contoh tindakan manusia yang sesuai dengan statusnya sebagai citra Allah...',
        [
          'Menolong nenek yang memiliki cucu cantik',
          'Membakar hutan dan membuat perkebunan baru',
          'Mau berdonor darah jika ada bayarannya',
          'Menolak ajakan teman untuk menyontek saat ujian semester',
        ],
        'D',
        'Menjunjung kejujuran dengan menolak menyontek mencerminkan martabat luhur sebagai citra Allah.',
        P
      ),
      makePg(
        pktViiId,
        16,
        'Akibat tindakan manusia yang tidak mencerminkan sebagai citra Allah, bukan hanya menghancurkan martabat manusia di masanya, tetapi juga menghancurkan...',
        ['Tumbuh-tumbuhan', 'Binatang', 'Sumber alam', 'Generasi mendatang'],
        'D',
        'Kerusakan moral dan lingkungan akan berdampak buruk bagi kehidupan generasi mendatang.',
        P
      ),
      makePg(
        pktViiId,
        17,
        'Manusia diciptakan sebagai makhluk yang tidak bisa hidup sendiri dan selalu membutuhkan orang lain. Maka manusia juga disebut makhluk...',
        ['Makhluk sosial', 'Makhluk kreatif', 'Makhluk pemalas', 'Makhluk hidup'],
        'A',
        'Manusia adalah makhluk sosial yang membutuhkan relasi dan bantuan sesamanya.',
        P
      ),
      makePg(
        pktViiId,
        18,
        'Dokumen Gereja yang mengatakan bahwa manusia dipanggil untuk membangun relasi dengan Sang Pencipta, yaitu dokumen...',
        ['Gaudium et Spes', 'Nostra Aetate', 'Lumen Gentium', 'Humanae Vitae'],
        'A',
        'Konstitusi Pastoral Gaudium et Spes menegaskan panggilan manusia membangun relasi dengan Allah dan sesama.',
        P
      ),
      makePg(
        pktViiId,
        19,
        'Sebagai pelajar, usaha yang dapat Anda lakukan untuk mengembangkan talenta yang dianugerahkan Tuhan adalah...',
        [
          'Memahami dan berpikir keras',
          'Berusaha mengembangkannya dengan berlatih, belajar tanpa putus asa',
          'Menyimpan kemampuan tersebut',
          'Memberitahukannya kepada orang tua dan guru',
        ],
        'B',
        'Talenta berkembang lewat latihan rutin dan semangat belajar yang pantang menyerah.',
        P
      ),
      makePg(
        pktViiId,
        20,
        'Perumpamaan tentang talenta yang berbeda-beda mau menjelaskan...',
        ['Kerajaan Allah', 'Kemampuan manusia', 'Keterbatasan', 'Kekacauan pikiran'],
        'B',
        'Perumpamaan talenta menggambarkan keragaman kemampuan yang diberikan Tuhan kepada setiap manusia untuk dikembangkan.',
        P
      ),
      makePg(
        pktViiId,
        21,
        'Adanya perbedaan kemampuan, fisik maupun talenta antara manusia yang satu dengan manusia yang lainnya, menunjukkan bahwa manusia itu...',
        ['Makhluk yang berkuasa', 'Pribadi yang unik', 'Makhluk yang baik', 'Pribadi yang mandiri'],
        'B',
        'Setiap manusia diciptakan sebagai pribadi yang unik dan istimewa dengan kekhasannya masing-masing.',
        P
      ),
      makePg(
        pktViiId,
        22,
        'Mensyukuri diri sebagai laki-laki dan perempuan dilakukan dengan cara...',
        [
          'Mengembangkan kepribadian sebagai laki-laki dan perempuan dengan maksimal',
          'Mengolah kelebihan',
          'Menguasai kemampuan dan keunikan',
          'Membayar kebaikan dan keterampilan',
        ],
        'A',
        'Rasa syukur atas jati diri diwujudkan dengan mengembangkan kepribadian secara utuh dan positif.',
        P
      ),
      makePg(
        pktViiId,
        23,
        'Menjadi seorang laki-laki atau perempuan adalah...',
        ['Pilihan sendiri', 'Program orang tua', 'Anugerah Allah', 'Program pemerintah'],
        'C',
        'Kodrat sebagai laki-laki atau perempuan merupakan anugerah luhur dari Allah Sang Pencipta.',
        P
      ),
      makePg(
        pktViiId,
        24,
        'Faktor yang tidak termasuk usaha mengembangkan talenta adalah...',
        [
          'Berani mencoba tanpa takut gagal',
          'Merasa sudah puas dengan keadaannya',
          'Percaya diri',
          'Siap membantu siapa pun yang membutuhkan',
        ],
        'B',
        'Cepat merasa puas menghambat seseorang untuk terus berlatih dan mengembangkan talentanya.',
        P
      ),
      makePg(
        pktViiId,
        25,
        'Kemampuan yang berbeda-beda, yang dimiliki manusia, yang membuat mereka unik satu sama lain merupakan...',
        ['Keinginan dirinya', 'Kehendak orang tua', 'Keinginan teman', 'Kehendak Allah'],
        'D',
        'Keberagaman kemampuan pada setiap pribadi terjadi atas kehendak dan kebijaksanaan Allah.',
        P
      ),
      makePg(
        pktViiId,
        26,
        'Laki-laki dan perempuan diciptakan oleh Allah berarti mereka mempunyai...',
        ['Martabat yang sama', 'Tugas yang sama', 'Fungsi yang sama', 'Anugerah yang sama'],
        'A',
        'Keduanya diciptakan secitra dengan Allah sehingga memiliki derajat dan martabat yang sederajat.',
        P
      ),
      makePg(
        pktViiId,
        27,
        'Yang menjadi pendidik yang pertama dan utama dalam keluarga adalah...',
        ['Saudara dan saudari', 'Orang tua', 'Keluarga terdekat', 'Para guru'],
        'B',
        'Orang tua memegang peran sebagai pendidik pertama dan utama bagi anak-anaknya dalam iman dan karakter.',
        P
      ),
      makePg(
        pktViiId,
        28,
        'Tanggung jawab anak sebagai pelajar di sekolah adalah...',
        [
          'Mendengar teman yang sedang ngobrol',
          'Mendengar pelajaran dengan tekun dan tenang',
          'Main games sembunyi-sembunyi',
          'Berdoa supaya dapat nilai plus',
        ],
        'B',
        'Pelajar bertanggung jawab mengikuti pembelajaran dengan tekun, tenang, dan penuh hormat.',
        P
      ),
      makePg(
        pktViiId,
        29,
        'Sebagai anggota Gereja dan masyarakat sebaiknya kita perlu...',
        [
          'Ikut menolong kalau dibutuhkan',
          'Mengulur-ngulur waktu dalam bekerja',
          'Tertutup pada kegiatan masyarakat lingkungan',
          'Ikut terlibat dalam hidup bersama',
        ],
        'D',
        'Umat Katolik dipanggil aktif terlibat membangun kehidupan bersama di Gereja maupun masyarakat.',
        P
      ),
      makePg(
        pktViiId,
        30,
        'Yang disebut sebagai keluarga adalah...',
        [
          'Orang tua, nenek dan paman',
          'Anak, nenek dan orang tua',
          'Bapak, Ibu dan anak',
          'Kakek, nenek, orang tua dan anak',
        ],
        'C',
        'Keluarga inti terdiri atas ayah (bapak), ibu, dan anak.',
        P
      ),
      makePg(
        pktViiId,
        31,
        'Hidup kita tidak terlepas dari peranan orang lain, oleh karena itu kita sebaiknya...',
        [
          'Berdoa untuk diri sendiri',
          'Rajin berdoa agar sehat',
          'Mensyukuri kehadiran orang lain',
          'Tidak perlu berteman',
        ],
        'C',
        'Kita patut bersyukur atas kehadiran dan peran sesama yang menopang kehidupan kita.',
        P
      ),
      makePg(
        pktViiId,
        32,
        'Fungsi sekolah bagi seorang siswa adalah...',
        ['Tempat bermain', 'Tempat istirahat', 'Tempat berkumpul', 'Tempat belajar'],
        'D',
        'Sekolah terutama berfungsi sebagai tempat belajar menimba ilmu dan membentuk karakter.',
        P
      ),
      makePg(
        pktViiId,
        33,
        'Doa yang diajarkan oleh Yesus adalah...',
        ['Doa Salam Maria', 'Doa Bapa Kami', 'Doa Kemuliaan', 'Doa permohonan'],
        'B',
        'Yesus secara langsung mengajarkan Doa Bapa Kami kepada para murid-Nya.',
        P
      ),
      makePg(
        pktViiId,
        34,
        'Dalam Gereja Katolik ada Perintah Allah. Berapa jumlahnya...',
        ['5 Perintah', '15 Perintah', '20 Perintah', '10 Perintah'],
        'D',
        'Dalam tradisi iman Katolik dikenal Sepuluh Perintah Allah (Dasatitah).',
        P
      ),
      makePg(
        pktViiId,
        35,
        'Orang Katolik menghormati Bunda Maria secara khusus pada bulan...',
        ['Mei dan Oktober', 'Januari dan Mei', 'Oktober dan Desember', 'Juni dan Juli'],
        'A',
        'Dalam tradisi Gereja Katolik, bulan Mei dikenal sebagai bulan Maria dan Oktober sebagai bulan Rosario.',
        P
      ),
      makePg(
        pktViiId,
        36,
        'Hari kelahiran Yesus Kristus dirayakan pada hari...',
        ['Paskah', 'Pentakosta', 'Natal', 'Epifani'],
        'C',
        'Hari Raya Natal memperingati kelahiran Yesus Kristus Sang Juru Selamat.',
        P
      ),
      makePg(
        pktViiId,
        37,
        'Allah menciptakan Hawa untuk menemani Adam. Hawa diciptakan dari tulang... Adam',
        ['Rusuk', 'Paha', 'Punggung', 'Kaki'],
        'A',
        'Dalam kisah penciptaan Kitab Kejadian, Hawa dibentuk dari tulang rusuk Adam.',
        P
      ),
      makePg(
        pktViiId,
        38,
        'Keterbatasan kelompok atau masyarakat mengubah pandangan dan kebiasaan disebut keterbatasan...',
        ['Sistem budaya', 'Psikologis', 'Intelektual', 'Fisik'],
        'A',
        'Hambatan yang berasal dari tradisi, kebiasaan, dan cara pandang kelompok termasuk keterbatasan sistem budaya.',
        P
      ),
      makePg(
        pktViiId,
        39,
        'Berikut yang bukan keterbatasan fisik yaitu...',
        ['Lambat berpikir', 'Buta', 'Tuli', 'Bisu'],
        'A',
        'Lambat berpikir tergolong keterbatasan intelektual/kognitif, bukan keterbatasan fisik.',
        P
      ),
      makePg(
        pktViiId,
        40,
        'Sebelum masa Natal kita memasuki masa adven. Apa arti adven...',
        ['Penantian', 'Memimpin', 'Menyelamatkan', 'Berwenang'],
        'A',
        'Adven (adventus) berarti kedatangan atau masa penantian penuh harap menyambut kedatangan Kristus.',
        P
      ),
    ],
    [pktViiiId]: [
      makePg(
        pktViiiId,
        1,
        'Yesus menyelamatkan semua orang, terutama bagi mereka yang...',
        ['Pandai dan terpelajar', 'Taat dan patuh', 'Miskin & menderita', 'Memiliki harta'],
        'C',
        'Dalam karya-Nya, Yesus memberi perhatian khusus kepada kaum miskin, lemah, dan menderita.',
        P
      ),
      makePg(
        pktViiiId,
        2,
        'Orang yang telah mengucapkan janji baptis dan dibaptis, berarti tanda dia sudah...',
        ['Pertobatan', 'Pengorbanan', 'Perjanjian', 'Kesuksesan'],
        'A',
        'Sakramen Baptis menandai pertobatan dan kelahiran baru sebagai murid Kristus.',
        P
      ),
      makePg(
        pktViiiId,
        3,
        'Malaikat berpesan kepada Maria agar anaknya nanti apabila sudah lahir...',
        [
          'Dipersembahkan kepada imam',
          'Diberi nama Yesus, dan menjadi penyelamat',
          'Supaya diberikan kepada Elisabeth',
          'Disatukan dengan Yohanes Pembaptis',
        ],
        'B',
        'Malaikat Gabriel menyampaikan agar anak itu dinamai Yesus karena Ia akan menyelamatkan umat-Nya.',
        P
      ),
      makePg(
        pktViiiId,
        4,
        'Dalam Perjanjian Lama, janji Allah ditandai dengan gejala alam berupa pelangi, yang mengisyaratkan...',
        [
          'Kekuasaan Allah yang luar biasa',
          'Allah mencintai manusia dan menginginkan manusia hidup selamat',
          'Adanya hubungan yang baik antara surga-bumi',
          'Adanya rahmat tersembunyi dalam diri Yesus',
        ],
        'B',
        'Pelangi setelah air bah zaman Nuh menjadi tanda kasih dan kesetiaan Allah menyelamatkan manusia.',
        P
      ),
      makePg(
        pktViiiId,
        5,
        'Orang yang mengikuti kehendak Allah sering menemukan... namun siapa yang bertahan akan diselamatkan',
        ['Dukungan', 'Pujian', 'Saudara', 'Risiko - cobaan'],
        'D',
        'Mengikuti kehendak Allah kerap menghadapi risiko dan cobaan, tetapi kesetiaan membawa keselamatan.',
        P
      ),
      makePg(
        pktViiiId,
        6,
        'Yesus menyebut kita sebagai sahabat-Nya apabila mau...',
        [
          'Berkorban untuk guru',
          'Melaksanakan kehendak Bapa',
          'Mendalami Injil',
          'Menghafal Kitab Suci',
        ],
        'B',
        'Yesus memanggil kita sahabat-Nya apabila kita setia melakukan perintah dan kehendak Bapa.',
        P
      ),
      makePg(
        pktViiiId,
        7,
        'Yesus pernah mewartakan bahwa diri-Nya adalah pemenuhan janji Allah yang diwartakan lewat perumpamaan tentang...',
        [
          'Domba yang hilang',
          'Garam dan terang dunia',
          'Seorang penabur',
          'Penggarap kebun anggur',
        ],
        'D',
        'Melalui perumpamaan penggarap kebun anggur, Yesus menegaskan perutusan Sang Putra sebagai pemenuhan janji Allah.',
        P
      ),
      makePg(
        pktViiiId,
        8,
        'Para nabi dipakai Allah untuk...',
        [
          'Menyampaikan Firman Allah',
          'Menyatukan Firman Allah',
          'Menyampaikan korban persembahan',
          'Mengajarkan hukum kemasyarakatan',
        ],
        'A',
        'Nabi adalah utusan Allah yang dipanggil menyampaikan sabda dan kehendak-Nya kepada umat.',
        P
      ),
      makePg(
        pktViiiId,
        9,
        'Janji Allah yang telah dimulai sejak zaman nabi terpenuhi dalam diri...',
        ['Santo dan Santa', 'Para Martir', 'Yesus Kristus', 'Bapa Bangsa'],
        'C',
        'Seluruh nubuat dan janji keselamatan Allah dalam Perjanjian Lama digenapi dalam diri Yesus Kristus.',
        P
      ),
      makePg(
        pktViiiId,
        10,
        'Inti dan pokok pewartaan dan tindakan Yesus adalah...',
        ['Kebahagiaan', 'Hidup enak', 'Kerajaan Allah', 'Surga'],
        'C',
        'Kerajaan Allah adalah pusat seluruh sabda, perumpamaan, dan mukjizat Yesus.',
        P
      ),
      makePg(
        pktViiiId,
        11,
        'Kerajaan Allah diperuntukkan bagi...',
        ['Orang benar', 'Para imam', 'Kaum miskin', 'Seluruh umat manusia'],
        'D',
        'Warta keselamatan Kerajaan Allah terbuka bagi semua orang tanpa terkecuali.',
        P
      ),
      makePg(
        pktViiiId,
        12,
        'Allah merajai hidup manusia untuk...',
        ['Berkuasa', 'Menyelamatkan manusia', 'Memimpin', 'Berwenang'],
        'B',
        'Kerajaan Allah berarti Allah hadir merajai hidup manusia untuk membawa keselamatan dan damai.',
        P
      ),
      makePg(
        pktViiiId,
        13,
        'Yesus menggunakan perumpamaan dengan maksud...',
        [
          'Menjadi lebih pintar',
          'Agar pewartaan dan ajaran-Nya mudah dimengerti',
          'Membuat cerita lebih seru',
          'Agar lebih menarik',
        ],
        'B',
        'Perumpamaan memakai kisah sehari-hari agar masyarakat mudah memahami makna Kerajaan Allah.',
        P
      ),
      makePg(
        pktViiiId,
        14,
        'Dasar dan motif Yesus mengadakan mukjizat...',
        [
          'Pembenaran',
          'Kekuasaan mutlak',
          'Kepuasan para murid',
          'Pemberitaan tentang Kerajaan Allah',
        ],
        'D',
        'Mukjizat Yesus merupakan tanda nyata kehadiran dan pewartaan Kerajaan Allah yang menyelamatkan.',
        P
      ),
      makePg(
        pktViiiId,
        15,
        'Orang yang baik dan benar apabila sudah berjanji, maka harus...',
        [
          'Menepati janjinya dengan baik dan penuh syukur',
          'Mencari korban untuk memenuhi janjinya',
          'Memikirkan dan merenungkan kebaikannya',
          'Menghapus apa yang sudah pernah diucapkan',
        ],
        'A',
        'Menepati janji menunjukkan kesetiaan dan tanggung jawab moral sebagai pengikut Kristus.',
        P
      ),
      makePg(
        pktViiiId,
        16,
        'Janji yang baik adalah janji yang diucapkan dengan serius, penuh kesadaran dan...',
        ['Sakral', 'Keramaian', 'Menegangkan', 'Hiruk pikuk'],
        'A',
        'Janji sejati diucapkan secara sadar, tulus, dan bersifat sakral di hadapan Tuhan dan sesama.',
        P
      ),
      makePg(
        pktViiiId,
        17,
        'Dalam Kitab Suci, janji Allah pada manusia telah dinubuatkan oleh...',
        ['Imam', 'Raja', 'Nabi-nabi', 'Hakim'],
        'C',
        'Para nabi dalam Perjanjian Lama menubuatkan kedatangan Mesias sebagai penggenapan janji Allah.',
        P
      ),
      makePg(
        pktViiiId,
        18,
        'Sebelum meninggalkan dunia, Tuhan Yesus telah berjanji akan memberikan sesuatu kepada para murid-Nya yaitu...',
        [
          'Sawah, ladang yang subur dan makmur',
          'Raja yang sangat memperhatikan rakyatnya',
          'Sahabat yang baik dan benar',
          'Roh Kudus sebagai pembimbing hidup manusia',
        ],
        'D',
        'Yesus menjanjikan pengutusan Roh Kudus (Penolong) untuk membimbing para murid-Nya.',
        P
      ),
      makePg(
        pktViiiId,
        19,
        'Pemenuhan janji Allah dalam diri Yesus ditulis dalam Kitab Suci...',
        ['Perjanjian Lama', '10 Perintah Allah', 'Perjanjian Baru', 'Hukum Taurat'],
        'C',
        'Karya penyelamatan dan penggenapan janji Allah dalam diri Yesus Kristus dicatat dalam Perjanjian Baru.',
        P
      ),
      makePg(
        pktViiiId,
        20,
        'Alasan Allah ingin solider dengan manusia adalah...',
        [
          'Dia ingin menguasai manusia',
          'Ingin menunjukkan kehebatan-Nya',
          'Allah memberikan kebebasan kepada manusia',
          'Ingin mengalami suka-duka seperti yang dialami manusia',
        ],
        'D',
        'Melalui inkarnasi Yesus, Allah solider dengan manusia dan turut merasakan suka-duka hidup manusia.',
        P
      ),
      makePg(
        pktViiiId,
        21,
        'Yesus memanggil murid-murid-Nya untuk...',
        [
          'Tinggal dan hidup bersama-Nya',
          'Mewartakan Sabda Tuhan',
          'Menyembuhkan orang sakit',
          'Merayakan hari sabat',
        ],
        'A',
        'Yesus memanggil para murid agar tinggal bersama-Nya sebelum diutus mewartakan Kabar Gembira.',
        P
      ),
      makePg(
        pktViiiId,
        22,
        'Tuhan memberikan talenta kepada setiap orang agar digunakan demi...',
        ['Kesenangan hati', 'Kemuliaan-Nya', 'Penebusan dosa', 'Kesenangannya sendiri'],
        'B',
        'Talenta dikembangkan untuk melayani sesama dan memuliakan nama Tuhan.',
        P
      ),
      makePg(
        pktViiiId,
        23,
        'Setiap orang dipanggil untuk mengabdi Tuhan secara khusus, yaitu dalam...',
        [
          'Dalam setiap pekerjaan mereka',
          'Dalam keluarga sendiri',
          'Dalam masyarakat',
          'Dalam diri sendiri',
        ],
        'A',
        'Setiap orang dapat mengabdi kepada Tuhan melalui kesetiaan dalam panggilan hidup dan pekerjaannya.',
        P
      ),
      makePg(
        pktViiiId,
        24,
        'Mengikuti Yesus berarti...',
        [
          'Percaya sepenuhnya kepada Dia yang memanggil kita',
          'Yakin bahwa panggilan itu sungguh mulia',
          'Siap untuk mengikuti-Nya melalui jalan salib – kemuliaan',
          'Mencontoh semangat Yesus selama hidup-Nya',
        ],
        'C',
        'Mengikuti Yesus menuntut kesediaan memanggul salib perjuangan menuju kemuliaan bersama-Nya.',
        P
      ),
      makePg(
        pktViiiId,
        25,
        'Mengikuti Yesus bukan semata-mata usaha manusia, melainkan...',
        [
          'Karya Roh Kristus yang membentuk orang beriman menurut Kristus',
          'Jasa orang tua kita',
          'Berkat ajaran guru agama yang telah kita terima',
          'Hasil dari Gereja berkat perayaan ekaristi',
        ],
        'A',
        'Iman dan kesetiaan mengikuti Yesus merupakan buah karya Roh Kudus dalam diri orang beriman.',
        P
      ),
      makePg(
        pktViiiId,
        26,
        'Mukjizat adalah perbuatan yang luar biasa. Alasan Tuhan Yesus membuat mukjizat adalah karena Tuhan Yesus...',
        ['Sungguh putera Maria', 'Adalah seorang malaikat', 'Seorang nabi', 'Sungguh Allah'],
        'D',
        'Kuasa mukjizat Yesus menyatakan keallahan-Nya bahwa Ia sungguh Allah yang penuh belas kasih.',
        P
      ),
      makePg(
        pktViiiId,
        27,
        'Allah menghendaki supaya manusia hidup dan selamat. Berita ini berlaku untuk...',
        [
          'Hanya umat keturunan Yahudi',
          'Semua keturunan dan keluarga Yesus',
          'Semua umat manusia tanpa pandang bulu',
          'Hanya umat kristiani saja',
        ],
        'C',
        'Keselamatan Allah bersifat universal bagi seluruh umat manusia tanpa memandang golongan.',
        P
      ),
      makePg(
        pktViiiId,
        28,
        'Yesus melukiskan Kerajaan Allah sebagai Bapa yang memerintah umat-Nya. Allah dianggap sebagai...',
        [
          'Hakim yang menguasai manusia',
          'Sebagai penguasa bangsa Israel',
          'Bapa yang selalu mencintai dan mengampuni',
          'Sebagai saudara Allah yang penuh kasih',
        ],
        'C',
        'Yesus memperkenalkan Allah sebagai Bapa (Abba) yang mahakasih dan selalu siap mengampuni.',
        P
      ),
      makePg(
        pktViiiId,
        29,
        'Setiap manusia menghendaki hidup selamat maka usaha yang hendaknya dilakukan manusia adalah...',
        [
          'Berusaha mencari harta demi keselamatan',
          'Bertobat sebagai manusia lemah dan berdosa',
          'Mengeluh saat jatuh',
          'Protes dan marah bila dihina orang lain',
        ],
        'B',
        'Langkah utama menanggapi tawaran keselamatan Allah adalah bertobat dan membarui diri.',
        P
      ),
      makePg(
        pktViiId,
        30,
        'Salah satu contoh teladan pimpinan yang melayani yang dilakukan Yesus adalah...',
        [
          'Membangkitkan orang mati',
          'Meredakan angin ribut',
          'Mengusir setan',
          'Mencuci kaki para rasul-Nya',
        ],
        'D',
        'Pada Perjamuan Malam Terakhir, Yesus membasuh kaki para murid sebagai teladan kepemimpinan yang melayani.',
        P
      ),
      makePg(
        pktViiiId,
        31,
        'Risiko perjuangan Yesus menegakkan nilai-nilai Kerajaan Allah adalah...',
        ['Derita dan salib', 'Pembunuhan', 'Peperangan', 'Penganiayaan'],
        'A',
        'Kesetiaan Yesus mewartakan Kerajaan Allah harus ditempuh lewat jalan penderitaan dan wafat di kayu salib.',
        P
      ),
      makePg(
        pktViiiId,
        32,
        'Tuhan Yesus pernah menyembuhkan mata orang buta. Apakah profesi orang buta tersebut?',
        ['PNS', 'Seorang gelandangan', 'Pelajar', 'Pegawai Bait Allah'],
        'B',
        'Bartimeus, orang buta yang disembuhkan Yesus di Yerikho, hidup sebagai pengemis/gelandangan di pinggir jalan.',
        P
      ),
      makePg(
        pktViiiId,
        33,
        'Cinta Bunda Maria kepada Puteranya sungguh luar biasa. Salah satu bukti cinta Bunda Maria tersebut adalah...',
        [
          'Marah kepada para rasul saat Yesus diadili',
          'Marah kepada Pontius Pilatus saat Yesus dihukum',
          'Marah kepada Yusuf dari Arimatea',
          'Mengikuti Yesus dalam jalan salib-Nya',
        ],
        'D',
        'Bunda Maria setia mendampingi Yesus di sepanjang jalan salib hingga berdiri di bawah kaki salib-Nya.',
        P
      ),
      makePg(
        pktViiiId,
        34,
        'Berikut adalah contoh pengalaman kemanusiaan Yesus seperti yang dialami semua manusia, yaitu...',
        [
          'Mampu membuat mukjizat yang luar biasa',
          'Lahir dari seorang ibu, bertumbuh dan berkembang',
          'Lahir atas kuasa Roh Kudus',
          'Menguasai dunia dan menebus manusia',
        ],
        'B',
        'Sebagai manusia sejati, Yesus lahir dari rahim Bunda Maria, bertumbuh, dan berkembang seperti manusia lainnya.',
        P
      ),
      makePg(
        pktViiiId,
        35,
        'Allah menciptakan laki-laki dan perempuan adalah sederajat. Tetapi menurut paham Yahudi, perempuan punya kedudukan...',
        [
          'Tidak diperhitungkan dalam kehidupan',
          'Dijunjung tinggi',
          'Lebih tinggi dibandingkan dengan laki-laki',
          'Menguasai laki-laki',
        ],
        'A',
        'Dalam budaya patriarki Yahudi kala itu, kedudukan perempuan kerap dinomorduakan dan kurang diperhitungkan.',
        P
      ),
      makePg(
        pktViiiId,
        36,
        'Yesus Kristus adalah 100% Allah dan sekaligus 100% manusia. Salah satu ciri ke-Allah-an Yesus adalah...',
        [
          'Makan bersama para murid-Nya',
          'Membangkitkan Lazarus yang sudah mati',
          'Menangis saat Lazarus mati',
          'Sedih saat mau ditangkap di taman Getzemani',
        ],
        'B',
        'Membangkitkan Lazarus dari kematian membuktikan kuasa ilahi Yesus sebagai Allah.',
        P
      ),
      makePg(
        pktViiiId,
        37,
        'Kerajaan Allah adalah karunia dari Allah secara cuma-cuma. Maka sikap manusia sebaiknya...',
        [
          'Memperjuangkan dan mengembangkan nilai yang paling tinggi',
          'Menerima apa saja secara pasrah',
          'Berusaha untuk menjadi orang sukses',
          'Menguasai sesama yang lemah',
        ],
        'A',
        'Karunia Kerajaan Allah ditanggapi dengan aktif memperjuangkan nilai kasih, keadilan, dan damai.',
        P
      ),
      makePg(
        pktViiiId,
        38,
        'Kerajaan Allah merupakan sesuatu yang sangat berharga. Yesus mengumpamakannya dengan...',
        ['Anak yang hilang', 'Harta terpendam', 'Domba yang hilang', 'Dirham yang hilang'],
        'B',
        'Dalam perumpamaan harta terpendam di ladang, Kerajaan Allah digambarkan lebih berharga dari segalanya.',
        P
      ),
      makePg(
        pktViiiId,
        39,
        'Allah mewahyukan diri-Nya melalui Putera-Nya yang tercinta. Maka sikap kita terhadap kebaikan Tuhan adalah...',
        [
          'Membiarkan karena merupakan rahasia Allah',
          'Menanggapi dengan iman sepenuh hati',
          'Belajar teologi yang benar',
          'Rajin ke Gereja',
        ],
        'B',
        'Wahyu Allah ditanggapi dengan penyerahan diri dan iman yang teguh sepenuh hati.',
        P
      ),
      makePg(
        pktViiiId,
        40,
        'Tempat Yesus disalibkan bernama...',
        ['Gunung Muria', 'Bukit Golgota', 'Gunung Sinai', 'Gunung Kelud'],
        'B',
        'Yesus disalibkan di Bukit Golgota (tempat tengkorak) di luar tembok Yerusalem.',
        P
      ),
    ],
    [pktIxId]: [
      makePg(
        pktIxId,
        1,
        'Menurut ajaran Gereja, yang menjadi sumber keselamatan sejati adalah...',
        ['Allah Tri Tunggal', 'Para nabi', 'Iptek', 'Harta yang melimpah'],
        'A',
        'Sumber keselamatan sejati dalam iman Katolik berasal dari Allah Tritunggal Mahakudus.',
        P
      ),
      makePg(
        pktIxId,
        2,
        'Allah sungguh sayang pada umat manusia dan menganugerahkan keselamatan yang bersifat...',
        ['Barter', 'Kontrak', 'Cuma-cuma', 'Balas jasa'],
        'C',
        'Keselamatan adalah rahmat dan kasih karunia Allah yang diberikan secara cuma-cuma (gratis).',
        P
      ),
      makePg(
        pktIxId,
        3,
        'Allah menganugerahkan keselamatan kepada semua orang tanpa pandang bulu..., maksudnya adalah...',
        [
          'Hanya untuk orang yang dikasihi-Nya saja',
          'Semua orang tanpa pilih kasih',
          'Orang yang rajin bekerja',
          'Orang yang baik dan suci',
        ],
        'B',
        'Kasih keselamatan Allah berlaku universal bagi semua orang tanpa membeda-bedakan.',
        P
      ),
      makePg(
        pktIxId,
        4,
        'Siapakah yang diutus Allah untuk menyelamatkan manusia...',
        ['Yesus Kristus', 'Petrus', 'Maria', 'Yusuf'],
        'A',
        'Allah mengutus Putra Tunggal-Nya, Yesus Kristus, sebagai Juru Selamat umat manusia.',
        P
      ),
      makePg(
        pktIxId,
        5,
        'Hal yang paling didambakan manusia dari Allah adalah...',
        ['Kehebatan', 'Kekuatan', 'Keselamatan', 'Kemakmuran'],
        'C',
        'Kerinduan terdalam manusia sebagai makhluk beriman adalah memperoleh keselamatan dari Allah.',
        P
      ),
      makePg(
        pktIxId,
        6,
        'Bukti manusia menanggapi tawaran keselamatan dari Allah tampak dalam usaha...',
        [
          'Mau mengikuti dan melaksanakan ajaran Yesus Kristus',
          'Rela belajar agama yang ada',
          'Banyak memiliki ilmu pengetahuan',
          'Memahami budi pekerti dengan baik',
        ],
        'A',
        'Tanggapan iman diwujudkan melalui kesetiaan mengikuti teladan dan ajaran Yesus Kristus.',
        P
      ),
      makePg(
        pktIxId,
        7,
        'Secara khusus, menurut Kitab Suci, siapakah ciptaan Allah yang mendapatkan tawaran tentang keselamatan hidup?...',
        ['Orang Yahudi', 'Orang Kristen', 'Orang Katolik', 'Semua orang di dunia'],
        'A',
        'Sesuai kunci jawaban pada naskah soal guru (A).',
        P
      ),
      makePg(
        pktIxId,
        8,
        'Ungkapan yang benar sebagai orang beriman dalam menanggapi undangan keselamatan Allah adalah...',
        [
          'Menyediakan hidangan yang disukai Allah',
          'Menjual harta dan menyerahkan ke departemen sosial',
          'Berdoa dengan penuh rasa syukur dan terima kasih atas keselamatan Allah',
          'Selalu bertindak simpati terhadap sesama yang kesulitan',
        ],
        'C',
        'Orang beriman menanggapi anugerah keselamatan dengan doa syukur yang tulus kepada Allah.',
        P
      ),
      makePg(
        pktIxId,
        9,
        'Tindakan menolong orang lain atau sesama akan bermanfaat jika didasari oleh...',
        [
          'Sikap pamrih, mengharapkan balasan jika suatu saat dibutuhkan',
          'Kesadaran dari dalam diri untuk berbuat baik bagi orang lain',
          'Balas jasa, supaya tidak ada beban',
          'Supaya mendapat pahala yang berlimpah dari Allah',
        ],
        'B',
        'Pertolongan yang tulus lahir dari kesadaran hati mengasihi sesama tanpa pamrih.',
        P
      ),
      makePg(
        pktIxId,
        10,
        'Keselamatan yang ditawarkan Allah akan berlangsung sampai dengan...',
        ['Wafatnya Yesus', 'Terbentuknya Gereja', 'Turunnya Roh Kudus', 'Akhir zaman'],
        'D',
        'Karya penyelamatan Allah terus berlangsung sepanjang sejarah hingga akhir zaman.',
        P
      ),
      makePg(
        pktIxId,
        11,
        'Keselamatan adalah anugerah Allah yang didambakan setiap manusia. Mengapa?...',
        [
          'Supaya bersatu dengan Allah yang penuh kedamaian',
          'Supaya hidup enak, tidak perlu lagi bekerja keras',
          'Supaya menjadi manusia yang hebat, sakti dan adidaya',
          'Tidak mengalami kematian dunia',
        ],
        'A',
        'Puncak keselamatan sejati adalah persatuan abadi dengan Allah dalam damai sukacita.',
        P
      ),
      makePg(
        pktIxId,
        12,
        'Dalam karya keselamatan, siapakah pribadi yang dipakai Allah untuk mewahyukan diri-Nya kepada manusia?...',
        ['Yohanes Pembaptis', 'Bunda Maria', 'Yesus Kristus Tuhan', 'Para rasul'],
        'C',
        'Yesus Kristus adalah kepenuhan wahyu Allah yang menyatakan kasih Bapa kepada manusia.',
        P
      ),
      makePg(
        pktIxId,
        13,
        'Dalam kehidupan bersama, Gereja menghargai setiap agama dan perbedaan. Tetapi Gereja tetap mewartakan bahwa...',
        [
          'Gereja yang baik dan benar hanya satu, yaitu Katolik',
          'Memberi bantuan kepada semua orang yang membutuhkan',
          'Yesus Kristus adalah jalan, kebenaran dan hidup',
          'Mengusahakan kesucian hidup yang layak',
        ],
        'C',
        'Sambil menghargai agama lain, Gereja setia mewartakan imannya akan Kristus sebagai jalan, kebenaran, dan hidup.',
        P
      ),
      makePg(
        pktIxId,
        14,
        'Sila pertama Pancasila, Ketuhanan Yang Maha Esa, menunjukkan bahwa negara memberi kebebasan kepada warganya untuk...',
        [
          'Membangun tempat ibadah salah satu agama saja',
          'Memberi kebebasan kepada setiap pemeluk agama untuk beribadah sesuai dengan agama dan kepercayaannya',
          'Menyatukan semua keyakinan yang ada',
          'Beribadah harus seizin pemerintah',
        ],
        'B',
        'Negara menjamin kemerdekaan tiap warga negara memeluk dan beribadah menurut agama serta kepercayaannya.',
        P
      ),
      makePg(
        pktIxId,
        15,
        'Semua penganut agama menghendaki hidup dalam situasi damai, tenteram dan membahagiakan. Oleh karena itu semua penganut agama harus mengedepankan...',
        [
          'Menyatukan semua agama menjadi satu saja',
          'Masing-masing agama saling mengorbankan keyakinannya',
          'Semua manusia wajib menghormati perbedaan yang ada',
          'Rajin melaksanakan ibadah agamanya masing-masing',
        ],
        'C',
        'Kerukunan hidup beragama terbangun bila setiap umat saling menghormati perbedaan keyakinan.',
        P
      ),
      makePg(
        pktIxId,
        16,
        'Ciptaan Allah yang segambar dan secitra dengan Allah adalah...',
        ['Tumbuh-tumbuhan', 'Orang hutan', 'Kingkong', 'Manusia'],
        'D',
        'Hanya manusia yang diciptakan menurut gambar dan rupa (citra) Allah.',
        P
      ),
      makePg(
        pktIxId,
        17,
        'Hubungan yang perlu dibangun dalam rangka toleransi antarumat beragama adalah hubungan yang...',
        [
          'Hubungan yang harmonis dengan Tuhan dan sesama',
          'Hubungan antara imam dengan umatnya',
          'Hubungan antar mereka yang memiliki keyakinan yang sama',
          'Hubungan dengan para nabi dan para rasul',
        ],
        'A',
        'Toleransi terwujud melalui relasi yang harmonis kepada Tuhan dan sesama manusia tanpa memandang agama.',
        P
      ),
      makePg(
        pktIxId,
        18,
        'Yesus memilih dari para pengikut-Nya menjadi para rasul sebanyak...',
        ['11 orang', '12 orang', '13 orang', '14 orang'],
        'B',
        'Yesus memilih dua belas rasul untuk menjadi saksi-saksi pewartaan-Nya.',
        P
      ),
      makePg(
        pktIxId,
        19,
        'Sumber keselamatan bagi orang Katolik adalah...',
        ['Yesus Kristus', 'Brahmana', 'Nabi Muhammad', 'Petrus'],
        'A',
        'Bagi umat Katolik, Yesus Kristus adalah Tuhan dan Juru Selamat sumber keselamatan.',
        P
      ),
      makePg(
        pktIxId,
        20,
        'Ketika membawa bangsa Israel menuju tanah terjanji, nabi Musa digantikan oleh...',
        ['Nabi Yesaya', 'Nabi Amos', 'Nabi Nuh', 'Nabi Yosua'],
        'D',
        'Yosua meneruskan kepemimpinan Musa membawa bangsa Israel memasuki Tanah Terjanji.',
        P
      ),
      makePg(
        pktIxId,
        21,
        'Sikap Yesus dalam hidup beragama menurut Kitab Suci adalah...',
        [
          'Menantang hukum Taurat',
          'Menyelamatkan orang benar',
          'Bergaul dengan siapa saja tanpa melihat latar belakang agamanya',
          'Meniadakan hukum Taurat',
        ],
        'C',
        'Yesus terbuka bersahabat dan menolong semua orang tanpa membedakan suku maupun latar belakangnya.',
        P
      ),
      makePg(
        pktIxId,
        22,
        'Hidup beragama menurut orang Farisi dan ahli-ahli Taurat adalah...',
        [
          'Menjalankan Perintah Allah',
          'Menjalankan hukum kasih',
          'Melaksanakan aturan-aturan dalam hukum Taurat dengan ketat',
          'Mementingkan rasa kemanusiaan',
        ],
        'C',
        'Kaum Farisi dan ahli Taurat menekankan pelaksanaan aturan lahiriah hukum Taurat secara sangat ketat.',
        P
      ),
      makePg(
        pktIxId,
        23,
        'Berapa jumlah KTP yang dibutuhkan untuk mendirikan rumah ibadah di suatu wilayah...',
        ['70', '80', '90', '100'],
        'C',
        'Sesuai Peraturan Bersama Menteri, pendirian rumah ibadah mensyaratkan daftar nama dan KTP pengguna paling sedikit 90 orang.',
        P
      ),
      makePg(
        pktIxId,
        24,
        'Paham yang menganggap bahwa agamanya yang paling benar adalah...',
        ['Liberalisme', 'Fanatisme', 'Proselitisme', 'Idealisme'],
        'B',
        'Fanatisme sempit memandang keyakinan sendiri paling benar sambil menutup diri terhadap toleransi.',
        P
      ),
      makePg(
        pktIxId,
        25,
        'Segala sesuatu yang wajib diberikan kepada seseorang berdasarkan martabatnya sebagai manusia disebut...',
        ['Hak', 'Aturan', 'Kewajiban', 'Sumbangan'],
        'A',
        'Hak asasi adalah sesuatu yang layak diterima dan dihormati pada setiap manusia sesuai martabatnya.',
        P
      ),
      makePg(
        pktIxId,
        26,
        'Segala sesuatu yang dibebankan kepada seseorang untuk dilaksanakan disebut...',
        ['Hak', 'Kewajiban', 'Aturan', 'Sumbangan'],
        'B',
        'Kewajiban adalah tugas atau beban tanggung jawab yang harus dilaksanakan seseorang.',
        P
      ),
      makePg(
        pktIxId,
        27,
        'Sifat yang ditimbulkan oleh sikap yang jujur adalah...',
        ['Fanatisme', 'Egoisme', 'Iman yang teguh', 'Damai sejahtera'],
        'D',
        'Kejujuran menghadirkan ketenangan hati, saling percaya, dan damai sejahtera dalam hidup bersama.',
        P
      ),
      makePg(
        pktIxId,
        28,
        'Adil artinya...',
        [
          'Tidak berpegang pada kebenaran',
          'Tidak menutupi kesalahan',
          'Tidak berat sebelah',
          'Berpegang pada hukum',
        ],
        'C',
        'Adil berarti tidak memihak atau tidak berat sebelah serta memberikan sesuai porsi dan haknya.',
        P
      ),
      makePg(
        pktIxId,
        29,
        'Pandangan Gereja tentang beragama dan hidup beragama tertuang dalam dokumen ajaran Gereja yang bernama...',
        [
          'Nostra Aetate',
          'Sacrosanctum Consilium',
          'Gaudium et Spes',
          'Populorum Progressio',
        ],
        'A',
        'Deklarasi Nostra Aetate (Konsili Vatikan II) membahas hubungan Gereja dengan agama-agama bukan Kristen.',
        P
      ),
      makePg(
        pktIxId,
        30,
        'Ajaran, sistem yang mengatur tata keimanan dan peribadatan kepada Tuhan Yang Maha Kuasa serta tata kaidah yang berhubungan dengan pergaulan manusia dan manusia serta lingkungan merupakan definisi dari...',
        ['Wahyu', 'Agama', 'Iman', 'Religi'],
        'B',
        'Agama mencakup sistem tata keimanan, peribadatan kepada Tuhan, serta tata kaidah hubungan antarsesama dan lingkungan.',
        P
      ),
      makePg(
        pktIxId,
        31,
        'Menurut rasul Yakobus, beriman tidak cukup hanya menjadi pendengar saja. Maksud ungkapan rasul Yakobus tersebut adalah...',
        [
          'Iman harus diwujudkan dalam kehidupan konkret',
          'Iman tidak cukup hanya didengarkan sendiri, tetapi disebarluaskan',
          'Iman yang benar harus mendengarkan suara hati',
          'Orang harus belajar mendengarkan suara hati agar imannya teguh',
        ],
        'A',
        'Rasul Yakobus menegaskan bahwa iman tanpa perbuatan nyata pada hakikatnya adalah mati.',
        P
      ),
      makePg(
        pktIxId,
        32,
        'Kita dipanggil menjadi murid Tuhan Yesus. Sebagai murid, pribadi siapakah yang perlu kita teladani?...',
        ['Tuhan Yesus', 'Murid Tuhan Yesus', 'Para rasul', 'Para uskup'],
        'A',
        'Tuhan Yesus Kristus adalah Guru dan teladan utama yang diikuti oleh setiap murid-Nya.',
        P
      ),
      makePg(
        pktIxId,
        33,
        'Setiap orang memiliki persoalan masing-masing. Sebagai orang beriman, sikap kita saat menghadapi persoalan adalah...',
        [
          'Berserah pada Tuhan dan berjuang semaksimal mungkin',
          'Mencari bantuan pada orang pintar',
          'Menghindari setiap masalah',
          'Melaporkan semua persoalan ke aparat kepolisian',
        ],
        'A',
        'Orang beriman menghadapi cobaan dengan berdoa berserah kepada Tuhan disertai usaha maksimal.',
        P
      ),
      makePg(
        pktIxId,
        34,
        'Allah adalah Allah yang Maha Rahim. Ketika manusia berbuat dosa, Allah selalu memberikan...',
        [
          'Hukuman yang setimpal atas perbuatan manusia',
          'Mengirim utusan untuk mengingatkan manusia',
          'Tidak peduli dengan dosa dan kesalahan manusia',
          'Menawarkan pengampunan dan keselamatan dengan cara bertobat',
        ],
        'D',
        'Allah yang Maharahim senantiasa mengampuni dan menyelamatkan pendosa yang mau bertobat.',
        P
      ),
      makePg(
        pktIxId,
        35,
        'Iman memiliki dimensi personal dan sosial. Yang dimaksud dengan dimensi personal adalah...',
        [
          'Urusan iman kita tidak boleh dicampuri orang lain',
          'Iman adalah hubungan pribadi dengan Allah',
          'Iman berhubungan dengan pribadi kita dengan orang lain',
          'Iman adalah urusan saya dengan agama',
        ],
        'B',
        'Dimensi personal iman merujuk pada relasi batin yang akrab antara pribadi manusia dan Allah.',
        P
      ),
      makePg(
        pktIxId,
        36,
        'Menurut iman Katolik, yang dikehendaki Allah terhadap hidup manusia adalah...',
        [
          'Setiap hari, hidup manusia bahagia',
          'Semua orang hidup selamat',
          'Semua orang harus beragama Katolik',
          'Semua orang harus pergi ke tempat ibadah',
        ],
        'B',
        'Kehendak luhur Allah bagi seluruh ciptaan-Nya adalah agar semua manusia beroleh keselamatan.',
        P
      ),
      makePg(
        pktIxId,
        37,
        'Fungsi hutan bagi kehidupan dunia adalah bagaikan... dunia',
        ['Perut', 'Jantung', 'Paru-paru', 'Mata'],
        'C',
        'Hutan menghasilkan oksigen dan menyerap karbon dioksida sehingga disebut paru-paru dunia.',
        P
      ),
      makePg(
        pktIxId,
        38,
        'Sebagai orang beriman, melestarikan hutan berarti...',
        [
          'Pengabdian pada Tuhan',
          'Penyerahan diri pada Tuhan',
          'Berpasrah pada Tuhan',
          'Mengaku Tuhan adalah baik',
        ],
        'A',
        'Menjaga dan melestarikan alam ciptaan merupakan wujud pengabdian dan syukur kepada Tuhan Sang Pencipta.',
        P
      ),
      makePg(
        pktIxId,
        39,
        'Mengapa manusia tidak bisa dipisahkan dari alam... karena',
        [
          'Manusia dilahirkan dari alam',
          'Alam selalu membutuhkan manusia',
          'Alam merupakan bagian dari hidup manusia',
          'Manusia merupakan bagian dari alam',
        ],
        'D',
        'Manusia hidup, bernapas, dan bergantung pada alam sebagai bagian integral dari ciptaan-Nya.',
        P
      ),
      makePg(
        pktIxId,
        40,
        'Berkaitan dengan alam, pencemaran lingkungan digolongkan ke dalam tiga bentuk pencemaran, yaitu...',
        [
          'Udara, tanah dan nama baik',
          'Udara, tanah dan air',
          'Udara, pikiran dan air',
          'Nama baik, pohon dan udara',
        ],
        'B',
        'Tiga jenis utama pencemaran lingkungan fisik adalah pencemaran udara, tanah, dan air.',
        P
      ),
    ],
    [bigIxId]: (() => {
      const orangutanText =
        'Read the text carefully!\n\nOrangutans\nOrangutans are great apes that live in the tropical rainforests of Sumatra and Borneo in Indonesia. The name "orangutan" comes from the Malay words orang (person) and hutan (forest), meaning "person of the forest".\nThere are two species of orangutan: the Bornean orangutan (Pongo pygmaeus) and the Sumatran orangutan (Pongo abelii). Orangutans have reddish-brown hair and long, strong arms, which they use to swing from tree to tree in their arboreal habitat. Unlike monkeys, they do not have tails.\nAdult males are much larger than females, with males weighing over 100 kilograms and reaching up to 150 centimeters in height, while females weigh about 40 kilograms and are around 120 centimeters tall. Orangutans live in small family groups in the trees, building nests for sleeping. Their diet primarily consists of fruits but also includes insects, honey, bird eggs, bark, and plants.\nOrangutans are an endangered species. Their numbers are declining due to deforestation and the loss of their rainforest habitat.';
      const cendrawasihText =
        'Fill in the blanks to complete the paragraph!\n\nCendrawasih also known as (13) ... is one of the most beautiful birds in the world. People admire this bird because of its amazing (14) ... Cendrawasih comes in many types and sizes, the smallest one is the king bird of paradise while (15) ... one is the Curl-Crested Manucode. It is an (16) ... It eats fruits and small animals such as insects. Sadly, Cendrawasih has been (17) ... for many years because of its beautiful feathers.';
      const kangarooDialogue =
        'Read the conversation carefully!\n\nBasuki : Hey Sabeni, did you know that Indonesia also has kangaroos?\nSabeni : Really? I thought kangaroos only lived in Australia.\nBasuki : Most kangaroos do live in Australia, especially the red kangaroo, which is the largest species. But in Papua, Indonesia, there are tree kangaroos.\nSabeni : Oh, I see. What makes tree kangaroos different from the Australian ones?\nBasuki : Tree kangaroos are smaller and have stronger fore-limbs to help them climb. They spend a lot of time in the trees, eating leaves and fruits.\nSabeni : That\'s interesting! Meanwhile, Australian kangaroos live on open grasslands and feed mainly on grass, right?\nBasuki : Yes, exactly. Australian kangaroos are much larger, and they use their powerful hind legs to hop quickly across long distances. They also live in groups called mobs.\nSabeni : Do tree kangaroos also live in groups?\nBasuki : Not really. Tree kangaroos are more solitary and often live alone or in small numbers.';
      const holidayText =
        'Read the text carefully!\n\nLast school holiday was one of the most enjoyable times I have ever had. I spent a week visiting my grandparents in Yogyakarta with my family. We left home early in the morning and drove for about seven hours. The trip was long, but the view along the way was beautiful, with green rice fields and small villages.\nWhen we arrived, my grandparents were very happy to see us. The next day, we visited some famous places in Yogyakarta, such as Malioboro Street and Prambanan Temple. I bought some souvenirs and tried local foods like gudeg and bakpia. Everything was delicious!\nOne of the most exciting parts of the trip was when we went to Parangtritis Beach. My brother and I played on the sand and took pictures of the sunset. The sky looked so amazing that evening.\nAt night, we usually gathered with my grandparents, talked, and shared stories. I really enjoyed spending time with them because I don\'t see them very often.\nWhen the holiday ended, I felt a little sad, but also grateful. I learned how important family time is and how beautiful Indonesia\'s culture can be. It was a simple yet unforgettable holiday.';
      const elephantDialogue =
        'Read the dialogue carefully!\n\nMarcel : Hi, Nathalie! Did you finish the assignment about endangered animals?\nNathalie : Hi, Marcel! Yes, I chose the Sumatran Elephant. Did you choose the same animal?\nMarcel : Yes, I did! The Sumatran Elephant is really interesting. How would you describe it?\nNathalie : Well, the Sumatran Elephant is smaller than other Asian elephants. It has smaller ears and a shorter trunk.\nMarcel : True. I also read that its skin is grey and has little hair on it.\nNathalie : Yes, and its tusks are usually shorter, especially the females. Some female elephants even don\'t have tusks at all.\nMarcel : That\'s right. They live in the forests of Sumatra, but sadly their habitat is getting smaller.\nNathalie : I know. Many forests are being cut down, so the elephants lose their homes.\nMarcel : That\'s why the Sumatran Elephant is now considered critically endangered.\nNathalie : We really need to protect them. I hope more people learn about this.\nMarcel : Me too. If we don\'t protect them now, they might disappear forever.\nNathalie : Exactly. We should raise awareness and support conservation programs.';

      return [
        makePg(
          bigIxId,
          1,
          `${orangutanText}\n\nWhere do Orangutans live?`,
          ['Africa and Asia', 'Sumatra and Borneo', 'Australia and New Zealand', 'South America'],
          'B',
          'Paragraf pertama menyatakan bahwa orangutan hidup di hutan hujan tropis Sumatra dan Kalimantan (Borneo), Indonesia.',
          P
        ),
        makePg(
          bigIxId,
          2,
          `${orangutanText}\n\nWhat does the word "orangutan" mean?`,
          ['"Animal of the jungle"', '"Forest monkey"', '"Person of the forest"', '"Tree dweller"'],
          'C',
          'Berdasarkan teks, kata "orangutan" berasal dari bahasa Melayu orang dan hutan yang berarti "person of the forest".',
          P
        ),
        makePg(
          bigIxId,
          3,
          `${orangutanText}\n\nWhich of the following are the food that Orangutans eat?`,
          ['Fish and seeds', 'Meat and nuts', 'Fruits and honey', 'Leaves and roots'],
          'C',
          'Teks menyebutkan makanan utama orangutan adalah buah-buahan (fruits), serta serangga, madu (honey), telur burung, kulit kayu, dan tumbuhan.',
          P
        ),
        makePg(
          bigIxId,
          4,
          `${orangutanText}\n\nHow do orangutans move in the trees?`,
          [
            'By jumping from branch to branch',
            'By swimming between trees',
            'By using their strong arms to swing',
            'By flying from tree to tree',
          ],
          'C',
          'Paragraf kedua menjelaskan bahwa orangutan memiliki lengan panjang dan kuat untuk berayun (swing) dari satu pohon ke pohon lain.',
          P
        ),
        makePg(
          bigIxId,
          5,
          `${orangutanText}\n\nIn terms of behaviour, orangutans are "solitary" compared with other apes.\nThe word "solitary" means ...`,
          ['Living alone', 'More dominant', 'More social', 'Stay together'],
          'A',
          'Kata "solitary" berarti menyendiri atau hidup sendiri (living alone).',
          P
        ),
        makePg(
          bigIxId,
          6,
          '1. Large nose\n2. Change color\n3. Reddish-brown fur\n4. Excellent swimmer\n5. Sea creature\n\nEverything about Bekantan are shown numbers ...',
          ['1 - 2 - 3', '2 - 3 - 4', '1 - 3 - 4', '1 - 3 - 5'],
          'C',
          'Ciri khas bekantan adalah berhidung besar (1), berbulu cokelat kemerahan (3), dan perenang yang andal (4).',
          P
        ),
        makePg(
          bigIxId,
          7,
          'She bought a delicious chocolate cake.\nWhich one is noun phrase?',
          ['Cake', 'She bought', 'Delicious chocolate', 'Chocolate cake'],
          'D',
          '"Chocolate cake" adalah frasa nomina (noun phrase) dengan kata benda utama "cake" yang dimodifikasi oleh "chocolate".',
          P
        ),
        makePg(
          bigIxId,
          8,
          'The generic structure of Report Text is ...',
          [
            'Orientation and complication',
            'General classification and introduction',
            'Description and orientation',
            'General classification and description',
          ],
          'D',
          'Struktur umum (generic structure) dari Report Text adalah General Classification diikuti oleh Description.',
          P
        ),
        makePg(
          bigIxId,
          9,
          '... old book on the shelf.\nThe suitable determiner for the sentence above is ...',
          ['A', 'An', 'Some', 'Many'],
          'B',
          'Kata "old" diawali bunyi vokal dan merujuk pada benda tunggal ("book"), sehingga determiner yang tepat adalah "An".',
          P
        ),
        makePg(
          bigIxId,
          10,
          'Which of the following is a correct noun phrase?',
          [
            'The color bird beautiful',
            'A beautiful tropical bird',
            'A bird tropical beautiful',
            'Tropical a beautiful bird',
          ],
          'B',
          'Urutan kata sifat dan kata benda dalam bahasa Inggris yang benar adalah determiner + opinion + origin/type + noun: "A beautiful tropical bird".',
          P
        ),
        makePg(
          bigIxId,
          11,
          'Which of the following a correct noun phrase?',
          ['Hot tea', 'Skin white', 'Bag big', 'Chair brown'],
          'A',
          'Dalam bahasa Inggris, kata sifat (adjective) diletakkan sebelum kata benda (noun), sehingga "Hot tea" yang benar.',
          P
        ),
        makePg(
          bigIxId,
          12,
          'She is wearing ... in the party.',
          ['a dress beautiful', 'a beautiful dress', 'beautiful a dress', 'dress a beautiful'],
          'B',
          'Susunan noun phrase yang benar adalah article ("a") + adjective ("beautiful") + noun ("dress").',
          P
        ),
        makePg(
          bigIxId,
          13,
          `${cendrawasihText}\n\nChoose the best answer to fill blank number (13)!`,
          ['The Bird of Garden', 'The Bird of City', 'The Bird of Paradise', 'The Bird of Jungle'],
          'C',
          'Burung cenderawasih dikenal secara internasional sebagai "The Bird of Paradise".',
          P
        ),
        makePg(
          bigIxId,
          14,
          `${cendrawasihText}\n\nChoose the best answer to fill blank number (14)!`,
          ['feathers', 'fur', 'skin', 'scale'],
          'A',
          'Burung memiliki bulu yang disebut "feathers" (sedangkan "fur" untuk mamalia berbulu).',
          P
        ),
        makePg(
          bigIxId,
          15,
          `${cendrawasihText}\n\nChoose the best answer to fill blank number (15)!`,
          ['the longest', 'the shortest', 'the widest', 'the largest'],
          'D',
          'Konteks kalimat membandingkan "the smallest one" dengan lawannya yaitu "the largest" (yang terbesar).',
          P
        ),
        makePg(
          bigIxId,
          16,
          `${cendrawasihText}\n\nChoose the best answer to fill blank number (16)!`,
          ['omnivore', 'herbivore', 'carnivore', 'drugstore'],
          'A',
          'Karena memakan buah-buahan dan hewan kecil seperti serangga, burung ini tergolong pemakan segala ("omnivore").',
          P
        ),
        makePg(
          bigIxId,
          17,
          `${cendrawasihText}\n\nChoose the best answer to fill blank number (17)!`,
          ['protected', 'hunted', 'collected', 'painted'],
          'B',
          'Kata "Sadly" menandakan hal negatif, yaitu cenderawasih telah lama diburu ("hunted") karena keindahan bulunya.',
          P
        ),
        makePg(
          bigIxId,
          18,
          'A place where birds lay eggs is a ...',
          ['shelter', 'ponds', 'home', 'nest'],
          'D',
          'Tempat burung bertelur adalah sarang atau "nest".',
          P
        ),
        makePg(
          bigIxId,
          19,
          `${kangarooDialogue}\n\nWhat is the largest Kangaroos species in Australia?`,
          [
            'The stronger Kangaroos',
            'The smaller Kangaroos',
            'The tree Kangaroos',
            'The red Kangaroos',
          ],
          'D',
          'Dalam dialog, Basuki menyatakan "especially the red kangaroo, which is the largest species".',
          P
        ),
        makePg(
          bigIxId,
          20,
          `${kangarooDialogue}\n\nCompare Australian Kangaroos and Indonesian tree Kangaroos.`,
          [
            'Australian Kangaroos live in groups while Indonesian tree Kangaroos often live alone.',
            'Australian Kangaroos spend a lot time in trees while Indonesian tree Kangaroos live on open grassland.',
            'Australian Kangaroos are smaller than Indonesian tree Kangaroos.',
            'Australian Kangaroos eat leaves and fruits while Indonesian tree Kangaroos eat grass.',
          ],
          'A',
          'Dialog menjelaskan bahwa kanguru Australia hidup berkelompok ("mobs"), sedangkan kanguru pohon Indonesia lebih soliter atau sering hidup menyendiri.',
          P
        ),
        makePg(
          bigIxId,
          21,
          'One of the main threats to animals native of Indonesian wildlife is ...',
          ['Conservation programs', 'Legal hunting', 'Palm oil plantation', 'Eco-friendly tourism'],
          'C',
          'Pembukaan hutan untuk perkebunan kelapa sawit (palm oil plantation) merupakan salah satu ancaman utama hilangnya habitat satwa liar asli Indonesia.',
          P
        ),
        makePg(
          bigIxId,
          22,
          'We ... in the sea and ... volleyball yesterday.',
          ['swam, played', 'swim, play', 'swam, play', 'swim, played'],
          'A',
          'Keterangan waktu "yesterday" menandakan Simple Past Tense, sehingga kedua kata kerja menggunakan bentuk lampau (V2): "swam" dan "played".',
          P
        ),
        makePg(
          bigIxId,
          23,
          `${holidayText}\n\nWhat is the main idea of the text?`,
          [
            'The writer describes a school trip.',
            'The writer tells about a holiday trip.',
            'The writer explains how to cook local food.',
            'The writer discusses the importance of culture.',
          ],
          'B',
          'Secara keseluruhan, teks menceritakan pengalaman liburan penulis bersama keluarganya ke Yogyakarta.',
          P
        ),
        makePg(
          bigIxId,
          24,
          `${holidayText}\n\nWhich two famous locations did the family visit on the day after their arrival in Yogyakarta?`,
          [
            'Malioboro Street and Prambanan Temple.',
            'Parangtritis Beach and Prambanan Temple.',
            'A small village and Prambanan Temple.',
            'Malioboro Street and Parangtritis Beach.',
          ],
          'A',
          'Paragraf kedua menyebutkan keesokan harinya mereka mengunjungi Jalan Malioboro dan Candi Prambanan.',
          P
        ),
        makePg(
          bigIxId,
          25,
          `${holidayText}\n\nWhat was the writer\'s feeling at the end of the holiday?`,
          [
            'Sad but thankful for the experience.',
            'Angry because the trip was too short.',
            'Bored with family activities.',
            'Tired and wanted to stay longer.',
          ],
          'A',
          'Paragraf terakhir berbunyi: "When the holiday ended, I felt a little sad, but also grateful."',
          P
        ),
        makePg(
          bigIxId,
          26,
          `${holidayText}\n\nWhat can we learn from the writer\'s holiday experience?`,
          [
            'Family trips are not necessary for students.',
            'Traveling abroad is more enjoyable than local trips.',
            'Spending time with family strengthens relationships.',
            'Visiting cities is more fun than visiting nature.',
          ],
          'C',
          'Penulis belajar betapa pentingnya waktu bersama keluarga ("how important family time is").',
          P
        ),
        makePg(
          bigIxId,
          27,
          `${holidayText}\n\nWhat kind of text is it?`,
          ['Recount text', 'Report text', 'Descriptive text', 'Narrative text'],
          'A',
          'Teks yang menceritakan kembali pengalaman pribadi di masa lampau disebut Recount Text.',
          P
        ),
        makePg(
          bigIxId,
          28,
          'Farah : What were you doing last night?\nDella : I was watching a movie ... my friend called me.',
          ['While', 'Because', 'When', 'Before'],
          'C',
          'Konjungsi "when" digunakan untuk menghubungkan kejadian yang sedang berlangsung (Past Continuous) dengan kejadian singkat yang menyela (Simple Past).',
          P
        ),
        makePg(
          bigIxId,
          29,
          'Vira : I saw you and your mom in the kitchen yesterday.\nLatri : Yes, I was cooking noodles ... my mom was frying eggs.\nVira : That sounds delicious!',
          ['after', 'before', 'when', 'while'],
          'D',
          'Dua aktivitas yang berlangsung bersamaan di masa lampau (Past Continuous + Past Continuous) dihubungkan dengan "while".',
          P
        ),
        makePg(
          bigIxId,
          30,
          `${elephantDialogue}\n\nWhat is the color of most Sumatran elephants?`,
          ['Dark brown fur', 'Light gray skin', 'Gray-brown color', 'Black striped body'],
          'B',
          'Dalam dialog, Marcel mengatakan "its skin is grey and has little hair on it", sesuai dengan opsi "Light gray skin".',
          P
        ),
        makePg(
          bigIxId,
          31,
          `${elephantDialogue}\n\nWhy are Sumatran elephants considered endangered?`,
          [
            'Because their habitat is destroyed.',
            'Because they migrate every season.',
            'Because they only eat fresh leaves.',
            'Because they live near other animals.',
          ],
          'A',
          'Nathalie dan Marcel menjelaskan bahwa hutan tempat tinggal gajah banyak ditebang sehingga mereka kehilangan habitatnya.',
          P
        ),
        makePg(
          bigIxId,
          32,
          `${elephantDialogue}\n\nWhich action helps protect Sumatran elephants?`,
          [
            'Feeding elephants in the forest',
            'Visiting elephants during migration.',
            'Supporting wildlife conservation.',
            'Watching elephants from far away.',
          ],
          'C',
          'Di akhir dialog, Nathalie menyarankan "We should raise awareness and support conservation programs."',
          P
        ),
        makePg(
          bigIxId,
          33,
          `${elephantDialogue}\n\nWhat is the best idea for a school project to raise awareness about Sumatran elephants?`,
          [
            'Drawing elephants in art class only.',
            'Watching elephant videos at home.',
            'Reading a story about forest animals.',
            'Making posters about elephant protection.',
          ],
          'D',
          'Membuat poster tentang perlindungan gajah merupakan proyek sekolah yang efektif untuk meningkatkan kesadaran.',
          P
        ),
        makePg(
          bigIxId,
          34,
          '... you ... any tigers in the forest?',
          ['did, saw', 'were, see', 'did, see', 'were, saw'],
          'C',
          'Kalimat tanya Simple Past Tense menggunakan auxiliary "Did" diikuti kata kerja dasar (V1) "see".',
          P
        ),
        makePg(
          bigIxId,
          35,
          'Which option is NOT a noun phrase?',
          ['The old bicycle.', 'A black jacket.', 'The long river.', 'Runs very quickly.'],
          'D',
          '"Runs very quickly." adalah verb phrase (frasa kata kerja), bukan noun phrase.',
          P
        ),
        makePg(
          bigIxId,
          36,
          'Which noun phrase correctly shows quantity?',
          ['Three big chairs.', 'Three big chair.', 'Three chair big.', 'Big chairs three.'],
          'A',
          'Jumlah lebih dari satu ("Three") diikuti kata sifat ("big") dan kata benda jamak ("chairs"): "Three big chairs."',
          P
        ),
        makePg(
          bigIxId,
          37,
          'The children ... (play) football when the bell rang.',
          ['was playing', 'were playing', 'is playing', 'are playing'],
          'B',
          'Subjek jamak "The children" dalam Past Continuous Tense menggunakan "were playing".',
          P
        ),
        makePg(
          bigIxId,
          38,
          'Yesterday, my family ... to the beach for a short holiday.',
          ['going', 'goes', 'go', 'went'],
          'D',
          'Keterangan waktu lampau "Yesterday" menggunakan kata kerja bentuk ke-2 dari "go", yaitu "went".',
          P
        ),
        makePg(
          bigIxId,
          39,
          'We ... any souvenirs when we visited Bandung last week.',
          ['hadn\'t bought', 'aren\'t buying', 'didn\'t buy', 'don\'t buy'],
          'C',
          'Kalimat negatif Simple Past Tense ("last week") dibentuk dengan "didn\'t + V1" ("didn\'t buy").',
          P
        ),
        makePg(
          bigIxId,
          40,
          'I was taking pictures ... my brother was swimming in the lake.',
          ['while', 'when', 'before', 'after'],
          'A',
          'Kedua klausa menggunakan Past Continuous Tense yang terjadi bersamaan, sehingga konjungsi yang tepat adalah "while".',
          P
        ),
      ];
    })(),
  };
}
