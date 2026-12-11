// Imported official IPS Kelas VII scores from IPS_7__Responses__-_Form_Responses_1 PDF (VII-1 through VII-8)
// Converted raw correct counts (X / 40) to 0-100 scale: Number(((correct / 40) * 100).toFixed(1)) (2.5 pts/soal).
// Duplicate student entries automatically pick the highest score; never overwrites existing submitted scores.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface IpsViiScoreEntry {
  studentId: string;
  correctCount: number;
  score: number;
}

export const IPS_VII_EXAM_ID = 'pas-draft-h2-ips-vii';

const RAW_IPS_VII_IMPORTED_SCORES: IpsViiScoreEntry[] = [
  { studentId: 'usr-pd-3142848459', correctCount: 28, score: 70 }, // VII-1 - AIRA DARMAYANTI (28/40 => 70)
  { studentId: 'usr-pd-0149684128', correctCount: 27, score: 67.5 }, // VII-1 - AIRIN ZAHIRAH PASARIBU (27/40 => 67.5)
  { studentId: 'usr-pd-0148190240', correctCount: 32, score: 80 }, // VII-1 - ALVARO GILBERT PARDOSI (32/40 => 80)
  { studentId: 'usr-pd-3143596518', correctCount: 31, score: 77.5 }, // VII-1 - ASHIFA (31/40 => 77.5)
  { studentId: 'usr-pd-0141488674', correctCount: 30, score: 75 }, // VII-1 - BEATRIX DUMARIS SIHOMBING (30/40 => 75)
  { studentId: 'usr-pd-0137963046', correctCount: 31, score: 77.5 }, // VII-1 - BONIFACIUS AUBERT SIPAHUTAR (31/40 => 77.5)
  { studentId: 'usr-pd-0143558115', correctCount: 34, score: 85 }, // VII-1 - CALYSTA PATRICIA HABEAHAN (34/40 => 85)
  { studentId: 'usr-pd-0144591496', correctCount: 31, score: 77.5 }, // VII-1 - CHAEL APRILYO PARDEDE (31/40 => 77.5)
  { studentId: 'usr-pd-0138536637', correctCount: 35, score: 87.5 }, // VII-1 - DAREN WINARTO SITUMEANG (35/40 => 87.5)
  { studentId: 'usr-pd-0146333104', correctCount: 26, score: 65 }, // VII-1 - DIGARA ARSENIO NATHAN MEHA (26/40 => 65)
  { studentId: 'usr-pd-3135153419', correctCount: 31, score: 77.5 }, // VII-1 - DIMETRIUS SINAGA (31/40 => 77.5)
  { studentId: 'usr-pd-0142642703', correctCount: 37, score: 92.5 }, // VII-1 - ESTER AMELIA SIREGAR (37/40 => 92.5)
  { studentId: 'usr-pd-0145947854', correctCount: 30, score: 75 }, // VII-1 - EVANDRO NATHANAEL SIRINGO RINGO (30/40 => 75)
  { studentId: 'usr-pd-0143328850', correctCount: 25, score: 62.5 }, // VII-1 - GENESIA AGUSTINA SILALAHI (25/40 => 62.5)
  { studentId: 'usr-pd-0134965466', correctCount: 29, score: 72.5 }, // VII-1 - GERALD MANGARAJA NADAPDAP (29/40 => 72.5)
  { studentId: 'usr-pd-3132913083', correctCount: 20, score: 50 }, // VII-1 - GILBERT HUTAGAOL (20/40 => 50)
  { studentId: 'usr-pd-3141960212', correctCount: 39, score: 97.5 }, // VII-1 - HAFIZA SHIDQIA SINAGA (39/40 => 97.5)
  { studentId: 'usr-pd-3134582094', correctCount: 26, score: 65 }, // VII-1 - HANDRA AZKA AULIA TANJUNG (26/40 => 65)
  { studentId: 'usr-pd-0134004815', correctCount: 27, score: 67.5 }, // VII-1 - IKA ASARYA MARPAUNG (27/40 => 67.5)
  { studentId: 'usr-pd-0147034891', correctCount: 37, score: 92.5 }, // VII-1 - IVANA ALITHZA HUTABARAT (37/40 => 92.5)
  { studentId: 'usr-pd-3144784610', correctCount: 34, score: 85 }, // VII-1 - IVANA AVIGAIL PANJAITAN (34/40 => 85)
  { studentId: 'usr-pd-0147578545', correctCount: 36, score: 90 }, // VII-1 - KANIA ATHIFA DERMAWAN (36/40 => 90)
  { studentId: 'usr-pd-3141594032', correctCount: 35, score: 87.5 }, // VII-1 - KHAIRUNNISYAH MEIDINA SIREGAR (35/40 => 87.5)
  { studentId: 'usr-pd-0143162782', correctCount: 33, score: 82.5 }, // VII-1 - PHILLIP LEGIESTO PRADIPTA SIREGAR (33/40 => 82.5)
  { studentId: 'usr-pd-0146073104', correctCount: 37, score: 92.5 }, // VII-1 - PRISCILLA HARIETTA SARAGIH (37/40 => 92.5)
  { studentId: 'usr-pd-3145122906', correctCount: 34, score: 85 }, // VII-1 - PUTRI HANAYUDA HUTAGALUNG (34/40 => 85)
  { studentId: 'usr-pd-0133459615', correctCount: 36, score: 90 }, // VII-1 - RAFAEL KRISTIAN GEA (36/40 => 90)
  { studentId: 'usr-pd-3141629000', correctCount: 24, score: 60 }, // VII-1 - RANDI CAHYADI SYAHPUTRA TANJUNG (24/40 => 60)
  { studentId: 'usr-pd-0141253925', correctCount: 29, score: 72.5 }, // VII-1 - REYMAR BENYDIKTUS SIBURIAN (29/40 => 72.5)
  { studentId: 'usr-pd-0148932093', correctCount: 32, score: 80 }, // VII-1 - SOFIE MIKAELA BATUBARA (32/40 => 80)
  { studentId: 'usr-pd-0141989037', correctCount: 37, score: 92.5 }, // VII-1 - SOJUAON DOMINGGOS SIANTURI (37/40 => 92.5)
  { studentId: 'usr-pd-0142693591', correctCount: 37, score: 92.5 }, // VII-1 - SYALOM JOHAN NATIGOR SIMAMORA (37/40 => 92.5)
  { studentId: 'usr-pd-0145643653', correctCount: 27, score: 67.5 }, // VII-1 - YESKA KARNIA SIAHAAN (27/40 => 67.5)
  { studentId: 'usr-pd-3144860655', correctCount: 31, score: 77.5 }, // VII-1 - ZAFRAN AL FARIZI WIBOWO (31/40 => 77.5)
  { studentId: 'usr-pd-0143104914', correctCount: 34, score: 85 }, // VII-2 - ADELINA SWILA T. SIREGAR (34/40 => 85)
  { studentId: 'usr-pd-0137055950', correctCount: 33, score: 82.5 }, // VII-2 - ALVARO GAVRIEL SIHOMBING (33/40 => 82.5)
  { studentId: 'usr-pd-0149560946', correctCount: 29, score: 72.5 }, // VII-2 - ANINDYA MICHAELA D. SIMANJUNTAK (29/40 => 72.5)
  { studentId: 'usr-pd-0143878502', correctCount: 29, score: 72.5 }, // VII-2 - ANNORA JOVITA SINAGA (29/40 => 72.5)
  { studentId: 'usr-pd-3143438012', correctCount: 35, score: 87.5 }, // VII-2 - ARSYIL HAUZANNABIL HUTABARAT (35/40 => 87.5)
  { studentId: 'usr-pd-0147727945', correctCount: 31, score: 77.5 }, // VII-2 - ARTHA CHRISTY HUTABARAT (31/40 => 77.5)
  { studentId: 'usr-pd-0141703232', correctCount: 30, score: 75 }, // VII-2 - BERKAT MIKAEL CORNELIUS BERUTU (30/40 => 75)
  { studentId: 'usr-pd-0143456193', correctCount: 33, score: 82.5 }, // VII-2 - CAESAR BAUTISTA HUTABARAT (33/40 => 82.5)
  { studentId: 'usr-pd-0142874995', correctCount: 33, score: 82.5 }, // VII-2 - DEA ALEEZA PUTRI RAMBE (33/40 => 82.5)
  { studentId: 'usr-pd-0136321016', correctCount: 25, score: 62.5 }, // VII-2 - DHEA ANGELIKA SIBARANI (25/40 => 62.5)
  { studentId: 'usr-pd-0139166648', correctCount: 33, score: 82.5 }, // VII-2 - EMALIYAH LESTARI SIPAHUTAR (33/40 => 82.5)
  { studentId: 'usr-pd-0136405120', correctCount: 32, score: 80 }, // VII-2 - EVALEN CALISA GABE SIREGAR (32/40 => 80)
  { studentId: 'usr-pd-0136295681', correctCount: 30, score: 75 }, // VII-2 - FRANKENSTEIN LUMBANTOBING (30/40 => 75)
  { studentId: 'usr-pd-0139260789', correctCount: 26, score: 65 }, // VII-2 - GIZELLE NATHANIA LUBIS (26/40 => 65)
  { studentId: 'usr-pd-0148473023', correctCount: 32, score: 80 }, // VII-2 - GRATIA NOELA MANURUNG (32/40 => 80)
  { studentId: 'usr-pd-3140333815', correctCount: 32, score: 80 }, // VII-2 - HASAN ABDULLAH PASARIBU (32/40 => 80)
  { studentId: 'usr-pd-3130663288', correctCount: 29, score: 72.5 }, // VII-2 - IKHSAN HAFIDZ MANIK (29/40 => 72.5)
  { studentId: 'usr-pd-3144078011', correctCount: 32, score: 80 }, // VII-2 - INDAH PRATIWI NASUTION (32/40 => 80)
  { studentId: 'usr-pd-0148511146', correctCount: 28, score: 70 }, // VII-2 - IRENE SERMA GISELA PURBA (28/40 => 70)
  { studentId: 'usr-pd-0145788597', correctCount: 36, score: 90 }, // VII-2 - LIEMTIO GORDYS M. SIMARMATA (36/40 => 90)
  { studentId: 'usr-pd-0143541327', correctCount: 26, score: 65 }, // VII-2 - LUISA SIMAMORA (26/40 => 65)
  { studentId: 'usr-pd-0142175124', correctCount: 38, score: 95 }, // VII-2 - MARCELLINO GREGORIUS SIHOMBING (38/40 => 95)
  { studentId: 'usr-pd-0141194175', correctCount: 25, score: 62.5 }, // VII-2 - MOSES CRISTOPHER HUTAGALUNG (25/40 => 62.5)
  { studentId: 'usr-pd-3149151923', correctCount: 22, score: 55 }, // VII-2 - MUHAMMAD BAGAS ALFIQRI LUBIS (22/40 => 55)
  { studentId: 'usr-pd-0131882740', correctCount: 31, score: 77.5 }, // VII-2 - NATANIEL ALVIN GULTOM (31/40 => 77.5)
  { studentId: 'usr-pd-0148773514', correctCount: 24, score: 60 }, // VII-2 - NOEL SEBASTIAN SITUMEANG (24/40 => 60)
  { studentId: 'usr-pd-3144275137', correctCount: 23, score: 57.5 }, // VII-2 - NURZHATIA (23/40 => 57.5)
  { studentId: 'usr-pd-3141042673', correctCount: 27, score: 67.5 }, // VII-2 - RAFA ANDREAN SATRIA PASARIBU (27/40 => 67.5)
  { studentId: 'usr-pd-3148980138', correctCount: 28, score: 70 }, // VII-2 - RAFIFAH RIFDA BATUBARA (28/40 => 70)
  { studentId: 'usr-pd-3149523950', correctCount: 27, score: 67.5 }, // VII-2 - RAISYAH AMANDA (27/40 => 67.5)
  { studentId: 'usr-pd-3140494927', correctCount: 27, score: 67.5 }, // VII-2 - RAYSAN APANDI S. (27/40 => 67.5)
  { studentId: 'usr-pd-0145729745', correctCount: 31, score: 77.5 }, // VII-2 - RENATA CARLISE BENNETA SIALLAGAN (31/40 => 77.5)
  { studentId: 'usr-pd-0146171696', correctCount: 31, score: 77.5 }, // VII-2 - TRISTAN YEHONADOV SINAGA (31/40 => 77.5)
  { studentId: 'usr-pd-3147566166', correctCount: 21, score: 52.5 }, // VII-2 - VANDI WINATA GEA (21/40 => 52.5)
  { studentId: 'usr-pd-0136661135', correctCount: 32, score: 80 }, // VII-3 - ABELIA SEPTRIANDINY PANDIANGAN (32/40 => 80)
  { studentId: 'usr-pd-3130873071', correctCount: 22, score: 55 }, // VII-3 - AGUNG RAJAZA TAMPUBOLON (22/40 => 55)
  { studentId: 'usr-pd-3140859941', correctCount: 24, score: 60 }, // VII-3 - AHMAD HAZIQ HUTABARAT (24/40 => 60)
  { studentId: 'usr-pd-3147078578', correctCount: 32, score: 80 }, // VII-3 - ALIFA DINAR NASUTION (32/40 => 80)
  { studentId: 'usr-pd-0148830323', correctCount: 36, score: 90 }, // VII-3 - AMELIA CHELSEA HUTABARAT (36/40 => 90)
  { studentId: 'usr-pd-3140332113', correctCount: 29, score: 72.5 }, // VII-3 - AMIRAH KHATAMI SAHIRA CANIAGO (29/40 => 72.5)
  { studentId: 'usr-pd-0147625800', correctCount: 33, score: 82.5 }, // VII-3 - ANORA DANISA SIPAHUTAR (33/40 => 82.5)
  { studentId: 'usr-pd-0145269922', correctCount: 35, score: 87.5 }, // VII-3 - ANUGRAH JONA PRATAMA SILABAN (35/40 => 87.5)
  { studentId: 'usr-pd-0148493034', correctCount: 28, score: 70 }, // VII-3 - ATHALIA GRACE PASARIBU (28/40 => 70)
  { studentId: 'usr-pd-3148967736', correctCount: 32, score: 80 }, // VII-3 - AULIA HASBI (32/40 => 80)
  { studentId: 'usr-pd-3135865084', correctCount: 31, score: 77.5 }, // VII-3 - CHAIRA FAYYOLA NADIFAH LUBIS (31/40 => 77.5)
  { studentId: 'usr-pd-3147934013', correctCount: 35, score: 87.5 }, // VII-3 - CHERYL NATHANIA GULO (35/40 => 87.5)
  { studentId: 'usr-pd-3139447510', correctCount: 27, score: 67.5 }, // VII-3 - DELA LASE (27/40 => 67.5)
  { studentId: 'usr-pd-3130159056', correctCount: 36, score: 90 }, // VII-3 - DENDI KURNIAWAN WARUWU (36/40 => 90)
  { studentId: 'usr-pd-3138761442', correctCount: 25, score: 62.5 }, // VII-3 - DEWI ANJANI ZALUKHU (25/40 => 62.5)
  { studentId: 'usr-pd-0147785855', correctCount: 32, score: 80 }, // VII-3 - DIO MARCELLO SIAHAAN (32/40 => 80)
  { studentId: 'usr-pd-3141249257', correctCount: 24, score: 60 }, // VII-3 - FIRLI SAPUTRA ZEBUA (24/40 => 60)
  { studentId: 'usr-pd-3145291373', correctCount: 20, score: 50 }, // VII-3 - HADI IFAN PARMANA PANGGABEAN (20/40 => 50)
  { studentId: 'usr-pd-3144917315', correctCount: 23, score: 57.5 }, // VII-3 - HELMI ZAKI DEWANTO (23/40 => 57.5)
  { studentId: 'usr-pd-3148922414', correctCount: 28, score: 70 }, // VII-3 - INDAH SARI NASUTION (28/40 => 70)
  { studentId: 'usr-pd-3145669754', correctCount: 35, score: 87.5 }, // VII-3 - INDRI SIGALINGGING (35/40 => 87.5)
  { studentId: 'usr-pd-3142642341', correctCount: 33, score: 82.5 }, // VII-3 - INTAN FRIZZILIA NASUTION (33/40 => 82.5)
  { studentId: 'usr-pd-0131123380', correctCount: 39, score: 97.5 }, // VII-3 - IVANA BENETTA TAMBUNAN (39/40 => 97.5)
  { studentId: 'usr-pd-0133076083', correctCount: 30, score: 75 }, // VII-3 - JASON MORGAN SITOHANG (30/40 => 75)
  { studentId: 'usr-pd-3141673390', correctCount: 28, score: 70 }, // VII-3 - JOHANNES KRISTINATA SITOMPUL (28/40 => 70)
  { studentId: 'usr-pd-3124238323', correctCount: 14, score: 35 }, // VII-3 - KHAIRANI TSURAYYA SIAGIAN (14/40 => 35)
  { studentId: 'usr-pd-0141427832', correctCount: 21, score: 52.5 }, // VII-3 - MASTIUR SITOHANG (21/40 => 52.5)
  { studentId: 'usr-pd-3143195786', correctCount: 33, score: 82.5 }, // VII-3 - PATRA IMMANUEL SIHOMBING (33/40 => 82.5)
  { studentId: 'usr-pd-3145519075', correctCount: 34, score: 85 }, // VII-3 - RAFAEL SUAREZ SITUMEANG (34/40 => 85)
  { studentId: 'usr-pd-0149710856', correctCount: 31, score: 77.5 }, // VII-3 - REZA YUDHISTIRA SIAHAAN (31/40 => 77.5)
  { studentId: 'usr-pd-3148410113', correctCount: 33, score: 82.5 }, // VII-3 - RIFWAN AQEEL HUTABARAT (33/40 => 82.5)
  { studentId: 'usr-pd-0143520541', correctCount: 27, score: 67.5 }, // VII-3 - RIVALDO NUSA C. HUTAGALUNG (27/40 => 67.5)
  { studentId: 'usr-pd-3140263311', correctCount: 28, score: 70 }, // VII-3 - RIVALDO TANJUNG (28/40 => 70)
  { studentId: 'usr-pd-0149942278', correctCount: 32, score: 80 }, // VII-3 - SAHARA NAFISA SIREGAR (32/40 => 80)
  { studentId: 'usr-pd-3130665768', correctCount: 25, score: 62.5 }, // VII-3 - SALWA ASY SYIFA (25/40 => 62.5)
  { studentId: 'usr-pd-0133871574', correctCount: 30, score: 75 }, // VII-4 - ALTUR GEORGE EDWARD S. (30/40 => 75)
  { studentId: 'usr-pd-3136589684', correctCount: 27, score: 67.5 }, // VII-4 - ARINI WULANDARI (27/40 => 67.5)
  { studentId: 'usr-pd-0145291841', correctCount: 29, score: 72.5 }, // VII-4 - AUDREY VALENCIA MANALU (29/40 => 72.5)
  { studentId: 'usr-pd-0135912903', correctCount: 30, score: 75 }, // VII-4 - AZZAHRA AQILA TAUFIQ AKBAR (30/40 => 75)
  { studentId: 'usr-pd-0141748084', correctCount: 33, score: 82.5 }, // VII-4 - BESTIND VANDUIKA PASARIBU (33/40 => 82.5)
  { studentId: 'usr-pd-3135476970', correctCount: 31, score: 77.5 }, // VII-4 - CARMEIONNA DARISSA MANULLANG (31/40 => 77.5)
  { studentId: 'usr-pd-3130671837', correctCount: 15, score: 37.5 }, // VII-4 - DAFFA HAFIZH SIREGAR (15/40 => 37.5)
  { studentId: 'usr-pd-3140509212', correctCount: 23, score: 57.5 }, // VII-4 - DHAFFIN RAFARDHAN HIDAYAT (23/40 => 57.5)
  { studentId: 'usr-pd-0148651799', correctCount: 29, score: 72.5 }, // VII-4 - DHEO RIVANDI MANALU (29/40 => 72.5)
  { studentId: 'usr-pd-3146197664', correctCount: 26, score: 65 }, // VII-4 - FAUZAN AL GHAURY HUTABARAT (26/40 => 65)
  { studentId: 'usr-pd-3142717839', correctCount: 26, score: 65 }, // VII-4 - FAZAR NAHRUL HAYAT PANGGABEAN (26/40 => 65)
  { studentId: 'usr-pd-0142609828', correctCount: 31, score: 77.5 }, // VII-4 - FELICIA FEBE SHAKILA SITORUS (31/40 => 77.5)
  { studentId: 'usr-pd-0132809114', correctCount: 29, score: 72.5 }, // VII-4 - GIOVANNI R ANGELO LUBIS (29/40 => 72.5)
  { studentId: 'usr-pd-3140128275', correctCount: 24, score: 60 }, // VII-4 - HAFIZH AL FARIZ TAMBUNAN (24/40 => 60)
  { studentId: 'usr-pd-3142342326', correctCount: 12, score: 30 }, // VII-4 - HUZAIFAH SASMITA LUBIS (12/40 => 30)
  { studentId: 'usr-pd-3132147975', correctCount: 25, score: 62.5 }, // VII-4 - JOFAN HALOMOAN (25/40 => 62.5)
  { studentId: 'usr-pd-0138910793', correctCount: 30, score: 75 }, // VII-4 - JOSUA Z. HUTAGALUNG (30/40 => 75)
  { studentId: 'usr-pd-0144302194', correctCount: 24, score: 60 }, // VII-4 - LOVELY ZEIDA Q. LUMBANTOBING (24/40 => 60)
  { studentId: 'usr-pd-3137592103', correctCount: 33, score: 82.5 }, // VII-4 - LUISA STEPHANY BATUBARA (33/40 => 82.5)
  { studentId: 'usr-pd-0146872371', correctCount: 23, score: 57.5 }, // VII-4 - MACQUEEN RAFAEL PANE (23/40 => 57.5)
  { studentId: 'usr-pd-3140353548', correctCount: 29, score: 72.5 }, // VII-4 - NAYLA FITRYAH (29/40 => 72.5)
  { studentId: 'usr-pd-3142622358', correctCount: 33, score: 82.5 }, // VII-4 - NIHITA PASKAWATI SITUMORANG (33/40 => 82.5)
  { studentId: 'usr-pd-3139810132', correctCount: 28, score: 70 }, // VII-4 - NOVA JUDIKA HUTAURUK (28/40 => 70)
  { studentId: 'usr-pd-3130741153', correctCount: 23, score: 57.5 }, // VII-4 - NUR ASYIFAH HUTABARAT (23/40 => 57.5)
  { studentId: 'usr-pd-3137881054', correctCount: 27, score: 67.5 }, // VII-4 - PRATAMA ALFINO PANDUWINOTO (27/40 => 67.5)
  { studentId: 'usr-pd-3140934917', correctCount: 32, score: 80 }, // VII-4 - PRAYOGA WIJAYA DWI PUTRA (32/40 => 80)
  { studentId: 'usr-pd-3142477645', correctCount: 31, score: 77.5 }, // VII-4 - PUAN GOGO AGATHA LUMBANTORUAN (31/40 => 77.5)
  { studentId: 'usr-pd-0142381915', correctCount: 27, score: 67.5 }, // VII-4 - QHAIRA HADEEQA A. ARTHANIA (27/40 => 67.5)
  { studentId: 'usr-pd-0133851143', correctCount: 27, score: 67.5 }, // VII-4 - RASTI AYUNDA TAMPUBOLON (27/40 => 67.5)
  { studentId: 'usr-pd-3142581646', correctCount: 31, score: 77.5 }, // VII-4 - REZA HABIBI MENDROFA (31/40 => 77.5)
  { studentId: 'usr-pd-0142945626', correctCount: 32, score: 80 }, // VII-4 - SEANDY ROBERT S.M.SIANIPAR (32/40 => 80)
  { studentId: 'usr-pd-3142425721', correctCount: 25, score: 62.5 }, // VII-4 - SYAHRINI SIMATUPANG (25/40 => 62.5)
  { studentId: 'usr-pd-3138449889', correctCount: 18, score: 45 }, // VII-4 - YASMIN NASUTION (18/40 => 45)
  { studentId: 'usr-pd-3148317917', correctCount: 31, score: 77.5 }, // VII-5 - ALVIN JOE MARBUN (77.5)
  { studentId: 'usr-pd-3140123724', correctCount: 18, score: 45 }, // VII-5 - AMAR FANDU TANJUNG (45)
  { studentId: 'usr-pd-0147302410', correctCount: 37, score: 92.5 }, // VII-5 - ANGGUN SAH PUTRI LASE (92.5)
  { studentId: 'usr-pd-0148374553', correctCount: 26, score: 65 }, // VII-5 - ARGA TIFANI HUTABARAT (65)
  { studentId: 'usr-pd-0144247928', correctCount: 29, score: 72.5 }, // VII-5 - ARLAND NADIAU SIHITE (29/40 => 72.5; kosong di daftar terbaru, dipertahankan)
  { studentId: 'usr-pd-3145891146', correctCount: 36, score: 90 }, // VII-5 - ARYA ARDANTA PAKPAHAN (90)
  { studentId: 'usr-pd-0145848733', correctCount: 40, score: 100 }, // VII-5 - AXELLA DAMETTA MANALU (100)
  { studentId: 'usr-pd-0137538634', correctCount: 34, score: 85 }, // VII-5 - BELLA ASTRIVO BATUBARA (85)
  { studentId: 'usr-pd-3148814628', correctCount: 34, score: 85 }, // VII-5 - CHRISTOFEL KYRIE ELEISON SIAHAAN (85)
  { studentId: 'usr-pd-3139788339', correctCount: 38, score: 95 }, // VII-5 - DAMAR RIZKY APRILIYO (95)
  { studentId: 'usr-pd-0131348704', correctCount: 35, score: 87.5 }, // VII-5 - DERYS MAWARNI TAMPUBOLON (87.5)
  { studentId: 'usr-pd-3147104539', correctCount: 36, score: 90 }, // VII-5 - DWI NATASYA BR SIAGIAN (90)
  { studentId: 'usr-pd-3145972164', correctCount: 37, score: 92.5 }, // VII-5 - ELISABETH CHRISTINE HUTAGALUNG (92.5)
  { studentId: 'usr-pd-3134273548', correctCount: 26, score: 65.5 }, // VII-5 - ENJELIKA MENDROFA (65.5)
  { studentId: 'usr-pd-3140608125', correctCount: 29, score: 72.5 }, // VII-5 - FARHAN PRASISTA CANIAGO (72.5)
  { studentId: 'usr-pd-0132780170', correctCount: 32, score: 80 }, // VII-5 - FEBIOLA ANGELICA BR SILABAN (80)
  { studentId: 'usr-pd-0146505265', correctCount: 31, score: 77.5 }, // VII-5 - FELIX RAFAEL MANGIRING PURBA (77.5)
  { studentId: 'usr-pd-3144674768', correctCount: 29, score: 72.5 }, // VII-5 - HAFIZ ADITYA SIMATUPANG (72.5)
  { studentId: 'usr-pd-3148319856', correctCount: 34, score: 85 }, // VII-5 - KARIN OKTAPIA ZEBUA (85)
  { studentId: 'usr-pd-0145945552', correctCount: 34, score: 85 }, // VII-5 - KAYLA CALISTA (85)
  { studentId: 'usr-pd-3140961270', correctCount: 29, score: 72.5 }, // VII-5 - MUHAMMAD HAFIZ F. SIMANUNGKALIT (72.5)
  { studentId: 'usr-pd-3131587764', correctCount: 32, score: 80 }, // VII-5 - NEYZAFI YUNA (80)
  { studentId: 'usr-pd-3130532530', correctCount: 32, score: 80 }, // VII-5 - NUNUNG RESTIANA DAMANIK (80)
  { studentId: 'usr-pd-3131212800', correctCount: 32, score: 80 }, // VII-5 - REPANSAH HUTAPEA (80)
  { studentId: 'usr-pd-3138700852', correctCount: 37, score: 92.5 }, // VII-5 - RINDU AFTRI BATUBARA (92.5)
  { studentId: 'usr-pd-3134605722', correctCount: 32, score: 80 }, // VII-5 - SASKIA AMELIA SINAGA (80)
  { studentId: 'usr-pd-3142714186', correctCount: 37, score: 92.5 }, // VII-5 - SENO PRASETYO WIYOKO (92.5)
  { studentId: 'usr-pd-0141071999', correctCount: 8, score: 20 }, // VII-5 - SRI MASTIAN MY MARTINTUS ZALUKHU (20)
  { studentId: 'usr-pd-3136990013', correctCount: 35, score: 87.5 }, // VII-5 - SYAHWA RUKAYYAH (87.5)
  { studentId: 'usr-pd-3143928537', correctCount: 25, score: 62.5 }, // VII-5 - SYARIFAH HASANAH (25/40 => 62.5; kosong di daftar terbaru, dipertahankan)
  { studentId: 'usr-pd-3148442219', correctCount: 31, score: 77.5 }, // VII-5 - WAHYU ABADI PERKASA LUBIS (77.5)
  { studentId: 'usr-pd-0145407679', correctCount: 33, score: 82.5 }, // VII-5 - WENDA YANI CANTIKA SIMATUPANG (82.5)
  { studentId: 'usr-pd-0142618948', correctCount: 36, score: 90 }, // VII-5 - WINNER JOY Y. SIPAHUTAR (90)
  { studentId: 'usr-pd-0133560137', correctCount: 28, score: 70 }, // VII-5 - M. GELBRIN AL-BAQI HASIBUAN [MUHAMMAD GEBRIN] (70)
  { studentId: 'usr-pd-3142812607', correctCount: 37, score: 92.5 }, // VII-5 - MUHAMMAD IQBAL TANJUNG (92.5)
  { studentId: 'usr-pd-3147115984', correctCount: 18, score: 45 }, // VII-6 - ABDUL SAHLAN PASARIBU (18/40 => 45)
  { studentId: 'usr-pd-3139537319', correctCount: 23, score: 57.5 }, // VII-6 - ALWI ANSYAH HUTASUHUT (23/40 => 57.5)
  { studentId: 'usr-pd-0134520536', correctCount: 20, score: 50 }, // VII-6 - AMELIA ELISABET SIMAMORA (20/40 => 50)
  { studentId: 'usr-pd-0128012155', correctCount: 25, score: 62.5 }, // VII-6 - ANGGI KARUNIA LASE (25/40 => 62.5)
  { studentId: 'usr-pd-3143820775', correctCount: 16, score: 40 }, // VII-6 - AQILA DWI SAPUTRI DAULAY (16/40 => 40)
  { studentId: 'usr-pd-3141396980', correctCount: 25, score: 62.5 }, // VII-6 - ARGA PASARIBU (25/40 => 62.5)
  { studentId: 'usr-pd-0143869139', correctCount: 23, score: 57.5 }, // VII-6 - AZZA SADIQAH (23/40 => 57.5)
  { studentId: 'usr-pd-0147475244', correctCount: 34, score: 85 }, // VII-6 - BELVANYA SECILLIA LUMBAN TOBING (34/40 => 85)
  { studentId: 'usr-pd-0147759647', correctCount: 31, score: 77.5 }, // VII-6 - DIKY MARTUA YEHEZKIEL PARDEDE (31/40 => 77.5)
  { studentId: 'usr-pd-3142193414', correctCount: 21, score: 52.5 }, // VII-6 - ENZEL HASANAH PUTRI LUBIS (21/40 => 52.5)
  { studentId: 'usr-pd-0131379330', correctCount: 29, score: 72.5 }, // VII-6 - EUNIKE AFLIYANTI SARAGIH (29/40 => 72.5)
  { studentId: 'usr-pd-0144012189', correctCount: 21, score: 52.5 }, // VII-6 - FIRLIYANI GEA (21/40 => 52.5)
  { studentId: 'usr-pd-0136429651', correctCount: 28, score: 70 }, // VII-6 - GERAL SITOMPUL (28/40 => 70)
  { studentId: 'usr-pd-0144226032', correctCount: 29, score: 72.5 }, // VII-6 - GLANZ JADEN PANGGABEAN (29/40 => 72.5)
  { studentId: 'usr-pd-0144250882', correctCount: 30, score: 75 }, // VII-6 - HASIAN MANURUNG (30/40 => 75)
  { studentId: 'usr-pd-0142724424', correctCount: 25, score: 62.5 }, // VII-6 - LIONEL ABRAHAM PANGGABEAN (25/40 => 62.5)
  { studentId: 'usr-pd-0143659081', correctCount: 29, score: 72.5 }, // VII-6 - MUTIARA ARIQA PUTRI (29/40 => 72.5)
  { studentId: 'usr-pd-3147976237', correctCount: 16, score: 40 }, // VII-6 - PANGERAN RIDHO (16/40 => 40)
  { studentId: 'usr-pd-3147770937', correctCount: 18, score: 45 }, // VII-6 - RIDWAN NASUTION (18/40 => 45)
  { studentId: 'usr-pd-3148266979', correctCount: 12, score: 30 }, // VII-6 - RIFKI AL SHALIH SIKUMBANG (12/40 => 30)
  { studentId: 'usr-pd-3137698660', correctCount: 31, score: 77.5 }, // VII-6 - RUT CINTA YULINA SILABAN (31/40 => 77.5)
  { studentId: 'usr-pd-0138940781', correctCount: 27, score: 67.5 }, // VII-6 - SALSABILA HASIAN (27/40 => 67.5)
  { studentId: 'usr-pd-0149178298', correctCount: 23, score: 57.5 }, // VII-6 - SAURMAULINA WARUWU (23/40 => 57.5)
  { studentId: 'usr-pd-3145222253', correctCount: 23, score: 57.5 }, // VII-6 - SRI HADIVA NAINGGOLAN (23/40 => 57.5)
  { studentId: 'usr-pd-3145441317', correctCount: 20, score: 50 }, // VII-6 - SYIFA SALSABILA TAMPUBOLON (20/40 => 50)
  { studentId: 'usr-pd-3140739977', correctCount: 25, score: 62.5 }, // VII-6 - ZIKRY KURNIAWAN HARAHAP (25/40 => 62.5)
  { studentId: 'usr-pd-3148029734', correctCount: 24, score: 60 }, // VII-7 - ANGELIA HONESTYNA SIPAHUTAR (24/40 => 60)
  { studentId: 'usr-pd-3137894301', correctCount: 25, score: 62.5 }, // VII-7 - ANJAS PUTRA ALBERT LUBIS (25/40 => 62.5)
  { studentId: 'usr-pd-3132157688', correctCount: 23, score: 57.5 }, // VII-7 - AQNIEZKY KHANSA HARAHAP (23/40 => 57.5)
  { studentId: 'usr-pd-0144942075', correctCount: 24, score: 60 }, // VII-7 - AXEL SITUMEANG (24/40 => 60)
  { studentId: 'usr-pd-0142971063', correctCount: 31, score: 77.5 }, // VII-7 - AZALIA IYEN KRISHENA SIMANJUNTAK (31/40 => 77.5)
  { studentId: 'usr-pd-3138395628', correctCount: 27, score: 67.5 }, // VII-7 - AZRA MAULIKA HUTAGALUNG (27/40 => 67.5)
  { studentId: 'usr-pd-3148189539', correctCount: 19, score: 47.5 }, // VII-7 - CAHAYA NADIN (19/40 => 47.5)
  { studentId: 'usr-pd-3149711544', correctCount: 27, score: 67.5 }, // VII-7 - CINDI AULIA RAHMAH (27/40 => 67.5)
  { studentId: 'usr-pd-0121872446', correctCount: 27, score: 67.5 }, // VII-7 - DESITA RAHMI (27/40 => 67.5)
  { studentId: 'usr-pd-3144997973', correctCount: 31, score: 77.5 }, // VII-7 - EVAN PRATAMA HUTABARAT (31/40 => 77.5)
  { studentId: 'usr-pd-3145767925', correctCount: 21, score: 52.5 }, // VII-7 - GRACE CELIN BR HUTAGALUNG (21/40 => 52.5)
  { studentId: 'usr-pd-3143559485', correctCount: 25, score: 62.5 }, // VII-7 - HAN SIPAHUTAR (25/40 => 62.5)
  { studentId: 'usr-pd-3148258538', correctCount: 25, score: 62.5 }, // VII-7 - KAYLA BELQIS PANGGABEAN (25/40 => 62.5)
  { studentId: 'usr-pd-3159876351', correctCount: 21, score: 52.5 }, // VII-7 - MUJUR GUNAWAN SO (21/40 => 52.5)
  { studentId: 'usr-pd-3148479693', correctCount: 20, score: 50 }, // VII-7 - NAZWAR MAULIDA (20/40 => 50)
  { studentId: 'usr-pd-3130524444', correctCount: 25, score: 62.5 }, // VII-7 - PANDAWA MUDA TANJUNG (25/40 => 62.5)
  { studentId: 'usr-pd-3142172524', correctCount: 29, score: 72.5 }, // VII-7 - PUTRA ZILIWU (29/40 => 72.5)
  { studentId: 'usr-pd-3148034237', correctCount: 25, score: 62.5 }, // VII-7 - PUTRI NANDA MENDROFA (25/40 => 62.5)
  { studentId: 'usr-pd-3147330746', correctCount: 30, score: 75 }, // VII-7 - RAJA ALFATIH SITUMEANG (30/40 => 75)
  { studentId: 'usr-pd-0134563935', correctCount: 23, score: 57.5 }, // VII-7 - RAQIL AL GIFARY (23/40 => 57.5)
  { studentId: 'usr-pd-0133523000', correctCount: 27, score: 67.5 }, // VII-7 - RICKY WILLIAM FU'NF SILALAHI (27/40 => 67.5)
  { studentId: 'usr-pd-3137560925', correctCount: 15, score: 37.5 }, // VII-7 - RIFQI ASYRAF PRATAMA (15/40 => 37.5)
  { studentId: 'usr-pd-3146514435', correctCount: 27, score: 67.5 }, // VII-7 - SARAH LUCIA SILALAHI (27/40 => 67.5)
  { studentId: 'usr-pd-0142953028', correctCount: 27, score: 67.5 }, // VII-7 - SHANIA LESTARI SIMAMORA (27/40 => 67.5)
  { studentId: 'usr-pd-0134655812', correctCount: 30, score: 75 }, // VII-7 - SOPIA ELISABET SIREGAR (30/40 => 75)
  { studentId: 'usr-pd-0146734915', correctCount: 11, score: 27.5 }, // VII-7 - WAHYU APRILLIO HUTABARAT (11/40 => 27.5)
  { studentId: 'usr-pd-3144381006', correctCount: 32, score: 80 }, // VII-7 - YULI AKILA (32/40 => 80)
  { studentId: 'usr-pd-0148533553', correctCount: 36, score: 90 }, // VII-7 - ZAYRAH HAQ (36/40 => 90)
  { studentId: 'usr-pd-0147263550', correctCount: 24, score: 60 }, // VII-8 - ABDI EL ROULIANTA PANGGABEAN (24/40 => 60)
  { studentId: 'usr-pd-0143885539', correctCount: 13, score: 32.5 }, // VII-8 - ADI PERKASA SITOMPUL (13/40 => 32.5)
  { studentId: 'usr-pd-3135160711', correctCount: 20, score: 50 }, // VII-8 - AFIKA VIOLETA (20/40 => 50)
  { studentId: 'usr-pd-0143475152', correctCount: 21, score: 52.5 }, // VII-8 - BERLIAN GRACE TUMANGGOR (21/40 => 52.5)
  { studentId: 'usr-pd-0143481726', correctCount: 34, score: 85 }, // VII-8 - BILQIS ANGGRAINI (34/40 => 85)
  { studentId: 'usr-pd-0149991383', correctCount: 23, score: 57.5 }, // VII-8 - CINDI SYAHRANI PANJAITAN (23/40 => 57.5)
  { studentId: 'usr-pd-3131215755', correctCount: 26, score: 65 }, // VII-8 - DENNY CHRISTIAN (26/40 => 65)
  { studentId: 'usr-pd-3149401812', correctCount: 24, score: 60 }, // VII-8 - DENY ARDAN TANJUNG (24/40 => 60)
  { studentId: 'usr-pd-0131470325', correctCount: 27, score: 67.5 }, // VII-8 - DION FALMA BEST ZEBUA (27/40 => 67.5)
  { studentId: 'usr-pd-3143251014', correctCount: 32, score: 80 }, // VII-8 - EUNIKE PERMATA SIMANULLANG (32/40 => 80)
  { studentId: 'usr-pd-3136806205', correctCount: 28, score: 70 }, // VII-8 - FADLI FIRMANSYAH PANGGABEAN (28/40 => 70)
  { studentId: 'usr-pd-3137747740', correctCount: 21, score: 52.5 }, // VII-8 - IRSYAD AZAKHWAN PANGGABEAN (21/40 => 52.5)
  { studentId: 'usr-pd-3145546397', correctCount: 25, score: 62.5 }, // VII-8 - JHESKIEL SIMANJUNTAK (25/40 => 62.5)
  { studentId: 'usr-pd-3143442900', correctCount: 26, score: 65 }, // VII-8 - KEVIN IRFANSYAH SINAMBELA (26/40 => 65)
  { studentId: 'usr-pd-3140841226', correctCount: 19, score: 47.5 }, // VII-8 - KEYLA SYARIAH ZAI (19/40 => 47.5)
  { studentId: 'usr-pd-0147692305', correctCount: 25, score: 62.5 }, // VII-8 - MIFTAULI RISDI YANTI NABABAN (25/40 => 62.5)
  { studentId: 'usr-pd-3143358570', correctCount: 29, score: 72.5 }, // VII-8 - NATASYA MEISA HUTASOIT (29/40 => 72.5)
  { studentId: 'usr-pd-3148304423', correctCount: 18, score: 45 }, // VII-8 - NICOLAS GEVO SIDABUKKE (18/40 => 45)
  { studentId: 'usr-pd-3149472950', correctCount: 16, score: 40 }, // VII-8 - NUR HAVIZA ANGRAINI SIMATUPANG (16/40 => 40)
  { studentId: 'usr-pd-3141965095', correctCount: 24, score: 60 }, // VII-8 - ORYZA SATIVA AL-GHIFARI (24/40 => 60)
  { studentId: 'usr-pd-3142090398', correctCount: 28, score: 70 }, // VII-8 - PUDAN M. RISKI SIMANULLANG (28/40 => 70)
  { studentId: 'usr-pd-3145017424', correctCount: 25, score: 62.5 }, // VII-8 - RIADO ANJELITA GULO (25/40 => 62.5)
  { studentId: 'usr-pd-0145285358', correctCount: 29, score: 72.5 }, // VII-8 - ROMA ULI NAINGGOLAN (29/40 => 72.5)
  { studentId: 'usr-pd-0143530499', correctCount: 18, score: 45 }, // VII-8 - SUCI AMELIA SIMAMORA (18/40 => 45)
  { studentId: 'usr-pd-0149536786', correctCount: 21, score: 52.5 }, // VII-8 - THEOFILUS GULO (21/40 => 52.5)
  { studentId: 'usr-pd-3145222571', correctCount: 23, score: 57.5 }, // VII-8 - VIO YESSELIN SINAMBELA (23/40 => 57.5)
  // Susulan IPS Kelas VII (VII-6, VII-7, VII-8) dari guru mapel
  { studentId: 'usr-pd-0137444132', correctCount: 19, score: 47.5 }, // VII-6 - RIVANO OKTAVIAN NAIBAHO (19/40 => 47.5)
  { studentId: 'usr-pd-3149298663', correctCount: 19, score: 47.5 }, // VII-6 - ICA AYUNA AFANDI [Ica] (19/40 => 47.5)
  { studentId: 'usr-pd-0149609979', correctCount: 17, score: 42.5 }, // VII-6 - NICOLAS GABRIELO SAMOSIR (17/40 => 42.5)
  { studentId: 'usr-pd-3148965563', correctCount: 19, score: 47.5 }, // VII-6 - SALSYA RIZKYAH HASUGIAN (19/40 => 47.5)
  { studentId: 'usr-pd-0142898554', correctCount: 24, score: 60 }, // VII-6 - AXL WARDIANSYAH CENDANA (24/40 => 60)
  { studentId: 'usr-pd-3142176650', correctCount: 25, score: 62.5 }, // VII-6 - RAFHAEL MARULITUA SIMAMORA (25/40 => 62.5)
  { studentId: 'usr-pd-3142530032', correctCount: 8, score: 20 }, // VII-6 - ANDIKA SAPUTRA (8/40 => 20)
  { studentId: 'usr-pd-3141484385', correctCount: 26, score: 65 }, // VII-6 - AFDAL MAULANA LASE (26/40 => 65)
  { studentId: 'usr-pd-0142290727', correctCount: 30, score: 75 }, // VII-6 - REY ORLANDO ZIGGY MARPAUNG (30/40 => 75)
  { studentId: 'usr-pd-3143839597', correctCount: 17, score: 42.5 }, // VII-7 - SANDY RAHMANSYAH P. GULO (17/40 => 42.5)
  { studentId: 'usr-pd-0146224235', correctCount: 19, score: 47.5 }, // VII-7 - FIRMAN DAUS ZEBUA (19/40 => 47.5)
  { studentId: 'usr-pd-3135521338', correctCount: 20, score: 50 }, // VII-7 - AFIF AKILA PRANATA NASUTION (20/40 => 50)
  { studentId: 'usr-pd-0142669662', correctCount: 16, score: 40 }, // VII-7 - ARYA ADITYA ALHABSYI DAULAY (16/40 => 40)
  { studentId: 'usr-pd-3130562187', correctCount: 32, score: 80 }, // VII-7 - ENGGERTIKA HUTABARAT (32/40 => 80)
  { studentId: 'usr-pd-3143976797', correctCount: 23, score: 57.5 }, // VII-7 - JOYCE ATIKA BANJARNAHOR (23/40 => 57.5)
  { studentId: 'usr-pd-3143633381', correctCount: 34, score: 85 }, // VII-7 - ASSYIFA DEVI AZZAHRA SITORUS (34/40 => 85)
  { studentId: 'usr-pd-3148728887', correctCount: 23, score: 57.5 }, // VII-8 - CUT MUTIA (23/40 => 57.5)
  { studentId: 'usr-pd-0142991194', correctCount: 24, score: 60 }, // VII-8 - BILQIS ASHARI ZEGA (24/40 => 60)
  { studentId: 'usr-pd-3134265609', correctCount: 21, score: 52.5 }, // VII-8 - HABIBI EL-FATTAH (21/40 => 52.5)
  { studentId: 'usr-pd-0142260991', correctCount: 19, score: 47.5 }, // VII-8 - ASRAFI RADITYA SINULINGGA (19/40 => 47.5)
  { studentId: 'usr-pd-0143827900', correctCount: 11, score: 27.5 }, // VII-8 - LEO MARSEL SIHOMBING (11/40 => 27.5)
  { studentId: 'usr-pd-0142249613', correctCount: 28, score: 70 }, // VII-8 - MAYSHIN ADE CLAUDIA SITOMPUL (28/40 => 70)
  { studentId: 'usr-pd-0145505343', correctCount: 16, score: 40 }, // VII-8 - GHIDEON PRATAMA LUBIS (16/40 => 40)
  { studentId: 'usr-pd-0144799535', correctCount: 25, score: 62.5 }, // VII-8 - ROLAN AGUS SAPUTRA LUBIS (25/40 => 62.5)
  { studentId: 'usr-pd-3149091980', correctCount: 27, score: 67.5 }, // VII-8 - ALIFA RISKI UMAYROH (27/40 => 67.5)
];

// Deduplicate by studentId, always keeping the highest score
const BEST_SCORE_MAP = new Map<string, { correctCount: number; score: number }>();
for (const entry of RAW_IPS_VII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev.score) {
    BEST_SCORE_MAP.set(entry.studentId, { correctCount: entry.correctCount, score: entry.score });
  }
}

export const IPS_VII_IMPORTED_SCORES: IpsViiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, val]) => ({ studentId, correctCount: val.correctCount, score: val.score })
);

export const IPS_VII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  IPS_VII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export const IPS_VII_5_AUTHORITATIVE_STUDENT_IDS = new Set<string>([
  'usr-pd-3148317917',
  'usr-pd-3140123724',
  'usr-pd-0147302410',
  'usr-pd-0148374553',
  'usr-pd-3145891146',
  'usr-pd-0145848733',
  'usr-pd-0137538634',
  'usr-pd-3148814628',
  'usr-pd-3139788339',
  'usr-pd-0131348704',
  'usr-pd-3147104539',
  'usr-pd-3145972164',
  'usr-pd-3134273548',
  'usr-pd-3140608125',
  'usr-pd-0132780170',
  'usr-pd-0146505265',
  'usr-pd-3144674768',
  'usr-pd-3148319856',
  'usr-pd-0145945552',
  'usr-pd-3140961270',
  'usr-pd-3131587764',
  'usr-pd-3130532530',
  'usr-pd-3131212800',
  'usr-pd-3138700852',
  'usr-pd-3142714186',
  'usr-pd-0141071999',
  'usr-pd-3136990013',
  'usr-pd-3148442219',
  'usr-pd-0145407679',
  'usr-pd-0142618948',
  'usr-pd-0133560137',
  'usr-pd-3142812607',
  'usr-pd-3134605722',
]);

export function buildImportedIpsViiSessions(examDateFallback = '2026-12-08'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of IPS_VII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = entry.correctCount;
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${IPS_VII_EXAM_ID}`,
      examId: IPS_VII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi IPS Kelas VII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi IPS VII (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedIpsViiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Ilmu Pengetahuan Sosial (IPS)',
    code: IPS_VII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'PAS - IPS (VII-1 s/d VII-8)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '08 Des 2026',
    violationsCount: 0,
  };
}
