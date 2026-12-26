// ============================================================
//  serien.js  –  die Serien für die Differentialdiagnosen
// ============================================================
//
//  Eine Serie besteht aus drei Bildern, die es im Trainer schon gibt.
//  „bilder“ nennt ihre ids aus faelle.js, von dort kommen auch die Befunde.
//
//  Listen: Links steht der Text der Musterlösung. Hinter dem | stehen
//  Stichwörter. Kommt eines davon in deiner Antwort vor, setzt die Seite den
//  Haken schon einmal vor. Ohne | zählt der ganze Text als Stichwort.
//
//  „paare“ beantwortet: Woran denkt man, wenn man nur zwei der Bilder sieht?
//
//  EIGENE SERIE: Block kopieren, neue id vergeben, ids der Bilder eintragen.

const SERIEN = [
  {
    id: "endokarditis", diagnose: "Infektiöse Endokarditis",
    auch: ["Endokarditis", "bakterielle Endokarditis", "Endocarditis"],
    bilder: ["splitterblutungen", "janeway-laesionen", "endokarditis-makro"],
    dd: ["Vaskulitis (z. B. ANCA-assoziiert) | vaskulitis, anca, gpa, wegener", "Systemischer Lupus erythematodes mit Libman-Sacks-Endokarditis | lupus, sle, libman", "Marantische (nichtbakterielle) Endokarditis bei Tumor | marantisch, nichtbakteriell, thrombotisch", "Vorhofmyxom | myxom", "Cholesterinembolien | cholesterin", "Sepsis anderer Ursache | sepsis, meningokokken"],
    paare: ["Nur Nagel und Handfläche: Vaskulitis, Lupus, Cholesterinembolien oder einfach ein Trauma am Nagel.", "Nur die Klappe: Auflagerungen gibt es auch bei Libman-Sacks- und marantischer Endokarditis."],
    tests: ["Mehrere Blutkulturen vor dem ersten Antibiotikum | blutkultur, kulturen, bk", "Echokardiographie, erst transthorakal, dann transösophageal | echo, tte, tee, kardiographie", "CRP, BSG, Blutbild | crp, bsg, blutbild, entzündung", "Urinstatus und Kreatinin (Glomerulonephritis) | urin, kreatinin, niere", "EKG (AV-Block als Zeichen für einen Klappenringabszess) | ekg", "Bildgebung auf Embolien, Augenhintergrund (Roth-Flecken) | ct, mrt, fundus, roth, embolie", "Duke-Kriterien anwenden | duke"],
    therapie: ["Antibiotika intravenös über meist 4 bis 6 Wochen, nach Erreger | antibiotik, ampicillin, ceftriaxon, gentamicin, flucloxacillin, vancomycin, penicillin", "Operation bei Herzinsuffizienz, unkontrollierter Infektion oder hohem Embolierisiko | operation, op, klappenersatz, chirurg", "Endokarditis-Team und Suche nach der Eintrittspforte | eintrittspforte, fokus, zahn, team", "Später Prophylaxe bei zahnärztlichen Eingriffen | prophylaxe"],
    merke: "Fieber plus neues Herzgeräusch ist eine Endokarditis, bis das Gegenteil bewiesen ist. Janeway tut nicht weh, Osler schon.",
  },
  {
    id: "sarkoidose", diagnose: "Sarkoidose",
    auch: ["Morbus Boeck", "Boeck", "Löfgren-Syndrom", "Sarkoid"],
    bilder: ["erythema-nodosum", "sarkoidose-histo", "keratische-praezipitate"],
    dd: ["Tuberkulose | tuberkulose, tb, tbc", "Morbus Crohn | crohn, ced", "Lymphom | lymphom, hodgkin", "Morbus Behçet | behcet, behçet", "Berylliose | beryll", "Yersiniose oder Streptokokkeninfekt | yersin, streptokokken", "Granulomatose mit Polyangiitis | gpa, wegener, polyangiitis"],
    paare: ["Nur Haut und Auge: Morbus Behçet, Morbus Crohn, Tuberkulose.", "Nur Haut und Lymphknoten: Tuberkulose, Morbus Crohn, Infekt mit Yersinien.", "Nur Lymphknoten und Auge: Tuberkulose, seltener Syphilis."],
    tests: ["Röntgen-Thorax oder CT (bihiläre Lymphknoten) | röntgen, thorax, ct", "Bronchoskopie mit Biopsie und Lavage (CD4/CD8 erhöht) | bronchoskopie, bal, lavage, biopsie, ebus", "Lungenfunktion mit Diffusionskapazität | lungenfunktion, spirometrie, diffusion, dlco", "Kalzium in Serum und Urin | kalzium, calcium", "Löslicher Interleukin-2-Rezeptor, ACE | il-2, interleukin, ace", "EKG, bei Auffälligkeit Herz-MRT | ekg, herz", "Tuberkulose ausschließen (IGRA, Kultur) | tuberkulose, igra, quantiferon", "Augenarzt | augenarzt, spaltlampe, ophthalm"],
    therapie: ["Oft nur beobachten, viele Verläufe heilen von selbst | beobacht, abwarten, spontan, watch", "NSAR bei akuter Sarkoidose mit Gelenkschmerzen | nsar, ibuprofen, naproxen", "Glukokortikoide bei Organbeteiligung (Herz, Auge, ZNS, Lunge, Hyperkalzämie) | kortison, cortison, glukokortikoid, prednisolon, steroid", "Methotrexat, später TNF-Blocker | methotrexat, mtx, infliximab, tnf, azathioprin", "Am Auge lokal Glukokortikoide und Pupille weitstellen | augentropfen, lokal, mydria, zykloplegi"],
    merke: "Nicht verkäsende Granulome sind kein Beweis. Erst wenn Klinik und Bild passen und Tuberkulose ausgeschlossen ist, steht die Diagnose.",
  },
  {
    id: "marfan", diagnose: "Marfan-Syndrom",
    auch: ["Marfan"],
    bilder: ["marfan-handgelenk", "ectopia-lentis", "aortendissektion"],
    dd: ["Homocystinurie | homocystin, homozystin", "Loeys-Dietz-Syndrom | loeys", "Vaskuläres Ehlers-Danlos-Syndrom | ehlers, danlos", "Familiäres thorakales Aortenaneurysma | familiär, aneurysma", "Weill-Marchesani-Syndrom | weill", "Aortendissektion bei Hypertonie | hypertonie, bluthochdruck", "Linsenluxation nach Trauma | trauma"],
    paare: ["Nur Hand und Auge: Homocystinurie. Dort luxiert die Linse meist nach unten, dazu Thrombosen und Intelligenzminderung.", "Nur Hand und Aorta: Loeys-Dietz-Syndrom oder vaskuläres Ehlers-Danlos-Syndrom.", "Nur die Aorta: Am häufigsten steckt Bluthochdruck dahinter."],
    tests: ["Akut: CT-Angiographie der Aorta | ct, angio", "Echokardiographie mit Aortenwurzel und Klappen | echo", "Genter Kriterien mit Systemscore | gent, ghent, systemscore", "Molekulargenetik (FBN1) und Familienuntersuchung | fbn1, fibrillin, genetik, gentest", "Spaltlampenuntersuchung | spaltlampe, augenarzt, ophthalm", "Homocystein im Plasma | homocystein, homozystein"],
    therapie: ["Dissektion Typ A: sofort operieren | operation, op, chirurg, notfall", "Vorher Blutdruck und Herzfrequenz senken, Schmerz behandeln | blutdruck, esmolol, schmerz, opiat, morphin", "Betablocker oder Sartan auf Dauer | betablocker, sartan, losartan, propranolol, metoprolol", "Aortenwurzel vorbeugend ersetzen, meist ab etwa 50 mm, mit Risikofaktoren früher | wurzelersatz, prophylaktisch, bentall, david, 50 mm", "Regelmäßige Bildgebung, kein Kontakt- oder Kraftsport | kontrolle, bildgebung, sport", "Beratung vor einer Schwangerschaft | schwangerschaft, beratung"],
    merke: "Beim Marfan-Syndrom luxiert die Linse typisch nach oben, bei der Homocystinurie nach unten.",
  },
  {
    id: "basedow", diagnose: "Morbus Basedow",
    auch: ["Basedow", "Graves", "Graves' disease", "Immunhyperthyreose", "Autoimmunhyperthyreose"],
    bilder: ["endokrine-orbitopathie", "praetibiales-myxoedem", "struma"],
    dd: ["Schilddrüsenautonomie | autonom, adenom, plummer", "Hashimoto-Thyreoiditis | hashimoto", "Orbitatumor, Lymphom oder Pseudotumor orbitae | tumor, lymphom, pseudotumor", "IgG4-assoziierte Erkrankung | igg4", "Jodmangelstruma | jodmangel, struma", "Hypertrophe Osteoarthropathie bei Lungentumor | osteoarthropathie, bronchialkarzinom, lunge", "Stauungsdermatitis, Lymphödem | stauung, lymphödem"],
    paare: ["Nur Struma: Jodmangel, Autonomie, Hashimoto-Thyreoiditis.", "Nur Augen: Tumor, Lymphom, idiopathische Orbitaentzündung, IgG4-Erkrankung, bei schneller Entwicklung auch eine Sinus-cavernosus-Fistel.", "Nur Haut und Finger: hypertrophe Osteoarthropathie oder Lymphödem. Mit den Augen zusammen bleibt fast nur Morbus Basedow."],
    tests: ["TSH, fT3, fT4 | tsh, ft3, ft4", "TSH-Rezeptor-Antikörper (TRAK) | trak, rezeptor", "Sonographie der Schilddrüse mit Doppler (echoarm, stark durchblutet) | sono, ultraschall", "Szintigraphie, wenn Autonomie möglich ist | szinti", "Augenärztlich: Exophthalmometrie, Sehschärfe, Farbsehen | augenarzt, ophthalm, hertel, visus", "Orbita-MRT | mrt", "Vor Therapie: Blutbild und Leberwerte | blutbild, leber"],
    therapie: ["Thyreostatika (Thiamazol) über 12 bis 18 Monate | thiamazol, carbimazol, thyreostat, propylthiouracil", "Propranolol gegen Symptome | propranolol, betablocker", "Rückfall: Thyreoidektomie oder Radioiodtherapie | operation, thyreoidektomie, radioiod, radiojod", "Auge: Rauchstopp, Selen bei milder Form, Glukokortikoide intravenös bei aktiver schwerer Form | rauch, selen, kortison, glukokortikoid, prednisolon, steroid", "Radioiod kann die Augen verschlechtern, dann nur mit Kortisonschutz oder gar nicht | verschlechter, kortisonschutz", "Haut: topische Glukokortikoide unter Okklusion | topisch, salbe, okklusion"],
    merke: "Merseburger Trias: Struma, Exophthalmus, Tachykardie. Thiamazol: Bei Fieber und Halsschmerz sofort Blutbild wegen Agranulozytose.",
  },
  {
    id: "sklerose", diagnose: "Systemische Sklerose",
    auch: ["Systemische Sklerodermie", "Sklerodermie", "CREST-Syndrom", "CREST", "limitierte systemische Sklerose", "progressive systemische Sklerose"],
    bilder: ["raynaud", "calcinosis-cutis", "lungenfibrose"],
    dd: ["Primäres Raynaud-Syndrom | primäres raynaud, idiopathisch", "Mischkollagenose (Sharp-Syndrom) | mischkollagenose, sharp, mctd", "Dermatomyositis oder Antisynthetase-Syndrom | dermatomyositis, polymyositis, antisynthetase", "Systemischer Lupus erythematodes | lupus, sle", "Idiopathische pulmonale Fibrose | ipf, idiopathische pulmonale", "Rheumatoide Arthritis mit Lungenbeteiligung | rheumatoide"],
    paare: ["Nur Raynaud und Lunge: Mischkollagenose, Antisynthetase-Syndrom, Lupus.", "Nur Raynaud: meist primär, vor allem bei jungen Frauen mit symmetrischem Befall ohne Ulzera.", "Nur Kalk und Lunge: Dermatomyositis. Der Hautkalk liegt dort meist flächiger."],
    tests: ["ANA, Anti-Zentromer, Anti-Scl-70, RNA-Polymerase III | ana, zentromer, scl-70, scl70, polymerase", "Kapillarmikroskopie am Nagelfalz | kapillar", "Hochauflösendes CT der Lunge | ct", "Lungenfunktion mit Diffusionskapazität | lungenfunktion, diffusion, dlco, spirometrie", "Echokardiographie jährlich, bei Verdacht Rechtsherzkatheter (pulmonale Hypertonie) | echo, rechtsherz, pulmonale hypertonie", "Blutdruck, Kreatinin, Urin (renale Krise) | blutdruck, kreatinin, urin, niere", "Ösophagusmanometrie oder Gastroskopie | manometrie, gastroskopie, ösophagus"],
    therapie: ["Raynaud: Wärme, Rauchstopp, Kalziumkanalblocker | wärme, rauch, kalzium, nifedipin, amlodipin", "Bei Ulzera Iloprost, Bosentan zur Vorbeugung, PDE-5-Hemmer | iloprost, bosentan, sildenafil", "Lunge: Mycophenolat, Tocilizumab, Nintedanib | mycophenolat, nintedanib, tocilizumab, cyclophosphamid, rituximab", "Renale Krise: sofort ACE-Hemmer | ace-hemmer, captopril, ramipril", "Protonenpumpenhemmer bei Reflux | ppi, protonenpumpen, pantoprazol", "Hohe Kortisondosen meiden, sie begünstigen die renale Krise | kortison meiden, kein kortison, steroide meiden"],
    merke: "CREST: Calcinosis, Raynaud, Ösophagus (engl. esophagus), Sklerodaktylie, Teleangiektasien. Anti-Zentromer passt zu limitiert, Anti-Scl-70 zu diffus mit Lungenfibrose.",
  },
  {
    id: "myelom", diagnose: "Multiples Myelom",
    auch: ["Plasmozytom", "Morbus Kahler", "Kahler", "Myelom"],
    bilder: ["plasmazellen", "zylinder", "m-gradient"],
    dd: ["MGUS | mgus, monoklonale gammopathie", "Smoldering Myelom | smoldering, schwelend", "Morbus Waldenström | waldenström, waldenstrom", "AL-Amyloidose | amyloid", "Knochenmetastasen | metastas", "Reaktive Plasmazellvermehrung (Infekt, Leberzirrhose) | reaktiv, infekt, hiv, zirrhose", "Leichtkettenerkrankung | leichtketten"],
    paare: ["Nur Mark und Labor: Myelom, aber auch reaktive Plasmozytose. Dort sind die Plasmazellen polyklonal.", "Nur Niere: Zylinder gibt es auch bei Rhabdomyolyse (Myoglobin) und Hämolyse."],
    tests: ["Serumelektrophorese und Immunfixation in Serum und Urin | elektrophorese, immunfixation", "Freie Leichtketten im Serum | leichtketten", "Kalzium, Kreatinin, Blutbild | kalzium, calcium, kreatinin, blutbild", "Beta-2-Mikroglobulin, Albumin, LDH (Stadium nach R-ISS) | mikroglobulin, ldh, albumin, iss", "Knochenmarkpunktion mit FISH | knochenmark, fish, punktion", "Low-dose-Ganzkörper-CT, MRT oder PET/CT | ct, mrt, pet"],
    therapie: ["Kombination mit CD38-Antikörper, Proteasominhibitor, Immunmodulator und Dexamethason | daratumumab, bortezomib, lenalidomid, dexamethason, cd38, proteasom", "Autologe Stammzelltransplantation bei Eignung, danach Lenalidomid-Erhaltung | stammzell, autolog, transplantation", "Bisphosphonate oder Denosumab | bisphosphonat, denosumab, zoledronat", "Niere: Flüssigkeit, keine NSAR, schnell behandeln | flüssigkeit, volumen, nsar", "Infekt- und Thromboseprophylaxe, Impfungen | prophylaxe, aciclovir, impf", "Bestrahlung schmerzhafter oder instabiler Herde | bestrahl, radiatio, strahlen", "Rückfall: CAR-T-Zellen, bispezifische Antikörper | car-t, bispezifisch"],
    merke: "CRAB: Calcium, Renal, Anämie, Bone. Der U-Stix findet nur Albumin, Leichtketten übersieht er.",
  },
  {
    id: "behcet", diagnose: "Morbus Behçet",
    auch: ["Behcet", "Behçet", "Morbus Adamantiades-Behçet", "Adamantiades-Behçet"],
    bilder: ["aphthe", "hypopyon", "erythema-nodosum"],
    dd: ["Morbus Crohn | crohn, ced", "Sarkoidose | sarkoidose, boeck", "Herpes-simplex-Infektion | herpes, hsv", "HLA-B27-assoziierte Uveitis, reaktive Arthritis | b27, reiter, reaktive arthritis, spondyl", "Systemischer Lupus erythematodes | lupus, sle", "Syphilis | syphilis, lues", "Endophthalmitis oder Keratitis | endophthalmitis, keratitis"],
    paare: ["Nur Mund und Beine: Morbus Crohn, seltener Lupus.", "Nur Auge: infektiöse Keratitis oder Endophthalmitis zuerst ausschließen, dann HLA-B27-Uveitis.", "Nur Auge und Beine: Sarkoidose, Morbus Crohn."],
    tests: ["Diagnose klinisch: wiederkehrende orale Aphthen, dazu genitale Ulzera, Augen- und Hautbefunde | klinisch, genital, icbd, kriterien", "Pathergietest | pathergie", "Augenärztliche Untersuchung mit Fundus | augenarzt, fundus, ophthalm, spaltlampe", "HLA-B51 (stützt, beweist nicht) | b51, hla", "CRP, BSG | crp, bsg, entzündung", "Ausschluss von Herpes, Syphilis und Tuberkulose | herpes, syphilis, lues, tuberkulose, igra", "Bei Symptomen: MRT des Kopfes, Gefäßbildgebung, Koloskopie | mrt, angio, koloskopie"],
    therapie: ["Haut und Gelenke: Colchicin | colchicin", "Aphthen: topische Glukokortikoide, Apremilast | topisch, lokal, apremilast", "Auge: Glukokortikoide plus Azathioprin | kortison, glukokortikoid, prednisolon, steroid, azathioprin", "Schwerer Augenbefall: TNF-Blocker (Adalimumab, Infliximab) | adalimumab, infliximab, tnf", "Gefäße und ZNS: Immunsuppression, zum Beispiel Cyclophosphamid | cyclophosphamid, immunsuppress"],
    merke: "Denke an die Seidenstraße: häufig in der Türkei, im Iran und in Ostasien. Unbehandelt droht Erblindung.",
  },
  {
    id: "lupus", diagnose: "Systemischer Lupus erythematodes",
    auch: ["SLE", "Lupus erythematodes", "Lupus", "systemischer Lupus"],
    bilder: ["schmetterlingserythem", "lupusnephritis", "perikarderguss"],
    dd: ["Dermatomyositis | dermatomyositis", "Rosazea, seborrhoisches Ekzem | rosazea, rosacea, seborrhoisch", "Mischkollagenose | mischkollagenose, sharp", "ANCA-assoziierte Vaskulitis | vaskulitis, anca, gpa", "Medikamenteninduzierter Lupus | medikament, hydralazin, procainamid", "Postinfektiöse Glomerulonephritis | postinfekt, streptokokken", "Virale oder tuberkulöse Perikarditis | perikarditis, viral, tuberkul"],
    paare: ["Nur das Gesicht: Rosazea, seborrhoisches Ekzem, Dermatomyositis. Beim Lupus bleiben die Nasolabialfalten frei.", "Nur Niere und Herz: Der Erguss kann auch von der Urämie kommen."],
    tests: ["ANA als Suchtest | ana", "Anti-dsDNA, Anti-Sm | dsdna, ds-dna, sm", "C3 und C4 (erniedrigt) | komplement, c3, c4", "Urinsediment, Protein-Kreatinin-Quotient, Kreatinin | urin, sediment, protein, kreatinin", "Nierenbiopsie | biopsie", "Blutbild, Coombs-Test | blutbild, coombs", "Antiphospholipid-Antikörper | phospholipid, cardiolipin, lupusantikoagulans", "Echokardiographie | echo"],
    therapie: ["Hydroxychloroquin für alle, mit Augenkontrollen | hydroxychloroquin, chloroquin, hcq", "Glukokortikoide im Schub, so kurz und niedrig wie möglich | kortison, cortison, glukokortikoid, prednisolon, steroid", "Nephritis: Mycophenolat oder Cyclophosphamid, dazu Belimumab oder Voclosporin | mycophenolat, cyclophosphamid, belimumab, voclosporin", "Biologika: Belimumab, Anifrolumab | belimumab, anifrolumab, rituximab, biologik", "ACE-Hemmer, SGLT2-Hemmer bei Proteinurie | ace, sglt2, ramipril", "Sonnenschutz, Impfungen, Rauchstopp | sonne, uv, impf, rauch", "Tamponade: Perikardpunktion | punktion, tamponade"],
    merke: "Im Schub ist oft die BSG hoch, das CRP aber kaum. Ein deutlich hohes CRP spricht für Infekt oder Serositis.",
  },
  {
    id: "tsc", diagnose: "Tuberöse Sklerose",
    auch: ["Tuberöse-Sklerose-Komplex", "TSC", "Morbus Bourneville-Pringle", "Bourneville-Pringle", "Bourneville"],
    bilder: ["faziale-angiofibrome", "tuberoese-sklerose-mrt", "angiomyolipom"],
    dd: ["Neurofibromatose Typ 1 | neurofibromatose, recklinghausen, nf1", "Sturge-Weber-Syndrom | sturge", "Von-Hippel-Lindau-Syndrom | hippel, vhl", "Birt-Hogg-Dubé-Syndrom | birt, hogg", "MEN 1 (auch dort Angiofibrome) | men 1, men1, men-1", "Akne, Rosazea | akne, rosazea", "Sporadisches Angiomyolipom | sporadisch", "Fokale kortikale Dysplasie | dysplasie"],
    paare: ["Nur das Gesicht: Akne, Rosazea, MEN 1, Birt-Hogg-Dubé-Syndrom.", "Nur die Niere: Die meisten Angiomyolipome sind einzeln und sporadisch. Mehrere in beiden Nieren sprechen für tuberöse Sklerose.", "Nur Gesicht und Niere: Birt-Hogg-Dubé-Syndrom, dort aber Onkozytome und Lungenzysten."],
    tests: ["Haut unter Wood-Licht (weiße Flecken) | wood, haut, white spots, eschenlaub", "MRT des Kopfes (Tubera, SEGA) | mrt, kopf, sega", "EEG | eeg", "MRT des Abdomens | abdomen, niere", "Echokardiographie (Rhabdomyome beim Kind), EKG | echo, rhabdomyom, ekg", "CT der Lunge bei erwachsenen Frauen (Lymphangioleiomyomatose) | lam, lymphangio, lunge", "Genetik: TSC1 und TSC2, Familie | tsc1, tsc2, genetik, gentest", "Augenhintergrund (Hamartome) | fundus, augenarzt, hamartom"],
    therapie: ["Epileptische Spasmen: Vigabatrin | vigabatrin", "Weitere Anfälle: Antikonvulsiva, Cannabidiol, Everolimus, Epilepsiechirurgie | antikonvuls, antiepilept, cannabidiol, anfall", "mTOR-Hemmer (Everolimus) bei SEGA und großen Angiomyolipomen | mtor, everolimus, sirolimus, rapamycin", "Blutendes Angiomyolipom: Embolisation | embolis", "Angiofibrome: Sirolimus topisch oder Laser | laser, topisch, creme", "Lebenslange Kontrollen, Entwicklung fördern, genetische Beratung | kontrolle, beratung, förder"],
    merke: "Hemmt nichts mehr mTOR, wachsen Hamartome in vielen Organen. Deshalb wirkt Everolimus an mehreren Stellen zugleich.",
  },
  {
    id: "vhl", diagnose: "Von-Hippel-Lindau-Syndrom",
    auch: ["VHL", "Hippel-Lindau", "von Hippel-Lindau", "Hippel-Lindau-Syndrom", "VHL-Syndrom"],
    bilder: ["haemangioblastom", "klarzelliges-nzk", "phaeochromozytom"],
    dd: ["MEN 2 (Phäochromozytom) | men 2, men2, men-2", "Neurofibromatose Typ 1 (Phäochromozytom) | neurofibromatose, nf1", "Paragangliom-Syndrome (SDHx) | paragangliom, sdh", "Tuberöse Sklerose | tuberöse, tuberoese, tsc", "Hirnmetastase eines sporadischen Nierenzellkarzinoms | metastas", "Sporadisches Auftreten der einzelnen Tumoren | sporadisch"],
    paare: ["Nur Gehirn und Niere: Verwechslungsgefahr mit der Hirnmetastase eines klarzelligen Nierenzellkarzinoms. Beide sind klarzellig und gefäßreich.", "Nur Nebenniere: MEN 2, Neurofibromatose Typ 1, SDH-Mutation, meist aber sporadisch.", "Nur Niere und Nebenniere: SDH-assoziierte Tumoren."],
    tests: ["Genetik: VHL-Gen auf Chromosom 3p, Familie | vhl, genetik, gentest", "Freie Metanephrine im Plasma oder im 24-Stunden-Urin | metanephrin, katecholamin", "MRT von Kopf und Rückenmark | mrt, kopf, rückenmark, spinal", "MRT des Abdomens (Niere, Pankreas, Nebenniere) | abdomen, pankreas, niere", "Augenhintergrund (retinale Hämangioblastome) | fundus, augenarzt, retina, ophthalm", "Blutbild (Polyglobulie durch Erythropoetin) | blutbild, polyglobulie, hämoglobin", "Hörtest (Tumor des Saccus endolymphaticus) | hörtest, audiometrie"],
    therapie: ["Phäochromozytom zuerst: Alphablocker, danach Operation | alphablocker, phenoxybenzamin, doxazosin", "Nierentumor ab etwa 3 cm nierenerhaltend operieren | nierenerhalt, teilresektion, 3 cm", "Hämangioblastom bei Symptomen operieren | operation, resektion, op", "Belzutifan (HIF-2-alpha-Hemmer) | belzutifan, hif", "Netzhaut lasern | laser", "Lebenslange Kontrollen und genetische Beratung | kontrolle, beratung, vorsorge"],
    merke: "Vor jeder Operation an das Phäochromozytom denken. Ohne Alphablocker droht eine Blutdruckkrise in der Narkose.",
  },
  {
    id: "men2", diagnose: "Multiple endokrine Neoplasie Typ 2A",
    auch: ["MEN 2A", "MEN 2", "MEN2a", "MEN IIa", "MEN II", "Sipple-Syndrom", "multiple endokrine Neoplasie Typ 2", "multiple endokrine Neoplasie"],
    nicht: ["MEN 1", "MEN 2B", "Typ 1", "Typ 2B", "MEN IIb"],
    bilder: ["medullaeres-sd-karzinom", "phaeochromozytom", "labor-phpt"],
    dd: ["MEN 1 (Nebenschilddrüse, Pankreas, Hypophyse) | men 1, men1, men-1", "MEN 2B (Neurinome, marfanoid, kein Hyperparathyreoidismus) | men 2b, men2b", "Von-Hippel-Lindau-Syndrom | hippel, vhl", "Neurofibromatose Typ 1 | neurofibromatose, nf1", "Papilläres Schilddrüsenkarzinom | papillär", "Tumorhyperkalzämie | tumorhyperkalzämie, paraneoplas, metastas", "Sporadische Einzeltumoren | sporadisch"],
    paare: ["Nur das Labor: am häufigsten ein einzelnes Nebenschilddrüsenadenom, bei Jüngeren MEN 1.", "Nur Schilddrüse und Nebenniere: MEN 2B. Dort fehlt der Hyperparathyreoidismus.", "Nur Nebenniere: Von-Hippel-Lindau-Syndrom, Neurofibromatose Typ 1."],
    tests: ["Calcitonin und CEA | calcitonin, kalzitonin, cea", "Feinnadelpunktion der Schilddrüse | feinnadel, fnp, punktion", "Freie Metanephrine vor jeder Operation | metanephrin, katecholamin", "Kalzium, Parathormon, Kalzium im 24-Stunden-Urin | kalzium, calcium, parathormon, pth", "RET-Mutation, Familie testen | ret, genetik, gentest", "Bildgebung: Sonographie des Halses, CT oder MRT des Abdomens | sono, ct, mrt"],
    therapie: ["Erst das Phäochromozytom: Alphablocker, dann Adrenalektomie | alphablocker, phenoxybenzamin, adrenalektomie", "Danach totale Thyreoidektomie mit zentralen Lymphknoten | thyreoidektomie, lymphknoten", "Vergrößerte Nebenschilddrüsen entfernen | nebenschilddrüse, parathyreoidektomie", "RET-Träger: vorbeugende Thyreoidektomie im Kindesalter, Zeitpunkt nach Mutation | prophylaktisch, vorbeugend, kind", "Metastasiert: RET-Hemmer (Selpercatinib) | selpercatinib, pralsetinib, vandetanib, ret-hemmer", "Radioiod wirkt nicht, C-Zellen speichern kein Iod | radioiod, radiojod"],
    merke: "Reihenfolge der Operationen: Nebenniere vor Schilddrüse. Bei jedem medullären Karzinom RET testen, etwa ein Viertel ist erblich.",
  },
  {
    id: "sichelzell", diagnose: "Sichelzellkrankheit",
    auch: ["Sichelzellanämie", "Drepanozytose", "HbS", "Sichelzell"],
    bilder: ["sichelzellen", "howell-jolly", "hueftkopfnekrose"],
    dd: ["Thalassämie | thalass", "Hereditäre Sphärozytose | sphärozytose, kugelzell", "Zustand nach Splenektomie | splenektomie, milzentfernung, asplenie", "Zöliakie mit Hyposplenismus | zöliakie", "Hüftkopfnekrose durch Kortison oder Alkohol | kortison, alkohol, steroid", "Osteomyelitis (Salmonellen) | osteomyelitis, salmonell", "Morbus Gaucher | gaucher"],
    paare: ["Nur Howell-Jolly-Körperchen: Milz entfernt oder ohne Funktion, zum Beispiel bei Zöliakie.", "Nur die Hüfte: Kortison, Alkohol, Trauma, Tauchen, Morbus Gaucher.", "Howell-Jolly und Hüfte: nach Splenektomie und Kortison, zum Beispiel bei Immunthrombozytopenie."],
    tests: ["Hämoglobinanalyse (Elektrophorese oder HPLC) | elektrophorese, hplc, hämoglobinanalyse", "Blutbild, Retikulozyten, LDH, Haptoglobin, Bilirubin | blutbild, retikulozyten, ldh, haptoglobin, bilirubin, hämolyse", "MRT der Hüfte | mrt", "Transkranieller Doppler beim Kind (Schlaganfallrisiko) | doppler", "Nierenwerte und Albumin im Urin | urin, albumin, kreatinin, niere", "Augenhintergrund, Echokardiographie | fundus, augenarzt, echo", "Neugeborenenscreening, Familie testen | neugeborenen, screening, familie, genetik"],
    therapie: ["Hydroxycarbamid (mehr HbF) | hydroxycarbamid, hydroxyurea", "Schmerzkrise: Opioide früh, Flüssigkeit, Wärme, Sauerstoff nur bei Hypoxie | opioid, opiat, morphin, schmerz, flüssigkeit", "Impfungen und Penicillin beim Kind, Fieber ist ein Notfall | impf, penicillin, fieber", "Transfusion oder Austauschtransfusion bei Schlaganfall und akutem Thoraxsyndrom | transfusion", "Stammzelltransplantation, Gentherapie | stammzell, gentherapie, transplantation", "Hüfte: entlasten, Core-Dekompression, später Prothese | entlast, dekompression, prothese, hüft-tep"],
    merke: "Die Milz infarziert sich meist schon in der Kindheit selbst. Dann drohen Infektionen mit Pneumokokken und anderen bekapselten Bakterien.",
  },
];
