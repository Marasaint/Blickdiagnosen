// ============================================================
//  leitlinien.js  –  geprüfte Ergänzungen zu den Fällen
// ============================================================
//
//  Der Text in faelle.js ist Lehrbuchwissen. Hier steht, was am
//  26.12.2026 in einer Leitlinie oder amtlichen Quelle nachgelesen wurde.
//
//  Zuerst die Quellen, jede nur einmal. Darunter die Punkte je Fall.
//  So änderst du einen Link an einer Stelle, auch wenn ihn zehn Fälle nutzen.
//
//  Neue Punkte ergänzen: "id-des-falls": { quelle: "stiko", punkte: ["..."] }

const LEITLINIEN_QUELLEN = {
  cvst: { name: "S2k-Leitlinie Zerebrale Venen- und Sinusthrombose (030-098)", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11027218" },
  tako: { name: "StatPearls Takotsubo-Kardiomyopathie", stand: "abgerufen Dezember 2026", link: "https://www.ncbi.nlm.nih.gov/books/NBK430798/" },
  hirnmet: { name: "ASCO-SNO-ASTRO-Leitlinie Hirnmetastasen", stand: "2021", link: "https://pubmed.ncbi.nlm.nih.gov/34932393/" },
  noro: { name: "RKI-Ratgeber Noroviren", stand: "abgerufen Dezember 2026", link: "https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Noroviren.html" },
  rota: { name: "RKI-Ratgeber Rotaviren", stand: "abgerufen Dezember 2026", link: "https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Rotaviren.html" },
  duke: { name: "Duke-ISCVID-Kriterien zur infektiösen Endokarditis", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10681650" },
  icbd: { name: "Internationale Kriterien für Morbus Behçet (ICBD), dazu Übersicht", stand: "2014 und 2021", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7886701" },
  eularssc: { name: "EULAR-Empfehlungen zur systemischen Sklerose", stand: "Update 2023", link: "https://discovery.ucl.ac.uk/id/eprint/10198752/1/Denton_ard-2024-226430.full.pdf" },
  mcdonald: { name: "McDonald-Kriterien, Fassung 2024", stand: "Oktober 2025", link: "https://pubmed.ncbi.nlm.nih.gov/40975101" },
  stiko:     { name: "STIKO-Empfehlungen, Epidemiologisches Bulletin 4/2026", stand: "Januar 2026", link: "https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/2026/04_26.html" },
  fsme:      { name: "RKI, FSME-Risikogebiete", stand: "Januar 2026", link: "https://edoc.rki.de/handle/176904/13432" },
  sti:       { name: "STI-Leitfaden der Deutschen STI-Gesellschaft, 5. Auflage", stand: "August 2026", link: "https://dstig.de/wp-content/uploads/2026/08/DSTIG-Leitfaden_Aufl05_2026_08.pdf" },
  bzk:       { name: "S2k-Leitlinie Basalzellkarzinom der Haut (032-021)", stand: "Januar 2024", link: "https://register.awmf.org/de/leitlinien/detail/032-021" },
  melanom:   { name: "S3-Leitlinie Melanom, Version 3.3 (032-024OL)", stand: "Juli 2020", link: "https://register.awmf.org/assets/guidelines/032-024OLk_S3_Melanom-Diagnostik-Therapie-Nachsorge_2020-08.pdf" },
  pek:       { name: "S3-Leitlinie Aktinische Keratose und Plattenepithelkarzinom (032-022OL)", stand: "Dezember 2022", link: "https://register.awmf.org/assets/guidelines/032-022OLk_S3_Aktinische_Keratosen-Plattenepithelkarzinom-PEK_2023-01.pdf" },
  lyme:      { name: "S2k-Leitlinie Kutane Lyme-Borreliose (013-044)", stand: "Literatur bis 2022", link: "https://books.publisso.de/de/journals/gms/volume23/000348" },
  haut:      { name: "S2k-Leitlinie Kalkulierte parenterale Initialtherapie, Haut und Weichgewebe (082-006)", stand: "Update 2018", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7186924" },
  tinea:     { name: "S1-Leitlinie Tinea capitis, Version 4.0 (013-033)", stand: "Dezember 2025", link: "https://register.awmf.org/de/leitlinien/detail/013-033" },
  en:        { name: "S3-Leitlinie Epidermale Nekrolyse (013-103)", stand: "September 2024", link: "https://register.awmf.org/de/leitlinien/detail/013-103" },
  hs:        { name: "S2k-Leitlinie Hidradenitis suppurativa / Acne inversa (013-012)", stand: "2024", link: "https://register.awmf.org/assets/guidelines/013-012l_S2k_Therapie-Hidradenitis-suppurativa-Acne-inversa_2024-08.pdf" },
  psoriasis: { name: "S3-Leitlinie Therapie der Psoriasis vulgaris (013-001)", stand: "2025, Fassung Juli 2026", link: "https://register.awmf.org/assets/guidelines/013-001l_S3_Therapie-Psoriasis-vulgaris_2026-07.pdf" },
  ulcus:     { name: "S2k-Leitlinie Ulcus cruris venosum, Version 4.1 (037-009)", stand: "Januar 2024", link: "https://register.awmf.org/assets/guidelines/037-009l_S2k_Diagnostik-Therapie-Ulcus-cruris-venosum__2024-01_1.pdf" },
  gba:       { name: "Gemeinsamer Bundesausschuss, Beschluss zur Liposuktion", stand: "Juli 2025", link: "https://www.g-ba.de/presse/pressemitteilungen-meldungen/1274/" },
  tonsille:  { name: "S3-Leitlinie Therapie der Tonsillo-Pharyngitis (017-024)", stand: "Januar 2024", link: "https://register.awmf.org/de/leitlinien/detail/017-024" },
  hno:       { name: "S2k-Leitlinie Antibiotikatherapie bei HNO-Infektionen (017-066)", stand: "2025", link: "https://register.awmf.org/de/leitlinien/detail/017-066" },
  meningitis:{ name: "S2k-Leitlinie Bakterielle Meningoenzephalitis bei Erwachsenen (030-089)", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10470134" },
  malaria:   { name: "S1-Leitlinie Diagnostik und Therapie der Malaria (042-001)", stand: "August 2025", link: "https://register.awmf.org/assets/guidelines/042-001l_S1_Diagnostik-Therapie-Malaria_2025-09.pdf" },
  krypto:    { name: "WHO-Leitlinie Kryptokokkose bei HIV", stand: "2022", link: "https://www.who.int/publications/i/item/9789240052178" },
  gicht:     { name: "S3-Leitlinie Diagnostik und Therapie der Gicht (060-005)", stand: "2024", link: "https://register.awmf.org/assets/guidelines/060-005l_S3_Diagnostik-Therapie-Gicht_2025-01.pdf" },
  magen:     { name: "S3-Leitlinie Magenkarzinom, Version 3.1 (032-009OL), dazu Deutsches Ärzteblatt 2026", stand: "Oktober 2025", link: "https://register.awmf.org/assets/guidelines/032-009OLl_S3_Diagnostik-Therapie-Adenokarzinom-Magenkarzinom-oesophagogastraler-Uebergang_2025-10.pdf" },
  galle:     { name: "S3-Leitlinie Gallensteine (021-008)", stand: "2018", link: "https://www.dgvs.de/leitlinien/leber-galle-pankreas/gallensteinleiden/" },
  pneu:      { name: "S3-Leitlinie Spontanpneumothorax (010-007), abgelaufen, wird überarbeitet", stand: "März 2018", link: "https://register.awmf.org/assets/guidelines/010-007l_S3_Spontanpneumothorax-postinterventioneller-Pneumothorax-Diagnostik-Therapie_2018-03-abgelaufen.pdf" },
  dka:       { name: "Konsensusbericht Hyperglykämische Krisen (ADA, EASD und andere)", stand: "Juni 2024", link: "https://link.springer.com/article/10.1007/s00125-024-06183-8" },
  vhf:       { name: "ESC-Leitlinie Vorhofflimmern, Übersicht in Europace", stand: "2024", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11666470" },
  acs:       { name: "ESC-Leitlinie Akutes Koronarsyndrom, Übersicht der Änderungen", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11012418/table/jcm-13-01885-t001" },
  le:        { name: "AHA/ACC-Leitlinie Akute Lungenembolie", stand: "Februar 2026", link: "https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism/top-things-to-know" },
  zav:       { name: "TenCRAOS-Studie, New England Journal of Medicine", stand: "Januar 2026", link: "https://pubmed.ncbi.nlm.nih.gov/41604638/" },
  dissektion: { name: "Interdisziplinäre deutsche Leitlinie Aortendissektion Typ B", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10123596/" },
  marfan: { name: "ESC-Schwellenwerte zur Aortenwurzel, Übersicht zu Aneurysmen der Aortenwurzel", stand: "2024", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13805213/" },
  sab: { name: "AHA/ASA-Leitlinie Aneurysmatische Subarachnoidalblutung, Zusammenfassung", stand: "2023", link: "https://www.aafp.org/afp/2024/0800/practice-guidelines-aneurysmal-subarachnoid-hemorrhage" },
  va: { name: "ESC-Leitlinie Ventrikuläre Arrhythmien, Übersichten", stand: "2022", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9691474/" },
  brugada: { name: "ESC-Leitlinie Ventrikuläre Arrhythmien, Übersicht zum Brugada-Syndrom", stand: "2022", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10132564/" },
  pacing: { name: "ESC-Leitlinie Schrittmacher", stand: "2021", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13179788/" },
  svt: { name: "ESC-Leitlinie Supraventrikuläre Tachykardien, Übersicht der Änderungen", stand: "2019", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6955050/" },
  sht: { name: "S2e-Leitlinie Schädel-Hirn-Trauma (008-001), abgelaufen", stand: "Dezember 2015", link: "https://register.awmf.org/de/leitlinien/detail/008-001" },
  gliom: { name: "S2k-Leitlinie Gliome (030-099), abgelaufen", stand: "2021", link: "https://dgn.org/leitlinien/ll-030-099-gliome-2021/" },
  iih: { name: "S1-Leitlinien Idiopathische intrakranielle Hypertension (2019) und Lumbalpunktion (2026)", stand: "2019 und 2026", link: "https://dgn.org/leitlinien/ll-030-093-idiopathische-intrakranielle-hypertension-2019/" },
  tb: { name: "S2k-Leitlinie Tuberkulose im Erwachsenenalter (020-019), mit Ergänzung", stand: "2023", link: "https://register.awmf.org/assets/guidelines/020-019l_S2k_Tuberkulose-im-Erwachsenenalter_2023-09.pdf" },
  stein: { name: "S2k-Leitlinie Urolithiasis (043-025), abgelaufen", stand: "2019", link: "https://register.awmf.org/de/leitlinien/detail/043-025" },
  radius: { name: "S2e-Leitlinie Distale Radiusfraktur (187-019), abgelaufen", stand: "2021", link: "https://register.awmf.org/assets/guidelines/187-019l_S2e_Distale_Radiusfraktur_2021-11-abgelaufen.pdf" },
  adpkd: { name: "KDIGO-Leitlinie ADPKD", stand: "Februar 2025", link: "https://kdigo.org/wp-content/uploads/2025/01/KDIGO-2025-ADPKD-Guideline_Executive-Summary.pdf" },
  mole: { name: "S2k-Leitlinie Trophoblasterkrankungen (032-049)", stand: "2022", link: "https://register.awmf.org/assets/guidelines/032-049l_S2k_Gestationsbedingte-und-nicht-gestationsbedingte-Trophoblasterkrankungen_2022-08.pdf" },
  nvl: { name: "Nationale VersorgungsLeitlinie Typ-2-Diabetes", stand: "2023, Fassung Februar 2026", link: "https://register.awmf.org/assets/guidelines/nvl-001l_S3_Typ-2-Diabetes_2026-02.pdf" },
  amd: { name: "Stellungnahme von DOG, Retinologischer Gesellschaft und BVA zur neovaskulären AMD", stand: "Oktober 2022", link: "https://www.augeninfo.de/stellungnahmen/Anti-VEGF-Therapie_neovask_AMD.pdf" },
  rvv: { name: "Stellungnahme von BVA, DOG und Retinologischer Gesellschaft zum Venenverschluss", stand: "April 2018", link: "https://dog.org/wp-content/uploads/sites/11/2023/04/Intravitreale-Therapie-des-visusmindernden-Makulaoedems-bei-retinalem-Venenverschluss-2018-04-1.pdf" },
  hsv: { name: "S1-Leitlinie Herpes-simplex-Virus-Keratitis (045-020)", stand: "Mai 2025", link: "https://register.awmf.org/assets/guidelines/045-020l_S1_Herpes-simplex-Virus-Keratitis_2025-05.pdf" },
  uveitis: { name: "S2k-Leitlinie Uveitis bei juveniler idiopathischer Arthritis (045-012)", stand: "2021, verlängert", link: "https://register.awmf.org/assets/guidelines/045-012l_S2k_Diagnostik-antientzuendliche-Therapie-Uveitis-juveniler-idiopathischer-Arthritis_2021-06-verlaengert.pdf" },
  eisen: { name: "Onkopedia-Leitlinie Eisenmangel und Eisenmangelanämie", stand: "laufend aktualisiert", link: "https://www.onkopedia.com/de/onkopedia/guidelines/eisenmangel-und-eisenmangelanaemie/@@guideline/html/index.html" },
  hodgkin: { name: "Onkopedia-Leitlinie Hodgkin-Lymphom", stand: "laufend aktualisiert", link: "https://www.onkopedia.com/de/onkopedia/guidelines/hodgkin-lymphom/@@guideline/html/index.html" },
  apl: { name: "Onkopedia-Leitlinie Akute Promyelozytenleukämie", stand: "laufend aktualisiert", link: "https://www.onkopedia.com/de/onkopedia/guidelines/akute-promyelozyten-leukaemie-apl/@@guideline/html/index.html" },
  sichel: { name: "Onkopedia-Leitlinie Sichelzellkrankheiten", stand: "laufend aktualisiert", link: "https://www.onkopedia.com/de/onkopedia/guidelines/sichelzellkrankheiten/@@guideline/html/index.html" },
  ttp: { name: "ISTH-Leitlinie Thrombotisch-thrombozytopenische Purpura", stand: "2020, Update 2025", link: "https://www.guidelinecentral.com/insights/july-2025-isth-ttp-guideline-spotlight/" },
  ad: { name: "S3-Leitlinie Atopische Dermatitis (013-027)", stand: "2023, Teil-Update 2026", link: "https://register.awmf.org/de/leitlinien/detail/013-027" },
  aa: { name: "S3-Leitlinie Alopecia areata (013-104)", stand: "Februar 2026", link: "https://register.awmf.org/assets/guidelines/013-104k_S3_Diagnostik-Therapie-Alopecia-areata_-Kinder-Jugendliche-Erwachsene_2026-02_1.pdf" },
  pemphigus: { name: "S2k-Leitlinie Pemphigus und bullöses Pemphigoid (013-071)", stand: "2026", link: "https://register.awmf.org/assets/guidelines/013-071l_S2k_Diagnostik-Therapie-Pemphigus-vulgaris-foliaceaus-bullloeses-Pemphigioids_2026-10.pdf" },
  haemangiom: { name: "S2k-Leitlinie Infantile Hämangiome (006-100), abgelaufen", stand: "Dezember 2020", link: "https://register.awmf.org/de/leitlinien/detail/006-100" },
  akne: { name: "S2k-Leitlinie PCOS (089-004), Kapitel Akne", stand: "August 2025", link: "https://register.awmf.org/assets/guidelines/089-004k_S2k_Diagnostik-Therapie-polyzystisches-Ovarsyndrom-PCOS_2025-08.pdf" },
  sle: { name: "S3-Leitlinie Systemischer Lupus erythematodes (060-008)", stand: "2025", link: "https://register.awmf.org/assets/guidelines/060-008l_S3_Management-des-systemische-Lupus-erythematodes_2025-07.pdf" },
  axspa: { name: "S3-Leitlinie Axiale Spondyloarthritis (060-003), abgelaufen", stand: "2019", link: "https://register.awmf.org/assets/guidelines/060-003k_S3_Axiale-Spondyloarthritis-Morbus-Bechterew-Fruehformen-2019-10-abgelaufen.pdf" },
  ra: { name: "S3-Leitlinie Therapie der rheumatoiden Arthritis (060-004)", stand: "2026", link: "https://register.awmf.org/assets/guidelines/060-004l_S3_KF_Therapie-rheumatoide-Arthritis-krankheitsmodifizierende-Medikamenten_202-02.pdf" },
  hae: { name: "S1-Leitlinie Hereditäres Angioödem (061-029), abgelaufen, wird überarbeitet", stand: "September 2018", link: "https://register.awmf.org/de/leitlinien/detail/061-029" },
  aphthe: { name: "S2k-Leitlinie Aphthen und aphthoide Läsionen (007-101)", stand: "2023", link: "https://register.awmf.org/assets/guidelines/007-101l_S2k_Aphthen_aphthoide-L%C3%A4sionen_2023-06_02.pdf" },
  mund: { name: "S3-Leitlinie Mundhöhlenkarzinom (007-100OL)", stand: "2021", link: "https://register.awmf.org/assets/guidelines/007-100OLk_S3-Diagnostik-Therapie-Mundhoehlenkarzinom_2021-03.pdf" },
  ie: { name: "ESC-Leitlinie Infektiöse Endokarditis, Übersicht", stand: "2023", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12779890/" },
  blutung: { name: "S2k-Leitlinie Gastrointestinale Blutung (021-028)", stand: "Dezember 2025", link: "https://register.awmf.org/assets/guidelines/021-028l_S2k_Gastrointestinale_Blutung_2025-12.pdf" },
  schilddruese: { name: "S3-Leitlinie Schilddrüsenkarzinom (031-056OL)", stand: "2025", link: "https://register.awmf.org/assets/guidelines/031-056OLl_S3_Schilddruesenkarzinom_2025-07.pdf" },
  phpt: { name: "S2k-Leitlinie Operative Therapie des Hyperparathyreoidismus (088-009)", stand: "Dezember 2020, verlängert", link: "https://register.awmf.org/assets/guidelines/088-009l_S2k_Operative-Therapie-des-primaeren-und-renalen-Hyperparathyreoidismus_2025-01-verlaengert.pdf" },
  steroid: { name: "Leitlinie Nebenniereninsuffizienz durch Glukokortikoide (ESE und Endocrine Society)", stand: "Mai 2024", link: "https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency" },
  natrium: { name: "Behandlungsstandard Hyponatriämie der Europäischen Nierengesellschaft", stand: "September 2024", link: "https://www.themednet.org/publications/hyponatraemia-treatment-standard-2024" },
  baa: { name: "Gemeinsamer Bundesausschuss, Ultraschall-Screening auf Bauchaortenaneurysmen, mit Versicherteninformation", stand: "abgerufen Dezember 2026", link: "https://www.g-ba.de/themen/methodenbewertung/ambulant/frueherkennung-krankheiten/erwachsene/aneurysmen-bauchaorta/" },
  vte: { name: "S2k-Leitlinie Venenthrombose und Lungenembolie (065-002)", stand: "Februar 2023", link: "https://register.awmf.org/assets/guidelines/065-002l_S2k_Venenthrombose-Lungenembolie_2023-09.pdf" },
  icb: { name: "S2k-Leitlinie Spontane intrazerebrale Blutungen (030-002), abgelaufen", stand: "2021", link: "https://register.awmf.org/de/leitlinien/detail/030-002" },
  ms: { name: "S2k-Leitlinie Multiple Sklerose, NMOSD und MOGAD (030-050)", stand: "April 2026", link: "https://register.awmf.org/assets/guidelines/030-050l_S2k_Diagnose-Therapie-Multiple-Sklerose-Neuromyelitis-optica-Spektrum-Erkrankung-NMOSD-MOG-IgG-assoziierte-Erkrankung-MOGAD_2026-04.pdf" },
  zoeliakie: { name: "S2k-Leitlinie Zöliakie (021-021)", stand: "Dezember 2021, gültig bis Oktober 2026", link: "https://register.awmf.org/de/leitlinien/detail/021-021" },
  eoe: { name: "S2k-Leitlinie Refluxkrankheit und eosinophile Ösophagitis (021-013)", stand: "März 2023", link: "https://register.awmf.org/assets/guidelines/021-013l_S2k_Gastrooesophageale-Refluxkrankheit-eosinophile_Oesophagitis_2023-09.pdf" },
  pankreatitis: { name: "S3-Leitlinien Pankreatitis (021-003) und Klinische Ernährung bei Pankreaserkrankungen (073-025)", stand: "2022 und 2024", link: "https://register.awmf.org/assets/guidelines/021-003l_S3_Pankreatitis_2022-04_01.pdf" },
  hirnabszess: { name: "S1-Leitlinie Hirnabszess (030-108)", stand: "2021", link: "https://register.awmf.org/assets/guidelines/030-108l_S1_Hirnabszess_2021-04.pdf" },
  enzephalitis: { name: "S1-Leitlinie Virale Meningoenzephalitis (030-100)", stand: "Fassung Februar 2025", link: "https://register.awmf.org/assets/guidelines/030-100l_S1_Virale_Meningoenzephalitis_2025-02.pdf" },
  myelom: { name: "S3-Leitlinie MGUS und Multiples Myelom (018-035OL)", stand: "Februar 2022", link: "https://register.awmf.org/assets/guidelines/018-035OLk_S3_Diagnostik-Therapie-Nachsorge-monoklonaler-Gammopathie-unklarer-Signifikanz-MGUS-Multiplem-Myelom_2022-02.pdf" },
  hoden: { name: "S3-Leitlinie Keimzelltumoren des Hodens (043-049OL), Neufassung in Arbeit", stand: "2018 bis 2020", link: "https://register.awmf.org/assets/guidelines/043-049OLl_S3_KF_Hodentumoren_2018-11.pdf" },
  krk: { name: "S3-Leitlinie Kolorektales Karzinom, Version 3.01 (021-007OL)", stand: "Februar 2026", link: "https://register.awmf.org/assets/guidelines/021-007OLl_S3_Kolorektales-Karzinom_2026-03_1.pdf" },
  cu: { name: "S3-Leitlinie Colitis ulcerosa, Versionen 6.2 und 7.0 (021-009)", stand: "2025", link: "https://register.awmf.org/assets/guidelines/021-009l_S3_Colitis-ulcerosa_2025-11.pdf" },
  rza: { name: "S2k-Leitlinie Großgefäßvaskulitiden (060-007), abgelaufen", stand: "2020", link: "https://register.awmf.org/assets/guidelines/060-007k_S2k_Management_Gro%C3%9Fgef%C3%A4%C3%9Fvaskulitiden_2025-07-abgelaufen.pdf" },
  reanimation: { name: "Resuscitation Council UK, Besondere Umstände bei Reanimation (auf Grundlage der ERC-Leitlinien)", stand: "Oktober 2025", link: "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines" },
  perikarditis: { name: "ESC-Leitlinie Myokarditis und Perikarditis, Einordnung durch die italienische Kardiologie-Gesellschaft", stand: "2025", link: "https://air.uniud.it/retrieve/e3e73e1c-7c66-4b9e-9666-4b82cf90a5c8/1-s2.0-S1050173826000083-main.pdf" },
  cap: { name: "S3-Leitlinien Ambulant erworbene Pneumonie (020-020) und Husten (053-013)", stand: "April 2021 und November 2025", link: "https://register.awmf.org/assets/guidelines/020-020l_S3_Behandlung-von-erwachsenen-Patienten-mit-ambulant-erworbener-Pneumonie__2021-05.pdf" },
  polytrauma: { name: "S3-Leitlinie Polytrauma und Schwerverletzten-Behandlung (187-023)", stand: "Juni 2023, Neufassung in Arbeit", link: "https://register.awmf.org/assets/guidelines/187-023k_S3_Polytrauma-Schwerverletzten-Behandlung_2023-06.pdf" },
  dvo: { name: "S3-Leitlinie Osteoporose des DVO (183-001)", stand: "2023, verlängert", link: "https://register.awmf.org/assets/guidelines/183-001l_S3_Prophylaxe-Diagnostik-Therapie-der-Osteoporose_2023-11-verlaengert.pdf" },
  hip: { name: "S3-Leitlinie Pertrochantäre Oberschenkelfraktur (187-009), Konsultationsfassung", stand: "Juli 2025", link: "https://register.awmf.org/assets/guidelines/187-009l_S3_KF_EvidenT-HiP-Therapie-hueftgelenknaher-pertrochantaerer-Oberschenkelfrakturen_2025-07.pdf" },
};

const LEITLINIEN = {
  // ------------------------------------------------ Haut
  "basalzellkarzinom": { quelle: "bzk", punkte: [
    "Niedriges Rezidivrisiko: bei konventioneller Exzision 3 bis 5 mm Sicherheitsabstand, sonst mehr als 5 mm.",
    "Entsteht nur in Haut mit Haarfollikeln, also nie primär an Schleimhaut, Handflächen oder Fußsohlen."] },
  "melanom": { quelle: "melanom", punkte: [
    "Bei Verdacht zuerst komplett mit kleinem Abstand herausschneiden, danach je nach Tumordicke nachexzidieren: 1 cm bis 2 mm Dicke, 2 cm darüber.",
    "Wächterlymphknoten ab 1,0 mm Tumordicke, mit Risikofaktoren wie Ulzeration schon ab 0,75 mm.",
    "BRAF-Testung ab Stadium IIIB.",
    "Die Leitlinie ist von 2020. Seither ist die adjuvante PD-1-Therapie schon ab Stadium IIB zugelassen."] },
  "aktinische-keratose": { quelle: "pek", punkte: [
    "Bei typischem Bild ist keine Biopsie nötig. Biopsiert wird bei unklarem Befund, Verdacht auf Progression oder fehlendem Ansprechen.",
    "Zusätzlich empfohlen: 5-Fluorouracil 0,5 % mit Salicylsäure und Tirbanibulin.",
    "Seit 2015 Berufskrankheit (BK 5103) bei starker UV-Belastung im Beruf."] },
  "plattenepithelkarzinom-haut": { quelle: "pek", punkte: [
    "Risikofaktoren für Metastasen: Dicke über 6 mm, Breite ab 2 cm, schlechte Differenzierung, Desmoplasie, perineurales Wachstum, Unterlippe oder Ohr, Immunsuppression.",
    "Metastasierung insgesamt etwa 3 bis 6 %, bei desmoplastischem Typ um 10 %.",
    "Lymphknotensonographie bei Verdacht oder Risikofaktoren."] },
  "erythema-migrans": { quelle: "lyme", punkte: [
    "Durchmesser über 5 cm, Beginn 3 bis 30 Tage nach dem Stich.",
    "Typisches Bild: sofort behandeln, ohne Labor. Serologie nur bei atypischem Befund.",
    "Einzelherd: Doxycyclin 10 bis 14 Tage. Kinder unter 8 Jahren: Amoxicillin 50 mg/kg am Tag in drei Dosen.",
    "Acrodermatitis chronica atrophicans: 30 Tage."] },
  "skabies": { quelle: "sti", punkte: [
    "Permethrin 5 % mindestens 8 Stunden einwirken lassen, nach 7 bis 10 Tagen wiederholen.",
    "Der Leitfaden nennt als Standard eine Kombination: Ivermectin 200 µg/kg, nach 7 bis 10 Tagen noch einmal, plus Benzylbenzoat 25 % an drei Tagen.",
    "Kein Ivermectin in der Schwangerschaft und unter 15 kg Körpergewicht."] },
  "impetigo": { quelle: "haut", punkte: ["Antibiotika als Infusion sind bei Impetigo nicht nötig."] },
  "erysipel": { quelle: "haut", punkte: [
    "Unkompliziert: Penicillin V oral, dreimal täglich 1,2 bis 1,5 Mio. IE für 7 bis 14 Tage.",
    "Kompliziert: Penicillin G i.v., dreimal täglich 10 Mio. IE für 7 bis 10 Tage, Umstellung auf oral nach 5 bis 7 Tagen möglich.",
    "Bei Penicillinallergie Clindamycin."] },
  "nekrotisierende-fasziitis": { quelle: "haut", punkte: [
    "Früh operieren und sofort hoch dosiert behandeln: Piperacillin/Tazobactam oder Carbapenem, dazu Clindamycin oder Linezolid.",
    "Dauer 7 bis 10 Tage nach ausreichender Operation.",
    "Hyperbarer Sauerstoff wird nicht allgemein empfohlen."] },
  "gasbrand": { quelle: "haut", punkte: [
    "Vor dem Erregernachweis breit behandeln, zum Beispiel Piperacillin/Tazobactam plus Vancomycin.",
    "Nach Nachweis von Clostridien: Penicillin plus Clindamycin.",
    "Entscheidend ist das chirurgische Entfernen des gesamten betroffenen Gewebes."] },
  "tinea-capitis": { quelle: "tinea", punkte: [
    "Kinder: Terbinafin bei Trichophyton, Itraconazol oder Griseofulvin bei Microsporum. Erwachsene: Terbinafin, egal bei welchem Erreger.",
    "Griseofulvin ist in Deutschland nur noch über eine internationale Apotheke zu bekommen, Terbinafin und Itraconazol sind bei Kindern off-label.",
    "Zunächst 4 Wochen, Ziel ist der negative Erregernachweis. Immer zusätzlich lokal behandeln.",
    "Unter dieser Therapie dürfen Kinder in der Regel sofort wieder in Schule oder Kita."] },
  "stevens-johnson-mund": { quelle: "en", punkte: [
    "Auslöser ist in 65 bis 85 % ein Medikament, bei Kindern nur in etwa einem Drittel. Latenz meist 4 bis 28 Tage.",
    "Alle Medikamente der letzten 4 Wochen auf einem Zeitstrahl notieren.",
    "Augenkonsil innerhalb von 24 Stunden, bei genitalem Befall auch Gynäkologie oder Urologie."] },
  "toxische-epidermale-nekrolyse": { quelle: "en", punkte: [
    "Ciclosporin, systemische Steroide oder Etanercept können im Einzelfall erwogen werden, solange die Krankheit fortschreitet. Für Immunglobuline reicht die Datenlage nicht.",
    "Thalidomid soll nicht gegeben werden.",
    "Antibiotika nur bei manifester Infektion, nicht vorbeugend. Keine Sulfadiazin-Salben.",
    "Ein Provokationstest mit dem Auslöser ist kontraindiziert."] },
  "hidradenitis-suppurativa": { quelle: "hs", punkte: [
    "Zugelassene Biologika: Adalimumab, Secukinumab und Bimekizumab.",
    "Doxycyclin zweimal 50 bis 100 mg täglich, höchstens 12 Wochen. Gleichwertig zu Clindamycin plus Rifampicin.",
    "Isotretinoin wird nicht empfohlen, das ist der Unterschied zur Akne.",
    "Der Score IHS4 misst die entzündliche Aktivität, Hurley beschreibt die bleibenden Schäden und lenkt die Operation."] },
  "psoriasis": { quelle: "psoriasis", punkte: [
    "Fast vollständige Abheilung (PASI 90) erreichten in der Netzwerkanalyse am häufigsten Infliximab, Bimekizumab, Ixekizumab und Risankizumab."] },
  "ulcus-cruris-venosum": { quelle: "ulcus", punkte: [
    "Kompression ist die Standardtherapie. Vorher Fußpulse tasten und Knöchel-Arm-Index messen, ab 1,3 ist er nicht verlässlich.",
    "Keine Kompression bei Index unter 0,5, Knöcheldruck unter 60 mmHg, dekompensierter Herzinsuffizienz oder Phlegmasia coerulea dolens.",
    "Biopsie, wenn nach 6 Wochen richtiger Therapie nichts heilt und die Ursache unklar ist. Bei Tumorverdacht sofort."] },
  "varikose": { quelle: "ulcus", punkte: [
    "Vor jedem Eingriff an oberflächlichen Venen gehört eine Farbduplexsonographie der Beinvenen."] },
  "lipoedem": { quelle: "gba", punkte: [
    "Die Liposuktion wurde in den Leistungskatalog der gesetzlichen Kassen aufgenommen, unabhängig vom Stadium.",
    "Voraussetzung ist unter anderem, dass die konservative Behandlung nicht ausgereicht hat. Starkes Übergewicht soll zuerst behandelt werden."] },
  "verruca-vulgaris": { quelle: "stiko", punkte: [
    "HPV-Impfung mit 9 bis 14 Jahren: zwei Dosen im Abstand von 5 Monaten. Nachholen bis 17 Jahre, ab 15 mit drei Dosen."] },

  // ------------------------------------------------ Infektionen und Impfungen
  "herpes-zoster": { quelle: "stiko", punkte: [
    "Totimpfstoff als Standard ab 60 Jahren.",
    "Neu: bei Immunschwäche oder schwerer chronischer Grundkrankheit schon ab 18 Jahren, vorher erst ab 50.",
    "Zwei Dosen im Abstand von 2 bis 6 Monaten."] },
  "varizellen": { quelle: "stiko", punkte: [
    "Nach Kontakt: Impfung innerhalb von 5 Tagen, oder 3 Tage nach Beginn des Exanthems beim Erkrankten.",
    "Immunglobulin für gefährdete Personen bis 96 Stunden nach dem Kontakt.",
    "Bei schwerer Neurodermitis ohne Schutz zweimal impfen, enge Kontaktpersonen ebenso."] },
  "koplik": { quelle: "stiko", punkte: [
    "Nach Kontakt: MMR-Impfung möglichst innerhalb von 3 Tagen.",
    "Säuglinge unter 6 Monaten, ungeschützte Schwangere und Immungeschwächte: Immunglobulin 400 mg/kg i.v. innerhalb von 6 Tagen."] },
  "masern-exanthem": { quelle: "stiko", punkte: [
    "Nach 1970 Geborene ab 18 Jahren mit unklarem oder unvollständigem Schutz: eine MMR-Impfung.",
    "Nach Immunglobulin ist die MMR-Impfung 8 Monate lang nicht sicher wirksam."] },
  "mumps": { quelle: "stiko", punkte: ["Nach Kontakt ohne sicheren Impfschutz: eine MMR-Impfung möglichst innerhalb von 3 Tagen."] },
  "roeteln": { quelle: "stiko", punkte: ["Frauen im gebärfähigen Alter: ohne Impfung zwei MMR-Dosen, nach einmaliger Impfung noch eine."] },
  "rachendiphtherie": { quelle: "stiko", punkte: [
    "Auffrischung alle 10 Jahre.",
    "Enge Kontaktpersonen erhalten Antibiotika unabhängig vom Impfstatus, zum Beispiel Erythromycin. Liegt die Impfung über 5 Jahre zurück, wird zusätzlich geimpft."] },
  "purpura-fulminans": { quelle: "stiko", punkte: [
    "Neu: MenACWY als Standard mit 12 bis 14 Jahren, nachholen bis unter 25. Die MenC-Impfung für Kleinkinder entfällt.",
    "Prophylaxe für enge Kontakte so früh wie möglich, bis 10 Tage nach dem letzten Kontakt: Rifampicin 2 Tage, Ciprofloxacin oder Ceftriaxon einmalig. Schwangere: Azithromycin."] },
  "negri-koerperchen": { quelle: "stiko", punkte: [
    "Wunde mindestens 15 Minuten mit Seife spülen.",
    "Grad II: Impfserie. Grad III: Impfserie plus Immunglobulin 20 IE/kg, nachholbar bis 7 Tage nach der ersten Impfung.",
    "Schon Geimpfte brauchen nach Kontakt nur zwei Dosen, an Tag 0 und 3."] },
  "pocken": { quelle: "stiko", punkte: [
    "Mpox: bei erhöhtem Risiko zwei Dosen MVA-BN im Abstand von mindestens 28 Tagen. Wer früher gegen Pocken geimpft wurde und gesund ist, braucht nur eine.",
    "Nach Kontakt möglichst innerhalb von 14 Tagen impfen."] },
  "howell-jolly": { quelle: "stiko", punkte: [
    "Bei Asplenie: Pneumokokken mit PCV20, Meningokokken ACWY und B, dazu einmalig Hib."] },
  "zecke": { quelle: "fsme", punkte: [
    "Risikogebiet sind 185 Kreise in Deutschland, in Bayern 95 von 96. Ausgenommen ist nur die Stadt Schweinfurt.",
    "2025 wurden 693 FSME-Fälle gemeldet, die dritthöchste Zahl seit 2001."] },
  "gonokokken": { quelle: "sti", punkte: [
    "Ceftriaxon 1 bis 2 g einmalig, i.v. oder i.m. Azithromycin 1,5 g nur zusätzlich, wenn die Zuverlässigkeit unsicher ist.",
    "Bei Chlamydien außerdem Doxycyclin zweimal 100 mg für 7 Tage.",
    "Kontrolle mit NAAT nach 4 Wochen, bei anhaltenden Beschwerden früher und mit Kultur."] },
  "syphilis-sekundaer": { quelle: "sti", punkte: [
    "Frühsyphilis (unter 1 Jahr): Benzathin-Benzylpenicillin 2,4 Mio. IE einmalig i.m. Später oder unklar: an Tag 1, 8 und 15.",
    "Diagnostik: spezifischer Immunoassay, dann ein zweiter spezifischer Test, Aktivität über RPR oder VDRL.",
    "Vor der ersten Gabe Prednisolon erwägen, um eine Jarisch-Herxheimer-Reaktion abzuschwächen.",
    "Erfolg: Titer fällt innerhalb von 6 Monaten um mindestens zwei Stufen."] },
  "malaria-tropica": { quelle: "malaria", punkte: [
    "Kompliziert: Artesunat 2,4 mg/kg i.v. zu Beginn, nach 12, 24, 48 und 72 Stunden, danach orale Therapie.",
    "Kompliziert ist sie unter anderem bei Bewusstseinsstörung, Krampfanfall, Sättigung unter 92 %, Schock oder Hyperparasitämie."] },
  "kryptokokken": { quelle: "krypto", punkte: [
    "Bevorzugt bei HIV: einmalig liposomales Amphotericin B 10 mg/kg, dazu 14 Tage Flucytosin und Fluconazol 1200 mg am Tag.",
    "Gleich wirksam wie die frühere 7-Tage-Therapie, aber weniger giftig."] },
  "labor-meningitis": { quelle: "meningitis", punkte: [
    "Antibiotikum möglichst innerhalb von 1 Stunde nach Ankunft, spätestens nach 3 Stunden.",
    "Dexamethason 10 mg viermal täglich, kurz vor oder mit dem Antibiotikum. Weiter für 4 Tage nur bei Pneumokokken oder weiterem Verdacht darauf.",
    "Ceftriaxon zweimal 2 g plus Ampicillin sechsmal 2 g am Tag.",
    "CT vor der Punktion nur bei schwerer Bewusstseinsstörung, neuem fokalem Defizit oder frischem Anfall. Dann zuerst Blutkulturen und Therapie.",
    "Meningokokken: Isolierung bis 24 Stunden nach Beginn der Antibiotika."] },

  // ------------------------------------------------ HNO
  "angina-tonsillaris": { quelle: "tonsille", punkte: [
    "Schnelltest nur mit 3 bis 15 Jahren und ab 3 Punkten im Score. Negativ heißt: kein Antibiotikum.",
    "Penicillin V kann bei gutem Verlauf nach 5 Tagen beendet werden.",
    "Tonsillektomie erst ab 7 Episoden in 12 Monaten, 5 pro Jahr über zwei Jahre oder 3 pro Jahr über drei Jahre."] },
  "scharlachzunge": { quelle: "hno", punkte: ["Penicillin bleibt erste Wahl bei Streptokokken der Gruppe A, Makrolide sind nur zweite Wahl."] },
  "peritonsillarabszess": { quelle: "hno", punkte: [
    "Erste Wahl bei Abszessen im Rachen: Aminopenicillin plus Betalaktamase-Hemmer.",
    "Clindamycin ist nur noch bei Penicillinallergie vorgesehen."] },

  // ------------------------------------------------ Herz und Lunge
  "vorhofflimmern": { quelle: "vhf", punkte: [
    "Kardioversion ohne Vorbereitung nur noch bei Dauer unter 24 Stunden, früher waren es 48.",
    "CHA₂DS₂-VA ohne Punkt für das Geschlecht: Antikoagulation ab 2 Punkten empfohlen, bei 1 Punkt erwägen.",
    "Bei anfallsweisem Vorhofflimmern ist die Ablation eine Möglichkeit der ersten Wahl."] },
  "vorderwandinfarkt": { quelle: "acs", punkte: [
    "Duale Plättchenhemmung in der Regel 12 Monate.",
    "Bei weiteren Engstellen: vollständige Revaskularisation im selben Eingriff oder innerhalb von 45 Tagen."] },
  "lungenembolie": { quelle: "le", punkte: [
    "Neu in den USA: fünf klinische Kategorien A bis E. Kategorie A (ohne Beschwerden) kann direkt nach Hause.",
    "In Europa gelten weiter die vier Risikoklassen der ESC von 2019, eine neue ESC-Leitlinie ist angekündigt."] },
  "pneumothorax": { quelle: "pneu", punkte: [
    "Behandlungsbedürftiger primärer Spontanpneu: zuerst Aspiration oder dünne Drainage bis 14 Charrière.",
    "Bleibt die Aspiration erfolglos, folgt die Thoraxdrainage."] },

  // ------------------------------------------------ Innere Medizin und Auge
  "uratkristalle": { quelle: "gicht", punkte: [
    "Anfall: möglichst früh Colchicin, Steroid oder NSAR, gleichrangig.",
    "Dauertherapie bei mehr als einem Anfall pro Jahr, stark einschränkendem Anfall oder Tophi.",
    "Ziel unter 6 mg/dl (360 µmol/l)."] },
  "gallenstein": { quelle: "galle", punkte: ["Akute Cholezystitis: laparoskopische Operation innerhalb von 24 Stunden nach Aufnahme."] },
  "siegelringzellkarzinom": { quelle: "magen", punkte: [
    "Seit März 2026 ist perioperativ Durvalumab zusätzlich zu FLOT zugelassen, danach als Erhaltung (MATTERHORN-Schema)."] },
  "labor-dka": { quelle: "dka", punkte: [
    "Alle drei nötig: Glukose ab 200 mg/dl oder bekannter Diabetes, β-Hydroxybutyrat ab 3,0 mmol/l, pH unter 7,3 oder Bikarbonat unter 18 mmol/l.",
    "Die Anionenlücke gehört nicht mehr zu den Kriterien.",
    "Unter 250 mg/dl Glukose zusätzlich infundieren, Insulin weiter bis die Ketoazidose behoben ist."] },
  "zentralarterienverschluss": { quelle: "zav", punkte: [
    "Tenecteplase innerhalb von 4,5 Stunden brachte keine signifikant bessere Sehschärfe als ASS, dafür mehr Nebenwirkungen, darunter eine tödliche Hirnblutung."] },

  // ------------------------------------------------ Zweite Runde: Haut
  "atopisches-ekzem": { quelle: "ad", punkte: [
    "Dupilumab soll bei mittelschwerer bis schwerer Form eingesetzt werden, wenn eine Systemtherapie nötig ist, bei Kindern wie Erwachsenen.",
    "Systemtherapie heißt: Lokale Mittel reichen nicht aus, bei Erwachsenen auch zusammen mit UV-Licht nicht."] },
  "alopecia-areata": { quelle: "aa", punkte: [
    "Topische Steroide als Basis bei leichtem und mäßigem Befall in jedem Alter.",
    "Erwachsene mit schwerem Befall: JAK-Inhibitor anbieten.",
    "Ohne Ansprechen Steroide, topisch oder intraläsional, nach spätestens 3 Monaten beenden."] },
  "bulloeses-pemphigoid": { quelle: "pemphigus", punkte: [
    "Neu aufgenommen: Dupilumab als Alternative, bisher off-label.",
    "Eigenes Kapitel zum Pemphigoid unter Checkpoint-Inhibitoren: Bei Krebstherapie danach fragen."] },
  "pemphigus-vulgaris": { quelle: "pemphigus", punkte: [
    "Rituximab 1 g an Tag 0 und 14, dazu Prednisolon 1 mg/kg am Tag.",
    "Vor Rituximab den Impfstatus klären, wenn die Zeit reicht.",
    "Für die Immunfluoreszenz neben der Blase biopsieren, höchstens 1 cm entfernt."] },
  "infantiles-haemangiom": { quelle: "haemangiom", punkte: [
    "In Problemzonen früh behandeln, am besten im 2. bis 5. Lebensmonat.",
    "Propranolol mindestens 6 Monate, Dosis alle 4 Wochen ans Gewicht anpassen."] },
  "acne-vulgaris": { quelle: "akne", punkte: [
    "Antibiotika als Tablette nie allein, sondern mit topischem Retinoid, Benzoylperoxid oder Azelainsäure.",
    "Bevorzugt wird Doxycyclin, Isotretinoin ist für schwere Formen vorgesehen."] },
  "angiooedem-zunge": { quelle: "hae", punkte: [
    "Attacke bei hereditärem Angioödem: sofort C1-Inhibitor-Konzentrat oder Icatibant, auch beim Larynxödem.",
    "ACE-Hemmer können Attacken stark vermehren und sind zu meiden.",
    "Etwa 20 % sind Neumutationen, die Familienanamnese kann also leer sein."] },

  // ------------------------------------------------ Zweite Runde: Mund
  "aphthe": { quelle: "aphthe", punkte: [
    "Biopsie, wenn eine länger bestehende Läsion beim Erwachsenen nicht eindeutig als Aphthe einzuordnen ist.",
    "Schwere, therapieresistente Form: Colchicin, danach Dapson oder Apremilast. Prednisolon nur kurz im Akutfall."] },
  "orale-leukoplakie": { quelle: "mund", punkte: [
    "Jede unklare Schleimhautveränderung, die länger als 2 Wochen besteht, unverzüglich fachärztlich abklären lassen."] },

  // ------------------------------------------------ Zweite Runde: Auge
  "herpes-keratitis": { quelle: "hsv", punkte: [
    "Oberflächliche Form: Aciclovir-Salbe oder Ganciclovir-Gel fünfmal täglich, keine Steroide.",
    "Tiefe Form im Stroma oder Endothel: antiviral plus Steroid, bei Befall des Endothels zusätzlich systemisch antiviral.",
    "Ab 2 Rezidiven im Jahr: Aciclovir zweimal 400 mg täglich für mindestens ein Jahr."] },
  "diabetische-retinopathie": { quelle: "nvl", punkte: [
    "Ohne Netzhautschäden und bei geringem Risiko reicht die Kontrolle alle 2 Jahre, sonst jährlich."] },
  "amd": { quelle: "amd", punkte: [
    "Feuchte Form: zu Beginn drei Injektionen im Abstand von 4 Wochen.",
    "Zugelassen waren zum Stand der Stellungnahme Ranibizumab, Aflibercept, Brolucizumab und Faricimab, Bevacizumab wird off-label genutzt."] },
  "venenastverschluss": { quelle: "rvv", punkte: [
    "Bei Makulaödem mit Sehverlust: zuerst drei Anti-VEGF-Injektionen im Monatsabstand, alternativ ein Steroid.",
    "Fokaler Laser erst, wenn die Injektionen nicht ausreichen."] },
  "hintere-synechien": { quelle: "uveitis", punkte: [
    "Bei Kindern mit juveniler idiopathischer Arthritis ist das Auge äußerlich oft unauffällig. Nur die Spaltlampe zeigt die Uveitis, deshalb regelmäßig kontrollieren."] },
  "stauungspapille": { quelle: "iih", punkte: [
    "Eröffnungsdruck über 250 mm Wassersäule gilt bei Erwachsenen als beweisend.",
    "Gewichtsabnahme plus Acetazolamid wirkt besser als Gewichtsabnahme allein.",
    "Acetazolamid zu Beginn zweimal 500 mg, höchstens 2.000 mg am Tag, off-label.",
    "Auch Tetrazykline können den Hirndruck steigern: nach Aknetherapie fragen."] },

  // ------------------------------------------------ Zweite Runde: Neuro und Radiologie
  "subarachnoidalblutung": { quelle: "sab", punkte: [
    "Ein natives CT in den ersten 6 Stunden erkennt die Blutung mit etwa 99 % Sensitivität und kann sie ausschließen.",
    "Aneurysma möglichst innerhalb von 24 Stunden ausschalten, um eine Nachblutung zu verhindern.",
    "Nimodipin früh und enteral geben. Statine und Magnesium nicht routinemäßig, Antiepileptika nur bei hohem Risiko."] },
  "epiduralhaematom": { quelle: "sht", punkte: [
    "Jede raumfordernde Blutung im Schädel ist eine absolut dringliche OP-Indikation."] },
  "subduralhaematom": { quelle: "sht", punkte: [
    "Jede raumfordernde Blutung im Schädel ist eine absolut dringliche OP-Indikation."] },
  "glioblastom": { quelle: "gliom", punkte: [
    "Nach Bestrahlung mit Temozolomid folgen in der Regel 6 Zyklen Temozolomid.",
    "Ältere oder geschwächte Menschen: kürzere, hypofraktionierte Bestrahlung mit Temozolomid.",
    "Der MGMT-Status hilft bei der Entscheidung vor allem bei älteren Menschen."] },
  "aortendissektion": { quelle: "dissektion", punkte: [
    "Ziel: systolisch 100 bis 120 mmHg und Herzfrequenz unter 60 pro Minute, zuerst Betablocker i.v.",
    "Unkomplizierte Typ-B-Dissektion mit Risikomerkmalen: TEVAR in der Phase von Tag 15 bis 90. Risikomerkmale sind zum Beispiel Einriss über 10 mm, Aorta über 40 mm oder falsches Lumen über 25 mm."] },
  "miliartuberkulose": { quelle: "tb", punkte: [
    "Standard unverändert: 2 Monate Vierfachtherapie, dann 4 Monate Isoniazid plus Rifampicin.",
    "Die international mögliche 4-Monats-Therapie wird in der EU nicht empfohlen, weil Rifapentin fehlt."] },
  "tbc-kaverne": { quelle: "tb", punkte: [
    "Resistenztestung aus der ersten verfügbaren Kultur, dazu molekularer Schnelltest auf Isoniazid- und Rifampicinresistenz.",
    "Rifampicinresistente Tuberkulose: verkürzte Therapie über mindestens 6 Monate mit Bedaquilin, Pretomanid, Linezolid und Moxifloxacin (BPaLM)."] },
  "adpkd": { quelle: "adpkd", punkte: [
    "18 bis 49 Jahre mit guter Nierenfunktion: Blutdruckziel bis 110/75 mmHg zu Hause, wenn es vertragen wird. Ab 50 Jahren systolisch unter 120 mmHg.",
    "Tolvaptan ab einer eGFR von 25 bei schnellem Verlauf, also Mayo-Klasse 1C bis 1E oder Verlust von mindestens 3 ml/min im Jahr.",
    "Für alle: salzarm essen, viel trinken, Gewicht halten."] },
  "nierenausgussstein": { quelle: "stein", punkte: [
    "Perkutane Nephrolitholapaxie ist das Verfahren der Wahl bei Nierensteinen über 2 cm."] },
  "hydronephrose": { quelle: "stein", punkte: [
    "Harnstau mit Fieber oder Entzündungszeichen: sofort ableiten. Nephrostomie und Harnleiterschiene gelten als gleichwertig."] },
  "colles-fraktur": { quelle: "radius", punkte: [
    "CT, um Begleitverletzungen der Handwurzel zu finden und die Gelenkfläche zu beurteilen.",
    "Immer nach einer begleitenden Skaphoidfraktur und nach Bandverletzungen suchen."] },
  "blasenmole": { quelle: "mole", punkte: [
    "Saugkürettage unter Ultraschallkontrolle, Blutkonserven bereithalten.",
    "hCG wöchentlich bis zur Negativität, bei kompletter Mole danach monatlich für mindestens 6 Monate nach der Kürettage. In dieser Zeit sicher verhüten, auch hormonell möglich.",
    "Persistierende Erkrankung nach kompletter Mole in 16 bis 23 %, nach Partialmole in 0,5 bis 4 %.",
    "Anti-D bei Rhesus-negativen Frauen nach Partialmole, oder wenn die Histologie nach 72 Stunden noch fehlt."] },

  // ------------------------------------------------ Zweite Runde: Herz und Gefäße
  "torsade": { quelle: "va", punkte: [
    "Magnesium i.v. wird auch bei normalem Magnesiumspiegel empfohlen.",
    "Angeborenes langes QT: bevorzugt nichtselektive Betablocker, also Nadolol oder Propranolol. Bei LQT3 kommt Mexiletin infrage."] },
  "brugada": { quelle: "brugada", punkte: [
    "Für alle: Fieber sofort senken, auslösende Medikamente (brugadadrugs.org), Kokain, Cannabis und viel Alkohol meiden.",
    "ICD nach überlebtem Herzstillstand oder dokumentierter anhaltender Kammertachykardie.",
    "Chinidin bei wiederholten ICD-Schocks oder wenn ein ICD nicht möglich ist."] },
  "av-block-3": { quelle: "pacing", punkte: [
    "Schrittmacher bei AV-Block III. Grades, auch ohne Beschwerden.",
    "Ausnahme: vorübergehende, behebbare Ursache, zum Beispiel Lyme-Karditis. Dann nur zeitweise stimulieren."] },
  "wpw": { quelle: "svt", punkte: [
    "Bei Vorhofflimmern mit Präexzitation auch kein Amiodaron i.v., das ist neu seit 2019.",
    "International werden Ibutilid oder Procainamid genannt, bei Instabilität elektrische Kardioversion."] },
  "marfan-handgelenk": { quelle: "marfan", punkte: [
    "Operation der Aortenwurzel ab 50 mm. Ab 45 mm erwägen, wenn Risikofaktoren dazukommen, etwa Dissektion in der Familie."] },
  "splitterblutungen": { quelle: "ie", punkte: [
    "Neben der Echokardiographie zählen jetzt auch Herz-CT und PET/CT als Hauptkriterium.",
    "Antibiotikaprophylaxe vor Zahneingriffen nur bei hohem Risiko, dazu gehören auch Katheterklappen.",
    "Nach stabiler Anfangsphase ist der Wechsel auf orale oder ambulante Therapie möglich."] },
  "caput-medusae": { quelle: "blutung", punkte: [
    "Kompensierte Zirrhose mit portaler Hypertension: Betablocker, bevorzugt Carvedilol, auch ohne Risikovarizen.",
    "Verdacht auf Varizenblutung: Vasokonstriktor wie Terlipressin und Antibiotikum schon vor der Endoskopie.",
    "Früher TIPS bei Child B ab 8 Punkten mit aktiver Blutung oder Child C bis 13 Punkte."] },

  // ------------------------------------------------ Zweite Runde: Blut
  "aml-auerstaebchen": { quelle: "apl", punkte: [
    "Schon beim Verdacht auf Promyelozytenleukämie ATRA beginnen, nicht auf die Genetik warten.",
    "Bis 10.000 Leukozyten/µl ist ATRA plus Arsentrioxid ohne Chemotherapie Standard. Heilungschance über 90 %."] },
  "hodgkin": { quelle: "hodgkin", punkte: [
    "Neuer Standard in fortgeschrittenen Stadien (18 bis 60 Jahre): 4 bis 6 Zyklen BrECADD, Bestrahlung nur von PET-positiven Resten."] },
  "sichelzellen": { quelle: "sichel", punkte: [
    "Akutes Thoraxsyndrom: einfache Transfusion bei Hb unter 7 g/dl, sonst oder bei fulminantem Verlauf Austauschtransfusion.",
    "Akutes neurologisches Ereignis: rasch austauschen, HbS unter 30 % senken.",
    "Die Gentherapie Exa-Cel ist ab 12 Jahren zugelassen, wenn Schmerzkrisen wiederkehren und kein passender verwandter Spender da ist."] },
  "fragmentozyten": { quelle: "ttp", punkte: [
    "Erworbene TTP: Plasmaaustausch plus Steroide stark empfohlen, Rituximab und Caplacizumab als bedingte Empfehlung.",
    "Angeborene TTP, neu 2025: vorbeugend rekombinantes ADAMTS13 statt Plasma."] },
  "labor-eisenmangel": { quelle: "eisen", punkte: [
    "Beginn mit 50 bis 100 mg Eisen(II) am Tag, Ziel ist ein Ferritin von 50 bis 100 µg/l.",
    "Serumeisen allein ist für die Diagnose ungeeignet, es schwankt im Tagesverlauf."] },
  "koilonychie": { quelle: "eisen", punkte: [
    "Anämie nach WHO: Hb unter 12 g/dl bei Frauen, unter 13 g/dl bei Männern.",
    "Ferritin fällt schon, bevor eine Anämie entsteht."] },

  // ------------------------------------------------ Zweite Runde: Rheuma und Hormone
  "schmetterlingserythem": { quelle: "sle", punkte: [
    "Prednisolon nach 6 Monaten höchstens 5 mg am Tag, besser ganz absetzen.",
    "Hydroxychloroquin für alle, laut EULAR etwa 5 mg/kg am Tag."] },
  "bambusstab": { quelle: "axspa", punkte: [
    "NSAR einschließlich Coxibe sind erste Wahl, bei anhaltender Aktivität folgen TNF- oder IL-17-Hemmer.",
    "Regelmäßige Bewegungstherapie gehört dazu. Keine chirotherapeutischen Manipulationen an der Wirbelsäule."] },
  "schwanenhals": { quelle: "ra", punkte: [
    "Reicht die erste Basistherapie nicht, ist ein Biologikum der Standard. JAK-Inhibitoren nur nach Abwägung der Risiken.",
    "Vor einer geplanten Schwangerschaft JAK-Inhibitoren absetzen.",
    "Kein Biologikum als allererste Therapie vor Methotrexat."] },
  "struma": { quelle: "schilddruese", punkte: [
    "Knoten im Ultraschall mit einem TIRADS-System einstufen.",
    "Feinnadelpunktion nur gezielt bei verdächtigen Knoten ab 1 cm.",
    "Ein kalter Knoten allein ist kein Grund zu operieren."] },
  "labor-phpt": { quelle: "phpt", punkte: [
    "Die Diagnose steht im Labor. Bildgebung entscheidet nicht, ob operiert wird, sondern nur wie.",
    "Erste Wahl sind Sonographie und Sestamibi-Szintigraphie."] },
  "labor-addison": { quelle: "steroid", punkte: [
    "Häufiger als der Morbus Addison ist die Insuffizienz durch Steroide. Risiko ab 3 bis 4 Wochen Therapie mit mehr als etwa 4 bis 6 mg Prednisolon am Tag."] },
  "labor-siadh": { quelle: "natrium", punkte: [
    "Fast die Hälfte spricht auf Trinkmengenbeschränkung nicht an. Danach gelten Harnstoff und Tolvaptan als am wirksamsten.",
    "Schwere Symptome: Bolus von 100 bis 150 ml NaCl 3 %, bei Bedarf wiederholen, Natrium engmaschig kontrollieren."] },

  // ------------------------------------------------ Paket 2
  "bauchaortenaneurysma": { quelle: "baa", punkte: [
    "Gesetzlich versicherte Männer ab 65 Jahren haben einmal Anspruch auf ein Ultraschall-Screening.",
    "Ab 5,5 cm Durchmesser wird meist operiert. Das betrifft etwa 2 von 1000 untersuchten Männern."] },
  "tvt-sono": { quelle: "vte", punkte: [
    "Isolierte Thrombose am Unterschenkel: 3 Monate Antikoagulation.",
    "D-Dimer mit einem hochsensitiven, quantitativen Test bestimmen. Der Grenzwert darf an die klinische Wahrscheinlichkeit angepasst werden: 1000 µg/l bei 0 Punkten im dreistufigen Wells-Score, 500 µg/l bei 1 bis 2 Punkten."] },
  "cholezystitis-sono": { quelle: "galle", punkte: [
    "Laparoskopische Operation innerhalb von 24 Stunden nach Aufnahme."] },
  "hodenmikrolithiasis": { quelle: "hoden", punkte: [
    "Ohne weitere Risikofaktoren keine Hodenbiopsie."] },
  "seminom": { quelle: "hoden", punkte: [
    "Vor der Entfernung des Hodens AFP, Beta-hCG und LDH bestimmen und danach bis zur Normalisierung verfolgen.",
    "Sehr hohes Beta-hCG spricht für ein metastasiertes Chorionkarzinom."] },
  "medullaeres-sd-karzinom": { quelle: "schilddruese", punkte: [
    "Knoten im Ultraschall mit einem TIRADS-System einstufen.",
    "Feinnadelpunktion gezielt bei verdächtigen Knoten ab 1 cm."] },
  "papillaeres-sd-karzinom": { quelle: "schilddruese", punkte: [
    "Feinnadelpunktion gezielt bei verdächtigen Knoten ab 1 cm.",
    "Ein kalter Knoten allein ist kein Grund zu operieren."] },
  "intrazerebrale-blutung": { quelle: "icb", punkte: [
    "Systolischen Blutdruck möglichst innerhalb von 2 Stunden auf höchstens 140 mmHg senken, aber nicht unter 110 mmHg und um nicht mehr als 90 mmHg.",
    "Keine Plättchenkonzentrate. Tranexamsäure kann erwogen werden.",
    "Die S1-Leitlinie zum Hirndruck (2024) nennt als Ziel 130 bis 150 mmHg."] },
  "multiple-sklerose": { quelle: "ms", punkte: [
    "Für die Diagnose gelten jetzt die McDonald-Kriterien von 2024.",
    "Schub: Methylprednisolon 500 bis 1000 mg am Tag über 3 bis 5 Tage, möglichst früh beginnen."] },
  "hirnabszess": { quelle: "hirnabszess", punkte: [
    "Außerhalb des Krankenhauses erworben: Ceftriaxon 2-mal 2 g oder Cefotaxim 4-mal 3 g, dazu Metronidazol 3-mal 0,5 g. Bei MRSA-Verdacht plus Vancomycin.",
    "Nach Operation oder Trauma, wie in diesem Fall: Meropenem plus Vancomycin.",
    "Dauer 4 bis 8 Wochen."] },
  "herpesenzephalitis": { quelle: "enzephalitis", punkte: [
    "Schon bei Verdacht sofort Aciclovir i.v., auch wenn die Lumbalpunktion wegen Hirndruck warten muss.",
    "Früh ins MRT. Das CT reicht für die frühe Diagnose nicht aus."] },
  "pontine-myelinolyse": { quelle: "natrium", punkte: [
    "Schwere Hyponatriämie: Bolus von 100 bis 150 ml NaCl 3 %, danach das Natrium engmaschig kontrollieren."] },
  "vorhofflattern": { quelle: "svt", punkte: [
    "Auch ohne Vorhofflimmern sollte eine Antikoagulation erwogen werden. Ab welchem Risiko, ist nicht geklärt.",
    "Mit gleichzeitigem Vorhofflimmern gilt dasselbe wie dort."] },
  "avnrt": { quelle: "svt", punkte: [
    "Bei Beschwerden wird die Katheterablation den meisten als erste Wahl angeboten. Das Risiko für einen AV-Block ist sehr klein."] },
  "kammertachykardie": { quelle: "va", punkte: [
    "Instabiler Kreislauf: sofort synchronisiert kardiovertieren.",
    "Stabiler Kreislauf: Procainamid oder Amiodaron i.v. möglich. Vorher ein 12-Kanal-EKG schreiben."] },
  "long-qt": { quelle: "va", punkte: [
    "Angeborene Form: nichtselektive Betablocker, bevorzugt Nadolol oder Propranolol. Bei LQT3 kommt Mexiletin infrage."] },
  "hinterwandinfarkt": { quelle: "acs", punkte: [
    "Duale Plättchenhemmung in der Regel 12 Monate.",
    "Bei weiteren Engstellen: vollständige Revaskularisation im selben Eingriff oder innerhalb von 45 Tagen."] },
  "hyperkaliaemie-ekg": { quelle: "reanimation", punkte: [
    "Schwer mit EKG-Veränderungen: 10 ml Kalziumchlorid 10 % über 5 Minuten, ersatzweise 30 ml Kalziumglukonat 10 % über 10 Minuten.",
    "Ab 6,0 mmol/l: 10 Einheiten Insulin plus 25 g Glukose i.v., dazu Salbutamol 10 bis 20 mg vernebelt.",
    "Glukose unter 7 mmol/l (126 mg/dl): danach Glukose 10 % mit 50 ml pro Stunde über 5 Stunden."] },
  "osborn-welle": { quelle: "reanimation", punkte: [
    "Lebenszeichen bis zu 1 Minute lang prüfen.",
    "Kerntemperatur mit einem Thermometer messen, das niedrige Werte anzeigt. Sonst hilft das Schweizer Stadiensystem.",
    "Im Kreislaufstillstand direkt in ein Zentrum mit extrakorporaler Erwärmung."] },
  "perikarditis-ekg": { quelle: "perikarditis", punkte: [
    "NSAR und Colchicin sind beide Klasse-I-Empfehlungen.",
    "Neuer Oberbegriff für Myokarditis, Perikarditis und Mischformen: inflammatory myopericardial syndrome (IMPS)."] },
  "multiples-myelom": { quelle: "myelom", punkte: [
    "Bei Diagnose ein Ganzkörper-CT, um die Knochenschäden zu erfassen."] },
  "m-gradient": { quelle: "myelom", punkte: [
    "Bei monoklonaler Gammopathie nicht nur an das Myelom denken, sondern auch andere lymphatische Erkrankungen ausschließen."] },
  "eisenmangel-ausstrich": { quelle: "eisen", punkte: [
    "Beginn mit 50 bis 100 mg Eisen(II) am Tag.",
    "Ferritin fällt schon, bevor eine Anämie entsteht. Serumeisen allein ist ungeeignet."] },
  "riesenzellarteriitis": { quelle: "rza", punkte: [
    "Ohne Sehstörung: 40 bis 60 mg Prednisolon am Tag.",
    "Mit Sehstörung: sofort 500 bis 1000 mg Methylprednisolon i.v. über 3 bis 5 Tage."] },
  "zoeliakie": { quelle: "zoeliakie", punkte: [
    "Zuerst Transglutaminase-IgA im Blut, erst danach die Magenspiegelung mit Biopsien aus dem Duodenum.",
    "Bei Erwachsenen gehören die Biopsien immer dazu. Bei Kindern kann man unter bestimmten Bedingungen darauf verzichten."] },
  "eosinophile-oesophagitis": { quelle: "eoe", punkte: [
    "Mindestens 6 Biopsien aus verschiedenen Höhen.",
    "Auch nach steckengebliebenem Essen ohne klare Ursache biopsieren.",
    "Budesonid als Schmelztablette war in den Studien deutlich besser als Placebo."] },
  "colitis-ulcerosa": { quelle: "cu", punkte: [
    "Zwischen dem 6. und 8. Krankheitsjahr eine Kontrollkoloskopie mit mindestens zwei Biopsien aus jedem Abschnitt, egal wie aktiv die Krankheit ist."] },
  "kolonpolyp": { quelle: "krk", punkte: [
    "Nach 1 oder 2 Adenomen mit niedrigem Risiko reicht die nächste Koloskopie nach 7 bis 10 Jahren."] },
  "ulcus-duodeni": { quelle: "blutung", punkte: [
    "Blutung mit Risikofaktoren: Endoskopie innerhalb von 24 Stunden. Stabil und ohne Risikofaktoren: innerhalb von 24 bis 72 Stunden."] },
  "oesophagusvarizen": { quelle: "blutung", punkte: [
    "Bei Verdacht auf Varizenblutung Vasokonstriktor (Terlipressin, Somatostatin oder Octreotid) und Antibiotikum schon vor der Endoskopie.",
    "Früher TIPS bei Child B ab 8 Punkten mit aktiver Blutung oder Child C bis 13 Punkte."] },
  "linitis-plastica": { quelle: "magen", punkte: [
    "Seit März 2026 ist perioperativ Durvalumab zusätzlich zu FLOT zugelassen, danach als Erhaltung."] },
  "lungenszintigraphie-embolie": { quelle: "le", punkte: [
    "In Europa gelten weiter die vier Risikoklassen der ESC von 2019. Die US-Leitlinie von 2026 nennt fünf Kategorien von A bis E."] },
  "pankreatitis-ct": { quelle: "pankreatitis", punkte: [
    "Zwei von drei Kriterien genügen: typische Beschwerden, Lipase über dem Dreifachen der Norm, passende Bildgebung.",
    "Leichter Verlauf: früh essen lassen, unabhängig von der Lipase.",
    "Reicht das nicht aus, innerhalb von 24 bis 72 Stunden enteral ernähren."] },

  // ------------------------------------------------ Paket 3 und 4
  "lobaerpneumonie": { quelle: "cap", punkte: [
    "Leichte Form ohne Begleitkrankheit: Amoxicillin dreimal täglich 750 bis 1000 mg, höchstens 5 Tage. Nach 2 bis 3 Tagen neu beurteilen.",
    "Im Krankenhaus bei gutem Ansprechen 5 bis 7 Tage.",
    "In der Hausarztpraxis schätzt CRB-65 das Risiko eher zu hoch ein, also zusätzlich individuell entscheiden."] },
  "spannungspneumothorax": { quelle: "polytrauma", punkte: [
    "Schon bei klinischem Verdacht sofort entlasten.",
    "Mit einmaliger Nadeldekompression oder gleich mit einer Minithorakotomie."] },
  "wirbelkoerperfraktur": { quelle: "dvo", punkte: [
    "Nach einer osteoporotischen Wirbelkörper- oder Hüftfraktur die Medikamente ohne Verzögerung beginnen.",
    "Entscheidend ist das Frakturrisiko in den nächsten 3 Jahren: ab 5 % Therapie empfohlen, ab 10 % knochenaufbauend mit Romosozumab oder Teriparatid."] },
  "hueftfraktur": { quelle: "dvo", punkte: [
    "Nach dem Bruch die Osteoporosetherapie ohne Verzögerung beginnen.",
    "Ab 65 Jahren mindestens 1 g Eiweiß pro Kilogramm am Tag."] },
  "pertrochantaere-fraktur": { quelle: "hip", punkte: [
    "Operation innerhalb von 24 Stunden: In 18 Beobachtungsstudien war die Sterblichkeit nach einem Jahr um 21 % niedriger."] },
  "akute-otitis-media": { quelle: "hno", punkte: [
    "Erste Wahl bei unkompliziertem Verlauf ist Amoxicillin.",
    "Cephalosporine nur, wenn Amoxicillin nicht geht. Sie waren in einer großen Registerstudie unterlegen."] },
  "pneumokokken-liquor": { quelle: "meningitis", punkte: [
    "Antibiotikum möglichst innerhalb von 1 Stunde: Ceftriaxon zweimal 2 g plus Ampicillin sechsmal 2 g am Tag.",
    "Dexamethason 10 mg viermal täglich, kurz vor oder mit dem Antibiotikum. Bei Pneumokokken 4 Tage fortsetzen."] },
  "gichttophus": { quelle: "gicht", punkte: [
    "Tophi sind ein Grund für eine Dauertherapie.",
    "Zielwert der Harnsäure in der Leitlinie: unter 6 mg/dl (360 µmol/l)."] },
  "rheumatoide-arthritis": { quelle: "ra", punkte: [
    "Kein Biologikum als allererste Therapie vor Methotrexat.",
    "Reicht die erste Basistherapie nicht, ist ein Biologikum der Standard. JAK-Inhibitoren nur nach Abwägung der Risiken."] },
  "janeway-laesionen": { quelle: "ie", punkte: [
    "Neben der Echokardiographie zählen jetzt auch Herz-CT und PET/CT als Hauptkriterium."] },
  "osler-knoetchen": { quelle: "ie", punkte: [
    "Antibiotikaprophylaxe vor Zahneingriffen nur bei hohem Risiko, dazu gehören auch Katheterklappen.",
    "Nach stabiler Anfangsphase ist der Wechsel auf orale oder ambulante Therapie möglich."] },
  "zungenkarzinom": { quelle: "mund", punkte: [
    "Jede unklare Schleimhautveränderung, die länger als 2 Wochen besteht, unverzüglich fachärztlich abklären lassen."] },
  "borrelien-dunkelfeld": { quelle: "lyme", punkte: [
    "Beim typischen Erythema migrans sofort behandeln, ohne Labor. Serologie nur bei atypischem Befund."] },
};
