// Imported official Pendidikan Agama Kristen Kelas IX scores from PAS PDF (140 rows) + HPAS kertas (6 entries)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PakIxScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PAK_IX_EXAM_ID = 'pas-draft-h5-pak-ix';

const RAW_PAK_IX_IMPORTED_SCORES: PakIxScoreEntry[] = [
  { studentId: 'usr-pd-0114187295', correctCount: 39, score: 97.5 }, // IX-1 - AMIN EXCELCIS DEO ZEBUA (97.5/100)
  { studentId: 'usr-pd-0126256125', correctCount: 37, score: 92.5 }, // IX-1 - ANDI BONTOR LUMBAN GAOL (92.5/100)
  { studentId: 'usr-pd-0123999624', correctCount: 38, score: 95 }, // IX-1 - CAROLINE VANESSA ROITO SIMBOLON (95/100)
  { studentId: 'usr-pd-0129243989', correctCount: 39, score: 97.5 }, // IX-1 - DEVI TRIXIE SIANIPAR (97.5/100)
  { studentId: 'usr-pd-0127367819', correctCount: 37, score: 92.5 }, // IX-1 - EIRENE ELISABETH NAPITUPULU (92.5/100)
  { studentId: 'usr-pd-0126597033', correctCount: 36, score: 90 }, // IX-1 - ELON R.M. SIMATUPANG (90/100)
  { studentId: 'usr-pd-0114185453', correctCount: 38, score: 95 }, // IX-1 - FANESA KRIS NATALIA ZALUKHU (95/100)
  { studentId: 'usr-pd-0127305483', correctCount: 37, score: 92.5 }, // IX-1 - GEORGE R. IMMANUEL LUBIS (92.5/100)
  { studentId: 'usr-pd-0127767870', correctCount: 36, score: 90 }, // IX-1 - GLORY CHRISTINE HUTAGALUNG (90/100)
  { studentId: 'usr-pd-0122745272', correctCount: 38, score: 95 }, // IX-1 - JERICO SIGALINGGING (95/100)
  { studentId: 'usr-pd-0128241297', correctCount: 38, score: 95 }, // IX-1 - JESHARD FARREL M LUMBANTORUAN (95/100)
  { studentId: 'usr-pd-0122391803', correctCount: 36, score: 90 }, // IX-1 - JOGI HUTAURUK (90/100)
  { studentId: 'usr-pd-0113693999', correctCount: 37, score: 92.5 }, // IX-1 - NOEL DEVONALDO MANALU (92.5/100)
  { studentId: 'usr-pd-0127080942', correctCount: 35, score: 87.5 }, // IX-1 - PAUL STEVEN PASARIBU (87.5/100)
  { studentId: 'usr-pd-3122419169', correctCount: 38, score: 95 }, // IX-1 - REFELICIA LUMBAN BATU (95/100)
  { studentId: 'usr-pd-0129099161', correctCount: 37, score: 92.5 }, // IX-1 - SALOMITA BR. TARIGAN (92.5/100)
  { studentId: 'usr-pd-0123447426', correctCount: 38, score: 95 }, // IX-1 - SEBASTIAN MARHEN DAUD SIHOMBING (95/100)
  { studentId: 'usr-pd-0121336318', correctCount: 38, score: 95 }, // IX-1 - VIOLA ELITA GULTOM (9-2) (95/100)
  { studentId: 'usr-pd-0129941269', correctCount: 39, score: 97.5 }, // IX-1 - YOLANDA TERESA SITORUS (97.5/100)
  { studentId: 'usr-pd-0124739952', correctCount: 36, score: 90 }, // IX-2 - AGNES HENLY WICAKSANA SINAGA (90/100)
  { studentId: 'usr-pd-0124539823', correctCount: 37, score: 92.5 }, // IX-2 - ANGGITO TZURIEL SIHOTANG (92.5/100)
  { studentId: 'usr-pd-0123689967', correctCount: 40, score: 100 }, // IX-2 - BASTIAN TEGAR HONDRO (100/100)
  { studentId: 'usr-pd-0122000658', correctCount: 38, score: 95 }, // IX-2 - CHRISTIN CLARISSA SIREGAR (95/100)
  { studentId: 'usr-pd-0112155778', correctCount: 37, score: 92.5 }, // IX-2 - CINDY MANUELA BATUBARA (92.5/100)
  { studentId: 'usr-pd-0114159597', correctCount: 38, score: 95 }, // IX-2 - ERPAN GIBSON HUTABARAT (95/100)
  { studentId: 'usr-pd-0128441230', correctCount: 38, score: 95 }, // IX-2 - FIFI ALISA SITORUS (9-10) (95/100)
  { studentId: 'usr-pd-0115725925', correctCount: 38, score: 95 }, // IX-2 - HOLIJOY SHINE SARUKSUK (95/100)
  { studentId: 'usr-pd-0126475686', correctCount: 37, score: 92.5 }, // IX-2 - IRA GANDA ULI SINAGA (92.5/100)
  { studentId: 'usr-pd-0128753221', correctCount: 37, score: 92.5 }, // IX-2 - IVANDER NOEL KETAREN (92.5/100)
  { studentId: 'usr-pd-0126845737', correctCount: 36, score: 90 }, // IX-2 - JASTIN ELVEREDO SIPAHUTAR (90/100)
  { studentId: 'usr-pd-0127292498', correctCount: 38, score: 95 }, // IX-2 - JESIKA KRISTIANI SIALLAGAN (95/100)
  { studentId: 'usr-pd-3123470988', correctCount: 33, score: 82.5 }, // IX-2 - JHESEN M.P. SIMANJUNTAK (82.5/100)
  { studentId: 'usr-pd-0126133883', correctCount: 37, score: 92.5 }, // IX-2 - JONATHAN DOMINGGO MANURUNG (92.5/100)
  { studentId: 'usr-pd-0125958896', correctCount: 38, score: 95 }, // IX-2 - MIKHA GRACIA MANALU (95/100)
  { studentId: 'usr-pd-3128604108', correctCount: 37, score: 92.5 }, // IX-2 - MIKHAELA GRACE SIMANJUNTAK (92.5/100)
  { studentId: 'usr-pd-0119482813', correctCount: 38, score: 95 }, // IX-2 - NADIN OLIVIA SIMANJUNTAK (95/100)
  { studentId: 'usr-pd-0125223340', correctCount: 37, score: 92.5 }, // IX-2 - NADINE THERESIA SIGALINGGING (92.5/100)
  { studentId: 'usr-pd-0126331084', correctCount: 38, score: 95 }, // IX-2 - RACHEL CAROLINA SIMANJUNTAK (95/100)
  { studentId: 'usr-pd-0113909253', correctCount: 33, score: 82.5 }, // IX-2 - RIA KRISTINA SIMANGUNSONG (9-3) (82.5/100)
  { studentId: 'usr-pd-0116449299', correctCount: 38, score: 95 }, // IX-2 - ROMIAN YUSNI MAGDALENA (9-3) (95/100)
  { studentId: 'usr-pd-0121976458', correctCount: 38, score: 95 }, // IX-2 - ROSINAR ANGELIA MARTA SIAHAAN (9-3) (95/100)
  { studentId: 'usr-pd-0125718439', correctCount: 38, score: 95 }, // IX-2 - WILIAM SAPUTRA TELAUMBANUA (9-3) (95/100)
  { studentId: 'usr-pd-0111104694', correctCount: 37, score: 92.5 }, // IX-3 - AESTHECYA SYALOMITHA PUTRI SIREGAR (92.5/100)
  { studentId: 'usr-pd-3124296679', correctCount: 35, score: 87.5 }, // IX-3 - ANDIKA GEA (87.5/100)
  { studentId: 'usr-pd-0128775836', correctCount: 39, score: 97.5 }, // IX-3 - ANGELINA WAHYUNI LASE (97.5/100)
  { studentId: 'usr-pd-0129257948', correctCount: 38, score: 95 }, // IX-3 - BASTIAN SEREP SITANGGANG (95/100)
  { studentId: 'usr-pd-0128562181', correctCount: 38, score: 95 }, // IX-3 - BHAKTI HERMANSYAH WARUWU (95/100)
  { studentId: 'usr-pd-0127214834', correctCount: 34, score: 85 }, // IX-3 - DICKY MIRACLE MARBUN (85/100)
  { studentId: 'usr-pd-0125335639', correctCount: 40, score: 100 }, // IX-3 - ELSHA VIONA SIBURIAN (100/100)
  { studentId: 'usr-pd-0126149502', correctCount: 38, score: 95 }, // IX-3 - ELVINA MARYANTI TAMPUBOLON (95/100)
  { studentId: 'usr-pd-0127346578', correctCount: 35, score: 87.5 }, // IX-3 - GABRIELO SANCHES BATUBARA (87.5/100)
  { studentId: 'usr-pd-3120777266', correctCount: 38, score: 95 }, // IX-3 - JELSIN ZEBUA (95/100)
  { studentId: 'usr-pd-0118837182', correctCount: 38, score: 95 }, // IX-3 - JONATHAN ZEGA (9-4) (95/100)
  { studentId: 'usr-pd-0113404073', correctCount: 36, score: 90 }, // IX-3 - KENZIO SIPAHUTAR (9-4) (90/100)
  { studentId: 'usr-pd-0124825532', correctCount: 37, score: 92.5 }, // IX-3 - NAHUM IMANUEL LAHAGU (9-4) (92.5/100)
  { studentId: 'usr-pd-0124630029', correctCount: 36, score: 90 }, // IX-3 - NOVAL MAULANA WIJAYANTO (9-4) (90/100)
  { studentId: 'usr-pd-3112200149', correctCount: 36, score: 90 }, // IX-3 - RAFAEL CORNELIUS SIMANJUNTAK (9-4) (90/100)
  { studentId: 'usr-pd-0127785516', correctCount: 34, score: 85 }, // IX-3 - RAIN NADO HUTAGALUNG (9-4) (85/100)
  { studentId: 'usr-pd-0123496412', correctCount: 37, score: 92.5 }, // IX-3 - REVANA PEBRIDIANTY SIAHAAN (9-4) (92.5/100)
  { studentId: 'usr-pd-0124809769', correctCount: 34, score: 85 }, // IX-3 - SEAN DIEGO TAMBUNAN (9-10) (85/100)
  { studentId: 'usr-pd-0126388895', correctCount: 39, score: 97.5 }, // IX-3 - YEHEKIEL REIHAN HUTABARAT (9-4) (97.5/100)
  { studentId: 'usr-pd-0121588260', correctCount: 38, score: 95 }, // IX-3 - YULI SANDRA NATHANIA PANGGABEAN (9-4) (95/100)
  { studentId: 'usr-pd-0126798443', correctCount: 38, score: 95 }, // IX-3 - YUNITA PUTRI GULTOM (9-4) (95/100)
  { studentId: 'usr-pd-0127444042', correctCount: 38, score: 95 }, // IX-4 - CALLISTA DESTANI ZALUKHU (95/100)
  { studentId: 'usr-pd-0129549812', correctCount: 33, score: 82.5 }, // IX-4 - DESI INDRIANI NAINGGOLAN (82.5/100)
  { studentId: 'usr-pd-0122218455', correctCount: 33, score: 82.5 }, // IX-4 - EDO SURYA SAPUTRA MANALU (82.5/100)
  { studentId: 'usr-pd-0129106769', correctCount: 38, score: 95 }, // IX-4 - FRANSISKA OLIVIA SINAGA (95/100)
  { studentId: 'usr-pd-0113728679', correctCount: 38, score: 95 }, // IX-4 - HESEKIEL OKTO MARGANDA NAIBAHO (95/100)
  { studentId: 'usr-pd-0119413817', correctCount: 38, score: 95 }, // IX-4 - LEXXI VIERRE PASARIBU (95/100)
  { studentId: 'usr-pd-0124094202', correctCount: 38, score: 95 }, // IX-4 - LUSIANA H.FABIOLA SITOMPUL (95/100)
  { studentId: 'usr-pd-3126508550', correctCount: 34, score: 85 }, // IX-4 - MELVA REPIANTI SIMANJUNTAK (85/100)
  { studentId: 'usr-pd-0119880239', correctCount: 37, score: 92.5 }, // IX-4 - MISAEL FRIDOLIN HALAWA (92.5/100)
  { studentId: 'usr-pd-0124883223', correctCount: 37, score: 92.5 }, // IX-4 - MYCHEL FERNANDA HUTAGALUNG (9-5) (92.5/100)
  { studentId: 'usr-pd-0122339741', correctCount: 37, score: 92.5 }, // IX-4 - PEACENA PUTRI PANGGABEAN (9-5) (92.5/100)
  { studentId: 'usr-pd-3129135470', correctCount: 38, score: 95 }, // IX-4 - RENDI ELION LASE (9-5) (95/100)
  { studentId: 'usr-pd-0125798397', correctCount: 38, score: 95 }, // IX-4 - RISDO ZIEL ULI SILALAHI (9-5) (95/100)
  { studentId: 'usr-pd-0124628525', correctCount: 35, score: 87.5 }, // IX-4 - ROHANDREAS PATRICK HUTAGALUNG (9-5) (87.5/100)
  { studentId: 'usr-pd-0128620913', correctCount: 39, score: 97.5 }, // IX-4 - RUBIA CAHAYA MANURUNG (9-5) (97.5/100)
  { studentId: 'usr-pd-3121674866', correctCount: 38, score: 95 }, // IX-4 - SEGEN GIVRAEN M. HUTABARAT (9-5) (95/100)
  { studentId: 'usr-pd-0123109411', correctCount: 35, score: 87.5 }, // IX-4 - SELA ROGATE MAULINA MANALU (9-5) (87.5/100)
  { studentId: 'usr-pd-0105919974', correctCount: 36, score: 90 }, // IX-5 - BOI KRISMAN ZEBUA (90/100)
  { studentId: 'usr-pd-0128227083', correctCount: 38, score: 95 }, // IX-5 - CAHAYA KASIH LESTARI LAOLI (95/100)
  { studentId: 'usr-pd-0123349543', correctCount: 38, score: 95 }, // IX-5 - DANIEL TAMPUBOLON (9-10) (95/100)
  { studentId: 'usr-pd-0116559975', correctCount: 37, score: 92.5 }, // IX-5 - DINDA PURNAMA SARI GEA (92.5/100)
  { studentId: 'usr-pd-0117469326', correctCount: 38, score: 95 }, // IX-5 - EDYSON SINAGA (95/100)
  { studentId: 'usr-pd-0114112186', correctCount: 38, score: 95 }, // IX-5 - EMELINE SHALOMITA SIREGAR (95/100)
  { studentId: 'usr-pd-0126356348', correctCount: 37, score: 92.5 }, // IX-5 - FINE ARDELITA ZENDRATO (92.5/100)
  { studentId: 'usr-pd-0125797213', correctCount: 35, score: 87.5 }, // IX-5 - JHORDAN KANA (87.5/100)
  { studentId: 'usr-pd-0125950185', correctCount: 38, score: 95 }, // IX-5 - MIMO FRICO SIREGAR (9-6) (95/100)
  { studentId: 'usr-pd-0128818375', correctCount: 38, score: 95 }, // IX-5 - OLIVIA KRISTIN LASE (9-6) (95/100)
  { studentId: 'usr-pd-0122992771', correctCount: 37, score: 92.5 }, // IX-5 - RANDY SYAPUTRA TOGATOROP (9-10) (92.5/100)
  { studentId: 'usr-pd-0113095297', correctCount: 37, score: 92.5 }, // IX-5 - REZEKI CHRISTYAN SITEPU (9-6) (92.5/100)
  { studentId: 'usr-pd-0115517678', correctCount: 34, score: 85 }, // IX-5 - RISKI ARDIAN GULO (9-6) (85/100)
  { studentId: 'usr-pd-0122696839', correctCount: 34, score: 85 }, // IX-5 - ROSMAYANTI GULTOM (9-6) (85/100)
  { studentId: 'usr-pd-3125601826', correctCount: 37, score: 92.5 }, // IX-5 - SANDY KRISTIAN MATONDANG (9-6) (92.5/100)
  { studentId: 'usr-pd-0124581815', correctCount: 38, score: 95 }, // IX-5 - YOHANA FLARA NADAPDAP (9-6) (95/100)
  { studentId: 'usr-pd-0128892736', correctCount: 36, score: 90 }, // IX-6 - AMYOKA FLUNE HUTAGALUNG (90/100)
  { studentId: 'usr-pd-0119643961', correctCount: 39, score: 97.5 }, // IX-6 - BINTANG EBI AGEL NASUTION (97.5/100)
  { studentId: 'usr-pd-0111559320', correctCount: 37, score: 92.5 }, // IX-6 - EIBER KARLSON MENDROFA (9-10) (92.5/100)
  { studentId: 'usr-pd-0124885703', correctCount: 35, score: 87.5 }, // IX-6 - ESY SUSANTRI SITOMPUL (9-7) (87.5/100)
  { studentId: 'usr-pd-0127862957', correctCount: 39, score: 97.5 }, // IX-6 - GRACIA FEBRIYANI PAKPAHAN (9-7) (97.5/100)
  { studentId: 'usr-pd-0128305958', correctCount: 37, score: 92.5 }, // IX-6 - GRESYA AURORA HUTABARAT (9-7) (92.5/100)
  { studentId: 'usr-pd-0126343429', correctCount: 38, score: 95 }, // IX-6 - KLARISA KRISTIANI SAMOSIR (9-7) (95/100)
  { studentId: 'usr-pd-0115662550', correctCount: 32, score: 80 }, // IX-6 - LEONARDO HASIHOLAN SIANTURI (9-7) (80/100)
  { studentId: 'usr-pd-0122343897', correctCount: 34, score: 85 }, // IX-6 - LIANA ELEORA SIMANJUNTAK (9-7) (85/100)
  { studentId: 'usr-pd-0121983610', correctCount: 38, score: 95 }, // IX-6 - MARKUS SILITONGA (9-10) (95/100)
  { studentId: 'usr-pd-0127176539', correctCount: 34, score: 85 }, // IX-6 - NESYA ALRIANI LUMBAN GAOL (9-7) (85/100)
  { studentId: 'usr-pd-3125289225', correctCount: 39, score: 97.5 }, // IX-6 - PASKA APRILIA HUTAGALUNG (9-7) (97.5/100)
  { studentId: 'usr-pd-0123234917', correctCount: 38, score: 95 }, // IX-6 - RAJA HAHOLONGAN HUTABARAT (9-7) (95/100)
  { studentId: 'usr-pd-0115178923', correctCount: 38, score: 95 }, // IX-6 - VIOLA GRACELLA SINAGA (9-7) (95/100)
  { studentId: 'usr-pd-0123564498', correctCount: 38, score: 95 }, // IX-7 - ALEX NATHANAEL SINAGA (95/100)
  { studentId: 'usr-pd-0126508119', correctCount: 39, score: 97.5 }, // IX-7 - BRYAN ALFREDY SIREGAR (9-8) (97.5/100)
  { studentId: 'usr-pd-0126400259', correctCount: 33, score: 82.5 }, // IX-7 - DJOSUA ADVENTINO NAINGGOLAN (9-8) (82.5/100)
  { studentId: 'usr-pd-0129944789', correctCount: 38, score: 95 }, // IX-7 - JANE MARRIAM VALENCIA SIANTURI (9-8) (95/100)
  { studentId: 'usr-pd-0122107897', correctCount: 38, score: 95 }, // IX-7 - KASIH YOELISTY NATASYA SITORUS (9-7) (95/100)
  { studentId: 'usr-pd-0128807506', correctCount: 38, score: 95 }, // IX-7 - KETTY SETIA HARUM SIMBOLON (9-8) (95/100)
  { studentId: 'usr-pd-0124724995', correctCount: 38, score: 95 }, // IX-7 - METTY CHRISTINE L.TOBING (9-10) (95/100)
  { studentId: 'usr-pd-0124571885', correctCount: 37, score: 92.5 }, // IX-7 - SESILIA RAVENA DAMEULI ARITONANG (9-8) (92.5/100)
  { studentId: 'usr-pd-0129832454', correctCount: 37, score: 92.5 }, // IX-7 - SILIADI HAREFA (9-8) (92.5/100)
  { studentId: 'usr-pd-0128390073', correctCount: 37, score: 92.5 }, // IX-7 - VIONA KASIH APRIL SILABAN (9-10) (92.5/100)
  { studentId: 'usr-pd-0127587051', correctCount: 37, score: 92.5 }, // IX-8 - CHRISTIAN EVANTINO TARIGAN (9-10) (92.5/100)
  { studentId: 'usr-pd-0123964901', correctCount: 36, score: 90 }, // IX-8 - DEA HARTATI LAROSA (90/100)
  { studentId: 'usr-pd-0121468242', correctCount: 37, score: 92.5 }, // IX-8 - FRANS JUNIOR ZENDRATO (9-9) (92.5/100)
  { studentId: 'usr-pd-3121733389', correctCount: 35, score: 87.5 }, // IX-8 - GLESIA NAINGGOLAN (9-9) (87.5/100)
  { studentId: 'usr-pd-0123786360', correctCount: 37, score: 92.5 }, // IX-8 - JENY OLIVIA HUTAGALUNG (9-9) (92.5/100)
  { studentId: 'usr-pd-0129121304', correctCount: 38, score: 95 }, // IX-8 - JOAS PATRYAS TAMPUBOLON (9-10) (95/100)
  { studentId: 'usr-pd-3120134017', correctCount: 28, score: 70 }, // IX-8 - JOVELYN CINDY ZIPORA SITOMPUL (9-9) (70/100)
  { studentId: 'usr-pd-0122842778', correctCount: 38, score: 95 }, // IX-8 - MARANATA NABABAN (9-9) (95/100)
  { studentId: 'usr-pd-0124282745', correctCount: 38, score: 95 }, // IX-8 - NADIN CANDRAWINATA SITOMPUL (9-9) (95/100)
  { studentId: 'usr-pd-3122008801', correctCount: 35, score: 87.5 }, // IX-8 - NALDO ANDRYAN SIMBOLON (9-10) (87.5/100)
  { studentId: 'usr-pd-3123168514', correctCount: 38, score: 95 }, // IX-8 - PASKA ARIO HALAWA (9-10) (95/100)
  { studentId: 'usr-pd-0121650279', correctCount: 36, score: 90 }, // IX-8 - PHILIPI GOHAN BLESSIUS SIMANJUNTAK (9-9) (90/100)
  { studentId: 'usr-pd-0114410483', correctCount: 36, score: 90 }, // IX-8 - PUTRI SRI AYU NABABAN (9-10) (90/100)
  { studentId: 'usr-pd-0124727215', correctCount: 30, score: 75 }, // IX-8 - RAHEL QUASI MODO GENITI TAMBUNAN (9-9) (75/100)
  { studentId: 'usr-pd-0125304870', correctCount: 33, score: 82.5 }, // IX-8 - RICARDO SAMUEL HUTAPEA (9-10) (82.5/100)
  { studentId: 'usr-pd-0129163479', correctCount: 37, score: 92.5 }, // IX-8 - SENSEN PANGGABEAN (9-9) (92.5/100)
  { studentId: 'usr-pd-0119722851', correctCount: 37, score: 92.5 }, // IX-8 - YONATAN LIARIS SIMAMORA (9-10) (92.5/100)
  { studentId: 'usr-pd-0121516320', correctCount: 33, score: 83 }, // IX-6 - DOMINICO SIREGAR (9-7) (83/100)
  { studentId: 'usr-pd-0129552321', correctCount: 32, score: 80 }, // IX-6 - HENDRIAN JOSEPH M MARPAUNG (9-7) (80/100)
  { studentId: 'usr-pd-0123173479', correctCount: 38, score: 95 }, // IX-7 - ARTA MANNA SIREGAR (9-8) (95/100)
  { studentId: 'usr-pd-0114339801', correctCount: 39, score: 98 }, // IX-7 - SELFINA LAOLI (9-8) (98/100)
  { studentId: 'usr-pd-0111592679', correctCount: 38, score: 95 }, // IX-7 - WILLIAN SIAHAAN (9-8) (95/100)
  { studentId: 'usr-pd-0114860982', correctCount: 32, score: 80 }, // IX-8 - BEATRIX FEDORA MANURUNG (9-10) (80/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PAK_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PAK_IX_IMPORTED_SCORES: PakIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PAK_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PAK_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPakIxSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PAK_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-pas-draft-h5-pak-ix`,
      examId: PAK_IX_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'IX'}`,
      startedAt: '07:30:00',
      finishedAt: '09:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Pendidikan Agama Kristen Protestan & Budi Pekerti Kelas IX (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi PAK IX (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPakIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Agama Kristen Protestan & Budi Pekerti',
    code: PAK_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Pendidikan Agama Kristen Protestan & Budi Pekerti (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
