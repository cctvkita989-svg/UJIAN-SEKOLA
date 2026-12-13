// Imported official Bahasa Inggris Kelas VIII scores from PAS PDF (183 entries) + 57 paper/susulan entries (VIII-1 s/d VIII-8)
// Scores are on 0-100 scale with 40 questions: correctCount = Math.round((score / 100) * 40).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface IngViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const ING_VIII_EXAM_ID = 'pas-draft-h4-big-viii';

const RAW_ING_VIII_IMPORTED_SCORES: IngViiiScoreEntry[] = [
  // Nilai resmi Bahasa Inggris Kelas VIII dari PDF Untitled form (183 entri, skala 0-100)
  { studentId: 'usr-pd-3122962585', correctCount: 38, score: 95 }, // VIII-1 - ADANTA SHINE HUTAPEA (95/100)
  { studentId: 'usr-pd-0135886016', correctCount: 27, score: 67 }, // VIII-1 - ALVARO YOSEPH G. MARBUN (67/100)
  { studentId: 'usr-pd-3133459805', correctCount: 36, score: 91 }, // VIII-1 - ALVIN RAMON HUTAURUK (91/100)
  { studentId: 'usr-pd-0133220691', correctCount: 38, score: 94 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (94/100)
  { studentId: 'usr-pd-3139627670', correctCount: 20, score: 49 }, // VIII-1 - ANGGA PUTRA JAYA HULU (49/100)
  { studentId: 'usr-pd-0137226051', correctCount: 40, score: 100 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (100/100)
  { studentId: 'usr-pd-0136160121', correctCount: 33, score: 82 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (82/100)
  { studentId: 'usr-pd-0126009222', correctCount: 29, score: 73 }, // VIII-1 - DEA ANGGREINI HAREFA (73/100)
  { studentId: 'usr-pd-0128148482', correctCount: 29, score: 73 }, // VIII-1 - DESTINAWATI SITOHANG (73/100)
  { studentId: 'usr-pd-0135078220', correctCount: 38, score: 94 }, // VIII-1 - FELIX NATHAN SITORUS (94/100)
  { studentId: 'usr-pd-0132908208', correctCount: 36, score: 91 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (91/100)
  { studentId: 'usr-pd-0135191924', correctCount: 28, score: 70 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (70/100)
  { studentId: 'usr-pd-0132071110', correctCount: 28, score: 71 }, // VIII-1 - FRITZ EVER H. SITANGGANG (71/100)
  { studentId: 'usr-pd-0138576875', correctCount: 39, score: 97 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (97/100)
  { studentId: 'usr-pd-3136069481', correctCount: 16, score: 40 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (40/100)
  { studentId: 'usr-pd-3131058275', correctCount: 38, score: 96 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (96/100)
  { studentId: 'usr-pd-0137975833', correctCount: 36, score: 89 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (89/100)
  { studentId: 'usr-pd-3135205391', correctCount: 36, score: 91 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (91/100)
  { studentId: 'usr-pd-0137557379', correctCount: 37, score: 92 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (92/100)
  { studentId: 'usr-pd-0125090167', correctCount: 36, score: 91 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (91/100)
  { studentId: 'usr-pd-3136040236', correctCount: 39, score: 97 }, // VIII-1 - MATTHEW FAZIO TARIGAN (97/100)
  { studentId: 'usr-pd-260801024', correctCount: 38, score: 94 }, // VIII-1 - NAFISHA EWIFA DAMANIK (94/100)
  { studentId: 'usr-pd-0132607330', correctCount: 38, score: 94 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (94/100)
  { studentId: 'usr-pd-0135742504', correctCount: 36, score: 90 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (90/100)
  { studentId: 'usr-pd-3137078860', correctCount: 36, score: 91 }, // VIII-1 - STEVANI SARAGI (91/100)
  { studentId: 'usr-pd-0136535723', correctCount: 24, score: 61 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (61/100)
  { studentId: 'usr-pd-3136134319', correctCount: 30, score: 74 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (74/100)
  { studentId: 'usr-pd-0138487845', correctCount: 28, score: 70 }, // VIII-2 - ADELLA FELISHA TARIGAN (70/100)
  { studentId: 'usr-pd-0138399363', correctCount: 30, score: 75 }, // VIII-2 - ADITIA PANDIANGAN (75/100)
  { studentId: 'usr-pd-0125043595', correctCount: 25, score: 62 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (62/100)
  { studentId: 'usr-pd-0134058164', correctCount: 30, score: 76 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (76/100)
  { studentId: 'usr-pd-3132874842', correctCount: 23, score: 57 }, // VIII-2 - ERSYA FITRI (57/100)
  { studentId: 'usr-pd-0139803944', correctCount: 28, score: 70 }, // VIII-2 - KEANO ALVARDOTA MANALU (70/100)
  { studentId: 'usr-pd-3135934731', correctCount: 38, score: 94 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (94/100)
  { studentId: 'usr-pd-3138853305', correctCount: 36, score: 90 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (90/100)
  { studentId: 'usr-pd-3131394225', correctCount: 17, score: 43 }, // VIII-2 - MEI KEZIA ZAI (43/100)
  { studentId: 'usr-pd-3131190652', correctCount: 21, score: 53 }, // VIII-2 - MEILISA ZAHRA SIREGAR (53/100)
  { studentId: 'usr-pd-3134444290', correctCount: 31, score: 78 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (78/100)
  { studentId: 'usr-pd-0132893288', correctCount: 28, score: 70 }, // VIII-2 - NADIN ANGGINA LEILANI (70/100)
  { studentId: 'usr-pd-3137973719', correctCount: 22, score: 56 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (56/100)
  { studentId: 'usr-pd-3138838933', correctCount: 27, score: 67 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (67/100)
  { studentId: 'usr-pd-0111235049', correctCount: 8, score: 19 }, // VIII-2 - OKTANIA PUTRI FELIA (19/100)
  { studentId: 'usr-pd-0137101564', correctCount: 30, score: 76 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (76/100)
  { studentId: 'usr-pd-0134722870', correctCount: 27, score: 68 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (68/100)
  { studentId: 'usr-pd-3137626562', correctCount: 21, score: 52 }, // VIII-2 - RINA KRISTINA PASARIBU (52/100)
  { studentId: 'usr-pd-0132103413', correctCount: 22, score: 54 }, // VIII-2 - SYAHRIANI NAIBAHO (54/100)
  { studentId: 'usr-pd-3135138813', correctCount: 32, score: 81 }, // VIII-2 - WINNER SUSENO PASARIBU (81/100)
  { studentId: 'usr-pd-0137047144', correctCount: 30, score: 74 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (74/100)
  { studentId: 'usr-pd-0136925579', correctCount: 34, score: 86 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (86/100)
  { studentId: 'usr-pd-0122951747', correctCount: 32, score: 80 }, // VIII-3 - AURELITA PANGGABEAN (80/100)
  { studentId: 'usr-pd-0132763195', correctCount: 35, score: 88 }, // VIII-3 - DEANDRA JESICA PURBA (88/100)
  { studentId: 'usr-pd-3137247070', correctCount: 31, score: 78 }, // VIII-3 - DIAN KURNIAWAN LASE (78/100)
  { studentId: 'usr-pd-0133424803', correctCount: 27, score: 67 }, // VIII-3 - FRIKY SAMUEL SILABAN (67/100)
  { studentId: 'usr-pd-0136737684', correctCount: 22, score: 56 }, // VIII-3 - GRACE AMELIA HUTASOIT (56/100)
  { studentId: 'usr-pd-0138705360', correctCount: 36, score: 89 }, // VIII-3 - HANNA MUTIARA CINTA (89/100)
  { studentId: 'usr-pd-0138392608', correctCount: 34, score: 86 }, // VIII-3 - HELEN JOVITA HALOHO (86/100)
  { studentId: 'usr-pd-3137792872', correctCount: 30, score: 75 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (75/100)
  { studentId: 'usr-pd-0138772575', correctCount: 25, score: 62 }, // VIII-3 - ISWARA BAZATOGU NDAHA (62/100)
  { studentId: 'usr-pd-3134668791', correctCount: 34, score: 86 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (86/100)
  { studentId: 'usr-pd-3136695513', correctCount: 19, score: 48 }, // VIII-3 - NADIRA RAMADHANI (48/100)
  { studentId: 'usr-pd-3139242306', correctCount: 28, score: 70 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (70/100)
  { studentId: 'usr-pd-0138152017', correctCount: 34, score: 85 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (85/100)
  { studentId: 'usr-pd-3139808887', correctCount: 36, score: 90 }, // VIII-3 - THEO JANIZIO HUTABARAT (90/100)
  { studentId: 'usr-pd-0123516470', correctCount: 39, score: 97 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (97/100)
  { studentId: 'usr-pd-0128891536', correctCount: 33, score: 82 }, // VIII-3 - VANESSA PUTRI SITINJAK (82/100)
  { studentId: 'usr-pd-3133902934', correctCount: 28, score: 69 }, // VIII-3 - VIRA ANANDA MULIA (69/100)
  { studentId: 'usr-pd-0137552309', correctCount: 17, score: 43 }, // VIII-4 - ABISYAH RAMADHAN (43/100)
  { studentId: 'usr-pd-3137618845', correctCount: 26, score: 65 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (65/100)
  { studentId: 'usr-pd-3139091379', correctCount: 32, score: 81 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (81/100)
  { studentId: 'usr-pd-0123492902', correctCount: 16, score: 39 }, // VIII-4 - BELLA SAHARA (39/100)
  { studentId: 'usr-pd-0139619479', correctCount: 24, score: 60 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (60/100)
  { studentId: 'usr-pd-0136621184', correctCount: 20, score: 50 }, // VIII-4 - CLARA CRISTINE SIRAGAR (50/100)
  { studentId: 'usr-pd-0123675633', correctCount: 26, score: 65 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (65/100)
  { studentId: 'usr-pd-3138196882', correctCount: 31, score: 77 }, // VIII-4 - DIPTA PRANAJA (77/100)
  { studentId: 'usr-pd-3125655237', correctCount: 18, score: 45 }, // VIII-4 - FANLUSI ZEBUA (45/100)
  { studentId: 'usr-pd-0137603538', correctCount: 16, score: 40 }, // VIII-4 - FELIX BENEDICT HUTABARAT (40/100)
  { studentId: 'usr-pd-3136487170', correctCount: 28, score: 71 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (71/100)
  { studentId: 'usr-pd-3137761177', correctCount: 33, score: 83 }, // VIII-4 - IMANUEL SIHALOHO (83/100)
  { studentId: 'usr-pd-3139344031', correctCount: 32, score: 79 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (79/100)
  { studentId: 'usr-pd-3126693510', correctCount: 34, score: 84 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (84/100)
  { studentId: 'usr-pd-3131829709', correctCount: 21, score: 52 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (52/100)
  { studentId: 'usr-pd-3138177529', correctCount: 32, score: 80 }, // VIII-4 - LYONA ELSINTA SIMAMORA (80/100)
  { studentId: 'usr-pd-0131749352', correctCount: 23, score: 58 }, // VIII-4 - MOSES KARIAMA GEA (58/100)
  { studentId: 'usr-pd-3139516222', correctCount: 13, score: 33 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (33/100)
  { studentId: 'usr-pd-0122890460', correctCount: 24, score: 59 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (59/100)
  { studentId: 'usr-pd-3131182571', correctCount: 27, score: 67 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (67/100)
  { studentId: 'usr-pd-3127133292', correctCount: 24, score: 61 }, // VIII-4 - SHIRREN LOYALTI HAREFA (61/100)
  { studentId: 'usr-pd-3132874985', correctCount: 14, score: 36 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (36/100)
  { studentId: 'usr-pd-0137666361', correctCount: 32, score: 79 }, // VIII-4 - TRISTAN ADAM TARIHORAN (79/100)
  { studentId: 'usr-pd-3136670574', correctCount: 18, score: 45 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (45/100)
  { studentId: 'usr-pd-0132707926', correctCount: 12, score: 30 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (30/100)
  { studentId: 'usr-pd-0131712022', correctCount: 25, score: 62 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (62/100)
  { studentId: 'usr-pd-3137292570', correctCount: 33, score: 82 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (82/100)
  { studentId: 'usr-pd-3134298463', correctCount: 16, score: 40 }, // VIII-5 - AUWIRA SASKYA LASE (40/100)
  { studentId: 'usr-pd-3131252306', correctCount: 32, score: 79 }, // VIII-5 - BENING ADIFA ZAHRA (79/100)
  { studentId: 'usr-pd-3133367063', correctCount: 32, score: 79 }, // VIII-5 - GRETHA MEILANI LIMBONG (79/100)
  { studentId: 'usr-pd-0139649678', correctCount: 33, score: 83 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (83/100)
  { studentId: 'usr-pd-3139474155', correctCount: 28, score: 71 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (71/100)
  { studentId: 'usr-pd-3130162452', correctCount: 12, score: 30 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (30/100)
  { studentId: 'usr-pd-3131848362', correctCount: 23, score: 58 }, // VIII-5 - NURIN AZRIYAH TANJUNG (58/100)
  { studentId: 'usr-pd-0136555370', correctCount: 22, score: 54 }, // VIII-5 - NURUL FATIMAH AZZAHRA (54/100)
  { studentId: 'usr-pd-0129315233', correctCount: 13, score: 33 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (33/100)
  { studentId: 'usr-pd-3136135858', correctCount: 17, score: 43 }, // VIII-5 - PUTRI SYAKHILA (43/100)
  { studentId: 'usr-pd-0131363723', correctCount: 27, score: 67 }, // VIII-5 - RANDY NATANAEL HUTAURUK (67/100)
  { studentId: 'usr-pd-3131377186', correctCount: 28, score: 71 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (71/100)
  { studentId: 'usr-pd-3135473780', correctCount: 33, score: 82 }, // VIII-5 - SRI RAISA PUTRI (82/100)
  { studentId: 'usr-pd-3126547807', correctCount: 27, score: 68 }, // VIII-5 - SUCI ANUGRAH LASE (68/100)
  { studentId: 'usr-pd-3139669013', correctCount: 32, score: 79 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (79/100)
  { studentId: 'usr-pd-0134421359', correctCount: 28, score: 69 }, // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (69/100)
  { studentId: 'usr-pd-3131666133', correctCount: 19, score: 48 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (48/100)
  { studentId: 'usr-pd-3103160737', correctCount: 24, score: 61 }, // VIII-5 - YUSMAN WARUHU (61/100)
  { studentId: 'usr-pd-3132781413', correctCount: 8, score: 19 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (19/100)
  { studentId: 'usr-pd-3139986865', correctCount: 15, score: 37 }, // VIII-6 - ANNISA PUTRI GEA (37/100)
  { studentId: 'usr-pd-3139585817', correctCount: 10, score: 24 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (24/100)
  { studentId: 'usr-pd-0112206502', correctCount: 11, score: 28 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (28/100)
  { studentId: 'usr-pd-0139968441', correctCount: 13, score: 33 }, // VIII-6 - DENNIS ALVARO SINAMBELA (33/100)
  { studentId: 'usr-pd-3138562827', correctCount: 17, score: 42 }, // VIII-6 - EVAN LUKAS ADRIEL S (42/100)
  { studentId: 'usr-pd-0136158376', correctCount: 22, score: 54 }, // VIII-6 - FELECIA IVANA BANGUN (54/100)
  { studentId: 'usr-pd-3136715482', correctCount: 12, score: 30 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (30/100)
  { studentId: 'usr-pd-3133783333', correctCount: 34, score: 84 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (84/100)
  { studentId: 'usr-pd-0124290245', correctCount: 24, score: 59 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (59/100)
  { studentId: 'usr-pd-0137033243', correctCount: 20, score: 49 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (49/100)
  { studentId: 'usr-pd-0136268093', correctCount: 23, score: 57 }, // VIII-6 - MIKAEL SIHOTANG (57/100)
  { studentId: 'usr-pd-3137912504', correctCount: 37, score: 92 }, // VIII-6 - NATHAN HUTAGALUNG (92/100)
  { studentId: 'usr-pd-3131392999', correctCount: 18, score: 45 }, // VIII-6 - FAHJRI SAPUTRA KOTO (45/100)
  { studentId: 'usr-pd-3138866485', correctCount: 15, score: 37 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (37/100)
  { studentId: 'usr-pd-3139729953', correctCount: 22, score: 54 }, // VIII-6 - RAIHAN THEO PRATAMA (54/100)
  { studentId: 'usr-pd-3128037304', correctCount: 14, score: 36 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (36/100)
  { studentId: 'usr-pd-3131945395', correctCount: 22, score: 55 }, // VIII-6 - REYHAN EFENDI (55/100)
  { studentId: 'usr-pd-3135970257', correctCount: 28, score: 69 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (69/100)
  { studentId: 'usr-pd-3139728818', correctCount: 20, score: 49 }, // VIII-6 - SUCI MARITO LASE (49/100)
  { studentId: 'usr-pd-3130232296', correctCount: 11, score: 28 }, // VIII-6 - VIKI ARYA PANJAITAN (28/100)
  { studentId: 'usr-pd-3132561359', correctCount: 22, score: 54 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (54/100)
  { studentId: 'usr-pd-3132408730', correctCount: 20, score: 51 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (51/100)
  { studentId: 'usr-pd-0137676544', correctCount: 10, score: 26 }, // VIII-7 - APRIANI RONIKA NABABAN (26/100)
  { studentId: 'usr-pd-0122759142', correctCount: 16, score: 39 }, // VIII-7 - ARINI FITRI SIREGAR (39/100)
  { studentId: 'usr-pd-0138234653', correctCount: 21, score: 53 }, // VIII-7 - DIMASYA BERKAT NAZARA (53/100)
  { studentId: 'usr-pd-3138654054', correctCount: 22, score: 56 }, // VIII-7 - DITO ELI ZAMILI (56/100)
  { studentId: 'usr-pd-3133861264', correctCount: 25, score: 63 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (63/100)
  { studentId: 'usr-pd-3135585153', correctCount: 22, score: 55 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (55/100)
  { studentId: 'usr-pd-3136497510', correctCount: 10, score: 26 }, // VIII-7 - KIARA AURELIA ZAHRA (26/100)
  { studentId: 'usr-pd-0131640114', correctCount: 23, score: 58 }, // VIII-7 - LUKAS F.A.N HUTAURUK (58/100)
  { studentId: 'usr-pd-0134466977', correctCount: 25, score: 63 }, // VIII-7 - MARIA BRIGITA HARAHAP (63/100)
  { studentId: 'usr-pd-0132123286', correctCount: 24, score: 61 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (61/100)
  { studentId: 'usr-pd-3135084790', correctCount: 16, score: 40 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (40/100)
  { studentId: 'usr-pd-3138225488', correctCount: 21, score: 53 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (53/100)
  { studentId: 'usr-pd-3131916731', correctCount: 22, score: 54 }, // VIII-7 - RAFLI JENIUS GEA (54/100)
  { studentId: 'usr-pd-3139098728', correctCount: 10, score: 25 }, // VIII-7 - RAHMANSYAH LAOLI (25/100)
  { studentId: 'usr-pd-3131976767', correctCount: 19, score: 48 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (48/100)
  { studentId: 'usr-pd-3139932283', correctCount: 10, score: 26 }, // VIII-7 - SELVIA WAHYUNI WARUWU (26/100)
  { studentId: 'usr-pd-3114661585', correctCount: 17, score: 42 }, // VIII-7 - SETIA MURNI GEA (42/100)
  { studentId: 'usr-pd-3139788703', correctCount: 25, score: 62 }, // VIII-7 - SONYA CRISTINA (62/100)
  { studentId: 'usr-pd-3135026368', correctCount: 14, score: 35 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (35/100)
  { studentId: 'usr-pd-0134391687', correctCount: 14, score: 35 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (35/100)
  { studentId: 'usr-pd-3134436621', correctCount: 12, score: 29 }, // VIII-7 - WAHYUDHI MANIK (29/100)
  { studentId: 'usr-pd-0134949642', correctCount: 15, score: 38 }, // VIII-7 - WILSER REYER SITOHANG (38/100)
  { studentId: 'usr-pd-3136188512', correctCount: 32, score: 79 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (79/100)
  { studentId: 'usr-pd-0139217833', correctCount: 26, score: 64 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (64/100)
  { studentId: 'usr-pd-0139434645', correctCount: 30, score: 74 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (74/100)
  { studentId: 'usr-pd-0126750766', correctCount: 10, score: 25 }, // VIII-8 - ADE SATRIA TEGUH ZAI (25/100)
  { studentId: 'usr-pd-3123741708', correctCount: 6, score: 15 }, // VIII-8 - ALDY ARDIANSYAH (15/100)
  { studentId: 'usr-pd-3133723630', correctCount: 32, score: 81 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (81/100)
  { studentId: 'usr-pd-0129052666', correctCount: 37, score: 93 }, // VIII-8 - ASRIDO PANGGABEAN (93/100)
  { studentId: 'usr-pd-3137605431', correctCount: 22, score: 54 }, // VIII-8 - AURELIA HASNA (54/100)
  { studentId: 'usr-pd-0133817722', correctCount: 9, score: 22 }, // VIII-8 - BAYU ADITIA (22/100)
  { studentId: 'usr-pd-3133647714', correctCount: 22, score: 55 }, // VIII-8 - DISYA RAHMADANI POHAN (55/100)
  { studentId: 'usr-pd-3139383642', correctCount: 16, score: 39 }, // VIII-8 - DIVA ZASKIA SIREGAR (39/100)
  { studentId: 'usr-pd-3133923609', correctCount: 16, score: 41 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (41/100)
  { studentId: 'usr-pd-3136817558', correctCount: 27, score: 67 }, // VIII-8 - FAUZAN AMRI (67/100)
  { studentId: 'usr-pd-3131102687', correctCount: 7, score: 18 }, // VIII-8 - FAZRI REZKY ZEBUA (18/100)
  { studentId: 'usr-pd-3134029952', correctCount: 21, score: 53 }, // VIII-8 - FIRMAN RONANDES LAHAGU (53/100)
  { studentId: 'usr-pd-3135624739', correctCount: 12, score: 29 }, // VIII-8 - GITA MELATI SIBAGARIANG (29/100)
  { studentId: 'usr-pd-0136831651', correctCount: 11, score: 28 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (28/100)
  { studentId: 'usr-pd-3127988890', correctCount: 27, score: 68 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (68/100)
  { studentId: 'usr-pd-3134663084', correctCount: 28, score: 69 }, // VIII-8 - KAISYAH HAPIKA IMANI (69/100)
  { studentId: 'usr-pd-0125051736', correctCount: 16, score: 40 }, // VIII-8 - NATALIA CRISTINE GULTOM (40/100)
  { studentId: 'usr-pd-3129389981', correctCount: 16, score: 41 }, // VIII-8 - NUR AINI PANDIANGAN (41/100)
  { studentId: 'usr-pd-3139715043', correctCount: 34, score: 85 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (85/100)
  { studentId: 'usr-pd-0133510060', correctCount: 34, score: 84 }, // VIII-8 - QORIATUN NISA HASIBUAN (84/100)
  { studentId: 'usr-pd-0131195483', correctCount: 12, score: 30 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (30/100)
  { studentId: 'usr-pd-0133752360', correctCount: 17, score: 43 }, // VIII-8 - SAHWA NINDIA LUCIA (43/100)
  { studentId: 'usr-pd-0136594549', correctCount: 26, score: 65 }, // VIII-8 - SATRIA ERLANGGA SINAGA (65/100)
  { studentId: 'usr-pd-3134517215', correctCount: 8, score: 20 }, // VIII-8 - SAYDINA UMAR LUBIS (20/100)
  // Nilai susulan / lembar kertas Bahasa Inggris Kelas VIII (57 entri, skala 0-100)
  { studentId: 'usr-pd-3136876992', correctCount: 14, score: 36 }, // VIII-2 - MARIA VALENTICIA M. SIPAHUTAR (Susulan 36/100)
  { studentId: 'usr-pd-3139183864', correctCount: 16, score: 40 }, // VIII-2 - WILLIAM EFENDY HUTAJULU (Susulan 40/100)
  { studentId: 'usr-pd-3135171525', correctCount: 10, score: 26 }, // VIII-2 - CAHAYA PERTIWI SITORUS (Susulan 26/100)
  { studentId: 'usr-pd-3124072199', correctCount: 16, score: 41 }, // VIII-2 - YUSUF ANUGRAH PRATAMA (Susulan 41/100)
  { studentId: 'usr-pd-0135064123', correctCount: 11, score: 28 }, // VIII-2 - JE FRIMAN ZALUKHU (Susulan 28/100)
  { studentId: 'usr-pd-3132013283', correctCount: 14, score: 35 }, // VIII-2 - THEOPILUS NATHANAEL L. TOBING (Susulan 35/100)
  { studentId: 'usr-pd-regina-viii2-034', correctCount: 14, score: 36 }, // VIII-2 - REGINA ELISABETH SITORUS (Susulan 36/100)
  { studentId: 'usr-pd-0142165191', correctCount: 12, score: 29 }, // VIII-3 - FAISAL PANGGABEAN (Susulan 29/100)
  { studentId: 'usr-pd-3132469001', correctCount: 7, score: 17 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (Susulan 17/100)
  { studentId: 'usr-pd-0137517376', correctCount: 16, score: 40 }, // VIII-3 - TIOMIRNA PASARIBU (Susulan 40/100)
  { studentId: 'usr-pd-3134550239', correctCount: 20, score: 49 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (Susulan 49/100)
  { studentId: 'usr-pd-3132061708', correctCount: 18, score: 46 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (Susulan 46/100)
  { studentId: 'usr-pd-3134899091', correctCount: 13, score: 32 }, // VIII-3 - JUITA SITOMPUL (Susulan 32/100)
  { studentId: 'usr-pd-0135413170', correctCount: 18, score: 46 }, // VIII-3 - MIKAEL TARIHORAN (Susulan 46/100)
  { studentId: 'usr-pd-3123718776', correctCount: 13, score: 33 }, // VIII-3 - IREN ASSAFIYAH KOTO (Susulan 33/100)
  { studentId: 'usr-pd-0135402280', correctCount: 12, score: 30 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (Susulan 30/100)
  { studentId: 'usr-pd-0132600862', correctCount: 15, score: 38 }, // VIII-3 - BRYAN SEBASTIANO SIMANUNGKALIT (Susulan 38/100)
  { studentId: 'usr-pd-3124765245', correctCount: 14, score: 35 }, // VIII-3 - SATI WARUHU (Susulan 35/100)
  { studentId: 'usr-pd-3134073514', correctCount: 14, score: 36 }, // VIII-3 - YOSEFINA FEBRIYANTI SIMAMORA (Susulan 36/100)
  { studentId: 'usr-pd-3132556451', correctCount: 8, score: 20 }, // VIII-3 - CATERINA AGAVE SITUMORANG (Susulan 20/100)
  { studentId: 'usr-pd-3137050768', correctCount: 14, score: 35 }, // VIII-3 - KEZIA ZALUKHU (Susulan 35/100)
  { studentId: 'usr-pd-0137880904', correctCount: 22, score: 54 }, // VIII-4 - CLARISA BELFA HUTABARAT (Susulan 54/100)
  { studentId: 'usr-pd-0133860094', correctCount: 16, score: 39 }, // VIII-4 - TABITHA ELIZABETH M. OMPUSUNGGU (Susulan 39/100)
  { studentId: 'usr-pd-3136627818', correctCount: 17, score: 42 }, // VIII-4 - DIRMAN MENDROFA (Susulan 42/100)
  { studentId: 'usr-pd-3139475855', correctCount: 4, score: 10 }, // VIII-5 - TASYA TANJUNG (Susulan 10/100)
  { studentId: 'usr-pd-0137695194', correctCount: 9, score: 23 }, // VIII-5 - SEPTIAN SAMUEL HUTABARAT (Susulan 23/100)
  { studentId: 'usr-pd-3139665914', correctCount: 12, score: 29 }, // VIII-5 - GILBERT JANRIANO HUTABARAT (Susulan 29/100)
  { studentId: 'usr-pd-0126833147', correctCount: 16, score: 39 }, // VIII-5 - MULAK RAJA NAINGGOLAN (Susulan 39/100)
  { studentId: 'usr-pd-0137580888', correctCount: 11, score: 27 }, // VIII-5 - ROSWITA LASE (Susulan 27/100)
  { studentId: 'usr-pd-3139922093', correctCount: 12, score: 31 }, // VIII-5 - FIRDAUS WARUWU (Susulan 31/100)
  { studentId: 'usr-pd-0135256184', correctCount: 16, score: 41 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (Susulan 41/100)
  { studentId: 'usr-pd-0121568484', correctCount: 14, score: 36 }, // VIII-5 - CHRISTIAN SIHOMBING (Susulan 36/100)
  { studentId: 'usr-pd-0123259484', correctCount: 12, score: 31 }, // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (Susulan 31/100)
  { studentId: 'usr-pd-3117103315', correctCount: 17, score: 43 }, // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (Susulan 43/100)
  { studentId: 'usr-pd-3134404341', correctCount: 13, score: 32 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (Susulan 32/100)
  { studentId: 'usr-pd-0126917193', correctCount: 8, score: 20 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (Susulan 20/100)
  { studentId: 'usr-pd-0122870876', correctCount: 14, score: 36 }, // VIII-5 - ANGELLISA NAFKANIA (Susulan 36/100)
  { studentId: 'usr-pd-0132713402', correctCount: 17, score: 42 }, // VIII-5 - SEBASTIAN FRIZT MANALU (Susulan 42/100)
  { studentId: 'usr-pd-3124512409', correctCount: 9, score: 23 }, // VIII-6 - ADLYANSYAH (Susulan 23/100)
  { studentId: 'usr-pd-3133357920', correctCount: 11, score: 27 }, // VIII-6 - SALSA ALENSYAH (Susulan 27/100)
  { studentId: 'usr-pd-0137433555', correctCount: 11, score: 28 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (Susulan 28/100)
  { studentId: 'usr-pd-0139524906', correctCount: 11, score: 28 }, // VIII-6 - CANTIKA ZAHARA PUTRI (Susulan 28/100)
  { studentId: 'usr-pd-3131845839', correctCount: 16, score: 39 }, // VIII-6 - CELSYA FEBRIANTI LASE (Susulan 39/100)
  { studentId: 'usr-pd-3120556508', correctCount: 9, score: 22 }, // VIII-6 - ZASKIYANDY (Susulan 22/100)
  { studentId: 'usr-pd-3121180912', correctCount: 17, score: 43 }, // VIII-6 - AYU NATZARI SIRINGORINGO (Susulan 43/100)
  { studentId: 'usr-pd-3128410978', correctCount: 13, score: 33 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (Susulan 33/100)
  { studentId: 'usr-pd-3134165041', correctCount: 11, score: 27 }, // VIII-6 - ASRAF ALWI SIMBOLON (Susulan 27/100)
  { studentId: 'usr-pd-3122877105', correctCount: 10, score: 24 }, // VIII-6 - RAFNA SRI RAHAYU (Susulan 24/100)
  { studentId: 'usr-pd-3132028199', correctCount: 17, score: 42.5 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (Susulan 42.5/100)
  { studentId: 'usr-pd-3139335071', correctCount: 15, score: 37.5 }, // VIII-7 - NAFISATUL ILMI (Susulan 37.5/100)
  { studentId: 'usr-pd-0131405752', correctCount: 15, score: 37.5 }, // VIII-7 - ABDUL QHALIQ PASARIBU (Susulan 37.5/100)
  { studentId: 'usr-pd-3132152888', correctCount: 15, score: 37.5 }, // VIII-7 - NASRAN PARGAULAN (Susulan 37.5/100)
  { studentId: 'usr-pd-3135779583', correctCount: 17, score: 42.5 }, // VIII-8 - DAMAR ULANSAH TANJUNG (Susulan 42.5/100)
  { studentId: 'usr-pd-3127027676', correctCount: 17, score: 42.5 }, // VIII-8 - RENDI ADAMSYAH BUGIS (Susulan 42.5/100)
  { studentId: 'usr-pd-3132821635', correctCount: 17, score: 42.5 }, // VIII-8 - DIKA NATHAYU BATE'E (Susulan 42.5/100)
  { studentId: 'usr-pd-3124869998', correctCount: 17, score: 42.5 }, // VIII-8 - RAGIL TRI AFFANDI HULU (Susulan 42.5/100)
  { studentId: 'usr-pd-3138200923', correctCount: 15, score: 37.5 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (Susulan 37.5/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_ING_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const ING_VIII_IMPORTED_SCORES: IngViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const ING_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  ING_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedIngViiiSessions(examDateFallback = '2026-12-10'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of ING_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${ING_VIII_EXAM_ID}`,
      examId: ING_VIII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi Bahasa Inggris Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Bahasa Inggris VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedIngViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Bahasa Inggris',
    code: ING_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Bahasa Inggris (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '10 Des 2026',
    violationsCount: 0,
  };
}
