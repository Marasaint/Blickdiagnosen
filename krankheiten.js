// ============================================================
//  krankheiten.js  –  Kriterien und Therapie zum Nachschlagen
// ============================================================
//
//  Eine Karte pro Krankheit. Viele Fälle zeigen dieselbe Krankheit, deshalb
//  steht der Text nur einmal hier und gilt für alle ids unter „faelle“.
//  „serien“ verknüpft die Karte mit den Differentialdiagnosen.
//
//  Abgeglichen am 26.12.2026 mit den genannten Quellen. Einzelne Zeilen,
//  zum Beispiel zu Besonderheiten in Deutschland, sind mit Lehrbuchwissen
//  ergänzt. „msd/…“ ist eine Seite im MSD Manual für Fachkreise, alle
//  anderen Kürzel stehen in leitlinien.js.
//
//  Neue Karte: Block kopieren, ausfüllen, ids eintragen. Fertig.

const KRANKHEITEN = [
  { name: "Erythema nodosum",
    faelle: ["erythema-nodosum"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/%C3%BCberempfindlichkeit-und-reaktive-hauterkrankungen/erythema-nodosum"],
    erkennen: [
      "Blickdiagnose: druckschmerzhafte rote bis violette Knoten, meist an den Schienbeinen",
      "Bei Zweifel tiefe Keilbiopsie (septale Pannikulitis)",
      "Ursache suchen: Rachenabstrich oder ASL-Titer, Röntgen-Thorax, Tuberkulosetest, Blutbild",
    ],
    therapie: [
      "Hochlagern, kühlen, NSAR; Grundkrankheit behandeln",
      "Kaliumiodid als Alternative, Glukokortikoide zuletzt und erst nach Ausschluss einer Infektion",
    ],
    wichtig: [
      "Heilt meist in 3 bis 6 Wochen ab, etwa die Hälfte bleibt ohne erkennbare Ursache",
    ],
  },
  { name: "Erythema exsudativum multiforme",
    faelle: ["erythema-multiforme"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/%C3%BCberempfindlichkeit-und-reaktive-hauterkrankungen/erythema-multiforme"],
    erkennen: [
      "Klinisch: Kokarden, auch an Handflächen und Fußsohlen. Biopsie selten nötig",
    ],
    therapie: [
      "Heilt meist von allein: topische Glukokortikoide, Lokalanästhetika im Mund, Antihistaminika",
      "Viele Rückfälle durch Herpes: Dauerprophylaxe, zum Beispiel Aciclovir 400 mg zweimal täglich",
    ],
    wichtig: [
      "Blasen und Purpura an Stamm und Gesicht sprechen eher für ein Stevens-Johnson-Syndrom",
    ],
  },
  { name: "Pyoderma gangraenosum",
    faelle: ["pyoderma-gangraenosum"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/%C3%BCberempfindlichkeit-und-reaktive-hauterkrankungen/pyoderma-gangraenosum"],
    erkennen: [
      "Ausschlussdiagnose, die Biopsie beweist nichts",
      "Typisch: Das Ulkus wächst nach jedem Débridement (Pathergie bei etwa 30 %)",
      "Nach Darmentzündung, rheumatoider Arthritis und Blutkrankheiten suchen",
    ],
    therapie: [
      "Klein und früh: starke topische Glukokortikoide oder Tacrolimus",
      "Schwer: Prednison 60 bis 80 mg am Tag, sonst TNF-Blocker oder Ciclosporin",
    ],
    wichtig: [
      "Nicht chirurgisch ausschneiden",
    ],
  },
  { name: "Dermatitis herpetiformis Duhring",
    faelle: ["dermatitis-herpetiformis"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/bull%C3%B6se-erkrankungen/dermatitis-herpetiformis-duhring"],
    erkennen: [
      "Hautbiopsie neben der Läsion mit direkter Immunfluoreszenz: körnige IgA-Ablagerungen",
      "Transglutaminase-IgA, auf Zöliakie untersuchen",
    ],
    therapie: [
      "Glutenfreie Ernährung auf Dauer",
      "Dapson 50 bis 150 mg am Tag gegen den Juckreiz, Alternative Sulfasalazin",
    ],
    wichtig: [
      "Vor Dapson G6PD bestimmen, danach Blutbild kontrollieren (Hämolyse)",
    ],
  },
  { name: "Pityriasis versicolor",
    faelle: ["pityriasis-versicolor"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/hautinfektionen-durch-pilze/tinea-versicolor"],
    erkennen: [
      "Nativpräparat mit Kalilauge: Hyphen und Sprosszellen zusammen („Spaghetti mit Fleischbällchen“)",
    ],
    therapie: [
      "Topisch: Ketoconazol 2 % oder Selensulfid über 2 Wochen",
      "Ausgedehnt oder immer wieder: orales Azol, zum Beispiel Fluconazol",
    ],
    wichtig: [
      "Helle Flecken bleiben nach der Heilung noch Monate sichtbar, Rückfälle sind häufig",
    ],
  },
  { name: "Rosazea",
    faelle: ["rosazea"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/akne-und-verwandte-erkrankungen/rosazea"],
    erkennen: [
      "Klinisch: Rötung, Teleangiektasien, Papeln, aber keine Komedonen (Unterschied zur Akne)",
    ],
    therapie: [
      "Auslöser meiden, Sonnenschutz; topisch Metronidazol, Azelainsäure oder Ivermectin",
      "Stärker: Doxycyclin, dann Isotretinoin. Rötung: Brimonidin. Rhinophym: Laser oder Operation",
    ],
    wichtig: [
      "Nach den Augen fragen (Fremdkörpergefühl, Rötung). Kortisoncremes verschlechtern",
    ],
  },
  { name: "Staphylococcal Scalded Skin Syndrome",
    faelle: ["ssss"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/bakterielle-hautinfektionen/staphylococcal-scalded-skin-syndrome"],
    erkennen: [
      "Klinisch bei Kindern unter 6 Jahren: Haut schält sich in 36 bis 72 Stunden ab, Schleimhäute bleiben frei",
      "Abstrich aus Nase, Rachen, Bindehaut, Nabel. Die Blasen selbst sind steril",
      "Gefrierschnitt: Spalt weit oben in der Epidermis (bei TEN an der Basalmembran)",
    ],
    therapie: [
      "Penicillinasefestes Penicillin intravenös (in Deutschland Flucloxacillin), bei MRSA-Verdacht Vancomycin",
      "Flüssigkeit und Wundpflege wie bei Verbrennung",
    ],
    wichtig: [
      "Glukokortikoide sind kontraindiziert",
    ],
  },
  { name: "Onychomykose",
    faelle: ["onychomykose", "epidermophyton", "trichophyton-rubrum"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/nagelerkrankungen/onychomykose"],
    erkennen: [
      "Immer erst beweisen: Nativpräparat, Kultur, PCR oder Histologie mit PAS",
    ],
    therapie: [
      "Terbinafin oral ist am wirksamsten, Alternative Itraconazol",
      "Leichter Befall: Lack mit Ciclopirox oder Amorolfin",
    ],
    wichtig: [
      "Ein Zehennagel braucht 12 bis 18 Monate zum Nachwachsen, Rückfälle sind häufig",
    ],
  },
  { name: "Vitiligo",
    faelle: ["vitiligo"],
    quellen: ["msd/professional/dermatologic-disorders/pigmentation-disorders/vitiligo"],
    erkennen: [
      "Wood-Licht zeigt auch schwache Herde",
      "An andere Autoimmunkrankheiten denken (bis 30 %), vor allem Schilddrüse",
    ],
    therapie: [
      "Topische Glukokortikoide, im Gesicht Calcineurininhibitoren, topisches Ruxolitinib",
      "Ausgedehnt: UVB-Schmalspektrum",
    ],
    wichtig: [
      "Weiße Haut vor Sonne schützen",
    ],
  },
  { name: "Lichen ruber planus",
    faelle: ["lichen-planus", "oraler-lichen-planus"],
    quellen: ["msd/professional/dermatologic-disorders/psoriasis-and-scaling-diseases/lichen-planus"],
    erkennen: [
      "Klinisch: juckende, violette, flache Papeln von 2 bis 4 mm, Wickham-Streifen",
      "Biopsie bei Zweifel, Hepatitis B und C testen",
    ],
    therapie: [
      "Starke topische Glukokortikoide, dicke Plaques unterspritzen",
      "Ausgedehnt: Glukokortikoide oral, UVB, Acitretin",
    ],
    wichtig: [
      "Erosive Herde im Mund halten oft lebenslang an und müssen auf ein Karzinom kontrolliert werden",
    ],
  },
  { name: "Pityriasis rosea",
    faelle: ["pityriasis-rosea"],
    quellen: ["msd/professional/dermatologic-disorders/psoriasis-and-scaling-diseases/pityriasis-rosea"],
    erkennen: [
      "Klinisch: Primärmedaillon von 2 bis 10 cm, Tage später viele Herde mit Schuppenkragen",
      "Sind Handflächen oder Fußsohlen befallen: Syphilisserologie",
    ],
    therapie: [
      "Keine nötig, gegen Juckreiz topische Glukokortikoide",
    ],
    wichtig: [
      "Dauert 5 bis 8 Wochen. In den ersten 15 Schwangerschaftswochen mit Fehl- und Frühgeburt verbunden",
    ],
  },
  { name: "Lichen sclerosus",
    faelle: ["lichen-sclerosus"],
    quellen: ["msd/professional/dermatologic-disorders/psoriasis-and-scaling-diseases/lichen-sclerosus"],
    erkennen: [
      "Meist klinisch. Biopsie bei verdickten oder offenen Stellen und wenn die Therapie nicht wirkt",
    ],
    therapie: [
      "Clobetasol topisch, danach Erhaltung. Alternative: Calcineurininhibitoren topisch",
    ],
    wichtig: [
      "Erhöhtes Risiko für ein Plattenepithelkarzinom, deshalb regelmäßig kontrollieren",
    ],
  },
  { name: "Kaposi-Sarkom",
    faelle: ["kaposi-sarkom"],
    quellen: ["msd/professional/dermatologic-disorders/cancers-of-the-skin/kaposi-sarcoma"],
    erkennen: [
      "Stanzbiopsie (HHV-8), dazu immer ein HIV-Test",
      "Bei HIV oder Immunsuppression nach Befall von Lunge und Darm suchen",
    ],
    therapie: [
      "HIV: antiretrovirale Therapie zuerst",
      "Einzelne Herde: Kryotherapie, Exzision, Bestrahlung",
      "Ausgedehnt: liposomales Doxorubicin oder Paclitaxel. Nach Transplantation: Umstellen auf Sirolimus",
    ],
  },
  { name: "Keratoakanthom",
    faelle: ["keratoakanthom"],
    quellen: ["msd/professional/dermatologic-disorders/cancers-of-the-skin/keratoacanthoma"],
    erkennen: [
      "Knoten von 1 bis 3 cm mit Hornkrater, wächst in 1 bis 2 Monaten",
      "Immer histologisch klären",
    ],
    therapie: [
      "Exzision",
    ],
    wichtig: [
      "Klinisch nicht sicher vom Plattenepithelkarzinom zu trennen, deshalb nicht auf Rückbildung warten",
    ],
  },
  { name: "Molluscum contagiosum",
    faelle: ["molluscum-contagiosum"],
    quellen: ["msd/professional/dermatologic-disorders/viral-skin-diseases/molluscum-contagiosum"],
    erkennen: [
      "Klinisch: gedellte Papeln von 2 bis 5 mm",
    ],
    therapie: [
      "Abwarten ist erlaubt: heilt in 6 Monaten bis 2 Jahren von allein",
      "Sonst Kürettage, Kryotherapie oder reizende Tinkturen",
    ],
    wichtig: [
      "Sehr viele Herde beim Erwachsenen: HIV-Test",
    ],
  },
  { name: "Larva migrans cutanea",
    faelle: ["larva-migrans-cutanea"],
    quellen: ["msd/professional/dermatologic-disorders/parasitic-skin-infections/cutaneous-larva-migrans"],
    erkennen: [
      "Klinisch: juckender, gewundener Gang nach Barfußlaufen am Strand",
    ],
    therapie: [
      "Ivermectin oral einmalig oder Albendazol",
    ],
    wichtig: [
      "Selten Löffler-Syndrom: Husten, Infiltrate, Eosinophilie",
    ],
  },
  { name: "Kopfläuse",
    faelle: ["kopflaus"],
    quellen: ["msd/professional/dermatologic-disorders/parasitic-skin-infections/lice"],
    erkennen: [
      "Lebende Läuse beweisen den Befall. Dazu nasses Haar mit feinem Kamm auskämmen",
      "Nissen mehr als 1 cm von der Kopfhaut sind meist leer",
    ],
    therapie: [
      "Dimeticon oder Permethrin plus nasses Auskämmen, nach etwa 9 Tagen wiederholen",
      "Resistenz: Ivermectin oral",
    ],
  },
  { name: "Filzläuse",
    faelle: ["filzlaus"],
    quellen: ["msd/professional/dermatologic-disorders/parasitic-skin-infections/lice"],
    erkennen: [
      "Läuse und Nissen mit der Lupe, blaue Flecken (Maculae coeruleae)",
    ],
    therapie: [
      "Permethrin 1 %, nach etwa 10 Tagen wiederholen. Partner mitbehandeln",
      "An den Wimpern: Vaseline oder Pinzette",
    ],
    wichtig: [
      "Auf andere sexuell übertragbare Infektionen testen",
    ],
  },
  { name: "Dekubitus",
    faelle: ["dekubitus"],
    quellen: ["msd/professional/dermatologic-disorders/pressure-injury/pressure-injuries"],
    erkennen: [
      "Grad 1: Rötung, nicht wegdrückbar. Grad 2: Blase oder oberflächliche Wunde",
      "Grad 3: bis ins Fettgewebe. Grad 4: Muskel, Sehne oder Knochen liegt frei",
      "Wundabstrich nur bei Infektzeichen",
    ],
    therapie: [
      "Druck entlasten, regelmäßig umlagern, Débridement, feuchte Wundbehandlung, Eiweiß",
    ],
    wichtig: [
      "Heilt es nicht: an Osteomyelitis denken",
    ],
  },
  { name: "Tinea (Dermatophytose)",
    faelle: ["tinea-corporis", "tinea-pedis", "tinea-inguinalis", "tinea-manuum", "tinea-barbae", "microsporum"],
    quellen: ["msd/professional/dermatologic-disorders/fungal-skin-infections/tinea-corporis-body-ringworm"],
    erkennen: [
      "Schuppen vom Rand: Nativpräparat mit Kalilauge, Kultur oder PCR",
    ],
    therapie: [
      "Haut: Terbinafin oder Azol topisch, noch 7 bis 10 Tage nach Abheilung weiter",
      "Ausgedehnt, Haare, Bart oder Nägel: oral Terbinafin oder Itraconazol",
    ],
    wichtig: [
      "Kortison allein verschleiert den Befund (Tinea incognita)",
    ],
  },
  { name: "Urtikaria",
    faelle: ["urtikaria", "dermographismus"],
    quellen: ["msd/professional/dermatologic-disorders/approach-to-the-dermatologic-patient/urticaria"],
    erkennen: [
      "Klinisch: Quaddeln, jede einzelne verschwindet in unter 24 Stunden",
      "Akut unter 6 Wochen: kein Labor nötig. Chronisch: Blutbild, CRP, TSH",
    ],
    therapie: [
      "Nicht müde machende H1-Antihistaminika, bei Bedarf bis zur vierfachen Dosis",
      "Reicht das nicht: Omalizumab",
    ],
    wichtig: [
      "Quaddel länger als 48 Stunden oder schmerzhaft: Biopsie, Verdacht auf Urtikariavaskulitis",
    ],
  },
  { name: "Androgenetische Alopezie",
    faelle: ["androgenetische-alopezie"],
    quellen: ["msd/professional/dermatologic-disorders/hair-disorders/alopecia"],
    erkennen: [
      "Klinisch und mit Trichoskopie. Bei Frauen mit Zyklusstörung oder Virilisierung: Testosteron, DHEAS",
    ],
    therapie: [
      "Männer: Minoxidil 5 % topisch, Finasterid 1 mg",
      "Frauen: Minoxidil topisch, antiandrogene Pille oder Spironolacton",
    ],
    wichtig: [
      "Wirkung erst nach etwa 6 Monaten und nur, solange man behandelt. Finasterid nie in der Schwangerschaft",
    ],
  },
  { name: "Hirsutismus",
    faelle: ["hirsutismus"],
    quellen: ["msd/professional/dermatologic-disorders/hair-disorders/hirsutism-and-hypertrichosis"],
    erkennen: [
      "Männliches Behaarungsmuster bei Frauen, meist durch Androgene (PCOS)",
      "Testosteron, DHEAS, LH, FSH, bei Zyklusstörung Prolaktin",
    ],
    therapie: [
      "Ursache behandeln, Haare entfernen, antiandrogene Pille",
    ],
    wichtig: [
      "Plötzlicher Beginn oder Virilisierung: Tumor von Ovar oder Nebenniere suchen",
    ],
  },
  { name: "Hypertrichose",
    faelle: ["hypertrichose"],
    quellen: ["msd/professional/dermatologic-disorders/hair-disorders/hirsutism-and-hypertrichosis"],
    erkennen: [
      "Vermehrte Haare überall, unabhängig von Androgenen",
      "Nach Medikamenten fragen: Ciclosporin, Minoxidil, Phenytoin",
    ],
    therapie: [
      "Auslöser absetzen, Haare entfernen",
    ],
  },
  { name: "Seborrhoisches Ekzem",
    faelle: ["seborrhoisches-ekzem"],
    quellen: ["msd/professional/dermatologic-disorders/dermatitis/seborrheic-dermatitis"],
    erkennen: [
      "Klinisch: gelbliche Schuppen an Kopfhaut, Augenbrauen und Nasolabialfalten",
    ],
    therapie: [
      "Ketoconazol als Shampoo oder Creme, mindestens zweimal pro Woche",
      "Kurz schwache Glukokortikoide oder Calcineurininhibitoren",
    ],
    wichtig: [
      "Sehr ausgeprägt: an HIV und Parkinson denken",
    ],
  },
  { name: "Kontaktekzem",
    faelle: ["kontaktekzem", "epikutantest", "phytophotodermatitis"],
    quellen: ["msd/professional/dermatologic-disorders/dermatitis/contact-dermatitis"],
    erkennen: [
      "Allergisch: Typ-IV-Reaktion, juckt, beginnt meist einen Tag nach Kontakt oder später, streut",
      "Toxisch: brennt, bleibt auf die Kontaktstelle begrenzt",
      "Epikutantest: Pflaster nach 48 Stunden ab, zweite Ablesung nach 72 bis 96 Stunden",
    ],
    therapie: [
      "Auslöser meiden, topische Glukokortikoide, bei schwerem Befall 7 bis 14 Tage oral",
    ],
    wichtig: [
      "Phototoxisch: Pflanzensaft oder Medikament plus UVA, nur belichtete Haut",
    ],
  },
  { name: "Stauungsdermatitis",
    faelle: ["stauungsdermatitis"],
    quellen: ["msd/professional/dermatologic-disorders/dermatitis/stasis-dermatitis"],
    erkennen: [
      "Klinisch, meist beidseits über dem Innenknöchel. Duplexsonographie der Venen",
    ],
    therapie: [
      "Kompression und Hochlagern, topische Glukokortikoide auf trockene Herde",
    ],
    wichtig: [
      "Wird oft mit einem Erysipel verwechselt. Beidseits ohne Fieber spricht dagegen",
    ],
  },
  { name: "Akute Paronychie",
    faelle: ["paronychie"],
    quellen: ["msd/professional/dermatologic-disorders/nail-disorders/acute-paronychia"],
    erkennen: [
      "Klinisch: roter, schmerzhafter Nagelwall",
    ],
    therapie: [
      "Warme Bäder, Eiter ablassen, bei Ausbreitung Antibiotikum gegen Staphylokokken",
    ],
    wichtig: [
      "Gruppierte Bläschen statt Eiter: herpetisches Panaritium, dann nicht schneiden",
    ],
  },
  { name: "Erythrasma",
    faelle: ["erythrasma"],
    quellen: ["msd/professional/dermatologic-disorders/bacterial-skin-infections/erythrasma"],
    erkennen: [
      "Wood-Licht: korallenrote Fluoreszenz (Corynebacterium minutissimum)",
    ],
    therapie: [
      "Topisch Erythromycin, Clindamycin oder Fusidinsäure. Ausgedehnt: Clarithromycin oral",
    ],
  },
  { name: "Follikulitis",
    faelle: ["follikulitis"],
    quellen: ["msd/professional/dermatologic-disorders/bacterial-skin-infections/folliculitis"],
    erkennen: [
      "Klinisch: Pustel um ein Haar. Abstrich nur bei Rückfällen oder Therapieversagen",
    ],
    therapie: [
      "Antiseptisch waschen, topisches Antibiotikum. Ausgedehnt: Cefalexin",
    ],
    wichtig: [
      "Nach Whirlpool: Pseudomonas, heilt von allein",
    ],
  },
  { name: "Granuloma pyogenicum",
    faelle: ["granuloma-pyogenicum"],
    quellen: ["msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/pyogenic-granulomas"],
    erkennen: [
      "Schnell gewachsener, leicht blutender roter Knoten, meist bis 2 cm",
    ],
    therapie: [
      "Abtragen und Grund koagulieren",
    ],
    wichtig: [
      "Immer histologisch untersuchen, ein amelanotisches Melanom sieht gleich aus",
    ],
  },
  { name: "Keloid",
    faelle: ["keloid"],
    quellen: ["msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/keloids"],
    erkennen: [
      "Klinisch: wächst über die Grenzen der Wunde hinaus (hypertrophe Narbe nicht)",
    ],
    therapie: [
      "Triamcinolon in das Keloid spritzen, Silikonfolie, Druck, Kryotherapie",
    ],
    wichtig: [
      "Nur herausschneiden führt fast immer zum Rückfall",
    ],
  },
  { name: "Naevus flammeus",
    faelle: ["naevus-flammeus"],
    quellen: ["msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/capillary-malformations"],
    erkennen: [
      "Klinisch, von Geburt an, blasst nicht ab",
      "Im Bereich des ersten Trigeminusastes: MRT des Kopfes und Augendruck (Sturge-Weber-Syndrom)",
    ],
    therapie: [
      "Farbstofflaser, möglichst früh",
    ],
    wichtig: [
      "Krampfanfälle und Glaukom gehören zum Sturge-Weber-Syndrom",
    ],
  },
  { name: "Infektiöse Endokarditis",
    faelle: ["splitterblutungen", "janeway-laesionen", "osler-knoetchen", "endokarditis-makro"], serien: ["endokarditis"],
    quellen: ["duke", "ie"],
    erkennen: [
      "Duke-ISCVID-Kriterien 2023. Sicher: 2 Haupt-, 1 Haupt- und 3 Neben- oder 5 Nebenkriterien. Möglich: 1 Haupt- und 1 Neben- oder 3 Nebenkriterien",
      "Hauptkriterium Erreger: 2 getrennte Blutkulturen mit typischem Keim, 3 bei seltenem Keim",
      "Hauptkriterium Bild: Vegetation, Abszess, Perforation oder Fistel in Echo oder Herz-CT, neue Klappeninsuffizienz, PET/CT",
      "Hauptkriterium Operation: Endokarditis direkt gesehen",
      "Nebenkriterien: Veranlagung, Fieber ab 38 °C, Gefäßzeichen (Janeway), Immunzeichen (Osler, Roth), neues Geräusch, schwächere Erreger- oder PET-Befunde",
    ],
    therapie: [
      "Drei Paar Blutkulturen, dann Antibiotika intravenös, meist 4 bis 6 Wochen",
      "Operation bei Herzinsuffizienz, unkontrollierter Infektion oder hohem Embolierisiko",
    ],
  },
  { name: "Sarkoidose",
    faelle: ["sarkoidose-histo", "keratische-praezipitate"], serien: ["sarkoidose"],
    quellen: ["msd/professional/pulmonary-disorders/sarcoidosis/sarcoidosis"],
    erkennen: [
      "Drei Bausteine: passendes Bild in Röntgen oder CT, nicht verkäsende Granulome, andere Ursachen ausgeschlossen",
      "Beim Löfgren-Syndrom kann man auf die Biopsie verzichten",
      "Röntgen: 0 normal, I Lymphknoten, II Lymphknoten und Lunge, III nur Lunge, IV Fibrose",
    ],
    therapie: [
      "Ohne Beschwerden und bei guter Lungenfunktion beobachten",
      "Prednisolon 20 bis 40 mg am Tag bei Beschwerden, sinkender Lungenfunktion oder Befall von Herz, Nerven, Auge und bei Hyperkalzämie",
      "Zweite Wahl: Methotrexat 10 bis 15 mg pro Woche mit Folsäure",
    ],
    wichtig: [
      "EKG bei jedem: Herzbeteiligung kann tödlich enden",
    ],
  },
  { name: "Systemische Sklerose",
    faelle: ["systemische-sklerose", "calcinosis-cutis"], serien: ["sklerose"],
    quellen: ["eularssc", "msd/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/systemic-sclerosis"],
    erkennen: [
      "ACR/EULAR-Kriterien 2013, sicher ab 9 Punkten. Hautverdickung beider Hände bis über die Fingergrundgelenke reicht allein",
      "Sonst zählen: Sklerodaktylie, Fingerkuppennarben, Teleangiektasien, Nagelfalzkapillaren, Lunge oder pulmonale Hypertonie, Raynaud, Antikörper",
      "Antikörper: Zentromer (limitiert), Scl-70 (diffus, Lunge), RNA-Polymerase III (renale Krise, Tumor)",
    ],
    therapie: [
      "Raynaud: Nifedipin, dann PDE-5-Hemmer, schwer Iloprost. Bosentan beugt neuen Ulzera vor",
      "Lunge: Mycophenolat, Cyclophosphamid oder Rituximab, dazu Nintedanib, Tocilizumab",
      "Haut: Methotrexat, Mycophenolat oder Rituximab. Reflux: Protonenpumpenhemmer",
      "Renale Krise: sofort ACE-Hemmer",
    ],
    wichtig: [
      "Unter Glukokortikoiden Blutdruck engmaschig messen, sie begünstigen die renale Krise",
    ],
  },
  { name: "Systemischer Lupus erythematodes",
    faelle: ["schmetterlingserythem", "lupusnephritis", "diskoider-lupus"], serien: ["lupus"],
    quellen: ["sle", "msd/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/systemic-lupus-erythematosus-sle"],
    erkennen: [
      "EULAR/ACR-Kriterien 2019: ANA mindestens 1:80 ist Pflicht, dann mindestens 10 Punkte mit wenigstens einem klinischen Kriterium",
      "Klinisch: Fieber, Blutbild, Nerven und Psyche, Haut, Serositis, Gelenke, Niere",
      "Immunologisch: Antiphospholipid-Antikörper, niedriges Komplement, Anti-dsDNA oder Anti-Sm",
    ],
    therapie: [
      "Hydroxychloroquin für alle",
      "Schwer: Glukokortikoide plus Mycophenolat oder Cyclophosphamid",
    ],
    wichtig: [
      "Gefährlich: Nephritis, Alveolarblutung, ZNS-Befall, schwere Hämolyse. Bei Proteinurie Niere biopsieren",
    ],
  },
  { name: "Dermatomyositis",
    faelle: ["gottron-papeln"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/autoimmune-myositis"],
    erkennen: [
      "Gottron-Papeln oder heliotropes Erythem, dazu proximale Schwäche, hohe CK, EMG und Muskel-MRT",
      "Antikörper: Mi-2 (Haut, gute Prognose), MDA5 (schwere Lungenbeteiligung), TIF1-gamma und NXP2 (Tumor)",
    ],
    therapie: [
      "Glukokortikoide plus Methotrexat, Azathioprin oder Tacrolimus",
      "Reicht nicht oder Schluckstörung: Immunglobuline, Rituximab",
    ],
    wichtig: [
      "Tumor suchen, vor allem ab 40 Jahren",
    ],
  },
  { name: "Marfan-Syndrom",
    faelle: ["marfan-handgelenk"], serien: ["marfan"],
    quellen: ["marfan", "msd/professional/pediatrics/connective-tissue-disorders-in-children/marfan-syndrome"],
    erkennen: [
      "Genter Kriterien: weite Aortenwurzel plus Linsenluxation, FBN1-Mutation oder Systemscore ab 7",
      "Oder: Linsenluxation plus bekannte FBN1-Mutation. Mit betroffener Familie reicht ein Befund",
      "Echo der Aortenwurzel, Augenarzt, FBN1 (bei etwa 95 % positiv)",
    ],
    therapie: [
      "Betablocker oder Sartan",
      "Aortenwurzel bei Erwachsenen ab 50 mm ersetzen, mit Risikofaktoren ab 45 mm",
    ],
    wichtig: [
      "Plötzlicher Brust- oder Rückenschmerz: Dissektion, bis das Gegenteil bewiesen ist",
    ],
  },
  { name: "Ehlers-Danlos-Syndrome",
    faelle: ["eds-narbe"],
    quellen: ["msd/professional/pediatrics/connective-tissue-disorders-in-children/ehlers-danlos-syndromes"],
    erkennen: [
      "Überdehnbare Haut, atrophe Narben, überbewegliche Gelenke",
      "Beighton-Score positiv: ab 5 Punkten bis 50 Jahre, danach ab 4, Kinder ab 6",
      "Gentest für alle Typen außer dem hypermobilen",
    ],
    therapie: [
      "Gelenke schützen, Physiotherapie, Echokardiographie",
    ],
    wichtig: [
      "Vaskulärer Typ (COL3A1): Risse von Arterien, Darm und Uterus",
    ],
  },
  { name: "Pseudoxanthoma elasticum",
    faelle: ["pxe"],
    quellen: ["msd/professional/pediatrics/connective-tissue-disorders-in-children/pseudoxanthoma-elasticum"],
    erkennen: [
      "Hautbiopsie: zerbrochene, verkalkte elastische Fasern. Gentest ABCC6, Augenhintergrund",
    ],
    therapie: [
      "Keine ursächliche Therapie. Anti-VEGF ins Auge bei Gefäßneubildung, Gefäßrisiken senken",
    ],
    wichtig: [
      "NSAR, ASS und Kontaktsport meiden: Netzhaut- und Magenblutung",
    ],
  },
  { name: "Morbus Basedow",
    faelle: ["endokrine-orbitopathie", "praetibiales-myxoedem", "basedow-histo"], serien: ["basedow"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism"],
    erkennen: [
      "TSH supprimiert, fT3 und fT4 hoch, TRAK positiv. Diffus erhöhte Aufnahme in der Szintigraphie",
    ],
    therapie: [
      "Thiamazol mindestens ein Jahr (Start 5 bis 20 mg), dazu Propranolol",
      "Rückfall: Radioiod oder Thyreoidektomie",
      "Auge: Rauchstopp, Selen bei milder Form, Glukokortikoide intravenös, Teprotumumab, Bestrahlung",
    ],
    wichtig: [
      "Bei aktiver Orbitopathie kein Radioiod. Erstes Schwangerschaftsdrittel: Propylthiouracil statt Thiamazol",
    ],
  },
  { name: "Schilddrüsenautonomie",
    faelle: ["autonomes-adenom"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism"],
    erkennen: [
      "TSH niedrig, keine Antikörper, heißer Knoten in der Szintigraphie",
    ],
    therapie: [
      "Radioiod oder Operation, Thyreostatika nur zur Überbrückung",
    ],
    wichtig: [
      "Jodhaltiges Kontrastmittel kann eine thyreotoxische Krise auslösen",
    ],
  },
  { name: "Hashimoto-Thyreoiditis",
    faelle: ["hashimoto"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hashimoto-thyroiditis"],
    erkennen: [
      "TPO-Antikörper, TSH und fT4, echoarme Schilddrüse",
    ],
    therapie: [
      "Bei Hypothyreose Levothyroxin auf Dauer",
    ],
    wichtig: [
      "Andere Autoimmunkrankheiten beachten. Schnell wachsende Struma: Lymphom ausschließen",
    ],
  },
  { name: "Subakute Thyreoiditis de Quervain",
    faelle: ["de-quervain"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/subacute-thyroiditis"],
    erkennen: [
      "Schmerzhafte Schilddrüse nach Infekt, BSG stark erhöht, Szintigraphie ohne Speicherung",
    ],
    therapie: [
      "NSAR, bei starken Schmerzen Prednisolon, Betablocker gegen Symptome. Keine Thyreostatika",
    ],
    wichtig: [
      "Erst Hyper-, dann Hypothyreose, heilt meist in Monaten",
    ],
  },
  { name: "Cushing-Syndrom",
    faelle: ["cushing-gesicht", "striae-cushing"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/adrenal-disorders/cushing-syndrome"],
    erkennen: [
      "Suchtest: Dexamethason 1 mg abends, Cortisol am Morgen normal unter 1,8 µg/dl. Oder freies Cortisol im Urin, Cortisol um Mitternacht",
      "ACTH niedrig: Nebenniere. ACTH normal oder hoch: Hypophyse oder ektop",
      "Hypophyse oder ektop: CRH-Test, MRT, Katheter im Sinus petrosus (Quotient über 3 spricht für die Hypophyse)",
    ],
    therapie: [
      "Tumor operieren. Sonst Osilodrostat, Metyrapon oder Ketoconazol",
    ],
    wichtig: [
      "Häufigste Ursache sind Kortisontabletten. Nie plötzlich absetzen",
    ],
  },
  { name: "Phäochromozytom",
    faelle: ["phaeochromozytom", "mibg-phaeochromozytom", "paragangliom"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/adrenal-disorders/pheochromocytoma"],
    erkennen: [
      "Freie Metanephrine im Plasma (bis 99 % sensitiv) oder im 24-Stunden-Urin",
      "Erst danach Bildgebung: CT oder MRT, DOTATATE-PET/CT",
      "Gentest für alle, 30 bis 50 % sind erblich (RET, VHL, NF1, SDHx)",
    ],
    therapie: [
      "Alphablocker 10 bis 14 Tage, dann erst Betablocker, dann Operation",
    ],
    wichtig: [
      "Betablocker ohne Alphablocker kann eine Blutdruckkrise auslösen",
    ],
  },
  { name: "Primärer Hyperaldosteronismus",
    faelle: ["conn-adenom"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-aldosteronism"],
    erkennen: [
      "Aldosteron-Renin-Quotient hoch, bestätigen mit Kochsalzbelastung",
      "Kalium ist oft normal",
      "Nebennierenvenenkatheter trennt einseitig von beidseitig, CT allein reicht oft nicht",
    ],
    therapie: [
      "Einseitig: Adrenalektomie. Beidseitig: Spironolacton oder Eplerenon",
    ],
  },
  { name: "Akromegalie",
    faelle: ["akromegalie-zaehne"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/pituitary-disorders/gigantism-and-acromegaly"],
    erkennen: [
      "IGF-1 erhöht. Im oGTT sinkt GH nicht unter 1 ng/ml (sensitiver Test: 0,4). Dann MRT der Hypophyse",
    ],
    therapie: [
      "Transsphenoidale Operation, danach Octreotid oder Lanreotid, Pegvisomant, Cabergolin",
    ],
    wichtig: [
      "Folgen suchen: Herz, Diabetes, Schlafapnoe, Kolonpolypen",
    ],
  },
  { name: "MEN 2A",
    faelle: [], serien: ["men2"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/multiple-endocrine-neoplasia-men-syndromes/multiple-endocrine-neoplasia-type-2a-men-2a", "schilddruese"],
    erkennen: [
      "RET-Mutation beweist die Diagnose",
      "Medulläres Schilddrüsenkarzinom bei fast allen, Phäochromozytom bei 40 bis 50 %, Hyperparathyreoidismus bei 10 bis 20 %",
      "Calcitonin, Kalzium, Parathormon, freie Metanephrine",
    ],
    therapie: [
      "Zuerst das Phäochromozytom (Alphablocker, Adrenalektomie), dann Thyreoidektomie mit zentralen Lymphknoten",
      "Kinder mit RET-Mutation: vorbeugende Thyreoidektomie, bei Hochrisiko-Mutation schon im ersten Lebensjahr",
    ],
  },
  { name: "Tuberöse Sklerose",
    faelle: ["faziale-angiofibrome", "tuberoese-sklerose-mrt"], serien: ["tsc"],
    quellen: ["msd/professional/pediatrics/neurocutaneous-syndromes/tuberous-sclerosis-complex-tsc"],
    erkennen: [
      "Sicher: Mutation in TSC1 oder TSC2, 2 Hauptkriterien oder 1 Haupt- und 2 Nebenkriterien",
      "Haut: 3 weiße Flecken, 3 Angiofibrome, 2 Nagelfibrome, Chagrinleder",
      "Organe: Tubera, 2 subependymale Knötchen, SEGA, Rhabdomyom, 2 Angiomyolipome, Lymphangioleiomyomatose, retinale Hamartome",
    ],
    therapie: [
      "Epilepsie behandeln (Spasmen: Vigabatrin), mTOR-Hemmer bei SEGA und großen Angiomyolipomen",
    ],
    wichtig: [
      "Kopf-MRT alle 1 bis 3 Jahre, Nieren regelmäßig, Frauen ab 18 auf Lungenbefall prüfen",
    ],
  },
  { name: "Von-Hippel-Lindau-Syndrom",
    faelle: ["haemangioblastom"], serien: ["vhl"],
    quellen: ["msd/professional/pediatrics/neurocutaneous-syndromes/von-hippel-lindau-disease-vhl"],
    erkennen: [
      "Mit betroffener Familie reicht 1 typischer Tumor, ohne Familie braucht es 2. Gentest VHL",
    ],
    therapie: [
      "Tumoren operieren, Netzhaut lasern, Belzutifan bei ausgewählten Patienten",
    ],
    wichtig: [
      "Kontrollen: jährlich Auge und Blutdruck, Metanephrine ab 5 Jahren, MRT von ZNS (ab 11) und Bauch (ab 15) alle 2 Jahre",
    ],
  },
  { name: "Neurofibromatose Typ 1",
    faelle: ["neurofibromatose", "lisch-knoetchen", "cafe-au-lait"],
    quellen: ["msd/professional/pediatrics/neurocutaneous-syndromes/neurofibromatosis"],
    erkennen: [
      "Mindestens 2 Kriterien:",
      "6 Café-au-lait-Flecken (über 5 mm vor, über 15 mm nach der Pubertät), Sommersprossen in Achsel oder Leiste",
      "2 Neurofibrome oder 1 plexiformes, Optikusgliom, 2 Lisch-Knötchen, typische Knochenläsion, NF1-Mutation",
      "Ein betroffener Elternteil zählt ebenfalls",
    ],
    therapie: [
      "Störende Neurofibrome operieren, nicht operable plexiforme: MEK-Hemmer (Selumetinib)",
    ],
    wichtig: [
      "Schnelles Wachstum oder Schmerz: maligner Nervenscheidentumor. Blutdruck messen (Phäochromozytom)",
    ],
  },
  { name: "Morbus Behçet",
    faelle: [], serien: ["behcet"],
    quellen: ["icbd"],
    erkennen: [
      "Internationale Kriterien (ICBD), ab 4 Punkten:",
      "Je 2 Punkte: orale Aphthen, genitale Aphthen, Augenbefall",
      "Je 1 Punkt: Haut, Gefäße, Nervensystem, positiver Pathergietest (nach 24 bis 48 Stunden ablesen)",
    ],
    therapie: [
      "Haut und Gelenke: Colchicin, topische Glukokortikoide, Apremilast",
      "Auge: Glukokortikoide plus Azathioprin, schwer TNF-Blocker",
      "Nervensystem und Darm: TNF-Blocker sind Standard bei schwerem Befall",
    ],
    wichtig: [
      "Panuveitis sofort behandeln, sie führt unbehandelt zur Erblindung",
    ],
  },
  { name: "Chronische lymphatische Leukämie",
    faelle: ["cll", "gumprecht"],
    quellen: ["msd/professional/hematology-and-oncology/leukemias/chronic-lymphocytic-leukemia-cll"],
    erkennen: [
      "Über 5000 klonale B-Lymphozyten pro µl für mindestens 3 Monate: CD5, CD19, CD23 und eine Leichtkette",
      "Stadium nach Binet oder Rai. Vor Therapie del(17p) und TP53 testen",
    ],
    therapie: [
      "Ohne Beschwerden abwarten. Behandeln bei B-Symptomen, Zytopenie, großen Lymphknoten oder Verdopplung der Lymphozyten in unter 6 Monaten",
      "BTK-Hemmer oder Venetoclax mit CD20-Antikörper",
    ],
    wichtig: [
      "Plötzlich schnelles Wachstum und hohe LDH: Richter-Transformation, biopsieren",
    ],
  },
  { name: "Chronische myeloische Leukämie",
    faelle: ["cml"],
    quellen: ["msd/professional/hematology-and-oncology/leukemias/chronic-myeloid-leukemia-cml"],
    erkennen: [
      "BCR::ABL1 oder Philadelphia-Chromosom t(9;22) beweist die Diagnose",
      "Ausstrich: alle Reifestufen, dazu Basophilie. Blasten ab 20 %: Blastenkrise",
    ],
    therapie: [
      "Tyrosinkinasehemmer: Imatinib, Dasatinib, Nilotinib. Bei T315I: Asciminib oder Ponatinib",
      "Ansprechen nach 3, 6 und 12 Monaten per PCR messen",
      "Stammzelltransplantation bei Resistenz oder Blastenkrise",
    ],
  },
  { name: "Akute lymphatische Leukämie",
    faelle: ["all-blasten"],
    quellen: ["msd/professional/hematology-and-oncology/leukemias/acute-lymphoblastic-leukemia-all"],
    erkennen: [
      "Mindestens 20 % lymphatische Blasten im Knochenmark, Durchflusszytometrie (TdT, CD19 oder CD3), Genetik",
      "Liquor untersuchen",
    ],
    therapie: [
      "Induktion, Konsolidierung, Erhaltung, zusammen 2 bis 3 Jahre, mit Chemotherapie in den Liquor",
      "Philadelphia-positiv: Tyrosinkinasehemmer dazu",
    ],
    wichtig: [
      "Notfälle: Tumorlyse (Flüssigkeit, Rasburicase), Fieber in der Neutropenie, Mediastinaltumor",
    ],
  },
  { name: "Follikuläres Lymphom",
    faelle: ["follikulaeres-lymphom"],
    quellen: ["msd/professional/hematology-and-oncology/lymphomas/non-hodgkin-lymphomas"],
    erkennen: [
      "Ganzen Lymphknoten entfernen, nicht nur punktieren. BCL2, t(14;18), PET/CT",
      "Hepatitis B, C und HIV vor der Therapie testen",
    ],
    therapie: [
      "Früh: Bestrahlung. Fortgeschritten ohne Beschwerden: abwarten",
      "Mit Beschwerden: CD20-Antikörper plus Chemotherapie",
    ],
  },
  { name: "Burkitt-Lymphom",
    faelle: ["burkitt-lymphom"],
    quellen: ["msd/professional/hematology-and-oncology/lymphomas/non-hodgkin-lymphomas"],
    erkennen: [
      "Biopsie: Sternenhimmelbild, Ki-67 fast 100 %, MYC-Translokation t(8;14)",
      "HIV testen, Liquor untersuchen",
    ],
    therapie: [
      "Sofort intensive Chemotherapie mit Rituximab und Liquorprophylaxe, oft heilbar",
    ],
    wichtig: [
      "Tumorlysesyndrom schon vor der Therapie: Flüssigkeit und Rasburicase",
    ],
  },
  { name: "Autoimmunhämolytische Anämie",
    faelle: ["labor-aiha"],
    quellen: ["msd/professional/hematology-and-oncology/anemias-caused-by-hemolysis/autoimmune-hemolytic-anemia"],
    erkennen: [
      "Hämolyse (LDH hoch, Haptoglobin niedrig, Retikulozyten hoch) plus direkter Coombs-Test",
      "Wärmeantikörper: IgG positiv. Kälteagglutinine: C3d positiv",
    ],
    therapie: [
      "Warm: Prednisolon, bei Rückfall Rituximab, später Splenektomie",
      "Kalt: warm halten, Rituximab, Sutimlimab. Kortison und Splenektomie helfen nicht",
    ],
    wichtig: [
      "Thromboserisiko. Lebensbedrohliche Anämie trotz schwieriger Kreuzprobe transfundieren",
    ],
  },
  { name: "Hereditäre Sphärozytose und Elliptozytose",
    faelle: ["kugelzellen", "elliptozyten"],
    quellen: ["msd/professional/hematology-and-oncology/anemias-caused-by-hemolysis/hereditary-spherocytosis-and-hereditary-elliptocytosis"],
    erkennen: [
      "Familie, Kugelzellen im Ausstrich, hohe MCHC, Coombs-Test negativ. Bestätigen mit EMA-Test",
    ],
    therapie: [
      "Leicht: beobachten, Folsäure. Schwer: Splenektomie, möglichst nach dem 6. Lebensjahr",
    ],
    wichtig: [
      "Parvovirus B19 löst aplastische Krisen aus. Vor Splenektomie gegen Pneumokokken, Meningokokken und Hib impfen",
    ],
  },
  { name: "Thalassämie",
    faelle: ["thalassaemie-ausstrich", "targetzellen"],
    quellen: ["msd/professional/hematology-and-oncology/anemias-caused-by-hemolysis/thalassemias"],
    erkennen: [
      "Mikrozytär bei normalem Ferritin. Beta-Minor: HbA2 über 3,5 %. Beta-Major: HbF stark erhöht",
      "Alpha-Thalassämie: Elektrophorese oft normal, Gentest",
    ],
    therapie: [
      "Major: regelmäßig transfundieren, Eisen ausleiten, Stammzelltransplantation oder Gentherapie",
      "Minor: keine Therapie, Partner testen",
    ],
    wichtig: [
      "Kein Eisen geben, außer es fehlt wirklich",
    ],
  },
  { name: "Sichelzellkrankheit",
    faelle: ["sichelzellen", "hb-sc"], serien: ["sichelzell"],
    quellen: ["sichel", "msd/professional/hematology-and-oncology/anemias-caused-by-hemolysis/sickle-cell-disease"],
    erkennen: [
      "Hämoglobinanalyse (HPLC oder Elektrophorese), in Deutschland Teil des Neugeborenenscreenings",
    ],
    therapie: [
      "Schmerzkrise: rasch Opioide, Flüssigkeit, Sauerstoff nur bei Hypoxie",
      "Hydroxycarbamid senkt die Zahl der Krisen etwa um die Hälfte",
      "Penicillin mindestens bis zum 5. Geburtstag, Impfungen, Doppler der Hirnarterien bei Kindern",
      "Heilung: Stammzelltransplantation oder Gentherapie",
    ],
    wichtig: [
      "Akutes Thoraxsyndrom (Fieber, Brustschmerz, Infiltrat, Hypoxie): Antibiotika und früh transfundieren",
    ],
  },
  { name: "Megaloblastäre Anämie",
    faelle: ["hypersegmentierte-granulozyten"],
    quellen: ["msd/professional/hematology-and-oncology/anemias-caused-by-deficient-erythropoiesis/megaloblastic-macrocytic-anemias"],
    erkennen: [
      "MCV hoch, hypersegmentierte Granulozyten. Vitamin B12 unter 200 pg/ml: Mangel, 200 bis 300: unklar",
      "Methylmalonsäure steigt nur bei B12-Mangel, Homocystein bei B12- und Folsäuremangel",
    ],
    therapie: [
      "Vitamin B12 ersetzen, bei neurologischen Zeichen als Injektion. Ursache suchen (Autoimmungastritis, Metformin, vegane Kost)",
    ],
    wichtig: [
      "Nie Folsäure allein geben, solange B12 nicht geklärt ist: Die Nervenschäden schreiten fort",
    ],
  },
  { name: "Multiples Myelom",
    faelle: ["multiples-myelom", "plasmazellen", "zylinder", "m-gradient"], serien: ["myelom"],
    quellen: ["myelom", "msd/professional/hematology-and-oncology/plasma-cell-disorders/multiple-myeloma"],
    erkennen: [
      "Mindestens 10 % klonale Plasmazellen oder Plasmozytom, dazu ein Ereignis:",
      "CRAB: Hyperkalzämie, Niereninsuffizienz, Anämie, Knochenherde",
      "Oder SLiM: 60 % Plasmazellen, Quotient der freien Leichtketten ab 100, mehr als ein Herd im MRT",
    ],
    therapie: [
      "Vierfachkombination: CD38-Antikörper, Proteasomhemmer, Lenalidomid, Dexamethason",
      "Geeignete Patienten: autologe Stammzelltransplantation, dann Erhaltung",
      "Bisphosphonat oder Denosumab, Zosterprophylaxe",
    ],
    wichtig: [
      "Keine NSAR, Kontrastmittel nur mit Bedacht",
    ],
  },
  { name: "Amyloidose",
    faelle: ["amyloidose-kongorot"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/amyloidosis/amyloidosis"],
    erkennen: [
      "Biopsie mit Kongorot: apfelgrüne Doppelbrechung. Bauchfett ist bei AL in etwa 80 % positiv",
      "Dann immer typisieren (Massenspektrometrie)",
      "Herzszintigraphie beweist ATTR ohne Biopsie, wenn keine Leichtketten im Spiel sind",
    ],
    therapie: [
      "AL: Daratumumab, Cyclophosphamid, Bortezomib, Dexamethason",
      "AA: Entzündung behandeln. ATTR: Tafamidis, Acoramidis, Vutrisiran",
    ],
  },
  { name: "Morbus Gaucher",
    faelle: ["gaucher"],
    quellen: ["msd/professional/pediatrics/inherited-disorders-of-metabolism/gaucher-disease"],
    erkennen: [
      "Glukozerebrosidase in Leukozyten niedrig, Gentest GBA1",
    ],
    therapie: [
      "Typ 1 und 3: Enzymersatz. Typ 1 auch Eliglustat oder Miglustat",
    ],
  },
  { name: "Mycosis fungoides und Sézary-Syndrom",
    faelle: ["mycosis-fungoides", "sezary-zelle"],
    quellen: ["msd/professional/hematology-and-oncology/lymphomas/cutaneous-t-cell-lymphomas-ctcl"],
    erkennen: [
      "Hautbiopsie, oft mehrfach: CD4-positive T-Zellen in der Epidermis, Pautrier-Mikroabszesse",
      "Sézary: Erythrodermie plus Tumorzellen im Blut (Durchflusszytometrie)",
    ],
    therapie: [
      "Nur Haut: topische Glukokortikoide, Phototherapie, Bestrahlung",
      "Fortgeschritten: Bexaroten, Brentuximab, Mogamulizumab, Photopherese",
    ],
    wichtig: [
      "Ekzem, das auf nichts anspricht: noch einmal biopsieren",
    ],
  },
  { name: "Porphyria cutanea tarda",
    faelle: ["porphyria-cutanea-tarda"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/porphyrias/porphyria-cutanea-tarda"],
    erkennen: [
      "Porphyrine im Urin erhöht (Uroporphyrin), Isokoproporphyrin im Stuhl",
      "Hepatitis C, HIV und Eisenüberladung suchen",
    ],
    therapie: [
      "Aderlass oder niedrig dosiertes Chloroquin, Hepatitis C behandeln, Sonnenschutz",
    ],
    wichtig: [
      "Auslöser: Alkohol, Östrogene, Rauchen",
    ],
  },
  { name: "Akute Porphyrie",
    faelle: ["porphyrie-urin"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/porphyrias/acute-porphyrias"],
    erkennen: [
      "Porphobilinogen im Urin während des Anfalls, dann Gentest",
    ],
    therapie: [
      "Auslöser stoppen, Glukose, bei schwerem Anfall Häm-Arginat intravenös",
      "Häufige Anfälle: Givosiran",
    ],
    wichtig: [
      "Bauchschmerz, Lähmung, Psychose. Auslöser: Barbiturate, Fasten, Alkohol, Infekt",
    ],
  },
  { name: "Hämochromatose",
    faelle: ["haemosiderose-leber"],
    quellen: ["msd/professional/hematology-and-oncology/iron-overload/hereditary-hemochromatosis"],
    erkennen: [
      "Transferrinsättigung über 45 bis 50 % und hohes Ferritin, dann Gentest HFE (C282Y)",
    ],
    therapie: [
      "Aderlass, bis das Ferritin bei 50 bis 100 ng/ml liegt. Familie testen",
    ],
    wichtig: [
      "Folgen: Zirrhose, Leberkarzinom, Diabetes, Herz, Gelenke",
    ],
  },
  { name: "Giardiasis",
    faelle: ["giardia"],
    quellen: ["msd/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/giardiasis"],
    erkennen: [
      "Antigen oder PCR im Stuhl, Mikroskopie ist weniger empfindlich",
    ],
    therapie: [
      "Metronidazol 5 bis 7 Tage oder Tinidazol einmalig",
    ],
    wichtig: [
      "Danach bleibt oft eine Laktoseintoleranz. Chlor im Wasser tötet die Zysten nicht sicher",
    ],
  },
  { name: "Amöbiasis",
    faelle: ["entamoeba-histolytica"],
    quellen: ["msd/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/amebiasis"],
    erkennen: [
      "Darm: Antigen oder PCR im Stuhl. Leberabszess: Sonographie plus Serologie (bei etwa 95 % positiv)",
    ],
    therapie: [
      "Metronidazol 7 bis 10 Tage, danach immer Paromomycin gegen die Zysten im Darm",
    ],
    wichtig: [
      "Leberabszess nur punktieren, wenn er zu platzen droht oder die Therapie nicht wirkt",
    ],
  },
  { name: "Leishmaniose",
    faelle: ["kutane-leishmaniose", "leishmania-amastigot", "sandmuecke"],
    quellen: ["msd/professional/infectious-diseases/extraintestinal-protozoa/leishmaniasis"],
    erkennen: [
      "Amastigoten in der Giemsa-Färbung, PCR mit Bestimmung der Art. Viszeral: Knochenmark, Serologie, HIV-Test",
    ],
    therapie: [
      "Haut, klein: abwarten, Kryotherapie, Wärme oder topisches Paromomycin",
      "Haut komplex oder viszeral: liposomales Amphotericin B oder Miltefosin",
    ],
    wichtig: [
      "Viszeral: Fieber, große Milz, Panzytopenie, ohne Therapie tödlich",
    ],
  },
  { name: "Chagas-Krankheit",
    faelle: ["trypanosoma-cruzi", "raubwanze"],
    quellen: ["msd/professional/infectious-diseases/extraintestinal-protozoa/chagas-disease"],
    erkennen: [
      "Akut: Blutausstrich, PCR. Chronisch: zwei verschiedene Antikörpertests",
    ],
    therapie: [
      "Benznidazol oder Nifurtimox, am besten in der akuten Phase",
    ],
    wichtig: [
      "Spätfolgen: Kardiomyopathie mit Blockbildern, Megaösophagus, Megakolon",
    ],
  },
  { name: "Afrikanische Trypanosomiasis",
    faelle: ["trypanosomen", "tsetsefliege"],
    quellen: ["msd/professional/infectious-diseases/extraintestinal-protozoa/african-trypanosomiasis"],
    erkennen: [
      "Erreger in Blut, Lymphknoten oder Liquor. Der Liquor entscheidet über das Stadium",
    ],
    therapie: [
      "Fexinidazol oral, bei schwerem Gehirnbefall durch T. b. gambiense Eflornithin plus Nifurtimox",
    ],
    wichtig: [
      "Erst Schanker und Fieber, dann Schlafstörung und Koma",
    ],
  },
  { name: "Zerebrale Toxoplasmose",
    faelle: ["toxoplasmose-mrt"],
    quellen: ["msd/professional/infectious-diseases/extraintestinal-protozoa/toxoplasmosis"],
    erkennen: [
      "HIV mit niedrigen CD4-Zellen, IgG positiv, mehrere ringförmig anreichernde Herde im MRT",
      "Bessert sich in 2 Wochen Therapie nichts: Biopsie, Verdacht auf ZNS-Lymphom",
    ],
    therapie: [
      "Pyrimethamin, Sulfadiazin und Folinsäure für mindestens 6 Wochen, dann Erhaltung bis CD4 über 200",
      "Prophylaxe: Cotrimoxazol bei positivem IgG und CD4 unter 100",
    ],
    wichtig: [
      "Pyrimethamin ist früh in der Schwangerschaft verboten, dort Spiramycin",
    ],
  },
  { name: "Askariasis",
    faelle: ["spulwurm"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/ascariasis"],
    erkennen: [
      "Eier im Stuhl oder sichtbarer Wurm. Früh: Husten, Eosinophilie (Löffler-Syndrom)",
    ],
    therapie: [
      "Albendazol oder Mebendazol, in der Schwangerschaft Pyrantel",
    ],
    wichtig: [
      "Würmer können Darm, Gallengang oder Pankreasgang verschließen",
    ],
  },
  { name: "Oxyuriasis",
    faelle: ["madenwurm"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/pinworm-infestation"],
    erkennen: [
      "Klebestreifen morgens vor dem Waschen auf den After, Eier unter dem Mikroskop. Stuhl hilft kaum",
    ],
    therapie: [
      "Mebendazol, Pyrantel oder Albendazol einmal, nach 2 Wochen wiederholen, Familie mitbehandeln",
    ],
  },
  { name: "Hakenwurm",
    faelle: ["hakenwurm-larve"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/hookworm-infection"],
    erkennen: [
      "Eier im Stuhl, Eosinophilie",
    ],
    therapie: [
      "Albendazol, dazu Eisen",
    ],
    wichtig: [
      "Eisenmangelanämie durch ständigen Blutverlust",
    ],
  },
  { name: "Peitschenwurm",
    faelle: ["peitschenwurm"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/trichuriasis"],
    erkennen: [
      "Zitronenförmige Eier mit zwei Polkappen im Stuhl",
    ],
    therapie: [
      "Mebendazol oder Albendazol über mehrere Tage, eine Einzeldosis wirkt schlecht",
    ],
    wichtig: [
      "Starker Befall beim Kind: Rektumprolaps, Anämie",
    ],
  },
  { name: "Strongyloidiasis",
    faelle: ["strongyloides"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/strongyloidiasis"],
    erkennen: [
      "Larven (nicht Eier) in mindestens 3 Stuhlproben, Serologie",
    ],
    therapie: [
      "Ivermectin 200 µg/kg, Alternative Albendazol",
    ],
    wichtig: [
      "Vor Kortison bei Menschen aus den Tropen testen: Sonst droht eine tödliche Hyperinfektion",
    ],
  },
  { name: "Loiasis",
    faelle: ["loa-loa"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/loiasis"],
    erkennen: [
      "Mikrofilarien im Blut, Abnahme mittags zwischen 10 und 14 Uhr, und zählen",
    ],
    therapie: [
      "Diethylcarbamazin, bei hoher Last vorher Albendazol oder Apherese",
    ],
    wichtig: [
      "Über 8000 Mikrofilarien pro ml droht unter Therapie eine tödliche Enzephalopathie",
    ],
  },
  { name: "Trichinellose",
    faelle: ["trichinellen"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/trichinosis"],
    erkennen: [
      "Rohes Schweine- oder Wildfleisch, Lidödem, Muskelschmerz, Eosinophilie, hohe CK",
      "Serologie erst nach 3 bis 5 Wochen positiv",
    ],
    therapie: [
      "Albendazol oder Mebendazol, bei schwerem Verlauf plus Prednisolon",
    ],
    wichtig: [
      "Myokarditis und Enzephalitis",
    ],
  },
  { name: "Lymphatische Filariose",
    faelle: ["elephantiasis"],
    quellen: ["msd/professional/infectious-diseases/nematodes-roundworms/bancroftian-and-brugian-lymphatic-filariasis"],
    erkennen: [
      "Mikrofilarien im Blut, meist nachts abnehmen, oder Antigentest",
    ],
    therapie: [
      "Diethylcarbamazin, aber erst nach Ausschluss von Loa loa und Onchozerkose. Doxycyclin gegen Wolbachien",
      "Beine pflegen, wickeln, Infektionen behandeln",
    ],
  },
  { name: "Schistosomiasis",
    faelle: ["schistosoma"],
    quellen: ["msd/professional/infectious-diseases/trematodes-flukes/schistosomiasis"],
    erkennen: [
      "Eier: S. haematobium im Urin (mittags), die anderen im Stuhl. Serologie bei Reisenden",
    ],
    therapie: [
      "Praziquantel in 2 bis 3 Dosen an einem Tag",
    ],
    wichtig: [
      "Blase: Blut im Urin, später Plattenepithelkarzinom. Leber: portale Hypertension",
    ],
  },
  { name: "Fasziolose",
    faelle: ["grosser-leberegel"],
    quellen: ["msd/professional/infectious-diseases/trematodes-flukes/fascioliasis"],
    erkennen: [
      "Brunnenkresse gegessen, Oberbauchschmerz, Eosinophilie. Serologie, Eier im Stuhl",
    ],
    therapie: [
      "Triclabendazol, zwei Dosen im Abstand von 12 Stunden",
    ],
    wichtig: [
      "Praziquantel wirkt hier nicht",
    ],
  },
  { name: "Clonorchiasis",
    faelle: ["clonorchis"],
    quellen: ["msd/professional/infectious-diseases/trematodes-flukes/clonorchiasis"],
    erkennen: [
      "Roher Süßwasserfisch aus Ostasien, Eier im Stuhl",
    ],
    therapie: [
      "Praziquantel über 2 Tage",
    ],
    wichtig: [
      "Spätfolge: Cholangiokarzinom",
    ],
  },
  { name: "Paragonimiasis",
    faelle: ["paragonimus"],
    quellen: ["msd/professional/infectious-diseases/trematodes-flukes/paragonimiasis"],
    erkennen: [
      "Rohe Krebse oder Krabben, blutiger Husten. Eier in Sputum oder Stuhl",
    ],
    therapie: [
      "Praziquantel über 2 Tage, Alternative Triclabendazol",
    ],
    wichtig: [
      "Sieht aus wie eine Tuberkulose",
    ],
  },
  { name: "Schweinebandwurm und Neurozystizerkose",
    faelle: ["schweinebandwurm"],
    quellen: ["msd/professional/infectious-diseases/cestodes-tapeworms/taenia-solium-pork-tapeworm-infection-and-cysticercosis"],
    erkennen: [
      "Darm: Eier oder Glieder im Stuhl. Gehirn: MRT oder CT plus Serologie",
    ],
    therapie: [
      "Darm: Praziquantel oder Niclosamid",
      "Gehirn: erst Glukokortikoide und Antikonvulsiva, dann Albendazol",
    ],
    wichtig: [
      "Bei hohem Hirndruck kein Wurmmittel. Vorher Augenhintergrund ansehen",
    ],
  },
  { name: "Echinokokkose",
    faelle: ["echinokokkuszyste"],
    quellen: ["msd/professional/infectious-diseases/cestodes-tapeworms/echinococcosis"],
    erkennen: [
      "Sonographie der Leber mit Zystenstadium, Serologie",
    ],
    therapie: [
      "Zystisch (Hundebandwurm): Albendazol, dazu PAIR (Punktion, Alkohol, Absaugen) oder Operation",
      "Alveolär (Fuchsbandwurm): Resektion plus Albendazol mindestens 2 Jahre",
    ],
    wichtig: [
      "Nie ungeschützt punktieren: Anaphylaxie und Aussaat",
    ],
  },
  { name: "Lepra",
    faelle: ["lepra"],
    quellen: ["msd/professional/infectious-diseases/mycobacteria/leprosy"],
    erkennen: [
      "Helle Hautflecken ohne Gefühl, verdickte Nerven. Biopsie oder Abstrich, PCR",
      "Bis 5 Herde ohne Erreger: paucibazillär. Ab 6 Herden oder mit Erreger: multibazillär",
    ],
    therapie: [
      "Rifampicin, Dapson und Clofazimin für 6 Monate (pauci-) oder 12 Monate (multibazillär)",
    ],
    wichtig: [
      "Leprareaktion mit Nervenschmerz sofort mit Prednisolon behandeln",
    ],
  },
  { name: "Milzbrand",
    faelle: ["hautmilzbrand", "milzbrand-gram"],
    quellen: ["msd/professional/infectious-diseases/gram-positive-bacilli/anthrax"],
    erkennen: [
      "Schmerzlose schwarze Kruste mit starkem Ödem. Gramfärbung, Kultur, PCR",
    ],
    therapie: [
      "Haut: Ciprofloxacin oder Doxycyclin für 7 bis 10 Tage",
      "Inhalation: mehrere Antibiotika intravenös plus Antitoxin, insgesamt 60 Tage",
    ],
    wichtig: [
      "Nicht aufschneiden. Schon der Verdacht ist meldepflichtig",
    ],
  },
  { name: "Tularämie",
    faelle: ["tularaemie"],
    quellen: ["msd/professional/infectious-diseases/gram-negative-bacilli/tularemia"],
    erkennen: [
      "Ulkus plus dicke Lymphknoten nach Kontakt mit Hasen oder Zecken. Serologie, PCR",
    ],
    therapie: [
      "Gentamicin oder Streptomycin, leichter: Ciprofloxacin oder Doxycyclin",
    ],
    wichtig: [
      "Labor warnen: sehr ansteckend beim Anzüchten, aber nicht von Mensch zu Mensch",
    ],
  },
  { name: "Pest",
    faelle: ["yersinia-pestis"],
    quellen: ["msd/professional/infectious-diseases/gram-negative-bacilli/plague-and-other-yersinia-infections"],
    erkennen: [
      "Bubo punktieren, Blut und Sputum: Ausstrich, Kultur, PCR",
    ],
    therapie: [
      "Gentamicin oder Streptomycin innerhalb von 24 Stunden, Alternative Doxycyclin oder Fluorchinolon",
    ],
    wichtig: [
      "Lungenpest strikt isolieren, Kontaktpersonen 7 Tage Prophylaxe",
    ],
  },
  { name: "Cholera",
    faelle: ["vibrio-tcbs"],
    quellen: ["msd/professional/infectious-diseases/gram-negative-bacilli/cholera"],
    erkennen: [
      "Reiswasserstuhl. Stuhlkultur auf TCBS-Agar, Schnelltest nur als Hinweis",
    ],
    therapie: [
      "Flüssigkeit und Elektrolyte sind die eigentliche Therapie, dazu Doxycyclin",
    ],
    wichtig: [
      "Letalität ohne Flüssigkeit über 50 %, mit Flüssigkeit etwa 1 %",
    ],
  },
  { name: "Legionellose",
    faelle: ["legionellen"],
    quellen: ["msd/professional/infectious-diseases/gram-negative-bacilli/legionella-infections"],
    erkennen: [
      "Antigen im Urin (findet nur Serogruppe 1), PCR oder Kultur aus Atemwegsmaterial",
    ],
    therapie: [
      "Levofloxacin 7 bis 14 Tage oder Azithromycin",
    ],
    wichtig: [
      "Hinweise: Hyponatriämie, Durchfall, Verwirrtheit. Betalaktame wirken nicht",
    ],
  },
  { name: "Leptospirose",
    faelle: ["leptospiren"],
    quellen: ["msd/professional/infectious-diseases/spirochetes/leptospirosis"],
    erkennen: [
      "Kontakt mit Süßwasser oder Ratten. PCR und Kultur früh im Blut, ab der 2. Woche im Urin, Serologie",
    ],
    therapie: [
      "Schwer: Penicillin G oder Ceftriaxon intravenös. Leicht: Doxycyclin",
    ],
    wichtig: [
      "Morbus Weil: Ikterus, Nierenversagen, Blutung, Letalität 5 bis 15 %",
    ],
  },
  { name: "Tetanus",
    faelle: ["clostridium-tetani"],
    quellen: ["msd/professional/infectious-diseases/anaerobic-bacteria/tetanus"],
    erkennen: [
      "Klinische Diagnose: Trismus, Risus sardonicus, Opisthotonus bei klarem Bewusstsein",
    ],
    therapie: [
      "Wunde ausschneiden, Immunglobulin, Metronidazol, Benzodiazepine, Intensivstation",
      "Verschmutzte Wunde: auffrischen, wenn die letzte Impfung 5 Jahre her ist. Unter 3 Impfungen: zusätzlich Immunglobulin",
    ],
    wichtig: [
      "Die Krankheit macht nicht immun, danach impfen",
    ],
  },
  { name: "Aktinomykose",
    faelle: ["aktinomykose-druse"],
    quellen: ["msd/professional/infectious-diseases/anaerobic-bacteria/actinomycosis"],
    erkennen: [
      "Harte Schwellung am Kiefer mit Fisteln und gelben Drusen. Labor auf Verdacht hinweisen, lange anaerob bebrüten",
    ],
    therapie: [
      "Penicillin hoch dosiert, mindestens 8 Wochen, oft Monate. Abszess ablassen",
    ],
  },
  { name: "Infektiöse Mononukleose",
    faelle: ["mononukleose"],
    quellen: ["msd/professional/infectious-diseases/herpesviruses/infectious-mononucleosis"],
    erkennen: [
      "Reizformen im Blutbild, VCA-IgM positiv und EBNA-IgG negativ. Heterophiler Schnelltest früh oft negativ",
      "An akute HIV-Infektion denken",
    ],
    therapie: [
      "Ruhe und Schmerzmittel. Glukokortikoide nur bei drohender Atemwegsenge",
    ],
    wichtig: [
      "Einen Monat kein Kontaktsport (Milzriss). Aminopenicilline machen Ausschlag",
    ],
  },
  { name: "Zytomegalie",
    faelle: ["cmv-retinitis", "cmv-einschlusskoerper"],
    quellen: ["msd/professional/infectious-diseases/herpesviruses/cytomegalovirus-cmv-infection"],
    erkennen: [
      "Viruslast per PCR, Biopsie mit Eulenaugenzellen. Retinitis: Fundus bei HIV mit CD4 unter 50",
    ],
    therapie: [
      "Ganciclovir oder Valganciclovir, Alternative Foscarnet",
    ],
    wichtig: [
      "Ganciclovir: Blutbild kontrollieren. Foscarnet: Niere und Elektrolyte",
    ],
  },
  { name: "Herpes simplex",
    faelle: ["herpes-labialis", "herpetisches-panaritium", "eczema-herpeticatum", "hsv-tem"],
    quellen: ["msd/professional/infectious-diseases/herpesviruses/herpes-simplex-virus-hsv-infections"],
    erkennen: [
      "Klinisch: gruppierte Bläschen. Sicher mit PCR aus dem Bläschengrund",
    ],
    therapie: [
      "Lippe: meist keine Therapie, früh Valaciclovir 2 g zweimal an einem Tag",
      "Eczema herpeticatum und schwere Verläufe: Aciclovir intravenös",
    ],
    wichtig: [
      "Panaritium nicht aufschneiden. Eczema herpeticatum am Auge: Augenarzt",
    ],
  },
  { name: "Mpox",
    faelle: ["mpox"],
    quellen: ["msd/professional/infectious-diseases/pox-viruses/mpox-monkeypox"],
    erkennen: [
      "PCR aus der Hautläsion oder Kruste. Auf HIV und Syphilis mittesten",
    ],
    therapie: [
      "Meist nur Schmerzmittel und Wundpflege",
      "Impfung nach Kontakt am besten innerhalb von 4 Tagen",
    ],
    wichtig: [
      "Isolieren, bis alle Krusten abgefallen sind",
    ],
  },
  { name: "Ringelröteln",
    faelle: ["ringelroeteln"],
    quellen: ["msd/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/erythema-infectiosum"],
    erkennen: [
      "Klinisch: rote Wangen, dann Girlanden an Armen und Beinen. Serologie nur bei Risiko",
    ],
    therapie: [
      "Keine. Mit Ausschlag ist das Kind nicht mehr ansteckend",
    ],
    wichtig: [
      "Schwangere: Hydrops fetalis, Sonographiekontrollen. Hämolytische Anämie: aplastische Krise",
    ],
  },
  { name: "Hand-Fuß-Mund-Krankheit",
    faelle: ["hand-fuss-mund"],
    quellen: ["msd/professional/infectious-diseases/enteroviruses/hand-foot-and-mouth-disease-hfmd"],
    erkennen: [
      "Klinisch: Bläschen an Händen, Füßen und im Mund",
    ],
    therapie: [
      "Schmerzmittel, trinken",
    ],
    wichtig: [
      "Wochen später können sich Nägel ablösen. Enterovirus A71: Meningitis, Enzephalitis",
    ],
  },
  { name: "Invasive Aspergillose",
    faelle: ["aspergillus-histo"],
    quellen: ["msd/professional/infectious-diseases/fungi/aspergillosis"],
    erkennen: [
      "CT: Rundherd mit Halo, später Höhle. Galactomannan in der Lavage (besser als im Serum), Kultur, Histologie",
    ],
    therapie: [
      "Voriconazol, Isavuconazol oder Posaconazol, Alternative liposomales Amphotericin B",
    ],
    wichtig: [
      "Aspergillom: Medikamente helfen kaum, bei Bluthusten Resektion",
    ],
  },
  { name: "Mukormykose",
    faelle: ["mucor"],
    quellen: ["msd/professional/infectious-diseases/fungi/mucormycosis"],
    erkennen: [
      "Schwarze Nekrose an Nase oder Gaumen bei Ketoazidose oder Neutropenie. Biopsie: breite Hyphen ohne Septen",
    ],
    therapie: [
      "Sofort operieren plus liposomales Amphotericin B, dann Isavuconazol oder Posaconazol",
    ],
    wichtig: [
      "Voriconazol wirkt nicht. Galactomannan bleibt negativ",
    ],
  },
  { name: "Histoplasmose",
    faelle: ["histoplasmose"],
    quellen: ["msd/professional/infectious-diseases/fungi/histoplasmosis"],
    erkennen: [
      "Reise nach Amerika, Höhlen, Fledermäuse. Antigen in Urin und Serum, Histologie",
    ],
    therapie: [
      "Leicht: meist keine Therapie. Sonst Itraconazol, schwer erst liposomales Amphotericin B",
    ],
  },
  { name: "Sporotrichose",
    faelle: ["sporotrichose"],
    quellen: ["msd/professional/infectious-diseases/fungi/sporotrichosis"],
    erkennen: [
      "Knoten entlang der Lymphbahn nach Dorn oder Katzenkratzer. Kultur",
    ],
    therapie: [
      "Itraconazol 3 bis 6 Monate",
    ],
  },
  { name: "AV-Block",
    faelle: ["av-block-1", "wenckebach", "mobitz-2", "av-block-3"],
    quellen: ["pacing", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/atrioventricular-block"],
    erkennen: [
      "Grad I: PQ über 200 ms, jede P-Welle wird übergeleitet",
      "Grad II Typ Wenckebach: PQ wird länger, dann fällt ein QRS aus. Typ Mobitz: PQ gleich, QRS fällt plötzlich aus",
      "Grad III: P-Wellen und QRS laufen unabhängig",
    ],
    therapie: [
      "Grad I und Wenckebach: meist keine, bei Beschwerden bremsende Medikamente absetzen",
      "Mobitz und Grad III: Schrittmacher, wenn die Ursache nicht umkehrbar ist",
    ],
    wichtig: [
      "Akut instabil: Atropin, dann Adrenalin oder externer Schrittmacher",
    ],
  },
  { name: "Schenkelblock",
    faelle: ["linksschenkelblock", "rechtsschenkelblock"],
    quellen: ["msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/bundle-branch-block-and-fascicular-block"],
    erkennen: [
      "Beide: QRS ab 120 ms",
      "Rechts: rSR' in V1, breites S in I und V6",
      "Links: breites, gekerbtes R in I, aVL, V5 und V6, kein Q",
    ],
    therapie: [
      "Rechts allein: keine. Links: Herzkrankheit suchen (Echo, KHK)",
      "Links mit Herzinsuffizienz und LVEF bis 35 %: Resynchronisation",
    ],
    wichtig: [
      "Linksschenkelblock mit Infarktverdacht wie einen Infarkt behandeln",
    ],
  },
  { name: "Sinusknotensyndrom",
    faelle: ["sinuspause", "sinusbradykardie"],
    quellen: ["pacing", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/sinus-node-dysfunction"],
    erkennen: [
      "Pausen über 3 Sekunden, Bradykardie, oft im Wechsel mit Vorhofflimmern. Langzeit-EKG",
      "Ausschließen: Betablocker, Digitalis, Hypothyreose, Schlafapnoe",
    ],
    therapie: [
      "Schrittmacher nur, wenn Beschwerden dazu passen",
    ],
    wichtig: [
      "Bei Sportlern und im Schlaf ist eine langsame Frequenz normal",
    ],
  },
  { name: "Dilatative Kardiomyopathie",
    faelle: ["dcm-roentgen"],
    quellen: ["msd/professional/cardiovascular-disorders/cardiomyopathies/dilated-cardiomyopathy"],
    erkennen: [
      "Weiter linker Ventrikel mit schlechter Pumpfunktion ohne KHK, Klappenfehler oder Hypertonie als Ursache",
      "Echo, Herz-MRT, Koronarien klären, Familie und Genetik",
    ],
    therapie: [
      "Herzinsuffizienz: ARNI oder ACE-Hemmer, Betablocker, Aldosteronantagonist, SGLT2-Hemmer",
      "LVEF bis 35 % trotz Therapie: ICD, bei breitem QRS Resynchronisation",
      "Endstadium: Kunstherz, Transplantation",
    ],
  },
  { name: "Mitralstenose",
    faelle: ["mitralstenose"],
    quellen: ["msd/professional/cardiovascular-disorders/valvular-disorders/mitral-stenosis"],
    erkennen: [
      "Echo: schwer ab einer Öffnungsfläche von 1,5 cm² oder weniger (normal 4 bis 5)",
    ],
    therapie: [
      "Frequenz senken, Diuretika. Schwer mit Beschwerden: Ballonvalvuloplastie, sonst Klappenersatz",
      "Vorhofflimmern, Embolie oder Thrombus: Vitamin-K-Antagonist",
    ],
    wichtig: [
      "Bei rheumatischer Mitralstenose keine direkten oralen Antikoagulanzien",
    ],
  },
  { name: "Perikarditis und Perikarderguss",
    faelle: ["perikarditis-ekg", "perikarderguss", "elektrischer-alternans", "panzerherz"],
    quellen: ["perikarditis", "msd/professional/cardiovascular-disorders/myocarditis-and-pericarditis/pericarditis"],
    erkennen: [
      "Akute Perikarditis: typischer Brustschmerz plus Reiben, EKG-Veränderung, CRP oder neuer Erguss",
      "Tamponade: Hypotonie, gestaute Halsvenen, leise Herztöne, Pulsus paradoxus über 10 mmHg",
    ],
    therapie: [
      "ASS oder NSAR plus Colchicin 0,5 mg ein- bis zweimal täglich für 3 Monate",
      "Tamponade: sofort punktieren",
      "Konstriktive Perikarditis: erst entzündungshemmend, bei Chronizität Perikardektomie",
    ],
  },
  { name: "Vorhofmyxom",
    faelle: ["vorhofmyxom"],
    quellen: ["msd/professional/cardiovascular-disorders/cardiac-tumors/cardiac-tumors"],
    erkennen: [
      "Echo, am besten transösophageal: gestielter Tumor am Vorhofseptum",
    ],
    therapie: [
      "Zügig operieren, danach Echokontrollen",
    ],
    wichtig: [
      "Embolien, Synkope beim Lagewechsel, Fieber und Gewichtsverlust wie bei Endokarditis",
    ],
  },
  { name: "Thorakales Aortenaneurysma",
    faelle: ["thorakales-aneurysma"],
    quellen: ["msd/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/thoracic-aortic-aneurysms"],
    erkennen: [
      "CT- oder MR-Angiographie, Echo der Wurzel",
    ],
    therapie: [
      "Blutdruck senken, bevorzugt Betablocker",
      "Operation: aufsteigend ab 5,5 cm, absteigend ab etwa 6 cm, Marfan ab 4,5 bis 5 cm, oder Wachstum über 0,5 cm im Jahr",
    ],
  },
  { name: "Takayasu-Arteriitis",
    faelle: ["takayasu"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/takayasu-arteritis"],
    erkennen: [
      "Frau unter 40, fehlende Pulse, Blutdruckunterschied der Arme, Gefäßgeräusch. MR- oder CT-Angiographie",
    ],
    therapie: [
      "Glukokortikoide plus Methotrexat oder Biologikum, Blutdruck einstellen",
      "Gefäßeingriff nur in ruhiger Phase",
    ],
  },
  { name: "Periphere arterielle Verschlusskrankheit",
    faelle: ["trockene-gangraen", "arterielles-ulkus"],
    quellen: ["msd/professional/cardiovascular-disorders/peripheral-arterial-disorders/peripheral-arterial-disease"],
    erkennen: [
      "Knöchel-Arm-Index bis 0,9: pAVK. Über 1,4: Mediasklerose, dann Zehendruck messen",
      "Ruheschmerz, Ulkus oder Gangrän: kritische Ischämie",
    ],
    therapie: [
      "Rauchstopp, Gehtraining, Statin, ASS oder Clopidogrel",
      "Kritische Ischämie: rasch revaskularisieren, sonst Amputation",
    ],
    wichtig: [
      "Plötzlich kalt, blass, pulslos: akuter Verschluss, Heparin und sofort in die Gefäßchirurgie",
    ],
  },
  { name: "Raynaud-Syndrom",
    faelle: ["raynaud"],
    quellen: ["msd/professional/cardiovascular-disorders/peripheral-arterial-disorders/raynaud-syndrome"],
    erkennen: [
      "Primär (80 bis 90 %): Beginn unter 40, symmetrisch, keine Nekrosen, ANA negativ",
      "Sekundär: Beginn über 40, asymmetrisch, Ulzera. ANA und Kapillarmikroskopie",
    ],
    therapie: [
      "Wärme, Rauchstopp, Amlodipin oder Nifedipin",
    ],
    wichtig: [
      "Mit auffälligen Nagelfalzkapillaren und ANA auf systemische Sklerose achten",
    ],
  },
  { name: "Kardiales Lungenödem",
    faelle: ["lungenoedem"],
    quellen: ["msd/professional/cardiovascular-disorders/heart-failure/pulmonary-edema"],
    erkennen: [
      "Rasselgeräusche, Röntgen, NT-proBNP. EKG und Troponin zur Ursache",
    ],
    therapie: [
      "Oberkörper hoch, Sauerstoff, nichtinvasive Beatmung",
      "Furosemid intravenös, Nitrat bei hohem Blutdruck, Inotropika im Schock",
    ],
    wichtig: [
      "Ursache gleich mitbehandeln: Infarkt, Rhythmus, Blutdruckkrise, Klappe",
    ],
  },
  { name: "Fallot-Tetralogie",
    faelle: ["fallot-tetralogie"],
    quellen: ["msd/professional/pediatrics/congenital-cardiovascular-anomalies/tetralogy-of-fallot"],
    erkennen: [
      "Echo: Ventrikelseptumdefekt, Pulmonalstenose, reitende Aorta, rechtsventrikuläre Hypertrophie",
    ],
    therapie: [
      "Korrektur meist mit 2 bis 6 Monaten",
    ],
    wichtig: [
      "Blauer Anfall: Knie an die Brust, Sauerstoff, Volumen, Morphin, Phenylephrin, Betablocker",
    ],
  },
  { name: "Transposition der großen Arterien",
    faelle: ["transposition"],
    quellen: ["msd/professional/pediatrics/congenital-cardiovascular-anomalies/transposition-of-the-great-arteries-tga"],
    erkennen: [
      "Zyanose kurz nach der Geburt, die auf Sauerstoff nicht anspricht. Echo beweist",
    ],
    therapie: [
      "Sofort Prostaglandin E1, wenn nötig Ballonseptostomie nach Rashkind",
      "Arterielle Switch-Operation möglichst in der ersten Lebenswoche",
    ],
  },
  { name: "ARDS",
    faelle: ["ards"],
    quellen: ["msd/professional/critical-care-medicine/respiratory-failure-and-mechanical-ventilation/acute-hypoxemic-respiratory-failure-ahrf-ards"],
    erkennen: [
      "Berlin-Kriterien: Beginn innerhalb von 1 Woche, beidseitige Verschattungen, nicht durch das Herz erklärt",
      "PaO2/FiO2 bei PEEP ab 5: leicht über 200 bis 300, mittel über 100 bis 200, schwer bis 100 mmHg",
    ],
    therapie: [
      "Tidalvolumen 6 ml pro kg ideales Gewicht, Plateaudruck unter 30 cm H2O",
      "Mittel bis schwer: Bauchlage mindestens 12, besser 16 Stunden am Tag",
      "Letzte Stufe: ECMO",
    ],
  },
  { name: "Idiopathische pulmonale Fibrose",
    faelle: ["lungenfibrose"],
    quellen: ["msd/professional/pulmonary-disorders/interstitial-lung-diseases/idiopathic-pulmonary-fibrosis"],
    erkennen: [
      "HRCT mit UIP-Muster: Honigwaben, Traktionsbronchiektasen, netzige Zeichnung an Pleura und Basis",
      "Restriktion, niedrige Diffusionskapazität, Rheumaserologie zum Ausschluss",
    ],
    therapie: [
      "Nintedanib oder Pirfenidon, Leberwerte kontrollieren. Sauerstoff, Reha, früh an Transplantation denken",
    ],
    wichtig: [
      "Milchglas und Rundherde sprechen gegen IPF",
    ],
  },
  { name: "Silikose",
    faelle: ["silikose", "staublunge"],
    quellen: ["msd/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/silicosis"],
    erkennen: [
      "Staub bei der Arbeit plus Knötchen in den Oberfeldern, verkalkte Hiluslymphknoten (Eierschale)",
    ],
    therapie: [
      "Kein Staub mehr, sonst nur unterstützend. Berufskrankheit melden",
    ],
    wichtig: [
      "Hohes Risiko für Tuberkulose (testen und latente Infektion behandeln) und Lungenkrebs",
    ],
  },
  { name: "Asbestose",
    faelle: ["asbestkoerperchen"],
    quellen: ["msd/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/asbestosis"],
    erkennen: [
      "Exposition vor Jahrzehnten, HRCT mit Fibrose an der Basis, Pleuraplaques, Restriktion",
    ],
    therapie: [
      "Unterstützend, Rauchstopp, Impfungen. Berufskrankheit melden",
    ],
    wichtig: [
      "Asbest und Rauchen vervielfachen das Lungenkrebsrisiko. Dazu Mesotheliom",
    ],
  },
  { name: "Pleuraerguss",
    faelle: ["pleuraerguss"],
    quellen: ["msd/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pleural-effusion"],
    erkennen: [
      "Light-Kriterien, eines reicht für Exsudat: Eiweiß Erguss/Serum ab 0,5, LDH Erguss/Serum ab 0,6, LDH ab zwei Drittel der oberen Norm",
      "Transsudat: Herz, Leber, Niere. Exsudat: Pneumonie, Tumor, Tuberkulose, Embolie",
    ],
    therapie: [
      "Punktieren und Ursache behandeln, pro Sitzung etwa 1 bis 1,5 Liter",
      "pH unter 7,20, Glukose unter 60 mg/dl, Eiter oder Keime: Drainage",
    ],
  },
  { name: "Bronchiektasen",
    faelle: ["bronchiektasen"],
    quellen: ["msd/professional/pulmonary-disorders/bronchiectasis-and-atelectasis/bronchiectasis"],
    erkennen: [
      "HRCT: Bronchus weiter als die Arterie daneben (Siegelring)",
      "Ursache suchen: Mukoviszidose, Immundefekt, ABPA, Kartagener, alte Infektion",
    ],
    therapie: [
      "Sekret mobilisieren, inhalieren, Impfungen, bei vielen Schüben Makrolid",
      "Schub: Antibiotikum nach Kultur, meist 14 Tage",
    ],
    wichtig: [
      "Starke Blutung: Embolisation der Bronchialarterie",
    ],
  },
  { name: "Lungenabszess",
    faelle: ["lungenabszess"],
    quellen: ["msd/professional/pulmonary-disorders/lung-abscess/lung-abscess"],
    erkennen: [
      "Höhle mit Spiegel in Röntgen oder CT, oft nach Aspiration. Kulturen, Tuberkulose und Tumor ausschließen",
    ],
    therapie: [
      "Ampicillin/Sulbactam 3 bis 6 Wochen oder länger",
      "Kein Erfolg nach 7 bis 10 Tagen: Drainage",
    ],
  },
  { name: "Akute Appendizitis",
    faelle: ["appendizitis-ct"],
    quellen: ["msd/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/appendicitis"],
    erkennen: [
      "McBurney, Rovsing, Psoaszeichen. Normale Leukozyten schließen nichts aus",
      "Sonographie zuerst, CT wenn unklar",
    ],
    therapie: [
      "Laparoskopische Appendektomie, vorher Antibiotikum",
      "Nur Antibiotika geht bei unkompliziertem Verlauf, Rückfall aber häufig, vor allem mit Kotstein",
    ],
  },
  { name: "Mechanischer Ileus",
    faelle: ["duenndarmileus", "sigmavolvulus"],
    quellen: ["msd/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/intestinal-obstruction"],
    erkennen: [
      "Erbrechen, Blähung, kein Stuhl. Röntgen mit Spiegeln, besser CT mit Ursache und Höhe",
    ],
    therapie: [
      "Magensonde, Flüssigkeit, Elektrolyte. Inkomplett: oft konservativ (etwa 85 %)",
      "Komplett oder Ischämie: operieren",
      "Sigmavolvulus: endoskopisch entlasten, dann Resektion, sonst kommt er wieder",
    ],
    wichtig: [
      "Dauerschmerz, Laktat, Fieber, Gas in der Wand: Strangulation",
    ],
  },
  { name: "Bauchwandhernie",
    faelle: ["leistenhernie", "nabelhernie", "narbenhernie"],
    quellen: ["msd/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/hernias-of-the-abdominal-wall"],
    erkennen: [
      "Klinisch im Stehen mit Pressen, sonst Sonographie",
    ],
    therapie: [
      "Operation mit Netz. Mann ohne Beschwerden mit Leistenhernie: Beobachten erlaubt. Schenkelhernie immer operieren",
      "Nabelhernie beim Kleinkind: schließt sich meist von allein",
    ],
    wichtig: [
      "Nicht reponibel und schmerzhaft: Inkarzeration, sofort operieren",
    ],
  },
  { name: "Ischämische Kolitis",
    faelle: ["ischaemische-kolitis"],
    quellen: ["msd/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/ischemic-colitis"],
    erkennen: [
      "Plötzlicher Schmerz links, dann blutiger Durchfall. CT und Koloskopie, meist linke Flexur",
    ],
    therapie: [
      "Flüssigkeit, Nahrungspause, Antibiotika. Operation nur bei Wandnekrose",
    ],
  },
  { name: "Achalasie",
    faelle: ["achalasie"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/achalasia"],
    erkennen: [
      "Hochauflösende Manometrie beweist. Vorher Endoskopie, um ein Karzinom auszuschließen",
    ],
    therapie: [
      "Pneumatische Dilatation, Heller-Myotomie oder POEM. Botulinumtoxin bei hohem Operationsrisiko",
    ],
    wichtig: [
      "Leicht erhöhtes Risiko für ein Plattenepithelkarzinom",
    ],
  },
  { name: "Divertikulose und Divertikulitis",
    faelle: ["kolondivertikel"],
    quellen: ["msd/professional/gastrointestinal-disorders/diverticular-disease/colonic-diverticulitis"],
    erkennen: [
      "Divertikulitis: Schmerz links unten, CRP, Sonographie oder CT",
    ],
    therapie: [
      "Unkompliziert und sonst gesund: meist ohne Antibiotikum",
      "Kompliziert: Antibiotika, Abszess ab 3 bis 4 cm drainieren. Freie Perforation: operieren",
    ],
    wichtig: [
      "Koloskopie 6 bis 8 Wochen nach komplizierter Divertikulitis, nie im akuten Schub",
    ],
  },
  { name: "Familiäre adenomatöse Polyposis",
    faelle: ["fap"],
    quellen: ["msd/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/familial-adenomatous-polyposis"],
    erkennen: [
      "Mehr als 100 Adenome im Kolon (10 bis 99: attenuierte Form), APC-Gentest",
    ],
    therapie: [
      "Proktokolektomie, meist um das 20. Lebensjahr",
      "Verwandte ab 10 bis 12 Jahren jährlich spiegeln, Magen und Duodenum ab 25 bis 30",
    ],
    wichtig: [
      "Danach am häufigsten: Duodenalkarzinom und Desmoide",
    ],
  },
  { name: "Morbus Whipple",
    faelle: ["whipple"],
    quellen: ["msd/professional/gastrointestinal-disorders/malabsorption-syndromes/whipple-disease"],
    erkennen: [
      "Duodenalbiopsie mit PAS-positiven Makrophagen, bestätigen mit PCR. Immer auch den Liquor testen",
    ],
    therapie: [
      "Ceftriaxon oder Penicillin G intravenös für 2 bis 4 Wochen",
      "Dann etwa ein Jahr Cotrimoxazol, oder Doxycyclin plus Hydroxychloroquin",
    ],
    wichtig: [
      "Gelenkschmerzen gehen dem Durchfall um Jahre voraus. TNF-Blocker verschlimmern",
    ],
  },
  { name: "Hämorrhoiden",
    faelle: ["haemorrhoiden"],
    quellen: ["msd/professional/gastrointestinal-disorders/anorectal-disorders/hemorrhoids"],
    erkennen: [
      "I: nur im Proktoskop. II: tritt beim Pressen aus und geht zurück. III: muss zurückgeschoben werden. IV: bleibt draußen",
    ],
    therapie: [
      "Ballaststoffe für alle. I: Sklerosierung. II: Gummibandligatur. III und IV: Operation",
    ],
    wichtig: [
      "Blut im Stuhl nie einfach auf Hämorrhoiden schieben: Koloskopie",
    ],
  },
  { name: "Analfissur",
    faelle: ["analfissur"],
    quellen: ["msd/professional/gastrointestinal-disorders/anorectal-disorders/anal-fissure"],
    erkennen: [
      "Blickdiagnose, fast immer hinten in der Mitte",
    ],
    therapie: [
      "Weicher Stuhl, Diltiazem- oder Nitratsalbe, dann Botulinumtoxin oder Fissurektomie",
    ],
    wichtig: [
      "Seitlich gelegen: Morbus Crohn, HIV, Syphilis, Tuberkulose, Karzinom",
    ],
  },
  { name: "Perianalabszess",
    faelle: ["perianalabszess"],
    quellen: ["msd/professional/gastrointestinal-disorders/anorectal-disorders/anorectal-abscess"],
    erkennen: [
      "Klinisch, tiefe Abszesse mit MRT, notfalls Untersuchung in Narkose",
    ],
    therapie: [
      "Sofort eröffnen. Antibiotikum nur bei Fieber, Diabetes oder Immunschwäche",
    ],
    wichtig: [
      "Oft bleibt eine Fistel. Immer wieder: an Morbus Crohn denken",
    ],
  },
  { name: "Ösophaguskarzinom",
    faelle: ["oesophaguskarzinom"],
    quellen: ["msd/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/esophageal-cancer"],
    erkennen: [
      "Endoskopie mit Biopsie, Endosonographie, CT, PET/CT",
    ],
    therapie: [
      "Tis und T1a: endoskopische Resektion. T1b: Operation",
      "Ab T2 oder mit Lymphknoten: Radiochemotherapie oder Chemotherapie, dann Operation",
      "Metastasiert: Chemotherapie mit Immuntherapie, Stent",
    ],
    wichtig: [
      "Plattenepithel: Alkohol und Rauchen. Adenokarzinom: Reflux, Barrett, Übergewicht",
    ],
  },
  { name: "Hepatozelluläres Karzinom",
    faelle: ["hcc-makro"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/liver-masses-and-granulomas/hepatocellular-carcinoma"],
    erkennen: [
      "Bei Zirrhose reicht das Bild: arteriell hell, später Auswaschen. Sonst Biopsie",
    ],
    therapie: [
      "Mailand-Kriterien für die Transplantation: ein Herd bis 5 cm oder bis zu 3 Herde bis 3 cm, keine Gefäßinvasion",
      "Sonst Resektion, Ablation, TACE, systemisch Atezolizumab plus Bevacizumab",
    ],
    wichtig: [
      "Zirrhose: alle 6 Monate Sonographie, dazu AFP",
    ],
  },
  { name: "Gutartige Leberherde",
    faelle: ["leberhaemangiom", "fnh"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/liver-masses-and-granulomas/benign-liver-tumors"],
    erkennen: [
      "Hämangiom: Kontrast füllt vom Rand zur Mitte. FNH: zentrale Narbe, Radspeichen",
      "Adenom: Frau mit Pille, MRT mit leberspezifischem Kontrastmittel",
    ],
    therapie: [
      "Hämangiom und FNH: in Ruhe lassen, wenn sie keine Beschwerden machen",
      "Adenom: Pille absetzen, Resektion über 5 cm und immer beim Mann",
    ],
  },
  { name: "Primär biliäre Cholangitis",
    faelle: ["ama"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/fibrosis-and-cirrhosis/primary-biliary-cholangitis-pbc"],
    erkennen: [
      "Zwei von drei: erhöhte alkalische Phosphatase, AMA (M2), typische Histologie",
    ],
    therapie: [
      "Ursodeoxycholsäure 13 bis 15 mg pro kg am Tag, lebenslang",
      "Reicht nicht: Bezafibrat, Elafibranor oder Seladelpar",
    ],
    wichtig: [
      "Osteoporose, Juckreiz und Schilddrüse mitbedenken",
    ],
  },
  { name: "Aszites",
    faelle: ["aszites-sono", "caput-medusae"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/ascites"],
    erkennen: [
      "Jeden neuen Aszites punktieren. Albumin Serum minus Aszites ab 1,1 g/dl: portale Hypertension",
      "Neutrophile über 250 pro µl: spontan bakterielle Peritonitis",
    ],
    therapie: [
      "Spironolacton plus Furosemid, wenig Salz, Gewicht etwa 0,5 kg am Tag senken",
      "Über 5 Liter Punktion: 6 bis 8 g Albumin pro Liter",
      "Peritonitis: Ceftriaxon plus Albumin",
    ],
  },
  { name: "Choledocholithiasis und Cholangitis",
    faelle: ["choledocholithiasis"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/choledocholithiasis-and-cholangitis"],
    erkennen: [
      "Gallengang über 6 mm (nach Cholezystektomie über 10 mm), Cholestasewerte. Unklar: Endosonographie oder MRCP",
    ],
    therapie: [
      "ERCP mit Papillotomie und Steinentfernung, danach Cholezystektomie",
    ],
    wichtig: [
      "Charcot: Schmerz, Fieber, Ikterus. Mit Verwirrtheit und Schock (Reynolds): sofort drainieren",
    ],
  },
  { name: "Morbus Wilson",
    faelle: ["kayser-fleischer", "sonnenblumenkatarakt"],
    quellen: ["msd/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease"],
    erkennen: [
      "Coeruloplasmin unter 20 mg/dl, Kupfer im 24-Stunden-Urin über 100 µg, Spaltlampe, Gentest ATP7B",
    ],
    therapie: [
      "Lebenslang Trientin oder Penicillamin, zur Erhaltung auch Zink. Geschwister testen",
    ],
    wichtig: [
      "Akutes Leberversagen mit Coombs-negativer Hämolyse: transplantieren",
    ],
  },
  { name: "Steatotische Lebererkrankung (MASLD)",
    faelle: ["fettleber"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/metabolic-dysfunction-associated-steatotic-liver-disease-masld"],
    erkennen: [
      "Leberverfettung plus ein kardiometabolischer Risikofaktor, wenig Alkohol",
      "FIB-4 unter 1,3: Fibrose unwahrscheinlich. Darüber Elastographie (über 65 Jahre Grenze 2,0)",
    ],
    therapie: [
      "Abnehmen, bewegen, Diabetes und Fette behandeln",
      "Fibrose F2 bis F3: Resmetirom oder Semaglutid",
    ],
  },
  { name: "IgA-Nephropathie",
    faelle: ["iga-nephropathie"],
    quellen: ["msd/professional/genitourinary-disorders/glomerular-disorders/immunoglobulin-a-nephropathy"],
    erkennen: [
      "Blut im Urin kurz nach einem Atemwegsinfekt. Biopsie: IgA im Mesangium",
    ],
    therapie: [
      "ACE-Hemmer oder Sartan, SGLT2-Hemmer. Hohes Risiko: Sparsentan, Glukokortikoide",
    ],
    wichtig: [
      "Schlecht: Proteinurie über 1 g am Tag, hohes Kreatinin, Hypertonie",
    ],
  },
  { name: "Membranöse Glomerulonephritis",
    faelle: ["membranoese-gn"],
    quellen: ["msd/professional/genitourinary-disorders/glomerular-disorders/membranous-nephropathy"],
    erkennen: [
      "Nephrotisches Syndrom. PLA2R-Antikörper positiv: primäre Form",
      "PLA2R negativ: Tumor, Hepatitis B, Lupus und Medikamente suchen",
    ],
    therapie: [
      "ACE-Hemmer, Diuretika. Hohes Risiko: Rituximab",
    ],
    wichtig: [
      "Nierenvenenthrombose und Lungenembolie bei niedrigem Albumin",
    ],
  },
  { name: "Fokal-segmentale Glomerulosklerose",
    faelle: ["fsgs"],
    quellen: ["msd/professional/genitourinary-disorders/glomerular-disorders/focal-segmental-glomerulosclerosis"],
    erkennen: [
      "Biopsie mit Elektronenmikroskopie. Sekundär: HIV, Heroin, Übergewicht, zu wenig Nephrone",
    ],
    therapie: [
      "ACE-Hemmer oder Sartan. Primär: Prednisolon, dann Calcineurininhibitor",
    ],
  },
  { name: "Rapid-progressive Glomerulonephritis",
    faelle: ["rpgn-halbmond"],
    quellen: ["msd/professional/genitourinary-disorders/glomerular-disorders/rapidly-progressive-glomerulonephritis-rpgn"],
    erkennen: [
      "Kreatinin steigt in Tagen bis Wochen, Akanthozyten im Urin. Halbmonde in über der Hälfte der Glomeruli",
      "Immunfluoreszenz: linear (Anti-GBM), körnig (Immunkomplexe), leer (ANCA)",
    ],
    therapie: [
      "Sofort Glukokortikoide plus Rituximab oder Cyclophosphamid",
      "Anti-GBM: zusätzlich Plasmaaustausch",
    ],
    wichtig: [
      "Bluthusten dazu: pulmorenales Syndrom, Notfall",
    ],
  },
  { name: "Nierenzellkarzinom",
    faelle: ["klarzelliges-nzk", "nierenzellkarzinom-sono", "onkozytom"],
    quellen: ["msd/professional/genitourinary-disorders/genitourinary-cancer/renal-cell-carcinoma"],
    erkennen: [
      "Anreichernder Tumor in CT oder MRT. Biopsie nur, wenn sie die Therapie ändert",
    ],
    therapie: [
      "Lokal: Teilresektion, wenn möglich. Klein und alt: beobachten oder Ablation",
      "Metastasiert: Checkpointhemmer kombiniert mit Tyrosinkinasehemmer oder zwei Checkpointhemmer",
    ],
    wichtig: [
      "Paraneoplasien bei etwa 20 %: Hyperkalzämie, Polyglobulie, Stauffer-Syndrom",
    ],
  },
  { name: "Harnblasenkarzinom",
    faelle: ["harnblasenkarzinom"],
    quellen: ["msd/professional/genitourinary-disorders/genitourinary-cancer/bladder-cancer"],
    erkennen: [
      "Schmerzlose Makrohämaturie. Zystoskopie, Zytologie, CT-Urographie",
    ],
    therapie: [
      "Nicht muskelinvasiv: Resektion durch die Harnröhre, Instillation, bei Carcinoma in situ BCG",
      "Muskelinvasiv: Cisplatin-Chemotherapie, dann Zystektomie, oder Radiochemotherapie",
    ],
    wichtig: [
      "Rauchen ist die häufigste Ursache",
    ],
  },
  { name: "Hodentorsion",
    faelle: ["hodentorsion-sono"],
    quellen: ["msd/professional/genitourinary-disorders/penile-and-scrotal-disorders/testicular-torsion"],
    erkennen: [
      "Plötzlicher Schmerz, Hoden steht hoch, Kremasterreflex fehlt. Doppler nur, wenn er nichts verzögert",
    ],
    therapie: [
      "Sofort freilegen und beide Hoden fixieren",
    ],
    wichtig: [
      "Bis 6 bis 8 Stunden sind 80 bis 100 % zu retten, nach 12 Stunden kaum noch",
    ],
  },
  { name: "Epididymitis",
    faelle: ["epididymitis-sono"],
    quellen: ["msd/professional/genitourinary-disorders/penile-and-scrotal-disorders/epididymitis"],
    erkennen: [
      "Beginn über Tage, Fieber, Doppler mit starker Durchblutung. Urin, Abstrich auf Chlamydien und Gonokokken",
    ],
    therapie: [
      "Unter 35: Ceftriaxon plus Doxycyclin. Darüber: Levofloxacin",
      "Hochlagern, kühlen",
    ],
    wichtig: [
      "Beim Jungen ist es bis zum Beweis des Gegenteils eine Torsion",
    ],
  },
  { name: "Benignes Prostatasyndrom",
    faelle: ["bph-makro"],
    quellen: ["msd/professional/genitourinary-disorders/benign-prostate-disease/benign-prostatic-hyperplasia-bph"],
    erkennen: [
      "IPSS-Fragebogen, Tastbefund, Urin, PSA, Uroflow, Restharn",
    ],
    therapie: [
      "Alphablocker (schnell), 5-Alpha-Reduktasehemmer (große Prostata, Wirkung nach Monaten)",
      "Operation bei Harnverhalt, Steinen, Infekten, Nierenstau: TURP oder Laser",
    ],
    wichtig: [
      "5-Alpha-Reduktasehemmer halbieren das PSA",
    ],
  },
  { name: "Mammakarzinom",
    faelle: ["mammakarzinom-sono", "lobulaeres-karzinom", "dcis", "paget-mamille", "sentinel-szintigraphie"],
    quellen: ["msd/professional/gynecology-and-obstetrics/breast-disorders/breast-cancer"],
    erkennen: [
      "Mammographie, Sonographie, Stanzbiopsie mit ER, PR, HER2 und Ki-67",
      "Tastbarer Knoten: biopsieren, auch wenn die Bilder unauffällig sind",
    ],
    therapie: [
      "Brusterhaltend operieren plus Bestrahlung oder Mastektomie, Wächterlymphknoten",
      "Hormonabhängig: Tamoxifen oder Aromatasehemmer. HER2: Trastuzumab. Triple-negativ: Chemotherapie, oft mit Pembrolizumab",
      "DCIS: mit freiem Rand entfernen, meist bestrahlen",
    ],
    wichtig: [
      "Einseitiges Ekzem der Mamille: Morbus Paget, biopsieren und nach Karzinom suchen",
    ],
  },
  { name: "Uterusmyom",
    faelle: ["uterusmyom", "uterusmyom-makro"],
    quellen: ["msd/professional/gynecology-and-obstetrics/uterine-fibroids/uterine-fibroids"],
    erkennen: [
      "Transvaginale Sonographie, bei Zweifel MRT",
    ],
    therapie: [
      "Ohne Beschwerden: keine. Blutung: Gestagene, Tranexamsäure, GnRH-Antagonist",
      "Kinderwunsch: Myomektomie. Sonst Embolisation oder Hysterektomie",
    ],
    wichtig: [
      "Wachstum nach der Menopause: Sarkom ausschließen, nicht zerstückeln",
    ],
  },
  { name: "Endometriose",
    faelle: ["endometriom"],
    quellen: ["msd/professional/gynecology-and-obstetrics/endometriosis/endometriosis"],
    erkennen: [
      "Dysmenorrhö, Dyspareunie, Kinderlosigkeit. Sonographie oder MRT, Laparoskopie bei Zweifel. CA-125 hilft nicht",
    ],
    therapie: [
      "NSAR plus Gestagen (Dienogest) oder Pille ohne Pause",
      "Endometriom und tiefe Herde laparoskopisch entfernen, wenn Hormone nicht reichen",
    ],
  },
  { name: "Gutartige Ovarialtumoren",
    faelle: ["haemorrhagische-ovarialzyste", "dermoid-ovar", "teratom-makro"],
    quellen: ["msd/professional/gynecology-and-obstetrics/benign-gynecologic-lesions/benign-ovarian-masses"],
    erkennen: [
      "Transvaginale Sonographie, bei Schmerz Schwangerschaftstest",
    ],
    therapie: [
      "Einfache Zyste vor der Menopause: unter 5 cm meist Rückbildung, 5 bis 8 cm nach 6 bis 8 Wochen kontrollieren",
      "Dermoid: Zyste ausschälen, Ovar erhalten",
    ],
    wichtig: [
      "Plötzlicher starker Schmerz ab etwa 4 cm: Torsion, sofort operieren",
    ],
  },
  { name: "Bakterielle Vaginose",
    faelle: ["clue-cells"],
    quellen: ["msd/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/bacterial-vaginosis-bv", "sti"],
    erkennen: [
      "Amsel, drei von vier: dünner grauer Fluor, pH über 4,5, Fischgeruch mit Kalilauge, über 20 % Clue Cells",
    ],
    therapie: [
      "Metronidazol 500 mg zweimal täglich für 7 Tage, oder vaginal Metronidazol oder Clindamycin",
    ],
    wichtig: [
      "In der Schwangerschaft mit Frühgeburt verbunden",
    ],
  },
  { name: "Meningeom",
    faelle: ["meningeom", "psammomkoerper"],
    quellen: ["msd/professional/neurologic-disorders/intracranial-and-spinal-tumors/meningiomas"],
    erkennen: [
      "MRT: der Dura breit aufsitzend, kräftige Anreicherung, Dura-Schwänzchen",
    ],
    therapie: [
      "Klein ohne Beschwerden: kontrollieren. Sonst operieren, Rest oder Rückfall bestrahlen",
    ],
  },
  { name: "Normaldruckhydrozephalus",
    faelle: ["normaldruckhydrozephalus"],
    quellen: ["msd/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus"],
    erkennen: [
      "Hakim-Trias: Gangstörung, Inkontinenz, Demenz. Weite Ventrikel",
      "Probepunktion von 30 bis 50 ml Liquor: Gang vorher und nachher filmen",
    ],
    therapie: [
      "Ventrikuloperitonealer Shunt",
    ],
  },
  { name: "Creutzfeldt-Jakob-Krankheit",
    faelle: ["creutzfeldt-jakob"],
    quellen: ["msd/professional/neurologic-disorders/prion-diseases/creutzfeldt-jakob-disease-cjd"],
    erkennen: [
      "Schnelle Demenz, Myoklonien, Ataxie. Diffusions-MRT: Rinde und Basalganglien hell",
      "RT-QuIC im Liquor (Spezifität etwa 99 %), EEG mit periodischen Komplexen erst spät",
    ],
    therapie: [
      "Nur lindernd. Meldepflicht",
    ],
    wichtig: [
      "Normale Sterilisation reicht nicht, Formalin auch nicht",
    ],
  },
  { name: "Chorea Huntington",
    faelle: ["chorea-huntington"],
    quellen: ["msd/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease"],
    erkennen: [
      "Gentest: ab 40 CAG-Wiederholungen bricht die Krankheit aus",
    ],
    therapie: [
      "Chorea: Tiaprid oder Tetrabenazin. Psyche und Ernährung mitbehandeln",
    ],
    wichtig: [
      "Angehörige nur nach genetischer Beratung testen, Kinder nicht",
    ],
  },
  { name: "Progressive supranukleäre Blickparese",
    faelle: ["psp"],
    quellen: ["msd/professional/neurologic-disorders/movement-and-cerebellar-disorders/progressive-supranuclear-palsy-psp"],
    erkennen: [
      "Frühe Stürze nach hinten, Blick nach unten gestört. MRT: Kolibri-Zeichen",
    ],
    therapie: [
      "Levodopa versuchen, wirkt kaum. Physiotherapie, Schlucktraining",
    ],
  },
  { name: "Multisystematrophie",
    faelle: ["multisystematrophie"],
    quellen: ["msd/professional/neurologic-disorders/autonomic-nervous-system/multiple-system-atrophy-msa"],
    erkennen: [
      "Autonome Störung (Blutdruckabfall, Harnverhalt) plus Parkinson oder Ataxie. MRT: Kreuz im Pons",
    ],
    therapie: [
      "Midodrin, Fludrocortison, Kompressionsstrümpfe. Levodopa hilft wenig",
    ],
  },
  { name: "Horner-Syndrom",
    faelle: ["horner-syndrom"],
    quellen: ["msd/professional/neurologic-disorders/autonomic-nervous-system/horner-syndrome"],
    erkennen: [
      "Miosis, Ptosis, scheinbarer Enophthalmus. Apraclonidin-Tropfen: enge Pupille wird weit",
      "Dann Bildgebung vom Kopf bis zur Lungenspitze",
    ],
    wichtig: [
      "Mit Hals- oder Kopfschmerz: Karotisdissektion, sofort Angiographie. Mit Armschmerz: Pancoast-Tumor",
    ],
  },
  { name: "Progressive multifokale Leukenzephalopathie",
    faelle: ["pml"],
    quellen: ["msd/professional/neurologic-disorders/brain-infections/progressive-multifocal-leukoencephalopathy-pml"],
    erkennen: [
      "MRT: Herde im Marklager ohne Schwellung und Anreicherung. JC-Virus-PCR im Liquor",
    ],
    therapie: [
      "Immunabwehr wiederherstellen: HIV behandeln, Natalizumab absetzen (Plasmaaustausch)",
    ],
    wichtig: [
      "Danach kann ein Immunrekonstitutionssyndrom auftreten",
    ],
  },
  { name: "Syringomyelie",
    faelle: ["syringomyelie", "chiari-malformation"],
    quellen: ["msd/professional/neurologic-disorders/spinal-cord-disorders/syrinx-of-the-spinal-cord-or-brain-stem"],
    erkennen: [
      "Schmerz und Temperatur fehlen wie ein Umhang, Berührung bleibt. MRT von Kopf und Rückenmark",
    ],
    therapie: [
      "Ursache operieren, bei Chiari-Malformation den Übergang zum Hinterkopf entlasten",
    ],
  },
  { name: "Transverse Myelitis",
    faelle: ["myelitis-transversa"],
    quellen: ["msd/professional/neurologic-disorders/spinal-cord-disorders/acute-transverse-myelitis", "ms"],
    erkennen: [
      "Zuerst Kompression per MRT ausschließen. Liquor, Aquaporin-4- und MOG-Antikörper",
    ],
    therapie: [
      "Methylprednisolon hoch dosiert für 3 bis 5 Tage, sonst Plasmaaustausch",
    ],
    wichtig: [
      "Über 3 Wirbelhöhen lang: Neuromyelitis optica",
    ],
  },
  { name: "Zervikale Myelopathie",
    faelle: ["zervikale-myelopathie"],
    quellen: ["msd/professional/neurologic-disorders/spinal-cord-disorders/cervical-spondylosis-and-spondylotic-cervical-myelopathy"],
    erkennen: [
      "Ungeschickte Hände, spastischer Gang, gesteigerte Reflexe. MRT",
    ],
    therapie: [
      "Mit Ausfällen: operativ entlasten. Nur Wurzelschmerz: konservativ",
    ],
  },
  { name: "Akuter Winkelblock",
    faelle: ["winkelblockglaukom"],
    quellen: ["msd/professional/eye-disorders/glaucoma/angle-closure-glaucoma"],
    erkennen: [
      "Rotes, steinhartes Auge, weite starre Pupille, Halos, Erbrechen. Augendruck meist 40 bis 80 mmHg",
    ],
    therapie: [
      "Acetazolamid intravenös, Tropfen mit Timolol, Brimonidin und Pilocarpin, Mannitol",
      "Laser-Iridotomie an beiden Augen, sobald die Hornhaut klar ist",
    ],
    wichtig: [
      "Wird leicht mit Migräne oder Magen-Darm-Infekt verwechselt",
    ],
  },
  { name: "Netzhautablösung",
    faelle: ["netzhautabloesung"],
    quellen: ["msd/professional/eye-disorders/retinal-disorders/retinal-detachment"],
    erkennen: [
      "Blitze, Rußregen, dann Schatten. Fundus in Mydriasis, bei trübem Blick Ultraschall",
    ],
    therapie: [
      "Riss: Laser oder Kälte. Ablösung: Vitrektomie oder eindellende Operation",
    ],
    wichtig: [
      "Noch am selben Tag zum Augenarzt, bevor die Makula abhebt",
    ],
  },
  { name: "Retinitis pigmentosa",
    faelle: ["retinitis-pigmentosa"],
    quellen: ["msd/professional/eye-disorders/retinal-disorders/retinitis-pigmentosa"],
    erkennen: [
      "Nachtblindheit, Röhrengesichtsfeld, Knochenbälkchen im Fundus, erloschenes Elektroretinogramm, Gentest",
    ],
    therapie: [
      "Gentherapie nur bei RPE65-Mutation, sonst Hilfsmittel, Makulaödem behandeln",
    ],
    wichtig: [
      "Mit Schwerhörigkeit: Usher-Syndrom",
    ],
  },
  { name: "Hypertensive Retinopathie",
    faelle: ["hypertensive-retinopathie"],
    quellen: ["msd/professional/eye-disorders/retinal-disorders/hypertensive-retinopathy"],
    erkennen: [
      "Enge Arteriolen, Kreuzungszeichen, dann Blutungen, Cotton-Wool-Herde, Papillenödem",
    ],
    therapie: [
      "Blutdruck einstellen",
    ],
    wichtig: [
      "Blutungen oder Papillenödem bei sehr hohem Druck: hypertensiver Notfall",
    ],
  },
  { name: "Infektiöse Keratitis",
    faelle: ["hornhautulkus", "hypopyon", "akanthamoeben"],
    quellen: ["msd/professional/eye-disorders/corneal-disorders/corneal-ulcer"],
    erkennen: [
      "Fluoreszein, Spaltlampe, Abstrich und Kultur vor der Therapie",
    ],
    therapie: [
      "Sofort Fluorchinolon- oder verstärkte Antibiotikatropfen stündlich",
      "Akanthamöben: PHMB oder Chlorhexidin, oft über Monate",
    ],
    wichtig: [
      "Kontaktlinse plus starker Schmerz: Pseudomonas oder Akanthamöben. Nicht zukleben, Kortison nur durch den Augenarzt",
    ],
  },
  { name: "Keratokonus",
    faelle: ["keratokonus"],
    quellen: ["msd/professional/eye-disorders/corneal-disorders/keratoconus"],
    erkennen: [
      "Zunehmender irregulärer Astigmatismus, Hornhauttopographie",
    ],
    therapie: [
      "Formstabile Linsen, Crosslinking bei Fortschreiten, zuletzt Transplantation",
    ],
    wichtig: [
      "Augen nicht reiben",
    ],
  },
  { name: "Skleritis",
    faelle: ["skleritis"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/scleritis"],
    erkennen: [
      "Tiefer, bohrender Schmerz, violett. Phenylephrin blasst nicht ab (Episkleritis schon)",
      "Rheumatoide Arthritis und ANCA-Vaskulitis suchen",
    ],
    therapie: [
      "NSAR, dann Prednisolon, oft Immunsuppression",
    ],
  },
  { name: "Episkleritis",
    faelle: ["episkleritis"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/scleritis"],
    erkennen: [
      "Hellrot, kaum Schmerz, blasst nach Phenylephrin ab, Sehen normal",
    ],
    therapie: [
      "Heilt meist allein, Tränenersatz, NSAR",
    ],
  },
  { name: "Virale Konjunktivitis",
    faelle: ["virale-konjunktivitis", "adenovirus"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/viral-conjunctivitis"],
    erkennen: [
      "Wässrig, Follikel, Lymphknoten vor dem Ohr. Adenovirus-Schnelltest oder PCR",
    ],
    therapie: [
      "Kühlen, Tränenersatz. Keine Antibiotika",
    ],
    wichtig: [
      "Hoch ansteckend: Hände waschen, eigenes Handtuch. Epidemische Keratokonjunktivitis ist meldepflichtig",
    ],
  },
  { name: "Allergische Konjunktivitis",
    faelle: ["allergische-konjunktivitis"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/allergic-conjunctivitis"],
    erkennen: [
      "Juckreiz ist das Leitsymptom, beidseits, saisonal",
    ],
    therapie: [
      "Auslöser meiden, Tropfen mit Antihistaminikum oder Mastzellstabilisator",
    ],
  },
  { name: "Trachom",
    faelle: ["trachom"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/trachoma"],
    erkennen: [
      "Chlamydia trachomatis A bis C: Follikel am Oberlid, dann Narben und Trichiasis",
    ],
    therapie: [
      "Azithromycin oral einmalig. WHO-Strategie SAFE: Operation, Antibiotika, Gesicht waschen, Umwelt",
    ],
  },
  { name: "Hordeolum und Chalazion",
    faelle: ["hordeolum", "chalazion"],
    quellen: ["msd/professional/eye-disorders/eyelid-and-lacrimal-disorders/chalazion-and-hordeolum-stye"],
    erkennen: [
      "Hordeolum: schmerzhaft, eitrig. Chalazion: schmerzlos, chronisch",
    ],
    therapie: [
      "Warme Umschläge. Chalazion: Kortisoninjektion oder Schnitt von innen",
    ],
    wichtig: [
      "Kommt es immer an derselben Stelle wieder: Biopsie, Talgdrüsenkarzinom",
    ],
  },
  { name: "Blepharitis",
    faelle: ["blepharitis"],
    quellen: ["msd/professional/eye-disorders/eyelid-and-lacrimal-disorders/blepharitis"],
    erkennen: [
      "Krusten an den Wimpern, Brennen. Rosazea, seborrhoisches Ekzem und Demodex mitdenken",
    ],
    therapie: [
      "Täglich wärmen, massieren, reinigen. Antibiotikasalbe bei Geschwüren",
    ],
  },
  { name: "Dakryozystitis",
    faelle: ["dakryozystitis"],
    quellen: ["msd/professional/eye-disorders/eyelid-and-lacrimal-disorders/dacryocystitis"],
    erkennen: [
      "Rote Schwellung am inneren Augenwinkel, Eiter auf Druck",
    ],
    therapie: [
      "Antibiotikum gegen Staphylokokken, Abszess öffnen, später Dakryozystorhinostomie",
    ],
  },
  { name: "Katarakt",
    faelle: ["katarakt"],
    quellen: ["msd/professional/eye-disorders/cataract/cataract"],
    erkennen: [
      "Spaltlampe, Brückner-Test beim Säugling",
    ],
    therapie: [
      "Phakoemulsifikation mit Kunstlinse, wenn das Sehen stört",
    ],
    wichtig: [
      "Nach der Operation Schmerz und schlechtes Sehen: Endophthalmitis, Notfall",
    ],
  },
  { name: "Retinoblastom",
    faelle: ["retinoblastom"],
    quellen: ["msd/professional/pediatrics/pediatric-cancers/retinoblastoma"],
    erkennen: [
      "Weiße Pupille, Schielen, meist unter 2 Jahren. Fundus in Narkose, MRT. Keine Biopsie",
    ],
    therapie: [
      "Klein: Laser, Kälte, Chemotherapie, Brachytherapie. Groß: Auge entfernen",
    ],
    wichtig: [
      "RB1-Mutation: Geschwister untersuchen, später Osteosarkom möglich",
    ],
  },
  { name: "Neuroblastom",
    faelle: ["neuroblastom"],
    quellen: ["msd/professional/pediatrics/pediatric-cancers/neuroblastoma"],
    erkennen: [
      "Vanillin- und Homovanillinmandelsäure im Urin, MIBG-Szintigraphie, Biopsie mit MYCN",
    ],
    therapie: [
      "Niedriges Risiko: Operation oder beobachten",
      "Hohes Risiko: Chemotherapie, Operation, Stammzellen, Bestrahlung, Anti-GD2-Antikörper, Isotretinoin",
    ],
    wichtig: [
      "Brillenhämatom, Opsoklonus-Myoklonus",
    ],
  },
  { name: "Nephroblastom",
    faelle: ["wilms-tumor"],
    quellen: ["msd/professional/pediatrics/pediatric-cancers/wilms-tumor"],
    erkennen: [
      "Sichtbarer Bauchtumor beim gesunden Kleinkind. Sonographie, MRT, Lunge",
    ],
    therapie: [
      "In Europa erst Chemotherapie, dann Nephrektomie",
    ],
    wichtig: [
      "Nicht fest tasten und nicht biopsieren (Ruptur). Syndrome: WAGR, Denys-Drash, Beckwith-Wiedemann",
    ],
  },
  { name: "Medulloblastom",
    faelle: ["medulloblastom"],
    quellen: ["msd/professional/pediatrics/pediatric-cancers/medulloblastoma"],
    erkennen: [
      "Kind mit Morgenerbrechen und Ataxie. MRT von Kopf und Rückenmark, Molekulargruppe",
    ],
    therapie: [
      "Operation, Bestrahlung der ganzen Achse, Chemotherapie. Unter 3 Jahren Bestrahlung vermeiden",
    ],
  },
  { name: "Osteosarkom",
    faelle: ["osteosarkom"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/tumors-of-bones-and-joints/primary-malignant-bone-tumors"],
    erkennen: [
      "Jugendliche, Metaphyse am Knie. Codman-Dreieck, Spiculae. MRT, dann Biopsie im Sarkomzentrum",
    ],
    therapie: [
      "Chemotherapie, Operation, wieder Chemotherapie",
    ],
    wichtig: [
      "Knieschmerz in der Nacht beim Jugendlichen: röntgen",
    ],
  },
  { name: "Ewing-Sarkom",
    faelle: ["ewing-sarkom"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/tumors-of-bones-and-joints/primary-malignant-bone-tumors"],
    erkennen: [
      "10 bis 20 Jahre, Diaphyse, Zwiebelschalen, großer Weichteilanteil. EWSR1-Fusion t(11;22)",
    ],
    therapie: [
      "Chemotherapie plus Operation und/oder Bestrahlung",
    ],
    wichtig: [
      "Fieber und hohe Entzündungswerte: Verwechslung mit Osteomyelitis",
    ],
  },
  { name: "Chondrosarkom",
    faelle: ["chondrosarkom"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/tumors-of-bones-and-joints/primary-malignant-bone-tumors"],
    erkennen: [
      "Erwachsene, Becken und Schulter, popcornartiger Kalk",
    ],
    therapie: [
      "Weite Resektion. Chemotherapie und Bestrahlung wirken kaum",
    ],
  },
  { name: "Gutartige Knochentumoren",
    faelle: ["osteoidosteom", "riesenzelltumor", "enchondrom", "aneurysmatische-knochenzyste", "nof", "fibroese-dysplasie"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/tumors-of-bones-and-joints/benign-bone-tumors-and-cysts"],
    erkennen: [
      "Osteoidosteom: Nidus mit Sklerose, Nachtschmerz, ASS hilft. Therapie: Radiofrequenzablation",
      "Riesenzelltumor: Epiphyse, Lyse ohne Sklerose. Therapie: Kürettage, sonst Denosumab",
      "Enchondrom: Kalkpunkte im Mark. Ohne Schmerz nur kontrollieren",
      "Aneurysmatische Zyste: aufgetrieben, Spiegel im MRT. Therapie: Kürettage oder Sklerosierung",
      "Nichtossifizierendes Fibrom: traubig am Rand. Kein Eingriff, heilt von allein",
      "Fibröse Dysplasie: Milchglas. Bisphosphonat bei Schmerz, Operation bei Verformung",
    ],
  },
  { name: "Sprunggelenksfraktur",
    faelle: ["weber-b-fraktur", "maisonneuve"],
    quellen: ["msd/professional/injuries-poisoning/fractures/ankle-fractures"],
    erkennen: [
      "Ottawa-Regel: röntgen bei Druckschmerz an den hinteren 6 cm eines Knöchels oder wenn 4 Schritte nicht gehen",
      "Weber A unter, B auf Höhe, C über der Syndesmose",
    ],
    therapie: [
      "Stabil: Orthese. Instabil (Weber C, Innenband oder Syndesmose verletzt): Platte",
    ],
    wichtig: [
      "Innenknöchelschmerz ohne Fraktur: ganzen Unterschenkel röntgen (Maisonneuve)",
    ],
  },
  { name: "Klavikulafraktur",
    faelle: ["klavikulafraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/clavicle-fractures"],
    erkennen: [
      "Röntgen in zwei Ebenen, Durchblutung und Plexus prüfen",
    ],
    therapie: [
      "Meist Schlinge oder Rucksackverband für 4 bis 6 Wochen",
      "Operation: offen, Haut gespannt, stark verschoben, laterales Ende mit Bandriss",
    ],
  },
  { name: "Boxerfraktur",
    faelle: ["boxerfraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/metacarpal-neck-fractures-except-thumb"],
    erkennen: [
      "Röntgen in drei Ebenen, Drehfehler beim Faustschluss suchen",
    ],
    therapie: [
      "Schiene. Verkippung am kleinen Finger bis etwa 45 Grad, am Ringfinger bis 35 Grad tolerieren",
    ],
    wichtig: [
      "Wunde über dem Knöchel ist eine Bisswunde: spülen, Antibiotikum",
    ],
  },
  { name: "Suprakondyläre Humerusfraktur",
    faelle: ["suprakondylaere-humerusfraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/distal-humeral-fractures"],
    erkennen: [
      "Seitliches Röntgen: hinteres Fettpolster, vordere Humeruslinie trifft das Capitulum nicht",
    ],
    therapie: [
      "Unverschoben: Gips. Verschoben: Reposition in Narkose mit Kirschnerdrähten",
    ],
    wichtig: [
      "Puls und Nerven vor und nach allem prüfen. Folge: Volkmann-Kontraktur",
    ],
  },
  { name: "Radiusköpfchenfraktur",
    faelle: ["radiuskoepfchenfraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/radial-head-fractures"],
    erkennen: [
      "Schmerz bei Unterarmdrehung. Oft sieht man nur die Fettpolster (Segelzeichen)",
    ],
    therapie: [
      "Unverschoben: kurz Schlinge, früh bewegen. Blockiert oder instabil: Operation",
    ],
  },
  { name: "Fersenbeinfraktur",
    faelle: ["calcaneusfraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/calcaneal-fractures"],
    erkennen: [
      "Sturz aus der Höhe. Böhler-Winkel unter 20 Grad, dann CT",
    ],
    therapie: [
      "Außerhalb des Gelenks: konservativ. Im Gelenk: oft Operation nach Abschwellen",
    ],
    wichtig: [
      "Wirbelsäule mituntersuchen (etwa 10 % Wirbelfraktur), auf Kompartment achten",
    ],
  },
  { name: "Lisfranc-Verletzung",
    faelle: ["lisfranc-verletzung"],
    quellen: ["msd/professional/injuries-poisoning/fractures/fracture-dislocation-of-the-midfoot-lisfranc-injury"],
    erkennen: [
      "Bluterguss an der Fußsohle, Röntgen unter Belastung, CT. Bis 20 % werden übersehen",
    ],
    therapie: [
      "Meist Schrauben, Platten oder Arthrodese",
    ],
    wichtig: [
      "Kompartmentsyndrom, später Arthrose",
    ],
  },
  { name: "Schulterluxation",
    faelle: ["schulterluxation", "hill-sachs"],
    quellen: ["msd/professional/injuries-poisoning/dislocations/shoulder-dislocations"],
    erkennen: [
      "Röntgen in zwei Ebenen vor der Reposition. Gefühl über dem Deltamuskel prüfen (Nervus axillaris)",
    ],
    therapie: [
      "In Analgosedierung einrenken, Kontrolle, kurz ruhigstellen",
      "Jung und sportlich: MRT, oft Operation des Labrums (Bankart)",
    ],
    wichtig: [
      "Hintere Luxation nach Krampfanfall oder Stromschlag wird leicht übersehen",
    ],
  },
  { name: "Perilunäre Luxation",
    faelle: ["perilunaere-luxation"],
    quellen: ["msd/professional/injuries-poisoning/dislocations/perilunate-and-lunate-dislocations"],
    erkennen: [
      "Streng seitliches Röntgen: Kapitatum steht nicht mehr über dem Lunatum",
    ],
    therapie: [
      "Sofort einrenken, dann operieren",
    ],
    wichtig: [
      "Taube Finger: Druck auf den Nervus medianus",
    ],
  },
  { name: "Achillessehnenruptur",
    faelle: ["achillessehnenruptur"],
    quellen: ["msd/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/achilles-tendon-tears"],
    erkennen: [
      "Thompson-Test: Wade drücken, Fuß bewegt sich nicht (Sensitivität 96 %). Sonographie",
    ],
    therapie: [
      "Spitzfußorthese mit früher Belastung oder Naht",
    ],
    wichtig: [
      "Fluorchinolone und Kortison erhöhen das Risiko",
    ],
  },
  { name: "Mallet-Finger",
    faelle: ["mallet-finger"],
    quellen: ["msd/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/mallet-finger"],
    erkennen: [
      "Endglied lässt sich nicht strecken. Röntgen: knöcherner Ausriss?",
    ],
    therapie: [
      "Schiene in Streckung ohne Pause für 6 bis 8 Wochen",
      "Operation bei Ausriss über ein Drittel der Gelenkfläche oder Subluxation",
    ],
  },
  { name: "Rippenserienfraktur",
    faelle: ["rippenfraktur"],
    quellen: ["msd/professional/injuries-poisoning/thoracic-trauma/rib-fracture"],
    erkennen: [
      "Klinisch und CT, das Röntgenbild sieht nur etwa die Hälfte",
    ],
    therapie: [
      "Gute Schmerztherapie (Periduralkatheter), Atemtraining, bei Pneumothorax Drainage",
    ],
    wichtig: [
      "Drei Rippen an je zwei Stellen gebrochen: instabiler Thorax mit paradoxer Atmung",
    ],
  },
  { name: "Nasenbeinfraktur",
    faelle: ["nasenbeinfraktur"],
    quellen: ["msd/professional/injuries-poisoning/facial-trauma/fractures-of-the-nose"],
    erkennen: [
      "Klinische Diagnose, Röntgen hilft kaum",
    ],
    therapie: [
      "Aufrichten nach 3 bis 5 Tagen, spätestens nach 2 Wochen",
    ],
    wichtig: [
      "Septumhämatom sofort entlasten, sonst Sattelnase. Klare Flüssigkeit: Beta-2-Transferrin",
    ],
  },
  { name: "Mittelgesichts- und Unterkieferfraktur",
    faelle: ["le-fort", "unterkieferfraktur", "blowout-fraktur"],
    quellen: ["msd/professional/injuries-poisoning/facial-trauma/fractures-of-the-mandible-and-midface"],
    erkennen: [
      "Le Fort I: Oberkiefer. II: Pyramide mit Nase. III: ganzes Mittelgesicht ab. CT",
      "Blow-out: Doppelbilder beim Blick nach oben, taube Wange, Enophthalmus",
    ],
    therapie: [
      "Atemweg zuerst. Osteosynthese, Orbitaboden möglichst innerhalb von 14 Tagen",
    ],
    wichtig: [
      "Kind mit eingeklemmtem Muskel (Übelkeit, Bradykardie): sofort operieren",
    ],
  },
  { name: "Epiphyseolysis capitis femoris",
    faelle: ["epiphyseolysis"],
    quellen: ["msd/professional/pediatrics/bone-disorders-in-children/slipped-capital-femoral-epiphysis-scfe"],
    erkennen: [
      "Übergewichtiger Jugendlicher mit Knie- oder Hüftschmerz, Drehmann-Zeichen. Röntgen beider Hüften nach Lauenstein",
    ],
    therapie: [
      "Nicht mehr belasten, sofort verschrauben, oft auch die Gegenseite",
    ],
    wichtig: [
      "Knieschmerz beim Kind: immer die Hüfte untersuchen",
    ],
  },
  { name: "Morbus Osgood-Schlatter",
    faelle: ["osgood-schlatter"],
    quellen: ["msd/professional/pediatrics/bone-disorders-in-children/osgood-schlatter-disease"],
    erkennen: [
      "Klinisch: Schmerz an der Tuberositas tibiae beim sportlichen Jugendlichen",
    ],
    therapie: [
      "Belastung verringern, kühlen, dehnen. Heilt mit Wachstumsende",
    ],
  },
  { name: "Idiopathische Skoliose",
    faelle: ["skoliose"],
    quellen: ["msd/professional/pediatrics/bone-disorders-in-children/idiopathic-scoliosis"],
    erkennen: [
      "Vorbeugetest nach Adams: Rippenbuckel. Cobb-Winkel im Röntgen im Stehen",
    ],
    therapie: [
      "Unter 20 Grad: beobachten, Physiotherapie. Im Wachstum ab 20 bis 25 Grad: Korsett. Ab etwa 45 bis 50 Grad: Operation",
    ],
    wichtig: [
      "Linkskonvex thorakal oder mit Schmerz: MRT",
    ],
  },
  { name: "Osteogenesis imperfecta",
    faelle: ["osteogenesis-imperfecta", "blaue-skleren"],
    quellen: ["msd/professional/pediatrics/connective-tissue-disorders-in-children/osteogenesis-imperfecta"],
    erkennen: [
      "Viele Brüche, blaue Skleren (Typ I), Schwerhörigkeit, schlechte Zähne. Gentest COL1A1 und COL1A2",
    ],
    therapie: [
      "Bisphosphonate, Physiotherapie, Teleskopnägel",
    ],
    wichtig: [
      "Wichtige Differentialdiagnose zur Kindesmisshandlung",
    ],
  },
  { name: "Hüftdysplasie",
    faelle: ["hueftdysplasie", "hueftsono"],
    quellen: ["msd/professional/pediatrics/congenital-musculoskeletal-anomalies/developmental-dysplasia-of-the-hip-ddh"],
    erkennen: [
      "Ortolani, Barlow, Abspreizhemmung. In Deutschland Sonographie nach Graf für alle bei der U3",
    ],
    therapie: [
      "Dezentriert: einrenken und halten. Dysplasie: Spreizhose oder Pavlik-Bandage",
    ],
    wichtig: [
      "Risiko: Beckenendlage, Mädchen, Familie. Zu spät: Hüftkopfnekrose, Arthrose",
    ],
  },
  { name: "Kalziumpyrophosphat-Arthropathie",
    faelle: ["chondrokalzinose", "cppd-kristalle"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/crystal-induced-arthritides/calcium-pyrophosphate-arthritis"],
    erkennen: [
      "Punktat: rhomboide, schwach positiv doppelbrechende Kristalle. Röntgen: Kalk im Knorpel",
      "Unter 60 Jahren nach Hämochromatose, Hyperparathyreoidismus und Magnesiummangel suchen",
    ],
    therapie: [
      "Kortison ins Gelenk, NSAR oder Colchicin",
    ],
    wichtig: [
      "Infektion immer mit Gram und Kultur ausschließen",
    ],
  },
  { name: "Septische Arthritis",
    faelle: ["eitriges-punktat"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/infections-of-joints-and-bones/acute-infectious-arthritis"],
    erkennen: [
      "Punktat vor dem Antibiotikum: über 50.000 Leukozyten pro µl, meist über 90 % Neutrophile, Gram, Kultur, Kristalle. Dazu Blutkulturen",
    ],
    therapie: [
      "Gelenk sofort spülen (Arthroskopie), Antibiotikum intravenös gegen Staphylokokken",
      "Gonokokken: Ceftriaxon 1 g am Tag",
    ],
    wichtig: [
      "Auch weniger Zellen schließen eine Infektion nicht aus. Knorpel stirbt in Tagen",
    ],
  },
  { name: "Osteomyelitis",
    faelle: ["osteomyelitis"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/infections-of-joints-and-bones/osteomyelitis"],
    erkennen: [
      "CRP, BSG, MRT. Im Röntgen erst nach 2 bis 4 Wochen sichtbar",
      "Knochenbiopsie mit Kultur vor dem Antibiotikum",
    ],
    therapie: [
      "Antibiotikum meist 4 bis 6 Wochen, totes Gewebe entfernen",
    ],
    wichtig: [
      "Sichelzellkrankheit: Salmonellen",
    ],
  },
  { name: "Karpaltunnelsyndrom",
    faelle: ["karpaltunnel-thenaratrophie"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/carpal-tunnel-syndrome"],
    erkennen: [
      "Nächtliches Kribbeln an Daumen bis Ringfinger, Hoffmann-Tinel, Phalen, Neurographie",
    ],
    therapie: [
      "Nachts Schiene, Kortisoninjektion. Atrophie oder Dauertaubheit: Operation",
    ],
    wichtig: [
      "Beidseits: Schilddrüse, Diabetes, Schwangerschaft, Amyloidose",
    ],
  },
  { name: "Morbus Dupuytren",
    faelle: ["dupuytren"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/dupuytren-contracture"],
    erkennen: [
      "Klinisch: Strang in der Hohlhand, Ring- und Kleinfinger. Tischtest positiv, wenn die Hand nicht flach aufliegt",
    ],
    therapie: [
      "Beobachten. Bei positivem Tischtest: Nadelfasziotomie oder Fasziektomie",
    ],
  },
  { name: "Morbus Paget des Knochens",
    faelle: ["paget-knochen"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/paget-disease-of-bone/paget-disease-of-bone"],
    erkennen: [
      "Alkalische Phosphatase hoch bei normaler Gamma-GT und normalem Kalzium. Röntgen, Szintigraphie",
    ],
    therapie: [
      "Zoledronat einmalig bei Schmerz, hoher Aktivität oder vor Operation",
    ],
    wichtig: [
      "Schwerhörigkeit, Brüche, selten Osteosarkom (unter 1 %)",
    ],
  },
  { name: "Pseudokrupp",
    faelle: ["krupp"],
    quellen: ["msd/professional/pediatrics/respiratory-disorders-in-young-children/croup"],
    erkennen: [
      "Klinisch: bellender Husten, inspiratorischer Stridor, meist nachts, Kleinkind",
    ],
    therapie: [
      "Dexamethason 0,15 bis 0,6 mg pro kg einmalig, beruhigen, kühle Luft",
      "Stridor in Ruhe: Adrenalin inhalieren, Sauerstoff, beobachten",
    ],
  },
  { name: "Epiglottitis",
    faelle: ["epiglottitis"],
    quellen: ["msd/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/epiglottitis"],
    erkennen: [
      "Hohes Fieber, Speichelfluss, kloßige Sprache, sitzt vorgebeugt, kein Husten",
    ],
    therapie: [
      "Atemweg im OP sichern, dann Ceftriaxon",
    ],
    wichtig: [
      "Beim Kind nicht in den Rachen schauen und nicht hinlegen",
    ],
  },
  { name: "Invagination",
    faelle: ["invagination"],
    quellen: ["msd/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/intussusception"],
    erkennen: [
      "Kolikschmerz mit Pausen, spät himbeergeleeartiger Stuhl. Sonographie: Kokarde",
    ],
    therapie: [
      "Einlauf mit Luft oder Flüssigkeit, gelingt in über 80 %",
      "Perforation oder Misserfolg: Operation",
    ],
    wichtig: [
      "Ab etwa 3 Jahren nach einer Ursache suchen (Meckel-Divertikel, Lymphom)",
    ],
  },
  { name: "Nekrotisierende Enterokolitis",
    faelle: ["nec"],
    quellen: ["msd/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/necrotizing-enterocolitis"],
    erkennen: [
      "Frühgeborenes, geblähter Bauch, blutiger Stuhl. Gas in Darmwand oder Pfortader beweist",
    ],
    therapie: [
      "Nahrung stoppen, Magensonde, Antibiotika. Perforation: Operation",
    ],
    wichtig: [
      "Muttermilch schützt",
    ],
  },
  { name: "Atemnotsyndrom des Frühgeborenen",
    faelle: ["atemnotsyndrom-neugeborenes"],
    quellen: ["msd/professional/pediatrics/respiratory-problems-in-neonates/respiratory-distress-syndrome-in-neonates"],
    erkennen: [
      "Stöhnen, Nasenflügeln, Einziehungen. Röntgen: milchglasig, Luftbronchogramm",
    ],
    therapie: [
      "CPAP, Surfactant über dünnen Katheter",
      "Vorbeugen: Betamethason für die Mutter bei drohender Geburt vor der 34. Woche",
    ],
  },
  { name: "Turner-Syndrom",
    faelle: ["turner", "karyotyp"],
    quellen: ["msd/professional/pediatrics/chromosome-and-gene-anomalies/turner-syndrome"],
    erkennen: [
      "Karyotyp 45,X oder Mosaik. Kleinwuchs, Pterygium, ausbleibende Pubertät",
    ],
    therapie: [
      "Wachstumshormon, ab etwa 11 bis 12 Jahren Östrogen",
    ],
    wichtig: [
      "Aorta kontrollieren: bikuspide Klappe, Isthmusstenose, Dissektion. Dazu Schilddrüse und Niere",
    ],
  },
  { name: "Klinefelter-Syndrom",
    faelle: ["klinefelter"],
    quellen: ["msd/professional/pediatrics/chromosome-and-gene-anomalies/klinefelter-syndrome-47-xxy"],
    erkennen: [
      "Karyotyp 47,XXY. Kleine feste Hoden, hohes FSH, Hochwuchs",
    ],
    therapie: [
      "Testosteron ab der Pubertät, Beratung zum Kinderwunsch (Spermien aus dem Hoden)",
    ],
    wichtig: [
      "Höheres Risiko für Mammakarzinom, Thrombose, Diabetes",
    ],
  },
  { name: "Trisomie 21",
    faelle: ["trisomie-21"],
    quellen: ["msd/professional/pediatrics/chromosome-and-gene-anomalies/down-syndrome-trisomy-21"],
    erkennen: [
      "Vor der Geburt: NIPT als Suchtest, Beweis durch Chorionzottenbiopsie oder Amniozentese. Danach Karyotyp",
    ],
    therapie: [
      "Kontrollen: Echo nach der Geburt (AV-Kanal), TSH jährlich, Hören, Sehen, Schlaf",
    ],
    wichtig: [
      "Duodenalatresie, Leukämie, instabiler Atlas, frühe Alzheimer-Demenz",
    ],
  },
  { name: "Morbus Fabry",
    faelle: ["fabry-angiokeratome", "cornea-verticillata"],
    quellen: ["msd/professional/pediatrics/inherited-disorders-of-metabolism/fabry-disease"],
    erkennen: [
      "Mann: Alpha-Galaktosidase A niedrig. Frau: Gentest GLA nötig",
    ],
    therapie: [
      "Enzymersatz oder Migalastat bei passender Mutation",
    ],
    wichtig: [
      "Brennende Hände und Füße in der Kindheit, später Niere, Herz, Schlaganfall",
    ],
  },
  { name: "Skorbut",
    faelle: ["skorbut", "skorbut-roentgen"],
    quellen: ["msd/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-c-deficiency"],
    erkennen: [
      "Blutendes Zahnfleisch, Korkenzieherhaare, perifollikuläre Blutung. Ascorbinsäure unter 0,2 mg/dl",
    ],
    therapie: [
      "Vitamin C 500 bis 1000 mg am Tag für 1 bis 2 Wochen",
    ],
  },
  { name: "Pellagra",
    faelle: ["pellagra"],
    quellen: ["msd/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/niacin-deficiency"],
    erkennen: [
      "Dermatitis an Lichtstellen, Durchfall, Demenz. Ursache: Alkohol, Mais, Karzinoid, Isoniazid",
    ],
    therapie: [
      "Nicotinamid 250 bis 500 mg am Tag, dazu andere B-Vitamine",
    ],
  },
  { name: "Rachitis",
    faelle: ["rachitis"],
    quellen: ["msd/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-d-deficiency-and-dependency"],
    erkennen: [
      "Alkalische Phosphatase und Parathormon hoch, 25-OH-Vitamin-D niedrig (Ziel über 20 ng/ml). Röntgen: becherförmige Metaphyse",
    ],
    therapie: [
      "Vitamin D und Kalzium",
      "Vorbeugen in Deutschland: 400 bis 500 IE am Tag im ersten Lebensjahr bis zum zweiten Frühsommer",
    ],
    wichtig: [
      "Vitamin D normal, Phosphat niedrig: X-chromosomale Form, Burosumab",
    ],
  },
  { name: "Cholesteatom",
    faelle: ["cholesteatom", "trommelfellperforation"],
    quellen: ["msd/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otitis-media-chronic-suppurative"],
    erkennen: [
      "Ohrmikroskopie: Loch am Rand des Trommelfells, weiße Schuppen, stinkendes Sekret. Hörtest, CT",
    ],
    therapie: [
      "Cholesteatom immer operieren. Zentrale Perforation: trocken halten, später Tympanoplastik",
    ],
    wichtig: [
      "Fazialisparese, Schwindel, Meningitis",
    ],
  },
  { name: "Bleivergiftung",
    faelle: ["bleilinien", "basophile-tuepfelung"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/lead-poisoning"],
    erkennen: [
      "Blei im Vollblut, erhöht ab 3,5 µg/dl. Basophile Tüpfelung, mikrozytäre Anämie",
    ],
    therapie: [
      "Quelle entfernen. Chelat bei Kindern über 45, bei Erwachsenen mit Beschwerden über 70 µg/dl (Succimer)",
    ],
    wichtig: [
      "Enzephalopathie: Dimercaprol plus Kalzium-EDTA",
    ],
  },
  { name: "Psoriasis vulgaris",
    faelle: ["psoriasis"],
    quellen: ["psoriasis", "msd/professional/dermatologic-disorders/psoriasis-and-scaling-diseases/psoriasis"],
    erkennen: [
      "Klinisch: scharf begrenzte Plaques, silbrige Schuppen, Auspitz-Phänomen, Nägel ansehen",
    ],
    therapie: [
      "Leicht: Glukokortikoid plus Calcipotriol topisch",
      "Mittel bis schwer: UVB, Methotrexat, Biologika gegen TNF, IL-17 oder IL-23",
    ],
    wichtig: [
      "Nach Gelenken fragen (Arthritis bis 30 %), Gefäßrisiken und Depression prüfen",
    ],
  },
  { name: "Malignes Melanom",
    faelle: ["melanom", "akrolentiginoeses-melanom"],
    quellen: ["melanom", "msd/professional/dermatologic-disorders/cancers-of-the-skin/melanoma"],
    erkennen: [
      "ABCDE: Asymmetrie, Begrenzung, Farbe (Color), Durchmesser über 5 mm (international 6), Entwicklung. Dermatoskopie",
      "Ganz herausschneiden, nicht anstanzen. Tumordicke nach Breslow",
    ],
    therapie: [
      "Abstand: bis 2 mm Dicke 1 cm, darüber 2 cm. Wächterlymphknoten ab 1 mm, mit Risiko ab 0,75 mm",
      "Fortgeschritten: PD-1-Antikörper, BRAF- plus MEK-Hemmer bei Mutation",
    ],
    wichtig: [
      "Schwarzer Streifen am Nagel, der breiter wird oder auf die Haut übergeht: biopsieren",
    ],
  },
  { name: "Rheumatoide Arthritis",
    faelle: ["rheumatoide-arthritis", "ra-erosionen", "schwanenhals", "knopflochdeformitaet"],
    quellen: ["ra", "msd/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/rheumatoid-arthritis-ra"],
    erkennen: [
      "ACR/EULAR 2010, ab 6 von 10 Punkten: Zahl der Gelenke, Rheumafaktor und CCP, CRP oder BSG, Dauer ab 6 Wochen",
      "Mindestens ein geschwollenes Gelenk ohne andere Erklärung",
    ],
    therapie: [
      "Methotrexat sofort plus kurz Glukokortikoid, Ziel Remission",
      "Reicht nicht: Biologikum, JAK-Hemmer nur nach Abwägung der Risiken",
    ],
    wichtig: [
      "Vor einer Narkose die Halswirbelsäule prüfen (atlantoaxiale Instabilität)",
    ],
  },
  { name: "Arthrose",
    faelle: ["heberden-arthrose", "osg-arthrose"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/osteoarthritis-oa"],
    erkennen: [
      "Röntgen: schmaler Spalt, Osteophyten, Sklerose, Zysten. Anlaufschmerz, Labor normal",
    ],
    therapie: [
      "Bewegung, Gewicht, topische NSAR, dann kurz oral. Zuletzt Gelenkersatz",
    ],
  },
  { name: "Psoriasisarthritis",
    faelle: ["psoriasisarthritis"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/psoriatic-arthritis"],
    erkennen: [
      "Befall im Strahl, Daktylitis, Endgelenke, Nägel. Rheumafaktor negativ. Röntgen: Pencil-in-cup",
      "CASPAR ab 3 Punkten: Psoriasis (2), dazu je 1 für Familie, Nägel, Daktylitis, Rheumafaktor negativ, Knochenanbau",
    ],
    therapie: [
      "Methotrexat, dann TNF- oder IL-17-Hemmer. Achse: gleich Biologikum",
    ],
  },
  { name: "Axiale Spondyloarthritis",
    faelle: ["bambusstab"],
    quellen: ["axspa", "msd/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/ankylosing-spondylitis"],
    erkennen: [
      "Rückenschmerz über 3 Monate, Beginn vor 45. ASAS: Sakroiliitis plus 1 Zeichen oder HLA-B27 plus 2 Zeichen",
      "Früh zeigt nur das MRT die Entzündung",
    ],
    therapie: [
      "NSAR in voller Dosis plus Gymnastik, dann TNF-, IL-17- oder JAK-Hemmer",
    ],
    wichtig: [
      "Bruch der steifen Wirbelsäule schon bei kleinem Sturz. Rotes Auge: Uveitis",
    ],
  },
  { name: "Riesenzellarteriitis",
    faelle: ["riesenzellarteriitis"],
    quellen: ["rza", "msd/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis"],
    erkennen: [
      "Über 50 Jahre, neuer Kopfschmerz, Kauschmerz, hohe BSG. Doppler (Halo) oder Biopsie",
    ],
    therapie: [
      "Prednisolon 40 bis 60 mg, dazu Tocilizumab zum Sparen",
      "Sehstörung: Methylprednisolon 500 bis 1000 mg intravenös für 3 bis 5 Tage",
    ],
    wichtig: [
      "Sofort behandeln, nicht auf die Biopsie warten",
    ],
  },
  { name: "Colitis ulcerosa",
    faelle: ["colitis-ulcerosa", "toxisches-megakolon"],
    quellen: ["cu", "msd/professional/gastrointestinal-disorders/inflammatory-bowel-disease-ibd/ulcerative-colitis"],
    erkennen: [
      "Koloskopie mit Stufenbiopsien: durchgehend ab dem Rektum, nur Schleimhaut. Infekt ausschließen",
    ],
    therapie: [
      "Leicht: Mesalazin rektal und oral. Mittel: Prednisolon, Biologikum oder JAK-Hemmer",
      "Schwerer Schub: Glukokortikoid intravenös, nach 3 Tagen Infliximab oder Ciclosporin, sonst Kolektomie",
    ],
    wichtig: [
      "Megakolon ab 6 cm Querkolon mit Fieber: Chirurgie dazu, keine Spiegelung. Vorsorgekoloskopie nach 8 Jahren",
    ],
  },
  { name: "Lungenembolie",
    faelle: ["lungenembolie", "lungenszintigraphie-embolie"],
    quellen: ["vte", "msd/professional/pulmonary-disorders/pulmonary-embolism-pe/pulmonary-embolism-pe"],
    erkennen: [
      "Stabil: Wells-Score. Unwahrscheinlich: D-Dimer, ab 50 Jahren Grenze Alter mal 10 ng/ml. Sonst CT-Angiographie",
      "Instabil: sofort CT oder Echo mit Rechtsherzbelastung",
    ],
    therapie: [
      "Antikoagulation, meist Apixaban oder Rivaroxaban, mindestens 3 Monate",
      "Schock: systemische Lyse, sonst Katheter oder Operation",
    ],
    wichtig: [
      "Ohne Auslöser länger als 3 Monate behandeln und nach Tumor fragen",
    ],
  },
  { name: "Tiefe Venenthrombose",
    faelle: ["tvt-sono"],
    quellen: ["vte", "msd/professional/cardiovascular-disorders/peripheral-venous-disorders/deep-venous-thrombosis-dvt"],
    erkennen: [
      "Wells-Score, dann D-Dimer oder gleich Kompressionssonographie: Vene lässt sich nicht zudrücken",
    ],
    therapie: [
      "Direktes orales Antikoagulans für 3 bis 6 Monate, Kompression gegen Beschwerden, früh laufen",
    ],
    wichtig: [
      "Immer nach Luftnot fragen",
    ],
  },
  { name: "Ventrikuläre Tachykardie",
    faelle: ["kammertachykardie"],
    quellen: ["va", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/ventricular-tachycardia-vt"],
    erkennen: [
      "Breite Komplexe ab 120 ms sind eine VT, bis das Gegenteil bewiesen ist",
      "Beweise: AV-Dissoziation, Capture- und Fusionsschläge, alle Brustwandableitungen gleich gerichtet",
    ],
    therapie: [
      "Kein Puls: defibrillieren. Instabil: synchronisiert kardiovertieren. Stabil: Procainamid, Ajmalin oder Amiodaron",
    ],
    wichtig: [
      "Kein Verapamil",
    ],
  },
  { name: "Vorhofflimmern",
    faelle: ["vorhofflimmern"],
    quellen: ["vhf", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/atrial-fibrillation"],
    erkennen: [
      "Keine P-Wellen, völlig unregelmäßige RR-Abstände, mindestens 30 Sekunden",
    ],
    therapie: [
      "Schlaganfallschutz: ESC 2024 mit CHA2DS2-VA, ab 2 Punkten Antikoagulation, bei 1 erwägen",
      "Frequenz: Betablocker, bei guter Pumpfunktion Verapamil. Rhythmus: Kardioversion, Ablation",
    ],
    wichtig: [
      "Dauer unklar oder über 24 Stunden (früher 48): erst Vorhofthrombus ausschließen oder 3 Wochen antikoagulieren",
    ],
  },
  { name: "Pneumothorax",
    faelle: ["pneumothorax", "spannungspneumothorax", "seropneumothorax"],
    quellen: ["pneu", "msd/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pneumothorax"],
    erkennen: [
      "Röntgen im Stehen, Sonographie: kein Lungengleiten, CT bei Zweifel",
    ],
    therapie: [
      "Klein ohne Beschwerden: beobachten. Mit Beschwerden: absaugen oder Drainage",
      "Kranke Lunge oder Trauma: Drainage",
    ],
    wichtig: [
      "Spannungspneumothorax ist eine klinische Diagnose: sofort entlasten, nicht röntgen",
    ],
  },
  { name: "Tuberkulose",
    faelle: ["miliartuberkulose", "tbc-kaverne", "ziehl-neelsen", "pott-gibbus"],
    quellen: ["tb", "msd/professional/infectious-diseases/mycobacteria/tuberculosis-tb"],
    erkennen: [
      "Drei Sputumproben: Mikroskopie, PCR mit Resistenztest, Kultur. IGRA zeigt nur den Kontakt",
    ],
    therapie: [
      "Isoniazid, Rifampicin, Pyrazinamid, Ethambutol für 2 Monate, dann Isoniazid und Rifampicin für 4 Monate",
    ],
    wichtig: [
      "Leberwerte, Farbsehen (Ethambutol), Vitamin B6 zu Isoniazid. HIV-Test, Meldepflicht",
    ],
  },
  { name: "Syphilis",
    faelle: ["syphilis-sekundaer", "treponema", "hutchinson-zaehne"],
    quellen: ["sti", "msd/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis"],
    erkennen: [
      "Suchtest TPPA oder TPHA, Bestätigung FTA-ABS oder IgM. Aktivität und Verlauf mit VDRL oder RPR",
    ],
    therapie: [
      "Bis 1 Jahr: Benzathin-Penicillin 2,4 Millionen Einheiten einmal in den Muskel. Später: dreimal im Abstand von einer Woche",
      "Nervensystem oder Auge: Penicillin G intravenös für 14 Tage",
    ],
    wichtig: [
      "Jarisch-Herxheimer: Fieber in den ersten 24 Stunden, keine Allergie",
    ],
  },
  { name: "Trichomoniasis",
    faelle: ["trichomonas"],
    quellen: ["sti", "msd/professional/infectious-diseases/sexually-transmitted-infections-stis/trichomoniasis"],
    erkennen: [
      "PCR, oder bewegliche Trichomonaden im frischen Nativpräparat",
    ],
    therapie: [
      "Metronidazol 500 mg zweimal täglich für 7 Tage. Partner mitbehandeln",
    ],
  },
  { name: "Knollenblätterpilzvergiftung",
    faelle: ["knollenblaetterpilz", "gifthaeubling"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/mushroom-poisoning"],
    erkennen: [
      "Beschwerden erst nach 6 bis 12 Stunden, dann trügerische Besserung, ab Tag 2 Leberversagen. Amanitin im Urin",
    ],
    therapie: [
      "Giftnotruf, Flüssigkeit, wiederholt Aktivkohle, in Deutschland Silibinin intravenös (Nutzen nicht sicher belegt)",
      "Früh Transplantationszentrum",
    ],
    wichtig: [
      "Faustregel: Durchfall erst nach über 5 Stunden ist gefährlich, unter 2 Stunden meist harmlos",
    ],
  },
  { name: "Lorchelvergiftung",
    faelle: ["fruehjahrslorchel"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/mushroom-poisoning"],
    erkennen: [
      "Gyromitrin: später Beginn, Unterzucker, Krampfanfälle, Leber- und Nierenschaden",
    ],
    therapie: [
      "Pyridoxin (Vitamin B6) langsam intravenös, Glukose, unterstützend",
    ],
  },
  { name: "Herzglykosidvergiftung",
    faelle: ["fingerhut", "oleander", "maigloeckchen", "digitalisintoxikation"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/plant-poisoning"],
    erkennen: [
      "Übelkeit, Gelbsehen, jede Art Rhythmusstörung. Kalium und Digoxinspiegel",
    ],
    therapie: [
      "Digitalis-Antikörper (Fab) bei gefährlichen Rhythmusstörungen oder hohem Kalium, Atropin bei Bradykardie",
    ],
    wichtig: [
      "Kalium engmaschig messen: Hoch zeigt eine schwere Vergiftung",
    ],
  },
  { name: "Anticholinerges Syndrom",
    faelle: ["tollkirsche", "stechapfel", "bilsenkraut"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/plant-poisoning"],
    erkennen: [
      "Heiß, rot, trocken, weite Pupillen, verwirrt, Harnverhalt, Tachykardie",
    ],
    therapie: [
      "Unterstützend, Benzodiazepin, kühlen. Schwer: Physostigmin unter EKG",
    ],
  },
  { name: "Eisenhutvergiftung",
    faelle: ["eisenhut"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/plant-poisoning"],
    erkennen: [
      "Kribbeln an Mund und Händen in Minuten, dann ventrikuläre Rhythmusstörungen",
    ],
    therapie: [
      "Kein Antidot: überwachen, Natriumbikarbonat, notfalls ECMO",
    ],
  },
  { name: "Rizin- und Abrinvergiftung",
    faelle: ["rizinus", "paternostererbse"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/plant-poisoning"],
    erkennen: [
      "Zerkaute Samen: nach Stunden blutiger Durchfall, Schock, Organversagen. Ganz geschluckt oft harmlos",
    ],
    therapie: [
      "Kein Antidot: Aktivkohle, Flüssigkeit, Darmspülung erwägen",
    ],
  },
  { name: "Colchicinvergiftung",
    faelle: ["herbstzeitlose"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/plant-poisoning"],
    erkennen: [
      "Verwechslung mit Bärlauch. Nach Stunden Erbrechen, dann Knochenmark- und Organversagen, später Haarausfall",
    ],
    therapie: [
      "Kein verfügbares Antidot: früh Aktivkohle, Intensivstation",
    ],
  },
  { name: "Paracetamolvergiftung",
    faelle: ["paracetamol"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/acetaminophen-poisoning"],
    erkennen: [
      "Gefährlich ab 150 mg pro kg. Spiegel nach 4 Stunden, Rumack-Matthew-Nomogramm (Linie 150 µg/ml)",
    ],
    therapie: [
      "Acetylcystein, am besten in den ersten 8 Stunden. Zeitpunkt unklar: gleich beginnen",
    ],
    wichtig: [
      "Erst kaum Beschwerden. Leberwerte steigen nach 24 bis 72 Stunden",
    ],
  },
  { name: "Salicylatvergiftung",
    faelle: ["acetylsalicylsaeure"],
    quellen: ["msd/professional/injuries-poisoning/poisoning/aspirin-and-other-salicylate-poisoning"],
    erkennen: [
      "Tinnitus, Hyperventilation. Blutgas: respiratorische Alkalose plus Azidose mit großer Anionenlücke",
    ],
    therapie: [
      "Aktivkohle, Urin mit Natriumbikarbonat alkalisieren, Kalium ersetzen",
      "Dialyse bei Koma, Nierenversagen oder Spiegel über 100 mg/dl (akut)",
    ],
  },
  { name: "Schlangenbiss",
    faelle: ["kreuzotter", "giftschlangenbiss"],
    quellen: ["msd/professional/injuries-poisoning/bites-and-stings/snakebites"],
    erkennen: [
      "Schwellung breitet sich aus, Gerinnung und Blutbild wiederholen",
    ],
    therapie: [
      "Ruhig lagern, Ringe ab, in die Klinik. Antivenin bei schwerer oder fortschreitender Vergiftung",
    ],
    wichtig: [
      "Nicht aussaugen, einschneiden, abbinden oder kühlen",
    ],
  },
  { name: "Multiple Sklerose",
    faelle: ["multiple-sklerose"],
    quellen: ["ms", "mcdonald"],
    erkennen: [
      "McDonald-Kriterien 2024: Herde in mindestens 2 von 5 Regionen (periventrikulär, kortikal, infratentoriell, Rückenmark, neu: Sehnerv)",
      "Neu als Hilfe: Zentralvenenzeichen, paramagnetischer Randsaum, freie Kappa-Leichtketten im Liquor neben oligoklonalen Banden",
    ],
    therapie: [
      "Schub: Methylprednisolon 3 bis 5 Tage, sonst Plasmaaustausch",
      "Dauertherapie nach Aktivität, bei hoher Aktivität früh stark (zum Beispiel CD20-Antikörper)",
    ],
    wichtig: [
      "Lange Herde im Rückenmark oder schwere Sehnerventzündung: Aquaporin-4 und MOG testen",
    ],
  },
  { name: "Lungenkarzinom",
    faelle: ["lungenkarzinom", "kleinzelliges-bronchialkarzinom", "pancoast-tumor", "obere-einflussstauung", "bamberger-marie"],
    quellen: ["msd/professional/pulmonary-disorders/tumors-of-the-lungs/lung-carcinoma"],
    erkennen: [
      "CT, PET/CT, Biopsie (EBUS), Kopf-MRT. Molekulare Testung: EGFR, ALK, ROS1, KRAS, PD-L1",
    ],
    therapie: [
      "Nicht kleinzellig: I operieren oder stereotaktisch bestrahlen. II bis III Operation plus Chemo- und Immuntherapie oder Radiochemotherapie. IV zielgerichtet oder Immuntherapie",
      "Kleinzellig: Platin, Etoposid und Immuntherapie, begrenzt plus Bestrahlung",
      "Pancoast: Radiochemotherapie, dann Operation",
    ],
    wichtig: [
      "Obere Einflussstauung mit Atemnot: Stent oder Bestrahlung, vorher Gewebe gewinnen",
    ],
  },
  { name: "Eileiterschwangerschaft",
    faelle: ["eug-op"],
    quellen: ["msd/professional/gynecology-and-obstetrics/early-pregnancy-disorders/ectopic-pregnancy"],
    erkennen: [
      "Positiver Test, leerer Uterus. Über etwa 1500 bis 3500 IE/l hCG müsste man eine Fruchthöhle sehen",
      "Darunter hCG alle 2 Tage: steigt zu langsam",
    ],
    therapie: [
      "Stabil, kleine Schwangerschaft, niedriges hCG: Methotrexat möglich",
      "Sonst Laparoskopie mit Salpingektomie. Kreislauf instabil: sofort operieren",
    ],
    wichtig: [
      "Rhesus negativ: Anti-D geben",
    ],
  },
  { name: "Diabetische Nephropathie",
    faelle: ["kimmelstiel-wilson"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-disorders-of-carbohydrate-metabolism/complications-of-diabetes-mellitus"],
    erkennen: [
      "Albumin-Kreatinin-Quotient ab 30 mg/g, zweimal bestätigt, dazu eGFR. Jährlich messen",
    ],
    therapie: [
      "ACE-Hemmer oder Sartan, SGLT2-Hemmer (eGFR ab 20), Finerenon",
    ],
    wichtig: [
      "Fehlt eine Retinopathie oder ist Blut im Urin: andere Nierenkrankheit suchen",
    ],
  },
  { name: "Diabetischer Fuß",
    faelle: ["diabetischer-fuss", "charcot-fuss"],
    quellen: ["nvl", "msd/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-disorders-of-carbohydrate-metabolism/complications-of-diabetes-mellitus"],
    erkennen: [
      "Monofilament, Stimmgabel, Pulse. Neuropathisch: schmerzlos an der Sohle. Ischämisch: Zehen, kalt",
    ],
    therapie: [
      "Druck völlig entlasten, Débridement, Infekt behandeln, Durchblutung wiederherstellen",
    ],
    wichtig: [
      "Roter, warmer, geschwollener Fuß ohne Wunde: Charcot-Fuß, sofort ruhigstellen",
    ],
  },
  { name: "Neuroendokriner Tumor und Karzinoidsyndrom",
    faelle: ["duenndarm-net", "appendix-carcinoid", "octreoscan-net"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/carcinoid-tumors/carcinoid-syndrome"],
    erkennen: [
      "5-HIES im 24-Stunden-Urin (normal unter 10 mg), Chromogranin A, DOTATATE-PET/CT",
    ],
    therapie: [
      "Operation. Octreotid oder Lanreotid gegen Flush und Durchfall, Radioligandentherapie",
    ],
    wichtig: [
      "Flush heißt meist Lebermetastasen. Echo: rechte Herzklappen. Vor Eingriffen Octreotid",
    ],
  },
  { name: "Lymphödem",
    faelle: ["lymphoedem"],
    quellen: ["msd/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema"],
    erkennen: [
      "Stemmer-Zeichen: Hautfalte am zweiten Zeh nicht abhebbar. Venenthrombose per Sonographie ausschließen",
    ],
    therapie: [
      "Komplexe Entstauung: Lymphdrainage, Kompression, Bewegung, Hautpflege",
    ],
    wichtig: [
      "Diuretika helfen nicht. Häufige Folge: Erysipel",
    ],
  },
  { name: "Urolithiasis",
    faelle: ["nierenausgussstein", "nierenstein-sono", "hydronephrose", "kalziumoxalat-urin", "zystinkristalle", "struvit-urin", "blasenstein"],
    quellen: ["stein", "msd/professional/genitourinary-disorders/urinary-calculi/urinary-calculi"],
    erkennen: [
      "Sonographie, dann natives CT mit niedriger Dosis. Jeden Stein analysieren",
    ],
    therapie: [
      "Bis 5 mm: geht meist von allein ab, Diclofenac, Tamsulosin. Größer: Ureterorenoskopie oder Stoßwelle. Über 2 cm: perkutan",
      "Vorbeugen: 2,5 Liter Urin am Tag. Oxalat: Thiazid, Zitrat. Zystin: alkalisieren, Tiopronin. Struvit: ganz entfernen, Infekt behandeln",
    ],
    wichtig: [
      "Fieber plus Stau: sofort Schiene oder Nephrostomie",
    ],
  },
  { name: "Akutes Koronarsyndrom",
    faelle: ["vorderwandinfarkt", "hinterwandinfarkt", "wellens-syndrom", "de-winter", "papillarmuskelinfarkt", "ventrikelaneurysma", "koronarsklerose"],
    quellen: ["acs", "msd/professional/cardiovascular-disorders/coronary-artery-disease/acute-myocardial-infarction-mi"],
    erkennen: [
      "STEMI: Hebung ab 1 mm in 2 Nachbarableitungen. V2 und V3: Männer 2 mm (unter 40 Jahre 2,5), Frauen 1,5",
      "De-Winter-T und Wellens-T zeigen einen kritischen Verschluss oder eine Engstelle am RIVA ohne Hebung",
    ],
    therapie: [
      "Herzkatheter innerhalb von 90 bis 120 Minuten, sonst Lyse. ASS, Heparin, Prasugrel oder Ticagrelor",
      "Danach: doppelte Plättchenhemmung meist 12 Monate, Statin hoch dosiert, ACE-Hemmer, Betablocker bei schwacher Pumpe",
    ],
    wichtig: [
      "Tag 2 bis 7: Papillarmuskelabriss, Septumdefekt, Ruptur. Später Aneurysma mit bleibender ST-Hebung",
    ],
  },
  { name: "Basalzellkarzinom",
    faelle: ["basalzellkarzinom"],
    quellen: ["bzk", "msd/professional/dermatologic-disorders/cancers-of-the-skin/basal-cell-carcinoma"],
    erkennen: [
      "Perlmuttrand, Gefäße, zentrales Ulkus. Biopsie bestimmt den Typ",
    ],
    therapie: [
      "Exzision mit Kontrolle der Ränder, im Gesicht mikrographisch",
      "Oberflächlich: Imiquimod, photodynamische Therapie. Nicht operabel: Bestrahlung, Hedgehog-Hemmer",
    ],
    wichtig: [
      "Metastasiert fast nie, zerstört aber örtlich",
    ],
  },
  { name: "Bullöses Pemphigoid",
    faelle: ["bulloeses-pemphigoid"],
    quellen: ["pemphigus", "msd/professional/dermatologic-disorders/bullous-diseases/bullous-pemphigoid"],
    erkennen: [
      "Alter Mensch, pralle Blasen, Juckreiz. Direkte Immunfluoreszenz: Band an der Basalmembran",
      "Antikörper gegen BP180 und BP230",
    ],
    therapie: [
      "Clobetasol auf die ganze Haut oder Prednisolon, sparend Doxycyclin, Methotrexat oder Dupilumab",
    ],
    wichtig: [
      "Gliptine und Diuretika als Auslöser prüfen",
    ],
  },
  { name: "Pemphigus vulgaris",
    faelle: ["pemphigus-vulgaris"],
    quellen: ["pemphigus", "msd/professional/dermatologic-disorders/bullous-diseases/pemphigus-vulgaris"],
    erkennen: [
      "Schlaffe Blasen, Erosionen im Mund zuerst, Nikolski-Zeichen positiv",
      "Immunfluoreszenz netzförmig zwischen den Zellen, Antikörper gegen Desmoglein 3 und 1",
    ],
    therapie: [
      "Prednisolon plus Rituximab, sonst Azathioprin oder Mycophenolat",
    ],
    wichtig: [
      "Ohne Therapie tödlich durch Flüssigkeitsverlust und Sepsis",
    ],
  },
  { name: "Atopisches Ekzem",
    faelle: ["atopisches-ekzem"],
    quellen: ["ad", "msd/professional/dermatologic-disorders/dermatitis/atopic-dermatitis-eczema"],
    erkennen: [
      "Klinisch: Juckreiz, typische Stellen (Baby Gesicht, später Beugen), chronisch, Atopie in der Familie",
    ],
    therapie: [
      "Stufe 1 Pflege. 2 und 3 topische Glukokortikoide oder Calcineurininhibitoren. 4 Biologika (Dupilumab) oder JAK-Hemmer",
    ],
    wichtig: [
      "Plötzlich viele gestanzte Erosionen und Fieber: Eczema herpeticatum",
    ],
  },
  { name: "Acne vulgaris",
    faelle: ["acne-vulgaris"],
    quellen: ["akne", "msd/professional/dermatologic-disorders/acne-and-related-disorders/acne-vulgaris"],
    erkennen: [
      "Komedonen, Papeln, Pusteln, Knoten",
    ],
    therapie: [
      "Leicht: Adapalen plus Benzoylperoxid. Mittel: dazu Doxycyclin höchstens 3 Monate",
      "Schwer oder narbig: Isotretinoin",
    ],
    wichtig: [
      "Isotretinoin schädigt das Ungeborene: sichere Verhütung und Schwangerschaftstests. Auf die Stimmung achten",
    ],
  },
  { name: "Erysipel",
    faelle: ["erysipel"],
    quellen: ["haut", "msd/professional/dermatologic-disorders/bacterial-skin-infections/erysipelas"],
    erkennen: [
      "Klinisch: scharf begrenzte, heiße Rötung, Fieber, Schüttelfrost. Eintrittspforte zwischen den Zehen suchen",
    ],
    therapie: [
      "Penicillin für 7 bis 14 Tage, bei Fieber intravenös. Hochlagern, Fußpilz behandeln",
      "Mehrere Rückfälle: Penicillin auf Dauer, Kompression",
    ],
    wichtig: [
      "Schmerz viel stärker als der Befund: nekrotisierende Fasziitis",
    ],
  },
  { name: "Impetigo contagiosa",
    faelle: ["impetigo"],
    quellen: ["haut", "msd/professional/dermatologic-disorders/bacterial-skin-infections/impetigo-and-ecthyma"],
    erkennen: [
      "Klinisch: honiggelbe Krusten im Gesicht. Abstrich bei ausgedehntem Befall",
    ],
    therapie: [
      "Klein: antiseptisch oder Fusidinsäure lokal. Ausgedehnt: Cefalexin",
    ],
    wichtig: [
      "Kindergarten erst wieder 24 Stunden nach Beginn des Antibiotikums",
    ],
  },
  { name: "Epidermale Nekrolyse (SJS und TEN)",
    faelle: ["stevens-johnson-mund", "toxische-epidermale-nekrolyse"],
    quellen: ["en", "msd/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/stevens-johnson-syndrome-sjs-and-toxic-epidermal-necrolysis-ten"],
    erkennen: [
      "Abgelöste Haut: SJS unter 10 %, Übergang 10 bis 30 %, TEN über 30 %. Schleimhäute fast immer befallen",
      "SCORTEN in den ersten 24 Stunden schätzt die Letalität",
    ],
    therapie: [
      "Auslöser sofort absetzen, Verbrennungszentrum, Flüssigkeit, Augenarzt. Ciclosporin wird erwogen",
    ],
    wichtig: [
      "Auslöser in den letzten 4 Wochen: Allopurinol, Carbamazepin, Lamotrigin, Sulfonamide",
    ],
  },
  { name: "Skabies",
    faelle: ["skabies", "kraetzmilbe"],
    quellen: ["msd/professional/dermatologic-disorders/parasitic-skin-infections/scabies"],
    erkennen: [
      "Nächtlicher Juckreiz, Gänge an Fingerzwischenräumen. Dermatoskop: Drachenflieger. Milbe im Geschabsel",
    ],
    therapie: [
      "Permethrin 5 % vom Hals abwärts über Nacht, nach 7 bis 14 Tagen wiederholen. Oder Ivermectin 200 µg/kg zweimal",
      "Alle engen Kontakte gleichzeitig behandeln, Wäsche bei mindestens 50 °C",
    ],
    wichtig: [
      "Juckreiz bleibt noch 2 bis 4 Wochen",
    ],
  },
  { name: "Erfrierung",
    faelle: ["erfrierung"],
    quellen: ["msd/professional/injuries-poisoning/cold-injury/frostbite"],
    erkennen: [
      "Tiefe erst nach dem Aufwärmen erkennbar. Blutige Blasen: tief",
    ],
    therapie: [
      "Zügig in Wasser von 37 bis 39 °C aufwärmen, Schmerzmittel, Tetanusschutz",
      "Tief und unter 24 Stunden: Lyse oder Iloprost erwägen",
    ],
    wichtig: [
      "Nicht reiben. Nicht aufwärmen, wenn es wieder gefrieren kann. Spät amputieren",
    ],
  },
  { name: "Masern",
    faelle: ["masern-exanthem", "koplik", "masernvirus"],
    quellen: ["stiko", "msd/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/measles"],
    erkennen: [
      "Husten, Schnupfen, Bindehautentzündung, Koplik-Flecken, dann Ausschlag ab den Ohren. PCR und IgM",
    ],
    therapie: [
      "Unterstützend, bei Kindern Vitamin A",
      "Nach Kontakt: Impfung in 3 Tagen, Immunglobulin in 6 Tagen",
    ],
    wichtig: [
      "Pneumonie, Enzephalitis, nach Jahren SSPE. Verdacht ist meldepflichtig",
    ],
  },
  { name: "Röteln",
    faelle: ["roeteln"],
    quellen: ["stiko", "msd/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/rubella"],
    erkennen: [
      "Lymphknoten im Nacken, feiner Ausschlag. PCR oder Serologie nötig",
    ],
    therapie: [
      "Symptomatisch",
    ],
    wichtig: [
      "In den ersten 12 Wochen der Schwangerschaft: Herzfehler, Katarakt, Taubheit. Lebendimpfung dann verboten",
    ],
  },
  { name: "Varizellen",
    faelle: ["varizellen"],
    quellen: ["stiko", "msd/professional/infectious-diseases/herpesviruses/chickenpox"],
    erkennen: [
      "Klinisch: Sternenhimmel, alle Stadien zugleich, auch behaarte Kopfhaut",
    ],
    therapie: [
      "Kind: gegen Juckreiz. Risiko: Aciclovir. Immunsuppression: intravenös",
      "Mutter krank 5 Tage vor bis 2 Tage nach der Geburt: Immunglobulin für das Kind",
    ],
    wichtig: [
      "Kein ASS (Reye-Syndrom)",
    ],
  },
  { name: "Herpes zoster",
    faelle: ["herpes-zoster"],
    quellen: ["stiko", "msd/professional/infectious-diseases/herpesviruses/herpes-zoster"],
    erkennen: [
      "Klinisch: Bläschen in einem Dermatom, vorher Schmerz. PCR bei Zweifel",
    ],
    therapie: [
      "Valaciclovir 1000 mg dreimal täglich für 7 Tage, Beginn binnen 72 Stunden. Früh Pregabalin",
      "Kopf, Auge, Immunsuppression: Aciclovir intravenös",
    ],
    wichtig: [
      "Nasenspitze befallen (Hutchinson): Augenarzt. Junge Patienten: HIV-Test",
    ],
  },
  { name: "Diphtherie",
    faelle: ["rachendiphtherie", "diphtherie-gram"],
    quellen: ["msd/professional/infectious-diseases/gram-positive-bacilli/diphtheria"],
    erkennen: [
      "Graue Membran, die beim Ablösen blutet, süßlicher Geruch. Kultur mit Toxinnachweis",
    ],
    therapie: [
      "Antitoxin sofort bei Verdacht, dazu Penicillin oder Makrolid für 14 Tage, isolieren",
    ],
    wichtig: [
      "Myokarditis und Lähmungen nach Wochen",
    ],
  },
  { name: "Malaria",
    faelle: ["malaria-tropica", "plasmodium-vivax", "anopheles"],
    quellen: ["malaria", "msd/professional/infectious-diseases/extraintestinal-protozoa/malaria"],
    erkennen: [
      "Fieber nach Tropenreise: sofort dicker Tropfen und Ausstrich. Negativ: alle 12 bis 24 Stunden wiederholen",
      "Kompliziert: Bewusstsein gestört, Krampf, Schock, Lungenödem, Niere, Hb unter 7, Azidose, Parasiten über 5 %",
    ],
    therapie: [
      "Unkompliziert: Artemether/Lumefantrin oder Atovaquon/Proguanil",
      "Kompliziert: Artesunat intravenös, Intensivstation",
      "P. vivax und ovale: danach Primaquin oder Tafenoquin gegen Hypnozoiten, vorher G6PD testen",
    ],
    wichtig: [
      "Bei jedem Fieber nach Rückkehr aus einem Malariagebiet daran denken",
    ],
  },
  { name: "Lyme-Borreliose",
    faelle: ["erythema-migrans", "zecke", "borrelien-dunkelfeld"],
    quellen: ["lyme", "msd/professional/infectious-diseases/spirochetes/lyme-disease"],
    erkennen: [
      "Erythema migrans ist eine Blickdiagnose, Serologie unnötig",
      "Später: Suchtest plus Immunoblot, bei Neuroborreliose Liquor mit Antikörperindex",
    ],
    therapie: [
      "Früh: Doxycyclin 100 mg zweimal täglich für 10 bis 14 Tage oder Amoxicillin für 14 Tage",
      "Nervensystem: Ceftriaxon oder Doxycyclin 14 bis 21 Tage. Arthritis: 28 bis 30 Tage",
    ],
    wichtig: [
      "Antikörper bleiben jahrelang, sie beweisen keine aktive Krankheit",
    ],
  },
  { name: "HIV-Infektion",
    faelle: ["hiv-rem"],
    quellen: ["sti", "msd/professional/infectious-diseases/human-immunodeficiency-virus-hiv/human-immunodeficiency-virus-hiv-infection"],
    erkennen: [
      "Test der 4. Generation (Antikörper und p24), sicher nach 6 Wochen. Bestätigen mit Immunoblot oder PCR",
      "AIDS: definierende Krankheit oder CD4 unter 200 pro µl (CDC)",
    ],
    therapie: [
      "Alle behandeln: Integrasehemmer plus zwei nukleosidische Hemmer",
      "Nach Kontakt: Prophylaxe am besten in 2 Stunden, höchstens bis 72 Stunden",
    ],
    wichtig: [
      "Unter der Nachweisgrenze ist HIV sexuell nicht übertragbar",
    ],
  },
  { name: "Influenza",
    faelle: ["influenza"],
    quellen: ["stiko", "msd/professional/infectious-diseases/respiratory-viruses/influenza"],
    erkennen: [
      "Plötzlich hohes Fieber, Gliederschmerz, trockener Husten. PCR in der Klinik",
    ],
    therapie: [
      "Oseltamivir in den ersten 48 Stunden bei Risiko oder schwerem Verlauf",
    ],
    wichtig: [
      "Zweite Verschlechterung: bakterielle Pneumonie",
    ],
  },
  { name: "Ebola-Viruskrankheit",
    faelle: ["ebola"],
    quellen: ["msd/professional/infectious-diseases/arboviruses-arenaviridae-and-filoviridae/marburg-and-ebola-virus-infections"],
    erkennen: [
      "Reise oder Kontakt in 21 Tagen plus Fieber. PCR im Hochsicherheitslabor",
    ],
    therapie: [
      "Isolieren, Gesundheitsamt und Sonderisolierstation. Flüssigkeit, monoklonale Antikörper gegen Zaire-Ebolavirus",
    ],
  },
  { name: "Gonorrhö",
    faelle: ["gonokokken"],
    quellen: ["sti", "msd/professional/infectious-diseases/sexually-transmitted-infections-stis/gonorrhea"],
    erkennen: [
      "PCR plus Kultur mit Resistenztest. Mann: Gram-Präparat mit Diplokokken in Leukozyten",
    ],
    therapie: [
      "Ceftriaxon einmalig (in Deutschland 1 bis 2 g), bei möglicher Chlamydieninfektion plus Doxycyclin",
    ],
    wichtig: [
      "Partner mitbehandeln, HIV und Syphilis testen",
    ],
  },
  { name: "Akute myeloische Leukämie",
    faelle: ["aml-auerstaebchen"],
    quellen: ["msd/professional/hematology-and-oncology/leukemias/acute-myeloid-leukemia-aml"],
    erkennen: [
      "Blasten ab 20 %, mit typischer Genetik ab 10 %. Auer-Stäbchen, Durchflusszytometrie, FLT3, NPM1, TP53",
    ],
    therapie: [
      "Fit: Cytarabin 7 Tage plus Anthrazyklin 3 Tage, dann Konsolidierung oder allogene Stammzellen",
      "Nicht fit: Azacitidin plus Venetoclax",
    ],
    wichtig: [
      "Notfälle: Leukostase, Gerinnung, Tumorlyse, Fieber in der Neutropenie",
    ],
  },
  { name: "Akute Promyelozytenleukämie",
    faelle: ["apl"],
    quellen: ["apl", "msd/professional/hematology-and-oncology/leukemias/acute-myeloid-leukemia-aml"],
    erkennen: [
      "Viele Auer-Stäbchen (Faggots), t(15;17) PML::RARA, Verbrauchskoagulopathie",
    ],
    therapie: [
      "ATRA schon beim Verdacht, dann plus Arsentrioxid. Über 90 % heilbar",
    ],
    wichtig: [
      "Früh tödlich durch Hirnblutung: Fibrinogen und Thrombozyten ersetzen",
    ],
  },
  { name: "Hodgkin-Lymphom",
    faelle: ["hodgkin"],
    quellen: ["hodgkin", "msd/professional/hematology-and-oncology/lymphomas/hodgkin-lymphoma"],
    erkennen: [
      "Ganzer Lymphknoten: Hodgkin- und Reed-Sternberg-Zellen, CD30 und CD15 positiv. PET/CT, Stadien I bis IV, A oder B",
    ],
    therapie: [
      "Früh: ABVD, oft mit Bestrahlung. Fortgeschritten: BrECADD oder Schema mit Brentuximab oder Nivolumab",
    ],
    wichtig: [
      "Spätfolgen: Herz, Lunge, Schilddrüse, Zweittumor",
    ],
  },
  { name: "Eisenmangelanämie",
    faelle: ["eisenmangel-ausstrich", "labor-eisenmangel", "koilonychie"],
    quellen: ["eisen", "msd/professional/hematology-and-oncology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia"],
    erkennen: [
      "Ferritin unter 30 µg/l beweist den Mangel. Bei Entzündung kann er bis 100 vorliegen, dann Transferrinsättigung unter 20 %",
    ],
    therapie: [
      "Eisen oral einmal am Tag oder jeden zweiten Tag, noch 3 Monate nach Normalisierung",
      "Intravenös bei Darmkrankheit, Unverträglichkeit oder Eile",
    ],
    wichtig: [
      "Mann und Frau nach der Menopause: Magen- und Darmspiegelung",
    ],
  },
  { name: "Subarachnoidalblutung",
    faelle: ["subarachnoidalblutung", "acom-aneurysma"],
    quellen: ["sab", "msd/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage-sah"],
    erkennen: [
      "Vernichtungskopfschmerz. CT in den ersten 6 Stunden fast sicher, später negativ: Lumbalpunktion. Dann Angiographie",
    ],
    therapie: [
      "Aneurysma früh coilen oder clippen, am besten in 24 Stunden. Nimodipin 21 Tage",
    ],
    wichtig: [
      "Tag 3 bis 10: Vasospasmus. Dazu Hydrozephalus und Hyponatriämie",
    ],
  },
  { name: "Intrazerebrale Blutung",
    faelle: ["intrazerebrale-blutung"],
    quellen: ["icb", "msd/professional/neurologic-disorders/stroke/intracerebral-hemorrhage"],
    erkennen: [
      "Sofort CT mit Angiographie, Gerinnung",
    ],
    therapie: [
      "Blutdruck auf etwa 140 mmHg senken, Gerinnungshemmer antagonisieren, Stroke Unit",
      "Kleinhirnblutung mit Druck: operieren. Ventrikel: Drainage",
    ],
  },
  { name: "Schädel-Hirn-Trauma",
    faelle: ["epiduralhaematom", "subduralhaematom", "schaedelbasisfraktur", "dai", "kontusion", "battle-zeichen"],
    quellen: ["sht", "msd/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi"],
    erkennen: [
      "GCS 13 bis 15 leicht, 9 bis 12 mittel, 3 bis 8 schwer (intubieren)",
      "Epidural: linsenförmig, freies Intervall. Subdural: sichelförmig, Brückenvenen",
      "Schädelbasis: Brillenhämatom, Battle-Zeichen, Liquor aus Nase oder Ohr",
    ],
    therapie: [
      "Epidural mit Symptomen: sofort trepanieren. Subdural akut: operieren ab 5 mm Mittellinienverlagerung oder bei Verschlechterung",
      "Diffuser axonaler Schaden: MRT, nur unterstützend",
    ],
    wichtig: [
      "Weite Pupille auf einer Seite: Einklemmung, sofort handeln",
    ],
  },
  { name: "Zöliakie",
    faelle: ["zoeliakie"],
    quellen: ["zoeliakie", "msd/professional/gastrointestinal-disorders/malabsorption-syndromes/celiac-disease"],
    erkennen: [
      "Transglutaminase-IgA plus Gesamt-IgA unter normaler Kost, dann Duodenalbiopsie (Marsh)",
      "Kinder mit zehnfach erhöhtem Titer und positivem zweitem Test: ohne Biopsie möglich",
    ],
    therapie: [
      "Lebenslang glutenfrei, Eisen, Vitamin D und B12 prüfen",
    ],
    wichtig: [
      "Trotz Diät keine Besserung: Diätfehler, sonst refraktär oder T-Zell-Lymphom",
    ],
  },
  { name: "Akute Pankreatitis",
    faelle: ["pankreatitis-ct", "cullen-zeichen", "grey-turner-zeichen", "pankreaspseudozyste"],
    quellen: ["pankreatitis", "msd/professional/gastrointestinal-disorders/pancreatitis/acute-pancreatitis"],
    erkennen: [
      "Zwei von drei: gürtelförmiger Schmerz, Lipase über das Dreifache, passende Bildgebung",
    ],
    therapie: [
      "Ringer-Laktat, Schmerzmittel, früh essen. Antibiotika nur bei Infektion",
      "Gallenstein mit Cholangitis: ERCP in 24 Stunden, später Cholezystektomie",
      "Pseudozyste: nur bei Beschwerden oder Infekt drainieren",
    ],
    wichtig: [
      "Cullen und Grey-Turner: Blutung, schlechte Prognose",
    ],
  },
  { name: "Peptisches Ulkus und Helicobacter",
    faelle: ["ulcus-duodeni", "helicobacter-rem"],
    quellen: ["msd/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/peptic-ulcer-disease", "msd/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/helicobacter-pylori-infection"],
    erkennen: [
      "Gastroskopie. Magenulkus immer biopsieren und nach Therapie kontrollieren. Helicobacter: Biopsie, Atemtest, Stuhlantigen",
    ],
    therapie: [
      "Protonenpumpenhemmer, NSAR absetzen",
      "Helicobacter: Wismut-Vierfachtherapie (Wismut, Metronidazol, Tetracyclin, PPI), 10 bis 14 Tage",
      "Erfolg frühestens 4 Wochen danach prüfen",
    ],
    wichtig: [
      "Vor dem Test 2 Wochen keinen Protonenpumpenhemmer nehmen",
    ],
  },
  { name: "Primäre Nebennierenrindeninsuffizienz",
    faelle: ["labor-addison", "addison-haut"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/adrenal-disorders/addison-disease"],
    erkennen: [
      "Cortisol am Morgen unter 5 µg/dl bei hohem ACTH beweist. Unklar: ACTH-Test, Anstieg bleibt unter 18 µg/dl",
      "Natrium niedrig, Kalium hoch, Antikörper gegen 21-Hydroxylase",
    ],
    therapie: [
      "Hydrocortison 15 bis 25 mg am Tag plus Fludrocortison 0,05 bis 0,2 mg, Notfallausweis",
      "Fieber: Dosis verdoppeln",
    ],
    wichtig: [
      "Krise: sofort Hydrocortison 100 mg intravenös plus Kochsalz, nicht auf Labor warten",
    ],
  },
  { name: "AV-Knoten-Reentry und WPW-Syndrom",
    faelle: ["avnrt", "wpw"],
    quellen: ["svt", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/reentrant-supraventricular-tachycardias-svt-including-wolff-parkinson-white-syndrome"],
    erkennen: [
      "AVNRT: schmal, regelmäßig, P im Ende des QRS versteckt. WPW: kurze PQ-Zeit, Delta-Welle",
    ],
    therapie: [
      "Modifiziertes Valsalva-Manöver, dann Adenosin 6 mg schnell, sonst 12 mg. Dauerhaft: Ablation",
    ],
    wichtig: [
      "WPW mit Vorhofflimmern (breit, unregelmäßig, sehr schnell): kein Adenosin, Verapamil, Digitalis. Kardioversion oder Ajmalin",
    ],
  },
  { name: "Long-QT und Torsade de pointes",
    faelle: ["long-qt", "torsade"],
    quellen: ["va", "msd/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/long-qt-syndrome-and-torsades-de-pointes-ventricular-tachycardia"],
    erkennen: [
      "QTc über etwa 450 ms beim Mann, 460 bis 470 ms bei der Frau, gefährlich ab 500 ms",
    ],
    therapie: [
      "Torsade: Magnesiumsulfat 2 g intravenös, Kalium hoch halten, Auslöser absetzen. Pulslos: defibrillieren",
      "Angeboren: Betablocker, kein Leistungssport, mit hohem Risiko ICD",
    ],
    wichtig: [
      "Auslöser: Makrolide, Fluorchinolone, Haloperidol, Citalopram, Methadon",
    ],
  },
  { name: "Aortendissektion",
    faelle: ["aortendissektion"],
    quellen: ["dissektion", "msd/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/aortic-dissection"],
    erkennen: [
      "Reißender Schmerz, Pulsunterschied. CT-Angiographie, instabil transösophageales Echo",
    ],
    therapie: [
      "Blutdruck bis 120 mmHg und Puls etwa 60 senken: zuerst Esmolol, dann Vasodilatator, Schmerzmittel",
      "Stanford A: sofort operieren. B: Medikamente, bei Komplikation Stentprothese",
    ],
    wichtig: [
      "Keine Lyse und kein Heparin, auch wenn das EKG wie ein Infarkt aussieht",
    ],
  },
  { name: "Altersbedingte Makuladegeneration",
    faelle: ["amd", "drusen"],
    quellen: ["amd", "msd/professional/eye-disorders/retinal-disorders/age-related-macular-degeneration-amd-or-armd"],
    erkennen: [
      "Drusen, OCT, Angiographie. Verzerrtsehen im Amsler-Gitter: feuchte Form",
    ],
    therapie: [
      "Feucht: Anti-VEGF ins Auge, rasch beginnen",
      "Trocken: Rauchstopp, Nahrungsergänzung nach AREDS2 bei mittlerem Stadium",
    ],
  },
  { name: "Diabetische Retinopathie",
    faelle: ["diabetische-retinopathie"],
    quellen: ["nvl", "msd/professional/eye-disorders/retinal-disorders/diabetic-retinopathy"],
    erkennen: [
      "Nicht proliferativ: Mikroaneurysmen, Blutungen. Proliferativ: neue Gefäße, Glaskörperblutung",
    ],
    therapie: [
      "Zucker und Blutdruck einstellen. Makulaödem: Anti-VEGF. Proliferativ: Laser oder Anti-VEGF",
    ],
    wichtig: [
      "Typ 2 ab Diagnose, Typ 1 ab 5 Jahren regelmäßig zum Augenarzt",
    ],
  },
  { name: "Zentralarterienverschluss",
    faelle: ["zentralarterienverschluss"],
    quellen: ["zav", "msd/professional/eye-disorders/retinal-disorders/central-retinal-artery-occlusion-and-branch-retinal-artery-occlusion"],
    erkennen: [
      "Plötzlich schmerzlos blind, blasse Netzhaut, kirschroter Fleck",
    ],
    therapie: [
      "Wie einen Schlaganfall behandeln: sofort Stroke Unit, Karotis, Vorhofflimmern suchen",
      "Augendruck senken und Massage sind kaum belegt",
    ],
    wichtig: [
      "BSG und CRP: Riesenzellarteriitis, dann sofort Methylprednisolon",
    ],
  },
  { name: "Cholezystolithiasis und Cholezystitis",
    faelle: ["cholezystitis-sono", "gallenstein"],
    quellen: ["galle", "msd/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/acute-cholecystitis"],
    erkennen: [
      "Murphy-Zeichen, Fieber, CRP. Sonographie: Wand über 3 mm, Flüssigkeit, Stein",
    ],
    therapie: [
      "Steine ohne Beschwerden: nichts tun. Koliken: elektive Cholezystektomie",
      "Akute Entzündung: Antibiotikum und laparoskopische Cholezystektomie, nach deutscher Leitlinie in 24 Stunden",
    ],
  },
  { name: "Akute Otitis media",
    faelle: ["akute-otitis-media"],
    quellen: ["hno", "msd/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otitis-media-acute"],
    erkennen: [
      "Plötzlicher Ohrenschmerz, rotes vorgewölbtes Trommelfell",
    ],
    therapie: [
      "Schmerzmittel, 2 bis 3 Tage abwarten. Amoxicillin sofort: unter 6 Monaten, beidseits unter 2 Jahren, starke Krankheit, Ausfluss",
    ],
    wichtig: [
      "Abstehendes Ohr, Schmerz dahinter: Mastoiditis",
    ],
  },
  { name: "Melanozytäre Nävi",
    faelle: ["blauer-naevus", "halo-naevus", "kongenitaler-naevus", "spitz-naevus"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/gutartige-hauttumoren-wucherungen-und-vaskul%C3%A4re-l%C3%A4sionen/n%C3%A4vi-muttermale"],
    erkennen: [
      "ABCDE prüfen, Dermatoskopie. Verdächtig: neu nach dem 30. Geburtstag, Veränderung, Jucken, Bluten",
      "Blauer Nävus: stahlblau, gleichmäßig. Halo-Nävus: weißer Ring. Spitz-Nävus: rosa oder dunkler Knoten beim Kind",
    ],
    therapie: [
      "Unauffällig: lassen. Verdächtig: ganz herausschneiden und histologisch untersuchen",
    ],
    wichtig: [
      "Kongenitaler Riesennävus über 20 cm: erhöhtes Melanomrisiko, regelmäßig kontrollieren. Halo-Nävus beim Erwachsenen: ganze Haut auf ein Melanom absuchen",
    ],
  },
  { name: "Epidermoidzyste",
    faelle: ["epidermoidzyste"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/gutartige-hauttumoren-wucherungen-und-vaskul%C3%A4re-l%C3%A4sionen/kutane-zysten"],
    erkennen: [
      "Verschieblicher Knoten mit zentralem Punkt, Inhalt käsig",
    ],
    therapie: [
      "Mit der ganzen Kapsel ausschneiden. Entzündet: erst eröffnen, später entfernen",
    ],
  },
  { name: "Lipom",
    faelle: ["lipom"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/gutartige-hauttumoren-wucherungen-und-vaskul%C3%A4re-l%C3%A4sionen/lipome"],
    erkennen: [
      "Klinisch: weich, verschieblich, schmerzlos",
    ],
    therapie: [
      "Keine nötig, bei Beschwerden ausschälen",
    ],
    wichtig: [
      "Schnelles Wachstum, über 5 cm oder unter der Faszie: Bildgebung und Biopsie wegen Liposarkom",
    ],
  },
  { name: "Seborrhoische Keratose",
    faelle: ["seborrhoische-keratose"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/gutartige-hauttumoren-wucherungen-und-vaskul%C3%A4re-l%C3%A4sionen/seborrhoische-keratosen"],
    erkennen: [
      "Wie aufgeklebt, Hornpfropfen in der Dermatoskopie",
    ],
    therapie: [
      "Nur wenn sie stört: Kürettage oder Kryotherapie",
    ],
    wichtig: [
      "Plötzlich sehr viele mit Juckreiz: Leser-Trélat-Zeichen, nach einem Tumor suchen",
    ],
  },
  { name: "Dermatofibrom",
    faelle: ["dermatofibrom-histo"],
    quellen: ["msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/dermatofibromas"],
    erkennen: [
      "Fester bräunlicher Knoten, meist am Bein, sinkt beim Zusammendrücken ein (Fitzpatrick-Zeichen)",
    ],
    therapie: [
      "Keine nötig. Bei Zweifel ausschneiden",
    ],
  },
  { name: "Lymphatische Malformation",
    faelle: ["lymphangiom"],
    quellen: ["msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/lymphatic-malformations"],
    erkennen: [
      "Froschlaichartige Bläschen oder weiche Schwellung. Ultraschall und MRT zeigen die Tiefe",
    ],
    therapie: [
      "Oft keine. Störend: Sklerotherapie, ausgedehnt Sirolimus",
    ],
  },
  { name: "Infantiles Hämangiom",
    faelle: ["infantiles-haemangiom"],
    quellen: ["haemangiom", "msd/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/infantile-hemangiomas"],
    erkennen: [
      "Erscheint in den ersten Lebenswochen, wächst schnell, bildet sich über Jahre zurück",
    ],
    therapie: [
      "Unkompliziert: beobachten",
      "Auge, Mund, Atemweg, Ulkus oder Entstellung: Propranolol oral, früh beginnen",
    ],
    wichtig: [
      "Viele Herde: Leber schallen. Über der Lendenwirbelsäule: Fehlbildung des Rückenmarks. Großes Gesichtshämangiom: PHACE",
    ],
  },
  { name: "Lichen simplex und Prurigo nodularis",
    faelle: ["lichen-simplex", "prurigo-nodularis"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/dermatitis/lichen-simplex-chronicus"],
    erkennen: [
      "Vergröberte Haut oder Knoten durch Kratzen, dort wo die Hand hinkommt (Rücken in der Mitte frei)",
      "Ursache des Juckreizes suchen: Niere, Leber, Eisen, Schilddrüse, Lymphom, HIV",
    ],
    therapie: [
      "Starke topische Glukokortikoide unter Okklusion, Juck-Kratz-Kreislauf brechen",
      "Prurigo: UVB, Dupilumab oder Nemolizumab",
    ],
  },
  { name: "Dyshidrotisches Ekzem",
    faelle: ["dyshidrose"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/dermatitis/hand-und-fu%C3%9Fekzem"],
    erkennen: [
      "Juckende, tief sitzende Bläschen an Fingerseiten und Handflächen. Füße ansehen: Tinea?",
    ],
    therapie: [
      "Topische Glukokortikoide, Pflege, Auslöser meiden, Phototherapie, schwer Alitretinoin",
    ],
  },
  { name: "Keratosis pilaris",
    faelle: ["keratosis-pilaris"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/verhornungsst%C3%B6rungen/keratosis-pilaris"],
    erkennen: [
      "Klinisch: Reibeisenhaut an Oberarmen und Oberschenkeln",
    ],
    therapie: [
      "Harmlos. Creme mit Harnstoff oder Salicylsäure",
    ],
  },
  { name: "Pseudofolliculitis barbae",
    faelle: ["pseudofolliculitis"],
    quellen: ["msd/de/profi/erkrankungen-der-haut/erkrankungen-der-haare/pseudofolliculitis-barbae"],
    erkennen: [
      "Papeln nach der Rasur bei krausem Haar, eingewachsene Haare",
    ],
    therapie: [
      "Rasur aussetzen, Haar freilegen, kurz mildes Glukokortikoid. Dauerhaft: Laser",
    ],
  },
  { name: "Eingewachsener Nagel",
    faelle: ["unguis-incarnatus"],
    quellen: ["msd/professional/dermatologic-disorders/nail-disorders/ingrown-toenail"],
    erkennen: [
      "Klinisch, meist Großzeh",
    ],
    therapie: [
      "Leicht: Watte oder Tape, weite Schuhe, Nagel gerade schneiden",
      "Schwer: Keilexzision mit Verödung der Matrix durch Phenol",
    ],
    wichtig: [
      "Diabetes und Durchblutungsstörung vorher ausschließen",
    ],
  },
  { name: "Melasma und Lentigo solaris",
    faelle: ["melasma", "lentigo-solaris"],
    quellen: ["msd/professional/dermatologic-disorders/pigmentation-disorders/hyperpigmentation"],
    erkennen: [
      "Melasma: symmetrisch im Gesicht, durch Sonne, Schwangerschaft, Pille. Wood-Licht zeigt oberflächliches Pigment",
      "Lentigo solaris: scharf begrenzter brauner Fleck auf Sonnenhaut",
    ],
    therapie: [
      "Sonnenschutz. Melasma: Hydrochinon, Tretinoin und Glukokortikoid kombiniert, Azelainsäure",
      "Lentigo: Kryotherapie oder Laser",
    ],
    wichtig: [
      "Unregelmäßiger dunkler Fleck im Gesicht: vor dem Laser Lentigo maligna ausschließen",
    ],
  },
  { name: "Okulokutaner Albinismus",
    faelle: ["albinismus"],
    quellen: ["msd/professional/dermatologic-disorders/pigmentation-disorders/albinism"],
    erkennen: [
      "Helle Haut und Haare, Nystagmus, schlechtes Sehen. Gentest",
    ],
    therapie: [
      "Strikter Sonnenschutz, Hautkontrollen, Sehhilfen",
    ],
    wichtig: [
      "Melanome sind oft ohne Pigment. Blutungsneigung: Hermansky-Pudlak-Syndrom",
    ],
  },
  { name: "Pilonidalsinus",
    faelle: ["pilonidalsinus"],
    quellen: ["msd/professional/gastrointestinal-disorders/anorectal-disorders/pilonidal-disease"],
    erkennen: [
      "Klinisch: Grübchen in der Gesäßfalte, oft mit Haaren",
    ],
    therapie: [
      "Abszess spalten. Danach Pit-Picking oder Exzision, große Defekte mit Lappen neben der Mittellinie decken",
    ],
  },
  { name: "Mastozytose",
    faelle: ["urticaria-pigmentosa"],
    quellen: ["msd/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/mastocytosis"],
    erkennen: [
      "Darier-Zeichen: Reiben lässt den Fleck anschwellen. Beim Kind meist nur die Haut",
      "Systemisch: 1 Haupt- und 1 Nebenkriterium oder 3 Nebenkriterien, dazu gehören KIT D816V und Tryptase über 20 ng/ml",
    ],
    therapie: [
      "H1- und H2-Blocker, Auslöser meiden. Fortgeschritten: Avapritinib oder Midostaurin",
    ],
    wichtig: [
      "Notfallset mit Adrenalin für alle Erwachsenen, Vorsicht bei Insektenstich und Narkose",
    ],
  },
  { name: "Kutane Vaskulitis und IgA-Vaskulitis",
    faelle: ["palpable-purpura"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/cutaneous-vasculitis", "msd/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/immunoglobulin-a-associated-vasculitis-igav"],
    erkennen: [
      "Tastbare Purpura, lässt sich nicht wegdrücken. Biopsie 24 bis 48 Stunden nach Beginn mit Immunfluoreszenz",
      "Urin, Kreatinin, Hepatitis B und C, ANCA, Kryoglobuline, Komplement",
    ],
    therapie: [
      "Auslöser behandeln, schonen. Hartnäckig: Colchicin oder Dapson",
      "IgA-Vaskulitis beim Kind: nur Symptome, Urin 6 Monate kontrollieren",
    ],
    wichtig: [
      "Fieber mit Purpura: Meningokokken, sofort Antibiotikum",
    ],
  },
  { name: "Akute generalisierte exanthematische Pustulose",
    faelle: ["agep"],
    quellen: ["msd/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/drug-eruptions-and-reactions"],
    erkennen: [
      "Hunderte kleine sterile Pusteln auf roter Haut, Fieber, Beginn Stunden bis Tage nach dem Medikament",
    ],
    therapie: [
      "Auslöser absetzen (meist Antibiotikum), topische Glukokortikoide. Heilt in 1 bis 2 Wochen",
    ],
    wichtig: [
      "Lebenslang meiden",
    ],
  },
  { name: "Pityriasis lichenoides",
    faelle: ["pleva"],
    quellen: ["msd/professional/dermatologic-disorders/psoriasis-and-scaling-diseases/pityriasis-lichenoides"],
    erkennen: [
      "Schübe von Papeln mit Krusten, alle Stadien nebeneinander. Biopsie",
    ],
    therapie: [
      "UVB, Erythromycin oder Doxycyclin, topische Glukokortikoide",
    ],
  },
  { name: "Pernionen",
    faelle: ["pernionen"],
    quellen: ["msd/professional/injuries-poisoning/cold-injury/nonfreezing-tissue-injuries"],
    erkennen: [
      "Juckende rote bis violette Schwellungen nach feuchter Kälte über dem Gefrierpunkt",
    ],
    therapie: [
      "Warm und trocken halten, Rauchstopp, topische Glukokortikoide, Nifedipin",
    ],
    wichtig: [
      "Hartnäckig: Lupus ausschließen (ANA)",
    ],
  },
  { name: "Plattenepithelkarzinom der Haut",
    faelle: ["plattenepithelkarzinom-haut"],
    quellen: ["pek", "msd/professional/dermatologic-disorders/cancers-of-the-skin/squamous-cell-carcinoma"],
    erkennen: [
      "Verhornender Knoten oder Ulkus auf Sonnenhaut. Biopsie, Lymphknoten tasten und schallen",
    ],
    therapie: [
      "Ausschneiden mit Kontrolle der Ränder, sonst Bestrahlung. Fortgeschritten: Cemiplimab",
    ],
    wichtig: [
      "Hohes Risiko: Ohr, Lippe, über 6 mm tief, Nerveneinbruch, Immunsuppression",
    ],
  },
  { name: "Aktinische Keratose",
    faelle: ["aktinische-keratose", "cornu-cutaneum"],
    quellen: ["pek", "msd/professional/dermatologic-disorders/reactions-to-sunlight/chronic-effects-of-sunlight"],
    erkennen: [
      "Raue, schuppende Rötung auf Sonnenhaut, man fühlt sie besser, als man sie sieht",
      "Hauthorn: Basis immer histologisch untersuchen",
    ],
    therapie: [
      "Einzeln: Kryotherapie. Feld: 5-Fluorouracil, Imiquimod, photodynamische Therapie",
    ],
    wichtig: [
      "Vorstufe des Plattenepithelkarzinoms. Hart, schmerzhaft oder wachsend: Biopsie",
    ],
  },
  { name: "Alopecia areata",
    faelle: ["alopecia-areata"],
    quellen: ["aa", "msd/professional/dermatologic-disorders/hair-disorders/alopecia-areata"],
    erkennen: [
      "Runde kahle Stelle ohne Narbe, Ausrufezeichenhaare. Schilddrüse prüfen",
    ],
    therapie: [
      "Klein: Glukokortikoid topisch oder in den Herd. Ausgedehnt: JAK-Hemmer (Baricitinib, Ritlecitinib)",
    ],
  },
  { name: "Nekrotisierende Fasziitis und Gasbrand",
    faelle: ["nekrotisierende-fasziitis", "gasbrand"],
    quellen: ["haut", "msd/professional/dermatologic-disorders/bacterial-skin-infections/necrotizing-soft-tissue-infection"],
    erkennen: [
      "Schmerz viel stärker als der Befund, schnelle Ausbreitung, Schock, livide Haut, Knistern",
      "Diagnose stellt der Chirurg beim Aufschneiden",
    ],
    therapie: [
      "Sofort radikal débridieren, nach 24 Stunden erneut",
      "Breites Antibiotikum plus Clindamycin, Intensivstation",
    ],
    wichtig: [
      "Bildgebung darf die Operation nie verzögern",
    ],
  },
  { name: "Vulgäre Warzen",
    faelle: ["verruca-vulgaris", "hpv-tem"],
    quellen: ["msd/professional/dermatologic-disorders/viral-skin-diseases/warts"],
    erkennen: [
      "Klinisch: raue Papel, beim Abtragen schwarze Punkte (Kapillaren)",
    ],
    therapie: [
      "Salicylsäure über Wochen, Kryotherapie. Abwarten ist erlaubt",
    ],
    wichtig: [
      "Im Alter hartnäckig und einzeln: Plattenepithelkarzinom ausschließen",
    ],
  },
  { name: "Nagelveränderungen",
    faelle: ["beau-reil-furchen", "mees-linien", "muehrcke-linien", "leukonychie", "onycholyse", "melanonychia-striata", "subunguales-haematom"],
    quellen: ["msd/professional/dermatologic-disorders/nail-disorders/nail-deformities-and-dystrophies"],
    erkennen: [
      "Beau-Reil: Querrille nach Infekt, Trauma oder Chemotherapie. Abstand vom Nagelwall zeigt den Zeitpunkt (Finger etwa 3 mm im Monat)",
      "Mees: weiße Querstreifen im Nagel, wachsen mit (Arsen, Thallium, Chemotherapie)",
      "Muehrcke: weiße Bänder im Nagelbett, wachsen nicht mit, verschwinden auf Druck (niedriges Albumin)",
      "Terry-Nagel: fast ganz weiß (Leberzirrhose, Herzinsuffizienz)",
      "Onycholyse: Psoriasis, Schilddrüse, Pilz, Tetrazyklin plus Sonne, Nässe",
    ],
    therapie: [
      "Ursache behandeln. Frisches schmerzhaftes Hämatom: Nagel anbohren",
    ],
    wichtig: [
      "Dunkler Längsstreifen, der breiter wird oder den Nagelwall färbt: Biopsie der Matrix. Fleck, der nicht herauswächst: Melanom",
    ],
  },
  { name: "Hidradenitis suppurativa",
    faelle: ["hidradenitis-suppurativa"],
    quellen: ["hs", "msd/professional/dermatologic-disorders/acne-and-related-disorders/hidradenitis-suppurativa"],
    erkennen: [
      "Hurley I: Abszesse ohne Fisteln. II: einzelne Fisteln und Narben. III: ganze Region verbunden",
    ],
    therapie: [
      "I: Clindamycin topisch. II: Doxycyclin, Clindamycin plus Rifampicin",
      "Mittel bis schwer: Adalimumab, Secukinumab oder Bimekizumab. Fisteln weit ausschneiden",
    ],
    wichtig: [
      "Rauchstopp und Abnehmen. Nur Aufschneiden heilt nicht",
    ],
  },
  { name: "Angioödem",
    faelle: ["angiooedem-zunge"],
    quellen: ["hae", "msd/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/angioedema"],
    erkennen: [
      "Mit Quaddeln und Juckreiz: Histamin. Ohne Quaddeln, über Stunden, Bauchkoliken: Bradykinin (ACE-Hemmer, hereditär)",
      "Hereditär: C4 niedrig, C1-Esterase-Inhibitor niedrig oder ohne Funktion",
    ],
    therapie: [
      "Histamin: Antihistaminikum, Glukokortikoid, bei Anaphylaxie Adrenalin",
      "Bradykinin: C1-Inhibitor-Konzentrat oder Icatibant, ACE-Hemmer für immer absetzen",
    ],
    wichtig: [
      "Adrenalin und Kortison wirken bei Bradykinin nicht. Zunge oder Kehlkopf: früh intubieren",
    ],
  },
  { name: "Hyperlipidämie und Xanthome",
    faelle: ["xanthelasmen", "tuberoeses-xanthom", "arcus-corneae", "lipaemie"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/lipid-disorders/dyslipidemia"],
    erkennen: [
      "Xanthome an Sehnen, tuberöse Xanthome und Arcus vor dem 45. Lebensjahr: hohes LDL. Eruptive Xanthome: sehr hohe Triglyzeride",
      "Familiäre Hypercholesterinämie: LDL über 190 mg/dl, Sehnenxanthome, früher Infarkt in der Familie, Gentest",
    ],
    therapie: [
      "Statin, dann Ezetimib, Bempedoinsäure, PCSK9-Hemmer. Homozygot: LDL-Apherese",
      "Triglyzeride: kein Alkohol, Diabetes einstellen, Fibrat oder Omega-3",
    ],
    wichtig: [
      "Triglyzeride über 500, vor allem über 1000 mg/dl: Pankreatitis. Familie mituntersuchen",
    ],
  },
  { name: "Hypokalzämie und Pseudohypoparathyreoidismus",
    faelle: ["trousseau-zeichen", "pseudohypoparathyreoidismus"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypocalcemia"],
    erkennen: [
      "Trousseau: Manschette 20 mmHg über systolisch für 3 Minuten, Hand verkrampft (sensibler als Chvostek)",
      "Ionisiertes Kalzium, Phosphat, Magnesium, Parathormon. EKG: lange QT-Zeit",
      "Pseudohypoparathyreoidismus: Kalzium tief, Phosphat hoch, Parathormon hoch, kurze Metakarpalia, GNAS",
    ],
    therapie: [
      "Akut: Kalziumglukonat 10 %, 10 ml über 10 Minuten. Dauerhaft Kalzium und Calcitriol",
    ],
    wichtig: [
      "Magnesiummangel zuerst ausgleichen. Vorsicht unter Digitalis",
    ],
  },
  { name: "Gynäkomastie",
    faelle: ["gynaekomastie"],
    quellen: ["msd/professional/genitourinary-disorders/male-reproductive-endocrinology-and-related-disorders/gynecomastia"],
    erkennen: [
      "Tasten: Drüse unter der Mamille oder nur Fett. Medikamente fragen (Spironolacton, Anabolika)",
      "Testosteron, LH, Östradiol, hCG, Leber, Schilddrüse. Hoden tasten und schallen",
    ],
    therapie: [
      "Pubertät: abwarten. Frisch und schmerzhaft: Tamoxifen. Alt: Operation",
    ],
    wichtig: [
      "Einseitig, hart, Sekret: Mammakarzinom. hCG hoch: Hodentumor",
    ],
  },
  { name: "Diabetische Ketoazidose",
    faelle: ["labor-dka"],
    quellen: ["dka", "msd/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-disorders-of-carbohydrate-metabolism/diabetic-ketoacidosis-dka"],
    erkennen: [
      "Glukose über 200 mg/dl oder bekannter Diabetes, Ketone, pH unter 7,30 oder Bikarbonat unter 18",
    ],
    therapie: [
      "Zuerst Flüssigkeit (etwa 1 Liter in der ersten Stunde), dann Insulin 0,1 IE pro kg und Stunde",
      "Kalium zugeben, sobald es unter 5 liegt. Unter etwa 3,5 mmol/l erst Kalium, dann Insulin",
      "Glukose unter 250: Glukoselösung dazu, Insulin weiter, bis die Azidose weg ist",
    ],
    wichtig: [
      "SGLT2-Hemmer: Ketoazidose auch bei fast normalem Zucker. Kinder: Hirnödem",
    ],
  },
  { name: "Schilddrüsenkarzinom",
    faelle: ["papillaeres-sd-karzinom", "medullaeres-sd-karzinom", "anaplastisch-sono"],
    quellen: ["schilddruese", "msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/thyroid-cancers"],
    erkennen: [
      "Sonographie (echoarm, Mikrokalk, unscharf), Feinnadelpunktion. Medullär: Calcitonin und RET-Test bei allen",
    ],
    therapie: [
      "Papillär: klein Hemithyreoidektomie oder beobachten, sonst Thyreoidektomie, je nach Risiko Radioiod",
      "Medullär: Thyreoidektomie mit zentralen Lymphknoten, vorher Phäochromozytom ausschließen",
      "Anaplastisch: sofort BRAF testen (Dabrafenib plus Trametinib), Bestrahlung, Atemweg sichern",
    ],
  },
  { name: "Struma",
    faelle: ["struma"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/thyroid-disorders/simple-nontoxic-goiter"],
    erkennen: [
      "TSH und Sonographie. Knoten über 1 cm mit niedrigem TSH: Szintigraphie",
    ],
    therapie: [
      "Jodmangel: Jodsalz, Jodid. Druck auf Luft- oder Speiseröhre oder Verdacht: Operation. Sonst Radioiod möglich",
    ],
    wichtig: [
      "Schnelles Wachstum oder Heiserkeit: Karzinom ausschließen",
    ],
  },
  { name: "Pterygium und Pinguecula",
    faelle: ["pterygium", "pinguecula"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/pinguecula-and-pterygium"],
    erkennen: [
      "Pinguecula: gelber Hügel neben der Hornhaut. Pterygium: wächst als Dreieck auf die Hornhaut",
    ],
    therapie: [
      "Tränenersatz, Sonnenbrille. Pterygium bei Wachstum zur Pupille: Operation mit Bindehauttransplantat",
    ],
  },
  { name: "Hornhauterosion",
    faelle: ["erosio-corneae"],
    quellen: ["msd/professional/injuries-poisoning/eye-trauma/corneal-abrasions-and-foreign-bodies"],
    erkennen: [
      "Fluoreszein leuchtet grün unter blauem Licht. Oberlid umdrehen und nach Fremdkörper suchen",
    ],
    therapie: [
      "Antibiotische Salbe, Schmerzmittel, Kontrolle am nächsten Tag. Kontaktlinsen weg",
    ],
    wichtig: [
      "Lokalanästhetikum nie mitgeben, kein Kortison. Hammer und Meißel: CT wegen Splitter im Auge",
    ],
  },
  { name: "Retinaler Venenverschluss",
    faelle: ["venenastverschluss"],
    quellen: ["rvv", "msd/professional/eye-disorders/retinal-disorders/central-retinal-vein-occlusion-and-branch-retinal-vein-occlusion"],
    erkennen: [
      "Schmerzloser Sehverlust, streifige Blutungen in einem Sektor (Ast) oder überall (Zentralvene). OCT",
    ],
    therapie: [
      "Makulaödem: Anti-VEGF oder Dexamethason-Implantat. Neue Gefäße: Laser",
    ],
    wichtig: [
      "Blutdruck, Diabetes, Augendruck prüfen. Unter 50: Gerinnung und Blutbild",
    ],
  },
  { name: "Epiretinale Membran",
    faelle: ["epiretinale-membran"],
    quellen: ["msd/professional/eye-disorders/retinal-disorders/epiretinal-membrane"],
    erkennen: [
      "Verzerrtsehen, OCT zeigt das gefaltete Häutchen",
    ],
    therapie: [
      "Meist beobachten. Bei störendem Verlust: Vitrektomie mit Peeling",
    ],
  },
  { name: "Aderhautmelanom",
    faelle: ["aderhautmelanom"],
    quellen: ["msd/professional/eye-disorders/retinal-disorders/cancers-affecting-the-retina"],
    erkennen: [
      "Fundus, Ultraschall (pilzförmig), OCT. Biopsie nicht zwingend",
    ],
    therapie: [
      "Klein bis mittel: Brachytherapie oder Protonen. Groß: Auge entfernen",
    ],
    wichtig: [
      "Metastasen fast immer in der Leber, noch nach Jahren. Mit HLA-A*02:01: Tebentafusp",
    ],
  },
  { name: "Stauungspapille",
    faelle: ["stauungspapille", "drusenpapille-ct"],
    quellen: ["iih", "msd/professional/eye-disorders/optic-nerve-disorders/papilledema"],
    erkennen: [
      "Beidseits unscharfe, erhabene Papille. Sofort MRT mit Darstellung der Venen, dann Lumbalpunktion mit Druckmessung",
      "Drusenpapille: Kalk leuchtet in Autofluoreszenz und Ultraschall, Gefäße bleiben sichtbar",
    ],
    therapie: [
      "Ursache behandeln. Idiopathisch: abnehmen, Acetazolamid",
    ],
    wichtig: [
      "Ohne Therapie droht Blindheit",
    ],
  },
  { name: "Anteriore Uveitis",
    faelle: ["hintere-synechien"],
    quellen: ["uveitis", "msd/professional/eye-disorders/uveitis-and-related-disorders/overview-of-uveitis"],
    erkennen: [
      "Schmerz, Lichtscheu, ziliare Röte. Spaltlampe: Zellen und Eiweiß in der Vorderkammer",
      "HLA-B27, Sarkoidose, Syphilis, Herpes. Kinder: juvenile idiopathische Arthritis (verläuft ohne Schmerz)",
    ],
    therapie: [
      "Prednisolontropfen stündlich plus Pupille weitstellen (verhindert Synechien)",
    ],
  },
  { name: "Herpes-simplex-Keratitis",
    faelle: ["herpes-keratitis"],
    quellen: ["hsv", "msd/professional/eye-disorders/corneal-disorders/herpes-simplex-keratitis"],
    erkennen: [
      "Bäumchen in der Fluoreszeinfärbung, Hornhaut weniger empfindlich",
    ],
    therapie: [
      "Oberflächlich: Ganciclovir-Gel oder Aciclovir topisch oder oral. Stroma: Aciclovir oral plus Glukokortikoid",
    ],
    wichtig: [
      "Kortison bei der Bäumchenform ist verboten",
    ],
  },
  { name: "Strabismus",
    faelle: ["esotropie"],
    quellen: ["msd/professional/pediatrics/eye-defects-and-conditions-in-children/strabismus"],
    erkennen: [
      "Hornhautreflexe, Abdecktest, Refraktion in Mydriasis",
    ],
    therapie: [
      "Brille, gutes Auge abkleben, dann Operation",
    ],
    wichtig: [
      "Jedes schielende Kind: Fundus ansehen (Retinoblastom, Katarakt). Amblyopie ist nach etwa 8 Jahren kaum noch behandelbar",
    ],
  },
  { name: "Anisokorie",
    faelle: ["anisokorie", "ptosis"],
    quellen: ["msd/professional/eye-disorders/symptoms-of-ophthalmologic-disorders/anisocoria"],
    erkennen: [
      "Im Dunkeln größerer Unterschied: kleine Pupille krank (Horner). Im Hellen größer: weite Pupille krank",
      "Bis 1 mm, überall gleich: physiologisch",
      "Ptosis: Okulomotorius (weite Pupille), Horner (enge), Myasthenie (wechselnd), Alter",
    ],
    wichtig: [
      "Weite Pupille mit Ptosis und Doppelbildern: Aneurysma der A. communicans posterior, sofort Angiographie",
    ],
  },
  { name: "Vestibularisschwannom",
    faelle: ["vestibularisschwannom", "schwannom-histo"],
    quellen: ["msd/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-schwannoma"],
    erkennen: [
      "Einseitige Hörminderung, Tinnitus. Audiogramm seitenungleich: MRT mit Kontrast",
    ],
    therapie: [
      "Klein: MRT-Kontrollen. Wachsend: Operation oder stereotaktische Bestrahlung",
    ],
    wichtig: [
      "Beidseits oder unter 30 Jahren: NF2 testen",
    ],
  },
  { name: "Gliome und Ependymom",
    faelle: ["glioblastom", "oligodendrogliom", "ependymom"],
    quellen: ["gliom", "msd/professional/neurologic-disorders/intracranial-and-spinal-tumors/gliomas"],
    erkennen: [
      "Diagnose heute molekular: Glioblastom IDH-Wildtyp, Oligodendrogliom IDH-Mutation plus 1p/19q-Verlust",
      "MGMT-Methylierung sagt voraus, ob Temozolomid wirkt",
    ],
    therapie: [
      "Glioblastom: sicher maximal resezieren, 60 Gy plus Temozolomid, Tumortherapiefelder",
      "Oligodendrogliom: Resektion, dann je nach Risiko beobachten oder Bestrahlung plus Chemotherapie. Bei IDH-Mutation Grad 2: Vorasidenib",
      "Ependymom: vollständige Resektion, bei hohem Grad Bestrahlung",
    ],
  },
  { name: "Ischämischer Schlaganfall",
    faelle: ["lakunaer", "moyamoya"],
    quellen: ["msd/professional/neurologic-disorders/stroke/ischemic-stroke"],
    erkennen: [
      "Sofort CT mit Angiographie. Lakune: bis 1,5 cm, tief, durch Hypertonie oder Diabetes, keine Rindenzeichen",
    ],
    therapie: [
      "Lyse bis 4,5 Stunden, Blutdruck vorher unter 185/110 mmHg. Großer Verschluss: Thrombektomie, mit Bildauswahl bis 24 Stunden",
      "Danach ASS oder Clopidogrel, Statin (LDL unter 70 mg/dl), bei Vorhofflimmern Antikoagulation",
      "Moyamoya: Bypass-Operation",
    ],
    wichtig: [
      "Blutzucker immer zuerst messen",
    ],
  },
  { name: "Hirnabszess",
    faelle: ["hirnabszess"],
    quellen: ["hirnabszess", "msd/professional/neurologic-disorders/brain-infections/brain-abscess"],
    erkennen: [
      "Ringförmige Anreicherung, in der Diffusion hell (Tumor meist nicht). Quelle suchen: Ohr, Zahn, Herz, Lunge",
    ],
    therapie: [
      "Punktion oder Ausräumung plus Ceftriaxon und Metronidazol, 4 bis 8 Wochen",
    ],
    wichtig: [
      "Keine Lumbalpunktion bei Raumforderung",
    ],
  },
  { name: "Herpes-simplex-Enzephalitis",
    faelle: ["herpesenzephalitis"],
    quellen: ["enzephalitis", "msd/professional/neurologic-disorders/brain-infections/encephalitis"],
    erkennen: [
      "Fieber, Wesensänderung, Krampf. MRT: Schläfenlappen. PCR im Liquor, negativ nach 48 bis 72 Stunden wiederholen",
    ],
    therapie: [
      "Aciclovir 10 mg pro kg dreimal täglich intravenös, sofort, mindestens 14 Tage",
    ],
    wichtig: [
      "Rückfall Wochen später: Anti-NMDA-Rezeptor-Enzephalitis",
    ],
  },
  { name: "Hippocampussklerose",
    faelle: ["hippocampussklerose"],
    quellen: ["msd/professional/neurologic-disorders/seizure-disorders/seizure-disorders"],
    erkennen: [
      "Aufsteigendes Gefühl aus dem Bauch, Schmatzen, Nesteln. MRT: kleiner, heller Hippocampus. Video-EEG",
    ],
    therapie: [
      "Lamotrigin oder Levetiracetam. Zwei Mittel erfolglos: Operation, danach etwa 60 % anfallsfrei",
    ],
  },
  { name: "Angeborener Hydrozephalus",
    faelle: ["dandy-walker"],
    quellen: ["msd/professional/pediatrics/congenital-neurologic-anomalies/hydrocephalus"],
    erkennen: [
      "Kopfumfang wächst zu schnell, Sonnenuntergangsphänomen. Sonographie durch die Fontanelle, MRT",
      "Dandy-Walker: Kleinhirnwurm fehlt, vierter Ventrikel zystisch",
    ],
    therapie: [
      "Shunt oder endoskopische Ventrikulostomie",
    ],
    wichtig: [
      "Shunt: Fieber heißt Infektion, Erbrechen und Müdigkeit heißt Verschluss",
    ],
  },
  { name: "Spinaler Dysraphismus",
    faelle: ["tethered-cord"],
    quellen: ["msd/professional/pediatrics/congenital-neurologic-anomalies/spina-bifida"],
    erkennen: [
      "Haarbüschel, Grübchen oder Lipom über der Lendenwirbelsäule. Sonographie beim Säugling, sonst MRT",
    ],
    therapie: [
      "Früh operieren, bevor Blase und Beine ausfallen",
      "Vorbeugen: Folsäure 400 µg ab Kinderwunsch, nach betroffenem Kind 4 mg",
    ],
  },
  { name: "Fehlbildungen der Hirnrinde und des Balkens",
    faelle: ["lissenzephalie", "schizenzephalie", "polymikrogyrie", "balkenagenesie"],
    quellen: ["msd/professional/pediatrics/congenital-neurologic-anomalies/malformed-cerebral-hemispheres"],
    erkennen: [
      "Lissenzephalie: glatte, dicke Rinde. Polymikrogyrie: viele kleine Windungen. Schizenzephalie: Spalt bis zum Ventrikel",
      "MRT und Genetik, nach Zytomegalie suchen",
    ],
    therapie: [
      "Unterstützend: Epilepsie behandeln, Förderung",
    ],
  },
  { name: "Bandscheibenvorfall",
    faelle: ["bandscheibenvorfall"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbosacral-radiculopathy"],
    erkennen: [
      "L5: Großzehenheber schwach. S1: Zehenstand schwach, Achillessehnenreflex fehlt. Lasègue",
      "MRT erst bei Ausfällen oder nach 6 Wochen Beschwerden",
    ],
    therapie: [
      "Schmerzmittel, bewegen, Physiotherapie. Zunehmende oder schwere Lähmung: Operation",
    ],
    wichtig: [
      "Reithosenanästhesie, Harnverhalt: Cauda-Syndrom, sofort operieren",
    ],
  },
  { name: "Spondylolisthesis",
    faelle: ["spondylolisthesis"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/spondylolisthesis"],
    erkennen: [
      "Meyerding I bis IV, je 25 % Gleiten. Seitliches Röntgen, Hündchen mit Halsband in der Schrägaufnahme",
    ],
    therapie: [
      "Rumpfmuskeln stärken. Ausfälle oder starkes Gleiten: Fusion",
    ],
  },
  { name: "Trisomie 18",
    faelle: ["trisomie-18"],
    quellen: ["msd/professional/pediatrics/chromosome-and-gene-anomalies/trisomy-18"],
    erkennen: [
      "Überlagerte Finger, Wiegenkufenfüße, Herzfehler, Untergewicht. Karyotyp",
    ],
    therapie: [
      "Meist palliativ, mit den Eltern abstimmen. Unter 10 % überleben das erste Jahr",
    ],
  },
  { name: "Angeborene Zwerchfellhernie",
    faelle: ["zwerchfellhernie"],
    quellen: ["msd/professional/pediatrics/congenital-gastrointestinal-anomalies/diaphragmatic-hernia"],
    erkennen: [
      "Atemnot nach der Geburt, eingefallener Bauch, Darm im Thorax, meist links",
    ],
    therapie: [
      "Sofort intubieren, Magensonde, stabilisieren, dann verschließen. ECMO möglich",
    ],
    wichtig: [
      "Keine Beatmung mit der Maske, sie bläht den Darm auf",
    ],
  },
  { name: "Duodenalatresie",
    faelle: ["duodenalatresie"],
    quellen: ["msd/professional/pediatrics/congenital-gastrointestinal-anomalies/duodenal-obstruction"],
    erkennen: [
      "Double Bubble, galliges Erbrechen am ersten Tag, vorher Polyhydramnion",
    ],
    therapie: [
      "Magensonde, Flüssigkeit, Duodenoduodenostomie",
    ],
    wichtig: [
      "Etwa ein Drittel hat Trisomie 21: Echo und Karyotyp. Galliges Erbrechen kann auch ein Volvulus sein",
    ],
  },
  { name: "Vesikoureteraler Reflux",
    faelle: ["vur"],
    quellen: ["msd/professional/pediatrics/congenital-renal-and-genitourinary-anomalies/vesicoureteral-reflux-vur"],
    erkennen: [
      "Fieberhafte Harnwegsinfekte beim Kind. Sonographie, Miktionszysturethrogramm, Grad I bis V",
    ],
    therapie: [
      "I bis III: oft von allein weg, Infekte behandeln. IV bis V: Antibiotikaprophylaxe, Unterspritzung oder Neueinpflanzung",
    ],
    wichtig: [
      "Narben der Niere führen später zu Hypertonie",
    ],
  },
  { name: "Hiatushernie",
    faelle: ["hiatushernie"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/hiatus-hernia"],
    erkennen: [
      "Axial (Gleithernie, etwa 90 %) oder paraösophageal. Endoskopie, Breischluck",
    ],
    therapie: [
      "Axial ohne Beschwerden: keine. Mit Reflux: Protonenpumpenhemmer, Fundoplikatio",
      "Paraösophageal mit Beschwerden: operieren",
    ],
    wichtig: [
      "Brechreiz ohne Erbrechen und Schmerz: eingeklemmter Magen",
    ],
  },
  { name: "Refluxkrankheit und Barrett-Ösophagus",
    faelle: ["barrett-oesophagus"],
    quellen: ["eoe", "msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/gastroesophageal-reflux-disease-gerd"],
    erkennen: [
      "Endoskopie mit Biopsien (Seattle-Protokoll), Länge nach Prag C und M",
    ],
    therapie: [
      "Protonenpumpenhemmer. Ohne Dysplasie Kontrolle alle 3 bis 5 Jahre",
      "Sichtbarer Herd oder hochgradige Dysplasie: endoskopisch resezieren, Rest abladieren. Niedriggradig: Ablation oder jährlich kontrollieren",
    ],
    wichtig: [
      "Risiko: Mann, über 50, lange Reflux, Rauchen, Bauchfett",
    ],
  },
  { name: "Eosinophile Ösophagitis",
    faelle: ["eosinophile-oesophagitis"],
    quellen: ["eoe", "msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/eosinophilic-esophagitis"],
    erkennen: [
      "Junger Mann mit Atopie, Essen bleibt stecken. Mindestens 15 Eosinophile pro Gesichtsfeld, 6 Biopsien",
    ],
    therapie: [
      "Budesonid-Schmelztablette, Protonenpumpenhemmer oder Diät ohne Milch, dann Dupilumab. Enge: Dilatation",
    ],
  },
  { name: "Schatzki-Ring",
    faelle: ["schatzki-ring"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/lower-esophageal-ring"],
    erkennen: [
      "Fleischbrocken bleibt stecken, dazwischen beschwerdefrei. Beschwerden meist unter 12 bis 13 mm Weite",
    ],
    therapie: [
      "Dilatation, gut kauen, Protonenpumpenhemmer",
    ],
  },
  { name: "Zenker-Divertikel",
    faelle: ["zenker-divertikel"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/esophageal-diverticula"],
    erkennen: [
      "Regurgitation von altem Essen, Mundgeruch, Aspiration. Erst Breischluck, dann vorsichtige Endoskopie",
    ],
    therapie: [
      "Spaltung des Musculus cricopharyngeus, meist endoskopisch",
    ],
    wichtig: [
      "Magensonde und blinde Endoskopie können es durchstoßen",
    ],
  },
  { name: "Mundsoor und Soorösophagitis",
    faelle: ["soor-oesophagitis", "mundsoor", "candida-gram", "mundwinkelrhagaden"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/infectious-esophageal-disorders"],
    erkennen: [
      "Weiße Beläge, abwischbar, darunter rot. Schluckschmerz: Ösophagus befallen",
    ],
    therapie: [
      "Mund: Nystatin oder Amphotericin lokal",
      "Ösophagus: Fluconazol 200 bis 400 mg am Tag für 14 bis 21 Tage. Keine Besserung nach einer Woche: Endoskopie",
    ],
    wichtig: [
      "Ohne Grund (Antibiotikum, Kortisonspray, Prothese): HIV-Test und Blutzucker",
    ],
  },
  { name: "Mallory-Weiss-Syndrom",
    faelle: ["mallory-weiss"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/mallory-weiss-syndrome"],
    erkennen: [
      "Erst Erbrechen, dann Blut. Endoskopie zeigt Längsriss am Mageneingang",
    ],
    therapie: [
      "Meist hört es von allein auf. Etwa ein Viertel braucht Clip oder Injektion",
    ],
    wichtig: [
      "Schmerz und Hautemphysem: Boerhaave-Syndrom, CT",
    ],
  },
  { name: "Varizenblutung und portale Hypertension",
    faelle: ["oesophagusvarizen", "portal-hypertensive-gastropathie", "splenomegalie-ct"],
    quellen: ["blutung", "msd/professional/gastrointestinal-disorders/gastrointestinal-bleeding/varices"],
    erkennen: [
      "Erbrechen von Blut bei Leberzirrhose. Endoskopie innerhalb von 12 Stunden",
    ],
    therapie: [
      "Sofort Terlipressin oder Octreotid und Ceftriaxon, dann Ligatur. Hb-Ziel 7 bis 8 g/dl",
      "Nicht zu stillen oder hohes Risiko: TIPS, zur Überbrückung Stent oder Ballonsonde",
      "Vorbeugen: Carvedilol, sonst Ligatur",
    ],
  },
  { name: "Angiodysplasie, GAVE und Dieulafoy-Läsion",
    faelle: ["angiodysplasie", "gave-syndrom", "dieulafoy"],
    quellen: ["msd/professional/gastrointestinal-disorders/gastrointestinal-bleeding/vascular-gastrointestinal-lesions"],
    erkennen: [
      "Angiodysplasie: oft rechtes Kolon, Alter, Aortenstenose, Nierenversagen. GAVE: Streifen im Antrum, Zirrhose oder Sklerodermie",
      "Dieulafoy: große Arterie ohne Ulkus, massive Blutung mit Pausen",
    ],
    therapie: [
      "Argonplasma-Koagulation, Dieulafoy mit Clip oder Ligatur. Eisen ersetzen",
    ],
    wichtig: [
      "Blutung ohne Quelle in Magen und Kolon: Kapselendoskopie",
    ],
  },
  { name: "Magenkarzinom",
    faelle: ["magenkarzinom-makro", "linitis-plastica", "siegelringzellkarzinom", "krukenberg"],
    quellen: ["magen", "msd/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/stomach-cancer"],
    erkennen: [
      "Endoskopie mit vielen Biopsien, Endosonographie, CT, Laparoskopie. HER2, PD-L1, MSI, Claudin 18.2 testen",
    ],
    therapie: [
      "Schleimhautkarzinom: endoskopisch. Ab T2: FLOT, neu plus Durvalumab, dann Gastrektomie, dann wieder FLOT",
      "Metastasiert: Chemotherapie plus Trastuzumab, PD-1-Hemmer oder Zolbetuximab je nach Marker",
    ],
    wichtig: [
      "Linitis plastica: Biopsien oft negativ. Virchow-Lymphknoten links über dem Schlüsselbein",
    ],
  },
  { name: "Peutz-Jeghers-Syndrom",
    faelle: ["peutz-jeghers-polyp"],
    quellen: ["msd/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/peutz-jeghers-syndrome"],
    erkennen: [
      "Pigmentflecken an Lippen und Mund plus hamartomatöse Polypen. STK11-Gentest",
    ],
    therapie: [
      "Ab 8 Jahren Magen, Darm und Dünndarm untersuchen, große Polypen entfernen. Pankreas ab etwa 30",
    ],
    wichtig: [
      "Invagination im Dünndarm. Hohes Risiko für Darm-, Brust- und Pankreaskarzinom",
    ],
  },
  { name: "Kolonpolypen",
    faelle: ["kolonpolyp"],
    quellen: ["krk", "msd/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/polyps-of-the-colon-and-rectum"],
    erkennen: [
      "Koloskopie. Gefährlicher: ab 10 mm, villös, hochgradige Dysplasie, serratiert",
    ],
    therapie: [
      "Ganz abtragen. Kontrolle bei großem, villösem oder dysplastischem Adenom nach 3 Jahren",
    ],
    wichtig: [
      "Vorsorgekoloskopie in Deutschland ab 50 Jahren",
    ],
  },
  { name: "Meckel-Divertikel",
    faelle: ["meckel-szintigraphie", "meckel-divertikel"],
    quellen: ["msd/professional/gastrointestinal-disorders/diverticular-disease/meckel-diverticulum"],
    erkennen: [
      "Schmerzlose Blutung beim Kleinkind. Tc-99m-Pertechnetat zeigt Magenschleimhaut (bei Kindern 85 bis 97 %)",
    ],
    therapie: [
      "Beschwerden: Resektion. Zufallsbefund: meist lassen",
    ],
    wichtig: [
      "Zweierregel: 2 %, 2 Fuß vor der Klappe, 2 Zoll lang, meist vor dem 2. Geburtstag",
    ],
  },
  { name: "Rektumprolaps",
    faelle: ["rektumprolaps"],
    quellen: ["msd/professional/gastrointestinal-disorders/anorectal-disorders/rectal-prolapse-and-procidentia"],
    erkennen: [
      "Zirkuläre Falten (Hämorrhoiden: radiäre). Im Hocken pressen lassen",
    ],
    therapie: [
      "Erwachsene: Rektopexie. Kinder: Stuhl weich halten, Mukoviszidose ausschließen",
    ],
  },
  { name: "Pneumomediastinum und Hautemphysem",
    faelle: ["pneumomediastinum", "hautemphysem"],
    quellen: ["msd/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pneumomediastinum"],
    erkennen: [
      "Knistern am Hals, Luftstreifen neben dem Herzen. Asthma, Husten, Drogen, Trauma",
    ],
    therapie: [
      "Spontan: Ruhe und beobachten",
    ],
    wichtig: [
      "Nach Erbrechen: Ösophagusruptur, CT mit Kontrastschluck und sofort Chirurgie",
    ],
  },
  { name: "Atelektase",
    faelle: ["atelektase"],
    quellen: ["msd/professional/pulmonary-disorders/bronchiectasis-and-atelectasis/atelectasis"],
    erkennen: [
      "Verschattung mit Zug zur kranken Seite (Erguss drückt weg)",
    ],
    therapie: [
      "Atemtherapie, Schmerz behandeln, Sekret absaugen",
    ],
    wichtig: [
      "Immer nach der Ursache suchen: Fremdkörper beim Kind, Karzinom beim Raucher",
    ],
  },
  { name: "Ambulant erworbene Pneumonie",
    faelle: ["lobaerpneumonie", "haemophilus-xv"],
    quellen: ["cap", "msd/professional/pulmonary-disorders/pneumonia/community-acquired-pneumonia"],
    erkennen: [
      "CRB-65: Verwirrtheit, Atemfrequenz ab 30, Blutdruck unter 90/60, Alter ab 65. Ab 1 Punkt Klinik erwägen",
      "Neues Infiltrat im Röntgen, Sauerstoffsättigung",
    ],
    therapie: [
      "Leicht: Amoxicillin. Klinik: Ampicillin/Sulbactam, schwer plus Makrolid",
      "Dauer meist 5 Tage, kürzer bei schneller Besserung",
    ],
    wichtig: [
      "Schlechter nach 3 Tagen: Erguss, Abszess, falscher Erreger. Raucher: Röntgenkontrolle",
    ],
  },
  { name: "Pulmonale Alveolarproteinose",
    faelle: ["alveolarproteinose"],
    quellen: ["msd/professional/pulmonary-disorders/interstitial-lung-diseases/pulmonary-alveolar-proteinosis"],
    erkennen: [
      "CT: Pflastersteinmuster. Lavage milchig, PAS-positiv. Antikörper gegen GM-CSF",
    ],
    therapie: [
      "Spülung der ganzen Lunge, inhalatives GM-CSF. Kortison schadet eher",
    ],
  },
  { name: "Verschluckte Fremdkörper",
    faelle: ["muenze-oesophagus", "bodypacker"],
    quellen: ["msd/professional/gastrointestinal-disorders/bezoars-and-foreign-bodies/overview-of-foreign-bodies-in-the-gastrointestinal-tract"],
    erkennen: [
      "Röntgen in zwei Ebenen. Doppelter Rand: Knopfbatterie",
    ],
    therapie: [
      "Knopfbatterie im Ösophagus: sofort entfernen, möglichst in 2 Stunden. Münze: spätestens nach 24 Stunden. Mehrere Magnete: rasch",
      "Bodypacker: beobachten bis alles draußen ist, keine Endoskopie der Päckchen",
    ],
    wichtig: [
      "Bodypacker mit Vergiftungszeichen (Kokain): sofort operieren",
    ],
  },
  { name: "Distale Radiusfraktur",
    faelle: ["colles-fraktur", "smith-fraktur", "barton-fraktur"],
    quellen: ["radius", "msd/professional/injuries-poisoning/fractures/distal-radius-fractures"],
    erkennen: [
      "Colles: Bruchstück nach dorsal (Bajonett, Gabel). Smith: nach palmar. Barton: Gelenkkante bricht mit ab",
      "Röntgen in zwei Ebenen, bei Gelenkbeteiligung CT",
    ],
    therapie: [
      "Stabil: einrichten, Gips für 4 bis 6 Wochen. Instabil, Smith, Barton: palmare Platte",
    ],
    wichtig: [
      "Nervus medianus prüfen. Skaphoid mit ansehen. Später: Sehne des langen Daumenstreckers reißt",
    ],
  },
  { name: "Hüftnahe Femurfraktur",
    faelle: ["hueftfraktur", "pertrochantaere-fraktur"],
    quellen: ["hip", "dvo", "msd/professional/injuries-poisoning/fractures/hip-fractures"],
    erkennen: [
      "Bein verkürzt und außenrotiert. Röntgen, unauffällig trotz Verdacht: MRT oder CT",
    ],
    therapie: [
      "In Deutschland innerhalb von 24 Stunden operieren",
      "Schenkelhals verschoben, älter: Prothese. Jung: Schrauben. Pertrochantär: Nagel",
      "Danach sofort belasten, Osteoporose behandeln, Thrombose vorbeugen",
    ],
    wichtig: [
      "Schenkelhals (Garden I bis IV): der Hüftkopf kann absterben",
    ],
  },
  { name: "Osteoporotische Wirbelkörperfraktur",
    faelle: ["wirbelkoerperfraktur"],
    quellen: ["dvo", "msd/professional/injuries-poisoning/fractures/vertebral-compression-fractures"],
    erkennen: [
      "Keil- oder Fischwirbel. Bei Trauma oder Ausfällen CT und MRT, sonst Knochendichte",
    ],
    therapie: [
      "Schmerzmittel, früh aufstehen, Osteoporosemittel ohne Verzögerung. Starke Schmerzen: Kyphoplastie erwägen",
    ],
    wichtig: [
      "Hinterkante, Fieber, Tumor in der Vorgeschichte: weiter abklären",
    ],
  },
  { name: "Skaphoidfraktur",
    faelle: ["skaphoidfraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/scaphoid-navicular-fractures"],
    erkennen: [
      "Druckschmerz in der Tabatière. Erstes Röntgen zeigt nur etwa 70 %",
    ],
    therapie: [
      "Verdacht: schienen und nach 1 bis 2 Wochen neu röntgen oder gleich MRT oder CT",
      "Unverschoben: Gips. Verschoben oder proximal: Schraube",
    ],
    wichtig: [
      "Pseudarthrose und Nekrose des proximalen Teils",
    ],
  },
  { name: "Hüftkopfnekrose und Morbus Kienböck",
    faelle: ["hueftkopfnekrose", "kienboeck"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/osteonecrosis/osteonecrosis-on"],
    erkennen: [
      "Röntgen früh unauffällig, MRT am besten. Kortison, Alkohol, Sichelzellkrankheit, Schenkelhalsfraktur",
      "Kienböck: Nekrose des Mondbeins, oft bei kurzer Ulna",
    ],
    therapie: [
      "Früh: Anbohrung. Eingebrochen: Hüftprothese. Kienböck: ruhigstellen, Radius verkürzen",
    ],
    wichtig: [
      "Immer auch die andere Hüfte im MRT ansehen",
    ],
  },
  { name: "Morbus Perthes",
    faelle: ["perthes"],
    quellen: ["msd/professional/pediatrics/bone-disorders-in-children/legg-calv%C3%A9-perthes-disease"],
    erkennen: [
      "Junge, 4 bis 8 Jahre, hinkt. Knieschmerz kommt aus der Hüfte. Röntgen, früh nur MRT",
    ],
    therapie: [
      "Unter 6 Jahren meist entlasten und Physiotherapie, älter und schwer: Umstellung",
    ],
    wichtig: [
      "Abgrenzen: Coxitis fugax, Epiphyseolyse (älter, übergewichtig), eitrige Arthritis",
    ],
  },
  { name: "Fraktur am fünften Mittelfußknochen",
    faelle: ["jones-fraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/fractures-of-the-5th-metatarsal-bone"],
    erkennen: [
      "Abriss an der Basis (häufig) oder Jones-Fraktur weiter vorn am Übergang zum Schaft",
    ],
    therapie: [
      "Abriss: fester Schuh, belasten. Jones: 6 Wochen Gips ohne Belastung oder Schraube",
    ],
    wichtig: [
      "Jones-Fraktur heilt schlecht, weil sie schlecht durchblutet ist",
    ],
  },
  { name: "Fraktur der Halswirbelsäule",
    faelle: ["hangman-fraktur", "jefferson-fraktur"],
    quellen: ["polytrauma", "msd/professional/injuries-poisoning/spinal-trauma/spinal-trauma"],
    erkennen: [
      "Jefferson: C1-Ring gesprengt durch Stauchung. Hangman: beide Bogenwurzeln von C2 durch Überstreckung",
      "CT. NEXUS: kein Bild nötig ohne Mittellinienschmerz, Ausfälle, Rausch, Bewusstseinsstörung, ablenkende Verletzung",
    ],
    therapie: [
      "Ruhigstellen. Stabil: Halskrause. Instabil: Halofixateur oder Operation",
    ],
    wichtig: [
      "Blutdruck hoch halten (Mitteldruck etwa 85 mmHg), Vertebralarterie darstellen",
    ],
  },
  { name: "Symphysensprengung",
    faelle: ["symphysensprengung"],
    quellen: ["polytrauma", "msd/professional/injuries-poisoning/fractures/pelvic-fractures"],
    erkennen: [
      "Symphyse über etwa 10 mm weit, über 25 mm auch hintere Bänder verletzt. CT",
    ],
    therapie: [
      "Schock: Beckengurt auf Höhe der Trochanteren, Blut, Embolisation oder Tamponade. Dann Platte",
    ],
    wichtig: [
      "Blut am Harnröhreneingang: erst Urethrographie, dann Katheter",
    ],
  },
  { name: "Fraktur im Kindesalter und Unterarmbruch",
    faelle: ["gruenholzfraktur", "galeazzi-fraktur", "bennett-fraktur", "pilon-fraktur"],
    quellen: ["msd/professional/injuries-poisoning/fractures/overview-of-fractures"],
    erkennen: [
      "Grünholz: nur eine Kortikalis gebrochen. Galeazzi: Radiusschaft plus luxierte Ulna am Handgelenk",
      "Bennett: Basis des Daumens mit Gelenk, zwei Teile. Pilon: Gelenkfläche der distalen Tibia",
    ],
    therapie: [
      "Grünholz: gerade stellen und Gips. Galeazzi, Bennett, Pilon: meist Operation",
      "Offene Fraktur: Antibiotikum innerhalb 1 Stunde, steril abdecken, Tetanus",
    ],
    wichtig: [
      "Schmerz stärker als erwartet: Kompartmentsyndrom, Faszie sofort spalten",
    ],
  },
  { name: "ACG-Sprengung",
    faelle: ["acg-sprengung"],
    quellen: ["msd/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/acromioclavicular-joint-sprains"],
    erkennen: [
      "Sturz auf die Schulter, Klaviertastenphänomen. Rockwood I bis VI, Vergleich beider Seiten",
    ],
    therapie: [
      "I bis II: Schlinge und bewegen. III: meist erst konservativ. IV bis VI: Operation",
    ],
  },
  { name: "Kreuzbandriss und Segond-Fraktur",
    faelle: ["segond"],
    quellen: ["msd/professional/injuries-poisoning/sprains-and-other-soft-tissue-injuries/knee-sprains-and-meniscal-injuries"],
    erkennen: [
      "Segond: kleiner Knochenabriss außen an der Tibia, fast immer mit vorderem Kreuzbandriss. Lachman am empfindlichsten, MRT",
    ],
    therapie: [
      "Physiotherapie. Instabil oder sportlich: Kreuzbandplastik",
    ],
  },
  { name: "Tibiakopffraktur und Lipohämarthros",
    faelle: ["tibiakopffraktur", "lipohaemarthros"],
    quellen: [],
    erkennen: [
      "Fett-Blut-Spiegel im Gelenk bei waagerechtem Strahl beweist die Fraktur. CT zur Planung, Schatzker I bis VI",
    ],
    therapie: [
      "Unverschoben: entlasten. Stufe oder instabil: Platte",
    ],
    wichtig: [
      "Kompartmentsyndrom, Arteria poplitea und Nervus peroneus prüfen",
    ],
  },
  { name: "Patellafraktur",
    faelle: ["patellafraktur"],
    quellen: [],
    erkennen: [
      "Streckung gegen Widerstand fehlt. Röntgen in zwei Ebenen. Geteilte Patella: glatter Rand außen oben",
    ],
    therapie: [
      "Unverschoben und Streckung erhalten: Schiene. Sonst Zuggurtung oder Schrauben",
    ],
  },
  { name: "Ganglion",
    faelle: ["ganglion"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/ganglia"],
    erkennen: [
      "Prall, durchleuchtbar, meist Handrücken",
    ],
    therapie: [
      "Meist abwarten. Punktion hilft etwa bei der Hälfte. Exzision: 5 bis 15 % kommen wieder",
    ],
  },
  { name: "Schnappfinger",
    faelle: ["schnappfinger"],
    quellen: [],
    erkennen: [
      "Finger springt beim Strecken, Knoten am A1-Ringband. Öfter bei Diabetes",
    ],
    therapie: [
      "Schiene, Kortisoninjektion, sonst Ringband spalten",
    ],
  },
  { name: "Bursitis olecrani",
    faelle: ["bursitis-olecrani"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/bursa-muscle-and-tendon-disorders/bursitis"],
    erkennen: [
      "Ellenbogen lässt sich frei bewegen (Arthritis nicht). Rot, warm oder Fieber: Punktion mit Kultur und Kristallen",
    ],
    therapie: [
      "Steril: schonen, NSAR, Polster. Eitrig: Antibiotikum gegen Staphylococcus aureus, Drainage",
    ],
  },
  { name: "Hallux valgus und Fußformen",
    faelle: ["hallux-valgus", "hohlfuss", "plattfuss"],
    quellen: [],
    erkennen: [
      "Hallux valgus: Winkel über 15 Grad im Röntgen mit Belastung",
      "Hohlfuß: an Charcot-Marie-Tooth denken. Plattfuß: Zehenstand richtet den flexiblen Fuß auf",
    ],
    therapie: [
      "Weite Schuhe, Einlagen. Schmerzen trotz Behandlung: Operation",
    ],
    wichtig: [
      "Einseitiger Hohlfuß: Rückenmark im MRT. Einseitiger Plattfuß beim Erwachsenen: Riss der Tibialis-posterior-Sehne",
    ],
  },
  { name: "Morbus Scheuermann",
    faelle: ["scheuermann"],
    quellen: ["msd/professional/pediatrics/bone-disorders-in-children/scheuermann-disease"],
    erkennen: [
      "Starrer Rundrücken. Mindestens 3 Wirbel mit je 5 Grad Keilform, Schmorl-Knötchen",
    ],
    therapie: [
      "Physiotherapie. Im Wachstum ab etwa 50 Grad Korsett, ab etwa 75 Grad Operation erwägen",
    ],
  },
  { name: "Gicht",
    faelle: ["uratkristalle", "gichttophus"],
    quellen: ["gicht", "msd/professional/musculoskeletal-and-connective-tissue-disorders/crystal-induced-arthritides/gout"],
    erkennen: [
      "Nadeln, stark negativ doppelbrechend. Harnsäure im Anfall oft normal. Sonographie: Doppelkontur",
    ],
    therapie: [
      "Anfall: Colchicin niedrig dosiert, Prednisolon oder NSAR, möglichst früh",
      "Dauertherapie: Allopurinol langsam steigern, Ziel unter 6 mg/dl, bei Tophi unter 5. Anfangs Colchicin dazu",
    ],
    wichtig: [
      "Fieber und ein Gelenk: Punktion, septische Arthritis ausschließen",
    ],
  },
  { name: "Kalkschulter",
    faelle: ["kalkschulter"],
    quellen: [],
    erkennen: [
      "Heftiger Schulterschmerz, Kalk meist in der Supraspinatussehne",
    ],
    therapie: [
      "Kalk löst sich oft von selbst. NSAR, Injektion, Spülung mit Nadel (Needling), Stoßwelle",
    ],
  },
  { name: "Osteopetrose",
    faelle: ["osteopetrose"],
    quellen: [],
    erkennen: [
      "Dichte Knochen, Sandwich-Wirbel, Knochen im Knochen. Blutarmut, Hirnnervenausfälle",
    ],
    therapie: [
      "Schwere kindliche Form: Stammzelltransplantation",
    ],
    wichtig: [
      "Knochen ist dicht, bricht aber leicht",
    ],
  },
  { name: "Morbus Forestier (DISH)",
    faelle: ["forestier"],
    quellen: [],
    erkennen: [
      "Zuckergussartige Knochenspangen über mindestens 4 Wirbel, Bandscheiben erhalten, Iliosakralgelenke frei",
    ],
    therapie: [
      "Bewegung, Schmerzmittel, Diabetes und Gewicht behandeln",
    ],
    wichtig: [
      "Kleiner Sturz kann die starre Wirbelsäule brechen. Schluckstörung möglich",
    ],
  },
  { name: "Klumpfuß",
    faelle: ["klumpfuss"],
    quellen: [],
    erkennen: [
      "Vier Teile: Spitzfuß, Fersenvarus, Vorfußadduktion, Hohlfuß. Nicht von Hand auszugleichen",
    ],
    therapie: [
      "Ponseti ab der ersten Woche: Gipse, dann Achillessehne durchtrennen, Schiene bis etwa 4 Jahre",
    ],
    wichtig: [
      "Hüfte und Wirbelsäule mit untersuchen",
    ],
  },
  { name: "Scapula alata",
    faelle: ["scapula-alata"],
    quellen: [],
    erkennen: [
      "Liegestütz an der Wand: Schulterblatt steht ab. Nervus thoracicus longus, Musculus serratus anterior",
    ],
    therapie: [
      "Meist Physiotherapie, Erholung über Monate. Nach Durchtrennung: Nerven- oder Muskeltransfer",
    ],
  },
  { name: "Myositis ossificans",
    faelle: ["myositis-ossificans"],
    quellen: [],
    erkennen: [
      "Wochen nach Prellung harte Stelle. Verkalkung vom Rand her (Osteosarkom: von der Mitte)",
    ],
    therapie: [
      "Ruhe, NSAR, vorsichtig bewegen. Operation erst wenn ausgereift, nach etwa 6 bis 12 Monaten",
    ],
    wichtig: [
      "Keine frühe Biopsie, sie täuscht ein Sarkom vor",
    ],
  },
  { name: "Osteochondrosis dissecans",
    faelle: ["osteochondrosis-dissecans"],
    quellen: [],
    erkennen: [
      "Jugendlicher, Knie, innere Femurkondyle zur Mitte hin. MRT zeigt, ob das Stück fest ist",
    ],
    therapie: [
      "Offene Fugen und stabil: Sportpause. Locker: anbohren, fixieren oder Knorpelersatz",
    ],
  },
  { name: "Lippen-Kiefer-Gaumenspalte",
    faelle: ["lippen-kiefer-gaumenspalte"],
    quellen: ["msd/professional/pediatrics/congenital-craniofacial-anomalies/cleft-lip-and-cleft-palate"],
    erkennen: [
      "Auch bei heiler Lippe den Gaumen abtasten. Nach weiteren Fehlbildungen suchen",
    ],
    therapie: [
      "Spezialsauger, Gaumenplatte. Lippe mit 3 bis 6 Monaten, Gaumen mit 9 bis 18 Monaten. Logopädie, Paukenröhrchen",
    ],
  },
  { name: "Arteriovenöse Malformation",
    faelle: ["avm-makro", "vena-galeni-malformation"],
    quellen: ["msd/professional/neurologic-disorders/stroke/cerebral-arteriovenous-malformations-avms"],
    erkennen: [
      "Junger Mensch mit Blutung oder Krampf. Angiographie ist der Goldstandard, Spetzler-Martin I bis V",
    ],
    therapie: [
      "Mikrochirurgie, Radiochirurgie, Embolisation oder beobachten",
    ],
    wichtig: [
      "Vena-Galeni-Malformation: Neugeborenes mit Herzversagen und Geräusch am Kopf, embolisieren",
    ],
  },
  { name: "Myelodysplastische Neoplasie",
    faelle: ["ringsideroblasten", "pseudo-pelger"],
    quellen: ["msd/professional/oncology/leukemias/myelodysplastic-syndromes-mds"],
    erkennen: [
      "Zytopenie, Dysplasie ab 10 % einer Reihe. Ringsideroblasten ab 15 % (mit SF3B1 ab 5 %)",
    ],
    therapie: [
      "Niedriges Risiko: Erythropoetin, Luspatercept, Transfusion. Bei del(5q) Lenalidomid",
      "Hohes Risiko: Azacitidin, Stammzelltransplantation",
    ],
    wichtig: [
      "Vorher ausschließen: Mangel an B12, Folat, Kupfer, Alkohol, Medikamente",
    ],
  },
  { name: "Pneumocystis-Pneumonie",
    faelle: ["pneumocystis"],
    quellen: ["msd/professional/pulmonary-disorders/pneumonia/pneumocystis-jirovecii-pneumonia"],
    erkennen: [
      "Trockener Husten, Milchglas zentral, LDH hoch, Sauerstoff fällt bei Belastung. PCR aus der Lavage",
    ],
    therapie: [
      "Hochdosiert Cotrimoxazol für 21 Tage. Sauerstoffpartialdruck unter 70 mmHg: Prednisolon dazu",
    ],
    wichtig: [
      "Vorbeugen bei CD4 unter 200/µl und bei langem hoch dosiertem Kortison",
    ],
  },
  { name: "Keimzelltumor des Hodens",
    faelle: ["seminom", "dottersacktumor", "embryonales-karzinom", "hodenmikrolithiasis"],
    quellen: ["hoden", "msd/professional/oncology/genitourinary-cancers/testicular-cancer"],
    erkennen: [
      "Schmerzlose Verhärtung, Sonographie beider Hoden, dann AFP, Beta-hCG und LDH",
      "Seminom: AFP immer normal. Dottersacktumor: AFP hoch. Chorionkarzinom: Beta-hCG sehr hoch",
    ],
    therapie: [
      "Hoden über die Leiste entfernen, vorher Samen einfrieren",
      "Stadium I: meist überwachen. Fortgeschritten: Cisplatin, Etoposid, Bleomycin",
    ],
    wichtig: [
      "Nie durch das Skrotum biopsieren. Mikrolithiasis allein: Selbstabtastung, Biopsie nur mit weiteren Risiken",
    ],
  },
  { name: "Speicheldrüsentumoren",
    faelle: ["pleomorphes-adenom", "warthin-tumor", "adenoidzystisch"],
    quellen: ["hno", "msd/professional/oncology/tumors-of-the-head-and-neck/salivary-gland-tumors"],
    erkennen: [
      "Bösartig eher bei: Fazialisparese, Schmerz, schnellem Wachstum, fester Verwachsung. Sonographie, Feinnadel, MRT",
      "Warthin: älterer Raucher, oft beidseits. Adenoidzystisch: wächst am Nerv entlang",
    ],
    therapie: [
      "Pleomorphes Adenom: mit Rand entfernen (Parotidektomie), nicht ausschälen. Bösartig: Operation plus Bestrahlung",
    ],
    wichtig: [
      "Pleomorphes Adenom kann nach Jahren entarten",
    ],
  },
  { name: "Arrhythmogene rechtsventrikuläre Kardiomyopathie",
    faelle: ["arvc-epsilon"],
    quellen: ["va", "msd/professional/cardiovascular-disorders/arrhythmogenic-cardiac-disorders/arrhythmogenic-right-ventricular-cardiomyopathy-and-variants"],
    erkennen: [
      "Epsilon-Welle, T-Negativierung V1 bis V3, Tachykardie mit Linksschenkelblockbild. MRT, Gentest, Familie",
    ],
    therapie: [
      "Betablocker, bei hohem Risiko Defibrillator, Ablation",
    ],
    wichtig: [
      "Kein Leistungssport",
    ],
  },
  { name: "Pleuramesotheliom",
    faelle: ["pleuramesotheliom"],
    quellen: ["msd/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/mesothelioma"],
    erkennen: [
      "Asbest vor 30 bis 50 Jahren. Erguss, knotige Pleura. Biopsie per Thorakoskopie",
    ],
    therapie: [
      "Nivolumab plus Ipilimumab oder Platin plus Pemetrexed. Erguss: Pleurodese",
    ],
    wichtig: [
      "Anerkannte Berufskrankheit, Verdacht dem Unfallversicherungsträger melden",
    ],
  },
  { name: "Gallenblasenpolyp und Porzellangallenblase",
    faelle: ["gallenblasenpolyp", "porzellangallenblase"],
    quellen: ["galle", "msd/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/tumors-of-the-gallbladder-and-bile-ducts"],
    erkennen: [
      "Polyp: kein Schallschatten, bewegt sich nicht (Stein: beides)",
    ],
    therapie: [
      "Polyp ab 10 mm: Gallenblase entfernen. Kleiner: je nach Risiko kontrollieren",
      "Porzellangallenblase: Krebsrisiko kleiner als früher gedacht, Operation wird individuell entschieden",
    ],
  },
  { name: "Blasenmole und Chorionkarzinom",
    faelle: ["blasenmole", "choriokarzinom"],
    quellen: ["mole"],
    erkennen: [
      "Uterus zu groß, Beta-hCG sehr hoch, Schneegestöber im Ultraschall. Partiell: triploid, Teile eines Feten",
    ],
    therapie: [
      "Saugkürettage unter Ultraschall. Beta-hCG wöchentlich bis negativ, bei kompletter Mole danach 6 Monate monatlich, verhüten",
      "hCG steigt wieder: Methotrexat (niedriges Risiko) oder EMA-CO (hohes Risiko)",
    ],
    wichtig: [
      "Herde nicht biopsieren, sie bluten stark. Rhesus-negativ: Anti-D bedenken",
    ],
  },
  { name: "Hyperkaliämie",
    faelle: ["hyperkaliaemie-ekg"],
    quellen: ["reanimation", "msd/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hyperkalemia"],
    erkennen: [
      "Spitze T-Wellen, P flach, QRS breit, Sinuswelle. Pseudohyperkaliämie durch Hämolyse ausschließen",
    ],
    therapie: [
      "EKG verändert oder ab 6,5 mmol/l: Calciumgluconat 10 % 30 ml über 10 Minuten",
      "Ab 6,0 mmol/l: 10 Einheiten Insulin mit 25 g Glucose, Salbutamol 10 bis 20 mg vernebelt",
      "Entfernen: Kaliumbinder, Schleifendiuretikum, Dialyse",
    ],
    wichtig: [
      "Auslöser absetzen: ACE-Hemmer, Spironolacton, Cotrimoxazol. Danach Blutzucker messen",
    ],
  },
  { name: "Hypokaliämie",
    faelle: ["hypokaliaemie-ekg"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypokalemia"],
    erkennen: [
      "Flache T-Welle, ST-Senkung, U-Welle. Ursache: Diuretikum, Erbrechen, Durchfall, Hyperaldosteronismus",
    ],
    therapie: [
      "Oral bevorzugt. Intravenös 10, unter Monitor höchstens etwa 20 mmol pro Stunde, nur bei bedrohlicher Arrhythmie mehr",
    ],
    wichtig: [
      "Magnesium mit ersetzen, sonst steigt Kalium nicht",
    ],
  },
  { name: "Unterkühlung",
    faelle: ["osborn-welle"],
    quellen: ["reanimation", "msd/professional/injuries-poisoning/cold-injury/hypothermia"],
    erkennen: [
      "Leicht 32 bis 35, mittel 28 bis 32, schwer unter 28 Grad. J-Welle am Ende des QRS-Komplexes",
    ],
    therapie: [
      "Leicht: warm einpacken. Sonst aktiv wärmen, Kreislaufstillstand: ECMO",
      "Unter 30 Grad keine Medikamente geben, höchstens 3 Schocks",
    ],
    wichtig: [
      "Vorsichtig bewegen, sonst Kammerflimmern. Niemand ist tot, bevor er warm und tot ist",
    ],
  },
  { name: "SIADH und osmotische Demyelinisierung",
    faelle: ["labor-siadh", "pontine-myelinolyse"],
    quellen: ["natrium", "msd/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hyponatremia"],
    erkennen: [
      "Serum hypoton, Urin über 100 mosmol/kg, Urinnatrium über 30 mmol/l, normales Volumen, Nebenniere und Schilddrüse normal",
    ],
    therapie: [
      "Trinkmenge beschränken, Harnstoff, Tolvaptan. Krampf oder Koma: 150 ml NaCl 3 % rasch",
    ],
    wichtig: [
      "Höchstens etwa 8 mmol/l in 24 Stunden anheben. Zu schnell: Tage später Lähmung und Dysarthrie, im MRT heller Pons",
    ],
  },
  { name: "Fibromuskuläre Dysplasie",
    faelle: ["fmd"],
    quellen: ["msd/professional/cardiovascular-disorders/peripheral-arterial-disorders/fibromuscular-dysplasia"],
    erkennen: [
      "Junge Frau, Hypertonie, Perlschnur in der mittleren und distalen Nierenarterie. Auch Karotis und Hirngefäße ansehen",
    ],
    therapie: [
      "ACE-Hemmer oder Sartan, Ballondilatation meist ohne Stent. Nicht rauchen",
    ],
  },
  { name: "Morbus Osler",
    faelle: ["morbus-osler"],
    quellen: ["msd/professional/hematology/bleeding-due-to-abnormal-blood-vessels/hereditary-hemorrhagic-telangiectasia"],
    erkennen: [
      "Curaçao: Nasenbluten, Teleangiektasien, Gefäßfehlbildung innerer Organe, Verwandter ersten Grades. Drei sicher, zwei möglich",
    ],
    therapie: [
      "Nasenpflege, Tranexamsäure, Laser, Eisen, Bevacizumab bei schwerem Verlauf. Lungen-AVM embolisieren",
    ],
    wichtig: [
      "Lungen-AVM suchen (Echo mit Kontrastbläschen): Schlaganfall und Hirnabszess. Antibiotikaprophylaxe vor Zahneingriff",
    ],
  },
  { name: "Brugada-Syndrom",
    faelle: ["brugada"],
    quellen: ["brugada", "va"],
    erkennen: [
      "Typ 1: ST-Hebung ab 2 mm, zeltförmig, dann negatives T in V1 oder V2. Ajmalin-Test bei Verdacht",
    ],
    therapie: [
      "Überlebter Stillstand oder rhythmogene Synkope: Defibrillator. Elektrischer Sturm: Isoprenalin, Chinidin",
    ],
    wichtig: [
      "Fieber sofort senken. Verbotene Medikamente unter brugadadrugs.org",
    ],
  },
  { name: "Vorhofflattern",
    faelle: ["vorhofflattern"],
    quellen: ["svt", "vhf"],
    erkennen: [
      "Sägezahn in II, III, aVF, etwa 300 pro Minute, oft 2:1 mit Puls 150",
    ],
    therapie: [
      "Instabil: Kardioversion. Dauerhaft: Ablation des cavotrikuspidalen Isthmus",
      "Antikoagulation: mit Vorhofflimmern nach CHA2DS2-VA, bei reinem Flattern erwägen",
    ],
  },
  { name: "Kammerflimmern",
    faelle: ["kammerflimmern"],
    quellen: ["reanimation", "va"],
    erkennen: [
      "Kein Puls, unregelmäßige Wellen ohne QRS",
    ],
    therapie: [
      "Sofort drücken und defibrillieren, alle 2 Minuten wiederholen",
      "Nach dem 3. Schock Adrenalin 1 mg und Amiodaron 300 mg",
    ],
    wichtig: [
      "Ursachen: 4 H und HITS. Danach Koronarangiographie bei Verdacht auf Infarkt",
    ],
  },
  { name: "Tonsillitis und Peritonsillarabszess",
    faelle: ["angina-tonsillaris", "peritonsillarabszess"],
    quellen: ["tonsille", "hno"],
    erkennen: [
      "McIsaac-Score: Fieber über 38, kein Husten, Lymphknoten, Beläge, Alter. Ab 3 Punkten Streptokokken wahrscheinlich",
      "Abszess: Kieferklemme, kloßige Sprache, Zäpfchen zur gesunden Seite",
    ],
    therapie: [
      "Ibuprofen. Streptokokken: Penicillin V. Abszess: punktieren oder öffnen und Antibiotikum",
    ],
    wichtig: [
      "Bei Mononukleose kein Amoxicillin (Ausschlag). Halsschwellung und Atemnot: CT",
    ],
  },
  { name: "Orale Leukoplakie und Mundhöhlenkarzinom",
    faelle: ["zungenkarzinom", "orale-leukoplakie"],
    quellen: ["mund"],
    erkennen: [
      "Weißer Fleck, nicht abwischbar, oder Ulkus länger als 2 Wochen: Biopsie",
    ],
    therapie: [
      "Leukoplakie mit Dysplasie: entfernen. Karzinom: Operation mit Halslymphknoten, bei Risiko Bestrahlung plus Cisplatin",
    ],
    wichtig: [
      "Zungenrand, Mundboden und rote Anteile sind am gefährlichsten. Rauchen und Alkohol",
    ],
  },
  { name: "Aphthe",
    faelle: ["aphthe"],
    quellen: ["aphthe"],
    erkennen: [
      "Rund, schmerzhaft, roter Rand, unverhornte Schleimhaut. Unter 1 cm heilt in 1 bis 2 Wochen",
    ],
    therapie: [
      "Kortison lokal, Lidocain. Schwer: Colchicin",
    ],
    wichtig: [
      "Oft oder groß: Morbus Behçet, Zöliakie, Crohn, HIV, Mangel an Eisen, B12, Folat",
    ],
  },
  { name: "Autosomal-dominante polyzystische Nierenerkrankung",
    faelle: ["adpkd"],
    quellen: ["adpkd"],
    erkennen: [
      "Familie plus Zysten: 15 bis 39 Jahre mindestens 3 insgesamt, 40 bis 59 Jahre mindestens 2 pro Seite",
    ],
    therapie: [
      "Blutdruck streng, ACE-Hemmer oder Sartan, viel trinken. Schneller Verlauf: Tolvaptan",
    ],
    wichtig: [
      "Hirnaneurysma bei belasteter Familie suchen. Leberzysten, Mitralklappenprolaps",
    ],
  },
  { name: "Bauchaortenaneurysma",
    faelle: ["bauchaortenaneurysma"],
    quellen: ["baa"],
    erkennen: [
      "Ab 30 mm. Männer ab 65 Jahren: einmal Ultraschall auf Kassenkosten",
    ],
    therapie: [
      "Männer ab 55 mm, Frauen ab 50 mm oder Wachstum über 10 mm im Jahr: Stentprothese oder offen",
    ],
    wichtig: [
      "Bauch- oder Rückenschmerz und Schock: Ruptur, sofort operieren, Blutdruck niedrig lassen",
    ],
  },
  { name: "Varikose und Ulcus cruris venosum",
    faelle: ["varikose", "ulcus-cruris-venosum"],
    quellen: ["ulcus"],
    erkennen: [
      "Duplex der Beinvenen, Knöchel-Arm-Index vor jeder Kompression. CEAP C0 bis C6",
    ],
    therapie: [
      "Kompression, Thermoablation oder Stripping der kranken Stammvene, Wunde säubern",
    ],
    wichtig: [
      "Heilt nach 6 Wochen richtiger Behandlung nicht: Biopsie. Keine Kompression bei Index unter 0,5",
    ],
  },
  { name: "Lipödem",
    faelle: ["lipoedem"],
    quellen: ["gba"],
    erkennen: [
      "Beide Beine symmetrisch, Schmerz bei Druck, blaue Flecken, Füße frei (Lymphödem: Fußrücken mit betroffen, Stemmer positiv)",
    ],
    therapie: [
      "Kompression, Bewegung, Gewicht. Hilft das nicht: Liposuktion, inzwischen in allen Stadien Kassenleistung unter Bedingungen",
    ],
  },
  { name: "Primärer Hyperparathyreoidismus",
    faelle: ["labor-phpt", "nsd-adenom"],
    quellen: ["phpt"],
    erkennen: [
      "Calcium hoch, Parathormon hoch oder unpassend normal, Phosphat niedrig. Calcium im 24-Stunden-Urin",
    ],
    therapie: [
      "Operation bei Beschwerden, unter 50 Jahren, Nierensteinen, Osteoporose, eGFR unter 60 oder Calcium über 0,25 mmol/l oberhalb der Norm",
    ],
    wichtig: [
      "Familiäre hypokalziurische Hyperkalzämie ausschließen, sie wird nicht operiert",
    ],
  },
  { name: "Bakterielle Meningitis",
    faelle: ["labor-meningitis", "pneumokokken-liquor"],
    quellen: ["meningitis"],
    erkennen: [
      "Liquor: über 1000 Zellen, Granulozyten, Laktat über 3,5 mmol/l, Glucosequotient niedrig, Eiweiß hoch",
    ],
    therapie: [
      "Sofort Blutkulturen, Dexamethason 10 mg, Ceftriaxon plus Ampicillin. Erst CT nur bei Koma, Herdzeichen, Krampf",
    ],
    wichtig: [
      "Antibiotikum nicht wegen CT oder Punktion verzögern",
    ],
  },
  { name: "Purpura fulminans",
    faelle: ["purpura-fulminans"],
    quellen: ["stiko", "meningitis"],
    erkennen: [
      "Fieber und schnell wachsende, nicht wegdrückbare Blutungen: Meningokokkensepsis",
    ],
    therapie: [
      "Sofort Ceftriaxon, Volumen, Intensivstation. Kontaktpersonen: Rifampicin, Ciprofloxacin oder Ceftriaxon",
    ],
    wichtig: [
      "Waterhouse-Friderichsen-Syndrom: Hydrocortison",
    ],
  },
  { name: "Kryptokokken-Meningitis",
    faelle: ["kryptokokken"],
    quellen: ["krypto"],
    erkennen: [
      "CD4 unter 100/µl, Kopfschmerz über Wochen. Antigen in Blut und Liquor, Tuschepräparat, Druck messen",
    ],
    therapie: [
      "Einmal liposomales Amphotericin B 10 mg/kg, dazu 14 Tage Flucytosin und Fluconazol 1200 mg. Hoher Druck: täglich punktieren",
    ],
    wichtig: [
      "Mit der HIV-Therapie 4 bis 6 Wochen warten",
    ],
  },
  { name: "Scharlach",
    faelle: ["scharlachzunge"],
    quellen: ["tonsille"],
    erkennen: [
      "Himbeerzunge, feiner Ausschlag, blass um den Mund, Leistenbeuge betont. Schnelltest",
    ],
    therapie: [
      "Penicillin V, danach ab 24 Stunden nicht mehr ansteckend",
    ],
    wichtig: [
      "Folgen: rheumatisches Fieber, Glomerulonephritis",
    ],
  },
  { name: "Mumps",
    faelle: ["mumps"],
    quellen: ["stiko"],
    erkennen: [
      "Parotis schwillt, Ohrläppchen steht ab. IgM oder PCR aus dem Rachen",
    ],
    therapie: [
      "Schmerzmittel, 5 Tage isolieren. Impfung: 2 Dosen MMR mit 11 und 15 Monaten",
    ],
    wichtig: [
      "Orchitis nach der Pubertät, Meningitis, Taubheit",
    ],
  },
  { name: "Tollwut",
    faelle: ["negri-koerperchen"],
    quellen: ["stiko"],
    erkennen: [
      "Biss im Ausland (Hund) oder Fledermaus. Beschwerden kommen erst nach Wochen",
    ],
    therapie: [
      "Wunde 15 Minuten mit Seife waschen, sofort aktiv impfen, bei Bisswunde dazu Immunglobulin",
    ],
    wichtig: [
      "Nach Ausbruch fast immer tödlich",
    ],
  },
  { name: "Asplenie",
    faelle: ["howell-jolly"],
    quellen: ["stiko"],
    erkennen: [
      "Howell-Jolly-Körperchen im Ausstrich. Milz entfernt oder Sichelzellkrankheit",
    ],
    therapie: [
      "Impfen: Pneumokokken, Meningokokken ACWY und B, Haemophilus, Influenza. Notfallausweis und Notfallantibiotikum",
    ],
    wichtig: [
      "Fieber ist ein Notfall: OPSI, sofort Ceftriaxon",
    ],
  },
  { name: "Fragmentozyten: thrombotische Mikroangiopathie",
    faelle: ["fragmentozyten"],
    quellen: ["ttp"],
    erkennen: [
      "Fragmentozyten, Thrombopenie, LDH hoch, Haptoglobin niedrig, Coombs negativ. ADAMTS13 unter 10 %: TTP",
    ],
    therapie: [
      "TTP: sofort Plasmaaustausch, Prednisolon, Caplacizumab, Rituximab. Komplementbedingtes HUS: Eculizumab",
    ],
    wichtig: [
      "Nicht auf den Laborwert warten. Keine Thrombozyten ohne lebensbedrohliche Blutung",
    ],
  },
  { name: "Tinea capitis",
    faelle: ["tinea-capitis"],
    quellen: ["tinea"],
    erkennen: [
      "Kind, schuppige kahle Stelle, abgebrochene Haare. Pilzkultur und PCR",
    ],
    therapie: [
      "Immer systemisch: Terbinafin (Trichophyton), Itraconazol (Microsporum), dazu Shampoo",
    ],
    wichtig: [
      "Haustier und Familie untersuchen. Kerion nicht aufschneiden",
    ],
  },
  { name: "Pocken und Mpox",
    faelle: ["pocken", "variola-tem"],
    quellen: ["stiko"],
    erkennen: [
      "Pocken: alle Pusteln gleich alt, Gesicht und Gliedmaßen. Mpox: oft genital, Lymphknoten. PCR aus der Pustel",
    ],
    therapie: [
      "Lindern, Isolieren bis die Krusten abfallen. Impfung mit MVA-BN auch nach Kontakt, möglichst innerhalb von 14 Tagen",
    ],
    wichtig: [
      "Verdacht auf Pocken: sofort Gesundheitsamt",
    ],
  },
  { name: "Morbus Darier",
    faelle: ["morbus-darier", "darier-naegel"],
    quellen: ["derm/darier-disease"],
    erkennen: [
      "Fettig-braune Papeln in Hautfalten und am Rumpf, Nägel mit roten und weißen Längsstreifen und V-Kerbe. ATP2A2",
    ],
    therapie: [
      "Sonnenschutz, Pflege, Retinoide lokal, schwer: Acitretin. Infekte behandeln",
    ],
    wichtig: [
      "Bläschen und Fieber: Eczema herpeticatum. Acitretin: Verhütung bis 3 Jahre danach",
    ],
  },
  { name: "Necrobiosis lipoidica",
    faelle: ["necrobiosis-lipoidica"],
    quellen: ["derm/necrobiosis-lipoidica"],
    erkennen: [
      "Gelbliche, atrophe Platten am Schienbein. Blutzucker und HbA1c: 11 bis 65 % haben Diabetes oder Vorstufe",
    ],
    therapie: [
      "Kortison unter Folie oder in den Rand, Tacrolimus, PUVA. Schienbein schützen",
    ],
    wichtig: [
      "Lange offene Stelle: Plattenepithelkarzinom ausschließen",
    ],
  },
  { name: "Morphea (zirkumskripte Sklerodermie)",
    faelle: ["morphea", "coup-de-sabre"],
    quellen: ["derm/morphoea"],
    erkennen: [
      "Harte, helle Platte mit lila Rand. Kein Raynaud, keine Finger, keine inneren Organe",
    ],
    therapie: [
      "Umschrieben: Kortison lokal, UVA1. Linear, tief oder schnell: Methotrexat plus Kortison",
    ],
    wichtig: [
      "Coup de sabre: Krampf, Kopfschmerz und Uveitis erfragen, MRT und Augenarzt",
    ],
  },
  { name: "Acanthosis nigricans",
    faelle: ["acanthosis-nigricans"],
    quellen: ["derm/acanthosis-nigricans"],
    erkennen: [
      "Samtig-braune Falten an Hals und Achseln. HbA1c, Lipide, bei Frauen an PCOS denken",
    ],
    therapie: [
      "Gewicht senken, Metformin, Retinoide lokal",
    ],
    wichtig: [
      "Plötzlich, stark, Schleimhaut oder Juckreiz ohne Übergewicht: Magenkarzinom suchen",
    ],
  },
  { name: "Erythema ab igne",
    faelle: ["erythema-ab-igne"],
    quellen: ["derm/erythema-ab-igne"],
    erkennen: [
      "Braunes Netz an Bauch oder Rücken. Nach Wärmflasche, Heizkissen, Laptop fragen",
    ],
    therapie: [
      "Wärme weglassen, Flecken verblassen über Monate",
    ],
    wichtig: [
      "Wer dauernd wärmt, hat Schmerzen: Ursache suchen. Knoten oder Ulkus: Biopsie",
    ],
  },
  { name: "Xeroderma pigmentosum",
    faelle: ["xeroderma"],
    quellen: ["derm/xeroderma-pigmentosum"],
    erkennen: [
      "Schwerer Sonnenbrand beim ersten Kontakt, Sommersprossen vor dem 2. Lebensjahr. Test der DNA-Reparatur, Genetik",
    ],
    therapie: [
      "Kein UV-Licht: Kleidung, Brille, Folien an Fenstern. Haut alle 3 Monate prüfen, Tumoren früh entfernen. Vitamin D geben",
    ],
    wichtig: [
      "Nukleotidexzisionsreparatur defekt. Auch Augen und Gehör kontrollieren",
    ],
  },
  { name: "Becker-Nävus und Naevus sebaceus",
    faelle: ["becker-naevus", "naevus-sebaceus"],
    quellen: ["derm/becker-naevus", "derm/sebaceous-naevus"],
    erkennen: [
      "Becker: junger Mann, brauner Fleck mit Haaren an der Schulter, ab der Pubertät",
      "Naevus sebaceus: gelbliche, haarlose Platte am Kopf seit Geburt",
    ],
    therapie: [
      "Becker: Laser nur kosmetisch. Naevus sebaceus: beobachten oder ab der Pubertät ausschneiden",
    ],
    wichtig: [
      "Naevus sebaceus: 10 bis 20 % Zweittumoren, meist gutartig. Neuer Knoten: Biopsie",
    ],
  },
  { name: "Gutartige Hauttumoren",
    faelle: ["syringom", "seniles-angiom", "fibrom"],
    quellen: ["derm/syringoma", "derm/cherry-angioma"],
    erkennen: [
      "Syringom: kleine Papeln am Unterlid. Angiom: kirschrot, ab 30 Jahren. Fibrom: gestielt, weich, in Falten",
    ],
    therapie: [
      "Nur kosmetisch: Laser, Elektrokauter, Abtragen",
    ],
    wichtig: [
      "Dunkles oder thrombosiertes Angiom: Dermatoskop, Melanom ausschließen",
    ],
  },
  { name: "Keratoma sulcatum",
    faelle: ["keratoma-sulcatum"],
    quellen: ["derm/pitted-keratolysis"],
    erkennen: [
      "Kleine Gruben an der Fußsohle, Geruch, starkes Schwitzen. Corynebakterien, Kytococcus",
    ],
    therapie: [
      "Füße trocken halten, Clindamycin, Erythromycin oder Fusidinsäure lokal, Aluminiumchlorid",
    ],
  },
  { name: "Buruli-Ulkus",
    faelle: ["buruli"],
    quellen: ["derm/buruli-ulcer"],
    erkennen: [
      "Schmerzloses Ulkus mit unterminiertem Rand, Westafrika oder Australien. PCR auf Mycobacterium ulcerans",
    ],
    therapie: [
      "Rifampicin plus Clarithromycin für 8 Wochen, bei Bedarf Operation",
    ],
  },
  { name: "Livedo",
    faelle: ["livedo-reticularis"],
    quellen: ["derm/livedo-reticularis"],
    erkennen: [
      "Reticularis: geschlossenes Netz, verschwindet in der Wärme. Racemosa: offene Ringe, bleibt",
    ],
    therapie: [
      "Reticularis: warm halten. Racemosa: Ursache behandeln",
    ],
    wichtig: [
      "Racemosa: Antiphospholipid-Antikörper, Vaskulitis, Schlaganfall (Sneddon-Syndrom)",
    ],
  },
  { name: "Tungiasis und Myiasis",
    faelle: ["tunga-penetrans", "myiasis"],
    quellen: ["derm/tungiasis"],
    erkennen: [
      "Tungiasis: weißer Knoten mit schwarzem Punkt am Fuß. Myiasis: Furunkel mit Loch, darin bewegt sich etwas",
    ],
    therapie: [
      "Tungiasis: Floh steril entfernen oder mit Dimeticon ersticken. Myiasis: Loch mit Vaseline verschließen, Larve herausziehen",
    ],
    wichtig: [
      "Tetanusschutz prüfen",
    ],
  },
  { name: "Hyphäma",
    faelle: ["hyphaema"],
    quellen: ["eye/Hyphema"],
    erkennen: [
      "Blutspiegel in der Vorderkammer, Grad I bis IV. Erst Bulbusruptur ausschließen, dann Druck messen",
    ],
    therapie: [
      "Augenschild, Kopf 45 Grad hoch, Ruhe, Atropin- und Kortisontropfen, Druck senken",
      "Spülen bei zu hohem Druck, verfärbter Hornhaut oder wenn großes Blut bleibt",
    ],
    wichtig: [
      "Nachblutung in den ersten 5 Tagen (5 bis 10 %). Kein ASS. Sichelzellkrankheit: kein Acetazolamid",
    ],
  },
  { name: "Makulaforamen",
    faelle: ["makulaforamen"],
    quellen: ["eye/Macular_Hole"],
    erkennen: [
      "Ältere Frau, Verzerrtsehen, zentraler Fleck. OCT beweist es",
    ],
    therapie: [
      "Früh: beobachten. Durchgehend: Vitrektomie mit Gas, etwa 90 % schließen sich",
    ],
    wichtig: [
      "Mit Gas im Auge kein Flug und kein Lachgas",
    ],
  },
  { name: "Zentrale seröse Chorioretinopathie",
    faelle: ["zentrale-seroese-chorioretinopathie"],
    quellen: ["eye/Central_Serous_Chorioretinopathy"],
    erkennen: [
      "Mann, 30 bis 50 Jahre, grauer Fleck, Stress oder Kortison. OCT: Flüssigkeit unter der Netzhaut",
    ],
    therapie: [
      "Meist abwarten, 3 bis 4 Monate. Kortison absetzen. Chronisch: photodynamische Therapie mit halber Dosis",
    ],
    wichtig: [
      "Kortison heilt hier nicht, sondern schadet, auch als Nasenspray",
    ],
  },
  { name: "Aniridie",
    faelle: ["aniridie"],
    quellen: ["eye/Aniridia"],
    erkennen: [
      "Iris fehlt, Nystagmus, Blendung. PAX6-Gen. WAGR: Wilms-Tumor, Aniridie, urogenital, Entwicklungsverzögerung",
    ],
    therapie: [
      "Brille mit Lichtschutz, Glaukomkontrolle mindestens jährlich",
    ],
    wichtig: [
      "Bis der Gentest WAGR ausschließt: Nierensonographie alle 3 Monate bis 8 Jahre",
    ],
  },
  { name: "Kolobom und Morning-Glory-Papille",
    faelle: ["iriskolobom", "morning-glory"],
    quellen: ["msd/professional/pediatrics/congenital-craniofacial-anomalies/congenital-eye-anomalies"],
    erkennen: [
      "Schlüssellochpupille nach unten: Augenspalte nicht verschlossen. Netzhaut und Papille mit ansehen",
    ],
    therapie: [
      "Brille, Amblyopie behandeln, Netzhautablösung früh erkennen",
    ],
    wichtig: [
      "Iriskolobom: CHARGE-Syndrom. Morning Glory: MRT wegen basaler Enzephalozele und Moyamoya",
    ],
  },
  { name: "Ectopia lentis",
    faelle: ["ectopia-lentis"],
    quellen: ["eye/Ectopia_Lentis", "marfan"],
    erkennen: [
      "Marfan: nach oben außen. Homocystinurie: meist nach unten innen. Häufigste Ursache: Trauma",
    ],
    therapie: [
      "Brille, bei Komplikation Linse entfernen",
    ],
    wichtig: [
      "Echo der Aorta und Homocystein bestimmen",
    ],
  },
  { name: "Hyposphagma",
    faelle: ["hyposphagma"],
    quellen: ["msd/professional/eye-disorders/conjunctival-and-scleral-disorders/subconjunctival-hemorrhages"],
    erkennen: [
      "Scharf begrenzte rote Fläche, kein Schmerz, Sehen normal. Blutdruck messen",
    ],
    therapie: [
      "Nichts nötig, weg in 1 bis 3 Wochen",
    ],
    wichtig: [
      "Nach Trauma ohne hinteren Rand: Schädelbasis- oder Bulbusverletzung. Oft wieder: Gerinnung",
    ],
  },
  { name: "Dermatochalasis",
    faelle: ["dermatochalasis"],
    quellen: ["eye/Dermatochalasis"],
    erkennen: [
      "Überschüssige Lidhaut, Lidkante steht normal (Ptosis: Lidkante hängt). Gesichtsfeld prüfen",
    ],
    therapie: [
      "Blepharoplastik. Bei Gesichtsfeldausfall kann die Kasse zahlen",
    ],
  },
  { name: "Bandkeratopathie und Hornhauttrübung bei Speicherkrankheit",
    faelle: ["bandkeratopathie", "mps-hornhauttruebung"],
    quellen: ["eye/Calcific_Band_Keratopathy"],
    erkennen: [
      "Band: Kalk im Lidspalt. Calcium, Phosphat, Nierenwerte. Kind: Uveitis bei juveniler Arthritis",
      "Mukopolysaccharidose: ganze Hornhaut trüb bei Typ I, klar bei Hunter (Typ II). Enzym im Blut",
    ],
    therapie: [
      "Band: abschaben mit EDTA. MPS: Enzymersatz, Hurler früh Stammzelltransplantation",
    ],
  },
  { name: "Harmlose Zungenbefunde",
    faelle: ["schwarze-haarzunge", "lingua-geographica"],
    quellen: ["msd/professional/dental-disorders/lip-and-tongue-disorders/tongue-discoloration-and-other-changes"],
    erkennen: [
      "Landkartenzunge: rote Flächen mit weißem Rand, wandern. Haarzunge: Rauchen, Antibiotika, Mundspülung",
    ],
    therapie: [
      "Landkartenzunge: keine, bei Brennen Kortison lokal. Haarzunge: Zunge bürsten, Auslöser weg",
    ],
  },
  { name: "Gingivahyperplasie",
    faelle: ["gingivahyperplasie"],
    quellen: ["msd/professional/dental-disorders/periodontal-disorders/gingival-hyperplasia"],
    erkennen: [
      "Phenytoin, Ciclosporin, Calciumantagonisten (Nifedipin). Blutbild",
    ],
    therapie: [
      "Medikament wechseln, Zähne gründlich reinigen, überschüssiges Gewebe abtragen",
    ],
    wichtig: [
      "Schnell, blutend, blass: akute myeloische Leukämie (monozytär)",
    ],
  },
  { name: "Nekrotisierende Gingivitis",
    faelle: ["nekrotisierende-gingivitis"],
    quellen: ["msd/professional/dental-disorders/periodontal-disorders/acute-necrotizing-ulcerative-gingivitis-anug"],
    erkennen: [
      "Schmerz, Blutung, ausgestanzte Papillen, Mundgeruch. Raucher, Stress",
    ],
    therapie: [
      "Zahnärztlich reinigen, Chlorhexidin, bei Fieber Metronidazol 500 mg alle 8 Stunden",
    ],
    wichtig: [
      "HIV-Test anbieten",
    ],
  },
  { name: "Karies",
    faelle: ["karies"],
    quellen: ["msd/professional/dental-disorders/common-dental-disorders/caries"],
    erkennen: [
      "Weißer Kreidefleck ist der Beginn und noch umkehrbar. Kälteschmerz kurz: Pulpa lebt",
    ],
    therapie: [
      "Früh: Fluorid. Loch: Füllung. Pulpa entzündet: Wurzelbehandlung",
      "Vorbeugen: Zahnpasta mit Fluorid zweimal täglich, wenig Zucker, Versiegelung",
    ],
  },
  { name: "Perikoronitis und Zahnfistel",
    faelle: ["perikoronitis", "zahnfistel"],
    quellen: ["msd/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/toothache-and-infection"],
    erkennen: [
      "Perikoronitis: halb durchgebrochener Weisheitszahn. Fistel: toter Zahn, Röntgen mit Guttapercha-Stift",
    ],
    therapie: [
      "Spülen mit Chlorhexidin, Abszess öffnen. Ursache: Weisheitszahn ziehen oder Wurzelbehandlung",
    ],
    wichtig: [
      "Mundboden hart, Kieferklemme, Schluckstörung: Ludwig-Angina, Atemweg sichern",
    ],
  },
  { name: "Kiefertumoren und Torus",
    faelle: ["ameloblastom-ct", "keratozyste-opg", "torus-mandibularis", "torus-palatinus"],
    quellen: ["msd/professional/oncology/tumors-of-the-head-and-neck/jaw-tumors"],
    erkennen: [
      "Ameloblastom: seifenblasenartig, meist Kieferwinkel. Keratozyste: wächst in Längsrichtung, kommt oft wieder",
      "Torus: knochenharter Buckel in der Gaumenmitte oder innen am Unterkiefer",
    ],
    therapie: [
      "Ameloblastom: mit Rand entfernen. Keratozyste: ausschälen und Rand nachbehandeln. Torus: nur wenn eine Prothese stört",
    ],
    wichtig: [
      "Mehrere Keratozysten: Gorlin-Goltz-Syndrom mit Basalzellkarzinomen",
    ],
  },
  { name: "Nasenpolypen",
    faelle: ["nasenpolyp"],
    quellen: ["msd/professional/ear-nose-and-throat-disorders/nose-and-paranasal-sinus-disorders/nasal-polyps"],
    erkennen: [
      "Blass, glasig, unempfindlich, beidseits. Endoskopie, CT vor Operation",
    ],
    therapie: [
      "Kortisonspray, Spülung. Danach Operation oder Dupilumab",
    ],
    wichtig: [
      "Einseitig: Tumor ausschließen. Kind: Mukoviszidose. Asthma und Reaktion auf ASS: Morbus Widal",
    ],
  },
  { name: "Othämatom und Blumenkohlohr",
    faelle: ["blumenkohlohr"],
    quellen: [],
    erkennen: [
      "Ringer oder Boxer. Bluterguss zwischen Knorpel und Perichondrium",
    ],
    therapie: [
      "Frisch: innerhalb weniger Tage entleeren, Druckverband mit Nähten. Alt: nur plastische Operation",
    ],
    wichtig: [
      "Rötung: Perichondritis, Ciprofloxacin",
    ],
  },
  { name: "Präaurikuläre Fistel",
    faelle: ["praeaurikulaere-fistel"],
    quellen: [],
    erkennen: [
      "Grübchen vor dem Ohr, meist zufällig",
    ],
    therapie: [
      "Ruhig: lassen. Entzündet: Antibiotikum, danach Gang ganz entfernen",
    ],
    wichtig: [
      "Mit Halsfistel oder Hörstörung: branchio-oto-renales Syndrom, Hörtest und Nierensonographie",
    ],
  },
  { name: "Ranula und Mukozele",
    faelle: ["ranula", "mukozele"],
    quellen: ["derm/mucocoele-of-the-lip"],
    erkennen: [
      "Mukozele: Bläschen an der Unterlippe nach Biss. Ranula: bläulich im Mundboden, Glandula sublingualis",
    ],
    therapie: [
      "Mukozele: heilt oft allein, sonst mit der kleinen Drüse entfernen. Ranula: Glandula sublingualis entfernen",
    ],
  },
  { name: "Speichelstein",
    faelle: ["sialolithiasis"],
    quellen: [],
    erkennen: [
      "Schwellung beim Essen, meist Glandula submandibularis. Stein tasten, Sonographie",
    ],
    therapie: [
      "Kauen, saure Drops, Massage, trinken. Sonst Gang schlitzen oder Sialendoskopie",
    ],
    wichtig: [
      "Eiter und Fieber: Amoxicillin/Clavulansäure",
    ],
  },
  { name: "Tonsillenstein",
    faelle: ["tonsillenstein"],
    quellen: [],
    erkennen: [
      "Gelbweißer Brocken in der Krypte, Mundgeruch, kein Fieber",
    ],
    therapie: [
      "Ausdrücken oder spülen, nur selten Operation",
    ],
  },
  { name: "Ankyloglosson",
    faelle: ["ankyloglosson"],
    quellen: [],
    erkennen: [
      "Zunge kommt nicht über die Zahnleiste, Spitze herzförmig. Beim Stillen zusehen",
    ],
    therapie: [
      "Trinkt das Kind gut: nichts. Stillprobleme trotz Beratung: Bändchen durchtrennen",
    ],
  },
  { name: "Dentalfluorose, Amelogenesis imperfecta und Mesiodens",
    faelle: ["dentalfluorose", "amelogenesis-imperfecta", "mesiodens"],
    quellen: [],
    erkennen: [
      "Fluorose: weiße Linien, symmetrisch. Amelogenesis: alle Zähne, auch Familie. Mesiodens: Extrazahn zwischen den mittleren Schneidezähnen",
    ],
    therapie: [
      "Fluorose: bleichen, Infiltration. Amelogenesis: Kronen. Mesiodens: ziehen, wenn er andere Zähne stört",
    ],
    wichtig: [
      "Fluorid nur altersgerecht: entweder Tablette oder Zahnpasta",
    ],
  },
  { name: "Mediane Halszyste",
    faelle: ["mediane-halszyste"],
    quellen: [],
    erkennen: [
      "Mittellinie, steigt beim Schlucken und beim Herausstrecken der Zunge. Sonographie: ist eine normale Schilddrüse da?",
    ],
    therapie: [
      "Operation nach Sistrunk: Zyste, Gang und Mitte des Zungenbeins",
    ],
    wichtig: [
      "Entzündet: erst Antibiotikum",
    ],
  },
  { name: "Frambösie",
    faelle: ["frambosie"],
    quellen: ["msd/professional/infectious-diseases/spirochetes/bejel-pinta-and-yaws"],
    erkennen: [
      "Kind in den Tropen, himbeerartige nässende Papel am Bein. Syphilis-Serologie positiv",
    ],
    therapie: [
      "Azithromycin 30 mg/kg einmal (höchstens 2 g), sonst Benzathin-Penicillin",
    ],
    wichtig: [
      "Kein Sexualkontakt nötig. Unbehandelt zerstört sie Knochen",
    ],
  },
  { name: "Rheumatisches Fieber",
    faelle: ["erythema-marginatum"],
    quellen: ["msd/professional/pediatrics/miscellaneous-bacterial-infections-in-infants-and-children/rheumatic-fever"],
    erkennen: [
      "Jones: 2 Hauptkriterien oder 1 Haupt- plus 2 Nebenkriterien, dazu Streptokokkennachweis",
      "Haupt: Karditis, Polyarthritis, Chorea, Erythema marginatum, Knötchen",
    ],
    therapie: [
      "Penicillin, ASS oder NSAR, bei schwerer Karditis Kortison",
      "Rückfall vorbeugen: Benzathin-Penicillin alle 3 bis 4 Wochen über Jahre",
    ],
    wichtig: [
      "Echo bei jedem",
    ],
  },
  { name: "Rinderbandwurm",
    faelle: ["rinderbandwurm"],
    quellen: ["msd/professional/infectious-diseases/cestodes-tapeworms/taenia-saginata-beef-tapeworm-infection"],
    erkennen: [
      "Bewegliche Glieder im Stuhl, mindestens 15 Uterusäste, kein Hakenkranz",
    ],
    therapie: [
      "Praziquantel einmal, ersatzweise Niclosamid. Fleisch durchgaren",
    ],
    wichtig: [
      "Eier sehen aus wie beim Schweinebandwurm, der eine Zystizerkose macht",
    ],
  },
  { name: "Fischbandwurm",
    faelle: ["fischbandwurm"],
    quellen: ["msd/professional/infectious-diseases/cestodes-tapeworms/diphyllobothriasis-fish-tapeworm-infection"],
    erkennen: [
      "Roher Süßwasserfisch. Eier mit Deckel, breite Glieder. Blutbild und Vitamin B12",
    ],
    therapie: [
      "Praziquantel einmal, Vitamin B12 bei Mangel. Fisch vorher einfrieren",
    ],
  },
  { name: "Endemische Mykosen",
    faelle: ["blastomyces", "paracoccidioides", "talaromyces"],
    quellen: ["msd/professional/infectious-diseases/fungi/blastomycosis", "msd/professional/infectious-diseases/fungi/paracoccidioidomycosis"],
    erkennen: [
      "Blastomyces: breite Knospe, Nordamerika. Paracoccidioides: Steuerrad, Südamerika. Talaromyces: Querwand, Südostasien, HIV",
      "Lunge und Haut. Kultur, Histologie, Antigen oder Serologie",
    ],
    therapie: [
      "Leicht: Itraconazol über Monate. Schwer: erst liposomales Amphotericin B",
    ],
    wichtig: [
      "Labor warnen, Kulturen sind ansteckend. Reiseanamnese",
    ],
  },
  { name: "Chromoblastomykose",
    faelle: ["chromomykose"],
    quellen: ["msd/professional/infectious-diseases/fungi/chromoblastomycosis"],
    erkennen: [
      "Warzige Platte am Bein, Tropen. Braune, kupferpfennigartige Zellen mit Querwänden",
    ],
    therapie: [
      "Itraconazol oder Terbinafin über viele Monate, kleine Herde ausschneiden oder vereisen",
    ],
  },
  { name: "Campylobacter-Enteritis",
    faelle: ["campylobacter"],
    quellen: ["msd/professional/infectious-diseases/gram-negative-bacilli/campylobacter-infections"],
    erkennen: [
      "Geflügel. Krampf, Fieber, blutiger Durchfall. PCR oder Kultur",
    ],
    therapie: [
      "Flüssigkeit. Schwer oder abwehrschwach: Azithromycin",
    ],
    wichtig: [
      "Danach möglich: Guillain-Barré-Syndrom (etwa 1 von 1000), reaktive Arthritis. Meldepflicht",
    ],
  },
  { name: "Staphylococcus aureus",
    faelle: ["staphylokokken-gram", "staphylokokken-rem"],
    quellen: ["bzk", "ie", "msd/professional/infectious-diseases/gram-positive-cocci/staphylococcal-infections"],
    erkennen: [
      "Grampositive Haufen, Katalase und Koagulase positiv",
    ],
    therapie: [
      "MSSA: Cefazolin oder Flucloxacillin. MRSA: Vancomycin oder Daptomycin (nicht bei Pneumonie)",
    ],
    wichtig: [
      "In der Blutkultur nie Verunreinigung: Echo, Fremdkörper entfernen, alle 2 Tage neue Kultur, mindestens 14 Tage behandeln",
    ],
  },
  { name: "Streptokokken",
    faelle: ["streptokokken-gram"],
    quellen: ["tonsille", "hno"],
    erkennen: [
      "Ketten, Katalase negativ. A: beta-Hämolyse, Bacitracin. B: Neugeborene. Pneumokokken: Paare, Optochin",
    ],
    therapie: [
      "Penicillin wirkt bei Gruppe A immer",
    ],
    wichtig: [
      "Schmerz stärker als der Befund: nekrotisierende Fasziitis, sofort operieren und Clindamycin dazu",
    ],
  },
  { name: "Enterokokken",
    faelle: ["enterokokken"],
    quellen: ["ie", "msd/professional/infectious-diseases/gram-positive-cocci/enterococcal-infections"],
    erkennen: [
      "Paare und kurze Ketten. Harnweg, Galle, Endokarditis. Cephalosporine wirken nicht",
    ],
    therapie: [
      "Faecalis: Ampicillin. Faecium: Vancomycin. VRE: Linezolid oder Daptomycin",
    ],
    wichtig: [
      "Endokarditis durch faecalis: Ampicillin plus Ceftriaxon, danach Koloskopie",
    ],
  },
  { name: "Proteus mirabilis",
    faelle: ["proteus-schwaermen"],
    quellen: [],
    erkennen: [
      "Schwärmt auf der Platte, Urease positiv, Urin-pH hoch",
    ],
    therapie: [
      "Nach Antibiogramm, Nitrofurantoin wirkt nicht",
    ],
    wichtig: [
      "Immer wieder derselbe Keim: Struvitstein suchen",
    ],
  },
  { name: "Rotavirus",
    faelle: ["rotavirus"],
    quellen: ["rota"],
    erkennen: [
      "Kind unter 5 Jahren, Erbrechen und wässriger Durchfall. Antigen oder PCR im Stuhl",
    ],
    therapie: [
      "Trinklösung, keine Antibiotika. Schluckimpfung ab 6 Wochen, spätestens mit 12 Wochen beginnen",
    ],
    wichtig: [
      "Nach der Impfung selten Invagination. Nachweis ist meldepflichtig",
    ],
  },
  { name: "Norovirus",
    faelle: ["norovirus"],
    quellen: ["noro"],
    erkennen: [
      "Schwallartiges Erbrechen, Ausbruch in Heim oder Klinik, 1 bis 2 Tage. PCR",
    ],
    therapie: [
      "Flüssigkeit und Salze. Isolieren bis 48 Stunden nach dem letzten Symptom",
    ],
    wichtig: [
      "Viruzides Händemittel nötig. Ausscheidung im Stuhl oft 7 bis 14 Tage. Meldepflicht",
    ],
  },
  { name: "COVID-19",
    faelle: ["sars-cov-2"],
    quellen: ["msd/professional/infectious-diseases/covid-19/covid-19"],
    erkennen: [
      "PCR oder Antigentest aus dem Rachen, Sättigung messen",
    ],
    therapie: [
      "Risiko und Beginn vor höchstens 5 Tagen: Nirmatrelvir/Ritonavir, Wechselwirkungen prüfen",
      "Mit Sauerstoffbedarf: Dexamethason 6 mg für 10 Tage, Remdesivir, Heparin. Schlechter: Tocilizumab oder Baricitinib",
    ],
    wichtig: [
      "Ohne Sauerstoffbedarf kein Dexamethason",
    ],
  },
  { name: "Sinus- und Hirnvenenthrombose",
    faelle: ["sinusvenenthrombose"],
    quellen: ["cvst"],
    erkennen: [
      "Kopfschmerz, Krampf, wechselnde Ausfälle. CT oder MRT mit Venendarstellung. D-Dimere schließen sie nicht aus",
    ],
    therapie: [
      "Heparin in voller Dosis, auch bei Stauungsblutung. Danach DOAK für 3 bis 12 Monate",
      "Drohende Einklemmung: Entlastungskraniektomie",
    ],
    wichtig: [
      "Pille absetzen. Wochenbett, Mastoiditis, Thrombophilie. Antiphospholipid-Syndrom: Marcumar statt DOAK",
    ],
  },
  { name: "Hirnmetastase",
    faelle: ["hirnmetastase"],
    quellen: ["hirnmet"],
    erkennen: [
      "Oft mehrere, Mark-Rinden-Grenze, viel Ödem. Lunge, Brust, Melanom. MRT mit Kontrast, Primärtumor suchen",
    ],
    therapie: [
      "Dexamethason bei Ödem. Bis 4 Herde: stereotaktische Bestrahlung. Groß mit Druck: Operation und danach Bestrahlung",
    ],
    wichtig: [
      "Verdacht auf Lymphom: vor der Biopsie möglichst kein Kortison. Melanom, Niere, Chorionkarzinom bluten",
    ],
  },
  { name: "PRES",
    faelle: ["pres"],
    quellen: [],
    erkennen: [
      "Kopfschmerz, Krampf, Sehstörung. Ödem hinten parietookzipital, meist ohne Diffusionsstörung",
    ],
    therapie: [
      "Blutdruck langsam senken (in den ersten Stunden höchstens 20 bis 25 %), Auslöser absetzen (Tacrolimus, Ciclosporin)",
    ],
    wichtig: [
      "Schwangere: Eklampsie, Magnesium und Entbindung",
    ],
  },
  { name: "Kraniopharyngeom",
    faelle: ["kraniopharyngeom"],
    quellen: [],
    erkennen: [
      "Kind oder 50 bis 70 Jahre, verkalkt und zystisch über der Sella. Bitemporale Hemianopsie, Hormone",
    ],
    therapie: [
      "Operation, bei Rest Bestrahlung. Papilläre Form: BRAF- und MEK-Hemmer",
    ],
    wichtig: [
      "Danach oft Diabetes insipidus und Hypophyseninsuffizienz: zuerst Hydrocortison, dann Thyroxin",
    ],
  },
  { name: "Arachnoidalzyste",
    faelle: ["arachnoidalzyste"],
    quellen: [],
    erkennen: [
      "Signal wie Liquor in allen Sequenzen, Diffusion dunkel (Epidermoid: hell)",
    ],
    therapie: [
      "Meist lassen. Beschwerden durch Druck: Fensterung",
    ],
  },
  { name: "ADEM",
    faelle: ["adem"],
    quellen: [],
    erkennen: [
      "Kind nach Infekt, mehrere Ausfälle plus Enzephalopathie. Große, unscharfe Herde gleichen Alters. MOG-Antikörper",
    ],
    therapie: [
      "Methylprednisolon hoch dosiert für 3 bis 5 Tage, sonst Immunglobuline oder Plasmaaustausch",
    ],
    wichtig: [
      "Enzephalopathie ist Pflicht für die Diagnose. Vorher Aciclovir, bis Herpes ausgeschlossen ist",
    ],
  },
  { name: "X-chromosomale Adrenoleukodystrophie",
    faelle: ["ald"],
    quellen: ["msd/professional/pediatrics/inherited-disorders-of-metabolism/peroxisomal-disorders"],
    erkennen: [
      "Junge wird in der Schule schlechter. MRT: hintere Marklager. Überlangkettige Fettsäuren hoch, ABCD1",
    ],
    therapie: [
      "Früh: Stammzelltransplantation. Nebenniereninsuffizienz: Hydrocortison",
    ],
    wichtig: [
      "Bei jedem Jungen mit Morbus Addison danach suchen. Verwandte testen",
    ],
  },
  { name: "PKAN",
    faelle: ["pkan"],
    quellen: [],
    erkennen: [
      "Tigerauge im Pallidum (T2), Dystonie, Netzhautdegeneration. PANK2-Gen",
    ],
    therapie: [
      "Symptomatisch: Baclofen, Trihexyphenidyl, Botulinumtoxin, tiefe Hirnstimulation",
    ],
  },
  { name: "Tarlov-Zyste",
    faelle: ["tarlov"],
    quellen: [],
    erkennen: [
      "Zyste an der Nervenwurzel, meist S2 oder S3, fast immer Zufall",
    ],
    therapie: [
      "Keine. Nur bei eindeutigen Beschwerden Punktion oder Operation",
    ],
  },
  { name: "Kavernom und venöse Anomalie",
    faelle: ["kavernom", "dva"],
    quellen: [],
    erkennen: [
      "Kavernom: Popcorn mit dunklem Hämosiderinrand, in der Angiographie unsichtbar. DVA: Medusenhaupt",
    ],
    therapie: [
      "Kavernom: beobachten, bei Blutung oder Epilepsie entfernen. DVA: nichts",
    ],
    wichtig: [
      "DVA nie verschließen, sie leitet gesundes Hirn ab. Viele Kavernome: Familie (CCM-Gene)",
    ],
  },
  { name: "Neurodegenerative Einschlüsse",
    faelle: ["lewy-koerperchen", "neurofibrillen"],
    quellen: [],
    erkennen: [
      "Lewy-Körperchen: Alpha-Synuclein, Parkinson. Fibrillen: Tau, in der Zelle. Plaques: Amyloid, außerhalb",
    ],
    therapie: [
      "Alzheimer: Donepezil, Memantin, im Frühstadium Lecanemab oder Donanemab unter strengen Regeln. Parkinson: Levodopa",
    ],
    wichtig: [
      "Lewy-Körper-Demenz: kein Haloperidol. Vor Amyloid-Antikörpern: APOE4 testen und MRT",
    ],
  },
  { name: "GIST",
    faelle: ["gist"],
    quellen: ["msd/professional/oncology/tumors-of-the-gastrointestinal-tract/gastrointestinal-stromal-tumors-gists"],
    erkennen: [
      "Glatter Knoten unter der Schleimhaut, meist Magen. Endosonographie, CD117 und DOG1",
    ],
    therapie: [
      "Ganz entfernen. Hohes Risiko oder gestreut: Imatinib (Mutation vorher testen)",
    ],
    wichtig: [
      "PDGFRA-D842V: Imatinib wirkt nicht, Avapritinib",
    ],
  },
  { name: "MALT-Lymphom des Magens",
    faelle: ["magen-malt"],
    quellen: ["magen"],
    erkennen: [
      "Biopsien, Helicobacter-Test, Translokation t(11;18), Staging",
    ],
    therapie: [
      "Helicobacter beseitigen, auch das heilt die meisten. Kein Ansprechen: Bestrahlung",
    ],
  },
  { name: "Kollagene Kolitis und Melanosis coli",
    faelle: ["kollagene-kolitis", "melanosis-coli"],
    quellen: [],
    erkennen: [
      "Wässriger Durchfall, Koloskopie normal: Stufenbiopsien, Kollagenband über 10 µm",
      "Melanosis: brauner Darm durch Anthrachinone, harmlos",
    ],
    therapie: [
      "Budesonid 9 mg, Auslöser weg (NSAR, Protonenpumpenhemmer, SSRI), nicht rauchen. Melanosis: Abführmittel wechseln",
    ],
    wichtig: [
      "Zöliakie mit ausschließen",
    ],
  },
  { name: "Pseudomyxoma peritonei",
    faelle: ["pseudomyxoma"],
    quellen: [],
    erkennen: [
      "Gallertbauch, meist muzinöser Tumor der Appendix. CT: Leberrand gewellt",
    ],
    therapie: [
      "Zytoreduktion plus warme Chemotherapie im Bauch (HIPEC) im Zentrum",
    ],
  },
  { name: "Ösophagusspasmus",
    faelle: ["korkenzieher-oesophagus"],
    quellen: ["msd/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/diffuse-esophageal-spasm"],
    erkennen: [
      "Brustschmerz und Dysphagie, auch bei Flüssigem. Manometrie: vorzeitige Kontraktionen",
    ],
    therapie: [
      "Protonenpumpenhemmer probieren, Calciumantagonist, Nitrat, Botulinumtoxin, POEM",
    ],
    wichtig: [
      "Erst das Herz ausschließen. Opioide absetzen",
    ],
  },
  { name: "Lebermetastasen",
    faelle: ["lebermetastasen"],
    quellen: ["krk", "msd/professional/oncology/liver-cancers/metastatic-liver-cancer"],
    erkennen: [
      "Meist viele Herde. CT oder MRT, Biopsie bei unklarem Primärtumor",
    ],
    therapie: [
      "Darmkrebs: resezieren, wenn alles entfernbar ist, sonst Systemtherapie. Einzeln: Ablation",
    ],
  },
  { name: "Lungenmetastasen",
    faelle: ["lungenmetastasen"],
    quellen: [],
    erkennen: [
      "Viele runde Herde, unten betont. Niere, Darm, Brust, Hoden, Sarkom, Schilddrüse",
    ],
    therapie: [
      "Systemtherapie. Wenige Herde und Primärtumor im Griff: Resektion oder Bestrahlung",
    ],
    wichtig: [
      "Junger Mann: Hoden tasten, Marker. Heilbar",
    ],
  },
  { name: "Knochenmetastasen",
    faelle: ["knochenmetastasen-szinti", "superscan"],
    quellen: ["msd/professional/oncology/tumors-of-bones-and-joints/metastatic-bone-tumors"],
    erkennen: [
      "Brust, Lunge, Prostata, Niere, Schilddrüse. Superscan: überall viel, Nieren kaum zu sehen",
    ],
    therapie: [
      "Bestrahlung (oft einmal 8 Gy), Denosumab oder Bisphosphonat, bei Bruchgefahr stabilisieren",
    ],
    wichtig: [
      "Rückenschmerz und Beinschwäche: Dexamethason, sofort MRT der ganzen Wirbelsäule. Myelom: Szintigraphie oft negativ",
    ],
  },
  { name: "Nebennierentumoren",
    faelle: ["nnr-karzinom"],
    quellen: ["msd/professional/endocrine-and-metabolic-disorders/adrenal-disorders/nonfunctional-adrenal-masses"],
    erkennen: [
      "Bis 10 HU im CT ohne Kontrast: gutartig. Dexamethason-Hemmtest, Metanephrine, bei Hypertonie Aldosteron und Renin",
    ],
    therapie: [
      "Über 4 cm und nicht eindeutig gutartig oder hormonaktiv: Operation. Karzinom: ganz entfernen, Mitotan",
    ],
    wichtig: [
      "Vor jeder Biopsie Phäochromozytom ausschließen",
    ],
  },
  { name: "Fibroadenom und Phylloidestumor",
    faelle: ["fibroadenom", "phylloides"],
    quellen: ["msd/professional/gynecology-and-obstetrics/breast-disorders/breast-masses-breast-lumps"],
    erkennen: [
      "Fibroadenom: junge Frau, glatt, verschieblich. Phylloides: wächst schnell, blattartig. Sonographie, Stanzbiopsie",
    ],
    therapie: [
      "Fibroadenom: beobachten, bei Wachstum oder Beschwerden entfernen. Phylloides: mit freiem Rand entfernen",
    ],
    wichtig: [
      "Phylloides streut über das Blut, nicht in Achsellymphknoten",
    ],
  },
  { name: "Leiomyosarkom",
    faelle: ["leiomyosarkom"],
    quellen: ["msd/professional/oncology/gynecologic-tumors/uterine-sarcomas"],
    erkennen: [
      "Schnell wachsendes Myom nach der Menopause. Atypie, viele Mitosen, Nekrose",
    ],
    therapie: [
      "Gebärmutter im Ganzen entfernen. Fortgeschritten: Doxorubicin",
    ],
    wichtig: [
      "Myom bei Verdacht nie zerstückeln",
    ],
  },
  { name: "Brenner-Tumor",
    faelle: ["brenner-tumor"],
    quellen: ["msd/professional/oncology/gynecologic-tumors/ovarian-fallopian-tube-and-peritoneal-cancer"],
    erkennen: [
      "Epithelnester wie Urothel, Kerne mit Kaffeebohnenkerbe, meist gutartig. Ultraschall",
    ],
    therapie: [
      "Entfernen. Bösartiges Ovarialkarzinom: Debulking, Carboplatin plus Paclitaxel, PARP-Hemmer",
    ],
  },
  { name: "Thymom",
    faelle: ["thymom"],
    quellen: [],
    erkennen: [
      "Vorderes Mediastinum. Acetylcholinrezeptor-Antikörper bei jedem vor der Operation. AFP, Beta-hCG bei Jungen",
    ],
    therapie: [
      "Komplette Thymektomie, bei Rest Bestrahlung",
    ],
    wichtig: [
      "Myasthenie bei etwa einem Drittel. Auch Erythroblastopenie und Hypogammaglobulinämie",
    ],
  },
  { name: "Haarzellleukämie",
    faelle: ["haarzellleukaemie"],
    quellen: [],
    erkennen: [
      "Panzytopenie, Monozyten niedrig, große Milz, trockenes Mark. CD25, CD103, CD123, BRAF V600E",
    ],
    therapie: [
      "Bei Zytopenie oder Beschwerden: Cladribin, oft mit Rituximab. Rückfall: Vemurafenib",
    ],
  },
  { name: "Langerhans-Zell-Histiozytose",
    faelle: ["langerhans-histiozytose"],
    quellen: [],
    erkennen: [
      "Ausgestanzter Schädelherd beim Kind, Diabetes insipidus. CD1a, Langerin, BRAF",
    ],
    therapie: [
      "Ein Knochenherd: ausschaben oder abwarten. Mehrere Organe: Vinblastin plus Prednisolon, BRAF- oder MEK-Hemmer",
    ],
    wichtig: [
      "Lunge beim Raucher: aufhören hilft",
    ],
  },
  { name: "Besondere Erythrozyten und Granulozyten",
    faelle: ["akanthozyten", "echinozyten", "stomatozyten", "tropfenzellen", "may-hegglin"],
    quellen: [],
    erkennen: [
      "Akanthozyten: Leber, Abetalipoproteinämie. Echinozyten: Urämie, altes Blut. Stomatozyten: Alkohol. Tropfen: Myelofibrose, Thalassämie",
      "May-Hegglin: Riesenplättchen, Döhle-artige Einschlüsse, MYH9-Gen",
    ],
    therapie: [
      "Ursache behandeln. May-Hegglin: vor Eingriffen Tranexamsäure oder Plättchen, Hörtest und Urin kontrollieren",
    ],
    wichtig: [
      "May-Hegglin wird oft als ITP verkannt und unnötig mit Kortison behandelt",
    ],
  },
  { name: "Petechien",
    faelle: ["petechien"],
    quellen: ["meningitis"],
    erkennen: [
      "Nicht wegdrückbar. Zuerst Fieber prüfen, dann Blutbild, Ausstrich, Gerinnung",
    ],
    therapie: [
      "ITP mit Blutung: Prednisolon oder Dexamethason, schwer dazu Immunglobuline",
    ],
    wichtig: [
      "Fieber und Petechien: Meningokokken, sofort Ceftriaxon",
    ],
  },
  { name: "Alpha-1-Antitrypsin-Mangel",
    faelle: ["alpha-1-antitrypsinmangel"],
    quellen: ["msd/professional/pulmonary-disorders/chronic-obstructive-pulmonary-disease-and-related-disorders/alpha-1-antitrypsin-deficiency"],
    erkennen: [
      "Emphysem unten, jung. Kind mit langer Gelbsucht. Spiegel und Genotyp (PiZZ). Leber: PAS-positive Kugeln",
    ],
    therapie: [
      "Nicht rauchen, Inhalation wie COPD, Ersatz intravenös bei FEV1 35 bis 65 %. Leber: Transplantation",
    ],
    wichtig: [
      "Jeder COPD-Patient einmal testen",
    ],
  },
  { name: "Alkoholische Lebererkrankung",
    faelle: ["mallory-koerperchen"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/alcohol-related-liver-disease/alcohol-related-liver-disease"],
    erkennen: [
      "GOT/GPT über 2, GGT und MCV hoch. Hepatitis: Maddrey-Score ab 32 ist schwer",
    ],
    therapie: [
      "Kein Alkohol, Eiweiß 1,2 bis 1,5 g/kg, Thiamin. Schwer: Prednisolon 40 mg, nach 7 Tagen Lille-Score",
    ],
    wichtig: [
      "Vorher Infektion und Blutung ausschließen",
    ],
  },
  { name: "Takotsubo-Syndrom",
    faelle: ["takotsubo"],
    quellen: ["tako"],
    erkennen: [
      "Frau nach der Menopause, Schreck oder Krankheit. Herzspitze steht still, Koronarien frei, Troponin nur mäßig erhöht",
    ],
    therapie: [
      "ACE-Hemmer, Betablocker, bei Thrombus Antikoagulation. Erholt sich in Wochen bis Monaten",
    ],
    wichtig: [
      "Mit Enge im Ausflusstrakt keine Inotropika. Erst Koronarangiographie wie beim Infarkt",
    ],
  },
  { name: "Nussknacker-Syndrom",
    faelle: ["nussknacker"],
    quellen: [],
    erkennen: [
      "Linke Nierenvene zwischen Aorta und Arteria mesenterica superior. Hämaturie, Flankenschmerz links, Varikozele links",
    ],
    therapie: [
      "Jung und mild: abwarten, zunehmen. Schwer: Vene versetzen oder Stent",
    ],
  },
  { name: "Aortensklerose",
    faelle: ["aortensklerose"],
    quellen: [],
    erkennen: [
      "Zufallsbefund. Risikofaktoren messen: Blutdruck, LDL, HbA1c, Rauchen",
    ],
    therapie: [
      "Statin nach Gesamtrisiko, Blutdruck einstellen, nicht rauchen",
    ],
  },
  { name: "Hydrosalpinx und Uterus bicornis",
    faelle: ["hydrosalpinx", "uterus-bicornis"],
    quellen: [],
    erkennen: [
      "Hydrosalpinx: Tube wurstförmig mit Wasser, Folge von Chlamydien. Bicornis: Kerbe außen am Fundus über 1 cm (Septum: außen glatt)",
    ],
    therapie: [
      "Hydrosalpinx vor künstlicher Befruchtung entfernen. Bicornis: meist nichts, Septum hysteroskopisch",
    ],
    wichtig: [
      "Bei Fehlbildung des Uterus immer die Nieren ansehen",
    ],
  },
  { name: "Linksherzhypertrophie",
    faelle: ["linksherzhypertrophie"],
    quellen: [],
    erkennen: [
      "Sokolow-Lyon: S in V1 plus R in V5 ab 3,5 mV. Echo entscheidet",
    ],
    therapie: [
      "Blutdruck senken, ACE-Hemmer oder Sartan. Aortenstenose beheben",
    ],
    wichtig: [
      "Jung, Familie, Synkope: hypertrophe Kardiomyopathie",
    ],
  },
  { name: "Multifokale Vorhoftachykardie",
    faelle: ["multifokale-vorhoftachykardie"],
    quellen: [],
    erkennen: [
      "Über 100 pro Minute, mindestens 3 verschiedene P-Wellen. Meist COPD",
    ],
    therapie: [
      "Lunge behandeln, Kalium und Magnesium ausgleichen, Verapamil",
    ],
    wichtig: [
      "Kardioversion und Digitalis helfen nicht",
    ],
  },
  { name: "Idioventrikulärer Rhythmus und Bigeminus",
    faelle: ["idioventrikulaerer-rhythmus", "bigeminus"],
    quellen: ["va"],
    erkennen: [
      "Akzelerierter Kammerrhythmus: 50 bis 110 pro Minute, breit, oft nach Wiedereröffnung der Koronarie",
      "Bigeminus: jeder zweite Schlag eine Extrasystole. Langzeit-EKG, Echo, Kalium",
    ],
    therapie: [
      "Akzelerierter Rhythmus: nichts tun. Extrasystolen: bei Beschwerden Betablocker, Ablation",
    ],
    wichtig: [
      "Viele Extrasystolen (ab etwa 10 bis 20 % am Tag) können das Herz schwächen",
    ],
  },
  { name: "Trommelschlegelfinger und Zyanose",
    faelle: ["trommelschlegelfinger", "zyanose"],
    quellen: [],
    erkennen: [
      "Schamroth-Zeichen: Fenster zwischen den Nägeln fehlt. Röntgen und CT der Lunge",
      "Zyanose zentral: Zunge blau, Sättigung niedrig. Peripher: nur Finger, Zunge rosa. Blutgasanalyse",
    ],
    therapie: [
      "Ursache behandeln, bei zentraler Zyanose Sauerstoff",
    ],
    wichtig: [
      "COPD allein macht keine Trommelschlegel: Karzinom suchen. Sättigung um 85 % trotz Sauerstoff: Methämoglobin, Methylenblau",
    ],
  },
  { name: "Ikterus",
    faelle: ["ikterus"],
    quellen: ["msd/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice"],
    erkennen: [
      "Sichtbar ab etwa 2 bis 3 mg/dl. Direkt oder indirekt? GOT, GPT, AP, GGT, INR, dann Sonographie",
    ],
    therapie: [
      "Stau: ERCP. Sonst Ursache behandeln",
    ],
    wichtig: [
      "Verwirrtheit und hohe INR: akutes Leberversagen, Transplantationszentrum. Fieber und Schmerz: Cholangitis",
    ],
  },
  { name: "Beinödem",
    faelle: ["beinoedem"],
    quellen: ["msd/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/edema"],
    erkennen: [
      "Einseitig: Thrombose (Wells-Score, D-Dimere, Ultraschall). Beidseitig: Herz, Leber, Niere, Medikamente (Amlodipin)",
    ],
    therapie: [
      "Ursache behandeln, Diuretikum nur bei Überwässerung, Kompression nach Fußpulsen",
    ],
    wichtig: [
      "Atemnot dazu: Lungenembolie",
    ],
  },
  { name: "Halsvenenstauung",
    faelle: ["halsvenenstauung"],
    quellen: [],
    erkennen: [
      "Bei 45 Grad über 3 bis 4 cm oberhalb des Brustbeinwinkels. Echo",
    ],
    therapie: [
      "Ursache: Rechtsherzinsuffizienz behandeln, Tamponade punktieren",
    ],
    wichtig: [
      "Schock mit gestauten Venen: Tamponade, Spannungspneumothorax, Lungenembolie, Rechtsherzinfarkt",
    ],
  },
  { name: "Leberhautzeichen",
    faelle: ["palmarerythem", "spider-naevi"],
    quellen: ["derm/spider-telangiectasis"],
    erkennen: [
      "Spider: Arteriole in der Mitte, füllt sich von innen. Über 5: an Zirrhose denken. Auch Schwangerschaft und Pille",
    ],
    therapie: [
      "Ursache behandeln. Einzelne mit Laser",
    ],
    wichtig: [
      "Neue Zirrhose: Varizen, Ascites und Leberkarzinom (Sonographie alle 6 Monate)",
    ],
  },
  { name: "Krallenhand und Affenhand",
    faelle: ["krallenhand", "affenhand"],
    quellen: [],
    erkennen: [
      "Kralle: Nervus ulnaris, Froment-Zeichen. Affenhand: Nervus medianus, Daumenballen weg. Neurographie",
    ],
    therapie: [
      "Schiene, Druck weg, Operation bei Lähmung oder Schwund",
    ],
    wichtig: [
      "Schwurhand sieht man beim Faustschluss, Krallenhand in Ruhe",
    ],
  },
  { name: "Hydrozele, Varikozele und Hämatozele",
    faelle: ["hydrozele", "varikozele-sono", "haematozele"],
    quellen: [],
    erkennen: [
      "Hydrozele: durchleuchtbar. Varikozele: Venen über 3 mm, stärker beim Pressen. Hämatozele: Trauma",
    ],
    therapie: [
      "Hydrozele: beim Kind bis etwa 2 Jahre warten, sonst Operation. Varikozele: bei Schmerz oder schlechtem Spermiogramm. Hämatozele mit Hodenriss: sofort",
    ],
    wichtig: [
      "Varikozele nur rechts oder bleibt im Liegen: Tumor an der Niere suchen",
    ],
  },
  { name: "Baker-Zyste",
    faelle: ["baker-zyste"],
    quellen: ["msd/professional/musculoskeletal-and-connective-tissue-disorders/bursa-muscle-and-tendon-disorders/baker-cysts"],
    erkennen: [
      "Hals zwischen Gastrocnemius und Semimembranosus. Knie nach Meniskus und Arthrose untersuchen",
    ],
    therapie: [
      "Knie behandeln, NSAR, Punktion mit Kortison",
    ],
    wichtig: [
      "Geplatzt sieht sie aus wie eine Thrombose: Ultraschall",
    ],
  },
  { name: "Nierenzyste",
    faelle: ["nierenzyste"],
    quellen: ["msd/professional/genitourinary-disorders/cystic-kidney-disease/acquired-renal-cysts"],
    erkennen: [
      "Echofrei, glatte Wand, Schallverstärkung. Bosniak I und II gutartig",
    ],
    therapie: [
      "I und II: nichts. IIF: Kontrolle. III und IV: Operation oder enge Überwachung",
    ],
  },
  { name: "Angiomyolipom",
    faelle: ["angiomyolipom"],
    quellen: [],
    erkennen: [
      "Hell im Ultraschall, Fett im CT beweist es",
    ],
    therapie: [
      "Beobachten. Ab etwa 4 cm oder großes Aneurysma: Embolisation. Tuberöse Sklerose: Everolimus",
    ],
    wichtig: [
      "Kann stark bluten (Wunderlich-Syndrom)",
    ],
  },
  { name: "Nackentransparenz",
    faelle: ["nackentransparenz"],
    quellen: [],
    erkennen: [
      "Bei 45 bis 84 mm Scheitel-Steiß-Länge (11+ bis 13+6 Wochen). Auffällig über der 95. Perzentile, deutlich ab 3,5 mm",
    ],
    therapie: [
      "Beratung, Bluttest auf Trisomien, ab 3,5 mm Punktion anbieten, Herzultraschall",
    ],
    wichtig: [
      "Ein Bluttest ersetzt den Ultraschall nicht. Recht auf Nichtwissen",
    ],
  },
  { name: "Freie Flüssigkeit im Morison-Pouch",
    faelle: ["morison-pouch"],
    quellen: ["polytrauma"],
    erkennen: [
      "Schwarzer Spalt zwischen Leber und Niere. FAST: rechts, links, Becken, Herzbeutel",
    ],
    therapie: [
      "Instabil nach Trauma: sofort Laparotomie. Stabil: CT",
    ],
    wichtig: [
      "Junge Frau: Extrauteringravidität, hCG. Unauffälliges FAST schließt nichts aus, wiederholen",
    ],
  },
  { name: "Pneumoperitoneum",
    faelle: ["pneumoperitoneum"],
    quellen: ["msd/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-perforation-of-the-gastrointestinal-tract"],
    erkennen: [
      "Luftsichel im Stehen oder in Linksseitenlage, fehlt aber bei bis zur Hälfte. CT am besten. Nach Laparoskopie normal",
    ],
    therapie: [
      "Nüchtern, Volumen, Antibiotikum, sofort Chirurgie",
    ],
    wichtig: [
      "Kortison verdeckt die Peritonitis",
    ],
  },
  { name: "Leberabszess",
    faelle: ["leberabszess"],
    quellen: [],
    erkennen: [
      "Fieber, rechter Oberbauch, AP hoch. Kontrast-CT, Blutkulturen. Tropenreise: Amöbenserologie",
    ],
    therapie: [
      "Eitrig: Drainage plus Ceftriaxon und Metronidazol, etwa 4 bis 6 Wochen. Amöben: Metronidazol, danach Paromomycin",
    ],
    wichtig: [
      "Klebsiella: Auge und Gehirn untersuchen. Gallenwege und Kolon als Quelle suchen",
    ],
  },
  { name: "Lagevarianten und Fehlbildungen",
    faelle: ["situs-inversus", "hufeisenniere", "azygoslappen", "halsrippe"],
    quellen: [],
    erkennen: [
      "Situs inversus: mit Bronchiektasen und Sinusitis Kartagener-Syndrom. Hufeisenniere: unterer Pol verwachsen",
    ],
    therapie: [
      "Azygoslappen: nichts. Halsrippe: nur bei Enge von Nerv oder Gefäß operieren",
    ],
    wichtig: [
      "Hufeisenniere: Steine, Stau, Turner-Syndrom. Halsrippe: Armschmerz, blasser Arm",
    ],
  },
  { name: "Polydaktylie, Syndaktylie und Spalthand",
    faelle: ["polydaktylie", "syndaktylie", "spalthand"],
    quellen: ["msd/professional/pediatrics/congenital-musculoskeletal-anomalies/congenital-limb-anomalies"],
    erkennen: [
      "Röntgen, ganzes Kind untersuchen, Herz, Genetik bei weiteren Auffälligkeiten",
    ],
    therapie: [
      "Trennen oder entfernen meist im 1. bis 2. Lebensjahr, Randfinger früher",
    ],
    wichtig: [
      "Zentrale Polydaktylie und Spalthand gehören oft zu einem Syndrom",
    ],
  },
  { name: "Apert-Syndrom",
    faelle: ["apert-syndrom"],
    quellen: ["msd/professional/pediatrics/congenital-craniofacial-anomalies/craniosynostosis"],
    erkennen: [
      "Turmschädel plus Löffelhände. FGFR2-Gen. Crouzon: Hände normal",
    ],
    therapie: [
      "Schädel im ersten Lebensjahr weiten, Finger früh trennen, Atemweg im Schlaf prüfen",
    ],
    wichtig: [
      "Hirndruck: Papille kontrollieren",
    ],
  },
  { name: "Alkaptonurie",
    faelle: ["alkaptonurie"],
    quellen: ["msd/professional/pediatrics/inherited-disorders-of-metabolism/tyrosine-metabolism-disorders"],
    erkennen: [
      "Urin wird an der Luft schwarz, dunkle Skleren und Ohren, früh Arthrose. Homogentisinsäure im Urin",
    ],
    therapie: [
      "Nitisinon (in der EU für Erwachsene zugelassen) mit wenig Eiweiß, Gelenkersatz",
    ],
    wichtig: [
      "Herzklappen und Aorta ab 40 Jahren kontrollieren. MSD nennt noch keine wirksame Therapie",
    ],
  },
  { name: "Hydrops fetalis",
    faelle: ["hydrops-fetalis"],
    quellen: [],
    erkennen: [
      "Flüssigkeit in mindestens 2 Räumen. Antikörpersuchtest, Hirnarterie im Doppler, Parvovirus, Herz, Genetik",
    ],
    therapie: [
      "Anämie: Transfusion über die Nabelschnur",
    ],
    wichtig: [
      "Mutter mit Ödemen und Hypertonie: Mirror-Syndrom. Anti-D verhindert die Rhesus-Form",
    ],
  },
];
