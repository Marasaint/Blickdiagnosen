// ============================================================
//  faelle/paket-02.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Schwerpunkt: Sonographie, Neuroradiologie, EKG, Hämatologie, Pathologie.
//  Neu dabei: Gastroenterologie & Endoskopie und Nuklearmedizin.
//  Gleicher Aufbau wie in faelle.js und paket-01.js.

FAELLE.push(

  // ---------------------------------------------------------- Sonographie
  {
    id: "cholezystitis-sono", fach: "Sonographie", loesung: "Akute Cholezystitis",
    auch: ["Cholezystitis", "akute Cholezystitis", "Gallenblasenentzündung", "Cholecystitis", "kalkulöse Cholezystitis"],
    befund: ["Verdickte, geschichtete Gallenblasenwand", "Echoarmer Flüssigkeitssaum zwischen Gallenblase und Leber, dazu echoreiche Steine am Boden"],
    merke: "Dicke Wand (über 3 mm), Flüssigkeitssaum, Steine und Druckschmerz unter dem Schallkopf (sonographisches Murphy-Zeichen) ergeben zusammen die Diagnose.",
    dd: "Gallenkolik ohne Entzündung, Wandverdickung bei Aszites oder Herzinsuffizienz, Hepatitis, Gallenblasenkarzinom",
    mehr: "In über 90 % der Fälle verlegt ein Stein den Ductus cysticus. Die Galle staut sich, die Wand entzündet sich erst chemisch, dann oft bakteriell mit Darmkeimen. Typisch sind Schmerzen im rechten Oberbauch über mehr als sechs Stunden, Fieber und Leukozytose. Komplikationen sind Empyem, gangränöse Cholezystitis und Perforation. Therapie ist die frühe laparoskopische Cholezystektomie, dazu Schmerzmittel und bei Zeichen einer systemischen Entzündung Antibiotika. Auf der Intensivstation gibt es auch eine Form ohne Steine."
  },
  {
    id: "choledocholithiasis", fach: "Sonographie", loesung: "Choledocholithiasis",
    auch: ["Gallengangsstein", "Gallengangssteine", "Choledochusstein", "Choledochussteine", "DHC-Stein", "Cholangiolithiasis"],
    befund: ["Echoreicher Reflex im Gallengang (Pfeil)", "Der Gang davor ist leicht erweitert, im Farbdoppler ohne Fluss"],
    merke: "Gallengang über 7 mm plus Cholestase: an einen Stein denken. Nach Entfernung der Gallenblase darf der Gang weiter sein.",
    dd: "Pankreaskopfkarzinom, Papillenkarzinom, Mirizzi-Syndrom, Gallengangsstriktur",
    mehr: "Meist wandern Steine aus der Gallenblase in den Ductus hepatocholedochus. Es drohen Verschlussikterus, biliäre Pankreatitis und eitrige Cholangitis mit der Charcot-Trias aus Fieber, Ikterus und Oberbauchschmerz. Der Schall übersieht Steine vor der Papille häufig, weil Darmgas stört. Bei mittlerer Wahrscheinlichkeit helfen Endosonographie oder MRCP, bei hoher folgt gleich die ERCP mit Papillotomie und Steinextraktion. Danach wird die Gallenblase entfernt, sonst kommen neue Steine nach."
  },
  {
    id: "gallenblasenpolyp", fach: "Sonographie", loesung: "Gallenblasenpolyp",
    auch: ["Gallenblasenpolyp", "Gallenblasenpolypen", "Cholesterinpolyp", "Polyp der Gallenblase"],
    befund: ["Kleine echoreiche Struktur, die der Gallenblasenwand anhaftet und ins Lumen ragt (Pfeil)", "Kein Schallschatten dahinter"],
    merke: "Stein: wandert beim Umlagern und wirft Schatten. Polyp: bleibt haften und wirft keinen.",
    dd: "Gallenstein, Sludge, Adenomyomatose, Gallenblasenkarzinom",
    mehr: "Die meisten Polypen sind harmlose Cholesterinpolypen, also Ansammlungen von Schaumzellen in der Schleimhaut. Echte Adenome sind seltener und können entarten. Entscheidend ist die Größe: Ab 10 mm wird die Gallenblase in der Regel entfernt. Zwischen 6 und 9 mm hängt es von Risikofaktoren ab, etwa Alter über 60 Jahre, primär sklerosierende Cholangitis oder breitbasiges Wachstum. Kleinere Polypen ohne Risikofaktoren brauchen meist keine Kontrolle."
  },
  {
    id: "aszites-sono", fach: "Sonographie", loesung: "Aszites",
    auch: ["Aszites", "Ascites", "Bauchwassersucht", "freie Flüssigkeit im Abdomen", "freie Flüssigkeit", "Bauchwasser"],
    befund: ["Echofreie Flüssigkeit im Unterbauch (Pfeil)", "Darmschlingen schwimmen darin wie Seegras"],
    merke: "Der Schall findet schon etwa 50 bis 100 ml, die Klopfdämpfung erst ab gut einem Liter.",
    dd: "Hämoperitoneum, große Ovarialzyste, volle Harnblase, Peritonealkarzinose",
    mehr: "Häufigste Ursache ist die Leberzirrhose mit portaler Hypertension, danach folgen Tumoren, Herzinsuffizienz und Tuberkulose. Hier lag eine Tumorerkrankung zugrunde. Neuer Aszites wird punktiert: Zellzahl, Eiweiß, Albumin, Kultur und Zytologie. Ein Serum-Aszites-Albumin-Gradient ab 1,1 g/dl spricht für portale Hypertension. Mehr als 250 Granulozyten pro Mikroliter beweisen eine spontan bakterielle Peritonitis. Behandelt wird mit Spironolacton, bei Bedarf Furosemid, und bei großen Mengen mit Parazentese plus Albumin."
  },
  {
    id: "morison-pouch", fach: "Sonographie", loesung: "Freie Flüssigkeit im Morison-Pouch",
    auch: ["freie Flüssigkeit", "Morison-Pouch", "Morison Pouch", "freie Flüssigkeit im Morison Raum", "Hämoperitoneum", "Hämatoperitoneum", "intraabdominelle Blutung", "positives FAST", "freie intraabdominelle Flüssigkeit"],
    befund: ["Echofreier Streifen zwischen Leber und rechter Niere (Pfeil)", "Beschriftung „supine FF“: Rückenlage, freie Flüssigkeit"],
    merke: "Tiefster Punkt im Oberbauch bei Rückenlage. Schwarz zwischen Leber und Niere heißt nach Trauma: Blut.",
    dd: "Aszites, perirenales Fett, Nierenzyste, Darminhalt",
    mehr: "Der Recessus hepatorenalis gehört zu den vier Standardschnitten der FAST-Untersuchung, dazu kommen Milzloge, kleines Becken und Perikard. Ein positiver Befund bei instabilem Kreislauf führt direkt in den OP, bei stabilem Kreislauf folgt das CT. Ein negativer Schall schließt eine Organverletzung nicht aus, deshalb wird er wiederholt. Bei dieser Patientin war eine rupturierte Eileiterschwangerschaft die Ursache. Darum gehört bei Frauen im gebärfähigen Alter mit Bauchschmerz immer ein Schwangerschaftstest dazu."
  },
  {
    id: "bauchaortenaneurysma", fach: "Sonographie", loesung: "Bauchaortenaneurysma",
    auch: ["Bauchaortenaneurysma", "BAA", "abdominelles Aortenaneurysma", "Aortenaneurysma", "AAA", "infrarenales Aortenaneurysma"],
    befund: ["Bauchaorta im Längsschnitt spindelförmig erweitert", "Rote Linie: Durchmesser senkrecht zur Gefäßachse, gelbe Linie: größter Durchmesser im Schnitt"],
    merke: "Aorta ab 3 cm heißt Aneurysma. Immer von Außenwand zu Außenwand und senkrecht zur Achse messen, sonst misst man zu viel.",
    dd: "Aortenektasie, Aortendissektion, retroperitonealer Tumor, Hufeisenniere",
    mehr: "Meist liegt es unterhalb der Nierenarterien. Risikofaktoren sind Rauchen, männliches Geschlecht, Alter, Bluthochdruck und familiäre Belastung. Die meisten machen keine Beschwerden und fallen zufällig oder beim Screening auf. Bauch- oder Flankenschmerz mit Schock und pulsierendem Tumor bedeutet Ruptur und damit höchste Lebensgefahr. Kleine Aneurysmen werden kontrolliert, größere offen oder mit einer Stentprothese (EVAR) versorgt. Rauchstopp bremst das Wachstum."
  },
  {
    id: "tvt-sono", fach: "Sonographie", loesung: "Tiefe Beinvenenthrombose",
    auch: ["tiefe Venenthrombose", "TVT", "Phlebothrombose", "Beinvenenthrombose", "Thrombose der Vena femoralis communis", "Thrombose"],
    befund: ["Vena femoralis communis links im Querschnitt", "Lumen mit echoarmem Material gefüllt (Pfeil), daneben die Arterie"],
    merke: "Kompressionssonographie: Eine gesunde Vene lässt sich mit dem Schallkopf zudrücken, eine thrombosierte nicht.",
    dd: "Baker-Zyste, Muskelfaserriss, Erysipel, Lymphödem, Hämatom",
    mehr: "Hinter jeder Thrombose steht die Virchow-Trias aus Stase, Endothelschaden und Gerinnungsneigung. Der Wells-Score schätzt die Wahrscheinlichkeit. Bei niedrigem Score schließt ein normales D-Dimer die Thrombose aus, sonst folgt der Schall. Behandelt wird sofort mit einem direkten oralen Antikoagulans oder niedermolekularem Heparin, dazu Kompression und Bewegung. Komplikationen sind die Lungenembolie und später das postthrombotische Syndrom."
  },
  {
    id: "baker-zyste", fach: "Sonographie", loesung: "Baker-Zyste",
    auch: ["Bakerzyste", "Baker Zyste", "Poplitealzyste", "Kniekehlenzyste"],
    befund: ["Echofreie, scharf begrenzte Flüssigkeit in der Kniekehle", "Schallverstärkung dahinter"],
    merke: "Sie liegt zwischen medialem Gastroknemiuskopf und Semimembranosussehne. Ist sie geplatzt, sieht die Wade aus wie bei einer Thrombose.",
    dd: "Tiefe Beinvenenthrombose, Aneurysma der A. poplitea, Ganglion, Weichteilsarkom",
    mehr: "Der Schleimbeutel steht mit dem Kniegelenk in Verbindung und füllt sich bei jedem Reizerguss wie über ein Ventil. Ursachen beim Erwachsenen sind Arthrose, Meniskusriss und rheumatoide Arthritis. Bei Kindern entsteht sie ohne Gelenkschaden und bildet sich meist von selbst zurück. Behandelt wird die Ursache im Knie, denn nach reiner Punktion läuft die Zyste wieder voll. Eine rupturierte Zyste verursacht akuten Wadenschmerz und Schwellung."
  },
  {
    id: "perikarderguss", fach: "Sonographie", loesung: "Perikarderguss",
    auch: ["Perikarderguss", "Herzbeutelerguss", "Perikardtamponade", "Herzbeuteltamponade", "Pericarderguss"],
    befund: ["Echofreier Saum um das Herz (Pfeil)", "Das Herz liegt darin wie in einem Wasserbeutel"],
    merke: "Beck-Trias der Tamponade: niedriger Blutdruck, gestaute Halsvenen, leise Herztöne.",
    dd: "Pleuraerguss, epikardiales Fett, Pericarditis constrictiva",
    mehr: "Ursachen sind virale Perikarditis, Tumoren, Urämie, Tuberkulose, Hypothyreose, Herzoperationen und die Aortendissektion. Entscheidend ist die Geschwindigkeit: Schnell einlaufende 150 ml können tödlich sein, langsam entstandene zwei Liter werden toleriert. In der Echokardiographie kollabieren bei Tamponade rechter Vorhof und Ventrikel in der Diastole. Klinisch findet man Pulsus paradoxus, im EKG Niedervoltage und elektrischen Alternans. Die Therapie der Tamponade ist die sofortige Entlastungspunktion, bei Dissektion die Operation."
  },
  {
    id: "seashore-zeichen", fach: "Sonographie", loesung: "Seashore-Zeichen (normales Lungengleiten)",
    auch: ["Seashore-Zeichen", "Seashore Sign", "Lungengleiten", "Seashore", "Strandzeichen", "normale Lunge im M-Mode", "Meeresstrandzeichen"],
    befund: ["M-Mode der Lunge: oben waagrechte Linien wie Wellen", "Unter der Pleuralinie körniges Muster wie Sand"],
    merke: "Strand heißt: Lunge gleitet, hier kein Pneumothorax. Nur waagrechte Linien (Barcode-Zeichen) heißt: kein Gleiten.",
    dd: "Barcode-Zeichen bei Pneumothorax, fehlendes Gleiten bei einseitiger Intubation, Pleurodese",
    mehr: "Der M-Mode zeigt eine einzige Schalllinie über die Zeit. Die Brustwand bewegt sich nicht und zeichnet gerade Linien, die atmende Lunge erzeugt Rauschen. Ist Luft im Pleuraspalt, fehlt das Rauschen. Beweisend für einen Pneumothorax ist der Lungenpunkt, an dem Gleiten und Barcode im Atemrhythmus wechseln. In der Hand Geübter ist der Lungenschall im Liegen empfindlicher als das Röntgenbild. Bei diesem Patienten bestand zusätzlich eine Lungenfibrose mit B-Linien."
  },
  {
    id: "invagination", fach: "Sonographie", loesung: "Invagination",
    auch: ["Invagination", "Darminvagination", "Intussuszeption", "ileokolische Invagination", "Intussusception"],
    befund: ["Konzentrische Ringe aus Darmwand im Querschnitt", "Schießscheiben- oder Kokardenzeichen"],
    merke: "Säugling mit Koliken im Wechsel mit Apathie, dann himbeergeleeartiger Stuhl. Der blutige Stuhl ist ein Spätzeichen.",
    dd: "Gastroenteritis, Volvulus, Meckel-Divertikel, IgA-Vaskulitis",
    mehr: "Ein Darmabschnitt stülpt sich in den nächsten, meist das Ileum ins Zökum. Betroffen sind vor allem Kinder von 3 Monaten bis 3 Jahren, oft nach einem Virusinfekt mit geschwollenen Peyer-Plaques. Bei älteren Kindern und Erwachsenen sucht man eine führende Struktur wie Meckel-Divertikel, Polyp oder Tumor. Die Mesenterialgefäße werden eingeklemmt, es droht die Nekrose. Therapie bei stabilen Kindern ist die hydrostatische oder pneumatische Reposition, bei Peritonitis oder Perforation die Operation."
  },
  {
    id: "hodentorsion-sono", fach: "Sonographie", loesung: "Hodentorsion",
    auch: ["Hodentorsion", "Torsion des Hodens", "Samenstrangtorsion", "akutes Skrotum"],
    befund: ["Farbdoppler-Feld über dem Hoden ohne jedes Farbsignal", "Hodengewebe inhomogen"],
    merke: "Zeit ist Hoden: Innerhalb von 6 Stunden sind die Chancen gut, danach sinken sie steil. Bei klinischem Verdacht nicht auf den Schall warten.",
    dd: "Epididymitis, Hydatidentorsion, inkarzerierte Leistenhernie, Hodentrauma",
    mehr: "Der Hoden dreht sich um den Samenstrang, zuerst staut sich das venöse Blut, dann fehlt der arterielle Zufluss. Gipfel gibt es im ersten Lebensjahr und in der Pubertät. Typisch sind plötzlicher Schmerz, Übelkeit, Hodenhochstand und ein fehlender Kremasterreflex. Das Prehn-Zeichen ist unzuverlässig. Ein erhaltener Fluss schließt eine Teiltorsion nicht aus. Therapie ist die sofortige operative Freilegung mit Detorsion und Fixation beider Hoden."
  },
  {
    id: "epididymitis-sono", fach: "Sonographie", loesung: "Epididymitis",
    auch: ["Epididymitis", "Nebenhodenentzündung", "Epididymoorchitis", "akute Epididymitis"],
    befund: ["Oben: linker Nebenhoden mit massiv vermehrtem Blutfluss", "Unten: rechte Seite zum Vergleich mit normalem Fluss"],
    merke: "Torsion: kein Fluss. Epididymitis: viel zu viel Fluss.",
    dd: "Hodentorsion, Hydatidentorsion, Hodentumor, Orchitis bei Mumps",
    mehr: "Die Erreger steigen über Harnröhre und Samenleiter auf. Bei sexuell aktiven jüngeren Männern sind es vor allem Chlamydien und Gonokokken, bei älteren Darmkeime wie E. coli, oft bei Prostatavergrößerung. Der Schmerz beginnt langsamer als bei der Torsion und wird von Fieber oder Dysurie begleitet. Diagnostik: Urinstatus, Kultur und NAAT aus Erststrahlurin. Behandelt wird antibiotisch je nach Erreger, dazu Hochlagern, Kühlen und Schmerzmittel. Bei unklarem Befund wird freigelegt."
  },
  {
    id: "varikozele-sono", fach: "Sonographie", loesung: "Varikozele",
    auch: ["Varikozele", "Varicocele", "Krampfaderbruch", "Varicozele"],
    befund: ["Geschlängelte, echofreie Gefäße neben dem Hoden", "Im Farbdoppler kräftiges, wechselndes Flusssignal"],
    merke: "Fast immer links, weil die linke Hodenvene im rechten Winkel in die Nierenvene mündet. Neu und rechts oder im Liegen prall: Nierentumor ausschließen.",
    dd: "Hydrozele, Spermatozele, Leistenhernie, Epididymitis",
    mehr: "Der Plexus pampiniformis ist erweitert, tastbar wie ein Sack voller Würmer, und füllt sich beim Pressen im Stehen. Etwa 15 % aller Männer haben eine Varikozele, bei unfruchtbaren Männern sind es deutlich mehr. Vermutlich schadet die höhere Temperatur der Spermienbildung. Behandelt wird bei Schmerzen, bei auffälligem Spermiogramm mit Kinderwunsch und bei Jugendlichen mit zurückbleibendem Hodenwachstum. Zur Wahl stehen mikrochirurgische Ligatur, Laparoskopie und Sklerosierung oder Embolisation."
  },
  {
    id: "haematozele", fach: "Sonographie", loesung: "Hämatozele",
    auch: ["Hämatozele", "Haematozele", "Hämatocele", "Hodensackeinblutung", "Skrotalhämatom"],
    befund: ["Flüssigkeit im Skrotum mit vielen dicken Septen, wie ein Netz", "Innen kein Blutfluss, der Hoden liegt am Rand"],
    merke: "Hydrozele ist schwarz und leer. Septen und Binnenechos bedeuten Blut oder Eiter.",
    dd: "Pyozele, gekammerte Hydrozele, Hodentumor, Spermatozele",
    mehr: "Blut sammelt sich zwischen den Blättern der Tunica vaginalis, meist nach Trauma, Operation oder Punktion, seltener bei Tumor oder Gerinnungsstörung. Mit der Zeit bilden sich Fibrinsepten. Nach einem Trauma muss die Tunica albuginea vollständig beurteilbar sein, denn eine Hodenruptur wird rasch operiert. Kleine Hämatozelen heilen unter Kühlung und Schonung ab, große werden ausgeräumt. Ohne Trauma sollte ein Hodentumor ausgeschlossen werden."
  },
  {
    id: "hodenmikrolithiasis", fach: "Sonographie", loesung: "Testikuläre Mikrolithiasis",
    auch: ["Mikrolithiasis", "Hodenmikrolithiasis", "testikuläre Mikrolithiasis", "Mikrolithiasis testis", "Mikroverkalkungen des Hodens"],
    befund: ["Viele kleine, helle Punkte im ganzen Hoden", "Kein Schallschatten, Bild wie ein Sternenhimmel"],
    merke: "Sternenhimmel im Hoden: für sich allein harmlos. Mit Risikofaktoren wird daraus ein Warnzeichen.",
    dd: "Verkalkung nach Orchitis oder Trauma, ausgebrannter Hodentumor, Hodentuberkulose",
    mehr: "Es handelt sich um Kalkablagerungen in den Hodenkanälchen von 1 bis 3 mm. Meist sind sie ein Zufallsbefund. Mit Keimzelltumoren sind sie statistisch verknüpft, ein ursächlicher Zusammenhang ist aber nicht bewiesen. Ohne weitere Risikofaktoren reicht die Selbstuntersuchung. Risikofaktoren sind Hodenhochstand, früherer Hodentumor, familiäre Belastung, Unfruchtbarkeit und ein kleiner Hoden."
  },
  {
    id: "nierenzyste", fach: "Sonographie", loesung: "Einfache Nierenzyste",
    auch: ["Nierenzyste", "einfache Nierenzyste", "Bosniak I", "blande Nierenzyste", "Zyste der Niere"],
    befund: ["Runde, echofreie Raumforderung mit glatter Wand", "Schallverstärkung hinter der Zyste"],
    merke: "Drei Kriterien: echofrei, glatte dünne Wand, dorsale Schallverstärkung. Dann ist man fertig.",
    dd: "Zystisches Nierenzellkarzinom, Hydronephrose, Kelchdivertikel, polyzystische Nierenerkrankung",
    mehr: "Einfache Zysten nehmen mit dem Alter zu, ab 50 Jahren hat etwa jeder Dritte welche. Sie entstehen vermutlich aus erweiterten Tubuli und brauchen keine Kontrolle. Septen, Verkalkungen, dicke Wand oder solide Anteile passen nicht dazu. Dann folgt eine Bildgebung mit Kontrastmittel und die Einteilung nach Bosniak von I bis IV. Bosniak III und IV sind häufig bösartig. Behandelt wird eine einfache Zyste nur bei Schmerzen oder Abflussstörung."
  },
  {
    id: "angiomyolipom", fach: "Sonographie", loesung: "Angiomyolipom der Niere",
    auch: ["Angiomyolipom", "renales Angiomyolipom", "Nierenangiomyolipom", "AML der Niere"],
    befund: ["Sehr heller, homogener Herd am oberen Nierenpol", "Scharf begrenzt gegen das dunklere Parenchym"],
    merke: "So hell wie das Nierensinusfett: Angiomyolipom. Im CT beweist Fett im Tumor die Diagnose.",
    dd: "Echoreiches Nierenzellkarzinom, Lipom, Narbe nach Infarkt",
    mehr: "Der gutartige Tumor besteht aus Gefäßen, glatter Muskulatur und Fett. Meist tritt er einzeln bei Frauen mittleren Alters auf. Mehrere oder beidseitige Angiomyolipome sprechen für tuberöse Sklerose. Gefürchtet ist die Blutung ins Retroperitoneum (Wunderlich-Syndrom), das Risiko steigt ab etwa 4 cm und in der Schwangerschaft. Dann kommen Embolisation oder organerhaltende Operation infrage. Bei tuberöser Sklerose verkleinert Everolimus die Tumoren."
  },
  {
    id: "nierenzellkarzinom-sono", fach: "Sonographie", loesung: "Nierenzellkarzinom (Sonographie)",
    auch: ["Nierenzellkarzinom", "Nierentumor", "Nierenkarzinom", "RCC", "Nierenzell-Ca", "Hypernephrom", "solider Nierentumor"],
    befund: ["Solide Raumforderung in der Nierenrinde, vermessen zwischen den Kreuzen", "Echogenität ähnlich dem Parenchym, Kontur vorgewölbt"],
    merke: "Jede solide Raumforderung der Niere gilt bis zum Beweis des Gegenteils als Karzinom.",
    dd: "Angiomyolipom, Onkozytom, Columna Bertini, Metastase, komplizierte Zyste",
    mehr: "Über die Hälfte wird heute zufällig im Schall entdeckt. Die klassische Trias aus Flankenschmerz, Hämaturie und tastbarem Tumor ist selten und spät. Risikofaktoren sind Rauchen, Übergewicht, Bluthochdruck und Dialyse, bei jungen Menschen das Von-Hippel-Lindau-Syndrom. Es folgt das CT mit Kontrastmittel. Kleine Tumoren werden nierenerhaltend operiert, größere mit der Niere entfernt. Bei Metastasen kombiniert man Checkpoint-Inhibitoren untereinander oder mit Tyrosinkinasehemmern."
  },
  {
    id: "nierenstein-sono", fach: "Sonographie", loesung: "Nierenstein",
    auch: ["Nierenstein", "Nephrolithiasis", "Nierensteine", "Urolithiasis", "Nierenkelchstein", "Nierenbeckenstein"],
    befund: ["Heller Reflex zentral in der Niere", "Schwarzer Schallschatten dahinter, kein Harnstau"],
    merke: "Hell mit schwarzem Schweif. Unsicher? Farbdoppler zuschalten, das Twinkling-Artefakt flimmert hinter dem Stein bunt.",
    dd: "Gefäßverkalkung, Nephrokalzinose, Luft im Nierenbecken, Papillenverkalkung",
    mehr: "Etwa drei Viertel der Steine bestehen aus Kalziumoxalat, seltener aus Harnsäure, Struvit oder Zystin. Ein ruhender Stein im Kelch macht oft keine Beschwerden. Rutscht er in den Harnleiter, entsteht die Kolik mit wellenförmigem Schmerz und motorischer Unruhe. Bei Kolik ist das native Niedrigdosis-CT am genauesten. NSAR sind die Schmerzmittel der ersten Wahl. Zur Vorbeugung: so viel trinken, dass mehr als 2 bis 2,5 Liter Urin am Tag entstehen."
  },
  {
    id: "leberhaemangiom", fach: "Sonographie", loesung: "Leberhämangiom",
    auch: ["Leberhämangiom", "Hämangiom der Leber", "kavernöses Hämangiom", "Hämangiom"],
    befund: ["Kleiner, echoreicher Herd im Leberparenchym (Pfeil)", "Rund, homogen, ohne dunklen Randsaum"],
    merke: "Hell, rund, ohne Halo: Hämangiom. Dunkler Randsaum (Halo): Metastase, bis das Gegenteil bewiesen ist.",
    dd: "Metastase, hepatozelluläres Karzinom, fokale noduläre Hyperplasie, fokale Fettverteilungsstörung",
    mehr: "Es ist der häufigste gutartige Lebertumor, meist ein Zufallsbefund bei Frauen. Er besteht aus blutgefüllten Hohlräumen mit langsamem Fluss. Beweisend ist das Verhalten mit Kontrastmittel: Der Herd füllt sich vom Rand her noduliert zur Mitte (Irisblendenphänomen). Bei typischem Bild ohne Leberkrankheit oder Tumor in der Vorgeschichte reicht das. Eine Therapie ist nur bei Beschwerden nötig. Riesenhämangiome können selten Plättchen verbrauchen (Kasabach-Merritt-Phänomen)."
  },
  {
    id: "nackentransparenz", fach: "Sonographie", loesung: "Verdickte Nackentransparenz",
    auch: ["Nackentransparenz", "erhöhte Nackentransparenz", "Nackenfalte", "Nackenödem", "Trisomie 21", "Down-Syndrom", "NT-Messung", "dorsonuchales Ödem"],
    befund: ["Fetus mit 11 Wochen im Profil, breiter echofreier Spalt im Nacken (Messkreuze)", "Das Nasenbein fehlt"],
    merke: "Dicker Nacken plus fehlendes Nasenbein in der 11. bis 14. Woche: Hinweis auf Trisomie 21, aber kein Beweis.",
    dd: "Trisomie 18 oder 13, Turner-Syndrom mit zystischem Hygrom, Herzfehler, Normvariante",
    mehr: "Der flüssigkeitsgefüllte Raum unter der Nackenhaut wird bei einer Scheitel-Steiß-Länge von 45 bis 84 mm gemessen. Mit dem Alter der Mutter, PAPP-A und freiem Beta-hCG ergibt sich ein Risiko. Ab 3,5 mm steigt auch bei normalem Chromosomensatz das Risiko für Herzfehler, deshalb folgt ein genauer Ultraschall. Der Bluttest auf zellfreie DNA ist sehr treffsicher für Trisomie 21, bleibt aber ein Suchtest. Gesichert wird die Diagnose durch Chorionzottenbiopsie oder Amniozentese. Hier bestätigte die Biopsie die Trisomie 21."
  },
  {
    id: "endometriom", fach: "Sonographie", loesung: "Endometriom (Schokoladenzyste)",
    auch: ["Endometriom", "Schokoladenzyste", "Endometriosezyste", "Endometriose", "ovarielle Endometriose"],
    befund: ["Große Zyste am Eierstock mit feinen, gleichmäßigen Binnenechos", "Bild wie Milchglas"],
    merke: "Milchglaszyste plus zyklische Schmerzen: Endometriom. Schwarz und leer wäre eine einfache Zyste.",
    dd: "Hämorrhagische Zyste, Dermoidzyste, Tuboovarialabszess, Ovarialkarzinom",
    mehr: "Gebärmutterschleimhaut wächst außerhalb der Gebärmutter und blutet mit dem Zyklus. Im Eierstock entsteht eine Zyste mit altem, eingedicktem Blut. Leitsymptome sind Dysmenorrhö, Schmerzen beim Geschlechtsverkehr, beim Stuhlgang und unerfüllter Kinderwunsch. Bis zur Diagnose vergehen oft viele Jahre. Medikamentös stehen Gestagene wie Dienogest an erster Stelle. Bei der Operation wird die Zyste ausgeschält, das kostet aber Eizellreserve, deshalb wird vor Kinderwunsch genau abgewogen."
  },
  {
    id: "haemorrhagische-ovarialzyste", fach: "Sonographie", loesung: "Hämorrhagische Ovarialzyste",
    auch: ["hämorrhagische Zyste", "hämorrhagische Ovarialzyste", "eingeblutete Ovarialzyste", "eingeblutete Corpus-luteum-Zyste", "Corpus-luteum-Zyste", "Ovarialzyste"],
    befund: ["Zyste am Eierstock mit feinen Linien im Inneren", "Muster wie ein Spinnennetz"],
    merke: "Spinnennetz: frische Einblutung, verschwindet in 6 bis 12 Wochen. Milchglas: Endometriom, bleibt.",
    dd: "Endometriom, Dermoidzyste, Tuboovarialabszess, Ovarialkarzinom, Ovarialtorsion",
    mehr: "Meist blutet es nach dem Eisprung in den Gelbkörper. Die feinen Linien sind Fibrinfäden des gerinnenden Blutes, der Farbdoppler zeigt innen keinen Fluss. Viele sind Zufallsbefunde, andere verursachen plötzlichen einseitigen Unterbauchschmerz. Vor den Wechseljahren reicht eine Kontrolle nach einigen Wochen. Reißt die Zyste, kann eine relevante Blutung in den Bauch folgen, vor allem unter Antikoagulation. Ein Schwangerschaftstest gehört immer dazu."
  },
  {
    id: "dermoid-ovar", fach: "Sonographie", loesung: "Dermoidzyste des Ovars (reifes Teratom)",
    auch: ["Dermoidzyste", "Dermoid", "reifes Teratom", "reifes zystisches Teratom", "Teratom", "Ovarialteratom"],
    nicht: ["Epidermoid"],
    befund: ["Zyste mit feinen, parallelen hellen Linien (Haare im Talg)", "Ein heller Knoten in der Wand (Rokitansky-Knoten)"],
    merke: "Striche und Punkte in der Zyste sind Haare. Das reife Teratom enthält alles, was die Haut kennt.",
    dd: "Hämorrhagische Zyste, Endometriom, Ovarialkarzinom, Darmschlinge mit Stuhl",
    mehr: "Es ist der häufigste Keimzelltumor des Eierstocks und bei jungen Frauen der häufigste Ovarialtumor überhaupt. Er entsteht aus einer Eizelle und bildet Gewebe aller drei Keimblätter, vor allem Haut, Haare, Talg und Zähne. Etwa jeder zehnte ist beidseitig. Hauptkomplikation ist die Stieldrehung, selten sind Ruptur, Entartung oder eine Anti-NMDA-Rezeptor-Enzephalitis. Therapie ist das organerhaltende Ausschälen, kleine Befunde kann man beobachten."
  },
  {
    id: "uterusmyom", fach: "Sonographie", loesung: "Uterusmyom",
    auch: ["Myom", "Uterusmyom", "Leiomyom", "Myom des Uterus", "Gebärmuttermyom", "Uterus myomatosus"],
    befund: ["Große, runde, echoarme Raumforderung der Gebärmutter, vermessen", "Streifige Schatten und wirbelige Struktur"],
    merke: "Häufigster gutartiger Tumor der Frau. Wächst mit Östrogen, schrumpft nach den Wechseljahren.",
    dd: "Adenomyose, Leiomyosarkom, Ovarialtumor, Schwangerschaft",
    mehr: "Myome entstehen aus der glatten Muskulatur der Gebärmutter. Die Lage bestimmt die Beschwerden: Submuköse bluten stark, subseröse drücken auf Blase oder Darm. Wächst ein Myom nach der Menopause, muss ein Sarkom ausgeschlossen werden. Ohne Beschwerden ist keine Therapie nötig. Sonst helfen Hormonspirale, Gestagene oder GnRH-Antagonisten mit Hormonzusatz. Eingriffe sind Hysteroskopie, Myomentfernung, Embolisation, fokussierter Ultraschall oder Hysterektomie."
  },
  {
    id: "mammakarzinom-sono", fach: "Sonographie", loesung: "Mammakarzinom (Sonographie)",
    auch: ["Mammakarzinom", "Brustkrebs", "Mamma-Ca", "invasives Mammakarzinom", "duktales Mammakarzinom"],
    befund: ["Unscharf begrenzter, echoarmer Herd in der Brust", "Unregelmäßiger Rand, höher als breit wirkend"],
    merke: "Bösartig: echoarm, unscharf, vertikal ausgerichtet, Schallschatten. Gutartig: oval, glatt, quer liegend.",
    dd: "Fibroadenom, Zyste, Fettnekrose, Mastitis, Narbe",
    mehr: "Häufigster Krebs der Frau, etwa jede achte erkrankt. Der Befund wird nach BI-RADS eingeteilt, ab Kategorie 4 folgt die Stanzbiopsie. Danach bestimmen Östrogen- und Progesteronrezeptor, HER2 und Ki-67 die Therapie. Meist wird brusterhaltend operiert und bestrahlt, der Wächterlymphknoten wird geprüft. Dazu kommen je nach Typ endokrine Therapie, Chemotherapie, HER2-Antikörper oder Immuntherapie. Bei familiärer Häufung wird auf BRCA1 und BRCA2 getestet."
  },
  {
    id: "pleomorphes-adenom", fach: "Sonographie", loesung: "Pleomorphes Adenom der Parotis",
    auch: ["pleomorphes Adenom", "Parotistumor", "Speicheldrüsentumor", "pleomorphes Adenom der Parotis", "Parotisadenom"],
    befund: ["Echoarme, gelappte und scharf begrenzte Raumforderung in der Ohrspeicheldrüse", "Schallverstärkung dahinter"],
    merke: "80er-Regel: 80 % der Speicheldrüsentumoren sitzen in der Parotis, 80 % davon sind gutartig, 80 % davon pleomorphe Adenome.",
    dd: "Warthin-Tumor, Mukoepidermoidkarzinom, Lymphknoten, adenoidzystisches Karzinom",
    mehr: "Der Tumor wächst über Jahre schmerzlos vor dem Ohr. Er mischt epitheliale und bindegewebige Anteile. Schmerz, schnelles Wachstum und vor allem eine Fazialisparese sprechen für Malignität. Entartung ist möglich, das Risiko steigt mit den Jahren. Therapie ist die Parotidektomie mit Schonung des N. facialis. Ausschälen genügt nicht, weil kleine Ausläufer durch die Pseudokapsel wachsen und Rezidive bilden. Nach der Operation kann das Frey-Syndrom mit Schwitzen beim Essen auftreten."
  },
  {
    id: "medullaeres-sd-karzinom", fach: "Sonographie", loesung: "Medulläres Schilddrüsenkarzinom",
    auch: ["medulläres Schilddrüsenkarzinom", "Schilddrüsenkarzinom", "C-Zell-Karzinom", "MTC", "Schilddrüsenkrebs", "medulläres SD-Karzinom"],
    nicht: ["papillär", "follikulär", "anaplastisch"],
    befund: ["Echoarmer, vermessener Knoten in der Schilddrüse", "Helle, punktförmige Verkalkungen (Pfeile)"],
    merke: "Echoarm, Mikrokalk, unscharfer Rand, höher als breit: punktieren. Calcitonin deckt die medulläre Form auf.",
    dd: "Papilläres Schilddrüsenkarzinom, regressiver Knoten, Schilddrüsenmetastase",
    mehr: "Der Tumor geht von den calcitoninbildenden C-Zellen aus und speichert kein Jod. Etwa ein Viertel ist erblich, dann liegt eine RET-Mutation vor. Bei MEN 2 kommt ein Phäochromozytom hinzu, das vor jeder Operation ausgeschlossen werden muss. Histologisch findet man Amyloid. Therapie ist die Thyreoidektomie mit Ausräumung der zentralen Lymphknoten. Tumormarker sind Calcitonin und CEA. Bei Metastasen wirken RET-Hemmer wie Selpercatinib. Trägern der Mutation wird die Schilddrüse vorbeugend entfernt."
  },

  // ---------------------------------------------------------- Neuroradiologie
  {
    id: "intrazerebrale-blutung", fach: "Neuroradiologie", loesung: "Intrazerebrale Blutung",
    auch: ["intrazerebrale Blutung", "ICB", "Hirnblutung", "Stammganglienblutung", "hämorrhagischer Schlaganfall", "Basalganglienblutung", "hypertensive Massenblutung"],
    befund: ["Große helle (hyperdense) Raumforderung in der rechten Hemisphäre", "Dunkler Ödemsaum ringsum, das Ventrikelsystem ist verdrängt"],
    merke: "Klinisch sind Blutung und Infarkt nicht sicher zu unterscheiden. Deshalb erst das CT, dann die Lyse.",
    dd: "Hirninfarkt mit Einblutung, Tumorblutung, Subduralhämatom, Sinusvenenthrombose",
    mehr: "Häufigste Ursache ist der langjährige Bluthochdruck, typische Orte sind Stammganglien, Thalamus, Pons und Kleinhirn. Lobäre Blutungen bei älteren Menschen sprechen für eine zerebrale Amyloidangiopathie. In den ersten Stunden wächst das Hämatom oft weiter. Deshalb senkt man den Blutdruck früh und hebt eine Antikoagulation auf: PPSB und Vitamin K bei Vitamin-K-Antagonisten, Idarucizumab bei Dabigatran. Große Kleinhirnblutungen werden operiert, weil sie den Hirnstamm bedrängen."
  },
  {
    id: "multiple-sklerose", fach: "Neuroradiologie", loesung: "Multiple Sklerose",
    auch: ["Multiple Sklerose", "MS", "Encephalomyelitis disseminata", "Enzephalomyelitis disseminata", "ED"],
    befund: ["T2-MRT mit kleinen hellen Herden in der weißen Substanz", "Ein Herd ist mit dem Pfeil markiert, weitere liegen auf der Gegenseite"],
    merke: "Räumlich und zeitlich verstreut: verschiedene Orte, verschiedene Zeitpunkte.",
    dd: "Mikroangiopathie, NMOSD, MOGAD, ADEM, Neuroborreliose, Migräneherde",
    mehr: "Autoimmune Entzündung mit Verlust der Markscheiden, meist bei Frauen zwischen 20 und 40 Jahren. Typische Orte sind periventrikulär (Dawson-Finger), kortexnah, infratentoriell und im Rückenmark. Häufige erste Symptome sind Sehnerventzündung, Gefühlsstörungen und das Lhermitte-Zeichen. Im Liquor finden sich oligoklonale Banden. Schübe behandelt man mit hoch dosiertem Methylprednisolon. Langfristig wird je nach Aktivität immunmodulierend behandelt, bei aktivem Verlauf früh mit starken Mitteln wie Anti-CD20-Antikörpern."
  },
  {
    id: "meningeom", fach: "Neuroradiologie", loesung: "Meningeom",
    auch: ["Meningeom", "Meningiom", "Falxmeningeom", "Konvexitätsmeningeom"],
    befund: ["Große, glatt begrenzte Raumforderung am Stirnhirn", "Breitbasiger Kontakt zu den Hirnhäuten, das Gehirn wird verdrängt statt durchwachsen"],
    merke: "Breite Basis an der Dura, kräftige gleichmäßige Kontrastaufnahme, Dural Tail.",
    dd: "Durametastase, Glioblastom, Hämangioperizytom, Lymphom",
    mehr: "Meningeome sind die häufigsten primären intrakraniellen Tumoren. Sie gehen von Deckzellen der Arachnoidea aus und treffen vor allem ältere Frauen, viele besitzen Progesteronrezeptoren. Risikofaktoren sind Bestrahlung, NF2 und die Langzeiteinnahme bestimmter Gestagene. Etwa 80 % entsprechen WHO-Grad 1. Histologisch findet man Zwiebelschalen und Psammomkörper. Kleine, stumme Tumoren kontrolliert man, wachsende oder symptomatische werden operiert, bei ungünstiger Lage bestrahlt."
  },
  {
    id: "vestibularisschwannom", fach: "Neuroradiologie", loesung: "Vestibularisschwannom (Akustikusneurinom)",
    auch: ["Akustikusneurinom", "Vestibularisschwannom", "Kleinhirnbrückenwinkeltumor", "Schwannom", "Neurinom"],
    befund: ["Kräftig kontrastaufnehmende Raumforderung im Kleinhirnbrückenwinkel", "Ausläufer in den inneren Gehörgang, Form wie eine Eistüte"],
    merke: "Einseitiger Hörverlust oder Tinnitus: MRT. Beidseitig: Neurofibromatose Typ 2.",
    dd: "Meningeom des Kleinhirnbrückenwinkels, Epidermoid, Metastase, Glomustumor",
    mehr: "Der gutartige Tumor entsteht aus Schwann-Zellen des N. vestibularis. Zuerst leidet das Hören, vor allem im Hochtonbereich mit schlechtem Sprachverstehen, Schwindel ist überraschend selten. Große Tumoren drücken auf Trigeminus, Fazialis und Hirnstamm. Diagnostisch wertvoll sind Audiometrie, AEP und das MRT mit Kontrastmittel. Kleine Tumoren wachsen oft kaum und werden kontrolliert. Sonst stehen Radiochirurgie und Operation zur Wahl. Bei NF2 kann Bevacizumab helfen."
  },
  {
    id: "normaldruckhydrozephalus", fach: "Neuroradiologie", loesung: "Normaldruckhydrozephalus",
    auch: ["Normaldruckhydrozephalus", "NPH", "Hakim-Syndrom", "Hydrocephalus communicans", "Hydrozephalus", "Hydrocephalus malresorptivus"],
    befund: ["Erweiterte Seitenventrikel im CT", "Pfeile: Breite der Vorderhörner im Verhältnis zur größten Schädelinnenweite (Evans-Index)"],
    merke: "Hakim-Trias: wet, wobbly, wacky, also Inkontinenz, Gangstörung, Demenz. Der Gang bessert sich am besten.",
    dd: "Hirnatrophie, Alzheimer-Demenz, Parkinson-Syndrom, vaskuläre Demenz",
    mehr: "Die Hirnwasserräume sind weit, der Liquordruck ist bei Einzelmessung aber normal. Ein Evans-Index über 0,3 belegt die Erweiterung. Für die Diagnose sprechen enge Furchen am Scheitel bei weiten Sylvischen Fissuren. Der Gang ist kleinschrittig, breitbasig und wie am Boden festgeklebt. Bessert er sich nach Ablassen von 30 bis 50 ml Liquor (Tap-Test), profitiert der Patient wahrscheinlich von einem ventrikuloperitonealen Shunt. So wird eine der wenigen behandelbaren Demenzen erkannt."
  },
  {
    id: "hirnmetastase", fach: "Neuroradiologie", loesung: "Hirnmetastase",
    auch: ["Hirnmetastase", "Hirnmetastasen", "zerebrale Metastase", "Metastase", "Hirnfilia"],
    befund: ["Ringförmig kontrastaufnehmende Raumforderung nahe der Mark-Rinden-Grenze", "T1-Aufnahme nach Kontrastmittel, hier bei Bronchialkarzinom"],
    merke: "Häufigste Hirntumoren überhaupt. Quellen: Lunge, Mamma, Melanom, Niere, Darm.",
    dd: "Glioblastom, Hirnabszess, zerebrales Lymphom, Radionekrose",
    mehr: "Tumorzellen bleiben an der Grenze zwischen Rinde und Mark hängen, wo die Gefäße enger werden. Typisch sind mehrere Herde mit viel Ödem im Verhältnis zur Größe. Symptome sind Kopfschmerz, epileptische Anfälle und Lähmungen. Melanom, Nierenzell- und Chorionkarzinom bluten gern ein. Dexamethason lindert das Ödem rasch. Einzelne Herde werden operiert oder stereotaktisch bestrahlt. Eine gezielte Systemtherapie, etwa gegen EGFR oder ALK, wirkt auch im Gehirn. Die Ganzhirnbestrahlung ist seltener geworden."
  },
  {
    id: "hirnabszess", fach: "Neuroradiologie", loesung: "Hirnabszess",
    auch: ["Hirnabszess", "Hirnabszeß", "intrazerebraler Abszess", "zerebraler Abszess"],
    befund: ["Kleine, glatt begrenzte Läsion mit ringförmiger Kontrastaufnahme", "Sie liegt neben einem Ventrikelkatheter, die Ventrikel sind erweitert"],
    merke: "Ring im MRT: Abszess, Metastase oder Glioblastom. Leuchtet der Inhalt in der Diffusionswichtung, ist es Eiter.",
    dd: "Glioblastom, Hirnmetastase, Toxoplasmose, Lymphom, Neurozystizerkose",
    mehr: "Erreger gelangen aus Nebenhöhlen, Ohr oder Zähnen, über das Blut oder durch Operation und Trauma ins Gehirn. Häufig sind Streptokokken, Anaerobier und Staphylokokken, bei Immunschwäche Toxoplasmen, Nokardien und Pilze. Die Trias aus Kopfschmerz, Fieber und Herdzeichen ist oft unvollständig. Eine Lumbalpunktion ist wegen der Raumforderung riskant und bringt wenig. Therapie ist die Aspiration oder Exzision plus Antibiotika über Wochen. Dieser Abszess entstand an einem Ventrikelkatheter."
  },
  {
    id: "herpesenzephalitis", fach: "Neuroradiologie", loesung: "Herpes-simplex-Enzephalitis",
    auch: ["Herpesenzephalitis", "HSV-Enzephalitis", "Herpes-simplex-Enzephalitis", "Herpes-Enzephalitis", "Herpes simplex Enzephalitis"],
    befund: ["T2-MRT koronar: helle, geschwollene Schläfenlappen", "Hippocampus und Inselrinde sind mitbetroffen"],
    merke: "Fieber, Wesensänderung, Sprachstörung, Anfall: sofort Aciclovir, noch vor dem Ergebnis.",
    dd: "Limbische Enzephalitis, Hirninfarkt, Gliom, Status epilepticus",
    mehr: "Fast immer ist HSV-1 die Ursache, das Virus wandert vermutlich über Riech- oder Trigeminusnerv in den Temporallappen. Im Liquor findet man Lymphozyten und oft Erythrozyten, die PCR beweist die Diagnose. In den ersten Tagen kann sie falsch negativ sein. Unbehandelt sterben etwa 70 %, mit Aciclovir 10 bis 20 %. Bei Rückfall nach Wochen denkt man an eine Autoimmunenzephalitis mit NMDA-Rezeptor-Antikörpern. Aciclovir braucht Flüssigkeit und Dosisanpassung an die Nierenfunktion."
  },
  {
    id: "sinusvenenthrombose", fach: "Neuroradiologie", loesung: "Sinusvenenthrombose",
    auch: ["Sinusvenenthrombose", "SVT", "Hirnvenenthrombose", "Sinusthrombose", "zerebrale Venenthrombose", "Hirnsinusthrombose"],
    befund: ["Kontrastmittel-CT: Aussparung im Sinus transversus (Pfeil), rechts stärker als links", "Kontrastmittel umspült das Gerinnsel"],
    merke: "Junge Frau, Pille oder Wochenbett, neuer Kopfschmerz, Anfall: an die Hirnvenen denken.",
    dd: "Migräne, Subarachnoidalblutung, Hirninfarkt, idiopathische intrakranielle Hypertension",
    mehr: "Ein Thrombus verlegt den venösen Abfluss, der Hirndruck steigt, es entstehen Stauungsinfarkte und Stauungsblutungen, die keinem Arteriengebiet folgen. Risikofaktoren sind Östrogene, Schwangerschaft, Wochenbett, Thrombophilie, Tumoren und Infektionen im Kopfbereich. Das Delta-Zeichen zeigt die Aussparung im Confluens. Nachgewiesen wird die Thrombose mit CT- oder MR-Venographie. Trotz Einblutung gibt man Heparin, danach orale Antikoagulation über Monate. Eine seltene Form mit niedrigen Plättchen trat nach Vektorimpfstoffen auf."
  },
  {
    id: "pres", fach: "Neuroradiologie", loesung: "Posteriores reversibles Enzephalopathiesyndrom (PRES)",
    auch: ["PRES", "posteriores reversibles Enzephalopathiesyndrom", "posteriores reversibles Leukenzephalopathie-Syndrom", "hypertensive Enzephalopathie", "posteriore reversible Enzephalopathie"],
    befund: ["T2-MRT: helle, unscharfe Areale beidseits okzipital", "Mark und Rinde sind symmetrisch betroffen"],
    merke: "Kopfschmerz, Sehstörung, Anfall bei hohem Blutdruck, dazu helle Hinterhauptslappen: PRES.",
    dd: "Basilarisembolie mit Posteriorinfarkt, Sinusvenenthrombose, PML, Hypoglykämie",
    mehr: "Der Blutdruck übersteigt die Autoregulation oder das Endothel ist geschädigt, dadurch entsteht ein vasogenes Ödem. Hinten ist die sympathische Gegenregulation schwächer, deshalb trifft es die Okzipitallappen. Auslöser sind hypertensive Krise, Eklampsie, Ciclosporin, Tacrolimus, Nierenversagen und Sepsis. Therapie: Blutdruck kontrolliert senken, Auslöser absetzen, Anfälle behandeln, bei Eklampsie Magnesium geben. Die Veränderungen bilden sich meist zurück, bei Blutung oder später Behandlung bleiben Schäden."
  },
  {
    id: "creutzfeldt-jakob", fach: "Neuroradiologie", loesung: "Creutzfeldt-Jakob-Krankheit",
    auch: ["Creutzfeldt-Jakob", "CJK", "Creutzfeldt-Jakob-Erkrankung", "Prionenerkrankung", "CJD", "spongiforme Enzephalopathie"],
    befund: ["A und B: helle Stammganglien, in der Diffusionswichtung noch deutlicher", "C: girlandenförmig helle Hirnrinde, D: helles Pulvinar bei der Variante"],
    merke: "Demenz in Wochen statt Jahren plus Myoklonien. Im MRT leuchten Rinde und Stammganglien.",
    dd: "Autoimmunenzephalitis, Hashimoto-Enzephalopathie, Alzheimer-Demenz, Hypoxieschaden",
    mehr: "Fehlgefaltetes Prionprotein (PrPSc) zwingt gesundem Protein seine Form auf. Etwa 85 % der Fälle treten sporadisch auf, meist um das 65. Lebensjahr. Seltener sind erbliche, übertragene und die an BSE gebundene Variante mit dem Pulvinarzeichen. Das EEG zeigt periodische triphasische Komplexe, der RT-QuIC-Test im Liquor ist hoch spezifisch. Eine Therapie gibt es nicht, der Tod tritt meist innerhalb eines Jahres ein. Prionen widerstehen üblicher Sterilisation, der Verdacht ist meldepflichtig."
  },
  {
    id: "pontine-myelinolyse", fach: "Neuroradiologie", loesung: "Osmotisches Demyelinisierungssyndrom (zentrale pontine Myelinolyse)",
    auch: ["zentrale pontine Myelinolyse", "pontine Myelinolyse", "osmotisches Demyelinisierungssyndrom", "CPM", "osmotische Demyelinisierung"],
    befund: ["T2-MRT: helle Zone mitten im Pons", "Der Rand des Pons bleibt ausgespart"],
    merke: "Natrium zu schnell angehoben, Tage später Tetraparese und Sprechstörung. From low to high, your pons will die.",
    dd: "Basilarisinfarkt, Hirnstammgliom, Multiple Sklerose, Hirnstammenzephalitis",
    mehr: "Bei chronischer Hyponatriämie geben Hirnzellen osmotisch wirksame Stoffe ab. Steigt das Natrium zu rasch, verlieren sie Wasser und die Oligodendrozyten gehen zugrunde. Gefährdet sind Menschen mit Alkoholabhängigkeit, Mangelernährung, Lebererkrankung oder Hypokaliämie. Symptome kommen erst nach 2 bis 7 Tagen: Tetraparese, Dysarthrie, Schluckstörung bis zum Locked-in-Syndrom. Vorbeugung: höchstens etwa 8 mmol/l Anstieg in 24 Stunden bei Risikopatienten. Dieser Patient kam mit einem Natrium von 101 mmol/l."
  },
  {
    id: "chorea-huntington", fach: "Neuroradiologie", loesung: "Chorea Huntington",
    auch: ["Chorea Huntington", "Huntington", "Huntington-Krankheit", "Chorea major", "Veitstanz"],
    befund: ["Koronares MRT: stark verschmälerter Nucleus caudatus", "Die Vorderhörner sind dadurch kastenförmig erweitert"],
    merke: "Kaudatusatrophie macht Boxcar-Ventrikel. CAG-Repeats ab 40: die Krankheit bricht sicher aus.",
    dd: "Morbus Wilson, tardive Dyskinesie, benigne hereditäre Chorea, Neuroakanthozytose, Chorea Sydenham",
    mehr: "Autosomal-dominant erbliche Verlängerung von CAG-Tripletts im Huntingtin-Gen auf Chromosom 4. Je länger, desto früher der Beginn, bei Vererbung über den Vater nimmt die Länge oft zu (Antizipation). Meist beginnt sie um das 40. Lebensjahr mit Wesensänderung, Depression und dann Chorea, später folgen Demenz und Schluckstörung. Vor einem prädiktiven Gentest ist eine genetische Beratung vorgeschrieben. Tetrabenazin oder Tiaprid lindern die Bewegungen. Eine Therapie gegen die Ursache ist noch nicht etabliert."
  },
  {
    id: "multisystematrophie", fach: "Neuroradiologie", loesung: "Multisystematrophie (Hot-Cross-Bun-Zeichen)",
    auch: ["Multisystematrophie", "MSA", "Hot-Cross-Bun-Zeichen", "Hot Cross Bun Sign", "MSA-C", "Shy-Drager-Syndrom", "Semmelzeichen"],
    befund: ["T2-MRT: helles Kreuz im Pons", "Kleinhirn und Brücke sind verschmälert"],
    merke: "Kreuz im Pons wie auf dem englischen Osterbrötchen: MSA. Dazu frühe Blutdruckabfälle, Inkontinenz und erektile Dysfunktion.",
    dd: "Morbus Parkinson, progressive supranukleäre Blickparese, spinozerebelläre Ataxie",
    mehr: "Atypisches Parkinson-Syndrom durch Alpha-Synuclein in Oligodendrozyten. Beim Typ MSA-P steht der Parkinsonismus im Vordergrund, bei MSA-C die Kleinhirnataxie. Das Kreuz entsteht, weil die pontozerebellären Querfasern untergehen und die Pyramidenbahn bleibt. L-Dopa hilft kaum oder nur kurz. Warnzeichen sind eine ausgeprägte orthostatische Hypotonie, nächtlicher Stridor und ein rascher Verlauf. Die Therapie bleibt symptomatisch, im Mittel überleben Betroffene 6 bis 10 Jahre."
  },
  {
    id: "psp", fach: "Neuroradiologie", loesung: "Progressive supranukleäre Blickparese (Pinguinzeichen)",
    auch: ["progressive supranukleäre Blickparese", "PSP", "Steele-Richardson-Olszewski-Syndrom", "Pinguinzeichen", "Kolibrizeichen", "Hummingbird sign", "Mickey-Mouse-Zeichen"],
    befund: ["Sagittales MRT: das Mittelhirn ist verschmälert, seine Oberkante flach oder eingedellt", "Der Pons wirkt daneben dick, zusammen ergibt das einen Pinguin oder Kolibri"],
    merke: "Frühe Stürze nach hinten plus Blicklähmung nach unten: PSP.",
    dd: "Morbus Parkinson, Multisystematrophie, kortikobasales Syndrom, Normaldruckhydrozephalus",
    mehr: "Tauopathie mit Untergang von Mittelhirn und Stammganglien, meist ab dem 60. Lebensjahr. Zuerst werden die vertikalen Sakkaden langsamer, dann fällt der Blick nach unten aus. Beim Puppenkopfmanöver bewegen sich die Augen, die Störung liegt also oberhalb der Kerne. Dazu kommen achsenbetonte Steifigkeit, erstaunter Blick, Schluckstörung und ein frontales Verhalten. L-Dopa wirkt schlecht. Behandelt wird mit Physiotherapie, Logopädie und Sturzvorsorge."
  },
  {
    id: "tuberoese-sklerose-mrt", fach: "Neuroradiologie", loesung: "Tuberöse Sklerose",
    auch: ["tuberöse Sklerose", "Bourneville-Pringle", "tuberöse Hirnsklerose", "TSC", "Morbus Pringle", "Morbus Bourneville-Pringle"],
    befund: ["T2-MRT eines Einjährigen mit hellen Flecken unter der Rinde (Tubera)", "Kleine Knötchen an der Wand der Seitenventrikel"],
    merke: "Vogt-Trias: Epilepsie, Entwicklungsstörung, faziale Angiofibrome. Nur etwa ein Drittel zeigt alle drei.",
    dd: "Neurofibromatose Typ 1, fokale kortikale Dysplasie, pränatale CMV-Infektion",
    mehr: "Mutation in TSC1 (Hamartin) oder TSC2 (Tuberin), dadurch ist der mTOR-Signalweg enthemmt und überall entstehen Hamartome. Im Säuglingsalter fallen BNS-Krämpfe auf, sie sprechen auf Vigabatrin an. Weitere Befunde sind weiße Flecken (Ash Leaf), Rhabdomyome im Herzen, Angiomyolipome der Niere und LAM der Lunge. Ein subependymales Riesenzellastrozytom kann das Foramen Monroi verlegen. Everolimus hemmt mTOR und verkleinert diese Tumoren."
  },
  {
    id: "kraniopharyngeom", fach: "Neuroradiologie", loesung: "Kraniopharyngeom",
    auch: ["Kraniopharyngeom", "Craniopharyngeom", "Kraniopharyngiom", "Rathke-Tumor"],
    befund: ["Natives CT: grob verkalkte Raumforderung über der Sella (Pfeil)", "Erweiterte Ventrikel durch Liquorstau"],
    merke: "Kind mit verkalktem Tumor über der Sella: Kraniopharyngeom. Motoröl im Zysteninhalt.",
    dd: "Hypophysenadenom, Meningeom, Rathke-Zyste, Keimzelltumor, Aneurysma",
    mehr: "Gutartiger Tumor aus Resten der Rathke-Tasche, mit Gipfeln im Kindesalter und zwischen 50 und 75 Jahren. Er drückt auf Chiasma, Hypophyse und Hypothalamus. Folgen sind bitemporale Hemianopsie, Kleinwuchs, Diabetes insipidus und Kopfschmerz. Beim Kind überwiegt der adamantinomatöse Typ mit Kalk und Zysten, beim Erwachsenen der papilläre mit BRAF-V600E-Mutation. Therapie: Operation, bei Resten Bestrahlung. Nach radikaler Entfernung droht hypothalamisches Übergewicht."
  },
  {
    id: "arachnoidalzyste", fach: "Neuroradiologie", loesung: "Arachnoidalzyste",
    auch: ["Arachnoidalzyste", "Arachnoidzyste", "Arachnoidalzyste der Fossa Sylvii"],
    befund: ["Glatt begrenzte Raumforderung am Schläfenlappen (Pfeil)", "Dichte wie Liquor, kein Ödem"],
    merke: "Verhält sich in jeder Aufnahme wie Liquor. Das Epidermoid leuchtet dagegen in der Diffusionswichtung.",
    dd: "Epidermoid, chronisches Subduralhämatom, Hygrom, alte Infarkthöhle",
    mehr: "Angeborene Aussackung der Arachnoidea mit Liquor, am häufigsten in der mittleren Schädelgrube. Meist ist sie ein Zufallsbefund ohne Krankheitswert, der angrenzende Knochen kann ausgedünnt sein. Selten verursacht sie Kopfschmerz, Anfälle oder einen Hydrozephalus. Nach einem Trauma kann sie einreißen oder in den Subduralraum bluten. Nur bei eindeutig zugehörigen Beschwerden wird sie gefenstert oder drainiert."
  },
  {
    id: "dandy-walker", fach: "Neuroradiologie", loesung: "Dandy-Walker-Malformation",
    auch: ["Dandy-Walker", "Dandy-Walker-Malformation", "Dandy-Walker-Syndrom", "Dandy-Walker-Variante", "Dandy Walker Zyste"],
    befund: ["Sagittales T2-MRT: große Liquorzyste in der hinteren Schädelgrube", "Kleinhirnwurm und Brücke sind unterentwickelt"],
    merke: "Kleiner Wurm, großer vierter Ventrikel, weite hintere Schädelgrube.",
    dd: "Mega Cisterna magna, Arachnoidalzyste, Blake-Pouch-Zyste, Joubert-Syndrom",
    mehr: "Fehlbildung aus Hypoplasie des Vermis, zystischer Erweiterung des vierten Ventrikels und vergrößerter hinterer Schädelgrube. Oft fällt sie im Pränatalschall oder durch einen Hydrozephalus im ersten Lebensjahr auf. Balkenmangel und Fehlbildungen anderer Organe kommen häufig dazu, ebenso Chromosomenstörungen. Die Entwicklung reicht von normal bis schwer beeinträchtigt und hängt vor allem von den Begleitfehlbildungen ab. Der Hydrozephalus wird mit Shunt oder Ventrikulostomie behandelt."
  },
  {
    id: "chiari-malformation", fach: "Neuroradiologie", loesung: "Chiari-Malformation Typ I",
    auch: ["Chiari-Malformation", "Arnold-Chiari", "Chiari I", "Arnold-Chiari-Malformation", "Chiari-Malformation Typ 1", "Chiari"],
    befund: ["Sagittales MRT: die Kleinhirntonsillen reichen ins Foramen magnum (Pfeil)", "Spitz ausgezogene Form statt runder Tonsillen"],
    merke: "Tonsillen ab 5 mm unter dem Foramen magnum. Kopfschmerz im Nacken beim Husten und Pressen.",
    dd: "Liquorunterdruck nach Lumbalpunktion, Hirndruck mit Einklemmung, Normvariante",
    mehr: "Die hintere Schädelgrube ist zu klein, deshalb treten die Tonsillen tiefer. Beschwerden beginnen oft erst im Erwachsenenalter: Hinterkopfschmerz bei Husten, Schwindel, Schluckstörung und Downbeat-Nystagmus. Bei vielen entwickelt sich eine Syringomyelie, darum gehört das Halsmark ins MRT. Typ II ist mit Meningomyelozele und Hydrozephalus verbunden. Bei deutlichen Beschwerden oder Syrinx wird das Foramen magnum operativ erweitert."
  },
  {
    id: "syringomyelie", fach: "Neuroradiologie", loesung: "Syringomyelie",
    auch: ["Syringomyelie", "Syrinx", "Hydromyelie", "Syringohydromyelie"],
    befund: ["Sagittales MRT der Halswirbelsäule in Falschfarben", "Längliche, flüssigkeitsgefüllte Höhle im Halsmark"],
    merke: "Schmerz und Temperatur weg, Berührung erhalten, verteilt wie ein Umhang. Verbrennungen ohne Schmerz an den Händen.",
    dd: "Intramedullärer Tumor, Multiple Sklerose, Myelitis, zervikale Myelopathie",
    mehr: "Die Höhle wächst von der Mitte des Rückenmarks nach außen. Zuerst trifft sie die kreuzenden Fasern des Tractus spinothalamicus, daher die dissoziierte Empfindungsstörung. Später folgen Muskelschwund der Hände, schlaffe Lähmung der Arme und Spastik der Beine, dazu eventuell ein Horner-Syndrom. Häufigste Ursache ist die Chiari-Malformation, seltener Trauma, Tumor oder Arachnoiditis. Behandelt wird die Ursache, also meist die Enge am Foramen magnum. Schmerzlose Verletzungen und Gelenkzerstörung brauchen Aufmerksamkeit."
  },
  {
    id: "bandscheibenvorfall", fach: "Neuroradiologie", loesung: "Lumbaler Bandscheibenvorfall",
    auch: ["Bandscheibenvorfall", "Diskusprolaps", "Bandscheibenprolaps", "lumbaler Bandscheibenvorfall", "Discusprolaps", "Nucleus-pulposus-Prolaps", "NPP"],
    befund: ["Sagittales T2-MRT: Bandscheiben L4/L5 und L5/S1 dunkel und nach hinten vorgewölbt", "Das Bandscheibenmaterial engt den Spinalkanal ein (Kreise)"],
    merke: "L5: Fußheber und Großzehenheber schwach. S1: Achillessehnenreflex fehlt, Zehenstand geht nicht.",
    dd: "Spinalkanalstenose, Facettensyndrom, Spondylodiszitis, Wirbelkörpermetastase",
    mehr: "Der Gallertkern tritt durch einen Riss im Faserring, meist bei L4/L5 oder L5/S1, und drückt auf die tiefere Wurzel. Bildgebung ist nur bei Warnzeichen, Lähmung oder anhaltenden Beschwerden nötig, denn viele Gesunde haben Vorfälle. Etwa 80 bis 90 % bessern sich ohne Operation mit Bewegung und Schmerzmitteln. Notfall ist das Kaudasyndrom mit Reithosenanästhesie, Blasen- und Mastdarmstörung: sofort MRT und Operation. Auch eine rasch zunehmende Lähmung wird operiert."
  },
  {
    id: "vena-galeni-malformation", fach: "Neuroradiologie", loesung: "Vena-Galeni-Malformation",
    auch: ["Vena-Galeni-Malformation", "Vena-Galeni-Aneurysma", "Galen-Malformation", "Vena Galeni Aneurysma", "VGAM"],
    befund: ["CT-Angiographie: riesig erweitertes, kontrastiertes Gefäß in der Mittellinie", "Es läuft nach hinten in den Sinus aus"],
    merke: "Neugeborenes mit Herzinsuffizienz ohne Herzfehler: am Schädel auskultieren.",
    dd: "Arteriovenöse Malformation, Arachnoidalzyste, durale Fistel",
    mehr: "Arterien münden ohne Kapillarbett direkt in eine embryonale Mittelvene, die nicht zurückgebildet wurde. Das große Kurzschlussvolumen überlastet das Herz des Neugeborenen. Später fallen Hydrozephalus, großer Kopf, Strömungsgeräusch und Entwicklungsverzögerung auf. Der Pränatalschall zeigt im Farbdoppler ein turbulentes Gefäß in der Mitte. Behandelt wird durch Embolisation über Katheter, wenn möglich erst nach einigen Monaten, bei schwerer Herzinsuffizienz früher."
  },
  {
    id: "acom-aneurysma", fach: "Neuroradiologie", loesung: "Intrakranielles Aneurysma (A. communicans anterior)",
    auch: ["Hirnaneurysma", "Hirnarterienaneurysma", "intrakranielles Aneurysma", "Aneurysma der Arteria communicans anterior", "Acom-Aneurysma", "zerebrales Aneurysma", "Aneurysma"],
    befund: ["Gefäßdarstellung der vorderen Hirnarterien (A1 und A2 beschriftet)", "Kleine Aussackung am Übergang, 2,6 mm groß"],
    merke: "Häufigster Ort ist die A. communicans anterior. Aneurysma der A. communicans posterior: Okulomotoriusparese mit weiter Pupille.",
    dd: "Gefäßschlinge, Infundibulum, arteriovenöse Malformation",
    mehr: "Sackförmige Aneurysmen sitzen an Teilungsstellen des Circulus Willisi, wo der Wand die Media fehlt. Etwa 3 % der Erwachsenen haben eines, die meisten platzen nie. Risikofaktoren sind Rauchen, Bluthochdruck, Familiengeschichte und polyzystische Nierenerkrankung. Reißt es, entsteht die Subarachnoidalblutung mit Vernichtungskopfschmerz. Ob man ein zufällig gefundenes Aneurysma behandelt, hängt von Größe, Lage, Form und Alter ab, der PHASES-Score hilft. Zur Wahl stehen Coiling, Flussumleiter und Clipping."
  },
  {
    id: "ependymom", fach: "Neuroradiologie", loesung: "Ependymom des vierten Ventrikels",
    auch: ["Ependymom", "Ependymom des 4. Ventrikels", "infratentorielles Ependymom"],
    befund: ["Sagittales MRT: Raumforderung im vierten Ventrikel", "Sie füllt den Ventrikel aus und weitet die Räume davor"],
    merke: "Kind, Nüchternerbrechen, Ataxie: Tumor der hinteren Schädelgrube. Das Ependymom quillt wie Zahnpasta aus dem Ventrikel.",
    dd: "Medulloblastom, pilozytisches Astrozytom, Plexuspapillom, Hirnstammgliom",
    mehr: "Der Tumor stammt von Ependymzellen. Bei Kindern sitzt er meist im vierten Ventrikel, bei Erwachsenen häufiger im Rückenmark, dort auch bei NF2. Er staut den Liquor und verursacht Hirndruck mit morgendlichem Erbrechen. Histologisch sind perivaskuläre Pseudorosetten typisch. Wichtigster Prognosefaktor ist die vollständige Entfernung, danach wird bestrahlt. Vor der Behandlung prüft man mit MRT der ganzen Achse und Liquor, ob Tumorzellen ausgesät sind."
  },

  // ---------------------------------------------------------- EKG
  {
    id: "vorhofflattern", fach: "EKG", loesung: "Vorhofflattern",
    auch: ["Vorhofflattern", "typisches Vorhofflattern", "atrial flutter", "VHFla", "Flattern"],
    befund: ["Regelmäßige, schnelle Vorhofaktionen, am besten in V1 und im Rhythmusstreifen", "Nur ein Teil wird auf die Kammern übergeleitet"],
    merke: "Kammerfrequenz ziemlich genau 150 und regelmäßig: Vorhofflattern mit 2:1-Überleitung suchen.",
    dd: "Vorhofflimmern, AV-Knoten-Reentrytachykardie, ektope Vorhoftachykardie, Sinustachykardie",
    mehr: "Beim typischen Flattern kreist die Erregung im rechten Vorhof um die Trikuspidalklappe, meist gegen den Uhrzeigersinn, mit 250 bis 350 Schlägen pro Minute. In II, III und aVF entsteht das Sägezahnmuster. Vagusmanöver oder Adenosin beenden es nicht, machen die Flatterwellen aber sichtbar. Gefährlich ist die 1:1-Überleitung, etwa unter Flecainid ohne Betablocker. Blutverdünnung richtet sich nach dem Schlaganfallrisiko, meist wie beim Vorhofflimmern. Die Ablation des cavotrikuspidalen Isthmus heilt über 90 %."
  },
  {
    id: "kammertachykardie", fach: "EKG", loesung: "Ventrikuläre Tachykardie",
    auch: ["ventrikuläre Tachykardie", "Kammertachykardie", "VT", "monomorphe ventrikuläre Tachykardie", "Breitkomplextachykardie"],
    befund: ["Regelmäßige Tachykardie mit breiten, gleichförmigen Kammerkomplexen", "Keine erkennbare Beziehung zu P-Wellen"],
    merke: "Breit und schnell ist eine VT, bis das Gegenteil bewiesen ist. Bei Herzinfarkt in der Vorgeschichte fast immer.",
    dd: "Supraventrikuläre Tachykardie mit Schenkelblock, antidrome WPW-Tachykardie, Hyperkaliämie, Schrittmacher-Tachykardie",
    mehr: "Meist kreist die Erregung um eine Infarktnarbe, seltener liegen Kardiomyopathie, Kanalerkrankung oder ein gesundes Herz vor. Beweisend sind AV-Dissoziation, Capture Beats und Fusionsschläge. Hält sie länger als 30 Sekunden an, heißt sie anhaltend. Ohne Puls wird sofort defibrilliert und reanimiert, mit Puls und Schock synchronisiert kardiovertiert. Bei stabilem Kreislauf gibt man Procainamid, Ajmalin oder Amiodaron. Verapamil ist gefährlich. Danach prüft man ICD und Ablation."
  },
  {
    id: "kammerflimmern", fach: "EKG", loesung: "Kammerflimmern",
    auch: ["Kammerflimmern", "ventrikuläres Flimmern", "VF", "ventrikuläre Fibrillation"],
    befund: ["Ungeordnete, wechselnde Ausschläge ohne erkennbare QRS-Komplexe", "Keine Grundlinie, keine P-Wellen"],
    merke: "Kein Auswurf, Bewusstlosigkeit nach Sekunden. Drücken und so früh wie möglich schocken.",
    dd: "Artefakt durch Bewegung, Torsade de pointes, feines Flimmern gegen Asystolie",
    mehr: "Viele kleine Erregungskreise laufen gleichzeitig, das Herz zuckt nur noch. Häufigste Ursache ist die akute Ischämie, daneben Kardiomyopathien, Elektrolytstörung, Stromunfall und Kanalerkrankungen. Ohne Reanimation sinkt die Überlebenschance pro Minute um etwa 10 %. Ablauf: Herzdruckmassage 30:2, Defibrillation unsynchronisiert, zwei Minuten weiter drücken. Nach dem dritten Schock folgen Adrenalin 1 mg und Amiodaron 300 mg. Reversible Ursachen nach den vier H und HITS suchen."
  },
  {
    id: "linksschenkelblock", fach: "EKG", loesung: "Linksschenkelblock",
    auch: ["Linksschenkelblock", "LSB", "kompletter Linksschenkelblock", "LBBB"],
    befund: ["Breite QRS-Komplexe über 120 ms", "Tiefes, breites S in V1 bis V3, die ST-Strecke läuft dort entgegengesetzt nach oben"],
    merke: "WiLLiaM: W in V1, M in V6 beim Linksschenkelblock. Gegenstück MaRRoW beim Rechtsschenkelblock.",
    dd: "Linksventrikuläre Hypertrophie, Schrittmacherstimulation, Vorderwandinfarkt, WPW-Syndrom",
    mehr: "Die linke Kammer wird verspätet über den Muskel erregt. Ursachen sind Bluthochdruck, KHK, Aortenstenose, Kardiomyopathie und TAVI. ST-Strecke und T-Welle verlaufen normalerweise gegensinnig zum QRS, das erschwert die Infarktdiagnose. Gleichsinnige ST-Hebungen sprechen nach Sgarbossa für einen Infarkt. Brustschmerz mit Linksschenkelblock und Zeichen der Ischämie gehört ins Katheterlabor. Bei Herzinsuffizienz mit EF bis 35 % und QRS ab 150 ms hilft die kardiale Resynchronisation."
  },
  {
    id: "rechtsschenkelblock", fach: "EKG", loesung: "Rechtsschenkelblock",
    auch: ["Rechtsschenkelblock", "RSB", "kompletter Rechtsschenkelblock", "RBBB", "trifaszikulärer Block", "bifaszikulärer Block"],
    befund: ["Breite QRS-Komplexe mit rSR'-Form in V1", "Breites S in I und V6, dazu lange PQ-Zeit und Linkslage"],
    merke: "Hasenohren in V1. Mit überdrehter Linkslage und langer PQ-Zeit sind mehrere Leitungswege krank.",
    dd: "Brugada-Syndrom, inkompletter Rechtsschenkelblock, Rechtsherzbelastung, Epsilon-Welle bei ARVC",
    mehr: "Die rechte Kammer wird verspätet erregt. Einen Rechtsschenkelblock haben auch Gesunde, neu aufgetreten denkt man an Lungenembolie, Infarkt oder Myokarditis. T-Negativierungen in V1 bis V3 gehören dazu. Dieses EKG zeigt zusätzlich einen AV-Block I. Grades und einen linksanterioren Hemiblock, früher trifaszikulärer Block genannt. Ohne Beschwerden wird beobachtet. Nach einer Synkope besteht der Verdacht auf zeitweisen totalen AV-Block, dann folgen Monitor, EPU oder Schrittmacher."
  },
  {
    id: "av-block-1", fach: "EKG", loesung: "AV-Block I. Grades",
    auch: ["AV-Block I", "AV-Block 1. Grades", "AV-Block Grad 1", "AV-Block ersten Grades", "AV Block 1"],
    befund: ["PQ-Zeit konstant auf 0,38 s verlängert (rote Linie)", "Auf jede P-Welle folgt ein QRS-Komplex"],
    merke: "Jede P-Welle kommt an, nur zu spät: PQ über 200 ms.",
    dd: "AV-Block II. Grades Typ Wenckebach, ektoper Vorhofrhythmus",
    mehr: "Es ist eigentlich kein Block, sondern eine Verzögerung, meist im AV-Knoten. Häufig bei jungen Sportlern mit hohem Vagotonus und bei älteren Menschen. Weitere Ursachen sind Betablocker, Verapamil, Digitalis, Hinterwandinfarkt, Lyme-Karditis und ein Abszess der Aortenwurzel bei Endokarditis. Eine Therapie ist nicht nötig. Wird die PQ-Zeit bei Endokarditis länger, muss sofort echokardiographiert werden. Bei sehr langer PQ-Zeit über 300 ms können Beschwerden wie beim Schrittmachersyndrom auftreten."
  },
  {
    id: "wenckebach", fach: "EKG", loesung: "AV-Block II. Grades Typ Wenckebach",
    auch: ["AV-Block II Typ Wenckebach", "Wenckebach", "Mobitz I", "AV-Block II Typ 1", "Mobitz Typ 1", "Wenckebach-Block", "AV-Block 2. Grades Typ Wenckebach"],
    befund: ["Die PQ-Zeit wird von Schlag zu Schlag länger, dann fällt ein QRS aus", "Leiterdiagramm unten: fünf P-Wellen, vier Kammerkomplexe"],
    merke: "Länger, länger, länger, weg: Wenckebach.",
    dd: "AV-Block II Typ Mobitz II, blockierte Vorhofextrasystolen, sinuatrialer Block",
    mehr: "Die Blockierung liegt meist im AV-Knoten und ist gutartig, etwa im Schlaf oder bei Sportlern. Sie kann auch durch Medikamente oder, wie in diesem EKG, durch einen Hinterwandinfarkt entstehen, weil die rechte Kranzarterie meist den AV-Knoten versorgt. Atropin verbessert die Leitung. Ohne Beschwerden ist keine Therapie nötig. Der Übergang in einen totalen AV-Block ist selten. Ein Schrittmacher kommt nur bei eindeutig zugehörigen Beschwerden infrage."
  },
  {
    id: "mobitz-2", fach: "EKG", loesung: "AV-Block II. Grades Typ Mobitz II",
    auch: ["Mobitz II", "AV-Block II Typ Mobitz", "Mobitz 2", "AV-Block II Typ 2", "Mobitz", "Mobitz Typ 2", "AV-Block 2. Grades Typ Mobitz"],
    befund: ["Einzelne P-Wellen ohne QRS bei sonst konstanter PQ-Zeit", "Überleitung 3:2 und 2:1, dazu Rechtsschenkelblock"],
    merke: "Fällt ohne Vorwarnung aus: Mobitz II braucht den Schrittmacher, Wenckebach meist nicht.",
    dd: "AV-Block II Typ Wenckebach, totaler AV-Block, blockierte Vorhofextrasystolen",
    mehr: "Die Leitung ist im His-Bündel oder darunter gestört, deshalb sind die QRS-Komplexe oft breit. Es droht der plötzliche Übergang in einen totalen AV-Block mit Adams-Stokes-Anfall. Ursachen sind Fibrose des Leitungssystems, Vorderwandinfarkt, Operation und Entzündung. Atropin hilft nicht und kann die Überleitung sogar verschlechtern. Bei Instabilität stimuliert man transkutan oder transvenös, danach folgt der dauerhafte Schrittmacher. Bei reiner 2:1-Überleitung sind Mobitz I und II im Oberflächen-EKG nicht sicher zu trennen."
  },
  {
    id: "hyperkaliaemie-ekg", fach: "EKG", loesung: "Hyperkaliämie im EKG",
    auch: ["Hyperkaliämie", "Hyperkaliaemie", "Hyperkaliämie-EKG", "zeltförmige T-Wellen", "hohes Kalium"],
    befund: ["Hohe, spitze, schmalbasige T-Wellen, am deutlichsten in V2 bis V4", "Kalium in diesem Fall 5,7 mmol/l"],
    merke: "Reihenfolge: spitzes T, flaches P, breites QRS, Sinuswelle, Stillstand.",
    dd: "Hyperakutes T beim Infarkt, frühe Repolarisation, linksventrikuläre Hypertrophie",
    mehr: "Ursachen sind Nierenversagen, ACE-Hemmer, Spironolacton, Azidose, Zellzerfall und Nebenniereninsuffizienz. Immer an eine hämolytische Probe denken. Das EKG kann trotz gefährlicher Werte normal sein. Bei EKG-Veränderungen schützt man zuerst das Herz mit Kalzium i.v., das den Kaliumwert selbst nicht senkt. Dann verschiebt man Kalium mit Insulin plus Glukose und Salbutamol in die Zellen. Entfernt wird es durch Dialyse, Diuretika oder Kaliumbinder."
  },
  {
    id: "hypokaliaemie-ekg", fach: "EKG", loesung: "Hypokaliämie im EKG",
    auch: ["Hypokaliämie", "Hypokaliaemie", "U-Wellen", "Hypokaliämie-EKG", "niedriges Kalium", "TU-Verschmelzungswelle"],
    befund: ["Gesenkte ST-Strecken und flache T-Wellen", "Große U-Wellen, die mit T zu einer breiten Welle verschmelzen. Kalium 1,1 mmol/l"],
    merke: "T wird flach, U wird groß: Kalium fehlt.",
    dd: "Digitaliseffekt, Myokardischämie, Long-QT-Syndrom, Hypomagnesiämie",
    mehr: "Häufige Ursachen sind Erbrechen, Durchfall, Schleifen- und Thiaziddiuretika, Hyperaldosteronismus und Insulin bei Ketoazidose. Klinisch bestehen Muskelschwäche, Darmträgheit und Rhythmusstörungen bis zur Torsade. Digitalis wird bei niedrigem Kalium giftiger. Man ersetzt Kalium möglichst oral, bei schwerem Mangel intravenös mit höchstens etwa 20 mmol pro Stunde unter Monitor. Magnesium muss mit ausgeglichen werden, sonst bleibt das Kalium niedrig."
  },
  {
    id: "perikarditis-ekg", fach: "EKG", loesung: "Akute Perikarditis",
    auch: ["Perikarditis", "akute Perikarditis", "Herzbeutelentzündung", "Pericarditis", "Perimyokarditis", "Pericarditis acuta"],
    befund: ["ST-Hebungen in vielen Ableitungen, aus dem aufsteigenden S heraus", "Kein Gefäßgebiet, keine gegenüberliegenden Senkungen außer in aVR"],
    merke: "Hebungen überall und PQ-Senkung: Perikarditis. Schmerz besser beim Vorbeugen, schlechter im Liegen.",
    dd: "ST-Hebungsinfarkt, frühe Repolarisation, Myokarditis, Takotsubo-Syndrom",
    mehr: "Meist viral oder ohne erkennbare Ursache, sonst bei Urämie, Autoimmunkrankheit, Tuberkulose, Tumor oder nach Infarkt (Dressler-Syndrom). Die Diagnose stützt sich auf typischen Schmerz, Perikardreiben, EKG-Veränderungen und Erguss, dazu Entzündungszeichen. Das EKG durchläuft vier Stadien bis zur Normalisierung. Behandelt wird mit Ibuprofen oder ASS plus Colchicin, Kortison nur in Ausnahmen, weil es Rückfälle fördert. Fieber, großer Erguss oder Tamponade gehören ins Krankenhaus."
  },
  {
    id: "hinterwandinfarkt", fach: "EKG", loesung: "Akuter Hinterwandinfarkt",
    auch: ["Hinterwandinfarkt", "inferiorer Infarkt", "STEMI der Hinterwand", "inferiorer STEMI", "Unterwandinfarkt", "inferiorer Myokardinfarkt", "STEMI", "Myokardinfarkt", "Herzinfarkt"],
    befund: ["ST-Hebungen in II, III und aVF", "Spiegelbildliche Senkungen in I und aVL"],
    merke: "Hebung in III höher als in II: rechte Kranzarterie. Dann V4R ableiten und kein Nitro bei Rechtsherzinfarkt.",
    dd: "Perikarditis, frühe Repolarisation, Aortendissektion mit Einbeziehung der rechten Kranzarterie, Lungenembolie",
    mehr: "Bei etwa 80 % ist die rechte Kranzarterie verschlossen, sonst der Ramus circumflexus. Typisch sind Oberbauchschmerz, Übelkeit, Bradykardie und AV-Blockierungen. Hier ist die rechte Kammer mitbetroffen. Sie braucht Vorlast, deshalb führt Nitroglyzerin zum Blutdruckabfall, und man gibt Volumen mit Augenmaß. Ziel ist die Herzkatheteruntersuchung innerhalb von 120 Minuten nach der Diagnose, sonst Lyse. Dazu ASS, ein zweiter Plättchenhemmer und Heparin."
  },
  {
    id: "long-qt", fach: "EKG", loesung: "Long-QT-Syndrom",
    auch: ["Long-QT-Syndrom", "Long QT", "verlängerte QT-Zeit", "QT-Verlängerung", "Langes-QT-Syndrom", "erworbenes Long-QT-Syndrom"],
    befund: ["Verlängerte QT-Zeit", "Die breite T-Welle endet erst jenseits der Mitte zwischen zwei R-Zacken"],
    merke: "Faustregel bei normaler Frequenz: T endet vor der Mitte des RR-Abstands. Sonst nachmessen.",
    dd: "Hypokaliämie mit U-Wellen, Hypokalzämie, Hypothermie, Hirnblutung",
    mehr: "Frequenzkorrigiert gelten Werte über 450 ms bei Männern und über 460 ms bei Frauen als verlängert, ab 500 ms wird es gefährlich. Die Kammern repolarisieren zu langsam, eine Nachdepolarisation kann eine Torsade de pointes auslösen. Die erworbene Form ist häufiger: Antiarrhythmika, Makrolide, Fluorchinolone, Haloperidol, Citalopram, Ondansetron und Methadon, verstärkt durch niedriges Kalium oder Magnesium. Angeborene Formen zeigen Synkopen bei Sport (LQT1), Schreck (LQT2) oder in Ruhe (LQT3)."
  },
  {
    id: "osborn-welle", fach: "EKG", loesung: "Osborn-Welle bei Hypothermie",
    auch: ["Osborn-Welle", "J-Welle", "Hypothermie", "Osborn-Wellen", "Unterkühlung", "Kamelhöckerzeichen"],
    befund: ["Kleine zusätzliche Welle am Übergang von QRS zu ST, deutlich in den Brustwandableitungen", "Langsame Grundfrequenz"],
    merke: "Buckel hinter dem QRS plus Bradykardie: Patient anfassen und Kerntemperatur messen.",
    dd: "Frühe Repolarisation, Brugada-Syndrom, Hyperkalzämie, Rechtsschenkelblock",
    mehr: "Die Welle erscheint meist unter 32 °C Kerntemperatur und wächst mit sinkender Temperatur. Dazu kommen Bradykardie, verlängerte Intervalle, Vorhofflimmern und Zittern im EKG. Unter 28 °C drohen Kammerflimmern und Asystolie, schon grobes Umlagern kann es auslösen. Kälte schützt das Gehirn, deshalb gilt: Niemand ist tot, bevor er warm und tot ist. Milde Unterkühlung erwärmt man passiv oder mit Warmluft, bei Kreislaufstillstand an Herz-Lungen-Maschine oder ECMO."
  },
  {
    id: "linksherzhypertrophie", fach: "EKG", loesung: "Linksventrikuläre Hypertrophie",
    auch: ["Linksherzhypertrophie", "linksventrikuläre Hypertrophie", "LVH", "Linkshypertrophie", "Linksherzbelastung"],
    befund: ["Hohe R-Zacken über der linken Kammer, tiefe S-Zacken rechts", "Schräg gesenkte ST-Strecke mit negativem T links lateral"],
    merke: "Sokolow-Lyon: S in V1 oder V2 plus R in V5 oder V6 ab 3,5 mV.",
    dd: "Linksschenkelblock, hypertrophe Kardiomyopathie, Ischämie, schlanke junge Menschen mit hoher Spannung",
    mehr: "Die linke Kammer verdickt sich durch Druck, vor allem bei Bluthochdruck und Aortenstenose. Die Kriterien im EKG sind spezifisch, aber wenig empfindlich, deshalb entscheidet die Echokardiographie. Die gesenkte ST-Strecke mit asymmetrisch negativem T heißt Strain-Muster und bedeutet ein höheres Risiko. Ohne Bluthochdruck denkt man bei jungen Menschen an hypertrophe Kardiomyopathie, bei älteren an kardiale Amyloidose, bei der das EKG auffällig klein ist. Gute Blutdrucksenkung lässt die Hypertrophie zurückgehen."
  },
  {
    id: "avnrt", fach: "EKG", loesung: "AV-Knoten-Reentrytachykardie",
    auch: ["AV-Knoten-Reentrytachykardie", "AVNRT", "AV-Knoten-Reentry-Tachykardie", "supraventrikuläre Tachykardie", "paroxysmale supraventrikuläre Tachykardie", "PSVT", "SVT", "AVRT"],
    befund: ["Links regelmäßige Tachykardie mit schmalen Kammerkomplexen, keine P-Wellen erkennbar", "Sie endet schlagartig und geht in Sinusrhythmus über"],
    merke: "An wie ein Schalter, aus wie ein Schalter. Pseudo-r' in V1 ist die versteckte P-Welle.",
    dd: "Orthodrome AVRT, Vorhofflattern mit 2:1-Überleitung, Sinustachykardie, Vorhoftachykardie",
    mehr: "Im AV-Knoten gibt es eine langsame und eine schnelle Bahn, auf denen die Erregung kreist. Betroffen sind oft junge Frauen, sie spüren Herzrasen bis in den Hals (Froschzeichen) und müssen danach viel Wasser lassen. Erste Maßnahme ist das modifizierte Valsalva-Manöver mit Beinhochlagern. Hilft es nicht, folgt Adenosin als schneller Bolus unter EKG-Kontrolle. Adenosin ist bei Asthma problematisch, dann eignet sich Verapamil. Die Ablation der langsamen Bahn heilt etwa 95 %."
  },
  {
    id: "wellens-syndrom", fach: "EKG", loesung: "Wellens-Syndrom",
    auch: ["Wellens-Syndrom", "Wellens", "Wellens-Zeichen", "Wellens-Warnung", "LAD-Stenose", "RIVA-Stenose", "hochgradige RIVA-Stenose"],
    befund: ["Biphasische T-Wellen in V2 und V3, erst nach oben, dann nach unten", "Kaum ST-Hebung, keine Q-Zacken"],
    merke: "Schmerz weg, T-Welle auffällig: Das EKG warnt vor dem Vorderwandinfarkt. Kein Belastungstest!",
    dd: "Lungenembolie, linksventrikuläre Hypertrophie, juvenile T-Wellen, Hirnblutung",
    mehr: "Das Muster zeigt eine hochgradige Enge des proximalen Ramus interventricularis anterior, der kurz verschlossen war und wieder offen ist. Typ A ist biphasisch, Typ B tief und symmetrisch negativ. Troponin ist oft normal oder nur gering erhöht. Ohne Eingriff droht innerhalb von Tagen bis Wochen ein großer Vorderwandinfarkt. Bei diesem Patienten bestand eine 95-prozentige Enge. Die Koronarangiographie ist früh nötig, ein Belastungs-EKG kann den Infarkt auslösen."
  },
  {
    id: "de-winter", fach: "EKG", loesung: "De-Winter-EKG",
    auch: ["De-Winter-EKG", "De Winter", "De-Winter-Zeichen", "De-Winter-Muster", "De-Winter-Syndrom", "STEMI-Äquivalent", "proximaler RIVA-Verschluss"],
    befund: ["Ansteigende ST-Senkung in den Brustwandableitungen", "Sie geht direkt in hohe, spitze, symmetrische T-Wellen über"],
    merke: "Senkung, die in ein riesiges T aufsteigt: wie ein STEMI behandeln.",
    dd: "Hyperkaliämie, NSTEMI, hyperakute T-Wellen, linksventrikuläre Hypertrophie",
    mehr: "Das Muster steht für einen akuten Verschluss oder Beinahe-Verschluss des proximalen Ramus interventricularis anterior. Es findet sich bei etwa 2 % der Vorderwandinfarkte, oft bei jüngeren Männern. Weil die klassische ST-Hebung fehlt, wird es leicht übersehen. In aVR sieht man häufig eine leichte Hebung. Bei Hyperkaliämie sind die T-Wellen ebenfalls spitz, die ST-Senkung davor fehlt aber. Wie beim ST-Hebungsinfarkt gehört der Patient sofort ins Herzkatheterlabor."
  },
  {
    id: "elektrischer-alternans", fach: "EKG", loesung: "Elektrischer Alternans",
    auch: ["elektrischer Alternans", "elektrisches Alternans", "Alternans", "Perikarderguss", "Perikardtamponade", "Swinging Heart", "Herzbeuteltamponade"],
    befund: ["Die Höhe der Kammerkomplexe wechselt von Schlag zu Schlag", "Dazu Tachykardie und niedrige Ausschläge"],
    merke: "Tachykardie, Niedervoltage, Alternans: großer Perikarderguss. Sofort schallen.",
    dd: "Alternans bei schneller supraventrikulärer Tachykardie, Atemschwankungen, Bigeminus",
    mehr: "Das Herz pendelt in der Flüssigkeit hin und her, deshalb ändert sich seine elektrische Achse bei jedem Schlag. Das Zeichen ist recht spezifisch für einen großen Erguss, fehlt aber oft. Ursachen sind Tumoren, vor allem Lunge und Mamma, Perikarditis, Urämie und Tuberkulose. Bei gestauten Halsvenen, Hypotonie und Pulsus paradoxus liegt eine Tamponade vor. Dann wird sofort punktiert. Überdruckbeatmung und Diuretika sind gefährlich, weil sie die Füllung verschlechtern."
  },
  {
    id: "multifokale-vorhoftachykardie", fach: "EKG", loesung: "Multifokale atriale Tachykardie",
    auch: ["multifokale atriale Tachykardie", "multifokale Vorhoftachykardie", "MAT", "chaotische Vorhoftachykardie"],
    befund: ["Unregelmäßige Tachykardie mit schmalen Komplexen", "Vor den Kammerkomplexen P-Wellen verschiedener Form (Pfeile)"],
    merke: "Unregelmäßig, aber mit P-Wellen in mindestens drei Formen: MAT. Patient meist mit COPD.",
    dd: "Vorhofflimmern, Sinustachykardie mit Vorhofextrasystolen, Vorhofflattern mit wechselnder Überleitung",
    mehr: "Mehrere Herde in den Vorhöfen feuern gleichzeitig. Auslöser sind Hypoxie, COPD-Exazerbation, Theophyllin, Beta-Mimetika und niedriges Magnesium oder Kalium. Sie wird leicht mit Vorhofflimmern verwechselt, braucht aber keine Kardioversion und keine Antikoagulation aus diesem Grund. Behandelt wird die Grundkrankheit, dazu Magnesium und Kalium. Zur Frequenzbremse eignen sich Verapamil oder vorsichtig ein kardioselektiver Betablocker. Digitalis hilft nicht und schadet eher."
  },
  {
    id: "digitalisintoxikation", fach: "EKG", loesung: "Digitalisintoxikation",
    auch: ["Digitalisintoxikation", "Digitalisvergiftung", "Digoxinvergiftung", "Digitoxinvergiftung", "Digitalis-Überdosierung", "Digitaliseffekt", "Digoxinintoxikation"],
    befund: ["Langsamer, regelmäßiger Rhythmus ohne erkennbare P-Wellen", "Muldenförmige ST-Senkungen in II, III, aVF und V6"],
    merke: "Mulde wie der Schnurrbart von Dalí heißt nur: nimmt Digitalis. Rhythmusstörung dazu heißt Vergiftung.",
    dd: "Hypokaliämie, Ischämie, linksventrikuläre Hypertrophie, Hyperkaliämie mit Bradykardie",
    mehr: "Digitalis hemmt die Natrium-Kalium-ATPase und verstärkt den Vagus. Bei Überdosierung ist fast jede Rhythmusstörung möglich, typisch sind Vorhoftachykardie mit Block, junktionaler Rhythmus und Kammerextrasystolen. Dazu kommen Übelkeit, Verwirrtheit und Gelbsehen. Niedriges Kalium, Nierenversagen (Digoxin), Amiodaron und Verapamil fördern die Vergiftung. Bei akuter Vergiftung zeigt ein hohes Kalium Lebensgefahr an. Gegenmittel ist das Digitalis-Antidot, Fab-Antikörper. Nicht elektrisch kardiovertieren, wenn es vermeidbar ist."
  },
  {
    id: "arvc-epsilon", fach: "EKG", loesung: "Epsilon-Welle bei ARVC",
    auch: ["ARVC", "Epsilon-Welle", "arrhythmogene rechtsventrikuläre Kardiomyopathie", "arrhythmogene Kardiomyopathie", "ARVD", "Epsilonwelle"],
    befund: ["Kleine Zacke direkt nach dem QRS-Komplex in V3 (Pfeile)", "Danach eine negative T-Welle"],
    merke: "Junger Sportler, Synkope bei Belastung, kleine Zacke hinter dem QRS in V1 bis V3: Sportverbot und MRT.",
    dd: "Rechtsschenkelblock, Brugada-Syndrom, Osborn-Welle, juvenile T-Negativierung, Sarkoidose",
    mehr: "Mutationen in Desmosomen, oft Plakophilin-2, lockern die Zellverbindungen. Herzmuskel der rechten Kammer wird durch Fett und Bindegewebe ersetzt, dort wird verspätet erregt. Folge sind ventrikuläre Tachykardien mit Linksschenkelblock-Bild und plötzlicher Herztod, oft beim Sport. Ausdauersport beschleunigt die Krankheit. Zur Diagnose gehören EKG, Langzeit-EKG, MRT, Familienanamnese und Genetik. Behandelt wird mit Betablocker, Sportpause und bei hohem Risiko ICD. Angehörige ersten Grades werden untersucht."
  },
  {
    id: "idioventrikulaerer-rhythmus", fach: "EKG", loesung: "Akzelerierter idioventrikulärer Rhythmus",
    auch: ["akzelerierter idioventrikulärer Rhythmus", "idioventrikulärer Rhythmus", "AIVR", "Reperfusionsrhythmus", "beschleunigter idioventrikulärer Rhythmus"],
    befund: ["Regelmäßiger Rhythmus um 55 pro Minute mit breiten Kammerkomplexen", "Kein P davor, in V1 breites R"],
    merke: "Aussehen wie eine Kammertachykardie, aber langsam. Nach Lyse oder PCI: gutes Zeichen, abwarten.",
    dd: "Langsame ventrikuläre Tachykardie, ventrikulärer Ersatzrhythmus, Schrittmacherrhythmus, Hyperkaliämie",
    mehr: "Ein Herd in der Kammer ist etwas schneller als der Sinusknoten und übernimmt mit 50 bis 110 Schlägen pro Minute. Typisch tritt er auf, wenn ein verschlossenes Herzkranzgefäß wieder öffnet. Weitere Auslöser sind Digitalis, Myokarditis und Elektrolytstörung. Meist dauert er nur kurz und bleibt ohne Folgen für den Kreislauf. Antiarrhythmika sind falsch, denn sie können den einzigen Rhythmus unterdrücken. Bei Blutdruckabfall hilft Atropin, damit der Sinusknoten wieder führt."
  },

  // ---------------------------------------------------------- Hämatologie
  {
    id: "cll", fach: "Hämatologie", loesung: "Chronische lymphatische Leukämie",
    auch: ["CLL", "chronische lymphatische Leukämie", "chronisch lymphatische Leukämie", "B-CLL"],
    befund: ["Viele kleine, reif wirkende Lymphozyten", "Dichter runder Kern mit schmalem Zytoplasmasaum"],
    merke: "Älterer Mensch, zufällig hohe Lymphozyten, sonst gesund: CLL. Dazu Gumprecht-Kernschatten.",
    dd: "Mantelzelllymphom, reaktive Lymphozytose, Haarzellleukämie, monoklonale B-Lymphozytose",
    mehr: "Häufigste Leukämie in der westlichen Welt, im Mittel mit über 70 Jahren entdeckt. Gefordert sind mindestens 5000 monoklonale B-Zellen pro Mikroliter, typisch CD5- und CD23-positiv. Viele brauchen nie eine Therapie, Binet und Rai helfen bei der Einteilung. Komplikationen sind Infekte durch Antikörpermangel, Autoimmunhämolyse und die Richter-Transformation in ein aggressives Lymphom. Vor jeder Therapie werden TP53 und IGHV geprüft. Behandelt wird zielgerichtet mit BTK-Hemmern oder Venetoclax plus Anti-CD20-Antikörper statt mit Chemotherapie."
  },
  {
    id: "gumprecht", fach: "Hämatologie", loesung: "Gumprecht-Kernschatten",
    auch: ["Gumprecht-Kernschatten", "Gumprechtsche Kernschatten", "Kernschatten", "Smudge Cells", "Gumprecht-Schollen", "Gumprecht", "CLL", "chronische lymphatische Leukämie"],
    befund: ["Verwischter, zerflossener Zellkern ohne Zellgrenzen", "Umliegende Erythrozyten unverändert"],
    merke: "Geplatzte Lymphozyten sind ein Ausstrichartefakt. Viele davon sprechen für eine CLL.",
    dd: "Ausstrichartefakt bei schlechter Technik, Burkitt-Lymphom, akute Leukämie, Mononukleose",
    mehr: "Die Lymphozyten der CLL sind mechanisch empfindlich, vermutlich weil sie wenig Vimentin enthalten. Beim Ausstreichen platzen sie, übrig bleibt der verschmierte Kern. Einzelne kommen bei jedem vor, in großer Zahl passen sie zur CLL. Beweisend ist aber erst die Durchflusszytometrie. Gibt man vor dem Ausstreichen Albumin zur Probe, bleiben die Zellen ganz. Ein hoher Anteil an Kernschatten war in Studien sogar mit einem günstigeren Verlauf verbunden."
  },
  {
    id: "cml", fach: "Hämatologie", loesung: "Chronische myeloische Leukämie",
    auch: ["CML", "chronische myeloische Leukämie", "chronisch myeloische Leukämie", "Philadelphia-Chromosom-positive Leukämie"],
    befund: ["Massenhaft weiße Zellen der Granulopoese in allen Reifestufen", "Vom Blasten über Myelozyten bis zum Segmentkernigen"],
    merke: "Buntes Bild mit allen Vorstufen plus Basophile und große Milz: CML. Hiatus leucaemicus gehört zur akuten Leukämie.",
    dd: "Leukämoide Reaktion, Primäre Myelofibrose, CMML, akute myeloische Leukämie",
    mehr: "Die Translokation t(9;22) erzeugt das Philadelphia-Chromosom mit dem Fusionsgen BCR::ABL1, eine dauernd aktive Tyrosinkinase. Meist wird die Krankheit in der chronischen Phase zufällig oder wegen Milzgröße, Müdigkeit und Nachtschweiß entdeckt. Unbehandelt endet sie im Blastenschub. Tyrosinkinasehemmer wie Imatinib, Dasatinib, Nilotinib oder Asciminib haben die Lebenserwartung fast normalisiert. Verfolgt wird BCR::ABL1 im Blut per PCR. Bei tiefem Ansprechen über Jahre kann man das Absetzen versuchen."
  },
  {
    id: "all-blasten", fach: "Hämatologie", loesung: "Akute lymphatische Leukämie",
    auch: ["ALL", "akute lymphatische Leukämie", "akute lymphoblastische Leukämie", "akute Leukämie"],
    befund: ["Große Blasten mit feinem Chromatin", "Sehr schmaler, blauer Zytoplasmasaum, keine Granula und keine Auerstäbchen"],
    merke: "Häufigster Krebs im Kindesalter. Blässe, Blutergüsse, Knochenschmerzen: Blutbild machen.",
    dd: "Akute myeloische Leukämie, Mononukleose, Burkitt-Leukämie, aplastische Anämie",
    mehr: "Unreife Vorläufer der B- oder T-Lymphozyten verdrängen die Blutbildung. Es gibt Gipfel im Vorschulalter und wieder ab 60 Jahren. Meningeosis und Hodenbefall sind typisch, deshalb gehört eine ZNS-Prophylaxe zur Therapie. Eine Mediastinalverbreiterung spricht für die T-ALL. Kinder werden zu etwa 90 % geheilt, Erwachsene seltener. Bei Philadelphia-Chromosom kommt ein Tyrosinkinasehemmer dazu, außerdem helfen Blinatumomab und CAR-T-Zellen. Entscheidend für das Risiko ist die minimale Resterkrankung."
  },
  {
    id: "multiples-myelom", fach: "Hämatologie", loesung: "Multiples Myelom",
    auch: ["Multiples Myelom", "Plasmozytom", "Morbus Kahler", "Plasmazellmyelom", "Myelom"],
    befund: ["Knochenmark voller Plasmazellen", "Kern am Rand, blaues Zytoplasma mit heller Zone neben dem Kern"],
    merke: "CRAB: Calcium hoch, Renale Insuffizienz, Anämie, Bone lesions.",
    dd: "MGUS, reaktive Plasmozytose, Morbus Waldenström, Knochenmetastasen",
    mehr: "Ein Klon von Plasmazellen bildet ein monoklonales Immunglobulin oder nur Leichtketten. Leitsymptom sind Knochenschmerzen, vor allem im Rücken, dazu Infekte und sehr hohe Blutsenkung. Die Osteolysen speichern in der Skelettszintigraphie schlecht, deshalb nimmt man das CT. Leichtketten verstopfen die Nierentubuli, der Streifentest auf Eiweiß bleibt dabei negativ. Behandelt wird mit Kombinationen aus Anti-CD38-Antikörper, Proteasomhemmer, Immunmodulator und Dexamethason, bei Fitten mit autologer Transplantation. Im Rückfall helfen CAR-T-Zellen und bispezifische Antikörper."
  },
  {
    id: "kugelzellen", fach: "Hämatologie", loesung: "Hereditäre Sphärozytose (Kugelzellen)",
    auch: ["Kugelzellen", "Sphärozyten", "hereditäre Sphärozytose", "Kugelzellanämie", "Kugelzellenanämie", "Sphärozytose"],
    befund: ["Kleine, dichte, runde Erythrozyten", "Vielen fehlt die zentrale Aufhellung"],
    merke: "MCHC erhöht plus Kugelzellen. Coombs-Test negativ: erblich. Positiv: autoimmun.",
    dd: "Autoimmunhämolytische Anämie, ABO-Unverträglichkeit, Verbrennung, Clostridiensepsis",
    mehr: "Häufigste angeborene hämolytische Anämie in Mitteleuropa, meist autosomal-dominant. Defekte in Ankyrin, Spektrin oder Bande 3 lassen Membran verloren gehen, die Zelle wird zur Kugel. Die starre Kugel bleibt in der Milz hängen und wird abgebaut. Es entstehen Ikterus, große Milz und früh Bilirubinsteine. Diagnostik: EMA-Test und AGLT. Eine aplastische Krise folgt oft auf Parvovirus B19. Bei schwerem Verlauf hilft die Milzentfernung, möglichst nach dem 6. Lebensjahr, mit Impfungen davor."
  },
  {
    id: "targetzellen", fach: "Hämatologie", loesung: "Targetzellen",
    auch: ["Targetzellen", "Schießscheibenzellen", "Kodozyten", "Target-Zellen", "Schießscheibenzelle", "Zielscheibenzellen"],
    befund: ["Erythrozyten mit dunklem Punkt in der hellen Mitte", "Aussehen wie eine Zielscheibe, dazwischen dichte Kugelzellen"],
    merke: "Mikrozytäre Anämie mit Targetzellen und normalem Eisen: Thalassämie. Eisen geben schadet dann.",
    dd: "Beta-Thalassämie, HbC- und Sichelzellkrankheit, Lebererkrankung, Zustand nach Splenektomie",
    mehr: "Die Zelle hat zu viel Membran im Verhältnis zum Inhalt. Das kommt vor, wenn Hämoglobin fehlt (Thalassämie, Eisenmangel) oder wenn Lipide in die Membran eingebaut werden (Cholestase). Ein Mentzer-Index (MCV geteilt durch Erythrozytenzahl) unter 13 spricht für Thalassämie, darüber eher für Eisenmangel. Gesichert wird sie mit der Hämoglobinanalyse: HbA2 ist bei der Minorform erhöht. Paare mit beidseitiger Anlage sollten genetisch beraten werden."
  },
  {
    id: "akanthozyten", fach: "Hämatologie", loesung: "Akanthozyten",
    auch: ["Akanthozyten", "Acanthozyten", "Spornzellen", "Akanthozytose"],
    befund: ["Erythrozyten mit wenigen, unregelmäßig verteilten Ausläufern", "Die Fortsätze sind verschieden lang"],
    merke: "Akanthozyt: wenige, ungleiche Stacheln. Echinozyt: viele, gleichmäßige Stacheln, oft nur Artefakt oder Urämie.",
    dd: "Echinozyten, Fragmentozyten, Tropfenzellen",
    mehr: "Die Membran enthält zu viel Cholesterin im Verhältnis zu den Phospholipiden. Man sieht sie bei schwerer Lebererkrankung mit hämolytischer Anämie (Zieve-Syndrom, Spur-Cell-Anämie), nach Splenektomie und bei Abetalipoproteinämie. Zusammen mit Chorea und Muskelschwund denkt man an eine Neuroakanthozytose. Im Urin haben Akanthozyten eine ganz andere Bedeutung: Dort beweisen sie eine glomeruläre Blutung, also eine Glomerulonephritis. Bei alkoholischer Zirrhose ist die Spur-Cell-Anämie ein schlechtes Zeichen."
  },
  {
    id: "basophile-tuepfelung", fach: "Hämatologie", loesung: "Basophile Tüpfelung",
    auch: ["basophile Tüpfelung", "basophile Tüpfelung der Erythrozyten", "Bleivergiftung", "Bleiintoxikation", "basophile Punktierung"],
    befund: ["Einzelne Erythrozyten mit vielen feinen blauen Punkten", "Verteilt über die ganze Zelle"],
    merke: "Bauchkoliken, Anämie, Streckerschwäche (Fallhand), getüpfelte Erythrozyten: Blei.",
    dd: "Thalassämie, sideroblastische Anämie, Howell-Jolly-Körperchen, Pappenheimer-Körperchen, Malaria",
    mehr: "Die Punkte sind zusammengelagerte Ribosomen, also RNA-Reste. Blei hemmt die Pyrimidin-5'-Nukleotidase, die sie abbauen sollte, außerdem die Ferrochelatase und die Delta-Aminolävulinsäure-Dehydratase der Hämbildung. Quellen sind alte Farben und Rohre, Keramikglasuren, Batterien und manche ayurvedischen Mittel. Kinder erleiden Entwicklungsschäden, Erwachsene Koliken, Neuropathie, Gicht und einen dunklen Zahnfleischsaum. Bestimmt wird Blei im Vollblut. Therapie: Quelle beseitigen, bei hohen Werten DMSA oder Kalzium-EDTA."
  },
  {
    id: "pseudo-pelger", fach: "Hämatologie", loesung: "Pseudo-Pelger-Zelle bei MDS",
    auch: ["Pseudo-Pelger-Zelle", "Pelger-Huët-Anomalie", "Pelger-Huet", "Pseudo-Pelger", "Pelger-Zelle", "myelodysplastisches Syndrom", "MDS", "Pseudo-Pelger-Huët-Anomalie"],
    befund: ["Neutrophiler mit nur zwei runden Kernsegmenten, Form wie eine Brille", "Zytoplasma blass, fast ohne Granula"],
    merke: "Brillenform des Kerns: angeboren harmlos, neu erworben ein Hinweis auf MDS.",
    dd: "Pelger-Huët-Anomalie, Linksverschiebung bei Infekt, akute myeloische Leukämie, Medikamenteneffekt",
    mehr: "Bei der erblichen Pelger-Huët-Anomalie ist das LBR-Gen verändert, die Zellen funktionieren normal. Die erworbene Form zeigt gestörte Reifung, meist beim myelodysplastischen Syndrom. Hier trat es nach Strahlen- und Chemotherapie eines Hodgkin-Lymphoms auf. Betroffen sind sonst vor allem Menschen über 70 Jahre mit makrozytärer Anämie und weiteren Zytopenien. Knochenmark, Zytogenetik und Mutationen (IPSS-R, IPSS-M) bestimmen das Risiko. Bei del(5q) wirkt Lenalidomid, bei hohem Risiko Azacitidin oder die allogene Transplantation."
  },
  {
    id: "retikulozyten", fach: "Hämatologie", loesung: "Retikulozyten",
    auch: ["Retikulozyten", "Retikulozytose", "Retikulozyt", "Reticulozyten"],
    befund: ["Supravitalfärbung: blaue Punkte und Fäden in einzelnen Erythrozyten", "Netzartige Reste von RNA"],
    merke: "Viele Retikulozyten: Mark arbeitet, also Blutung oder Hämolyse. Wenige: Mark streikt.",
    dd: "Basophile Tüpfelung, Heinz-Innenkörper, HbH-Einschlüsse",
    mehr: "Retikulozyten sind junge Erythrozyten ohne Kern, die nach ein bis zwei Tagen im Blut ausreifen. Normal sind etwa 0,5 bis 2 %. Man färbt lebende Zellen mit Brillantkresylblau oder Neumethylenblau. Der Retikulozytenproduktionsindex berücksichtigt Hämatokrit und Reifezeit: über 3 ist die Regeneration gut, unter 2 zu schwach. Nach Beginn einer Eisen- oder Vitamin-B12-Therapie steigen sie nach etwa einer Woche an, das ist die Retikulozytenkrise und beweist den Erfolg."
  },
  {
    id: "burkitt-lymphom", fach: "Hämatologie", loesung: "Burkitt-Lymphom",
    auch: ["Burkitt-Lymphom", "Burkitt", "Burkitt Lymphom"],
    befund: ["Mittelgroße Zellen mit tiefblauem Zytoplasma", "Viele scharf begrenzte helle Vakuolen"],
    merke: "Vakuolen wie ausgestanzt, im Gewebe Sternenhimmelbild, t(8;14) mit MYC.",
    dd: "Diffus großzelliges B-Zell-Lymphom, akute lymphatische Leukämie, High-Grade-Lymphom",
    mehr: "Der am schnellsten wachsende Tumor des Menschen, die Zellzahl verdoppelt sich in ein bis zwei Tagen. In Äquatorialafrika sitzt er oft im Kiefer von Kindern und enthält fast immer EBV. Bei uns findet er sich häufiger im Bauch, außerdem bei HIV. Makrophagen, die tote Zellen aufnehmen, erzeugen das Sternenhimmelbild. Zu Therapiebeginn droht das Tumorlysesyndrom, deshalb gibt man viel Flüssigkeit und Rasburicase. Intensive Chemotherapie mit Rituximab heilt die meisten."
  },
  {
    id: "follikulaeres-lymphom", fach: "Hämatologie", loesung: "Follikuläres Lymphom",
    auch: ["follikuläres Lymphom", "follikuläres Non-Hodgkin-Lymphom", "Keimzentrumslymphom", "FL", "follikuläres B-Zell-Lymphom"],
    befund: ["Dicht gedrängte, gleichförmige Knoten in der Übersicht", "Die normale Lymphknotenarchitektur ist aufgehoben"],
    merke: "Follikel Rücken an Rücken, BCL2-positiv durch t(14;18).",
    dd: "Reaktive follikuläre Hyperplasie, Mantelzelllymphom, noduläres Hodgkin-Lymphom",
    mehr: "Zweithäufigstes Lymphom, langsam wachsend, meist mit schmerzlosen Lymphknoten über Jahre. Durch die Translokation t(14;18) wird BCL2 überproduziert, die Zellen sterben nicht ab. Normale Keimzentren sind dagegen BCL2-negativ. Begrenzte Stadien werden bestrahlt und können geheilt werden. Fortgeschrittene ohne Beschwerden beobachtet man, sonst gibt man Anti-CD20-Antikörper mit Bendamustin, CHOP oder Lenalidomid. Jährlich gehen etwa 2 bis 3 % in ein aggressives Lymphom über."
  },
  {
    id: "tropfenzellen", fach: "Hämatologie", loesung: "Tränentropfenzellen (Dakryozyten)",
    auch: ["Dakryozyten", "Tränentropfenzellen", "Tropfenzellen", "Teardrop-Zellen", "Dacryozyten", "primäre Myelofibrose", "Osteomyelofibrose", "Tear drops"],
    befund: ["Erythrozyten mit einem ausgezogenen Ende", "Form wie Tränen oder Tropfen, in verschiedene Richtungen"],
    merke: "Tränen im Ausstrich, riesige Milz, trockenes Mark (Punctio sicca): Myelofibrose. Zeigen alle Spitzen in eine Richtung, ist es ein Artefakt.",
    dd: "Thalassämie, Knochenmarkmetastasen, megaloblastäre Anämie, Ausstrichartefakt",
    mehr: "Das Mark ist vernarbt oder verdrängt, die Zellen quetschen sich heraus und verformen sich. Bei der primären Myelofibrose findet man Mutationen in JAK2, CALR oder MPL. Die Blutbildung zieht in Milz und Leber um, im Blut erscheinen auch unreife weiße Zellen und Erythroblasten (leukoerythroblastisches Bild). Beschwerden sind Müdigkeit, Nachtschweiß und Druck durch die Milz. Ruxolitinib lindert sie, heilen kann nur die allogene Stammzelltransplantation."
  },
  {
    id: "hypersegmentierte-granulozyten", fach: "Hämatologie", loesung: "Hypersegmentierte Granulozyten",
    auch: ["hypersegmentierte Granulozyten", "hypersegmentierte Neutrophile", "Übersegmentierung", "megaloblastäre Anämie", "Rechtsverschiebung", "perniziöse Anämie", "Vitamin-B12-Mangel"],
    befund: ["Zwei Neutrophile mit sehr vielen Kernsegmenten", "Normal wären drei bis fünf"],
    merke: "Ein Neutrophiler mit sechs Segmenten oder mehr als 5 % mit fünf: B12 und Folsäure bestimmen.",
    dd: "Vitamin-B12-Mangel, Folsäuremangel, Chemotherapie, Methotrexat, myelodysplastisches Syndrom",
    mehr: "Die DNA-Bildung ist gestört, Kern und Zytoplasma reifen nicht im Takt. Meist fehlt Vitamin B12 oder Folsäure, dann ist das MCV hoch. In diesem Fall war eine Chemotherapie der Auslöser. Vitamin-B12-Mangel entsteht durch Autoimmungastritis, Magenoperation, Ileumbefall, vegane Ernährung ohne Ersatz und Metformin. Nur er führt zur funikulären Myelose mit Gangunsicherheit. Methylmalonsäure sichert den Mangel. Folsäure allein bessert das Blutbild, die Nervenschäden schreiten aber fort."
  },
  {
    id: "elliptozyten", fach: "Hämatologie", loesung: "Hereditäre Elliptozytose",
    auch: ["Elliptozyten", "Elliptozytose", "hereditäre Elliptozytose", "Ovalozyten", "Ovalozytose"],
    befund: ["Zahlreiche längliche, ovale bis stabförmige Erythrozyten", "Die Enden sind rund, nicht spitz"],
    merke: "Mehr als ein Viertel ovale Zellen und gesund: erbliche Elliptozytose. Spitze Enden wären Sichelzellen.",
    dd: "Eisenmangelanämie, Thalassämie, megaloblastäre Anämie, Sichelzellkrankheit",
    mehr: "Mutationen in Spektrin oder Protein 4.1 stören die seitlichen Verbindungen im Membranskelett. Die Zelle findet nach der Verformung in den Kapillaren nicht in die runde Form zurück. Sie wird autosomal-dominant vererbt und kommt häufiger dort vor, wo Malaria heimisch ist. Die meisten Träger sind beschwerdefrei und fallen zufällig auf. Selten besteht eine Hämolyse mit Ikterus und großer Milz, dann kann eine Splenektomie helfen. Einzelne Elliptozyten bei Eisenmangel heißen Bleistiftzellen."
  },
  {
    id: "eisenmangel-ausstrich", fach: "Hämatologie", loesung: "Eisenmangelanämie (Blutausstrich)",
    auch: ["Eisenmangelanämie", "Eisenmangel", "hypochrome mikrozytäre Anämie", "mikrozytäre Anämie", "Anulozyten", "mikrozytäre hypochrome Anämie"],
    befund: ["Kleine, blasse Erythrozyten mit großer heller Mitte", "Zum Größenvergleich ein Lymphozyt, sein Kern ist größer als die Erythrozyten"],
    merke: "Ein normaler Erythrozyt ist etwa so groß wie der Kern eines kleinen Lymphozyten. Ringe mit schmalem Rand heißen Anulozyten.",
    dd: "Thalassämie, Anämie bei chronischer Entzündung, sideroblastische Anämie, Bleivergiftung",
    mehr: "Häufigste Anämie der Welt. Ferritin sinkt zuerst, es ist aber bei Entzündung falsch hoch, dann hilft die Transferrinsättigung. Der lösliche Transferrinrezeptor steigt. Bei Männern und bei Frauen nach der Menopause steckt bis zum Beweis des Gegenteils eine Blutung im Magen-Darm-Trakt dahinter, also Gastroskopie und Koloskopie. Weitere Ursachen sind starke Menstruation, Schwangerschaft, Zöliakie und Autoimmungastritis. Eisentabletten gibt man morgens nüchtern und nicht mehrmals täglich, bei Unverträglichkeit intravenös."
  },
  {
    id: "ringsideroblasten", fach: "Hämatologie", loesung: "Ringsideroblasten",
    auch: ["Ringsideroblasten", "sideroblastische Anämie", "Ringsideroblast", "refraktäre Anämie mit Ringsideroblasten", "MDS mit Ringsideroblasten", "myelodysplastisches Syndrom", "MDS"],
    befund: ["Eisenfärbung des Knochenmarks", "Blaue Körnchen liegen wie ein Kranz um die Kerne der Erythroblasten"],
    merke: "Eisen im Überfluss, aber am falschen Ort: Es steckt in den Mitochondrien fest.",
    dd: "Myelodysplastisches Syndrom, Bleivergiftung, Isoniazid, Alkohol, Kupfermangel",
    mehr: "Das Eisen wird nicht in das Häm eingebaut und lagert sich in den Mitochondrien rund um den Kern ab. Definiert sind mindestens fünf Körnchen, die mindestens ein Drittel des Kerns umgeben. Beim MDS besteht meist eine SF3B1-Mutation, der Verlauf ist eher günstig. Die angeborene Form betrifft das ALAS2-Gen und spricht oft auf Vitamin B6 an. Weil viel Eisen aufgenommen wird, droht Überladung. Luspatercept senkt beim MDS den Bedarf an Transfusionen."
  },
  {
    id: "thalassaemie-ausstrich", fach: "Hämatologie", loesung: "Thalassämie",
    auch: ["Thalassämie", "Beta-Thalassämie", "Thalassaemia", "Delta-Beta-Thalassämie", "Mittelmeeranämie"],
    befund: ["Ausstrich mit kleinen, ungleich geformten Erythrozyten", "Targetzellen und einzelne kernhaltige rote Vorstufen"],
    merke: "Sehr kleines MCV bei hoher Erythrozytenzahl und normalem Ferritin: Thalassämie, kein Eisenmangel.",
    dd: "Eisenmangelanämie, sideroblastische Anämie, Anämie bei chronischer Entzündung",
    mehr: "Eine Globinkette wird zu wenig gebildet, die überzählige andere fällt aus und zerstört die Zelle. Hier waren Delta- und Beta-Kette betroffen. Die Minorform macht kaum Beschwerden. Die Majorform beginnt im ersten Lebensjahr, wenn fetales Hämoglobin schwindet, mit schwerer Anämie, Bürstenschädel und großer Milz. Behandelt wird mit regelmäßigen Transfusionen und Eisenchelatoren, denn das Eisen schädigt Herz, Leber und Hormondrüsen. Luspatercept, Stammzelltransplantation und Gentherapie sind weitere Möglichkeiten."
  },

  // ---------------------------------------------------------- Labor
  {
    id: "m-gradient", fach: "Labor", loesung: "M-Gradient in der Serumelektrophorese",
    auch: ["M-Gradient", "monoklonale Gammopathie", "Multiples Myelom", "Paraprotein", "Plasmozytom", "MGUS", "Paraproteinämie"],
    befund: ["Schmaler, hoher Gipfel in der Gammafraktion", "Er ist fast so hoch wie das Albumin"],
    merke: "Spitzer Kirchturm: monoklonal. Breiter Hügel: polyklonal, also Entzündung oder Leberzirrhose.",
    dd: "MGUS, Morbus Waldenström, AL-Amyloidose, polyklonale Gammopathie, Fibrinogen im Plasma",
    mehr: "Ein Plasmazellklon bildet immer das gleiche Immunglobulin, das im elektrischen Feld als schmale Bande wandert. Die Immunfixation bestimmt den Typ, am häufigsten IgG Kappa. Freie Leichtketten im Serum gehören dazu, denn ein reines Leichtkettenmyelom zeigt oft keinen Gipfel. Liegt der Wert unter 3 g/dl, sind weniger als 10 % Plasmazellen im Mark und fehlen Organschäden, heißt der Befund MGUS. Pro Jahr geht etwa 1 % davon in ein Myelom oder verwandte Krankheit über."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "riesenzellarteriitis", fach: "Pathologie & Histologie", loesung: "Riesenzellarteriitis (Histologie)",
    auch: ["Riesenzellarteriitis", "Arteriitis temporalis", "Morbus Horton", "Arteriitis cranialis", "RZA", "Riesenzellvaskulitis", "Vaskulitis"],
    befund: ["Querschnitt einer Arterie in der Elastikafärbung", "Wand stark verdickt und entzündet, das Lumen auf einen kleinen Rest eingeengt"],
    merke: "Über 50 Jahre, neuer Schläfenkopfschmerz, Kauschmerz, Sehstörung: sofort Kortison, Biopsie danach.",
    dd: "Arteriosklerose, Takayasu-Arteriitis, primäre ZNS-Vaskulitis, Polyarteriitis nodosa",
    mehr: "Granulomatöse Entzündung großer und mittlerer Arterien mit Lymphozyten, Makrophagen und Riesenzellen entlang der zerstörten Lamina elastica interna. Etwa die Hälfte hat zugleich eine Polymyalgia rheumatica. BSG und CRP sind fast immer deutlich erhöht. Gefürchtet ist die Erblindung durch Verschluss der Ziliararterien. Der Schall der Schläfenarterie zeigt einen dunklen Hof (Halo). Der Befall ist abschnittsweise, deshalb schließt eine negative Biopsie die Krankheit nicht aus. Tocilizumab spart Kortison. An Aortenaneurysmen denken."
  },
  {
    id: "cmv-einschlusskoerper", fach: "Pathologie & Histologie", loesung: "Zytomegalievirus (Eulenaugenzelle)",
    auch: ["Zytomegalievirus", "CMV", "Eulenaugenzelle", "Eulenaugenzellen", "Zytomegalie", "Cytomegalievirus", "CMV-Pneumonie", "Eulenaugen"],
    befund: ["Stark vergrößerte Zelle in der Alveolarwand", "Großer dunkler Einschluss im Kern mit hellem Hof"],
    merke: "Großer Einschluss mit hellem Hof sieht aus wie ein Eulenauge: CMV.",
    dd: "Herpes-simplex-Pneumonie, Adenovirus, Reed-Sternberg-Zelle, Pneumocystis-Pneumonie",
    mehr: "CMV ist ein Herpesvirus und bleibt lebenslang im Körper. Gesunde merken meist nichts oder erleben ein Bild wie bei Mononukleose ohne Angina. Nach Transplantation und bei HIV unter 50 CD4-Zellen drohen Pneumonie, Kolitis und Retinitis (Pizza-Fundus). Bei Erstinfektion in der Schwangerschaft kann das Kind schwerhörig werden, CMV ist die häufigste infektiöse Ursache dafür. Nachweis per PCR und Histologie. Behandelt wird mit Ganciclovir oder Valganciclovir, nach Stammzelltransplantation schützt Letermovir."
  },
  {
    id: "barrett-oesophagus", fach: "Pathologie & Histologie", loesung: "Barrett-Ösophagus (Histologie)",
    auch: ["Barrett-Ösophagus", "Barrett", "Barrett-Metaplasie", "intestinale Metaplasie", "Endobrachyösophagus", "Barrett-Schleimhaut"],
    befund: ["Zylinderepithel statt mehrschichtigem Plattenepithel", "Blau gefärbte Becherzellen in der Alcianblau-Färbung"],
    merke: "Becherzellen gehören in den Darm. In der Speiseröhre bedeuten sie Barrett.",
    dd: "Normale Kardiaschleimhaut, Magenheterotopie, Adenokarzinom",
    mehr: "Jahrelanger saurer Reflux ersetzt das Plattenepithel durch widerstandsfähigeres Zylinderepithel, eine Metaplasie. Risikogruppe sind übergewichtige Männer über 50 Jahre mit langem Sodbrennen. Endoskopisch sieht man lachsfarbene Zungen, beschrieben nach der Prag-Klassifikation. Ohne Dysplasie ist das Karzinomrisiko mit etwa 0,3 % pro Jahr gering, deshalb kontrolliert man in Abständen. Dysplasien und frühe Karzinome werden endoskopisch entfernt, der Rest wird mit Radiofrequenz verödet. Säureblocker lindern die Beschwerden."
  },
  {
    id: "hcc-makro", fach: "Pathologie & Histologie", loesung: "Hepatozelluläres Karzinom",
    auch: ["hepatozelluläres Karzinom", "HCC", "Leberzellkarzinom", "Leberkrebs", "primäres Leberzellkarzinom"],
    befund: ["Großer, knotiger Tumor, der sich über die Schnittfläche vorwölbt", "Daneben Leber mit vielen kleinen Knoten, also Zirrhose"],
    merke: "Zirrhose plus neuer Knoten: HCC. Leberzirrhotiker halbjährlich schallen.",
    dd: "Lebermetastase, cholangiozelluläres Karzinom, Regeneratknoten, Leberzelladenom",
    mehr: "Etwa 80 bis 90 % entstehen in einer Zirrhose, durch Hepatitis B und C, Alkohol oder Fettleber. Hepatitis B kann auch ohne Zirrhose zum Karzinom führen, Aflatoxin erhöht das Risiko. Bei Zirrhose genügt die Bildgebung: starke Anreicherung in der arteriellen Phase, Auswaschen in der venösen. AFP hilft nur begrenzt. Heilend sind Resektion, Ablation und Lebertransplantation in den Milan-Kriterien. Sonst folgen TACE oder Atezolizumab plus Bevacizumab beziehungsweise Durvalumab plus Tremelimumab. Die Hepatitis-B-Impfung beugt vor."
  },
  {
    id: "phaeochromozytom", fach: "Pathologie & Histologie", loesung: "Phäochromozytom",
    auch: ["Phäochromozytom", "Phaeochromozytom", "Nebennierenmarktumor", "Paragangliom"],
    befund: ["Aufgeschnittener rundlicher Tumor der Nebenniere, graurosa mit Einblutung", "Am Rand gelbe Reste der normalen Nebennierenrinde"],
    merke: "Kopfschmerz, Schwitzen, Herzrasen in Anfällen bei Bluthochdruck. Erst Alpha-, dann Betablockade.",
    dd: "Nebennierenrindenkarzinom, Conn-Adenom, Metastase, Panikstörung, Hyperthyreose",
    mehr: "Der Tumor der chromaffinen Zellen schüttet Noradrenalin und Adrenalin aus. Gesucht wird mit freien Metanephrinen im Plasma oder im 24-Stunden-Urin, danach folgt die Bildgebung. Mindestens ein Drittel ist erblich: MEN 2, Von-Hippel-Lindau, NF1 und SDH-Mutationen, deshalb bekommen alle eine genetische Untersuchung. Vor der Operation gibt man 7 bis 14 Tage Phenoxybenzamin oder Doxazosin. Ein Betablocker allein kann eine Krise auslösen. Nicht punktieren."
  },
  {
    id: "sarkoidose-histo", fach: "Pathologie & Histologie", loesung: "Sarkoidose (nicht verkäsende Granulome)",
    auch: ["Sarkoidose", "Morbus Boeck", "epitheloidzellige Granulome", "nicht verkäsende Granulome", "Granulome", "Boeck", "Sarkoidose des Lymphknotens"],
    befund: ["Dicht gepackte, helle, rundliche Granulome im Lymphknoten", "Keine Nekrose in der Mitte"],
    merke: "Nackte Granulome ohne Käse: Sarkoidose. Mit Käse: Tuberkulose.",
    dd: "Tuberkulose, Morbus Crohn, Berylliose, Pilzinfektion, Fremdkörperreaktion",
    mehr: "Ursache unbekannt, CD4-Zellen und Makrophagen bilden Granulome, meist in Lunge und Hiluslymphknoten. Das akute Löfgren-Syndrom mit Fieber, Erythema nodosum, Sprunggelenksarthritis und bihilärer Vergrößerung heilt meist von allein. Granulome bilden Calcitriol, daher die Hyperkalzämie. Gefährlich sind Befall von Herz, Nervensystem und Auge. In der Lavage ist das Verhältnis CD4 zu CD8 erhöht, eine Tuberkulose muss ausgeschlossen sein. Nur bei Organbedrohung oder Beschwerden gibt man Prednisolon, danach Methotrexat oder Infliximab."
  },
  {
    id: "alpha-1-antitrypsinmangel", fach: "Pathologie & Histologie", loesung: "Alpha-1-Antitrypsin-Mangel (Leber)",
    auch: ["Alpha-1-Antitrypsin-Mangel", "Alpha1-Antitrypsinmangel", "AATM", "Alpha-1-Antitrypsinmangel", "A1AT-Mangel", "Antitrypsinmangel"],
    befund: ["Leberzellen voller runder, magentafarbener Kügelchen", "PAS-Färbung nach Diastase, also kein Glykogen"],
    merke: "Junger Nichtraucher mit Emphysem in den Unterlappen, dazu Leberkrankheit: Alpha-1-Antitrypsin messen.",
    dd: "Glykogenspeicher, alkoholische Hepatitis, chronische Hepatitis B, Hämochromatose",
    mehr: "Der Schutzstoff gegen die Elastase der Neutrophilen fehlt in der Lunge, weil das falsch gefaltete Z-Protein in der Leber stecken bleibt. In der Leber entstehen Hepatitis und Zirrhose, in der Lunge ein panlobuläres Emphysem. Schwer betroffen ist der Genotyp PiZZ. In der Elektrophorese ist die Alpha-1-Fraktion klein. Jeder Mensch mit COPD sollte einmal getestet werden. Rauchen ist besonders schädlich. Bei passender Lungenfunktion ersetzt man das Protein wöchentlich per Infusion, bei Zirrhose hilft die Lebertransplantation."
  },
  {
    id: "asbestkoerperchen", fach: "Pathologie & Histologie", loesung: "Asbestose (Asbestkörperchen)",
    auch: ["Asbestose", "Asbestkörperchen", "Asbestlunge", "Asbest", "Ferruginous bodies"],
    befund: ["Braune, stäbchenförmige Gebilde in den Lufträumen", "Verdickte, vernarbte Alveolarsepten mit schwarzem Kohlestaub"],
    merke: "Hanteln aus Eisen und Eiweiß um eine Faser. Plaques an der Pleura sind häufiger als die Fibrose.",
    dd: "Idiopathische Lungenfibrose, Silikose, Anthrakose, exogen-allergische Alveolitis",
    mehr: "Eingeatmete Asbestfasern sind zu lang für die Makrophagen, die sie mit eisenhaltigem Eiweiß umhüllen. Zwischen Kontakt und Krankheit liegen 15 bis 40 Jahre. Folgen sind Fibrose der Unterfelder, Pleuraplaques, Lungenkarzinom und Mesotheliom. Rauchen und Asbest vervielfachen das Risiko für Lungenkrebs. Betroffen sind Beschäftigte aus Werften, Isolierung und Bau. In Deutschland ist Asbest seit 1993 verboten, steckt aber in alten Gebäuden. Der Verdacht auf Berufskrankheit muss gemeldet werden."
  },
  {
    id: "lewy-koerperchen", fach: "Pathologie & Histologie", loesung: "Lewy-Körperchen",
    auch: ["Lewy-Körperchen", "Lewykörperchen", "Morbus Parkinson", "Parkinson", "Parkinson-Krankheit", "Lewy-Körper-Demenz", "idiopathisches Parkinson-Syndrom", "Lewy bodies"],
    befund: ["Nervenzelle der Substantia nigra mit braunem Neuromelanin", "Darin eine runde, rosa Kugel mit hellem Hof (Pfeilspitze)"],
    merke: "Rosa Kugel im braunen Neuron: Alpha-Synuclein.",
    dd: "Marinesco-Körperchen, Neurofibrillenbündel, Negri-Körperchen, Pick-Körper",
    mehr: "Lewy-Körperchen bestehen aus verklumptem Alpha-Synuclein. Beim Morbus Parkinson gehen dopaminerge Zellen der Substantia nigra unter. Symptome treten erst auf, wenn mehr als die Hälfte verloren ist: Bradykinese plus Rigor oder Ruhetremor, zuerst einseitig. Riechstörung, Verstopfung und REM-Schlaf-Verhaltensstörung gehen oft Jahre voraus. Beginnt die Demenz vor oder innerhalb eines Jahres nach den Bewegungsstörungen, heißt sie Lewy-Körper-Demenz. Bei ihr können Neuroleptika lebensgefährlich sein, am ehesten verträgt sie Quetiapin oder Clozapin."
  },
  {
    id: "neurofibrillen", fach: "Pathologie & Histologie", loesung: "Neurofibrillenbündel bei Alzheimer",
    auch: ["Neurofibrillenbündel", "Alzheimer-Fibrillen", "Morbus Alzheimer", "Alzheimer", "Tau-Fibrillen", "Alzheimer-Krankheit", "Neurofibrillen", "Neurofibrilläre Tangles", "Alzheimer-Demenz"],
    befund: ["Nervenzelle des Hippocampus mit flammenförmigem Zellleib", "Faserige, bläuliche Bündel im Zytoplasma (Pfeile)"],
    merke: "Tau in der Zelle, Amyloid daneben. Tau passt besser zur Schwere der Demenz.",
    dd: "Lewy-Körperchen, Pick-Körper, progressive supranukleäre Blickparese, normales Altern",
    mehr: "Übermäßig phosphoryliertes Tau-Protein löst sich von den Mikrotubuli und verklumpt. Die Ausbreitung beginnt im entorhinalen Kortex (Braak-Stadien). Außerhalb der Zellen liegen Plaques aus Beta-Amyloid. Zuerst fallen Gedächtnislücken und Orientierungsstörung auf. Im Liquor ist Amyloid-Beta 42 niedrig und Phospho-Tau hoch, zunehmend helfen auch Bluttests. Cholinesterasehemmer und Memantin lindern. Lecanemab und Donanemab entfernen Amyloid in frühen Stadien, bremsen mäßig und erfordern MRT-Kontrollen wegen Ödemen und Blutungen. ApoE4 erhöht das Risiko."
  },
  {
    id: "amyloidose-kongorot", fach: "Pathologie & Histologie", loesung: "Amyloidose (Kongorot)",
    auch: ["Amyloidose", "Amyloid", "AL-Amyloidose", "Kongorot", "Amyloidablagerung", "gastrointestinale Amyloidose"],
    befund: ["Duodenalschleimhaut mit lachsroten, strukturlosen Ablagerungen", "Kongorot-Färbung"],
    merke: "Kongorot plus polarisiertes Licht: apfelgrün. Rot allein beweist noch nichts.",
    dd: "kollagene Kolitis oder Sprue, Hyalinisierung, Leichtketten-Ablagerungskrankheit",
    mehr: "Falsch gefaltete Proteine lagern sich als Beta-Faltblatt ab. AL entsteht aus Leichtketten bei Plasmazellkrankheit, AA bei chronischer Entzündung, ATTR aus Transthyretin im Alter oder erblich. Hinweise sind nephrotisches Syndrom, dicke Herzwände bei kleinem EKG, große Zunge, Blutungen um die Augen und Karpaltunnelsyndrom beidseits. Biopsiert wird Bauchfett oder Rektum, der Typ muss bestimmt werden. AL behandelt man wie ein Myelom, ATTR mit Tafamidis, Acoramidis oder Vutrisiran, AA über die Grundkrankheit."
  },
  {
    id: "haemosiderose-leber", fach: "Pathologie & Histologie", loesung: "Eisenablagerung der Leber (Hämochromatose)",
    auch: ["Hämochromatose", "Hämosiderose", "Eisenspeicherkrankheit", "Eisenüberladung", "Siderose", "Berliner Blau", "Bronzediabetes"],
    befund: ["Leberbiopsie mit vielen blauen Körnchen in den Leberzellen", "Berliner-Blau-Färbung für dreiwertiges Eisen"],
    merke: "Bronzehaut, Diabetes, Zirrhose. Schmerz an den Grundgelenken II und III ist der frühe Hinweis.",
    dd: "Morbus Wilson (Kupfer), Transfusionssiderose, alkoholische Leberkrankheit, Porphyria cutanea tarda",
    mehr: "Bei der erblichen Form liegt meist die Mutation C282Y im HFE-Gen beidseitig vor. Hepcidin ist zu niedrig, der Darm nimmt ungebremst Eisen auf. Frauen erkranken später, weil die Menstruation Eisen entfernt. Transferrinsättigung über 45 % und hohes Ferritin führen zum Gentest, das MRT misst das Eisen in der Leber. Therapie ist der Aderlass, erst wöchentlich, später mehrmals im Jahr. Vor Zirrhose begonnen, ist die Lebenserwartung normal. Die Blaufärbung selbst verrät die Ursache nicht."
  },
  {
    id: "mallory-koerperchen", fach: "Pathologie & Histologie", loesung: "Mallory-Denk-Körperchen (Steatohepatitis)",
    auch: ["Mallory-Körperchen", "Mallory-Denk-Körperchen", "Mallory-Bodies", "Alkoholhepatitis", "Steatohepatitis", "Fettleberhepatitis", "alkoholisches Hyalin", "Mallory-Hyalin", "Fettleber"],
    befund: ["Aufgeblähte Leberzelle mit einem rosa, seilartig gewundenen Einschluss", "Umgeben von Fettvakuolen"],
    merke: "Rosa Seil in der Ballonzelle. Das AST-ALT-Verhältnis über 2 spricht für Alkohol.",
    dd: "Alpha-1-Antitrypsin-Mangel, Morbus Wilson, primär biliäre Cholangitis",
    mehr: "Die Einschlüsse bestehen aus verklumpten Keratinfilamenten und Ubiquitin. Sie kommen bei alkoholischer und bei stoffwechselbedingter Fettleberhepatitis vor. Zusammen mit Ballonzellen, Neutrophilen und Verfettung zeigen sie eine aktive Schädigung. Die alkoholische Hepatitis beginnt mit Ikterus und Fieber und ist bei einem Maddrey-Score ab 32 lebensgefährlich, dann kann Prednisolon helfen. Grundlage ist der Alkoholverzicht. Bei der metabolischen Form wirken 7 bis 10 % Gewichtsabnahme, dazu neu Resmetirom und Semaglutid."
  },
  {
    id: "kimmelstiel-wilson", fach: "Pathologie & Histologie", loesung: "Diabetische Nephropathie (Kimmelstiel-Wilson)",
    auch: ["diabetische Nephropathie", "Kimmelstiel-Wilson", "Kimmelstiel-Wilson-Glomerulosklerose", "noduläre Glomerulosklerose", "diabetische Glomerulosklerose", "Glomerulosklerose Kimmelstiel-Wilson"],
    befund: ["Zwei Glomeruli mit runden, rosa, zellarmen Knoten", "Die Kapillaren sind an den Rand gedrängt"],
    merke: "Runde Knoten im Glomerulus: Kimmelstiel-Wilson. Frühestes Zeichen ist die Albuminurie.",
    dd: "Amyloidose, Leichtkettenkrankheit, membranoproliferative Glomerulonephritis",
    mehr: "Hoher Blutzucker führt zuerst zur Überfiltration, dann verdicken Basalmembran und Mesangium. Etwa jeder dritte Mensch mit Diabetes entwickelt eine Nierenkrankheit, sie ist der häufigste Grund für Dialyse. Man kontrolliert einmal jährlich Albumin-Kreatinin-Quotient und eGFR. Meist besteht gleichzeitig eine Retinopathie, fehlt sie, sucht man nach anderen Ursachen. Schutz bieten ACE-Hemmer oder Sartan, SGLT2-Hemmer, Finerenon und Semaglutid, dazu gute Einstellung von Blutdruck und Blutzucker."
  },
  {
    id: "membranoese-gn", fach: "Pathologie & Histologie", loesung: "Membranöse Glomerulonephritis",
    auch: ["membranöse Glomerulonephritis", "membranöse Nephropathie", "MGN", "membranöse GN", "membranöse Glomerulopathie"],
    befund: ["Versilberung: schwarze, verdickte Wände der Glomerulumkapillaren", "Keine vermehrten Zellen"],
    merke: "Spikes in der Versilberung und Anti-PLA2R im Blut. Bei Älteren nach einem Tumor suchen.",
    dd: "Minimal-Change-Glomerulopathie, FSGS, Lupusnephritis Klasse V, diabetische Nephropathie",
    mehr: "Häufige Ursache des nephrotischen Syndroms bei Erwachsenen. Antikörper richten sich gegen Podozyten, Immunkomplexe liegen außen an der Basalmembran, zwischen ihnen wachsen die Spikes. Etwa 70 bis 80 % haben Antikörper gegen den Phospholipase-A2-Rezeptor, dann kann die Biopsie entfallen. Sekundär tritt sie bei Tumoren, Hepatitis B, Lupus und NSAR auf. Ein Drittel heilt spontan. Bei hohem Risiko gibt man Rituximab. Besonders oft droht eine Nierenvenenthrombose."
  },
  {
    id: "rpgn-halbmond", fach: "Pathologie & Histologie", loesung: "Rapid-progressive Glomerulonephritis (Halbmond)",
    auch: ["rapid-progressive Glomerulonephritis", "RPGN", "Halbmond-Glomerulonephritis", "extrakapilläre Glomerulonephritis", "rasch progrediente Glomerulonephritis", "Halbmonde", "nekrotisierende Glomerulonephritis"],
    befund: ["Glomerulus mit starker Zellvermehrung, die Kapillarschlingen sind zusammengedrängt", "Ringsum dichtes entzündliches Infiltrat"],
    merke: "Kreatinin verdoppelt in Tagen bis Wochen plus Akanthozyten im Urin: Notfall, Biopsie am selben oder nächsten Tag.",
    dd: "Akute Tubulusnekrose, interstitielle Nephritis, hämolytisch-urämisches Syndrom",
    mehr: "Fibrin tritt durch gerissene Kapillaren in den Kapselraum, dort wuchern Epithelzellen und Makrophagen halbmondförmig. Drei Typen gibt es: Antikörper gegen die Basalmembran (mit Lungenblutung Goodpasture-Syndrom), Immunkomplexe wie bei Lupus und die pauci-immune Form mit ANCA. Man bestimmt ANCA, Anti-GBM, ANA und Komplement sofort. Behandelt wird mit hoch dosiertem Kortison plus Rituximab oder Cyclophosphamid, bei Anti-GBM zusätzlich Plasmapherese. Ohne Therapie droht in Wochen die Dialyse."
  },
  {
    id: "klarzelliges-nzk", fach: "Pathologie & Histologie", loesung: "Klarzelliges Nierenzellkarzinom (Histologie)",
    auch: ["klarzelliges Nierenzellkarzinom", "Nierenzellkarzinom", "ccRCC", "klarzelliges NZK", "Hypernephrom", "Nierenkarzinom", "Clear cell renal cell carcinoma"],
    befund: ["Zellen mit leerem, klarem Zytoplasma und kleinen Kernen", "Dazwischen ein zartes Netz aus Kapillaren"],
    merke: "Klar, weil Fett und Glykogen beim Einbetten herausgelöst werden. Schlüsselgen: VHL auf Chromosom 3p.",
    dd: "Chromophobes Nierenzellkarzinom, papilläres Nierenzellkarzinom, Onkozytom, Nebennierenrindentumor",
    mehr: "Mit etwa 75 % der häufigste Typ. Fällt VHL aus, wird der Faktor HIF nicht mehr abgebaut, die Zelle verhält sich wie bei Sauerstoffmangel und bildet viel VEGF. Daher ist der Tumor so gefäßreich und wächst gern in die Nierenvene ein. Er kann Erythropoetin, PTHrP und andere Hormone bilden und metastasiert in Lunge und Knochen, manchmal nach vielen Jahren. Therapie sind Operation, Checkpoint-Hemmer, VEGF-Hemmer und der HIF-2-alpha-Hemmer Belzutifan."
  },
  {
    id: "seminom", fach: "Pathologie & Histologie", loesung: "Seminom",
    auch: ["Seminom", "Hodentumor", "Hodenkrebs", "Keimzelltumor des Hodens", "Hodenkarzinom", "Seminom des Hodens"],
    befund: ["Aufgeschnittener Hoden, fast ganz ersetzt durch einen gelappten Tumor", "Einheitlich cremefarben, ohne größere Blutungen oder Zysten"],
    merke: "Homogen und cremig: Seminom. Bunt mit Blut und Zysten: Nichtseminom. AFP ist beim reinen Seminom nie erhöht.",
    dd: "Embryonales Karzinom, Teratom, Hodenlymphom, Leydigzelltumor",
    mehr: "Häufigster bösartiger Tumor junger Männer sind Keimzelltumoren, das Seminom trifft vor allem 30- bis 45-Jährige. Leitsymptom ist die schmerzlose, harte Vergrößerung. Hodenhochstand ist der wichtigste Risikofaktor. Beta-hCG kann erhöht sein. Der Hoden wird über die Leiste entfernt, nie über das Skrotum. Vorher bietet man das Einfrieren von Spermien an. Seminome sind sehr empfindlich für Bestrahlung und Cisplatin, auch im metastasierten Stadium wird die große Mehrheit geheilt."
  },
  {
    id: "papillaeres-sd-karzinom", fach: "Pathologie & Histologie", loesung: "Papilläres Schilddrüsenkarzinom",
    auch: ["papilläres Schilddrüsenkarzinom", "Schilddrüsenkarzinom", "PTC", "papilläres SD-Karzinom", "Schilddrüsenkrebs"],
    nicht: ["medullär", "follikulär", "anaplastisch"],
    befund: ["Dicht liegende Zellen mit ovalen, hellen Kernen", "Kernkerben wie bei Kaffeebohnen und Einschlüsse im Kern"],
    merke: "Kernkerben, Kerneinschlüsse, Milchglaskerne und Psammomkörper.",
    dd: "Follikuläre Neoplasie, Hashimoto-Thyreoiditis, medulläres Schilddrüsenkarzinom, NIFTP",
    mehr: "Mit etwa 80 % der häufigste Schilddrüsenkrebs, meist bei Frauen zwischen 30 und 50 Jahren. Risikofaktor ist Bestrahlung im Kindesalter, häufig findet man die Mutation BRAF V600E. Er streut früh in Halslymphknoten und hat trotzdem eine sehr gute Prognose. Therapie ist je nach Größe Lappenentfernung oder Thyreoidektomie, danach je nach Risiko Radiojod. Tumormarker ist Thyreoglobulin. Kleine Mikrokarzinome unter 1 cm kann man bei passenden Bedingungen beobachten."
  },
  {
    id: "aspergillus-histo", fach: "Pathologie & Histologie", loesung: "Invasive Aspergillose",
    auch: ["Aspergillose", "invasive Aspergillose", "Aspergillus", "Aspergillus fumigatus", "pulmonale Aspergillose", "Aspergilluspneumonie", "Schimmelpilzinfektion"],
    befund: ["Schwarz gefärbte, septierte Pilzfäden im Lungengewebe", "Verzweigung im spitzen Winkel von etwa 45 Grad"],
    merke: "Spitz (45 Grad) und septiert: Aspergillus. Breit, bandartig und rechtwinklig: Mucor.",
    dd: "Mukormykose, Candidose, Fusariose, Nokardiose",
    mehr: "Die Sporen atmet jeder ein. Bei langer Neutropenie, nach Stammzelltransplantation, hoch dosiertem Kortison oder schwerer Influenza wachsen die Fäden in Gefäße und lösen Infarkte aus. Im CT sieht man einen Knoten mit Milchglassaum (Halo), später eine Sichel aus Luft. Galactomannan in Lavage oder Serum und die Kultur helfen. Therapie ist Isavuconazol oder Voriconazol, bei Resistenz liposomales Amphotericin B. Davon zu unterscheiden sind Aspergillom in einer Höhle und die allergische Form ABPA."
  },
  {
    id: "schwannom-histo", fach: "Pathologie & Histologie", loesung: "Schwannom (Verocay-Körper)",
    auch: ["Schwannom", "Neurinom", "Verocay-Körper", "Verocay-Körperchen", "Antoni A", "Neurilemmom"],
    befund: ["Spindelige Kerne, in Reihen wie Palisaden angeordnet", "Dazwischen kernfreie rosa Bänder"],
    merke: "Kerne stehen Spalier: Verocay-Körper im Antoni-A-Gebiet. Antoni B ist locker und zellarm.",
    dd: "Neurofibrom, Leiomyom, maligner Nervenscheidentumor, Meningeom",
    mehr: "Gutartiger Tumor der Schwann-Zellen mit Kapsel, S100-positiv. Er schiebt den Nerv zur Seite und lässt sich deshalb meist herausschälen, ein Neurofibrom durchwächst ihn dagegen. Häufigster Ort im Schädel ist der N. vestibularis, sonst Hals, Gliedmaßen und Spinalwurzeln, dort als Sanduhrtumor. Beim Beklopfen kribbelt es im Versorgungsgebiet (Tinel-Zeichen). Mehrere Schwannome weisen auf NF2 oder Schwannomatose hin. Eine Entartung ist sehr selten."
  },
  {
    id: "dcis", fach: "Pathologie & Histologie", loesung: "Duktales Carcinoma in situ (kribriform)",
    auch: ["DCIS", "duktales Carcinoma in situ", "intraduktales Karzinom", "kribriformes DCIS", "duktales Karzinom in situ", "Carcinoma in situ der Mamma", "Mammakarzinom in situ"],
    befund: ["Milchgänge, gefüllt mit dunklen, dicht liegenden Zellen", "Ausgestanzte runde Löcher wie in einem Sieb, die Gangwand ist erhalten"],
    merke: "Gang voll, Wand heil: in situ. In der Mammographie gruppierter Mikrokalk.",
    dd: "Atypische duktale Hyperplasie, invasives Mammakarzinom, lobuläre Neoplasie",
    mehr: "Die Tumorzellen haben die Basalmembran noch nicht durchbrochen. Meist wird es beim Screening als Mikrokalk entdeckt, tastbar ist es selten. Ein Teil würde ohne Therapie invasiv, bei wem, lässt sich nicht sicher vorhersagen. Nach der Vakuumbiopsie wird brusterhaltend mit freiem Rand operiert, danach folgt meist die Bestrahlung, bei großer Ausdehnung die Mastektomie. Bei Hormonrezeptoren kann Tamoxifen das Rückfallrisiko senken. Die Prognose ist ausgezeichnet. Sitzt es in der Mamille, entsteht der Morbus Paget."
  },
  {
    id: "fibroadenom", fach: "Pathologie & Histologie", loesung: "Fibroadenom der Brust",
    auch: ["Fibroadenom", "Fibroadenom der Mamma", "Mammafibroadenom", "intrakanalikuläres Fibroadenom", "Fibroadenom der Brust"],
    befund: ["Gelapptes, helles Bindegewebe", "Dazwischen schmale, zusammengedrückte und verzweigte Drüsengänge"],
    merke: "Breast Mouse: prall, glatt, rutscht unter dem Finger weg.",
    dd: "Phylloides-Tumor, Mammakarzinom, Hamartom, Zyste",
    mehr: "Häufigster gutartiger Brusttumor, meist zwischen 15 und 35 Jahren. Er mischt Bindegewebe und Drüsen und reagiert auf Hormone, wächst also in der Schwangerschaft und schrumpft nach der Menopause. Im Schall ist er oval, glatt begrenzt und liegt quer, im Röntgen verkalkt er später popcornartig. Eine Stanzbiopsie sichert unklare Befunde. Entfernen muss man ihn nur bei schnellem Wachstum, Größe über etwa 3 cm oder auf Wunsch. Rasches Wachstum spricht für einen Phylloides-Tumor."
  },
  {
    id: "oligodendrogliom", fach: "Pathologie & Histologie", loesung: "Oligodendrogliom",
    auch: ["Oligodendrogliom", "Oligodendrogliom ZNS", "Spiegeleizellen", "Honigwabenmuster"],
    befund: ["Runde Kerne mit hellem Hof, wie Spiegeleier", "Feine, verzweigte Kapillaren dazwischen"],
    merke: "Spiegeleier im Maschendraht: Oligodendrogliom. Dazu Verkalkungen und epileptische Anfälle.",
    dd: "Astrozytom, klarzelliges Ependymom, zentrales Neurozytom, Metastase eines klarzelligen Karzinoms",
    mehr: "Der Tumor wächst im Großhirnmark, meist frontal bei Erwachsenen zwischen 40 und 50 Jahren. Oft ist ein epileptischer Anfall das erste Zeichen. Heute wird er molekular festgelegt: IDH-Mutation plus Verlust von 1p und 19q. Der helle Hof ist ein Artefakt der Fixierung, im Schnellschnitt fehlt er. Behandelt wird mit Operation, danach Bestrahlung und PCV-Chemotherapie, bei niedrigem Grad kommt auch Vorasidenib infrage. Die Prognose ist besser als bei anderen diffusen Gliomen, viele leben länger als 10 Jahre."
  },
  {
    id: "kleinzelliges-bronchialkarzinom", fach: "Pathologie & Histologie", loesung: "Kleinzelliges Bronchialkarzinom",
    auch: ["kleinzelliges Bronchialkarzinom", "kleinzelliges Lungenkarzinom", "SCLC", "Kleinzeller", "Haferzellkarzinom", "kleinzelliges Karzinom", "Lungenkarzinom"],
    befund: ["Dicht gepackte, dunkle, längliche Kerne fast ohne Zytoplasma", "Kerne schmiegen sich aneinander und sind teils gequetscht"],
    merke: "Klein, dunkel, zentral, geraucht. Paraneoplasie: SIADH, Cushing, Lambert-Eaton.",
    dd: "Lymphom, Karzinoid, Merkelzellkarzinom, Plattenepithelkarzinom, Ewing-Sarkom",
    mehr: "Neuroendokriner Tumor mit sehr hoher Teilungsrate, TP53 und RB1 sind fast immer ausgefallen. Er sitzt zentral, verursacht oft eine obere Einflussstauung und hat bei Diagnose meist schon metastasiert. Marker sind Synaptophysin, CD56 und NSE. Deshalb operiert man selten. Im begrenzten Stadium kombiniert man Cisplatin, Etoposid und Bestrahlung, danach Durvalumab. Im fortgeschrittenen Stadium gibt man Chemotherapie plus PD-L1-Hemmer, im Rückfall Tarlatamab. Das Ansprechen ist gut, Rückfälle sind häufig."
  },
  {
    id: "uterusmyom-makro", fach: "Pathologie & Histologie", loesung: "Leiomyom (Schnittfläche)",
    auch: ["Leiomyom", "Myom", "Uterusmyom", "Uterus-Leiomyom", "Gebärmuttermyom"],
    befund: ["Kugeliger, scharf begrenzter Knoten, in der Mitte durchgeschnitten", "Weiße, wirbelige Schnittfläche wie ein Wollknäuel"],
    merke: "Weiß, fest, gewirbelt. Weich, gelblich und mit Nekrosen: an ein Leiomyosarkom denken.",
    dd: "Leiomyosarkom, Adenomyom, Fibrom des Ovars",
    mehr: "Unter dem Mikroskop kreuzen sich Bündel glatter Muskelzellen mit zigarrenförmigen Kernen, Teilungen sind selten. Etwa 70 % haben eine MED12-Mutation. In der Schwangerschaft kann der Knoten einbluten und absterben (rote Degeneration), das schmerzt plötzlich. Sarkome entstehen fast immer neu und nicht aus einem Myom. Weil man sie vor der Operation nicht sicher erkennt, sollte ein Myom nicht ungeschützt im Bauchraum zerkleinert werden. Leiomyome kommen auch in Haut und Magen-Darm-Trakt vor."
  },
  {
    id: "teratom-makro", fach: "Pathologie & Histologie", loesung: "Reifes zystisches Teratom (Makroskopie)",
    auch: ["Teratom", "reifes Teratom", "Dermoidzyste", "Dermoid", "reifes zystisches Teratom", "zystisches Teratom"],
    nicht: ["Epidermoid"],
    befund: ["Aufgeschnittene Zyste, innen glatt wie Haut", "Haarbüschel wachsen aus der Wand"],
    merke: "Haare im Eierstock: Dermoid. Im Ovar meist gutartig, im Hoden Erwachsener immer als bösartig behandeln.",
    dd: "Muzinöses Zystadenom, Endometriom, unreifes Teratom",
    mehr: "Der Name kommt vom griechischen Wort für Ungeheuer. Alle drei Keimblätter können vertreten sein: Haut und Hirngewebe, Knorpel und Fett, Darm- und Bronchialepithel. Besteht der Tumor fast nur aus Schilddrüse, heißt er Struma ovarii und kann eine Hyperthyreose auslösen. Unreife Teratome enthalten embryonales Gewebe, sind bösartig und treffen junge Frauen. Beim Baby sitzt das Teratom am häufigsten am Steißbein. Eine Spätkomplikation des reifen Teratoms ist das Plattenepithelkarzinom, aber nur in 1 bis 2 %."
  },
  {
    id: "wilms-tumor", fach: "Pathologie & Histologie", loesung: "Nephroblastom (Wilms-Tumor)",
    auch: ["Nephroblastom", "Wilms-Tumor", "Wilmstumor", "Wilms"],
    befund: ["Aufgeschnittene Niere, fast ganz ersetzt durch einen hellen, runden Tumor", "Bindegewebige Septen unterteilen ihn, er wölbt sich ins Nierenbecken"],
    merke: "Kind um drei Jahre, dicker Bauch beim Baden aufgefallen. Nicht ständig tasten, nicht biopsieren: Rupturgefahr.",
    dd: "Neuroblastom, mesoblastisches Nephrom, Hydronephrose, polyzystische Nieren",
    mehr: "Häufigster Nierentumor im Kindesalter, aufgebaut aus Blastem, Epithel und Stroma. Er überschreitet selten die Mittellinie, das Neuroblastom dagegen oft. Bei WAGR-Syndrom, Denys-Drash-Syndrom und Beckwith-Wiedemann-Syndrom ist das Risiko erhöht, deshalb werden diese Kinder regelmäßig geschallt. Metastasen gehen in die Lunge. In Europa wird zuerst einige Wochen Chemotherapie gegeben, dann operiert. Etwa 90 % der Kinder werden geheilt."
  },
  {
    id: "pneumocystis", fach: "Pathologie & Histologie", loesung: "Pneumocystis jirovecii",
    auch: ["Pneumocystis jirovecii", "Pneumocystis", "PJP", "PcP", "Pneumocystis-Pneumonie", "Pneumocystis-jirovecii-Pneumonie", "Pneumocystis carinii"],
    befund: ["Blau angefärbte, runde bis becherförmige Zysten", "Manche sehen aus wie eingedrückte Tischtennisbälle"],
    merke: "HIV unter 200 CD4-Zellen, trockener Husten, Luftnot, LDH hoch: PCP.",
    dd: "Histoplasma, Kryptokokken, Candida, CMV-Pneumonie",
    mehr: "Der Pilz füllt die Alveolen mit schaumigem Material. Die Lunge klingt oft unauffällig, während die Sättigung bei Belastung stark fällt. Im CT findet sich zentrales Milchglas mit freiem Rand. Beta-D-Glukan ist hoch, bewiesen wird der Erreger aus der Lavage. Er lässt sich nicht anzüchten und spricht auf Azole nicht an. Behandelt wird mit hoch dosiertem Cotrimoxazol über drei Wochen, bei Sauerstoffmangel plus Prednisolon. Gefährdet sind auch Menschen unter Kortison, Rituximab oder nach Transplantation, sie erhalten vorbeugend Cotrimoxazol."
  },
  {
    id: "histoplasmose", fach: "Pathologie & Histologie", loesung: "Histoplasmose",
    auch: ["Histoplasmose", "Histoplasma capsulatum", "Histoplasma"],
    befund: ["Viele kleine, ovale, schwarz gefärbte Hefen in Haufen", "Grocott-Versilberung, einzelne sprossen"],
    merke: "Fledermaushöhle oder Vogelkot plus Lungenkrankheit nach Amerikareise: Histoplasma.",
    dd: "Leishmaniose, Pneumocystis, Kryptokokkose, Tuberkulose, Sarkoidose",
    mehr: "Dimorpher Pilz: im Boden Schimmel, im warmen Körper Hefe. Er lebt in Makrophagen und kommt vor allem in den Tälern von Ohio und Mississippi, in Mittel- und Südamerika sowie Afrika vor. Meist verläuft die Infektion wie eine Grippe und hinterlässt Verkalkungen. Bei HIV streut sie in Leber, Milz, Knochenmark und Haut. Chronisch ähnelt sie einer Tuberkulose. Der Antigennachweis im Urin geht schnell. Leichte Fälle behandelt man mit Itraconazol, schwere zuerst mit liposomalem Amphotericin B."
  },

  // ---------------------------------------------------------- Gastroenterologie & Endoskopie
  {
    id: "colitis-ulcerosa", fach: "Gastroenterologie & Endoskopie", loesung: "Colitis ulcerosa",
    auch: ["Colitis ulcerosa", "CU", "ulzerative Colitis", "Kolitis ulcerosa", "chronisch entzündliche Darmerkrankung"],
    befund: ["Schleimhaut gerötet und feinkörnig", "Die Gefäßzeichnung fehlt, einzelne blutige Stellen"],
    merke: "Beginnt im Rektum, steigt ohne Lücke auf, nur die Schleimhaut ist betroffen. Morbus Crohn springt und geht durch die ganze Wand.",
    dd: "Morbus Crohn, infektiöse Kolitis, ischämische Kolitis, NSAR-Kolopathie",
    mehr: "Leitsymptom sind blutig-schleimige Durchfälle mit Drang. Außerhalb des Darms treten Gelenkschmerzen, Erythema nodosum, Uveitis und die primär sklerosierende Cholangitis auf. Vor der Diagnose müssen Infekte ausgeschlossen sein. Calprotectin hilft bei der Verlaufskontrolle. Leichte Formen behandelt man mit Mesalazin, auch als Zäpfchen, Schübe mit Budesonid oder Prednisolon. Danach kommen Biologika und JAK-Hemmer. Die Entfernung von Dickdarm und Rektum heilt. Wegen des Krebsrisikos wird ab dem achten Jahr regelmäßig gespiegelt."
  },
  {
    id: "zoeliakie", fach: "Gastroenterologie & Endoskopie", loesung: "Zöliakie",
    auch: ["Zöliakie", "einheimische Sprue", "glutensensitive Enteropathie", "Sprue", "Glutenunverträglichkeit", "Coeliakie"],
    befund: ["Falten im Duodenum mit gekerbtem Rand", "Feine Risse in der Schleimhaut zwischen den Falten"],
    merke: "Kerben wie an einer Jakobsmuschel. Vor der Diagnose auf keinen Fall glutenfrei essen.",
    dd: "Giardiasis, Autoimmunenteropathie, tropische Sprue, Morbus Crohn, Olmesartan-Enteropathie",
    mehr: "Gluten aus Weizen, Roggen und Gerste löst bei Trägern von HLA-DQ2 oder DQ8 eine Autoimmunreaktion aus. Die Zotten schwinden, die Krypten vertiefen sich (Marsh-Klassifikation). Klassisch sind Durchfall und Gedeihstörung, häufiger aber nur Eisenmangel, Osteoporose oder erhöhte Leberwerte. Gesucht wird mit Transglutaminase-IgA und Gesamt-IgA, denn ein IgA-Mangel verfälscht das Ergebnis. Therapie ist die lebenslange glutenfreie Ernährung. Verwandt sind Dermatitis herpetiformis und Typ-1-Diabetes, selten entsteht ein T-Zell-Lymphom."
  },
  {
    id: "fap", fach: "Gastroenterologie & Endoskopie", loesung: "Familiäre adenomatöse Polyposis",
    auch: ["familiäre adenomatöse Polyposis", "FAP", "Polyposis coli", "adenomatöse Polyposis", "familiäre Adenomatosis coli", "Gardner-Syndrom"],
    befund: ["Entferntes Kolon, aufgeschnitten", "Die ganze Schleimhaut ist mit Hunderten kleiner Polypen übersät"],
    merke: "Über 100 Adenome: FAP. Ohne Operation Karzinom bei fast allen, im Mittel mit etwa 40 Jahren.",
    dd: "MUTYH-assoziierte Polyposis, Lynch-Syndrom, Peutz-Jeghers-Syndrom, juvenile Polyposis, Pseudopolypen bei Colitis",
    mehr: "Mutation im Tumorsuppressorgen APC auf Chromosom 5q, autosomal-dominant, bei etwa einem Viertel neu entstanden. Die Polypen erscheinen meist in der Pubertät. Außerhalb des Darms finden sich Pigmentflecken der Netzhaut (CHRPE), Osteome, Epidermoidzysten und Desmoide, das heißt Gardner-Syndrom. Mit Hirntumor spricht man vom Turcot-Syndrom. Der Dickdarm wird vorbeugend entfernt, meist zwischen Jugend und 25 Jahren. Danach sind Duodenum und Papille der gefährlichste Ort und werden regelmäßig gespiegelt."
  },
  {
    id: "kolonpolyp", fach: "Gastroenterologie & Endoskopie", loesung: "Kolonpolyp (gestieltes Adenom)",
    auch: ["Kolonpolyp", "Dickdarmpolyp", "Kolonadenom", "Darmpolyp", "Adenom", "Polyp", "tubuläres Adenom", "gestielter Polyp"],
    befund: ["Rundlicher Polyp auf kurzem Stiel", "Die Oberfläche ist himbeerartig gefurcht"],
    merke: "Je größer, je villöser, desto gefährlicher. Jeder Polyp wird entfernt und untersucht.",
    dd: "Hyperplastischer Polyp, serratiertes Adenom, Karzinom, Lipom, entzündlicher Pseudopolyp",
    mehr: "Etwa jeder dritte Mensch über 55 Jahren hat Adenome. Über Mutationen in APC, KRAS und TP53 entsteht in rund zehn Jahren ein Karzinom. Diese lange Vorlaufzeit macht die Vorsorge so wirksam. Mit der Schlinge wird der Polyp in einer Sitzung entfernt. In Deutschland haben Frauen und Männer ab 50 Jahren Anspruch auf die Vorsorgekoloskopie oder alternativ den immunologischen Stuhltest. Die Kontrolle richtet sich nach Zahl, Größe und Feingewebe. Komplikationen sind Nachblutung und selten Perforation."
  },
  {
    id: "kolondivertikel", fach: "Gastroenterologie & Endoskopie", loesung: "Kolondivertikel",
    auch: ["Kolondivertikel", "Divertikulose", "Divertikel", "Sigmadivertikulose", "Sigmadivertikel", "Dickdarmdivertikel"],
    befund: ["Zwei runde Öffnungen in der Darmwand", "Umliegende Schleimhaut unauffällig, ohne Entzündung"],
    merke: "Divertikulose ist harmlos, bis sie sich entzündet oder blutet. Divertikulitis heißt Linksappendizitis.",
    dd: "Kolonkarzinom, Divertikulitis, Angiodysplasie, chronisch entzündliche Darmerkrankung",
    mehr: "Schleimhaut stülpt sich dort durch die Muskelschicht, wo Gefäße eintreten, es sind also falsche Divertikel. In Europa sitzen sie vor allem im Sigma. Mit 70 Jahren hat sie etwa jeder zweite. Bei der Divertikulitis bestehen Schmerz im linken Unterbauch, Fieber und hohes CRP, Diagnose per Schall oder CT. Unkomplizierte Fälle heilen oft ohne Antibiotika. Die Divertikelblutung ist schmerzlos und hört meist von selbst auf. Nüsse und Körner muss man nicht meiden, Ballaststoffe und Bewegung schützen."
  },
  {
    id: "ulcus-duodeni", fach: "Gastroenterologie & Endoskopie", loesung: "Ulcus duodeni",
    auch: ["Ulcus duodeni", "Duodenalulkus", "Zwölffingerdarmgeschwür", "Ulkus", "gastroduodenales Ulkus", "peptisches Ulkus", "Ulcus"],
    befund: ["Flacher Schleimhautdefekt mit gelblichem Fibrinbelag", "Dunkle Punkte als Reste einer Blutung"],
    merke: "Duodenum: Nüchternschmerz, nachts, besser durch Essen. Magen: Schmerz direkt nach dem Essen.",
    dd: "Magenkarzinom, Morbus Crohn, Zollinger-Ellison-Syndrom, Refluxkrankheit",
    mehr: "Ursachen sind Helicobacter pylori und NSAR, zusammen verantwortlich für die meisten Fälle. Komplikationen sind Blutung mit Teerstuhl, Perforation mit freier Luft und Stenose. Die Forrest-Klassifikation beschreibt das Blutungsrisiko: Ia spritzend bis III ohne Blutungszeichen. Duodenalulzera sind fast nie bösartig, Magenulzera muss man biopsieren und nach Abheilung kontrollieren. Behandelt wird mit Protonenpumpenhemmer und bei Nachweis mit Eradikation von Helicobacter, bevorzugt als Bismut-Vierfachtherapie. Der Erfolg wird nach mindestens vier Wochen getestet."
  },
  {
    id: "soor-oesophagitis", fach: "Gastroenterologie & Endoskopie", loesung: "Soorösophagitis",
    auch: ["Soorösophagitis", "Candida-Ösophagitis", "Candidaösophagitis", "Ösophaguskandidose", "Ösophagussoor", "Speiseröhrensoor", "Candidose des Ösophagus", "Candida-Oesophagitis"],
    befund: ["Viele weiße, fleckige Beläge auf der Schleimhaut der Speiseröhre", "Dazwischen gerötete Schleimhaut"],
    merke: "Weiße Beläge, nicht wegspülbar, Schmerz beim Schlucken: Candida. Immer nach der Abwehrschwäche fragen und HIV testen.",
    dd: "Eosinophile Ösophagitis, Refluxösophagitis, Herpes- oder CMV-Ösophagitis, Glykogenakanthose",
    mehr: "Candida albicans gehört bei vielen Menschen zur normalen Mundflora. Begünstigend wirken HIV, Diabetes, Chemotherapie, Kortison (auch inhaliert), Antibiotika und Säureblocker. Bei HIV gilt die Soorösophagitis als AIDS-definierend. Beschwerden sind Schluckschmerz und Druck hinter dem Brustbein, Mundsoor kann fehlen. Bei typischem Bild und bekannter Abwehrschwäche behandelt man direkt mit Fluconazol über zwei bis drei Wochen. Lokale Mittel genügen nicht. Tritt keine Besserung ein, wird endoskopiert und nach Viren gesucht."
  },
  {
    id: "eosinophile-oesophagitis", fach: "Gastroenterologie & Endoskopie", loesung: "Eosinophile Ösophagitis",
    auch: ["eosinophile Ösophagitis", "EoE", "Ringösophagus", "eosinophile Oesophagitis", "Trachealisierung des Ösophagus"],
    befund: ["Viele konzentrische Ringe in der Speiseröhre", "Aussehen wie eine Luftröhre"],
    merke: "Junger Mann mit Allergien, dem das Fleisch stecken bleibt: EoE.",
    dd: "Refluxkrankheit, Achalasie, Schatzki-Ring, Ösophaguskarzinom, Soorösophagitis",
    mehr: "Chronische Entzündung durch eine Typ-2-Immunreaktion, meist auf Nahrungsmittel wie Milch und Weizen. Typisch sind Ringe, Längsfurchen, weiße Exsudate und eine Schleimhaut, die leicht einreißt. Bei Kindern stehen Bauchschmerz und Essensverweigerung im Vordergrund. Diagnostiziert wird ab 15 Eosinophilen pro Gesichtsfeld, auch bei normalem Aussehen sind Biopsien nötig. Zur Wahl stehen Budesonid als Schmelztablette, Säureblocker, Weglassdiät und Dupilumab. Enge Stellen werden vorsichtig aufgedehnt. Ohne Therapie vernarbt die Speiseröhre."
  },
  {
    id: "oesophaguskarzinom", fach: "Gastroenterologie & Endoskopie", loesung: "Ösophaguskarzinom",
    auch: ["Ösophaguskarzinom", "Speiseröhrenkrebs", "Adenokarzinom des Ösophagus", "Barrett-Karzinom", "AEG-Tumor", "Oesophaguskarzinom", "Speiseröhrenkarzinom"],
    befund: ["Höckeriger Tumor, der in die Lichtung der Speiseröhre ragt", "Lage am Übergang zum Magen"],
    merke: "Schluckstörung erst für Festes, dann für Flüssiges, dazu Gewichtsverlust: Endoskopie in Tagen, nicht Wochen.",
    dd: "Peptische Stenose, Achalasie, eosinophile Ösophagitis, Kardiakarzinom des Magens",
    mehr: "Es gibt zwei Arten. Das Adenokarzinom sitzt unten und entsteht durch Reflux, Barrett-Schleimhaut und Übergewicht. Das Plattenepithelkarzinom sitzt höher und hängt mit Rauchen, Alkohol und Verätzung zusammen. Beschwerden kommen spät, weil die Speiseröhre dehnbar ist. Zum Staging gehören Endosonographie, CT und PET-CT. Frühe Tumoren werden endoskopisch entfernt, lokal fortgeschrittene erhalten Chemotherapie (Adenokarzinom) oder Radiochemotherapie und dann die Operation. Bei Metastasen kombiniert man Chemotherapie mit Checkpoint-Hemmern, bei Enge hilft ein Stent."
  },
  {
    id: "linitis-plastica", fach: "Gastroenterologie & Endoskopie", loesung: "Linitis plastica (diffuses Magenkarzinom)",
    auch: ["Linitis plastica", "diffuses Magenkarzinom", "Magenkarzinom", "szirrhöses Magenkarzinom", "Magenkrebs", "Linitis"],
    befund: ["Grobe, starre und verdickte Magenfalten", "Schleimhaut unregelmäßig, leicht blutend, der Magen entfaltet sich nicht"],
    merke: "Der Magen wird zur Lederflasche. Oberflächliche Biopsien sind oft negativ, also tief und mehrfach entnehmen.",
    dd: "Morbus Ménétrier, Magenlymphom, Lymphozytäre Gastritis, Metastase eines Mammakarzinoms",
    mehr: "Siegelringzellen durchwachsen die ganze Wand, ohne einen deutlichen Tumor zu bilden. Betroffen sind oft jüngere Menschen. Beschwerden sind frühes Sättigungsgefühl, Gewichtsverlust und Erbrechen. Bei familiärer Häufung prüft man das Gen CDH1, das auch lobulären Brustkrebs begünstigt. Metastasen im Bauchfell und in den Eierstöcken (Krukenberg-Tumor) sind häufig, deshalb gehört eine Bauchspiegelung zum Staging. Behandelt wird mit perioperativer Chemotherapie und Gastrektomie, die Prognose ist schlechter als beim intestinalen Typ."
  },
  {
    id: "magenkarzinom-makro", fach: "Gastroenterologie & Endoskopie", loesung: "Magenkarzinom (Operationspräparat)",
    auch: ["Magenkarzinom", "Magenkrebs", "Adenokarzinom des Magens", "ulzeriertes Magenkarzinom", "exulzeriertes Magenkarzinom", "Siegelringzellkarzinom"],
    befund: ["Tiefes Geschwür mit dunklem Grund und aufgeworfenem Rand", "Die Falten brechen vor dem Rand ab"],
    merke: "Gutartig: ausgestanzt, Falten laufen bis an den Rand. Bösartig: Randwall, Falten enden vorher. Biopsieren muss man beide.",
    dd: "Ulcus ventriculi, Magenlymphom, GIST",
    mehr: "Hier lag ein Siegelringzellkarzinom bei einer 40-jährigen Frau vor. Wichtigster Risikofaktor ist Helicobacter pylori, dazu Rauchen, gepökelte Kost, Autoimmungastritis und familiäre Belastung. Fernzeichen sind der Virchow-Lymphknoten links über dem Schlüsselbein und Metastasen am Nabel (Sister-Mary-Joseph-Knoten). Vor der Therapie bestimmt man HER2, PD-L1, Mikrosatellitenstatus und Claudin 18.2. Lokal fortgeschrittene Tumoren erhalten FLOT vor und nach der Operation. Die Eradikation von Helicobacter senkt das Risiko."
  },
  {
    id: "gist", fach: "Gastroenterologie & Endoskopie", loesung: "Gastrointestinaler Stromatumor (GIST)",
    auch: ["GIST", "gastrointestinaler Stromatumor", "Stromatumor", "submuköser Tumor", "GIST des Magens"],
    befund: ["Kugelige Vorwölbung im Magen", "Die Schleimhaut darüber ist glatt und intakt"],
    merke: "Glatte Schleimhaut über einer Kugel: Der Tumor sitzt in der Wand. Biopsie von oben trifft oft nur Gesundes.",
    dd: "Leiomyom, Lipom, neuroendokriner Tumor, ektopes Pankreas, Impression von außen",
    mehr: "Der Tumor stammt von den Cajal-Zellen, den Schrittmachern der Darmbewegung. Etwa 60 % sitzen im Magen. Kennzeichen sind CD117 (KIT) und DOG1. Meist liegt eine Mutation in KIT oder PDGFRA vor. Er fällt durch Blutung oder zufällig auf. Das Risiko schätzt man nach Größe, Teilungsrate und Lage. Ab etwa 2 cm wird er im Ganzen entfernt, ohne Kapselriss und meist ohne Lymphknoten. Bei hohem Risiko oder Metastasen wirkt Imatinib."
  },
  {
    id: "angiodysplasie", fach: "Gastroenterologie & Endoskopie", loesung: "Angiodysplasie des Kolons",
    auch: ["Angiodysplasie", "Kolonangiodysplasie", "Angiektasie", "Angiodysplasie des Kolons", "vaskuläre Ektasie", "Gefäßfehlbildung"],
    befund: ["Kleiner, hellroter, sternförmiger Fleck in der Schleimhaut", "Links die Sonde für die Argon-Plasma-Koagulation"],
    merke: "Älterer Mensch mit Eisenmangel oder Teerstuhl und Aortenstenose: Heyde-Syndrom.",
    dd: "Divertikelblutung, Morbus Osler, Strahlenproktitis, Kolonkarzinom",
    mehr: "Erweiterte, dünnwandige Gefäße in der Submukosa, am häufigsten im Zökum und rechten Kolon. Sie entstehen mit dem Alter und bei Niereninsuffizienz. An der verengten Aortenklappe wird der Von-Willebrand-Faktor zerschnitten, dadurch blutet es leichter, nach Klappenersatz bessert sich das oft. Findet man oben und unten nichts, folgt die Kapselendoskopie des Dünndarms. Verödet wird mit Argonplasma. Bei Rückfällen helfen Octreotid oder Thalidomid, Eisen wird ersetzt."
  },
  {
    id: "oesophagusvarizen", fach: "Gastroenterologie & Endoskopie", loesung: "Ösophagusvarizen (Röntgen)",
    auch: ["Ösophagusvarizen", "Oesophagusvarizen", "Varizen", "Krampfadern der Speiseröhre", "Speiseröhrenvarizen", "portale Hypertension"],
    befund: ["Kontrastmittel in der Speiseröhre mit gewundenen Aussparungen", "Muster wie aneinandergereihte Würmer"],
    merke: "Ösophagusbreischluck mit Wurmstraßen: Varizen. Heute sucht und behandelt man sie endoskopisch.",
    dd: "Varikoides Ösophaguskarzinom, Soorösophagitis, Luftblasen, eosinophile Ösophagitis",
    mehr: "Bei portaler Hypertension sucht das Blut Umwege, unter anderem über die Venen der Speiseröhre. Meist steckt eine Leberzirrhose dahinter. Eine Blutung endet auch heute bei etwa 15 % tödlich. Im Notfall: Kreislauf stabilisieren, Atemweg sichern, Vasokonstriktor und Antibiotikum geben, dann Gummibandligatur. Misslingt sie, überbrücken Ballonsonde oder Stent, danach folgt der TIPS. Vorbeugend senkt Carvedilol den Druck, große Varizen kann man ligieren."
  },
  {
    id: "mallory-weiss", fach: "Gastroenterologie & Endoskopie", loesung: "Mallory-Weiss-Syndrom",
    auch: ["Mallory-Weiss-Syndrom", "Mallory-Weiss-Läsion", "Mallory-Weiss", "Mallory-Weiss-Riss", "Schleimhauteinriss"],
    befund: ["Länglicher Schleimhautriss am Übergang von Speiseröhre und Magen", "Dunkler Blutrest im Riss"],
    merke: "Erst heftiges Erbrechen, dann Blut: Mallory-Weiss. Dazu Brustschmerz und Luft unter der Haut: Boerhaave.",
    dd: "Boerhaave-Syndrom, Varizenblutung, Ulkusblutung, Refluxösophagitis",
    mehr: "Der Druck beim Würgen reißt Mukosa und Submukosa längs ein. Typisch ist er nach viel Alkohol, bei Schwangerschaftserbrechen, Bulimie oder starkem Husten, eine Hiatushernie begünstigt ihn. In etwa 90 % steht die Blutung von allein. Sonst verschließt man sie mit Clips oder Ligatur, dazu gibt es Säureblocker und Mittel gegen Übelkeit. Beim Boerhaave-Syndrom ist dagegen die ganze Wand gerissen, mit Mediastinitis und hoher Sterblichkeit, das ist ein chirurgischer Notfall."
  },
  {
    id: "gave-syndrom", fach: "Gastroenterologie & Endoskopie", loesung: "GAVE-Syndrom (Wassermelonenmagen)",
    auch: ["GAVE-Syndrom", "Wassermelonenmagen", "GAVE", "gastrale antrale vaskuläre Ektasie", "Watermelon stomach", "antrale Gefäßektasie"],
    befund: ["Oben: rote Streifen laufen strahlenförmig auf den Pylorus zu", "Unten: derselbe Magen nach Argon-Plasma-Koagulation"],
    merke: "Streifen wie auf einer Wassermelone, dazu hartnäckiger Eisenmangel. Oft mit systemischer Sklerose.",
    dd: "Portal-hypertensive Gastropathie, Antrumgastritis, Angiodysplasie",
    mehr: "Erweiterte Schleimhautkapillaren mit Fibrinthromben im Antrum. Betroffen sind vor allem ältere Frauen, häufig mit Autoimmunkrankheit, Leberzirrhose oder Niereninsuffizienz. Die Blutung sickert über lange Zeit, viele brauchen regelmäßig Eisen oder Transfusionen. Anders als bei der portal-hypertensiven Gastropathie hilft eine Senkung des Pfortaderdrucks nicht. Verödet wird mit Argonplasma, Radiofrequenz oder Ligatur, meist in mehreren Sitzungen."
  },
  {
    id: "portal-hypertensive-gastropathie", fach: "Gastroenterologie & Endoskopie", loesung: "Portal-hypertensive Gastropathie",
    auch: ["portal-hypertensive Gastropathie", "portale hypertensive Gastropathie", "hypertensive Gastropathie", "PHG", "portalhypertensive Gastropathie", "portale Hypertension"],
    befund: ["Magenschleimhaut mit feinem, netzförmigem Mosaikmuster", "Aussehen wie Schlangenhaut"],
    merke: "Schlangenhaut im Fundus und Corpus: Pfortaderdruck. Streifen im Antrum: GAVE.",
    dd: "GAVE-Syndrom, Helicobacter-Gastritis, erosive Gastritis",
    mehr: "Der hohe Druck in der Pfortader staut die Magenschleimhaut. Die meisten Menschen mit Zirrhose und Varizen haben zumindest eine leichte Form. In schweren Fällen kommen rote Punkte hinzu, dann kann es chronisch, selten akut bluten. Unter dem Mikroskop sieht man weite Gefäße ohne viel Entzündung. Behandelt wird der Druck mit einem nichtselektiven Betablocker, dazu Eisen. Bei akuter Blutung gibt man Terlipressin, bei wiederholter Blutung kommt ein TIPS infrage."
  },
  {
    id: "ischaemische-kolitis", fach: "Gastroenterologie & Endoskopie", loesung: "Ischämische Kolitis",
    auch: ["ischämische Kolitis", "ischämische Colitis", "Kolonischämie", "ischaemische Kolitis"],
    befund: ["Geschwollene, livide verfärbte Schleimhaut im Querkolon", "Belegte Geschwüre und kleine Einblutungen"],
    merke: "Älterer Mensch, plötzlicher Bauchschmerz, dann Blut im Stuhl, scharfe Grenze zum Gesunden. Rektum meist verschont.",
    dd: "Colitis ulcerosa, Morbus Crohn, infektiöse Kolitis, Divertikelblutung, akute Mesenterialischämie",
    mehr: "Der Dickdarm bekommt vorübergehend zu wenig Blut, meist ohne Gefäßverschluss, bei Blutdruckabfall, Herzschwäche, nach Aortenoperation oder Dialyse. Gefährdet sind die Wasserscheiden, vor allem die linke Flexur (Griffith-Punkt). Im CT ist die Wand verdickt. Die Mehrzahl heilt mit Flüssigkeit, Nahrungspause und Absetzen gefäßverengender Mittel, bei schwerem Verlauf plus Antibiotika. Peritonitis, Gangrän oder Sepsis erfordern die Operation. Isolierter Befall rechts hat eine schlechtere Prognose, dort die Mesenterialarterien darstellen."
  },
  {
    id: "melanosis-coli", fach: "Gastroenterologie & Endoskopie", loesung: "Melanosis coli",
    auch: ["Melanosis coli", "Pseudomelanosis coli", "Laxanzienabusus", "Melanose des Kolons"],
    befund: ["Gelbbraun bis dunkel verfärbte Schleimhaut", "Netzartiges, geflecktes Muster"],
    merke: "Kein Melanin, sondern Lipofuszin in Makrophagen. Ursache: Sennes, Aloe, Rhabarber.",
    dd: "Ischämische Kolitis, Hämosiderose, normale Schleimhaut bei schlechter Ausleuchtung",
    mehr: "Abführmittel mit Anthrachinonen lassen Epithelzellen absterben, Makrophagen räumen die Reste auf und färben sich braun. Das dauert einige Monate und bildet sich nach dem Absetzen innerhalb eines Jahres zurück. Der Befund ist harmlos, ein höheres Krebsrisiko ist nicht belegt. Er verrät aber den regelmäßigen Gebrauch, auch wenn er in der Anamnese nicht erwähnt wurde. Man fragt nach Verstopfung, Essstörung und Kaliummangel. Bei Verstopfung ist Macrogol die erste Wahl."
  },
  {
    id: "hiatushernie", fach: "Gastroenterologie & Endoskopie", loesung: "Hiatushernie",
    auch: ["Hiatushernie", "Zwerchfellbruch", "axiale Hiatushernie", "Hiatus hernie", "paraösophageale Hernie", "Thoraxmagen", "Zwerchfellhernie"],
    befund: ["Röntgenthorax mit Verschattung hinter dem Herzen", "Darin ein waagrechter Luft-Flüssigkeits-Spiegel (Pfeile)"],
    merke: "Spiegel hinter dem Herzen: Magen im Brustkorb. Gleithernie macht Reflux, paraösophageale Hernie kann einklemmen.",
    dd: "Lungenabszess, Ösophagusdivertikel, Achalasie, Pneumonie des Unterlappens",
    mehr: "Teile des Magens treten durch den Hiatus oesophageus. Über 90 % sind axiale Gleithernien, die oft unbemerkt bleiben oder Sodbrennen begünstigen. An der Engstelle entstehen kleine Schleimhautdefekte (Cameron-Läsionen), die einen Eisenmangel erklären können. Bei der paraösophagealen Form liegt der Fundus neben der Speiseröhre, bis zum Upside-down-Stomach mit Drehung und Durchblutungsstörung. Beschwerden sind Druck nach dem Essen und Luftnot. Gleithernien behandelt man mit Säureblockern, symptomatische paraösophageale Hernien werden operiert."
  },
  {
    id: "zenker-divertikel", fach: "Gastroenterologie & Endoskopie", loesung: "Zenker-Divertikel",
    auch: ["Zenker-Divertikel", "Zenkerdivertikel", "Zenker", "Hypopharynxdivertikel", "Ösophagusdivertikel", "pharyngoösophageales Divertikel"],
    befund: ["Röntgen von der Seite nach Kontrastmittelschluck", "Aussackung nach hinten am Übergang vom Rachen zur Speiseröhre (Pfeil)"],
    merke: "Nachts altes Essen auf dem Kissen, Mundgeruch, Gluckern am Hals.",
    dd: "Achalasie, Ösophaguskarzinom, Killian-Jamieson-Divertikel, Globusgefühl",
    mehr: "Der obere Schließmuskel öffnet sich nicht weit genug, der Druck wölbt die Schleimhaut durch die Schwachstelle im Killian-Dreieck. Es ist ein falsches Divertikel und betrifft meist Männer über 70 Jahre. Komplikationen sind Verschlucken mit Pneumonie, Gewichtsverlust und unzuverlässige Wirkung von Tabletten. Zuerst wird der Breischluck gemacht, denn beim Vorschieben eines Endoskops oder einer Magensonde kann das Divertikel perforieren. Behandelt wird, indem man die Schwelle zwischen Divertikel und Speiseröhre endoskopisch durchtrennt."
  },
  {
    id: "toxisches-megakolon", fach: "Gastroenterologie & Endoskopie", loesung: "Toxisches Megakolon",
    auch: ["toxisches Megakolon", "toxisches Megacolon", "Megakolon", "Megacolon"],
    befund: ["Abdomenübersicht mit stark luftgefülltem, erweitertem Dickdarm", "Die normalen Haustren sind verschwunden"],
    merke: "Kolon über 6 cm plus Fieber, Tachykardie, hohes CRP: Lebensgefahr, Chirurgie dazuholen.",
    dd: "Mechanischer Ileus, Ogilvie-Syndrom, Sigmavolvulus, Morbus Hirschsprung",
    mehr: "Die Entzündung erreicht die Muskelschicht und lähmt den Darm. Auslöser sind Colitis ulcerosa, Clostridioides difficile, seltener Morbus Crohn und CMV. Koloskopie, Opioide, Loperamid und niedriges Kalium fördern es. Es drohen Perforation und Sepsis. Behandelt wird auf der Intensivstation mit Nahrungspause, Elektrolyten, Breitbandantibiotika und bei Colitis ulcerosa Kortison i.v. Bessert sich der Zustand nicht in 48 bis 72 Stunden, wird der Dickdarm entfernt, bei Perforation oder Blutung sofort."
  },
  {
    id: "sigmavolvulus", fach: "Gastroenterologie & Endoskopie", loesung: "Sigmavolvulus",
    auch: ["Sigmavolvulus", "Volvulus", "Sigma-Volvulus", "Kaffeebohnenzeichen", "Volvulus des Sigmas", "Kolonvolvulus"],
    befund: ["Riesig geblähte Darmschlinge, die aus dem Becken aufsteigt", "In der Mitte eine Doppellinie wie bei einer Kaffeebohne"],
    merke: "Kaffeebohne im Bauch. Sigma zeigt nach rechts oben, Zökum nach links oben.",
    dd: "Zökumvolvulus, toxisches Megakolon, Ogilvie-Syndrom, Ileus durch Karzinom",
    mehr: "Eine lange, bewegliche Sigmaschlinge dreht sich um ihr schmales Mesenterium, erst staut sich der Inhalt, dann das Blut. Meist trifft es ältere, bettlägerige Menschen mit Verstopfung, in Afrika und Südamerika auch jüngere. Dieses Bild stammt von einem zehnjährigen Kind. Typisch sind stark geblähter Bauch, Stuhlverhalt und Schmerz. Ohne Peritonitis dreht man die Schlinge endoskopisch zurück und legt ein Darmrohr. Weil es oft wiederkommt, folgt die geplante Resektion. Bei Gangrän wird sofort operiert."
  },

  // ---------------------------------------------------------- Nuklearmedizin
  {
    id: "mibg-phaeochromozytom", fach: "Nuklearmedizin", loesung: "Phäochromozytom in der MIBG-Szintigraphie",
    auch: ["Phäochromozytom", "MIBG-Szintigraphie", "Paragangliom", "Phaeochromozytom", "MIBG"],
    befund: ["Ganzkörperbild 24 Stunden nach I-123-MIBG", "Kräftiger Herd in der linken Nebenniere, normale Anreicherung in Schilddrüse, Leber und Blase"],
    merke: "MIBG ähnelt Noradrenalin und wandert in chromaffine Zellen. Schilddrüse vorher blockieren.",
    dd: "Neuroblastom, Paragangliom, physiologische Nebennierenaufnahme, Nebennierenmetastase",
    mehr: "MIBG wird über den Noradrenalintransporter aufgenommen und in Vesikel gespeichert. Trizyklische Antidepressiva, Labetalol und Sympathomimetika stören die Aufnahme und müssen vorher pausieren. Freies Jod kann in die Schilddrüse gelangen, deshalb gibt man vorher Perchlorat oder Jodid. Heute zeigen DOTATATE-PET und F-DOPA-PET vor allem Metastasen und erbliche Paragangliome empfindlicher. Bei Kindern dient MIBG zum Staging des Neuroblastoms. Mit I-131 beladen eignet es sich auch zur Therapie."
  },
  {
    id: "octreoscan-net", fach: "Nuklearmedizin", loesung: "Neuroendokriner Tumor (Somatostatinrezeptor-Szintigraphie)",
    auch: ["neuroendokriner Tumor", "NET", "Octreoscan", "Somatostatinrezeptor-Szintigraphie", "Octreotid-Szintigraphie", "Karzinoid", "neuroendokrines Karzinom"],
    befund: ["Drei Ganzkörperbilder über 18 Monate, Leber, Milz, Nieren und Blase speichern normal", "Pfeile: zusätzliche Herde an Hals und Unterbauch"],
    merke: "Rezeptor sichtbar machen, dann mit demselben Schlüssel behandeln: Das ist Theranostik.",
    dd: "Physiologische Aktivität in Darm und Gallenblase, Sarkoidose, Lymphom, Meningeom",
    mehr: "Viele neuroendokrine Tumoren tragen Somatostatinrezeptoren vom Typ 2. In-111-Pentetreotid macht sie sichtbar, heute nimmt man wegen der besseren Auflösung meist die PET mit Ga-68-DOTATATE oder DOTATOC. Bei diesem 41-jährigen Mann bildete ein Tumor im Mesenterium ACTH und löste ein Cushing-Syndrom aus. Hormonaktive Tumoren des Dünndarms verursachen bei Lebermetastasen Flush, Durchfall und Rechtsherzschaden. Octreotid oder Lanreotid bremsen Beschwerden und Wachstum. Lu-177-DOTATATE bestrahlt den Tumor von innen."
  },
  {
    id: "knochenmetastasen-szinti", fach: "Nuklearmedizin", loesung: "Knochenmetastasen (Skelettszintigraphie)",
    auch: ["Knochenmetastasen", "Skelettmetastasen", "ossäre Metastasen", "Skelettszintigraphie", "Knochenszintigraphie", "Knochenfiliae", "Knochenmetastase", "Prostatakarzinom"],
    befund: ["Viele dunkle Herde, unregelmäßig verteilt in Becken, Hüften, Wirbelsäule und Rippen", "Bild von vorn und hinten"],
    merke: "Unregelmäßig und am Stammskelett: Metastasen. Symmetrisch an Gelenken: Arthrose. In einer Reihe an den Rippen: Brüche.",
    dd: "Arthrose, Rippenserienfraktur, Morbus Paget, Osteomyelitis, multiples Myelom",
    mehr: "Tc-99m-markierte Bisphosphonate lagern sich dort an, wo Knochen aufgebaut wird. Die Methode ist sehr empfindlich, aber unspezifisch. Rein osteolytische Herde wie beim Myelom bleiben oft stumm. Prostata macht meist osteoblastische Metastasen, Mamma gemischte, Niere und Schilddrüse osteolytische. Beim Prostatakarzinom ist die PSMA-PET genauer. Bei Knochenschmerz bestrahlt man, Denosumab oder Zoledronat beugen Brüchen vor. Neue Rückenschmerzen mit Lähmung bedeuten drohenden Querschnitt: sofort MRT der ganzen Wirbelsäule."
  },
  {
    id: "superscan", fach: "Nuklearmedizin", loesung: "Superscan",
    auch: ["Superscan", "Super Scan", "Superscan der Skelettszintigraphie", "Superbonescan", "Beautiful Bone Scan", "Hyperparathyreoidismus"],
    befund: ["Sehr starke, gleichmäßige Anreicherung im Skelett, besonders in Schädel und Rippenansätzen", "Nieren und Weichteile sind kaum zu sehen"],
    merke: "Zu schön, um wahr zu sein: Fehlen die Nieren, ist das ganze Skelett krank.",
    dd: "Normale Szintigraphie bei junger Person, Niereninsuffizienz, diffuse Knochenmetastasen",
    mehr: "Der Knochen nimmt so viel Aktivität auf, dass für Nieren und Weichteile nichts übrig bleibt. Es gibt zwei Gruppen: diffuse Metastasen, vor allem beim Prostatakarzinom, und Stoffwechselkrankheiten wie Hyperparathyreoidismus, renale Osteopathie und Osteomalazie. Bei der Stoffwechselform sind auch Schädel und lange Röhrenknochen kräftig, dazu Rippenansätze wie ein Rosenkranz. Hier war ein seltenes Nebenschilddrüsenkarzinom die Ursache. Weiter helfen Kalzium, Parathormon, alkalische Phosphatase und PSA."
  },
  {
    id: "paget-knochen", fach: "Nuklearmedizin", loesung: "Morbus Paget des Knochens",
    auch: ["Morbus Paget", "Ostitis deformans", "Osteodystrophia deformans", "Paget-Krankheit", "Paget des Knochens", "Osteitis deformans"],
    befund: ["Röntgen: Oberschenkelknochen mit grober, strähniger Struktur und verdickter Rinde", "Szintigraphie: ein einzelner Knochen speichert stark und flächig"],
    merke: "Der Hut passt nicht mehr, die alkalische Phosphatase ist hoch, Kalzium normal.",
    dd: "Osteoblastische Metastase, fibröse Dysplasie, chronische Osteomyelitis, Hyperparathyreoidismus",
    mehr: "Überaktive Osteoklasten bauen Knochen ab, danach wird hastig ungeordneter Knochen angebaut. Er ist dicker, aber weniger stabil. Meist trifft es Becken, Femur, Tibia, Schädel und Wirbel bei Menschen über 55 Jahre. Oft wird die Krankheit zufällig entdeckt. Folgen sind Schmerz, Verbiegung, Brüche, Arthrose und Schwerhörigkeit, sehr selten ein Osteosarkom. Bei Beschwerden oder gefährdeter Lage genügt häufig eine einzige Infusion Zoledronat. Dieser Befund war typisch, wurde aber nicht histologisch bestätigt."
  },
  {
    id: "meckel-szintigraphie", fach: "Nuklearmedizin", loesung: "Meckel-Divertikel (Szintigraphie)",
    auch: ["Meckel-Divertikel", "Meckelsches Divertikel", "Meckel-Szintigraphie", "Meckel", "Meckel-Scan"],
    befund: ["Serie über eine Stunde: Magen oben, Blase unten", "Ein weiterer Herd im rechten Unterbauch, der zeitgleich mit dem Magen dunkler wird"],
    merke: "Zweierregel: 2 % der Menschen, 2 Fuß vor der Klappe, 2 Zoll lang, meist unter 2 Jahren symptomatisch, 2 Gewebearten.",
    dd: "Invagination, Darmduplikatur, Appendizitis, Morbus Crohn, Angiodysplasie",
    mehr: "Rest des Ductus omphaloentericus am Ileum, ein echtes Divertikel mit allen Wandschichten. Versprengte Magenschleimhaut bildet Säure und verursacht ein Geschwür im angrenzenden Darm. Leitsymptom beim Kleinkind ist die schmerzlose Blutung. Tc-99m-Pertechnetat reichert sich in Magenschleimhaut an, auch in der versprengten, darum leuchten beide gleichzeitig. Bei Erwachsenen sind Ileus und Entzündung häufiger, das ähnelt einer Appendizitis. Mit Beschwerden wird das Divertikel entfernt, als Zufallsbefund meist nur bei Risikofaktoren."
  },
  {
    id: "lungenszintigraphie-embolie", fach: "Nuklearmedizin", loesung: "Lungenembolie in der V/Q-Szintigraphie",
    auch: ["Lungenembolie", "Lungenarterienembolie", "LAE", "Ventilations-Perfusions-Szintigraphie", "Lungenszintigraphie", "Mismatch", "V/Q-Szintigraphie", "LE"],
    befund: ["A: Belüftung mit Xenon-133 gleichmäßig", "B: Durchblutung mit deutlichen Ausfällen in mehreren Bereichen"],
    merke: "Belüftet, aber nicht durchblutet (Mismatch): Embolie. Beides fehlt (Match): eher COPD oder Pneumonie.",
    dd: "COPD, Pneumonie, Vaskulitis, chronisch thromboembolische pulmonale Hypertonie",
    mehr: "Für die Durchblutung spritzt man Tc-99m-markierte Albuminpartikel, die in den Kapillaren hängen bleiben. Die Belüftung zeigt ein eingeatmetes Gas oder Aerosol. Die Untersuchung ersetzt das CT bei schwerer Niereninsuffizienz, Kontrastmittelallergie oder jungen Frauen, deren Brust man schonen möchte. Als SPECT ist sie sehr genau. Unverzichtbar ist sie bei Verdacht auf chronisch thromboembolische Hypertonie, denn ein normales Bild schließt diese praktisch aus. Diese Patientin nahm eine Pille und Valdecoxib."
  },
  {
    id: "braunes-fett", fach: "Nuklearmedizin", loesung: "Braunes Fettgewebe in der FDG-PET",
    auch: ["braunes Fettgewebe", "braunes Fett", "braune Fettspeicherung", "BAT", "aktiviertes braunes Fettgewebe"],
    befund: ["Symmetrische FDG-Aufnahme an Hals, Schlüsselbeingruben und neben der Wirbelsäule (Pfeile)", "In der Fusion mit dem CT liegt sie im Fett, nicht in Lymphknoten"],
    merke: "Symmetrisch, supraklavikulär, im Fettgewebe: Dem Patienten war kalt. Kein Lymphom.",
    dd: "Lymphom, Lymphknotenmetastasen, Muskelverspannung, Sarkoidose",
    mehr: "Braunes Fett erzeugt Wärme, weil das Protein UCP1 in den Mitochondrien Atmung und ATP-Bildung entkoppelt. Dafür verbraucht es Glukose und leuchtet mit F-18-FDG. Häufig ist das bei jungen, schlanken Frauen und im Winter. Es kann Lymphknoten vortäuschen oder verdecken. Deshalb hält man die Patienten vor und nach der Injektion warm, bei Bedarf hilft Propranolol. Auch bei Phäochromozytom ist braunes Fett aktiviert, daran denkt man bei ungewöhnlich starker Aufnahme."
  },
  {
    id: "sentinel-szintigraphie", fach: "Nuklearmedizin", loesung: "Wächterlymphknoten (Sentinel) in der SPECT/CT",
    auch: ["Wächterlymphknoten", "Sentinel-Lymphknoten", "Sentinel", "Sentinel-Node", "Sentinel-Szintigraphie", "Lymphszintigraphie", "Sentinellymphknoten", "Lymphabflussszintigraphie"],
    befund: ["CT des Brustkorbs mit überlagerter Aktivität", "Ein einzelner heller Punkt in der linken Achsel"],
    merke: "Ist der erste Knoten frei, sind es die dahinter meist auch. So bleibt die Achsel erspart.",
    dd: "Axilläre Lymphknotenmetastase, Injektionsdepot, Kontamination der Haut",
    mehr: "Technetium-markiertes Nanokolloid wird an den Tumor gespritzt und wandert mit der Lymphe zum ersten Lymphknoten. Im OP findet man ihn mit einer Gammasonde, oft zusätzlich mit Farbstoff oder Indocyaningrün. Verwendet wird die Methode vor allem bei Brustkrebs und Melanom, auch bei Vulva- und Peniskarzinom. Dadurch entstehen viel seltener Lymphödeme als nach vollständiger Ausräumung. Klar befallene Lymphknoten brauchen kein Sentinelverfahren. Bei kleinen, günstigen Brusttumoren kann man heute teils ganz auf den Eingriff verzichten."
  },

  // ---------------------------------------------------------- Radiologie
  {
    id: "porzellangallenblase", fach: "Radiologie", loesung: "Porzellangallenblase",
    auch: ["Porzellangallenblase", "verkalkte Gallenblase", "Porzellan-Gallenblase"],
    befund: ["Abdomenübersicht mit birnenförmiger Verkalkung im rechten Oberbauch (Kreis)", "Nur der Rand ist dicht"],
    merke: "Schalenförmiger Kalk in Birnenform. An Gallenblasenkarzinom denken.",
    dd: "Verkalkter Gallenstein, Echinokokkuszyste, verkalkte Nierenzyste, verkalktes Aneurysma",
    mehr: "Nach jahrelanger Entzündung durch Steine lagert sich Kalk in die Wand ein. Meist betrifft es Frauen über 60 Jahre, oft ohne Beschwerden. Früher nahm man ein sehr hohes Karzinomrisiko an, neuere Daten zeigen wenige Prozent, vor allem bei lückenhafter Verkalkung der Schleimhaut. Der Schall zeigt eine helle Linie mit Schatten, das CT sichert den Befund. In der Regel wird die laparoskopische Cholezystektomie empfohlen."
  },
  {
    id: "leberabszess", fach: "Radiologie", loesung: "Leberabszess",
    auch: ["Leberabszess", "pyogener Leberabszess", "Leberabszeß", "Abszess der Leber"],
    befund: ["Dunkle (hypodense) Läsion im rechten Leberlappen", "Kontrastmittel im Randwall, die Mitte bleibt dunkel"],
    merke: "Fieber, Schmerz rechts oben, Rand leuchtet, Mitte nicht. Reiseanamnese: Amöben.",
    dd: "Nekrotische Metastase, Echinokokkuszyste, Leberzyste, hepatozelluläres Karzinom",
    mehr: "Bakterien gelangen über Gallenwege, Pfortader oder Leberarterie in die Leber. Häufig sind E. coli, Klebsiella, Streptokokken und Anaerobier. Ausgangspunkte sind Cholangitis, Divertikulitis und Appendizitis, bei Klebsiellen lohnt die Suche nach einem Kolonkarzinom. Der Amöbenabszess ist meist einzeln, rechts und enthält Material wie Sardellenpaste, er heilt mit Metronidazol und danach Paromomycin. Eitrige Abszesse ab etwa 3 bis 5 cm werden drainiert, dazu gibt es Antibiotika für mehrere Wochen."
  },
  {
    id: "hufeisenniere", fach: "Radiologie", loesung: "Hufeisenniere",
    auch: ["Hufeisenniere", "Ren arcuatus", "Verschmelzungsniere", "Nierenverschmelzung"],
    befund: ["Nierengewebe zieht vor der Wirbelsäule von einer Seite zur anderen", "Die Brücke liegt vor Aorta und Hohlvene"],
    merke: "Bleibt beim Aufstieg an der A. mesenterica inferior hängen.",
    dd: "Gekreuzte Nierendystopie, retroperitonealer Tumor, Lymphom, retroperitoneale Fibrose",
    mehr: "Die unteren Pole verschmelzen in der Embryonalzeit, etwa einer von 500 Menschen ist betroffen. Meist bleibt sie unbemerkt. Weil die Harnleiter über die Brücke ziehen, sind Abflussstörung, Steine und Infekte häufiger. Bei Trauma wird die Brücke gegen die Wirbelsäule gequetscht. Gehäuft findet man sie bei Turner-Syndrom und Trisomie 18, der Wilms-Tumor ist etwas häufiger. Ohne Beschwerden braucht es keine Therapie. Vor jeder Operation klärt man die oft zahlreichen Gefäße."
  },
  {
    id: "pankreatitis-ct", fach: "Radiologie", loesung: "Akute Pankreatitis",
    auch: ["akute Pankreatitis", "Pankreatitis", "exsudative Pankreatitis", "Bauchspeicheldrüsenentzündung", "ödematöse Pankreatitis", "akute exsudative Pankreatitis"],
    befund: ["Geschwollene Bauchspeicheldrüse (Pfeil) mit unscharfem Rand", "Flüssigkeitsstraßen im umgebenden Fett, das Organ nimmt Kontrastmittel auf"],
    merke: "Gürtelförmiger Schmerz plus dreifach erhöhte Lipase. Das CT ist für den Anfang meist unnötig.",
    dd: "Pankreasnekrose, perforiertes Ulkus, Mesenterialischämie, Hinterwandinfarkt, Aortendissektion",
    mehr: "Gallensteine und Alkohol verursachen etwa drei Viertel der Fälle, dazu Triglyzeride über 1000 mg/dl, ERCP, Hyperkalzämie und Medikamente. Etwa 80 % verlaufen mild. Bei schwerem Verlauf entstehen Nekrosen, Organversagen und später Pseudozysten. Die Höhe der Lipase sagt nichts über die Schwere. Grundlage sind Flüssigkeit nach Bedarf, gute Schmerztherapie und frühes Essen. Bei Cholangitis folgt rasch die ERCP, bei biliärer Ursache die Gallenblasenentfernung im selben Aufenthalt, falls mild."
  },
  {
    id: "appendizitis-ct", fach: "Radiologie", loesung: "Akute Appendizitis",
    auch: ["Appendizitis", "akute Appendizitis", "Blinddarmentzündung", "Wurmfortsatzentzündung", "Appendicitis"],
    befund: ["Verdickter, schlauchförmiger Wurmfortsatz im rechten Unterbauch (Pfeil)", "Seine Wand nimmt Kontrastmittel auf"],
    merke: "Schmerz wandert vom Nabel nach rechts unten. Durchmesser über 6 mm, nicht komprimierbar.",
    dd: "Mesenteriale Lymphadenitis, Morbus Crohn, Eileiterschwangerschaft, Ovarialtorsion, Meckel-Divertikel, Harnleiterstein",
    mehr: "Meist verlegt ein Kotstein oder geschwollenes Lymphgewebe die Öffnung. Häufig ist sie zwischen 10 und 30 Jahren. Untersucht werden McBurney-Punkt, Loslassschmerz, Rovsing- und Psoaszeichen, Punktwerte wie Alvarado oder AIR ordnen die Wahrscheinlichkeit. Erste Bildgebung ist der Schall, bei Unklarheit folgt das CT, in der Schwangerschaft das MRT. Standard ist die laparoskopische Appendektomie innerhalb von 24 Stunden. Unkomplizierte Fälle kann man mit Antibiotika behandeln, etwa ein Drittel wird im ersten Jahr doch operiert."
  },
  {
    id: "pleuramesotheliom", fach: "Radiologie", loesung: "Pleuramesotheliom",
    auch: ["Pleuramesotheliom", "Mesotheliom", "malignes Pleuramesotheliom", "Rippenfellkrebs"],
    befund: ["Koronares CT: knotig verdickte Pleura um die linke Lunge", "Die linke Brustkorbhälfte ist geschrumpft"],
    merke: "Pleura wie Zuckerguss, Brustkorb schrumpft, Asbest vor 40 Jahren: Mesotheliom.",
    dd: "Pleurakarzinose, Pleuraempyem mit Schwarte, Pleuraplaques, Lungenkarzinom",
    mehr: "Der Tumor des Mesothels hängt fast immer mit Asbest zusammen, die Latenz beträgt meist 30 bis 50 Jahre. Rauchen spielt keine Rolle. Zuerst treten Luftnot und einseitiger Erguss auf, später Schmerz. Zytologie reicht oft nicht, sicherer ist die Thorakoskopie mit Biopsie. Der epitheloide Typ hat eine bessere Prognose als der sarkomatoide. Standard ist Nivolumab plus Ipilimumab oder Chemotherapie mit Platin und Pemetrexed, der Erguss wird mit Talkum verklebt. Es ist als Berufskrankheit meldepflichtig."
  },
  {
    id: "pneumoperitoneum", fach: "Radiologie", loesung: "Pneumoperitoneum (freie Luft)",
    auch: ["Pneumoperitoneum", "freie Luft", "freie Luft unter dem Zwerchfell", "Hohlorganperforation", "Perforation", "Magenperforation", "Ulkusperforation", "freie intraabdominelle Luft"],
    befund: ["Röntgenthorax im Stehen mit dunkler Sichel unter dem rechten Zwerchfell (Pfeil)", "Oberhalb der Leber darf dort keine Luft sein"],
    merke: "Luftsichel rechts unter dem Zwerchfell: Loch im Magen oder Darm, bis das Gegenteil bewiesen ist.",
    dd: "Chilaiditi-Syndrom, Zustand nach Laparoskopie, subphrenischer Abszess, Magenblase links",
    mehr: "Häufigste Ursachen sind Ulkus und Divertikel. Der Schmerz beginnt schlagartig, der Bauch wird bretthart. Die Aufnahme gelingt erst, wenn der Patient einige Minuten aufrecht saß, sonst nimmt man die Linksseitenlage. Das CT ist genauer und zeigt oft die Stelle. Nach einer Laparoskopie ist freie Luft bis etwa eine Woche normal. Liegt eine Darmschlinge zwischen Leber und Zwerchfell (Chilaiditi), sieht man Haustren. Behandelt wird mit Antibiotika, Flüssigkeit und meist sofortiger Operation."
  },

  // ---------------------------------------------------------- Mikrobiologie & Parasiten
  {
    id: "loa-loa", fach: "Mikrobiologie & Parasiten", loesung: "Loa loa (Mikrofilarie)",
    auch: ["Loa loa", "Loiasis", "Loa-loa-Filariose", "Wanderfilarie", "Mikrofilarie", "Mikrofilarien", "Augenwurm", "Filariose"],
    befund: ["Blau gefärbter, geschlängelter Wurm im dünnen Blutausstrich", "Umgeben von einer blassen Hülle, viel länger als die Erythrozyten"],
    merke: "Wurm kriecht unter der Bindehaut des Auges. Calabarschwellungen kommen und gehen. Bremse als Überträger.",
    dd: "Wuchereria bancrofti, Brugia malayi, Mansonella perstans, Onchozerkose",
    mehr: "Der Fadenwurm kommt in den Regenwäldern West- und Zentralafrikas vor und wird von Bremsen der Gattung Chrysops übertragen. Die Mikrofilarien sind tagsüber im Blut, deshalb nimmt man mittags Blut ab. Typisch sind vorübergehende Schwellungen an den Armen, Juckreiz und Eosinophilie. Behandelt wird mit Diethylcarbamazin. Bei hoher Wurmlast kann es, ebenso wie Ivermectin, eine tödliche Enzephalopathie auslösen. Deshalb zählt man vorher die Larven und senkt sie zuerst mit Albendazol oder Apherese."
  },
  {
    id: "trichinellen", fach: "Mikrobiologie & Parasiten", loesung: "Trichinellose (Larven im Muskel)",
    auch: ["Trichinellose", "Trichinose", "Trichinen", "Trichinella spiralis", "Trichinella", "Trichinenlarven"],
    befund: ["Muskelgewebe mit vielen runden Kapseln", "Darin quer und längs angeschnittene, eingerollte Larven"],
    merke: "Geschwollene Augenlider, Muskelschmerz, Eosinophilie nach rohem Wildschwein.",
    dd: "Zystizerkose, Toxoplasmose, Sarkozystose, Polymyositis",
    mehr: "Larven werden mit rohem Schweine-, Wildschwein- oder Bärenfleisch gegessen, reifen im Darm und schicken neue Larven über das Blut in die Muskulatur. Erst kommt Durchfall, nach zwei Wochen folgen Fieber, Lidödem und Muskelschmerzen. Kreatinkinase und Eosinophile sind hoch. Gefährlich sind Myokarditis und Enzephalitis. Antikörper sichern die Diagnose. Früh hilft Albendazol, dazu Prednisolon. In Deutschland ist die Untersuchung von Schwein und Wildschwein vorgeschrieben, der Nachweis beim Menschen meldepflichtig. Durchgaren tötet die Larven."
  },
  {
    id: "trichomonas", fach: "Mikrobiologie & Parasiten", loesung: "Trichomonas vaginalis",
    auch: ["Trichomonas vaginalis", "Trichomonaden", "Trichomoniasis", "Trichomonas", "Trichomonadeninfektion", "Trichomonadenkolpitis"],
    befund: ["Birnenförmiger Einzeller mit länglichem Kern", "Lange Geißeln an einem Ende"],
    merke: "Grüngelber, schaumiger, übel riechender Ausfluss und Erdbeerzervix. Partner immer mitbehandeln.",
    dd: "Bakterielle Vaginose, Candidose, Gonorrhö, Chlamydieninfektion",
    mehr: "Weltweit häufigste heilbare sexuell übertragene Infektion ohne Viren. Männer haben oft keine Beschwerden und geben den Erreger weiter. Der pH-Wert der Scheide liegt über 4,5. Im frischen Nativpräparat zappeln die Einzeller, empfindlicher ist die PCR. Behandelt wird mit Metronidazol als Tablette, lokal reicht nicht. Bei Frauen wirkt 2-mal 500 mg über 7 Tage besser als die Einmaldosis. Die Infektion erleichtert die Übertragung von HIV und erhöht das Risiko für Frühgeburten. Auf weitere STI testen."
  },

  // ---------------------------------------------------------- Gefäße & Lymphe
  {
    id: "elephantiasis", fach: "Gefäße & Lymphe", loesung: "Elephantiasis (lymphatische Filariose)",
    auch: ["Elephantiasis", "lymphatische Filariose", "Filariose", "Wuchereria bancrofti", "Lymphödem", "Elephantiasis tropica"],
    befund: ["Beide Unterschenkel massiv und hart geschwollen", "Tiefe Hautfalten, die Haut ist verdickt"],
    merke: "Mücke überträgt Wurm, Wurm verlegt Lymphbahn. Blutabnahme um Mitternacht.",
    dd: "Lymphödem anderer Ursache, Podokoniose, Lipödem, chronisch venöse Insuffizienz",
    mehr: "Wuchereria bancrofti und Brugia leben jahrelang in den Lymphgefäßen und zerstören sie, gemeinsam mit wiederholten Hautinfektionen. Neben den Beinen sind oft Hoden (Hydrozele) und Brust betroffen. Die Mikrofilarien schwimmen meist nachts im Blut, passend zur Stechzeit der Mücken. Schneller ist der Antigentest. Diethylcarbamazin, Ivermectin und Albendazol töten vor allem die Larven, Doxycyclin schwächt den Wurm über seine Bakterien (Wolbachia). Am wichtigsten für Betroffene ist tägliche Hautpflege. Massenbehandlungen haben die Krankheit stark zurückgedrängt."
  },

  // ---------------------------------------------------------- Dermatologie
  {
    id: "paget-mamille", fach: "Dermatologie", loesung: "Morbus Paget der Mamille",
    auch: ["Morbus Paget der Mamille", "Morbus Paget", "Paget der Mamille", "Paget-Karzinom", "Paget der Brust", "Mamillenkarzinom", "Morbus Paget der Brustwarze"],
    befund: ["Scharf begrenzte, gerötete, schuppende und krustige Platte an Brustwarze und Warzenhof", "Nur eine Seite ist betroffen"],
    merke: "Einseitiges Ekzem der Brustwarze, das nicht heilt: Biopsie. Ein Ekzem beginnt eher am Warzenhof und ist oft beidseitig.",
    dd: "Mamillenekzem, Morbus Bowen, Psoriasis, erosive Adenomatose der Mamille",
    mehr: "Große, helle Tumorzellen (Paget-Zellen) wandern aus den Milchgängen in die Haut der Brustwarze. Bei etwa 90 % liegt darunter ein DCIS oder ein invasives Karzinom, oft HER2-positiv. Häufig vergehen Monate mit Kortisoncreme, bis jemand biopsiert. Danach folgen Mammographie, Schall und MRT der Brust. Operiert wird mit Entfernung des Mamillen-Areola-Komplexes und des Tumors, anschließend Bestrahlung, oder als Mastektomie. Eine extramammäre Form gibt es an Vulva und After."
  }

);

Object.assign(QUELLEN, {
  "cholezystitis-sono": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Ultrasonography of cholecystitis.jpg"},
  "choledocholithiasis": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Ultrasonography of common bile duct stone, with arrow.jpg"},
  "gallenblasenpolyp": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "GBPolypMark.png"},
  "aszites-sono": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Auscities.PNG"},
  "morison-pouch": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "FluidMorisonsPouchEctop.PNG"},
  "bauchaortenaneurysma": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Ultrasonography of abdominal aortic aneurysm in sagittal plane, annotated.jpg"},
  "tvt-sono": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "DVTUS.PNG"},
  "baker-zyste": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Ultrasound Scan ND 0125091859 0930540.png"},
  "perikarderguss": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "PericardialeffusionUS.PNG"},
  "seashore-zeichen": {"autor": "Tinss", "lizenz": "CC BY-SA 4.0", "datei": "Sea shore sign on a lung ultrasound.jpg"},
  "invagination": {"autor": "Kalumet", "lizenz": "CC BY-SA 3.0", "datei": "Invagination Sonografie.jpg"},
  "hodentorsion-sono": {"autor": "Chee-Wai Mak und Wen-Sheng Tzeng", "lizenz": "CC BY 3.0", "datei": "Scrotal ultrasonography of testicular torsion.jpg"},
  "epididymitis-sono": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Ultrasonography of epididymitis.jpg"},
  "varikozele-sono": {"autor": "Chee-Wai Mak und Wen-Sheng Tzeng", "lizenz": "CC BY 3.0", "datei": "Scrotal ultrasonography of varicocele.jpg"},
  "haematozele": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Scrotal Doppler ultrasonography of hematocele.jpg"},
  "hodenmikrolithiasis": {"autor": "Chee-Wai Mak und Wen-Sheng Tzeng", "lizenz": "CC BY 3.0", "datei": "Scrotal ultrasonography of testicular microlithiasis.jpg"},
  "nierenzyste": {"autor": "Kristoffer Lindskov Hansen und andere", "lizenz": "CC BY 4.0", "datei": "Simple cyst with posterior enhancement.jpg"},
  "angiomyolipom": {"autor": "Kristoffer Lindskov Hansen und andere", "lizenz": "CC BY 4.0", "datei": "Ultrasonography of angiomyolipoma.jpg"},
  "nierenzellkarzinom-sono": {"autor": "Kristoffer Lindskov Hansen und andere", "lizenz": "CC BY 4.0", "datei": "Cortical solid mass of renal cell carcinoma.jpg"},
  "nierenstein-sono": {"autor": "Kristoffer Lindskov Hansen und andere", "lizenz": "CC BY 4.0", "datei": "Ultrasonography of centrally-located stone with posterior shadowing.jpg"},
  "leberhaemangiom": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Hemangiomaliver.PNG"},
  "nackentransparenz": {"autor": "Wolfgang Moroder", "lizenz": "CC BY-SA 3.0", "datei": "Nuchal edema in Down Syndrome Dr. W. Moroder.jpg"},
  "endometriom": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Endometrioma.jpg"},
  "haemorrhagische-ovarialzyste": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Hemorrhagic ovarian cyst.jpg"},
  "dermoid-ovar": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Dermoid cyst.jpg"},
  "uterusmyom": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "9cmFibroidUS.png"},
  "mammakarzinom-sono": {"autor": "Heinohans", "lizenz": "CC BY-SA 3.0 DE", "datei": "Mamma ca 1.jpg"},
  "pleomorphes-adenom": {"autor": "Schomynv", "lizenz": "CC BY-SA 3.0", "datei": "Pleomorphicadenoma.jpg"},
  "medullaeres-sd-karzinom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Medulaeres SD-Ca mit Verkalkungen.jpg"},
  "intrazerebrale-blutung": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Parachemableedwithedema.png"},
  "multiple-sklerose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "MSMRIMark.png"},
  "meningeom": {"autor": "Fowle", "lizenz": "CC BY-SA 4.0", "datei": "Huge Meningioma.jpg"},
  "vestibularisschwannom": {"autor": "RadsWiki", "lizenz": "CC BY-SA 3.0", "datei": "Vestibular-schwannoma-003.jpg"},
  "normaldruckhydrozephalus": {"autor": "Mitsuaki Ishii und andere", "lizenz": "CC BY 3.0", "datei": "CT of Evan's index.jpg"},
  "hirnmetastase": {"autor": "Marvin 101", "lizenz": "CC BY-SA 2.0 DE", "datei": "Hirnmetastase MRT-T1 KM.jpg"},
  "hirnabszess": {"autor": "Aimun Jamjoom und andere", "lizenz": "CC BY 2.5", "datei": "Brain Abscess at MRI (T1 + contrast) -- showing a small ring-enhancing lesion with mild surrounding edema adjacent to the ventricular catheter and ventricular dilatation..jpg"},
  "herpesenzephalitis": {"autor": "Laughlin Dawes", "lizenz": "CC BY 3.0", "datei": "Hsv encephalitis.jpg"},
  "sinusvenenthrombose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Duralvenoussinusthrombosis.png"},
  "pres": {"autor": "Rashmi Chawla und andere", "lizenz": "CC BY 3.0", "datei": "Posterior reversible encephalopathy syndrome MRI.jpg"},
  "creutzfeldt-jakob": {"autor": "Pract Neurol", "lizenz": "CC BY 4.0", "datei": "Practneurol-2016-001571f02.jpg"},
  "pontine-myelinolyse": {"autor": "Jto410", "lizenz": "CC BY-SA 3.0", "datei": "MRI Central Pontine Myelinolysis fat sat T2.jpg"},
  "chorea-huntington": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "Huntington.jpg"},
  "multisystematrophie": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 4.0", "datei": "Hot cross bun sign.jpg"},
  "psp": {"autor": "Laughlin Dawes", "lizenz": "CC BY 3.0", "datei": "Steele-olszewski-richardson disease.jpg"},
  "tuberoese-sklerose-mrt": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Tuberoese Sklerose 1J T2 axial2.png"},
  "kraniopharyngeom": {"autor": "siehe Commons-Seite", "lizenz": "CC BY 2.0", "datei": "Craniopharyngioma1.jpg"},
  "arachnoidalzyste": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Arachnoid cyst.png"},
  "dandy-walker": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Dandy-Walker-Variante - MRT T2 sagittal.jpg"},
  "chiari-malformation": {"autor": "Basket of Puppies", "lizenz": "CC BY-SA 3.0", "datei": "MRI of human brain with type-1 Arnold-Chiari malformation and herniated cerebellum.jpg"},
  "syringomyelie": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Cervical MRI 120744 rgbca.png"},
  "bandscheibenvorfall": {"autor": "Miguel Tremblay", "lizenz": "CC0", "datei": "Hernie discale L4 L5.png"},
  "vena-galeni-malformation": {"autor": "Laughlin Dawes", "lizenz": "CC BY 3.0", "datei": "Vein of galen ax direct AV.jpg"},
  "acom-aneurysma": {"autor": "Cerevisae", "lizenz": "CC BY-SA 4.0", "datei": "CT angiography showing aneurysm at the ACOM.jpg"},
  "ependymom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Ependymom sag FLAIR.jpg"},
  "vorhofflattern": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "AtrialFlutter12.JPG"},
  "kammertachykardie": {"autor": "Ksheka", "lizenz": "CC BY-SA 2.5", "datei": "Electrocardiogram of Ventricular Tachycardia.png"},
  "kammerflimmern": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "Ventricular fibrillation.png"},
  "linksschenkelblock": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "LBBB2009.JPG"},
  "rechtsschenkelblock": {"autor": "Steven Fruitsmaak", "lizenz": "CC BY-SA 3.0", "datei": "RBBB with first degree AV block.jpg"},
  "av-block-1": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "FirstAVBlock.jpg"},
  "wenckebach": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "Type I A-V block 5-to-4 Wenckebach periods.png"},
  "mobitz-2": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "Sinus rhythm with 3-to-2 and 2-to-1 Type II A-V block.png"},
  "hyperkaliaemie-ekg": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "HyperK2014.JPG"},
  "hypokaliaemie-ekg": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "LowKECG.JPG"},
  "perikarditis-ekg": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Pericarditis10.JPG"},
  "hinterwandinfarkt": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Inferior and RtV MI 12 lead.jpg"},
  "long-qt": {"autor": "CardioNetworks", "lizenz": "CC BY-SA 3.0", "datei": "De-Acquired longQT (CardioNetworks ECGpedia).jpg"},
  "osborn-welle": {"autor": "WikiSysop", "lizenz": "CC BY 3.0", "datei": "HypothermiaECG.jpg"},
  "linksherzhypertrophie": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Left ventricular hypertrophy with secondary repolarization.jpg"},
  "avnrt": {"autor": "CardioNetworks", "lizenz": "CC BY-SA 3.0", "datei": "De-Avnrt ecg (CardioNetworks ECGpedia).jpg"},
  "wellens-syndrom": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "Wellens' Syndrome.png"},
  "de-winter": {"autor": "E. M. Vilela", "lizenz": "CC BY 4.0", "datei": "DeWinterECG.jpg"},
  "elektrischer-alternans": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Electrical Alternans.JPG"},
  "multifokale-vorhoftachykardie": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "Multifocal atrial tachycardia - MAT.png"},
  "digitalisintoxikation": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "DigToxCrop.jpg"},
  "arvc-epsilon": {"autor": "Ksheka", "lizenz": "CC BY-SA 3.0", "datei": "ARVD-Epsilon wave.png"},
  "idioventrikulaerer-rhythmus": {"autor": "Jason E. Roediger (Jer5150)", "lizenz": "CC BY-SA 3.0", "datei": "AIVR from the LV.png"},
  "cll": {"autor": "Mary Ann Thompson", "lizenz": "CC BY-SA 3.0", "datei": "Chronic lymphocytic leukemia.jpg"},
  "gumprecht": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Smudge cell in a peripheral blood smear.jpg"},
  "cml": {"autor": "Paulo Henrique Orlandi Mourao", "lizenz": "CC BY-SA 3.0", "datei": "Chronic Myeloid Leukemia smear 2009-04-09.JPG"},
  "all-blasten": {"autor": "A. Christaras", "lizenz": "CC BY 2.5", "datei": "ALL - Peripherial Blood - Diagnosis - 01.jpg"},
  "multiples-myelom": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Multiple myeloma (1) MG stain.jpg"},
  "kugelzellen": {"autor": "Paulo Henrique Orlandi Mourao", "lizenz": "CC BY-SA 3.0", "datei": "Hereditary Spherocytosis smear 2010-03-17.JPG"},
  "targetzellen": {"autor": "Graham Beards", "lizenz": "CC BY-SA 3.0", "datei": "Target cells and spherocytes.jpg"},
  "akanthozyten": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Acanthocytes, Peripheral Blood (3884092551).jpg"},
  "basophile-tuepfelung": {"autor": "Osaro Erhabor", "lizenz": "CC BY-SA 4.0", "datei": "Basophilic stippling 2.jpg"},
  "pseudo-pelger": {"autor": "Armed Forces Institute of Pathology", "lizenz": "Public Domain", "datei": "Hypogranular neutrophil with a pseudo-Pelger-Huet nucleus in MDS.jpg"},
  "retikulozyten": {"autor": "Ed Uthman", "lizenz": "CC BY 3.0", "datei": "Reticulocytes Human Blood Supravital Stain.jpg"},
  "burkitt-lymphom": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Burkitt lymphoma, touch prep, Wright stain.jpg"},
  "follikulaeres-lymphom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Follicular lymphoma -- low mag.jpg"},
  "tropfenzellen": {"autor": "Paulo Henrique Orlandi Mourao", "lizenz": "CC BY-SA 3.0", "datei": "Teardrop Cells smear 2009-09-22.JPG"},
  "hypersegmentierte-granulozyten": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Hypersegmented Neutrophils (36831145373).jpg"},
  "elliptozyten": {"autor": "Gabriel Caponetti", "lizenz": "CC BY-SA 3.0", "datei": "Hereditary elliptocytosis.jpg"},
  "eisenmangel-ausstrich": {"autor": "Ed Uthman", "lizenz": "CC BY-SA 2.0", "datei": "Iron deficiency anemia.jpg"},
  "ringsideroblasten": {"autor": "Paulo Henrique Orlandi Mourao", "lizenz": "CC BY-SA 3.0", "datei": "Ring Sideroblast smear 2010-01-13.JPG"},
  "thalassaemie-ausstrich": {"autor": "Osaro Erhabor", "lizenz": "CC BY-SA 4.0", "datei": "Delta Beta Thalassemia.jpg"},
  "m-gradient": {"autor": "Steven Fruitsmaak", "lizenz": "CC BY-SA 3.0", "datei": "Monoclonal gammopathy Multiple Myeloma.png"},
  "riesenzellarteriitis": {"autor": "Marvin 101", "lizenz": "CC BY-SA 3.0", "datei": "Cerebral Giant-Cell Vasculitis.jpg"},
  "cmv-einschlusskoerper": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Cytomegalovirus 01.jpg"},
  "barrett-oesophagus": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Barretts esophagus alcian blue high mag.jpg"},
  "hcc-makro": {"autor": "Ed Uthman", "lizenz": "Public Domain", "datei": "Hepatocellular carcinoma 1.jpg"},
  "phaeochromozytom": {"autor": "Michael Feldman", "lizenz": "CC BY 2.0", "datei": "Adrenal paraganglioma clinical Pheochromocytoma.jpg"},
  "sarkoidose-histo": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Sarcoidosis (1) lymph node biopsy.jpg"},
  "alpha-1-antitrypsinmangel": {"autor": "Jerad M. Gardner", "lizenz": "CC BY-SA 3.0", "datei": "Alpha-1 antitrypsin deficiency.PAS Diastase.jpg"},
  "asbestkoerperchen": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Asbestosis high mag.jpg"},
  "lewy-koerperchen": {"autor": "Tulemo", "lizenz": "CC BY-SA 4.0", "datei": "Lewy body in the substantia nigra from a person with Parkinson's disease.jpg"},
  "neurofibrillen": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Histopathology of neurofibrillary tangles in Alzheimer's disease - annotated.jpg"},
  "amyloidose-kongorot": {"autor": "Michael Feldman", "lizenz": "CC BY 2.0", "datei": "Small bowel duodenum with amyloid deposition congo red 10X.jpg"},
  "haemosiderose-leber": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Hemosiderosis high mag.jpg"},
  "mallory-koerperchen": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Mallory body high mag cropped.jpg"},
  "kimmelstiel-wilson": {"autor": "unbekannt (siehe Commons)", "lizenz": "Public Domain", "datei": "Nodular glomerulosclerosis.jpeg"},
  "membranoese-gn": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Membranous nephropathy - mpas - very high mag.jpg"},
  "rpgn-halbmond": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Crescentic glomerulonephritis (2).jpg"},
  "klarzelliges-nzk": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Renal clear cell ca (1) Nephrectomy.jpg"},
  "seminom": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Seminoma of the Testis.jpg"},
  "papillaeres-sd-karzinom": {"autor": "Ed Uthman", "lizenz": "CC BY-SA 2.0", "datei": "Papillary Carcinoma of the Thyroid.jpg"},
  "aspergillus-histo": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Pulmonary aspergillosis (1) invasive type.jpg"},
  "schwannom-histo": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Peripheral schwannoma Antoni type A (2).JPG"},
  "dcis": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Breast DCIS histopathology (1).jpg"},
  "fibroadenom": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Breast fibradenoma (1).jpg"},
  "oligodendrogliom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Oligodendroglioma1 high mag.jpg"},
  "kleinzelliges-bronchialkarzinom": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Lung small cell carcinoma (1) by core needle biopsy.jpg"},
  "uterusmyom-makro": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Leiomyoma.jpg"},
  "teratom-makro": {"autor": "Ed Uthman", "lizenz": "Public Domain", "datei": "Mature cystic teratoma of ovary.jpg"},
  "wilms-tumor": {"autor": "Armed Forces Institute of Pathology", "lizenz": "Public Domain", "datei": "Wilms tumor.jpg"},
  "pneumocystis": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Pneumocystis.jpg"},
  "histoplasmose": {"autor": "CDC, Libero Ajello", "lizenz": "Public Domain", "datei": "Histoplasmosis capsulatum.jpg"},
  "colitis-ulcerosa": {"autor": "Kauczuk", "lizenz": "CC BY-SA 3.0", "datei": "UC granularity.png"},
  "zoeliakie": {"autor": "Abhinav Vasudevan, John S. Lubel", "lizenz": "CC BY 4.0", "datei": "Coeliac disease endoscopy.jpg"},
  "fap": {"autor": "Calicut Medical College", "lizenz": "CC BY-SA 4.0", "datei": "Familial Adenomatous Polyposes Colon -1.jpg"},
  "kolonpolyp": {"autor": "Stephen Holland, M.D.", "lizenz": "CC BY 2.5", "datei": "Polyp-2.jpeg"},
  "kolondivertikel": {"autor": "melvil", "lizenz": "CC BY-SA 4.0", "datei": "Colon diverticulum.jpg"},
  "ulcus-duodeni": {"autor": "melvil", "lizenz": "CC BY-SA 4.0", "datei": "Duodenal ulcer01.jpg"},
  "soor-oesophagitis": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Esophageal candidiasis.jpg"},
  "eosinophile-oesophagitis": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Multi ring esophagus.jpg"},
  "oesophaguskarzinom": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Esophageal adenoca.jpg"},
  "linitis-plastica": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Linitis plastica.jpg"},
  "magenkarzinom-makro": {"autor": "Ed Uthman", "lizenz": "Public Domain", "datei": "Adenocarcinoma of the stomach.jpg"},
  "gist": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "GIST 2.jpg"},
  "angiodysplasie": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Argon plasma coagulation.jpg"},
  "oesophagusvarizen": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Radiology 0045 Nevit.jpg"},
  "mallory-weiss": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Mallory Weiss Tear.tif"},
  "gave-syndrom": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Gastric antral vascular ectasia (before and after).png"},
  "portal-hypertensive-gastropathie": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "PHGastro.jpg"},
  "ischaemische-kolitis": {"autor": "melvil", "lizenz": "CC BY-SA 4.0", "datei": "Ischemic colitis t-colon.jpg"},
  "melanosis-coli": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Melanosis coli.jpg"},
  "hiatushernie": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Hiatus hernia with air-fluid level.jpg"},
  "zenker-divertikel": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Zenker22015Lateral.JPG"},
  "toxisches-megakolon": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Toxisches Megacolon bei Colitis ulcerosa.jpg"},
  "sigmavolvulus": {"autor": "Mont4nha", "lizenz": "CC0", "datei": "Sigmoidvolvulus.jpg"},
  "mibg-phaeochromozytom": {"autor": "Drahreg01", "lizenz": "CC BY-SA 3.0", "datei": "Pheochromocytoma Scan.jpg"},
  "octreoscan-net": {"autor": "Universität Leipzig, siehe Commons", "lizenz": "CC BY 2.0", "datei": "Octreoscan.jpg"},
  "knochenmetastasen-szinti": {"autor": "Ajpolino", "lizenz": "CC BY-SA 4.0", "datei": "Verlauf Prostatakrebs 2011-01 Posttherapie-Szintigramm cropped.jpg"},
  "superscan": {"autor": "İ. B. Güney und andere", "lizenz": "CC BY 4.0", "datei": "Superscan.jpg"},
  "paget-knochen": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Morbus Paget Femur 84jm - Roe 2 Ebenen und Skelett-Szintigraphie - 001.jpg"},
  "meckel-szintigraphie": {"autor": "JasonRobertYoungMD", "lizenz": "CC BY-SA 4.0", "datei": "Meckel's Diverticulum by Technetium-99m Pertechnetate Scan.jpg"},
  "lungenszintigraphie-embolie": {"autor": "E. J. Westgate, G. A. FitzGerald", "lizenz": "CC BY 2.5", "datei": "Pulmonary embolism scintigraphy PLoS.png"},
  "braunes-fett": {"autor": "Hg6996", "lizenz": "Public Domain", "datei": "Brownfat PETCT.jpg"},
  "sentinel-szintigraphie": {"autor": "Jmarchn", "lizenz": "CC0", "datei": "Lymphoscintigraphy and sentinel node with CT in breast cancer.png"},
  "porzellangallenblase": {"autor": "Herbert L. Fred, Hendrik A. van Dijk", "lizenz": "CC BY 2.0", "datei": "Porcelain gallbladder.png"},
  "leberabszess": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Leberabszess - CT axial PV.jpg"},
  "hufeisenniere": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Hufeisenniere CT axial.jpg"},
  "pankreatitis-ct": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Pankreatitis exsudativ CT axial.jpg"},
  "appendizitis-ct": {"autor": "Stefan Tigges", "lizenz": "Public Domain", "datei": "Appendicitis (CT angiogram) (Radiopaedia 154713-127660 Axial 1).jpg"},
  "pleuramesotheliom": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "MesotheliomaCT.jpg"},
  "pneumoperitoneum": {"autor": "Clinical Cases", "lizenz": "CC BY-SA 2.5", "datei": "Pneumoperitoneum modification.jpg"},
  "loa-loa": {"autor": "CDC, DPDx", "lizenz": "Public Domain", "datei": "L loa whole HBa.jpg"},
  "trichinellen": {"autor": "TheMrGrove", "lizenz": "CC BY-SA 4.0", "datei": "Trichinella Spiralis x.s. & l.s. 40x.png"},
  "trichomonas": {"autor": "Graham Beards", "lizenz": "CC BY-SA 4.0", "datei": "Trichomonas May-Grünwald staining.jpg"},
  "elephantiasis": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Elephantiasis.jpg"},
  "paget-mamille": {"autor": "Lily Chu", "lizenz": "Public Domain", "datei": "Paget Disese of the Nipple.jpg"},
});
