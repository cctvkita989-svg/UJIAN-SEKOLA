// Imported official Pendidikan Agama Katolik & Budi Pekerti Kelas VII scores from PAS PDF (6 rows) + input kertas (1 entry)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PktViiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PKT_VII_EXAM_ID = 'pas-draft-h5-pkt-vii';

const RAW_PKT_VII_IMPORTED_SCORES: PktViiScoreEntry[] = [
  { studentId: 'usr-pd-0149560946', correctCount: 38, score: 95 }, // VII-2 - ANINDYA MICHAELA D. SIMANJUNTAK (38/40)
  { studentId: 'usr-pd-0148511146', correctCount: 37, score: 92.5 }, // VII-2 - IRENE SERMA GISELA PURBA (37/40)
  { studentId: 'usr-pd-0145729745', correctCount: 35, score: 87.5 }, // VII-2 - RENATA CARLISE BENNETA SIALLAGAN (35/40)
  { studentId: 'usr-pd-0134520536', correctCount: 25, score: 62.5 }, // VII-6 - AMELIA ELISABET SIMAMORA (25/40)
  { studentId: 'usr-pd-0144250882', correctCount: 31, score: 77.5 }, // VII-6 - HASIAN MANURUNG (31/40)
  { studentId: 'usr-pd-0149609979', correctCount: 29, score: 72.5 }, // VII-6 - NICOLAS GABRIELO SAMOSIR (29/40)
  { studentId: 'usr-pd-3142176650', correctCount: 32, score: 80 }, // VII-6 - RAFHAEL MARULITUA SIMAMORA (80/100)
];

const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PKT_VII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PKT_VII_IMPORTED_SCORES: PktViiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PKT_VII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PKT_VII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPktViiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PKT_VII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pkt-vii`,
      examId: PKT_VII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VII'}`,
      startedAt: '07:30:00',
      finishedAt: '09:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Pendidikan Agama Katolik & Budi Pekerti Kelas VII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Agama Katolik VII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPktViiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Katolik & Budi Pekerti',
    code: PKT_VII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VII-1 s/d VII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
