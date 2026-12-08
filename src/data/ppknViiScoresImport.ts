// Imported official PPKn Kelas VII scores from user spreadsheets (VII-1 through VII-8)
// Skipped 2 blank rows: ARLAND NADIAU SIHITE (VII-5) and ISA IRFANDI SIHOMBING (VII-7)
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PpknViiScoreEntry {
  studentId: string;
  score: number;
}

export const PPKN_VII_EXAM_ID = 'pas-draft-h1-ppkn-vii';

export const PPKN_VII_IMPORTED_SCORES: PpknViiScoreEntry[] = [
  { studentId: 'usr-pd-0149684128', score: 95 }, // VII-1 - AIRIN ZAHIRAH PASARIBU
  { studentId: 'usr-pd-0148190240', score: 92.5 }, // VII-1 - ALVARO GILBERT PARDOSI
  { studentId: 'usr-pd-3143596518', score: 97.5 }, // VII-1 - ASHIFA
  { studentId: 'usr-pd-0141488674', score: 85 }, // VII-1 - BEATRIX DUMARIS SIHOMBING
  { studentId: 'usr-pd-0137963046', score: 80 }, // VII-1 - BONIFACIUS AUBERT SIPAHUTAR
  { studentId: 'usr-pd-0143558115', score: 100 }, // VII-1 - CALYSTA PATRICIA HABEAHAN
  { studentId: 'usr-pd-0144591496', score: 87.5 }, // VII-1 - CHAEL APRILYO PARDEDE
  { studentId: 'usr-pd-0138536637', score: 87.5 }, // VII-1 - DAREN WINARTO SITUMEANG
  { studentId: 'usr-pd-0146333104', score: 75 }, // VII-1 - DIGARA ARSENIO NATHAN MEHA
  { studentId: 'usr-pd-3135153419', score: 97.5 }, // VII-1 - DIMETRIUS SINAGA
  { studentId: 'usr-pd-0142642703', score: 97.5 }, // VII-1 - ESTER AMELIA SIREGAR
  { studentId: 'usr-pd-0145947854', score: 87.5 }, // VII-1 - EVANDRO NATHANAEL SIRINGO RINGO
  { studentId: 'usr-pd-0143328850', score: 77.5 }, // VII-1 - GENESIA AGUSTINA SILALAHI
  { studentId: 'usr-pd-0134965466', score: 75 }, // VII-1 - GERALD MANGARAJA NADAPDAP
  { studentId: 'usr-pd-3132913083', score: 80 }, // VII-1 - GILBERT HUTAGAOL
  { studentId: 'usr-pd-3141960212', score: 95 }, // VII-1 - HAFIZA SHIDQIA SINAGA
  { studentId: 'usr-pd-0134004815', score: 85 }, // VII-1 - IKA ASARYA MARPAUNG
  { studentId: 'usr-pd-3141264859', score: 57.5 }, // VII-1 - ILHAM SIDDIK SYAPUTRA HUTAURUK
  { studentId: 'usr-pd-0147034891', score: 97.5 }, // VII-1 - IVANA ALITHZA HUTABARAT
  { studentId: 'usr-pd-3144784610', score: 67.5 }, // VII-1 - IVANA AVIGAIL PANJAITAN
  { studentId: 'usr-pd-0147578545', score: 97.5 }, // VII-1 - KANIA ATHIFA DERMAWAN
  { studentId: 'usr-pd-3141594032', score: 97.5 }, // VII-1 - KHAIRUNNISYAH MEIDINA SIREGAR
  { studentId: 'usr-pd-0146073104', score: 100 }, // VII-1 - PRISCILLA HARIETTA SARAGIH
  { studentId: 'usr-pd-3145122906', score: 92.5 }, // VII-1 - PUTRI HANAYUDA HUTAGALUNG
  { studentId: 'usr-pd-0133459615', score: 75 }, // VII-1 - RAFAEL KRISTIAN GEA
  { studentId: 'usr-pd-3141629000', score: 60 }, // VII-1 - RANDI CAHYADI SYAHPUTRA TANJUNG
  { studentId: 'usr-pd-0141253925', score: 70 }, // VII-1 - REYMAR BENYDIKTUS SIBURIAN
  { studentId: 'usr-pd-0148932093', score: 100 }, // VII-1 - SOFIE MIKAELA BATUBARA
  { studentId: 'usr-pd-0141989037', score: 92.5 }, // VII-1 - SOJUAON DOMINGGOS SIANTURI
  { studentId: 'usr-pd-0142693591', score: 95 }, // VII-1 - SYALOM JOHAN NATIGOR SIMAMORA
  { studentId: 'usr-pd-0145643653', score: 87.5 }, // VII-1 - YESKA KARNIA SIAHAAN
  { studentId: 'usr-pd-3144860655', score: 75 }, // VII-1 - ZAFRAN AL FARIZI WIBOWO
  { studentId: 'usr-pd-0143162782', score: 82.5 }, // VII-1 - PHILLIP LEGIESTO PRADIPTA SIREGAR
  { studentId: 'usr-pd-3134582094', score: 85 }, // VII-1 - HANDRA AZKA AULIA TANJUNG
  { studentId: 'usr-pd-3142848459', score: 77.5 }, // VII-1 - AIRA DARMAYANTI
  { studentId: 'usr-pd-0143104914', score: 82.5 }, // VII-2 - ADELINA SWILA T. SIREGAR
  { studentId: 'usr-pd-0137055950', score: 92.5 }, // VII-2 - ALVARO GAVRIEL SIHOMBING
  { studentId: 'usr-pd-0149560946', score: 75 }, // VII-2 - ANINDYA MICHAELA D. SIMANJUNTAK
  { studentId: 'usr-pd-0143878502', score: 100 }, // VII-2 - ANNORA JOVITA SINAGA
  { studentId: 'usr-pd-0143456193', score: 95 }, // VII-2 - CAESAR BAUTISTA HUTABARAT
  { studentId: 'usr-pd-0136321016', score: 95 }, // VII-2 - DHEA ANGELIKA SIBARANI
  { studentId: 'usr-pd-0139166648', score: 95 }, // VII-2 - EMALIYAH LESTARI SIPAHUTAR
  { studentId: 'usr-pd-0136405120', score: 90 }, // VII-2 - EVALEN CALISA GABE SIREGAR
  { studentId: 'usr-pd-0136295681', score: 82.5 }, // VII-2 - FRANKENSTEIN LUMBANTOBING
  { studentId: 'usr-pd-0139260789', score: 85 }, // VII-2 - GIZELLE NATHANIA LUBIS
  { studentId: 'usr-pd-0148473023', score: 92.5 }, // VII-2 - GRATIA NOELA MANURUNG
  { studentId: 'usr-pd-3140333815', score: 77.5 }, // VII-2 - HASAN ABDULLAH PASARIBU
  { studentId: 'usr-pd-3130663288', score: 77.5 }, // VII-2 - IKHSAN HAFIDZ MANIK
  { studentId: 'usr-pd-3144078011', score: 92.5 }, // VII-2 - INDAH PRATIWI NASUTION
  { studentId: 'usr-pd-0148511146', score: 70 }, // VII-2 - IRENE SERMA GISELA PURBA
  { studentId: 'usr-pd-0145788597', score: 92.5 }, // VII-2 - LIEMTIO GORDYS M. SIMARMATA
  { studentId: 'usr-pd-0143541327', score: 85 }, // VII-2 - LUISA SIMAMORA
  { studentId: 'usr-pd-0142175124', score: 87.5 }, // VII-2 - MARCELLINO GREGORIUS SIHOMBING
  { studentId: 'usr-pd-0141194175', score: 92.5 }, // VII-2 - MOSES CRISTOPHER HUTAGALUNG
  { studentId: 'usr-pd-3149151923', score: 77.5 }, // VII-2 - MUHAMMAD BAGAS ALFIQRI LUBIS
  { studentId: 'usr-pd-0131882740', score: 55 }, // VII-2 - NATANIEL ALVIN GULTOM
  { studentId: 'usr-pd-0148773514', score: 92.5 }, // VII-2 - NOEL SEBASTIAN SITUMEANG
  { studentId: 'usr-pd-3144275137', score: 90 }, // VII-2 - NURZHATIA
  { studentId: 'usr-pd-3141042673', score: 70 }, // VII-2 - RAFA ANDREAN SATRIA PASARIBU
  { studentId: 'usr-pd-3148980138', score: 100 }, // VII-2 - RAFIFAH RIFDA BATUBARA
  { studentId: 'usr-pd-3147783122', score: 75 }, // VII-2 - RAIZKY ARRIM NASUTION
  { studentId: 'usr-pd-3149523950', score: 80 }, // VII-2 - RAISYAH AMANDA
  { studentId: 'usr-pd-3140494927', score: 72.5 }, // VII-2 - RAYSAN APANDI S.
  { studentId: 'usr-pd-0145729745', score: 82.5 }, // VII-2 - RENATA CARLISE BENNETA SIALLAGAN
  { studentId: 'usr-pd-3142584603', score: 75 }, // VII-2 - TAUFIK HIDAYAT
  { studentId: 'usr-pd-0146171696', score: 92.5 }, // VII-2 - TRISTAN YEHONADOV SINAGA
  { studentId: 'usr-pd-3147566166', score: 92.5 }, // VII-2 - VANDI WINATA GEA
  { studentId: 'usr-pd-0141703232', score: 85 }, // VII-2 - BERKAT MIKAEL CORNELIUS BERUTU
  { studentId: 'usr-pd-0142874995', score: 90 }, // VII-2 - DEA ALEEZA PUTRI RAMBE
  { studentId: 'usr-pd-0147727945', score: 87.5 }, // VII-2 - ARTHA CHRISTY HUTABARAT
  { studentId: 'usr-pd-3143438012', score: 92.5 }, // VII-2 - ARSYIL HAUZANNABIL HUTABARAT
  { studentId: 'usr-pd-0136661135', score: 80 }, // VII-3 - ABELIA SEPTRIANDINY PANDIANGAN
  { studentId: 'usr-pd-3140859941', score: 80 }, // VII-3 - AHMAD HAZIQ HUTABARAT
  { studentId: 'usr-pd-3147078578', score: 95 }, // VII-3 - ALIFA DINAR NASUTION
  { studentId: 'usr-pd-3140332113', score: 90 }, // VII-3 - AMIRAH KHATAMI SAHIRA CANIAGO
  { studentId: 'usr-pd-0147625800', score: 92.5 }, // VII-3 - ANORA DANISA SIPAHUTAR
  { studentId: 'usr-pd-0145269922', score: 70 }, // VII-3 - ANUGRAH JONA PRATAMA SILABAN
  { studentId: 'usr-pd-0148493034', score: 97.5 }, // VII-3 - ATHALIA GRACE PASARIBU
  { studentId: 'usr-pd-3148967736', score: 80 }, // VII-3 - AULIA HASBI
  { studentId: 'usr-pd-3135865084', score: 80 }, // VII-3 - CHAIRA FAYYOLA NADIFAH LUBIS
  { studentId: 'usr-pd-3147934013', score: 97 }, // VII-3 - CHERYL NATHANIA GULO
  { studentId: 'usr-pd-3139447510', score: 60 }, // VII-3 - DELA LASE
  { studentId: 'usr-pd-3130159056', score: 100 }, // VII-3 - DENDI KURNIAWAN WARUWU
  { studentId: 'usr-pd-3138761442', score: 60 }, // VII-3 - DEWI ANJANI ZALUKHU
  { studentId: 'usr-pd-0147785855', score: 80 }, // VII-3 - DIO MARCELLO SIAHAAN
  { studentId: 'usr-pd-3141249257', score: 90 }, // VII-3 - FIRLI SAPUTRA ZEBUA
  { studentId: 'usr-pd-3144917315', score: 75 }, // VII-3 - HELMI ZAKI DEWANTO
  { studentId: 'usr-pd-3145669754', score: 97.5 }, // VII-3 - INDRI SIGALINGGING
  { studentId: 'usr-pd-3148922414', score: 70 }, // VII-3 - INDAH SARI NASUTION
  { studentId: 'usr-pd-3142642341', score: 85 }, // VII-3 - INTAN FRIZZILIA NASUTION
  { studentId: 'usr-pd-0131123380', score: 100 }, // VII-3 - IVANA BENETTA TAMBUNAN
  { studentId: 'usr-pd-0133076083', score: 67.5 }, // VII-3 - JASON MORGAN SITOHANG
  { studentId: 'usr-pd-3141673390', score: 70 }, // VII-3 - JOHANNES KRISTINATA SITOMPUL
  { studentId: 'usr-pd-0146579268', score: 70.5 }, // VII-3 - NABILA ASHILA INAYA
  { studentId: 'usr-pd-3143195786', score: 57.5 }, // VII-3 - PATRA IMMANUEL SIHOMBING
  { studentId: 'usr-pd-3145519075', score: 95 }, // VII-3 - RAFAEL SUAREZ SITUMEANG
  { studentId: 'usr-pd-0149710856', score: 100 }, // VII-3 - REZA YUDHISTIRA SIAHAAN
  { studentId: 'usr-pd-3148410113', score: 51.3 }, // VII-3 - RIFWAN AQEEL HUTABARAT
  { studentId: 'usr-pd-3140263311', score: 75 }, // VII-3 - RIVALDO TANJUNG
  { studentId: 'usr-pd-0149942278', score: 97.5 }, // VII-3 - SAHARA NAFISA SIREGAR
  { studentId: 'usr-pd-3130665768', score: 85 }, // VII-3 - SALWA ASY SYIFA
  { studentId: 'usr-pd-0141427832', score: 90 }, // VII-3 - MASTIUR SITOHANG
  { studentId: 'usr-pd-3130873071', score: 92.5 }, // VII-3 - AGUNG RAJAZA TAMPUBOLON
  { studentId: 'usr-pd-0143520541', score: 65 }, // VII-3 - RIVALDO NUSA C. HUTAGALUNG
  { studentId: 'usr-pd-3124238323', score: 35 }, // VII-3 - KHAIRANI TSURAYYA SIAGIAN
  { studentId: 'usr-pd-0148830323', score: 90.5 }, // VII-3 - AMELIA CHELSEA HUTABARAT
  { studentId: 'usr-pd-3145291373', score: 75 }, // VII-3 - HADI IFAN PARMANA PANGGABEAN
  { studentId: 'usr-pd-0133871574', score: 85 }, // VII-4 - ALTUR GEORGE EDWARD S.
  { studentId: 'usr-pd-3136589684', score: 97.5 }, // VII-4 - ARINI WULANDARI
  { studentId: 'usr-pd-0145291841', score: 100 }, // VII-4 - AUDREY VALENCIA MANALU
  { studentId: 'usr-pd-0135912903', score: 80 }, // VII-4 - AZZAHRA AQILA TAUFIQ AKBAR
  { studentId: 'usr-pd-0141748084', score: 80 }, // VII-4 - BESTIND VANDUIKA PASARIBU
  { studentId: 'usr-pd-3135476970', score: 87.5 }, // VII-4 - CARMEIONNA DARISSA MANULLANG
  { studentId: 'usr-pd-3130671837', score: 95 }, // VII-4 - DAFFA HAFIZH SIREGAR
  { studentId: 'usr-pd-3140509212', score: 95 }, // VII-4 - DHAFFIN RAFARDHAN HIDAYAT
  { studentId: 'usr-pd-0148651799', score: 55 }, // VII-4 - DHEO RIVANDI MANALU
  { studentId: 'usr-pd-3142717839', score: 80 }, // VII-4 - FAZAR NAHRUL HAYAT PANGGABEAN
  { studentId: 'usr-pd-0142609828', score: 100 }, // VII-4 - FELICIA FEBE SHAKILA SITORUS
  { studentId: 'usr-pd-0132809114', score: 80 }, // VII-4 - GIOVANNI R ANGELO LUBIS
  { studentId: 'usr-pd-3140128275', score: 52.5 }, // VII-4 - HAFIZH AL FARIZ TAMBUNAN
  { studentId: 'usr-pd-0149605609', score: 95 }, // VII-4 - JHIO ALFANDRA SITOMPUL
  { studentId: 'usr-pd-0138910793', score: 85 }, // VII-4 - JOSUA Z. HUTAGALUNG
  { studentId: 'usr-pd-3132147975', score: 90 }, // VII-4 - JOFAN HALOMOAN
  { studentId: 'usr-pd-0144302194', score: 90 }, // VII-4 - LOVELY ZEIDA Q. LUMBANTOBING
  { studentId: 'usr-pd-3137592103', score: 97.5 }, // VII-4 - LUISA STEPHANY BATUBARA
  { studentId: 'usr-pd-3140353548', score: 100 }, // VII-4 - NAYLA FITRYAH
  { studentId: 'usr-pd-3142622358', score: 95 }, // VII-4 - NIHITA PASKAWATI SITUMORANG
  { studentId: 'usr-pd-3139810132', score: 92.5 }, // VII-4 - NOVA JUDIKA HUTAURUK
  { studentId: 'usr-pd-3142725106', score: 97 }, // VII-4 - NURHASANA CANIAGO
  { studentId: 'usr-pd-3140934917', score: 92.5 }, // VII-4 - PRAYOGA WIJAYA DWI PUTRA
  { studentId: 'usr-pd-3142477645', score: 100 }, // VII-4 - PUAN GOGO AGATHA LUMBANTORUAN
  { studentId: 'usr-pd-0142381915', score: 95 }, // VII-4 - QHAIRA HADEEQA A. ARTHANIA
  { studentId: 'usr-pd-0133851143', score: 97.5 }, // VII-4 - RASTI AYUNDA TAMPUBOLON
  { studentId: 'usr-pd-3142581646', score: 62.5 }, // VII-4 - REZA HABIBI MENDROFA
  { studentId: 'usr-pd-0142945626', score: 87.5 }, // VII-4 - SEANDY ROBERT S.M.SIANIPAR
  { studentId: 'usr-pd-3142425721', score: 87.5 }, // VII-4 - SYAHRINI SIMATUPANG
  { studentId: 'usr-pd-3138449889', score: 52.5 }, // VII-4 - YASMIN NASUTION
  { studentId: 'usr-pd-3137881054', score: 82.5 }, // VII-4 - PRATAMA ALFINO PANDUWINOTO
  { studentId: 'usr-pd-3142342326', score: 37.5 }, // VII-4 - HUZAIFAH SASMITA LUBIS
  { studentId: 'usr-pd-3130741153', score: 65 }, // VII-4 - NUR ASYIFAH HUTABARAT
  { studentId: 'usr-pd-0146872371', score: 75 }, // VII-4 - MACQUEEN RAFAEL PANE
  { studentId: 'usr-pd-3146197664', score: 97.5 }, // VII-4 - FAUZAN AL GHAURY HUTABARAT
  { studentId: 'usr-pd-3144305692', score: 35 }, // VII-4 - DIRGHAAM HAFIDZ
  { studentId: 'usr-pd-3148317917', score: 77.5 }, // VII-5 - ALVIN JOE MARBUN
  { studentId: 'usr-pd-3140123724', score: 45 }, // VII-5 - AMAR FANDU TANJUNG
  { studentId: 'usr-pd-0147302410', score: 92.5 }, // VII-5 - ANGGUN SAH PUTRI LASE
  { studentId: 'usr-pd-0148374553', score: 65 }, // VII-5 - ARGA TIFANI HUTABARAT
  { studentId: 'usr-pd-3145891146', score: 90 }, // VII-5 - ARYA ARDANTA PAKPAHAN
  { studentId: 'usr-pd-0145848733', score: 100 }, // VII-5 - AXELLA DAMETTA MANALU
  { studentId: 'usr-pd-0137538634', score: 85 }, // VII-5 - BELLA ASTRIVO BATUBARA
  { studentId: 'usr-pd-3148814628', score: 85 }, // VII-5 - CHRISTOFEL KYRIE ELEISON SIAHAAN
  { studentId: 'usr-pd-3139788339', score: 95 }, // VII-5 - DAMAR RIZKY APRILIYO
  { studentId: 'usr-pd-0131348704', score: 87.5 }, // VII-5 - DERYS MAWARNI TAMPUBOLON
  { studentId: 'usr-pd-3147104539', score: 90 }, // VII-5 - DWI NATASYA BR SIAGIAN
  { studentId: 'usr-pd-3145972164', score: 92.5 }, // VII-5 - ELISABETH CHRISTINE HUTAGALUNG
  { studentId: 'usr-pd-3134273548', score: 65.5 }, // VII-5 - ENJELIKA MENDROFA
  { studentId: 'usr-pd-3140608125', score: 72.5 }, // VII-5 - FARHAN PRASISTA CANIAGO
  { studentId: 'usr-pd-0132780170', score: 80 }, // VII-5 - FEBIOLA ANGELICA BR SILABAN
  { studentId: 'usr-pd-0146505265', score: 77.5 }, // VII-5 - FELIX RAFAEL MANGIRING PURBA
  { studentId: 'usr-pd-3144674768', score: 72.5 }, // VII-5 - HAFIZ ADITYA SIMATUPANG
  { studentId: 'usr-pd-3148319856', score: 85 }, // VII-5 - KARIN OKTAPIA ZEBUA
  { studentId: 'usr-pd-0145945552', score: 85 }, // VII-5 - KAYLA CALISTA
  { studentId: 'usr-pd-3140961270', score: 72.5 }, // VII-5 - MUHAMMAD HAFIZ F. SIMANUNGKALIT
  { studentId: 'usr-pd-3131587764', score: 80 }, // VII-5 - NEYZAFI YUNA
  { studentId: 'usr-pd-3130532530', score: 80 }, // VII-5 - NUNUNG RESTIANA DAMANIK
  { studentId: 'usr-pd-3131212800', score: 80 }, // VII-5 - REPANSAH HUTAPEA
  { studentId: 'usr-pd-3138700852', score: 92.5 }, // VII-5 - RINDU AFTRI BATUBARA
  { studentId: 'usr-pd-3134605722', score: 80 }, // VII-5 - SASKIA AMELIA SINAGA
  { studentId: 'usr-pd-3142714186', score: 92.5 }, // VII-5 - SENO PRASETYO WIYOKO
  { studentId: 'usr-pd-0141071999', score: 20 }, // VII-5 - SRI MASTIAN MY MARTINTUS ZALUKHU
  { studentId: 'usr-pd-3136990013', score: 87.5 }, // VII-5 - SYAHWA RUKAYYAH
  { studentId: 'usr-pd-3148442219', score: 77.5 }, // VII-5 - WAHYU ABADI PERKASA LUBIS
  { studentId: 'usr-pd-0145407679', score: 82.5 }, // VII-5 - WENDA YANI CANTIKA SIMATUPANG
  { studentId: 'usr-pd-0142618948', score: 90 }, // VII-5 - WINNER JOY Y. SIPAHUTAR
  { studentId: 'usr-pd-0145922846', score: 80 }, // VII-5 - RIDO EXAUDI SIMANJUNTAK
  { studentId: 'usr-pd-3143928537', score: 70 }, // VII-5 - SYARIFAH HASANAH
  { studentId: 'usr-pd-0133560137', score: 70 }, // VII-5 - M. GELBRIN AL-BAQI HASIBUAN
  { studentId: 'usr-pd-3142812607', score: 92.5 }, // VII-5 - MUHAMMAD IQBAL TANJUNG
  { studentId: 'usr-pd-3147115984', score: 35 }, // VII-6 - ABDUL SAHLAN PASARIBU
  { studentId: 'usr-pd-3139537319', score: 87.5 }, // VII-6 - ALWI ANSYAH HUTASUHUT
  { studentId: 'usr-pd-0134520536', score: 45 }, // VII-6 - AMELIA ELISABET SIMAMORA
  { studentId: 'usr-pd-3142530032', score: 32.5 }, // VII-6 - ANDIKA SAPUTRA
  { studentId: 'usr-pd-3148266979', score: 42.5 }, // VII-6 - RIFKI AL SHALIH SIKUMBANG
  { studentId: 'usr-pd-0128012155', score: 50 }, // VII-6 - ANGGI KARUNIA LASE
  { studentId: 'usr-pd-3143820775', score: 57.5 }, // VII-6 - AQILA DWI SAPUTRI DAULAY
  { studentId: 'usr-pd-3141396980', score: 27.5 }, // VII-6 - ARGA PASARIBU
  { studentId: 'usr-pd-0149024663', score: 50 }, // VII-6 - AVRILLIONY SAULINA PANGGABEAN
  { studentId: 'usr-pd-0142898554', score: 95 }, // VII-6 - AXL WARDIANSYAH CENDANA
  { studentId: 'usr-pd-0143869139', score: 62.5 }, // VII-6 - AZZA SADIQAH
  { studentId: 'usr-pd-0147475244', score: 85 }, // VII-6 - BELVANYA SECILLIA LUMBAN TOBING
  { studentId: 'usr-pd-0147759647', score: 77.5 }, // VII-6 - DIKY MARTUA YEHEZKIEL PARDEDE
  { studentId: 'usr-pd-3142193414', score: 60 }, // VII-6 - ENZEL HASANAH PUTRI LUBIS
  { studentId: 'usr-pd-0131379330', score: 77.5 }, // VII-6 - EUNIKE AFLIYANTI SARAGIH
  { studentId: 'usr-pd-0144012189', score: 80 }, // VII-6 - FIRLIYANI GEA
  { studentId: 'usr-pd-0136429651', score: 80 }, // VII-6 - GERAL SITOMPUL
  { studentId: 'usr-pd-0144226032', score: 72.5 }, // VII-6 - GLANZ JADEN PANGGABEAN
  { studentId: 'usr-pd-0144250882', score: 65 }, // VII-6 - HASIAN MANURUNG
  { studentId: 'usr-pd-0142724424', score: 95 }, // VII-6 - LIONEL ABRAHAM PANGGABEAN
  { studentId: 'usr-pd-0143659081', score: 60 }, // VII-6 - MUTIARA ARIQA PUTRI
  { studentId: 'usr-pd-0149609979', score: 37.5 }, // VII-6 - NICOLAS GABRIELO SAMOSIR
  { studentId: 'usr-pd-3147770937', score: 65 }, // VII-6 - RIDWAN NASUTION
  { studentId: 'usr-pd-0137444132', score: 57.5 }, // VII-6 - RIVANO OKTAVIAN NAIBAHO
  { studentId: 'usr-pd-3137698660', score: 95 }, // VII-6 - RUT CINTA YULINA SILABAN
  { studentId: 'usr-pd-0138940781', score: 67.5 }, // VII-6 - SALSABILA HASIAN
  { studentId: 'usr-pd-3148965563', score: 57.5 }, // VII-6 - SALSYA RIZKYAH HASUGIAN
  { studentId: 'usr-pd-0149178298', score: 82.5 }, // VII-6 - SAURMAULINA WARUWU
  { studentId: 'usr-pd-3145222253', score: 80 }, // VII-6 - SRI HADIVA NAINGGOLAN
  { studentId: 'usr-pd-3145441317', score: 75 }, // VII-6 - SYIFA SALSABILA TAMPUBOLON
  { studentId: 'usr-pd-3140739977', score: 42.5 }, // VII-6 - ZIKRY KURNIAWAN HARAHAP
  { studentId: 'usr-pd-3141484385', score: 50 }, // VII-6 - AFDAL MAULANA LASE
  { studentId: 'usr-pd-3142176650', score: 90 }, // VII-6 - RAFHAEL MARULITUA SIMAMORA
  { studentId: 'usr-pd-0142290727', score: 50 }, // VII-6 - REY ORLANDO ZIGGY MARPAUNG
  { studentId: 'usr-pd-3149298663', score: 47.5 }, // VII-6 - ICA AYUNA AFANDI
  { studentId: 'usr-pd-3147976237', score: 52.5 }, // VII-6 - PANGERAN RIDHO
  { studentId: 'usr-pd-3135521338', score: 65 }, // VII-7 - AFIF AKILA PRANATA NASUTION
  { studentId: 'usr-pd-3148029734', score: 95 }, // VII-7 - ANGELIA HONESTYNA SIPAHUTAR
  { studentId: 'usr-pd-3132157688', score: 72.5 }, // VII-7 - AQNIEZKY KHANSA HARAHAP
  { studentId: 'usr-pd-3143633381', score: 95 }, // VII-7 - ASSYIFA DEVI AZZAHRA SITORUS
  { studentId: 'usr-pd-0144942075', score: 77.5 }, // VII-7 - AXEL SITUMEANG
  { studentId: 'usr-pd-0142971063', score: 100 }, // VII-7 - AZALIA IYEN KRISHENA SIMANJUNTAK
  { studentId: 'usr-pd-3138395628', score: 87.5 }, // VII-7 - AZRA MAULIKA HUTAGALUNG
  { studentId: 'usr-pd-3148189539', score: 42.5 }, // VII-7 - CAHAYA NADIN
  { studentId: 'usr-pd-3149711544', score: 67.5 }, // VII-7 - CINDI AULIA RAHMAH
  { studentId: 'usr-pd-0121872446', score: 83.5 }, // VII-7 - DESITA RAHMI
  { studentId: 'usr-pd-3130562187', score: 97.5 }, // VII-7 - ENGGERTIKA HUTABARAT
  { studentId: 'usr-pd-3144997973', score: 70 }, // VII-7 - EVAN PRATAMA HUTABARAT
  { studentId: 'usr-pd-3145767925', score: 77.5 }, // VII-7 - GRACE CELIN BR HUTAGALUNG
  { studentId: 'usr-pd-3143559485', score: 90 }, // VII-7 - HAN SIPAHUTAR
  { studentId: 'usr-pd-3143976797', score: 80 }, // VII-7 - JOYCE ATIKA BANJARNAHOR
  { studentId: 'usr-pd-3148258538', score: 87.5 }, // VII-7 - KAYLA BELQIS PANGGABEAN
  { studentId: 'usr-pd-3148479693', score: 82.5 }, // VII-7 - NAZWAR MAULIDA
  { studentId: 'usr-pd-3130524444', score: 70 }, // VII-7 - PANDAWA MUDA TANJUNG
  { studentId: 'usr-pd-3142172524', score: 87.5 }, // VII-7 - PUTRA ZILIWU
  { studentId: 'usr-pd-3148034237', score: 75 }, // VII-7 - PUTRI NANDA MENDROFA
  { studentId: 'usr-pd-3147330746', score: 85 }, // VII-7 - RAJA ALFATIH SITUMEANG
  { studentId: 'usr-pd-0134563935', score: 67.5 }, // VII-7 - RAQIL AL GIFARY
  { studentId: 'usr-pd-0142669662', score: 75 }, // VII-7 - ARYA ADITYA ALHABSYI DAULAY
  { studentId: 'usr-pd-0133523000', score: 77.5 }, // VII-7 - RICKY WILLIAM FU'NF SILALAHI
  { studentId: 'usr-pd-3137560925', score: 82.5 }, // VII-7 - RIFQI ASYRAF PRATAMA
  { studentId: 'usr-pd-3159876351', score: 75 }, // VII-7 - MUJUR GUNAWAN SO
  { studentId: 'usr-pd-3146514435', score: 52.5 }, // VII-7 - SARAH LUCIA SILALAHI
  { studentId: 'usr-pd-0142953028', score: 97.5 }, // VII-7 - SHANIA LESTARI SIMAMORA
  { studentId: 'usr-pd-0134655812', score: 82.5 }, // VII-7 - SOPIA ELISABET SIREGAR
  { studentId: 'usr-pd-0146734915', score: 75 }, // VII-7 - WAHYU APRILLIO HUTABARAT
  { studentId: 'usr-pd-3144381006', score: 100 }, // VII-7 - YULI AKILA
  { studentId: 'usr-pd-0148533553', score: 100 }, // VII-7 - ZAYRAH HAQ
  { studentId: 'usr-pd-3137894301', score: 65 }, // VII-7 - ANJAS PUTRA ALBERT LUBIS
  { studentId: 'usr-pd-0146224235', score: 75 }, // VII-7 - FIRMAN DAUS ZEBUA
  { studentId: 'usr-pd-3143839597', score: 60 }, // VII-7 - SANDY RAHMANSYAH P. GULO
  { studentId: 'usr-pd-0147263550', score: 45 }, // VII-8 - ABDI EL ROULIANTA PANGGABEAN
  { studentId: 'usr-pd-0143885539', score: 40 }, // VII-8 - ADI PERKASA SITOMPUL
  { studentId: 'usr-pd-3135160711', score: 72.5 }, // VII-8 - AFIKA VIOLETA
  { studentId: 'usr-pd-3149091980', score: 80 }, // VII-8 - ALIFA RISKI UMAYROH
  { studentId: 'usr-pd-0142260991', score: 80 }, // VII-8 - ASRAFI RADITYA SINULINGGA
  { studentId: 'usr-pd-0149536786', score: 62.5 }, // VII-8 - THEOFILUS GULO
  { studentId: 'usr-pd-0143475152', score: 92.5 }, // VII-8 - BERLIAN GRACE TUMANGGOR
  { studentId: 'usr-pd-0143481726', score: 80 }, // VII-8 - BILQIS ANGGRAINI
  { studentId: 'usr-pd-0142991194', score: 62.5 }, // VII-8 - BILQIS ASHARI ZEGA
  { studentId: 'usr-pd-0149991383', score: 95 }, // VII-8 - CINDI SYAHRANI PANJAITAN
  { studentId: 'usr-pd-3148728887', score: 92.5 }, // VII-8 - CUT MUTIA
  { studentId: 'usr-pd-0143530499', score: 70 }, // VII-8 - SUCI AMELIA SIMAMORA
  { studentId: 'usr-pd-3131215755', score: 62.5 }, // VII-8 - DENNY CHRISTIAN
  { studentId: 'usr-pd-3149401812', score: 92.5 }, // VII-8 - DENY ARDAN TANJUNG
  { studentId: 'usr-pd-0131470325', score: 95 }, // VII-8 - DION FALMA BEST ZEBUA
  { studentId: 'usr-pd-3143251014', score: 80 }, // VII-8 - EUNIKE PERMATA SIMANULLANG
  { studentId: 'usr-pd-3136806205', score: 100 }, // VII-8 - FADLI FIRMANSYAH PANGGABEAN
  { studentId: 'usr-pd-0145505343', score: 95 }, // VII-8 - GHIDEON PRATAMA LUBIS
  { studentId: 'usr-pd-3134265609', score: 85 }, // VII-8 - HABIBI EL-FATTAH
  { studentId: 'usr-pd-3140292554', score: 75 }, // VII-8 - IFKY DZIKRAN ALLYANSA TANJUNG
  { studentId: 'usr-pd-3137747740', score: 92.5 }, // VII-8 - IRSYAD AZAKHWAN PANGGABEAN
  { studentId: 'usr-pd-3145546397', score: 92.5 }, // VII-8 - JHESKIEL SIMANJUNTAK
  { studentId: 'usr-pd-3143442900', score: 82.5 }, // VII-8 - KEVIN IRFANSYAH SINAMBELA
  { studentId: 'usr-pd-3140841226', score: 77.5 }, // VII-8 - KEYLA SYARIAH ZAI
  { studentId: 'usr-pd-3145017424', score: 62.5 }, // VII-8 - RIADO ANJELITA GULO
  { studentId: 'usr-pd-0142249613', score: 95 }, // VII-8 - MAYSHIN ADE CLAUDIA SITOMPUL
  { studentId: 'usr-pd-0147692305', score: 75 }, // VII-8 - MIFTAULI RISDI YANTI NABABAN
  { studentId: 'usr-pd-3143358570', score: 90 }, // VII-8 - NATASYA MEISA HUTASOIT
  { studentId: 'usr-pd-3148304423', score: 70 }, // VII-8 - NICOLAS GEVO SIDABUKKE
  { studentId: 'usr-pd-3149472950', score: 85 }, // VII-8 - NUR HAVIZA ANGRAINI SIMATUPANG
  { studentId: 'usr-pd-3141965095', score: 87.5 }, // VII-8 - ORYZA SATIVA AL-GHIFARI
  { studentId: 'usr-pd-3142090398', score: 62.5 }, // VII-8 - PUDAN M. RISKI SIMANULLANG
  { studentId: 'usr-pd-0144799535', score: 85 }, // VII-8 - ROLAN AGUS SAPUTRA LUBIS
  { studentId: 'usr-pd-0145285358', score: 87.5 }, // VII-8 - ROMA ULI NAINGGOLAN
  { studentId: 'usr-pd-3145222571', score: 75 }, // VII-8 - VIO YESSELIN SINAMBELA
  { studentId: 'usr-pd-0143827900', score: 45 }, // VII-8 - LEO MARSEL SIHOMBING
];

export const PPKN_VII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PPKN_VII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPpknViiSessions(examDateFallback = '2026-12-07'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PPKN_VII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = Math.round((entry.score / 100) * totalQuestionsCount);
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${PPKN_VII_EXAM_ID}`,
      examId: PPKN_VII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi PPKn Kelas VII (Impor Admin)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi PPKn (Impor Admin)',
    });
  }

  return sessions;
}

export function buildImportedPpknViiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)',
    code: PPKN_VII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'Penilaian Akhir Semester - PPKn (Kelas VII)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '07 Des 2026',
    violationsCount: 0,
  };
}

