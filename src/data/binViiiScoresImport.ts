// Imported official Bahasa Indonesia Kelas VIII scores from Ujian_Semester_Ganjil___Bahasa_Indonesia_Kelas_VIII__Responses__-_Form_Responses_1 PDF (VIII-1 through VIII-8)
// Converted raw correct counts (X / 40) to 0-100 scale: Number(((correct / 40) * 100).toFixed(1)) (2.5 pts/soal).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface BinViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const BIN_VIII_EXAM_ID = 'pas-draft-h3-bin-viii';

const RAW_BIN_VIII_IMPORTED_SCORES: BinViiiScoreEntry[] = [
  { studentId: 'usr-pd-3122962585', correctCount: 31, score: 77.5 }, // VIII-1 - ADANTA SHINE HUTAPEA (31/40 => 77.5)
  { studentId: 'usr-pd-3133459805', correctCount: 32, score: 80 }, // VIII-1 - ALVIN RAMON HUTAURUK (32/40 => 80)
  { studentId: 'usr-pd-0133220691', correctCount: 38, score: 95 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (38/40 => 95)
  { studentId: 'usr-pd-3139627670', correctCount: 27, score: 67.5 }, // VIII-1 - ANGGA PUTRA JAYA HULU (27/40 => 67.5)
  { studentId: 'usr-pd-0137226051', correctCount: 34, score: 85 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (34/40 => 85)
  { studentId: 'usr-pd-0136160121', correctCount: 32, score: 80 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (32/40 => 80)
  { studentId: 'usr-pd-0126009222', correctCount: 34, score: 85 }, // VIII-1 - DEA ANGGREINI HAREFA (34/40 => 85)
  { studentId: 'usr-pd-0128148482', correctCount: 31, score: 77.5 }, // VIII-1 - DESTINAWATI SITOHANG (31/40 => 77.5)
  { studentId: 'usr-pd-0139799975', correctCount: 33, score: 82.5 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (33/40 => 82.5)
  { studentId: 'usr-pd-0135078220', correctCount: 36, score: 90 }, // VIII-1 - FELIX NATHAN SITORUS (36/40 => 90)
  { studentId: 'usr-pd-0132908208', correctCount: 36, score: 90 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (36/40 => 90)
  { studentId: 'usr-pd-0135191924', correctCount: 32, score: 80 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (32/40 => 80)
  { studentId: 'usr-pd-0132071110', correctCount: 28, score: 70 }, // VIII-1 - FRITZ EVER H. SITANGGANG (28/40 => 70)
  { studentId: 'usr-pd-0138576875', correctCount: 34, score: 85 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (34/40 => 85)
  { studentId: 'usr-pd-3136069481', correctCount: 21, score: 52.5 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (21/40 => 52.5)
  { studentId: 'usr-pd-3131058275', correctCount: 31, score: 77.5 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (31/40 => 77.5)
  { studentId: 'usr-pd-0137975833', correctCount: 34, score: 85 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (34/40 => 85)
  { studentId: 'usr-pd-3135205391', correctCount: 33, score: 82.5 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (33/40 => 82.5)
  { studentId: 'usr-pd-0137557379', correctCount: 37, score: 92.5 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (37/40 => 92.5)
  { studentId: 'usr-pd-0125090167', correctCount: 36, score: 90 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (36/40 => 90)
  { studentId: 'usr-pd-3136040236', correctCount: 34, score: 85 }, // VIII-1 - MATTHEW FAZIO TARIGAN (34/40 => 85)
  { studentId: 'usr-pd-260801024', correctCount: 36, score: 90 }, // VIII-1 - NAFISHA EWIFA DAMANIK (36/40 => 90)
  { studentId: 'usr-pd-0136554538', correctCount: 30, score: 75 }, // VIII-1 - NICHOLAS HOT ARO HAREFA (30/40 => 75)
  { studentId: 'usr-pd-0132607330', correctCount: 37, score: 92.5 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (37/40 => 92.5)
  { studentId: 'usr-pd-0135742504', correctCount: 33, score: 82.5 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (33/40 => 82.5)
  { studentId: 'usr-pd-3137078860', correctCount: 38, score: 95 }, // VIII-1 - STEVANI SARAGI (38/40 => 95)
  { studentId: 'usr-pd-0136535723', correctCount: 27, score: 67.5 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (27/40 => 67.5)
  { studentId: 'usr-pd-3131654946', correctCount: 28, score: 70 }, // VIII-1 - WELLDO SMART D. TAMBUNAN (28/40 => 70)
  { studentId: 'usr-pd-3136134319', correctCount: 32, score: 80 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (32/40 => 80)
  { studentId: 'usr-pd-0138399363', correctCount: 36, score: 90 }, // VIII-2 - ADITIA PANDIANGAN (36/40 => 90)
  { studentId: 'usr-pd-3135171525', correctCount: 28, score: 70 }, // VIII-2 - CAHAYA PERTIWI SITORUS (28/40 => 70)
  { studentId: 'usr-pd-0134058164', correctCount: 25, score: 62.5 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (25/40 => 62.5)
  { studentId: 'usr-pd-3132874842', correctCount: 32, score: 80 }, // VIII-2 - ERSYA FITRI (32/40 => 80)
  { studentId: 'usr-pd-0139803944', correctCount: 33, score: 82.5 }, // VIII-2 - KEANO ALVARDOTA MANALU (33/40 => 82.5)
  { studentId: 'usr-pd-3135934731', correctCount: 35, score: 87.5 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (35/40 => 87.5)
  { studentId: 'usr-pd-3131190652', correctCount: 27, score: 67.5 }, // VIII-2 - MEILISA ZAHRA SIREGAR (27/40 => 67.5)
  { studentId: 'usr-pd-3134444290', correctCount: 36, score: 90 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (36/40 => 90)
  { studentId: 'usr-pd-0137101564', correctCount: 38, score: 95 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (38/40 => 95)
  { studentId: 'usr-pd-0134722870', correctCount: 30, score: 75 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (30/40 => 75)
  { studentId: 'usr-pd-3137626562', correctCount: 33, score: 82.5 }, // VIII-2 - RINA KRISTINA PASARIBU (33/40 => 82.5)
  { studentId: 'usr-pd-0131328156', correctCount: 36, score: 90 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (36/40 => 90)
  { studentId: 'usr-pd-0132103413', correctCount: 35, score: 87.5 }, // VIII-2 - SYAHRIANI NAIBAHO (35/40 => 87.5)
  { studentId: 'usr-pd-3135138813', correctCount: 34, score: 85 }, // VIII-2 - WINNER SUSENO PASARIBU (34/40 => 85)
  { studentId: 'usr-pd-0137047144', correctCount: 38, score: 95 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (38/40 => 95)
  { studentId: 'usr-pd-0135402280', correctCount: 20, score: 50 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (20/40 => 50)
  { studentId: 'usr-pd-0136925579', correctCount: 35, score: 87.5 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (35/40 => 87.5)
  { studentId: 'usr-pd-0122951747', correctCount: 35, score: 87.5 }, // VIII-3 - AURELITA PANGGABEAN (35/40 => 87.5)
  { studentId: 'usr-pd-0132763195', correctCount: 33, score: 82.5 }, // VIII-3 - DEANDRA JESICA PURBA (33/40 => 82.5)
  { studentId: 'usr-pd-3137247070', correctCount: 30, score: 75 }, // VIII-3 - DIAN KURNIAWAN LASE (30/40 => 75)
  { studentId: 'usr-pd-0136737684', correctCount: 25, score: 62.5 }, // VIII-3 - GRACE AMELIA HUTASOIT (25/40 => 62.5)
  { studentId: 'usr-pd-0138705360', correctCount: 29, score: 72.5 }, // VIII-3 - HANNA MUTIARA CINTA (29/40 => 72.5)
  { studentId: 'usr-pd-0138392608', correctCount: 30, score: 75 }, // VIII-3 - HELEN JOVITA HALOHO (30/40 => 75)
  { studentId: 'usr-pd-3137792872', correctCount: 26, score: 65 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (26/40 => 65)
  { studentId: 'usr-pd-0138772575', correctCount: 33, score: 82.5 }, // VIII-3 - ISWARA BAZATOGU NDAHA (33/40 => 82.5)
  { studentId: 'usr-pd-3134668791', correctCount: 30, score: 75 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (30/40 => 75)
  { studentId: 'usr-pd-3136695513', correctCount: 22, score: 55 }, // VIII-3 - NADIRA RAMADHANI (22/40 => 55)
  { studentId: 'usr-pd-3139242306', correctCount: 24, score: 60 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (24/40 => 60)
  { studentId: 'usr-pd-0138152017', correctCount: 39, score: 97.5 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (39/40 => 97.5)
  { studentId: 'usr-pd-0123516470', correctCount: 30, score: 75 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (30/40 => 75)
  { studentId: 'usr-pd-0128891536', correctCount: 30, score: 75 }, // VIII-3 - VANESSA PUTRI SITINJAK (30/40 => 75)
  { studentId: 'usr-pd-3133902934', correctCount: 31, score: 77.5 }, // VIII-3 - VIRA ANANDA MULIA (31/40 => 77.5)
  { studentId: 'usr-pd-0137552309', correctCount: 23, score: 57.5 }, // VIII-4 - ABISYAH RAMADHAN (23/40 => 57.5)
  { studentId: 'usr-pd-3137618845', correctCount: 37, score: 92.5 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (37/40 => 92.5)
  { studentId: 'usr-pd-0133551168', correctCount: 29, score: 72.5 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (29/40 => 72.5)
  { studentId: 'usr-pd-3139091379', correctCount: 33, score: 82.5 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (33/40 => 82.5)
  { studentId: 'usr-pd-0123492902', correctCount: 29, score: 72.5 }, // VIII-4 - BELLA SAHARA (29/40 => 72.5)
  { studentId: 'usr-pd-0139619479', correctCount: 25, score: 62.5 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (25/40 => 62.5)
  { studentId: 'usr-pd-0136621184', correctCount: 25, score: 62.5 }, // VIII-4 - CLARA CRISTINE SIRAGAR (25/40 => 62.5)
  { studentId: 'usr-pd-0137880904', correctCount: 35, score: 87.5 }, // VIII-4 - CLARISA BELFA HUTABARAT (35/40 => 87.5)
  { studentId: 'usr-pd-0123675633', correctCount: 32, score: 80 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (32/40 => 80)
  { studentId: 'usr-pd-3138196882', correctCount: 25, score: 62.5 }, // VIII-4 - DIPTA PRANAJA (25/40 => 62.5)
  { studentId: 'usr-pd-3125655237', correctCount: 25, score: 62.5 }, // VIII-4 - FANLUSI ZEBUA (25/40 => 62.5)
  { studentId: 'usr-pd-0137603538', correctCount: 17, score: 42.5 }, // VIII-4 - FELIX BENEDICT HUTABARAT (17/40 => 42.5)
  { studentId: 'usr-pd-3136487170', correctCount: 29, score: 72.5 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (29/40 => 72.5)
  { studentId: 'usr-pd-3137761177', correctCount: 30, score: 75 }, // VIII-4 - IMANUEL SIHALOHO (30/40 => 75)
  { studentId: 'usr-pd-3139344031', correctCount: 31, score: 77.5 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (31/40 => 77.5)
  { studentId: 'usr-pd-3126693510', correctCount: 32, score: 80 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (32/40 => 80)
  { studentId: 'usr-pd-3131829709', correctCount: 32, score: 80 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (32/40 => 80)
  { studentId: 'usr-pd-3138177529', correctCount: 38, score: 95 }, // VIII-4 - LYONA ELSINTA SIMAMORA (38/40 => 95)
  { studentId: 'usr-pd-0131749352', correctCount: 20, score: 50 }, // VIII-4 - MOSES KARIAMA GEA (20/40 => 50)
  { studentId: 'usr-pd-3139516222', correctCount: 33, score: 82.5 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (33/40 => 82.5)
  { studentId: 'usr-pd-0122890460', correctCount: 32, score: 80 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (32/40 => 80)
  { studentId: 'usr-pd-3131182571', correctCount: 31, score: 77.5 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (31/40 => 77.5)
  { studentId: 'usr-pd-3127133292', correctCount: 28, score: 70 }, // VIII-4 - SHIRREN LOYALTI HAREFA (28/40 => 70)
  { studentId: 'usr-pd-3132874985', correctCount: 16, score: 40 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (16/40 => 40)
  { studentId: 'usr-pd-0137666361', correctCount: 31, score: 77.5 }, // VIII-4 - TRISTAN ADAM TARIHORAN (31/40 => 77.5)
  { studentId: 'usr-pd-3136670574', correctCount: 30, score: 75 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (30/40 => 75)
  { studentId: 'usr-pd-0132707926', correctCount: 21, score: 52.5 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (21/40 => 52.5)
  { studentId: 'usr-pd-0131712022', correctCount: 17, score: 42.5 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (17/40 => 42.5)
  { studentId: 'usr-pd-3137292570', correctCount: 31, score: 77.5 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (31/40 => 77.5)
  { studentId: 'usr-pd-0131082388', correctCount: 31, score: 77.5 }, // VIII-5 - ALLVIENY HIZKIA SINAGA (31/40 => 77.5)
  { studentId: 'usr-pd-3134298463', correctCount: 18, score: 45 }, // VIII-5 - AUWIRA SASKYA LASE (18/40 => 45)
  { studentId: 'usr-pd-3131252306', correctCount: 29, score: 72.5 }, // VIII-5 - BENING ADIFA ZAHRA (29/40 => 72.5)
  { studentId: 'usr-pd-3117103315', correctCount: 20, score: 50 }, // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (20/40 => 50)
  { studentId: 'usr-pd-3133367063', correctCount: 32, score: 80 }, // VIII-5 - GRETHA MEILANI LIMBONG (32/40 => 80)
  { studentId: 'usr-pd-0139649678', correctCount: 28, score: 70 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (28/40 => 70)
  { studentId: 'usr-pd-3139474155', correctCount: 24, score: 60 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (24/40 => 60)
  { studentId: 'usr-pd-3130162452', correctCount: 20, score: 50 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (20/40 => 50)
  { studentId: 'usr-pd-3131848362', correctCount: 32, score: 80 }, // VIII-5 - NURIN AZRIYAH TANJUNG (32/40 => 80)
  { studentId: 'usr-pd-0136555370', correctCount: 25, score: 62.5 }, // VIII-5 - NURUL FATIMAH AZZAHRA (25/40 => 62.5)
  { studentId: 'usr-pd-0129315233', correctCount: 17, score: 42.5 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (17/40 => 42.5)
  { studentId: 'usr-pd-3136135858', correctCount: 15, score: 37.5 }, // VIII-5 - PUTRI SYAKHILA (15/40 => 37.5)
  { studentId: 'usr-pd-0131363723', correctCount: 24, score: 60 }, // VIII-5 - RANDY NATANAEL HUTAURUK (24/40 => 60)
  { studentId: 'usr-pd-3131377186', correctCount: 29, score: 72.5 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (29/40 => 72.5)
  { studentId: 'usr-pd-3135473780', correctCount: 30, score: 75 }, // VIII-5 - SRI RAISA PUTRI (30/40 => 75)
  { studentId: 'usr-pd-3126547807', correctCount: 24, score: 60 }, // VIII-5 - SUCI ANUGRAH LASE (24/40 => 60)
  { studentId: 'usr-pd-3139669013', correctCount: 36, score: 90 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (36/40 => 90)
  { studentId: 'usr-pd-0134421359', correctCount: 26, score: 65 }, // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (26/40 => 65)
  { studentId: 'usr-pd-3131666133', correctCount: 20, score: 50 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (20/40 => 50)
  { studentId: 'usr-pd-3103160737', correctCount: 34, score: 85 }, // VIII-5 - YUSMAN WARUHU (34/40 => 85)
  { studentId: 'usr-pd-3139986865', correctCount: 16, score: 40 }, // VIII-6 - ANNISA PUTRI GEA (16/40 => 40)
  { studentId: 'usr-pd-3139585817', correctCount: 18, score: 45 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (18/40 => 45)
  { studentId: 'usr-pd-0112206502', correctCount: 12, score: 30 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (12/40 => 30)
  { studentId: 'usr-pd-0139968441', correctCount: 13, score: 32.5 }, // VIII-6 - DENNIS ALVARO SINAMBELA (13/40 => 32.5)
  { studentId: 'usr-pd-3131392999', correctCount: 13, score: 32.5 }, // VIII-6 - FAHJRI SAPUTRA KOTO (13/40 => 32.5)
  { studentId: 'usr-pd-0136158376', correctCount: 34, score: 85 }, // VIII-6 - FELECIA IVANA BANGUN (34/40 => 85)
  { studentId: 'usr-pd-3136715482', correctCount: 16, score: 40 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (16/40 => 40)
  { studentId: 'usr-pd-3133783333', correctCount: 29, score: 72.5 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (29/40 => 72.5)
  { studentId: 'usr-pd-0124290245', correctCount: 23, score: 57.5 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (23/40 => 57.5)
  { studentId: 'usr-pd-0137033243', correctCount: 27, score: 67.5 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (27/40 => 67.5)
  { studentId: 'usr-pd-0136268093', correctCount: 13, score: 32.5 }, // VIII-6 - MIKAEL SIHOTANG (13/40 => 32.5)
  { studentId: 'usr-pd-3137912504', correctCount: 32, score: 80 }, // VIII-6 - NATHAN HUTAGALUNG (32/40 => 80)
  { studentId: 'usr-pd-3138866485', correctCount: 28, score: 70 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (28/40 => 70)
  { studentId: 'usr-pd-3139729953', correctCount: 27, score: 67.5 }, // VIII-6 - RAIHAN THEO PRATAMA (27/40 => 67.5)
  { studentId: 'usr-pd-3128037304', correctCount: 27, score: 67.5 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (27/40 => 67.5)
  { studentId: 'usr-pd-3131945395', correctCount: 16, score: 40 }, // VIII-6 - REYHAN EFENDI (16/40 => 40)
  { studentId: 'usr-pd-3139728818', correctCount: 19, score: 47.5 }, // VIII-6 - SUCI MARITO LASE (19/40 => 47.5)
  { studentId: 'usr-pd-3130232296', correctCount: 21, score: 52.5 }, // VIII-6 - VIKI ARYA PANJAITAN (21/40 => 52.5)
  { studentId: 'usr-pd-3132561359', correctCount: 33, score: 82.5 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (33/40 => 82.5)
  { studentId: 'usr-pd-0139524906', correctCount: 17, score: 42.5 }, // VIII-6 - CANTIKA ZAHARA PUTRI (susulan => 42.5)
  { studentId: 'usr-pd-3121180912', correctCount: 30, score: 75 }, // VIII-6 - AYU NATZARI SIRINGORINGO (susulan => 75)
  { studentId: 'usr-pd-3120556508', correctCount: 24, score: 60 }, // VIII-6 - ZASKIYANDY (susulan => 60)
  { studentId: 'usr-pd-3133357920', correctCount: 12, score: 30 }, // VIII-6 - SALSA ALENSYAH (susulan => 30)
  { studentId: 'usr-pd-3131845839', correctCount: 34, score: 85 }, // VIII-6 - CELSYA FEBRIANTI LASE (susulan => 85)
  { studentId: 'usr-pd-3124512409', correctCount: 9, score: 22.5 }, // VIII-6 - ADLYANSYAH (susulan => 22.5)
  { studentId: 'usr-pd-0137433555', correctCount: 30, score: 75 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (susulan => 75)
  { studentId: 'usr-pd-3134165041', correctCount: 11, score: 27.5 }, // VIII-6 - ASRAF ALWI SIMBOLON (susulan => 27.5)
  { studentId: 'usr-pd-3122877105', correctCount: 17, score: 42.5 }, // VIII-6 - RAFNA SRI RAHAYU (susulan => 42.5)
  { studentId: 'usr-pd-3135970257', correctCount: 25, score: 62.5 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (susulan => 62.5)
  { studentId: 'usr-pd-3128410978', correctCount: 30, score: 75 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (susulan => 75)
  { studentId: 'usr-pd-3132408730', correctCount: 37, score: 92.5 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (37/40 => 92.5)
  { studentId: 'usr-pd-0137676544', correctCount: 7, score: 17.5 }, // VIII-7 - APRIANI RONIKA NABABAN (7/40 => 17.5)
  { studentId: 'usr-pd-0122759142', correctCount: 15, score: 37.5 }, // VIII-7 - ARINI FITRI SIREGAR (15/40 => 37.5)
  { studentId: 'usr-pd-3132782111', correctCount: 27, score: 67.5 }, // VIII-7 - ASTARI HUTAURUK (27/40 => 67.5)
  { studentId: 'usr-pd-0138234653', correctCount: 32, score: 80 }, // VIII-7 - DIMASYA BERKAT NAZARA (32/40 => 80)
  { studentId: 'usr-pd-3138654054', correctCount: 22, score: 55 }, // VIII-7 - DITO ELI ZAMILI (22/40 => 55)
  { studentId: 'usr-pd-0137383230', correctCount: 33, score: 82.5 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (33/40 => 82.5)
  { studentId: 'usr-pd-3133861264', correctCount: 35, score: 87.5 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (35/40 => 87.5)
  { studentId: 'usr-pd-3135585153', correctCount: 28, score: 70 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (28/40 => 70)
  { studentId: 'usr-pd-3136497510', correctCount: 25, score: 62.5 }, // VIII-7 - KIARA AURELIA ZAHRA (25/40 => 62.5)
  { studentId: 'usr-pd-0131640114', correctCount: 13, score: 32.5 }, // VIII-7 - LUKAS F.A.N HUTAURUK (13/40 => 32.5)
  { studentId: 'usr-pd-0134466977', correctCount: 31, score: 77.5 }, // VIII-7 - MARIA BRIGITA HARAHAP (31/40 => 77.5)
  { studentId: 'usr-pd-0132123286', correctCount: 26, score: 65 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (26/40 => 65)
  { studentId: 'usr-pd-3135084790', correctCount: 15, score: 37.5 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (15/40 => 37.5)
  { studentId: 'usr-pd-3139335071', correctCount: 33, score: 82.5 }, // VIII-7 - NAFISATUL ILMI (33/40 => 82.5)
  { studentId: 'usr-pd-0115342887', correctCount: 24, score: 60 }, // VIII-7 - NOVI ANGGRAINI (24/40 => 60)
  { studentId: 'usr-pd-3138225488', correctCount: 36, score: 90 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (36/40 => 90)
  { studentId: 'usr-pd-3131916731', correctCount: 29, score: 72.5 }, // VIII-7 - RAFLI JENIUS GEA (29/40 => 72.5)
  { studentId: 'usr-pd-3131976767', correctCount: 17, score: 42.5 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (17/40 => 42.5)
  { studentId: 'usr-pd-3139932283', correctCount: 19, score: 47.5 }, // VIII-7 - SELVIA WAHYUNI WARUWU (19/40 => 47.5)
  { studentId: 'usr-pd-3114661585', correctCount: 36, score: 90 }, // VIII-7 - SETIA MURNI GEA (36/40 => 90)
  { studentId: 'usr-pd-3139788703', correctCount: 30, score: 75 }, // VIII-7 - SONYA CRISTINA (30/40 => 75)
  { studentId: 'usr-pd-0134391687', correctCount: 25, score: 62.5 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (25/40 => 62.5)
  { studentId: 'usr-pd-3134436621', correctCount: 14, score: 35 }, // VIII-7 - WAHYUDHI MANIK (14/40 => 35)
  { studentId: 'usr-pd-3136188512', correctCount: 28, score: 70 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (28/40 => 70)
  { studentId: 'usr-pd-0139217833', correctCount: 26, score: 65 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (26/40 => 65)
  { studentId: 'usr-pd-3132028199', correctCount: 21, score: 52.5 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (susulan => 52.5)
  { studentId: 'usr-pd-3135026368', correctCount: 13, score: 32.5 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (susulan => 32.5)
  { studentId: 'usr-pd-3139098728', correctCount: 12, score: 30 }, // VIII-7 - RAHMANSYAH LAOLI (susulan => 30)
  { studentId: 'usr-pd-3132152888', correctCount: 11, score: 27.5 }, // VIII-7 - NASRAN PARGAULAN (susulan => 27.5)
  { studentId: 'usr-pd-0131405752', correctCount: 11, score: 27.5 }, // VIII-7 - ABDUL QHALIQ PASARIBU (susulan => 27.5)
  { studentId: 'usr-pd-0139434645', correctCount: 23, score: 57.5 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (23/40 => 57.5)
  { studentId: 'usr-pd-3133723630', correctCount: 28, score: 70 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (28/40 => 70)
  { studentId: 'usr-pd-0129052666', correctCount: 31, score: 77.5 }, // VIII-8 - ASRIDO PANGGABEAN (31/40 => 77.5)
  { studentId: 'usr-pd-3137605431', correctCount: 34, score: 85 }, // VIII-8 - AURELIA HASNA (34/40 => 85)
  { studentId: 'usr-pd-3133647714', correctCount: 36, score: 90 }, // VIII-8 - DISYA RAHMADANI POHAN (36/40 => 90)
  { studentId: 'usr-pd-3139383642', correctCount: 28, score: 70 }, // VIII-8 - DIVA ZASKIA SIREGAR (28/40 => 70)
  { studentId: 'usr-pd-3133923609', correctCount: 34, score: 85 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (34/40 => 85)
  { studentId: 'usr-pd-3131102687', correctCount: 29, score: 72.5 }, // VIII-8 - FAZRI REZKY ZEBUA (29/40 => 72.5)
  { studentId: 'usr-pd-3134029952', correctCount: 31, score: 77.5 }, // VIII-8 - FIRMAN RONANDES LAHAGU (31/40 => 77.5)
  { studentId: 'usr-pd-3135624739', correctCount: 32, score: 80 }, // VIII-8 - GITA MELATI SIBAGARIANG (32/40 => 80)
  { studentId: 'usr-pd-3127988890', correctCount: 30, score: 75 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (30/40 => 75)
  { studentId: 'usr-pd-3134663084', correctCount: 36, score: 90 }, // VIII-8 - KAISYAH HAPIKA IMANI (36/40 => 90)
  { studentId: 'usr-pd-0125051736', correctCount: 22, score: 55 }, // VIII-8 - NATALIA CRISTINE GULTOM (22/40 => 55)
  { studentId: 'usr-pd-3129389981', correctCount: 13, score: 32.5 }, // VIII-8 - NUR AINI PANDIANGAN (13/40 => 32.5)
  { studentId: 'usr-pd-3139715043', correctCount: 35, score: 87.5 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (35/40 => 87.5)
  { studentId: 'usr-pd-0133510060', correctCount: 36, score: 90 }, // VIII-8 - QORIATUN NISA HASIBUAN (36/40 => 90)
  { studentId: 'usr-pd-0133752360', correctCount: 35, score: 87.5 }, // VIII-8 - SAHWA NINDIA LUCIA (35/40 => 87.5)
  { studentId: 'usr-pd-0136594549', correctCount: 37, score: 92.5 }, // VIII-8 - SATRIA ERLANGGA SINAGA (37/40 => 92.5)
  { studentId: 'usr-pd-3134517215', correctCount: 12, score: 30 }, // VIII-8 - SAYDINA UMAR LUBIS (12/40 => 30)
  { studentId: 'usr-pd-3138200923', correctCount: 22, score: 55 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (susulan => 55)
  { studentId: 'usr-pd-3127027676', correctCount: 34, score: 85 }, // VIII-8 - RENDI ADAMSYAH BUGIS (susulan => 85)
  { studentId: 'usr-pd-0126750766', correctCount: 32, score: 80 }, // VIII-8 - ADE SATRIA TEGUH ZAI (susulan => 80)
  { studentId: 'usr-pd-3124869998', correctCount: 32, score: 80 }, // VIII-8 - RAGIL TRI AFFANDI HULU (susulan => 80)
  { studentId: 'usr-pd-0133817722', correctCount: 31, score: 77.5 }, // VIII-8 - BAYU ADITIA (susulan => 77.5)
  { studentId: 'usr-pd-0136831651', correctCount: 33, score: 82.5 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (susulan => 82.5)
  { studentId: 'usr-pd-3123741708', correctCount: 32, score: 80 }, // VIII-8 - ALDY ARDIANSYAH (susulan => 80)
  { studentId: 'usr-pd-3135779583', correctCount: 24, score: 60 }, // VIII-8 - DAMAR ULANSAH TANJUNG (susulan => 60)
  { studentId: 'usr-pd-3136817558', correctCount: 32, score: 80 }, // VIII-8 - FAUZAN AMRI (susulan => 80)
  { studentId: 'usr-pd-0131195483', correctCount: 34, score: 85 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (susulan => 85)
  { studentId: 'usr-pd-3132821635', correctCount: 12, score: 30 }, // VIII-8 - DIKA NATHAYU BATE'E (susulan => 30)
  { studentId: 'usr-pd-3139183864', correctCount: 24, score: 60 }, // VIII-2 - WILLIAM EFENDY HUTAJULU (susulan => 60)
  { studentId: 'usr-pd-0125043595', correctCount: 28, score: 70 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (susulan => 70)
  { studentId: 'usr-pd-3124072199', correctCount: 30, score: 75 }, // VIII-2 - YUSUF ANUGRAH PRATAMA (susulan => 75)
  { studentId: 'usr-pd-0135064123', correctCount: 31, score: 77.5 }, // VIII-2 - JE FRIMAN ZALUKHU (susulan => 77.5)
  { studentId: 'usr-pd-0138487845', correctCount: 26, score: 65 }, // VIII-2 - ADELLA FELISHA TARIGAN (susulan => 65)
  { studentId: 'usr-pd-3138853305', correctCount: 36, score: 90 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (susulan => 90)
  { studentId: 'usr-pd-0111235049', correctCount: 30, score: 75 }, // VIII-2 - OKTANIA PUTRI FELIA (susulan => 75)
  { studentId: 'usr-pd-3131394225', correctCount: 29, score: 72.5 }, // VIII-2 - MEI KEZIA ZAI (susulan => 72.5)
  { studentId: 'usr-pd-3137973719', correctCount: 28, score: 70 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (susulan => 70)
  { studentId: 'usr-pd-3132013283', correctCount: 29, score: 72.5 }, // VIII-2 - THEOPILUS NATHANAEL L. TOBING (susulan => 72.5)
  { studentId: 'usr-pd-3139630415', correctCount: 31, score: 77.5 }, // VIII-2 - SALSABILA JAI (susulan => 77.5)
  { studentId: 'usr-pd-0137642305', correctCount: 36, score: 90 }, // VIII-2 - FELICIA YOTHA A. SIALLAGAN (susulan => 90)
  { studentId: 'usr-pd-0132893288', correctCount: 34, score: 85 }, // VIII-2 - NADIN ANGGINA LEILANI (susulan => 85)
  { studentId: 'usr-pd-3138838933', correctCount: 31, score: 77.5 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (susulan => 77.5)
  { studentId: 'usr-pd-3136876992', correctCount: 33, score: 82.5 }, // VIII-2 - MARIA VALENTICIA M. SIPAHUTAR (susulan => 82.5)
  { studentId: 'usr-pd-regina-viii2-034', correctCount: 30, score: 75 }, // VIII-2 - REGINA ELISABETH SITORUS (susulan => 75)
  { studentId: 'usr-pd-3132556451', correctCount: 32, score: 80 }, // VIII-3 - CATERINA AGAVE SITUMORANG (susulan => 80)
  { studentId: 'usr-pd-0133424803', correctCount: 31, score: 77.5 }, // VIII-3 - FRIKY SAMUEL SILABAN (susulan => 77.5)
  { studentId: 'usr-pd-0135413170', correctCount: 38, score: 95 }, // VIII-3 - MIKAEL TARIHORAN (susulan => 95)
  { studentId: 'usr-pd-0142165191', correctCount: 37, score: 92.5 }, // VIII-3 - FAISAL PANGGABEAN (susulan => 92.5)
  { studentId: 'usr-pd-0137517376', correctCount: 38, score: 95 }, // VIII-3 - TIOMIRNA PASARIBU (susulan => 95)
  { studentId: 'usr-pd-0132600862', correctCount: 29, score: 72.5 }, // VIII-3 - BRYAN SEBASTIANO SIMANUNGKALIT (susulan => 72.5)
  { studentId: 'usr-pd-3132061708', correctCount: 39, score: 97.5 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (susulan => 97.5)
  { studentId: 'usr-pd-3124765245', correctCount: 33, score: 82.5 }, // VIII-3 - SATI WARUHU (susulan => 82.5)
  { studentId: 'usr-pd-3134073514', correctCount: 27, score: 67.5 }, // VIII-3 - YOSEFINA FEBRIYANTI SIMAMORA (susulan => 67.5)
  { studentId: 'usr-pd-3134550239', correctCount: 39, score: 97.5 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (susulan => 97.5)
  { studentId: 'usr-pd-3123718776', correctCount: 20, score: 50 }, // VIII-3 - IREN ASSAFIYAH KOTO (susulan => 50)
  { studentId: 'usr-pd-3132469001', correctCount: 25, score: 62.5 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (susulan => 62.5)
  { studentId: 'usr-pd-3139808887', correctCount: 23, score: 57.5 }, // VIII-3 - THEO JANIZIO HUTABARAT (susulan => 57.5)
  { studentId: 'usr-pd-3134899091', correctCount: 25, score: 62.5 }, // VIII-3 - JUITA SITOMPUL (susulan => 62.5)
  { studentId: 'usr-pd-3137050768', correctCount: 32, score: 80 }, // VIII-3 - KEZIA ZALUKHU (susulan => 80)
  { studentId: 'usr-pd-0133860094', correctCount: 33, score: 82.5 }, // VIII-4 - TABITHA ELIZABETH M. OMPUSUNGGU (susulan => 82.5)
  { studentId: 'usr-pd-3136627818', correctCount: 34, score: 85 }, // VIII-4 - DIRMAN MENDROFA (susulan => 85)
  { studentId: 'usr-pd-3134404341', correctCount: 12, score: 30 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (susulan => 30)
  { studentId: 'usr-pd-0137580888', correctCount: 24, score: 60 }, // VIII-5 - ROSWITA LASE (susulan => 60)
  { studentId: 'usr-pd-0122870876', correctCount: 16, score: 40 }, // VIII-5 - ANGELLISA NAFKANIA (susulan => 40)
  { studentId: 'usr-pd-0123259484', correctCount: 16, score: 40 }, // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (susulan => 40)
  { studentId: 'usr-pd-0135256184', correctCount: 25, score: 62.5 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (susulan => 62.5)
  { studentId: 'usr-pd-0126917193', correctCount: 13, score: 32.5 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (susulan => 32.5)
  { studentId: 'usr-pd-3139475855', correctCount: 16, score: 40 }, // VIII-5 - TASYA TANJUNG (susulan => 40)
  { studentId: 'usr-pd-0132713402', correctCount: 22, score: 55 }, // VIII-5 - SEBASTIAN FRIZT MANALU (susulan => 55)
  { studentId: 'usr-pd-3139665914', correctCount: 21, score: 52.5 }, // VIII-5 - GILBERT JANRIANO HUTABARAT (susulan => 52.5)
  { studentId: 'usr-pd-0121568484', correctCount: 17, score: 42.5 }, // VIII-5 - CHRISTIAN SIHOMBING (susulan => 42.5)
  { studentId: 'usr-pd-0126833147', correctCount: 25, score: 62.5 }, // VIII-5 - MULAK RAJA NAINGGOLAN (susulan => 62.5)
  { studentId: 'usr-pd-3139922093', correctCount: 17, score: 42.5 }, // VIII-5 - FIRDAUS WARUWU (susulan => 42.5)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_BIN_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const BIN_VIII_IMPORTED_SCORES: BinViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const BIN_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  BIN_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedBinViiiSessions(examDateFallback = '2026-12-09'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of BIN_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${BIN_VIII_EXAM_ID}`,
      examId: BIN_VIII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi Bahasa Indonesia Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Bahasa Indonesia VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedBinViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Bahasa Indonesia',
    code: BIN_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Bahasa Indonesia (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '09 Des 2026',
    violationsCount: 0,
  };
}
