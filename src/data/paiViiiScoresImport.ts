// Imported official PAI Kelas VIII scores from PAS Google Form PDF (76 entries) + 18 susulan/kertas entries (total 94 entries, 0-100 scale)
// Scores are on 0-100 scale with 40 questions.
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PaiViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PAI_VIII_EXAM_ID = 'pas-draft-h5-pai-viii';

const RAW_PAI_VIII_IMPORTED_SCORES: PaiViiiScoreEntry[] = [
  { studentId: 'usr-pd-3136069481', correctCount: 29, score: 72.5 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (PDF PAI 72.5/100)
  { studentId: 'usr-pd-260801024', correctCount: 38, score: 95 }, // VIII-1 - NAFISHA EWIFA DAMANIK (PDF PAI 95/100)
  { studentId: 'usr-pd-3136134319', correctCount: 23, score: 57.5 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (PDF PAI 57.5/100)
  { studentId: 'usr-pd-3132874842', correctCount: 30, score: 75 }, // VIII-2 - ERSYA FITRI (PDF PAI 75/100)
  { studentId: 'usr-pd-3131190652', correctCount: 28, score: 70 }, // VIII-2 - MEILISA ZAHRA SIREGAR (PDF PAI 70/100)
  { studentId: 'usr-pd-3134444290', correctCount: 37, score: 92.5 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (PDF PAI 92.5/100)
  { studentId: 'usr-pd-3137973719', correctCount: 33, score: 82.5 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (PDF PAI 82.5/100)
  { studentId: 'usr-pd-0111235049', correctCount: 23, score: 57.5 }, // VIII-2 - OKTANIA PUTRI FELIA (PDF PAI 57.5/100)
  { studentId: 'usr-pd-3139630415', correctCount: 29, score: 72.5 }, // VIII-2 - SALSABILA JAI (PDF PAI 72.5/100)
  { studentId: 'usr-pd-0132103413', correctCount: 33, score: 82.5 }, // VIII-2 - SYAHRIANI NAIBAHO (PDF PAI 82.5/100)
  { studentId: 'usr-pd-3135138813', correctCount: 35, score: 87.5 }, // VIII-2 - WINNER SUSENO PASARIBU (PDF PAI 87.5/100)
  { studentId: 'usr-pd-0136925579', correctCount: 36, score: 90 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (PDF PAI 90/100)
  { studentId: 'usr-pd-3137792872', correctCount: 30, score: 75 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (PDF PAI 75/100)
  { studentId: 'usr-pd-3123718776', correctCount: 25, score: 62.5 }, // VIII-3 - IREN ASSAFIYAH KOTO (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3136695513', correctCount: 31, score: 77.5 }, // VIII-3 - NADIRA RAMADHANI (PDF PAI 77.5/100)
  { studentId: 'usr-pd-3139242306', correctCount: 34, score: 85 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (PDF PAI 85/100)
  { studentId: 'usr-pd-3133902934', correctCount: 36, score: 90 }, // VIII-3 - VIRA ANANDA MULIA (PDF PAI 90/100)
  { studentId: 'usr-pd-0137552309', correctCount: 30, score: 75 }, // VIII-4 - ABISYAH RAMADHAN (PDF PAI 75/100)
  { studentId: 'usr-pd-0123492902', correctCount: 29, score: 72.5 }, // VIII-4 - BELLA SAHARA (PDF PAI 72.5/100)
  { studentId: 'usr-pd-3138196882', correctCount: 27, score: 67.5 }, // VIII-4 - DIPTA PRANAJA (PDF PAI 67.5/100)
  { studentId: 'usr-pd-3139516222', correctCount: 27, score: 67.5 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (PDF PAI 67.5/100)
  { studentId: 'usr-pd-3127133292', correctCount: 30, score: 75 }, // VIII-4 - SHIRREN LOYALTI HAREFA (PDF PAI 75/100)
  { studentId: 'usr-pd-3132874985', correctCount: 22, score: 55 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (PDF PAI 55/100)
  { studentId: 'usr-pd-3136670574', correctCount: 31, score: 77.5 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (PDF PAI 77.5/100)
  { studentId: 'usr-pd-3134298463', correctCount: 29, score: 72.5 }, // VIII-5 - AUWIRA SASKYA LASE (PDF PAI 72.5/100)
  { studentId: 'usr-pd-3131252306', correctCount: 25, score: 62.5 }, // VIII-5 - BENING ADIFA ZAHRA (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3130162452', correctCount: 25, score: 62.5 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3131848362', correctCount: 36, score: 90 }, // VIII-5 - NURIN AZRIYAH TANJUNG (PDF PAI 90/100)
  { studentId: 'usr-pd-0136555370', correctCount: 26, score: 65 }, // VIII-5 - NURUL FATIMAH AZZAHRA (PDF PAI 65/100)
  { studentId: 'usr-pd-3136135858', correctCount: 31, score: 77.5 }, // VIII-5 - PUTRI SYAKHILA (PDF PAI 77.5/100)
  { studentId: 'usr-pd-3131377186', correctCount: 35, score: 87.5 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (PDF PAI 87.5/100)
  { studentId: 'usr-pd-3135473780', correctCount: 33, score: 82.5 }, // VIII-5 - SRI RAISA PUTRI (PDF PAI 82.5/100)
  { studentId: 'usr-pd-3126547807', correctCount: 32, score: 80 }, // VIII-5 - SUCI ANUGRAH LASE (PDF PAI 80/100)
  { studentId: 'usr-pd-3139669013', correctCount: 36, score: 90 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (PDF PAI 90/100)
  { studentId: 'usr-pd-3131666133', correctCount: 25, score: 62.5 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3132781413', correctCount: 13, score: 32.5 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (PDF PAI 32.5/100)
  { studentId: 'usr-pd-3139986865', correctCount: 19, score: 47.5 }, // VIII-6 - ANNISA PUTRI GEA (PDF PAI 47.5/100)
  { studentId: 'usr-pd-3139585817', correctCount: 16, score: 40 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (PDF PAI 40/100)
  { studentId: 'usr-pd-3136715482', correctCount: 25, score: 62.5 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3133783333', correctCount: 28, score: 70 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (PDF PAI 70/100)
  { studentId: 'usr-pd-3131392999', correctCount: 21, score: 52.5 }, // VIII-6 - FAHJRI SAPUTRA KOTO (PDF PAI 52.5/100)
  { studentId: 'usr-pd-3138866485', correctCount: 21, score: 52.5 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (PDF PAI 52.5/100)
  { studentId: 'usr-pd-3139729953', correctCount: 27, score: 67.5 }, // VIII-6 - RAIHAN THEO PRATAMA (PDF PAI 67.5/100)
  { studentId: 'usr-pd-3128037304', correctCount: 25, score: 62.5 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3139728818', correctCount: 22, score: 55 }, // VIII-6 - SUCI MARITO LASE (PDF PAI 55/100)
  { studentId: 'usr-pd-3130232296', correctCount: 16, score: 40 }, // VIII-6 - VIKI ARYA PANJAITAN (PDF PAI 40/100)
  { studentId: 'usr-pd-3132561359', correctCount: 34, score: 85 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (PDF PAI 85/100)
  { studentId: 'usr-pd-3132408730', correctCount: 32, score: 80 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (PDF PAI 80/100)
  { studentId: 'usr-pd-0122759142', correctCount: 18, score: 45 }, // VIII-7 - ARINI FITRI SIREGAR (PDF PAI 45/100)
  { studentId: 'usr-pd-3132782111', correctCount: 19, score: 47.5 }, // VIII-7 - ASTARI HUTAURUK (PDF PAI 47.5/100)
  { studentId: 'usr-pd-3136497510', correctCount: 25, score: 62.5 }, // VIII-7 - KIARA AURELIA ZAHRA (PDF PAI 62.5/100)
  { studentId: 'usr-pd-3135084790', correctCount: 21, score: 52.5 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (PDF PAI 52.5/100)
  { studentId: 'usr-pd-3139335071', correctCount: 32, score: 80 }, // VIII-7 - NAFISATUL ILMI (PDF PAI 80/100)
  { studentId: 'usr-pd-3138225488', correctCount: 29, score: 72.5 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (PDF PAI 72.5/100)
  { studentId: 'usr-pd-3139098728', correctCount: 13, score: 32.5 }, // VIII-7 - RAHMANSYAH LAOLI (PDF PAI 32.5/100)
  { studentId: 'usr-pd-3131976767', correctCount: 31, score: 77.5 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (PDF PAI 77.5/100)
  { studentId: 'usr-pd-3139932283', correctCount: 15, score: 37.5 }, // VIII-7 - SELVIA WAHYUNI WARUWU (PDF PAI 37.5/100)
  { studentId: 'usr-pd-3139788703', correctCount: 25, score: 62.5 }, // VIII-7 - SONYA CRISTINA (PDF PAI 62.5/100)
  { studentId: 'usr-pd-0134391687', correctCount: 23, score: 57.5 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (PDF PAI 57.5/100)
  { studentId: 'usr-pd-3134436621', correctCount: 15, score: 37.5 }, // VIII-7 - WAHYUDHI MANIK (PDF PAI 37.5/100)
  { studentId: 'usr-pd-0139217833', correctCount: 30, score: 75 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (PDF PAI 75/100)
  { studentId: 'usr-pd-3123741708', correctCount: 19, score: 47.5 }, // VIII-8 - ALDY ARDIANSYAH (PDF PAI 47.5/100)
  { studentId: 'usr-pd-0129052666', correctCount: 30, score: 75 }, // VIII-8 - ASRIDO PANGGABEAN (PDF PAI 75/100)
  { studentId: 'usr-pd-3137605431', correctCount: 28, score: 70 }, // VIII-8 - AURELIA HASNA (PDF PAI 70/100)
  { studentId: 'usr-pd-0133817722', correctCount: 22, score: 55 }, // VIII-8 - BAYU ADITIA (PDF PAI 55/100)
  { studentId: 'usr-pd-3133647714', correctCount: 21, score: 52.5 }, // VIII-8 - DISYA RAHMADANI POHAN (PDF PAI 52.5/100)
  { studentId: 'usr-pd-3139383642', correctCount: 19, score: 47.5 }, // VIII-8 - DIVA ZASKIA SIREGAR (PDF PAI 47.5/100)
  { studentId: 'usr-pd-3133923609', correctCount: 31, score: 77.5 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (PDF PAI 77.5/100)
  { studentId: 'usr-pd-3136817558', correctCount: 9, score: 22.5 }, // VIII-8 - FAUZAN AMRI (PDF PAI 22.5/100)
  { studentId: 'usr-pd-3131102687', correctCount: 23, score: 57.5 }, // VIII-8 - FAZRI REZKY ZEBUA (PDF PAI 57.5/100)
  { studentId: 'usr-pd-3134663084', correctCount: 34, score: 85 }, // VIII-8 - KAISYAH HAPIKA IMANI (PDF PAI 85/100)
  { studentId: 'usr-pd-3129389981', correctCount: 11, score: 27.5 }, // VIII-8 - NUR AINI PANDIANGAN (PDF PAI 27.5/100)
  { studentId: 'usr-pd-0133510060', correctCount: 35, score: 87.5 }, // VIII-8 - QORIATUN NISA HASIBUAN (PDF PAI 87.5/100)
  { studentId: 'usr-pd-0131195483', correctCount: 23, score: 57.5 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (PDF PAI 57.5/100)
  { studentId: 'usr-pd-3127027676', correctCount: 10, score: 25 }, // VIII-8 - RENDI ADAMSYAH BUGIS (PDF PAI 25/100)
  { studentId: 'usr-pd-0133752360', correctCount: 29, score: 72.5 }, // VIII-8 - SAHWA NINDIA LUCIA (PDF PAI 72.5/100)
  // Nilai susulan / lembar kertas PAI Kelas VIII (18 entri, skala 0-100)
  { studentId: 'usr-pd-3132469001', correctCount: 31, score: 77.5 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (Susulan 77.5/100)
  { studentId: 'usr-pd-0142165191', correctCount: 35, score: 87.5 }, // VIII-3 - FAISAL PANGGABEAN (Susulan 87.5/100)
  { studentId: 'usr-pd-3134404341', correctCount: 22, score: 55 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (Susulan 55/100)
  { studentId: 'usr-pd-0126917193', correctCount: 11, score: 27.5 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (Susulan 27.5/100)
  { studentId: 'usr-pd-3139475855', correctCount: 17, score: 42.5 }, // VIII-5 - TASYA TANJUNG (Susulan 42.5/100)
  { studentId: 'usr-pd-3122877105', correctCount: 28, score: 70 }, // VIII-6 - RAFNA SRI RAHAYU (Susulan 70/100)
  { studentId: 'usr-pd-3121180912', correctCount: 28, score: 70 }, // VIII-6 - AYU NATZARI SIRINGORINGO (Susulan 70/100)
  { studentId: 'usr-pd-3124512409', correctCount: 15, score: 37.5 }, // VIII-6 - ADLYANSYAH (Susulan 37.5/100)
  { studentId: 'usr-pd-0139524906', correctCount: 19, score: 47.5 }, // VIII-6 - CANTIKA ZAHARA PUTRI (Susulan 47.5/100)
  { studentId: 'usr-pd-3134165041', correctCount: 18, score: 45 }, // VIII-6 - ASRAF ALWI SIMBOLON (Susulan 45/100)
  { studentId: 'usr-pd-3133357920', correctCount: 21, score: 52.5 }, // VIII-6 - SALSA ALENSYAH (Susulan 52.5/100)
  { studentId: 'usr-pd-3120556508', correctCount: 28, score: 70 }, // VIII-6 - ZASKIYANDY (Susulan 70/100)
  { studentId: 'usr-pd-0131405752', correctCount: 11, score: 27.5 }, // VIII-7 - ABDUL QHALIQ PASARIBU (Susulan 27.5/100)
  { studentId: 'usr-pd-3135026368', correctCount: 21, score: 52.5 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (Susulan 52.5/100)
  { studentId: 'usr-pd-3135779583', correctCount: 4, score: 10 }, // VIII-8 - DAMAR ULANSAH TANJUNG (Susulan 10/100)
  { studentId: 'usr-pd-3134517215', correctCount: 14, score: 35 }, // VIII-8 - SAYDINA UMAR LUBIS (Susulan 35/100)
  { studentId: 'usr-pd-3138200923', correctCount: 19, score: 47.5 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (Susulan 47.5/100)
  { studentId: 'usr-pd-3124869998', correctCount: 21, score: 52.5 }, // VIII-8 - RAGIL TRI AFFANDI HULU (Susulan 52.5/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PAI_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PAI_VIII_IMPORTED_SCORES: PaiViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PAI_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PAI_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPaiViiiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PAI_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${PAI_VIII_EXAM_ID}`,
      examId: PAI_VIII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VIII'}`,
      startedAt: '07:30:00',
      finishedAt: '09:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Pendidikan Agama Islam & Budi Pekerti Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Pendidikan Agama Islam & Budi Pekerti VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPaiViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Islam & Budi Pekerti',
    code: PAI_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Islam & Budi Pekerti (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
