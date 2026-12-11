// Official IPA score corrections & susulan additions (VII-2, VII-4, VIII-6, VIII-7)
// Explicitly overrides stale/missing IPA sessions for ONLY these listed students without touching any other student.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface IpaCorrectionEntry {
  studentId: string;
  examId: 'pas-draft-h1-ipa-vii' | 'pas-draft-h1-ipa-viii';
  correctCount: number;
  score: number;
}

export const IPA_CORRECTION_ENTRIES: IpaCorrectionEntry[] = [
  // Perbaikan nilai IPA Kelas VII (Excel resmi)
  { studentId: 'usr-pd-3142622358', examId: 'pas-draft-h1-ipa-vii', correctCount: 24, score: 80 }, // VII-4 - NIHITA PASKAWATI SITUMORANG (80)
  { studentId: 'usr-pd-3142581646', examId: 'pas-draft-h1-ipa-vii', correctCount: 12, score: 40 }, // VII-4 - REZA HABIBI MENDROFA (40)
  { studentId: 'usr-pd-3147566166', examId: 'pas-draft-h1-ipa-vii', correctCount: 14, score: 46.67 }, // VII-2 - VANDI WINATA GEA (46,67)

  // Nilai IPA susulan / perbaikan Kelas VIII-6 (10 siswa)
  { studentId: 'usr-pd-3134165041', examId: 'pas-draft-h1-ipa-viii', correctCount: 8, score: 26.7 }, // VIII-6 - ASRAF ALWI SIMBOLON (8/30 => 26,7)
  { studentId: 'usr-pd-3124512409', examId: 'pas-draft-h1-ipa-viii', correctCount: 18, score: 60 }, // VIII-6 - ADLYANSYAH (18/30 => 60)
  { studentId: 'usr-pd-3133357920', examId: 'pas-draft-h1-ipa-viii', correctCount: 12, score: 40 }, // VIII-6 - SALSA ALENSYAH (12/30 => 40)
  { studentId: 'usr-pd-3121180912', examId: 'pas-draft-h1-ipa-viii', correctCount: 13, score: 43.3 }, // VIII-6 - AYU NATZARI SIRINGORINGO (13/30 => 43,3)
  { studentId: 'usr-pd-3120556508', examId: 'pas-draft-h1-ipa-viii', correctCount: 14, score: 46.7 }, // VIII-6 - ZASKIYANDY (14/30 => 46,7)
  { studentId: 'usr-pd-0139524906', examId: 'pas-draft-h1-ipa-viii', correctCount: 13, score: 43.3 }, // VIII-6 - CANTIKA ZAHARA PUTRI (13/30 => 43,3)
  { studentId: 'usr-pd-3122877105', examId: 'pas-draft-h1-ipa-viii', correctCount: 10, score: 33.3 }, // VIII-6 - RAFNA SRI RAHAYU (10/30 => 33,3)
  { studentId: 'usr-pd-3139729953', examId: 'pas-draft-h1-ipa-viii', correctCount: 16, score: 53.3 }, // VIII-6 - RAIHAN THEO PRATAMA (16/30 => 53,3)
  { studentId: 'usr-pd-0137433555', examId: 'pas-draft-h1-ipa-viii', correctCount: 11, score: 36.7 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (11/30 => 36,7)
  { studentId: 'usr-pd-3137912504', examId: 'pas-draft-h1-ipa-viii', correctCount: 26, score: 86.7 }, // VIII-6 - NATHAN HUTAGALUNG (26/30 => 86,7)

  // Nilai IPA susulan / perbaikan Kelas VIII-7 (3 siswa)
  { studentId: 'usr-pd-3132028199', examId: 'pas-draft-h1-ipa-viii', correctCount: 10, score: 33.3 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (10/30 => 33,3)
  { studentId: 'usr-pd-0131405752', examId: 'pas-draft-h1-ipa-viii', correctCount: 6, score: 20 }, // VIII-7 - ABDUL QHALIQ PASARIBU (6/30 => 20)
  { studentId: 'usr-pd-3132152888', examId: 'pas-draft-h1-ipa-viii', correctCount: 5, score: 16.7 }, // VIII-7 - NASRAN PARGAULAN (5/30 => 16,7)
];

export const IPA_CORRECTION_BY_KEY: Record<string, IpaCorrectionEntry> = Object.fromEntries(
  IPA_CORRECTION_ENTRIES.map(e => [`${e.studentId}::${e.examId}`, e])
);

export const IPA_CORRECTION_SESSION_ID_SET = new Set<string>(
  IPA_CORRECTION_ENTRIES.map(e => `ses-${e.studentId}-${e.examId}`)
);

export function buildIpaCorrectionSessions(
  examDateByExamId?: Record<string, string>
): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of IPA_CORRECTION_ENTRIES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 30;
    const wrongCount = Math.max(0, totalQuestionsCount - entry.correctCount);
    const examDate = examDateByExamId?.[entry.examId] || '2026-12-07';

    sessions.push({
      id: `ses-${student.id}-${entry.examId}`,
      examId: entry.examId,
      examDate,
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
      attendanceNotes: `Perbaikan nilai resmi IPA (${entry.score})`,
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount: entry.correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: `Perbaikan Nilai IPA (${entry.correctCount}/30)`,
    });
  }

  return sessions;
}

export function buildIpaCorrectionGradeEntry(
  entry: IpaCorrectionEntry,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  const fallbackTitle =
    entry.examId === 'pas-draft-h1-ipa-vii'
      ? 'PAS - IPA (VII-1 s/d VII-8)'
      : 'PAS - IPA (VIII-1 s/d VIII-8)';
  return {
    subject: options?.subject || 'Ilmu Pengetahuan Alam (IPA)',
    code: entry.examId.toUpperCase(),
    examTitle: options?.examTitle || fallbackTitle,
    score: entry.score,
    kkm,
    status: entry.score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '07 Des 2026',
    violationsCount: 0,
  };
}
