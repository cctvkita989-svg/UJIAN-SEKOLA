import React, { useState, useEffect, useMemo } from 'react';
import { X, Edit2, Save, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { Exam, ExamSession, User } from '../../types/cbt';

interface EditScoreModalProps {
  isOpen: boolean;
  exams: Exam[];
  students: User[];
  examSessions: ExamSession[];
  initialExamId?: string;
  initialStudentId?: string;
  lockExamSelection?: boolean;
  onClose: () => void;
  onSave: (params: {
    sessionId?: string;
    examId: string;
    studentId: string;
    newScore: number;
    notes?: string;
  }) => Promise<{ success: boolean; message: string }>;
}

export const EditScoreModal: React.FC<EditScoreModalProps> = ({
  isOpen,
  exams,
  students,
  examSessions,
  initialExamId,
  initialStudentId,
  lockExamSelection = false,
  onClose,
  onSave,
}) => {
  const [selectedExamId, setSelectedExamId] = useState<string>(initialExamId || exams[0]?.id || '');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(initialStudentId || '');
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [scoreInput, setScoreInput] = useState<string>('');
  const [notesInput, setNotesInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const defaultExam = initialExamId || exams[0]?.id || '';
    setSelectedExamId(defaultExam);
    setSelectedStudentId(initialStudentId || '');
    setStudentSearch('');
    setNotesInput('');
    setErrorMsg(null);
  }, [isOpen, initialExamId, initialStudentId, exams]);

  const currentExam = useMemo(
    () => exams.find(e => e.id === selectedExamId) || exams[0],
    [exams, selectedExamId]
  );

  const eligibleStudents = useMemo(() => {
    if (!currentExam) return students;
    return students.filter(st => {
      const classOk =
        !Array.isArray(currentExam.targetClasses) ||
        currentExam.targetClasses.length === 0 ||
        currentExam.targetClasses.includes(st.kelas || '');
      const agamaOk =
        !currentExam.requiredAgama ||
        (st.agama || '').toLowerCase() === currentExam.requiredAgama.toLowerCase();
      return classOk && agamaOk;
    });
  }, [students, currentExam]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return eligibleStudents;
    return eligibleStudents.filter(
      st =>
        st.name.toLowerCase().includes(q) ||
        (st.nisn || '').toLowerCase().includes(q) ||
        (st.kelas || '').toLowerCase().includes(q)
    );
  }, [eligibleStudents, studentSearch]);

  useEffect(() => {
    if (!isOpen) return;
    if (initialStudentId && eligibleStudents.some(s => s.id === initialStudentId)) {
      setSelectedStudentId(initialStudentId);
      return;
    }
    if (!selectedStudentId || !eligibleStudents.some(s => s.id === selectedStudentId)) {
      const firstSubmitted = eligibleStudents.find(st =>
        examSessions.some(ses => ses.examId === currentExam?.id && ses.studentId === st.id && ses.status === 'submitted')
      );
      setSelectedStudentId(firstSubmitted?.id || eligibleStudents[0]?.id || '');
    }
  }, [isOpen, currentExam?.id, eligibleStudents, examSessions, initialStudentId, selectedStudentId]);

  const selectedStudent = useMemo(
    () => students.find(s => s.id === selectedStudentId),
    [students, selectedStudentId]
  );

  const currentSession = useMemo(() => {
    if (!currentExam || !selectedStudentId) return undefined;
    return examSessions.find(
      s => s.examId === currentExam.id && s.studentId === selectedStudentId
    );
  }, [examSessions, currentExam, selectedStudentId]);

  useEffect(() => {
    if (!isOpen) return;
    if (currentSession?.score !== undefined && currentSession?.score !== null) {
      setScoreInput(String(currentSession.score));
    } else {
      setScoreInput('');
    }
    setErrorMsg(null);
  }, [isOpen, currentSession?.id, currentSession?.score, selectedStudentId, currentExam?.id]);

  if (!isOpen || !currentExam) return null;

  const kkm = currentExam.kkm || 75;
  const parsedScore = Number(scoreInput.replace(',', '.'));
  const isScoreValid = scoreInput.trim() !== '' && !Number.isNaN(parsedScore) && parsedScore >= 0 && parsedScore <= 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !currentExam) {
      setErrorMsg('Pilih siswa terlebih dahulu.');
      return;
    }
    if (!isScoreValid) {
      setErrorMsg('Nilai harus berupa angka antara 0 sampai 100.');
      return;
    }

    setIsSaving(true);
    setErrorMsg(null);
    try {
      const res = await onSave({
        sessionId: currentSession?.id,
        examId: currentExam.id,
        studentId: selectedStudentId,
        newScore: parsedScore,
        notes: notesInput.trim() || undefined,
      });
      if (res.success) {
        onClose();
      } else {
        setErrorMsg(res.message || 'Gagal menyimpan perubahan nilai.');
      }
    } catch {
      setErrorMsg('Terjadi kendala saat menyimpan nilai.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg my-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[calc(100vh-2rem)] animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="shrink-0 bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Edit2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">Ubah Nilai Siswa</h3>
              <p className="text-[11px] text-slate-400">
                Otomatis sinkron ke Daftar Nilai, Leger Kelas, Leger PDF &amp; Firestore
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Pilih Mata Pelajaran / Paket Ujian */}
          <div>
            <label className="block font-bold text-slate-700 mb-1.5">
              Mata Pelajaran / Paket Ujian
            </label>
            <select
              value={currentExam.id}
              disabled={lockExamSelection}
              onChange={e => {
                setSelectedExamId(e.target.value);
                setSelectedStudentId('');
              }}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800 focus:outline-indigo-500 disabled:bg-slate-100"
            >
              {exams.map(ex => (
                <option key={ex.id} value={ex.id}>
                  {ex.subject} — {ex.gradeLevel}
                </option>
              ))}
            </select>
          </div>

          {/* Cari & Pilih Siswa */}
          <div className="space-y-2">
            <label className="block font-bold text-slate-700">
              Pilih Siswa ({filteredStudents.length} siswa tersedia)
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
                placeholder="Ketik nama siswa, NISN, atau kelas (mis. VII-1)..."
                className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-indigo-500"
              />
            </div>

            <select
              value={selectedStudentId}
              onChange={e => setSelectedStudentId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-medium text-slate-800 focus:outline-indigo-500"
            >
              {filteredStudents.length === 0 ? (
                <option value="">Tidak ada siswa yang cocok</option>
              ) : (
                filteredStudents.map(st => {
                  const ses = examSessions.find(
                    s => s.examId === currentExam.id && s.studentId === st.id
                  );
                  const currentLabel =
                    ses?.score !== undefined && ses?.score !== null
                      ? `Nilai: ${ses.score}`
                      : 'Belum ada nilai';
                  return (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.kelas}) — {currentLabel}
                    </option>
                  );
                })
              )}
            </select>
          </div>

          {/* Ringkasan Nilai Saat Ini */}
          {selectedStudent && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="font-bold text-slate-900 text-sm">{selectedStudent.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">
                  Kelas {selectedStudent.kelas || '-'} · NISN {selectedStudent.nisn || '-'}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                  Nilai Saat Ini
                </span>
                <span className="text-lg font-bold font-mono text-indigo-700">
                  {currentSession?.score !== undefined && currentSession?.score !== null
                    ? currentSession.score
                    : '-'}
                </span>
              </div>
            </div>
          )}

          {/* Input Nilai Baru */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Nilai Baru (0 – 100)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step="0.01"
                value={scoreInput}
                onChange={e => setScoreInput(e.target.value)}
                placeholder="Contoh: 85"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold text-base text-slate-900 focus:outline-indigo-500"
                required
              />
              {isScoreValid && (
                <p
                  className={`mt-1 text-[11px] font-semibold flex items-center gap-1 ${
                    parsedScore >= kkm ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {parsedScore >= kkm
                    ? `Tuntas KKM (KKM: ${kkm})`
                    : `Di bawah KKM (KKM: ${kkm})`}
                </p>
              )}
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Catatan (Opsional)
              </label>
              <input
                type="text"
                value={notesInput}
                onChange={e => setNotesInput(e.target.value)}
                placeholder="Mis. Remedial / Koreksi nilai"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-indigo-500"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving || !selectedStudentId || !isScoreValid}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Menyimpan...' : 'Simpan Nilai'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
