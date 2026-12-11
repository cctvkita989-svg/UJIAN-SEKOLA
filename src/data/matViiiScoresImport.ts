// Imported official Matematika Kelas VIII scores from MTK_8__Responses__-_Form_Responses_1 PDF (VIII-1 through VIII-8)
// Converted raw correct counts (X / 30) to 0-100 scale: Math.round((correct / 30) * 100). Never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface MatViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const MAT_VIII_EXAM_ID = 'pas-draft-h2-mat-viii';

const RAW_MAT_VIII_IMPORTED_SCORES: MatViiiScoreEntry[] = [
  { studentId: 'usr-pd-3122962585', correctCount: 23, score: 77 }, // VIII-1 - ADANTA SHINE HUTAPEA (23/30 => 77)
  { studentId: 'usr-pd-3133459805', correctCount: 26, score: 87 }, // VIII-1 - ALVIN RAMON HUTAURUK (26/30 => 87)
  { studentId: 'usr-pd-0133220691', correctCount: 27, score: 90 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (27/30 => 90)
  { studentId: 'usr-pd-3139627670', correctCount: 8, score: 27 }, // VIII-1 - ANGGA PUTRA JAYA HULU (8/30 => 27)
  { studentId: 'usr-pd-0137226051', correctCount: 23, score: 77 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (23/30 => 77)
  { studentId: 'usr-pd-0136160121', correctCount: 24, score: 80 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (24/30 => 80)
  { studentId: 'usr-pd-0126009222', correctCount: 16, score: 53 }, // VIII-1 - DEA ANGGREINI HAREFA (16/30 => 53)
  { studentId: 'usr-pd-0128148482', correctCount: 18, score: 60 }, // VIII-1 - DESTINAWATI SITOHANG (18/30 => 60)
  { studentId: 'usr-pd-0139799975', correctCount: 15, score: 50 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (15/30 => 50)
  { studentId: 'usr-pd-0135078220', correctCount: 26, score: 87 }, // VIII-1 - FELIX NATHAN SITORUS (26/30 => 87)
  { studentId: 'usr-pd-0132908208', correctCount: 21, score: 70 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (21/30 => 70)
  { studentId: 'usr-pd-0135191924', correctCount: 17, score: 57 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (17/30 => 57)
  { studentId: 'usr-pd-0132071110', correctCount: 13, score: 43 }, // VIII-1 - FRITZ EVER H. SITANGGANG (13/30 => 43)
  { studentId: 'usr-pd-0138576875', correctCount: 21, score: 70 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (21/30 => 70)
  { studentId: 'usr-pd-3136069481', correctCount: 13, score: 43 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (13/30 => 43)
  { studentId: 'usr-pd-3131058275', correctCount: 23, score: 77 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (23/30 => 77)
  { studentId: 'usr-pd-0137975833', correctCount: 26, score: 87 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (26/30 => 87)
  { studentId: 'usr-pd-3135205391', correctCount: 20, score: 67 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (20/30 => 67)
  { studentId: 'usr-pd-0137557379', correctCount: 23, score: 77 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (23/30 => 77)
  { studentId: 'usr-pd-0125090167', correctCount: 26, score: 87 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (26/30 => 87)
  { studentId: 'usr-pd-3136040236', correctCount: 22, score: 73 }, // VIII-1 - MATTHEW FAZIO TARIGAN (22/30 => 73)
  { studentId: 'usr-pd-0126676079', correctCount: 17, score: 57 }, // VIII-1 - MELANIA GRACE WARUWU (17/30 => 57)
  { studentId: 'usr-pd-260801024', correctCount: 25, score: 83 }, // VIII-1 - NAFISHA EWIFA DAMANIK (25/30 => 83)
  { studentId: 'usr-pd-0136554538', correctCount: 19, score: 63 }, // VIII-1 - NICHOLAS HOT ARO HAREFA (19/30 => 63)
  { studentId: 'usr-pd-0132607330', correctCount: 27, score: 90 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (27/30 => 90)
  { studentId: 'usr-pd-0135742504', correctCount: 22, score: 73 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (22/30 => 73)
  { studentId: 'usr-pd-3137078860', correctCount: 21, score: 70 }, // VIII-1 - STEVANI SARAGI (21/30 => 70)
  { studentId: 'usr-pd-3136134319', correctCount: 17, score: 57 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (17/30 => 57)
  { studentId: 'usr-pd-0138399363', correctCount: 8, score: 27 }, // VIII-2 - ADITIA PANDIANGAN (8/30 => 27)
  { studentId: 'usr-pd-0134058164', correctCount: 9, score: 30 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (9/30 => 30)
  { studentId: 'usr-pd-3132874842', correctCount: 14, score: 47 }, // VIII-2 - ERSYA FITRI (14/30 => 47)
  { studentId: 'usr-pd-0139803944', correctCount: 9, score: 30 }, // VIII-2 - KEANO ALVARDOTA MANALU (9/30 => 30)
  { studentId: 'usr-pd-3135934731', correctCount: 15, score: 50 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (15/30 => 50)
  { studentId: 'usr-pd-3131190652', correctCount: 12, score: 40 }, // VIII-2 - MEILISA ZAHRA SIREGAR (12/30 => 40)
  { studentId: 'usr-pd-3134444290', correctCount: 9, score: 30 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (9/30 => 30)
  { studentId: 'usr-pd-0134722870', correctCount: 14, score: 47 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (14/30 => 47)
  { studentId: 'usr-pd-3137626562', correctCount: 15, score: 50 }, // VIII-2 - RINA KRISTINA PASARIBU (15/30 => 50)
  { studentId: 'usr-pd-0131328156', correctCount: 27, score: 90 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (27/30 => 90)
  { studentId: 'usr-pd-0132103413', correctCount: 10, score: 33 }, // VIII-2 - SYAHRIANI NAIBAHO (10/30 => 33)
  { studentId: 'usr-pd-3132013283', correctCount: 10, score: 33 }, // VIII-2 - THEOPILUS NATHANAEL L. TOBING (10/30 => 33)
  { studentId: 'usr-pd-3135138813', correctCount: 26, score: 87 }, // VIII-2 - WINNER SUSENO PASARIBU (26/30 => 87)
  { studentId: 'usr-pd-0137047144', correctCount: 21, score: 70 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (21/30 => 70)
  { studentId: 'usr-pd-0136925579', correctCount: 25, score: 83 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (25/30 => 83)
  { studentId: 'usr-pd-0122951747', correctCount: 18, score: 60 }, // VIII-3 - AURELITA PANGGABEAN (18/30 => 60)
  { studentId: 'usr-pd-0132763195', correctCount: 24, score: 80 }, // VIII-3 - DEANDRA JESICA PURBA (24/30 => 80)
  { studentId: 'usr-pd-3137247070', correctCount: 26, score: 87 }, // VIII-3 - DIAN KURNIAWAN LASE (26/30 => 87)
  { studentId: 'usr-pd-0136737684', correctCount: 26, score: 87 }, // VIII-3 - GRACE AMELIA HUTASOIT (26/30 => 87)
  { studentId: 'usr-pd-0138705360', correctCount: 26, score: 87 }, // VIII-3 - HANNA MUTIARA CINTA (26/30 => 87)
  { studentId: 'usr-pd-0138392608', correctCount: 28, score: 93 }, // VIII-3 - HELEN JOVITA HALOHO (28/30 => 93)
  { studentId: 'usr-pd-3137792872', correctCount: 18, score: 60 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (18/30 => 60)
  { studentId: 'usr-pd-0138772575', correctCount: 17, score: 57 }, // VIII-3 - ISWARA BAZATOGU NDAHA (17/30 => 57)
  { studentId: 'usr-pd-3134668791', correctCount: 27, score: 90 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (27/30 => 90)
  { studentId: 'usr-pd-3136695513', correctCount: 23, score: 77 }, // VIII-3 - NADIRA RAMADHANI (23/30 => 77)
  { studentId: 'usr-pd-3139242306', correctCount: 26, score: 87 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (26/30 => 87)
  { studentId: 'usr-pd-0138152017', correctCount: 17, score: 57 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (17/30 => 57)
  { studentId: 'usr-pd-0128891536', correctCount: 22, score: 73 }, // VIII-3 - VANESSA PUTRI SITINJAK (22/30 => 73)
  { studentId: 'usr-pd-3133902934', correctCount: 26, score: 87 }, // VIII-3 - VIRA ANANDA MULIA (26/30 => 87)
  { studentId: 'usr-pd-0137552309', correctCount: 7, score: 23 }, // VIII-4 - ABISYAH RAMADHAN (7/30 => 23)
  { studentId: 'usr-pd-3137618845', correctCount: 19, score: 63 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (19/30 => 63)
  { studentId: 'usr-pd-0133551168', correctCount: 27, score: 90 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (27/30 => 90)
  { studentId: 'usr-pd-0123492902', correctCount: 23, score: 77 }, // VIII-4 - BELLA SAHARA (23/30 => 77)
  { studentId: 'usr-pd-0139619479', correctCount: 14, score: 47 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (14/30 => 47)
  { studentId: 'usr-pd-0136621184', correctCount: 25, score: 83 }, // VIII-4 - CLARA CRISTINE SIRAGAR (25/30 => 83)
  { studentId: 'usr-pd-0137880904', correctCount: 17, score: 57 }, // VIII-4 - CLARISA BELFA HUTABARAT (17/30 => 57)
  { studentId: 'usr-pd-0123675633', correctCount: 12, score: 40 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (12/30 => 40)
  { studentId: 'usr-pd-3138196882', correctCount: 14, score: 47 }, // VIII-4 - DIPTA PRANAJA (14/30 => 47)
  { studentId: 'usr-pd-3125655237', correctCount: 9, score: 30 }, // VIII-4 - FANLUSI ZEBUA (9/30 => 30)
  { studentId: 'usr-pd-0137603538', correctCount: 8, score: 27 }, // VIII-4 - FELIX BENEDICT HUTABARAT (8/30 => 27)
  { studentId: 'usr-pd-3137761177', correctCount: 11, score: 37 }, // VIII-4 - IMANUEL SIHALOHO (11/30 => 37)
  { studentId: 'usr-pd-3139344031', correctCount: 18, score: 60 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (18/30 => 60)
  { studentId: 'usr-pd-3126693510', correctCount: 22, score: 73 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (22/30 => 73)
  { studentId: 'usr-pd-3131829709', correctCount: 24, score: 80 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (24/30 => 80)
  { studentId: 'usr-pd-3138177529', correctCount: 21, score: 70 }, // VIII-4 - LYONA ELSINTA SIMAMORA (21/30 => 70)
  { studentId: 'usr-pd-0131749352', correctCount: 10, score: 33 }, // VIII-4 - MOSES KARIAMA GEA (10/30 => 33)
  { studentId: 'usr-pd-3139516222', correctCount: 11, score: 37 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (11/30 => 37)
  { studentId: 'usr-pd-0122890460', correctCount: 18, score: 60 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (18/30 => 60)
  { studentId: 'usr-pd-3131182571', correctCount: 17, score: 57 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (17/30 => 57)
  { studentId: 'usr-pd-3127133292', correctCount: 14, score: 47 }, // VIII-4 - SHIRREN LOYALTI HAREFA (14/30 => 47)
  { studentId: 'usr-pd-3132874985', correctCount: 21, score: 70 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (21/30 => 70)
  { studentId: 'usr-pd-0137666361', correctCount: 15, score: 50 }, // VIII-4 - TRISTAN ADAM TARIHORAN (15/30 => 50)
  { studentId: 'usr-pd-3136670574', correctCount: 25, score: 83 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (25/30 => 83)
  { studentId: 'usr-pd-0132707926', correctCount: 21, score: 70 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (21/30 => 70)
  { studentId: 'usr-pd-0131712022', correctCount: 11, score: 37 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (11/30 => 37)
  { studentId: 'usr-pd-3137292570', correctCount: 25, score: 83 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (25/30 => 83)
  { studentId: 'usr-pd-3134298463', correctCount: 23, score: 77 }, // VIII-5 - AUWIRA SASKYA LASE (23/30 => 77)
  { studentId: 'usr-pd-3131252306', correctCount: 22, score: 73 }, // VIII-5 - BENING ADIFA ZAHRA (22/30 => 73)
  { studentId: 'usr-pd-3133367063', correctCount: 16, score: 53 }, // VIII-5 - GRETHA MEILANI LIMBONG (16/30 => 53)
  { studentId: 'usr-pd-0139649678', correctCount: 21, score: 70 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (21/30 => 70)
  { studentId: 'usr-pd-3139474155', correctCount: 23, score: 77 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (23/30 => 77)
  { studentId: 'usr-pd-3130162452', correctCount: 21, score: 70 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (21/30 => 70)
  { studentId: 'usr-pd-3131848362', correctCount: 17, score: 57 }, // VIII-5 - NURIN AZRIYAH TANJUNG (17/30 => 57)
  { studentId: 'usr-pd-0136555370', correctCount: 14, score: 47 }, // VIII-5 - NURUL FATIMAH AZZAHRA (14/30 => 47)
  { studentId: 'usr-pd-0129315233', correctCount: 25, score: 83 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (25/30 => 83)
  { studentId: 'usr-pd-0131363723', correctCount: 26, score: 87 }, // VIII-5 - RANDY NATANAEL HUTAURUK (26/30 => 87)
  { studentId: 'usr-pd-3131377186', correctCount: 27, score: 90 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (27/30 => 90)
  { studentId: 'usr-pd-0137695194', correctCount: 6, score: 20 }, // VIII-5 - SEPTIAN SAMUEL HUTABARAT (6/30 => 20)
  { studentId: 'usr-pd-3135473780', correctCount: 26, score: 87 }, // VIII-5 - SRI RAISA PUTRI (26/30 => 87)
  { studentId: 'usr-pd-3126547807', correctCount: 28, score: 93 }, // VIII-5 - SUCI ANUGRAH LASE (28/30 => 93)
  { studentId: 'usr-pd-3139669013', correctCount: 15, score: 50 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (15/30 => 50)
  { studentId: 'usr-pd-0134421359', correctCount: 8, score: 27 }, // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (8/30 => 27)
  { studentId: 'usr-pd-3131666133', correctCount: 16, score: 53 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (16/30 => 53)
  { studentId: 'usr-pd-3103160737', correctCount: 21, score: 70 }, // VIII-5 - YUSMAN WARUHU (21/30 => 70)
  { studentId: 'usr-pd-3132781413', correctCount: 8, score: 27 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (8/30 => 27)
  { studentId: 'usr-pd-3139986865', correctCount: 10, score: 33 }, // VIII-6 - ANNISA PUTRI GEA (10/30 => 33)
  { studentId: 'usr-pd-3139585817', correctCount: 5, score: 17 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (5/30 => 17)
  { studentId: 'usr-pd-0139968441', correctCount: 7, score: 23 }, // VIII-6 - DENNIS ALVARO SINAMBELA (7/30 => 23)
  { studentId: 'usr-pd-3138562827', correctCount: 8, score: 27 }, // VIII-6 - EVAN LUKAS ADRIEL S (8/30 => 27)
  { studentId: 'usr-pd-3131392999', correctCount: 6, score: 20 }, // VIII-6 - FAHJRI SAPUTRA KOTO (6/30 => 20)
  { studentId: 'usr-pd-3136715482', correctCount: 7, score: 23 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (7/30 => 23)
  { studentId: 'usr-pd-3133783333', correctCount: 11, score: 37 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (11/30 => 37)
  { studentId: 'usr-pd-0124290245', correctCount: 8, score: 27 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (8/30 => 27)
  { studentId: 'usr-pd-0137033243', correctCount: 3, score: 10 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (3/30 => 10)
  { studentId: 'usr-pd-0136268093', correctCount: 10, score: 33 }, // VIII-6 - MIKAEL SIHOTANG (10/30 => 33)
  { studentId: 'usr-pd-3137912504', correctCount: 5, score: 17 }, // VIII-6 - NATHAN HUTAGALUNG (5/30 => 17)
  { studentId: 'usr-pd-3139729953', correctCount: 10, score: 33 }, // VIII-6 - RAIHAN THEO PRATAMA (10/30 => 33)
  { studentId: 'usr-pd-3128037304', correctCount: 8, score: 27 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (8/30 => 27)
  { studentId: 'usr-pd-3139728818', correctCount: 9, score: 30 }, // VIII-6 - SUCI MARITO LASE (9/30 => 30)
  { studentId: 'usr-pd-3130232296', correctCount: 7, score: 23 }, // VIII-6 - VIKI ARYA PANJAITAN (7/30 => 23)
  { studentId: 'usr-pd-3132561359', correctCount: 10, score: 33 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (10/30 => 33)
  { studentId: 'usr-pd-3132408730', correctCount: 17, score: 57 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (17/30 => 57)
  { studentId: 'usr-pd-0137676544', correctCount: 6, score: 20 }, // VIII-7 - APRIANI RONIKA NABABAN (6/30 => 20)
  { studentId: 'usr-pd-0122759142', correctCount: 9, score: 30 }, // VIII-7 - ARINI FITRI SIREGAR (9/30 => 30)
  { studentId: 'usr-pd-3132782111', correctCount: 10, score: 33 }, // VIII-7 - ASTARI HUTAURUK (10/30 => 33)
  { studentId: 'usr-pd-0138234653', correctCount: 4, score: 13 }, // VIII-7 - DIMASYA BERKAT NAZARA (4/30 => 13)
  { studentId: 'usr-pd-3138654054', correctCount: 6, score: 20 }, // VIII-7 - DITO ELI ZAMILI (6/30 => 20)
  { studentId: 'usr-pd-0137383230', correctCount: 13, score: 43 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (13/30 => 43)
  { studentId: 'usr-pd-3133861264', correctCount: 7, score: 23 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (7/30 => 23)
  { studentId: 'usr-pd-3135585153', correctCount: 8, score: 27 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (8/30 => 27)
  { studentId: 'usr-pd-3136497510', correctCount: 8, score: 27 }, // VIII-7 - KIARA AURELIA ZAHRA (8/30 => 27)
  { studentId: 'usr-pd-0131640114', correctCount: 11, score: 37 }, // VIII-7 - LUKAS F.A.N HUTAURUK (11/30 => 37)
  { studentId: 'usr-pd-0134466977', correctCount: 16, score: 53 }, // VIII-7 - MARIA BRIGITA HARAHAP (16/30 => 53)
  { studentId: 'usr-pd-3135084790', correctCount: 5, score: 17 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (5/30 => 17)
  { studentId: 'usr-pd-3139335071', correctCount: 9, score: 30 }, // VIII-7 - NAFISATUL ILMI (9/30 => 30)
  { studentId: 'usr-pd-0115342887', correctCount: 9, score: 30 }, // VIII-7 - NOVI ANGGRAINI (9/30 => 30)
  { studentId: 'usr-pd-3138225488', correctCount: 9, score: 30 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (9/30 => 30)
  { studentId: 'usr-pd-3131916731', correctCount: 14, score: 47 }, // VIII-7 - RAFLI JENIUS GEA (14/30 => 47)
  { studentId: 'usr-pd-3131976767', correctCount: 8, score: 27 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (8/30 => 27)
  { studentId: 'usr-pd-3139932283', correctCount: 10, score: 33 }, // VIII-7 - SELVIA WAHYUNI WARUWU (10/30 => 33)
  { studentId: 'usr-pd-3114661585', correctCount: 13, score: 43 }, // VIII-7 - SETIA MURNI GEA (13/30 => 43)
  { studentId: 'usr-pd-3139788703', correctCount: 10, score: 33 }, // VIII-7 - SONYA CRISTINA (10/30 => 33)
  { studentId: 'usr-pd-0134391687', correctCount: 3, score: 10 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (3/30 => 10)
  { studentId: 'usr-pd-0134949642', correctCount: 6, score: 20 }, // VIII-7 - WILSER REYER SITOHANG (6/30 => 20)
  { studentId: 'usr-pd-3136188512', correctCount: 6, score: 20 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (6/30 => 20)
  { studentId: 'usr-pd-0139217833', correctCount: 8, score: 27 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (8/30 => 27)
  { studentId: 'usr-pd-0139434645', correctCount: 11, score: 37 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (11/30 => 37)
  { studentId: 'usr-pd-3133723630', correctCount: 23, score: 77 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (23/30 => 77)
  { studentId: 'usr-pd-0129052666', correctCount: 19, score: 63 }, // VIII-8 - ASRIDO PANGGABEAN (19/30 => 63)
  { studentId: 'usr-pd-3137605431', correctCount: 21, score: 70 }, // VIII-8 - AURELIA HASNA (21/30 => 70)
  { studentId: 'usr-pd-3133647714', correctCount: 25, score: 83 }, // VIII-8 - DISYA RAHMADANI POHAN (25/30 => 83)
  { studentId: 'usr-pd-3139383642', correctCount: 24, score: 80 }, // VIII-8 - DIVA ZASKIA SIREGAR (24/30 => 80)
  { studentId: 'usr-pd-3131102687', correctCount: 26, score: 87 }, // VIII-8 - FAZRI REZKY ZEBUA (26/30 => 87)
  { studentId: 'usr-pd-3134029952', correctCount: 17, score: 57 }, // VIII-8 - FIRMAN RONANDES LAHAGU (17/30 => 57)
  { studentId: 'usr-pd-3135624739', correctCount: 9, score: 30 }, // VIII-8 - GITA MELATI SIBAGARIANG (9/30 => 30)
  { studentId: 'usr-pd-3127988890', correctCount: 20, score: 67 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (20/30 => 67)
  { studentId: 'usr-pd-3134663084', correctCount: 27, score: 90 }, // VIII-8 - KAISYAH HAPIKA IMANI (27/30 => 90)
  { studentId: 'usr-pd-0125051736', correctCount: 7, score: 23 }, // VIII-8 - NATALIA CRISTINE GULTOM (7/30 => 23)
  { studentId: 'usr-pd-3139715043', correctCount: 28, score: 93 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (28/30 => 93)
  { studentId: 'usr-pd-0133510060', correctCount: 24, score: 80 }, // VIII-8 - QORIATUN NISA HASIBUAN (24/30 => 80)
  { studentId: 'usr-pd-0133752360', correctCount: 17, score: 57 }, // VIII-8 - SAHWA NINDIA LUCIA (17/30 => 57)
  { studentId: 'usr-pd-0136594549', correctCount: 28, score: 93 }, // VIII-8 - SATRIA ERLANGGA SINAGA (28/30 => 93)
  { studentId: 'usr-pd-3134517215', correctCount: 27, score: 90 }, // VIII-8 - SAYDINA UMAR LUBIS (27/30 => 90)
  // Tambahan nilai resmi dari guru mapel MTK Kelas VIII (VIII-2, VIII-3, VIII-4)
  { studentId: 'usr-pd-0111235049', correctCount: 17, score: 57 }, // VIII-2 - OKTANIA PUTRI FELIA (17/30 => 57)
  { studentId: 'usr-pd-3139630415', correctCount: 7, score: 23 }, // VIII-2 - SALSABILA JAI (7/30 => 23)
  { studentId: 'usr-pd-3135171525', correctCount: 11, score: 37 }, // VIII-2 - CAHAYA PERTIWI SITORUS (11/30 => 37)
  { studentId: 'usr-pd-3138853305', correctCount: 9, score: 30 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (9/30 => 30)
  { studentId: 'usr-pd-3139183864', correctCount: 15, score: 50 }, // VIII-2 - WILLIAM EFENDY HUTAJULU (15/30 => 50)
  { studentId: 'usr-pd-0125043595', correctCount: 14, score: 47 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (14/30 => 47)
  { studentId: 'usr-pd-0138487845', correctCount: 5, score: 17 }, // VIII-2 - ADELLA FELISHA TARIGAN (5/30 => 17)
  { studentId: 'usr-pd-3124072199', correctCount: 17, score: 57 }, // VIII-2 - YUSUF ANUGRAH PRATAMA (17/30 => 57)
  { studentId: 'usr-pd-3138838933', correctCount: 17, score: 57 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (17/30 => 57)
  { studentId: 'usr-pd-0137642305', correctCount: 17, score: 57 }, // VIII-2 - FELICIA YOTHA A. SIALLAGAN (17/30 => 57)
  { studentId: 'usr-pd-3136876992', correctCount: 17, score: 57 }, // VIII-2 - MARIA VALENTICIA M. SIPAHUTAR (17/30 => 57)
  { studentId: 'usr-pd-0135064123', correctCount: 9, score: 30 }, // VIII-2 - JE FRIMAN ZALUKHU (9/30 => 30)
  { studentId: 'usr-pd-0132893288', correctCount: 16, score: 53 }, // VIII-2 - NADIN ANGGINA LEILANI (16/30 => 53)
  { studentId: 'usr-pd-regina-viii2-034', correctCount: 14, score: 47 }, // VIII-2 - REGINA ELISABETH SITORUS (14/30 => 47)
  { studentId: 'usr-pd-3137973719', correctCount: 9, score: 30 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (9/30 => 30)
  { studentId: 'usr-pd-0137101564', correctCount: 27, score: 90 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (27/30 => 90)
  { studentId: 'usr-pd-3131394225', correctCount: 17, score: 57 }, // VIII-2 - MEI KEZIA ZAI (17/30 => 57)
  { studentId: 'usr-pd-3124765245', correctCount: 28, score: 93 }, // VIII-3 - SATI WARUHU (28/30 => 93)
  { studentId: 'usr-pd-0137517376', correctCount: 24, score: 80 }, // VIII-3 - TIOMIRNA PASARIBU (24/30 => 80)
  { studentId: 'usr-pd-0132600862', correctCount: 29, score: 97 }, // VIII-3 - BRYAN SEBASTIANO SIMANUNGKALIT (29/30 => 97)
  { studentId: 'usr-pd-0123516470', correctCount: 25, score: 83 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (25/30 => 83)
  { studentId: 'usr-pd-3139808887', correctCount: 24, score: 80 }, // VIII-3 - THEO JANIZIO HUTABARAT (24/30 => 80)
  { studentId: 'usr-pd-0142165191', correctCount: 27, score: 90 }, // VIII-3 - FAISAL PANGGABEAN (27/30 => 90)
  { studentId: 'usr-pd-3132556451', correctCount: 21, score: 70 }, // VIII-3 - CATERINA AGAVE SITUMORANG (21/30 => 70)
  { studentId: 'usr-pd-3134073514', correctCount: 22, score: 73 }, // VIII-3 - YOSEFINA FEBRIYANTI SIMAMORA (22/30 => 73)
  { studentId: 'usr-pd-3123718776', correctCount: 22, score: 73 }, // VIII-3 - IREN ASSAFIYAH KOTO (22/30 => 73)
  { studentId: 'usr-pd-3137050768', correctCount: 22, score: 73 }, // VIII-3 - KEZIA ZALUKHU (22/30 => 73)
  { studentId: 'usr-pd-3134899091', correctCount: 20, score: 67 }, // VIII-3 - JUITA SITOMPUL (20/30 => 67)
  { studentId: 'usr-pd-0135413170', correctCount: 24, score: 80 }, // VIII-3 - MIKAEL TARIHORAN (24/30 => 80)
  { studentId: 'usr-pd-3132061708', correctCount: 16, score: 53 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (16/30 => 53)
  { studentId: 'usr-pd-3134550239', correctCount: 17, score: 57 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (17/30 => 57)
  { studentId: 'usr-pd-3132469001', correctCount: 20, score: 67 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (20/30 => 67)
  { studentId: 'usr-pd-0135402280', correctCount: 17, score: 57 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (17/30 => 57)
  { studentId: 'usr-pd-0133424803', correctCount: 23, score: 77 }, // VIII-3 - FRIKY SAMUEL SILABAN (23/30 => 77)
  { studentId: 'usr-pd-0133860094', correctCount: 13, score: 43 }, // VIII-4 - TABITHA ELIZABETH M. OMPUSUNGGU (13/30 => 43)
  { studentId: 'usr-pd-3136627818', correctCount: 12, score: 40 }, // VIII-4 - DIRMAN MENDROFA (12/30 => 40)
  // Tambahan nilai susulan MTK Kelas VIII (VIII-6 dan VIII-7)
  { studentId: 'usr-pd-0137433555', correctCount: 5, score: 17 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (16,67 => 5/30 => 17)
  { studentId: 'usr-pd-3122877105', correctCount: 8, score: 27 }, // VIII-6 - RAFNA SRI RAHAYU (26,67 => 8/30 => 27)
  { studentId: 'usr-pd-3131845839', correctCount: 12, score: 40 }, // VIII-6 - CELSYA FEBRIANTI LASE (40 => 12/30 => 40)
  { studentId: 'usr-pd-3135970257', correctCount: 13, score: 43 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (43,33 => 13/30 => 43)
  { studentId: 'usr-pd-0136158376', correctCount: 10, score: 33 }, // VIII-6 - FELECIA IVANA BANGUN (33,33 => 10/30 => 33)
  { studentId: 'usr-pd-3134165041', correctCount: 11, score: 37 }, // VIII-6 - ASRAF ALWI SIMBOLON (36,67 => 11/30 => 37)
  { studentId: 'usr-pd-3121180912', correctCount: 7, score: 23 }, // VIII-6 - AYU NATZARI SIRINGORINGO (23,33 => 7/30 => 23)
  { studentId: 'usr-pd-3124512409', correctCount: 3, score: 10 }, // VIII-6 - ADLYANSYAH (10 => 3/30 => 10)
  { studentId: 'usr-pd-3120556508', correctCount: 6, score: 20 }, // VIII-6 - ZASKIYANDY (20 => 6/30 => 20)
  { studentId: 'usr-pd-0112206502', correctCount: 5, score: 17 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (16,67 => 5/30 => 17)
  { studentId: 'usr-pd-0139524906', correctCount: 7, score: 23 }, // VIII-6 - CANTIKA ZAHARA PUTRI (23,33 => 7/30 => 23)
  { studentId: 'usr-pd-3128410978', correctCount: 12, score: 40 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (40 => 12/30 => 40)
  { studentId: 'usr-pd-3133357920', correctCount: 5, score: 17 }, // VIII-6 - SALSA ALENSYAH (16,67 => 5/30 => 17)
  { studentId: 'usr-pd-3135026368', correctCount: 11, score: 37 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (36,67 => 11/30 => 37)
  { studentId: 'usr-pd-0131405752', correctCount: 12, score: 40 }, // VIII-7 - ABDUL QHALIQ PASARIBU (40 => 12/30 => 40)
  { studentId: 'usr-pd-3132028199', correctCount: 10, score: 33 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (33,33 => 10/30 => 33)
  { studentId: 'usr-pd-3139098728', correctCount: 7, score: 23 }, // VIII-7 - RAHMANSYAH LAOLI (23,33 => 7/30 => 23)
  { studentId: 'usr-pd-3134436621', correctCount: 10, score: 33 }, // VIII-7 - WAHYUDHI MANIK (33,33 => 10/30 => 33)
  { studentId: 'usr-pd-3132152888', correctCount: 14, score: 47 }, // VIII-7 - NASRAN PARGAULAN (46,67 => 14/30 => 47)
  // Tambahan nilai kertas Matematika Kelas VIII-8 dari guru mapel
  { studentId: 'usr-pd-0126750766', correctCount: 23, score: 76 }, // VIII-8 - ADE SATRIA TEGUH ZAI (Nilai kertas => 76)
  { studentId: 'usr-pd-3123741708', correctCount: 23, score: 76 }, // VIII-8 - ALDY ARDIANSYAH (Nilai kertas => 76)
  { studentId: 'usr-pd-0133817722', correctCount: 22, score: 73 }, // VIII-8 - BAYU ADITIA (Nilai kertas => 73)
  { studentId: 'usr-pd-3135779583', correctCount: 23, score: 76 }, // VIII-8 - DAMAR ULANSAH TANJUNG (Nilai kertas => 76)
  { studentId: 'usr-pd-3132821635', correctCount: 24, score: 80 }, // VIII-8 - DIKA NATHAYU BATE'E (Nilai kertas => 80)
  { studentId: 'usr-pd-3133923609', correctCount: 20, score: 66 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (Nilai kertas => 66)
  { studentId: 'usr-pd-3136817558', correctCount: 23, score: 76 }, // VIII-8 - FAUZAN AMRI (Nilai kertas => 76)
  { studentId: 'usr-pd-0136831651', correctCount: 23, score: 76 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (Nilai kertas => 76)
  { studentId: 'usr-pd-3138200923', correctCount: 5, score: 16 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (Nilai kertas => 16)
  { studentId: 'usr-pd-0131195483', correctCount: 20, score: 66 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (Nilai kertas => 66)
  { studentId: 'usr-pd-3124869998', correctCount: 24, score: 80 }, // VIII-8 - RAGIL TRI AFFANDI HULU (Nilai kertas => 80)
  { studentId: 'usr-pd-3127027676', correctCount: 25, score: 83 }, // VIII-8 - RENDI ADAMSYAH BUGIS (Nilai kertas => 83)
  // Tambahan nilai kertas Matematika Kelas VIII-5 dari guru mapel
  { studentId: 'usr-pd-0137580888', correctCount: 12, score: 39 }, // VIII-5 - ROSWITA LASE (Nilai kertas => 39)
  { studentId: 'usr-pd-0126917193', correctCount: 13, score: 43 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (Nilai kertas => 43)
  { studentId: 'usr-pd-3139665914', correctCount: 10, score: 33 }, // VIII-5 - GILBERT JANRIANO HUTABARAT (Nilai kertas => 33)
  { studentId: 'usr-pd-3139475855', correctCount: 14, score: 46 }, // VIII-5 - TASYA TANJUNG (Nilai kertas => 46)
  { studentId: 'usr-pd-3139922093', correctCount: 12, score: 40 }, // VIII-5 - FIRDAUS WARUWU (Nilai kertas => 40)
  { studentId: 'usr-pd-0135256184', correctCount: 13, score: 42 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (Nilai kertas => 42)
  { studentId: 'usr-pd-0126833147', correctCount: 13, score: 42 }, // VIII-5 - MULAK RAJA NAINGGOLAN (Nilai kertas => 42)
  { studentId: 'usr-pd-3134404341', correctCount: 6, score: 20 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (Nilai kertas => 20)
  { studentId: 'usr-pd-0122870876', correctCount: 10, score: 33 }, // VIII-5 - ANGELLISA NAFKANIA (Nilai kertas => 33)
  { studentId: 'usr-pd-0132713402', correctCount: 12, score: 40 }, // VIII-5 - SEBASTIAN FRIZT MANALU (Nilai kertas => 40)
  { studentId: 'usr-pd-0123259484', correctCount: 10, score: 33 }, // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (Nilai kertas => 33)
  { studentId: 'usr-pd-0121568484', correctCount: 11, score: 36 }, // VIII-5 - CHRISTIAN SIHOMBING (Nilai kertas => 36)
];

const BEST_SCORE_MAP = new Map<string, MatViiiScoreEntry>();
for (const entry of RAW_MAT_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (!prev || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, entry);
  }
}

export const MAT_VIII_IMPORTED_SCORES: MatViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.values());

export const MAT_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  MAT_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedMatViiiSessions(examDateFallback = '2026-12-08'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of MAT_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 30;
    const wrongCount = Math.max(0, totalQuestionsCount - entry.correctCount);

    sessions.push({
      id: `ses-${student.id}-${MAT_VIII_EXAM_ID}`,
      examId: MAT_VIII_EXAM_ID,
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
      attendanceNotes: `Nilai resmi Matematika Kelas VIII (Benar ${entry.correctCount}/30)`,
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount: entry.correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: `Nilai Resmi Matematika VIII (${entry.correctCount}/30)`,
    });
  }

  return sessions;
}

export function buildImportedMatViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Matematika',
    code: MAT_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Matematika (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '08 Des 2026',
    violationsCount: 0,
  };
}
