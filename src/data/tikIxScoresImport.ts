// Imported official Informatika Kelas IX scores from PAS Google Form PDF (267 entries)
// Scores are on 0-100 scale with 40 questions.
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface TikIxScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const TIK_IX_EXAM_ID = 'pas-draft-h5-tik-ix';

const RAW_TIK_IX_IMPORTED_SCORES: TikIxScoreEntry[] = [
  { studentId: 'usr-pd-0114187295', correctCount: 27, score: 67.5 }, // IX-1 - AMIN EXCELCIS DEO ZEBUA (27/40 = 67.5)
  { studentId: 'usr-pd-0126256125', correctCount: 37, score: 92.5 }, // IX-1 - ANDI BONTOR LUMBAN GAOL (37/40 = 92.5)
  { studentId: 'usr-pd-0123999624', correctCount: 38, score: 95 }, // IX-1 - CAROLINE VANESSA ROITO SIMBOLON (38/40 = 95)
  { studentId: 'usr-pd-0129243989', correctCount: 39, score: 97.5 }, // IX-1 - DEVI TRIXIE SIANIPAR (39/40 = 97.5)
  { studentId: 'usr-pd-0123898914', correctCount: 30, score: 75 }, // IX-1 - DINI HELENA SIGALINGGING (30/40 = 75)
  { studentId: 'usr-pd-0127367819', correctCount: 32, score: 80 }, // IX-1 - EIRENE ELISABETH NAPITUPULU (32/40 = 80)
  { studentId: 'usr-pd-0126597033', correctCount: 32, score: 80 }, // IX-1 - ELON R.M. SIMATUPANG (32/40 = 80)
  { studentId: 'usr-pd-0114185453', correctCount: 29, score: 72.5 }, // IX-1 - FANESA KRIS NATALIA ZALUKHU (29/40 = 72.5)
  { studentId: 'usr-pd-0121086664', correctCount: 39, score: 97.5 }, // IX-1 - FEBRIAN VALENTINO SIMATUPANG (39/40 = 97.5)
  { studentId: 'usr-pd-0126252449', correctCount: 37, score: 92.5 }, // IX-1 - FITRI RONANA PASARIBU (37/40 = 92.5)
  { studentId: 'usr-pd-0127305483', correctCount: 36, score: 90 }, // IX-1 - GEORGE R. IMMANUEL LUBIS (36/40 = 90)
  { studentId: 'usr-pd-0127767870', correctCount: 32, score: 80 }, // IX-1 - GLORY CHRISTINE HUTAGALUNG (32/40 = 80)
  { studentId: 'usr-pd-0122745272', correctCount: 30, score: 75 }, // IX-1 - JERICO SIGALINGGING (30/40 = 75)
  { studentId: 'usr-pd-0128241297', correctCount: 32, score: 80 }, // IX-1 - JESHARD FARREL M LUMBANTORUAN (32/40 = 80)
  { studentId: 'usr-pd-0122391803', correctCount: 30, score: 75 }, // IX-1 - JOGI HUTAURUK (30/40 = 75)
  { studentId: 'usr-pd-3124404260', correctCount: 37, score: 92.5 }, // IX-1 - MARITZA AULIA PUTRI (37/40 = 92.5)
  { studentId: 'usr-pd-0129365005', correctCount: 25, score: 62.5 }, // IX-1 - MEIMAN MORTA NDRAHA (25/40 = 62.5)
  { studentId: 'usr-pd-0121862177', correctCount: 28, score: 70 }, // IX-1 - MUHAMMAD DAFFA HUTAURUK (28/40 = 70)
  { studentId: 'usr-pd-0113693999', correctCount: 31, score: 77.5 }, // IX-1 - NOEL DEVONALDO MANALU (31/40 = 77.5)
  { studentId: 'usr-pd-0127080942', correctCount: 37, score: 92.5 }, // IX-1 - PAUL STEVEN PASARIBU (37/40 = 92.5)
  { studentId: 'usr-pd-3123306810', correctCount: 30, score: 75 }, // IX-1 - RAFID KAMIL PANGGABEAN (30/40 = 75)
  { studentId: 'usr-pd-3122419169', correctCount: 28, score: 70 }, // IX-1 - REFELICIA LUMBAN BATU (28/40 = 70)
  { studentId: 'usr-pd-0129099161', correctCount: 36, score: 90 }, // IX-1 - SALOMITA BR. TARIGAN (36/40 = 90)
  { studentId: 'usr-pd-3117988811', correctCount: 32, score: 80 }, // IX-1 - SATRYO WANDANA PUTRI (32/40 = 80)
  { studentId: 'usr-pd-0123447426', correctCount: 38, score: 95 }, // IX-1 - SEBASTIAN MARHEN DAUD SIHOMBING (38/40 = 95)
  { studentId: 'usr-pd-0118810611', correctCount: 29, score: 72.5 }, // IX-1 - SHAFA AFIFA SIMATUPANG (9-2) (29/40 = 72.5)
  { studentId: 'usr-pd-0121336318', correctCount: 35, score: 87.5 }, // IX-1 - VIOLA ELITA GULTOM (9-2) (35/40 = 87.5)
  { studentId: 'usr-pd-0129941269', correctCount: 39, score: 97.5 }, // IX-1 - YOLANDA TERESA SITORUS (39/40 = 97.5)
  { studentId: 'usr-pd-0124739952', correctCount: 27, score: 67.5 }, // IX-2 - AGNES HENLY WICAKSANA SINAGA (27/40 = 67.5)
  { studentId: 'usr-pd-0124539823', correctCount: 26, score: 65 }, // IX-2 - ANGGITO TZURIEL SIHOTANG (26/40 = 65)
  { studentId: 'usr-pd-0129206481', correctCount: 30, score: 75 }, // IX-2 - AQILA PUTRI WARNDHANA (30/40 = 75)
  { studentId: 'usr-pd-0123689967', correctCount: 36, score: 90 }, // IX-2 - BASTIAN TEGAR HONDRO (36/40 = 90)
  { studentId: 'usr-pd-0122000658', correctCount: 40, score: 100 }, // IX-2 - CHRISTIN CLARISSA SIREGAR (40/40 = 100)
  { studentId: 'usr-pd-0112155778', correctCount: 31, score: 77.5 }, // IX-2 - CINDY MANUELA BATUBARA (31/40 = 77.5)
  { studentId: 'usr-pd-0129796700', correctCount: 29, score: 72.5 }, // IX-2 - DELVINA BINTA RAHAYU JAMBAK (9-10) (29/40 = 72.5)
  { studentId: 'usr-pd-3128233808', correctCount: 33, score: 82.5 }, // IX-2 - DINI ARINI HARAHAP (33/40 = 82.5)
  { studentId: 'usr-pd-0127232037', correctCount: 29, score: 72.5 }, // IX-2 - ELI YANTI (29/40 = 72.5)
  { studentId: 'usr-pd-0114159597', correctCount: 34, score: 85 }, // IX-2 - ERPAN GIBSON HUTABARAT (34/40 = 85)
  { studentId: 'usr-pd-0125219997', correctCount: 24, score: 60 }, // IX-2 - FICHO DHARMA ADWAN (24/40 = 60)
  { studentId: 'usr-pd-0128441230', correctCount: 40, score: 100 }, // IX-2 - FIFI ALISA SITORUS (9-10) (40/40 = 100)
  { studentId: 'usr-pd-0115725925', correctCount: 34, score: 85 }, // IX-2 - HOLIJOY SHINE SARUKSUK (34/40 = 85)
  { studentId: 'usr-pd-0126475686', correctCount: 32, score: 80 }, // IX-2 - IRA GANDA ULI SINAGA (32/40 = 80)
  { studentId: 'usr-pd-0128753221', correctCount: 37, score: 92.5 }, // IX-2 - IVANDER NOEL KETAREN (37/40 = 92.5)
  { studentId: 'usr-pd-0126845737', correctCount: 28, score: 70 }, // IX-2 - JASTIN ELVEREDO SIPAHUTAR (28/40 = 70)
  { studentId: 'usr-pd-0127292498', correctCount: 27, score: 67.5 }, // IX-2 - JESIKA KRISTIANI SIALLAGAN (27/40 = 67.5)
  { studentId: 'usr-pd-3123470988', correctCount: 34, score: 85 }, // IX-2 - JHESEN M.P. SIMANJUNTAK (34/40 = 85)
  { studentId: 'usr-pd-0126133883', correctCount: 37, score: 92.5 }, // IX-2 - JONATHAN DOMINGGO MANURUNG (37/40 = 92.5)
  { studentId: 'usr-pd-0122670316', correctCount: 28, score: 70 }, // IX-2 - MEIRISKA SAKIRA NASUTION (28/40 = 70)
  { studentId: 'usr-pd-0126405430', correctCount: 29, score: 72.5 }, // IX-2 - MICCELIN OKTIFANI SIMANULLANG (29/40 = 72.5)
  { studentId: 'usr-pd-0125958896', correctCount: 38, score: 95 }, // IX-2 - MIKHA GRACIA MANALU (38/40 = 95)
  { studentId: 'usr-pd-3128604108', correctCount: 26, score: 65 }, // IX-2 - MIKHAELA GRACE SIMANJUNTAK (26/40 = 65)
  { studentId: 'usr-pd-0129548823', correctCount: 28, score: 70 }, // IX-2 - NABILA AYUNDA SIPAHUTAR (28/40 = 70)
  { studentId: 'usr-pd-0119482813', correctCount: 33, score: 82.5 }, // IX-2 - NADIN OLIVIA SIMANJUNTAK (33/40 = 82.5)
  { studentId: 'usr-pd-0125223340', correctCount: 38, score: 95 }, // IX-2 - NADINE THERESIA SIGALINGGING (38/40 = 95)
  { studentId: 'usr-pd-0126331084', correctCount: 35, score: 87.5 }, // IX-2 - RACHEL CAROLINA SIMANJUNTAK (35/40 = 87.5)
  { studentId: 'usr-pd-0127873509', correctCount: 25, score: 62.5 }, // IX-2 - RADIT AULIA JAMAL SIMATUPANG (9-3) (25/40 = 62.5)
  { studentId: 'usr-pd-3118249108', correctCount: 34, score: 85 }, // IX-2 - RANISA PUTRI NAIBAHO (9-3) (34/40 = 85)
  { studentId: 'usr-pd-0113909253', correctCount: 26, score: 65 }, // IX-2 - RIA KRISTINA SIMANGUNSONG (9-3) (26/40 = 65)
  { studentId: 'usr-pd-0126178971', correctCount: 31, score: 77.5 }, // IX-2 - RINALDI PANGGABEAN (9-3) (31/40 = 77.5)
  { studentId: 'usr-pd-0116449299', correctCount: 28, score: 70 }, // IX-2 - ROMIAN YUSNI MAGDALENA (9-3) (28/40 = 70)
  { studentId: 'usr-pd-0121976458', correctCount: 28, score: 70 }, // IX-2 - ROSINAR ANGELIA MARTA SIAHAAN (9-3) (28/40 = 70)
  { studentId: 'usr-pd-3112145583', correctCount: 31, score: 77.5 }, // IX-2 - SHAKINA PUTRI ALHAFIZ (9-10) (31/40 = 77.5)
  { studentId: 'usr-pd-0125718439', correctCount: 35, score: 87.5 }, // IX-2 - WILIAM SAPUTRA TELAUMBANUA (9-3) (35/40 = 87.5)
  { studentId: 'usr-pd-0111104694', correctCount: 27, score: 67.5 }, // IX-3 - AESTHECYA SYALOMITHA PUTRI SIREGAR (27/40 = 67.5)
  { studentId: 'usr-pd-0114194639', correctCount: 20, score: 50 }, // IX-3 - AFIFA SAFIRA RAMADHANI (20/40 = 50)
  { studentId: 'usr-pd-0123051370', correctCount: 35, score: 87.5 }, // IX-3 - ALYA DWI RAMADHANI SIREGAR (35/40 = 87.5)
  { studentId: 'usr-pd-3124296679', correctCount: 28, score: 70 }, // IX-3 - ANDIKA GEA (28/40 = 70)
  { studentId: 'usr-pd-0128775836', correctCount: 32, score: 80 }, // IX-3 - ANGELINA WAHYUNI LASE (32/40 = 80)
  { studentId: 'usr-pd-0127695060', correctCount: 38, score: 95 }, // IX-3 - ARDI MAULANA POHAN (38/40 = 95)
  { studentId: 'usr-pd-0114442187', correctCount: 38, score: 95 }, // IX-3 - ATALYA CHRISTINE D. SINAGA (38/40 = 95)
  { studentId: 'usr-pd-0123933338', correctCount: 38, score: 95 }, // IX-3 - ATIRA ELVANIA M. (38/40 = 95)
  { studentId: 'usr-pd-3121156284', correctCount: 34, score: 85 }, // IX-3 - AZZAHRA AULIA RAHMI ZEGA (34/40 = 85)
  { studentId: 'usr-pd-0129257948', correctCount: 35, score: 87.5 }, // IX-3 - BASTIAN SEREP SITANGGANG (35/40 = 87.5)
  { studentId: 'usr-pd-0122953868', correctCount: 30, score: 75 }, // IX-3 - BATARA NAULI LUMBAN TOBING (30/40 = 75)
  { studentId: 'usr-pd-0128562181', correctCount: 38, score: 95 }, // IX-3 - BHAKTI HERMANSYAH WARUWU (38/40 = 95)
  { studentId: 'usr-pd-0121829989', correctCount: 29, score: 72.5 }, // IX-3 - CALVIN M. R. SIMANJUNTAK (29/40 = 72.5)
  { studentId: 'usr-pd-0127214834', correctCount: 25, score: 62.5 }, // IX-3 - DICKY MIRACLE MARBUN (25/40 = 62.5)
  { studentId: 'usr-pd-0111616635', correctCount: 29, score: 72.5 }, // IX-3 - DON ARONSIUS HAPOSAN (29/40 = 72.5)
  { studentId: 'usr-pd-0124051573', correctCount: 34, score: 85 }, // IX-3 - DWI ALIYA SAKIRA (34/40 = 85)
  { studentId: 'usr-pd-0125335639', correctCount: 26, score: 65 }, // IX-3 - ELSHA VIONA SIBURIAN (26/40 = 65)
  { studentId: 'usr-pd-0126149502', correctCount: 31, score: 77.5 }, // IX-3 - ELVINA MARYANTI TAMPUBOLON (31/40 = 77.5)
  { studentId: 'usr-pd-3127826843', correctCount: 25, score: 62.5 }, // IX-3 - FILDZA GHASSANI (25/40 = 62.5)
  { studentId: 'usr-pd-0127346578', correctCount: 26, score: 65 }, // IX-3 - GABRIELO SANCHES BATUBARA (26/40 = 65)
  { studentId: 'usr-pd-0126714783', correctCount: 31, score: 77.5 }, // IX-3 - HERDIANSYAH PANGGABEAN (31/40 = 77.5)
  { studentId: 'usr-pd-0129573894', correctCount: 27, score: 67.5 }, // IX-3 - HUSNA FARISYAH (9-10) (27/40 = 67.5)
  { studentId: 'usr-pd-3120777266', correctCount: 35, score: 87.5 }, // IX-3 - JELSIN ZEBUA (35/40 = 87.5)
  { studentId: 'usr-pd-0118837182', correctCount: 27, score: 67.5 }, // IX-3 - JONATHAN ZEGA (9-4) (27/40 = 67.5)
  { studentId: 'usr-pd-0113404073', correctCount: 30, score: 75 }, // IX-3 - KENZIO SIPAHUTAR (9-4) (30/40 = 75)
  { studentId: 'usr-pd-0127528689', correctCount: 26, score: 65 }, // IX-3 - MARHATA SIPAHUTAR (9-4) (26/40 = 65)
  { studentId: 'usr-pd-0124825532', correctCount: 36, score: 90 }, // IX-3 - NAHUM IMANUEL LAHAGU (9-4) (36/40 = 90)
  { studentId: 'usr-pd-0124630029', correctCount: 29, score: 72.5 }, // IX-3 - NOVAL MAULANA WIJAYANTO (9-4) (29/40 = 72.5)
  { studentId: 'usr-pd-0111475903', correctCount: 33, score: 82.5 }, // IX-3 - PASKA JULIANA BERUTU (9-4) (33/40 = 82.5)
  { studentId: 'usr-pd-3126648238', correctCount: 26, score: 65 }, // IX-3 - RADITHYA PERWIRA PANGGABEAN (9-10) (26/40 = 65)
  { studentId: 'usr-pd-3112200149', correctCount: 32, score: 80 }, // IX-3 - RAFAEL CORNELIUS SIMANJUNTAK (9-4) (32/40 = 80)
  { studentId: 'usr-pd-0127785516', correctCount: 29, score: 72.5 }, // IX-3 - RAIN NADO HUTAGALUNG (9-4) (29/40 = 72.5)
  { studentId: 'usr-pd-0123496412', correctCount: 37, score: 92.5 }, // IX-3 - REVANA PEBRIDIANTY SIAHAAN (9-4) (37/40 = 92.5)
  { studentId: 'usr-pd-0124809769', correctCount: 26, score: 65 }, // IX-3 - SEAN DIEGO TAMBUNAN (9-10) (26/40 = 65)
  { studentId: 'usr-pd-0125103780', correctCount: 24, score: 60 }, // IX-3 - SYAHRAINI PASARIBU (9-10) (24/40 = 60)
  { studentId: 'usr-pd-0126388895', correctCount: 38, score: 95 }, // IX-3 - YEHEKIEL REIHAN HUTABARAT (9-4) (38/40 = 95)
  { studentId: 'usr-pd-0121588260', correctCount: 33, score: 82.5 }, // IX-3 - YULI SANDRA NATHANIA PANGGABEAN (9-4) (33/40 = 82.5)
  { studentId: 'usr-pd-0126798443', correctCount: 35, score: 87.5 }, // IX-3 - YUNITA PUTRI GULTOM (9-4) (35/40 = 87.5)
  { studentId: 'usr-pd-3121562736', correctCount: 38, score: 95 }, // IX-4 - ABY NUR AZAM GULTOM (38/40 = 95)
  { studentId: 'usr-pd-0123145689', correctCount: 27, score: 67.5 }, // IX-4 - ACHMAD AL'FARIZI HUTAGALUNG (27/40 = 67.5)
  { studentId: 'usr-pd-3132598147', correctCount: 29, score: 72.5 }, // IX-4 - AULIYAH MARITO SIMATUPANG (29/40 = 72.5)
  { studentId: 'usr-pd-0127444042', correctCount: 38, score: 95 }, // IX-4 - CALLISTA DESTANI ZALUKHU (38/40 = 95)
  { studentId: 'usr-pd-0129549812', correctCount: 24, score: 60 }, // IX-4 - DESI INDRIANI NAINGGOLAN (24/40 = 60)
  { studentId: 'usr-pd-0122218455', correctCount: 23, score: 57.5 }, // IX-4 - EDO SURYA SAPUTRA MANALU (23/40 = 57.5)
  { studentId: 'usr-pd-0126389452', correctCount: 27, score: 67.5 }, // IX-4 - EPIFANIA MANURUNG (8-9) (27/40 = 67.5)
  { studentId: 'usr-pd-0118841400', correctCount: 26, score: 65 }, // IX-4 - FLORA ANNALIN SIHOMBING (8-8) (26/40 = 65)
  { studentId: 'usr-pd-0129106769', correctCount: 30, score: 75 }, // IX-4 - FRANSISKA OLIVIA SINAGA (30/40 = 75)
  { studentId: 'usr-pd-0128529665', correctCount: 39, score: 97.5 }, // IX-4 - FRISTIAN MUKTY DAELY (39/40 = 97.5)
  { studentId: 'usr-pd-3123367419', correctCount: 26, score: 65 }, // IX-4 - GADIS JIHAN WAHDAINY (26/40 = 65)
  { studentId: 'usr-pd-3120428198', correctCount: 27, score: 67.5 }, // IX-4 - HELENA PRATIWI HUTABARAT (27/40 = 67.5)
  { studentId: 'usr-pd-0113728679', correctCount: 35, score: 87.5 }, // IX-4 - HESEKIEL OKTO MARGANDA NAIBAHO (35/40 = 87.5)
  { studentId: 'usr-pd-0122715553', correctCount: 30, score: 75 }, // IX-4 - KARLOS NDRAHA (30/40 = 75)
  { studentId: 'usr-pd-0124201849', correctCount: 31, score: 77.5 }, // IX-4 - KHAIRINA DWI YANTI (31/40 = 77.5)
  { studentId: 'usr-pd-0119413817', correctCount: 31, score: 77.5 }, // IX-4 - LEXXI VIERRE PASARIBU (31/40 = 77.5)
  { studentId: 'usr-pd-0124094202', correctCount: 35, score: 87.5 }, // IX-4 - LUSIANA H.FABIOLA SITOMPUL (35/40 = 87.5)
  { studentId: 'usr-pd-3126508550', correctCount: 27, score: 67.5 }, // IX-4 - MELVA REPIANTI SIMANJUNTAK (27/40 = 67.5)
  { studentId: 'usr-pd-0119880239', correctCount: 31, score: 77.5 }, // IX-4 - MISAEL FRIDOLIN HALAWA (31/40 = 77.5)
  { studentId: 'usr-pd-0124883223', correctCount: 33, score: 82.5 }, // IX-4 - MYCHEL FERNANDA HUTAGALUNG (9-5) (33/40 = 82.5)
  { studentId: 'usr-pd-3127303873', correctCount: 26, score: 65 }, // IX-4 - NAUFAL ALTAF CANIAGO (9-5) (26/40 = 65)
  { studentId: 'usr-pd-3121992491', correctCount: 33, score: 82.5 }, // IX-4 - NEULVAN ARSYABANI SIREGAR (9-5) (33/40 = 82.5)
  { studentId: 'usr-pd-0124570173', correctCount: 30, score: 75 }, // IX-4 - NUR ISMIYATUN TANJUNG (9-5) (30/40 = 75)
  { studentId: 'usr-pd-0122339741', correctCount: 37, score: 92.5 }, // IX-4 - PEACENA PUTRI PANGGABEAN (9-5) (37/40 = 92.5)
  { studentId: 'usr-pd-0125971082', correctCount: 37, score: 92.5 }, // IX-4 - R.A. BENEDIKTUS SAMSON RIVAI (9-5) (37/40 = 92.5)
  { studentId: 'usr-pd-0121675844', correctCount: 27, score: 67.5 }, // IX-4 - RAFA ALFINO AFRIANSYAH (9-5) (27/40 = 67.5)
  { studentId: 'usr-pd-3117547401', correctCount: 31, score: 77.5 }, // IX-4 - RAIHAN FATHIR HUTAGALUNG (9-5) (31/40 = 77.5)
  { studentId: 'usr-pd-3129135470', correctCount: 31, score: 77.5 }, // IX-4 - RENDI ELION LASE (9-5) (31/40 = 77.5)
  { studentId: 'usr-pd-0125798397', correctCount: 30, score: 75 }, // IX-4 - RISDO ZIEL ULI SILALAHI (9-5) (30/40 = 75)
  { studentId: 'usr-pd-0124628525', correctCount: 26, score: 65 }, // IX-4 - ROHANDREAS PATRICK HUTAGALUNG (9-5) (26/40 = 65)
  { studentId: 'usr-pd-0128620913', correctCount: 27, score: 67.5 }, // IX-4 - RUBIA CAHAYA MANURUNG (9-5) (27/40 = 67.5)
  { studentId: 'usr-pd-3121674866', correctCount: 36, score: 90 }, // IX-4 - SEGEN GIVRAEN M. HUTABARAT (9-5) (36/40 = 90)
  { studentId: 'usr-pd-0123109411', correctCount: 30, score: 75 }, // IX-4 - SELA ROGATE MAULINA MANALU (9-5) (30/40 = 75)
  { studentId: 'usr-pd-0123289660', correctCount: 31, score: 77.5 }, // IX-4 - STEVANIE MELSA A. HUTAGALUNG (9-5) (31/40 = 77.5)
  { studentId: 'usr-pd-3131476830', correctCount: 27, score: 67.5 }, // IX-4 - WULAN SYAFIRA (9-5) (27/40 = 67.5)
  { studentId: 'usr-pd-3121085319', correctCount: 39, score: 97.5 }, // IX-4 - ZAHIRA SYIFANA HIDAYAT (9-5) (39/40 = 97.5)
  { studentId: 'usr-pd-3124275447', correctCount: 24, score: 60 }, // IX-5 - ADEL SRI WAHYUNI (24/40 = 60)
  { studentId: 'usr-pd-3122876856', correctCount: 33, score: 82.5 }, // IX-5 - AISYAH TUL JANNAH (9-10) (33/40 = 82.5)
  { studentId: 'usr-pd-0129239777', correctCount: 26, score: 65 }, // IX-5 - AKBAR ALFRIYAN SITUMORANG (26/40 = 65)
  { studentId: 'usr-pd-0125948750', correctCount: 33, score: 82.5 }, // IX-5 - AZRYAN SYAH HAREFA (9-10) (33/40 = 82.5)
  { studentId: 'usr-pd-0105919974', correctCount: 34, score: 85 }, // IX-5 - BOI KRISMAN ZEBUA (34/40 = 85)
  { studentId: 'usr-pd-0128227083', correctCount: 33, score: 82.5 }, // IX-5 - CAHAYA KASIH LESTARI LAOLI (33/40 = 82.5)
  { studentId: 'usr-pd-0123349543', correctCount: 38, score: 95 }, // IX-5 - DANIEL TAMPUBOLON (9-10) (38/40 = 95)
  { studentId: 'usr-pd-0116559975', correctCount: 37, score: 92.5 }, // IX-5 - DINDA PURNAMA SARI GEA (37/40 = 92.5)
  { studentId: 'usr-pd-0117469326', correctCount: 28, score: 70 }, // IX-5 - EDYSON SINAGA (28/40 = 70)
  { studentId: 'usr-pd-0114112186', correctCount: 26, score: 65 }, // IX-5 - EMELINE SHALOMITA SIREGAR (26/40 = 65)
  { studentId: 'usr-pd-3125027867', correctCount: 32, score: 80 }, // IX-5 - FEBRI ALI SIREGAR (32/40 = 80)
  { studentId: 'usr-pd-0112216288', correctCount: 25, score: 62.5 }, // IX-5 - FERDIANSYAH RAINANG (25/40 = 62.5)
  { studentId: 'usr-pd-0126356348', correctCount: 34, score: 85 }, // IX-5 - FINE ARDELITA ZENDRATO (34/40 = 85)
  { studentId: 'usr-pd-3127397905', correctCount: 34, score: 85 }, // IX-5 - INTAN NURAINI (34/40 = 85)
  { studentId: 'usr-pd-0125797213', correctCount: 29, score: 72.5 }, // IX-5 - JHORDAN KANA (29/40 = 72.5)
  { studentId: 'usr-pd-0126843507', correctCount: 24, score: 60 }, // IX-5 - JUNAEDI ALAMSYAH HUTABARAT (24/40 = 60)
  { studentId: 'usr-pd-3127459294', correctCount: 38, score: 95 }, // IX-5 - KHANSA HUMAIRAH SIMATUPANG (9-6) (38/40 = 95)
  { studentId: 'usr-pd-0127503970', correctCount: 38, score: 95 }, // IX-5 - KHOFIFAH NURUL HUTAGALUNG (9-6) (38/40 = 95)
  { studentId: 'usr-pd-0126343429', correctCount: 37, score: 92.5 }, // IX-6 - KLARISA KRISTIANI SAMOSIR (9-7) (37/40 = 92.5)
  { studentId: 'usr-pd-0125950185', correctCount: 34, score: 85 }, // IX-5 - MIMO FRICO SIREGAR (9-6) (34/40 = 85)
  { studentId: 'usr-pd-3127886420', correctCount: 39, score: 97.5 }, // IX-5 - NAZWA KAYLA ARYANI PANJAITAN (9-6) (39/40 = 97.5)
  { studentId: 'usr-pd-0122144284', correctCount: 27, score: 67.5 }, // IX-5 - NURMAYA AFRIANI KABEAKAN (9-6) (27/40 = 67.5)
  { studentId: 'usr-pd-0128818375', correctCount: 40, score: 100 }, // IX-5 - OLIVIA KRISTIN LASE (9-6) (40/40 = 100)
  { studentId: 'usr-pd-0113098292', correctCount: 38, score: 95 }, // IX-5 - RAHMA WATI SIREGAR (9-6) (38/40 = 95)
  { studentId: 'usr-pd-0128693552', correctCount: 30, score: 75 }, // IX-5 - RAJAB ALWI TANJUNG (9-6) (30/40 = 75)
  { studentId: 'usr-pd-0122992771', correctCount: 26, score: 65 }, // IX-5 - RANDY SYAPUTRA TOGATOROP (9-10) (26/40 = 65)
  { studentId: 'usr-pd-0128835837', correctCount: 33, score: 82.5 }, // IX-5 - RAZ VALENTINO HUTAGALUNG (9-6) (33/40 = 82.5)
  { studentId: 'usr-pd-0113095297', correctCount: 34, score: 85 }, // IX-5 - REZEKI CHRISTYAN SITEPU (9-6) (34/40 = 85)
  { studentId: 'usr-pd-0123484671', correctCount: 27, score: 67.5 }, // IX-5 - RICARD ALFATIR (9-6) (27/40 = 67.5)
  { studentId: 'usr-pd-0115517678', correctCount: 21, score: 52.5 }, // IX-5 - RISKI ARDIAN GULO (9-6) (21/40 = 52.5)
  { studentId: 'usr-pd-0122696839', correctCount: 31, score: 77.5 }, // IX-5 - ROSMAYANTI GULTOM (9-6) (31/40 = 77.5)
  { studentId: 'usr-pd-3125601826', correctCount: 38, score: 95 }, // IX-5 - SANDY KRISTIAN MATONDANG (9-6) (38/40 = 95)
  { studentId: 'usr-pd-0126699182', correctCount: 37, score: 92.5 }, // IX-5 - SYABILAH EFENDI (9-6) (37/40 = 92.5)
  { studentId: 'usr-pd-3129286788', correctCount: 27, score: 67.5 }, // IX-5 - TIRTA NAIZAR CANIAGO (9-6) (27/40 = 67.5)
  { studentId: 'usr-pd-0127067870', correctCount: 36, score: 90 }, // IX-5 - WIDIYA PUTRI SIMANJUNTAK (9-6) (36/40 = 90)
  { studentId: 'usr-pd-0129934681', correctCount: 38, score: 95 }, // IX-5 - WINDI ARIANI (9-6) (38/40 = 95)
  { studentId: 'usr-pd-0124581815', correctCount: 39, score: 97.5 }, // IX-5 - YOHANA FLARA NADAPDAP (9-6) (39/40 = 97.5)
  { studentId: 'usr-pd-0123583460', correctCount: 30, score: 75 }, // IX-5 - YUDI SETIAWAN (9-6) (30/40 = 75)
  { studentId: 'usr-pd-0121909955', correctCount: 24, score: 60 }, // IX-6 - ADIF IRYA SITOMPUL (24/40 = 60)
  { studentId: 'usr-pd-0128892736', correctCount: 30, score: 75 }, // IX-6 - AMYOKA FLUNE HUTAGALUNG (30/40 = 75)
  { studentId: 'usr-pd-3125742638', correctCount: 37, score: 92.5 }, // IX-6 - ANINDITA UTAMI (37/40 = 92.5)
  { studentId: 'usr-pd-0129152946', correctCount: 37, score: 92.5 }, // IX-6 - ANNISA MAHARANI TANJUNG (37/40 = 92.5)
  { studentId: 'usr-pd-3127738172', correctCount: 27, score: 67.5 }, // IX-6 - ARIN AFRYANI NASUTION (27/40 = 67.5)
  { studentId: 'usr-pd-3113921747', correctCount: 25, score: 62.5 }, // IX-6 - ARYA VASYA MAULANA (25/40 = 62.5)
  { studentId: 'usr-pd-0123911646', correctCount: 30, score: 75 }, // IX-6 - ARYO DWI PANGGA (30/40 = 75)
  { studentId: 'usr-pd-0119643961', correctCount: 33, score: 82.5 }, // IX-6 - BINTANG EBI AGEL NASUTION (33/40 = 82.5)
  { studentId: 'usr-pd-0111559320', correctCount: 33, score: 82.5 }, // IX-6 - EIBER KARLSON MENDROFA (9-10) (33/40 = 82.5)
  { studentId: 'usr-pd-0124885703', correctCount: 31, score: 77.5 }, // IX-6 - ESY SUSANTRI SITOMPUL (9-7) (31/40 = 77.5)
  { studentId: 'usr-pd-0116428060', correctCount: 35, score: 87.5 }, // IX-6 - FITRI DEWI TANTI (9-7) (35/40 = 87.5)
  { studentId: 'usr-pd-0127862957', correctCount: 38, score: 95 }, // IX-6 - GRACIA FEBRIYANI PAKPAHAN (9-7) (38/40 = 95)
  { studentId: 'usr-pd-0128305958', correctCount: 32, score: 80 }, // IX-6 - GRESYA AURORA HUTABARAT (9-7) (32/40 = 80)
  { studentId: 'usr-pd-3110937104', correctCount: 27, score: 67.5 }, // IX-6 - KAMILA RIZQA (9-7) (27/40 = 67.5)
  { studentId: 'usr-pd-0115662550', correctCount: 37, score: 92.5 }, // IX-6 - LEONARDO HASIHOLAN SIANTURI (9-7) (37/40 = 92.5)
  { studentId: 'usr-pd-0122343897', correctCount: 39, score: 97.5 }, // IX-6 - LIANA ELEORA SIMANJUNTAK (9-7) (39/40 = 97.5)
  { studentId: 'usr-pd-0121983610', correctCount: 29, score: 72.5 }, // IX-6 - MARKUS SILITONGA (9-10) (29/40 = 72.5)
  { studentId: 'usr-pd-0113083203', correctCount: 38, score: 95 }, // IX-6 - MAYA SYAHRUNI TANJUNG (9-7) (38/40 = 95)
  { studentId: 'usr-pd-0127176539', correctCount: 32, score: 80 }, // IX-6 - NESYA ALRIANI LUMBAN GAOL (9-7) (32/40 = 80)
  { studentId: 'usr-pd-3120047942', correctCount: 36, score: 90 }, // IX-6 - NUR INSAM NASUTION (9-10) (36/40 = 90)
  { studentId: 'usr-pd-3125289225', correctCount: 35, score: 87.5 }, // IX-6 - PASKA APRILIA HUTAGALUNG (9-7) (35/40 = 87.5)
  { studentId: 'usr-pd-0127697888', correctCount: 39, score: 97.5 }, // IX-6 - QADDLI AYYADI LAOLI (9-10) (39/40 = 97.5)
  { studentId: 'usr-pd-0117194598', correctCount: 33, score: 82.5 }, // IX-6 - RAJA AGUNG SAPUTRA PULUNGAN (9-7) (33/40 = 82.5)
  { studentId: 'usr-pd-0123234917', correctCount: 38, score: 95 }, // IX-6 - RAJA HAHOLONGAN HUTABARAT (9-7) (38/40 = 95)
  { studentId: 'usr-pd-0113199680', correctCount: 35, score: 87.5 }, // IX-6 - REZKY MAULANA (9-7) (35/40 = 87.5)
  { studentId: 'usr-pd-0127229148', correctCount: 27, score: 67.5 }, // IX-6 - SINTA ALFANI TANJUNG (9-7) (27/40 = 67.5)
  { studentId: 'usr-pd-3124016401', correctCount: 37, score: 92.5 }, // IX-6 - SYAFRIZAL HARAHAP (9-7) (37/40 = 92.5)
  { studentId: 'usr-pd-0127138125', correctCount: 33, score: 82.5 }, // IX-6 - TIA MUTIARA TAMBUNAN (9-7) (33/40 = 82.5)
  { studentId: 'usr-pd-0115178923', correctCount: 39, score: 97.5 }, // IX-6 - VIOLA GRACELLA SINAGA (9-7) (39/40 = 97.5)
  { studentId: 'usr-pd-3124788303', correctCount: 25, score: 62.5 }, // IX-7 - ABDUL RAJAB RIALDY (25/40 = 62.5)
  { studentId: 'usr-pd-3120500078', correctCount: 32, score: 80 }, // IX-7 - ADELINA RAHAYU (8-9) (32/40 = 80)
  { studentId: 'usr-pd-0125822266', correctCount: 23, score: 57.5 }, // IX-7 - AHMAD KHAIRAN ZEBUA (23/40 = 57.5)
  { studentId: 'usr-pd-0128290043', correctCount: 34, score: 85 }, // IX-7 - ALDA PUSTANTI NOVA (34/40 = 85)
  { studentId: 'usr-pd-0123564498', correctCount: 34, score: 85 }, // IX-7 - ALEX NATHANAEL SINAGA (34/40 = 85)
  { studentId: 'usr-pd-3121402988', correctCount: 25, score: 62.5 }, // IX-7 - AMIR SAF SILITONGA (25/40 = 62.5)
  { studentId: 'usr-pd-0121679050', correctCount: 35, score: 87.5 }, // IX-7 - ANJELIANNUR LAHAGU (9-8) (35/40 = 87.5)
  { studentId: 'usr-pd-3115377390', correctCount: 29, score: 72.5 }, // IX-7 - ARYA AZRIAN TAMBUNAN (9-8) (29/40 = 72.5)
  { studentId: 'usr-pd-0126508119', correctCount: 36, score: 90 }, // IX-7 - BRYAN ALFREDY SIREGAR (9-8) (36/40 = 90)
  { studentId: 'usr-pd-0126203366', correctCount: 31, score: 77.5 }, // IX-7 - DAFVA ADZIKRI DAMANIK (9-8) (31/40 = 77.5)
  { studentId: 'usr-pd-0126400259', correctCount: 24, score: 60 }, // IX-7 - DJOSUA ADVENTINO NAINGGOLAN (9-8) (24/40 = 60)
  { studentId: 'usr-pd-0129944789', correctCount: 39, score: 97.5 }, // IX-7 - JANE MARRIAM VALENCIA SIANTURI (9-8) (39/40 = 97.5)
  { studentId: 'usr-pd-3122853974', correctCount: 30, score: 75 }, // IX-7 - KANIYA DEVI (9-8) (30/40 = 75)
  { studentId: 'usr-pd-0122107897', correctCount: 36, score: 90 }, // IX-7 - KASIH YOELISTY NATASYA SITORUS (9-7) (36/40 = 90)
  { studentId: 'usr-pd-3125056444', correctCount: 37, score: 92.5 }, // IX-7 - KESYA HASIBUAN (9-8) (37/40 = 92.5)
  { studentId: 'usr-pd-0128807506', correctCount: 39, score: 97.5 }, // IX-7 - KETTY SETIA HARUM SIMBOLON (9-8) (39/40 = 97.5)
  { studentId: 'usr-pd-3130656514', correctCount: 32, score: 80 }, // IX-7 - KEVIN AULIA HUTABARAT (9-8) (32/40 = 80)
  { studentId: 'usr-pd-0123972759', correctCount: 40, score: 100 }, // IX-7 - LISALMI WARUWU (9-8) (40/40 = 100)
  { studentId: 'usr-pd-0124724995', correctCount: 40, score: 100 }, // IX-7 - METTY CHRISTINE L.TOBING (9-10) (40/40 = 100)
  { studentId: 'usr-pd-3123314474', correctCount: 35, score: 87.5 }, // IX-7 - NABILA ZAHRA LUBIS (9-8) (35/40 = 87.5)
  { studentId: 'usr-pd-0121857451', correctCount: 38, score: 95 }, // IX-7 - NANA SASMITA HUTABARAT (9-8) (38/40 = 95)
  { studentId: 'usr-pd-0121335843', correctCount: 32, score: 80 }, // IX-7 - NAURA NAFISAH HUTABARAT (9-8) (32/40 = 80)
  { studentId: 'usr-pd-0117004955', correctCount: 31, score: 77.5 }, // IX-7 - RAFFASYA ALFARIZQI SITANGGANG (9-10) (31/40 = 77.5)
  { studentId: 'usr-pd-0117393286', correctCount: 29, score: 72.5 }, // IX-7 - RAIHAN AR RASYID KOTO (9-8) (29/40 = 72.5)
  { studentId: 'usr-pd-3128085250', correctCount: 35, score: 87.5 }, // IX-7 - ROMAIDA PASARIBU (9-8) (35/40 = 87.5)
  { studentId: 'usr-pd-0123607760', correctCount: 25, score: 62.5 }, // IX-7 - SAPWAN SAPUTRA SIMAMORA (9-10) (25/40 = 62.5)
  { studentId: 'usr-pd-0124571885', correctCount: 37, score: 92.5 }, // IX-7 - SESILIA RAVENA DAMEULI ARITONANG (9-8) (37/40 = 92.5)
  { studentId: 'usr-pd-0129832454', correctCount: 34, score: 85 }, // IX-7 - SILIADI HAREFA (9-8) (34/40 = 85)
  { studentId: 'usr-pd-3120149435', correctCount: 33, score: 82.5 }, // IX-7 - SYAWIRHAN PANGGABEAN (9-8) (33/40 = 82.5)
  { studentId: 'usr-pd-0128390073', correctCount: 37, score: 92.5 }, // IX-7 - VIONA KASIH APRIL SILABAN (9-10) (37/40 = 92.5)
  { studentId: 'usr-pd-3125627745', correctCount: 23, score: 57.5 }, // IX-8 - ARIF SYAHPUTRA SIPAHUTAR (23/40 = 57.5)
  { studentId: 'usr-pd-0127587051', correctCount: 29, score: 72.5 }, // IX-8 - CHRISTIAN EVANTINO TARIGAN (9-10) (29/40 = 72.5)
  { studentId: 'usr-pd-0123964901', correctCount: 35, score: 87.5 }, // IX-8 - DEA HARTATI LAROSA (35/40 = 87.5)
  { studentId: 'usr-pd-3123590004', correctCount: 28, score: 70 }, // IX-8 - DESI RATNA SARI PARAPAT (9-10) (28/40 = 70)
  { studentId: 'usr-pd-0121468242', correctCount: 34, score: 85 }, // IX-8 - FRANS JUNIOR ZENDRATO (9-9) (34/40 = 85)
  { studentId: 'usr-pd-3121733389', correctCount: 28, score: 70 }, // IX-8 - GLESIA NAINGGOLAN (9-9) (28/40 = 70)
  { studentId: 'usr-pd-3120757685', correctCount: 37, score: 92.5 }, // IX-8 - HAIKAL HAFLY RUSTAM NASUTION (9-9) (37/40 = 92.5)
  { studentId: 'usr-pd-3129172886', correctCount: 33, score: 82.5 }, // IX-8 - HAMZA ALFARIS PANJAITAN (9-9) (33/40 = 82.5)
  { studentId: 'usr-pd-0122779881', correctCount: 36, score: 90 }, // IX-8 - HANIFAH SYANI SITOMPUL (9-9) (36/40 = 90)
  { studentId: 'usr-pd-3125513301', correctCount: 23, score: 57.5 }, // IX-8 - HANIFAH SYA'DIAH MANULLANG (9-9) (23/40 = 57.5)
  { studentId: 'usr-pd-0123786360', correctCount: 32, score: 80 }, // IX-8 - JENY OLIVIA HUTAGALUNG (9-9) (32/40 = 80)
  { studentId: 'usr-pd-0129121304', correctCount: 38, score: 95 }, // IX-8 - JOAS PATRYAS TAMPUBOLON (9-10) (38/40 = 95)
  { studentId: 'usr-pd-3120134017', correctCount: 20, score: 50 }, // IX-8 - JOVELYN CINDY ZIPORA SITOMPUL (9-9) (20/40 = 50)
  { studentId: 'usr-pd-0128852365', correctCount: 32, score: 80 }, // IX-8 - LUQMAN HAKIM GINTING (9-9) (32/40 = 80)
  { studentId: 'usr-pd-0122842778', correctCount: 34, score: 85 }, // IX-8 - MARANATA NABABAN (9-9) (34/40 = 85)
  { studentId: 'usr-pd-0129766268', correctCount: 36, score: 90 }, // IX-8 - MEISYA SIREGAR (9-9) (36/40 = 90)
  { studentId: 'usr-pd-0112906599', correctCount: 22, score: 55 }, // IX-8 - MUHAMMAD HAFIZ (9-9) (22/40 = 55)
  { studentId: 'usr-pd-0128009104', correctCount: 21, score: 52.5 }, // IX-8 - MUHAMMAD SYARIF HIDAYATULLAH (9-9) (21/40 = 52.5)
  { studentId: 'usr-pd-0124282745', correctCount: 37, score: 92.5 }, // IX-8 - NADIN CANDRAWINATA SITOMPUL (9-9) (37/40 = 92.5)
  { studentId: 'usr-pd-3122008801', correctCount: 27, score: 67.5 }, // IX-8 - NALDO ANDRYAN SIMBOLON (9-10) (27/40 = 67.5)
  { studentId: 'usr-pd-0122815337', correctCount: 20, score: 50 }, // IX-8 - NURHALIMAH ZEGA (9-9) (20/40 = 50)
  { studentId: 'usr-pd-0125133655', correctCount: 21, score: 52.5 }, // IX-8 - PANDU ALIFSYAH (9-9) (21/40 = 52.5)
  { studentId: 'usr-pd-0119913943', correctCount: 39, score: 97.5 }, // IX-8 - PARHAN HANAPIAH SIMANULLANG (9-9) (39/40 = 97.5)
  { studentId: 'usr-pd-3123168514', correctCount: 17, score: 42.5 }, // IX-8 - PASKA ARIO HALAWA (9-10) (17/40 = 42.5)
  { studentId: 'usr-pd-0121650279', correctCount: 24, score: 60 }, // IX-8 - PHILIPI GOHAN BLESSIUS SIMANJUNTAK (9-9) (24/40 = 60)
  { studentId: 'usr-pd-0126995129', correctCount: 35, score: 87.5 }, // IX-8 - RAFKA ADIANSYAH (9-9) (35/40 = 87.5)
  { studentId: 'usr-pd-0124727215', correctCount: 23, score: 57.5 }, // IX-8 - RAHEL QUASI MODO GENITI TAMBUNAN (9-9) (23/40 = 57.5)
  { studentId: 'usr-pd-0125304870', correctCount: 28, score: 70 }, // IX-8 - RICARDO SAMUEL HUTAPEA (9-10) (28/40 = 70)
  { studentId: 'usr-pd-0129163479', correctCount: 25, score: 62.5 }, // IX-8 - SENSEN PANGGABEAN (9-9) (25/40 = 62.5)
  { studentId: 'usr-pd-3128915048', correctCount: 29, score: 72.5 }, // IX-8 - SYLVIYA HANIM TAMBUNAN (9-9) (29/40 = 72.5)
  { studentId: 'usr-pd-3133284704', correctCount: 30, score: 75 }, // IX-8 - SYUKRI SYAFAAT ANUGRAH (9-9) (30/40 = 75)
  { studentId: 'usr-pd-0119722851', correctCount: 36, score: 90 }, // IX-8 - YONATAN LIARIS SIMAMORA (9-10) (36/40 = 90)
  { studentId: 'usr-pd-3126126277', correctCount: 34, score: 85 }, // IX-8 - YUSUF RAKHA ATHAYA (9-9) (34/40 = 85)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_TIK_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const TIK_IX_IMPORTED_SCORES: TikIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const TIK_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  TIK_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedTikIxSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of TIK_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${TIK_IX_EXAM_ID}`,
      examId: TIK_IX_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'IX'}`,
      startedAt: '09:30:00',
      finishedAt: '11:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Informatika Kelas IX (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Informatika IX (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedTikIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Informatika',
    code: TIK_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - TIK / Informatika (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
