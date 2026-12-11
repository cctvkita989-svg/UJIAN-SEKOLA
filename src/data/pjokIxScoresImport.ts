// Imported official PJOK Kelas IX scores (22 entries across IX-1, IX-4, IX-6, IX-7, IX-8)
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PjokIxScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PJOK_IX_EXAM_ID = 'pas-draft-h4-pjok-ix';

const RAW_PJOK_IX_IMPORTED_SCORES: PjokIxScoreEntry[] = [
  // Kelas 9-1 (IX-1)
  { studentId: 'usr-pd-0122875835', correctCount: 34, score: 85 }, // IX-1 - FARHAN HUTABARAT
  { studentId: 'usr-pd-0122176304', correctCount: 36, score: 90 }, // IX-1 - ELISABETH LOUISA SILALAHI
  { studentId: 'usr-pd-0113749811', correctCount: 37, score: 92.5 }, // IX-1 - ABRAHAM PASARIBU
  { studentId: 'usr-pd-0123463253', correctCount: 38, score: 95 }, // IX-1 - NABILA ZAQIRA SARAGIH
  // Kelas 9-4 (IX-4)
  { studentId: 'usr-pd-0117345510', correctCount: 20, score: 50 }, // IX-4 - DEA INNOSENSYA MENDROFA (8-8)
  // Kelas 9-6 (IX-6)
  { studentId: 'usr-pd-0121516320', correctCount: 18, score: 45 }, // IX-6 - DOMINICO SIREGAR (9-7)
  { studentId: 'usr-pd-0129168475', correctCount: 20, score: 50 }, // IX-6 - SEMSION SAMI'UN LAOLI (9-7)
  { studentId: 'usr-pd-3127458087', correctCount: 16, score: 40 }, // IX-6 - WIDYA SELVIANA MENDROFA (9-7)
  { studentId: 'usr-pd-0129552321', correctCount: 22, score: 55 }, // IX-6 - HENDRIAN JOSEPH M MARPAUNG (9-7)
  // Kelas 9-7 (IX-7)
  { studentId: 'usr-pd-0111592679', correctCount: 30, score: 75 }, // IX-7 - WILLIAN SIAHAAN (9-8)
  { studentId: 'usr-pd-0123173479', correctCount: 14, score: 35 }, // IX-7 - ARTA MANNA SIREGAR (9-8)
  { studentId: 'usr-pd-0098345273', correctCount: 24, score: 60 }, // IX-7 - DIAN TRI AMNASYAH (9-8)
  { studentId: 'usr-pd-0114339801', correctCount: 22, score: 55 }, // IX-7 - SELFINA LAOLI (9-8)
  { studentId: 'usr-pd-0124393465', correctCount: 15, score: 37.5 }, // IX-7 - NATASIAH ANGRAIINI HALIM MARBUN (9-8)
  { studentId: 'usr-pd-3120149435', correctCount: 29, score: 72.5 }, // IX-7 - SYAWIRHAN PANGGABEAN (9-8)
  { studentId: 'usr-pd-3125262344', correctCount: 19, score: 47.5 }, // IX-7 - ZAHRA IBRAINI PASARIBU (9-8)
  // Kelas 9-8 (IX-8)
  { studentId: 'usr-pd-0121699343', correctCount: 26, score: 65 }, // IX-8 - NABILA AZRA TANJUNG (9-9)
  { studentId: 'usr-pd-3127668115', correctCount: 9, score: 22.5 }, // IX-8 - SURYANINGSI QOLBU (9-9)
  { studentId: 'usr-pd-0122842778', correctCount: 12, score: 30 }, // IX-8 - MARANATA NABABAN (9-9)
  { studentId: 'usr-pd-0114860982', correctCount: 16, score: 40 }, // IX-8 - BEATRIX FEDORA MANURUNG (9-10)
  { studentId: 'usr-pd-0114410483', correctCount: 11, score: 27.5 }, // IX-8 - PUTRI SRI AYU NABABAN (9-10)
  { studentId: 'usr-pd-3131395582', correctCount: 12, score: 30 }, // IX-8 - MARMAN (9-9)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PJOK_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PJOK_IX_IMPORTED_SCORES: PjokIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PJOK_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PJOK_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPjokIxSessions(examDateFallback = '2026-12-10'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PJOK_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${PJOK_IX_EXAM_ID}`,
      examId: PJOK_IX_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'IX'}`,
      startedAt: '09:30:00',
      finishedAt: '11:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: `Nilai resmi PJOK Kelas IX (Benar ${correctCount}/40)`,
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: `Nilai Resmi PJOK IX (${correctCount}/40)`,
    });
  }

  return sessions;
}

export function buildImportedPjokIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)',
    code: PJOK_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - PJOK (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '10 Des 2026',
    violationsCount: 0,
  };
}
