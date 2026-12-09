// Imported official PPKn Kelas VIII scores from NEW_FORMAT_NILAI_PPKn_PTS_SEM_GANJIL_2026-2027 PDF (VIII-1 through VIII-8)
// Rule: deduplicate duplicates by taking highest score; align PPKn VIII scores to this latest authoritative sheet.
import { ExamSession, StudentSubjectGrade } from '../types/cbt';
import { OFFICIAL_STUDENTS_LIST } from './officialStudentsData';

export interface PpknViiiScoreEntry {
  studentId: string;
  score: number;
}

export const PPKN_VIII_EXAM_ID = 'pas-draft-h1-ppkn-viii';

const RAW_PPKN_VIII_IMPORTED_SCORES: PpknViiiScoreEntry[] = [
  // ==================== VIII-1 (30 siswa bernilai) ====================
  { studentId: 'usr-pd-3122962585', score: 87.5 }, // 1. ADANTA HUTAPEA
  { studentId: 'usr-pd-0135886016', score: 85 },   // 2. Alvaro Yoseph Gavriello Marbun
  { studentId: 'usr-pd-3133459805', score: 100 },  // 3. Alvin Ramon Hutauruk
  { studentId: 'usr-pd-0133220691', score: 97.5 }, // 4. Alyssa Hanna Paskalia Nababan
  { studentId: 'usr-pd-3139627670', score: 77.5 }, // 5. ANGGA
  { studentId: 'usr-pd-0137226051', score: 90 },   // 6. ARYA YEHEZKIEL LUBIS
  { studentId: 'usr-pd-0136160121', score: 82.5 }, // 7. DAVID BRILLIANT SIMORANGKIR
  { studentId: 'usr-pd-0126009222', score: 80 },   // 8. Dea Anggreini Harefa
  { studentId: 'usr-pd-0128148482', score: 92.5 }, // 9. DESTINAWATI SITOHANG
  { studentId: 'usr-pd-0139799975', score: 80 },   // 10. Felicia Pritalia Telaumbanua
  { studentId: 'usr-pd-0135078220', score: 97.5 }, // 11. FELIX NATHAN SITORUS
  { studentId: 'usr-pd-0132908208', score: 87.5 }, // 12. FERDINAN CASIUS HUTABARAT
  { studentId: 'usr-pd-0135191924', score: 82.5 }, // 13. FIORENZA ENGRASIA HUTABARAT
  { studentId: 'usr-pd-0132071110', score: 62.5 }, // 14. FRITZ EVER
  { studentId: 'usr-pd-0138576875', score: 82.5 }, // 15. GAVRIEL SAMY ZWAGERY TARIGAN
  { studentId: 'usr-pd-3136069481', score: 77 },   // 16. Hairul anwar pandiangan
  { studentId: 'usr-pd-3131058275', score: 65 },   // 17. HOMICHA ROLINA SHINE
  { studentId: 'usr-pd-3135205391', score: 97.5 }, // 18. JOIQUIN RAHEL DORNAULI NABABAN
  { studentId: 'usr-pd-0137557379', score: 75 },   // 19. KEVIN RICH LUMBAN GAOL
  { studentId: 'usr-pd-0125090167', score: 100 },  // 20. KYERO HAPOSAN SITANGGANG
  { studentId: 'usr-pd-3136040236', score: 95 },   // 21. Matthew Fazio Tarigan
  { studentId: 'usr-pd-0126676079', score: 87.5 }, // 22. Melania Grace Waruwu
  { studentId: 'usr-pd-260801024', score: 90 },    // 23. NAFISHA EWIFA DAMANIK
  { studentId: 'usr-pd-0136554538', score: 82.5 }, // 24. nicholas hot aro harefa
  { studentId: 'usr-pd-0132607330', score: 95 },   // 25. PANGERAN ARTHUR WIJAYA
  { studentId: 'usr-pd-0135742504', score: 75 },   // 26. SEREPHIN MARGARETHA FEODORA SILABAN
  { studentId: 'usr-pd-3137078860', score: 92.5 }, // 27. STEVANI SARAGI
  { studentId: 'usr-pd-0136535723', score: 90 },   // 28. Viona anastasya simanjuntak
  { studentId: 'usr-pd-3131654946', score: 85 },   // 29. WELLDO TAMBUNAN
  { studentId: 'usr-pd-0137975833', score: 95 },   // 30. Ishak

  // ==================== VIII-2 (32 siswa bernilai, 1 kosong dilewati) ====================
  { studentId: 'usr-pd-3136134319', score: 77.5 }, // 1. Abraham Gunawan
  { studentId: 'usr-pd-0138487845', score: 82.5 }, // 2. ADELLA FELISHA TARIGAN
  { studentId: 'usr-pd-0138399363', score: 97.5 }, // 3. ADITIA PANDIANGAN
  { studentId: 'usr-pd-3135171525', score: 65 },   // 4. cahaya pertiwi sitorus
  { studentId: 'usr-pd-0125043595', score: 87.5 }, // 5. CLEODORA ELYSIA LOMBOE
  { studentId: 'usr-pd-0134058164', score: 72.5 }, // 6. DAVID PANDIANGAN
  { studentId: 'usr-pd-3132874842', score: 72.5 }, // 7. ERSYA FITRI
  { studentId: 'usr-pd-0137642305', score: 67.5 }, // 8. Felicia Yotha Abigail Siallagan
  { studentId: 'usr-pd-0135064123', score: 82.5 }, // 9. JEFRIMAN ZALUKHU
  { studentId: 'usr-pd-0139803944', score: 97.5 }, // 10. KEANO ALVARDOTA MANALU
  { studentId: 'usr-pd-3135934731', score: 87.5 }, // 11. LIONEL ELVARO SIMANGUNSONG
  { studentId: 'usr-pd-3138853305', score: 70 },   // 12. LUISA ANGELINA SEVENIA SINAGA
  { studentId: 'usr-pd-3136876992', score: 85 },   // 13. MARIA VALENTCIA MARSTAR SIPAHUTAR
  { studentId: 'usr-pd-3131394225', score: 85 },   // 14. mei kezia zai
  { studentId: 'usr-pd-3131190652', score: 67.5 }, // 15. MEILISA ZAHRA SIREGAR
  { studentId: 'usr-pd-3134444290', score: 95 },   // 16. MUSLIMAH WAROHMAH SIREGAR
  { studentId: 'usr-pd-0132893288', score: 90 },   // 17. NADIN ANGGINA LEILANI
  { studentId: 'usr-pd-3137973719', score: 60 },   // 18. nadiya Azzahra Sitompul
  { studentId: 'usr-pd-3138838933', score: 67.5 }, // 19. NATASYA MEILITA LUMBAN TOBING
  { studentId: 'usr-pd-0111235049', score: 70 },   // 20. OKTANIA PUTRI FELIA
  { studentId: 'usr-pd-0137101564', score: 95 },   // 21. Paskah shine Juan Hutabarat
  { studentId: 'usr-pd-regina-viii2-034', score: 85 }, // 22. REGINA ELISABETH SITORUS
  { studentId: 'usr-pd-0134722870', score: 77.5 }, // 24. RIBKA ARTALYA SIMANULLANG
  { studentId: 'usr-pd-3137626562', score: 77.5 }, // 25. Rina Kristina pasaribu
  { studentId: 'usr-pd-3139630415', score: 62.5 }, // 26. SALSABILA JAI
  { studentId: 'usr-pd-0131328156', score: 95 },   // 27. Sandy Mikhael
  { studentId: 'usr-pd-0132103413', score: 95 },   // 28. SYAHRIANI NAIBAHO
  { studentId: 'usr-pd-3132013283', score: 92.5 }, // 29. THEOPILUS NATANAEL LUMBAN TOBING
  { studentId: 'usr-pd-3139183864', score: 75 },   // 30. WILLIAM EFENDY HUTAJULU
  { studentId: 'usr-pd-3135138813', score: 92.5 }, // 31. Winner Pasaribu
  { studentId: 'usr-pd-3124072199', score: 87.5 }, // 31. YUSUF ANUGRAH PRATAMA
  { studentId: 'usr-pd-0137047144', score: 97.5 }, // 32. Zevandro Prasatia Sitepu

  // ==================== VIII-3 (32 siswa bernilai, 1 kosong dilewati) ====================
  { studentId: 'usr-pd-0135402280', score: 85 },   // 1. ANGLO HEZRON HABINSARAN TUMANGGOR
  { studentId: 'usr-pd-3134550239', score: 82.5 }, // 2. Arya kent putra siregar
  { studentId: 'usr-pd-0136925579', score: 100 },  // 3. Askana Sakhi W. Panggabean
  { studentId: 'usr-pd-0132600862', score: 100 },  // 4. BRYAN SEBASTIANO SIMANUNGKALIT
  { studentId: 'usr-pd-0122951747', score: 90 },   // 5. Aurelita
  { studentId: 'usr-pd-3132556451', score: 97.5 }, // 6. CATERINA AGAVE SITUMORANG
  { studentId: 'usr-pd-0132763195', score: 100 },  // 7. DEANDRA JESICA PURBA
  { studentId: 'usr-pd-3132061708', score: 70 },   // 8. DENDY TULUS ALDRICHSON SIMANJUNTAK
  { studentId: 'usr-pd-3137247070', score: 95 },   // 9. DIAN KURNIAWAN LASE
  { studentId: 'usr-pd-3132469001', score: 82.5 }, // 10. Dicky Pranatha Simatupang
  { studentId: 'usr-pd-0142165191', score: 82.5 }, // 11. Faisal panggabean
  { studentId: 'usr-pd-0133424803', score: 92.5 }, // 12. Friky Samuel Silaban
  { studentId: 'usr-pd-0136737684', score: 55 },   // 13. Grace Amelia Hutasoit
  { studentId: 'usr-pd-0138392608', score: 70 },   // 14. HELEN JOVITA
  { studentId: 'usr-pd-3137792872', score: 87.5 }, // 15. ICHMA PRATIWI
  { studentId: 'usr-pd-3123718776', score: 85 },   // 16. IREN ASSAFIYAH
  { studentId: 'usr-pd-0138772575', score: 62.5 }, // 17. ISWARA BAZATOGU NDAHA
  { studentId: 'usr-pd-3134899091', score: 97.5 }, // 18. Juita Sitompul
  { studentId: 'usr-pd-3134668791', score: 95 },   // 19. Jeremiah Marques Samosir
  { studentId: 'usr-pd-3137050768', score: 95 },   // 20. keyza zalukhu
  { studentId: 'usr-pd-0135413170', score: 92.5 }, // 21. Mikael tarihoran
  { studentId: 'usr-pd-3136695513', score: 80 },   // 22. Nadira Ramadhani
  { studentId: 'usr-pd-3139242306', score: 87.5 }, // 23. NAFISAH AFRIANI PANGGABEAN
  { studentId: 'usr-pd-0138152017', score: 85 },   // 24. NICHOLAS RAJOKI APRILYO MANALU
  { studentId: 'usr-pd-3124765245', score: 100 },  // 26. SATI waruhu
  { studentId: 'usr-pd-3139808887', score: 95 },   // 27. THEO JANIZIO HUTABARAT
  { studentId: 'usr-pd-0137517376', score: 87.5 }, // 28. TIOMIRNA PASARIBU
  { studentId: 'usr-pd-0123516470', score: 90 },   // 29. Tristan Fernandez Sipahutar
  { studentId: 'usr-pd-0128891536', score: 97.5 }, // 30. VANESSA PUTRI SITINJAK
  { studentId: 'usr-pd-3133902934', score: 82.5 }, // 31. VIRA ANANDA MULIA
  { studentId: 'usr-pd-3134073514', score: 92.5 }, // 32. YOSEFINA SIMAMORA
  { studentId: 'usr-pd-0138705360', score: 75 },   // 33. Hanna M

  // ==================== VIII-4 (31 entri bernilai -> 30 unik, baris kosong dilewati) ====================
  { studentId: 'usr-pd-0137552309', score: 70 },   // 1. ABISYAH RAMADHAN
  { studentId: 'usr-pd-3137618845', score: 87.5 }, // 2. AMANDA CHIRISTIAN TAMBUNAN
  { studentId: 'usr-pd-0133551168', score: 92.5 }, // 3. ANGGITA RONAULI TAMPUBOLON
  { studentId: 'usr-pd-3139091379', score: 77.5 }, // 4. ARNOBEL S.P LUMBAN TOBING
  { studentId: 'usr-pd-0123492902', score: 70 },   // 6. BELLA SAHARA
  { studentId: 'usr-pd-0139619479', score: 25 },   // 7. CHRISTOPER
  { studentId: 'usr-pd-0136621184', score: 100 },  // 8. CLARA CRISTINE SIREGAR
  { studentId: 'usr-pd-0137880904', score: 92.5 }, // 9. CLARISA BELFA HUTABARAT
  { studentId: 'usr-pd-0123675633', score: 100 },  // 10. Dian kasih natalia waruwu
  { studentId: 'usr-pd-3138196882', score: 72.5 }, // 11. DIPTA PRANAJA
  { studentId: 'usr-pd-3136627818', score: 72.5 }, // 12. Dirman mendrofa
  { studentId: 'usr-pd-3125655237', score: 77.5 }, // 13. FANLUSI ZEBUA
  { studentId: 'usr-pd-0137603538', score: 70 },   // 14. Felix Benedict Hutabarat
  { studentId: 'usr-pd-3136487170', score: 90 },   // 15. FRIDA ANNYSA RYNTINA LUMBAN TOBING
  { studentId: 'usr-pd-3137761177', score: 90 },   // 16. IMANUEL SIHALOHO
  { studentId: 'usr-pd-3139344031', score: 100 },  // 17. JESEN LYONEL SIMANJUNTAK
  { studentId: 'usr-pd-3126693510', score: 92.5 }, // 18. Jessica gracia manora Panggabean
  { studentId: 'usr-pd-3131829709', score: 100 },  // 19. KEVIN NATHANAEL ZEBUA
  { studentId: 'usr-pd-3138177529', score: 100 },  // 20. Lyona Elsinta Simamora
  { studentId: 'usr-pd-0131749352', score: 75 },   // 21. MOSES KARIAMA GEA
  { studentId: 'usr-pd-3139516222', score: 70 },   // 22. Prawira octarizky
  { studentId: 'usr-pd-0122890460', score: 100 },  // 23. QHEYLA DWI ROLINA MANIK
  { studentId: 'usr-pd-3131182571', score: 95 },   // 24. SERGIO HANS APRILINO SIMANJUNTAK
  { studentId: 'usr-pd-3131182571', score: 87.5 }, // 25. Sergio Hans aprilino Simanjuntak (ambil terbaik: 95)
  { studentId: 'usr-pd-3127133292', score: 70 },   // 26. SHIRREN LOYALTI HAREFA
  { studentId: 'usr-pd-3132874985', score: 50 },   // 27. Silva ayu ninggrum situmorang
  { studentId: 'usr-pd-0133860094', score: 92.5 }, // 28. Tabitha Elizabeth Michelle Ompusunggu
  { studentId: 'usr-pd-0137666361', score: 87.5 }, // 30. TRISTAN ADAM TARIHORAN
  { studentId: 'usr-pd-0132707926', score: 42.5 }, // 33. WAVIN SRI PUTRI HALAWA
  { studentId: 'usr-pd-0131712022', score: 80 },   // 34. Xavier Aryadito Lumban Tobing
  { studentId: 'usr-pd-3137292570', score: 87.5 }, // 35. Zefanya Evangelista Sihombing

  // ==================== VIII-5 (34 siswa bernilai) ====================
  { studentId: 'usr-pd-3134404341', score: 75 },   // 1. Alfi say rih zil dzian
  { studentId: 'usr-pd-0131082388', score: 67.5 }, // 2. Allvieny Hizkia Sinaga
  { studentId: 'usr-pd-0122870876', score: 85 },   // 3. ANGELLISA NAFKANIA
  { studentId: 'usr-pd-3134298463', score: 87.5 }, // 4. AUWIRA SASKYA LASE
  { studentId: 'usr-pd-3131252306', score: 97.5 }, // 5. Beningadiffazahra
  { studentId: 'usr-pd-0121568484', score: 90 },   // 6. CHRISTIAN SIHOMBING
  { studentId: 'usr-pd-3117103315', score: 87.5 }, // 7. CRISTIAN ALEX ARDO SIMAMORA
  { studentId: 'usr-pd-3139922093', score: 97.5 }, // 8. FIRDAUS WARUWU
  { studentId: 'usr-pd-0135256184', score: 70 },   // 9. Frael Febrianto pakpahan
  { studentId: 'usr-pd-3139665914', score: 97.5 }, // 10. Gilbert janriano Hutabarat
  { studentId: 'usr-pd-3133367063', score: 95 },   // 11. Gretha Meilani Limbong
  { studentId: 'usr-pd-3139474155', score: 97.5 }, // 12. Michael Fabrizio Saragi
  { studentId: 'usr-pd-3130162452', score: 87.5 }, // 13. MUHAMMAD NASRI MENDROFA
  { studentId: 'usr-pd-0126833147', score: 82.5 }, // 14. Mulak raja nainggolan
  { studentId: 'usr-pd-0126917193', score: 87.5 }, // 15. NAUFAL RAFIF SIAGIAN
  { studentId: 'usr-pd-3131848362', score: 77.5 }, // 16. Nurin Azriyah Tanjung
  { studentId: 'usr-pd-0136555370', score: 75 },   // 17. Nurul Fatimah Azzahra
  { studentId: 'usr-pd-0129315233', score: 75 },   // 18. Ofel stefanus Rajagukguk
  { studentId: 'usr-pd-3136135858', score: 40 },   // 19. PUTRI SYAKHILA
  { studentId: 'usr-pd-0131363723', score: 95 },   // 20. Randy Natanael
  { studentId: 'usr-pd-0137580888', score: 67.5 }, // 21. Roswita lase
  { studentId: 'usr-pd-3131377186', score: 97.5 }, // 22. SALWA GUSTIA SARI S
  { studentId: 'usr-pd-0132713402', score: 67.5 }, // 23. SEBASTIAN frizt manalu
  { studentId: 'usr-pd-0137695194', score: 45 },   // 24. Septian Samuel Hutabarat
  { studentId: 'usr-pd-3114661585', score: 92.5 }, // 25. SETIA MURNI GEA (juga terdata di VIII-7)
  { studentId: 'usr-pd-3135473780', score: 67.5 }, // 26. Sri raisa putri
  { studentId: 'usr-pd-3126547807', score: 97.5 }, // 27. Suci Anugrah Lase
  { studentId: 'usr-pd-3139669013', score: 95 },   // 28. SYAFA AZZALIYAH HARAHAP
  { studentId: 'usr-pd-3139475855', score: 77.5 }, // 29. Tasya
  { studentId: 'usr-pd-0134421359', score: 67.5 }, // 30. Valentina Anaya Beatrix Panggabean
  { studentId: 'usr-pd-3131666133', score: 97.5 }, // 31. WAHYUDI ISKANDAR LUBIS
  { studentId: 'usr-pd-3103160737', score: 97.5 }, // 32. Yusman waruhu
  { studentId: 'usr-pd-0139649678', score: 85 },   // 33. Maretha
  { studentId: 'usr-pd-0123259484', score: 90 },   // 34. Jehoichin

  // ==================== VIII-6 (32 siswa bernilai, 1 kosong dilewati) ====================
  { studentId: 'usr-pd-3132781413', score: 57.5 }, // 1. ABIZAL
  { studentId: 'usr-pd-3124512409', score: 45 },   // 2. ADLYANSYAH
  { studentId: 'usr-pd-3128410978', score: 65 },   // 3. ANGGRIA MARANATHA SIMATUPANG
  { studentId: 'usr-pd-3139986865', score: 62.5 }, // 4. ANNISA PUTRI GEA
  { studentId: 'usr-pd-3134165041', score: 45 },   // 5. ASRAF ALWI
  { studentId: 'usr-pd-3121180912', score: 65 },   // 6. AYU NATZARI SIRINGO RINGO
  { studentId: 'usr-pd-3139585817', score: 47.5 }, // 7. AZZAM FAHMI HTG
  { studentId: 'usr-pd-0139524906', score: 40 },   // 8. CANTIKA ZAHARA PUTRI
  { studentId: 'usr-pd-3131845839', score: 80 },   // 9. CELSYA FEBRIANTI LASE
  { studentId: 'usr-pd-0112206502', score: 55 },   // 10. CLARISA APRILIA PUTRI ZENDRATO
  { studentId: 'usr-pd-0139968441', score: 15 },   // 11. DENNIS ALVARO SINAMBELA (terbaru: 15)
  { studentId: 'usr-pd-3138562827', score: 55 },   // 12. EVAN LUKAS ADRIEL SIMANJUNTAK
  { studentId: 'usr-pd-0136158376', score: 80 },   // 13. Fellcia Ivana Bangun
  { studentId: 'usr-pd-3136715482', score: 60 },   // 14. ISMAIDA
  { studentId: 'usr-pd-3133783333', score: 82.5 }, // 15. JEHAN AFIQAH TARIHORAN
  { studentId: 'usr-pd-0124290245', score: 55 },   // 16. kelvin rodo blessy hutabarat
  { studentId: 'usr-pd-0137033243', score: 75 },   // 17. KENIEL JOHAN HASIHOLAN HUTAGALUNG
  { studentId: 'usr-pd-0136268093', score: 57.5 }, // 18. Mikael Sihotang
  { studentId: 'usr-pd-3137912504', score: 65 },   // 19. NATHAN HUTAGALUNG
  { studentId: 'usr-pd-3131392999', score: 42.5 }, // 20. PAJRI SYAPUTRA KOTO
  { studentId: 'usr-pd-3138866485', score: 55 },   // 21. RADITYA NAUFAL
  { studentId: 'usr-pd-3128037304', score: 37.5 }, // 23. REYHAN ARGANTA
  { studentId: 'usr-pd-3131945395', score: 35 },   // 24. REYHAN EFENDI
  { studentId: 'usr-pd-3135970257', score: 90 },   // 25. RISKANIA ISABEL SIMANGUNSONG
  { studentId: 'usr-pd-3133357920', score: 62.5 }, // 26. SALSA (terbaru: 62,5)
  { studentId: 'usr-pd-3139728818', score: 42.5 }, // 27. SUCI MARITO LASE
  { studentId: 'usr-pd-3130232296', score: 67.5 }, // 28. Viki arya panjaitan
  { studentId: 'usr-pd-3132561359', score: 62.5 }, // 29. ZAHRA AMALIA HASIBUAN
  { studentId: 'usr-pd-3120556508', score: 62.5 }, // 30. ZASKIYANDY
  { studentId: 'usr-pd-3139729953', score: 70 },   // 31. Raihan Theo
  { studentId: 'usr-pd-3122877105', score: 47.5 }, // 32. Rafna Sri Rahayu
  { studentId: 'usr-pd-0137433555', score: 47.5 }, // 33. Chelsi Agustina

  // ==================== VIII-7 (31 siswa bernilai, 1 kosong dilewati) ====================
  { studentId: 'usr-pd-0131405752', score: 27.5 }, // 1. ABDULKALIKPASARIBU
  { studentId: 'usr-pd-0137676544', score: 90 },   // 2. APRIANI RONIKA NABABAN
  { studentId: 'usr-pd-0122759142', score: 77.5 }, // 3. Arini Fitri Siregar
  { studentId: 'usr-pd-3132782111', score: 72.5 }, // 4. Astari Hutauruk
  { studentId: 'usr-pd-0138234653', score: 87.5 }, // 5. DIMASYA BERKAT NAZARA
  { studentId: 'usr-pd-3138654054', score: 72.5 }, // 6. DITO ELI ZAMILI
  { studentId: 'usr-pd-0137383230', score: 85 },   // 7. FRINKA JEPRIANI SIREGAR SIAGIAN
  { studentId: 'usr-pd-3133861264', score: 75 },   // 8. IMMANUEL JETRO SIMANJUNTAK
  { studentId: 'usr-pd-3135585153', score: 75 },   // 9. KELVIN PATRIA NEGARA SITUMORANG
  { studentId: 'usr-pd-3136497510', score: 92.5 }, // 10. KIARA AURELIA ZAHRA
  { studentId: 'usr-pd-0131640114', score: 90 },   // 11. LUKAS F.A.N HUTAURUK
  { studentId: 'usr-pd-0134466977', score: 75 },   // 12. MARIA BRIGITA HARAHAP
  { studentId: 'usr-pd-0132123286', score: 97.5 }, // 13. MIREYLDA FEBRIANY SIMANJUNTAK
  { studentId: 'usr-pd-3135084790', score: 42.5 }, // 14. MUHAMMAD MAULANA HUTAGALUNG
  { studentId: 'usr-pd-3139335071', score: 52.5 }, // 15. NAFISATUL ILMI
  { studentId: 'usr-pd-0115342887', score: 95 },   // 17. NOVI ANGGRAINI
  { studentId: 'usr-pd-3138225488', score: 77.5 }, // 18. OLIVIA DAMARA SIMATUPANG
  { studentId: 'usr-pd-3131916731', score: 77.5 }, // 19. RAFLI JENIUS GEA
  { studentId: 'usr-pd-3139098728', score: 22.5 }, // 20. RAHMANSYAH LAOLI
  { studentId: 'usr-pd-3131976767', score: 92.5 }, // 21. Rihend Leonard tambunan
  { studentId: 'usr-pd-3132028199', score: 80 },   // 22. Rizky Pratama sarumpaet
  { studentId: 'usr-pd-3135026368', score: 37.5 }, // 23. SAYHFITRI RAMADANI HUTABARAT
  { studentId: 'usr-pd-3139932283', score: 55 },   // 24. SELVIA WAHYUNI
  { studentId: 'usr-pd-3139788703', score: 72.5 }, // 25. SONYA CRISTINA
  { studentId: 'usr-pd-0134391687', score: 55 },   // 26. SYAKIRA MULYANI SITOMPUL
  { studentId: 'usr-pd-3134436621', score: 75 },   // 27. WAHYUDI MANIK
  { studentId: 'usr-pd-0134949642', score: 90 },   // 28. WILSER REYER SITOHANG
  { studentId: 'usr-pd-3136188512', score: 87.5 }, // 29. YEHEZKIEL FIDEL SITOMPUL
  { studentId: 'usr-pd-0139217833', score: 45 },   // 30. ZACKY ZEIN PANGGABEAN
  { studentId: 'usr-pd-3132152888', score: 42.5 }, // 31. Nasran
  { studentId: 'usr-pd-3114661585', score: 92.5 }, // 32. Setia Murni (duplikat VIII-5, ambil nilai terbaik)

  // ==================== VIII-8 (30 siswa bernilai, baris kosong dilewati) ====================
  { studentId: 'usr-pd-0139434645', score: 60 },   // 1. Adara Tiffany tambunan
  { studentId: 'usr-pd-0126750766', score: 32.5 }, // 2. ADE SATRIA TEGUH ZAI
  { studentId: 'usr-pd-3123741708', score: 75 },   // 4. ALDY ARDIANSYAH
  { studentId: 'usr-pd-3133723630', score: 55 },   // 5. ANGELINA KASTU PRITA DESEIATI PURBA
  { studentId: 'usr-pd-0129052666', score: 65 },   // 6. Asrido Panggabean
  { studentId: 'usr-pd-3137605431', score: 67.5 }, // 7. AURELIA HASNA
  { studentId: 'usr-pd-0133817722', score: 90 },   // 8. BAYU ADITIA
  { studentId: 'usr-pd-3135779583', score: 72.5 }, // 10. damarulansahtanjung
  { studentId: 'usr-pd-3132821635', score: 80 },   // 11. DIKA NATHAYU
  { studentId: 'usr-pd-3133647714', score: 85 },   // 12. DISYA RAHMADANI POHAN
  { studentId: 'usr-pd-3139383642', score: 67.5 }, // 13. DIVA ZASKIA SIREGAR
  { studentId: 'usr-pd-3133923609', score: 82.5 }, // 14. DWI MARWAH RAHMADANI PASARIBU
  { studentId: 'usr-pd-3136817558', score: 47.5 }, // 15. FAUZANAMRI
  { studentId: 'usr-pd-3131102687', score: 45 },   // 17. FAZRI REZKY ZEBUA
  { studentId: 'usr-pd-3134029952', score: 57.5 }, // 18. Firman ronandes lahagu
  { studentId: 'usr-pd-3135624739', score: 90 },   // 19. GITA MELATI SIBAGARIANG
  { studentId: 'usr-pd-0136831651', score: 75 },   // 20. JANSEN MELANDO
  { studentId: 'usr-pd-3127988890', score: 80 },   // 21. JENNIFER GISELA MAJORA PANGGABEAN
  { studentId: 'usr-pd-3134663084', score: 100 },  // 22. KAISYAH HAPIKA IMANI
  { studentId: 'usr-pd-0125051736', score: 70 },   // 25. NATALIA CRISTINE GULTOM
  { studentId: 'usr-pd-3129389981', score: 37.5 }, // 26. Nur Aini pandiangan
  { studentId: 'usr-pd-3138200923', score: 70 },   // 27. OKTA (MURYATI OKTAVIA NAIBAHO)
  { studentId: 'usr-pd-3139715043', score: 80 },   // 28. Oscar Cornelius Lumbantobing
  { studentId: 'usr-pd-0133510060', score: 97.5 }, // 29. QORIATUN NISA HASIBUAN
  { studentId: 'usr-pd-0131195483', score: 92.5 }, // 30. RAFA HAIKAL SUKRIANTO PANGGABEAN
  { studentId: 'usr-pd-3124869998', score: 82.5 }, // 31. RAGIL
  { studentId: 'usr-pd-3127027676', score: 55 },   // 32. Rendi adamsyah bugis
  { studentId: 'usr-pd-0133752360', score: 72.5 }, // 33. SAHWA NINDIA LUCIA
  { studentId: 'usr-pd-0136594549', score: 67.5 }, // 34. SATRIA ERLANGGA SINAGA
  { studentId: 'usr-pd-3134517215', score: 82.5 }, // 35. SAYDINA UMAR
];

// Deduplicate by studentId, always keeping the highest score ("pilih yang paling bagus")
const BEST_SCORE_MAP = new Map<string, number>();
for (const entry of RAW_PPKN_VIII_IMPORTED_SCORES) {
  const prev = BEST_SCORE_MAP.get(entry.studentId);
  if (prev === undefined || entry.score > prev) {
    BEST_SCORE_MAP.set(entry.studentId, entry.score);
  }
}

export const PPKN_VIII_IMPORTED_SCORES: PpknViiiScoreEntry[] = Array.from(BEST_SCORE_MAP.entries()).map(
  ([studentId, score]) => ({ studentId, score })
);

export const PPKN_VIII_SCORE_BY_STUDENT_ID: Record<string, number> = Object.fromEntries(
  PPKN_VIII_IMPORTED_SCORES.map(item => [item.studentId, item.score])
);

export function buildImportedPpknViiiSessions(examDateFallback = '2026-12-07'): ExamSession[] {
  const studentMap = new Map(OFFICIAL_STUDENTS_LIST.map(s => [s.id, s]));
  const sessions: ExamSession[] = [];

  for (const entry of PPKN_VIII_IMPORTED_SCORES) {
    const student = studentMap.get(entry.studentId);
    if (!student) continue;
    const totalQuestionsCount = 40;
    const correctCount = Math.round((entry.score / 100) * totalQuestionsCount);
    const wrongCount = Math.max(0, totalQuestionsCount - correctCount);

    sessions.push({
      id: `ses-${student.id}-${PPKN_VIII_EXAM_ID}`,
      examId: PPKN_VIII_EXAM_ID,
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
      attendanceNotes: 'Nilai resmi PPKn Kelas VIII (Terbaru)',
      answers: {},
      totalQuestionsCount,
      answeredCount: totalQuestionsCount,
      score: entry.score,
      correctCount,
      wrongCount,
      violationsCount: 0,
      isOfflineSynced: true,
      lastActive: 'Nilai Resmi PPKn VIII (Terbaru)',
    });
  }

  return sessions;
}

export function buildImportedPpknViiiGradeEntry(
  score: number,
  options?: { subject?: string; examTitle?: string; kkm?: number }
): StudentSubjectGrade {
  const kkm = options?.kkm ?? 75;
  return {
    subject: options?.subject || 'Pendidikan Pancasila & Kewarganegaraan (PPKn)',
    code: PPKN_VIII_EXAM_ID.toUpperCase(),
    examTitle: options?.examTitle || 'Penilaian Akhir Semester - PPKn (Kelas VIII)',
    score,
    kkm,
    status: score >= kkm ? 'Tuntas' : 'Remedial',
    completedDate: '07 Des 2026',
    violationsCount: 0,
  };
}
