import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  Role,
  User,
  Exam,
  Question,
  ExamSession,
  SchoolProfile,
  Announcement,
  StudentDisciplineNote,
  StudentSubjectGrade,
  ClassItem,
  SubjectItem,
  ExamTypeCategory,
  ProctorBroadcastMessage,
  AttendanceStatus,
  AppTheme,
  AudioMinuteLog,
  ProgressCheckpointLog,
} from '../types/cbt';
import {
  INITIAL_USERS,
  INITIAL_EXAM_SESSIONS,
  INITIAL_SCHOOL_PROFILE,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CLASSES,
  INITIAL_SUBJECTS,
  INITIAL_EXAM_TYPES,
} from '../data/mockData';
import { OFFICIAL_STUDENTS_LIST } from '../data/officialStudentsData';
import { hasValidSessionScore } from '../utils/scoreUtils';
import {
  PPKN_VII_EXAM_ID,
  PPKN_VII_SCORE_BY_STUDENT_ID,
  buildImportedPpknViiSessions,
  buildImportedPpknViiGradeEntry,
} from '../data/ppknViiScoresImport';
import {
  PPKN_VIII_EXAM_ID,
  PPKN_VIII_SCORE_BY_STUDENT_ID,
  buildImportedPpknViiiSessions,
  buildImportedPpknViiiGradeEntry,
} from '../data/ppknViiiScoresImport';
import {
  MAT_IX_EXAM_ID,
  MAT_IX_AUTHORITATIVE_STUDENT_IDS,
  MAT_IX_SCORE_BY_STUDENT_ID,
  buildImportedMatIxSessions,
  buildImportedMatIxGradeEntry,
} from '../data/matIxScoresImport';
import {
  MAT_VIII_EXAM_ID,
  MAT_VIII_SCORE_BY_STUDENT_ID,
  buildImportedMatViiiSessions,
  buildImportedMatViiiGradeEntry,
} from '../data/matViiiScoresImport';
import {
  IPS_VII_EXAM_ID,
  IPS_VII_SCORE_BY_STUDENT_ID,
  IPS_VII_5_AUTHORITATIVE_STUDENT_IDS,
  buildImportedIpsViiSessions,
  buildImportedIpsViiGradeEntry,
} from '../data/ipsViiScoresImport';
import {
  IPS_VIII_EXAM_ID,
  IPS_VIII_SCORE_BY_STUDENT_ID,
  buildImportedIpsViiiSessions,
  buildImportedIpsViiiGradeEntry,
} from '../data/ipsViiiScoresImport';
import {
  IPS_IX_EXAM_ID,
  IPS_IX_SCORE_BY_STUDENT_ID,
  buildImportedIpsIxSessions,
  buildImportedIpsIxGradeEntry,
} from '../data/ipsIxScoresImport';
import {
  BIN_VII_EXAM_ID,
  BIN_VII_SCORE_BY_STUDENT_ID,
  buildImportedBinViiSessions,
  buildImportedBinViiGradeEntry,
} from '../data/binViiScoresImport';
import {
  BIN_VIII_EXAM_ID,
  BIN_VIII_SCORE_BY_STUDENT_ID,
  buildImportedBinViiiSessions,
  buildImportedBinViiiGradeEntry,
} from '../data/binViiiScoresImport';
import {
  BIN_IX_EXAM_ID,
  BIN_IX_SCORE_BY_STUDENT_ID,
  buildImportedBinIxSessions,
  buildImportedBinIxGradeEntry,
} from '../data/binIxScoresImport';
import {
  SBK_VII_EXAM_ID,
  SBK_VII_SCORE_BY_STUDENT_ID,
  buildImportedSbkViiSessions,
  buildImportedSbkViiGradeEntry,
} from '../data/sbkViiScoresImport';
import {
  SBK_VIII_EXAM_ID,
  SBK_VIII_SCORE_BY_STUDENT_ID,
  buildImportedSbkViiiSessions,
  buildImportedSbkViiiGradeEntry,
} from '../data/sbkViiiScoresImport';
import {
  SBK_IX_EXAM_ID,
  SBK_IX_SCORE_BY_STUDENT_ID,
  buildImportedSbkIxSessions,
  buildImportedSbkIxGradeEntry,
} from '../data/sbkIxScoresImport';
import {
  PJOK_VII_EXAM_ID,
  PJOK_VII_SCORE_BY_STUDENT_ID,
  buildImportedPjokViiSessions,
  buildImportedPjokViiGradeEntry,
} from '../data/pjokViiScoresImport';
import {
  PJOK_VIII_EXAM_ID,
  PJOK_VIII_SCORE_BY_STUDENT_ID,
  buildImportedPjokViiiSessions,
  buildImportedPjokViiiGradeEntry,
} from '../data/pjokViiiScoresImport';
import {
  ING_IX_EXAM_ID,
  ING_IX_SCORE_BY_STUDENT_ID,
  buildImportedIngIxSessions,
  buildImportedIngIxGradeEntry,
} from '../data/ingIxScoresImport';
import {
  PJOK_IX_EXAM_ID,
  PJOK_IX_SCORE_BY_STUDENT_ID,
  buildImportedPjokIxSessions,
  buildImportedPjokIxGradeEntry,
} from '../data/pjokIxScoresImport';
import {
  ING_VIII_EXAM_ID,
  ING_VIII_SCORE_BY_STUDENT_ID,
  buildImportedIngViiiSessions,
  buildImportedIngViiiGradeEntry,
} from '../data/ingViiiScoresImport';
import {
  TIK_VII_EXAM_ID,
  TIK_VII_SCORE_BY_STUDENT_ID,
  buildImportedTikViiSessions,
  buildImportedTikViiGradeEntry,
} from '../data/tikViiScoresImport';
import {
  TIK_VIII_EXAM_ID,
  TIK_VIII_SCORE_BY_STUDENT_ID,
  buildImportedTikViiiSessions,
  buildImportedTikViiiGradeEntry,
} from '../data/tikViiiScoresImport';
import {
  TIK_IX_EXAM_ID,
  TIK_IX_SCORE_BY_STUDENT_ID,
  buildImportedTikIxSessions,
  buildImportedTikIxGradeEntry,
} from '../data/tikIxScoresImport';
import {
  PAI_VIII_EXAM_ID,
  PAI_VIII_SCORE_BY_STUDENT_ID,
  buildImportedPaiViiiSessions,
  buildImportedPaiViiiGradeEntry,
} from '../data/paiViiiScoresImport';
import {
  PAK_VII_EXAM_ID,
  PAK_VII_SCORE_BY_STUDENT_ID,
  buildImportedPakViiSessions,
  buildImportedPakViiGradeEntry,
} from '../data/pakViiScoresImport';
import {
  PAK_VIII_EXAM_ID,
  PAK_VIII_SCORE_BY_STUDENT_ID,
  buildImportedPakViiiSessions,
  buildImportedPakViiiGradeEntry,
} from '../data/pakViiiScoresImport';
import {
  PAK_IX_EXAM_ID,
  PAK_IX_SCORE_BY_STUDENT_ID,
  buildImportedPakIxSessions,
  buildImportedPakIxGradeEntry,
} from '../data/pakIxScoresImport';
import {
  PKT_VII_EXAM_ID,
  PKT_VII_SCORE_BY_STUDENT_ID,
  buildImportedPktViiSessions,
  buildImportedPktViiGradeEntry,
} from '../data/pktViiScoresImport';
import {
  PKT_VIII_EXAM_ID,
  PKT_VIII_SCORE_BY_STUDENT_ID,
  buildImportedPktViiiSessions,
  buildImportedPktViiiGradeEntry,
} from '../data/pktViiiScoresImport';
import {
  PKT_IX_EXAM_ID,
  PKT_IX_SCORE_BY_STUDENT_ID,
  buildImportedPktIxSessions,
  buildImportedPktIxGradeEntry,
} from '../data/pktIxScoresImport';
import {
  IPA_EXAM_IDS,
  IPA_PULLED_SESSIONS,
  buildPulledIpaGradeEntry,
} from '../data/ipaScoresImport';
import {
  IPA_CORRECTION_ENTRIES,
  IPA_CORRECTION_SESSION_ID_SET,
  buildIpaCorrectionSessions,
  buildIpaCorrectionGradeEntry,
} from '../data/ipaCorrectionsImport';
import { generate800StudentsData } from '../utils/simulation800';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  limit,
  writeBatch,
  deleteField,
  enableNetwork,
  disableNetwork,
} from 'firebase/firestore';
import { offlineStorage } from '../lib/offlineStorage';
import { isInsideExamApp, notifyKioskExamActive } from '../utils/examAppGuard';
import {
  formatEarlyOpenTime,
  formatExamDateId,
  getExamTimingStatus,
  getTodayIsoDate,
  isExamLiveNow,
} from '../utils/examSchedule';
import { buildPasDraftExams, buildPasQuestionsMap, buildTrialExamsAndQuestions } from '../data/pasAndTrialPresets';
import { syncSavedCredentialPassword } from '../utils/savedCredentials';

export interface StaffProctorScope {
  mode: 'idle' | 'snapshot_today' | 'snapshot_exam' | 'proctor_exam' | 'proctor_all';
  examId?: string;
}

interface CBTContextType {
  isAuthenticated: boolean;
  currentUser: User;
  currentRole: Role;
  setCurrentUser: (user: User) => void;
  switchRole: (role: Role) => void;
  login: (username: string, password: string) => {
    success: boolean;
    message: string;
    role?: Role;
    userId?: string;
    displayName?: string;
  };
  logout: () => void;
  users: User[];
  exams: Exam[];
  questions: Record<string, Question[]>;
  examSessions: ExamSession[];
  schoolProfile: SchoolProfile;
  updateSchoolProfile: (profile: Partial<SchoolProfile>) => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  
  // User & Session Management
  addUser: (userData: Partial<User>) => void;
  updateUser: (userId: string, data: Partial<User>) => void;
  deleteUser: (userId: string) => void;
  resetStudentSession: (studentId: string, sessionId?: string) => void;
  unlockStudent: (studentId: string) => void;
  updateStudentAttendance: (
    studentId: string,
    attendanceStatus: AttendanceStatus,
    manualScore?: number,
    notes?: string,
    examId?: string
  ) => void;
  updateStudentScore: (params: {
    sessionId?: string;
    examId: string;
    studentId: string;
    newScore: number;
    notes?: string;
  }) => Promise<{ success: boolean; message: string }>;
  extendStudentTime: (studentId: string, additionalMinutes: number) => void;
  forceSubmitStudentSession: (studentId: string) => void;
  broadcastMessages: ProctorBroadcastMessage[];
  sendProctorBroadcast: (content: string, targetRoom?: string, priority?: 'normal' | 'urgent') => void;
  clearBroadcasts: () => void;
  
  // Exam Management
  addExam: (examData: Omit<Exam, 'id'>) => Exam;
  updateExam: (examId: string, data: Partial<Exam>) => void;
  deleteExam: (examId: string) => void;
  deleteExamsBulk: (examIds: string[]) => void;
  generateNewToken: (examId: string) => string;
  toggleTokenActive: (examId: string) => void;
  setAllExamTokens: (newToken: string) => Promise<{ updatedCount: number }>;
  
  // Question Management
  addQuestion: (examId: string, question: Omit<Question, 'id' | 'number'>) => void;
  updateQuestion: (examId: string, questionId: string, data: Partial<Question>) => void;
  deleteQuestion: (examId: string, questionId: string) => void;
  
  // Student CBT Live Taking
  activeExamTaking: {
    exam: Exam;
    session: ExamSession;
    currentQuestionIndex: number;
    fontScale: 'normal' | 'large' | 'xlarge';
  } | null;
  startExamForStudent: (examId: string, tokenEntered: string) => { success: boolean; message: string };
  saveStudentAnswer: (questionId: string, selectedOption: string, isDoubtful?: boolean) => void;
  toggleAnswerDoubt: (questionId: string) => void;
  setExamQuestionIndex: (index: number) => void;
  setFontScale: (scale: 'normal' | 'large' | 'xlarge') => void;
  announcements: Announcement[];
  disciplineNotes: StudentDisciplineNote[];
  studentGrades: Record<string, StudentSubjectGrade[]>;
  changePassword: (userId: string, oldPass: string, newPass: string) => { success: boolean; message: string };
  resetUserPasswordDirect: (userId: string, newPassword?: string) => { success: boolean; message: string; newPassword?: string };
  resetStudentPasswordByNisn: (nisnOrUser: string, newPassword?: string) => {
    success: boolean;
    message: string;
    studentName?: string;
    studentUsername?: string;
    studentNisn?: string;
    newPassword?: string;
  };
  resetAdminPassword: (recoveryKey: string, newPassword?: string) => { success: boolean; message: string; newPassword?: string };
  batchResetAllStudentsPassword: (defaultPassword?: string) => { success: boolean; count: number; message: string };
  recordExamViolation: () => void;
  finishExamDueToViolation: (reason: string) => void;
  recordAudioViolation: (decibelLevel: number, incidentType?: 'bisikan' | 'suara_keras') => void;
  reportCurrentAudioLevel: (decibelLevel: number) => void;
  syncAudioBatchToServer: (logs: AudioMinuteLog[], currentDb: number, forceSync?: boolean) => void;
  updateAudioProctoringSettings: (enabled: boolean, sensitivity?: 'low' | 'medium' | 'high') => void;
  submitCurrentExam: (forcedReason?: string) => void;
  exitExamView: () => void;
  viewStudentExamResult: (examId: string) => void;
  isOnline: boolean;
  pendingOfflineSyncCount: number;
  syncPendingOfflineData: () => Promise<{ success: boolean; message: string; count: number }>;

  // Master Data: Classes
  classes: ClassItem[];
  addClass: (data: Omit<ClassItem, 'id'>) => void;
  updateClass: (id: string, data: Partial<ClassItem>) => void;
  deleteClass: (id: string) => void;

  // Master Data: Subjects
  subjects: SubjectItem[];
  addSubject: (data: Omit<SubjectItem, 'id'>) => void;
  updateSubject: (id: string, data: Partial<SubjectItem>) => void;
  deleteSubject: (id: string) => void;

  // Master Data: Exam Types
  examTypes: ExamTypeCategory[];
  toggleExamTypeActive: (id: string) => void;
  updateExamType: (id: string, data: Partial<ExamTypeCategory>) => void;
  addExamType: (data: Omit<ExamTypeCategory, 'id'>) => void;

  // 800 Students Simulation
  isSimulated800: boolean;
  run800StudentsSimulation: () => void;
  resetSimulationToStandard: () => void;

  // Global reset & Clear Trial Data (preserve 834 official students + school master data)
  resetAllData: () => void;
  clearTrialData: () => Promise<{ success: boolean; message: string }>;
  resetStudentAttemptsAndPastSchedules: () => Promise<{ success: boolean; message: string }>;
  loadPasAndTrialPresets: () => Promise<{ addedExams: number; addedQuestions: number }>;
  publishDraftExamsWithQuestions: () => Promise<{ publishedCount: number; titles: string[] }>;
  hasLoadedAllSessionsHistory: boolean;
  loadAllExamSessionsFromFirestore: () => Promise<{ success: boolean; count: number; message: string }>;
  loadExamSessionsByExamId: (
    examId: string,
    forceRefresh?: boolean
  ) => Promise<{ success: boolean; sessions: ExamSession[]; message: string }>;
  recoverPendingExamScores: (
    examId: string
  ) => Promise<{ success: boolean; recoveredCount: number; message: string }>;
  loadClassSessionsFromFirestore: (
    className: string,
    forceRefresh?: boolean
  ) => Promise<{ success: boolean; count: number; message: string }>;
  staffProctorScope: StaffProctorScope;
  setStaffProctorScope: (scope: StaffProctorScope) => void;
  isSessionStreamLive: boolean;
  refreshTodaySessionsFromFirestore: () => Promise<{ success: boolean; count: number; message: string }>;
  refreshExamsFromFirestore: () => Promise<{ success: boolean; message: string }>;
  cloudSyncWarning: string | null;
  clearCloudSyncWarning: () => void;
  syncOfficialSkMasterData: () => { teachersCount: number; classesCount: number; subjectsCount: number };
}

export const CBT_STORAGE_VERSION = 'v36_add_regina_viii2_20261206';

const LEGACY_DUMMY_TEACHER_IDS = new Set([
  'usr-guru-1',
  'usr-guru-2',
  'usr-guru-3',
  'usr-guru-4',
  'usr-guru-5',
]);

const LEGACY_DUMMY_TEACHER_REGEX =
  /sri wahyuni|hendra saputra|rina melati|agus suprianto|yuliana sari|dewi astuti|ahmad dahlan|ratna dewi|johanes simanjuntak|danang prasetyo/i;

const isLegacyDummyTeacher = (u: User): boolean =>
  u.role === 'guru' &&
  (LEGACY_DUMMY_TEACHER_IDS.has(u.id) || LEGACY_DUMMY_TEACHER_REGEX.test(u.name || ''));

const needsOfficialSkTeacherRefresh = (userList: User[]): boolean => {
  if (!Array.isArray(userList) || userList.length === 0) return true;
  if (userList.some(isLegacyDummyTeacher)) return true;
  const hasFirstSkTeacher = userList.some(u => u.id === 'usr-guru-01' && u.role === 'guru');
  const hasLastSkTeacher = userList.some(u => u.id === 'usr-guru-51' && u.role === 'guru');
  return !hasFirstSkTeacher || !hasLastSkTeacher;
};

const mergeOfficialSkUsers = (existingUsers: User[]): User[] => {
  const savedAdmin = existingUsers.find(u => u.id === 'usr-admin-1' || u.role === 'admin');
  const savedStudentPasswordMap = new Map<string, string>();
  const customAddedNonLegacyUsers: User[] = [];
  const officialNonStudentIds = new Set(
    INITIAL_USERS.filter(u => u.role !== 'siswa').map(u => u.id)
  );

  existingUsers.forEach(u => {
    if (u.role === 'siswa' && u.password) {
      savedStudentPasswordMap.set(u.id, u.password);
      if (u.nisn) savedStudentPasswordMap.set(u.nisn, u.password);
    } else if (u.role === 'guru' && !officialNonStudentIds.has(u.id) && !isLegacyDummyTeacher(u)) {
      customAddedNonLegacyUsers.push(u);
    }
  });

  const officialNonStudents = INITIAL_USERS.filter(u => u.role !== 'siswa').map(u => {
    if (u.role === 'admin' && savedAdmin?.password) {
      return { ...u, password: savedAdmin.password };
    }
    return u;
  });

  const refreshedStudents = OFFICIAL_STUDENTS_LIST.map(s => ({
    ...s,
    password:
      savedStudentPasswordMap.get(s.id) ||
      (s.nisn ? savedStudentPasswordMap.get(s.nisn) : undefined) ||
      s.password,
    statusLogin: 'offline' as const,
  }));

  return [...officialNonStudents, ...customAddedNonLegacyUsers, ...refreshedStudents];
};

const ensureAllOfficialStudentsPresent = (userList: User[]): { list: User[]; changed: boolean } => {
  if (!Array.isArray(userList) || userList.length === 0) {
    return {
      list: [
        ...INITIAL_USERS.filter(u => u.role !== 'siswa'),
        ...OFFICIAL_STUDENTS_LIST.map(s => ({ ...s, statusLogin: 'offline' as const })),
      ],
      changed: true,
    };
  }
  const byId = new Map<string, number>();
  const byNisn = new Map<string, number>();
  const nextList = [...userList];
  nextList.forEach((u, idx) => {
    if (u.id) byId.set(u.id, idx);
    if (u.role === 'siswa' && u.nisn) byNisn.set(u.nisn.trim(), idx);
  });

  let changed = false;
  OFFICIAL_STUDENTS_LIST.forEach(official => {
    const existingIdx =
      byId.get(official.id) ??
      (official.nisn ? byNisn.get(official.nisn.trim()) : undefined);
    if (existingIdx === undefined) {
      byId.set(official.id, nextList.length);
      if (official.nisn) byNisn.set(official.nisn.trim(), nextList.length);
      nextList.push({ ...official, statusLogin: 'offline' as const });
      changed = true;
    } else {
      const existing = nextList[existingIdx];
      const needsAgamaSync =
        (official.id === 'usr-pd-0126009222' &&
          (existing.agama || '').toLowerCase() !== 'katolik') ||
        (official.id === 'usr-pd-3121180912' &&
          (existing.agama || '').toLowerCase() !== 'islam');
      if (!existing.name?.trim() || !existing.kelas?.trim() || needsAgamaSync) {
        nextList[existingIdx] = {
          ...official,
          ...existing,
          name: existing.name?.trim() ? existing.name : official.name,
          kelas: existing.kelas?.trim() ? existing.kelas : official.kelas,
          nisn: existing.nisn?.trim() ? existing.nisn : official.nisn,
          agama: needsAgamaSync ? official.agama : (existing.agama || official.agama),
        };
        changed = true;
      }
    }
  });

  return { list: nextList, changed };
};

const needsOfficialClassesRefresh = (classList: ClassItem[]): boolean => {
  if (!Array.isArray(classList) || classList.length < 24) return true;
  return classList.some(c => LEGACY_DUMMY_TEACHER_REGEX.test(c.waliKelas || ''));
};

const needsOfficialSubjectsRefresh = (subjectList: SubjectItem[]): boolean => {
  if (!Array.isArray(subjectList) || subjectList.length < 12) return true;
  return subjectList.some(s => LEGACY_DUMMY_TEACHER_REGEX.test(s.guruPengampu || ''));
};

// Clean official baseline: keep Admin, Teachers, and 834 Official Students (all offline, zero trial exams)
const CLEAN_OFFICIAL_USERS: User[] = [
  ...INITIAL_USERS.filter(u => u.role !== 'siswa'),
  ...OFFICIAL_STUDENTS_LIST.map(s => ({ ...s, statusLogin: 'offline' as const })),
];

// Auto-migrate storage cleanly on version bump
if (typeof window !== 'undefined') {
  try {
    const currentVersion = localStorage.getItem('educbt_version');
    if (currentVersion !== CBT_STORAGE_VERSION) {
      if (
        currentVersion === 'v20_clean_production_ready' ||
        currentVersion === 'v21_real_students_roster' ||
        currentVersion === 'v22_clean_trial_day2' ||
        currentVersion === 'v23_reset_simulasi_dec02' ||
        currentVersion === 'v24_fix_simulasi_auto_finish' ||
        currentVersion === 'v25_clean_reset_idb' ||
        currentVersion === 'v26_trial_pkn_40q_20261205' ||
        currentVersion === 'v27_two_trials_pkn_ipa_20261205' ||
        currentVersion === 'v28_no_simulasi_token_smpn1pandan_20261206' ||
        currentVersion === 'v29_official_sk_roster_pdf_20261206' ||
        currentVersion === 'v30_official_sk_teachers_20261206' ||
        currentVersion === 'v31_official_roster_proctors_20261206' ||
        currentVersion === 'v32_official_5_pdfs_batch2_20261206' ||
        currentVersion === 'v33_official_pak_viii_20261206' ||
        currentVersion === 'v34_official_ips_vii_20261206' ||
        currentVersion === 'v35_activate_pas_tokens_20261206'
      ) {
        // Non-destructive upgrade: reset student attempt caches & purge simulation/past schedules for pre-v31 upgrades, while keeping official students, passwords, and PAS exams with token SMPN1PANDAN
        if (
          currentVersion !== 'v31_official_roster_proctors_20261206' &&
          currentVersion !== 'v32_official_5_pdfs_batch2_20261206' &&
          currentVersion !== 'v33_official_pak_viii_20261206' &&
          currentVersion !== 'v34_official_ips_vii_20261206' &&
          currentVersion !== 'v35_activate_pas_tokens_20261206'
        ) {
          const attemptCacheKeys: string[] = [];
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (
              k &&
              (k.startsWith('educbt_answers_') ||
                k.startsWith('educbt_progress_') ||
                k.startsWith('educbt_session_') ||
                k.startsWith('educbt_submitted_'))
            ) {
              attemptCacheKeys.push(k);
            }
          }
          attemptCacheKeys.forEach(k => localStorage.removeItem(k));
          localStorage.removeItem('educbt_sessions');
          localStorage.removeItem('educbt_submitted_ids');
          localStorage.removeItem('educbt_known_session_ids');
          localStorage.removeItem('educbt_grades');
          localStorage.removeItem('educbt_discipline');
          localStorage.removeItem('educbt_offline_sync_queue');
          offlineStorage.clearAllExamCaches().catch(() => {});
        }

        // Remove all simulation/trial schedules, past schedules (examDate < todayIso), and set all remaining tokens to SMPN1PANDAN
        const todayIso = getTodayIsoDate();
        const legacyTrialIds = new Set([
          'trial-ipa-all',
          'trial-pkn-all',
          'trial-pai-all',
          'trial-pak-all',
          'trial-pkt-all',
          'trial-pkn-40-all',
          'trial-ipa-40-all',
        ]);
        const isSimOrTrial = (e: Exam) =>
          legacyTrialIds.has(e.id) ||
          e.id.startsWith('trial-') ||
          (e.title || '').toLowerCase().includes('simulasi') ||
          (e.title || '').toLowerCase().includes('uji coba');

        try {
          const savedExamsRaw = localStorage.getItem('educbt_exams');
          if (savedExamsRaw) {
            const parsedExams: Exam[] = JSON.parse(savedExamsRaw);
            const keptExams = parsedExams
              .filter(e => !isSimOrTrial(e) && (!e.examDate || e.examDate >= todayIso))
              .map(e => ({ ...e, token: 'SMPN1PANDAN' }));
            const keptIds = new Set(keptExams.map(e => e.id));
            localStorage.setItem('educbt_exams', JSON.stringify(keptExams));
            const savedQsRaw = localStorage.getItem('educbt_questions');
            if (savedQsRaw) {
              const parsedQs: Record<string, Question[]> = JSON.parse(savedQsRaw);
              const keptQs: Record<string, Question[]> = {};
              Object.keys(parsedQs).forEach(eid => {
                if (keptIds.has(eid)) keptQs[eid] = parsedQs[eid];
              });
              localStorage.setItem('educbt_questions', JSON.stringify(keptQs));
            }
          }
        } catch {}

        // Sync official PAS schedules (guru mapel SK & roster pengawas ruang) & 8 new PDF question bundles locally
        try {
          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestions = buildPasQuestionsMap();
          const draftMap = new Map(officialPasDrafts.map(d => [d.id, d]));

          const savedExamsRaw = localStorage.getItem('educbt_exams');
          const parsedExams: Exam[] = savedExamsRaw ? JSON.parse(savedExamsRaw) : [];
          const mergedExamsMap = new Map<string, Exam>();
          parsedExams
            .filter(e => !isSimOrTrial(e) && (!e.examDate || e.examDate >= todayIso))
            .forEach(e => {
              mergedExamsMap.set(e.id, { ...e, token: 'SMPN1PANDAN' });
            });
          officialPasDrafts.forEach(d => {
            const existing = mergedExamsMap.get(d.id);
            const qCount = officialPasQuestions[d.id]?.length || 0;
            mergedExamsMap.set(d.id, {
              ...(existing || d),
              ...d,
              totalQuestions: Math.max(d.totalQuestions, qCount),
              token: 'SMPN1PANDAN',
              isTokenActive: true,
              status:
                existing?.status === 'ongoing' || existing?.status === 'completed'
                  ? existing.status
                  : d.status,
            });
          });
          localStorage.setItem('educbt_exams', JSON.stringify(Array.from(mergedExamsMap.values())));

          const savedQsRaw = localStorage.getItem('educbt_questions');
          const parsedQs: Record<string, Question[]> = savedQsRaw ? JSON.parse(savedQsRaw) : {};
          Object.entries(officialPasQuestions).forEach(([eid, qList]) => {
            if (draftMap.has(eid) && qList.length > 0) {
              parsedQs[eid] = qList;
            }
          });
          localStorage.setItem('educbt_questions', JSON.stringify(parsedQs));
        } catch {}

        // Refresh official SK teachers/staff & 24 Wali Kelas while keeping custom student/admin passwords
        try {
          const savedUsersRaw = localStorage.getItem('educbt_users');
          const savedUsers: User[] = savedUsersRaw ? JSON.parse(savedUsersRaw) : [];
          const mergedUsers = mergeOfficialSkUsers(savedUsers);
          localStorage.setItem('educbt_users', JSON.stringify(mergedUsers));

          // Refresh current logged-in record cleanly
          const currRaw = localStorage.getItem('educbt_curr_user');
          if (currRaw) {
            const curr: User = JSON.parse(currRaw);
            const updatedSelf = mergedUsers.find(
              u => u.id === curr.id || (curr.nisn && u.nisn === curr.nisn) || u.username === curr.username
            );
            if (updatedSelf) {
              localStorage.setItem('educbt_curr_user', JSON.stringify({ ...updatedSelf, statusLogin: 'offline' }));
            } else {
              localStorage.removeItem('educbt_auth');
              localStorage.removeItem('educbt_curr_user');
            }
          }
        } catch {
          localStorage.removeItem('educbt_users');
        }
        localStorage.removeItem('educbt_classes');
        localStorage.removeItem('educbt_subjects');
        localStorage.removeItem('educbt_school');
        localStorage.removeItem('educbt_exam_types');
        localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);
      } else {
        // Legacy pre-v20 upgrade: clear stale trial/simulation storage
        const staleSessionKeys: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (
            k &&
            (k.startsWith('educbt_answers_') ||
              k.startsWith('educbt_progress_') ||
              k.startsWith('educbt_session_') ||
              k.startsWith('educbt_submitted_'))
          ) {
            staleSessionKeys.push(k);
          }
        }
        staleSessionKeys.forEach(k => localStorage.removeItem(k));

        localStorage.removeItem('educbt_classes');
        localStorage.removeItem('educbt_subjects');
        localStorage.removeItem('educbt_users');
        localStorage.removeItem('educbt_exams');
        localStorage.removeItem('educbt_questions');
        localStorage.removeItem('educbt_sessions');
        localStorage.removeItem('educbt_discipline');
        localStorage.removeItem('educbt_grades');
        localStorage.removeItem('educbt_exam_types');
        localStorage.removeItem('educbt_broadcasts');
        localStorage.removeItem('educbt_announcements');
        localStorage.removeItem('educbt_offline_sync_queue');
        localStorage.removeItem('educbt_curr_user');
        localStorage.removeItem('educbt_sim_800');
        localStorage.removeItem('educbt_school');
        localStorage.removeItem('educbt_submitted_ids');
        localStorage.removeItem('educbt_known_session_ids');
        localStorage.removeItem('educbt_auth');
        localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);
        offlineStorage.clearAllExamCaches().catch(() => {});
      }
    }
  } catch (e) {
    console.error('Storage migration error:', e);
  }
}

const compactSessionsForLocalStorage = (sessions: ExamSession[]): ExamSession[] => {
  return sessions.map(s => {
    if (s.status !== 'submitted') return s;
    const { answers: _answers, audioHistory: _audio, progressHistory: _prog, ...rest } = s;
    return {
      ...rest,
      answers: {},
    };
  });
};

const persistExamSessionsSafe = (sessions: ExamSession[]) => {
  try {
    localStorage.setItem('educbt_sessions', JSON.stringify(sessions));
    return;
  } catch {
    // Fall back to compact summary cache when full answers exceed 5MB localStorage limit
  }
  try {
    localStorage.setItem('educbt_sessions', JSON.stringify(compactSessionsForLocalStorage(sessions)));
  } catch (e) {
    console.warn('Storage quota for total sessions exceeded even after compacting:', e);
  }
};

const persistQuestionsSafe = (questionsMap: Record<string, Question[]>) => {
  try {
    localStorage.setItem('educbt_questions', JSON.stringify(questionsMap));
    return;
  } catch {
    // Strip built-in preset bundles that can be restored from buildPasQuestionsMap() on startup
  }
  try {
    const presetMap = buildPasQuestionsMap();
    const customOnly: Record<string, Question[]> = {};
    Object.entries(questionsMap).forEach(([eid, qList]) => {
      const preset = presetMap[eid];
      if (!preset || preset.length !== qList.length) {
        customOnly[eid] = qList;
      }
    });
    localStorage.setItem('educbt_questions', JSON.stringify(customOnly));
  } catch (e) {
    console.warn('Storage quota for questions exceeded:', e);
  }
};

const CBTContext = createContext<CBTContextType | undefined>(undefined);

export const CBTProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from localStorage or clean official student data
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('educbt_users');
    if (saved) {
      try {
        const parsed: User[] = JSON.parse(saved);
        if (parsed.length >= 800) {
          if (needsOfficialSkTeacherRefresh(parsed)) {
            const healed = ensureAllOfficialStudentsPresent(mergeOfficialSkUsers(parsed)).list;
            try {
              localStorage.setItem('educbt_users', JSON.stringify(healed));
            } catch {}
            return healed;
          }
          const ensured = ensureAllOfficialStudentsPresent(parsed);
          if (ensured.changed) {
            try {
              localStorage.setItem('educbt_users', JSON.stringify(ensured.list));
            } catch {}
          }
          return ensured.list;
        }
      } catch (e) {
        // fallback
      }
    }
    return CLEAN_OFFICIAL_USERS;
  });

  // App Theme: 'soft-blue' | 'sky-pastel' | 'cool-slate' | 'pure-white' | 'light' | 'dark' | 'sepia' | 'midnight'
  const [theme, setThemeState] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem('educbt_theme') as AppTheme;
      if (saved && ['light', 'soft-blue', 'sky-pastel', 'cool-slate', 'pure-white', 'dark', 'sepia', 'midnight'].includes(saved)) {
        return saved;
      }
    } catch {}
    return 'soft-blue';
  });

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('educbt_theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
      document.body.setAttribute('data-theme', newTheme);
      if (newTheme === 'dark' || newTheme === 'midnight') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {}
  };

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
      if (theme === 'dark' || theme === 'midnight') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {}
  }, [theme]);

  // On Android (APK / Exambro / PWA / Mobile), opening the app fresh always starts at the Login Menu
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
      const isAndroidDevice = /android|exambrokiosk|; wv\)/i.test(ua);
      if (isAndroidDevice) {
        return sessionStorage.getItem('educbt_tab_auth') === 'true';
      }
    } catch {}
    const savedAuth = localStorage.getItem('educbt_auth');
    return savedAuth === 'true';
  });

  const [currentUser, setCurrentUserState] = useState<User>(() => {
    const saved = localStorage.getItem('educbt_curr_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u && u.role) return u;
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_USERS[0]; // Default fallback when logging in as admin
  });

  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem('educbt_exams');
    if (!saved) return [];
    try {
      const parsed: Exam[] = JSON.parse(saved);
      const needsRosterHeal = parsed.some(
        e =>
          e.id.startsWith('pas-draft-') &&
          (LEGACY_DUMMY_TEACHER_REGEX.test(e.teacherName || '') ||
            LEGACY_DUMMY_TEACHER_REGEX.test(e.guruPengawas || '') ||
            !Array.isArray(e.roomProctors) ||
            e.roomProctors.length < 8 ||
            e.roomProctors.some(
              rp => LEGACY_DUMMY_TEACHER_REGEX.test(rp.proctorName || '') || !/\(Kode\s*\d+\)/i.test(rp.proctorName || '')
            ))
      );
      if (needsRosterHeal) {
        const officialDrafts = buildPasDraftExams();
        const officialMap = new Map(officialDrafts.map(d => [d.id, d]));
        const healed = parsed.map(e => {
          const official = officialMap.get(e.id);
          if (!official) return e;
          return {
            ...e,
            createdByTeacherId: official.createdByTeacherId,
            teacherName: official.teacherName,
            subjectTeachers: official.subjectTeachers,
            guruPengawas: official.guruPengawas,
            roomProctors: official.roomProctors,
            token: 'SMPN1PANDAN',
          };
        });
        try {
          localStorage.setItem('educbt_exams', JSON.stringify(healed));
        } catch {}
        return healed;
      }
      return parsed;
    } catch {
      return [];
    }
  });

  const [questions, setQuestions] = useState<Record<string, Question[]>>(() => {
    const saved = localStorage.getItem('educbt_questions');
    if (!saved) return {};
    try {
      const parsed: Record<string, Question[]> = JSON.parse(saved);
      const merged: Record<string, Question[]> = {
        ...buildPasQuestionsMap(),
        ...parsed,
      };
      const oldPath = '/assets/questions/mat-ix-q25-kerucut.jpg';
      const newPath = '/assets/aistudio/Cone_Measurements__Slant_Height_and_Radius_03701969.png';
      Object.keys(merged).forEach(eid => {
        if (Array.isArray(merged[eid])) {
          merged[eid] = merged[eid].map(q =>
            q.imageUrl === oldPath ? { ...q, imageUrl: newPath } : q
          );
        }
      });
      return merged;
    } catch {
      return {};
    }
  });

  const [examSessions, setExamSessions] = useState<ExamSession[]>(() => {
    let baseList: ExamSession[] = [];
    try {
      const saved = localStorage.getItem('educbt_sessions');
      baseList = saved ? JSON.parse(saved) : [];
    } catch {
      baseList = [];
    }

    try {
      let initialUserRole: Role = 'admin';
      let initialUserId = '';
      const currRaw = localStorage.getItem('educbt_curr_user');
      if (currRaw) {
        const u = JSON.parse(currRaw);
        if (u?.role) initialUserRole = u.role;
        if (u?.id) initialUserId = u.id;
      }

      // Only students restore per-session offline fail-safes; Admin/Guru use Firestore as source of truth
      if (initialUserRole !== 'siswa' || !initialUserId) {
        return baseList;
      }

      const sessionMap = new Map<string, ExamSession>();
      baseList.forEach(s => sessionMap.set(s.id, s));

      // Merge locally submitted sessions belonging to this student
      const submittedIds: string[] = JSON.parse(localStorage.getItem('educbt_submitted_ids') || '[]');
      submittedIds.forEach(id => {
        const raw = localStorage.getItem(`educbt_submitted_${id}`) || localStorage.getItem(`educbt_session_${id}`);
        if (raw) {
          try {
            const parsed: ExamSession = JSON.parse(raw);
            if (parsed && parsed.studentId === initialUserId && (parsed.status === 'submitted' || parsed.finishedAt)) {
              sessionMap.set(parsed.id, parsed);
            }
          } catch {}
        }
      });

      // Also check any recorded known session ids belonging to this student
      const knownIds: string[] = JSON.parse(localStorage.getItem('educbt_known_session_ids') || '[]');
      knownIds.forEach(id => {
        if (!sessionMap.has(id)) {
          const raw = localStorage.getItem(`educbt_session_${id}`);
          if (raw) {
            try {
              const parsed: ExamSession = JSON.parse(raw);
              if (parsed && parsed.studentId === initialUserId) {
                sessionMap.set(parsed.id, parsed);
              }
            } catch {}
          }
        }
      });

      return Array.from(sessionMap.values());
    } catch {
      return baseList;
    }
  });

  const [isSimulated800, setIsSimulated800] = useState<boolean>(() => {
    const saved = localStorage.getItem('educbt_sim_800');
    return saved !== null ? saved === 'true' : false;
  });

  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(() => {
    const saved = localStorage.getItem('educbt_school');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name && (parsed.name.includes('Teladan') || parsed.name.includes('SMA') || parsed.name === 'SMP NEGERI 1 PANDAN')) {
          return INITIAL_SCHOOL_PROFILE;
        }
        return {
          ...INITIAL_SCHOOL_PROFILE,
          ...parsed,
          audioProctoringEnabled: parsed.audioProctoringEnabled ?? true,
          audioSensitivity: parsed.audioSensitivity || 'medium',
        };
      } catch {
        return INITIAL_SCHOOL_PROFILE;
      }
    }
    return INITIAL_SCHOOL_PROFILE;
  });

  const [announcements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('educbt_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [disciplineNotes, setDisciplineNotes] = useState<StudentDisciplineNote[]>(() => {
    const saved = localStorage.getItem('educbt_discipline');
    return saved ? JSON.parse(saved) : [];
  });

  const [studentGrades, setStudentGrades] = useState<Record<string, StudentSubjectGrade[]>>(() => {
    const saved = localStorage.getItem('educbt_grades');
    return saved ? JSON.parse(saved) : {};
  });

  const [classes, setClasses] = useState<ClassItem[]>(() => {
    const saved = localStorage.getItem('educbt_classes');
    if (saved) {
      try {
        const parsed: ClassItem[] = JSON.parse(saved);
        if (!needsOfficialClassesRefresh(parsed)) {
          return parsed;
        }
      } catch {}
    }
    return INITIAL_CLASSES;
  });

  const [subjects, setSubjects] = useState<SubjectItem[]>(() => {
    const saved = localStorage.getItem('educbt_subjects');
    if (saved) {
      try {
        const parsed: SubjectItem[] = JSON.parse(saved);
        if (!needsOfficialSubjectsRefresh(parsed)) {
          return parsed;
        }
      } catch {}
    }
    return INITIAL_SUBJECTS;
  });

  const [examTypes, setExamTypes] = useState<ExamTypeCategory[]>(() => {
    const saved = localStorage.getItem('educbt_exam_types');
    return saved ? JSON.parse(saved) : INITIAL_EXAM_TYPES;
  });

  const [broadcastMessages, setBroadcastMessages] = useState<ProctorBroadcastMessage[]>(() => {
    const saved = localStorage.getItem('educbt_broadcasts');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeExamTaking, setActiveExamTaking] = useState<{
    exam: Exam;
    session: ExamSession;
    currentQuestionIndex: number;
    fontScale: 'normal' | 'large' | 'xlarge';
  } | null>(null);

  useEffect(() => {
    localStorage.setItem('educbt_broadcasts', JSON.stringify(broadcastMessages));
  }, [broadcastMessages]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('educbt_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('educbt_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('educbt_exam_types', JSON.stringify(examTypes));
  }, [examTypes]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('educbt_discipline', JSON.stringify(disciplineNotes));
  }, [disciplineNotes]);

  useEffect(() => {
    try {
      localStorage.setItem('educbt_users', JSON.stringify(users));
    } catch (e) {
      console.warn('Storage quota for users:', e);
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem('educbt_exams', JSON.stringify(exams));
    } catch (e) {
      console.warn('Storage quota for exams exceeded:', e);
    }
  }, [exams]);

  useEffect(() => {
    persistQuestionsSafe(questions);
  }, [questions]);

  // Ensure official PPKn Kelas VII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PPKN_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)';
      const examTitle = targetExam?.title || 'Penilaian Akhir Semester - PPKn (Kelas VII)';
      const examDate = targetExam?.examDate || '2026-12-07';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PPKN_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPpknViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPpknViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PPKN_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPpknViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PPKN_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPpknViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official PPKn Kelas VIII imported scores are ALWAYS aligned to the latest sheet locally
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PPKN_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)';
      const examTitle = targetExam?.title || 'Penilaian Akhir Semester - PPKn (Kelas VIII)';
      const examDate = targetExam?.examDate || '2026-12-07';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PPKN_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPpknViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && existing.score === ownSession.score) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            if (!existing) {
              map.set(ownSession.id, ownSession);
            } else {
              map.set(ownSession.id, {
                ...existing,
                status: 'submitted',
                score: ownSession.score,
                correctCount: ownSession.correctCount,
                wrongCount: ownSession.wrongCount,
                attendanceNotes: ownSession.attendanceNotes,
                lastActive: ownSession.lastActive,
              });
            }
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPpknViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === PPKN_VIII_EXAM_ID.toUpperCase()
          );
          if (existingIdx >= 0) {
            if (existing[existingIdx].score === importedScore) return prev;
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: importedScore,
              status: importedScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            return { ...prev, [currentUser.id]: updated };
          }
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPpknViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (!existing) {
            map.set(s.id, s);
            changed = true;
          } else if (existing.status !== 'submitted' || existing.score !== s.score) {
            map.set(s.id, {
              ...existing,
              status: 'submitted',
              score: s.score,
              correctCount: s.correctCount,
              wrongCount: s.wrongCount,
              attendanceNotes: s.attendanceNotes,
              lastActive: s.lastActive,
            });
            changed = true;
          }
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const targetScore = s.score ?? 0;
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === PPKN_VIII_EXAM_ID.toUpperCase()
          );
          if (existingIdx >= 0) {
            if (existing[existingIdx].score === targetScore) return;
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: targetScore,
              status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            next[s.studentId] = updated;
            changed = true;
            return;
          }
          const gradeEntry = buildImportedPpknViiiGradeEntry(targetScore, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Matematika Kelas IX imported scores are ALWAYS available locally
  // Authoritative IX-1..IX-4 updated scores sync selectively; IX-5..IX-8 & blank-in-PDF students never overwrite existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === MAT_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Matematika';
      const examTitle = targetExam?.title || 'PAS - Matematika (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-08';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = MAT_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;
        const isAuthoritative = MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(currentUser.id);

        const ownSession = buildImportedMatIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (!isAuthoritative) {
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return prev;
              }
              const map = new Map(prev.map(s => [s.id, s]));
              map.set(ownSession.id, ownSession);
              return Array.from(map.values());
            }
            if (existing && existing.status === 'submitted' && existing.score === ownSession.score) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            if (!existing) {
              map.set(ownSession.id, ownSession);
            } else {
              map.set(ownSession.id, {
                ...existing,
                status: 'submitted',
                score: ownSession.score,
                correctCount: ownSession.correctCount,
                wrongCount: ownSession.wrongCount,
                attendanceNotes: ownSession.attendanceNotes,
                lastActive: ownSession.lastActive,
              });
            }
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedMatIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === MAT_IX_EXAM_ID.toUpperCase()
          );
          if (existingIdx >= 0) {
            if (!isAuthoritative || existing[existingIdx].score === importedScore) return prev;
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: importedScore,
              status: importedScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            return { ...prev, [currentUser.id]: updated };
          }
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedMatIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          const isAuthoritative = MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(s.studentId);
          if (!isAuthoritative) {
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return;
            }
            map.set(s.id, s);
            changed = true;
            return;
          }
          if (!existing) {
            map.set(s.id, s);
            changed = true;
          } else if (existing.status !== 'submitted' || existing.score !== s.score) {
            map.set(s.id, {
              ...existing,
              status: 'submitted',
              score: s.score,
              correctCount: s.correctCount,
              wrongCount: s.wrongCount,
              attendanceNotes: s.attendanceNotes,
              lastActive: s.lastActive,
            });
            changed = true;
          }
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const targetScore = s.score ?? 0;
          const isAuthoritative = MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(s.studentId);
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === MAT_IX_EXAM_ID.toUpperCase()
          );
          if (existingIdx >= 0) {
            if (!isAuthoritative || existing[existingIdx].score === targetScore) return;
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: targetScore,
              status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            next[s.studentId] = updated;
            changed = true;
            return;
          }
          const gradeEntry = buildImportedMatIxGradeEntry(targetScore, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Matematika Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === MAT_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Matematika';
      const examTitle = targetExam?.title || 'PAS - Matematika (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-08';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = MAT_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedMatViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedMatViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === MAT_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedMatViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === MAT_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedMatViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official IPS Kelas VII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === IPS_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
      const examTitle = targetExam?.title || 'PAS - IPS (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-08';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        if (currentUser.id === 'usr-pd-0149024663') {
          const wrongId = `ses-usr-pd-0149024663-${IPS_VII_EXAM_ID}`;
          setExamSessions(prev =>
            prev.filter(
              s => !(s.id === wrongId && s.attendanceNotes === 'Nilai resmi IPS Kelas VII (Impor Admin)')
            )
          );
          setStudentGrades(prev => {
            const existing = prev[currentUser.id];
            if (!existing) return prev;
            const filtered = existing.filter(g => g.code.toUpperCase() !== IPS_VII_EXAM_ID.toUpperCase());
            return filtered.length !== existing.length ? { ...prev, [currentUser.id]: filtered } : prev;
          });
        }
        const importedScore = IPS_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedIpsViiSessions(examDate).find(s => s.studentId === currentUser.id);
        const isAuthoritative = IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (isAuthoritative) {
              if (existing && existing.status === 'submitted' && existing.score === ownSession.score) {
                return prev;
              }
            } else if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedIpsViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const idx = existing.findIndex(
            g => g.code.toUpperCase() === IPS_VII_EXAM_ID.toUpperCase()
          );
          if (idx !== -1) {
            if (isAuthoritative && existing[idx].score !== gradeEntry.score) {
              const updated = [...existing];
              updated[idx] = gradeEntry;
              return { ...prev, [currentUser.id]: updated };
            }
            return prev;
          }
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const wrongSessionId = `ses-usr-pd-0149024663-${IPS_VII_EXAM_ID}`;
      const importedSessions = buildImportedIpsViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        const wrongExisting = map.get(wrongSessionId);
        if (wrongExisting && wrongExisting.attendanceNotes === 'Nilai resmi IPS Kelas VII (Impor Admin)') {
          map.delete(wrongSessionId);
          changed = true;
        }
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          const isAuthoritative = IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(s.studentId);
          if (isAuthoritative) {
            if (existing && existing.status === 'submitted' && existing.score === s.score) {
              return;
            }
          } else if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        const wrongGrades = next['usr-pd-0149024663'];
        if (wrongGrades) {
          const filteredWrong = wrongGrades.filter(g => g.code.toUpperCase() !== IPS_VII_EXAM_ID.toUpperCase());
          if (filteredWrong.length !== wrongGrades.length) {
            next['usr-pd-0149024663'] = filteredWrong;
            changed = true;
          }
        }
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const gradeEntry = buildImportedIpsViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          const idx = existing.findIndex(
            g => g.code.toUpperCase() === IPS_VII_EXAM_ID.toUpperCase()
          );
          if (idx !== -1) {
            if (IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(s.studentId) && existing[idx].score !== gradeEntry.score) {
              const updated = [...existing];
              updated[idx] = gradeEntry;
              next[s.studentId] = updated;
              changed = true;
            }
            return;
          }
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official IPS Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === IPS_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
      const examTitle = targetExam?.title || 'PAS - IPS (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-08';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = IPS_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedIpsViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedIpsViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === IPS_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedIpsViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === IPS_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedIpsViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official IPS Kelas IX imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === IPS_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
      const examTitle = targetExam?.title || 'PAS - IPS (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-08';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = IPS_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedIpsIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedIpsIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === IPS_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedIpsIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === IPS_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedIpsIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure Bahasa Indonesia Kelas VII rescheduled date (2026-12-14) is reflected locally for all roles
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      if (localStorage.getItem('educbt_local_bin_vii_schedule_20261214') === 'true') return;
      const officialBinVii = buildPasDraftExams().find(d => d.id === BIN_VII_EXAM_ID);
      const binViiQuestions = buildPasQuestionsMap()[BIN_VII_EXAM_ID] || [];
      if (officialBinVii) {
        setExams(prev => {
          const idx = prev.findIndex(e => e.id === BIN_VII_EXAM_ID);
          if (idx === -1) {
            return [officialBinVii, ...prev];
          }
          const existing = prev[idx];
          const nextStatus = existing.status === 'ongoing' ? 'ongoing' : 'published';
          const updated: Exam = {
            ...existing,
            dayLabel: officialBinVii.dayLabel,
            examDate: officialBinVii.examDate,
            startTime: officialBinVii.startTime,
            endTime: officialBinVii.endTime,
            status: nextStatus,
            isTokenActive: true,
            token: 'SMPN1PANDAN',
            totalQuestions: binViiQuestions.length || existing.totalQuestions,
          };
          const next = [...prev];
          next[idx] = updated;
          return next;
        });
      }
      if (binViiQuestions.length > 0) {
        setQuestions(prev => {
          if (Array.isArray(prev[BIN_VII_EXAM_ID]) && prev[BIN_VII_EXAM_ID].length > 0) {
            return prev;
          }
          return { ...prev, [BIN_VII_EXAM_ID]: binViiQuestions };
        });
      }
      localStorage.setItem('educbt_local_bin_vii_schedule_20261214', 'true');
    } catch {}
  }, [isAuthenticated]);

  // Ensure official Bahasa Indonesia Kelas VII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === BIN_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Bahasa Indonesia';
      const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = BIN_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedBinViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedBinViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedBinViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedBinViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Bahasa Indonesia Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === BIN_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Bahasa Indonesia';
      const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = BIN_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedBinViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedBinViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedBinViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedBinViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Bahasa Indonesia Kelas IX imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === BIN_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Bahasa Indonesia';
      const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = BIN_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedBinIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedBinIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedBinIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === BIN_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedBinIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Seni Budaya Kelas VII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === SBK_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Seni Budaya';
      const examTitle = targetExam?.title || 'PAS - Seni Budaya (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = SBK_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedSbkViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            const forceCutMutiaFix = ownSession.studentId === 'usr-pd-3148728887' && existing?.score !== ownSession.score;
            if (
              !forceCutMutiaFix &&
              hasValidSessionScore(existing) &&
              (existing!.score as number) >= (ownSession.score ?? 0)
            ) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedSbkViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === SBK_VII_EXAM_ID.toUpperCase()
          );
          const forceCutMutiaFix = currentUser.id === 'usr-pd-3148728887';
          if (existingIdx >= 0) {
            if (existing[existingIdx].score >= importedScore && !(forceCutMutiaFix && existing[existingIdx].score !== importedScore)) {
              return prev;
            }
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: importedScore,
              status: importedScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            return { ...prev, [currentUser.id]: updated };
          }
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedSbkViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          const forceCutMutiaFix = s.studentId === 'usr-pd-3148728887' && existing?.score !== s.score;
          if (
            !forceCutMutiaFix &&
            hasValidSessionScore(existing) &&
            (existing!.score as number) >= (s.score ?? 0)
          ) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const targetScore = s.score ?? 0;
          const existingIdx = existing.findIndex(
            g => g.code.toUpperCase() === SBK_VII_EXAM_ID.toUpperCase()
          );
          const forceCutMutiaFix = s.studentId === 'usr-pd-3148728887';
          if (existingIdx >= 0) {
            if (existing[existingIdx].score >= targetScore && !(forceCutMutiaFix && existing[existingIdx].score !== targetScore)) {
              return;
            }
            const updated = [...existing];
            updated[existingIdx] = {
              ...updated[existingIdx],
              score: targetScore,
              status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
            };
            next[s.studentId] = updated;
            changed = true;
            return;
          }
          const gradeEntry = buildImportedSbkViiGradeEntry(targetScore, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Seni Budaya Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === SBK_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Seni Budaya';
      const examTitle = targetExam?.title || 'PAS - Seni Budaya (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = SBK_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedSbkViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedSbkViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === SBK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedSbkViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === SBK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedSbkViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Seni Budaya Kelas IX imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === SBK_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Seni Budaya';
      const examTitle = targetExam?.title || 'PAS - Seni Budaya (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-09';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = SBK_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedSbkIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (hasValidSessionScore(existing)) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedSbkIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === SBK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedSbkIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (hasValidSessionScore(existing)) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === SBK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedSbkIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official PJOK Kelas VII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PJOK_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
      const examTitle = targetExam?.title || 'PAS - PJOK (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-10';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PJOK_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPjokViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPjokViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPjokViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPjokViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official PJOK Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PJOK_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
      const examTitle = targetExam?.title || 'PAS - PJOK (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-10';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PJOK_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPjokViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPjokViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPjokViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPjokViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Bahasa Inggris Kelas IX imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === ING_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Bahasa Inggris';
      const examTitle = targetExam?.title || 'PAS - Bahasa Inggris (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-10';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = ING_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedIngIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedIngIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === ING_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedIngIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === ING_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedIngIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official PJOK Kelas IX imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PJOK_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
      const examTitle = targetExam?.title || 'PAS - PJOK (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-10';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PJOK_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPjokIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPjokIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPjokIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PJOK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPjokIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure official Bahasa Inggris Kelas VIII imported scores are ALWAYS available locally WITHOUT overwriting any existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === ING_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Bahasa Inggris';
      const examTitle = targetExam?.title || 'PAS - Bahasa Inggris (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-10';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = ING_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedIngViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (hasValidSessionScore(existing)) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedIngViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === ING_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedIngViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (hasValidSessionScore(existing)) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === ING_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedIngViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official Informatika VII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === TIK_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Informatika';
      const examTitle = targetExam?.title || 'PAS - TIK / Informatika (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = TIK_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedTikViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedTikViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedTikViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedTikViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official Informatika VIII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === TIK_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Informatika';
      const examTitle = targetExam?.title || 'PAS - TIK / Informatika (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = TIK_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedTikViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedTikViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedTikViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedTikViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official Informatika IX scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === TIK_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Informatika';
      const examTitle = targetExam?.title || 'PAS - TIK / Informatika (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = TIK_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedTikIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedTikIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedTikIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === TIK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedTikIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PAI VIII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PAI_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Islam & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Islam & Budi Pekerti (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PAI_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPaiViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (hasValidSessionScore(existing)) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPaiViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAI_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPaiViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (hasValidSessionScore(existing)) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAI_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPaiViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PAK VII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PAK_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PAK_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPakViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPakViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPakViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPakViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PAK VIII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PAK_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PAK_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPakViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPakViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPakViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPakViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PAK IX scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PAK_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PAK_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPakIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPakIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPakIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PAK_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPakIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PKT VII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PKT_VII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VII-1 s/d VII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PKT_VII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPktViiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPktViiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPktViiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_VII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPktViiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PKT VIII scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PKT_VIII_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VIII-1 s/d VIII-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PKT_VIII_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPktViiiSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (hasValidSessionScore(existing)) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPktViiiGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPktViiiSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (hasValidSessionScore(existing)) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_VIII_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPktViiiGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure imported official PKT IX scores stay available locally without overwriting existing submitted scores
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const targetExam = examsRef.current.find(e => e.id === PKT_IX_EXAM_ID);
      const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
      const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (IX-1 s/d IX-8)';
      const examDate = targetExam?.examDate || '2026-12-11';
      const kkm = targetExam?.kkm || 75;

      if (currentUser.role === 'siswa') {
        const importedScore = PKT_IX_SCORE_BY_STUDENT_ID[currentUser.id];
        if (importedScore === undefined) return;

        const ownSession = buildImportedPktIxSessions(examDate).find(s => s.studentId === currentUser.id);
        if (ownSession) {
          setExamSessions(prev => {
            const existing = prev.find(s => s.id === ownSession.id);
            if (hasValidSessionScore(existing)) {
              return prev;
            }
            const map = new Map(prev.map(s => [s.id, s]));
            map.set(ownSession.id, ownSession);
            return Array.from(map.values());
          });
        }
        const gradeEntry = buildImportedPktIxGradeEntry(importedScore, { subject: subjectName, examTitle, kkm });
        setStudentGrades(prev => {
          const existing = prev[currentUser.id] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return prev;
          return { ...prev, [currentUser.id]: [gradeEntry, ...existing] };
        });
        return;
      }

      const importedSessions = buildImportedPktIxSessions(examDate);
      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        importedSessions.forEach(s => {
          const existing = map.get(s.id);
          if (hasValidSessionScore(existing)) {
            return;
          }
          map.set(s.id, s);
          changed = true;
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        importedSessions.forEach(s => {
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === PKT_IX_EXAM_ID.toUpperCase()
          );
          if (hasExisting) return;
          const gradeEntry = buildImportedPktIxGradeEntry(s.score ?? 0, { subject: subjectName, examTitle, kkm });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Ensure pulled IPA VII/VIII/IX sessions & submitted scores stay available locally without overwriting newer scores, answers, MTK, or PPKn
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const examMetaMap = new Map(
        examsRef.current
          .filter(e => (IPA_EXAM_IDS as readonly string[]).includes(e.id))
          .map(e => [e.id, e])
      );
      const examDateByExamId: Record<string, string> = {
        'pas-draft-h1-ipa-vii': examMetaMap.get('pas-draft-h1-ipa-vii')?.examDate || '2026-12-07',
        'pas-draft-h1-ipa-viii': examMetaMap.get('pas-draft-h1-ipa-viii')?.examDate || '2026-12-07',
      };
      const correctionSessions = buildIpaCorrectionSessions(examDateByExamId);

      if (currentUser.role === 'siswa') {
        const ownIpaSessions = IPA_PULLED_SESSIONS.filter(
          s => s.studentId === currentUser.id && !IPA_CORRECTION_SESSION_ID_SET.has(s.id)
        );
        const ownCorrections = correctionSessions.filter(s => s.studentId === currentUser.id);
        const ownCorrectionEntries = IPA_CORRECTION_ENTRIES.filter(
          e => e.studentId === currentUser.id
        );
        if (ownIpaSessions.length === 0 && ownCorrections.length === 0) return;

        setExamSessions(prev => {
          const map = new Map(prev.map(s => [s.id, s]));
          let changed = false;
          ownIpaSessions.forEach(s => {
            const existing = map.get(s.id);
            if (s.status === 'submitted' && typeof s.score === 'number') {
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
              changed = true;
            } else if (!existing) {
              map.set(s.id, s);
              changed = true;
            }
          });
          ownCorrections.forEach(s => {
            const existing = map.get(s.id);
            if (
              !existing ||
              existing.status !== 'submitted' ||
              existing.score !== s.score ||
              existing.correctCount !== s.correctCount
            ) {
              map.set(s.id, s);
              changed = true;
            }
          });
          return changed ? Array.from(map.values()) : prev;
        });

        const submittedOwn = ownIpaSessions.filter(
          s => s.status === 'submitted' && typeof s.score === 'number'
        );
        if (submittedOwn.length > 0 || ownCorrectionEntries.length > 0) {
          setStudentGrades(prev => {
            const existing = prev[currentUser.id] || [];
            let nextList = existing;
            let changed = false;
            submittedOwn.forEach(s => {
              const hasExisting = nextList.some(
                g => g.code.toUpperCase() === s.examId.toUpperCase()
              );
              if (hasExisting) return;
              const meta = examMetaMap.get(s.examId);
              const gradeEntry = buildPulledIpaGradeEntry(s, {
                subject: meta?.subject || 'Ilmu Pengetahuan Alam (IPA)',
                examTitle: meta?.title || 'PAS - Ilmu Pengetahuan Alam (IPA)',
                kkm: meta?.kkm || 75,
              });
              nextList = [gradeEntry, ...nextList];
              changed = true;
            });
            ownCorrectionEntries.forEach(entry => {
              const meta = examMetaMap.get(entry.examId);
              const gradeEntry = buildIpaCorrectionGradeEntry(entry, {
                subject: meta?.subject || 'Ilmu Pengetahuan Alam (IPA)',
                examTitle: meta?.title,
                kkm: meta?.kkm || 75,
              });
              const idx = nextList.findIndex(
                g => g.code.toUpperCase() === entry.examId.toUpperCase()
              );
              if (idx === -1) {
                nextList = [gradeEntry, ...nextList];
                changed = true;
              } else if (nextList[idx].score !== gradeEntry.score) {
                const updated = [...nextList];
                updated[idx] = gradeEntry;
                nextList = updated;
                changed = true;
              }
            });
            return changed ? { ...prev, [currentUser.id]: nextList } : prev;
          });
        }
        return;
      }

      setExamSessions(prev => {
        const map = new Map(prev.map(s => [s.id, s]));
        let changed = false;
        IPA_PULLED_SESSIONS.forEach(s => {
          if (IPA_CORRECTION_SESSION_ID_SET.has(s.id)) return;
          const existing = map.get(s.id);
          if (s.status === 'submitted' && typeof s.score === 'number') {
            if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
              return;
            }
            map.set(s.id, s);
            changed = true;
          } else if (!existing) {
            map.set(s.id, s);
            changed = true;
          }
        });
        correctionSessions.forEach(s => {
          const existing = map.get(s.id);
          if (
            !existing ||
            existing.status !== 'submitted' ||
            existing.score !== s.score ||
            existing.correctCount !== s.correctCount
          ) {
            map.set(s.id, s);
            changed = true;
          }
        });
        return changed ? Array.from(map.values()) : prev;
      });
      setStudentGrades(prev => {
        let changed = false;
        const next = { ...prev };
        IPA_PULLED_SESSIONS.forEach(s => {
          if (IPA_CORRECTION_SESSION_ID_SET.has(s.id)) return;
          if (s.status !== 'submitted' || typeof s.score !== 'number') return;
          const existing = next[s.studentId] || [];
          const hasExisting = existing.some(
            g => g.code.toUpperCase() === s.examId.toUpperCase()
          );
          if (hasExisting) return;
          const meta = examMetaMap.get(s.examId);
          const gradeEntry = buildPulledIpaGradeEntry(s, {
            subject: meta?.subject || 'Ilmu Pengetahuan Alam (IPA)',
            examTitle: meta?.title || 'PAS - Ilmu Pengetahuan Alam (IPA)',
            kkm: meta?.kkm || 75,
          });
          next[s.studentId] = [gradeEntry, ...existing];
          changed = true;
        });
        IPA_CORRECTION_ENTRIES.forEach(entry => {
          const existing = next[entry.studentId] || [];
          const meta = examMetaMap.get(entry.examId);
          const gradeEntry = buildIpaCorrectionGradeEntry(entry, {
            subject: meta?.subject || 'Ilmu Pengetahuan Alam (IPA)',
            examTitle: meta?.title,
            kkm: meta?.kkm || 75,
          });
          const idx = existing.findIndex(
            g => g.code.toUpperCase() === entry.examId.toUpperCase()
          );
          if (idx === -1) {
            next[entry.studentId] = [gradeEntry, ...existing];
            changed = true;
          } else if (existing[idx].score !== gradeEntry.score) {
            const updated = [...existing];
            updated[idx] = gradeEntry;
            next[entry.studentId] = updated;
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    } catch {}
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  const staffIdbHydratedRef = useRef<boolean>(false);
  const staffIdbSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load previously persisted sessions from IndexedDB:
  // - For students: load per-session fail-safes belonging to this student
  // - For Admin/Guru: load unlimited-size IndexedDB staff_cache so IPA & prior-day exams never vanish when localStorage overflows 5MB
  useEffect(() => {
    if (!isAuthenticated) {
      staffIdbHydratedRef.current = false;
      return;
    }

    if (currentUser.role !== 'siswa') {
      staffIdbHydratedRef.current = false;
      let cancelled = false;
      offlineStorage.loadStaffSessionsCache().then(cached => {
        if (cancelled) return;
        if (cached && cached.length > 0) {
          setExamSessions(prev => {
            const map = new Map<string, ExamSession>();
            prev.forEach(s => map.set(s.id, s));
            cached.forEach(c => {
              const existing = map.get(c.id);
              const existingAnsCount = existing?.answers ? Object.keys(existing.answers).length : 0;
              const cachedAnsCount = c?.answers ? Object.keys(c.answers).length : 0;
              if (!existing) {
                map.set(c.id, c);
              } else if (c.status === 'submitted' && existing.status !== 'submitted') {
                map.set(c.id, c);
              } else if (
                c.status === existing.status &&
                c.score === existing.score &&
                cachedAnsCount > existingAnsCount
              ) {
                map.set(c.id, c);
              }
            });
            mergeImportedPpknIntoSessionMap(map);
            return Array.from(map.values());
          });
        }
      }).catch(err => {
        console.warn('[OfflineStorage] Staff IndexedDB load note:', err);
      }).finally(() => {
        if (!cancelled) {
          staffIdbHydratedRef.current = true;
        }
      });
      return () => {
        cancelled = true;
      };
    }

    offlineStorage.getAllPersistedSessions().then(persisted => {
      const ownPersisted = (persisted || []).filter(
        p => p.studentId === currentUser.id || (Boolean(currentUser.nisn) && p.studentNisn === currentUser.nisn)
      );
      if (ownPersisted.length > 0) {
        setExamSessions(prev => {
          const map = new Map<string, ExamSession>();
          prev.forEach(s => map.set(s.id, s));
          ownPersisted.forEach(p => {
            const existing = map.get(p.id);
            // Protect locally unsynced submitted session from degradation
            if (!existing || p.status === 'submitted' || (existing.status !== 'submitted' && p.status === 'in_progress')) {
              map.set(p.id, p);
            }
          });
          return Array.from(map.values());
        });
      }
    }).catch(err => {
      console.warn('[OfflineStorage] Initial IndexedDB load note:', err);
    });
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  useEffect(() => {
    // 1. Save session list cleanly (full localStorage + compact fallback + full IndexedDB for staff)
    if (currentUser.role === 'siswa' || staffProctorScopeRef.current.mode !== 'proctor_exam') {
      persistExamSessionsSafe(examSessions);
      if (currentUser.role !== 'siswa' && staffIdbHydratedRef.current) {
        if (staffIdbSaveTimerRef.current) {
          clearTimeout(staffIdbSaveTimerRef.current);
        }
        const snapshotToCache = examSessions;
        staffIdbSaveTimerRef.current = setTimeout(() => {
          offlineStorage.saveStaffSessionsCache(snapshotToCache);
        }, 200);
      }
    }

    // Only persist individual offline fail-safes on the student's own device
    if (currentUser.role !== 'siswa') return;
    examSessions.forEach(s => {
      if (s.studentId === currentUser.id || (Boolean(currentUser.nisn) && s.studentNisn === currentUser.nisn)) {
        try {
          localStorage.setItem(`educbt_session_${s.id}`, JSON.stringify(s));
          offlineStorage.cacheSession(s);
          if (s.status === 'submitted') {
            localStorage.setItem(`educbt_submitted_${s.id}`, JSON.stringify(s));
          }
        } catch {}
      }
    });
  }, [examSessions, currentUser.id, currentUser.role]);

  useEffect(() => {
    try {
      localStorage.setItem('educbt_school', JSON.stringify(schoolProfile));
    } catch {}
  }, [schoolProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('educbt_curr_user', JSON.stringify(currentUser));
    } catch {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('educbt_grades', JSON.stringify(studentGrades));
    } catch (e) {
      console.warn('Storage quota for grades exceeded:', e);
    }
  }, [studentGrades]);

  // Offline Sync Queue & Network Connectivity State
  const [isOnline, setIsOnline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? navigator.onLine : true;
  });

  const getOfflineQueue = (): { id: string; type: 'answer' | 'submit'; sessionId: string; sessionData: ExamSession; timestamp: number }[] => {
    try {
      const q = localStorage.getItem('educbt_offline_sync_queue');
      return q ? JSON.parse(q) : [];
    } catch {
      return [];
    }
  };

  const setOfflineQueue = (items: { id: string; type: 'answer' | 'submit'; sessionId: string; sessionData: ExamSession; timestamp: number }[]) => {
    try {
      localStorage.setItem('educbt_offline_sync_queue', JSON.stringify(items));
      setPendingOfflineSyncCount(items.length);
    } catch (e) {
      console.warn('Queue storage note:', e);
    }
  };

  const [pendingOfflineSyncCount, setPendingOfflineSyncCount] = useState<number>(() => {
    try {
      const q = localStorage.getItem('educbt_offline_sync_queue');
      return q ? JSON.parse(q).length : 0;
    } catch {
      return 0;
    }
  });

  const enqueueOfflineSync = (item: { id: string; type: 'answer' | 'submit'; sessionId: string; sessionData: ExamSession; timestamp: number }) => {
    const queue = getOfflineQueue();
    // Keep newest for same session or queue submit
    const filtered = queue.filter(q => q.sessionId !== item.sessionId || item.type === 'submit');
    const newQueue = [...filtered, item];
    setOfflineQueue(newQueue);
  };

  const examsRef = useRef<Exam[]>(exams);
  examsRef.current = exams;

  const examSessionsRef = useRef<ExamSession[]>(examSessions);
  examSessionsRef.current = examSessions;

  const mergeImportedPpknIntoSessionMap = useCallback((
    map: Map<string, ExamSession>,
    targetExamId?: string
  ) => {
    if (!targetExamId || targetExamId === PPKN_VII_EXAM_ID) {
      const examDateVii =
        examsRef.current.find(e => e.id === PPKN_VII_EXAM_ID)?.examDate || '2026-12-07';
      buildImportedPpknViiSessions(examDateVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PPKN_VIII_EXAM_ID) {
      const examDateViii =
        examsRef.current.find(e => e.id === PPKN_VIII_EXAM_ID)?.examDate || '2026-12-07';
      buildImportedPpknViiiSessions(examDateViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur) {
          map.set(imp.id, imp);
        } else if (cur.status !== 'submitted' || cur.score !== imp.score) {
          map.set(imp.id, {
            ...cur,
            status: 'submitted',
            score: imp.score,
            correctCount: imp.correctCount,
            wrongCount: imp.wrongCount,
            attendanceNotes: imp.attendanceNotes,
            lastActive: imp.lastActive,
          });
        }
      });
    }
    if (!targetExamId || targetExamId === MAT_IX_EXAM_ID) {
      const examDateMatIx =
        examsRef.current.find(e => e.id === MAT_IX_EXAM_ID)?.examDate || '2026-12-08';
      buildImportedMatIxSessions(examDateMatIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(imp.studentId)) {
          if (!cur) {
            map.set(imp.id, imp);
          } else if (cur.status !== 'submitted' || cur.score !== imp.score) {
            map.set(imp.id, {
              ...cur,
              status: 'submitted',
              score: imp.score,
              correctCount: imp.correctCount,
              wrongCount: imp.wrongCount,
              attendanceNotes: imp.attendanceNotes,
              lastActive: imp.lastActive,
            });
          }
        } else if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === MAT_VIII_EXAM_ID) {
      const examDateMatViii =
        examsRef.current.find(e => e.id === MAT_VIII_EXAM_ID)?.examDate || '2026-12-08';
      buildImportedMatViiiSessions(examDateMatViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === IPS_VII_EXAM_ID) {
      const wrongSessionId = `ses-usr-pd-0149024663-${IPS_VII_EXAM_ID}`;
      const wrongCur = map.get(wrongSessionId);
      if (wrongCur && wrongCur.attendanceNotes === 'Nilai resmi IPS Kelas VII (Impor Admin)') {
        map.delete(wrongSessionId);
      }
      const examDateIpsVii =
        examsRef.current.find(e => e.id === IPS_VII_EXAM_ID)?.examDate || '2026-12-08';
      buildImportedIpsViiSessions(examDateIpsVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(imp.studentId)) {
          if (!cur || cur.status !== 'submitted' || cur.score !== imp.score) {
            map.set(imp.id, imp);
          }
          return;
        }
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === IPS_VIII_EXAM_ID) {
      const examDateIpsViii =
        examsRef.current.find(e => e.id === IPS_VIII_EXAM_ID)?.examDate || '2026-12-08';
      buildImportedIpsViiiSessions(examDateIpsViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === IPS_IX_EXAM_ID) {
      const examDateIpsIx =
        examsRef.current.find(e => e.id === IPS_IX_EXAM_ID)?.examDate || '2026-12-08';
      buildImportedIpsIxSessions(examDateIpsIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === BIN_VII_EXAM_ID) {
      const examDateBinVii =
        examsRef.current.find(e => e.id === BIN_VII_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedBinViiSessions(examDateBinVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === BIN_VIII_EXAM_ID) {
      const examDateBinViii =
        examsRef.current.find(e => e.id === BIN_VIII_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedBinViiiSessions(examDateBinViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === BIN_IX_EXAM_ID) {
      const examDateBinIx =
        examsRef.current.find(e => e.id === BIN_IX_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedBinIxSessions(examDateBinIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === SBK_VII_EXAM_ID) {
      const examDateSbkVii =
        examsRef.current.find(e => e.id === SBK_VII_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedSbkViiSessions(examDateSbkVii).forEach(imp => {
        const cur = map.get(imp.id);
        const forceCutMutiaFix = imp.studentId === 'usr-pd-3148728887' && cur?.score !== imp.score;
        if (
          forceCutMutiaFix ||
          !hasValidSessionScore(cur) ||
          (cur!.score as number) < (imp.score ?? 0)
        ) {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === SBK_VIII_EXAM_ID) {
      const examDateSbkViii =
        examsRef.current.find(e => e.id === SBK_VIII_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedSbkViiiSessions(examDateSbkViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === SBK_IX_EXAM_ID) {
      const examDateSbkIx =
        examsRef.current.find(e => e.id === SBK_IX_EXAM_ID)?.examDate || '2026-12-09';
      buildImportedSbkIxSessions(examDateSbkIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!hasValidSessionScore(cur)) {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PJOK_VII_EXAM_ID) {
      const examDatePjokVii =
        examsRef.current.find(e => e.id === PJOK_VII_EXAM_ID)?.examDate || '2026-12-10';
      buildImportedPjokViiSessions(examDatePjokVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PJOK_VIII_EXAM_ID) {
      const examDatePjokViii =
        examsRef.current.find(e => e.id === PJOK_VIII_EXAM_ID)?.examDate || '2026-12-10';
      buildImportedPjokViiiSessions(examDatePjokViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === ING_IX_EXAM_ID) {
      const examDateIngIx =
        examsRef.current.find(e => e.id === ING_IX_EXAM_ID)?.examDate || '2026-12-10';
      buildImportedIngIxSessions(examDateIngIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PJOK_IX_EXAM_ID) {
      const examDatePjokIx =
        examsRef.current.find(e => e.id === PJOK_IX_EXAM_ID)?.examDate || '2026-12-10';
      buildImportedPjokIxSessions(examDatePjokIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === ING_VIII_EXAM_ID) {
      const examDateIngViii =
        examsRef.current.find(e => e.id === ING_VIII_EXAM_ID)?.examDate || '2026-12-10';
      buildImportedIngViiiSessions(examDateIngViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!hasValidSessionScore(cur)) {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === TIK_VII_EXAM_ID) {
      const examDateTikVii =
        examsRef.current.find(e => e.id === TIK_VII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedTikViiSessions(examDateTikVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === TIK_VIII_EXAM_ID) {
      const examDateTikViii =
        examsRef.current.find(e => e.id === TIK_VIII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedTikViiiSessions(examDateTikViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === TIK_IX_EXAM_ID) {
      const examDateTikIx =
        examsRef.current.find(e => e.id === TIK_IX_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedTikIxSessions(examDateTikIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PAI_VIII_EXAM_ID) {
      const examDatePaiViii =
        examsRef.current.find(e => e.id === PAI_VIII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPaiViiiSessions(examDatePaiViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!hasValidSessionScore(cur)) {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PAK_VII_EXAM_ID) {
      const examDatePakVii =
        examsRef.current.find(e => e.id === PAK_VII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPakViiSessions(examDatePakVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PAK_VIII_EXAM_ID) {
      const examDatePakViii =
        examsRef.current.find(e => e.id === PAK_VIII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPakViiiSessions(examDatePakViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PAK_IX_EXAM_ID) {
      const examDatePakIx =
        examsRef.current.find(e => e.id === PAK_IX_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPakIxSessions(examDatePakIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PKT_VII_EXAM_ID) {
      const examDatePktVii =
        examsRef.current.find(e => e.id === PKT_VII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPktViiSessions(examDatePktVii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PKT_VIII_EXAM_ID) {
      const examDatePktViii =
        examsRef.current.find(e => e.id === PKT_VIII_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPktViiiSessions(examDatePktViii).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || targetExamId === PKT_IX_EXAM_ID) {
      const examDatePktIx =
        examsRef.current.find(e => e.id === PKT_IX_EXAM_ID)?.examDate || '2026-12-11';
      buildImportedPktIxSessions(examDatePktIx).forEach(imp => {
        const cur = map.get(imp.id);
        if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
          map.set(imp.id, imp);
        }
      });
    }
    if (!targetExamId || (IPA_EXAM_IDS as readonly string[]).includes(targetExamId)) {
      IPA_PULLED_SESSIONS.forEach(imp => {
        if (targetExamId && imp.examId !== targetExamId) return;
        if (IPA_CORRECTION_SESSION_ID_SET.has(imp.id)) return;
        const cur = map.get(imp.id);
        if (imp.status === 'submitted' && typeof imp.score === 'number') {
          if (!cur || cur.status !== 'submitted' || typeof cur.score !== 'number') {
            map.set(imp.id, imp);
          }
        } else if (!cur) {
          map.set(imp.id, imp);
        }
      });
      const examDateByExamId: Record<string, string> = {
        'pas-draft-h1-ipa-vii':
          examsRef.current.find(e => e.id === 'pas-draft-h1-ipa-vii')?.examDate || '2026-12-07',
        'pas-draft-h1-ipa-viii':
          examsRef.current.find(e => e.id === 'pas-draft-h1-ipa-viii')?.examDate || '2026-12-07',
      };
      buildIpaCorrectionSessions(examDateByExamId).forEach(imp => {
        if (targetExamId && imp.examId !== targetExamId) return;
        const cur = map.get(imp.id);
        if (
          !cur ||
          cur.status !== 'submitted' ||
          cur.score !== imp.score ||
          cur.correctCount !== imp.correctCount
        ) {
          map.set(imp.id, imp);
        }
      });
    }
  }, []);

  const questionsRef = useRef<Record<string, Question[]>>(questions);
  questionsRef.current = questions;

  const isAuthenticatedRef = useRef<boolean>(isAuthenticated);
  isAuthenticatedRef.current = isAuthenticated;

  const activeExamTakingRef = useRef(activeExamTaking);
  activeExamTakingRef.current = activeExamTaking;

  const currentUserRef = useRef(currentUser);
  currentUserRef.current = currentUser;

  const submitExamRef = useRef<(forcedReason?: string) => void>(() => {});
  const finishExamViolationRef = useRef<(reason: string) => void>(() => {});

  const calculateExamScore = (examQList: Question[], answersMap: ExamSession['answers']) => {
    let correctCount = 0;
    let wrongCount = 0;
    let totalScore = 0;

    examQList.forEach(q => {
      const studentAnsObj = answersMap[q.id];
      const studentAns = studentAnsObj?.selectedOption || '';
      let isCorrect = false;

      if (q.type === 'pg_kompleks') {
        const cleanStudent = studentAns.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).sort().join(',');
        const cleanCorrect = q.correctAnswer.split(',').map(s => s.trim().toUpperCase()).filter(Boolean).sort().join(',');
        isCorrect = cleanStudent.length > 0 && cleanStudent === cleanCorrect;
      } else if (q.type === 'benar_salah') {
        try {
          const parsed = JSON.parse(studentAns);
          const allCorrect = (q.statements || []).every(stmt => parsed[stmt.id] === stmt.correctAnswer);
          isCorrect = (q.statements || []).length > 0 && allCorrect;
        } catch {
          isCorrect = false;
        }
      } else if (q.type === 'menjodohkan') {
        try {
          const parsed = JSON.parse(studentAns);
          const allMatched = (q.matchingPairs || []).every(pair => parsed[pair.id] === pair.correctMatch);
          isCorrect = (q.matchingPairs || []).length > 0 && allMatched;
        } catch {
          isCorrect = false;
        }
      } else {
        isCorrect = !!studentAns && studentAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase();
      }

      if (isCorrect) {
        correctCount++;
        totalScore += q.points;
      } else {
        wrongCount++;
      }
    });

    const totalMaxPoints = examQList.reduce((acc, q) => acc + q.points, 0) || 100;
    const finalScore = Math.round((totalScore / totalMaxPoints) * 100);
    return { correctCount, wrongCount, finalScore };
  };

  const fetchedQuestionKeysRef = useRef<Map<string, number>>(new Map());
  const dirtySessionRef = useRef<ExamSession | null>(null);
  const answerSyncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingAnswerClicksRef = useRef<number>(0);
  const hasDoneInitialProgressSyncRef = useRef<Record<string, boolean>>({});
  const questionSyncTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const fetchedSessionSnapshotsRef = useRef<Map<string, number>>(new Map());
  const staffQuestionsFetchedAtRef = useRef<number>(0);

  const [hasLoadedAllSessionsHistory, setHasLoadedAllSessionsHistory] = useState(false);
  const [isSessionStreamLive, setIsSessionStreamLive] = useState(false);
  const [cloudSyncWarning, setCloudSyncWarning] = useState<string | null>(null);
  const clearCloudSyncWarning = useCallback(() => setCloudSyncWarning(null), []);
  const isQuotaError = (err: any): boolean => {
    const code = String(err?.code || '').toLowerCase();
    const msg = String(err?.message || '').toLowerCase();
    return code === 'resource-exhausted' || msg.includes('resource-exhausted') || msg.includes('quota') || msg.includes('no-cost');
  };
  const flagQuotaWarningIfNeeded = (err: any) => {
    if (isQuotaError(err)) {
      setCloudSyncWarning(
        'Kuota harian gratis Firebase Firestore (50.000 pembacaan/hari) telah habis. Perubahan baru di perangkat Admin/Guru belum bisa tersimpan ke cloud sampai kuota reset (pukul 00:00 waktu Pasifik / sekitar 15:00 WIB besok) atau project di-upgrade.'
      );
    }
  };
  const [staffClockTick, setStaffClockTick] = useState<number>(() => Math.floor(Date.now() / 30000));
  const [staffProctorScope, setStaffProctorScopeState] = useState<StaffProctorScope>(() => {
    if (typeof window !== 'undefined') {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('tab') === 'konsol_proktor') {
          const examId = params.get('examId') || '';
          if (examId && examId !== 'ALL') {
            return { mode: 'proctor_exam', examId };
          }
          return { mode: 'proctor_all' };
        }
      } catch {}
    }
    return { mode: 'snapshot_today' };
  });

  const staffProctorScopeRef = useRef<StaffProctorScope>(staffProctorScope);
  staffProctorScopeRef.current = staffProctorScope;

  const setStaffProctorScope = useCallback((next: StaffProctorScope) => {
    setStaffProctorScopeState(prev => {
      if (prev.mode === next.mode && (prev.examId || '') === (next.examId || '')) {
        return prev;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isAuthenticated || currentUser.role === 'siswa') return;
    const id = setInterval(() => {
      setStaffClockTick(Math.floor(Date.now() / 30000));
    }, 30000);
    return () => clearInterval(id);
  }, [isAuthenticated, currentUser.role]);

  // Firestore Sync Helpers for Multi-Device Real-Time Exam
  const syncSessionToFirestore = async (session: ExamSession): Promise<boolean> => {
    try {
      const inferredExamDate =
        session.examDate ||
        examsRef.current.find(e => e.id === session.examId)?.examDate ||
        getTodayIsoDate();
      const shouldClearScore =
        session.score === undefined ||
        session.attendanceStatus === 'sakit' ||
        session.attendanceStatus === 'izin' ||
        session.attendanceStatus === 'absen';
      const sanitizedSession = JSON.parse(
        JSON.stringify({ ...session, examDate: inferredExamDate })
      );
      if (shouldClearScore) {
        sanitizedSession.score = deleteField();
      }
      await setDoc(doc(db, 'examSessions', session.id), sanitizedSession, { merge: true });
      return true;
    } catch (e) {
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Sync session note (device might be offline):', e);
      return false;
    }
  };

  const loadAllExamSessionsFromFirestore = async (): Promise<{
    success: boolean;
    count: number;
    message: string;
  }> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        success: false,
        count: 0,
        message: 'Perangkat sedang offline. Aktifkan internet untuk memuat riwayat seluruh hari.',
      };
    }
    try {
      const snap = await getDocs(collection(db, 'examSessions'));
      const loaded: ExamSession[] = snap.docs.map(d => d.data() as ExamSession);
      setExamSessions(prev => {
        const map = new Map<string, ExamSession>();
        prev.forEach(s => map.set(s.id, s));
        loaded.forEach(remote => {
          const local = map.get(remote.id);
          if (local && local.status === 'submitted' && remote.status !== 'submitted') {
            return;
          }
          map.set(remote.id, remote);
        });
        mergeImportedPpknIntoSessionMap(map);
        return Array.from(map.values());
      });
      setHasLoadedAllSessionsHistory(true);
      return {
        success: true,
        count: loaded.length,
        message: `Berhasil memuat ${loaded.length} data sesi ujian dari seluruh hari (Hari 1–5).`,
      };
    } catch (e) {
      console.warn('[Firestore] Load all examSessions error:', e);
      return {
        success: false,
        count: 0,
        message: 'Gagal memuat data sesi ujian dari Firestore.',
      };
    }
  };

  const loadExamSessionsByExamId = useCallback(async (
    examId: string,
    forceRefresh = false
  ): Promise<{ success: boolean; sessions: ExamSession[]; message: string }> => {
    if (!examId) {
      return { success: false, sessions: [], message: 'Paket ujian belum dipilih.' };
    }
    const existingForExam = examSessionsRef.current.filter(s => s.examId === examId);
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        success: existingForExam.length > 0,
        sessions: existingForExam,
        message: 'Perangkat sedang offline. Menampilkan data yang tersimpan di perangkat.',
      };
    }
    const cacheKey = `snapshot_exam:${examId}`;
    const lastFetched = fetchedSessionSnapshotsRef.current.get(cacheKey) || 0;
    if (!forceRefresh && existingForExam.length > 0 && Date.now() - lastFetched < 300000) {
      return {
        success: true,
        sessions: existingForExam,
        message: `Data nilai termuat (${existingForExam.length} peserta).`,
      };
    }
    try {
      const snap = await getDocs(query(collection(db, 'examSessions'), where('examId', '==', examId)));
      fetchedSessionSnapshotsRef.current.set(cacheKey, Date.now());
      const loaded: ExamSession[] = [];
      snap.docs.forEach(d => {
        const rawRemote = d.data() as ExamSession;
        const remoteSession: ExamSession = { ...rawRemote, id: rawRemote.id || d.id };
        if (remoteSession.status !== 'not_started') {
          loaded.push(remoteSession);
        }
      });
      setExamSessions(prev => {
        const map = new Map<string, ExamSession>();
        prev.forEach(s => {
          if (s.examId !== examId) map.set(s.id, s);
          else if (s.status === 'submitted') map.set(s.id, s);
        });
        loaded.forEach(remote => {
          const local = map.get(remote.id);
          if (local && local.status === 'submitted' && remote.status !== 'submitted') {
            return;
          }
          map.set(remote.id, remote);
        });
        mergeImportedPpknIntoSessionMap(map, examId);
        return Array.from(map.values());
      });
      return {
        success: true,
        sessions: loaded,
        message: `Berhasil memuat ${loaded.length} data peserta dari server.`,
      };
    } catch (e) {
      fetchedSessionSnapshotsRef.current.delete(cacheKey);
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Load examSessions by examId error:', e);
      return {
        success: false,
        sessions: existingForExam,
        message: isQuotaError(e)
          ? 'Kuota harian pembacaan Firebase Firestore habis. Tunggu reset kuota (sekitar pukul 15:00 WIB) atau upgrade project Firebase.'
          : 'Gagal memuat data sesi ujian dari Firestore.',
      };
    }
  }, []);

  const loadClassSessionsFromFirestore = useCallback(async (
    className: string,
    forceRefresh = false
  ): Promise<{ success: boolean; count: number; message: string }> => {
    if (!className || className === 'ALL') {
      return { success: false, count: 0, message: 'Kelas belum dipilih.' };
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return { success: false, count: 0, message: 'Perangkat sedang offline.' };
    }
    const cacheKey = `snapshot_class:${className}`;
    const lastFetched = fetchedSessionSnapshotsRef.current.get(cacheKey) || 0;
    if (!forceRefresh && Date.now() - lastFetched < 300000) {
      return { success: true, count: 0, message: `Data Leger kelas ${className} sudah up-to-date.` };
    }
    try {
      const snap = await getDocs(
        query(collection(db, 'examSessions'), where('studentClass', '==', className))
      );
      fetchedSessionSnapshotsRef.current.set(cacheKey, Date.now());
      const loaded: ExamSession[] = [];
      snap.docs.forEach(d => {
        const rawRemote = d.data() as ExamSession;
        const remoteSession: ExamSession = { ...rawRemote, id: rawRemote.id || d.id };
        if (remoteSession.status !== 'not_started') {
          loaded.push(remoteSession);
        }
      });
      if (loaded.length > 0) {
        setExamSessions(prev => {
          const map = new Map<string, ExamSession>();
          prev.forEach(s => map.set(s.id, s));
          loaded.forEach(remote => {
            const local = map.get(remote.id);
            if (local && local.status === 'submitted' && remote.status !== 'submitted') {
              return;
            }
            map.set(remote.id, remote);
          });
          return Array.from(map.values());
        });
      }
      return {
        success: true,
        count: loaded.length,
        message: `Berhasil memuat ${loaded.length} nilai ujian untuk Kelas ${className}.`,
      };
    } catch (e) {
      fetchedSessionSnapshotsRef.current.delete(cacheKey);
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Load class examSessions error:', e);
      return {
        success: false,
        count: 0,
        message: isQuotaError(e)
          ? `Gagal memuat nilai Kelas ${className}: kuota harian Firebase Firestore habis.`
          : `Gagal memuat nilai Kelas ${className} dari server.`,
      };
    }
  }, []);

  const refreshTodaySessionsFromFirestore = useCallback(async (): Promise<{
    success: boolean;
    count: number;
    message: string;
  }> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        success: false,
        count: 0,
        message: 'Perangkat sedang offline.',
      };
    }
    const todayIso = getTodayIsoDate();
    try {
      const snap = await getDocs(query(collection(db, 'examSessions'), where('examDate', '==', todayIso)));
      fetchedSessionSnapshotsRef.current.set(`snapshot_today:${todayIso}`, Date.now());
      setExamSessions(prev => {
        const map = new Map<string, ExamSession>();
        prev.forEach(s => {
          const effectiveDate = s.examDate || examsRef.current.find(e => e.id === s.examId)?.examDate;
          if (!effectiveDate || effectiveDate !== todayIso) {
            map.set(s.id, s);
          }
        });
        snap.docs.forEach(d => {
          const rawRemote = d.data() as ExamSession;
          const remoteSession: ExamSession = { ...rawRemote, id: rawRemote.id || d.id };
          if (remoteSession.status !== 'not_started') {
            map.set(remoteSession.id, remoteSession);
          }
        });
        mergeImportedPpknIntoSessionMap(map);
        return Array.from(map.values());
      });
      return {
        success: true,
        count: snap.docs.length,
        message: `Data hari ini berhasil disegarkan (${snap.docs.length} sesi).`,
      };
    } catch (e) {
      console.warn('[Firestore] Refresh today examSessions error:', e);
      return {
        success: false,
        count: 0,
        message: 'Gagal menyegarkan data sesi hari ini.',
      };
    }
  }, []);

  const loadExamQuestionsFromFirestore = async (examId: string, forceRefresh = false) => {
    if (!examId || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
    const lastFetched = fetchedQuestionKeysRef.current.get(examId) || 0;
    const hasLocalQuestions = (questionsRef.current[examId]?.length || 0) > 0;
    let persistedFetchAt = 0;
    try {
      persistedFetchAt = Number(localStorage.getItem(`educbt_q_fetched_at_${examId}`) || 0);
    } catch {}
    const latestFetchAt = Math.max(lastFetched, persistedFetchAt);
    // Cache question bundles for 4 hours locally so student resets/re-logins incur 0 extra reads
    if (!forceRefresh && hasLocalQuestions && (Date.now() - latestFetchAt < 4 * 60 * 60 * 1000 || examId.startsWith('pas-draft-'))) {
      return;
    }
    fetchedQuestionKeysRef.current.set(examId, Date.now());
    try {
      const snap = await getDoc(doc(db, 'examQuestions', examId));
      if (snap.exists()) {
        const data = snap.data() as { questions?: Question[] };
        if (Array.isArray(data?.questions)) {
          try {
            localStorage.setItem(`educbt_q_fetched_at_${examId}`, String(Date.now()));
          } catch {}
          setQuestions(prev => ({
            ...prev,
            [examId]: data.questions!,
          }));
        }
      }
    } catch (e) {
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Load examQuestions note:', e);
    }
  };

  // Local-only checkpoint buffering: answers & progress are persisted instantaneously in IndexedDB/localStorage
  // and synced to Firestore in one batch when the student submits (saves >90% daily Firestore writes & reads).
  const scheduleAnswerSyncToFirestore = (session: ExamSession) => {
    dirtySessionRef.current = session;
    pendingAnswerClicksRef.current += 1;
  };

  const clearScheduledAnswerSync = () => {
    if (answerSyncTimerRef.current) {
      clearTimeout(answerSyncTimerRef.current);
      answerSyncTimerRef.current = null;
    }
    pendingAnswerClicksRef.current = 0;
    dirtySessionRef.current = null;
  };

  const syncQuestionsToFirestoreDebounced = (examId: string, qList: Question[]) => {
    if (questionSyncTimersRef.current[examId]) {
      clearTimeout(questionSyncTimersRef.current[examId]);
    }
    questionSyncTimersRef.current[examId] = setTimeout(() => {
      delete questionSyncTimersRef.current[examId];
      if (typeof navigator === 'undefined' || navigator.onLine) {
        setDoc(
          doc(db, 'examQuestions', examId),
          {
            examId,
            questions: qList,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(e => {
          console.warn('[Firestore] Sync examQuestions note:', e);
        });
      }
    }, 800);
  };

  const syncPendingOfflineData = async (): Promise<{ success: boolean; message: string; count: number }> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return {
        success: false,
        message: 'Perangkat masih offline. Pastikan koneksi internet aktif untuk menyinkronkan data.',
        count: getOfflineQueue().length,
      };
    }

    const queue = getOfflineQueue();
    let syncedCount = 0;

    try {
      // 1. Only flush pending session if it has already been submitted (avoid intermediate in_progress writes)
      if (dirtySessionRef.current && dirtySessionRef.current.status === 'submitted') {
        const pendingActive = dirtySessionRef.current;
        dirtySessionRef.current = null;
        await syncSessionToFirestore(pendingActive);
        offlineStorage.markAnswersSynced(pendingActive.id);
        syncedCount++;
      }

      // 2. Process items from offline queue
      const latestSessions = examSessionsRef.current;
      if (queue.length > 0) {
        for (const item of queue) {
          const currentInState = latestSessions.find(s => s.id === item.sessionId);
          const sessionToUpload: ExamSession = {
            ...(currentInState || item.sessionData),
            isOfflineSynced: true,
          };
          await syncSessionToFirestore(sessionToUpload);
          syncedCount++;
        }
        setOfflineQueue([]);
      }

      // 3. Also ensure any submitted sessions in state marked as isOfflineSynced === false are pushed
      const unsyncedSessions = latestSessions.filter(
        s => s.status === 'submitted' && (s.isOfflineSynced === false || s.lastActive?.includes('Offline'))
      );

      for (const s of unsyncedSessions) {
        const syncedSession: ExamSession = {
          ...s,
          isOfflineSynced: true,
          lastActive: 'Selesai (Tersinkron Online)',
        };
        await syncSessionToFirestore(syncedSession);
        syncedCount++;
      }

      if (unsyncedSessions.length > 0) {
        setExamSessions(prev =>
          prev.map(s => {
            if (unsyncedSessions.some(u => u.id === s.id)) {
              return { ...s, isOfflineSynced: true, lastActive: 'Selesai (Tersinkron Online)' };
            }
            return s;
          })
        );
      }

      return {
        success: true,
        message: `Sinkronisasi berhasil! ${syncedCount > 0 ? `${syncedCount} sesi ujian telah terkirim ke server pengawas.` : 'Semua jawaban sudah mutakhir di server.'}`,
        count: syncedCount,
      };
    } catch (e) {
      console.warn('Sync pending data error:', e);
      return {
        success: false,
        message: 'Gagal menyinkronkan ke server. Silakan periksa koneksi internet Anda.',
        count: queue.length,
      };
    }
  };

  // Track whether we explicitly called disableNetwork(db) so enableNetwork(db) is NEVER
  // invoked while Firestore's WatchStream is already active (prevents "Target ID already exists").
  const isFirestoreNetworkDisabledRef = useRef<boolean>(false);

  // Real-time network listeners: native online/offline events + low-frequency (5 min) visible heartbeat
  useEffect(() => {
    const pauseFirestoreNetwork = () => {
      if (!isFirestoreNetworkDisabledRef.current) {
        isFirestoreNetworkDisabledRef.current = true;
        disableNetwork(db).catch(() => {});
      }
    };

    const resumeFirestoreNetwork = (): Promise<void> => {
      if (isFirestoreNetworkDisabledRef.current) {
        isFirestoreNetworkDisabledRef.current = false;
        return enableNetwork(db).catch(() => {});
      }
      return Promise.resolve();
    };

    const handleOnline = () => {
      setIsOnline(true);
      resumeFirestoreNetwork().finally(() => {
        setTimeout(() => {
          syncPendingOfflineData();
        }, 400);
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      pauseFirestoreNetwork();
    };

    const handleVisibilityOrPageHide = () => {
      if (
        document.visibilityState === 'hidden' &&
        dirtySessionRef.current?.status === 'submitted' &&
        navigator.onLine
      ) {
        const pending = dirtySessionRef.current;
        clearScheduledAnswerSync();
        syncSessionToFirestore(pending);
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    document.addEventListener('visibilitychange', handleVisibilityOrPageHide);
    window.addEventListener('pagehide', handleVisibilityOrPageHide);

    // Lightweight CDN probe every 5 minutes ONLY when tab is visible & authenticated (cuts Vercel CDN requests by >98%)
    const probe = async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setIsOnline(false);
        pauseFirestoreNetwork();
        return;
      }
      if (!isAuthenticatedRef.current || document.visibilityState !== 'visible') {
        return;
      }
      try {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 3000);
        await fetch('/manifest.json?_t=' + Date.now(), { method: 'HEAD', signal: controller.signal });
        clearTimeout(tid);
        setIsOnline(true);
        resumeFirestoreNetwork();
      } catch {
        setIsOnline(false);
      }
    };
    const heartbeatTimer = setInterval(probe, 300000);

    // Initial sync/network check on mount
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOnline(false);
      pauseFirestoreNetwork();
    } else if (typeof navigator !== 'undefined' && navigator.onLine) {
      const q = getOfflineQueue();
      if (q.length > 0) {
        setTimeout(() => syncPendingOfflineData(), 500);
      }
    }

    return () => {
      clearInterval(heartbeatTimer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      document.removeEventListener('visibilitychange', handleVisibilityOrPageHide);
      window.removeEventListener('pagehide', handleVisibilityOrPageHide);
    };
  }, []);

  const syncExamToFirestore = async (exam: Exam): Promise<boolean> => {
    try {
      const sanitizedExam = JSON.parse(JSON.stringify(exam));
      await setDoc(doc(db, 'exams', exam.id), sanitizedExam, { merge: true });
      return true;
    } catch (e) {
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Sync exam note:', e);
      return false;
    }
  };

  const syncBroadcastToFirestore = async (bc: ProctorBroadcastMessage) => {
    try {
      await setDoc(doc(db, 'broadcasts', bc.id), bc, { merge: true });
    } catch (e) {
      flagQuotaWarningIfNeeded(e);
      console.warn('[Firestore] Sync broadcast note:', e);
    }
  };

  const refreshExamsFromFirestore = useCallback(async (): Promise<{ success: boolean; message: string }> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return { success: false, message: 'Perangkat sedang offline.' };
    }
    try {
      const todayIso = getTodayIsoDate();
      if (currentUserRef.current.role === 'siswa') {
        const [todaySnap, ongoingSnap] = await Promise.all([
          getDocs(query(collection(db, 'exams'), where('examDate', '==', todayIso))),
          getDocs(query(collection(db, 'exams'), where('status', '==', 'ongoing'))),
        ]);
        const mergedMap = new Map<string, Exam>();
        examsRef.current.forEach(e => {
          if (e.examDate === todayIso || e.status === 'ongoing') {
            mergedMap.set(e.id, e);
          }
        });
        [...todaySnap.docs, ...ongoingSnap.docs].forEach(d => {
          const examData = d.data() as Exam;
          mergedMap.set(examData.id || d.id, { ...examData, id: examData.id || d.id });
        });
        if (todayIso === '2026-12-14' && !mergedMap.has(BIN_VII_EXAM_ID)) {
          const officialBinVii = buildPasDraftExams().find(d => d.id === BIN_VII_EXAM_ID);
          if (officialBinVii) {
            mergedMap.set(BIN_VII_EXAM_ID, officialBinVii);
          }
        }
        setExams(Array.from(mergedMap.values()));
        return { success: true, message: 'Jadwal ujian berhasil disegarkan.' };
      } else {
        const snap = await getDocs(collection(db, 'exams'));
        const loaded = snap.docs.map(d => {
          const examData = d.data() as Exam;
          return { ...examData, id: examData.id || d.id };
        });
        if (loaded.length > 0) {
          setExams(loaded);
        }
        return { success: true, message: `Berhasil menyegarkan ${loaded.length} jadwal ujian.` };
      }
    } catch (e) {
      flagQuotaWarningIfNeeded(e);
      return {
        success: false,
        message: isQuotaError(e)
          ? 'Kuota harian Firebase Firestore penuh. Gunakan jadwal yang sudah tersimpan atau tunggu reset kuota.'
          : 'Gagal menyegarkan jadwal dari server.',
      };
    }
  }, []);

  // Core Real-time Firestore Listeners: exams (and broadcasts for staff only; students fetch broadcasts once to save 12,000+ reads)
  useEffect(() => {
    if (!isAuthenticated) return;

    try {
      const createStreamErrorHandler = (path: string) => (error: any) => {
        if (error?.code === 'permission-denied') {
          handleFirestoreError(error, OperationType.LIST, path);
        }
        flagQuotaWarningIfNeeded(error);
        console.warn(`[Firestore] Stream transport interrupted on ${path} (auto-reconnecting):`, error?.message || error);
        if ((typeof navigator !== 'undefined' && !navigator.onLine) || error?.code === 'unavailable') {
          setIsOnline(false);
        }
      };

      const todayIso = getTodayIsoDate();

      if (currentUser.role === 'siswa') {
        const todayExamsMap = new Map<string, Exam>();
        const ongoingExamsMap = new Map<string, Exam>();
        let receivedToday = false;
        let receivedOngoing = false;

        const commitStudentExams = () => {
          if (!receivedToday && !receivedOngoing) return;
          const combined = new Map<string, Exam>();
          todayExamsMap.forEach((v, k) => combined.set(k, v));
          ongoingExamsMap.forEach((v, k) => combined.set(k, v));
          if (todayIso === '2026-12-14' && !combined.has(BIN_VII_EXAM_ID)) {
            const officialBinVii = buildPasDraftExams().find(d => d.id === BIN_VII_EXAM_ID);
            if (officialBinVii) {
              combined.set(BIN_VII_EXAM_ID, officialBinVii);
            }
          }
          if (combined.size === 0 && examsRef.current.length > 0 && typeof navigator !== 'undefined' && !navigator.onLine) {
            return;
          }
          setExams(Array.from(combined.values()));
        };

        const unsubTodayExams = onSnapshot(
          query(collection(db, 'exams'), where('examDate', '==', todayIso)),
          snap => {
            setIsOnline(true);
            if (snap.metadata.fromCache && snap.docs.length === 0 && typeof navigator !== 'undefined' && !navigator.onLine) {
              return;
            }
            receivedToday = true;
            todayExamsMap.clear();
            snap.docs.forEach(d => {
              const examData = d.data() as Exam;
              const id = examData.id || d.id;
              todayExamsMap.set(id, { ...examData, id });
            });
            commitStudentExams();
          },
          createStreamErrorHandler('exams_today')
        );

        const unsubOngoingExams = onSnapshot(
          query(collection(db, 'exams'), where('status', '==', 'ongoing')),
          snap => {
            setIsOnline(true);
            if (snap.metadata.fromCache && snap.docs.length === 0 && typeof navigator !== 'undefined' && !navigator.onLine) {
              return;
            }
            receivedOngoing = true;
            ongoingExamsMap.clear();
            snap.docs.forEach(d => {
              const examData = d.data() as Exam;
              const id = examData.id || d.id;
              ongoingExamsMap.set(id, { ...examData, id });
            });
            commitStudentExams();
          },
          createStreamErrorHandler('exams_ongoing')
        );

        // Fetch at most 3 recent broadcasts once on student login (eliminates 834 always-on WatchStreams)
        if (typeof navigator === 'undefined' || navigator.onLine) {
          getDocs(query(collection(db, 'broadcasts'), limit(3)))
            .then(snap => {
              if (snap.empty) return;
              setBroadcastMessages(snap.docs.map(d => {
                const bc = d.data() as ProctorBroadcastMessage;
                return { ...bc, id: bc.id || d.id };
              }));
            })
            .catch(err => flagQuotaWarningIfNeeded(err));
        }

        return () => {
          unsubTodayExams();
          unsubOngoingExams();
        };
      }

      const unsubExams = onSnapshot(collection(db, 'exams'), snap => {
        setIsOnline(true);
        const changes = snap.docChanges();
        if (changes.length > 0) {
          setExams(prev => {
            const map = new Map<string, Exam>();
            prev.forEach(e => map.set(e.id, e));
            changes.forEach(change => {
              if (change.type === 'removed') {
                map.delete(change.doc.id);
              } else {
                const examData = change.doc.data() as Exam;
                map.set(examData.id || change.doc.id, examData);
              }
            });
            return Array.from(map.values());
          });
        }
      }, createStreamErrorHandler('exams'));

      const unsubBroadcasts = onSnapshot(query(collection(db, 'broadcasts'), limit(10)), snap => {
        setIsOnline(true);
        const changes = snap.docChanges();
        if (changes.length > 0) {
          setBroadcastMessages(prev => {
            const map = new Map<string, ProctorBroadcastMessage>();
            prev.forEach(b => map.set(b.id, b));
            changes.forEach(change => {
              if (change.type === 'removed') {
                map.delete(change.doc.id);
              } else {
                const bcData = change.doc.data() as ProctorBroadcastMessage;
                map.set(bcData.id || change.doc.id, bcData);
              }
            });
            return Array.from(map.values());
          });
        }
      }, createStreamErrorHandler('broadcasts'));

      return () => {
        unsubExams();
        unsubBroadcasts();
      };
    } catch (e) {
      console.warn('[Firestore] Subscriptions setup note:', e);
    }
  }, [isAuthenticated, currentUser.id, currentUser.role]);

  // Staff examQuestions one-time cached fetch (prevents re-reading all 36 question bundles on every tab switch)
  const shouldLoadStaffQuestions =
    isAuthenticated &&
    currentUser.role !== 'siswa' &&
    staffProctorScope.mode !== 'proctor_exam';

  useEffect(() => {
    if (!shouldLoadStaffQuestions) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    let persistedStaffQAt = 0;
    try {
      persistedStaffQAt = Number(localStorage.getItem('educbt_staff_questions_synced_at') || 0);
    } catch {}
    const latestStaffQAt = Math.max(staffQuestionsFetchedAtRef.current, persistedStaffQAt);
    if (Date.now() - latestStaffQAt < 6 * 60 * 60 * 1000 && Object.keys(questionsRef.current).length >= 20) {
      return;
    }
    staffQuestionsFetchedAtRef.current = Date.now();
    let cancelled = false;
    getDocs(collection(db, 'examQuestions'))
      .then(snap => {
        if (cancelled) return;
        setIsOnline(true);
        try {
          localStorage.setItem('educbt_staff_questions_synced_at', String(Date.now()));
        } catch {}
        setQuestions(prev => {
          const next = { ...prev };
          snap.docs.forEach(d => {
            const data = d.data() as { examId?: string; questions?: Question[] };
            const targetExamId = data.examId || d.id;
            if (Array.isArray(data.questions)) {
              next[targetExamId] = data.questions;
            }
          });
          return next;
        });
      })
      .catch(error => {
        if (cancelled) return;
        staffQuestionsFetchedAtRef.current = 0;
        if (error?.code === 'permission-denied') {
          handleFirestoreError(error, OperationType.LIST, 'examQuestions');
        }
        flagQuotaWarningIfNeeded(error);
        console.warn('[Firestore] One-time examQuestions fetch note:', error?.message || error);
      });
    return () => {
      cancelled = true;
    };
  }, [shouldLoadStaffQuestions]);

  // Resolve Staff examSessions plan so only ACTIVE ongoing exams open a real-time WatchStream (and scoped per-examId!)
  const resolvedStaffSessionPlan = (() => {
    if (!isAuthenticated || currentUser.role === 'siswa') return 'none';
    const now = new Date(staffClockTick * 30000);
    const todayIso = getTodayIsoDate(now);

    if (staffProctorScope.mode === 'idle') return 'idle';

    if (staffProctorScope.mode === 'snapshot_today') {
      return `snapshot_today:${todayIso}`;
    }

    if (staffProctorScope.mode === 'snapshot_exam') {
      return staffProctorScope.examId ? `snapshot_exam:${staffProctorScope.examId}` : 'idle';
    }

    if (staffProctorScope.mode === 'proctor_exam') {
      const targetId = staffProctorScope.examId;
      if (!targetId) return 'idle';
      const targetExam = exams.find(e => e.id === targetId);
      if (!targetExam) return 'idle';
      if (isExamLiveNow(targetExam, now)) {
        return `live_exam:${targetExam.id}`;
      }
      const timing = getExamTimingStatus(targetExam, now);
      if (timing === 'completed' || timing === 'after_time') {
        return `snapshot_exam:${targetExam.id}`;
      }
      return 'idle';
    }

    if (staffProctorScope.mode === 'proctor_all') {
      const hasAnyLiveExam = exams.some(e => isExamLiveNow(e, now));
      if (hasAnyLiveExam) {
        return `live_today:${todayIso}`;
      }
      return exams.length > 0 ? `snapshot_today:${todayIso}` : 'idle';
    }

    return 'idle';
  })();

  // Staff examSessions scoped subscription / one-time snapshot (cuts multi-tab & non-live real-time reads dramatically)
  useEffect(() => {
    if (!isAuthenticated || currentUser.role === 'siswa') {
      setIsSessionStreamLive(false);
      return;
    }

    if (resolvedStaffSessionPlan === 'none' || resolvedStaffSessionPlan === 'idle') {
      setIsSessionStreamLive(false);
      return;
    }

    const [planType, planTarget] = resolvedStaffSessionPlan.split(':');
    let cancelled = false;

    const handleSessionError = (error: any) => {
      if (error?.code === 'permission-denied') {
        handleFirestoreError(error, OperationType.LIST, 'examSessions');
      }
      console.warn('[Firestore] Stream transport interrupted on examSessions (auto-reconnecting):', error?.message || error);
      if ((typeof navigator !== 'undefined' && !navigator.onLine) || error?.code === 'unavailable') {
        setIsOnline(false);
      }
    };

    if (planType === 'live_exam' && planTarget) {
      setIsSessionStreamLive(true);
      const unsub = onSnapshot(
        query(collection(db, 'examSessions'), where('examId', '==', planTarget)),
        snap => {
          setIsOnline(true);
          setExamSessions(prev => {
            const map = new Map<string, ExamSession>();
            prev.forEach(s => {
              if (s.examId !== planTarget) {
                map.set(s.id, s);
              }
            });
            snap.docs.forEach(d => {
              const rawRemote = d.data() as ExamSession;
              const remoteSession: ExamSession = {
                ...rawRemote,
                id: rawRemote.id || d.id,
              };
              if (remoteSession.status !== 'not_started') {
                map.set(remoteSession.id, remoteSession);
              }
            });
            mergeImportedPpknIntoSessionMap(map, planTarget);
            return Array.from(map.values());
          });
        },
        handleSessionError
      );
      return () => unsub();
    }

    if (planType === 'live_today' && planTarget) {
      setIsSessionStreamLive(true);
      const unsub = onSnapshot(
        query(collection(db, 'examSessions'), where('examDate', '==', planTarget)),
        snap => {
          setIsOnline(true);
          setExamSessions(prev => {
            const map = new Map<string, ExamSession>();
            prev.forEach(s => {
              const effectiveDate = s.examDate || examsRef.current.find(e => e.id === s.examId)?.examDate;
              if (!effectiveDate || effectiveDate !== planTarget) {
                map.set(s.id, s);
              }
            });
            snap.docs.forEach(d => {
              const rawRemote = d.data() as ExamSession;
              const remoteSession: ExamSession = {
                ...rawRemote,
                id: rawRemote.id || d.id,
              };
              if (remoteSession.status !== 'not_started') {
                map.set(remoteSession.id, remoteSession);
              }
            });
            mergeImportedPpknIntoSessionMap(map);
            return Array.from(map.values());
          });
        },
        handleSessionError
      );
      return () => unsub();
    }

    // One-time snapshot mode (5-minute cache to prevent redundant full-session reads across tab switches)
    setIsSessionStreamLive(false);
    const lastSnapshotAt = fetchedSessionSnapshotsRef.current.get(resolvedStaffSessionPlan) || 0;
    if (Date.now() - lastSnapshotAt < 300000) {
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return;
    }

    const q =
      planType === 'snapshot_exam' && planTarget
        ? query(collection(db, 'examSessions'), where('examId', '==', planTarget))
        : query(collection(db, 'examSessions'), where('examDate', '==', planTarget));

    getDocs(q)
      .then(snap => {
        if (cancelled) return;
        fetchedSessionSnapshotsRef.current.set(resolvedStaffSessionPlan, Date.now());
        setIsOnline(true);
        setExamSessions(prev => {
          const map = new Map<string, ExamSession>();
          prev.forEach(s => {
            if (planType === 'snapshot_exam') {
              if (s.examId !== planTarget) map.set(s.id, s);
            } else {
              const effectiveDate = s.examDate || examsRef.current.find(e => e.id === s.examId)?.examDate;
              if (!effectiveDate || effectiveDate !== planTarget) {
                map.set(s.id, s);
              }
            }
          });
          snap.docs.forEach(d => {
            const rawRemote = d.data() as ExamSession;
            const remoteSession: ExamSession = {
              ...rawRemote,
              id: rawRemote.id || d.id,
            };
            if (remoteSession.status !== 'not_started') {
              map.set(remoteSession.id, remoteSession);
            }
          });
          mergeImportedPpknIntoSessionMap(map, planType === 'snapshot_exam' ? planTarget : undefined);
          return Array.from(map.values());
        });
      })
      .catch(err => {
        if (!cancelled) {
          fetchedSessionSnapshotsRef.current.delete(resolvedStaffSessionPlan);
          flagQuotaWarningIfNeeded(err);
          console.warn('[Firestore] Snapshot examSessions note:', err?.message || err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, currentUser.id, currentUser.role, resolvedStaffSessionPlan]);

  // Stable key for today's & any ongoing student exams so session listeners include activated rescheduled exams
  const todayStudentExamIdsKey =
    isAuthenticated && currentUser.role === 'siswa'
      ? (() => {
          const todayIso = getTodayIsoDate();
          const studentKelas = currentUser.kelas || '';
          const normalizeAgama = (a: string) => a.toLowerCase().replace('katholik', 'katolik').trim();
          const studentAgamaNorm = normalizeAgama(currentUser.agama || 'Islam');
          return exams
            .filter(e => {
              if (e.status === 'draft') return false;
              if (e.status !== 'ongoing' && e.examDate !== todayIso) return false;
              if (e.requiredAgama && normalizeAgama(e.requiredAgama) !== studentAgamaNorm) return false;
              if (studentKelas && e.targetClasses && e.targetClasses.length > 0 && !e.targetClasses.includes(studentKelas)) {
                return false;
              }
              return true;
            })
            .sort((a, b) => {
              if (a.status === 'ongoing' && b.status !== 'ongoing') return -1;
              if (b.status === 'ongoing' && a.status !== 'ongoing') return 1;
              return (a.startTime || '').localeCompare(b.startTime || '');
            })
            .slice(0, 6)
            .map(e => e.id)
            .join('|');
        })()
      : '';

  // For students, subscribe ONLY to today's max 2 examSession documents (never reads Day 1-4 history)
  useEffect(() => {
    if (!isAuthenticated || currentUser.role !== 'siswa' || !todayStudentExamIdsKey) return;
    const examIds = todayStudentExamIdsKey.split('|').filter(Boolean);
    const unsubs = examIds.map(examId => {
      const sessionDocId = `ses-${currentUser.id}-${examId}`;
      return onSnapshot(
        doc(db, 'examSessions', sessionDocId),
        snap => {
          setIsOnline(true);
          if (!snap.exists()) {
            let hasUnsyncedOffline = false;
            try {
              const rawSub = localStorage.getItem(`educbt_submitted_${sessionDocId}`);
              if (rawSub) {
                const parsedSub = JSON.parse(rawSub);
                if (parsedSub?.isOfflineSynced === false) {
                  hasUnsyncedOffline = true;
                }
              }
            } catch {}
            if (!hasUnsyncedOffline) {
              offlineStorage.clearSessionCache(sessionDocId);
              try {
                localStorage.removeItem(`educbt_submitted_${sessionDocId}`);
                localStorage.removeItem(`educbt_session_${sessionDocId}`);
                localStorage.removeItem(`educbt_answers_${sessionDocId}`);
                localStorage.removeItem(`educbt_progress_${sessionDocId}`);
              } catch {}
              setStudentGrades(prev => {
                const list = prev[currentUser.id];
                if (!list || list.length === 0) return prev;
                const examObj = examsRef.current.find(e => e.id === examId);
                const filtered = list.filter(
                  g =>
                    g.code.toLowerCase() !== examId.toLowerCase() &&
                    (!examObj || g.subject.toLowerCase() !== examObj.subject.toLowerCase())
                );
                return filtered.length === list.length ? prev : { ...prev, [currentUser.id]: filtered };
              });
              setExamSessions(prev => prev.filter(s => s.id !== sessionDocId));
            }
            return;
          }
          const remoteSession = snap.data() as ExamSession;
          if (remoteSession.status === 'not_started') {
            offlineStorage.clearSessionCache(sessionDocId);
            try {
              localStorage.removeItem(`educbt_submitted_${sessionDocId}`);
              localStorage.removeItem(`educbt_session_${sessionDocId}`);
              localStorage.removeItem(`educbt_answers_${sessionDocId}`);
              localStorage.removeItem(`educbt_progress_${sessionDocId}`);
            } catch {}
            setExamSessions(prev => prev.filter(s => s.id !== sessionDocId));
            return;
          }
          setExamSessions(prev => {
            const map = new Map<string, ExamSession>();
            prev.forEach(s => map.set(s.id, s));
            const localSession = map.get(remoteSession.id);
            if (localSession && localSession.status === 'submitted' && remoteSession.status !== 'submitted') {
              if (typeof navigator !== 'undefined' && navigator.onLine) {
                syncSessionToFirestore(localSession);
              }
              return prev;
            }
            map.set(remoteSession.id, remoteSession);
            return Array.from(map.values());
          });
        },
        error => {
          if (error?.code === 'permission-denied') {
            handleFirestoreError(error, OperationType.GET, `examSessions/${sessionDocId}`);
          }
          console.warn('[Firestore] Student session doc note:', error?.message || error);
          if ((typeof navigator !== 'undefined' && !navigator.onLine) || error?.code === 'unavailable') {
            setIsOnline(false);
          }
        }
      );
    });

    return () => {
      unsubs.forEach(u => u());
    };
  }, [isAuthenticated, currentUser.id, currentUser.role, todayStudentExamIdsKey]);

  // For logged-in students, pre-fetch ongoing/ready exam questions ONLY when missing locally
  useEffect(() => {
    if (!isAuthenticated || currentUser.role !== 'siswa') return;
    const todayIso = getTodayIsoDate();
    const studentKelas = currentUser.kelas || '';
    const normalizeAgama = (a: string) => a.toLowerCase().replace('katholik', 'katolik').trim();
    const studentAgamaNorm = normalizeAgama(currentUser.agama || 'Islam');

    exams.forEach(exam => {
      const timing = getExamTimingStatus(exam);
      if (timing !== 'ongoing' && timing !== 'ready') return;
      if (exam.status !== 'ongoing' && exam.examDate !== todayIso) return;
      if (exam.requiredAgama && normalizeAgama(exam.requiredAgama) !== studentAgamaNorm) return;
      if (studentKelas && exam.targetClasses && exam.targetClasses.length > 0 && !exam.targetClasses.includes(studentKelas)) {
        return;
      }
      if (!(questionsRef.current[exam.id]?.length)) {
        loadExamQuestionsFromFirestore(exam.id);
      }
    });
  }, [isAuthenticated, currentUser.role, currentUser.kelas, currentUser.agama, exams]);

  // Exam timer countdown effect during active test (updates global examSessions every 15s to prevent 1s localStorage thrashing on Android)
  useEffect(() => {
    if (!activeExamTaking || activeExamTaking.session.status !== 'in_progress') return;

    const timer = setInterval(() => {
      setActiveExamTaking(prev => {
        if (!prev) return null;
        if (prev.session.remainingSeconds <= 1) {
          // Auto submit via latest ref so latest answers are preserved when timer hits 0
          clearInterval(timer);
          setTimeout(() => submitExamRef.current(), 50);
          return {
            ...prev,
            session: {
              ...prev.session,
              remainingSeconds: 0,
            },
          };
        }
        const updatedRemaining = prev.session.remainingSeconds - 1;
        const updatedSession = {
          ...prev.session,
          remainingSeconds: updatedRemaining,
        };

        if (updatedRemaining % 15 === 0 || updatedRemaining <= 5) {
          setExamSessions(all =>
            all.map(s => (s.id === updatedSession.id ? updatedSession : s))
          );
        }

        return {
          ...prev,
          session: updatedSession,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeExamTaking?.session?.id, activeExamTaking?.session?.status]);

  // Sync active exam state with Android Kiosk APK & expose instant-finish hook for exit/unpin detection
  useEffect(() => {
    const isTakingNow = activeExamTaking?.session?.status === 'in_progress';
    notifyKioskExamActive(Boolean(isTakingNow));

    const win = window as unknown as {
      __finishExamFromKiosk?: (reason: string) => void;
    };
    win.__finishExamFromKiosk = (reason: string) => {
      finishExamViolationRef.current(reason);
    };

    return () => {
      if (!activeExamTaking || activeExamTaking.session.status !== 'in_progress') {
        notifyKioskExamActive(false);
      }
    };
  }, [activeExamTaking?.session?.status]);

  const setCurrentUser = (user: User) => {
    setCurrentUserState(user);
    // If student is currently taking exam and switching out, exit exam cleanly
    if (activeExamTaking) {
      setActiveExamTaking(null);
    }
  };

  const switchRole = (role: Role) => {
    if (currentUser.role === role) return;
    const targetUser = users.find(u => u.role === role);
    if (targetUser) {
      setCurrentUser(targetUser);
    }
  };

  const login = (usernameInput: string, passwordInput: string) => {
    const cleanUsername = usernameInput.trim().toLowerCase();
    const cleanPassword = passwordInput.trim();

    // Find matching user (supports exact username, NISN, or quick aliases 'admin'/'guru'/'siswa')
    const matchedUser = users.find(u => {
      const uName = u.username.toLowerCase();
      const uNisn = u.nisn ? u.nisn.toLowerCase() : '';
      if (cleanUsername === 'admin' && u.role === 'admin') return true;
      if ((cleanUsername === 'guru' || cleanUsername === 'guru.smp') && u.role === 'guru') return true;
      if (cleanUsername === 'siswa' && u.role === 'siswa') return true;
      if ((cleanUsername === 'siswa.01' || cleanUsername === 'siswa.1' || cleanUsername === 'siswa1' || cleanUsername === 'ahmad' || cleanUsername === 'ahmad fauzi') && (u.username === 'ahmad.fauzi' || u.name.toLowerCase().includes('ahmad fauzi'))) return true;
      if ((cleanUsername === 'siswa.02' || cleanUsername === 'siswa.2' || cleanUsername === 'siswa2' || cleanUsername === 'siti' || cleanUsername === 'siti rahma') && (u.username === 'siti.rahma' || u.name.toLowerCase().includes('siti rahma'))) return true;
      return uName === cleanUsername || uNisn === cleanUsername || u.name.toLowerCase() === cleanUsername;
    });

    if (!matchedUser) {
      return {
        success: false,
        message: 'Username atau NISN tidak terdaftar dalam sistem CBT.',
      };
    }

    // Verify password
    const expectedPassword =
      matchedUser.password ||
      (matchedUser.role === 'admin'
        ? 'admin123'
        : matchedUser.role === 'guru'
        ? 'guru123'
        : 'siswa123');

    if (cleanPassword !== expectedPassword) {
      return {
        success: false,
        message: 'Password tidak sesuai. Silakan periksa kembali huruf besar/kecil.',
      };
    }

    // Successful login: automatically sets user & role
    setCurrentUserState(matchedUser);
    setIsAuthenticated(true);
    localStorage.setItem('educbt_auth', 'true');
    try {
      sessionStorage.setItem('educbt_tab_auth', 'true');
    } catch {}
    localStorage.setItem('educbt_curr_user', JSON.stringify(matchedUser));

    return {
      success: true,
      message: 'Login berhasil.',
      role: matchedUser.role,
      userId: matchedUser.id,
      displayName: matchedUser.name,
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('educbt_auth');
    try {
      sessionStorage.removeItem('educbt_tab_auth');
    } catch {}
    if (activeExamTaking) {
      setActiveExamTaking(null);
    }
  };

  const changePassword = (userId: string, oldPass: string, newPass: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) {
      return { success: false, message: 'Data pengguna tidak ditemukan.' };
    }

    const currentExpectedPass =
      user.password ||
      (user.role === 'admin'
        ? 'admin123'
        : user.role === 'guru'
        ? 'guru123'
        : 'siswa123');

    if (oldPass !== currentExpectedPass) {
      return { success: false, message: 'Password lama yang Anda masukkan tidak sesuai.' };
    }

    if (!newPass || newPass.trim().length < 5) {
      return { success: false, message: 'Password baru minimal harus 5 karakter.' };
    }

    const updatedUser = { ...user, password: newPass.trim() };
    setUsers(prev => prev.map(u => (u.id === userId ? updatedUser : u)));
    if (currentUser.id === userId) {
      setCurrentUserState(updatedUser);
      localStorage.setItem('educbt_curr_user', JSON.stringify(updatedUser));
    }
    syncSavedCredentialPassword(userId, newPass.trim(), [
      user.username,
      user.nisn || '',
      user.name,
    ]);

    return {
      success: true,
      message: 'Password berhasil diubah! Gunakan password baru saat login berikutnya.',
    };
  };

  const resetUserPasswordDirect = (userId: string, newPassword?: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) {
      return { success: false, message: 'Data pengguna tidak ditemukan dalam database.' };
    }
    const defaultForRole = user.role === 'admin' ? 'admin123' : user.role === 'guru' ? 'guru123' : 'siswa123';
    const finalPass = newPassword && newPassword.trim() ? newPassword.trim() : defaultForRole;

    const updatedUser = { ...user, password: finalPass };
    setUsers(prev => prev.map(u => (u.id === userId ? updatedUser : u)));
    if (currentUser.id === userId) {
      setCurrentUserState(updatedUser);
      localStorage.setItem('educbt_curr_user', JSON.stringify(updatedUser));
    }
    syncSavedCredentialPassword(userId, finalPass, [
      user.username,
      user.nisn || '',
      user.name,
    ]);
    return {
      success: true,
      message: `Password untuk "${user.name}" (${user.role}) berhasil direset menjadi: ${finalPass}`,
      newPassword: finalPass,
    };
  };

  const resetStudentPasswordByNisn = (nisnOrUser: string, newPassword?: string) => {
    const cleanSearch = nisnOrUser.trim().toLowerCase();
    if (!cleanSearch) {
      return { success: false, message: 'Harap masukkan NISN atau Username siswa terlebih dahulu.' };
    }

    const student = users.find(u => {
      if (u.role !== 'siswa') return false;
      const uNisn = u.nisn ? u.nisn.toLowerCase().trim() : '';
      const uName = u.name.toLowerCase().trim();
      const uUsername = u.username.toLowerCase().trim();
      return (
        uNisn === cleanSearch ||
        uUsername === cleanSearch ||
        uName === cleanSearch ||
        (cleanSearch.length >= 4 && uName.includes(cleanSearch))
      );
    });

    if (!student) {
      return {
        success: false,
        message: `Siswa dengan NISN / Akun "${nisnOrUser}" tidak ditemukan. Pastikan data sudah terdaftar.`,
      };
    }

    const finalPass = newPassword && newPassword.trim() ? newPassword.trim() : 'siswa123';
    const updatedStudent = { ...student, password: finalPass };
    setUsers(prev => prev.map(u => (u.id === student.id ? updatedStudent : u)));

    if (currentUser.id === student.id) {
      setCurrentUserState(updatedStudent);
      localStorage.setItem('educbt_curr_user', JSON.stringify(updatedStudent));
    }
    syncSavedCredentialPassword(student.id, finalPass, [
      student.username,
      student.nisn || '',
      student.name,
    ]);

    return {
      success: true,
      message: `Password siswa "${student.name}" (NISN: ${student.nisn || '-'}) berhasil direset ke: ${finalPass}`,
      studentName: student.name,
      studentUsername: student.username,
      studentNisn: student.nisn,
      newPassword: finalPass,
    };
  };

  const resetAdminPassword = (recoveryKey: string, newPassword?: string) => {
    const cleanKey = recoveryKey.trim();
    const adminUser = users.find(u => u.role === 'admin') || users[0];
    if (!adminUser) {
      return { success: false, message: 'Akun Admin tidak ditemukan dalam sistem.' };
    }

    const currentAdminPass = adminUser.password || 'admin123';
    const validKeys = [
      currentAdminPass.toLowerCase(),
      'admin123',
      '123456',
      'cbtadmin',
      schoolProfile.npsn.toLowerCase(),
    ];

    if (!validKeys.includes(cleanKey.toLowerCase())) {
      return {
        success: false,
        message: 'Kunci Pemulihan / Master Key salah. Masukkan kode keamanan sekolah atau NPSN/123456/admin123.',
      };
    }

    const targetPass = newPassword && newPassword.trim() ? newPassword.trim() : 'admin123';
    if (targetPass.length < 5) {
      return { success: false, message: 'Password baru Admin minimal harus 5 karakter.' };
    }

    const updatedAdmin = { ...adminUser, password: targetPass };
    setUsers(prev => prev.map(u => (u.id === adminUser.id ? updatedAdmin : u)));
    if (currentUser.role === 'admin') {
      setCurrentUserState(updatedAdmin);
      localStorage.setItem('educbt_curr_user', JSON.stringify(updatedAdmin));
    }

    return {
      success: true,
      message: `Password Admin Utama ("${adminUser.username}") berhasil direset menjadi: ${targetPass}`,
      newPassword: targetPass,
    };
  };

  const batchResetAllStudentsPassword = (defaultPassword = 'siswa123') => {
    const finalPass = defaultPassword.trim() || 'siswa123';
    let count = 0;
    setUsers(prev =>
      prev.map(u => {
        if (u.role === 'siswa') {
          count++;
          return { ...u, password: finalPass };
        }
        return u;
      })
    );
    return {
      success: true,
      count,
      message: `Berhasil mereset seluruh password ${count} siswa kembali ke standar: ${finalPass}`,
    };
  };

  const updateSchoolProfile = (profile: Partial<SchoolProfile>) => {
    setSchoolProfile(prev => ({ ...prev, ...profile }));
  };

  // User Actions
  const addUser = (userData: Partial<User>) => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: userData.name || 'Pengguna Baru',
      username: userData.username || `user_${Date.now().toString().slice(-4)}`,
      role: userData.role || 'siswa',
      email: userData.email || '',
      nip: userData.nip,
      nisn: userData.nisn,
      kelas: userData.kelas,
      jurusan: userData.jurusan,
      mapel: userData.mapel,
      ruangUjian: userData.ruangUjian || 'Lab Komputer 01',
      nomorPeserta: userData.nomorPeserta || `U-24-${Math.floor(1000 + Math.random() * 9000)}`,
      sesiUjian: userData.sesiUjian || 'Sesi 1 (07.30 - 09.30)',
      statusLogin: 'offline',
    };
    setUsers(prev => [newUser, ...prev]);
  };

  const updateUser = (userId: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => (u.id === userId ? { ...u, ...data } : u)));
    if (currentUser.id === userId) {
      setCurrentUserState(prev => ({ ...prev, ...data }));
    }
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const resetStudentSession = (studentId: string, sessionId?: string) => {
    const targetSessions = examSessionsRef.current.filter(s =>
      sessionId ? s.id === sessionId : s.studentId === studentId
    );
    const targetIds = new Set(targetSessions.map(s => s.id));
    if (sessionId) targetIds.add(sessionId);

    // Clear both localStorage and IndexedDB caches for the reset session(s)
    targetIds.forEach(sid => {
      offlineStorage.clearSessionCache(sid);
    });
    if (!sessionId) {
      try {
        const prefixKeys: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (
            k &&
            k.includes(`-${studentId}-`) &&
            (k.startsWith('educbt_submitted_') ||
              k.startsWith('educbt_session_') ||
              k.startsWith('educbt_answers_') ||
              k.startsWith('educbt_progress_'))
          ) {
            prefixKeys.push(k);
          }
        }
        prefixKeys.forEach(k => localStorage.removeItem(k));
      } catch {}
    }

    const targetExamIds = new Set(targetSessions.map(s => s.examId.toLowerCase()));
    if (sessionId) {
      const prefix = `ses-${studentId}-`;
      if (sessionId.startsWith(prefix)) {
        targetExamIds.add(sessionId.slice(prefix.length).toLowerCase());
      }
    }

    // Clear matching grades for the reset exam(s)
    if (targetSessions.length > 0 || targetExamIds.size > 0) {
      const targetSubjects = new Set(
        targetSessions
          .map(s => examsRef.current.find(e => e.id === s.examId)?.subject?.toLowerCase())
          .filter((sub): sub is string => Boolean(sub))
      );
      setStudentGrades(prev => {
        const currentList = prev[studentId];
        if (!currentList || currentList.length === 0) return prev;
        const filtered = sessionId
          ? currentList.filter(
              g =>
                !targetExamIds.has(g.code.toLowerCase()) &&
                !targetSubjects.has(g.subject.toLowerCase())
            )
          : [];
        return { ...prev, [studentId]: filtered };
      });
    } else if (!sessionId) {
      setStudentGrades(prev => {
        if (!prev[studentId]) return prev;
        const next = { ...prev };
        delete next[studentId];
        return next;
      });
    }

    const remainingSessions = examSessionsRef.current.filter(s => !targetIds.has(s.id));
    persistExamSessionsSafe(remainingSessions);
    if (currentUser.role !== 'siswa') {
      offlineStorage.saveStaffSessionsCache(remainingSessions);
    }
    try {
      const queue = getOfflineQueue().filter(item => !targetIds.has(item.sessionId));
      setOfflineQueue(queue);
    } catch {}

    setUsers(prev =>
      prev.map(u => (u.id === studentId ? { ...u, statusLogin: 'offline' } : u))
    );
    setExamSessions(remainingSessions);

    if (typeof navigator === 'undefined' || navigator.onLine) {
      targetIds.forEach(sid => {
        deleteDoc(doc(db, 'examSessions', sid)).catch(err => {
          flagQuotaWarningIfNeeded(err);
          console.warn('[Firestore] Delete reset session note:', err);
        });
      });
      // Only query all student sessions in Firestore during full student wipe (no specific sessionId)
      if (!sessionId) {
        getDocs(query(collection(db, 'examSessions'), where('studentId', '==', studentId)))
          .then(snap => {
            if (snap.empty) return;
            const docsToDelete = snap.docs.filter(d => !targetIds.has(d.id));
            if (docsToDelete.length > 0) {
              return Promise.all(docsToDelete.map(d => deleteDoc(d.ref)));
            }
          })
          .catch(err => {
            flagQuotaWarningIfNeeded(err);
            console.warn('[Firestore] Delete student sessions note:', err);
          });
      }
    }
  };

  const unlockStudent = (studentId: string) => {
    setUsers(prev =>
      prev.map(u => (u.id === studentId ? { ...u, statusLogin: 'ujian' } : u))
    );
    setExamSessions(prev =>
      prev.map(s => {
        if (s.studentId === studentId && s.status === 'blocked') {
          const updated: ExamSession = {
            ...s,
            status: 'in_progress',
            violationsCount: 0,
            lastActive: 'Dibuka kembali oleh Guru/Proktor',
          };
          if (typeof navigator === 'undefined' || navigator.onLine) syncSessionToFirestore(updated);
          return updated;
        }
        return s;
      })
    );
  };

  const updateStudentAttendance = (
    studentId: string,
    attendanceStatus: AttendanceStatus,
    manualScore?: number,
    notes?: string,
    examId?: string
  ) => {
    const targetStudent =
      users.find(u => u.id === studentId) ||
      OFFICIAL_STUDENTS_LIST.find(u => u.id === studentId);

    const requestedExamId = examId && examId !== 'ALL' ? examId : undefined;
    const studentMatchesExamClass = (ex: Exam, st?: User): boolean => {
      if (!st?.kelas) return true;
      if (!Array.isArray(ex.targetClasses) || ex.targetClasses.length === 0) return true;
      const stNorm = st.kelas.trim().toUpperCase().replace(/\s+/g, '');
      return ex.targetClasses.some(c => c.trim().toUpperCase().replace(/\s+/g, '') === stNorm);
    };
    const studentMatchesExamAgama = (ex: Exam, st?: User): boolean => {
      if (!ex.requiredAgama) return true;
      return (st?.agama || 'Islam').trim().toLowerCase() === ex.requiredAgama.trim().toLowerCase();
    };

    const existingSessionsForStudent = examSessionsRef.current.filter(
      s => s.studentId === studentId
    );
    const existingMatchingSession = requestedExamId
      ? existingSessionsForStudent.find(s => s.examId === requestedExamId)
      : existingSessionsForStudent.find(s => s.status === 'in_progress' || s.status === 'blocked') ||
        existingSessionsForStudent[0];

    const resolveTargetExam = (): Exam | undefined => {
      if (requestedExamId) {
        return examsRef.current.find(e => e.id === requestedExamId);
      }
      if (existingMatchingSession) {
        return examsRef.current.find(e => e.id === existingMatchingSession.examId);
      }
      const now = new Date();
      const todayIso = getTodayIsoDate(now);
      const eligible = examsRef.current.filter(
        e => studentMatchesExamClass(e, targetStudent) && studentMatchesExamAgama(e, targetStudent)
      );
      const pool = eligible.length > 0 ? eligible : examsRef.current;
      return (
        pool.find(e => isExamLiveNow(e, now)) ||
        pool.find(e => e.examDate === todayIso && e.status !== 'draft') ||
        pool.find(e => e.status === 'ongoing') ||
        pool.find(e => e.status === 'published') ||
        pool[0]
      );
    };

    const targetExam = resolveTargetExam();
    const cleanManualScore = Math.round(
      Math.max(0, Math.min(100, Number(manualScore ?? 75) || 0)) * 100
    ) / 100;
    const nowTime = new Date().toLocaleTimeString('id-ID');

    setUsers(prev =>
      prev.map(u => {
        if (u.id === studentId) {
          const loginState =
            attendanceStatus === 'cbt'
              ? 'ujian'
              : attendanceStatus === 'tertulis'
              ? 'online'
              : 'offline';
          return { ...u, statusLogin: loginState };
        }
        return u;
      })
    );

    const resolvedNote =
      notes?.trim() ||
      (attendanceStatus === 'tertulis'
        ? 'Ujian Tertulis (Manual)'
        : attendanceStatus.toUpperCase());
    const resolvedLastActive =
      attendanceStatus === 'tertulis'
        ? `Ujian Tertulis (Nilai: ${cleanManualScore})`
        : attendanceStatus === 'sakit'
        ? 'Status: Sakit (Dispensasi)'
        : attendanceStatus === 'izin'
        ? 'Status: Izin Resmi'
        : attendanceStatus === 'absen'
        ? 'Status: Absen / Alpa'
        : 'Ujian CBT Online';
    const newStatus: ExamSession['status'] =
      attendanceStatus === 'cbt'
        ? 'in_progress'
        : attendanceStatus === 'tertulis'
        ? 'submitted'
        : 'not_started';

    let savedOrUpdatedSession: ExamSession | null = null;

    if (existingMatchingSession) {
      const updated: ExamSession = {
        ...existingMatchingSession,
        attendanceStatus,
        attendanceNotes: resolvedNote,
        status: newStatus,
        finishedAt:
          attendanceStatus === 'tertulis'
            ? existingMatchingSession.finishedAt || nowTime
            : existingMatchingSession.finishedAt,
        score:
          attendanceStatus === 'tertulis'
            ? cleanManualScore
            : attendanceStatus === 'cbt'
            ? existingMatchingSession.score
            : undefined,
        lastActive: resolvedLastActive,
      };
      savedOrUpdatedSession = updated;
      setExamSessions(prev =>
        prev.map(s => (s.id === updated.id ? updated : s))
      );
    } else if (targetExam && targetStudent) {
      const newSession: ExamSession = {
        id: `ses-${studentId}-${targetExam.id}`,
        examId: targetExam.id,
        examDate: targetExam.examDate || getTodayIsoDate(),
        studentId: targetStudent.id,
        studentName: targetStudent.name,
        studentNisn: targetStudent.nisn || targetStudent.username || '-',
        studentClass: targetStudent.kelas || '-',
        studentRoom:
          targetStudent.ruangUjian || `Ruang Kelas ${targetStudent.kelas || ''}`,
        startedAt: nowTime,
        finishedAt: attendanceStatus === 'tertulis' ? nowTime : undefined,
        remainingSeconds:
          attendanceStatus === 'tertulis'
            ? 0
            : (targetExam.durationMinutes || 90) * 60,
        status: newStatus,
        attendanceStatus,
        attendanceNotes: resolvedNote,
        answers: {},
        score: attendanceStatus === 'tertulis' ? cleanManualScore : undefined,
        correctCount: 0,
        wrongCount: 0,
        violationsCount: 0,
        lastActive: resolvedLastActive,
      };
      savedOrUpdatedSession = newSession;
      setExamSessions(prev => [...prev, newSession]);
    }

    if (savedOrUpdatedSession) {
      if (typeof navigator === 'undefined' || navigator.onLine) {
        syncSessionToFirestore(savedOrUpdatedSession);
      }

      if (attendanceStatus === 'tertulis' && targetExam) {
        const kkm = targetExam.kkm || 75;
        const completedTimestamp =
          targetExam.examDate || new Date().toLocaleDateString('id-ID');
        setStudentGrades(prev => {
          const currentList = prev[studentId] || [];
          const existingIdx = currentList.findIndex(
            g => g.code.toUpperCase() === targetExam.id.toUpperCase()
          );
          const newGradeEntry: StudentSubjectGrade = {
            subject: targetExam.subject,
            code: targetExam.id.toUpperCase(),
            examTitle: targetExam.title,
            score: cleanManualScore,
            kkm,
            status: cleanManualScore >= kkm ? 'Tuntas' : 'Remedial',
            completedDate: completedTimestamp,
            violationsCount: savedOrUpdatedSession?.violationsCount || 0,
          };
          if (existingIdx >= 0) {
            const nextList = [...currentList];
            nextList[existingIdx] = newGradeEntry;
            return { ...prev, [studentId]: nextList };
          }
          return { ...prev, [studentId]: [newGradeEntry, ...currentList] };
        });
      } else if (
        (attendanceStatus === 'sakit' || attendanceStatus === 'izin' || attendanceStatus === 'absen') &&
        targetExam
      ) {
        setStudentGrades(prev => {
          const currentList = prev[studentId];
          if (!currentList || currentList.length === 0) return prev;
          const filtered = currentList.filter(
            g =>
              g.code.toUpperCase() !== targetExam.id.toUpperCase() &&
              g.subject.toLowerCase() !== targetExam.subject.toLowerCase()
          );
          return filtered.length === currentList.length ? prev : { ...prev, [studentId]: filtered };
        });
      }
    }
  };

  const updateStudentScore = async ({
    sessionId,
    examId,
    studentId,
    newScore,
    notes,
  }: {
    sessionId?: string;
    examId: string;
    studentId: string;
    newScore: number;
    notes?: string;
  }): Promise<{ success: boolean; message: string }> => {
    const cleanScore = Math.round(Math.max(0, Math.min(100, Number(newScore) || 0)) * 100) / 100;
    const editorName = currentUser.name || 'Admin';
    const nowTime = new Date().toLocaleTimeString('id-ID');
    const targetExam = examsRef.current.find(e => e.id === examId);
    const targetStudent =
      users.find(u => u.id === studentId) ||
      OFFICIAL_STUDENTS_LIST.find(u => u.id === studentId);
    const existingSession =
      (sessionId ? examSessionsRef.current.find(s => s.id === sessionId) : undefined) ||
      examSessionsRef.current.find(s => s.examId === examId && s.studentId === studentId);

    const noteText =
      notes?.trim() ||
      `Nilai disesuaikan menjadi ${cleanScore} oleh ${editorName}`;

    let updatedSession: ExamSession;

    if (existingSession) {
      updatedSession = {
        ...existingSession,
        score: cleanScore,
        status: 'submitted',
        finishedAt: existingSession.finishedAt || nowTime,
        attendanceNotes: noteText,
        lastActive: `Nilai diubah manual (${cleanScore}) oleh ${editorName}`,
      };
      setExamSessions(prev =>
        prev.map(s => (s.id === updatedSession.id ? updatedSession : s))
      );
    } else {
      if (!targetStudent || !targetExam) {
        return {
          success: false,
          message: 'Data siswa atau paket ujian tidak ditemukan.',
        };
      }
      updatedSession = {
        id: sessionId || `ses-${studentId}-${examId}`,
        examId,
        examDate: targetExam.examDate || getTodayIsoDate(),
        studentId: targetStudent.id,
        studentName: targetStudent.name,
        studentNisn: targetStudent.nisn || targetStudent.username || '-',
        studentClass: targetStudent.kelas || '-',
        studentRoom: targetStudent.ruangUjian || `Ruang Kelas ${targetStudent.kelas || ''}`,
        startedAt: nowTime,
        finishedAt: nowTime,
        remainingSeconds: 0,
        status: 'submitted',
        attendanceStatus: 'tertulis',
        attendanceNotes: noteText,
        answers: {},
        score: cleanScore,
        correctCount: 0,
        wrongCount: 0,
        violationsCount: 0,
        lastActive: `Nilai diinput manual (${cleanScore}) oleh ${editorName}`,
      };
      setExamSessions(prev => [...prev, updatedSession]);
    }

    if (targetExam) {
      const kkm = targetExam.kkm || 75;
      setStudentGrades(prev => {
        const currentList = prev[studentId] || [];
        const existingIdx = currentList.findIndex(
          g => g.code.toUpperCase() === targetExam.id.toUpperCase()
        );
        const newGradeEntry: StudentSubjectGrade = {
          subject: targetExam.subject,
          code: targetExam.id.toUpperCase(),
          examTitle: targetExam.title,
          score: cleanScore,
          kkm,
          status: cleanScore >= kkm ? 'Tuntas' : 'Remedial',
          completedDate: targetExam.examDate || new Date().toLocaleDateString('id-ID'),
          violationsCount: updatedSession.violationsCount || 0,
        };
        if (existingIdx >= 0) {
          const nextList = [...currentList];
          nextList[existingIdx] = newGradeEntry;
          return { ...prev, [studentId]: nextList };
        }
        return { ...prev, [studentId]: [newGradeEntry, ...currentList] };
      });
    }

    if (typeof navigator === 'undefined' || navigator.onLine) {
      await syncSessionToFirestore(updatedSession);
    }

    return {
      success: true,
      message: `Nilai ${updatedSession.studentName} untuk ${targetExam?.subject || 'mapel ini'} berhasil diubah menjadi ${cleanScore}.`,
    };
  };

  const extendStudentTime = (studentId: string, additionalMinutes: number) => {
    const additionalSeconds = additionalMinutes * 60;
    setExamSessions(prev =>
      prev.map(s => {
        if (s.studentId === studentId && s.status === 'in_progress') {
          const newRemaining = (s.remainingSeconds || 0) + additionalSeconds;
          const updated: ExamSession = {
            ...s,
            remainingSeconds: newRemaining,
            lastActive: `Waktu ditambah +${additionalMinutes} menit oleh Proktor`,
          };
          if (typeof navigator === 'undefined' || navigator.onLine) syncSessionToFirestore(updated);
          return updated;
        }
        return s;
      })
    );

    // If currently taking
    if (activeExamTaking && activeExamTaking.session.studentId === studentId) {
      setActiveExamTaking(prev => {
        if (!prev) return null;
        return {
          ...prev,
          session: {
            ...prev.session,
            remainingSeconds: (prev.session.remainingSeconds || 0) + additionalSeconds,
            lastActive: `Waktu ditambah +${additionalMinutes} menit oleh Proktor`,
          },
        };
      });
    }
  };

  const forceSubmitStudentSession = (studentId: string) => {
    const targetSession =
      examSessionsRef.current.find(s => s.studentId === studentId && (s.status === 'in_progress' || s.status === 'blocked')) ||
      examSessionsRef.current.find(s => s.studentId === studentId);
    if (!targetSession) return;

    const examQList = questionsRef.current[targetSession.examId] || [];
    const { correctCount, wrongCount, finalScore } = calculateExamScore(examQList, targetSession.answers);

    const updatedSession: ExamSession = {
      ...targetSession,
      status: 'submitted',
      finishedAt: new Date().toLocaleTimeString('id-ID'),
      score: finalScore,
      correctCount,
      wrongCount,
      lastActive: 'Dikumpulkan paksa oleh Proktor (Force Submit)',
    };

    setExamSessions(prev => prev.map(s => (s.id === updatedSession.id ? updatedSession : s)));
    setUsers(prev => prev.map(u => (u.id === studentId ? { ...u, statusLogin: 'online' } : u)));
    if (typeof navigator === 'undefined' || navigator.onLine) {
      syncSessionToFirestore(updatedSession);
    }

    if (activeExamTaking && activeExamTaking.session.studentId === studentId) {
      setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    }
  };

  const recoverPendingExamScores = useCallback(async (
    examId: string
  ): Promise<{ success: boolean; recoveredCount: number; message: string }> => {
    if (!examId) {
      return { success: false, recoveredCount: 0, message: 'Paket ujian belum dipilih.' };
    }
    const fetchRes = await loadExamSessionsByExamId(examId, true);
    const sourceSessions = fetchRes.sessions.length > 0
      ? fetchRes.sessions
      : examSessionsRef.current.filter(s => s.examId === examId);

    const targetExam = examsRef.current.find(e => e.id === examId);
    const examQList =
      (questionsRef.current[examId] && questionsRef.current[examId].length > 0
        ? questionsRef.current[examId]
        : buildPasQuestionsMap()[examId]) || [];

    if (examQList.length === 0) {
      return {
        success: false,
        recoveredCount: 0,
        message: 'Bank soal paket ujian ini tidak tersedia untuk menghitung ulang nilai tertunda.',
      };
    }

    const pendingToRecover = sourceSessions.filter(s => {
      if (s.examId !== examId) return false;
      if (s.status === 'submitted') return false;
      if (s.attendanceStatus && ['sakit', 'izin', 'absen', 'tertulis'].includes(s.attendanceStatus)) {
        return false;
      }
      return Boolean(s.answers && Object.keys(s.answers).length > 0);
    });

    if (pendingToRecover.length === 0) {
      return {
        success: fetchRes.success,
        recoveredCount: 0,
        message: fetchRes.success
          ? `Semua peserta yang memiliki jawaban pada paket ini sudah berstatus Selesai (${sourceSessions.filter(s => s.status === 'submitted').length} peserta).`
          : fetchRes.message,
      };
    }

    const nowTime = new Date().toLocaleTimeString('id-ID');
    const recoveredSessions: ExamSession[] = pendingToRecover.map(s => {
      const { correctCount, wrongCount, finalScore } = calculateExamScore(examQList, s.answers);
      return {
        ...s,
        status: 'submitted',
        attendanceStatus: s.attendanceStatus || 'cbt',
        finishedAt: s.finishedAt || nowTime,
        score: finalScore,
        correctCount,
        wrongCount,
        examDate: s.examDate || targetExam?.examDate || getTodayIsoDate(),
        lastActive: 'Nilai dipulihkan otomatis dari jawaban tersimpan',
      };
    });

    const recoveredMap = new Map(recoveredSessions.map(s => [s.id, s]));
    setExamSessions(prev => prev.map(s => recoveredMap.get(s.id) || s));

    const kkm = targetExam?.kkm || 75;
    const examDateFormatted = targetExam?.examDate || getTodayIsoDate();
    setStudentGrades(prev => {
      const next = { ...prev };
      recoveredSessions.forEach(s => {
        const list = next[s.studentId] || [];
        const scoreVal = s.score ?? 0;
        const entry: StudentSubjectGrade = {
          subject: targetExam?.subject || 'Ujian CBT',
          code: examId.toUpperCase(),
          examTitle: targetExam?.title || 'PAS',
          score: scoreVal,
          kkm,
          status: scoreVal >= kkm ? 'Tuntas' : 'Remedial',
          completedDate: examDateFormatted,
          violationsCount: s.violationsCount || 0,
        };
        const idx = list.findIndex(
          g =>
            g.code.toLowerCase() === examId.toLowerCase() ||
            (targetExam && g.subject.toLowerCase() === targetExam.subject.toLowerCase())
        );
        const updatedList = [...list];
        if (idx >= 0) updatedList[idx] = entry;
        else updatedList.unshift(entry);
        next[s.studentId] = updatedList;
      });
      return next;
    });

    if (typeof navigator === 'undefined' || navigator.onLine) {
      try {
        for (let i = 0; i < recoveredSessions.length; i += 400) {
          const batch = writeBatch(db);
          recoveredSessions.slice(i, i + 400).forEach(s => {
            batch.set(doc(db, 'examSessions', s.id), JSON.parse(JSON.stringify(s)), { merge: true });
          });
          await batch.commit();
        }
      } catch (err) {
        flagQuotaWarningIfNeeded(err);
        return {
          success: true,
          recoveredCount: recoveredSessions.length,
          message: `Berhasil memulihkan ${recoveredSessions.length} nilai secara lokal, tetapi sinkronisasi ke cloud tertunda karena kuota/jaringan Firebase.`,
        };
      }
    }

    return {
      success: true,
      recoveredCount: recoveredSessions.length,
      message: `Berhasil menghitung & memulihkan ${recoveredSessions.length} nilai siswa dari sesi yang belum tersubmit.`,
    };
  }, [loadExamSessionsByExamId]);

  const sendProctorBroadcast = (content: string, targetRoom: string = 'ALL', priority: 'normal' | 'urgent' = 'normal') => {
    const newBroadcast: ProctorBroadcastMessage = {
      id: `bc-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      sender: currentUser.name || 'Proktor Pengawas',
      content: content.trim(),
      targetRoom,
      priority,
    };
    setBroadcastMessages(prev => [newBroadcast, ...prev]);
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      syncBroadcastToFirestore(newBroadcast);
    }
  };

  const clearBroadcasts = () => {
    setBroadcastMessages([]);
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      getDocs(collection(db, 'broadcasts'))
        .then(snap => Promise.all(snap.docs.map(d => deleteDoc(d.ref))))
        .catch(e => console.warn('[Firestore] Clear broadcasts note:', e));
    }
  };

  // 800 Students Simulation Controls
  const run800StudentsSimulation = () => {
    const data = generate800StudentsData('exam-mat-01');
    const staff = users.filter(u => u.role !== 'siswa');
    const newUsers = [...staff, ...data.users];
    setUsers(newUsers);

    // Keep sessions of other exams if any, replace exam-mat-01 with the 800 simulated sessions
    setExamSessions(prev => {
      const otherSessions = prev.filter(s => s.examId !== 'exam-mat-01');
      return [...data.sessions, ...otherSessions];
    });
    setIsSimulated800(true);

    try {
      localStorage.setItem('educbt_users', JSON.stringify(newUsers));
      localStorage.setItem('educbt_sessions', JSON.stringify(data.sessions));
      localStorage.setItem('educbt_sim_800', 'true');
    } catch (e) {
      console.warn('Storage note:', e);
    }
  };

  const resetSimulationToStandard = () => {
    setUsers(INITIAL_USERS);
    setExamSessions(INITIAL_EXAM_SESSIONS);
    setIsSimulated800(false);
    try {
      localStorage.setItem('educbt_users', JSON.stringify(INITIAL_USERS));
      localStorage.setItem('educbt_sessions', JSON.stringify(INITIAL_EXAM_SESSIONS));
      localStorage.setItem('educbt_sim_800', 'false');
    } catch (e) {
      console.warn('Storage note:', e);
    }
  };

  const loadPasAndTrialPresets = async (): Promise<{ addedExams: number; addedQuestions: number }> => {
    const pasDrafts = buildPasDraftExams();
    const pasQuestionsMap = buildPasQuestionsMap();
    const { exams: trialExams, questionsMap: trialQuestionsMap } = buildTrialExamsAndQuestions();
    const allPresetExams = [...trialExams, ...pasDrafts];
    const presetById = new Map(allPresetExams.map(e => [e.id, e]));
    const allPresetQuestions: Record<string, Question[]> = {
      ...trialQuestionsMap,
      ...pasQuestionsMap,
    };
    const trialIds = new Set(trialExams.map(t => t.id));

    const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
    const currentQuestions = questionsRef.current;
    const questionsToWrite: Array<[string, Question[]]> = [];
    const questionsFromCloud: Array<[string, Question[]]> = [];
    const cloudQuestionCounts = new Map<string, number>();

    // Check question availability first (for both preset banks and custom questions in Firestore)
    const pasDraftIdsWithoutPreset = pasDrafts.filter(d => !allPresetQuestions[d.id]).map(d => d.id);

    for (const [examId, presetQList] of Object.entries(allPresetQuestions)) {
      const localList = currentQuestions[examId];
      const isLegacyIpaViii =
        examId === 'pas-draft-h1-ipa-viii' &&
        Boolean(localList && localList.length === 20);
      if (localList && localList.length > 0 && !isLegacyIpaViii) {
        cloudQuestionCounts.set(examId, localList.length);
        continue;
      }
      let cloudHasQuestions = false;
      if (isOnlineNow) {
        try {
          const snap = await getDoc(doc(db, 'examQuestions', examId));
          if (snap.exists()) {
            const data = snap.data() as { questions?: Question[] };
            const cloudIsLegacyIpaViii =
              examId === 'pas-draft-h1-ipa-viii' &&
              Array.isArray(data.questions) &&
              data.questions.length === 20;
            if (Array.isArray(data.questions) && data.questions.length > 0 && !cloudIsLegacyIpaViii) {
              cloudHasQuestions = true;
              questionsFromCloud.push([examId, data.questions]);
              cloudQuestionCounts.set(examId, data.questions.length);
            }
          }
        } catch {
          // Offline / read note: fall back to local seeding
        }
      }
      if (!cloudHasQuestions) {
        questionsToWrite.push([examId, presetQList]);
        cloudQuestionCounts.set(examId, presetQList.length);
      }
    }

    if (isOnlineNow) {
      await Promise.allSettled(
        pasDraftIdsWithoutPreset.map(async examId => {
          const localList = currentQuestions[examId];
          if (localList && localList.length > 0) {
            cloudQuestionCounts.set(examId, localList.length);
            return;
          }
          try {
            const snap = await getDoc(doc(db, 'examQuestions', examId));
            if (snap.exists()) {
              const data = snap.data() as { questions?: Question[] };
              if (Array.isArray(data.questions) && data.questions.length > 0) {
                questionsFromCloud.push([examId, data.questions]);
                cloudQuestionCounts.set(examId, data.questions.length);
              }
            }
          } catch {
            // Ignore read error when offline
          }
        })
      );
    }

    const LEGACY_TRIAL_IDS = new Set([
      'trial-ipa-all',
      'trial-pkn-all',
      'trial-pai-all',
      'trial-pak-all',
      'trial-pkt-all',
      'trial-pkn-40-all',
      'trial-ipa-40-all',
    ]);
    const isTrialV21Seeded = (() => {
      try {
        return localStorage.getItem('educbt_pas_trial_seeded_v21') === 'true';
      } catch {
        return false;
      }
    })();

    let baseExams = examsRef.current;
    if (isOnlineNow && (baseExams.length === 0 || !isTrialV21Seeded)) {
      try {
        const examsSnap = await getDocs(collection(db, 'exams'));
        if (!examsSnap.empty) {
          const mergedMap = new Map<string, Exam>();
          baseExams.forEach(e => mergedMap.set(e.id, e));
          examsSnap.docs.forEach(d => {
            const examData = d.data() as Exam;
            const eid = examData.id || d.id;
            mergedMap.set(eid, { ...examData, id: eid });
          });
          baseExams = Array.from(mergedMap.values());
        }
      } catch {
        // Ignore read error when offline
      }
    }

    const isSimulationExam = (e: Exam) =>
      trialIds.has(e.id) ||
      LEGACY_TRIAL_IDS.has(e.id) ||
      e.id.startsWith('trial-') ||
      e.title.toLowerCase().includes('simulasi') ||
      e.title.toLowerCase().includes('uji coba');

    // Identify ALL simulation/trial schedules to delete permanently
    const pastTrialIdsToDelete = new Set<string>();
    baseExams.forEach(e => {
      if (isSimulationExam(e)) {
        pastTrialIdsToDelete.add(e.id);
      }
    });

    const activeBaseExams = baseExams.filter(e => !pastTrialIdsToDelete.has(e.id));
    const existingIds = new Set(activeBaseExams.map(e => e.id));
    const missingExams = allPresetExams
      .filter(e => !existingIds.has(e.id))
      .map(e => {
        if (e.status === 'draft' && (cloudQuestionCounts.get(e.id) || 0) > 0) {
          return { ...e, status: 'published' as const, token: 'SMPN1PANDAN' };
        }
        return { ...e, token: 'SMPN1PANDAN' };
      });

    const outdatedTrialExams = activeBaseExams
      .filter(e => {
        if (e.id.startsWith('pas-draft-')) {
          const preset = presetById.get(e.id);
          const effectiveQCount =
            cloudQuestionCounts.get(e.id) ?? (currentQuestions[e.id]?.length || 0);
          const desiredStatus: Exam['status'] =
            e.status === 'ongoing' || e.status === 'completed'
              ? e.status
              : effectiveQCount > 0
              ? 'published'
              : 'draft';
          const needsDateUpdate = Boolean(preset?.examDate && e.examDate !== preset.examDate);
          const needsStatusUpdate = e.status !== desiredStatus;
          const needsRosterUpdate = Boolean(
            preset &&
              (JSON.stringify(e.roomProctors || []) !== JSON.stringify(preset.roomProctors || []) ||
                e.guruPengawas !== preset.guruPengawas ||
                e.teacherName !== preset.teacherName ||
                JSON.stringify(e.subjectTeachers || []) !== JSON.stringify(preset.subjectTeachers || []) ||
                e.createdByTeacherId !== preset.createdByTeacherId)
          );
          return (
            e.token !== 'SMPN1PANDAN' ||
            e.showScoreImmediate !== false ||
            e.publishAnswers === undefined ||
            needsDateUpdate ||
            needsStatusUpdate ||
            needsRosterUpdate ||
            (e.id === 'pas-draft-h1-ipa-viii' && e.totalQuestions !== 30)
          );
        }
        if (e.token !== 'SMPN1PANDAN') {
          return true;
        }
        if (e.status === 'draft') {
          const localCount = currentQuestions[e.id]?.length || 0;
          return localCount > 0;
        }
        return false;
      })
      .map(e => {
        if (e.id.startsWith('pas-draft-')) {
          const preset = presetById.get(e.id);
          const effectiveQCount =
            cloudQuestionCounts.get(e.id) ?? (currentQuestions[e.id]?.length || 0);
          const desiredStatus: Exam['status'] =
            e.status === 'ongoing' || e.status === 'completed'
              ? e.status
              : effectiveQCount > 0
              ? 'published'
              : 'draft';
          return {
            ...e,
            ...(e.id === 'pas-draft-h1-ipa-viii'
              ? { totalQuestions: 30 }
              : {}),
            ...(preset?.examDate ? { examDate: preset.examDate } : {}),
            ...(preset
              ? {
                  createdByTeacherId: preset.createdByTeacherId,
                  teacherName: preset.teacherName,
                  subjectTeachers: preset.subjectTeachers,
                  guruPengawas: preset.guruPengawas,
                  roomProctors: preset.roomProctors,
                }
              : {}),
            token: 'SMPN1PANDAN',
            status: desiredStatus,
            showScoreImmediate: false,
            publishAnswers: e.publishAnswers === true,
          };
        }
        return {
          ...e,
          token: 'SMPN1PANDAN',
          ...(e.status === 'draft' && (currentQuestions[e.id]?.length || 0) > 0
            ? { status: 'published' as const }
            : {}),
        };
      });

    if (missingExams.length > 0 || outdatedTrialExams.length > 0 || pastTrialIdsToDelete.size > 0) {
      const updatedMap = new Map(outdatedTrialExams.map(u => [u.id, u]));
      setExams(prev => {
        const base = (prev.length > 0 ? prev : activeBaseExams).filter(
          e => !pastTrialIdsToDelete.has(e.id)
        );
        const ids = new Set(base.map(e => e.id));
        const toAdd = missingExams.filter(e => !ids.has(e.id));
        const updatedPrev = base.map(e => updatedMap.get(e.id) || e);
        return [...toAdd, ...updatedPrev];
      });
    }

    if (pastTrialIdsToDelete.size > 0) {
      setExamSessions(prev => prev.filter(s => !pastTrialIdsToDelete.has(s.examId)));
    }

    setQuestions(prev => {
      const next = { ...prev };
      pastTrialIdsToDelete.forEach(oldId => {
        delete next[oldId];
      });
      questionsFromCloud.forEach(([examId, qList]) => {
        if (!next[examId] || next[examId].length === 0) {
          next[examId] = qList;
        }
      });
      questionsToWrite.forEach(([examId, qList]) => {
        if (!next[examId] || next[examId].length === 0 || (examId === 'pas-draft-h1-ipa-viii' && next[examId].length === 20)) {
          next[examId] = qList;
        }
      });
      pasDrafts.forEach(d => {
        if (!next[d.id]) {
          next[d.id] = [];
        }
      });
      return next;
    });

    if (isOnlineNow) {
      const pastTrialDeleteOps: Promise<unknown>[] = [];
      pastTrialIdsToDelete.forEach(oldId => {
        pastTrialDeleteOps.push(
          deleteDoc(doc(db, 'exams', oldId)).catch(() => {}),
          deleteDoc(doc(db, 'examQuestions', oldId)).catch(() => {}),
          getDocs(query(collection(db, 'examSessions'), where('examId', '==', oldId)))
            .then(sessSnap => Promise.all(sessSnap.docs.map(d => deleteDoc(d.ref))))
            .catch(() => {})
        );
      });

      await Promise.allSettled([
        ...pastTrialDeleteOps,
        ...missingExams.map(ex => syncExamToFirestore(ex)),
        ...outdatedTrialExams.map(ex => syncExamToFirestore(ex)),
        ...questionsToWrite.map(([examId, qList]) =>
          setDoc(
            doc(db, 'examQuestions', examId),
            {
              examId,
              questions: qList,
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          )
        ),
      ]);
    }

    try {
      localStorage.setItem('educbt_pas_trial_seeded_v21', 'true');
    } catch {}

    const addedQuestionsCount = questionsToWrite.reduce((acc, [, qList]) => acc + qList.length, 0);

    return {
      addedExams: missingExams.length + outdatedTrialExams.length,
      addedQuestions: addedQuestionsCount,
    };
  };

  const publishDraftExamsWithQuestions = async (): Promise<{ publishedCount: number; titles: string[] }> => {
    const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
    const currentQuestions = questionsRef.current;
    const draftExams = examsRef.current.filter(e => e.status === 'draft');
    if (draftExams.length === 0) {
      return { publishedCount: 0, titles: [] };
    }

    const toPublish: Exam[] = [];
    const hydratedQuestions: Array<[string, Question[]]> = [];

    for (const exam of draftExams) {
      const localList = currentQuestions[exam.id];
      if (localList && localList.length > 0) {
        toPublish.push({
          ...exam,
          status: 'published',
          totalQuestions: Math.max(exam.totalQuestions || 0, localList.length),
        });
        continue;
      }
      if (isOnlineNow) {
        try {
          const snap = await getDoc(doc(db, 'examQuestions', exam.id));
          if (snap.exists()) {
            const data = snap.data() as { questions?: Question[] };
            if (Array.isArray(data.questions) && data.questions.length > 0) {
              hydratedQuestions.push([exam.id, data.questions]);
              toPublish.push({
                ...exam,
                status: 'published',
                totalQuestions: Math.max(exam.totalQuestions || 0, data.questions.length),
              });
            }
          }
        } catch {
          // Ignore offline check error
        }
      }
    }

    if (toPublish.length === 0) {
      return { publishedCount: 0, titles: [] };
    }

    const updatedMap = new Map(toPublish.map(e => [e.id, e]));
    setExams(prev => prev.map(e => updatedMap.get(e.id) || e));

    if (hydratedQuestions.length > 0) {
      setQuestions(prev => {
        const next = { ...prev };
        hydratedQuestions.forEach(([id, qList]) => {
          if (!next[id] || next[id].length === 0) {
            next[id] = qList;
          }
        });
        return next;
      });
    }

    if (isOnlineNow) {
      await Promise.allSettled(toPublish.map(ex => syncExamToFirestore(ex)));
    }

    return {
      publishedCount: toPublish.length,
      titles: toPublish.map(e => e.title),
    };
  };

  useEffect(() => {
    if (!isAuthenticated || currentUser.role !== 'admin') return;
    let needsPresetSeed = false;
    let needsSimulasiLogReset = false;
    let needsMatIxQ25ImageFix = false;
    let needsSimulasiPurgeAndTokenSync = false;
    let needsOfficialPdfSync = false;
    let needsOfficialRosterSync = false;
    let needsOfficialPdfBatch2Sync = false;
    let needsOfficialPdfBatch3Sync = false;
    let needsOfficialPdfBatch4Sync = false;
    let needsActivatePasTokensSync = false;
    let needsPpknViiScoresSync = false;
    let needsPpknViiiScoresSync = false;
    let needsMatIxScoresSync = false;
    let needsMatViiiScoresSync = false;
    let needsIpsViiScoresSync = false;
    let needsIpsViiiScoresSync = false;
    let needsIpsIxScoresSync = false;
    let needsBinViiScoresSync = false;
    let needsBinViiiScoresSync = false;
    let needsBinIxScoresSync = false;
    let needsSbkViiScoresSync = false;
    let needsSbkViiiScoresSync = false;
    let needsSbkIxScoresSync = false;
    let needsPjokViiScoresSync = false;
    let needsPjokViiiScoresSync = false;
    let needsIngIxScoresSync = false;
    let needsPjokIxScoresSync = false;
    let needsIngViiiScoresSync = false;
    let needsTikViiScoresSync = false;
    let needsTikViiiScoresSync = false;
    let needsTikIxScoresSync = false;
    let needsPaiViiiScoresSync = false;
    let needsPakViiScoresSync = false;
    let needsPakViiiScoresSync = false;
    let needsPakIxScoresSync = false;
    let needsPktViiScoresSync = false;
    let needsPktViiiScoresSync = false;
    let needsPktIxScoresSync = false;
    let needsIpaFixesSync = false;
    let needsBinViiScheduleSync = false;
    try {
      needsPresetSeed = localStorage.getItem('educbt_pas_trial_seeded_v21') !== 'true';
      needsSimulasiLogReset = localStorage.getItem('educbt_simulasi_log_reset_20261202') !== 'true';
      needsMatIxQ25ImageFix = localStorage.getItem('educbt_fix_mat_ix_q25_img_v1') !== 'true';
      needsSimulasiPurgeAndTokenSync = localStorage.getItem('educbt_cleanup_simulasi_token_20261206') !== 'true';
      needsOfficialPdfSync = localStorage.getItem('educbt_sync_official_pdf_20261206') !== 'true';
      needsOfficialRosterSync = localStorage.getItem('educbt_sync_official_roster_v2_20261206') !== 'true';
      needsOfficialPdfBatch2Sync = localStorage.getItem('educbt_sync_official_pdf_batch2_20261206') !== 'true';
      needsOfficialPdfBatch3Sync = localStorage.getItem('educbt_sync_official_pdf_batch3_20261206') !== 'true';
      needsOfficialPdfBatch4Sync = localStorage.getItem('educbt_sync_official_pdf_batch4_20261206') !== 'true';
      needsActivatePasTokensSync = localStorage.getItem('educbt_activate_all_pas_tokens_20261206') !== 'true';
      needsPpknViiScoresSync = localStorage.getItem('educbt_import_ppkn_vii_scores_v1_20261208') !== 'true';
      needsPpknViiiScoresSync = localStorage.getItem('educbt_import_ppkn_viii_scores_v2_20261209') !== 'true';
      needsMatIxScoresSync = localStorage.getItem('educbt_import_mat_ix_scores_v3_20261209') !== 'true';
      needsMatViiiScoresSync = localStorage.getItem('educbt_import_mat_viii_scores_v5_20261209') !== 'true';
      needsIpsViiScoresSync = localStorage.getItem('educbt_import_ips_vii_scores_v4_20261209') !== 'true';
      needsIpsViiiScoresSync = localStorage.getItem('educbt_import_ips_viii_scores_v2_20261211') !== 'true';
      needsIpsIxScoresSync = localStorage.getItem('educbt_import_ips_ix_scores_v1_20261209') !== 'true';
      needsBinViiScoresSync = localStorage.getItem('educbt_import_bin_vii_scores_v1_20261209') !== 'true';
      needsBinViiiScoresSync = localStorage.getItem('educbt_import_bin_viii_scores_v3_20261211') !== 'true';
      needsBinIxScoresSync = localStorage.getItem('educbt_import_bin_ix_scores_v2_20261210') !== 'true';
      needsSbkViiScoresSync = localStorage.getItem('educbt_import_sbk_vii_scores_v4_20261213') !== 'true';
      needsSbkViiiScoresSync = localStorage.getItem('educbt_import_sbk_viii_scores_v1_20261209') !== 'true';
      needsSbkIxScoresSync = localStorage.getItem('educbt_import_sbk_ix_scores_v4_20261213') !== 'true';
      needsPjokViiScoresSync = localStorage.getItem('educbt_import_pjok_vii_scores_v1_20261211') !== 'true';
      needsPjokViiiScoresSync = localStorage.getItem('educbt_import_pjok_viii_scores_v1_20261211') !== 'true';
      needsIngIxScoresSync = localStorage.getItem('educbt_import_ing_ix_scores_v1_20261211') !== 'true';
      needsPjokIxScoresSync = localStorage.getItem('educbt_import_pjok_ix_scores_v2_20261211') !== 'true';
      needsIngViiiScoresSync = localStorage.getItem('educbt_import_ing_viii_scores_v2_20261213') !== 'true';
      needsTikViiScoresSync = localStorage.getItem('educbt_import_tik_vii_scores_v1_20261212') !== 'true';
      needsTikViiiScoresSync = localStorage.getItem('educbt_import_tik_viii_scores_v1_20261212') !== 'true';
      needsTikIxScoresSync = localStorage.getItem('educbt_import_tik_ix_scores_v1_20261212') !== 'true';
      needsPaiViiiScoresSync = localStorage.getItem('educbt_import_pai_viii_scores_v2_20261213') !== 'true';
      needsPakViiScoresSync = localStorage.getItem('educbt_import_pak_vii_scores_v1_20261212') !== 'true';
      needsPakViiiScoresSync = localStorage.getItem('educbt_import_pak_viii_scores_v1_20261212') !== 'true';
      needsPakIxScoresSync = localStorage.getItem('educbt_import_pak_ix_scores_v1_20261212') !== 'true';
      needsPktViiScoresSync = localStorage.getItem('educbt_import_pkt_vii_scores_v1_20261212') !== 'true';
      needsPktViiiScoresSync = localStorage.getItem('educbt_import_pkt_viii_scores_v2_20261212') !== 'true';
      needsPktIxScoresSync = localStorage.getItem('educbt_import_pkt_ix_scores_v2_20261212') !== 'true';
      needsIpaFixesSync = localStorage.getItem('educbt_import_ipa_fixes_v1_20261210') !== 'true';
      needsBinViiScheduleSync = localStorage.getItem('educbt_sync_bin_vii_schedule_20261214') !== 'true';
    } catch {
      return;
    }
    if (
      !needsPresetSeed &&
      !needsSimulasiLogReset &&
      !needsMatIxQ25ImageFix &&
      !needsSimulasiPurgeAndTokenSync &&
      !needsOfficialPdfSync &&
      !needsOfficialRosterSync &&
      !needsOfficialPdfBatch2Sync &&
      !needsOfficialPdfBatch3Sync &&
      !needsOfficialPdfBatch4Sync &&
      !needsActivatePasTokensSync &&
      !needsPpknViiScoresSync &&
      !needsPpknViiiScoresSync &&
      !needsMatIxScoresSync &&
      !needsMatViiiScoresSync &&
      !needsIpsViiScoresSync &&
      !needsIpsViiiScoresSync &&
      !needsIpsIxScoresSync &&
      !needsBinViiScoresSync &&
      !needsBinViiiScoresSync &&
      !needsBinIxScoresSync &&
      !needsSbkViiScoresSync &&
      !needsSbkViiiScoresSync &&
      !needsSbkIxScoresSync &&
      !needsPjokViiScoresSync &&
      !needsPjokViiiScoresSync &&
      !needsIngIxScoresSync &&
      !needsPjokIxScoresSync &&
      !needsIngViiiScoresSync &&
      !needsTikViiScoresSync &&
      !needsTikViiiScoresSync &&
      !needsTikIxScoresSync &&
      !needsPaiViiiScoresSync &&
      !needsPakViiScoresSync &&
      !needsPakViiiScoresSync &&
      !needsPakIxScoresSync &&
      !needsPktViiScoresSync &&
      !needsPktViiiScoresSync &&
      !needsPktIxScoresSync &&
      !needsIpaFixesSync &&
      !needsBinViiScheduleSync
    ) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        if (needsPresetSeed) {
          await loadPasAndTrialPresets();
          await publishDraftExamsWithQuestions();
        }
        if (needsSimulasiLogReset) {
          await runOneTimeSimulasiLogReset();
        }
        if (needsMatIxQ25ImageFix) {
          const targetExamId = 'pas-draft-h2-mat-ix';
          const newImgUrl = '/assets/aistudio/Cone_Measurements__Slant_Height_and_Radius_03701969.png';
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          let updatedRemote = false;

          if (isOnlineNow) {
            const snap = await getDoc(doc(db, 'examQuestions', targetExamId));
            if (snap.exists()) {
              const data = snap.data() as { questions?: Question[] };
              if (Array.isArray(data.questions)) {
                const patched = data.questions.map(q =>
                  q.number === 25 || q.imageUrl === '/assets/questions/mat-ix-q25-kerucut.jpg'
                    ? { ...q, imageUrl: newImgUrl }
                    : q
                );
                await setDoc(
                  doc(db, 'examQuestions', targetExamId),
                  {
                    examId: targetExamId,
                    questions: patched,
                    updatedAt: new Date().toISOString(),
                  },
                  { merge: true }
                );
                setQuestions(prev => ({ ...prev, [targetExamId]: patched }));
                updatedRemote = true;
              }
            }
          }

          if (!updatedRemote && questionsRef.current[targetExamId]) {
            const patchedLocal = questionsRef.current[targetExamId].map(q =>
              q.number === 25 || q.imageUrl === '/assets/questions/mat-ix-q25-kerucut.jpg'
                ? { ...q, imageUrl: newImgUrl }
                : q
            );
            setQuestions(prev => ({ ...prev, [targetExamId]: patchedLocal }));
          }

          if (isOnlineNow || updatedRemote) {
            localStorage.setItem('educbt_fix_mat_ix_q25_img_v1', 'true');
          }
        }
        if (needsSimulasiPurgeAndTokenSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'cleanup_simulasi_token_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const isSimExam = (e: Exam) =>
            e.id.startsWith('trial-') ||
            (e.title || '').toLowerCase().includes('simulasi') ||
            (e.title || '').toLowerCase().includes('uji coba');

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const examsSnap = await getDocs(collection(db, 'exams'));
              const mergedMap = new Map<string, Exam>();
              examsRef.current.forEach(e => mergedMap.set(e.id, e));
              examsSnap.docs.forEach(d => {
                const examData = d.data() as Exam;
                const eid = examData.id || d.id;
                mergedMap.set(eid, { ...examData, id: eid });
              });

              const simIds = new Set<string>();
              const examsToUpdate: Exam[] = [];
              mergedMap.forEach(e => {
                if (isSimExam(e)) {
                  simIds.add(e.id);
                } else if (e.token !== 'SMPN1PANDAN') {
                  examsToUpdate.push({ ...e, token: 'SMPN1PANDAN' });
                }
              });

              // Delete all simulation exams, question bundles, and sessions from Firestore
              if (simIds.size > 0) {
                for (const simId of simIds) {
                  await Promise.allSettled([
                    deleteDoc(doc(db, 'exams', simId)),
                    deleteDoc(doc(db, 'examQuestions', simId)),
                  ]);
                  try {
                    const sessSnap = await getDocs(
                      query(collection(db, 'examSessions'), where('examId', '==', simId))
                    );
                    if (!sessSnap.empty) {
                      for (let i = 0; i < sessSnap.docs.length; i += 400) {
                        const chunk = sessSnap.docs.slice(i, i + 400);
                        const batch = writeBatch(db);
                        chunk.forEach(sd => batch.delete(sd.ref));
                        await batch.commit();
                      }
                    }
                  } catch {
                    // Ignore session cleanup warning
                  }
                }
              }

              // Batch update all remaining exam tokens to SMPN1PANDAN in Firestore
              for (let i = 0; i < examsToUpdate.length; i += 400) {
                const chunk = examsToUpdate.slice(i, i + 400);
                const batch = writeBatch(db);
                chunk.forEach(ex => {
                  batch.set(doc(db, 'exams', ex.id), JSON.parse(JSON.stringify(ex)), { merge: true });
                });
                await batch.commit();
              }

              // Ensure local React state matches
              setExams(prev =>
                prev
                  .filter(e => !simIds.has(e.id) && !isSimExam(e))
                  .map(e => (e.token === 'SMPN1PANDAN' ? e : { ...e, token: 'SMPN1PANDAN' }))
              );
              if (simIds.size > 0) {
                setQuestions(prev => {
                  const next = { ...prev };
                  simIds.forEach(sid => delete next[sid]);
                  return next;
                });
                setExamSessions(prev => prev.filter(s => !simIds.has(s.examId)));
              }

              await setDoc(markerRef, {
                done: true,
                cleanedAt: new Date().toISOString(),
                deletedSimulationCount: simIds.size,
                updatedTokenCount: examsToUpdate.length,
                token: 'SMPN1PANDAN',
              });
              localStorage.setItem('educbt_cleanup_simulasi_token_20261206', 'true');
            } catch {
              // Retry next time if Firestore write fails transiently
            }
          } else {
            // Apply clean local state normalization too
            setExams(prev =>
              prev
                .filter(e => !isSimExam(e))
                .map(e => (e.token === 'SMPN1PANDAN' ? e : { ...e, token: 'SMPN1PANDAN' }))
            );
            setExamSessions(prev => prev.filter(s => !s.examId.startsWith('trial-')));
            if (alreadyDoneInCloud) {
              localStorage.setItem('educbt_cleanup_simulasi_token_20261206', 'true');
            }
          }
        }
        if (needsOfficialPdfSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_official_pdf_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestionsMap = buildPasQuestionsMap();
          const targetBundleIds = new Set([
            'pas-draft-h5-pak-ix',
            'pas-draft-h3-sbk-viii',
            'pas-draft-h3-bin-ix',
            'pas-draft-h3-bin-vii',
            'pas-draft-h5-tik-vii',
            'pas-draft-h2-mat-viii',
            'pas-draft-h2-ips-viii',
            'pas-draft-h1-ppkn-viii',
            'pas-draft-h3-bin-viii',
          ]);

          const bundlesToSync: Array<[string, Question[]]> = [];
          targetBundleIds.forEach(eid => {
            const list = officialPasQuestionsMap[eid];
            if (list && list.length > 0) {
              bundlesToSync.push([eid, list]);
            }
          });

          // Apply locally first so staff dashboard immediately reflects SK teachers, proctors & new question sets
          const officialMap = new Map(officialPasDrafts.map(d => [d.id, d]));
          setQuestions(prev => {
            const next = { ...prev };
            bundlesToSync.forEach(([eid, qList]) => {
              next[eid] = qList;
            });
            return next;
          });
          setExams(prev => {
            const existingMap = new Map(prev.map(e => [e.id, e]));
            const nonOfficial = prev.filter(e => !officialMap.has(e.id));
            const mergedOfficial = officialPasDrafts.map(d => {
              const existing = existingMap.get(d.id);
              const qCount = officialPasQuestionsMap[d.id]?.length || d.totalQuestions;
              return {
                ...(existing || d),
                ...d,
                totalQuestions: qCount,
                token: 'SMPN1PANDAN',
                isTokenActive: existing?.isTokenActive ?? d.isTokenActive,
                status:
                  existing?.status === 'ongoing' || existing?.status === 'completed'
                    ? existing.status
                    : d.status,
              };
            });
            return [...mergedOfficial, ...nonOfficial];
          });

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const examsSnap = await getDocs(collection(db, 'exams'));
              const remoteMap = new Map<string, Exam>();
              examsSnap.docs.forEach(d => {
                const ed = d.data() as Exam;
                remoteMap.set(ed.id || d.id, { ...ed, id: ed.id || d.id });
              });

              const syncedExams = officialPasDrafts.map(d => {
                const remote = remoteMap.get(d.id);
                const qCount = officialPasQuestionsMap[d.id]?.length || d.totalQuestions;
                return {
                  ...(remote || d),
                  ...d,
                  totalQuestions: qCount,
                  token: 'SMPN1PANDAN',
                  isTokenActive: remote?.isTokenActive ?? d.isTokenActive,
                  status:
                    remote?.status === 'ongoing' || remote?.status === 'completed'
                      ? remote.status
                      : d.status,
                };
              });

              for (let i = 0; i < syncedExams.length; i += 400) {
                const chunk = syncedExams.slice(i, i + 400);
                const batch = writeBatch(db);
                chunk.forEach(ex => {
                  batch.set(doc(db, 'exams', ex.id), JSON.parse(JSON.stringify(ex)), { merge: true });
                });
                await batch.commit();
              }

              const qBatch = writeBatch(db);
              const nowIso = new Date().toISOString();
              bundlesToSync.forEach(([eid, qList]) => {
                qBatch.set(
                  doc(db, 'examQuestions', eid),
                  {
                    examId: eid,
                    questions: qList,
                    updatedAt: nowIso,
                  },
                  { merge: true }
                );
              });
              await qBatch.commit();

              await setDoc(markerRef, {
                done: true,
                syncedAt: nowIso,
                questionBundlesSynced: bundlesToSync.map(([eid]) => eid),
                examsSyncedCount: syncedExams.length,
              });
              localStorage.setItem('educbt_sync_official_pdf_20261206', 'true');
            } catch {
              // Retry silently next session if network drops mid-sync
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_sync_official_pdf_20261206', 'true');
          }
        }
        if (needsOfficialRosterSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_official_roster_v2_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestionsMap = buildPasQuestionsMap();
          const officialMap = new Map(officialPasDrafts.map(d => [d.id, d]));

          // Ensure local React state immediately reflects official 24-room x 10-slot proctor roster & SK subject teachers
          setExams(prev => {
            const existingMap = new Map(prev.map(e => [e.id, e]));
            const nonOfficial = prev.filter(e => !officialMap.has(e.id));
            const mergedOfficial = officialPasDrafts.map(d => {
              const existing = existingMap.get(d.id);
              const qCount = officialPasQuestionsMap[d.id]?.length || d.totalQuestions;
              return {
                ...(existing || d),
                ...d,
                totalQuestions: Math.max(existing?.totalQuestions || 0, qCount),
                token: 'SMPN1PANDAN',
                isTokenActive: existing?.isTokenActive ?? d.isTokenActive,
                status:
                  existing?.status === 'ongoing' || existing?.status === 'completed'
                    ? existing.status
                    : d.status,
              };
            });
            return [...mergedOfficial, ...nonOfficial];
          });

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const examsSnap = await getDocs(collection(db, 'exams'));
              const remoteMap = new Map<string, Exam>();
              examsSnap.docs.forEach(d => {
                const ed = d.data() as Exam;
                remoteMap.set(ed.id || d.id, { ...ed, id: ed.id || d.id });
              });

              const syncedExams = officialPasDrafts.map(d => {
                const remote = remoteMap.get(d.id);
                const qCount = officialPasQuestionsMap[d.id]?.length || d.totalQuestions;
                return {
                  ...(remote || d),
                  ...d,
                  totalQuestions: Math.max(remote?.totalQuestions || 0, qCount),
                  token: 'SMPN1PANDAN',
                  isTokenActive: remote?.isTokenActive ?? d.isTokenActive,
                  status:
                    remote?.status === 'ongoing' || remote?.status === 'completed'
                      ? remote.status
                      : d.status,
                };
              });

              for (let i = 0; i < syncedExams.length; i += 400) {
                const chunk = syncedExams.slice(i, i + 400);
                const batch = writeBatch(db);
                chunk.forEach(ex => {
                  batch.set(doc(db, 'exams', ex.id), JSON.parse(JSON.stringify(ex)), { merge: true });
                });
                await batch.commit();
              }

              await setDoc(markerRef, {
                done: true,
                syncedAt: new Date().toISOString(),
                examsSyncedCount: syncedExams.length,
              });
              localStorage.setItem('educbt_sync_official_roster_v2_20261206', 'true');
            } catch {
              // Retry silently next session if network drops mid-sync
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_sync_official_roster_v2_20261206', 'true');
          }
        }
        if (needsOfficialPdfBatch2Sync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_official_pdf_batch2_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestionsMap = buildPasQuestionsMap();
          const batch2Ids = new Set([
            'pas-draft-h1-ppkn-ix',
            'pas-draft-h5-tik-viii',
            'pas-draft-h2-mat-vii',
            'pas-draft-h2-ips-ix',
            'pas-draft-h3-sbk-vii',
          ]);

          const bundlesToSync: Array<[string, Question[]]> = [];
          batch2Ids.forEach(eid => {
            const list = officialPasQuestionsMap[eid];
            if (list && list.length > 0) {
              bundlesToSync.push([eid, list]);
            }
          });

          const batch2ExamMap = new Map(
            officialPasDrafts.filter(d => batch2Ids.has(d.id)).map(d => [d.id, d])
          );

          // Apply locally immediately
          setQuestions(prev => {
            const next = { ...prev };
            bundlesToSync.forEach(([eid, qList]) => {
              next[eid] = qList;
            });
            return next;
          });
          setExams(prev => {
            const existingIds = new Set(prev.map(e => e.id));
            const updated = prev.map(e => {
              const target = batch2ExamMap.get(e.id);
              if (!target) return e;
              const qCount = officialPasQuestionsMap[e.id]?.length || target.totalQuestions;
              return {
                ...e,
                ...target,
                totalQuestions: qCount,
                token: 'SMPN1PANDAN',
                isTokenActive: e.isTokenActive ?? target.isTokenActive,
                status:
                  e.status === 'ongoing' || e.status === 'completed'
                    ? e.status
                    : ('published' as const),
              };
            });
            const missing = Array.from(batch2ExamMap.values()).filter(d => !existingIds.has(d.id));
            return [...updated, ...missing];
          });

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const nowIso = new Date().toISOString();
              const batch = writeBatch(db);
              const existingLocalMap = new Map(examsRef.current.map(e => [e.id, e]));
              batch2ExamMap.forEach(examItem => {
                const existing = existingLocalMap.get(examItem.id);
                const qCount = officialPasQuestionsMap[examItem.id]?.length || examItem.totalQuestions;
                const payload: Exam = {
                  ...examItem,
                  examDate: existing?.examDate || examItem.examDate,
                  startTime: existing?.startTime || examItem.startTime,
                  endTime: existing?.endTime || examItem.endTime,
                  totalQuestions: qCount,
                  token: existing?.token || 'SMPN1PANDAN',
                  isTokenActive: existing?.isTokenActive ?? examItem.isTokenActive,
                  status:
                    existing?.status === 'ongoing' || existing?.status === 'completed'
                      ? existing.status
                      : 'published',
                };
                batch.set(doc(db, 'exams', examItem.id), JSON.parse(JSON.stringify(payload)), { merge: true });
              });
              bundlesToSync.forEach(([eid, qList]) => {
                batch.set(
                  doc(db, 'examQuestions', eid),
                  {
                    examId: eid,
                    questions: qList,
                    updatedAt: nowIso,
                  },
                  { merge: true }
                );
              });
              batch.set(markerRef, {
                done: true,
                syncedAt: nowIso,
                questionBundlesSynced: bundlesToSync.map(([eid]) => eid),
              });
              await batch.commit();
              localStorage.setItem('educbt_sync_official_pdf_batch2_20261206', 'true');
            } catch {
              // Retry silently next session if network drops mid-sync
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_sync_official_pdf_batch2_20261206', 'true');
          }
        }
        if (needsOfficialPdfBatch3Sync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_official_pdf_batch3_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestionsMap = buildPasQuestionsMap();
          const targetId = 'pas-draft-h5-pak-viii';
          const qList = officialPasQuestionsMap[targetId] || [];
          const targetExam = officialPasDrafts.find(d => d.id === targetId);

          if (targetExam && qList.length > 0) {
            setQuestions(prev => ({
              ...prev,
              [targetId]: qList,
            }));
            setExams(prev => {
              const exists = prev.some(e => e.id === targetId);
              if (!exists) {
                return [...prev, { ...targetExam, totalQuestions: qList.length, status: 'published', token: 'SMPN1PANDAN' }];
              }
              return prev.map(e =>
                e.id === targetId
                  ? {
                      ...e,
                      ...targetExam,
                      totalQuestions: qList.length,
                      token: 'SMPN1PANDAN',
                      isTokenActive: e.isTokenActive ?? targetExam.isTokenActive,
                      status:
                        e.status === 'ongoing' || e.status === 'completed'
                          ? e.status
                          : ('published' as const),
                    }
                  : e
              );
            });

            if (!alreadyDoneInCloud && isOnlineNow) {
              try {
                const nowIso = new Date().toISOString();
                const batch = writeBatch(db);
                const payload: Exam = {
                  ...targetExam,
                  totalQuestions: qList.length,
                  token: 'SMPN1PANDAN',
                  status: 'published',
                };
                batch.set(doc(db, 'exams', targetId), JSON.parse(JSON.stringify(payload)), { merge: true });
                batch.set(
                  doc(db, 'examQuestions', targetId),
                  {
                    examId: targetId,
                    questions: qList,
                    updatedAt: nowIso,
                  },
                  { merge: true }
                );
                batch.set(markerRef, {
                  done: true,
                  syncedAt: nowIso,
                  questionBundlesSynced: [targetId],
                });
                await batch.commit();
                localStorage.setItem('educbt_sync_official_pdf_batch3_20261206', 'true');
              } catch {
                // Retry silently next session if network drops mid-sync
              }
            } else if (alreadyDoneInCloud) {
              localStorage.setItem('educbt_sync_official_pdf_batch3_20261206', 'true');
            }
          }
        }
        if (needsOfficialPdfBatch4Sync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_official_pdf_batch4_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasQuestionsMap = buildPasQuestionsMap();
          const targetId = 'pas-draft-h2-ips-vii';
          const qList = officialPasQuestionsMap[targetId] || [];
          const targetExam = officialPasDrafts.find(d => d.id === targetId);

          if (targetExam && qList.length > 0) {
            setQuestions(prev => ({
              ...prev,
              [targetId]: qList,
            }));
            setExams(prev => {
              const exists = prev.some(e => e.id === targetId);
              if (!exists) {
                return [...prev, { ...targetExam, totalQuestions: qList.length, status: 'published', token: 'SMPN1PANDAN' }];
              }
              return prev.map(e =>
                e.id === targetId
                  ? {
                      ...e,
                      ...targetExam,
                      totalQuestions: qList.length,
                      token: 'SMPN1PANDAN',
                      isTokenActive: e.isTokenActive ?? targetExam.isTokenActive,
                      status:
                        e.status === 'ongoing' || e.status === 'completed'
                          ? e.status
                          : ('published' as const),
                    }
                  : e
              );
            });

            if (!alreadyDoneInCloud && isOnlineNow) {
              try {
                const nowIso = new Date().toISOString();
                const batch = writeBatch(db);
                const payload: Exam = {
                  ...targetExam,
                  totalQuestions: qList.length,
                  token: 'SMPN1PANDAN',
                  status: 'published',
                };
                batch.set(doc(db, 'exams', targetId), JSON.parse(JSON.stringify(payload)), { merge: true });
                batch.set(
                  doc(db, 'examQuestions', targetId),
                  {
                    examId: targetId,
                    questions: qList,
                    updatedAt: nowIso,
                  },
                  { merge: true }
                );
                batch.set(markerRef, {
                  done: true,
                  syncedAt: nowIso,
                  questionBundlesSynced: [targetId],
                });
                await batch.commit();
                localStorage.setItem('educbt_sync_official_pdf_batch4_20261206', 'true');
              } catch {
                // Retry silently next session if network drops mid-sync
              }
            } else if (alreadyDoneInCloud) {
              localStorage.setItem('educbt_sync_official_pdf_batch4_20261206', 'true');
            }
          }
        }
        if (needsActivatePasTokensSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'activate_all_pas_tokens_20261206');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const officialPasDrafts = buildPasDraftExams();
          const officialPasIds = new Set(officialPasDrafts.map(d => d.id));

          setExams(prev =>
            prev.map(e =>
              officialPasIds.has(e.id) || e.id.startsWith('pas-draft-')
                ? { ...e, isTokenActive: true, token: 'SMPN1PANDAN' }
                : e
            )
          );

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const nowIso = new Date().toISOString();
              const batch = writeBatch(db);
              officialPasDrafts.forEach(d => {
                batch.set(
                  doc(db, 'exams', d.id),
                  {
                    isTokenActive: true,
                    token: 'SMPN1PANDAN',
                  },
                  { merge: true }
                );
              });
              batch.set(markerRef, {
                done: true,
                activatedAt: nowIso,
                totalActivatedExams: officialPasDrafts.length,
              });
              await batch.commit();
              localStorage.setItem('educbt_activate_all_pas_tokens_20261206', 'true');
            } catch {
              // Retry silently next session if network drops mid-sync
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_activate_all_pas_tokens_20261206', 'true');
          }
        }
        if (needsPpknViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ppkn_vii_scores_v1_20261208');
          let alreadyDoneInCloud = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch {
              // Ignore transient check failure
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PPKN_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-07';
          const subjectName = targetExam?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)';
          const examTitle = targetExam?.title || 'Penilaian Akhir Semester - PPKn (Kelas VII)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPpknViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const gradeEntry = buildImportedPpknViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              const existing = next[s.studentId] || [];
              const idx = existing.findIndex(g => g.code.toUpperCase() === PPKN_VII_EXAM_ID.toUpperCase());
              const nextList = [...existing];
              if (idx >= 0) nextList[idx] = gradeEntry;
              else nextList.unshift(gradeEntry);
              next[s.studentId] = nextList;
            });
            return next;
          });
          localStorage.setItem('educbt_import_ppkn_vii_local_v1_20261208', 'true');

          if (!alreadyDoneInCloud && isOnlineNow) {
            try {
              const batch = writeBatch(db);
              importedSessions.forEach(ses => {
                batch.set(
                  doc(db, 'examSessions', ses.id),
                  JSON.parse(JSON.stringify(ses)),
                  { merge: true }
                );
              });
              batch.set(markerRef, {
                done: true,
                examId: PPKN_VII_EXAM_ID,
                importedCount: importedSessions.length,
                syncedAt: new Date().toISOString(),
              });
              await batch.commit();
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PPKN_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_ppkn_vii_scores_v1_20261208', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry silently next session if network drops mid-sync
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ppkn_vii_scores_v1_20261208', 'true');
          }
        }
        if (needsPpknViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ppkn_viii_scores_v2_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PPKN_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-07';
          const subjectName = targetExam?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)';
          const examTitle = targetExam?.title || 'Penilaian Akhir Semester - PPKn (Kelas VIII)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPpknViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (!existing) {
                map.set(s.id, s);
              } else if (existing.status !== 'submitted' || existing.score !== s.score) {
                map.set(s.id, {
                  ...existing,
                  status: 'submitted',
                  score: s.score,
                  correctCount: s.correctCount,
                  wrongCount: s.wrongCount,
                  attendanceNotes: s.attendanceNotes,
                  lastActive: s.lastActive,
                });
              }
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const targetScore = s.score ?? 0;
              const existingIdx = existing.findIndex(
                g => g.code.toUpperCase() === PPKN_VIII_EXAM_ID.toUpperCase()
              );
              if (existingIdx >= 0) {
                if (existing[existingIdx].score === targetScore) return;
                const updated = [...existing];
                updated[existingIdx] = {
                  ...updated[existingIdx],
                  score: targetScore,
                  status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
                };
                next[s.studentId] = updated;
                return;
              }
              const gradeEntry = buildImportedPpknViiiGradeEntry(targetScore, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });
          localStorage.setItem('educbt_import_ppkn_viii_local_v2_20261209', 'true');

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PPKN_VIII_EXAM_ID))
              );
              const existingById = new Map<string, ExamSession>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                existingById.set(sid, data);
              });

              const sessionsToWrite = importedSessions.filter(ses => {
                const existing = existingById.get(ses.id);
                return !existing || existing.status !== 'submitted' || existing.score !== ses.score;
              });
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  const existing = existingById.get(ses.id);
                  if (!existing) {
                    batch.set(
                      doc(db, 'examSessions', ses.id),
                      JSON.parse(JSON.stringify(ses)),
                      { merge: true }
                    );
                  } else {
                    batch.set(
                      doc(db, 'examSessions', ses.id),
                      {
                        status: 'submitted',
                        score: ses.score,
                        correctCount: ses.correctCount,
                        wrongCount: ses.wrongCount,
                        attendanceNotes: ses.attendanceNotes,
                        lastActive: ses.lastActive,
                      },
                      { merge: true }
                    );
                  }
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PPKN_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                unchangedCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PPKN_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_ppkn_viii_scores_v2_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ppkn_viii_scores_v2_20261209', 'true');
          }
        }
        if (needsMatIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_mat_ix_scores_v3_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === MAT_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-08';
          const subjectName = targetExam?.subject || 'Matematika';
          const examTitle = targetExam?.title || 'PAS - Matematika (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedMatIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              const isAuthoritative = MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(s.studentId);
              if (!isAuthoritative) {
                if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                  return;
                }
                map.set(s.id, s);
                return;
              }
              if (!existing) {
                map.set(s.id, s);
              } else if (existing.status !== 'submitted' || existing.score !== s.score) {
                map.set(s.id, {
                  ...existing,
                  status: 'submitted',
                  score: s.score,
                  correctCount: s.correctCount,
                  wrongCount: s.wrongCount,
                  attendanceNotes: s.attendanceNotes,
                  lastActive: s.lastActive,
                });
              }
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const targetScore = s.score ?? 0;
              const isAuthoritative = MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(s.studentId);
              const existingIdx = existing.findIndex(
                g => g.code.toUpperCase() === MAT_IX_EXAM_ID.toUpperCase()
              );
              if (existingIdx >= 0) {
                if (!isAuthoritative || existing[existingIdx].score === targetScore) return;
                const updated = [...existing];
                updated[existingIdx] = {
                  ...updated[existingIdx],
                  score: targetScore,
                  status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
                };
                next[s.studentId] = updated;
                return;
              }
              const gradeEntry = buildImportedMatIxGradeEntry(targetScore, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', MAT_IX_EXAM_ID))
              );
              const existingById = new Map<string, ExamSession>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                existingById.set(sid, data);
              });

              const sessionsToWrite = importedSessions.filter(ses => {
                const existing = existingById.get(ses.id);
                if (MAT_IX_AUTHORITATIVE_STUDENT_IDS.has(ses.studentId)) {
                  return !existing || existing.status !== 'submitted' || existing.score !== ses.score;
                }
                return !existing || existing.status !== 'submitted' || typeof existing.score !== 'number';
              });
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  const existing = existingById.get(ses.id);
                  if (!existing) {
                    batch.set(
                      doc(db, 'examSessions', ses.id),
                      JSON.parse(JSON.stringify(ses)),
                      { merge: true }
                    );
                  } else {
                    batch.set(
                      doc(db, 'examSessions', ses.id),
                      {
                        status: 'submitted',
                        score: ses.score,
                        correctCount: ses.correctCount,
                        wrongCount: ses.wrongCount,
                        attendanceNotes: ses.attendanceNotes,
                        lastActive: ses.lastActive,
                      },
                      { merge: true }
                    );
                  }
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: MAT_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${MAT_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_mat_ix_scores_v3_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_mat_ix_scores_v3_20261209', 'true');
          }
        }
        if (needsMatViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_mat_viii_scores_v5_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === MAT_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-08';
          const subjectName = targetExam?.subject || 'Matematika';
          const examTitle = targetExam?.title || 'PAS - Matematika (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedMatViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === MAT_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedMatViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', MAT_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: MAT_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${MAT_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_mat_viii_scores_v5_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_mat_viii_scores_v5_20261209', 'true');
          }
        }
        if (needsIpsViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ips_vii_scores_v4_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === IPS_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-08';
          const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
          const examTitle = targetExam?.title || 'PAS - IPS (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedIpsViiSessions(examDate);
          const wrongSessionId = `ses-usr-pd-0149024663-${IPS_VII_EXAM_ID}`;

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            const wrongExisting = map.get(wrongSessionId);
            if (wrongExisting && wrongExisting.attendanceNotes === 'Nilai resmi IPS Kelas VII (Impor Admin)') {
              map.delete(wrongSessionId);
            }
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(s.studentId)) {
                if (existing && existing.status === 'submitted' && existing.score === s.score) {
                  return;
                }
              } else if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            if (next['usr-pd-0149024663']) {
              next['usr-pd-0149024663'] = next['usr-pd-0149024663'].filter(
                g => g.code.toUpperCase() !== IPS_VII_EXAM_ID.toUpperCase()
              );
            }
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const gradeEntry = buildImportedIpsViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              const idx = existing.findIndex(
                g => g.code.toUpperCase() === IPS_VII_EXAM_ID.toUpperCase()
              );
              if (idx !== -1) {
                if (IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(s.studentId) && existing[idx].score !== gradeEntry.score) {
                  const updated = [...existing];
                  updated[idx] = gradeEntry;
                  next[s.studentId] = updated;
                }
                return;
              }
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', IPS_VII_EXAM_ID))
              );
              const existingById = new Map<string, ExamSession>();
              let shouldDeleteWrongImported = false;
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (sid === wrongSessionId && data.attendanceNotes === 'Nilai resmi IPS Kelas VII (Impor Admin)') {
                  shouldDeleteWrongImported = true;
                  return;
                }
                existingById.set(sid, data);
              });

              if (shouldDeleteWrongImported) {
                await deleteDoc(doc(db, 'examSessions', wrongSessionId));
              }

              const sessionsToWrite = importedSessions.filter(ses => {
                const existing = existingById.get(ses.id);
                if (IPS_VII_5_AUTHORITATIVE_STUDENT_IDS.has(ses.studentId)) {
                  return !existing || existing.status !== 'submitted' || existing.score !== ses.score;
                }
                return !existing || existing.status !== 'submitted' || typeof existing.score !== 'number';
              });
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: IPS_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${IPS_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_ips_vii_scores_v4_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ips_vii_scores_v4_20261209', 'true');
          }
        }
        if (needsIpsViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ips_viii_scores_v2_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === IPS_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-08';
          const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
          const examTitle = targetExam?.title || 'PAS - IPS (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedIpsViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === IPS_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedIpsViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', IPS_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: IPS_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${IPS_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_ips_viii_scores_v2_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ips_viii_scores_v2_20261211', 'true');
          }
        }
        if (needsIpsIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ips_ix_scores_v1_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === IPS_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-08';
          const subjectName = targetExam?.subject || 'Ilmu Pengetahuan Sosial (IPS)';
          const examTitle = targetExam?.title || 'PAS - IPS (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedIpsIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === IPS_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedIpsIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', IPS_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: IPS_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${IPS_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_ips_ix_scores_v1_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ips_ix_scores_v1_20261209', 'true');
          }
        }
        if (needsBinViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_bin_vii_scores_v1_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === BIN_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Bahasa Indonesia';
          const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedBinViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === BIN_VII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedBinViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', BIN_VII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: BIN_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${BIN_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_bin_vii_scores_v1_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_bin_vii_scores_v1_20261209', 'true');
          }
        }
        if (needsBinViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_bin_viii_scores_v3_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === BIN_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Bahasa Indonesia';
          const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedBinViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === BIN_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedBinViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', BIN_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: BIN_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${BIN_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_bin_viii_scores_v3_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_bin_viii_scores_v3_20261211', 'true');
          }
        }
        if (needsBinIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_bin_ix_scores_v2_20261210');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === BIN_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Bahasa Indonesia';
          const examTitle = targetExam?.title || 'PAS - Bahasa Indonesia (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedBinIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === BIN_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedBinIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', BIN_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: BIN_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${BIN_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_bin_ix_scores_v2_20261210', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_bin_ix_scores_v2_20261210', 'true');
          }
        }
        if (needsSbkViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_sbk_vii_scores_v4_20261213');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === SBK_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Seni Budaya';
          const examTitle = targetExam?.title || 'PAS - Seni Budaya (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedSbkViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              const forceCutMutiaFix = s.studentId === 'usr-pd-3148728887' && existing?.score !== s.score;
              if (
                !forceCutMutiaFix &&
                hasValidSessionScore(existing) &&
                (existing!.score as number) >= (s.score ?? 0)
              ) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const targetScore = s.score ?? 0;
              const existingIdx = existing.findIndex(
                g => g.code.toUpperCase() === SBK_VII_EXAM_ID.toUpperCase()
              );
              const forceCutMutiaFix = s.studentId === 'usr-pd-3148728887';
              if (existingIdx >= 0) {
                if (existing[existingIdx].score >= targetScore && !(forceCutMutiaFix && existing[existingIdx].score !== targetScore)) {
                  return;
                }
                const updated = [...existing];
                updated[existingIdx] = {
                  ...updated[existingIdx],
                  score: targetScore,
                  status: targetScore >= kkm ? 'Tuntas' : 'Remedial',
                };
                next[s.studentId] = updated;
                return;
              }
              const gradeEntry = buildImportedSbkViiGradeEntry(targetScore, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', SBK_VII_EXAM_ID))
              );
              const existingScoreById = new Map<string, number>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingScoreById.set(sid, data.score as number);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => {
                if (ses.studentId === 'usr-pd-3148728887') return true;
                const existingScore = existingScoreById.get(ses.id);
                return existingScore === undefined || existingScore < (ses.score ?? 0);
              });
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: SBK_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${SBK_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_sbk_vii_scores_v4_20261213', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_sbk_vii_scores_v4_20261213', 'true');
          }
        }
        if (needsSbkViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_sbk_viii_scores_v1_20261209');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === SBK_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Seni Budaya';
          const examTitle = targetExam?.title || 'PAS - Seni Budaya (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedSbkViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === SBK_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedSbkViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', SBK_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: SBK_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${SBK_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_sbk_viii_scores_v1_20261209', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_sbk_viii_scores_v1_20261209', 'true');
          }
        }
        if (needsSbkIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_sbk_ix_scores_v4_20261213');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === SBK_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-09';
          const subjectName = targetExam?.subject || 'Seni Budaya';
          const examTitle = targetExam?.title || 'PAS - Seni Budaya (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedSbkIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (hasValidSessionScore(existing)) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === SBK_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedSbkIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', SBK_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: SBK_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${SBK_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_sbk_ix_scores_v4_20261213', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_sbk_ix_scores_v4_20261213', 'true');
          }
        }
        if (needsIpaFixesSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ipa_fixes_v1_20261210');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const examMetaMap = new Map(
            examsRef.current
              .filter(e => (IPA_EXAM_IDS as readonly string[]).includes(e.id))
              .map(e => [e.id, e])
          );
          const examDateByExamId: Record<string, string> = {
            'pas-draft-h1-ipa-vii': examMetaMap.get('pas-draft-h1-ipa-vii')?.examDate || '2026-12-07',
            'pas-draft-h1-ipa-viii': examMetaMap.get('pas-draft-h1-ipa-viii')?.examDate || '2026-12-07',
          };
          const correctionSessions = buildIpaCorrectionSessions(examDateByExamId);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            correctionSessions.forEach(s => {
              const existing = map.get(s.id);
              if (
                !existing ||
                existing.status !== 'submitted' ||
                existing.score !== s.score ||
                existing.correctCount !== s.correctCount
              ) {
                map.set(s.id, s);
              }
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            IPA_CORRECTION_ENTRIES.forEach(entry => {
              const existing = next[entry.studentId] || [];
              const meta = examMetaMap.get(entry.examId);
              const gradeEntry = buildIpaCorrectionGradeEntry(entry, {
                subject: meta?.subject || 'Ilmu Pengetahuan Alam (IPA)',
                examTitle: meta?.title,
                kkm: meta?.kkm || 75,
              });
              const idx = existing.findIndex(
                g => g.code.toUpperCase() === entry.examId.toUpperCase()
              );
              if (idx === -1) {
                next[entry.studentId] = [gradeEntry, ...existing];
              } else if (existing[idx].score !== gradeEntry.score) {
                const updated = [...existing];
                updated[idx] = gradeEntry;
                next[entry.studentId] = updated;
              }
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const batch = writeBatch(db);
              correctionSessions.forEach(ses => {
                batch.set(
                  doc(db, 'examSessions', ses.id),
                  JSON.parse(JSON.stringify(ses)),
                  { merge: true }
                );
              });
              await batch.commit();
              await setDoc(markerRef, {
                done: true,
                updatedCount: correctionSessions.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete('snapshot_exam:pas-draft-h1-ipa-vii');
              fetchedSessionSnapshotsRef.current.delete('snapshot_exam:pas-draft-h1-ipa-viii');
              localStorage.setItem('educbt_import_ipa_fixes_v1_20261210', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
              // Retry automatically next session once Firestore quota resets
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ipa_fixes_v1_20261210', 'true');
          }
        }
        if (needsPjokViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pjok_vii_scores_v1_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PJOK_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-10';
          const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
          const examTitle = targetExam?.title || 'PAS - PJOK (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPjokViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PJOK_VII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPjokViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PJOK_VII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PJOK_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PJOK_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pjok_vii_scores_v1_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pjok_vii_scores_v1_20261211', 'true');
          }
        }
        if (needsPjokViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pjok_viii_scores_v1_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PJOK_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-10';
          const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
          const examTitle = targetExam?.title || 'PAS - PJOK (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPjokViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PJOK_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPjokViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PJOK_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PJOK_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PJOK_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pjok_viii_scores_v1_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pjok_viii_scores_v1_20261211', 'true');
          }
        }
        if (needsIngIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ing_ix_scores_v1_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === ING_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-10';
          const subjectName = targetExam?.subject || 'Bahasa Inggris';
          const examTitle = targetExam?.title || 'PAS - Bahasa Inggris (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedIngIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === ING_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedIngIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', ING_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: ING_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${ING_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_ing_ix_scores_v1_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ing_ix_scores_v1_20261211', 'true');
          }
        }
        if (needsPjokIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pjok_ix_scores_v2_20261211');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PJOK_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-10';
          const subjectName = targetExam?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)';
          const examTitle = targetExam?.title || 'PAS - PJOK (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPjokIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PJOK_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPjokIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PJOK_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PJOK_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PJOK_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_pjok_ix_scores_v2_20261211', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pjok_ix_scores_v2_20261211', 'true');
          }
        }
        if (needsIngViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_ing_viii_scores_v2_20261213');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === ING_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-10';
          const subjectName = targetExam?.subject || 'Bahasa Inggris';
          const examTitle = targetExam?.title || 'PAS - Bahasa Inggris (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedIngViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (hasValidSessionScore(existing)) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === ING_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedIngViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', ING_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: ING_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${ING_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_ing_viii_scores_v2_20261213', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_ing_viii_scores_v2_20261213', 'true');
          }
        }
        if (needsTikViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_tik_vii_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === TIK_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Informatika';
          const examTitle = targetExam?.title || 'PAS - TIK / Informatika (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedTikViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === TIK_VII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedTikViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', TIK_VII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: TIK_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${TIK_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_tik_vii_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_tik_vii_scores_v1_20261212', 'true');
          }
        }
        if (needsTikViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_tik_viii_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === TIK_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Informatika';
          const examTitle = targetExam?.title || 'PAS - TIK / Informatika (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedTikViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === TIK_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedTikViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', TIK_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: TIK_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${TIK_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_tik_viii_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_tik_viii_scores_v1_20261212', 'true');
          }
        }
        if (needsTikIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_tik_ix_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === TIK_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Informatika';
          const examTitle = targetExam?.title || 'PAS - TIK / Informatika (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedTikIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === TIK_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedTikIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', TIK_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: TIK_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${TIK_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_tik_ix_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_tik_ix_scores_v1_20261212', 'true');
          }
        }
        if (needsPaiViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pai_viii_scores_v2_20261213');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PAI_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Islam & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Islam & Budi Pekerti (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPaiViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (hasValidSessionScore(existing)) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PAI_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPaiViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PAI_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PAI_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PAI_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pai_viii_scores_v2_20261213', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pai_viii_scores_v2_20261213', 'true');
          }
        }
        if (needsPakViiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pak_vii_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PAK_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPakViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PAK_VII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPakViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PAK_VII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PAK_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PAK_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pak_vii_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pak_vii_scores_v1_20261212', 'true');
          }
        }
        if (needsPakViiiScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pak_viii_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PAK_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPakViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PAK_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPakViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PAK_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PAK_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PAK_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pak_viii_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pak_viii_scores_v1_20261212', 'true');
          }
        }
        if (needsPakIxScoresSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'import_pak_ix_scores_v1_20261212');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PAK_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPakIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PAK_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPakIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PAK_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PAK_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PAK_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_pak_ix_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pak_ix_scores_v1_20261212', 'true');
          }
        }
        if (needsPktViiScoresSync) {
          const markerRef = doc(db, 'test', 'import_pkt_vii_scores_v1_20261212');
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists() && markerSnap.data()?.done === true) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PKT_VII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VII-1 s/d VII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPktViiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (existing && existing.status === 'submitted' && typeof existing.score === 'number') {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PKT_VII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPktViiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PKT_VII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (data.status === 'submitted' && typeof data.score === 'number') {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PKT_VII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PKT_VII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pkt_vii_scores_v1_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pkt_vii_scores_v1_20261212', 'true');
          }
        }
        if (needsPktViiiScoresSync) {
          const markerRef = doc(db, 'test', 'import_pkt_viii_scores_v2_20261212');
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists() && markerSnap.data()?.done === true) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PKT_VIII_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (VIII-1 s/d VIII-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPktViiiSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (hasValidSessionScore(existing)) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PKT_VIII_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPktViiiGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PKT_VIII_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PKT_VIII_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PKT_VIII_EXAM_ID}`);
              localStorage.setItem('educbt_import_pkt_viii_scores_v2_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pkt_viii_scores_v2_20261212', 'true');
          }
        }
        if (needsPktIxScoresSync) {
          const markerRef = doc(db, 'test', 'import_pkt_ix_scores_v2_20261212');
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists() && markerSnap.data()?.done === true) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const targetExam = examsRef.current.find(e => e.id === PKT_IX_EXAM_ID);
          const examDate = targetExam?.examDate || '2026-12-11';
          const subjectName = targetExam?.subject || 'Pendidikan Agama Katolik & Budi Pekerti';
          const examTitle = targetExam?.title || 'PAS - Pendidikan Agama Katolik & Budi Pekerti (IX-1 s/d IX-8)';
          const kkm = targetExam?.kkm || 75;
          const importedSessions = buildImportedPktIxSessions(examDate);

          setExamSessions(prev => {
            const map = new Map(prev.map(s => [s.id, s]));
            importedSessions.forEach(s => {
              const existing = map.get(s.id);
              if (hasValidSessionScore(existing)) {
                return;
              }
              map.set(s.id, s);
            });
            return Array.from(map.values());
          });
          setStudentGrades(prev => {
            const next = { ...prev };
            importedSessions.forEach(s => {
              const existing = next[s.studentId] || [];
              const hasExisting = existing.some(
                g => g.code.toUpperCase() === PKT_IX_EXAM_ID.toUpperCase()
              );
              if (hasExisting) return;
              const gradeEntry = buildImportedPktIxGradeEntry(s.score ?? 0, {
                subject: subjectName,
                examTitle,
                kkm,
              });
              next[s.studentId] = [gradeEntry, ...existing];
            });
            return next;
          });

          if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
            try {
              const existingSnap = await getDocs(
                query(collection(db, 'examSessions'), where('examId', '==', PKT_IX_EXAM_ID))
              );
              const existingSubmittedIds = new Set<string>();
              existingSnap.docs.forEach(d => {
                const data = d.data() as ExamSession;
                const sid = data.id || d.id;
                if (hasValidSessionScore(data)) {
                  existingSubmittedIds.add(sid);
                }
              });

              const sessionsToWrite = importedSessions.filter(ses => !existingSubmittedIds.has(ses.id));
              for (let i = 0; i < sessionsToWrite.length; i += 400) {
                const batch = writeBatch(db);
                sessionsToWrite.slice(i, i + 400).forEach(ses => {
                  batch.set(
                    doc(db, 'examSessions', ses.id),
                    JSON.parse(JSON.stringify(ses)),
                    { merge: true }
                  );
                });
                await batch.commit();
              }
              await setDoc(markerRef, {
                done: true,
                examId: PKT_IX_EXAM_ID,
                importedCount: sessionsToWrite.length,
                preservedExistingCount: importedSessions.length - sessionsToWrite.length,
                syncedAt: new Date().toISOString(),
              });
              fetchedSessionSnapshotsRef.current.delete(`snapshot_exam:${PKT_IX_EXAM_ID}`);
              localStorage.setItem('educbt_import_pkt_ix_scores_v2_20261212', 'true');
            } catch (err) {
              flagQuotaWarningIfNeeded(err);
            }
          } else if (alreadyDoneInCloud) {
            localStorage.setItem('educbt_import_pkt_ix_scores_v2_20261212', 'true');
          }
        }
        if (needsBinViiScheduleSync) {
          const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine;
          const markerRef = doc(db, 'test', 'sync_bin_vii_schedule_20261214');
          let alreadyDoneInCloud = false;
          let markerReadBlockedByQuota = false;

          if (isOnlineNow) {
            try {
              const markerSnap = await getDoc(markerRef);
              if (markerSnap.exists()) {
                alreadyDoneInCloud = true;
              }
            } catch (err) {
              if (isQuotaError(err)) {
                markerReadBlockedByQuota = true;
              }
            }
          }

          const officialBinVii = buildPasDraftExams().find(d => d.id === BIN_VII_EXAM_ID);
          const binViiQuestions = buildPasQuestionsMap()[BIN_VII_EXAM_ID] || [];
          if (officialBinVii) {
            setExams(prev => {
              const idx = prev.findIndex(e => e.id === BIN_VII_EXAM_ID);
              if (idx === -1) return [officialBinVii, ...prev];
              const existing = prev[idx];
              const nextStatus = existing.status === 'ongoing' ? 'ongoing' : 'published';
              const next = [...prev];
              next[idx] = {
                ...existing,
                dayLabel: officialBinVii.dayLabel,
                examDate: officialBinVii.examDate,
                startTime: officialBinVii.startTime,
                endTime: officialBinVii.endTime,
                status: nextStatus,
                isTokenActive: true,
                token: 'SMPN1PANDAN',
                totalQuestions: binViiQuestions.length || existing.totalQuestions,
              };
              return next;
            });

            if (!alreadyDoneInCloud && !markerReadBlockedByQuota && isOnlineNow) {
              try {
                const examRef = doc(db, 'exams', BIN_VII_EXAM_ID);
                const remoteSnap = await getDoc(examRef);
                const remoteData = remoteSnap.exists() ? (remoteSnap.data() as Exam) : undefined;
                const nextStatus = remoteData?.status === 'ongoing' ? 'ongoing' : 'published';
                const payload: Exam = {
                  ...(remoteData || officialBinVii),
                  ...officialBinVii,
                  status: nextStatus,
                  isTokenActive: true,
                  token: 'SMPN1PANDAN',
                  totalQuestions: binViiQuestions.length || officialBinVii.totalQuestions,
                };
                const batch = writeBatch(db);
                batch.set(examRef, JSON.parse(JSON.stringify(payload)), { merge: true });
                if (binViiQuestions.length > 0) {
                  batch.set(
                    doc(db, 'examQuestions', BIN_VII_EXAM_ID),
                    {
                      examId: BIN_VII_EXAM_ID,
                      questions: binViiQuestions,
                      updatedAt: new Date().toISOString(),
                    },
                    { merge: true }
                  );
                }
                batch.set(markerRef, {
                  done: true,
                  examId: BIN_VII_EXAM_ID,
                  examDate: officialBinVii.examDate,
                  startTime: officialBinVii.startTime,
                  endTime: officialBinVii.endTime,
                  syncedAt: new Date().toISOString(),
                });
                await batch.commit();
                localStorage.setItem('educbt_sync_bin_vii_schedule_20261214', 'true');
              } catch (err) {
                flagQuotaWarningIfNeeded(err);
              }
            } else if (alreadyDoneInCloud) {
              localStorage.setItem('educbt_sync_bin_vii_schedule_20261214', 'true');
            }
          }
        }
      } catch {
        // Ignore transient offline startup note
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, currentUser.role]);

  // Exam Actions
  const addExam = (examData: Omit<Exam, 'id'>) => {
    const newId = `exam-${Date.now()}`;
    const newExam: Exam = {
      ...examData,
      isTokenActive: examData.status === 'ongoing' ? true : examData.isTokenActive,
      id: newId,
    };
    setExams(prev => [newExam, ...prev]);
    setQuestions(prev => ({ ...prev, [newId]: [] }));
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      syncExamToFirestore(newExam);
    }
    return newExam;
  };

  const updateExam = (examId: string, data: Partial<Exam>) => {
    const normalizedData: Partial<Exam> =
      data.status === 'ongoing' && data.isTokenActive === undefined
        ? { ...data, isTokenActive: true }
        : data;
    setExams(prev =>
      prev.map(e => {
        if (e.id === examId) {
          const updated = { ...e, ...normalizedData };
          if (typeof navigator !== 'undefined' && navigator.onLine) {
            syncExamToFirestore(updated);
          }
          return updated;
        }
        return e;
      })
    );
    if (activeExamTaking && activeExamTaking.exam.id === examId) {
      setActiveExamTaking(prev => (prev ? { ...prev, exam: { ...prev.exam, ...normalizedData } } : null));
    }
  };

  const deleteExam = (examId: string) => {
    setExams(prev => prev.filter(e => e.id !== examId));
    setQuestions(prev => {
      const copy = { ...prev };
      delete copy[examId];
      return copy;
    });
    setExamSessions(prev => prev.filter(s => s.examId !== examId));
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      deleteDoc(doc(db, 'exams', examId)).catch(e =>
        console.warn('[Firestore] Delete exam note:', e)
      );
      deleteDoc(doc(db, 'examQuestions', examId)).catch(e =>
        console.warn('[Firestore] Delete examQuestions note:', e)
      );
    }
  };

  const deleteExamsBulk = (examIds: string[]) => {
    if (!examIds || examIds.length === 0) return;
    const idSet = new Set(examIds);
    setExams(prev => prev.filter(e => !idSet.has(e.id)));
    setQuestions(prev => {
      const copy = { ...prev };
      examIds.forEach(id => delete copy[id]);
      return copy;
    });
    setExamSessions(prev => prev.filter(s => !idSet.has(s.examId)));
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      examIds.forEach(id => {
        deleteDoc(doc(db, 'exams', id)).catch(e =>
          console.warn('[Firestore] Bulk delete exam note:', e)
        );
        deleteDoc(doc(db, 'examQuestions', id)).catch(e =>
          console.warn('[Firestore] Bulk delete examQuestions note:', e)
        );
      });
    }
  };

  const generateNewToken = (examId: string) => {
    const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let newToken = '';
    for (let i = 0; i < 6; i++) {
      newToken += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    updateExam(examId, { token: newToken, isTokenActive: true });
    return newToken;
  };

  const toggleTokenActive = (examId: string) => {
    const exam = exams.find(e => e.id === examId);
    if (exam) {
      updateExam(examId, { isTokenActive: !exam.isTokenActive });
    }
  };

  const setAllExamTokens = async (rawToken: string): Promise<{ updatedCount: number }> => {
    const normalizedToken = rawToken.trim().toUpperCase();
    if (!normalizedToken) return { updatedCount: 0 };

    const currentList = examsRef.current;
    const toUpdate = currentList.filter(e => e.token !== normalizedToken);
    if (toUpdate.length === 0) return { updatedCount: 0 };

    const updatedList = currentList.map(e =>
      e.token === normalizedToken ? e : { ...e, token: normalizedToken }
    );
    examsRef.current = updatedList;
    setExams(updatedList);

    if (typeof navigator === 'undefined' || navigator.onLine) {
      try {
        for (let i = 0; i < toUpdate.length; i += 400) {
          const chunk = toUpdate.slice(i, i + 400);
          const batch = writeBatch(db);
          chunk.forEach(ex => {
            batch.set(
              doc(db, 'exams', ex.id),
              { token: normalizedToken },
              { merge: true }
            );
          });
          await batch.commit();
        }
      } catch (e) {
        console.warn('[Firestore] Batch update token note:', e);
      }
    }

    return { updatedCount: toUpdate.length };
  };

  // Question Actions (Ref-backed + debounced Firestore bundle sync)
  const addQuestion = (examId: string, qData: Omit<Question, 'id' | 'number'>) => {
    const existing = questionsRef.current[examId] || [];
    const newQ: Question = {
      ...qData,
      id: `q-${examId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      examId,
      number: existing.length + 1,
    };
    const updated = [...existing, newQ];
    questionsRef.current = { ...questionsRef.current, [examId]: updated };
    setQuestions(prev => ({ ...prev, [examId]: updated }));
    syncQuestionsToFirestoreDebounced(examId, updated);
    const targetExam = examsRef.current.find(e => e.id === examId);
    updateExam(examId, {
      totalQuestions: updated.length,
      ...(targetExam?.status === 'draft' ? { status: 'published' as const } : {}),
    });
  };

  const updateQuestion = (examId: string, questionId: string, data: Partial<Question>) => {
    const existing = questionsRef.current[examId] || [];
    const updated = existing.map(q => (q.id === questionId ? { ...q, ...data } : q));
    questionsRef.current = { ...questionsRef.current, [examId]: updated };
    setQuestions(prev => ({ ...prev, [examId]: updated }));
    syncQuestionsToFirestoreDebounced(examId, updated);
  };

  const deleteQuestion = (examId: string, questionId: string) => {
    const existing = questionsRef.current[examId] || [];
    const filtered = existing
      .filter(q => q.id !== questionId)
      .map((q, idx) => ({ ...q, number: idx + 1 }));
    questionsRef.current = { ...questionsRef.current, [examId]: filtered };
    setQuestions(prev => ({ ...prev, [examId]: filtered }));
    syncQuestionsToFirestoreDebounced(examId, filtered);
    updateExam(examId, { totalQuestions: filtered.length });
  };

  // Class Actions
  const addClass = (classData: Omit<ClassItem, 'id'>) => {
    const newClass: ClassItem = {
      ...classData,
      id: `cls-${Date.now()}`,
    };
    setClasses(prev => [...prev, newClass]);
  };

  const updateClass = (id: string, data: Partial<ClassItem>) => {
    setClasses(prev => prev.map(c => (c.id === id ? { ...c, ...data } : c)));
  };

  const deleteClass = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));
  };

  // Subject Actions
  const addSubject = (subData: Omit<SubjectItem, 'id'>) => {
    const newSub: SubjectItem = {
      ...subData,
      id: `sub-${Date.now()}`,
    };
    setSubjects(prev => [...prev, newSub]);
  };

  const updateSubject = (id: string, data: Partial<SubjectItem>) => {
    setSubjects(prev => prev.map(s => (s.id === id ? { ...s, ...data } : s)));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  // Exam Type Actions
  const toggleExamTypeActive = (id: string) => {
    setExamTypes(prev =>
      prev.map(et => (et.id === id ? { ...et, isActive: !et.isActive } : et))
    );
  };

  const updateExamType = (id: string, data: Partial<ExamTypeCategory>) => {
    setExamTypes(prev => prev.map(et => (et.id === id ? { ...et, ...data } : et)));
  };

  const addExamType = (data: Omit<ExamTypeCategory, 'id'>) => {
    const newType: ExamTypeCategory = {
      ...data,
      id: `type-${Date.now()}`,
    };
    setExamTypes(prev => [...prev, newType]);
  };

  // Student CBT Actions
  const startExamForStudent = (examId: string, tokenEntered: string) => {
    if (!isInsideExamApp()) {
      return {
        success: false,
        message: 'Jangan buka ujian dari dalam chat WhatsApp/Medsos. Silakan buka melalui Aplikasi Exambro atau Google Chrome.',
      };
    }

    const exam = exams.find(e => e.id === examId);
    if (!exam) return { success: false, message: 'Ujian tidak ditemukan.' };

    if (exam.status === 'completed') {
      return { success: false, message: 'Sesi ujian ini telah dihentikan / selesai oleh proktor.' };
    }

    if (exam.status === 'draft') {
      return { success: false, message: 'Ujian masih berstatus draft dan belum dipublikasikan.' };
    }

    const timingStatus = getExamTimingStatus(exam);
    if (timingStatus === 'before_date') {
      return {
        success: false,
        message: `Ujian belum waktunya. Jadwal dimulai pada ${formatExamDateId(exam.examDate)} (dibuka 10 menit lebih cepat pukul ${formatEarlyOpenTime(exam.startTime)} WIB).`,
      };
    }
    if (timingStatus === 'before_time' && exam.examDate) {
      return {
        success: false,
        message: `Ujian belum dimulai. Akses dibuka 10 menit lebih cepat pukul ${formatEarlyOpenTime(exam.startTime)} WIB (jadwal ${exam.startTime} WIB).`,
      };
    }
    if (timingStatus === 'after_time') {
      return {
        success: false,
        message: `Waktu jadwal ujian (${formatExamDateId(exam.examDate)} pukul ${exam.startTime} - ${exam.endTime} WIB) telah berakhir. Hubungi proktor jika membutuhkan sesi susulan.`,
      };
    }

    if (!exam.isTokenActive) {
      return { success: false, message: 'Sesi ujian belum diaktifkan oleh pengawas/proktor.' };
    }

    if (exam.token.trim().toUpperCase() !== tokenEntered.trim().toUpperCase()) {
      return { success: false, message: 'Token ujian tidak valid. Silakan tanyakan ke pengawas ruang.' };
    }

    // Find or create student session
    let session = examSessions.find(
      s => s.examId === examId && (s.studentId === currentUser.id || s.studentNisn === currentUser.nisn)
    );

    // Fail-safe check in local persistent stores scoped strictly to this exam & student
    if (!session || session.status !== 'submitted') {
      try {
        const legacyFallback =
          examId === 'exam-mat-01' && (currentUser.id === 'usr-siswa-1' || currentUser.username === 'ahmad.fauzi')
            ? localStorage.getItem('educbt_submitted_ses-1')
            : null;
        const raw =
          localStorage.getItem(`educbt_submitted_ses-${currentUser.id}-${examId}`) ||
          localStorage.getItem(`educbt_session_ses-${currentUser.id}-${examId}`) ||
          legacyFallback;
        if (raw) {
          const parsed = JSON.parse(raw);
          const matchesExamAndStudent =
            parsed &&
            parsed.examId === examId &&
            (parsed.studentId === currentUser.id ||
              (Boolean(currentUser.nisn) && parsed.studentNisn === currentUser.nisn));
          if (matchesExamAndStudent && (parsed.status === 'submitted' || parsed.finishedAt)) {
            session = parsed;
          }
        }
      } catch {}
    }

    if (session && session.status === 'blocked') {
      return {
        success: false,
        message: 'Akun Anda sedang terkunci oleh sistem karena terdeteksi pelanggaran. Hubungi pengawas ruang!',
      };
    }

    if (session && session.status === 'submitted') {
      return {
        success: false,
        message: 'Anda sudah mengumpulkan lembar jawaban ujian ini.',
      };
    }

    const isFirstStart = !session || session.status === 'not_started';
    const totalQ = questionsRef.current[examId]?.length || exam.totalQuestions || 10;
    const safeDurationSeconds = Math.max(60, (Number(exam.durationMinutes) || 30) * 60);

    if (!session) {
      session = {
        id: `ses-${currentUser.id}-${examId}`,
        examId,
        examDate: exam.examDate || getTodayIsoDate(),
        studentId: currentUser.id,
        studentName: currentUser.name,
        studentNisn: currentUser.nisn || '-',
        studentClass: currentUser.kelas || '-',
        studentRoom: currentUser.ruangUjian || 'Lab Komputer 01',
        startedAt: new Date().toLocaleTimeString('id-ID'),
        remainingSeconds: safeDurationSeconds,
        status: 'in_progress',
        answers: {},
        violationsCount: 0,
        currentQuestionNumber: 1,
        answeredCount: 0,
        totalQuestionsCount: totalQ,
        lastActive: 'Sedang Mengerjakan (Soal No. 1)',
      };
      setExamSessions(prev => [session!, ...prev]);
    } else {
      const validRemaining =
        typeof session.remainingSeconds === 'number' && session.remainingSeconds > 5
          ? session.remainingSeconds
          : safeDurationSeconds;
      session = {
        ...session,
        examDate: session.examDate || exam.examDate || getTodayIsoDate(),
        remainingSeconds: validRemaining,
        status: 'in_progress',
        currentQuestionNumber: session.currentQuestionNumber || 1,
        answeredCount: Object.values(session.answers || {}).filter(a => a.selectedOption !== '').length,
        totalQuestionsCount: totalQ,
        lastActive: 'Melanjutkan Pengerjaan',
      };
      setExamSessions(prev =>
        prev.map(s => (s.id === session!.id ? session! : s))
      );
    }

    if (typeof navigator === 'undefined' || navigator.onLine) {
      syncSessionToFirestore(session);
    }

    // OTOMATIS SISTEM: Deteksi Keterlambatan Waktu Masuk Ujian (kecuali uji coba mandiri fleksibel)
    const isFlexibleSelfTrial =
      exam.id.startsWith('trial-') && (exam.dayLabel || '').toLowerCase().includes('mandiri');
    if (isFirstStart && !isFlexibleSelfTrial) {
      const now = new Date();
      const isTodaySchedule = !exam.examDate || exam.examDate === getTodayIsoDate(now);
      const [startH, startM] = (exam.startTime || '07:30').split(':').map(Number);
      const currentMinsTotal = now.getHours() * 60 + now.getMinutes();
      const scheduledMinsTotal = startH * 60 + startM;
      const diff = currentMinsTotal - scheduledMinsTotal;

      if (isTodaySchedule && diff > 5) {
        const autoTardyNote: StudentDisciplineNote = {
          id: `auto-tardy-${Date.now()}`,
          studentId: currentUser.id,
          studentName: currentUser.name,
          studentNisn: currentUser.nisn || '-',
          studentClass: currentUser.kelas || '-',
          subject: exam.subject,
          type: 'terlambat',
          title: `Otomatis Sistem: Terlambat Masuk Ujian (${diff} Menit)`,
          description: `Jadwal resmi dimulai pukul ${exam.startTime} WIB. Sistem mendeteksi siswa baru mulai login/mengerjakan pada pukul ${now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB (terlambat ${diff} menit). Catatan otomatis terkirim dan disinkronkan ke Dasbor Siswa, Proktor Admin, dan Guru Pengampu (${exam.teacherName}).`,
          timestamp: now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
          severity: 'warning',
          source: 'system_auto',
          minutesLate: diff,
        };
        setDisciplineNotes(prev => [autoTardyNote, ...prev]);
      }
    }

    // Restore any offline cached answers if session was previously interrupted
    try {
      const localKey = `educbt_answers_${session.id}`;
      const raw = localStorage.getItem(localKey);
      if (raw) {
        const cached = JSON.parse(raw);
        session.answers = { ...session.answers, ...cached };
        session.answeredCount = Object.values(session.answers).filter(a => a.selectedOption !== '').length;
      }
    } catch {}

    // Ensure latest question bundle for this exam is fetched (uses cache if already loaded)
    loadExamQuestionsFromFirestore(examId, !(questionsRef.current[examId]?.length));

    // Update user login status
    updateUser(currentUser.id, { statusLogin: 'ujian' });

    setActiveExamTaking({
      exam,
      session,
      currentQuestionIndex: 0,
      fontScale: 'normal',
    });

    return { success: true, message: 'Berhasil memulai ujian. Selamat mengerjakan!' };
  };

  const saveStudentAnswer = (questionId: string, selectedOption: string, isDoubtful?: boolean) => {
    if (!activeExamTaking) return;

    const currentDoubt =
      isDoubtful !== undefined
        ? isDoubtful
        : activeExamTaking.session.answers[questionId]?.isDoubtful || false;

    const updatedAnswers = {
      ...activeExamTaking.session.answers,
      [questionId]: {
        questionId,
        selectedOption,
        isDoubtful: currentDoubt,
        savedAt: new Date().toLocaleTimeString('id-ID'),
      },
    };

    const answeredCount = Object.values(updatedAnswers).filter(a => a.selectedOption !== '').length;
    const totalQuestionsCount =
      questionsRef.current[activeExamTaking.exam.id]?.length || activeExamTaking.exam.totalQuestions || 10;
    const currentQuestionNumber = activeExamTaking.currentQuestionIndex + 1;

    const updatedSession: ExamSession = {
      ...activeExamTaking.session,
      answers: updatedAnswers,
      answeredCount,
      totalQuestionsCount,
      currentQuestionNumber,
      lastActive: `Menjawab Soal No. ${currentQuestionNumber} (${answeredCount}/${totalQuestionsCount})`,
    };

    setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );

    // Persist real-time 100% locally to IndexedDB & localStorage (instant, zero quota cost)
    offlineStorage.cacheAnswerRealtime(
      updatedSession.id,
      questionId,
      selectedOption,
      currentDoubt,
      updatedSession.remainingSeconds,
      activeExamTaking.currentQuestionIndex
    );

    // Keep latest session buffered locally; all answers will be synced to Firestore upon final submit
    scheduleAnswerSyncToFirestore(updatedSession);
  };

  const toggleAnswerDoubt = (questionId: string) => {
    if (!activeExamTaking) return;
    const existing = activeExamTaking.session.answers[questionId];
    if (!existing) {
      // Create empty placeholder with doubtful
      saveStudentAnswer(questionId, '', true);
      return;
    }
    const updated = {
      ...existing,
      isDoubtful: !existing.isDoubtful,
    };
    const updatedAnswers = {
      ...activeExamTaking.session.answers,
      [questionId]: updated,
    };
    const answeredCount = Object.values(updatedAnswers).filter(a => a.selectedOption !== '').length;
    const totalQuestionsCount =
      questionsRef.current[activeExamTaking.exam.id]?.length || activeExamTaking.exam.totalQuestions || 10;
    const currentQuestionNumber = activeExamTaking.currentQuestionIndex + 1;
    const updatedSession: ExamSession = {
      ...activeExamTaking.session,
      answers: updatedAnswers,
      answeredCount,
      totalQuestionsCount,
      currentQuestionNumber,
    };
    setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );

    // Persist doubt toggle to IndexedDB & localStorage
    offlineStorage.cacheAnswerRealtime(
      updatedSession.id,
      questionId,
      existing.selectedOption,
      updated.isDoubtful,
      updatedSession.remainingSeconds,
      activeExamTaking.currentQuestionIndex
    );

    scheduleAnswerSyncToFirestore(updatedSession);
  };

  const setExamQuestionIndex = (index: number) => {
    if (!activeExamTaking) return;
    const qNumber = index + 1;
    const answeredCount = Object.values(activeExamTaking.session.answers || {}).filter(a => a.selectedOption !== '').length;
    const totalQuestionsCount =
      questionsRef.current[activeExamTaking.exam.id]?.length || activeExamTaking.exam.totalQuestions || 10;
    const updatedSession: ExamSession = {
      ...activeExamTaking.session,
      currentQuestionNumber: qNumber,
      answeredCount,
      totalQuestionsCount,
      lastActive: `Membuka Soal No. ${qNumber} (${answeredCount}/${totalQuestionsCount})`,
    };
    setActiveExamTaking(prev => (prev ? { ...prev, currentQuestionIndex: index, session: updatedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );
    dirtySessionRef.current = updatedSession;
  };

  const setFontScale = (scale: 'normal' | 'large' | 'xlarge') => {
    if (!activeExamTaking) return;
    setActiveExamTaking(prev => (prev ? { ...prev, fontScale: scale } : null));
  };

  const recordExamViolation = () => {
    if (!activeExamTaking) return;
    const newViolations = (activeExamTaking.session.violationsCount || 0) + 1;
    const isNowBlocked = newViolations >= activeExamTaking.exam.maxViolationsAllowed;

    const updatedSession: ExamSession = {
      ...activeExamTaking.session,
      violationsCount: newViolations,
      status: isNowBlocked ? 'blocked' : 'in_progress',
      lastActive: isNowBlocked
        ? `Terkunci (Pelanggaran ${newViolations}x)`
        : `Peringatan Keluar Tab (${newViolations}x)`,
    };

    // OTOMATIS SISTEM: Deteksi Pelanggaran / Kecurangan Jendela Ujian
    const now = new Date();
    const autoViolationNote: StudentDisciplineNote = {
      id: `auto-viol-${Date.now()}`,
      studentId: activeExamTaking.session.studentId,
      studentName: activeExamTaking.session.studentName,
      studentNisn: activeExamTaking.session.studentNisn,
      studentClass: activeExamTaking.session.studentClass,
      subject: activeExamTaking.exam.subject,
      type: 'kecurangan',
      title: `Otomatis Sistem: Terdeteksi Berpindah Tab/Jendela (${newViolations}x)`,
      description: `Sensor pengawas CBT mendeteksi layar ujian kehilangan fokus (blur/tab-switch) pada pukul ${now.toLocaleTimeString('id-ID')}. Kejadian otomatis tercatat dan disinkronkan ke Siswa, Admin Proktor, dan Guru Pengampu (${activeExamTaking.exam.teacherName}).${isNowBlocked ? ' Akun ujian dikunci otomatis oleh sistem.' : ''}`,
      timestamp: now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      severity: isNowBlocked ? 'danger' : 'warning',
      source: 'system_auto',
    };
    setDisciplineNotes(prev => [autoViolationNote, ...prev]);

    setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );

    if (isNowBlocked) {
      updateUser(currentUser.id, { statusLogin: 'terkunci' });
      if (typeof navigator !== 'undefined' && navigator.onLine) {
        syncSessionToFirestore(updatedSession);
      }
    }
  };

  const recordAudioViolation = (decibelLevel: number, incidentType: 'bisikan' | 'suara_keras' = 'bisikan') => {
    if (!activeExamTaking) return;
    const newAudioViolations = (activeExamTaking.session.audioViolationsCount || 0) + 1;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID');

    // Log warning to audio history & discipline notes without auto-blocking student exam on classroom noise
    const updatedSession: ExamSession = {
      ...activeExamTaking.session,
      audioViolationsCount: newAudioViolations,
      lastAudioIncidentAt: `${timeStr} (${decibelLevel} dB)`,
      currentAudioLevel: decibelLevel,
      lastActive: `Peringatan Suara/Bisik (${newAudioViolations}x)`,
    };

    const autoAudioNote: StudentDisciplineNote = {
      id: `auto-audio-${Date.now()}`,
      studentId: activeExamTaking.session.studentId,
      studentName: activeExamTaking.session.studentName,
      studentNisn: activeExamTaking.session.studentNisn,
      studentClass: activeExamTaking.session.studentClass,
      subject: activeExamTaking.exam.subject,
      type: 'kecurangan',
      title: `Otomatis Sensor Audio: Terdeteksi ${incidentType === 'bisikan' ? 'Suara Bisikan' : 'Kegaduhan/Percakapan'} (${decibelLevel} dB)`,
      description: `Sensor mikrofon CBT mendeteksi aktivitas frekuensi vokal manusia atau bisikan (${decibelLevel} dB) pada pukul ${timeStr}. Kejadian otomatis dicatat oleh sistem pengawas CBT dan diteruskan ke proktor ruangan.`,
      timestamp: now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      severity: 'warning',
      source: 'system_auto',
    };

    setDisciplineNotes(prev => [autoAudioNote, ...prev]);
    setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );
  };

  const reportCurrentAudioLevel = (decibelLevel: number) => {
    const latest = activeExamTakingRef.current;
    if (!latest) return;
    const targetSessionId = latest.session.id;

    setActiveExamTaking(prev =>
      prev
        ? {
            ...prev,
            session: {
              ...prev.session,
              currentAudioLevel: decibelLevel,
            },
          }
        : null
    );
    setExamSessions(all =>
      all.map(s => (s.id === targetSessionId ? { ...s, currentAudioLevel: decibelLevel } : s))
    );
  };

  const syncAudioBatchToServer = (logs: AudioMinuteLog[], currentDb: number, forceSync = true) => {
    const latest = activeExamTakingRef.current;
    if (!latest || latest.session.status !== 'in_progress') return;

    const existingHistory = latest.session.audioHistory || [];
    const mergedMap = new Map<number, AudioMinuteLog>();
    existingHistory.forEach(item => mergedMap.set(item.minuteIndex, item));
    logs.forEach(item => mergedMap.set(item.minuteIndex, item));
    const mergedHistory = Array.from(mergedMap.values())
      .sort((a, b) => a.minuteIndex - b.minuteIndex)
      .slice(-180);

    const avgAudioLevel =
      mergedHistory.length > 0
        ? Math.round(mergedHistory.reduce((acc, item) => acc + item.avgDb, 0) / mergedHistory.length)
        : currentDb;
    const maxAudioLevel =
      mergedHistory.length > 0
        ? Math.max(currentDb, ...mergedHistory.map(item => item.maxDb))
        : Math.max(currentDb, latest.session.maxAudioLevel || 0);

    const syncTimeLabel = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const updatedSession: ExamSession = {
      ...latest.session,
      currentAudioLevel: currentDb,
      avgAudioLevel,
      maxAudioLevel,
      audioHistory: mergedHistory,
      lastAudioSyncAt: syncTimeLabel,
    };

    activeExamTakingRef.current = { ...latest, session: updatedSession };
    setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
    setExamSessions(all => all.map(s => (s.id === updatedSession.id ? updatedSession : s)));

    if (forceSync && (typeof navigator === 'undefined' || navigator.onLine)) {
      syncSessionToFirestore(updatedSession);
    }
  };

  // Periodic 4-Minute Local Progress Checkpoint (stored in memory/localStorage and pushed in bulk on submit)
  useEffect(() => {
    const status = activeExamTaking?.session?.status;
    if (status !== 'in_progress') return;

    const recordLocalProgressCheckpoint = () => {
      const latest = activeExamTakingRef.current;
      if (!latest || latest.session.status !== 'in_progress') return;

      const totalQuestions =
        questionsRef.current[latest.exam.id]?.length || latest.exam.totalQuestions || 10;
      const answeredCount = Object.values(latest.session.answers || {}).filter(a => a.selectedOption !== '').length;
      const currentQuestionNumber = latest.currentQuestionIndex + 1;
      const percent = totalQuestions > 0 ? Math.min(100, Math.round((answeredCount / totalQuestions) * 100)) : 0;
      const timeLabel = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

      const checkpoint: ProgressCheckpointLog = {
        timeLabel,
        answeredCount,
        currentQuestionNumber,
        totalQuestions,
        percent,
      };

      const nextHistory = [...(latest.session.progressHistory || []), checkpoint].slice(-60);
      const updatedSession: ExamSession = {
        ...latest.session,
        answeredCount,
        currentQuestionNumber,
        totalQuestionsCount: totalQuestions,
        progressHistory: nextHistory,
        lastProgressSyncAt: timeLabel,
        lastActive: `Progres Soal No. ${currentQuestionNumber} (${answeredCount}/${totalQuestions})`,
      };

      activeExamTakingRef.current = { ...latest, session: updatedSession };
      setActiveExamTaking(prev => (prev ? { ...prev, session: updatedSession } : null));
      setExamSessions(all => all.map(s => (s.id === updatedSession.id ? updatedSession : s)));
    };

    const intervalId = setInterval(recordLocalProgressCheckpoint, 240000); // Record locally every 4 minutes
    return () => clearInterval(intervalId);
  }, [activeExamTaking?.session?.status]);

  const updateAudioProctoringSettings = (enabled: boolean, sensitivity: 'low' | 'medium' | 'high' = 'medium') => {
    updateSchoolProfile({
      audioProctoringEnabled: enabled,
      audioSensitivity: sensitivity,
    });
  };

  const submitCurrentExam = (forcedReason?: string) => {
    const latestTaking = activeExamTakingRef.current;
    if (!latestTaking || latestTaking.session.status === 'submitted') return;

    const latestUser = currentUserRef.current;
    const examQList = questionsRef.current[latestTaking.exam.id] || [];
    const { correctCount, wrongCount, finalScore } = calculateExamScore(examQList, latestTaking.session.answers);

    const completedTimestamp = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    const timeOnlyLabel = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const onlineNow = typeof navigator !== 'undefined' ? navigator.onLine : true;
    const totalQuestions = examQList.length || latestTaking.exam.totalQuestions || 10;
    const answeredCount = Object.values(latestTaking.session.answers || {}).filter(a => a.selectedOption !== '').length;
    const currentQuestionNumber = latestTaking.currentQuestionIndex + 1;
    const finalCheckpoint: ProgressCheckpointLog = {
      timeLabel: timeOnlyLabel,
      answeredCount,
      currentQuestionNumber,
      totalQuestions,
      percent: totalQuestions > 0 ? Math.min(100, Math.round((answeredCount / totalQuestions) * 100)) : 100,
    };

    const completedSession: ExamSession = {
      ...latestTaking.session,
      status: 'submitted',
      finishedAt: completedTimestamp,
      score: finalScore,
      correctCount,
      wrongCount,
      answeredCount,
      currentQuestionNumber,
      totalQuestionsCount: totalQuestions,
      lastProgressSyncAt: timeOnlyLabel,
      progressHistory: [...(latestTaking.session.progressHistory || []), finalCheckpoint].slice(-60),
      lastActive: forcedReason
        ? `Selesai Otomatis (${forcedReason})`
        : onlineNow
        ? 'Selesai Mengumpulkan'
        : 'Selesai (Tersimpan Offline)',
      isOfflineSynced: onlineNow,
      offlineSubmittedAt: completedTimestamp,
    };

    // Save dedicated persistent backup to IndexedDB & localStorage to prevent any stale overwrite
    offlineStorage.saveSubmittedSession(completedSession);
    try {
      localStorage.setItem(`educbt_submitted_${completedSession.id}`, JSON.stringify(completedSession));
      localStorage.setItem(`educbt_session_${completedSession.id}`, JSON.stringify(completedSession));
      if (completedSession.examId === 'exam-mat-01' && (latestUser.id === 'usr-siswa-1' || latestUser.username === 'ahmad.fauzi')) {
        localStorage.setItem('educbt_submitted_ses-1', JSON.stringify(completedSession));
      }
      const submittedIds: string[] = JSON.parse(localStorage.getItem('educbt_submitted_ids') || '[]');
      if (!submittedIds.includes(completedSession.id)) {
        submittedIds.push(completedSession.id);
        localStorage.setItem('educbt_submitted_ids', JSON.stringify(submittedIds));
      }
    } catch (e) {
      console.warn('Storage save error:', e);
    }

    notifyKioskExamActive(false);

    setActiveExamTaking(prev => (prev ? { ...prev, session: completedSession } : null));
    setExamSessions(all =>
      all.map(s => (s.id === completedSession.id ? completedSession : s))
    );
    
    // Also update studentGrades so history stays in sync
    setStudentGrades(prev => {
      const currentList = prev[latestUser.id] || [];
      const existingIdx = currentList.findIndex(
        g => g.code.toUpperCase() === latestTaking.exam.id.toUpperCase()
      );
      const newGradeEntry: StudentSubjectGrade = {
        subject: latestTaking.exam.subject,
        code: latestTaking.exam.id.toUpperCase(),
        examTitle: latestTaking.exam.title,
        score: finalScore,
        kkm: latestTaking.exam.kkm || 75,
        status: finalScore >= (latestTaking.exam.kkm || 75) ? 'Tuntas' : 'Remedial',
        completedDate: completedTimestamp,
        violationsCount: completedSession.violationsCount || 0,
      };

      if (existingIdx >= 0) {
        const nextList = [...currentList];
        nextList[existingIdx] = newGradeEntry;
        return { ...prev, [latestUser.id]: nextList };
      } else {
        return { ...prev, [latestUser.id]: [newGradeEntry, ...currentList] };
      }
    });

    updateUser(latestUser.id, { statusLogin: 'online' });

    // Cancel any scheduled answer checkpoint and sync final submitted result immediately
    clearScheduledAnswerSync();

    if (onlineNow) {
      syncSessionToFirestore(completedSession).then(ok => {
        if (!ok) {
          const fallbackSession: ExamSession = { ...completedSession, isOfflineSynced: false };
          offlineStorage.saveSubmittedSession(fallbackSession);
          try {
            localStorage.setItem(`educbt_submitted_${fallbackSession.id}`, JSON.stringify(fallbackSession));
            localStorage.setItem(`educbt_session_${fallbackSession.id}`, JSON.stringify(fallbackSession));
          } catch {}
          setActiveExamTaking(prev =>
            prev && prev.session.id === fallbackSession.id ? { ...prev, session: fallbackSession } : prev
          );
          setExamSessions(all =>
            all.map(s => (s.id === fallbackSession.id ? fallbackSession : s))
          );
          enqueueOfflineSync({
            id: `submit-${fallbackSession.id}-${Date.now()}`,
            type: 'submit',
            sessionId: fallbackSession.id,
            sessionData: fallbackSession,
            timestamp: Date.now(),
          });
        }
      });
    } else {
      enqueueOfflineSync({
        id: `submit-${completedSession.id}-${Date.now()}`,
        type: 'submit',
        sessionId: completedSession.id,
        sessionData: completedSession,
        timestamp: Date.now(),
      });
    }
  };
  submitExamRef.current = submitCurrentExam;

  const finishExamDueToViolation = (reason: string) => {
    const latestTaking = activeExamTakingRef.current;
    if (!latestTaking || latestTaking.session.status !== 'in_progress') return;

    const now = new Date();
    const autoFinishNote: StudentDisciplineNote = {
      id: `auto-exit-${Date.now()}`,
      studentId: latestTaking.session.studentId,
      studentName: latestTaking.session.studentName,
      studentNisn: latestTaking.session.studentNisn,
      studentClass: latestTaking.session.studentClass,
      subject: latestTaking.exam.subject,
      type: 'kecurangan',
      title: `Ujian Langsung Diselesaikan: ${reason}`,
      description: `Sistem pengawas CBT mendeteksi peserta (${latestTaking.session.studentName}) ${reason.toLowerCase()} pada pukul ${now.toLocaleTimeString('id-ID')}. Sesi ujian otomatis dihentikan & dikumpulkan sesuai tata tertib ujian.`,
      timestamp: now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
      severity: 'danger',
      source: 'system_auto',
    };
    setDisciplineNotes(prev => [autoFinishNote, ...prev]);

    submitCurrentExam(reason);
  };
  finishExamViolationRef.current = finishExamDueToViolation;

  const viewStudentExamResult = (examId: string) => {
    const exam = exams.find(e => e.id === examId);
    if (!exam) return;
    let session = examSessions.find(
      s => s.examId === examId && (s.studentId === currentUser.id || (Boolean(currentUser.nisn) && s.studentNisn === currentUser.nisn))
    );
    // Fail-safe check in local persistent stores scoped strictly to this exam & student
    if (!session || session.status !== 'submitted') {
      try {
        const legacyFallback =
          examId === 'exam-mat-01' && (currentUser.id === 'usr-siswa-1' || currentUser.username === 'ahmad.fauzi')
            ? localStorage.getItem('educbt_submitted_ses-1')
            : null;
        const raw =
          localStorage.getItem(`educbt_submitted_ses-${currentUser.id}-${examId}`) ||
          localStorage.getItem(`educbt_session_ses-${currentUser.id}-${examId}`) ||
          legacyFallback;
        if (raw) {
          const parsed = JSON.parse(raw);
          const matchesExamAndStudent =
            parsed &&
            parsed.examId === examId &&
            (parsed.studentId === currentUser.id ||
              (Boolean(currentUser.nisn) && parsed.studentNisn === currentUser.nisn));
          if (matchesExamAndStudent && (parsed.status === 'submitted' || parsed.finishedAt)) {
            session = parsed;
          }
        }
      } catch {}
    }
    if (!session) return;
    if (!(questionsRef.current[examId]?.length)) {
      loadExamQuestionsFromFirestore(examId, true);
    }
    setActiveExamTaking({
      exam,
      session,
      currentQuestionIndex: 0,
      fontScale: 'normal',
    });
  };

  const exitExamView = () => {
    setActiveExamTaking(null);
  };

  const clearTrialData = async (): Promise<{ success: boolean; message: string }> => {
    try {
      // 1. Reset student login statuses to offline while preserving ALL 834 students + unique passwords + teachers + admin
      setUsers(prev =>
        prev.map(u => (u.role === 'siswa' ? { ...u, statusLogin: 'offline' } : u))
      );

      // 2. Empty all trial exams, questions, sessions, discipline notes, grades, broadcasts
      setExams([]);
      setQuestions({});
      setExamSessions([]);
      setDisciplineNotes([]);
      setStudentGrades({});
      setBroadcastMessages([]);
      setIsSimulated800(false);
      setActiveExamTaking(null);
      setPendingOfflineSyncCount(0);

      // 3. Clear offline IndexedDB + localStorage caches
      await offlineStorage.clearAllExamCaches();
      localStorage.setItem('educbt_exams', JSON.stringify([]));
      localStorage.setItem('educbt_questions', JSON.stringify({}));
      localStorage.setItem('educbt_sessions', JSON.stringify([]));
      localStorage.setItem('educbt_discipline', JSON.stringify([]));
      localStorage.setItem('educbt_grades', JSON.stringify({}));
      localStorage.setItem('educbt_broadcasts', JSON.stringify([]));
      localStorage.setItem('educbt_sim_800', 'false');
      localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);

      // 4. Delete any existing trial documents from Firestore collections ('exams', 'examSessions', 'broadcasts')
      let firestoreDeletedCount = 0;
      if (typeof navigator === 'undefined' || navigator.onLine) {
        try {
          const collectionsToClear = ['exams', 'examQuestions', 'examSessions', 'broadcasts'];
          for (const colName of collectionsToClear) {
            const snap = await getDocs(collection(db, colName));
            if (!snap.empty) {
              await Promise.all(snap.docs.map(d => deleteDoc(d.ref)));
              firestoreDeletedCount += snap.size;
            }
          }
        } catch (fsErr) {
          console.warn('[Firestore] Clear trial data cloud note:', fsErr);
        }
      }

      return {
        success: true,
        message:
          firestoreDeletedCount > 0
            ? `Data uji coba berhasil dikosongkan (${firestoreDeletedCount} dokumen cloud & seluruh cache lokal dibersihkan). Data induk 834 siswa, guru, kelas, dan mapel tetap aman tersimpan.`
            : 'Seluruh data uji coba berhasil dikosongkan! Data induk 834 siswa, password unik, akun guru, kelas, dan mapel tetap aman tersimpan.',
      };
    } catch (e) {
      console.error('Clear trial data error:', e);
      return {
        success: false,
        message: 'Terjadi kendala saat mengosongkan sebagian data uji coba. Silakan coba lagi.',
      };
    }
  };

  const clearLocalAttemptCaches = async () => {
    setUsers(prev =>
      prev.map(u => (u.role === 'siswa' ? { ...u, statusLogin: 'offline' } : u))
    );
    setExamSessions([]);
    setDisciplineNotes([]);
    setStudentGrades({});
    setBroadcastMessages([]);
    setIsSimulated800(false);
    setActiveExamTaking(null);
    setPendingOfflineSyncCount(0);

    await offlineStorage.clearAllExamCaches();
    const attemptKeys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (
        k &&
        (k.startsWith('educbt_answers_') ||
          k.startsWith('educbt_progress_') ||
          k.startsWith('educbt_session_') ||
          k.startsWith('educbt_submitted_'))
      ) {
        attemptKeys.push(k);
      }
    }
    attemptKeys.forEach(k => localStorage.removeItem(k));
    localStorage.setItem('educbt_sessions', JSON.stringify([]));
    localStorage.removeItem('educbt_submitted_ids');
    localStorage.removeItem('educbt_known_session_ids');
    localStorage.removeItem('educbt_offline_sync_queue');
    localStorage.setItem('educbt_discipline', JSON.stringify([]));
    localStorage.setItem('educbt_grades', JSON.stringify({}));
    localStorage.setItem('educbt_broadcasts', JSON.stringify([]));
    localStorage.setItem('educbt_sim_800', 'false');
    localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);
  };

  const runOneTimeSimulasiLogReset = async () => {
    const markerRef = doc(db, 'test', 'simulasi_reset_20261202');
    if (typeof navigator === 'undefined' || navigator.onLine) {
      try {
        const markerSnap = await getDoc(markerRef);
        if (markerSnap.exists()) {
          localStorage.setItem('educbt_simulasi_log_reset_20261202', 'true');
          return;
        }
      } catch {
        // Proceed with caution if marker check failed due to transient issue
      }
    }

    await clearLocalAttemptCaches();

    if (typeof navigator === 'undefined' || navigator.onLine) {
      try {
        for (const colName of ['examSessions', 'broadcasts']) {
          const snap = await getDocs(collection(db, colName));
          if (!snap.empty) {
            await Promise.all(snap.docs.map(d => deleteDoc(d.ref)));
          }
        }
        await setDoc(markerRef, {
          done: true,
          resetAt: new Date().toISOString(),
          targetDate: '2026-12-02',
        });
        localStorage.setItem('educbt_simulasi_log_reset_20261202', 'true');
      } catch (fsErr) {
        console.warn('[Firestore] Auto reset simulasi logs note:', fsErr);
      }
    }
  };

  const resetStudentAttemptsAndPastSchedules = async (): Promise<{ success: boolean; message: string }> => {
    try {
      const todayIso = getTodayIsoDate();

      // 1-2. Clear student sessions, grades, discipline notes, broadcasts & local attempt caches
      await clearLocalAttemptCaches();

      // 3. Remove ONLY past exam schedules (examDate < todayIso) while keeping today's & upcoming schedules intact
      const removedExamIds = new Set<string>();
      setExams(prev => {
        const kept: Exam[] = [];
        prev.forEach(e => {
          if (e.examDate && /^\d{4}-\d{2}-\d{2}$/.test(e.examDate) && e.examDate < todayIso) {
            removedExamIds.add(e.id);
          } else {
            kept.push(e);
          }
        });
        localStorage.setItem('educbt_exams', JSON.stringify(kept));
        return kept;
      });
      if (removedExamIds.size > 0) {
        setQuestions(prev => {
          const next = { ...prev };
          removedExamIds.forEach(id => delete next[id]);
          localStorage.setItem('educbt_questions', JSON.stringify(next));
          return next;
        });
      }

      // 4. Delete all student examSessions/broadcasts and any past exams (< todayIso) in Cloud Firestore
      let deletedSessionsCount = 0;
      let deletedPastExamsCount = 0;
      if (typeof navigator === 'undefined' || navigator.onLine) {
        try {
          for (const colName of ['examSessions', 'broadcasts']) {
            const snap = await getDocs(collection(db, colName));
            if (!snap.empty) {
              await Promise.all(snap.docs.map(d => deleteDoc(d.ref)));
              if (colName === 'examSessions') deletedSessionsCount += snap.size;
            }
          }
          const examsSnap = await getDocs(collection(db, 'exams'));
          const pastExamRefs = examsSnap.docs.filter(d => {
            const data = d.data() as Exam;
            return Boolean(data.examDate && /^\d{4}-\d{2}-\d{2}$/.test(data.examDate) && data.examDate < todayIso);
          });
          if (pastExamRefs.length > 0) {
            await Promise.all(
              pastExamRefs.flatMap(d => [
                deleteDoc(d.ref),
                deleteDoc(doc(db, 'examQuestions', d.id)).catch(() => {}),
              ])
            );
            deletedPastExamsCount = pastExamRefs.length;
          }
        } catch (fsErr) {
          console.warn('[Firestore] Reset attempts/past schedules note:', fsErr);
        }
      }

      return {
        success: true,
        message: `Berhasil! ${deletedSessionsCount} sesi pengerjaan siswa direset dan ${Math.max(deletedPastExamsCount, removedExamIds.size)} jadwal kemarin dihapus. Jadwal hari ini (${todayIso}) & berikutnya tetap utuh.`,
      };
    } catch (e) {
      console.error('Reset attempts & past schedules error:', e);
      return {
        success: false,
        message: 'Terjadi kendala saat mereset pengerjaan siswa. Silakan coba lagi.',
      };
    }
  };

  const resetAllData = () => {
    localStorage.removeItem('educbt_classes');
    localStorage.removeItem('educbt_subjects');
    localStorage.removeItem('educbt_users');
    localStorage.removeItem('educbt_exams');
    localStorage.removeItem('educbt_questions');
    localStorage.removeItem('educbt_sessions');
    localStorage.removeItem('educbt_discipline');
    localStorage.removeItem('educbt_grades');
    localStorage.removeItem('educbt_exam_types');
    localStorage.removeItem('educbt_broadcasts');
    localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);
    localStorage.setItem('educbt_sim_800', 'false');
    localStorage.setItem('educbt_auth', 'true');
    localStorage.setItem('educbt_curr_user', JSON.stringify(INITIAL_USERS[0]));
    offlineStorage.clearAllExamCaches().catch(() => {});

    setClasses(INITIAL_CLASSES);
    setSubjects(INITIAL_SUBJECTS);
    setUsers(CLEAN_OFFICIAL_USERS);
    setExams([]);
    setQuestions({});
    setExamSessions([]);
    setDisciplineNotes([]);
    setStudentGrades({});
    setBroadcastMessages([]);
    setIsSimulated800(false);
    setExamTypes(INITIAL_EXAM_TYPES);
    setSchoolProfile(INITIAL_SCHOOL_PROFILE);
    setCurrentUserState(INITIAL_USERS[0]);
    setIsAuthenticated(true);
  };

  const syncOfficialSkMasterData = useCallback(() => {
    setUsers(prev => {
      const merged = mergeOfficialSkUsers(prev);
      try {
        localStorage.setItem('educbt_users', JSON.stringify(merged));
      } catch {}
      return merged;
    });
    setClasses(INITIAL_CLASSES);
    setSubjects(INITIAL_SUBJECTS);
    setSchoolProfile(INITIAL_SCHOOL_PROFILE);
    setExamTypes(INITIAL_EXAM_TYPES);
    try {
      localStorage.setItem('educbt_classes', JSON.stringify(INITIAL_CLASSES));
      localStorage.setItem('educbt_subjects', JSON.stringify(INITIAL_SUBJECTS));
      localStorage.setItem('educbt_school', JSON.stringify(INITIAL_SCHOOL_PROFILE));
      localStorage.setItem('educbt_exam_types', JSON.stringify(INITIAL_EXAM_TYPES));
      localStorage.setItem('educbt_version', CBT_STORAGE_VERSION);
    } catch {}
    return {
      teachersCount: INITIAL_USERS.filter(u => u.role === 'guru').length,
      classesCount: INITIAL_CLASSES.length,
      subjectsCount: INITIAL_SUBJECTS.length,
    };
  }, []);

  return (
    <CBTContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        currentRole: currentUser.role,
        setCurrentUser,
        switchRole,
        login,
        logout,
        users,
        exams,
        questions,
        examSessions,
        schoolProfile,
        updateSchoolProfile,
        addUser,
        updateUser,
        deleteUser,
        resetStudentSession,
        unlockStudent,
        updateStudentAttendance,
        updateStudentScore,
        extendStudentTime,
        forceSubmitStudentSession,
        broadcastMessages,
        sendProctorBroadcast,
        clearBroadcasts,
        addExam,
        updateExam,
        deleteExam,
        deleteExamsBulk,
        generateNewToken,
        toggleTokenActive,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        activeExamTaking,
        startExamForStudent,
        saveStudentAnswer,
        toggleAnswerDoubt,
        setExamQuestionIndex,
        setFontScale,
        announcements,
        disciplineNotes,
        studentGrades,
        changePassword,
        resetUserPasswordDirect,
        resetStudentPasswordByNisn,
        resetAdminPassword,
        batchResetAllStudentsPassword,
        recordExamViolation,
        finishExamDueToViolation,
        recordAudioViolation,
        reportCurrentAudioLevel,
        syncAudioBatchToServer,
        updateAudioProctoringSettings,
        submitCurrentExam,
        exitExamView,
        viewStudentExamResult,
        isOnline,
        pendingOfflineSyncCount,
        syncPendingOfflineData,
        classes,
        addClass,
        updateClass,
        deleteClass,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        examTypes,
        toggleExamTypeActive,
        updateExamType,
        addExamType,
        isSimulated800,
        run800StudentsSimulation,
        resetSimulationToStandard,
        resetAllData,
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
        staffProctorScope,
        setStaffProctorScope,
        isSessionStreamLive,
        refreshTodaySessionsFromFirestore,
        refreshExamsFromFirestore,
        cloudSyncWarning,
        clearCloudSyncWarning,
        syncOfficialSkMasterData,
        theme,
        setTheme,
      }}
    >
      {children}
    </CBTContext.Provider>
  );
};

export const useCBT = () => {
  const context = useContext(CBTContext);
  if (!context) {
    throw new Error('useCBT must be used within a CBTProvider');
  }
  return context;
};
