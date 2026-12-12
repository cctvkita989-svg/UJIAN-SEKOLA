import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Exam, ExamSession, SchoolProfile, User } from '../types/cbt';
import { hasValidSessionScore } from './scoreUtils';

const HEADMASTER_NAME = 'Anwar Said, S.Pd., M.M';
const HEADMASTER_NIP = 'NIP. 19711205 199603 1 002';

const KOP_LINES = {
  pemerintah: 'PEMERINTAH KABUPATEN TAPANULI TENGAH',
  dinas: 'DINAS PENDIDIKAN',
  sekolah: 'UPTD SMP NEGERI 1 PANDAN',
  alamat: 'JL. Ki Hajar Dewantara No. 2 Pandan RT/RW:000/000 Kec. Pandan Kab. Tapanuli Tengah',
  kontak: 'Prov. Sumatera Utara Telp.0631371664 Fax. 0631371664 Email: smpn1pandan@gmail.com',
};

export interface MissingStudentInfo {
  id: string;
  name: string;
  nisn: string;
  kelas: string;
  agama: string;
}

export interface ClassCompletenessStat {
  className: string;
  totalStudents: number;
  scoredCount: number;
  missingCount: number;
  isComplete: boolean;
  missingStudents: MissingStudentInfo[];
}

export interface ExamCompletenessItem {
  examId: string;
  title: string;
  subject: string;
  shortSubject: string;
  gradeKey: 'VII' | 'VIII' | 'IX';
  gradeLabel: string;
  dayLabel: string;
  examDate: string;
  totalStudents: number;
  scoredCount: number;
  missingCount: number;
  percentage: number;
  hasAnyScore: boolean;
  isComplete: boolean;
  classStats: ClassCompletenessStat[];
  missingStudents: MissingStudentInfo[];
}

export interface ScoreCompletenessReport {
  generatedAt: string;
  totalExams: number;
  examsWithScores: ExamCompletenessItem[];
  examsComplete: ExamCompletenessItem[];
  examsPartial: ExamCompletenessItem[];
  examsEmpty: ExamCompletenessItem[];
  allExams: ExamCompletenessItem[];
}

function getShortSubjectName(subject: string): string {
  const s = subject.trim();
  if (s === 'Ilmu Pengetahuan Alam (IPA)') return 'IPA';
  if (s === 'Ilmu Pengetahuan Sosial (IPS)') return 'IPS';
  if (s === 'Pendidikan Pancasila & Kewarganegaraan (PPKn)') return 'PPKn';
  if (s === 'PJOK (Pendidikan Jasmani & Olahraga)') return 'PJOK';
  if (s === 'Pendidikan Agama Islam & Budi Pekerti') return 'Agama Islam';
  if (s === 'Pendidikan Agama Kristen Protestan & Budi Pekerti') return 'Agama Kristen';
  if (s === 'Pendidikan Agama Katolik & Budi Pekerti') return 'Agama Katolik';
  if (s === 'Informatika') return 'Informatika (TIK)';
  return s;
}

function resolveGradeKey(exam: Exam): 'VII' | 'VIII' | 'IX' {
  const firstClass = exam.targetClasses?.[0] || '';
  if (firstClass.startsWith('IX-') || exam.id.endsWith('-ix')) return 'IX';
  if (firstClass.startsWith('VIII-') || exam.id.endsWith('-viii')) return 'VIII';
  return 'VII';
}

function compareClassNames(a: string, b: string): number {
  const partsA = a.split('-');
  const partsB = b.split('-');
  const numA = parseInt(partsA[1] || '0', 10);
  const numB = parseInt(partsB[1] || '0', 10);
  return numA - numB;
}

export function buildScoreCompletenessReport(params: {
  exams: Exam[];
  students: User[];
  examSessions: ExamSession[];
}): ScoreCompletenessReport {
  const officialStudents = params.students.filter(
    s => s.role === 'siswa' && !s.id.startsWith('sim-') && !s.id.startsWith('usr-siswa-')
  );

  // Use official PAS exams (excluding simulation/trial/demo exams)
  const pasExams = params.exams.filter(
    e =>
      e.id.startsWith('pas-draft-') ||
      (e.examCategory === 'PAS' && !e.id.startsWith('sim-') && !e.id.startsWith('trial-') && !e.id.startsWith('exam-demo-'))
  );

  // Deduplicate by examId
  const uniqueExamsMap = new Map<string, Exam>();
  pasExams.forEach(ex => {
    if (!uniqueExamsMap.has(ex.id)) uniqueExamsMap.set(ex.id, ex);
  });

  // Index submitted scores by examId -> Set<studentId>
  const scoredByExam = new Map<string, Set<string>>();
  params.examSessions.forEach(ses => {
    if (hasValidSessionScore(ses)) {
      if (!scoredByExam.has(ses.examId)) scoredByExam.set(ses.examId, new Set());
      scoredByExam.get(ses.examId)!.add(ses.studentId);
    }
  });

  const gradeOrder: Record<'VII' | 'VIII' | 'IX', number> = { VII: 1, VIII: 2, IX: 3 };

  const allExams: ExamCompletenessItem[] = Array.from(uniqueExamsMap.values())
    .map(ex => {
      const gradeKey = resolveGradeKey(ex);
      const gradeLabel = `Kelas ${gradeKey}`;
      const scoredSet = scoredByExam.get(ex.id) || new Set<string>();
      const targetClasses = [...(ex.targetClasses || [])].sort(compareClassNames);

      const targetStudents = officialStudents.filter(st => {
        if (!targetClasses.includes(st.kelas || '')) return false;
        if (ex.requiredAgama) {
          return (st.agama || '').trim().toLowerCase() === ex.requiredAgama.trim().toLowerCase();
        }
        return true;
      });

      const classStats: ClassCompletenessStat[] = targetClasses.map(cls => {
        const clsStudents = targetStudents
          .filter(st => st.kelas === cls)
          .sort((a, b) => a.name.localeCompare(b.name, 'id'));
        const missingStudents: MissingStudentInfo[] = clsStudents
          .filter(st => !scoredSet.has(st.id))
          .map(st => ({
            id: st.id,
            name: st.name,
            nisn: st.nisn || st.username || '-',
            kelas: st.kelas || cls,
            agama: st.agama || '-',
          }));
        const scoredCount = clsStudents.length - missingStudents.length;
        return {
          className: cls,
          totalStudents: clsStudents.length,
          scoredCount,
          missingCount: missingStudents.length,
          isComplete: clsStudents.length > 0 && missingStudents.length === 0,
          missingStudents,
        };
      });

      const missingStudents = classStats.flatMap(cs => cs.missingStudents);
      const totalStudents = targetStudents.length;
      const scoredCount = totalStudents - missingStudents.length;
      const missingCount = missingStudents.length;
      const percentage =
        totalStudents > 0
          ? missingCount === 0
            ? 100
            : Math.round((scoredCount / totalStudents) * 1000) / 10
          : 0;

      return {
        examId: ex.id,
        title: ex.title,
        subject: ex.subject,
        shortSubject: getShortSubjectName(ex.subject),
        gradeKey,
        gradeLabel,
        dayLabel: ex.dayLabel || '-',
        examDate: ex.examDate || '-',
        totalStudents,
        scoredCount,
        missingCount,
        percentage,
        hasAnyScore: scoredCount > 0,
        isComplete: totalStudents > 0 && missingCount === 0,
        classStats,
        missingStudents,
      };
    })
    .sort((a, b) => {
      if (gradeOrder[a.gradeKey] !== gradeOrder[b.gradeKey]) {
        return gradeOrder[a.gradeKey] - gradeOrder[b.gradeKey];
      }
      if (a.examDate !== b.examDate) return a.examDate.localeCompare(b.examDate);
      return a.shortSubject.localeCompare(b.shortSubject, 'id');
    });

  const examsWithScores = allExams.filter(e => e.hasAnyScore);
  const examsComplete = examsWithScores.filter(e => e.isComplete);
  const examsPartial = examsWithScores.filter(e => !e.isComplete);
  const examsEmpty = allExams.filter(e => !e.hasAnyScore);

  return {
    generatedAt: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }),
    totalExams: allExams.length,
    examsWithScores,
    examsComplete,
    examsPartial,
    examsEmpty,
    allExams,
  };
}

function drawKopPortrait(doc: jsPDF, marginX: number, topY: number): number {
  const pageWidth = doc.internal.pageSize.getWidth();
  const centerX = pageWidth / 2;

  doc.setFillColor(15, 23, 42);
  doc.roundedRect(marginX, topY, 15, 15, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('CBT', marginX + 7.5, topY + 9.2, { align: 'center' });

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(KOP_LINES.pemerintah, centerX, topY + 3, { align: 'center' });
  doc.text(KOP_LINES.dinas, centerX, topY + 6.8, { align: 'center' });

  doc.setTextColor(2, 6, 23);
  doc.setFontSize(13);
  doc.text(KOP_LINES.sekolah, centerX, topY + 11.5, { align: 'center' });

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.text(KOP_LINES.alamat, centerX, topY + 15.8, { align: 'center' });
  doc.setFontSize(7.3);
  doc.text(KOP_LINES.kontak, centerX, topY + 19.2, { align: 'center' });

  const lineY = topY + 21.8;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.75);
  doc.line(marginX, lineY, pageWidth - marginX, lineY);
  doc.setLineWidth(0.25);
  doc.line(marginX, lineY + 1.1, pageWidth - marginX, lineY + 1.1);

  return lineY + 6;
}

function drawVectorCheckmark(
  doc: jsPDF,
  centerX: number,
  centerY: number,
  color: [number, number, number] = [5, 150, 105],
  size = 3.2
) {
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(0.55);
  const x1 = centerX - size * 0.45;
  const y1 = centerY + size * 0.05;
  const x2 = centerX - size * 0.1;
  const y2 = centerY + size * 0.4;
  const x3 = centerX + size * 0.5;
  const y3 = centerY - size * 0.35;
  doc.line(x1, y1, x2, y2);
  doc.line(x2, y2, x3, y3);
}

function getLastTableY(doc: jsPDF, fallbackY: number): number {
  const anyDoc = doc as unknown as { lastAutoTable?: { finalY?: number } };
  return anyDoc.lastAutoTable?.finalY ?? fallbackY;
}

function formatClassSummaryText(item: ExamCompletenessItem): string {
  if (item.isComplete) {
    return `Lengkap semua kelas (${item.classStats[0]?.className || ''} s/d ${
      item.classStats[item.classStats.length - 1]?.className || ''
    })`;
  }
  const completeClasses = item.classStats.filter(c => c.isComplete).map(c => c.className);
  const incompleteClasses = item.classStats
    .filter(c => !c.isComplete)
    .map(c => `${c.className} (-${c.missingCount})`);

  const parts: string[] = [];
  if (completeClasses.length > 0) {
    parts.push(`Lengkap: ${completeClasses.join(', ')}`);
  }
  if (incompleteClasses.length > 0) {
    parts.push(`Kurang: ${incompleteClasses.join(', ')}`);
  }
  return parts.join(' | ');
}

export function createScoreCompletenessPdfDoc(params: {
  report: ScoreCompletenessReport;
  schoolProfile: SchoolProfile;
  generatedAtLabel?: string;
}): jsPDF {
  const { report, schoolProfile } = params;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const marginX = 12;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - marginX * 2;
  const dateLabel = params.generatedAtLabel || report.generatedAt;

  let y = drawKopPortrait(doc, marginX, 10);

  // Title
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('REKAPITULASI KELENGKAPAN NILAI & DAFTAR SISWA BELUM ADA NILAI', pageWidth / 2, y, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${schoolProfile.examTitle} | TA ${schoolProfile.academicYear} (${schoolProfile.semester}) | Dicetak: ${dateLabel}`,
    pageWidth / 2,
    y + 4.5,
    { align: 'center' }
  );
  y += 9;

  // Summary KPI Row (4 boxes)
  const boxGap = 3;
  const boxW = (contentWidth - boxGap * 3) / 4;
  const kpis = [
    { label: 'TOTAL PAKET MAPEL', value: `${report.totalExams} Paket`, sub: '12 Mapel x 3 Jenjang', bg: [248, 250, 252], border: [203, 213, 225], text: [15, 23, 42] },
    { label: 'SUDAH ADA NILAI', value: `${report.examsWithScores.length} Paket`, sub: 'Mapel terdata nilai', bg: [238, 242, 255], border: [165, 180, 252], text: [55, 48, 163] },
    { label: 'LENGKAP 100%', value: `${report.examsComplete.length} Paket`, sub: 'Semua siswa sudah ada', bg: [236, 253, 245], border: [110, 231, 183], text: [6, 95, 70] },
    { label: 'BELUM LENGKAP / KOSONG', value: `${report.examsPartial.length} / ${report.examsEmpty.length}`, sub: 'Sebagian / Belum ada', bg: [255, 247, 237], border: [253, 186, 116], text: [154, 52, 18] },
  ];

  kpis.forEach((k, idx) => {
    const bx = marginX + idx * (boxW + boxGap);
    doc.setFillColor(k.bg[0], k.bg[1], k.bg[2]);
    doc.setDrawColor(k.border[0], k.border[1], k.border[2]);
    doc.setLineWidth(0.3);
    doc.roundedRect(bx, y, boxW, 15.5, 1.5, 1.5, 'FD');

    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(k.label, bx + 2.5, y + 4.2);

    doc.setTextColor(k.text[0], k.text[1], k.text[2]);
    doc.setFontSize(10.5);
    doc.text(k.value, bx + 2.5, y + 9.8);

    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.text(k.sub, bx + 2.5, y + 13.5);
  });
  y += 20;

  // SECTION 1: TABEL MAPEL YANG SUDAH ADA NILAI
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`1. DAFTAR MATA PELAJARAN YANG SUDAH ADA NILAI (${report.examsWithScores.length} PAKET MAPEL)`, marginX, y);
  y += 2.5;

  const summaryRows = report.examsWithScores.map((item, idx) => [
    String(idx + 1),
    item.gradeLabel,
    item.shortSubject,
    String(item.totalStudents),
    String(item.scoredCount),
    String(item.missingCount),
    `${item.percentage}%`,
    item.isComplete ? 'LENGKAP' : 'SEBAGIAN',
    formatClassSummaryText(item),
  ]);

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['No', 'Jenjang', 'Mata Pelajaran', 'Siswa', 'Ada', 'Belum', '%', 'Ceklis', 'Keterangan Per Kelas']],
    body: summaryRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7.2,
      cellPadding: 1.6,
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
      valign: 'middle',
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 7.2,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 7 },
      1: { halign: 'center', cellWidth: 16, fontStyle: 'bold' },
      2: { cellWidth: 26, fontStyle: 'bold' },
      3: { halign: 'center', cellWidth: 12 },
      4: { halign: 'center', cellWidth: 10 },
      5: { halign: 'center', cellWidth: 12 },
      6: { halign: 'center', cellWidth: 11, fontStyle: 'bold' },
      7: { halign: 'center', cellWidth: 22, fontStyle: 'bold' },
      8: { cellWidth: 'auto', fontSize: 6.7 },
    },
    didParseCell: data => {
      if (data.section === 'body') {
        const item = report.examsWithScores[data.row.index];
        if (!item) return;
        if (data.column.index === 7) {
          if (item.isComplete) {
            data.cell.styles.fillColor = [220, 252, 231];
            data.cell.styles.textColor = [5, 122, 85];
            data.cell.text = ['    LENGKAP'];
          } else {
            data.cell.styles.fillColor = [254, 243, 199];
            data.cell.styles.textColor = [180, 83, 9];
          }
        } else if (data.column.index === 5 && item.missingCount > 0) {
          data.cell.styles.textColor = [190, 18, 60];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    },
    didDrawCell: data => {
      if (data.section === 'body' && data.column.index === 7) {
        const item = report.examsWithScores[data.row.index];
        if (item?.isComplete) {
          const checkX = data.cell.x + 3.4;
          const checkY = data.cell.y + data.cell.height / 2;
          drawVectorCheckmark(doc, checkX, checkY, [5, 122, 85], 2.8);
        }
      }
    },
  });

  y = getLastTableY(doc, y + 40) + 7;

  // SECTION 2: MATRIKS KELENGKAPAN PER KELAS (8 ROMBEL)
  if (y + 50 > pageHeight - 15) {
    doc.addPage();
    y = 14;
  }

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('2. MATRIKS KELENGKAPAN PER ROMBEL / KELAS (MAPEL YANG SUDAH ADA NILAI)', marginX, y);
  y += 2.5;

  const matrixRows = report.examsWithScores.map(item => {
    const cells = [1, 2, 3, 4, 5, 6, 7, 8].map(num => {
      const clsStat = item.classStats.find(c => c.className.endsWith(`-${num}`));
      if (!clsStat) return '-';
      if (clsStat.isComplete) return `   ${clsStat.scoredCount}/${clsStat.totalStudents}`;
      return `${clsStat.scoredCount}/${clsStat.totalStudents}`;
    });
    return [item.gradeKey, item.shortSubject, ...cells];
  });

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['Kls', 'Mata Pelajaran', 'Rbl 1', 'Rbl 2', 'Rbl 3', 'Rbl 4', 'Rbl 5', 'Rbl 6', 'Rbl 7', 'Rbl 8']],
    body: matrixRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7,
      cellPadding: 1.5,
      halign: 'center',
      valign: 'middle',
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 10, fontStyle: 'bold' },
      1: { cellWidth: 32, halign: 'left', fontStyle: 'bold' },
    },
    didParseCell: data => {
      if (data.section === 'body' && data.column.index >= 2) {
        const item = report.examsWithScores[data.row.index];
        const rombelNum = data.column.index - 1;
        const clsStat = item?.classStats.find(c => c.className.endsWith(`-${rombelNum}`));
        if (!clsStat) return;
        if (clsStat.isComplete) {
          data.cell.styles.fillColor = [220, 252, 231];
          data.cell.styles.textColor = [5, 122, 85];
          data.cell.styles.fontStyle = 'bold';
        } else if (clsStat.scoredCount === 0) {
          data.cell.styles.fillColor = [241, 245, 249];
          data.cell.styles.textColor = [148, 163, 184];
        } else {
          data.cell.styles.fillColor = [254, 242, 242];
          data.cell.styles.textColor = [190, 18, 60];
        }
      }
    },
    didDrawCell: data => {
      if (data.section === 'body' && data.column.index >= 2) {
        const item = report.examsWithScores[data.row.index];
        const rombelNum = data.column.index - 1;
        const clsStat = item?.classStats.find(c => c.className.endsWith(`-${rombelNum}`));
        if (clsStat?.isComplete) {
          drawVectorCheckmark(doc, data.cell.x + 2.8, data.cell.y + data.cell.height / 2, [5, 122, 85], 2.3);
        }
      }
    },
  });

  y = getLastTableY(doc, y + 30) + 7;

  // SECTION 3: MAPEL BELUM ADA NILAI SAMA SEKALI
  if (report.examsEmpty.length > 0) {
    if (y + 40 > pageHeight - 15) {
      doc.addPage();
      y = 14;
    }
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`3. MATA PELAJARAN YANG BELUM ADA NILAI MASUK (${report.examsEmpty.length} PAKET MAPEL)`, marginX, y);
    y += 2.5;

    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX },
      head: [['No', 'Jenjang', 'Mata Pelajaran', 'Jadwal Ujian', 'Target Siswa', 'Status']],
      body: report.examsEmpty.map((item, idx) => [
        String(idx + 1),
        item.gradeLabel,
        item.shortSubject,
        `${item.dayLabel} (${item.examDate})`,
        `${item.totalStudents} Siswa`,
        'BELUM ADA NILAI (0%)',
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7,
        cellPadding: 1.4,
        textColor: [51, 65, 85],
        lineColor: [203, 213, 225],
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: [71, 85, 105],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center',
      },
      columnStyles: {
        0: { halign: 'center', cellWidth: 8 },
        1: { halign: 'center', cellWidth: 18, fontStyle: 'bold' },
        2: { cellWidth: 52, fontStyle: 'bold' },
        3: { halign: 'center', cellWidth: 38 },
        4: { halign: 'center', cellWidth: 24 },
        5: { halign: 'center', cellWidth: 'auto', textColor: [180, 83, 9], fontStyle: 'bold' },
      },
    });
  }

  // SECTION 4: LAMPIRAN DAFTAR SISWA BELUM ADA NILAI PER MAPEL
  if (report.examsPartial.length > 0) {
    doc.addPage();
    y = 14;

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('4. DAFTAR SISWA BELUM ADA NILAI (PER MATA PELAJARAN & KELAS)', marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(71, 85, 105);
    doc.text(
      'Rincian nama siswa yang belum memiliki nilai pada mata pelajaran yang sudah ada nilai masuk.',
      marginX,
      y + 4.5
    );
    y += 9;

    report.examsPartial.forEach((item, idx) => {
      if (y + 24 > pageHeight - 16) {
        doc.addPage();
        y = 14;
      }

      // Section banner for this exam
      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.roundedRect(marginX, y, contentWidth, 7.5, 1.2, 1.2, 'FD');

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.text(
        `${idx + 1}. ${item.shortSubject} — ${item.gradeLabel} (${item.scoredCount}/${item.totalStudents} ada nilai)`,
        marginX + 2.5,
        y + 4.9
      );

      doc.setTextColor(190, 18, 60);
      doc.setFontSize(7.8);
      doc.text(`${item.missingCount} Siswa Belum Ada Nilai`, pageWidth - marginX - 2.5, y + 4.9, {
        align: 'right',
      });
      y += 9;

      const missingRows = item.missingStudents.map((st, stIdx) => [
        String(stIdx + 1),
        st.kelas,
        st.nisn,
        st.name,
        'Belum ada nilai',
      ]);

      autoTable(doc, {
        startY: y,
        margin: { left: marginX, right: marginX },
        head: [['No', 'Kelas', 'NISN', 'Nama Lengkap Siswa', 'Keterangan']],
        body: missingRows,
        theme: 'grid',
        styles: {
          font: 'helvetica',
          fontSize: 7.0,
          cellPadding: 1.1,
          textColor: [15, 23, 42],
          lineColor: [203, 213, 225],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: [51, 65, 85],
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          halign: 'center',
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 9 },
          1: { halign: 'center', cellWidth: 16, fontStyle: 'bold' },
          2: { halign: 'center', cellWidth: 26 },
          3: { cellWidth: 'auto', fontStyle: 'bold' },
          4: { halign: 'center', cellWidth: 32, textColor: [190, 18, 60] },
        },
      });

      y = getLastTableY(doc, y + 15) + 5;
    });
  }

  // Headmaster Signature Block at the end
  if (y + 34 > pageHeight - 14) {
    doc.addPage();
    y = 20;
  }
  const signCenterX = pageWidth - marginX - 38;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(`Pandan, ${dateLabel}`, signCenterX, y + 2, { align: 'center' });
  doc.text('Mengetahui,', signCenterX, y + 6.5, { align: 'center' });
  doc.text('Kepala UPTD SMP Negeri 1 Pandan,', signCenterX, y + 10.5, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text(HEADMASTER_NAME, signCenterX, y + 26, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(HEADMASTER_NIP, signCenterX, y + 30, { align: 'center' });

  // Add page numbers on all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text('UPTD SMP Negeri 1 Pandan • Rekap Kelengkapan Nilai PAS', marginX, pageHeight - 6);
    doc.text(`Halaman ${p} dari ${totalPages}`, pageWidth - marginX, pageHeight - 6, { align: 'right' });
  }

  return doc;
}

export function downloadScoreCompletenessPdf(params: {
  report: ScoreCompletenessReport;
  schoolProfile: SchoolProfile;
  generatedAtLabel?: string;
}): string {
  const doc = createScoreCompletenessPdfDoc(params);
  const safeName = 'Rekap_Kelengkapan_Nilai_Mapel_SMPN1_Pandan.pdf';
  try {
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = safeName;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      try {
        document.body.removeChild(link);
      } catch {}
      URL.revokeObjectURL(url);
    }, 1500);
  } catch {
    doc.save(safeName);
  }
  return safeName;
}
