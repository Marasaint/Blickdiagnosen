// ============================================================
//  faelle/paket-07.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Schwerpunkt: Bauch, Herz, Niere, Gynäkologie, Knochen, Pathologie und Gift & Natur.
//  Gleicher Aufbau wie in faelle.js.

FAELLE.push(

  // ---------------------------------------------------------- Gastroenterologie & Endoskopie
  {
    id: "echinokokkuszyste", fach: "Gastroenterologie & Endoskopie", loesung: "Echinokokkuszyste (Hydatidenzyste)",
    auch: ["Echinokokkuszyste", "Echinokokkose", "Hydatidenzyste", "Echinococcus granulosus", "Zystische Echinokokkose", "Echinokokkus"],
    befund: ["Blasse Zystenwand aus vielen parallelen Schichten", "Keine Zellen in der Lamellenschicht"],
    merke: "Geschichtete, zellfreie Wand: Echinokokkus. Niemals ohne Schutz anstechen, sonst Anaphylaxie und Aussaat.",
    dd: "Einfache Leberzyste, Zystadenom, Amöbenabszess",
    mehr: "E. granulosus (Hundebandwurm) bildet runde Zysten mit Tochterzysten, meist im rechten Leberlappen, seltener in der Lunge. E. multilocularis (Fuchsbandwurm) wächst wie ein Krebs und kommt in Süddeutschland vor. Ultraschall und Serologie sichern die Diagnose. Je nach Stadium gibt man Albendazol, punktiert unter Schutz mit Alkohol oder Kochsalz (PAIR) oder operiert. Tote, verkalkte Zysten beobachtet man nur. Hunde entwurmen, Hände waschen."
  },
  {
    id: "whipple", fach: "Gastroenterologie & Endoskopie", loesung: "Morbus Whipple",
    auch: ["Morbus Whipple", "Whipple", "Tropheryma whipplei", "Whipple-Krankheit"],
    befund: ["Plumpe, aufgetriebene Dünndarmzotten", "Gefüllt mit blassen, schaumigen Zellen, dazwischen Fettvakuolen"],
    merke: "PAS-positive Makrophagen im Duodenum. Mann um 50, Gelenkschmerz, dann Durchfall und Gewichtsverlust.",
    dd: "Mycobacterium avium (säurefest, HIV), Zöliakie (Zotten fehlen), Lymphangiektasie",
    mehr: "Die Gelenkbeschwerden gehen oft Jahre voraus und werden als Rheuma behandelt, unter TNF-Blockern wird es schlimmer. Der Keim kann auch Herzklappen und Gehirn befallen. Rhythmische Bewegungen von Augen und Kaumuskeln (okulomastikatorische Myorhythmie) kommen nur hier vor. Sicherung mit PCR aus Duodenum, Liquor immer mit untersuchen. Therapie: zwei Wochen Ceftriaxon, dann etwa ein Jahr Cotrimoxazol. Danach kann IRIS mit Fieber auftreten."
  },
  {
    id: "rektumprolaps", fach: "Gastroenterologie & Endoskopie", loesung: "Rektumprolaps",
    auch: ["Rektumprolaps", "Mastdarmvorfall", "Prolaps recti", "Rektumvorfall", "Rektum-Prolaps"],
    nicht: ["anal"],
    befund: ["Großer, roter Schleimhautzylinder vor dem After", "Falten verlaufen ringförmig"],
    merke: "Kreisförmige Falten: Rektumprolaps. Radiäre Falten wie Tortenstücke: Analprolaps durch Hämorrhoiden.",
    dd: "Analprolaps, prolabierter Polyp, Hämorrhoiden Grad IV",
    mehr: "Meist sind es ältere Frauen mit schwachem Beckenboden, oft mit Stuhlinkontinenz und Pressen. Man reponiert mit sanftem Druck, bei starker Schwellung hilft Zucker auf der Schleimhaut, weil er Wasser zieht. Ist der Darm eingeklemmt und dunkel, wird sofort operiert. Sonst fixiert man das Rektum per Laparoskopie (Rektopexie) oder operiert vom Damm aus (Altemeier, Delorme). Bei Kindern an Mukoviszidose denken und einen Schweißtest machen."
  },
  {
    id: "ama", fach: "Gastroenterologie & Endoskopie", loesung: "Antimitochondriale Antikörper (primär biliäre Cholangitis)",
    auch: ["Antimitochondriale Antikörper", "AMA", "Primär biliäre Cholangitis", "PBC", "Primär biliäre Zirrhose", "AMA-M2"],
    befund: ["Grüne Immunfluoreszenz auf Zellen", "Körniges Muster im Plasma, dazu einzelne Punkte in den Kernen"],
    merke: "Müde Frau um 50 mit Juckreiz, alkalische Phosphatase hoch, AMA positiv: PBC.",
    dd: "PSC (pANCA, Perlschnur-Gallenwege, Colitis), Autoimmunhepatitis (SMA, IgG), IgG4-Cholangitis",
    mehr: "AMA vom Typ M2 richten sich gegen die Pyruvatdehydrogenase und finden sich bei über 90 %. Die Punkte im Kern stammen von Antikörpern gegen sp100, sie sind ebenfalls typisch. IgM ist erhöht. Sind AMA und alkalische Phosphatase erhöht, braucht man keine Biopsie. Ursodesoxycholsäure 13 bis 15 mg/kg lebenslang bremst die Krankheit. Bei schlechtem Ansprechen gibt man einen PPAR-Agonisten dazu. Osteoporose und Fettstoffwechsel mitbehandeln, gegen Juckreiz Colestyramin."
  },
  {
    id: "dieulafoy", fach: "Gastroenterologie & Endoskopie", loesung: "Dieulafoy-Läsion",
    auch: ["Dieulafoy-Läsion", "Dieulafoy", "Exulceratio simplex", "Dieulafoy-Ulkus", "Dieulafoy-Blutung"],
    befund: ["Pulsierender, spritzender Blutstrahl im Magen", "Kein Ulkus drumherum erkennbar"],
    merke: "Massive Blutung aus einem winzigen Schleimhautdefekt ohne Ulkus. Meist kleine Kurvatur, bis 6 cm unter der Kardia.",
    dd: "Ulcus ventriculi Forrest Ia, Mallory-Weiss-Riss, Fundusvarizen, Angiodysplasie",
    mehr: "Unter der Schleimhaut liegt eine ungewöhnlich dicke Arterie, die durch einen kleinen Defekt reißt. Die Patienten sind oft älter, herzkrank und nehmen Gerinnungshemmer. Weil es zwischendurch aufhört zu bluten, übersieht man die Stelle leicht und muss mehrfach spiegeln. Blutstillung mit Clip oder Gummiband, bei Rückfall Embolisation. Vor jeder Endoskopie den Kreislauf stabilisieren und erst bei Hb unter 7 g/dl transfundieren (bei Herzkranken unter 8)."
  },
  {
    id: "leistenhernie", fach: "Gastroenterologie & Endoskopie", loesung: "Leistenhernie",
    auch: ["Leistenhernie", "Leistenbruch", "Hernia inguinalis", "Inguinalhernie"],
    nicht: ["schenkel", "nabel", "narben"],
    befund: ["Weiche Vorwölbung in der rechten Leiste (markiert)"],
    merke: "Indirekt: lateral der epigastrischen Gefäße durch den inneren Leistenring. Direkt: medial im Hesselbach-Dreieck.",
    dd: "Schenkelhernie (unter dem Leistenband), Lymphknoten, Varixknoten, Hodenhochstand",
    mehr: "Schmerz, der sich nicht wegdrücken lässt, dazu Erbrechen: eingeklemmt, sofort operieren. Beim Mann ohne Beschwerden darf man abwarten, bei der Frau operiert man, weil oft eine Schenkelhernie dahintersteckt. Üblich ist ein Netz, offen nach Lichtenstein oder minimalinvasiv (TAPP, TEP). Häufigste Folge sind chronische Schmerzen. Bei Säuglingen operiert man bald, die Einklemmung ist dort häufig. Eine gewaltsame Reposition kann den kranken Darm verstecken."
  },
  {
    id: "fettleber", fach: "Gastroenterologie & Endoskopie", loesung: "Steatosis hepatis (Fettleber)",
    auch: ["Fettleber", "Steatosis hepatis", "Steatose", "MASLD", "NAFLD", "Steatohepatitis", "Leberverfettung"],
    befund: ["Leberzellen voller großer, leerer Vakuolen", "Blaugrüne Fasern um das Periportalfeld"],
    merke: "De-Ritis-Quotient GOT/GPT über 2 spricht für Alkohol, unter 1 für die stoffwechselbedingte Fettleber.",
    dd: "Mikrovesikuläre Steatose (Reye, Schwangerschaft), Morbus Wilson, Hepatitis C",
    mehr: "Das Fett löst sich bei der Einbettung heraus, daher die Löcher. Etwa jeder vierte Erwachsene hat eine Fettleber, meist mit Übergewicht und Diabetes. Entscheidend ist die Fibrose: Man schätzt sie mit dem FIB-4-Wert und der Elastographie. 7 bis 10 % weniger Gewicht lassen Entzündung und Narben zurückgehen. Zugelassen für die Fibrose sind Resmetirom und Semaglutid. Die meisten Patienten sterben am Herzen, nicht an der Leber, also auch Blutdruck und LDL behandeln."
  },
  {
    id: "peutz-jeghers-polyp", fach: "Gastroenterologie & Endoskopie", loesung: "Peutz-Jeghers-Polyp",
    auch: ["Peutz-Jeghers-Polyp", "Peutz-Jeghers-Syndrom", "Peutz-Jeghers", "Hamartomatöser Polyp", "Hamartöser Polyp"],
    befund: ["Polyp, der sich wie ein Baum verzweigt", "Muskelbündel als Äste, darüber normale Drüsen"],
    merke: "Braune Flecken an Lippen und Mund plus Invagination: Peutz-Jeghers, Gen STK11.",
    dd: "Adenom, juveniler Polyp, hyperplastischer Polyp, Cronkhite-Canada-Syndrom",
    mehr: "Der Erbgang ist autosomal-dominant. Die Polypen sind Hamartome und sitzen meist im Dünndarm, dort führen sie zu Blutung und Invagination. Das Krebsrisiko im Leben liegt bei bis zu 80 bis 90 %, vor allem Darm, Pankreas und Brust, dazu seltene Tumoren an Eierstock (SCTAT) und Zervix. Überwacht wird ab dem Kindesalter mit Spiegelungen und Kapsel, später mit MRT von Brust und Pankreas. Große Dünndarmpolypen entfernt man vorbeugend mit dem Ballonenteroskop."
  },
  {
    id: "pseudomyxoma", fach: "Gastroenterologie & Endoskopie", loesung: "Pseudomyxoma peritonei",
    auch: ["Pseudomyxoma peritonei", "Gallertbauch", "Pseudomyxom", "Pseudomyxoma"],
    befund: ["CT mit großen Massen geringer Dichte im Bauchraum", "Drücken Darm und Organe ein (Pfeile)"],
    merke: "Aszites lässt sich nicht punktieren, weil er Gallerte ist. Ursprung meist die Appendix.",
    dd: "Aszites, Peritonealkarzinose, Tuberkulose, Zyste",
    mehr: "Ein schleimbildender Tumor der Appendix reißt und verteilt Zellen im Bauch. Schleim eindellt die Leberoberfläche wie eine Muschel (Scalloping), das unterscheidet ihn von Aszites. Die Patienten bemerken einen dicker werdenden Bauch oder eine neue Hernie. Die Operation nach Sugarbaker entfernt alle befallenen Teile des Bauchfells, danach spült man mit warmem Chemotherapeutikum (HIPEC). In guten Zentren leben nach zehn Jahren noch über 60 %."
  },
  {
    id: "nec", fach: "Gastroenterologie & Endoskopie", loesung: "Nekrotisierende Enterokolitis (NEC)",
    auch: ["Nekrotisierende Enterokolitis", "NEC", "NEK", "Nekrotisierende Enterocolitis", "Pneumatosis intestinalis"],
    befund: ["Bauchübersicht eines Neugeborenen", "Feine Luftstreifen in der Darmwand (vergrößert)"],
    merke: "Luft in der Darmwand beim Frühgeborenen: NEC. Muttermilch schützt.",
    dd: "Spontane Darmperforation, Volvulus, Mekoniumileus, Hirschsprung-Enterokolitis",
    mehr: "Betroffen sind vor allem Kinder unter 1500 g, meist in der zweiten bis dritten Lebenswoche nach Beginn der Nahrung. Zeichen sind aufgetriebener Bauch, grüner Magenrest, blutiger Stuhl und Atempausen. Luft in der Pfortader ist ernst, freie Luft bedeutet Perforation. Man stoppt die Nahrung, entlastet den Magen, gibt Antibiotika und kontrolliert das Röntgen alle sechs bis acht Stunden. Bei Perforation wird operiert, Folge kann ein Kurzdarmsyndrom sein."
  },
  {
    id: "pankreaspseudozyste", fach: "Gastroenterologie & Endoskopie", loesung: "Pankreaspseudozyste",
    auch: ["Pankreaspseudozyste", "Pseudozyste", "Pseudozyste des Pankreas", "Pankreas-Pseudozyste"],
    befund: ["Große, glatt begrenzte, wasserdichte Raumforderung (umrandet)", "Liegt zwischen Magen und Pankreas"],
    merke: "Frühestens vier Wochen nach der Pankreatitis. Wand ohne Epithel, deshalb Pseudo.",
    dd: "Muzinöse Zystadenome, IPMN, abgekapselte Nekrose (WON), Duplikaturzyste",
    mehr: "Sie entsteht durch ein Leck im Pankreasgang, nach akuter oder chronischer Pankreatitis. Die Hälfte verschwindet von selbst. Behandeln muss man bei Schmerz, Erbrechen, Ikterus oder Infektion, nicht nach Größe allein: Man leitet sie unter Endosonographie durch die Magenwand ab. Vorher ein Pseudoaneurysma der Milzarterie ausschließen, sonst blutet es. Gab es nie eine Pankreatitis, an einen Tumor denken und den CEA-Wert in der Flüssigkeit messen."
  },
  {
    id: "nabelhernie", fach: "Gastroenterologie & Endoskopie", loesung: "Nabelhernie",
    auch: ["Nabelhernie", "Nabelbruch", "Umbilikalhernie", "Hernia umbilicalis"],
    nicht: ["leisten", "narben"],
    befund: ["Runde, vorgewölbte Schwellung am Nabel eines Erwachsenen", "Haut darüber glatt und reizlos"],
    merke: "Beim Kind schließt sie sich meist bis zum dritten bis fünften Lebensjahr. Beim Erwachsenen nie.",
    dd: "Rektusdiastase, epigastrische Hernie, Sister-Mary-Joseph-Knoten, Caput medusae",
    mehr: "Ursachen beim Erwachsenen sind Übergewicht, Schwangerschaften und Aszites. Der Bruchring ist eng, deshalb klemmt leicht Fett oder Darm ein. Kleine Lücken näht man zu, ab etwa 1 bis 2 cm setzt man ein Netz ein. Bei Leberzirrhose behandelt man erst den Aszites, weil sonst Rückfall und Leck drohen. Platzt die Haut darüber, ist es ein Notfall. Ein harter, dunkler Knoten im Nabel kann eine Metastase aus Magen, Darm oder Ovar sein."
  },
  {
    id: "duenndarm-net", fach: "Gastroenterologie & Endoskopie", loesung: "Neuroendokriner Tumor des Dünndarms (Karzinoid)",
    auch: ["Karzinoid", "Neuroendokriner Tumor", "Dünndarmkarzinoid", "NET des Dünndarms", "Neuroendokriner Tumor des Dünndarms", "Dünndarm-NET"],
    befund: ["Dünndarm mit queren Schleimhautfalten", "Glatter, gelblicher Knoten unter der Schleimhaut"],
    merke: "Flush, Durchfall, Rechtsherzfehler: Karzinoidsyndrom, erst bei Lebermetastasen. 5-HIES im Urin.",
    dd: "GIST, Lipom, Lymphom, Adenokarzinom",
    mehr: "Der Tumor sitzt meist im Ileum, oft an mehreren Stellen, und zieht das Mesenterium sternförmig zusammen, das macht Ileus und Durchblutungsstörung. Serotonin baut die Leber ab, deshalb spürt man es erst nach der Streuung. Es verbraucht Tryptophan, so entsteht Pellagra. Suche mit DOTATATE-PET/CT. Therapie: Operation, Octreotid oder Lanreotid, Lutetium-177-DOTATATE. Vor Narkosen Octreotid geben, sonst droht die Karzinoidkrise."
  },
  {
    id: "kollagene-kolitis", fach: "Gastroenterologie & Endoskopie", loesung: "Kollagene Kolitis (mikroskopische Kolitis)",
    auch: ["Kollagene Kolitis", "Mikroskopische Kolitis", "Kollagenkolitis", "Kollagene Colitis"],
    befund: ["Kolonschleimhaut mit erhaltenen Krypten", "Breites, rosa Band direkt unter dem Epithel"],
    merke: "Wässriger Durchfall, ältere Frau, normale Koloskopie: trotzdem Stufenbiopsien nehmen.",
    dd: "Lymphozytäre Kolitis (viele Lymphozyten im Epithel), Amyloidose, Reizdarm, Zöliakie",
    mehr: "Das Kollagenband ist über 10 µm dick, normal sind unter 5. Auslöser sind NSAR, Protonenpumpenhemmer, SSRI und Rauchen. Die Patienten müssen auch nachts zur Toilette und verlieren Gewicht, Blut im Stuhl gibt es nicht. Oft besteht zugleich eine Zöliakie. Zuerst auslösende Mittel absetzen, dann Budesonid 9 mg für acht Wochen, das hilft über 80 %. Rückfälle sind häufig, dann so niedrig wie möglich weitergeben. Das Krebsrisiko ist nicht erhöht."
  },
  {
    id: "fnh", fach: "Gastroenterologie & Endoskopie", loesung: "Fokale noduläre Hyperplasie (FNH)",
    auch: ["Fokale noduläre Hyperplasie", "FNH", "Fokal noduläre Hyperplasie", "Fokal-noduläre Hyperplasie"],
    befund: ["Farbdoppler der Leber", "Gefäße ziehen von der Mitte sternförmig nach außen"],
    merke: "Radspeichenmuster und zentrale Narbe: FNH. Harmlos, Pille darf bleiben.",
    dd: "Leberzelladenom (blutet, Pille absetzen), Hämangiom, hepatozelluläres Karzinom, Metastase",
    mehr: "Eine Gefäßfehlbildung lässt das Lebergewebe örtlich stärker wachsen. Meist sind es junge Frauen, der Befund ist Zufall. Im Ultraschall mit Kontrastmittel füllt sich der Herd rasch von innen nach außen und bleibt hell. Im MRT speichert er leberspezifisches Kontrastmittel, das Adenom meist nicht. Eine FNH blutet nicht und entartet nicht, deshalb braucht sie keine Therapie und keine Kontrolle. Das Adenom kann ab 5 cm bluten und bei Männern entarten."
  },
  {
    id: "narbenhernie", fach: "Gastroenterologie & Endoskopie", loesung: "Narbenhernie",
    auch: ["Narbenhernie", "Narbenbruch", "Laparozele", "Bauchwandhernie", "Inzisionalhernie", "Hernia cicatricea"],
    nicht: ["nabel", "leisten"],
    befund: ["Sehr große, kugelige Vorwölbung der Bauchwand", "Haut gespannt, Patient liegt auf der Seite"],
    merke: "10 bis 20 % nach Bauchschnitt. Schutz: enge Naht mit kleinen Stichen, Verhältnis Faden zu Wunde mindestens 4:1.",
    dd: "Nabelhernie, Rektusdiastase, Bauchwandtumor, Aszites",
    mehr: "Risikofaktoren sind Wundinfektion, Übergewicht, Rauchen, Steroide und Husten. Der Bruch wächst meist mit der Zeit. Vor der Operation soll der Patient aufhören zu rauchen, abnehmen und den Zucker einstellen. Man verschließt mit Netz hinter dem geraden Bauchmuskel (Sublay). Bei riesigen Brüchen wie hier hat der Darm sein „Wohnrecht“ im Bauch verloren, bringt man ihn plötzlich zurück, steigt der Druck: abdominelles Kompartmentsyndrom. Man dehnt vorher, etwa mit Botulinumtoxin."
  },
  {
    id: "schatzki-ring", fach: "Gastroenterologie & Endoskopie", loesung: "Schatzki-Ring",
    auch: ["Schatzki-Ring", "Schatzki", "Unterer Ösophagusring", "B-Ring", "Ösophagusring"],
    befund: ["Breischluck, scharfe ringförmige Einschnürung unten (Pfeile)", "Darunter kleine Hiatushernie"],
    merke: "Bleibt ab und zu ein Stück Fleisch stecken, dazwischen beschwerdefrei: Schatzki-Ring (Steakhouse-Syndrom).",
    dd: "Eosinophile Ösophagitis, peptische Stenose, Karzinom, Achalasie, Plummer-Vinson-Membran (oben)",
    mehr: "Die dünne Membran aus Schleimhaut sitzt genau am Übergang von Speiseröhre zu Magen. Unter 13 mm Weite macht sie fast immer Beschwerden, über 20 mm nie. Meist besteht eine Hiatushernie und Reflux. Festsitzende Nahrung holt man binnen 24 Stunden endoskopisch heraus, bei Speichelfluss sofort. Danach weitet man den Ring mit Ballon oder Bougie, gibt Protonenpumpenhemmer und nimmt Proben gegen eine eosinophile Ösophagitis."
  },
  {
    id: "korkenzieher-oesophagus", fach: "Gastroenterologie & Endoskopie", loesung: "Korkenzieher-Ösophagus (distaler Ösophagusspasmus)",
    auch: ["Korkenzieherösophagus", "Korkenzieher-Ösophagus", "Diffuser Ösophagusspasmus", "Distaler Ösophagusspasmus", "Ösophagusspasmus"],
    befund: ["Kontrastmittel im Ösophagus mit spiraligen Einschnürungen", "Sieht aus wie ein Korkenzieher"],
    merke: "Brustschmerz wie Angina, auch Nitrat hilft. Immer erst das Herz abklären.",
    dd: "Achalasie (Sektglas), Presbyösophagus, Refluxkrankheit, koronare Herzkrankheit",
    mehr: "Der untere Ösophagus zieht sich zu früh und nicht nacheinander zusammen, weil hemmende Nerven fehlen. Beweisend ist die hochauflösende Manometrie: vorzeitige Kontraktionen bei mindestens 20 % der Schlucke. Heiße und kalte Getränke lösen Anfälle aus. Opioide machen dasselbe Bild. Versuchen kann man Protonenpumpenhemmer, Calciumkanalblocker, Nitrat, Pfefferminzöl oder Trizyklika. Danach Botulinumtoxin, bei schwerem Verlauf spaltet man den Muskel endoskopisch (POEM)."
  },
  {
    id: "perianalabszess", fach: "Gastroenterologie & Endoskopie", loesung: "Perianalabszess",
    auch: ["Perianalabszess", "Periproktitischer Abszess", "Analabszess", "Perianaler Abszess", "Periproktitis"],
    befund: ["Gerötete, pralle Vorwölbung neben dem After", "Haut gespannt und glänzend"],
    merke: "Ubi pus, ibi evacua: spalten, auch nachts. Antibiotika allein heilen nicht.",
    dd: "Analvenenthrombose (bläulich), Pilonidalsinus, Furunkel, Fournier-Gangrän",
    mehr: "Ausgangspunkt ist meist eine entzündete Proktodealdrüse zwischen den Schließmuskeln. Der Schmerz pocht und nimmt beim Sitzen zu. Man eröffnet in Narkose großzügig und lässt die Wunde offen. Bei einem Drittel bleibt eine Analfistel zurück, sie sucht man in derselben Narkose nur vorsichtig. Antibiotika gibt man bei Sepsis, Abwehrschwäche und Diabetes. Kommen Abszesse wieder oder sind es mehrere, an Morbus Crohn denken und ein MRT machen."
  },

  // ---------------------------------------------------------- Radiologie
  {
    id: "muenze-oesophagus", fach: "Radiologie", loesung: "Fremdkörper im Ösophagus (Münze)",
    auch: ["Fremdkörper im Ösophagus", "Münze", "Verschluckte Münze", "Münze im Ösophagus", "Fremdkörper", "Fremdkörperingestion", "Ösophagusfremdkörper"],
    befund: ["Kreisrunder, metalldichter Schatten oben im Brustkorb", "Frontal als volle Scheibe sichtbar"],
    merke: "Runde Scheibe von vorn: Ösophagus. Doppelter Rand: Knopfbatterie, binnen zwei Stunden heraus!",
    dd: "Knopfbatterie, Münze in der Trachea (von vorn als Strich), EKG-Elektrode",
    mehr: "Knopfzellen ätzen durch Strom binnen zwei Stunden ein Loch, das bis in die Aorta reichen kann. Bis zur Endoskopie gibt man Kindern ab einem Jahr alle zehn Minuten Honig. Münzen ohne Beschwerden darf man 12 bis 24 Stunden beobachten, viele rutschen durch. Ist sie im Magen, geht sie fast immer ab. Sofort entfernen: Batterie im Ösophagus, mehrere Magnete, spitze Dinge, Speichelfluss oder Luftnot. Engste Stelle ist der obere Ösophagussphinkter."
  },
  {
    id: "bodypacker", fach: "Radiologie", loesung: "Bodypacking",
    auch: ["Bodypacking", "Bodypacker", "Bodypack", "Drogenkurier", "Drogenpäckchen", "Drogenschmuggel"],
    befund: ["Bauchübersicht", "Viele gleich große, ovale, glatte Schatten im Darm"],
    merke: "Kokain im Päckchen gerissen: sofort operieren. Heroin gerissen: Naloxon und beatmen.",
    dd: "Skybala (Kotballen), Gallensteine, Tablettenreste",
    mehr: "Bodypacker schlucken viele sorgfältig verpackte Päckchen, Bodystuffer wenige schlecht verpackte auf der Flucht. Am sichersten sieht man sie im CT ohne Kontrastmittel. Ohne Beschwerden wartet man unter Überwachung und gibt Makrogol, bis alle abgegangen sind. Endoskopisch bergen ist gefährlich, weil die Hülle reißen kann. Bei Kokainvergiftung gibt man Benzodiazepine, keinen Betablocker. Die Schweigepflicht gilt auch hier, die Polizei darf keine Auskunft erzwingen."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "lebermetastasen", fach: "Pathologie & Histologie", loesung: "Lebermetastasen",
    auch: ["Lebermetastasen", "Metastasenleber", "Leberfiliae", "Lebermetastase", "Filiae der Leber"],
    befund: ["Leberschnitt mit vielen hellen, scharf begrenzten Knoten", "Einige in der Mitte eingesunken"],
    merke: "Metastasen sind in der Leber viel häufiger als Leberkrebs. Eindellung in der Mitte heißt Krebsnabel.",
    dd: "HCC (meist in Zirrhose), Abszesse, Hämangiome, Echinokokkose",
    mehr: "Hier stammt der Tumor aus dem Pankreas. Aus Kolon, Magen und Pankreas kommen die Zellen über die Pfortader, aus Lunge und Brust über die Arterie. Im Rektum ganz unten fließt das Blut an der Leber vorbei, dann streut es zuerst in die Lunge. Einzelne Lebermetastasen eines Darmkrebses kann man herausschneiden, 30 bis 40 % leben dann nach fünf Jahren noch. Bei unbekanntem Ursprung hilft die Immunhistochemie: CK7, CK20, CDX2, TTF-1."
  },

  // ---------------------------------------------------------- Herz, Niere & Gynäkologie
  {
    id: "eug-op", fach: "Herz, Niere & Gynäkologie", loesung: "Eileiterschwangerschaft (Operationspräparat)",
    auch: ["Eileiterschwangerschaft", "Extrauteringravidität", "EUG", "Tubargravidität", "Extrauterine Schwangerschaft", "Tubengravidität"],
    befund: ["Dunkelroter, aufgetriebener Eileiter in der Hand", "Durchsichtige Fruchtblase tritt hervor"],
    merke: "Unterbauchschmerz bei einer Frau im gebärfähigen Alter: immer hCG bestimmen.",
    dd: "Stielgedrehter Ovarialtumor, Hydrosalpinx, Corpus-luteum-Zyste",
    mehr: "Risiken sind frühere Eileiterentzündung, Operation, frühere EUG, Kinderwunschbehandlung und Rauchen. Ab einem hCG von etwa 1500 bis 2000 IE/l sollte man die Fruchthöhle im Uterus sehen. Steigt hCG in 48 Stunden zu langsam und ist der Uterus leer, ist es verdächtig. Bei Kreislaufschwäche oder freier Flüssigkeit sofort Laparoskopie. Bei stabiler Frau, kleinem Befund und niedrigem hCG kann man Methotrexat geben. Rhesus-negative Frauen bekommen Anti-D."
  },
  {
    id: "koronarsklerose", fach: "Herz, Niere & Gynäkologie", loesung: "Koronararteriosklerose",
    auch: ["Koronarsklerose", "Arteriosklerose", "Atherosklerose", "Koronare Herzkrankheit", "KHK", "Koronararteriosklerose", "Atherosklerotische Plaque"],
    befund: ["Querschnitt einer Arterie", "Lumen durch dicke, geschichtete Intima auf etwa die Hälfte verengt"],
    merke: "Der Infarkt entsteht meist nicht an der engsten Stelle, sondern wo eine dünne Kappe über Fett reißt.",
    dd: "Transplantatvaskulopathie, fibromuskuläre Dysplasie, Vaskulitis",
    mehr: "LDL dringt in die Intima ein, oxidiert, Makrophagen fressen es und werden zu Schaumzellen. Glatte Muskelzellen bilden eine Kappe. Ab etwa 70 % Einengung kommt Angina bei Belastung. Nach einem Infarkt gilt für LDL das Ziel unter 55 mg/dl und mindestens halbiert: Statin, dann Ezetimib, dann PCSK9-Hemmer. Risikofaktoren sind Rauchen, Hochdruck, Diabetes, Lipoprotein(a) und frühe Fälle in der Familie. Rauchstopp wirkt am stärksten."
  },
  {
    id: "aortensklerose", fach: "Herz, Niere & Gynäkologie", loesung: "Schwere Aortensklerose",
    auch: ["Aortensklerose", "Atherosklerose", "Arteriosklerose", "Arteriosklerose der Aorta", "Atherosklerose der Aorta", "Aortenatheromatose"],
    befund: ["Aufgeschnittene Aorta", "Oberfläche rau, gelblich, mit Geschwüren und Kalkplatten"],
    merke: "Nach Herzkatheter blaue Zehen, Livedo und steigendes Kreatinin: Cholesterinembolie.",
    dd: "Syphilitische Aortitis (aufsteigende Aorta, Baumrinde), Aortendissektion",
    mehr: "Am stärksten betroffen ist die Aorta unterhalb der Nierenarterien, denn dort fehlen eigene Gefäße in der Wand. Deshalb entstehen dort auch die Aneurysmen. Fettstreifen findet man schon bei Jugendlichen. Aus Plaques lösen sich Thromben und Cholesterinkristalle. Bei der Cholesterinembolie sind die Fußpulse tastbar, im Blut fallen Eosinophile auf. Männern ab 65 bietet die Kasse in Deutschland einmal einen Ultraschall der Bauchaorta an."
  },
  {
    id: "bph-makro", fach: "Herz, Niere & Gynäkologie", loesung: "Benigne Prostatahyperplasie mit Balkenblase",
    auch: ["Benigne Prostatahyperplasie", "BPH", "Prostatahyperplasie", "Balkenblase", "Prostatavergrößerung", "Benignes Prostatasyndrom"],
    befund: ["Aufgeklappte Harnblase mit kräftigen Muskelbalken", "Knotig vergrößerte Prostata darunter"],
    merke: "BPH wächst in der Übergangszone innen, Krebs meist in der peripheren Zone außen. Deshalb tastet man ihn.",
    dd: "Prostatakarzinom, Harnröhrenstriktur, Blasenkarzinom, neurogene Blase",
    mehr: "Die Blase muss gegen den Widerstand anpressen, ihre Muskeln werden zu Balken, dazwischen entstehen Aussackungen. Beschwerden misst der IPSS. Tamsulosin entspannt rasch, macht aber Schwindel und kann bei Kataraktoperationen stören (Floppy Iris). Finasterid verkleinert langsam und halbiert den PSA. Bei Harnverhalt, Steinen, Infekten oder Nierenschaden operiert man (TUR-P, Laser). Vorsicht mit Anticholinergika. Komplikation der TUR-P war das Einschwemmsyndrom mit Hyponatriämie."
  },
  {
    id: "harnblasenkarzinom", fach: "Herz, Niere & Gynäkologie", loesung: "Harnblasenkarzinom",
    auch: ["Harnblasenkarzinom", "Blasenkarzinom", "Urothelkarzinom", "Blasenkrebs", "Übergangszellkarzinom", "Blasentumor"],
    befund: ["CT des Beckens, Kontrastmittel in der Blase", "Aussparung an der linken Wand (Pfeil)"],
    merke: "Schmerzlose Blutung im Urin ab 40: Zystoskopie, auch unter Gerinnungshemmern.",
    dd: "Blasenstein, Koagel, Prostatamittellappen, Endometriose",
    mehr: "Wichtigster Risikofaktor ist Rauchen, dazu aromatische Amine (Farben, Gummi, anerkannte Berufskrankheit), Cyclophosphamid und bei Schistosomiasis das Plattenepithelkarzinom. Man schabt den Tumor aus (TUR-B). Bleibt er oberflächlich, spült man die Blase mit Mitomycin oder BCG. Wächst er in den Muskel, folgen Chemotherapie und Entfernung der Blase oder Radiochemotherapie. Bei Metastasen wirken Enfortumab Vedotin und Pembrolizumab. Rückfälle sind sehr häufig."
  },
  {
    id: "blasenstein", fach: "Herz, Niere & Gynäkologie", loesung: "Harnblasenstein",
    auch: ["Harnblasenstein", "Blasenstein", "Zystolithiasis", "Jackstone", "Urolithiasis", "Blasensteine"],
    nicht: ["gallen"],
    befund: ["Beckenübersicht", "Sternförmiger, sehr dichter Schatten in der Blase"],
    merke: "Sternform (Jackstone) und Calciumoxalat-Dihydrat gehören zusammen. Ursache ist fast immer Restharn.",
    dd: "Verkalktes Myom, Phlebolithen, Fremdkörper, Prostatasteine",
    mehr: "Blasensteine entstehen bei Prostatavergrößerung, neurogener Blase, Dauerkatheter und Fremdkörpern. Typisch ist ein plötzlich unterbrochener Harnstrahl, der im Liegen wieder läuft, dazu Blut am Ende des Wasserlassens. In armen Ländern haben Kinder Blasensteine durch eiweißarme Kost. Man zertrümmert den Stein durch die Harnröhre und behandelt zugleich das Hindernis, sonst kommt er wieder. Infektsteine aus Struvit wachsen bei Proteus mit alkalischem Urin."
  },
  {
    id: "arterielles-ulkus", fach: "Herz, Niere & Gynäkologie", loesung: "Arterielles Ulkus bei pAVK",
    auch: ["Arterielles Ulkus", "pAVK", "Ulcus cruris arteriosum", "Arterielle Verschlusskrankheit", "Periphere arterielle Verschlusskrankheit", "Ischämisches Ulkus"],
    befund: ["Kleines, ausgestanztes Geschwür über dem Knöchel", "Dünne, haarlose, trockene Haut"],
    merke: "Außenknöchel, Zehen, Ferse: arteriell. Innenknöchel mit brauner Haut: venös.",
    dd: "Ulcus cruris venosum, Malum perforans, Pyoderma gangraenosum, Martorell-Ulkus",
    mehr: "Wunde bedeutet Fontaine-Stadium IV. Der Knöchel-Arm-Index unter 0,9 beweist die pAVK, unter 0,5 ist es kritisch. Bei Diabetes sind die Gefäße verkalkt und der Wert falsch hoch, dann misst man an der Zehe. Der Patient lässt nachts das Bein aus dem Bett hängen, weil es dann weniger schmerzt. Vor jeder Amputation prüft man, ob Ballon, Stent oder Bypass geht. Keine Kompression. Dazu Statin, ASS oder Clopidogrel und Rauchstopp."
  },
  {
    id: "endokarditis-makro", fach: "Herz, Niere & Gynäkologie", loesung: "Infektiöse Endokarditis (Mitralklappe)",
    auch: ["Infektiöse Endokarditis", "Endokarditis", "Bakterielle Endokarditis", "Endocarditis", "Mitralklappenendokarditis"],
    befund: ["Aufgeschnittener linker Ventrikel", "Raue, warzige Auflagerungen an der Mitralklappe"],
    merke: "Fieber plus neues Herzgeräusch: drei Paar Blutkulturen vor dem Antibiotikum, dann Echo.",
    dd: "Rheumatische Endokarditis (feine Wärzchen), Libman-Sacks (Lupus), marantische Endokarditis, Myxom",
    mehr: "Häufigster Erreger ist Staphylococcus aureus, bei vorgeschädigter Klappe Viridans-Streptokokken. Hier war es Haemophilus parainfluenzae aus der HACEK-Gruppe. Bei Drogen in die Vene ist die Trikuspidalklappe betroffen, dann streut es in die Lunge. Streptococcus gallolyticus verlangt eine Koloskopie. Behandelt wird vier bis sechs Wochen intravenös. Operiert wird bei Herzschwäche, Abszess (neuer AV-Block), großer Vegetation mit Embolie oder Versagen der Antibiotika."
  },
  {
    id: "dcm-roentgen", fach: "Herz, Niere & Gynäkologie", loesung: "Dilatative Kardiomyopathie (Kardiomegalie)",
    auch: ["Dilatative Kardiomyopathie", "Kardiomegalie", "DCM", "Herzvergrößerung", "Herzinsuffizienz", "Dilatative Cardiomyopathie"],
    befund: ["Stark verbreiterter Herzschatten", "Herz-Thorax-Quotient weit über 0,5"],
    merke: "Vier Säulen bei HFrEF: ACE-Hemmer oder ARNI, Betablocker, MRA, SGLT2-Hemmer.",
    dd: "Perikarderguss (Zeltform), Mehrklappenfehler, Aufnahme im Liegen (täuscht)",
    mehr: "Das Herz ist weit und pumpt schwach. Ursachen sind Gene (Titin, Lamin), Myokarditis, Alkohol, Anthrazykline, Schwangerschaft, HIV, Chagas und schnelles Vorhofflimmern. Koronare Ursachen muss man ausschließen. Ob Erguss oder Muskel, klärt das Echo in Minuten. Die vier Mittel beginnt man rasch nebeneinander in kleiner Dosis. Bleibt die Auswurffraktion nach drei Monaten bei höchstens 35 %, folgt der ICD, bei breitem Linksschenkelblock CRT. Verwandte ersten Grades untersuchen."
  },
  {
    id: "mitralstenose", fach: "Herz, Niere & Gynäkologie", loesung: "Mitralstenose (Fischmaulklappe)",
    auch: ["Mitralstenose", "Mitralklappenstenose", "Fischmaul", "Rheumatische Mitralstenose", "Fischmaulstenose"],
    befund: ["Blick vom Vorhof auf die Mitralklappe", "Verdickte Segel, nur ein schmaler Schlitz bleibt offen"],
    merke: "Paukender erster Ton, Mitralöffnungston, Diastolikum. Vorhofflimmern dabei: Marcumar, kein DOAK.",
    dd: "Vorhofmyxom, Mitralinsuffizienz, Cor triatriatum",
    mehr: "Fast immer steckt ein rheumatisches Fieber nach Streptokokkenangina dahinter, das Jahrzehnte zurückliegt. Der linke Vorhof wird groß, es kommt zu Vorhofflimmern, Schlaganfall, Lungenstau und roten Wangen (Facies mitralis). Schwangerschaft und schneller Puls verschlechtern den Zustand, weil die Füllzeit fehlt. Schwer ist sie unter 1,0 bis 1,5 cm². Ist die Klappe nicht zu verkalkt, sprengt man sie mit dem Ballon, sonst Klappenersatz."
  },
  {
    id: "thorakales-aneurysma", fach: "Herz, Niere & Gynäkologie", loesung: "Thorakales Aortenaneurysma",
    auch: ["Thorakales Aortenaneurysma", "Aortenaneurysma", "TAA", "Aneurysma der thorakalen Aorta", "Thorakales Aneurysma"],
    nicht: ["bauch", "abdominal", "infrarenal"],
    befund: ["Röntgen-Thorax", "Vorwölbung links am Aortenknopf (Pfeil), breites Mediastinum"],
    merke: "Neue Heiserkeit links: N. recurrens. Neben Lungenkrebs an die Aorta denken (Ortner-Syndrom).",
    dd: "Aortendissektion, Lymphom, Thymom, Struma, Bronchialkarzinom",
    mehr: "Aufsteigende Aneurysmen kommen von Bindegewebskrankheiten (Marfan, Loeys-Dietz) und bikuspider Aortenklappe, absteigende von Arteriosklerose, früher oft von Syphilis. Sie machen lange keine Beschwerden. Operiert wird die aufsteigende Aorta ab 55 mm, bei Marfan ab 50 mm, bei Risikofaktoren früher. Absteigende versorgt man ab etwa 55 bis 60 mm mit Stentprothese (TEVAR). Blutdruck senken, kein schweres Heben, Fluorchinolone meiden. Verwandte untersuchen."
  },
  {
    id: "takayasu", fach: "Herz, Niere & Gynäkologie", loesung: "Takayasu-Arteriitis",
    auch: ["Takayasu-Arteriitis", "Takayasu", "Pulslose Krankheit", "Aortenbogensyndrom", "Morbus Takayasu", "Takayasu-Arteritis"],
    befund: ["Angiographie des Aortenbogens", "Lange, glatte Engen der abgehenden Arterien"],
    merke: "Frau unter 40, kein Puls am Arm, Blutdruck rechts und links verschieden.",
    dd: "Riesenzellarteriitis (über 50), Arteriosklerose, fibromuskuläre Dysplasie, Thoracic-Outlet-Syndrom",
    mehr: "Die Vaskulitis großer Gefäße wurde zuerst bei jungen Frauen in Ostasien beschrieben. Zuerst kommen Fieber, Nachtschweiß und Gewichtsverlust, später Armschwäche, Schwindel und Hochdruck durch Enge der Nierenarterien. BSG und CRP können trotz Aktivität normal sein. Man sucht mit MR-Angiographie, PET/CT und Ultraschall nach einer verdickten Wand. Therapie: hoch dosiertes Prednisolon plus Methotrexat oder TNF-Blocker. Stents nur, wenn die Entzündung ruht."
  },
  {
    id: "vur", fach: "Herz, Niere & Gynäkologie", loesung: "Vesikoureteraler Reflux",
    auch: ["Vesikoureteraler Reflux", "VUR", "Reflux", "Vesikorenaler Reflux", "Harnreflux", "Miktionszystourethrogramm"],
    befund: ["Kontrastmittel aus der Blase läuft in beide Harnleiter hoch", "Nierenkelche beidseits gefüllt und leicht erweitert"],
    merke: "Kleinkind mit Fieber ohne Husten und Schnupfen: Urin gewinnen. Säubern, dann Katheter oder Mittelstrahl, kein Beutel.",
    dd: "Ureterabgangsstenose, Megaureter, hintere Harnröhrenklappen",
    mehr: "Der Harnleiter läuft zu kurz durch die Blasenwand, deshalb fehlt das Ventil. Grad I bis V, hier III. Man untersucht nach fieberhaften Harnwegsinfekten mit auffälligem Ultraschall. Niedrige Grade verschwinden meist mit dem Wachstum. Vorbeugend gibt man bei höherem Grad Trimethoprim oder Nitrofurantoin in kleiner Dosis. Bei Durchbruchsinfekten unterspritzt man die Mündung oder pflanzt den Harnleiter neu ein. Narben (DMSA-Szintigraphie) führen zu Hochdruck."
  },
  {
    id: "fmd", fach: "Herz, Niere & Gynäkologie", loesung: "Fibromuskuläre Dysplasie der Nierenarterie",
    auch: ["Fibromuskuläre Dysplasie", "FMD", "Nierenarterienstenose", "Perlschnurarterie", "Fibromuskuläre Dysplasie der Nierenarterie"],
    befund: ["Angiographie der Nierenarterie", "Wechsel aus Engen und Aussackungen wie eine Perlenkette"],
    merke: "Junge Frau mit Hochdruck und Strömungsgeräusch am Bauch: Perlschnur, Ballon ohne Stent heilt oft.",
    dd: "Arteriosklerose (Abgang, Älterer, Raucher), Polyarteriitis nodosa, Takayasu-Arteriitis",
    mehr: "Es ist keine Entzündung und keine Arteriosklerose, sondern eine Störung der mittleren Wandschicht. Sie sitzt in der Mitte und im hinteren Teil der Nierenarterie. Ähnliche Veränderungen gibt es an Karotis und Vertebralis, dort drohen Dissektion und Aneurysmen, deshalb einmal Kopf bis Becken untersuchen. Hinweise sind Hochdruck vor dem 30. Lebensjahr und niedriges Kalium. ACE-Hemmer nicht bei beidseitiger Stenose, sonst steigt das Kreatinin."
  },
  {
    id: "nussknacker", fach: "Herz, Niere & Gynäkologie", loesung: "Nussknacker-Syndrom",
    auch: ["Nussknacker-Syndrom", "Nutcracker-Syndrom", "Nussknackersyndrom", "Kompression der linken Nierenvene", "Nutcracker"],
    befund: ["CT mit Kontrastmittel", "Linke Nierenvene eingeengt zwischen Aorta und oberer Mesenterialarterie (Pfeil)"],
    merke: "Schlanker junger Mensch, Blut im Urin, Flankenschmerz links, Varikozele links.",
    dd: "IgA-Nephropathie, Nierenstein, Nierentumor mit Venenthrombus, Wilkie-Syndrom",
    mehr: "Die Vene wird wie eine Nuss im Knacker eingeklemmt, der Druck steigt und kleine Venen im Nierenbecken reißen. Bei Frauen kommen Beckenschmerzen durch gestaute Ovarialvenen dazu. Oft reicht es, abzuwarten und zuzunehmen, bei Jugendlichen wächst sich vieles aus. Bei schweren Beschwerden versetzt man die Vene oder legt eine Stütze außen an. Drückt derselbe Winkel auf das Duodenum, heißt das Wilkie-Syndrom: Erbrechen nach starker Gewichtsabnahme."
  },
  {
    id: "hydrosalpinx", fach: "Herz, Niere & Gynäkologie", loesung: "Hydrosalpinx",
    auch: ["Hydrosalpinx", "Saktosalpinx", "Sactosalpinx", "Verschlossener Eileiter", "Hydrosalpinx links"],
    nicht: ["Hydronephrose"],
    befund: ["Vaginaler Ultraschall", "Echofreie, gewundene, wurstförmige Struktur mit unvollständiger Trennwand"],
    merke: "Verschlossener, mit Wasser gefüllter Eileiter nach Chlamydien. Vor einer IVF entfernen oder verschließen.",
    dd: "Ovarialzyste (rund, eigener Ovarrand), Darmschlinge (Peristaltik), Tuboovarialabszess",
    mehr: "Nach einer aufsteigenden Infektion verklebt das Ende des Eileiters. Viele merken davon nichts, bis der Kinderwunsch ausbleibt. Die Flüssigkeit fließt in den Uterus zurück und halbiert die Chance einer IVF. Bei Fieber und eitrigem Inhalt handelt es sich um eine Pyosalpinx. Eine Adnexitis behandelt man früh, etwa mit Ceftriaxon, Doxycyclin und Metronidazol, und den Partner mit. Frauen unter 25 können jährlich kostenlos auf Chlamydien testen."
  },
  {
    id: "uterus-bicornis", fach: "Herz, Niere & Gynäkologie", loesung: "Uterus bicornis",
    auch: ["Uterus bicornis", "Zweihörniger Uterus", "Uterusfehlbildung", "Uterus bicornuatus", "Uterus bicornis mit Schwangerschaft"],
    befund: ["Vaginaler Ultraschall quer", "Zwei getrennte Gebärmutterhöhlen, rechts im Bild kleine Fruchthöhle"],
    merke: "Müller-Gänge nicht ganz verschmolzen: Uterus bicornis. Verschmolzen, aber Wand nicht aufgelöst: Septum.",
    dd: "Uterus septus (glatter Fundus), Uterus didelphys, Eileiterschwangerschaft",
    mehr: "Der äußere Umriss entscheidet: Beim Uterus bicornis hat der Fundus eine Delle über 1 cm, beim Septum ist er glatt. Das zeigen 3D-Ultraschall oder MRT. Folgen sind Fehlgeburt, Frühgeburt und Beckenendlage. Ein Septum kann man hysteroskopisch durchtrennen, beim Bicornis operiert man fast nie. Weil Niere und Müller-Gang zusammen entstehen, hat fast jede dritte Frau auch eine Fehlbildung der Niere, also Ultraschall der Nieren."
  },
  {
    id: "takotsubo", fach: "Herz, Niere & Gynäkologie", loesung: "Takotsubo-Kardiomyopathie",
    auch: ["Takotsubo-Kardiomyopathie", "Takotsubo", "Stress-Kardiomyopathie", "Broken-Heart-Syndrom", "Tako-Tsubo", "Apical ballooning"],
    befund: ["Linksventrikulographie in der Systole", "Spitze bläht sich auf, Basis zieht sich kräftig zusammen"],
    merke: "Frau nach den Wechseljahren, großer Schreck, Bild wie Infarkt, aber freie Kranzgefäße.",
    dd: "Vorderwandinfarkt, Myokarditis, Phäochromozytom, Koronarspasmus",
    mehr: "Die Form erinnert an eine japanische Tintenfischfalle mit engem Hals. Katecholamine lähmen vorübergehend den Muskel. Das EKG zeigt ST-Hebungen und später tiefe T-Negativierungen mit langer QT-Zeit, Troponin steigt nur mäßig. Ohne Herzkatheter lässt sich ein Infarkt nicht ausschließen. Nach Tagen bis Wochen erholt sich das Herz. Im Schock mit Enge im Ausflusstrakt keine Katecholamine. In der Akutphase sterben etwa 4 bis 5 %, also gut überwachen."
  },
  {
    id: "vorhofmyxom", fach: "Herz, Niere & Gynäkologie", loesung: "Vorhofmyxom",
    auch: ["Vorhofmyxom", "Myxom", "Herzmyxom", "Linksatriales Myxom", "Atriales Myxom", "Herztumor"],
    befund: ["Vierkammerblick", "Rundliche, bewegliche Masse im linken Vorhof"],
    merke: "Häufigster gutartiger Herztumor. Stiel am Vorhofseptum, Geräusch ändert sich mit der Lage (Tumorplop).",
    dd: "Vorhofthrombus, Vegetation, Metastase, papilläres Fibroelastom",
    mehr: "Klassisch ist eine Trias: Zeichen einer Mitralstenose, Embolien und Allgemeinsymptome wie Fieber und Gewichtsverlust durch Interleukin-6. Das täuscht eine Endokarditis oder Vaskulitis vor. Bei jungem Schlaganfall also immer ein Echo machen. Man operiert rasch, weil jederzeit eine Embolie droht. Bei mehreren Myxomen und Flecken auf der Haut liegt der Carney-Komplex vor (PRKAR1A). Bei Kindern ist das Rhabdomyom häufiger, es gehört zur tuberösen Sklerose."
  },
  {
    id: "onkozytom", fach: "Herz, Niere & Gynäkologie", loesung: "Onkozytom der Niere",
    auch: ["Onkozytom", "Nierenonkozytom", "Renales Onkozytom", "Onkozytom der Niere"],
    befund: ["CT, gut begrenzter Tumor der rechten Niere (Pfeile)", "Sternförmige, dunkle Narbe in der Mitte"],
    merke: "Radspeichen und zentrale Narbe: Onkozytom, gutartig. Sicher ist das aus dem Bild allein aber nicht.",
    dd: "Chromophobes und klarzelliges Nierenzellkarzinom, Angiomyolipom (Fett)",
    mehr: "Die Zellen sind prall mit Mitochondrien gefüllt, daher das rosa, körnige Plasma und die mahagonibraune Farbe. Es macht 3 bis 7 % der festen Nierentumoren aus. Weil auch Karzinome Narben haben, biopsiert oder operiert man meist, möglichst nierenerhaltend. Im Sestamibi-SPECT speichert das Onkozytom kräftig, das klarzellige Karzinom nicht. Viele Onkozytome an beiden Nieren plus Hautknötchen und Lungenzysten: Birt-Hogg-Dubé-Syndrom."
  },
  {
    id: "ventrikelaneurysma", fach: "Herz, Niere & Gynäkologie", loesung: "Ventrikelaneurysma nach Infarkt",
    auch: ["Ventrikelaneurysma", "Herzwandaneurysma", "Linksventrikuläres Aneurysma", "Herzaneurysma", "Vorderwandaneurysma"],
    befund: ["Zeichnung eines Herzquerschnitts", "Vorderwand dünn, vernarbt und ausgesackt"],
    merke: "ST-Hebung, die Wochen nach dem Infarkt bleibt: Aneurysma.",
    dd: "Falsches Aneurysma (gedeckte Ruptur, enger Hals), Takotsubo, Divertikel",
    mehr: "Der tote Muskel wird zur dünnen Narbe, die sich in der Systole nach außen wölbt. Folgen sind Herzschwäche, Kammertachykardien und Thromben, die ins Gehirn streuen. Sieht man im Echo einen Thrombus, gibt man drei bis sechs Monate einen Gerinnungshemmer. Ein echtes Aneurysma reißt selten. Das falsche Aneurysma ist dagegen eine vom Herzbeutel abgedeckte Ruptur und muss operiert werden. ACE-Hemmer nach dem Infarkt mindern den Umbau."
  },

  // ---------------------------------------------------------- Radiologie
  {
    id: "maisonneuve", fach: "Radiologie", loesung: "Maisonneuve-Fraktur",
    auch: ["Maisonneuve-Fraktur", "Maisonneuve", "Hohe Fibulafraktur", "Proximale Fibulafraktur"],
    befund: ["Seitliches Knie mit Unterschenkel", "Schräger Bruch der oberen Fibula"],
    merke: "Jeder Schmerz am Sprunggelenk: auch die Fibula am Knie abtasten. Verletzt sind Syndesmose und Membrana interossea.",
    dd: "Isolierter Fibulaschaftbruch durch Schlag, Weber-C-Fraktur",
    mehr: "Der Fuß knickt nach außen, die Kraft läuft über die zerrissene Syndesmose nach oben und bricht die Fibula knapp unter dem Knie. Am Sprunggelenk sieht man manchmal nur eine erweiterte Gabel oder einen Bruch des Innenknöchels. Deshalb immer den ganzen Unterschenkel röntgen. Der N. peroneus läuft um das Fibulaköpfchen: Fußhebung prüfen. Das Sprunggelenk ist instabil, man stellt die Syndesmose mit Schrauben oder Fadensystem."
  },
  {
    id: "segond", fach: "Radiologie", loesung: "Segond-Fraktur",
    auch: ["Segond-Fraktur", "Segond", "Kreuzbandriss", "Vordere Kreuzbandruptur", "VKB-Ruptur"],
    befund: ["Kniegelenk frontal", "Feines Knochenstück außen neben dem Tibiaplateau (markiert)"],
    merke: "Kleiner Knochen, große Folge: In über 75 % ist das vordere Kreuzband gerissen.",
    dd: "Abriss des Tractus iliotibialis, Abriss am Fibulaköpfchen (Arcuate-Zeichen), Gelenkkörper",
    mehr: "Bei Innenrotation und Varusstress reißt das anterolaterale Band ein Stück der Tibia ab, oft beim Fußball oder Skifahren. Danach folgt immer ein MRT, denn meist sind auch Menisken verletzt. Klinisch prüft man Lachman-Test (am empfindlichsten), vordere Schublade und Pivot-Shift. Junge und sportliche Patienten bekommen einen Bandersatz aus eigener Sehne, andere behandelt man zunächst mit Training. Ein blutiger Erguss spricht auch ohne Bruch für einen Kreuzbandriss."
  },
  {
    id: "kienboeck", fach: "Radiologie", loesung: "Morbus Kienböck (Lunatumnekrose)",
    auch: ["Morbus Kienböck", "Kienböck", "Lunatumnekrose", "Lunatummalazie", "Mondbeinnekrose"],
    befund: ["Linke Hand von oben", "Mondbein verdichtet und verformt, Elle kürzer als die Speiche"],
    merke: "Junger Handwerker mit Schmerz in der Mitte des Handgelenks ohne Unfall: Mondbein.",
    dd: "Skaphoidpseudarthrose, Ulna-Impaktion, Ganglion, rheumatoide Arthritis",
    mehr: "Das Mondbein stirbt ab, weil es schlecht durchblutet und stark belastet wird. Eine kurze Elle (Minusvariante) und Arbeit mit Presslufthämmern fördern es, Letzteres kann als Berufskrankheit gelten. Das MRT zeigt die Nekrose früh, das Röntgen erst später. Die Stadien nach Lichtman reichen von I bis IV. Früh stellt man ruhig oder verkürzt die Speiche, um das Mondbein zu entlasten. Spät entfernt man die obere Handwurzelreihe oder versteift."
  },
  {
    id: "jones-fraktur", fach: "Radiologie", loesung: "Jones-Fraktur (Metatarsale V)",
    auch: ["Jones-Fraktur", "Jones", "Metatarsale-V-Fraktur", "Basisfraktur des Metatarsale V", "Mittelfußfraktur", "Fraktur des fünften Mittelfußknochens"],
    befund: ["Fuß schräg", "Querer Spalt an der Basis des fünften Mittelfußknochens"],
    merke: "Jones heilt schlecht, weil dort zwei Blutversorgungen aneinandergrenzen. Der Abriss an der Spitze heilt gut.",
    dd: "Abrissfraktur der Tuberositas, Ermüdungsbruch, Apophyse beim Kind (längs), Os vesalianum",
    mehr: "Der Bruch liegt am Übergang vom breiten Ende zum Schaft, etwa 1,5 cm von der Spitze entfernt. Er entsteht durch Umknicken über den Vorfuß. Behandlung sind sechs bis acht Wochen Entlastung im Stiefel, Sportler bekommen gleich eine Schraube. Nach den Ottawa-Regeln röntgt man den Fuß bei Druckschmerz an der Basis des fünften Mittelfußknochens oder am Kahnbein oder wenn der Patient keine vier Schritte gehen kann."
  },
  {
    id: "smith-fraktur", fach: "Radiologie", loesung: "Smith-Fraktur",
    auch: ["Smith-Fraktur", "Smith", "Distale Radiusfraktur", "Flexionsfraktur", "Radiusfraktur", "Smith-Fraktur Handgelenk"],
    nicht: ["Colles"],
    befund: ["Handgelenk in zwei Ebenen", "Bruch der Speiche, Hand und Fragment nach palmar verschoben"],
    merke: "Colles: Fragment nach dorsal, Fall auf die offene Hand. Smith: nach palmar, Fall auf den Handrücken.",
    dd: "Colles-Fraktur, Barton-Fraktur (Gelenkfläche), Galeazzi-Fraktur",
    mehr: "Die Smith-Fraktur ist viel seltener als die Colles-Fraktur und fast immer instabil, weil die Beugesehnen das Fragment ziehen. Deshalb versorgt man sie meist mit einer Platte von der Beugeseite. Vorher und nachher prüft man den N. medianus: Gefühl an Daumen bis Ringfinger, Opposition des Daumens. Bei Frauen nach den Wechseljahren ist der Bruch der Anlass, nach Osteoporose zu suchen. Zu viel Schmerz und Schwellung später: CRPS."
  },
  {
    id: "barton-fraktur", fach: "Radiologie", loesung: "Barton-Fraktur (palmar)",
    auch: ["Barton-Fraktur", "Barton", "Reversed Barton", "Palmare Barton-Fraktur", "Distale Radiusfraktur", "Radiusfraktur"],
    nicht: ["Colles"],
    befund: ["3D-CT des rechten Handgelenks", "Randstück der Speiche abgeschert, Handwurzel folgt ihm"],
    merke: "Barton: Bruch durch die Gelenkfläche mit Verrenkung der Hand. Colles und Smith liegen außerhalb.",
    dd: "Smith-Fraktur, Chauffeur-Fraktur (Processus styloideus), perilunäre Luxation",
    mehr: "Man unterscheidet eine dorsale und eine palmare Form, hier liegt die palmare vor. Weil der Rand der Gelenkfläche fehlt, rutscht die Handwurzel immer wieder heraus, ein Gips hält das nicht. Man operiert mit einer stützenden Platte. Das CT zeigt Stufen in der Gelenkfläche, ab etwa 2 mm droht Arthrose. Der amerikanische Chirurg John Rhea Barton beschrieb die Verletzung 1838. Begleitend reißt oft das Band zwischen Kahn- und Mondbein."
  },
  {
    id: "rippenfraktur", fach: "Radiologie", loesung: "Rippenserienfraktur mit Pneumothorax",
    auch: ["Rippenserienfraktur", "Rippenfrakturen", "Rippenfraktur", "Rippenbrüche", "Pneumothorax", "Thoraxtrauma"],
    befund: ["Mehrere gebrochene Rippen rechts", "Luftsaum ohne Lungenzeichnung, Lunge teils kollabiert"],
    merke: "Drei benachbarte Rippen an zwei Stellen gebrochen: instabiler Thorax, atmet paradox.",
    dd: "Alte verheilte Brüche, Metastasen, einzelner Bruch",
    mehr: "Bei Brüchen der ersten bis dritten Rippe an große Gefäße, bei den unteren an Leber und Milz denken. Das Röntgenbild übersieht viele Brüche, das CT nicht. Gefährlich ist weniger der Knochen als die Lungenprellung darunter und der Schmerz, der das Abhusten verhindert. Also gut betäuben, notfalls mit Katheter am Rückenmark, und Atemtraining. Bei Pneumothorax und Beatmung eine Drainage legen. Bei Kindern ohne Unfall an Misshandlung denken."
  },
  {
    id: "osg-arthrose", fach: "Radiologie", loesung: "Posttraumatische Sprunggelenksarthrose",
    auch: ["Sprunggelenksarthrose", "OSG-Arthrose", "Arthrose des Sprunggelenks", "Posttraumatische Arthrose", "Arthrose", "Obere Sprunggelenksarthrose"],
    befund: ["Seitliches Sprunggelenk", "Gelenkspalt fast weg, Verdichtung und Knochenzacken"],
    merke: "Vier Arthrosezeichen: Spalt schmal, Sklerose unter dem Knorpel, Osteophyten, Zysten.",
    dd: "Charcot-Fuß, rheumatoide Arthritis, Talusnekrose, Hämophile Arthropathie",
    mehr: "Am Sprunggelenk ist die Arthrose in etwa 70 bis 80 % Folge einer Verletzung, an Hüfte und Knie dagegen meist ohne klare Ursache. Der Schmerz beginnt beim Anlaufen und bei Belastung. Man beginnt mit Schuhen mit Abrollsohle, Physiotherapie und Schmerzmitteln. Später stehen Versteifung und Prothese zur Wahl. Die Versteifung ist sehr haltbar, belastet aber die Nachbargelenke. Die Prothese erhält die Bewegung, muss aber öfter gewechselt werden."
  },
  {
    id: "symphysensprengung", fach: "Radiologie", loesung: "Symphysensprengung (Open-Book-Verletzung)",
    auch: ["Symphysensprengung", "Open-Book-Fraktur", "Open book", "Beckenfraktur", "Symphysenruptur", "Beckenringfraktur", "Symphysendiastase"],
    befund: ["Beckenübersicht", "Schambeine weit auseinander (Pfeil)"],
    merke: "Schock nach Unfall: Beckengurt auf Höhe der Trochanteren anlegen, nicht am Beckenkamm.",
    dd: "Symphysenlockerung in der Schwangerschaft, Blasenekstrophie, Schambeinfraktur",
    mehr: "Das Becken klappt auf wie ein Buch, dabei reißen Venen und Arterien, und mehrere Liter Blut verschwinden im kleinen Becken. Ab 2,5 cm Weite sind auch die vorderen Bänder am Iliosakralgelenk zerrissen. Nicht am Becken rütteln. Blut an der Harnröhre: keinen Katheter schieben, zuerst Kontrastdarstellung. Bei Schock folgen Beckengurt, Fixateur, Tamponade oder Embolisation, dazu Tranexamsäure binnen drei Stunden. Später setzt man eine Platte."
  },
  {
    id: "blowout-fraktur", fach: "Radiologie", loesung: "Blow-out-Fraktur (Orbitabodenfraktur)",
    auch: ["Blow-out-Fraktur", "Orbitabodenfraktur", "Blowout-Fraktur", "Orbitaboden-Fraktur", "Orbitafraktur"],
    befund: ["Koronares CT", "Orbitaboden links eingebrochen, Gewebe hängt in die Kieferhöhle (umrandet)"],
    merke: "Tennisball aufs Auge, Doppelbilder beim Blick nach oben, taube Wange (N. infraorbitalis).",
    dd: "Jochbeinfraktur, Sinusitis maxillaris, endokrine Orbitopathie",
    mehr: "Der Druck auf das Auge sprengt die dünnste Stelle, dabei klemmen Fett oder der M. rectus inferior ein. Die Patienten dürfen nicht schnäuzen, sonst pumpen sie Luft in die Augenhöhle. Der Augenarzt prüft Sehschärfe und Netzhaut. Bei Kindern federt der Knochen zurück und klemmt den Muskel ab, ohne dass das Auge rot ist, dazu Übelkeit und langsamer Puls: binnen 24 bis 48 Stunden operieren. Sonst wartet man, bis die Schwellung nachlässt."
  },
  {
    id: "acg-sprengung", fach: "Radiologie", loesung: "AC-Gelenksprengung (Schultereckgelenk)",
    auch: ["AC-Gelenksprengung", "ACG-Sprengung", "Schultereckgelenksprengung", "Akromioklavikulargelenkluxation", "Schultereckgelenksluxation", "Tossy", "AC-Gelenk-Luxation", "Rockwood"],
    befund: ["Rechte Schulter", "Äußeres Schlüsselbeinende steht über dem Akromion (Pfeil)"],
    merke: "Klaviertastenphänomen: Das Schlüsselbein federt beim Herunterdrücken zurück.",
    dd: "Laterale Klavikulafraktur, vordere Schulterluxation, AC-Arthrose",
    mehr: "Typisch ist der Sturz mit dem Fahrrad direkt auf die Schulter. Zuerst reißen die Bänder am Gelenk selbst, dann die korakoklavikulären. Nach Rockwood behandelt man Grad I und II mit Schlinge und früher Bewegung, IV bis VI mit Operation. Grad III ist umstritten, meist beginnt man ohne Operation. Man vergleicht beide Seiten, bei Grad IV steht das Schlüsselbein nach hinten und man sieht es nur in der axialen Aufnahme. Operieren sollte man in den ersten zwei bis drei Wochen."
  },
  {
    id: "kalkschulter", fach: "Radiologie", loesung: "Tendinosis calcarea (Kalkschulter)",
    auch: ["Tendinosis calcarea", "Kalkschulter", "Tendinitis calcarea", "Tendinopathia calcarea", "Tendinosis calcarea der Schulter"],
    befund: ["Rechte Schulter", "Dichter Schatten über dem Oberarmkopf im Ansatz der Supraspinatussehne (markiert)"],
    merke: "Am meisten schmerzt es, wenn der Körper den Kalk gerade auflöst. Dann heilt es meist bald.",
    dd: "Rotatorenmanschettenruptur, Tuberculum-majus-Fraktur, Frozen Shoulder, Infektion",
    mehr: "In der Sehne lagert sich Hydroxylapatit ab, meist bei Frauen zwischen 30 und 50. In der Auflösungsphase wird der Kalk weich wie Zahnpasta, die Schulter ist heiß und unbeweglich und wirkt wie eine Gelenkinfektion, auch mit CRP-Anstieg. Es helfen NSAR, Steroid in den Schleimbeutel und Ausspülen mit der Nadel unter Ultraschall. Stoßwellen wirken bei hartem Kalk. Der schmerzhafte Bogen zwischen 60 und 120 Grad spricht für ein Engpasssyndrom."
  },
  {
    id: "hill-sachs", fach: "Radiologie", loesung: "Hill-Sachs-Läsion",
    auch: ["Hill-Sachs-Läsion", "Hill-Sachs", "Hill-Sachs-Delle", "Hill-Sachs-Defekt"],
    befund: ["Schulter nach Reposition", "Kerbe außen oben am Oberarmkopf (Pfeil)"],
    merke: "Hill-Sachs: Delle hinten außen am Kopf. Bankart: Abriss des vorderen unteren Labrums. Beide nach vorderer Luxation.",
    dd: "Fraktur des Tuberculum majus, Reversed Hill-Sachs (vorn, nach hinterer Luxation), Erosion bei RA",
    mehr: "Der weiche Kopf schlägt bei der Luxation gegen den harten Pfannenrand. Am besten sieht man die Kerbe bei nach innen gedrehtem Arm oder im MRT. Bei Patienten unter 20 Jahren springt die Schulter in bis zu 80 bis 90 % wieder heraus, deshalb operiert man Junge und Sportler früher. Vor und nach der Reposition prüft man den N. axillaris (Gefühl über dem Deltamuskel). Über 40 ist eher die Rotatorenmanschette gerissen. Hintere Luxation: Krampfanfall oder Strom."
  },
  {
    id: "le-fort", fach: "Radiologie", loesung: "Le-Fort-I-Fraktur",
    auch: ["Le-Fort-Fraktur", "Le Fort", "Le-Fort-I-Fraktur", "Mittelgesichtsfraktur", "Le Fort I"],
    befund: ["3D-CT des Schädels", "Querer Bruch durch den Oberkiefer über den Zahnwurzeln"],
    merke: "I: Zahnreihe allein beweglich. II: Pyramide mit Nase. III: ganzes Mittelgesicht abgesprengt.",
    dd: "Jochbeinfraktur, Alveolarfortsatzfraktur, Le Fort II und III",
    mehr: "Man fasst die oberen Zähne und die Stirn und prüft, was sich bewegt. Der Biss passt nicht mehr. Bei II und III drohen Brillenhämatom, Liquorfluss und Verletzung der Schädelbasis, also keine Magensonde und keinen Tubus durch die Nase. Lebensgefährlich sind Blutung und verlegter Atemweg. Den Patienten, wenn er wach ist, nach vorn gebeugt sitzen lassen. René Le Fort ließ um 1900 Gewichte auf Leichenköpfe fallen und fand so die drei Linien."
  },
  {
    id: "nasenbeinfraktur", fach: "Radiologie", loesung: "Nasenbeinfraktur",
    auch: ["Nasenbeinfraktur", "Nasenbeinbruch", "Nasenfraktur", "Nasenbruch", "Fraktur des Nasenbeins"],
    befund: ["Seitliche Aufnahme der Nase", "Bruchlinie im Nasenbein mit kleiner Stufe"],
    merke: "Immer in die Nase schauen: Septumhämatom sofort entlasten, sonst stirbt der Knorpel (Sattelnase).",
    dd: "Sutura nasomaxillaris, Gefäßrinne, Le-Fort-II-Fraktur",
    mehr: "Die Nase ist der am häufigsten gebrochene Knochen im Gesicht. Die Diagnose stellt man mit den Augen und Fingern, das Röntgenbild ist nicht nötig. Das Septumhämatom ist eine prallelastische, bläuliche Schwellung beidseits und kann sich binnen Tagen infizieren. Eine schiefe Nase richtet man entweder sofort oder nach fünf bis zehn Tagen ein, wenn die Schwellung weg ist. Klarer Ausfluss kann Liquor sein. Bei Kindern an Misshandlung denken."
  },
  {
    id: "unterkieferfraktur", fach: "Radiologie", loesung: "Unterkieferfraktur",
    auch: ["Unterkieferfraktur", "Mandibulafraktur", "Kieferfraktur", "Kieferbruch", "Unterkieferbruch"],
    befund: ["3D-CT des Schädels", "Verschobener Bruch am rechten Kieferwinkel, zweite Bruchlinie gegenüber"],
    merke: "Der Unterkiefer ist wie ein Ring: Ein Bruch, dann den zweiten suchen.",
    dd: "Kiefergelenkluxation, Alveolarfortsatzfraktur, pathologische Fraktur bei Zyste",
    mehr: "Der Patient sagt, die Zähne passen nicht mehr aufeinander. Unterlippe und Kinn sind taub, wenn der N. alveolaris inferior verletzt ist. Schlag aufs Kinn bricht oft beide Gelenkfortsätze, auf eine Platzwunde dort also achten. Bei doppeltem Bruch vorn fällt die Zunge nach hinten: Atemweg freihalten. Kann der Patient einen Holzspatel mit den Zähnen festhalten und brechen, ist ein Bruch sehr unwahrscheinlich. Man verplattet und gibt bei offenem Bruch Antibiotika."
  },
  {
    id: "nof", fach: "Radiologie", loesung: "Nichtossifizierendes Fibrom",
    auch: ["Nichtossifizierendes Fibrom", "Nicht ossifizierendes Fibrom", "NOF", "Fibröser Kortikalisdefekt", "Nicht-ossifizierendes Fibrom"],
    befund: ["Unterschenkel oberhalb des Sprunggelenks", "Traubige, helle Stelle am Rand mit weißem Saum"],
    merke: "„Don't touch“-Läsion: typisches Bild beim Jugendlichen, keine Biopsie, heilt von selbst.",
    dd: "Aneurysmatische Knochenzyste, fibröse Dysplasie, Osteoidosteom, Brodie-Abszess",
    mehr: "Etwa jedes dritte Kind hat eine solche Stelle, meist an Femur oder Tibia nahe der Wachstumsfuge. Man entdeckt sie zufällig. Mit dem Wachstum wandert sie Richtung Schaft, verdichtet sich und verschwindet. Nur wenn sie mehr als die Hälfte des Knochens einnimmt, kann er brechen, dann schränkt man Sport ein oder füllt sie auf. Mehrere Herde mit Café-au-lait-Flecken: Neurofibromatose 1 oder Jaffé-Campanacci-Syndrom."
  },
  {
    id: "tibiakopffraktur", fach: "Radiologie", loesung: "Tibiakopffraktur",
    auch: ["Tibiakopffraktur", "Tibiaplateaufraktur", "Schienbeinkopffraktur", "Tibiakopfbruch"],
    befund: ["Knie frontal", "Mehrere Bruchlinien durch das Tibiaplateau, Gelenkfläche eingesunken"],
    merke: "Meist lateral, weil das Bein leicht in X-Stellung steht. Fußpulse und Kompartmentsyndrom prüfen.",
    dd: "Kreuzbandausriss, Segond-Fraktur, Insuffizienzfraktur",
    mehr: "Es passiert beim Skifahren, bei Unfällen mit der Stoßstange und bei Älteren schon beim Stolpern. Nach Schatzker gibt es sechs Typen, V und VI betreffen beide Seiten und gehen mit starker Schwellung einher. Dann legt man erst einen Fixateur an und operiert, wenn die Haut wieder Falten zeigt. Das CT ist Pflicht für die Planung. Die Gelenkfläche hebt man an, unterfüttert sie und verplattet. Etwa sechs bis zwölf Wochen Entlastung, später droht Arthrose."
  },
  {
    id: "lipohaemarthros", fach: "Radiologie", loesung: "Lipohämarthros",
    auch: ["Lipohämarthros", "Lipohaemarthros", "Fett-Blut-Spiegel", "Lipohämarthrose", "Fett-Blut-Spiegel im Knie"],
    befund: ["Seitliches Knie, Patient liegt", "Waagerechte Linie oberhalb der Patella (Pfeil)"],
    merke: "Fett schwimmt auf Blut. Wo Fett im Gelenk ist, ist ein Knochen gebrochen, auch wenn man ihn nicht sieht.",
    dd: "Hämarthros ohne Fett (Kreuzbandriss), Gelenkerguss, Luft nach Punktion",
    mehr: "Das Fett kommt aus dem Knochenmark und tritt durch den Bruch ins Gelenk. Man sieht den Spiegel nur bei waagerechtem Strahlengang, deshalb nach Unfall das liegende Knie seitlich so aufnehmen. Meist steckt eine Tibiakopffraktur dahinter, das CT findet sie. Punktiert man das Knie, schwimmen Fettaugen auf dem Blut wie auf Suppe. Das gibt es auch an Schulter und Ellenbogen. Reines Blut ohne Fett spricht für Kreuzband oder Patellaluxation."
  },
  {
    id: "pilon-fraktur", fach: "Radiologie", loesung: "Pilon-tibiale-Fraktur",
    auch: ["Pilon-tibiale-Fraktur", "Pilonfraktur", "Pilon-Fraktur", "Distale Tibiafraktur", "Pilon-tibial-Fraktur"],
    befund: ["Drei Ansichten des Sprunggelenks", "Zertrümmertes unteres Ende der Tibia, Fibula ebenfalls gebrochen"],
    merke: "Stauchung aus der Höhe. Pilon heißt Stößel: Der Talus schlägt von unten in die Tibia.",
    dd: "Weber-C-Fraktur, Talusfraktur, distale Unterschenkelschaftfraktur",
    mehr: "Anders als bei Knöchelbrüchen durch Umknicken ist die tragende Gelenkfläche zerstört. Die Weichteile sind dünn, es entstehen Spannungsblasen. Deshalb geht man in zwei Schritten vor: sofort Fixateur, nach ein bis zwei Wochen Platten. Wer zu früh aufschneidet, riskiert Infekt und offenen Knochen. Nach dem Sturz auch Fersenbein, Becken und Lendenwirbel untersuchen. Trotz guter Operation entwickelt etwa die Hälfte eine Arthrose, Rauchen verschlechtert alles."
  },
  {
    id: "silikose", fach: "Radiologie", loesung: "Silikose (komplizierte Form)",
    auch: ["Silikose", "Staublunge", "Quarzstaublunge", "Pneumokoniose", "Komplizierte Silikose"],
    befund: ["Röntgen-Thorax", "Beidseits große, dichte Verschattungen in den Oberfeldern, dazu kleine Knötchen"],
    merke: "Oberfeld: Silikose. Unterfeld: Asbest. Bei Silikose immer an Tuberkulose denken.",
    dd: "Sarkoidose, Tuberkulose, Bronchialkarzinom, Kohlenarbeiterpneumokoniose",
    mehr: "Quarzstaub trifft Bergleute, Steinmetze, Sandstrahler und heute Verarbeiter von Kunststein-Küchenplatten, bei denen es schon nach wenigen Jahren schwer verläuft. Alveolarmakrophagen sterben am Quarz und lösen Narben aus. Lymphknoten verkalken wie eine Eierschale. Fließen Knoten zusammen, spricht man von progressiver massiver Fibrose. Mit Rheuma heißt es Caplan-Syndrom. Quarz macht auch Lungenkrebs. Heilen kann man nicht, der Verdacht ist meldepflichtig (BK 4101)."
  },
  {
    id: "ameloblastom-ct", fach: "Radiologie", loesung: "Ameloblastom",
    auch: ["Ameloblastom", "Kiefertumor", "Adamantinom des Kiefers", "Odontogener Tumor"],
    befund: ["Axiales CT des Unterkiefers", "Links aufgetriebener, ausgehöhlter Kieferwinkel"],
    merke: "Seifenblasen am Kieferwinkel: gutartig, wächst aber örtlich zerstörend und kommt wieder.",
    dd: "Keratozyste, follikuläre Zyste, zentrales Riesenzellgranulom, Myxom",
    mehr: "Der Tumor stammt vom Zahnschmelz bildenden Epithel. Die Schwellung wächst über Jahre ohne Schmerz, Zähne lockern sich. Unter dem Mikroskop sieht man Inseln, deren äußere Zellen wie Palisaden stehen und die Kerne nach innen drehen. Häufig liegt eine BRAF-V600E-Mutation vor. Nur Auskratzen führt in mehr als der Hälfte zum Rückfall, deshalb entfernt man den Knochen mit etwa 1 bis 2 cm Abstand und ersetzt ihn mit der Fibula. Jahrzehntelang nachsehen."
  },
  {
    id: "keratozyste-opg", fach: "Radiologie", loesung: "Odontogene Keratozyste",
    auch: ["Odontogene Keratozyste", "Keratozyste", "Keratozystischer odontogener Tumor", "Kieferzyste", "OKC"],
    befund: ["Panoramaaufnahme", "Scharf begrenzte Aufhellung im rechten Unterkieferast (Pfeile)"],
    merke: "Mehrere Keratozysten bei jungem Menschen: Gorlin-Goltz-Syndrom (PTCH1) mit vielen Basaliomen.",
    dd: "Ameloblastom, follikuläre Zyste (um eine Zahnkrone), radikuläre Zyste (an toter Wurzel)",
    mehr: "Die Zyste wächst der Länge nach im Knochen und treibt ihn kaum auf, deshalb fällt sie spät auf. Beim Punktieren kommt käsiges Material. Sie hat eine dünne, gewellte, verhornte Auskleidung und kleine Tochterzysten, daher kehrt sie nach einfachem Ausschälen in 20 bis 30 % zurück. Man schält sie aus und fräst den Rand nach. Beim Gorlin-Syndrom findet man außerdem verkalkte Falx, gespaltene Rippen und Grübchen an Händen, Bestrahlung ist dort verboten."
  },

  // ---------------------------------------------------------- Sonographie
  {
    id: "hueftsono", fach: "Sonographie", loesung: "Hüftsonographie des Säuglings (nach Graf)",
    auch: ["Hüftsonographie", "Säuglingshüfte", "Hüftultraschall", "Hüftsonografie", "Hüftsonographie nach Graf", "Hüftdysplasie", "Graf"],
    befund: ["Längsschnitt der Hüfte", "Rundlicher, knorpeliger Hüftkopf in der Pfanne, helle gerade Linie des Darmbeins"],
    merke: "Alpha-Winkel mindestens 60 Grad: reif (Typ I). In Deutschland für alle bei der U3 (4. bis 5. Woche).",
    dd: "Schultersonographie, Schenkelhalsfraktur, Koxitis mit Erguss",
    mehr: "Der Hüftkopf ist noch Knorpel und im Röntgen unsichtbar, im Ultraschall aber gut zu sehen. Risikokinder mit Beckenendlage, Familie oder Klumpfuß schallt man schon bei der U2. Der Alpha-Winkel beschreibt das knöcherne Dach, der Beta-Winkel das knorpelige. Typ IIa darf bis zwölf Wochen nachreifen, ab IIc braucht es Spreizhose oder Schiene, III und IV werden eingerenkt. Zeichen sind Ortolani-Klick, ungleiche Falten und eingeschränktes Abspreizen."
  },

  // ---------------------------------------------------------- Radiologie
  {
    id: "hueftdysplasie", fach: "Radiologie", loesung: "Angeborene Hüftluxation (Erwachsene)",
    auch: ["Hüftluxation", "Angeborene Hüftluxation", "Hüftdysplasie", "Kongenitale Hüftluxation", "Hüftgelenksluxation", "Hohe Hüftluxation"],
    befund: ["Beckenübersicht", "Linke Pfanne leer und flach (Pfeil), Hüftkopf steht weit oben am Darmbein"],
    merke: "Unbehandelt entsteht eine neue, falsche Pfanne. Trendelenburg-Zeichen: Becken sinkt zur gesunden Seite.",
    dd: "Traumatische Luxation, Koxarthrose, Zustand nach Koxitis, Epiphyseolyse",
    mehr: "Früher übersah man die Luxation oft, heute findet sie der Ultraschall bei der U3. Die Betroffenen hinken, haben ein kürzeres Bein, ein Hohlkreuz und früh Schmerzen in Knie und Rücken. Sind beide Seiten betroffen, watscheln sie. Eine leichtere Dysplasie ist die häufigste Ursache für Hüftarthrose vor dem 50. Lebensjahr, dann kann man die Pfanne drehen (Osteotomie nach Ganz). Bei hoher Luxation ist die Hüftprothese schwierig, der N. ischiadicus wird leicht überdehnt."
  },

  // ---------------------------------------------------------- Nuklearmedizin
  {
    id: "bamberger-marie", fach: "Nuklearmedizin", loesung: "Hypertrophe Osteoarthropathie (Pierre-Marie-Bamberger)",
    auch: ["Hypertrophe Osteoarthropathie", "Pierre-Marie-Bamberger-Syndrom", "Marie-Bamberger-Syndrom", "Pierre-Marie-Bamberger", "Marie-Bamberger", "Hypertrophe pulmonale Osteoarthropathie"],
    befund: ["Skelettszintigraphie von vorn und hinten", "Streifige Speicherung entlang der langen Röhrenknochen beider Beine"],
    merke: "Trommelschlegelfinger plus schmerzende Unterschenkel: Röntgen der Lunge, Bronchialkarzinom suchen.",
    dd: "Knochenmetastasen (fleckig), Schienbeinkantensyndrom, Superscan, Paget",
    mehr: "Der Knochen bildet unter der Knochenhaut neue Schichten, vor allem an Tibia und Fibula. In der Szintigraphie sieht das aus wie parallele Schienen. Meist steckt ein nicht kleinzelliges Lungenkarzinom dahinter, seltener Mukoviszidose, Herzfehler mit Zyanose oder Leberzirrhose. Vermittler sind VEGF und Prostaglandin E2. Entfernt man den Tumor, verschwinden die Schmerzen oft in Tagen. Sonst helfen NSAR und Zoledronat. Es gibt auch eine erbliche Form."
  },

  // ---------------------------------------------------------- Rheuma & Bewegungsapparat
  {
    id: "eitriges-punktat", fach: "Rheuma & Bewegungsapparat", loesung: "Eitriges Gelenkpunktat (septische Arthritis)",
    auch: ["Septische Arthritis", "Eitriges Gelenkpunktat", "Eitrige Arthritis", "Gelenkempyem", "Gelenkpunktat", "Kniegelenkempyem", "Bakterielle Arthritis"],
    befund: ["Becher mit trüber, gelblicher Gelenkflüssigkeit", "Zeitung wäre dadurch nicht lesbar"],
    merke: "Heißes Gelenk: punktieren vor dem Antibiotikum. Über 50.000 Leukozyten/µl gilt als septisch.",
    dd: "Gicht (Kristalle), Pseudogicht, reaktive Arthritis, Borreliose, Hämarthros",
    mehr: "Meist ist es Staphylococcus aureus und das Knie. Bei jungen, sexuell aktiven Menschen mit wandernden Gelenkschmerzen und Pusteln an Gonokokken denken. Kristalle schließen eine Infektion nicht aus. Knorpel geht binnen Tagen zugrunde, deshalb noch am selben Tag spülen und Cefazolin oder Flucloxacillin geben. Prothesen haben niedrigere Grenzen, schon ab etwa 3000 Zellen/µl. Beim Kind mit Hüftschmerz und Fieber zuerst Ultraschall, dann punktieren."
  },
  {
    id: "scheuermann", fach: "Rheuma & Bewegungsapparat", loesung: "Morbus Scheuermann (Adoleszentenkyphose)",
    auch: ["Morbus Scheuermann", "Scheuermann", "Adoleszentenkyphose", "Scheuermann-Kyphose", "Rundrücken", "Hyperkyphose"],
    befund: ["Junger Mann beugt sich vor", "Spitzer, fester Buckel an der Brustwirbelsäule"],
    merke: "Beim Vorbeugen bleibt der Buckel eckig: Scheuermann. Verschwindet er beim Aufrichten, ist es Haltung.",
    dd: "Haltungsschwäche, Gibbus bei Tuberkulose, Morbus Bechterew, Osteoporose",
    mehr: "Bei Jugendlichen wachsen die Wirbel vorn langsamer und werden keilförmig. Kriterien sind mindestens drei benachbarte Wirbel mit je 5 Grad Keil, unregelmäßige Deckplatten und Schmorl-Knötchen, das sind Bandscheiben, die in den Wirbel einbrechen. Meist reichen Krankengymnastik und Sport. Ein Korsett hilft, solange der Jugendliche wächst und der Winkel über 50 Grad liegt. Operiert wird ab etwa 75 Grad. Schwere Arbeit im Sitzen belastet, normaler Sport nicht."
  },
  {
    id: "myositis-ossificans", fach: "Rheuma & Bewegungsapparat", loesung: "Heterotope Ossifikation am Ellenbogen",
    auch: ["Heterotope Ossifikation", "Myositis ossificans", "Heterotope Ossifikationen", "Periartikuläre Ossifikation"],
    befund: ["Seitlicher Ellenbogen mit Radiusköpfchenprothese", "Wolkiger Knochen in den Weichteilen davor"],
    merke: "Vorbeugen mit Indometacin oder einmal Bestrahlung (7 Gy) rund um die Operation.",
    dd: "Osteosarkom (reift in der Mitte zuerst), Kalkablagerung, freie Fragmente",
    mehr: "Nach Verletzung, Hüftprothese, Verbrennung, Schädel-Hirn-Trauma oder Querschnittlähmung bildet sich Knochen, wo keiner hingehört. Das Gelenk wird steif. Der Rand reift zuerst, das unterscheidet ihn vom Osteosarkom. Früh sind Phosphatase und Szintigraphie auffällig, das Bild ähnelt einer Thrombose. Entfernen darf man ihn erst, wenn er reif ist, meist nach sechs bis zwölf Monaten. Eine seltene Erbkrankheit (FOP, Gen ACVR1) beginnt mit krummer Großzehe, dort nie biopsieren."
  },
  {
    id: "osteochondrosis-dissecans", fach: "Rheuma & Bewegungsapparat", loesung: "Osteochondrosis dissecans (Knie)",
    auch: ["Osteochondrosis dissecans", "Osteochondrose dissecans", "OCD", "Gelenkmaus", "Osteochondrosis dissecans des Knies"],
    befund: ["Tunnelaufnahme des Knies", "Muldenförmige Aufhellung an der Femurkondyle (Pfeile)"],
    merke: "Knie: seitliche Fläche der medialen Kondyle. Löst sich das Stück, heißt es Gelenkmaus und blockiert.",
    dd: "Meniskusriss, Osteonekrose des Älteren (Morbus Ahlbäck), normale Verknöcherung beim Kind",
    mehr: "Ein Stück Knochen unter dem Knorpel stirbt ab und kann sich lösen, meist bei sportlichen Jugendlichen. Weitere Orte sind Talus und Capitulum humeri. Das Knie schmerzt bei Belastung, später klemmt es. Das MRT zeigt, ob Flüssigkeit hinter das Stück läuft, dann ist es instabil. Sind die Wachstumsfugen offen, heilt es in der Hälfte durch drei bis sechs Monate Sportpause. Sonst bohrt man an, schraubt das Stück fest oder ersetzt den Knorpel."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "pott-gibbus", fach: "Pathologie & Histologie", loesung: "Tuberkulöse Spondylitis (Morbus Pott)",
    auch: ["Morbus Pott", "Spondylitis tuberculosa", "Tuberkulöse Spondylitis", "Gibbus", "Pott-Buckel", "Wirbelsäulentuberkulose", "Pott"],
    befund: ["Aufgesägte Wirbelsäule im Glas", "Wirbelkörper zerstört, Knick mit spitzem Winkel"],
    merke: "Zwei benachbarte Wirbel, Bandscheibe lange erhalten, kalter Abszess im Psoas: Tuberkulose.",
    dd: "Bakterielle Spondylodiszitis (Bandscheibe früh zerstört), Metastasen, Scheuermann, Fraktur",
    mehr: "Das Präparat von 1910 stammt aus dem Musée Dupuytren in Paris. Die Bakterien kommen über das Blut in die vorderen Wirbelteile, meist an Brust und oberer Lende. Der Patient hat monatelang Rückenschmerz mit Nachtschweiß. Knickt die Säule ein, droht Querschnittlähmung. Man punktiert unter CT und testet mit PCR und Kultur. Vier Mittel zwei Monate, dann Isoniazid und Rifampicin, zusammen meist neun bis zwölf Monate. Operiert wird bei Lähmung oder Instabilität."
  },
  {
    id: "osteosarkom", fach: "Pathologie & Histologie", loesung: "Osteosarkom (Histologie)",
    auch: ["Osteosarkom", "Osteogenes Sarkom", "Knochensarkom"],
    nicht: ["chondro"],
    befund: ["Stark atypische Zellen mit dunklen Kernen", "Dazwischen rosa, ungeordnetes Osteoid"],
    merke: "Bösartige Zellen, die selbst Osteoid bilden: Osteosarkom. Jugendlicher, Knie, nächtlicher Schmerz.",
    dd: "Ewing-Sarkom (kleine blaue Zellen, Schaft), Chondrosarkom, Kallus, Osteoblastom",
    mehr: "Im Röntgenbild sieht man ein Codman-Dreieck und strahlige Verkalkungen (Sunburst). Risikofaktoren sind Retinoblastom-Gen, Li-Fraumeni-Syndrom, frühere Bestrahlung und im Alter Morbus Paget. Biopsieren darf nur das Zentrum, das auch operiert, weil der Stichkanal mit entfernt werden muss. Therapie: Chemotherapie (Methotrexat, Doxorubicin, Cisplatin), Operation, Chemotherapie. So überleben etwa zwei Drittel. Metastasen sitzen in der Lunge und lassen sich oft herausschneiden."
  },
  {
    id: "chondrosarkom", fach: "Pathologie & Histologie", loesung: "Chondrosarkom",
    auch: ["Chondrosarkom", "Knorpelsarkom", "Maligner Knorpeltumor"],
    nicht: ["osteosarkom"],
    befund: ["Bläuliche, knorpelartige Grundsubstanz", "Dicht stehende, ungleiche Knorpelzellen, teils doppelkernig"],
    merke: "Älterer Mensch, Becken oder Rumpf, Schmerz: Knorpeltumor dort ist bis zum Beweis bösartig.",
    dd: "Enchondrom (Hand, meist gutartig), Osteosarkom, Chordom",
    mehr: "Das Röntgenbild zeigt ringförmige, popcornartige Verkalkungen und eine angenagte Kortikalis. Es entsteht neu oder aus Enchondromen und Osteochondromen, vor allem bei Morbus Ollier und Maffucci-Syndrom. Viele tragen Mutationen in IDH1 oder IDH2. Chemotherapie und Bestrahlung wirken kaum, weil der Tumor langsam wächst und wenig durchblutet ist, also muss die Operation vollständig sein. Grad 1 streut fast nie, Grad 3 in mehr als der Hälfte."
  },
  {
    id: "fibroese-dysplasie", fach: "Pathologie & Histologie", loesung: "Fibröse Dysplasie",
    auch: ["Fibröse Dysplasie", "Fibröse Knochendysplasie", "Morbus Jaffé-Lichtenstein", "Jaffé-Lichtenstein"],
    befund: ["Zellreiches Bindegewebe", "Dünne, gebogene Knochenbälkchen wie chinesische Schriftzeichen, ohne Osteoblastensaum"],
    merke: "Milchglas im Röntgen, Hirtenstab am Femur. GNAS-Mutation nur in einem Teil der Zellen.",
    dd: "Ossifizierendes Fibrom (mit Osteoblasten), Morbus Paget, Meningeom am Schädel, NOF",
    mehr: "Statt reifem Knochen wächst Bindegewebe mit unreifen Bälkchen. Meist ist nur ein Knochen betroffen und es fällt zufällig auf. Mehrere Herde plus Café-au-lait-Flecken mit zackigem Rand und verfrühte Pubertät ergeben das McCune-Albright-Syndrom. Weil die Mutation das Gs-Protein dauerhaft einschaltet, können auch Schilddrüse und Hypophyse überaktiv sein. Bestrahlen darf man nicht, das erhöht das Krebsrisiko. Bisphosphonate lindern Schmerzen, Brüche und Fehlstellungen operiert man."
  },
  {
    id: "basedow-histo", fach: "Pathologie & Histologie", loesung: "Morbus Basedow (Histologie)",
    auch: ["Morbus Basedow", "Basedow", "Graves", "Graves-Krankheit", "Basedow-Struma", "Morbus Graves"],
    befund: ["Follikel mit hohem, in das Lumen gefaltetem Epithel", "Kolloid am Rand ausgefranst und blass"],
    merke: "Merseburger Trias: Struma, Exophthalmus, Tachykardie. TRAK positiv.",
    dd: "Papilläres Karzinom (Milchglaskerne), autonomes Adenom, Hashimoto-Thyreoiditis",
    mehr: "Antikörper gegen den TSH-Rezeptor treiben die Schilddrüse an, sie verbraucht das Kolloid. Man gibt Thiamazol über 12 bis 18 Monate und Propranolol. Bei Fieber und Halsschmerz sofort Blutbild: Agranulozytose. In der Frühschwangerschaft nimmt man Propylthiouracil. Etwa die Hälfte bekommt einen Rückfall, dann Radiojod oder Operation. Bei aktiver Augenbeteiligung kein Radiojod ohne Steroidschutz. Rauchen verschlechtert die Augen am stärksten."
  },
  {
    id: "hashimoto", fach: "Pathologie & Histologie", loesung: "Hashimoto-Thyreoiditis",
    auch: ["Hashimoto-Thyreoiditis", "Hashimoto", "Autoimmunthyreoiditis", "Chronisch lymphozytäre Thyreoiditis", "Hashimoto-Thyreoiditis Histologie"],
    befund: ["Schilddrüsengewebe voller Lymphozyten", "Ein Lymphfollikel mit Keimzentrum, Follikel klein und verdrängt"],
    merke: "Lymphfollikel mit Keimzentrum in der Schilddrüse plus TPO-Antikörper: Hashimoto.",
    dd: "Morbus Basedow, De-Quervain-Thyreoiditis (Schmerz, Riesenzellen), Riedel-Struma, Lymphom",
    mehr: "Es ist die häufigste Ursache der Unterfunktion in Ländern mit genug Jod. Große, rosa Follikelzellen heißen Hürthle- oder Onkozyten. Im Ultraschall ist die Drüse echoarm und fleckig. Am Anfang kann kurz eine Überfunktion auftreten. Bei TSH über 10 mU/l oder deutlichen Beschwerden gibt man Levothyroxin, nüchtern und getrennt von Eisen und Kaffee. Oft kommen Typ-1-Diabetes, Zöliakie oder Addison dazu. Wächst die Drüse plötzlich, an ein Lymphom denken."
  },
  {
    id: "de-quervain", fach: "Pathologie & Histologie", loesung: "Subakute Thyreoiditis de Quervain",
    auch: ["Subakute Thyreoiditis", "Thyreoiditis de Quervain", "De Quervain", "Granulomatöse Thyreoiditis", "De-Quervain-Thyreoiditis"],
    befund: ["Schilddrüsenfollikel, einer von Entzündungszellen umringt", "Granulom mit Riesenzellen um das Kolloid"],
    merke: "Halsschmerz bis zum Ohr nach Virusinfekt, BSG sehr hoch, in der Szintigraphie keine Aufnahme.",
    dd: "Hashimoto (kein Schmerz), eitrige Thyreoiditis, Einblutung in eine Zyste, Pharyngitis",
    mehr: "Nach einem Atemwegsinfekt wird die Schilddrüse hart und druckempfindlich, oft wandert der Schmerz von einer Seite zur anderen. Zerstörte Follikel setzen Hormon frei, deshalb bringt Thiamazol nichts. Man gibt NSAR, bei starken Schmerzen Prednisolon, das wirkt binnen zwei Tagen, und einen Betablocker. Danach folgt für einige Wochen eine Unterfunktion, bei 5 bis 15 % bleibt sie. Nicht verwechseln mit der Sehnenscheidenentzündung de Quervain am Daumen."
  },
  {
    id: "nsd-adenom", fach: "Pathologie & Histologie", loesung: "Nebenschilddrüsenadenom",
    auch: ["Nebenschilddrüsenadenom", "Adenom der Nebenschilddrüse", "Epithelkörperchenadenom", "Parathyreoideaadenom", "Primärer Hyperparathyreoidismus"],
    befund: ["Zellreicher Knoten ohne Fett, scharf begrenzt", "Rechts normales Drüsengewebe mit Fettzellen"],
    merke: "Calcium hoch, Phosphat niedrig, Parathormon hoch: primärer Hyperparathyreoidismus. Stein-, Bein-, Magenpein.",
    dd: "Hyperplasie aller vier Drüsen (MEN), Nebenschilddrüsenkarzinom, Schilddrüsenadenom",
    mehr: "In 80 bis 85 % ist es ein einzelnes Adenom. Meist fällt nur das hohe Calcium auf. Man misst Calcium im Urin, um die familiäre hypokalziurische Hyperkalzämie auszuschließen, denn dort hilft keine Operation. Mit Ultraschall und Sestamibi oder Cholin-PET findet man den Knoten. Operiert wird bei Steinen, Osteoporose, Alter unter 50 oder sehr hohem Calcium. Fällt das Parathormon nach zehn Minuten um die Hälfte, war es das richtige. Danach auf Krämpfe achten (Hungry bone)."
  },
  {
    id: "conn-adenom", fach: "Pathologie & Histologie", loesung: "Aldosteronproduzierendes Nebennierenadenom (Conn-Syndrom)",
    auch: ["Conn-Syndrom", "Nebennierenadenom", "Conn-Adenom", "Aldosteronom", "Nebennierenrindenadenom", "Primärer Hyperaldosteronismus", "Morbus Conn"],
    befund: ["Aufgeschnittene Nebenniere", "Runder, leuchtend gelber Knoten von etwa einem Zentimeter"],
    merke: "Hochdruck, der auf drei Mittel nicht anspricht, mit oder ohne niedriges Kalium: Aldosteron-Renin-Quotient.",
    dd: "Kortisolbildendes Adenom, Phäochromozytom (braun, Mark), Metastase, Myelolipom",
    mehr: "Die gelbe Farbe kommt vom Cholesterin, aus dem Aldosteron entsteht. Bis zu 10 % aller Hypertoniker haben die Krankheit, meist mit normalem Kalium. Vor dem Test setzt man Spironolacton vier Wochen ab. Nach dem Bestätigungstest folgt das CT, dann misst man Aldosteron in beiden Nebennierenvenen, weil Knoten auch stumm sein können. Einseitig: laparoskopisch entfernen. Beidseitig: Spironolacton oder Eplerenon. Herz und Nieren leiden stärker als bei gewöhnlichem Hochdruck."
  },
  {
    id: "nnr-karzinom", fach: "Pathologie & Histologie", loesung: "Nebennierenrindenkarzinom",
    auch: ["Nebennierenrindenkarzinom", "Nebennierenkarzinom", "Adrenokortikales Karzinom", "NNR-Karzinom", "ACC"],
    befund: ["Großer, knolliger Tumor im Schnitt", "Bunt mit Blutungen und Nekrosen, Maßstab zeigt über zehn Zentimeter"],
    merke: "Nebennierentumor über 4 cm, rasch wachsend, mit Cushing und Bartwuchs: Karzinom.",
    dd: "Adenom (klein, gelb), Phäochromozytom, Nierenzellkarzinom, Metastase",
    mehr: "Der Tumor ist selten und sehr bösartig, mit Gipfeln in der Kindheit und um 50. Er bildet oft Kortisol und Androgene zugleich. Vor jedem Eingriff misst man Hormone und schließt ein Phäochromozytom aus. Man punktiert ihn nicht, weil das Zellen verstreut, sondern entfernt ihn offen und im Ganzen. Danach gibt man Mitotan, es zerstört auch die gesunde Rinde, also Hydrocortison ersetzen. Bei Kindern an das Li-Fraumeni-Syndrom (TP53) denken."
  },
  {
    id: "neuroblastom", fach: "Pathologie & Histologie", loesung: "Neuroblastom",
    auch: ["Neuroblastom", "Homer-Wright-Rosetten", "Neuroblastoma"],
    befund: ["Kleine, blaue Zellen in Kränzen", "In der Mitte ein feines Fasernetz ohne Lumen (Homer-Wright-Rosetten)"],
    merke: "Kleinkind mit Bauchtumor über die Mittellinie, Brillenhämatom und erhöhten Katecholaminen im Urin.",
    dd: "Wilms-Tumor (respektiert die Mittellinie), Lymphom, Ewing-Sarkom, Rhabdomyosarkom",
    mehr: "Es entsteht aus der Neuralleiste, meist im Nebennierenmark oder Grenzstrang. Weitere Zeichen sind Horner-Syndrom, Querschnitt durch Einwachsen in den Wirbelkanal und das Opsoklonus-Myoklonus-Syndrom mit tanzenden Augen. Nachweis mit Homovanillin- und Vanillinmandelsäure und mit MIBG. MYCN-Amplifikation bedeutet schlechte Aussicht. Bei Säuglingen kann der Tumor von selbst verschwinden, auch im Stadium MS. Hochrisiko: Chemo, Operation, Stammzellen, Antikörper gegen GD2."
  },
  {
    id: "paragangliom", fach: "Pathologie & Histologie", loesung: "Paragangliom (Glomus-caroticum-Tumor)",
    auch: ["Paragangliom", "Glomus-caroticum-Tumor", "Karotiskörperchentumor", "Glomustumor", "Chemodektom", "Glomus caroticum"],
    befund: ["Helle Zellen in Ballen (Zellballen)", "Dazwischen feine Gefäße, links ein größeres Gefäß"],
    merke: "Knoten in der Karotisgabel, seitlich verschieblich, aber nicht nach oben und unten. Nicht punktieren.",
    dd: "Lymphknotenmetastase, laterale Halszyste, Vagusschwannom, Karotisaneurysma",
    mehr: "Im CT drängt er A. carotis interna und externa auseinander (Lyra-Zeichen) und leuchtet mit Kontrastmittel. Im MRT sieht man Salz und Pfeffer. Etwa 30 bis 40 % sind erblich, meist durch SDHD oder SDHB, deshalb bekommt jeder einen Gentest. Bei SDHB streuen sie öfter. Am Kopf und Hals bilden sie selten Katecholamine, man misst Metanephrine aber trotzdem vor der Operation. S100 markiert die Stützzellen am Rand, Chromogranin die Hauptzellen."
  },
  {
    id: "brenner-tumor", fach: "Pathologie & Histologie", loesung: "Brenner-Tumor des Ovars",
    auch: ["Brenner-Tumor", "Brenner Tumor", "Brennertumor", "Ovarialtumor", "Brenner-Tumor des Ovars"],
    befund: ["Aufgeschnittener, fester Ovarialtumor", "Gelblich-weiß, glatt, knotig gegliedert"],
    merke: "Nester wie Urothel im festen Bindegewebe, Kerne mit Längsfurche wie Kaffeebohnen.",
    dd: "Fibrom und Thekom, Granulosazelltumor, Krukenberg-Tumor, Myom",
    mehr: "Fast alle sind gutartig, einseitig und werden bei Frauen zwischen 40 und 60 zufällig entdeckt. Oft sind sie verkalkt, im MRT wegen des Bindegewebes dunkel. In einem Viertel liegt daneben ein muzinöser oder anderer Tumor. Kaffeebohnenkerne hat auch der Granulosazelltumor, der aber Östrogen und Inhibin bildet und Blutungen auslöst. Fester Tumor mit Aszites und Pleuraerguss heißt Meigs-Syndrom, das verschwindet nach der Operation."
  },
  {
    id: "krukenberg", fach: "Pathologie & Histologie", loesung: "Krukenberg-Tumor",
    auch: ["Krukenberg-Tumor", "Krukenberg", "Ovarialmetastase", "Siegelringzellkarzinom-Metastase im Ovar", "Krukenbergtumor"],
    befund: ["Knolliges, festes, vergrößertes Ovar, außen und im Schnitt", "Darunter Histologie mit Siegelringzellen"],
    merke: "Beide Ovarien fest vergrößert: Magenspiegelung machen.",
    dd: "Primäres muzinöses Ovarialkarzinom, Fibrom, Brenner-Tumor, Lymphom",
    mehr: "Der Primärtumor sitzt meist im Magen, seltener in Kolon, Appendix oder Brust. In den Siegelringzellen drückt ein Schleimtropfen den Kern an den Rand, PAS färbt ihn. Etwa 80 % sind beidseitig. Die Patientinnen sind oft jünger als sonst bei Magenkrebs, und der Eierstocktumor fällt häufig zuerst auf. Marker sind CK20 und CDX2. Die Aussicht ist schlecht, meist unter zwei Jahren. Friedrich Krukenberg hielt den Tumor 1896 irrtümlich für ein eigenes Ovarialsarkom."
  },
  {
    id: "choriokarzinom", fach: "Pathologie & Histologie", loesung: "Choriokarzinom",
    auch: ["Choriokarzinom", "Chorionkarzinom", "Chorionepitheliom", "Gestationsbedingte Trophoblasterkrankung"],
    befund: ["Viel Blut im Präparat", "Sehr atypische, teils vielkernige Zellen, keine Zotten"],
    merke: "Blutung nach Schwangerschaft, hCG sehr hoch, Herde in der Lunge. Trotz Streuung fast immer heilbar.",
    dd: "Blasenmole (Zotten vorhanden), Plazentarest, Keimzelltumor des Hodens, Metastase",
    mehr: "Der Tumor besteht aus Zyto- und Synzytiotrophoblast und wächst schnell in Blutgefäße. Die Hälfte folgt auf eine Blasenmole, der Rest auf Fehlgeburt oder normale Geburt. Er streut in Lunge, Scheide, Gehirn und Leber und blutet dort. Hohes hCG kann über den TSH-Rezeptor eine Schilddrüsenüberfunktion auslösen. Niedriges Risiko heilt Methotrexat allein, hohes die Kombination EMA-CO. Nicht biopsieren. Nach einer Mole kontrolliert man hCG und verhütet sechs Monate."
  },
  {
    id: "dottersacktumor", fach: "Pathologie & Histologie", loesung: "Dottersacktumor (Schiller-Duval-Körperchen)",
    auch: ["Dottersacktumor", "Schiller-Duval-Körperchen", "Yolk-sac-Tumor", "Endodermaler Sinustumor", "Endodermalsinustumor"],
    befund: ["Vier Ausschnitte, einer farbig erklärt", "Gefäß in der Mitte, umgeben von Tumorzellen und Spalt"],
    merke: "AFP hoch: Dottersacktumor. hCG hoch: Choriokarzinom. LDH hoch: Dysgerminom.",
    dd: "Embryonales Karzinom, klarzelliges Karzinom, Glomerulus (sieht ähnlich aus)",
    mehr: "Es ist der häufigste Hodentumor bei Kindern unter drei Jahren und kommt im Ovar bei jungen Frauen vor. Das Schiller-Duval-Körperchen erinnert an ein Nierenkörperchen und findet sich in etwa der Hälfte. AFP dient auch der Kontrolle, seine Halbwertszeit beträgt fünf bis sieben Tage. AFP ist beim Säugling normal erhöht, also altersgerechte Werte nehmen. Mit Cisplatin, Etoposid und Bleomycin heilen die meisten, bei jungen Frauen kann man Uterus und zweites Ovar erhalten."
  },
  {
    id: "embryonales-karzinom", fach: "Pathologie & Histologie", loesung: "Embryonales Karzinom",
    auch: ["Embryonales Karzinom", "Embryonalkarzinom", "Embryonales Hodenkarzinom", "Nichtseminom"],
    befund: ["Große, sehr unregelmäßige Zellen mit deutlichen Nukleolen", "Kerne überlappen sich, daneben Nekrose"],
    merke: "Marker: CD30 positiv und OCT4 positiv. Seminom: KIT positiv, CD30 negativ.",
    dd: "Seminom (klare Zellen, Lymphozyten), Dottersacktumor, Lymphom",
    mehr: "Selten kommt es allein vor, meist ist es Teil eines gemischten Keimzelltumors junger Männer zwischen 20 und 35. Der Knoten im Hoden schmerzt meist nicht. Man operiert von der Leiste aus, nie durch den Hodensack, und biopsiert nicht. Vorher bestimmt man AFP, hCG und LDH und bietet das Einfrieren von Spermien an. Ein hoher Anteil und Einbruch in Gefäße erhöhen das Rückfallrisiko. Mit PEB-Chemotherapie heilen selbst gestreute Tumoren in der großen Mehrheit."
  },
  {
    id: "leiomyosarkom", fach: "Pathologie & Histologie", loesung: "Leiomyosarkom des Uterus",
    auch: ["Leiomyosarkom", "Uterussarkom", "Uterines Leiomyosarkom", "Sarkom des Uterus", "Leiomyosarkom des Uterus"],
    befund: ["Aufgeschnittener Uterus mit großem, weichem Tumor", "Rotbraun, blutig, zerfallend, unscharf begrenzt"],
    merke: "Myom, das nach den Wechseljahren wächst: Sarkom ausschließen. Niemals zerkleinern (Morcellement).",
    dd: "Uterusmyom (fest, weiß, wirbelig), Endometriumkarzinom, Karzinosarkom",
    mehr: "Es entsteht neu, fast nie aus einem Myom. Bei Operationen wegen vermuteter Myome findet man es in etwa 1 von 500 bis 2000 Fällen. Unter dem Mikroskop zählen Atypien, mehr als zehn Mitosen in zehn Gesichtsfeldern und Nekrosen. Kein Bild kann es sicher erkennen, im MRT sind helle, blutige Areale verdächtig. Man entfernt den Uterus im Ganzen. Es streut über das Blut in die Lunge. Bei Metastasen gibt man Doxorubicin, oft mit Trabectedin."
  },
  {
    id: "phylloides", fach: "Pathologie & Histologie", loesung: "Phylloidestumor der Mamma",
    auch: ["Phylloidestumor", "Phylloides-Tumor", "Phyllodes-Tumor", "Cystosarcoma phylloides", "Phylloider Tumor", "Phyllodestumor"],
    befund: ["Blattartige Vorwölbungen aus Bindegewebe", "Ragen in spaltförmige Hohlräume mit Epithel"],
    merke: "Phyllon heißt Blatt. Sieht aus wie ein Fibroadenom, wächst aber in Wochen.",
    dd: "Fibroadenom, metaplastisches Karzinom, Sarkom der Brust",
    mehr: "Betroffen sind Frauen um 45, etwa 15 Jahre älter als beim Fibroadenom. Der Knoten kann riesig werden und die Haut spannen. In der Stanze sind beide oft nicht zu trennen, deshalb schneidet man wachsende Fibroadenome ab etwa 3 cm heraus. Es gibt gutartige, grenzwertige und bösartige Formen, abhängig von Mitosen und Wachstum des Stromas. Ein freier Rand ist wichtig, sonst kommt er wieder. Er streut wie ein Sarkom in die Lunge, Achsellymphknoten entfernt man nicht."
  },
  {
    id: "lobulaeres-karzinom", fach: "Pathologie & Histologie", loesung: "Invasives lobuläres Mammakarzinom",
    auch: ["Invasives lobuläres Karzinom", "Lobuläres Mammakarzinom", "Lobuläres Karzinom", "ILC", "Invasiv lobuläres Karzinom", "Mammakarzinom"],
    nicht: ["duktal"],
    befund: ["Kleine, einzelne Zellen in Reihen", "Legen sich wie Ringe einer Zielscheibe um einen normalen Gang"],
    merke: "Gänsemarsch, E-Cadherin fehlt (CDH1). Tastet sich schlecht und versteckt sich in der Mammographie.",
    dd: "Invasives Karzinom ohne speziellen Typ (duktal), Lymphom, Entzündung",
    mehr: "Etwa 10 bis 15 % der Mammakarzinome sind lobulär. Ohne den Klebstoff E-Cadherin wachsen die Zellen einzeln, bilden kaum Knoten und sind oft in mehreren Bereichen oder beiden Brüsten, deshalb hilft das MRT. Fast alle sind hormonrezeptorpositiv und HER2-negativ, also Aromatasehemmer oder Tamoxifen. Sie streuen ungewöhnlich: in Magen, Bauchfell, Ovar und Hirnhäute. Eine Keimbahnmutation in CDH1 führt außerdem zu diffusem Magenkrebs."
  },
  {
    id: "adenoidzystisch", fach: "Pathologie & Histologie", loesung: "Adenoid-zystisches Karzinom",
    auch: ["Adenoid-zystisches Karzinom", "Adenoidzystisches Karzinom", "Zylindrom der Speicheldrüse", "Adenoid-zystisch"],
    befund: ["Nester dunkler Zellen mit runden Löchern", "Sieht aus wie Schweizer Käse"],
    merke: "Schweizer Käse und Wachstum entlang der Nerven: Schmerz oder Gesichtslähmung.",
    dd: "Pleomorphes Adenom, Basalzelladenom, polymorphes Adenokarzinom, Basaliom",
    mehr: "Es wächst langsam, aber unaufhaltsam und kommt noch nach 10 bis 20 Jahren wieder. Häufig sitzt es in kleinen Speicheldrüsen am Gaumen. Je kleiner die Speicheldrüse, desto eher ist ein Tumor bösartig: Parotis etwa 20 %, Unterzungendrüse über 70 %. Typisch ist die Fusion MYB-NFIB. Man operiert weit und bestrahlt nach, am besten mit Schwerionen. Metastasen gehen in die Lunge und wachsen oft so langsam, dass man sie jahrelang beobachten kann."
  },
  {
    id: "warthin-tumor", fach: "Pathologie & Histologie", loesung: "Warthin-Tumor (Zystadenolymphom)",
    auch: ["Warthin-Tumor", "Zystadenolymphom", "Warthin", "Papilläres Zystadenolymphom", "Zystadenoma lymphomatosum"],
    befund: ["Zystische Spalten mit rosa Papillen", "Im Stiel und in der Wand dichtes lymphatisches Gewebe"],
    merke: "Älterer Raucher, weicher Knoten am unteren Parotispol, bei jedem Zehnten beidseits.",
    dd: "Pleomorphes Adenom, laterale Halszyste, Lymphknotenmetastase, Mukoepidermoidkarzinom",
    mehr: "Zwei Reihen rosa, mitochondrienreicher Zellen kleiden die Hohlräume aus. Raucher haben ein etwa achtfaches Risiko. Der Tumor reichert Technetium-Pertechnetat und FDG an und wirkt im PET/CT deshalb wie eine Metastase. Er entartet fast nie. Ist er durch Punktion gesichert, darf man ihn beobachten, sonst entfernt man ihn und schont den N. facialis. Das pleomorphe Adenom soll dagegen immer heraus, weil es nach Jahren bösartig werden kann."
  },
  {
    id: "fsgs", fach: "Pathologie & Histologie", loesung: "Fokal-segmentale Glomerulosklerose (FSGS)",
    auch: ["Fokal-segmentale Glomerulosklerose", "FSGS", "Fokal segmentale Glomerulosklerose", "Fokale segmentale Glomerulosklerose"],
    befund: ["Glomerulus, ein Teil des Knäuels vernarbt", "Rest der Schlingen erhalten"],
    merke: "Fokal: nur einige Glomeruli. Segmental: nur ein Teil davon. Nephrotisches Syndrom beim Erwachsenen.",
    dd: "Minimal-Change-Glomerulonephritis, membranöse GN, diabetische Nephropathie",
    mehr: "Es gibt eine primäre Form durch einen Faktor im Blut, der Podozyten schädigt, und sekundäre durch Übergewicht, verlorenes Nierengewebe, Heroin oder HIV (kollabierende Form). Menschen mit APOL1-Varianten aus Westafrika erkranken häufiger. Primäre Formen behandelt man mit Prednisolon über Monate oder Tacrolimus. Sekundäre bekommen ACE-Hemmer, SGLT2-Hemmer und Gewichtsabnahme. Nach einer Transplantation kehrt die primäre Form in etwa einem Drittel zurück."
  },
  {
    id: "iga-nephropathie", fach: "Pathologie & Histologie", loesung: "IgA-Nephritis (Immunfärbung)",
    auch: ["IgA-Nephropathie", "IgA-Nephritis", "Morbus Berger", "Purpura-Schönlein-Henoch-Nephritis", "IgA-Vaskulitis", "Purpura Schönlein-Henoch"],
    befund: ["Glomerulus", "Braune Ablagerungen von IgA im Mesangium"],
    merke: "Roter Urin ein bis zwei Tage nach Halsweh: IgA. Ein bis drei Wochen danach: Poststreptokokken-GN.",
    dd: "Lupusnephritis (alles positiv), Poststreptokokken-GN (C3 niedrig), Alport-Syndrom",
    mehr: "Der Fall hier gehört zu einer IgA-Vaskulitis mit tastbarer Purpura, Bauch- und Gelenkschmerz. Unter dem Mikroskop sehen beide gleich aus. Die IgA-Nephropathie ist weltweit die häufigste Glomerulonephritis. Komplement im Blut ist normal. Etwa ein Drittel verliert über 20 Jahre die Nierenfunktion, vor allem bei Protein über 1 g am Tag. Man gibt ACE-Hemmer, SGLT2-Hemmer oder Sparsentan, senkt den Blutdruck und erwägt Budesonid, das im Ileum wirkt."
  },
  {
    id: "lupusnephritis", fach: "Pathologie & Histologie", loesung: "Lupusnephritis (Klasse IV)",
    auch: ["Lupusnephritis", "Lupus-Nephritis", "Diffuse proliferative Lupusnephritis", "Lupus-Nephropathie", "SLE-Nephritis"],
    befund: ["Nierenstanze in PAS-Färbung", "Mehrere zellreiche, dichte Glomeruli mit verdickten Schlingen"],
    merke: "Full house in der Immunfluoreszenz: IgG, IgA, IgM, C3 und C1q. Drahtschlingen im Lichtmikroskop.",
    dd: "IgA-Nephritis, membranoproliferative GN, ANCA-Vaskulitis (keine Ablagerungen)",
    mehr: "Etwa die Hälfte der Lupuskranken bekommt eine Nierenbeteiligung. Ab 500 mg Protein am Tag oder Zylindern im Urin biopsiert man. Klasse IV ist am häufigsten und am gefährlichsten. Aktivität zeigen dsDNA-Antikörper und niedriges C3 und C4. Alle nehmen Hydroxychloroquin. Dazu kurz Steroid, Mycophenolat oder niedrig dosiertes Cyclophosphamid, heute oft ergänzt durch Belimumab oder Voclosporin. Klasse V verhält sich wie eine membranöse Form. Schwangerschaft erst nach sechs ruhigen Monaten."
  },
  {
    id: "staublunge", fach: "Pathologie & Histologie", loesung: "Bergmannslunge (Silikose mit Tuberkulose)",
    auch: ["Silikose", "Staublunge", "Bergmannslunge", "Silikotuberkulose", "Anthrakosilikose", "Pneumokoniose"],
    befund: ["Aufgeschnittene Lungen im Glas", "Fast schwarz durch Kohlenstaub, Hohlräume und helle Narben"],
    merke: "Quarz lähmt Makrophagen, deshalb steigt das Tuberkuloserisiko auf ein Vielfaches.",
    dd: "Raucherlunge (Anthrakose allein), Melanommetastasen, Lungenabszess",
    mehr: "Kohlenstaub allein färbt die Lunge schwarz, das nennt man Anthrakose und es schadet wenig. Erst der Quarz im Gestein führt zu Knoten aus zwiebelschaligem Kollagen, die im polarisierten Licht glitzern. Verschlechtert sich ein Bergmann rasch, mit Fieber oder Gewichtsverlust, untersucht man Sputum auf Mykobakterien. Bei Latenz behandelt man vorbeugend. Beide Krankheiten sind Berufskrankheiten. Der Kohlebergbau in Deutschland endete 2018, neue Fälle treten wegen der langen Latenz weiter auf."
  },

  // ---------------------------------------------------------- Dermatologie
  {
    id: "lymphangiom", fach: "Dermatologie", loesung: "Lymphangioma circumscriptum",
    auch: ["Lymphangiom", "Lymphangioma circumscriptum", "Lymphatische Malformation", "Mikrozystische lymphatische Malformation", "Lymphangiektasien"],
    befund: ["Viele kleine, dicht stehende Bläschen auf großer Fläche", "Teils klar, teils dunkelrot durch Blut"],
    merke: "Froschlaich auf der Haut: oberflächliche Bläschen mit tiefen Zuflüssen.",
    dd: "Herpes zoster, Angiokeratome, Hämangiom, Verrucae",
    mehr: "Die Fehlbildung ist angeboren, wird aber oft erst in der Kindheit sichtbar. Aus den Bläschen nässt Lymphe, Keime dringen ein und verursachen Erysipele. Ursache ist meist eine Mutation in PIK3CA nur in diesem Gewebe. Ein MRT zeigt, wie weit sie in die Tiefe reicht. Reine Oberflächenbehandlung mit Laser hilft nur vorübergehend. Zystische Anteile verödet man mit Doxycyclin oder Bleomycin, ausgedehnte Formen sprechen auf Sirolimus an. Große Zysten am Hals des Neugeborenen heißen zystisches Hygrom."
  },

  // ---------------------------------------------------------- Sonographie
  {
    id: "anaplastisch-sono", fach: "Sonographie", loesung: "Anaplastisches Schilddrüsenkarzinom",
    auch: ["Anaplastisches Schilddrüsenkarzinom", "Anaplastisches Karzinom der Schilddrüse", "Schilddrüsenkarzinom", "Undifferenziertes Schilddrüsenkarzinom"],
    nicht: ["papill", "medull", "follikul"],
    befund: ["Halsultraschall quer", "Große, echoarme, unregelmäßige Masse, A. carotis rund und schwarz darunter"],
    merke: "Alter Mensch, Hals wächst in Wochen, Heiserkeit und Luftnot: sofort Stanze und BRAF-Test.",
    dd: "Schilddrüsenlymphom (gut behandelbar), Struma mit Einblutung, Riedel-Struma, Metastase",
    mehr: "Es macht nur 1 bis 2 % der Schilddrüsenkarzinome aus, verursacht aber einen großen Teil der Todesfälle. Oft entsteht es aus einem lange bestehenden Knoten. Radiojod wird nicht aufgenommen, Thyreoglobulin taugt nicht als Marker. Jeder Fall gilt als Stadium IV. Zuerst sichert man den Atemweg. Bei BRAF V600E bringen Dabrafenib und Trametinib oft rasch eine Schrumpfung, danach ist manchmal eine Operation möglich. Sonst Bestrahlung mit Chemotherapie und früh Palliativmedizin."
  },

  // ---------------------------------------------------------- Gift & Natur
  {
    id: "paternostererbse", fach: "Gift & Natur", loesung: "Paternostererbse (Abrus precatorius)",
    auch: ["Paternostererbse", "Abrus precatorius", "Abrin", "Rosenkranzerbse", "Krabbenaugenwein"],
    befund: ["Drei glänzend rote Samen", "Schwarzer Fleck an einem Ende"],
    merke: "Abrin hemmt wie Rizin die 60S-Untereinheit des Ribosoms, ist aber noch giftiger.",
    dd: "Rizinus (marmoriert), Marienkäfer, Schmuckperlen",
    mehr: "Aus den Samen macht man in den Tropen Ketten und Rosenkränze, sie kommen als Souvenir nach Europa. Ganz geschluckt sind sie meist harmlos, zerkaut oder durchbohrt gefährlich. Nach Stunden bis Tagen folgen Erbrechen, blutiger Durchfall, Schock und Leber- und Nierenversagen. Ein Gegengift gibt es nicht. Man gibt früh Aktivkohle und reichlich Flüssigkeit und überwacht mindestens einen Tag. Bei Vergiftungen immer den Giftnotruf anrufen, in München 089 19240."
  },
  {
    id: "seidelbast", fach: "Gift & Natur", loesung: "Seidelbast (Daphne mezereum)",
    auch: ["Seidelbast", "Daphne mezereum", "Kellerhals", "Echter Seidelbast"],
    befund: ["Leuchtend rote Beeren direkt am Zweig", "Schmale, längliche Blätter"],
    merke: "Beeren sitzen am Stängel, Blüten kommen im Vorfrühling vor den Blättern. Mezerein und Daphnetoxin ätzen.",
    dd: "Rote Johannisbeere (Traube), Aronstab, Eibe, Maiglöckchen",
    mehr: "Der kleine Strauch steht in Wäldern und Gärten und ist in Deutschland geschützt. Schon wenige Beeren können ein Kind schwer krank machen: Brennen und Blasen im Mund, Speicheln, Schluckstörung, blutiger Durchfall, Krämpfe und Nierenschaden. Saft auf der Haut macht Blasen, früher täuschten Bettler so Geschwüre vor. Man spült den Mund, gibt früh Kohle, ersetzt Flüssigkeit und behandelt Schmerzen. Vögel fressen die Beeren ohne Schaden."
  },
  {
    id: "aronstab", fach: "Gift & Natur", loesung: "Gefleckter Aronstab (Arum maculatum)",
    auch: ["Aronstab", "Gefleckter Aronstab", "Arum maculatum", "Arum"],
    befund: ["Dichter Kolben roter Beeren auf blattlosem Stiel", "Wächst am Waldboden"],
    merke: "Nadeln aus Calciumoxalat stechen in die Schleimhaut: sofort Brennen und Schwellung.",
    dd: "Maiglöckchen (rote Beeren, einzeln), Seidelbast, Salomonssiegel",
    mehr: "Junge Blätter werden im Frühjahr mit Bärlauch verwechselt, haben aber ein Netz aus Adern und riechen nicht nach Knoblauch. Weil es sofort brennt, isst kaum jemand viel. Kühle Getränke und Eis lindern, bei Schwellung im Rachen muss man den Atemweg überwachen. Dieselben Nadeln haben Dieffenbachia, Monstera und Philodendron im Wohnzimmer. Die Pflanze erwärmt ihren Blütenkolben auf über 30 °C, um Fliegen anzulocken, und hält sie einen Tag gefangen."
  },
  {
    id: "bittersuess", fach: "Gift & Natur", loesung: "Bittersüßer Nachtschatten (Solanum dulcamara)",
    auch: ["Bittersüßer Nachtschatten", "Solanum dulcamara", "Bittersüß", "Nachtschatten"],
    nicht: ["schwarz", "tollkirsche"],
    befund: ["Hängende, eiförmige, rote Beeren", "Kletternder Stängel, spitze Blätter"],
    merke: "Solanin steckt vor allem in unreifen, grünen Beeren. Grüne Stellen an Kartoffeln enthalten es auch.",
    dd: "Tollkirsche (schwarz, einzeln), Johannisbeere, Heckenkirsche",
    mehr: "Die Blüten sind violett mit gelber Spitze. Solanin reizt den Darm und hemmt die Cholinesterase: Kratzen im Hals, Erbrechen, Durchfall, Kopfschmerz, bei großer Menge Benommenheit und Krämpfe. Bis zu einigen reifen Beeren reicht beim Kind meist Trinken und Beobachten. Beim Kochen zerfällt Solanin nicht, geht aber ins Wasser über. Auszüge aus den Stängeln nutzt man bei Ekzemen. Zur Familie gehören auch Tomate, Kartoffel, Stechapfel und Tabak."
  },
  {
    id: "einbeere", fach: "Gift & Natur", loesung: "Vierblättrige Einbeere (Paris quadrifolia)",
    auch: ["Einbeere", "Vierblättrige Einbeere", "Paris quadrifolia"],
    befund: ["Eine einzige blauschwarze Beere an der Spitze", "Darunter ein Quirl aus vier Blättern"],
    merke: "Vier Blätter, eine Beere: Einbeere. Heidelbeeren wachsen an kleinen Sträuchern und haben viele.",
    dd: "Heidelbeere, Tollkirsche (Kelch wie ein Kragen), Rauschbeere",
    mehr: "Die Pflanze steht in feuchten Laubwäldern. Sie enthält Saponine (Paridin und Paristyphnin), die Schleimhäute reizen: Übelkeit, Erbrechen, Durchfall, enge Pupillen, in großer Menge Schwindel und Atemstörung. Weil die Beere schlecht schmeckt, sind schwere Vergiftungen sehr selten. Eine Beere beim Kind: trinken lassen und beobachten. Im Mittelalter galt sie als Mittel gegen Pest und Verhexung. Der Name Paris kommt von par, gleich, wegen der vier gleichen Blätter."
  },
  {
    id: "giftefeu", fach: "Gift & Natur", loesung: "Kletternder Giftsumach (Giftefeu)",
    auch: ["Giftefeu", "Giftsumach", "Toxicodendron radicans", "Kletternder Giftsumach", "Poison ivy"],
    befund: ["Dichtes Laub, immer drei Blättchen zusammen", "Mittleres Blatt mit längerem Stiel"],
    merke: "„Leaves of three, let it be“: Urushiol ist das stärkste bekannte Kontaktallergen.",
    dd: "Brombeere (Stacheln), Wilder Wein, Efeu, Eschen-Ahorn",
    mehr: "Die Pflanze wächst in Nordamerika, in Europa nur in botanischen Gärten. Beim ersten Kontakt wird man allergisch, beim nächsten kommen nach ein bis drei Tagen streifige Rötung und Blasen. Es ist eine Allergie vom Spättyp. Das Öl bleibt monatelang an Kleidung, Werkzeug und Hundefell. In den ersten zehn Minuten hilft Waschen mit Seife. Die Blasenflüssigkeit steckt nicht an. Bei großer Fläche gibt man Prednisolon zwei bis drei Wochen. Nie verbrennen. Mango und Cashew sind verwandt."
  },
  {
    id: "pantherpilz", fach: "Gift & Natur", loesung: "Pantherpilz (Amanita pantherina)",
    auch: ["Pantherpilz", "Amanita pantherina", "Pantherpilz-Syndrom", "Panther-Pilz"],
    befund: ["Brauner Hut mit weißen Flocken", "Weißer Stiel mit Ring und wulstiger Knolle"],
    merke: "Fliegenpilz und Pantherpilz: Ibotensäure und Muscimol, Rausch und Koma. Fleisch rötet beim Schnitt nicht.",
    dd: "Perlpilz (rötet, essbar, geriefter Ring), Grauer Wulstling, Fliegenpilz",
    mehr: "Nach einer halben bis drei Stunden kommen Schwindel, Verwirrtheit, Erregung, Muskelzucken und dann tiefer Schlaf. Muscimol wirkt wie GABA, Ibotensäure wie Glutamat. Die Pupillen sind meist weit. Muscarin spielt trotz des Namens beim Fliegenpilz fast keine Rolle. Man überwacht, schützt die Atemwege und gibt bei Unruhe Benzodiazepine. Fast alle erholen sich in einem Tag. Beginnen Beschwerden dagegen erst nach sechs Stunden und mehr, an Knollenblätterpilz denken."
  },
  {
    id: "kahlkopf", fach: "Gift & Natur", loesung: "Spitzkegeliger Kahlkopf (Psilocybe semilanceata)",
    auch: ["Spitzkegeliger Kahlkopf", "Psilocybe semilanceata", "Psilocybin", "Magic Mushrooms", "Zauberpilze", "Psilocybe"],
    befund: ["Drei schlanke Pilze mit spitzem, glockigem Hut", "Dünne, helle, gewellte Stiele"],
    merke: "Psilocybin wird zu Psilocin und reizt den Serotoninrezeptor 5-HT2A.",
    dd: "Düngerlinge, Gifthäubling (tödlich), Risspilze (Muscarin)",
    mehr: "Der Pilz wächst im Herbst auf gedüngten Wiesen. Nach etwa 30 Minuten ändern sich Farben, Zeitgefühl und Denken, die Pupillen werden weit, der Puls steigt. Nach vier bis sechs Stunden ist es vorbei. Gefährlich sind Panik, Unfälle, das Auslösen einer Psychose und die Verwechslung mit Giftpilzen. Man bringt die Person in einen ruhigen Raum, redet beruhigend und gibt bei Bedarf Benzodiazepine. Besitz ist in Deutschland verboten. Bei schwerer Depression laufen Studien."
  },
  {
    id: "raukopf", fach: "Gift & Natur", loesung: "Spitzgebuckelter Raukopf (Orellanus-Syndrom)",
    auch: ["Spitzgebuckelter Raukopf", "Raukopf", "Cortinarius rubellus", "Orellanus-Syndrom", "Orellanin", "Schleierling"],
    befund: ["Rotbraune Pilze zwischen Laub", "Hut mit stumpfem Buckel, Stiel gelblich gebändert"],
    merke: "Zwei Tage bis drei Wochen nichts, dann Nierenversagen: Orellanin.",
    dd: "Pfifferling, Hallimasch, Stockschwämmchen, andere Schleierlinge",
    mehr: "Weil so viel Zeit vergeht, denkt niemand an Pilze. Bei unklarem Nierenversagen im Herbst also immer danach fragen. Die Patienten haben Durst, Flankenschmerz und wenig Urin. Orellanin zerstört die Tubuluszellen, die Leber bleibt gesund. Ein Gegengift fehlt, man dialysiert, etwa die Hälfte bleibt nierenkrank, manche brauchen eine Transplantation. Zum Vergleich: Knollenblätterpilz 6 bis 24 Stunden, erst Durchfall, dann Leberversagen, dort hilft Silibinin."
  },
  {
    id: "coca", fach: "Gift & Natur", loesung: "Kokastrauch (Erythroxylum coca)",
    auch: ["Kokastrauch", "Erythroxylum coca", "Koka", "Coca", "Kokain", "Cocastrauch"],
    befund: ["Strauch mit ovalen Blättern", "Kleine, rote, längliche Früchte"],
    merke: "Kokain hemmt die Wiederaufnahme von Noradrenalin, Dopamin und Serotonin und blockiert Natriumkanäle.",
    dd: "Kaffeestrauch, Kirschlorbeer, Khat",
    mehr: "In den Anden kaut man die Blätter mit Kalk gegen Höhe, Hunger und Müdigkeit. Kokain war 1884 das erste örtliche Betäubungsmittel, Carl Koller nutzte es am Auge. Vergiftete sind heiß, unruhig, haben weite Pupillen, hohen Blutdruck und Brustschmerz durch Krampf der Kranzgefäße, auch bei Jungen mit Infarkt. Man gibt Benzodiazepine, Nitrat und ASS, keinen Betablocker. Bei breitem QRS hilft Natriumbikarbonat. Folgen sind Loch in der Nasenscheidewand und Aortendissektion."
  },
  {
    id: "cannabis", fach: "Gift & Natur", loesung: "Hanf (Cannabis sativa)",
    auch: ["Hanf", "Cannabis", "Cannabis sativa", "Marihuana", "Hanfpflanze"],
    befund: ["Kräftige Pflanze", "Blätter gefingert mit schmalen, gesägten Fiedern"],
    merke: "Junger Dauerkonsument erbricht ständig und duscht heiß: Cannabis-Hyperemesis. Hilft nur Aufhören.",
    dd: "Thai-Hibiskus (Kenaf), Fingerstrauch, Mönchspfeffer",
    mehr: "THC wirkt am CB1-Rezeptor in Gehirn und Nerven. Typisch sind rote Augen, schneller Puls, Hunger und langsames Reagieren. Früher und starker Konsum erhöht das Risiko für Psychosen, besonders vor dem 18. Lebensjahr. Kinder, die Kekse mit THC essen, können ins Koma fallen. Medizinisch gibt man Nabiximols bei Spastik durch MS und CBD bei schweren Epilepsien wie Dravet-Syndrom. In Deutschland sind Besitz und Anbau kleiner Mengen für Erwachsene seit April 2024 erlaubt."
  },
  {
    id: "klatschmohn", fach: "Gift & Natur", loesung: "Klatschmohn (Papaver rhoeas)",
    auch: ["Klatschmohn", "Papaver rhoeas", "Mohnblume", "Feldmohn", "Mohn"],
    nicht: ["schlaf"],
    befund: ["Leuchtend rote, papierdünne Blütenblätter", "Dunkler Kranz aus Staubblättern, behaarte Stängel"],
    merke: "Klatschmohn enthält Rhoeadin, kein Morphin. Das liefert nur der Schlafmohn (Papaver somniferum).",
    dd: "Schlafmohn (blaugrün, kahl, große Kapsel), Adonisröschen, Anemone",
    mehr: "Er wächst an Feldrändern und ist nur wenig giftig. Nach viel Blättern oder Kapseln werden Kinder müde und erbrechen. Die Blüten färben Tees rot. Mohnkuchen besteht aus Samen des Schlafmohns, die Spuren von Morphin tragen, danach kann ein Drogentest im Urin positiv sein. Backen und Waschen senken den Gehalt, für Säuglinge ist Mohnmilch lebensgefährlich. Seit dem Ersten Weltkrieg steht die Blume in Großbritannien für das Gedenken an Gefallene."
  },
  {
    id: "osterluzei", fach: "Gift & Natur", loesung: "Osterluzei (Aristolochia clematitis)",
    auch: ["Osterluzei", "Aristolochia clematitis", "Gewöhnliche Osterluzei", "Aristolochiasäure", "Aristolochia"],
    befund: ["Grüne, birnenförmige Frucht am hängenden Stiel", "Große, herzförmige Blätter"],
    merke: "Aristolochiasäure: Nierenfibrose und Urothelkarzinom der oberen Harnwege. Ursache der Balkan-Nephropathie.",
    dd: "Efeu, Zaunwinde, Feige",
    mehr: "Früher gab man die Pflanze bei Geburten, auf dem Balkan gelangten ihre Samen mit dem Getreide ins Brot. In Belgien bekamen in den 1990er-Jahren über 100 Frauen nach chinesischen Schlankheitskräutern ein Nierenversagen, weil die Arznei verwechselt worden war. Die Säure bindet an die DNA und hinterlässt eine typische Mutation (A zu T in TP53). Die Nieren schrumpfen, im Urin steht wenig Eiweiß. Betroffene kontrolliert man lebenslang auf Tumoren. In Deutschland ist sie als Arznei verboten."
  },
  {
    id: "chinarinde", fach: "Gift & Natur", loesung: "Chinarinde (Chinin)",
    auch: ["Chinarinde", "Chinin", "Cinchona", "Chinarindenbaum", "Cinchona officinalis", "Fieberrinde"],
    befund: ["Vier gerollte, längliche Rindenstücke", "Außen grau und rissig, innen rotbraun"],
    merke: "Cinchonismus: Ohrensausen, Schwindel, Sehstörung, Kopfschmerz. Dazu lange QT-Zeit und Hypoglykämie.",
    dd: "Zimtstange, Weidenrinde, Süßholz",
    mehr: "Jesuiten brachten die Rinde im 17. Jahrhundert aus Peru als Mittel gegen Malaria nach Europa. Chinidin, das Spiegelbild von Chinin, war lange ein Antiarrhythmikum (Klasse Ia). Samuel Hahnemann nahm Chinarinde im Selbstversuch und leitete daraus die Homöopathie ab. Bei schwerer Malaria nimmt man heute Artesunat, weil es mehr Leben rettet. Tonic Water enthält noch wenig Chinin und kann selten eine Thrombozytopenie auslösen. Gegen Wadenkrämpfe nur in Ausnahmen."
  },
  {
    id: "beifuss-einjaehrig", fach: "Gift & Natur", loesung: "Einjähriger Beifuß (Artemisia annua)",
    auch: ["Einjähriger Beifuß", "Artemisia annua", "Artemisinin", "Artesunat", "Beifuß"],
    befund: ["Hohe, fein verzweigte Pflanze", "Viele winzige, gelbgrüne Blütenköpfchen"],
    merke: "Schwere Malaria: Artesunat i.v. nach 0, 12, 24 Stunden, dann täglich. Später auf Hämolyse achten.",
    dd: "Ambrosia, Gewöhnlicher Beifuß, Wermut",
    mehr: "Die chinesische Forscherin Tu Youyou fand 1972 den Wirkstoff Artemisinin nach einem Rezept aus dem 4. Jahrhundert und bekam 2015 den Nobelpreis. Eisen aus dem Hämoglobin spaltet die Peroxidbrücke, die Radikale töten den Parasiten schnell. Man gibt es nur zusammen mit einem zweiten Mittel, etwa Artemether plus Lumefantrin, damit keine Resistenz entsteht. Tee aus der Pflanze reicht nicht. Eine bis vier Wochen nach Artesunat kann verzögert eine Hämolyse auftreten, also Blutbild kontrollieren."
  },
  {
    id: "immergruen", fach: "Gift & Natur", loesung: "Madagaskar-Immergrün (Catharanthus roseus)",
    auch: ["Madagaskar-Immergrün", "Catharanthus roseus", "Vincristin", "Vinca-Alkaloide", "Rosafarbene Catharanthe", "Immergrün", "Vinblastin"],
    befund: ["Fünfzählige, rosa Blüte", "Kräftig dunkle Mitte, ledrige Blätter"],
    merke: "Vincristin schädigt Nerven, Vinblastin das Knochenmark. Niemals in den Liquorraum: tödlich.",
    dd: "Kleines Immergrün (blau), Phlox, Fleißiges Lieschen",
    mehr: "Vinca-Alkaloide verhindern, dass sich Mikrotubuli zusammenbauen, die Mitose bleibt stehen. Taxane aus der Eibe machen das Gegenteil und halten sie fest. Vincristin heilte zusammen mit anderen Mitteln erstmals Kinder mit Leukämie. Nebenwirkungen sind Kribbeln, Fallfuß, Verstopfung und Kieferschmerz. Azol-Antimykotika verstärken sie gefährlich. Man gibt es im kleinen Infusionsbeutel statt in der Spritze, damit niemand es versehentlich spinal spritzt. Läuft es daneben: Wärme und Hyaluronidase."
  },
  {
    id: "ambrosia", fach: "Gift & Natur", loesung: "Beifuß-Ambrosie (Ambrosia artemisiifolia)",
    auch: ["Ambrosia", "Ambrosie", "Beifuß-Ambrosie", "Beifußblättriges Traubenkraut", "Ambrosia artemisiifolia", "Traubenkraut"],
    befund: ["Tief eingeschnittene, beidseits grüne Blätter", "Aufrechte, krautige Pflanze"],
    merke: "Heuschnupfen im Spätsommer. Eine Pflanze bildet bis zu eine Milliarde Pollen.",
    dd: "Beifuß (Blattunterseite weiß), Möhre, Tagetes",
    mehr: "Das Kraut kam mit Vogelfutter und Saatgut aus Nordamerika. Schon wenige Pollen pro Kubikmeter lösen Beschwerden aus, Asthma ist häufiger als bei Gräsern. Die Blüte dauert von August bis Oktober und verlängert die Saison. Viele reagieren auch auf Beifuß, Banane oder Melone (orales Allergiesyndrom). Man reißt die Pflanzen vor der Blüte mit Handschuhen aus und gibt sie in den Restmüll. Bei starken Beschwerden hilft eine spezifische Immuntherapie über drei Jahre."
  },
  {
    id: "prozessionsspinner", fach: "Gift & Natur", loesung: "Eichenprozessionsspinner",
    auch: ["Eichenprozessionsspinner", "Thaumetopoea processionea", "Prozessionsspinner", "Raupendermatitis", "Eichenprozessionsspinnerraupe"],
    befund: ["Graue Raupe mit sehr langen, weißen Haaren", "Dunkler Streifen auf dem Rücken"],
    merke: "Nicht die langen Haare schaden, sondern winzige Brennhaare mit dem Eiweiß Thaumetopoein.",
    dd: "Gespinstmotte (harmlos, kahl fressend), Goldafter, Kiefernprozessionsspinner",
    mehr: "Von Mai bis Juli wandern die Raupen nachts im Gänsemarsch durch Eichen und leben in Nestern am Stamm. Die Brennhaare fliegen mit dem Wind und bleiben jahrelang wirksam. Sie machen juckende Papeln, Bindehautentzündung, Husten und selten Anaphylaxie. Haare in der Hornhaut wandern ins Auge und müssen heraus. Man duscht, wäscht die Haare und die Kleidung bei 60 °C und zieht Härchen mit Klebeband ab. Antihistaminika und Steroidcreme lindern. Nester entfernen Fachleute."
  },
  {
    id: "hornisse", fach: "Gift & Natur", loesung: "Hornisse (Vespa crabro)",
    auch: ["Hornisse", "Vespa crabro", "Europäische Hornisse", "Insektengiftallergie", "Hornissenstich"],
    befund: ["Große Wespe hängt an einer Blüte und frisst Beute", "Brust rotbraun, Hinterleib gelb mit dunklen Flecken"],
    merke: "Drei Stiche töten keinen Menschen. Ihr Gift ist nicht stärker als das der Biene, sie ist sogar geschützt.",
    dd: "Asiatische Hornisse (dunkel, gelbe Beine), Wespe, Hornissenschwebfliege",
    mehr: "Hornissen lassen den Stachel nicht stecken, Bienen schon, dann kratzt man ihn seitlich weg. Gefährlich ist die Allergie, daran sterben in Deutschland etwa 20 Menschen pro Jahr, und der Stich in den Rachen: Eis lutschen, Notruf. Bei Anaphylaxie 0,3 bis 0,5 mg Adrenalin in den Oberschenkel, hinlegen, Volumen. Danach Notfallset, nach Wochen Test auf IgE und immer die basale Tryptase bestimmen (Mastozytose). Die spezifische Immuntherapie schützt zu etwa 95 % bei Wespengift."
  },
  {
    id: "wuerfelqualle", fach: "Gift & Natur", loesung: "Würfelqualle (Chironex fleckeri)",
    auch: ["Würfelqualle", "Chironex fleckeri", "Seewespe", "Chironex", "Box jellyfish", "Quallenvergiftung"],
    befund: ["Fast durchsichtige, glockige Qualle", "Lange, bandförmige Tentakel in vier Bündeln"],
    merke: "Eines der stärksten Tiergifte: Herzstillstand binnen Minuten. Essig auf die Haut, dann reanimieren.",
    dd: "Portugiesische Galeere (blaue Blase, dort kein Essig nach älterer Regel), Ohrenqualle",
    mehr: "Sie lebt vor Nordaustralien und in Südostasien, Saison ist etwa November bis Mai. Die Berührung hinterlässt leiterartige, peitschenförmige Striemen mit starkem Schmerz. Das Gift öffnet Poren in den Zellen, Kalium strömt aus. Essig hindert ungeplatzte Nesselkapseln am Feuern, lindert aber keinen Schmerz. Es gibt ein Antiserum. Kleine Verwandte lösen nach 30 Minuten das Irukandji-Syndrom aus: Rückenschmerz, Schwitzen, Bluthochdruck und Herzschwäche. Schon ein dünner Anzug schützt."
  },
  {
    id: "rotfeuerfisch", fach: "Gift & Natur", loesung: "Rotfeuerfisch (Pterois volitans)",
    auch: ["Rotfeuerfisch", "Pterois volitans", "Pterois", "Feuerfisch", "Lionfish", "Löwenfisch"],
    befund: ["Rot-weiß gestreifter Fisch", "Fächerartige, lange Flossenstrahlen"],
    merke: "Stich durch Fisch oder Stachel: heißes Wasser, etwa 45 °C, 30 bis 90 Minuten. Das Gift ist hitzeempfindlich.",
    dd: "Steinfisch (getarnt), Drachenkopf, Petermännchen",
    mehr: "Die Stacheln auf dem Rücken tragen Giftdrüsen. Häufig trifft es Aquarianer beim Putzen. Der Schmerz ist sofort heftig und zieht den Arm hinauf, dazu Schwellung und Übelkeit, selten Kreislaufschwäche. Vor dem heißen Wasser mit der gesunden Hand prüfen, damit man sich nicht verbrüht. Danach Stachelreste suchen, Tetanus auffrischen und örtlich betäuben. In der Karibik hat sich der Fisch ohne Feinde stark vermehrt und bedroht die Riffe, dort soll man ihn essen."
  },
  {
    id: "steinfisch", fach: "Gift & Natur", loesung: "Steinfisch",
    auch: ["Steinfisch", "Synanceia", "Synanceia verrucosa", "Echter Steinfisch", "Stonefish"],
    befund: ["Plumper Fisch, warzig und braunrot", "Vor steinigem Grund kaum zu erkennen"],
    merke: "Giftigster Fisch der Welt. Badeschuhe tragen und schlurfen. Es gibt ein Antiserum aus Australien.",
    dd: "Drachenkopf, Rotfeuerfisch, Krötenfisch, Stein",
    mehr: "Er liegt reglos im flachen Wasser des Indopazifiks und des Roten Meeres, Badende treten auf seine 13 Rückenstacheln. Der Schmerz ist so stark, dass Menschen um eine Amputation bitten. Es folgen Schwellung, Lähmung, Blutdruckabfall und Lungenödem. Fuß in heißes Wasser, Nervenblock, Antiserum bei mehreren Stichen. Die Wunde heilt langsam und infiziert sich mit Vibrio, dann Doxycyclin plus Ceftriaxon. Ein Röntgenbild zeigt steckende Stachelreste."
  },
  {
    id: "blauring-krake", fach: "Gift & Natur", loesung: "Blaugeringelter Krake (Hapalochlaena)",
    auch: ["Blaugeringelter Krake", "Hapalochlaena", "Blauringkrake", "Tetrodotoxin", "Blauringoktopus", "Blauring-Krake"],
    befund: ["Kleiner Krake auf einem Riff", "Gelblicher Körper mit leuchtend blauen Ringen"],
    merke: "Tetrodotoxin blockiert Natriumkanäle: wach, aber gelähmt. Beatmen rettet das Leben.",
    dd: "Gewöhnlicher Krake, Schnecke, Seeanemone",
    mehr: "Der Krake ist nur etwa golfballgroß und zeigt die Ringe, wenn er sich bedroht fühlt. Der Biss tut kaum weh. Nach Minuten kribbeln die Lippen, dann werden Sprechen, Schlucken und Atmen unmöglich. Die Pupillen können weit und starr sein, obwohl der Patient alles mitbekommt, also reden und sedieren. Ein Gegengift fehlt, nach 24 Stunden Beatmung ist es meist überstanden. Bakterien im Tier bilden das Gift, es ist dasselbe wie beim Kugelfisch."
  },
  {
    id: "kugelfisch", fach: "Gift & Natur", loesung: "Kugelfisch (Fugu)",
    auch: ["Kugelfisch", "Fugu", "Takifugu", "Tetrodotoxin", "Tetrodotoxinvergiftung"],
    befund: ["Gedrungener Fisch im Aquarium", "Bräunlich gefleckter Rücken, heller Bauch, kleine Flossen"],
    merke: "Gift in Leber, Eierstock und Haut. Kochen zerstört es nicht. Köche brauchen in Japan eine Lizenz.",
    dd: "Igelfisch (Stacheln), Kofferfisch, Zackenbarsch",
    mehr: "Tetrodotoxin verschließt spannungsgesteuerte Natriumkanäle von außen, am Herzen wirkt es kaum. Nach 10 bis 45 Minuten kommen taube Lippen, Erbrechen und Schwäche, dann schlaffe Lähmung bei klarem Bewusstsein. Man gibt früh Aktivkohle und beatmet, bis es nach ein bis zwei Tagen nachlässt. Saxitoxin aus Muscheln nach Algenblüte wirkt genauso. Ciguatoxin aus Rifffischen öffnet die Kanäle dagegen: Kaltes fühlt sich heiß an. Batrachotoxin aus Pfeilgiftfröschen öffnet sie ebenfalls."
  },
  {
    id: "pfeilgiftfrosch", fach: "Gift & Natur", loesung: "Schrecklicher Pfeilgiftfrosch (Phyllobates terribilis)",
    auch: ["Pfeilgiftfrosch", "Phyllobates terribilis", "Schrecklicher Pfeilgiftfrosch", "Batrachotoxin", "Goldener Pfeilgiftfrosch"],
    befund: ["Leuchtend gelber Frosch mit schwarzen Augen", "Sitzt auf Holz"],
    merke: "Batrachotoxin hält Natriumkanäle offen: Kammerflimmern. Tetrodotoxin hält sie geschlossen: Lähmung.",
    dd: "Goldfröschchen (Mantella), Feuersalamander, Laubfrosch",
    mehr: "Der Frosch lebt in Kolumbien, die Emberá strichen das Gift auf Blasrohrpfeile. Ein Tier trägt etwa ein Milligramm, das reicht rechnerisch für zehn Menschen. Er stellt es nicht selbst her, sondern nimmt es mit Käfern und Ameisen auf, im Terrarium verliert er es. Curare kommt dagegen aus Pflanzen und blockiert den Acetylcholinrezeptor am Muskel, daraus entstanden Muskelrelaxanzien wie Rocuronium. Die warnende Farbe nennt man Aposematismus."
  },
  {
    id: "skorpion", fach: "Gift & Natur", loesung: "Gelber Mittelmeerskorpion (Leiurus quinquestriatus)",
    auch: ["Skorpion", "Leiurus quinquestriatus", "Gelber Mittelmeerskorpion", "Deathstalker", "Skorpionstich"],
    befund: ["Gelblicher, schlanker Skorpion", "Schwanz senkrecht nach oben, dünne Scheren"],
    merke: "Dünne Scheren und dicker Schwanz: gefährlich. Dicke Scheren und dünner Schwanz: eher harmlos.",
    dd: "Kaiserskorpion (schwarz, dicke Scheren), Europäischer Skorpion, Walzenspinne",
    mehr: "Er lebt in Nordafrika und im Nahen Osten. Das Gift lässt Nerven dauernd feuern und setzt Katecholamine frei: starker Schmerz ohne viel Schwellung, Speicheln, Schwitzen, Priapismus, dann Bluthochdruck, Herzschwäche und Lungenödem. Kinder sind besonders gefährdet. Man kühlt, betäubt die Stelle, gibt Prazosin gegen die Gefäßverengung und, falls vorhanden, Antiserum. Unter UV-Licht leuchten Skorpione grün. Chlorotoxin aus dem Gift bindet an Gliome und wird zum Markieren im Operationssaal erprobt."
  },
  {
    id: "bananenspinne", fach: "Gift & Natur", loesung: "Brasilianische Wanderspinne (Phoneutria)",
    auch: ["Bananenspinne", "Phoneutria", "Phoneutria nigriventer", "Brasilianische Wanderspinne", "Wanderspinne", "Armadeira"],
    befund: ["Große, braune Spinne auf Sand", "Kräftige, lange, behaarte Beine"],
    merke: "Schmerz, Schwitzen und Dauererektion nach Spinnenbiss in Brasilien: Phoneutria.",
    dd: "Riesenkrabbenspinne (harmlos, oft in Bananenkisten), Vogelspinne, Loxosceles",
    mehr: "Die Spinne jagt nachts ohne Netz und versteckt sich in Schuhen und Bananenstauden. Droht sie, hebt sie die Vorderbeine. Das Gift verzögert das Schließen von Natriumkanälen. Die meisten Bisse sind mild, viele sogar ohne Gift. Schwere Zeichen bei Kindern sind Erbrechen, Blutdruckentgleisung und Lungenödem, dann gibt man Antiserum. Sonst reicht örtliche Betäubung und warmes Wasser. Die meisten Spinnen, die in Europa aus Bananen krabbeln, sind harmlos."
  },

  // ---------------------------------------------------------- Auge
  {
    id: "netzhautabloesung", fach: "Auge", loesung: "Netzhautablösung (Ablatio retinae)",
    auch: ["Netzhautablösung", "Ablatio retinae", "Amotio retinae", "Netzhautriss", "Rhegmatogene Netzhautablösung", "Retinaablösung"],
    befund: ["Weitwinkelbild des Augenhintergrunds", "Oben links abgehobene, gefaltete Netzhaut mit Riss"],
    merke: "Blitze, Rußregen, dann Schatten oder Vorhang: noch am selben Tag zum Augenarzt.",
    dd: "Hintere Glaskörperabhebung, Retinoschisis, Aderhautmelanom, Glaskörperblutung",
    mehr: "Der Glaskörper schrumpft und reißt ein Loch, Flüssigkeit läuft darunter. Risiken sind Kurzsichtigkeit, Kataraktoperation, Verletzung und Ablösung am anderen Auge. Liegt die Makula noch an, operiert man binnen eines Tages und das Sehen bleibt meist erhalten. Ein Riss ohne Ablösung wird gelasert. Sonst näht man eine Plombe auf oder entfernt den Glaskörper und füllt Gas ein. Mit Gas im Auge nicht fliegen und kein Lachgas. Bei Diabetes zieht Narbengewebe die Netzhaut ab."
  },
  {
    id: "bandkeratopathie", fach: "Auge", loesung: "Bandkeratopathie",
    auch: ["Bandkeratopathie", "Bandförmige Keratopathie", "Bandkeratopathie der Hornhaut", "Kalkband der Hornhaut"],
    befund: ["Weißgraue, fleckige Trübung quer über die Hornhaut", "Liegt in der Lidspalte"],
    merke: "Kind mit Bandkeratopathie: juvenile Arthritis mit stummer Uveitis. Erwachsener: Calcium messen.",
    dd: "Hornhautnarbe, Pannus, Hornhautdystrophie, Arcus senilis",
    mehr: "Calcium lagert sich in der Bowman-Schicht ab, zuerst am Rand bei 3 und 9 Uhr. Kleine Löcher lassen es wie Schweizer Käse aussehen, dort laufen Nerven hindurch. Ursachen sind chronische Entzündung, Silikonöl im Auge, Hyperparathyreoidismus, Sarkoidose und Niereninsuffizienz. Die Uveitis bei Kindern mit juveniler Arthritis schmerzt nicht, deshalb kontrolliert man ANA-positive Mädchen alle drei Monate. Den Kalk löst man nach Abschaben mit EDTA."
  },
  {
    id: "epiretinale-membran", fach: "Auge", loesung: "Epiretinale Membran (Macular pucker)",
    auch: ["Epiretinale Membran", "Macular pucker", "Epiretinale Gliose", "Makuläre Fibroplasie", "Epiretinale Fibroplasie"],
    befund: ["OCT der Makula", "Helle Linie auf der Netzhaut, Oberfläche gewellt, Fovea-Mulde fehlt"],
    merke: "Verzerrtes Sehen (Amsler-Netz): epiretinale Membran, Makulaforamen oder feuchte AMD. OCT trennt sie.",
    dd: "Makulaforamen, vitreomakuläre Traktion, zystoides Makulaödem, AMD",
    mehr: "Zellen wachsen nach der Abhebung des Glaskörpers wie Zellophan auf der Netzhaut und ziehen sie zusammen. Es kommt ab 60 häufig vor, meist ohne Beschwerden. Weitere Auslöser sind Netzhautlöcher, Diabetes, Venenverschlüsse und Uveitis. Stört es beim Lesen, entfernt man den Glaskörper und zieht die Membran samt innerer Grenzmembran ab. Drei Viertel sehen danach besser, das dauert Monate. Fast immer entwickelt sich später eine Katarakt."
  },
  {
    id: "keratische-praezipitate", fach: "Auge", loesung: "Keratische Präzipitate (Uveitis)",
    auch: ["Keratische Präzipitate", "Uveitis anterior", "Uveitis", "Hornhautpräzipitate", "Iritis", "Speckige Präzipitate", "Hornhautendothelbeschläge"],
    befund: ["Spaltlampenbild", "Viele kleine, helle Punkte auf der Rückseite der Hornhaut"],
    merke: "Rotes Auge, Schmerz, enge Pupille: Pupille weitstellen gegen Synechien, dazu Steroidtropfen.",
    dd: "Hornhautinfiltrat, Fuchs-Endotheldystrophie, Winkelblockglaukom (weite Pupille)",
    mehr: "Entzündungszellen aus dem Kammerwasser setzen sich an die Innenseite der Hornhaut. Fein sind sie bei HLA-B27, groß und speckig bei Sarkoidose, Tuberkulose, Syphilis und Herpes. Hier war es das Vogt-Koyanagi-Harada-Syndrom mit Uveitis, Kopfschmerz, Hörsturz und weißen Haaren. Beim zweiten Mal oder beidseits sucht man nach Ursachen: Röntgen der Lunge, ACE, HLA-B27, Lues, Quantiferon. Steroidtropfen erhöhen den Augendruck und dürfen bei Herpes nicht allein gegeben werden."
  },
  {
    id: "ptosis", fach: "Auge", loesung: "Ptosis",
    auch: ["Ptosis", "Lidheberschwäche", "Hängendes Lid", "Blepharoptosis", "Oberlidptosis", "Herabhängendes Augenlid"],
    befund: ["Koloriertes Foto eines Mannes von 1852", "Oberlider hängen, eines stärker, und verdecken die Pupille teils"],
    merke: "Enge Pupille: Horner. Weite Pupille und Auge außen unten: Okulomotorius, Aneurysma. Schwankt: Myasthenie.",
    dd: "Horner-Syndrom, Okulomotoriusparese, Myasthenia gravis, Dermatochalasis",
    mehr: "Am häufigsten ist im Alter die Sehne des Lidhebers gedehnt. Bei Kindern muss man rasch prüfen, ob die Pupille verdeckt ist, sonst entsteht eine Schwachsichtigkeit. Myasthenie testet man, indem der Patient eine Minute nach oben schaut oder Eis auf das Lid legt: Besserung spricht dafür. Beidseitige Ptosis mit steifen Augen passt zu mitochondrialer Myopathie. Eine plötzliche Okulomotoriusparese mit weiter Pupille braucht sofort eine Angiographie."
  },
  {
    id: "morning-glory", fach: "Auge", loesung: "Morning-Glory-Papille",
    auch: ["Morning-Glory-Papille", "Morning Glory", "Morning-Glory-Anomalie", "Morning-Glory-Syndrom", "Morning-Glory-Papillenanomalie", "Trichterwindenpapille"],
    befund: ["Stark vergrößerte, trichterförmige Papille", "Weißes Gewebe in der Mitte, Gefäße laufen strahlenförmig wie Speichen heraus"],
    merke: "Sieht aus wie die Blüte einer Trichterwinde. Immer MRT: Enzephalozele an der Schädelbasis und Moyamoya.",
    dd: "Papillenkolobom (untere Hälfte ausgespart), Staphylom, glaukomatöse Exkavation, Stauungspapille",
    mehr: "Die angeborene Fehlbildung ist selten und meist einseitig, Mädchen sind häufiger betroffen. Die Kinder fallen durch Schielen oder eine weiße Pupille auf und sehen auf dem Auge oft schlecht. In etwa einem Drittel löst sich später die Netzhaut ab, deshalb kontrolliert der Augenarzt regelmäßig. Hinter einer nasalen Vorwölbung kann eine Enzephalozele stecken, die man nie biopsieren darf. Weil auch die Hypophyse betroffen sein kann, misst man Hormone. Eine Amblyopie behandelt man mit Abkleben."
  },
  {
    id: "drusenpapille-ct", fach: "Auge", loesung: "Drusenpapille (CT)",
    auch: ["Drusenpapille", "Optikusdrusen", "Papillendrusen", "Drusen des Sehnervenkopfes", "Papillendruse"],
    befund: ["CT der Augenhöhlen", "Winzige Verkalkung genau am Eintritt des Sehnervs, beidseits"],
    merke: "Sieht aus wie eine Stauungspapille, ist aber harmlos. Vor der Lumbalpunktion Ultraschall des Auges.",
    dd: "Stauungspapille, Papillitis, Retinoblastom, Aderhautosteom",
    mehr: "Kleine Kalkkörnchen liegen im Sehnervenkopf und machen ihn unscharf und erhaben. Etwa 1 bis 2 % der Menschen haben sie, oft in Familien. Bei Kindern liegen sie noch tief und sind kaum zu sehen. Gefäße sind bei Drusen klar erkennbar, bei echter Stauung verschwommen. Ultraschall, OCT und Autofluoreszenz sichern sie. Langsam können Ausfälle im Gesichtsfeld entstehen, die der Patient selten bemerkt. Eine Behandlung gibt es nicht, man kontrolliert Gesichtsfeld und Augendruck."
  },

  // ---------------------------------------------------------- Labor
  {
    id: "lipaemie", fach: "Labor", loesung: "Lipämisches Plasma (Hypertriglyzeridämie)",
    auch: ["Lipämisches Serum", "Hypertriglyzeridämie", "Lipämie", "Hyperlipidämie", "Chylomikronämie", "Lipämisches Plasma", "Hyperlipoproteinämie"],
    befund: ["EDTA-Röhrchen nach dem Absetzen", "Überstand milchig-weiß statt klar gelb"],
    merke: "Triglyzeride über 1000 mg/dl: Pankreatitis droht. Natrium kann falsch niedrig sein.",
    dd: "Eiter, Chylus, Propofolinfusion, nicht nüchtern abgenommen",
    mehr: "Reines LDL trübt das Plasma nicht, nur triglyzeridreiche Teilchen tun das. Auslöser sind schlecht eingestellter Diabetes, Alkohol, Östrogene, Schwangerschaft und Olanzapin, selten ein Mangel an Lipoproteinlipase. Man sieht eruptive Xanthome am Gesäß und milchige Netzhautgefäße. Stellt man das Röhrchen in den Kühlschrank, bilden Chylomikronen eine Rahmschicht. Therapie: kein Alkohol, sehr wenig Fett, Insulin, später Fibrat. Pseudohyponatriämie prüft man im Blutgasgerät."
  },
  {
    id: "struvit-urin", fach: "Labor", loesung: "Struvitkristalle im Urin",
    auch: ["Struvit", "Struvitkristalle", "Tripelphosphat", "Magnesiumammoniumphosphat", "Tripelphosphatkristalle", "Infektsteine", "Struvitsteine"],
    befund: ["Viele längliche, durchsichtige Prismen mit schrägen Enden", "Sehen aus wie Sargdeckel"],
    merke: "Sargdeckel und pH über 7: Bakterien mit Urease, vor allem Proteus.",
    dd: "Calciumoxalat (Briefumschlag), Cystin (Sechseck), Harnsäure (Raute, saurer Urin)",
    mehr: "Urease spaltet Harnstoff in Ammoniak, der Urin wird alkalisch, Magnesium, Ammonium und Phosphat fallen aus. Auch Klebsiella und Pseudomonas können das, E. coli nicht. Die Steine wachsen schnell und füllen das ganze Nierenbecken wie ein Geweih. Bakterien sitzen mitten im Stein, deshalb hilft das Antibiotikum allein nicht, man muss alles entfernen. Betroffen sind Frauen und Menschen mit Dauerkatheter oder Querschnitt. Fieber mit gestautem Stein ist ein Notfall: sofort ableiten."
  },
  {
    id: "karyotyp", fach: "Labor", loesung: "Normaler männlicher Karyotyp (46,XY)",
    auch: ["Karyotyp", "46,XY", "Normaler Karyotyp", "Karyogramm", "46 XY", "Männlicher Karyotyp", "Chromosomensatz"],
    befund: ["22 geordnete Chromosomenpaare", "Dazu ein großes X und ein kleines Y"],
    merke: "Immer zählen: 46? Paar 21 zu dritt? Geschlechtschromosomen XX, XY, X0 oder XXY?",
    dd: "Trisomie 21, Klinefelter-Syndrom (47,XXY), Turner-Syndrom (45,X)",
    mehr: "Man regt Lymphozyten zur Teilung an, hält sie mit Colchicin in der Metaphase fest und färbt nach Giemsa (G-Banden). Sichtbar werden falsche Anzahl, große Verluste und Translokationen. Kleine Deletionen unter etwa 5 Megabasen sieht man nicht, dafür braucht es Array oder FISH. Bei Trisomie 21 durch Robertson-Translokation untersucht man die Eltern, denn dann steigt das Risiko für weitere Kinder. In der Leukämie bestimmt der Karyotyp die Therapie, etwa t(9;22) oder t(15;17)."
  },

  // ---------------------------------------------------------- EKG
  {
    id: "bigeminus", fach: "EKG", loesung: "Ventrikulärer Bigeminus",
    auch: ["Bigeminus", "Ventrikulärer Bigeminus", "Ventrikuläre Extrasystolen", "Bigeminie", "VES im Bigeminus", "Bigeminus-Rhythmus"],
    befund: ["Rhythmusstreifen", "Nach jedem normalen Schlag folgt ein breiter, früher Schlag mit Pause"],
    merke: "Der tastbare Puls ist oft nur halb so schnell wie im EKG, weil der Extraschlag kaum Blut auswirft.",
    dd: "Supraventrikulärer Bigeminus (schmal), WPW intermittierend, Trigeminus",
    mehr: "Zuerst schaut man nach Auslösern: niedriges Kalium oder Magnesium, Digitalis, Koffein, Schilddrüsenüberfunktion, Ischämie. Bei gesundem Herzen sind Extraschläge harmlos und verschwinden oft bei Belastung. Machen sie über 10 bis 20 % aller Schläge aus, kann das Herz schwach werden, dann gibt man Betablocker oder verödet den Herd, häufig im Ausflusstrakt. Flecainid ist nach Infarkt verboten (CAST-Studie). Eine zu langsame Puls-Anzeige am Oxymeter täuscht eine Bradykardie vor."
  },
  {
    id: "sinuspause", fach: "EKG", loesung: "Sinusarrest (Sick-Sinus-Syndrom)",
    auch: ["Sinusarrest", "Sinuspause", "Sick-Sinus-Syndrom", "Sinusknotensyndrom", "Sinusknotenstillstand", "SA-Block", "Sinusknotenarrest"],
    befund: ["Monitorstreifen mit mehreren Ableitungen", "Lange Nulllinie ohne P-Welle, danach wieder ein Schlag"],
    merke: "Keine P-Welle in der Pause: Sinusknoten. P-Wellen ohne QRS: AV-Block.",
    dd: "AV-Block III, SA-Block II (Pause ist ein Vielfaches), blockierte Vorhofextrasystole, Artefakt",
    mehr: "Beim Sick-Sinus-Syndrom altert der Sinusknoten. Typisch ist der Wechsel von schnellem Vorhofflimmern und langer Pause beim Übergang (Tachykardie-Bradykardie-Syndrom), dabei fällt der Patient um. Man setzt Betablocker, Verapamil und Digitalis ab und denkt an Hyperkaliämie, Borreliose und Hypothyreose. Mit Beschwerden bekommt er einen Schrittmacher, am besten mit Vorhofsonde. Im Schlaf sind kurze Pausen normal, sonst an Schlafapnoe denken. Akut: Atropin, dann Stimulation über die Haut."
  },
  {
    id: "sinusbradykardie", fach: "EKG", loesung: "Sinusbradykardie",
    auch: ["Sinusbradykardie", "Bradykardie", "Langsamer Sinusrhythmus", "Sinus-Bradykardie"],
    befund: ["Regelmäßiger Rhythmus mit P vor jedem QRS", "Große Abstände, Frequenz 43 pro Minute"],
    merke: "Sportler mit Puls 40 ohne Beschwerden: normal. Mit Schwindel oder Blutdruckabfall: Atropin 0,5 bis 1 mg.",
    dd: "AV-Block 2:1 (zweite P-Welle in der T-Welle suchen), Knotenrhythmus, Bigeminus",
    mehr: "Ursachen sind Training, Schlaf, Betablocker, Clonidin, Unterkühlung, Hypothyreose, Hirndruck und der Hinterwandinfarkt, weil die rechte Kranzarterie den Sinusknoten versorgt. Vor dem Schluss „nur langsam“ immer Kalium messen und Medikamente prüfen. Hilft Atropin nicht, stimuliert man über die Haut oder gibt Adrenalin. Nach Betablocker-Vergiftung wirken Glukagon und hoch dosiertes Insulin. Nach einer Herztransplantation wirkt Atropin nicht, weil der Vagus durchtrennt ist."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "zylinder", fach: "Pathologie & Histologie", loesung: "Myelomniere (Cast-Nephropathie)",
    auch: ["Myelomniere", "Cast-Nephropathie", "Leichtkettennephropathie", "Castnephropathie", "Plasmozytomniere", "Eiweißzylinder", "Cast Nephropathie"],
    befund: ["Nierentubuli mit dichten, rosa Zylindern gefüllt", "Zylinder rissig, Zellen lagern sich an"],
    merke: "Urinstix fast negativ, aber viel Eiweiß im Sammelurin: Leichtketten, der Stix sieht nur Albumin.",
    dd: "Hyaline Zylinder, Rhabdomyolyse, Amyloidose, akute Tubulusnekrose",
    mehr: "Freie Leichtketten verklumpen mit Tamm-Horsfall-Protein und verstopfen die Tubuli. Das ist die häufigste Ursache für Nierenversagen beim Myelom. Auslöser sind NSAR, Kontrastmittel, Durst und hohes Calcium. Bei unklarem Nierenversagen über 60 mit Rückenschmerz und Anämie bestimmt man freie Leichtketten und Immunfixation. Man gibt viel Flüssigkeit und beginnt rasch mit Dexamethason und Bortezomib, das braucht keine Anpassung an die Niere. Sinken die Leichtketten schnell, erholt sich die Niere oft."
  }

);

Object.assign(QUELLEN, {
  "echinokokkuszyste": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Laminated liver cyst wall - high mag.jpg"},
  "whipple": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Whipple disease - intermed mag.jpg"},
  "rektumprolaps": {"autor": "K.-H. Günther, Klinikum Main-Spessart", "lizenz": "CC BY 3.0", "datei": "Prolapse of rectum 01.jpg"},
  "ama": {"autor": "Simon Caulton", "lizenz": "CC BY-SA 3.0", "datei": "ANA NUCLEAR DOT AND AMA.jpg"},
  "dieulafoy": {"autor": "Gannavarapu Narasimhamurthy", "lizenz": "CC0", "datei": "Dieulafoy’s lesion in the stomach bleeding actively.jpg"},
  "leistenhernie": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Hernia.JPG"},
  "fettleber": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Non-alcoholic fatty liver disease1.jpg"},
  "peutz-jeghers-polyp": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Peutz-Jeghers syndrome polyp.jpg"},
  "pseudomyxoma": {"autor": "J. Li u. a.", "lizenz": "CC BY 2.0", "datei": "Pseudomyxoma.jpg"},
  "nec": {"autor": "RadsWiki", "lizenz": "CC BY-SA 3.0", "datei": "Necrotizing enterocolitis 202.jpg"},
  "pankreaspseudozyste": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Pancreaticpseudocyst.png"},
  "nabelhernie": {"autor": "Rocco Cusari", "lizenz": "CC BY-SA 2.5", "datei": "Ernia Ombelicale.jpg"},
  "duenndarm-net": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Multiple Carcinoid Tumors of the Small Bowel 2.jpg"},
  "kollagene-kolitis": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Collagenous colitis - high mag.jpg"},
  "fnh": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Focal nodular hyperplasia liver 0521105219312.jpg"},
  "narbenhernie": {"autor": "Rocco Cusari", "lizenz": "CC BY-SA 3.0", "datei": "Laparocele.png"},
  "schatzki-ring": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Schatzkiring.jpg"},
  "korkenzieher-oesophagus": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Korkenzieher-Ösophagus.jpg"},
  "perianalabszess": {"autor": "Jump3now", "lizenz": "CC BY-SA 4.0", "datei": "Perianalabscess.jpg"},
  "muenze-oesophagus": {"autor": "Isidro Ruiz", "lizenz": "CC BY-SA 4.0", "datei": "Coin esophagus.jpg"},
  "bodypacker": {"autor": "Lucien Monfils", "lizenz": "CC BY-SA 3.0", "datei": "Bolletjes.jpg"},
  "lebermetastasen": {"autor": "Haymanj", "lizenz": "Public Domain", "datei": "Secondary tumor deposits in the liver from a primary cancer of the pancreas.jpg"},
  "eug-op": {"autor": "Efraim Hart", "lizenz": "CC BY-SA 4.0", "datei": "EUG 2.png"},
  "koronarsklerose": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "RCA atherosclerosis.jpg"},
  "aortensklerose": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Atherosclerosis, aorta, gross pathology PHIL 846 lores.jpg"},
  "bph-makro": {"autor": "Narraburra", "lizenz": "CC0", "datei": "Benign hyperplasia prostate; evidence or bladder neck obstruction.jpg"},
  "harnblasenkarzinom": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "TransCellCaMark.png"},
  "blasenstein": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Bladder Stone 08783.jpg"},
  "arterielles-ulkus": {"autor": "Jonathan Moore", "lizenz": "CC BY 3.0", "datei": "Arterial ulcer peripheral vascular disease.jpg"},
  "endokarditis-makro": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Haemophilus parainfluenzae Endocarditis PHIL 851 lores.jpg"},
  "dcm-roentgen": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "DifDilatedCardiomyoMagCXR.png"},
  "mitralstenose": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Mitral stenosis, gross pathology 20G0015 lores.jpg"},
  "thorakales-aneurysma": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "AneurysmT.PNG"},
  "takayasu": {"autor": "Justin Ly", "lizenz": "Public Domain", "datei": "Takayasu Arteritis.jpg"},
  "vur": {"autor": "RadsWiki", "lizenz": "CC BY-SA 3.0", "datei": "Vesicoureteral-reflux-004.jpg"},
  "fmd": {"autor": "Commons", "lizenz": "CC BY 2.0", "datei": "Fibr.jpg"},
  "nussknacker": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "NutCracker1.PNG"},
  "hydrosalpinx": {"autor": "Ekem", "lizenz": "CC BY-SA 3.0", "datei": "Hydrosalpinx (left).jpg"},
  "uterus-bicornis": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Bicornuate uterus with pregnancy.jpg"},
  "takotsubo": {"autor": "O. Akinwande u. a.", "lizenz": "CC BY 2.0", "datei": "Takotsubo left ventriculogram.jpg"},
  "vorhofmyxom": {"autor": "Ben Smith", "lizenz": "CC BY-SA 4.0", "datei": "UOTW 31 - Ultrasound of the Week 2.jpg"},
  "onkozytom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Onkozytom der Niere.jpg"},
  "ventrikelaneurysma": {"autor": "Patrick J. Lynch", "lizenz": "CC BY 2.5", "datei": "Heart left ventricular aneurysm sa.jpg"},
  "maisonneuve": {"autor": "RotorMotor2", "lizenz": "CC BY-SA 3.0", "datei": "Maisonneuve fracture Fibula.JPG"},
  "segond": {"autor": "Ellisbjohns", "lizenz": "Public Domain", "datei": "SegondFracture.JPG"},
  "kienboeck": {"autor": "Muzichick", "lizenz": "CC BY-SA 4.0", "datei": "Left hand x-ray with Kienbock's Disease top view.jpg"},
  "jones-fraktur": {"autor": "Mdscottis", "lizenz": "CC BY-SA 3.0", "datei": "Cropped version of JonesFracture1.jpg"},
  "smith-fraktur": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "Smith2019Frac.jpg"},
  "barton-fraktur": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "3D-rendered CT of Barton's fracture.jpg"},
  "rippenfraktur": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "X-ray of rib fractures and pneumothorax.jpg"},
  "osg-arthrose": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Secondary osteoarthritis Ankle P.png"},
  "symphysensprengung": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Diastasis symphysis pubis 1300500.JPG"},
  "blowout-fraktur": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Pblowoutfracture.png"},
  "acg-sprengung": {"autor": "Root4(one)", "lizenz": "CC BY 2.5", "datei": "AC Separation XRAY (enhanced).png"},
  "kalkschulter": {"autor": "elmundo", "lizenz": "CC BY-SA 3.0", "datei": "Calcific tendinitis marked.jpg"},
  "hill-sachs": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "HillSachsMark.png"},
  "le-fort": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "LeFort109M.jpg"},
  "nasenbeinfraktur": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Medical X-Ray imaging NJR06 Nevit nasal bone fracture.jpg"},
  "unterkieferfraktur": {"autor": "Coronation Dental Specialty Group", "lizenz": "CC BY 3.0", "datei": "3D CT of bilateral mandible fracture.jpg"},
  "nof": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "NOF 1.jpg"},
  "tibiakopffraktur": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "TibPlateauBad.png"},
  "lipohaemarthros": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Lipohemarthrosis.png"},
  "pilon-fraktur": {"autor": "Elhehir", "lizenz": "CC BY-SA 4.0", "datei": "Pilon fracture xray.jpg"},
  "silikose": {"autor": "Gumersindorego", "lizenz": "CC BY-SA 3.0", "datei": "Silicosis complicada.jpg"},
  "ameloblastom-ct": {"autor": "Berto1286", "lizenz": "Public Domain", "datei": "CT Scan of ameloblastoma.jpg"},
  "keratozyste-opg": {"autor": "Coronation Dental Specialty Group", "lizenz": "CC BY 3.0", "datei": "Classic keratocystic odontogenic tumour.jpg"},
  "hueftsono": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Ultrasound Scan ND 0114142455 1429140 crop.png"},
  "hueftdysplasie": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Congenitaldislocation10.JPG"},
  "bamberger-marie": {"autor": "Drahreg01", "lizenz": "CC BY-SA 3.0", "datei": "Marie-Bamberger2.jpg"},
  "eitriges-punktat": {"autor": "James Heilman", "lizenz": "CC BY-SA 4.0", "datei": "SepticJointFluid.jpg"},
  "scheuermann": {"autor": "MusicNewz", "lizenz": "CC0", "datei": "Scheuermanns diseasebl.jpg"},
  "myositis-ossificans": {"autor": "Tdvorak", "lizenz": "CC BY-SA 3.0", "datei": "Heterotopic Ossification Elbow1.JPG"},
  "osteochondrosis-dissecans": {"autor": "Kristin M. Houghton", "lizenz": "CC BY 2.0", "datei": "Osteochondritis dissecans diagram.JPEG"},
  "pott-gibbus": {"autor": "Selbymay", "lizenz": "CC BY-SA 4.0", "datei": "Portion de colonne vertébrale atteinte du mal de Pott.jpg"},
  "osteosarkom": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Histopathology of osteosarcoma, high mag.jpg"},
  "chondrosarkom": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Chondrosarcoma (1).jpg"},
  "fibroese-dysplasie": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Fibrous dysplasia - intermed mag.jpg"},
  "basedow-histo": {"autor": "V. A. LiVolsi, Z. W. Baloch", "lizenz": "CC BY 4.0", "datei": "Histopathology of Graves' disease - medium mag.jpg"},
  "hashimoto": {"autor": "Patho", "lizenz": "CC BY-SA 3.0", "datei": "Hashimoto's thyroiditis, HE 3.jpg"},
  "de-quervain": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Subacute thyroiditis - intermed mag.jpg"},
  "nsd-adenom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Parathyroid adenoma low mag.jpg"},
  "conn-adenom": {"autor": "Michael Feldman", "lizenz": "CC BY 2.0", "datei": "Adrenal gland Conn syndrome4.jpg"},
  "nnr-karzinom": {"autor": "AFIP", "lizenz": "Public Domain", "datei": "Adrenal cortical carcinoma.JPG"},
  "neuroblastom": {"autor": "NCI, Maria Tsokos", "lizenz": "Public Domain", "datei": "Neuroblastoma rosettes.jpg"},
  "paragangliom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Carotid body tumour 2 intermed mag.jpg"},
  "brenner-tumor": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Brenner Tumor of Ovary.jpg"},
  "krukenberg": {"autor": "Y. Nakamura u. a.", "lizenz": "CC BY 3.0", "datei": "Gross pathology and histopathology of signet ring cell carcinoma metastasis to the ovary.jpg"},
  "choriokarzinom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Choriocarcinoma - high mag.jpg"},
  "dottersacktumor": {"autor": "D. Fischerova u. a.", "lizenz": "CC BY 4.0", "datei": "Histopathology of endodermal sinus tumor with Schiller–Duval bodies.png"},
  "embryonales-karzinom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Embryonal carcinoma - very high mag - cropped.jpg"},
  "leiomyosarkom": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Gross pathology of uterine leiomyosarcoma.jpg"},
  "phylloides": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Phyllodes tumour - very low mag.jpg"},
  "lobulaeres-karzinom": {"autor": "Ed Uthman", "lizenz": "CC BY 2.0", "datei": "Classic Invasive Lobular Carcinoma of the Breast (6813147194).jpg"},
  "adenoidzystisch": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Adenoid cystic carcinoma (2).jpg"},
  "warthin-tumor": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Papillary cystadenoma lymphomatosum1.jpg"},
  "fsgs": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Focal segmental glomerulosclerosis - high mag.jpg"},
  "iga-nephropathie": {"autor": "L. Karamadoukis u. a.", "lizenz": "CC BY 2.0", "datei": "Henoch-Schönlein nephritis IgA immunostaining.jpg"},
  "lupusnephritis": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Diffuse proliferative lupus nephritis - high mag.jpg"},
  "staublunge": {"autor": "Museomed", "lizenz": "CC BY-SA 3.0", "datei": "8.- Miner's lung with silicosis and tuberculosis.jpg"},
  "lymphangiom": {"autor": "HannahS8775", "lizenz": "CC0", "datei": "Lymphatic malformation, left buttock.jpg"},
  "anaplastisch-sono": {"autor": "Mme Mim", "lizenz": "CC BY-SA 4.0", "datei": "Anaplastic thyroid cancer 0001.jpg"},
  "paternostererbse": {"autor": "Steve Hurst, USDA", "lizenz": "Public Domain", "datei": "Abrus precatorius seeds.jpg"},
  "seidelbast": {"autor": "Commons", "lizenz": "CC BY-SA 3.0", "datei": "Daphne mezereum Kouvervaara Kuusamo 29.7.2005.jpg"},
  "aronstab": {"autor": "Frank Vincentz", "lizenz": "CC BY-SA 3.0", "datei": "Arum maculatum 03 ies.jpg"},
  "bittersuess": {"autor": "David Eickhoff", "lizenz": "CC BY 2.0", "datei": "Solanum dulcamara (5386574212).jpg"},
  "einbeere": {"autor": "Mibeer", "lizenz": "CC BY-SA 4.0", "datei": "20170922-paris quadrifolia-einbeere.jpg"},
  "giftefeu": {"autor": "D. Gordon E. Robertson", "lizenz": "CC BY-SA 3.0", "datei": "Toxicodendron radicans, leaves.jpg"},
  "pantherpilz": {"autor": "George Chernilevsky", "lizenz": "Public Domain", "datei": "Amanita pantherina 2013 G1.jpg"},
  "kahlkopf": {"autor": "Alan Rockefeller", "lizenz": "CC BY-SA 3.0", "datei": "Psilocybe.semilanceata.Alan.jpg"},
  "raukopf": {"autor": "Eric Steinert", "lizenz": "CC BY-SA 3.0", "datei": "Cortinarius rubellus 01.jpg"},
  "coca": {"autor": "Danna Guevara", "lizenz": "CC BY 4.0", "datei": "Coca (Erythroxylum coca) en Meta (Colombia) 1.jpg"},
  "cannabis": {"autor": "Kabelo Bokaba", "lizenz": "CC BY-SA 4.0", "datei": "Cannabis Sativa tree.jpg"},
  "klatschmohn": {"autor": "Kieran Roy Powell", "lizenz": "CC BY 4.0", "datei": "Papaver rhoeas Lincolnshire 2026.jpg"},
  "osterluzei": {"autor": "Salicyna", "lizenz": "CC BY-SA 4.0", "datei": "Aristolochia clematitis 2017-09-28 5733.jpg"},
  "chinarinde": {"autor": "H. Zell", "lizenz": "CC BY-SA 3.0", "datei": "Cinchona officinalis 001.JPG"},
  "beifuss-einjaehrig": {"autor": "Kristian Peters", "lizenz": "CC BY-SA 3.0", "datei": "Artemisia annua.jpeg"},
  "immergruen": {"autor": "Yogabrata Chakraborty", "lizenz": "CC BY-SA 4.0", "datei": "Close-up view of Catharanthus roseus (known as Nayantara in Bengali) in West Bengal, India, photographed by Yogabrata Chakraborty, on October 2, 2021.jpg"},
  "ambrosia": {"autor": "Meneerke bloem", "lizenz": "CC BY-SA 3.0", "datei": "Ambrosia artemisiifolia004.jpg"},
  "prozessionsspinner": {"autor": "Christian Fischer", "lizenz": "CC BY-SA 4.0", "datei": "ThaumetopoeaProcessionea4.jpg"},
  "hornisse": {"autor": "Richard Bartz", "lizenz": "CC BY-SA 2.5", "datei": "Vespa crabro germana with prey Richard Bartz Crop.jpg"},
  "wuerfelqualle": {"autor": "Guido Gautsch", "lizenz": "CC BY-SA 2.0", "datei": "Avispa marina cropped.png"},
  "rotfeuerfisch": {"autor": "Alexander Vasenin", "lizenz": "CC BY-SA 3.0", "datei": "Red lionfish near Gilli Banta Island.JPG"},
  "steinfisch": {"autor": "SeanMack", "lizenz": "CC BY 2.5", "datei": "Stone Fish at AQWA SMC2006.jpg"},
  "blauring-krake": {"autor": "Jens Petersen", "lizenz": "CC BY 2.5", "datei": "Hapalochlaena lunulata2.JPG"},
  "kugelfisch": {"autor": "Commons", "lizenz": "CC BY-SA 3.0", "datei": "Fugu in Tank.jpg"},
  "pfeilgiftfrosch": {"autor": "Wilfried Berns", "lizenz": "CC BY-SA 2.0 DE", "datei": "Schrecklicherpfeilgiftfrosch-01.jpg"},
  "skorpion": {"autor": "Minozig", "lizenz": "CC BY-SA 4.0", "datei": "Deathstalker (Leiurus quinquestriatus) 6.jpg"},
  "bananenspinne": {"autor": "Rodrigo Tetsuo Argenton", "lizenz": "CC BY-SA 4.0", "datei": "Aranha armadeira(Phoneutria nigriventer) por Rodrigo Tetsuo Argenton (4).jpg"},
  "netzhautabloesung": {"autor": "Rocco1963", "lizenz": "CC BY-SA 4.0", "datei": "Distacco di retina.jpg"},
  "bandkeratopathie": {"autor": "Imrankabirhossain", "lizenz": "CC BY-SA 4.0", "datei": "Band keratopathy.jpg"},
  "epiretinale-membran": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "EpiretinalMembrane OCT.png"},
  "keratische-praezipitate": {"autor": "Imrankabirhossain", "lizenz": "CC BY-SA 4.0", "datei": "Keratic precipitate2.jpg"},
  "ptosis": {"autor": "William Bell", "lizenz": "Public Domain", "datei": "1852 ptosis patient.jpg"},
  "morning-glory": {"autor": "Yoanmb", "lizenz": "CC BY-SA 4.0", "datei": "Morning glory syndrom retinography.png"},
  "drusenpapille-ct": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Optic disc drusen 73jw - CT axial - 001.jpg"},
  "lipaemie": {"autor": "Mark-shea", "lizenz": "Public Domain", "datei": "Hyperlipidaemia - lipid in EDTA tube.jpg"},
  "struvit-urin": {"autor": "Doruk Salancı", "lizenz": "CC BY-SA 3.0", "datei": "Struvite crystals (urine) - Strüvit kristalleri (idrar) - 01.png"},
  "karyotyp": {"autor": "National Human Genome Research Institute", "lizenz": "Public Domain", "datei": "NHGRI human male karyotype.png"},
  "bigeminus": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Bigeminy2010.JPG"},
  "sinuspause": {"autor": "PerpetuallyTachy", "lizenz": "CC BY-SA 4.0", "datei": "ECG Sinus Pause.jpg"},
  "sinusbradykardie": {"autor": "Ewingdo", "lizenz": "CC BY-SA 4.0", "datei": "ECG Sinus Bradycardia 43 bpm.jpg"},
  "zylinder": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Cast nephropathy - 2 cropped - very high mag.jpg"},
});
