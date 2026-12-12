// Imported official Pendidikan Agama Kristen Kelas VII scores from PAS PDF (137 rows) + HPAS kertas (14 entries)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PakViiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PAK_VII_EXAM_ID = 'pas-draft-h5-pak-vii';

const RAW_PAK_VII_IMPORTED_SCORES: PakViiScoreEntry[] = [
  { studentId: 'usr-pd-0147263550', correctCount: 24, score: 60 }, // VII-8 - ABDI EL ROULIANTA PANGGABEAN (60/100)
  { studentId: 'usr-pd-0143885539', correctCount: 31, score: 77.5 }, // VII-8 - ADI PERKASA SITOMPUL (77.5/100)
  { studentId: 'usr-pd-0143475152', correctCount: 40, score: 100 }, // VII-8 - BERLIAN GRACE TUMANGGOR (100/100)
  { studentId: 'usr-pd-3131215755', correctCount: 35, score: 87.5 }, // VII-8 - DENNY CHRISTIAN (87.5/100)
  { studentId: 'usr-pd-0131470325', correctCount: 40, score: 100 }, // VII-8 - DION FALMA BEST ZEBUA (100/100)
  { studentId: 'usr-pd-3143251014', correctCount: 40, score: 100 }, // VII-8 - EUNIKE PERMATA SIMANULLANG (100/100)
  { studentId: 'usr-pd-3145546397', correctCount: 35, score: 87.5 }, // VII-8 - JHESKIEL SIMANJUNTAK (87.5/100)
  { studentId: 'usr-pd-3143358570', correctCount: 36, score: 90 }, // VII-8 - NATASYA MEISA HUTASOIT (90/100)
  { studentId: 'usr-pd-3148304423', correctCount: 36, score: 90 }, // VII-8 - NICOLAS GEVO SIDABUKKE (90/100)
  { studentId: 'usr-pd-3145017424', correctCount: 40, score: 100 }, // VII-8 - RIADO ANJELITA GULO (100/100)
  { studentId: 'usr-pd-0145285358', correctCount: 38, score: 95 }, // VII-8 - ROMA ULI NAINGGOLAN (95/100)
  { studentId: 'usr-pd-0143530499', correctCount: 38, score: 95 }, // VII-8 - SUCI AMELIA SIMAMORA (95/100)
  { studentId: 'usr-pd-0149536786', correctCount: 34, score: 85 }, // VII-8 - THEOFILUS GULO (85/100)
  { studentId: 'usr-pd-3145222571', correctCount: 40, score: 100 }, // VII-8 - VIO YESSELIN SINAMBELA (100/100)
  { studentId: 'usr-pd-0148190240', correctCount: 40, score: 100 }, // VII-1 - ALVARO GILBERT PARDOSI (100/100)
  { studentId: 'usr-pd-0141488674', correctCount: 39, score: 97.5 }, // VII-1 - BEATRIX DUMARIS SIHOMBING (97.5/100)
  { studentId: 'usr-pd-0137963046', correctCount: 40, score: 100 }, // VII-1 - BONIFACIUS AUBERT SIPAHUTAR (100/100)
  { studentId: 'usr-pd-0143558115', correctCount: 40, score: 100 }, // VII-1 - CALYSTA PATRICIA HABEAHAN (100/100)
  { studentId: 'usr-pd-0144591496', correctCount: 37, score: 92.5 }, // VII-1 - CHAEL APRILYO PARDEDE (92.5/100)
  { studentId: 'usr-pd-0138536637', correctCount: 40, score: 100 }, // VII-1 - DAREN WINARTO SITUMEANG (100/100)
  { studentId: 'usr-pd-0146333104', correctCount: 36, score: 90 }, // VII-1 - DIGARA ARSENIO NATHAN MEHA (90/100)
  { studentId: 'usr-pd-3135153419', correctCount: 40, score: 100 }, // VII-1 - DIMETRIUS SINAGA (100/100)
  { studentId: 'usr-pd-0142642703', correctCount: 40, score: 100 }, // VII-1 - ESTER AMELIA SIREGAR (100/100)
  { studentId: 'usr-pd-0145947854', correctCount: 38, score: 95 }, // VII-1 - EVANDRO NATHANAEL SIRINGO RINGO (95/100)
  { studentId: 'usr-pd-0134965466', correctCount: 39, score: 97.5 }, // VII-1 - GERALD MANGARAJA NADAPDAP (97.5/100)
  { studentId: 'usr-pd-3132913083', correctCount: 36, score: 90 }, // VII-1 - GILBERT HUTAGAOL (90/100)
  { studentId: 'usr-pd-0134004815', correctCount: 37, score: 92.5 }, // VII-1 - IKA ASARYA MARPAUNG (92.5/100)
  { studentId: 'usr-pd-0147034891', correctCount: 39, score: 97.5 }, // VII-1 - IVANA ALITHZA HUTABARAT (97.5/100)
  { studentId: 'usr-pd-3144784610', correctCount: 37, score: 92.5 }, // VII-1 - IVANA AVIGAIL PANJAITAN (92.5/100)
  { studentId: 'usr-pd-0143162782', correctCount: 39, score: 97.5 }, // VII-1 - PHILLIP LEGIESTO PRADIPTA SIREGAR (97.5/100)
  { studentId: 'usr-pd-0146073104', correctCount: 39, score: 97.5 }, // VII-1 - PRISCILLA HARIETTA SARAGIH (97.5/100)
  { studentId: 'usr-pd-3145122906', correctCount: 40, score: 100 }, // VII-1 - PUTRI HANAYUDA HUTAGALUNG (100/100)
  { studentId: 'usr-pd-0133459615', correctCount: 38, score: 95 }, // VII-1 - RAFAEL KRISTIAN GEA (95/100)
  { studentId: 'usr-pd-0141253925', correctCount: 39, score: 97.5 }, // VII-1 - REYMAR BENYDIKTUS SIBURIAN (97.5/100)
  { studentId: 'usr-pd-0148932093', correctCount: 40, score: 100 }, // VII-1 - SOFIE MIKAELA BATUBARA (100/100)
  { studentId: 'usr-pd-0141989037', correctCount: 39, score: 97.5 }, // VII-1 - SOJUAON DOMINGGOS SIANTURI (97.5/100)
  { studentId: 'usr-pd-0142693591', correctCount: 40, score: 100 }, // VII-1 - SYALOM JOHAN NATIGOR SIMAMORA (100/100)
  { studentId: 'usr-pd-0145643653', correctCount: 38, score: 95 }, // VII-1 - YESKA KARNIA SIAHAAN (95/100)
  { studentId: 'usr-pd-0143104914', correctCount: 40, score: 100 }, // VII-2 - ADELINA SWILA T. SIREGAR (100/100)
  { studentId: 'usr-pd-0137055950', correctCount: 40, score: 100 }, // VII-2 - ALVARO GAVRIEL SIHOMBING (100/100)
  { studentId: 'usr-pd-0143878502', correctCount: 39, score: 97.5 }, // VII-2 - ANNORA JOVITA SINAGA (97.5/100)
  { studentId: 'usr-pd-0147727945', correctCount: 39, score: 97.5 }, // VII-2 - ARTHA CHRISTY HUTABARAT (97.5/100)
  { studentId: 'usr-pd-0143456193', correctCount: 40, score: 100 }, // VII-2 - CAESAR BAUTISTA HUTABARAT (100/100)
  { studentId: 'usr-pd-0142874995', correctCount: 39, score: 97.5 }, // VII-2 - DEA ALEEZA PUTRI RAMBE (97.5/100)
  { studentId: 'usr-pd-0136321016', correctCount: 38, score: 95 }, // VII-2 - DHEA ANGELIKA SIBARANI (95/100)
  { studentId: 'usr-pd-0136405120', correctCount: 38, score: 95 }, // VII-2 - EVALEN CALISA GABE SIREGAR (95/100)
  { studentId: 'usr-pd-0136295681', correctCount: 37, score: 92.5 }, // VII-2 - FRANKENSTEIN LUMBANTOBING (92.5/100)
  { studentId: 'usr-pd-0139260789', correctCount: 37, score: 92.5 }, // VII-2 - GIZELLE NATHANIA LUBIS (92.5/100)
  { studentId: 'usr-pd-0148473023', correctCount: 40, score: 100 }, // VII-2 - GRATIA NOELA MANURUNG (100/100)
  { studentId: 'usr-pd-0145788597', correctCount: 39, score: 97.5 }, // VII-2 - LIEMTIO GORDYS M. SIMARMATA (97.5/100)
  { studentId: 'usr-pd-0143541327', correctCount: 40, score: 100 }, // VII-2 - LUISA SIMAMORA (100/100)
  { studentId: 'usr-pd-0142175124', correctCount: 39, score: 97.5 }, // VII-2 - MARCELLINO GREGORIUS SIHOMBING (97.5/100)
  { studentId: 'usr-pd-0141194175', correctCount: 40, score: 100 }, // VII-2 - MOSES CRISTOPHER HUTAGALUNG (100/100)
  { studentId: 'usr-pd-0131882740', correctCount: 38, score: 95 }, // VII-2 - NATANIEL ALVIN GULTOM (95/100)
  { studentId: 'usr-pd-0148773514', correctCount: 37, score: 92.5 }, // VII-2 - NOEL SEBASTIAN SITUMEANG (92.5/100)
  { studentId: 'usr-pd-0146171696', correctCount: 40, score: 100 }, // VII-2 - TRISTAN YEHONADOV SINAGA (100/100)
  { studentId: 'usr-pd-0136661135', correctCount: 40, score: 100 }, // VII-3 - ABELIA SEPTRIANDINY PANDIANGAN (100/100)
  { studentId: 'usr-pd-0148830323', correctCount: 40, score: 100 }, // VII-3 - AMELIA CHELSEA HUTABARAT (100/100)
  { studentId: 'usr-pd-0147625800', correctCount: 39, score: 97.5 }, // VII-3 - ANORA DANISA SIPAHUTAR (97.5/100)
  { studentId: 'usr-pd-0145269922', correctCount: 39, score: 97.5 }, // VII-3 - ANUGRAH JONA PRATAMA SILABAN (97.5/100)
  { studentId: 'usr-pd-0148493034', correctCount: 39, score: 97.5 }, // VII-3 - ATHALIA GRACE PASARIBU (97.5/100)
  { studentId: 'usr-pd-3147934013', correctCount: 39, score: 97.5 }, // VII-3 - CHERYL NATHANIA GULO (97.5/100)
  { studentId: 'usr-pd-3139447510', correctCount: 40, score: 100 }, // VII-3 - DELA LASE (100/100)
  { studentId: 'usr-pd-3130159056', correctCount: 40, score: 100 }, // VII-3 - DENDI KURNIAWAN WARUWU (100/100)
  { studentId: 'usr-pd-0147785855', correctCount: 36, score: 90 }, // VII-3 - DIO MARCELLO SIAHAAN (90/100)
  { studentId: 'usr-pd-3145669754', correctCount: 40, score: 100 }, // VII-3 - INDRI SIGALINGGING (100/100)
  { studentId: 'usr-pd-0131123380', correctCount: 40, score: 100 }, // VII-3 - IVANA BENETTA TAMBUNAN (100/100)
  { studentId: 'usr-pd-0133076083', correctCount: 35, score: 87.5 }, // VII-3 - JASON MORGAN SITOHANG (87.5/100)
  { studentId: 'usr-pd-3141673390', correctCount: 38, score: 95 }, // VII-3 - JOHANNES KRISTINATA SITOMPUL (95/100)
  { studentId: 'usr-pd-0141427832', correctCount: 37, score: 92.5 }, // VII-3 - MASTIUR SITOHANG (92.5/100)
  { studentId: 'usr-pd-3143195786', correctCount: 36, score: 90 }, // VII-3 - PATRA IMMANUEL SIHOMBING (90/100)
  { studentId: 'usr-pd-3145519075', correctCount: 40, score: 100 }, // VII-3 - RAFAEL SUAREZ SITUMEANG (100/100)
  { studentId: 'usr-pd-0149710856', correctCount: 40, score: 100 }, // VII-3 - REZA YUDHISTIRA SIAHAAN (100/100)
  { studentId: 'usr-pd-0143520541', correctCount: 39, score: 97.5 }, // VII-3 - RIVALDO NUSA C. HUTAGALUNG (97.5/100)
  { studentId: 'usr-pd-0133871574', correctCount: 36, score: 90 }, // VII-4 - ALTUR GEORGE EDWARD S. (90/100)
  { studentId: 'usr-pd-0145291841', correctCount: 39, score: 97.5 }, // VII-4 - AUDREY VALENCIA MANALU (97.5/100)
  { studentId: 'usr-pd-0141748084', correctCount: 37, score: 92.5 }, // VII-4 - BESTIND VANDUIKA PASARIBU (92.5/100)
  { studentId: 'usr-pd-3135476970', correctCount: 39, score: 97.5 }, // VII-4 - CARMEIONNA DARISSA MANULLANG (97.5/100)
  { studentId: 'usr-pd-0148651799', correctCount: 35, score: 87.5 }, // VII-4 - DHEO RIVANDI MANALU (87.5/100)
  { studentId: 'usr-pd-0142609828', correctCount: 40, score: 100 }, // VII-4 - FELICIA FEBE SHAKILA SITORUS (100/100)
  { studentId: 'usr-pd-0132809114', correctCount: 40, score: 100 }, // VII-4 - GIOVANNI R ANGELO LUBIS (100/100)
  { studentId: 'usr-pd-0149605609', correctCount: 35, score: 87.5 }, // VII-4 - JHIO ALFANDRA SITOMPUL (87.5/100)
  { studentId: 'usr-pd-0138910793', correctCount: 40, score: 100 }, // VII-4 - JOSUA Z. HUTAGALUNG (100/100)
  { studentId: 'usr-pd-3132147975', correctCount: 40, score: 100 }, // VII-4 - JOFAN HALOMOAN (100/100)
  { studentId: 'usr-pd-0144302194', correctCount: 37, score: 92.5 }, // VII-4 - LOVELY ZEIDA Q. LUMBANTOBING (92.5/100)
  { studentId: 'usr-pd-3137592103', correctCount: 40, score: 100 }, // VII-4 - LUISA STEPHANY BATUBARA (100/100)
  { studentId: 'usr-pd-0146872371', correctCount: 40, score: 100 }, // VII-4 - MACQUEEN RAFAEL PANE (100/100)
  { studentId: 'usr-pd-3142622358', correctCount: 40, score: 100 }, // VII-4 - NIHITA PASKAWATI SITUMORANG (100/100)
  { studentId: 'usr-pd-3139810132', correctCount: 39, score: 97.5 }, // VII-4 - NOVA JUDIKA HUTAURUK (97.5/100)
  { studentId: 'usr-pd-0142945626', correctCount: 39, score: 97.5 }, // VII-4 - SEANDY ROBERT S.M.SIANIPAR (97.5/100)
  { studentId: 'usr-pd-3148317917', correctCount: 40, score: 100 }, // VII-5 - ALVIN JOE MARBUN (100/100)
  { studentId: 'usr-pd-0147302410', correctCount: 40, score: 100 }, // VII-5 - ANGGUN SAH PUTRI LASE (100/100)
  { studentId: 'usr-pd-0148374553', correctCount: 38, score: 95 }, // VII-5 - ARGA TIFANI HUTABARAT (95/100)
  { studentId: 'usr-pd-0144247928', correctCount: 37, score: 92.5 }, // VII-5 - ARLAND NADIAU SIHITE (92.5/100)
  { studentId: 'usr-pd-0137538634', correctCount: 39, score: 97.5 }, // VII-5 - BELLA ASTRIVO BATUBARA (97.5/100)
  { studentId: 'usr-pd-0131348704', correctCount: 33, score: 82.5 }, // VII-5 - DERYS MAWARNI TAMPUBOLON (82.5/100)
  { studentId: 'usr-pd-3147104539', correctCount: 40, score: 100 }, // VII-5 - DWI NATASYA BR SIAGIAN (100/100)
  { studentId: 'usr-pd-3134273548', correctCount: 36, score: 90 }, // VII-5 - ENJELIKA MENDROFA (90/100)
  { studentId: 'usr-pd-0132780170', correctCount: 36, score: 90 }, // VII-5 - FEBIOLA ANGELICA BR SILABAN (90/100)
  { studentId: 'usr-pd-0141071999', correctCount: 33, score: 82.5 }, // VII-5 - SRI MASTIAN MY MARTINTUS ZALUKHU (82.5/100)
  { studentId: 'usr-pd-0145407679', correctCount: 38, score: 95 }, // VII-5 - WENDA YANI CANTIKA SIMATUPANG (95/100)
  { studentId: 'usr-pd-0142618948', correctCount: 39, score: 97.5 }, // VII-5 - WINNER JOY Y. SIPAHUTAR (97.5/100)
  { studentId: 'usr-pd-0128012155', correctCount: 35, score: 87.5 }, // VII-6 - ANGGI KARUNIA LASE (87.5/100)
  { studentId: 'usr-pd-0149024663', correctCount: 39, score: 97.5 }, // VII-6 - AVRILLIONY SAULINA PANGGABEAN (97.5/100)
  { studentId: 'usr-pd-0147475244', correctCount: 40, score: 100 }, // VII-6 - BELVANYA SECILLIA LUMBAN TOBING (100/100)
  { studentId: 'usr-pd-0147759647', correctCount: 39, score: 97.5 }, // VII-6 - DIKY MARTUA YEHEZKIEL PARDEDE (97.5/100)
  { studentId: 'usr-pd-0131379330', correctCount: 39, score: 97.5 }, // VII-6 - EUNIKE AFLIYANTI SARAGIH (97.5/100)
  { studentId: 'usr-pd-0144012189', correctCount: 37, score: 92.5 }, // VII-6 - FIRLIYANI GEA (92.5/100)
  { studentId: 'usr-pd-0136429651', correctCount: 35, score: 87.5 }, // VII-6 - GERAL SITOMPUL (87.5/100)
  { studentId: 'usr-pd-0144226032', correctCount: 39, score: 97.5 }, // VII-6 - GLANZ JADEN PANGGABEAN (97.5/100)
  { studentId: 'usr-pd-0142724424', correctCount: 38, score: 95 }, // VII-6 - LIONEL ABRAHAM PANGGABEAN (95/100)
  { studentId: 'usr-pd-0137444132', correctCount: 39, score: 97.5 }, // VII-6 - RIVANO OKTAVIAN NAIBAHO (97.5/100)
  { studentId: 'usr-pd-3137698660', correctCount: 38, score: 95 }, // VII-6 - RUT CINTA YULINA SILABAN (95/100)
  { studentId: 'usr-pd-0149178298', correctCount: 38, score: 95 }, // VII-6 - SAURMAULINA WARUWU (95/100)
  { studentId: 'usr-pd-3148029734', correctCount: 40, score: 100 }, // VII-7 - ANGELIA HONESTYNA SIPAHUTAR (100/100)
  { studentId: 'usr-pd-0144942075', correctCount: 37, score: 92.5 }, // VII-7 - AXEL SITUMEANG (92.5/100)
  { studentId: 'usr-pd-0142971063', correctCount: 39, score: 97.5 }, // VII-7 - AZALIA IYEN KRISHENA SIMANJUNTAK (97.5/100)
  { studentId: 'usr-pd-3144997973', correctCount: 38, score: 95 }, // VII-7 - EVAN PRATAMA HUTABARAT (95/100)
  { studentId: 'usr-pd-3145767925', correctCount: 38, score: 95 }, // VII-7 - GRACE CELIN BR HUTAGALUNG (95/100)
  { studentId: 'usr-pd-3143559485', correctCount: 39, score: 97.5 }, // VII-7 - HAN SIPAHUTAR (97.5/100)
  { studentId: 'usr-pd-3142172524', correctCount: 37, score: 92.5 }, // VII-7 - PUTRA ZILIWU (92.5/100)
  { studentId: 'usr-pd-3148034237', correctCount: 38, score: 95 }, // VII-7 - PUTRI NANDA MENDROFA (95/100)
  { studentId: 'usr-pd-0133523000', correctCount: 33, score: 82.5 }, // VII-7 - RICKY WILLIAM FU'NF SILALAHI (82.5/100)
  { studentId: 'usr-pd-3146514435', correctCount: 40, score: 100 }, // VII-7 - SARAH LUCIA SILALAHI (100/100)
  { studentId: 'usr-pd-0142953028', correctCount: 35, score: 87.5 }, // VII-7 - SHANIA LESTARI SIMAMORA (87.5/100)
  { studentId: 'usr-pd-0134655812', correctCount: 40, score: 100 }, // VII-7 - SOPIA ELISABET SIREGAR (100/100)
  { studentId: 'usr-pd-0146734915', correctCount: 22, score: 55 }, // VII-7 - WAHYU APRILLIO HUTABARAT (55/100)
  { studentId: 'usr-pd-0143328850', correctCount: 34, score: 85 }, // VII-1 - GENESIA AGUSTINA SILALAHI (85/100)
  { studentId: 'usr-pd-0141703232', correctCount: 34, score: 85 }, // VII-2 - BERKAT MIKAEL CORNELIUS BERUTU (85/100)
  { studentId: 'usr-pd-3142477645', correctCount: 33, score: 83 }, // VII-4 - PUAN GOGO AGATHA LUMBANTORUAN (83/100)
  { studentId: 'usr-pd-0145848733', correctCount: 38, score: 95 }, // VII-5 - AXELLA DAMETTA MANALU (95/100)
  { studentId: 'usr-pd-3148814628', correctCount: 37, score: 93 }, // VII-5 - CHRISTOFEL KYRIE ELEISON SIAHAAN (93/100)
  { studentId: 'usr-pd-3145972164', correctCount: 39, score: 98 }, // VII-5 - ELISABETH CHRISTINE HUTAGALUNG (98/100)
  { studentId: 'usr-pd-0146505265', correctCount: 39, score: 98 }, // VII-5 - FELIX RAFAEL MANGIRING PURBA (98/100)
  { studentId: 'usr-pd-0142290727', correctCount: 22, score: 55 }, // VII-6 - REY ORLANDO ZIGGY MARPAUNG (55/100)
  { studentId: 'usr-pd-3143976797', correctCount: 32, score: 80 }, // VII-7 - JOYCE ATIKA BANJARNAHOR (80/100)
  { studentId: 'usr-pd-0146224235', correctCount: 31, score: 78 }, // VII-7 - FIRMAN DAUS ZEBUA (78/100)
  { studentId: 'usr-pd-0145505343', correctCount: 20, score: 50 }, // VII-8 - GHIDEON PRATAMA LUBIS (50/100)
  { studentId: 'usr-pd-0143827900', correctCount: 34, score: 85 }, // VII-8 - LEO MARSEL SIHOMBING (85/100)
  { studentId: 'usr-pd-0142249613', correctCount: 35, score: 88 }, // VII-8 - MAYSHIN ADE CLAUDIA SITOMPUL (88/100)
  { studentId: 'usr-pd-0144799535', correctCount: 36, score: 90 }, // VII-8 - ROLAN AGUS SAPUTRA LUBIS (90/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PAK_VII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PAK_VII_IMPORTED_SCORES: PakViiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PAK_VII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PAK_VII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPakViiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PAK_VII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pak-vii`,
      examId: PAK_VII_EXAM_ID,
      examDate: examDateFallback,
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
      attendanceNotes: 'Nilai resmi Pendidikan Agama Kristen Protestan & Budi Pekerti Kelas VII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi PAK VII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPakViiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti',
    code: PAK_VII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (VII-1 s/d VII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
