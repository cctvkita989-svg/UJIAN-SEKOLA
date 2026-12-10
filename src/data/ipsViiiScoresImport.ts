// Imported official IPS Kelas VIII scores from guru mapel (VIII-6, VIII-7, VIII-8)
// Converted to 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface IpsViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const IPS_VIII_EXAM_ID = 'pas-draft-h2-ips-viii';

const RAW_IPS_VIII_IMPORTED_SCORES: IpsViiiScoreEntry[] = [
  // VIII-6 (13 siswa)
  { studentId: 'usr-pd-0137433555', correctCount: 24, score: 60 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (24/40 => 60)
  { studentId: 'usr-pd-3122877105', correctCount: 20, score: 50 }, // VIII-6 - RAFNA SRI RAHAYU (20/40 => 50)
  { studentId: 'usr-pd-0139524906', correctCount: 19, score: 47.5 }, // VIII-6 - CANTIKA ZAHARA PUTRI (19/40 => 47.5)
  { studentId: 'usr-pd-0112206502', correctCount: 10, score: 25 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (10/40 => 25)
  { studentId: 'usr-pd-3133357920', correctCount: 15, score: 37.5 }, // VIII-6 - SALSA ALENSYAH (15/40 => 37.5)
  { studentId: 'usr-pd-3124512409', correctCount: 17, score: 42.5 }, // VIII-6 - ADLYANSYAH (17/40 => 42.5)
  { studentId: 'usr-pd-3135970257', correctCount: 23, score: 57.5 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (23/40 => 57.5)
  { studentId: 'usr-pd-3134165041', correctCount: 13, score: 32.5 }, // VIII-6 - ASRAF ALWI SIMBOLON (13/40 => 32.5)
  { studentId: 'usr-pd-3121180912', correctCount: 24, score: 60 }, // VIII-6 - AYU NATZARI SIRINGORINGO (24/40 => 60)
  { studentId: 'usr-pd-3131845839', correctCount: 23, score: 57.5 }, // VIII-6 - CELSYA FEBRIANTI LASE (23/40 => 57.5)
  { studentId: 'usr-pd-3128410978', correctCount: 20, score: 50 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (20/40 => 50)
  { studentId: 'usr-pd-0136158376', correctCount: 23, score: 57.5 }, // VIII-6 - FELECIA IVANA BANGUN (23/40 => 57.5)
  { studentId: 'usr-pd-3120556508', correctCount: 13, score: 32.5 }, // VIII-6 - ZASKIYANDY (13/40 => 32.5)
  // VIII-7 (7 siswa)
  { studentId: 'usr-pd-3134436621', correctCount: 13, score: 32.5 }, // VIII-7 - WAHYUDHI MANIK (13/40 => 32.5)
  { studentId: 'usr-pd-3132028199', correctCount: 17, score: 42.5 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (17/40 => 42.5)
  { studentId: 'usr-pd-0115342887', correctCount: 15, score: 37.5 }, // VIII-7 - NOVI ANGGRAINI (15/40 => 37.5)
  { studentId: 'usr-pd-3135026368', correctCount: 17, score: 42.5 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (17/40 => 42.5)
  { studentId: 'usr-pd-0131405752', correctCount: 9, score: 22.5 }, // VIII-7 - ABDUL QHALIQ PASARIBU (9/40 => 22.5)
  { studentId: 'usr-pd-3139098728', correctCount: 15, score: 37.5 }, // VIII-7 - RAHMANSYAH LAOLI (15/40 => 37.5)
  { studentId: 'usr-pd-3132152888', correctCount: 12, score: 30 }, // VIII-7 - NASRAN PARGAULAN (12/40 => 30)
  // VIII-8 (9 siswa)
  { studentId: 'usr-pd-3133923609', correctCount: 24, score: 60 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (24/40 => 60)
  { studentId: 'usr-pd-3124869998', correctCount: 14, score: 35 }, // VIII-8 - RAGIL TRI AFFANDI HULU (14/40 => 35)
  { studentId: 'usr-pd-3123741708', correctCount: 13, score: 32.5 }, // VIII-8 - ALDY ARDIANSYAH (13/40 => 32.5)
  { studentId: 'usr-pd-3136817558', correctCount: 17, score: 42.5 }, // VIII-8 - FAUZAN AMRI (17/40 => 42.5)
  { studentId: 'usr-pd-3132821635', correctCount: 24, score: 60 }, // VIII-8 - DIKA NATHAYU BATE'E (24/40 => 60)
  { studentId: 'usr-pd-3138200923', correctCount: 20, score: 50 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (20/40 => 50)
  { studentId: 'usr-pd-3135779583', correctCount: 17, score: 42.5 }, // VIII-8 - DAMAR ULANSAH TANJUNG (17/40 => 42.5)
  { studentId: 'usr-pd-0126750766', correctCount: 18, score: 45 }, // VIII-8 - ADE SATRIA TEGUH ZAI (18/40 => 45)
  { studentId: 'usr-pd-0136831651', correctCount: 14, score: 35 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (14/40 => 35)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_IPS_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const IPS_VIII_IMPORTED_SCORES: IpsViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const IPS_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  IPS_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedIpsViiiSessions(examDateFallback = '2026-12-08'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of IPS_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${IPS_VIII_EXAM_ID}`,
      examId: IPS_VIII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VIII'}`,
      startedAt: '09:30:00',
      finishedAt: '11:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi IPS Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi IPS VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedIpsViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Ilmu Pengetahuan Sosial (IPS)',
    code: IPS_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - IPS (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '08 Des 2026',
    violationsCount: 0,
  };
}
