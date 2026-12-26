// ============================================================
//  faelle/paket-03.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Schwerpunkt: Radiologie, Rheuma, Genetik, Endokrinologie und klinische Zeichen.
//  Gleicher Aufbau wie in faelle.js.

FAELLE.push(

  // ---------------------------------------------------------- Radiologie
  {
    id: "rachitis", fach: "Radiologie", loesung: "Rachitis",
    auch: ["Rachitis", "Vitamin-D-Mangel-Rachitis", "Vitamin-D-Mangel", "Englische Krankheit", "Osteomalazie im Kindesalter"],
    befund: ["Kinderhände im Röntgenbild, die Enden von Radius und Ulna sind becherförmig aufgetrieben", "Wachstumsfugen breit und unscharf"],
    merke: "Becherung, Ausfransung, breite Fuge. Tastbar als dickes Handgelenk und Rosenkranz an den Rippen.",
    dd: "Hypophosphatämische Rachitis, Hypophosphatasie, Skorbut, metaphysäre Dysplasie",
    mehr: "Der wachsende Knochen wird nicht mineralisiert, meist fehlt Vitamin D, seltener Kalzium. Kinder haben O-Beine, einen weichen Hinterkopf, Muskelschwäche und lernen spät laufen. Im Labor ist die alkalische Phosphatase hoch, das Phosphat niedrig und das Parathormon hoch. Säuglinge erhalten in Deutschland vorbeugend 400 bis 500 IE Vitamin D am Tag, bis zum zweiten erlebten Frühsommer. Spricht die Krankheit auf Vitamin D nicht an, denkt man an die X-chromosomale Form mit FGF23-Überschuss, dafür gibt es Burosumab."
  },
  {
    id: "lobaerpneumonie", fach: "Radiologie", loesung: "Lobärpneumonie",
    auch: ["Lobärpneumonie", "Pneumonie", "Lungenentzündung", "Mittellappenpneumonie", "bakterielle Pneumonie", "ambulant erworbene Pneumonie"],
    befund: ["Flächige Verschattung im rechten Mittelfeld (Pfeil)", "Sie betrifft den Mittellappen"],
    merke: "Herzrand rechts unscharf: Mittellappen. Zwerchfell unscharf: Unterlappen. Das ist das Silhouettenzeichen.",
    dd: "Atelektase, Lungenkarzinom, Lungeninfarkt, Pleuraerguss, Tuberkulose",
    mehr: "Häufigster Erreger ist Streptococcus pneumoniae. Typisch sind plötzlicher Beginn, Schüttelfrost, eitriger Auswurf und feinblasige klingende Rasselgeräusche. Das Risiko schätzt man mit CRB-65: Verwirrtheit, Atemfrequenz ab 30, niedriger Blutdruck, Alter ab 65. Leichte Fälle behandelt man mit Amoxicillin, schwere mit einem Betalaktam plus Makrolid. Fünf Tage reichen bei gutem Verlauf meist. Bei Rauchern über 50 Jahren sollte ein Kontrollbild nach einigen Wochen einen Tumor dahinter ausschließen."
  },
  {
    id: "pancoast-tumor", fach: "Radiologie", loesung: "Pancoast-Tumor",
    auch: ["Pancoast-Tumor", "Pancoasttumor", "Ausbrecherkrebs", "apikales Bronchialkarzinom", "Sulcus-superior-Tumor", "Lungenkarzinom", "Bronchialkarzinom"],
    befund: ["CT in Höhe der Lungenspitzen", "Rundliche Raumforderung rechts, sie reicht bis an die Brustwand"],
    merke: "Schulterschmerz plus Horner-Syndrom bei Rauchern: Lungenspitze ansehen.",
    dd: "Tuberkulose der Lungenspitze, Metastase, Neurinom, Pleurakuppenschwiele",
    mehr: "Der Tumor wächst aus der Lungenspitze in Brustwand, unteren Armplexus und Grenzstrang. Daher kommen Schmerzen an der Innenseite des Arms, Schwäche der kleinen Handmuskeln und enge Pupille mit hängendem Lid. Husten fehlt oft lange, viele werden zuerst orthopädisch behandelt. Meist ist es ein nicht kleinzelliges Karzinom. Im Röntgenbild wird der Tumor leicht von Schlüsselbein und erster Rippe verdeckt, ein MRT zeigt den Plexus. Standard ist Radiochemotherapie, danach wenn möglich die Operation."
  },
  {
    id: "lungenoedem", fach: "Radiologie", loesung: "Kardiales Lungenödem",
    auch: ["Lungenödem", "kardiales Lungenödem", "Lungenstauung", "dekompensierte Herzinsuffizienz", "kardiogenes Lungenödem", "alveoläres Lungenödem", "akute Herzinsuffizienz"],
    befund: ["Beidseitige, fleckig-wolkige Verschattungen (Kreis)", "Kleine Pleuraergüsse in den Winkeln (Pfeil)"],
    merke: "Umverteilung nach oben, Kerley-B-Linien, dann Schmetterlingsödem.",
    dd: "ARDS, Pneumonie beidseits, Lungenblutung, Überwässerung bei Niereninsuffizienz",
    mehr: "Der Druck in den Lungenvenen presst Flüssigkeit erst in das Zwischengewebe, dann in die Alveolen. Auslöser sind Infarkt, hypertensive Krise, Vorhofflimmern, Klappenfehler und weggelassene Medikamente. Der Patient sitzt aufrecht, ist kaltschweißig und hustet schaumiges Sekret. Behandelt wird mit Oberkörperhochlage, Sauerstoff bei Mangel, CPAP, Furosemid i.v. und Nitraten, wenn der Blutdruck es erlaubt. Morphin wird nicht mehr routinemäßig gegeben. Immer nach der Ursache suchen: EKG, Troponin, Echokardiographie."
  },
  {
    id: "ards", fach: "Radiologie", loesung: "ARDS (akutes Lungenversagen)",
    auch: ["ARDS", "akutes Lungenversagen", "Schocklunge", "Acute Respiratory Distress Syndrome", "akutes Atemnotsyndrom"],
    befund: ["Dichte, beidseitige Verschattungen aller Lungenfelder", "Beatmungsschlauch und Magensonde liegen"],
    merke: "Weiße Lunge ohne Herzinsuffizienz, Beginn innerhalb einer Woche nach dem Auslöser.",
    dd: "Kardiales Lungenödem, Lungenblutung, beidseitige Pneumonie, akute interstitielle Pneumonie",
    mehr: "Entzündung macht die Kapillaren undicht, eiweißreiche Flüssigkeit füllt die Alveolen, hyaline Membranen entstehen. Auslöser sind Pneumonie, Sepsis, Aspiration, Pankreatitis und Trauma. Die Berlin-Definition teilt nach dem Quotienten aus PaO2 und FiO2 ein: unter 300 mild, unter 200 mittel, unter 100 schwer. Wichtig ist die schonende Beatmung mit 6 ml pro Kilogramm idealem Körpergewicht und begrenztem Druck. Bei schwerem ARDS hilft Bauchlage für mindestens 16 Stunden, im Extremfall die ECMO."
  },
  {
    id: "bronchiektasen", fach: "Radiologie", loesung: "Bronchiektasen",
    auch: ["Bronchiektasen", "Bronchiektasie", "Bronchiectasis", "Bronchiektasen im CT"],
    befund: ["Aufgeweitete Bronchien mit dicker Wand, längs und quer angeschnitten (weiße Pfeile)", "Der Bronchus ist weiter als die Arterie daneben"],
    merke: "Siegelringzeichen im CT. Maulvoller, dreischichtiger Auswurf am Morgen.",
    dd: "COPD, zystische Fibrose, Lungenfibrose mit Traktionsbronchiektasen, chronische Bronchitis",
    mehr: "Entzündung und Schleimstau zerstören die Bronchialwand, sie bleibt dauerhaft weit. Ursachen sind frühere schwere Infekte, Mukoviszidose, primäre ziliäre Dyskinesie, Antikörpermangel und die allergische Aspergillose. Mit Situs inversus und Nebenhöhlenentzündung heißt das Kartagener-Syndrom. Die Abklärung umfasst Immunglobuline, Schweißtest und Sputumkultur. Tägliche Atemphysiotherapie mit Sekretlösung ist die Grundlage. Bei drei oder mehr Schüben im Jahr hilft Azithromycin, neu ist Brensocatib. Starkes Bluthusten wird embolisiert."
  },
  {
    id: "fallot-tetralogie", fach: "Radiologie", loesung: "Fallot-Tetralogie",
    auch: ["Fallot-Tetralogie", "Fallotsche Tetralogie", "Fallot", "TOF", "Holzschuhherz", "Tetralogie von Fallot"],
    befund: ["Röntgenthorax eines Kindes", "Angehobene Herzspitze bei schmaler Herzbucht, Form wie ein Holzschuh"],
    merke: "Pulmonalstenose, rechtsventrikuläre Hypertrophie, reitende Aorta, Ventrikelseptumdefekt.",
    dd: "Transposition der großen Arterien, Pulmonalatresie, Trikuspidalatresie",
    mehr: "Häufigster zyanotischer Herzfehler nach dem Säuglingsalter. Wie blau das Kind ist, hängt von der Enge der Ausflussbahn ab. Bei hypoxämischen Anfällen verkrampft sie sich, das Kind wird tiefblau, das Geräusch leiser. Hocken erhöht den Körperwiderstand und hilft, der Arzt drückt die Knie an die Brust, gibt Sauerstoff, Morphin und Betablocker. Operiert wird im ersten Lebensjahr. Später drohen Pulmonalinsuffizienz und Rhythmusstörungen, deshalb bleibt die Kontrolle lebenslang. Oft besteht eine Mikrodeletion 22q11."
  },
  {
    id: "transposition", fach: "Radiologie", loesung: "Transposition der großen Arterien",
    auch: ["Transposition der großen Arterien", "TGA", "Transposition", "Transposition der großen Gefäße", "d-TGA"],
    befund: ["Schmales oberes Mediastinum", "Herz wie ein auf der Seite liegendes Ei"],
    merke: "Neugeborenes blau in den ersten Stunden, Sauerstoff hilft nicht: Prostaglandin E1 anhängen.",
    dd: "Fallot-Tetralogie, Pulmonalatresie, persistierende pulmonale Hypertonie, Lungenerkrankung",
    mehr: "Die Aorta entspringt aus der rechten, die Pulmonalarterie aus der linken Kammer. Beide Kreisläufe laufen parallel, das Kind überlebt nur durch Verbindungen wie Ductus arteriosus oder Foramen ovale. Prostaglandin hält den Ductus offen, bei Bedarf erweitert man das Vorhofseptum mit einem Ballon (Rashkind-Manöver). In den ersten zwei Lebenswochen folgt die arterielle Switch-Operation, bei der auch die Herzkranzgefäße versetzt werden. Das Pulsoxymetrie-Screening nach der Geburt entdeckt den Fehler früh."
  },
  {
    id: "spannungspneumothorax", fach: "Radiologie", loesung: "Spannungspneumothorax",
    auch: ["Spannungspneumothorax", "Spannungspneu", "Pneumothorax", "Ventilpneumothorax"],
    befund: ["Linke Brustkorbhälfte schwarz ohne Lungenzeichnung (Pfeil)", "Herz und Mediastinum sind zur Gegenseite verdrängt"],
    merke: "Dieses Röntgenbild sollte es nicht geben. Spannungspneu ist eine klinische Diagnose und wird sofort entlastet.",
    dd: "Einfacher Pneumothorax, große Bulla, Perikardtamponade, Atelektase der Gegenseite",
    mehr: "Luft gelangt bei jeder Einatmung in den Pleuraspalt und kommt nicht mehr heraus. Der Druck klemmt die Hohlvenen ab, der Kreislauf bricht zusammen. Zeichen sind Atemnot, fehlendes Atemgeräusch, hypersonorer Klopfschall, gestaute Halsvenen und Schock. Bei Beatmung steigt plötzlich der Beatmungsdruck. Entlastet wird mit einer langen, dicken Kanüle im 4. oder 5. Zwischenrippenraum vor der mittleren Axillarlinie oder im 2. in der Medioklavikularlinie, sicherer mit einer Minithorakotomie. Danach folgt die Drainage."
  },
  {
    id: "seropneumothorax", fach: "Radiologie", loesung: "Hydropneumothorax",
    auch: ["Hydropneumothorax", "Seropneumothorax", "Hämatopneumothorax", "Pyopneumothorax", "Fluidopneumothorax"],
    befund: ["Rechts schnurgerader, waagrechter Flüssigkeitsspiegel", "Darüber Luft ohne Lungenzeichnung (Pfeil)"],
    merke: "Gerader Spiegel: Luft und Flüssigkeit. Ein Erguss allein steigt seitlich bogenförmig an.",
    dd: "Pleuraerguss, Lungenabszess, Hiatushernie, Empyem",
    mehr: "Der bogenförmige Rand eines Ergusses entsteht nur, wenn keine Luft im Pleuraspalt ist. Kommt Luft dazu, stellt sich die Flüssigkeit waagrecht ein. Ursachen sind Trauma, Punktion, geplatzter Abszess, Ösophagusruptur nach Erbrechen (Boerhaave-Syndrom) und Tuberkulose. Die Flüssigkeit wird untersucht: Blut, Eiter, pH-Wert, Amylase. In der Regel braucht es eine Drainage. Bei mehr als 1500 ml Blut sofort oder anhaltend über 200 ml pro Stunde wird operiert."
  },
  {
    id: "pleuraerguss", fach: "Radiologie", loesung: "Pleuraerguss",
    auch: ["Pleuraerguss", "Hydrothorax", "Pleuraerguß", "massiver Pleuraerguss", "Rippenfellerguss"],
    befund: ["Gleichmäßige Verschattung der linken unteren und mittleren Brustkorbhälfte", "Oberer Rand steigt zur Seite hin an"],
    merke: "Im Stehen sieht man ab etwa 200 ml etwas, im Schall schon ab 20 bis 50 ml. Klopfschall gedämpft, Atemgeräusch weg.",
    dd: "Atelektase, Lobärpneumonie, Zwerchfellhochstand, Zustand nach Pneumonektomie",
    mehr: "Nach den Light-Kriterien unterscheidet man Transsudat und Exsudat anhand von Eiweiß und LDH. Transsudate entstehen bei Herzinsuffizienz, Leberzirrhose und nephrotischem Syndrom, Exsudate bei Infektion, Tumor, Embolie und Rheuma. Ein pH-Wert unter 7,2 oder Eiter bei Pneumonie bedeutet: Drainage. Punktiert wird unter Schallkontrolle am Oberrand der Rippe, denn am Unterrand laufen Gefäße und Nerv. Mehr als 1,5 Liter auf einmal erhöhen das Risiko für ein Reexpansionsödem."
  },
  {
    id: "atelektase", fach: "Radiologie", loesung: "Atelektase der rechten Lunge",
    auch: ["Atelektase", "Totalatelektase", "Lungenatelektase", "Atelektase der rechten Lunge", "Lungenkollaps"],
    befund: ["Rechte Brustkorbhälfte überwiegend verschattet", "Trachea und Herz sind zur kranken Seite gezogen"],
    merke: "Atelektase zieht, Erguss schiebt.",
    dd: "Pleuraerguss, Pneumonie, Zustand nach Pneumonektomie, Pancoast-Tumor",
    mehr: "Lungengewebe ist nicht belüftet und fällt zusammen. Bei Erwachsenen verlegt oft ein Tumor den Bronchus, bei Kindern ein Fremdkörper, nach Operationen zäher Schleim. Bei Beatmeten liegt der Tubus manchmal zu tief im rechten Hauptbronchus. Kompressionsatelektasen entstehen durch Erguss oder Pneumothorax. Die Bronchoskopie zeigt und beseitigt die Ursache. Vorbeugend wirken Schmerztherapie, frühe Mobilisation und Atemtraining. Bei Frühgeborenen fehlt Surfactant."
  },
  {
    id: "lungenabszess", fach: "Radiologie", loesung: "Lungenabszess",
    auch: ["Lungenabszess", "Lungenabszeß", "abszedierende Pneumonie", "Abszess der Lunge"],
    befund: ["CT: dickwandige Höhle in der rechten Lunge (Pfeil)", "Innen Luft über Flüssigkeit"],
    merke: "Faulig riechender Auswurf, schlechte Zähne, Alkohol: Aspiration mit Anaerobiern.",
    dd: "Zerfallendes Karzinom, Tuberkulose, Granulomatose mit Polyangiitis, Aspergillom, Pleuraempyem",
    mehr: "Meist entsteht er nach Aspiration im Liegen, bevorzugt im rechten Unterlappen oben oder im hinteren Oberlappen. Weitere Wege sind Bronchusverschluss durch Tumor und septische Embolien, etwa bei Trikuspidalendokarditis. Beteiligt sind Mundanaerobier, Streptokokken, Klebsiella und Staphylokokken. Die meisten heilen mit Ampicillin/Sulbactam über mehrere Wochen, bis das Bild sich bessert. Drainiert wird nur, wenn das nicht reicht. Eine Bronchoskopie sucht nach Tumor oder Fremdkörper."
  },
  {
    id: "lungenkarzinom", fach: "Radiologie", loesung: "Peripheres Lungenkarzinom",
    auch: ["Lungenkarzinom", "Bronchialkarzinom", "Lungenkrebs", "Lungenrundherd", "peripheres Bronchialkarzinom", "Lungentumor", "Rundherd"],
    befund: ["Rundherd im linken Oberlappen, vermessen von der Brustwand", "Rand unregelmäßig"],
    merke: "Ein Rundherd bei Rauchern ist ein Karzinom, bis das Gegenteil bewiesen ist. Alte Bilder zum Vergleich holen.",
    dd: "Metastase, Granulom, Hamartom, Tuberkulom, Karzinoid",
    mehr: "Lungenkrebs ist die häufigste Krebstodesursache bei Männern. Peripher sitzt meist das Adenokarzinom, auch bei Nichtrauchern. Verdächtig sind Größe über 8 mm, Ausläufer (Corona radiata) und Wachstum. Nach CT, PET-CT und Gewebeprobe bestimmt man Treibermutationen wie EGFR, ALK, ROS1 und KRAS sowie PD-L1. Frühe Stadien werden operiert oder stereotaktisch bestrahlt, je nach Stadium mit Immun- oder zielgerichteter Therapie. Ein CT-Screening mit niedriger Dosis senkt bei starken Rauchern die Sterblichkeit."
  },
  {
    id: "lungenmetastasen", fach: "Radiologie", loesung: "Lungenmetastasen",
    auch: ["Lungenmetastasen", "Lungenfiliae", "pulmonale Metastasen", "Lungenmetastase", "Metastasen der Lunge", "Lungenrundherde"],
    befund: ["Unzählige rundliche Verschattungen in beiden Lungen, unten mehr als oben", "Rechts ein Portsystem für die Chemotherapie"],
    merke: "Viele Kugeln verschiedener Größe: Metastasen. Große runde heißen Golfballmetastasen, typisch für Niere und Keimzelltumor.",
    dd: "Miliartuberkulose, Sarkoidose, septische Embolien, Pilzpneumonie, Silikose",
    mehr: "Tumorzellen bleiben im ersten Kapillarbett hängen, für viele Organe ist das die Lunge. Häufige Quellen sind Darm, Niere, Mamma, Kopf-Hals, Melanom und Sarkome. Hier war es ein Pankreaskarzinom. Weil die Durchblutung unten stärker ist, sitzen dort mehr Herde. Einzelne Metastasen von Darmkrebs, Nierenkrebs oder Sarkom kann man entfernen oder stereotaktisch bestrahlen. Sonst richtet sich die Behandlung nach dem Ursprungstumor. Keimzelltumoren sind auch mit Lungenmetastasen heilbar."
  },
  {
    id: "obere-einflussstauung", fach: "Radiologie", loesung: "Obere Einflussstauung (Vena-cava-superior-Syndrom)",
    auch: ["obere Einflussstauung", "Vena-cava-superior-Syndrom", "V.-cava-superior-Syndrom", "Mediastinaltumor", "Cava-superior-Syndrom", "VCSS"],
    befund: ["CT mit großer Raumforderung rechts hilär und mediastinal (Kreis)", "Sie drückt auf die obere Hohlvene"],
    merke: "Geschwollenes Gesicht am Morgen, volle Venen an Hals und Brust: CT.",
    dd: "Angioödem, Herzinsuffizienz, Nephrotisches Syndrom, Katheterthrombose",
    mehr: "Häufigste Ursachen sind das kleinzellige und das nicht kleinzellige Lungenkarzinom sowie Lymphome, zunehmend auch Thrombosen an Kathetern und Schrittmachersonden. Typisch sind Schwellung von Gesicht und Armen, Kopfschmerz beim Bücken und sichtbare Umgehungskreisläufe. Gefährlich sind Hirnödem und Enge der Atemwege. Oberkörper hochlagern, Gewebeprobe möglichst vor der Bestrahlung. Ein Stent hilft am schnellsten. Lymphom und kleinzelliges Karzinom sprechen rasch auf Chemotherapie an."
  },
  {
    id: "thymom", fach: "Radiologie", loesung: "Thymom",
    auch: ["Thymom", "Thymustumor", "Mediastinaltumor", "vorderer Mediastinaltumor"],
    befund: ["CT mit umrandeter Raumforderung im vorderen Mediastinum links", "Sie liegt vor den großen Gefäßen"],
    merke: "Vorderes Mediastinum: die vier T. Thymom, Teratom, (Terrible) Lymphom, Thyreoidea.",
    dd: "Lymphom, Teratom, retrosternale Struma, Thymuskarzinom, Thymushyperplasie",
    mehr: "Der Tumor geht vom Epithel des Thymus aus. Etwa ein Drittel der Betroffenen hat eine Myasthenia gravis, umgekehrt findet man bei 10 bis 15 % der Myasthenien ein Thymom. Deshalb bekommt jeder mit Myasthenie ein CT oder MRT des Brustkorbs. Weitere Begleiter sind Erythroblastopenie und Antikörpermangel (Good-Syndrom). Acetylcholinrezeptor-Antikörper bestimmt man vor jeder Operation, sonst droht eine Krise. Die vollständige Entfernung ist entscheidend. Auch spät treten Rückfälle auf."
  },
  {
    id: "pneumomediastinum", fach: "Radiologie", loesung: "Pneumomediastinum",
    auch: ["Pneumomediastinum", "Mediastinalemphysem", "Luft im Mediastinum"],
    befund: ["Feine Luftstreifen entlang der Mediastinalränder", "Zusätzlich kleiner Pneumothorax rechts (Pfeil)"],
    merke: "Knirschen im Takt des Herzschlags: Hamman-Zeichen.",
    dd: "Pneumothorax, Pneumoperikard, Mach-Effekt, Ösophagusruptur",
    mehr: "Luft wandert von geplatzten Alveolen entlang der Bronchien ins Mediastinum (Macklin-Effekt), etwa bei Asthma, Husten, Pressen, Tauchen oder Drogen, die mit Druck inhaliert werden. Diese Form heilt mit Schonung und Schmerzmitteln von selbst. Gefährlich ist Luft aus einem Riss der Speiseröhre oder der Trachea, also nach heftigem Erbrechen, Endoskopie oder Trauma. Dann folgt sofort ein CT mit Kontrastmittelschluck. Hier entstand sie nach einem Mountainbike-Unfall mit Bruch der ersten Rippe."
  },
  {
    id: "hautemphysem", fach: "Radiologie", loesung: "Hautemphysem",
    auch: ["Hautemphysem", "subkutanes Emphysem", "Weichteilemphysem", "Subkutanemphysem", "Lungenkontusion"],
    befund: ["Streifige Luftansammlungen in den Weichteilen der rechten Brustwand", "Die rechte Lunge ist zusätzlich verschattet, passend zu einer Lungenkontusion"],
    merke: "Knistern unter den Fingern wie Schnee: nach Pneumothorax, Trachea- oder Ösophagusriss suchen.",
    dd: "Gasbrand, Muskelzeichnung, Zustand nach Thorakoskopie, Pneumomediastinum",
    mehr: "Luft tritt durch verletztes Gewebe in das Unterhautfett. Häufigste Ursache ist ein Pneumothorax bei Rippenbrüchen oder eine schlecht liegende Drainage. Die Luft zeichnet die Fasern des Brustmuskels nach und verdeckt im Röntgenbild einen Pneumothorax, das CT klärt das. Gefährlich wird sie selten, etwa wenn sie am Hals die Atemwege einengt. Mit Fieber und starkem Schmerz denkt man an Gasbrand. Behandelt wird die Quelle, die Luft resorbiert sich in Tagen."
  },
  {
    id: "lungenfibrose", fach: "Radiologie", loesung: "Idiopathische pulmonale Fibrose",
    auch: ["Lungenfibrose", "idiopathische pulmonale Fibrose", "IPF", "idiopathische Lungenfibrose", "interstitielle Lungenerkrankung", "UIP"],
    befund: ["Streifig-netzige Zeichnung, vor allem in den Unterfeldern", "Die Lungen wirken klein"],
    merke: "Knisterrasseln wie Klettverschluss, trockener Husten, Trommelschlegelfinger.",
    dd: "Asbestose, Kollagenose mit Lungenbefall, exogen-allergische Alveolitis, Medikamentenschaden",
    mehr: "Betroffen sind vor allem Männer über 60 Jahre, meist ehemalige Raucher. Im CT sieht man Honigwaben am Lungenrand unten, das Muster heißt UIP. In der Lungenfunktion sind Vitalkapazität und Diffusion vermindert, der Tiffeneau-Index normal. Vor der Diagnose schließt man Vogelhaltung, Asbest, Rheuma, Amiodaron und Methotrexat aus. Nintedanib und Pirfenidon bremsen den Verlust, neu ist Nerandomilast. Kortison schadet. Akute Verschlechterungen sind oft tödlich, heilen kann nur die Transplantation."
  },
  {
    id: "azygoslappen", fach: "Radiologie", loesung: "Lobus venae azygos",
    auch: ["Lobus venae azygos", "Azygoslappen", "Azygos-Lappen", "Lobus azygos"],
    befund: ["Feine, bogenförmige Linie im rechten Oberfeld (kleine Pfeile)", "An ihrem unteren Ende ein tropfenförmiger Schatten, die Vena azygos (großer Pfeil)"],
    merke: "Linie mit Tropfen rechts oben: harmlose Variante.",
    dd: "Bulla, Pleuraschwiele, Narbe, Pneumothorax",
    mehr: "Beim Embryo wandert die Vena azygos normalerweise über die Lungenspitze nach innen. Bleibt sie zurück, schneidet sie sich in die Lunge ein und nimmt vier Pleurablätter mit. So entsteht ein zusätzlicher Spalt, aber kein echter Lappen mit eigenem Bronchus. Etwa einer von 200 Menschen hat ihn. Er braucht keine Behandlung. Man sollte ihn kennen, um ihn nicht mit einer Bulla oder einem Abszess zu verwechseln, und der Chirurg sollte ihn vor einer Thorakoskopie kennen."
  },
  {
    id: "halsrippe", fach: "Radiologie", loesung: "Halsrippe",
    auch: ["Halsrippe", "Halsrippen", "zervikale Rippe", "Thoracic-outlet-Syndrom", "TOS"],
    befund: ["Beidseits zusätzliche Rippen am 7. Halswirbel", "Sie liegen oberhalb der ersten Brustrippe"],
    merke: "Querfortsatz zeigt nach unten: Halswirbel. Nach oben: Brustwirbel. So erkennt man, wohin die Rippe gehört.",
    dd: "Verlängerter Querfortsatz C7, erste Rippe, Klavikulafraktur mit Kallus",
    mehr: "Etwa jeder Hundertste hat eine Halsrippe, meist ohne Beschwerden. Sie kann mit einem Band zur ersten Rippe den Plexus und die A. subclavia einengen, das ist eine Form des Thoracic-outlet-Syndroms. Dann kribbelt der Kleinfingerrand bei Überkopfarbeit, die Hand wird schwach oder blass. Beim Adson-Test verschwindet der Puls. Durch die Enge kann ein Aneurysma mit Embolien in die Finger entstehen. Erst kommt Physiotherapie, bei Gefäßschaden oder Lähmung die Resektion."
  },
  {
    id: "panzerherz", fach: "Radiologie", loesung: "Pericarditis calcarea (Panzerherz)",
    auch: ["Panzerherz", "Pericarditis calcarea", "Pericarditis constrictiva", "konstriktive Perikarditis", "Perikardverkalkung", "verkalktes Perikard"],
    befund: ["Grobe, helle Verkalkungen, die dem linken Herzrand folgen", "Herz nicht wesentlich vergrößert"],
    merke: "Gestaute Halsvenen, die beim Einatmen weiter anschwellen (Kussmaul-Zeichen), kleines Herz: Konstriktion.",
    dd: "Verkalktes Ventrikelaneurysma, Klappenverkalkung, Pleuraschwiele, restriktive Kardiomyopathie",
    mehr: "Nach einer Entzündung vernarbt und verkalkt das Perikard und lässt die Kammern nicht mehr ausreichend füllen. Weltweit ist Tuberkulose die häufigste Ursache, bei uns Herzoperation, Bestrahlung und virale Perikarditis. Es entstehen Aszites, Stauungsleber und Beinödeme, der Aszites ist oft stärker als die Ödeme. Im Herzkatheter zeigt sich das Dip-Plateau-Muster. Die restriktive Kardiomyopathie sieht ähnlich aus, dort ist BNP deutlich höher. Heilend ist die operative Entfernung des Perikards."
  },
  {
    id: "atemnotsyndrom-neugeborenes", fach: "Radiologie", loesung: "Atemnotsyndrom des Frühgeborenen",
    auch: ["Atemnotsyndrom des Frühgeborenen", "Atemnotsyndrom", "IRDS", "ANS", "Surfactantmangel", "hyaline Membranen", "Atemnotsyndrom des Neugeborenen", "Surfactant-Mangel"],
    befund: ["Beide Lungen milchig, feinkörnig getrübt", "Luftgefüllte Bronchien heben sich davon ab"],
    merke: "Frühgeborenes mit Stöhnen, Nasenflügeln, Einziehungen und weißer Lunge.",
    dd: "Neugeborenenpneumonie mit B-Streptokokken, Transiente Tachypnoe, Mekoniumaspiration, Pneumothorax",
    mehr: "Vor der 34. Woche fehlt Surfactant, die Alveolen fallen beim Ausatmen zusammen. Dieses Kind kam mit 29 Wochen zur Welt. Droht eine Frühgeburt, erhält die Mutter zweimal Betamethason im Abstand von 24 Stunden, das beschleunigt die Lungenreife. Das Kind bekommt früh CPAP und bei Bedarf Surfactant über einen dünnen Schlauch (LISA). Zu viel Sauerstoff schadet Augen und Lunge. Spätfolge ist die bronchopulmonale Dysplasie."
  },
  {
    id: "zwerchfellhernie", fach: "Radiologie", loesung: "Angeborene Zwerchfellhernie",
    auch: ["Zwerchfellhernie", "angeborene Zwerchfellhernie", "kongenitale Zwerchfellhernie", "Enterothorax", "Zwerchfelldefekt", "Bochdalek-Hernie"],
    befund: ["Neugeborenes: lufthaltige Darmschlingen im rechten Brustkorb", "Herz und Magensonde sind zur Gegenseite verlagert"],
    merke: "Eingefallener Bauch, Atemnot, Darmgeräusche im Brustkorb: nicht mit der Maske beatmen, sofort intubieren.",
    dd: "Zystische Lungenfehlbildung, Pneumothorax, Lungensequester, Dextrokardie",
    mehr: "Eine Lücke im Zwerchfell lässt Bauchorgane in den Brustkorb treten, in etwa 85 % links, hier rechts. Die Lungen bleiben klein, das bestimmt die Prognose. Meist zeigt es schon der Pränatalschall, dann wird in einem Zentrum entbunden. Maskenbeatmung bläht den Darm und verdrängt die Lunge weiter. Eine Magensonde entlastet. Gefährlich ist die pulmonale Hypertonie, manchmal braucht es eine ECMO. Erst wenn das Kind stabil ist, wird die Lücke operativ verschlossen."
  },
  {
    id: "krupp", fach: "Radiologie", loesung: "Pseudokrupp (Kirchturmzeichen)",
    auch: ["Pseudokrupp", "Krupp", "stenosierende Laryngitis", "Krupp-Syndrom", "Kirchturmzeichen", "Laryngitis subglottica", "stenosierende Laryngotracheitis", "subglottische Laryngitis"],
    befund: ["Halsaufnahme von vorn: Luftröhre unter den Stimmbändern spitz zulaufend (Pfeil)", "Form wie ein Kirchturm"],
    merke: "Bellender Husten in der Nacht, Heiserkeit, Stridor beim Einatmen. Kind ist meist wenig krank.",
    dd: "Epiglottitis, Fremdkörper, bakterielle Tracheitis, Diphtherie",
    mehr: "Parainfluenzaviren lassen die Schleimhaut unterhalb der Stimmbänder anschwellen. Betroffen sind Kinder zwischen 6 Monaten und 3 Jahren. Die Diagnose stellt man klinisch, ein Röntgenbild ist nicht nötig. Beruhigen ist wichtig, denn Weinen verstärkt die Enge, kühle Luft tut gut. Jedes Kind mit Krupp profitiert von einer Einzeldosis Dexamethason oder Prednisolon. Bei Stridor in Ruhe inhaliert es Adrenalin und wird danach mehrere Stunden beobachtet."
  },
  {
    id: "epiglottitis", fach: "Radiologie", loesung: "Epiglottitis (Daumenzeichen)",
    auch: ["Epiglottitis", "akute Epiglottitis", "Daumenzeichen", "Kehldeckelentzündung", "Epiglottitis acuta", "thumb sign"],
    befund: ["Seitliche Halsaufnahme: dicker, plumper Kehldeckel (Pfeil)", "Er sieht aus wie ein Daumenabdruck"],
    merke: "Hohes Fieber, Speichelfluss, kloßige Sprache, sitzt nach vorn gebeugt: nicht in den Mund schauen.",
    dd: "Pseudokrupp, Peritonsillarabszess, Retropharyngealabszess, Angioödem",
    mehr: "Früher löste meist Haemophilus influenzae Typ b die Krankheit bei Kleinkindern aus, seit der Impfung ist sie selten und trifft eher Erwachsene. Die Schwellung kann den Atemweg in Stunden verschließen. Kinder bleiben beim Elternteil sitzen, Racheninspektion, Blutabnahme und Hinlegen sind tabu. Intubiert wird im OP mit Koniotomiebereitschaft. Danach gibt man Cefotaxim oder Ceftriaxon. Enge Kontaktpersonen ungeimpfter Kleinkinder erhalten bei Hib Rifampicin."
  },
  {
    id: "osteopetrose", fach: "Radiologie", loesung: "Osteopetrose (Marmorknochenkrankheit)",
    auch: ["Osteopetrose", "Marmorknochenkrankheit", "Morbus Albers-Schönberg", "Albers-Schönberg", "Marmorknochen"],
    befund: ["Becken und Oberschenkelknochen auffallend weiß und dicht", "Markraum und Rinde sind kaum zu unterscheiden"],
    merke: "Knochen wie Marmor: hart, aber spröde.",
    dd: "Osteoblastische Metastasen, Fluorose, Myelofibrose, renale Osteopathie",
    mehr: "Osteoklasten bauen den Knochen nicht ab, oft fehlt ihnen Säure durch Defekte in CLCN7 oder TCIRG1. Die milde Form der Erwachsenen wird dominant vererbt und fällt durch Brüche, Osteomyelitis des Kiefers oder zufällig auf. Die schwere Form des Säuglings verdrängt das Knochenmark, es kommt zu Anämie, großer Milz und Erblindung durch enge Nervenkanäle. Dann hilft nur die Stammzelltransplantation, denn Osteoklasten stammen aus dem Blut. Brüche heilen langsam, Schrauben halten schlecht."
  },
  {
    id: "osteogenesis-imperfecta", fach: "Radiologie", loesung: "Osteogenesis imperfecta",
    auch: ["Osteogenesis imperfecta", "Glasknochenkrankheit", "Glasknochen", "OI"],
    befund: ["Stark verbogene, dünne Unterarmknochen", "Kalkarmer Knochen mit alten Verformungen"],
    merke: "Viele Brüche, blaue Skleren, Schwerhörigkeit, bröselige Zähne.",
    dd: "Kindesmisshandlung, Rachitis, juvenile Osteoporose, Hypophosphatasie",
    mehr: "Meist ist das Kollagen Typ I verändert, durch Mutationen in COL1A1 oder COL1A2, autosomal-dominant. Typ I verläuft mild, Typ II ist vor oder kurz nach der Geburt tödlich, Typ III verformt stark, Typ IV liegt dazwischen. Dieser 24-Jährige hatte über hundert Brüche. Bei Kindern mit unklaren Frakturen muss man Misshandlung und Glasknochen voneinander unterscheiden. Bisphosphonate erhöhen die Knochendichte, Teleskopnägel stabilisieren lange Knochen, Krankengymnastik und Schwimmen stärken die Muskulatur."
  },
  {
    id: "osteomyelitis", fach: "Radiologie", loesung: "Osteomyelitis des Vorfußes",
    auch: ["Osteomyelitis", "Knochenentzündung", "Knochenmarkentzündung", "Osteitis", "Fußosteomyelitis", "diabetischer Fuß"],
    befund: ["Mittelfußköpfchen und Zehenknochen teilweise aufgelöst", "Unscharfe, zerstörte Ränder an mehreren Strahlen"],
    merke: "Sonde stößt im Geschwür auf Knochen: Osteomyelitis. Das Röntgenbild hinkt zwei Wochen hinterher.",
    dd: "Charcot-Fuß, Gicht, Metastase, Osteonekrose",
    mehr: "Bei Erwachsenen dringen Bakterien meist aus einem Geschwür, einer Operation oder einem offenen Bruch ein, bei Kindern über das Blut in die Metaphyse. Häufigster Erreger ist Staphylococcus aureus, bei Sichelzellkrankheit auch Salmonellen. Früh zeigt nur das MRT das Ödem. Vor dem Antibiotikum entnimmt man wenn möglich eine Knochenprobe. Behandelt wird etwa sechs Wochen, tote Knochenteile (Sequester) werden entfernt. Beim diabetischen Fuß gehören Durchblutung und Druckentlastung dazu."
  },
  {
    id: "riesenzelltumor", fach: "Radiologie", loesung: "Riesenzelltumor des Knochens",
    auch: ["Riesenzelltumor", "Riesenzelltumor des Knochens", "Osteoklastom", "GCT"],
    befund: ["Blasige Aufhellung im Köpfchen eines Mittelhandknochens", "Die Rinde ist ausgedünnt und aufgetrieben"],
    merke: "Nach Schluss der Wachstumsfuge, epiphysennah, bis an das Gelenk. Bild wie Seifenblasen.",
    dd: "Enchondrom, aneurysmatische Knochenzyste, Chondroblastom, brauner Tumor bei Hyperparathyreoidismus",
    mehr: "Der Tumor wächst örtlich aggressiv, streut aber selten. Meist sitzt er am Knie oder distalen Radius bei Menschen zwischen 20 und 40 Jahren. Die eigentlichen Tumorzellen tragen oft eine H3F3A-Mutation und bilden RANK-Ligand, der Riesenzellen anlockt. An der Hand ist ein Enchondrom viel häufiger, darum braucht es eine Biopsie. Behandelt wird mit gründlicher Ausräumung und Auffüllen mit Zement. Denosumab hilft bei nicht operablen Tumoren. Rückfälle sind häufig."
  },
  {
    id: "enchondrom", fach: "Radiologie", loesung: "Enchondrom",
    auch: ["Enchondrom", "Chondrom", "Knorpeltumor", "Enchondroma"],
    befund: ["Popcornartige Verkalkung im Markraum des unteren Oberschenkels", "Rinde intakt, keine Verdickung"],
    merke: "Popcorn oder Ringe und Bögen im Knochen: Knorpel. Schmerz ohne Bruch macht verdächtig.",
    dd: "Knocheninfarkt, Chondrosarkom, Fibröse Dysplasie, Knochenzyste",
    mehr: "Gutartiger Tumor aus Knorpel, der bei der Verknöcherung liegen blieb. Am häufigsten sitzt er in den Fingerknochen und fällt durch einen Bruch auf, in großen Knochen ist er meist ein Zufallsbefund. Zeichen für ein Chondrosarkom sind Schmerz in Ruhe, Größe über 5 cm, angenagte Rinde und Lage nahe am Rumpf. Viele Enchondrome heißen Morbus Ollier, mit Hämangiomen Maffucci-Syndrom, dort ist das Entartungsrisiko hoch. Stumme Befunde werden nur kontrolliert."
  },
  {
    id: "osteoidosteom", fach: "Radiologie", loesung: "Osteoidosteom",
    auch: ["Osteoidosteom", "Osteoid-Osteom", "Osteoid osteom", "Nidus"],
    befund: ["CT: kleine runde Aufhellung in der Fibula (Pfeil), der Nidus", "Ringsum deutlich verdickter Knochen"],
    merke: "Nachtschmerz bei Jugendlichen, der auf Aspirin verschwindet.",
    dd: "Stressfraktur, Brodie-Abszess, Osteoblastom, Knocheninsel",
    mehr: "Der gutartige Tumor ist kleiner als 1,5 bis 2 cm und bildet viel Prostaglandin, deshalb helfen NSAR so gut. Betroffen sind meist Jungen und junge Männer, bevorzugt an Femur und Tibia. Sitzt er in der Wirbelsäule, entsteht eine schmerzhafte Skoliose. Das CT mit dünnen Schichten zeigt den Nidus am besten, im MRT täuscht das starke Ödem etwas Bösartiges vor. Behandlung der Wahl ist die Thermoablation mit einer Nadel unter CT-Kontrolle, sie wirkt oft schon am nächsten Tag."
  },
  {
    id: "aneurysmatische-knochenzyste", fach: "Radiologie", loesung: "Aneurysmatische Knochenzyste",
    auch: ["aneurysmatische Knochenzyste", "AKZ", "Knochenzyste", "aneurysmale Knochenzyste"],
    befund: ["Röntgen: ovale, scharf begrenzte Aufhellung in der Tibia nahe der Fuge", "MRT: viele Kammern mit Flüssigkeitsspiegeln"],
    merke: "Spiegel in vielen Kammern im MRT: Blut setzt sich ab.",
    dd: "Juvenile Knochenzyste, Riesenzelltumor, teleangiektatisches Osteosarkom, Chondroblastom",
    mehr: "Blutgefüllte Höhlen treiben den Knochen auf. Betroffen sind meist Menschen unter 20 Jahren an der Metaphyse langer Röhrenknochen oder an Wirbelbögen. Oft findet man eine Fusion des Gens USP6, dann ist es eine eigene Neubildung. Andere entstehen auf dem Boden eines weiteren Tumors. Das gefährlichste Gegenstück ist das teleangiektatische Osteosarkom, deshalb wird biopsiert. Behandelt wird mit Kürettage und Auffüllen, Sklerosierung oder Embolisation. Rückfälle kommen vor allem in den ersten zwei Jahren."
  },
  {
    id: "ewing-sarkom", fach: "Radiologie", loesung: "Ewing-Sarkom",
    auch: ["Ewing-Sarkom", "Ewingsarkom", "Ewing Sarkom", "maligner Knochentumor"],
    befund: ["MRT des Beckens: großer, heller Tumor an der linken Beckenschaufel", "Er reicht weit in die Weichteile"],
    merke: "Kind mit Knochenschmerz und Fieber: nicht nur an Osteomyelitis denken. Zwiebelschalen im Röntgenbild, t(11;22).",
    dd: "Osteomyelitis, Osteosarkom, Lymphom, Langerhans-Zell-Histiozytose, Neuroblastom-Metastase",
    mehr: "Zweithäufigster Knochenkrebs bei Kindern und Jugendlichen, typisch zwischen 10 und 20 Jahren. Er sitzt im Becken und in der Mitte langer Knochen. Die Translokation t(11;22) erzeugt das Fusionsgen EWSR1::FLI1. Unter dem Mikroskop liegen kleine, runde, blaue Zellen, CD99-positiv. Fieber und hohe Blutsenkung täuschen eine Entzündung vor. Behandelt wird zuerst mit intensiver Chemotherapie, dann mit Operation oder Bestrahlung, danach wieder Chemotherapie. Ohne Metastasen überleben etwa 70 %."
  },
  {
    id: "perthes", fach: "Radiologie", loesung: "Morbus Perthes",
    auch: ["Morbus Perthes", "Perthes", "Perthes-Krankheit", "Legg-Calvé-Perthes", "Morbus Legg-Calvé-Perthes", "juvenile Hüftkopfnekrose", "Hüftkopfnekrose"],
    nicht: ["erwachsen"],
    befund: ["Linker Hüftkopfkern zerfallen und abgeflacht", "Rechts zum Vergleich ein runder Kern, dazu Gonadenschutz"],
    merke: "Hinkendes Kind von 4 bis 8 Jahren mit Knieschmerz: Hüfte untersuchen.",
    dd: "Coxitis fugax, Epiphyseolysis capitis femoris, septische Arthritis, Hypothyreose, epiphysäre Dysplasie",
    mehr: "Die Durchblutung des Hüftkopfs fällt im Kindesalter aus, die Ursache ist unklar. Jungen sind viermal so oft betroffen. Der Kopf stirbt ab, zerfällt und baut sich in zwei bis vier Jahren wieder auf. Innenrotation und Abspreizen sind früh eingeschränkt (Viererzeichen). Zu Beginn ist nur das MRT auffällig. Je jünger das Kind, desto besser die Prognose. Ziel ist, den Kopf in der Pfanne zu halten: Bewegungsübungen, Sprungverbot, bei älteren Kindern Umstellungsosteotomie."
  },
  {
    id: "epiphyseolysis", fach: "Radiologie", loesung: "Epiphyseolysis capitis femoris",
    auch: ["Epiphyseolysis capitis femoris", "ECF", "Epiphyseolyse", "Epiphysiolyse", "Hüftkopfgleiten", "Epiphyseolysis capitis femoris lenta", "Hüftkopfepiphysenlösung"],
    befund: ["Seitliche Hüftaufnahme: die Kopfkappe sitzt versetzt auf dem Schenkelhals", "Die Wachstumsfuge ist verbreitert"],
    merke: "Übergewichtiger Jugendlicher mit Leisten- oder Knieschmerz und Außenrotation: nicht mehr laufen lassen.",
    dd: "Morbus Perthes, Coxitis fugax, Schenkelhalsfraktur, Leistenzerrung",
    mehr: "Während des Wachstumsschubs rutscht der Schenkelhals nach vorn oben, die Kappe bleibt in der Pfanne. Beim Beugen dreht das Bein von allein nach außen (Drehmann-Zeichen). Immer eine seitliche Aufnahme anfertigen, von vorn wird es leicht übersehen. Bei der akuten Form droht die Hüftkopfnekrose. Man fixiert den Kopf mit Schraube oder Drähten, wegen des häufigen beidseitigen Befalls oft auch die Gegenseite. Bei jungen oder schlanken Kindern an Hypothyreose und Wachstumshormon denken."
  },
  {
    id: "hueftkopfnekrose", fach: "Radiologie", loesung: "Hüftkopfnekrose des Erwachsenen",
    auch: ["Hüftkopfnekrose", "Femurkopfnekrose", "avaskuläre Nekrose", "aseptische Hüftkopfnekrose", "Osteonekrose", "aseptische Knochennekrose"],
    befund: ["Linker Hüftkopf unregelmäßig verdichtet und oben abgeflacht", "Gelenkspalt teilweise noch erhalten"],
    merke: "Kortison, Alkohol, Trauma, Taucher, Sichelzellen: Leistenschmerz heißt MRT.",
    dd: "Koxarthrose, transientes Knochenmarködem, Schenkelhalsfraktur, Metastase",
    mehr: "Knochen und Mark sterben durch fehlende Durchblutung ab. Meist sind Menschen zwischen 30 und 50 Jahren betroffen, oft beidseitig. Dieser Patient lebte mit AIDS, auch das ist ein Risikofaktor. Im Röntgenbild sieht man zuerst nichts, später Verdichtung, eine feine Sichel unter der Oberfläche und den Einbruch. Das MRT zeigt früh eine doppelte Linie. Vor dem Einbruch kann eine Anbohrung helfen, danach meist nur die Hüftprothese. Bei Kortisontherapie auf Leistenschmerz achten."
  },
  {
    id: "osgood-schlatter", fach: "Radiologie", loesung: "Morbus Osgood-Schlatter",
    auch: ["Osgood-Schlatter", "Morbus Osgood-Schlatter", "Morbus Schlatter", "Apophysitis der Tuberositas tibiae"],
    befund: ["Seitliches Knie: abgelöste Knochenstücke vor der Tuberositas tibiae (Pfeil)", "Weichteile davor geschwollen"],
    merke: "Sportlicher Jugendlicher mit Schmerz und Beule unter der Kniescheibe.",
    dd: "Patellaspitzensyndrom, Abrissfraktur der Tuberositas, Tumor, Bursitis infrapatellaris",
    mehr: "Im Wachstum ist die Ansatzstelle der Patellasehne noch knorpelig und wird durch Springen und Sprinten überlastet. Meist trifft es Jungen zwischen 10 und 15 Jahren, oft beidseitig. Die Diagnose stellt man klinisch, ein Röntgenbild braucht es nur bei untypischem Verlauf. Sport wird angepasst, nicht verboten, dazu Dehnung des Quadrizeps und Kühlung. Mit dem Schluss der Wachstumsfuge verschwindet der Schmerz fast immer, eine Beule kann bleiben. Selten stört ein freies Knochenstück und wird entfernt."
  },
  {
    id: "skoliose", fach: "Radiologie", loesung: "Skoliose",
    auch: ["Skoliose", "idiopathische Skoliose", "Adoleszentenskoliose", "Wirbelsäulenverkrümmung", "Thorakolumbalskoliose"],
    befund: ["Ganzaufnahme der Wirbelsäule mit S-förmiger Krümmung", "Lenden- und Brustkurve gegenläufig, die Wirbel sind gedreht"],
    merke: "Vorbeugetest nach Adams: Rippenbuckel. Schmerz bei Jugendlichen gehört nicht dazu, dann MRT.",
    dd: "Beinlängendifferenz, neuromuskuläre Skoliose, Osteoidosteom, Fehlbildung der Wirbel",
    mehr: "Skoliose heißt Seitverbiegung über 10 Grad nach Cobb mit Drehung der Wirbel. In 80 bis 90 % ist die Ursache unbekannt, Mädchen haben häufiger fortschreitende Formen. Gefährlich ist die Zeit des Wachstumsschubs, das Reststadium schätzt man mit dem Risser-Zeichen am Becken. Ab etwa 20 bis 25 Grad im Wachstum hilft ein Korsett, das konsequent getragen wird. Ab etwa 45 bis 50 Grad operiert man. Hier maß die Brustkurve 30 und die Lendenkurve 53 Grad. Schrothsche Atemübungen ergänzen."
  },
  {
    id: "gruenholzfraktur", fach: "Radiologie", loesung: "Grünholzfraktur des Unterarms",
    auch: ["Grünholzfraktur", "Grünholzbruch", "Unterarmfraktur", "kindliche Unterarmfraktur"],
    befund: ["Kinderarm: Radius und Ulna geknickt, eine Seite der Rinde gebrochen (Pfeile)", "Die Gegenseite ist nur gebogen"],
    merke: "Wie ein frischer Zweig: knickt, bricht aber nicht ganz durch.",
    dd: "Wulstfraktur, vollständige Schaftfraktur, plastische Verformung",
    mehr: "Kinderknochen sind biegsam und haben eine dicke Knochenhaut, die die Bruchstücke zusammenhält. Eine Seite reißt, die andere bleibt stehen. Ohne ausreichende Aufrichtung kann sich die Fehlstellung im Gips verstärken, manchmal muss man die intakte Seite bewusst durchbrechen. Kleine Achsabweichungen wachsen sich bei jungen Kindern in der Nähe der Wachstumsfuge aus, Drehfehler nicht. Nach der Heilung ist ein erneuter Bruch häufiger. Passt der Unfall nicht zum Befund, an Misshandlung denken."
  },
  {
    id: "suprakondylaere-humerusfraktur", fach: "Radiologie", loesung: "Suprakondyläre Humerusfraktur",
    auch: ["suprakondyläre Humerusfraktur", "suprakondyläre Fraktur", "Humerusfraktur", "distale Humerusfraktur", "Ellenbogenfraktur", "positives Fettpolsterzeichen"],
    befund: ["Kindlicher Ellenbogen von der Seite, dunkle Fettpolster vor und hinter dem Knochen (Pfeile)", "Die Bruchlinie selbst ist kaum zu sehen"],
    merke: "Hinteres Fettpolster sichtbar heißt Bluterguss im Gelenk: beim Kind ein Bruch, bis das Gegenteil bewiesen ist.",
    dd: "Radiusköpfchenfraktur, Fraktur des Condylus radialis, Subluxation des Radiusköpfchens",
    mehr: "Häufigster Ellenbogenbruch bei Kindern von 5 bis 8 Jahren, nach Sturz auf den gestreckten Arm. Vor und nach jeder Einrichtung prüft man Puls und Nerven: Das O-Zeichen mit Daumen und Zeigefinger testet den N. interosseus anterior. Eine Verletzung der A. brachialis oder ein Kompartmentsyndrom führt zur Volkmann-Kontraktur der Unterarmmuskeln. Verschobene Brüche werden eingerichtet und mit gekreuzten Drähten gehalten. Drehfehler korrigieren sich nicht und enden im Cubitus varus."
  },
  {
    id: "radiuskoepfchenfraktur", fach: "Radiologie", loesung: "Radiusköpfchenfraktur (Fettpolsterzeichen)",
    auch: ["Radiusköpfchenfraktur", "Radiuskopffraktur", "Fettpolsterzeichen", "Fat-Pad-Sign", "Fat pad sign", "positives Fettpolsterzeichen"],
    befund: ["Ellenbogen von der Seite: vorderes Fettpolster segelförmig abgehoben, hinteres sichtbar (Pfeile)", "Eine Bruchlinie erkennt man nicht direkt"],
    merke: "Erwachsener, Sturz auf die Hand, Fettpolster sichtbar: Radiusköpfchen.",
    dd: "Suprakondyläre Fraktur beim Kind, Olekranonfraktur, Ellenbogenluxation, Epicondylitis",
    mehr: "Blut im Gelenk hebt die Fettpolster an, das verrät auch unverschobene Brüche. Schmerz entsteht beim Druck auf das Köpfchen und beim Drehen des Unterarms. Nach Mason ist Typ I kaum verschoben, Typ II verschoben und Typ III zertrümmert. Typ I wird nur wenige Tage ruhiggestellt und dann früh bewegt, sonst versteift der Ellenbogen. Bei Typ III braucht es oft eine Prothese. Schmerzen am Handgelenk weisen auf eine Essex-Lopresti-Verletzung mit Riss der Membrana interossea hin."
  },
  {
    id: "galeazzi-fraktur", fach: "Radiologie", loesung: "Galeazzi-Fraktur",
    auch: ["Galeazzi-Fraktur", "Galeazzifraktur", "Galeazzi", "Galeazzi-Verletzung"],
    befund: ["Schrägbruch des Radiusschafts", "Das Ellenende ist aus dem Gelenk am Handgelenk gesprungen (Pfeil)"],
    merke: "GRUsel-MURks: Galeazzi Radius, Ulna luxiert. Monteggia Ulna, Radius luxiert.",
    dd: "Monteggia-Fraktur, isolierte Radiusschaftfraktur, distale Radiusfraktur",
    mehr: "Bricht nur einer der beiden Unterarmknochen, muss man die Gelenke darüber und darunter röntgen, denn der andere weicht oft im Gelenk aus. Bei Galeazzi liegt der Bruch am Übergang vom mittleren zum unteren Drittel des Radius. Übersehen führt zu dauerhafter Einschränkung der Drehbewegung. Erwachsene werden fast immer operiert: Platte am Radius, dann Prüfung des unteren Radioulnargelenks, bei Instabilität ein Draht. Bei Kindern genügt häufig die geschlossene Einrichtung."
  },
  {
    id: "bennett-fraktur", fach: "Radiologie", loesung: "Bennett-Fraktur",
    auch: ["Bennett-Fraktur", "Bennettfraktur", "Bennett", "Daumensattelgelenksfraktur", "Metakarpale-I-Fraktur"],
    befund: ["Bruch an der Basis des ersten Mittelhandknochens, der ins Sattelgelenk zieht (Pfeil)", "Der Schaft ist nach außen und oben verschoben"],
    merke: "Bennett: ein Stück bleibt liegen. Rolando: Y- oder T-förmig. Winterstein: außerhalb des Gelenks.",
    dd: "Rolando-Fraktur, Winterstein-Fraktur, Skidaumen, Rhizarthrose",
    mehr: "Ein Stoß gegen den gebeugten Daumen, etwa beim Boxen oder Radfahren, sprengt die Gelenkfläche. Das kleine Stück wird vom Band gehalten, der große Teil aber vom M. abductor pollicis longus weggezogen. Deshalb hält ein Gips allein die Stellung schlecht. Meist wird eingerichtet und mit Drähten oder Schrauben fixiert. Heilt die Gelenkfläche mit Stufe, folgt eine Arthrose im Sattelgelenk. Beim Skidaumen ist dagegen das ulnare Seitenband im Grundgelenk gerissen."
  },
  {
    id: "boxerfraktur", fach: "Radiologie", loesung: "Boxerfraktur (Metakarpale V)",
    auch: ["Boxerfraktur", "Boxer-Fraktur", "Metakarpale-V-Fraktur", "subkapitale Metakarpalfraktur", "Mittelhandfraktur", "Metakarpalfraktur"],
    befund: ["Bruch unterhalb des Köpfchens am fünften Mittelhandknochen (Pfeil)", "Das Köpfchen ist zur Hohlhand gekippt"],
    merke: "Schlag gegen die Wand. Wunde über dem Knöchel heißt Zahnkontakt, dann Antibiotikum.",
    dd: "Basisfraktur, Grundgliedfraktur, Prellung, Strecksehnenverletzung",
    mehr: "Beim Faustschlag trifft die Kraft den Knochen schräg, er bricht an der schwächsten Stelle. Der Knöchel ist eingesunken. Geprüft wird die Drehstellung: Bei gebeugten Fingern zeigen alle Spitzen zum Kahnbein, ein Finger darf sich nicht über den anderen legen. Am Kleinfinger werden größere Abkippungen gut ausgeglichen, deshalb reicht meist eine Schiene in Intrinsic-plus-Stellung oder das Zusammenbinden mit dem Ringfinger. Drehfehler, offene und stark verkürzte Brüche werden operiert."
  },
  {
    id: "perilunaere-luxation", fach: "Radiologie", loesung: "Perilunäre Luxation",
    auch: ["perilunäre Luxation", "perilunäre Luxationsfraktur", "perilunäre Luxationsfraktur de Quervain", "Mondbeinluxation", "Lunatumluxation", "Karpusluxation", "de-Quervain-Luxationsfraktur"],
    befund: ["Seitliche CT-Schnitte: das Mondbein steht über dem Radius, das Kapitatum liegt dahinter", "Das Kahnbein ist gebrochen und mit verschoben"],
    merke: "Seitlich müssen Radius, Mondbein und Kapitatum in einer Reihe stehen wie Tasse in Untertasse.",
    dd: "Skaphoidfraktur, distale Radiusfraktur, skapholunäre Dissoziation, Lunatumluxation",
    mehr: "Ein Sturz aus großer Höhe oder ein Motorradunfall reißt die Handwurzel um das Mondbein herum aus der Verankerung. Bis zu ein Viertel wird anfangs übersehen, weil die Aufnahme von vorn nur wenig zeigt. Der N. medianus wird oft gequetscht, dann droht ein akutes Karpaltunnelsyndrom. Eingerichtet wird sofort, danach folgen offene Bandnaht und Verschraubung des Kahnbeins. Trotz Operation sind Bewegungsverlust und Arthrose häufig. Kippt das Mondbein selbst heraus, heißt das Lunatumluxation."
  },
  {
    id: "klavikulafraktur", fach: "Radiologie", loesung: "Klavikulafraktur",
    auch: ["Klavikulafraktur", "Schlüsselbeinfraktur", "Schlüsselbeinbruch", "Claviculafraktur", "Clavikulafraktur"],
    befund: ["Bruch in der Mitte des linken Schlüsselbeins (Pfeil)", "Das innere Bruchstück steht höher"],
    merke: "Der Kopfnicker zieht innen hoch, das Armgewicht zieht außen herunter.",
    dd: "Schultereckgelenksprengung, Sternoklavikularluxation, Skapulafraktur",
    mehr: "Häufig nach Sturz auf die Schulter, etwa vom Rad. Etwa 80 % liegen im mittleren Drittel. Geprüft werden Haut, Durchblutung, Armplexus und Lunge. Die meisten Brüche heilen mit einer Armschlinge in vier bis sechs Wochen, der Rucksackverband bringt keinen Vorteil. Operiert wird bei offenem Bruch, drohender Durchspießung, Gefäßschaden, starker Verkürzung über etwa 2 cm oder instabilen seitlichen Brüchen. Bei Neugeborenen ist er die häufigste Geburtsverletzung des Knochens und heilt von selbst."
  },
  {
    id: "schulterluxation", fach: "Radiologie", loesung: "Vordere Schulterluxation",
    auch: ["Schulterluxation", "vordere Schulterluxation", "Schulterverrenkung", "Schultergelenksluxation", "Luxatio humeri", "ausgekugelte Schulter"],
    befund: ["Der Oberarmkopf steht unter dem Rabenschnabelfortsatz", "Die Gelenkpfanne ist leer"],
    merke: "Vorn in 95 %. Hinten: Krampfanfall oder Strom, Kopf sieht im Röntgenbild aus wie eine Glühbirne.",
    dd: "Hintere Luxation, subkapitale Humerusfraktur, Schultereckgelenksprengung",
    mehr: "Ursache ist meist ein Sturz mit abgespreiztem, nach außen gedrehtem Arm. Vor dem Einrichten prüft man den N. axillaris (Gefühl über dem Deltamuskel) und röntgt, um einen Bruch auszuschließen. Eingerichtet wird zum Beispiel nach Arlt, Hippokrates oder Stimson. Bleibende Schäden sind die Delle am Oberarmkopf (Hill-Sachs) und der Abriss der Pfannenlippe (Bankart). Unter 25 Jahren kommt es sehr oft erneut zur Luxation, dann stabilisiert man operativ. Bei Älteren an einen Riss der Rotatorenmanschette denken."
  },
  {
    id: "hangman-fraktur", fach: "Radiologie", loesung: "Hangman-Fraktur (Axis)",
    auch: ["Hangman-Fraktur", "Hangman's Fracture", "Hangman", "Axisfraktur", "traumatische Spondylolisthesis C2", "Henkersfraktur", "Axisbogenfraktur"],
    befund: ["CT: Bruch beider Bogenwurzeln des zweiten Halswirbels (Pfeile)", "Der Wirbelkörper ist gegen den dritten verschoben"],
    merke: "C2-Bogen: Hangman. C1-Ring: Jefferson. C2-Zahn: Dens.",
    dd: "Densfraktur, Jefferson-Fraktur, Pseudoluxation beim Kind",
    mehr: "Der Name stammt vom Erhängen mit langem Fall, heute entsteht der Bruch meist bei Verkehrsunfällen, wenn der Kopf überstreckt wird. Weil sich der Wirbelkanal dabei eher erweitert, ist das Rückenmark oft unverletzt. Die Einteilung nach Levine richtet sich nach Verschiebung und Abknickung. Stabile Formen heilen in einer Halskrause oder im Halo, instabile werden verschraubt. Bei Beteiligung der Querfortsätze untersucht man die A. vertebralis. Ob ein Unfallopfer Bildgebung braucht, klären NEXUS oder die Canadian C-Spine Rule."
  },
  {
    id: "jefferson-fraktur", fach: "Radiologie", loesung: "Jefferson-Fraktur (Atlas)",
    auch: ["Jefferson-Fraktur", "Jeffersonfraktur", "Atlasfraktur", "Atlasberstungsfraktur", "Jefferson", "C1-Fraktur", "Atlasbogenfraktur"],
    befund: ["Axiales CT des ersten Halswirbels", "Mehrere Brüche im vorderen und hinteren Ring (Pfeile), kaum verschoben"],
    merke: "Kopfsprung ins flache Wasser: Der Atlasring platzt. Ein Ring bricht nie nur an einer Stelle.",
    dd: "Hangman-Fraktur, Densfraktur, angeborene Spalte im Atlasbogen",
    mehr: "Die Kraft wirkt senkrecht auf den Kopf und drückt die Gelenkflächen des Atlas auseinander. Der Kanal ist hier weit, deshalb sind Lähmungen selten. Entscheidend ist das Querband: Ist es gerissen, ist die Verletzung instabil. Verdächtig ist ein Überstand der seitlichen Massen von zusammen mehr als 7 mm. Stabile Brüche heilen in der Halskrause, instabile im Halo oder mit Verschraubung. Dieser 84-Jährige war auf den Kopf gestürzt. Oft ist C2 gleichzeitig verletzt."
  },
  {
    id: "wirbelkoerperfraktur", fach: "Radiologie", loesung: "Wirbelkörperfraktur (Kompressionsfraktur L4)",
    auch: ["Wirbelkörperfraktur", "Kompressionsfraktur", "Wirbelkörperkompressionsfraktur", "Wirbelfraktur", "osteoporotische Fraktur", "Sinterungsfraktur", "Wirbelbruch", "Osteoporose"],
    befund: ["Seitliche Lendenwirbelsäule: der vierte Lendenwirbel ist niedriger (Pfeil)", "Die Deckplatte ist eingesunken"],
    merke: "Ältere Frau, plötzlicher Rückenschmerz beim Heben: Osteoporose. Bruch oberhalb von Th5 oder mit Fieber: Tumor oder Entzündung suchen.",
    dd: "Metastase, Multiples Myelom, Spondylodiszitis, Morbus Scheuermann",
    mehr: "Bei Osteoporose reicht eine kleine Belastung. Viele Brüche bleiben unbemerkt und zeigen sich als Größenverlust, Rundrücken und Tannenbaumfalten am Rücken. Das MRT unterscheidet frisch von alt. Behandelt wird mit Schmerzmitteln, früher Bewegung und zeitweiser Orthese, Zement nur bei hartnäckigem Schmerz. Entscheidend ist die Osteoporosetherapie: Kalzium über die Nahrung, Vitamin D, Bisphosphonat, Denosumab oder bei sehr hohem Risiko knochenaufbauend Teriparatid oder Romosozumab. Denosumab darf nicht einfach abgesetzt werden."
  },
  {
    id: "hueftfraktur", fach: "Radiologie", loesung: "Hüftnahe Femurfraktur",
    auch: ["hüftnahe Femurfraktur", "Schenkelhalsfraktur", "Oberschenkelhalsbruch", "Femurfraktur", "Schenkelhalsbruch", "proximale Femurfraktur", "hüftgelenksnahe Femurfraktur", "Hüftfraktur"],
    befund: ["Bruch am oberen Ende des linken Oberschenkelknochens (Pfeil)", "Der Schaft steht versetzt zum Hüftkopf"],
    merke: "Bein verkürzt und nach außen gedreht. Operation innerhalb von 24 Stunden.",
    dd: "Pertrochantäre Fraktur, Acetabulumfraktur, Hüftluxation, Schambeinastfraktur",
    mehr: "Meist trifft es Menschen über 75 Jahre nach einem Sturz, bei Jüngeren braucht es viel Kraft. Am Schenkelhals verlaufen die Gefäße zum Hüftkopf, darum droht dort die Nekrose. Nach Garden und Pauwels schätzt man Stabilität und Risiko. Jüngere erhalten möglichst eine Verschraubung, Ältere bei Verschiebung eine Prothese. Etwa jeder Vierte über 75 stirbt im ersten Jahr, frühe Operation, Nervenblock, Mobilisation am ersten Tag und Betreuung durch Altersmedizin verbessern das. Danach immer Osteoporose behandeln und Stürzen vorbeugen."
  },
  {
    id: "pertrochantaere-fraktur", fach: "Radiologie", loesung: "Pertrochantäre Femurfraktur",
    auch: ["pertrochantäre Femurfraktur", "pertrochantäre Fraktur", "hüftnahe Femurfraktur", "proximale Femurfraktur", "Trochanterfraktur", "Femurfraktur", "intertrochantäre Fraktur"],
    befund: ["Mehrere Bruchlinien zwischen großem und kleinem Trochanter", "Der Schaft ist nach außen und oben verschoben"],
    merke: "Außerhalb der Gelenkkapsel: Der Kopf bleibt durchblutet, dafür blutet es stark.",
    dd: "Schenkelhalsfraktur, subtrochantäre Fraktur, atypische Fraktur unter Bisphosphonaten",
    mehr: "Der Bruch verläuft durch gut durchblutetes, schwammiges Knochengewebe und heilt meist sicher, aber der Blutverlust ist größer als beim Schenkelhalsbruch. Der Hämoglobinwert fällt oft erst am nächsten Tag. Versorgt wird mit einem Marknagel und einer Schraube in den Hüftkopf, danach darf der Patient voll belasten. Eine Prothese ist selten nötig. Wichtig sind Schutz vor Thrombose, Delir und Druckstellen. Brüche quer unterhalb des Trochanters mit Vorschmerz sprechen für eine Nebenwirkung langer Bisphosphonattherapie."
  },
  {
    id: "patellafraktur", fach: "Radiologie", loesung: "Patellalängsfraktur",
    auch: ["Patellafraktur", "Kniescheibenbruch", "Patellalängsfraktur", "Kniescheibenfraktur"],
    befund: ["Tangentialaufnahme: senkrechter Spalt am äußeren Rand der Kniescheibe", "Von vorn ist er kaum zu sehen"],
    merke: "Querbruch: gestrecktes Bein lässt sich nicht heben. Längsbruch: Streckung geht noch.",
    dd: "Patella bipartita, Patellaluxation, Quadrizepssehnenruptur, Patellasehnenruptur",
    mehr: "Ursache ist meist ein Sturz direkt auf das Knie. Bei Querbrüchen zieht der Quadrizeps die Teile auseinander, der Streckapparat ist unterbrochen. Dann braucht es Zuggurtung oder Schrauben. Längsbrüche sind stabil und heilen mit Schiene und Vollbelastung in Streckung. Verwechslungsgefahr besteht mit der Patella bipartita, einer angeborenen Zweiteilung, die außen oben liegt, glatte Ränder hat und oft beidseitig vorkommt. Spätfolge ist die Arthrose hinter der Kniescheibe."
  },
  {
    id: "weber-b-fraktur", fach: "Radiologie", loesung: "Sprunggelenksfraktur Weber B",
    auch: ["Weber-B-Fraktur", "Sprunggelenksfraktur", "Außenknöchelfraktur", "Weber B", "Malleolarfraktur", "OSG-Fraktur", "Knöchelbruch"],
    befund: ["Schräger Bruch des Außenknöchels auf Höhe des Gelenkspalts", "Mäßig verschoben"],
    merke: "Weber A: unterhalb der Syndesmose. B: auf ihrer Höhe. C: darüber, dann ist sie gerissen.",
    dd: "Außenbandruptur, Maisonneuve-Fraktur, Basisfraktur Metatarsale V, Pilonfraktur",
    mehr: "Beim Umknicken wird der Außenknöchel abgeschert. Ob ein Röntgenbild nötig ist, klären die Ottawa-Regeln: Druckschmerz am hinteren Knöchelrand oder keine vier Schritte möglich. Bei Weber B entscheidet die Stabilität innen: Ist auch der Innenknöchel oder das Deltaband betroffen, wird operiert, sonst genügt oft ein Stiefel. Immer das ganze Wadenbein abtasten, denn hoch oben kann eine Maisonneuve-Fraktur sitzen. Bei starker Fehlstellung richtet man sofort ein, um die Haut zu retten."
  },
  {
    id: "calcaneusfraktur", fach: "Radiologie", loesung: "Fersenbeinfraktur (Entenschnabelfraktur)",
    auch: ["Calcaneusfraktur", "Fersenbeinfraktur", "Fersenbeinbruch", "Kalkaneusfraktur", "Entenschnabelfraktur", "Entenschnabelbruch"],
    befund: ["Seitliche Aufnahme: das hintere obere Stück des Fersenbeins ist abgerissen und klafft (Pfeil)", "Form wie ein geöffneter Entenschnabel"],
    merke: "Sturz aus der Höhe auf die Fersen: auch Wirbelsäule und Gegenseite röntgen. Entenschnabel: Haut in Stunden in Gefahr.",
    dd: "Achillessehnenruptur, Talusfraktur, Haglund-Exostose, Stressfraktur",
    mehr: "Bei dieser Form reißt die Achillessehne ein Stück des Knochens nach oben, oft bei Osteoporose oder Diabetes. Das Bruchstück drückt von innen auf die dünne Haut, sie kann rasch absterben, deshalb wird dringend operiert. Häufiger ist der Trümmerbruch nach Sturz aus der Höhe. Dabei flacht der Böhler-Winkel unter 20 Grad ab. Ein CT gehört zur Planung. Mit starkem Schmerz und praller Schwellung denkt man an ein Kompartmentsyndrom des Fußes. Dauerschmerzen und Arthrose im unteren Sprunggelenk sind häufig."
  },
  {
    id: "lisfranc-verletzung", fach: "Radiologie", loesung: "Lisfranc-Verletzung",
    auch: ["Lisfranc-Verletzung", "Lisfranc-Fraktur", "Lisfranc-Luxationsfraktur", "Lisfranc-Luxation", "Lisfranc", "Luxationsfraktur im Lisfranc-Gelenk"],
    befund: ["Verbreiterter Abstand zwischen erstem und zweitem Mittelfußknochen (Pfeil)", "Der zweite Strahl steht nicht mehr in einer Linie mit dem mittleren Keilbein"],
    merke: "Bluterguss an der Fußsohle: Lisfranc. Aufnahme im Stehen und im Seitenvergleich.",
    dd: "Mittelfußfraktur, Fußverstauchung, Charcot-Fuß, Chopart-Verletzung",
    mehr: "Das Lisfranc-Band verbindet das innere Keilbein mit dem zweiten Mittelfußknochen und trägt das Fußgewölbe. Es reißt, wenn der Vorfuß gebeugt eingeklemmt und verdreht wird, etwa im Steigbügel, beim Fußball oder auf der Bremse. Ohne Belastung sieht das Bild oft normal aus, deshalb wird etwa jede fünfte Verletzung übersehen. Das CT zeigt kleine Ausrisse. Unverschobene Verletzungen werden entlastet, verschobene verschraubt oder versteift. Unbehandelt sinkt das Gewölbe ein."
  },
  {
    id: "bleilinien", fach: "Radiologie", loesung: "Bleilinien am Knochen",
    auch: ["Bleivergiftung", "Bleilinien", "Bleiintoxikation", "Bleibänder", "Saturnismus", "Bleilinien der Metaphyse"],
    befund: ["Kindliches Knie mit dichten, weißen Bändern an den Metaphysen (Pfeil)", "Auch die Fibula ist betroffen"],
    merke: "Dichtes Band auch am Wadenbein: Blei. Nur an Femur und Tibia kann es normal sein.",
    dd: "Normale Verdichtung im Wachstum, Vitamin-D-Überdosierung, geheilte Rachitis, behandelte Leukämie",
    mehr: "Die Bänder bestehen vor allem aus Kalzium, weil Blei den Abbau durch Osteoklasten stört. Sie zeigen eine längere Belastung an. Kleinkinder nehmen Blei über abblätternde alte Farbe, Staub, Spielzeug und Gewürze auf. Schon niedrige Werte mindern die Intelligenz, höhere verursachen Bauchkoliken, Anämie und Hirnödem. Entscheidend ist der Bleispiegel im Vollblut. Die Quelle muss weg. Ab etwa 45 µg/dl gibt man DMSA, bei Enzephalopathie Dimercaprol und Kalzium-EDTA."
  },
  {
    id: "skorbut-roentgen", fach: "Radiologie", loesung: "Skorbut (Röntgenbild)",
    auch: ["Skorbut", "Vitamin-C-Mangel", "Möller-Barlow-Krankheit", "Moeller-Barlow", "Scharbock", "Barlow-Krankheit"],
    befund: ["Kindliches Knie mit dichter Linie an der Metaphyse (Pfeil)", "Knochen sonst kalkarm"],
    merke: "Kind will nicht mehr laufen, Zahnfleisch blutet, isst nur Nudeln und Milch: Vitamin C.",
    dd: "Leukämie, Osteomyelitis, Rachitis, Bleivergiftung, Kindesmisshandlung",
    mehr: "Ohne Vitamin C kann Prolin nicht hydroxyliert werden, das Kollagen wird instabil und Gefäße platzen. Bei Kindern bluten die Knochenhäute, das schmerzt so stark, dass sie die Beine angezogen halten. Im Röntgenbild sieht man die weiße Fränkel-Linie, darunter eine dunkle Trümmerzone und dichte Ringe um die Knochenkerne (Wimberger). Betroffen sind heute vor allem Kinder mit Autismus und sehr einseitiger Ernährung. Vitamin C bessert den Schmerz in Tagen und die Knochen in Wochen."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "alveolarproteinose", fach: "Pathologie & Histologie", loesung: "Pulmonale Alveolarproteinose",
    auch: ["Alveolarproteinose", "pulmonale Alveolarproteinose", "PAP", "Alveolarproteinose der Lunge"],
    befund: ["Alveolen gefüllt mit rosa, körnigem Material", "Die Wände dazwischen sind zart, kaum Entzündung"],
    merke: "Lavage sieht aus wie Milch. CT zeigt ein Pflastersteinmuster (Crazy Paving).",
    dd: "Lungenödem, Pneumocystis-Pneumonie, invasives Adenokarzinom, Silikoproteinose",
    mehr: "Surfactant wird nicht abgebaut und staut sich. Meist blockieren Antikörper den Wachstumsfaktor GM-CSF, den die Alveolarmakrophagen dafür brauchen. Seltener steckt eine Blutkrankheit, Staubbelastung oder eine angeborene Störung dahinter. Betroffen sind oft Raucher zwischen 30 und 50 Jahren mit langsam zunehmender Luftnot. Behandelt wird mit einer Spülung der ganzen Lunge in Narkose, dabei fließen viele Liter durch eine Seite, während die andere beatmet wird. Inhalatives GM-CSF (Molgramostim) hilft ebenfalls. Infektionen mit Nokardien sind typisch."
  },

  // ---------------------------------------------------------- Rheuma & Bewegungsapparat
  {
    id: "rheumatoide-arthritis", fach: "Rheuma & Bewegungsapparat", loesung: "Rheumatoide Arthritis (Hand)",
    auch: ["rheumatoide Arthritis", "RA", "chronische Polyarthritis", "Rheuma", "Ulnardeviation", "Rheumahand", "Handskoliose"],
    befund: ["Finger weichen in den Grundgelenken zur Kleinfingerseite ab", "Schwellung der Grundgelenke, Muskeln dazwischen geschwunden"],
    merke: "Grund- und Mittelgelenke ja, Endgelenke nein. Morgensteifigkeit länger als 60 Minuten.",
    dd: "Psoriasisarthritis, Arthrose, Lupus (Jaccoud), Gicht, Chondrokalzinose",
    mehr: "Die Gelenkinnenhaut wuchert als Pannus und zerstört Knorpel und Knochen. Rheumafaktor und vor allem Anti-CCP helfen bei der Diagnose, etwa ein Viertel ist seronegativ. Außerhalb der Gelenke gibt es Rheumaknoten, Lungenfibrose, Skleritis und mehr Herzinfarkte. Vor Narkosen die obere Halswirbelsäule prüfen, denn der Atlas kann instabil sein. Methotrexat beginnt man so früh wie möglich, überbrückt mit Prednisolon. Bei ungenügender Wirkung folgen Biologika oder JAK-Hemmer. Solche Fehlstellungen sieht man dank früher Therapie seltener."
  },
  {
    id: "ra-erosionen", fach: "Rheuma & Bewegungsapparat", loesung: "Erosionen bei rheumatoider Arthritis",
    auch: ["rheumatoide Arthritis", "Usuren", "Erosionen", "RA", "erosive Arthritis", "gelenknahe Erosionen", "chronische Polyarthritis"],
    befund: ["Knöcherne Randdefekte an Finger- und Mittelgelenken", "Gelenkspalten verschmälert, Achsen verschoben"],
    merke: "Mausbiss am Knochenrand, dort wo die Gelenkinnenhaut ansetzt. Erste Stelle: Metatarsale-V-Köpfchen, also immer auch die Füße röntgen.",
    dd: "Psoriasisarthritis, Gicht, erosive Fingerpolyarthrose, septische Arthritis",
    mehr: "Die frühesten Zeichen im Röntgenbild sind Weichteilschwellung und gelenknaher Kalkverlust. Danach folgen gleichmäßige Verschmälerung des Gelenkspalts, Usuren, Fehlstellung und schließlich Versteifung. Schall mit Farbdoppler und MRT zeigen Entzündung und Erosionen Monate früher. Bei Gicht liegen die Defekte weiter vom Gelenk entfernt und haben überhängende Ränder. Bei Psoriasis kommt Knochenanbau dazu. Erosionen gleich zu Beginn sind ein Zeichen für einen schweren Verlauf."
  },
  {
    id: "psoriasisarthritis", fach: "Rheuma & Bewegungsapparat", loesung: "Psoriasisarthritis",
    auch: ["Psoriasisarthritis", "Psoriasis-Arthritis", "Arthritis psoriatica", "Daktylitis", "Arthritis mutilans", "Schuppenflechtenarthritis", "PsA"],
    befund: ["Verformte, geschwollene Zehen an beiden Füßen", "Nägel verdickt und zerstört, schuppende Haut"],
    merke: "Wurstfinger, Befall im Strahl, Endgelenke, Tüpfelnägel. Rheumafaktor negativ.",
    dd: "Rheumatoide Arthritis, Gicht, reaktive Arthritis, Fingerpolyarthrose",
    mehr: "Bis zu 30 % der Menschen mit Schuppenflechte entwickeln eine Gelenkbeteiligung, meist Jahre nach der Haut. Nagelbefall ist ein Warnzeichen. Typisch sind Entzündungen an Sehnenansätzen wie der Achillessehne und Rückenschmerz am Morgen. Im Röntgenbild stehen Abbau und Anbau nebeneinander, im Extremfall sieht es aus wie ein Bleistift im Becher. Behandelt wird mit NSAR, Methotrexat, dann Hemmern von TNF, IL-17, IL-23 oder JAK. Kortisontabletten vermeidet man, weil die Haut beim Absetzen aufflammen kann."
  },
  {
    id: "heberden-arthrose", fach: "Rheuma & Bewegungsapparat", loesung: "Heberden-Arthrose",
    auch: ["Heberden-Arthrose", "Heberden-Knoten", "Heberdenarthrose", "Fingerpolyarthrose", "Fingerarthrose", "Heberden", "Fingerendgelenksarthrose"],
    befund: ["Knotige Verdickungen an den Fingerendgelenken", "Endglieder teilweise seitlich abgeknickt"],
    merke: "Heberden hinten (Endgelenk), Bouchard Mitte, Rhizarthrose am Daumen.",
    dd: "Psoriasisarthritis, rheumatoide Arthritis, Gichttophi, Mukoidzyste",
    mehr: "Die häufigste Arthrose der Hand betrifft vor allem Frauen nach den Wechseljahren und kommt in Familien gehäuft vor. Seitlich wachsen Knochensporne, die als harte Knoten tastbar sind. Die Morgensteifigkeit dauert kürzer als 30 Minuten. Entzündungswerte und Rheumafaktor sind unauffällig. Schmerzen lindern Salben mit NSAR, Wärme, Handübungen und Ergotherapie. Ein schmerzhaftes, wackeliges Endgelenk kann man versteifen. Neben dem Gelenk sitzt oft eine kleine Schleimzyste, die den Nagel rillt."
  },
  {
    id: "knopflochdeformitaet", fach: "Rheuma & Bewegungsapparat", loesung: "Knopflochdeformität",
    auch: ["Knopflochdeformität", "Knopfloch-Deformität", "Boutonnière-Deformität", "Boutonniere", "Knopflochfinger"],
    befund: ["Mittelgelenke der Finger stehen gebeugt", "Endgelenke überstreckt, Grundgelenke verdickt"],
    merke: "Knopfloch: Mitte gebeugt, Ende gestreckt. Schwanenhals: genau umgekehrt.",
    dd: "Schwanenhalsdeformität, Dupuytren-Kontraktur, Kamptodaktylie, Gelenkkontraktur",
    mehr: "Der Mittelzügel der Strecksehne reißt oder leiert aus, die Seitenzügel rutschen ab. Das Mittelgelenk schlüpft wie ein Knopf durch das Loch. Bei rheumatoider Arthritis zerstört die Entzündung den Zügel langsam, nach einem Sportunfall passiert es innerhalb von zwei Wochen. Ein frischer Riss wird leicht übersehen, der Elson-Test hilft. Dann schient man das Mittelgelenk sechs Wochen in Streckung, das Endgelenk bleibt beweglich. Alte, steife Fehlstellungen lassen sich nur schwer operieren."
  },
  {
    id: "mallet-finger", fach: "Rheuma & Bewegungsapparat", loesung: "Mallet-Finger (Hammerfinger)",
    auch: ["Mallet-Finger", "Malletfinger", "Hammerfinger", "Strecksehnenabriss", "Strecksehnenruptur", "Hängefinger", "Strecksehnenverletzung"],
    befund: ["Endglied des Mittelfingers hängt nach unten", "Es lässt sich nicht aktiv strecken"],
    merke: "Ball auf die Fingerspitze oder Bettlaken eingesteckt. Schiene sechs bis acht Wochen, Tag und Nacht.",
    dd: "Endgliedfraktur, Heberden-Arthrose, Schwanenhalsdeformität, Nervenlähmung",
    mehr: "Die Strecksehne reißt an der Basis des Endglieds, manchmal mit einem Knochenstück, deshalb gehört eine Röntgenaufnahme dazu. Passiv lässt sich das Glied strecken, aktiv nicht. Behandelt wird mit einer Stack-Schiene in leichter Überstreckung. Der Finger darf dabei nicht ein einziges Mal absinken, sonst beginnt die Zeit von vorn, auch beim Wechsel der Schiene. Operiert wird bei großem Knochenstück oder Verrenkung. Unbehandelt entsteht mit der Zeit ein Schwanenhals."
  },
  {
    id: "schnappfinger", fach: "Rheuma & Bewegungsapparat", loesung: "Schnappfinger",
    auch: ["Schnappfinger", "schnellender Finger", "Tendovaginitis stenosans", "Digitus saltans", "Schnellender Finger", "Triggerfinger", "Trigger finger"],
    befund: ["Mittelfinger bleibt gebeugt stehen, die übrigen sind gestreckt", "Keine Schwellung oder Rötung"],
    merke: "Klick beim Strecken, tastbarer Knoten in der Hohlhand am A1-Ringband.",
    dd: "Dupuytren-Kontraktur, Strecksehnenluxation, Gelenkblockade, Tendovaginitis de Quervain",
    mehr: "Die Beugesehne ist verdickt und bleibt am ersten Ringband hängen, morgens ist es am schlimmsten. Häufig betroffen sind Daumen und Ringfinger, vor allem bei Frauen um 50 und bei Diabetes. Weitere Ursachen sind rheumatoide Arthritis, Hypothyreose und Amyloidose. Eine Schiene in der Nacht oder eine Kortisonspritze in die Sehnenscheide hilft vielen, bei Diabetes seltener und mit Blutzuckeranstieg. Sonst spaltet man das Ringband in örtlicher Betäubung. Der angeborene Schnappdaumen bessert sich oft von allein."
  },
  {
    id: "karpaltunnel-thenaratrophie", fach: "Rheuma & Bewegungsapparat", loesung: "Karpaltunnelsyndrom (Daumenballenatrophie)",
    auch: ["Karpaltunnelsyndrom", "KTS", "CTS", "Thenaratrophie", "Daumenballenatrophie", "Medianuskompression", "Medianusläsion"],
    befund: ["Daumenballen beider Hände eingefallen (Pfeile)", "Kleinfingerballen erhalten"],
    merke: "Nachts eingeschlafene Hände, Ausschütteln hilft. Atrophie heißt: zu spät.",
    dd: "Radikulopathie C6/C7, Polyneuropathie, Thoracic-outlet-Syndrom, ALS, Rhizarthrose",
    mehr: "Der N. medianus wird unter dem Retinaculum flexorum eingeengt. Es kribbeln Daumen, Zeige-, Mittelfinger und die Hälfte des Ringfingers. Phalen- und Hoffmann-Tinel-Test lösen die Beschwerden aus. Risikofaktoren sind Schwangerschaft, Diabetes, Hypothyreose, Akromegalie und Dialyse. Beidseitig bei älteren Männern an eine ATTR-Amyloidose des Herzens denken. Die Neurographie sichert die Diagnose. Zuerst hilft eine Nachtschiene oder Kortison, bei Schwäche oder Dauertaubheit die Spaltung des Bands. Eine ausgeprägte Atrophie bildet sich oft nicht mehr zurück."
  },
  {
    id: "ganglion", fach: "Rheuma & Bewegungsapparat", loesung: "Ganglion am Handgelenk",
    auch: ["Ganglion", "Überbein", "Ganglionzyste", "Handgelenksganglion", "Synovialzyste"],
    befund: ["Rundliche, glatte Vorwölbung auf der Streckseite des Handgelenks (Pfeil)", "Haut darüber unverändert"],
    merke: "Prall, verschieblich, leuchtet bei Durchleuchtung mit der Taschenlampe.",
    dd: "Lipom, Riesenzelltumor der Sehnenscheide, Tenosynovitis, Epidermoidzyste",
    mehr: "Die Zyste ist mit Gel gefüllt und über einen Stiel mit Gelenk oder Sehnenscheide verbunden, meist über dem skapholunären Band. Betroffen sind oft junge Frauen. Etwa die Hälfte verschwindet von selbst, Zuwarten ist also vernünftig. Punktion hilft oft nur vorübergehend. Bei Schmerz oder Nervendruck entfernt man das Ganglion samt Stiel, trotzdem kommt es manchmal wieder. Auf der Beugeseite liegt die A. radialis direkt daneben. Das alte Hausmittel, mit einem Buch daraufzuschlagen, ist keine gute Idee."
  },
  {
    id: "bursitis-olecrani", fach: "Rheuma & Bewegungsapparat", loesung: "Bursitis olecrani",
    auch: ["Bursitis olecrani", "Bursitis", "Schleimbeutelentzündung", "Olekranonbursitis", "Schleimbeutelentzündung am Ellenbogen", "Studentenellenbogen"],
    befund: ["Prallelastische Schwellung über dem Ellenbogenhöcker", "Haut darüber leicht gerötet"],
    merke: "Gelenk frei beweglich: Schleimbeutel. Bewegung schmerzt stark: Gelenk.",
    dd: "Septische Arthritis, Gicht, Rheumaknoten, Olekranonfraktur, Erysipel",
    mehr: "Ständiges Aufstützen reizt den Schleimbeutel, deshalb heißt er auch Studentenellenbogen. Ursachen sind Druck, Unfall, Gicht, rheumatoide Arthritis und Infektion, meist mit Staphylococcus aureus nach kleiner Hautwunde. Bei Rötung, Überwärmung oder Fieber punktiert man und untersucht auf Zellen, Kristalle und Bakterien. Ohne Infektion helfen Schonung, Polster, Kompression und NSAR. Mit Infektion braucht es Antibiotika und manchmal die Öffnung. Den Schleimbeutel ganz zu entfernen, ist nur bei ständigem Rückfall sinnvoll."
  },
  {
    id: "hallux-valgus", fach: "Rheuma & Bewegungsapparat", loesung: "Hallux valgus",
    auch: ["Hallux valgus", "Ballenzeh", "Ballenzehe", "Frostballen", "Schiefzehe"],
    befund: ["Großzehe weicht nach außen zu den anderen Zehen ab", "Vorspringender Ballen am Grundgelenk"],
    merke: "Valgus heißt: das Endstück weicht nach außen ab. Hallux rigidus ist dagegen steif, nicht schief.",
    dd: "Hallux rigidus, Gicht, rheumatoide Arthritis, Bursitis",
    mehr: "Der erste Mittelfußknochen spreizt sich ab, die Zehe wird von den Sehnen zur Seite gezogen. Frauen sind deutlich häufiger betroffen, Veranlagung und enge, hohe Schuhe spielen zusammen. Durch die Fehlbelastung schmerzen oft die mittleren Mittelfußköpfchen, die zweite Zehe wird zur Hammerzehe. Breite Schuhe, Einlagen und Übungen lindern, gerade richten sie die Zehe nicht. Operiert wird wegen Schmerzen, nicht wegen des Aussehens, je nach Winkel mit einer Umstellung wie Chevron, Scarf oder Lapidus."
  },
  {
    id: "hohlfuss", fach: "Rheuma & Bewegungsapparat", loesung: "Hohlfuß (Charcot-Marie-Tooth)",
    auch: ["Hohlfuß", "Pes cavus", "Charcot-Marie-Tooth", "Charcot-Marie-Tooth-Krankheit", "HMSN", "hereditäre motorisch-sensible Neuropathie", "CMT", "Ballenhohlfuß"],
    befund: ["Sehr hohes Längsgewölbe", "Krallenstellung der Zehen, dünne Muskeln am Unterschenkel"],
    merke: "Hohlfuß plus Storchenbeine plus Steppergang: Nerven messen.",
    dd: "Friedreich-Ataxie, Polyneuropathie, Tethered Cord, idiopathischer Hohlfuß",
    mehr: "Etwa zwei Drittel aller Hohlfüße haben eine neurologische Ursache, die häufigste ist die erbliche Neuropathie Charcot-Marie-Tooth. Beim Typ 1A ist das Gen PMP22 verdoppelt, die Nerven leiten langsam. Zuerst werden die Fußheber und kleinen Fußmuskeln schwach, später die Hände. Eine Therapie gegen die Ursache gibt es noch nicht, es helfen Physiotherapie, Orthesen und Fußchirurgie. Vincristin meidet man, es kann die Neuropathie dramatisch verschlechtern. Einseitig neu entstandene Hohlfüße brauchen ein MRT der Wirbelsäule."
  },
  {
    id: "plattfuss", fach: "Rheuma & Bewegungsapparat", loesung: "Plattfuß",
    auch: ["Plattfuß", "Pes planus", "Senkfuß", "Knick-Senk-Fuß", "Knicksenkfuß", "Pes planovalgus", "Plattfuss"],
    befund: ["Inneres Fußgewölbe fehlt, die ganze Sohle liegt auf", "Innenknöchel tief stehend"],
    merke: "Im Zehenstand richtet sich das Gewölbe auf: flexibel und meist harmlos.",
    dd: "Tibialis-posterior-Insuffizienz, Coalitio, Charcot-Fuß, Talus verticalis",
    mehr: "Bei Kleinkindern ist er normal, das Gewölbe entwickelt sich bis etwa zum 6. bis 10. Lebensjahr. Einlagen ändern daran nichts, Barfußlaufen und Kräftigung sind sinnvoll. Ein steifer, schmerzhafter Plattfuß beim Jugendlichen spricht für eine Verwachsung von Fußwurzelknochen. Bei Erwachsenen reißt oder ermüdet oft die Sehne des M. tibialis posterior, dann sieht man von hinten zu viele Zehen (Too-many-toes-Zeichen) und der Zehenstand auf einem Bein gelingt nicht. Behandelt wird mit Einlagen, Training und in schweren Fällen Operation."
  },
  {
    id: "achillessehnenruptur", fach: "Rheuma & Bewegungsapparat", loesung: "Achillessehnenruptur",
    auch: ["Achillessehnenruptur", "Achillessehnenriss", "Achillessehnenruptur im Ultraschall", "Ruptur der Achillessehne"],
    befund: ["Schall rechts: Sehne auf mehreren Zentimetern unterbrochen (rote Linie)", "Röntgenbild links ohne Knochenausriss"],
    merke: "Knall wie ein Tritt in die Wade, tastbare Delle. Thompson-Test: Wade drücken, Fuß bewegt sich nicht.",
    dd: "Muskelfaserriss, Tennis Leg, tiefe Beinvenenthrombose, Achillodynie",
    mehr: "Meist reißt die Sehne 2 bis 6 cm über dem Fersenbein, dort ist sie schlecht durchblutet. Typisch sind Männer zwischen 30 und 50 Jahren beim Sport. Fluorchinolone und Kortison erhöhen das Risiko. Aktives Beugen des Fußes gelingt teilweise trotzdem, weil tiefe Beuger mithelfen, ein Zehenstand auf einem Bein aber nicht. Behandelt wird mit Naht oder mit Spitzfußstiefel und früher Bewegung, die Ergebnisse sind ähnlich. Ohne Operation gibt es etwas mehr Rerupturen, mit Operation mehr Wundprobleme."
  },
  {
    id: "charcot-fuss", fach: "Rheuma & Bewegungsapparat", loesung: "Charcot-Fuß",
    auch: ["Charcot-Fuß", "Charcot-Arthropathie", "diabetische Neuroosteoarthropathie", "Charcot-Gelenk", "neuropathische Arthropathie", "DNOAP", "Neuroarthropathie", "Charcotfuß"],
    befund: ["Zerstörte Fußwurzel mit Verrenkung im Lisfranc-Gelenk", "Brüche mehrerer Mittelfußknochen"],
    merke: "Warmer, roter, dicker Fuß ohne Schmerz bei Diabetes: Charcot, nicht Erysipel.",
    dd: "Erysipel, Osteomyelitis, Gicht, tiefe Beinvenenthrombose, Trauma",
    mehr: "Durch die Neuropathie spürt der Mensch kleine Verletzungen nicht und läuft weiter, der Fuß bricht zusammen. Diese Aufnahme stammt von einem 45-jährigen Mann mit Diabetes. Beim Hochlagern geht die Rötung zurück, bei einer Infektion nicht. Anfangs ist das Röntgenbild normal, das MRT zeigt das Ödem. Entscheidend ist die sofortige völlige Entlastung im Gips über Monate, bis die Temperatur beider Füße gleich ist. Sonst entstehen Wiegefuß, Druckgeschwür und Amputation. Früher war Syphilis (Tabes dorsalis) die typische Ursache."
  },
  {
    id: "chondrokalzinose", fach: "Rheuma & Bewegungsapparat", loesung: "Chondrokalzinose",
    auch: ["Chondrokalzinose", "Pseudogicht", "CPPD", "Meniskusverkalkung", "Calciumpyrophosphat-Ablagerung", "Kalziumpyrophosphat-Arthropathie", "Chondrocalcinose"],
    befund: ["Kniegelenk von vorn mit feinen Kalklinien im Gelenkspalt (Pfeile)", "Sie liegen innen und außen in den Menisken"],
    merke: "Heißes Knie bei über 65-Jährigen, Kalk im Meniskus. Unter 60 nach Hämochromatose, Hyperparathyreoidismus, Magnesiummangel suchen.",
    dd: "Gicht, Gonarthrose, septische Arthritis, Meniskusriss",
    mehr: "Kristalle aus Kalziumpyrophosphat lagern sich in Knorpel und Menisken ab. Viele merken nichts, andere bekommen Anfälle wie bei Gicht, vor allem an Knie und Handgelenk, oft nach Operation oder Infekt. Eine chronische Form ähnelt der rheumatoiden Arthritis. Ein heißes Gelenk wird immer punktiert, weil eine bakterielle Arthritis gleich aussieht. Im Anfall helfen Kühlung, Kortison ins Gelenk, Colchicin oder NSAR. Eine Therapie, die die Kristalle auflöst, gibt es im Gegensatz zur Gicht nicht."
  },
  {
    id: "cppd-kristalle", fach: "Rheuma & Bewegungsapparat", loesung: "Kalziumpyrophosphat-Kristalle (Pseudogicht)",
    auch: ["Pseudogicht", "Kalziumpyrophosphat", "CPPD-Kristalle", "Calciumpyrophosphat", "Calciumpyrophosphat-Kristalle", "Kalziumpyrophosphatkristalle", "CPPD", "Chondrokalzinose"],
    befund: ["Rautenförmige Kristalle im polarisierten Licht", "Parallel zur Achse (Pfeil) sind sie blau, quer dazu gelb"],
    merke: "Raute und parallel blau: Pseudogicht. Nadel und parallel gelb: Gicht.",
    dd: "Uratkristalle, Kortisonkristalle, Cholesterinkristalle, Knorpelstücke",
    mehr: "Kristalle aus Kalziumpyrophosphat sind schwach positiv doppelbrechend, Urat ist stark negativ doppelbrechend. Weil sie schwach leuchten, werden sie leicht übersehen, die Suche braucht Geduld und frisches Material. Kristalle schließen eine Infektion nicht aus, deshalb immer Gramfärbung und Kultur mitschicken. Die Zellzahl liegt im Anfall meist zwischen 2000 und 50 000 pro Mikroliter. Ein typischer Ort außerhalb der Gelenke ist das Band um den Dens, das Crowned-Dens-Syndrom macht Nackensteife mit Fieber und täuscht eine Meningitis vor."
  },
  {
    id: "gichttophus", fach: "Rheuma & Bewegungsapparat", loesung: "Gichttophus am Großzehengrundgelenk",
    auch: ["Gichttophus", "Tophus", "Gicht", "Tophi", "chronische Gicht", "Arthritis urica", "tophöse Gicht", "Podagra"],
    befund: ["Große, gelblich durchschimmernde Knoten am Grundgelenk der Großzehe", "Großzehe abgewichen"],
    merke: "Weiße Kreide unter der Haut: Harnsäure. Auch an Ohrmuschel, Ellenbogen und Achillessehne nachsehen.",
    dd: "Rheumaknoten, Xanthom, Hallux valgus, Kalzinose, infizierte Bursa",
    mehr: "Tophi entstehen nach Jahren unbehandelter Hyperurikämie und enthalten Uratkristalle mit Entzündungszellen. Sie zerstören Knochen und können aufbrechen. Ziel ist ein Harnsäurewert unter 5 mg/dl, damit sie sich auflösen. Man beginnt Allopurinol niedrig und steigert, alternativ gibt man Febuxostat. In den ersten Monaten schützt Colchicin vor Anfällen, denn die sinkende Harnsäure löst sie aus. Im Anfall gibt man Kortison, Colchicin oder NSAR und lässt die Dauertherapie weiterlaufen. Thiazide erhöhen die Harnsäure, Losartan senkt sie leicht."
  },
  {
    id: "forestier", fach: "Rheuma & Bewegungsapparat", loesung: "Diffuse idiopathische Skeletthyperostose (Morbus Forestier)",
    auch: ["DISH", "diffuse idiopathische Skeletthyperostose", "Morbus Forestier", "Forestier", "Spondylosis hyperostotica", "hyperostotische Spondylose"],
    befund: ["Brustwirbelsäule von der Seite: Knochen fließt wie Zuckerguss über mehrere Wirbel", "Bandscheibenräume sind erhalten"],
    merke: "Zuckerguss über mindestens vier Wirbel, Bandscheiben und Iliosakralgelenke normal. Bechterew ist dagegen jung und entzündet.",
    dd: "Axiale Spondyloarthritis, Spondylose, Fluorose, Retinoid-Nebenwirkung",
    mehr: "Bänder und Sehnenansätze verknöchern, vor allem das vordere Längsband an der rechten Brustwirbelsäule. Betroffen sind meist Männer über 60 Jahre mit Übergewicht und Typ-2-Diabetes. Viele spüren nur Steifigkeit. An der Halswirbelsäule können die Sporne das Schlucken und das Intubieren erschweren. Die starre Säule bricht schon bei leichtem Sturz quer durch, das wird oft übersehen, deshalb großzügig ein CT machen. Behandelt wird mit Bewegung, Schmerzmitteln und Kontrolle des Stoffwechsels. Diese Patientin hatte zusätzlich eine Fraktur."
  },
  {
    id: "systemische-sklerose", fach: "Rheuma & Bewegungsapparat", loesung: "Systemische Sklerose",
    auch: ["systemische Sklerose", "Sklerodermie", "progressive systemische Sklerose", "Sklerodaktylie", "CREST-Syndrom", "systemische Sklerodermie"],
    nicht: ["zirkumskript", "lokalisiert", "morphea"],
    befund: ["Haut an den Fingern beider Hände gespannt und glänzend", "Dunkel verfärbte Endglieder"],
    merke: "Raynaud plus dicke Finger plus ANA: Kapillarmikroskopie. Niere: bei Krise ACE-Hemmer, kein Kortison.",
    dd: "Mischkollagenose, eosinophile Fasziitis, Skleromyxödem, diabetische Cheiroarthropathie",
    mehr: "Gefäßschaden, Autoimmunität und übermäßige Bindegewebsbildung wirken zusammen. Die begrenzte Form zeigt Anti-Zentromer-Antikörper und führt eher zur pulmonalen Hypertonie, die diffuse zeigt Anti-Scl-70 und eher Lungenfibrose. Raynaud geht oft Jahre voraus. Jährlich gehören Lungenfunktion und Echokardiographie dazu. Eine renale Krise mit plötzlichem Bluthochdruck droht vor allem bei hoher Kortisondosis und RNA-Polymerase-III-Antikörpern. Je nach Organ gibt man Mycophenolat, Nintedanib, Tocilizumab, Iloprost oder Bosentan, bei schwerem Verlauf hilft die Stammzelltransplantation."
  },
  {
    id: "calcinosis-cutis", fach: "Rheuma & Bewegungsapparat", loesung: "Calcinosis cutis bei CREST-Syndrom",
    auch: ["Calcinosis cutis", "CREST-Syndrom", "Kalzinose", "CREST", "Thibierge-Weissenbach-Syndrom", "systemische Sklerose", "Kalzinosis cutis", "Calcinosis"],
    befund: ["Röntgen beider Hände mit krümeligem Kalk in den Fingerkuppen (Kästen)", "Gelenke daneben wenig verändert"],
    merke: "CREST: Calcinosis, Raynaud, Esophagus, Sklerodaktylie, Teleangiektasien.",
    dd: "Dermatomyositis, Gichttophi, tumorale Kalzinose, Hyperparathyreoidismus",
    mehr: "Kalzium und Phosphat im Blut sind normal, der Kalk lagert sich in geschädigtem Gewebe ab. Es entstehen harte, schmerzhafte Knoten, die aufbrechen und kreidiges Material entleeren. Heute spricht man meist von limitierter systemischer Sklerose. Bei Kindern ist die Dermatomyositis die häufigste rheumatische Ursache. Eine sicher wirksame Behandlung fehlt. Man versucht Diltiazem, Natriumthiosulfat oder Bisphosphonate, einzelne Knoten entfernt man. Wichtig sind warme Hände, Hautpflege und das Behandeln von Infektionen."
  },

  // ---------------------------------------------------------- Genetik & Fehlbildungen
  {
    id: "fabry-angiokeratome", fach: "Genetik & Fehlbildungen", loesung: "Angiokeratome bei Morbus Fabry",
    auch: ["Morbus Fabry", "Fabry", "Angiokeratome", "Angiokeratoma corporis diffusum", "Fabry-Krankheit", "Alpha-Galaktosidase-A-Mangel", "Anderson-Fabry"],
    befund: ["Viele kleine, dunkelrote Punkte auf der Haut", "Dicht gruppiert, sie lassen sich nicht ganz wegdrücken"],
    merke: "Brennende Hände und Füße seit der Kindheit, wenig Schweiß, Eiweiß im Urin, dicker Herzmuskel, früher Schlaganfall.",
    dd: "Morbus Osler, Petechien, senile Angiome, Fucosidose",
    mehr: "X-chromosomaler Mangel an Alpha-Galaktosidase A, Globotriaosylceramid sammelt sich in Gefäßen, Niere, Herz und Nerven. Die Flecken sitzen typisch zwischen Nabel und Knien (Badehosenmuster). Auch Frauen erkranken, oft milder und später. Bei Männern misst man das Enzym im Blut, bei Frauen braucht es den Gentest. Behandelt wird mit Enzymersatz alle zwei Wochen oder bei passender Mutation mit Migalastat als Kapsel. Wer früh beginnt, schützt Niere und Herz. Danach die ganze Familie untersuchen."
  },
  {
    id: "alkaptonurie", fach: "Genetik & Fehlbildungen", loesung: "Alkaptonurie",
    auch: ["Alkaptonurie", "Ochronose", "Homogentisinsäure", "Homogentisinurie", "Schwarzharn", "Alcaptonurie"],
    befund: ["Drei Reagenzgläser beim Nachweis von Homogentisinsäure", "Eine Probe ist tief schwarz verfärbt"],
    merke: "Windel wird an der Luft schwarz. Später dunkle Ohren und kaputte Bandscheiben.",
    dd: "Melanom mit Melaninurie, Porphyrie, Myoglobinurie, Rhabarber oder Metronidazol",
    mehr: "Beim Abbau von Tyrosin fehlt das Enzym Homogentisat-Dioxygenase. Homogentisinsäure färbt den Urin beim Stehen dunkel und lagert sich als braunschwarzes Pigment in Knorpel, Sklera und Herzklappen ab. Ab dem 30. Lebensjahr folgen Rückenschmerzen mit verkalkten Bandscheiben und Arthrose großer Gelenke, dazu Nieren- und Prostatasteine. Archibald Garrod beschrieb sie 1902 als ersten angeborenen Stoffwechselfehler. Nitisinon senkt die Homogentisinsäure stark und bremst die Krankheit, dabei muss man die Augen wegen hoher Tyrosinwerte kontrollieren."
  },
  {
    id: "apert-syndrom", fach: "Genetik & Fehlbildungen", loesung: "Apert-Syndrom (Löffelhand)",
    auch: ["Apert-Syndrom", "Apert", "Löffelhand", "Akrozephalosyndaktylie", "Syndaktylie", "komplexe Syndaktylie"],
    befund: ["Kinderhand, Zeige- bis Ringfinger vollständig verwachsen", "Der Daumen steht ab"],
    merke: "Turmschädel plus verschmolzene Finger und Zehen: Apert. Crouzon hat normale Hände.",
    dd: "Crouzon-Syndrom, Pfeiffer-Syndrom, Poland-Syndrom, isolierte Syndaktylie",
    mehr: "Fast immer liegt eine neue Mutation im Gen FGFR2 vor, das Risiko steigt mit dem Alter des Vaters. Die Kranznaht schließt sich zu früh, der Schädel wächst in die Höhe, das Mittelgesicht bleibt zurück. Hirndruck, enge Atemwege und trockene Augen drohen. Im ersten Lebensjahr wird der Schädel erweitert, die Finger trennt man in mehreren Schritten, beginnend mit Daumen und Kleinfinger. Bei Jugendlichen ist starke Akne typisch. Die geistige Entwicklung reicht von normal bis beeinträchtigt."
  },
  {
    id: "spalthand", fach: "Genetik & Fehlbildungen", loesung: "Spalthand (Ektrodaktylie)",
    auch: ["Spalthand", "Ektrodaktylie", "Spalthandbildung", "Hummerscherenhand", "Spalthand-Spaltfuß-Malformation"],
    befund: ["Hand eines Einjährigen, mittlere Strahlen fehlen", "Tiefer Spalt in der Mitte der Hand"],
    merke: "Fehlt der Mittelstrahl, auch Füße, Lippen, Haare und Zähne ansehen (EEC-Syndrom).",
    dd: "Symbrachydaktylie, Amnionbandsyndrom, Oligodaktylie",
    mehr: "Die mittlere Randleiste der Handanlage entwickelt sich in der 5. bis 7. Woche nicht. Sie tritt einzeln oder dominant vererbt auf, bei manchen Trägern ohne sichtbare Zeichen. Beim EEC-Syndrom kommen Lippenspalte und Störung von Haaren, Zähnen und Drüsen dazu, Ursache ist TP63. Die Funktion ist oft erstaunlich gut, viele Kinder greifen geschickt. Operiert wird, wenn Greifen oder Daumenstellung sich verbessern lassen, nicht allein wegen des Aussehens. Eine genetische Beratung gehört dazu."
  },
  {
    id: "hydrops-fetalis", fach: "Genetik & Fehlbildungen", loesung: "Hydrops fetalis",
    auch: ["Hydrops fetalis", "Hydrops", "fetaler Hydrops", "Hydrops fetalis im Ultraschall"],
    befund: ["Ultraschall eines Fetus, das helle Gewebe ist von einem Flüssigkeitssaum umgeben", "Weichteile verdickt"],
    merke: "Flüssigkeit in mindestens zwei Räumen: Haut, Bauch, Pleura, Perikard.",
    dd: "Isolierter Aszites, Hygroma colli, Chylothorax, fetale Zwerchfellhernie",
    mehr: "Früher war die Rhesusunverträglichkeit die Hauptursache, seit der Anti-D-Prophylaxe überwiegen andere: Herzfehler, Rhythmusstörungen, Chromosomenstörungen, Parvovirus B19, Alpha-Thalassämie und fetofetale Transfusion. Eine Anämie erkennt man im Doppler am schnellen Fluss in der A. cerebri media, dann hilft eine Bluttransfusion über die Nabelschnur. Fetale Tachykardien behandelt man über die Mutter mit Flecainid oder Digoxin. Schwillt die Mutter mit an und bekommt Bluthochdruck, heißt das Spiegelsyndrom. Die Prognose hängt von der Ursache ab."
  },

  // ---------------------------------------------------------- Auge
  {
    id: "cornea-verticillata", fach: "Auge", loesung: "Cornea verticillata",
    auch: ["Cornea verticillata", "Vortexkeratopathie", "Morbus Fabry", "Amiodaron-Keratopathie", "Wirbelkeratopathie", "Fabry", "Hornhautablagerungen durch Amiodaron"],
    befund: ["Feine, cremefarbene Linien im Hornhautepithel", "Sie laufen wirbelförmig in einem Punkt zusammen"],
    merke: "Wirbel auf der Hornhaut: nach Amiodaron fragen. Nimmt er keins, an Fabry denken.",
    dd: "Amiodaron, Chloroquin, Hydroxychloroquin, Eisenlinie, Epithelfalten",
    mehr: "Epithelzellen wandern vom Rand spiralig zur Mitte und nehmen eingelagerte Stoffe mit, dadurch entsteht das Muster. Unter Amiodaron haben es nach einigen Monaten fast alle, es stört das Sehen kaum und ist kein Grund zum Absetzen. Beim Morbus Fabry findet man es schon bei Kindern und auch bei den meisten Frauen mit der Anlage, daher ist die Spaltlampe ein einfacher Suchtest. Ernst zu nehmen ist unter Amiodaron dagegen eine Sehnervenschädigung mit Sehverlust."
  },
  {
    id: "mps-hornhauttruebung", fach: "Auge", loesung: "Hornhauttrübung bei Mukopolysaccharidose",
    auch: ["Hornhauttrübung", "Mukopolysaccharidose", "MPS", "Morbus Hurler", "Maroteaux-Lamy", "Hurler", "Maroteaux-Lamy-Syndrom", "Hornhauttrübung bei Mukopolysaccharidose"],
    befund: ["Hornhaut gleichmäßig milchig getrübt", "Iris und Pupille nur verschwommen zu erkennen"],
    merke: "Hurler hat trübe Augen, der Jäger (Hunter) braucht klare Augen zum Zielen.",
    dd: "Angeborenes Glaukom, Hornhautdystrophie, Zystinose, Narbe nach Keratitis",
    mehr: "Lysosomale Enzyme zum Abbau von Glykosaminoglykanen fehlen, diese sammeln sich auch in der Hornhaut. Trübungen gibt es bei MPS I (Hurler), IV (Morquio) und VI (Maroteaux-Lamy), nicht aber bei Typ II (Hunter). Weitere Zeichen sind grobe Gesichtszüge, große Zunge, steife Gelenke, Nabelhernie, große Leber und Klappenfehler. Vor Narkosen ist Vorsicht nötig, denn Atemwege und Halswirbelsäule sind gefährdet. Gesucht wird mit Glykosaminoglykanen im Urin, dann Enzymtest. Enzymersatz und bei Hurler die frühe Stammzelltransplantation bessern den Verlauf. Dieser Patient war 30 Jahre alt."
  },

  // ---------------------------------------------------------- Endokrin & Stoffwechsel
  {
    id: "cushing-gesicht", fach: "Endokrin & Stoffwechsel", loesung: "Cushing-Syndrom (Vollmondgesicht)",
    auch: ["Cushing-Syndrom", "Cushing", "Vollmondgesicht", "Hyperkortisolismus", "Hypercortisolismus", "Facies lunata", "iatrogenes Cushing-Syndrom"],
    befund: ["Rundes, gerötetes Gesicht", "Unreine Haut mit einzelnen Pickeln"],
    merke: "Spezifisch sind blaurote Striae, Muskelschwäche, blaue Flecken und Wachstumsstopp bei Kindern. Gewicht allein reicht nicht.",
    dd: "Adipositas, metabolisches Syndrom, PCOS, Alkohol, Rosazea",
    mehr: "Häufigste Ursache ist Kortison als Medikament. Hier war es inhalatives Fluticason, dessen Abbau durch ein weiteres Medikament gehemmt wurde, wie man es auch von Ritonavir kennt. Sucht man eine körpereigene Ursache, nimmt man zwei von drei Tests: 1 mg Dexamethason am Abend, freies Kortisol im 24-Stunden-Urin oder Speichelkortisol um Mitternacht. Danach trennt ACTH: niedrig heißt Nebenniere, hoch meist Hypophyse (Morbus Cushing). Behandelt wird operativ. Eine längere Kortisontherapie darf nie abrupt enden."
  },
  {
    id: "addison-haut", fach: "Endokrin & Stoffwechsel", loesung: "Morbus Addison (Hyperpigmentierung)",
    auch: ["Morbus Addison", "Nebennierenrindeninsuffizienz", "Addison", "Addison-Krankheit", "primäre Nebennierenrindeninsuffizienz", "Nebenniereninsuffizienz", "Bronzehaut"],
    befund: ["Haut der Beine gleichmäßig dunkelbraun", "Verstärkt an Knien und Fußrücken"],
    merke: "Bräune ohne Sonne, auch an Handlinien, Narben und Mundschleimhaut, dazu Müdigkeit und Salzhunger.",
    dd: "Sonnenbräune, Hämochromatose, Medikamente wie Minocyclin, ektopes ACTH, Schwangerschaft",
    mehr: "Meist zerstören Autoantikörper gegen die 21-Hydroxylase die Nebennierenrinde, weltweit ist Tuberkulose wichtig. Das Vorläuferprotein von ACTH liefert auch MSH, deshalb wird die Haut dunkel, nur bei der primären Form. Natrium ist niedrig, Kalium hoch, das Kortisol am Morgen niedrig, ACTH hoch, gesichert wird mit dem ACTH-Test. Man ersetzt Hydrokortison und Fludrokortison. Bei Fieber wird die Dosis verdoppelt bis verdreifacht, bei Erbrechen gespritzt. In der Krise gibt man sofort 100 mg Hydrokortison und Kochsalzlösung. Notfallausweis nicht vergessen."
  },
  {
    id: "praetibiales-myxoedem", fach: "Endokrin & Stoffwechsel", loesung: "Prätibiales Myxödem und Akropachie",
    auch: ["prätibiales Myxödem", "Morbus Basedow", "Basedow", "Akropachie", "thyreoidale Dermopathie", "Myxödem", "Prätibiales Myxödem bei Basedow"],
    befund: ["Unten: rötliche, derbe Knoten und Platten an den Schienbeinen", "Oben: geschwollene Finger mit verdickten Endgliedern"],
    merke: "Nicht wegdrückbar. Wer es hat, hat fast immer auch die Augenbeteiligung.",
    dd: "Erythema nodosum, Lymphödem, Necrobiosis lipoidica, venöses Ödem",
    mehr: "Antikörper gegen den TSH-Rezeptor regen Fibroblasten in der Haut an, Glykosaminoglykane zu bilden, die Wasser binden. Der Name verwirrt, denn die meisten Betroffenen haben eine Überfunktion oder hatten sie. Die Merseburger Trias des Morbus Basedow besteht aus Struma, Exophthalmus und Tachykardie. Zusätzliche Trommelschlegelfinger mit Schwellung heißen Akropachie, das ist selten. Rauchen verschlechtert Augen und Haut. Die Hautveränderung behandelt man mit starken Kortisonsalben unter Folie und Kompression, viele bilden sich über Jahre zurück."
  },
  {
    id: "endokrine-orbitopathie", fach: "Endokrin & Stoffwechsel", loesung: "Endokrine Orbitopathie (MRT)",
    auch: ["endokrine Orbitopathie", "Morbus Basedow", "EO", "Basedow", "Exophthalmus", "Graves-Orbitopathie", "thyreoidassoziierte Orbitopathie", "Ophthalmopathie"],
    befund: ["Axiales MRT der Augenhöhlen: Augenmuskeln verdickt (Pfeile)", "Augäpfel vorgetrieben"],
    merke: "Dicker Muskelbauch, schlanker Sehnenansatz. Bei der Myositis ist auch die Sehne dick.",
    dd: "Orbitale Myositis, Lymphom, Orbitaphlegmone, Karotis-Sinus-cavernosus-Fistel, Tumor",
    mehr: "Autoantikörper gegen TSH- und IGF-1-Rezeptoren lassen Fett und Muskeln anschwellen. Meist sind M. rectus inferior und medialis zuerst betroffen, daher Doppelbilder beim Blick nach oben. Zeichen heißen nach Graefe (Lid bleibt beim Blick nach unten zurück), Stellwag (seltener Lidschlag) und Dalrymple (sichtbare Sklera oben). Farbensehen und Sehschärfe prüfen, denn der Sehnerv kann gequetscht werden. Rauchen ist der wichtigste beeinflussbare Risikofaktor. Aktive Entzündung behandelt man mit Methylprednisolon i.v., alternativ Teprotumumab, Bestrahlung oder Entlastungsoperation. Radiojod kann sie verschlechtern."
  },
  {
    id: "akromegalie-zaehne", fach: "Endokrin & Stoffwechsel", loesung: "Akromegalie (Zahnlücken)",
    auch: ["Akromegalie", "Diastema", "Hypophysenadenom", "Wachstumshormonüberschuss", "Diastemata", "Zahnlücken bei Akromegalie", "Riesenwuchs"],
    befund: ["Lücken zwischen den unteren Schneidezähnen", "Unterkiefer steht weit vor"],
    merke: "Ring zu eng, Schuhe zu klein, Hut zu klein, Zähne rücken auseinander. Alte Fotos vergleichen.",
    dd: "Angeborene Zahnlücken, Parodontitis, Makroglossie, Progenie",
    mehr: "Ein Tumor der Hypophyse bildet zu viel Wachstumshormon, bis zur Diagnose vergehen oft über fünf Jahre. Vor Schluss der Wachstumsfugen entsteht Riesenwuchs. Suchtest ist IGF-1, die Bestätigung gelingt, wenn Glukose das Wachstumshormon nicht unterdrückt. Folgen sind Bluthochdruck, Diabetes, Herzvergrößerung, Schlafapnoe, Karpaltunnelsyndrom und Darmpolypen, daher gehört eine Koloskopie dazu. Behandlung der Wahl ist die Operation durch die Nase, sonst Somatostatin-Analoga, Pegvisomant oder Bestrahlung. Bitemporale Hemianopsie zeigt Druck auf das Chiasma."
  },
  {
    id: "pseudohypoparathyreoidismus", fach: "Endokrin & Stoffwechsel", loesung: "Pseudohypoparathyreoidismus (Brachymetakarpie)",
    auch: ["Pseudohypoparathyreoidismus", "Brachymetakarpie", "Albright-Osteodystrophie", "Albrightsche hereditäre Osteodystrophie", "Albright", "Brachymetakarpie IV", "verkürzte Metakarpalia", "Pseudohypoparathyroidismus"],
    befund: ["Röntgenbild der Hand: vierter und fünfter Mittelhandknochen verkürzt (Pfeil)", "Die Linie über die Köpfchen verläuft nicht gerade"],
    merke: "Faust machen: Statt eines Knöchels sieht man eine Delle. Kalzium niedrig trotz hohem Parathormon.",
    dd: "Turner-Syndrom, Hypoparathyreoidismus, Pseudopseudohypoparathyreoidismus, alte Fraktur",
    mehr: "Der Körper bildet genug Parathormon, aber das Gewebe reagiert nicht, weil das G-Protein (GNAS) defekt ist. Dadurch fällt Kalzium und steigt Phosphat. Typisch sind Kleinwuchs, rundes Gesicht, Übergewicht und Verkalkungen unter der Haut. Vererbt über die Mutter treten Hormonresistenz und Äußeres auf, über den Vater nur das Äußere, das heißt Pseudopseudohypoparathyreoidismus. Ein kurzer vierter Mittelhandknochen kommt auch beim Turner-Syndrom vor. Behandelt wird mit Calcitriol und Kalzium, Schilddrüse und Wachstum kontrolliert man mit."
  },
  {
    id: "trousseau-zeichen", fach: "Endokrin & Stoffwechsel", loesung: "Trousseau-Zeichen (Pfötchenstellung)",
    auch: ["Trousseau-Zeichen", "Pfötchenstellung", "Tetanie", "Hypokalzämie", "Hypocalcämie", "Karpalspasmus", "Geburtshelferhand", "Trousseau"],
    befund: ["Handgelenk und Fingergrundgelenke gebeugt", "Finger gestreckt, Daumen angelegt (nachgestellt)"],
    merke: "Blutdruckmanschette drei Minuten über systolisch: Pfötchen. Chvostek: Klopfen vor dem Ohr, Mund zuckt.",
    dd: "Hyperventilationstetanie, Dystonie, Spastik, Hypomagnesiämie",
    mehr: "Fehlt ionisiertes Kalzium, werden Nerven und Muskeln übererregbar. Häufigste Ursache ist eine Operation an der Schilddrüse, bei der die Nebenschilddrüsen leiden, danach folgen Vitamin-D-Mangel, Nierenversagen, Pankreatitis und Magnesiummangel. Bei Hyperventilation ist das Gesamtkalzium normal, nur der freie Anteil sinkt durch die Alkalose. Im EKG verlängert sich die QT-Zeit. Bei Krämpfen gibt man Kalziumglukonat langsam i.v. unter Monitor, dazu Magnesium, wenn es niedrig ist. Mit dem Trousseau-Syndrom, der wandernden Thrombose bei Krebs, hat das nichts zu tun."
  },
  {
    id: "diabetischer-fuss", fach: "Endokrin & Stoffwechsel", loesung: "Diabetisches Fußsyndrom (neuropathisches Ulkus)",
    auch: ["diabetischer Fuß", "diabetisches Fußsyndrom", "Malum perforans", "neuropathisches Ulkus", "diabetisches Fußulkus", "Fersenulkus", "DFS", "diabetisches Ulkus", "Mal perforant"],
    befund: ["Scharf begrenztes Geschwür an der Ferse", "Umgebende Haut warm und gut durchblutet wirkend"],
    merke: "Neuropathisch: warm, rosig, schmerzlos, an Druckstellen. Ischämisch: kalt, blass, schmerzhaft, an den Zehen.",
    dd: "Ischämisches Ulkus, Dekubitus, Vaskulitis, Plattenepithelkarzinom",
    mehr: "Fehlendes Gefühl, Druck und schlechte Durchblutung wirken zusammen. Bei dieser 47-Jährigen begann es mit einer Blase. Man prüft mit Monofilament und Stimmgabel, tastet die Pulse und misst den Zehendruck, weil der Knöchel-Arm-Index durch Mediasklerose falsch hoch sein kann. Behandelt wird mit vollständiger Entlastung, Wundreinigung, Antibiotika nur bei Infektion und Wiederherstellung der Durchblutung. Stößt die Sonde auf Knochen, besteht der Verdacht auf Osteomyelitis. Tägliche Fußkontrolle und podologische Betreuung verhindern viele Amputationen."
  },
  {
    id: "mediane-halszyste", fach: "Endokrin & Stoffwechsel", loesung: "Mediane Halszyste",
    auch: ["mediane Halszyste", "Ductus-thyreoglossus-Zyste", "Thyreoglossuszyste", "Halszyste", "Thyroglossuszyste", "Zyste des Ductus thyreoglossus"],
    befund: ["Rundliche Schwellung in der Mitte des Halses", "Haut darüber unauffällig"],
    merke: "Zunge herausstrecken: Knoten steigt mit nach oben. Mitte: median. Seitlich am Kopfnicker: lateral.",
    dd: "Laterale Halszyste, Lymphknoten, Dermoidzyste, Schilddrüsenknoten, Lipom",
    mehr: "Die Schilddrüse wandert beim Embryo vom Zungengrund nach unten, der Gang bildet sich normalerweise zurück. Bleibt ein Rest, entsteht eine Zyste, meist vor dem 20. Lebensjahr, oft nach einem Infekt der oberen Atemwege. Vor der Operation prüft man im Schall, ob eine normale Schilddrüse vorhanden ist, sonst entfernt man womöglich das einzige Gewebe. Nach Sistrunk nimmt man das Mittelstück des Zungenbeins mit heraus, sonst kommt sie häufig wieder. In etwa 1 % findet sich ein papilläres Karzinom."
  },
  {
    id: "porphyrie-urin", fach: "Endokrin & Stoffwechsel", loesung: "Porphyrie (Urin nach Lichteinwirkung)",
    auch: ["Porphyrie", "akute intermittierende Porphyrie", "AIP", "Porphyrinurie", "akute Porphyrie", "hepatische Porphyrie"],
    befund: ["Links gelber Urin am ersten Tag", "Rechts derselbe Urin nach drei Tagen in der Sonne: portweinrot"],
    merke: "Bauchschmerz, Lähmung, Psychose, Hyponatriämie und alle Bilder normal: Urin ans Fenster stellen.",
    dd: "Hämaturie, Rote Bete, Rifampicin, Myoglobinurie, Bleivergiftung",
    mehr: "Bei der akuten intermittierenden Porphyrie fehlt Porphobilinogen-Desaminase, Vorstufen des Häms sammeln sich an. Auslöser sind Hunger, Alkohol, der Zyklus und Medikamente wie Barbiturate, Carbamazepin und Sulfonamide. Betroffen sind meist junge Frauen, viele werden unnötig am Bauch operiert. Im Anfall misst man Porphobilinogen im Spontanurin, vor Licht geschützt. Behandelt wird mit Glukose und Hämarginat i.v., Auslöser meiden. Bei häufigen Anfällen beugt Givosiran vor. Diese Form macht keine Hautsymptome, anders als die Porphyria cutanea tarda."
  },

  // ---------------------------------------------------------- Nuklearmedizin
  {
    id: "autonomes-adenom", fach: "Nuklearmedizin", loesung: "Autonomes Adenom der Schilddrüse",
    auch: ["autonomes Adenom", "heißer Knoten", "autonomes Schilddrüsenadenom", "Schilddrüsenautonomie", "unifokale Autonomie", "toxisches Adenom"],
    befund: ["Schilddrüsenszintigramm einer Struma", "In der Mitte ein Areal mit sehr hoher Speicherung (rot)"],
    merke: "Heiß ist fast nie Krebs. Kalt ist in etwa 3 bis 5 % bösartig.",
    dd: "Morbus Basedow (gleichmäßig hoch), Hashimoto-Thyreoiditis, multifokale Autonomie, Thyreoiditis de Quervain (kaum Speicherung)",
    mehr: "Eine aktivierende Mutation im TSH-Rezeptor macht den Knoten unabhängig von der Steuerung, das übrige Gewebe wird unterdrückt. Häufig ist das in Jodmangelgebieten bei älteren Menschen. Achtung bei jodhaltigem Kontrastmittel und Amiodaron, sie können eine Hyperthyreose bis zur thyreotoxischen Krise auslösen. Bei Risiko schützt man vorher mit Perchlorat und Thiamazol. Thyreostatika heilen die Autonomie nicht, dauerhaft helfen Radiojod, Operation oder Thermoablation. Üblich ist die Szintigraphie mit Tc-99m-Pertechnetat, hier wurde I-131 verwendet."
  },

  // ---------------------------------------------------------- Klinische Zeichen
  {
    id: "beinoedem", fach: "Klinische Zeichen", loesung: "Eindrückbares Beinödem",
    auch: ["Beinödem", "Ödem", "Beinödeme", "eindrückbares Ödem", "Knöchelödem", "Unterschenkelödem", "periphere Ödeme"],
    befund: ["Links drückt ein Finger auf den Unterschenkel", "Rechts bleibt eine Delle zurück"],
    merke: "Delle bleibt: Wasser. Keine Delle: Lymphödem oder Myxödem. Zehenhaut nicht abhebbar (Stemmer): Lymphödem.",
    dd: "Lymphödem, Lipödem, Thrombose, Myxödem",
    mehr: "Beidseitig denkt man an Herz, Niere, Leber, Eiweißmangel und Medikamente wie Amlodipin, Kortison, Gabapentin und NSAR. Einseitig steht die Thrombose an erster Stelle. Die Basisdiagnostik umfasst Urin auf Eiweiß, Kreatinin, Albumin, Leberwerte, BNP und Schall. Ein Ödem durch Amlodipin spricht nicht auf Diuretika an, hier hilft ein ACE-Hemmer oder der Wechsel. Kompression ist bei dekompensierter Herzinsuffizienz und schwerer Durchblutungsstörung nicht erlaubt."
  },
  {
    id: "trockene-gangraen", fach: "Klinische Zeichen", loesung: "Trockene Gangrän",
    auch: ["Gangrän", "trockene Gangrän", "pAVK", "Nekrose", "Zehengangrän", "periphere arterielle Verschlusskrankheit", "Zehennekrose", "pAVK Stadium IV", "diabetische Gangrän"],
    befund: ["Erste bis vierte Zehe rechts schwarz und eingetrocknet", "Rötlicher Rand zum gesunden Gewebe"],
    merke: "Trocken und schwarz: Mumie, Zeit zum Planen. Feucht, stinkend, Fieber: sofort operieren.",
    dd: "Feuchte Gangrän, Erfrierung, Cholesterinembolie, Thrombangiitis obliterans, Purpura fulminans",
    mehr: "Die Durchblutung reicht nicht mehr aus, das Gewebe stirbt ab. Meist liegen Arteriosklerose und Diabetes zugrunde. Bei Fontaine ist das Stadium IV. Zuerst wird die Durchblutung wiederhergestellt, dann amputiert man so sparsam wie möglich, sonst heilt die Wunde nicht. Dazu gehören ein Plättchenhemmer, Statin, Rauchstopp und Blutzuckereinstellung. Plötzliche Blässe, Schmerz, Pulslosigkeit, Taubheit und Lähmung bedeuten dagegen einen akuten Verschluss, dann bleiben etwa sechs Stunden."
  },
  {
    id: "zyanose", fach: "Klinische Zeichen", loesung: "Zyanose der Hand",
    auch: ["Zyanose", "zentrale Zyanose", "periphere Zyanose", "Blausucht", "Akrozyanose"],
    befund: ["Finger und Handfläche bläulich-grau verfärbt", "Bei niedriger Sauerstoffsättigung"],
    merke: "Zunge ansehen: blau heißt zentral, rosa heißt peripher. Ab 5 g/dl desoxygeniertem Hämoglobin sichtbar.",
    dd: "Methämoglobinämie, Argyrie, Raynaud-Syndrom, Farbstoff der Kleidung",
    mehr: "Zentrale Zyanose entsteht durch Lungenkrankheit oder Rechts-links-Shunt, periphere durch Kälte, Schock oder Gefäßverschluss, weil das Gewebe mehr Sauerstoff ausschöpft. Bei schwerer Anämie kann die Zyanose fehlen, obwohl zu wenig Sauerstoff da ist, bei Polyglobulie tritt sie früh auf. Bleibt die Haut unter Sauerstoff blau und zeigt das Pulsoxymeter um 85 %, denkt man an Methämoglobin. Kohlenmonoxid macht nicht blau und täuscht dem Pulsoxymeter normale Werte vor. Die Blutgasanalyse mit CO-Oximetrie klärt es."
  },
  {
    id: "halsvenenstauung", fach: "Klinische Zeichen", loesung: "Halsvenenstauung",
    auch: ["Halsvenenstauung", "gestaute Halsvenen", "Jugularvenenstauung", "Rechtsherzinsuffizienz", "Einflussstauung", "erhöhter Jugularvenendruck"],
    befund: ["Prall gefüllte äußere Halsvene bei angehobenem Oberkörper (Pfeil)", "Sauerstoffbrille liegt an"],
    merke: "45 Grad Oberkörper: Reicht die Füllung mehr als 3 cm über den Brustbeinwinkel, ist der Druck zu hoch.",
    dd: "Vena-cava-superior-Syndrom, Perikardtamponade, Spannungspneumothorax, Lungenembolie, Trikuspidalinsuffizienz",
    mehr: "Die Halsvenen sind ein Druckmesser für den rechten Vorhof. Dieser Patient hatte eine Herzinsuffizienz. Drückt man auf die Leber und bleibt die Vene gefüllt, ist der hepatojuguläre Reflux positiv. Steigt die Füllung beim Einatmen, heißt das Kussmaul-Zeichen und weist auf Konstriktion oder Rechtsherzinfarkt. Im Notfall mit Schock trennt der Blick auf den Hals: gestaut bei Tamponade, Spannungspneumothorax, Embolie und Herzversagen, leer bei Blutung und Sepsis."
  },
  {
    id: "janeway-laesionen", fach: "Klinische Zeichen", loesung: "Janeway-Läsionen",
    auch: ["Janeway-Läsionen", "Janeway-Läsion", "infektiöse Endokarditis", "Endokarditis", "Janeway", "bakterielle Endokarditis", "Janeway-Flecken"],
    befund: ["Kleine, flache, rötliche Flecken in der Handfläche", "Nicht erhaben, nicht druckschmerzhaft"],
    merke: "Janeway: jammert nicht (schmerzlos, flach). Osler: Oh weh (schmerzhaft, Knoten).",
    dd: "Osler-Knötchen, Vaskulitis, Erythema multiforme, sekundäre Syphilis",
    mehr: "Es sind kleine septische Embolien mit Mikroabszessen in der Haut, typisch bei akuter Endokarditis durch Staphylococcus aureus wie bei diesem 36-Jährigen. Fieber plus neues Herzgeräusch heißt Endokarditis, bis das Gegenteil bewiesen ist. Vor dem ersten Antibiotikum nimmt man mindestens drei Blutkulturen aus verschiedenen Stellen ab. Danach folgt die Echokardiographie durch die Speiseröhre. Die Diagnose stützt sich auf die Duke-Kriterien. Behandelt wird vier bis sechs Wochen, bei Herzinsuffizienz, Abszess oder großen Vegetationen operiert."
  },
  {
    id: "osler-knoetchen", fach: "Klinische Zeichen", loesung: "Osler-Knötchen",
    auch: ["Osler-Knötchen", "Osler-Knoten", "infektiöse Endokarditis", "Endokarditis", "subakute Endokarditis", "Osler nodes", "Oslerknötchen", "Endocarditis lenta"],
    befund: ["Einzelne rötliche, leicht erhabene Stellen an Fingern und Hand", "Das Muster in der Handfläche ist eine Bemalung oder Tätowierung"],
    merke: "Schmerzhafte Knötchen an Fingerbeeren und Zehen: Osler. Nicht verwechseln mit Morbus Osler der Gefäße.",
    dd: "Janeway-Läsionen, Frostbeulen, Lupus erythematodes, Gonokokkensepsis",
    mehr: "Immunkomplexe lagern sich in kleinen Gefäßen ab, deshalb treten die Knötchen eher bei subakuter Endokarditis auf, die über Wochen läuft. Erreger sind häufig Streptokokken der Viridansgruppe und Enterokokken. Zu den Zeichen gehören auch Splitterblutungen, Roth-Flecken der Netzhaut und eine Glomerulonephritis. Findet man Streptococcus gallolyticus, gehört eine Koloskopie dazu. Eine Prophylaxe vor Zahneingriffen erhalten nur Hochrisikopatienten: Klappenersatz, frühere Endokarditis und bestimmte angeborene Herzfehler."
  },
  {
    id: "cullen-zeichen", fach: "Klinische Zeichen", loesung: "Cullen-Zeichen",
    auch: ["Cullen-Zeichen", "Cullen", "akute Pankreatitis", "nekrotisierende Pankreatitis", "Cullen-Phänomen", "hämorrhagische Pankreatitis"],
    befund: ["Bläulich-roter Bluterguss rund um den Nabel", "Bauch gespannt"],
    merke: "Cullen: Nabel (Central). Grey Turner: Flanke (umdrehen). Beide heißen: Blutung im Bauch.",
    dd: "Bluterguss nach Heparinspritze, rupturierte Eileiterschwangerschaft, Aortenruptur, Leistenhämatom",
    mehr: "Blut und Pankreasenzyme wandern entlang des Ligamentum falciforme zum Nabel. Das Zeichen erscheint erst nach ein bis zwei Tagen und nur bei etwa 1 bis 3 % der akuten Pankreatitiden, zeigt dann aber einen schweren Verlauf an. Ursprünglich beschrieb es Thomas Cullen bei einer geplatzten Eileiterschwangerschaft. Dieser 36-Jährige hatte nach einem Alkoholexzess eine Pankreatitis. Bei Schock und Bauchschmerz kommt auch die Ruptur eines Aortenaneurysmas infrage, dann zählt jede Minute."
  },
  {
    id: "grey-turner-zeichen", fach: "Klinische Zeichen", loesung: "Grey-Turner-Zeichen",
    auch: ["Grey-Turner-Zeichen", "Grey Turner", "Flankenhämatom", "akute Pankreatitis", "hämorrhagische Pankreatitis", "nekrotisierende Pankreatitis", "retroperitoneale Blutung", "Turner-Zeichen"],
    befund: ["Mehrere bläuliche Blutergüsse an der Flanke", "Kein Trauma in der Vorgeschichte"],
    merke: "Flanke blau ohne Sturz: retroperitoneale Blutung.",
    dd: "Trauma, Antikoagulation mit Psoashämatom, Aortenruptur, Nierenruptur",
    mehr: "Blut gelangt aus dem Raum hinter dem Bauchfell durch eine Lücke in der Bauchwand (Lumbaldreieck) unter die Haut. Neben der nekrotisierenden Pankreatitis kommen geplatztes Aortenaneurysma, Blutung unter Antikoagulation und Komplikationen nach Leistenpunktion infrage. Bei stabilem Kreislauf klärt das CT mit Kontrastmittel die Quelle. Diese 40-jährige Patientin hatte brettharten Bauch und niedrigen Blutdruck. Bei schwerer Pankreatitis gehören Überwachung, bedarfsgerechte Flüssigkeit und frühe enterale Ernährung dazu, Nekrosen werden möglichst erst nach vier Wochen angegangen."
  },
  {
    id: "battle-zeichen", fach: "Klinische Zeichen", loesung: "Battle-Zeichen",
    auch: ["Battle-Zeichen", "Schädelbasisfraktur", "retroaurikuläres Hämatom", "Battle's sign", "Battle", "Schädelbasisbruch", "Mastoidhämatom", "Felsenbeinfraktur", "laterobasale Fraktur"],
    befund: ["Bläulicher Bluterguss hinter dem Ohr über dem Warzenfortsatz", "Ohrmuschel nach vorn geklappt"],
    merke: "Hinter dem Ohr blau: Felsenbein. Brillenhämatom: vordere Schädelbasis. Keine Sonde durch die Nase!",
    dd: "Direkte Prellung, Kopfschwartenhämatom, Mastoiditis, Misshandlung",
    mehr: "Der Bluterguss erscheint oft erst nach ein bis drei Tagen, sein Fehlen schließt einen Bruch früh nicht aus. Weitere Hinweise sind Blut hinter dem Trommelfell, klare Flüssigkeit aus Ohr oder Nase, Hörverlust und Fazialislähmung. Liquor weist man mit Beta-2-Transferrin nach. Das CT in dünnen Schichten zeigt den Bruch, bei Verlauf durch den Karotiskanal kommt eine Gefäßdarstellung dazu. Die meisten Liquorfisteln schließen sich in einer Woche. Antibiotika gibt man nicht routinemäßig, gegen Pneumokokken wird geimpft."
  },
  {
    id: "palmarerythem", fach: "Klinische Zeichen", loesung: "Palmarerythem",
    auch: ["Palmarerythem", "Leberzirrhose", "Leberhautzeichen", "Erythema palmare", "rote Handflächen"],
    befund: ["Beide Handflächen gerötet, vor allem an Daumen- und Kleinfingerballen", "Mitte der Hand blasser"],
    merke: "Lackzunge, Spider naevi, Palmarerythem, Bauchglatze, Gynäkomastie: Leber ansehen.",
    dd: "Schwangerschaft, Hyperthyreose, rheumatoide Arthritis, Handekzem, familiär",
    mehr: "Erweiterte Kapillaren machen die Handflächen warm und rot, vermutlich weil die Leber Östrogene schlechter abbaut. Etwa ein Viertel der Menschen mit Zirrhose zeigt es. In der Schwangerschaft ist es harmlos und verschwindet nach der Geburt. Mögliche andere Auslöser sind Hyperthyreose, Kollagenosen und Medikamente wie Amiodaron. Findet man weitere Leberhautzeichen, bestimmt man Leberwerte, Thrombozyten, Albumin und Quick, dazu Schall mit Elastographie. Eine Behandlung der Hände selbst ist nicht nötig."
  },
  {
    id: "spider-naevi", fach: "Klinische Zeichen", loesung: "Spider naevi",
    auch: ["Spider naevi", "Spider naevus", "Lebersternchen", "Naevus araneus", "Spinnennävi", "Leberzirrhose", "Gefäßspinnen", "Spinnennävus"],
    befund: ["Mehrere rote Flecken mit feinen, strahlenförmigen Gefäßen", "Verteilt über den Oberkörper"],
    merke: "Auf die Mitte drücken: alles wird blass, dann füllt es sich von innen nach außen.",
    dd: "Morbus Osler, senile Angiome, Petechien, Teleangiektasien bei CREST",
    mehr: "Eine kleine Arteriole in der Mitte speist die feinen Beinchen. Einzelne haben auch gesunde Menschen, Kinder und Schwangere. Mehr als fünf, vor allem an Dekolleté, Gesicht und Armen, sprechen für eine Leberzirrhose. Sie sitzen fast nur im Abflussgebiet der oberen Hohlvene. Große Spider naevi gehen mit höherem Risiko für Varizenblutung einher. Behandeln muss man sie nicht, störende im Gesicht verschließt ein Laser. Wichtiger ist, die Leberkrankheit zu finden und Ursachen wie Alkohol und Hepatitis zu behandeln."
  },
  {
    id: "leukonychie", fach: "Klinische Zeichen", loesung: "Leukonychia totalis",
    auch: ["Leukonychie", "Leukonychia totalis", "Weißnägel", "Milchglasnägel", "Leukonychia", "Terry-Nägel", "weiße Nägel"],
    befund: ["Alle Fingernägel vollständig weiß", "Haut unauffällig"],
    merke: "Bleibt der Nagel beim Drücken weiß und wächst das Weiß heraus, sitzt es im Nagel. Verschwindet es, sitzt es darunter.",
    dd: "Terry-Nägel bei Leberzirrhose, Lindsay-Nägel bei Niereninsuffizienz, Onychomykose, Hypalbuminämie",
    mehr: "Bei der echten Leukonychie ist die Nagelplatte selbst verändert, weil die Matrix unreif verhornt. Die völlig weiße Form ist selten und meist erblich, etwa durch Mutationen in PLCD1. Bei diesem jungen Mann fand sich keine Ursache. Kleine weiße Punkte stammen fast immer von kleinen Verletzungen, nicht von Kalziummangel. Scheinbare Leukonychien entstehen im Nagelbett: Terry-Nägel sind weiß mit braunem Rand (Leber, Herz), Halb-und-halb-Nägel weisen auf die Niere. Eine Behandlung ist nicht nötig."
  },
  {
    id: "muehrcke-linien", fach: "Klinische Zeichen", loesung: "Muehrcke-Linien",
    auch: ["Muehrcke-Linien", "Muehrcke", "Muehrcke-Bänder", "Muehrcke-Nägel", "Hypalbuminämie", "weiße Querbänder", "Hypoalbuminämie"],
    befund: ["Paarige weiße Querbänder auf mehreren Nägeln", "Dazwischen normale rosa Farbe"],
    merke: "Muehrcke: paarig, wächst nicht mit, verschwindet auf Druck. Mees: wächst heraus, Arsen oder Chemotherapie.",
    dd: "Mees-Linien, Beau-Reil-Furchen, Leukonychie durch Verletzung",
    mehr: "Die Bänder liegen im Nagelbett, vermutlich drückt ein Ödem auf die Gefäße. Klassisch weisen sie auf ein Albumin unter 2,2 g/dl hin, etwa beim nephrotischen Syndrom, Leberzirrhose oder Mangelernährung. Steigt das Albumin, verschwinden sie. Hier traten sie unter Chemotherapie auf, das geht auch bei normalem Albumin. Zur Klärung reichen Albumin im Serum, Eiweiß im Urin und Leberwerte. Anders als Beau-Reil-Furchen kann man sie nicht tasten."
  },
  {
    id: "mees-linien", fach: "Klinische Zeichen", loesung: "Mees-Linien",
    auch: ["Mees-Linien", "Mees", "Mees-Streifen", "Arsenvergiftung", "Mees-Bänder", "Meessche Streifen", "Mees-Nagelbänder"],
    befund: ["Mehrere weißliche Querstreifen im Fingernagel", "Die Oberfläche ist glatt"],
    merke: "Ein Nagel wächst etwa 3 mm im Monat. Abstand zur Nagelfalz messen, dann kennt man den Zeitpunkt.",
    dd: "Muehrcke-Linien, Beau-Reil-Furchen, Leukonychie durch Verletzung",
    mehr: "Die Streifen liegen in der Nagelplatte und wandern beim Wachsen nach vorn. Berühmt sind sie durch die Arsenvergiftung, sie kommen aber auch bei Thallium, Kohlenmonoxid, schwerer Krankheit und Chemotherapie vor. Dieser Patient hatte vier Zyklen Doxorubicin und Cyclophosphamid erhalten, jeder hinterließ einen Streifen. Akute Arsenvergiftung beginnt mit reiswasserartigem Durchfall, später folgen Neuropathie und Hyperkeratosen der Handflächen. Nachgewiesen wird Arsen im 24-Stunden-Urin, in Haaren und Nägeln noch nach Monaten."
  },
  {
    id: "onycholyse", fach: "Klinische Zeichen", loesung: "Onycholyse",
    auch: ["Onycholyse", "Nagelablösung", "Onycholysis", "Nagelplattenablösung", "Plummer-Nägel"],
    befund: ["Weißlich abgehobene Nagelplatte an Ring- und Kleinfinger", "Die Ablösung beginnt am freien Rand"],
    merke: "Psoriasis hat am Rand einen rötlich-gelben Saum. Ring- und Kleinfinger bei Hyperthyreose (Plummer).",
    dd: "Onychomykose, Nagelpsoriasis, Trauma, Hyperthyreose, Medikamente wie Doxycyclin",
    mehr: "Die Nagelplatte löst sich vom Bett, Luft darunter lässt sie weiß erscheinen. Häufig sind kleine Verletzungen durch lange Nägel, Wasser und Maniküre. Wichtige andere Ursachen sind Pilz, Psoriasis, Hyperthyreose und Taxane. Unter Doxycyclin und Sonne entsteht eine Photo-Onycholyse. Grüne Farbe spricht für Pseudomonas. Hier war der Pilztest negativ. Man kürzt den losen Teil, hält die Finger trocken und trägt Handschuhe mit Baumwollfutter. An einem einzelnen Nagel ohne Besserung denkt man an ein Plattenepithelkarzinom."
  },
  {
    id: "krallenhand", fach: "Klinische Zeichen", loesung: "Krallenhand (Ulnarislähmung)",
    auch: ["Krallenhand", "Ulnarislähmung", "Ulnarisparese", "Nervus-ulnaris-Läsion", "Ulnarisläsion", "Läsion des N. ulnaris", "Schädigung des N. ulnaris"],
    befund: ["Ring- und Kleinfinger im Grundgelenk überstreckt, sonst gebeugt", "Übrige Finger gestreckt (nachgestellt)"],
    merke: "Radialis: Fallhand. Medianus: Schwurhand. Ulnaris: Krallenhand. Froment-Zeichen: Daumen knickt beim Papierhalten ein.",
    dd: "Dupuytren-Kontraktur, Klumpke-Lähmung, Lepra, Volkmann-Kontraktur",
    mehr: "Der N. ulnaris versorgt fast alle kleinen Handmuskeln. Fallen sie aus, überwiegen die langen Strecker am Grundgelenk und die Beuger an den Mittelgelenken. Häufigster Schadensort ist die Rinne am Ellenbogen, seltener die Loge de Guyon am Handgelenk, etwa bei Radfahrern. Bei hoher Läsion ist die Kralle geringer, weil auch der tiefe Beuger ausfällt (Ulnaris-Paradox). Die Neurographie zeigt den Ort. Am Ellenbogen helfen Polster und das Vermeiden starker Beugung, bei Schwäche die Operation."
  },
  {
    id: "affenhand", fach: "Klinische Zeichen", loesung: "Affenhand (Medianusläsion)",
    auch: ["Affenhand", "Medianusläsion", "Medianuslähmung", "Medianusparese", "Thenaratrophie", "Läsion des N. medianus", "Nervus-medianus-Läsion"],
    befund: ["Daumen liegt in einer Ebene mit den übrigen Fingern", "Der Daumenballen ist abgeflacht"],
    merke: "Flaschenzeichen: Die Haut zwischen Daumen und Zeigefinger liegt beim Greifen einer Flasche nicht an.",
    dd: "Karpaltunnelsyndrom, Radikulopathie C8, amyotrophe Lateralsklerose, Rhizarthrose",
    mehr: "Bei Schädigung am Handgelenk fallen Abduktion und Opposition des Daumens aus, der Ballen schwindet. Liegt der Schaden höher am Arm, können Daumen, Zeige- und Mittelfinger beim Faustschluss nicht beugen, dann entsteht die Schwurhand. Beim N. interosseus anterior fällt nur das Beugen der Endglieder aus, der Kranke formt kein O mit Daumen und Zeigefinger. Gefühlsstörungen betreffen die ersten dreieinhalb Finger. Ursachen sind Karpaltunnel, Schnittverletzungen, Humerusbruch und Dialyseshunt. Schnittwunden am Handgelenk immer auf Nerv und Sehnen prüfen."
  },
  {
    id: "anisokorie", fach: "Klinische Zeichen", loesung: "Anisokorie",
    auch: ["Anisokorie", "ungleiche Pupillen", "Pupillendifferenz", "ungleich große Pupillen"],
    befund: ["Eine Pupille deutlich weiter als die andere", "Lider stehen auf gleicher Höhe"],
    merke: "Im Dunkeln größerer Unterschied: die enge Pupille ist krank (Horner). Im Hellen größer: die weite ist krank.",
    dd: "Physiologische Anisokorie, Horner-Syndrom, Okulomotoriusparese, Pupillotonie, Augentropfen",
    mehr: "Bis zu 20 % der Menschen haben einen kleinen Unterschied unter 1 mm, der bei jedem Licht gleich bleibt. Weite Pupille plus hängendes Lid plus Doppelbilder heißt Okulomotoriusparese, dann sofort Gefäßdarstellung wegen Aneurysma der A. communicans posterior. Bei Bewusstlosen nach Schädeltrauma zeigt eine weite, lichtstarre Pupille die Einklemmung an. Enge Pupille mit frischem Halsschmerz weist auf eine Karotisdissektion. Die Adie-Pupille reagiert träge auf Licht, aber gut auf Nahsehen, meist bei jungen Frauen und harmlos."
  },
  {
    id: "esotropie", fach: "Klinische Zeichen", loesung: "Esotropie (Innenschielen)",
    auch: ["Esotropie", "Innenschielen", "Strabismus convergens", "Strabismus", "Schielen", "Einwärtsschielen"],
    befund: ["Rechtes Auge weicht nach innen ab", "Linkes Auge blickt geradeaus"],
    merke: "Hornhautreflexe vergleichen. Schielwinkel in jeder Blickrichtung gleich: Begleitschielen. Wechselnd: Lähmung.",
    dd: "Abduzensparese, Pseudostrabismus durch Lidfalte, Retinoblastom, Duane-Syndrom",
    mehr: "Etwa 5 % aller Kinder schielen. Das Gehirn unterdrückt das Bild des schielenden Auges, dadurch entsteht eine Amblyopie, die nur bis etwa zum Schulalter gut behandelbar ist. Darum gehört jedes Kind, das nach dem 6. Lebensmonat schielt, zum Augenarzt, und die Pupille wird auf weißes Aufleuchten geprüft. Weitsichtige Kinder schielen beim Nahsehen, hier hilft oft die Brille allein. Das bessere Auge wird stundenweise abgeklebt, danach folgt bei Bedarf die Operation. Plötzliches Schielen mit Doppelbildern beim Erwachsenen ist ein neurologischer Notfall."
  },

  // ---------------------------------------------------------- Mund & HNO
  {
    id: "blumenkohlohr", fach: "Mund & HNO", loesung: "Blumenkohlohr",
    auch: ["Blumenkohlohr", "Othämatom", "Ringerohr", "Boxerohr", "Perichondritis", "rezidivierende Polychondritis", "Ohrmuschelhämatom"],
    befund: ["Ohrmuschel verdickt und wulstig verformt", "Die feine Zeichnung ist verschwunden"],
    merke: "Bluterguss zwischen Knorpel und Knorpelhaut: innerhalb von Tagen entlasten, sonst bleibt der Blumenkohl.",
    dd: "Perichondritis, rezidivierende Polychondritis, Gichttophi, Lepra, Mikrotie",
    mehr: "Schlag oder Scherkräfte beim Ringen, Boxen oder Rugby lösen die Knorpelhaut ab, die den Knorpel ernährt. Blut füllt den Spalt, der Knorpel stirbt ab und vernarbt. Ein frisches Hämatom wird unter sterilen Bedingungen eröffnet und mit Matratzennähten oder Druckverband angelegt. Eine Infektion durch Pseudomonas zerstört das Ohr schnell, dann gibt man Ciprofloxacin. Sind beide Ohren ohne Verletzung entzündet, aber das Ohrläppchen frei, denkt man an eine rezidivierende Polychondritis, die auch Nase, Luftröhre und Aorta befallen kann. Kopfschutz beugt vor."
  }

);

Object.assign(QUELLEN, {
  "rachitis": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "RicketsXray.jpg"},
  "lobaerpneumonie": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "X-ray of lobar pneumonia.jpg"},
  "pancoast-tumor": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Pancoast Tumor 2.jpg"},
  "lungenoedem": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "PulmEdema.PNG"},
  "ards": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "ARDSSevere.png"},
  "bronchiektasen": {"autor": "Mcgfowler", "lizenz": "CC BY-SA 3.0", "datei": "Bronquiectasia.jpeg"},
  "fallot-tetralogie": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "HeartTOP.jpg"},
  "transposition": {"autor": "Madhero88", "lizenz": "CC BY-SA 3.0", "datei": "Transposition-of-great-vessels.jpg"},
  "spannungspneumothorax": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Tensionpneumo.png"},
  "seropneumothorax": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "HydropneumoX.png"},
  "pleuraerguss": {"autor": "Clinical Cases", "lizenz": "CC BY-SA 2.5", "datei": "Left-sided Pleural Effusion.jpg"},
  "atelektase": {"autor": "Pabloes", "lizenz": "CC BY-SA 3.0", "datei": "Atelectasia1.jpg"},
  "lungenabszess": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Pulmonaryabs.png"},
  "lungenkarzinom": {"autor": "Lange123", "lizenz": "CC BY-SA 3.0", "datei": "Thorax CT peripheres Brronchialcarcinom li OF.jpg"},
  "lungenmetastasen": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 4.0", "datei": "Lungenmetastasen bei Pankreaskarzinom im Roentgenbild des Thorax 001.jpg"},
  "obere-einflussstauung": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "SVCCT.PNG"},
  "thymom": {"autor": "Mohankumar Kurukumbi und andere", "lizenz": "CC BY 2.0", "datei": "Anterior mediastinal mass thymoma diagram.jpg"},
  "pneumomediastinum": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "PneumoMediastinum2008.jpg"},
  "hautemphysem": {"autor": "Karim", "lizenz": "CC BY-SA 3.0", "datei": "Pulmonary contusion.jpg"},
  "lungenfibrose": {"autor": "IPFeditor", "lizenz": "CC BY-SA 3.0", "datei": "Radiological evaluation through HRCT.jpg"},
  "azygoslappen": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Lobus venae azygos - Röntgenbild.jpg"},
  "halsrippe": {"autor": "Huntsville Hospital Imaging", "lizenz": "Public Domain", "datei": "CervicalRibs.png"},
  "panzerherz": {"autor": "Jan Šprindrich", "lizenz": "CC BY-SA 3.0", "datei": "ZP pericarditis + pericarditis calcarea (31).jpg"},
  "atemnotsyndrom-neugeborenes": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "X-ray of infant respiratory distress syndrome (IRDS).png"},
  "zwerchfellhernie": {"autor": "Kinderradiologie Olgahospital Stuttgart", "lizenz": "CC BY-SA 4.0", "datei": "ZwH kl.jpeg"},
  "krupp": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "Croup steeple sign.jpg"},
  "epiglottitis": {"autor": "Med Chaos", "lizenz": "CC0", "datei": "Epiglottitis.jpg"},
  "osteopetrose": {"autor": "Konstantinos C. Soultanis und andere", "lizenz": "CC BY 2.0", "datei": "Osteopetrosis pelvis X-ray.png"},
  "osteogenesis-imperfecta": {"autor": "unbekannt (siehe Commons)", "lizenz": "Public Domain", "datei": "Osteogenesis imperfecta X-ray (clinically type IV) of left forearm.png"},
  "osteomyelitis": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "OsteomylitisWorse.png"},
  "riesenzelltumor": {"autor": "James Heilman, MD", "lizenz": "Public Domain", "datei": "Giant cell tumor of bone08.JPG"},
  "enchondrom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Enchondrom Femur Roentgen.JPG"},
  "osteoidosteom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Osteoidosteom Fibula CT KF.png"},
  "aneurysmatische-knochenzyste": {"autor": "Meryem Boubbou und andere", "lizenz": "CC BY 2.0", "datei": "Cisti aneurismatica.jpg"},
  "ewing-sarkom": {"autor": "National Cancer Institute", "lizenz": "Public Domain", "datei": "Ewing's sarcoma MRI nci-vol-1832-300.jpg"},
  "perthes": {"autor": "J. Lengerke", "lizenz": "Public Domain", "datei": "Roe-perthes.jpg"},
  "epiphyseolysis": {"autor": "Mikir", "lizenz": "Public Domain", "datei": "SCFE FROG B&W.jpg"},
  "hueftkopfnekrose": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Osteonecrosis femur 1.jpg"},
  "osgood-schlatter": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Radiograph of human knee with Osgood–Schlatter disease.png"},
  "skoliose": {"autor": "Silverjonny", "lizenz": "Public Domain", "datei": "Wiki pre-op.jpg"},
  "gruenholzfraktur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Gruenholzfraktur - Unterarmfraktur.jpg"},
  "suprakondylaere-humerusfraktur": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "AnteriorandPSailSign.png"},
  "radiuskoepfchenfraktur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Fettpolsterzeichen pathologisch Ellenbogen.png"},
  "galeazzi-fraktur": {"autor": "Th. Zimmermann", "lizenz": "CC BY-SA 3.0 DE", "datei": "Galeazzifraktur 1 THWZ.jpg"},
  "bennett-fraktur": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "BennettFracMark.png"},
  "boxerfraktur": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Fractured5thMetacarpalHead2018.jpg"},
  "perilunaere-luxation": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Transscaphoid perilunate fracture-dislocation - 39jm - CT sagittal - 001.jpg"},
  "klavikulafraktur": {"autor": "Majorkev", "lizenz": "CC BY 3.0", "datei": "Clavicle Fracture Left.jpg"},
  "schulterluxation": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Dislocated shoulder X-ray 10.png"},
  "hangman-fraktur": {"autor": "Michael Utz und andere", "lizenz": "CC BY 4.0", "datei": "CT of hangman's fracture.jpg"},
  "jefferson-fraktur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Jeffersonfraktur - 84jm- CT axial - 001.jpg"},
  "wirbelkoerperfraktur": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "L4 Compression Fracture Arrow.png"},
  "hueftfraktur": {"autor": "Booyabazooka", "lizenz": "CC BY-SA 3.0", "datei": "Cdm hip fracture 343.jpg"},
  "pertrochantaere-fraktur": {"autor": "Rohan R. Memon und andere", "lizenz": "CC BY 4.0", "datei": "X-ray of a comminuted hip fracture.jpg"},
  "patellafraktur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Patellafraktur laengs.jpg"},
  "weber-b-fraktur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 4.0", "datei": "Maessig dislozierte Weber-B-Fraktur 45W - CR ap - 001.jpg"},
  "calcaneusfraktur": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "CalFrac.png"},
  "lisfranc-verletzung": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "LisFrancArrow.png"},
  "bleilinien": {"autor": "Abhijit Datir", "lizenz": "CC BY-SA 3.0", "datei": "Lead PoisoningRadio.jpg"},
  "skorbut-roentgen": {"autor": "Hussein A. Algahtani und andere", "lizenz": "CC BY 2.5", "datei": "ASM-30-325-g003.jpg"},
  "alveolarproteinose": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Pulmonary alveolar proteinosis -3- high mag.jpg"},
  "rheumatoide-arthritis": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Rheumatoid Arthritis.JPG"},
  "ra-erosionen": {"autor": "Lariob", "lizenz": "CC BY-SA 4.0", "datei": "ARerosiones.jpg"},
  "psoriasisarthritis": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Psoriatic arthritis2010.JPG"},
  "heberden-arthrose": {"autor": "Drahreg01", "lizenz": "CC BY-SA 3.0", "datei": "Heberden-Arthrose.JPG"},
  "knopflochdeformitaet": {"autor": "Prashanthns", "lizenz": "CC BY-SA 3.0", "datei": "RA hand deformity.JPG"},
  "mallet-finger": {"autor": "Clappstar", "lizenz": "CC BY-SA 4.0", "datei": "Mallet Finger Injury.jpg"},
  "schnappfinger": {"autor": "RCraig09", "lizenz": "CC BY-SA 4.0", "datei": "20230326 Trigger finger - right middle finger.jpg"},
  "karpaltunnel-thenaratrophie": {"autor": "Harry Gouvas", "lizenz": "Public Domain", "datei": "Untreated Carpal Tunnel Syndrome.JPG"},
  "ganglion": {"autor": "Esturcke", "lizenz": "CC BY-SA 3.0", "datei": "Ganglion-cyst.jpg"},
  "bursitis-olecrani": {"autor": "NJC123", "lizenz": "Public Domain", "datei": "Bursitis Elbow WC.JPG"},
  "hallux-valgus": {"autor": "Cyberprout", "lizenz": "CC BY-SA 1.0", "datei": "Hallux Valgus-Aspect pré op décharge.JPG"},
  "hohlfuss": {"autor": "Benefros", "lizenz": "CC BY-SA 3.0", "datei": "Charcot-marie-tooth foot.jpg"},
  "plattfuss": {"autor": "Benojeda", "lizenz": "Public Domain", "datei": "Flatfoot.jpg"},
  "achillessehnenruptur": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Achillessehnenruptur Sono.jpg"},
  "charcot-fuss": {"autor": "J. Terrence Jose Jerome", "lizenz": "CC BY 3.0", "datei": "Charcot arthropathy X-ray.jpg"},
  "chondrokalzinose": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Chondrocalcinosis - annotated.jpg"},
  "cppd-kristalle": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Birefringence microscopy of pseudogout, annotated.jpg"},
  "gichttophus": {"autor": "Chainwit.", "lizenz": "CC BY 4.0", "datei": "Tophaceous gout of Lt MTP joint, elder female patient, Thailand.jpg"},
  "forestier": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Forestier's disease, X-ray of thoracic column.jpg"},
  "systemische-sklerose": {"autor": "Maria Sieglinda von Nudeldorf", "lizenz": "CC BY-SA 4.0", "datei": "Systemic sclerosis, changes on hands are allways bilateral.jpg"},
  "calcinosis-cutis": {"autor": "Mikael Häggström", "lizenz": "CC0", "datei": "Calcinosis of CREST syndrome.jpg"},
  "fabry-angiokeratome": {"autor": "Ldmochowski", "lizenz": "CC BY-SA 4.0", "datei": "Angiokreatoma.jpg"},
  "alkaptonurie": {"autor": "siehe Commons-Seite", "lizenz": "CC BY 2.0", "datei": "Alkaptonuria.jpg"},
  "apert-syndrom": {"autor": "Gzzz", "lizenz": "CC BY-SA 4.0", "datei": "Hand in Apert syndrome (1).JPG"},
  "spalthand": {"autor": "Aurélie und Sylvain Mulard", "lizenz": "CC BY-SA 3.0", "datei": "Main droite 1 an.jpg"},
  "hydrops-fetalis": {"autor": "Nevit Dilmen", "lizenz": "CC BY-SA 3.0", "datei": "Ultrasound Scan ND 373.jpg"},
  "cornea-verticillata": {"autor": "Alessandro P. Burlina und andere", "lizenz": "CC BY 2.0", "datei": "Morbus Fabry Cornea verticillata 01.jpg"},
  "mps-hornhauttruebung": {"autor": "Vassili Valayannopoulos und andere", "lizenz": "CC BY 4.0", "datei": "Corneal Clouding in MPS-VI (Maroteaux-Lamy Syndrome).jpg"},
  "cushing-gesicht": {"autor": "Ozlem Celik und andere", "lizenz": "CC BY 2.5", "datei": "CushingsFace.jpg"},
  "addison-haut": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "Addison'sLegs.jpg"},
  "praetibiales-myxoedem": {"autor": "Herbert L. Fred, Hendrik A. van Dijk", "lizenz": "CC BY 2.0", "datei": "Myxedema.jpg"},
  "endokrine-orbitopathie": {"autor": "Huy A. Tran, Glenn E. M. Reeves", "lizenz": "CC BY-SA 2.0", "datei": "Graves Ophthalmopathy MRT 01.jpg"},
  "akromegalie-zaehne": {"autor": "Office of Kenneth Yamanaka, DDS", "lizenz": "Public Domain", "datei": "Acromegalyteethgapping.jpg"},
  "pseudohypoparathyreoidismus": {"autor": "O. Chaigasame", "lizenz": "CC BY 4.0", "datei": "Pseudohypoparathyroidism.jpg"},
  "trousseau-zeichen": {"autor": "Tmdswan", "lizenz": "CC BY-SA 4.0", "datei": "Trousseau's Sign of Latent Tetany.jpg"},
  "diabetischer-fuss": {"autor": "Jonathan Moore", "lizenz": "CC BY 3.0", "datei": "Neuropathic heel ulcer diabetic.jpg"},
  "mediane-halszyste": {"autor": "Klaus D. Peter, Gummersbach", "lizenz": "CC BY 3.0 DE", "datei": "Thyreoglossal duct cyst.jpg"},
  "porphyrie-urin": {"autor": "G. L. Chen und andere", "lizenz": "CC BY 3.0", "datei": "Urine of patient with porphyria.png"},
  "autonomes-adenom": {"autor": "Drahreg01", "lizenz": "CC BY-SA 3.0", "datei": "Struma 004.jpg"},
  "beinoedem": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Combinpedal.jpg"},
  "trockene-gangraen": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "GangreneFoot.JPG"},
  "zyanose": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Cynosis.JPG"},
  "halsvenenstauung": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 3.0", "datei": "Elevated JVP.JPG"},
  "janeway-laesionen": {"autor": "Warfieldian", "lizenz": "CC BY-SA 4.0", "datei": "Janeway lesion.JPG"},
  "osler-knoetchen": {"autor": "Roberto J. Galindo", "lizenz": "CC BY-SA 4.0", "datei": "Osler Nodules Hand.jpg"},
  "cullen-zeichen": {"autor": "Herbert L. Fred, Hendrik A. van Dijk", "lizenz": "CC BY 2.0", "datei": "Cullen's sign.jpg"},
  "grey-turner-zeichen": {"autor": "Herbert L. Fred, Hendrik A. van Dijk", "lizenz": "CC BY 2.0", "datei": "Hemorrhagic pancreatitis - Grey Turner's sign.jpg"},
  "battle-zeichen": {"autor": "Tinss", "lizenz": "CC BY-SA 4.0", "datei": "Battle's sign.png"},
  "palmarerythem": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Palmar erythema.jpg"},
  "spider-naevi": {"autor": "James Heilman, MD", "lizenz": "CC BY-SA 4.0", "datei": "SpiderAngioma.jpg"},
  "leukonychie": {"autor": "Alborz Fallah", "lizenz": "CC BY-SA 4.0", "datei": "Idiopathic Leukonychia totalis.jpg"},
  "muehrcke-linien": {"autor": "Lyrl", "lizenz": "Public Domain", "datei": "Muehrcke's lines.JPG"},
  "mees-linien": {"autor": "Yannick Trottier", "lizenz": "CC BY-SA 3.0", "datei": "Mees' lines.jpg"},
  "onycholyse": {"autor": "CopperKettle", "lizenz": "CC BY-SA 3.0", "datei": "Onycholysis left hand 34yo male ring and little fingers non-fungal.jpg"},
  "krallenhand": {"autor": "Mcstrother", "lizenz": "CC BY 3.0", "datei": "Ulnar claw hand.JPG"},
  "affenhand": {"autor": "Emily Barrett", "lizenz": "CC BY 3.0", "datei": "Apehand 1.JPG"},
  "anisokorie": {"autor": "Tair1978", "lizenz": "CC BY-SA 4.0", "datei": "Anisocoria0.jpg"},
  "esotropie": {"autor": "Kakawere", "lizenz": "CC BY 4.0", "datei": "Andre Filipe Teixeira Marques Esotropia.jpg"},
  "blumenkohlohr": {"autor": "Drvikram008", "lizenz": "CC BY-SA 3.0", "datei": "Cauliflower ear by dr vikram yadav.jpg"},
});
