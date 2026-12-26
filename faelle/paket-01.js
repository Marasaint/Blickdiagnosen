// ============================================================
//  faelle/paket-01.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Gleicher Aufbau wie in faelle.js. push() hängt die neuen Fälle
//  an die Liste an, Object.assign() ergänzt die Bildnachweise.
//  Die Bilder lädt werkzeuge/bilder_laden.py.

FAELLE.push(

  // ---------------------------------------------------------- Dermatologie
  {
    id: "acne-vulgaris", fach: "Dermatologie", loesung: "Acne vulgaris (Rückenakne)",
    auch: ["Acne vulgaris", "Akne", "Acne", "Akne vulgaris"],
    befund: ["Papeln, Pusteln und einzelne Knoten am oberen Rücken", "Daneben hyperpigmentierte Flecken und Narben abgeheilter Läsionen"],
    merke: "Komedonen gehören zur Akne. Fehlen sie, an Rosazea oder Steroidakne denken.",
    dd: "Follikulitis, Steroidakne, Acne inversa, Rosazea",
    mehr: "Vier Faktoren wirken zusammen: Seborrhö durch Androgene, Verhornungsstörung des Follikels, Cutibacterium acnes und Entzündung. Man unterscheidet Acne comedonica, papulopustulosa und conglobata. Topisch gibt man Retinoide, Benzoylperoxid oder Azelainsäure, bei mittelschwerer Form zusätzlich Doxycyclin für begrenzte Zeit. Bei schwerem Verlauf hilft Isotretinoin, das stark teratogen ist und eine sichere Verhütung voraussetzt."
  },
  {
    id: "aktinische-keratose", fach: "Dermatologie", loesung: "Aktinische Keratosen",
    auch: ["aktinische Keratose", "aktinische Keratosen", "solare Keratose", "Feldkanzerisierung", "Carcinoma in situ"],
    befund: ["Rötliche, raue Flecken mit fest haftenden gelblichen Schuppen auf der Kopfhaut", "Flächiger Befall chronisch lichtgeschädigter Haut"],
    merke: "Man fühlt sie besser, als man sie sieht: rau wie Schmirgelpapier an Glatze, Stirn und Handrücken.",
    dd: "Plattenepithelkarzinom, Morbus Bowen, seborrhoische Keratose, Psoriasis",
    mehr: "Intraepidermale Neoplasie durch kumulative UV-Strahlung, also eine Frühform des Plattenepithelkarzinoms. Nur ein kleiner Teil der Einzelläsionen wird invasiv, bei Immunsupprimierten ist das Risiko deutlich höher. Einzelherde behandelt man mit Kryotherapie, Flächen mit 5-Fluorouracil, Imiquimod, Diclofenac-Gel oder photodynamischer Therapie. Konsequenter Lichtschutz gehört immer dazu. Bei Außenberufen kann eine Berufskrankheit vorliegen."
  },
  {
    id: "alopecia-areata", fach: "Dermatologie", loesung: "Alopecia areata",
    auch: ["Alopecia areata", "kreisrunder Haarausfall", "Alopezia areata"],
    befund: ["Scharf begrenzte, runde, haarlose Stelle am Hinterkopf", "Haut darin glatt, ohne Schuppen, Rötung oder Narben"],
    merke: "Ausrufezeichenhaare am Rand sind typisch: unten dünn, oben dick.",
    dd: "Tinea capitis (Schuppung), Trichotillomanie, vernarbende Alopezie, Syphilis (mottenfraßartig)",
    mehr: "T-Zell-vermittelte Autoimmunreaktion gegen den Haarfollikel, der dabei erhalten bleibt. Assoziiert sind Autoimmunthyreoiditis, Vitiligo und Atopie, an den Nägeln findet man Tüpfel. Bei wenigen Herden kommt es oft zur Spontanheilung. Behandelt wird mit topischen oder intraläsionalen Steroiden und topischer Immuntherapie, bei schwerem Befall mit JAK-Inhibitoren wie Baricitinib. Verlust aller Kopfhaare heißt Alopecia totalis, aller Körperhaare universalis."
  },
  {
    id: "angiooedem-zunge", fach: "Dermatologie", loesung: "Angioödem der Zunge",
    auch: ["Angioödem", "Quincke-Ödem", "Zungenschwellung", "Angioödem der Zunge", "Zungenödem"],
    befund: ["Massive, einseitig betonte Schwellung der Zunge", "Zunge füllt die Mundöffnung aus, keine Quaddeln"],
    merke: "Angioödem ohne Quaddeln und ohne Juckreiz: an ACE-Hemmer und C1-Inhibitor-Mangel denken.",
    dd: "Anaphylaxie, Zungenabszess, Hämatom, Makroglossie bei Amyloidose",
    mehr: "Histaminvermittelte Angioödeme treten mit Urtikaria auf und sprechen auf Antihistaminika, Steroide und Adrenalin an. Bradykininvermittelte tun das nicht: ACE-Hemmer absetzen, beim hereditären Angioödem C1-Inhibitor-Konzentrat oder Icatibant geben. Screeningparameter ist ein erniedrigtes C4. Gefährlich ist das Larynxödem, deshalb früh an die Atemwegssicherung denken."
  },
  {
    id: "atopisches-ekzem", fach: "Dermatologie", loesung: "Atopisches Ekzem (Neurodermitis)",
    auch: ["atopisches Ekzem", "atopische Dermatitis", "Neurodermitis", "Beugenekzem", "Ekzem"],
    befund: ["Ekzem in der Ellenbeuge", "Kratzspuren und Krusten auf trockener Haut", "Vergröberte Hautfelderung"],
    merke: "Säugling: Gesicht und Streckseiten. Ab dem Kindesalter: große Beugen.",
    dd: "Kontaktekzem, Psoriasis inversa, Skabies, Tinea",
    mehr: "Zugrunde liegen eine Barrierestörung, oft mit Filaggrin-Mutation, und eine Th2-dominierte Entzündung. Zur atopischen Diathese gehören allergisches Asthma und Rhinokonjunktivitis. Stigmata sind Dennie-Morgan-Falte, Hertoghe-Zeichen und weißer Dermographismus. Basis ist die tägliche rückfettende Pflege, im Schub topische Steroide oder Calcineurininhibitoren, bei schwerer Form Dupilumab oder JAK-Inhibitoren. Gefürchtete Komplikation ist das Eczema herpeticatum."
  },
  {
    id: "beau-reil-furchen", fach: "Dermatologie", loesung: "Beau-Reil-Querfurchen",
    auch: ["Beau-Reil-Furchen", "Beau-Reil-Querfurchen", "Beau-Linien", "Beau-Reil", "Beausche Furchen", "Querrillen"],
    befund: ["Quer verlaufende Rillen in der Nagelplatte", "Dazwischen verdickte, unebene Nagelabschnitte"],
    merke: "Fingernägel wachsen etwa 3 mm im Monat. Aus dem Abstand zum Nagelfalz lässt sich der Zeitpunkt der Erkrankung abschätzen.",
    dd: "Mees-Streifen (weiß, nicht tastbar), Tic-Nagel, Nagelpsoriasis",
    mehr: "Vorübergehender Wachstumsstopp der Nagelmatrix durch schwere Allgemeinerkrankung, Chemotherapie, hohes Fieber oder Trauma. Betrifft es alle Nägel, spricht das für eine systemische Ursache, bei nur einem Nagel für eine lokale. Bei vollständiger Unterbrechung löst sich der Nagel ab, das nennt man Onychomadese. Mees-Streifen dagegen sind weiße Querbänder, klassisch nach Arsen- oder Thalliumvergiftung."
  },
  {
    id: "seniles-angiom", fach: "Dermatologie", loesung: "Senile Angiome (Kirschangiome)",
    auch: ["seniles Angiom", "senile Angiome", "Kirschangiom", "Kirschangiome", "eruptives Angiom", "Angiom", "Hämangiom"],
    befund: ["Zwei kleine, kirschrote, leicht erhabene Papeln", "Scharf begrenzt, umgebende Haut unauffällig"],
    merke: "Viele rote Punkte am Rumpf ab 30 Jahren: harmlos.",
    dd: "Angiokeratom, Granuloma pyogenicum, amelanotisches Melanom, Petechien",
    mehr: "Häufigste gutartige Gefäßneubildung des Erwachsenen, die Zahl steigt mit dem Alter. Histologisch sieht man erweiterte, dünnwandige Kapillaren im oberen Korium. In der Dermatoskopie zeigen sich rote Lakunen. Eine Behandlung ist nur kosmetisch nötig, zum Beispiel mit Laser oder Elektrokoagulation. Sehr plötzliches, massenhaftes Auftreten wurde selten bei Tumoren oder Medikamenten beschrieben."
  },
  {
    id: "larva-migrans-cutanea", fach: "Dermatologie", loesung: "Larva migrans cutanea",
    auch: ["Larva migrans cutanea", "Larva migrans", "Hautmaulwurf", "kutane Larva migrans", "Creeping eruption"],
    befund: ["Zahlreiche rote, gewundene, leicht erhabene Gänge", "Serpiginöser Verlauf, teils verkrustet"],
    merke: "Strandurlaub in den Tropen, barfuß, ein wandernder juckender Faden: Hakenwurmlarve von Hund oder Katze.",
    dd: "Larva currens (Strongyloides, viel schneller), Skabies, Phytophotodermatitis, Kontaktekzem",
    mehr: "Larven von Ancylostoma braziliense oder caninum dringen durch die Haut ein. Der Mensch ist Fehlwirt, die Larven können die Basalmembran nicht durchbrechen und irren in der Epidermis umher, wenige Millimeter bis Zentimeter am Tag. Die Diagnose stellt man klinisch. Therapie ist Ivermectin als Einmaldosis oder Albendazol für einige Tage, unbehandelt heilt es nach Wochen bis Monaten aus."
  },
  {
    id: "kutane-leishmaniose", fach: "Dermatologie", loesung: "Kutane Leishmaniose",
    auch: ["kutane Leishmaniose", "Leishmaniose", "Orientbeule", "Aleppobeule", "Hautleishmaniose", "Leishmaniasis"],
    befund: ["Rundes Ulkus am Unterschenkel", "Aufgeworfener, wallartiger Rand, granulierender roter Grund"],
    merke: "Schmerzloses Ulkus mit Randwall, das nach einer Reise über Wochen nicht heilt: Leishmaniose.",
    dd: "Ulcus cruris, Buruli-Ulkus, Ecthyma, kutane Sporotrichose, Plattenepithelkarzinom",
    mehr: "Protozoen der Gattung Leishmania, übertragen durch Sandmücken (Phlebotomus, Lutzomyia). In der Alten Welt sind es vor allem L. major und L. tropica, in Südamerika L. braziliensis, die Jahre später die Schleimhäute zerstören kann (Espundia). Nachweis amastigoter Formen in Makrophagen und Speziesbestimmung per PCR aus der Randbiopsie. Je nach Art behandelt man lokal mit Antimon oder Kryotherapie, systemisch mit Miltefosin oder liposomalem Amphotericin B."
  },
  {
    id: "plattenepithelkarzinom-haut", fach: "Dermatologie", loesung: "Plattenepithelkarzinom der Haut (Spinaliom)",
    auch: ["Plattenepithelkarzinom", "Spinaliom", "Plattenepithelkarzinom der Haut", "spinozelluläres Karzinom", "Stachelzellkarzinom"],
    befund: ["Exulzerierter, verkrusteter Tumor an der Nasenspitze", "Derber, unregelmäßiger Rand"],
    merke: "Basaliom eher Oberlippe und darüber, Spinaliom eher Unterlippe, Ohr und Glatze.",
    dd: "Basalzellkarzinom, Keratoakanthom, aktinische Keratose, Merkelzellkarzinom",
    mehr: "Entsteht meist aus aktinischen Keratosen durch UV-Licht, seltener auf chronischen Wunden (Marjolin-Ulkus), Narben oder durch HPV. Anders als das Basaliom metastasiert es, wenn auch selten, zuerst in die regionären Lymphknoten. Risikofaktoren sind Tumordicke über 6 mm, Desmoplasie, Lokalisation an Lippe und Ohr sowie Immunsuppression. Therapie ist die Exzision mit Schnittrandkontrolle, fortgeschritten der PD-1-Inhibitor Cemiplimab."
  },
  {
    id: "dermatitis-herpetiformis", fach: "Dermatologie", loesung: "Dermatitis herpetiformis Duhring",
    auch: ["Dermatitis herpetiformis", "Morbus Duhring", "Duhring", "Dermatitis herpetiformis Duhring"],
    befund: ["Großflächiges, symmetrisches Erythem", "Dicht gruppierte Papeln und Bläschen, viele zerkratzt"],
    merke: "Brennender Juckreiz und gruppierte Bläschen: Hautmanifestation der Zöliakie.",
    dd: "Bullöses Pemphigoid, lineare IgA-Dermatose, Skabies, Ekzem",
    mehr: "IgA-Antikörper gegen epidermale Transglutaminase lagern sich granulär in den Papillenspitzen ab, das zeigt die direkte Immunfluoreszenz. Fast alle Betroffenen haben eine glutensensitive Enteropathie, oft ohne Beschwerden, und HLA-DQ2 oder DQ8. Dapson lindert den Juckreiz binnen Tagen, vorher muss ein G6PD-Mangel ausgeschlossen werden. Ursächlich wirkt nur die lebenslange glutenfreie Diät. Typische Stellen sind Ellenbogen, Knie, Gesäß und Kopfhaut."
  },
  {
    id: "gottron-papeln", fach: "Rheuma & Bewegungsapparat", loesung: "Dermatomyositis (Gottron-Papeln)",
    auch: ["Dermatomyositis", "Gottron-Papeln", "Gottron-Zeichen", "Gottron"],
    befund: ["Rötlich-livide, schuppende Papeln", "Genau über den Streckseiten der Fingergelenke"],
    merke: "Gottron sitzt auf den Gelenken, Lupus zwischen den Gelenken.",
    dd: "Systemischer Lupus erythematodes, Psoriasis, Handekzem",
    mehr: "Autoimmune Muskel- und Hautentzündung mit proximaler Muskelschwäche und heliotropem Erythem der Oberlider. Labor: CK erhöht, Autoantikörper wie Anti-Mi-2, Anti-TIF1-γ, Anti-MDA5 und Anti-Jo-1. Beim Erwachsenen ist sie oft paraneoplastisch, deshalb gehört eine Tumorsuche dazu. Anti-MDA5 weist auf eine rasch fortschreitende Lungenbeteiligung hin. Therapie mit Glukokortikoiden plus Methotrexat oder Azathioprin, außerdem Immunglobuline."
  },
  {
    id: "eczema-herpeticatum", fach: "Dermatologie", loesung: "Eczema herpeticatum",
    auch: ["Eczema herpeticatum", "Ekzema herpeticatum", "Eczema herpeticum"],
    befund: ["Dicht stehende, ausgestanzte Erosionen und Krusten im Gesicht eines Kleinkinds", "Alle Läsionen sehen gleich aus (monomorph)"],
    merke: "Neurodermitis, plötzlich Fieber und wie ausgestanzte Erosionen: sofort Aciclovir.",
    dd: "Impetigo contagiosa, Varizellen, Hand-Fuß-Mund-Krankheit, Eczema vaccinatum",
    mehr: "Disseminierte Herpes-simplex-Infektion auf vorgeschädigter Haut, meist bei atopischem Ekzem. Begünstigt durch Barrierestörung und verminderte antimikrobielle Peptide. Gefürchtet sind Keratitis, bakterielle Superinfektion, Sepsis und Enzephalitis. Man behandelt stationär mit Aciclovir i.v., ohne auf die PCR zu warten, topische Calcineurininhibitoren werden pausiert. Bei Lidbefall gehört ein augenärztliches Konsil dazu."
  },
  {
    id: "epidermoidzyste", fach: "Dermatologie", loesung: "Epidermoidzyste (Atherom)",
    auch: ["Epidermoidzyste", "Atherom", "Grützbeutel", "Epidermalzyste", "Talgzyste", "infundibuläre Zyste"],
    befund: ["Kugeliger, geröteter Knoten im Nacken", "Glatte Oberfläche, umgebende Haut leicht entzündet"],
    merke: "Prallelastischer Knoten mit zentralem schwarzem Punkt: Epidermoidzyste. Lipom: weich, ohne Punkt, unter der Haut verschieblich.",
    dd: "Lipom, Furunkel, Trichilemmalzyste, Lymphknoten",
    mehr: "Mit verhornendem Plattenepithel ausgekleidete Zyste, gefüllt mit Hornmassen, nicht mit Talg. Platzt sie in die Haut, entsteht eine heftige Fremdkörperreaktion, die leicht mit einer Infektion verwechselt wird. Entfernt wird sie im entzündungsfreien Intervall samt Kapsel, sonst kommt sie wieder. Bei fluktuierendem Abszess zuerst Inzision. Viele Epidermoidzysten schon in jungen Jahren sprechen für ein Gardner-Syndrom."
  },
  {
    id: "erysipel", fach: "Dermatologie", loesung: "Erysipel (Gesichtsrose)",
    auch: ["Erysipel", "Wundrose", "Gesichtserysipel", "Gesichtsrose"],
    befund: ["Flammend rote, geschwollene Wange und Nase", "Scharf begrenzter, erhabener Rand", "Oberfläche glänzend gespannt"],
    merke: "Rot, warm, scharf begrenzt, dazu plötzlich Fieber und Schüttelfrost: Erysipel.",
    dd: "Phlegmone (unscharf, tiefer), Zoster ophthalmicus, Kontaktekzem, Schmetterlingserythem",
    mehr: "Infektion der oberen Dermis und Lymphspalten durch Streptokokken der Gruppe A. Eintrittspforten sind Interdigitalmykose, Rhagaden und kleine Wunden. Mittel der Wahl ist Penicillin, bei Fieber, Gesichtsbefall oder Komplikationen i.v., dazu Ruhigstellen, Hochlagern und Kühlen. Im Gesicht droht eine Sinus-cavernosus-Thrombose. Jedes Rezidiv verschlechtert den Lymphabfluss bis zur Elephantiasis, deshalb die Eintrittspforte sanieren."
  },
  {
    id: "erythema-ab-igne", fach: "Dermatologie", loesung: "Erythema ab igne",
    auch: ["Erythema ab igne", "Hitzemelanose", "Buschke-Hitzemelanose", "Wärmflaschenerythem"],
    befund: ["Netzförmige, braune Hyperpigmentierung am Bauch", "Begrenzt auf die Stelle der Wärmeanwendung"],
    merke: "Braunes Netz am Bauch: Nach Wärmflasche und chronischen Schmerzen fragen, etwa bei Pankreatitis.",
    dd: "Livedo reticularis, Livedo racemosa, Poikilodermie",
    mehr: "Entsteht durch wiederholte Wärme unterhalb der Verbrennungsschwelle, etwa 43 bis 47 °C: Wärmflasche, Heizkissen, Laptop auf den Oberschenkeln. Zuerst ist die Zeichnung rot und wegdrückbar, später braun und bleibend. Nach Jahren kann in seltenen Fällen ein Plattenepithelkarzinom entstehen. Therapie: Wärmequelle weglassen und die Ursache der Schmerzen klären, denn dahinter steckt manchmal ein Tumor."
  },
  {
    id: "erfrierung", fach: "Dermatologie", loesung: "Erfrierung (höhergradig)",
    auch: ["Erfrierung", "Erfrierungen", "Congelatio", "Kälteschaden"],
    befund: ["Blauschwarze, demarkierte Zehen", "Blasen und Hautablösung am Vorfuß"],
    merke: "Frozen in January, amputate in July: Amputationsgrenze erst nach Wochen festlegen.",
    dd: "Periphere arterielle Verschlusskrankheit, Embolie, diabetische Gangrän, Vasopressorennekrose",
    mehr: "Eiskristalle schädigen Zellen direkt, danach verschließen Thromben die Mikrogefäße. Grad I ist blass und gefühllos, II bildet Blasen, III zeigt Nekrosen, IV reicht bis in Muskel und Knochen. Schnell im Wasserbad bei 37 bis 39 °C erwärmen, aber nur, wenn kein erneutes Einfrieren droht, nicht reiben. Dazu Analgesie, Ibuprofen und Tetanusschutz, bei schweren Fällen früh Iloprost oder Lyse. Liegt eine Unterkühlung vor, hat sie Vorrang."
  },
  {
    id: "hidradenitis-suppurativa", fach: "Dermatologie", loesung: "Acne inversa (Hidradenitis suppurativa)",
    auch: ["Acne inversa", "Hidradenitis suppurativa", "Akne inversa", "Hidradenitis"],
    befund: ["Livide Knoten und strangförmige Narben in der Achsel", "Mehrere Herde in einer Hautfalte"],
    merke: "Wiederkehrende „Abszesse“ in Achsel und Leiste sind kein Hygieneproblem, sondern Acne inversa.",
    dd: "Furunkulose, Skrofuloderm, Morbus Crohn, Aktinomykose",
    mehr: "Verschluss und Ruptur der Terminalhaarfollikel in Falten, danach chronische Entzündung mit Abszessen, Fisteln und Narben. Risikofaktoren sind Rauchen, Adipositas und familiäre Belastung. Einteilung nach Hurley I bis III. Therapie: Nikotinverzicht, topisches Clindamycin, Doxycyclin, bei mittelschwerer bis schwerer Form Adalimumab, Secukinumab oder Bimekizumab, dazu die weite Exzision. Bloße Inzision führt fast immer zum Rezidiv."
  },
  {
    id: "infantiles-haemangiom", fach: "Dermatologie", loesung: "Infantiles Hämangiom",
    auch: ["infantiles Hämangiom", "Hämangiom", "Blutschwämmchen", "kapilläres Hämangiom", "Säuglingshämangiom"],
    befund: ["Hellroter, erhabener, scharf begrenzter Tumor am Bauch eines Säuglings", "Feinhöckrige, erdbeerartige Oberfläche"],
    merke: "Hämangiom: fehlt meist bei Geburt, wächst, bildet sich zurück. Gefäßmalformation: von Geburt an da und bleibt.",
    dd: "Naevus flammeus, kongenitales Hämangiom, Granuloma pyogenicum, kaposiformes Hämangioendotheliom",
    mehr: "Häufigster gutartiger Tumor im Säuglingsalter, öfter bei Mädchen und Frühgeborenen, GLUT1-positiv. Die Wachstumsphase dauert meist bis zum 5. bis 9. Monat, die Rückbildung Jahre. Behandeln muss man bei Lage am Auge, Mund, Nase, Genitale oder bei Ulzeration: Mittel der Wahl ist Propranolol oral. Bei mehr als fünf Hauthämangiomen sucht man sonographisch nach Leberhämangiomen, bei großen segmentalen im Gesicht nach einem PHACE-Syndrom."
  },
  {
    id: "unguis-incarnatus", fach: "Dermatologie", loesung: "Unguis incarnatus (eingewachsener Nagel)",
    auch: ["Unguis incarnatus", "eingewachsener Zehennagel", "eingewachsener Nagel", "eingewachsener Fußnagel"],
    befund: ["Granulationsgewebe und Kruste am seitlichen Nagelrand der Großzehe", "Nagelfalz gerötet und geschwollen"],
    merke: "Nägel gerade schneiden, nicht rund.",
    dd: "Paronychie, Granuloma pyogenicum, subunguales Melanom (amelanotisch), subunguale Exostose",
    mehr: "Die Nagelkante drückt sich in den Falz und unterhält eine Fremdkörperentzündung. Ursachen sind zu enge Schuhe, falscher Schnitt und Schwitzen, außerdem EGFR-Inhibitoren. Konservativ helfen Fußbäder, Watte- oder Tape-Technik und Nagelspangen. Bei Rezidiv entfernt man den Nagelrand samt seitlicher Matrix, chemisch mit Phenol oder chirurgisch als Emmert-Plastik. Bei Diabetes und pAVK besonders vorsichtig sein."
  },
  {
    id: "keloid", fach: "Dermatologie", loesung: "Keloid",
    auch: ["Keloid", "Keloide", "Narbenkeloid", "Wulstnarbe"],
    befund: ["Derber, wulstiger Narbenstrang am Bauch nach Operation", "Wächst über die ursprüngliche Schnittlinie hinaus"],
    merke: "Keloid überschreitet die Wundgrenze und bildet sich nicht zurück. Hypertrophe Narbe bleibt innerhalb.",
    dd: "Hypertrophe Narbe, Dermatofibrosarcoma protuberans, Dermatofibrom",
    mehr: "Überschießende Kollagenbildung nach Verletzung, manchmal nach winzigen Auslösern wie Akne oder Ohrlochstechen. Besonders gefährdet sind Brustbein, Schultern und Ohrläppchen sowie Menschen mit dunkler Haut. Therapie: Triamcinolon intraläsional, Kryotherapie, Druck und Silikon, oft kombiniert. Alleiniges Herausschneiden führt häufig zu einem noch größeren Rezidiv, deshalb schließt man eine Steroidinjektion oder niedrig dosierte Bestrahlung an."
  },
  {
    id: "keratoakanthom", fach: "Dermatologie", loesung: "Keratoakanthom",
    auch: ["Keratoakanthom", "Keratoacanthom"],
    befund: ["Halbkugeliger, kraterförmiger Knoten", "Zentraler Hornpfropf, glatter Randwall"],
    merke: "In Wochen gewachsener Vulkan mit Hornpfropf. Trotzdem herausschneiden, die Abgrenzung zum Karzinom gelingt klinisch nicht.",
    dd: "Plattenepithelkarzinom, Basaliom, Molluscum contagiosum giganteum",
    mehr: "Epithelialer Tumor des Haarfollikels auf sonnengeschädigter Haut, der sich nach Monaten spontan zurückbilden kann. Weil er einem hochdifferenzierten Plattenepithelkarzinom histologisch sehr ähnelt, wird er vollständig exzidiert. Multiple Keratoakanthome kommen beim Muir-Torre-Syndrom vor, einer Variante des Lynch-Syndroms mit Talgdrüsentumoren und Kolonkarzinom, außerdem beim Ferguson-Smith-Syndrom und unter BRAF-Inhibitoren."
  },
  {
    id: "livedo-reticularis", fach: "Gefäße & Lymphe", loesung: "Livedo reticularis",
    auch: ["Livedo reticularis", "Livedo racemosa", "Livedo"],
    befund: ["Netzförmige, blaurote Zeichnung am Bein", "Dazwischen blassere Hautinseln"],
    merke: "Geschlossene Ringe, bei Wärme weg: Livedo reticularis, meist harmlos. Offene, blitzartige Figuren: Livedo racemosa, immer abklären.",
    dd: "Cutis marmorata, Erythema ab igne, Cholesterinembolie, Panarteriitis nodosa",
    mehr: "Die Zeichnung entsteht durch verlangsamten Blutfluss in den Venen am Rand der Versorgungsgebiete. Ursachen der pathologischen Form sind Antiphospholipid-Syndrom, systemischer Lupus, Panarteriitis nodosa, Kryoglobulinämie und Cholesterinembolien nach Katheter. Mit Schlaganfällen bei jungen Menschen spricht man vom Sneddon-Syndrom. Auch Amantadin kann sie auslösen. Diagnostik: Antiphospholipid-Antikörper, ANA, ANCA, Kryoglobuline und tiefe Biopsie."
  },
  {
    id: "schmetterlingserythem", fach: "Rheuma & Bewegungsapparat", loesung: "Schmetterlingserythem bei systemischem Lupus erythematodes",
    auch: ["Schmetterlingserythem", "systemischer Lupus erythematodes", "SLE", "Lupus", "Lupus erythematodes", "Malar rash"],
    befund: ["Rötung über beiden Wangen und dem Nasenrücken", "Nasolabialfalten bleiben frei"],
    merke: "Nasolabialfalte frei: Lupus. Nasolabialfalte befallen: seborrhoisches Ekzem.",
    dd: "Rosazea, seborrhoisches Ekzem, Dermatomyositis, Erysipel",
    mehr: "Systemische Autoimmunkrankheit, vor allem junger Frauen. Screening mit ANA, spezifisch sind Anti-dsDNA und Anti-Sm, im Schub fällt das Komplement. Prognose bestimmend ist die Lupusnephritis, deshalb regelmäßig Urinstatus und Proteinurie prüfen. Basis für alle ist Hydroxychloroquin mit Kontrolle der Netzhaut, dazu Steroide so kurz wie möglich, Mycophenolat, Belimumab oder Anifrolumab. Lichtschutz ist Pflicht."
  },
  {
    id: "melasma", fach: "Dermatologie", loesung: "Melasma (Chloasma)",
    auch: ["Melasma", "Chloasma", "Schwangerschaftsmaske", "Chloasma gravidarum"],
    befund: ["Unregelmäßige, hellbraune Flecken an der Wange (markiert)", "Unscharf begrenzt, keine Schuppung"],
    merke: "Braune Flecken im Gesicht bei junger Frau: nach Schwangerschaft und Pille fragen.",
    dd: "Lentigo solaris, postinflammatorische Hyperpigmentierung, Morbus Addison, Lentigo maligna",
    mehr: "Östrogene und Gestagene steigern zusammen mit UV-Licht die Melaninbildung. Auslöser sind Schwangerschaft, hormonelle Verhütung und manche Medikamente. Nach der Entbindung blasst es oft ab. Wichtigste Maßnahme ist konsequenter Lichtschutz mit hohem Faktor. Aufhellend wirken Azelainsäure oder Kombinationen mit Hydrochinon, Tretinoin und Steroid, Letztere nicht in der Schwangerschaft."
  },
  {
    id: "molluscum-contagiosum", fach: "Dermatologie", loesung: "Mollusca contagiosa (Dellwarzen)",
    auch: ["Molluscum contagiosum", "Mollusca contagiosa", "Dellwarzen", "Dellwarze"],
    befund: ["Drei glänzende, halbkugelige, hautfarbene bis rosa Papeln", "Zentrale Eindellung (Nabel)"],
    merke: "Perle mit Delle. Bei Erwachsenen mit vielen Läsionen im Gesicht an HIV denken.",
    dd: "Verruca vulgaris, Basaliom, Kryptokokkose der Haut, Varizellen",
    mehr: "Pockenvirus, das bei Kindern durch Hautkontakt, bei Erwachsenen oft sexuell übertragen wird. Aus der Mitte lässt sich breiiges Material mit Molluskumkörperchen ausdrücken. Begünstigt durch atopisches Ekzem und Immunschwäche. Meist heilt es innerhalb von 6 bis 18 Monaten von selbst ab, deshalb kann man abwarten. Sonst Kürettage nach Betäubungscreme, Kaliumhydroxid-Lösung oder Cantharidin."
  },
  {
    id: "necrobiosis-lipoidica", fach: "Dermatologie", loesung: "Necrobiosis lipoidica",
    auch: ["Necrobiosis lipoidica", "Nekrobiosis lipoidica", "Necrobiosis lipoidica diabeticorum"],
    befund: ["Rotbraune Plaques am Schienbein mit gelblich-atrophem Zentrum", "Durchscheinende Gefäße, aktiver roter Randsaum"],
    merke: "Gelbe, atrophe Platte am Schienbein: nach Diabetes suchen.",
    dd: "Granuloma anulare, Morphea, prätibiales Myxödem, Stauungsdermatitis",
    mehr: "Granulomatöse Entzündung mit Kollagenuntergang. Ein erheblicher Teil der Betroffenen hat Diabetes mellitus, umgekehrt entwickelt sie weniger als 1 % der Diabetiker. Ulzerationen nach kleinen Traumen heilen schlecht, selten entsteht darin ein Plattenepithelkarzinom. Therapie: topische oder intraläsionale Steroide am Rand, Calcineurininhibitoren, Phototherapie und Schutz vor Verletzung. Eine bessere Zuckereinstellung ändert den Hautbefund kaum."
  },
  {
    id: "nekrotisierende-fasziitis", fach: "Dermatologie", loesung: "Nekrotisierende Fasziitis",
    auch: ["nekrotisierende Fasziitis", "Fasciitis necroticans", "nekrotisierende Fasciitis", "Fasziitis"],
    befund: ["Ausgedehnte schwarze Nekrosen am Bein", "Livide verfärbte, offene Haut mit unregelmäßigem Rand"],
    merke: "Schmerz viel stärker als der sichtbare Befund: Fasziitis, sofort in den OP.",
    dd: "Erysipel, Phlegmone, Gasbrand, Kalziphylaxie, Purpura fulminans",
    mehr: "Rasch fortschreitende Infektion entlang der Faszien. Typ I ist eine Mischinfektion, oft bei Diabetes, Typ II wird durch Streptokokken der Gruppe A ausgelöst. Am Genitale heißt sie Fournier-Gangrän. Bildgebung und Laborscores dürfen die chirurgische Exploration nicht verzögern. Therapie: radikales Débridement mit Second Look, Piperacillin/Tazobactam oder Carbapenem plus Linezolid oder Clindamycin gegen die Toxinbildung, Intensivtherapie."
  },
  {
    id: "onychomykose", fach: "Dermatologie", loesung: "Onychomykose (Nagelpilz)",
    auch: ["Onychomykose", "Nagelpilz", "Tinea unguium", "Nagelmykose"],
    befund: ["Verdickter, gelblich verfärbter, bröckeliger Großzehennagel", "Auch benachbarte Nägel betroffen"],
    merke: "Erst nachweisen, dann behandeln: Rund die Hälfte der krümeligen Nägel ist kein Pilz.",
    dd: "Nagelpsoriasis, Lichen planus, traumatische Nageldystrophie, Onychogrypose",
    mehr: "Meist Dermatophyten, vor allem Trichophyton rubrum. Nachweis aus Nagelmaterial mit KOH-Präparat, Kultur, PCR oder Histologie. Lokal hilft Ciclopirox- oder Amorolfin-Lack bei geringem distalem Befall. Bei Befall der Matrix oder mehrerer Nägel gibt man Terbinafin oral über etwa drei Monate an den Zehen und kontrolliert die Leberwerte. Schuhe und Fußpilz mitbehandeln, sonst kommt es zum Rezidiv."
  },
  {
    id: "paronychie", fach: "Dermatologie", loesung: "Akute Paronychie (Panaritium)",
    auch: ["Paronychie", "Panaritium", "Umlauf", "Nagelfalzentzündung", "Nagelbettentzündung", "Panaritium parunguale"],
    befund: ["Geröteter, geschwollener Nagelwall", "Gelblicher Eiter unter der Haut neben dem Nagel"],
    merke: "Ubi pus, ibi evacua: Wo Eiter ist, wird eröffnet.",
    dd: "Herpetisches Panaritium (nicht inzidieren!), chronische Paronychie durch Candida, Unguis incarnatus",
    mehr: "Bakterielle Infektion des Nagelfalzes, meist durch Staphylococcus aureus nach Maniküre, Nägelkauen oder kleinen Verletzungen. Früh reichen antiseptische Bäder, bei Eiter entlastet man in Oberst-Leitungsanästhesie. Tiefer reichende Formen sind Panaritium ossale und Sehnenscheidenpanaritium mit den Kanavel-Zeichen, ein handchirurgischer Notfall. Chronische Formen findet man bei Feuchtarbeit."
  },
  {
    id: "pemphigus-vulgaris", fach: "Pathologie & Histologie", loesung: "Pemphigus vulgaris (Histologie)",
    auch: ["Pemphigus vulgaris", "Pemphigus"],
    befund: ["HE-Schnitt mit Blase innerhalb der Epidermis", "Spalt knapp oberhalb der Basalzellschicht, die am Blasengrund stehen bleibt"],
    merke: "Grabsteinreihe der Basalzellen: Pemphigus. Ganze Epidermis abgehoben: Pemphigoid.",
    dd: "Bullöses Pemphigoid, Morbus Hailey-Hailey, Morbus Darier, Herpes",
    mehr: "IgG-Antikörper gegen Desmoglein 3 und oft auch 1 lösen die Zell-Zell-Kontakte (Akantholyse). Die direkte Immunfluoreszenz zeigt ein netzförmiges Muster zwischen den Keratinozyten. Oft beginnt es mit schmerzhaften Erosionen im Mund, das Nikolski-Zeichen ist positiv. Therapie der ersten Wahl sind systemische Steroide mit Rituximab. Unbehandelt verlief die Krankheit früher meist tödlich. Medikamente wie D-Penicillamin können sie auslösen."
  },
  {
    id: "pilonidalsinus", fach: "Dermatologie", loesung: "Pilonidalsinus (Sinus pilonidalis)",
    auch: ["Pilonidalsinus", "Sinus pilonidalis", "Steißbeinfistel", "Pilonidalzyste", "Pilonidalabszess", "Steißbeinabszess"],
    befund: ["Zwei kleine Öffnungen in der Rima ani (markiert)", "Genau in der Mittellinie, umgebende Haut gerötet"],
    merke: "Junger, behaarter Mann, viel Sitzen, Grübchen in der Mittellinie: Pilonidalsinus.",
    dd: "Analfistel, Acne inversa, Furunkel, Steißbeinteratom",
    mehr: "Abgebrochene Haare bohren sich in die Haut der Gesäßfalte und unterhalten eine Fremdkörperreaktion. Beim Abszess wird abseits der Mittellinie eröffnet, die endgültige Versorgung folgt später. Kleine Befunde behandelt man mit Pit-Picking, größere mit Exzision und plastischer Deckung außerhalb der Mittellinie, etwa nach Karydakis oder Limberg. Diese Verfahren haben weniger Rezidive als der Verschluss in der Mitte."
  },
  {
    id: "pityriasis-rosea", fach: "Dermatologie", loesung: "Pityriasis rosea (Röschenflechte)",
    auch: ["Pityriasis rosea", "Röschenflechte", "Schuppenröschen"],
    befund: ["Viele ovale, blassrote Flecken am Rücken", "Längsachse entlang der Hautspaltlinien: Tannenbaummuster"],
    merke: "Erst eine große Primärplaque, 1 bis 2 Wochen später der Tannenbaum.",
    dd: "Syphilis im Stadium II, Tinea corporis, Psoriasis guttata, Arzneimittelexanthem",
    mehr: "Vermutlich Reaktivierung von HHV-6 oder HHV-7 bei Jugendlichen und jungen Erwachsenen. Typisch ist eine collerette-artige Schuppung, die nach innen zeigt. Heilt nach 6 bis 8 Wochen von selbst ab, bei Juckreiz helfen Pflege und milde Steroide. Bei Risikokontakten oder Befall der Handflächen gehört eine Syphilisserologie dazu. In der Frühschwangerschaft ist ein erhöhtes Abortrisiko beschrieben."
  },
  {
    id: "porphyria-cutanea-tarda", fach: "Dermatologie", loesung: "Porphyria cutanea tarda",
    auch: ["Porphyria cutanea tarda", "PCT", "Porphyrie", "kutane Porphyrie"],
    befund: ["Blase und Krusten am Handrücken", "Kleine Narben an lichtexponierter Haut"],
    merke: "Blasen am Handrücken, verletzliche Haut, Haare an den Schläfen: PCT. Der Urin fluoresziert rot.",
    dd: "Epidermolysis bullosa acquisita, Pseudoporphyrie (NSAR, Dialyse), bullöses Pemphigoid",
    mehr: "Häufigste Porphyrie, durch verminderte Aktivität der Uroporphyrinogen-Decarboxylase in der Leber. Auslöser sind Alkohol, Östrogene, Hepatitis C, HIV und Eisenüberladung, auch bei Hämochromatose. Im Urin sind Uro- und Heptacarboxyporphyrin erhöht. Therapie: Auslöser meiden, Lichtschutz, Aderlass und niedrig dosiertes Chloroquin oder Hydroxychloroquin. Anders als bei der akuten intermittierenden Porphyrie gibt es keine Bauchkrisen."
  },
  {
    id: "naevus-flammeus", fach: "Dermatologie", loesung: "Naevus flammeus (Feuermal)",
    auch: ["Naevus flammeus", "Feuermal", "Portweinfleck", "Nävus flammeus", "kapilläre Malformation"],
    befund: ["Rötlich-livide, scharf begrenzte Flecken an Hand und Fingern", "Nicht erhaben"],
    merke: "Feuermal im Versorgungsgebiet des V1: Sturge-Weber-Syndrom ausschließen (Glaukom, Epilepsie).",
    dd: "Infantiles Hämangiom, Storchenbiss, Livedo, Angiosarkom",
    mehr: "Angeborene Fehlbildung der Kapillaren, oft durch eine somatische GNAQ-Mutation. Wächst proportional mit, bildet sich nicht zurück und wird im Alter dunkler und knotig. An einer Extremität mit Varizen und Riesenwuchs spricht man vom Klippel-Trénaunay-Syndrom. Behandelt wird mit dem gepulsten Farbstofflaser, am besten früh. Mediane Male in Stirn und Nacken (Storchenbiss) verblassen dagegen meist."
  },
  {
    id: "dekubitus", fach: "Dermatologie", loesung: "Dekubitus",
    auch: ["Dekubitus", "Druckgeschwür", "Dekubitalulkus", "Druckulkus"],
    befund: ["Tiefes, scharf begrenztes Ulkus über einem Knochenvorsprung", "Roter Wundgrund, gerötete Umgebung"],
    merke: "Fingertest: Bleibt die Rötung beim Drücken bestehen, ist es Grad I.",
    dd: "Feuchtigkeitsassoziierte Hautschädigung, Ulkus bei pAVK, Pyoderma gangraenosum",
    mehr: "Druck und Scherkräfte schließen die Kapillaren, typisch über Kreuzbein, Ferse und Trochanter. Grad I ist eine nicht wegdrückbare Rötung, II ein Teilverlust der Haut, III reicht bis in die Subkutis, IV bis auf Knochen, Muskel oder Sehne. Entscheidend ist die Druckentlastung mit Lagerung und Mobilisation, dazu Débridement, feuchte Wundbehandlung und eiweißreiche Ernährung. Bei freiliegendem Knochen an Osteomyelitis denken."
  },
  {
    id: "pyoderma-gangraenosum", fach: "Dermatologie", loesung: "Pyoderma gangraenosum",
    auch: ["Pyoderma gangraenosum", "Pyoderma gangrenosum"],
    befund: ["Großes Ulkus am Unterschenkel mit unregelmäßigem, livid unterminiertem Rand", "Gelblich belegter, höckriger Grund"],
    merke: "Wird nach jedem Débridement größer: Pyoderma gangraenosum. Pathergie, also nicht schneiden.",
    dd: "Ulcus cruris venosum, nekrotisierende Fasziitis, Vaskulitis, Ecthyma gangraenosum",
    mehr: "Neutrophile Dermatose ohne Erreger, trotz des Namens. Etwa die Hälfte hat eine Grundkrankheit: Colitis ulcerosa, Morbus Crohn, rheumatoide Arthritis oder hämatologische Erkrankung. Die Diagnose bleibt klinisch, Biopsie und Kultur schließen anderes aus. Therapie: systemische Steroide, Ciclosporin oder TNF-α-Blocker, dazu schonende Wundbehandlung. Auch an Stomata und nach Operationen kann es auftreten."
  },
  {
    id: "granuloma-pyogenicum", fach: "Dermatologie", loesung: "Granuloma pyogenicum (eruptives Angiom)",
    auch: ["Granuloma pyogenicum", "pyogenes Granulom", "eruptives Angiom", "lobuläres kapilläres Hämangiom"],
    befund: ["Hochroter, glänzender, etwa 4 mm großer Knoten am Finger", "Collerette aus Epithel am Rand"],
    merke: "Blutet bei jeder Berührung und wuchs in Wochen. Immer histologisch untersuchen: Es könnte ein amelanotisches Melanom sein.",
    dd: "Amelanotisches Melanom, Kaposi-Sarkom, bazilläre Angiomatose, seniles Angiom",
    mehr: "Der Name führt doppelt in die Irre: weder eitrig noch ein Granulom, sondern eine gutartige kapilläre Gefäßwucherung. Oft nach kleinen Verletzungen, in der Schwangerschaft am Zahnfleisch (Epulis gravidarum) oder unter Medikamenten wie Retinoiden und EGFR-Inhibitoren. Man trägt es mit Kürettage und Elektrokoagulation oder per Exzision ab. Rezidive sind häufig, wenn das speisende Gefäß bleibt."
  },
  {
    id: "rosazea", fach: "Dermatologie", loesung: "Rosazea",
    auch: ["Rosazea", "Rosacea", "Kupferrose", "Kupferfinne"],
    befund: ["Rötung von Wange und Nase mit Papeln und Pusteln", "Teleangiektasien, keine Komedonen"],
    merke: "Erwachsenenakne ohne Komedonen: Rosazea. Topische Steroide verschlimmern sie.",
    dd: "Acne vulgaris, Schmetterlingserythem, periorale Dermatitis, seborrhoisches Ekzem",
    mehr: "Entzündung mit Gefäßinstabilität, beteiligt sind angeborene Immunität und Demodex-Milben. Trigger sind Hitze, UV-Licht, Alkohol und scharfes Essen. Bei Männern kann ein Rhinophym entstehen. Am Auge gibt es Blepharitis und Keratitis. Topisch wirken Metronidazol, Ivermectin und Azelainsäure, gegen Rötung Brimonidin, systemisch niedrig dosiertes Doxycyclin. Teleangiektasien behandelt man mit Laser."
  },
  {
    id: "seborrhoische-keratose", fach: "Dermatologie", loesung: "Seborrhoische Keratosen (Alterswarzen)",
    auch: ["seborrhoische Keratose", "seborrhoische Keratosen", "Alterswarze", "Alterswarzen", "Verruca seborrhoica", "Leser-Trélat-Zeichen"],
    befund: ["Zahlreiche hell- bis dunkelbraune, wie aufgeklebte Papeln und Plaques am Rücken", "Scharf begrenzt, matte Oberfläche"],
    merke: "Wie aufgeklebt. Treten plötzlich viele juckende auf: Leser-Trélat-Zeichen, an ein Magenkarzinom denken.",
    dd: "Malignes Melanom, pigmentiertes Basaliom, Lentigo solaris, Verruca vulgaris",
    mehr: "Häufigster gutartiger Hauttumor des älteren Menschen, ausgehend von Keratinozyten. Im Dermatoskop sieht man Pseudohornzysten und pseudofollikuläre Öffnungen. Entartung kommt praktisch nicht vor, deshalb behandelt man nur bei Störung: Kürettage, Kryotherapie oder Laser. Bei unklarer Pigmentierung sichert man histologisch, um kein Melanom zu übersehen."
  },
  {
    id: "seborrhoisches-ekzem", fach: "Dermatologie", loesung: "Seborrhoisches Ekzem",
    auch: ["seborrhoisches Ekzem", "seborrhoische Dermatitis", "seborrhoisches Gesichtsekzem"],
    befund: ["Rötung und fettige Schuppen neben den Nasenflügeln", "Nasolabialfalten und Bartbereich beidseits betroffen"],
    merke: "Schwerer, therapieresistenter Befall beim jungen Erwachsenen: HIV-Test anbieten.",
    dd: "Rosazea, Psoriasis (Sebopsoriasis), Schmetterlingserythem, periorale Dermatitis",
    mehr: "Entzündung in talgdrüsenreichen Arealen unter Beteiligung von Malassezia-Hefen. Betroffen sind Kopfhaut, Augenbrauen, Nasolabialfalten und Brustmitte. Häufiger bei Morbus Parkinson und HIV-Infektion. Behandelt wird mit Ketoconazol oder Ciclopirox als Creme und Shampoo, kurzzeitig mit milden Steroiden, im Gesicht auch mit Calcineurininhibitoren. Beim Säugling zeigt es sich als gelbe, fettige Kopfgneis und heilt von selbst."
  },
  {
    id: "splitterblutungen", fach: "Klinische Zeichen", loesung: "Splitterblutungen",
    auch: ["Splitterblutungen", "Splitterblutung", "Splinterblutungen", "Splinter-Hämorrhagien", "Endokarditis", "infektiöse Endokarditis"],
    befund: ["Feine, dunkle Längsstriche unter dem distalen Nagel", "Nagelplatte sonst unauffällig"],
    merke: "Fieber plus neues Herzgeräusch: Endokarditis bis zum Beweis des Gegenteils, erst Blutkulturen, dann Antibiotika.",
    dd: "Trauma (am häufigsten), Vaskulitis, Antiphospholipid-Syndrom, Nagelpsoriasis",
    mehr: "Einblutungen aus Kapillaren entlang der Leisten des Nagelbetts, meist harmlos durch kleine Verletzungen. Bei Endokarditis kommen Osler-Knötchen (schmerzhaft), Janeway-Läsionen (schmerzlos), Roth-Flecken und Petechien dazu. Diagnose nach den Duke-Kriterien mit mehreren Blutkulturpaaren und transösophagealer Echokardiographie. Häufigster Erreger ist Staphylococcus aureus, bei subakutem Verlauf Viridans-Streptokokken."
  },
  {
    id: "ssss", fach: "Dermatologie", loesung: "Staphylococcal Scalded Skin Syndrome (SSSS)",
    auch: ["Staphylococcal Scalded Skin Syndrome", "SSSS", "Dermatitis exfoliativa neonatorum", "staphylogenes Lyell-Syndrom", "Morbus Ritter von Rittershain"],
    befund: ["Großflächige, oberflächliche Hautablösung an der Hand eines Säuglings", "Lose, pergamentartige Hautfetzen"],
    merke: "SSSS: Kinder, Spaltung hoch in der Epidermis, Schleimhaut frei. TEN: Medikament, Spaltung tief, Schleimhaut betroffen.",
    dd: "Toxische epidermale Nekrolyse, Verbrühung, bullöse Impetigo, Epidermolysis bullosa",
    mehr: "Exfoliatine von Staphylococcus aureus spalten Desmoglein 1 im Stratum granulosum. Der Fokus sitzt oft im Nasopharynx, am Nabel oder an der Bindehaut, die Blasen selbst sind steril. Das Nikolski-Zeichen ist positiv. Therapie: Flucloxacillin i.v., oft mit Clindamycin, Flüssigkeit, Wärme und schonende Wundpflege. Kinder heilen meist narbenlos ab, bei Erwachsenen mit Niereninsuffizienz ist die Letalität hoch."
  },
  {
    id: "stevens-johnson-mund", fach: "Dermatologie", loesung: "Stevens-Johnson-Syndrom (Mundschleimhaut)",
    auch: ["Stevens-Johnson-Syndrom", "SJS", "Stevens-Johnson"],
    befund: ["Zunge mit abgelöster, weißlicher Schleimhaut und Erosionen", "Entzündlich gerötete Umgebung"],
    merke: "Neues Medikament vor 1 bis 4 Wochen, Fieber, schmerzende Schleimhäute: SJS. Auslöser sofort absetzen.",
    dd: "Erythema multiforme major, Pemphigus vulgaris, herpetische Gingivostomatitis, MIRM bei Mykoplasmen",
    mehr: "SJS und toxische epidermale Nekrolyse sind Schweregrade derselben Krankheit: Ablösung unter 10 % der Haut heißt SJS, über 30 % TEN, dazwischen Übergangsform. Auslöser sind Allopurinol, Carbamazepin, Lamotrigin, Cotrimoxazol, Nevirapin und Oxicam-NSAR. Prognose nach SCORTEN. Behandlung auf Intensiv- oder Verbrennungsstation, früh augenärztlich und urologisch beziehungsweise gynäkologisch mitbetreuen, um Verwachsungen zu verhindern."
  },
  {
    id: "toxische-epidermale-nekrolyse", fach: "Dermatologie", loesung: "Toxische epidermale Nekrolyse (Lyell-Syndrom)",
    auch: ["toxische epidermale Nekrolyse", "TEN", "Lyell-Syndrom", "medikamentöses Lyell-Syndrom", "Morbus Lyell"],
    befund: ["Epidermis löst sich am ganzen Rücken in Fetzen ab", "Darunter nässend rote, freiliegende Dermis"],
    merke: "Sieht aus wie eine Verbrühung, war aber eine Tablette: TEN, Letalität um 30 %.",
    dd: "SSSS, Verbrennung, akute generalisierte exanthematische Pustulose, bullöses Pemphigoid",
    mehr: "Zytotoxische T-Zellen lassen über Granulysin die gesamte Epidermis absterben, die Spaltung liegt subepidermal. Definition: mehr als 30 % abgelöste Körperoberfläche. Häufigste Auslöser sind Allopurinol, aromatische Antiepileptika und Sulfonamide. Wichtigste Maßnahme ist das sofortige Absetzen, dann Flüssigkeit, Wärme, Schmerztherapie und Infektionsschutz wie bei Verbrennungen. Ciclosporin, Steroide oder Etanercept können im Einzelfall erwogen werden. Lebenslang Allergiepass führen."
  },
  {
    id: "subunguales-haematom", fach: "Dermatologie", loesung: "Subunguales Hämatom",
    auch: ["subunguales Hämatom", "Nagelhämatom", "Bluterguss unter dem Nagel"],
    befund: ["Blauschwarze Verfärbung unter dem Fingernagel", "Homogen, ohne Ausläufer auf den Nagelfalz"],
    merke: "Hämatom wandert mit dem Nagel nach vorn, Melanom nicht. Pigment auf dem Nagelfalz (Hutchinson-Zeichen) ist verdächtig.",
    dd: "Subunguales Melanom, Melanonychie, Pseudomonas-Nagel (grün)",
    mehr: "Einblutung ins Nagelbett nach Quetschung. Bei starkem Druckschmerz entlastet man frisch durch Trepanation, also ein Loch im Nagel mit Kanüle oder Kauter. An eine Fraktur des Endglieds denken und röntgen. Bei unklarer Anamnese markiert man den Rand und kontrolliert nach Wochen: Ein Hämatom wächst heraus. Bleibt es stehen oder wird es breiter, folgt die Biopsie der Matrix."
  },
  {
    id: "tinea-capitis", fach: "Dermatologie", loesung: "Tinea capitis",
    auch: ["Tinea capitis", "Kopfpilz", "Mikrosporie", "Kopfhautmykose"],
    befund: ["Runder, schuppender Herd am Hinterkopf eines Kindes", "Haare darin abgebrochen und kurz"],
    merke: "Rund und schuppig mit Stoppeln: Pilz. Rund und glatt: Alopecia areata.",
    dd: "Alopecia areata, Psoriasis capitis, seborrhoisches Ekzem, Trichotillomanie",
    mehr: "Dermatophyten, vor allem Trichophyton tonsurans und Microsporum canis, Letzterer von Katzen und Hunden. Microsporum leuchtet im Wood-Licht grün. Maximalform ist das Kerion Celsi, ein eitriger, schmerzhafter Knoten, den man nicht inzidiert. Lokale Mittel reichen nie, man behandelt systemisch: Terbinafin bei Trichophyton, Itraconazol bei Microsporum. Griseofulvin wirkt auch, ist in Deutschland aber nicht mehr im Handel. Kontaktpersonen und Haustiere mituntersuchen."
  },
  {
    id: "tinea-corporis", fach: "Dermatologie", loesung: "Tinea corporis (Ringelflechte)",
    auch: ["Tinea corporis", "Ringelflechte", "Trichophytie", "Tinea", "Dermatophytose"],
    befund: ["Ringförmige Plaque am Arm mit betontem, schuppendem Rand", "Zentrum blasst ab"],
    merke: "Aktiver Rand, ruhiges Zentrum. Schuppen immer vom Rand abnehmen.",
    dd: "Granuloma anulare (schuppt nicht), Erythema migrans, nummuläres Ekzem, Psoriasis",
    mehr: "Infektion der freien Haut durch Dermatophyten von Mensch, Tier oder Boden. Tierkontakt spricht für entzündliche Formen, etwa durch T. mentagrophytes von Meerschweinchen. Nachweis mit KOH-Präparat und Kultur. Lokal Terbinafin oder Azole über den sichtbaren Rand hinaus, bei großer Ausdehnung systemisch. Steroidcreme verschleiert das Bild (Tinea incognita). Terbinafin-resistente Stämme (T. indotineae) nehmen zu."
  },
  {
    id: "tinea-pedis", fach: "Dermatologie", loesung: "Tinea pedis (Fußpilz)",
    auch: ["Tinea pedis", "Fußpilz", "Fußmykose", "Interdigitalmykose"],
    befund: ["Schuppung und Krusten am Vorfuß und zwischen den Zehen", "Randbetonte, unregelmäßige Herde"],
    merke: "Wichtigste Eintrittspforte für das Erysipel: immer zwischen die Zehen schauen.",
    dd: "Dyshidrotisches Ekzem, Kontaktekzem durch Schuhe, Psoriasis plantaris, Erythrasma",
    mehr: "Häufigste Dermatophytose, meist Trichophyton rubrum. Drei Formen: interdigital mit Mazeration, squamös-hyperkeratotisch (Mokassin) und vesikulös-dyshidrosiform. Risikofaktoren sind geschlossene Schuhe, Schwitzen, Diabetes und Durchblutungsstörung. Topisch wirkt Terbinafin schon nach etwa einer Woche, bei Mokassin-Form behandelt man systemisch. Schuhe desinfizieren und Zwischenräume trocken halten."
  },
  {
    id: "urticaria-pigmentosa", fach: "Dermatologie", loesung: "Urticaria pigmentosa (kutane Mastozytose)",
    auch: ["Urticaria pigmentosa", "kutane Mastozytose", "Mastozytose", "makulopapulöse Mastozytose"],
    befund: ["Zahlreiche ovale, hellbraune Flecken am Rumpf eines Kleinkinds", "Unscharf begrenzt, über den ganzen Rücken verteilt"],
    merke: "Darier-Zeichen: Reiben lässt den Fleck zur Quaddel anschwellen. Paul Ehrlich hat die Mastzelle beschrieben.",
    dd: "Café-au-lait-Flecken, postinflammatorische Hyperpigmentierung, Arzneimittelexanthem, Naevi",
    mehr: "Vermehrung von Mastzellen in der Haut, oft mit KIT-Mutation. Bei Kindern bleibt sie meist auf die Haut beschränkt und bessert sich bis zur Pubertät, bei Erwachsenen liegt häufig eine systemische Mastozytose mit KIT D816V vor. Suchparameter ist die basale Tryptase. Auslöser meiden: Reibung, Hitze, Alkohol, NSAR, Opioide, Kontrastmittel. Therapie mit H1-Antihistaminika, bei Anaphylaxierisiko ein Notfallset mit Adrenalin."
  },
  {
    id: "ulcus-cruris-venosum", fach: "Gefäße & Lymphe", loesung: "Ulcus cruris venosum",
    auch: ["Ulcus cruris venosum", "Ulcus cruris", "offenes Bein", "Unterschenkelgeschwür", "venöses Ulkus"],
    befund: ["Mehrere flache Ulzera oberhalb des Knöchels", "Braune Purpura jaune d'ocre und Stauungsdermatitis in der Umgebung"],
    merke: "Venös: Innenknöchel, flach, wenig Schmerz. Arteriell: Zehen und Druckstellen, ausgestanzt, sehr schmerzhaft.",
    dd: "Ulcus cruris arteriosum, Pyoderma gangraenosum, Vaskulitis, Plattenepithelkarzinom",
    mehr: "Endstadium der chronischen venösen Insuffizienz durch Varikose oder postthrombotisches Syndrom, Stadium C6 nach CEAP. Vor jeder Kompression misst man den Knöchel-Arm-Index, um eine pAVK auszuschließen. Basis sind Kompression und Bewegung, dazu Débridement und feuchte Wundbehandlung, dann Sanierung der insuffizienten Venen. Heilt es nach 6 Wochen richtiger Therapie nicht und bleibt die Ursache unklar, folgt eine Biopsie."
  },
  {
    id: "verruca-vulgaris", fach: "Dermatologie", loesung: "Verrucae vulgares (gewöhnliche Warzen)",
    auch: ["Verruca vulgaris", "Verrucae vulgares", "Warze", "Warzen", "vulgäre Warzen", "HPV"],
    befund: ["Mehrere raue, hautfarbene Papeln an Handfläche und Fingern", "Umschriebene Hyperkeratosen"],
    merke: "Schwarze Pünktchen beim Abtragen sind thrombosierte Kapillaren und sprechen gegen eine Schwiele.",
    dd: "Clavus, Molluscum contagiosum, aktinische Keratose, Plattenepithelkarzinom",
    mehr: "Humane Papillomviren, vor allem Typ 1, 2, 4 und 27, übertragen durch Hautkontakt und feuchte Böden. Bei Kindern verschwinden viele innerhalb von zwei Jahren von selbst. Therapie: Salicylsäure über Wochen, Kryotherapie, 5-Fluorouracil. Hartnäckige oder massenhafte Warzen sprechen für eine Immunschwäche. Die Genitalwarzen (HPV 6 und 11) und das Zervixkarzinom (16 und 18) verhindert die Impfung."
  },
  {
    id: "xanthelasmen", fach: "Endokrin & Stoffwechsel", loesung: "Xanthelasmen",
    auch: ["Xanthelasmen", "Xanthelasma", "Xanthelasma palpebrarum", "Xanthelasmata"],
    befund: ["Gelbliche, flache Plaques an den inneren Oberlidern", "Beidseits, scharf begrenzt"],
    merke: "Lipide bestimmen: Etwa die Hälfte hat eine Fettstoffwechselstörung.",
    dd: "Syringome, Milien, Necrobiotisches Xanthogranulom, Sarkoidose",
    mehr: "Ablagerung cholesterinhaltiger Schaumzellen in der Lidhaut. Häufig bei Hypercholesterinämie, auch bei primär biliärer Cholangitis, oft aber bei normalen Werten. Sie gelten als eigenständiger Hinweis auf ein erhöhtes kardiovaskuläres Risiko. Die Haut selbst behandelt man nur aus kosmetischen Gründen mit Exzision, Laser oder Trichloressigsäure, Rezidive sind häufig. Wichtiger ist die Einstellung der Risikofaktoren."
  },
  {
    id: "tuberoeses-xanthom", fach: "Endokrin & Stoffwechsel", loesung: "Tuberöse Xanthome (familiäre Hypercholesterinämie)",
    auch: ["Xanthom", "Xanthome", "tuberöses Xanthom", "tuberöse Xanthome", "Xanthoma tuberosum", "familiäre Hypercholesterinämie"],
    befund: ["Traubenförmig gruppierte, gelbliche Knoten am Knie eines Kindes", "Derb, an der Streckseite"],
    merke: "Xanthome beim Kind: homozygote familiäre Hypercholesterinämie, Herzinfarkt schon im Jugendalter möglich.",
    dd: "Rheumaknoten, Gichttophi, Granuloma anulare, Kalzinose",
    mehr: "Lipidbeladene Makrophagen in der Haut. Tuberöse Xanthome über Knie und Ellenbogen und Sehnenxanthome an der Achillessehne sprechen für hohes LDL, eruptive Xanthome für hohe Triglyzeride. Der familiären Form liegt meist ein Defekt des LDL-Rezeptors zugrunde, seltener ApoB oder PCSK9. Therapie: hochdosiertes Statin plus Ezetimib, PCSK9-Hemmung, bei Homozygoten Lipidapherese. Verwandte mituntersuchen."
  },
  {
    id: "faziale-angiofibrome", fach: "Genetik & Fehlbildungen", loesung: "Tuberöse Sklerose (faziale Angiofibrome)",
    auch: ["tuberöse Sklerose", "Tuberöse Sklerose Komplex", "Morbus Bourneville-Pringle", "Bourneville-Pringle", "Angiofibrome", "Adenoma sebaceum", "Morbus Pringle"],
    befund: ["Viele kleine, derbe Papeln", "Schmetterlingsförmig um Nase und Wangen, Oberlippe ausgespart"],
    merke: "Akne, die schon im Kindergarten anfängt und nicht weggeht, plus Epilepsie: tuberöse Sklerose.",
    dd: "Acne vulgaris, Rosazea, Mollusken, Birt-Hogg-Dubé-Syndrom",
    mehr: "Autosomal-dominant, Mutation in TSC1 (Hamartin) oder TSC2 (Tuberin), dadurch ist mTOR überaktiv. Weitere Hautzeichen sind Eschenlaubflecken im Wood-Licht, Chagrinleder und Koenen-Tumoren am Nagel. Im Gehirn kortikale Tubera und subependymale Riesenzellastrozytome, im Herzen Rhabdomyome, in der Niere Angiomyolipome, in der Lunge die Lymphangioleiomyomatose. BNS-Krämpfe behandelt man mit Vigabatrin, Tumoren mit Everolimus."
  },
  {
    id: "lymphoedem", fach: "Gefäße & Lymphe", loesung: "Lymphödem",
    auch: ["Lymphödem", "primäres Lymphödem", "Elephantiasis"],
    befund: ["Asymmetrische Schwellung von Unterschenkel und Fuß", "Fußrücken und Zehen mitbetroffen, vertiefte Querfalten"],
    merke: "Stemmer-Zeichen: Die Haut über der zweiten Zehe lässt sich nicht abheben. Zehen dick: Lymphödem. Zehen schlank: Lipödem.",
    dd: "Lipödem, tiefe Venenthrombose, chronische venöse Insuffizienz, kardiales Ödem",
    mehr: "Primär durch Fehlanlage der Lymphgefäße, sekundär nach Lymphknotenentfernung, Bestrahlung, Erysipelen, Tumor oder weltweit am häufigsten durch Filarien. Anfangs weich und eindrückbar, später derb durch Fibrose. Therapie ist die komplexe physikalische Entstauung mit manueller Lymphdrainage, Kompression, Bewegung und Hautpflege. Diuretika helfen nicht. Seltene Spätfolge ist das Angiosarkom (Stewart-Treves-Syndrom)."
  },
  {
    id: "lipoedem", fach: "Gefäße & Lymphe", loesung: "Lipödem",
    auch: ["Lipödem", "Lipoedem", "Reiterhosensyndrom"],
    befund: ["Symmetrische Fettvermehrung an Hüften und Beinen", "Füße ausgespart, schlanker Oberkörper"],
    merke: "Frau, symmetrisch, schmerzhaft, Füße schlank, Stemmer negativ.",
    dd: "Lymphödem, Lipohypertrophie (ohne Schmerz), Adipositas, Morbus Dercum",
    mehr: "Schmerzhafte, symmetrische Fettverteilungsstörung fast nur bei Frauen, Beginn oft in Pubertät oder Schwangerschaft. Typisch sind Druckschmerz und Neigung zu blauen Flecken, ein echtes Ödem fehlt meist. Die Diagnose stellt man klinisch. Therapie: Kompression, Bewegung, Behandlung einer begleitenden Adipositas und psychische Unterstützung. Reicht das nicht, kommt eine Liposuktion infrage, die inzwischen in jedem Stadium Kassenleistung ist."
  },
  {
    id: "varikose", fach: "Gefäße & Lymphe", loesung: "Varikose (Krampfadern)",
    auch: ["Varikose", "Varizen", "Varikosis", "Krampfadern", "Stammvarikose"],
    befund: ["Geschlängelte, erweiterte Venen an Unterschenkel und Knöchel", "Rötlich-bräunliche Hautverfärbung am distalen Bein"],
    merke: "Vor dem Entfernen einer Stammvene immer duplexsonographisch prüfen, ob die tiefen Venen offen sind.",
    dd: "Postthrombotisches Syndrom, Klippel-Trénaunay-Syndrom, arteriovenöse Fistel",
    mehr: "Primär durch Klappeninsuffizienz und Wandschwäche, sekundär nach tiefer Beinvenenthrombose. Stammvarikose der V. saphena magna wird nach Hach eingeteilt. Folgen sind Ödem, Purpura jaune d'ocre, Atrophie blanche, Lipodermatosklerose und Ulkus. Therapie: Kompression, endovenöse Laser- oder Radiofrequenzablation, Schaumsklerosierung oder Crossektomie mit Stripping. Eine Varikophlebitis nahe der Crosse antikoaguliert man."
  },
  {
    id: "caput-medusae", fach: "Gefäße & Lymphe", loesung: "Caput medusae (portale Hypertension)",
    auch: ["Caput medusae", "Medusenhaupt", "portale Hypertension", "Leberzirrhose", "Bauchwandvarizen"],
    befund: ["Fingerdicke, geschlängelte Venen auf der Bauchwand", "Verlauf vom Nabel ausgehend"],
    merke: "Fluss vom Nabel weg: Pfortader. Fluss unterhalb des Nabels nach oben: Verschluss der V. cava inferior.",
    dd: "V.-cava-inferior-Syndrom, V.-cava-superior-Syndrom",
    mehr: "Bei portaler Hypertension öffnet sich die Umbilikalvene im Lig. teres wieder und leitet Blut in die Bauchwandvenen. Gefährlicher sind die Kollateralen im Ösophagus und Magenfundus. Weitere Folgen sind Aszites, Splenomegalie und hepatische Enzephalopathie. Ursache ist meist eine Leberzirrhose, sonst Pfortaderthrombose oder Bilharziose. Therapie: nichtselektive Betablocker, bevorzugt Carvedilol, Ligatur der Varizen, bei Bedarf TIPS."
  },
  {
    id: "ikterus", fach: "Klinische Zeichen", loesung: "Ikterus",
    auch: ["Ikterus", "Gelbsucht", "Verschlussikterus", "Sklerenikterus"],
    befund: ["Deutlich gelbe Verfärbung der Gesichtshaut", "Auch die Skleren sind gelb"],
    merke: "Schmerzloser Ikterus mit tastbarer Gallenblase (Courvoisier-Zeichen): Pankreaskopfkarzinom.",
    dd: "Karotinämie (Skleren weiß), Medikamente wie Quinacrin, Hämolyse, Hepatitis",
    mehr: "Ab etwa 2 mg/dl Bilirubin sieht man die Skleren gelb, ab etwa 3 mg/dl auch die Haut. Prähepatisch: indirektes Bilirubin hoch, Stuhl und Urin dunkel beziehungsweise normal. Hepatisch: beide Anteile hoch, Transaminasen hoch. Posthepatisch: direktes Bilirubin, AP und γ-GT hoch, heller Stuhl, dunkler Urin, Juckreiz. Erste Untersuchung ist der Ultraschall mit der Frage: Sind die Gallengänge erweitert?"
  },

  // ---------------------------------------------------------- Auge
  {
    id: "aniridie", fach: "Auge", loesung: "Aniridie",
    auch: ["Aniridie", "Irishypoplasie", "fehlende Iris"],
    befund: ["Beide Augen wirken fast völlig schwarz", "Kein farbiger Irisring sichtbar"],
    merke: "Aniridie sporadisch: an das WAGR-Syndrom denken und nach einem Wilms-Tumor suchen.",
    dd: "Medikamentöse Mydriasis, traumatischer Irisverlust, Axenfeld-Rieger-Syndrom",
    mehr: "Angeborenes Fehlen oder starke Unterentwicklung der Iris durch Mutation im PAX6-Gen auf Chromosom 11p13, meist autosomal-dominant. Dazu kommen Foveahypoplasie, Nystagmus, Katarakt, Glaukom und Hornhauttrübung. Bei Deletion bis in das benachbarte WT1-Gen entsteht das WAGR-Syndrom: Wilms-Tumor, Aniridie, urogenitale Fehlbildungen, geistige Beeinträchtigung. Deshalb genetische Testung und bei Deletion regelmäßiger Nierenultraschall im Kindesalter."
  },
  {
    id: "arcus-corneae", fach: "Auge", loesung: "Arcus corneae (Arcus senilis)",
    auch: ["Arcus corneae", "Arcus senilis", "Arcus lipoides", "Greisenbogen", "Gerontoxon", "Arcus lipoides corneae"],
    befund: ["Vier Beispiele mit weißlich-grauem Ring in der Hornhautperipherie", "Schmaler klarer Saum zwischen Ring und Limbus"],
    merke: "Im Alter normal. Vor dem 50. Lebensjahr Lipide bestimmen.",
    dd: "Kayser-Fleischer-Kornealring, Embryotoxon posterius, bandförmige Keratopathie",
    mehr: "Lipidablagerung im peripheren Hornhautstroma, ohne Einfluss auf das Sehen. Im hohen Alter fast immer vorhanden und harmlos. Bei jungen Menschen heißt er Arcus juvenilis und weist auf eine familiäre Hypercholesterinämie hin, zusammen mit Sehnenxanthomen und Xanthelasmen. Ein nur einseitiger Arcus kann auf eine Karotisstenose der ringfreien Seite hindeuten, weil dort weniger Lipid ankommt."
  },
  {
    id: "venenastverschluss", fach: "Auge", loesung: "Retinaler Venenastverschluss",
    auch: ["Venenastverschluss", "Astvenenverschluss", "retinaler Venenastverschluss", "VAV", "Venenverschluss"],
    befund: ["Streifige Blutungen nur im oberen temporalen Netzhautsektor", "Gelbe harte Exsudate nahe der Makula", "Übriger Fundus unauffällig"],
    merke: "Blutungen in einem Sektor: Ast. In allen vier Quadranten: Zentralvene.",
    dd: "Zentralvenenverschluss, diabetische Retinopathie, hypertensive Retinopathie",
    mehr: "Verschluss an einer arteriovenösen Kreuzung, wo die verdickte Arteriole die Vene einengt. Wichtigster Risikofaktor ist die arterielle Hypertonie, dazu Diabetes, Glaukom und Hyperlipidämie. Das Sehen sinkt vor allem durch ein Makulaödem. Dieses behandelt man mit VEGF-Hemmern oder Dexamethason ins Auge. Bei größeren ischämischen Arealen mit Gefäßneubildung folgt die sektorförmige Laserkoagulation."
  },
  {
    id: "katarakt", fach: "Auge", loesung: "Katarakt (Grauer Star)",
    auch: ["Katarakt", "grauer Star", "Linsentrübung", "Cataract"],
    befund: ["Grau-weiße Trübung hinter der weiten Pupille", "Im Zentrum besonders dicht, Iris und Hornhaut klar"],
    merke: "Grauer Star: Linse trüb, operierbar. Grüner Star: Sehnerv kaputt, bleibt.",
    dd: "Hornhauttrübung, Leukokorie bei Retinoblastom, Glaskörperblutung",
    mehr: "Weltweit häufigste Ursache für Erblindung. Meist altersbedingt, begünstigt durch Diabetes, UV-Licht, Rauchen, Steroide und Trauma. Typisch sind Blendung, Schleiersehen und beim Kernstar vorübergehend besseres Nahsehen durch Myopisierung. Operiert wird mit Phakoemulsifikation und Kunstlinse, meist ambulant. Häufigste Spätfolge ist der Nachstar, den der YAG-Laser beseitigt. Angeborene Katarakt nach Röteln oder bei Galaktosämie muss früh operiert werden."
  },
  {
    id: "zentralarterienverschluss", fach: "Auge", loesung: "Zentralarterienverschluss der Netzhaut",
    auch: ["Zentralarterienverschluss", "ZAV", "kirschroter Fleck", "retinaler Arterienverschluss", "Zentralarterienverschluss der Netzhaut"],
    befund: ["Netzhaut am hinteren Pol blass und ödematös", "Kirschroter Fleck in der Makula", "Arterien verengt"],
    merke: "Schmerzlos und plötzlich blind: Schlaganfall des Auges. Bei über 50-Jährigen sofort BSG und CRP wegen Riesenzellarteriitis.",
    dd: "Tay-Sachs- und Niemann-Pick-Krankheit (kirschroter Fleck beim Kind), Zentralvenenverschluss, AION",
    mehr: "Embolie aus Karotis oder Herz, seltener Arteriitis. Die Fovea wirkt rot, weil dort die Netzhaut dünn ist und die gesunde Aderhaut durchscheint. Nach wenigen Stunden ist der Schaden dauerhaft. Abklärung wie beim Hirninfarkt auf einer Stroke Unit: Karotisduplex, EKG, Echokardiographie. Eine wirksame Akuttherapie fehlt: Die frühe Lyse mit Tenecteplase war in einer großen Studie nicht besser als ASS, auch für Bulbusmassage gibt es keinen gesicherten Nutzen."
  },
  {
    id: "iriskolobom", fach: "Auge", loesung: "Iriskolobom",
    auch: ["Iriskolobom", "Kolobom", "Coloboma", "Schlüssellochpupille"],
    befund: ["Pupille nach unten schlüssellochförmig ausgezogen", "Übrige Iris unauffällig"],
    merke: "Angeborenes Kolobom liegt unten (nasal). Liegt der Defekt oben, war es meist eine Operation.",
    dd: "Iridektomie, Trauma, Synechien, Axenfeld-Rieger-Syndrom",
    mehr: "Der embryonale Augenbecherspalt schließt sich in der 5. bis 7. Woche nicht vollständig. Außer der Iris können Linse, Aderhaut, Netzhaut und Sehnerv betroffen sein, dann ist das Sehen schlecht und das Risiko einer Netzhautablösung erhöht. Deshalb immer den Fundus ansehen. Wichtige Assoziation ist das CHARGE-Syndrom (CHD7): Kolobom, Herzfehler, Choanalatresie, Retardierung, Genital- und Ohrfehlbildung."
  },
  {
    id: "dakryozystitis", fach: "Auge", loesung: "Akute Dakryozystitis",
    auch: ["Dakryozystitis", "akute Dakryozystitis", "Dacryocystitis", "Tränensackentzündung"],
    befund: ["Gerötete Schwellung unterhalb des inneren Lidwinkels", "Eiter tritt aus"],
    merke: "Innen unten: Tränensack. Außen oben: Tränendrüse (Paragraphenform des Lids).",
    dd: "Dakryoadenitis, Hordeolum, präseptale Phlegmone, Orbitaphlegmone, Ethmoiditis",
    mehr: "Abflussstörung im Ductus nasolacrimalis mit bakterieller Besiedlung, meist Staphylokokken, Streptokokken oder Pneumokokken. Betroffen sind ältere Frauen und Säuglinge mit persistierender Hasner-Membran. Auf Druck entleert sich Eiter aus den Tränenpünktchen. Akut systemische Antibiotika und Kühlung, kein Spülen, bei Abszess Stichinzision. Nach Abklingen folgt die Dakryozystorhinostomie, damit es nicht wiederkommt."
  },
  {
    id: "diabetische-retinopathie", fach: "Auge", loesung: "Diabetische Retinopathie",
    auch: ["diabetische Retinopathie", "proliferative diabetische Retinopathie", "Retinopathia diabetica", "Diabetes"],
    befund: ["Weißliche, unscharfe Cotton-Wool-Herde", "Verstreute Punkt- und Fleckblutungen", "Gefäßveränderungen an der Papille"],
    merke: "4-2-1-Regel der schweren Form: Blutungen in 4 Quadranten, Perlschnurvenen in 2, IRMA in 1.",
    dd: "Hypertensive Retinopathie, Zentralvenenverschluss, HIV-Retinopathie, Strahlenretinopathie",
    mehr: "Schaden der Kapillaren mit Perizytenverlust, Mikroaneurysmen, Leckage und Ischämie. Nichtproliferativ sieht man Blutungen, harte Exsudate und Cotton-Wool-Herde, proliferativ neue Gefäße durch VEGF. Diese führen zu Glaskörperblutung, Traktionsamotio und Rubeosis iridis. Therapie: panretinale Laserkoagulation, VEGF-Hemmer, bei Komplikation Vitrektomie. Screening bei Typ 2 ab Diagnose, bei Typ 1 nach etwa fünf Jahren."
  },
  {
    id: "ectopia-lentis", fach: "Auge", loesung: "Linsenluxation (Ectopia lentis)",
    auch: ["Ectopia lentis", "Linsenluxation", "Linsensubluxation", "Subluxatio lentis", "Luxatio lentis"],
    befund: ["Linsenrand in der Pupille sichtbar", "Linse zur Seite verschoben, daneben linsenfreier Bereich"],
    merke: "Marfan: Linse nach oben außen. Homocystinurie: nach unten innen.",
    dd: "Trauma, Marfan-Syndrom, Homocystinurie, Weill-Marchesani-Syndrom, Pseudoexfoliation",
    mehr: "Zonulafasern reißen oder sind fehlgebildet, das Bild stammt von einer Person mit Marfan-Syndrom. Klinisch fallen Iris- und Linsenschlottern auf, dazu Sehverschlechterung und einseitige Doppelbilder. Luxiert die Linse in die Vorderkammer, droht ein akutes Glaukom. Bei jungen Menschen ohne Trauma gehören Echokardiographie der Aorta und Homocystein im Blut zur Abklärung. Therapie: Brille oder Linsenentfernung mit fixierter Kunstlinse."
  },
  {
    id: "episkleritis", fach: "Auge", loesung: "Episkleritis",
    auch: ["Episkleritis", "Episcleritis"],
    befund: ["Sektorförmige, hellrote Injektion der Episklera", "Übrige Bindehaut und Hornhaut klar"],
    merke: "Phenylephrin-Test: Blasst ab, ist es Episkleritis. Bleibt rot, ist es Skleritis.",
    dd: "Skleritis, Konjunktivitis, gereizte Pinguecula, Hyposphagma",
    mehr: "Harmlose, meist einseitige Entzündung des lockeren Gewebes zwischen Bindehaut und Sklera, oft bei jungen Frauen. Beschwerden sind gering, das Sehen ist nicht beeinträchtigt. Meist idiopathisch, manchmal bei rheumatoider Arthritis oder chronisch-entzündlicher Darmerkrankung. Sie heilt in 1 bis 3 Wochen von selbst, zur Linderung helfen Tränenersatz und NSAR."
  },
  {
    id: "skleritis", fach: "Auge", loesung: "Skleritis",
    auch: ["Skleritis", "Scleritis"],
    befund: ["Tiefe, dunkelrote Gefäßinjektion", "Dichtes, unverschiebliches Gefäßnetz auf der Sklera"],
    merke: "Bohrender Schmerz, der nachts weckt, und tiefrotes Auge: Skleritis, nach Systemkrankheit suchen.",
    dd: "Episkleritis, akutes Glaukom, Uveitis anterior, Orbitaphlegmone",
    mehr: "Entzündung der Sklera selbst, in etwa der Hälfte der Fälle mit einer Systemerkrankung, vor allem rheumatoider Arthritis und Granulomatose mit Polyangiitis. Formen: diffus, nodulär, nekrotisierend und posterior. Die nekrotisierende Form kann zur Perforation führen. Labor mit ANCA, Rheumafaktor, ANA und Syphilisserologie. Therapie: NSAR systemisch, sonst Glukokortikoide, bei nekrotisierender Form Rituximab oder Cyclophosphamid."
  },
  {
    id: "horner-syndrom", fach: "Auge", loesung: "Horner-Syndrom",
    auch: ["Horner-Syndrom", "Horner", "Horner-Trias", "Hornersyndrom"],
    befund: ["Seitendifferenz der Pupillen: eine Pupille enger", "Oberlid auf dieser Seite leicht tiefer"],
    merke: "Miosis, Ptosis, scheinbarer Enophthalmus. Mit Halsschmerz: Karotisdissektion, sofort Bildgebung.",
    dd: "Physiologische Anisokorie, Okulomotoriusparese (Pupille weit), Argyll-Robertson-Pupille",
    mehr: "Ausfall des Sympathikus auf einem von drei Neuronen. Zentral: Wallenberg-Syndrom. Präganglionär: Pancoast-Tumor, Plexusverletzung. Postganglionär: Dissektion der A. carotis interna, Clusterkopfschmerz. Die Anisokorie ist im Dunkeln größer. Apraclonidin kehrt die Anisokorie um und sichert die Diagnose. Angeborenes Horner-Syndrom macht eine hellere Iris, beim Kind an ein Neuroblastom denken."
  },
  {
    id: "keratokonus", fach: "Auge", loesung: "Keratokonus (Munson-Zeichen)",
    auch: ["Keratokonus", "Munson-Zeichen", "Keratoconus"],
    befund: ["Kegelförmig vorgewölbte Hornhaut", "Unterlidkante beim Blick nach unten V-förmig ausgebeult"],
    merke: "Junger Mensch, ständig neue Brille, reibt sich die Augen: Keratokonus.",
    dd: "Hoher Astigmatismus, pelluzide marginale Degeneration, Keratoglobus",
    mehr: "Fortschreitende Verdünnung und Vorwölbung der Hornhaut, meist beidseits und ab der Pubertät. Assoziiert mit Atopie, Augenreiben, Down-Syndrom und Bindegewebserkrankungen. Früherkennung per Hornhauttopographie. Zeichen sind Vogt-Linien und der Fleischer-Ring aus Eisen. Crosslinking mit Riboflavin und UV-A stoppt das Fortschreiten, formstabile Kontaktlinsen korrigieren, im Endstadium folgt die Keratoplastik."
  },
  {
    id: "lisch-knoetchen", fach: "Auge", loesung: "Lisch-Knötchen (Neurofibromatose Typ 1)",
    auch: ["Lisch-Knötchen", "Lisch-Knoten", "Neurofibromatose Typ 1", "Neurofibromatose", "NF1", "Morbus Recklinghausen"],
    befund: ["Mehrere bräunliche, runde Erhabenheiten auf der blaugrauen Iris"],
    merke: "Bei fast allen Erwachsenen mit NF1 vorhanden, bei NF2 nicht.",
    dd: "Irisnaevi (flach), Brushfield-Flecken bei Trisomie 21, Koeppe-Knötchen bei Sarkoidose",
    mehr: "Melanozytäre Hamartome der Iris, die das Sehen nicht stören. Mindestens zwei davon gelten als eines der Diagnosekriterien der Neurofibromatose Typ 1. Am besten sieht man sie an der Spaltlampe. Bei Kindern mit NF1 kontrolliert man regelmäßig den Visus und die Papille, weil sich ein Optikusgliom entwickeln kann. Dieses fällt durch Exophthalmus, Sehverlust oder Pubertas praecox auf."
  },
  {
    id: "amd", fach: "Auge", loesung: "Altersbedingte Makuladegeneration (Drusen)",
    auch: ["altersbedingte Makuladegeneration", "Makuladegeneration", "AMD", "trockene Makuladegeneration", "Drusen"],
    befund: ["Zahlreiche gelbliche, unterschiedlich große Drusen am hinteren Pol", "Keine Blutung, Gefäße unauffällig"],
    merke: "Amsler-Gitter: Verbiegen sich gerade Linien, ist die AMD feucht geworden. Das ist dringend.",
    dd: "Diabetische Makulopathie, Morbus Stargardt, harte Exsudate bei Hypertonie",
    mehr: "Häufigste Ursache für schwere Sehbehinderung in Industrieländern. Drusen sind Ablagerungen unter dem Pigmentepithel. Die trockene Form verläuft langsam bis zur geographischen Atrophie. Die feuchte Form mit Neovaskularisation führt schnell zu Metamorphopsien und Zentralskotom und wird mit VEGF-Hemmern ins Auge behandelt. Risikofaktoren sind Alter, Rauchen und Varianten im Komplementfaktor H. Das äußere Gesichtsfeld bleibt erhalten."
  },
  {
    id: "blaue-skleren", fach: "Auge", loesung: "Blaue Skleren (Osteogenesis imperfecta)",
    auch: ["blaue Skleren", "Osteogenesis imperfecta", "Glasknochenkrankheit"],
    befund: ["Deutlich graublaue Skleren beider Augen", "Iris und Pupillen normal"],
    merke: "Blaue Skleren, Knochenbrüche, Schwerhörigkeit: van-der-Hoeve-Trias.",
    dd: "Ehlers-Danlos-Syndrom, Eisenmangel, Minocyclin, okuläre Melanozytose",
    mehr: "Meist Mutation in COL1A1 oder COL1A2, autosomal-dominant. Durch die dünne Sklera schimmert die Aderhaut. Typ I ist mild mit normaler Größe, Typ II perinatal tödlich, Typ III schwer deformierend, Typ IV mittelschwer mit eher weißen Skleren. Dazu kommen Dentinogenesis imperfecta und überstreckbare Gelenke. Therapie: Bisphosphonate, Physiotherapie, Teleskopnägel. Wichtigste Abgrenzung bei Brüchen im Kindesalter ist die Misshandlung."
  },
  {
    id: "pinguecula", fach: "Auge", loesung: "Pinguecula (Lidspaltenfleck)",
    auch: ["Pinguecula", "Lidspaltenfleck", "Pinguekula"],
    befund: ["Gelbliche, leicht erhabene Verdickung der Bindehaut neben dem Limbus", "Hornhaut bleibt frei"],
    merke: "Bleibt auf der Bindehaut: Pinguecula. Wächst auf die Hornhaut: Pterygium.",
    dd: "Pterygium, Episkleritis, Bindehautkarzinom, Bitot-Fleck",
    mehr: "Elastotische Degeneration des Bindehautkollagens durch UV-Licht, Wind und Staub, meist nasal. Sehr häufig im Alter und harmlos. Entzündet sie sich, helfen Tränenersatz und kurzzeitig milde Steroidtropfen. Entfernt wird sie nur bei starker Reizung oder Problemen mit Kontaktlinsen. Beim Morbus Gaucher sind bräunliche Pingueculae beschrieben."
  },
  {
    id: "hordeolum", fach: "Auge", loesung: "Hordeolum (Gerstenkorn)",
    auch: ["Hordeolum", "Gerstenkorn", "Hordeolum externum"],
    befund: ["Umschriebene, gerötete Schwellung am Unterlidrand", "Gelblicher Eiterpunkt an der Wimper"],
    merke: "Hordeolum tut weh. Chalazion (Hagelkorn) tut nicht weh.",
    dd: "Chalazion, Dakryozystitis, präseptale Phlegmone, Talgdrüsenkarzinom",
    mehr: "Akute eitrige Infektion der Liddrüsen durch Staphylococcus aureus: außen Moll- und Zeis-Drüsen, innen Meibom-Drüsen. Behandelt wird mit trockener Wärme, antibiotischer Salbe und Geduld, meist öffnet es sich von selbst. Nicht ausdrücken, sonst droht eine Orbitaphlegmone. Häufige Rezidive lassen an Diabetes und Blepharitis denken. Ein immer wieder gleiches „Hagelkorn“ im Alter muss wegen Talgdrüsenkarzinom biopsiert werden."
  },
  {
    id: "hyposphagma", fach: "Auge", loesung: "Hyposphagma (Bindehautblutung)",
    auch: ["Hyposphagma", "Bindehautblutung", "subkonjunktivale Blutung", "Bindehauteinblutung"],
    befund: ["Flächige, leuchtend rote Blutung unter der Bindehaut", "Hornhaut und Pupille unauffällig"],
    merke: "Sieht dramatisch aus, tut nicht weh, verschwindet in zwei Wochen. Blutdruck messen!",
    dd: "Hyphäma, Konjunktivitis, Bulbusverletzung, Skleritis",
    mehr: "Ruptur kleiner Bindehautgefäße, oft spontan oder nach Husten, Pressen und Erbrechen. Risikofaktoren sind Hypertonie, Antikoagulanzien und höheres Alter. Eine Behandlung ist nicht nötig. Nach Trauma schließt man eine offene Bulbusverletzung und, wenn der hintere Rand nicht sichtbar ist, eine Schädelbasis- oder Orbitafraktur aus. Beidseitig bei Säuglingen an Misshandlung denken."
  },
  {
    id: "aderhautmelanom", fach: "Auge", loesung: "Aderhautmelanom",
    auch: ["Aderhautmelanom", "uveales Melanom", "malignes Melanom der Aderhaut", "Melanom der Aderhaut", "Uveamelanom"],
    befund: ["Historische Fundusmalerei: große, pilzförmig erhabene Masse", "Verdrängt die Netzhaut, Papille daneben frei"],
    merke: "Metastasiert hämatogen in die Leber, oft erst nach Jahren: Glasauge und große Leber.",
    dd: "Aderhautmetastase (Mamma, Lunge), Aderhautnaevus, Aderhauthämangiom, Amotio",
    mehr: "Häufigster primärer bösartiger Augentumor des Erwachsenen. Im Unterschied zum Hautmelanom trägt es GNAQ- oder GNA11-Mutationen statt BRAF, ein Verlust von BAP1 oder Monosomie 3 bedeutet hohes Metastasenrisiko. Diagnose mit Funduskopie und Ultraschall (niedrige innere Reflektivität, Pilzform). Therapie: Brachytherapie mit Ruthenium, Protonen oder Enukleation. Bei Metastasen und HLA-A*02:01 verlängert Tebentafusp das Überleben."
  },
  {
    id: "hintere-synechien", fach: "Auge", loesung: "Hintere Synechien bei Uveitis anterior",
    auch: ["Uveitis anterior", "hintere Synechien", "Synechien", "Synechie", "Iritis", "Iridozyklitis", "Uveitis", "anteriore Uveitis"],
    befund: ["Pupillenrand mit der Linse verklebt, Pupille entrundet", "Gefäß zieht über die Verklebung"],
    merke: "Entrundete, enge Pupille plus Lichtscheu: Uveitis. Sofort weittropfen, damit nichts verklebt.",
    dd: "Akutes Glaukom, Iriskolobom, Zustand nach Trauma oder Operation",
    mehr: "Bei der anterioren Uveitis verklebt Fibrin die Iris mit der Linse. Eine vollständige Verklebung (Seclusio pupillae) staut das Kammerwasser und löst ein Sekundärglaukom aus. An der Spaltlampe sieht man Zellen, Tyndall-Effekt und Präzipitate. Ursachen: HLA-B27-assoziierte Krankheiten, Sarkoidose, juvenile idiopathische Arthritis, Behçet, Herpes, Syphilis. Therapie: Steroidtropfen und Zykloplegika wie Scopolamin oder Cyclopentolat."
  },

  // ---------------------------------------------------------- Mund und HNO
  {
    id: "mundwinkelrhagaden", fach: "Mund & HNO", loesung: "Mundwinkelrhagaden (Perlèche)",
    auch: ["Mundwinkelrhagaden", "Perlèche", "Cheilitis angularis", "Faulecken", "Angulus infectiosus"],
    befund: ["Beidseits gerötete, eingerissene Mundwinkel", "Trockene, schuppende Lippen"],
    merke: "Beidseits und hartnäckig: Eisen, B12, Blutzucker prüfen und an Candida denken.",
    dd: "Herpes labialis (Bläschen, einseitig), Impetigo, Syphilis, Lippenkarzinom",
    mehr: "Entzündung durch Speichel in der Hautfalte, besiedelt von Candida albicans oder Staphylococcus aureus. Ursachen sind schlecht sitzende Prothesen, Eisenmangel, Vitamin-B-Mangel, Diabetes, HIV und atopisches Ekzem. Therapie: Ursache beheben, antimykotische oder antiseptische Creme, Hautschutz mit Zinkpaste. Zusammen mit Dysphagie und Eisenmangel gehört es zum Plummer-Vinson-Syndrom."
  },
  {
    id: "ankyloglosson", fach: "Mund & HNO", loesung: "Ankyloglosson (verkürztes Zungenbändchen)",
    auch: ["Ankyloglosson", "Ankyloglossie", "verkürztes Zungenbändchen", "Zungenbändchen", "Frenulum linguae breve"],
    befund: ["Zungenspitze durch ein kurzes Bändchen am Mundboden fixiert", "Beim Anheben herzförmige Einziehung der Zungenspitze"],
    merke: "Herzförmige Zunge beim Herausstrecken. Behandeln nur, wenn Stillen oder Sprechen wirklich gestört ist.",
    dd: "Narben am Mundboden, Hypoglossusparese, Makroglossie",
    mehr: "Angeborene Variante mit kurzem oder weit vorn ansetzendem Frenulum. Beim Säugling kann das Trinken an der Brust erschwert sein und der Mutter Schmerzen bereiten, später sind Zungen-R und L betroffen. Zunächst steht die Stillberatung. Hilft das nicht, durchtrennt man das Bändchen (Frenotomie), bei älteren Kindern mit plastischem Verschluss."
  },
  {
    id: "aphthe", fach: "Mund & HNO", loesung: "Aphthe (rezidivierende Aphthose)",
    auch: ["Aphthe", "Aphthen", "rezidivierende Aphthose", "Aphthose", "habituelle Aphthen"],
    befund: ["Rundes, flaches Ulkus mit gelblich-weißem Fibrinbelag", "Roter Hof"],
    merke: "Aphthen in Mund und Genitale plus Uveitis: Morbus Behçet.",
    dd: "Herpes simplex, Hand-Fuß-Mund-Krankheit, Plattenepithelkarzinom, Pemphigus vulgaris",
    mehr: "Schmerzhafte, nicht ansteckende Schleimhautdefekte auf beweglicher Schleimhaut. Minor-Form unter 1 cm heilt in 1 bis 2 Wochen narbenlos, Major-Form größer und vernarbend, dazu herpetiforme Aphthen. Assoziiert mit Zöliakie, Morbus Crohn, Eisen-, B12- und Folsäuremangel, HIV. Lokal helfen Steroidpaste und Lidocain, bei schwerem Verlauf Colchicin. Jedes Mundulkus, das länger als 2 bis 3 Wochen besteht, biopsieren."
  },
  {
    id: "schwarze-haarzunge", fach: "Mund & HNO", loesung: "Schwarze Haarzunge (Lingua villosa nigra)",
    auch: ["schwarze Haarzunge", "Lingua villosa nigra", "Haarzunge", "Lingua nigra", "Lingua villosa"],
    befund: ["Schwarzer, pelziger Belag in der Mitte des Zungenrückens", "Spitze und Ränder frei"],
    merke: "Sieht gefährlich aus, ist harmlos: Antibiotika, Rauchen, Kaffee, Mundspülung.",
    dd: "Verfärbung durch Wismut oder Eisen, orale Haarleukoplakie (seitlich, weiß), Candidose, Melanin bei Addison",
    mehr: "Die Papillae filiformes verlängern sich, weil das Horn nicht abgeschilfert wird, und werden durch Bakterien und Farbstoffe dunkel. Begünstigt durch Antibiotika, Chlorhexidin, Nikotin, Mundtrockenheit und Schonkost. Meist macht sie keine Beschwerden, manchmal Würgereiz oder Geschmacksstörung. Es genügen Zungenreinigung und das Weglassen des Auslösers."
  },
  {
    id: "dentalfluorose", fach: "Mund & HNO", loesung: "Dentalfluorose",
    auch: ["Dentalfluorose", "Zahnfluorose", "Fluorose"],
    befund: ["Gelblich-braun verfärbter, fleckiger Zahnschmelz", "Alle Zähne symmetrisch betroffen, Oberfläche unregelmäßig"],
    merke: "Entsteht nur bis etwa zum 8. Lebensjahr, solange sich der Schmelz der bleibenden Zähne bildet.",
    dd: "Amelogenesis imperfecta, Tetrazyklinverfärbung, Karies, Molaren-Inzisiven-Hypomineralisation",
    mehr: "Zu viel Fluorid stört die Ameloblasten während der Schmelzbildung. Leichte Formen zeigen weiße Linien und Flecken, schwere braune Verfärbung und Einbrüche. Endemisch bei hohem Fluoridgehalt im Trinkwasser, etwa in Teilen Indiens und Ostafrikas. Dort kommt auch die Skelettfluorose vor. Behandelt wird kosmetisch mit Bleaching, Mikroabrasion oder Veneers."
  },
  {
    id: "lingua-geographica", fach: "Mund & HNO", loesung: "Lingua geographica (Landkartenzunge)",
    auch: ["Lingua geographica", "Landkartenzunge", "Exfoliatio areata linguae", "geographische Zunge"],
    befund: ["Glatte, rote Areale ohne Papillen", "Weißliche, girlandenförmige Ränder", "Muster wie eine Landkarte"],
    merke: "Morgen sieht sie anders aus: Die Herde wandern. Harmlos, nicht biopsieren.",
    dd: "Candidose, Lichen planus, Leukoplakie, Hunter-Glossitis",
    mehr: "Vorübergehender Verlust der Papillae filiformes unbekannter Ursache bei etwa 1 bis 3 % der Menschen. Gehäuft bei Psoriasis und zusammen mit der Faltenzunge. Meist beschwerdefrei, manche spüren Brennen bei saurem oder scharfem Essen. Eine Behandlung ist nicht nötig, wichtig ist die Beruhigung, dass es weder Pilz noch Krebs ist."
  },
  {
    id: "gingivahyperplasie", fach: "Mund & HNO", loesung: "Gingivahyperplasie bei Gingivitis",
    auch: ["Gingivahyperplasie", "Gingivitis", "Zahnfleischwucherung", "Gingivawucherung", "Zahnfleischentzündung"],
    befund: ["Hochrote, geschwollene Papillen zwischen den Zähnen", "Zahnfleisch teils über die Zahnhälse gewuchert"],
    merke: "Drei Medikamente: Phenytoin, Ciclosporin, Nifedipin. Und immer an eine Leukämie denken.",
    dd: "Akute monozytäre Leukämie, Skorbut, Schwangerschaftsgingivitis, Granulomatose mit Polyangiitis",
    mehr: "Häufigste Ursache einer Schwellung ist die bakterielle Plaque. Medikamente fördern eine fibröse Hyperplasie, besonders bei schlechter Mundhygiene. Bei der AML mit monozytärer Differenzierung infiltrieren Blasten das Zahnfleisch, deshalb bei Blutungsneigung, Fieber und Blässe ein Blutbild machen. Therapie: professionelle Zahnreinigung, Mundhygiene, Wechsel des Medikaments, sonst Gingivektomie."
  },
  {
    id: "hutchinson-zaehne", fach: "Mund & HNO", loesung: "Hutchinson-Zähne (konnatale Syphilis)",
    auch: ["Hutchinson-Zähne", "Hutchinson-Zähne bei konnataler Syphilis", "Tonnenzähne", "konnatale Syphilis", "Lues connata", "kongenitale Syphilis", "Syphilis connata"],
    befund: ["Obere mittlere Schneidezähne tonnenförmig", "Halbmondförmige Einkerbung der Schneidekante"],
    merke: "Hutchinson-Trias: Tonnenzähne, interstitielle Keratitis, Innenohrschwerhörigkeit.",
    dd: "Trauma, Amelogenesis imperfecta, ektodermale Dysplasie",
    mehr: "Zeichen der späten konnatalen Syphilis nach dem zweiten Lebensjahr. Treponema pallidum geht vor allem in der zweiten Schwangerschaftshälfte über die Plazenta. Früh fallen blutiger Schnupfen (Coryza syphilitica), Pemphigoid an Handflächen und Fußsohlen und die Parrot-Pseudoparalyse auf, spät Säbelscheidentibia, Sattelnase und Maulbeermolaren. Vermeidbar durch Screening in der Frühschwangerschaft und Penicillin."
  },
  {
    id: "orale-leukoplakie", fach: "Mund & HNO", loesung: "Orale Leukoplakie",
    auch: ["orale Leukoplakie", "Leukoplakie", "Leukoplakia", "Mundschleimhautleukoplakie"],
    befund: ["Weißlicher, nicht scharf begrenzter Fleck an der Wangenschleimhaut", "Haftet fest"],
    merke: "Weiß, nicht abwischbar, keine andere Erklärung: Leukoplakie, also biopsieren.",
    dd: "Candidose (abwischbar), Lichen planus, orale Haarleukoplakie, Morsicatio buccarum",
    mehr: "Potenziell maligne Veränderung, meist durch Tabak und Alkohol. Homogene Formen entarten selten, inhomogene und verruköse deutlich häufiger, besonders an Zungenrand und Mundboden. Rote Anteile (Erythroplakie) sind am gefährlichsten. Vorgehen: Noxen weglassen, mechanische Reize beheben, nach zwei Wochen kontrollieren, bei Fortbestehen Biopsie. Dysplasien werden exzidiert oder gelasert und nachbeobachtet."
  },
  {
    id: "mundsoor", fach: "Mund & HNO", loesung: "Orale Candidose (Mundsoor)",
    auch: ["orale Candidose", "Mundsoor", "Soor", "Candidose", "Candida albicans", "Soorstomatitis", "orale Kandidose", "Candidiasis"],
    befund: ["Weiß-gelbliche Beläge an Gaumen und Rachen", "Darunter stark gerötete Schleimhaut"],
    merke: "Mit dem Spatel abwischbar, darunter rot und blutend: Soor.",
    dd: "Leukoplakie, Diphtherie, Lichen planus, EBV-Tonsillitis",
    mehr: "Überwucherung durch Candida albicans bei gestörter Abwehr: inhalative Steroide, Antibiotika, Diabetes, Prothesen, Chemotherapie, HIV. Beim jungen Erwachsenen ohne Risikofaktor HIV-Test anbieten. Schluckschmerzen sprechen für eine Soorösophagitis, die bei HIV AIDS-definierend ist. Therapie: Nystatin oder Miconazol lokal, bei Ösophagusbefall oder Immunschwäche Fluconazol systemisch. Nach dem Steroidspray den Mund ausspülen."
  },
  {
    id: "peritonsillarabszess", fach: "Mund & HNO", loesung: "Peritonsillarabszess",
    auch: ["Peritonsillarabszess", "Paratonsillarabszess", "PTA", "Retrotonsillarabszess"],
    befund: ["Einseitige Vorwölbung des Gaumenbogens (Pfeil)", "Uvula zur Gegenseite verdrängt, Schleimhaut gerötet"],
    merke: "Kloßige Sprache, Kieferklemme, Uvula schief: Peritonsillarabszess.",
    dd: "Peritonsillitis, Parapharyngealabszess, Tonsillenkarzinom, Lymphom, Mononukleose",
    mehr: "Eiter zwischen Tonsillenkapsel und Schlundmuskulatur, meist als Komplikation einer Tonsillitis durch Streptokokken und Anaerobier. Entlastung durch Nadelpunktion, Inzision oder Abszesstonsillektomie, dazu Ampicillin/Sulbactam. Vor der Inzision an die nahe A. carotis interna denken. Gefährliche Folgen sind Atemwegsverlegung, absteigende Mediastinitis und das Lemierre-Syndrom mit septischer Thrombose der V. jugularis durch Fusobakterien."
  },
  {
    id: "ranula", fach: "Mund & HNO", loesung: "Ranula",
    auch: ["Ranula", "Fröschleingeschwulst", "Mundbodenzyste", "Retentionszyste"],
    befund: ["Bläulich durchscheinende, prall-elastische Schwellung am Mundboden", "Einseitig neben dem Zungenbändchen"],
    merke: "Sieht aus wie der Kehlsack eines Frosches (rana), daher der Name.",
    dd: "Dermoidzyste (mittig, teigig), Sialolithiasis, Lymphangiom, Mundbodenabszess",
    mehr: "Schleimansammlung durch Verletzung oder Verschluss des Ausführungsgangs der Glandula sublingualis. Die tauchende Ranula reicht durch den M. mylohyoideus bis in den Hals. Sie kann Schlucken und Sprechen behindern. Marsupialisation hat eine hohe Rezidivrate, deshalb entfernt man die Glandula sublingualis mit. Dabei N. lingualis und Ductus submandibularis schonen."
  },
  {
    id: "skorbut", fach: "Mund & HNO", loesung: "Skorbut (Vitamin-C-Mangel)",
    auch: ["Skorbut", "Vitamin-C-Mangel", "Ascorbinsäuremangel", "Möller-Barlow-Krankheit"],
    befund: ["Dunkel geschwollenes Zahnfleisch zwischen den Zähnen", "Einblutungen in die Papillen"],
    merke: "Korkenzieherhaare, perifollikuläre Blutungen und blutendes Zahnfleisch: Skorbut.",
    dd: "Leukämie, Gingivitis ulcerosa, Thrombopenie, Vaskulitis",
    mehr: "Vitamin C ist Kofaktor der Prolyl- und Lysylhydroxylase, ohne die das Kollagen instabil bleibt. Nach 1 bis 3 Monaten Mangel treten Müdigkeit, Blutungen, schlechte Wundheilung und lockere Zähne auf, bei Kindern subperiostale Hämatome (Möller-Barlow). Heute betroffen sind Menschen mit Alkoholabhängigkeit, einseitiger Ernährung oder Malabsorption. Vitamin C bessert die Beschwerden innerhalb von Tagen."
  },
  {
    id: "angina-tonsillaris", fach: "Mund & HNO", loesung: "Angina tonsillaris (Streptokokken-Tonsillitis)",
    auch: ["Angina tonsillaris", "Tonsillitis", "Angina follicularis", "Streptokokken-Tonsillitis", "Angina lacunaris", "Mandelentzündung", "Streptokokken-Angina", "Angina", "akute Tonsillitis"],
    befund: ["Beidseits vergrößerte, gerötete Tonsillen", "Weißlich-gelbe Beläge in den Krypten", "Rötung der Uvula"],
    merke: "Centor-Kriterien: Fieber, kein Husten, Halslymphknoten, Beläge. Je ein Punkt.",
    dd: "Mononukleose, virale Pharyngitis, Diphtherie, Angina Plaut-Vincent, Agranulozytose",
    mehr: "Häufigster bakterieller Erreger ist Streptococcus pyogenes, die meisten Halsentzündungen sind aber viral. Ein Schnelltest hilft nur bei Kindern ab 3 Punkten. Bei hoher Punktzahl kann man Penicillin V geben. Sie verkürzt die Symptome nur wenig, senkt aber Ansteckung und Komplikationen. Folgen können rheumatisches Fieber, Glomerulonephritis und Peritonsillarabszess sein. Bei Verdacht auf EBV kein Aminopenicillin geben."
  },
  {
    id: "torus-mandibularis", fach: "Mund & HNO", loesung: "Torus mandibularis",
    auch: ["Torus mandibularis", "Exostose des Unterkiefers"],
    befund: ["Knotige, von normaler Schleimhaut überzogene Vorwölbung innen am Unterkiefer", "Höhe der Prämolaren"],
    merke: "Knochenhart, symmetrisch, harmlos: Torus.",
    dd: "Osteom, Speichelstein, Abszess, Osteosarkom",
    mehr: "Gutartige Knochenneubildung an der Zungenseite des Unterkiefers, meist beidseits. Beteiligt sind Vererbung und starke Kaubelastung wie Bruxismus. Sie wächst sehr langsam und macht keine Beschwerden. Abgetragen wird sie nur, wenn eine Prothese nicht passt oder die Schleimhaut ständig verletzt wird. Bei multiplen Osteomen an ein Gardner-Syndrom denken."
  },
  {
    id: "torus-palatinus", fach: "Mund & HNO", loesung: "Torus palatinus",
    auch: ["Torus palatinus", "Gaumentorus", "Exostose des Gaumens"],
    befund: ["Längliche, knochenharte Vorwölbung in der Mittellinie des harten Gaumens", "Schleimhaut darüber intakt"],
    merke: "Genau in der Mitte: Torus. Seitlich am Gaumen: an einen Speicheldrüsentumor denken.",
    dd: "Pleomorphes Adenom, Gaumenabszess, Lymphom, nasopalatinale Zyste",
    mehr: "Häufige, gutartige Exostose entlang der Gaumennaht, öfter bei Frauen, bei etwa jedem Fünften in manchen Bevölkerungen. Die dünne Schleimhaut kann durch heißes oder hartes Essen verletzt werden. Unter Bisphosphonaten oder Denosumab ist der Torus eine typische Stelle für eine Osteonekrose des Kiefers. Eine Entfernung ist nur bei Problemen mit Prothesen oder Intubation nötig."
  },

  // ---------------------------------------------------------- Infektiologie
  {
    id: "hautmilzbrand", fach: "Infektiologie", loesung: "Hautmilzbrand (kutaner Anthrax)",
    auch: ["Hautmilzbrand", "Milzbrand", "Anthrax", "kutaner Anthrax", "Bacillus anthracis", "Pustula maligna"],
    befund: ["Schwarzer, eingesunkener Schorf", "Ödematöser, geröteter Randwall"],
    merke: "Schwarzer Schorf, viel Ödem, kein Schmerz: Milzbrand. Anthrax heißt Kohle.",
    dd: "Ecthyma gangraenosum, Rickettsiose (Tache noire), Tularämie, Orf, Loxosceles-Biss",
    mehr: "Bacillus anthracis, ein grampositiver Sporenbildner, übertragen durch Tiere, Felle und Wolle, in Europa auch über verunreinigtes Heroin. Toxine sind Ödem- und Letalfaktor. Unbehandelt verläuft Hautmilzbrand in bis zu 20 % tödlich, Lungenmilzbrand mit Mediastinalverbreiterung viel häufiger. Therapie: Ciprofloxacin oder Doxycyclin, systemisch in Kombination plus Antitoxin. Den Schorf nicht abtragen. Meldepflicht schon bei Verdacht."
  },
  {
    id: "varizellen", fach: "Infektiologie", loesung: "Varizellen (Windpocken)",
    auch: ["Varizellen", "Windpocken", "Varizella", "VZV", "Varicella"],
    befund: ["Papeln, Bläschen und Krusten nebeneinander am Rumpf", "Verstreute Verteilung ohne Dermatombezug"],
    merke: "Sternenhimmel: alle Stadien gleichzeitig. Pocken: alle im selben Stadium.",
    dd: "Hand-Fuß-Mund-Krankheit, Mpox, Insektenstiche, Eczema herpeticatum",
    mehr: "Erstinfektion mit dem Varizella-Zoster-Virus, extrem ansteckend über Tröpfchen, von 1 bis 2 Tagen vor dem Ausschlag bis zum Verkrusten aller Bläschen. Bei Kindern meist harmlos, bei Erwachsenen Pneumonie, sonst Zerebellitis und bakterielle Superinfektion. Kein ASS wegen Reye-Syndrom. Aciclovir bei Immunsuppression, Erwachsenen und Neugeborenen. Empfohlen sind zwei Impfungen. Bei Infektion um die Geburt Immunglobulin für das Kind."
  },
  {
    id: "rachendiphtherie", fach: "Infektiologie", loesung: "Rachendiphtherie",
    auch: ["Diphtherie", "Rachendiphtherie", "Corynebacterium diphtheriae", "echter Krupp"],
    befund: ["Grauweiße, zusammenhängende Pseudomembran über den Tonsillen", "Reicht über die Tonsillen hinaus"],
    merke: "Süßlicher Geruch, Caesarenhals, Membran blutet beim Ablösen: Antitoxin sofort, nicht auf die Kultur warten.",
    dd: "Mononukleose, Streptokokken-Tonsillitis, Candidose, Angina Plaut-Vincent",
    mehr: "Corynebacterium diphtheriae bildet ein Toxin, das den Elongationsfaktor 2 hemmt und damit die Proteinsynthese. Folgen sind Atemwegsverlegung, Myokarditis nach 1 bis 2 Wochen und Polyneuropathie, oft zuerst Gaumensegelparese. Nachweis per Abstrich mit Toxin-PCR oder Elek-Test. Therapie: Antitoxin plus Penicillin oder Erythromycin, Isolierung, Chemoprophylaxe für Kontaktpersonen. Schutz bietet die Impfung alle zehn Jahre."
  },
  {
    id: "ringelroeteln", fach: "Infektiologie", loesung: "Ringelröteln (Erythema infectiosum)",
    auch: ["Ringelröteln", "Erythema infectiosum", "Parvovirus B19", "fünfte Krankheit", "Parvovirus"],
    befund: ["Kräftig rote Wangen bei einem Kleinkind", "Mundpartie blass ausgespart"],
    merke: "Geohrfeigte Wangen. Wenn der Ausschlag da ist, ist das Kind kaum noch ansteckend.",
    dd: "Scharlach, Schmetterlingserythem, Erysipel, atopisches Ekzem",
    mehr: "Parvovirus B19 bindet an das P-Antigen auf Vorstufen der Erythrozyten. Nach den Wangen folgt ein girlandenförmiges Exanthem an Armen und Beinen, das wochenlang wiederkehren kann. Bei Erwachsenen stehen Gelenkschmerzen im Vordergrund. Gefährlich ist es bei chronischer Hämolyse (aplastische Krise), Immunsuppression und Schwangerschaft: Hydrops fetalis, deshalb wöchentliche Dopplerkontrolle und intrauterine Transfusion."
  },
  {
    id: "gasbrand", fach: "Infektiologie", loesung: "Gasbrand (Clostridien-Myonekrose)",
    auch: ["Gasbrand", "Gasgangrän", "Clostridium perfringens", "Myonekrose", "Gasödem"],
    befund: ["Bein massiv geschwollen und bronzefarben bis schwarz verfärbt", "Hämorrhagische Blasen"],
    merke: "Knistern unter der Haut, süßlicher Geruch, extremer Schmerz: Gasbrand.",
    dd: "Nekrotisierende Fasziitis, akute Extremitätenischämie, Phlegmasia coerulea dolens",
    mehr: "Clostridium perfringens gelangt in verschmutzte, schlecht durchblutete Wunden, das Alphatoxin (Lecithinase) zerstört Muskelzellen. Spontaner Gasbrand durch C. septicum weist auf ein Kolonkarzinom oder eine Neutropenie hin. Im Röntgen sieht man Muskelfiederung durch Gas. Es zählt jede Stunde: radikales Débridement oder Amputation, Penicillin G plus Clindamycin, Intensivtherapie. Hyperbarer Sauerstoff darf die Operation nicht verzögern."
  },
  {
    id: "gonokokken", fach: "Mikrobiologie & Parasiten", loesung: "Gonokokken (Neisseria gonorrhoeae) im Ausstrich",
    auch: ["Gonokokken", "Neisseria gonorrhoeae", "Gonorrhö", "Gonorrhoe", "Tripper"],
    befund: ["Granulozyten mit gramnegativen (roten) Diplokokken", "Bakterien liegen innerhalb der Zellen"],
    merke: "Semmelförmige Diplokokken in Granulozyten: beim symptomatischen Mann praktisch beweisend.",
    dd: "Meningokokken, Moraxella, Chlamydien (im Gram nicht sichtbar)",
    mehr: "Beim Mann eitriger Ausfluss am Morgen („Bonjour-Tropfen“), bei der Frau oft symptomlos mit Gefahr von Adnexitis und Unfruchtbarkeit. Standard ist der Nachweis per NAAT, dazu immer Kultur wegen Resistenzen. Therapie: Ceftriaxon, bei unklarer Adhärenz oder Chlamydien plus Azithromycin beziehungsweise Doxycyclin. Partner mitbehandeln und auf HIV, Syphilis und Chlamydien testen. Disseminiert: Pusteln, Tenosynovitis, Arthritis."
  },
  {
    id: "herpes-labialis", fach: "Infektiologie", loesung: "Herpes labialis (Lippenherpes)",
    auch: ["Herpes labialis", "Lippenherpes", "Herpes simplex", "Fieberbläschen", "HSV-1"],
    befund: ["Gruppierte Bläschen am Lippenrand (Pfeil)", "Gerötete Umgebung"],
    merke: "Gruppierte Bläschen auf rotem Grund, vorher Kribbeln.",
    dd: "Impetigo, Mundwinkelrhagaden, Aphthe, syphilitischer Primäraffekt",
    mehr: "Reaktivierung von HSV-1 aus dem Ganglion trigeminale durch Fieber, UV-Licht, Menstruation oder Stress. Die Erstinfektion im Kindesalter zeigt sich als Gingivostomatitis herpetica. Aciclovir-Creme wirkt nur bei sehr frühem Beginn, wirksamer ist Valaciclovir als Kurzzeittherapie. Wer aktive Bläschen hat, soll Neugeborene nicht küssen und Menschen mit Neurodermitis meiden."
  },
  {
    id: "herpetisches-panaritium", fach: "Infektiologie", loesung: "Herpetisches Panaritium (Herpes digitalis)",
    auch: ["herpetisches Panaritium", "Herpes digitalis", "Herpes-Panaritium", "Panaritium herpeticum", "herpetic whitlow", "Herpes simplex"],
    befund: ["Gruppierte, konfluierende Bläschen am Fingerendglied eines Kindes", "Kräftige Rötung und Schwellung"],
    merke: "Nicht aufschneiden! Sonst drohen Superinfektion und Ausbreitung.",
    dd: "Bakterielles Panaritium, Hand-Fuß-Mund-Krankheit, bullöse Impetigo, Blistering Dactylitis",
    mehr: "Herpes-simplex-Infektion des Fingers durch Selbstübertragung, bei Kindern vom Daumenlutschen mit Mundherpes, bei medizinischem Personal durch Kontakt ohne Handschuhe. Typisch ist starker Schmerz bei klarem statt eitrigem Inhalt. Nachweis per PCR aus dem Bläschen. Heilt nach 2 bis 3 Wochen, früher Beginn von Aciclovir verkürzt den Verlauf. Bis zum Verkrusten keine Arbeit an Patientinnen und Patienten."
  },
  {
    id: "mononukleose", fach: "Infektiologie", loesung: "Infektiöse Mononukleose (Pfeiffer-Drüsenfieber)",
    auch: ["infektiöse Mononukleose", "Mononukleose", "Pfeiffer-Drüsenfieber", "Pfeiffersches Drüsenfieber", "EBV", "Epstein-Barr-Virus", "EBV-Tonsillitis", "Kissing Disease"],
    befund: ["Stark vergrößerte Tonsillen, die sich fast berühren", "Flächige, weißlich-graue Beläge"],
    merke: "Amoxicillin bei Mononukleose: juckendes Exanthem. Drei Wochen kein Kontaktsport wegen Milzruptur.",
    dd: "Streptokokken-Tonsillitis, Diphtherie, akute HIV-Infektion, CMV, Leukämie",
    mehr: "Epstein-Barr-Virus befällt B-Zellen über CD21, die Lymphozyten im Ausstrich (Pfeiffer-Zellen) sind aber aktivierte T-Zellen. Trias: Fieber, Pharyngitis, zervikale Lymphknoten, oft mit Splenomegalie und erhöhten Transaminasen. Nachweis: Anti-VCA-IgM positiv, Anti-EBNA noch negativ. Behandlung symptomatisch, Steroide nur bei drohender Atemwegsverlegung. Assoziiert mit Burkitt-Lymphom, Hodgkin-Lymphom, Nasopharynxkarzinom und Multipler Sklerose."
  },
  {
    id: "lepra", fach: "Infektiologie", loesung: "Lepra (Morbus Hansen)",
    auch: ["Lepra", "Morbus Hansen", "Aussatz", "Mycobacterium leprae", "Hansen-Krankheit"],
    befund: ["Krallenstellung und Verkürzung mehrerer Finger beider Hände", "Atrophie der Handmuskulatur, Narben"],
    merke: "Heller Hautfleck ohne Gefühl und tastbar verdickter Nerv: Lepra.",
    dd: "Diabetische Neuropathie, Syringomyelie, rheumatoide Arthritis, Ulnarisparese",
    mehr: "Mycobacterium leprae befällt Haut und Schwann-Zellen, die Finger gehen nicht direkt durch den Erreger, sondern durch Verletzungen ohne Schmerzempfinden verloren. Tuberkuloide Form: wenige Herde, starke Th1-Abwehr. Lepromatöse Form: viele Bakterien, Facies leonina. Therapie: Rifampicin, Dapson und Clofazimin für 6 bis 12 Monate. Wenig ansteckend, Leprareaktionen unter Therapie behandelt man mit Steroiden."
  },
  {
    id: "masern-exanthem", fach: "Infektiologie", loesung: "Masern (Exanthem)",
    auch: ["Masern", "Morbilli", "Masernexanthem", "Masern-Exanthem"],
    befund: ["Großfleckiges, zusammenfließendes rotes Exanthem", "Gesicht und Rumpf dicht betroffen", "Kind wirkt krank, Augen gerötet"],
    merke: "Husten, Schnupfen, Bindehautentzündung und hohes Fieber, dann Ausschlag ab hinter den Ohren.",
    dd: "Röteln, Scharlach, Kawasaki-Syndrom, Arzneimittelexanthem, Drei-Tage-Fieber",
    mehr: "Ansteckungsrate nahezu 100 % bei Ungeschützten. Das Virus löscht einen Teil des immunologischen Gedächtnisses, deshalb häufen sich danach andere Infekte. Komplikationen: Pneumonie, Otitis media, Enzephalitis bei etwa 1 von 1.000, Jahre später SSPE. Bestätigung per IgM und PCR. Behandlung symptomatisch, Vitamin A bei schwerem Verlauf. Ungeschützte Kontaktpersonen innerhalb von drei Tagen impfen."
  },
  {
    id: "purpura-fulminans", fach: "Infektiologie", loesung: "Purpura fulminans bei Meningokokkensepsis",
    auch: ["Meningokokkensepsis", "Purpura fulminans", "Meningokokken", "Waterhouse-Friderichsen-Syndrom", "Neisseria meningitidis"],
    befund: ["Sternförmige, violette Hautblutungen an der Hand eines Kindes", "Unterschiedlich große, teils zusammenfließende Flecken"],
    merke: "Glastest: Flecken bleiben unter dem Glas sichtbar. Fieber plus Petechien: sofort Ceftriaxon, jede Minute zählt.",
    dd: "IgA-Vaskulitis, Immunthrombozytopenie, Protein-C-Mangel, Pneumokokkensepsis",
    mehr: "Neisseria meningitidis setzt Endotoxin frei, Folgen sind Schock, Verbrauchskoagulopathie und Nebenniereneinblutung. Der Verlauf kann in Stunden tödlich sein. Therapie: Ceftriaxon i.v. noch vor der Diagnostik, Volumen, Katecholamine, Intensivstation. Isolierung bis 24 Stunden nach Therapiebeginn, Meldung schon bei Verdacht. Enge Kontakte erhalten Rifampicin, Ciprofloxacin oder Ceftriaxon. Impfen: MenB für Säuglinge, MenACWY mit 12 bis 14 Jahren."
  },
  {
    id: "mumps", fach: "Infektiologie", loesung: "Mumps (Parotitis epidemica)",
    auch: ["Mumps", "Parotitis epidemica", "Ziegenpeter", "Parotitis"],
    befund: ["Teigige Schwellung vor und unter dem Ohr bis zum Kieferwinkel", "Kieferwinkel nicht mehr abgrenzbar"],
    merke: "Abstehendes Ohrläppchen. Bei Männern nach der Pubertät an die Orchitis denken.",
    dd: "Eitrige Parotitis, Sialolithiasis, Lymphadenitis colli, Sjögren-Syndrom, HIV",
    mehr: "Paramyxovirus, Übertragung durch Tröpfchen, Inkubationszeit 16 bis 18 Tage. Die Amylase ist erhöht, auch ohne Pankreatitis. Komplikationen: aseptische Meningitis, Orchitis bei bis zu 30 % der erwachsenen Männer mit selten folgender Unfruchtbarkeit, Pankreatitis und einseitige Taubheit. Behandlung symptomatisch. Schutz durch zwei MMR-Impfungen, Ausbrüche kommen trotzdem bei jungen Erwachsenen vor."
  },
  {
    id: "kopflaus", fach: "Mikrobiologie & Parasiten", loesung: "Kopflaus (Pediculus humanus capitis)",
    auch: ["Kopflaus", "Pediculus humanus capitis", "Kopfläuse", "Pediculosis capitis", "Laus", "Läuse", "Pediculus capitis"],
    befund: ["Flügelloses, längliches Insekt mit gegliedertem Hinterleib", "Sechs Beine mit Klauen zum Festhalten am Haar"],
    merke: "Nissen kleben fest, Schuppen lassen sich abstreifen. Juckreiz hinter den Ohren.",
    dd: "Kleiderlaus (sieht gleich aus), Filzlaus (gedrungen, krabbenförmig), Floh",
    mehr: "Übertragung fast nur durch direkten Haarkontakt, Haustiere und mangelnde Hygiene spielen keine Rolle. Diagnose durch nasses Auskämmen mit einem Läusekamm. Therapie: Dimeticon, das die Läuse physikalisch erstickt, oder Permethrin, mit Wiederholung nach 8 bis 10 Tagen. Danach darf das Kind in Schule oder Kita. Kleiderläuse übertragen Fleckfieber, Rückfallfieber und Fünftagefieber, Kopfläuse in der Praxis nicht."
  },
  {
    id: "roeteln", fach: "Infektiologie", loesung: "Röteln (Rubella)",
    auch: ["Röteln", "Rubella", "Rubeola", "Rötelnexanthem"],
    befund: ["Kleinfleckiges, blassrotes Exanthem am Rücken", "Flecken überwiegend einzeln stehend"],
    merke: "Kleinfleckig, kaum zusammenfließend, Lymphknoten im Nacken geschwollen.",
    dd: "Masern, Scharlach, Ringelröteln, Drei-Tage-Fieber, Arzneimittelexanthem",
    mehr: "Bei Kindern meist harmlos, viele Infektionen verlaufen unbemerkt. Gefährlich ist die Erstinfektion in den ersten Schwangerschaftswochen: Gregg-Syndrom mit Innenohrschwerhörigkeit, Katarakt und Herzfehler, meist offener Ductus arteriosus. Schutz bieten zwei MMR-Impfungen vor der Schwangerschaft, in der Schwangerschaft ist der Lebendimpfstoff kontraindiziert. In Deutschland gelten die Röteln als eliminiert."
  },
  {
    id: "pocken", fach: "Infektiologie", loesung: "Pocken (Variola major)",
    auch: ["Pocken", "Variola", "Variola major", "Smallpox", "Blattern"],
    befund: ["Dicht stehende, gleichförmige Pusteln an Gesicht und Arm", "Historische Aufnahme aus Bangladesch, 1970er-Jahre"],
    merke: "Alle im gleichen Stadium, Gesicht und Extremitäten betont: Pocken. Seit 1980 ausgerottet.",
    dd: "Varizellen (Rumpf, alle Stadien), Mpox (Lymphknoten), Eczema herpeticatum",
    mehr: "Orthopoxvirus mit etwa 30 % Letalität. Letzter natürlicher Fall 1977 in Somalia, die WHO erklärte die Ausrottung 1980. Möglich war das, weil es nur beim Menschen vorkommt, sichtbar verläuft und ein stabiler Impfstoff existiert. Edward Jenner nutzte 1796 Kuhpocken. Offizielle Virusbestände lagern noch in zwei Hochsicherheitslabors. Der neuere Impfstoff MVA-BN schützt auch gegen Mpox."
  },
  {
    id: "syphilis-sekundaer", fach: "Infektiologie", loesung: "Syphilis, Stadium II (palmares Syphilid)",
    auch: ["Syphilis", "Lues", "Syphilis Stadium II", "Sekundärsyphilis", "palmares Syphilid", "Lues II", "Treponema pallidum", "sekundäre Syphilis"],
    befund: ["Zahlreiche runde, dunkle Papeln an beiden Handflächen", "Kein Hinweis auf Bläschen"],
    merke: "Ausschlag auf Handflächen und Fußsohlen: an Syphilis denken. Sie ist der große Nachahmer.",
    dd: "Hand-Fuß-Mund-Krankheit, Psoriasis palmaris, Erythema multiforme, Rickettsiose",
    mehr: "Hämatogene Streuung von Treponema pallidum etwa 6 bis 12 Wochen nach Infektion. Weitere Zeichen: Condylomata lata, Plaques muqueuses, mottenfraßartiger Haarausfall, Lymphknoten. Suchtest ist ein spezifischer Immunoassay, ein zweiter spezifischer Test bestätigt, Aktivität über VDRL oder RPR. Therapie: Benzathin-Benzylpenicillin einmalig i.m., bei Spätsyphilis dreimal. In den ersten Stunden ist eine Jarisch-Herxheimer-Reaktion möglich. HIV-Test anbieten, Partner informieren."
  },

  // ---------------------------------------------------------- Klinische Zeichen
  {
    id: "striae-cushing", fach: "Endokrin & Stoffwechsel", loesung: "Cushing-Syndrom (Striae rubrae)",
    auch: ["Cushing-Syndrom", "Morbus Cushing", "Cushing", "Hyperkortisolismus", "Striae rubrae", "Striae"],
    befund: ["Rötlich-livide Dehnungsstreifen an beiden Flanken", "Stammbetonte Fettverteilung"],
    merke: "Rot, breiter als 1 cm: Cushing. Weiß und schmal: Gewicht oder Schwangerschaft.",
    dd: "Adipositas, Schwangerschaft, Steroidtherapie, Marfan-Syndrom",
    mehr: "Häufigste Ursache ist eine Steroidtherapie. Endogen meist ein ACTH-bildendes Hypophysenadenom (Morbus Cushing), sonst ein Nebennierentumor oder ektopes ACTH, etwa beim kleinzelligen Bronchialkarzinom. Nachweis mit zwei Tests: Kortisol im 24-Stunden-Urin, Mitternachtskortisol im Speichel, 1-mg-Dexamethason-Hemmtest. Dann trennt das ACTH zentrale von adrenalen Formen. Therapie ist die Operation, danach droht vorübergehend ein Kortisolmangel."
  },
  {
    id: "struma", fach: "Endokrin & Stoffwechsel", loesung: "Struma",
    auch: ["Struma", "Kropf", "Struma nodosa", "Struma diffusa", "Schilddrüsenvergrößerung"],
    befund: ["Sichtbare Vorwölbung vorn am Hals", "Glatte Oberfläche, Haut unauffällig"],
    merke: "Sagt nichts über die Funktion aus: TSH messen, dann Ultraschall. Wandert beim Schlucken nach oben.",
    dd: "Mediane Halszyste, Lymphknoten, Lipom, Schilddrüsenkarzinom",
    mehr: "Weltweit häufigste Ursache ist Jodmangel, dazu Hashimoto-Thyreoiditis und Morbus Basedow. Grad nach WHO von 0 bis 3. Bei Knoten mit erniedrigtem TSH folgt die Szintigraphie: heiße Knoten sind fast nie bösartig, verdächtige kalte punktiert man. Warnzeichen sind Heiserkeit, derbe Konsistenz und rasches Wachstum. Bei Kompression der Trachea, Autonomie oder Malignitätsverdacht Operation oder Radiojod."
  },
  {
    id: "gynaekomastie", fach: "Endokrin & Stoffwechsel", loesung: "Gynäkomastie",
    auch: ["Gynäkomastie", "Gynaecomastia", "Brustvergrößerung beim Mann"],
    befund: ["Beidseits vergrößerte Brust bei einem Mann", "Vorwölbung um die Mamillen betont"],
    merke: "Immer die Hoden untersuchen: Ein Hodentumor kann dahinterstecken.",
    dd: "Lipomastie (nur Fett), Mammakarzinom des Mannes, Lipom",
    mehr: "Missverhältnis von Östrogen zu Androgen. Physiologisch bei Neugeborenen, in der Pubertät und im Alter. Pathologisch bei Leberzirrhose, Hypogonadismus, Klinefelter-Syndrom, Hyperthyreose, hCG-bildendem Hodentumor sowie durch Spironolacton, Antiandrogene, Anabolika und Cannabis. Diagnostik: Tastbefund, Hodensonographie, Testosteron, LH, Östradiol, β-hCG. Einseitig, derb oder blutende Mamille: Karzinom ausschließen."
  },
  {
    id: "morbus-osler", fach: "Gefäße & Lymphe", loesung: "Morbus Osler (hereditäre hämorrhagische Teleangiektasie)",
    auch: ["Morbus Osler", "Osler-Weber-Rendu", "Morbus Osler-Weber-Rendu", "hereditäre hämorrhagische Teleangiektasie", "HHT", "Osler-Rendu-Weber"],
    befund: ["Viele punktförmige, rote Teleangiektasien an den Lippen", "Auch die umgebende Haut betroffen"],
    merke: "Nasenbluten, Teleangiektasien, Verwandte mit demselben: Morbus Osler. Lunge auf Shunts prüfen.",
    dd: "CREST-Syndrom, Spider naevi, senile Angiome, Peutz-Jeghers-Syndrom (braun)",
    mehr: "Autosomal-dominant, Mutation in Endoglin (ENG) oder ACVRL1. Curaçao-Kriterien: Nasenbluten, Teleangiektasien, viszerale Gefäßfehlbildungen, betroffene Verwandte ersten Grades, ab drei sicher. Lungenshunts können paradoxe Embolien und Hirnabszesse auslösen, deshalb Kontrastmittelecho und Embolisation. Vor Zahneingriffen Antibiotikaprophylaxe bei Lungenshunts. Behandelt werden Nasenbluten, Eisenmangel und bei schwerem Verlauf mit Bevacizumab."
  },
  {
    id: "hydrozele", fach: "Sonographie", loesung: "Hydrozele",
    auch: ["Hydrozele", "Wasserbruch", "Hydrocele", "Hydrocele testis"],
    befund: ["Ultraschall des Skrotums: echofreie Flüssigkeit", "Hoden als runde, homogene Struktur darin, normal groß"],
    merke: "Diaphanoskopie: leuchtet rot auf, also Wasser. Beim jungen Mann immer schallen, ein Hodentumor kann dahinterstecken.",
    dd: "Hernia scrotalis, Varikozele, Spermatozele, Hodentumor, Hodentorsion",
    mehr: "Flüssigkeit zwischen den Blättern der Tunica vaginalis. Beim Säugling durch offenen Processus vaginalis, oft Rückbildung bis zum zweiten Lebensjahr. Beim Erwachsenen idiopathisch oder nach Entzündung, Trauma und Tumor, in den Tropen durch Filarien. Operiert wird bei Beschwerden nach von Bergmann oder Winkelmann. Punktion ist wegen Rezidiv und Infektion keine gute Dauerlösung."
  },
  {
    id: "koilonychie", fach: "Klinische Zeichen", loesung: "Koilonychie (Löffelnägel)",
    auch: ["Koilonychie", "Löffelnägel", "Hohlnägel", "Löffelnagel", "Eisenmangel", "Eisenmangelanämie"],
    befund: ["Nagelplatten muldenförmig eingesunken", "Seitenränder hochgebogen, Nägel dünn"],
    merke: "Ein Wassertropfen bleibt auf dem Nagel liegen: Löffelnagel, Ferritin bestimmen.",
    dd: "Physiologisch beim Kleinkind, Trauma, Lichen planus, Hämochromatose",
    mehr: "Klassisches Zeichen des lang bestehenden Eisenmangels, heute selten. Weitere Zeichen sind Blässe, Mundwinkelrhagaden, brüchige Haare, Pica und Restless Legs. Labor: Ferritin niedrig, Transferrin hoch, mikrozytäre hypochrome Anämie. Danach sucht man die Blutungsquelle, bei Männern und nach der Menopause mit Gastroskopie und Koloskopie. Unter Eisen wachsen die Nägel über Monate normal nach."
  },
  {
    id: "marfan-handgelenk", fach: "Genetik & Fehlbildungen", loesung: "Marfan-Syndrom (Walker-Murdoch-Zeichen)",
    auch: ["Marfan-Syndrom", "Marfan", "Walker-Murdoch-Zeichen", "Arachnodaktylie", "Handgelenkszeichen", "Spinnenfingrigkeit"],
    befund: ["Daumen und Kleinfinger umfassen das Handgelenk und überlappen sich", "Lange, schlanke Finger"],
    merke: "Handgelenk umgreifen (Walker-Murdoch) und Daumen durch die Faust (Steinberg). Dann die Aorta schallen.",
    dd: "Homocystinurie, Loeys-Dietz-Syndrom, Ehlers-Danlos-Syndrom, konstitutioneller Hochwuchs",
    mehr: "Autosomal-dominant, Mutation in FBN1 (Fibrillin-1) auf Chromosom 15, bei etwa einem Viertel neu entstanden. Diagnose nach den Ghent-Kriterien, zentral sind Aortenwurzelerweiterung und Ectopia lentis. Todesursache ist die Aortendissektion. Therapie: Betablocker oder Sartan, regelmäßige Bildgebung, Ersatz der Aortenwurzel ab etwa 50 mm, früher bei Risikofaktoren. Wettkampf- und Kontaktsport meiden, Schwangerschaft vorher planen."
  },
  {
    id: "pellagra", fach: "Endokrin & Stoffwechsel", loesung: "Pellagra (Niacinmangel)",
    auch: ["Pellagra", "Niacinmangel", "Vitamin-B3-Mangel", "Casal-Halsband"],
    befund: ["Dunkle, scharf begrenzte Verfärbung an Händen und Unterarmen", "Betroffen sind lichtexponierte Stellen, auch der Halsansatz"],
    merke: "Die drei D: Dermatitis, Diarrhö, Demenz. Das vierte ist Death.",
    dd: "Porphyria cutanea tarda, phototoxische Reaktion, Hartnup-Krankheit, Lupus",
    mehr: "Mangel an Niacin oder seiner Vorstufe Tryptophan. Früher bei Ernährung mit Mais, dessen Niacin ohne Kalkbehandlung nicht verfügbar ist, heute bei Alkoholabhängigkeit, Malabsorption und Isoniazid. Beim Karzinoid-Syndrom verbraucht der Tumor Tryptophan für Serotonin, bei der Hartnup-Krankheit fehlt der Transporter. Typisch ist das Casal-Halsband. Behandlung mit Nicotinamid und den übrigen B-Vitaminen wirkt in Tagen."
  },

  // ---------------------------------------------------------- Genetik und Fehlbildungen
  {
    id: "lippen-kiefer-gaumenspalte", fach: "Genetik & Fehlbildungen", loesung: "Lippen-Kiefer-Gaumen-Spalte",
    auch: ["Lippen-Kiefer-Gaumen-Spalte", "Lippenspalte", "LKG-Spalte", "Cheilognathopalatoschisis", "Lippen-Kiefer-Spalte", "Hasenscharte", "Cheiloschisis"],
    befund: ["Einseitige, durchgehende Spalte der Oberlippe bis in den Naseneingang", "Nasenflügel abgeflacht und verzogen"],
    merke: "Lippe schließt in der 5. bis 7. Woche, Gaumen in der 8. bis 12. Folsäure vor der Schwangerschaft senkt das Risiko.",
    dd: "Isolierte Gaumenspalte, Pierre-Robin-Sequenz, Van-der-Woude-Syndrom, Trisomie 13",
    mehr: "Etwa 1 von 500 bis 700 Neugeborenen in Europa. Meist multifaktoriell, Risiken sind familiäre Belastung, Rauchen, Alkohol und Antiepileptika. Probleme: Trinken, Paukenergüsse mit Schwerhörigkeit, Sprache, Zahnstellung. Behandlung im Team: Trinkplatte, Lippenverschluss mit etwa 3 bis 6 Monaten, Gaumen meist im ersten Lebensjahr, dazu Logopädie, HNO und Kieferorthopädie, später Knochentransplantation."
  },
  {
    id: "klumpfuss", fach: "Rheuma & Bewegungsapparat", loesung: "Klumpfuß (Pes equinovarus)",
    auch: ["Klumpfuß", "Pes equinovarus", "Pes equinovarus adductus", "kongenitaler Klumpfuß", "Klumpfüße"],
    befund: ["Beide Füße eines Säuglings nach innen gedreht und gekippt", "Fußsohlen zeigen zueinander, Spitzfußstellung"],
    merke: "Lässt sich nicht in Normalstellung bringen: Klumpfuß. Lässt sich ausgleichen: Haltungsfuß.",
    dd: "Klumpfußhaltung, Sichelfuß, neurogener Klumpfuß bei Spina bifida, Arthrogryposis",
    mehr: "Kombination aus Spitzfuß, Rückfußvarus, Hohlfuß und Vorfußadduktion, bei etwa 1 von 1.000 Neugeborenen, öfter bei Jungen. Behandlung nach Ponseti ab den ersten Lebenstagen: wöchentliche Redressionsgipse, meist perkutane Achillotenotomie, danach eine Fußabduktionsschiene bis etwa zum 4. Lebensjahr. Rezidive entstehen vor allem ohne Schiene. Wirbelsäule und Hüfte mituntersuchen."
  },
  {
    id: "trisomie-18", fach: "Genetik & Fehlbildungen", loesung: "Trisomie 18 (Edwards-Syndrom)",
    auch: ["Trisomie 18", "Edwards-Syndrom", "Edwards"],
    befund: ["Karyogramm mit drei Chromosomen 18 (markiert)", "Übrige Autosomen paarig"],
    merke: "Finger übereinandergeschlagen, Tintenlöscherfüße, kleiner Kiefer: Edwards. E wie 18.",
    dd: "Trisomie 13 (Pätau), Trisomie 21, Pena-Shokeir-Syndrom",
    mehr: "Zweithäufigste autosomale Trisomie bei Lebendgeborenen, meist durch mütterliche Non-Disjunction. Zeichen sind Wachstumsrückstand, Mikrognathie, ausladendes Hinterhaupt, Herzfehler (meist VSD), Omphalozele und Hufeisenniere. Pränatal fallen Plexuschoroideuszysten auf. Die meisten Kinder sterben im ersten Lebensjahr, einzelne leben länger. Eltern brauchen einfühlsame Beratung und ein Palliativangebot."
  },
  {
    id: "polydaktylie", fach: "Genetik & Fehlbildungen", loesung: "Polydaktylie",
    auch: ["Polydaktylie", "Hexadaktylie", "Vielfingrigkeit", "Mehrfingrigkeit"],
    befund: ["Röntgen einer kindlichen Hand mit überzähligem Fingerstrahl", "Zusätzlicher Finger mit eigenen Phalangen"],
    merke: "Finger zählen. Postaxial (Kleinfinger): oft harmlos vererbt. Mit Herzfehler: Ellis-van-Creveld-Syndrom.",
    dd: "Syndaktylie, triphalangealer Daumen, Bardet-Biedl-Syndrom, Trisomie 13",
    mehr: "Häufigste angeborene Handfehlbildung zusammen mit der Syndaktylie. Präaxial liegt der Zusatzfinger am Daumen, postaxial am Kleinfinger, selten zentral. Isoliert meist autosomal-dominant, beteiligt ist oft der Sonic-Hedgehog-Signalweg. Im Syndrom findet man sie bei Trisomie 13, Bardet-Biedl und Ellis-van-Creveld. Operiert wird meist im ersten bis zweiten Lebensjahr, das Röntgen zeigt die knöcherne Verbindung."
  },
  {
    id: "syndaktylie", fach: "Genetik & Fehlbildungen", loesung: "Syndaktylie (Zehen)",
    auch: ["Syndaktylie", "Schwimmhautbildung", "Zygodaktylie", "häutige Syndaktylie"],
    befund: ["Zweite und dritte Zehe häutig miteinander verbunden", "Übrige Zehen frei"],
    merke: "Zweite und dritte Zehe: harmlose Normvariante. Alle Finger verwachsen (Löffelhand): Apert-Syndrom.",
    dd: "Apert-Syndrom, Poland-Syndrom, Smith-Lemli-Opitz-Syndrom, Amnionbänder",
    mehr: "Die Finger- und Zehenstrahlen trennen sich normalerweise in der 6. bis 8. Woche durch Apoptose, bleibt sie aus, entsteht die Syndaktylie. Einfache Formen betreffen nur die Haut, komplexe auch den Knochen. Am Fuß ist keine Behandlung nötig. An der Hand trennt man früh, besonders bei ungleich langen Fingern wie Ring- und Kleinfinger, mit Hautlappen und Hauttransplantat."
  }

);

Object.assign(QUELLEN, {
  "acne-vulgaris": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Backacne.JPG"},
  "aktinische-keratose": {"autor": "C. Morice et al.", "lizenz": "CC BY 4.0", "datei": "Actinic keratosis of the scalp.jpg"},
  "alopecia-areata": {"autor": "Abbassyma", "lizenz": "Public Domain", "datei": "Allopecia areata.JPG"},
  "angiooedem-zunge": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Angioedema2013.JPG"},
  "atopisches-ekzem": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Atopy2010.JPG"},
  "beau-reil-furchen": {"autor": "LynnMcCleary", "lizenz": "CC BY-SA 4.0", "datei": "Beau's lines.JPG"},
  "seniles-angiom": {"autor": "Assafn", "lizenz": "CC BY-SA 4.0", "datei": "Cherry angioma closeup.jpg"},
  "larva-migrans-cutanea": {"autor": "WeisSagung", "lizenz": "Public Domain", "datei": "Larva Migrans Cutanea.jpg"},
  "kutane-leishmaniose": {"autor": "Dr. Jean Fortunet", "lizenz": "CC BY-SA 3.0", "datei": "Leishmaniose cutanée - Guyane fr.JPG"},
  "plattenepithelkarzinom-haut": {"autor": "National Cancer Institute (unbekannt)", "lizenz": "Public Domain", "datei": "Squamous Cell Carcinoma.jpg"},
  "dermatitis-herpetiformis": {"autor": "Madhero88", "lizenz": "CC BY-SA 3.0", "datei": "Dermatitis-herpetiformis.jpg"},
  "gottron-papeln": {"autor": "Elizabeth M. Dugan et al.", "lizenz": "CC BY-SA 3.0", "datei": "Dermatomyositis6.jpg"},
  "eczema-herpeticatum": {"autor": "Mohammad2018", "lizenz": "CC BY-SA 4.0", "datei": "Eczema herpitcum.jpg"},
  "epidermoidzyste": {"autor": "Steven Fruitsmaak", "lizenz": "CC BY-SA 3.0", "datei": "Inflamed epidermal inclusion cyst.jpg"},
  "erysipel": {"autor": "CDC / Dr. Thomas F. Sellers, Emory University", "lizenz": "Public Domain", "datei": "Facial erysipelas.jpg"},
  "erythema-ab-igne": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Hotbottlerash.JPG"},
  "erfrierung": {"autor": "CheckDO", "lizenz": "CC BY-SA 4.0", "datei": "Right foot third degree frostbite.png"},
  "hidradenitis-suppurativa": {"autor": "Samuel Freire da Silva", "lizenz": "CC BY-SA 4.0", "datei": "Hidradenitis.png"},
  "infantiles-haemangiom": {"autor": "Zeimusu", "lizenz": "Public Domain", "datei": "Capillary haemangioma.jpg"},
  "unguis-incarnatus": {"autor": "ExistentialExplosion", "lizenz": "CC0", "datei": "Ingrown nail 002 cropped.jpg"},
  "keloid": {"autor": "Htirgan", "lizenz": "CC BY-SA 3.0", "datei": "Keloid, Post Surgical.JPG"},
  "keratoakanthom": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Keratoacanthoma 2.jpg"},
  "livedo-reticularis": {"autor": "Nantsupawat T. et al.", "lizenz": "CC BY-SA 3.0", "datei": "Livedo reticularis of left leg.jpg"},
  "schmetterlingserythem": {"autor": "Doktorinternet", "lizenz": "CC BY-SA 4.0", "datei": "Lupusfoto.jpg"},
  "melasma": {"autor": "Elord", "lizenz": "CC BY-SA 3.0", "datei": "Melasmablemish.jpg"},
  "molluscum-contagiosum": {"autor": "E. van Herk", "lizenz": "CC BY-SA 3.0", "datei": "Molluscaklein.jpg"},
  "necrobiosis-lipoidica": {"autor": "Warfieldian", "lizenz": "CC BY-SA 3.0", "datei": "Necrobiosislipoidica.jpg"},
  "nekrotisierende-fasziitis": {"autor": "Piotr Smuszkiewicz et al.", "lizenz": "CC BY 2.0", "datei": "Necrotizing fasciitis left leg.JPEG"},
  "onychomykose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Oncymycosis.JPG"},
  "paronychie": {"autor": "Glen Humble", "lizenz": "CC BY 2.0", "datei": "Acute paronychia with pus-filled abscess on finger, photographed by Glen Humble - 3 September 2011.jpg"},
  "pemphigus-vulgaris": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Pemphigus vulgaris - intermed mag.jpg"},
  "pilonidalsinus": {"autor": "JerryTahl", "lizenz": "Public Domain", "datei": "Two pilonidal cysts in the natal cleft.jpg"},
  "pityriasis-rosea": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Pityriasisrosa.png"},
  "porphyria-cutanea-tarda": {"autor": "N. Hermosilla B., G. de Toro, M. Molgó", "lizenz": "CC BY 4.0", "datei": "Blister in porphyria cutanea tarda.jpg"},
  "naevus-flammeus": {"autor": "Aamartinez0626", "lizenz": "CC BY-SA 4.0", "datei": "PortWineStainHand.jpg"},
  "dekubitus": {"autor": "Bobjgalindo", "lizenz": "CC BY-SA 4.0", "datei": "Imagen Bob 108.jpg"},
  "pyoderma-gangraenosum": {"autor": "Crohnie", "lizenz": "Public Domain", "datei": "Crohnie Pyoderma gangrenosum.jpg"},
  "granuloma-pyogenicum": {"autor": "kilbad", "lizenz": "CC BY 3.0", "datei": "Pyogenic granuloma on a finger-1.jpg"},
  "rosazea": {"autor": "Michael Sand et al.", "lizenz": "CC BY 2.5", "datei": "Rosacea.jpg"},
  "seborrhoische-keratose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Seborrheic keratosis on human back.jpg"},
  "seborrhoisches-ekzem": {"autor": "Roymishali", "lizenz": "CC BY-SA 3.0", "datei": "Seborrhoeic dermatitis highres.jpg"},
  "splitterblutungen": {"autor": "Splarka", "lizenz": "Public Domain", "datei": "Splinter hemorrhage.jpg"},
  "ssss": {"autor": "CNX OpenStax", "lizenz": "CC BY 4.0", "datei": "OSC Microbio 21 02 SSSS.jpg"},
  "stevens-johnson-mund": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Mucosal desquamation in a person with Stevens–Johnson syndrome.jpg"},
  "toxische-epidermale-nekrolyse": {"autor": "Jay2Base", "lizenz": "CC BY-SA 4.0", "datei": "TENS patient on day 10.jpg"},
  "subunguales-haematom": {"autor": "Callaleo", "lizenz": "CC BY-SA 4.0", "datei": "Subungal hematoma of the finger.jpg"},
  "tinea-capitis": {"autor": "Gzzz", "lizenz": "CC BY-SA 4.0", "datei": "Teigne tondante enfant.jpg"},
  "tinea-corporis": {"autor": "CDC / Dr. Lucille K. Georg", "lizenz": "Public Domain", "datei": "Ringworm on the arm, or tinea corporis due to Trichophyton mentagrophytes PHIL 2938 lores.jpg"},
  "tinea-pedis": {"autor": "Wes Washington", "lizenz": "CC BY-SA 3.0", "datei": "Athlete's foot.JPG"},
  "urticaria-pigmentosa": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "UriticariaPigmentosa.jpg"},
  "ulcus-cruris-venosum": {"autor": "Nini00", "lizenz": "CC BY-SA 3.0", "datei": "Úlceras antes da cirurgia.JPG"},
  "verruca-vulgaris": {"autor": "Paul Benavidez, pablomelvin", "lizenz": "CC BY-SA 4.0", "datei": "Will you marry me warts and all?.jpg"},
  "xanthelasmen": {"autor": "Klaus D. Peter, Wiehl", "lizenz": "CC BY 3.0 DE", "datei": "Xanthelasma.jpg"},
  "tuberoeses-xanthom": {"autor": "Min.neel", "lizenz": "CC BY-SA 3.0", "datei": "Xanthoma.jpg"},
  "faziale-angiofibrome": {"autor": "Herbert L. Fred, MD, Hendrik A. van Dijk", "lizenz": "CC BY-SA 3.0", "datei": "Patient with facial angiofibromas caused by tuberous sclerosis.jpg"},
  "lymphoedem": {"autor": "Abdullah Sarhan", "lizenz": "CC BY-SA 4.0", "datei": "Lymphödem.JPG"},
  "lipoedem": {"autor": "Jmarchn", "lizenz": "CC BY 4.0", "datei": "Lipedema, type III.jpg"},
  "varikose": {"autor": "siehe Commons-Seite", "lizenz": "Public Domain", "datei": "Leg Before 1.jpg"},
  "caput-medusae": {"autor": "Dr. Gannavarapu Narasimhamurty", "lizenz": "CC0", "datei": "ఉదరకుడ్యంలో ఉబ్బుసిరలు ( Caput Medusae ).jpeg"},
  "ikterus": {"autor": "James Heilman, MD", "lizenz": "CC BY 3.0", "datei": "Jaundice08.jpg"},
  "aniridie": {"autor": "Gardar Rurak", "lizenz": "CC BY-SA 3.0", "datei": "Aniridia.jpg"},
  "arcus-corneae": {"autor": "Loren A. Zech Jr., Jeffery M. Hoeg", "lizenz": "CC BY 2.0", "datei": "Four representative slides of corneal arcus.jpg"},
  "venenastverschluss": {"autor": "Ku C. Yong et al.", "lizenz": "CC BY 2.0", "datei": "Branch retinal vein occlusion.jpg"},
  "katarakt": {"autor": "Rakesh Ahuja, MD", "lizenz": "CC BY-SA 3.0", "datei": "Cataract in human eye.png"},
  "zentralarterienverschluss": {"autor": "Dr. Gopal Bisht", "lizenz": "CC BY-SA 4.0", "datei": "Cherry red spot in patient with central retinal artery occlusion (CRAO).jpg"},
  "iriskolobom": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Coloboma of the iris.JPG"},
  "dakryozystitis": {"autor": "Natanalyzator", "lizenz": "CC BY-SA 4.0", "datei": "Left side Dacryocystitis woman 80 years.jpg"},
  "diabetische-retinopathie": {"autor": "National Eye Institute", "lizenz": "Public Domain", "datei": "Fundus Proliferative retinopathy EDA01.JPG"},
  "ectopia-lentis": {"autor": "Imrankabirhossain", "lizenz": "CC BY-SA 4.0", "datei": "Ectopia Lentis in Marfan syndrome.jpg"},
  "episkleritis": {"autor": "Asagan", "lizenz": "CC BY-SA 3.0", "datei": "Episcleritiseye.jpg"},
  "skleritis": {"autor": "Kribz", "lizenz": "CC BY-SA 3.0", "datei": "Scleritis.png"},
  "horner-syndrom": {"autor": "Waster", "lizenz": "CC BY 2.5", "datei": "Miosis.jpg"},
  "keratokonus": {"autor": "William Charles Caccamise Sr., MD", "lizenz": "CC BY-SA 4.0", "datei": "Keratoconus-with-Munsons-sign-USA-1965.jpg"},
  "lisch-knoetchen": {"autor": "Dimitrios Malamos", "lizenz": "CC BY 4.0", "datei": "Lisch nodules.JPG"},
  "amd": {"autor": "National Eye Institute (unbekannt)", "lizenz": "Public Domain", "datei": "Intermediate age related macular degeneration.jpg"},
  "blaue-skleren": {"autor": "Herbert L. Fred, MD, Hendrik A. van Dijk", "lizenz": "CC BY-SA 3.0", "datei": "Characteristically blue sclerae of patient with osteogenesis imperfecta.jpg"},
  "pinguecula": {"autor": "Red eye2008", "lizenz": "CC BY-SA 3.0", "datei": "PRE-OPERATIVE PINGUECULA.JPG"},
  "hordeolum": {"autor": "Imrankabirhossain", "lizenz": "CC BY-SA 4.0", "datei": "External hordeolum.jpg"},
  "hyposphagma": {"autor": "siehe Commons-Seite", "lizenz": "CC BY-SA 4.0", "datei": "SubconjunctivalHaemorrhage.jpeg"},
  "aderhautmelanom": {"autor": "Wellcome Collection", "lizenz": "CC BY 4.0", "datei": "Malignant melanoma of the choroid; Gabriel Donald Wellcome L0026907.jpg"},
  "hintere-synechien": {"autor": "Maria Sieglinda von Nudeldorf", "lizenz": "CC BY-SA 4.0", "datei": "Vascularised posterior synechia.jpg"},
  "mundwinkelrhagaden": {"autor": "Matthew Ferguson 57", "lizenz": "CC BY-SA 3.0", "datei": "Angular cheilitis1.jpg"},
  "ankyloglosson": {"autor": "Klaus D. Peter, Wiehl", "lizenz": "CC BY 3.0 DE", "datei": "Frenulum linguae.jpg"},
  "aphthe": {"autor": "TheBlunderbuss", "lizenz": "CC BY-SA 3.0", "datei": "Aphtha2.jpg"},
  "schwarze-haarzunge": {"autor": "Com4", "lizenz": "Public Domain", "datei": "Black tongue.jpg"},
  "dentalfluorose": {"autor": "Otis Historical Archives, NMHM", "lizenz": "CC BY 2.0", "datei": "4724507933 07ac954c27 bFluorose.jpg"},
  "lingua-geographica": {"autor": "Bin im Garten", "lizenz": "CC BY-SA 3.0", "datei": "Landkartenzunge 005.jpg"},
  "gingivahyperplasie": {"autor": "Lesion", "lizenz": "CC BY-SA 3.0", "datei": "Gingivitis (crop).jpg"},
  "hutchinson-zaehne": {"autor": "CDC / Susan Lindsley", "lizenz": "Public Domain", "datei": "Hutchinson teeth congenital syphilis PHIL 2385.rsh.jpg"},
  "orale-leukoplakie": {"autor": "dozenist", "lizenz": "CC BY-SA 3.0", "datei": "Leukoplakia02-04-06.jpg"},
  "mundsoor": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Oral thrush Aphthae Candida albicans. PHIL 1217 lores.jpg"},
  "peritonsillarabszess": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "PeritonsilarAbsess.jpg"},
  "ranula": {"autor": "Ph0t0happy", "lizenz": "CC BY-SA 3.0", "datei": "Ranula human 09.jpg"},
  "skorbut": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Scorbutic gums.jpg"},
  "angina-tonsillaris": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Pos strep.JPG"},
  "torus-mandibularis": {"autor": "DRosenbach", "lizenz": "CC BY-SA 3.0", "datei": "Torus cropped.jpg"},
  "torus-palatinus": {"autor": "Kozlovsk", "lizenz": "CC BY-SA 3.0", "datei": "Maxillary tori.jpg"},
  "hautmilzbrand": {"autor": "CDC / James H. Steele", "lizenz": "Public Domain", "datei": "Anthrax PHIL 2033.png"},
  "varizellen": {"autor": "Camiloaranzales", "lizenz": "Public Domain", "datei": "Varicela Aranzales.jpg"},
  "rachendiphtherie": {"autor": "Dileepunnikri", "lizenz": "CC BY-SA 3.0", "datei": "Dirty white pseudomembrane classically seen in diphtheria 2013-07-06 11-07.jpg"},
  "ringelroeteln": {"autor": "Gzzz", "lizenz": "CC BY-SA 4.0", "datei": "Slapped cheek Erythema Infectiosum.png"},
  "gasbrand": {"autor": "Engelbert Schröpfer, Stephan Rauthe, Thomas Meyer", "lizenz": "CC BY 2.0", "datei": "Gas gangrene.jpg"},
  "gonokokken": {"autor": "Dr. Graham Beards", "lizenz": "CC BY-SA 4.0", "datei": "Pus cells with intracellular gonococci.jpg"},
  "herpes-labialis": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Herpes(PHIL 1573 lores).jpg"},
  "herpetisches-panaritium": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Herpetic whitlow in young child.jpg"},
  "mononukleose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Mononucleosis.JPG"},
  "lepra": {"autor": "B. Jehle", "lizenz": "CC BY-SA 3.0", "datei": "Leprosy deformities hands.jpg"},
  "masern-exanthem": {"autor": "CDC/NIP/Barbara Rice", "lizenz": "Public Domain", "datei": "RougeoleDP.jpg"},
  "purpura-fulminans": {"autor": "A. I. Hlei, A. V. Shkurba", "lizenz": "Public Domain", "datei": "Типовий висип на кисті при менінгококцемії.jpg"},
  "mumps": {"autor": "CDC/NIP/Barbara Rice", "lizenz": "Public Domain", "datei": "Mumps PHIL 130 lores.jpg"},
  "kopflaus": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Pediculus humanus var capitis.jpg"},
  "roeteln": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Rash of rubella on back (crop).JPG"},
  "pocken": {"autor": "CDC / James Hicks", "lizenz": "Public Domain", "datei": "Child with Smallpox Bangladesh.jpg"},
  "syphilis-sekundaer": {"autor": "CDC / Robert Sumpter", "lizenz": "Public Domain", "datei": "Secondary Syphilis on palms CDC 6809 lores.rsh.jpg"},
  "striae-cushing": {"autor": "Ozlem Celik et al.", "lizenz": "CC BY 2.5", "datei": "CushingsBody.jpg"},
  "struma": {"autor": "Drahreg01", "lizenz": "CC BY-SA 3.0", "datei": "Struma 001.jpg"},
  "gynaekomastie": {"autor": "ProloSozz", "lizenz": "CC BY-SA 4.0", "datei": "Gynaecomastia.jpeg"},
  "morbus-osler": {"autor": "Narraburra", "lizenz": "CC0", "datei": "Hereditary hemorrhagic telangiectasia.jpg"},
  "hydrozele": {"autor": "Mikael Häggström, M.D.", "lizenz": "CC0", "datei": "Ultrasonography of hydrocele.jpg"},
  "koilonychie": {"autor": "CHeitz", "lizenz": "CC BY 2.0", "datei": "Koilonychia iron deficiency anemia.jpg"},
  "marfan-handgelenk": {"autor": "I. Staufenbiel et al.", "lizenz": "CC BY-SA 2.0", "datei": "Marfan wrist.tiff"},
  "pellagra": {"autor": "CDC", "lizenz": "Public Domain", "datei": "PHIL 3757 lores.jpg"},
  "lippen-kiefer-gaumenspalte": {"autor": "King97tut", "lizenz": "Public Domain", "datei": "13900470 3PREOPERATION0.jpg"},
  "klumpfuss": {"autor": "Brachet Youri", "lizenz": "CC BY-SA 3.0", "datei": "Pied bot, varus équin (bilateral).jpg"},
  "trisomie-18": {"autor": "Serra Amoros", "lizenz": "CC BY-SA 4.0", "datei": "Trisomia 18.jpg"},
  "polydaktylie": {"autor": "Drgnu23, Grendelkhan", "lizenz": "CC BY-SA 3.0", "datei": "Polydactyly 01 Lhand AP.jpg"},
  "syndaktylie": {"autor": "pschemp", "lizenz": "CC BY-SA 3.0", "datei": "Celldeath.jpg"},
});
