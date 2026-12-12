// Imported official Pendidikan Agama Katolik & Budi Pekerti Kelas IX scores (16 entries: 15 from PAS PDF + 1 kertas across IX-1 s/d IX-4)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PktIxScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PKT_IX_EXAM_ID = 'pas-draft-h5-pkt-ix';

const RAW_PKT_IX_IMPORTED_SCORES: PktIxScoreEntry[] = [
  // From PAS PDF (UJIAN SEMESTER GANJIL AGAMA KATOLIK KELAS IX - 15 rows, scale / 40)
  { studentId: 'usr-pd-0123898914', correctCount: 36, score: 90 },   // IX-1 - DINI HELENA SIGALINGGING (36/40)
  { studentId: 'usr-pd-0121086664', correctCount: 35, score: 87.5 }, // IX-1 - FEBRIAN VALENTINO SIMATUPANG (35/40)
  { studentId: 'usr-pd-0129365005', correctCount: 29, score: 72.5 }, // IX-1 - MEIMAN MORTA NDRAHA (29/40)
  { studentId: 'usr-pd-0126405430', correctCount: 30, score: 75 },   // IX-2 - MICCELIN OKTIFANI SIMANULLANG (30/40)
  { studentId: 'usr-pd-0114442187', correctCount: 35, score: 87.5 }, // IX-3 - ATALYA CHRISTINE D. SINAGA (35/40)
  { studentId: 'usr-pd-0121829989', correctCount: 30, score: 75 },   // IX-3 - CALVIN M. R. SIMANJUNTAK (30/40)
  { studentId: 'usr-pd-0111616635', correctCount: 32, score: 80 },   // IX-3 - DON ARONSIUS HAPOSAN (32/40)
  { studentId: 'usr-pd-0111475903', correctCount: 34, score: 85 },   // IX-3 - PASKA JULIANA BERUTU (9-4) (34/40)
  { studentId: 'usr-pd-0126389452', correctCount: 29, score: 72.5 }, // IX-4 - EPIFANIA MANURUNG (8-9) (29/40)
  { studentId: 'usr-pd-0118841400', correctCount: 35, score: 87.5 }, // IX-4 - FLORA ANNALIN SIHOMBING (8-8) (35/40)
  { studentId: 'usr-pd-0128529665', correctCount: 33, score: 82.5 }, // IX-4 - FRISTIAN MUKTY DAELY (33/40)
  { studentId: 'usr-pd-3120428198', correctCount: 36, score: 90 },   // IX-4 - HELENA PRATIWI HUTABARAT (36/40)
  { studentId: 'usr-pd-0122715553', correctCount: 35, score: 87.5 }, // IX-4 - KARLOS NDRAHA (35/40)
  { studentId: 'usr-pd-0125971082', correctCount: 35, score: 87.5 }, // IX-4 - R.A. BENEDIKTUS SAMSON RIVAI (9-5) (35/40)
  { studentId: 'usr-pd-0123289660', correctCount: 36, score: 90 },   // IX-4 - STEVANIE MELSA A. HUTAGALUNG (9-5) (36/40)
  // From input kertas (1 entry)
  { studentId: 'usr-pd-0117345510', correctCount: 25, score: 62.5 }, // IX-4 - DEA INNOSENSYA MENDROFA (8-8) (62.5/100)
];

const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PKT_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PKT_IX_IMPORTED_SCORES: PktIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PKT_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PKT_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPktIxSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PKT_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pkt-ix`,
      examId: PKT_IX_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'IX'}`,
      startedAt: '07:30:00',
      finishedAt: '09:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Pendidikan Agama Katolik & Budi Pekerti Kelas IX (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Agama Katolik IX (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPktIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Katolik & Budi Pekerti',
    code: PKT_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
