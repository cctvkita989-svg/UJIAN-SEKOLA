import React, { useState, useMemo, useEffect } from 'react';
import { useCBT } from '../../context/CBTContext';
import {
  Users,
  Clock,
  Unlock,
  AlertTriangle,
  Send,
  PlusCircle,
  Radio,
  XCircle,
  UserCheck,
  Search,
  Filter,
  Volume2,
  VolumeX,
  Trash2,
  Mic,
  MicOff,
  ShieldAlert,
  CheckCircle2,
  Flame,
  BellRing,
  Building2,
  Megaphone,
  ArrowLeft,
  ClipboardCheck,
  Edit3,
  Copy,
  Check,
  RotateCcw,
  FileText,
  X,
  ExternalLink,
  Lock
} from 'lucide-react';
import { ExamSession, User, AttendanceStatus } from '../../types/cbt';
import { AttendanceStatusModal } from '../common/AttendanceStatusModal';
import { PaginationBar } from '../common/PaginationBar';
import { getExamInactiveLabel, getTodayIsoDate, isExamLiveNow } from '../../utils/examSchedule';
import { formatSessionScore, hasValidSessionScore } from '../../utils/scoreUtils';

export interface ProctorConsoleProps {
  initialExamId?: string;
  onBackToExams?: () => void;
  onSelectExamChange?: (examId: string) => void;
}

export const ProctorConsole: React.FC<ProctorConsoleProps> = ({ initialExamId, onBackToExams, onSelectExamChange }) => {
  const {
    users,
    exams,
    examSessions,
    broadcastMessages,
    sendProctorBroadcast,
    clearBroadcasts,
    unlockStudent,
    resetStudentSession,
    extendStudentTime,
    forceSubmitStudentSession,
    updateStudentAttendance,
    schoolProfile,
    updateAudioProctoringSettings,
    disciplineNotes,
    generateNewToken,
    currentUser,
    isSessionStreamLive,
  } = useCBT();

  const [clockTick, setClockTick] = useState<number>(() => Math.floor(Date.now() / 30000));
  useEffect(() => {
    const id = setInterval(() => setClockTick(Math.floor(Date.now() / 30000)), 30000);
    return () => clearInterval(id);
  }, []);

  const nowDate = useMemo(() => new Date(clockTick * 30000), [clockTick]);
  const todayIso = getTodayIsoDate(nowDate);
  const defaultExamId = useMemo(() => {
    if (initialExamId) return initialExamId;
    const firstLive = exams.find(e => isExamLiveNow(e, nowDate));
    const todayActive = exams.find(e => e.examDate === todayIso && e.status !== 'draft');
    const anyOngoing = exams.find(e => e.status === 'ongoing');
    const anyPublished = exams.find(e => e.status === 'published');
    return firstLive?.id || todayActive?.id || anyOngoing?.id || anyPublished?.id || exams[0]?.id || 'ALL';
  }, [initialExamId, exams, todayIso, nowDate]);

  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [selectedExamFilter, setSelectedExamFilter] = useState<string>(defaultExamId);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  useEffect(() => {
    if (initialExamId) {
      setSelectedExamFilter(initialExamId);
    }
  }, [initialExamId]);

  // Attendance Status Modal state (Ujian Tertulis, Sakit, Izin, Absen, CBT)
  const [attendanceModalStudent, setAttendanceModalStudent] = useState<User | null>(null);
  const [attendanceChoice, setAttendanceChoice] = useState<AttendanceStatus>('cbt');
  const [attendanceManualScore, setAttendanceManualScore] = useState<number>(75);
  const [attendanceNotes, setAttendanceNotes] = useState<string>('');
  const [searchStudent, setSearchStudent] = useState<string>('');
  const [broadcastInput, setBroadcastInput] = useState<string>('');
  const [broadcastTarget, setBroadcastTarget] = useState<string>('ALL');
  const [broadcastPriority, setBroadcastPriority] = useState<'normal' | 'urgent'>('normal');
  const [quickExtendMinutes, setQuickExtendMinutes] = useState<number>(10);
  const [activeSubTab, setActiveSubTab] = useState<'seatmap' | 'sessions' | 'audio' | 'broadcast'>('seatmap');
  const [seatPage, setSeatPage] = useState<number>(1);
  const [seatsPerPage, setSeatsPerPage] = useState<number>(24);
  const [sessionsPage, setSessionsPage] = useState<number>(1);
  const [audioPage, setAudioPage] = useState<number>(1);
  const [audioNotesPage, setAudioNotesPage] = useState<number>(1);
  const [broadcastPage, setBroadcastPage] = useState<number>(1);
  const [detailModalStudentId, setDetailModalStudentId] = useState<string | null>(null);

  const students = useMemo(() => users.filter(u => u.role === 'siswa'), [users]);

  // Dynamic classrooms list from all students (e.g. VII-1, VII-2, VIII-1, dst.)
  const dynamicClasses: string[] = useMemo(() => Array.from(
    new Set(students.map(s => s.kelas).filter((k): k is string => Boolean(k)))
  ).sort(), [students]);

  const getStudentSession = (studentId: string): ExamSession | undefined => {
    const matches = examSessions.filter(s => s.studentId === studentId);
    if (matches.length === 0) return undefined;
    if (selectedExamFilter !== 'ALL') {
      return matches.find(s => s.examId === selectedExamFilter);
    }
    return (
      matches.find(s => s.status === 'in_progress') ||
      matches.find(s => s.status === 'blocked') ||
      matches.find(s => s.status === 'submitted') ||
      matches[0]
    );
  };

  // Filter students based on classroom and search, prioritizing active/blocked/submitted students on Page 1
  const filteredStudents = useMemo(() => {
    const getPriority = (st: User) => {
      const ses = getStudentSession(st.id);
      if (ses?.status === 'blocked' || (selectedExamFilter === 'ALL' && st.statusLogin === 'terkunci')) return 4;
      if (ses?.status === 'in_progress') return 3;
      if (ses?.status === 'submitted') return 2;
      if (ses) return 1;
      return 0;
    };
    return students
      .filter(s => {
        const matchClass = selectedClass === 'ALL' || s.kelas === selectedClass;
        const matchSearch =
          s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
          (s.nisn && s.nisn.includes(searchStudent)) ||
          (s.kelas && s.kelas.toLowerCase().includes(searchStudent.toLowerCase()));
        return matchClass && matchSearch;
      })
      .sort((a, b) => getPriority(b) - getPriority(a));
  }, [students, selectedClass, searchStudent, examSessions, selectedExamFilter]);

  // Detailed Class & Room Noise Ranking calculation to identify the loudest class
  interface ClassNoiseStat {
    className: string;
    roomName: string;
    studentCount: number;
    inProgressCount: number;
    avgDb: number;
    maxDb: number;
    whisperCount: number;
    blockedCount: number;
    isNoisiest: boolean;
    noiseScore: number;
    acousticStatus: 'hening' | 'waspada' | 'ribut';
  }

  const classNoiseStats: ClassNoiseStat[] = useMemo(() => {
    const groupMap = new Map<string, { students: User[]; sessions: (ExamSession | undefined)[] }>();

    students.forEach(st => {
      const clsKey = st.kelas || 'Umum';
      if (!groupMap.has(clsKey)) {
        groupMap.set(clsKey, { students: [], sessions: [] });
      }
      const grp = groupMap.get(clsKey)!;
      grp.students.push(st);
      grp.sessions.push(getStudentSession(st.id));
    });

    const list: ClassNoiseStat[] = [];
    groupMap.forEach((grp, cls) => {
      let totalDb = 0;
      let countWithDb = 0;
      let maxDb = 0;
      let whisperCount = 0;
      let inProgress = 0;
      let blocked = 0;

      grp.students.forEach((st, i) => {
        const ses = grp.sessions[i];
        if (ses?.status === 'in_progress') inProgress++;
        if (ses?.status === 'blocked' || (selectedExamFilter === 'ALL' && st.statusLogin === 'terkunci')) blocked++;
        if (ses && (ses.audioViolationsCount || 0) > 0) {
          whisperCount += (ses.audioViolationsCount || 0);
        }
        if (ses && typeof ses.currentAudioLevel === 'number' && ses.currentAudioLevel > 0) {
          const db = ses.avgAudioLevel && ses.avgAudioLevel > 0 ? ses.avgAudioLevel : ses.currentAudioLevel;
          totalDb += db;
          countWithDb++;
          const peak = Math.max(ses.currentAudioLevel, ses.maxAudioLevel || 0);
          if (peak > maxDb) maxDb = peak;
        }
      });

      const avgDb = countWithDb > 0 ? Math.round(totalDb / countWithDb) : 0;
      const primaryRoom = `Ruang Kelas ${cls}`;
      const noiseScore = avgDb + (whisperCount * 12) + (maxDb >= 48 ? 15 : 0);

      const acousticStatus: 'hening' | 'waspada' | 'ribut' =
        avgDb >= 45 || whisperCount >= 2 || maxDb >= 55
          ? 'ribut'
          : avgDb >= 38 || whisperCount >= 1
          ? 'waspada'
          : 'hening';

      list.push({
        className: cls,
        roomName: primaryRoom,
        studentCount: grp.students.length,
        inProgressCount: inProgress,
        avgDb,
        maxDb,
        whisperCount,
        blockedCount: blocked,
        isNoisiest: false,
        noiseScore,
        acousticStatus,
      });
    });

    list.sort((a, b) => b.noiseScore - a.noiseScore);

    if (list.length > 0 && (list[0].avgDb >= 36 || list[0].whisperCount > 0)) {
      list[0].isNoisiest = true;
    }

    return list;
  }, [students, examSessions, selectedExamFilter]);

  const loudestClass = classNoiseStats.length > 0 && (classNoiseStats[0].isNoisiest || classNoiseStats[0].avgDb >= 36 || classNoiseStats[0].whisperCount > 0)
    ? classNoiseStats[0]
    : null;

  // Status statistics
  const totalInRoom = filteredStudents.length;
  const inProgressCount = filteredStudents.filter(s => {
    const ses = getStudentSession(s.id);
    return ses?.status === 'in_progress';
  }).length;
  const blockedCount = filteredStudents.filter(s => {
    const ses = getStudentSession(s.id);
    return ses?.status === 'blocked' || (selectedExamFilter === 'ALL' && s.statusLogin === 'terkunci');
  }).length;
  const submittedCount = filteredStudents.filter(s => {
    const ses = getStudentSession(s.id);
    return ses?.status === 'submitted';
  }).length;
  const notStartedCount = totalInRoom - inProgressCount - blockedCount - submittedCount;
  const audioViolationsCount = filteredStudents.filter(s => {
    const ses = getStudentSession(s.id);
    return (ses?.audioViolationsCount || 0) > 0;
  }).length;

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastInput.trim()) return;
    sendProctorBroadcast(broadcastInput, broadcastTarget, broadcastPriority);
    setBroadcastInput('');
  };

  const handleCopyToken = (t: string) => {
    navigator.clipboard.writeText(t);
    setCopiedToken(t);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const buildNewTabUrl = (examId: string) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'konsol_proktor');
      if (examId && examId !== 'ALL') {
        url.searchParams.set('examId', examId);
      } else {
        url.searchParams.delete('examId');
      }
      return url.toString();
    } catch {
      return examId && examId !== 'ALL'
        ? `?tab=konsol_proktor&examId=${encodeURIComponent(examId)}`
        : '?tab=konsol_proktor';
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined' || currentUser.role !== 'admin') return;
    const prevTitle = document.title;
    const selectedExamObj = exams.find(e => e.id === selectedExamFilter);
    const label = selectedExamFilter === 'ALL'
      ? 'Semua Mapel'
      : selectedExamObj?.subject || selectedExamObj?.title || 'Konsol Proktor';
    document.title = `(${inProgressCount} Ujian) Live Proktor: ${label}`;
    return () => {
      document.title = prevTitle;
    };
  }, [currentUser.role, exams, selectedExamFilter, inProgressCount]);

  return (
    <div className="space-y-6">
      {/* EXAM PICKER & STATUS STRIP (Mempermudah proktor saat ada multiple ujian dalam 1 hari) */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {onBackToExams && (
                <button
                  type="button"
                  onClick={onBackToExams}
                  className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="Kembali ke Daftar Paket Ujian"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Paket Ujian</span>
                </button>
              )}
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                Live Proctoring Terpadu Paket Ujian
              </span>
            </div>

            {/* Exam selector dropdown */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-300 font-medium">Pilih Jadwal Ujian:</span>
              <select
                value={selectedExamFilter}
                onChange={e => {
                  const val = e.target.value;
                  setSelectedExamFilter(val);
                  onSelectExamChange?.(val);
                }}
                className="py-1.5 px-3 bg-white text-slate-900 text-xs font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-xs cursor-pointer max-w-md"
              >
                {exams.length === 0 ? (
                  <option value="ALL">Belum Ada Jadwal Ujian Aktif (Mode Standby Ruang)</option>
                ) : (
                  <>
                    {exams.map(ex => {
                      const activeCount = examSessions.filter(
                        s => s.examId === ex.id && s.status === 'in_progress'
                      ).length;
                      const isLive = isExamLiveNow(ex, nowDate);
                      return (
                        <option key={ex.id} value={ex.id}>
                          {ex.title} ({ex.subject} - {ex.gradeLevel}){isLive ? ' [LIVE]' : ` [${getExamInactiveLabel(ex, nowDate)}]`}
                          {activeCount > 0 ? ` — ${activeCount} Ujian` : ''}
                        </option>
                      );
                    })}
                    <option value="ALL">Semua Paket Ujian</option>
                  </>
                )}
              </select>
              {currentUser.role === 'admin' && exams.length > 0 && (() => {
                const pickedExam = exams.find(e => e.id === selectedExamFilter);
                const canOpenNewTab = Boolean(pickedExam && isExamLiveNow(pickedExam, nowDate));
                return canOpenNewTab ? (
                  <a
                    href={buildNewTabUrl(selectedExamFilter)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xs transition-colors whitespace-nowrap"
                    title="Buka pemantauan khusus mapel yang sedang berlangsung ini di tab browser baru"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka di Tab Baru</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="py-1.5 px-3 bg-white/10 text-slate-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 border border-white/15 cursor-not-allowed whitespace-nowrap"
                    title="Tab Baru hanya dapat dibuka untuk satu jadwal ujian yang sedang berlangsung (menghemat beban server)"
                  >
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {selectedExamFilter === 'ALL'
                        ? 'Pilih 1 Mapel Aktif'
                        : getExamInactiveLabel(pickedExam, nowDate)}
                    </span>
                  </button>
                );
              })()}
            </div>

            {(() => {
              const activeExam = exams.find(e => e.id === selectedExamFilter) || exams[0];
              if (!activeExam) {
                return (
                  <div className="text-xs text-indigo-200 pt-0.5">
                    Belum ada jadwal ujian dibuat. Seluruh {students.length} siswa resmi berada dalam status <strong className="text-white">Standby / Offline</strong>.
                  </div>
                );
              }
              const activeIsLive = isExamLiveNow(activeExam, nowDate);
              return (
                <div className="space-y-1.5 pt-0.5">
                  <div className="text-xs text-slate-300 flex flex-wrap items-center gap-3">
                    <span>Guru/Pengawas: <strong className="text-white">{activeExam.teacherName}</strong></span>
                    <span>•</span>
                    <span>Jam: <strong className="text-white">{activeExam.startTime} - {activeExam.endTime} ({activeExam.durationMinutes} menit)</strong></span>
                    <span>•</span>
                    <span>KKM: <strong className="text-white">{activeExam.kkm}</strong></span>
                    {activeExam.requiredAgama && (
                      <>
                        <span>•</span>
                        <span className="text-amber-300 font-semibold">Khusus: {activeExam.requiredAgama}</span>
                      </>
                    )}
                  </div>
                  <div className="text-[11px] flex flex-wrap items-center gap-2">
                    {selectedExamFilter !== 'ALL' && activeIsLive && isSessionStreamLive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Stream Khusus Mapel Ini (Hemat Kuota Server)</span>
                      </span>
                    ) : selectedExamFilter === 'ALL' && isSessionStreamLive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/30 text-amber-200 font-semibold">
                        <span>Memantau Semua Ujian Berlangsung — Disarankan pilih 1 mapel &amp; buka Tab Baru agar lebih ringan</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-slate-200 font-semibold">
                        <Lock className="w-3 h-3 text-slate-300" />
                        <span>
                          Mode Hemat Kuota • {getExamInactiveLabel(activeExam, nowDate)} (Real-time stream dimatikan otomatis)
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Active Token Box & Quick Action */}
          {(() => {
            const activeExam = exams.find(e => e.id === selectedExamFilter) || exams[0];
            if (!activeExam) return null;
            return (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 flex items-center gap-4 self-start lg:self-auto shrink-0">
                <div className="text-left">
                  <div className="text-[10px] text-indigo-200 uppercase font-semibold">Token Akses</div>
                  <div className="font-mono font-black text-xl text-amber-300 tracking-wider">
                    {activeExam.token}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => handleCopyToken(activeExam.token)}
                    className="px-2.5 py-1 bg-white text-slate-900 hover:bg-slate-100 rounded-md text-[11px] font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                    title="Salin Token Ujian"
                  >
                    {copiedToken === activeExam.token ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => generateNewToken(activeExam.id)}
                    className="px-2.5 py-1 bg-white/15 hover:bg-white/25 text-white rounded-md text-[10px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Generate Token Baru"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Ganti</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* SUB-TABS & QUICK CONTROLS */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="text-lg font-bold text-slate-900">Ruang Pengawasan CBT Real-Time</h3>
              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[11px] font-bold rounded-full border border-indigo-100">
                Live Console
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Pantau denah meja siswa di ruang kelas masing-masing, status peserta, sensor anti-bisik, deteksi kebisingan kelas, dan siaran pengumuman.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveSubTab('seatmap')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeSubTab === 'seatmap'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Denah Meja Siswa
            </button>
            <button
              onClick={() => setActiveSubTab('sessions')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeSubTab === 'sessions'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Daftar Sesi
            </button>
            <button
              onClick={() => setActiveSubTab('audio')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'audio'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Anti-Bisik {audioViolationsCount > 0 ? `(${audioViolationsCount})` : ''}</span>
            </button>
            <button
              onClick={() => setActiveSubTab('broadcast')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'broadcast'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Broadcast ({broadcastMessages.length})</span>
            </button>
          </div>
        </div>

        {/* STATS OVERVIEW RIBBON */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5 pt-4 border-t border-slate-100">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
            <div className="text-[11px] text-slate-500 uppercase font-semibold">Total Peserta</div>
            <div className="text-xl font-bold font-mono text-slate-800 mt-0.5">{totalInRoom}</div>
          </div>
          <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200">
            <div className="text-[11px] text-emerald-700 uppercase font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Mengerjakan
            </div>
            <div className="text-xl font-bold font-mono text-emerald-700 mt-0.5">{inProgressCount}</div>
          </div>
          <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-200">
            <div className="text-[11px] text-rose-700 uppercase font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Terkunci / Pelanggaran
            </div>
            <div className="text-xl font-bold font-mono text-rose-700 mt-0.5">{blockedCount}</div>
          </div>
          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200">
            <div className="text-[11px] text-blue-700 uppercase font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Selesai Dikumpulkan
            </div>
            <div className="text-xl font-bold font-mono text-blue-700 mt-0.5">{submittedCount}</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-[11px] text-slate-500 uppercase font-semibold">Belum Mulai</div>
            <div className="text-xl font-bold font-mono text-slate-700 mt-0.5">{notStartedCount}</div>
          </div>
        </div>

        {/* LOUDEST CLASS / NOISIEST ROOM REAL-TIME ALERT BANNER */}
        {loudestClass && (
          <div className="mt-4 p-3.5 bg-gradient-to-r from-rose-50 via-amber-50 to-rose-50 border border-rose-300 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0 animate-pulse">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-rose-900">
                    DETEKSI RUANG KELAS PALING RIBUT:
                  </span>
                  <span className="px-2.5 py-0.5 bg-rose-600 text-white font-bold rounded-full text-[10px] uppercase tracking-wider animate-pulse">
                    Ruang Kelas {loudestClass.className}
                  </span>
                </div>
                <p className="text-[11px] text-rose-800 mt-0.5">
                  Rata-rata suara vokal: <strong className="font-mono text-rose-900">{loudestClass.avgDb} dB SPL</strong> · Puncak: <strong className="font-mono text-rose-900">{loudestClass.maxDb} dB</strong> · <span className="font-bold">{loudestClass.whisperCount}x insiden bisikan</span> terdeteksi di ruang kelas ini.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedClass(loudestClass.className);
                  setActiveSubTab('seatmap');
                }}
                className="px-2.5 py-1.5 bg-white hover:bg-rose-100 text-rose-800 border border-rose-300 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                title="Filter langsung denah meja ke ruang kelas ini"
              >
                <span>Fokus ke Ruang {loudestClass.className}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sendProctorBroadcast(
                    `PERINGATAN KHUSUS RUANG KELAS ${loudestClass.className}: Ruangan kelas Anda terdeteksi paling ribut (${loudestClass.avgDb} dB). Seluruh siswa wajib hening segera!`,
                    loudestClass.className,
                    'urgent'
                  );
                }}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-xs"
                title="Kirim siaran peringatan hening khusus ke ruang kelas ini"
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>Tegur Ruang Kelas Ini</span>
              </button>
            </div>
          </div>
        )}

        {/* FILTERS TOOLBAR: RUANG KELAS UJIAN (DROPDOWN RAPI) */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-700 flex items-center gap-1 whitespace-nowrap">
              <Building2 className="w-3.5 h-3.5 text-indigo-600" /> Ruang Kelas:
            </span>
            <select
              value={selectedClass}
              onChange={e => {
                setSelectedClass(e.target.value);
                setSeatPage(1);
                setSessionsPage(1);
                setAudioPage(1);
              }}
              className="py-1.5 px-3 text-xs border border-slate-300 rounded-lg bg-white font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="ALL">Semua Ruang Kelas ({students.length} Siswa)</option>
              {dynamicClasses.map(cls => {
                const stat = classNoiseStats.find(s => s.className === cls);
                const dbSuffix = stat && stat.avgDb > 0 ? ` · ${stat.avgDb}dB` : '';
                return (
                  <option key={cls} value={cls}>
                    Ruang {cls} ({stat?.studentCount ?? 0} siswa{dbSuffix})
                  </option>
                );
              })}
            </select>
            {selectedClass !== 'ALL' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedClass('ALL');
                  setSeatPage(1);
                  setSessionsPage(1);
                  setAudioPage(1);
                }}
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                Reset Ruang
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama, NISN, atau kelas..."
                value={searchStudent}
                onChange={e => {
                  setSearchStudent(e.target.value);
                  setSeatPage(1);
                  setSessionsPage(1);
                  setAudioPage(1);
                }}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: DENAH TEMPAT DUDUK LAB (SEAT MAP VISUAL) */}
      {activeSubTab === 'seatmap' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span>Denah Meja Ujian ({selectedClass === 'ALL' ? 'Semua Ruang Kelas' : `Ruang Kelas ${selectedClass}`})</span>
              </h4>
              <p className="text-xs text-slate-500">
                Klik kartu meja siswa untuk melakukan aksi proktor cepat (Buka Kunci, +Waktu, Force Submit).
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500" />
                <span>Mengerjakan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-400" />
                <span>Peringatan Keluar Tab</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-600" />
                <span>Terkunci</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-blue-600" />
                <span>Selesai</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-300" />
                <span>Standby / Offline</span>
              </div>
            </div>
          </div>

          {/* GRID COMPUTER SEATS */}
          {(() => {
            const totalSeatPages = Math.max(1, Math.ceil(filteredStudents.length / seatsPerPage));
            const currentSeatPage = Math.min(seatPage, totalSeatPages);
            const pagedStudents = filteredStudents.slice((currentSeatPage - 1) * seatsPerPage, currentSeatPage * seatsPerPage);

            return (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 pt-2">
                  {pagedStudents.map((student, idx) => {
                    const globalIdx = (currentSeatPage - 1) * seatsPerPage + idx;
              const session = getStudentSession(student.id);
              const isBlocked = session?.status === 'blocked' || (selectedExamFilter === 'ALL' && student.statusLogin === 'terkunci');
              const isInProgress = session?.status === 'in_progress';
              const isSubmitted = session?.status === 'submitted';
              const hasViolations = (session?.violationsCount || 0) > 0;

              // Border and header color
              let statusBorder = 'border-slate-200 bg-white hover:border-slate-300';
              let statusTag = 'bg-slate-100 text-slate-600';
              let statusLabel = 'Standby';

              if (isBlocked) {
                statusBorder = 'border-rose-300 bg-rose-50/40 hover:border-rose-400 ring-1 ring-rose-200';
                statusTag = 'bg-rose-600 text-white animate-pulse';
                statusLabel = 'TERKUNCI';
              } else if (isInProgress && hasViolations) {
                statusBorder = 'border-amber-300 bg-amber-50/40 hover:border-amber-400';
                statusTag = 'bg-amber-500 text-white';
                statusLabel = `${session?.violationsCount}x Peringatan`;
              } else if (session?.attendanceStatus === 'tertulis') {
                statusBorder = 'border-purple-300 bg-purple-50/40 hover:border-purple-400';
                statusTag = 'bg-purple-600 text-white';
                statusLabel = `Tertulis (${formatSessionScore(session)})`;
              } else if (session?.attendanceStatus === 'sakit') {
                statusBorder = 'border-amber-300 bg-amber-50/40 hover:border-amber-400';
                statusTag = 'bg-amber-600 text-white';
                statusLabel = 'Sakit';
              } else if (session?.attendanceStatus === 'izin') {
                statusBorder = 'border-sky-300 bg-sky-50/40 hover:border-sky-400';
                statusTag = 'bg-sky-600 text-white';
                statusLabel = 'Izin';
              } else if (session?.attendanceStatus === 'absen') {
                statusBorder = 'border-rose-300 bg-rose-50/40 hover:border-rose-400';
                statusTag = 'bg-rose-700 text-white';
                statusLabel = 'Absen / Alpa';
              } else if (isInProgress) {
                statusBorder = 'border-emerald-300 bg-emerald-50/30 hover:border-emerald-400';
                statusTag = 'bg-emerald-600 text-white';
                statusLabel = 'Mengerjakan';
              } else if (isSubmitted) {
                statusBorder = 'border-blue-200 bg-blue-50/30 hover:border-blue-300';
                statusTag = 'bg-blue-600 text-white';
                statusLabel = hasValidSessionScore(session) ? `Nilai: ${session!.score}` : 'Selesai';
              }

              const seatNo = `Meja-${String(globalIdx + 1).padStart(2, '0')}`;
              const sessionExam = session ? exams.find(e => e.id === session.examId) : undefined;
              const answeredCount = session ? (session.answeredCount ?? Object.values(session.answers || {}).filter(a => a.selectedOption !== '').length) : 0;
              const totalQCount = session?.totalQuestionsCount || sessionExam?.totalQuestions || 10;
              const progressPct = totalQCount > 0 ? Math.min(100, Math.round((answeredCount / totalQCount) * 100)) : 0;
              const currentQNum = session?.currentQuestionNumber || 1;
              const minsLeft = session ? Math.floor(session.remainingSeconds / 60) : 0;
              const hasAudioReading = typeof session?.currentAudioLevel === 'number' && session.currentAudioLevel > 0;
              const audioDb = hasAudioReading ? session!.currentAudioLevel! : 0;

              return (
                <div
                  key={student.id}
                  className={`rounded-xl border p-3 flex flex-col justify-between transition-all shadow-xs ${statusBorder}`}
                >
                  <div>
                    {/* Top Seat Header */}
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                      <span className="font-mono text-xs font-bold text-slate-800">{seatNo}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusTag}`}>
                        {statusLabel}
                      </span>
                    </div>

                    {/* Student Info */}
                    <div className="mt-2 space-y-1">
                      <div className="font-bold text-xs text-slate-900 truncate" title={student.name}>
                        {student.name}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between">
                        <span>Ruang Kelas {student.kelas}</span>
                        <span>NISN: {student.nisn || '-'}</span>
                      </div>
                      {sessionExam && selectedExamFilter === 'ALL' && (
                        <div className="text-[10px] font-semibold text-indigo-700 truncate" title={sessionExam.subject}>
                          {sessionExam.subject}
                        </div>
                      )}
                    </div>

                    {/* Question Progress indicator (4-min checkpoints + live) */}
                    {session && (isInProgress || isSubmitted || isBlocked) && (
                      <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-600 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-indigo-700">Soal No. {currentQNum}</span>
                          <span className="font-mono font-semibold text-slate-700">
                            {answeredCount}/{totalQCount} ({progressPct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isSubmitted ? 'bg-blue-600' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                          <span>{session.lastProgressSyncAt ? `Sync ${session.lastProgressSyncAt}` : 'Progres aktif'}</span>
                          {isInProgress && <span className="font-bold text-indigo-700">{minsLeft}m sisa</span>}
                        </div>
                      </div>
                    )}

                    {/* Live Audio / Whisper Sensor indicator (10-min history + live baseline) */}
                    {session && (
                      <div className="mt-1.5 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono">
                        <span className="flex items-center gap-1">
                          <Mic className={`w-3 h-3 ${
                            (session.audioViolationsCount || 0) > 0
                              ? 'text-rose-500 animate-pulse'
                              : !hasAudioReading
                              ? 'text-slate-400'
                              : audioDb >= 48
                              ? 'text-rose-500'
                              : audioDb >= 38
                              ? 'text-amber-500'
                              : 'text-emerald-500'
                          }`} />
                          <span className={
                            (session.audioViolationsCount || 0) > 0
                              ? 'text-rose-600 font-bold'
                              : !hasAudioReading
                              ? 'text-slate-400'
                              : audioDb >= 48
                              ? 'text-rose-600 font-bold'
                              : audioDb >= 38
                              ? 'text-amber-600 font-bold'
                              : 'text-emerald-700 font-semibold'
                          }>
                            {hasAudioReading ? `${audioDb} dB` : '-- dB'}
                          </span>
                        </span>
                        {(session.audioViolationsCount || 0) > 0 ? (
                          <span className="px-1 py-0.2 bg-rose-100 text-rose-700 font-bold rounded text-[9px] animate-pulse">
                            {session.audioViolationsCount}x Bisik
                          </span>
                        ) : !hasAudioReading ? (
                          <span className="text-slate-400 text-[9px]">Standby</span>
                        ) : audioDb >= 48 ? (
                          <span className="text-rose-600 font-bold text-[9px]">Ribut</span>
                        ) : audioDb >= 38 ? (
                          <span className="text-amber-600 font-semibold text-[9px]">Desas-desus</span>
                        ) : (
                          <span className="text-emerald-600 text-[9px]">Hening</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quick Proctor Actions for this Seat */}
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 justify-between">
                    {isBlocked ? (
                      <button
                        onClick={() => unlockStudent(student.id)}
                        className="flex-1 py-1 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        title="Buka Kunci Akun Siswa"
                      >
                        <Unlock className="w-3 h-3" />
                        <span>Buka Kunci</span>
                      </button>
                    ) : isInProgress ? (
                      <div className="flex items-center gap-1 flex-1">
                        <button
                          onClick={() => extendStudentTime(student.id, 10)}
                          className="flex-1 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded border border-indigo-200 transition-colors cursor-pointer"
                          title="Tambah 10 menit waktu pengerjaan"
                        >
                          +10m
                        </button>
                        <button
                          onClick={() => forceSubmitStudentSession(student.id)}
                          className="py-1 px-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 text-[10px] rounded transition-colors cursor-pointer"
                          title="Kumpulkan Paksa (Force Submit)"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : !session || session.status === 'not_started' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setAttendanceModalStudent(student);
                          setAttendanceChoice('tertulis');
                          setAttendanceManualScore(session?.score ?? 75);
                          setAttendanceNotes(session?.attendanceNotes || '');
                        }}
                        className="flex-1 py-1 bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-bold rounded transition-colors cursor-pointer"
                        title="Alihkan siswa standby ke Ujian Tertulis & input nilai"
                      >
                        Ujian Tertulis
                      </button>
                    ) : (
                      <button
                        onClick={() => resetStudentSession(student.id, session?.id)}
                        className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold rounded transition-colors cursor-pointer"
                        title="Reset sesi pengerjaan ujian"
                      >
                        Reset Sesi
                      </button>
                    )}
                    {session && (
                      <button
                        type="button"
                        onClick={() => setDetailModalStudentId(student.id)}
                        className="py-1 px-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold rounded border border-indigo-200 transition-colors cursor-pointer"
                        title="Lihat Detail Progres (4 Menit) & Histori Suara (10 Menit)"
                      >
                        <FileText className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setAttendanceModalStudent(student);
                        setAttendanceChoice(
                          session?.attendanceStatus || (session ? 'cbt' : 'tertulis')
                        );
                        setAttendanceManualScore(session?.score ?? 75);
                        setAttendanceNotes(session?.attendanceNotes || '');
                      }}
                      className="py-1 px-2 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-[10px] font-semibold rounded transition-colors cursor-pointer flex items-center gap-1"
                      title="Ubah Status Kehadiran (Ujian Tertulis / Sakit / Izin / Absen)"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Status</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Seat Pagination */}
          <PaginationBar
            className="rounded-b-xl mt-2"
            currentPage={currentSeatPage}
            totalItems={filteredStudents.length}
            itemsPerPage={seatsPerPage}
            onPageChange={setSeatPage}
            perPageOptions={[12, 24, 36, 60]}
            onItemsPerPageChange={setSeatsPerPage}
            itemLabel="meja siswa"
          />
        </>
      );
    })()}
  </div>
)}

      {/* SUB-TAB 2: DAFTAR DETAIL SESI & KONTROL TABLE */}
      {activeSubTab === 'sessions' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Daftar Status Sesi Ujian Peserta</h4>
              <p className="text-xs text-slate-500">
                Pemeriksaan detail durasi, aktivitas terakhir, dan kontrol proktor perorangan.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 font-semibold">Aksi Tambah Waktu:</span>
              <select
                value={quickExtendMinutes}
                onChange={e => setQuickExtendMinutes(Number(e.target.value))}
                className="px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none"
              >
                <option value={5}>+5 Menit</option>
                <option value={10}>+10 Menit</option>
                <option value={15}>+15 Menit</option>
                <option value={30}>+30 Menit</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">No</th>
                  <th className="py-2.5 px-3">Peserta &amp; NISN</th>
                  <th className="py-2.5 px-3">Ruang Kelas</th>
                  <th className="py-2.5 px-3">Status Ujian</th>
                  <th className="py-2.5 px-3">Progres Soal (4m)</th>
                  <th className="py-2.5 px-3">Sisa Waktu</th>
                  <th className="py-2.5 px-3">Suara (10m) &amp; Tab</th>
                  <th className="py-2.5 px-3">Aktivitas Terakhir</th>
                  <th className="py-2.5 px-3 text-right">Tindakan Proktor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(() => {
                  const sessionsPerPage = 15;
                  const safeSessionsPage = Math.min(sessionsPage, Math.max(1, Math.ceil(filteredStudents.length / sessionsPerPage)));
                  const pagedSessionStudents = filteredStudents.slice((safeSessionsPage - 1) * sessionsPerPage, safeSessionsPage * sessionsPerPage);
                  if (pagedSessionStudents.length === 0) {
                    return (
                      <tr>
                        <td colSpan={9} className="py-10 text-center text-slate-400">
                          Tidak ada peserta ujian yang cocok dengan filter atau pencarian.
                        </td>
                      </tr>
                    );
                  }
                  return pagedSessionStudents.map((st, idx) => {
                  const globalIdx = (safeSessionsPage - 1) * sessionsPerPage + idx;
                  const session = getStudentSession(st.id);
                  const sessionExam = session ? exams.find(e => e.id === session.examId) : undefined;
                  const isBlocked = session?.status === 'blocked' || (selectedExamFilter === 'ALL' && st.statusLogin === 'terkunci');
                  const isInProgress = session?.status === 'in_progress';
                  const isSubmitted = session?.status === 'submitted';

                  const answeredCount = session ? (session.answeredCount ?? Object.values(session.answers || {}).filter(a => a.selectedOption !== '').length) : 0;
                  const totalQCount = session?.totalQuestionsCount || sessionExam?.totalQuestions || 10;
                  const progressPct = totalQCount > 0 ? Math.min(100, Math.round((answeredCount / totalQCount) * 100)) : 0;
                  const currentQNum = session?.currentQuestionNumber || 1;

                  const hours = session ? Math.floor(session.remainingSeconds / 3600) : 0;
                  const minutes = session ? Math.floor((session.remainingSeconds % 3600) / 60) : 0;
                  const seconds = session ? session.remainingSeconds % 60 : 0;
                  const timeFormatted = `${hours > 0 ? `${hours}:` : ''}${
                    minutes < 10 ? `0${minutes}` : minutes
                  }:${seconds < 10 ? `0${seconds}` : seconds}`;

                  return (
                    <tr key={st.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono text-slate-500">{globalIdx + 1}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{st.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{st.nisn || '-'}</div>
                        {sessionExam && selectedExamFilter === 'ALL' && (
                          <div className="text-[10px] font-semibold text-indigo-700 truncate max-w-[180px]">{sessionExam.subject}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-800">Ruang Kelas {st.kelas}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        {isBlocked ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
                            Terkunci (Kecurangan)
                          </span>
                        ) : isInProgress ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                            Sedang Mengerjakan
                          </span>
                        ) : isSubmitted ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 border border-blue-200">
                            {hasValidSessionScore(session) ? `Selesai (Skor: ${session!.score})` : 'Selesai (-)'}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600">
                            Belum Memulai
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        {session ? (
                          <div className="w-32 space-y-1">
                            <div className="flex items-center justify-between text-[11px] font-mono">
                              <span className="font-bold text-indigo-700">Soal #{currentQNum}</span>
                              <span className="text-slate-700 font-semibold">{answeredCount}/{totalQCount} ({progressPct}%)</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${isSubmitted ? 'bg-blue-600' : 'bg-emerald-500'}`}
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                            {session.lastProgressSyncAt && (
                              <div className="text-[9px] text-slate-400 font-mono">
                                Sync: {session.lastProgressSyncAt}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400 font-mono">-</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-800">
                        {isInProgress ? timeFormatted : '-'}
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <div className="space-y-0.5">
                          {session && session.violationsCount > 0 ? (
                            <span className="text-rose-600 font-bold block">{session.violationsCount}x tab blur</span>
                          ) : (
                            <span className="text-slate-400 block">0x tab</span>
                          )}
                          {session && (session.audioViolationsCount || 0) > 0 ? (
                            <span className="text-amber-700 font-bold text-[11px] flex items-center gap-1">
                              <Mic className="w-3 h-3 text-amber-500" />
                              <span>{session.audioViolationsCount}x bisik ({session.currentAudioLevel || '-'} dB)</span>
                            </span>
                          ) : session && typeof session.currentAudioLevel === 'number' && session.currentAudioLevel > 0 ? (
                            <span className="text-slate-600 text-[10px] flex items-center gap-1">
                              <Mic className="w-2.5 h-2.5 text-emerald-500" />
                              <span>{session.currentAudioLevel} dB {session.lastAudioSyncAt ? `(${session.lastAudioSyncAt})` : ''}</span>
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px]">-- dB</span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 text-[11px] truncate max-w-[150px]">
                        {session?.lastActive || 'Tidak aktif'}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {session && (
                            <button
                              type="button"
                              onClick={() => setDetailModalStudentId(st.id)}
                              className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold border border-indigo-200 cursor-pointer flex items-center gap-1"
                              title="Lihat histori suara per menit & progres pengerjaan tiap 4 menit"
                            >
                              <FileText className="w-3 h-3" />
                              <span>Histori</span>
                            </button>
                          )}
                          {isBlocked && (
                            <button
                              onClick={() => unlockStudent(st.id)}
                              className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Unlock className="w-3 h-3" /> Buka Kunci
                            </button>
                          )}
                          {isInProgress && (
                            <>
                              <button
                                onClick={() => extendStudentTime(st.id, quickExtendMinutes)}
                                className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[11px] font-bold border border-indigo-200 cursor-pointer"
                                title={`Tambah ${quickExtendMinutes} menit`}
                              >
                                +{quickExtendMinutes}m
                              </button>
                              <button
                                onClick={() => forceSubmitStudentSession(st.id)}
                                className="px-2.5 py-1 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 rounded text-[11px] font-semibold border border-slate-200 cursor-pointer"
                              >
                                Selesaikan
                              </button>
                            </>
                          )}
                          {(!session || session.status === 'not_started' || session.attendanceStatus === 'tertulis') && (
                            <button
                              type="button"
                              onClick={() => {
                                setAttendanceModalStudent(st);
                                setAttendanceChoice('tertulis');
                                setAttendanceManualScore(session?.score ?? 75);
                                setAttendanceNotes(session?.attendanceNotes || '');
                              }}
                              className="px-2 py-1 bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-bold rounded cursor-pointer flex items-center gap-1"
                              title="Ubah ke Ujian Tertulis & Input Nilai Manual"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>{session?.attendanceStatus === 'tertulis' ? 'Nilai Tertulis' : 'Ujian Tertulis'}</span>
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setAttendanceModalStudent(st);
                              setAttendanceChoice(
                                session?.attendanceStatus || (session ? 'cbt' : 'tertulis')
                              );
                              setAttendanceManualScore(session?.score ?? 75);
                              setAttendanceNotes(session?.attendanceNotes || '');
                            }}
                            className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold rounded border border-indigo-200 cursor-pointer flex items-center gap-1"
                            title="Ubah Status Kehadiran (Tertulis / Sakit / Izin / Absen)"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Status</span>
                          </button>
                          {session && (
                            <button
                              onClick={() => resetStudentSession(st.id, session?.id)}
                              className="px-2 py-1 text-slate-400 hover:text-slate-700 text-[10px] rounded hover:bg-slate-100 cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                });
                })()}
              </tbody>
            </table>
            <PaginationBar
              currentPage={Math.min(sessionsPage, Math.max(1, Math.ceil(filteredStudents.length / 15)))}
              totalItems={filteredStudents.length}
              itemsPerPage={15}
              onPageChange={setSessionsPage}
              itemLabel="peserta"
            />
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SENSOR AUDIO & MONITORING ANTI-BISIK */}
      {activeSubTab === 'audio' && (
        <div className="space-y-6">
          {/* Top Controls & Sensitivity Banner */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <span>Pengaturan Sensor Audio & Deteksi Bisikan</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                        {schoolProfile.audioProctoringEnabled ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </h4>
                    <p className="text-xs text-slate-500">
                      Sistem CBT menggunakan Web Audio API dengan filter pita suara manusia (300Hz - 3400Hz) untuk mendeteksi desis bisikan dan percakapan peserta secara otomatis.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action buttons & toggle */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* On / Off Toggle */}
                <button
                  type="button"
                  onClick={() => updateAudioProctoringSettings(!schoolProfile.audioProctoringEnabled, schoolProfile.audioSensitivity || 'medium')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer border ${
                    schoolProfile.audioProctoringEnabled
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {schoolProfile.audioProctoringEnabled ? <Mic className="w-4 h-4 text-emerald-600" /> : <MicOff className="w-4 h-4 text-slate-400" />}
                  <span>{schoolProfile.audioProctoringEnabled ? 'Sensor Suara: AKTIF' : 'Sensor Suara: NONAKTIF'}</span>
                </button>

                {/* Sensitivity Selector */}
                <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs">
                  <span className="text-[11px] font-bold text-slate-500 px-2 uppercase">Sensitivitas:</span>
                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'low')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      schoolProfile.audioSensitivity === 'low'
                        ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Rendah: Ambang 62 dB (Hanya percakapan normal / keras)"
                  >
                    Rendah (62 dB)
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'medium')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      schoolProfile.audioSensitivity === 'medium' || !schoolProfile.audioSensitivity
                        ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Sedang: Ambang 48 dB (Rekomendasi - mendeteksi bisikan dan gumaman peserta)"
                  >
                    Sedang (48 dB - Bisik)
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'high')}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      schoolProfile.audioSensitivity === 'high'
                        ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Tinggi: Ambang 38 dB (Sangat sensitif - mendeteksi bisikan lirih / desas-desus)"
                  >
                    Tinggi (38 dB)
                  </button>
                </div>

                {/* Quick Broadcast Warning */}
                <button
                  type="button"
                  onClick={() => {
                    sendProctorBroadcast(
                      'PERINGATAN PROKTOR: Seluruh peserta dilarang berbisik, bergumam, atau menoleh. Sensor suara mikrofon mencatat setiap kegaduhan secara otomatis!',
                      selectedClass,
                      'urgent'
                    );
                  }}
                  className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  title="Kirim siaran teguran jangan berbisik ke seluruh peserta"
                >
                  <Radio className="w-3.5 h-3.5" />
                  <span>Siarkan Teguran Hening</span>
                </button>
              </div>
            </div>

            {/* Live Audio Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-slate-100">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                <div className="text-[11px] text-slate-500 uppercase font-semibold">Total Siswa Terpantau</div>
                <div className="text-xl font-bold font-mono text-slate-800 mt-0.5">{filteredStudents.length} Siswa</div>
              </div>
              <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200">
                <div className="text-[11px] text-emerald-700 uppercase font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Ruang Hening (&lt; 38 dB)
                </div>
                <div className="text-xl font-bold font-mono text-emerald-700 mt-0.5">
                  {filteredStudents.filter(s => {
                    const db = getStudentSession(s.id)?.currentAudioLevel;
                    return typeof db === 'number' && db > 0 && db < 38;
                  }).length} Siswa
                </div>
              </div>
              <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200">
                <div className="text-[11px] text-amber-700 uppercase font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Desas-Desus (38 - 47 dB)
                </div>
                <div className="text-xl font-bold font-mono text-amber-700 mt-0.5">
                  {filteredStudents.filter(s => {
                    const db = getStudentSession(s.id)?.currentAudioLevel;
                    return typeof db === 'number' && db >= 38 && db < 48;
                  }).length} Siswa
                </div>
              </div>
              <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-200">
                <div className="text-[11px] text-rose-700 uppercase font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  Terdeteksi Bisikan / Suara
                </div>
                <div className="text-xl font-bold font-mono text-rose-700 mt-0.5">
                  {filteredStudents.filter(s => {
                    const ses = getStudentSession(s.id);
                    return (ses?.audioViolationsCount || 0) > 0 || (typeof ses?.currentAudioLevel === 'number' && ses.currentAudioLevel >= 48);
                  }).length} Siswa
                </div>
              </div>
            </div>
          </div>

          {/* PEMBAGIAN RUANG UJIAN PER KELAS & PERINGKAT KEBISINGAN */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Flame className="w-4 h-4 text-rose-600" />
                  <span>Papan Pemantauan Kebisingan Antar Ruang Kelas</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ujian dilaksanakan di ruang kelas masing-masing dan diurutkan otomatis dari ruang kelas yang <strong>paling ribut</strong> hingga yang paling hening berdasarkan sensor suara mikrofon.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-500">
                  Total Terpantau: <strong className="text-slate-800">{classNoiseStats.length} Ruang Kelas</strong>
                </span>
              </div>
            </div>

            {/* Grid Kartu Ruang Kelas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {classNoiseStats.map((clsStat, rankIdx) => {
                const isRank1 = rankIdx === 0 && clsStat.isNoisiest;
                const isSelected = selectedClass === clsStat.className;

                let cardStyle = 'border-slate-200 bg-white hover:border-slate-300';
                let rankBadge = 'bg-slate-100 text-slate-700';

                if (isRank1) {
                  cardStyle = 'border-rose-400 bg-rose-50/50 ring-2 ring-rose-400/30';
                  rankBadge = 'bg-rose-600 text-white animate-pulse font-black';
                } else if (clsStat.acousticStatus === 'ribut') {
                  cardStyle = 'border-rose-200 bg-rose-50/30';
                  rankBadge = 'bg-rose-500 text-white';
                } else if (clsStat.acousticStatus === 'waspada') {
                  cardStyle = 'border-amber-200 bg-amber-50/30';
                  rankBadge = 'bg-amber-500 text-slate-950 font-bold';
                } else {
                  cardStyle = 'border-emerald-200/80 bg-emerald-50/20';
                  rankBadge = 'bg-emerald-600 text-white';
                }

                return (
                  <div
                    key={clsStat.className}
                    className={`rounded-2xl border p-4 flex flex-col justify-between transition-all shadow-2xs ${cardStyle}`}
                  >
                    <div>
                      {/* Top Header Card */}
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100/80">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${rankBadge}`}>
                            {isRank1 ? '🚨 #1 Paling Ribut' : `#${rankIdx + 1} ${clsStat.acousticStatus === 'ribut' ? 'Gaduh' : clsStat.acousticStatus === 'waspada' ? 'Waspada' : 'Hening'}`}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 font-medium">
                          {clsStat.studentCount} Siswa
                        </span>
                      </div>

                      {/* Class & Room Title */}
                      <div className="mt-2.5 space-y-0.5">
                        <h5 className="font-bold text-slate-900 text-sm flex items-center justify-between">
                          <span>Ruang Kelas {clsStat.className}</span>
                          <span className="font-mono text-xs font-bold text-slate-700">
                            {clsStat.avgDb > 0 ? `${clsStat.avgDb} dB SPL` : '-- dB'}
                          </span>
                        </h5>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span>Ruang Kelas {clsStat.className}</span>
                        </p>
                      </div>

                      {/* Decibel Visual Progress Bar */}
                      <div className="mt-3 space-y-1">
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              clsStat.avgDb >= 48
                                ? 'bg-rose-500'
                                : clsStat.avgDb >= 38
                                ? 'bg-amber-500'
                                : clsStat.avgDb > 0
                                ? 'bg-emerald-500'
                                : 'bg-slate-300'
                            }`}
                            style={{ width: `${clsStat.avgDb > 0 ? Math.min(100, Math.max(10, (clsStat.avgDb / 80) * 100)) : 5}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                          <span>Max: {clsStat.maxDb > 0 ? `${clsStat.maxDb} dB` : '--'}</span>
                          <span>{clsStat.whisperCount > 0 ? `${clsStat.whisperCount}x Bisik` : '0x Bisik'}</span>
                        </div>
                      </div>

                      {/* Stats chips */}
                      <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                        <div className="p-1.5 rounded-lg bg-white/80 border border-slate-100">
                          <span className="text-slate-400 block text-[9px]">Mengerjakan</span>
                          <span className="font-bold text-slate-700">{clsStat.inProgressCount} siswa</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-white/80 border border-slate-100">
                          <span className="text-slate-400 block text-[9px]">Terkunci</span>
                          <span className={`font-bold ${clsStat.blockedCount > 0 ? 'text-rose-600' : 'text-slate-600'}`}>
                            {clsStat.blockedCount} siswa
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100/80 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedClass(clsStat.className);
                          setActiveSubTab('seatmap');
                        }}
                        className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer border ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        Pantau Meja Ruang {clsStat.className}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sendProctorBroadcast(
                            `PERINGATAN PROKTOR RUANG KELAS ${clsStat.className}: Sensor audio mendeteksi ruangan Anda sedang ribut (${clsStat.avgDb} dB). Seluruh siswa wajib hening segera!`,
                            clsStat.className,
                            'urgent'
                          );
                        }}
                        className="py-1.5 px-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        title="Kirim siaran teguran langsung ke kelas ini"
                      >
                        <Megaphone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Table: Live Student Sound Telemetry */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-indigo-600" />
                  <span>Matriks Telemetri Audio &amp; Histori Per Menit (Sync Tiap 10 Menit)</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Menampilkan tingkat kebisingan mikrofon terkini, rata-rata/puncak, serta histori rekaman suara tiap menit dari perangkat siswa.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Filter Ruang Kelas:</span>
                <span className="font-bold font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  {selectedClass === 'ALL' ? 'Semua Ruang Kelas' : `Ruang Kelas ${selectedClass}`}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
                    <th className="py-2.5 px-3">Meja &amp; Siswa</th>
                    <th className="py-2.5 px-3">Ruang Kelas</th>
                    <th className="py-2.5 px-3">Level Suara Mikrofon (dB SPL)</th>
                    <th className="py-2.5 px-3">Histori Menit / Sync</th>
                    <th className="py-2.5 px-3">Status Sensor</th>
                    <th className="py-2.5 px-3">Insiden Bisik</th>
                    <th className="py-2.5 px-3 text-right">Tindakan Proktor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(() => {
                    const audioPerPage = 15;
                    const safeAudioPage = Math.min(audioPage, Math.max(1, Math.ceil(filteredStudents.length / audioPerPage)));
                    const pagedAudioStudents = filteredStudents.slice((safeAudioPage - 1) * audioPerPage, safeAudioPage * audioPerPage);
                    if (pagedAudioStudents.length === 0) {
                      return (
                        <tr>
                          <td colSpan={7} className="py-10 text-center text-slate-400">
                            Tidak ada peserta pada ruang kelas atau pencarian ini.
                          </td>
                        </tr>
                      );
                    }
                    return pagedAudioStudents.map((st, idx) => {
                    const globalIdx = (safeAudioPage - 1) * audioPerPage + idx;
                    const session = getStudentSession(st.id);
                    const isBlocked = session?.status === 'blocked' || (selectedExamFilter === 'ALL' && st.statusLogin === 'terkunci');
                    const audioViolations = session?.audioViolationsCount || 0;
                    const hasDb = typeof session?.currentAudioLevel === 'number' && session.currentAudioLevel > 0;
                    const dbVal = hasDb ? session!.currentAudioLevel! : 0;
                    const isWhispering = (hasDb && dbVal >= 48) || audioViolations > 0;
                    const isNearThreshold = hasDb && dbVal >= 38 && dbVal < 48;
                    const minuteLogsCount = session?.audioHistory?.length || 0;

                    return (
                      <tr
                        key={st.id}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          audioViolations > 0 ? 'bg-rose-50/30' : isNearThreshold ? 'bg-amber-50/20' : ''
                        }`}
                      >
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900">{st.name}</div>
                          <div className="text-[10px] text-slate-500 font-mono">
                            Meja-{String(globalIdx + 1).padStart(2, '0')} · NISN: {st.nisn}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-slate-800">Ruang Kelas {st.kelas}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="space-y-1 w-40">
                            <div className="flex items-center justify-between font-mono text-[11px]">
                              <span className={`font-bold tabular-nums ${
                                !hasDb
                                  ? 'text-slate-400'
                                  : dbVal >= 48
                                  ? 'text-rose-600 font-black'
                                  : dbVal >= 38
                                  ? 'text-amber-600 font-bold'
                                  : 'text-emerald-600'
                              }`}>
                                {hasDb ? `${dbVal} dB SPL` : '-- dB'}
                              </span>
                              <span className="text-[9px] text-slate-400">
                                {!hasDb ? 'Menunggu' : dbVal < 38 ? 'Hening' : dbVal < 48 ? 'Desas-desus' : 'Ribut!'}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  !hasDb
                                    ? 'bg-slate-200'
                                    : dbVal >= 48
                                    ? 'bg-rose-500'
                                    : dbVal >= 38
                                    ? 'bg-amber-500'
                                    : 'bg-emerald-500'
                                }`}
                                style={{ width: `${hasDb ? Math.min(100, Math.max(10, (dbVal / 85) * 100)) : 5}%` }}
                              />
                            </div>
                            {hasDb && (
                              <div className="text-[9px] font-mono text-slate-400 flex justify-between">
                                <span>Avg: {session?.avgAudioLevel || dbVal} dB</span>
                                <span>Max: {session?.maxAudioLevel || dbVal} dB</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[11px]">
                          {session ? (
                            <div className="space-y-0.5">
                              <span className="font-bold text-slate-700 block">
                                {minuteLogsCount} Menit Terekam
                              </span>
                              <span className="text-[10px] text-slate-400 block">
                                Sync: {session.lastAudioSyncAt || '-'}
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3">
                          {isBlocked ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
                              Terkunci Otomatis
                            </span>
                          ) : isWhispering ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 animate-pulse flex items-center gap-1 w-max">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                              Terdeteksi Bisikan
                            </span>
                          ) : isNearThreshold ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1 w-max">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                              Mendekati Batas
                            </span>
                          ) : hasDb ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 w-max">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              Kondusif &amp; Hening
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">
                              Standby
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold">
                          {audioViolations > 0 ? (
                            <div>
                              <span className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 inline-block">
                                {audioViolations}x Terdeteksi
                              </span>
                              {session?.lastAudioIncidentAt && (
                                <span className="text-[10px] text-slate-400 block mt-0.5">{session.lastAudioIncidentAt}</span>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400">0x</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {session && (
                              <button
                                type="button"
                                onClick={() => setDetailModalStudentId(st.id)}
                                className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                                title="Lihat histori suara per menit & progres pengerjaan"
                              >
                                <FileText className="w-3 h-3" />
                                <span>Histori</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                sendProctorBroadcast(
                                  `Peringatan Khusus untuk ${st.name}: Sensor mendeteksi aktivitas bisikan / suara di komputer Anda. Harap segera hening dan fokus pada soal!`,
                                  st.ruangUjian || 'ALL',
                                  'urgent'
                                );
                              }}
                              className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                              title="Kirim notifikasi peringatan hening khusus ke siswa ini"
                            >
                              <ShieldAlert className="w-3 h-3 text-amber-600" />
                              <span>Tegur Siswa</span>
                            </button>

                            {isBlocked && (
                              <button
                                type="button"
                                onClick={() => unlockStudent(st.id)}
                                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                                title="Buka Kunci Akun Siswa"
                              >
                                <Unlock className="w-3 h-3" />
                                <span>Buka Kunci</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  });
                  })()}
                </tbody>
              </table>
            </div>
            <PaginationBar
              currentPage={Math.min(audioPage, Math.max(1, Math.ceil(filteredStudents.length / 15)))}
              totalItems={filteredStudents.length}
              itemsPerPage={15}
              onPageChange={setAudioPage}
              itemLabel="peserta"
            />
          </div>

          {/* Catatan Log Insiden Suara Disiplin Otomatis */}
          {(() => {
            const audioNotes = disciplineNotes.filter(
              n => n.type === 'kecurangan' || n.title.toLowerCase().includes('audio') || n.title.toLowerCase().includes('bisik')
            );
            const safeAudioNotesPage = Math.min(audioNotesPage, Math.max(1, Math.ceil(audioNotes.length / 5)));
            const pagedAudioNotes = audioNotes.slice((safeAudioNotesPage - 1) * 5, safeAudioNotesPage * 5);

            return (
              <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
                <div className="p-6 pb-3 flex items-center justify-between border-b border-slate-100">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-rose-600" />
                      <span>Log Riwayat Insiden Suara &amp; Bisikan Otomatis</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Rekaman catatan disiplin digital yang terdeteksi oleh sensor audio mikrofon CBT selama sesi berlangsung.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg">
                    {audioNotes.length} Catatan
                  </span>
                </div>

                <div className="p-6 pt-4">
                  {audioNotes.length === 0 ? (
                    <div className="p-8 text-center border border-dashed border-slate-200 rounded-xl text-slate-400 text-xs">
                      Belum ada insiden bisikan atau kegaduhan suara yang tercatat. Ruang ujian dalam kondisi kondusif dan hening.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pagedAudioNotes.map(note => (
                        <div
                          key={note.id}
                          className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/40 flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-slate-900">{note.studentName}</span>
                              <span className="text-[10px] text-slate-500 font-mono">
                                {note.studentClass} · NISN: {note.studentNisn}
                              </span>
                              <span className="px-2 py-0.2 bg-rose-600 text-white font-bold rounded text-[9px] uppercase tracking-wider">
                                Sensor Audio
                              </span>
                            </div>
                            <div className="font-semibold text-rose-800">{note.title}</div>
                            <p className="text-slate-600 text-[11px] leading-relaxed">{note.description}</p>
                          </div>
                          <div className="shrink-0 text-right font-mono text-[11px] text-slate-400">
                            {note.timestamp}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {audioNotes.length > 0 && (
                  <PaginationBar
                    compact
                    currentPage={safeAudioNotesPage}
                    totalItems={audioNotes.length}
                    itemsPerPage={5}
                    onPageChange={setAudioNotesPage}
                    itemLabel="catatan suara"
                  />
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* SUB-TAB 4: BROADCAST PENGUMUMAN KE LAYAR SISWA */}
      {activeSubTab === 'broadcast' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kirim Pesan Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs lg:col-span-1 space-y-4">
            <div>
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Radio className="w-4 h-4 text-indigo-600" />
                <span>Kirim Siaran Layar (Broadcast)</span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Pesan akan langsung muncul sebagai notifikasi pop-up di layar ujian siswa yang sedang mengerjakan.
              </p>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Ruang Kelas</label>
                <select
                  value={broadcastTarget}
                  onChange={e => setBroadcastTarget(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg outline-none font-medium"
                >
                  <option value="ALL">Semua Ruang Kelas (Global)</option>
                  <optgroup label="Target Spesifik Per Ruang Kelas">
                    {dynamicClasses.map(cls => (
                      <option key={cls} value={cls}>Ruang Kelas {cls}</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tingkat Urgensi</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBroadcastPriority('normal')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      broadcastPriority === 'normal'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Informasi Biasa
                  </button>
                  <button
                    type="button"
                    onClick={() => setBroadcastPriority('urgent')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      broadcastPriority === 'urgent'
                        ? 'border-rose-600 bg-rose-50 text-rose-800'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Darurat / Mendesak
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Isi Pesan Proktor</label>
                <textarea
                  rows={4}
                  value={broadcastInput}
                  onChange={e => setBroadcastInput(e.target.value)}
                  placeholder="Contoh: Sisa waktu 15 menit lagi, pastikan semua soal telah terjawab dan tanda ragu-ragu dihilangkan..."
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                />
              </div>

              {/* Quick Template Chips */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Template Cepat:</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBroadcastInput('Perhatian: Waktu pengerjaan tersisa 10 menit!')}
                    className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] cursor-pointer"
                  >
                    Sisa 10 Menit
                  </button>
                  <button
                    type="button"
                    onClick={() => setBroadcastInput('Harap periksa kembali nomor soal yang masih bertanda ragu-ragu.')}
                    className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] cursor-pointer"
                  >
                    Cek Ragu-ragu
                  </button>
                  <button
                    type="button"
                    onClick={() => setBroadcastInput('Dilarang berbicara atau menengok ke kanan dan kiri.')}
                    className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] cursor-pointer"
                  >
                    Tertib Ruang
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBroadcastInput('PERINGATAN PROKTOR: Ruangan kelas Anda terdeteksi ribut/berbisik! Dilarang berbicara dan wajib segera hening.');
                      setBroadcastPriority('urgent');
                    }}
                    className="px-2 py-0.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded text-[10px] cursor-pointer font-bold"
                  >
                    🚨 Teguran Ruang Kelas Ribut
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Siaran ke Layar Siswa</span>
              </button>
            </form>
          </div>

          {/* Riwayat Broadcast Aktif */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Riwayat Broadcast Aktif</h4>
                <p className="text-xs text-slate-500">Daftar siaran yang telah dikirimkan ke ruang kelas ujian</p>
              </div>

              {broadcastMessages.length > 0 && (
                <button
                  onClick={clearBroadcasts}
                  className="px-2.5 py-1 text-rose-600 hover:bg-rose-50 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Bersihkan Siaran
                </button>
              )}
            </div>

            {broadcastMessages.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-slate-200 rounded-xl text-slate-400 text-xs">
                Belum ada pesan siaran aktif yang dikirimkan.
              </div>
            ) : (
              (() => {
                const safeBPage = Math.min(broadcastPage, Math.max(1, Math.ceil(broadcastMessages.length / 5)));
                const pagedBroadcasts = broadcastMessages.slice((safeBPage - 1) * 5, safeBPage * 5);
                return (
                  <div className="space-y-3">
                    {pagedBroadcasts.map(msg => (
                      <div
                        key={msg.id}
                        className={`p-4 rounded-xl border transition-all ${
                          msg.priority === 'urgent'
                            ? 'border-rose-200 bg-rose-50/50'
                            : 'border-slate-200 bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                msg.priority === 'urgent'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-indigo-100 text-indigo-700'
                              }`}
                            >
                              {msg.priority === 'urgent' ? 'MENDESAK' : 'INFO'}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{msg.sender}</span>
                            <span className="text-[10px] text-slate-400">· Target: {msg.targetRoom === 'ALL' ? 'Semua Ruang Kelas' : msg.targetRoom?.startsWith('Ruang') ? msg.targetRoom : `Ruang Kelas ${msg.targetRoom}`}</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">{msg.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">{msg.content}</p>
                      </div>
                    ))}
                    <PaginationBar
                      compact
                      className="rounded-xl border border-slate-200"
                      currentPage={safeBPage}
                      totalItems={broadcastMessages.length}
                      itemsPerPage={5}
                      onPageChange={setBroadcastPage}
                      itemLabel="siaran"
                    />
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}

      {/* Detail Progres (4 Menit) & Histori Suara (Per Menit / Sync 10 Menit) Modal */}
      {detailModalStudentId && (() => {
        const targetStudent = students.find(u => u.id === detailModalStudentId);
        const targetSession = getStudentSession(detailModalStudentId);
        if (!targetStudent || !targetSession) return null;

        const targetExam = exams.find(e => e.id === targetSession.examId);
        const totalQ = targetSession.totalQuestionsCount || targetExam?.totalQuestions || 10;
        const answeredQ = targetSession.answeredCount ?? Object.values(targetSession.answers || {}).filter(a => a.selectedOption !== '').length;
        const progressPct = totalQ > 0 ? Math.min(100, Math.round((answeredQ / totalQ) * 100)) : 0;
        const audioHist = [...(targetSession.audioHistory || [])].reverse();
        const progHist = [...(targetSession.progressHistory || [])].reverse();

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
            <div className="relative w-full max-w-3xl my-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
              <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-indigo-300 font-mono">
                    <span>Ruang Kelas {targetStudent.kelas}</span>
                    <span>•</span>
                    <span>NISN: {targetStudent.nisn || '-'}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mt-0.5">
                    Detail Progres &amp; Histori Suara: {targetStudent.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {targetExam?.subject || 'Ujian CBT'} · Pemantauan Progres Tiap 4 Menit &amp; Rekaman Kebisingan Tiap Menit (Kirim 10 Menit)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailModalStudentId(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-5 overflow-y-auto space-y-5 flex-1 text-xs">
                {/* 1. Question Progress Section */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Progres Pengerjaan Soal (Sync Setiap 4 Menit)</span>
                    </h4>
                    <span className="text-[11px] font-mono text-slate-500">
                      Sync Terakhir: {targetSession.lastProgressSyncAt || '-'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-lg">
                      <span className="text-[10px] text-indigo-600 uppercase font-semibold block">Posisi Soal</span>
                      <span className="text-lg font-bold font-mono text-indigo-800">
                        No. {targetSession.currentQuestionNumber || 1}
                      </span>
                    </div>
                    <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-lg">
                      <span className="text-[10px] text-emerald-600 uppercase font-semibold block">Terjawab</span>
                      <span className="text-lg font-bold font-mono text-emerald-800">
                        {answeredQ} / {totalQ}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Persentase</span>
                      <span className="text-lg font-bold font-mono text-slate-800">{progressPct}%</span>
                    </div>
                  </div>

                  {progHist.length === 0 ? (
                    <div className="p-3 text-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                      Menunggu checkpoint 4 menit pertama dari perangkat siswa.
                    </div>
                  ) : (
                    <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-lg">
                      <table className="w-full text-left text-[11px]">
                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                          <tr>
                            <th className="py-2 px-3">Waktu Sync</th>
                            <th className="py-2 px-3">Soal Dibuka</th>
                            <th className="py-2 px-3">Jumlah Terjawab</th>
                            <th className="py-2 px-3 text-right">Progres</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-mono">
                          {progHist.map((p, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              <td className="py-1.5 px-3 text-slate-600">{p.timeLabel}</td>
                              <td className="py-1.5 px-3 font-bold text-indigo-700">Soal No. {p.currentQuestionNumber}</td>
                              <td className="py-1.5 px-3 text-slate-800">{p.answeredCount} / {p.totalQuestions} Soal</td>
                              <td className="py-1.5 px-3 text-right font-bold text-emerald-700">{p.percent}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* 2. Audio Noise History Section */}
                <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-rose-600" />
                      <span>Histori Suara Per Menit (Terkirim Setiap 10 Menit)</span>
                    </h4>
                    <span className="text-[11px] font-mono text-slate-500">
                      Sync Suara Terakhir: {targetSession.lastAudioSyncAt || '-'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Terkini</span>
                      <span className="text-base font-bold font-mono text-slate-800">
                        {targetSession.currentAudioLevel ? `${targetSession.currentAudioLevel} dB` : '--'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Rata-Rata</span>
                      <span className="text-base font-bold font-mono text-indigo-700">
                        {targetSession.avgAudioLevel ? `${targetSession.avgAudioLevel} dB` : '--'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <span className="text-[10px] text-slate-500 uppercase font-semibold block">Puncak Maks</span>
                      <span className="text-base font-bold font-mono text-rose-700">
                        {targetSession.maxAudioLevel ? `${targetSession.maxAudioLevel} dB` : '--'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-lg">
                      <span className="text-[10px] text-rose-600 uppercase font-semibold block">Insiden Bisik</span>
                      <span className="text-base font-bold font-mono text-rose-700">
                        {targetSession.audioViolationsCount || 0}x
                      </span>
                    </div>
                  </div>

                  {audioHist.length === 0 ? (
                    <div className="p-3 text-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                      Belum ada riwayat menit audio terkumpul (histori per menit dikirim otomatis setiap 10 menit atau saat ujian selesai).
                    </div>
                  ) : (
                    <div className="max-h-56 overflow-y-auto border border-slate-200 rounded-lg">
                      <table className="w-full text-left text-[11px]">
                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                          <tr>
                            <th className="py-2 px-3">Menit</th>
                            <th className="py-2 px-3">Waktu</th>
                            <th className="py-2 px-3">Rata-Rata</th>
                            <th className="py-2 px-3">Maks / Min</th>
                            <th className="py-2 px-3">Status</th>
                            <th className="py-2 px-3 text-right">Insiden</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-mono">
                          {audioHist.map((log, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              <td className="py-1.5 px-3 font-bold text-slate-700">Menit #{log.minuteIndex}</td>
                              <td className="py-1.5 px-3 text-slate-500">{log.timeLabel}</td>
                              <td className="py-1.5 px-3 font-bold text-slate-900">{log.avgDb} dB</td>
                              <td className="py-1.5 px-3 text-slate-600">{log.maxDb} / {log.minDb} dB</td>
                              <td className="py-1.5 px-3 font-sans">
                                {log.status === 'ribut' ? (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                                    Ribut / Bersuara
                                  </span>
                                ) : log.status === 'desas_desus' ? (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                                    Desas-desus
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                                    Hening &amp; Fokus
                                  </span>
                                )}
                              </td>
                              <td className="py-1.5 px-3 text-right font-bold text-rose-600">
                                {log.incidentCount > 0 ? `${log.incidentCount}x` : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDetailModalStudentId(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  Tutup Detail
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Attendance Status Modal */}
      <AttendanceStatusModal
        isOpen={Boolean(attendanceModalStudent)}
        student={attendanceModalStudent}
        initialChoice={attendanceChoice}
        initialScore={attendanceManualScore}
        initialNotes={attendanceNotes}
        exams={exams}
        selectedExamId={selectedExamFilter}
        onClose={() => setAttendanceModalStudent(null)}
        onSave={(choice, score, notes, targetExamId) => {
          if (attendanceModalStudent) {
            updateStudentAttendance(
              attendanceModalStudent.id,
              choice,
              score,
              notes,
              targetExamId || (selectedExamFilter !== 'ALL' ? selectedExamFilter : undefined)
            );
            setAttendanceModalStudent(null);
          }
        }}
      />
    </div>
  );
};
