// Imported official Pendidikan Agama Kristen Kelas VIII scores from PAS PDF (112 rows, 45-question scale rounded to 0-100)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PakViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PAK_VIII_EXAM_ID = 'pas-draft-h5-pak-viii';

const RAW_PAK_VIII_IMPORTED_SCORES: PakViiiScoreEntry[] = [
  { studentId: 'usr-pd-3122962585', correctCount: 32, score: 80 }, // VIII-1 - ADANTA SHINE HUTAPEA (80/100)
  { studentId: 'usr-pd-0135886016', correctCount: 30, score: 76 }, // VIII-1 - ALVARO YOSEPH G. MARBUN (76/100)
  { studentId: 'usr-pd-3133459805', correctCount: 32, score: 80 }, // VIII-1 - ALVIN RAMON HUTAURUK (80/100)
  { studentId: 'usr-pd-0133220691', correctCount: 32, score: 80 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (80/100)
  { studentId: 'usr-pd-3139627670', correctCount: 27, score: 67 }, // VIII-1 - ANGGA PUTRA JAYA HULU (67/100)
  { studentId: 'usr-pd-0137226051', correctCount: 34, score: 84 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (84/100)
  { studentId: 'usr-pd-0136160121', correctCount: 30, score: 76 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (76/100)
  { studentId: 'usr-pd-0128148482', correctCount: 32, score: 80 }, // VIII-1 - DESTINAWATI SITOHANG (80/100)
  { studentId: 'usr-pd-0135078220', correctCount: 31, score: 78 }, // VIII-1 - FELIX NATHAN SITORUS (78/100)
  { studentId: 'usr-pd-0132908208', correctCount: 28, score: 71 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (71/100)
  { studentId: 'usr-pd-0135191924', correctCount: 30, score: 76 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (76/100)
  { studentId: 'usr-pd-0132071110', correctCount: 28, score: 71 }, // VIII-1 - FRITZ EVER H. SITANGGANG (71/100)
  { studentId: 'usr-pd-0138576875', correctCount: 31, score: 78 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (78/100)
  { studentId: 'usr-pd-3131058275', correctCount: 33, score: 82 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (82/100)
  { studentId: 'usr-pd-0137975833', correctCount: 30, score: 76 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (76/100)
  { studentId: 'usr-pd-3135205391', correctCount: 33, score: 82 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (82/100)
  { studentId: 'usr-pd-0137557379', correctCount: 31, score: 78 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (78/100)
  { studentId: 'usr-pd-0125090167', correctCount: 31, score: 78 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (78/100)
  { studentId: 'usr-pd-0136554538', correctCount: 30, score: 76 }, // VIII-1 - NICHOLAS HOT ARO HAREFA (76/100)
  { studentId: 'usr-pd-0132607330', correctCount: 33, score: 82 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (82/100)
  { studentId: 'usr-pd-0135742504', correctCount: 31, score: 78 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (78/100)
  { studentId: 'usr-pd-3137078860', correctCount: 30, score: 76 }, // VIII-1 - STEVANI SARAGI (76/100)
  { studentId: 'usr-pd-0136535723', correctCount: 28, score: 71 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (71/100)
  { studentId: 'usr-pd-3131654946', correctCount: 28, score: 71 }, // VIII-1 - WELLDO SMART D. TAMBUNAN (71/100)
  { studentId: 'usr-pd-0138487845', correctCount: 28, score: 71 }, // VIII-2 - ADELLA FELISHA TARIGAN (71/100)
  { studentId: 'usr-pd-0138399363', correctCount: 32, score: 80 }, // VIII-2 - ADITIA PANDIANGAN (80/100)
  { studentId: 'usr-pd-3135171525', correctCount: 23, score: 58 }, // VIII-2 - CAHAYA PERTIWI SITORUS (58/100)
  { studentId: 'usr-pd-0125043595', correctCount: 27, score: 67 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (67/100)
  { studentId: 'usr-pd-0134058164', correctCount: 28, score: 71 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (71/100)
  { studentId: 'usr-pd-0137642305', correctCount: 28, score: 69 }, // VIII-2 - FELICIA YOTHA A. SIALLAGAN (69/100)
  { studentId: 'usr-pd-0139803944', correctCount: 36, score: 89 }, // VIII-2 - KEANO ALVARDOTA MANALU (89/100)
  { studentId: 'usr-pd-3135934731', correctCount: 32, score: 80 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (80/100)
  { studentId: 'usr-pd-3138853305', correctCount: 28, score: 71 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (71/100)
  { studentId: 'usr-pd-3131394225', correctCount: 27, score: 67 }, // VIII-2 - MEI KEZIA ZAI (67/100)
  { studentId: 'usr-pd-0132893288', correctCount: 31, score: 78 }, // VIII-2 - NADIN ANGGINA LEILANI (78/100)
  { studentId: 'usr-pd-3138838933', correctCount: 32, score: 80 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (80/100)
  { studentId: 'usr-pd-0137101564', correctCount: 36, score: 89 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (89/100)
  { studentId: 'usr-pd-0134722870', correctCount: 30, score: 76 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (76/100)
  { studentId: 'usr-pd-3137626562', correctCount: 28, score: 71 }, // VIII-2 - RINA KRISTINA PASARIBU (71/100)
  { studentId: 'usr-pd-0131328156', correctCount: 35, score: 87 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (87/100)
  { studentId: 'usr-pd-0137047144', correctCount: 36, score: 89 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (89/100)
  { studentId: 'usr-pd-0122951747', correctCount: 31, score: 78 }, // VIII-3 - AURELITA PANGGABEAN (78/100)
  { studentId: 'usr-pd-0132763195', correctCount: 29, score: 73 }, // VIII-3 - DEANDRA JESICA PURBA (73/100)
  { studentId: 'usr-pd-3132061708', correctCount: 29, score: 73 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (73/100)
  { studentId: 'usr-pd-3137247070', correctCount: 35, score: 87 }, // VIII-3 - DIAN KURNIAWAN LASE (87/100)
  { studentId: 'usr-pd-0133424803', correctCount: 29, score: 73 }, // VIII-3 - FRIKY SAMUEL SILABAN (73/100)
  { studentId: 'usr-pd-0136737684', correctCount: 29, score: 73 }, // VIII-3 - GRACE AMELIA HUTASOIT (73/100)
  { studentId: 'usr-pd-0138705360', correctCount: 28, score: 69 }, // VIII-3 - HANNA MUTIARA CINTA (69/100)
  { studentId: 'usr-pd-3134668791', correctCount: 35, score: 87 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (87/100)
  { studentId: 'usr-pd-0138152017', correctCount: 35, score: 87 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (87/100)
  { studentId: 'usr-pd-0123516470', correctCount: 34, score: 84 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (84/100)
  { studentId: 'usr-pd-0128891536', correctCount: 30, score: 76 }, // VIII-3 - VANESSA PUTRI SITINJAK (76/100)
  { studentId: 'usr-pd-3137618845', correctCount: 32, score: 80 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (80/100)
  { studentId: 'usr-pd-0133551168', correctCount: 28, score: 69 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (69/100)
  { studentId: 'usr-pd-3139091379', correctCount: 27, score: 67 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (67/100)
  { studentId: 'usr-pd-0139619479', correctCount: 25, score: 62 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (62/100)
  { studentId: 'usr-pd-0136621184', correctCount: 30, score: 76 }, // VIII-4 - CLARA CRISTINE SIRAGAR (76/100)
  { studentId: 'usr-pd-0123675633', correctCount: 32, score: 80 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (80/100)
  { studentId: 'usr-pd-3125655237', correctCount: 28, score: 69 }, // VIII-4 - FANLUSI ZEBUA (69/100)
  { studentId: 'usr-pd-0137603538', correctCount: 26, score: 64 }, // VIII-4 - FELIX BENEDICT HUTABARAT (64/100)
  { studentId: 'usr-pd-3136487170', correctCount: 29, score: 73 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (73/100)
  { studentId: 'usr-pd-3137761177', correctCount: 29, score: 73 }, // VIII-4 - IMANUEL SIHALOHO (73/100)
  { studentId: 'usr-pd-3139344031', correctCount: 31, score: 78 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (78/100)
  { studentId: 'usr-pd-3126693510', correctCount: 28, score: 69 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (69/100)
  { studentId: 'usr-pd-3131829709', correctCount: 33, score: 82 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (82/100)
  { studentId: 'usr-pd-3138177529', correctCount: 27, score: 67 }, // VIII-4 - LYONA ELSINTA SIMAMORA (67/100)
  { studentId: 'usr-pd-0131749352', correctCount: 28, score: 71 }, // VIII-4 - MOSES KARIAMA GEA (71/100)
  { studentId: 'usr-pd-0122890460', correctCount: 28, score: 71 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (71/100)
  { studentId: 'usr-pd-3131182571', correctCount: 30, score: 76 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (76/100)
  { studentId: 'usr-pd-0137666361', correctCount: 30, score: 76 }, // VIII-4 - TRISTAN ADAM TARIHORAN (76/100)
  { studentId: 'usr-pd-0132707926', correctCount: 23, score: 58 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (58/100)
  { studentId: 'usr-pd-0131712022', correctCount: 28, score: 69 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (69/100)
  { studentId: 'usr-pd-3137292570', correctCount: 28, score: 69 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (69/100)
  { studentId: 'usr-pd-0131082388', correctCount: 24, score: 60 }, // VIII-5 - ALLVIENY HIZKIA SINAGA (60/100)
  { studentId: 'usr-pd-3133367063', correctCount: 31, score: 78 }, // VIII-5 - GRETHA MEILANI LIMBONG (78/100)
  { studentId: 'usr-pd-0139649678', correctCount: 29, score: 73 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (73/100)
  { studentId: 'usr-pd-0129315233', correctCount: 28, score: 69 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (69/100)
  { studentId: 'usr-pd-0131363723', correctCount: 28, score: 69 }, // VIII-5 - RANDY NATANAEL HUTAURUK (69/100)
  { studentId: 'usr-pd-3103160737', correctCount: 28, score: 71 }, // VIII-5 - YUSMAN WARUHU (71/100)
  { studentId: 'usr-pd-0112206502', correctCount: 21, score: 53 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (53/100)
  { studentId: 'usr-pd-0139968441', correctCount: 28, score: 69 }, // VIII-6 - DENNIS ALVARO SINAMBELA (69/100)
  { studentId: 'usr-pd-3138562827', correctCount: 28, score: 69 }, // VIII-6 - EVAN LUKAS ADRIEL S (69/100)
  { studentId: 'usr-pd-0136158376', correctCount: 28, score: 69 }, // VIII-6 - FELECIA IVANA BANGUN (69/100)
  { studentId: 'usr-pd-0124290245', correctCount: 28, score: 71 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (71/100)
  { studentId: 'usr-pd-0137033243', correctCount: 28, score: 71 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (71/100)
  { studentId: 'usr-pd-0136268093', correctCount: 28, score: 71 }, // VIII-6 - MIKAEL SIHOTANG (71/100)
  { studentId: 'usr-pd-3137912504', correctCount: 33, score: 82 }, // VIII-6 - NATHAN HUTAGALUNG (82/100)
  { studentId: 'usr-pd-3135970257', correctCount: 29, score: 73 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (73/100)
  { studentId: 'usr-pd-0137676544', correctCount: 27, score: 67 }, // VIII-7 - APRIANI RONIKA NABABAN (67/100)
  { studentId: 'usr-pd-0138234653', correctCount: 28, score: 69 }, // VIII-7 - DIMASYA BERKAT NAZARA (69/100)
  { studentId: 'usr-pd-3138654054', correctCount: 29, score: 73 }, // VIII-7 - DITO ELI ZAMILI (73/100)
  { studentId: 'usr-pd-0137383230', correctCount: 30, score: 76 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (76/100)
  { studentId: 'usr-pd-3133861264', correctCount: 30, score: 76 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (76/100)
  { studentId: 'usr-pd-3135585153', correctCount: 28, score: 71 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (71/100)
  { studentId: 'usr-pd-0131640114', correctCount: 28, score: 71 }, // VIII-7 - LUKAS F.A.N HUTAURUK (71/100)
  { studentId: 'usr-pd-0134466977', correctCount: 30, score: 76 }, // VIII-7 - MARIA BRIGITA HARAHAP (76/100)
  { studentId: 'usr-pd-0132123286', correctCount: 28, score: 71 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (71/100)
  { studentId: 'usr-pd-3131916731', correctCount: 30, score: 76 }, // VIII-7 - RAFLI JENIUS GEA (76/100)
  { studentId: 'usr-pd-3114661585', correctCount: 31, score: 78 }, // VIII-7 - SETIA MURNI GEA (78/100)
  { studentId: 'usr-pd-0134949642', correctCount: 27, score: 67 }, // VIII-7 - WILSER REYER SITOHANG (67/100)
  { studentId: 'usr-pd-3136188512', correctCount: 28, score: 71 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (71/100)
  { studentId: 'usr-pd-0139434645', correctCount: 28, score: 71 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (71/100)
  { studentId: 'usr-pd-0126750766', correctCount: 28, score: 69 }, // VIII-8 - ADE SATRIA TEGUH ZAI (69/100)
  { studentId: 'usr-pd-3133723630', correctCount: 28, score: 71 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (71/100)
  { studentId: 'usr-pd-3134029952', correctCount: 29, score: 73 }, // VIII-8 - FIRMAN RONANDES LAHAGU (73/100)
  { studentId: 'usr-pd-3135624739', correctCount: 29, score: 73 }, // VIII-8 - GITA MELATI SIBAGARIANG (73/100)
  { studentId: 'usr-pd-0136831651', correctCount: 24, score: 60 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (60/100)
  { studentId: 'usr-pd-3127988890', correctCount: 32, score: 80 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (80/100)
  { studentId: 'usr-pd-0125051736', correctCount: 28, score: 71 }, // VIII-8 - NATALIA CRISTINE GULTOM (71/100)
  { studentId: 'usr-pd-3139715043', correctCount: 34, score: 84 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (84/100)
  { studentId: 'usr-pd-0136594549', correctCount: 30, score: 76 }, // VIII-8 - SATRIA ERLANGGA SINAGA (76/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PAK_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PAK_VIII_IMPORTED_SCORES: PakViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PAK_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PAK_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPakViiiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PAK_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pak-viii`,
      examId: PAK_VIII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VIII'}`,
      startedAt: '07:30:00',
      finishedAt: '09:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Pendidikan Agama Kristen Protestan & Budi Pekerti Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi PAK VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPakViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti',
    code: PAK_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
