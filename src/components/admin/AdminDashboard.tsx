import React, { useState, useMemo, useEffect } from 'react';
import { useCBT } from '../../context/CBTContext';
import {
  LayoutDashboard,
  Building2,
  Users,
  School,
  BookOpen,
  Calendar,
  KeyRound,
  UserCheck,
  GraduationCap,
  FolderKanban,
  FileSpreadsheet,
  BarChart3,
  FileDown,
  Download,
  Settings,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Unlock,
  Printer,
  Copy,
  Check,
  Server,
  Clock,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  FileText,
  Edit2,
  Play,
  Square,
  Trash2,
  Radio,
  Eye,
  EyeOff,
  ArrowUpDown,
  Award,
  XCircle,
  UploadCloud,
  Filter,
  ExternalLink,
  Mic,
  MicOff,
  Volume2,
  ArrowRight,
  LayoutGrid,
  List,
  UserX,
  Smartphone,
  Globe,
  Lock,
  RefreshCw
} from 'lucide-react';
import { AddStudentModal } from './AddStudentModal';
import { StudentCardModal } from './StudentCardModal';
import { AddClassModal } from './AddClassModal';
import { AddSubjectModal } from './AddSubjectModal';
import { AddUserModal } from './AddUserModal';
import { ExamScheduleModal } from './ExamScheduleModal';
import { ProctorConsole } from './ProctorConsole';
import { ExamAdministrationDocs } from './ExamAdministrationDocs';
import { StudentAnswerDetailModal } from './StudentAnswerDetailModal';
import { EditScoreModal } from './EditScoreModal';
import { ImportStudentsBulkModal } from './ImportStudentsBulkModal';
import { QuestionEditorModal } from '../guru/QuestionEditorModal';
import { User, Exam, ExamSession, Question, AttendanceStatus } from '../../types/cbt';
import { AttendanceStatusModal } from '../common/AttendanceStatusModal';
import { PaginationBar } from '../common/PaginationBar';
import { downloadLegerNilaiPdf } from '../../utils/pdfGenerator';
import {
  buildScoreCompletenessReport,
  downloadScoreCompletenessPdf,
} from '../../utils/scoreCompletenessReport';
import { formatExamDateId, getExamInactiveLabel, getTodayIsoDate, isExamLiveNow } from '../../utils/examSchedule';
import {
  getUnscoredStatusLabel,
  getValidSessionScore,
  hasValidSessionScore,
} from '../../utils/scoreUtils';

export type AdminTab =
  // MENU UTAMA
  | 'dashboard'
  | 'total_siswa'
  | 'jumlah_kelas'
  | 'jumlah_mapel'
  | 'jadwal_ujian'
  | 'token_ujian'
  // DATA MASTER
  | 'pengguna'
  | 'guru'
  | 'siswa'
  | 'kelas'
  | 'mata_pelajaran'
  | 'jenis_ujian'
  // MANAJEMEN UJIAN
  | 'bank_soal'
  | 'ujian'
  | 'manajemen_jadwal'
  | 'manajemen_token'
  | 'konsol_proktor'
  // NILAI & LAPORAN
  | 'hasil_ujian'
  | 'analisis_statistik'
  | 'laporan_export'
  | 'dokumen_ujian'
  // SISTEM
  | 'pengaturan_sistem';

const TAB_LABELS: Record<AdminTab, string> = {
  dashboard: 'Panel Dashboard Administrator CBT',
  total_siswa: 'Total Siswa & Peserta',
  jumlah_kelas: 'Daftar Rombel Kelas',
  jumlah_mapel: 'Kurikulum Mata Pelajaran',
  jadwal_ujian: 'Jadwal Pelaksanaan Ujian',
  token_ujian: 'Token Ujian',
  pengguna: 'Manajemen Pengguna',
  guru: 'Data Pendidik & Pengawas',
  siswa: 'Data Induk Siswa',
  kelas: 'Master Rombel Kelas',
  mata_pelajaran: 'Master Mata Pelajaran',
  jenis_ujian: 'Jenis & Kategori Ujian',
  bank_soal: 'Bank Soal & Butir Ujian',
  ujian: 'Daftar Paket Ujian',
  manajemen_jadwal: 'Manajemen Jadwal Ujian',
  manajemen_token: 'Manajemen Token Ujian',
  konsol_proktor: 'Konsol Proktor (Live)',
  hasil_ujian: 'Hasil & Nilai Ujian',
  analisis_statistik: 'Analisis & Statistik',
  laporan_export: 'Laporan, Leger & Export',
  dokumen_ujian: 'Cetak Dokumen Resmi',
  pengaturan_sistem: 'Pengaturan Sistem',
};

const formatTargetClassesSummary = (exam: Exam): string => {
  const list = exam.targetClasses;
  if (!list || list.length === 0) return exam.gradeLevel;
  if (list.length >= 20) return `Semua ${list.length} Rombel (VII–IX)`;
  if (list.length > 3) return `${list.slice(0, 3).join(', ')} (+${list.length - 3} rombel)`;
  return list.join(', ');
};

export const AdminDashboard: React.FC = () => {
  const {
    users,
    exams,
    questions,
    examSessions,
    schoolProfile,
    disciplineNotes,
    classes,
    subjects,
    examTypes,
    updateSchoolProfile,
    updateAudioProctoringSettings,
    resetStudentSession,
    unlockStudent,
    extendStudentTime,
    forceSubmitStudentSession,
    updateStudentAttendance,
    updateStudentScore,
    deleteUser,
    generateNewToken,
    toggleTokenActive,
    addExam,
    updateExam,
    deleteExam,
    deleteExamsBulk,
    deleteQuestion,
    deleteClass,
    deleteSubject,
    toggleExamTypeActive,
    resetUserPasswordDirect,
    resetAdminPassword,
    batchResetAllStudentsPassword,
    clearTrialData,
    resetStudentAttemptsAndPastSchedules,
    loadPasAndTrialPresets,
    publishDraftExamsWithQuestions,
    setAllExamTokens,
    hasLoadedAllSessionsHistory,
    loadAllExamSessionsFromFirestore,
    loadExamSessionsByExamId,
    recoverPendingExamScores,
    loadClassSessionsFromFirestore,
    setStaffProctorScope,
    refreshTodaySessionsFromFirestore,
    cloudSyncWarning,
    clearCloudSyncWarning,
    syncOfficialSkMasterData,
    currentUser,
  } = useCBT();
  const [globalTokenInput, setGlobalTokenInput] = useState('SMPN1PANDAN');
  const [isApplyingGlobalToken, setIsApplyingGlobalToken] = useState(false);
  const [isLoadingAllHistory, setIsLoadingAllHistory] = useState(false);
  const [isRefreshingToday, setIsRefreshingToday] = useState(false);
  const [adminClockTick, setAdminClockTick] = useState<number>(() => Math.floor(Date.now() / 30000));
  useEffect(() => {
    const id = setInterval(() => setAdminClockTick(Math.floor(Date.now() / 30000)), 30000);
    return () => clearInterval(id);
  }, []);
  const adminNowDate = useMemo(() => new Date(adminClockTick * 30000), [adminClockTick]);

  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    if (typeof window !== 'undefined' && currentUser.role === 'admin') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'konsol_proktor') {
        return 'konsol_proktor';
      }
    }
    return 'dashboard';
  });
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [selectedDocType, setSelectedDocType] = useState<'kartu_peserta' | 'daftar_hadir' | 'berita_acara' | 'nomor_meja' | 'daftar_nilai'>('daftar_nilai');
  const [selectedDocExamId, setSelectedDocExamId] = useState<string>('');
  const [selectedDocClass, setSelectedDocClass] = useState<string>('');

  // Modals state
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isAddClassOpen, setIsAddClassOpen] = useState(false);
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [addUserDefaultRole, setAddUserDefaultRole] = useState<'admin' | 'guru' | 'siswa'>('guru');
  const [cardModalStudent, setCardModalStudent] = useState<User | null>(null);

  // Password Reset States
  const [userToResetPassword, setUserToResetPassword] = useState<User | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [isBatchResetModalOpen, setIsBatchResetModalOpen] = useState(false);
  const [adminSettingsPass, setAdminSettingsPass] = useState({ oldOrKey: '', newPass: '', confirmPass: '' });
  const [adminSettingsMsg, setAdminSettingsMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [guruSyncNotice, setGuruSyncNotice] = useState<string | null>(null);
  const [isExamScheduleModalOpen, setIsExamScheduleModalOpen] = useState(false);
  const [editingExamSchedule, setEditingExamSchedule] = useState<Exam | null>(null);
  const [isImportBulkOpen, setIsImportBulkOpen] = useState(false);
  const [expandedProctorExamIds, setExpandedProctorExamIds] = useState<Record<string, boolean>>({});
  const [editScoreModalState, setEditScoreModalState] = useState<{
    isOpen: boolean;
    examId?: string;
    studentId?: string;
  }>({ isOpen: false });
  const [selectedProctorExamId, setSelectedProctorExamId] = useState<string>(() => {
    if (typeof window !== 'undefined' && currentUser.role === 'admin') {
      const params = new URLSearchParams(window.location.search);
      return params.get('examId') || '';
    }
    return '';
  });
  const [selectedExamResultId, setSelectedExamResultId] = useState(exams[0]?.id || '');
  const [selectedAnalisisSubject, setSelectedAnalisisSubject] = useState<string>('ALL');
  const [selectedLegerClass, setSelectedLegerClass] = useState<string>('VII-1');
  const [selectedCompletenessExamId, setSelectedCompletenessExamId] = useState<string>('');
  const [showEmptyCompletenessMapels, setShowEmptyCompletenessMapels] = useState<boolean>(false);

  const buildProctorTabUrl = (examId?: string) => {
    if (typeof window === 'undefined') {
      return examId && examId !== 'ALL'
        ? `?tab=konsol_proktor&examId=${encodeURIComponent(examId)}`
        : '?tab=konsol_proktor';
    }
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
    if (typeof window === 'undefined' || currentUser.role !== 'admin') return;
    try {
      const url = new URL(window.location.href);
      if (activeTab === 'konsol_proktor') {
        url.searchParams.set('tab', 'konsol_proktor');
        if (selectedProctorExamId && selectedProctorExamId !== 'ALL') {
          url.searchParams.set('examId', selectedProctorExamId);
        } else {
          url.searchParams.delete('examId');
        }
      } else if (url.searchParams.has('tab') || url.searchParams.has('examId')) {
        url.searchParams.delete('tab');
        url.searchParams.delete('examId');
      } else {
        return;
      }
      window.history.replaceState({}, '', url.toString());
    } catch {}
  }, [activeTab, selectedProctorExamId, currentUser.role]);

  // Keep Firestore examSessions & examQuestions subscription strictly scoped to the active Admin tab & exam
  useEffect(() => {
    if (currentUser.role !== 'admin') return;
    if (activeTab === 'konsol_proktor') {
      const now = new Date();
      const effectiveExamId =
        selectedProctorExamId ||
        exams.find(e => isExamLiveNow(e, now))?.id ||
        exams.find(e => e.examDate === getTodayIsoDate(now) && e.status !== 'draft')?.id ||
        exams[0]?.id ||
        'ALL';
      if (effectiveExamId && effectiveExamId !== 'ALL') {
        setStaffProctorScope({ mode: 'proctor_exam', examId: effectiveExamId });
      } else {
        setStaffProctorScope({ mode: 'proctor_all' });
      }
    } else if (activeTab === 'hasil_ujian') {
      const effectiveResultExamId = selectedExamResultId || exams[0]?.id || '';
      if (effectiveResultExamId) {
        setStaffProctorScope({ mode: 'snapshot_exam', examId: effectiveResultExamId });
      } else {
        setStaffProctorScope({ mode: 'snapshot_today' });
      }
    } else if (activeTab === 'dokumen_ujian') {
      const effectiveDocExamId = selectedDocExamId || exams[0]?.id || '';
      if (effectiveDocExamId) {
        setStaffProctorScope({ mode: 'snapshot_exam', examId: effectiveDocExamId });
      } else {
        setStaffProctorScope({ mode: 'snapshot_today' });
      }
    } else if (activeTab === 'analisis_statistik') {
      const effectiveAnalisisExamId =
        selectedAnalisisSubject === 'ALL'
          ? exams[0]?.id || ''
          : exams.find(e => e.subject.toLowerCase() === selectedAnalisisSubject.toLowerCase())?.id ||
            exams[0]?.id ||
            '';
      if (effectiveAnalisisExamId) {
        setStaffProctorScope({ mode: 'snapshot_exam', examId: effectiveAnalisisExamId });
      } else {
        setStaffProctorScope({ mode: 'snapshot_today' });
      }
    } else if (
      activeTab === 'dashboard' ||
      activeTab === 'laporan_export'
    ) {
      setStaffProctorScope({ mode: 'snapshot_today' });
    } else {
      setStaffProctorScope({ mode: 'idle' });
    }
  }, [
    activeTab,
    selectedProctorExamId,
    selectedExamResultId,
    selectedDocExamId,
    selectedAnalisisSubject,
    currentUser.role,
    exams.length,
    exams[0]?.id,
    setStaffProctorScope,
  ]);

  useEffect(() => {
    if ((!selectedExamResultId || !exams.some(e => e.id === selectedExamResultId)) && exams[0]?.id) {
      setSelectedExamResultId(exams[0].id);
    }
  }, [exams, selectedExamResultId]);

  useEffect(() => {
    if (currentUser.role !== 'admin' || activeTab !== 'laporan_export') return;
    if (!selectedLegerClass || hasLoadedAllSessionsHistory) return;
    loadClassSessionsFromFirestore(selectedLegerClass);
  }, [activeTab, selectedLegerClass, currentUser.role, hasLoadedAllSessionsHistory, loadClassSessionsFromFirestore]);

  // Interactive Modal: Status Peserta (Siapa Saja yang Mengerjakan, Terkunci, Mengumpulkan, Belum Mulai)
  const [statusListModal, setStatusListModal] = useState<{
    isOpen: boolean;
    filterType: 'all' | 'in_progress' | 'blocked' | 'submitted' | 'not_started' | 'special';
    title: string;
    description: string;
  } | null>(null);
  const [statusModalSearch, setStatusModalSearch] = useState<string>('');
  const [statusModalClass, setStatusModalClass] = useState<string>('ALL');
  const [statusModalPage, setStatusModalPage] = useState<number>(1);
  const [statusAttendanceEditingStudent, setStatusAttendanceEditingStudent] = useState<User | null>(null);
  const [statusAttendanceChoice, setStatusAttendanceChoice] = useState<AttendanceStatus>('cbt');
  const [statusAttendanceScore, setStatusAttendanceScore] = useState<number>(75);
  const [statusAttendanceNotes, setStatusAttendanceNotes] = useState<string>('');

  // Question Editor state for Admin
  const [isQuestionEditorOpen, setIsQuestionEditorOpen] = useState(false);
  const [questionEditorExamId, setQuestionEditorExamId] = useState<string>('');
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const handleOpenAddQuestion = (examId: string) => {
    setQuestionEditorExamId(examId);
    setEditingQuestion(null);
    setIsQuestionEditorOpen(true);
  };

  const handleOpenEditQuestion = (examId: string, q: Question) => {
    setQuestionEditorExamId(examId);
    setEditingQuestion(q);
    setIsQuestionEditorOpen(true);
  };

  const handleDeleteQuestion = (examId: string, qId: string) => {
    deleteQuestion(examId, qId);
    showScheduleToast('Butir soal berhasil dihapus.');
  };

  const handleGoToEditQuestions = (exam: Exam) => {
    setOpenSections(prev => ({ ...prev, manajemen_ujian: true }));
    setBankSoalFocusedExamId(exam.id);
    setBankSoalSearch('');
    setBankSoalPage(1);
    setActiveTab('bank_soal');
  };

  // Delete Exam In-App Modal & Bulk Deletion States
  const [examToDelete, setExamToDelete] = useState<Exam | null>(null);
  const [bulkDeleteConfig, setBulkDeleteConfig] = useState<{
    type: 'PTS' | 'US' | 'KEEP_PAS_ONLY' | 'SELECTED';
    examIds: string[];
    title: string;
    description: string;
  } | null>(null);
  const [selectedExamIds, setSelectedExamIds] = useState<string[]>([]);
  const [scheduleToast, setScheduleToast] = useState<string | null>(null);
  const [isClearTrialModalOpen, setIsClearTrialModalOpen] = useState(false);
  const [isClearingTrialData, setIsClearingTrialData] = useState(false);
  const [isResetAttemptsModalOpen, setIsResetAttemptsModalOpen] = useState(false);
  const [isResettingAttempts, setIsResettingAttempts] = useState(false);
  const [deployUrlInput, setDeployUrlInput] = useState(() =>
    typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')
      ? window.location.origin
      : 'https://ujian-sekolah.vercel.app'
  );
  const [downloadingZipPath, setDownloadingZipPath] = useState<string | null>(null);
  const [zipDownloadError, setZipDownloadError] = useState<string | null>(null);

  const handleSafeZipDownload = async (url: string, downloadName: string) => {
    setDownloadingZipPath(url);
    setZipDownloadError(null);
    try {
      const separator = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${separator}t=${Date.now()}`, {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const buffer = await res.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const isValidZip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b;
      if (!isValidZip) {
        throw new Error(
          'Server atau cache PWA mengembalikan halaman HTML, bukan arsip ZIP yang valid. Lakukan hard reload (Ctrl+Shift+R) atau deploy ulang terlebih dahulu.'
        );
      }
      const blob = new Blob([buffer], { type: 'application/zip' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    } catch (err: any) {
      setZipDownloadError(err?.message || 'Gagal mengunduh file arsip ZIP.');
    } finally {
      setDownloadingZipPath(null);
    }
  };
  const [copiedDeployUrl, setCopiedDeployUrl] = useState(false);

  const showScheduleToast = (msg: string) => {
    setScheduleToast(msg);
    setTimeout(() => {
      setScheduleToast(null);
    }, 4000);
  };

  const handleOpenAddSchedule = () => {
    setEditingExamSchedule(null);
    setIsExamScheduleModalOpen(true);
  };

  const handleOpenEditSchedule = (exam: Exam) => {
    setEditingExamSchedule(exam);
    setIsExamScheduleModalOpen(true);
  };

  const handleToggleStopStartExam = (exam: Exam) => {
    if (exam.status === 'ongoing') {
      updateExam(exam.id, { status: 'completed' });
    } else {
      updateExam(exam.id, { status: 'ongoing', isTokenActive: true });
    }
  };

  // Trigger modal hapus 1 jadwal (bebas masalah iframe / window.confirm)
  const handleDeleteExam = (exam: Exam) => {
    setExamToDelete(exam);
  };

  const confirmDeleteSingleExam = () => {
    if (!examToDelete) return;
    deleteExam(examToDelete.id);
    setSelectedExamIds(prev => prev.filter(id => id !== examToDelete.id));
    showScheduleToast(`Jadwal ujian "${examToDelete.title}" berhasil dihapus.`);
    setExamToDelete(null);
  };

  const confirmBulkDeleteExams = () => {
    if (!bulkDeleteConfig || bulkDeleteConfig.examIds.length === 0) return;
    const count = bulkDeleteConfig.examIds.length;
    deleteExamsBulk(bulkDeleteConfig.examIds);
    setSelectedExamIds(prev => prev.filter(id => !bulkDeleteConfig.examIds.includes(id)));
    showScheduleToast(`Berhasil menghapus ${count} jadwal ujian.`);
    setBulkDeleteConfig(null);
  };

  // Helper trigger untuk Hapus Semua PTS
  const handleTriggerDeletePTS = () => {
    const ptsExams = exams.filter(
      e => (e.examCategory && e.examCategory === 'PTS') || e.title.toUpperCase().includes('PTS')
    );
    if (ptsExams.length === 0) {
      showScheduleToast('Tidak ditemukan jadwal ujian bertipe PTS untuk dihapus.');
      return;
    }
    setBulkDeleteConfig({
      type: 'PTS',
      examIds: ptsExams.map(e => e.id),
      title: 'Hapus Semua Jadwal PTS',
      description: `Terdapat ${ptsExams.length} jadwal ujian PTS yang akan dihapus dari sistem. Paket soal dan sesi terkait akan dibersihkan.`
    });
  };

  // Helper trigger untuk Hapus Semua US
  const handleTriggerDeleteUS = () => {
    const usExams = exams.filter(
      e => (e.examCategory && e.examCategory === 'US') || e.title.toUpperCase().includes('US')
    );
    if (usExams.length === 0) {
      showScheduleToast('Tidak ditemukan jadwal ujian bertipe US untuk dihapus.');
      return;
    }
    setBulkDeleteConfig({
      type: 'US',
      examIds: usExams.map(e => e.id),
      title: 'Hapus Semua Jadwal US (Ujian Sekolah)',
      description: `Terdapat ${usExams.length} jadwal ujian US yang akan dihapus dari sistem. Paket soal dan sesi terkait akan dibersihkan.`
    });
  };

  // Helper trigger untuk Hapus Semua PAS
  const handleTriggerDeletePAS = () => {
    const pasExams = exams.filter(
      e => (e.examCategory && e.examCategory === 'PAS') || e.title.toUpperCase().includes('PAS')
    );
    if (pasExams.length === 0) {
      showScheduleToast('Tidak ditemukan jadwal ujian bertipe PAS untuk dihapus.');
      return;
    }
    setBulkDeleteConfig({
      type: 'PAS' as any,
      examIds: pasExams.map(e => e.id),
      title: 'Hapus Semua Jadwal PAS (Penilaian Akhir Semester)',
      description: `Terdapat ${pasExams.length} jadwal ujian PAS yang akan dihapus dari sistem. Paket soal dan sesi terkait akan dibersihkan dalam 1 klik.`
    });
  };

  // Helper trigger untuk Hapus Seluruh Jadwal berdasarkan Kategori Ujian terpilih
  const handleTriggerDeleteByCategory = (category: string) => {
    const targetExams = exams.filter(
      e => (e.examCategory && e.examCategory === category) || e.title.toUpperCase().includes(category)
    );
    if (targetExams.length === 0) {
      showScheduleToast(`Tidak ditemukan jadwal ujian bertipe ${category} untuk dihapus.`);
      return;
    }
    setBulkDeleteConfig({
      type: category as any,
      examIds: targetExams.map(e => e.id),
      title: `Hapus Seluruh Jadwal ${category} (${targetExams.length} Jadwal)`,
      description: `Apakah Anda yakin ingin menghapus seluruh ${targetExams.length} jadwal ujian kategori ${category}? Seluruh paket soal dan data sesi terkait akan dibersihkan dalam 1 klik.`
    });
  };

  // Helper trigger untuk HANYA SISAKAN PAS (Hapus Semua PTS & US)
  const handleTriggerKeepPASOnly = () => {
    const nonPasExams = exams.filter(e => {
      const isPAS = (e.examCategory && e.examCategory === 'PAS') || e.title.toUpperCase().includes('PAS');
      return !isPAS;
    });
    if (nonPasExams.length === 0) {
      showScheduleToast('Semua jadwal saat ini sudah merupakan ujian PAS.');
      return;
    }
    setBulkDeleteConfig({
      type: 'KEEP_PAS_ONLY',
      examIds: nonPasExams.map(e => e.id),
      title: 'Pertahankan Ujian PAS Saja (Hapus Semua PTS & US)',
      description: `Sistem akan menghapus ${nonPasExams.length} jadwal ujian selain PAS (termasuk seluruh jadwal PTS & US). Hanya jadwal ujian PAS yang akan dipertahankan.`
    });
  };

  // Helper trigger untuk Hapus Terpilih
  const handleTriggerDeleteSelected = () => {
    if (selectedExamIds.length === 0) return;
    setBulkDeleteConfig({
      type: 'SELECTED',
      examIds: selectedExamIds,
      title: `Hapus ${selectedExamIds.length} Jadwal Terpilih`,
      description: `Apakah Anda yakin ingin menghapus ${selectedExamIds.length} jadwal ujian yang telah Anda centang?`
    });
  };

  // Filter & Search states
  const [searchStudent, setSearchStudent] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');
  const [searchUser, setSearchUser] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('ALL');
  const [searchSubject, setSearchSubject] = useState('');

  // Hasil Ujian pagination, search, filter & detail states
  const [hasilSearchQuery, setHasilSearchQuery] = useState('');
  const [hasilClassFilter, setHasilClassFilter] = useState('ALL');
  const [hasilRoomFilter, setHasilRoomFilter] = useState('ALL');
  const [hasilStatusFilter, setHasilStatusFilter] = useState<'ALL' | 'passed' | 'remedial' | 'unscored' | 'violation' | 'blocked'>('ALL');
  const [hasilSortBy, setHasilSortBy] = useState<'score_desc' | 'score_asc' | 'name_asc' | 'violations_desc'>('score_desc');
  const [hasilCurrentPage, setHasilCurrentPage] = useState(1);
  const [hasilPerPage, setHasilPerPage] = useState(50);
  const [selectedSessionDetail, setSelectedSessionDetail] = useState<ExamSession | null>(null);

  // Jadwal Ujian Step Filters: 1. Pemilihan Ujian (PTS/PAS/US), 2. Mapel, 3. Jam Ujian
  const [filterJadwalJenis, setFilterJadwalJenis] = useState<'ALL' | 'PTS' | 'PAS' | 'US'>('ALL');
  const [filterJadwalMapel, setFilterJadwalMapel] = useState('ALL');
  const [filterJadwalJam, setFilterJadwalJam] = useState('ALL');
  const [filterJadwalTanggal, setFilterJadwalTanggal] = useState('');

  // Unified Pagination & Local Search/Filter states across all Admin menus
  const [dashExamPage, setDashExamPage] = useState(1);
  const [dashExamFilter, setDashExamFilter] = useState<'ALL' | 'active_ready' | 'draft'>('ALL');
  const [totalSiswaPage, setTotalSiswaPage] = useState(1);
  const [jumlahKelasPage, setJumlahKelasPage] = useState(1);
  const [jumlahKelasTingkat, setJumlahKelasTingkat] = useState<'ALL' | 'VII' | 'VIII' | 'IX'>('ALL');
  const [jumlahMapelPage, setJumlahMapelPage] = useState(1);
  const [jumlahMapelSearch, setJumlahMapelSearch] = useState('');
  const [jadwalPage, setJadwalPage] = useState(1);
  const [tokenPage, setTokenPage] = useState(1);
  const [tokenSearch, setTokenSearch] = useState('');
  const [penggunaPage, setPenggunaPage] = useState(1);
  const [guruPage, setGuruPage] = useState(1);
  const [guruSearch, setGuruSearch] = useState('');
  const [siswaPage, setSiswaPage] = useState(1);
  const [kelasPage, setKelasPage] = useState(1);
  const [kelasTingkatFilter, setKelasTingkatFilter] = useState<'ALL' | 'VII' | 'VIII' | 'IX'>('ALL');
  const [mapelPage, setMapelPage] = useState(1);
  const [bankSoalPage, setBankSoalPage] = useState(1);
  const [bankSoalSearch, setBankSoalSearch] = useState('');
  const [bankSoalFocusedExamId, setBankSoalFocusedExamId] = useState<string | null>(null);
  const [bankSoalQPageMap, setBankSoalQPageMap] = useState<Record<string, number>>({});
  const [bankSoalQFilterMap, setBankSoalQFilterMap] = useState<Record<string, string>>({});
  const [paketUjianPage, setPaketUjianPage] = useState(1);
  const [paketUjianSearch, setPaketUjianSearch] = useState('');
  const [paketUjianStatusFilter, setPaketUjianStatusFilter] = useState<'ALL' | 'ongoing' | 'published' | 'draft' | 'completed'>('ALL');
  const [manajemenTokenPage, setManajemenTokenPage] = useState(1);
  const [manajemenTokenSearch, setManajemenTokenSearch] = useState('');
  const [analisisItemPage, setAnalisisItemPage] = useState(1);
  const [analisisClassPage, setAnalisisClassPage] = useState(1);
  const [analisisNotesPage, setAnalisisNotesPage] = useState(1);
  const [legerPage, setLegerPage] = useState(1);
  const [exportExamPage, setExportExamPage] = useState(1);
  const [exportExamSearch, setExportExamSearch] = useState('');

  // Computed lists
  const students = users.filter(u => u.role === 'siswa');
  const teachers = users.filter(u => u.role === 'guru');
  const admins = users.filter(u => u.role === 'admin');
  const ongoingExams = exams.filter(e => e.status === 'ongoing');
  const activeSessionsCount = examSessions.filter(s => s.status === 'in_progress').length;
  const lockedSessionsCount = examSessions.filter(s => s.status === 'blocked').length;

  // Real-time student status mapping and categorization
  const studentStatusData = useMemo(() => {
    return students.map(st => {
      const ses = examSessions.find(s => s.studentId === st.id);
      const isBlocked = ses?.status === 'blocked' || st.statusLogin === 'terkunci';
      const isSpecial = ses?.attendanceStatus && ses.attendanceStatus !== 'cbt';
      const isInProgress = ses?.status === 'in_progress';
      const isSubmitted = ses?.status === 'submitted';

      let statusKey: 'in_progress' | 'blocked' | 'submitted' | 'not_started' | 'special' = 'not_started';
      let statusLabel = 'Belum Memulai';
      let statusBadge = 'bg-slate-100 text-slate-700 border-slate-200';

      if (isBlocked) {
        statusKey = 'blocked';
        statusLabel = 'Terkunci';
        statusBadge = 'bg-rose-100 text-rose-800 border-rose-300';
      } else if (isSpecial) {
        statusKey = 'special';
        if (ses?.attendanceStatus === 'tertulis') {
          const validSc = getValidSessionScore(ses);
          statusLabel = validSc !== null ? `Tertulis (${validSc})` : 'Tertulis (-)';
          statusBadge = 'bg-purple-100 text-purple-800 border-purple-300';
        } else if (ses?.attendanceStatus === 'sakit') {
          statusLabel = 'Sakit';
          statusBadge = 'bg-amber-100 text-amber-800 border-amber-300';
        } else if (ses?.attendanceStatus === 'izin') {
          statusLabel = 'Izin';
          statusBadge = 'bg-sky-100 text-sky-800 border-sky-300';
        } else {
          statusLabel = 'Absen / Alpa';
          statusBadge = 'bg-rose-100 text-rose-800 border-rose-300';
        }
      } else if (isInProgress) {
        statusKey = 'in_progress';
        statusLabel = 'Sedang Mengerjakan';
        statusBadge = 'bg-emerald-100 text-emerald-800 border-emerald-300';
      } else if (isSubmitted) {
        statusKey = 'submitted';
        const validSc = getValidSessionScore(ses);
        statusLabel = validSc !== null ? `Selesai (${validSc})` : 'Selesai (-)';
        statusBadge = 'bg-blue-100 text-blue-800 border-blue-300';
      }

      return {
        student: st,
        session: ses,
        statusKey,
        statusLabel,
        statusBadge,
      };
    });
  }, [students, examSessions]);

  const inProgressStudentsCount = useMemo(() => studentStatusData.filter(d => d.statusKey === 'in_progress').length, [studentStatusData]);
  const blockedStudentsCount = useMemo(() => studentStatusData.filter(d => d.statusKey === 'blocked').length, [studentStatusData]);
  const submittedStudentsCount = useMemo(() => studentStatusData.filter(d => d.statusKey === 'submitted').length, [studentStatusData]);
  const notStartedStudentsCount = useMemo(() => studentStatusData.filter(d => d.statusKey === 'not_started').length, [studentStatusData]);
  const specialStudentsCount = useMemo(() => studentStatusData.filter(d => d.statusKey === 'special').length, [studentStatusData]);

  // State for Class Participation Summary in Dashboard
  const [participationSearch, setParticipationSearch] = useState<string>('');
  const [participationTingkatFilter, setParticipationTingkatFilter] = useState<string>('ALL');
  const [participationViewMode, setParticipationViewMode] = useState<'table' | 'grid'>('table');

  interface ClassParticipationSummary {
    className: string;
    roomName: string;
    tingkat: string;
    waliKelas: string;
    totalStudents: number;
    inProgressCount: number;
    submittedCount: number;
    blockedCount: number;
    notStartedCount: number;
    activeCount: number;
    participationRate: number;
  }

  const classParticipationSummary: ClassParticipationSummary[] = useMemo(() => {
    const map = new Map<string, {
      total: number;
      inProgress: number;
      submitted: number;
      blocked: number;
      notStarted: number;
    }>();

    classes.forEach(c => {
      map.set(c.name, { total: 0, inProgress: 0, submitted: 0, blocked: 0, notStarted: 0 });
    });

    students.forEach(s => {
      const cls = s.kelas || 'Umum';
      if (!map.has(cls)) {
        map.set(cls, { total: 0, inProgress: 0, submitted: 0, blocked: 0, notStarted: 0 });
      }
      const data = map.get(cls)!;
      data.total++;

      const ses = examSessions.find(es => es.studentId === s.id);
      if (ses) {
        if (ses.status === 'in_progress') data.inProgress++;
        else if (ses.status === 'submitted') data.submitted++;
        else if (ses.status === 'blocked' || s.statusLogin === 'terkunci') data.blocked++;
        else data.notStarted++;
      } else {
        if (s.statusLogin === 'terkunci') data.blocked++;
        else data.notStarted++;
      }
    });

    const list: ClassParticipationSummary[] = [];
    map.forEach((data, clsName) => {
      if (data.total === 0) return;
      const classItem = classes.find(c => c.name === clsName);
      const activeCount = data.inProgress + data.submitted + data.blocked;
      const rate = data.total > 0 ? Math.round((activeCount / data.total) * 100) : 0;

      list.push({
        className: clsName,
        roomName: classItem?.ruangLab || `Ruang Kelas ${clsName}`,
        tingkat: classItem?.tingkat || (clsName.startsWith('VII') ? 'Kelas VII' : clsName.startsWith('VIII') ? 'Kelas VIII' : 'Kelas IX'),
        waliKelas: classItem?.waliKelas || '-',
        totalStudents: data.total,
        inProgressCount: data.inProgress,
        submittedCount: data.submitted,
        blockedCount: data.blocked,
        notStartedCount: data.notStarted,
        activeCount,
        participationRate: rate,
      });
    });

    list.sort((a, b) => a.className.localeCompare(b.className, undefined, { numeric: true }));
    return list;
  }, [classes, students, examSessions]);

  const filteredParticipationList = useMemo(() => {
    return classParticipationSummary.filter(item => {
      const matchTingkat = participationTingkatFilter === 'ALL' || item.tingkat.includes(participationTingkatFilter);
      const matchSearch =
        item.className.toLowerCase().includes(participationSearch.toLowerCase()) ||
        item.roomName.toLowerCase().includes(participationSearch.toLowerCase()) ||
        item.waliKelas.toLowerCase().includes(participationSearch.toLowerCase());
      return matchTingkat && matchSearch;
    });
  }, [classParticipationSummary, participationTingkatFilter, participationSearch]);

  const totalParticipationStudents = classParticipationSummary.reduce((acc, c) => acc + c.totalStudents, 0);
  const totalParticipating = classParticipationSummary.reduce((acc, c) => acc + c.activeCount, 0);
  const globalParticipationRate = totalParticipationStudents > 0
    ? Math.round((totalParticipating / totalParticipationStudents) * 100)
    : 0;
  const perfectClassesCount = classParticipationSummary.filter(c => c.participationRate === 100).length;
  const needAttentionClassesCount = classParticipationSummary.filter(c => c.notStartedCount > 0 || c.blockedCount > 0).length;

  const fallbackCopyText = (text: string) => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      textArea.setAttribute('readonly', '');
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (e) {
      console.warn('Fallback copy failed', e);
      return false;
    }
  };

  const handleCopyToken = (token: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(token)
          .then(() => {
            setCopiedToken(token);
            showScheduleToast(`Token "${token}" berhasil disalin ke clipboard.`);
          })
          .catch(() => {
            fallbackCopyText(token);
            setCopiedToken(token);
            showScheduleToast(`Token "${token}" berhasil disalin ke clipboard.`);
          });
        copied = true;
      }
    } catch {
      // ignore and use fallback
    }

    if (!copied) {
      fallbackCopyText(token);
      setCopiedToken(token);
      showScheduleToast(`Token "${token}" berhasil disalin ke clipboard.`);
    }

    setTimeout(() => setCopiedToken(null), 2500);
  };

  // Export CSV
  const handleExportCSV = async (exam: Exam) => {
    let sessionsForExam = examSessions.filter(s => s.examId === exam.id);
    if (sessionsForExam.length === 0) {
      const fetched = await loadExamSessionsByExamId(exam.id);
      if (fetched.sessions.length > 0) {
        sessionsForExam = fetched.sessions;
      }
    }
    const headers = 'NISN,Nama Siswa,Kelas,Ruang,Status,Skor Akhir,Pelanggaran\n';
    const rows = sessionsForExam
      .map(s => {
        const validScore = getValidSessionScore(s);
        const scoreCell = validScore !== null ? String(validScore) : '-';
        const statusCell = validScore !== null ? s.status : getUnscoredStatusLabel(s);
        return `"${s.studentNisn}","${s.studentName}","${s.studentClass}","${s.studentRoom}","${statusCell}","${scoreCell}","${s.violationsCount}"`;
      })
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Rekap_Nilai_${exam.subject.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export Student Accounts & Passwords to CSV
  const handleExportStudentsCSV = () => {
    const headers = 'No,No Peserta,Nama Lengkap,NISN,Kelas,Agama,Username Login,Password CBT,Ruang Ujian,Sesi Ujian\n';
    const rows = students
      .map((s, idx) => {
        const cleanName = (s.name || '').replace(/"/g, '""');
        const cleanPass = (s.password || 'siswa123').replace(/"/g, '""');
        return `${idx + 1},"${s.nomorPeserta || ''}","${cleanName}","${s.nisn || ''}","${s.kelas || ''}","${s.agama || ''}","${s.username}","${cleanPass}","${s.ruangUjian || ''}","${s.sesiUjian || ''}"`;
      })
      .join('\n');

    const blob = new Blob(['\uFEFF' + headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Daftar_Akun_dan_Password_Siswa_${schoolProfile.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showScheduleToast(`Berhasil mengunduh daftar akun & password untuk ${students.length} siswa.`);
  };

  // Print & Download Leger Nilai (Langsung Generate & Unduh PDF)
  const handleDownloadLeger = () => {
    try {
      const normSelected = selectedLegerClass.trim().toUpperCase().replace(/\s+/g, '');
      const classStudents = students.filter(
        s => (s.kelas || '').trim().toUpperCase().replace(/\s+/g, '') === normSelected
      );
      const displayStudents = classStudents.length > 0 ? classStudents : students.slice(0, 7);
      const fileName = downloadLegerNilaiPdf({
        selectedLegerClass,
        students: displayStudents,
        subjects,
        exams,
        examSessions,
        schoolProfile,
      });
      showScheduleToast(`File Leger PDF "${fileName}" berhasil dibuat dan langsung diunduh!`);
    } catch (err) {
      console.error('Gagal membuat PDF Leger:', err);
      showScheduleToast(`Gagal mengunduh PDF Leger Kelas ${selectedLegerClass}. Silakan coba kembali.`);
    }
  };

  const handlePrintLeger = () => {
    handleDownloadLeger();
  };

  // 5 Main Navigation Categories with sub-items
  type MainMenuId = 'dashboard' | 'data_master' | 'manajemen_ujian' | 'nilai_laporan' | 'pengaturan_sistem';

  interface NavSubItem {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }

  interface NavSection {
    id: MainMenuId;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    defaultTab: AdminTab;
    items?: NavSubItem[];
  }

  const navSections: NavSection[] = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      defaultTab: 'dashboard',
      items: [
        { id: 'dashboard', label: 'Ringkasan Dashboard', icon: LayoutDashboard },
        { id: 'total_siswa', label: 'Total Siswa', icon: Users, badge: students.length },
        { id: 'jumlah_kelas', label: 'Jumlah Kelas', icon: School, badge: classes.length },
        { id: 'jumlah_mapel', label: 'Jumlah Mapel', icon: BookOpen, badge: subjects.length },
        { id: 'jadwal_ujian', label: 'Jadwal Ujian', icon: Calendar, badge: exams.length },
        { id: 'token_ujian', label: 'Token Ujian', icon: KeyRound },
      ],
    },
    {
      id: 'data_master',
      title: 'Data Master',
      icon: School,
      defaultTab: 'pengguna',
      items: [
        { id: 'pengguna', label: 'Pengguna', icon: UserCheck, badge: users.length },
        { id: 'guru', label: 'Guru', icon: GraduationCap, badge: teachers.length },
        { id: 'siswa', label: 'Siswa', icon: Users, badge: students.length },
        { id: 'kelas', label: 'Kelas', icon: School, badge: classes.length },
        { id: 'mata_pelajaran', label: 'Mata Pelajaran', icon: BookOpen, badge: subjects.length },
        { id: 'jenis_ujian', label: 'Jenis Ujian (PTS/PAS/US)', icon: FolderKanban, badge: examTypes.length },
      ],
    },
    {
      id: 'manajemen_ujian',
      title: 'Manajemen Ujian',
      icon: Layers,
      defaultTab: 'bank_soal',
      items: [
        { id: 'bank_soal', label: 'Bank Soal', icon: Layers },
        { id: 'ujian', label: 'Paket Ujian', icon: BookOpen, badge: exams.length },
        { id: 'manajemen_jadwal', label: 'Jadwal Ujian', icon: Calendar, badge: exams.length },
        { id: 'manajemen_token', label: 'Token Ujian', icon: KeyRound },
        { id: 'konsol_proktor', label: 'Konsol Proktor (Live)', icon: Radio },
      ],
    },
    {
      id: 'nilai_laporan',
      title: 'Nilai & Laporan',
      icon: FileSpreadsheet,
      defaultTab: 'hasil_ujian',
      items: [
        { id: 'hasil_ujian', label: 'Hasil Ujian', icon: FileSpreadsheet },
        { id: 'analisis_statistik', label: 'Analisis & Statistik', icon: BarChart3 },
        { id: 'laporan_export', label: 'Laporan & Export', icon: FileDown },
        { id: 'dokumen_ujian', label: 'Cetak Dokumen Resmi', icon: Printer },
      ],
    },
    {
      id: 'pengaturan_sistem',
      title: 'Pengaturan Sistem',
      icon: Settings,
      defaultTab: 'pengaturan_sistem',
    },
  ];

  // Helper function to find which main menu an activeTab belongs to
  const getParentSectionId = (tab: AdminTab): MainMenuId => {
    if (tab === 'dashboard' || tab === 'total_siswa' || tab === 'jumlah_kelas' || tab === 'jumlah_mapel' || tab === 'jadwal_ujian' || tab === 'token_ujian') {
      return 'dashboard';
    }
    if (tab === 'pengguna' || tab === 'guru' || tab === 'siswa' || tab === 'kelas' || tab === 'mata_pelajaran' || tab === 'jenis_ujian') {
      return 'data_master';
    }
    if (tab === 'bank_soal' || tab === 'ujian' || tab === 'manajemen_jadwal' || tab === 'manajemen_token' || tab === 'konsol_proktor') {
      return 'manajemen_ujian';
    }
    if (tab === 'hasil_ujian' || tab === 'analisis_statistik' || tab === 'laporan_export' || tab === 'dokumen_ujian') {
      return 'nilai_laporan';
    }
    return 'pengaturan_sistem';
  };

  // State to track which main accordion menus are open (default open the active one and dashboard)
  const [openSections, setOpenSections] = useState<Record<MainMenuId, boolean>>(() => ({
    dashboard: activeTab !== 'konsol_proktor',
    data_master: true,
    manajemen_ujian: activeTab === 'konsol_proktor',
    nilai_laporan: false,
    pengaturan_sistem: false,
  }));

  const toggleSection = (sectionId: MainMenuId, defaultTab: AdminTab) => {
    setOpenSections(prev => {
      const willOpen = !prev[sectionId];
      return {
        ...prev,
        [sectionId]: willOpen,
      };
    });
    // If the activeTab does not belong to this section, navigate to default tab
    if (getParentSectionId(activeTab) !== sectionId) {
      setActiveTab(defaultTab);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef4fc] app-bg-root flex flex-col md:flex-row transition-colors duration-200">
      {/* Mobile Top Sub-Header & Menu Trigger */}
      <div className="md:hidden flex items-center justify-between px-3.5 py-2.5 bg-white/98 backdrop-blur-xs border-b border-slate-200/90 sticky top-14 sm:top-16 z-30 shadow-2xs">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
            CBT
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-bold text-slate-400 leading-none">
              {navSections.find(s => s.id === getParentSectionId(activeTab))?.title || 'Menu'}
            </div>
            <div className="text-xs font-bold text-slate-800 truncate mt-0.5">
              {TAB_LABELS[activeTab]}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsSidebarOpenMobile(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-4 h-4 text-blue-600" />
          <span>Menu Navigasi</span>
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {isSidebarOpenMobile && (
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-50 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsSidebarOpenMobile(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION (Desktop: Sticky Sidebar | Mobile: Slide-in Drawer) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col md:static md:w-64 lg:w-72 md:shadow-none md:border-r md:border-slate-200/90 md:shrink-0 md:sticky md:top-14 sm:md:top-16 md:h-[calc(100vh-3.5rem)] sm:md:h-[calc(100vh-4rem)] md:overflow-y-auto transition-transform duration-200 ease-out ${
          isSidebarOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } print:hidden`}
      >
        <div className="p-3.5 sm:p-4 border-b border-slate-200/70 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs ring-2 sm:ring-4 ring-blue-100/70">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">Admin Console</div>
              <div className="text-[10px] text-slate-500 font-medium">Proktor Pusat Ujian Sekolah</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="hidden md:inline-block text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-md">
              Online
            </span>
            <button
              type="button"
              onClick={() => setIsSidebarOpenMobile(false)}
              className="md:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
              title="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1.5">
          {navSections.map(section => {
            const SectionIcon = section.icon;
            const isSectionActive = getParentSectionId(activeTab) === section.id;
            const isOpen = openSections[section.id];
            const hasSubItems = Boolean(section.items && section.items.length > 0);

            return (
              <div key={section.id} className="rounded-xl transition-colors">
                {/* Main Menu Button */}
                <button
                  onClick={() => {
                    if (hasSubItems) {
                      toggleSection(section.id, section.defaultTab);
                    } else {
                      setActiveTab(section.defaultTab);
                      setIsSidebarOpenMobile(false);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                    isSectionActive
                      ? 'bg-blue-50 text-blue-900 font-bold border border-blue-200/80 shadow-2xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70 font-semibold'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSectionActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                      }`}
                    >
                      <SectionIcon className="w-3.5 h-3.5" />
                    </div>
                    <span className="truncate">{section.title}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {hasSubItems && (
                      <span className="text-[10px] text-slate-400 font-medium">
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        )}
                      </span>
                    )}
                  </div>
                </button>

                {/* Submenu Accordion Items */}
                {hasSubItems && isOpen && (
                  <div className="ml-4 pl-3 my-1 border-l-2 border-blue-200/80 space-y-0.5 animate-fadeIn">
                    {section.items!.map(subItem => {
                      const SubIcon = subItem.icon;
                      const isSubActive = activeTab === subItem.id;

                      return (
                        <button
                          key={subItem.id}
                          onClick={() => {
                            setActiveTab(subItem.id);
                            setIsSidebarOpenMobile(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                            isSubActive
                              ? 'bg-blue-600 text-white font-bold shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <SubIcon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSubActive ? 'text-white' : 'text-slate-400'
                              }`}
                            />
                            <span className="truncate">{subItem.label}</span>
                          </div>
                          {subItem.badge !== undefined && (
                            <span
                              className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono tabular-nums ${
                                isSubActive
                                  ? 'bg-blue-700 text-white font-bold'
                                  : 'bg-slate-200/80 text-slate-600'
                              }`}
                            >
                              {subItem.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Server & School Badge at Sidebar Bottom */}
        <div className="p-3 m-3 rounded-xl bg-slate-50 border border-slate-200 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-800 font-bold mb-1">
            <Server className="w-3.5 h-3.5 text-blue-600" />
            <span className="truncate">{schoolProfile.name}</span>
          </div>
          <div className="text-[11px] text-slate-500">
            NPSN: {schoolProfile.npsn} • TA {schoolProfile.academicYear}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Top Header Breadcrumb & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 pb-3 sm:pb-4 border-b border-slate-200/80 print:hidden">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-1">
              <span>Admin CBT</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-700">
                {navSections.find(s => s.id === getParentSectionId(activeTab))?.title}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-blue-700 font-bold">
                {TAB_LABELS[activeTab]}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {TAB_LABELS[activeTab]}
            </h1>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-lg text-slate-700 text-xs font-medium shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Server CBT: Online · LAN & Cloud Sync</span>
            </div>
          </div>
        </div>

        {cloudSyncWarning && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 flex items-start justify-between gap-3 shadow-xs print:hidden">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-rose-950">Peringatan Sinkronisasi Cloud Firebase</div>
                <p className="mt-0.5">{cloudSyncWarning}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearCloudSyncWarning}
              className="text-rose-700 hover:text-rose-900 p-1 rounded-lg hover:bg-rose-100 cursor-pointer shrink-0"
              title="Tutup peringatan"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Category Submenu Tab Strip (Shows other menus in this active category without losing context) */}
        {(() => {
          const currentParent = navSections.find(s => s.id === getParentSectionId(activeTab));
          if (!currentParent?.items || currentParent.items.length <= 1) return null;
          return (
            <div className="mb-4 sm:mb-6 flex items-center gap-1.5 overflow-x-auto pb-2 pt-0.5 border-b border-slate-200/80 scrollbar-none -mx-3 px-3 sm:mx-0 sm:px-0 print:hidden">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1.5">
                {currentParent.title}:
              </span>
              {currentParent.items.map(subItem => {
                const SubIcon = subItem.icon;
                const isSelected = activeTab === subItem.id;
                return (
                  <button
                    key={subItem.id}
                    onClick={() => setActiveTab(subItem.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                    }`}
                  >
                    <SubIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                    <span>{subItem.label}</span>
                    {subItem.badge !== undefined && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono tabular-nums ${
                          isSelected ? 'bg-blue-700 text-white font-bold' : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {subItem.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {/* =========================================================================
            1. MENU UTAMA: DASHBOARD
           ========================================================================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Quick KPI Cards that link to sections */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <button
                onClick={() => setActiveTab('total_siswa')}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider group-hover:text-blue-700">
                    Total Siswa
                  </span>
                  <Users className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {students.length}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>DNT Terdaftar</span>
                  <span className="text-blue-700 font-semibold">Detail →</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('jumlah_kelas')}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider group-hover:text-blue-700">
                    Jumlah Kelas
                  </span>
                  <School className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {classes.length}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>Rombel Aktif</span>
                  <span className="text-blue-700 font-semibold">Detail →</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('jumlah_mapel')}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider group-hover:text-blue-700">
                    Jumlah Mapel
                  </span>
                  <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {subjects.length}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>Kurikulum CBT</span>
                  <span className="text-blue-700 font-semibold">Detail →</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('jadwal_ujian')}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider group-hover:text-blue-700">
                    Jadwal Ujian
                  </span>
                  <Calendar className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-blue-700">
                  {ongoingExams.length} Aktif
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>{exams.length} Total Paket</span>
                  <span className="text-blue-700 font-semibold">Detail →</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('token_ujian')}
                className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer group col-span-2 sm:col-span-1 lg:col-span-1"
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider group-hover:text-blue-700">
                    Token Ujian
                  </span>
                  <KeyRound className="w-4 h-4 text-blue-600 group-hover:text-blue-700" />
                </div>
                <div className="text-2xl font-bold font-mono tracking-wider text-blue-700">
                  {ongoingExams[0]?.token || exams[0]?.token || 'BELUM ADA'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>{ongoingExams[0] ? 'Sesi Aktif' : exams.length > 0 ? 'Siap Dirilis' : 'Belum Ada Jadwal'}</span>
                  <span className="text-blue-700 font-semibold">Kelola →</span>
                </div>
              </button>
            </div>

            {/* Quick Actions & Live Exam Monitor */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Live Exam Monitor */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Jadwal &amp; Sesi Ujian Terdaftar</h3>
                      <p className="text-xs text-slate-500">Daftar mata pelajaran yang sedang berlangsung, siap rilis, atau draf di server CBT</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={dashExamFilter}
                        onChange={e => {
                          setDashExamFilter(e.target.value as 'ALL' | 'active_ready' | 'draft');
                          setDashExamPage(1);
                        }}
                        className="py-1.5 px-2.5 text-xs border border-slate-200 rounded-lg bg-slate-50 font-medium text-slate-700 outline-none focus:border-indigo-500"
                      >
                        <option value="ALL">Semua ({exams.length})</option>
                        <option value="active_ready">Aktif &amp; Terjadwal</option>
                        <option value="draft">Draf Saja</option>
                      </select>
                      <button
                        onClick={() => setActiveTab('token_ujian')}
                        className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Kelola Token →
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const filteredDashExams = exams.filter(exam => {
                      if (dashExamFilter === 'active_ready') return exam.status === 'ongoing' || exam.status === 'published';
                      if (dashExamFilter === 'draft') return exam.status === 'draft';
                      return true;
                    });
                    const dashPerPage = 5;
                    const safeDashPage = Math.min(dashExamPage, Math.max(1, Math.ceil(filteredDashExams.length / dashPerPage)));
                    const pagedDashExams = filteredDashExams.slice((safeDashPage - 1) * dashPerPage, safeDashPage * dashPerPage);

                    if (exams.length === 0) {
                      return (
                        <div className="p-6 m-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-center space-y-2.5">
                          <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
                          <div className="text-sm font-bold text-slate-800">Belum Ada Jadwal Ujian Aktif</div>
                          <p className="text-xs text-slate-500 max-w-md mx-auto">
                            Data uji coba sudah bersih. Anda siap membuat jadwal ujian resmi sekolah sesuai mata pelajaran dan pembagian kelas.
                          </p>
                          <button
                            type="button"
                            onClick={handleOpenAddSchedule}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Buat Jadwal Ujian Baru</span>
                          </button>
                        </div>
                      );
                    }

                    if (filteredDashExams.length === 0) {
                      return (
                        <div className="p-6 text-center text-xs text-slate-500">
                          Tidak ada jadwal ujian pada kategori filter ini.
                        </div>
                      );
                    }

                    return (
                      <>
                        <div className="divide-y divide-slate-100">
                          {pagedDashExams.map(exam => {
                            const examActiveCount = examSessions.filter(s => s.examId === exam.id && s.status === 'in_progress').length;
                            const examDoneCount = examSessions.filter(s => s.examId === exam.id && s.status === 'submitted').length;
                            return (
                            <div
                              key={exam.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 hover:bg-slate-50/70 transition-colors gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-bold text-sm text-slate-900">{exam.subject}</span>
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                      exam.status === 'ongoing'
                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                        : exam.status === 'draft'
                                        ? 'bg-slate-100 text-slate-600 border border-slate-200'
                                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}
                                  >
                                    {exam.status === 'ongoing' ? 'Sedang Berlangsung' : exam.status === 'draft' ? 'Draf' : 'Terjadwal'}
                                  </span>
                                  {(examActiveCount > 0 || examDoneCount > 0) && (
                                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                                      {examActiveCount} Ujian · {examDoneCount} Selesai
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-500 mt-1 truncate">
                                  {exam.title} • {formatTargetClassesSummary(exam)}
                                  {exam.examDate ? ` • ${formatExamDateId(exam.examDate)}` : ''} • {exam.startTime}-{exam.endTime} WIB
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                                <div className="text-right">
                                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Token</div>
                                  <span className="font-mono font-bold text-xs px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-md text-slate-800 tracking-wider inline-block">
                                    {exam.token}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleCopyToken(exam.token)}
                                  className="p-2 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors cursor-pointer"
                                  title="Salin Token"
                                >
                                  {copiedToken === exam.token ? (
                                    <Check className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleGoToEditQuestions(exam)}
                                  className="px-2.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                                  title={`Edit soal & gambar untuk ${exam.subject}`}
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                  <span>Edit Soal</span>
                                </button>
                                {isExamLiveNow(exam, adminNowDate) ? (
                                  <a
                                    href={buildProctorTabUrl(exam.id)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-2.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-xs transition-colors whitespace-nowrap"
                                    title={`Buka Live Proktoring ${exam.subject} di Tab Baru`}
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    <span>Live Tab Baru</span>
                                  </a>
                                ) : (
                                  <button
                                    type="button"
                                    disabled
                                    className="px-2.5 py-2 bg-slate-100 text-slate-400 border border-slate-200 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-not-allowed whitespace-nowrap"
                                    title="Tab Baru hanya dapat dibuka saat jadwal ujian sedang berlangsung (menghemat beban server)"
                                  >
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>{getExamInactiveLabel(exam, adminNowDate)}</span>
                                  </button>
                                )}
                              </div>
                            </div>
                            );
                          })}
                        </div>
                        <PaginationBar
                          compact
                          currentPage={safeDashPage}
                          totalItems={filteredDashExams.length}
                          itemsPerPage={dashPerPage}
                          onPageChange={setDashExamPage}
                          itemLabel="jadwal ujian"
                        />
                      </>
                    );
                  })()}
                </div>

                {/* =========================================================================
                    RINGKASAN STATUS RUANG UJIAN & KONSOL PROKTOR TERPADU
                   ========================================================================= */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 bg-rose-100 text-rose-800 rounded-lg">
                          <Radio className="w-4 h-4 text-rose-600 animate-pulse" />
                        </span>
                        <h3 className="text-base font-bold text-slate-900">Pengawasan Ruang Ujian & Live Proktor</h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Pengawasan langsung ruang ujian terpadu, denah meja, sensor suara/bisikan, dan pencatatan kehadiran (CBT / Tertulis / Izin / Sakit / Absen).
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(() => {
                        const firstLiveExam = exams.find(e => isExamLiveNow(e, adminNowDate));
                        const fallbackExamId =
                          firstLiveExam?.id ||
                          exams.find(e => e.examDate === getTodayIsoDate(adminNowDate) && e.status !== 'draft')?.id ||
                          exams[0]?.id ||
                          '';
                        return (
                          <>
                            <button
                              onClick={() => {
                                setOpenSections(prev => ({ ...prev, manajemen_ujian: true }));
                                setSelectedProctorExamId(fallbackExamId);
                                setActiveTab('konsol_proktor');
                              }}
                              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
                            >
                              <Radio className="w-3.5 h-3.5 animate-pulse" />
                              <span>Buka Konsol Proktor Ruang Ujian</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            {firstLiveExam ? (
                              <a
                                href={buildProctorTabUrl(firstLiveExam.id)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                                title={`Buka Live Proktoring ${firstLiveExam.subject} di tab browser baru`}
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Tab Baru</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="px-3.5 py-2 bg-slate-100 text-slate-400 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-not-allowed"
                                title="Tab Baru hanya aktif jika ada ujian yang sedang berlangsung (menghemat beban server)"
                              >
                                <Lock className="w-3.5 h-3.5" />
                                <span>Tab Baru (Belum Ada Ujian Aktif)</span>
                              </button>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-indigo-600" />
                        <span>Status Peserta Hari Ini (Klik salah satu kartu untuk melihat siapa saja):</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isRefreshingToday}
                          onClick={async () => {
                            setIsRefreshingToday(true);
                            await refreshTodaySessionsFromFirestore();
                            setIsRefreshingToday(false);
                          }}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60"
                          title="Ambil data terbaru peserta hari ini (Dashboard memakai mode snapshot agar kuota database hemat)"
                        >
                          <RefreshCw className={`w-3 h-3 ${isRefreshingToday ? 'animate-spin' : ''}`} />
                          <span>{isRefreshingToday ? 'Menyegarkan...' : 'Segarkan'}</span>
                        </button>
                        <span className="text-[11px] text-slate-500 font-medium">
                          Total Terdaftar: <strong className="text-slate-800 font-mono">{students.length} Siswa</strong>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                      {/* 1. SEDANG MENGERJAKAN */}
                      <button
                        type="button"
                        onClick={() => {
                          setStatusModalSearch('');
                          setStatusModalClass('ALL');
                          setStatusModalPage(1);
                          setStatusListModal({
                            isOpen: true,
                            filterType: 'in_progress',
                            title: 'Daftar Siswa Sedang Mengerjakan',
                            description: 'Siswa yang saat ini aktif mengerjakan lembar ujian di ruang kelas / lab CBT.',
                          });
                        }}
                        className="p-3 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-emerald-600 dark:hover:border-emerald-500 rounded-xl text-left transition-all cursor-pointer shadow-2xs hover:shadow-xs group"
                        title="Klik untuk melihat siapa saja siswa yang sedang mengerjakan"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-emerald-800 dark:text-emerald-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Mengerjakan
                          </span>
                          <span className="text-[10px] text-stone-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 font-medium group-hover:translate-x-0.5 transition-all">Lihat →</span>
                        </div>
                        <div className="text-2xl font-bold font-mono tabular-nums text-emerald-800 dark:text-emerald-400 mt-1.5">{inProgressStudentsCount}</div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Aktif mengerjakan</div>
                      </button>

                      {/* 2. TERKUNCI PELANGGARAN */}
                      <button
                        type="button"
                        onClick={() => {
                          setStatusModalSearch('');
                          setStatusModalClass('ALL');
                          setStatusModalPage(1);
                          setStatusListModal({
                            isOpen: true,
                            filterType: 'blocked',
                            title: 'Daftar Siswa Terkunci (Pelanggaran / Pindah Tab)',
                            description: 'Siswa yang layarnya terkunci karena tab blur atau batas kecurangan. Anda dapat membuka kuncinya langsung di sini.',
                          });
                        }}
                        className="p-3 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-rose-600 dark:hover:border-rose-500 rounded-xl text-left transition-all cursor-pointer shadow-2xs hover:shadow-xs group"
                        title="Klik untuk melihat siapa saja siswa yang terkunci dan buka kuncinya"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-rose-800 dark:text-rose-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                            <AlertTriangle className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                            Terkunci
                          </span>
                          <span className="text-[10px] text-stone-400 group-hover:text-rose-700 dark:group-hover:text-rose-400 font-medium group-hover:translate-x-0.5 transition-all">Lihat →</span>
                        </div>
                        <div className="text-2xl font-bold font-mono tabular-nums text-rose-800 dark:text-rose-400 mt-1.5">{blockedStudentsCount}</div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Perlu buka kunci</div>
                      </button>

                      {/* 3. SUDAH MENGUMPULKAN */}
                      <button
                        type="button"
                        onClick={() => {
                          setStatusModalSearch('');
                          setStatusModalClass('ALL');
                          setStatusModalPage(1);
                          setStatusListModal({
                            isOpen: true,
                            filterType: 'submitted',
                            title: 'Daftar Siswa Sudah Mengumpulkan (Selesai)',
                            description: 'Siswa yang telah selesai mengumpulkan jawaban beserta perolehan nilai sementaranya.',
                          });
                        }}
                        className="p-3 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl text-left transition-all cursor-pointer shadow-2xs hover:shadow-xs group"
                        title="Klik untuk melihat siapa saja siswa yang sudah mengumpulkan"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-blue-800 dark:text-blue-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            Selesai
                          </span>
                          <span className="text-[10px] text-stone-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 font-medium group-hover:translate-x-0.5 transition-all">Lihat →</span>
                        </div>
                        <div className="text-2xl font-bold font-mono tabular-nums text-blue-800 dark:text-blue-400 mt-1.5">{submittedStudentsCount}</div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Sudah submit nilai</div>
                      </button>

                      {/* 4. BELUM MEMULAI */}
                      <button
                        type="button"
                        onClick={() => {
                          setStatusModalSearch('');
                          setStatusModalClass('ALL');
                          setStatusModalPage(1);
                          setStatusListModal({
                            isOpen: true,
                            filterType: 'not_started',
                            title: 'Daftar Siswa Belum Memulai Ujian',
                            description: 'Siswa yang belum login atau belum memasukkan token ujian untuk sesi ini.',
                          });
                        }}
                        className="p-3 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 rounded-xl text-left transition-all cursor-pointer shadow-2xs hover:shadow-xs group"
                        title="Klik untuk melihat siapa saja siswa yang belum mulai"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-stone-700 dark:text-stone-300 uppercase font-bold tracking-wider flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-stone-500" />
                            Belum Mulai
                          </span>
                          <span className="text-[10px] text-stone-400 group-hover:text-stone-700 dark:group-hover:text-stone-200 font-medium group-hover:translate-x-0.5 transition-all">Lihat →</span>
                        </div>
                        <div className="text-2xl font-bold font-mono tabular-nums text-stone-800 dark:text-stone-200 mt-1.5">{notStartedStudentsCount}</div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Belum aktif ujian</div>
                      </button>

                      {/* 5. UJIAN TERTULIS / KHUSUS */}
                      <button
                        type="button"
                        onClick={() => {
                          setStatusModalSearch('');
                          setStatusModalClass('ALL');
                          setStatusModalPage(1);
                          setStatusListModal({
                            isOpen: true,
                            filterType: 'special',
                            title: 'Daftar Siswa Ujian Tertulis, Sakit, Izin, & Absen',
                            description: 'Siswa dengan metode ujian kertas fisik manual atau berhalangan hadir dengan surat izin.',
                          });
                        }}
                        className="p-3 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-indigo-600 dark:hover:border-indigo-500 rounded-xl text-left transition-all cursor-pointer shadow-2xs hover:shadow-xs group col-span-2 sm:col-span-1"
                        title="Klik untuk melihat siapa saja siswa ujian tertulis / sakit / izin / absen"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-indigo-800 dark:text-indigo-400 uppercase font-bold tracking-wider flex items-center gap-1.5">
                            <FileText className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                            Tertulis / Izin
                          </span>
                          <span className="text-[10px] text-stone-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 font-medium group-hover:translate-x-0.5 transition-all">Lihat →</span>
                        </div>
                        <div className="text-2xl font-bold font-mono tabular-nums text-indigo-800 dark:text-indigo-400 mt-1.5">{specialStudentsCount}</div>
                        <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">Manual / Izin / Sakit</div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sesi Peserta Real-time (Ringkas & Sederhana) */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">
                          Pemantauan Peserta Ujian Real-Time
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                          5 Peserta Teratas
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Ringkasan aktivitas peserta terkini (prioritas terkunci & sedang ujian)
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('siswa')}
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                    >
                      <span>Buka Roster Siswa ({examSessions.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[550px]">
                      <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3">Nama Siswa</th>
                          <th className="py-2 px-3">Kelas & Lab</th>
                          <th className="py-2 px-3">Status</th>
                          <th className="py-2 px-3">Pelanggaran</th>
                          <th className="py-2 px-3 text-right">Aksi Proktor</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {examSessions.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-slate-400">
                              Belum ada sesi ujian yang sedang berlangsung atau tercatat. Seluruh {students.length} siswa berstatus standby.
                            </td>
                          </tr>
                        ) : (
                          [...examSessions]
                          .sort((a, b) => {
                            const score = (s: ExamSession) => (s.status === 'blocked' ? 3 : s.status === 'in_progress' ? 2 : 1);
                            return score(b) - score(a);
                          })
                          .slice(0, 5)
                          .map(session => {
                            const sessionExam = exams.find(e => e.id === session.examId);
                            return (
                            <tr key={session.id} className="hover:bg-slate-50">
                              <td className="py-2 px-3">
                                <div className="font-semibold text-slate-900 leading-tight">{session.studentName}</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  NISN: {session.studentNisn || '-'}
                                  {sessionExam?.subject ? ` · ${sessionExam.subject}` : ''}
                                </div>
                              </td>
                              <td className="py-2 px-3">
                                <span className="font-medium text-slate-700">{session.studentClass}</span>
                                <span className="block text-[10px] text-slate-400">{session.studentRoom}</span>
                              </td>
                              <td className="py-2 px-3">
                                <div className="flex flex-col gap-0.5 items-start">
                                  <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold text-[10px] ${
                                      session.status === 'in_progress'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : session.status === 'blocked'
                                        ? 'bg-rose-100 text-rose-800'
                                        : session.status === 'not_started'
                                        ? 'bg-slate-100 text-slate-700'
                                        : session.isOfflineSynced === false
                                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                        : 'bg-emerald-100 text-emerald-800'
                                    }`}
                                  >
                                    {session.status === 'in_progress' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                                    {session.status === 'in_progress'
                                      ? 'Sedang Ujian'
                                      : session.status === 'blocked'
                                      ? 'Terkunci'
                                      : session.status === 'not_started'
                                      ? 'Belum Mulai'
                                      : session.isOfflineSynced === false
                                      ? 'Selesai (Sync Tertunda)'
                                      : 'Selesai'}
                                  </span>
                                  {hasValidSessionScore(session) && (
                                    <span className="text-[10px] font-mono text-slate-600 font-semibold">
                                      Skor: <strong className="text-emerald-700">{session.score}</strong>
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2 px-3">
                                {session.violationsCount > 0 ? (
                                  <span className="text-rose-600 font-bold flex items-center gap-1 font-mono text-[11px]">
                                    <AlertTriangle className="w-3 h-3" />
                                    {session.violationsCount}x tab
                                  </span>
                                ) : (
                                  <span className="text-slate-400 text-[11px]">0x</span>
                                )}
                              </td>
                              <td className="py-2 px-3 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {session.status === 'blocked' && (
                                    <button
                                      onClick={() => unlockStudent(session.studentId)}
                                      className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded font-medium text-[10px] flex items-center gap-1 shadow-2xs cursor-pointer"
                                      title="Buka Kunci Siswa"
                                    >
                                      <Unlock className="w-3 h-3" />
                                      Buka
                                    </button>
                                  )}
                                  <button
                                    onClick={() => {
                                      resetStudentSession(session.studentId, session.id);
                                      showScheduleToast(`Sesi ujian ${session.studentName} berhasil direset.`);
                                    }}
                                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-medium text-[10px] flex items-center gap-1 cursor-pointer"
                                    title="Reset sesi ujian siswa"
                                  >
                                    <RotateCcw className="w-3 h-3" />
                                    Reset
                                  </button>
                                </div>
                              </td>
                            </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Clean Bottom Banner */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      Menampilkan <strong className="text-slate-700 font-mono">{Math.min(5, examSessions.length)} dari {examSessions.length}</strong> total peserta ujian.
                    </span>
                    <button
                      onClick={() => setActiveTab('siswa')}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Buka Roster Lengkap Siswa →
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Info in Dashboard */}
              <div className="space-y-6">
                {/* Server Status Box */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Status Server CBT</span>
                    <Server className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">IP Host Server</span>
                      <span className="font-mono font-bold text-slate-800">192.168.1.100:8080</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">Mode Sinkronisasi</span>
                      <span className="font-bold text-emerald-600">Lokal LAN + Cloud Backup</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">Keamanan Anti-Cheat</span>
                      <span className="font-bold text-slate-800 capitalize">{schoolProfile.antiCheatMode}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">Sensor Suara & Anti-Bisik</span>
                      <span className={`font-bold flex items-center gap-1 ${schoolProfile.audioProctoringEnabled ? 'text-emerald-600' : 'text-slate-500'}`}>
                        <Mic className="w-3.5 h-3.5" />
                        <span>{schoolProfile.audioProctoringEnabled ? 'Aktif (Auto-Detect)' : 'Nonaktif'}</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-slate-600">Tahun Pelajaran</span>
                      <span className="font-semibold text-slate-800">{schoolProfile.academicYear} ({schoolProfile.semester})</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('pengaturan_sistem')}
                    className="w-full mt-4 py-2 px-3 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors text-center"
                  >
                    Ubah Konfigurasi Server →
                  </button>
                </div>

                {/* Quick Add Actions */}
                <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 font-bold text-sm text-indigo-200">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Aksi Cepat Administrator
                  </div>
                  <p className="text-xs text-slate-300 mb-4">
                    Jalan pintas untuk mendaftarkan data ujian, mencetak kartu, dan memanajemen proktor.
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setIsAddStudentOpen(true)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5" /> Tambah Siswa Baru
                      </span>
                      <span>+</span>
                    </button>
                    <button
                      onClick={() => setIsAddClassOpen(true)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <School className="w-3.5 h-3.5" /> Tambah Rombel / Kelas
                      </span>
                      <span>+</span>
                    </button>
                    <button
                      onClick={() => setIsAddSubjectOpen(true)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5" /> Tambah Mata Pelajaran
                      </span>
                      <span>+</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            2. MENU UTAMA: TOTAL SISWA (Ringkasan & Agregasi Siswa)
           ========================================================================= */}
        {activeTab === 'total_siswa' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Siswa Terdaftar</div>
                <div className="text-3xl font-bold font-mono text-slate-900 mt-2">{students.length}</div>
                <div className="text-xs text-slate-500 mt-1">Siswa di semua rombel</div>
              </div>
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
                <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Siswa Sedang Ujian</div>
                <div className="text-3xl font-bold font-mono text-emerald-600 mt-2">{activeSessionsCount}</div>
                <div className="text-xs text-slate-500 mt-1">Aktif di Lab CBT</div>
              </div>
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
                <div className="text-xs font-bold text-amber-600 uppercase tracking-wider">Siswa Terkunci</div>
                <div className="text-3xl font-bold font-mono text-amber-600 mt-2">{lockedSessionsCount}</div>
                <div className="text-xs text-slate-500 mt-1">Membutuhkan reset</div>
              </div>
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Rombel Kelas</div>
                <div className="text-3xl font-bold font-mono tabular-nums text-indigo-600 mt-2">{classes.length}</div>
                <div className="text-xs text-slate-500 mt-1">Tingkat VII, VIII, IX</div>
              </div>
            </div>

            {/* Student Table with quick filters & pagination */}
            {(() => {
              const filteredTotalStudents = students.filter(s => {
                const matchSearch =
                  s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
                  (s.nisn && s.nisn.includes(searchStudent)) ||
                  (s.nomorPeserta && s.nomorPeserta.toLowerCase().includes(searchStudent.toLowerCase()));
                const matchClass = selectedClassFilter === 'ALL' || s.kelas === selectedClassFilter;
                return matchSearch && matchClass;
              });
              const perPage = 15;
              const safePage = Math.min(totalSiswaPage, Math.max(1, Math.ceil(filteredTotalStudents.length / perPage)));
              const pagedStudents = filteredTotalStudents.slice((safePage - 1) * perPage, safePage * perPage);

              return (
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari nama, NISN, atau no peserta..."
                          value={searchStudent}
                          onChange={e => {
                            setSearchStudent(e.target.value);
                            setTotalSiswaPage(1);
                          }}
                          className="pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-lg w-64 focus:outline-indigo-500"
                        />
                      </div>
                      <select
                        value={selectedClassFilter}
                        onChange={e => {
                          setSelectedClassFilter(e.target.value);
                          setTotalSiswaPage(1);
                        }}
                        className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="ALL">Semua Kelas ({classes.length})</option>
                        {classes.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenSections(prev => ({ ...prev, nilai_laporan: true }));
                          setSelectedDocType('kartu_peserta');
                          setActiveTab('dokumen_ujian');
                          showScheduleToast(`Membuka Dokumen Cetak Kartu Peserta Ujian ${selectedClassFilter !== 'ALL' ? `Kelas ${selectedClassFilter}` : 'Seluruh Rombel'}.`);
                        }}
                        className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                        title="Cetak lembar kartu peserta ujian lengkap barcode, username, & password unik per rombel kelas"
                      >
                        <Printer className="w-4 h-4 text-indigo-600" /> Cetak Kartu Massal
                      </button>
                      <button
                        onClick={() => setIsImportBulkOpen(true)}
                        className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                        title="Import data siswa massal dari file Excel atau salin tempel teks"
                      >
                        <UploadCloud className="w-4 h-4" /> Import Excel
                      </button>
                      <button
                        onClick={() => setIsAddStudentOpen(true)}
                        className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" /> Tambah Manual
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[720px]">
                      <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-4">No. Peserta</th>
                          <th className="py-2.5 px-4">Nama Lengkap</th>
                          <th className="py-2.5 px-4">NISN</th>
                          <th className="py-2.5 px-4">Kelas</th>
                          <th className="py-2.5 px-4">Agama</th>
                          <th className="py-2.5 px-4">Ruang &amp; Sesi</th>
                          <th className="py-2.5 px-4">Status</th>
                          <th className="py-2.5 px-4 text-right">Kartu Peserta</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedStudents.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="py-10 text-center text-slate-400">
                              Tidak ada siswa yang sesuai dengan filter atau pencarian.
                            </td>
                          </tr>
                        ) : (
                          pagedStudents.map(s => (
                            <tr key={s.id} className="hover:bg-slate-50">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-800">{s.nomorPeserta}</td>
                              <td className="py-2.5 px-4 font-bold text-slate-900">{s.name}</td>
                              <td className="py-2.5 px-4 font-mono text-slate-600">{s.nisn}</td>
                              <td className="py-2.5 px-4">
                                <span className="font-semibold text-slate-800">{s.kelas}</span>
                              </td>
                              <td className="py-2.5 px-4">
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                  {s.agama || 'Islam'}
                                </span>
                              </td>
                              <td className="py-2.5 px-4">
                                <span className="text-slate-700">{s.ruangUjian}</span>
                                <span className="block text-[11px] text-slate-400">{s.sesiUjian}</span>
                              </td>
                              <td className="py-2.5 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                    s.statusLogin === 'ujian'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : s.statusLogin === 'terkunci'
                                      ? 'bg-rose-100 text-rose-800'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {s.statusLogin}
                                </span>
                              </td>
                              <td className="py-2.5 px-4 text-right">
                                <button
                                  onClick={() => setCardModalStudent(s)}
                                  className="px-2.5 py-1 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Printer className="w-3 h-3" /> Cetak Kartu
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <PaginationBar
                    currentPage={safePage}
                    totalItems={filteredTotalStudents.length}
                    itemsPerPage={perPage}
                    onPageChange={setTotalSiswaPage}
                    itemLabel="siswa"
                  />
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            3. MENU UTAMA: JUMLAH KELAS (Ringkasan Rombel)
           ========================================================================= */}
        {activeTab === 'jumlah_kelas' && (() => {
          const filteredClasses = classes.filter(c => {
            if (jumlahKelasTingkat === 'ALL') return true;
            return c.name.startsWith(`${jumlahKelasTingkat}-`) || (c.tingkat || '').includes(jumlahKelasTingkat);
          });
          const perPage = 9;
          const safePage = Math.min(jumlahKelasPage, Math.max(1, Math.ceil(filteredClasses.length / perPage)));
          const pagedClasses = filteredClasses.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Rombongan Belajar (Rombel) Terdaftar</h3>
                  <p className="text-xs text-slate-500">Total {classes.length} kelas aktif yang mengikuti ujian CBT</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={jumlahKelasTingkat}
                    onChange={e => {
                      setJumlahKelasTingkat(e.target.value as 'ALL' | 'VII' | 'VIII' | 'IX');
                      setJumlahKelasPage(1);
                    }}
                    className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
                  >
                    <option value="ALL">Semua Tingkat ({classes.length})</option>
                    <option value="VII">Kelas VII</option>
                    <option value="VIII">Kelas VIII</option>
                    <option value="IX">Kelas IX</option>
                  </select>
                  <button
                    onClick={() => setIsAddClassOpen(true)}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Tambah Kelas Baru
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pagedClasses.map(c => {
                  const classStudentCount = students.filter(s => s.kelas === c.name).length;
                  return (
                    <div key={c.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <School className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{c.name}</h4>
                            <span className="text-[11px] text-slate-500">{c.tingkat}</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                          {classStudentCount} / {c.totalStudents || 36} Siswa
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Jurusan:</span>
                          <span className="font-medium text-slate-800">{c.jurusan}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Wali Kelas:</span>
                          <span className="font-medium text-slate-800">{c.waliKelas || '-'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Ruang Alokasi:</span>
                          <span className="font-medium text-indigo-600">{c.ruangLab || `Ruang Kelas ${c.name}`}</span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setSelectedClassFilter(c.name);
                            setSiswaPage(1);
                            setActiveTab('siswa');
                          }}
                          className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
                        >
                          Lihat Siswa ({classStudentCount}) →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <PaginationBar
                  currentPage={safePage}
                  totalItems={filteredClasses.length}
                  itemsPerPage={perPage}
                  onPageChange={setJumlahKelasPage}
                  itemLabel="kelas"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            4. MENU UTAMA: JUMLAH MAPEL (Kurikulum Mata Pelajaran)
           ========================================================================= */}
        {activeTab === 'jumlah_mapel' && (() => {
          const filteredMapel = subjects.filter(s =>
            !jumlahMapelSearch.trim() ||
            s.name.toLowerCase().includes(jumlahMapelSearch.toLowerCase()) ||
            s.code.toLowerCase().includes(jumlahMapelSearch.toLowerCase()) ||
            s.guruPengampu.toLowerCase().includes(jumlahMapelSearch.toLowerCase())
          );
          const perPage = 8;
          const safePage = Math.min(jumlahMapelPage, Math.max(1, Math.ceil(filteredMapel.length / perPage)));
          const pagedMapel = filteredMapel.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Kurikulum Mata Pelajaran CBT</h3>
                  <p className="text-xs text-slate-500">Total {subjects.length} mata pelajaran dalam sistem ujian</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari mapel atau kode..."
                      value={jumlahMapelSearch}
                      onChange={e => {
                        setJumlahMapelSearch(e.target.value);
                        setJumlahMapelPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-52 focus:outline-indigo-500"
                    />
                  </div>
                  <button
                    onClick={() => setIsAddSubjectOpen(true)}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Tambah Mata Pelajaran
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[650px]">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Kode</th>
                        <th className="py-3 px-4">Nama Mata Pelajaran</th>
                        <th className="py-3 px-4">Kelompok</th>
                        <th className="py-3 px-4">Tingkat</th>
                        <th className="py-3 px-4">KKM</th>
                        <th className="py-3 px-4">Guru Pengampu</th>
                        <th className="py-3 px-4 text-right">Bank Soal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {pagedMapel.map(s => {
                        const examForSub = exams.find(e => e.subject.toLowerCase() === s.name.toLowerCase());
                        const questionCount = examForSub ? questions[examForSub.id]?.length || 0 : 0;
                        return (
                          <tr key={s.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-mono font-bold text-indigo-600">{s.code}</td>
                            <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium text-[11px]">
                                {s.kelompok}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600">{s.tingkat}</td>
                            <td className="py-3 px-4 font-mono font-bold text-slate-800">{s.kkm}</td>
                            <td className="py-3 px-4 text-slate-700">{s.guruPengampu}</td>
                            <td className="py-3 px-4 text-right">
                              <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                {questionCount} Butir
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <PaginationBar
                  currentPage={safePage}
                  totalItems={filteredMapel.length}
                  itemsPerPage={perPage}
                  onPageChange={setJumlahMapelPage}
                  itemLabel="mata pelajaran"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            5. JADWAL UJIAN & PENJADWALAN LENGKAP
           ========================================================================= */}
        {(activeTab === 'jadwal_ujian' || activeTab === 'manajemen_jadwal') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-stone-900">Jadwal Pelaksanaan Ujian Sekolah</h3>
                <p className="text-xs text-stone-500">
                  Filter bertahap: 1. Pemilihan Ujian (PTS/PAS/US) → 2. Mapel → 3. Jam Ujian
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                {(() => {
                  const readyDraftCount = exams.filter(
                    e => e.status === 'draft' && (questions[e.id]?.length || 0) > 0
                  ).length;
                  if (readyDraftCount === 0) return null;
                  return (
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await publishDraftExamsWithQuestions();
                        showScheduleToast(
                          res.publishedCount > 0
                            ? `${res.publishedCount} paket draf yang sudah memiliki soal berhasil dipublikasikan.`
                            : 'Semua paket yang sudah memiliki soal sudah berstatus Terjadwal/Publikasi.'
                        );
                      }}
                      className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                      title="Ubah semua paket berstatus Draf yang sudah memiliki soal menjadi Publikasi (Terjadwal)"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-600" />
                      <span>Publikasikan Draf Bersoal ({readyDraftCount})</span>
                    </button>
                  );
                })()}
                <button
                  type="button"
                  onClick={async () => {
                    const res = await loadPasAndTrialPresets();
                    const pubRes = await publishDraftExamsWithQuestions();
                    showScheduleToast(
                      res.addedExams > 0 || res.addedQuestions > 0 || pubRes.publishedCount > 0
                        ? `Berhasil menyinkronkan ${res.addedExams + pubRes.publishedCount} paket jadwal & ${res.addedQuestions} soal (PAS bersoal otomatis terpublikasi).`
                        : 'Seluruh 36 paket PAS & soal PAS yang tersedia sudah terpasang (token: SMPN1PANDAN).'
                    );
                  }}
                  className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  title="Sinkronkan 36 Jadwal PAS (Semua Rombel) & Bank Soal PAS"
                >
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>Sinkronkan Paket PAS</span>
                </button>
                <button
                  onClick={handleOpenAddSchedule}
                  className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> Buat Jadwal Ujian Terbaru
                </button>
              </div>
            </div>

            {/* 3-STEP STRUCTURED FILTER BAR */}
            <div className="p-4 bg-[#fdfdfc] border border-stone-200 rounded-xl shadow-xs space-y-3">
              <div className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-800"></span>
                Tahapan Pemilihan Jadwal Ujian
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Step 1: Pemilihan Ujian */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-stone-600">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-800 text-white text-[10px] mr-1">1</span>
                    Pemilihan Jenis Ujian
                  </label>
                  <select
                    value={filterJadwalJenis}
                    onChange={e => {
                      setFilterJadwalJenis(e.target.value as any);
                      setJadwalPage(1);
                    }}
                    className="w-full py-2 px-3 text-xs border border-stone-300 rounded-lg bg-white focus:outline-emerald-800 font-semibold"
                  >
                    <option value="ALL">Semua Jenis Ujian (PTS, PAS, US)</option>
                    <option value="PTS">PTS - Penilaian Tengah Semester</option>
                    <option value="PAS">PAS - Penilaian Akhir Semester</option>
                    <option value="US">US - Ujian Sekolah</option>
                  </select>

                  {/* Tombol 1-Klik Hapus Seluruh Jadwal sesuai Kategori yang Dipilih */}
                  {filterJadwalJenis !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => handleTriggerDeleteByCategory(filterJadwalJenis)}
                      className="w-full mt-2 py-1.5 px-2 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs animate-in fade-in"
                      title={`Hapus seluruh jadwal bertipe ${filterJadwalJenis} dalam 1 klik`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Seluruh Jadwal {filterJadwalJenis} ({exams.filter(e => (e.examCategory && e.examCategory === filterJadwalJenis) || e.title.toUpperCase().includes(filterJadwalJenis)).length} Jadwal) [1-Klik]</span>
                    </button>
                  )}
                </div>

                {/* Step 2: Pemilihan Mapel */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-stone-600">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-800 text-white text-[10px] mr-1">2</span>
                    Pemilihan Mata Pelajaran
                  </label>
                  <select
                    value={filterJadwalMapel}
                    onChange={e => {
                      setFilterJadwalMapel(e.target.value);
                      setJadwalPage(1);
                    }}
                    className="w-full py-2 px-3 text-xs border border-stone-300 rounded-lg bg-white focus:outline-emerald-800"
                  >
                    <option value="ALL">Semua Mata Pelajaran ({subjects.length})</option>
                    {subjects.map(sub => (
                      <option key={sub.id} value={sub.name}>
                        {sub.name} ({sub.code})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 3: Filter Tanggal Ujian */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-stone-600">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-800 text-white text-[10px] mr-1">3</span>
                    Filter Tanggal Ujian
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="date"
                      value={filterJadwalTanggal}
                      onChange={e => {
                        setFilterJadwalTanggal(e.target.value);
                        setJadwalPage(1);
                      }}
                      className="w-full py-2 px-2.5 text-xs border border-stone-300 rounded-lg bg-white focus:outline-emerald-800"
                    />
                    {filterJadwalTanggal && (
                      <button
                        type="button"
                        onClick={() => {
                          setFilterJadwalTanggal('');
                          setJadwalPage(1);
                        }}
                        className="px-2 py-2 text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer shrink-0"
                        title="Tampilkan semua tanggal"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Step 4: Pemilihan Jam Ujian */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-stone-600">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-800 text-white text-[10px] mr-1">4</span>
                    Pemilihan Jam / Sesi Ujian
                  </label>
                  <select
                    value={filterJadwalJam}
                    onChange={e => {
                      setFilterJadwalJam(e.target.value);
                      setJadwalPage(1);
                    }}
                    className="w-full py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white focus:outline-indigo-500 font-mono"
                  >
                    <option value="ALL">Semua Jam Pelaksanaan</option>
                    <option value="06:00">06:00 WIB - Uji Coba Mandiri (06:00 - 23:00)</option>
                    <option value="07:30">07:30 WIB - Sesi Pagi 1 / Serentak</option>
                    <option value="09:30">09:30 WIB - Sesi Pagi 2 (Khusus Agama)</option>
                    <option value="10:00">10:00 WIB - Sesi Siang 1</option>
                    <option value="13:00">13:00 WIB - Sesi Siang 2</option>
                  </select>
                </div>
              </div>
            </div>

            {/* PANEL AKSI CEPAT HAPUS & PENGATURAN JADWAL (HAPUS PTS, US, ATAU HANYA PAS) */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      Pembersihan & Penghapusan Jadwal Ujian
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Total {exams.length} jadwal terdaftar • Bersihkan jadwal sesuai agenda ujian
                    </p>
                  </div>
                </div>

                {/* Tombol Spesial Permintaan Pengguna: Hanya Sisakan Ujian PAS (Hapus Semua PTS & US) */}
                <button
                  type="button"
                  onClick={handleTriggerKeepPASOnly}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer self-start sm:self-auto"
                  title="Hapus semua jadwal ujian selain PAS (PTS & US) sehingga hanya ujian PAS yang aktif"
                >
                  <Filter className="w-3.5 h-3.5" />
                  Hanya Sisakan Ujian PAS (Hapus Semua PTS & US)
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-200/70">
                <span className="text-[11px] font-semibold text-slate-600 mr-1">
                  Aksi Hapus Massal:
                </span>

                {/* Hapus Semua PTS */}
                <button
                  type="button"
                  onClick={handleTriggerDeletePTS}
                  className="px-3 py-1.5 bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 hover:border-rose-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Hapus semua jadwal bertipe PTS"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  Hapus Semua PTS ({exams.filter(e => (e.examCategory && e.examCategory === 'PTS') || e.title.toUpperCase().includes('PTS')).length})
                </button>

                {/* Hapus Semua PAS */}
                <button
                  type="button"
                  onClick={handleTriggerDeletePAS}
                  className="px-3 py-1.5 bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 hover:border-rose-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Hapus semua jadwal bertipe PAS"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  Hapus Semua PAS ({exams.filter(e => (e.examCategory && e.examCategory === 'PAS') || e.title.toUpperCase().includes('PAS')).length})
                </button>

                {/* Hapus Semua US */}
                <button
                  type="button"
                  onClick={handleTriggerDeleteUS}
                  className="px-3 py-1.5 bg-white hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 hover:border-rose-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Hapus semua jadwal bertipe US"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  Hapus Semua US ({exams.filter(e => (e.examCategory && e.examCategory === 'US') || e.title.toUpperCase().includes('US')).length})
                </button>

                {/* Tombol Hapus Terpilih jika ada yang dicentang */}
                {selectedExamIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleTriggerDeleteSelected}
                    className="ml-auto px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer animate-in fade-in"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus ({selectedExamIds.length}) Jadwal Terpilih
                  </button>
                )}
              </div>
            </div>

            {/* List Jadwal Hasil Filter */}
            <div className="space-y-4">
              {(() => {
                const filteredExams = exams.filter(exam => {
                  const matchJenis =
                    filterJadwalJenis === 'ALL' ||
                    (exam.examCategory && exam.examCategory === filterJadwalJenis) ||
                    exam.title.toUpperCase().includes(filterJadwalJenis);
                  const matchMapel =
                    filterJadwalMapel === 'ALL' ||
                    exam.subject.toLowerCase() === filterJadwalMapel.toLowerCase();
                  const matchJam =
                    filterJadwalJam === 'ALL' || exam.startTime.startsWith(filterJadwalJam);
                  const matchTanggal =
                    !filterJadwalTanggal || exam.examDate === filterJadwalTanggal;
                  return matchJenis && matchMapel && matchJam && matchTanggal;
                });

                if (exams.length === 0) {
                  return (
                    <div className="p-10 text-center bg-white border border-slate-200 rounded-xl space-y-3">
                      <Calendar className="w-9 h-9 text-slate-300 mx-auto" />
                      <h4 className="text-sm font-bold text-slate-900">Belum Ada Jadwal Ujian Terdaftar</h4>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Semua jadwal uji coba telah dikosongkan. Klik tombol di bawah untuk membuat jadwal ujian resmi sekolah.
                      </p>
                      <button
                        type="button"
                        onClick={handleOpenAddSchedule}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Buat Jadwal Ujian Terbaru
                      </button>
                    </div>
                  );
                }

                if (filteredExams.length === 0) {
                  return (
                    <div className="p-8 text-center bg-white border border-slate-200 rounded-xl text-slate-500 text-xs">
                      Tidak ada jadwal ujian yang cocok dengan kombinasi filter Ujian, Mapel, dan Jam di atas.
                    </div>
                  );
                }

                const allFilteredIds = filteredExams.map(e => e.id);
                const isAllSelected = allFilteredIds.length > 0 && allFilteredIds.every(id => selectedExamIds.includes(id));
                const jadwalPerPage = 6;
                const safeJadwalPage = Math.min(jadwalPage, Math.max(1, Math.ceil(filteredExams.length / jadwalPerPage)));
                const pagedJadwalExams = filteredExams.slice((safeJadwalPage - 1) * jadwalPerPage, safeJadwalPage * jadwalPerPage);

                return (
                  <>
                    {/* Toolbar Pilih Semua */}
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-600">
                      <label className="flex items-center gap-2 cursor-pointer font-medium select-none">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedExamIds(prev => Array.from(new Set([...prev, ...allFilteredIds])));
                            } else {
                              setSelectedExamIds(prev => prev.filter(id => !allFilteredIds.includes(id)));
                            }
                          }}
                          className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 cursor-pointer"
                        />
                        <span>Pilih Semua ({filteredExams.length} jadwal hasil filter)</span>
                      </label>
                      <span className="text-[11px] text-slate-400 font-mono tabular-nums">
                        {selectedExamIds.length > 0 ? `${selectedExamIds.length} jadwal dipilih` : `Hal ${safeJadwalPage} / ${Math.max(1, Math.ceil(filteredExams.length / jadwalPerPage))}`}
                      </span>
                    </div>

                    {pagedJadwalExams.map(exam => (
                      <div
                        key={exam.id}
                        className={`bg-white border rounded-xl p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                          selectedExamIds.includes(exam.id) ? 'border-indigo-300 bg-indigo-50/20' : 'border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <input
                            type="checkbox"
                            checked={selectedExamIds.includes(exam.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedExamIds(prev => [...prev, exam.id]);
                              } else {
                                setSelectedExamIds(prev => prev.filter(id => id !== exam.id));
                              }
                            }}
                            className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 cursor-pointer"
                            title="Pilih jadwal untuk dihapus"
                          />
                          <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 font-bold text-xs rounded-full">
                          {exam.gradeLevel}
                        </span>
                        {exam.examCategory && (
                          <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 font-bold text-xs rounded-full">
                            {exam.examCategory}
                          </span>
                        )}
                        {exam.requiredAgama && (
                          <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 font-bold text-xs rounded-full">
                            Khusus Agama: {exam.requiredAgama}
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            exam.status === 'ongoing'
                              ? 'bg-emerald-100 text-emerald-800'
                              : exam.status === 'completed'
                              ? 'bg-slate-200 text-slate-700'
                              : exam.status === 'draft'
                              ? 'bg-slate-100 text-slate-700 border border-slate-300'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {exam.status === 'ongoing'
                            ? '● Sedang Berlangsung'
                            : exam.status === 'completed'
                            ? 'Selesai / Dihentikan'
                            : exam.status === 'draft'
                            ? 'Draf (Disembunyikan)'
                            : 'Terjadwal'}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{exam.title}</h4>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1 font-semibold text-emerald-800">
                          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                          {exam.dayLabel ? `${exam.dayLabel} • ` : ''}
                          {formatExamDateId(exam.examDate, 'Tanggal menyusul')}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-slate-700">
                          <Clock className="w-3.5 h-3.5 text-indigo-600" />
                          Jam Ujian: {exam.startTime} - {exam.endTime} WIB ({exam.durationMinutes} Menit)
                        </span>
                        <span className="flex items-center gap-1 text-slate-600" title={exam.targetClasses?.join(', ')}>
                          <Layers className="w-3.5 h-3.5 text-blue-600" />
                          <span className="font-semibold text-slate-700">Kelas Target:</span>{' '}
                          <span className="font-medium text-slate-800">{formatTargetClassesSummary(exam)}</span>
                        </span>
                        <span className="flex items-center gap-1 text-slate-600">
                          <BookOpen className="w-3.5 h-3.5 text-purple-600" />
                          <span className="font-semibold text-slate-700">Guru Mapel:</span>{' '}
                          {exam.subjectTeachers && exam.subjectTeachers.length > 0
                            ? exam.subjectTeachers.join(', ')
                            : exam.teacherName}
                        </span>
                        <span className="flex items-center gap-1 text-slate-600">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="font-semibold text-slate-700">Pengawas:</span>{' '}
                          {exam.roomProctors && exam.roomProctors.length > 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedProctorExamIds(prev => ({
                                  ...prev,
                                  [exam.id]: !prev[exam.id],
                                }))
                              }
                              className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold underline decoration-dotted underline-offset-2 cursor-pointer"
                              title="Klik untuk melihat daftar pengawas resmi per ruang kelas"
                            >
                              <span>{exam.roomProctors.length} Pengawas Ruang</span>
                              <ChevronDown
                                className={`w-3 h-3 transition-transform ${
                                  expandedProctorExamIds[exam.id] ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          ) : (
                            exam.guruPengawas || 'Pengawas Ruang Terjadwal'
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-slate-400" />
                          {questions[exam.id]?.length || exam.totalQuestions} Soal PG
                        </span>
                      </div>
                      {expandedProctorExamIds[exam.id] && exam.roomProctors && exam.roomProctors.length > 0 && (
                        <div className="mt-2 p-2.5 bg-emerald-50/70 border border-emerald-200/80 rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 text-[11px]">
                          {exam.roomProctors.map((rp, rIdx) => (
                            <div
                              key={rIdx}
                              className="px-2 py-1 bg-white border border-emerald-100 rounded flex items-center justify-between gap-1.5"
                            >
                              <span className="font-bold text-slate-700 shrink-0">
                                {rp.room.replace('Ruang Kelas ', '')}
                              </span>
                              <span className="text-emerald-900 font-medium truncate" title={rp.proctorName}>
                                {rp.proctorName}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
                      {/* Token Display & Salin */}
                      <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-lg gap-2">
                        <div className="text-right">
                          <div className="text-[9px] text-slate-400 uppercase font-semibold">Token</div>
                          <span className="font-mono font-bold text-xs text-slate-900">{exam.token}</span>
                        </div>
                        <button
                          onClick={() => handleCopyToken(exam.token)}
                          className="p-1 hover:bg-slate-200 text-slate-600 rounded cursor-pointer transition-colors"
                          title="Salin Token"
                        >
                          {copiedToken === exam.token ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      {/* Live Proktor & Ruang Kelas Langsung */}
                      <button
                        onClick={() => {
                          setSelectedProctorExamId(exam.id);
                          setOpenSections(prev => ({ ...prev, manajemen_ujian: true }));
                          setActiveTab('konsol_proktor');
                        }}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                        title="Buka Ruang Pengawasan & Konsol Proktor Langsung untuk Ujian Ini"
                      >
                        <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
                        <span>Live Proktor</span>
                      </button>
                      {isExamLiveNow(exam, adminNowDate) ? (
                        <a
                          href={buildProctorTabUrl(exam.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors whitespace-nowrap"
                          title={`Buka Live Proktoring ${exam.subject} di Tab Baru (${examSessions.filter(s => s.examId === exam.id && s.status === 'in_progress').length} sedang ujian)`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Tab Baru</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="px-2.5 py-1.5 bg-slate-100 text-slate-400 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-not-allowed whitespace-nowrap"
                          title="Tab Baru hanya dapat dibuka saat ujian sedang berlangsung agar beban server tetap hemat"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>{getExamInactiveLabel(exam, adminNowDate)}</span>
                        </button>
                      )}

                      {/* Publikasikan cepat jika Draf sudah punya soal */}
                      {exam.status === 'draft' && (questions[exam.id]?.length || 0) > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            updateExam(exam.id, { status: 'published' });
                            showScheduleToast(`"${exam.title}" berhasil diubah dari Draf menjadi Publikasi (Terjadwal).`);
                          }}
                          className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors border border-amber-300"
                          title="Publikasikan jadwal ini agar siap dijadwalkan untuk siswa"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
                          Publikasikan
                        </button>
                      )}

                      {/* Edit Soal Khusus Paket Ini */}
                      <button
                        type="button"
                        onClick={() => handleGoToEditQuestions(exam)}
                        className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors border border-indigo-200"
                        title="Buka Bank Soal untuk mengedit butir soal & gambar ujian ini"
                      >
                        <FileText className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Edit Soal</span>
                      </button>

                      {/* Ganti / Ubah Jadwal */}
                      <button
                        onClick={() => handleOpenEditSchedule(exam)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors border border-slate-200"
                        title="Ubah jam, durasi, mapel, atau status jadwal ujian ini"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-indigo-600" />
                        Ganti Jadwal
                      </button>

                      {/* Mulai / Hentikan Ujian */}
                      <button
                        onClick={() => handleToggleStopStartExam(exam)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          exam.status === 'ongoing'
                            ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                        }`}
                        title={
                          exam.status === 'ongoing'
                            ? 'Klik untuk menghentikan ujian ini sekarang'
                            : 'Klik untuk memulai sesi ujian ini sekarang'
                        }
                      >
                        {exam.status === 'ongoing' ? (
                          <>
                            <Square className="w-3 h-3 fill-rose-600 text-rose-600" />
                            Hentikan Ujian
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                            Mulai Ujian
                          </>
                        )}
                      </button>

                      {/* Hapus Jadwal (In-App Modal) */}
                      <button
                        type="button"
                        onClick={() => handleDeleteExam(exam)}
                        className="px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg cursor-pointer transition-colors flex items-center gap-1 shadow-2xs"
                        title="Hapus Jadwal Ujian Ini"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}

                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <PaginationBar
                        currentPage={safeJadwalPage}
                        totalItems={filteredExams.length}
                        itemsPerPage={jadwalPerPage}
                        onPageChange={setJadwalPage}
                        itemLabel="jadwal ujian"
                      />
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* =========================================================================
            6. MENU UTAMA: TOKEN UJIAN (Rilis & Manajemen Token Cepat)
           ========================================================================= */}
        {activeTab === 'token_ujian' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 text-white rounded-2xl p-6 shadow-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">
                    <KeyRound className="w-4 h-4 text-amber-400" />
                    Pusat Generator Token Ujian CBT
                  </div>
                  <h3 className="text-2xl font-bold">Rilis Token Ujian Nasional / Sekolah</h3>
                  <p className="text-xs text-indigo-200 mt-1 max-w-xl">
                    Token diumumkan oleh pengawas ruang kepada peserta ujian di papan tulis sebelum ujian dimulai.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/20 text-center">
                  <div className="text-[11px] text-indigo-200 uppercase font-semibold mb-1">Token Aktif Saat Ini</div>
                  <div className="text-3xl font-mono font-black tracking-widest text-amber-300">
                    {ongoingExams[0]?.token || exams[0]?.token || 'BELUM ADA'}
                  </div>
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const t = ongoingExams[0]?.token || exams[0]?.token;
                        if (t) {
                          handleCopyToken(t);
                        } else {
                          showScheduleToast('Belum ada jadwal ujian. Silakan buat jadwal terlebih dahulu.');
                        }
                      }}
                      className="px-3.5 py-1.5 bg-white text-indigo-900 rounded-lg font-bold text-xs hover:bg-indigo-50 flex items-center gap-1.5 cursor-pointer transition-all shadow-2xs active:scale-[0.98]"
                    >
                      {copiedToken ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedToken ? 'Tersalin!' : 'Salin Token'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const targetExam = ongoingExams[0] || exams[0];
                        if (targetExam) {
                          const newToken = generateNewToken(targetExam.id);
                          showScheduleToast(`Token baru untuk ${targetExam.subject} berhasil dibuat: ${newToken}`);
                        } else {
                          showScheduleToast('Belum ada jadwal ujian. Buat jadwal di menu Jadwal Ujian terlebih dahulu.');
                        }
                      }}
                      className="px-3.5 py-1.5 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-2xs active:scale-[0.98]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Refresh Token</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* List of all exam tokens */}
            {(() => {
              const filteredTokenExams = exams.filter(e =>
                !tokenSearch.trim() ||
                e.subject.toLowerCase().includes(tokenSearch.toLowerCase()) ||
                e.title.toLowerCase().includes(tokenSearch.toLowerCase()) ||
                e.token.toLowerCase().includes(tokenSearch.toLowerCase())
              );
              const perPage = 8;
              const safePage = Math.min(tokenPage, Math.max(1, Math.ceil(filteredTokenExams.length / perPage)));
              const pagedTokenExams = filteredTokenExams.slice((safePage - 1) * perPage, safePage * perPage);

              return (
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <h4 className="font-bold text-slate-900 text-sm">Status Token Semua Paket Ujian ({filteredTokenExams.length})</h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-indigo-50/70 border border-indigo-200 rounded-lg p-1">
                        <input
                          type="text"
                          value={globalTokenInput}
                          onChange={e => setGlobalTokenInput(e.target.value.toUpperCase())}
                          maxLength={20}
                          placeholder="SMPN1PANDAN"
                          className="px-2.5 py-1 text-xs font-mono font-bold uppercase bg-white border border-indigo-200 rounded w-36 focus:outline-indigo-600"
                        />
                        <button
                          type="button"
                          disabled={isApplyingGlobalToken || !globalTokenInput.trim()}
                          onClick={async () => {
                            setIsApplyingGlobalToken(true);
                            try {
                              const tokenTarget = globalTokenInput.trim().toUpperCase();
                              const res = await setAllExamTokens(tokenTarget);
                              showScheduleToast(
                                res.updatedCount > 0
                                  ? `Berhasil mengubah token ${res.updatedCount} paket ujian menjadi ${tokenTarget}.`
                                  : `Seluruh paket ujian sudah menggunakan token ${tokenTarget}.`
                              );
                            } finally {
                              setIsApplyingGlobalToken(false);
                            }
                          }}
                          className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold rounded cursor-pointer transition-colors whitespace-nowrap"
                        >
                          {isApplyingGlobalToken ? 'Menyimpan...' : 'Terapkan ke Semua'}
                        </button>
                      </div>
                      <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Cari mapel atau token..."
                        value={tokenSearch}
                        onChange={e => {
                          setTokenSearch(e.target.value);
                          setTokenPage(1);
                        }}
                        className="pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg w-56 focus:outline-indigo-500"
                      />
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-100 px-5">
                    {exams.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                        <p>Belum ada paket/jadwal ujian aktif untuk dirilis tokennya.</p>
                        <button
                          type="button"
                          onClick={handleOpenAddSchedule}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Buat Jadwal Ujian Baru
                        </button>
                      </div>
                    ) : pagedTokenExams.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400">
                        Tidak ada paket ujian yang cocok dengan pencarian.
                      </div>
                    ) : (
                      pagedTokenExams.map(exam => (
                        <div key={exam.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 text-sm">{exam.subject}</div>
                            <div className="text-xs text-slate-500 truncate">
                              {exam.title} • {formatTargetClassesSummary(exam)}
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <span className="font-mono font-bold text-sm bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg text-slate-800">
                              {exam.token}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyToken(exam.token)}
                              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors border border-slate-200"
                              title="Salin Token Ujian Ini"
                            >
                              {copiedToken === exam.token ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                toggleTokenActive(exam.id);
                                showScheduleToast(`Token ${exam.subject} diubah menjadi ${!exam.isTokenActive ? 'Aktif' : 'Nonaktif'}.`);
                              }}
                              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all shadow-2xs active:scale-[0.98] whitespace-nowrap shrink-0 ${
                                exam.isTokenActive
                                  ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border border-emerald-300'
                                  : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border border-slate-300'
                              }`}
                              title="Klik untuk mengaktifkan atau menonaktifkan token ini"
                            >
                              {exam.isTokenActive ? '✓ Token Aktif' : '✕ Nonaktif'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const newToken = generateNewToken(exam.id);
                                showScheduleToast(`Token baru untuk ${exam.subject} berhasil digenerate: ${newToken}`);
                              }}
                              className="px-2.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg flex items-center gap-1 cursor-pointer transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
                              title="Generate Token Baru"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Acak Baru</span>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {filteredTokenExams.length > 0 && (
                    <PaginationBar
                      currentPage={safePage}
                      totalItems={filteredTokenExams.length}
                      itemsPerPage={perPage}
                      onPageChange={setTokenPage}
                      itemLabel="paket ujian"
                    />
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            7. DATA MASTER: PENGGUNA (Semua Akun CBT)
           ========================================================================= */}
        {activeTab === 'pengguna' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Manajemen Pengguna Sistem CBT</h3>
                <p className="text-xs text-slate-500">Kelola akun Admin, Guru Pengawas, dan Siswa Peserta</p>
              </div>
              <button
                onClick={() => {
                  setAddUserDefaultRole('guru');
                  setIsAddUserOpen(true);
                }}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto shadow-xs"
              >
                <Plus className="w-4 h-4" /> Tambah Akun Pengguna
              </button>
            </div>

            {(() => {
              const filteredUsers = users.filter(u => {
                const matchSearch =
                  u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
                  u.username.toLowerCase().includes(searchUser.toLowerCase());
                const matchRole = userRoleFilter === 'ALL' || u.role === userRoleFilter;
                return matchSearch && matchRole;
              });
              const perPage = 15;
              const safePage = Math.min(penggunaPage, Math.max(1, Math.ceil(filteredUsers.length / perPage)));
              const pagedUsers = filteredUsers.slice((safePage - 1) * perPage, safePage * perPage);

              return (
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari nama, username..."
                          value={searchUser}
                          onChange={e => {
                            setSearchUser(e.target.value);
                            setPenggunaPage(1);
                          }}
                          className="pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-lg w-64 focus:outline-indigo-500"
                        />
                      </div>
                      <select
                        value={userRoleFilter}
                        onChange={e => {
                          setUserRoleFilter(e.target.value);
                          setPenggunaPage(1);
                        }}
                        className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="ALL">Semua Peran ({users.length})</option>
                        <option value="admin">Administrator ({admins.length})</option>
                        <option value="guru">Guru / Pengawas ({teachers.length})</option>
                        <option value="siswa">Siswa Peserta ({students.length})</option>
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[680px]">
                      <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Nama Lengkap</th>
                          <th className="py-3 px-4">Username Login</th>
                          <th className="py-3 px-4">Password</th>
                          <th className="py-3 px-4">Peran (Role)</th>
                          <th className="py-3 px-4">Info Tambahan</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedUsers.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-10 text-center text-slate-400">
                              Tidak ada pengguna yang sesuai dengan pencarian.
                            </td>
                          </tr>
                        ) : (
                          pagedUsers.map(u => (
                            <tr key={u.id} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-bold text-slate-900">{u.name}</td>
                              <td className="py-3 px-4 font-mono font-semibold text-indigo-600">{u.username}</td>
                              <td className="py-3 px-4 font-mono text-slate-500">{u.password || `${u.role}123`}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                    u.role === 'admin'
                                      ? 'bg-purple-100 text-purple-800'
                                      : u.role === 'guru'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-emerald-100 text-emerald-800'
                                  }`}
                                >
                                  {u.role}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-600">
                                {u.role === 'guru' && `NIP: ${u.nip || '-'} • Mapel: ${u.mapel || '-'}`}
                                {u.role === 'siswa' && `NISN: ${u.nisn || '-'} • Kelas: ${u.kelas || '-'}`}
                                {u.role === 'admin' && 'Proktor Utama CBT'}
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                    u.statusLogin === 'online' || u.statusLogin === 'ujian'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : u.statusLogin === 'terkunci'
                                      ? 'bg-rose-100 text-rose-800'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {u.statusLogin || 'offline'}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUserToResetPassword(u);
                                    setNewPasswordInput(
                                      u.role === 'admin'
                                        ? 'admin123'
                                        : u.role === 'guru'
                                        ? 'guru123'
                                        : 'siswa123'
                                    );
                                  }}
                                  className="px-2 py-1 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-md font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                                >
                                  <KeyRound className="w-3 h-3" /> Reset Sandi
                                </button>
                                {u.role !== 'admin' && (
                                  <button
                                    onClick={() => deleteUser(u.id)}
                                    className="text-rose-600 hover:text-rose-800 font-semibold text-xs ml-1 cursor-pointer"
                                  >
                                    Hapus
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <PaginationBar
                    currentPage={safePage}
                    totalItems={filteredUsers.length}
                    itemsPerPage={perPage}
                    onPageChange={setPenggunaPage}
                    itemLabel="pengguna"
                  />
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            8. DATA MASTER: GURU
           ========================================================================= */}
        {activeTab === 'guru' && (() => {
          const filteredTeachers = teachers.filter(t =>
            !guruSearch.trim() ||
            t.name.toLowerCase().includes(guruSearch.toLowerCase()) ||
            (t.mapel || '').toLowerCase().includes(guruSearch.toLowerCase()) ||
            t.username.toLowerCase().includes(guruSearch.toLowerCase())
          );
          const perPage = 9;
          const safePage = Math.min(guruPage, Math.max(1, Math.ceil(filteredTeachers.length / perPage)));
          const pagedTeachers = filteredTeachers.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Data Pendidik &amp; Guru Pengawas</h3>
                  <p className="text-xs text-slate-500">Daftar guru pembuat bank soal dan proktor ruang ({teachers.length} guru)</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari nama guru atau mapel..."
                      value={guruSearch}
                      onChange={e => {
                        setGuruSearch(e.target.value);
                        setGuruPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-56 focus:outline-indigo-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = syncOfficialSkMasterData();
                      setGuruPage(1);
                      setGuruSyncNotice(
                        `Berhasil menyinkronkan ${res.teachersCount} guru SK, ${res.classesCount} wali kelas, dan ${res.subjectsCount} mapel resmi.`
                      );
                      setTimeout(() => setGuruSyncNotice(null), 5000);
                    }}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                    title="Muat ulang daftar 51 guru, NIP, & wali kelas sesuai SK Pembagian Tugas TP 2026/2027"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Perbarui Data Guru SK
                  </button>
                  <button
                    onClick={() => {
                      setAddUserDefaultRole('guru');
                      setIsAddUserOpen(true);
                    }}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Tambah Guru Baru
                  </button>
                </div>
              </div>

              {guruSyncNotice && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{guruSyncNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pagedTeachers.map(teacher => (
                  <div key={teacher.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                        {teacher.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-900 text-sm truncate">{teacher.name}</h4>
                        <p className="text-[11px] text-slate-500 font-mono">NIP: {teacher.nip || 'Belum diisi'}</p>
                      </div>
                    </div>
                    <div className="text-xs space-y-1 text-slate-600 pt-2 border-t border-slate-100">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Mapel:</span>
                        <span className="font-semibold text-slate-800 text-right truncate">{teacher.mapel || 'Semua Mapel'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Username:</span>
                        <span className="font-mono text-indigo-600">{teacher.username}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Email:</span>
                        <span className="text-slate-700 truncate">{teacher.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <PaginationBar
                  currentPage={safePage}
                  totalItems={filteredTeachers.length}
                  itemsPerPage={perPage}
                  onPageChange={setGuruPage}
                  itemLabel="guru"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            9. DATA MASTER: SISWA
           ========================================================================= */}
        {activeTab === 'siswa' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Data Induk Peserta Ujian (Siswa)</h3>
                <p className="text-xs text-slate-500">Kelola biodata, ruang lab, dan cetak kartu ujian</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleExportStudentsCSV}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 transition-all whitespace-nowrap shrink-0"
                  title="Unduh file CSV berisi seluruh data siswa, NISN, dan Password unik masing-masing siswa"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Akun (CSV)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsBatchResetModalOpen(true)}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Reset Password Massal</span>
                </button>
                <button
                  onClick={() => setIsAddStudentOpen(true)}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" /> Tambah Siswa
                </button>
              </div>
            </div>

            {(() => {
              const filteredStudentsList = students.filter(s => {
                const matchSearch =
                  s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
                  (s.nisn && s.nisn.includes(searchStudent));
                const matchClass = selectedClassFilter === 'ALL' || s.kelas === selectedClassFilter;
                return matchSearch && matchClass;
              });
              const perPage = 15;
              const safePage = Math.min(siswaPage, Math.max(1, Math.ceil(filteredStudentsList.length / perPage)));
              const pagedStudents = filteredStudentsList.slice((safePage - 1) * perPage, safePage * perPage);

              return (
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari nama atau NISN..."
                          value={searchStudent}
                          onChange={e => {
                            setSearchStudent(e.target.value);
                            setSiswaPage(1);
                          }}
                          className="pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-lg w-64 focus:outline-indigo-500"
                        />
                      </div>
                      <select
                        value={selectedClassFilter}
                        onChange={e => {
                          setSelectedClassFilter(e.target.value);
                          setSiswaPage(1);
                        }}
                        className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="ALL">Semua Kelas ({students.length} Siswa)</option>
                        {classes.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[750px]">
                      <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">No. Peserta</th>
                          <th className="py-3 px-4">Nama Lengkap</th>
                          <th className="py-3 px-4">NISN</th>
                          <th className="py-3 px-4">Password CBT</th>
                          <th className="py-3 px-4">Kelas</th>
                          <th className="py-3 px-4">Agama</th>
                          <th className="py-3 px-4">Lab &amp; Sesi</th>
                          <th className="py-3 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedStudents.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="py-10 text-center text-slate-400">
                              Tidak ada siswa yang sesuai dengan filter atau pencarian.
                            </td>
                          </tr>
                        ) : (
                          pagedStudents.map(s => (
                            <tr key={s.id} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono font-bold text-slate-800">{s.nomorPeserta}</td>
                              <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                              <td className="py-3 px-4 font-mono text-slate-600 font-semibold">{s.nisn}</td>
                              <td className="py-3 px-4">
                                <div className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-md border border-slate-200 transition-colors">
                                  <span className="font-mono font-bold text-slate-800 text-[11px] tracking-wider select-all">
                                    {s.password || 'siswa123'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyToken(s.password || 'siswa123')}
                                    title="Salin Password"
                                    className="text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </div>
                              </td>
                              <td className="py-3 px-4 font-semibold text-slate-800">{s.kelas}</td>
                              <td className="py-3 px-4">
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                  {s.agama || 'Islam'}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-600">{s.ruangUjian || `Ruang Kelas ${s.kelas}`} • {s.sesiUjian}</td>
                              <td className="py-3 px-4 text-right flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUserToResetPassword(s);
                                    setNewPasswordInput('siswa123');
                                  }}
                                  title="Reset Password Siswa"
                                  className="px-2.5 py-1 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-md font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                                >
                                  <KeyRound className="w-3 h-3" /> Reset
                                </button>
                                <button
                                  onClick={() => setCardModalStudent(s)}
                                  className="px-2.5 py-1 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                                >
                                  <Printer className="w-3 h-3" /> Kartu
                                </button>
                                <button
                                  onClick={() => deleteUser(s.id)}
                                  className="text-rose-600 hover:text-rose-800 font-semibold text-xs ml-1 cursor-pointer"
                                >
                                  Hapus
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <PaginationBar
                    currentPage={safePage}
                    totalItems={filteredStudentsList.length}
                    itemsPerPage={perPage}
                    onPageChange={setSiswaPage}
                    itemLabel="siswa"
                  />
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            10. DATA MASTER: KELAS
           ========================================================================= */}
        {activeTab === 'kelas' && (() => {
          const filteredMasterClasses = classes.filter(c => {
            if (kelasTingkatFilter === 'ALL') return true;
            return c.name.startsWith(`${kelasTingkatFilter}-`) || (c.tingkat || '').includes(kelasTingkatFilter);
          });
          const perPage = 10;
          const safePage = Math.min(kelasPage, Math.max(1, Math.ceil(filteredMasterClasses.length / perPage)));
          const pagedClasses = filteredMasterClasses.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Master Rombel Kelas</h3>
                  <p className="text-xs text-slate-500">Pengaturan rombongan belajar dan wali kelas</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={kelasTingkatFilter}
                    onChange={e => {
                      setKelasTingkatFilter(e.target.value as 'ALL' | 'VII' | 'VIII' | 'IX');
                      setKelasPage(1);
                    }}
                    className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
                  >
                    <option value="ALL">Semua Tingkat ({classes.length})</option>
                    <option value="VII">Kelas VII</option>
                    <option value="VIII">Kelas VIII</option>
                    <option value="IX">Kelas IX</option>
                  </select>
                  <button
                    onClick={() => setIsAddClassOpen(true)}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Tambah Rombel
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[620px]">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Nama Kelas</th>
                        <th className="py-3 px-4">Tingkat</th>
                        <th className="py-3 px-4">Jurusan</th>
                        <th className="py-3 px-4">Wali Kelas</th>
                        <th className="py-3 px-4">Ruang Ujian</th>
                        <th className="py-3 px-4">Kapasitas</th>
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {pagedClasses.map(c => (
                        <tr key={c.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-slate-900">{c.name}</td>
                          <td className="py-3 px-4 text-slate-600">{c.tingkat}</td>
                          <td className="py-3 px-4 text-slate-600">{c.jurusan}</td>
                          <td className="py-3 px-4 font-medium text-slate-800">{c.waliKelas || '-'}</td>
                          <td className="py-3 px-4 font-mono text-indigo-600">{c.ruangLab || `Ruang Kelas ${c.name}`}</td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-700">{c.totalStudents || 36}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => deleteClass(c.id)}
                              className="text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationBar
                  currentPage={safePage}
                  totalItems={filteredMasterClasses.length}
                  itemsPerPage={perPage}
                  onPageChange={setKelasPage}
                  itemLabel="kelas"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            11. DATA MASTER: MATA PELAJARAN
           ========================================================================= */}
        {activeTab === 'mata_pelajaran' && (() => {
          const filteredSubjects = subjects.filter(s =>
            !searchSubject.trim() ||
            s.name.toLowerCase().includes(searchSubject.toLowerCase()) ||
            s.code.toLowerCase().includes(searchSubject.toLowerCase()) ||
            s.guruPengampu.toLowerCase().includes(searchSubject.toLowerCase())
          );
          const perPage = 10;
          const safePage = Math.min(mapelPage, Math.max(1, Math.ceil(filteredSubjects.length / perPage)));
          const pagedSubjects = filteredSubjects.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Master Mata Pelajaran</h3>
                  <p className="text-xs text-slate-500">Struktur mata pelajaran, bobot KKM, dan guru pengampu</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari mapel atau kode..."
                      value={searchSubject}
                      onChange={e => {
                        setSearchSubject(e.target.value);
                        setMapelPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-52 focus:outline-indigo-500"
                    />
                  </div>
                  <button
                    onClick={() => setIsAddSubjectOpen(true)}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Tambah Mapel
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[650px]">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Kode Mapel</th>
                        <th className="py-3 px-4">Nama Mata Pelajaran</th>
                        <th className="py-3 px-4">Kelompok</th>
                        <th className="py-3 px-4">Tingkat</th>
                        <th className="py-3 px-4">KKM</th>
                        <th className="py-3 px-4">Guru Pengampu</th>
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {pagedSubjects.map(s => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-bold text-indigo-600">{s.code}</td>
                          <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium text-[11px]">
                              {s.kelompok}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-600">{s.tingkat}</td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-800">{s.kkm}</td>
                          <td className="py-3 px-4 text-slate-700">{s.guruPengampu}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => deleteSubject(s.id)}
                              className="text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationBar
                  currentPage={safePage}
                  totalItems={filteredSubjects.length}
                  itemsPerPage={perPage}
                  onPageChange={setMapelPage}
                  itemLabel="mata pelajaran"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            12. DATA MASTER: JENIS UJIAN (PTS, PAS, US)
           ========================================================================= */}
        {activeTab === 'jenis_ujian' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Kategori & Jenis Ujian (PTS, PAS, US)</h3>
              <p className="text-xs text-slate-500">Konfigurasi jenis asesmen sumatif dan formatif sekolah</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {examTypes.map(t => (
                <div key={t.id} className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-black text-xl px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg">
                      {t.code}
                    </span>
                    <button
                      onClick={() => toggleExamTypeActive(t.id)}
                      className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${
                        t.isActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {t.isActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{t.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.description}</p>
                  </div>

                  <div className="text-xs font-medium text-slate-600 pt-3 border-t border-slate-100">
                    <span className="text-slate-400">Periode:</span> {t.semester}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            13. MANAJEMEN UJIAN: BANK SOAL
           ========================================================================= */}
        {activeTab === 'bank_soal' && (() => {
          const focusedExam = bankSoalFocusedExamId ? exams.find(e => e.id === bankSoalFocusedExamId) : null;
          const filteredBankExams = exams.filter(e => {
            if (focusedExam && e.id !== focusedExam.id) return false;
            return (
              !bankSoalSearch.trim() ||
              e.title.toLowerCase().includes(bankSoalSearch.toLowerCase()) ||
              e.subject.toLowerCase().includes(bankSoalSearch.toLowerCase()) ||
              e.teacherName.toLowerCase().includes(bankSoalSearch.toLowerCase())
            );
          });
          const bankPerPage = 4;
          const safeBankPage = Math.min(bankSoalPage, Math.max(1, Math.ceil(filteredBankExams.length / bankPerPage)));
          const pagedBankExams = filteredBankExams.slice((safeBankPage - 1) * bankPerPage, safeBankPage * bankPerPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Manajemen Bank Soal &amp; Butir Ujian</h3>
                  <p className="text-xs text-slate-500">
                    Buat soal baru, edit butir soal &amp; gambar, atau hapus soal per mata pelajaran
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {focusedExam && (
                    <button
                      type="button"
                      onClick={() => setBankSoalFocusedExamId(null)}
                      className="px-3 py-2 text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg cursor-pointer transition-colors"
                    >
                      Tampilkan Semua Paket ({exams.length})
                    </button>
                  )}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari paket soal atau mapel..."
                      value={bankSoalSearch}
                      onChange={e => {
                        setBankSoalFocusedExamId(null);
                        setBankSoalSearch(e.target.value);
                        setBankSoalPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-60 focus:outline-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {exams.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
                  Belum ada paket ujian terdaftar. Silakan buat paket ujian terlebih dahulu di menu <strong>Jadwal Ujian</strong>.
                </div>
              ) : filteredBankExams.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-400 text-xs">
                  Tidak ada paket bank soal yang cocok dengan pencarian.
                </div>
              ) : (
                <>
                  <div className={`grid grid-cols-1 ${focusedExam ? '' : 'md:grid-cols-2'} gap-6`}>
                    {pagedBankExams.map(exam => {
                      const qList = questions[exam.id] || [];
                      const qFilter = (bankSoalQFilterMap[exam.id] || '').trim().toLowerCase();
                      const filteredQWithIndex = qList
                        .map((q, originalIdx) => ({ q, originalIdx }))
                        .filter(({ q, originalIdx }) => {
                          if (!qFilter) return true;
                          if (String(originalIdx + 1) === qFilter || String(q.number) === qFilter) return true;
                          return q.questionText.toLowerCase().includes(qFilter);
                        });
                      const qPerPage = focusedExam ? 10 : 5;
                      const currentQPage = Math.min(
                        bankSoalQPageMap[exam.id] || 1,
                        Math.max(1, Math.ceil(filteredQWithIndex.length / qPerPage))
                      );
                      const pagedQList = filteredQWithIndex.slice((currentQPage - 1) * qPerPage, currentQPage * qPerPage);

                      return (
                        <div key={exam.id} className="bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col justify-between overflow-hidden">
                          <div className="p-5 space-y-4">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="font-bold text-slate-900 text-base truncate">{exam.title}</h4>
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 shrink-0">
                                    {formatTargetClassesSummary(exam)}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Mapel: <strong className="text-slate-700">{exam.subject}</strong> · Guru: {exam.teacherName}
                                </p>
                              </div>
                              <span className="font-mono tabular-nums font-bold text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg shrink-0">
                                {qList.length} Soal
                              </span>
                            </div>

                            {/* Tombol Tambah Soal & Cari Nomor Soal */}
                            <div className="flex flex-col sm:flex-row gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenAddQuestion(exam.id)}
                                className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                              >
                                <Plus className="w-4 h-4" /> Tambah Butir Soal Baru
                              </button>
                              {qList.length > 0 && (
                                <div className="relative sm:w-52">
                                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                                  <input
                                    type="text"
                                    value={bankSoalQFilterMap[exam.id] || ''}
                                    onChange={e => {
                                      setBankSoalQFilterMap(prev => ({ ...prev, [exam.id]: e.target.value }));
                                      setBankSoalQPageMap(prev => ({ ...prev, [exam.id]: 1 }));
                                    }}
                                    placeholder="Loncat No. (mis. 25) / cari..."
                                    className="w-full pl-8 pr-2.5 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-indigo-500"
                                  />
                                </div>
                              )}
                            </div>

                            {/* Daftar Butir Soal */}
                            <div className="space-y-2">
                              {qList.length === 0 ? (
                                <div className="p-4 bg-slate-50 rounded-lg text-center text-xs text-slate-500">
                                  Belum ada butir soal pada paket ini. Klik tombol <strong>+ Tambah Butir Soal Baru</strong> di atas untuk memasukkan soal pertama.
                                </div>
                              ) : filteredQWithIndex.length === 0 ? (
                                <div className="p-4 bg-slate-50 rounded-lg text-center text-xs text-slate-500">
                                  Tidak ada soal yang cocok dengan nomor atau kata kunci "{bankSoalQFilterMap[exam.id]}".
                                </div>
                              ) : (
                                pagedQList.map(({ q, originalIdx }) => (
                                    <div key={q.id} className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg text-xs space-y-1.5 hover:border-indigo-200 transition-colors">
                                      <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                          <span className="font-bold text-slate-800 font-mono">No. {originalIdx + 1}</span>
                                          <span className="text-[10px] px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded font-semibold">
                                            {q.points} Poin
                                          </span>
                                          {q.type && q.type !== 'pg' && (
                                            <span className="text-[10px] px-1.5 py-0.2 bg-purple-100 text-purple-700 rounded font-semibold uppercase">
                                              {q.type}
                                            </span>
                                          )}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                          <button
                                            type="button"
                                            onClick={() => handleOpenEditQuestion(exam.id, q)}
                                            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-md text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                                            title="Edit Butir Soal & Gambar"
                                          >
                                            <Edit2 className="w-3 h-3" />
                                            <span>Edit Soal</span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteQuestion(exam.id, q.id)}
                                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-white rounded transition-colors cursor-pointer"
                                            title="Hapus Butir Soal"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      </div>
                                      <div className="text-slate-800 font-serif line-clamp-2 leading-relaxed">
                                        {q.questionText}
                                      </div>
                                      {q.imageUrl && (
                                        <div className="rounded-md border border-slate-200 bg-white p-1.5 flex justify-center">
                                          <img
                                            src={q.imageUrl}
                                            alt={`Gambar soal #${q.number}`}
                                            className="max-h-24 w-auto max-w-full object-contain rounded"
                                          />
                                        </div>
                                      )}
                                      <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1 pt-1 border-t border-slate-200/60">
                                        <Check className="w-3 h-3 text-emerald-600" /> Kunci Jawaban: {q.correctAnswer}
                                      </div>
                                    </div>
                                  ))
                              )}
                            </div>
                          </div>

                          {filteredQWithIndex.length > qPerPage && (
                            <PaginationBar
                              compact
                              currentPage={currentQPage}
                              totalItems={filteredQWithIndex.length}
                              itemsPerPage={qPerPage}
                              onPageChange={(page) =>
                                setBankSoalQPageMap(prev => ({ ...prev, [exam.id]: page }))
                              }
                              itemLabel="soal"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                    <PaginationBar
                      currentPage={safeBankPage}
                      totalItems={filteredBankExams.length}
                      itemsPerPage={bankPerPage}
                      onPageChange={setBankSoalPage}
                      itemLabel="paket soal"
                    />
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {/* =========================================================================
            14. MANAJEMEN UJIAN: UJIAN (Paket Ujian)
           ========================================================================= */}
        {activeTab === 'ujian' && (() => {
          const filteredPaketExams = exams.filter(exam => {
            const matchSearch =
              !paketUjianSearch.trim() ||
              exam.title.toLowerCase().includes(paketUjianSearch.toLowerCase()) ||
              exam.subject.toLowerCase().includes(paketUjianSearch.toLowerCase());
            const matchStatus = paketUjianStatusFilter === 'ALL' || exam.status === paketUjianStatusFilter;
            return matchSearch && matchStatus;
          });
          const perPage = 6;
          const safePage = Math.min(paketUjianPage, Math.max(1, Math.ceil(filteredPaketExams.length / perPage)));
          const pagedPaketExams = filteredPaketExams.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Daftar Paket Ujian CBT</h3>
                  <p className="text-xs text-slate-500">Konfigurasi durasi, acak soal, acak opsi, dan status publikasi ({exams.length} paket)</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari paket atau mapel..."
                      value={paketUjianSearch}
                      onChange={e => {
                        setPaketUjianSearch(e.target.value);
                        setPaketUjianPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-52 focus:outline-indigo-500"
                    />
                  </div>
                  <select
                    value={paketUjianStatusFilter}
                    onChange={e => {
                      setPaketUjianStatusFilter(e.target.value as 'ALL' | 'ongoing' | 'published' | 'draft' | 'completed');
                      setPaketUjianPage(1);
                    }}
                    className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium"
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="ongoing">Sedang Berlangsung</option>
                    <option value="published">Publikasi / Terjadwal</option>
                    <option value="draft">Draf</option>
                    <option value="completed">Selesai</option>
                  </select>
                  {(() => {
                    const readyDraftCount = exams.filter(
                      e => e.status === 'draft' && (questions[e.id]?.length || 0) > 0
                    ).length;
                    if (readyDraftCount === 0) return null;
                    return (
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await publishDraftExamsWithQuestions();
                          showScheduleToast(
                            res.publishedCount > 0
                              ? `${res.publishedCount} paket draf bersoal berhasil dipublikasikan.`
                              : 'Semua paket yang sudah memiliki soal sudah berstatus Publikasi.'
                          );
                        }}
                        className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-600" /> Publikasikan Draf Bersoal ({readyDraftCount})
                      </button>
                    );
                  })()}
                  <button
                    onClick={handleOpenAddSchedule}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Buat Paket Ujian Baru
                  </button>
                </div>
              </div>

              <div className="space-y-3.5">
                {exams.length === 0 ? (
                  <div className="p-10 text-center bg-white border border-slate-200 rounded-xl space-y-3">
                    <Layers className="w-9 h-9 text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-900">Belum Ada Paket Ujian CBT</h4>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Paket ujian akan tampil di sini setelah Anda membuat jadwal ujian baru.
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenAddSchedule}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> Buat Paket Ujian Baru
                    </button>
                  </div>
                ) : filteredPaketExams.length === 0 ? (
                  <div className="p-8 text-center bg-white border border-slate-200 rounded-xl text-xs text-slate-400">
                    Tidak ada paket ujian yang cocok dengan filter.
                  </div>
                ) : (
                  <>
                    {pagedPaketExams.map(exam => (
                      <div key={exam.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-slate-900 text-base">{exam.title}</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                exam.status === 'ongoing'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : exam.status === 'completed'
                                  ? 'bg-slate-200 text-slate-700'
                                  : exam.status === 'draft'
                                  ? 'bg-slate-100 text-slate-600 border border-slate-300'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {exam.status === 'ongoing'
                                ? 'Sedang Berlangsung'
                                : exam.status === 'completed'
                                ? 'Dihentikan / Selesai'
                                : exam.status === 'draft'
                                ? 'Draf (Disembunyikan)'
                                : 'Terjadwal'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">
                            {exam.subject} • {formatTargetClassesSummary(exam)}
                            {exam.dayLabel ? ` • ${exam.dayLabel}` : ''}
                            {exam.examDate ? ` • Tanggal: ${formatExamDateId(exam.examDate)}` : ''} • Durasi: {exam.durationMinutes} Menit (Jam {exam.startTime} - {exam.endTime}) • Target: {exam.totalQuestions} Soal • KKM: {exam.kkm}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                            <span>Acak Soal: {exam.randomizeQuestions ? 'Ya' : 'Tidak'}</span>
                            <span>•</span>
                            <span>Acak Opsi: {exam.randomizeOptions ? 'Ya' : 'Tidak'}</span>
                            <span>•</span>
                            <span>Maks Pelanggaran: {exam.maxViolationsAllowed}x</span>
                            {exam.requiredAgama && (
                              <>
                                <span>•</span>
                                <span className="text-amber-700 font-semibold">Khusus Agama: {exam.requiredAgama}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            onClick={() => {
                              setSelectedProctorExamId(exam.id);
                              setOpenSections(prev => ({ ...prev, manajemen_ujian: true }));
                              setActiveTab('konsol_proktor');
                            }}
                            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap"
                            title="Buka Ruang Pengawasan & Konsol Proktor Langsung untuk Ujian Ini"
                          >
                            <Radio className="w-3.5 h-3.5 text-white" />
                            <span>Live Proktor</span>
                          </button>
                          {isExamLiveNow(exam, adminNowDate) ? (
                            <a
                              href={buildProctorTabUrl(exam.id)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors whitespace-nowrap"
                              title={`Buka Live Proktoring ${exam.subject} di Tab Baru (${examSessions.filter(s => s.examId === exam.id && s.status === 'in_progress').length} sedang ujian)`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Tab Baru</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="px-2.5 py-1.5 bg-slate-100 text-slate-400 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-not-allowed whitespace-nowrap"
                              title="Tab Baru hanya dapat dibuka saat ujian sedang berlangsung agar beban server tetap hemat"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              <span>{getExamInactiveLabel(exam, adminNowDate)}</span>
                            </button>
                          )}
                          {exam.status === 'draft' && (questions[exam.id]?.length || 0) > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                updateExam(exam.id, { status: 'published' });
                                showScheduleToast(`"${exam.title}" berhasil dipublikasikan.`);
                              }}
                              className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
                              Publikasikan
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleGoToEditQuestions(exam)}
                            className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                            title="Buka Bank Soal untuk mengedit butir soal & gambar ujian ini"
                          >
                            <FileText className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Edit Soal</span>
                          </button>
                          <button
                            onClick={() => handleOpenEditSchedule(exam)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                            title="Ubah jam, durasi, atau pengaturan paket ini"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-indigo-600" />
                            Ganti Jadwal
                          </button>
                          <button
                            onClick={() => handleToggleStopStartExam(exam)}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                              exam.status === 'ongoing'
                                ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700'
                            }`}
                          >
                            {exam.status === 'ongoing' ? (
                              <>
                                <Square className="w-3 h-3 fill-rose-600 text-rose-600" />
                                Hentikan
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 fill-white text-white" />
                                Mulai Ujian
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExam(exam)}
                            className="px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg cursor-pointer transition-colors flex items-center gap-1 shadow-2xs whitespace-nowrap"
                            title="Hapus Paket Ujian"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <PaginationBar
                        currentPage={safePage}
                        totalItems={filteredPaketExams.length}
                        itemsPerPage={perPage}
                        onPageChange={setPaketUjianPage}
                        itemLabel="paket ujian"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            15. MANAJEMEN UJIAN: TOKEN UJIAN
           ========================================================================= */}
        {activeTab === 'manajemen_token' && (() => {
          const filteredMgmtTokenExams = exams.filter(e =>
            !manajemenTokenSearch.trim() ||
            e.title.toLowerCase().includes(manajemenTokenSearch.toLowerCase()) ||
            e.subject.toLowerCase().includes(manajemenTokenSearch.toLowerCase()) ||
            e.token.toLowerCase().includes(manajemenTokenSearch.toLowerCase())
          );
          const perPage = 8;
          const safePage = Math.min(manajemenTokenPage, Math.max(1, Math.ceil(filteredMgmtTokenExams.length / perPage)));
          const pagedMgmtTokens = filteredMgmtTokenExams.slice((safePage - 1) * perPage, safePage * perPage);

          return (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Pusat Manajemen Token Ujian
                  </h3>
                  <p className="text-xs text-slate-500">
                    Rilis, perbarui, dan kontrol token akses bagi peserta ujian CBT.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari mapel atau token..."
                      value={manajemenTokenSearch}
                      onChange={e => {
                        setManajemenTokenSearch(e.target.value);
                        setManajemenTokenPage(1);
                      }}
                      className="pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white w-52 focus:outline-indigo-500"
                    />
                  </div>
                  <button
                    onClick={handleOpenAddSchedule}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Buat Jadwal Ujian Baru
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                <div className="divide-y divide-slate-100 px-6">
                  {exams.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                      <p>Belum ada paket/jadwal ujian untuk dikelola tokennya.</p>
                      <button
                        type="button"
                        onClick={handleOpenAddSchedule}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Buat Jadwal Ujian Baru
                      </button>
                    </div>
                  ) : filteredMgmtTokenExams.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-400">
                      Tidak ada token paket ujian yang cocok dengan pencarian.
                    </div>
                  ) : (
                    pagedMgmtTokens.map(exam => (
                      <div key={exam.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{exam.title}</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                exam.status === 'ongoing'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : exam.status === 'completed'
                                  ? 'bg-slate-200 text-slate-700'
                                  : exam.status === 'draft'
                                  ? 'bg-slate-100 text-slate-600 border border-slate-300'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {exam.status === 'ongoing'
                                ? 'Sedang Berlangsung'
                                : exam.status === 'completed'
                                ? 'Selesai'
                                : exam.status === 'draft'
                                ? 'Draf'
                                : 'Terjadwal'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2.5">
                            <span className="font-medium text-slate-700">{exam.subject} ({formatTargetClassesSummary(exam)})</span>
                            {exam.dayLabel && (
                              <>
                                <span>•</span>
                                <span className="font-semibold text-indigo-700">{exam.dayLabel}</span>
                              </>
                            )}
                            {exam.examDate && (
                              <>
                                <span>•</span>
                                <span className="font-semibold text-emerald-700">
                                  <Calendar className="w-3 h-3 inline mr-1" />
                                  {formatExamDateId(exam.examDate)}
                                </span>
                              </>
                            )}
                            <span>•</span>
                            <span className="font-semibold text-indigo-600">
                              <Clock className="w-3 h-3 inline mr-1" />
                              {exam.startTime} - {exam.endTime} ({exam.durationMinutes}m)
                            </span>
                            {exam.requiredAgama && (
                              <>
                                <span>•</span>
                                <span className="text-amber-700">Khusus: {exam.requiredAgama}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="font-mono font-bold text-xs bg-slate-100 border border-slate-200 px-2.5 py-1 rounded text-slate-800">
                            Token: {exam.token}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyToken(exam.token)}
                            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors border border-slate-200 active:scale-95"
                            title="Salin Token Ujian Ini"
                          >
                            {copiedToken === exam.token ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const newToken = generateNewToken(exam.id);
                              showScheduleToast(`Token baru untuk ${exam.subject} berhasil digenerate: ${newToken}`);
                            }}
                            className="px-2.5 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg flex items-center gap-1 cursor-pointer transition-all active:scale-[0.98] whitespace-nowrap"
                            title="Acak Token Baru"
                          >
                            <RotateCcw className="w-3 h-3" /> Ganti Token
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenEditSchedule(exam)}
                            className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1 cursor-pointer transition-colors active:scale-[0.98] whitespace-nowrap"
                            title="Ganti jam, durasi, atau jadwal ujian"
                          >
                            <Edit2 className="w-3 h-3 text-indigo-600" /> Ganti Jadwal
                          </button>
                          <button
                            onClick={() => handleToggleStopStartExam(exam)}
                            className={`px-3 py-1 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                              exam.status === 'ongoing'
                                ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                            }`}
                          >
                            {exam.status === 'ongoing' ? (
                              <>
                                <Square className="w-3 h-3 fill-rose-600 text-rose-600" /> Hentikan
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 fill-emerald-600 text-emerald-600" /> Mulai
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExam(exam)}
                            className="px-2.5 py-1 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg flex items-center gap-1 cursor-pointer transition-colors shadow-2xs whitespace-nowrap"
                            title="Hapus Jadwal"
                          >
                            <Trash2 className="w-3 h-3 text-rose-600" /> Hapus
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {filteredMgmtTokenExams.length > 0 && (
                  <PaginationBar
                    currentPage={safePage}
                    totalItems={filteredMgmtTokenExams.length}
                    itemsPerPage={perPage}
                    onPageChange={setManajemenTokenPage}
                    itemLabel="paket ujian"
                  />
                )}
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            16. NILAI & LAPORAN: HASIL UJIAN
           ========================================================================= */}
        {activeTab === 'hasil_ujian' && (() => {
          const currentExam = exams.find(e => e.id === selectedExamResultId) || exams[0];
          const allExamSessions = examSessions.filter(s => s.examId === currentExam?.id);
          
          // Dynamic classes and rooms in this exam
          const classOptions = Array.from(new Set(allExamSessions.map(s => s.studentClass).filter(Boolean))).sort();
          const roomOptions = Array.from(new Set(allExamSessions.map(s => s.studentRoom).filter(Boolean))).sort();
          const kkm = currentExam?.kkm || 75;

          // Filter sessions
          const filteredSessions = allExamSessions.filter(s => {
            const matchSearch =
              !hasilSearchQuery.trim() ||
              s.studentName.toLowerCase().includes(hasilSearchQuery.toLowerCase()) ||
              s.studentNisn.includes(hasilSearchQuery) ||
              s.studentClass.toLowerCase().includes(hasilSearchQuery.toLowerCase());
            
            const matchClass = hasilClassFilter === 'ALL' || s.studentClass === hasilClassFilter;
            const matchRoom = hasilRoomFilter === 'ALL' || s.studentRoom === hasilRoomFilter;
            
            const validScore = getValidSessionScore(s);
            const isScored = validScore !== null;
            const isPassed = isScored && validScore >= kkm;
            let matchStatus = true;
            if (hasilStatusFilter === 'passed') matchStatus = isPassed;
            else if (hasilStatusFilter === 'remedial') matchStatus = isScored && validScore < kkm;
            else if (hasilStatusFilter === 'unscored') matchStatus = !isScored;
            else if (hasilStatusFilter === 'violation') matchStatus = s.violationsCount > 0;
            else if (hasilStatusFilter === 'blocked') matchStatus = s.status === 'blocked';

            return matchSearch && matchClass && matchRoom && matchStatus;
          });

          // Sort sessions (always keep unscored sessions below scored sessions when sorting by score)
          const sortedSessions = [...filteredSessions].sort((a, b) => {
            const scA = getValidSessionScore(a);
            const scB = getValidSessionScore(b);
            if (hasilSortBy === 'score_desc') {
              if (scA === null && scB === null) return a.studentName.localeCompare(b.studentName);
              if (scA === null) return 1;
              if (scB === null) return -1;
              return scB - scA;
            }
            if (hasilSortBy === 'score_asc') {
              if (scA === null && scB === null) return a.studentName.localeCompare(b.studentName);
              if (scA === null) return 1;
              if (scB === null) return -1;
              return scA - scB;
            }
            if (hasilSortBy === 'name_asc') return a.studentName.localeCompare(b.studentName);
            if (hasilSortBy === 'violations_desc') return (b.violationsCount || 0) - (a.violationsCount || 0);
            return 0;
          });

          // Pagination
          const totalItems = sortedSessions.length;
          const totalPages = Math.max(1, Math.ceil(totalItems / hasilPerPage));
          const currentPage = Math.min(hasilCurrentPage, totalPages);
          const startIndex = (currentPage - 1) * hasilPerPage;
          const paginatedSessions = sortedSessions.slice(startIndex, startIndex + hasilPerPage);

          // Summary metrics (only from genuinely scored sessions; never count unscored as 0)
          const totalCount = allExamSessions.length;
          const scoredSessions = allExamSessions.filter(hasValidSessionScore);
          const allScores = scoredSessions.map(s => s.score as number);
          const scoredCount = scoredSessions.length;
          const unscoredCount = totalCount - scoredCount;
          const passedCount = allScores.filter(sc => sc >= kkm).length;
          const remedialCount = scoredCount - passedCount;
          const avgScore = scoredCount > 0 ? (allScores.reduce((a, b) => a + b, 0) / scoredCount).toFixed(1) : '-';
          const maxScore = scoredCount > 0 ? Math.max(...allScores) : '-';
          const minScore = scoredCount > 0 ? Math.min(...allScores) : '-';

          return (
            <div className="space-y-5">
              {/* Top Header & Exam Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">Rekapitulasi Hasil Nilai Siswa</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {totalCount} Peserta Terdata
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Daftar perolehan skor, status ketuntasan KKM, dan lembar jawaban detail tiap siswa.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                    <span className="text-xs font-semibold text-slate-500">Pilih Paket:</span>
                    <select
                      value={selectedExamResultId}
                      onChange={e => {
                        setSelectedExamResultId(e.target.value);
                        setHasilCurrentPage(1);
                      }}
                      className="text-xs font-bold text-indigo-700 bg-transparent border-none focus:outline-none cursor-pointer"
                    >
                      {exams.length === 0 ? (
                        <option value="">Belum ada paket ujian</option>
                      ) : (
                        exams.map(e => (
                          <option key={e.id} value={e.id}>
                            {e.subject} ({e.gradeLevel}) - {e.token}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  {currentExam && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          const newStatus = currentExam.publishAnswers === true ? false : true;
                          updateExam(currentExam.id, { publishAnswers: newStatus });
                        }}
                        className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors ${
                          currentExam.publishAnswers === true
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                            : 'bg-amber-600 hover:bg-amber-700 text-white'
                        }`}
                        title="Tentukan apakah siswa dapat melihat nilai akhir dan pembahasan jawaban di Riwayat & Menu Nilai"
                      >
                        {currentExam.publishAnswers === true ? (
                          <>
                            <Eye className="w-4 h-4" />
                            <span>Nilai & Kunci: Dipublish (Aktif)</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-4 h-4" />
                            <span>Nilai & Kunci: Disembunyikan (Klik Publish)</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const anyUnpublished = exams.some(e => e.publishAnswers !== true);
                          exams.forEach(e => {
                            updateExam(e.id, { publishAnswers: anyUnpublished });
                          });
                        }}
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        title="Publish atau sembunyikan nilai & kunci jawaban untuk seluruh mata pelajaran sekaligus"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Publish Semua Mapel</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditScoreModalState({
                            isOpen: true,
                            examId: currentExam.id,
                          })
                        }
                        className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        title="Ubah nilai 1 atau beberapa siswa untuk mapel ini (langsung sinkron ke Leger)"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Ubah Nilai Siswa</span>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          const res = await loadExamSessionsByExamId(currentExam.id, true);
                          showScheduleToast(res.message);
                        }}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        title="Muat ulang nilai paket ini langsung dari Firestore"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Muat dari Server</span>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          const res = await recoverPendingExamScores(currentExam.id);
                          showScheduleToast(res.message);
                        }}
                        className="px-3 py-2 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        title="Hitung dan pulihkan nilai siswa yang masih berstatus Berjalan/Terkunci tetapi sudah memiliki jawaban tersimpan"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Pulihkan Nilai Tertunda</span>
                      </button>

                      <button
                        onClick={() => handleExportCSV(currentExam)}
                        className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                        title="Unduh seluruh baris data peserta ke file CSV"
                      >
                        <FileDown className="w-4 h-4" /> Export CSV ({totalCount})
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOpenSections(prev => ({ ...prev, nilai_laporan: true }));
                          setSelectedDocType('daftar_nilai');
                          if (currentExam) setSelectedDocExamId(currentExam.id);
                          setSelectedDocClass(
                            hasilClassFilter !== 'ALL'
                              ? hasilClassFilter
                              : currentExam?.targetClasses?.[0] || classes[0]?.name || 'VII-1'
                          );
                          setActiveTab('dokumen_ujian');
                          showScheduleToast('Membuka Dokumen Daftar Nilai Siswa Per Kelas siap download PDF.');
                        }}
                        className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors active:scale-95"
                        title="Buka Dokumen Resmi untuk mencetak Nilai Per Ruang Kelas Siap Dibagikan ke Orang Tua Siswa"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Cetak Nilai Per Kelas (PDF)</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Peserta</span>
                  <span className="text-2xl font-bold font-mono text-slate-900">{totalCount}</span>
                  <span className="text-[10px] text-slate-500 block">
                    {scoredCount} Bernilai{unscoredCount > 0 ? ` · ${unscoredCount} Belum Ujian` : ''}
                  </span>
                </div>

                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Rata-Rata Nilai</span>
                  <span className="text-2xl font-bold font-mono text-indigo-600">{avgScore}</span>
                  <span className="text-[10px] text-slate-500 block">Standar KKM: {kkm}</span>
                </div>

                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Tuntas KKM (≥ {kkm})</span>
                  <span className="text-2xl font-bold font-mono text-emerald-600">
                    {passedCount}{' '}
                    <span className="text-xs font-normal text-slate-400">
                      ({scoredCount > 0 ? `${((passedCount / scoredCount) * 100).toFixed(0)}%` : '-'})
                    </span>
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block">Tercapai Kriteria</span>
                </div>

                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Remedial (&lt; {kkm})</span>
                  <span className="text-2xl font-bold font-mono text-rose-600">
                    {remedialCount}{' '}
                    <span className="text-xs font-normal text-slate-400">
                      ({scoredCount > 0 ? `${((remedialCount / scoredCount) * 100).toFixed(0)}%` : '-'})
                    </span>
                  </span>
                  <span className="text-[10px] text-rose-500 font-medium block">Perlu Pengayaan</span>
                </div>

                <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Tertinggi / Terendah</span>
                  <span className="text-2xl font-bold font-mono text-slate-800">
                    {maxScore} <span className="text-slate-400 text-sm">/</span> {minScore}
                  </span>
                  <span className="text-[10px] text-slate-500 block">Rentang Skor CBT</span>
                </div>
              </div>

              {/* Filters and Search Bar */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
                {/* Search */}
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={hasilSearchQuery}
                    onChange={e => {
                      setHasilSearchQuery(e.target.value);
                      setHasilCurrentPage(1);
                    }}
                    placeholder="Cari nama, NISN, atau kelas..."
                    className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:outline-indigo-500"
                  />
                </div>

                {/* Dropdowns */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Filter Kelas */}
                  <select
                    value={hasilClassFilter}
                    onChange={e => {
                      setHasilClassFilter(e.target.value);
                      setHasilCurrentPage(1);
                    }}
                    className="py-1.5 px-2.5 border border-slate-300 rounded-lg bg-white text-slate-700 font-medium"
                  >
                    <option value="ALL">Semua Kelas ({classOptions.length})</option>
                    {classOptions.map(cls => (
                      <option key={cls} value={cls}>Kelas {cls}</option>
                    ))}
                  </select>

                  {/* Filter Ruang */}
                  <select
                    value={hasilRoomFilter}
                    onChange={e => {
                      setHasilRoomFilter(e.target.value);
                      setHasilCurrentPage(1);
                    }}
                    className="py-1.5 px-2.5 border border-slate-300 rounded-lg bg-white text-slate-700 font-medium"
                  >
                    <option value="ALL">Semua Lab ({roomOptions.length})</option>
                    {roomOptions.map(rm => (
                      <option key={rm} value={rm}>{rm}</option>
                    ))}
                  </select>

                  {/* Filter Status */}
                  <select
                    value={hasilStatusFilter}
                    onChange={e => {
                      setHasilStatusFilter(e.target.value as any);
                      setHasilCurrentPage(1);
                    }}
                    className="py-1.5 px-2.5 border border-slate-300 rounded-lg bg-white text-slate-700 font-medium"
                  >
                    <option value="ALL">Semua Status KKM</option>
                    <option value="passed">Tuntas (≥ {kkm})</option>
                    <option value="remedial">Remedial (&lt; {kkm})</option>
                    <option value="unscored">Belum Melakukan Ujian (-)</option>
                    <option value="violation">Ada Catatan Pelanggaran</option>
                    <option value="blocked">Akun Terkunci</option>
                  </select>

                  {/* Sort By */}
                  <select
                    value={hasilSortBy}
                    onChange={e => setHasilSortBy(e.target.value as any)}
                    className="py-1.5 px-2.5 border border-slate-300 rounded-lg bg-white text-indigo-700 font-bold"
                  >
                    <option value="score_desc">Urutkan: Skor Tertinggi (Juara 1...)</option>
                    <option value="score_asc">Urutkan: Skor Terendah</option>
                    <option value="name_asc">Urutkan: Nama A - Z</option>
                    <option value="violations_desc">Urutkan: Pelanggaran Terbanyak</option>
                  </select>

                  {/* Per Page */}
                  <select
                    value={hasilPerPage}
                    onChange={e => {
                      setHasilPerPage(Number(e.target.value));
                      setHasilCurrentPage(1);
                    }}
                    className="py-1.5 px-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-600 font-mono"
                  >
                    <option value="25">25 / hal</option>
                    <option value="50">50 / hal</option>
                    <option value="100">100 / hal</option>
                    <option value="200">200 / hal</option>
                    <option value="800">Semua (800)</option>
                  </select>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[850px]">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-3 text-center w-12">Peringkat</th>
                        <th className="py-3 px-4">NISN & Peserta</th>
                        <th className="py-3 px-4">Nama Siswa</th>
                        <th className="py-3 px-4">Kelas & Lab</th>
                        <th className="py-3 px-4 text-center">Benar / Salah</th>
                        <th className="py-3 px-4 text-center">Skor Akhir</th>
                        <th className="py-3 px-4 text-center">Status KKM</th>
                        <th className="py-3 px-4">Integritas / Status</th>
                        <th className="py-3 px-4 text-center w-28">Lembar Jawaban</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {paginatedSessions.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-12 text-center text-slate-400">
                            Tidak ada peserta yang cocok dengan filter pencarian.
                          </td>
                        </tr>
                      ) : (
                        paginatedSessions.map((session, idx) => {
                          const rank = startIndex + idx + 1;
                          const validScore = getValidSessionScore(session);
                          const isScored = validScore !== null;
                          const isPassed = isScored && validScore >= kkm;

                          return (
                            <tr key={session.id} className="hover:bg-slate-50/80 transition-colors">
                              {/* Rank */}
                              <td className="py-3 px-3 text-center font-mono font-bold">
                                {!isScored ? (
                                  <span className="text-slate-400">-</span>
                                ) : rank === 1 ? (
                                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-[11px] shadow-2xs">
                                    🥇 1
                                  </span>
                                ) : rank === 2 ? (
                                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-[11px]">
                                    🥈 2
                                  </span>
                                ) : rank === 3 ? (
                                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50 text-amber-800 text-[11px] border border-amber-200">
                                    🥉 3
                                  </span>
                                ) : (
                                  <span className="text-slate-400">#{rank}</span>
                                )}
                              </td>

                              {/* NISN */}
                              <td className="py-3 px-4 font-mono">
                                <div className="font-medium text-slate-800">{session.studentNisn}</div>
                                <div className="text-[10px] text-slate-400">ID: {session.studentId}</div>
                              </td>

                              {/* Student Name */}
                              <td className="py-3 px-4">
                                <div className="font-bold text-slate-900">{session.studentName}</div>
                                <div className="text-[10px] text-slate-400">
                                  {session.startedAt ? `Mulai: ${session.startedAt}` : '-'}
                                  {session.finishedAt ? ` • Selesai: ${session.finishedAt}` : ''}
                                </div>
                              </td>

                              {/* Class & Room */}
                              <td className="py-3 px-4">
                                <div className="font-semibold text-slate-700">{session.studentClass}</div>
                                <div className="text-[10px] text-slate-500">{session.studentRoom}</div>
                              </td>

                              {/* Correct / Wrong */}
                              <td className="py-3 px-4 text-center font-mono">
                                {isScored ? (
                                  <>
                                    <span className="text-emerald-600 font-bold">{session.correctCount ?? 0}</span>
                                    <span className="text-slate-300 mx-1">/</span>
                                    <span className="text-rose-600 font-bold">{session.wrongCount ?? 0}</span>
                                  </>
                                ) : (
                                  <span className="text-slate-400">-</span>
                                )}
                              </td>

                              {/* Score */}
                              <td className="py-3 px-4 text-center font-mono">
                                {!isScored ? (
                                  <span
                                    className="inline-block px-2.5 py-1 rounded-lg font-bold text-sm bg-slate-100 text-slate-500 border border-slate-200"
                                    title="Belum ada nilai"
                                  >
                                    -
                                  </span>
                                ) : (
                                  <span
                                    className={`inline-block px-2.5 py-1 rounded-lg font-bold text-sm ${
                                      validScore >= 90
                                        ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                        : validScore >= kkm
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                        : validScore >= 60
                                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                        : 'bg-rose-100 text-rose-800 border border-rose-200'
                                    }`}
                                  >
                                    {validScore}
                                  </span>
                                )}
                              </td>

                              {/* KKM Status */}
                              <td className="py-3 px-4 text-center">
                                {!isScored ? (
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 bg-slate-100 text-slate-600 border border-slate-200">
                                    {getUnscoredStatusLabel(session)}
                                  </span>
                                ) : (
                                  <span
                                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                                      isPassed
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-rose-100 text-rose-800'
                                    }`}
                                  >
                                    {isPassed ? (
                                      <>
                                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Tuntas
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="w-3 h-3 text-rose-600" /> Remedial
                                      </>
                                    )}
                                  </span>
                                )}
                              </td>

                              {/* Integrity / Violations */}
                              <td className="py-3 px-4 font-mono">
                                {session.status === 'blocked' ? (
                                  <span className="text-rose-600 font-bold flex items-center gap-1 text-[11px]">
                                    <AlertTriangle className="w-3.5 h-3.5" /> Terkunci (Pindah Tab)
                                  </span>
                                ) : session.violationsCount > 0 ? (
                                  <span className="text-amber-600 font-semibold flex items-center gap-1 text-[11px]">
                                    <AlertTriangle className="w-3.5 h-3.5" /> {session.violationsCount}x tab blur
                                  </span>
                                ) : (
                                  <span className="text-emerald-600 font-medium text-[11px] flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Tertib (0x)
                                  </span>
                                )}
                              </td>

                              {/* Action Detail */}
                              <td className="py-3 px-4 text-center">
                                <div className="inline-flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditScoreModalState({
                                        isOpen: true,
                                        examId: session.examId,
                                        studentId: session.studentId,
                                      })
                                    }
                                    className="px-2 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                    title="Ubah nilai akhir siswa ini"
                                  >
                                    <Edit2 className="w-3.5 h-3.5" /> Ubah
                                  </button>
                                  <button
                                    onClick={() => setSelectedSessionDetail(session)}
                                    className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                                    title="Lihat rincian lembar jawaban siswa"
                                  >
                                    <Eye className="w-3.5 h-3.5" /> Detail
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Footer */}
                <PaginationBar
                  currentPage={currentPage}
                  totalItems={totalItems}
                  itemsPerPage={hasilPerPage}
                  onPageChange={setHasilCurrentPage}
                  perPageOptions={[25, 50, 100, 200]}
                  onItemsPerPageChange={setHasilPerPage}
                  itemLabel="peserta ujian"
                />
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
            17. NILAI & LAPORAN: ANALISIS & STATISTIK (DILENGKAPI ANALISIS TIAP MAPEL)
           ========================================================================= */}
        {activeTab === 'analisis_statistik' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Analisis Hasil Ujian & Daya Serap Per Mapel</h3>
                <p className="text-xs text-slate-500">Statistik rata-rata nilai, ketuntasan KKM, dan distribusi skor untuk setiap mata pelajaran</p>
              </div>

              {/* Filter Pilihan Mapel Khusus */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Pilih Mapel:</span>
                <select
                  value={selectedAnalisisSubject}
                  onChange={e => {
                    setSelectedAnalisisSubject(e.target.value);
                    setAnalisisItemPage(1);
                    setAnalisisClassPage(1);
                  }}
                  className="py-1.5 px-3 text-xs border border-slate-300 rounded-lg bg-white font-semibold text-indigo-700 focus:outline-indigo-500"
                >
                  <option value="ALL">Semua Mapel (Agregat Sekolah)</option>
                  {subjects.map(sub => (
                    <option key={sub.id} value={sub.name}>
                      {sub.name} (KKM: {sub.kkm})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* KPI Cards based on selected Mapel */}
            {(() => {
              const currentExam = exams.find(e => selectedAnalisisSubject === 'ALL' ? true : e.subject.toLowerCase() === selectedAnalisisSubject.toLowerCase()) || exams[0];
              const sessions = examSessions.filter(s => s.examId === currentExam?.id);
              const scoredSessions = sessions.filter(hasValidSessionScore);
              const scores = scoredSessions.map(s => s.score as number);
              const subjectKkm = currentExam?.kkm || 75;
              const totalCount = scoredSessions.length;
              const avgScore = totalCount > 0 ? (scores.reduce((a, b) => a + b, 0) / totalCount).toFixed(1) : '-';
              const highestScore = totalCount > 0 ? Math.max(...scores) : '-';
              const lowestScore = totalCount > 0 ? Math.min(...scores) : '-';
              const passedCount = scores.filter(sc => sc >= subjectKkm).length;
              const remedialCount = totalCount - passedCount;
              const passPercentage = totalCount > 0 ? ((passedCount / totalCount) * 100).toFixed(1) : '-';

              // Score distribution groups
              const distA = scores.filter(s => s >= 90).length;
              const distB = scores.filter(s => s >= 80 && s < 90).length;
              const distC = scores.filter(s => s >= 70 && s < 80).length;
              const distD = scores.filter(s => s >= 60 && s < 70).length;
              const distE = scores.filter(s => s < 60).length;

              // Top 10 Rankers (scored students only)
              const topRankers = [...scoredSessions].sort((a, b) => (b.score as number) - (a.score as number)).slice(0, 10);
              // Bottom 10 Remedials (scored students below KKM only)
              const bottomRemedials = [...scoredSessions]
                .filter(s => (s.score as number) < subjectKkm)
                .sort((a, b) => (a.score as number) - (b.score as number))
                .slice(0, 10);

              // Per-class aggregation (scored students only)
              const classStatsMap: Record<string, { total: number; sumScore: number; passed: number }> = {};
              scoredSessions.forEach(s => {
                const cls = s.studentClass || 'Umum';
                if (!classStatsMap[cls]) classStatsMap[cls] = { total: 0, sumScore: 0, passed: 0 };
                classStatsMap[cls].total++;
                classStatsMap[cls].sumScore += s.score as number;
                if ((s.score as number) >= subjectKkm) classStatsMap[cls].passed++;
              });

              // Item Analysis
              const examQList = currentExam ? (questions[currentExam.id] || []) : [];
              const itemAnalysis = examQList.map((q, idx) => {
                let correctAnswersCount = 0;
                sessions.forEach(s => {
                  const studentAns = s.answers[q.id]?.selectedOption;
                  if (!studentAns) return;
                  if (q.type === 'pg' && studentAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase()) {
                    correctAnswersCount++;
                  } else if (q.type === 'pg_kompleks') {
                    const studentArr = studentAns.split(',').map(x => x.trim().toUpperCase()).sort().join(',');
                    const correctArr = q.correctAnswer.split(',').map(x => x.trim().toUpperCase()).sort().join(',');
                    if (studentArr === correctArr) correctAnswersCount++;
                  } else {
                    try {
                      if (JSON.stringify(JSON.parse(studentAns)) === JSON.stringify(JSON.parse(q.correctAnswer))) {
                        correctAnswersCount++;
                      }
                    } catch {
                      if (studentAns === q.correctAnswer) correctAnswersCount++;
                    }
                  }
                });

                const correctRate = totalCount > 0 ? (correctAnswersCount / totalCount) * 100 : 0;
                let difficultyCategory = 'Sedang';
                let categoryColor = 'text-amber-700 bg-amber-50 border-amber-200';
                if (correctRate >= 80) {
                  difficultyCategory = 'Mudah';
                  categoryColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
                } else if (correctRate < 60) {
                  difficultyCategory = 'Sukar';
                  categoryColor = 'text-rose-700 bg-rose-50 border-rose-200';
                }

                return {
                  number: idx + 1,
                  type: q.type,
                  questionText: q.questionText,
                  correctRate: correctRate.toFixed(1),
                  difficultyCategory,
                  categoryColor,
                  correctCount: correctAnswersCount,
                };
              });

              return (
                <div className="space-y-6">
                  {/* Top 3 Metric Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Rata-Rata ({totalCount} Siswa)
                      </div>
                      <div className="text-3xl font-bold font-mono text-indigo-600">{avgScore}</div>
                      <div className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Standar KKM: {subjectKkm}
                      </div>
                    </div>

                    <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ketuntasan KKM (≥ {subjectKkm})</div>
                      <div className="text-3xl font-bold font-mono text-emerald-600">{passPercentage === '-' ? '-' : `${passPercentage}%`}</div>
                      <div className="text-xs text-slate-500">{passedCount} Tuntas • {remedialCount} Remedial</div>
                    </div>

                    <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Skor Tertinggi / Terendah</div>
                      <div className="text-3xl font-bold font-mono text-slate-900">{highestScore} / {lowestScore}</div>
                      <div className="text-xs text-slate-500">Rentang nilai {totalCount} peserta</div>
                    </div>

                    <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-1">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Standar Deviasi / Sebaran</div>
                      <div className="text-3xl font-bold font-mono text-purple-600">{totalCount > 0 ? '±11.4' : '-'}</div>
                      <div className="text-xs text-slate-500">{totalCount > 0 ? 'Kurva Gauss Normal' : 'Belum ada data'}</div>
                    </div>
                  </div>

                  {/* SCORE DISTRIBUTION HISTOGRAM */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Grafik Distribusi Frekuensi Nilai ({totalCount} Peserta)</h4>
                        <p className="text-xs text-slate-500">Sebaran perolehan skor peserta berdasarkan predikat nilai A s/d E</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                        Total {totalCount} Lembar Ujian
                      </span>
                    </div>

                    <div className="space-y-3 pt-2">
                      {[
                        { label: '90 - 100 (Predikat A - Sangat Baik)', count: distA, color: 'bg-emerald-500', barBg: 'bg-emerald-50', text: 'text-emerald-700' },
                        { label: '80 - 89 (Predikat B - Baik)', count: distB, color: 'bg-indigo-500', barBg: 'bg-indigo-50', text: 'text-indigo-700' },
                        { label: '70 - 79 (Predikat C - Cukup / Rentan)', count: distC, color: 'bg-amber-500', barBg: 'bg-amber-50', text: 'text-amber-700' },
                        { label: '60 - 69 (Predikat D - Kurang)', count: distD, color: 'bg-orange-500', barBg: 'bg-orange-50', text: 'text-orange-700' },
                        { label: '< 60 (Predikat E - Sangat Kurang)', count: distE, color: 'bg-rose-500', barBg: 'bg-rose-50', text: 'text-rose-700' },
                      ].map((item, i) => {
                        const pct = totalCount > 0 ? ((item.count / totalCount) * 100).toFixed(1) : '0';
                        return (
                          <div key={i} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-slate-700">{item.label}</span>
                              <span className="font-mono font-bold text-slate-900">
                                {item.count} siswa <span className="text-slate-400 font-normal">({pct}%)</span>
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${item.color} transition-all duration-500`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* ITEM ANALYSIS (ANALISIS BUTIR SOAL DAYA SERAP) */}
                  {(() => {
                    const itemPerPage = 10;
                    const safeItemPage = Math.min(analisisItemPage, Math.max(1, Math.ceil(itemAnalysis.length / itemPerPage)));
                    const pagedItems = itemAnalysis.slice((safeItemPage - 1) * itemPerPage, safeItemPage * itemPerPage);

                    return (
                      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                        <div className="p-5 flex items-center justify-between border-b border-slate-100">
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">Analisis Butir Soal &amp; Daya Serap Materi</h4>
                            <p className="text-xs text-slate-500">Tingkat kemudahan dan persentase siswa menjawab benar</p>
                          </div>
                          <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                            {itemAnalysis.length} Butir Soal
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs min-w-[620px]">
                            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                              <tr>
                                <th className="py-2.5 px-4 w-20">No. Soal</th>
                                <th className="py-2.5 px-4">Tipe Soal</th>
                                <th className="py-2.5 px-4">Ringkasan Soal</th>
                                <th className="py-2.5 px-4 text-center">Menjawab Benar</th>
                                <th className="py-2.5 px-4 text-center">Tingkat Kemudahan</th>
                                <th className="py-2.5 px-4 text-right">Kategori Kesulitan</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {pagedItems.length === 0 ? (
                                <tr>
                                  <td colSpan={6} className="py-8 text-center text-slate-400">
                                    Belum ada butir soal untuk dianalisis pada paket ujian ini.
                                  </td>
                                </tr>
                              ) : (
                                pagedItems.map(item => (
                                  <tr key={item.number} className="hover:bg-slate-50">
                                    <td className="py-2.5 px-4 font-mono font-bold text-indigo-600">Soal {item.number}</td>
                                    <td className="py-2.5 px-4">
                                      <span className="uppercase text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                                        {item.type.replace('_', ' ')}
                                      </span>
                                    </td>
                                    <td className="py-2.5 px-4 text-slate-700 max-w-xs truncate">
                                      {item.questionText}
                                    </td>
                                    <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-800">
                                      {item.correctCount} / {totalCount}
                                    </td>
                                    <td className="py-2.5 px-4 text-center font-mono">
                                      <span className="font-bold text-indigo-600">{item.correctRate}%</span>
                                    </td>
                                    <td className="py-2.5 px-4 text-right">
                                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border ${item.categoryColor}`}>
                                        {item.difficultyCategory}
                                      </span>
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                        {itemAnalysis.length > 0 && (
                          <PaginationBar
                            compact
                            currentPage={safeItemPage}
                            totalItems={itemAnalysis.length}
                            itemsPerPage={itemPerPage}
                            onPageChange={setAnalisisItemPage}
                            itemLabel="butir soal"
                          />
                        )}
                      </div>
                    );
                  })()}

                  {/* TOP 10 RANKERS & 10 REMEDIAL PRIORITY */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top 10 */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                          <Award className="w-4 h-4 text-amber-500" />
                          <span>Papan Peringkat 10 Siswa Terbaik 🏆</span>
                        </div>
                        <span className="text-[11px] text-slate-400">Skor Tertinggi</span>
                      </div>
                      <div className="divide-y divide-slate-100 text-xs">
                        {topRankers.map((s, idx) => (
                          <div key={s.id} className="py-2 flex items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded-lg">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-xs w-6 text-center text-slate-500">
                                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                              </span>
                              <div>
                                <div className="font-bold text-slate-900">{s.studentName}</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {s.studentClass} • NISN: {s.studentNisn}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="font-mono font-bold text-sm text-emerald-600">{s.score}</span>
                              <div className="text-[10px] text-slate-400 font-mono">{s.finishedAt || 'Selesai'}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom 10 Remedials */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                          <AlertTriangle className="w-4 h-4 text-rose-500" />
                          <span>10 Siswa Prioritas Bimbingan Remedial ⚠️</span>
                        </div>
                        <span className="text-[11px] text-rose-600 font-semibold">&lt; KKM {subjectKkm}</span>
                      </div>
                      <div className="divide-y divide-slate-100 text-xs">
                        {bottomRemedials.map((s, idx) => (
                          <div key={s.id} className="py-2 flex items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded-lg">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-xs w-6 text-center text-rose-500">
                                #{idx + 1}
                              </span>
                              <div>
                                <div className="font-bold text-slate-900">{s.studentName}</div>
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {s.studentClass} • {s.studentRoom}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="font-mono font-bold text-sm text-rose-600">{s.score}</span>
                              <div className="text-[10px] text-rose-500 font-medium">Remedial</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* PERFORMA PER KELAS (PAGINATED) */}
                  {(() => {
                    const sortedClassEntries = Object.entries(classStatsMap).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
                    const classPerPage = 12;
                    const safeClassPage = Math.min(analisisClassPage, Math.max(1, Math.ceil(sortedClassEntries.length / classPerPage)));
                    const pagedClassEntries = sortedClassEntries.slice((safeClassPage - 1) * classPerPage, safeClassPage * classPerPage);

                    return (
                      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                        <div className="p-5 flex items-center justify-between border-b border-slate-100">
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">Perbandingan Performa Nilai Antar Rombel Kelas</h4>
                            <p className="text-xs text-slate-500">Rata-rata skor dan tingkat kelulusan tiap rombel peserta</p>
                          </div>
                          <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                            {sortedClassEntries.length} Kelas
                          </span>
                        </div>

                        {sortedClassEntries.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-400">
                            Belum ada data nilai per kelas pada ujian ini.
                          </div>
                        ) : (
                          <>
                            <div className="p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                              {pagedClassEntries.map(([className, st]) => {
                                const classAvg = st.total > 0 ? (st.sumScore / st.total).toFixed(1) : '-';
                                const passPct = st.total > 0 ? ((st.passed / st.total) * 100).toFixed(0) : '-';
                                const isGood = st.total > 0 && Number(classAvg) >= subjectKkm;
                                return (
                                  <div key={className} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                                    <div className="text-xs font-bold text-slate-800">Kelas {className}</div>
                                    <div className="text-lg font-bold font-mono tabular-nums text-indigo-700">{classAvg}</div>
                                    <div className="text-[10px] text-slate-500 flex items-center justify-between">
                                      <span>{st.total} Siswa</span>
                                      <span className={isGood ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                                        {passPct}% Lulus
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            <PaginationBar
                              compact
                              currentPage={safeClassPage}
                              totalItems={sortedClassEntries.length}
                              itemsPerPage={classPerPage}
                              onPageChange={setAnalisisClassPage}
                              itemLabel="kelas"
                            />
                          </>
                        )}
                      </div>
                    );
                  })()}
                </div>
              );
            })()}

            {/* Rekap Pelanggaran Otomatis */}
            {(() => {
              const notesPerPage = 5;
              const safeNotesPage = Math.min(analisisNotesPage, Math.max(1, Math.ceil(disciplineNotes.length / notesPerPage)));
              const pagedNotes = disciplineNotes.slice((safeNotesPage - 1) * notesPerPage, safeNotesPage * notesPerPage);

              return (
                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                  <div className="p-5 flex items-center justify-between border-b border-slate-100">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Catatan Integritas &amp; Disiplin Otomatis</h4>
                      <p className="text-xs text-slate-500">Direkam otomatis oleh sistem CBT saat keterlambatan atau tab-blur</p>
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-amber-50 text-amber-800 rounded-md">
                      {disciplineNotes.length} Catatan
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    {disciplineNotes.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-400">
                        Belum ada catatan pelanggaran atau keterlambatan ujian yang tercatat.
                      </div>
                    ) : (
                      pagedNotes.map(note => (
                        <div
                          key={note.id}
                          className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-3 text-xs"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-bold text-slate-900">{note.studentName}</span>
                              <span className="text-[11px] font-mono text-slate-500">({note.studentClass})</span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  note.type === 'kecurangan'
                                    ? 'bg-rose-100 text-rose-800'
                                    : note.type === 'terlambat'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}
                              >
                                {note.title}
                              </span>
                            </div>
                            <p className="text-slate-600">{note.description}</p>
                          </div>
                          <span className="text-[11px] text-slate-400 shrink-0 font-mono">{note.timestamp}</span>
                        </div>
                      ))
                    )}
                  </div>
                  {disciplineNotes.length > 0 && (
                    <PaginationBar
                      compact
                      currentPage={safeNotesPage}
                      totalItems={disciplineNotes.length}
                      itemsPerPage={notesPerPage}
                      onPageChange={setAnalisisNotesPage}
                      itemLabel="catatan"
                    />
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            18. NILAI & LAPORAN: LAPORAN & EXPORT (TERMASUK CETAK LEGER NILAI 1 KELAS SEMUA MAPEL)
           ========================================================================= */}
        {activeTab === 'laporan_export' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Laporan, Ekspor Data & Leger Nilai CBT</h3>
                <p className="text-xs text-slate-500">Unduh lembar rekap nilai, berita acara ujian, dan cetak Leger Nilai 1 Kelas untuk semua mata pelajaran</p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  disabled={isLoadingAllHistory}
                  onClick={async () => {
                    setIsLoadingAllHistory(true);
                    const res = await loadAllExamSessionsFromFirestore();
                    setIsLoadingAllHistory(false);
                    showScheduleToast(res.message);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-60 ${
                    hasLoadedAllSessionsHistory
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                  }`}
                  title="Secara default server hanya memuat sesi hari ini agar kuota hemat. Klik untuk menarik seluruh riwayat nilai Hari 1–5."
                >
                  <RotateCcw className={`w-3.5 h-3.5 ${isLoadingAllHistory ? 'animate-spin' : ''}`} />
                  <span>
                    {isLoadingAllHistory
                      ? 'Memuat Semua Hari...'
                      : hasLoadedAllSessionsHistory
                      ? 'Rekap H1–H5 Termuat (Refresh)'
                      : 'Muat Rekap Semua Hari (H1–H5)'}
                  </span>
                </button>
              </div>
            </div>

            {/* SECTION BARU: REKAP KELENGKAPAN NILAI PER MAPEL & DAFTAR SISWA BELUM ADA NILAI */}
            {(() => {
              const completenessReport = buildScoreCompletenessReport({
                exams,
                students,
                examSessions,
              });
              const displayedRows = showEmptyCompletenessMapels
                ? completenessReport.allExams
                : completenessReport.examsWithScores;
              const activeMissingExam =
                completenessReport.examsPartial.find(e => e.examId === selectedCompletenessExamId) ||
                null;

              return (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">
                          Rekap Kelengkapan Nilai per Mapel &amp; Siswa Belum Ada Nilai
                        </h4>
                        <p className="text-xs text-slate-500">
                          Status kelengkapan nilai PAS semua jenjang, tanda ceklis mapel lengkap, dan daftar siswa yang belum memiliki nilai
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setShowEmptyCompletenessMapels(prev => !prev)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {showEmptyCompletenessMapels
                          ? `Sembunyikan Mapel Kosong (${completenessReport.examsEmpty.length})`
                          : `Tampilkan Semua (${completenessReport.totalExams} Paket)`}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            const fileName = downloadScoreCompletenessPdf({
                              report: completenessReport,
                              schoolProfile,
                            });
                            showScheduleToast(`PDF "${fileName}" berhasil dibuat dan langsung diunduh!`);
                          } catch (err) {
                            console.error('Gagal membuat PDF Rekap Kelengkapan Nilai:', err);
                            showScheduleToast('Gagal mengunduh PDF Rekap Kelengkapan Nilai.');
                          }
                        }}
                        className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer active:scale-95"
                      >
                        <Download className="w-4 h-4" /> Download PDF Rekap &amp; List Siswa
                      </button>
                    </div>
                  </div>

                  {/* Ringkasan KPI */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        Total Paket PAS
                      </span>
                      <span className="text-xl font-bold font-mono text-slate-900">
                        {completenessReport.totalExams}
                      </span>
                      <span className="text-[11px] text-slate-500 block">12 Mapel × 3 Jenjang</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
                        Sudah Ada Nilai
                      </span>
                      <span className="text-xl font-bold font-mono text-indigo-900">
                        {completenessReport.examsWithScores.length}
                      </span>
                      <span className="text-[11px] text-indigo-700 block">Paket mapel terisi</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                        Lengkap 100%
                      </span>
                      <span className="text-xl font-bold font-mono text-emerald-900">
                        {completenessReport.examsComplete.length}
                      </span>
                      <span className="text-[11px] text-emerald-700 block">Semua siswa ada nilai</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                        Belum Lengkap / Kosong
                      </span>
                      <span className="text-xl font-bold font-mono text-amber-900">
                        {completenessReport.examsPartial.length} / {completenessReport.examsEmpty.length}
                      </span>
                      <span className="text-[11px] text-amber-700 block">Sebagian / Belum ada nilai</span>
                    </div>
                  </div>

                  {/* Tabel Status Mapel */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[780px]">
                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-3 text-center w-10">No</th>
                            <th className="py-2.5 px-3 text-center w-24">Jenjang</th>
                            <th className="py-2.5 px-3">Mata Pelajaran</th>
                            <th className="py-2.5 px-3 text-center w-16">Siswa</th>
                            <th className="py-2.5 px-3 text-center w-20">Ada Nilai</th>
                            <th className="py-2.5 px-3 text-center w-16">Belum</th>
                            <th className="py-2.5 px-3 text-center w-16">%</th>
                            <th className="py-2.5 px-3 text-center w-32">Status</th>
                            <th className="py-2.5 px-3 text-center w-36">Daftar Belum Ada</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {displayedRows.map((item, idx) => (
                            <tr key={item.examId} className="hover:bg-slate-50/70">
                              <td className="py-2.5 px-3 text-center font-mono text-slate-400">{idx + 1}</td>
                              <td className="py-2.5 px-3 text-center font-bold text-slate-700">{item.gradeLabel}</td>
                              <td className="py-2.5 px-3 font-semibold text-slate-900">
                                <div>{item.shortSubject}</div>
                                <div className="text-[10px] font-normal text-slate-500">
                                  {item.classStats
                                    .map(cs => (cs.isComplete ? `${cs.className} ✓` : `${cs.className} (${cs.scoredCount}/${cs.totalStudents})`))
                                    .join(' · ')}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono">{item.totalStudents}</td>
                              <td className="py-2.5 px-3 text-center font-mono font-bold text-indigo-700">
                                {item.scoredCount}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono font-bold text-rose-600">
                                {item.missingCount}
                              </td>
                              <td className="py-2.5 px-3 text-center font-mono font-bold">{item.percentage}%</td>
                              <td className="py-2.5 px-3 text-center">
                                {item.isComplete ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Lengkap
                                  </span>
                                ) : item.hasAnyScore ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                                    Sebagian
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                                    Belum Ada
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                {item.hasAnyScore && item.missingCount > 0 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedCompletenessExamId(prev =>
                                        prev === item.examId ? '' : item.examId
                                      )
                                    }
                                    className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-bold cursor-pointer transition-colors"
                                  >
                                    {selectedCompletenessExamId === item.examId
                                      ? 'Tutup List'
                                      : `Lihat ${item.missingCount} Siswa`}
                                  </button>
                                ) : item.isComplete ? (
                                  <span className="text-[11px] font-semibold text-emerald-600">Lengkap ✓</span>
                                ) : (
                                  <span className="text-[11px] text-slate-400">Semua kosong</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Detail Daftar Siswa Belum Ada Nilai (jika dipilih) */}
                  {activeMissingExam && (
                    <div className="border border-rose-200 bg-rose-50/40 rounded-xl p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h5 className="font-bold text-slate-900 text-sm">
                            Daftar Siswa Belum Ada Nilai: {activeMissingExam.shortSubject} — {activeMissingExam.gradeLabel}
                          </h5>
                          <p className="text-xs text-slate-600">
                            {activeMissingExam.scoredCount} sudah ada nilai · {activeMissingExam.missingCount} siswa belum memiliki nilai
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCompletenessExamId('')}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Tutup
                        </button>
                      </div>
                      <div className="max-h-72 overflow-y-auto bg-white border border-slate-200 rounded-lg">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 text-slate-600 font-semibold sticky top-0 border-b border-slate-200">
                            <tr>
                              <th className="py-2 px-3 text-center w-10">No</th>
                              <th className="py-2 px-3 text-center w-20">Kelas</th>
                              <th className="py-2 px-3 w-28">NISN</th>
                              <th className="py-2 px-3">Nama Lengkap Siswa</th>
                              <th className="py-2 px-3 text-center w-32">Keterangan</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {activeMissingExam.missingStudents.map((st, sIdx) => (
                              <tr key={st.id} className="hover:bg-slate-50">
                                <td className="py-1.5 px-3 text-center font-mono text-slate-400">{sIdx + 1}</td>
                                <td className="py-1.5 px-3 text-center font-bold text-slate-700">{st.kelas}</td>
                                <td className="py-1.5 px-3 font-mono text-slate-600">{st.nisn}</td>
                                <td className="py-1.5 px-3 font-semibold text-slate-900">{st.name}</td>
                                <td className="py-1.5 px-3 text-center font-semibold text-rose-600">Belum ada nilai</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* SECTION KHUSUS: LEGER NILAI 1 KELAS SEMUA MAPEL */}
            <div className="bg-white border-2 border-indigo-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Leger Nilai Kelas (Semua Mapel)</h4>
                    <p className="text-xs text-slate-500">
                      Rekapitulasi lengkap nilai 1 kelas untuk seluruh mata pelajaran, jumlah nilai, rata-rata, dan ranking
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-600">Pilih Kelas:</span>
                    <select
                      value={selectedLegerClass}
                      onChange={e => {
                        setSelectedLegerClass(e.target.value);
                        setLegerPage(1);
                      }}
                      className="py-2 px-3 text-xs border border-slate-300 rounded-lg bg-white font-mono font-bold text-indigo-700 focus:outline-indigo-500"
                    >
                      {classes.map(c => (
                        <option key={c.id} value={c.name}>
                          Kelas {c.name} ({c.tingkat})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const firstClassExam = exams.find(
                          e => Array.isArray(e.targetClasses) && e.targetClasses.includes(selectedLegerClass)
                        );
                        setEditScoreModalState({
                          isOpen: true,
                          examId: firstClassExam?.id || exams[0]?.id,
                        });
                      }}
                      className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer active:scale-95"
                      title="Ubah nilai siswa per mata pelajaran (langsung ter-update di Leger)"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Ubah Nilai Siswa
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadLeger}
                      className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer active:scale-95"
                      title="Buat dan langsung download Leger Nilai Kelas dalam format PDF"
                    >
                      <Download className="w-4 h-4" /> Unduh Leger (PDF)
                    </button>
                    <button
                      type="button"
                      onClick={handlePrintLeger}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer active:scale-95"
                      title="Cetak / Download Leger Nilai Kelas format PDF Landscape"
                    >
                      <Printer className="w-4 h-4" /> Cetak Leger PDF
                    </button>
                  </div>
                </div>
              </div>

              {/* TABEL MATRIKS LEGER NILAI (PREVIEW TERPAGINASI; PDF EXPORT TETAP FULL 1 KELAS) */}
              {(() => {
                const normLeger = selectedLegerClass.trim().toUpperCase().replace(/\s+/g, '');
                const classStudents = students.filter(
                  s => (s.kelas || '').trim().toUpperCase().replace(/\s+/g, '') === normLeger
                );
                const displayStudents = classStudents.length > 0 ? classStudents : students.slice(0, 7);
                const nonReligionSubjects = subjects.filter(
                  sub => !sub.name.toLowerCase().includes('agama')
                );
                const agamaKkm =
                  subjects.find(sub => sub.name.toLowerCase().includes('agama'))?.kkm || 75;
                const legerColumns = [
                  ...nonReligionSubjects.slice(0, 9).map(sub => ({
                    id: sub.id,
                    code: sub.code,
                    name: sub.name,
                    kkm: sub.kkm,
                    isAgama: false,
                  })),
                  {
                    id: 'sub-aga-combined',
                    code: 'AGA',
                    name: 'Pendidikan Agama & Budi Pekerti',
                    kkm: agamaKkm,
                    isAgama: true,
                  },
                ];

                const resolveStudentLegerCell = (
                  st: User,
                  col: (typeof legerColumns)[number]
                ): { exam: Exam | undefined; score: number | null } => {
                  const className = st.kelas || selectedLegerClass;
                  const studentAgama = (st.agama || 'Islam').toLowerCase();
                  const candidates = exams.filter(e => {
                    if (col.isAgama) {
                      if (!e.subject.toLowerCase().includes('agama')) return false;
                      if (e.requiredAgama) return e.requiredAgama.toLowerCase() === studentAgama;
                      return e.subject.toLowerCase().includes(studentAgama);
                    }
                    return e.subject.toLowerCase() === col.name.toLowerCase();
                  });
                  if (candidates.length === 0) return { exam: undefined, score: null };
                  const classMatched = candidates.filter(
                    e => Array.isArray(e.targetClasses) && e.targetClasses.includes(className)
                  );
                  const ordered = classMatched.length > 0 ? [...classMatched, ...candidates] : candidates;
                  for (const ex of ordered) {
                    const ses = examSessions.find(
                      s => s.examId === ex.id && s.studentId === st.id && hasValidSessionScore(s)
                    );
                    if (ses) {
                      return { exam: ex, score: ses.score as number };
                    }
                  }
                  if (col.isAgama) {
                    const allAgamaExams = exams.filter(e => e.subject.toLowerCase().includes('agama'));
                    const classAgamaExams = allAgamaExams.filter(
                      e => Array.isArray(e.targetClasses) && e.targetClasses.includes(className)
                    );
                    for (const ex of [...classAgamaExams, ...allAgamaExams]) {
                      const ses = examSessions.find(
                        s => s.examId === ex.id && s.studentId === st.id && hasValidSessionScore(s)
                      );
                      if (ses) {
                        return { exam: ex, score: ses.score as number };
                      }
                    }
                  }
                  return { exam: ordered[0], score: null };
                };

                const legerRowsAll = displayStudents.map(st => {
                  const cells = legerColumns.map(col => resolveStudentLegerCell(st, col));
                  const validScores = cells
                    .map(c => c.score)
                    .filter((v): v is number => v !== null);
                  const totalScore = Math.round(validScores.reduce((a, b) => a + b, 0) * 100) / 100;
                  const avg = validScores.length > 0 ? (totalScore / validScores.length).toFixed(1) : '-';
                  return { st, cells, validScores, totalScore, avg };
                });

                const sortedTotals = [
                  ...new Set(legerRowsAll.filter(r => r.validScores.length > 0).map(r => r.totalScore)),
                ].sort((a, b) => b - a);

                const legerPerPage = 10;
                const safeLegerPage = Math.min(legerPage, Math.max(1, Math.ceil(legerRowsAll.length / legerPerPage)));
                const pagedLegerRows = legerRowsAll.slice((safeLegerPage - 1) * legerPerPage, safeLegerPage * legerPerPage);

                return (
                  <div id="printable-leger-matrix" className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium">
                      <span>
                        Daftar Nilai Rombel: <strong className="text-slate-900 font-mono">Kelas {selectedLegerClass}</strong> · TA {schoolProfile.academicYear} ({schoolProfile.semester})
                      </span>
                      <span className="text-slate-500">
                        Klik angka nilai di tabel untuk langsung mengubah nilai · <strong className="font-mono">Total: {displayStudents.length} Siswa</strong>
                      </span>
                    </div>

                    <div className="border border-slate-200 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse min-w-[920px]">
                          <thead className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                            <tr>
                              <th className="py-2.5 px-3 border-r border-slate-200 text-center w-10">No</th>
                              <th className="py-2.5 px-3 border-r border-slate-200">NISN</th>
                              <th className="py-2.5 px-3 border-r border-slate-200 min-w-[140px]">Nama Lengkap Siswa</th>
                              <th className="py-2.5 px-2 border-r border-slate-200 text-center">Agama</th>
                              {legerColumns.map(col => (
                                <th key={col.id} className="py-2.5 px-2 border-r border-slate-200 text-center font-mono">
                                  <span className="block truncate max-w-[70px]" title={col.name}>
                                    {col.code}
                                  </span>
                                  <span className="text-[10px] font-normal text-slate-400">({col.kkm})</span>
                                </th>
                              ))}
                              <th className="py-2.5 px-3 border-r border-slate-200 text-center font-bold bg-indigo-50/50 text-indigo-900">Total</th>
                              <th className="py-2.5 px-3 border-r border-slate-200 text-center font-bold bg-indigo-50/50 text-indigo-900">Rata-rata</th>
                              <th className="py-2.5 px-3 text-center font-bold bg-emerald-50 text-emerald-900">Peringkat</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {pagedLegerRows.map(({ st, cells, validScores, totalScore, avg }, idx) => {
                              const globalIdx = (safeLegerPage - 1) * legerPerPage + idx;
                              const rank = validScores.length > 0 ? sortedTotals.indexOf(totalScore) + 1 : null;

                              return (
                                <tr key={st.id} className="hover:bg-slate-50">
                                  <td className="py-2 px-3 border-r border-slate-100 text-center font-mono text-slate-500">{globalIdx + 1}</td>
                                  <td className="py-2 px-3 border-r border-slate-100 font-mono text-slate-600">{st.nisn}</td>
                                  <td className="py-2 px-3 border-r border-slate-100 font-bold text-slate-900">{st.name}</td>
                                  <td className="py-2 px-2 border-r border-slate-100 text-center">
                                    <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                                      {st.agama || 'Islam'}
                                    </span>
                                  </td>
                                  {cells.map((cell, sIdx) => {
                                    const sc = cell.score;
                                    const isBelow = sc !== null && sc < legerColumns[sIdx].kkm;
                                    return (
                                      <td
                                        key={sIdx}
                                        className={`py-2 px-2 border-r border-slate-100 text-center font-mono font-semibold ${
                                          sc === null
                                            ? 'text-slate-400'
                                            : isBelow
                                            ? 'text-rose-600 font-bold bg-rose-50/30'
                                            : 'text-slate-800'
                                        }`}
                                      >
                                        {cell.exam ? (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setEditScoreModalState({
                                                isOpen: true,
                                                examId: cell.exam!.id,
                                                studentId: st.id,
                                              })
                                            }
                                            className="w-full py-0.5 px-1 rounded hover:bg-amber-100/80 hover:text-amber-900 transition-colors cursor-pointer"
                                            title={`Klik untuk ubah nilai ${legerColumns[sIdx].name} (${st.name})`}
                                          >
                                            {sc === null ? '-' : sc}
                                          </button>
                                        ) : (
                                          <span>{sc === null ? '-' : sc}</span>
                                        )}
                                      </td>
                                    );
                                  })}
                                  <td className="py-2 px-3 border-r border-slate-100 text-center font-mono font-bold bg-indigo-50/30 text-indigo-900">
                                    {validScores.length > 0 ? totalScore : '-'}
                                  </td>
                                  <td className="py-2 px-3 border-r border-slate-100 text-center font-mono font-black bg-indigo-50/30 text-indigo-700">
                                    {avg}
                                  </td>
                                  <td className="py-2 px-3 text-center font-mono font-bold bg-emerald-50/30 text-emerald-800">
                                    {rank ? `#${rank}` : '-'}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                      <PaginationBar
                        compact
                        currentPage={safeLegerPage}
                        totalItems={displayStudents.length}
                        itemsPerPage={legerPerPage}
                        onPageChange={setLegerPage}
                        itemLabel="siswa di leger"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                      <span>* Nilai warna merah menunjukkan nilai di bawah KKM. Export PDF tetap mencakup seluruh siswa 1 kelas.</span>
                      <span>Format standar Leger Nilai Kurikulum Merdeka &amp; K13</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* REKAP & EXPORT PER PAKET UJIAN */}
            {(() => {
              const filteredExportExams = exams.filter(exam =>
                !exportExamSearch.trim() ||
                exam.subject.toLowerCase().includes(exportExamSearch.toLowerCase()) ||
                exam.title.toLowerCase().includes(exportExamSearch.toLowerCase())
              );
              const exportPerPage = 6;
              const safeExportPage = Math.min(exportExamPage, Math.max(1, Math.ceil(filteredExportExams.length / exportPerPage)));
              const pagedExportExams = filteredExportExams.slice((safeExportPage - 1) * exportPerPage, safeExportPage * exportPerPage);

              return (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h4 className="font-bold text-slate-900 text-sm">Unduh Rekap Nilai CSV &amp; Berita Acara Per Paket ({filteredExportExams.length})</h4>
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Cari paket atau mapel..."
                        value={exportExamSearch}
                        onChange={e => {
                          setExportExamSearch(e.target.value);
                          setExportExamPage(1);
                        }}
                        className="pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white w-56 focus:outline-indigo-500"
                      />
                    </div>
                  </div>

                  {exams.length === 0 ? (
                    <div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-500">
                      Belum ada paket ujian aktif. Rekap nilai per paket akan tersedia setelah jadwal ujian resmi dibuat dan dilaksanakan.
                    </div>
                  ) : filteredExportExams.length === 0 ? (
                    <div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-400">
                      Tidak ada paket ujian yang cocok dengan pencarian.
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {pagedExportExams.map(exam => (
                          <div key={exam.id} className="p-5 bg-white border border-slate-200 rounded-xl shadow-xs space-y-4 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1.5">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700">
                                  {formatTargetClassesSummary(exam)}
                                </span>
                                {exam.requiredAgama && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700">
                                    {exam.requiredAgama}
                                  </span>
                                )}
                              </div>
                              <h4 className="font-bold text-slate-900 text-base">{exam.subject}</h4>
                              <span className="text-xs text-slate-500">{exam.title}</span>
                            </div>

                            <div className="space-y-2 pt-3 border-t border-slate-100">
                              <button
                                onClick={() => handleExportCSV(exam)}
                                className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                              >
                                <FileDown className="w-4 h-4" /> Download Rekap Nilai (CSV)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenSections(prev => ({ ...prev, nilai_laporan: true }));
                                  setSelectedDocType('berita_acara');
                                  setSelectedDocExamId(exam.id);
                                  setActiveTab('dokumen_ujian');
                                  showScheduleToast(`Membuka Berita Acara Ujian untuk ${exam.subject}.`);
                                }}
                                className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.99]"
                              >
                                <Printer className="w-4 h-4 text-indigo-600" /> Cetak Berita Acara
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                        <PaginationBar
                          currentPage={safeExportPage}
                          totalItems={filteredExportExams.length}
                          itemsPerPage={exportPerPage}
                          onPageChange={setExportExamPage}
                          itemLabel="paket ujian"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            18B. KONSOL PROKTOR & PENGAWASAN REAL-TIME
           ========================================================================= */}
        {activeTab === 'konsol_proktor' && (
          <ProctorConsole
            initialExamId={
              selectedProctorExamId ||
              exams.find(e => isExamLiveNow(e, adminNowDate))?.id ||
              ongoingExams[0]?.id ||
              exams.find(e => e.examDate === getTodayIsoDate(adminNowDate) && e.status !== 'draft')?.id ||
              exams[0]?.id
            }
            onBackToExams={() => setActiveTab('ujian')}
            onSelectExamChange={setSelectedProctorExamId}
          />
        )}

        {/* =========================================================================
            18C. DOKUMEN ADMINISTRASI UJIAN RESMI
           ========================================================================= */}
        {activeTab === 'dokumen_ujian' && (
          <ExamAdministrationDocs
            initialDocType={selectedDocType}
            initialExamId={selectedDocExamId}
            initialClass={selectedDocClass || undefined}
            onDocTypeChange={setSelectedDocType}
            onExamIdChange={setSelectedDocExamId}
          />
        )}

        {/* =========================================================================
            19. SISTEM: PENGATURAN SISTEM
           ========================================================================= */}
        {activeTab === 'pengaturan_sistem' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pengaturan Sistem & Server CBT</h3>
              <p className="text-xs text-slate-500">Konfigurasi identitas sekolah, server proktor, dan keamanan</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs max-w-4xl space-y-5">
              <h4 className="font-bold text-slate-900 text-sm">Profil Sekolah & Lembaga</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Sekolah</label>
                  <input
                    type="text"
                    value={schoolProfile.name}
                    onChange={e => updateSchoolProfile({ name: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">NPSN</label>
                  <input
                    type="text"
                    value={schoolProfile.npsn}
                    onChange={e => updateSchoolProfile({ npsn: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Alamat Sekolah</label>
                <input
                  type="text"
                  value={schoolProfile.address}
                  onChange={e => updateSchoolProfile({ address: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Tahun Pelajaran</label>
                  <input
                    type="text"
                    value={schoolProfile.academicYear}
                    onChange={e => updateSchoolProfile({ academicYear: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Semester</label>
                  <input
                    type="text"
                    value={schoolProfile.semester}
                    onChange={e => updateSchoolProfile({ semester: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 text-sm mb-3">Keamanan Anti-Cheat & Mode Ujian</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => updateSchoolProfile({ antiCheatMode: 'strict' })}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      schoolProfile.antiCheatMode === 'strict'
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <div className="font-bold text-xs">Mode Ketat (Strict Lock)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Kunci layar langsung jika siswa pindah tab lebih dari 2x.
                    </div>
                  </button>

                  <button
                    onClick={() => updateSchoolProfile({ antiCheatMode: 'relaxed' })}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      schoolProfile.antiCheatMode === 'relaxed'
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <div className="font-bold text-xs">Mode Fleksibel (Relaxed)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Catat log peringatan tanpa mengunci layar secara otomatis.
                    </div>
                  </button>
                </div>
              </div>

              {/* Sensor Audio Mikrofon & Deteksi Bisikan Ujian */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-indigo-600" />
                      <span>Sensor Audio & Deteksi Bisikan Siswa</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Gunakan mikrofon perangkat peserta untuk mendeteksi percakapan dan bisikan (300Hz - 3400Hz) secara otomatis selama ujian.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(!schoolProfile.audioProctoringEnabled, schoolProfile.audioSensitivity || 'medium')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${
                      schoolProfile.audioProctoringEnabled
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-slate-100 text-slate-600 border-slate-300'
                    }`}
                  >
                    {schoolProfile.audioProctoringEnabled ? <Mic className="w-3.5 h-3.5 text-emerald-600" /> : <MicOff className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{schoolProfile.audioProctoringEnabled ? 'Aktif' : 'Nonaktif'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'low')}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      schoolProfile.audioSensitivity === 'low'
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs">Sensitivitas Rendah (62 dB)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Hanya mendeteksi percakapan keras / kegaduhan vokal.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'medium')}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      schoolProfile.audioSensitivity === 'medium' || !schoolProfile.audioSensitivity
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs">Sensitivitas Sedang (48 dB)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Rekomendasi Lab: mendeteksi bisikan dan gumaman peserta.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateAudioProctoringSettings(true, 'high')}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      schoolProfile.audioSensitivity === 'high'
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs">Sensitivitas Tinggi (38 dB)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Sangat ketat: mendeteksi desas-desus atau bisikan lirih.
                    </div>
                  </button>
                </div>
              </div>

              {/* Pusat Keamanan & Reset Password (Admin & Siswa) */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">Keamanan & Reset Password (Admin & Siswa)</h5>
                    <p className="text-[11px] text-slate-500">Kelola kata sandi akun Admin dan pemulihan massal akun siswa</p>
                  </div>
                </div>

                {adminSettingsMsg && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                      adminSettingsMsg.type === 'success'
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border border-rose-200 text-rose-800'
                    }`}
                  >
                    {adminSettingsMsg.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                    )}
                    <span>{adminSettingsMsg.text}</span>
                  </div>
                )}

                {/* Sub 1: Form Ganti Password Admin */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h6 className="font-bold text-xs text-slate-900">Ubah / Reset Password Akun Admin</h6>
                      <p className="text-[11px] text-slate-500">Akun login saat ini: <strong className="font-mono text-indigo-700">admin</strong></p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const res = resetAdminPassword('admin123', 'admin123');
                        if (res.success) {
                          setAdminSettingsMsg({ type: 'success', text: 'Password Admin berhasil dikembalikan ke default: admin123' });
                          showScheduleToast('Password Admin direset ke default: admin123');
                        }
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                    >
                      Reset Admin ke Default (admin123)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Sandi Saat Ini / Master Key
                      </label>
                      <input
                        type="password"
                        placeholder="admin123 / 123456"
                        value={adminSettingsPass.oldOrKey}
                        onChange={e => setAdminSettingsPass(prev => ({ ...prev, oldOrKey: e.target.value }))}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Password Baru Admin
                      </label>
                      <input
                        type="password"
                        placeholder="Minimal 5 karakter"
                        value={adminSettingsPass.newPass}
                        onChange={e => setAdminSettingsPass(prev => ({ ...prev, newPass: e.target.value }))}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Ulangi Password Baru
                      </label>
                      <input
                        type="password"
                        placeholder="Konfirmasi password"
                        value={adminSettingsPass.confirmPass}
                        onChange={e => setAdminSettingsPass(prev => ({ ...prev, confirmPass: e.target.value }))}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAdminSettingsMsg(null);
                        if (!adminSettingsPass.oldOrKey.trim()) {
                          setAdminSettingsMsg({ type: 'error', text: 'Masukkan password lama atau Master Key (123456 / admin123).' });
                          return;
                        }
                        if (adminSettingsPass.newPass.length < 5) {
                          setAdminSettingsMsg({ type: 'error', text: 'Password baru Admin minimal harus 5 karakter.' });
                          return;
                        }
                        if (adminSettingsPass.newPass !== adminSettingsPass.confirmPass) {
                          setAdminSettingsMsg({ type: 'error', text: 'Konfirmasi password baru tidak cocok.' });
                          return;
                        }
                        const res = resetAdminPassword(adminSettingsPass.oldOrKey, adminSettingsPass.newPass);
                        if (res.success) {
                          setAdminSettingsMsg({ type: 'success', text: res.message });
                          setAdminSettingsPass({ oldOrKey: '', newPass: '', confirmPass: '' });
                          showScheduleToast(res.message);
                        } else {
                          setAdminSettingsMsg({ type: 'error', text: res.message });
                        }
                      }}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer"
                    >
                      Simpan Password Baru Admin
                    </button>
                  </div>
                </div>

                {/* Sub 2: Reset Massal Password Siswa */}
                <div className="p-4 bg-amber-50/60 border border-amber-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h6 className="font-bold text-xs text-amber-950">Reset Massal Seluruh Password Siswa</h6>
                    <p className="text-[11px] text-amber-800/90 mt-0.5">
                      Kembalikan password seluruh siswa terdaftar kembali ke standar: <strong className="font-mono font-bold">siswa123</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsBatchResetModalOpen(true)}
                    className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Reset Semua Siswa ke siswa123</span>
                  </button>
                </div>
              </div>

              {/* Reset Pengerjaan Siswa & Hapus Jadwal Kemarin (Jadwal Hari Ini & Mendatang Aman) */}
              {(() => {
                const todayIso = getTodayIsoDate();
                const pastExamsCount = exams.filter(
                  e => Boolean(e.examDate && /^\d{4}-\d{2}-\d{2}$/.test(e.examDate) && e.examDate < todayIso)
                ).length;
                const activeOrUpcomingCount = exams.length - pastExamsCount;
                return (
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <RotateCcw className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-900 text-xs">Reset Pengerjaan Siswa &amp; Hapus Jadwal Kemarin</h5>
                        <p className="text-[11px] text-slate-500">
                          Hapus seluruh sesi pengerjaan/nilai siswa (di perangkat &amp; Firestore) serta jadwal ujian yang sudah lewat (&lt; {todayIso}), tanpa menghapus jadwal hari ini &amp; berikutnya.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-amber-50/60 border border-amber-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-[11px] text-amber-950 space-y-0.5">
                        <div>
                          <strong>{examSessions.length}</strong> sesi pengerjaan siswa akan direset &amp;{' '}
                          <strong>{pastExamsCount}</strong> jadwal kemarin akan dihapus.
                        </div>
                        <div className="text-emerald-800 font-semibold">
                          {activeOrUpcomingCount} jadwal hari ini/mendatang &amp; {students.length} akun siswa tetap aman.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsResetAttemptsModalOpen(true)}
                        className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Pengerjaan &amp; Jadwal Kemarin</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Bersihkan / Kosongkan Data Uji Coba (Siap Pakai Sekolah) */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">Bersihkan / Kosongkan Data Uji Coba (Siap Pakai Sekolah)</h5>
                    <p className="text-[11px] text-slate-500">Hapus seluruh jadwal, soal, sesi ujian, nilai & log simulasi baik di perangkat maupun Cloud Firestore tanpa menghapus data siswa & guru.</p>
                  </div>
                </div>

                <div className="p-4 bg-rose-50/60 border border-rose-200/80 rounded-xl space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="p-2.5 bg-white rounded-lg border border-rose-100">
                      <div className="text-base font-black text-slate-800">{exams.length}</div>
                      <div className="text-[10px] font-semibold text-slate-500">Jadwal Ujian</div>
                    </div>
                    <div className="p-2.5 bg-white rounded-lg border border-rose-100">
                      <div className="text-base font-black text-slate-800">{examSessions.length}</div>
                      <div className="text-[10px] font-semibold text-slate-500">Sesi Peserta</div>
                    </div>
                    <div className="p-2.5 bg-white rounded-lg border border-rose-100">
                      <div className="text-base font-black text-slate-800">{disciplineNotes.length}</div>
                      <div className="text-[10px] font-semibold text-slate-500">Catatan Pengawas</div>
                    </div>
                    <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="text-base font-black text-emerald-700">{students.length}</div>
                      <div className="text-[10px] font-semibold text-emerald-700">Siswa Tetap Aman</div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-rose-900/90 leading-relaxed">
                      <strong>100% Aman untuk Data Master:</strong> {students.length} data siswa resmi beserta password unik, akun Admin & Guru, 28 kelas, mata pelajaran, dan profil sekolah tetap tersimpan utuh.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsClearTrialModalOpen(true)}
                      className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Kosongkan Data Uji Coba Sekarang</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Rilis Online (Vercel Gratis) & Panduan APK / Exambro Sekolah */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">Rilis Online (Vercel Gratis) & Panduan APK / Exambro Android</h5>
                    <p className="text-[11px] text-slate-500">Sistem sudah dikonfigurasi untuk Vercel (`vercel.json`), PWA Offline, dan pembungkusan APK / Exambro siswa.</p>
                  </div>
                </div>

                {/* Checklist Kesiapan Sekolah */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                    <div className="text-[10px] font-semibold text-emerald-700">Data Uji Coba</div>
                    <div className="text-xs font-bold text-emerald-950 mt-0.5">
                      {exams.length === 0 ? 'Bersih (0 Uji Coba)' : `${exams.length} Jadwal Aktif`}
                    </div>
                  </div>
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                    <div className="text-[10px] font-semibold text-emerald-700">Peserta Resmi</div>
                    <div className="text-xs font-bold text-emerald-950 mt-0.5">{students.length} Siswa Siap</div>
                  </div>
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                    <div className="text-[10px] font-semibold text-emerald-700">Konfigurasi Vercel</div>
                    <div className="text-xs font-bold text-emerald-950 mt-0.5">vercel.json & Build Siap</div>
                  </div>
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                    <div className="text-[10px] font-semibold text-emerald-700">Standar APK / PWA</div>
                    <div className="text-xs font-bold text-emerald-950 mt-0.5">PNG 192/512 & SW Siap</div>
                  </div>
                </div>

                {/* URL Ujian Sekolah untuk Exambro & PWABuilder */}
                <div className="p-4 bg-indigo-50/60 border border-indigo-200/80 rounded-xl space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-indigo-950 mb-1">
                      URL Ujian Sekolah (untuk Exambro Siswa & Pembuatan APK)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={deployUrlInput}
                        onChange={e => setDeployUrlInput(e.target.value)}
                        placeholder="https://ujian-sekolah.vercel.app"
                        className="flex-1 px-3 py-2 text-xs font-mono bg-white border border-indigo-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(deployUrlInput);
                            setCopiedDeployUrl(true);
                            setTimeout(() => setCopiedDeployUrl(false), 2000);
                          }
                        }}
                        className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                      >
                        {copiedDeployUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedDeployUrl ? 'Tersalin!' : 'Salin URL'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            setDeployUrlInput(window.location.origin);
                          }
                        }}
                        className="px-3 py-2 bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                      >
                        Pakai URL Saat Ini
                      </button>
                    </div>
                  </div>

                  {/* 2 Kolom Panduan: Vercel & Android Exambro/APK */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                        <Server className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Langkah 1: Deploy Gratis ke Vercel</span>
                      </div>
                      <ol className="text-[11px] text-slate-600 space-y-1.5 list-decimal pl-4 leading-relaxed">
                        <li>Upload/sinkronkan proyek ini ke GitHub Anda (atau jalankan <code className="font-mono bg-slate-100 px-1 rounded">npx vercel --prod</code>).</li>
                        <li>Buka <strong>vercel.com/new</strong> lalu Import repositori (otomatis terdeteksi sebagai <strong>Vite</strong> dengan output <code className="font-mono bg-slate-100 px-1 rounded">dist</code>).</li>
                        <li>Setelah muncul link <code className="font-mono bg-slate-100 px-1 rounded">https://...vercel.app</code>, masukkan link tersebut ke kolom URL di atas.</li>
                        <li>Buka <strong>Firebase Console → Authentication → Settings → Authorized domains</strong>, tambahkan domain Vercel Anda agar akses selalu aman.</li>
                      </ol>
                      <div className="pt-1">
                        <a
                          href="https://vercel.com/new"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-[11px] transition-colors"
                        >
                          Buka Vercel Dashboard <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                        <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Langkah 2: Jalankan di HP Siswa (Exambro / APK)</span>
                      </div>
                      <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                        <li>
                          <strong>Opsi A — APK Kiosk Sekolah (Auto Pinning + Anti-Screenshot):</strong> Unduh proyek Android Kiosk siap build (memakai <code className="font-mono bg-slate-100 px-1 rounded">startLockTask</code> pinning, kembali ke layar kunci bila dilepas, blokir screenshot <code className="font-mono bg-slate-100 px-1 rounded">FLAG_SECURE</code>, anti-copas, PIN keluar <code className="font-mono bg-slate-100 px-1 rounded">123456</code>). Upload ke GitHub baru → otomatis jadi file <code className="font-mono bg-slate-100 px-1 rounded">.apk</code> di tab <em>Actions</em>.
                        </li>
                        <li>
                          <strong>Opsi B — Exambro Play Store:</strong> Instal <em>Exambro</em> gratis di Play Store dan masukkan URL <code className="font-mono bg-slate-100 px-1 rounded">ujian-sekolah.vercel.app</code>.
                        </li>
                        <li>
                          <strong>Opsi C — APK TWA (PWABuilder):</strong> Gunakan <strong>pwabuilder.com</strong> + file <code className="font-mono bg-slate-100 px-1 rounded">assetlinks.json</code> (sudah terpasang).
                        </li>
                      </ul>
                      <div className="pt-1 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleSafeZipDownload('/android-kiosk.zip', 'android-kiosk-smpn1.zip')}
                          disabled={downloadingZipPath === '/android-kiosk.zip'}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          {downloadingZipPath === '/android-kiosk.zip'
                            ? 'Mengunduh ZIP...'
                            : 'Unduh Proyek APK Kiosk (.zip)'}
                        </button>
                        <a
                          href="https://www.pwabuilder.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[11px] transition-colors"
                        >
                          Buka PWABuilder <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      {zipDownloadError && (
                        <p className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5 mt-2">
                          {zipDownloadError}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Alternatif Paket Offline / Netlify Drop */}
                <div className="p-4 bg-emerald-50/50 border border-emerald-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h6 className="font-bold text-xs text-emerald-950">Alternatif Hosting Instan / Server Wi-Fi Lokal (`dist.zip`)</h6>
                    <p className="text-[11px] text-emerald-800/90 mt-0.5">
                      Unduh bundel statis siap pakai untuk diunggah ke Netlify Drop atau server lokal ruang lab sekolah.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSafeZipDownload('/dist.zip', 'dist.zip')}
                      disabled={downloadingZipPath === '/dist.zip'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      {downloadingZipPath === '/dist.zip' ? 'Mengunduh...' : 'Unduh dist.zip'}
                    </button>
                    <a
                      href="https://app.netlify.com/drop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 font-medium text-xs transition-colors"
                    >
                      Buka Netlify Drop <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODALS */}
      <AddStudentModal isOpen={isAddStudentOpen} onClose={() => setIsAddStudentOpen(false)} />
      <AddClassModal isOpen={isAddClassOpen} onClose={() => setIsAddClassOpen(false)} />
      <AddSubjectModal isOpen={isAddSubjectOpen} onClose={() => setIsAddSubjectOpen(false)} />
      <AddUserModal
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        defaultRole={addUserDefaultRole}
      />
      <StudentCardModal student={cardModalStudent} onClose={() => setCardModalStudent(null)} />
      <ExamScheduleModal
        isOpen={isExamScheduleModalOpen}
        onClose={() => {
          setIsExamScheduleModalOpen(false);
          setEditingExamSchedule(null);
        }}
        examToEdit={editingExamSchedule}
      />
      <StudentAnswerDetailModal
        session={selectedSessionDetail}
        exam={exams.find(e => e.id === selectedSessionDetail?.examId) || exams[0]}
        questions={
          selectedSessionDetail?.examId && questions[selectedSessionDetail.examId]
            ? questions[selectedSessionDetail.examId]
            : []
        }
        onClose={() => setSelectedSessionDetail(null)}
        onEditScore={ses => {
          setSelectedSessionDetail(null);
          setEditScoreModalState({
            isOpen: true,
            examId: ses.examId,
            studentId: ses.studentId,
          });
        }}
      />
      <EditScoreModal
        isOpen={editScoreModalState.isOpen}
        exams={exams}
        students={students}
        examSessions={examSessions}
        initialExamId={editScoreModalState.examId}
        initialStudentId={editScoreModalState.studentId}
        onClose={() => setEditScoreModalState({ isOpen: false })}
        onSave={async params => {
          const res = await updateStudentScore(params);
          if (res.success) {
            showScheduleToast(res.message);
          }
          return res;
        }}
      />
      <ImportStudentsBulkModal
        isOpen={isImportBulkOpen}
        onClose={() => setIsImportBulkOpen(false)}
      />
      <QuestionEditorModal
        isOpen={isQuestionEditorOpen}
        onClose={() => {
          setIsQuestionEditorOpen(false);
          setEditingQuestion(null);
        }}
        examId={questionEditorExamId}
        initialQuestion={editingQuestion}
      />

      {/* MODAL KONFIRMASI HAPUS SINGLE JADWAL */}
      {examToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-md my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] overflow-y-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Hapus Jadwal Ujian</h3>
                <p className="text-xs text-slate-500">Konfirmasi penghapusan jadwal & paket soal</p>
              </div>
            </div>

            <div className="p-3.5 bg-rose-50/70 border border-rose-200 rounded-xl mb-4 text-xs space-y-1.5">
              <div className="font-bold text-rose-900 text-sm">
                {examToDelete.title}
              </div>
              <div className="text-rose-700 flex flex-wrap gap-2 text-[11px]">
                <span>Mapel: <strong>{examToDelete.subject}</strong></span>
                <span>•</span>
                <span>Tingkat: <strong>{examToDelete.gradeLevel}</strong></span>
                <span>•</span>
                <span>Waktu: <strong>{examToDelete.startTime} - {examToDelete.endTime}</strong></span>
              </div>
            </div>

            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              Apakah Anda yakin ingin menghapus jadwal ujian ini? Paket soal dan seluruh sesi pengerjaan ujian ini akan dihapus dari daftar. Tindakan ini tidak dapat dibatalkan.
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setExamToDelete(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDeleteSingleExam}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Ya, Hapus Jadwal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS MASSAL JADWAL (PTS, US, BULK, DLL) */}
      {bulkDeleteConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden">
            <div className="flex items-center gap-3 mb-4 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{bulkDeleteConfig.title}</h3>
                <p className="text-xs text-slate-500">Penghapusan beberapa jadwal sekaligus</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 mb-3 leading-relaxed shrink-0">
              {bulkDeleteConfig.description}
            </p>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex-1 overflow-y-auto mb-5 space-y-1.5 min-h-[100px] max-h-48">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Daftar Jadwal yang Akan Dihapus ({bulkDeleteConfig.examIds.length}):
              </div>
              {exams
                .filter(e => bulkDeleteConfig.examIds.includes(e.id))
                .map((exam, idx) => (
                  <div key={exam.id} className="text-xs flex items-center justify-between text-slate-700 py-0.5 border-b border-slate-100 last:border-b-0">
                    <span className="truncate pr-2 font-medium">{idx + 1}. {exam.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded font-semibold shrink-0">
                      {exam.examCategory || 'UMUM'}
                    </span>
                  </div>
                ))}
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setBulkDeleteConfig(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmBulkDeleteExams}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Ya, Hapus Semua ({bulkDeleteConfig.examIds.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI KOSONGKAN DATA UJI COBA */}
      {isClearTrialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-md my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden">
            <div className="flex items-start gap-3.5 mb-4 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900">Kosongkan Seluruh Data Uji Coba?</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Tindakan ini akan menghapus seluruh jadwal ujian ({exams.length}), bank soal, sesi ujian ({examSessions.length}), nilai hasil uji coba, catatan pengawas ({disciplineNotes.length}), serta cache lokal & Firestore Cloud.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl mb-5 text-xs text-emerald-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                Data Master Sekolah 100% Tetap Aman:
              </p>
              <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-emerald-800">
                <li><strong>{students.length} Siswa Resmi</strong> & password unik masing-masing tetap utuh (status direset ke offline)</li>
                <li>Akun Admin, Guru, 28 Kelas, Mata Pelajaran & Profil Sekolah tidak dihapus</li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={isClearingTrialData}
                onClick={() => setIsClearTrialModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isClearingTrialData}
                onClick={async () => {
                  setIsClearingTrialData(true);
                  try {
                    const res = await clearTrialData();
                    setSelectedExamIds([]);
                    setSelectedProctorExamId('');
                    setSelectedExamResultId('');
                    setSelectedDocExamId('');
                    setIsClearTrialModalOpen(false);
                    showScheduleToast(res.message);
                  } finally {
                    setIsClearingTrialData(false);
                  }
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5 disabled:opacity-60"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isClearingTrialData ? 'Membersihkan...' : 'Ya, Kosongkan Data Uji Coba'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI RESET PENGERJAAN SISWA & HAPUS JADWAL KEMARIN */}
      {isResetAttemptsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-md my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden">
            <div className="flex items-start gap-3.5 mb-4 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900">Reset Pengerjaan Siswa &amp; Hapus Jadwal Kemarin?</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Semua riwayat pengerjaan siswa ({examSessions.length} sesi, nilai uji coba, dan catatan pengawas) akan dikosongkan dan jadwal yang sudah lewat akan dihapus dari perangkat maupun Cloud Firestore.
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl mb-5 text-xs text-emerald-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                Jadwal Hari Ini &amp; Data Master Tetap Aman:
              </p>
              <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-emerald-800">
                <li>Jadwal ujian hari ini ({getTodayIsoDate()}) &amp; hari-hari berikutnya beserta soalnya tetap aktif</li>
                <li>{students.length} siswa resmi, password unik, guru, kelas &amp; mapel tidak ikut terhapus</li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={isResettingAttempts}
                onClick={() => setIsResetAttemptsModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isResettingAttempts}
                onClick={async () => {
                  setIsResettingAttempts(true);
                  try {
                    const res = await resetStudentAttemptsAndPastSchedules();
                    setSelectedProctorExamId('');
                    setSelectedExamResultId('');
                    setIsResetAttemptsModalOpen(false);
                    showScheduleToast(res.message);
                  } finally {
                    setIsResettingAttempts(false);
                  }
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5 disabled:opacity-60"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isResettingAttempts ? 'Mereset...' : 'Ya, Reset & Hapus Jadwal Kemarin'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RESET PASSWORD PENGGUNA (SISWA / GURU / ADMIN) */}
      {userToResetPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-md my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Reset Password Pengguna</h3>
                  <p className="text-xs text-slate-500">
                    Peran: <span className="font-semibold uppercase text-indigo-700">{userToResetPassword.role}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUserToResetPassword(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto space-y-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Lengkap:</span>
                  <span className="font-bold text-slate-900">{userToResetPassword.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Username Login:</span>
                  <span className="font-mono font-bold text-indigo-700">{userToResetPassword.username}</span>
                </div>
                {userToResetPassword.nisn && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">No. NISN:</span>
                    <span className="font-mono text-slate-700">{userToResetPassword.nisn}</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Password Baru:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newPasswordInput}
                    onChange={e => setNewPasswordInput(e.target.value)}
                    placeholder="Masukkan password baru"
                    className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-lg outline-none font-mono focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setNewPasswordInput(
                        userToResetPassword.role === 'admin'
                          ? 'admin123'
                          : userToResetPassword.role === 'guru'
                          ? 'guru123'
                          : 'siswa123'
                      );
                    }}
                    className="px-2.5 py-2 text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg shrink-0 cursor-pointer"
                    title="Kembalikan ke password default"
                  >
                    Default
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Default standar:{' '}
                  <span className="font-mono font-bold text-slate-600">
                    {userToResetPassword.role === 'admin'
                      ? 'admin123'
                      : userToResetPassword.role === 'guru'
                      ? 'guru123'
                      : 'siswa123'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100 shrink-0">
              <button
                type="button"
                onClick={() => setUserToResetPassword(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  const pass = newPasswordInput.trim() || (userToResetPassword.role === 'admin' ? 'admin123' : userToResetPassword.role === 'guru' ? 'guru123' : 'siswa123');
                  const res = resetUserPasswordDirect(userToResetPassword.id, pass);
                  showScheduleToast(res.message);
                  setUserToResetPassword(null);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                Simpan & Reset Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI RESET MASSAL SISWA */}
      {isBatchResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="relative w-full max-w-md my-auto bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden">
            <div className="flex items-center gap-3 mb-4 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Reset Semua Password Siswa</h3>
                <p className="text-xs text-slate-500">Konfirmasi pemulihan massal kata sandi</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Tindakan ini akan mereset password <strong>seluruh peserta ujian (siswa)</strong> yang terdaftar kembali ke password standar bawaan:{' '}
              <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                siswa123
              </span>
              .
            </p>

            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 mb-5">
              Siswa dapat langsung login menggunakan NISN atau Username masing-masing dengan password <code>siswa123</code>.
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsBatchResetModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  const res = batchResetAllStudentsPassword('siswa123');
                  showScheduleToast(res.message);
                  setIsBatchResetModalOpen(false);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5" />
                Ya, Reset Semua Siswa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL INTERAKTIF: DAFTAR SIAPA SAJA YANG MENGERJAKAN, TERKUNCI, MENGUMPULKAN, BELUM MULAI */}
      {statusListModal && statusListModal.isOpen && (() => {
        const currentFilter = statusListModal.filterType;
        const filteredList = studentStatusData.filter(item => {
          // Status filter
          if (currentFilter !== 'all' && item.statusKey !== currentFilter) return false;

          // Class filter
          if (statusModalClass !== 'ALL' && item.student.kelas !== statusModalClass) return false;

          // Search query
          if (statusModalSearch.trim()) {
            const q = statusModalSearch.toLowerCase();
            const matchName = item.student.name.toLowerCase().includes(q);
            const matchNisn = item.student.nisn ? item.student.nisn.includes(q) : false;
            const matchClass = item.student.kelas ? item.student.kelas.toLowerCase().includes(q) : false;
            if (!matchName && !matchNisn && !matchClass) return false;
          }

          return true;
        });

        const perPage = 20;
        const totalPages = Math.max(1, Math.ceil(filteredList.length / perPage));
        const page = Math.min(statusModalPage, totalPages);
        const startIndex = (page - 1) * perPage;
        const paginatedList = filteredList.slice(startIndex, startIndex + perPage);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200">
            <div className="relative w-full max-w-4xl my-auto bg-white rounded-2xl max-h-[calc(100vh-2rem)] sm:max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
              {/* Header Modal */}
              <div className="shrink-0 p-4 sm:p-5 border-b border-slate-200 flex items-start justify-between bg-slate-50/80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <span>{statusListModal.title}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {filteredList.length} Siswa
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{statusListModal.description}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStatusListModal(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Tab Switcher within Modal */}
              <div className="shrink-0 px-4 sm:px-5 pt-2.5 sm:pt-3 border-b border-slate-200 bg-white flex items-center gap-1.5 overflow-x-auto text-xs scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'all', title: 'Daftar Seluruh Peserta Ujian', description: 'Monitoring seluruh peserta ujian dari semua status kehadiran.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    currentFilter === 'all'
                      ? 'border-indigo-600 text-indigo-700 bg-indigo-50/40'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Semua ({students.length})
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'in_progress', title: 'Daftar Siswa Sedang Mengerjakan', description: 'Peserta yang sedang aktif mengerjakan soal di ruang kelas/lab ujian CBT.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    currentFilter === 'in_progress'
                      ? 'border-emerald-600 text-emerald-800 bg-emerald-50/50'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Sedang Mengerjakan ({inProgressStudentsCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'blocked', title: 'Daftar Siswa Terkunci (Pelanggaran / Pindah Tab)', description: 'Siswa yang terkunci karena keluar aplikasi atau batas peringatan.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    currentFilter === 'blocked'
                      ? 'border-rose-600 text-rose-800 bg-rose-50/50'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Terkunci ({blockedStudentsCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'submitted', title: 'Daftar Siswa Sudah Mengumpulkan (Selesai)', description: 'Peserta yang telah mengumpulkan lembar jawaban.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    currentFilter === 'submitted'
                      ? 'border-blue-600 text-blue-800 bg-blue-50/50'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Mengumpulkan ({submittedStudentsCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'not_started', title: 'Daftar Siswa Belum Memulai Ujian', description: 'Siswa yang belum login atau belum memasukkan token ujian.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    currentFilter === 'not_started'
                      ? 'border-slate-600 text-slate-900 bg-slate-100/60'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Belum Mulai ({notStartedStudentsCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStatusModalPage(1);
                    setStatusListModal(prev => prev ? { ...prev, filterType: 'special', title: 'Daftar Siswa Ujian Tertulis, Sakit, Izin, & Absen', description: 'Peserta ujian metode kertas manual atau izin khusus.' } : null);
                  }}
                  className={`px-3 py-2 rounded-t-lg font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    currentFilter === 'special'
                      ? 'border-purple-600 text-purple-800 bg-purple-50/50'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-purple-600" />
                  <span>Tertulis / Izin ({specialStudentsCount})</span>
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className="p-4 bg-slate-50/60 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari nama, NISN, atau kelas..."
                      value={statusModalSearch}
                      onChange={e => {
                        setStatusModalSearch(e.target.value);
                        setStatusModalPage(1);
                      }}
                      className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg w-56 sm:w-64 bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <select
                    value={statusModalClass}
                    onChange={e => {
                      setStatusModalClass(e.target.value);
                      setStatusModalPage(1);
                    }}
                    className="py-1.5 px-3 text-xs border border-slate-300 rounded-lg bg-white font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="ALL">Semua Ruang Kelas ({classes.length})</option>
                    {classes.map(c => (
                      <option key={c.id} value={c.name}>
                        Kelas {c.name} ({c.tingkat})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-slate-500 text-[11px] font-mono">
                  Menampilkan <strong className="text-slate-800">{paginatedList.length}</strong> dari <strong className="text-slate-800">{filteredList.length}</strong> siswa
                </div>
              </div>

              {/* Table List */}
              <div className="overflow-y-auto overflow-x-auto flex-1 min-h-0 p-0">
                <table className="w-full text-left text-xs border-collapse min-w-[650px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 sticky top-0 z-10">
                    <tr>
                      <th className="py-2.5 px-3 text-center w-10">No</th>
                      <th className="py-2.5 px-3">Nama Siswa & NISN</th>
                      <th className="py-2.5 px-3">Ruang Kelas</th>
                      <th className="py-2.5 px-3">Status Ujian</th>
                      <th className="py-2.5 px-3">Waktu / Nilai</th>
                      <th className="py-2.5 px-3">Pelanggaran</th>
                      <th className="py-2.5 px-3 text-right">Aksi Langsung</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginatedList.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-slate-400">
                          Tidak ada siswa yang sesuai dengan filter atau pencarian ini.
                        </td>
                      </tr>
                    ) : (
                      paginatedList.map((item, idx) => {
                        const { student, session, statusKey, statusLabel, statusBadge } = item;
                        const isBlocked = statusKey === 'blocked';
                        const isInProgress = statusKey === 'in_progress';
                        const isSubmitted = statusKey === 'submitted';

                        const minsLeft = session ? Math.floor(session.remainingSeconds / 60) : 0;

                        return (
                          <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-2.5 px-3 text-center font-mono text-slate-400">
                              {startIndex + idx + 1}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-bold text-slate-900">{student.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono">
                                NISN: {student.nisn || '-'} · User: {student.username}
                              </div>
                            </td>
                            <td className="py-2.5 px-3">
                              <span className="font-semibold text-slate-700">Kelas {student.kelas}</span>
                              <span className="block text-[10px] text-slate-400">{student.ruangUjian || `Ruang Kelas ${student.kelas}`}</span>
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusBadge}`}>
                                {isBlocked && <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />}
                                {isInProgress && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />}
                                {isSubmitted && <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0" />}
                                <span>{statusLabel}</span>
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-mono">
                              {isInProgress ? (
                                <span className="text-emerald-700 font-bold">Sisa {minsLeft}m</span>
                              ) : hasValidSessionScore(session) ? (
                                <span className="text-indigo-700 font-bold">Skor: {session!.score}</span>
                              ) : (
                                <span className="text-slate-400">-</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[11px]">
                              {session && session.violationsCount > 0 ? (
                                <span className="text-rose-600 font-bold">{session.violationsCount}x tab blur</span>
                              ) : (
                                <span className="text-slate-400">0x tab</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {isBlocked && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      unlockStudent(student.id);
                                      showScheduleToast(`Akun siswa ${student.name} berhasil dibuka kuncinya.`);
                                    }}
                                    className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                                    title="Buka kunci agar siswa dapat melanjutkan ujian"
                                  >
                                    <Unlock className="w-3 h-3" />
                                    <span>Buka Kunci</span>
                                  </button>
                                )}

                                {isInProgress && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        extendStudentTime(student.id, 10);
                                        showScheduleToast(`Waktu ujian ${student.name} ditambah +10 menit.`);
                                      }}
                                      className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded text-[11px] font-bold border border-indigo-200 cursor-pointer"
                                      title="Tambah 10 menit pengerjaan"
                                    >
                                      +10m
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        forceSubmitStudentSession(student.id);
                                        showScheduleToast(`Sesi ujian ${student.name} dikumpulkan.`);
                                      }}
                                      className="px-2 py-1 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 rounded text-[11px] font-semibold border border-slate-200 cursor-pointer"
                                      title="Kumpulkan lembar jawaban paksa"
                                    >
                                      Kumpulkan
                                    </button>
                                  </>
                                )}

                                <button
                                  type="button"
                                  onClick={() => {
                                    setStatusAttendanceEditingStudent(student);
                                    setStatusAttendanceChoice(
                                      session?.attendanceStatus || (session && session.status !== 'not_started' ? 'cbt' : 'tertulis')
                                    );
                                    setStatusAttendanceScore(session?.score ?? 75);
                                    setStatusAttendanceNotes(session?.attendanceNotes || '');
                                  }}
                                  className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                                    !session || session.status === 'not_started'
                                      ? 'bg-purple-600 hover:bg-purple-700 text-white font-bold'
                                      : 'bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600'
                                  }`}
                                  title="Ubah Status (Tertulis / Sakit / Izin / Absen)"
                                >
                                  <Edit2 className="w-3 h-3" />
                                  <span>{!session || session.status === 'not_started' ? 'Tertulis / Status' : 'Status'}</span>
                                </button>

                                {session && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      resetStudentSession(student.id, session?.id);
                                      showScheduleToast(`Sesi siswa ${student.name} berhasil direset.`);
                                    }}
                                    className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded cursor-pointer"
                                    title="Reset sesi ujian"
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Modal Pagination Footer */}
              <div className="bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pr-4">
                <div className="flex-1 min-w-0">
                  <PaginationBar
                    compact
                    className="border-t-0 bg-transparent"
                    currentPage={page}
                    totalItems={filteredList.length}
                    itemsPerPage={perPage}
                    onPageChange={setStatusModalPage}
                    itemLabel="siswa"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStatusListModal(null)}
                  className="mb-3 sm:mb-0 ml-4 sm:ml-0 px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 cursor-pointer shrink-0 self-end sm:self-center"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL EDIT STATUS KEHADIRAN & UJIAN TERTULIS */}
      <AttendanceStatusModal
        isOpen={Boolean(statusAttendanceEditingStudent)}
        student={statusAttendanceEditingStudent}
        initialChoice={statusAttendanceChoice}
        initialScore={statusAttendanceScore}
        initialNotes={statusAttendanceNotes}
        exams={exams}
        onClose={() => setStatusAttendanceEditingStudent(null)}
        onSave={(choice, score, notes, targetExamId) => {
          if (statusAttendanceEditingStudent) {
            updateStudentAttendance(
              statusAttendanceEditingStudent.id,
              choice,
              score,
              notes,
              targetExamId
            );
            showScheduleToast(`Status kehadiran siswa ${statusAttendanceEditingStudent.name} berhasil diperbarui.`);
            setStatusAttendanceEditingStudent(null);
          }
        }}
      />

      {/* TOAST NOTIFIKASI */}
      {scheduleToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2.5 text-xs font-medium animate-in slide-in-from-bottom-2 fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{scheduleToast}</span>
          <button
            type="button"
            onClick={() => setScheduleToast(null)}
            className="ml-2 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
