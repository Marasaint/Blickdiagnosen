// ============================================================
//  faelle/paket-05.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Schwerpunkt: Geräte, Medizingeschichte, Histologie und Anatomie.
//  Gleicher Aufbau wie in faelle.js.

FAELLE.push(

  // ---------------------------------------------------------- Geräte & Instrumente
  {
    id: "insulinpumpe", fach: "Geräte & Instrumente", loesung: "Insulinpumpe",
    auch: ["Insulinpumpe", "Insulinpumpentherapie", "CSII", "Kontinuierliche subkutane Insulininfusion"],
    befund: ["Kleines Gerät mit Display und Tasten", "Dünner Schlauch mit Infusionsset und Setzhilfe"],
    merke: "Eine klassische Pumpe enthält nur kurz wirksames Insulin. Fällt sie aus, droht innerhalb weniger Stunden eine Ketoazidose.",
    dd: "Schmerzpumpe, Apomorphinpumpe, Glukosesensor ohne Pumpe",
    mehr: "Die Pumpe gibt rund um die Uhr eine programmierte Basalrate ab, zu den Mahlzeiten ruft man einen Bolus ab. Gekoppelt mit einem Glukosesensor passt sie die Basalrate selbst an (Hybrid-Closed-Loop). Hauptsächlich nutzen sie Menschen mit Typ-1-Diabetes. Bei hohem Zucker ohne Erklärung zuerst Katheter und Schlauch prüfen, Ketone messen und mit dem Pen spritzen. Vor dem MRT ablegen."
  },
  {
    id: "kupferspirale-sono", fach: "Geräte & Instrumente", loesung: "Kupferspirale im Ultraschall (IUP)",
    auch: ["Kupferspirale", "Spirale", "Intrauterinpessar", "IUP", "IUD", "Kupfer-IUD"],
    befund: ["Längsschnitt des Uterus von vaginal", "Kräftiges, helles Echo im Cavum uteri mit Schallschatten"],
    merke: "Richtig liegt die Spirale im Fundus: Der Abstand zum Endometrium im Fundus soll klein sein, sie darf nicht im Zervikalkanal stecken.",
    dd: "Endometriumpolyp, Luft im Cavum, verkalktes Myom",
    mehr: "Kupferionen hemmen Spermien und stören die Einnistung. Der Pearl-Index liegt unter 1. Als Notfallverhütung wirkt die Kupferspirale bis 5 Tage nach dem Verkehr am sichersten. Typische Nebenwirkungen sind stärkere und schmerzhafte Blutungen. Tritt trotz Spirale eine Schwangerschaft ein, an eine Eileiterschwangerschaft denken. Fehlt der Faden, klärt der Ultraschall, ob die Spirale verrutscht, ausgestoßen oder perforiert ist."
  },
  {
    id: "intrauterinpessar", fach: "Geräte & Instrumente", loesung: "Intrauterinpessar (Kupferspirale)",
    auch: ["Intrauterinpessar", "Kupferspirale", "Spirale", "IUP", "IUD", "Kupferkette"],
    befund: ["Drei kleine Kunststoffträger mit Kupferdraht oder Kupferhülsen", "Rückholfäden am unteren Ende"],
    merke: "Kupfer ist die einzige sehr sichere reversible Verhütung für Frauen ohne Hormone.",
    dd: "Hormonspirale (dicker Zylinder ohne Kupfer), Verhütungsstäbchen, Vaginalring",
    mehr: "Zu sehen sind Multiload mit Widerhaken, die Kupferkette GyneFix und die T-Form Paragard. Je nach Modell bleiben sie 3 bis 10 Jahre. Nicht einlegen bei Schwangerschaft, akuter Infektion im Becken, ungeklärter Blutung, verformtem Cavum oder Morbus Wilson. Risiken sind Perforation (etwa 1 auf 1000), Ausstoßung und in den ersten Wochen eine Infektion."
  },
  {
    id: "stimmgabel", fach: "Geräte & Instrumente", loesung: "Stimmgabel",
    auch: ["Stimmgabel", "Stimmgabeltest", "Weber und Rinne"],
    befund: ["Zweizinkige Gabel aus Metall mit Griff", "Frequenz ist eingraviert"],
    merke: "Weber zum kranken Ohr: Schallleitung. Weber zum gesunden Ohr: Schallempfindung.",
    dd: "Instrumente mit ähnlicher Form wie Pinzette oder Wundspreizer",
    mehr: "Für Hörtests nimmt man meist 440 oder 512 Hz, für das Vibrationsempfinden 128 Hz (nach Rydel-Seiffer mit Skala bis 8). Die Gabel im Bild schwingt mit 659 Hz und ist eigentlich zum Stimmen von Instrumenten. Rinne-Versuch: Luftleitung normal länger hörbar als Knochenleitung (positiv). Vermindertes Vibrationsempfinden ist ein früher Hinweis auf Polyneuropathie, etwa bei Diabetes oder B12-Mangel."
  },
  {
    id: "herzschrittmacher-aggregat", fach: "Geräte & Instrumente", loesung: "Herzschrittmacher",
    auch: ["Herzschrittmacher", "Schrittmacher", "Pacemaker", "Schrittmacheraggregat", "Einkammerschrittmacher"],
    befund: ["Flaches, rundliches Metallgehäuse mit durchsichtigem Anschlussblock", "Eine angeschlossene Elektrode"],
    merke: "Buchstabencode: 1. stimulierter Ort, 2. wahrgenommener Ort, 3. Reaktion. VVI heißt Kammer, Kammer, Inhibition.",
    dd: "ICD (größer, mit dicker Schockwendel), Ereignisrekorder, Neurostimulator",
    mehr: "Häufigste Gründe sind AV-Block II Typ Mobitz und III, Sinusknotensyndrom und Vorhofflimmern mit langsamer Überleitung, jeweils meist mit Symptomen. Das Aggregat liegt unter dem Schlüsselbein, die Batterie hält etwa 8 bis 12 Jahre. Vor der Einäscherung muss es entfernt werden, weil die Batterie explodieren kann. Ein aufgelegter Magnet schaltet auf starre Stimulation um."
  },
  {
    id: "trachealkanuele", fach: "Geräte & Instrumente", loesung: "Trachealkanüle",
    auch: ["Trachealkanüle", "Tracheostomiekanüle", "Tracheostoma-Kanüle", "Kanüle für Tracheotomie"],
    nicht: ["Larynx"],
    befund: ["Gebogene Kanüle mit Halteplatte und aufblasbarem Cuff", "Innenkanüle und Einführhilfe (Obturator) daneben"],
    merke: "Verlegte Kanüle: Innenkanüle raus, absaugen, Cuff entblocken, Kanüle wechseln. Nach Laryngektomie nie über den Mund beatmen.",
    dd: "Endotrachealtubus (länger, ohne Halteplatte), Larynxtubus",
    mehr: "Gründe für ein Tracheostoma sind Langzeitbeatmung, Verengungen der oberen Atemwege, Schluckstörungen mit Aspiration und Kehlkopfentfernung. Der Cuff dichtet ab und schützt vor Aspiration, der Druck soll bei 20 bis 30 cmH2O liegen. Mit Sprechventil nur bei entblocktem Cuff, sonst kann der Patient nicht ausatmen. Gefürchtet sind Blutung aus dem Truncus brachiocephalicus und Trachealstenose."
  },
  {
    id: "eiserne-lunge", fach: "Geräte & Instrumente", loesung: "Eiserne Lunge",
    auch: ["Eiserne Lunge", "Iron lung", "Negativdruckbeatmung", "Unterdruckbeatmung", "Poliostation"],
    befund: ["Saal voller röhrenförmiger Stahlkammern", "Nur die Köpfe der Patienten ragen heraus"],
    merke: "Die eiserne Lunge beatmet mit Unterdruck, moderne Geräte mit Überdruck.",
    dd: "Überdruckkammer (hyperbare Therapie), Computertomograph",
    mehr: "Die Maschine steht für die Polioepidemien der 1930er- bis 1950er-Jahre. Sinkt der Druck in der Kammer, dehnt sich der Brustkorb und Luft strömt durch den Mund ein. Bei der Epidemie in Kopenhagen 1952 zeigte Bjørn Ibsen, dass Beatmung mit Überdruck über ein Tracheostoma viel mehr Menschen rettet. Daraus entstand die Intensivmedizin. Das Foto ist ein gestelltes Pressebild."
  },
  {
    id: "laryngoskop", fach: "Geräte & Instrumente", loesung: "Laryngoskop (Macintosh-Spatel)",
    auch: ["Laryngoskop", "Macintosh-Spatel", "Macintosh", "Intubationsspatel", "Laryngoskopspatel"],
    befund: ["Griff mit eingeklapptem, gebogenem Metallspatel", "Weitere Spatel in absteigender Größe"],
    merke: "Der gebogene Macintosh-Spatel kommt in die Vallecula, der gerade Miller-Spatel lädt die Epiglottis auf.",
    dd: "Miller-Spatel (gerade), Videolaryngoskop, Zungenspatel",
    mehr: "Der Spatel wird rechts im Mund eingeführt, schiebt die Zunge nach links und wird in Griffrichtung angehoben, nicht gehebelt, sonst brechen Zähne. Die Sicht beschreibt man nach Cormack und Lehane mit Grad I bis IV. Für Erwachsene nimmt man meist Größe 3 oder 4. Bei Säuglingen ist der Miller-Spatel beliebt, weil die Epiglottis lang und weich ist. Beweis der richtigen Lage ist die Kapnographie."
  },
  {
    id: "oxygenator", fach: "Geräte & Instrumente", loesung: "Oxygenator (ECMO, Herz-Lungen-Maschine)",
    auch: ["Oxygenator", "ECMO", "Membranoxygenator", "Herz-Lungen-Maschine", "Künstliche Lunge"],
    befund: ["Durchsichtiger, rautenförmiger Behälter mit dichtem Fasergeflecht", "Mehrere Anschlüsse für Blut, Gas und Wasser"],
    merke: "VV-ECMO ersetzt nur die Lunge. VA-ECMO ersetzt Lunge und Herz.",
    dd: "Dialysator (schmaler Zylinder), Blutfilter",
    mehr: "Das Blut fließt außen an Hohlfasern vorbei, durch die Gas strömt. Sauerstoff geht hinein, CO2 hinaus, zugleich wird das Blut temperiert. VV-ECMO kommt beim schweren ARDS zum Einsatz, VA-ECMO im kardiogenen Schock oder als erweiterte Reanimation. Fast immer ist eine Antikoagulation nötig. Hauptprobleme sind Blutungen, Thrombosen, Hämolyse und bei femoraler VA-ECMO die Beinischämie."
  },
  {
    id: "icd-roentgen", fach: "Geräte & Instrumente", loesung: "ICD im Röntgenbild (implantierter Defibrillator)",
    auch: ["ICD", "Implantierter Defibrillator", "Implantierbarer Kardioverter-Defibrillator", "Defibrillator"],
    befund: ["Aggregat links pektoral", "Elektrode bis in den rechten Ventrikel mit dickerem, dichtem Abschnitt (Schockwendel)"],
    merke: "Die dicke Schockwendel an der Elektrode unterscheidet den ICD vom Schrittmacher.",
    dd: "Herzschrittmacher (dünne Elektrode ohne Wendel), LVAD, Neurostimulator",
    mehr: "Der ICD beendet Kammertachykardien durch Überstimulation oder Schock. Sekundärprophylaxe nach überlebtem Kammerflimmern, Primärprophylaxe vor allem bei Auswurffraktion von höchstens 35 % trotz optimaler Therapie, dazu bei manchen Ionenkanal- und Muskelerkrankungen. Ein aufgelegter Magnet schaltet meist die Schocks ab, nicht die Stimulation. Das hilft bei falschen Schocks und am Lebensende."
  },
  {
    id: "blutegel", fach: "Geräte & Instrumente", loesung: "Medizinischer Blutegel (Hirudo)",
    auch: ["Blutegel", "Hirudo medicinalis", "Hirudo", "Medizinischer Blutegel", "Egel"],
    befund: ["Länglicher, segmentierter Wurm im Wasser", "Helle bis rötliche Längsstreifen, Saugnapf am Ende"],
    merke: "Hirudin aus dem Speichel hemmt Thrombin direkt. Davon stammen Lepirudin und Bivalirudin ab.",
    dd: "Leberegel (blattförmig), Regenwurm, Pferdeegel",
    mehr: "Heute nutzt man Blutegel vor allem in der plastischen Chirurgie, wenn ein replantierter Finger oder ein Lappen venös gestaut ist. Die Nachblutung über Stunden ist gewollt. Im Darm der Tiere lebt Aeromonas, deshalb gibt man oft vorbeugend ein Antibiotikum wie Ciprofloxacin. Nicht bei Antikoagulation, Hämophilie oder arterieller Durchblutungsstörung. Seit der Antike Teil des Aderlasses."
  },
  {
    id: "pessare", fach: "Geräte & Instrumente", loesung: "Pessare (Vaginalpessar)",
    auch: ["Pessar", "Pessare", "Vaginalpessar", "Ringpessar", "Würfelpessar", "Scheidenpessar"],
    nicht: ["intrauterin"],
    befund: ["Verschieden geformte Silikonteile: Ringe, Würfel, Siebschalen, Keulen", "Einige mit Rückholfaden"],
    merke: "Pessare stützen bei Senkung und Belastungsinkontinenz, ganz ohne Operation.",
    dd: "Diaphragma (Verhütung), Intrauterinpessar, Vaginalring",
    mehr: "Ein Pessar hält Uterus, Blase oder Darm in der Scheide zurück. Es hilft bei Wunsch nach konservativer Therapie, hohem Operationsrisiko, weiterem Kinderwunsch oder zur Überbrückung. Würfelpessare täglich wechseln, Ring- und Siebpessare je nach Modell länger liegen lassen. Lokales Estriol schützt die Schleimhaut. Vergessene Pessare führen zu Druckulzera und Fisteln."
  },
  {
    id: "larynxmaske", fach: "Geräte & Instrumente", loesung: "Larynxmaske",
    auch: ["Larynxmaske", "LMA", "Kehlkopfmaske", "Supraglottische Atemwegshilfe"],
    befund: ["Tubus mit ovaler, aufblasbarer Maske am Ende", "Pilotballon mit Ventil"],
    merke: "Die Larynxmaske schützt nicht sicher vor Aspiration. Beim nicht nüchternen Patienten intubieren.",
    dd: "Larynxtubus (zwei Ballons), Endotrachealtubus, Guedel-Tubus",
    mehr: "Die Maske liegt vor dem Kehlkopfeingang, die Spitze am oberen Ösophagussphinkter. Sie wird blind eingeführt und ist bei kurzen Eingriffen Standard. Im Notfall ist sie die Alternative, wenn die Intubation nicht klappt. Der Beatmungsdruck soll unter 20 cmH2O bleiben, sonst wird der Magen aufgeblasen. Modelle der zweiten Generation haben einen Kanal für die Magensonde."
  },
  {
    id: "schroepfglaeser", fach: "Geräte & Instrumente", loesung: "Schröpfgläser",
    auch: ["Schröpfgläser", "Schröpfen", "Schröpfköpfe", "Schröpfglas", "Cupping"],
    befund: ["Drei kleine, bauchige Gläser mit glattem, dickem Rand"],
    merke: "Kreisrunde Blutergüsse in Reihen am Rücken stammen vom Schröpfen und nicht von Misshandlung.",
    dd: "Laborgläser, Augenbadewannen, Schnapsgläser",
    mehr: "Im Glas entsteht durch Erhitzen oder Pumpen ein Unterdruck, der die Haut ansaugt. Beim blutigen Schröpfen wird die Haut vorher angeritzt. Das Verfahren gehört zur alten Säftelehre und wird heute als Komplementärmedizin angewendet. Belege für eine Wirkung sind schwach. Mögliche Folgen sind Hämatome, Verbrennungen und Infektionen, unter Antikoagulation besser lassen."
  },
  {
    id: "spaltlampe", fach: "Geräte & Instrumente", loesung: "Spaltlampe",
    auch: ["Spaltlampe", "Spaltlampenmikroskop", "Slit lamp"],
    befund: ["Binokulares Mikroskop mit schwenkbarer Lichtquelle", "Kinn- und Stirnstütze gegenüber"],
    merke: "Der schmale Lichtspalt zeigt einen optischen Schnitt durch Hornhaut, Vorderkammer und Linse.",
    dd: "Autorefraktometer, Funduskamera, Non-Contact-Tonometer",
    mehr: "Mit der Spaltlampe beurteilt man Lider, Bindehaut, Hornhaut, Vorderkammertiefe und Linse. Zellen und Eiweiß in der Kammer (Tyndall) verraten eine Iritis. Fluoreszein und Blaufilter machen Hornhautdefekte grün sichtbar. Mit einer Lupe (90 oder 78 Dioptrien) sieht man auch den Augenhintergrund. Das Goldmann-Tonometer misst daran den Augendruck. Der Schwede Allvar Gullstrand entwickelte das Prinzip 1911."
  },
  {
    id: "hueft-tep", fach: "Geräte & Instrumente", loesung: "Hüft-TEP",
    auch: ["Hüft-TEP", "Hüfttotalendoprothese", "Hüftprothese", "Künstliches Hüftgelenk", "Totalendoprothese der Hüfte", "Hüft-Endoprothese"],
    nicht: ["Luxation", "luxiert"],
    befund: ["Beckenübersicht mit Metallschaft im linken Femur", "Prothesenkopf zentriert in der Pfanne"],
    merke: "Nach hinterem Zugang drohen Luxationen bei Beugung über 90 Grad, Adduktion und Innenrotation.",
    dd: "Duokopfprothese (keine Pfanne), Dynamische Hüftschraube, Gammanagel",
    mehr: "Hauptgrund ist die Coxarthrose, dazu Schenkelhalsfraktur und Femurkopfnekrose. Zementfreie Schäfte wachsen ein und kommen eher bei gutem Knochen zum Einsatz, zementierte bei Osteoporose. Im Verlauf prüft man Säume um die Prothese, Wandern und Abrieb. Schmerz plus CRP-Anstieg: an eine Protheseninfektion denken und punktieren. Die Thromboseprophylaxe dauert 28 bis 35 Tage."
  },
  {
    id: "hueft-tep-luxation", fach: "Geräte & Instrumente", loesung: "Luxierte Hüft-TEP",
    auch: ["Luxierte Hüft-TEP", "Hüft-TEP-Luxation", "Prothesenluxation", "Luxation der Hüftprothese", "TEP-Luxation", "Hüftprothesenluxation"],
    befund: ["Prothesenkopf steht oberhalb der leeren Pfanne", "Schaft im Femur weiterhin fest"],
    merke: "Hintere Luxation: Bein verkürzt, adduziert, innenrotiert. Vordere Luxation: außenrotiert.",
    dd: "Periprothetische Fraktur, Pfannenlockerung, Implantatbruch",
    mehr: "Die meisten Luxationen passieren in den ersten drei Monaten, meist nach hinten beim Aufstehen aus tiefem Sitz. Zuerst Durchblutung und Nerven prüfen (N. ischiadicus), dann Röntgen in zwei Ebenen, dann Reposition in Kurznarkose. Wiederholte Luxationen sprechen für eine Fehlstellung der Pfanne, zu wenig Weichteilspannung oder schwache Abduktoren und führen oft zum Wechsel."
  },
  {
    id: "hormonspirale-roentgen", fach: "Geräte & Instrumente", loesung: "Intrauterinpessar im Röntgenbild (Hormonspirale)",
    auch: ["Hormonspirale", "Spirale", "Intrauterinpessar", "IUP", "IUD", "Mirena", "Levonorgestrel-Spirale"],
    befund: ["Beckenübersicht, kleines T-förmiges Implantat in der Mittellinie", "Lage passt zum Uterus"],
    merke: "Findet man die Spirale im Ultraschall nicht, zeigt die Röntgenaufnahme des Bauchs, ob sie noch im Körper ist.",
    dd: "Kupferspirale (deutlich dichter), Fremdkörper im Darm, Tubenclips",
    mehr: "Die Hormonspirale gibt Levonorgestrel ab. Es verdickt den Zervixschleim und macht das Endometrium dünn. Die Blutungen werden schwächer oder bleiben weg, deshalb hilft sie auch bei Hypermenorrhö und Adenomyose. Bariumsulfat im Kunststoff macht sie im Röntgen sichtbar. Je nach Modell liegt sie 3 bis 8 Jahre. Nicht geeignet bei hormonabhängigem Brustkrebs."
  },
  {
    id: "ilizarov", fach: "Geräte & Instrumente", loesung: "Ilizarov-Ringfixateur",
    auch: ["Ilizarov", "Ringfixateur", "Ilizarov-Fixateur", "Fixateur externe", "Ilizarov-Apparat"],
    befund: ["Mehrere Metallringe um den Unterschenkel, durch Stangen verbunden", "Dünne, gespannte Drähte durch den Knochen"],
    merke: "Kallusdistraktion: etwa 1 mm am Tag, in vier Schritten zu 0,25 mm.",
    dd: "Unilateraler Fixateur externe, Taylor Spatial Frame, Orthese",
    mehr: "Der sowjetische Chirurg Gawriil Ilisarow entdeckte, dass langsamer Zug neuen Knochen wachsen lässt. So behandelt man Beinlängendifferenzen, Defekte nach Infekt, Pseudarthrosen, Fehlstellungen und komplexe Tibiafrakturen. Das Bein darf früh belastet werden. Die häufigste Komplikation sind Infekte an den Drähten, daher tägliche Pflege. Zu schnelle Distraktion schädigt Nerven, zu langsame lässt den Kallus durchbauen."
  },
  {
    id: "wendl-tubus", fach: "Geräte & Instrumente", loesung: "Wendl-Tubus (Nasopharyngealtubus)",
    auch: ["Wendl-Tubus", "Wendl", "Nasopharyngealtubus", "Nasopharyngeal-Tubus", "Nasentubus"],
    nicht: ["Guedel", "Larynx"],
    befund: ["Weicher, leicht gebogener Gummischlauch", "Trichterförmiges Ende, abgeschrägte Spitze"],
    merke: "Wendl geht auch bei erhaltenem Würgereiz. Guedel nur bei tief Bewusstlosen.",
    dd: "Guedel-Tubus (starr, oral), nasaler Endotrachealtubus, Magensonde",
    mehr: "Der Tubus hält den Weg hinter dem weichen Gaumen frei, wenn die Zunge zurückfällt. Länge abschätzen von der Nasenspitze bis zum Ohrläppchen. Mit Gleitmittel gerade nach hinten entlang des Nasenbodens einführen, nicht nach oben. Vorsicht bei Verdacht auf Schädelbasisfraktur mit Brillenhämatom oder Liquorfluss und bei Gerinnungsstörung. Häufigste Komplikation ist Nasenbluten."
  },
  {
    id: "tips", fach: "Geräte & Instrumente", loesung: "TIPS (transjugulärer intrahepatischer portosystemischer Shunt)",
    auch: ["TIPS", "TIPSS", "Transjugulärer intrahepatischer portosystemischer Shunt", "Portosystemischer Shunt"],
    befund: ["Katheter von oben durch die Lebervene", "Kontrastmittel füllt die Pfortader, Draht durch das Lebergewebe"],
    merke: "TIPS senkt den Pfortaderdruck, aber Ammoniak umgeht die Leber: Enzephalopathie.",
    dd: "Portografie, transjuguläre Leberbiopsie, ERCP",
    mehr: "Über die V. jugularis geht es in eine Lebervene, von dort durch die Leber in einen Pfortaderast. Ein beschichteter Stent hält die Verbindung offen. Gründe sind Varizenblutungen, die nicht zu stoppen sind oder ein hohes Rückfallrisiko haben, therapierefraktärer Aszites und Budd-Chiari-Syndrom. Gegen einen TIPS sprechen Herzinsuffizienz, pulmonale Hypertonie, schwere Enzephalopathie und stark erhöhtes Bilirubin."
  },
  {
    id: "applanationstonometrie", fach: "Geräte & Instrumente", loesung: "Applanationstonometrie nach Goldmann",
    auch: ["Applanationstonometrie", "Goldmann-Tonometrie", "Tonometrie", "Augeninnendruckmessung", "Augendruckmessung", "Goldmann"],
    befund: ["Blick durch die Spaltlampe mit Blaufilter", "Zwei grün leuchtende, gegeneinander versetzte Halbkreise"],
    merke: "Abgelesen wird, wenn sich die Innenkanten der beiden Halbkreise gerade berühren.",
    dd: "Fluoreszeinfärbung bei Erosio corneae, Non-Contact-Tonometrie",
    mehr: "Ein kleiner Messkörper drückt die betäubte, mit Fluoreszein gefärbte Hornhaut auf einem Kreis von 3,06 mm Durchmesser platt. Die nötige Kraft ergibt den Augendruck, normal sind 10 bis 21 mmHg. Eine dicke Hornhaut täuscht zu hohe Werte vor, eine dünne (auch nach Laser-Operation) zu niedrige. Beim Glaukom zählt nicht nur der Druck, viele Patienten haben Normaldruckglaukome."
  },
  {
    id: "lvad-roentgen", fach: "Geräte & Instrumente", loesung: "LVAD (linksventrikuläres Unterstützungssystem) im Röntgenbild",
    auch: ["LVAD", "Kunstherz", "Linksherzunterstützungssystem", "Ventricular Assist Device", "VAD", "Herzunterstützungssystem"],
    befund: ["Metalldichte Pumpe an der Herzspitze", "Zusätzlich ICD-Aggregat links oben mit Elektroden"],
    merke: "Unter kontinuierlichem LVAD-Fluss fehlt oft der Puls. Blutdruck mit Doppler messen.",
    dd: "ICD allein, Schrittmacher, Herzklappenersatz",
    mehr: "Die Pumpe saugt Blut aus der linken Herzspitze und drückt es in die Aorta ascendens. Ein Kabel durch die Bauchhaut verbindet sie mit Steuergerät und Akkus. Man nutzt sie zur Überbrückung bis zur Transplantation oder dauerhaft. Marcumar ist nötig. Probleme sind Pumpenthrombose, Schlaganfall, Darmblutungen, Infekte am Kabel und Rechtsherzversagen. Im Notfall zuerst hören, ob die Pumpe summt, dann Akkus und Kabel prüfen."
  },
  {
    id: "guedel-tubus", fach: "Geräte & Instrumente", loesung: "Guedel-Tubus (Oropharyngealtubus)",
    auch: ["Guedel-Tubus", "Guedel", "Güdel-Tubus", "Oropharyngealtubus", "Mundtubus"],
    nicht: ["Wendl", "naso", "Larynx"],
    befund: ["Kurze, S-förmig gebogene Kunststofftuben", "Farbiger Beißblock kennzeichnet die Größe"],
    merke: "Größe: vom Mundwinkel bis zum Ohrläppchen. Ein zu langer Tubus drückt die Epiglottis zu.",
    dd: "Wendl-Tubus (weich, nasal), Larynxmaske",
    mehr: "Der Tubus hält beim Bewusstlosen die Zunge von der Rachenwand weg und erleichtert die Maskenbeatmung. Beim Erwachsenen mit der Krümmung nach oben einführen und im Rachen um 180 Grad drehen, bei Kindern direkt mit Spatel. Wer noch würgt, bekommt keinen Guedel: Erbrechen und Laryngospasmus drohen. Vor Aspiration schützt er nicht. Arthur Guedel beschrieb auch die Stadien der Äthernarkose."
  },
  {
    id: "kapselendoskopie", fach: "Geräte & Instrumente", loesung: "Kapselendoskopie",
    auch: ["Kapselendoskopie", "Videokapsel", "Endoskopiekapsel", "Kapsel", "Kapselendoskop"],
    befund: ["Etwa 2,5 cm lange Kapsel mit durchsichtiger Kuppel", "Linse und Leuchtdioden hinter der Kuppel"],
    merke: "Wichtigster Einsatz: Blutung ohne Befund in Gastroskopie und Koloskopie, also aus dem Dünndarm.",
    dd: "Medikamentenkapsel, Bravo-Kapsel zur pH-Messung, Bodypack",
    mehr: "Die geschluckte Kapsel funkt über etwa 8 bis 12 Stunden zehntausende Bilder an einen Rekorder. Sie zeigt Angiodysplasien, Crohn-Herde und Tumoren im Dünndarm, kann aber weder Proben nehmen noch behandeln. Dafür folgt die Ballonenteroskopie. Bei Verdacht auf eine Engstelle erst eine auflösbare Testkapsel geben, sonst droht ein Ileus. Bis zum Abgang der Kapsel kein MRT."
  },
  {
    id: "portkatheter", fach: "Geräte & Instrumente", loesung: "Portkatheter",
    auch: ["Portkatheter", "Port", "Port-a-Cath", "Portsystem", "Venenport"],
    befund: ["Rundliche Vorwölbung unter der Haut unterhalb des Schlüsselbeins", "Kleine Operationsnarbe"],
    merke: "Einen Port nur mit einer Huber-Nadel anstechen. Normale Kanülen stanzen Löcher in die Membran.",
    dd: "Herzschrittmacher (größer, flach), Lipom, Lymphknoten",
    mehr: "Der Katheter liegt in der V. subclavia oder jugularis, die Spitze vor dem rechten Vorhof. So lassen sich Chemotherapie und parenterale Ernährung über Monate geben, ohne Armvenen zu schädigen. Immer steril arbeiten und danach spülen. Fieber oder Schüttelfrost nach dem Spülen spricht für eine Portinfektion: Blutkulturen aus Port und Armvene abnehmen. Weitere Probleme sind Thrombose und Paravasat."
  },
  {
    id: "portkatheter-roentgen", fach: "Geräte & Instrumente", loesung: "Portkatheter im Röntgenbild",
    auch: ["Portkatheter", "Port", "Port-a-Cath", "Portsystem", "Venenport"],
    befund: ["Runde, dichte Kammer über dem rechten Oberfeld", "Dünner Katheter in Richtung obere Hohlvene"],
    merke: "Die Spitze soll am Übergang der oberen Hohlvene zum rechten Vorhof liegen, etwa in Höhe der Carina oder knapp darunter.",
    dd: "Schrittmacher (Elektrode bis ins Herz), EKG-Elektrode auf der Haut, ZVK",
    mehr: "Nach der Anlage schließt man mit Röntgen oder Durchleuchtung einen Pneumothorax aus und prüft die Lage. Der Katheter kann zwischen Schlüsselbein und erster Rippe eingeklemmt werden und brechen (Pinch-off-Syndrom), ein Stück wandert dann ins Herz oder in die Lunge. Lässt sich der Port spülen, aber kein Blut gewinnen, steckt oft ein Fibrinschlauch an der Spitze dahinter."
  },
  {
    id: "da-vinci", fach: "Geräte & Instrumente", loesung: "OP-Roboter (Da Vinci)",
    auch: ["Da Vinci", "OP-Roboter", "Operationsroboter", "Da-Vinci-Roboter", "Roboterassistierte Chirurgie", "Operationssystem Da Vinci"],
    befund: ["Mehrarmiger Turm neben dem Operationstisch", "Arme für Kamera und Instrumente"],
    merke: "Der Roboter operiert nicht selbst. Er überträgt die Handbewegungen des Operateurs an der Konsole.",
    dd: "Bestrahlungsgerät, C-Bogen, Navigationsgerät",
    mehr: "Vorteile sind räumliche Sicht, Instrumente mit mehr Bewegungsfreiheit als ein Handgelenk und Filterung des Zitterns. Es fehlt das Tastgefühl, die Kosten sind hoch. Am häufigsten nutzt man das System bei der radikalen Prostatektomie, dazu bei Nierenteilresektion, Rektumchirurgie und in der Gynäkologie. Ob die Ergebnisse besser sind als bei guter Laparoskopie, ist für viele Eingriffe offen."
  },
  {
    id: "pinard-hoerrohr", fach: "Geräte & Instrumente", loesung: "Pinard-Hörrohr",
    auch: ["Pinard-Hörrohr", "Pinard", "Pinard-Rohr", "Geburtshilfliches Stethoskop", "Hörrohr", "Hebammenhörrohr"],
    befund: ["Kurzes, trichterförmiges Rohr aus Holz", "Breite, flache Ohrplatte am anderen Ende"],
    merke: "Normale fetale Herzfrequenz: 110 bis 160 Schläge pro Minute.",
    dd: "Monaurales Stethoskop nach Laennec (Zylinder), Ohrtrichter",
    mehr: "Hebammen hören damit ab etwa der 18. bis 20. Woche die Herztöne des Kindes, am besten über dem Rücken. Das Ohr liegt auf der Platte, das Rohr wird ohne Hand gehalten. Den mütterlichen Puls gleichzeitig tasten, sonst verwechselt man die Aorta mit dem Kind. Adolphe Pinard stellte das Gerät 1895 vor. Heute nutzt man meist Doppler und CTG, das Rohr braucht aber keinen Strom."
  },
  {
    id: "larynxtubus", fach: "Geräte & Instrumente", loesung: "Larynxtubus",
    auch: ["Larynxtubus", "Larynx-Tubus", "Kehlkopftubus", "LTS"],
    nicht: ["Maske", "Guedel", "Wendl"],
    befund: ["Modell der Atemwege mit eingeführtem Tubus", "Zwei Ballons, einer im Rachen, einer in der Speiseröhre"],
    merke: "Zwei Ballons, dazwischen die Öffnungen vor dem Kehlkopf. Die Farbe des Konnektors zeigt die Größe.",
    dd: "Larynxmaske (ovale Maske), Endotrachealtubus, Combitubus",
    mehr: "Der Larynxtubus wird blind bis zur Zahnmarkierung eingeführt und gehört im deutschen Rettungsdienst zu den Alternativen zur Intubation, vor allem bei der Reanimation. Größe 3 (gelb) bis 155 cm, Größe 4 (rot) bis 180 cm, Größe 5 (violett) darüber. Bei zu viel Luft im Cuff schwillt die Zunge an, deshalb Druck messen (höchstens 60 cmH2O). Kapnographie ist Pflicht. Modelle mit Drainagekanal erlauben eine Magensonde."
  },
  {
    id: "reflexhammer", fach: "Geräte & Instrumente", loesung: "Reflexhammer",
    auch: ["Reflexhammer", "Perkussionshammer", "Taylor-Hammer", "Muskeleigenreflexe"],
    befund: ["Metallgriff mit dreieckigem Gummikopf", "Spitz zulaufendes Griffende"],
    merke: "Bizeps C5/C6, Trizeps C7, Patellarsehne L3/L4, Achillessehne S1.",
    dd: "Gipshammer, chirurgischer Hammer",
    mehr: "Das Bild zeigt die Form nach Taylor, die wie ein Tomahawk aussieht. In Deutschland sind Modelle nach Trömner, Berliner und Queen Square verbreitet. Immer im Seitenvergleich prüfen und bei schwachen Reflexen bahnen (Jendrassik-Handgriff). Gesteigerte Reflexe mit verbreiterter Zone sprechen für eine Schädigung des ersten Motoneurons, abgeschwächte für Nerv, Wurzel oder Muskel. Mit dem spitzen Griff löst man den Babinski-Reflex aus."
  },
  {
    id: "otoskop", fach: "Geräte & Instrumente", loesung: "Otoskop",
    auch: ["Otoskop", "Ohrspiegel", "Auriskop", "Ohrenspiegel"],
    befund: ["Batteriegriff mit abgewinkeltem Kopf", "Kegelförmiger Trichter und Lupe"],
    merke: "Ohrmuschel nach hinten oben ziehen, beim Kleinkind nach hinten unten.",
    dd: "Ophthalmoskop (kein Trichter), Dermatoskop",
    mehr: "Normal ist ein perlgraues, durchscheinendes Trommelfell mit Lichtreflex vorn unten. Rot und vorgewölbt spricht für akute Otitis media, bernsteinfarben oder mit Luftblasen für einen Paukenerguss, eingezogen für eine Belüftungsstörung. Die Hand am Kopf abstützen, damit eine plötzliche Bewegung nicht verletzt. Zuerst das gesunde Ohr ansehen. Ohrenschmalz verdeckt oft die Sicht."
  },
  {
    id: "butterfly-kanuele", fach: "Geräte & Instrumente", loesung: "Butterfly-Kanüle (Flügelkanüle)",
    auch: ["Butterfly", "Flügelkanüle", "Butterfly-Kanüle", "Schmetterlingskanüle", "Venenpunktionsbesteck"],
    befund: ["Kurze Stahlnadel mit zwei Plastikflügeln", "Dünner Schlauch mit Anschluss"],
    merke: "Beim Butterfly zuerst ein Röhrchen verwerfen, bevor das Citratröhrchen kommt. Sonst stimmt das Mischungsverhältnis nicht.",
    dd: "Venenverweilkanüle (Kunststoff bleibt liegen), Huber-Nadel, Lanzette",
    mehr: "Die Flügel machen die Führung in dünnen Venen leichter, etwa bei Kindern, am Handrücken oder am Fuß. Zum Liegenlassen taugt die Stahlnadel kaum, weil sie die Vene durchsticht. Reihenfolge der Röhrchen: Blutkultur, Citrat, Serum, Heparin, EDTA, Fluorid. Zu langer Stau und starker Sog lassen das Kalium durch Hämolyse falsch hoch erscheinen."
  },
  {
    id: "knochenmarkstanze", fach: "Geräte & Instrumente", loesung: "Knochenmarkstanze (Jamshidi-Nadel)",
    auch: ["Knochenmarkstanze", "Jamshidi-Nadel", "Jamshidi", "Knochenmarkpunktion", "Knochenmarkbiopsienadel", "Beckenkammstanze", "Knochenmarkpunktionsnadel"],
    befund: ["Kräftige Hohlnadel mit breitem T-förmigem Griff", "Mandrin mit Kappe"],
    merke: "Punktiert wird die Spina iliaca posterior superior, nicht das Sternum (dort nur Aspiration, Gefahr für Herz und große Gefäße).",
    dd: "Intraossärer Zugang, Leberbiopsienadel, Trokar",
    mehr: "Die Aspiration liefert Zellen für Ausstrich, Zytogenetik und Durchflusszytometrie, die Stanze zeigt Aufbau, Fibrose und Zellgehalt. Gründe sind unklare Zytopenien, Leukämie, Myelom, Lymphom und Fieber unklarer Ursache. Kommt kein Material (Punctio sicca), an Myelofibrose, Haarzellleukämie oder dicht gepacktes Mark denken. Hauptrisiko ist die Blutung, eine niedrige Thrombozytenzahl allein verbietet die Punktion nicht."
  },
  {
    id: "peak-flow-meter", fach: "Geräte & Instrumente", loesung: "Peak-Flow-Meter",
    auch: ["Peak-Flow-Meter", "Peakflowmeter", "Peak Flow", "Peak-Flow", "PEF-Messgerät"],
    befund: ["Weißes Rohr mit Mundstück", "Skala mit verschiebbarem Zeiger"],
    merke: "Ampel beim Asthma: grün ab 80 % des persönlichen Bestwerts, gelb 50 bis 80 %, rot unter 50 %.",
    dd: "Dosieraerosol, Atemtrainer, Spirometer",
    mehr: "Das Gerät misst die größte Ausatemgeschwindigkeit. Gemessen wird im Stehen, der beste von drei Versuchen zählt. Schwanken die Werte im Tagesverlauf um mehr als etwa 10 bis 20 %, spricht das für Asthma. Im Anfall gilt ein Wert unter 50 % des Bestwerts als schwer. Er hängt von der Mitarbeit ab und ersetzt die Spirometrie nicht. Bei COPD hilft er wenig."
  },
  {
    id: "dialysegeraet", fach: "Geräte & Instrumente", loesung: "Dialysegerät (Hämodialyse)",
    auch: ["Dialysegerät", "Hämodialyse", "Dialyse", "Dialysemaschine", "Künstliche Niere", "Hämodialysegerät"],
    befund: ["Standgerät mit Bildschirm, Blutpumpe und Schläuchen", "Behandlungsliege daneben"],
    merke: "Notfall-Dialyse, AEIOU: Azidose, Elektrolyte (Kalium), Intoxikation, Overload, Urämie.",
    dd: "Beatmungsgerät, ECMO, Infusionsturm",
    mehr: "Im Dialysator wandern Harnstoff, Kreatinin und Kalium durch eine Membran in das Dialysat, Wasser wird durch Druck entzogen. Üblich sind dreimal pro Woche 4 bis 5 Stunden. Bester Zugang ist die arteriovenöse Fistel am Unterarm, an diesem Arm weder Blut abnehmen noch Blutdruck messen. Häufig sind Blutdruckabfall und Krämpfe. Zu schnelle Senkung des Harnstoffs verursacht ein Dysäquilibriumsyndrom. Dialysierbar sind zum Beispiel Lithium, Methanol, Ethylenglykol und Salicylate."
  },
  {
    id: "knie-tep", fach: "Geräte & Instrumente", loesung: "Knie-TEP",
    auch: ["Knie-TEP", "Knietotalendoprothese", "Knieprothese", "Künstliches Kniegelenk", "Totalendoprothese des Knies", "Knieendoprothese"],
    befund: ["Metallschild am Femur, Metallplatte mit Kiel in der Tibia", "Dunkler Spalt dazwischen ist das Polyethylen"],
    merke: "Der helle Spalt im Röntgen ist kein leerer Gelenkspalt, sondern das strahlendurchlässige Inlay.",
    dd: "Schlittenprothese (nur ein Kompartiment), Umstellungsosteotomie mit Platte",
    mehr: "Hauptgrund ist die fortgeschrittene Gonarthrose mit Schmerzen trotz mindestens 3 bis 6 Monaten konservativer Therapie. Hier steht das Implantat seitlich etwas über, das kann Weichteile reizen. Nach der Operation zählen frühe Bewegung und Thromboseprophylaxe (11 bis 14 Tage). Etwa jeder Fünfte ist nicht ganz zufrieden. Bei neuen Schmerzen an Infekt, Lockerung und Instabilität denken."
  },
  {
    id: "marknagel", fach: "Geräte & Instrumente", loesung: "Marknagelosteosynthese der Tibia",
    auch: ["Marknagel", "Tibiamarknagel", "Marknagelosteosynthese", "Verriegelungsnagel", "Intramedullärer Nagel", "Unterschenkelnagel"],
    befund: ["Langer Metallnagel in der Markhöhle der Tibia mit Querschrauben", "Zusätzlich Platte an der distalen Fibula"],
    merke: "Starke Schmerzen bei passiver Dehnung der Zehen nach Unterschenkelbruch: Kompartmentsyndrom, sofort spalten.",
    dd: "Plattenosteosynthese, Fixateur externe, Prothesenschaft",
    mehr: "Der Nagel schient von innen und verteilt die Last, deshalb ist frühe Belastung möglich. Die Schrauben verhindern Drehung und Verkürzung. Er ist Standard bei Schaftfrakturen von Tibia und Femur. Pulse sind beim Kompartmentsyndrom oft noch tastbar, das beruhigt also nicht. Weitere Komplikationen sind vorderer Knieschmerz, Fettembolie, Infekt und Pseudarthrose. Gerhard Küntscher führte die Technik 1940 vor."
  },
  {
    id: "schrittmacher-roentgen", fach: "Geräte & Instrumente", loesung: "Einkammerschrittmacher im Röntgenbild",
    auch: ["Herzschrittmacher", "Schrittmacher", "Einkammerschrittmacher", "VVI-Schrittmacher", "Pacemaker"],
    befund: ["Aggregat rechts pektoral", "Eine Elektrode mit Spitze im rechten Ventrikel"],
    merke: "Eine Elektrode in der Kammer: VVI. Zwei Elektroden, Vorhof und Kammer: DDD.",
    dd: "ICD (dicke Schockwendel), Portkatheter, CRT-System (dritte Elektrode im Koronarsinus)",
    mehr: "Ein VVI-System passt gut bei dauerhaftem Vorhofflimmern mit langsamer Kammerfrequenz. Bei erhaltenem Sinusrhythmus stimuliert man besser mit zwei Elektroden, sonst droht ein Schrittmachersyndrom, wenn die Vorhöfe gegen geschlossene Klappen pumpen. Im EKG folgt auf den Spike ein breiter Komplex wie beim Linksschenkelblock. Auf der Aufnahme sucht man nach Pneumothorax, verrutschter Sonde und Kabelbruch."
  },
  {
    id: "mechanische-herzklappe", fach: "Geräte & Instrumente", loesung: "Mechanische Herzklappen",
    auch: ["Mechanische Herzklappe", "Künstliche Herzklappe", "Herzklappenprothese", "Kunstklappe", "Herzklappen", "Mechanische Herzklappen"],
    befund: ["Sammlung runder Prothesen mit weißem Nahtring", "Kippscheiben, Doppelflügel und Käfigmodelle"],
    merke: "Mechanische Klappe heißt lebenslang Marcumar. DOAK sind verboten.",
    dd: "Bioprothese (Gewebesegel, kein Klick), Annuloplastiering",
    mehr: "Mechanische Klappen halten Jahrzehnte und klicken hörbar, brauchen aber Vitamin-K-Antagonisten, bei Aorta meist INR 2,5, bei Mitralis etwa 3. Bioprothesen kommen ohne Dauergerinnungshemmung aus, verschleißen aber nach 10 bis 20 Jahren. Daher mechanisch eher bei Jüngeren. Fehlt der Klick oder tritt plötzlich Atemnot auf, an Klappenthrombose denken. Vor Zahneingriffen Endokarditisprophylaxe."
  },
  {
    id: "tavi-roentgen", fach: "Geräte & Instrumente", loesung: "TAVI (kathetergestützter Aortenklappenersatz)",
    auch: ["TAVI", "TAVR", "Kathetergestützter Aortenklappenersatz", "Aortenklappenersatz", "Transkatheter-Aortenklappe"],
    befund: ["Zartes Metallgitter in Projektion auf die Aortenklappe", "Verkalkte, sklerosierte Aorta"],
    merke: "Klassische Trias der Aortenstenose: Angina, Synkope, Dyspnoe.",
    dd: "Mechanische Klappe (dichter Ring), Koronarstent, Sternalcerclagen (fehlen hier)",
    mehr: "Die gefaltete Bioprothese kommt meist über die A. femoralis und wird in der verkalkten Klappe aufgedehnt. Eine Sternotomie ist nicht nötig, deshalb fehlen Drahtcerclagen. TAVI wählt man vor allem bei Älteren und bei hohem Operationsrisiko, bei Jüngeren eher die offene Operation. Typische Komplikationen sind AV-Block mit Schrittmacherbedarf, Schlaganfall, Leck neben der Klappe und Gefäßverletzung."
  },
  {
    id: "kavafilter", fach: "Geräte & Instrumente", loesung: "Vena-cava-Filter",
    auch: ["Vena-cava-Filter", "Kavafilter", "Cavafilter", "Cavaschirm", "Vena-cava-Schirm", "Kavaschirm", "Cava-Filter"],
    befund: ["Bauchübersicht mit schirmartigem Drahtgestell rechts neben der Wirbelsäule", "Lage in Höhe der oberen Lendenwirbel"],
    merke: "Filter nur, wenn bei frischer Thrombose eine Antikoagulation nicht geht oder trotz Therapie Embolien auftreten.",
    dd: "Aortenstent, Ureterschiene, Embolisationsspiralen",
    mehr: "Der Filter liegt unterhalb der Nierenvenen und fängt Thromben aus Bein und Becken ab. Er behandelt die Thrombose selbst nicht und erhöht auf Dauer das Risiko neuer Beinvenenthrombosen. Rückholbare Modelle sollen heraus, sobald eine Antikoagulation möglich ist, das wird oft vergessen. Mögliche Schäden sind Perforation der Hohlvene, Bruch, Wandern und Verschluss der V. cava."
  },
  {
    id: "geburtszange", fach: "Geräte & Instrumente", loesung: "Geburtszange (Forzeps)",
    auch: ["Geburtszange", "Forzeps", "Forceps", "Zangengeburt", "Geburtshilfliche Zange", "Entbindungszange"],
    befund: ["Zwei gekreuzte Metalllöffel mit gebogenen Griffen", "Löffel passend zur Kopfform gewölbt"],
    merke: "Voraussetzungen: Muttermund vollständig, Blase gesprungen, Kopf tief genug, Einstellung bekannt.",
    dd: "Kornzange, Bauchspatel, Extraktionszange beim Zahnarzt",
    mehr: "Zu sehen ist der Nachbau einer Zange der Familie Chamberlen. Sie hielt ihre Erfindung im 17. Jahrhundert über Generationen geheim. Gründe für eine vaginal-operative Geburt sind Geburtsstillstand in der Austreibungsphase, drohende Hypoxie des Kindes und Erschöpfung der Mutter. Heute nutzt man meist die Saugglocke. Die Zange schadet eher der Mutter (Dammriss Grad III und IV), die Glocke eher dem Kind (Kephalhämatom)."
  },
  {
    id: "cusco-spekulum", fach: "Geräte & Instrumente", loesung: "Cusco-Spekulum",
    auch: ["Cusco-Spekulum", "Cusco", "Spekulum", "Vaginalspekulum", "Entenschnabelspekulum", "Scheidenspekulum"],
    befund: ["Zweiblättriges Metallinstrument, das sich wie ein Schnabel öffnet", "Feststellschraube am Griff"],
    merke: "Mit Cusco bleibt eine Hand frei. Kristeller besteht aus zwei getrennten Blättern und braucht zwei Hände.",
    dd: "Kristeller-Spekula, Nasenspekulum, Rektoskop",
    mehr: "Mit dem Spekulum beurteilt man Scheide und Portio und nimmt Abstriche. Seit 2020 gilt in Deutschland: Frauen von 20 bis 34 Jahren jährlicher Pap-Abstrich, ab 35 alle drei Jahre Pap plus HPV-Test. Anwärmen, mit Wasser oder Gleitgel einführen und erst in der Tiefe öffnen. Am Ende langsam im halb geöffneten Zustand zurückziehen, damit keine Schleimhaut eingeklemmt wird."
  },
  {
    id: "verhuetungsstaebchen", fach: "Geräte & Instrumente", loesung: "Verhütungsstäbchen (Etonogestrel-Implantat)",
    auch: ["Verhütungsstäbchen", "Hormonstäbchen", "Implanon", "Hormonimplantat", "Etonogestrel-Implantat", "Kontrazeptives Implantat"],
    befund: ["Biegsames, etwa 4 cm langes Kunststoffstäbchen", "Dicke wie ein Streichholz"],
    merke: "Mit einem Pearl-Index um 0,1 oder darunter ist es das sicherste reversible Verhütungsmittel.",
    dd: "Hormonspirale, Kathetersegment, Fadenrest",
    mehr: "Das Stäbchen liegt an der Innenseite des Oberarms unter der Haut und gibt drei Jahre lang Etonogestrel ab. Es unterdrückt den Eisprung und verdickt den Zervixschleim. Häufigster Grund für die Entfernung sind unregelmäßige Blutungen. Es enthält kein Östrogen und passt daher auch bei erhöhtem Thromboserisiko eher als die Pille. Enzyminduktoren wie Rifampicin oder Carbamazepin schwächen die Wirkung."
  },
  {
    id: "dermatoskop", fach: "Geräte & Instrumente", loesung: "Dermatoskop",
    auch: ["Dermatoskop", "Auflichtmikroskop", "Dermoskop", "Auflichtmikroskopie"],
    befund: ["Handgerät mit Batteriegriff und beleuchtetem Linsenkopf", "Flache Kontaktscheibe"],
    merke: "ABCDE: Asymmetrie, Begrenzung, Colour, Durchmesser, Evolution.",
    dd: "Otoskop (Trichter), Ophthalmoskop",
    mehr: "Die Lupe vergrößert etwa zehnfach. Öl oder polarisiertes Licht nimmt die Spiegelung der Hornschicht, sodass man Strukturen bis in die obere Dermis sieht. Ein regelmäßiges Pigmentnetz spricht für einen gutartigen Nävus. Verdächtig sind unregelmäßiges Netz, blau-weißer Schleier, Streifen am Rand und atypische Gefäße. Baumartige Gefäße passen zum Basaliom, Hornperlen zur seborrhoischen Keratose."
  },
  {
    id: "mikrotom", fach: "Geräte & Instrumente", loesung: "Mikrotom",
    auch: ["Mikrotom", "Rotationsmikrotom", "Schnittgerät für Histologie", "Kryostat", "Gewebeschneider"],
    befund: ["Tischgerät mit Handrädern und eingespannter Klinge", "Halterung für den Paraffinblock"],
    merke: "Paraffinschnitt: 2 bis 5 µm. Schnellschnitt am Kryostat: gefroren, Ergebnis in etwa 10 bis 20 Minuten.",
    dd: "Zentrifuge, Einbettstation, Färbeautomat",
    mehr: "Gewebe wird in Formalin fixiert, entwässert, in Paraffin eingebettet und dann in feine Scheiben geschnitten. Diese streckt man im Wasserbad, zieht sie auf Objektträger und färbt sie, meist mit Hämatoxylin und Eosin. Beim Schnellschnitt während der Operation friert man die Probe ein. Das geht schnell, ist aber weniger genau, vor allem bei fettreichem Gewebe. Für Elektronenmikroskopie braucht man das Ultramikrotom."
  },
  {
    id: "pulsoxymeter", fach: "Geräte & Instrumente", loesung: "Pulsoxymeter",
    auch: ["Pulsoxymeter", "Pulsoximeter", "Pulsoxymetrie", "Sauerstoffsättigung", "SpO2-Messung", "Sättigungsmesser"],
    befund: ["Fingerclip mit Digitalanzeige"],
    merke: "Bei Kohlenmonoxid zeigt das Gerät falsch normale Werte, bei Methämoglobin pendelt es um 85 %.",
    dd: "Blutzuckermessgerät, Blutdruckmessgerät am Finger",
    mehr: "Das Gerät durchleuchtet den Finger mit rotem (660 nm) und infrarotem (940 nm) Licht und wertet nur den pulsierenden Anteil aus. Nagellack, Kälte, Schock und Bewegung stören. Bei dunkler Haut überschätzt es die Sättigung eher. Es sagt nichts über CO2: Ein Patient mit Sauerstoffgabe kann bei guter Sättigung hyperkapnisch sein. Eine Sättigung von 90 % entspricht etwa einem paO2 von 60 mmHg."
  },
  {
    id: "retina-oct", fach: "Geräte & Instrumente", loesung: "Optische Kohärenztomographie der Netzhaut (OCT)",
    auch: ["OCT", "Optische Kohärenztomographie", "Optische Kohärenztomografie", "Netzhaut-OCT", "Retina-OCT"],
    befund: ["Querschnitt durch die Netzhautschichten in Falschfarben", "Flache Einsenkung in der Mitte (Fovea)"],
    merke: "OCT arbeitet mit Licht statt mit Schall und löst wenige Mikrometer auf.",
    dd: "Fluoreszenzangiografie, Ultraschall des Auges, Histologie der Retina",
    mehr: "Die OCT misst die Laufzeit von reflektiertem Infrarotlicht, ohne Kontakt und ohne Strahlung. Sie zeigt Flüssigkeit bei feuchter Makuladegeneration und diabetischem Makulaödem und steuert die Therapie mit Anti-VEGF-Spritzen. Auch Makulaforamen und epiretinale Membran sieht man gut. Beim Glaukom und bei Multipler Sklerose misst man die Dicke der Nervenfaserschicht. In der Kardiologie gibt es die OCT im Herzkatheter."
  },
  {
    id: "nabelschnurklemme", fach: "Geräte & Instrumente", loesung: "Nabelschnurklemme",
    auch: ["Nabelschnurklemme", "Nabelklemme", "Umbilikalklemme", "Nabelschnur-Klemme"],
    befund: ["Gezahnte Plastikklemme mit Scharnier und Rastverschluss"],
    merke: "Beim gesunden Neugeborenen mit dem Abnabeln mindestens eine Minute warten. Das verbessert den Eisenspeicher.",
    dd: "Wäscheklammer, Katheterklemme, Clip für Beutel",
    mehr: "Die Klemme sitzt etwa 2 bis 3 cm vom Bauch entfernt und kommt nach ein bis drei Tagen ab. Der Rest fällt nach etwa einer bis zwei Wochen ab. Vor dem Abnabeln schaut man nach zwei Arterien und einer Vene, eine einzelne Arterie kann auf Fehlbildungen an Niere und Herz hinweisen. Aus der Nabelarterie bestimmt man den pH, normal über 7,20. Fällt der Rest erst nach mehr als vier Wochen ab, an einen Leukozytenadhäsionsdefekt denken."
  },

  // ---------------------------------------------------------- Medizingeschichte
  {
    id: "schweitzer", fach: "Medizingeschichte", loesung: "Albert Schweitzer",
    auch: ["Albert Schweitzer", "Schweitzer"],
    befund: ["Älterer Mann mit weißem, ungekämmtem Haar", "Buschiger, weißer Schnurrbart"],
    merke: "Urwaldarzt in Lambaréné (Gabun), Friedensnobelpreis 1952. Leitgedanke: Ehrfurcht vor dem Leben.",
    dd: "Albert Einstein, Mark Twain",
    mehr: "Schweitzer (1875 bis 1965) kam aus dem Elsass, war schon Theologe, Philosoph und Organist, als er mit 30 Jahren Medizin zu studieren begann. 1913 gründete er in Lambaréné ein Krankenhaus und behandelte dort Lepra, Schlafkrankheit und Ruhr. Er warnte öffentlich vor Atomwaffentests. Heute sieht man auch seine paternalistische Haltung gegenüber den Menschen in Afrika kritisch."
  },
  {
    id: "fleming", fach: "Medizingeschichte", loesung: "Alexander Fleming",
    auch: ["Alexander Fleming", "Fleming"],
    befund: ["Mann im weißen Kittel mit Fliege am Labortisch", "Petrischale in der Hand"],
    merke: "1928 entdeckt Fleming das Penicillin. Florey und Chain machen daraus ab 1939 ein Medikament. Nobelpreis für alle drei 1945.",
    dd: "Howard Florey, Ernst Chain, Gerhard Domagk",
    mehr: "Der schottische Bakteriologe bemerkte, dass rund um den Schimmel Penicillium notatum auf einer Platte keine Staphylokokken wuchsen. Schon 1922 hatte er das Lysozym gefunden. In seiner Nobelpreisrede warnte er vor Resistenzen durch zu niedrige Dosen. Penicillin hemmt die Quervernetzung der bakteriellen Zellwand. Vor ihm gab es ab 1935 schon die Sulfonamide."
  },
  {
    id: "alzheimer", fach: "Medizingeschichte", loesung: "Alois Alzheimer",
    auch: ["Alois Alzheimer", "Alzheimer"],
    befund: ["Mann mit Kneifer und Schnurrbart in dunklem Anzug", "Sitzt im Freien"],
    merke: "Erste Patientin war Auguste Deter, vorgestellt 1906 in Tübingen.",
    dd: "Emil Kraepelin, Franz Nissl, Arnold Pick",
    mehr: "Alzheimer (1864 bis 1915) stammte aus Marktbreit in Unterfranken. In Frankfurt traf er auf Auguste Deter, die mit 51 Jahren dement war. Nach ihrem Tod fand er in ihrem Gehirn Plaques und Fibrillenbündel. Damals arbeitete er im Labor von Emil Kraepelin in München, der die Krankheit 1910 nach ihm benannte. Plaques bestehen aus Beta-Amyloid, Fibrillen aus Tau-Protein."
  },
  {
    id: "jenner", fach: "Medizingeschichte", loesung: "Edward Jenner",
    auch: ["Edward Jenner", "Jenner"],
    befund: ["Gemälde eines Mannes am Schreibtisch, Kopf auf die Hand gestützt", "Bücher und Schriften neben ihm"],
    merke: "1796 impft Jenner den achtjährigen James Phipps mit Kuhpocken. Vaccination kommt von vacca, die Kuh.",
    dd: "Louis Pasteur, William Harvey, John Hunter",
    mehr: "Der englische Landarzt beobachtete, dass Melkerinnen nach Kuhpocken keine echten Pocken bekamen. Er übertrug Material von der Hand der Magd Sarah Nelmes auf den Jungen und setzte ihn später Pocken aus, was heute kein Ethikvotum bekäme. Vorher gab es die Variolation mit echtem Pockenmaterial, die oft tödlich endete. 1980 erklärte die WHO die Pocken für ausgerottet."
  },
  {
    id: "kocher", fach: "Medizingeschichte", loesung: "Theodor Kocher",
    auch: ["Theodor Kocher", "Emil Theodor Kocher", "Kocher"],
    befund: ["Schlanker, älterer Mann mit grauem Bart und Schnurrbart", "Dunkler Anzug, sitzend"],
    merke: "Erster Chirurg mit Nobelpreis (1909), für die Schilddrüse.",
    dd: "Theodor Billroth, Robert Koch, Ferdinand Sauerbruch",
    mehr: "Der Berner Chirurg senkte die Sterblichkeit bei Schilddrüsenoperationen auf unter 1 %. Er erkannte, dass die vollständige Entfernung zu schwerer Unterfunktion führt (Cachexia strumipriva). Nach ihm heißen die Kocher-Klemme, der Kocher-Kragenschnitt, der Rippenbogenrandschnitt, das Kocher-Manöver zur Mobilisierung des Duodenums und eine Methode zur Reposition der Schulter."
  },
  {
    id: "koch", fach: "Medizingeschichte", loesung: "Robert Koch",
    auch: ["Robert Koch", "Koch"],
    befund: ["Mann mit hoher Stirn, runder Brille und kurzem Vollbart", "Heller Stehkragen mit Fliege"],
    merke: "24. März 1882: Koch stellt das Tuberkulosebakterium vor. Daran erinnert der Welttuberkulosetag.",
    dd: "Rudolf Virchow, Paul Ehrlich, Emil von Behring, Max von Pettenkofer",
    mehr: "Koch (1843 bis 1910) klärte 1876 den Zyklus des Milzbranderregers auf, 1882 fand er Mycobacterium tuberculosis und 1883/84 den Choleraerreger. Nobelpreis 1905. Die Koch-Postulate verlangen Nachweis, Anzucht, Auslösen der Krankheit und erneute Isolierung. Sein Tuberkulin versagte als Heilmittel, taugt aber zur Diagnostik. Seine Versuche mit Atoxyl in Ostafrika schädigten viele Menschen und gelten heute als kolonialmedizinisches Unrecht."
  },
  {
    id: "lister", fach: "Medizingeschichte", loesung: "Joseph Lister",
    auch: ["Joseph Lister", "Lister"],
    befund: ["Älterer Herr mit weißem Haar und Backenbart, Kinn rasiert", "Dunkler Gehrock"],
    merke: "Lister besprüht Wunden ab 1865 mit Karbolsäure: Antisepsis. Asepsis heißt, Keime gar nicht erst in die Wunde zu bringen.",
    dd: "Ignaz Semmelweis, Louis Pasteur",
    mehr: "Angeregt durch Pasteurs Arbeiten behandelte Lister in Glasgow offene Brüche mit karbolgetränkten Verbänden. Die Sterblichkeit nach Amputationen sank von etwa 45 auf 15 %. Er setzte auch resorbierbares, antiseptisches Catgut ein. Nach ihm sind die Bakteriengattung Listeria und die Mundspülung Listerine benannt. Ernst von Bergmann und Curt Schimmelbusch führten später Dampfsterilisation und Asepsis ein."
  },
  {
    id: "pasteur", fach: "Medizingeschichte", loesung: "Louis Pasteur",
    auch: ["Louis Pasteur", "Pasteur"],
    befund: ["Sitzender Mann mit kurzem, grauem Vollbart", "Hände auf dem Schoß gefaltet"],
    merke: "1885 impft Pasteur den neunjährigen Joseph Meister nach dem Biss eines tollwütigen Hundes. Er war Chemiker, kein Arzt.",
    dd: "Robert Koch, Claude Bernard, Sigmund Freud",
    mehr: "Pasteur widerlegte mit seinem Schwanenhalskolben die Urzeugung und zeigte, dass Mikroben Gärung verursachen. Das schonende Erhitzen (Pasteurisieren) hält Wein und Milch haltbar. Er entwickelte Impfstoffe gegen Geflügelcholera, Milzbrand und Tollwut. Mit Koch verband ihn eine offene Feindschaft, auch politisch nach dem Krieg von 1870/71. Pasteurella multocida, der Keim nach Katzenbissen, trägt seinen Namen."
  },
  {
    id: "curie", fach: "Medizingeschichte", loesung: "Marie Curie",
    auch: ["Marie Curie", "Curie", "Marie Sklodowska-Curie"],
    befund: ["Frau mit hochgestecktem, hellem Haar und ernstem Blick", "Dunkles Kleid"],
    merke: "Zwei Nobelpreise in zwei Fächern: Physik 1903, Chemie 1911.",
    dd: "Lise Meitner, Rosalind Franklin, Irène Joliot-Curie",
    mehr: "Die in Warschau geborene Forscherin entdeckte mit ihrem Mann Pierre 1898 Polonium und Radium und prägte das Wort Radioaktivität. Im Ersten Weltkrieg baute sie Röntgenwagen für Lazarette, die „Petites Curies“. Sie starb 1934 an aplastischer Anämie, sehr wahrscheinlich durch Strahlung. Radium-226 diente lange zur Brachytherapie. Heute nutzt man Radium-223 bei Knochenmetastasen des Prostatakarzinoms."
  },
  {
    id: "ehrlich", fach: "Medizingeschichte", loesung: "Paul Ehrlich",
    auch: ["Paul Ehrlich", "Ehrlich"],
    befund: ["Mann mit runder Brille und weißem Vollbart im Halbprofil"],
    merke: "Salvarsan (Arsphenamin, 1910) gegen Syphilis ist das erste gezielt entwickelte Chemotherapeutikum. Ehrlich nannte solche Mittel Zauberkugeln.",
    dd: "Robert Koch, Emil von Behring, Sigmund Freud",
    mehr: "Nach ihm ist der Paul-Ehrlich-Contest benannt. Ehrlich (1854 bis 1915) färbte Blutzellen und unterschied so die Leukozyten, entdeckte die Mastzellen und beschrieb die Blut-Hirn-Schranke mit. Seine Seitenkettentheorie nahm die Antikörperlehre vorweg, dafür gab es 1908 den Nobelpreis mit Metschnikow. Das Serum gegen Diphtherie machte er mit seiner Wertbestimmung erst zuverlässig. Salvarsan entstand mit Sahachiro Hata."
  },
  {
    id: "freud", fach: "Medizingeschichte", loesung: "Sigmund Freud",
    auch: ["Sigmund Freud", "Freud"],
    befund: ["Älterer Mann mit weißem Bart und strengem Blick", "Zigarre in der Hand"],
    merke: "Drei Instanzen: Es, Ich und Über-Ich.",
    dd: "Carl Gustav Jung, Alfred Adler, Paul Ehrlich",
    mehr: "Freud (1856 bis 1939) begründete in Wien die Psychoanalyse mit freier Assoziation, Traumdeutung, Übertragung und Abwehrmechanismen. Er lernte bei Charcot in Paris und forschte anfangs als Neurologe, etwa über Aphasien. 1938 floh er vor den Nationalsozialisten nach London. Die Zigarren trugen zu seinem Mundhöhlenkarzinom bei, an dem er über 30-mal operiert wurde. Viele seiner Thesen lassen sich kaum prüfen, die Psychotherapie prägte er trotzdem."
  },
  {
    id: "pawlow", fach: "Medizingeschichte", loesung: "Iwan Pawlow",
    auch: ["Iwan Pawlow", "Pawlow", "Pavlov", "Ivan Pavlov"],
    befund: ["Mann mit dichtem weißem Vollbart und schmalem Gesicht", "Dunkler Anzug"],
    merke: "Klassische Konditionierung: Ein neutraler Reiz (Glocke) löst nach Kopplung mit Futter selbst Speichelfluss aus.",
    dd: "Burrhus Skinner, Charles Darwin, Ilja Metschnikow",
    mehr: "Den Nobelpreis bekam der russische Physiologe 1904 nicht für die Konditionierung, sondern für seine Arbeit zur Verdauung. Mit einem abgetrennten Magenteil beim Hund zeigte er, dass schon Sehen und Riechen von Futter die Magensäure anregt (kephale Phase, über den Vagus). Konditionierung erklärt auch Übelkeit vor der nächsten Chemotherapie. Bei der operanten Konditionierung nach Skinner lernt man dagegen durch Folgen des Verhaltens."
  },
  {
    id: "helmholtz", fach: "Medizingeschichte", loesung: "Hermann von Helmholtz",
    auch: ["Hermann von Helmholtz", "Helmholtz"],
    befund: ["Älterer Herr mit Schnurrbart und hoher Stirn", "Stich oder Fotografie auf hellem Grund"],
    merke: "1851 stellt Helmholtz den Augenspiegel vor. Erstmals sieht man den lebenden Augenhintergrund.",
    dd: "Emil Du Bois-Reymond, Rudolf Virchow, Albrecht von Graefe",
    mehr: "Helmholtz (1821 bis 1894) war Militärarzt, Physiologe und Physiker. Er formulierte den Energieerhaltungssatz, maß als Erster die Geschwindigkeit der Nervenleitung am Froschnerv und erklärte die Akkommodation. Die Dreifarbentheorie des Sehens heißt nach Young und ihm. Seine Resonanztheorie des Hörens war ein Vorläufer der Wanderwellentheorie von Georg von Békésy."
  },
  {
    id: "behring", fach: "Medizingeschichte", loesung: "Emil von Behring",
    auch: ["Emil von Behring", "Behring", "Emil Behring"],
    befund: ["Sitzender Mann mit kurzem Vollbart und Halbglatze", "Dunkler Gehrock mit Blume am Revers"],
    merke: "Erster Nobelpreis für Medizin überhaupt: 1901 für die Serumtherapie bei Diphtherie.",
    dd: "Robert Koch, Paul Ehrlich, Kitasato Shibasaburō",
    mehr: "Behring zeigte 1890 mit Kitasato, dass Serum immunisierter Tiere gegen Diphtherie und Tetanus schützt. Damit war die passive Immunisierung gefunden, und er galt als Retter der Kinder. Später entwickelte er auch eine aktive Impfung aus Toxin und Antitoxin. In Marburg gründete er die Behringwerke. Bei Verdacht auf Rachendiphtherie gibt man das Antitoxin noch heute sofort, ohne auf die Kultur zu warten."
  },
  {
    id: "roentgen", fach: "Medizingeschichte", loesung: "Wilhelm Conrad Röntgen",
    auch: ["Wilhelm Conrad Röntgen", "Wilhelm Röntgen", "Röntgen"],
    befund: ["Mann mit dichtem, dunklem Vollbart und hochstehendem Haar"],
    merke: "8. November 1895 in Würzburg: Entdeckung der X-Strahlen. Erster Nobelpreis für Physik 1901.",
    dd: "Conrad Hahnemann, Ludwig Boltzmann, Henri Becquerel",
    mehr: "Röntgen experimentierte mit Kathodenstrahlröhren und sah in der Nähe einen beschichteten Schirm leuchten. Bekannt wurde das Bild der Hand seiner Frau Anna Bertha. Er meldete kein Patent an, damit alle die Strahlen nutzen konnten, und stiftete das Preisgeld der Universität Würzburg. Später lehrte er in München. Röntgenstrahlung entsteht als Bremsstrahlung und charakteristische Strahlung beim Abbremsen von Elektronen an der Anode."
  },
  {
    id: "banting", fach: "Medizingeschichte", loesung: "Frederick Banting",
    auch: ["Frederick Banting", "Banting", "Frederick Grant Banting"],
    befund: ["Junger Mann mit runder Brille und Seitenscheitel"],
    merke: "Toronto, Januar 1922: Leonard Thompson, 14 Jahre, bekommt als erster Mensch Insulin.",
    dd: "Charles Best, John Macleod, James Collip",
    mehr: "Der Chirurg Banting und der Student Charles Best gewannen 1921 aus dem Pankreas von Hunden einen Extrakt, der den Zucker senkte. James Collip reinigte ihn so, dass Menschen ihn vertrugen. Den Nobelpreis 1923 erhielten Banting und Macleod, Banting teilte seinen Anteil mit Best, Macleod mit Collip. Die Rechte verkauften sie für einen symbolischen Dollar. Vorher war Typ-1-Diabetes binnen Monaten tödlich. Der 14. November, sein Geburtstag, ist Weltdiabetestag."
  },
  {
    id: "semmelweis", fach: "Medizingeschichte", loesung: "Ignaz Semmelweis",
    auch: ["Ignaz Semmelweis", "Semmelweis", "Ignaz Philipp Semmelweis"],
    befund: ["Vergilbte Fotografie eines Mannes mit Halbglatze und Schnurrbart", "Jacke mit Fliege"],
    merke: "1847 in Wien: Hände waschen mit Chlorkalk senkt die Sterblichkeit am Kindbettfieber von über 10 auf etwa 2 %.",
    dd: "Joseph Lister, Louis Pasteur",
    mehr: "Semmelweis fiel auf, dass in der Abteilung der Ärzte und Studenten viel mehr Mütter starben als bei den Hebammen. Als sein Kollege Kolletschka nach einer Schnittverletzung bei einer Obduktion starb, verstand er den Zusammenhang: Ärzte trugen Leichenteilchen an den Händen. Die Fachwelt lehnte ihn ab. Er starb 1865 in einer Irrenanstalt an einer Sepsis. Haupterreger des Kindbettfiebers ist Streptococcus pyogenes."
  },
  {
    id: "nightingale", fach: "Medizingeschichte", loesung: "Florence Nightingale",
    auch: ["Florence Nightingale", "Nightingale"],
    befund: ["Junge Frau mit Mittelscheitel und Spitzenhaube", "Kleid des 19. Jahrhunderts mit Spitzenkragen"],
    merke: "Begründerin der modernen Pflege und Pionierin der medizinischen Statistik.",
    dd: "Clara Barton, Elizabeth Blackwell, Mary Seacole",
    mehr: "Im Krimkrieg leitete die „Dame mit der Lampe“ ab 1854 die Pflege im Lazarett von Scutari. Mit einem Kreisdiagramm zeigte sie, dass viel mehr Soldaten an Seuchen als an Wunden starben, und setzte bessere Hygiene durch. 1860 gründete sie in London eine Pflegeschule. Ihr Geburtstag, der 12. Mai, ist der Internationale Tag der Pflege. Das Nightingale-Zimmer bezeichnet offene Krankensäle."
  },
  {
    id: "virchow", fach: "Medizingeschichte", loesung: "Rudolf Virchow",
    auch: ["Rudolf Virchow", "Virchow"],
    befund: ["Mann mit runder Brille und grau meliertem Vollbart", "Dunkler Anzug mit Fliege"],
    merke: "Virchow-Trias der Thrombose: Endothelschaden, Stase, Hyperkoagulabilität. Omnis cellula e cellula.",
    dd: "Robert Koch, Sigmund Freud, Hermann von Helmholtz",
    mehr: "Virchow (1821 bis 1902) begründete an der Charité die Zellularpathologie, prägte Begriffe wie Leukämie, Thrombose und Embolie und beschrieb die Virchow-Drüse links supraklavikulär als Zeichen eines Magenkarzinoms. Als liberaler Politiker sorgte er für die Berliner Kanalisation und nannte Medizin eine soziale Wissenschaft. Semmelweis und der Bakteriologie stand er lange skeptisch gegenüber."
  },
  {
    id: "cajal", fach: "Medizingeschichte", loesung: "Santiago Ramón y Cajal",
    auch: ["Santiago Ramón y Cajal", "Ramón y Cajal", "Cajal"],
    befund: ["Mann mit kurzem, dunklem Vollbart und hoher Stirn", "Weißes Hemd mit schmaler Krawatte"],
    merke: "Neuronentheorie: Das Nervensystem besteht aus einzelnen Zellen, nicht aus einem verschmolzenen Netz.",
    dd: "Camillo Golgi, Charles Sherrington, Louis Pasteur",
    mehr: "Der Spanier verbesserte die Silberfärbung seines Rivalen Golgi und zeichnete Purkinje-Zellen, Pyramidenzellen und Wachstumskegel mit erstaunlicher Genauigkeit. 1906 teilten sich beide den Nobelpreis, obwohl Golgi weiter an ein zusammenhängendes Netz glaubte. Nach Cajal heißen die Schrittmacherzellen des Darms, aus deren Reihe die GIST-Tumoren (KIT-positiv) entstehen."
  },
  {
    id: "cushing", fach: "Medizingeschichte", loesung: "Harvey Cushing",
    auch: ["Harvey Cushing", "Cushing", "Harvey Williams Cushing"],
    befund: ["Hagerer, älterer Mann im hellen Anzug vor einem Bücherregal", "Hände im Schoß gefaltet"],
    merke: "Cushing-Reflex bei Hirndruck: Blutdruck steigt, Puls sinkt, Atmung wird unregelmäßig.",
    dd: "Walter Dandy, William Halsted, William Osler",
    mehr: "Cushing (1869 bis 1939) gilt als Vater der Neurochirurgie. Er führte mit Bovie das Elektrokauter ein, machte die Blutdruckmessung in den USA bekannt und entwickelte ein Narkoseprotokoll. 1932 beschrieb er das basophile Hypophysenadenom mit Stammfettsucht. Morbus Cushing meint nur den ACTH-bildenden Hypophysentumor, Cushing-Syndrom jeden Kortisolüberschuss. Cushing-Ulkus: Magengeschwür bei Hirnschädigung."
  },
  {
    id: "einthoven", fach: "Medizingeschichte", loesung: "Willem Einthoven",
    auch: ["Willem Einthoven", "Einthoven"],
    befund: ["Ovales Porträt eines Mannes mit Glatze und Vollbart"],
    merke: "Einthoven-Regel: Ausschlag in I plus III ergibt II.",
    dd: "Karel Wenckebach, Augustus Waller, Emanuel Goldberger",
    mehr: "Der niederländische Physiologe baute um 1901 das Saitengalvanometer und zeichnete damit das EKG so auf, wie wir es kennen. Von ihm stammen die Bezeichnungen P, Q, R, S und T und die Ableitungen I bis III. Sein Gerät wog fast 300 kg, die Patienten hielten Hände und Fuß in Salzwasser. Nobelpreis 1924. Goldberger ergänzte aVR, aVL und aVF, Wilson die Brustwandableitungen."
  },
  {
    id: "sauerbruch", fach: "Medizingeschichte", loesung: "Ferdinand Sauerbruch",
    auch: ["Ferdinand Sauerbruch", "Sauerbruch"],
    befund: ["Mann mit runder Nickelbrille, Schnurrbart und strengem Blick", "Anzug mit Fliege"],
    merke: "Mit der Unterdruckkammer (1904) macht Sauerbruch Operationen am offenen Brustkorb möglich.",
    dd: "Theodor Billroth, Theodor Kocher, August Bier",
    mehr: "In einer Kammer mit Unterdruck, aus der nur der Kopf des Patienten ragte, fiel die Lunge beim Öffnen des Brustkorbs nicht zusammen. Später setzte sich die Intubation mit Überdruck durch. Sauerbruch entwickelte auch eine willentlich bewegte Armprothese. Er arbeitete in Zürich, München und an der Charité. Im Nationalsozialismus stützte er das Regime öffentlich und bewilligte Forschung an KZ-Häftlingen. Im Alter operierte er trotz Demenz weiter."
  },
  {
    id: "billroth", fach: "Medizingeschichte", loesung: "Theodor Billroth",
    auch: ["Theodor Billroth", "Billroth"],
    befund: ["Korpulenter Mann mit langem weißem Bart", "Sitzt auf einer Bank vor einer Hecke"],
    merke: "Billroth I: Magenrest an das Duodenum. Billroth II: Magenrest an das Jejunum, Duodenalstumpf blind verschlossen.",
    dd: "Theodor Kocher, Johannes Brahms, Bernhard von Langenbeck",
    mehr: "1881 gelang Billroth in Wien die erste erfolgreiche Magenresektion bei Krebs. Er entfernte auch als Erster einen Kehlkopf und führte ehrliche Statistiken über seine Todesfälle ein. Mit Johannes Brahms war er eng befreundet. Nach Billroth II drohen Dumping-Syndrom, Syndrom der zuführenden Schlinge, Mangel an B12 und Eisen sowie ein Karzinom im Magenstumpf nach 15 bis 20 Jahren."
  },
  {
    id: "charcot", fach: "Medizingeschichte", loesung: "Jean-Martin Charcot",
    auch: ["Jean-Martin Charcot", "Charcot", "Jean Martin Charcot"],
    befund: ["Glatt rasierter Mann mit nach hinten gekämmtem Haar", "Bestickter Rock mit Orden"],
    merke: "Charcot-Trias der Cholangitis: Fieber, Ikterus, Schmerz im rechten Oberbauch.",
    dd: "Joseph Babinski, Guillaume Duchenne, Napoleon",
    mehr: "Charcot (1825 bis 1893) machte die Pariser Salpêtrière zum Zentrum der Neurologie. Er beschrieb die Multiple Sklerose mit einer eigenen Trias (Nystagmus, Intentionstremor, skandierende Sprache), die ALS, den Charcot-Fuß und mit Marie und Tooth die erbliche Neuropathie. Seine öffentlichen Vorführungen hypnotisierter Patientinnen mit Hysterie waren berühmt und fragwürdig. Schüler waren Babinski, Tourette und Freud."
  },
  {
    id: "pettenkofer", fach: "Medizingeschichte", loesung: "Max von Pettenkofer",
    auch: ["Max von Pettenkofer", "Pettenkofer", "Max Pettenkofer"],
    befund: ["Porträt eines alten Mannes mit weißem Bart", "Dunkler Rock, sitzend im Halbdunkel"],
    merke: "Erster deutscher Lehrstuhl für Hygiene (München 1865). Pettenkofer-Zahl: 0,1 % CO2 als Grenze für gute Raumluft.",
    dd: "Robert Koch, Justus von Liebig, Rudolf Virchow",
    mehr: "Pettenkofer (1818 bis 1901) sorgte in München für Kanalisation und sauberes Wasser aus dem Mangfalltal und drängte so Typhus und Cholera zurück. Trotzdem glaubte er nicht, dass Kochs Bazillus allein Cholera macht. 1892 trank er deshalb öffentlich eine Kultur und bekam nur leichten Durchfall. Er entdeckte auch das Kreatinin mit und wies Gallensäuren nach. Nach ihm heißt das Institut für Hygiene der LMU."
  },
  {
    id: "erste-roentgenaufnahme", fach: "Medizingeschichte", loesung: "Frühe Röntgenaufnahme einer Hand (1896)",
    auch: ["Erste Röntgenaufnahme", "Röntgenaufnahme", "Röntgenbild der Hand", "Hand mit Ring", "Röntgen", "Handröntgen"],
    befund: ["Grobkörnige Aufnahme einer Hand", "Dichter Schatten eines Rings an einem Finger"],
    merke: "Das berühmteste Bild zeigt die Hand von Anna Bertha Röntgen (Dezember 1895). Dieses hier ist die Hand des Anatomen Albert von Kölliker (Januar 1896).",
    dd: "Hand der Bertha Röntgen, moderne Handaufnahme",
    mehr: "Röntgen machte die Aufnahme am 23. Januar 1896 beim Vortrag in Würzburg vor Publikum. Kölliker schlug danach den Namen „Röntgensche Strahlen“ vor. Schon im selben Jahr nutzten Ärzte die Technik für Brüche und Geschosse. Die Schäden kannte man noch nicht, viele Pioniere bekamen Hautkrebs. Dicht (hell auf dem Negativ) erscheint, was viel Strahlung schluckt: Metall vor Knochen, Wasser, Fett und Luft."
  },
  {
    id: "laennec-stethoskop", fach: "Medizingeschichte", loesung: "Erstes Stethoskop (nach Laennec)",
    auch: ["Stethoskop", "Laennec-Stethoskop", "Laennec", "Hörrohr", "Monaurales Stethoskop", "Erstes Stethoskop"],
    befund: ["Gerader Holzzylinder, in der Mitte zusammengesetzt", "Handschriftlicher Zettel auf dem Holz"],
    merke: "1816 rollt Laennec aus Scham Papier zusammen, um das Herz einer jungen Frau abzuhören.",
    dd: "Pinard-Hörrohr (trichterförmig), Fernrohr, Nadeletui",
    mehr: "René Laennec (1781 bis 1826) arbeitete in Paris und verglich das Gehörte mit dem Befund bei der Obduktion. Rasselgeräusche, Ägophonie und Bronchophonie gehen auf ihn zurück. Er prägte die Namen Melanom und Zirrhose, die alkoholische Leberzirrhose heißt auch Laennec-Zirrhose. Er starb mit 45 Jahren an Tuberkulose. Das Stethoskop mit zwei Schläuchen kam um 1851. Die Membran hört hohe, der Trichter tiefe Töne."
  },
  {
    id: "harvey-venenversuch", fach: "Medizingeschichte", loesung: "Harveys Versuch zum Blutkreislauf (Venenklappen)",
    auch: ["William Harvey", "Harvey", "Venenklappen", "Blutkreislauf", "Harveys Venenversuch", "Entdeckung des Blutkreislaufs"],
    befund: ["Alter Stich eines gestauten Unterarms", "Finger streicht eine Vene aus, Knoten markieren die Klappen"],
    merke: "1628 beschreibt Harvey in De motu cordis den geschlossenen Blutkreislauf.",
    dd: "Aderlassdarstellung, Vesals Muskeltafeln",
    mehr: "Der Engländer staute den Arm und zeigte, dass sich eine ausgestrichene Vene nur von der Hand her wieder füllt. Die Klappen lassen Blut also nur zum Herzen fließen. Er rechnete auch vor, dass das Herz pro Stunde viel mehr Blut auswirft, als der Körper neu bilden könnte. Das widerlegte Galen nach rund 1400 Jahren. Die Kapillaren sah erst Marcello Malpighi 1661 im Mikroskop. Versagen die Klappen, entstehen Varizen."
  },

  // ---------------------------------------------------------- Histologie & Anatomie
  {
    id: "meissner-koerperchen", fach: "Histologie & Anatomie", loesung: "Meissner-Körperchen",
    auch: ["Meissner-Körperchen", "Meissner", "Meissner-Tastkörperchen", "Tastkörperchen"],
    befund: ["Ovaler Körper direkt unter der Epidermis in einer Papille (Pfeil)", "Quer gestapelte Zellen, dicke Hornschicht (Leistenhaut)"],
    merke: "Meissner: schnell adaptierend, misst leichte Berührung und langsame Vibration um 30 bis 50 Hz.",
    dd: "Vater-Pacini-Körperchen (tief, zwiebelschalig), Merkel-Zellen (in der Epidermis), Ruffini-Körperchen",
    mehr: "Die Körperchen liegen in den Papillen der unbehaarten Haut, vor allem an Fingerspitzen, Lippen und Fußsohle. Sie bestehen aus geschichteten Schwann-Zellen mit einem Axon vom Typ A-beta dazwischen. Merkel-Zellen adaptieren langsam und melden Druck, Ruffini-Körperchen Dehnung, Pacini-Körperchen schnelle Vibration um 250 Hz. Mit dem Alter nimmt ihre Zahl stark ab."
  },
  {
    id: "hyaliner-knorpel", fach: "Histologie & Anatomie", loesung: "Hyaliner Knorpel",
    auch: ["Hyaliner Knorpel", "Hyaliner Gelenkknorpel", "Gelenkknorpel", "Hyalin-Knorpel"],
    nicht: ["elastisch", "faser"],
    befund: ["Homogene, rosa Grundsubstanz ohne sichtbare Fasern", "Knorpelzellen einzeln oder in kleinen Gruppen in Höhlen"],
    merke: "Hyalin: Kollagen II, Fasern maskiert. Faserknorpel: Kollagen I, zum Beispiel Meniskus und Bandscheibe.",
    dd: "Elastischer Knorpel (dunkle Fasern), Faserknorpel, Knochen",
    mehr: "Hyaliner Knorpel überzieht Gelenke und bildet Rippenknorpel, Trachealspangen und Wachstumsfugen. Er hat keine Gefäße und ernährt sich durch Diffusion, im Gelenk aus der Synovialflüssigkeit. Deshalb heilt er kaum, Defekte füllen sich mit minderwertigem Faserknorpel. Gelenkknorpel besitzt kein Perichondrium. Aggrecan bindet Wasser und macht ihn druckfest, bei Arthrose geht es verloren."
  },
  {
    id: "kolonschleimhaut", fach: "Histologie & Anatomie", loesung: "Kolonschleimhaut (Normalbefund)",
    auch: ["Kolonschleimhaut", "Kolon", "Dickdarm", "Dickdarmschleimhaut", "Colon", "Kolonmukosa"],
    befund: ["Gerade, dicht stehende Krypten wie Reagenzgläser", "Viele Becherzellen, keine Zotten"],
    merke: "Kolon: Krypten ohne Zotten. Duodenum: Brunner-Drüsen. Ileum: Peyer-Plaques.",
    dd: "Dünndarm (Zotten), Magenschleimhaut (Foveolen), Colitis ulcerosa (verzweigte Krypten, Kryptenabszesse)",
    mehr: "Die Becherzellen nehmen zum Rektum hin zu, weil der Stuhl fester wird. Paneth-Zellen gehören normal nur in den Dünndarm und ins rechte Kolon, weiter links sprechen sie für eine chronische Entzündung. Die äußere Muskelschicht ist zu drei Tänien gebündelt. Unregelmäßige, verzweigte Krypten deuten auf eine chronisch entzündliche Darmerkrankung, dichte dunkle Kerne auf ein Adenom."
  },
  {
    id: "glatte-muskulatur", fach: "Histologie & Anatomie", loesung: "Glatte Muskulatur",
    auch: ["Glatte Muskulatur", "Glatter Muskel", "Glatte Muskelzellen", "Glatte Muskulatur längs"],
    nicht: ["quergestreift", "skelett", "herz"],
    befund: ["Spindelförmige Zellen ohne Querstreifung", "Ein länglicher Kern in der Mitte jeder Zelle"],
    merke: "Glatter Muskel hat kein Troponin. Calcium bindet Calmodulin, das aktiviert die Myosin-leichte-Ketten-Kinase.",
    dd: "Skelettmuskel (viele Kerne am Rand), Herzmuskel (Glanzstreifen), straffes Bindegewebe, Nerv",
    mehr: "Glatte Muskulatur liegt in Gefäßen, Darm, Bronchien, Uterus und Harnwegen. Dense bodies ersetzen die Z-Scheiben, bei Kontraktion verdreht sich der Kern korkenzieherartig. Man teilt ein in Single-Unit (Darm, Uterus, über Gap Junctions gekoppelt) und Multi-Unit (Iris, Haarbalgmuskel). Marker in der Immunhistochemie sind Desmin und glattes Aktin. Nitrat und NO entspannen über cGMP."
  },
  {
    id: "spinalganglion", fach: "Histologie & Anatomie", loesung: "Spinalganglion",
    auch: ["Spinalganglion", "Hinterwurzelganglion", "Dorsales Wurzelganglion", "Sensibles Ganglion"],
    befund: ["Gruppen großer, runder Zellen mit hellem Kern", "Daneben Bündel von Nervenfasern"],
    merke: "Spinalganglion: pseudounipolare Nervenzellen mit Mantelzellen, keine Synapsen.",
    dd: "Vegetatives Ganglion (multipolar, exzentrische Kerne, Synapsen), Paragangliom",
    mehr: "Hier sitzen die Zellkörper des ersten sensiblen Neurons. Sie stammen aus der Neuralleiste und sind von Satellitenzellen umgeben. Varizella-Zoster-Viren ruhen nach den Windpocken lebenslang in diesen Zellen und verursachen später Herpes zoster in einem Dermatom. Schädigungen der Ganglien, etwa durch Cisplatin oder bei Paraneoplasie mit Anti-Hu-Antikörpern, führen zu sensibler Ataxie. Der Schnitt stammt vom Hund."
  },
  {
    id: "bronchiolus", fach: "Histologie & Anatomie", loesung: "Bronchiolus (Normalbefund der Lunge)",
    auch: ["Bronchiolus", "Bronchiole", "Lunge", "Bronchiolen", "Lungengewebe", "Terminaler Bronchiolus"],
    befund: ["Kleiner Atemweg mit gefalteter Schleimhaut", "Umgeben von dünnwandigen Alveolen, kein Knorpel"],
    merke: "Bronchus hat Knorpel und Drüsen, Bronchiolus nicht.",
    dd: "Bronchus (Knorpelspangen), Pulmonalarterienast, Emphysem (erweiterte Lufträume)",
    mehr: "Ab einem Durchmesser unter 1 mm fehlen Knorpel und Drüsen, die Wand enthält viel glatte Muskulatur. Deshalb verengen Bronchiolen beim Asthma so stark. Club-Zellen (früher Clara-Zellen) bilden ein schützendes Sekret. Die elastischen Fasern der Umgebung halten die Bronchiolen offen, beim Emphysem gehen sie verloren und die Atemwege kollabieren beim Ausatmen. Beim Säugling verlegt RSV sie (Bronchiolitis)."
  },
  {
    id: "talgdruese", fach: "Histologie & Anatomie", loesung: "Talgdrüse mit Haarfollikel",
    auch: ["Talgdrüse", "Haarfollikel", "Talgdrüsen", "Glandula sebacea", "Talgdrüse am Haarfollikel", "Haarbalg"],
    befund: ["Läppchen aus hellen, schaumigen Zellen", "Münden in den Kanal eines Haarfollikels"],
    merke: "Holokrin: Die ganze Zelle geht als Talg zugrunde. Apokrin: Achsel. Ekkrin: Schweißdrüse zur Kühlung.",
    dd: "Ekkrine Schweißdrüse, Fettgewebe, Basaliom",
    mehr: "Haar, Talgdrüse und Haarbalgmuskel bilden eine Einheit. Androgene steigern die Talgbildung, deshalb beginnt Akne in der Pubertät: Verhornung verstopft den Gang, Cutibacterium acnes vermehrt sich. Isotretinoin lässt die Drüsen schrumpfen, ist aber stark fruchtschädigend. Freie Talgdrüsen ohne Haar an Lippe und Wangenschleimhaut heißen Fordyce-Drüsen, am Lid sind es die Meibom-Drüsen."
  },
  {
    id: "eileiter-histo", fach: "Histologie & Anatomie", loesung: "Eileiter (Ampulle, Querschnitt)",
    auch: ["Eileiter", "Tuba uterina", "Tube", "Eileiter-Querschnitt", "Ampulle der Tube", "Salpinx"],
    befund: ["Lumen fast ganz gefüllt mit stark verzweigten Schleimhautfalten", "Außen dünne Muskelschicht"],
    merke: "Befruchtung findet meist in der Ampulle statt, dort liegen auch die meisten Eileiterschwangerschaften.",
    dd: "Ductus deferens (dicke Muskulatur, enges Lumen), Samenblase, Gallenblase",
    mehr: "Das einschichtige Epithel besteht aus Flimmerzellen, die das Ei Richtung Uterus bewegen, und sekretorischen Zellen. Nach Entzündungen durch Chlamydien oder Gonokokken verkleben die Falten: Unfruchtbarkeit und Eileiterschwangerschaft drohen. Viele hochgradig seröse „Ovarialkarzinome“ entstehen in den Fimbrien (STIC). Deshalb empfiehlt man bei BRCA-Mutation, Eierstöcke und Tuben zu entfernen."
  },
  {
    id: "trachea-histo", fach: "Histologie & Anatomie", loesung: "Trachea (Querschnitt)",
    auch: ["Trachea", "Luftröhre", "Trachea quer", "Luftröhre Querschnitt"],
    befund: ["Teil eines großen Rings mit weitem Lumen", "Blasses Knorpelband in der Wand"],
    merke: "Respiratorisches Epithel: mehrreihig, hochprismatisch, mit Kinozilien und Becherzellen.",
    dd: "Ösophagus (gefaltet, mehrschichtiges Plattenepithel), Aorta (elastische Lamellen), Bronchus",
    mehr: "16 bis 20 hufeisenförmige Spangen aus hyalinem Knorpel halten die Luftröhre offen, hinten schließt der M. trachealis die Lücke. Dort grenzt die Speiseröhre an. Bei Rauchern wandelt sich das Epithel in Plattenepithel um (Metaplasie), der Schleimtransport fällt aus. Defekte Dynein-Arme bei der primären ziliären Dyskinesie führen zu Bronchiektasen, mit Situs inversus heißt das Kartagener-Syndrom."
  },
  {
    id: "schilddruese-histo", fach: "Histologie & Anatomie", loesung: "Schilddrüse (Normalbefund)",
    auch: ["Schilddrüse", "Schilddrüsengewebe", "Glandula thyroidea", "Thyroidea", "Schilddrüsenfollikel"],
    nicht: ["karzinom", "adenom"],
    befund: ["Runde Follikel mit rosa Kolloid (1)", "Einschichtiges Epithel (2), dazwischen einzelne Zellgruppen (3)"],
    merke: "Follikelepithel bildet T3 und T4, C-Zellen bilden Calcitonin.",
    dd: "Laktierende Brustdrüse, Struma nodosa, Morbus Basedow (ausgefranstes Kolloid)",
    mehr: "Im Kolloid liegt Thyreoglobulin, an dessen Tyrosin die Peroxidase Jod koppelt. Flaches Epithel spricht für Ruhe, hohes für Aktivität. C-Zellen (3) liegen zwischen den Follikeln und stammen aus dem Ultimobranchialkörper, aus ihnen entsteht das medulläre Karzinom mit Calcitonin als Tumormarker. Thiamazol hemmt die Peroxidase, Propylthiouracil zusätzlich die Umwandlung von T4 in T3. Der Schnitt stammt vom Pferd."
  },
  {
    id: "thymus-histo", fach: "Histologie & Anatomie", loesung: "Thymus",
    auch: ["Thymus", "Thymusgewebe", "Bries"],
    befund: ["Läppchen mit dunkler Rinde und hellerem Mark", "Bindegewebssepten, keine Lymphfollikel"],
    merke: "Rinde: positive Selektion. Mark: negative Selektion gegen körpereigene Antigene (AIRE-Gen).",
    dd: "Lymphknoten (Follikel, Randsinus), Milz (weiße und rote Pulpa), Tonsille (Krypten)",
    mehr: "Im Thymus reifen die T-Zellen, über 95 % von ihnen sterben dabei. Er ist beim Kind groß und bildet sich nach der Pubertät zu Fettgewebe zurück. Er entsteht aus der dritten Schlundtasche, beim DiGeorge-Syndrom (Mikrodeletion 22q11) fehlt er mitsamt den Nebenschilddrüsen: Infekte und Hypokalzämie. Bei Myasthenia gravis findet man oft eine Hyperplasie, in 10 bis 15 % ein Thymom."
  },
  {
    id: "hassall-koerperchen", fach: "Histologie & Anatomie", loesung: "Hassall-Körperchen (Thymus)",
    auch: ["Hassall-Körperchen", "Hassall", "Hassall'sches Körperchen", "Thymus", "Thymuskörperchen"],
    befund: ["Rosa, zwiebelschalig geschichtete Kugeln", "Rundherum dichte Lymphozyten"],
    merke: "Hassall-Körperchen beweisen: Das ist Thymusmark.",
    dd: "Hornperlen beim Plattenepithelkarzinom, Psammomkörper, Granulom",
    mehr: "Die Körperchen bestehen aus konzentrisch gelagerten, teils verhornten Epithelzellen und werden mit dem Alter größer. Sie bilden Botenstoffe wie TSLP, die über dendritische Zellen regulatorische T-Zellen entstehen lassen. Hornperlen sehen ähnlich aus, liegen aber in einem Tumor mit atypischen Kernen. Benannt sind sie nach Arthur Hill Hassall, der sie 1846 beschrieb."
  },
  {
    id: "langerhans-insel", fach: "Histologie & Anatomie", loesung: "Langerhans-Insel (Pankreas, Immunfärbung)",
    auch: ["Langerhans-Insel", "Langerhans-Inseln", "Inselzellen", "Pankreasinsel", "Langerhans"],
    befund: ["Runde Zellgruppe inmitten von blassem Drüsengewebe", "Blau: Insulin (Beta-Zellen), rot: Glukagon (Alpha-Zellen)"],
    merke: "Alpha: Glukagon. Beta: Insulin. Delta: Somatostatin. PP: pankreatisches Polypeptid.",
    dd: "Langerhans-Zellen der Haut, neuroendokriner Tumor, Nierenglomerulus",
    mehr: "Die Inseln machen nur 1 bis 2 % des Pankreas aus und liegen gehäuft im Schwanz. Bei Typ-1-Diabetes zerstören T-Zellen die Beta-Zellen (Insulitis), bei Typ 2 lagert sich Amylin als Amyloid ab. Glukose gelangt über GLUT in die Beta-Zelle, ATP schließt den Kaliumkanal, Calcium strömt ein, Insulin wird frei. Sulfonylharnstoffe schließen denselben Kanal. Paul Langerhans beschrieb die Inseln 1869 in seiner Doktorarbeit."
  },
  {
    id: "parotis-histo", fach: "Histologie & Anatomie", loesung: "Glandula parotidea (Normalbefund)",
    auch: ["Glandula parotidea", "Parotis", "Ohrspeicheldrüse", "Glandula parotis", "Seröse Speicheldrüse"],
    befund: ["Dichte, kräftig rosa bis violette seröse Endstücke", "Links große Ausführungsgänge mit Bindegewebe"],
    merke: "Parotis: rein serös. Submandibularis: gemischt, überwiegend serös. Sublingualis: gemischt, überwiegend mukös.",
    dd: "Pankreas (Inseln, keine Streifenstücke), Glandula submandibularis, Tränendrüse",
    mehr: "Der Ductus parotideus mündet gegenüber dem zweiten oberen Molaren. Der N. facialis zieht durch die Drüse, versorgt sie aber nicht. Die parasympathischen Fasern kommen vom N. glossopharyngeus über das Ganglion oticum. Nach einer Operation können sie falsch einwachsen: Schwitzen an der Wange beim Essen (Frey-Syndrom). Eine Fazialisparese bei einem Parotistumor spricht für Bösartigkeit."
  },
  {
    id: "nebenhoden-histo", fach: "Histologie & Anatomie", loesung: "Nebenhoden",
    auch: ["Nebenhoden", "Epididymis", "Ductus epididymidis", "Nebenhodengang"],
    befund: ["Gang mit glattem, gleichmäßigem Lumen", "Hohes, zweireihiges Epithel mit langen Stereozilien"],
    merke: "Glattes Lumen, hohes Epithel mit Stereozilien: Nebenhoden. Sternförmiges Lumen: Ductuli efferentes.",
    dd: "Hodenkanälchen (Keimepithel), Ductus deferens (dicke Muskulatur), Prostata",
    mehr: "Der Nebenhodengang ist aufgewickelt und gestreckt etwa 5 bis 6 m lang. Hier reifen die Spermien rund 12 Tage, werden beweglich und im Schwanz gespeichert. Stereozilien sind lange Mikrovilli ohne Eigenbewegung. Bei der Epididymitis (jung: Chlamydien und Gonokokken, älter: E. coli) lindert Anheben den Schmerz oft (Prehn-Zeichen positiv), bei der Hodentorsion nicht. Verlassen kann man sich darauf nicht."
  },
  {
    id: "megakaryozyt", fach: "Histologie & Anatomie", loesung: "Megakaryozyt (Knochenmark)",
    auch: ["Megakaryozyt", "Megakaryozyten", "Knochenmarksriesenzelle", "Megakaryocyt"],
    befund: ["Sehr große Zellen mit gelapptem Kern (Pfeile)", "Rundherum Blutbildung und Fettvakuolen"],
    merke: "Aus einem Megakaryozyten entstehen mehrere tausend Thrombozyten. Reiz ist Thrombopoetin aus der Leber.",
    dd: "Osteoklast (viele getrennte Kerne), Reed-Sternberg-Zelle, Riesenzelle vom Fremdkörpertyp",
    mehr: "Der Kern verdoppelt mehrfach sein Erbgut, ohne dass sich die Zelle teilt (Endomitose, bis 64n). Bei Immunthrombozytopenie findet man viele Megakaryozyten, weil die Plättchen in der Peripherie zugrunde gehen. Bei aplastischer Anämie fehlen sie. Dichte Haufen atypischer Megakaryozyten passen zu myeloproliferativen Neoplasien, kleine mit wenig gelapptem Kern zum MDS mit del(5q)."
  },
  {
    id: "corpus-luteum", fach: "Histologie & Anatomie", loesung: "Corpus luteum (Gelbkörper)",
    auch: ["Corpus luteum", "Gelbkörper", "Ovar mit Corpus luteum", "Gelbkörper im Ovar"],
    befund: ["Aufgeschnittenes Ovar", "Leuchtend gelbes, gewelltes Band um einen Hohlraum"],
    merke: "Der Gelbkörper bildet Progesteron und lebt ohne Schwangerschaft etwa 14 Tage.",
    dd: "Endometriosezyste (Teerzyste), Dermoidzyste, Thekom",
    mehr: "Nach dem Eisprung wandelt LH den Follikelrest um, das gelbe Lipid stammt aus der Hormonbildung. Progesteron hebt die Basaltemperatur um etwa 0,5 °C. Bei Schwangerschaft hält hCG ihn am Leben, bis die Plazenta um die 8. bis 10. Woche übernimmt. Bleibt sie aus, vernarbt er zum Corpus albicans und die Periode kommt. Reißt eine Gelbkörperzyste, führt das zu plötzlichem Unterbauchschmerz und Blut im Douglas-Raum."
  },
  {
    id: "hodenkanaelchen", fach: "Histologie & Anatomie", loesung: "Hodenkanälchen (Tubulus seminiferus)",
    auch: ["Hodenkanälchen", "Tubulus seminiferus", "Hoden", "Tubuli seminiferi", "Samenkanälchen", "Hodengewebe"],
    befund: ["Gewundene Kanälchen mit mehrschichtigem Keimepithel", "Spermien am Lumen, dazwischen lockeres Gewebe"],
    merke: "Sertoli-Zellen: FSH, Inhibin, Blut-Hoden-Schranke. Leydig-Zellen: LH, Testosteron.",
    dd: "Nebenhoden (glattes Epithel mit Stereozilien), Seminom, Nierentubuli",
    mehr: "Von außen nach innen folgen Spermatogonien, primäre und sekundäre Spermatozyten, Spermatiden und Spermien. Eine Reifung dauert rund 74 Tage, deshalb kontrolliert man ein Spermiogramm nach etwa drei Monaten. Die Bildung braucht 2 bis 4 Grad weniger als die Körpertemperatur. Beim Klinefelter-Syndrom hyalinisieren die Kanälchen. Ein nicht abgestiegener Hoden soll bis zum ersten Geburtstag in den Hodensack verlagert sein."
  },
  {
    id: "osteoklast", fach: "Histologie & Anatomie", loesung: "Osteoklast",
    auch: ["Osteoklast", "Osteoklasten", "Vielkernige Osteoklasten", "Knochenfresszelle"],
    nicht: ["blast", "zyt"],
    befund: ["Sehr große Zellen in Kultur mit vielen Kernen in der Mitte", "Violette TRAP-Färbung"],
    merke: "Osteoklasten stammen von Monozyten ab, Osteoblasten von mesenchymalen Zellen.",
    dd: "Megakaryozyt (ein gelappter Kern), Langhans-Riesenzelle, Osteoblast",
    mehr: "Osteoklasten lösen mit Säure und Kathepsin K Knochen auf, dabei entstehen Howship-Lakunen. Osteoblasten steuern sie über RANKL, Osteoprotegerin bremst. Parathormon wirkt nur auf Osteoblasten, Calcitonin direkt auf Osteoklasten. Bisphosphonate treiben Osteoklasten in den Zelltod, Denosumab fängt RANKL ab. Beide können Kiefernekrosen verursachen. Bei Osteopetrose arbeiten die Zellen nicht."
  },
  {
    id: "oozyte-follikel", fach: "Histologie & Anatomie", loesung: "Ovarialfollikel mit Eizelle",
    auch: ["Ovarialfollikel", "Follikel", "Eizelle", "Primärfollikel", "Sekundärfollikel", "Oozyte", "Eierstockfollikel"],
    befund: ["Große, runde Eizelle mit hellem Saum (Zona pellucida)", "Umgeben von Granulosazellen"],
    merke: "Theka (LH) macht Androgene, Granulosa (FSH) wandelt sie mit Aromatase in Östradiol um.",
    dd: "Hassall-Körperchen, Corpus albicans, Glomerulus",
    mehr: "Primordialfollikel haben ein flaches, Primärfollikel ein kubisches Epithel, Sekundärfollikel mehrere Schichten, der Tertiärfollikel eine Höhle. Die Eizelle ruht seit der Geburt in der Prophase der ersten Meiose, erst der LH-Gipfel lässt sie weiterreifen. Die zweite Meiose endet nur nach Befruchtung. Weil die Zellen so lange ruhen, steigt mit dem Alter das Risiko für Trisomien. Die Reserve schätzt man mit Anti-Müller-Hormon."
  },
  {
    id: "brunner-druesen", fach: "Histologie & Anatomie", loesung: "Duodenum mit Brunner-Drüsen",
    auch: ["Duodenum", "Brunner-Drüsen", "Zwölffingerdarm", "Brunner", "Brunnerdrüsen"],
    befund: ["Zotten an der Oberfläche", "Helle, gebündelte Drüsen in der Submukosa"],
    merke: "Drüsen in der Submukosa gibt es im Verdauungsrohr nur in Speiseröhre und Duodenum.",
    dd: "Ileum (Peyer-Plaques), Jejunum (hohe Falten, keine Drüsen in der Submukosa), Kolon",
    mehr: "Die Brunner-Drüsen geben bikarbonatreichen Schleim ab und schützen vor Magensäure. Sekretin aus S-Zellen regt sie und das Pankreas an, CCK aus I-Zellen lässt die Gallenblase arbeiten. Vergrößerte Drüsen (Brunnerom) fallen in der Endoskopie als Polyp auf. Im Duodenum werden Eisen, Calcium und Folsäure aufgenommen, dort sucht man in tiefen Proben auch nach Zöliakie."
  },
  {
    id: "peyer-plaques", fach: "Histologie & Anatomie", loesung: "Ileum mit Peyer-Plaques",
    auch: ["Peyer-Plaques", "Ileum", "Peyer-Plaque", "Peyersche Plaques", "Krummdarm"],
    befund: ["Darmwand mit Zotten", "Große Lymphfollikel in Schleimhaut und Submukosa"],
    merke: "Hier greifen Salmonella Typhi und Yersinien an. Bei Typhus drohen in der dritten Woche Blutung und Perforation.",
    dd: "Appendix (Follikel rundherum, enges Lumen), Duodenum (Brunner-Drüsen), Lymphom",
    mehr: "Peyer-Plaques liegen gegenüber dem Mesenterialansatz im Ileum. M-Zellen nehmen Antigene aus dem Darm auf und geben sie an Immunzellen weiter, B-Zellen bilden dann IgA. Nach Virusinfekten schwellen die Follikel an und können bei Kleinkindern eine Invagination auslösen. Im Ileum werden außerdem B12 (mit Intrinsic-Faktor) und Gallensäuren aufgenommen, bei Morbus Crohn fehlen sie oft."
  },
  {
    id: "glanzstreifen", fach: "Histologie & Anatomie", loesung: "Herzmuskel mit Glanzstreifen",
    auch: ["Herzmuskel", "Glanzstreifen", "Herzmuskulatur", "Myokard", "Disci intercalares"],
    nicht: ["skelett", "glatt"],
    befund: ["Verzweigte, quergestreifte Fasern mit Kern in der Mitte", "Quer verlaufende, dunkle Linien (Ausschnitt)"],
    merke: "Glanzstreifen enthalten Gap Junctions (elektrisch) sowie Desmosomen und Fasciae adhaerentes (mechanisch).",
    dd: "Skelettmuskel (Kerne am Rand, unverzweigt), glatte Muskulatur",
    mehr: "Durch die Gap Junctions aus Connexin 43 schlägt das Herz als Einheit. Mutationen in Desmosomen führen zur arrhythmogenen Kardiomyopathie, bei der Fett und Bindegewebe die Muskulatur ersetzen. Die lange Plateauphase durch Calcium verhindert einen Dauerkrampf. Nach einem Infarkt sieht man zuerst gewellte Fasern, ab etwa 12 Stunden Nekrosen, dann Granulozyten, nach Tagen Makrophagen und nach Wochen die Narbe."
  },
  {
    id: "elastischer-knorpel", fach: "Histologie & Anatomie", loesung: "Elastischer Knorpel",
    auch: ["Elastischer Knorpel", "Elastisch-Knorpel", "Ohrknorpel", "Knorpel der Ohrmuschel"],
    nicht: ["hyalin", "faser"],
    befund: ["Knorpelzellen in Höhlen", "Dichtes Netz schwarz angefärbter elastischer Fasern"],
    merke: "Merkwort Ohr und Epiglottis: Ohrmuschel, Ohrtrompete, Kehldeckel.",
    dd: "Hyaliner Knorpel (homogen), Faserknorpel, elastische Arterie",
    mehr: "Elastische Fasern bestehen aus Elastin in einem Gerüst aus Fibrillin. In der HE-Färbung sieht man sie kaum, deshalb färbt man mit Orcein, Resorcin-Fuchsin oder nach Verhoeff. Elastischer Knorpel verkalkt im Alter nicht, hyaliner schon. Die rezidivierende Polychondritis entzündet beide: rote, schmerzhafte Ohrmuschel, das Ohrläppchen ohne Knorpel bleibt frei, dazu Sattelnase und Gefahr für die Luftröhre."
  },
  {
    id: "purkinje-zelle", fach: "Histologie & Anatomie", loesung: "Purkinje-Zellen (Kleinhirn)",
    auch: ["Purkinje-Zellen", "Purkinje-Zelle", "Kleinhirn", "Kleinhirnrinde", "Cerebellum", "Purkinje"],
    nicht: ["faser"],
    befund: ["Reihe großer, birnenförmiger Nervenzellen", "Stark verzweigte Dendriten, Silberfärbung"],
    merke: "Purkinje-Zellen sind der einzige Ausgang der Kleinhirnrinde und wirken hemmend (GABA).",
    dd: "Pyramidenzellen der Großhirnrinde, Motoneurone, Purkinje-Fasern des Herzens",
    mehr: "Die Rinde hat drei Schichten: Molekularschicht, Purkinje-Zellen, Körnerschicht. Kletterfasern kommen aus der unteren Olive, Moosfasern von überall sonst. Alkohol und Sauerstoffmangel zerstören Purkinje-Zellen zuerst. Ausfälle führen gleichseitig zu Ataxie, Intentionstremor und Dysdiadochokinese. Antikörper gegen Yo treffen sie bei Ovarial- und Mammakarzinom. Der Schnitt stammt vom Hund. Jan Evangelista Purkyně beschrieb sie 1837."
  },
  {
    id: "mastzelle", fach: "Histologie & Anatomie", loesung: "Mastzelle",
    auch: ["Mastzelle", "Mastozyt", "Mastzellen", "Gewebsmastzelle"],
    befund: ["Knochenmarkausstrich, in der Mitte eine dunkelviolette Zelle", "Kern von dichten Granula überdeckt"],
    merke: "Tryptase im Blut 1 bis 4 Stunden nach dem Ereignis stützt die Diagnose Anaphylaxie.",
    dd: "Basophiler Granulozyt (gelappter Kern, kleiner), Promyelozyt, Plasmazelle",
    mehr: "Mastzellen tragen IgE auf ihrer Oberfläche. Verbindet ein Allergen zwei Moleküle, geben sie Histamin, Heparin, Tryptase und Leukotriene ab: Allergie vom Soforttyp. Opioide, Vancomycin und Kontrastmittel können sie auch ohne IgE aktivieren. Bei der systemischen Mastozytose liegt meist die Mutation KIT D816V vor, die Tryptase ist dauerhaft über 20 ng/ml. Im Notfall Adrenalin intramuskulär in den Oberschenkel."
  },
  {
    id: "leberlaeppchen", fach: "Histologie & Anatomie", loesung: "Glisson-Trias (Periportalfeld der Leber)",
    auch: ["Glisson-Trias", "Periportalfeld", "Leber", "Portalfeld", "Glisson", "Portaltrias", "Leberläppchen"],
    befund: ["Bindegewebiges Feld zwischen Leberzellbalken", "Weite Vene, kleine Arterie und Gallengang"],
    merke: "Zone 1 (am Periportalfeld) hat viel Sauerstoff. Zone 3 (an der Zentralvene) leidet zuerst bei Hypoxie und Paracetamol.",
    dd: "Zentralvene (allein, ohne Begleiter), Leberzirrhose, Pankreas",
    mehr: "Die Trias besteht aus Ast der Pfortader, Ast der Leberarterie und Gallengang. Blut fließt durch die Sinusoide zur Zentralvene, Galle in die Gegenrichtung. Im Disse-Raum liegen die Ito-Zellen, sie speichern Vitamin A und bilden bei chronischer Schädigung Kollagen. Kupffer-Zellen sind die Makrophagen der Leber. Virushepatitis beginnt am Periportalfeld, Alkohol schädigt zuerst um die Zentralvene. Der Schnitt stammt von der Ratte."
  },
  {
    id: "antrum-schleimhaut", fach: "Histologie & Anatomie", loesung: "Magenschleimhaut (Antrum)",
    auch: ["Magenschleimhaut", "Magen", "Antrum", "Antrumschleimhaut", "Magenantrum"],
    befund: ["Tiefe Magengrübchen mit hellen Schleimzellen", "Verzweigte, gewundene Drüsen in der Tiefe"],
    merke: "Antrum: G-Zellen (Gastrin). Korpus: Parietalzellen (Säure, Intrinsic-Faktor) und Hauptzellen (Pepsinogen).",
    dd: "Korpusschleimhaut (gerade, lange Drüsen), Kolon (Becherzellen), Duodenum (Zotten)",
    mehr: "Becherzellen gehören nicht in den Magen, sie bedeuten intestinale Metaplasie. Helicobacter pylori sitzt vor allem im Antrum. Autoimmungastritis (Typ A) trifft das Korpus und führt zu B12-Mangel und hohem Gastrin, Typ B sind Bakterien, Typ C chemische Reize wie NSAR und Galle. Für die Diagnose nimmt man je zwei Proben aus Antrum und Korpus. Protonenpumpenhemmer zwei Wochen vor dem Test absetzen."
  },
  {
    id: "myelinscheide", fach: "Histologie & Anatomie", loesung: "Myelinscheide (Elektronenmikroskopie)",
    auch: ["Myelinscheide", "Myelin", "Markscheide", "Myelinisiertes Axon", "Axon mit Myelinscheide"],
    befund: ["Viele dunkle, konzentrische Lamellen", "Umhüllen ein Axon mit Mitochondrien"],
    merke: "Peripher: eine Schwann-Zelle pro Segment. Zentral: ein Oligodendrozyt für viele Axone.",
    dd: "Lamellenkörper aus Typ-II-Pneumozyten, Zwiebelschalenformation, Mitochondrium",
    mehr: "Myelin isoliert, das Aktionspotenzial springt von Schnürring zu Schnürring. So leiten A-alpha-Fasern bis etwa 100 m/s, marklose C-Fasern nur um 1 m/s. Beim Guillain-Barré-Syndrom greift das Immunsystem peripheres Myelin an, bei Multipler Sklerose zentrales. In der Neurografie zeigt sich ein Myelinschaden als verlangsamte Leitung, ein Axonschaden als kleine Amplitude. Bei Charcot-Marie-Tooth Typ 1 ist meist PMP22 verdoppelt."
  },
  {
    id: "flimmerepithel-rem", fach: "Histologie & Anatomie", loesung: "Flimmerepithel der Atemwege (Rasterelektronenmikroskopie)",
    auch: ["Flimmerepithel", "Kinozilien", "Zilien", "Respiratorisches Epithel", "Flimmerhärchen", "Bronchialepithel"],
    befund: ["Büschel langer, feiner Härchen", "Dazwischen Zellen mit kurzen Noppen (Mikrovilli)"],
    merke: "Kinozilien: 9 Doppeltubuli außen plus 2 in der Mitte, angetrieben von Dynein.",
    dd: "Mikrovilli (kürzer, unbeweglich), Stereozilien, Bakterienrasen",
    mehr: "Die Zilien schlagen 10- bis 20-mal pro Sekunde und befördern Schleim zum Rachen. Rauch lähmt sie, deshalb der Morgenhusten der Raucher. Bei der primären ziliären Dyskinesie fehlt meist der Dyneinarm: chronische Sinusitis, Bronchiektasen, Unfruchtbarkeit, in der Hälfte der Fälle Situs inversus. Hinweis ist ein sehr niedriges Stickstoffmonoxid in der Nase. Bordetella pertussis zerstört die Zilien mit ihrem Trachealtoxin."
  },
  {
    id: "placenta-makro", fach: "Histologie & Anatomie", loesung: "Plazenta",
    auch: ["Plazenta", "Placenta", "Nachgeburt", "Mutterkuchen"],
    befund: ["Blutiges, scheibenförmiges Organ in einer Schale", "Gewundene Nabelschnur oben"],
    merke: "Nach der Geburt immer auf Vollständigkeit prüfen. Ein Rest verursacht Atonie, Blutung und Infektion.",
    dd: "Blasenmole (traubige Bläschen), Koagel, Leber",
    mehr: "Reif wiegt die Plazenta etwa 500 g, rund ein Sechstel des Kindes. Mütterliches und kindliches Blut bleiben getrennt. IgG passiert, IgM nicht. Sie bildet hCG, Progesteron, Östriol und hPL, das den Zucker der Mutter erhöht. Löst sie sich nicht binnen 30 Minuten, versucht man die manuelle Lösung in Narkose. Placenta accreta wächst zu tief ein, Risiko sind frühere Kaiserschnitte."
  },
  {
    id: "steigbuegel", fach: "Histologie & Anatomie", loesung: "Steigbügel (Stapes)",
    auch: ["Steigbügel", "Stapes", "Gehörknöchelchen", "Steigbügel des Ohres"],
    befund: ["Winziger, bügelförmiger Knochen neben einer Münze und einer Skala", "Zwei Schenkel und eine ovale Platte"],
    merke: "Kleinster Knochen des Körpers, etwa 3 mm. Der M. stapedius wird vom N. facialis versorgt.",
    dd: "Hammer (Malleus), Amboss (Incus)",
    mehr: "Die Fußplatte sitzt im ovalen Fenster und überträgt den Schall auf die Perilymphe. Die Kette der Knöchelchen und die kleinere Fläche verstärken den Druck etwa 20-fach. Bei Otosklerose wächst die Platte fest: Schallleitungsschwerhörigkeit bei unauffälligem Trommelfell, oft bei jungen Frauen, schlechter in der Schwangerschaft, im Audiogramm Carhart-Senke bei 2 kHz. Therapie ist die Stapesplastik. Er stammt aus dem zweiten Kiemenbogen."
  },
  {
    id: "kniescheibe-knochen", fach: "Histologie & Anatomie", loesung: "Patella (Rückseite)",
    auch: ["Patella", "Kniescheibe", "Patella von hinten"],
    befund: ["Rundlicher Knochen mit Spitze nach unten", "Gelenkfläche mit senkrechtem First, eine Seite größer"],
    merke: "Legt man die Patella auf den Tisch, kippt sie auf die größere, laterale Facette. So erkennt man die Seite.",
    dd: "Kalkaneus, Talus, Kahnbein",
    mehr: "Die Patella ist das größte Sesambein des Körpers und liegt in der Sehne des Quadriceps, sie verlängert dessen Hebel. Ihr Gelenkknorpel ist der dickste überhaupt. Sie luxiert fast immer nach lateral, begünstigt durch flache Gleitrinne und Valgusbein. Eine zweigeteilte Patella hat das Fragment oben außen mit glattem Rand und ist harmlos, bei einer Fraktur ist der Rand scharf und das Strecken fällt aus."
  },
  {
    id: "os-sphenoidale", fach: "Histologie & Anatomie", loesung: "Keilbein (Os sphenoidale)",
    auch: ["Keilbein", "Os sphenoidale", "Sphenoid", "Keilbeinknochen", "Wespenbein"],
    befund: ["Schmetterlingsförmiger Knochen", "Kleine Flügel oben, große Flügel seitlich, Flügelfortsätze nach unten"],
    merke: "Durch das Foramen rotundum zieht V2, durch das Foramen ovale V3, durch das Foramen spinosum die A. meningea media.",
    dd: "Siebbein, Wirbel, Schmetterlingswirbel",
    mehr: "In der Sella turcica sitzt die Hypophyse, operiert wird sie durch Nase und Keilbeinhöhle. Der Canalis opticus im kleinen Flügel führt Sehnerv und A. ophthalmica. Durch die Fissura orbitalis superior ziehen III, IV, V1 und VI. Fehlt der große Flügel im Röntgen („leere Orbita“), denkt man an Neurofibromatose Typ 1. Der Stich zeigt den Knochen bei der Geburt, noch in Teilen, aus Gray's Anatomy."
  },
  {
    id: "fersenbein", fach: "Histologie & Anatomie", loesung: "Kalkaneus (Fersenbein)",
    auch: ["Kalkaneus", "Calcaneus", "Fersenbein", "Rechter Kalkaneus"],
    befund: ["Kräftiger, länglicher Knochen von der Seite", "Hinten rauer Höcker, vorn oben Gelenkflächen"],
    merke: "Böhler-Winkel 20 bis 40 Grad. Ist er abgeflacht, liegt eine Kalkaneusfraktur vor.",
    dd: "Talus (Rolle oben), Os cuboideum, Patella",
    mehr: "Der Kalkaneus ist der größte Fußwurzelknochen. Am Tuber setzt die Achillessehne an, unten entspringt die Plantaraponeurose (Fersensporn). Sturz aus der Höhe bricht oft beide Fersenbeine und einen Lendenwirbel, danach also immer suchen. Bei Kindern um 10 Jahre ist Fersenschmerz meist eine Apophysitis (Morbus Sever). Das Sustentaculum tali innen trägt den Talus, darunter läuft die Sehne des M. flexor hallucis longus."
  },
  {
    id: "zirbeldruese", fach: "Histologie & Anatomie", loesung: "Zirbeldrüse mit Hirnsand",
    auch: ["Zirbeldrüse", "Epiphyse", "Corpus pineale", "Hirnsand", "Glandula pinealis", "Acervulus", "Pinealorgan"],
    befund: ["Zellreiches, blasses Gewebe", "Violette, schalige Verkalkungen (Hirnsand)"],
    merke: "Verkalkungen der Zirbeldrüse sind im CT ab dem Jugendalter normal. Bei kleinen Kindern an einen Tumor denken.",
    dd: "Meningeom mit Psammomkörpern, Nebenschilddrüse, Hypophyse",
    mehr: "Die Pinealozyten bilden nachts Melatonin aus Serotonin, Licht bremst das über den Nucleus suprachiasmaticus. Tumoren der Region, oft Germinome, drücken auf das Mittelhirn: Parinaud-Syndrom mit vertikaler Blickparese und Hydrozephalus durch verlegten Aquädukt. AFP und hCG in Serum und Liquor helfen bei der Einordnung. Früher erkannte man im Schädelröntgen an der verlagerten verkalkten Drüse eine Raumforderung."
  },
  {
    id: "spermien", fach: "Histologie & Anatomie", loesung: "Spermien (Rasterelektronenmikroskopie)",
    auch: ["Spermien", "Spermium", "Spermatozoen", "Samenzellen", "Spermatozoon", "Samenzelle"],
    befund: ["Ovaler, flacher Kopf", "Langer, dünner Schwanz, gelochter Filter im Hintergrund"],
    merke: "WHO-Grenzwerte (2021): mindestens 16 Millionen pro ml, 42 % beweglich, 4 % normal geformt.",
    dd: "Trypanosomen, Trichomonaden, Flimmerzilien",
    mehr: "Der Kopf trägt das Akrosom mit Enzymen für die Zona pellucida, das Mittelstück die Mitochondrien, der Schwanz das 9+2-Axonem. Mitochondrien stammen deshalb fast nur von der Mutter, mitochondriale Krankheiten vererbt nur sie. Bei Azoospermie unterscheidet man Verschluss (FSH normal, etwa fehlender Ductus deferens bei Mukoviszidose) und Bildungsstörung (FSH hoch, etwa Klinefelter). Kapazitation passiert erst im weiblichen Genitaltrakt."
  },
  {
    id: "meckel-divertikel", fach: "Histologie & Anatomie", loesung: "Meckel-Divertikel",
    auch: ["Meckel-Divertikel", "Meckel", "Meckelsches Divertikel", "Meckeldivertikel"],
    befund: ["Fingerförmige Ausstülpung am Dünndarm", "Liegt gegenüber dem Mesenterialansatz"],
    merke: "Zweierregel: 2 % der Menschen, 2 Fuß vor der Ileozökalklappe, 2 Zoll lang, Beschwerden meist vor dem 2. Lebensjahr.",
    dd: "Appendix, Darmduplikatur (am Mesenterialansatz), erworbenes Dünndarmdivertikel",
    mehr: "Es ist ein Rest des Dottergangs mit allen Wandschichten, also ein echtes Divertikel. Versprengte Magenschleimhaut bildet Säure, daneben entsteht ein Ulkus: schmerzlose, kräftige Blutung beim Kleinkind. Nachweis mit der Technetium-Pertechnetat-Szintigraphie. Es kann auch eine Appendizitis vortäuschen, eine Invagination anführen oder Ileus durch einen Strang verursachen. Findet man bei Verdacht auf Appendizitis einen gesunden Wurm, sucht man danach."
  },
  {
    id: "vertebralis-angio", fach: "Histologie & Anatomie", loesung: "Vertebralisangiographie (A. basilaris)",
    auch: ["Vertebralisangiographie", "A. basilaris", "Arteria basilaris", "Zerebrale Angiographie", "Vertebralisangiografie", "Hirnangiographie", "Arteria vertebralis", "Hinterer Kreislauf", "DSA"],
    befund: ["Zwei Vertebralarterien vereinigen sich zur Basilaris", "Oben Aufzweigung in die Aa. cerebri posteriores"],
    merke: "Basilaristhrombose: Schwindel, Doppelbilder, Schluckstörung, dann Koma. Ohne Rekanalisation meist tödlich.",
    dd: "Karotisangiographie (A. cerebri media und anterior), Koronarangiographie",
    mehr: "Aus der Basilaris gehen AICA, Ponsäste und A. cerebelli superior ab, die PICA kommt aus der Vertebralis. Zwischen A. cerebelli superior und A. cerebri posterior tritt der N. oculomotorius durch. Verschluss der A. cerebri posterior führt zur homonymen Hemianopsie zur Gegenseite. Beim Locked-in-Syndrom durch Ponsinfarkt bleiben vertikale Augenbewegungen. Das Bild ist eine digitale Subtraktionsangiographie: Knochen sind weggerechnet."
  },
  {
    id: "hippocampus", fach: "Histologie & Anatomie", loesung: "Hippocampus",
    auch: ["Hippocampus", "Hippokampus", "Seepferdchen", "Hippocampusformation"],
    befund: ["Links präparierter, gebogener Hirnteil mit Fornix", "Rechts ein Seepferdchen zum Vergleich"],
    merke: "Ohne Hippocampus keine neuen Erinnerungen (anterograde Amnesie), alte Inhalte und Bewegungsabläufe bleiben.",
    dd: "Nucleus caudatus, Corpus callosum, Embryo",
    mehr: "Der Hippocampus liegt innen im Schläfenlappen und gehört zum limbischen System. Der Papez-Kreis führt über Fornix, Mamillarkörper und Thalamus zum Cingulum. Die Zellen in CA1 reagieren sehr empfindlich auf Sauerstoffmangel. Beim Morbus Alzheimer schrumpft er früh, bei Temporallappenepilepsie vernarbt er oft (Hippocampussklerose). Der Patient H. M. verlor 1953 nach beidseitiger Entfernung die Fähigkeit, Neues zu behalten."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "appendix-carcinoid", fach: "Pathologie & Histologie", loesung: "Neuroendokriner Tumor der Appendix (Karzinoid)",
    auch: ["Appendixkarzinoid", "Karzinoid", "Neuroendokriner Tumor", "NET der Appendix", "Neuroendokriner Tumor der Appendix", "Karzinoid der Appendix"],
    befund: ["Querschnitte der Appendix", "Fester, gelber Knoten verlegt das Lumen"],
    merke: "Bis 1 cm reicht die Appendektomie, über 2 cm folgt die Hemikolektomie rechts.",
    dd: "Appendizitis, Fäkolith, muzinöse Neoplasie der Appendix",
    mehr: "Meist fällt der Tumor zufällig nach einer Appendektomie auf, typisch an der Spitze. Die gelbe Farbe kommt nach der Fixierung durch Lipide. Marker sind Chromogranin A und Synaptophysin, der Ki-67-Wert bestimmt den Grad. Zwischen 1 und 2 cm entscheiden Lage, Tiefe und Gefäßeinbruch. Ein Karzinoid-Syndrom mit Flush, Durchfall und Rechtsherzfehler gibt es praktisch nur bei Lebermetastasen, Nachweis über 5-HIES im 24-Stunden-Urin."
  },
  {
    id: "papillarmuskelinfarkt", fach: "Pathologie & Histologie", loesung: "Infarkt des Papillarmuskels",
    auch: ["Papillarmuskelinfarkt", "Myokardinfarkt", "Herzinfarkt", "Papillarmuskelnekrose", "Infarkt eines Papillarmuskels", "Papillarmuskelabriss"],
    befund: ["Querschnitt durch den linken Ventrikel", "Fleckig dunkelroter Herd im Papillarmuskel (Vergrößerung rechts)"],
    merke: "Neues Systolikum und Lungenödem zwei bis sieben Tage nach Infarkt: Papillarmuskelabriss oder Septumruptur.",
    dd: "Hypertrophe Kardiomyopathie, Ventrikelthrombus, Myokarditis",
    mehr: "Der hintere mediale Papillarmuskel reißt häufiger, weil ihn nur die rechte Kranzarterie (oder der Ramus circumflexus) versorgt, den vorderen versorgen zwei Gefäße. Die Folge ist eine akute, schwere Mitralinsuffizienz. Das Geräusch kann überraschend leise sein. Sicher wird es mit der Echokardiographie. Überbrücken mit Nachlastsenkung oder mechanischer Unterstützung, dann rasch operieren. Seit der schnellen PCI ist das selten."
  }

);

Object.assign(QUELLEN, {
  "insulinpumpe": {"autor": "David-i98", "lizenz": "Public Domain", "datei": "Insulin pump and infusion set.JPG"},
  "kupferspirale-sono": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Ultrasonography of IUD with copper.jpg"},
  "intrauterinpessar": {"autor": "LeiaWonder", "lizenz": "CC BY-SA 4.0", "datei": "Multiload-Gynefix-Paragard.jpg"},
  "stimmgabel": {"autor": "Flapdragon", "lizenz": "Public Domain", "datei": "TuningFork659Hz.jpg"},
  "herzschrittmacher-aggregat": {"autor": "Steven Fruitsmaak", "lizenz": "CC BY 3.0", "datei": "St Jude Medical pacemaker with ruler.jpg"},
  "trachealkanuele": {"autor": "Klaus D. Peter, Wiehl", "lizenz": "CC BY 3.0 DE", "datei": "Tracheostomy tube.jpg"},
  "eiserne-lunge": {"autor": "Food and Drug Administration", "lizenz": "Public Domain", "datei": "Iron Lung ward-Rancho Los Amigos Hospital GettyImages-515505698.jpg"},
  "laryngoskop": {"autor": "Sasata", "lizenz": "CC BY 3.0", "datei": "Macintosh Blades.jpg"},
  "oxygenator": {"autor": "Михаил Митин", "lizenz": "CC BY-SA 3.0", "datei": "Оксигенатор QUADROX компании MAQUET.jpg"},
  "icd-roentgen": {"autor": "Gregory Marcus", "lizenz": "CC BY 3.0", "datei": "Implantable cardioverter defibrillator chest X-ray.jpg"},
  "blutegel": {"autor": "Georgy Vinogradov", "lizenz": "CC BY 4.0", "datei": "European Medicinal Leech imported from iNaturalist photo 378486881 on 26 November 2024.jpg"},
  "pessare": {"autor": "Huckfinne", "lizenz": "Public Domain", "datei": "Pessaries.JPG"},
  "larynxmaske": {"autor": "Commons", "lizenz": "CC BY 3.0", "datei": "Laryngeal mask 100.jpg"},
  "schroepfglaeser": {"autor": "Wellcome Collection", "lizenz": "CC BY 4.0", "datei": "Cupping glasses. Wellcome L0007482.jpg"},
  "spaltlampe": {"autor": "Ben Schumin", "lizenz": "CC BY-SA 3.0", "datei": "Retina Group slit lamp (side view).jpg"},
  "hueft-tep": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "X-ray of pelvis with total arthroplasty.jpg"},
  "hueft-tep-luxation": {"autor": "Bill Rhodes", "lizenz": "CC BY 2.0", "datei": "Dislocated hip replacement.jpg"},
  "hormonspirale-roentgen": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Mirena IUD - Roe Becken ap.jpg"},
  "ilizarov": {"autor": "Pagemaker787", "lizenz": "CC BY-SA 4.0", "datei": "Ilizarov on right leg.jpg"},
  "wendl-tubus": {"autor": "Struppig taucher", "lizenz": "CC BY 4.0", "datei": "A Rüsch Wirupren Nasopharyngeal Airway displayed in the size 28 Ch.jpg"},
  "tips": {"autor": "Samir", "lizenz": "CC BY 3.0", "datei": "Fluoroscopic image of transjugular intrahepatic portosystemic shunt (TIPS) in progress.jpg"},
  "applanationstonometrie": {"autor": "Manimury", "lizenz": "Public Domain", "datei": "Goldmann mires.jpg"},
  "lvad-roentgen": {"autor": "7asmin", "lizenz": "CC BY-SA 3.0", "datei": "Röntgenbild nach Kunstherzimplantation.JPG"},
  "guedel-tubus": {"autor": "Commons", "lizenz": "CC BY-SA 2.0 FR", "datei": "Canule de Goedel 2.jpg"},
  "kapselendoskopie": {"autor": "Euchiasmus", "lizenz": "Public Domain", "datei": "CapsuleEndoscope.jpg"},
  "portkatheter": {"autor": "Petr Novák", "lizenz": "CC BY-SA 3.0", "datei": "Implanted port.jpg"},
  "portkatheter-roentgen": {"autor": "Pixman", "lizenz": "CC BY-SA 3.0", "datei": "Portkatheter Röntgen.JPG"},
  "da-vinci": {"autor": "Nimur", "lizenz": "CC BY-SA 3.0", "datei": "Laproscopic Surgery Robot.jpg"},
  "pinard-hoerrohr": {"autor": "AAMI2205", "lizenz": "CC BY-SA 3.0", "datei": "Pinardhorn.jpg"},
  "larynxtubus": {"autor": "Vavoor", "lizenz": "CC BY-SA 3.0", "datei": "Larynxtubus.jpg"},
  "reflexhammer": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Reflex hammer.jpg"},
  "otoskop": {"autor": "Grook Da Oger", "lizenz": "CC BY-SA 3.0", "datei": "Otoscope 001.jpg"},
  "butterfly-kanuele": {"autor": "Alin0Steglinski", "lizenz": "Public Domain", "datei": "Butterfly needle.png"},
  "knochenmarkstanze": {"autor": "Uwe Gille", "lizenz": "CC BY-SA 3.0", "datei": "Bone marrow biopsy needle.jpg"},
  "peak-flow-meter": {"autor": "Tomhannen", "lizenz": "Public Domain", "datei": "Peak flow meter horiz.jpg"},
  "dialysegeraet": {"autor": "Виталий Поспелов", "lizenz": "CC BY-SA 3.0", "datei": "Hemodialysis machine INNOVA.jpg"},
  "knie-tep": {"autor": "Manjunath Ramappa u. a.", "lizenz": "CC BY 2.0", "datei": "X-ray of knee prosthesis with overhang.jpg"},
  "marknagel": {"autor": "A. Bäumchen u. a.", "lizenz": "CC BY 4.0", "datei": "Bäumchen et al. Ann Biomed Eng (2026) Fig 7AC.jpg"},
  "schrittmacher-roentgen": {"autor": "Th. Zimmermann", "lizenz": "CC BY-SA 3.0 DE", "datei": "VVI Schrittmacher THWZ.jpg"},
  "mechanische-herzklappe": {"autor": "Z22", "lizenz": "CC BY-SA 4.0", "datei": "Mechanical heart valves.jpg"},
  "tavi-roentgen": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 4.0", "datei": "TAVI und Sklerose Aorta 91W - CR pa - 001.jpg"},
  "kavafilter": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 4.0", "datei": "Cavaschirm Vena cava inferior 61W - CR ap - 001.jpg"},
  "geburtszange": {"autor": "Science Museum Group", "lizenz": "CC BY-SA 4.0", "datei": "Copy of Chamberlen obstetric forceps 5.jpg"},
  "cusco-spekulum": {"autor": "Sarindam7", "lizenz": "CC BY-SA 4.0", "datei": "Cusco's selfretaining bivalve vaginal speculum open.jpg"},
  "verhuetungsstaebchen": {"autor": "Vera de Kok", "lizenz": "CC BY-SA 4.0", "datei": "Implanon 04.jpg"},
  "dermatoskop": {"autor": "Frank33", "lizenz": "CC BY-SA 3.0", "datei": "Dermatoscope1.JPG"},
  "mikrotom": {"autor": "Michal Maňas", "lizenz": "CC BY 4.0", "datei": "Electrical microtome.jpg"},
  "pulsoxymeter": {"autor": "Jakub T. Jankiewicz", "lizenz": "CC BY-SA 4.0", "datei": "Pulse oximeter on a finger.jpg"},
  "retina-oct": {"autor": "Commons", "lizenz": "CC BY 2.0", "datei": "Retina-OCT800.png"},
  "nabelschnurklemme": {"autor": "Commons", "lizenz": "CC BY-SA 3.0", "datei": "Umbical cord clamp 2005.jpg"},
  "schweitzer": {"autor": "Bundesarchiv", "lizenz": "CC BY-SA 3.0 DE", "datei": "Bundesarchiv Bild 183-D0116-0041-019, Albert Schweitzer.jpg"},
  "fleming": {"autor": "Imperial War Museum", "lizenz": "Public Domain", "datei": "Synthetic Production of Penicillin TR1468.jpg"},
  "alzheimer": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Alois Alzheimer 002.jpg"},
  "jenner": {"autor": "James Northcote", "lizenz": "Public Domain", "datei": "Edward Jenner by James Northcote.jpg"},
  "kocher": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Emil Theodor Kocher (slight 3x4 crop).jpg"},
  "koch": {"autor": "Commons", "lizenz": "Public Domain", "datei": "RobertKoch cropped.jpg"},
  "lister": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Joseph Lister 1902.jpg"},
  "pasteur": {"autor": "Paul Nadar", "lizenz": "Public Domain", "datei": "Louis Pasteur, foto av Paul Nadar, Crisco edit.jpg"},
  "curie": {"autor": "Henri Manuel", "lizenz": "Public Domain", "datei": "Marie Curie c. 1920s.jpg"},
  "ehrlich": {"autor": "Harris & Ewing", "lizenz": "Public Domain", "datei": "Paul Ehrlich 1915.jpg"},
  "freud": {"autor": "Max Halberstadt", "lizenz": "Public Domain", "datei": "Sigmund Freud, by Max Halberstadt (cropped).jpg"},
  "pawlow": {"autor": "National Library of Medicine", "lizenz": "Public Domain", "datei": "Ivan Pavlov NLM3.jpg"},
  "helmholtz": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Hermann von Helmholtz.jpg"},
  "behring": {"autor": "Fritz Schuhmann", "lizenz": "Public Domain", "datei": "Emil von Behring sitzend.jpg"},
  "roentgen": {"autor": "Erwin Hanfstaengl", "lizenz": "Public Domain", "datei": "Wilhelm Conrad Röntgen (1888-1900), 88374 p.jpg"},
  "banting": {"autor": "Louis Schmidt", "lizenz": "Public Domain", "datei": "F. G. Banting 1923.jpg"},
  "semmelweis": {"autor": "Borsos und Doctor", "lizenz": "Public Domain", "datei": "Borsos & Doctor Semmelweis Ignác cropped.jpg"},
  "nightingale": {"autor": "Henry Hering", "lizenz": "Public Domain", "datei": "Florence Nightingale (H Hering NPG x82368).jpg"},
  "virchow": {"autor": "National Library of Medicine", "lizenz": "Public Domain", "datei": "Rudolf Virchow NLM3.jpg"},
  "cajal": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Santiago Ramón y Cajal (1852-1934) portrait (restored).jpg"},
  "cushing": {"autor": "Wellcome Collection", "lizenz": "CC BY 4.0", "datei": "Harvey Williams Cushing 1938b.jpg"},
  "einthoven": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Willem Einthoven.jpg"},
  "sauerbruch": {"autor": "Bundesarchiv", "lizenz": "CC BY-SA 3.0 DE", "datei": "Bundesarchiv Bild 183-R45871, Prof. Dr. Ferdinand Sauerbruch.jpg"},
  "billroth": {"autor": "Erich Conrad", "lizenz": "Public Domain", "datei": "Theodor-Billroth-crop.jpg"},
  "charcot": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Jean-Martin Charcot.jpg"},
  "pettenkofer": {"autor": "Friedrich August von Kaulbach", "lizenz": "Public Domain", "datei": "Max von Pettenkofer5.jpg"},
  "erste-roentgenaufnahme": {"autor": "Wilhelm Conrad Röntgen", "lizenz": "Public Domain", "datei": "X-ray by Wilhelm Röntgen of Albert von Kölliker's hand - 18960123-02.jpg"},
  "laennec-stethoskop": {"autor": "Science Museum London", "lizenz": "CC BY-SA 2.0", "datei": "Laennecs stethoscope, c 1820. (9660576833).jpg"},
  "harvey-venenversuch": {"autor": "William Harvey", "lizenz": "Public Domain", "datei": "William Harvey (1578-1657) Venenbild.jpg"},
  "meissner-koerperchen": {"autor": "OpenStax", "lizenz": "CC BY 4.0", "datei": "514 Light Micrograph of a Meissner Corpuscle.jpg"},
  "hyaliner-knorpel": {"autor": "Catherine A. Bautista u. a.", "lizenz": "CC0", "datei": "Histology of deep zone of articular cartilage.jpg"},
  "kolonschleimhaut": {"autor": "Ed Uthman", "lizenz": "CC BY-SA 2.0", "datei": "Normal colonic mucosa.jpg"},
  "glatte-muskulatur": {"autor": "Juan Carlos Fonseca Mata", "lizenz": "CC BY-SA 4.0", "datei": "Smooth muscle - histology.jpg"},
  "spinalganglion": {"autor": "Merlin-UK", "lizenz": "CC BY-SA 3.0", "datei": "SFEC-2012-EXP-DOG-SPINAL GANGLION-H&E007.JPG"},
  "bronchiolus": {"autor": "Yale Rosen", "lizenz": "CC BY-SA 2.0", "datei": "Normal lung (5414785258).jpg"},
  "talgdruese": {"autor": "Kilbad", "lizenz": "Public Domain", "datei": "Insertion of sebaceous glands into hair shaft x10.jpg"},
  "eileiter-histo": {"autor": "Ed Uthman", "lizenz": "CC BY-SA 2.0", "datei": "Normal Fallopian Tube, Human.jpg"},
  "trachea-histo": {"autor": "Magscope", "lizenz": "CC BY-SA 4.0", "datei": "Trachea (mammal) histology cross-section low mag.png"},
  "schilddruese-histo": {"autor": "Uwe Gille", "lizenz": "CC BY-SA 3.0", "datei": "Thyroid-histology.jpg"},
  "thymus-histo": {"autor": "Tourbulence", "lizenz": "CC BY-SA 3.0", "datei": "Thymus.JPG"},
  "hassall-koerperchen": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Thymic corpuscle.jpg"},
  "langerhans-insel": {"autor": "Afferent", "lizenz": "CC BY-SA 3.0", "datei": "Human pancreatic islet.jpg"},
  "parotis-histo": {"autor": "Wbensmith", "lizenz": "CC BY 3.0", "datei": "WVSOM Parotid Gland1.JPG"},
  "nebenhoden-histo": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Epididymis high mag.jpg"},
  "megakaryozyt": {"autor": "Wbensmith", "lizenz": "CC BY 3.0", "datei": "WVSOM Megakaryocytes arrows.jpg"},
  "corpus-luteum": {"autor": "Ed Uthman", "lizenz": "CC BY-SA 2.0", "datei": "Human Ovary with Fully Developed Corpus Luteum.jpg"},
  "hodenkanaelchen": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Seminiferous tubule and sperm low mag.jpg"},
  "osteoklast": {"autor": "Cellpath", "lizenz": "CC BY-SA 3.0", "datei": "TRAPosteoclastculture.jpg"},
  "oozyte-follikel": {"autor": "Jpogi", "lizenz": "Public Domain", "datei": "Human ovarian follicle.jpg"},
  "brunner-druesen": {"autor": "Jpogi", "lizenz": "Public Domain", "datei": "Duodenum-brunner's glands.JPG"},
  "peyer-plaques": {"autor": "Plainpaper", "lizenz": "CC BY-SA 3.0", "datei": "Peyer's patch (improved color).jpg"},
  "glanzstreifen": {"autor": "S. Girod, Anton Becker", "lizenz": "CC BY 2.5", "datei": "Glanzstreifen.jpg"},
  "elastischer-knorpel": {"autor": "Berkshire Community College", "lizenz": "CC0", "datei": "Connective Tissue Elastic Cartilage (41855667361).jpg"},
  "purkinje-zelle": {"autor": "Lennart Rikk", "lizenz": "CC0", "datei": "Neurons (Purkinje cells).jpg"},
  "mastzelle": {"autor": "Makysm", "lizenz": "CC0", "datei": "Mastocyte.jpg"},
  "leberlaeppchen": {"autor": "P. Stanka", "lizenz": "CC BY-SA 4.0", "datei": "Leber Glisson (Ratte).jpg"},
  "antrum-schleimhaut": {"autor": "G. Carrasco, A. H. Corvalán", "lizenz": "CC BY 3.0", "datei": "Histology of normal antral mucosa.png"},
  "myelinscheide": {"autor": "Roadnottaken", "lizenz": "CC BY-SA 3.0", "datei": "Myelinated neuron.jpg"},
  "flimmerepithel-rem": {"autor": "Charles Daghlian", "lizenz": "Public Domain", "datei": "Bronchiolar epithelium 3 - SEM.jpg"},
  "placenta-makro": {"autor": "Drscholarnick", "lizenz": "CC0", "datei": "Healthy Placenta.jpg"},
  "steigbuegel": {"autor": "Welleschik", "lizenz": "CC BY-SA 3.0", "datei": "Stapes human ear.jpg"},
  "kniescheibe-knochen": {"autor": "Léo Testut", "lizenz": "Public Domain", "datei": "BackOfRightPatella.jpg"},
  "os-sphenoidale": {"autor": "Henry Vandyke Carter", "lizenz": "Public Domain", "datei": "Gray148.png"},
  "fersenbein": {"autor": "Léo Testut", "lizenz": "Public Domain", "datei": "LateralAspectOfRightCalcaneus.jpg"},
  "zirbeldruese": {"autor": "Difu Wu", "lizenz": "CC BY-SA 3.0", "datei": "Pineal.jpg"},
  "spermien": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Spermatozoa-human-3140x.jpg"},
  "meckel-divertikel": {"autor": "AFIP", "lizenz": "Public Domain", "datei": "Meckel's Diverticulum AFIP.jpg"},
  "vertebralis-angio": {"autor": "Lipothymia", "lizenz": "Public Domain", "datei": "Cerebral angiography, arteria vertebralis sinister injection.JPG"},
  "hippocampus": {"autor": "László Seress", "lizenz": "CC BY-SA 3.0", "datei": "Hippocampus and seahorse cropped.JPG"},
  "appendix-carcinoid": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Appendiceal carcinoid 1.JPG"},
  "papillarmuskelinfarkt": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Gross pathology of papillary muscle infarction.jpg"},
});
