// Imported official Seni Budaya Kelas IX scores from SENI_BUDAYA_NILAI_9 PDF (IX-1 through IX-8)
// Converted raw correct counts (X / 40) to 0-100 scale: Number(((correct / 40) * 100).toFixed(1)) (2.5 pts/soal).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface SbkIxScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const SBK_IX_EXAM_ID = 'pas-draft-h3-sbk-ix';

const RAW_SBK_IX_IMPORTED_SCORES: SbkIxScoreEntry[] = [
  { studentId: 'usr-pd-0114187295', correctCount: 31, score: 77.5 }, // IX-1 - AMIN EXCELCIS DEO ZEBUA (31/40 => 77.5)
  { studentId: 'usr-pd-0126256125', correctCount: 38, score: 95 }, // IX-1 - ANDI BONTOR LUMBAN GAOL (38/40 => 95)
  { studentId: 'usr-pd-0123999624', correctCount: 33, score: 82.5 }, // IX-1 - CAROLINE VANESSA ROITO SIMBOLON (33/40 => 82.5)
  { studentId: 'usr-pd-0129243989', correctCount: 40, score: 100 }, // IX-1 - DEVI TRIXIE SIANIPAR (40/40 => 100)
  { studentId: 'usr-pd-0127367819', correctCount: 38, score: 95 }, // IX-1 - EIRENE ELISABETH NAPITUPULU (38/40 => 95)
  { studentId: 'usr-pd-0126597033', correctCount: 31, score: 77.5 }, // IX-1 - ELON R.M. SIMATUPANG (31/40 => 77.5)
  { studentId: 'usr-pd-0114185453', correctCount: 38, score: 95 }, // IX-1 - FANESA KRIS NATALIA ZALUKHU (38/40 => 95)
  { studentId: 'usr-pd-0121086664', correctCount: 35, score: 87.5 }, // IX-1 - FEBRIAN VALENTINO SIMATUPANG (35/40 => 87.5)
  { studentId: 'usr-pd-0126252449', correctCount: 37, score: 92.5 }, // IX-1 - FITRI RONANA PASARIBU (37/40 => 92.5)
  { studentId: 'usr-pd-0127305483', correctCount: 31, score: 77.5 }, // IX-1 - GEORGE R. IMMANUEL LUBIS (31/40 => 77.5)
  { studentId: 'usr-pd-0127767870', correctCount: 37, score: 92.5 }, // IX-1 - GLORY CHRISTINE HUTAGALUNG (37/40 => 92.5)
  { studentId: 'usr-pd-0122745272', correctCount: 31, score: 77.5 }, // IX-1 - JERICO SIGALINGGING (31/40 => 77.5)
  { studentId: 'usr-pd-0128241297', correctCount: 31, score: 77.5 }, // IX-1 - JESHARD FARREL M LUMBANTORUAN (31/40 => 77.5)
  { studentId: 'usr-pd-0122391803', correctCount: 33, score: 82.5 }, // IX-1 - JOGI HUTAURUK (33/40 => 82.5)
  { studentId: 'usr-pd-3124404260', correctCount: 35, score: 87.5 }, // IX-1 - MARITZA AULIA PUTRI (35/40 => 87.5)
  { studentId: 'usr-pd-0129365005', correctCount: 30, score: 75 }, // IX-1 - MEIMAN MORTA NDRAHA (30/40 => 75)
  { studentId: 'usr-pd-0121862177', correctCount: 35, score: 87.5 }, // IX-1 - MUHAMMAD DAFFA HUTAURUK (35/40 => 87.5)
  { studentId: 'usr-pd-0113693999', correctCount: 30, score: 75 }, // IX-1 - NOEL DEVONALDO MANALU (30/40 => 75)
  { studentId: 'usr-pd-0127080942', correctCount: 39, score: 97.5 }, // IX-1 - PAUL STEVEN PASARIBU (39/40 => 97.5)
  { studentId: 'usr-pd-3123306810', correctCount: 33, score: 82.5 }, // IX-1 - RAFID KAMIL PANGGABEAN (33/40 => 82.5)
  { studentId: 'usr-pd-3122419169', correctCount: 36, score: 90 }, // IX-1 - REFELICIA LUMBAN BATU (36/40 => 90)
  { studentId: 'usr-pd-0129099161', correctCount: 39, score: 97.5 }, // IX-1 - SALOMITA BR. TARIGAN (39/40 => 97.5)
  { studentId: 'usr-pd-3117988811', correctCount: 30, score: 75 }, // IX-1 - SATRYO WANDANA PUTRI (30/40 => 75)
  { studentId: 'usr-pd-0123447426', correctCount: 38, score: 95 }, // IX-1 - SEBASTIAN MARHEN DAUD SIHOMBING (38/40 => 95)
  { studentId: 'usr-pd-0118810611', correctCount: 35, score: 87.5 }, // IX-1 - SHAFA AFIFA SIMATUPANG (9-2) (35/40 => 87.5)
  { studentId: 'usr-pd-0121336318', correctCount: 36, score: 90 }, // IX-1 - VIOLA ELITA GULTOM (9-2) (36/40 => 90)
  { studentId: 'usr-pd-0129941269', correctCount: 40, score: 100 }, // IX-1 - YOLANDA TERESA SITORUS (40/40 => 100)
  { studentId: 'usr-pd-0124739952', correctCount: 35, score: 87.5 }, // IX-2 - AGNES HENLY WICAKSANA SINAGA (35/40 => 87.5)
  { studentId: 'usr-pd-0124539823', correctCount: 37, score: 92.5 }, // IX-2 - ANGGITO TZURIEL SIHOTANG (37/40 => 92.5)
  { studentId: 'usr-pd-0129206481', correctCount: 38, score: 95 }, // IX-2 - AQILA PUTRI WARNDHANA (38/40 => 95)
  { studentId: 'usr-pd-0123689967', correctCount: 31, score: 77.5 }, // IX-2 - BASTIAN TEGAR HONDRO (31/40 => 77.5)
  { studentId: 'usr-pd-0126223822', correctCount: 35, score: 87.5 }, // IX-2 - BUNGA ANASTASYA JAWA (35/40 => 87.5)
  { studentId: 'usr-pd-0122000658', correctCount: 40, score: 100 }, // IX-2 - CHRISTIN CLARISSA SIREGAR (40/40 => 100)
  { studentId: 'usr-pd-0112155778', correctCount: 39, score: 97.5 }, // IX-2 - CINDY MANUELA BATUBARA (39/40 => 97.5)
  { studentId: 'usr-pd-0129796700', correctCount: 36, score: 90 }, // IX-2 - DELVINA BINTA RAHAYU JAMBAK (9-10) (36/40 => 90)
  { studentId: 'usr-pd-3128233808', correctCount: 37, score: 92.5 }, // IX-2 - DINI ARINI HARAHAP (37/40 => 92.5)
  { studentId: 'usr-pd-0127232037', correctCount: 38, score: 95 }, // IX-2 - ELI YANTI (38/40 => 95)
  { studentId: 'usr-pd-0114159597', correctCount: 39, score: 97.5 }, // IX-2 - ERPAN GIBSON HUTABARAT (39/40 => 97.5)
  { studentId: 'usr-pd-0125219997', correctCount: 29, score: 72.5 }, // IX-2 - FICHO DHARMA ADWAN (29/40 => 72.5)
  { studentId: 'usr-pd-0128441230', correctCount: 40, score: 100 }, // IX-2 - FIFI ALISA SITORUS (9-10) (40/40 => 100)
  { studentId: 'usr-pd-0115725925', correctCount: 36, score: 90 }, // IX-2 - HOLIJOY SHINE SARUKSUK (36/40 => 90)
  { studentId: 'usr-pd-0126475686', correctCount: 32, score: 80 }, // IX-2 - IRA GANDA ULI SINAGA (32/40 => 80)
  { studentId: 'usr-pd-0128753221', correctCount: 33, score: 82.5 }, // IX-2 - IVANDER NOEL KETAREN (33/40 => 82.5)
  { studentId: 'usr-pd-0126845737', correctCount: 30, score: 75 }, // IX-2 - JASTIN ELVEREDO SIPAHUTAR (30/40 => 75)
  { studentId: 'usr-pd-0127292498', correctCount: 38, score: 95 }, // IX-2 - JESIKA KRISTIANI SIALLAGAN (38/40 => 95)
  { studentId: 'usr-pd-0126133883', correctCount: 38, score: 95 }, // IX-2 - JONATHAN DOMINGGO MANURUNG (38/40 => 95)
  { studentId: 'usr-pd-0122670316', correctCount: 38, score: 95 }, // IX-2 - MEIRISKA SAKIRA NASUTION (38/40 => 95)
  { studentId: 'usr-pd-0126405430', correctCount: 31, score: 77.5 }, // IX-2 - MICCELIN OKTIFANI SIMANULLANG (31/40 => 77.5)
  { studentId: 'usr-pd-0125958896', correctCount: 39, score: 97.5 }, // IX-2 - MIKHA GRACIA MANALU (39/40 => 97.5)
  { studentId: 'usr-pd-3128604108', correctCount: 35, score: 87.5 }, // IX-2 - MIKHAELA GRACE SIMANJUNTAK (35/40 => 87.5)
  { studentId: 'usr-pd-0129548823', correctCount: 35, score: 87.5 }, // IX-2 - NABILA AYUNDA SIPAHUTAR (35/40 => 87.5)
  { studentId: 'usr-pd-0119482813', correctCount: 40, score: 100 }, // IX-2 - NADIN OLIVIA SIMANJUNTAK (40/40 => 100)
  { studentId: 'usr-pd-0125223340', correctCount: 40, score: 100 }, // IX-2 - NADINE THERESIA SIGALINGGING (40/40 => 100)
  { studentId: 'usr-pd-0126331084', correctCount: 39, score: 97.5 }, // IX-2 - RACHEL CAROLINA SIMANJUNTAK (39/40 => 97.5)
  { studentId: 'usr-pd-0127873509', correctCount: 23, score: 57.5 }, // IX-2 - RADIT AULIA JAMAL SIMATUPANG (9-3) (23/40 => 57.5)
  { studentId: 'usr-pd-3118249108', correctCount: 38, score: 95 }, // IX-2 - RANISA PUTRI NAIBAHO (9-3) (38/40 => 95)
  { studentId: 'usr-pd-0126178971', correctCount: 37, score: 92.5 }, // IX-2 - RINALDI PANGGABEAN (9-3) (37/40 => 92.5)
  { studentId: 'usr-pd-0116449299', correctCount: 40, score: 100 }, // IX-2 - ROMIAN YUSNI MAGDALENA (9-3) (40/40 => 100)
  { studentId: 'usr-pd-0121976458', correctCount: 33, score: 82.5 }, // IX-2 - ROSINAR ANGELIA MARTA SIAHAAN (9-3) (33/40 => 82.5)
  { studentId: 'usr-pd-3112145583', correctCount: 33, score: 82.5 }, // IX-2 - SHAKINA PUTRI ALHAFIZ (9-10) (33/40 => 82.5)
  { studentId: 'usr-pd-0125718439', correctCount: 39, score: 97.5 }, // IX-2 - WILIAM SAPUTRA TELAUMBANUA (9-3) (39/40 => 97.5)
  { studentId: 'usr-pd-0111104694', correctCount: 36, score: 90 }, // IX-3 - AESTHECYA SYALOMITHA PUTRI SIREGAR (36/40 => 90)
  { studentId: 'usr-pd-0114194639', correctCount: 27, score: 67.5 }, // IX-3 - AFIFA SAFIRA RAMADHANI (27/40 => 67.5)
  { studentId: 'usr-pd-0123051370', correctCount: 34, score: 85 }, // IX-3 - ALYA DWI RAMADHANI SIREGAR (34/40 => 85)
  { studentId: 'usr-pd-3124296679', correctCount: 28, score: 70 }, // IX-3 - ANDIKA GEA (28/40 => 70)
  { studentId: 'usr-pd-0128775836', correctCount: 32, score: 80 }, // IX-3 - ANGELINA WAHYUNI LASE (32/40 => 80)
  { studentId: 'usr-pd-0127695060', correctCount: 39, score: 97.5 }, // IX-3 - ARDI MAULANA POHAN (39/40 => 97.5)
  { studentId: 'usr-pd-0114442187', correctCount: 37, score: 92.5 }, // IX-3 - ATALYA CHRISTINE D. SINAGA (37/40 => 92.5)
  { studentId: 'usr-pd-0123933338', correctCount: 40, score: 100 }, // IX-3 - ATIRA ELVANIA M. (40/40 => 100)
  { studentId: 'usr-pd-3121156284', correctCount: 39, score: 97.5 }, // IX-3 - AZZAHRA AULIA RAHMI ZEGA (39/40 => 97.5)
  { studentId: 'usr-pd-0129257948', correctCount: 33, score: 82.5 }, // IX-3 - BASTIAN SEREP SITANGGANG (33/40 => 82.5)
  { studentId: 'usr-pd-0122953868', correctCount: 37, score: 92.5 }, // IX-3 - BATARA NAULI LUMBAN TOBING (37/40 => 92.5)
  { studentId: 'usr-pd-0128562181', correctCount: 37, score: 92.5 }, // IX-3 - BHAKTI HERMANSYAH WARUWU (37/40 => 92.5)
  { studentId: 'usr-pd-0121829989', correctCount: 39, score: 97.5 }, // IX-3 - CALVIN M. R. SIMANJUNTAK (39/40 => 97.5)
  { studentId: 'usr-pd-0127214834', correctCount: 36, score: 90 }, // IX-3 - DICKY MIRACLE MARBUN (36/40 => 90)
  { studentId: 'usr-pd-0111616635', correctCount: 32, score: 80 }, // IX-3 - DON ARONSIUS HAPOSAN (32/40 => 80)
  { studentId: 'usr-pd-0124051573', correctCount: 37, score: 92.5 }, // IX-3 - DWI ALIYA SAKIRA (37/40 => 92.5)
  { studentId: 'usr-pd-0125335639', correctCount: 34, score: 85 }, // IX-3 - ELSHA VIONA SIBURIAN (34/40 => 85)
  { studentId: 'usr-pd-0126149502', correctCount: 33, score: 82.5 }, // IX-3 - ELVINA MARYANTI TAMPUBOLON (33/40 => 82.5)
  { studentId: 'usr-pd-3127826843', correctCount: 37, score: 92.5 }, // IX-3 - FILDZA GHASSANI (37/40 => 92.5)
  { studentId: 'usr-pd-0127346578', correctCount: 37, score: 92.5 }, // IX-3 - GABRIELO SANCHES BATUBARA (37/40 => 92.5)
  { studentId: 'usr-pd-0126714783', correctCount: 37, score: 92.5 }, // IX-3 - HERDIANSYAH PANGGABEAN (37/40 => 92.5)
  { studentId: 'usr-pd-0129573894', correctCount: 33, score: 82.5 }, // IX-3 - HUSNA FARISYAH (9-10) (33/40 => 82.5)
  { studentId: 'usr-pd-3120777266', correctCount: 33, score: 82.5 }, // IX-3 - JELSIN ZEBUA (33/40 => 82.5)
  { studentId: 'usr-pd-0118837182', correctCount: 37, score: 92.5 }, // IX-3 - JONATHAN ZEGA (9-4) (37/40 => 92.5)
  { studentId: 'usr-pd-0113404073', correctCount: 37, score: 92.5 }, // IX-3 - KENZIO SIPAHUTAR (9-4) (37/40 => 92.5)
  { studentId: 'usr-pd-0127528689', correctCount: 22, score: 55 }, // IX-3 - MARHATA SIPAHUTAR (9-4) (22/40 => 55)
  { studentId: 'usr-pd-0124825532', correctCount: 38, score: 95 }, // IX-3 - NAHUM IMANUEL LAHAGU (9-4) (38/40 => 95)
  { studentId: 'usr-pd-0124630029', correctCount: 28, score: 70 }, // IX-3 - NOVAL MAULANA WIJAYANTO (9-4) (28/40 => 70)
  { studentId: 'usr-pd-0111475903', correctCount: 33, score: 82.5 }, // IX-3 - PASKA JULIANA BERUTU (9-4) (33/40 => 82.5)
  { studentId: 'usr-pd-3126648238', correctCount: 36, score: 90 }, // IX-3 - RADITHYA PERWIRA PANGGABEAN (9-10) (36/40 => 90)
  { studentId: 'usr-pd-3112200149', correctCount: 33, score: 82.5 }, // IX-3 - RAFAEL CORNELIUS SIMANJUNTAK (9-4) (33/40 => 82.5)
  { studentId: 'usr-pd-0127785516', correctCount: 33, score: 82.5 }, // IX-3 - RAIN NADO HUTAGALUNG (9-4) (33/40 => 82.5)
  { studentId: 'usr-pd-0123496412', correctCount: 39, score: 97.5 }, // IX-3 - REVANA PEBRIDIANTY SIAHAAN (9-4) (39/40 => 97.5)
  { studentId: 'usr-pd-0124809769', correctCount: 33, score: 82.5 }, // IX-3 - SEAN DIEGO TAMBUNAN (9-10) (33/40 => 82.5)
  { studentId: 'usr-pd-0125103780', correctCount: 38, score: 95 }, // IX-3 - SYAHRAINI PASARIBU (9-10) (38/40 => 95)
  { studentId: 'usr-pd-0126388895', correctCount: 30, score: 75 }, // IX-3 - YEHEKIEL REIHAN HUTABARAT (9-4) (30/40 => 75)
  { studentId: 'usr-pd-0121588260', correctCount: 37, score: 92.5 }, // IX-3 - YULI SANDRA NATHANIA PANGGABEAN (9-4) (37/40 => 92.5)
  { studentId: 'usr-pd-0126798443', correctCount: 35, score: 87.5 }, // IX-3 - YUNITA PUTRI GULTOM (9-4) (35/40 => 87.5)
  { studentId: 'usr-pd-3121562736', correctCount: 38, score: 95 }, // IX-4 - ABY NUR AZAM GULTOM (38/40 => 95)
  { studentId: 'usr-pd-0123145689', correctCount: 32, score: 80 }, // IX-4 - ACHMAD AL'FARIZI HUTAGALUNG (32/40 => 80)
  { studentId: 'usr-pd-3132598147', correctCount: 38, score: 95 }, // IX-4 - AULIYAH MARITO SIMATUPANG (38/40 => 95)
  { studentId: 'usr-pd-0127444042', correctCount: 37, score: 92.5 }, // IX-4 - CALLISTA DESTANI ZALUKHU (37/40 => 92.5)
  { studentId: 'usr-pd-0129549812', correctCount: 39, score: 97.5 }, // IX-4 - DESI INDRIANI NAINGGOLAN (39/40 => 97.5)
  { studentId: 'usr-pd-0122218455', correctCount: 33, score: 82.5 }, // IX-4 - EDO SURYA SAPUTRA MANALU (33/40 => 82.5)
  { studentId: 'usr-pd-0126389452', correctCount: 30, score: 75 }, // IX-4 - EPIFANIA MANURUNG (8-9) (30/40 => 75)
  { studentId: 'usr-pd-0118841400', correctCount: 37, score: 92.5 }, // IX-4 - FLORA ANNALIN SIHOMBING (8-8) (37/40 => 92.5)
  { studentId: 'usr-pd-0129106769', correctCount: 35, score: 87.5 }, // IX-4 - FRANSISKA OLIVIA SINAGA (35/40 => 87.5)
  { studentId: 'usr-pd-0128529665', correctCount: 38, score: 95 }, // IX-4 - FRISTIAN MUKTY DAELY (38/40 => 95)
  { studentId: 'usr-pd-3123367419', correctCount: 31, score: 77.5 }, // IX-4 - GADIS JIHAN WAHDAINY (31/40 => 77.5)
  { studentId: 'usr-pd-3120428198', correctCount: 39, score: 97.5 }, // IX-4 - HELENA PRATIWI HUTABARAT (39/40 => 97.5)
  { studentId: 'usr-pd-0113728679', correctCount: 37, score: 92.5 }, // IX-4 - HESEKIEL OKTO MARGANDA NAIBAHO (37/40 => 92.5)
  { studentId: 'usr-pd-0122715553', correctCount: 32, score: 80 }, // IX-4 - KARLOS NDRAHA (32/40 => 80)
  { studentId: 'usr-pd-0124201849', correctCount: 39, score: 97.5 }, // IX-4 - KHAIRINA DWI YANTI (39/40 => 97.5)
  { studentId: 'usr-pd-0119413817', correctCount: 30, score: 75 }, // IX-4 - LEXXI VIERRE PASARIBU (30/40 => 75)
  { studentId: 'usr-pd-0124094202', correctCount: 38, score: 95 }, // IX-4 - LUSIANA H.FABIOLA SITOMPUL (38/40 => 95)
  { studentId: 'usr-pd-3126508550', correctCount: 39, score: 97.5 }, // IX-4 - MELVA REPIANTI SIMANJUNTAK (39/40 => 97.5)
  { studentId: 'usr-pd-0119880239', correctCount: 38, score: 95 }, // IX-4 - MISAEL FRIDOLIN HALAWA (38/40 => 95)
  { studentId: 'usr-pd-0124883223', correctCount: 35, score: 87.5 }, // IX-4 - MYCHEL FERNANDA HUTAGALUNG (9-5) (35/40 => 87.5)
  { studentId: 'usr-pd-3127303873', correctCount: 38, score: 95 }, // IX-4 - NAUFAL ALTAF CANIAGO (9-5) (38/40 => 95)
  { studentId: 'usr-pd-3121992491', correctCount: 34, score: 85 }, // IX-4 - NEULVAN ARSYABANI SIREGAR (9-5) (34/40 => 85)
  { studentId: 'usr-pd-0124570173', correctCount: 37, score: 92.5 }, // IX-4 - NUR ISMIYATUN TANJUNG (9-5) (37/40 => 92.5)
  { studentId: 'usr-pd-0122339741', correctCount: 39, score: 97.5 }, // IX-4 - PEACENA PUTRI PANGGABEAN (9-5) (39/40 => 97.5)
  { studentId: 'usr-pd-0125971082', correctCount: 36, score: 90 }, // IX-4 - R.A. BENEDIKTUS SAMSON RIVAI (9-5) (36/40 => 90)
  { studentId: 'usr-pd-0121675844', correctCount: 39, score: 97.5 }, // IX-4 - RAFA ALFINO AFRIANSYAH (9-5) (39/40 => 97.5)
  { studentId: 'usr-pd-3117547401', correctCount: 33, score: 82.5 }, // IX-4 - RAIHAN FATHIR HUTAGALUNG (9-5) (33/40 => 82.5)
  { studentId: 'usr-pd-3129135470', correctCount: 28, score: 70 }, // IX-4 - RENDI ELION LASE (9-5) (28/40 => 70)
  { studentId: 'usr-pd-0125798397', correctCount: 39, score: 97.5 }, // IX-4 - RISDO ZIEL ULI SILALAHI (9-5) (39/40 => 97.5)
  { studentId: 'usr-pd-0124628525', correctCount: 37, score: 92.5 }, // IX-4 - ROHANDREAS PATRICK HUTAGALUNG (9-5) (37/40 => 92.5)
  { studentId: 'usr-pd-0128620913', correctCount: 35, score: 87.5 }, // IX-4 - RUBIA CAHAYA MANURUNG (9-5) (35/40 => 87.5)
  { studentId: 'usr-pd-3121674866', correctCount: 39, score: 97.5 }, // IX-4 - SEGEN GIVRAEN M. HUTABARAT (9-5) (39/40 => 97.5)
  { studentId: 'usr-pd-0123109411', correctCount: 39, score: 97.5 }, // IX-4 - SELA ROGATE MAULINA MANALU (9-5) (39/40 => 97.5)
  { studentId: 'usr-pd-0123289660', correctCount: 38, score: 95 }, // IX-4 - STEVANIE MELSA A. HUTAGALUNG (9-5) (38/40 => 95)
  { studentId: 'usr-pd-3131476830', correctCount: 38, score: 95 }, // IX-4 - WULAN SYAFIRA (9-5) (38/40 => 95)
  { studentId: 'usr-pd-3121085319', correctCount: 40, score: 100 }, // IX-4 - ZAHIRA SYIFANA HIDAYAT (9-5) (40/40 => 100)
  { studentId: 'usr-pd-3124275447', correctCount: 34, score: 85 }, // IX-5 - ADEL SRI WAHYUNI (34/40 => 85)
  { studentId: 'usr-pd-3122876856', correctCount: 34, score: 85 }, // IX-5 - AISYAH TUL JANNAH (9-10) (34/40 => 85)
  { studentId: 'usr-pd-0129239777', correctCount: 23, score: 57.5 }, // IX-5 - AKBAR ALFRIYAN SITUMORANG (23/40 => 57.5)
  { studentId: 'usr-pd-0125948750', correctCount: 22, score: 55 }, // IX-5 - AZRYAN SYAH HAREFA (9-10) (22/40 => 55)
  { studentId: 'usr-pd-0105919974', correctCount: 32, score: 80 }, // IX-5 - BOI KRISMAN ZEBUA (32/40 => 80)
  { studentId: 'usr-pd-0128227083', correctCount: 27, score: 67.5 }, // IX-5 - CAHAYA KASIH LESTARI LAOLI (27/40 => 67.5)
  { studentId: 'usr-pd-0123349543', correctCount: 27, score: 67.5 }, // IX-5 - DANIEL TAMPUBOLON (9-10) (27/40 => 67.5)
  { studentId: 'usr-pd-0116559975', correctCount: 28, score: 70 }, // IX-5 - DINDA PURNAMA SARI GEA (28/40 => 70)
  { studentId: 'usr-pd-0117469326', correctCount: 32, score: 80 }, // IX-5 - EDYSON SINAGA (32/40 => 80)
  { studentId: 'usr-pd-0114112186', correctCount: 28, score: 70 }, // IX-5 - EMELINE SHALOMITA SIREGAR (28/40 => 70)
  { studentId: 'usr-pd-3125027867', correctCount: 25, score: 62.5 }, // IX-5 - FEBRI ALI SIREGAR (25/40 => 62.5)
  { studentId: 'usr-pd-0112216288', correctCount: 31, score: 77.5 }, // IX-5 - FERDIANSYAH RAINANG (31/40 => 77.5)
  { studentId: 'usr-pd-0126356348', correctCount: 33, score: 82.5 }, // IX-5 - FINE ARDELITA ZENDRATO (33/40 => 82.5)
  { studentId: 'usr-pd-3127397905', correctCount: 32, score: 80 }, // IX-5 - INTAN NURAINI (32/40 => 80)
  { studentId: 'usr-pd-0125797213', correctCount: 19, score: 47.5 }, // IX-5 - JHORDAN KANA (19/40 => 47.5)
  { studentId: 'usr-pd-0126843507', correctCount: 23, score: 57.5 }, // IX-5 - JUNAEDI ALAMSYAH HUTABARAT (23/40 => 57.5)
  { studentId: 'usr-pd-3127459294', correctCount: 37, score: 92.5 }, // IX-5 - KHANSA HUMAIRAH SIMATUPANG (9-6) (37/40 => 92.5)
  { studentId: 'usr-pd-0127503970', correctCount: 35, score: 87.5 }, // IX-5 - KHOFIFAH NURUL HUTAGALUNG (9-6) (35/40 => 87.5)
  { studentId: 'usr-pd-0125950185', correctCount: 26, score: 65 }, // IX-5 - MIMO FRICO SIREGAR (9-6) (26/40 => 65)
  { studentId: 'usr-pd-3127886420', correctCount: 34, score: 85 }, // IX-5 - NAZWA KAYLA ARYANI PANJAITAN (9-6) (34/40 => 85)
  { studentId: 'usr-pd-0122144284', correctCount: 28, score: 70 }, // IX-5 - NURMAYA AFRIANI KABEAKAN (9-6) (28/40 => 70)
  { studentId: 'usr-pd-0128818375', correctCount: 37, score: 92.5 }, // IX-5 - OLIVIA KRISTIN LASE (9-6) (37/40 => 92.5)
  { studentId: 'usr-pd-0113098292', correctCount: 35, score: 87.5 }, // IX-5 - RAHMA WATI SIREGAR (9-6) (35/40 => 87.5)
  { studentId: 'usr-pd-0128693552', correctCount: 25, score: 62.5 }, // IX-5 - RAJAB ALWI TANJUNG (9-6) (25/40 => 62.5)
  { studentId: 'usr-pd-0122992771', correctCount: 25, score: 62.5 }, // IX-5 - RANDY SYAPUTRA TOGATOROP (9-10) (25/40 => 62.5)
  { studentId: 'usr-pd-0128835837', correctCount: 26, score: 65 }, // IX-5 - RAZ VALENTINO HUTAGALUNG (9-6) (26/40 => 65)
  { studentId: 'usr-pd-0113095297', correctCount: 30, score: 75 }, // IX-5 - REZEKI CHRISTYAN SITEPU (9-6) (30/40 => 75)
  { studentId: 'usr-pd-0123484671', correctCount: 23, score: 57.5 }, // IX-5 - RICARD ALFATIR (9-6) (23/40 => 57.5)
  { studentId: 'usr-pd-0115517678', correctCount: 18, score: 45 }, // IX-5 - RISKI ARDIAN GULO (9-6) (18/40 => 45)
  { studentId: 'usr-pd-0122696839', correctCount: 25, score: 62.5 }, // IX-5 - ROSMAYANTI GULTOM (9-6) (25/40 => 62.5)
  { studentId: 'usr-pd-3125601826', correctCount: 34, score: 85 }, // IX-5 - SANDY KRISTIAN MATONDANG (9-6) (34/40 => 85)
  { studentId: 'usr-pd-0126699182', correctCount: 36, score: 90 }, // IX-5 - SYABILAH EFENDI (9-6) (36/40 => 90)
  { studentId: 'usr-pd-3129286788', correctCount: 28, score: 70 }, // IX-5 - TIRTA NAIZAR CANIAGO (9-6) (28/40 => 70)
  { studentId: 'usr-pd-0127067870', correctCount: 37, score: 92.5 }, // IX-5 - WIDIYA PUTRI SIMANJUNTAK (9-6) (37/40 => 92.5)
  { studentId: 'usr-pd-0129934681', correctCount: 36, score: 90 }, // IX-5 - WINDI ARIANI (9-6) (36/40 => 90)
  { studentId: 'usr-pd-0124581815', correctCount: 34, score: 85 }, // IX-5 - YOHANA FLARA NADAPDAP (9-6) (34/40 => 85)
  { studentId: 'usr-pd-0123583460', correctCount: 33, score: 82.5 }, // IX-5 - YUDI SETIAWAN (9-6) (33/40 => 82.5)
  { studentId: 'usr-pd-0121909955', correctCount: 15, score: 37.5 }, // IX-6 - ADIF IRYA SITOMPUL (15/40 => 37.5)
  { studentId: 'usr-pd-0128892736', correctCount: 19, score: 47.5 }, // IX-6 - AMYOKA FLUNE HUTAGALUNG (19/40 => 47.5)
  { studentId: 'usr-pd-3125742638', correctCount: 38, score: 95 }, // IX-6 - ANINDITA UTAMI (38/40 => 95)
  { studentId: 'usr-pd-0129152946', correctCount: 39, score: 97.5 }, // IX-6 - ANNISA MAHARANI TANJUNG (39/40 => 97.5)
  { studentId: 'usr-pd-3127738172', correctCount: 25, score: 62.5 }, // IX-6 - ARIN AFRYANI NASUTION (25/40 => 62.5)
  { studentId: 'usr-pd-3113921747', correctCount: 20, score: 50 }, // IX-6 - ARYA VASYA MAULANA (20/40 => 50)
  { studentId: 'usr-pd-0123911646', correctCount: 34, score: 85 }, // IX-6 - ARYO DWI PANGGA (34/40 => 85)
  { studentId: 'usr-pd-0119643961', correctCount: 32, score: 80 }, // IX-6 - BINTANG EBI AGEL NASUTION (32/40 => 80)
  { studentId: 'usr-pd-3127804646', correctCount: 26, score: 65 }, // IX-6 - DAFFA PRATAMA SIREGAR (26/40 => 65)
  { studentId: 'usr-pd-0111559320', correctCount: 39, score: 97.5 }, // IX-6 - EIBER KARLSON MENDROFA (9-10) (39/40 => 97.5)
  { studentId: 'usr-pd-0124885703', correctCount: 35, score: 87.5 }, // IX-6 - ESY SUSANTRI SITOMPUL (9-7) (35/40 => 87.5)
  { studentId: 'usr-pd-0116428060', correctCount: 23, score: 57.5 }, // IX-6 - FITRI DEWI TANTI (9-7) (23/40 => 57.5)
  { studentId: 'usr-pd-0127862957', correctCount: 38, score: 95 }, // IX-6 - GRACIA FEBRIYANI PAKPAHAN (9-7) (38/40 => 95)
  { studentId: 'usr-pd-0128305958', correctCount: 35, score: 87.5 }, // IX-6 - GRESYA AURORA HUTABARAT (9-7) (35/40 => 87.5)
  { studentId: 'usr-pd-3110937104', correctCount: 34, score: 85 }, // IX-6 - KAMILA RIZQA (9-7) (34/40 => 85)
  { studentId: 'usr-pd-0115662550', correctCount: 28, score: 70 }, // IX-6 - LEONARDO HASIHOLAN SIANTURI (9-7) (28/40 => 70)
  { studentId: 'usr-pd-0122343897', correctCount: 37, score: 92.5 }, // IX-6 - LIANA ELEORA SIMANJUNTAK (9-7) (37/40 => 92.5)
  { studentId: 'usr-pd-0121983610', correctCount: 30, score: 75 }, // IX-6 - MARKUS SILITONGA (9-10) (30/40 => 75)
  { studentId: 'usr-pd-0113083203', correctCount: 39, score: 97.5 }, // IX-6 - MAYA SYAHRUNI TANJUNG (9-7) (39/40 => 97.5)
  { studentId: 'usr-pd-0127176539', correctCount: 21, score: 52.5 }, // IX-6 - NESYA ALRIANI LUMBAN GAOL (9-7) (21/40 => 52.5)
  { studentId: 'usr-pd-3120047942', correctCount: 36, score: 90 }, // IX-6 - NUR INSAM NASUTION (9-10) (36/40 => 90)
  { studentId: 'usr-pd-3125289225', correctCount: 32, score: 80 }, // IX-6 - PASKA APRILIA HUTAGALUNG (9-7) (32/40 => 80)
  { studentId: 'usr-pd-0127697888', correctCount: 36, score: 90 }, // IX-6 - QADDLI AYYADI LAOLI (9-10) (36/40 => 90)
  { studentId: 'usr-pd-0117194598', correctCount: 39, score: 97.5 }, // IX-6 - RAJA AGUNG SAPUTRA PULUNGAN (9-7) (39/40 => 97.5)
  { studentId: 'usr-pd-0123234917', correctCount: 38, score: 95 }, // IX-6 - RAJA HAHOLONGAN HUTABARAT (9-7) (38/40 => 95)
  { studentId: 'usr-pd-0113199680', correctCount: 33, score: 82.5 }, // IX-6 - REZKY MAULANA (9-7) (33/40 => 82.5)
  { studentId: 'usr-pd-0127229148', correctCount: 36, score: 90 }, // IX-6 - SINTA ALFANI TANJUNG (9-7) (36/40 => 90)
  { studentId: 'usr-pd-3124016401', correctCount: 32, score: 80 }, // IX-6 - SYAFRIZAL HARAHAP (9-7) (32/40 => 80)
  { studentId: 'usr-pd-0127138125', correctCount: 37, score: 92.5 }, // IX-6 - TIA MUTIARA TAMBUNAN (9-7) (37/40 => 92.5)
  { studentId: 'usr-pd-0115178923', correctCount: 39, score: 97.5 }, // IX-6 - VIOLA GRACELLA SINAGA (9-7) (39/40 => 97.5)
  { studentId: 'usr-pd-3124788303', correctCount: 17, score: 42.5 }, // IX-7 - ABDUL RAJAB RIALDY (17/40 => 42.5)
  { studentId: 'usr-pd-3120500078', correctCount: 20, score: 50 }, // IX-7 - ADELINA RAHAYU (8-9) (20/40 => 50)
  { studentId: 'usr-pd-0125822266', correctCount: 19, score: 47.5 }, // IX-7 - AHMAD KHAIRAN ZEBUA (19/40 => 47.5)
  { studentId: 'usr-pd-0128290043', correctCount: 23, score: 57.5 }, // IX-7 - ALDA PUSTANTI NOVA (23/40 => 57.5)
  { studentId: 'usr-pd-0123564498', correctCount: 25, score: 62.5 }, // IX-7 - ALEX NATHANAEL SINAGA (25/40 => 62.5)
  { studentId: 'usr-pd-3121402988', correctCount: 21, score: 52.5 }, // IX-7 - AMIR SAF SILITONGA (21/40 => 52.5)
  { studentId: 'usr-pd-0121679050', correctCount: 20, score: 50 }, // IX-7 - ANJELIANNUR LAHAGU (9-8) (20/40 => 50)
  { studentId: 'usr-pd-0123173479', correctCount: 20, score: 50 }, // IX-7 - ARTA MANNA SIREGAR (9-8) (20/40 => 50)
  { studentId: 'usr-pd-3115377390', correctCount: 26, score: 65 }, // IX-7 - ARYA AZRIAN TAMBUNAN (9-8) (26/40 => 65)
  { studentId: 'usr-pd-0126508119', correctCount: 28, score: 70 }, // IX-7 - BRYAN ALFREDY SIREGAR (9-8) (28/40 => 70)
  { studentId: 'usr-pd-0126203366', correctCount: 20, score: 50 }, // IX-7 - DAFVA ADZIKRI DAMANIK (9-8) (20/40 => 50)
  { studentId: 'usr-pd-0098345273', correctCount: 16, score: 40 }, // IX-7 - DIAN TRI AMNASYAH (9-8) (16/40 => 40)
  { studentId: 'usr-pd-0126400259', correctCount: 22, score: 55 }, // IX-7 - DJOSUA ADVENTINO NAINGGOLAN (9-8) (22/40 => 55)
  { studentId: 'usr-pd-0129944789', correctCount: 30, score: 75 }, // IX-7 - JANE MARRIAM VALENCIA SIANTURI (9-8) (30/40 => 75)
  { studentId: 'usr-pd-3122853974', correctCount: 38, score: 95 }, // IX-7 - KANIYA DEVI (9-8) (38/40 => 95)
  { studentId: 'usr-pd-0122107897', correctCount: 36, score: 90 }, // IX-7 - KASIH YOELISTY NATASYA SITORUS (9-7) (36/40 => 90)
  { studentId: 'usr-pd-3125056444', correctCount: 35, score: 87.5 }, // IX-7 - KESYA HASIBUAN (9-8) (35/40 => 87.5)
  { studentId: 'usr-pd-0128807506', correctCount: 35, score: 87.5 }, // IX-7 - KETTY SETIA HARUM SIMBOLON (9-8) (35/40 => 87.5)
  { studentId: 'usr-pd-3130656514', correctCount: 24, score: 60 }, // IX-7 - KEVIN AULIA HUTABARAT (9-8) (24/40 => 60)
  { studentId: 'usr-pd-0123972759', correctCount: 34, score: 85 }, // IX-7 - LISALMI WARUWU (9-8) (34/40 => 85)
  { studentId: 'usr-pd-0124724995', correctCount: 37, score: 92.5 }, // IX-7 - METTY CHRISTINE L.TOBING (9-10) (37/40 => 92.5)
  { studentId: 'usr-pd-3123314474', correctCount: 27, score: 67.5 }, // IX-7 - NABILA ZAHRA LUBIS (9-8) (27/40 => 67.5)
  { studentId: 'usr-pd-0121857451', correctCount: 38, score: 95 }, // IX-7 - NANA SASMITA HUTABARAT (9-8) (38/40 => 95)
  { studentId: 'usr-pd-0121335843', correctCount: 30, score: 75 }, // IX-7 - NAURA NAFISAH HUTABARAT (9-8) (30/40 => 75)
  { studentId: 'usr-pd-0117004955', correctCount: 19, score: 47.5 }, // IX-7 - RAFFASYA ALFARIZQI SITANGGANG (9-10) (19/40 => 47.5)
  { studentId: 'usr-pd-0117393286', correctCount: 29, score: 72.5 }, // IX-7 - RAIHAN AR RASYID KOTO (9-8) (29/40 => 72.5)
  { studentId: 'usr-pd-3128085250', correctCount: 30, score: 75 }, // IX-7 - ROMAIDA PASARIBU (9-8) (30/40 => 75)
  { studentId: 'usr-pd-0123607760', correctCount: 19, score: 47.5 }, // IX-7 - SAPWAN SAPUTRA SIMAMORA (9-10) (19/40 => 47.5)
  { studentId: 'usr-pd-0124571885', correctCount: 24, score: 60 }, // IX-7 - SESILIA RAVENA DAMEULI ARITONANG (9-8) (24/40 => 60)
  { studentId: 'usr-pd-0129832454', correctCount: 21, score: 52.5 }, // IX-7 - SILIADI HAREFA (9-8) (21/40 => 52.5)
  { studentId: 'usr-pd-3120149435', correctCount: 25, score: 62.5 }, // IX-7 - SYAWIRHAN PANGGABEAN (9-8) (25/40 => 62.5)
  { studentId: 'usr-pd-0128390073', correctCount: 33, score: 82.5 }, // IX-7 - VIONA KASIH APRIL SILABAN (9-10) (33/40 => 82.5)
  { studentId: 'usr-pd-3125262344', correctCount: 22, score: 55 }, // IX-7 - ZAHRA IBRAINI PASARIBU (9-8) (22/40 => 55)
  { studentId: 'usr-pd-3125627745', correctCount: 16, score: 40 }, // IX-8 - ARIF SYAHPUTRA SIPAHUTAR (16/40 => 40)
  { studentId: 'usr-pd-0127587051', correctCount: 24, score: 60 }, // IX-8 - CHRISTIAN EVANTINO TARIGAN (9-10) (24/40 => 60)
  { studentId: 'usr-pd-0123964901', correctCount: 33, score: 82.5 }, // IX-8 - DEA HARTATI LAROSA (33/40 => 82.5)
  { studentId: 'usr-pd-3123590004', correctCount: 19, score: 47.5 }, // IX-8 - DESI RATNA SARI PARAPAT (9-10) (19/40 => 47.5)
  { studentId: 'usr-pd-0121468242', correctCount: 37, score: 92.5 }, // IX-8 - FRANS JUNIOR ZENDRATO (9-9) (37/40 => 92.5)
  { studentId: 'usr-pd-3121733389', correctCount: 32, score: 80 }, // IX-8 - GLESIA NAINGGOLAN (9-9) (32/40 => 80)
  { studentId: 'usr-pd-3120757685', correctCount: 37, score: 92.5 }, // IX-8 - HAIKAL HAFLY RUSTAM NASUTION (9-9) (37/40 => 92.5)
  { studentId: 'usr-pd-3129172886', correctCount: 23, score: 57.5 }, // IX-8 - HAMZA ALFARIS PANJAITAN (9-9) (23/40 => 57.5)
  { studentId: 'usr-pd-0122779881', correctCount: 31, score: 77.5 }, // IX-8 - HANIFAH SYANI SITOMPUL (9-9) (31/40 => 77.5)
  { studentId: 'usr-pd-3125513301', correctCount: 26, score: 65 }, // IX-8 - HANIFAH SYA'DIAH MANULLANG (9-9) (26/40 => 65)
  { studentId: 'usr-pd-0123786360', correctCount: 40, score: 100 }, // IX-8 - JENY OLIVIA HUTAGALUNG (9-9) (40/40 => 100)
  { studentId: 'usr-pd-0129121304', correctCount: 27, score: 67.5 }, // IX-8 - JOAS PATRYAS TAMPUBOLON (9-10) (27/40 => 67.5)
  { studentId: 'usr-pd-3120134017', correctCount: 22, score: 55 }, // IX-8 - JOVELYN CINDY ZIPORA SITOMPUL (9-9) (22/40 => 55)
  { studentId: 'usr-pd-0128852365', correctCount: 23, score: 57.5 }, // IX-8 - LUQMAN HAKIM GINTING (9-9) (23/40 => 57.5)
  { studentId: 'usr-pd-0122842778', correctCount: 26, score: 65 }, // IX-8 - MARANATA NABABAN (9-9) (26/40 => 65)
  { studentId: 'usr-pd-0129766268', correctCount: 31, score: 77.5 }, // IX-8 - MEISYA SIREGAR (9-9) (31/40 => 77.5)
  { studentId: 'usr-pd-0112906599', correctCount: 17, score: 42.5 }, // IX-8 - MUHAMMAD HAFIZ (9-9) (17/40 => 42.5)
  { studentId: 'usr-pd-0128009104', correctCount: 23, score: 57.5 }, // IX-8 - MUHAMMAD SYARIF HIDAYATULLAH (9-9) (23/40 => 57.5)
  { studentId: 'usr-pd-0124282745', correctCount: 29, score: 72.5 }, // IX-8 - NADIN CANDRAWINATA SITOMPUL (9-9) (29/40 => 72.5)
  { studentId: 'usr-pd-3122008801', correctCount: 30, score: 75 }, // IX-8 - NALDO ANDRYAN SIMBOLON (9-10) (30/40 => 75)
  { studentId: 'usr-pd-0122815337', correctCount: 17, score: 42.5 }, // IX-8 - NURHALIMAH ZEGA (9-9) (17/40 => 42.5)
  { studentId: 'usr-pd-0125133655', correctCount: 23, score: 57.5 }, // IX-8 - PANDU ALIFSYAH (9-9) (23/40 => 57.5)
  { studentId: 'usr-pd-0119913943', correctCount: 31, score: 77.5 }, // IX-8 - PARHAN HANAPIAH SIMANULLANG (9-9) (31/40 => 77.5)
  { studentId: 'usr-pd-3123168514', correctCount: 29, score: 72.5 }, // IX-8 - PASKA ARIO HALAWA (9-10) (29/40 => 72.5)
  { studentId: 'usr-pd-0121650279', correctCount: 20, score: 50 }, // IX-8 - PHILIPI GOHAN BLESSIUS SIMANJUNTAK (9-9) (20/40 => 50)
  { studentId: 'usr-pd-0114410483', correctCount: 23, score: 57.5 }, // IX-8 - PUTRI SRI AYU NABABAN (9-10) (23/40 => 57.5)
  { studentId: 'usr-pd-0126995129', correctCount: 28, score: 70 }, // IX-8 - RAFKA ADIANSYAH (9-9) (28/40 => 70)
  { studentId: 'usr-pd-0124727215', correctCount: 22, score: 55 }, // IX-8 - RAHEL QUASI MODO GENITI TAMBUNAN (9-9) (22/40 => 55)
  { studentId: 'usr-pd-0125304870', correctCount: 17, score: 42.5 }, // IX-8 - RICARDO SAMUEL HUTAPEA (9-10) (17/40 => 42.5)
  { studentId: 'usr-pd-3128915048', correctCount: 26, score: 65 }, // IX-8 - SYLVIYA HANIM TAMBUNAN (9-9) (26/40 => 65)
  { studentId: 'usr-pd-0129163479', correctCount: 18, score: 45 }, // IX-8 - SENSEN PANGGABEAN (9-9) (18/40 => 45)
  { studentId: 'usr-pd-3127668115', correctCount: 17, score: 42.5 }, // IX-8 - SURYANINGSI QOLBU (9-9) (17/40 => 42.5)
  { studentId: 'usr-pd-3133284704', correctCount: 27, score: 67.5 }, // IX-8 - SYUKRI SYAFAAT ANUGRAH (9-9) (27/40 => 67.5)
  { studentId: 'usr-pd-0119722851', correctCount: 21, score: 52.5 }, // IX-8 - YONATAN LIARIS SIMAMORA (9-10) (21/40 => 52.5)
  { studentId: 'usr-pd-3126126277', correctCount: 29, score: 72.5 }, // IX-8 - YUSUF RAKHA ATHAYA (9-9) (29/40 => 72.5)
  { studentId: 'usr-pd-0122875835', correctCount: 27, score: 67.5 }, // IX-1 - FARHAN HUTABARAT (susulan => 67.5)
  { studentId: 'usr-pd-0123463253', correctCount: 30, score: 75 }, // IX-1 - NABILA ZAQIRA SARAGIH (susulan => 75)
  { studentId: 'usr-pd-0122176304', correctCount: 40, score: 100 }, // IX-1 - ELISABETH LOUISA SILALAHI (susulan => 100)
  { studentId: 'usr-pd-3127764242', correctCount: 40, score: 100 }, // IX-1 - ANDO BONTOR LUMBAN GAOL (susulan => 100)
  { studentId: 'usr-pd-0113749811', correctCount: 37, score: 92.5 }, // IX-1 - ABRAHAM PASARIBU (susulan => 92.5)
  { studentId: 'usr-pd-0117345510', correctCount: 36, score: 90 }, // IX-4 - DEA INNOSENSYA MENDROFA (8-8) (susulan => 90)
  { studentId: 'usr-pd-3127458087', correctCount: 37, score: 92.5 }, // IX-6 - WIDYA SELVIANA MENDROFA (9-7) (susulan => 92.5)
  { studentId: 'usr-pd-0129168475', correctCount: 29, score: 72.5 }, // IX-6 - SEMSION SAMI'UN LAOLI (9-7) (susulan => 72.5)
  { studentId: 'usr-pd-0126343429', correctCount: 20, score: 50 }, // IX-6 - KLARISA KRISTIANI SAMOSIR (9-7) (susulan => 50)
  { studentId: 'usr-pd-0121516320', correctCount: 25, score: 62.5 }, // IX-6 - DOMINICO SIREGAR (9-7) (susulan => 62.5)
  { studentId: 'usr-pd-0129552321', correctCount: 24, score: 60 }, // IX-6 - HENDRIAN JOSEPH M MARPAUNG (9-7) (susulan => 60)
  { studentId: 'usr-pd-0114339801', correctCount: 30, score: 75 }, // IX-7 - SELFINA LAOLI (9-8) (susulan => 75)
  { studentId: 'usr-pd-0124393465', correctCount: 14, score: 35 }, // IX-7 - NATASIAH ANGRAIINI HALIM MARBUN (9-8) (susulan => 35)
  { studentId: 'usr-pd-0111592679', correctCount: 34, score: 85 }, // IX-7 - WILLIAN SIAHAAN (9-8) (susulan => 85)
  { studentId: 'usr-pd-0121699343', correctCount: 30, score: 75 }, // IX-8 - NABILA AZRA TANJUNG (9-9) (susulan => 75)
  { studentId: 'usr-pd-3131395582', correctCount: 21, score: 52.5 }, // IX-8 - MARMAN (9-9) (susulan => 52.5)
  { studentId: 'usr-pd-0114860982', correctCount: 26, score: 65 }, // IX-8 - BEATRIX FEDORA MANURUNG (9-10) (susulan => 65)
  { studentId: 'usr-pd-0124216787', correctCount: 29, score: 72.5 }, // IX-1 - YEHEZKIEL JOYAKHIN PURBA (9-2) (susulan => 72.5)
  { studentId: 'usr-pd-0113909253', correctCount: 24, score: 60 }, // IX-2 - RIA KRISTINA SIMANGUNSONG (9-3) (susulan => 60)
  { studentId: 'usr-pd-3123470988', correctCount: 28, score: 70 }, // IX-2 - JHESEN M.P. SIMANJUNTAK (susulan => 70)
  { studentId: 'usr-pd-0113404073', correctCount: 33, score: 82.5 }, // IX-3 - KENZIO SIPAHUTAR (9-4) (susulan => 82.5; PDF CBT 92.5 dipertahankan)
  { studentId: 'usr-pd-3124296679', correctCount: 28, score: 70 }, // IX-3 - ANDIKA GEA (susulan => 70)
  { studentId: 'usr-pd-0126714783', correctCount: 34, score: 85 }, // IX-3 - HERDIANSYAH PANGGABEAN (susulan => 85; PDF CBT 92.5 dipertahankan)
  { studentId: 'usr-pd-0124630029', correctCount: 28, score: 70 }, // IX-3 - NOVAL MAULANA WIJAYANTO (9-4) (susulan => 70)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_SBK_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const SBK_IX_IMPORTED_SCORES: SbkIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const SBK_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  SBK_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedSbkIxSessions(examDateFallback = '2026-12-09'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of SBK_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${SBK_IX_EXAM_ID}`,
      examId: SBK_IX_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'IX'}`,
      startedAt: '09:00:00',
      finishedAt: '10:30:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Seni Budaya Kelas IX (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Seni Budaya IX (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedSbkIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Seni Budaya',
    code: SBK_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Seni Budaya (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '09 Des 2026',
    violationsCount: 0,
  };
}
