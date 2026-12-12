// Imported official Informatika Kelas VIII scores from PAS Google Form PDF (190 entries) + paper lists (VIII-4..8 35 + VIII-3 photo 9 + VIII-2 photo 6 = 50)
// Scores are on 0-100 scale with 40 questions.
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface TikViiiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const TIK_VIII_EXAM_ID = 'pas-draft-h5-tik-viii';

const RAW_TIK_VIII_IMPORTED_SCORES: TikViiiScoreEntry[] = [
  { studentId: 'usr-pd-3122962585', correctCount: 30, score: 75 }, // VIII-1 - ADANTA SHINE HUTAPEA (30/40 = 75)
  { studentId: 'usr-pd-3133459805', correctCount: 32, score: 80 }, // VIII-1 - ALVIN RAMON HUTAURUK (32/40 = 80)
  { studentId: 'usr-pd-0133220691', correctCount: 40, score: 100 }, // VIII-1 - ALYSSA HANNA PASKALIA NABABAN (40/40 = 100)
  { studentId: 'usr-pd-3139627670', correctCount: 25, score: 62.5 }, // VIII-1 - ANGGA PUTRA JAYA HULU (25/40 = 62.5)
  { studentId: 'usr-pd-0137226051', correctCount: 40, score: 100 }, // VIII-1 - ARYA YEHEZKIEL LUBIS (40/40 = 100)
  { studentId: 'usr-pd-0136160121', correctCount: 37, score: 92.5 }, // VIII-1 - DAVID BRILLIANT SIMORANGKIR (37/40 = 92.5)
  { studentId: 'usr-pd-0126009222', correctCount: 35, score: 87.5 }, // VIII-1 - DEA ANGGREINI HAREFA (35/40 = 87.5)
  { studentId: 'usr-pd-0128148482', correctCount: 33, score: 82.5 }, // VIII-1 - DESTINAWATI SITOHANG (33/40 = 82.5)
  { studentId: 'usr-pd-0139799975', correctCount: 35, score: 87.5 }, // VIII-1 - FELICIA PRITALIA TELAUMBANUA (35/40 = 87.5)
  { studentId: 'usr-pd-0135078220', correctCount: 39, score: 97.5 }, // VIII-1 - FELIX NATHAN SITORUS (39/40 = 97.5)
  { studentId: 'usr-pd-0132908208', correctCount: 35, score: 87.5 }, // VIII-1 - FERDINAN CASIUS HUTABARAT (35/40 = 87.5)
  { studentId: 'usr-pd-0135191924', correctCount: 30, score: 75 }, // VIII-1 - FIORENZA ENGRASIA HUTABARAT (30/40 = 75)
  { studentId: 'usr-pd-0132071110', correctCount: 35, score: 87.5 }, // VIII-1 - FRITZ EVER H. SITANGGANG (35/40 = 87.5)
  { studentId: 'usr-pd-0138576875', correctCount: 33, score: 82.5 }, // VIII-1 - GAVRIEL SAMY ZWAGERY TARIGAN (33/40 = 82.5)
  { studentId: 'usr-pd-3136069481', correctCount: 37, score: 92.5 }, // VIII-1 - HAIRUL ANWAR PANDIANGAN (37/40 = 92.5)
  { studentId: 'usr-pd-3131058275', correctCount: 38, score: 95 }, // VIII-1 - HOMICHA ROLINA SHINE SARUKSUK (38/40 = 95)
  { studentId: 'usr-pd-0137975833', correctCount: 38, score: 95 }, // VIII-1 - ISHAK PRATAMA SIHOTANG (38/40 = 95)
  { studentId: 'usr-pd-3135205391', correctCount: 35, score: 87.5 }, // VIII-1 - JOIQUIN RAHEL DORNAULI NABABAN (35/40 = 87.5)
  { studentId: 'usr-pd-0137557379', correctCount: 38, score: 95 }, // VIII-1 - KEVIN RICH LUMBAN GAOL (38/40 = 95)
  { studentId: 'usr-pd-0125090167', correctCount: 36, score: 90 }, // VIII-1 - KYERO HAPOSAN SITANGGANG (36/40 = 90)
  { studentId: 'usr-pd-3136040236', correctCount: 36, score: 90 }, // VIII-1 - MATTHEW FAZIO TARIGAN (36/40 = 90)
  { studentId: 'usr-pd-260801024', correctCount: 39, score: 97.5 }, // VIII-1 - NAFISHA EWIFA DAMANIK (39/40 = 97.5)
  { studentId: 'usr-pd-0132607330', correctCount: 39, score: 97.5 }, // VIII-1 - PANGERAN ARTHUR WIJAYA (39/40 = 97.5)
  { studentId: 'usr-pd-0135742504', correctCount: 34, score: 85 }, // VIII-1 - SEREPHIN MARGARETHA F. SILABAN (34/40 = 85)
  { studentId: 'usr-pd-3137078860', correctCount: 38, score: 95 }, // VIII-1 - STEVANI SARAGI (38/40 = 95)
  { studentId: 'usr-pd-0136535723', correctCount: 23, score: 57.5 }, // VIII-1 - VIONA ANASTASYA SIMANJUNTAK (23/40 = 57.5)
  { studentId: 'usr-pd-3131654946', correctCount: 35, score: 87.5 }, // VIII-1 - WELLDO SMART D. TAMBUNAN (35/40 = 87.5)
  { studentId: 'usr-pd-3136134319', correctCount: 29, score: 72.5 }, // VIII-2 - ABRAHAM GUNAWAN PAMUNGKAS (29/40 = 72.5)
  { studentId: 'usr-pd-0138487845', correctCount: 27, score: 67.5 }, // VIII-2 - ADELLA FELISHA TARIGAN (27/40 = 67.5)
  { studentId: 'usr-pd-0138399363', correctCount: 32, score: 80 }, // VIII-2 - ADITIA PANDIANGAN (32/40 = 80)
  { studentId: 'usr-pd-3135171525', correctCount: 21, score: 52.5 }, // VIII-2 - CAHAYA PERTIWI SITORUS (21/40 = 52.5)
  { studentId: 'usr-pd-0125043595', correctCount: 30, score: 75 }, // VIII-2 - CLEODORA ELYSIA LOMBOE (30/40 = 75)
  { studentId: 'usr-pd-0134058164', correctCount: 30, score: 75 }, // VIII-2 - DAVID ALTA GOLD S. PANDIANGAN (30/40 = 75)
  { studentId: 'usr-pd-3132874842', correctCount: 26, score: 65 }, // VIII-2 - ERSYA FITRI (26/40 = 65)
  { studentId: 'usr-pd-0137642305', correctCount: 34, score: 85 }, // VIII-2 - FELICIA YOTHA A. SIALLAGAN (34/40 = 85)
  { studentId: 'usr-pd-0139803944', correctCount: 29, score: 72.5 }, // VIII-2 - KEANO ALVARDOTA MANALU (29/40 = 72.5)
  { studentId: 'usr-pd-3135934731', correctCount: 38, score: 95 }, // VIII-2 - LIONEL ELVARO SIMANGUNSONG (38/40 = 95)
  { studentId: 'usr-pd-3138853305', correctCount: 33, score: 82.5 }, // VIII-2 - LUISA ANGGELINA SEVENIA SINAGA (33/40 = 82.5)
  { studentId: 'usr-pd-3131394225', correctCount: 19, score: 47.5 }, // VIII-2 - MEI KEZIA ZAI (19/40 = 47.5)
  { studentId: 'usr-pd-3131190652', correctCount: 25, score: 62.5 }, // VIII-2 - MEILISA ZAHRA SIREGAR (25/40 = 62.5)
  { studentId: 'usr-pd-3134444290', correctCount: 26, score: 65 }, // VIII-2 - MUSLIMAH WAROHMAH SIREGAR (26/40 = 65)
  { studentId: 'usr-pd-0132893288', correctCount: 29, score: 72.5 }, // VIII-2 - NADIN ANGGINA LEILANI (29/40 = 72.5)
  { studentId: 'usr-pd-3137973719', correctCount: 23, score: 57.5 }, // VIII-2 - NADIYA AZZAHRA SITOMPUL (23/40 = 57.5)
  { studentId: 'usr-pd-3138838933', correctCount: 34, score: 85 }, // VIII-2 - NATASYA MEILITA LUMBANTOBING (34/40 = 85)
  { studentId: 'usr-pd-0111235049', correctCount: 21, score: 52.5 }, // VIII-2 - OKTANIA PUTRI FELIA (21/40 = 52.5)
  { studentId: 'usr-pd-0137101564', correctCount: 39, score: 97.5 }, // VIII-2 - PASKAH SHINE JUAN HUTABARAT (39/40 = 97.5)
  { studentId: 'usr-pd-0134722870', correctCount: 26, score: 65 }, // VIII-2 - RIBKA ARTALYA SIMANULLANG (26/40 = 65)
  { studentId: 'usr-pd-3137626562', correctCount: 30, score: 75 }, // VIII-2 - RINA KRISTINA PASARIBU (30/40 = 75)
  { studentId: 'usr-pd-0131328156', correctCount: 40, score: 100 }, // VIII-2 - SANDY MICHAEL TAMPUBOLON (40/40 = 100)
  { studentId: 'usr-pd-0132103413', correctCount: 28, score: 70 }, // VIII-2 - SYAHRIANI NAIBAHO (28/40 = 70)
  { studentId: 'usr-pd-3135138813', correctCount: 32, score: 80 }, // VIII-2 - WINNER SUSENO PASARIBU (32/40 = 80)
  { studentId: 'usr-pd-0137047144', correctCount: 40, score: 100 }, // VIII-2 - ZEVANDRO PRASATIA SITEPU (40/40 = 100)
  { studentId: 'usr-pd-0135402280', correctCount: 31, score: 77.5 }, // VIII-3 - ANGLO HEZRON H. TUMANGGOR (31/40 = 77.5)
  { studentId: 'usr-pd-0136925579', correctCount: 37, score: 92.5 }, // VIII-3 - ASKANA SAKHI W. PANGGABEAN (37/40 = 92.5)
  { studentId: 'usr-pd-0122951747', correctCount: 35, score: 87.5 }, // VIII-3 - AURELITA PANGGABEAN (35/40 = 87.5)
  { studentId: 'usr-pd-3132556451', correctCount: 33, score: 82.5 }, // VIII-3 - CATERINA AGAVE SITUMORANG (33/40 = 82.5)
  { studentId: 'usr-pd-0132763195', correctCount: 37, score: 92.5 }, // VIII-3 - DEANDRA JESICA PURBA (37/40 = 92.5)
  { studentId: 'usr-pd-3132061708', correctCount: 31, score: 77.5 }, // VIII-3 - DENDY TULUS A. SIMANJUNTAK (31/40 = 77.5)
  { studentId: 'usr-pd-3137247070', correctCount: 39, score: 97.5 }, // VIII-3 - DIAN KURNIAWAN LASE (39/40 = 97.5)
  { studentId: 'usr-pd-0133424803', correctCount: 29, score: 72.5 }, // VIII-3 - FRIKY SAMUEL SILABAN (29/40 = 72.5)
  { studentId: 'usr-pd-0136737684', correctCount: 29, score: 72.5 }, // VIII-3 - GRACE AMELIA HUTASOIT (29/40 = 72.5)
  { studentId: 'usr-pd-0138705360', correctCount: 35, score: 87.5 }, // VIII-3 - HANNA MUTIARA CINTA (35/40 = 87.5)
  { studentId: 'usr-pd-0138392608', correctCount: 36, score: 90 }, // VIII-3 - HELEN JOVITA HALOHO (36/40 = 90)
  { studentId: 'usr-pd-3137792872', correctCount: 27, score: 67.5 }, // VIII-3 - ICHMA PRATIWI RAMADHAN (27/40 = 67.5)
  { studentId: 'usr-pd-3123718776', correctCount: 28, score: 70 }, // VIII-3 - IREN ASSAFIYAH KOTO (28/40 = 70)
  { studentId: 'usr-pd-0138772575', correctCount: 35, score: 87.5 }, // VIII-3 - ISWARA BAZATOGU NDAHA (35/40 = 87.5)
  { studentId: 'usr-pd-3134668791', correctCount: 40, score: 100 }, // VIII-3 - JEREMIAH MARQUES SAMOSIR (40/40 = 100)
  { studentId: 'usr-pd-3134899091', correctCount: 29, score: 72.5 }, // VIII-3 - JUITA SITOMPUL (29/40 = 72.5)
  { studentId: 'usr-pd-3136695513', correctCount: 28, score: 70 }, // VIII-3 - NADIRA RAMADHANI (28/40 = 70)
  { studentId: 'usr-pd-3139242306', correctCount: 33, score: 82.5 }, // VIII-3 - NAFISAH AFRIANI PANGGABEAN (33/40 = 82.5)
  { studentId: 'usr-pd-0138152017', correctCount: 38, score: 95 }, // VIII-3 - NICHOLAS RAJOKI APRILYO MANALU (38/40 = 95)
  { studentId: 'usr-pd-0137517376', correctCount: 29, score: 72.5 }, // VIII-3 - TIOMIRNA PASARIBU (29/40 = 72.5)
  { studentId: 'usr-pd-0123516470', correctCount: 39, score: 97.5 }, // VIII-3 - TRISTAN FERNANDEZ SIPAHUTAR (39/40 = 97.5)
  { studentId: 'usr-pd-0128891536', correctCount: 33, score: 82.5 }, // VIII-3 - VANESSA PUTRI SITINJAK (33/40 = 82.5)
  { studentId: 'usr-pd-3133902934', correctCount: 35, score: 87.5 }, // VIII-3 - VIRA ANANDA MULIA (35/40 = 87.5)
  { studentId: 'usr-pd-0137552309', correctCount: 21, score: 52.5 }, // VIII-4 - ABISYAH RAMADHAN (21/40 = 52.5)
  { studentId: 'usr-pd-3137618845', correctCount: 30, score: 75 }, // VIII-4 - AMANDA CHIRISTIAN TAMBUNAN (30/40 = 75)
  { studentId: 'usr-pd-0133551168', correctCount: 32, score: 80 }, // VIII-4 - ANGGITA RONAULI TAMPUBOLON (32/40 = 80)
  { studentId: 'usr-pd-3139091379', correctCount: 30, score: 75 }, // VIII-4 - ARNOBEL SULUNG P. LUMBAN TOBING (30/40 = 75)
  { studentId: 'usr-pd-0123492902', correctCount: 35, score: 87.5 }, // VIII-4 - BELLA SAHARA (35/40 = 87.5)
  { studentId: 'usr-pd-0139619479', correctCount: 27, score: 67.5 }, // VIII-4 - CHRISTOPER ALVARO SIMATUPANG (27/40 = 67.5)
  { studentId: 'usr-pd-0136621184', correctCount: 30, score: 75 }, // VIII-4 - CLARA CRISTINE SIRAGAR (30/40 = 75)
  { studentId: 'usr-pd-0123675633', correctCount: 34, score: 85 }, // VIII-4 - DIAN KASIH NATALIA WARUWU (34/40 = 85)
  { studentId: 'usr-pd-3138196882', correctCount: 30, score: 75 }, // VIII-4 - DIPTA PRANAJA (30/40 = 75)
  { studentId: 'usr-pd-0137603538', correctCount: 25, score: 62.5 }, // VIII-4 - FELIX BENEDICT HUTABARAT (25/40 = 62.5)
  { studentId: 'usr-pd-3136487170', correctCount: 35, score: 87.5 }, // VIII-4 - FRIDA ANNYSA RYNTINA L. TOBING (35/40 = 87.5)
  { studentId: 'usr-pd-3137761177', correctCount: 38, score: 95 }, // VIII-4 - IMANUEL SIHALOHO (38/40 = 95)
  { studentId: 'usr-pd-3139344031', correctCount: 37, score: 92.5 }, // VIII-4 - JESEN LYONEL SIMANJUNTAK (37/40 = 92.5)
  { studentId: 'usr-pd-3126693510', correctCount: 34, score: 85 }, // VIII-4 - JESSICA GRACIA MANORA PANGGABEAN (34/40 = 85)
  { studentId: 'usr-pd-3131829709', correctCount: 34, score: 85 }, // VIII-4 - KEVIN NATHANAEL ZEBUA (34/40 = 85)
  { studentId: 'usr-pd-3138177529', correctCount: 34, score: 85 }, // VIII-4 - LYONA ELSINTA SIMAMORA (34/40 = 85)
  { studentId: 'usr-pd-0131749352', correctCount: 27, score: 67.5 }, // VIII-4 - MOSES KARIAMA GEA (27/40 = 67.5)
  { studentId: 'usr-pd-3139516222', correctCount: 25, score: 62.5 }, // VIII-4 - PRAWIRA OCTARIZKY SIRAIT (25/40 = 62.5)
  { studentId: 'usr-pd-0122890460', correctCount: 39, score: 97.5 }, // VIII-4 - QHEYLA DWI ROLINA MANIK (39/40 = 97.5)
  { studentId: 'usr-pd-3131182571', correctCount: 33, score: 82.5 }, // VIII-4 - SERGIO HANS A. SIMANJUNTAK (33/40 = 82.5)
  { studentId: 'usr-pd-3127133292', correctCount: 29, score: 72.5 }, // VIII-4 - SHIRREN LOYALTI HAREFA (29/40 = 72.5)
  { studentId: 'usr-pd-3132874985', correctCount: 24, score: 60 }, // VIII-4 - SILVA AYU NINGRUM SITUMORANG (24/40 = 60)
  { studentId: 'usr-pd-0137666361', correctCount: 33, score: 82.5 }, // VIII-4 - TRISTAN ADAM TARIHORAN (33/40 = 82.5)
  { studentId: 'usr-pd-3136670574', correctCount: 35, score: 87.5 }, // VIII-4 - VIA NUR AINI BASAH TAMBUNAN (35/40 = 87.5)
  { studentId: 'usr-pd-0131712022', correctCount: 31, score: 77.5 }, // VIII-4 - XAVIER ARYADITO LUMBAN TOBING (31/40 = 77.5)
  { studentId: 'usr-pd-3137292570', correctCount: 35, score: 87.5 }, // VIII-4 - ZEFANYA EVANGELISTA SIHOMBING (35/40 = 87.5)
  { studentId: 'usr-pd-3134298463', correctCount: 19, score: 47.5 }, // VIII-5 - AUWIRA SASKYA LASE (19/40 = 47.5)
  { studentId: 'usr-pd-3131252306', correctCount: 18, score: 45 }, // VIII-5 - BENING ADIFA ZAHRA (18/40 = 45)
  { studentId: 'usr-pd-3117103315', correctCount: 20, score: 50 }, // VIII-5 - CRISTIAN ALEXARDO SIMAMORA (20/40 = 50)
  { studentId: 'usr-pd-3133367063', correctCount: 38, score: 95 }, // VIII-5 - GRETHA MEILANI LIMBONG (38/40 = 95)
  { studentId: 'usr-pd-0139649678', correctCount: 30, score: 75 }, // VIII-5 - MARETHA FILAWINA SIMATUPANG (30/40 = 75)
  { studentId: 'usr-pd-3130162452', correctCount: 16, score: 40 }, // VIII-5 - MUHAMMAD NASRI MENDROFA (16/40 = 40)
  { studentId: 'usr-pd-3131848362', correctCount: 34, score: 85 }, // VIII-5 - NURIN AZRIYAH TANJUNG (34/40 = 85)
  { studentId: 'usr-pd-0136555370', correctCount: 18, score: 45 }, // VIII-5 - NURUL FATIMAH AZZAHRA (18/40 = 45)
  { studentId: 'usr-pd-0129315233', correctCount: 24, score: 60 }, // VIII-5 - OFEL STEFANUS RAJAGUKGUK (24/40 = 60)
  { studentId: 'usr-pd-3136135858', correctCount: 19, score: 47.5 }, // VIII-5 - PUTRI SYAKHILA (19/40 = 47.5)
  { studentId: 'usr-pd-3131377186', correctCount: 24, score: 60 }, // VIII-5 - SALWA GUSTIA SARI SIMANUNGKALIT (24/40 = 60)
  { studentId: 'usr-pd-0137695194', correctCount: 20, score: 50 }, // VIII-5 - SEPTIAN SAMUEL HUTABARAT (20/40 = 50)
  { studentId: 'usr-pd-3126547807', correctCount: 27, score: 67.5 }, // VIII-5 - SUCI ANUGRAH LASE (27/40 = 67.5)
  { studentId: 'usr-pd-3139669013', correctCount: 37, score: 92.5 }, // VIII-5 - SYAFA AZZALIYAH HARAHAP (37/40 = 92.5)
  { studentId: 'usr-pd-3131666133', correctCount: 25, score: 62.5 }, // VIII-5 - WAHYUDI ISKANDAR LUBIS (25/40 = 62.5)
  { studentId: 'usr-pd-3103160737', correctCount: 34, score: 85 }, // VIII-5 - YUSMAN WARUHU (34/40 = 85)
  { studentId: 'usr-pd-3132781413', correctCount: 19, score: 47.5 }, // VIII-6 - ABIDZAL RAMADHAN LUBIS (19/40 = 47.5)
  { studentId: 'usr-pd-3139986865', correctCount: 25, score: 62.5 }, // VIII-6 - ANNISA PUTRI GEA (25/40 = 62.5)
  { studentId: 'usr-pd-3139585817', correctCount: 21, score: 52.5 }, // VIII-6 - AZZAM FAHMI HUTAGALUNG (21/40 = 52.5)
  { studentId: 'usr-pd-0112206502', correctCount: 20, score: 50 }, // VIII-6 - CLARISA APRILIA PUTRI ZENDRATO (20/40 = 50)
  { studentId: 'usr-pd-0139968441', correctCount: 25, score: 62.5 }, // VIII-6 - DENNIS ALVARO SINAMBELA (25/40 = 62.5)
  { studentId: 'usr-pd-3138562827', correctCount: 26, score: 65 }, // VIII-6 - EVAN LUKAS ADRIEL S (26/40 = 65)
  { studentId: 'usr-pd-0136158376', correctCount: 26, score: 65 }, // VIII-6 - FELECIA IVANA BANGUN (26/40 = 65)
  { studentId: 'usr-pd-3136715482', correctCount: 26, score: 65 }, // VIII-6 - ISMAIDA FITRI KAMILA PASARIBU (26/40 = 65)
  { studentId: 'usr-pd-3133783333', correctCount: 31, score: 77.5 }, // VIII-6 - JEHAN AFIQAH TARIHORAN (31/40 = 77.5)
  { studentId: 'usr-pd-0124290245', correctCount: 29, score: 72.5 }, // VIII-6 - KELVIN RODO BLESSY HUTABARAT (29/40 = 72.5)
  { studentId: 'usr-pd-0137033243', correctCount: 30, score: 75 }, // VIII-6 - KENIEL JOHAN HASIHOLAN HUTAGALUNG (30/40 = 75)
  { studentId: 'usr-pd-0136268093', correctCount: 27, score: 67.5 }, // VIII-6 - MIKAEL SIHOTANG (27/40 = 67.5)
  { studentId: 'usr-pd-3137912504', correctCount: 31, score: 77.5 }, // VIII-6 - NATHAN HUTAGALUNG (31/40 = 77.5)
  { studentId: 'usr-pd-3131392999', correctCount: 22, score: 55 }, // VIII-6 - FAHJRI SAPUTRA KOTO (22/40 = 55)
  { studentId: 'usr-pd-3138866485', correctCount: 25, score: 62.5 }, // VIII-6 - RADITYA NAUFAL RAHMAN HANDOKO (25/40 = 62.5)
  { studentId: 'usr-pd-3139729953', correctCount: 27, score: 67.5 }, // VIII-6 - RAIHAN THEO PRATAMA (27/40 = 67.5)
  { studentId: 'usr-pd-3128037304', correctCount: 24, score: 60 }, // VIII-6 - REYHAN ARGANTA PERANGIN ANGIN (24/40 = 60)
  { studentId: 'usr-pd-3131945395', correctCount: 21, score: 52.5 }, // VIII-6 - REYHAN EFENDI (21/40 = 52.5)
  { studentId: 'usr-pd-3135970257', correctCount: 37, score: 92.5 }, // VIII-6 - RISKANIA ISABEL SIMANGUNSONG (37/40 = 92.5)
  { studentId: 'usr-pd-3139728818', correctCount: 16, score: 40 }, // VIII-6 - SUCI MARITO LASE (16/40 = 40)
  { studentId: 'usr-pd-3130232296', correctCount: 27, score: 67.5 }, // VIII-6 - VIKI ARYA PANJAITAN (27/40 = 67.5)
  { studentId: 'usr-pd-3132561359', correctCount: 20, score: 50 }, // VIII-6 - ZAHRA AMALIA HASIBUAN (20/40 = 50)
  { studentId: 'usr-pd-3132408730', correctCount: 26, score: 65 }, // VIII-7 - AFIQAH ZAHRA KHAIRUNISA (26/40 = 65)
  { studentId: 'usr-pd-0137676544', correctCount: 14, score: 35 }, // VIII-7 - APRIANI RONIKA NABABAN (14/40 = 35)
  { studentId: 'usr-pd-0122759142', correctCount: 22, score: 55 }, // VIII-7 - ARINI FITRI SIREGAR (22/40 = 55)
  { studentId: 'usr-pd-0138234653', correctCount: 29, score: 72.5 }, // VIII-7 - DIMASYA BERKAT NAZARA (29/40 = 72.5)
  { studentId: 'usr-pd-3138654054', correctCount: 25, score: 62.5 }, // VIII-7 - DITO ELI ZAMILI (25/40 = 62.5)
  { studentId: 'usr-pd-0137383230', correctCount: 34, score: 85 }, // VIII-7 - FRINKA JEPRIANI SIREGAR SIAGIAN (34/40 = 85)
  { studentId: 'usr-pd-3133861264', correctCount: 34, score: 85 }, // VIII-7 - IMMANUEL JETHRO SIMANJUNTAK (34/40 = 85)
  { studentId: 'usr-pd-3135585153', correctCount: 26, score: 65 }, // VIII-7 - KELVIN PATRIA NEGARA SITUMORANG (26/40 = 65)
  { studentId: 'usr-pd-3136497510', correctCount: 18, score: 45 }, // VIII-7 - KIARA AURELIA ZAHRA (18/40 = 45)
  { studentId: 'usr-pd-0131640114', correctCount: 17, score: 42.5 }, // VIII-7 - LUKAS F.A.N HUTAURUK (17/40 = 42.5)
  { studentId: 'usr-pd-0134466977', correctCount: 27, score: 67.5 }, // VIII-7 - MARIA BRIGITA HARAHAP (27/40 = 67.5)
  { studentId: 'usr-pd-0132123286', correctCount: 31, score: 77.5 }, // VIII-7 - MIREYLDA FEBRIANY SIMANJUNTAK (31/40 = 77.5)
  { studentId: 'usr-pd-3135084790', correctCount: 11, score: 27.5 }, // VIII-7 - MUHAMMAD MAULANA HUTAGALUNG (11/40 = 27.5)
  { studentId: 'usr-pd-3139335071', correctCount: 28, score: 70 }, // VIII-7 - NAFISATUL ILMI (28/40 = 70)
  { studentId: 'usr-pd-3138225488', correctCount: 32, score: 80 }, // VIII-7 - OLIVIA DAMARA SIMATUPANG (32/40 = 80)
  { studentId: 'usr-pd-3131916731', correctCount: 29, score: 72.5 }, // VIII-7 - RAFLI JENIUS GEA (29/40 = 72.5)
  { studentId: 'usr-pd-3139098728', correctCount: 12, score: 30 }, // VIII-7 - RAHMANSYAH LAOLI (12/40 = 30)
  { studentId: 'usr-pd-3131976767', correctCount: 20, score: 50 }, // VIII-7 - RIHEND LEONARD TAMBUNAN (20/40 = 50)
  { studentId: 'usr-pd-3139932283', correctCount: 15, score: 37.5 }, // VIII-7 - SELVIA WAHYUNI WARUWU (15/40 = 37.5)
  { studentId: 'usr-pd-3114661585', correctCount: 29, score: 72.5 }, // VIII-7 - SETIA MURNI GEA (29/40 = 72.5)
  { studentId: 'usr-pd-3139788703', correctCount: 31, score: 77.5 }, // VIII-7 - SONYA CRISTINA (31/40 = 77.5)
  { studentId: 'usr-pd-0134391687', correctCount: 24, score: 60 }, // VIII-7 - SYAKIRA MULYANI SITOMPUL (24/40 = 60)
  { studentId: 'usr-pd-3134436621', correctCount: 11, score: 27.5 }, // VIII-7 - WAHYUDHI MANIK (11/40 = 27.5)
  { studentId: 'usr-pd-0132707926', correctCount: 36, score: 90 }, // VIII-4 - WAVIN SRI PUTRI HALAWA (36/40 = 90)
  { studentId: 'usr-pd-0134949642', correctCount: 17, score: 42.5 }, // VIII-7 - WILSER REYER SITOHANG (17/40 = 42.5)
  { studentId: 'usr-pd-3136188512', correctCount: 24, score: 60 }, // VIII-7 - YEHEZKIEL FIDEL SITOMPUL (24/40 = 60)
  { studentId: 'usr-pd-0139217833', correctCount: 31, score: 77.5 }, // VIII-7 - ZACKY ZEIN PANGGABEAN (31/40 = 77.5)
  { studentId: 'usr-pd-0139434645', correctCount: 27, score: 67.5 }, // VIII-8 - ADARA TIFANNY BR TAMBUMNAN (27/40 = 67.5)
  { studentId: 'usr-pd-0126750766', correctCount: 20, score: 50 }, // VIII-8 - ADE SATRIA TEGUH ZAI (20/40 = 50)
  { studentId: 'usr-pd-3123741708', correctCount: 15, score: 37.5 }, // VIII-8 - ALDY ARDIANSYAH (15/40 = 37.5)
  { studentId: 'usr-pd-3133723630', correctCount: 29, score: 72.5 }, // VIII-8 - ANGELINA KASTU PRITA DESRIATI PURBA (29/40 = 72.5)
  { studentId: 'usr-pd-0129052666', correctCount: 37, score: 92.5 }, // VIII-8 - ASRIDO PANGGABEAN (37/40 = 92.5)
  { studentId: 'usr-pd-3137605431', correctCount: 29, score: 72.5 }, // VIII-8 - AURELIA HASNA (29/40 = 72.5)
  { studentId: 'usr-pd-0133817722', correctCount: 15, score: 37.5 }, // VIII-8 - BAYU ADITIA (15/40 = 37.5)
  { studentId: 'usr-pd-3133647714', correctCount: 24, score: 60 }, // VIII-8 - DISYA RAHMADANI POHAN (24/40 = 60)
  { studentId: 'usr-pd-3139383642', correctCount: 27, score: 67.5 }, // VIII-8 - DIVA ZASKIA SIREGAR (27/40 = 67.5)
  { studentId: 'usr-pd-3133923609', correctCount: 30, score: 75 }, // VIII-8 - DWI MARWAH RAHMADANI PASARIBU (30/40 = 75)
  { studentId: 'usr-pd-3136817558', correctCount: 18, score: 45 }, // VIII-8 - FAUZAN AMRI (18/40 = 45)
  { studentId: 'usr-pd-3131102687', correctCount: 27, score: 67.5 }, // VIII-8 - FAZRI REZKY ZEBUA (27/40 = 67.5)
  { studentId: 'usr-pd-3134029952', correctCount: 29, score: 72.5 }, // VIII-8 - FIRMAN RONANDES LAHAGU (29/40 = 72.5)
  { studentId: 'usr-pd-3135624739', correctCount: 22, score: 55 }, // VIII-8 - GITA MELATI SIBAGARIANG (22/40 = 55)
  { studentId: 'usr-pd-0136831651', correctCount: 20, score: 50 }, // VIII-8 - JANSEN MELANDO SIMANGUNSONG (20/40 = 50)
  { studentId: 'usr-pd-3127988890', correctCount: 30, score: 75 }, // VIII-8 - JENNIFER GISELE MAJORA PANGGABEAN (30/40 = 75)
  { studentId: 'usr-pd-0125051736', correctCount: 22, score: 55 }, // VIII-8 - NATALIA CRISTINE GULTOM (22/40 = 55)
  { studentId: 'usr-pd-3129389981', correctCount: 17, score: 42.5 }, // VIII-8 - NUR AINI PANDIANGAN (17/40 = 42.5)
  { studentId: 'usr-pd-3139715043', correctCount: 40, score: 100 }, // VIII-8 - OSCAR CORNELIUS L. TOBING (40/40 = 100)
  { studentId: 'usr-pd-0133510060', correctCount: 37, score: 92.5 }, // VIII-8 - QORIATUN NISA HASIBUAN (37/40 = 92.5)
  { studentId: 'usr-pd-0131195483', correctCount: 19, score: 47.5 }, // VIII-8 - RAFA HAIQAL SUKRIYANTO PANGGABEAN (19/40 = 47.5)
  { studentId: 'usr-pd-3127027676', correctCount: 11, score: 27.5 }, // VIII-8 - RENDI ADAMSYAH BUGIS (11/40 = 27.5)
  { studentId: 'usr-pd-0133752360', correctCount: 28, score: 70 }, // VIII-8 - SAHWA NINDIA LUCIA (28/40 = 70)
  { studentId: 'usr-pd-0136594549', correctCount: 35, score: 87.5 }, // VIII-8 - SATRIA ERLANGGA SINAGA (35/40 = 87.5)
  { studentId: 'usr-pd-0137880904', correctCount: 32, score: 80 }, // VIII-4 - CLARISA BELFA HUTABARAT (Kertas 80/100)
  { studentId: 'usr-pd-3136627818', correctCount: 27, score: 67.5 }, // VIII-4 - DIRMAN MENDROFA (Kertas 67.5/100)
  { studentId: 'usr-pd-0133860094', correctCount: 35, score: 87.5 }, // VIII-4 - TABITHA ELIZABETH M. OMPUSUNGGU (Kertas 87.5/100)
  { studentId: 'usr-pd-3134404341', correctCount: 19, score: 47.5 }, // VIII-5 - ALFI SYAHRI ZILDJIAN (Kertas 47.5/100)
  { studentId: 'usr-pd-0122870876', correctCount: 16, score: 40 }, // VIII-5 - ANGELLISA NAFKANIA (Kertas 40/100)
  { studentId: 'usr-pd-0121568484', correctCount: 30, score: 75 }, // VIII-5 - CHRISTIAN SIHOMBING (Kertas 75/100)
  { studentId: 'usr-pd-3139922093', correctCount: 26, score: 65 }, // VIII-5 - FIRDAUS WARUWU (Kertas 65/100)
  { studentId: 'usr-pd-0135256184', correctCount: 27, score: 67.5 }, // VIII-5 - FRA EL FEBRIANTO PAKPAHAN (Kertas 67.5/100)
  { studentId: 'usr-pd-3139665914', correctCount: 21, score: 52.5 }, // VIII-5 - GILBERT JANRIANO HUTABARAT (Kertas 52.5/100)
  { studentId: 'usr-pd-0123259484', correctCount: 26, score: 65 }, // VIII-5 - JEHOICHIN JASVER MAXIMUS TARIHORAN (Kertas 65/100)
  { studentId: 'usr-pd-3139474155', correctCount: 27, score: 67.5 }, // VIII-5 - MICHAEL FABRIZIO SARAGI (Kertas 67.5/100)
  { studentId: 'usr-pd-0126833147', correctCount: 26, score: 65 }, // VIII-5 - MULAK RAJA NAINGGOLAN (Kertas 65/100)
  { studentId: 'usr-pd-0126917193', correctCount: 26, score: 65 }, // VIII-5 - NAUFAL RAFIF SIAGIAN (Kertas 65/100)
  { studentId: 'usr-pd-0137580888', correctCount: 28, score: 70 }, // VIII-5 - ROSWITA LASE (Kertas 70/100)
  { studentId: 'usr-pd-0132713402', correctCount: 22, score: 55 }, // VIII-5 - SEBASTIAN FRIZT MANALU (Kertas 55/100)
  { studentId: 'usr-pd-3139475855', correctCount: 19, score: 47.5 }, // VIII-5 - TASYA TANJUNG (Kertas 47.5/100)
  { studentId: 'usr-pd-3124512409', correctCount: 21, score: 52.5 }, // VIII-6 - ADLYANSYAH (Kertas 52.5/100)
  { studentId: 'usr-pd-3128410978', correctCount: 26, score: 65 }, // VIII-6 - ANGGRIA MARANATHA SIMATUPANG (Kertas 65/100)
  { studentId: 'usr-pd-3134165041', correctCount: 16, score: 40 }, // VIII-6 - ASRAF ALWI SIMBOLON (Kertas 40/100)
  { studentId: 'usr-pd-3121180912', correctCount: 32, score: 80 }, // VIII-6 - AYU NATZARI SIRINGORINGO (Kertas 80/100)
  { studentId: 'usr-pd-0139524906', correctCount: 21, score: 52.5 }, // VIII-6 - CANTIKA ZAHARA PUTRI (Kertas 52.5/100)
  { studentId: 'usr-pd-3131845839', correctCount: 36, score: 90 }, // VIII-6 - CELSYA FEBRIANTI LASE (Kertas 90/100)
  { studentId: 'usr-pd-0137433555', correctCount: 24, score: 60 }, // VIII-6 - CHELSI AGUSTINA NAINGGOLAN (Kertas 60/100)
  { studentId: 'usr-pd-3122877105', correctCount: 22, score: 55 }, // VIII-6 - RAFNA SRI RAHAYU (Kertas 55/100)
  { studentId: 'usr-pd-3133357920', correctCount: 24, score: 60 }, // VIII-6 - SALSA ALENSYAH (Kertas 60/100)
  { studentId: 'usr-pd-3120556508', correctCount: 15, score: 37.5 }, // VIII-6 - ZASKIYANDY (Kertas 37.5/100)
  { studentId: 'usr-pd-0131405752', correctCount: 6, score: 15 }, // VIII-7 - ABDUL QHALIQ PASARIBU (Kertas 15/100)
  { studentId: 'usr-pd-3132152888', correctCount: 11, score: 27.5 }, // VIII-7 - NASRAN PARGAULAN (Kertas 27.5/100)
  { studentId: 'usr-pd-3132028199', correctCount: 24, score: 60 }, // VIII-7 - RIZKY PRATAMA SARUMPAET (Kertas 60/100)
  { studentId: 'usr-pd-3135026368', correctCount: 20, score: 50 }, // VIII-7 - SYAFITRI RAMADANI HUTABARAT (Kertas 50/100)
  { studentId: 'usr-pd-3135779583', correctCount: 22, score: 55 }, // VIII-8 - DAMAR ULANSAH TANJUNG (Kertas 55/100)
  { studentId: 'usr-pd-3132821635', correctCount: 16, score: 40 }, // VIII-8 - DIKA NATHAYU BATE'E (Kertas 40/100)
  { studentId: 'usr-pd-3138200923', correctCount: 16, score: 40 }, // VIII-8 - MURYATI OKTAVIA NAIBAHO (Kertas 40/100)
  { studentId: 'usr-pd-3124869998', correctCount: 9, score: 22.5 }, // VIII-8 - RAGIL TRI AFFANDI HULU (Kertas 22.5/100)
  { studentId: 'usr-pd-3134517215', correctCount: 28, score: 70 }, // VIII-8 - SAYDINA UMAR LUBIS (Kertas 70/100)
  { studentId: 'usr-pd-3134550239', correctCount: 24, score: 60 }, // VIII-3 - ARYA KENT PUTRA SIREGAR (Foto Kertas 60/100)
  { studentId: 'usr-pd-0132600862', correctCount: 39, score: 97 }, // VIII-3 - BRYAN SEBASTIANO SIMANUNGKALIT (Foto Kertas 97/100)
  { studentId: 'usr-pd-3132469001', correctCount: 34, score: 85 }, // VIII-3 - DICKY PRANATHA SIMATUPANG (Foto Kertas 85/100)
  { studentId: 'usr-pd-0142165191', correctCount: 27, score: 67 }, // VIII-3 - FAISAL PANGGABEAN (Foto Kertas 67/100)
  { studentId: 'usr-pd-3137050768', correctCount: 35, score: 87 }, // VIII-3 - KEZIA ZALUKHU (Foto Kertas 87/100)
  { studentId: 'usr-pd-0135413170', correctCount: 37, score: 92 }, // VIII-3 - MIKAEL TARIHORAN (Foto Kertas 92/100)
  { studentId: 'usr-pd-3124765245', correctCount: 39, score: 97 }, // VIII-3 - SATI WARUHU (Foto Kertas 97/100)
  { studentId: 'usr-pd-3139808887', correctCount: 38, score: 95 }, // VIII-3 - THEO JANIZIO HUTABARAT (Foto Kertas 95/100)
  { studentId: 'usr-pd-3134073514', correctCount: 29, score: 72 }, // VIII-3 - YOSEFINA FEBRIYANTI SIMAMORA (Foto Kertas 72/100)
  { studentId: 'usr-pd-0135064123', correctCount: 29, score: 72 }, // VIII-2 - JE FRIMAN ZALUKHU (Foto Kertas 72/100)
  { studentId: 'usr-pd-3136876992', correctCount: 24, score: 60 }, // VIII-2 - MARIA VALENTICIA M. SIPAHUTAR (Foto Kertas 60/100)
  { studentId: 'usr-pd-3132013283', correctCount: 37, score: 92 }, // VIII-2 - THEOPILUS NATHANAEL L. TOBING (Foto Kertas 92/100)
  { studentId: 'usr-pd-3139183864', correctCount: 33, score: 82 }, // VIII-2 - WILLIAM EFENDY HUTAJULU (Foto Kertas 82/100)
  { studentId: 'usr-pd-3124072199', correctCount: 35, score: 87 }, // VIII-2 - YUSUF ANUGRAH PRATAMA (Foto Kertas 87/100)
  { studentId: 'usr-pd-regina-viii2-034', correctCount: 20, score: 50 }, // VIII-2 - REGINA ELISABETH SITORUS (Foto Kertas 50/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_TIK_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const TIK_VIII_IMPORTED_SCORES: TikViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const TIK_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  TIK_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedTikViiiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of TIK_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${TIK_VIII_EXAM_ID}`,
      examId: TIK_VIII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi Informatika Kelas VIII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Informatika VIII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedTikViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Informatika',
    code: TIK_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - TIK / Informatika (VIII-1 s/d VIII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
