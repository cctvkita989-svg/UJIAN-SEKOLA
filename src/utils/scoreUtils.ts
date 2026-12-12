import { ExamSession } from '../types/cbt';

export function isMissingScoreAttendance(attendanceStatus?: string | null): boolean {
  return (
    attendanceStatus === 'sakit' ||
    attendanceStatus === 'izin' ||
    attendanceStatus === 'absen'
  );
}

/**
 * Checks whether an ExamSession actually has a valid completed score.
 * In-progress, blocked, not_started, or sakit/izin/absen sessions do NOT have scores
 * and must display '-' / 'Belum Melakukan Ujian' rather than 0.
 */
export function hasValidSessionScore(session?: ExamSession | null): boolean {
  if (!session) return false;
  if (isMissingScoreAttendance(session.attendanceStatus)) return false;
  const isCompleted =
    session.status === 'submitted' || session.attendanceStatus === 'tertulis';
  return (
    isCompleted &&
    typeof session.score === 'number' &&
    !Number.isNaN(session.score)
  );
}

export function getValidSessionScore(session?: ExamSession | null): number | null {
  return hasValidSessionScore(session) ? (session!.score as number) : null;
}

export function formatSessionScore(session?: ExamSession | null): string {
  const score = getValidSessionScore(session);
  return score === null ? '-' : String(score);
}

export function getUnscoredStatusLabel(session?: ExamSession | null): string {
  if (!session) return 'Belum Melakukan Ujian';
  if (session.attendanceStatus === 'sakit') return 'Sakit (Belum Ujian)';
  if (session.attendanceStatus === 'izin') return 'Izin (Belum Ujian)';
  if (session.attendanceStatus === 'absen') return 'Absen (Belum Ujian)';
  if (session.status === 'in_progress') return 'Sedang Ujian';
  if (session.status === 'blocked') return 'Terkunci (Belum Selesai)';
  return 'Belum Melakukan Ujian';
}
