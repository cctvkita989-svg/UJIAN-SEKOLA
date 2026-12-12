// Imported official Informatika Kelas VII scores from PAS Google Form PDF (245 entries) + verified paper entries (VII-5 8 + VII-6 #1-2 = 10)
// Scores are on 0-100 scale with 40 questions.
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface TikViiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const TIK_VII_EXAM_ID = 'pas-draft-h5-tik-vii';

const RAW_TIK_VII_IMPORTED_SCORES: TikViiScoreEntry[] = [
  { studentId: 'usr-pd-3142848459', correctCount: 33, score: 82.5 }, // VII-1 - AIRA DARMAYANTI (33/40 = 82.5)
  { studentId: 'usr-pd-0149684128', correctCount: 33, score: 82.5 }, // VII-1 - AIRIN ZAHIRAH PASARIBU (33/40 = 82.5)
  { studentId: 'usr-pd-0148190240', correctCount: 37, score: 92.5 }, // VII-1 - ALVARO GILBERT PARDOSI (37/40 = 92.5)
  { studentId: 'usr-pd-3143596518', correctCount: 38, score: 95 }, // VII-1 - ASHIFA (38/40 = 95)
  { studentId: 'usr-pd-0141488674', correctCount: 36, score: 90 }, // VII-1 - BEATRIX DUMARIS SIHOMBING (36/40 = 90)
  { studentId: 'usr-pd-0137963046', correctCount: 40, score: 100 }, // VII-1 - BONIFACIUS AUBERT SIPAHUTAR (40/40 = 100)
  { studentId: 'usr-pd-0143558115', correctCount: 40, score: 100 }, // VII-1 - CALYSTA PATRICIA HABEAHAN (40/40 = 100)
  { studentId: 'usr-pd-0138536637', correctCount: 36, score: 90 }, // VII-1 - DAREN WINARTO SITUMEANG (36/40 = 90)
  { studentId: 'usr-pd-0146333104', correctCount: 35, score: 87.5 }, // VII-1 - DIGARA ARSENIO NATHAN MEHA (35/40 = 87.5)
  { studentId: 'usr-pd-3135153419', correctCount: 36, score: 90 }, // VII-1 - DIMETRIUS SINAGA (36/40 = 90)
  { studentId: 'usr-pd-0142642703', correctCount: 37, score: 92.5 }, // VII-1 - ESTER AMELIA SIREGAR (37/40 = 92.5)
  { studentId: 'usr-pd-0145947854', correctCount: 35, score: 87.5 }, // VII-1 - EVANDRO NATHANAEL SIRINGO RINGO (35/40 = 87.5)
  { studentId: 'usr-pd-0134965466', correctCount: 35, score: 87.5 }, // VII-1 - GERALD MANGARAJA NADAPDAP (35/40 = 87.5)
  { studentId: 'usr-pd-3132913083', correctCount: 35, score: 87.5 }, // VII-1 - GILBERT HUTAGAOL (35/40 = 87.5)
  { studentId: 'usr-pd-3141960212', correctCount: 36, score: 90 }, // VII-1 - HAFIZA SHIDQIA SINAGA (36/40 = 90)
  { studentId: 'usr-pd-3134582094', correctCount: 37, score: 92.5 }, // VII-1 - HANDRA AZKA AULIA TANJUNG (37/40 = 92.5)
  { studentId: 'usr-pd-0134004815', correctCount: 34, score: 85 }, // VII-1 - IKA ASARYA MARPAUNG (34/40 = 85)
  { studentId: 'usr-pd-3141264859', correctCount: 33, score: 82.5 }, // VII-1 - ILHAM SIDDIK SYAPUTRA HUTAURUK (33/40 = 82.5)
  { studentId: 'usr-pd-0147034891', correctCount: 35, score: 87.5 }, // VII-1 - IVANA ALITHZA HUTABARAT (35/40 = 87.5)
  { studentId: 'usr-pd-3144784610', correctCount: 34, score: 85 }, // VII-1 - IVANA AVIGAIL PANJAITAN (34/40 = 85)
  { studentId: 'usr-pd-0147578545', correctCount: 38, score: 95 }, // VII-1 - KANIA ATHIFA DERMAWAN (38/40 = 95)
  { studentId: 'usr-pd-3124238323', correctCount: 19, score: 47.5 }, // VII-3 - KHAIRANI TSURAYYA SIAGIAN (19/40 = 47.5)
  { studentId: 'usr-pd-3141594032', correctCount: 36, score: 90 }, // VII-1 - KHAIRUNNISYAH MEIDINA SIREGAR (36/40 = 90)
  { studentId: 'usr-pd-0143162782', correctCount: 37, score: 92.5 }, // VII-1 - PHILLIP LEGIESTO PRADIPTA SIREGAR (37/40 = 92.5)
  { studentId: 'usr-pd-0146073104', correctCount: 39, score: 97.5 }, // VII-1 - PRISCILLA HARIETTA SARAGIH (39/40 = 97.5)
  { studentId: 'usr-pd-3145122906', correctCount: 32, score: 80 }, // VII-1 - PUTRI HANAYUDA HUTAGALUNG (32/40 = 80)
  { studentId: 'usr-pd-0133459615', correctCount: 32, score: 80 }, // VII-1 - RAFAEL KRISTIAN GEA (32/40 = 80)
  { studentId: 'usr-pd-3141629000', correctCount: 33, score: 82.5 }, // VII-1 - RANDI CAHYADI SYAHPUTRA TANJUNG (33/40 = 82.5)
  { studentId: 'usr-pd-0141253925', correctCount: 35, score: 87.5 }, // VII-1 - REYMAR BENYDIKTUS SIBURIAN (35/40 = 87.5)
  { studentId: 'usr-pd-0148932093', correctCount: 35, score: 87.5 }, // VII-1 - SOFIE MIKAELA BATUBARA (35/40 = 87.5)
  { studentId: 'usr-pd-0141989037', correctCount: 35, score: 87.5 }, // VII-1 - SOJUAON DOMINGGOS SIANTURI (35/40 = 87.5)
  { studentId: 'usr-pd-0142693591', correctCount: 38, score: 95 }, // VII-1 - SYALOM JOHAN NATIGOR SIMAMORA (38/40 = 95)
  { studentId: 'usr-pd-0145643653', correctCount: 33, score: 82.5 }, // VII-1 - YESKA KARNIA SIAHAAN (33/40 = 82.5)
  { studentId: 'usr-pd-3144860655', correctCount: 33, score: 82.5 }, // VII-1 - ZAFRAN AL FARIZI WIBOWO (33/40 = 82.5)
  { studentId: 'usr-pd-0143104914', correctCount: 33, score: 82.5 }, // VII-2 - ADELINA SWILA T. SIREGAR (33/40 = 82.5)
  { studentId: 'usr-pd-0137055950', correctCount: 35, score: 87.5 }, // VII-2 - ALVARO GAVRIEL SIHOMBING (35/40 = 87.5)
  { studentId: 'usr-pd-0149560946', correctCount: 36, score: 90 }, // VII-2 - ANINDYA MICHAELA D. SIMANJUNTAK (36/40 = 90)
  { studentId: 'usr-pd-0143878502', correctCount: 33, score: 82.5 }, // VII-2 - ANNORA JOVITA SINAGA (33/40 = 82.5)
  { studentId: 'usr-pd-3143438012', correctCount: 33, score: 82.5 }, // VII-2 - ARSYIL HAUZANNABIL HUTABARAT (33/40 = 82.5)
  { studentId: 'usr-pd-0147727945', correctCount: 35, score: 87.5 }, // VII-2 - ARTHA CHRISTY HUTABARAT (35/40 = 87.5)
  { studentId: 'usr-pd-0143456193', correctCount: 29, score: 72.5 }, // VII-2 - CAESAR BAUTISTA HUTABARAT (29/40 = 72.5)
  { studentId: 'usr-pd-0142874995', correctCount: 35, score: 87.5 }, // VII-2 - DEA ALEEZA PUTRI RAMBE (35/40 = 87.5)
  { studentId: 'usr-pd-0136321016', correctCount: 34, score: 85 }, // VII-2 - DHEA ANGELIKA SIBARANI (34/40 = 85)
  { studentId: 'usr-pd-0139166648', correctCount: 33, score: 82.5 }, // VII-2 - EMALIYAH LESTARI SIPAHUTAR (33/40 = 82.5)
  { studentId: 'usr-pd-0136405120', correctCount: 31, score: 77.5 }, // VII-2 - EVALEN CALISA GABE SIREGAR (31/40 = 77.5)
  { studentId: 'usr-pd-0136295681', correctCount: 34, score: 85 }, // VII-2 - FRANKENSTEIN LUMBANTOBING (34/40 = 85)
  { studentId: 'usr-pd-0139260789', correctCount: 32, score: 80 }, // VII-2 - GIZELLE NATHANIA LUBIS (32/40 = 80)
  { studentId: 'usr-pd-0148473023', correctCount: 35, score: 87.5 }, // VII-2 - GRATIA NOELA MANURUNG (35/40 = 87.5)
  { studentId: 'usr-pd-3140333815', correctCount: 33, score: 82.5 }, // VII-2 - HASAN ABDULLAH PASARIBU (33/40 = 82.5)
  { studentId: 'usr-pd-3130663288', correctCount: 34, score: 85 }, // VII-2 - IKHSAN HAFIDZ MANIK (34/40 = 85)
  { studentId: 'usr-pd-3144078011', correctCount: 35, score: 87.5 }, // VII-2 - INDAH PRATIWI NASUTION (35/40 = 87.5)
  { studentId: 'usr-pd-0148511146', correctCount: 35, score: 87.5 }, // VII-2 - IRENE SERMA GISELA PURBA (35/40 = 87.5)
  { studentId: 'usr-pd-0145788597', correctCount: 37, score: 92.5 }, // VII-2 - LIEMTIO GORDYS M. SIMARMATA (37/40 = 92.5)
  { studentId: 'usr-pd-0143541327', correctCount: 33, score: 82.5 }, // VII-2 - LUISA SIMAMORA (33/40 = 82.5)
  { studentId: 'usr-pd-0142175124', correctCount: 38, score: 95 }, // VII-2 - MARCELLINO GREGORIUS SIHOMBING (38/40 = 95)
  { studentId: 'usr-pd-0141194175', correctCount: 29, score: 72.5 }, // VII-2 - MOSES CRISTOPHER HUTAGALUNG (29/40 = 72.5)
  { studentId: 'usr-pd-3149151923', correctCount: 31, score: 77.5 }, // VII-2 - MUHAMMAD BAGAS ALFIQRI LUBIS (31/40 = 77.5)
  { studentId: 'usr-pd-0131882740', correctCount: 34, score: 85 }, // VII-2 - NATANIEL ALVIN GULTOM (34/40 = 85)
  { studentId: 'usr-pd-0148773514', correctCount: 32, score: 80 }, // VII-2 - NOEL SEBASTIAN SITUMEANG (32/40 = 80)
  { studentId: 'usr-pd-3144275137', correctCount: 34, score: 85 }, // VII-2 - NURZHATIA (34/40 = 85)
  { studentId: 'usr-pd-3141042673', correctCount: 34, score: 85 }, // VII-2 - RAFA ANDREAN SATRIA PASARIBU (34/40 = 85)
  { studentId: 'usr-pd-3148980138', correctCount: 30, score: 75 }, // VII-2 - RAFIFAH RIFDA BATUBARA (30/40 = 75)
  { studentId: 'usr-pd-3149523950', correctCount: 30, score: 75 }, // VII-2 - RAISYAH AMANDA (30/40 = 75)
  { studentId: 'usr-pd-3140494927', correctCount: 33, score: 82.5 }, // VII-2 - RAYSAN APANDI S. (33/40 = 82.5)
  { studentId: 'usr-pd-0145729745', correctCount: 32, score: 80 }, // VII-2 - RENATA CARLISE BENNETA SIALLAGAN (32/40 = 80)
  { studentId: 'usr-pd-0146171696', correctCount: 38, score: 95 }, // VII-2 - TRISTAN YEHONADOV SINAGA (38/40 = 95)
  { studentId: 'usr-pd-3147566166', correctCount: 32, score: 80 }, // VII-2 - VANDI WINATA GEA (32/40 = 80)
  { studentId: 'usr-pd-0136661135', correctCount: 34, score: 85 }, // VII-3 - ABELIA SEPTRIANDINY PANDIANGAN (34/40 = 85)
  { studentId: 'usr-pd-3130873071', correctCount: 27, score: 67.5 }, // VII-3 - AGUNG RAJAZA TAMPUBOLON (27/40 = 67.5)
  { studentId: 'usr-pd-3140859941', correctCount: 22, score: 55 }, // VII-3 - AHMAD HAZIQ HUTABARAT (22/40 = 55)
  { studentId: 'usr-pd-3147078578', correctCount: 31, score: 77.5 }, // VII-3 - ALIFA DINAR NASUTION (31/40 = 77.5)
  { studentId: 'usr-pd-0148830323', correctCount: 35, score: 87.5 }, // VII-3 - AMELIA CHELSEA HUTABARAT (35/40 = 87.5)
  { studentId: 'usr-pd-3140332113', correctCount: 36, score: 90 }, // VII-3 - AMIRAH KHATAMI SAHIRA CANIAGO (36/40 = 90)
  { studentId: 'usr-pd-0147625800', correctCount: 35, score: 87.5 }, // VII-3 - ANORA DANISA SIPAHUTAR (35/40 = 87.5)
  { studentId: 'usr-pd-0145269922', correctCount: 35, score: 87.5 }, // VII-3 - ANUGRAH JONA PRATAMA SILABAN (35/40 = 87.5)
  { studentId: 'usr-pd-0148493034', correctCount: 39, score: 97.5 }, // VII-3 - ATHALIA GRACE PASARIBU (39/40 = 97.5)
  { studentId: 'usr-pd-3148967736', correctCount: 30, score: 75 }, // VII-3 - AULIA HASBI (30/40 = 75)
  { studentId: 'usr-pd-3135865084', correctCount: 37, score: 92.5 }, // VII-3 - CHAIRA FAYYOLA NADIFAH LUBIS (37/40 = 92.5)
  { studentId: 'usr-pd-3147934013', correctCount: 34, score: 85 }, // VII-3 - CHERYL NATHANIA GULO (34/40 = 85)
  { studentId: 'usr-pd-3139447510', correctCount: 33, score: 82.5 }, // VII-3 - DELA LASE (33/40 = 82.5)
  { studentId: 'usr-pd-3130159056', correctCount: 34, score: 85 }, // VII-3 - DENDI KURNIAWAN WARUWU (34/40 = 85)
  { studentId: 'usr-pd-3138761442', correctCount: 25, score: 62.5 }, // VII-3 - DEWI ANJANI ZALUKHU (25/40 = 62.5)
  { studentId: 'usr-pd-0147785855', correctCount: 34, score: 85 }, // VII-3 - DIO MARCELLO SIAHAAN (34/40 = 85)
  { studentId: 'usr-pd-3141249257', correctCount: 30, score: 75 }, // VII-3 - FIRLI SAPUTRA ZEBUA (30/40 = 75)
  { studentId: 'usr-pd-3145291373', correctCount: 30, score: 75 }, // VII-3 - HADI IFAN PARMANA PANGGABEAN (30/40 = 75)
  { studentId: 'usr-pd-3144917315', correctCount: 35, score: 87.5 }, // VII-3 - HELMI ZAKI DEWANTO (35/40 = 87.5)
  { studentId: 'usr-pd-3148922414', correctCount: 35, score: 87.5 }, // VII-3 - INDAH SARI NASUTION (35/40 = 87.5)
  { studentId: 'usr-pd-3145669754', correctCount: 35, score: 87.5 }, // VII-3 - INDRI SIGALINGGING (35/40 = 87.5)
  { studentId: 'usr-pd-3142642341', correctCount: 33, score: 82.5 }, // VII-3 - INTAN FRIZZILIA NASUTION (33/40 = 82.5)
  { studentId: 'usr-pd-0131123380', correctCount: 39, score: 97.5 }, // VII-3 - IVANA BENETTA TAMBUNAN (39/40 = 97.5)
  { studentId: 'usr-pd-0133076083', correctCount: 36, score: 90 }, // VII-3 - JASON MORGAN SITOHANG (36/40 = 90)
  { studentId: 'usr-pd-3141673390', correctCount: 31, score: 77.5 }, // VII-3 - JOHANNES KRISTINATA SITOMPUL (31/40 = 77.5)
  { studentId: 'usr-pd-0141427832', correctCount: 35, score: 87.5 }, // VII-3 - MASTIUR SITOHANG (35/40 = 87.5)
  { studentId: 'usr-pd-3143195786', correctCount: 30, score: 75 }, // VII-3 - PATRA IMMANUEL SIHOMBING (30/40 = 75)
  { studentId: 'usr-pd-3145519075', correctCount: 35, score: 87.5 }, // VII-3 - RAFAEL SUAREZ SITUMEANG (35/40 = 87.5)
  { studentId: 'usr-pd-0149710856', correctCount: 31, score: 77.5 }, // VII-3 - REZA YUDHISTIRA SIAHAAN (31/40 = 77.5)
  { studentId: 'usr-pd-3148410113', correctCount: 34, score: 85 }, // VII-3 - RIFWAN AQEEL HUTABARAT (34/40 = 85)
  { studentId: 'usr-pd-0143520541', correctCount: 28, score: 70 }, // VII-3 - RIVALDO NUSA C. HUTAGALUNG (28/40 = 70)
  { studentId: 'usr-pd-3140263311', correctCount: 33, score: 82.5 }, // VII-3 - RIVALDO TANJUNG (33/40 = 82.5)
  { studentId: 'usr-pd-0149942278', correctCount: 31, score: 77.5 }, // VII-3 - SAHARA NAFISA SIREGAR (31/40 = 77.5)
  { studentId: 'usr-pd-3130665768', correctCount: 32, score: 80 }, // VII-3 - SALWA ASY SYIFA (32/40 = 80)
  { studentId: 'usr-pd-0133871574', correctCount: 33, score: 82.5 }, // VII-4 - ALTUR GEORGE EDWARD S. (33/40 = 82.5)
  { studentId: 'usr-pd-3136589684', correctCount: 37, score: 92.5 }, // VII-4 - ARINI WULANDARI (37/40 = 92.5)
  { studentId: 'usr-pd-0145291841', correctCount: 37, score: 92.5 }, // VII-4 - AUDREY VALENCIA MANALU (37/40 = 92.5)
  { studentId: 'usr-pd-0135912903', correctCount: 35, score: 87.5 }, // VII-4 - AZZAHRA AQILA TAUFIQ AKBAR (35/40 = 87.5)
  { studentId: 'usr-pd-0141748084', correctCount: 27, score: 67.5 }, // VII-4 - BESTIND VANDUIKA PASARIBU (27/40 = 67.5)
  { studentId: 'usr-pd-3135476970', correctCount: 34, score: 85 }, // VII-4 - CARMEIONNA DARISSA MANULLANG (34/40 = 85)
  { studentId: 'usr-pd-3130671837', correctCount: 27, score: 67.5 }, // VII-4 - DAFFA HAFIZH SIREGAR (27/40 = 67.5)
  { studentId: 'usr-pd-3140509212', correctCount: 33, score: 82.5 }, // VII-4 - DHAFFIN RAFARDHAN HIDAYAT (33/40 = 82.5)
  { studentId: 'usr-pd-0148651799', correctCount: 36, score: 90 }, // VII-4 - DHEO RIVANDI MANALU (36/40 = 90)
  { studentId: 'usr-pd-3144305692', correctCount: 27, score: 67.5 }, // VII-4 - DIRGHAAM HAFIDZ (27/40 = 67.5)
  { studentId: 'usr-pd-3142717839', correctCount: 34, score: 85 }, // VII-4 - FAZAR NAHRUL HAYAT PANGGABEAN (34/40 = 85)
  { studentId: 'usr-pd-0142609828', correctCount: 35, score: 87.5 }, // VII-4 - FELICIA FEBE SHAKILA SITORUS (35/40 = 87.5)
  { studentId: 'usr-pd-0132809114', correctCount: 35, score: 87.5 }, // VII-4 - GIOVANNI R ANGELO LUBIS (35/40 = 87.5)
  { studentId: 'usr-pd-3140128275', correctCount: 28, score: 70 }, // VII-4 - HAFIZH AL FARIZ TAMBUNAN (28/40 = 70)
  { studentId: 'usr-pd-3142342326', correctCount: 24, score: 60 }, // VII-4 - HUZAIFAH SASMITA LUBIS (24/40 = 60)
  { studentId: 'usr-pd-0149605609', correctCount: 34, score: 85 }, // VII-4 - JHIO ALFANDRA SITOMPUL (34/40 = 85)
  { studentId: 'usr-pd-0138910793', correctCount: 34, score: 85 }, // VII-4 - JOSUA Z. HUTAGALUNG (34/40 = 85)
  { studentId: 'usr-pd-3132147975', correctCount: 32, score: 80 }, // VII-4 - JOFAN HALOMOAN (32/40 = 80)
  { studentId: 'usr-pd-0144302194', correctCount: 36, score: 90 }, // VII-4 - LOVELY ZEIDA Q. LUMBANTOBING (36/40 = 90)
  { studentId: 'usr-pd-3137592103', correctCount: 35, score: 87.5 }, // VII-4 - LUISA STEPHANY BATUBARA (35/40 = 87.5)
  { studentId: 'usr-pd-0146872371', correctCount: 33, score: 82.5 }, // VII-4 - MACQUEEN RAFAEL PANE (33/40 = 82.5)
  { studentId: 'usr-pd-3140353548', correctCount: 32, score: 80 }, // VII-4 - NAYLA FITRYAH (32/40 = 80)
  { studentId: 'usr-pd-3142622358', correctCount: 36, score: 90 }, // VII-4 - NIHITA PASKAWATI SITUMORANG (36/40 = 90)
  { studentId: 'usr-pd-3139810132', correctCount: 34, score: 85 }, // VII-4 - NOVA JUDIKA HUTAURUK (34/40 = 85)
  { studentId: 'usr-pd-3130741153', correctCount: 29, score: 72.5 }, // VII-4 - NUR ASYIFAH HUTABARAT (29/40 = 72.5)
  { studentId: 'usr-pd-3142725106', correctCount: 36, score: 90 }, // VII-4 - NURHASANA CANIAGO (36/40 = 90)
  { studentId: 'usr-pd-3137881054', correctCount: 33, score: 82.5 }, // VII-4 - PRATAMA ALFINO PANDUWINOTO (33/40 = 82.5)
  { studentId: 'usr-pd-3140934917', correctCount: 31, score: 77.5 }, // VII-4 - PRAYOGA WIJAYA DWI PUTRA (31/40 = 77.5)
  { studentId: 'usr-pd-0142381915', correctCount: 34, score: 85 }, // VII-4 - QHAIRA HADEEQA A. ARTHANIA (34/40 = 85)
  { studentId: 'usr-pd-0133851143', correctCount: 34, score: 85 }, // VII-4 - RASTI AYUNDA TAMPUBOLON (34/40 = 85)
  { studentId: 'usr-pd-3142581646', correctCount: 34, score: 85 }, // VII-4 - REZA HABIBI MENDROFA (34/40 = 85)
  { studentId: 'usr-pd-0142945626', correctCount: 37, score: 92.5 }, // VII-4 - SEANDY ROBERT S.M.SIANIPAR (37/40 = 92.5)
  { studentId: 'usr-pd-3142425721', correctCount: 33, score: 82.5 }, // VII-4 - SYAHRINI SIMATUPANG (33/40 = 82.5)
  { studentId: 'usr-pd-3138449889', correctCount: 31, score: 77.5 }, // VII-4 - YASMIN NASUTION (31/40 = 77.5)
  { studentId: 'usr-pd-3148317917', correctCount: 36, score: 90 }, // VII-5 - ALVIN JOE MARBUN (36/40 = 90)
  { studentId: 'usr-pd-3140123724', correctCount: 19, score: 47.5 }, // VII-5 - AMAR FANDU TANJUNG (19/40 = 47.5)
  { studentId: 'usr-pd-0147302410', correctCount: 30, score: 75 }, // VII-5 - ANGGUN SAH PUTRI LASE (30/40 = 75)
  { studentId: 'usr-pd-0148374553', correctCount: 38, score: 95 }, // VII-5 - ARGA TIFANI HUTABARAT (38/40 = 95)
  { studentId: 'usr-pd-0144247928', correctCount: 33, score: 82.5 }, // VII-5 - ARLAND NADIAU SIHITE (33/40 = 82.5)
  { studentId: 'usr-pd-3145891146', correctCount: 26, score: 65 }, // VII-5 - ARYA ARDANTA PAKPAHAN (26/40 = 65)
  { studentId: 'usr-pd-0137538634', correctCount: 37, score: 92.5 }, // VII-5 - BELLA ASTRIVO BATUBARA (37/40 = 92.5)
  { studentId: 'usr-pd-3139788339', correctCount: 33, score: 82.5 }, // VII-5 - DAMAR RIZKY APRILIYO (33/40 = 82.5)
  { studentId: 'usr-pd-0131348704', correctCount: 29, score: 72.5 }, // VII-5 - DERYS MAWARNI TAMPUBOLON (29/40 = 72.5)
  { studentId: 'usr-pd-3147104539', correctCount: 31, score: 77.5 }, // VII-5 - DWI NATASYA BR SIAGIAN (31/40 = 77.5)
  { studentId: 'usr-pd-3134273548', correctCount: 37, score: 92.5 }, // VII-5 - ENJELIKA MENDROFA (37/40 = 92.5)
  { studentId: 'usr-pd-3140608125', correctCount: 35, score: 87.5 }, // VII-5 - FARHAN PRASISTA CANIAGO (35/40 = 87.5)
  { studentId: 'usr-pd-0132780170', correctCount: 37, score: 92.5 }, // VII-5 - FEBIOLA ANGELICA BR SILABAN (37/40 = 92.5)
  { studentId: 'usr-pd-3144674768', correctCount: 34, score: 85 }, // VII-5 - HAFIZ ADITYA SIMATUPANG (34/40 = 85)
  { studentId: 'usr-pd-3148319856', correctCount: 35, score: 87.5 }, // VII-5 - KARIN OKTAPIA ZEBUA (35/40 = 87.5)
  { studentId: 'usr-pd-0133560137', correctCount: 34, score: 85 }, // VII-5 - M. GELBRIN AL-BAQI HASIBUAN (34/40 = 85)
  { studentId: 'usr-pd-3140961270', correctCount: 32, score: 80 }, // VII-5 - MUHAMMAD HAFIZ F. SIMANUNGKALIT (32/40 = 80)
  { studentId: 'usr-pd-3131587764', correctCount: 32, score: 80 }, // VII-5 - NEYZAFI YUNA (32/40 = 80)
  { studentId: 'usr-pd-3130532530', correctCount: 30, score: 75 }, // VII-5 - NUNUNG RESTIANA DAMANIK (30/40 = 75)
  { studentId: 'usr-pd-3131212800', correctCount: 33, score: 82.5 }, // VII-5 - REPANSAH HUTAPEA (33/40 = 82.5)
  { studentId: 'usr-pd-3138700852', correctCount: 37, score: 92.5 }, // VII-5 - RINDU AFTRI BATUBARA (37/40 = 92.5)
  { studentId: 'usr-pd-3142714186', correctCount: 36, score: 90 }, // VII-5 - SENO PRASETYO WIYOKO (36/40 = 90)
  { studentId: 'usr-pd-0141071999', correctCount: 30, score: 75 }, // VII-5 - SRI MASTIAN MY MARTINTUS ZALUKHU (30/40 = 75)
  { studentId: 'usr-pd-3136990013', correctCount: 30, score: 75 }, // VII-5 - SYAHWA RUKAYYAH (30/40 = 75)
  { studentId: 'usr-pd-3143928537', correctCount: 29, score: 72.5 }, // VII-5 - SYARIFAH HASANAH (29/40 = 72.5)
  { studentId: 'usr-pd-0145407679', correctCount: 36, score: 90 }, // VII-5 - WENDA YANI CANTIKA SIMATUPANG (36/40 = 90)
  { studentId: 'usr-pd-0142618948', correctCount: 37, score: 92.5 }, // VII-5 - WINNER JOY Y. SIPAHUTAR (37/40 = 92.5)
  { studentId: 'usr-pd-3147115984', correctCount: 20, score: 50 }, // VII-6 - ABDUL SAHLAN PASARIBU (20/40 = 50)
  { studentId: 'usr-pd-3139537319', correctCount: 31, score: 77.5 }, // VII-6 - ALWI ANSYAH HUTASUHUT (31/40 = 77.5)
  { studentId: 'usr-pd-0134520536', correctCount: 29, score: 72.5 }, // VII-6 - AMELIA ELISABET SIMAMORA (29/40 = 72.5)
  { studentId: 'usr-pd-0128012155', correctCount: 25, score: 62.5 }, // VII-6 - ANGGI KARUNIA LASE (25/40 = 62.5)
  { studentId: 'usr-pd-3143820775', correctCount: 32, score: 80 }, // VII-6 - AQILA DWI SAPUTRI DAULAY (32/40 = 80)
  { studentId: 'usr-pd-3141396980', correctCount: 29, score: 72.5 }, // VII-6 - ARGA PASARIBU (29/40 = 72.5)
  { studentId: 'usr-pd-0149024663', correctCount: 33, score: 82.5 }, // VII-6 - AVRILLIONY SAULINA PANGGABEAN (33/40 = 82.5)
  { studentId: 'usr-pd-0147475244', correctCount: 34, score: 85 }, // VII-6 - BELVANYA SECILLIA LUMBAN TOBING (34/40 = 85)
  { studentId: 'usr-pd-0147759647', correctCount: 33, score: 82.5 }, // VII-6 - DIKY MARTUA YEHEZKIEL PARDEDE (33/40 = 82.5)
  { studentId: 'usr-pd-3142193414', correctCount: 25, score: 62.5 }, // VII-6 - ENZEL HASANAH PUTRI LUBIS (25/40 = 62.5)
  { studentId: 'usr-pd-0131379330', correctCount: 36, score: 90 }, // VII-6 - EUNIKE AFLIYANTI SARAGIH (36/40 = 90)
  { studentId: 'usr-pd-0144012189', correctCount: 29, score: 72.5 }, // VII-6 - FIRLIYANI GEA (29/40 = 72.5)
  { studentId: 'usr-pd-0136429651', correctCount: 35, score: 87.5 }, // VII-6 - GERAL SITOMPUL (35/40 = 87.5)
  { studentId: 'usr-pd-0144226032', correctCount: 34, score: 85 }, // VII-6 - GLANZ JADEN PANGGABEAN (34/40 = 85)
  { studentId: 'usr-pd-0142724424', correctCount: 35, score: 87.5 }, // VII-6 - LIONEL ABRAHAM PANGGABEAN (35/40 = 87.5)
  { studentId: 'usr-pd-0143659081', correctCount: 33, score: 82.5 }, // VII-6 - MUTIARA ARIQA PUTRI (33/40 = 82.5)
  { studentId: 'usr-pd-0149609979', correctCount: 32, score: 80 }, // VII-6 - NICOLAS GABRIELO SAMOSIR (32/40 = 80)
  { studentId: 'usr-pd-0137444132', correctCount: 32, score: 80 }, // VII-6 - RIVANO OKTAVIAN NAIBAHO (32/40 = 80)
  { studentId: 'usr-pd-3137698660', correctCount: 33, score: 82.5 }, // VII-6 - RUT CINTA YULINA SILABAN (33/40 = 82.5)
  { studentId: 'usr-pd-0138940781', correctCount: 34, score: 85 }, // VII-6 - SALSABILA HASIAN (34/40 = 85)
  { studentId: 'usr-pd-3148965563', correctCount: 33, score: 82.5 }, // VII-6 - SALSYA RIZKYAH HASUGIAN (33/40 = 82.5)
  { studentId: 'usr-pd-0149178298', correctCount: 34, score: 85 }, // VII-6 - SAURMAULINA WARUWU (34/40 = 85)
  { studentId: 'usr-pd-3145222253', correctCount: 32, score: 80 }, // VII-6 - SRI HADIVA NAINGGOLAN (32/40 = 80)
  { studentId: 'usr-pd-3145441317', correctCount: 28, score: 70 }, // VII-6 - SYIFA SALSABILA TAMPUBOLON (28/40 = 70)
  { studentId: 'usr-pd-3140739977', correctCount: 29, score: 72.5 }, // VII-6 - ZIKRY KURNIAWAN HARAHAP (29/40 = 72.5)
  { studentId: 'usr-pd-3148029734', correctCount: 36, score: 90 }, // VII-7 - ANGELIA HONESTYNA SIPAHUTAR (36/40 = 90)
  { studentId: 'usr-pd-3137894301', correctCount: 32, score: 80 }, // VII-7 - ANJAS PUTRA ALBERT LUBIS (32/40 = 80)
  { studentId: 'usr-pd-3132157688', correctCount: 33, score: 82.5 }, // VII-7 - AQNIEZKY KHANSA HARAHAP (33/40 = 82.5)
  { studentId: 'usr-pd-0142669662', correctCount: 29, score: 72.5 }, // VII-7 - ARYA ADITYA ALHABSYI DAULAY (29/40 = 72.5)
  { studentId: 'usr-pd-0144942075', correctCount: 33, score: 82.5 }, // VII-7 - AXEL SITUMEANG (33/40 = 82.5)
  { studentId: 'usr-pd-0142971063', correctCount: 36, score: 90 }, // VII-7 - AZALIA IYEN KRISHENA SIMANJUNTAK (36/40 = 90)
  { studentId: 'usr-pd-3138395628', correctCount: 34, score: 85 }, // VII-7 - AZRA MAULIKA HUTAGALUNG (34/40 = 85)
  { studentId: 'usr-pd-3148189539', correctCount: 26, score: 65 }, // VII-7 - CAHAYA NADIN (26/40 = 65)
  { studentId: 'usr-pd-3149711544', correctCount: 35, score: 87.5 }, // VII-7 - CINDI AULIA RAHMAH (35/40 = 87.5)
  { studentId: 'usr-pd-0121872446', correctCount: 33, score: 82.5 }, // VII-7 - DESITA RAHMI (33/40 = 82.5)
  { studentId: 'usr-pd-3144997973', correctCount: 36, score: 90 }, // VII-7 - EVAN PRATAMA HUTABARAT (36/40 = 90)
  { studentId: 'usr-pd-3145767925', correctCount: 34, score: 85 }, // VII-7 - GRACE CELIN BR HUTAGALUNG (34/40 = 85)
  { studentId: 'usr-pd-3143559485', correctCount: 32, score: 80 }, // VII-7 - HAN SIPAHUTAR (32/40 = 80)
  { studentId: 'usr-pd-3148258538', correctCount: 33, score: 82.5 }, // VII-7 - KAYLA BELQIS PANGGABEAN (33/40 = 82.5)
  { studentId: 'usr-pd-3159876351', correctCount: 18, score: 45 }, // VII-7 - MUJUR GUNAWAN SO (18/40 = 45)
  { studentId: 'usr-pd-3148479693', correctCount: 29, score: 72.5 }, // VII-7 - NAZWAR MAULIDA (29/40 = 72.5)
  { studentId: 'usr-pd-3130524444', correctCount: 35, score: 87.5 }, // VII-7 - PANDAWA MUDA TANJUNG (35/40 = 87.5)
  { studentId: 'usr-pd-3142172524', correctCount: 30, score: 75 }, // VII-7 - PUTRA ZILIWU (30/40 = 75)
  { studentId: 'usr-pd-3148034237', correctCount: 27, score: 67.5 }, // VII-7 - PUTRI NANDA MENDROFA (27/40 = 67.5)
  { studentId: 'usr-pd-3147330746', correctCount: 31, score: 77.5 }, // VII-7 - RAJA ALFATIH SITUMEANG (31/40 = 77.5)
  { studentId: 'usr-pd-0134563935', correctCount: 32, score: 80 }, // VII-7 - RAQIL AL GIFARY (32/40 = 80)
  { studentId: 'usr-pd-0133523000', correctCount: 27, score: 67.5 }, // VII-7 - RICKY WILLIAM FU'NF SILALAHI (27/40 = 67.5)
  { studentId: 'usr-pd-3137560925', correctCount: 25, score: 62.5 }, // VII-7 - RIFQI ASYRAF PRATAMA (25/40 = 62.5)
  { studentId: 'usr-pd-3146514435', correctCount: 33, score: 82.5 }, // VII-7 - SARAH LUCIA SILALAHI (33/40 = 82.5)
  { studentId: 'usr-pd-0142953028', correctCount: 32, score: 80 }, // VII-7 - SHANIA LESTARI SIMAMORA (32/40 = 80)
  { studentId: 'usr-pd-0134655812', correctCount: 30, score: 75 }, // VII-7 - SOPIA ELISABET SIREGAR (30/40 = 75)
  { studentId: 'usr-pd-0146734915', correctCount: 13, score: 32.5 }, // VII-7 - WAHYU APRILLIO HUTABARAT (13/40 = 32.5)
  { studentId: 'usr-pd-3144381006', correctCount: 35, score: 87.5 }, // VII-7 - YULI AKILA (35/40 = 87.5)
  { studentId: 'usr-pd-0148533553', correctCount: 32, score: 80 }, // VII-7 - ZAYRAH HAQ (32/40 = 80)
  { studentId: 'usr-pd-0147263550', correctCount: 25, score: 62.5 }, // VII-8 - ABDI EL ROULIANTA PANGGABEAN (25/40 = 62.5)
  { studentId: 'usr-pd-3135160711', correctCount: 25, score: 62.5 }, // VII-8 - AFIKA VIOLETA (25/40 = 62.5)
  { studentId: 'usr-pd-3149091980', correctCount: 38, score: 95 }, // VII-8 - ALIFA RISKI UMAYROH (38/40 = 95)
  { studentId: 'usr-pd-0142260991', correctCount: 27, score: 67.5 }, // VII-8 - ASRAFI RADITYA SINULINGGA (27/40 = 67.5)
  { studentId: 'usr-pd-0143475152', correctCount: 29, score: 72.5 }, // VII-8 - BERLIAN GRACE TUMANGGOR (29/40 = 72.5)
  { studentId: 'usr-pd-0143481726', correctCount: 37, score: 92.5 }, // VII-8 - BILQIS ANGGRAINI (37/40 = 92.5)
  { studentId: 'usr-pd-0149991383', correctCount: 26, score: 65 }, // VII-8 - CINDI SYAHRANI PANJAITAN (26/40 = 65)
  { studentId: 'usr-pd-3148728887', correctCount: 30, score: 75 }, // VII-8 - CUT MUTIA (30/40 = 75)
  { studentId: 'usr-pd-3131215755', correctCount: 34, score: 85 }, // VII-8 - DENNY CHRISTIAN (34/40 = 85)
  { studentId: 'usr-pd-3149401812', correctCount: 34, score: 85 }, // VII-8 - DENY ARDAN TANJUNG (34/40 = 85)
  { studentId: 'usr-pd-0131470325', correctCount: 37, score: 92.5 }, // VII-8 - DION FALMA BEST ZEBUA (37/40 = 92.5)
  { studentId: 'usr-pd-3143251014', correctCount: 37, score: 92.5 }, // VII-8 - EUNIKE PERMATA SIMANULLANG (37/40 = 92.5)
  { studentId: 'usr-pd-3136806205', correctCount: 33, score: 82.5 }, // VII-8 - FADLI FIRMANSYAH PANGGABEAN (33/40 = 82.5)
  { studentId: 'usr-pd-3140292554', correctCount: 29, score: 72.5 }, // VII-8 - IFKY DZIKRAN ALLYANSA TANJUNG (29/40 = 72.5)
  { studentId: 'usr-pd-3137747740', correctCount: 30, score: 75 }, // VII-8 - IRSYAD AZAKHWAN PANGGABEAN (30/40 = 75)
  { studentId: 'usr-pd-3145546397', correctCount: 33, score: 82.5 }, // VII-8 - JHESKIEL SIMANJUNTAK (33/40 = 82.5)
  { studentId: 'usr-pd-3143442900', correctCount: 27, score: 67.5 }, // VII-8 - KEVIN IRFANSYAH SINAMBELA (27/40 = 67.5)
  { studentId: 'usr-pd-3140841226', correctCount: 27, score: 67.5 }, // VII-8 - KEYLA SYARIAH ZAI (27/40 = 67.5)
  { studentId: 'usr-pd-0147692305', correctCount: 30, score: 75 }, // VII-8 - MIFTAULI RISDI YANTI NABABAN (30/40 = 75)
  { studentId: 'usr-pd-3143358570', correctCount: 37, score: 92.5 }, // VII-8 - NATASYA MEISA HUTASOIT (37/40 = 92.5)
  { studentId: 'usr-pd-3148304423', correctCount: 28, score: 70 }, // VII-8 - NICOLAS GEVO SIDABUKKE (28/40 = 70)
  { studentId: 'usr-pd-3149472950', correctCount: 29, score: 72.5 }, // VII-8 - NUR HAVIZA ANGRAINI SIMATUPANG (29/40 = 72.5)
  { studentId: 'usr-pd-3141965095', correctCount: 31, score: 77.5 }, // VII-8 - ORYZA SATIVA AL-GHIFARI (31/40 = 77.5)
  { studentId: 'usr-pd-3142090398', correctCount: 32, score: 80 }, // VII-8 - PUDAN M. RISKI SIMANULLANG (32/40 = 80)
  { studentId: 'usr-pd-3145017424', correctCount: 34, score: 85 }, // VII-8 - RIADO ANJELITA GULO (34/40 = 85)
  { studentId: 'usr-pd-0145285358', correctCount: 34, score: 85 }, // VII-8 - ROMA ULI NAINGGOLAN (34/40 = 85)
  { studentId: 'usr-pd-0143530499', correctCount: 28, score: 70 }, // VII-8 - SUCI AMELIA SIMAMORA (28/40 = 70)
  { studentId: 'usr-pd-0149536786', correctCount: 28, score: 70 }, // VII-8 - THEOFILUS GULO (28/40 = 70)
  { studentId: 'usr-pd-3145222571', correctCount: 27, score: 67.5 }, // VII-8 - VIO YESSELIN SINAMBELA (27/40 = 67.5)
  { studentId: 'usr-pd-3145972164', correctCount: 36, score: 90 }, // VII-5 - ELISABETH CHRISTINE HUTAGALUNG (Kertas 90/100)
  { studentId: 'usr-pd-0145848733', correctCount: 38, score: 95 }, // VII-5 - AXELLA DAMETTA MANALU (Kertas 95/100)
  { studentId: 'usr-pd-3134605722', correctCount: 26, score: 65 }, // VII-5 - SASKIA AMELIA SINAGA (Kertas 65/100)
  { studentId: 'usr-pd-3148442219', correctCount: 36, score: 90 }, // VII-5 - WAHYU ABADI PERKASA LUBIS (Kertas 90/100)
  { studentId: 'usr-pd-3148814628', correctCount: 33, score: 83 }, // VII-5 - CHRISTOFEL KYRIE ELEISON SIAHAAN (Kertas 83/100)
  { studentId: 'usr-pd-3142812607', correctCount: 33, score: 83 }, // VII-5 - MUHAMMAD IQBAL TANJUNG (Kertas 83/100)
  { studentId: 'usr-pd-0146505265', correctCount: 38, score: 95 }, // VII-5 - FELIX RAFAEL MANGIRING PURBA (Kertas 95/100)
  { studentId: 'usr-pd-0145945552', correctCount: 31, score: 78 }, // VII-5 - KAYLA CALISTA (Kertas 78/100)
  { studentId: 'usr-pd-0144250882', correctCount: 34, score: 85 }, // VII-6 - HASIAN MANURUNG (Kertas 85/100)
  { studentId: 'usr-pd-3149298663', correctCount: 23, score: 58 }, // VII-6 - ICA AYUNA AFANDI (Kertas 58/100)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_TIK_VII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const TIK_VII_IMPORTED_SCORES: TikViiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const TIK_VII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  TIK_VII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedTikViiSessions(examDateFallback = '2026-12-11'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of TIK_VII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${TIK_VII_EXAM_ID}`,
      examId: TIK_VII_EXAM_ID,
      examDate: examDateFallback,
      studentId: student.id,
      studentName: student.name,
      studentNisn: student.nisn || student.username || '-',
      studentClass: student.kelas || '-',
      studentRoom: student.ruangUjian || `Ruang Kelas ${student.kelas || 'VII'}`,
      startedAt: '09:30:00',
      finishedAt: '11:00:00',
      remainingSeconds: 0,
      status: 'submitted',
      attendanceStatus: 'cbt',
      attendanceNotes: 'Nilai resmi Informatika Kelas VII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi Informatika VII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedTikViiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Informatika',
    code: TIK_VII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - TIK / Informatika (VII-1 s/d VII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '11 Des 2026',
    violationsCount: 0,
  };
}
