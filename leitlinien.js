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
};
