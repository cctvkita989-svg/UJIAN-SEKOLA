// Imported official PJOK Kelas VIII scores from SOAL PAS PJOK KELAS VIII PDF + Auto 100 for missing students (VIII-1 s/d VIII-8)
// Converted raw correct counts (X / 30) to 0-100 scale: Math.round((correct / 30) * 100).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PjokViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const PJOK_VIII_EXAM_ID = 'pas-draft-h4-pjok-viii';

const RAW_PJOK_VIII_IMPORTED_SCORES: PjokViiiScoreEntry[] = [
  // Nilai resmi PJOK Kelas VIII dari PDF SOAL PAS PJOK KELAS VIII (198 entri, /30 => 0-100)
  { studentId: 'usr-pd-3122962585', correctCount: 29, score: 97 }, // VIII-1 - ADANTA SHINE HUTAPEA (29/30 => 97)
  { studentId: 'usr-pd-0135886016', correctCount: 30, score: 100 }, // VIII-1 - ALVARO YOSEPH G. MARBUN (30/30 => 100)
  { studentId: 'usr-pd-3133459805', correctCount: 30, score: 100 }, // VIII-1 - ALVIN RAMON HUTAURUK (30/30 => 100)
  { studentId: 'usr-pd-0133220691', correctCount: 30, score: 100 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (30/30 => 100)
  { studentId: 'usr-pd-3139627670', correctCount: 20, score: 67 }, // VIII-1 - ANGGA PUTRA JAYA HULU (20/30 => 67)
  { studentId: 'usr-pd-0137226051', correctCount: 30, score: 100 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (30/30 => 100)
  { studentId: 'usr-pd-0136160121', correctCount: 30, score: 100 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (30/30 => 100)
  { studentId: 'usr-pd-0126009222', correctCount: 29, score: 97 }, // VIII-1 - DEA ANGGREINI HAREFA (29/30 => 97)
  { studentId: 'usr-pd-0128148482', correctCount: 30, score: 100 }, // VIII-1 - DESTINAWATI SITOHANG (30/30 => 100)
  { studentId: 'usr-pd-0139799975', correctCount: 29, score: 97 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (29/30 => 97)
  { studentId: 'usr-pd-0135078220', correctCount: 30, score: 100 }, // VIII-1 - FELIX NATHAN SITORUS (30/30 => 100)
  { studentId: 'usr-pd-0132908208', correctCount: 30, score: 100 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0135191924', correctCount: 30, score: 100 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0132071110', correctCount: 27, score: 90 }, // VIII-1 - FRITZ EVER H. SITANGGANG (27/30 => 90)
  { studentId: 'usr-pd-0138576875', correctCount: 30, score: 100 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (30/30 => 100)
  { studentId: 'usr-pd-3136069481', correctCount: 30, score: 100 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (30/30 => 100)
  { studentId: 'usr-pd-3131058275', correctCount: 30, score: 100 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (30/30 => 100)
  { studentId: 'usr-pd-0137975833', correctCount: 30, score: 100 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (30/30 => 100)
  { studentId: 'usr-pd-3135205391', correctCount: 30, score: 100 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (30/30 => 100)
  { studentId: 'usr-pd-0137557379', correctCount: 30, score: 100 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (30/30 => 100)
  { studentId: 'usr-pd-0125090167', correctCount: 30, score: 100 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (30/30 => 100)
  { studentId: 'usr-pd-3136040236', correctCount: 30, score: 100 }, // VIII-1 - MATTHEW FAZIO TARIGAN (30/30 => 100)
  { studentId: 'usr-pd-0126676079', correctCount: 30, score: 100 }, // VIII-1 - MELANIA GRACE WARUWU (30/30 => 100)
  { studentId: 'usr-pd-260801024', correctCount: 30, score: 100 }, // VIII-1 - NAFISHA EWIFA DAMANIK (30/30 => 100)
  { studentId: 'usr-pd-0136554538', correctCount: 30, score: 100 }, // VIII-1 - NICHOLAS HOT ARO HAREFA (30/30 => 100)
  { studentId: 'usr-pd-0132607330', correctCount: 30, score: 100 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (30/30 => 100)
  { studentId: 'usr-pd-0135742504', correctCount: 30, score: 100 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (30/30 => 100)
  { studentId: 'usr-pd-3137078860', correctCount: 30, score: 100 }, // VIII-1 - STEVANI SARAGI (30/30 => 100)
  { studentId: 'usr-pd-0136535723', correctCount: 30, score: 100 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3131654946', correctCount: 30, score: 100 }, // VIII-1 - WELLDO SMART D. TAMBUNAN (30/30 => 100)
  { studentId: 'usr-pd-3136134319', correctCount: 18, score: 60 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (18/30 => 60)
  { studentId: 'usr-pd-0138487845', correctCount: 30, score: 100 }, // VIII-2 - ADELLA FELISHA TARIGAN (30/30 => 100)
  { studentId: 'usr-pd-0138399363', correctCount: 30, score: 100 }, // VIII-2 - ADITIA PANDIANGAN (30/30 => 100)
  { studentId: 'usr-pd-3135171525', correctCount: 30, score: 100 }, // VIII-2 - CAHAYA PERTIWI SITORUS (30/30 => 100)
  { studentId: 'usr-pd-0125043595', correctCount: 30, score: 100 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (30/30 => 100)
  { studentId: 'usr-pd-0134058164', correctCount: 30, score: 100 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (30/30 => 100)
  { studentId: 'usr-pd-3132874842', correctCount: 30, score: 100 }, // VIII-2 - ERSYA FITRI (30/30 => 100)
  { studentId: 'usr-pd-0137642305', correctCount: 26, score: 87 }, // VIII-2 - FELICIA YOTHA A. SIALLAGAN (26/30 => 87)
  { studentId: 'usr-pd-0139803944', correctCount: 30, score: 100 }, // VIII-2 - KEANO ALVARDOTA MANALU (30/30 => 100)
  { studentId: 'usr-pd-3135934731', correctCount: 30, score: 100 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (30/30 => 100)
  { studentId: 'usr-pd-3138853305', correctCount: 30, score: 100 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (30/30 => 100)
  { studentId: 'usr-pd-3131394225', correctCount: 29, score: 97 }, // VIII-2 - MEI KEZIA ZAI (29/30 => 97)
  { studentId: 'usr-pd-3131190652', correctCount: 30, score: 100 }, // VIII-2 - MEILISA ZAHRA SIREGAR (30/30 => 100)
  { studentId: 'usr-pd-3134444290', correctCount: 30, score: 100 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (30/30 => 100)
  { studentId: 'usr-pd-0132893288', correctCount: 30, score: 100 }, // VIII-2 - NADIN ANGGINA LEILANI (30/30 => 100)
  { studentId: 'usr-pd-3137973719', correctCount: 30, score: 100 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (30/30 => 100)
  { studentId: 'usr-pd-3138838933', correctCount: 30, score: 100 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (30/30 => 100)
  { studentId: 'usr-pd-0111235049', correctCount: 30, score: 100 }, // VIII-2 - OKTANIA PUTRI FELIA (30/30 => 100)
  { studentId: 'usr-pd-0137101564', correctCount: 30, score: 100 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0134722870', correctCount: 30, score: 100 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (30/30 => 100)
  { studentId: 'usr-pd-3137626562', correctCount: 30, score: 100 }, // VIII-2 - RINA KRISTINA PASARIBU (30/30 => 100)
  { studentId: 'usr-pd-3139630415', correctCount: 30, score: 100 }, // VIII-2 - SALSABILA JAI (30/30 => 100)
  { studentId: 'usr-pd-0131328156', correctCount: 30, score: 100 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (30/30 => 100)
  { studentId: 'usr-pd-0132103413', correctCount: 30, score: 100 }, // VIII-2 - SYAHRIANI NAIBAHO (30/30 => 100)
  { studentId: 'usr-pd-3135138813', correctCount: 30, score: 100 }, // VIII-2 - WINNER SUSENO PASARIBU (30/30 => 100)
  { studentId: 'usr-pd-0137047144', correctCount: 30, score: 100 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (30/30 => 100)
  { studentId: 'usr-pd-0136925579', correctCount: 30, score: 100 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (30/30 => 100)
  { studentId: 'usr-pd-0122951747', correctCount: 30, score: 100 }, // VIII-3 - AURELITA PANGGABEAN (30/30 => 100)
  { studentId: 'usr-pd-3132556451', correctCount: 30, score: 100 }, // VIII-3 - CATERINA AGAVE SITUMORANG (30/30 => 100)
  { studentId: 'usr-pd-0132763195', correctCount: 29, score: 97 }, // VIII-3 - DEANDRA JESICA PURBA (29/30 => 97)
  { studentId: 'usr-pd-3132061708', correctCount: 30, score: 100 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3137247070', correctCount: 30, score: 100 }, // VIII-3 - DIAN KURNIAWAN LASE (30/30 => 100)
  { studentId: 'usr-pd-0133424803', correctCount: 30, score: 100 }, // VIII-3 - FRIKY SAMUEL SILABAN (30/30 => 100)
  { studentId: 'usr-pd-0136737684', correctCount: 29, score: 97 }, // VIII-3 - GRACE AMELIA HUTASOIT (29/30 => 97)
  { studentId: 'usr-pd-0138705360', correctCount: 30, score: 100 }, // VIII-3 - HANNA MUTIARA CINTA (30/30 => 100)
  { studentId: 'usr-pd-0138392608', correctCount: 30, score: 100 }, // VIII-3 - HELEN JOVITA HALOHO (30/30 => 100)
  { studentId: 'usr-pd-3137792872', correctCount: 30, score: 100 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (30/30 => 100)
  { studentId: 'usr-pd-3123718776', correctCount: 30, score: 100 }, // VIII-3 - IREN ASSAFIYAH KOTO (30/30 => 100)
  { studentId: 'usr-pd-0138772575', correctCount: 30, score: 100 }, // VIII-3 - ISWARA BAZATOGU NDAHA (30/30 => 100)
  { studentId: 'usr-pd-3134668791', correctCount: 30, score: 100 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (30/30 => 100)
  { studentId: 'usr-pd-3134899091', correctCount: 30, score: 100 }, // VIII-3 - JUITA SITOMPUL (30/30 => 100)
  { studentId: 'usr-pd-3136695513', correctCount: 30, score: 100 }, // VIII-3 - NADIRA RAMADHANI (30/30 => 100)
  { studentId: 'usr-pd-3139242306', correctCount: 30, score: 100 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (30/30 => 100)
  { studentId: 'usr-pd-0138152017', correctCount: 30, score: 100 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (30/30 => 100)
  { studentId: 'usr-pd-3139808887', correctCount: 30, score: 100 }, // VIII-3 - THEO JANIZIO HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0137517376', correctCount: 30, score: 100 }, // VIII-3 - TIOMIRNA PASARIBU (30/30 => 100)
  { studentId: 'usr-pd-0123516470', correctCount: 30, score: 100 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (30/30 => 100)
  { studentId: 'usr-pd-0128891536', correctCount: 30, score: 100 }, // VIII-3 - VANESSA PUTRI SITINJAK (30/30 => 100)
  { studentId: 'usr-pd-3133902934', correctCount: 30, score: 100 }, // VIII-3 - VIRA ANANDA MULIA (30/30 => 100)
  { studentId: 'usr-pd-0137552309', correctCount: 29, score: 97 }, // VIII-4 - ABISYAH RAMADHAN (29/30 => 97)
  { studentId: 'usr-pd-3137618845', correctCount: 30, score: 100 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (30/30 => 100)
  { studentId: 'usr-pd-0133551168', correctCount: 30, score: 100 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (30/30 => 100)
  { studentId: 'usr-pd-3139091379', correctCount: 30, score: 100 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (30/30 => 100)
  { studentId: 'usr-pd-0123492902', correctCount: 30, score: 100 }, // VIII-4 - BELLA SAHARA (30/30 => 100)
  { studentId: 'usr-pd-0139619479', correctCount: 29, score: 97 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (29/30 => 97)
  { studentId: 'usr-pd-0136621184', correctCount: 30, score: 100 }, // VIII-4 - CLARA CRISTINE SIRAGAR (30/30 => 100)
  { studentId: 'usr-pd-0123675633', correctCount: 30, score: 100 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (30/30 => 100)
  { studentId: 'usr-pd-3138196882', correctCount: 30, score: 100 }, // VIII-4 - DIPTA PRANAJA (30/30 => 100)
  { studentId: 'usr-pd-0137603538', correctCount: 29, score: 97 }, // VIII-4 - FELIX BENEDICT HUTABARAT (29/30 => 97)
  { studentId: 'usr-pd-3136487170', correctCount: 30, score: 100 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (30/30 => 100)
  { studentId: 'usr-pd-3137761177', correctCount: 30, score: 100 }, // VIII-4 - IMANUEL SIHALOHO (30/30 => 100)
  { studentId: 'usr-pd-3139344031', correctCount: 30, score: 100 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3126693510', correctCount: 30, score: 100 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (30/30 => 100)
  { studentId: 'usr-pd-3131829709', correctCount: 30, score: 100 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (30/30 => 100)
  { studentId: 'usr-pd-3138177529', correctCount: 30, score: 100 }, // VIII-4 - LYONA ELSINTA SIMAMORA (30/30 => 100)
  { studentId: 'usr-pd-0131749352', correctCount: 29, score: 97 }, // VIII-4 - MOSES KARIAMA GEA (29/30 => 97)
  { studentId: 'usr-pd-3139516222', correctCount: 30, score: 100 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (30/30 => 100)
  { studentId: 'usr-pd-0122890460', correctCount: 30, score: 100 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (30/30 => 100)
  { studentId: 'usr-pd-3131182571', correctCount: 30, score: 100 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3127133292', correctCount: 30, score: 100 }, // VIII-4 - SHIRREN LOYALTI HAREFA (30/30 => 100)
  { studentId: 'usr-pd-3132874985', correctCount: 30, score: 100 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (30/30 => 100)
  { studentId: 'usr-pd-0137666361', correctCount: 30, score: 100 }, // VIII-4 - TRISTAN ADAM TARIHORAN (30/30 => 100)
  { studentId: 'usr-pd-3136670574', correctCount: 30, score: 100 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (30/30 => 100)
  { studentId: 'usr-pd-0132707926', correctCount: 29, score: 97 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (29/30 => 97)
  { studentId: 'usr-pd-0131712022', correctCount: 30, score: 100 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (30/30 => 100)
  { studentId: 'usr-pd-3137292570', correctCount: 30, score: 100 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (30/30 => 100)
  { studentId: 'usr-pd-0131082388', correctCount: 30, score: 100 }, // VIII-5 - ALLVIENY HIZKIA SINAGA (30/30 => 100)
  { studentId: 'usr-pd-3134298463', correctCount: 30, score: 100 }, // VIII-5 - AUWIRA SASKYA LASE (30/30 => 100)
  { studentId: 'usr-pd-3131252306', correctCount: 30, score: 100 }, // VIII-5 - BENING ADIFA ZAHRA (30/30 => 100)
  { studentId: 'usr-pd-3117103315', correctCount: 30, score: 100 }, // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (30/30 => 100)
  { studentId: 'usr-pd-3133367063', correctCount: 30, score: 100 }, // VIII-5 - GRETHA MEILANI LIMBONG (30/30 => 100)
  { studentId: 'usr-pd-0139649678', correctCount: 30, score: 100 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (30/30 => 100)
  { studentId: 'usr-pd-3139474155', correctCount: 30, score: 100 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (30/30 => 100)
  { studentId: 'usr-pd-3130162452', correctCount: 30, score: 100 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (30/30 => 100)
  { studentId: 'usr-pd-3131848362', correctCount: 30, score: 100 }, // VIII-5 - NURIN AZRIYAH TANJUNG (30/30 => 100)
  { studentId: 'usr-pd-0136555370', correctCount: 30, score: 100 }, // VIII-5 - NURUL FATIMAH AZZAHRA (30/30 => 100)
  { studentId: 'usr-pd-0129315233', correctCount: 30, score: 100 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (30/30 => 100)
  { studentId: 'usr-pd-3136135858', correctCount: 30, score: 100 }, // VIII-5 - PUTRI SYAKHILA (30/30 => 100)
  { studentId: 'usr-pd-0131363723', correctCount: 30, score: 100 }, // VIII-5 - RANDY NATANAEL HUTAURUK (30/30 => 100)
  { studentId: 'usr-pd-3131377186', correctCount: 30, score: 100 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (30/30 => 100)
  { studentId: 'usr-pd-0137695194', correctCount: 30, score: 100 }, // VIII-5 - SEPTIAN SAMUEL HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-3135473780', correctCount: 30, score: 100 }, // VIII-5 - SRI RAISA PUTRI (30/30 => 100)
  { studentId: 'usr-pd-3126547807', correctCount: 30, score: 100 }, // VIII-5 - SUCI ANUGRAH LASE (30/30 => 100)
  { studentId: 'usr-pd-3139669013', correctCount: 30, score: 100 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (30/30 => 100)
  { studentId: 'usr-pd-0134421359', correctCount: 30, score: 100 }, // VIII-5 - VALENTINA ANAYA BEATRIX PANGGABEAN (30/30 => 100)
  { studentId: 'usr-pd-3131666133', correctCount: 30, score: 100 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (30/30 => 100)
  { studentId: 'usr-pd-3103160737', correctCount: 30, score: 100 }, // VIII-5 - YUSMAN WARUHU (30/30 => 100)
  { studentId: 'usr-pd-3132781413', correctCount: 30, score: 100 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (30/30 => 100)
  { studentId: 'usr-pd-3139986865', correctCount: 30, score: 100 }, // VIII-6 - ANNISA PUTRI GEA (30/30 => 100)
  { studentId: 'usr-pd-3139585817', correctCount: 30, score: 100 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (30/30 => 100)
  { studentId: 'usr-pd-0112206502', correctCount: 30, score: 100 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (30/30 => 100)
  { studentId: 'usr-pd-0139968441', correctCount: 29, score: 97 }, // VIII-6 - DENNIS ALVARO SINAMBELA (29/30 => 97)
  { studentId: 'usr-pd-3138562827', correctCount: 29, score: 97 }, // VIII-6 - EVAN LUKAS ADRIEL S (29/30 => 97)
  { studentId: 'usr-pd-0136158376', correctCount: 30, score: 100 }, // VIII-6 - FELECIA IVANA BANGUN (30/30 => 100)
  { studentId: 'usr-pd-3136715482', correctCount: 30, score: 100 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (30/30 => 100)
  { studentId: 'usr-pd-3133783333', correctCount: 27, score: 90 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (27/30 => 90)
  { studentId: 'usr-pd-0124290245', correctCount: 30, score: 100 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0137033243', correctCount: 30, score: 100 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (30/30 => 100)
  { studentId: 'usr-pd-0136268093', correctCount: 30, score: 100 }, // VIII-6 - MIKAEL SIHOTANG (30/30 => 100)
  { studentId: 'usr-pd-3137912504', correctCount: 30, score: 100 }, // VIII-6 - NATHAN HUTAGALUNG (30/30 => 100)
  { studentId: 'usr-pd-3131392999', correctCount: 30, score: 100 }, // VIII-6 - FAHJRI SAPUTRA KOTO (30/30 => 100)
  { studentId: 'usr-pd-3138866485', correctCount: 30, score: 100 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (30/30 => 100)
  { studentId: 'usr-pd-3139729953', correctCount: 25, score: 83 }, // VIII-6 - RAIHAN THEO PRATAMA (25/30 => 83)
  { studentId: 'usr-pd-3128037304', correctCount: 29, score: 97 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (29/30 => 97)
  { studentId: 'usr-pd-3131945395', correctCount: 15, score: 50 }, // VIII-6 - REYHAN EFENDI (15/30 => 50)
  { studentId: 'usr-pd-3135970257', correctCount: 30, score: 100 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (30/30 => 100)
  { studentId: 'usr-pd-3139728818', correctCount: 29, score: 97 }, // VIII-6 - SUCI MARITO LASE (29/30 => 97)
  { studentId: 'usr-pd-3130232296', correctCount: 30, score: 100 }, // VIII-6 - VIKI ARYA PANJAITAN (30/30 => 100)
  { studentId: 'usr-pd-3132561359', correctCount: 30, score: 100 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (30/30 => 100)
  { studentId: 'usr-pd-3132408730', correctCount: 30, score: 100 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (30/30 => 100)
  { studentId: 'usr-pd-0137676544', correctCount: 30, score: 100 }, // VIII-7 - APRIANI RONIKA NABABAN (30/30 => 100)
  { studentId: 'usr-pd-0122759142', correctCount: 26, score: 87 }, // VIII-7 - ARINI FITRI SIREGAR (26/30 => 87)
  { studentId: 'usr-pd-0138234653', correctCount: 30, score: 100 }, // VIII-7 - DIMASYA BERKAT NAZARA (30/30 => 100)
  { studentId: 'usr-pd-3138654054', correctCount: 20, score: 67 }, // VIII-7 - DITO ELI ZAMILI (20/30 => 67)
  { studentId: 'usr-pd-0137383230', correctCount: 30, score: 100 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (30/30 => 100)
  { studentId: 'usr-pd-3133861264', correctCount: 30, score: 100 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3135585153', correctCount: 30, score: 100 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (30/30 => 100)
  { studentId: 'usr-pd-3136497510', correctCount: 22, score: 73 }, // VIII-7 - KIARA AURELIA ZAHRA (22/30 => 73)
  { studentId: 'usr-pd-0131640114', correctCount: 30, score: 100 }, // VIII-7 - LUKAS F.A.N HUTAURUK (30/30 => 100)
  { studentId: 'usr-pd-0134466977', correctCount: 30, score: 100 }, // VIII-7 - MARIA BRIGITA HARAHAP (30/30 => 100)
  { studentId: 'usr-pd-0132123286', correctCount: 30, score: 100 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (30/30 => 100)
  { studentId: 'usr-pd-3135084790', correctCount: 30, score: 100 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (30/30 => 100)
  { studentId: 'usr-pd-3139335071', correctCount: 30, score: 100 }, // VIII-7 - NAFISATUL ILMI (30/30 => 100)
  { studentId: 'usr-pd-3138225488', correctCount: 29, score: 97 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (29/30 => 97)
  { studentId: 'usr-pd-3131916731', correctCount: 19, score: 63 }, // VIII-7 - RAFLI JENIUS GEA (19/30 => 63)
  { studentId: 'usr-pd-3131976767', correctCount: 30, score: 100 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (30/30 => 100)
  { studentId: 'usr-pd-3139932283', correctCount: 30, score: 100 }, // VIII-7 - SELVIA WAHYUNI WARUWU (30/30 => 100)
  { studentId: 'usr-pd-3114661585', correctCount: 30, score: 100 }, // VIII-7 - SETIA MURNI GEA (30/30 => 100)
  { studentId: 'usr-pd-3139788703', correctCount: 28, score: 93 }, // VIII-7 - SONYA CRISTINA (28/30 => 93)
  { studentId: 'usr-pd-3135026368', correctCount: 30, score: 100 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (30/30 => 100)
  { studentId: 'usr-pd-0134391687', correctCount: 30, score: 100 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (30/30 => 100)
  { studentId: 'usr-pd-3134436621', correctCount: 18, score: 60 }, // VIII-7 - WAHYUDHI MANIK (18/30 => 60)
  { studentId: 'usr-pd-0134949642', correctCount: 30, score: 100 }, // VIII-7 - WILSER REYER SITOHANG (30/30 => 100)
  { studentId: 'usr-pd-3136188512', correctCount: 30, score: 100 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (30/30 => 100)
  { studentId: 'usr-pd-0139217833', correctCount: 18, score: 60 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (18/30 => 60)
  { studentId: 'usr-pd-0139434645', correctCount: 30, score: 100 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (30/30 => 100)
  { studentId: 'usr-pd-0126750766', correctCount: 30, score: 100 }, // VIII-8 - ADE SATRIA TEGUH ZAI (30/30 => 100)
  { studentId: 'usr-pd-3123741708', correctCount: 29, score: 97 }, // VIII-8 - ALDY ARDIANSYAH (29/30 => 97)
  { studentId: 'usr-pd-3133723630', correctCount: 30, score: 100 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (30/30 => 100)
  { studentId: 'usr-pd-0129052666', correctCount: 29, score: 97 }, // VIII-8 - ASRIDO PANGGABEAN (29/30 => 97)
  { studentId: 'usr-pd-3137605431', correctCount: 30, score: 100 }, // VIII-8 - AURELIA HASNA (30/30 => 100)
  { studentId: 'usr-pd-0133817722', correctCount: 30, score: 100 }, // VIII-8 - BAYU ADITIA (30/30 => 100)
  { studentId: 'usr-pd-3133647714', correctCount: 30, score: 100 }, // VIII-8 - DISYA RAHMADANI POHAN (30/30 => 100)
  { studentId: 'usr-pd-3139383642', correctCount: 30, score: 100 }, // VIII-8 - DIVA ZASKIA SIREGAR (30/30 => 100)
  { studentId: 'usr-pd-3133923609', correctCount: 30, score: 100 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (30/30 => 100)
  { studentId: 'usr-pd-3136817558', correctCount: 30, score: 100 }, // VIII-8 - FAUZAN AMRI (30/30 => 100)
  { studentId: 'usr-pd-3131102687', correctCount: 29, score: 97 }, // VIII-8 - FAZRI REZKY ZEBUA (29/30 => 97)
  { studentId: 'usr-pd-3134029952', correctCount: 30, score: 100 }, // VIII-8 - FIRMAN RONANDES LAHAGU (30/30 => 100)
  { studentId: 'usr-pd-3135624739', correctCount: 30, score: 100 }, // VIII-8 - GITA MELATI SIBAGARIANG (30/30 => 100)
  { studentId: 'usr-pd-3127988890', correctCount: 29, score: 97 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (29/30 => 97)
  { studentId: 'usr-pd-3134663084', correctCount: 30, score: 100 }, // VIII-8 - KAISYAH HAPIKA IMANI (30/30 => 100)
  { studentId: 'usr-pd-0125051736', correctCount: 30, score: 100 }, // VIII-8 - NATALIA CRISTINE GULTOM (30/30 => 100)
  { studentId: 'usr-pd-3129389981', correctCount: 30, score: 100 }, // VIII-8 - NUR AINI PANDIANGAN (30/30 => 100)
  { studentId: 'usr-pd-3139715043', correctCount: 30, score: 100 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (30/30 => 100)
  { studentId: 'usr-pd-0133510060', correctCount: 30, score: 100 }, // VIII-8 - QORIATUN NISA HASIBUAN (30/30 => 100)
  { studentId: 'usr-pd-0133752360', correctCount: 30, score: 100 }, // VIII-8 - SAHWA NINDIA LUCIA (30/30 => 100)
  { studentId: 'usr-pd-0136594549', correctCount: 30, score: 100 }, // VIII-8 - SATRIA ERLANGGA SINAGA (30/30 => 100)
  { studentId: 'usr-pd-3134517215', correctCount: 30, score: 100 }, // VIII-8 - SAYDINA UMAR LUBIS (30/30 => 100)
  // Siswa VIII-1 s/d VIII-8 yang belum ada nilai pada rekap PDF => nilai resmi 100 (sesuai instruksi admin)
  { studentId: 'usr-pd-0135064123', correctCount: 30, score: 100 }, // VIII-2 - JE FRIMAN ZALUKHU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3136876992', correctCount: 30, score: 100 }, // VIII-2 - MARIA VALENTICIA M. SIPAHUTAR (Auto 100 => 30/30)
  { studentId: 'usr-pd-3125424025', correctCount: 30, score: 100 }, // VIII-2 - NAFISHA EWIFA DAMANIK (Auto 100 => 30/30)
  { studentId: 'usr-pd-260802023', correctCount: 30, score: 100 }, // VIII-2 - RIAN PERKASA BUTAR-BUTAR (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132013283', correctCount: 30, score: 100 }, // VIII-2 - THEOPILUS NATHANAEL L. TOBING (Auto 100 => 30/30)
  { studentId: 'usr-pd-3139183864', correctCount: 30, score: 100 }, // VIII-2 - WILLIAM EFENDY HUTAJULU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3124072199', correctCount: 30, score: 100 }, // VIII-2 - YUSUF ANUGRAH PRATAMA (Auto 100 => 30/30)
  { studentId: 'usr-pd-regina-viii2-034', correctCount: 30, score: 100 }, // VIII-2 - REGINA ELISABETH SITORUS (Auto 100 => 30/30)
  { studentId: 'usr-pd-0135402280', correctCount: 30, score: 100 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (Auto 100 => 30/30)
  { studentId: 'usr-pd-3134550239', correctCount: 30, score: 100 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (Auto 100 => 30/30)
  { studentId: 'usr-pd-0132600862', correctCount: 30, score: 100 }, // VIII-3 - BRYAN SEBASTIANO SIMANUNGKALIT (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132469001', correctCount: 30, score: 100 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (Auto 100 => 30/30)
  { studentId: 'usr-pd-0142165191', correctCount: 30, score: 100 }, // VIII-3 - FAISAL PANGGABEAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-3137050768', correctCount: 30, score: 100 }, // VIII-3 - KEZIA ZALUKHU (Auto 100 => 30/30)
  { studentId: 'usr-pd-0135413170', correctCount: 30, score: 100 }, // VIII-3 - MIKAEL TARIHORAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-3124765245', correctCount: 30, score: 100 }, // VIII-3 - SATI WARUHU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3134073514', correctCount: 30, score: 100 }, // VIII-3 - YOSEFINA FEBRIYANTI SIMAMORA (Auto 100 => 30/30)
  { studentId: 'usr-pd-260804005', correctCount: 30, score: 100 }, // VIII-4 - ATIQAH NUR'AINI (Auto 100 => 30/30)
  { studentId: 'usr-pd-0137880904', correctCount: 30, score: 100 }, // VIII-4 - CLARISA BELFA HUTABARAT (Auto 100 => 30/30)
  { studentId: 'usr-pd-3136627818', correctCount: 30, score: 100 }, // VIII-4 - DIRMAN MENDROFA (Auto 100 => 30/30)
  { studentId: 'usr-pd-3125655237', correctCount: 30, score: 100 }, // VIII-4 - FANLUSI ZEBUA (Auto 100 => 30/30)
  { studentId: 'usr-pd-0133860094', correctCount: 30, score: 100 }, // VIII-4 - TABITHA ELIZABETH M. OMPUSUNGGU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3134404341', correctCount: 30, score: 100 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-0121568484', correctCount: 30, score: 100 }, // VIII-5 - CHRISTIAN SIHOMBING (Auto 100 => 30/30)
  { studentId: 'usr-pd-3139922093', correctCount: 30, score: 100 }, // VIII-5 - FIRDAUS WARUWU (Auto 100 => 30/30)
  { studentId: 'usr-pd-0135256184', correctCount: 30, score: 100 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-3139665914', correctCount: 30, score: 100 }, // VIII-5 - GILBERT JANRIANO HUTABARAT (Auto 100 => 30/30)
  { studentId: 'usr-pd-0123259484', correctCount: 30, score: 100 }, // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-0126833147', correctCount: 30, score: 100 }, // VIII-5 - MULAK RAJA NAINGGOLAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-0126917193', correctCount: 30, score: 100 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-0137580888', correctCount: 30, score: 100 }, // VIII-5 - ROSWITA LASE (Auto 100 => 30/30)
  { studentId: 'usr-pd-0132713402', correctCount: 30, score: 100 }, // VIII-5 - SEBASTIAN FRIZT MANALU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3139475855', correctCount: 30, score: 100 }, // VIII-5 - TASYA TANJUNG (Auto 100 => 30/30)
  { studentId: 'usr-pd-0122870876', correctCount: 30, score: 100 }, // VIII-5 - ANGELLISA NAFKANIA (Auto 100 => 30/30)
  { studentId: 'usr-pd-3124512409', correctCount: 30, score: 100 }, // VIII-6 - ADLYANSYAH (Auto 100 => 30/30)
  { studentId: 'usr-pd-3128410978', correctCount: 30, score: 100 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (Auto 100 => 30/30)
  { studentId: 'usr-pd-3134165041', correctCount: 30, score: 100 }, // VIII-6 - ASRAF ALWI SIMBOLON (Auto 100 => 30/30)
  { studentId: 'usr-pd-3121180912', correctCount: 30, score: 100 }, // VIII-6 - AYU NATZARI SIRINGORINGO (Auto 100 => 30/30)
  { studentId: 'usr-pd-0139524906', correctCount: 30, score: 100 }, // VIII-6 - CANTIKA ZAHARA PUTRI (Auto 100 => 30/30)
  { studentId: 'usr-pd-3131845839', correctCount: 30, score: 100 }, // VIII-6 - CELSYA FEBRIANTI LASE (Auto 100 => 30/30)
  { studentId: 'usr-pd-0137433555', correctCount: 30, score: 100 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-3122877105', correctCount: 30, score: 100 }, // VIII-6 - RAFNA SRI RAHAYU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3133357920', correctCount: 30, score: 100 }, // VIII-6 - SALSA ALENSYAH (Auto 100 => 30/30)
  { studentId: 'usr-pd-3120556508', correctCount: 30, score: 100 }, // VIII-6 - ZASKIYANDY (Auto 100 => 30/30)
  { studentId: 'usr-pd-0131405752', correctCount: 30, score: 100 }, // VIII-7 - ABDUL QHALIQ PASARIBU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132782111', correctCount: 30, score: 100 }, // VIII-7 - ASTARI HUTAURUK (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132152888', correctCount: 30, score: 100 }, // VIII-7 - NASRAN PARGAULAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-0115342887', correctCount: 30, score: 100 }, // VIII-7 - NOVI ANGGRAINI (Auto 100 => 30/30)
  { studentId: 'usr-pd-3139098728', correctCount: 30, score: 100 }, // VIII-7 - RAHMANSYAH LAOLI (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132028199', correctCount: 30, score: 100 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (Auto 100 => 30/30)
  { studentId: 'usr-pd-3135779583', correctCount: 30, score: 100 }, // VIII-8 - DAMAR ULANSAH TANJUNG (Auto 100 => 30/30)
  { studentId: 'usr-pd-3132821635', correctCount: 30, score: 100 }, // VIII-8 - DIKA NATHAYU BATE'E (Auto 100 => 30/30)
  { studentId: 'usr-pd-0136831651', correctCount: 30, score: 100 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (Auto 100 => 30/30)
  { studentId: 'usr-pd-3138200923', correctCount: 30, score: 100 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (Auto 100 => 30/30)
  { studentId: 'usr-pd-0131195483', correctCount: 30, score: 100 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (Auto 100 => 30/30)
  { studentId: 'usr-pd-3124869998', correctCount: 30, score: 100 }, // VIII-8 - RAGIL TRI AFFANDI HULU (Auto 100 => 30/30)
  { studentId: 'usr-pd-3127027676', correctCount: 30, score: 100 }, // VIII-8 - RENDI ADAMSYAH BUGIS (Auto 100 => 30/30)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_PJOK_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const PJOK_VIII_IMPORTED_SCORES: PjokViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const PJOK_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PJOK_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPjokViiiSessions(examDateFallback = '2026-12-10'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PJOK_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 30;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${PJOK_VIII_EXAM_ID}`,
      examId: PJOK_VIII_EXAM_ID,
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
      attendanceNotes: `Nilai resmi PJOK Kelas VIII (Benar ${correctCount}/30)`,
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: `Nilai Resmi PJOK VIII (${correctCount}/30)`,
    });
  }

  return sessions;
}

export function buildImportedPjokViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'PJOK (Pendidikan Jasmani & Olahraga)',
    code: PJOK_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - PJOK (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '10 Des 2026',
    violationsCount: 0,
  };
}
