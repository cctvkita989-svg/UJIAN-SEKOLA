// Imported official Pendidikan Agama Katolik & Budi Pekerti Kelas VIII scores (21 entries: 12 from PAS PDF + 9 kertas across VIII-1, VIII-3, VIII-5)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PktViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PKT_VIII_EXAM_ID = 'pas-draft-h5-pkt-viii';

const RAW_PKT_VIII_IMPORTED_SCORES: PktViiiScoreEntry[] = [
  // From PAS PDF (UJIAN SEMESTER GANJIL AGAMA KATOLIK KELAS VIII - 12 rows, scale / 40)
  { studentId: 'usr-pd-0126009222', correctCount: 38, score: 95 },   // VIII-1 - DEA ANGGREINI HAREFA (38/40)
  { studentId: 'usr-pd-0139799975', correctCount: 37, score: 92.5 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (37/40)
  { studentId: 'usr-pd-3136040236', correctCount: 34, score: 85 },   // VIII-1 - MATTHEW FAZIO TARIGAN (34/40)
  { studentId: 'usr-pd-0126676079', correctCount: 37, score: 92.5 }, // VIII-1 - MELANIA GRACE WARUWU (37/40)
  { studentId: 'usr-pd-0135402280', correctCount: 32, score: 80 },   // VIII-3 - ANGLO HEZRON H. TUMANGGOR (32/40)
  { studentId: 'usr-pd-3132556451', correctCount: 37, score: 92.5 }, // VIII-3 - CATERINA AGAVE SITUMORANG (37/40)
  { studentId: 'usr-pd-0138392608', correctCount: 36, score: 90 },   // VIII-3 - HELEN JOVITA HALOHO (36/40)
  { studentId: 'usr-pd-0138772575', correctCount: 36, score: 90 },   // VIII-3 - ISWARA BAZATOGU NDAHA (36/40)
  { studentId: 'usr-pd-0137517376', correctCount: 36, score: 90 },   // VIII-3 - TIOMIRNA PASARIBU (36/40)
  { studentId: 'usr-pd-3117103315', correctCount: 26, score: 65 },   // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (26/40)
  { studentId: 'usr-pd-0137695194', correctCount: 28, score: 70 },   // VIII-5 - SEPTIAN SAMUEL HUTABARAT (28/40)
  { studentId: 'usr-pd-0134421359', correctCount: 32, score: 80 },   // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (32/40)
  // From input kertas (9 entries)
  { studentId: 'usr-pd-0135413170', correctCount: 37, score: 92.5 }, // VIII-3 - MIKAEL TARIHORAN (92.5/100)
  { studentId: 'usr-pd-3139474155', correctCount: 35, score: 87.5 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (87.5/100)
  { studentId: 'usr-pd-3139922093', correctCount: 33, score: 82.5 }, // VIII-5 - FIRDAUS WARUWU (82.5/100)
  { studentId: 'usr-pd-0132713402', correctCount: 37, score: 92.5 }, // VIII-5 - SEBASTIAN FRIZT MANALU (92.5/100)
  { studentId: 'usr-pd-0135256184', correctCount: 31, score: 77.5 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (77.5/100)
  { studentId: 'usr-pd-0126833147', correctCount: 37, score: 92.5 }, // VIII-5 - MULAK RAJA NAINGGOLAN (92.5/100)
  { studentId: 'usr-pd-0122870876', correctCount: 38, score: 95 },   // VIII-5 - ANGELLISA NAFKANIA (95/100)
  { studentId: 'usr-pd-0137580888', correctCount: 29, score: 72.5 }, // VIII-5 - ROSWITA LASE (72.5/100)
  { studentId: 'usr-pd-0123259484', correctCount: 34, score: 85 },   // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (85/100)
];

const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PKT_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PKT_VIII_IMPORTED_SCORES: PktViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PKT_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PKT_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPktViiiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PKT_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pkt-viii`,
      examId: PKT_VIII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi Pendidikan Agama Katolik & Budi Pekerti Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Agama Katolik VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPktViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Katolik & Budi Pekerti',
    code: PKT_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
