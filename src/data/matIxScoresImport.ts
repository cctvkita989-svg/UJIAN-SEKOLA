// Imported official Matematika Kelas IX scores.
// - IX-1 s/d IX-4 (139 siswa bernilai) diselaraskan dengan daftar nilai terbaru NILAI_UAS_MTK_9.1-9.4_GENAP.
// - Siswa dengan kolom kosong di PDF (termasuk Elsha Viona Siburian & Hesekiel Okto Marganda Naibaho) serta kelas IX-5 s/d IX-8 tetap dipertahankan tanpa ditimpa.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface MatIxScoreEntry {
  studentId: string;
  score: number;
}

export const MAT_IX_EXAM_ID = 'pas-draft-h2-mat-ix';

export const MAT_IX_AUTHORITATIVE_STUDENT_IDS: ReadonlySet<string> = new Set([
  'usr-pd-0113749811', // IX-1 - ABRAHAM PASARIBU
  'usr-pd-0114187295', // IX-1 - AMIN EXCELCIS DEO ZEBUA
  'usr-pd-0126256125', // IX-1 - ANDI BONTOR LUMBAN GAOL
  'usr-pd-3127764242', // IX-1 - ANDO BONTOR LUMBAN GAOL
  'usr-pd-0123999624', // IX-1 - CAROLINE VANESSA ROITO SIMBOLON
  'usr-pd-0129243989', // IX-1 - DEVI TRIXIE SIANIPAR
  'usr-pd-0127367819', // IX-1 - EIRENE ELISABETH NAPITUPULU
  'usr-pd-0122176304', // IX-1 - ELISABETH LOUISA SILALAHI
  'usr-pd-0126597033', // IX-1 - ELON R.M. SIMATUPANG
  'usr-pd-0114185453', // IX-1 - FANESA KRIS NATALIA ZALUKHU
  'usr-pd-0122875835', // IX-1 - FARHAN HUTABARAT
  'usr-pd-0121086664', // IX-1 - FEBRIAN VALENTINO SIMATUPANG
  'usr-pd-0126252449', // IX-1 - FITRI RONANA PASARIBU
  'usr-pd-0127305483', // IX-1 - GEORGE R. IMMANUEL LUBIS
  'usr-pd-0127767870', // IX-1 - GLORY CHRISTINE HUTAGALUNG
  'usr-pd-0122745272', // IX-1 - JERICO SIGALINGGING
  'usr-pd-0128241297', // IX-1 - JESHARD FARREL M LUMBANTORUAN
  'usr-pd-0122391803', // IX-1 - JOGI HUTAURUK
  'usr-pd-3124404260', // IX-1 - MARITZA AULIA PUTRI
  'usr-pd-0129365005', // IX-1 - MEIMAN MORTA NDRAHA
  'usr-pd-0121862177', // IX-1 - MUHAMMAD DAFFA HUTAURUK
  'usr-pd-0123463253', // IX-1 - NABILA ZAQIRA SARAGIH
  'usr-pd-0113693999', // IX-1 - NOEL DEVONALDO MANALU
  'usr-pd-0127080942', // IX-1 - PAUL STEVEN PASARIBU
  'usr-pd-3123306810', // IX-1 - RAFID KAMIL PANGGABEAN
  'usr-pd-3122419169', // IX-1 - REFELICIA LUMBAN BATU
  'usr-pd-0129099161', // IX-1 - SALOMITA BR. TARIGAN
  'usr-pd-3117988811', // IX-1 - SATRYO WANDANA PUTRI
  'usr-pd-0123447426', // IX-1 - SEBASTIAN MARHEN DAUD SIHOMBING
  'usr-pd-0118810611', // IX-1 - SHAFA AFIFA SIMATUPANG (9-2)
  'usr-pd-0121336318', // IX-1 - VIOLA ELITA GULTOM (9-2)
  'usr-pd-0124216787', // IX-1 - YEHEZKIEL JOYAKHIN PURBA (9-2)
  'usr-pd-0129941269', // IX-1 - YOLANDA TERESA SITORUS
  'usr-pd-0124739952', // IX-2 - AGNES HENLY WICAKSANA SINAGA
  'usr-pd-0124539823', // IX-2 - ANGGITO TZURIEL SIHOTANG
  'usr-pd-0129206481', // IX-2 - AQILA PUTRI WARNDHANA
  'usr-pd-0123689967', // IX-2 - BASTIAN TEGAR HONDRO
  'usr-pd-0122000658', // IX-2 - CHRISTIN CLARISSA SIREGAR
  'usr-pd-0112155778', // IX-2 - CINDY MANUELA BATUBARA
  'usr-pd-3128233808', // IX-2 - DINI ARINI HARAHAP
  'usr-pd-0114159597', // IX-2 - ERPAN GIBSON HUTABARAT
  'usr-pd-0125219997', // IX-2 - FICHO DHARMA ADWAN
  'usr-pd-0115725925', // IX-2 - HOLIJOY SHINE SARUKSUK
  'usr-pd-0126475686', // IX-2 - IRA GANDA ULI SINAGA
  'usr-pd-0128753221', // IX-2 - IVANDER NOEL KETAREN
  'usr-pd-0126845737', // IX-2 - JASTIN ELVEREDO SIPAHUTAR
  'usr-pd-0127292498', // IX-2 - JESIKA KRISTIANI SIALLAGAN
  'usr-pd-3123470988', // IX-2 - JHESEN M.P. SIMANJUNTAK
  'usr-pd-0122670316', // IX-2 - MEIRISKA SAKIRA NASUTION
  'usr-pd-0126405430', // IX-2 - MICCELIN OKTIFANI SIMANULLANG
  'usr-pd-0125958896', // IX-2 - MIKHA GRACIA MANALU
  'usr-pd-3128604108', // IX-2 - MIKHAELA GRACE SIMANJUNTAK
  'usr-pd-0129548823', // IX-2 - NABILA AYUNDA SIPAHUTAR
  'usr-pd-0119482813', // IX-2 - NADIN OLIVIA SIMANJUNTAK
  'usr-pd-0125223340', // IX-2 - NADINE THERESIA SIGALINGGING
  'usr-pd-0126331084', // IX-2 - RACHEL CAROLINA SIMANJUNTAK
  'usr-pd-0127873509', // IX-2 - RADIT AULIA JAMAL SIMATUPANG (9-3)
  'usr-pd-3118249108', // IX-2 - RANISA PUTRI NAIBAHO (9-3)
  'usr-pd-0113909253', // IX-2 - RIA KRISTINA SIMANGUNSONG (9-3)
  'usr-pd-0126178971', // IX-2 - RINALDI PANGGABEAN (9-3)
  'usr-pd-0116449299', // IX-2 - ROMIAN YUSNI MAGDALENA (9-3)
  'usr-pd-0121976458', // IX-2 - ROSINAR ANGELIA MARTA SIAHAAN (9-3)
  'usr-pd-0125718439', // IX-2 - WILIAM SAPUTRA TELAUMBANUA (9-3)
  'usr-pd-0129796700', // IX-2 - DELVINA BINTA RAHAYU JAMBAK (9-10)
  'usr-pd-0128441230', // IX-2 - FIFI ALISA SITORUS (9-10)
  'usr-pd-3112145583', // IX-2 - SHAKINA PUTRI ALHAFIZ (9-10)
  'usr-pd-0111104694', // IX-3 - AESTHECYA SYALOMITHA PUTRI SIREGAR
  'usr-pd-0114194639', // IX-3 - AFIFA SAFIRA RAMADHANI
  'usr-pd-0123051370', // IX-3 - ALYA DWI RAMADHANI SIREGAR
  'usr-pd-3124296679', // IX-3 - ANDIKA GEA
  'usr-pd-0128775836', // IX-3 - ANGELINA WAHYUNI LASE
  'usr-pd-0127695060', // IX-3 - ARDI MAULANA POHAN
  'usr-pd-0114442187', // IX-3 - ATALYA CHRISTINE D. SINAGA
  'usr-pd-0123933338', // IX-3 - ATIRA ELVANIA M.
  'usr-pd-3121156284', // IX-3 - AZZAHRA AULIA RAHMI ZEGA
  'usr-pd-0129257948', // IX-3 - BASTIAN SEREP SITANGGANG
  'usr-pd-0122953868', // IX-3 - BATARA NAULI LUMBAN TOBING
  'usr-pd-0128562181', // IX-3 - BHAKTI HERMANSYAH WARUWU
  'usr-pd-0121829989', // IX-3 - CALVIN M. R. SIMANJUNTAK
  'usr-pd-0127214834', // IX-3 - DICKY MIRACLE MARBUN
  'usr-pd-0111616635', // IX-3 - DON ARONSIUS HAPOSAN
  'usr-pd-0124051573', // IX-3 - DWI ALIYA SAKIRA
  'usr-pd-0126149502', // IX-3 - ELVINA MARYANTI TAMPUBOLON
  'usr-pd-3127826843', // IX-3 - FILDZA GHASSANI
  'usr-pd-0127346578', // IX-3 - GABRIELO SANCHES BATUBARA
  'usr-pd-0126714783', // IX-3 - HERDIANSYAH PANGGABEAN
  'usr-pd-3120777266', // IX-3 - JELSIN ZEBUA
  'usr-pd-0118837182', // IX-3 - JONATHAN ZEGA (9-4)
  'usr-pd-0113404073', // IX-3 - KENZIO SIPAHUTAR (9-4)
  'usr-pd-0127528689', // IX-3 - MARHATA SIPAHUTAR (9-4)
  'usr-pd-0124825532', // IX-3 - NAHUM IMANUEL LAHAGU (9-4)
  'usr-pd-0124630029', // IX-3 - NOVAL MAULANA WIJAYANTO (9-4)
  'usr-pd-0111475903', // IX-3 - PASKA JULIANA BERUTU (9-4)
  'usr-pd-3112200149', // IX-3 - RAFAEL CORNELIUS SIMANJUNTAK (9-4)
  'usr-pd-0127785516', // IX-3 - RAIN NADO HUTAGALUNG (9-4)
  'usr-pd-0123496412', // IX-3 - REVANA PEBRIDIANTY SIAHAAN (9-4)
  'usr-pd-0126388895', // IX-3 - YEHEKIEL REIHAN HUTABARAT (9-4)
  'usr-pd-0121588260', // IX-3 - YULI SANDRA NATHANIA PANGGABEAN (9-4)
  'usr-pd-0126798443', // IX-3 - YUNITA PUTRI GULTOM (9-4)
  'usr-pd-0129573894', // IX-3 - HUSNA FARISYAH (9-10)
  'usr-pd-3126648238', // IX-3 - RADITHYA PERWIRA PANGGABEAN (9-10)
  'usr-pd-0124809769', // IX-3 - SEAN DIEGO TAMBUNAN (9-10)
  'usr-pd-0125103780', // IX-3 - SYAHRAINI PASARIBU (9-10)
  'usr-pd-3121562736', // IX-4 - ABY NUR AZAM GULTOM
  'usr-pd-0123145689', // IX-4 - ACHMAD AL'FARIZI HUTAGALUNG
  'usr-pd-3132598147', // IX-4 - AULIYAH MARITO SIMATUPANG
  'usr-pd-0127444042', // IX-4 - CALLISTA DESTANI ZALUKHU
  'usr-pd-0117345510', // IX-4 - DEA INNOSENSYA MENDROFA (8-8)
  'usr-pd-0129549812', // IX-4 - DESI INDRIANI NAINGGOLAN
  'usr-pd-0122218455', // IX-4 - EDO SURYA SAPUTRA MANALU
  'usr-pd-0126389452', // IX-4 - EPIFANIA MANURUNG (8-9)
  'usr-pd-0118841400', // IX-4 - FLORA ANNALIN SIHOMBING (8-8)
  'usr-pd-0129106769', // IX-4 - FRANSISKA OLIVIA SINAGA
  'usr-pd-0128529665', // IX-4 - FRISTIAN MUKTY DAELY
  'usr-pd-3123367419', // IX-4 - GADIS JIHAN WAHDAINY
  'usr-pd-3120428198', // IX-4 - HELENA PRATIWI HUTABARAT
  'usr-pd-0122715553', // IX-4 - KARLOS NDRAHA
  'usr-pd-0124201849', // IX-4 - KHAIRINA DWI YANTI
  'usr-pd-0119413817', // IX-4 - LEXXI VIERRE PASARIBU
  'usr-pd-0124094202', // IX-4 - LUSIANA H.FABIOLA SITOMPUL
  'usr-pd-3126508550', // IX-4 - MELVA REPIANTI SIMANJUNTAK
  'usr-pd-0119880239', // IX-4 - MISAEL FRIDOLIN HALAWA
  'usr-pd-0124883223', // IX-4 - MYCHEL FERNANDA HUTAGALUNG (9-5)
  'usr-pd-3127303873', // IX-4 - NAUFAL ALTAF CANIAGO (9-5)
  'usr-pd-3121992491', // IX-4 - NEULVAN ARSYABANI SIREGAR (9-5)
  'usr-pd-0124570173', // IX-4 - NUR ISMIYATUN TANJUNG (9-5)
  'usr-pd-0122339741', // IX-4 - PEACENA PUTRI PANGGABEAN (9-5)
  'usr-pd-0125971082', // IX-4 - R.A. BENEDIKTUS SAMSON RIVAI (9-5)
  'usr-pd-0121675844', // IX-4 - RAFA ALFINO AFRIANSYAH (9-5)
  'usr-pd-3117547401', // IX-4 - RAIHAN FATHIR HUTAGALUNG (9-5)
  'usr-pd-3129135470', // IX-4 - RENDI ELION LASE (9-5)
  'usr-pd-0125798397', // IX-4 - RISDO ZIEL ULI SILALAHI (9-5)
  'usr-pd-0124628525', // IX-4 - ROHANDREAS PATRICK HUTAGALUNG (9-5)
  'usr-pd-0128620913', // IX-4 - RUBIA CAHAYA MANURUNG (9-5)
  'usr-pd-3121674866', // IX-4 - SEGEN GIVRAEN M. HUTABARAT (9-5)
  'usr-pd-0123109411', // IX-4 - SELA ROGATE MAULINA MANALU (9-5)
  'usr-pd-0123289660', // IX-4 - STEVANIE MELSA A. HUTAGALUNG (9-5)
  'usr-pd-3131476830', // IX-4 - WULAN SYAFIRA (9-5)
  'usr-pd-3121085319', // IX-4 - ZAHIRA SYIFANA HIDAYAT (9-5)
]);

const RAW_MAT_IX_IMPORTED_SCORES: MatIxScoreEntry[] = [
  // ==================== IX-1 (Terbaru Authoritative) ====================
  { studentId: 'usr-pd-0113749811', score: 75 }, // IX-1 - ABRAHAM PASARIBU
  { studentId: 'usr-pd-0114187295', score: 88 }, // IX-1 - AMIN EXCELCIS DEO ZEBUA
  { studentId: 'usr-pd-0126256125', score: 67 }, // IX-1 - ANDI BONTOR LUMBAN GAOL
  { studentId: 'usr-pd-3127764242', score: 90 }, // IX-1 - ANDO BONTOR LUMBAN GAOL
  { studentId: 'usr-pd-0123999624', score: 82 }, // IX-1 - CAROLINE VANESSA ROITO SIMBOLON
  { studentId: 'usr-pd-0129243989', score: 88 }, // IX-1 - DEVI TRIXIE SIANIPAR
  { studentId: 'usr-pd-0127367819', score: 86 }, // IX-1 - EIRENE ELISABETH NAPITUPULU
  { studentId: 'usr-pd-0122176304', score: 80 }, // IX-1 - ELISABETH LOUISA SILALAHI
  { studentId: 'usr-pd-0126597033', score: 55 }, // IX-1 - ELON R.M. SIMATUPANG
  { studentId: 'usr-pd-0114185453', score: 80 }, // IX-1 - FANESA KRIS NATALIA ZALUKHU
  { studentId: 'usr-pd-0122875835', score: 75 }, // IX-1 - FARHAN HUTABARAT
  { studentId: 'usr-pd-0121086664', score: 80 }, // IX-1 - FEBRIAN VALENTINO SIMATUPANG
  { studentId: 'usr-pd-0126252449', score: 75 }, // IX-1 - FITRI RONANA PASARIBU
  { studentId: 'usr-pd-0127305483', score: 79 }, // IX-1 - GEORGE R. IMMANUEL LUBIS
  { studentId: 'usr-pd-0127767870', score: 75 }, // IX-1 - GLORY CHRISTINE HUTAGALUNG
  { studentId: 'usr-pd-0122745272', score: 70 }, // IX-1 - JERICO SIGALINGGING
  { studentId: 'usr-pd-0128241297', score: 70 }, // IX-1 - JESHARD FARREL M LUMBANTORUAN
  { studentId: 'usr-pd-0122391803', score: 90 }, // IX-1 - JOGI HUTAURUK
  { studentId: 'usr-pd-3124404260', score: 60 }, // IX-1 - MARITZA AULIA PUTRI
  { studentId: 'usr-pd-0129365005', score: 68 }, // IX-1 - MEIMAN MORTA NDRAHA
  { studentId: 'usr-pd-0121862177', score: 70 }, // IX-1 - MUHAMMAD DAFFA HUTAURUK
  { studentId: 'usr-pd-0123463253', score: 80 }, // IX-1 - NABILA ZAQIRA SARAGIH
  { studentId: 'usr-pd-0113693999', score: 80 }, // IX-1 - NOEL DEVONALDO MANALU
  { studentId: 'usr-pd-0127080942', score: 90 }, // IX-1 - PAUL STEVEN PASARIBU
  { studentId: 'usr-pd-3123306810', score: 80 }, // IX-1 - RAFID KAMIL PANGGABEAN
  { studentId: 'usr-pd-3122419169', score: 80 }, // IX-1 - REFELICIA LUMBAN BATU
  { studentId: 'usr-pd-0129099161', score: 80 }, // IX-1 - SALOMITA BR. TARIGAN
  { studentId: 'usr-pd-3117988811', score: 50 }, // IX-1 - SATRYO WANDANA PUTRI
  { studentId: 'usr-pd-0123447426', score: 97 }, // IX-1 - SEBASTIAN MARHEN DAUD SIHOMBING
  { studentId: 'usr-pd-0118810611', score: 53 }, // IX-1 - SHAFA AFIFA SIMATUPANG (9-2)
  { studentId: 'usr-pd-0121336318', score: 63 }, // IX-1 - VIOLA ELITA GULTOM (9-2)
  { studentId: 'usr-pd-0124216787', score: 75 }, // IX-1 - YEHEZKIEL JOYAKHIN PURBA (9-2)
  { studentId: 'usr-pd-0129941269', score: 90 }, // IX-1 - YOLANDA TERESA SITORUS
  // ==================== IX-2 (Terbaru Authoritative) ====================
  { studentId: 'usr-pd-0124739952', score: 61 }, // IX-2 - AGNES HENLY WICAKSANA SINAGA
  { studentId: 'usr-pd-0124539823', score: 69 }, // IX-2 - ANGGITO TZURIEL SIHOTANG
  { studentId: 'usr-pd-0129206481', score: 56 }, // IX-2 - AQILA PUTRI WARNDHANA
  { studentId: 'usr-pd-0123689967', score: 55 }, // IX-2 - BASTIAN TEGAR HONDRO
  { studentId: 'usr-pd-0122000658', score: 85 }, // IX-2 - CHRISTIN CLARISSA SIREGAR
  { studentId: 'usr-pd-0112155778', score: 65 }, // IX-2 - CINDY MANUELA BATUBARA
  { studentId: 'usr-pd-3128233808', score: 72 }, // IX-2 - DINI ARINI HARAHAP
  { studentId: 'usr-pd-0114159597', score: 57 }, // IX-2 - ERPAN GIBSON HUTABARAT
  { studentId: 'usr-pd-0125219997', score: 56 }, // IX-2 - FICHO DHARMA ADWAN
  { studentId: 'usr-pd-0115725925', score: 58 }, // IX-2 - HOLIJOY SHINE SARUKSUK
  { studentId: 'usr-pd-0126475686', score: 65 }, // IX-2 - IRA GANDA ULI SINAGA
  { studentId: 'usr-pd-0128753221', score: 67 }, // IX-2 - IVANDER NOEL KETAREN
  { studentId: 'usr-pd-0126845737', score: 70 }, // IX-2 - JASTIN ELVEREDO SIPAHUTAR
  { studentId: 'usr-pd-0127292498', score: 69 }, // IX-2 - JESIKA KRISTIANI SIALLAGAN
  { studentId: 'usr-pd-3123470988', score: 48 }, // IX-2 - JHESEN M.P. SIMANJUNTAK
  { studentId: 'usr-pd-0122670316', score: 60 }, // IX-2 - MEIRISKA SAKIRA NASUTION
  { studentId: 'usr-pd-0126405430', score: 48 }, // IX-2 - MICCELIN OKTIFANI SIMANULLANG
  { studentId: 'usr-pd-0125958896', score: 85 }, // IX-2 - MIKHA GRACIA MANALU
  { studentId: 'usr-pd-3128604108', score: 70 }, // IX-2 - MIKHAELA GRACE SIMANJUNTAK
  { studentId: 'usr-pd-0129548823', score: 50 }, // IX-2 - NABILA AYUNDA SIPAHUTAR
  { studentId: 'usr-pd-0119482813', score: 57 }, // IX-2 - NADIN OLIVIA SIMANJUNTAK
  { studentId: 'usr-pd-0125223340', score: 35 }, // IX-2 - NADINE THERESIA SIGALINGGING
  { studentId: 'usr-pd-0126331084', score: 70 }, // IX-2 - RACHEL CAROLINA SIMANJUNTAK
  { studentId: 'usr-pd-0127873509', score: 50 }, // IX-2 - RADIT AULIA JAMAL SIMATUPANG (9-3)
  { studentId: 'usr-pd-3118249108', score: 65 }, // IX-2 - RANISA PUTRI NAIBAHO (9-3)
  { studentId: 'usr-pd-0113909253', score: 55 }, // IX-2 - RIA KRISTINA SIMANGUNSONG (9-3)
  { studentId: 'usr-pd-0126178971', score: 50 }, // IX-2 - RINALDI PANGGABEAN (9-3)
  { studentId: 'usr-pd-0116449299', score: 80 }, // IX-2 - ROMIAN YUSNI MAGDALENA (9-3)
  { studentId: 'usr-pd-0121976458', score: 75 }, // IX-2 - ROSINAR ANGELIA MARTA SIAHAAN (9-3)
  { studentId: 'usr-pd-0125718439', score: 75 }, // IX-2 - WILIAM SAPUTRA TELAUMBANUA (9-3)
  { studentId: 'usr-pd-0129796700', score: 50 }, // IX-2 - DELVINA BINTA RAHAYU JAMBAK (9-10)
  { studentId: 'usr-pd-0128441230', score: 70 }, // IX-2 - FIFI ALISA SITORUS (9-10)
  { studentId: 'usr-pd-3112145583', score: 57 }, // IX-2 - SHAKINA PUTRI ALHAFIZ (9-10)
  // ==================== IX-3 (Terbaru Authoritative) ====================
  { studentId: 'usr-pd-0111104694', score: 80 }, // IX-3 - AESTHECYA SYALOMITHA PUTRI SIREGAR
  { studentId: 'usr-pd-0114194639', score: 88 }, // IX-3 - AFIFA SAFIRA RAMADHANI
  { studentId: 'usr-pd-0123051370', score: 93 }, // IX-3 - ALYA DWI RAMADHANI SIREGAR
  { studentId: 'usr-pd-3124296679', score: 93 }, // IX-3 - ANDIKA GEA
  { studentId: 'usr-pd-0128775836', score: 90 }, // IX-3 - ANGELINA WAHYUNI LASE
  { studentId: 'usr-pd-0127695060', score: 93 }, // IX-3 - ARDI MAULANA POHAN
  { studentId: 'usr-pd-0114442187', score: 93 }, // IX-3 - ATALYA CHRISTINE D. SINAGA
  { studentId: 'usr-pd-0123933338', score: 96 }, // IX-3 - ATIRA ELVANIA M.
  { studentId: 'usr-pd-3121156284', score: 88 }, // IX-3 - AZZAHRA AULIA RAHMI ZEGA
  { studentId: 'usr-pd-0129257948', score: 86 }, // IX-3 - BASTIAN SEREP SITANGGANG
  { studentId: 'usr-pd-0122953868', score: 90 }, // IX-3 - BATARA NAULI LUMBAN TOBING
  { studentId: 'usr-pd-0128562181', score: 65 }, // IX-3 - BHAKTI HERMANSYAH WARUWU
  { studentId: 'usr-pd-0121829989', score: 90 }, // IX-3 - CALVIN M. R. SIMANJUNTAK
  { studentId: 'usr-pd-0127214834', score: 85 }, // IX-3 - DICKY MIRACLE MARBUN
  { studentId: 'usr-pd-0111616635', score: 81 }, // IX-3 - DON ARONSIUS HAPOSAN
  { studentId: 'usr-pd-0124051573', score: 90 }, // IX-3 - DWI ALIYA SAKIRA
  { studentId: 'usr-pd-0126149502', score: 82 }, // IX-3 - ELVINA MARYANTI TAMPUBOLON
  { studentId: 'usr-pd-3127826843', score: 90 }, // IX-3 - FILDZA GHASSANI
  { studentId: 'usr-pd-0127346578', score: 80 }, // IX-3 - GABRIELO SANCHES BATUBARA
  { studentId: 'usr-pd-0126714783', score: 84 }, // IX-3 - HERDIANSYAH PANGGABEAN
  { studentId: 'usr-pd-3120777266', score: 88 }, // IX-3 - JELSIN ZEBUA
  { studentId: 'usr-pd-0118837182', score: 74 }, // IX-3 - JONATHAN ZEGA (9-4)
  { studentId: 'usr-pd-0113404073', score: 81 }, // IX-3 - KENZIO SIPAHUTAR (9-4)
  { studentId: 'usr-pd-0127528689', score: 60 }, // IX-3 - MARHATA SIPAHUTAR (9-4)
  { studentId: 'usr-pd-0124825532', score: 70 }, // IX-3 - NAHUM IMANUEL LAHAGU (9-4)
  { studentId: 'usr-pd-0124630029', score: 85 }, // IX-3 - NOVAL MAULANA WIJAYANTO (9-4)
  { studentId: 'usr-pd-0111475903', score: 84 }, // IX-3 - PASKA JULIANA BERUTU (9-4)
  { studentId: 'usr-pd-3112200149', score: 78 }, // IX-3 - RAFAEL CORNELIUS SIMANJUNTAK (9-4)
  { studentId: 'usr-pd-0127785516', score: 76 }, // IX-3 - RAIN NADO HUTAGALUNG (9-4)
  { studentId: 'usr-pd-0123496412', score: 91 }, // IX-3 - REVANA PEBRIDIANTY SIAHAAN (9-4)
  { studentId: 'usr-pd-0126388895', score: 66 }, // IX-3 - YEHEKIEL REIHAN HUTABARAT (9-4)
  { studentId: 'usr-pd-0121588260', score: 90 }, // IX-3 - YULI SANDRA NATHANIA PANGGABEAN (9-4)
  { studentId: 'usr-pd-0126798443', score: 90 }, // IX-3 - YUNITA PUTRI GULTOM (9-4)
  { studentId: 'usr-pd-0129573894', score: 90 }, // IX-3 - HUSNA FARISYAH (9-10)
  { studentId: 'usr-pd-3126648238', score: 91 }, // IX-3 - RADITHYA PERWIRA PANGGABEAN (9-10)
  { studentId: 'usr-pd-0124809769', score: 91 }, // IX-3 - SEAN DIEGO TAMBUNAN (9-10)
  { studentId: 'usr-pd-0125103780', score: 90 }, // IX-3 - SYAHRAINI PASARIBU (9-10)
  // ==================== IX-4 (Terbaru Authoritative) ====================
  { studentId: 'usr-pd-3121562736', score: 69 }, // IX-4 - ABY NUR AZAM GULTOM
  { studentId: 'usr-pd-0123145689', score: 37 }, // IX-4 - ACHMAD AL'FARIZI HUTAGALUNG
  { studentId: 'usr-pd-3132598147', score: 79 }, // IX-4 - AULIYAH MARITO SIMATUPANG
  { studentId: 'usr-pd-0127444042', score: 60 }, // IX-4 - CALLISTA DESTANI ZALUKHU
  { studentId: 'usr-pd-0117345510', score: 20 }, // IX-4 - DEA INNOSENSYA MENDROFA (8-8)
  { studentId: 'usr-pd-0129549812', score: 78 }, // IX-4 - DESI INDRIANI NAINGGOLAN
  { studentId: 'usr-pd-0122218455', score: 52 }, // IX-4 - EDO SURYA SAPUTRA MANALU
  { studentId: 'usr-pd-0126389452', score: 23 }, // IX-4 - EPIFANIA MANURUNG (8-9)
  { studentId: 'usr-pd-0118841400', score: 52 }, // IX-4 - FLORA ANNALIN SIHOMBING (8-8)
  { studentId: 'usr-pd-0129106769', score: 34 }, // IX-4 - FRANSISKA OLIVIA SINAGA
  { studentId: 'usr-pd-0128529665', score: 46 }, // IX-4 - FRISTIAN MUKTY DAELY
  { studentId: 'usr-pd-3123367419', score: 56 }, // IX-4 - GADIS JIHAN WAHDAINY
  { studentId: 'usr-pd-3120428198', score: 90 }, // IX-4 - HELENA PRATIWI HUTABARAT
  { studentId: 'usr-pd-0122715553', score: 32 }, // IX-4 - KARLOS NDRAHA
  { studentId: 'usr-pd-0124201849', score: 22 }, // IX-4 - KHAIRINA DWI YANTI
  { studentId: 'usr-pd-0119413817', score: 28 }, // IX-4 - LEXXI VIERRE PASARIBU
  { studentId: 'usr-pd-0124094202', score: 78 }, // IX-4 - LUSIANA H.FABIOLA SITOMPUL
  { studentId: 'usr-pd-3126508550', score: 90 }, // IX-4 - MELVA REPIANTI SIMANJUNTAK
  { studentId: 'usr-pd-0119880239', score: 34 }, // IX-4 - MISAEL FRIDOLIN HALAWA
  { studentId: 'usr-pd-0124883223', score: 34 }, // IX-4 - MYCHEL FERNANDA HUTAGALUNG (9-5)
  { studentId: 'usr-pd-3127303873', score: 44 }, // IX-4 - NAUFAL ALTAF CANIAGO (9-5)
  { studentId: 'usr-pd-3121992491', score: 73 }, // IX-4 - NEULVAN ARSYABANI SIREGAR (9-5)
  { studentId: 'usr-pd-0124570173', score: 22 }, // IX-4 - NUR ISMIYATUN TANJUNG (9-5)
  { studentId: 'usr-pd-0122339741', score: 88 }, // IX-4 - PEACENA PUTRI PANGGABEAN (9-5)
  { studentId: 'usr-pd-0125971082', score: 44 }, // IX-4 - R.A. BENEDIKTUS SAMSON RIVAI (9-5)
  { studentId: 'usr-pd-0121675844', score: 27 }, // IX-4 - RAFA ALFINO AFRIANSYAH (9-5)
  { studentId: 'usr-pd-3117547401', score: 56 }, // IX-4 - RAIHAN FATHIR HUTAGALUNG (9-5)
  { studentId: 'usr-pd-3129135470', score: 60 }, // IX-4 - RENDI ELION LASE (9-5)
  { studentId: 'usr-pd-0125798397', score: 27 }, // IX-4 - RISDO ZIEL ULI SILALAHI (9-5)
  { studentId: 'usr-pd-0124628525', score: 37 }, // IX-4 - ROHANDREAS PATRICK HUTAGALUNG (9-5)
  { studentId: 'usr-pd-0128620913', score: 40 }, // IX-4 - RUBIA CAHAYA MANURUNG (9-5)
  { studentId: 'usr-pd-3121674866', score: 70 }, // IX-4 - SEGEN GIVRAEN M. HUTABARAT (9-5)
  { studentId: 'usr-pd-0123109411', score: 32 }, // IX-4 - SELA ROGATE MAULINA MANALU (9-5)
  { studentId: 'usr-pd-0123289660', score: 70 }, // IX-4 - STEVANIE MELSA A. HUTAGALUNG (9-5)
  { studentId: 'usr-pd-3131476830', score: 78 }, // IX-4 - WULAN SYAFIRA (9-5)
  { studentId: 'usr-pd-3121085319', score: 63 }, // IX-4 - ZAHIRA SYIFANA HIDAYAT (9-5)
  // ==================== Preserved (Kosong di PDF Terbaru & IX-5 s/d IX-8) ====================
  { studentId: 'usr-pd-0113728679', score: 69 }, // IX-4 - HESEKIEL OKTO MARGANDA NAIBAHO
  { studentId: 'usr-pd-3124275447', score: 51 }, // IX-5 - ADEL SRI WAHYUNI
  { studentId: 'usr-pd-3122876856', score: 36 }, // IX-5 - AISYAH TUL JANNAH (9-10)
  { studentId: 'usr-pd-0129239777', score: 84 }, // IX-5 - AKBAR ALFRIYAN SITUMORANG
  { studentId: 'usr-pd-0125948750', score: 24 }, // IX-5 - AZRYAN SYAH HAREFA (9-10)
  { studentId: 'usr-pd-0105919974', score: 62 }, // IX-5 - BOI KRISMAN ZEBUA
  { studentId: 'usr-pd-0123349543', score: 35 }, // IX-5 - DANIEL TAMPUBOLON (9-10)
  { studentId: 'usr-pd-0116559975', score: 30 }, // IX-5 - DINDA PURNAMA SARI GEA
  { studentId: 'usr-pd-0117469326', score: 41 }, // IX-5 - EDYSON SINAGA
  { studentId: 'usr-pd-0114112186', score: 44 }, // IX-5 - EMELINE SHALOMITA SIREGAR
  { studentId: 'usr-pd-3125027867', score: 45 }, // IX-5 - FEBRI ALI SIREGAR
  { studentId: 'usr-pd-0112216288', score: 35 }, // IX-5 - FERDIANSYAH RAINANG
  { studentId: 'usr-pd-0126356348', score: 27 }, // IX-5 - FINE ARDELITA ZENDRATO
  { studentId: 'usr-pd-0125797213', score: 35 }, // IX-5 - JHORDAN KANA
  { studentId: 'usr-pd-0126843507', score: 28 }, // IX-5 - JUNAEDI ALAMSYAH HUTABARAT
  { studentId: 'usr-pd-3127459294', score: 76 }, // IX-5 - KHANSA HUMAIRAH SIMATUPANG (9-6)
  { studentId: 'usr-pd-0127503970', score: 52 }, // IX-5 - KHOFIFAH NURUL HUTAGALUNG (9-6)
  { studentId: 'usr-pd-0125950185', score: 36 }, // IX-5 - MIMO FRICO SIREGAR (9-6)
  { studentId: 'usr-pd-3127886420', score: 45 }, // IX-5 - NAZWA KAYLA ARYANI PANJAITAN (9-6)
  { studentId: 'usr-pd-0122144284', score: 24 }, // IX-5 - NURMAYA AFRIANI KABEAKAN (9-6)
  { studentId: 'usr-pd-0128818375', score: 72 }, // IX-5 - OLIVIA KRISTIN LASE (9-6)
  { studentId: 'usr-pd-0113098292', score: 59 }, // IX-5 - RAHMA WATI SIREGAR (9-6)
  { studentId: 'usr-pd-0128693552', score: 36 }, // IX-5 - RAJAB ALWI TANJUNG (9-6)
  { studentId: 'usr-pd-0122992771', score: 19 }, // IX-5 - RANDY SYAPUTRA TOGATOROP (9-10)
  { studentId: 'usr-pd-0128835837', score: 35 }, // IX-5 - RAZ VALENTINO HUTAGALUNG (9-6)
  { studentId: 'usr-pd-0113095297', score: 52 }, // IX-5 - REZEKI CHRISTYAN SITEPU (9-6)
  { studentId: 'usr-pd-0123484671', score: 25 }, // IX-5 - RICARD ALFATIR (9-6)
  { studentId: 'usr-pd-0115517678', score: 41 }, // IX-5 - RISKI ARDIAN GULO (9-6)
  { studentId: 'usr-pd-0122696839', score: 34 }, // IX-5 - ROSMAYANTI GULTOM (9-6)
  { studentId: 'usr-pd-3125601826', score: 77 }, // IX-5 - SANDY KRISTIAN MATONDANG (9-6)
  { studentId: 'usr-pd-0126699182', score: 83 }, // IX-5 - SYABILAH EFENDI (9-6)
  { studentId: 'usr-pd-3129286788', score: 34 }, // IX-5 - TIRTA NAIZAR CANIAGO (9-6)
  { studentId: 'usr-pd-0127067870', score: 68 }, // IX-5 - WIDIYA PUTRI SIMANJUNTAK (9-6)
  { studentId: 'usr-pd-0129934681', score: 71 }, // IX-5 - WINDI ARIANI (9-6)
  { studentId: 'usr-pd-0124581815', score: 62 }, // IX-5 - YOHANA FLARA NADAPDAP (9-6)
  { studentId: 'usr-pd-0123583460', score: 84 }, // IX-5 - YUDI SETIAWAN (9-6)
  { studentId: 'usr-pd-0121909955', score: 87 }, // IX-6 - ADIF IRYA SITOMPUL
  { studentId: 'usr-pd-0128892736', score: 40 }, // IX-6 - AMYOKA FLUNE HUTAGALUNG
  { studentId: 'usr-pd-3125742638', score: 79 }, // IX-6 - ANINDITA UTAMI
  { studentId: 'usr-pd-0129152946', score: 79 }, // IX-6 - ANNISA MAHARANI TANJUNG
  { studentId: 'usr-pd-3127738172', score: 91 }, // IX-6 - ARIN AFRYANI NASUTION
  { studentId: 'usr-pd-3113921747', score: 84 }, // IX-6 - ARYA VASYA MAULANA
  { studentId: 'usr-pd-0123911646', score: 57 }, // IX-6 - ARYO DWI PANGGA
  { studentId: 'usr-pd-0119643961', score: 79 }, // IX-6 - BINTANG EBI AGEL NASUTION
  { studentId: 'usr-pd-0111559320', score: 51 }, // IX-6 - EIBER KARLSON MENDROFA (9-10)
  { studentId: 'usr-pd-0124885703', score: 63 }, // IX-6 - ESY SUSANTRI SITOMPUL (9-7)
  { studentId: 'usr-pd-0116428060', score: 78 }, // IX-6 - FITRI DEWI TANTI (9-7)
  { studentId: 'usr-pd-0127862957', score: 85 }, // IX-6 - GRACIA FEBRIYANI PAKPAHAN (9-7)
  { studentId: 'usr-pd-0128305958', score: 79 }, // IX-6 - GRESYA AURORA HUTABARAT (9-7)
  { studentId: 'usr-pd-0115662550', score: 27 }, // IX-6 - LEONARDO HASIHOLAN SIANTURI (9-7)
  { studentId: 'usr-pd-0122343897', score: 88 }, // IX-6 - LIANA ELEORA SIMANJUNTAK (9-7)
  { studentId: 'usr-pd-0121983610', score: 77 }, // IX-6 - MARKUS SILITONGA (9-10)
  { studentId: 'usr-pd-0113083203', score: 87 }, // IX-6 - MAYA SYAHRUNI TANJUNG (9-7)
  { studentId: 'usr-pd-0127176539', score: 56 }, // IX-6 - NESYA ALRIANI LUMBAN GAOL (9-7)
  { studentId: 'usr-pd-3120047942', score: 82 }, // IX-6 - NUR INSAM NASUTION (9-10)
  { studentId: 'usr-pd-3125289225', score: 62 }, // IX-6 - PASKA APRILIA HUTAGALUNG (9-7)
  { studentId: 'usr-pd-0127697888', score: 91 }, // IX-6 - QADDLI AYYADI LAOLI (9-10)
  { studentId: 'usr-pd-0117194598', score: 28 }, // IX-6 - RAJA AGUNG SAPUTRA PULUNGAN (9-7)
  { studentId: 'usr-pd-0123234917', score: 53 }, // IX-6 - RAJA HAHOLONGAN HUTABARAT (9-7)
  { studentId: 'usr-pd-0113199680', score: 33 }, // IX-6 - REZKY MAULANA (9-7)
  { studentId: 'usr-pd-0127229148', score: 85 }, // IX-6 - SINTA ALFANI TANJUNG (9-7)
  { studentId: 'usr-pd-3124016401', score: 44 }, // IX-6 - SYAFRIZAL HARAHAP (9-7)
  { studentId: 'usr-pd-0127138125', score: 82 }, // IX-6 - TIA MUTIARA TAMBUNAN (9-7)
  { studentId: 'usr-pd-0115178923', score: 79 }, // IX-6 - VIOLA GRACELLA SINAGA (9-7)
  { studentId: 'usr-pd-0123607760', score: 25 }, // IX-7 - SAPWAN SAPUTRA SIMAMORA (9-10)
  { studentId: 'usr-pd-3124788303', score: 23 }, // IX-7 - ABDUL RAJAB RIALDY
  { studentId: 'usr-pd-3120500078', score: 31 }, // IX-7 - ADELINA RAHAYU (8-9)
  { studentId: 'usr-pd-0125822266', score: 28 }, // IX-7 - AHMAD KHAIRAN ZEBUA
  { studentId: 'usr-pd-0128290043', score: 30 }, // IX-7 - ALDA PUSTANTI NOVA
  { studentId: 'usr-pd-0123564498', score: 43 }, // IX-7 - ALEX NATHANAEL SINAGA
  { studentId: 'usr-pd-3121402988', score: 13 }, // IX-7 - AMIR SAF SILITONGA
  { studentId: 'usr-pd-0121679050', score: 40 }, // IX-7 - ANJELIANNUR LAHAGU (9-8)
  { studentId: 'usr-pd-3115377390', score: 29 }, // IX-7 - ARYA AZRIAN TAMBUNAN (9-8)
  { studentId: 'usr-pd-0126508119', score: 40 }, // IX-7 - BRYAN ALFREDY SIREGAR (9-8)
  { studentId: 'usr-pd-0126203366', score: 43 }, // IX-7 - DAFVA ADZIKRI DAMANIK (9-8)
  { studentId: 'usr-pd-0098345273', score: 17 }, // IX-7 - DIAN TRI AMNASYAH (9-8)
  { studentId: 'usr-pd-0126400259', score: 19 }, // IX-7 - DJOSUA ADVENTINO NAINGGOLAN (9-8)
  { studentId: 'usr-pd-0125335639', score: 69 }, // IX-3 - ELSHA VIONA SIBURIAN
  { studentId: 'usr-pd-0129944789', score: 25 }, // IX-7 - JANE MARRIAM VALENCIA SIANTURI (9-8)
  { studentId: 'usr-pd-3122853974', score: 40 }, // IX-7 - KANIYA DEVI (9-8)
  { studentId: 'usr-pd-0122107897', score: 43 }, // IX-7 - KASIH YOELISTY NATASYA SITORUS (9-7)
  { studentId: 'usr-pd-3125056444', score: 81 }, // IX-7 - KESYA HASIBUAN (9-8)
  { studentId: 'usr-pd-3130656514', score: 20 }, // IX-7 - KEVIN AULIA HUTABARAT (9-8)
  { studentId: 'usr-pd-0123972759', score: 31 }, // IX-7 - LISALMI WARUWU (9-8)
  { studentId: 'usr-pd-0124724995', score: 22 }, // IX-7 - METTY CHRISTINE L.TOBING (9-10)
  { studentId: 'usr-pd-0121857451', score: 40 }, // IX-7 - NANA SASMITA HUTABARAT (9-8)
  { studentId: 'usr-pd-0121335843', score: 32 }, // IX-7 - NAURA NAFISAH HUTABARAT (9-8)
  { studentId: 'usr-pd-0117004955', score: 28 }, // IX-7 - RAFFASYA ALFARIZQI SITANGGANG (9-10)
  { studentId: 'usr-pd-0117393286', score: 33 }, // IX-7 - RAIHAN AR RASYID KOTO (9-8)
  { studentId: 'usr-pd-3128085250', score: 54 }, // IX-7 - ROMAIDA PASARIBU (9-8)
  { studentId: 'usr-pd-0124571885', score: 40 }, // IX-7 - SESILIA RAVENA DAMEULI ARITONANG (9-8)
  { studentId: 'usr-pd-0129832454', score: 43 }, // IX-7 - SILIADI HAREFA (9-8)
  { studentId: 'usr-pd-3120149435', score: 18 }, // IX-7 - SYAWIRHAN PANGGABEAN (9-8)
  { studentId: 'usr-pd-0128390073', score: 19 }, // IX-7 - VIONA KASIH APRIL SILABAN (9-10)
  { studentId: 'usr-pd-3125262344', score: 33 }, // IX-7 - ZAHRA IBRAINI PASARIBU (9-8)
  { studentId: 'usr-pd-3125627745', score: 30 }, // IX-8 - ARIF SYAHPUTRA SIPAHUTAR
  { studentId: 'usr-pd-0127587051', score: 44 }, // IX-8 - CHRISTIAN EVANTINO TARIGAN (9-10)
  { studentId: 'usr-pd-0123964901', score: 61 }, // IX-8 - DEA HARTATI LAROSA
  { studentId: 'usr-pd-0121468242', score: 60 }, // IX-8 - FRANS JUNIOR ZENDRATO (9-9)
  { studentId: 'usr-pd-3120757685', score: 46 }, // IX-8 - HAIKAL HAFLY RUSTAM NASUTION (9-9)
  { studentId: 'usr-pd-3129172886', score: 39 }, // IX-8 - HAMZA ALFARIS PANJAITAN (9-9)
  { studentId: 'usr-pd-3125513301', score: 37 }, // IX-8 - HANIFAH SYA'DIAH MANULLANG (9-9)
  { studentId: 'usr-pd-0122779881', score: 54 }, // IX-8 - HANIFAH SYANI SITOMPUL (9-9)
  { studentId: 'usr-pd-0123786360', score: 67 }, // IX-8 - JENY OLIVIA HUTAGALUNG (9-9)
  { studentId: 'usr-pd-0129121304', score: 28 }, // IX-8 - JOAS PATRYAS TAMPUBOLON (9-10)
  { studentId: 'usr-pd-3120134017', score: 25 }, // IX-8 - JOVELYN CINDY ZIPORA SITOMPUL (9-9)
  { studentId: 'usr-pd-0128852365', score: 52 }, // IX-8 - LUQMAN HAKIM GINTING (9-9)
  { studentId: 'usr-pd-0129766268', score: 43 }, // IX-8 - MEISYA SIREGAR (9-9)
  { studentId: 'usr-pd-0112906599', score: 16 }, // IX-8 - MUHAMMAD HAFIZ (9-9)
  { studentId: 'usr-pd-0128009104', score: 6 }, // IX-8 - MUHAMMAD SYARIF HIDAYATULLAH (9-9)
  { studentId: 'usr-pd-0124282745', score: 28 }, // IX-8 - NADIN CANDRAWINATA SITOMPUL (9-9)
  { studentId: 'usr-pd-3122008801', score: 28 }, // IX-8 - NALDO ANDRYAN SIMBOLON (9-10)
  { studentId: 'usr-pd-0122815337', score: 30 }, // IX-8 - NURHALIMAH ZEGA (9-9)
  { studentId: 'usr-pd-0125133655', score: 32 }, // IX-8 - PANDU ALIFSYAH (9-9)
  { studentId: 'usr-pd-0119913943', score: 45 }, // IX-8 - PARHAN HANAPIAH SIMANULLANG (9-9)
  { studentId: 'usr-pd-3123168514', score: 47 }, // IX-8 - PASKA ARIO HALAWA (9-10)
  { studentId: 'usr-pd-0121650279', score: 23 }, // IX-8 - PHILIPI GOHAN BLESSIUS SIMANJUNTAK (9-9)
  { studentId: 'usr-pd-0126995129', score: 37 }, // IX-8 - RAFKA ADIANSYAH (9-9)
  { studentId: 'usr-pd-0125304870', score: 33 }, // IX-8 - RICARDO SAMUEL HUTAPEA (9-10)
  { studentId: 'usr-pd-0129163479', score: 25 }, // IX-8 - SENSEN PANGGABEAN (9-9)
  { studentId: 'usr-pd-3128915048', score: 42 }, // IX-8 - SYLVIYA HANIM TAMBUNAN (9-9)
  { studentId: 'usr-pd-3127668115', score: 24 }, // IX-8 - SURYANINGSI QOLBU (9-9)
  { studentId: 'usr-pd-3133284704', score: 46 }, // IX-8 - SYUKRI SYAFAAT ANUGRAH (9-9)
  { studentId: 'usr-pd-0119722851', score: 25 }, // IX-8 - YONATAN LIARIS SIMAMORA (9-10)
  { studentId: 'usr-pd-3126126277', score: 26 }, // IX-8 - YUSUF RAKHA ATHAYA (9-9)
  // ==================== Tambahan Nilai MTK IX-6, IX-7, IX-8 yang Belum Ada ====================
  { studentId: 'usr-pd-0129168475', score: 72 }, // IX-6 - SEMSION SAMI'UN LAOLI (9-7)
  { studentId: 'usr-pd-3110937104', score: 81 }, // IX-6 - KAMILA RIZQA (9-7)
  { studentId: 'usr-pd-0121516320', score: 74 }, // IX-6 - DOMINICO SIREGAR (9-7)
  { studentId: 'usr-pd-3127458087', score: 71 }, // IX-6 - WIDYA SELVIANA MENDROFA (9-7)
  { studentId: 'usr-pd-0126343429', score: 76 }, // IX-6 - KLARISA KRISTIANI SAMOSIR (9-7)
  { studentId: 'usr-pd-3127804646', score: 32 }, // IX-6 - DAFFA PRATAMA SIREGAR
  { studentId: 'usr-pd-0129552321', score: 70 }, // IX-6 - HENDRIAN JOSEPH M MARPAUNG (9-7)
  { studentId: 'usr-pd-0123173479', score: 20 }, // IX-7 - ARTA MANNA SIREGAR (9-8)
  { studentId: 'usr-pd-0124393465', score: 32 }, // IX-7 - NATASIAH ANGRAIINI HALIM MARBUN (9-8)
  { studentId: 'usr-pd-0111592679', score: 37 }, // IX-7 - WILLIAN SIAHAAN (9-8)
  { studentId: 'usr-pd-0114339801', score: 28 }, // IX-7 - SELFINA LAOLI (9-8)
  { studentId: 'usr-pd-0124727215', score: 32 }, // IX-8 - RAHEL QUASI MODO GENITI TAMBUNAN (9-9)
  { studentId: 'usr-pd-0121699343', score: 17 }, // IX-8 - NABILA AZRA TANJUNG (9-9)
  { studentId: 'usr-pd-0114860982', score: 32 }, // IX-8 - BEATRIX FEDORA MANURUNG (9-10)
  { studentId: 'usr-pd-3131395582', score: 23 }, // IX-8 - MARMAN (9-9)
  { studentId: 'usr-pd-0114410483', score: 27 }, // IX-8 - PUTRI SRI AYU NABABAN (9-10)
  { studentId: 'usr-pd-3121733389', score: 35 }, // IX-8 - GLESIA NAINGGOLAN (9-9)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, number>();
for (const entry of RAW_MAT_IX_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev) {
    BEST_SCORE_MAP.set(entry.studentId, entry.score);
  }
}

export const MAT_IX_IMPORTED_SCORES: MatIxScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, score]) => ({ studentId, score })
);

export const MAT_IX_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  MAT_IX_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedMatIxSessions(examDateFallback = '2026-12-08'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of MAT_IX_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 30;
    const correctCount = Math.round((entry.score / 100) * totalQuestionsCount);
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${MAT_IX_EXAM_ID}`,
      examId: MAT_IX_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi Matematika Kelas IX (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Matematika IX (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedMatIxGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Matematika',
    code: MAT_IX_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Matematika (IX-1 s/d IX-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '08 Des 2026',
    violationsCount: 0,
  };
}
