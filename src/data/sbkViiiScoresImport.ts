// Imported official Seni Budaya Kelas VIII scores from Ujian_Akhir_Semester_I___Seni_Budaya_Kelas_VIII__Responses__-_Form_Responses_1 PDF (VIII-1 through VIII-8)
// Converted raw correct counts (X / 40) to 0-100 scale: Number(((correct / 40) * 100).toFixed(1)) (2.5 pts/soal).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface SbkViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const SBK_VIII_EXAM_ID = 'pas-draft-h3-sbk-viii';

const RAW_SBK_VIII_IMPORTED_SCORES: SbkViiiScoreEntry[] = [
  { studentId: 'usr-pd-3122962585', correctCount: 28, score: 70 }, // VIII-1 - ADANTA SHINE HUTAPEA (28/40 => 70)
  { studentId: 'usr-pd-0135886016', correctCount: 37, score: 92.5 }, // VIII-1 - ALVARO YOSEPH G. MARBUN (37/40 => 92.5)
  { studentId: 'usr-pd-3133459805', correctCount: 36, score: 90 }, // VIII-1 - ALVIN RAMON HUTAURUK (36/40 => 90)
  { studentId: 'usr-pd-0133220691', correctCount: 39, score: 97.5 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (39/40 => 97.5)
  { studentId: 'usr-pd-3139627670', correctCount: 26, score: 65 }, // VIII-1 - ANGGA PUTRA JAYA HULU (26/40 => 65)
  { studentId: 'usr-pd-0137226051', correctCount: 38, score: 95 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (38/40 => 95)
  { studentId: 'usr-pd-0136160121', correctCount: 36, score: 90 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (36/40 => 90)
  { studentId: 'usr-pd-0126009222', correctCount: 37, score: 92.5 }, // VIII-1 - DEA ANGGREINI HAREFA (37/40 => 92.5)
  { studentId: 'usr-pd-0128148482', correctCount: 38, score: 95 }, // VIII-1 - DESTINAWATI SITOHANG (38/40 => 95)
  { studentId: 'usr-pd-0139799975', correctCount: 37, score: 92.5 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (37/40 => 92.5)
  { studentId: 'usr-pd-0135078220', correctCount: 37, score: 92.5 }, // VIII-1 - FELIX NATHAN SITORUS (37/40 => 92.5)
  { studentId: 'usr-pd-0132908208', correctCount: 34, score: 85 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (34/40 => 85)
  { studentId: 'usr-pd-0135191924', correctCount: 39, score: 97.5 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (39/40 => 97.5)
  { studentId: 'usr-pd-0132071110', correctCount: 26, score: 65 }, // VIII-1 - FRITZ EVER H. SITANGGANG (26/40 => 65)
  { studentId: 'usr-pd-0138576875', correctCount: 38, score: 95 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (38/40 => 95)
  { studentId: 'usr-pd-3136069481', correctCount: 33, score: 82.5 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (33/40 => 82.5)
  { studentId: 'usr-pd-3131058275', correctCount: 38, score: 95 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (38/40 => 95)
  { studentId: 'usr-pd-0137975833', correctCount: 36, score: 90 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (36/40 => 90)
  { studentId: 'usr-pd-3135205391', correctCount: 38, score: 95 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (38/40 => 95)
  { studentId: 'usr-pd-0137557379', correctCount: 38, score: 95 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (38/40 => 95)
  { studentId: 'usr-pd-0125090167', correctCount: 38, score: 95 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (38/40 => 95)
  { studentId: 'usr-pd-3136040236', correctCount: 38, score: 95 }, // VIII-1 - MATTHEW FAZIO TARIGAN (38/40 => 95)
  { studentId: 'usr-pd-0126676079', correctCount: 29, score: 72.5 }, // VIII-1 - MELANIA GRACE WARUWU (29/40 => 72.5)
  { studentId: 'usr-pd-260801024', correctCount: 36, score: 90 }, // VIII-1 - NAFISHA EWIFA DAMANIK (36/40 => 90)
  { studentId: 'usr-pd-0136554538', correctCount: 36, score: 90 }, // VIII-1 - NICHOLAS HOT ARO HAREFA (36/40 => 90)
  { studentId: 'usr-pd-0132607330', correctCount: 38, score: 95 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (38/40 => 95)
  { studentId: 'usr-pd-0135742504', correctCount: 39, score: 97.5 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (39/40 => 97.5)
  { studentId: 'usr-pd-3137078860', correctCount: 38, score: 95 }, // VIII-1 - STEVANI SARAGI (38/40 => 95)
  { studentId: 'usr-pd-0136535723', correctCount: 35, score: 87.5 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (35/40 => 87.5)
  { studentId: 'usr-pd-3131654946', correctCount: 36, score: 90 }, // VIII-1 - WELLDO SMART D. TAMBUNAN (36/40 => 90)
  { studentId: 'usr-pd-3136134319', correctCount: 33, score: 82.5 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (33/40 => 82.5)
  { studentId: 'usr-pd-0138399363', correctCount: 35, score: 87.5 }, // VIII-2 - ADITIA PANDIANGAN (35/40 => 87.5)
  { studentId: 'usr-pd-3135171525', correctCount: 24, score: 60 }, // VIII-2 - CAHAYA PERTIWI SITORUS (24/40 => 60)
  { studentId: 'usr-pd-0134058164', correctCount: 23, score: 57.5 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (23/40 => 57.5)
  { studentId: 'usr-pd-3132874842', correctCount: 28, score: 70 }, // VIII-2 - ERSYA FITRI (28/40 => 70)
  { studentId: 'usr-pd-0139803944', correctCount: 31, score: 77.5 }, // VIII-2 - KEANO ALVARDOTA MANALU (31/40 => 77.5)
  { studentId: 'usr-pd-3135934731', correctCount: 36, score: 90 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (36/40 => 90)
  { studentId: 'usr-pd-3131190652', correctCount: 25, score: 62.5 }, // VIII-2 - MEILISA ZAHRA SIREGAR (25/40 => 62.5)
  { studentId: 'usr-pd-3134444290', correctCount: 33, score: 82.5 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (33/40 => 82.5)
  { studentId: 'usr-pd-0137101564', correctCount: 37, score: 92.5 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (37/40 => 92.5)
  { studentId: 'usr-pd-0134722870', correctCount: 33, score: 82.5 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (33/40 => 82.5)
  { studentId: 'usr-pd-3137626562', correctCount: 32, score: 80 }, // VIII-2 - RINA KRISTINA PASARIBU (32/40 => 80)
  { studentId: 'usr-pd-0131328156', correctCount: 39, score: 97.5 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (39/40 => 97.5)
  { studentId: 'usr-pd-0132103413', correctCount: 34, score: 85 }, // VIII-2 - SYAHRIANI NAIBAHO (34/40 => 85)
  { studentId: 'usr-pd-3135138813', correctCount: 37, score: 92.5 }, // VIII-2 - WINNER SUSENO PASARIBU (37/40 => 92.5)
  { studentId: 'usr-pd-0137047144', correctCount: 36, score: 90 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (36/40 => 90)
  { studentId: 'usr-pd-0135402280', correctCount: 31, score: 77.5 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (31/40 => 77.5)
  { studentId: 'usr-pd-3134550239', correctCount: 24, score: 60 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (24/40 => 60)
  { studentId: 'usr-pd-0136925579', correctCount: 36, score: 90 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (36/40 => 90)
  { studentId: 'usr-pd-0122951747', correctCount: 37, score: 92.5 }, // VIII-3 - AURELITA PANGGABEAN (37/40 => 92.5)
  { studentId: 'usr-pd-0132763195', correctCount: 34, score: 85 }, // VIII-3 - DEANDRA JESICA PURBA (34/40 => 85)
  { studentId: 'usr-pd-3137247070', correctCount: 37, score: 92.5 }, // VIII-3 - DIAN KURNIAWAN LASE (37/40 => 92.5)
  { studentId: 'usr-pd-0133424803', correctCount: 33, score: 82.5 }, // VIII-3 - FRIKY SAMUEL SILABAN (33/40 => 82.5)
  { studentId: 'usr-pd-0136737684', correctCount: 33, score: 82.5 }, // VIII-3 - GRACE AMELIA HUTASOIT (33/40 => 82.5)
  { studentId: 'usr-pd-0138705360', correctCount: 36, score: 90 }, // VIII-3 - HANNA MUTIARA CINTA (36/40 => 90)
  { studentId: 'usr-pd-0138392608', correctCount: 35, score: 87.5 }, // VIII-3 - HELEN JOVITA HALOHO (35/40 => 87.5)
  { studentId: 'usr-pd-3137792872', correctCount: 33, score: 82.5 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (33/40 => 82.5)
  { studentId: 'usr-pd-0138772575', correctCount: 35, score: 87.5 }, // VIII-3 - ISWARA BAZATOGU NDAHA (35/40 => 87.5)
  { studentId: 'usr-pd-3134668791', correctCount: 37, score: 92.5 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (37/40 => 92.5)
  { studentId: 'usr-pd-3136695513', correctCount: 36, score: 90 }, // VIII-3 - NADIRA RAMADHANI (36/40 => 90)
  { studentId: 'usr-pd-3139242306', correctCount: 36, score: 90 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (36/40 => 90)
  { studentId: 'usr-pd-0138152017', correctCount: 36, score: 90 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (36/40 => 90)
  { studentId: 'usr-pd-0123516470', correctCount: 37, score: 92.5 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (37/40 => 92.5)
  { studentId: 'usr-pd-0128891536', correctCount: 35, score: 87.5 }, // VIII-3 - VANESSA PUTRI SITINJAK (35/40 => 87.5)
  { studentId: 'usr-pd-3133902934', correctCount: 36, score: 90 }, // VIII-3 - VIRA ANANDA MULIA (36/40 => 90)
  { studentId: 'usr-pd-3137618845', correctCount: 36, score: 90 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (36/40 => 90)
  { studentId: 'usr-pd-0133551168', correctCount: 38, score: 95 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (38/40 => 95)
  { studentId: 'usr-pd-3139091379', correctCount: 33, score: 82.5 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (33/40 => 82.5)
  { studentId: 'usr-pd-3137292570', correctCount: 36, score: 90 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (36/40 => 90)
  { studentId: 'usr-pd-0123492902', correctCount: 36, score: 90 }, // VIII-4 - BELLA SAHARA (36/40 => 90)
  { studentId: 'usr-pd-0139619479', correctCount: 32, score: 80 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (32/40 => 80)
  { studentId: 'usr-pd-0136621184', correctCount: 35, score: 87.5 }, // VIII-4 - CLARA CRISTINE SIRAGAR (35/40 => 87.5)
  { studentId: 'usr-pd-0137880904', correctCount: 37, score: 92.5 }, // VIII-4 - CLARISA BELFA HUTABARAT (37/40 => 92.5)
  { studentId: 'usr-pd-0123675633', correctCount: 37, score: 92.5 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (37/40 => 92.5)
  { studentId: 'usr-pd-3138196882', correctCount: 27, score: 67.5 }, // VIII-4 - DIPTA PRANAJA (27/40 => 67.5)
  { studentId: 'usr-pd-3125655237', correctCount: 36, score: 90 }, // VIII-4 - FANLUSI ZEBUA (36/40 => 90)
  { studentId: 'usr-pd-0137603538', correctCount: 23, score: 57.5 }, // VIII-4 - FELIX BENEDICT HUTABARAT (23/40 => 57.5)
  { studentId: 'usr-pd-3136487170', correctCount: 36, score: 90 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (36/40 => 90)
  { studentId: 'usr-pd-3137761177', correctCount: 28, score: 70 }, // VIII-4 - IMANUEL SIHALOHO (28/40 => 70)
  { studentId: 'usr-pd-3139344031', correctCount: 36, score: 90 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (36/40 => 90)
  { studentId: 'usr-pd-3126693510', correctCount: 37, score: 92.5 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (37/40 => 92.5)
  { studentId: 'usr-pd-3131829709', correctCount: 36, score: 90 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (36/40 => 90)
  { studentId: 'usr-pd-3138177529', correctCount: 35, score: 87.5 }, // VIII-4 - LYONA ELSINTA SIMAMORA (35/40 => 87.5)
  { studentId: 'usr-pd-0131749352', correctCount: 31, score: 77.5 }, // VIII-4 - MOSES KARIAMA GEA (31/40 => 77.5)
  { studentId: 'usr-pd-3139516222', correctCount: 32, score: 80 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (32/40 => 80)
  { studentId: 'usr-pd-0122890460', correctCount: 35, score: 87.5 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (35/40 => 87.5)
  { studentId: 'usr-pd-3131182571', correctCount: 36, score: 90 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (36/40 => 90)
  { studentId: 'usr-pd-3127133292', correctCount: 33, score: 82.5 }, // VIII-4 - SHIRREN LOYALTI HAREFA (33/40 => 82.5)
  { studentId: 'usr-pd-3132874985', correctCount: 32, score: 80 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (32/40 => 80)
  { studentId: 'usr-pd-0137666361', correctCount: 36, score: 90 }, // VIII-4 - TRISTAN ADAM TARIHORAN (36/40 => 90)
  { studentId: 'usr-pd-3136670574', correctCount: 37, score: 92.5 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (37/40 => 92.5)
  { studentId: 'usr-pd-0131712022', correctCount: 29, score: 72.5 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (29/40 => 72.5)
  { studentId: 'usr-pd-0131082388', correctCount: 35, score: 87.5 }, // VIII-5 - ALLVIENY HIZKIA SINAGA (35/40 => 87.5)
  { studentId: 'usr-pd-3134298463', correctCount: 25, score: 62.5 }, // VIII-5 - AUWIRA SASKYA LASE (25/40 => 62.5)
  { studentId: 'usr-pd-3131252306', correctCount: 34, score: 85 }, // VIII-5 - BENING ADIFA ZAHRA (34/40 => 85)
  { studentId: 'usr-pd-3117103315', correctCount: 28, score: 70 }, // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (28/40 => 70)
  { studentId: 'usr-pd-3133367063', correctCount: 35, score: 87.5 }, // VIII-5 - GRETHA MEILANI LIMBONG (35/40 => 87.5)
  { studentId: 'usr-pd-0139649678', correctCount: 32, score: 80 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (32/40 => 80)
  { studentId: 'usr-pd-3139474155', correctCount: 32, score: 80 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (32/40 => 80)
  { studentId: 'usr-pd-3130162452', correctCount: 22, score: 55 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (22/40 => 55)
  { studentId: 'usr-pd-3131848362', correctCount: 35, score: 87.5 }, // VIII-5 - NURIN AZRIYAH TANJUNG (35/40 => 87.5)
  { studentId: 'usr-pd-0136555370', correctCount: 26, score: 65 }, // VIII-5 - NURUL FATIMAH AZZAHRA (26/40 => 65)
  { studentId: 'usr-pd-0129315233', correctCount: 30, score: 75 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (30/40 => 75)
  { studentId: 'usr-pd-3136135858', correctCount: 23, score: 57.5 }, // VIII-5 - PUTRI SYAKHILA (23/40 => 57.5)
  { studentId: 'usr-pd-0131363723', correctCount: 30, score: 75 }, // VIII-5 - RANDY NATANAEL HUTAURUK (30/40 => 75)
  { studentId: 'usr-pd-3131377186', correctCount: 29, score: 72.5 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (29/40 => 72.5)
  { studentId: 'usr-pd-0137695194', correctCount: 24, score: 60 }, // VIII-5 - SEPTIAN SAMUEL HUTABARAT (24/40 => 60)
  { studentId: 'usr-pd-3135473780', correctCount: 34, score: 85 }, // VIII-5 - SRI RAISA PUTRI (34/40 => 85)
  { studentId: 'usr-pd-3126547807', correctCount: 27, score: 67.5 }, // VIII-5 - SUCI ANUGRAH LASE (27/40 => 67.5)
  { studentId: 'usr-pd-3139669013', correctCount: 37, score: 92.5 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (37/40 => 92.5)
  { studentId: 'usr-pd-0134421359', correctCount: 35, score: 87.5 }, // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (35/40 => 87.5)
  { studentId: 'usr-pd-3131666133', correctCount: 33, score: 82.5 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (33/40 => 82.5)
  { studentId: 'usr-pd-3103160737', correctCount: 33, score: 82.5 }, // VIII-5 - YUSMAN WARUHU (33/40 => 82.5)
  { studentId: 'usr-pd-3132781413', correctCount: 23, score: 57.5 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (23/40 => 57.5)
  { studentId: 'usr-pd-3139986865', correctCount: 15, score: 37.5 }, // VIII-6 - ANNISA PUTRI GEA (15/40 => 37.5)
  { studentId: 'usr-pd-3139585817', correctCount: 25, score: 62.5 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (25/40 => 62.5)
  { studentId: 'usr-pd-0112206502', correctCount: 18, score: 45 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (18/40 => 45)
  { studentId: 'usr-pd-0139968441', correctCount: 21, score: 52.5 }, // VIII-6 - DENNIS ALVARO SINAMBELA (21/40 => 52.5)
  { studentId: 'usr-pd-3138562827', correctCount: 27, score: 67.5 }, // VIII-6 - EVAN LUKAS ADRIEL S (27/40 => 67.5)
  { studentId: 'usr-pd-0136158376', correctCount: 29, score: 72.5 }, // VIII-6 - FELECIA IVANA BANGUN (29/40 => 72.5)
  { studentId: 'usr-pd-3136715482', correctCount: 28, score: 70 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (28/40 => 70)
  { studentId: 'usr-pd-3133783333', correctCount: 28, score: 70 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (28/40 => 70)
  { studentId: 'usr-pd-0124290245', correctCount: 31, score: 77.5 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (31/40 => 77.5)
  { studentId: 'usr-pd-0137033243', correctCount: 30, score: 75 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (30/40 => 75)
  { studentId: 'usr-pd-0136268093', correctCount: 27, score: 67.5 }, // VIII-6 - MIKAEL SIHOTANG (27/40 => 67.5)
  { studentId: 'usr-pd-3137912504', correctCount: 35, score: 87.5 }, // VIII-6 - NATHAN HUTAGALUNG (35/40 => 87.5)
  { studentId: 'usr-pd-3131392999', correctCount: 13, score: 32.5 }, // VIII-6 - FAHJRI SAPUTRA KOTO (13/40 => 32.5)
  { studentId: 'usr-pd-3138866485', correctCount: 27, score: 67.5 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (27/40 => 67.5)
  { studentId: 'usr-pd-3139729953', correctCount: 31, score: 77.5 }, // VIII-6 - RAIHAN THEO PRATAMA (31/40 => 77.5)
  { studentId: 'usr-pd-3128037304', correctCount: 24, score: 60 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (24/40 => 60)
  { studentId: 'usr-pd-3131945395', correctCount: 20, score: 50 }, // VIII-6 - REYHAN EFENDI (20/40 => 50)
  { studentId: 'usr-pd-3139728818', correctCount: 24, score: 60 }, // VIII-6 - SUCI MARITO LASE (24/40 => 60)
  { studentId: 'usr-pd-3130232296', correctCount: 26, score: 65 }, // VIII-6 - VIKI ARYA PANJAITAN (26/40 => 65)
  { studentId: 'usr-pd-3132561359', correctCount: 27, score: 67.5 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (27/40 => 67.5)
  { studentId: 'usr-pd-3132408730', correctCount: 31, score: 77.5 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (31/40 => 77.5)
  { studentId: 'usr-pd-0137676544', correctCount: 22, score: 55 }, // VIII-7 - APRIANI RONIKA NABABAN (22/40 => 55)
  { studentId: 'usr-pd-0122759142', correctCount: 22, score: 55 }, // VIII-7 - ARINI FITRI SIREGAR (22/40 => 55)
  { studentId: 'usr-pd-3132782111', correctCount: 20, score: 50 }, // VIII-7 - ASTARI HUTAURUK (20/40 => 50)
  { studentId: 'usr-pd-0138234653', correctCount: 31, score: 77.5 }, // VIII-7 - DIMASYA BERKAT NAZARA (31/40 => 77.5)
  { studentId: 'usr-pd-3138654054', correctCount: 27, score: 67.5 }, // VIII-7 - DITO ELI ZAMILI (27/40 => 67.5)
  { studentId: 'usr-pd-0137383230', correctCount: 34, score: 85 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (34/40 => 85)
  { studentId: 'usr-pd-3133861264', correctCount: 34, score: 85 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (34/40 => 85)
  { studentId: 'usr-pd-3135585153', correctCount: 26, score: 65 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (26/40 => 65)
  { studentId: 'usr-pd-3136497510', correctCount: 21, score: 52.5 }, // VIII-7 - KIARA AURELIA ZAHRA (21/40 => 52.5)
  { studentId: 'usr-pd-0131640114', correctCount: 23, score: 57.5 }, // VIII-7 - LUKAS F.A.N HUTAURUK (23/40 => 57.5)
  { studentId: 'usr-pd-0134466977', correctCount: 32, score: 80 }, // VIII-7 - MARIA BRIGITA HARAHAP (32/40 => 80)
  { studentId: 'usr-pd-0132123286', correctCount: 30, score: 75 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (30/40 => 75)
  { studentId: 'usr-pd-3135084790', correctCount: 17, score: 42.5 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (17/40 => 42.5)
  { studentId: 'usr-pd-3139335071', correctCount: 23, score: 57.5 }, // VIII-7 - NAFISATUL ILMI (23/40 => 57.5)
  { studentId: 'usr-pd-0115342887', correctCount: 17, score: 42.5 }, // VIII-7 - NOVI ANGGRAINI (17/40 => 42.5)
  { studentId: 'usr-pd-3138225488', correctCount: 30, score: 75 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (30/40 => 75)
  { studentId: 'usr-pd-3131916731', correctCount: 24, score: 60 }, // VIII-7 - RAFLI JENIUS GEA (24/40 => 60)
  { studentId: 'usr-pd-3139098728', correctCount: 12, score: 30 }, // VIII-7 - RAHMANSYAH LAOLI (12/40 => 30)
  { studentId: 'usr-pd-3131976767', correctCount: 15, score: 37.5 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (15/40 => 37.5)
  { studentId: 'usr-pd-3139932283', correctCount: 25, score: 62.5 }, // VIII-7 - SELVIA WAHYUNI WARUWU (25/40 => 62.5)
  { studentId: 'usr-pd-3114661585', correctCount: 32, score: 80 }, // VIII-7 - SETIA MURNI GEA (32/40 => 80)
  { studentId: 'usr-pd-3139788703', correctCount: 30, score: 75 }, // VIII-7 - SONYA CRISTINA (30/40 => 75)
  { studentId: 'usr-pd-3135026368', correctCount: 12, score: 30 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (12/40 => 30)
  { studentId: 'usr-pd-0134391687', correctCount: 22, score: 55 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (22/40 => 55)
  { studentId: 'usr-pd-3134436621', correctCount: 13, score: 32.5 }, // VIII-7 - WAHYUDHI MANIK (13/40 => 32.5)
  { studentId: 'usr-pd-0134949642', correctCount: 23, score: 57.5 }, // VIII-7 - WILSER REYER SITOHANG (23/40 => 57.5)
  { studentId: 'usr-pd-3136188512', correctCount: 30, score: 75 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (30/40 => 75)
  { studentId: 'usr-pd-0139217833', correctCount: 27, score: 67.5 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (27/40 => 67.5)
  { studentId: 'usr-pd-0139434645', correctCount: 32, score: 80 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (32/40 => 80)
  { studentId: 'usr-pd-0126750766', correctCount: 15, score: 37.5 }, // VIII-8 - ADE SATRIA TEGUH ZAI (15/40 => 37.5)
  { studentId: 'usr-pd-3123741708', correctCount: 37, score: 92.5 }, // VIII-8 - ALDY ARDIANSYAH (37/40 => 92.5)
  { studentId: 'usr-pd-3133723630', correctCount: 31, score: 77.5 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (31/40 => 77.5)
  { studentId: 'usr-pd-0129052666', correctCount: 37, score: 92.5 }, // VIII-8 - ASRIDO PANGGABEAN (37/40 => 92.5)
  { studentId: 'usr-pd-3137605431', correctCount: 38, score: 95 }, // VIII-8 - AURELIA HASNA (38/40 => 95)
  { studentId: 'usr-pd-0133817722', correctCount: 33, score: 82.5 }, // VIII-8 - BAYU ADITIA (33/40 => 82.5)
  { studentId: 'usr-pd-3133647714', correctCount: 38, score: 95 }, // VIII-8 - DISYA RAHMADANI POHAN (38/40 => 95)
  { studentId: 'usr-pd-3139383642', correctCount: 38, score: 95 }, // VIII-8 - DIVA ZASKIA SIREGAR (38/40 => 95)
  { studentId: 'usr-pd-3133923609', correctCount: 35, score: 87.5 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (35/40 => 87.5)
  { studentId: 'usr-pd-3131102687', correctCount: 26, score: 65 }, // VIII-8 - FAZRI REZKY ZEBUA (26/40 => 65)
  { studentId: 'usr-pd-3134029952', correctCount: 38, score: 95 }, // VIII-8 - FIRMAN RONANDES LAHAGU (38/40 => 95)
  { studentId: 'usr-pd-3135624739', correctCount: 37, score: 92.5 }, // VIII-8 - GITA MELATI SIBAGARIANG (37/40 => 92.5)
  { studentId: 'usr-pd-0136831651', correctCount: 39, score: 97.5 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (39/40 => 97.5)
  { studentId: 'usr-pd-3127988890', correctCount: 37, score: 92.5 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (37/40 => 92.5)
  { studentId: 'usr-pd-3134663084', correctCount: 39, score: 97.5 }, // VIII-8 - KAISYAH HAPIKA IMANI (39/40 => 97.5)
  { studentId: 'usr-pd-0125051736', correctCount: 29, score: 72.5 }, // VIII-8 - NATALIA CRISTINE GULTOM (29/40 => 72.5)
  { studentId: 'usr-pd-3129389981', correctCount: 10, score: 25 }, // VIII-8 - NUR AINI PANDIANGAN (10/40 => 25)
  { studentId: 'usr-pd-3139715043', correctCount: 39, score: 97.5 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (39/40 => 97.5)
  { studentId: 'usr-pd-0133510060', correctCount: 36, score: 90 }, // VIII-8 - QORIATUN NISA HASIBUAN (36/40 => 90)
  { studentId: 'usr-pd-3127027676', correctCount: 39, score: 97.5 }, // VIII-8 - RENDI ADAMSYAH BUGIS (39/40 => 97.5)
  { studentId: 'usr-pd-0133752360', correctCount: 39, score: 97.5 }, // VIII-8 - SAHWA NINDIA LUCIA (39/40 => 97.5)
  { studentId: 'usr-pd-0136594549', correctCount: 38, score: 95 }, // VIII-8 - SATRIA ERLANGGA SINAGA (38/40 => 95)
  { studentId: 'usr-pd-3134517215', correctCount: 34, score: 85 }, // VIII-8 - SAYDINA UMAR LUBIS (34/40 => 85)
];

const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_SBK_VIII_IMPORTED_SCORES) {
  const existing = BEST_SCORE_MAP.get(entry.studentId);
  if (!existing || entry.score > existing.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const SBK_VIII_IMPORTED_SCORES: SbkViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const SBK_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  SBK_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedSbkViiiSessions(examDateFallback = '2026-12-09'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of SBK_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${SBK_VIII_EXAM_ID}`,
      examId: SBK_VIII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VIII'}`,
      startedAt: '09:30:00',
      finishedAt: '11:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Seni Budaya Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Seni Budaya VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedSbkViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Seni Budaya',
    code: SBK_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - Seni Budaya (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '09 Des 2026',
    violationsCount: 0,
  };
}
