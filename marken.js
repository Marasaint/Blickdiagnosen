// ============================================================
//  marken.js  –  radiologische und histologische Bildbefunde
// ============================================================
//
//  Jede Marke ist eine Ellipse auf dem Bild:
//     x, y    Mittelpunkt in Prozent von links und von oben
//     rx, ry  halbe Breite und halbe Höhe in Prozent
//     krank   true = pathologischer Befund, sonst Normalstruktur
//
//  ort        Modalität, Ebene, Schnitthöhe oder Präparat und Färbung
//  normal     zu erwartender Normalbefund
//  normalbild Liste mit ids von Vergleichsbildern. Nur Bilder mit gleicher
//             Modalität, Ebene und Kontrastmittelgabe.
//
//  Nur bei Histologie:
//  gewebe     Schritte, die das Gewebe beweisen
//  atypien    Architektur und Zytologie
//  kriterien  Diagnosekriterien, bei Normalgewebe die Abgrenzung
//  schluss    warum daraus diese Diagnose folgt
//
//  Neues Bild erklären: Eintrag kopieren, id des Falls davorsetzen,
//  Zahlen schätzen, Seite neu laden, nachbessern.

// Systematik der Befundung
const BILDARTEN = {
  thorax: { name: "Röntgen-Thorax", schritte: [
    "Technik: Projektion (p.-a. oder a.-p.), Patientenlage, Rotation, Inspirationstiefe.",
    "Trachea und Hauptbronchien: Lage, Kaliber.",
    "Lungenparenchym im Seitenvergleich: Transparenz, Gefäßzeichnung, fokale Verdichtungen.",
    "Herz und Mediastinum: Herz-Thorax-Quotient bis 0,5 bei p.-a., Konturen, Silhouettenzeichen.",
    "Pleura und Zwerchfell: Recessus, Konturen, subphrenische Luft.",
    "Skelett, Weichteile, Fremdmaterial. Danach retrokardialer Raum und Lungenapices.",
  ] },
  ctthorax: { name: "CT Thorax", schritte: [
    "Kontrastmittelphase und Fenster bestimmen (Lungen-, Weichteil-, Knochenfenster).",
    "Große Gefäße: Kaliber, Füllungsdefekte, Dissektionsmembran.",
    "Mediastinum und Hili: Lymphknoten über 10 mm Kurzachse, Raumforderungen.",
    "Lungenparenchym: Noduli, Konsolidierung, Milchglas, retikuläres Muster und deren Verteilung.",
    "Pleura, Thoraxwand, Skelett.",
  ] },
  ctbauch: { name: "CT Abdomen und Becken", schritte: [
    "Phase bestimmen: nativ, arteriell, portalvenös oder spät.",
    "Parenchymatöse Organe: Größe, Kontur, Enhancement, fokale Läsionen.",
    "Hohlorgane: Kaliber, Wanddicke, Enhancement, umgebendes Fettgewebe.",
    "Freie Luft, freie Flüssigkeit, Lymphknoten.",
    "Gefäße und Skelett.",
  ] },
  abdomen: { name: "Röntgen Abdomen", schritte: [
    "Projektion: Rückenlage, Stehen oder Linksseitenlage.",
    "Intestinale Gasverteilung und Kaliber: Dünndarm bis 3 cm, Kolon bis 6 cm, Zökum bis 9 cm.",
    "Luft-Flüssigkeits-Spiegel, freie Luft, intramurale Luft.",
    "Verkalkungen in Projektion auf Gallenwege, Pankreas, Harntrakt und Gefäße.",
    "Skelett und Fremdkörper.",
  ] },
  hals: { name: "Röntgen Hals", schritte: [
    "Luftsäule von Pharynx bis Trachea auf Stenosen verfolgen.",
    "Epiglottis und aryepiglottische Falten beurteilen.",
    "Prävertebrale Weichteile und Halswirbelsäule beurteilen.",
  ] },
  ctkopf: { name: "CT Schädel", schritte: [
    "Nativ oder nach Kontrastmittel, Schnitthöhe, Fenster.",
    "Hyperdensitäten: akutes Blut, Verkalkung, Thrombus. Hypodensitäten: Ödem, Infarkt, Liquor, Fett, Luft.",
    "Raumfordernder Effekt: Mittellinie, Ventrikel, basale Zisternen, Herniation.",
    "Parenchym im Seitenvergleich: Mark-Rinden-Differenzierung, Stammganglien, Inselrinde.",
    "Lage der Läsion: intraaxial oder extraaxial (epidural, subdural, subarachnoidal).",
    "Kalotte und Schädelbasis im Knochenfenster.",
  ] },
  mrkopf: { name: "MRT Schädel", schritte: [
    "Sequenz: Liquor hyperintens in T2w, hypointens in T1w, supprimiert in FLAIR.",
    "Kontrastmittel: Enhancement von Gefäßen und Nasenmukosa in T1w nach Gadolinium.",
    "Lage: intraaxial oder extraaxial, supratentoriell oder infratentoriell, kortikal oder Marklager.",
    "Signalverhalten in T1w, T2w, FLAIR, DWI mit ADC und SWI.",
    "Perifokales Ödem, raumfordernder Effekt, Enhancementmuster.",
  ] },
  mrwirbel: { name: "MRT Wirbelsäule", schritte: [
    "Alignement und Höhe der Wirbelkörper, Knochenmarksignal.",
    "Disci intervertebrales: Hydratation, Höhe, Protrusion, Extrusion.",
    "Spinalkanal und Neuroforamina: Liquorsaum erhalten?",
    "Myelon: Kaliber, Signal, Höhe des Conus medullaris.",
  ] },
  mrkoerper: { name: "MRT Körperstamm", schritte: [
    "Sequenz und Ebene bestimmen, Fettsuppression beachten.",
    "Seitenvergleich von Knochenmark und Muskulatur.",
    "Raumforderung: Ausdehnung, Signal, Weichteilkomponente, Gefäß- und Nervenbezug.",
  ] },
  angio: { name: "Angiographie", schritte: [
    "Verfahren (DSA, CTA, TOF-MRA) und Projektion bestimmen.",
    "Gefäße von proximal nach distal: Stenose, Verschluss, Aneurysma, Shunt.",
    "Kollateralen und venöse Drainage.",
  ] },
  knochen: { name: "Skelett", schritte: [
    "Zwei Ebenen, angrenzende Gelenke abgebildet, Skelettreife.",
    "Alignement: Achse, Gelenkkongruenz, Subluxation oder Luxation.",
    "Kortikalis zirkulär verfolgen: Stufe, Unterbrechung, Periostreaktion.",
    "Spongiosa: Osteolyse oder Sklerose, Randbegrenzung nach Lodwick, Matrixverkalkung.",
    "Gelenkspalt und Weichteile: Erguss, Fettpolster, Fremdkörper.",
  ] },
  histo: { name: "Histologie", schritte: [
    "Färbung und Präparatetyp: HE, PAS, Silber, Immunhistochemie; Schnitt oder Ausstrich.",
    "Übersicht: Hohlorgan mit Wandschichtung, lobuläre Drüse oder solides Organ.",
    "Oberflächenepithel klassifizieren: Schichtung, Zellform, Verhornung, Kinozilien, Becherzellen.",
    "Organspezifisches Leitmerkmal suchen, das die Zuordnung beweist.",
    "Architektur beurteilen: erhalten, verdrängt oder infiltriert.",
    "Zytologie beurteilen: Kern-Plasma-Relation, Pleomorphie, Hyperchromasie, Nukleolen, Mitosen, Nekrosen.",
    "Diagnosekriterien abgleichen, Differenzialdiagnosen durch Sonderfärbung oder Immunhistochemie abgrenzen.",
  ] },
  makro: { name: "Makropathologie", schritte: [
    "Organ anhand von Form, Kapsel und Schnittfläche bestimmen.",
    "Läsion: Größe, Zahl, Begrenzung, Kapsel, Beziehung zum Organrand.",
    "Schnittfläche: Farbe, Konsistenz, Nekrose, Einblutung, Zysten, Verkalkung.",
    "Restparenchym beurteilen.",
  ] },
};

const MARKEN = {
  "normal-thorax": {
    art: "thorax",
    ort: "Röntgen-Thorax p.-a. im Stehen, 21-jährige Frau. „Dx“ markiert rechts.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 48.5, y: 14, rx: 3, ry: 9, name: "Trachea", text: "Mittelständig, normkalibrig." },
      { x: 57, y: 35.5, rx: 3.5, ry: 4.5, name: "Aortenbogen", text: "Schlank, oberste linksseitige Randkontur." },
      { x: 35, y: 47, rx: 5, ry: 8, name: "Hilus rechts", text: "Normal konfiguriert, liegt etwas tiefer als links." },
      { x: 65.5, y: 43, rx: 5, ry: 7, name: "Hilus links", text: "Normal konfiguriert." },
      { x: 36, y: 69, rx: 2.5, ry: 9, name: "Rechter Vorhof", text: "Scharf konturiert. Verlust der Kontur: Silhouettenzeichen bei Mittellappenprozess." },
      { x: 73, y: 72, rx: 3, ry: 10, name: "Linker Ventrikel", text: "Scharf konturiert. Konturverlust spricht für einen Lingulaprozess." },
      { x: 9, y: 88, rx: 4, ry: 6, name: "Recessus costodiaphragmaticus rechts", text: "Spitzwinklig, kein Erguss." },
      { x: 71, y: 93, rx: 13, ry: 7, name: "Magenblase", text: "Subdiaphragmal links, physiologisch." },
    ],
  },
  "normal-neugeborenes": {
    art: "thorax",
    ort: "Röntgen-Babygramm a.-p. im Liegen, 6. Lebenstag.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 38, y: 46, rx: 8, ry: 13, name: "Rechte Lunge", text: "Homogen transparent, regelrechte Gefäßzeichnung." },
      { x: 71, y: 44, rx: 7, ry: 13, name: "Linke Lunge", text: "Seitengleich belüftet." },
      { x: 57, y: 48, rx: 9, ry: 13, name: "Herz-Thymus-Schatten", text: "Normal konfiguriert, scharf begrenzt." },
      { x: 62, y: 84, rx: 14, ry: 7, name: "Intestinale Gasverteilung", text: "Luft in Magen und Darm infradiaphragmal." },
    ],
  },
  "normal-hrct-trachea": {
    art: "ctthorax",
    ort: "HR-CT des Thorax nativ, axial, Lungenfenster. Schnitthöhe distale Trachea.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 47, y: 47, rx: 3, ry: 4.5, name: "Trachea", text: "Rund, Wand zart." },
      { x: 32, y: 50, rx: 8, ry: 19, name: "Rechte Lunge", text: "Keine fokale Verdichtung, Gefäße verjüngen sich nach peripher." },
      { x: 63, y: 50, rx: 8, ry: 19, name: "Linke Lunge", text: "Ebenso unauffällig." },
    ],
  },
  "normal-hrct-carina": {
    art: "ctthorax",
    ort: "HR-CT des Thorax nativ, axial, Lungenfenster. Schnitthöhe Carina.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 47, y: 52, rx: 5.5, ry: 4, name: "Carina und Hauptbronchien", text: "Normkalibrig, Wand zart." },
      { x: 29, y: 48, rx: 6, ry: 16, name: "Lungenperipherie rechts", text: "Bronchien im äußeren Drittel nicht mehr abgrenzbar. Bronchoarterielle Ratio um 1." },
      { x: 67, y: 48, rx: 6, ry: 16, name: "Lungenperipherie links", text: "Ebenso unauffällig." },
    ],
  },
  "normal-hrct-herz": {
    art: "ctthorax",
    ort: "HR-CT des Thorax nativ, axial, Lungenfenster. Schnitthöhe Herzkammern.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 37, rx: 10, ry: 16, name: "Herz", text: "Im Lungenfenster nicht weiter differenzierbar." },
      { x: 32, y: 53, rx: 7, ry: 14, name: "Unterlappen rechts", text: "Frei belüftet, keine Konsolidierung." },
      { x: 68, y: 53, rx: 7, ry: 14, name: "Unterlappen links", text: "Frei belüftet." },
    ],
  },
  "normal-ct-oberbauch": {
    art: "ctbauch",
    ort: "CT Abdomen mit i.v. Kontrastmittel, portalvenöse Phase, axial. Schnitthöhe kraniale Leber.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 18, y: 45, rx: 11, ry: 20, name: "Leber", text: "Homogenes Enhancement, keine fokale Läsion." },
      { x: 35.5, y: 46, rx: 2, ry: 4.5, name: "Aorta", text: "Normkalibrig, prävertebral links." },
      { x: 46, y: 31, rx: 5, ry: 10, name: "Magenfundus", text: "Luftgefüllt." },
      { x: 33, y: 60, rx: 4, ry: 8, name: "Brustwirbelkörper", text: "Regelrecht." },
    ],
  },
  "normal-ct-bauch": {
    art: "ctbauch",
    ort: "CT Abdomen mit i.v. Kontrastmittel, portalvenöse Phase, axial. Schnitthöhe Nierenhilus.",
    normal: "Altersentsprechender Normalbefund. Pankreas auf dieser Höhe nur eingeschränkt abgrenzbar.",
    marken: [
      { x: 17, y: 38, rx: 9, ry: 17, name: "Leber", text: "Homogenes Enhancement." },
      { x: 24, y: 55.5, rx: 4, ry: 9, name: "Rechte Niere", text: "Seitengleiche Kontrastierung, kein Harnstau." },
      { x: 47.5, y: 60.5, rx: 6.5, ry: 10, name: "Linke Niere", text: "Physiologisch etwas höher stehend." },
      { x: 35.5, y: 40.5, rx: 1.8, ry: 4, name: "Aorta abdominalis", text: "Normkalibrig." },
      { x: 34, y: 54, rx: 4.5, ry: 10, name: "Lendenwirbelkörper", text: "Regelrecht." },
      { x: 44, y: 27, rx: 5, ry: 6, name: "Magen und Darm", text: "Luftgefüllt, Wand zart." },
    ],
  },
  "normal-ct-nierenpol": {
    art: "ctbauch",
    ort: "CT Abdomen mit i.v. Kontrastmittel, portalvenöse Phase, axial. Schnitthöhe kaudale Nieren.",
    normal: "Altersentsprechender Normalbefund. Kein prävertebrales Parenchym.",
    marken: [
      { x: 21.5, y: 49, rx: 5, ry: 12, name: "Rechte Niere", text: "Lateral des M. psoas." },
      { x: 48, y: 58, rx: 5, ry: 8, name: "Linke Niere", text: "Von rechts getrennt." },
      { x: 36, y: 37, rx: 2, ry: 4, name: "Aorta abdominalis", text: "Prävertebral frei, kein Isthmus davor." },
      { x: 35, y: 50, rx: 5, ry: 9, name: "Lendenwirbelkörper", text: "Regelrecht." },
    ],
  },
  "normal-ct-becken": {
    art: "ctbauch",
    ort: "CT Becken mit i.v. Kontrastmittel, portalvenöse Phase, axial. Schnitthöhe Os sacrum.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 17, y: 53, rx: 7, ry: 15, name: "Os ilium rechts", text: "Kortikalis intakt." },
      { x: 34, y: 63, rx: 9, ry: 9, name: "Os sacrum", text: "Regelrecht." },
      { x: 29.5, y: 46, rx: 1.8, ry: 3.5, name: "Vasa iliaca rechts", text: "Kontrastiert, nicht mit der Appendix verwechseln." },
      { x: 19, y: 38, rx: 5, ry: 6, name: "Darm rechts", text: "Luft- und stuhlgefüllt, Wand zart, Fettgewebe umgebend hypodens." },
    ],
  },
  "normal-ct-koronar": {
    art: "ctbauch",
    ort: "CT Abdomen mit i.v. Kontrastmittel, portalvenöse Phase, koronare Rekonstruktion durch die Nieren.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 20, y: 37, rx: 4.5, ry: 9, name: "Rechte Niere", text: "Glatte Kontur, homogenes Parenchym." },
      { x: 45, y: 35, rx: 4.5, ry: 9, name: "Linke Niere", text: "Seitengleiche Größe, etwa 11 cm." },
      { x: 16, y: 21, rx: 8, ry: 9, name: "Leber", text: "Homogen, keine Zysten." },
      { x: 32, y: 42, rx: 4.5, ry: 20, name: "Lendenwirbelsäule", text: "Regelrecht." },
    ],
  },
  "normal-ct-kopf": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial. Schnitthöhe Vorder- und Hinterhörner der Seitenventrikel.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 27.5, y: 45, rx: 6, ry: 7, name: "Vorderhörner", text: "Schlank, symmetrisch." },
      { x: 23, y: 63, rx: 4, ry: 5.5, name: "Trigonum rechts", text: "Schlank." },
      { x: 28.5, y: 27, rx: 2, ry: 8, name: "Falx cerebri", text: "Mittelständig, keine Mittellinienverlagerung." },
      { x: 12.5, y: 59, rx: 4, ry: 3, name: "Kortikale Sulci", text: "Regelrecht, bis an die Kalotte abgrenzbar." },
      { x: 7, y: 50, rx: 2, ry: 13, name: "Kalotte", text: "Keine extraaxiale Hyperdensität darunter." },
    ],
  },
  "normal-ct-ventrikel": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial. Schnitthöhe Stammganglien und Trigona.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 28, y: 43, rx: 5, ry: 7, name: "Vorderhörner", text: "Schlank, symmetrisch." },
      { x: 22, y: 50, rx: 4, ry: 7, name: "Stammganglien rechts", text: "Isodens zur Gegenseite, keine Hypo- oder Hyperdensität." },
      { x: 35, y: 50, rx: 4, ry: 7, name: "Stammganglien links", text: "Seitengleich." },
      { x: 23, y: 65, rx: 4, ry: 4, name: "Trigonum rechts", text: "Schlank." },
      { x: 33, y: 66, rx: 4, ry: 4, name: "Trigonum links", text: "Seitengleich." },
    ],
  },
  "normal-ct-pinealis": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial. Schnitthöhe dritter Ventrikel und Pinealis.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 14, y: 48, rx: 4, ry: 10, name: "Temporallappen und Fissura Sylvii rechts", text: "Regelrechte Weite, keine Raumforderung." },
      { x: 29, y: 47, rx: 2, ry: 5, name: "Dritter Ventrikel", text: "Schlitzförmig, mittelständig." },
      { x: 34, y: 67, rx: 4, ry: 4.5, name: "Trigonum links mit Plexus choroideus", text: "Physiologische Plexusverkalkung." },
    ],
  },
  "normal-ct-cella": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial. Schnitthöhe Cella media.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 28.5, y: 53, rx: 6, ry: 14, name: "Seitenventrikel", text: "Schlank, symmetrisch, allseits von Parenchym umgeben." },
      { x: 41, y: 52, rx: 3.5, ry: 14, name: "Linke Hemisphäre", text: "Rinde und Marklager regelrecht, kein Spalt." },
      { x: 16, y: 52, rx: 3.5, ry: 14, name: "Rechte Hemisphäre", text: "Seitengleich." },
    ],
  },
  "normal-ct-zisternen": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial. Schnitthöhe suprasellare und perimesenzephale Zisternen.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 28, y: 47, rx: 5, ry: 5, name: "Suprasellare Zisterne", text: "Liquorisodens, frei von Blut und Verkalkung." },
      { x: 28, y: 60, rx: 5, ry: 5, name: "Hirnstamm und perimesenzephale Zisternen", text: "Zisternen hypodens abgrenzbar." },
      { x: 14, y: 56, rx: 6, ry: 9, name: "Temporallappen rechts", text: "Temporalhorn kaum abgrenzbar, kein Liquoraufstau." },
      { x: 28, y: 26, rx: 5, ry: 10, name: "Ethmoidalzellen", text: "Lufthaltig." },
    ],
  },
  "normal-mrt-kopf": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w axial. Schnitthöhe Stammganglien.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 51, y: 36, rx: 10, ry: 6, name: "Vorderhörner", text: "Schlank, liquorisointens." },
      { x: 33, y: 62, rx: 4, ry: 7, name: "Trigonum rechts", text: "Schlank, symmetrisch." },
      { x: 36, y: 42, rx: 5, ry: 9, name: "Nucleus lentiformis rechts", text: "Gering hypointens durch physiologisches Eisen." },
      { x: 46, y: 48, rx: 5, ry: 7, name: "Thalamus", text: "Homogen." },
      { x: 62, y: 22, rx: 6, ry: 6, name: "Frontales Marklager", text: "Homogen hypointens, keine Läsion." },
      { x: 51, y: 60, rx: 5, ry: 8, name: "Cisterna quadrigeminalis", text: "Liquorisointens." },
    ],
  },
  "normal-t2-pons": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w axial. Schnitthöhe Pons und vierter Ventrikel.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 54, rx: 6, ry: 5.5, name: "Pons", text: "Homogen, keine Signalanhebung." },
      { x: 50.5, y: 62, rx: 3, ry: 2.5, name: "Vierter Ventrikel", text: "Normal weit." },
      { x: 39, y: 70, rx: 9, ry: 7, name: "Kleinhirnhemisphäre rechts", text: "Foliae regelrecht, keine Atrophie." },
      { x: 35, y: 47, rx: 6, ry: 7, name: "Temporallappen rechts", text: "Unauffällig." },
    ],
  },
  "normal-t2-mittelhirn": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w axial. Schnitthöhe Mesencephalon und Okzipitallappen.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50.5, y: 54, rx: 6, ry: 6, name: "Mesencephalon", text: "Homogen." },
      { x: 42, y: 81, rx: 7, ry: 6, name: "Okzipitallappen rechts", text: "Mark-Rinden-Differenzierung erhalten, kein Ödem." },
      { x: 60, y: 81, rx: 7, ry: 6, name: "Okzipitallappen links", text: "Seitengleich." },
      { x: 50, y: 46, rx: 5, ry: 4, name: "Suprasellare Zisterne", text: "Liquorisointens." },
    ],
  },
  "normal-t2-cella": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w axial. Schnitthöhe Cella media.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 49, rx: 7, ry: 13, name: "Seitenventrikel", text: "Schlank, Ependym glatt, keine subependymalen Knötchen." },
      { x: 38, y: 52, rx: 4, ry: 10, name: "Periventrikuläres Marklager rechts", text: "Homogen, keine hyperintensen Läsionen." },
      { x: 62, y: 52, rx: 4, ry: 10, name: "Periventrikuläres Marklager links", text: "Seitengleich." },
      { x: 27, y: 50, rx: 4, ry: 12, name: "Kortex rechts", text: "Regelrechte Dicke." },
    ],
  },
  "normal-t2-semiovale": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w axial. Schnitthöhe Centrum semiovale.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 40, y: 48, rx: 6, ry: 15, name: "Centrum semiovale rechts", text: "Homogen hypointens, keine Läsion." },
      { x: 60, y: 48, rx: 6, ry: 15, name: "Centrum semiovale links", text: "Seitengleich. Schmale Hyperintensität medial: Ventrikeldach." },
      { x: 29, y: 45, rx: 3, ry: 8, name: "Kortikale Sulci", text: "Liquorisointens." },
    ],
  },
  "normal-flair-stammganglien": {
    art: "mrkopf",
    ort: "MRT Schädel, FLAIR axial. Schnitthöhe Stammganglien und Thalamus.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 39, rx: 7, ry: 6, name: "Vorderhörner", text: "Liquorsignal supprimiert." },
      { x: 40, y: 45, rx: 3.5, ry: 7, name: "Striatum rechts", text: "Isointens zum Kortex, keine Signalanhebung." },
      { x: 60, y: 45, rx: 3.5, ry: 7, name: "Striatum links", text: "Seitengleich." },
      { x: 50, y: 54, rx: 7, ry: 5, name: "Thalami", text: "Pulvinar beidseits isointens." },
    ],
  },
  "normal-flair-cella": {
    art: "mrkopf",
    ort: "MRT Schädel, FLAIR axial. Schnitthöhe Cella media.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 50, rx: 7, ry: 12, name: "Seitenventrikel", text: "Liquorsignal supprimiert." },
      { x: 38, y: 50, rx: 4, ry: 12, name: "Marklager rechts", text: "Keine hyperintensen Läsionen." },
      { x: 62, y: 50, rx: 4, ry: 12, name: "Marklager links", text: "Seitengleich." },
      { x: 43, y: 77, rx: 6, ry: 7, name: "Okzipitallappen rechts", text: "Kein Ödem." },
    ],
  },
  "normal-t1-axial": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nativ axial. Schnitthöhe Seitenventrikel.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 41, rx: 7, ry: 7, name: "Vorderhörner", text: "Hypointens, schlank." },
      { x: 44, y: 60, rx: 5, ry: 5, name: "Trigonum rechts", text: "Schlank, symmetrisch." },
      { x: 43, y: 26, rx: 7, ry: 7, name: "Frontallappen rechts", text: "Gyrierung und Mark-Rinden-Kontrast regelrecht." },
      { x: 57, y: 26, rx: 7, ry: 7, name: "Frontallappen links", text: "Keine Raumforderung." },
    ],
  },
  "normal-t2-koronar-1": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w koronar. Schnitthöhe Hirnstamm und Hippocampuskörper.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 39, rx: 7, ry: 4, name: "Seitenventrikel", text: "Schlank, symmetrisch." },
      { x: 29, y: 55, rx: 7, ry: 7, name: "Temporallappen rechts", text: "Keine Signalanhebung, keine Schwellung." },
      { x: 71, y: 55, rx: 7, ry: 7, name: "Temporallappen links", text: "Seitengleich." },
      { x: 39, y: 56, rx: 5, ry: 3.5, name: "Hippocampus rechts", text: "Normales Volumen und Signal." },
      { x: 50, y: 63, rx: 5, ry: 9, name: "Hirnstamm", text: "Unauffällig." },
    ],
  },
  "normal-t2-koronar-2": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w koronar. Schnitthöhe Hippocampuskörper und Kleinhirnschenkel.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 40, y: 56, rx: 5, ry: 3.5, name: "Hippocampus rechts", text: "Normales Volumen, Binnenstruktur erhalten." },
      { x: 60, y: 56, rx: 5, ry: 3.5, name: "Hippocampus links", text: "Seitengleiches Volumen und Signal." },
      { x: 50, y: 40, rx: 7, ry: 4, name: "Seitenventrikel", text: "Schlank, symmetrisch." },
    ],
  },
  "normal-t1-sagittal": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nativ sagittal, Mittellinie.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 52, y: 43, rx: 17, ry: 6, name: "Corpus callosum", text: "Vollständig angelegt." },
      { x: 55.5, y: 55, rx: 3.5, ry: 3.5, name: "Mesencephalon", text: "Kranialer Rand konvex." },
      { x: 57, y: 63, rx: 4.5, ry: 5, name: "Pons", text: "Regelrecht." },
      { x: 64, y: 64, rx: 2, ry: 4, name: "Vierter Ventrikel", text: "Normal weit, frei." },
      { x: 71, y: 64, rx: 7, ry: 7, name: "Kleinhirn", text: "Regelrecht." },
      { x: 66, y: 73, rx: 3, ry: 3, name: "Kleinhirntonsillen", text: "Oberhalb des Foramen magnum, abgerundet." },
    ],
  },
  "normal-ct-orbita": {
    art: "knochen",
    ort: "CT der Nasennebenhöhlen nativ, koronar, Knochenfenster. Schnitthöhe ostiomeataler Komplex.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 16, y: 47, rx: 12, ry: 5, name: "Orbitaboden rechts", text: "Durchgehende Knochenlamelle." },
      { x: 82, y: 47, rx: 12, ry: 5, name: "Orbitaboden links", text: "Durchgehend, seitengleich." },
      { x: 17, y: 75, rx: 11, ry: 17, name: "Sinus maxillaris rechts", text: "Lufthaltig." },
      { x: 80, y: 75, rx: 11, ry: 17, name: "Sinus maxillaris links", text: "Lufthaltig." },
    ],
  },
  "normal-hws-ap": {
    art: "knochen",
    ort: "Röntgen HWS a.-p., 20-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 34, y: 54, rx: 7, ry: 4, name: "Processus transversus HWK 7 rechts", text: "Kurz, keine Rippenanlage." },
      { x: 68, y: 54, rx: 7, ry: 4, name: "Processus transversus HWK 7 links", text: "Seitengleich." },
      { x: 25, y: 62, rx: 13, ry: 4, name: "Erste Rippe rechts", text: "Geht von BWK 1 aus." },
      { x: 51, y: 48, rx: 4, ry: 12, name: "Trachea", text: "Mittelständig." },
    ],
  },
  "normal-opg": {
    art: "knochen",
    ort: "Orthopantomogramm, 19-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 16, y: 50, rx: 6, ry: 18, name: "Ramus mandibulae rechts", text: "Homogene Spongiosa, keine Osteolyse." },
      { x: 83, y: 50, rx: 6, ry: 18, name: "Ramus mandibulae links", text: "Seitengleich." },
      { x: 50, y: 65, rx: 25, ry: 12, name: "Unterkieferzahnreihe", text: "Vollständig, Lamina dura erhalten." },
    ],
  },
  "normal-becken": {
    art: "knochen",
    ort: "Beckenübersicht a.-p., 18-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 22.5, y: 68, rx: 7.5, ry: 9, name: "Femurkopf rechts", text: "Sphärisch, zentriert im Acetabulum." },
      { x: 16, y: 76, rx: 5, ry: 7, name: "Collum femoris rechts", text: "Kortikalis durchgehend." },
      { x: 7, y: 80, rx: 5.5, ry: 8, name: "Trochanter major rechts", text: "Intakt." },
      { x: 17, y: 93, rx: 3, ry: 5, name: "Trochanter minor rechts", text: "Intakt." },
      { x: 32, y: 33, rx: 3, ry: 11, name: "Iliosakralgelenk rechts", text: "Normale Weite, symmetrisch." },
      { x: 50.5, y: 88, rx: 2.5, ry: 7, name: "Symphyse", text: "Normal weit." },
    ],
  },
  "normal-becken-kind": {
    art: "knochen",
    ort: "Beckenübersicht a.-p., 3-jähriger Junge.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 23, y: 59, rx: 5, ry: 5, name: "Femurkopfepiphyse rechts", text: "Rund, homogen, zentriert." },
      { x: 75, y: 59, rx: 5, ry: 5, name: "Femurkopfepiphyse links", text: "Seitengleiche Höhe und Dichte." },
      { x: 22, y: 70, rx: 6, ry: 6, name: "Femurmetaphyse rechts", text: "Regelrecht." },
    ],
  },
  "normal-schulter": {
    art: "knochen",
    ort: "Röntgen Schulter rechts, a.-p. in der Glenoidebene (Grashey), 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 47, y: 29, rx: 18, ry: 10, name: "Humeruskopf", text: "Sphärisch, keine Impression." },
      { x: 70, y: 28, rx: 4, ry: 10, name: "Glenohumeralgelenk", text: "Gelenkspalt frei, Kopf zentriert." },
      { x: 55, y: 12, rx: 15, ry: 4, name: "Akromion", text: "Regelrecht." },
      { x: 50, y: 18, rx: 14, ry: 2.5, name: "Subakromialraum", text: "Frei von Verkalkungen." },
    ],
  },
  "normal-klavikula": {
    art: "knochen",
    ort: "Röntgen Klavikula links a.-p.",
    normal: "Regelrechte Klavikula. Begleitschatten der Haut kranial als Normvariante.",
    marken: [
      { x: 57, y: 44, rx: 17, ry: 5, name: "Klavikulaschaft", text: "Kortikalis durchgehend, normal S-förmig." },
      { x: 76, y: 43, rx: 4, ry: 4, name: "Akromioklavikulargelenk", text: "Unterkanten auf gleicher Höhe." },
      { x: 82, y: 54, rx: 6, ry: 8, name: "Humeruskopf", text: "Regelrecht." },
    ],
  },
  "normal-ellenbogen": {
    art: "knochen",
    ort: "Röntgen Ellenbogen seitlich, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund. Kein dorsales Fettpolster.",
    marken: [
      { x: 61, y: 72, rx: 5, ry: 6, name: "Caput radii", text: "Kortikalis intakt, auf das Capitulum humeri ausgerichtet." },
      { x: 69, y: 73, rx: 7, ry: 7, name: "Trochlea und Capitulum humeri", text: "Regelrecht." },
      { x: 72, y: 87, rx: 6, ry: 6, name: "Olekranon", text: "Intakt." },
      { x: 83, y: 62, rx: 3, ry: 7, name: "Fossa olecrani", text: "Keine dorsale Aufhellung, kein Gelenkerguss." },
    ],
  },
  "normal-unterarm": {
    art: "knochen",
    ort: "Röntgen distaler Unterarm p.-a., 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 71, y: 65, rx: 9, ry: 25, name: "Radiusschaft", text: "Kortikalis durchgehend, achsgerecht." },
      { x: 32, y: 65, rx: 9, ry: 25, name: "Ulnaschaft", text: "Achsgerecht." },
      { x: 42, y: 36, rx: 7, ry: 3.5, name: "Distales Radioulnargelenk", text: "Kongruent." },
    ],
  },
  "normal-handgelenk-pa": {
    art: "knochen",
    ort: "Röntgen Handgelenk p.-a., 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 70, y: 41, rx: 9, ry: 8, name: "Os scaphoideum", text: "Kortikalis durchgehend." },
      { x: 49, y: 48, rx: 9, ry: 6, name: "Os lunatum", text: "Isodens zu den übrigen Karpalia." },
      { x: 53, y: 31, rx: 8, ry: 10, name: "Os capitatum", text: "Regelrecht." },
      { x: 64, y: 56, rx: 15, ry: 4, name: "Radiuskarpale Gelenkfläche", text: "Glatt, Ulnarinklination erhalten." },
      { x: 24, y: 53, rx: 5, ry: 4, name: "Processus styloideus ulnae", text: "Intakt." },
    ],
  },
  "normal-handgelenk-seitlich": {
    art: "knochen",
    ort: "Röntgen Handgelenk seitlich, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 58, y: 55, rx: 13, ry: 3.5, name: "Radiuskarpale Gelenkfläche", text: "Physiologische Palmarinklination von etwa 10 Grad." },
      { x: 50, y: 46, rx: 11, ry: 7, name: "Os lunatum", text: "In Verlängerung der Radiusachse." },
      { x: 57, y: 33, rx: 9, ry: 9, name: "Os capitatum", text: "In der distalen Konkavität des Lunatums." },
    ],
  },
  "normal-hand": {
    art: "knochen",
    ort: "Röntgen Hand dorsopalmar, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 21, y: 50, rx: 5, ry: 4, name: "Caput ossis metacarpi V", text: "Achsgerecht zum Schaft." },
      { x: 23, y: 62, rx: 4, ry: 10, name: "Metakarpale V", text: "Kortikalis durchgehend." },
      { x: 44, y: 45, rx: 5, ry: 4, name: "Metakarpophalangealgelenk III", text: "Kongruent, Spongiosa homogen." },
    ],
  },
  "normal-daumen": {
    art: "knochen",
    ort: "Röntgen Daumen p.-a., 18-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 62, y: 66, rx: 9, ry: 10, name: "Metakarpale I", text: "Achsgerecht." },
      { x: 70, y: 75, rx: 6, ry: 4, name: "Basis metacarpalis I", text: "Gelenkfläche durchgehend, kongruent." },
      { x: 75, y: 80, rx: 6, ry: 5, name: "Os trapezium", text: "Regelrecht." },
    ],
  },
  "normal-handgelenk-kind": {
    art: "knochen",
    ort: "Röntgen Handgelenk p.-a., 2-jähriger Junge.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 48, y: 61, rx: 12, ry: 3, name: "Metaphyse des Radius", text: "Scharf begrenzt, keine Becherung." },
      { x: 47, y: 57, rx: 6, ry: 2.5, name: "Epiphysenkern des Radius", text: "Zeitgerecht ossifiziert." },
      { x: 69, y: 62, rx: 7, ry: 2.5, name: "Metaphyse der Ulna", text: "Scharf begrenzt." },
      { x: 56, y: 47, rx: 11, ry: 4.5, name: "Karpale Ossifikationskerne", text: "Capitatum und Hamatum altersentsprechend." },
    ],
  },
  "normal-knie-ap": {
    art: "knochen",
    ort: "Röntgen Knie rechts a.-p., 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 50, y: 37, rx: 26, ry: 11, name: "Femurkondylen", text: "Homogene Spongiosa, Kortikalis zart." },
      { x: 30, y: 54, rx: 14, ry: 4, name: "Laterales Tibiaplateau", text: "Auf Niveau des medialen Plateaus." },
      { x: 65, y: 54, rx: 14, ry: 4, name: "Mediales Tibiaplateau", text: "Regelrecht." },
      { x: 23, y: 63, rx: 7, ry: 5, name: "Caput fibulae", text: "Keine Avulsion lateral des Plateaus." },
    ],
  },
  "normal-knie-seitlich": {
    art: "knochen",
    ort: "Röntgen Knie rechts seitlich, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 17, y: 36, rx: 8, ry: 9, name: "Patella", text: "Regelrechte Höhe." },
      { x: 48, y: 37, rx: 22, ry: 10, name: "Femurkondylen", text: "Kein suprapatellarer Spiegel." },
      { x: 42, y: 64, rx: 5, ry: 5, name: "Tuberositas tibiae", text: "Glatte Kontur, keine Ossikel." },
      { x: 80, y: 63, rx: 5, ry: 8, name: "Proximale Fibula", text: "Kortikalis durchgehend." },
    ],
  },
  "normal-knie-kind": {
    art: "knochen",
    ort: "Röntgen Knie a.-p., 9-jähriges Mädchen.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 55, y: 34, rx: 31, ry: 4, name: "Distale Femurmetaphyse", text: "Zarte Verkalkungszone, keine Verdichtungsbänder." },
      { x: 51, y: 57, rx: 28, ry: 3.5, name: "Proximale Tibiametaphyse", text: "Ebenso." },
      { x: 20, y: 61, rx: 9, ry: 3.5, name: "Proximale Fibulametaphyse", text: "Keine Verdichtung." },
      { x: 55, y: 42, rx: 28, ry: 5, name: "Femurepiphyse", text: "Regelrecht ossifiziert." },
    ],
  },
  "normal-osg-ap": {
    art: "knochen",
    ort: "Röntgen oberes Sprunggelenk a.-p., 24-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 76, y: 71, rx: 8, ry: 8, name: "Malleolus lateralis", text: "Kortikalis durchgehend." },
      { x: 17, y: 70, rx: 7, ry: 5, name: "Malleolus medialis", text: "Intakt." },
      { x: 66, y: 62, rx: 4, ry: 6, name: "Syndesmose", text: "Normale tibiofibulare Überlappung." },
      { x: 40, y: 66, rx: 22, ry: 2.5, name: "Tibiotalargelenk", text: "Gelenkspalt gleichmäßig." },
    ],
  },
  "normal-osg-seitlich": {
    art: "knochen",
    ort: "Röntgen oberes Sprunggelenk seitlich, 24-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 41, y: 50.5, rx: 18, ry: 3, name: "Tibiotalargelenk", text: "Gelenkspalt normal weit, keine Osteophyten." },
      { x: 40, y: 58, rx: 14, ry: 5, name: "Talus", text: "Regelrecht." },
      { x: 70, y: 73, rx: 19, ry: 11, name: "Kalkaneus", text: "Trabekelstruktur erhalten." },
      { x: 85, y: 68, rx: 5, ry: 7, name: "Tuber calcanei", text: "Insertion der Achillessehne, keine Fraktur." },
    ],
  },
  "normal-fuss-dp": {
    art: "knochen",
    ort: "Röntgen Fuß rechts dorsoplantar, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 41, y: 55, rx: 6, ry: 5, name: "Basis metatarsalis II", text: "Mediale Kante bündig mit dem Os cuneiforme intermedium." },
      { x: 27, y: 42, rx: 8, ry: 11, name: "Metatarsale I", text: "Regelrecht." },
      { x: 30, y: 59, rx: 9, ry: 5, name: "Os cuneiforme mediale", text: "Regelrecht." },
      { x: 42, y: 29, rx: 5, ry: 4, name: "Caput metatarsalis II", text: "Kortikalis intakt." },
      { x: 56, y: 29, rx: 5, ry: 4, name: "Caput metatarsalis III", text: "Kortikalis intakt." },
    ],
  },
  "normal-fuss-schraeg": {
    art: "knochen",
    ort: "Röntgen Fuß rechts, Schrägaufnahme, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 74, y: 76, rx: 9, ry: 7, name: "Basis metatarsalis V", text: "Kortikalis durchgehend." },
      { x: 53, y: 78, rx: 11, ry: 7, name: "Os cuboideum", text: "Regelrecht." },
      { x: 68, y: 50, rx: 5, ry: 14, name: "Metatarsale IV", text: "Regelrecht." },
    ],
  },
  "normal-patella": {
    art: "knochen",
    ort: "Röntgen Patella tangential, rechts, 31-jähriger Mann.",
    normal: "Altersentsprechender Normalbefund.",
    marken: [
      { x: 48, y: 36, rx: 28, ry: 19, name: "Patella", text: "Kortikalis durchgehend." },
      { x: 52, y: 62, rx: 20, ry: 5, name: "Femoropatellargelenk", text: "Gelenkspalt frei, Patella zentriert." },
    ],
  },
  "normal-glomerulus": {
    art: "histo",
    ort: "Nierenrinde, PAS-Färbung. Basalmembranen und Bürstensaum PAS-positiv.",
    normal: "Regelrechtes Nierenkörperchen.",
    marken: [
      { x: 50, y: 38, rx: 18, ry: 22, name: "Glomeruluskapillaren", text: "Offene Lumina, zarte Basalmembran." },
      { x: 37, y: 26, rx: 4, ry: 7, name: "Bowman-Kapselraum", text: "Frei." },
      { x: 72, y: 38, rx: 1.8, ry: 14, name: "Parietales Blatt der Bowman-Kapsel", text: "Einschichtiges Plattenepithel." },
      { x: 54, y: 63, rx: 7, ry: 6, name: "Gefäßpol", text: "Vas afferens und efferens." },
      { x: 19, y: 43, rx: 8, ry: 13, name: "Proximaler Tubulus", text: "Isoprismatisches Epithel mit Bürstensaum." },
    ],
  },
  "pneumothorax": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Lungengefäßzeichnung bis zur Pleura parietalis verfolgbar, Pleura visceralis nicht abgrenzbar.",
    marken: [
      { x: 8, y: 60, rx: 7, ry: 27, krank: true, name: "Pleuraler Luftmantel rechts", text: "Hypertransparenz ohne Gefäßzeichnung lateral der Pleura visceralis." },
      { x: 18.5, y: 65, rx: 2.5, ry: 16, krank: true, name: "Pleura visceralis", text: "Abgehobene, haarfeine Pleuralinie. Beweisend." },
      { x: 30, y: 66, rx: 11, ry: 20, krank: true, name: "Teilkollabierter rechter Unterlappen", text: "Verdichtung durch Volumenminderung." },
      { x: 68, y: 25, rx: 10, ry: 14, name: "Linkes Oberfeld", text: "Gefäßzeichnung bis peripher, zusätzlich fleckige Transparenzminderungen." },
    ],
  },
  "spannungspneumothorax": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. im Liegen, Fremdmaterial überlagernd.",
    normal: "Trachea und Mediastinum mittelständig, Zwerchfellhochstand rechts höchstens gering.",
    marken: [
      { x: 68, y: 62, rx: 11, ry: 18, krank: true, name: "Pneumothorax links", text: "Hypertransparenter Hemithorax ohne Gefäßzeichnung." },
      { x: 45, y: 42, rx: 6, ry: 26, krank: true, name: "Mediastinalverlagerung nach rechts", text: "Kontralateral, Zeichen des Überdrucks." },
      { x: 80, y: 87, rx: 11, ry: 8, krank: true, name: "Zwerchfelltiefstand links", text: "Abgeflacht nach kaudal verlagert." },
      { x: 25, y: 45, rx: 11, ry: 22, name: "Rechte Lunge", text: "Kompressionsbedingt volumengemindert." },
    ],
  },
  "pleuraerguss": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a. im Stehen.",
    normal: "Recessus costodiaphragmatici spitzwinklig, Zwerchfellkontur scharf.",
    marken: [
      { x: 70, y: 66, rx: 19, ry: 20, krank: true, name: "Pleuraerguss links", text: "Homogene basale Verschattung, Herz- und Zwerchfellkontur aufgehoben." },
      { x: 80, y: 35, rx: 9, ry: 5, krank: true, name: "Ellis-Damoiseau-Linie", text: "Nach lateral ansteigender Meniskus." },
      { x: 18, y: 73, rx: 13, ry: 5, name: "Rechte Zwerchfellkuppel", text: "Scharf konturiert." },
      { x: 74, y: 24, rx: 9, ry: 9, name: "Linkes Oberfeld", text: "Regelrecht belüftet." },
    ],
  },
  "lobaerpneumonie": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Seitengleiche Transparenz, Herz- und Zwerchfellkonturen scharf.",
    marken: [
      { x: 20, y: 60, rx: 13, ry: 7, krank: true, name: "Konsolidierung rechtes Mittelfeld", text: "Homogene, flächige Transparenzminderung mit Lappenbegrenzung." },
      { x: 21, y: 53, rx: 11, ry: 2.5, krank: true, name: "Fissura horizontalis", text: "Scharfe kraniale Begrenzung, lobäres Verteilungsmuster." },
      { x: 22, y: 73, rx: 14, ry: 4, name: "Rechte Zwerchfellkuppel", text: "Erhaltene Kontur, Unterlappen basal belüftet." },
      { x: 75, y: 33, rx: 10, ry: 17, name: "Linke Lunge", text: "Unauffällig." },
    ],
  },
  "lungenoedem": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. im Sitzen (SITTING), Herzgröße projektionsbedingt überschätzt.",
    normal: "Hilusgefäße scharf begrenzt, Recessus frei.",
    marken: [
      { x: 67, y: 45, rx: 11, ry: 18, krank: true, name: "Perihiläre Transparenzminderung links", text: "Alveoläres Ödem, Schmetterlingsmuster." },
      { x: 22, y: 45, rx: 11, ry: 17, krank: true, name: "Perihiläre Transparenzminderung rechts", text: "Symmetrische Verteilung." },
      { x: 82, y: 83, rx: 5, ry: 7, krank: true, name: "Randwinkelerguss links", text: "Abgestumpfter Recessus costodiaphragmaticus." },
      { x: 44, y: 20, rx: 3, ry: 9, name: "Trachea", text: "Mittelständig." },
    ],
  },
  "pneumoperitoneum": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax im Stehen.",
    normal: "Leber liegt dem rechten Zwerchfell direkt an. Magenblase links physiologisch.",
    marken: [
      { x: 25, y: 66.5, rx: 11, ry: 3, krank: true, name: "Subphrenische Luftsichel rechts", text: "Freie intraperitoneale Luft, dringender Verdacht auf Hohlorganperforation." },
      { x: 25, y: 81, rx: 18, ry: 9, name: "Leber", text: "Homogener Weichteilschatten." },
      { x: 81, y: 76, rx: 13, ry: 4, name: "Linkes Zwerchfell", text: "Intragastrale Luft möglich, daher rechts beurteilen." },
      { x: 60, y: 60, rx: 9, ry: 12, name: "Herz", text: "Normal konfiguriert." },
    ],
  },
  "atelektase": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. mit einseitig verschattetem Hemithorax.",
    normal: "Trachea mittelständig, Transparenz seitengleich.",
    marken: [
      { x: 24, y: 60, rx: 16, ry: 30, krank: true, name: "Totalatelektase rechts", text: "Homogene Verschattung mit Volumenminderung." },
      { x: 38, y: 25, rx: 3.5, ry: 14, krank: true, name: "Trachea", text: "Nach ipsilateral verlagert. Abgrenzung zum Erguss: dort Verlagerung nach kontralateral." },
      { x: 50, y: 66, rx: 11, ry: 20, krank: true, name: "Herzschatten", text: "Nach rechts verlagert." },
      { x: 72, y: 37, rx: 12, ry: 22, name: "Linke Lunge", text: "Kompensatorisch überbläht." },
    ],
  },
  "tbc-kaverne": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Lungenspitzen seitengleich transparent.",
    marken: [
      { x: 72, y: 18, rx: 8, ry: 10, krank: true, name: "Kaverne linkes Oberfeld", text: "Ringförmige Verdichtung mit zentraler Hypertransparenz, postprimäre Tuberkulose." },
      { x: 68, y: 50, rx: 10, ry: 15, krank: true, name: "Fleckig-streifige Infiltrate links", text: "Bronchogene Streuung." },
      { x: 32, y: 30, rx: 10, ry: 18, name: "Rechte Lunge", text: "Regelrecht." },
    ],
  },
  "aortendissektion": {
    art: "ctthorax",
    ort: "CT-Angiographie Thorax, arterielle Phase, axial. Schnitthöhe Pulmonalarterienstamm.",
    normal: "Aorta ascendens rund, Durchmesser unter 40 mm, Lumen homogen kontrastiert.",
    marken: [
      { x: 46, y: 34, rx: 8, ry: 7, krank: true, name: "Dissektionsmembran", text: "Lineare intraluminale Hypodensität, trennt wahres und falsches Lumen." },
      { x: 44, y: 24, rx: 11, ry: 11, krank: true, name: "Aorta ascendens", text: "Aneurysmatisch dilatiert. Beteiligung der Ascendens: Stanford A." },
      { x: 62, y: 73, rx: 6.5, ry: 8, name: "Aorta descendens", text: "Homogen kontrastiert, in dieser Schicht ohne Membran." },
      { x: 50, y: 78, rx: 6, ry: 9, name: "Brustwirbelkörper", text: "Regelrecht." },
      { x: 51, y: 7, rx: 5, ry: 4, name: "Sternum", text: "Ventrale Begrenzung." },
    ],
  },
  "lungenembolie": {
    art: "ctthorax",
    ort: "CT-Pulmonalisangiographie, axial. Schnitthöhe Pulmonalarterienbifurkation.",
    normal: "Truncus pulmonalis und Aa. pulmonales homogen kontrastiert.",
    marken: [
      { x: 55, y: 48.5, rx: 8.5, ry: 4.5, krank: true, name: "Reitender Thrombus", text: "Hypodenser Füllungsdefekt über der Bifurkation mit Ausdehnung in die A. pulmonalis sinistra." },
      { x: 51.5, y: 32, rx: 5.5, ry: 10, name: "Truncus pulmonalis", text: "Kräftige Kontrastierung, adäquates Bolustiming." },
      { x: 41, y: 33, rx: 6.5, ry: 8, name: "Aorta ascendens", text: "Normkalibrig." },
      { x: 58.5, y: 66, rx: 4.5, ry: 6, name: "Aorta descendens", text: "Unauffällig." },
      { x: 52, y: 53, rx: 5, ry: 2.5, name: "Carina", text: "Lufthaltig, frei." },
    ],
  },
  "situs-inversus": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a., Seitenmarkierung R korrekt rechts.",
    normal: "Lävokardie, Magenblase links, Leber rechts.",
    marken: [
      { x: 8, y: 5, rx: 4, ry: 4, name: "Seitenmarkierung", text: "Schließt eine spiegelverkehrte Darstellung aus." },
      { x: 31, y: 64, rx: 10, ry: 10, krank: true, name: "Dextrokardie", text: "Herzspitze nach rechts gerichtet." },
      { x: 25, y: 79, rx: 11, ry: 7, krank: true, name: "Subdiaphragmale Luft rechts", text: "Intraluminal in Magen oder Kolon, kein Pneumoperitoneum." },
      { x: 78, y: 82, rx: 15, ry: 9, krank: true, name: "Leber links", text: "Homogener Weichteilschatten unter dem linken Zwerchfell." },
    ],
  },
  "miliartuberkulose": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Kein noduläres Muster zwischen den Gefäßen.",
    marken: [
      { x: 27, y: 42, rx: 15, ry: 22, krank: true, name: "Mikronoduläres Muster rechts", text: "Diffuse, gleichmäßig verteilte Noduli von 1 bis 3 mm, hämatogene Dissemination." },
      { x: 80, y: 45, rx: 8, ry: 22, krank: true, name: "Mikronoduläres Muster links", text: "Seitengleiche Verteilung." },
      { x: 62, y: 34, rx: 7, ry: 8, name: "Aortenbogen", text: "Elongiert und dilatiert, altersassoziiert." },
      { x: 22, y: 79, rx: 15, ry: 4, name: "Rechte Zwerchfellkuppel", text: "Scharf, kein Erguss." },
    ],
  },
  "pancoast-tumor": {
    art: "ctthorax",
    ort: "CT Thorax mit i.v. Kontrastmittel, axial, Weichteilfenster. Schnitthöhe Lungenapex.",
    normal: "Lungenapices beidseits belüftet.",
    marken: [
      { x: 32, y: 58, rx: 8, ry: 14, krank: true, name: "Apikale Raumforderung rechts", text: "Weichteildicht, lobulierte Kontur." },
      { x: 33, y: 74, rx: 8, ry: 4, krank: true, name: "Breitbasiger Kontakt zur dorsalen Thoraxwand", text: "Infiltration von Plexus brachialis und Ganglion stellatum möglich: Horner-Syndrom." },
      { x: 68, y: 57, rx: 9, ry: 13, name: "Linker Lungenapex", text: "Unauffällig." },
      { x: 51, y: 38, rx: 3.5, ry: 8, name: "Trachea", text: "Mittelständig." },
      { x: 70, y: 32, rx: 11, ry: 6, name: "V. subclavia links", text: "Hyperdens durch Kontrastmittelbolus." },
    ],
  },
  "ards": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. im Liegen, Bettaufnahme (PORT), Fremdmaterial.",
    normal: "Seitengleich transparent, Konturen scharf.",
    marken: [
      { x: 27, y: 45, rx: 13, ry: 24, krank: true, name: "Diffuse Transparenzminderung rechts", text: "Alveoläre Konsolidierungen und Milchglastrübung." },
      { x: 74, y: 45, rx: 13, ry: 24, krank: true, name: "Diffuse Transparenzminderung links", text: "Bilaterale Infiltrate, Kriterium der Berlin-Definition." },
      { x: 8, y: 83, rx: 5, ry: 6, name: "Recessus costodiaphragmaticus rechts", text: "Kein größerer Erguss, spricht gegen eine kardiale Genese." },
    ],
  },
  "seropneumothorax": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax im Stehen, horizontaler Strahlengang.",
    normal: "Kein Luft-Flüssigkeits-Spiegel im Pleuraraum.",
    marken: [
      { x: 27, y: 53, rx: 19, ry: 2.5, krank: true, name: "Luft-Flüssigkeits-Spiegel rechts", text: "Horizontale Begrenzung, beweist das Nebeneinander von Luft und Flüssigkeit." },
      { x: 18, y: 40, rx: 8, ry: 11, krank: true, name: "Pneumothorax-Komponente", text: "Hypertransparenz ohne Gefäßzeichnung." },
      { x: 25, y: 72, rx: 17, ry: 15, krank: true, name: "Ergusskomponente", text: "Homogene Verschattung ohne Meniskus." },
      { x: 73, y: 35, rx: 12, ry: 18, name: "Linke Lunge", text: "Unauffällig." },
    ],
  },
  "lungenmetastasen": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. mit einliegendem Portsystem.",
    normal: "Keine nodulären Verdichtungen.",
    marken: [
      { x: 22, y: 60, rx: 14, ry: 16, krank: true, name: "Multiple Rundherde rechts", text: "Variable Größe, basale Prädominanz durch die Perfusionsverteilung." },
      { x: 82, y: 58, rx: 9, ry: 16, krank: true, name: "Multiple Rundherde links", text: "Bilaterale hämatogene Filialisierung." },
      { x: 20, y: 32, rx: 5, ry: 4, name: "Portkammer rechts pektoral", text: "Subkutan implantiert." },
      { x: 63, y: 65, rx: 10, ry: 12, name: "Herz", text: "Kontur partiell überlagert." },
    ],
  },
  "pneumomediastinum": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Mediastinale Pleura nicht abgehoben.",
    marken: [
      { x: 60, y: 45, rx: 4, ry: 13, krank: true, name: "Abgehobene mediastinale Pleura links", text: "Zarte vertikale Linie mit medialer Hypertransparenz." },
      { x: 69, y: 65, rx: 7, ry: 10, krank: true, name: "Lineare Hypertransparenz am linken Herzrand", text: "Freie mediastinale Luft." },
      { x: 18, y: 43, rx: 6, ry: 8, krank: true, name: "Begleitender Pneumothorax rechts", text: "Schmaler Luftmantel (Pfeil)." },
      { x: 74, y: 85, rx: 8, ry: 3, name: "Magenblase", text: "Physiologisch." },
    ],
  },
  "hautemphysem": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. im Liegen (supine).",
    normal: "Weichteilmantel homogen.",
    marken: [
      { x: 15, y: 58, rx: 5, ry: 28, krank: true, name: "Subkutanes Emphysem rechts thorakal", text: "Streifige Hypertransparenzen, muskelfaserparallel." },
      { x: 32, y: 45, rx: 11, ry: 20, krank: true, name: "Transparenzminderung rechte Lunge", text: "Posttraumatisch vereinbar mit Lungenkontusion." },
      { x: 71, y: 38, rx: 10, ry: 20, name: "Linke Lunge", text: "Unauffällig." },
    ],
  },
  "lungenfibrose": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Zarte Gefäßzeichnung, kein retikuläres Muster.",
    marken: [
      { x: 20, y: 62, rx: 12, ry: 16, krank: true, name: "Retikuläre Zeichnungsvermehrung rechts basal", text: "Mit angedeutetem Honigwabenmuster." },
      { x: 82, y: 66, rx: 11, ry: 13, krank: true, name: "Retikuläre Zeichnungsvermehrung links basal", text: "Bilaterale basale und periphere Prädominanz, UIP-Muster möglich, Abklärung mittels HR-CT." },
      { x: 30, y: 28, rx: 8, ry: 12, name: "Rechtes Oberfeld", text: "Weitgehend ausgespart." },
      { x: 68, y: 28, rx: 8, ry: 12, name: "Linkes Oberfeld", text: "Weitgehend ausgespart." },
    ],
  },
  "azygoslappen": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax, Ausschnitt rechtes Oberfeld.",
    normal: "Keine akzessorische Fissur im rechten Oberlappen.",
    marken: [
      { x: 35, y: 45, rx: 5, ry: 15, name: "Fissura azygos", text: "Konvexbogige, haarfeine Linie aus vier Pleurablättern." },
      { x: 46, y: 65, rx: 4, ry: 7, name: "V. azygos", text: "Tropfenförmige Verdichtung am kaudalen Ende der Fissur." },
      { x: 47, y: 38, rx: 7, ry: 13, name: "Lobus venae azygos", text: "Regelrecht belüftetes Parenchym, Normvariante." },
      { x: 84, y: 64, rx: 5, ry: 10, name: "Aortenbogen", text: "Regelrecht." },
    ],
  },
  "atemnotsyndrom-neugeborenes": {
    art: "thorax", normalbild: ["normal-neugeborenes"],
    ort: "Röntgen-Thorax a.-p. im Liegen, Frühgeborenes mit Magensonde.",
    normal: "Homogen transparente Lunge, Herz- und Zwerchfellkonturen scharf.",
    marken: [
      { x: 27, y: 52, rx: 13, ry: 24, krank: true, name: "Retikulogranuläres Muster rechts", text: "Diffuse Transparenzminderung durch alveolären Kollaps bei Surfactantmangel." },
      { x: 73, y: 50, rx: 13, ry: 24, krank: true, name: "Transparenzminderung links", text: "Herzkontur unscharf. Vollständige „weiße Lunge“ entspräche Grad IV." },
      { x: 44, y: 40, rx: 3, ry: 25, name: "Magensonde", text: "Regelrechter Verlauf." },
    ],
  },
  "zwerchfellhernie": {
    art: "thorax", normalbild: ["normal-neugeborenes"],
    ort: "Röntgen-Thoraxabdomen a.-p., Neugeborenes mit Magensonde.",
    normal: "Mediastinum mittelständig, keine intrathorakalen Darmschlingen.",
    marken: [
      { x: 48, y: 24, rx: 6, ry: 6, krank: true, name: "Intrathorakale lufthaltige Darmschlinge", text: "Rundliche Hypertransparenz mit Wandkontur." },
      { x: 64, y: 44, rx: 7, ry: 16, krank: true, name: "Weitere enterothorakale Darmschlingen", text: "Bis über die Mittellinie reichend." },
      { x: 38, y: 47, rx: 9, ry: 9, krank: true, name: "Darmschlinge im rechten Hemithorax", text: "Zarte Wand abgrenzbar." },
      { x: 73, y: 40, rx: 4, ry: 22, krank: true, name: "Magensonde", text: "Nach links verlagert, Mediastinalshift." },
      { x: 22, y: 77, rx: 17, ry: 18, name: "Darmgas im rechten Abdomen", text: "Infradiaphragmal gelegen." },
    ],
  },
  "fallot-tetralogie": {
    art: "thorax",
    ort: "Röntgen-Thorax a.-p. im Sitzen, Kind. Sternalcerclagen.",
    normal: "Pulmonalissegment am linken Herzrand leicht konvex.",
    marken: [
      { x: 86, y: 64, rx: 7, ry: 12, krank: true, name: "Angehobene Herzspitze", text: "Rechtsventrikuläre Hypertrophie, Coeur en sabot." },
      { x: 65, y: 38, rx: 6, ry: 7, krank: true, name: "Konkaves Pulmonalissegment", text: "Hypoplasie des rechtsventrikulären Ausflusstrakts." },
      { x: 57, y: 38, rx: 4, ry: 13, name: "Sternalcerclagen", text: "Zustand nach medianer Sternotomie." },
      { x: 27, y: 45, rx: 11, ry: 22, name: "Rechte Lunge", text: "Gefäßzeichnung beurteilen: bei Pulmonalstenose vermindert." },
    ],
  },
  "transposition": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a., Erwachsenenalter.",
    normal: "Oberes Mediastinum durch nebeneinanderliegende große Gefäße normal breit.",
    marken: [
      { x: 53, y: 26, rx: 7, ry: 11, krank: true, name: "Verschmälertes oberes Mediastinum", text: "Aorta und Truncus pulmonalis anterior-posterior hintereinander projiziert." },
      { x: 65, y: 60, rx: 17, ry: 18, krank: true, name: "Ovoide Herzkonfiguration", text: "„Egg on a string“." },
      { x: 69, y: 88, rx: 8, ry: 5, name: "Magenblase", text: "Links, Situs solitus." },
    ],
  },
  "muenze-oesophagus": {
    art: "thorax",
    ort: "Röntgen-Thorax a.-p., Kind.",
    normal: "Kein röntgendichter Fremdkörper.",
    marken: [
      { x: 53.5, y: 11, rx: 8, ry: 7, krank: true, name: "Metalldichter Fremdkörper auf Höhe der oberen Thoraxapertur", text: "En face projizierte Scheibe: ösophageale Lage. Trachealer Fremdkörper stünde sagittal. Doppelkontur oder Halo: Knopfzelle, Notfall." },
      { x: 60, y: 48, rx: 11, ry: 14, name: "Herz", text: "Normal konfiguriert." },
      { x: 25, y: 45, rx: 9, ry: 14, name: "Rechte Lunge", text: "Seitengleiche Belüftung, keine bronchiale Obstruktion." },
    ],
  },
  "rippenfraktur": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax a.-p. im Liegen.",
    normal: "Rippenkortikalis durchgehend.",
    marken: [
      { x: 8.5, y: 64, rx: 3.5, ry: 11, krank: true, name: "Rippenserienfraktur rechts lateral", text: "Kortikale Unterbrechungen mit Dislokation." },
      { x: 17, y: 52, rx: 7, ry: 20, krank: true, name: "Pneumothorax rechts", text: "Pleuraler Luftmantel ohne Gefäßzeichnung." },
      { x: 31, y: 67, rx: 9, ry: 13, krank: true, name: "Teilkollaps der rechten Lunge", text: "Medial anliegend, verdichtet." },
      { x: 77, y: 45, rx: 11, ry: 18, name: "Linke Lunge", text: "Unauffällig." },
      { x: 78, y: 88, rx: 13, ry: 5, name: "Magenblase", text: "Physiologisch." },
    ],
  },
  "silikose": {
    art: "thorax", normalbild: ["normal-thorax"],
    ort: "Röntgen-Thorax p.-a.",
    normal: "Oberfelder homogen transparent.",
    marken: [
      { x: 25, y: 36, rx: 9, ry: 12, krank: true, name: "Konglomerattumor rechtes Oberfeld", text: "Konfluierende fibrotische Schwielen, progressive massive Fibrose." },
      { x: 80, y: 35, rx: 9, ry: 14, krank: true, name: "Konglomerattumor linkes Oberfeld", text: "Symmetrisches Verteilungsmuster, spricht gegen ein Karzinom." },
      { x: 40, y: 28, rx: 6, ry: 12, name: "Angrenzendes Parenchym", text: "Auf silikotische Noduli und eierschalenförmig verkalkte Hiluslymphknoten achten." },
      { x: 25, y: 72, rx: 15, ry: 4, name: "Rechtes Zwerchfell", text: "Frei." },
    ],
  },
  "pleuramesotheliom": {
    art: "ctthorax",
    ort: "CT Thorax mit i.v. Kontrastmittel, koronar, Weichteilfenster.",
    normal: "Pleura nicht abgrenzbar.",
    marken: [
      { x: 70, y: 50, rx: 5, ry: 8, krank: true, name: "Verdickung der mediastinalen Pleura links", text: "Malignitätskriterium." },
      { x: 84, y: 27, rx: 8, ry: 6, krank: true, name: "Noduläre apikale Pleuraverdickung", text: "Weichteildicht." },
      { x: 87, y: 71, rx: 6, ry: 9, krank: true, name: "Zirkumferente Pleuraverdickung laterobasal", text: "Pleuraschwarte ummauert den Unterlappen, „frozen hemithorax“." },
      { x: 82, y: 50, rx: 8, ry: 14, krank: true, name: "Linke Lunge", text: "Volumenreduktion des Hemithorax." },
      { x: 25, y: 50, rx: 13, ry: 22, name: "Rechte Lunge", text: "Regelrecht, Pleura nicht verdickt." },
    ],
  },
  "bronchiektasen": {
    art: "ctthorax", normalbild: ["normal-hrct-carina"],
    ort: "HR-CT Thorax nativ, axial, Lungenfenster. Schnitthöhe Hauptbronchien (schwarze Pfeile).",
    normal: "Bronchoarterielle Ratio um 1, Bronchien peripher nicht abgrenzbar.",
    marken: [
      { x: 20, y: 53, rx: 8, ry: 6, krank: true, name: "Zylindrische Bronchiektase im Längsschnitt", text: "Fehlende Verjüngung, „tram-track sign“." },
      { x: 70, y: 78, rx: 5, ry: 6, krank: true, name: "Siegelringzeichen", text: "Bronchuslumen größer als die begleitende Pulmonalarterie." },
      { x: 36, y: 32, rx: 5, ry: 7, krank: true, name: "Multiple quergetroffene Bronchiektasen", text: "Wandverdickung." },
      { x: 44, y: 46, rx: 5.5, ry: 7, name: "Hauptbronchus rechts", text: "Normkalibrig." },
      { x: 54, y: 48, rx: 5.5, ry: 7, name: "Hauptbronchus links", text: "Normkalibrig." },
      { x: 56, y: 63, rx: 6, ry: 9, name: "Aorta descendens", text: "Regelrecht." },
    ],
  },
  "lungenabszess": {
    art: "ctthorax", normalbild: ["normal-hrct-herz"],
    ort: "CT Thorax, axial, Lungenfenster. Schnitthöhe Herzkammern.",
    normal: "Rechte Lunge frei belüftet.",
    marken: [
      { x: 24, y: 34, rx: 14, ry: 13, krank: true, name: "Konsolidierung rechts", text: "Dickwandige, einschmelzende Raumforderung mit perifokalem Infiltrat." },
      { x: 27, y: 27.5, rx: 4, ry: 3, krank: true, name: "Kavitation mit Luft-Flüssigkeits-Spiegel", text: "Horizontale dorsale Begrenzung." },
      { x: 27, y: 44, rx: 7.5, ry: 2.5, krank: true, name: "Zweite Kavitation", text: "Spiegelbildung durch bronchiale Drainage." },
      { x: 57, y: 28, rx: 14, ry: 18, name: "Herz", text: "Im Lungenfenster nicht differenzierbar." },
      { x: 52, y: 63, rx: 4, ry: 5.5, name: "Aorta descendens", text: "Regelrecht." },
    ],
  },
  "lungenkarzinom": {
    art: "ctthorax", normalbild: ["normal-hrct-trachea"],
    ort: "CT Thorax, axial, Lungenfenster. Schnitthöhe distale Trachea. Distanzmessung eingeblendet.",
    normal: "Keine fokale Verdichtung.",
    marken: [
      { x: 73.5, y: 56, rx: 3.5, ry: 5, krank: true, name: "Solider Rundherd linke Lunge, pleuranah", text: "Unregelmäßige, teils spikulierte Kontur, malignitätssuspekt." },
      { x: 49.5, y: 45, rx: 3.5, ry: 5, name: "Trachea", text: "Frei." },
      { x: 50, y: 31, rx: 5, ry: 6, name: "Aorta ascendens", text: "Regelrecht." },
      { x: 54.5, y: 54, rx: 4, ry: 6, name: "Aorta descendens", text: "Regelrecht." },
      { x: 30, y: 45, rx: 9, ry: 22, name: "Rechte Lunge", text: "Unauffällig." },
    ],
  },
  "obere-einflussstauung": {
    art: "ctthorax",
    ort: "CT Thorax mit i.v. Kontrastmittel, axial, Weichteilfenster. Schnitthöhe subkarinal.",
    normal: "V. cava superior rund, homogen kontrastiert, lateral der Aorta ascendens.",
    marken: [
      { x: 41, y: 50, rx: 9, ry: 12, krank: true, name: "Raumforderung rechts hilär und mediastinal", text: "Hypodens, inhomogenes Enhancement." },
      { x: 43, y: 39, rx: 3, ry: 4, krank: true, name: "V. cava superior", text: "Komprimiertes, filiformes Restlumen." },
      { x: 49.5, y: 33, rx: 5.5, ry: 7, name: "Aorta ascendens", text: "Nicht komprimiert." },
      { x: 57, y: 43, rx: 4, ry: 10, name: "A. pulmonalis", text: "Kontrastiert." },
      { x: 56, y: 63, rx: 4.5, ry: 6.5, name: "Aorta descendens", text: "Regelrecht." },
    ],
  },
  "thymom": {
    art: "ctthorax",
    ort: "CT Thorax mit i.v. Kontrastmittel, axial, Weichteilfenster. Schnitthöhe Herzbasis.",
    normal: "Vorderes Mediastinum beim Erwachsenen mit fettdichtem Restthymus.",
    marken: [
      { x: 67, y: 38, rx: 9, ry: 15, krank: true, name: "Raumforderung im vorderen Mediastinum links", text: "Weichteildicht, glatt begrenzt, prävaskulär. DD Teratom, Lymphom, Struma." },
      { x: 53, y: 46, rx: 11, ry: 12, name: "Herz und große Gefäße", text: "Kräftig kontrastiert, dorsal der Raumforderung." },
      { x: 56, y: 21, rx: 5, ry: 3, name: "Sternum", text: "Ventrale Begrenzung." },
      { x: 62.5, y: 69, rx: 4.5, ry: 6, name: "Aorta descendens", text: "Regelrecht." },
    ],
  },
  "krupp": {
    art: "hals",
    ort: "Röntgen Hals a.-p., Kleinkind.",
    normal: "Subglottische Trachea mit konvexen Schultern.",
    marken: [
      { x: 47, y: 37, rx: 3, ry: 6, krank: true, name: "Subglottische Stenose", text: "Konisch zulaufende Luftsäule, Kirchturmzeichen." },
      { x: 46, y: 51, rx: 5, ry: 7, name: "Trachea", text: "Distal normkalibrig." },
      { x: 23, y: 65, rx: 10, ry: 12, name: "Rechter Lungenapex", text: "Unauffällig." },
    ],
  },
  "epiglottitis": {
    art: "hals",
    ort: "Röntgen Hals seitlich, Gesicht nach rechts.",
    normal: "Epiglottis schmal, blattförmig.",
    marken: [
      { x: 29.5, y: 69, rx: 5.5, ry: 4, krank: true, name: "Epiglottis", text: "Ödematös aufgetrieben, Daumenzeichen." },
      { x: 48, y: 76, rx: 5, ry: 4, name: "Os hyoideum", text: "Ventral der Epiglottis." },
      { x: 29, y: 62, rx: 4, ry: 4, name: "Oropharynx", text: "Lufthaltig." },
      { x: 65, y: 63, rx: 20, ry: 6, name: "Mandibula", text: "Regelrecht." },
    ],
  },
  "appendizitis-ct": {
    art: "ctbauch", normalbild: ["normal-ct-becken"],
    ort: "CT Becken mit i.v. Kontrastmittel, axial. Schnitthöhe Os sacrum.",
    normal: "Appendixdurchmesser unter 7 mm, periappendizeales Fett hypodens.",
    marken: [
      { x: 32, y: 33, rx: 4, ry: 6, krank: true, name: "Appendix vermiformis", text: "Distendiert, verdickte Wand mit vermehrtem Enhancement." },
      { x: 20, y: 41, rx: 4, ry: 7, name: "Os ilium rechts", text: "Regelrecht." },
      { x: 39, y: 38.5, rx: 2, ry: 2.5, name: "Vasa iliaca", text: "Kontrastiert, nicht mit der Appendix verwechseln." },
      { x: 50, y: 54, rx: 13, ry: 9, name: "Os sacrum", text: "Regelrecht." },
      { x: 70, y: 31, rx: 4, ry: 4.5, name: "Colon sigmoideum", text: "Luftgefüllt." },
    ],
  },
  "pankreatitis-ct": {
    art: "ctbauch", normalbild: ["normal-ct-bauch"],
    ort: "CT Abdomen mit i.v. Kontrastmittel, axial. Schnitthöhe Pankreaskorpus.",
    normal: "Pankreas schlank, lobuliert, scharf vom hypodensen Fett abgrenzbar.",
    marken: [
      { x: 62, y: 47, rx: 14, ry: 9, krank: true, name: "Pankreas", text: "Ödematös vergrößert, unscharf begrenzt. Erhaltenes Enhancement: interstitiell-ödematöse Form." },
      { x: 55, y: 31, rx: 7, ry: 5, krank: true, name: "Peripankreatische Imbibierung", text: "Dichteanhebung des Fettgewebes, Exsudat." },
      { x: 56, y: 50, rx: 8, ry: 2.5, name: "V. lienalis", text: "Kontrastiert, keine Thrombose." },
      { x: 22, y: 45, rx: 11, ry: 22, name: "Leber", text: "Homogen." },
      { x: 32, y: 25, rx: 5, ry: 10, name: "Gallenblase", text: "Auf Cholezystolithiasis prüfen." },
      { x: 36, y: 67, rx: 4.5, ry: 6, name: "Rechte Niere", text: "Regelrecht kontrastiert." },
    ],
  },
  "duenndarmileus": {
    art: "abdomen",
    ort: "Röntgen Abdomen im Stehen, horizontaler Strahlengang.",
    normal: "Dünndarm weitgehend gasfrei, Kaliber unter 3 cm.",
    marken: [
      { x: 31, y: 62, rx: 9, ry: 5, krank: true, name: "Luft-Flüssigkeits-Spiegel", text: "Dilatierte Dünndarmschlinge." },
      { x: 78, y: 57, rx: 9, ry: 4.5, krank: true, name: "Spiegel auf anderem Niveau", text: "Unterschiedliche Spiegelhöhen, eher mechanischer Ileus." },
      { x: 11, y: 48, rx: 10, ry: 7, krank: true, name: "Dilatierte Darmschlinge", text: "Grenzwerte: Dünndarm 3 cm, Kolon 6 cm, Zökum 9 cm." },
      { x: 47, y: 45, rx: 5, ry: 25, name: "Lendenwirbelsäule", text: "Mittellinie." },
    ],
  },
  "duodenalatresie": {
    art: "abdomen", normalbild: ["normal-neugeborenes"],
    ort: "Röntgen-Babygramm a.-p., Neugeborenes mit Magensonde.",
    normal: "Intestinale Gasverteilung bis ins Rektum innerhalb des ersten Lebenstags.",
    marken: [
      { x: 73, y: 61, rx: 16, ry: 13, krank: true, name: "Distendierter Magen", text: "Erste Blase des Double-Bubble-Zeichens." },
      { x: 34, y: 60, rx: 7, ry: 9, krank: true, name: "Distendierter Bulbus duodeni", text: "Zweite Blase, rechts paravertebral." },
      { x: 22, y: 75, rx: 12, ry: 6, krank: true, name: "Gasfreies distales Abdomen", text: "Komplette Obstruktion. Assoziation mit Trisomie 21." },
      { x: 62, y: 50, rx: 6, ry: 6, name: "Magensonde", text: "Spitze intragastral." },
    ],
  },
  "achalasie": {
    art: "abdomen",
    ort: "Ösophagusbreischluck mit röntgendichtem Kontrastmittel.",
    normal: "Ösophagus normkalibrig, rasche Passage in den Magen.",
    marken: [
      { x: 33, y: 48, rx: 27, ry: 27, krank: true, name: "Megaösophagus", text: "Massive prästenotische Dilatation mit Kontrastmittelretention." },
      { x: 30, y: 11, rx: 25, ry: 9, krank: true, name: "Nahrungsretention", text: "Inhomogene Füllungsdefekte, Aspirationsgefahr." },
      { x: 84, y: 90, rx: 12, ry: 4, krank: true, name: "Konische Stenose am ösophagogastralen Übergang", text: "Glatt begrenzt, Vogelschnabelzeichen. Irreguläre Stenose: Karzinomverdacht." },
    ],
  },
  "nierenausgussstein": {
    art: "abdomen",
    ort: "Röntgen Abdomen a.-p. (Nierenleeraufnahme).",
    normal: "Keine röntgendichten Konkremente in Projektion auf Nieren und Ureteren.",
    marken: [
      { x: 74, y: 41, rx: 10, ry: 11, krank: true, name: "Nephrolithiasis coralliformis links", text: "Hyperdenser Ausgussstein im gesamten Nierenbeckenkelchsystem, typisch Struvit." },
      { x: 21, y: 33, rx: 7, ry: 13, krank: true, name: "Multiple Konkremente rechts", text: "In Projektion auf die rechte Niere." },
      { x: 49, y: 40, rx: 7, ry: 20, name: "Lendenwirbelsäule", text: "Dichtevergleich: Konkrement knochendicht." },
    ],
  },
  "porzellangallenblase": {
    art: "abdomen",
    ort: "Röntgen Abdomen a.-p.",
    normal: "Gallenblase nativ nicht abgrenzbar.",
    marken: [
      { x: 22, y: 12, rx: 16, ry: 12, krank: true, name: "Zirkuläre Gallenblasenwandverkalkung", text: "Schalenförmige Verdichtung im rechten Oberbauch mit nicht verdichtetem Lumen." },
      { x: 63, y: 32, rx: 9, ry: 14, name: "Lendenwirbelsäule", text: "Regelrecht." },
      { x: 67, y: 72, rx: 24, ry: 16, name: "Beckeneingang", text: "Linea terminalis intakt." },
    ],
  },
  "bodypacker": {
    art: "abdomen",
    ort: "Röntgen Abdomen a.-p.",
    normal: "Unregelmäßig verteiltes Darmgas und Stuhl.",
    marken: [
      { x: 36, y: 40, rx: 6, ry: 6, krank: true, name: "Intraluminaler Fremdkörper rechts", text: "Ovoid, glatt begrenzt, umgebender Luftsaum." },
      { x: 76, y: 44, rx: 6, ry: 5, krank: true, name: "Intraluminaler Fremdkörper links", text: "Uniforme Größe und Dichte." },
      { x: 74, y: 13, rx: 12, ry: 9, krank: true, name: "Multiple Fremdkörper linker Oberbauch", text: "In Projektion auf die linke Kolonflexur." },
      { x: 45, y: 90, rx: 5, ry: 4, krank: true, name: "Fremdkörper im kleinen Becken", text: "Bei Ruptur akute Intoxikation, bei Obstruktion Ileus." },
      { x: 54, y: 36, rx: 10, ry: 12, name: "Lendenwirbelsäule", text: "Regelrecht." },
    ],
  },
  "leberabszess": {
    art: "ctbauch", normalbild: ["normal-ct-oberbauch"],
    ort: "CT Abdomen mit i.v. und oralem Kontrastmittel, axial. Schnitthöhe kraniale Leber.",
    normal: "Leberparenchym homogen kontrastiert.",
    marken: [
      { x: 25, y: 61, rx: 7, ry: 9, krank: true, name: "Hypodense Läsion im rechten Leberlappen", text: "Zentral ohne Enhancement, umgebend dezenter Dichtesaum („double target sign“ möglich)." },
      { x: 40, y: 28, rx: 20, ry: 11, name: "Leberparenchym", text: "Homogenes Enhancement." },
      { x: 69, y: 58, rx: 11, ry: 17, name: "Magen", text: "Hyperdens durch orales Kontrastmittel." },
      { x: 53.5, y: 64, rx: 4, ry: 5, name: "Aorta", text: "Normkalibrig." },
      { x: 79, y: 74, rx: 11, ry: 6, name: "Milz", text: "Homogen." },
    ],
  },
  "hufeisenniere": {
    art: "ctbauch", normalbild: ["normal-ct-nierenpol"],
    ort: "CT Abdomen mit i.v. und oralem Kontrastmittel, axial. Schnitthöhe kaudale Nierenpole.",
    normal: "Nieren getrennt, prävertebral kein Parenchym.",
    marken: [
      { x: 49, y: 34, rx: 9, ry: 6, krank: true, name: "Parenchymisthmus", text: "Fusion der unteren Pole ventral von Aorta und V. cava inferior, kaudal der A. mesenterica inferior." },
      { x: 33, y: 46, rx: 8, ry: 13, krank: true, name: "Rechter Nierenanteil", text: "Normales Enhancement, Malrotation mit ventralem Hilus." },
      { x: 61, y: 47, rx: 9, ry: 11, krank: true, name: "Linker Nierenanteil", text: "Kontinuierlich in den Isthmus übergehend." },
      { x: 49, y: 57, rx: 9, ry: 9, name: "Lendenwirbelkörper", text: "Regelrecht." },
    ],
  },
  "adpkd": {
    art: "ctbauch", normalbild: ["normal-ct-koronar"],
    ort: "CT Abdomen mit i.v. und oralem Kontrastmittel, koronar.",
    normal: "Nieren glatt konturiert, etwa 11 cm lang.",
    marken: [
      { x: 34, y: 39, rx: 12, ry: 17, krank: true, name: "Rechte Niere", text: "Nephromegalie, Parenchym durch multiple Zysten ersetzt." },
      { x: 72, y: 38, rx: 12, ry: 18, krank: true, name: "Linke Niere", text: "Bilateraler Befall, typisch für ADPKD." },
      { x: 77, y: 48, rx: 7, ry: 8, krank: true, name: "Einfache Zyste", text: "Hypodens, glatt begrenzt, kein Enhancement." },
      { x: 32, y: 12, rx: 11, ry: 8, name: "Leber", text: "Auf assoziierte Leberzysten achten." },
      { x: 52, y: 73, rx: 7, ry: 6, name: "Harnblase", text: "Noch ohne Kontrastmittelausscheidung." },
    ],
  },
  "colles-fraktur": {
    art: "knochen", normalbild: ["normal-handgelenk-pa","normal-handgelenk-seitlich"],
    ort: "Röntgen Handgelenk in zwei Ebenen, p.-a. und seitlich.",
    normal: "Radiuskortikalis durchgehend, Palmarinklination etwa 10 Grad.",
    marken: [
      { x: 29, y: 49, rx: 9, ry: 3, krank: true, name: "Distale Radiusfraktur", text: "Extraartikuläre metaphysäre Fraktur mit kortikaler Stufe." },
      { x: 75, y: 47, rx: 3.5, ry: 4.5, krank: true, name: "Dorsale Abkippung", text: "Extensionsfraktur, Verlust der Palmarinklination." },
      { x: 12.5, y: 43, rx: 4, ry: 3.5, krank: true, name: "Processus styloideus ulnae", text: "Häufig begleitende Abrissfraktur." },
      { x: 36, y: 36, rx: 3.5, ry: 5.5, name: "Os scaphoideum", text: "Intakt, stets mitbeurteilen." },
    ],
  },
  "hueftfraktur": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Röntgen Hüfte links a.-p.",
    normal: "Shenton-Ménard-Linie harmonisch.",
    marken: [
      { x: 62, y: 44, rx: 5.5, ry: 10, krank: true, name: "Schenkelhalsfraktur", text: "Unterbrochene Kortikalis, Schaft kranialisiert, Shenton-Ménard-Linie unterbrochen." },
      { x: 49, y: 46, rx: 8, ry: 11, name: "Femurkopf", text: "Im Acetabulum zentriert. Risiko der avaskulären Nekrose." },
      { x: 70, y: 42, rx: 6, ry: 6, name: "Trochanter major", text: "Intakt, Zug der Glutealmuskulatur." },
      { x: 66, y: 77, rx: 4.5, ry: 6, name: "Trochanter minor", text: "Vermehrt prominent bei Außenrotation." },
    ],
  },
  "schulterluxation": {
    art: "knochen", normalbild: ["normal-schulter"],
    ort: "Röntgen Schulter links in zwei Projektionen.",
    normal: "Humeruskopf im Glenoid zentriert.",
    marken: [
      { x: 30, y: 44, rx: 9, ry: 11, krank: true, name: "Humeruskopf", text: "Subkorakoidale Position, anteroinferiore Luxation." },
      { x: 81, y: 37, rx: 5, ry: 9, krank: true, name: "Leeres Glenoid", text: "Fehlende Artikulation in der zweiten Projektion." },
      { x: 70, y: 44, rx: 9, ry: 12, krank: true, name: "Humeruskopf in zweiter Projektion", text: "Außerhalb des Glenoids." },
      { x: 46, y: 19, rx: 6, ry: 3.5, name: "Akromion", text: "Intakt." },
      { x: 24, y: 11, rx: 12, ry: 3, name: "Klavikula", text: "Intakt." },
    ],
  },
  "enchondrom": {
    art: "knochen", normalbild: ["normal-knie-ap"],
    ort: "Röntgen Knie a.-p.",
    normal: "Spongiosa homogen, Kortikalis glatt.",
    marken: [
      { x: 48, y: 33, rx: 9, ry: 6, krank: true, name: "Intramedulläre Matrixverkalkung", text: "Ring- und bogenförmig („popcorn-like“), chondrale Matrix." },
      { x: 67, y: 28, rx: 4, ry: 11, name: "Kortikalis", text: "Kein endostales Scalloping, keine Destruktion. Spricht gegen ein Chondrosarkom." },
      { x: 50, y: 50, rx: 20, ry: 9, name: "Patella", text: "Projiziert auf das distale Femur." },
      { x: 45, y: 65.5, rx: 32, ry: 2.5, name: "Femorotibialgelenk", text: "Gelenkspalt symmetrisch." },
    ],
  },
  "osteoidosteom": {
    art: "knochen",
    ort: "CT Unterschenkel nativ, axial, Knochenfenster.",
    normal: "Kortikalis glatt, Markraum hypodens.",
    marken: [
      { x: 32, y: 43, rx: 3, ry: 3.5, krank: true, name: "Nidus", text: "Rundliche Hypodensität unter 15 mm, intrakortikal." },
      { x: 31, y: 46, rx: 6, ry: 8, krank: true, name: "Reaktive perifokale Sklerose", text: "Exzentrische Kortikalisverdickung." },
      { x: 56, y: 27, rx: 11, ry: 16, name: "Tibia", text: "Regelrecht." },
      { x: 50, y: 66, rx: 20, ry: 13, name: "Muskulatur", text: "Im Knochenfenster nicht differenzierbar." },
    ],
  },
  "epiphyseolysis": {
    art: "knochen",
    ort: "Röntgen Hüfte, axiale Projektion, Adoleszenter.",
    normal: "Klein-Linie schneidet die Femurkopfepiphyse.",
    marken: [
      { x: 25, y: 45, rx: 10, ry: 20, krank: true, name: "Femurkopfepiphyse", text: "Nach posterior und inferior abgerutscht." },
      { x: 40, y: 42, rx: 5, ry: 15, krank: true, name: "Epiphysenfuge", text: "Erweitert, Stufe zwischen Epiphyse und Metaphyse." },
      { x: 58, y: 48, rx: 9, ry: 14, name: "Collum femoris", text: "Relativ nach anterior und superior disloziert." },
    ],
  },
  "skaphoidfraktur": {
    art: "knochen", normalbild: ["normal-handgelenk-pa"],
    ort: "Röntgen Handgelenk p.-a.",
    normal: "Kortikalis des Os scaphoideum durchgehend.",
    marken: [
      { x: 42, y: 33, rx: 9, ry: 5, krank: true, name: "Skaphoidfraktur im mittleren Drittel", text: "Querverlaufende Frakturlinie." },
      { x: 44, y: 44, rx: 11, ry: 7, krank: true, name: "Proximales Fragment", text: "Retrograde Perfusion: Risiko für avaskuläre Nekrose und Pseudarthrose." },
      { x: 36, y: 25, rx: 9, ry: 7, name: "Distales Fragment", text: "Perfundiert." },
      { x: 72, y: 48, rx: 9, ry: 5, name: "Os lunatum", text: "Skapholunärer Abstand regelrecht." },
      { x: 45, y: 70, rx: 18, ry: 14, name: "Distaler Radius", text: "Intakt." },
    ],
  },
  "spondylolisthesis": {
    art: "knochen",
    ort: "Röntgen LWS seitlich.",
    normal: "Dorsale Wirbelkörperlinie harmonisch.",
    marken: [
      { x: 38, y: 63, rx: 12, ry: 6, krank: true, name: "Unterster Lendenwirbelkörper", text: "Ventralgleiten." },
      { x: 54, y: 62, rx: 6, ry: 4, krank: true, name: "Stufe der dorsalen Wirbelkörperlinie", text: "Einteilung nach Meyerding in Viertel der Deckplattenlänge." },
      { x: 60, y: 74, rx: 9, ry: 9, name: "Os sacrum", text: "Ortsständig." },
      { x: 36, y: 47, rx: 11, ry: 7, name: "Kranial angrenzender Wirbelkörper", text: "Regelrechte Höhe." },
    ],
  },
  "rachitis": {
    art: "knochen", normalbild: ["normal-handgelenk-kind"],
    ort: "Röntgen beide Hände dorsopalmar, Kleinkind.",
    normal: "Metaphysen scharf und glatt begrenzt.",
    marken: [
      { x: 17, y: 91, rx: 6, ry: 5, krank: true, name: "Distale Radiusmetaphyse", text: "Becherung, Auffaserung und Verbreiterung." },
      { x: 78, y: 91, rx: 6, ry: 5, krank: true, name: "Distale Radiusmetaphyse der Gegenseite", text: "Symmetrischer Befund, systemische Osteopathie." },
      { x: 14, y: 80, rx: 10, ry: 6, krank: true, name: "Verbreiterte Epiphysenfuge", text: "Unmineralisiertes Osteoid und Knorpel." },
      { x: 14, y: 72, rx: 5, ry: 4, name: "Karpale Ossifikationskerne", text: "Capitatum und Hamatum." },
    ],
  },
  "halsrippe": {
    art: "knochen", normalbild: ["normal-hws-ap"],
    ort: "Röntgen HWS a.-p. in invertierter Darstellung, Knochen dunkel.",
    normal: "HWK 7 nur mit kurzen Processus transversi.",
    marken: [
      { x: 31, y: 42, rx: 7, ry: 7, krank: true, name: "Halsrippe rechts", text: "Akzessorische Rippe an HWK 7. Risiko eines Thoracic-outlet-Syndroms." },
      { x: 75, y: 42, rx: 7, ry: 7, krank: true, name: "Halsrippe links", text: "Bilaterale Anlage." },
      { x: 32, y: 53, rx: 11, ry: 4, name: "Erste Rippe rechts", text: "Kaudal der Halsrippe." },
      { x: 51, y: 28, rx: 8, ry: 12, name: "Halswirbelkörper", text: "Regelrecht." },
    ],
  },
  "osteopetrose": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Beckenübersicht a.-p.",
    normal: "Kortikomedulläre Differenzierung erhalten.",
    marken: [
      { x: 75, y: 30, rx: 11, ry: 22, krank: true, name: "Os ilium links", text: "Diffuse Osteosklerose, aufgehobene kortikomedulläre Differenzierung." },
      { x: 49, y: 22, rx: 13, ry: 16, krank: true, name: "LWS und Os sacrum", text: "Diffuse Sklerose." },
      { x: 22, y: 84, rx: 8, ry: 13, krank: true, name: "Proximales Femur", text: "Markraum obliteriert, erhöhte Frakturneigung." },
      { x: 43, y: 82, rx: 5, ry: 8, name: "Foramen obturatum", text: "Regelrecht." },
    ],
  },
  "osteogenesis-imperfecta": {
    art: "knochen",
    ort: "Röntgen Unterarm und Ellenbogen links a.-p.",
    normal: "Lange Röhrenknochen achsgerecht.",
    marken: [
      { x: 66, y: 52, rx: 8, ry: 14, krank: true, name: "Radius und Ulna", text: "Grazil, deutliche Verbiegung, Osteopenie." },
      { x: 32, y: 69, rx: 17, ry: 9, krank: true, name: "Humerus", text: "Varusdeformität nach multiplen Frakturen." },
      { x: 46, y: 76, rx: 10, ry: 8, krank: true, name: "Ellenbogengelenk", text: "Bei Osteopenie nur unscharf abgrenzbar." },
      { x: 65, y: 14, rx: 11, ry: 11, name: "Handskelett", text: "Osteopenisch." },
    ],
  },
  "osteomyelitis": {
    art: "knochen", normalbild: ["normal-fuss-dp"],
    ort: "Röntgen Vorfuß dorsoplantar.",
    normal: "Kortikalis der Metatarsalia durchgehend.",
    marken: [
      { x: 58, y: 37, rx: 6, ry: 6, krank: true, name: "Caput metatarsalis II", text: "Osteolyse mit Kortikalisdestruktion." },
      { x: 45, y: 34, rx: 6, ry: 7, krank: true, name: "Caput metatarsalis III", text: "Ebenso destruiert. Röntgenologische Latenz zwei bis drei Wochen, früher sensitiv: MRT." },
      { x: 31, y: 36, rx: 6, ry: 4, krank: true, name: "Ossäres Fragment", text: "Unscharf begrenzt, Sequester möglich." },
      { x: 78, y: 37, rx: 10, ry: 7, name: "Caput metatarsalis I", text: "Kontur erhalten." },
      { x: 72, y: 52, rx: 7, ry: 9, name: "Schaft des Metatarsale I", text: "Kortikalis durchgehend." },
    ],
  },
  "riesenzelltumor": {
    art: "knochen", normalbild: ["normal-hand"],
    ort: "Röntgen Metakarpophalangealgelenk.",
    normal: "Caput metacarpalis mit homogener Spongiosa.",
    marken: [
      { x: 53, y: 52, rx: 15, ry: 11, krank: true, name: "Epimetaphysäre Osteolyse", text: "Expansiv, exzentrisch bis subchondral. Nach Fugenschluss typisch für den Riesenzelltumor." },
      { x: 67, y: 52, rx: 4, ry: 8, krank: true, name: "Kortikalis", text: "Ausgedünnt und ballonniert." },
      { x: 54, y: 41, rx: 15, ry: 2.5, name: "Metakarpophalangealgelenk", text: "Gelenkspalt erhalten." },
      { x: 54, y: 28, rx: 12, ry: 11, name: "Phalanx proximalis", text: "Unauffällig." },
    ],
  },
  "aneurysmatische-knochenzyste": {
    art: "knochen",
    ort: "A: Röntgen Knie seitlich. B bis E: MRT der proximalen Tibia, sagittal, koronar und axial.",
    normal: "Markraum homogen.",
    marken: [
      { x: 9, y: 67, rx: 4, ry: 9, krank: true, name: "Metaphysäre Osteolyse", text: "Expansiv, scharf begrenzt." },
      { x: 27, y: 21, rx: 5, ry: 11, krank: true, name: "Multiseptierte zystische Läsion", text: "T2w-hyperintens, Septierungen." },
      { x: 88, y: 68, rx: 8, ry: 15, krank: true, name: "Flüssigkeit-Flüssigkeit-Spiegel", text: "Sedimentation von Blutprodukten." },
      { x: 15.5, y: 46, rx: 2.5, ry: 6, name: "Patella", text: "Regelrecht." },
    ],
  },
  "ewing-sarkom": {
    art: "mrkoerper",
    ort: "MRT Becken, koronar, flüssigkeitssensitive Sequenz.",
    normal: "Os ilium seitengleich mit niedrigem Signal.",
    marken: [
      { x: 76, y: 44, rx: 11, ry: 18, krank: true, name: "Hyperintense Raumforderung Os ilium links", text: "Große extraossäre Weichteilkomponente." },
      { x: 20, y: 45, rx: 8, ry: 14, name: "Os ilium rechts mit Glutealmuskulatur", text: "Unauffällig." },
      { x: 54, y: 20, rx: 7, ry: 17, name: "Lendenwirbelsäule", text: "Disci intervertebrales hyperintens." },
    ],
  },
  "perthes": {
    art: "knochen", normalbild: ["normal-becken-kind"],
    ort: "Beckenübersicht a.-p., Kind, mit Gonadenschutz.",
    normal: "Femurkopfepiphyse rund und seitengleich.",
    marken: [
      { x: 78, y: 37, rx: 6, ry: 5, krank: true, name: "Femurkopfepiphyse links", text: "Fragmentiert, abgeflacht, höhengemindert. Fragmentationsstadium." },
      { x: 25, y: 36, rx: 5.5, ry: 5, name: "Femurkopfepiphyse rechts", text: "Regelrecht." },
      { x: 52, y: 86, rx: 11, ry: 14, name: "Gonadenschutz", text: "Bleidicht, kein Befund." },
    ],
  },
  "hueftkopfnekrose": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Röntgen Hüfte links a.-p.",
    normal: "Femurkopf sphärisch, homogene Spongiosa.",
    marken: [
      { x: 38, y: 27, rx: 13, ry: 4, krank: true, name: "Subchondrale Abflachung", text: "Verlust der Sphärizität in der Belastungszone, ARCO-Stadium III oder höher." },
      { x: 36, y: 35, rx: 14, ry: 9, krank: true, name: "Femurkopf", text: "Inhomogene Sklerose." },
      { x: 33, y: 22, rx: 14, ry: 4, name: "Hüftgelenkspalt", text: "Weitgehend erhalten, spricht gegen eine primäre Koxarthrose." },
      { x: 74, y: 52, rx: 10, ry: 10, name: "Trochanter major", text: "Unauffällig." },
    ],
  },
  "osgood-schlatter": {
    art: "knochen", normalbild: ["normal-knie-seitlich"],
    ort: "Röntgen Knie seitlich, ventral rechts, Adoleszenter.",
    normal: "Tuberositas tibiae glatt konturiert.",
    marken: [
      { x: 75, y: 74, rx: 5, ry: 5, krank: true, name: "Ossikel ventral der Tuberositas tibiae", text: "Traktionsbedingte Fragmentation." },
      { x: 71, y: 82, rx: 5, ry: 5, krank: true, name: "Tuberositas tibiae", text: "Irreguläre Apophyse." },
      { x: 84, y: 33, rx: 8, ry: 16, name: "Patella", text: "Regelrecht." },
      { x: 47, y: 42, rx: 24, ry: 13, name: "Femurkondylen", text: "Unauffällig." },
    ],
  },
  "skoliose": {
    art: "knochen",
    ort: "Röntgen Wirbelsäulenganzaufnahme, koronare Ebene.",
    normal: "Wirbelsäule lotrecht, keine Rotation.",
    marken: [
      { x: 53, y: 41, rx: 7, ry: 12, krank: true, name: "Thorakale Krümmung", text: "Laterale Deviation mit Wirbelkörperrotation." },
      { x: 38, y: 74, rx: 8, ry: 12, krank: true, name: "Lumbale Gegenkrümmung", text: "Cobb-Winkel zwischen den Neutralwirbeln bestimmen, ab 10 Grad Skoliose." },
      { x: 78, y: 92, rx: 14, ry: 7, name: "Crista iliaca", text: "Auf Beckenschiefstand und Risser-Zeichen achten." },
    ],
  },
  "gruenholzfraktur": {
    art: "knochen", normalbild: ["normal-handgelenk-kind"],
    ort: "Röntgen Unterarm a.-p. im Gips, Kind.",
    normal: "Beide Schäfte achsgerecht, Kortikalis durchgehend.",
    marken: [
      { x: 37, y: 57, rx: 7, ry: 5, krank: true, name: "Grünholzfraktur der Ulna", text: "Unterbrechung nur der konvexseitigen Kortikalis, konkavseitig intakter Periostschlauch." },
      { x: 67, y: 60, rx: 8, ry: 5, krank: true, name: "Grünholzfraktur des Radius", text: "Achsabweichung auf gleicher Höhe." },
      { x: 62, y: 28, rx: 9, ry: 4, name: "Distale Radiusepiphysenfuge", text: "Physiologisch offen." },
      { x: 42, y: 17, rx: 11, ry: 6, name: "Karpale Ossifikationskerne", text: "Altersentsprechend." },
    ],
  },
  "suprakondylaere-humerusfraktur": {
    art: "knochen", normalbild: ["normal-ellenbogen"],
    ort: "Röntgen Ellenbogen seitlich, Kind. Vergleichsbild von einem Erwachsenen.",
    normal: "Dorsales Fettpolster nicht sichtbar, ventrales höchstens schmal.",
    marken: [
      { x: 27, y: 41, rx: 3.5, ry: 8, krank: true, name: "Dorsales Fettpolsterzeichen", text: "Hämarthros, bei Trauma okkulte Fraktur bis zum Beweis des Gegenteils." },
      { x: 47, y: 41, rx: 4, ry: 7, krank: true, name: "Ventrales Fettpolster", text: "Segelförmig abgehoben, „sail sign“." },
      { x: 37, y: 48, rx: 8, ry: 7, krank: true, name: "Suprakondyläre Region", text: "Frakturlinie kaum abgrenzbar." },
      { x: 45, y: 57, rx: 5, ry: 5, name: "Capitulum humeri", text: "Rogers-Linie soll das mittlere Drittel schneiden." },
      { x: 43, y: 70, rx: 7, ry: 7, name: "Olekranon", text: "Intakt." },
    ],
  },
  "radiuskoepfchenfraktur": {
    art: "knochen", normalbild: ["normal-ellenbogen"],
    ort: "Röntgen Ellenbogen seitlich, Erwachsener.",
    normal: "Kein dorsales Fettpolster.",
    marken: [
      { x: 53, y: 44, rx: 7, ry: 8, krank: true, name: "Ventrales Fettpolster", text: "Segelförmig abgehoben." },
      { x: 79, y: 48, rx: 4, ry: 11, krank: true, name: "Dorsales Fettpolsterzeichen", text: "Gelenkerguss." },
      { x: 40, y: 60, rx: 5, ry: 8, krank: true, name: "Caput radii", text: "Häufigste okkulte Fraktur des Erwachsenen am Ellenbogen, Einteilung nach Mason." },
      { x: 60, y: 60, rx: 11, ry: 11, name: "Trochlea humeri", text: "Intakt." },
      { x: 69, y: 77, rx: 6, ry: 9, name: "Olekranon", text: "Intakt." },
    ],
  },
  "galeazzi-fraktur": {
    art: "knochen", normalbild: ["normal-unterarm","normal-handgelenk-seitlich"],
    ort: "Röntgen Unterarm mit Handgelenk in zwei Ebenen.",
    normal: "Distales Radioulnargelenk kongruent.",
    marken: [
      { x: 15, y: 50, rx: 5, ry: 6, krank: true, name: "Radiusschaftfraktur", text: "Schrägfraktur mit Achsabweichung." },
      { x: 13.5, y: 28, rx: 4, ry: 6, krank: true, name: "Caput ulnae", text: "Luxation im distalen Radioulnargelenk." },
      { x: 90, y: 57, rx: 6, ry: 7, krank: true, name: "Radiusschaftfraktur in zweiter Ebene", text: "Dislokation ad latus und ad longitudinem." },
      { x: 28, y: 23, rx: 8, ry: 6, name: "Carpus", text: "Artikuliert mit dem distalen Radiusfragment." },
    ],
  },
  "bennett-fraktur": {
    art: "knochen", normalbild: ["normal-daumen"],
    ort: "Röntgen Daumenstrahl.",
    normal: "Karpometakarpalgelenk I kongruent.",
    marken: [
      { x: 49, y: 74, rx: 5, ry: 6, krank: true, name: "Ulnopalmares Basisfragment", text: "Durch das Lig. trapeziometacarpale ortsständig fixiert." },
      { x: 68, y: 79, rx: 10, ry: 6, krank: true, name: "Basis metacarpalis I", text: "Radial und proximal subluxiert durch den M. abductor pollicis longus." },
      { x: 49, y: 87, rx: 10, ry: 6, name: "Os trapezium", text: "Intakt." },
      { x: 68, y: 45, rx: 9, ry: 13, name: "Schaft des Metakarpale I", text: "Intakt." },
    ],
  },
  "boxerfraktur": {
    art: "knochen", normalbild: ["normal-hand"],
    ort: "Röntgen Hand rechts dorsopalmar.",
    normal: "Caput und Schaft des Metakarpale V achsgerecht.",
    marken: [
      { x: 80, y: 61, rx: 5, ry: 4, krank: true, name: "Subkapitale Fraktur Metakarpale V", text: "Achsknick." },
      { x: 76, y: 55, rx: 6, ry: 4, krank: true, name: "Caput metacarpalis V", text: "Palmar abgekippt." },
      { x: 71, y: 63, rx: 4, ry: 9, name: "Metakarpale IV", text: "Achsgerecht." },
      { x: 29, y: 64, rx: 9, ry: 9, name: "Metakarpale I", text: "Unauffällig." },
    ],
  },
  "perilunaere-luxation": {
    art: "knochen",
    ort: "CT Handgelenk nativ, drei sagittale Rekonstruktionen, Knochenfenster.",
    normal: "Radius, Lunatum und Kapitatum kolinear.",
    marken: [
      { x: 11.5, y: 42, rx: 5, ry: 6, name: "Os lunatum", text: "Artikuliert regelrecht mit dem Radius." },
      { x: 20.5, y: 33, rx: 5, ry: 11, krank: true, name: "Os capitatum", text: "Nach dorsal luxiert, Verlust der Kolinearität." },
      { x: 80.5, y: 39, rx: 6, ry: 9, krank: true, name: "Os scaphoideum", text: "Fraktur, transskaphoidale perilunäre Luxationsfraktur." },
      { x: 13, y: 62, rx: 6, ry: 12, name: "Distaler Radius", text: "Intakt." },
    ],
  },
  "klavikulafraktur": {
    art: "knochen", normalbild: ["normal-klavikula"],
    ort: "Röntgen Klavikula links a.-p.",
    normal: "Kortikalis durchgehend, S-förmiger Verlauf.",
    marken: [
      { x: 49, y: 16, rx: 7, ry: 6, krank: true, name: "Mediales Fragment", text: "Kranial disloziert durch den M. sternocleidomastoideus." },
      { x: 57, y: 31, rx: 7, ry: 5, krank: true, name: "Laterales Fragment", text: "Kaudal disloziert durch das Armgewicht." },
      { x: 27, y: 55, rx: 11, ry: 18, name: "Linke Lunge", text: "Pneumothorax ausschließen." },
      { x: 88, y: 50, rx: 8, ry: 12, name: "Glenohumeralgelenk", text: "Kongruent." },
    ],
  },
  "hangman-fraktur": {
    art: "knochen",
    ort: "CT HWS nativ, Knochenfenster. a sagittal, b axial auf Höhe C2.",
    normal: "Wirbelbogen von C2 geschlossen, C2/C3 ohne Versatz.",
    marken: [
      { x: 64, y: 27, rx: 5, ry: 5, krank: true, name: "Pedikelfraktur C2 rechts", text: "Pfeil in b." },
      { x: 78, y: 25, rx: 5, ry: 5, krank: true, name: "Pedikelfraktur C2 links", text: "Bilateral: traumatische Spondylolyse des Axis." },
      { x: 22, y: 47, rx: 5, ry: 6, krank: true, name: "Anterolisthesis C2 auf C3", text: "Einteilung nach Effendi und Levine." },
      { x: 70, y: 45, rx: 14, ry: 16, name: "Spinalkanal", text: "Nicht eingeengt, Dekompression durch die Frakturen." },
      { x: 90, y: 30, rx: 5, ry: 7, name: "Foramen transversarium", text: "A. vertebralis: Dissektion ausschließen." },
    ],
  },
  "jefferson-fraktur": {
    art: "knochen",
    ort: "CT HWS nativ, zwei axiale Schichten auf Höhe C1, Knochenfenster.",
    normal: "Atlasring geschlossen.",
    marken: [
      { x: 15.5, y: 53, rx: 5, ry: 5, krank: true, name: "Fraktur des Arcus posterior rechts", text: "Kortikale Unterbrechung." },
      { x: 34, y: 54, rx: 5, ry: 5, krank: true, name: "Fraktur des Arcus posterior links", text: "Bilateral." },
      { x: 70, y: 33, rx: 4, ry: 5, krank: true, name: "Fraktur des Arcus anterior", text: "Berstungsfraktur durch axiale Kompression." },
      { x: 24, y: 39, rx: 3, ry: 5, name: "Dens axis", text: "Intakt, atlantodentale Distanz beachten." },
      { x: 15.5, y: 44, rx: 4, ry: 7, name: "Massa lateralis rechts", text: "Nicht wesentlich disloziert." },
    ],
  },
  "wirbelkoerperfraktur": {
    art: "knochen",
    ort: "Röntgen LWS seitlich, ventral rechts.",
    normal: "Wirbelkörperhöhen einheitlich.",
    marken: [
      { x: 49, y: 44, rx: 11, ry: 5.5, krank: true, name: "Kompressionsfraktur LWK 4", text: "Höhenminderung." },
      { x: 48, y: 40, rx: 9, ry: 2, krank: true, name: "Deckplattenimpression", text: "Hinterkantenbeteiligung im CT prüfen." },
      { x: 46, y: 28, rx: 11, ry: 7, name: "LWK 3", text: "Regelrechte Höhe." },
      { x: 46, y: 13, rx: 11, ry: 6, name: "LWK 2", text: "Regelrechte Höhe." },
    ],
  },
  "pertrochantaere-fraktur": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Röntgen Hüfte links a.-p.",
    normal: "Trochanterregion mit durchgehender Kortikalis.",
    marken: [
      { x: 60, y: 43, rx: 10, ry: 6, krank: true, name: "Pertrochantäre Mehrfragmentfraktur", text: "Extrakapsulär, Frakturlinien zwischen den Trochanteren." },
      { x: 55, y: 54, rx: 5, ry: 9, krank: true, name: "Trochanter minor", text: "Dislozierte Avulsion durch den M. iliopsoas, Instabilitätskriterium." },
      { x: 73, y: 36, rx: 6, ry: 9, krank: true, name: "Trochanter major", text: "Mitfrakturiert." },
      { x: 47, y: 30, rx: 8, ry: 8, name: "Femurkopf", text: "Perfusion erhalten bei extrakapsulärer Fraktur." },
      { x: 67, y: 78, rx: 7, ry: 14, name: "Femurschaft", text: "Kranialisiert, Außenrotation." },
    ],
  },
  "patellafraktur": {
    art: "knochen", normalbild: ["normal-knie-ap","normal-patella"],
    ort: "Röntgen Knie a.-p. und Patella tangential.",
    normal: "Patella mit durchgehender Kortikalis.",
    marken: [
      { x: 61, y: 28, rx: 2.5, ry: 7, krank: true, name: "Vertikale Patellafraktur", text: "Nur tangential sicher abgrenzbar." },
      { x: 56.5, y: 30, rx: 4, ry: 6, krank: true, name: "Laterales Fragment", text: "Nicht korticalisierter Rand: frische Fraktur. DD Patella bipartita, superolateral und korticalisiert." },
      { x: 73, y: 28, rx: 9, ry: 8, name: "Hauptfragment", text: "Zentriert in der Trochlea." },
      { x: 22, y: 25, rx: 12, ry: 9, name: "Patella a.-p.", text: "Frakturlinie überlagert." },
    ],
  },
  "weber-b-fraktur": {
    art: "knochen", normalbild: ["normal-osg-ap"],
    ort: "Röntgen oberes Sprunggelenk rechts a.-p.",
    normal: "Fibulakortikalis durchgehend, Malleolengabel kongruent.",
    marken: [
      { x: 26, y: 41, rx: 8, ry: 8, krank: true, name: "Distale Fibulafraktur auf Höhe der Syndesmose", text: "Schrägfraktur, Weber B." },
      { x: 34, y: 43, rx: 4, ry: 7, name: "Syndesmosis tibiofibularis", text: "Verletzung bei Weber B möglich." },
      { x: 77, y: 50, rx: 6, ry: 6, name: "Malleolus medialis", text: "Intakt." },
      { x: 51, y: 48.5, rx: 17, ry: 2.5, name: "Tibiotalargelenk", text: "Kongruent, kein medialer Clear Space." },
    ],
  },
  "calcaneusfraktur": {
    art: "knochen", normalbild: ["normal-osg-seitlich"],
    ort: "Röntgen Rückfuß seitlich, Ferse links.",
    normal: "Tuber calcanei intakt.",
    marken: [
      { x: 27, y: 38, rx: 12, ry: 3.5, krank: true, name: "Frakturspalt im Tuber calcanei", text: "Klaffend, Entenschnabelfraktur." },
      { x: 27, y: 29, rx: 12, ry: 7, krank: true, name: "Kraniales Fragment", text: "Durch die Achillessehne nach kranial disloziert. Hautnekrose droht, dringliche Reposition." },
      { x: 37, y: 52, rx: 12, ry: 10, name: "Corpus calcanei", text: "Intakt." },
      { x: 63, y: 32, rx: 13, ry: 9, name: "Talus", text: "Intakt." },
    ],
  },
  "lisfranc-verletzung": {
    art: "knochen", normalbild: ["normal-fuss-dp"],
    ort: "Röntgen Fuß links dorsoplantar.",
    normal: "Mediale Kante des Metatarsale II bündig mit dem Os cuneiforme intermedium.",
    marken: [
      { x: 61, y: 60, rx: 4, ry: 6, krank: true, name: "Diastase zwischen Metatarsale I und II", text: "Ruptur des Lisfranc-Bandes." },
      { x: 54, y: 60, rx: 4.5, ry: 5, krank: true, name: "Basis metatarsalis II", text: "Nach lateral subluxiert." },
      { x: 72, y: 47, rx: 6, ry: 12, name: "Metatarsale I", text: "Regelrechte Stellung." },
      { x: 73, y: 66, rx: 6, ry: 5, name: "Os cuneiforme mediale", text: "Intakt." },
    ],
  },
  "bleilinien": {
    art: "knochen", normalbild: ["normal-knie-kind"],
    ort: "Röntgen Knie a.-p., Kind.",
    normal: "Präparatorische Verkalkungszone zart.",
    marken: [
      { x: 52, y: 32, rx: 32, ry: 4, krank: true, name: "Metaphysäres Verdichtungsband am Femur", text: "Gestörte Resorption der verkalkten Knorpelmatrix." },
      { x: 49, y: 62, rx: 25, ry: 3.5, krank: true, name: "Verdichtungsband an der Tibia", text: "Ebenso." },
      { x: 20, y: 70, rx: 9, ry: 3, krank: true, name: "Verdichtungsband an der Fibula", text: "Spezifischster Lokalisationsort." },
      { x: 52, y: 43, rx: 30, ry: 7, name: "Femurepiphyse", text: "Unauffällig." },
    ],
  },
  "skorbut-roentgen": {
    art: "knochen", normalbild: ["normal-knie-kind"],
    ort: "Röntgen Knie a.-p., Kind.",
    normal: "Keine metaphysäre Verdichtung.",
    marken: [
      { x: 50, y: 35, rx: 22, ry: 4, krank: true, name: "Fraenkel-Linie", text: "Verdichtete präparatorische Verkalkungszone." },
      { x: 32, y: 29, rx: 6, ry: 4, krank: true, name: "Pelkan-Sporn", text: "Metaphysäre Randausziehung." },
      { x: 53, y: 55, rx: 23, ry: 6, krank: true, name: "Wimberger-Ring", text: "Sklerosierter Rand um die osteopenische Epiphyse." },
      { x: 48, y: 80, rx: 9, ry: 12, name: "Tibiaschaft", text: "Osteopenie, ausgedünnte Kortikalis." },
    ],
  },
  "maisonneuve": {
    art: "knochen", normalbild: ["normal-knie-seitlich"],
    ort: "Röntgen Knie mit proximalem Unterschenkel seitlich.",
    normal: "Fibula achsgerecht, Kortikalis durchgehend.",
    marken: [
      { x: 61, y: 71, rx: 5, ry: 7, krank: true, name: "Proximale Fibulafraktur", text: "Spiralförmig. Ruptur von Syndesmose und Membrana interossea, Sprunggelenk mituntersuchen." },
      { x: 55, y: 54, rx: 4, ry: 5, name: "Caput fibulae", text: "Nähe zum N. fibularis communis." },
      { x: 43, y: 65, rx: 11, ry: 12, name: "Tibia", text: "Intakt." },
      { x: 13, y: 34, rx: 5, ry: 8, name: "Patella", text: "Unauffällig." },
    ],
  },
  "segond": {
    art: "knochen", normalbild: ["normal-knie-ap"],
    ort: "Röntgen Knie a.-p., Fibula rechts im Bild, also lateral rechts.",
    normal: "Kein ossäres Fragment lateral des Tibiaplateaus.",
    marken: [
      { x: 86, y: 61, rx: 5, ry: 10, krank: true, name: "Segond-Fragment", text: "Avulsion der anterolateralen Kapsel. Hohe Assoziation mit einer Ruptur des vorderen Kreuzbands." },
      { x: 79, y: 80, rx: 7, ry: 7, name: "Caput fibulae", text: "Intakt." },
      { x: 65, y: 52, rx: 14, ry: 4, name: "Laterales Tibiaplateau", text: "Keine Impression." },
      { x: 28, y: 53, rx: 16, ry: 4, name: "Mediales Tibiaplateau", text: "Intakt." },
    ],
  },
  "kienboeck": {
    art: "knochen", normalbild: ["normal-handgelenk-pa"],
    ort: "Röntgen Handgelenk links p.-a.",
    normal: "Lunatum isodens zu den übrigen Karpalia.",
    marken: [
      { x: 49, y: 56, rx: 9, ry: 7, krank: true, name: "Os lunatum", text: "Sklerose und Formveränderung, avaskuläre Nekrose. Stadien nach Lichtman." },
      { x: 33, y: 70, rx: 7, ry: 8, name: "Distale Ulna", text: "Ulnavarianz prüfen: Ulna-Minus erhöht die Belastung des Lunatums." },
      { x: 64, y: 50, rx: 6, ry: 10, name: "Os scaphoideum", text: "Regelrechte Dichte." },
      { x: 54, y: 37, rx: 6, ry: 12, name: "Os capitatum", text: "Regelrechte Dichte." },
    ],
  },
  "jones-fraktur": {
    art: "knochen", normalbild: ["normal-fuss-schraeg"],
    ort: "Röntgen Fuß, Schrägaufnahme.",
    normal: "Basis metatarsalis V mit durchgehender Kortikalis.",
    marken: [
      { x: 87, y: 72.5, rx: 5, ry: 3, krank: true, name: "Frakturspalt der Basis metatarsalis V", text: "Quer zur Schaftachse. Eine Apophysenfuge verliefe längs." },
      { x: 86.5, y: 77.5, rx: 5, ry: 4, krank: true, name: "Proximales Fragment", text: "Zone 1 nach Lawrence und Botte: Avulsion der Tuberositas. Zone 2: Jones-Fraktur mit erhöhtem Pseudarthroserisiko. Der Spalt liegt hier weit proximal, im Übergang zu Zone 1." },
      { x: 66, y: 78, rx: 11, ry: 13, name: "Os cuboideum", text: "Intakt." },
      { x: 71, y: 42, rx: 5, ry: 12, name: "Metatarsale IV", text: "Intakt." },
    ],
  },
  "smith-fraktur": {
    art: "knochen", normalbild: ["normal-handgelenk-pa","normal-handgelenk-seitlich"],
    ort: "Röntgen Handgelenk links, seitlich und p.-a.",
    normal: "Palmarinklination etwa 10 Grad.",
    marken: [
      { x: 23, y: 53, rx: 7, ry: 6, krank: true, name: "Distale Radiusfraktur seitlich", text: "Palmare Dislokation, Flexionsfraktur." },
      { x: 74, y: 51, rx: 7, ry: 6, krank: true, name: "Distale Radiusfraktur p.-a.", text: "Kortikale Unterbrechung." },
      { x: 62, y: 41, rx: 2.5, ry: 3, krank: true, name: "Processus styloideus ulnae", text: "Avulsionsfragment." },
      { x: 74, y: 34, rx: 9, ry: 7, name: "Carpus", text: "Folgt dem distalen Fragment." },
    ],
  },
  "barton-fraktur": {
    art: "knochen",
    ort: "CT Handgelenk rechts, 3D-Rekonstruktion, Ansicht von palmar.",
    normal: "Radiuskarpale Gelenkfläche glatt.",
    marken: [
      { x: 51, y: 63, rx: 8, ry: 7, krank: true, name: "Palmares Kantenfragment des Radius", text: "Intraartikuläre Scherfraktur." },
      { x: 59, y: 59, rx: 6, ry: 7, krank: true, name: "Radialer Carpus", text: "Mit dem Fragment nach palmar subluxiert." },
      { x: 36, y: 63, rx: 5, ry: 8, name: "Distale Ulna", text: "Intakt." },
      { x: 61, y: 82, rx: 6, ry: 12, name: "Radiusschaft", text: "Dorsale Kortikalis in Kontinuität, Abgrenzung zur Smith-Fraktur." },
    ],
  },
  "osg-arthrose": {
    art: "knochen", normalbild: ["normal-osg-seitlich"],
    ort: "Röntgen oberes Sprunggelenk rechts seitlich.",
    normal: "Tibiotalarer Gelenkspalt gleichmäßig.",
    marken: [
      { x: 60, y: 62, rx: 13, ry: 3.5, krank: true, name: "Tibiotalargelenk", text: "Hochgradige Gelenkspaltverschmälerung." },
      { x: 45, y: 66, rx: 4, ry: 5, krank: true, name: "Ventraler Osteophyt", text: "Randständig an Tibia und Talus." },
      { x: 60, y: 67, rx: 11, ry: 4, krank: true, name: "Subchondrale Sklerose des Talus", text: "Dichteanhebung." },
      { x: 77, y: 88, rx: 16, ry: 9, name: "Kalkaneus", text: "Unauffällig." },
    ],
  },
  "symphysensprengung": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Beckenübersicht a.-p.",
    normal: "Symphysenspalt beim Erwachsenen bis etwa 5 mm.",
    marken: [
      { x: 49, y: 88, rx: 6, ry: 9, krank: true, name: "Symphysendiastase", text: "Vordere Beckenringverletzung. Über 25 mm: Verdacht auf Beteiligung des hinteren Beckenrings." },
      { x: 32, y: 25, rx: 5, ry: 12, name: "Iliosakralgelenk rechts", text: "Auf Diastase prüfen." },
      { x: 72, y: 27, rx: 5, ry: 12, name: "Iliosakralgelenk links", text: "Seitenvergleich." },
      { x: 38, y: 87, rx: 7, ry: 7, name: "Os pubis rechts", text: "Keine Fraktur." },
    ],
  },
  "blowout-fraktur": {
    art: "knochen", normalbild: ["normal-ct-orbita"],
    ort: "CT Mittelgesicht nativ, koronar, Knochenfenster.",
    normal: "Orbitaboden als durchgehende Knochenlamelle, Sinus maxillaris lufthaltig.",
    marken: [
      { x: 69, y: 54, rx: 7, ry: 5, krank: true, name: "Orbitabodenfraktur links", text: "Defekt der kaudalen Orbitawand." },
      { x: 69, y: 70, rx: 7, ry: 14, krank: true, name: "Sinus maxillaris links", text: "Verschattet: Hämatosinus und prolabiertes Orbitafett. Inkarzeration des M. rectus inferior prüfen." },
      { x: 30, y: 52, rx: 9, ry: 5, name: "Orbitaboden rechts", text: "Intakt." },
      { x: 31, y: 68, rx: 7, ry: 14, name: "Sinus maxillaris rechts", text: "Lufthaltig." },
    ],
  },
  "acg-sprengung": {
    art: "knochen", normalbild: ["normal-klavikula"],
    ort: "Röntgen Schulter rechts a.-p., invertierte Darstellung.",
    normal: "Unterkanten von Klavikula und Akromion auf gleicher Höhe.",
    marken: [
      { x: 33, y: 27, rx: 6, ry: 4, krank: true, name: "Laterales Klavikulaende", text: "Kranialisiert, Ruptur der akromioklavikulären und korakoklavikulären Bänder. Einteilung nach Rockwood." },
      { x: 21, y: 35, rx: 6, ry: 4, name: "Akromion", text: "Mit dem Schultergürtel nach kaudal gesunken." },
      { x: 23, y: 50, rx: 12, ry: 10, name: "Humeruskopf", text: "Zentriert." },
    ],
  },
  "kalkschulter": {
    art: "knochen", normalbild: ["normal-schulter"],
    ort: "Röntgen Schulter rechts a.-p.",
    normal: "Subakromialraum frei.",
    marken: [
      { x: 30, y: 23.5, rx: 6, ry: 3.5, krank: true, name: "Verkalkung in Projektion auf die Supraspinatussehne", text: "Homogen, ansatznah, Tendinosis calcarea." },
      { x: 42, y: 17, rx: 10, ry: 4.5, name: "Akromion", text: "Regelrecht." },
      { x: 36, y: 37, rx: 18, ry: 10, name: "Humeruskopf", text: "Unauffällig." },
      { x: 57, y: 38, rx: 4, ry: 10, name: "Glenohumeralgelenk", text: "Gelenkspalt erhalten." },
    ],
  },
  "hill-sachs": {
    art: "knochen", normalbild: ["normal-schulter"],
    ort: "Röntgen Schulter a.-p. nach Reposition.",
    normal: "Humeruskopf posterolateral sphärisch.",
    marken: [
      { x: 18, y: 38, rx: 6, ry: 4, krank: true, name: "Hill-Sachs-Delle", text: "Posterolaterale Impressionsfraktur nach anteriorer Luxation." },
      { x: 57, y: 42, rx: 5, ry: 11, name: "Glenoid", text: "Anteroinferioren Rand auf Bankart-Läsion prüfen." },
      { x: 33, y: 43, rx: 14, ry: 11, name: "Humeruskopf", text: "Reponiert, zentriert." },
    ],
  },
  "le-fort": {
    art: "knochen",
    ort: "CT Mittelgesicht, 3D-Rekonstruktion, Ansicht von frontal.",
    normal: "Maxilla mit Mittelgesicht und Schädelbasis in Kontinuität.",
    marken: [
      { x: 30, y: 70, rx: 14, ry: 3.5, krank: true, name: "Horizontale Maxillafraktur rechts", text: "Oberhalb der Zahnwurzeln." },
      { x: 73, y: 70, rx: 13, ry: 4, krank: true, name: "Horizontale Maxillafraktur links", text: "Symmetrisch." },
      { x: 52, y: 73, rx: 8, ry: 3, krank: true, name: "Frakturverlauf durch die Apertura piriformis", text: "Le Fort I: Dissoziation von Alveolarfortsatz und Gaumen." },
      { x: 26, y: 45, rx: 15, ry: 15, name: "Orbita rechts", text: "Intakt. Beteiligt bei Le Fort II und III." },
    ],
  },
  "nasenbeinfraktur": {
    art: "knochen",
    ort: "Röntgen Os nasale seitlich.",
    normal: "Os nasale glatt konturiert. Sulcus nasociliaris verläuft längs.",
    marken: [
      { x: 64, y: 22, rx: 4, ry: 7, krank: true, name: "Quere Nasenbeinfraktur", text: "Kortikale Stufe." },
      { x: 80, y: 15, rx: 8, ry: 7, name: "Radix nasi", text: "Intakt." },
      { x: 25, y: 60, rx: 18, ry: 9, name: "Knorpeliges Nasenskelett", text: "Röntgenologisch nicht beurteilbar. Septumhämatom klinisch ausschließen." },
    ],
  },
  "unterkieferfraktur": {
    art: "knochen",
    ort: "CT Gesichtsschädel, 3D-Rekonstruktion, schräg frontal.",
    normal: "Mandibula in Kontinuität.",
    marken: [
      { x: 24, y: 64, rx: 9, ry: 8, krank: true, name: "Fraktur des Angulus mandibulae rechts", text: "Disloziert." },
      { x: 63, y: 80, rx: 5, ry: 7, krank: true, name: "Paramediane Mandibulafraktur kontralateral", text: "Bifokale Fraktur bei ringähnlicher Biomechanik." },
      { x: 43, y: 85, rx: 3, ry: 2.5, name: "Foramen mentale rechts", text: "Austritt des N. mentalis, Hypästhesie prüfen." },
    ],
  },
  "nof": {
    art: "knochen", normalbild: ["normal-osg-ap"],
    ort: "Röntgen distaler Unterschenkel und oberes Sprunggelenk a.-p.",
    normal: "Metaphysäre Spongiosa homogen.",
    marken: [
      { x: 64, y: 32, rx: 11, ry: 16, krank: true, name: "Exzentrische metaphysäre Osteolyse der Tibia", text: "Traubenförmig, Sklerosesaum (Lodwick IA), kortikal basiert. Leave-me-alone-Läsion." },
      { x: 52, y: 62, rx: 17, ry: 3, name: "Tibiotalargelenk", text: "Regelrecht." },
      { x: 84, y: 40, rx: 5, ry: 15, name: "Fibula", text: "Unauffällig." },
    ],
  },
  "tibiakopffraktur": {
    art: "knochen", normalbild: ["normal-knie-ap"],
    ort: "Röntgen Knie a.-p., Fibula links im Bild, also lateral links.",
    normal: "Tibiaplateaus auf gleichem Niveau.",
    marken: [
      { x: 28, y: 57, rx: 13, ry: 6, krank: true, name: "Laterales Tibiaplateau", text: "Impressions- und Spaltfraktur." },
      { x: 26, y: 68, rx: 6, ry: 6, krank: true, name: "Metaphysäre Frakturlinien", text: "Einteilung nach Schatzker. Kompartmentsyndrom beachten." },
      { x: 73, y: 53, rx: 12, ry: 4, name: "Mediales Tibiaplateau", text: "Intakt." },
      { x: 57, y: 32, rx: 27, ry: 16, name: "Distales Femur", text: "Intakt." },
    ],
  },
  "lipohaemarthros": {
    art: "knochen", normalbild: ["normal-knie-seitlich"],
    ort: "Röntgen Knie seitlich im Liegen, horizontaler Strahlengang (X-TABLE), ventral oben.",
    normal: "Recessus suprapatellaris kollabiert.",
    marken: [
      { x: 77, y: 29, rx: 13, ry: 3, krank: true, name: "Fett-Flüssigkeits-Spiegel", text: "Im Recessus suprapatellaris. Beweist eine intraartikuläre Fraktur." },
      { x: 76, y: 24, rx: 11, ry: 3, krank: true, name: "Fettschicht", text: "Hypodens, ventral aufschwimmend." },
      { x: 59, y: 18, rx: 9, ry: 7, name: "Patella", text: "Intakt." },
      { x: 52, y: 50, rx: 11, ry: 20, name: "Femurkondylen", text: "Okkulte Fraktur im CT suchen." },
    ],
  },
  "pilon-fraktur": {
    art: "knochen", normalbild: ["normal-osg-ap","normal-osg-seitlich"],
    ort: "Röntgen distaler Unterschenkel in drei Projektionen.",
    normal: "Distale tibiale Gelenkfläche glatt.",
    marken: [
      { x: 21, y: 48, rx: 7, ry: 20, krank: true, name: "Distale Tibia", text: "Metaphysäre Trümmerfraktur mit Gelenkbeteiligung, axiales Stauchungstrauma." },
      { x: 6, y: 43, rx: 4, ry: 8, krank: true, name: "Distale Fibula", text: "Mitfrakturiert." },
      { x: 54, y: 45, rx: 10, ry: 13, krank: true, name: "Seitliche Projektion", text: "Intraartikuläre Ausdehnung." },
      { x: 92, y: 38, rx: 5, ry: 16, krank: true, name: "Dritte Projektion", text: "Diaphysär auslaufendes Fragment." },
      { x: 18, y: 83, rx: 12, ry: 10, name: "Talus", text: "Intakt." },
    ],
  },
  "ameloblastom-ct": {
    art: "knochen",
    ort: "CT Mandibula nativ, axial.",
    normal: "Rami mandibulae symmetrisch, Kortikalis kräftig.",
    marken: [
      { x: 77, y: 39, rx: 13, ry: 12, krank: true, name: "Expansive Osteolyse des Ramus mandibulae links", text: "Multilokulär, weichteildichte und zystische Anteile." },
      { x: 86, y: 39, rx: 3, ry: 10, krank: true, name: "Kortikalis", text: "Ausgedünnt und nach bukkal vorgewölbt." },
      { x: 24, y: 43, rx: 8, ry: 14, name: "Ramus mandibulae rechts", text: "Unauffällig." },
      { x: 48, y: 53, rx: 8, ry: 5, name: "Oropharynx", text: "Lufthaltig, mittelständig." },
      { x: 49, y: 67, rx: 13, ry: 8, name: "Halswirbel", text: "Regelrecht." },
    ],
  },
  "keratozyste-opg": {
    art: "knochen", normalbild: ["normal-opg"],
    ort: "Orthopantomogramm.",
    normal: "Ramus mandibulae mit homogener Spongiosa.",
    marken: [
      { x: 20, y: 62, rx: 6, ry: 17, krank: true, name: "Unilokuläre Osteolyse im Ramus und Angulus mandibulae rechts", text: "Scharf begrenzt mit Sklerosesaum, longitudinales Wachstum bei geringer Expansion." },
      { x: 85, y: 55, rx: 7, ry: 18, name: "Ramus mandibulae links", text: "Unauffällig." },
      { x: 48, y: 60, rx: 20, ry: 13, name: "Unterkieferzahnreihe", text: "Regelrecht." },
    ],
  },
  "hueftdysplasie": {
    art: "knochen", normalbild: ["normal-becken"],
    ort: "Beckenübersicht a.-p.",
    normal: "Femurkopf zentriert, Centrum-Ecken-Winkel über 25 Grad.",
    marken: [
      { x: 73, y: 68, rx: 5, ry: 6, krank: true, name: "Acetabulum links", text: "Dysplastisch, leer." },
      { x: 88, y: 49, rx: 6, ry: 7, krank: true, name: "Femurkopf links", text: "Hohe Luxation mit Neoacetabulum am Os ilium." },
      { x: 22, y: 52, rx: 7, ry: 9, name: "Hüftgelenk rechts", text: "Femurkopf zentriert." },
      { x: 49, y: 41, rx: 7, ry: 10, name: "Grobschollige Verkalkung im kleinen Becken", text: "Nebenbefund, am ehesten verkalkter Uterus myomatosus." },
    ],
  },
  "epiduralhaematom": {
    art: "ctkopf", normalbild: ["normal-ct-kopf"],
    ort: "CT Schädel nativ, axial und koronar, unten rechts Knochenfenster.",
    normal: "Keine extraaxiale Hyperdensität.",
    marken: [
      { x: 11, y: 57, rx: 4.5, ry: 17, krank: true, name: "Epidurales Hämatom rechts temporoparietal", text: "Hyperdense, bikonvexe extraaxiale Formation, durch die Suturen begrenzt." },
      { x: 60, y: 21, rx: 5, ry: 15, krank: true, name: "Koronare Rekonstruktion", text: "Bestätigt die extraaxiale Lage." },
      { x: 4.5, y: 46, rx: 3.5, ry: 13, krank: true, name: "Galeahämatom", text: "Extrakranielle Weichteilschwellung, Coup-Seite." },
      { x: 49, y: 50, rx: 2.5, ry: 15, name: "Kalotte links", text: "Intakt." },
    ],
  },
  "subduralhaematom": {
    art: "ctkopf", normalbild: ["normal-ct-kopf"],
    ort: "CT Schädel nativ, axial. Schnitthöhe Seitenventrikel.",
    normal: "Keine Mittellinienverlagerung, Seitenventrikel symmetrisch.",
    marken: [
      { x: 77, y: 37, rx: 9, ry: 17, krank: true, name: "Akutes Subduralhämatom links", text: "Hyperdense, sichelförmige extraaxiale Formation, überschreitet die Suturen." },
      { x: 78, y: 66, rx: 4, ry: 12, krank: true, name: "Okzipitale Ausdehnung", text: "Folgt der Hemisphärenkonvexität." },
      { x: 42, y: 60, rx: 7, ry: 14, krank: true, name: "Mittellinienverlagerung nach rechts", text: "Subfalxiale Herniation. Ab 5 mm operationsrelevant." },
      { x: 65, y: 31, rx: 3.5, ry: 8, krank: true, name: "Linker Seitenventrikel", text: "Komprimiert." },
      { x: 31, y: 50, rx: 6, ry: 17, name: "Rechter Seitenventrikel", text: "Aufstau durch Blockade des Foramen Monroi möglich." },
    ],
  },
  "subarachnoidalblutung": {
    art: "ctkopf", normalbild: ["normal-ct-zisternen"],
    ort: "CT Schädel nativ, axial. Schnitthöhe basale Zisternen.",
    normal: "Basale Zisternen liquorisodens.",
    marken: [
      { x: 50, y: 47, rx: 10, ry: 3.5, krank: true, name: "Suprasellare Zisterne", text: "Hyperdens, frisches subarachnoidales Blut." },
      { x: 42, y: 51, rx: 2.5, ry: 5, krank: true, name: "Cisterna ambiens rechts", text: "Hyperdens, pentagonförmige Blutverteilung." },
      { x: 59, y: 51, rx: 2.5, ry: 5, krank: true, name: "Cisterna ambiens links", text: "Ebenso." },
      { x: 33, y: 46, rx: 5, ry: 3, krank: true, name: "Temporalhorn rechts", text: "Erweitert, Zeichen des beginnenden Hydrocephalus." },
      { x: 50, y: 58, rx: 7, ry: 7, name: "Hirnstamm", text: "Isodens." },
      { x: 48, y: 22, rx: 9, ry: 14, name: "Ethmoidalzellen", text: "Lufthaltig." },
    ],
  },
  "intrazerebrale-blutung": {
    art: "ctkopf", normalbild: ["normal-ct-ventrikel"],
    ort: "CT Schädel nativ, axial. Schnitthöhe Stammganglien.",
    normal: "Stammganglien seitengleich isodens.",
    marken: [
      { x: 33, y: 49, rx: 14, ry: 19, krank: true, name: "Intrazerebrale Blutung rechts", text: "Hyperdense intraaxiale Raumforderung im Stammganglienbereich, typisch hypertensiv." },
      { x: 47, y: 28, rx: 6, ry: 5, krank: true, name: "Perifokales Ödem", text: "Hypodenser Randsaum." },
      { x: 60, y: 36, rx: 3, ry: 7, name: "Vorderhorn links", text: "Abgrenzbar, rechts komprimiert." },
      { x: 68, y: 65, rx: 5, ry: 8, name: "Trigonum links", text: "Physiologische Plexusverkalkung." },
      { x: 53, y: 61, rx: 3, ry: 2.5, name: "Pinealis", text: "Physiologisch verkalkt, zur Beurteilung der Mittellinie." },
    ],
  },
  "normaldruckhydrozephalus": {
    art: "ctkopf", normalbild: ["normal-ct-kopf"],
    ort: "CT Schädel nativ, axial. Schnitthöhe Vorder- und Hinterhörner.",
    normal: "Evans-Index unter 0,3.",
    marken: [
      { x: 51, y: 28, rx: 18, ry: 9, krank: true, name: "Vorderhörner", text: "Ballonniert, Evans-Index erhöht." },
      { x: 34, y: 66, rx: 9, ry: 11, krank: true, name: "Trigonum rechts", text: "Erweitert." },
      { x: 66, y: 66, rx: 9, ry: 11, krank: true, name: "Trigonum links", text: "Symmetrische Ventrikulomegalie." },
      { x: 82, y: 42, rx: 8, ry: 9, name: "Fissura Sylvii links", text: "Erweitert bei engen hochkonvexen Sulci: DESH-Muster. Abgrenzung zur Atrophie." },
      { x: 40, y: 59, rx: 3, ry: 2.5, name: "Plexus choroideus", text: "Physiologische Verkalkung." },
    ],
  },
  "sinusvenenthrombose": {
    art: "ctkopf",
    ort: "CT-Venographie, axial, mit i.v. Kontrastmittel.",
    normal: "Durale Sinus homogen kontrastiert.",
    marken: [
      { x: 39, y: 77, rx: 6.5, ry: 3.5, krank: true, name: "Füllungsdefekt im Sinus transversus rechts", text: "Hypodenser Thrombus mit umgebendem Enhancement (Delta-Zeichen)." },
      { x: 71.5, y: 76, rx: 8, ry: 4, name: "Sinus transversus links", text: "Kontrastiert." },
      { x: 50, y: 35, rx: 9, ry: 7, name: "Vorderhörner", text: "Normal weit." },
    ],
  },
  "hirnmetastase": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nach Gadolinium, axial, supraventrikulär.",
    normal: "Kein parenchymales Enhancement bei intakter Blut-Hirn-Schranke.",
    marken: [
      { x: 40, y: 70, rx: 10, ry: 9, krank: true, name: "Ringförmig kontrastmittelaufnehmende Raumforderung parietookzipital rechts", text: "Intraaxial an der Mark-Rinden-Grenze, zentrale Nekrose." },
      { x: 57, y: 47, rx: 4, ry: 9, name: "Cella media links", text: "Hypointens." },
      { x: 47, y: 32, rx: 3, ry: 18, name: "Falx cerebri", text: "Mittellinie." },
      { x: 54, y: 86, rx: 4, ry: 3, name: "Sinus sagittalis superior", text: "Regelrecht kontrastiert." },
    ],
  },
  "glioblastom": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nach Gadolinium, axial.",
    normal: "Kein parenchymales Enhancement.",
    marken: [
      { x: 77, y: 50, rx: 11, ry: 17, krank: true, name: "Girlandenförmig kontrastmittelaufnehmende Raumforderung links temporal", text: "Dicker, irregulärer Randwall." },
      { x: 77, y: 46, rx: 6, ry: 8, krank: true, name: "Zentrale Nekrose", text: "Hypointens, kein Enhancement." },
      { x: 75, y: 74, rx: 9, ry: 8, krank: true, name: "Perifokales Ödem", text: "T1w-hypointens im Marklager, tumorinfiltriert." },
      { x: 35, y: 69, rx: 8, ry: 11, name: "Seitenventrikel rechts", text: "Hypointens." },
      { x: 29, y: 10, rx: 9, ry: 12, name: "Orbita rechts", text: "Fett T1w-hyperintens." },
    ],
  },
  "hirnabszess": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nach Gadolinium, axial.",
    normal: "Kein parenchymales Enhancement.",
    marken: [
      { x: 22, y: 70, rx: 4.5, ry: 5, krank: true, name: "Ringförmig kontrastmittelaufnehmende Läsion rechts", text: "Dünner, glatter Randwall. Zentrale Diffusionsrestriktion in der DWI sichert den Abszess." },
      { x: 29, y: 63, rx: 8, ry: 4, krank: true, name: "Kathetertrakt", text: "Eintrittspforte bei einliegendem ventrikulärem Shunt." },
      { x: 50, y: 33, rx: 18, ry: 11, krank: true, name: "Seitenventrikel", text: "Ventrikulomegalie." },
      { x: 80, y: 77, rx: 7, ry: 6, name: "Kortikale Gefäße links", text: "Physiologisches Enhancement." },
    ],
  },
  "meningeom": {
    art: "mrkopf", normalbild: ["normal-t1-axial"],
    ort: "MRT Schädel, T1w axial. Schnitthöhe Seitenventrikel.",
    normal: "Frontales Marklager und Kortex bis an die Falx regelrecht.",
    marken: [
      { x: 46, y: 34, rx: 18, ry: 17, krank: true, name: "Extraaxiale Raumforderung frontal", text: "Glatt begrenzt, weitgehend isointens zum Kortex, breitbasiger Durakontakt." },
      { x: 29, y: 38, rx: 3.5, ry: 14, krank: true, name: "Kortikales Buckling", text: "Verlagertes Parenchym mit erhaltener Mark-Rinden-Grenze, Zeichen der extraaxialen Lage." },
      { x: 35, y: 60, rx: 4, ry: 10, name: "Seitenventrikel rechts", text: "Nach dorsal verlagert." },
      { x: 43, y: 72, rx: 3, ry: 12, name: "Falx cerebri", text: "Durales Ursprungsgewebe." },
    ],
  },
  "vestibularisschwannom": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nach Gadolinium, axial. Schnitthöhe Kleinhirnbrückenwinkel.",
    normal: "Meatus acusticus internus ohne Enhancement.",
    marken: [
      { x: 57, y: 60, rx: 6, ry: 5.5, krank: true, name: "Kontrastmittelaufnehmende Raumforderung im Kleinhirnbrückenwinkel links", text: "Extraaxial, homogen." },
      { x: 64.5, y: 61, rx: 3.5, ry: 3, krank: true, name: "Intrameatale Komponente", text: "Erweitert den Meatus acusticus internus („ice cream cone“)." },
      { x: 48, y: 67, rx: 4.5, ry: 4, name: "Vierter Ventrikel", text: "Auf Kompression achten." },
      { x: 65, y: 76, rx: 11, ry: 9, name: "Kleinhirnhemisphäre links", text: "Unauffällig." },
      { x: 35, y: 25, rx: 7, ry: 8, name: "Sinus maxillaris rechts", text: "Lufthaltig." },
    ],
  },
  "multiple-sklerose": {
    art: "mrkopf", normalbild: ["normal-t2-cella"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Seitenventrikel.",
    normal: "Periventrikuläres Marklager homogen hypointens.",
    marken: [
      { x: 68.5, y: 33, rx: 3.5, ry: 3.5, krank: true, name: "Hyperintense Läsion frontal links", text: "Ovoid, im Marklager (Pfeil)." },
      { x: 27, y: 34, rx: 6, ry: 4, krank: true, name: "Hyperintense Läsionen frontal rechts", text: "Räumliche Dissemination nach McDonald." },
      { x: 37.5, y: 64.5, rx: 3.5, ry: 3.5, krank: true, name: "Periventrikuläre Läsion rechts", text: "Typische Lokalisation." },
      { x: 50, y: 49, rx: 11, ry: 13, name: "Seitenventrikel", text: "Liquorisointens." },
      { x: 20, y: 50, rx: 7, ry: 3, name: "Sulkus", text: "Liquor, keine Läsion." },
    ],
  },
  "herpesenzephalitis": {
    art: "mrkopf", normalbild: ["normal-t2-koronar-1"],
    ort: "MRT Schädel, T2w koronar.",
    normal: "Temporallappen seitengleich in Signal und Volumen.",
    marken: [
      { x: 25, y: 55, rx: 13, ry: 17, krank: true, name: "Hyperintensität und Schwellung Temporallappen rechts", text: "Einschließlich Hippocampus und Inselrinde. Stammganglien sind typischerweise ausgespart." },
      { x: 68, y: 62, rx: 9, ry: 8, krank: true, name: "Hyperintensität mesiotemporal links", text: "Bilateral-asymmetrischer limbischer Befall." },
      { x: 51, y: 38, rx: 11, ry: 5, name: "Seitenventrikel", text: "Regelrecht." },
      { x: 50, y: 71, rx: 7, ry: 11, name: "Hirnstamm", text: "Unauffällig." },
    ],
  },
  "pres": {
    art: "mrkopf", normalbild: ["normal-t2-mittelhirn"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Mesencephalon.",
    normal: "Okzipitales Marklager hypointens zum Kortex.",
    marken: [
      { x: 30, y: 81, rx: 11, ry: 9, krank: true, name: "Kortikosubkortikale Hyperintensität okzipital rechts", text: "Vasogenes Ödem." },
      { x: 68, y: 81, rx: 11, ry: 9, krank: true, name: "Kortikosubkortikale Hyperintensität okzipital links", text: "Symmetrisch, keinem arteriellen Territorium entsprechend. Meist keine Diffusionsrestriktion." },
      { x: 49, y: 49, rx: 8, ry: 8, name: "Mesencephalon", text: "Unauffällig." },
      { x: 71, y: 9, rx: 8, ry: 7, name: "Bulbus oculi links", text: "Glaskörper T2w-hyperintens." },
    ],
  },
  "creutzfeldt-jakob": {
    art: "mrkopf", normalbild: ["normal-flair-stammganglien"],
    ort: "MRT Schädel axial. A und D FLAIR, B und C DWI.",
    normal: "Stammganglien und Kortex ohne Signalanhebung.",
    marken: [
      { x: 24, y: 24, rx: 9, ry: 7, krank: true, name: "Striatum beidseits in FLAIR (A)", text: "Hyperintensität von Nucleus caudatus und Putamen." },
      { x: 72, y: 22, rx: 11, ry: 8, krank: true, name: "Striatum beidseits in DWI (B)", text: "Diffusionsrestriktion, deutlicher als in FLAIR." },
      { x: 38, y: 84, rx: 8, ry: 6, krank: true, name: "Kortikale Diffusionsrestriktion (C)", text: "„Cortical ribboning“." },
      { x: 73.5, y: 77, rx: 6, ry: 4, krank: true, name: "Pulvinar beidseits (D)", text: "Pulvinarzeichen, variante CJK." },
    ],
  },
  "pontine-myelinolyse": {
    art: "mrkopf", normalbild: ["normal-t2-pons"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Pons.",
    normal: "Pons homogen.",
    marken: [
      { x: 49, y: 57, rx: 9, ry: 5.5, krank: true, name: "Zentrale Hyperintensität der Pons", text: "Symmetrisch, osmotische Demyelinisierung." },
      { x: 49, y: 51, rx: 11, ry: 2.5, name: "Ventraler Ponsrand", text: "Ausgespart, ebenso Tractus corticospinalis." },
      { x: 49, y: 64, rx: 3, ry: 2, name: "Vierter Ventrikel", text: "Regelrecht." },
      { x: 49, y: 73, rx: 17, ry: 7, name: "Kleinhirn", text: "Unauffällig." },
    ],
  },
  "chorea-huntington": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w koronar (FSPGR), Marklager hyperintens.",
    normal: "Caput nuclei caudati wölbt sich konvex in das Vorderhorn.",
    marken: [
      { x: 34, y: 43, rx: 3, ry: 7, krank: true, name: "Caput nuclei caudati rechts", text: "Atrophie." },
      { x: 60, y: 43, rx: 3, ry: 7, krank: true, name: "Caput nuclei caudati links", text: "Atrophie, symmetrisch." },
      { x: 47, y: 41, rx: 13, ry: 8, krank: true, name: "Vorderhörner", text: "Ex vacuo erweitert, Verlust der lateralen Impression („box-car ventricles“)." },
      { x: 80, y: 27, rx: 7, ry: 8, krank: true, name: "Kortikale Sulci", text: "Erweitert, globale Atrophie." },
    ],
  },
  "multisystematrophie": {
    art: "mrkopf", normalbild: ["normal-t2-pons"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Pons.",
    normal: "Pons homogen, Kleinhirnfoliae eng.",
    marken: [
      { x: 50, y: 40, rx: 8, ry: 6, krank: true, name: "Pons", text: "Kreuzförmige Hyperintensität, „hot cross bun sign“, Ponsatrophie." },
      { x: 18, y: 60, rx: 8, ry: 12, krank: true, name: "Kleinhirnhemisphäre rechts", text: "Atrophie mit erweiterten Fissuren." },
      { x: 82, y: 60, rx: 8, ry: 12, krank: true, name: "Kleinhirnhemisphäre links", text: "Symmetrische Atrophie." },
      { x: 50, y: 51, rx: 7, ry: 5, name: "Vierter Ventrikel", text: "Ex vacuo erweitert." },
      { x: 50, y: 29, rx: 2.5, ry: 2.5, name: "A. basilaris", text: "Flow void." },
    ],
  },
  "psp": {
    art: "mrkopf", normalbild: ["normal-t1-sagittal"],
    ort: "MRT Schädel, T1w nativ sagittal, Mittellinie.",
    normal: "Mesencephalon kranial konvex.",
    marken: [
      { x: 53, y: 47, rx: 5, ry: 4, krank: true, name: "Mesencephalonatrophie", text: "Konkave kraniale Kontur, Kolibrizeichen." },
      { x: 54, y: 57, rx: 5, ry: 7, name: "Pons", text: "Volumen erhalten, erniedrigte Mesencephalon-Pons-Ratio." },
      { x: 51, y: 37, rx: 11, ry: 6, name: "Seitenventrikel", text: "Erweitert." },
      { x: 67, y: 57, rx: 7, ry: 8, name: "Kleinhirn", text: "Weitgehend erhalten." },
    ],
  },
  "tuberoese-sklerose-mrt": {
    art: "mrkopf", normalbild: ["normal-t2-cella"],
    ort: "MRT Schädel, T2w axial, einjähriges Kind. Schnitthöhe Cella media. Vergleichsbild von einem Erwachsenen.",
    normal: "Keine subkortikale Hyperintensität, Ependym glatt.",
    marken: [
      { x: 26, y: 24, rx: 5, ry: 5, krank: true, name: "Kortikales Tuber frontal rechts", text: "Hyperintense kortikosubkortikale Läsion." },
      { x: 82, y: 45, rx: 6, ry: 5, krank: true, name: "Kortikales Tuber links", text: "Verstrichene Mark-Rinden-Grenze." },
      { x: 75, y: 82, rx: 5, ry: 5, krank: true, name: "Kortikales Tuber parietookzipital links", text: "Multifokal." },
      { x: 38, y: 46, rx: 5, ry: 13, name: "Seitenventrikel rechts", text: "Wand auf subependymale Knötchen absuchen." },
    ],
  },
  "kraniopharyngeom": {
    art: "ctkopf", normalbild: ["normal-ct-zisternen"],
    ort: "CT Schädel nativ, axial. Schnitthöhe suprasellare Zisterne.",
    normal: "Suprasellare Zisterne liquorisodens.",
    marken: [
      { x: 51, y: 47, rx: 9, ry: 9, krank: true, name: "Grobschollig verkalkte Raumforderung suprasellär", text: "Typisch für den adamantinomatösen Subtyp." },
      { x: 28, y: 54, rx: 7, ry: 7, krank: true, name: "Temporalhorn rechts", text: "Erweitert, Hydrocephalus occlusus." },
      { x: 73, y: 54, rx: 6, ry: 6, krank: true, name: "Temporalhorn links", text: "Erweitert." },
      { x: 50, y: 66, rx: 12, ry: 7, name: "Infratentorielles Parenchym", text: "Unauffällig." },
    ],
  },
  "arachnoidalzyste": {
    art: "ctkopf", normalbild: ["normal-ct-pinealis"],
    ort: "CT Schädel nativ, axial. Schnitthöhe dritter Ventrikel.",
    normal: "Fissura Sylvii und Temporalpol regelrecht.",
    marken: [
      { x: 23, y: 35, rx: 7, ry: 10, krank: true, name: "Extraaxiale zystische Raumforderung rechts temporal", text: "Liquorisodens, glatt begrenzt, kein perifokales Ödem." },
      { x: 56, y: 36, rx: 5, ry: 6, name: "Vorderhorn links", text: "Normal weit." },
      { x: 50, y: 55, rx: 2.5, ry: 3, name: "Pinealis", text: "Physiologisch verkalkt, keine Mittellinienverlagerung." },
    ],
  },
  "dandy-walker": {
    art: "mrkopf",
    ort: "MRT Schädel, T2w sagittal, Mittellinie.",
    normal: "Vermis cerebelli vollständig, vierter Ventrikel dreieckig.",
    marken: [
      { x: 77, y: 60, rx: 14, ry: 22, krank: true, name: "Zystische Erweiterung des vierten Ventrikels", text: "Vergrößerte hintere Schädelgrube, Tentoriumhochstand." },
      { x: 66, y: 44, rx: 7, ry: 6, krank: true, name: "Vermis cerebelli", text: "Hypoplastisch, nach kranial rotiert." },
      { x: 57, y: 65, rx: 4, ry: 13, name: "Hirnstamm", text: "Nach ventral verlagert, Pons schmal." },
      { x: 44, y: 36, rx: 6, ry: 5, name: "Seitenventrikel", text: "Erweitert." },
    ],
  },
  "chiari-malformation": {
    art: "mrkopf", normalbild: ["normal-t1-sagittal"],
    ort: "MRT Schädel, sagittal, Liquor hypointens.",
    normal: "Kleinhirntonsillen höchstens 3 mm unterhalb des Foramen magnum.",
    marken: [
      { x: 66, y: 68, rx: 5, ry: 6, krank: true, name: "Kleinhirntonsillen", text: "Kaudale Ektopie ins Foramen magnum, zugespitzt. Ab 5 mm Chiari I." },
      { x: 66, y: 57, rx: 3, ry: 4, name: "Vierter Ventrikel", text: "Regelrechte Lage." },
      { x: 57, y: 56, rx: 5, ry: 6, name: "Pons", text: "Unauffällig." },
      { x: 64, y: 83, rx: 4, ry: 10, name: "Zervikalmark", text: "Auf Syringomyelie prüfen." },
    ],
  },
  "syringomyelie": {
    art: "mrwirbel",
    ort: "MRT HWS sagittal, Falschfarbendarstellung aus mehreren Sequenzen.",
    normal: "Myelon homogen, Zentralkanal nicht abgrenzbar.",
    marken: [
      { x: 47, y: 57, rx: 4, ry: 15, krank: true, name: "Syrinx zervikal", text: "Longitudinale, liquorisointense intramedulläre Höhle." },
      { x: 72, y: 17, rx: 10, ry: 11, name: "Kleinhirn", text: "Tonsillenstand beurteilen, Assoziation mit Chiari I." },
      { x: 38, y: 59, rx: 6, ry: 5, name: "Halswirbelkörper", text: "Unauffällig." },
    ],
  },
  "bandscheibenvorfall": {
    art: "mrwirbel",
    ort: "MRT LWS, T2w sagittal, Mittellinie.",
    normal: "Disci hydriert, dorsale Kontur nicht über die Wirbelkörperhinterkante hinaus.",
    marken: [
      { x: 42, y: 64, rx: 4, ry: 4, krank: true, name: "Dorsaler Diskusprolaps LWK 4/5", text: "Durasackkompression." },
      { x: 45, y: 76, rx: 4, ry: 4, krank: true, name: "Dorsaler Diskusprolaps LWK 5/SWK 1", text: "Ebenso." },
      { x: 30, y: 64, rx: 8, ry: 3, krank: true, name: "Discus intervertebralis LWK 4/5", text: "T2w-hypointens, Dehydratation („black disc“)." },
      { x: 30, y: 33, rx: 11, ry: 3, name: "Kranialer Discus intervertebralis", text: "Zentral hyperintens, hydriert." },
      { x: 50, y: 27, rx: 4, ry: 14, name: "Durasack", text: "Liquor hyperintens, Weite erhalten." },
    ],
  },
  "vena-galeni-malformation": {
    art: "ctkopf",
    ort: "CT-Angiographie Schädel, axial, Säugling.",
    normal: "V. magna cerebri schmal, mittelständig.",
    marken: [
      { x: 49, y: 53, rx: 10, ry: 14, krank: true, name: "Aneurysmatisch erweiterte V. magna cerebri", text: "Homogen kontrastiert, Persistenz der medianen prosenzephalen Vene." },
      { x: 54, y: 70, rx: 5, ry: 7, krank: true, name: "Drainierender Sinus", text: "Nach dorsal ziehend, erweitert." },
      { x: 46, y: 33, rx: 5, ry: 4, krank: true, name: "Erweitertes Zuflussgefäß", text: "Arteriovenöse Shuntverbindung, Gefahr der High-output-Herzinsuffizienz." },
      { x: 45, y: 89, rx: 5, ry: 4, name: "Dilatierte Sinusanteile okzipital", text: "Kräftig kontrastiert." },
    ],
  },
  "acom-aneurysma": {
    art: "angio",
    ort: "Angiographische 3D-Darstellung der Aa. cerebri anteriores.",
    normal: "A. communicans anterior ohne Gefäßaussackung.",
    marken: [
      { x: 47, y: 44, rx: 7, ry: 7, krank: true, name: "Sakkuläres Aneurysma der A. communicans anterior", text: "Halsweite 2,6 mm." },
      { x: 33, y: 62, rx: 6, ry: 4, name: "A1-Segment links", text: "Dominant." },
      { x: 75, y: 50, rx: 9, ry: 4, name: "A2-Segment rechts", text: "Kontrastiert." },
      { x: 62, y: 60, rx: 9, ry: 5, name: "A2-Segment links", text: "Kontrastiert." },
      { x: 10, y: 35, rx: 4, ry: 24, name: "Zuführende A. carotis interna", text: "Kontrastiert." },
    ],
  },
  "ependymom": {
    art: "mrkopf",
    ort: "MRT Schädel, FLAIR sagittal, Mittellinie.",
    normal: "Vierter Ventrikel frei, dreieckig.",
    marken: [
      { x: 73, y: 66, rx: 11, ry: 16, krank: true, name: "Raumforderung im vierten Ventrikel", text: "Füllt den Ventrikel aus, „plastisches“ Wachstum Richtung Foramen magnum." },
      { x: 51, y: 36, rx: 13, ry: 8, krank: true, name: "Supratentorielle Ventrikel", text: "Hydrocephalus occlusus." },
      { x: 57, y: 62, rx: 5, ry: 12, name: "Hirnstamm", text: "Nach ventral komprimiert." },
    ],
  },
  "adem": {
    art: "mrkopf", normalbild: ["normal-flair-cella"],
    ort: "MRT Schädel, FLAIR, zwei axiale Schichten.",
    normal: "Marklager ohne Hyperintensitäten.",
    marken: [
      { x: 15, y: 60, rx: 4, ry: 6, krank: true, name: "Hyperintense Läsion temporal rechts", text: "Unscharf begrenzt." },
      { x: 66, y: 65, rx: 5, ry: 7, krank: true, name: "Konfluierende Läsionen im Marklager rechts", text: "Groß, multifokal." },
      { x: 78, y: 57, rx: 5, ry: 7, krank: true, name: "Konfluierende Läsionen im Marklager links", text: "Bilateral-asymmetrisch, einheitliches Läsionsalter spricht gegen multiple Sklerose." },
      { x: 25, y: 55, rx: 4, ry: 6, name: "Mesencephalon", text: "In dieser Schicht ohne Läsion." },
    ],
  },
  "avm-makro": {
    art: "makro",
    ort: "Gehirn, Frontalschnitt, Makropräparat.",
    normal: "Hemisphären symmetrisch, Mark-Rinden-Grenze scharf.",
    marken: [
      { x: 74, y: 32, rx: 17, ry: 25, krank: true, name: "Nidus der arteriovenösen Malformation", text: "Konvolut dilatierter Gefäßlumina, Hemisphäre weitgehend ersetzt." },
      { x: 53, y: 64, rx: 8, ry: 5, krank: true, name: "Dilatierte tiefe Gefäße", text: "Paramedian, zu- und abführend." },
      { x: 28, y: 32, rx: 16, ry: 20, name: "Kontralaterale Hemisphäre", text: "Gyrierung und Marklager regelrecht." },
    ],
  },
  "pml": {
    art: "mrkopf", normalbild: ["normal-t2-semiovale"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Centrum semiovale.",
    normal: "Marklager homogen hypointens.",
    marken: [
      { x: 36, y: 42, rx: 7, ry: 9, krank: true, name: "Konfluierende Marklagerhyperintensität rechts", text: "Kein raumfordernder Effekt." },
      { x: 62, y: 42, rx: 5, ry: 10, krank: true, name: "Konfluierende Marklagerhyperintensität links", text: "Beteiligung der U-Fasern, asymmetrisch." },
      { x: 50, y: 51, rx: 16, ry: 4, krank: true, name: "Commissurale Ausbreitung", text: "Hyperintensität quer über die Mittellinie." },
      { x: 20, y: 60, rx: 7, ry: 14, name: "Kortikale Sulci rechts", text: "Liquorisointens, keine Verstreichung." },
    ],
  },
  "myelitis-transversa": {
    art: "mrwirbel",
    ort: "MRT BWS, T2w sagittal, Mittellinie.",
    normal: "Myelon homogen hypointens zum Liquor.",
    marken: [
      { x: 63.5, y: 49, rx: 3, ry: 8, krank: true, name: "Intramedulläre Hyperintensität thorakal", text: "Mit geringer Myelonauftreibung." },
      { x: 63, y: 25, rx: 3, ry: 12, name: "Kraniales Thorakalmark", text: "Regelrechtes Signal." },
      { x: 52, y: 36, rx: 7, ry: 5, name: "Brustwirbelkörper", text: "Keine Myelonkompression." },
    ],
  },
  "ald": {
    art: "mrkopf", normalbild: ["normal-mrt-kopf"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Stammganglien.",
    normal: "Parietookzipitales Marklager hypointens.",
    marken: [
      { x: 32, y: 68, rx: 7, ry: 11, krank: true, name: "Parietookzipitale Marklagerhyperintensität rechts", text: "Konfluierende Demyelinisierung." },
      { x: 67, y: 68, rx: 7, ry: 11, krank: true, name: "Parietookzipitale Marklagerhyperintensität links", text: "Symmetrisch, dorsal betont." },
      { x: 50, y: 62, rx: 12, ry: 3.5, krank: true, name: "Splenium corporis callosi", text: "Mitbefall." },
      { x: 35, y: 27, rx: 8, ry: 5, name: "Frontales Marklager rechts", text: "Ausgespart." },
      { x: 50, y: 42, rx: 9, ry: 8, name: "Vorderhörner", text: "Normal weit." },
    ],
  },
  "toxoplasmose-mrt": {
    art: "mrkopf", normalbild: ["normal-flair-cella"],
    ort: "MRT Schädel, FLAIR axial. Schnitthöhe Seitenventrikel.",
    normal: "Okzipitales Marklager ohne Signalanhebung.",
    marken: [
      { x: 42.5, y: 79, rx: 3, ry: 3, krank: true, name: "Noduläre Läsion okzipital rechts", text: "Rundlich, nach Kontrastmittel typischerweise ringförmiges Enhancement." },
      { x: 37, y: 73, rx: 5, ry: 8, krank: true, name: "Perifokales Ödem", text: "Hyperintens, fingerförmig entlang des Marklagers." },
      { x: 43, y: 47, rx: 6, ry: 16, name: "Seitenventrikel rechts", text: "Liquorsignal supprimiert." },
      { x: 65, y: 75, rx: 9, ry: 9, name: "Okzipitallappen links", text: "Unauffällig." },
    ],
  },
  "lissenzephalie": {
    art: "mrkopf", normalbild: ["normal-t1-axial"],
    ort: "MRT Schädel, T1w axial. Schnitthöhe Seitenventrikel.",
    normal: "Regelrechte Gyrierung, Kortexdicke 2 bis 4 mm.",
    marken: [
      { x: 22, y: 26, rx: 10, ry: 12, krank: true, name: "Frontaler Kortex rechts", text: "Agyrie-Pachygyrie, verstrichene Sulci." },
      { x: 78, y: 53, rx: 5, ry: 9, krank: true, name: "Fissura Sylvii links", text: "Flach und unvollständig operkularisiert, Achterfigur." },
      { x: 33, y: 66, rx: 8, ry: 12, krank: true, name: "Hinterhorn rechts", text: "Kolpozephalie." },
      { x: 46, y: 48, rx: 3, ry: 12, name: "Septum pellucidum", text: "Mittelständig." },
    ],
  },
  "schizenzephalie": {
    art: "ctkopf", normalbild: ["normal-ct-cella"],
    ort: "CT Schädel nativ, axial. Schnitthöhe Seitenventrikel.",
    normal: "Keine transmantische Verbindung zum Subarachnoidalraum.",
    marken: [
      { x: 80, y: 42, rx: 12, ry: 22, krank: true, name: "Transmantischer Spalt links", text: "Liquorisodens, vom Ventrikel bis zur Pia, „open-lip“-Typ." },
      { x: 48, y: 47, rx: 9, ry: 12, krank: true, name: "Kommunikation mit dem Seitenventrikel", text: "Ventrikel deformiert." },
      { x: 22, y: 42, rx: 13, ry: 18, name: "Rechte Hemisphäre", text: "Parenchym in Kontinuität." },
    ],
  },
  "polymikrogyrie": {
    art: "mrkopf",
    ort: "MRT Schädel, Inversion Recovery koronar, Kind. Marklager hyperintens.",
    normal: "Kortexdicke 2 bis 4 mm, glatte Mark-Rinden-Grenze.",
    marken: [
      { x: 42, y: 31, rx: 6, ry: 5, krank: true, name: "Verdickter Kortex parasagittal rechts", text: "Pfeil. Unscharfe, irreguläre Mark-Rinden-Grenze." },
      { x: 57, y: 39, rx: 5, ry: 6, name: "Seitenventrikel links", text: "Schlank." },
      { x: 75, y: 24, rx: 9, ry: 9, name: "Kortex frontal links", text: "Zum Vergleich der Kortexdicke." },
    ],
  },
  "dai": {
    art: "mrkopf", normalbild: ["normal-flair-stammganglien"],
    ort: "MRT Schädel axial. T1w, FLAIR, DWI und T2*w derselben Schnitthöhe.",
    normal: "Corpus callosum und Mark-Rinden-Grenze ohne Signalauslöschung.",
    marken: [
      { x: 73, y: 68, rx: 3.5, ry: 3, krank: true, name: "Signalauslöschung am Balkenknie in T2*w", text: "Suszeptibilitätsartefakt, hämorrhagische Scherverletzung." },
      { x: 75, y: 25, rx: 9, ry: 9, name: "Seitenventrikel in FLAIR", text: "Liquorsignal supprimiert." },
      { x: 24, y: 24, rx: 9, ry: 9, name: "Seitenventrikel in T1w", text: "Befund hier kaum abgrenzbar, T2*w und SWI am sensitivsten." },
    ],
  },
  "moyamoya": {
    art: "angio",
    ort: "TOF-MR-Angiographie, axiale MIP. Links Patient, rechts regelrechter Vergleich.",
    normal: "Aa. cerebri media und anterior kräftig kontrastiert.",
    marken: [
      { x: 24, y: 27, rx: 14, ry: 15, krank: true, name: "Territorium der Aa. cerebri media und anterior", text: "Fehlendes Flusssignal der proximalen Hauptstämme, basale Kollateralen („puff of smoke“)." },
      { x: 25, y: 55, rx: 4, ry: 9, name: "A. basilaris", text: "Erhaltenes Flusssignal." },
      { x: 62, y: 32, rx: 8, ry: 6, name: "A. cerebri media im Vergleichsbild", text: "Regelrecht." },
      { x: 76, y: 23, rx: 3, ry: 12, name: "A. cerebri anterior im Vergleichsbild", text: "Regelrecht." },
    ],
  },
  "hippocampussklerose": {
    art: "mrkopf", normalbild: ["normal-t2-koronar-2"],
    ort: "MRT Schädel, T2w koronar, senkrecht zur Hippocampusachse.",
    normal: "Hippocampi volumen- und signalgleich.",
    marken: [
      { x: 57.5, y: 55, rx: 5, ry: 5, krank: true, name: "Hippocampus links", text: "Volumenminderung und T2w-Hyperintensität, Verlust der Binnenstruktur." },
      { x: 41.5, y: 54, rx: 6, ry: 6, name: "Hippocampus rechts", text: "Volumen und Binnenstruktur erhalten." },
      { x: 48.5, y: 33, rx: 5, ry: 4, name: "Seitenventrikel", text: "Symmetrisch." },
    ],
  },
  "schaedelbasisfraktur": {
    art: "ctkopf",
    ort: "CT Schädel nativ, axial, Knochenfenster. Schnitthöhe Felsenbein.",
    normal: "Mastoidzellen lufthaltig, Kortikalis durchgehend.",
    marken: [
      { x: 85, y: 65, rx: 3.5, ry: 6, krank: true, name: "Fraktur der Pars petrosa und mastoidea links", text: "Kortikale Unterbrechung (Pfeil), Längs- oder Querverlauf im Dünnschicht-CT bestimmen." },
      { x: 79, y: 62, rx: 6, ry: 10, krank: true, name: "Mastoidzellen links", text: "Partiell verschattet, Hämatomastoid." },
      { x: 22, y: 56, rx: 9, ry: 7, name: "Mastoidzellen rechts", text: "Lufthaltig." },
    ],
  },
  "kontusion": {
    art: "ctkopf", normalbild: ["normal-ct-kopf"],
    ort: "CT Schädel nativ, axial.",
    normal: "Frontalpole isodens, keine Hyperdensität.",
    marken: [
      { x: 68, y: 22, rx: 10, ry: 10, krank: true, name: "Hämorrhagische Kontusionen frontal links", text: "Fleckige Hyperdensitäten kortikosubkortikal, „salt and pepper“." },
      { x: 53, y: 14, rx: 5, ry: 6, krank: true, name: "Kontusion frontobasal paramedian", text: "Typische Lokalisation durch die Schädelbasis." },
      { x: 22, y: 18, rx: 5, ry: 5, krank: true, name: "Kontusion frontal rechts", text: "Bifrontaler Befall." },
      { x: 34, y: 64, rx: 3, ry: 2.5, name: "Plexus choroideus rechts", text: "Physiologische Verkalkung." },
    ],
  },
  "pkan": {
    art: "mrkopf", normalbild: ["normal-mrt-kopf"],
    ort: "MRT Schädel, T2w axial. Schnitthöhe Globus pallidus.",
    normal: "Globus pallidus gering hypointens, homogen.",
    marken: [
      { x: 35, y: 44, rx: 4, ry: 5, krank: true, name: "Globus pallidus rechts", text: "Hypointensität durch Eisen mit zentraler Hyperintensität, „eye of the tiger“." },
      { x: 55.5, y: 44, rx: 4, ry: 5, krank: true, name: "Globus pallidus links", text: "Symmetrischer Befund." },
      { x: 33, y: 65, rx: 4, ry: 5, name: "Trigonum rechts", text: "Normal weit." },
      { x: 45, y: 37, rx: 5, ry: 5, name: "Vorderhörner", text: "Normal weit." },
    ],
  },
  "zervikale-myelopathie": {
    art: "mrwirbel",
    ort: "MRT HWS, T2w sagittal, Mittellinie.",
    normal: "Myelon allseits von Liquor umgeben.",
    marken: [
      { x: 59, y: 59, rx: 4, ry: 6, krank: true, name: "Spinalkanalstenose HWK 6/7", text: "Aufgehobener Liquorsaum, Myelonkompression." },
      { x: 60, y: 61, rx: 2.5, ry: 3, krank: true, name: "Intramedulläre Hyperintensität", text: "Myelopathiesignal, Ödem oder Gliose." },
      { x: 61, y: 25, rx: 3, ry: 14, name: "Kraniales Zervikalmark", text: "Regelrecht." },
      { x: 51, y: 45, rx: 6, ry: 5, name: "Halswirbelkörper", text: "Unauffällig." },
    ],
  },
  "lakunaer": {
    art: "ctkopf", normalbild: ["normal-ct-ventrikel"],
    ort: "CT Schädel nativ, axial. Schnitthöhe Stammganglien.",
    normal: "Stammganglien seitengleich isodens.",
    marken: [
      { x: 57, y: 47, rx: 5, ry: 4, krank: true, name: "Lakune im Thalamusbereich links", text: "Hypodens, unter 15 mm, mikroangiopathisch." },
      { x: 68, y: 43.5, rx: 5.5, ry: 4.5, krank: true, name: "Lakune im Stammganglienbereich links", text: "Lentikulostriatales Stromgebiet." },
      { x: 75, y: 36, rx: 5, ry: 8, krank: true, name: "Älterer Territorialdefekt insulär links", text: "Hypodens, Liquordichte nahe." },
      { x: 62, y: 62, rx: 3, ry: 2.5, name: "Plexus choroideus links", text: "Physiologische Verkalkung." },
    ],
  },
  "tarlov": {
    art: "mrwirbel",
    ort: "MRT LWS, T2w sagittal, paramedian.",
    normal: "Keine zystischen Läsionen an den Nervenwurzeln.",
    marken: [
      { x: 75, y: 79, rx: 5, ry: 5, krank: true, name: "Perineurale Zyste sakral", text: "Liquorisointens, glatt begrenzt." },
      { x: 71, y: 35, rx: 3, ry: 3, krank: true, name: "Perineurale Zyste neuroforaminal lumbal", text: "Multiple Zysten." },
      { x: 68, y: 43, rx: 3, ry: 3, krank: true, name: "Weitere perineurale Zyste", text: "Gleiches Signal." },
      { x: 55, y: 63, rx: 7, ry: 3, name: "Discus intervertebralis", text: "Regelrecht." },
    ],
  },
  "kavernom": {
    art: "mrkopf",
    ort: "MRT Schädel. Obere Reihe T2w, DWI, FLAIR sagittal; untere Reihe T1w, T1w nach Gadolinium, SWI.",
    normal: "Keine fokale Signalauslöschung.",
    marken: [
      { x: 12, y: 32, rx: 3, ry: 4, krank: true, name: "Läsion parietal rechts in T2w", text: "Popcornartig heterogenes Zentrum, hypointenser Hämosiderinsaum." },
      { x: 79.5, y: 83, rx: 4, ry: 5, krank: true, name: "Läsion in SWI", text: "Blooming-Artefakt, Läsion wirkt größer." },
      { x: 46, y: 83, rx: 3, ry: 4, krank: true, name: "Läsion in T1w nach Gadolinium", text: "Kein oder geringes Enhancement." },
      { x: 90, y: 16, rx: 3, ry: 4, krank: true, name: "Läsion in FLAIR", text: "Kein wesentliches perifokales Ödem." },
    ],
  },
  "dva": {
    art: "mrkopf",
    ort: "MRT Schädel, T1w nach Gadolinium, axial. Schnitthöhe Centrum semiovale.",
    normal: "Im Marklager keine erweiterten Venen.",
    marken: [
      { x: 59, y: 51, rx: 3.5, ry: 3.5, krank: true, name: "Drainierende Sammelvene im Marklager links", text: "Enhancement, radiär zulaufende Medullarvenen („caput medusae“). Normvariante, keine Resektion." },
      { x: 50, y: 30, rx: 2.5, ry: 14, name: "Interhemisphärenspalt", text: "Mittelständig." },
    ],
  },
  "normal-lymphknoten": {
    art: "histo",
    ort: "Lymphknoten, HE-Färbung, Übersicht.",
    normal: "Regelrechter Lymphknoten.",
    gewebe: [
      "Bindegewebige Kapsel mit darunterliegendem Randsinus.",
      "Dicht gelagerte Lymphozyten, umgeben von Fettgewebe.",
    ],
    kriterien: [
      "Milz: rote und weiße Pulpa, kein Randsinus. Tonsille: Plattenepithel mit Krypten. Thymus: Hassall-Körperchen, keine Follikel.",
    ],
    marken: [
      { x: 50, y: 45, rx: 28, ry: 25, name: "Lymphatisches Parenchym", text: "Dicht basophil, keine Granulome." },
      { x: 30, y: 13, rx: 14, ry: 5, name: "Kapsel", text: "Kollagenes Bindegewebe." },
      { x: 84, y: 38, rx: 5, ry: 18, name: "Randsinus", text: "Aufgelockerte Zone unter der Kapsel." },
    ],
  },
  "normal-lunge": {
    art: "histo",
    ort: "Lungenparenchym, HE-Färbung.",
    normal: "Regelrechte Alveolen.",
    gewebe: [
      "Zartes Netz aus dünnwandigen, lufthaltigen Räumen: Alveolen.",
      "Septen mit Kapillaren, einschichtiges flaches Alveolarepithel.",
    ],
    kriterien: [
      "Fettgewebe: leere Räume, aber zellulär begrenzt mit wandständigem Kern und ohne Kapillarseptum.",
    ],
    marken: [
      { x: 38, y: 48, rx: 16, ry: 15, name: "Alveolarlumen", text: "Leer, kein Exsudat." },
      { x: 52, y: 40, rx: 3, ry: 16, name: "Alveolarseptum", text: "Zart, keine Fibrose, keine Entzündung." },
      { x: 17, y: 50, rx: 4, ry: 30, name: "Wand eines Bronchiolus", text: "Angrenzend, Zellen dichter gelagert." },
    ],
  },
  "normal-arterie": {
    art: "histo",
    ort: "Muskuläre Arterie, Elastikafärbung.",
    normal: "Regelrechte Arterienwand.",
    gewebe: [
      "Dreischichtige Wand: Tunica intima, media und adventitia.",
      "Gewellte, durchgehende Membrana elastica interna: Arterie vom muskulären Typ.",
    ],
    kriterien: [
      "Vene: weites kollabiertes Lumen, dünne Media, keine durchgehende Elastica interna.",
    ],
    marken: [
      { x: 47, y: 48, rx: 17, ry: 14, name: "Lumen", text: "Offen." },
      { x: 45, y: 31, rx: 13, ry: 5, name: "Membrana elastica interna", text: "Durchgehend, girlandenförmig." },
      { x: 66, y: 65, rx: 9, ry: 8, name: "Tunica media", text: "Glatte Muskelzellen, keine Infiltrate." },
    ],
  },
  "normal-mamma": {
    art: "histo",
    ort: "Mamma, HE-Färbung, Übersicht und Vergrößerung mit englischer Beschriftung der Quelle.",
    normal: "Regelrechte terminale duktulolobuläre Einheit.",
    gewebe: [
      "Lobuli aus Azini in kollagenem Stroma.",
      "Zweireihiges Epithel: innen luminale Epithelzellen, außen Myoepithel.",
    ],
    kriterien: [
      "Prostata: fibromuskuläres Stroma und Corpora amylacea. Schweißdrüse: enge Knäuel, in Dermis gelegen.",
    ],
    marken: [
      { x: 43, y: 31, rx: 8, ry: 12, name: "Lobulus", text: "Azini in lockerem intralobulärem Stroma." },
      { x: 27, y: 73, rx: 14, ry: 15, name: "Azinus", text: "Luminale Zellen und Myoepithel getrennt erkennbar." },
      { x: 15, y: 32, rx: 9, ry: 7, name: "Interlobuläres Stroma", text: "Kollagenreich, zellarm." },
    ],
  },
  "normal-hoden": {
    art: "histo",
    ort: "Hodenbiopsie, HE-Färbung.",
    normal: "Regelrechte Spermatogenese.",
    gewebe: [
      "Dicht liegende, rund bis oval angeschnittene Tubuli seminiferi.",
      "Mehrschichtiges Keimepithel mit Reifung von basal nach luminal.",
    ],
    kriterien: [
      "Nebenhoden: glattes Lumen, zweireihiges Epithel mit Stereozilien.",
    ],
    marken: [
      { x: 48, y: 60, rx: 9, ry: 14, name: "Tubulus seminiferus", text: "Vollständige Zellreifung." },
      { x: 33, y: 45, rx: 7, ry: 7, name: "Interstitium", text: "Leydig-Zellen und Kapillaren, keine Tumorzellen." },
    ],
  },
  "normal-haut": {
    art: "histo",
    ort: "Felderhaut, HE-Färbung, Übersicht.",
    normal: "Regelrechte Haut.",
    gewebe: [
      "Mehrschichtiges verhorntes Plattenepithel mit Stratum corneum.",
      "Haarfollikel und Talgdrüsen: Felderhaut.",
    ],
    kriterien: [
      "Leistenhaut: dickes Stratum corneum, keine Haarfollikel.",
    ],
    marken: [
      { x: 80, y: 28, rx: 11, ry: 5, name: "Epidermis", text: "Ohne Spaltbildung, Zellverband intakt." },
      { x: 35, y: 45, rx: 13, ry: 13, name: "Dermis", text: "Kollagenfaserbündel." },
      { x: 65, y: 62, rx: 7, ry: 6, name: "Talgdrüse", text: "Seitlich am Haarfollikel." },
    ],
  },
  "kolonschleimhaut": {
    art: "histo",
    ort: "Kolonmukosa, HE-Färbung, Querschnitt.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Einschichtiges hochprismatisches Epithel: Gastrointestinaltrakt distal der Kardia.",
      "Keine Zotten, dafür glatte Oberfläche: Dünndarm ausgeschlossen.",
      "Gestreckte, parallele Krypten mit dicht stehenden Becherzellen: Kolon.",
    ],
    kriterien: [
      "Dünndarm: Zotten und Paneth-Zellen. Appendix: zirkuläre Lymphfollikel. Magen: Foveolae ohne Becherzellen.",
      "Kryptenverzweigung, Kryptenatrophie und basale Plasmozytose sprechen für eine chronisch-entzündliche Darmerkrankung.",
    ],
    schluss: "Parallele Krypten ohne Zotten mit Becherzellen beweisen Kolon. Keine Architekturstörung, keine Dysplasie.",
    marken: [
      { x: 38.5, y: 50, rx: 5.5, ry: 30, name: "Lieberkühn-Krypte", text: "Unverzweigt, reicht bis zur Muscularis mucosae." },
      { x: 28, y: 27, rx: 13, ry: 5, name: "Oberflächenepithel", text: "Einschichtig hochprismatisch mit Mikrovilli." },
      { x: 23.5, y: 52, rx: 2.5, ry: 14, name: "Lamina propria mucosae", text: "Plasmazellen und Lymphozyten in physiologischer Zahl." },
      { x: 26, y: 90, rx: 13, ry: 4.5, name: "Muscularis mucosae", text: "Infiltration dieser Schicht definiert im Kolon das invasive Karzinom." },
    ],
  },
  "trachea-histo": {
    art: "histo",
    ort: "Trachea, HE-Färbung, Querschnitt, Übersicht.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Weitlumiges Hohlorgan mit offenem Lumen.",
      "Hyaline Knorpelspange in der Wand, nach dorsal offen: Trachea.",
      "Respiratorisches Epithel: mehrreihig hochprismatisch mit Kinozilien und Becherzellen.",
    ],
    kriterien: [
      "Bronchus: unregelmäßige Knorpelplatten und zirkuläre glatte Muskulatur. Bronchiolus: weder Knorpel noch Drüsen. Ösophagus: Plattenepithel, keine Knorpelspange.",
    ],
    schluss: "Durchgehende, dorsal offene Knorpelspange plus Flimmerepithel sind für die Trachea beweisend.",
    marken: [
      { x: 59, y: 81, rx: 14, ry: 3.5, name: "Hyaliner Knorpel", text: "Hufeisenförmige Spange, hält das Lumen offen." },
      { x: 59, y: 76, rx: 14, ry: 1.8, name: "Tunica mucosa respiratoria", text: "Mehrreihiges Flimmerepithel." },
      { x: 55, y: 40, rx: 22, ry: 22, name: "Lumen", text: "Weit, frei." },
      { x: 59, y: 89, rx: 14, ry: 2.5, name: "Tunica adventitia", text: "Lockeres Bindegewebe." },
    ],
  },
  "bronchiolus": {
    art: "histo",
    ort: "Lunge, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zartwandige lufthaltige Räume in der Umgebung: Lungenparenchym.",
      "Leitender Atemweg ohne Knorpel und ohne seromuköse Drüsen: Bronchiolus.",
      "Zirkuläre glatte Muskulatur, sternförmig gefältelte Schleimhaut.",
    ],
    kriterien: [
      "Bronchus: Knorpel und Drüsen. Bronchiolus respiratorius: Alveolen in der Wand.",
    ],
    schluss: "Fehlender Knorpel bei erhaltener Muskelschicht grenzt den Bronchiolus vom Bronchus ab.",
    marken: [
      { x: 46, y: 54, rx: 12, ry: 15, name: "Bronchiolus", text: "Iso- bis hochprismatisches Epithel, zunehmend Club-Zellen statt Becherzellen." },
      { x: 82, y: 45, rx: 13, ry: 15, name: "Alveolen", text: "Pneumozyten Typ I und II, zarte Septen." },
      { x: 95, y: 17, rx: 4.5, ry: 6, name: "Pulmonalarterienast", text: "Verläuft peribronchial, Venen intersegmental." },
    ],
  },
  "schilddruese-histo": {
    art: "histo",
    ort: "Glandula thyroidea vom Pferd. Beschriftung: 1 Follikel mit Kolloid, 2 Follikelepithel, 3 Endothelzellen.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Endokrine Drüse ohne Ausführungsgänge.",
      "Runde Follikel mit homogenem eosinophilem Inhalt: Kolloid, pathognomonisch für die Schilddrüse.",
      "Einschichtiges Follikelepithel.",
    ],
    kriterien: [
      "Laktierende Mamma: Azini mit Fettvakuolen und Myoepithel. Nebenschilddrüse: solide Zellverbände ohne Kolloid.",
    ],
    schluss: "Kolloidgefüllte Follikel mit einschichtigem Epithel sind für die Schilddrüse beweisend.",
    marken: [
      { x: 20, y: 52, rx: 10, ry: 25, name: "Kolloid", text: "Thyreoglobulinspeicher, Randspalt als Fixationsartefakt." },
      { x: 33, y: 52, rx: 2.5, ry: 9, name: "Follikelepithel", text: "Isoprismatisch. Hochprismatisch bei Aktivierung, flach in Ruhe." },
      { x: 48, y: 44, rx: 4, ry: 6, name: "Endothelzellen im Interstitium", text: "Dichtes Kapillarnetz. C-Zellen liegen parafollikulär, sind ohne Immunhistochemie kaum abgrenzbar." },
    ],
  },
  "thymus-histo": {
    art: "histo",
    ort: "Thymus, HE-Färbung, Übersicht, juveniles Organ.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Lymphatisches Organ durch dichte basophile Zellen.",
      "Lobulierung mit dunkler Rinde und hellem Mark.",
      "Keine Lymphfollikel, kein Randsinus: Thymus.",
    ],
    kriterien: [
      "Lymphknoten: Follikel und Randsinus. Milz: weiße und rote Pulpa. Tonsille: Epithelkrypten.",
    ],
    schluss: "Rinden-Mark-Gliederung ohne Follikel beweist den Thymus, Hassall-Körperchen sichern ihn.",
    marken: [
      { x: 50, y: 37, rx: 18, ry: 14, name: "Medulla", text: "Zellärmer, Hassall-Körperchen." },
      { x: 45, y: 76, rx: 14, ry: 6, name: "Cortex", text: "Dicht gelagerte Thymozyten." },
      { x: 35, y: 21, rx: 20, ry: 4, name: "Interlobuläres Septum", text: "Bindegewebig." },
      { x: 8, y: 55, rx: 9, ry: 10, name: "Gefäß", text: "Im Septum verlaufend." },
    ],
  },
  "parotis-histo": {
    art: "histo",
    ort: "Glandula parotidea, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Exokrine Drüse mit Läppchen und Ausführungsgängen.",
      "Ausschließlich seröse Azini: basophiles Zytoplasma, runder basaler Kern.",
      "Streifenstücke und Schaltstücke vorhanden: Speicheldrüse, nicht Pankreas.",
    ],
    kriterien: [
      "Glandula submandibularis: gemischt seromukös mit Ebner-Halbmonden. Glandula sublingualis: überwiegend mukös. Pankreas: zentroazinäre Zellen und Langerhans-Inseln, keine Streifenstücke.",
    ],
    schluss: "Rein seröse Azini mit Streifenstücken beweisen die Parotis.",
    marken: [
      { x: 81, y: 32, rx: 11, ry: 15, name: "Seröse Azini", text: "Zymogengranula apikal." },
      { x: 50, y: 15, rx: 11, ry: 14, name: "Ductus interlobularis", text: "Mehrreihiges Epithel." },
      { x: 22, y: 58, rx: 11, ry: 14, name: "Weiterer Ausführungsgang", text: "Im interlobulären Septum." },
      { x: 50, y: 48, rx: 9, ry: 8, name: "Interlobuläres Bindegewebe", text: "Führt Gefäße und Nerven." },
    ],
  },
  "langerhans-insel": {
    art: "histo",
    ort: "Pankreas, Immunhistochemie, Insulin blau und Glukagon rot.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Blasses exokrines Drüsenparenchym mit abgegrenztem Zellverband: Pankreas mit Langerhans-Insel.",
      "Hormonnachweis sichert die endokrine Funktion.",
    ],
    kriterien: [
      "Neuroendokriner Tumor: Verlust der geordneten Zellverteilung. Insulitis bei Diabetes mellitus Typ 1: lymphozytäres Infiltrat, Verlust der B-Zellen.",
    ],
    schluss: "Geordnete Verteilung von A- und B-Zellen entspricht einer normalen Insel.",
    marken: [
      { x: 57, y: 45, rx: 21.5, ry: 31, name: "Langerhans-Insel", text: "1 bis 2 % des Pankreasvolumens." },
      { x: 52, y: 27, rx: 8, ry: 7, name: "B-Zellen", text: "Insulin und C-Peptid, größter Zellanteil." },
      { x: 71, y: 27, rx: 3, ry: 6, name: "A-Zellen", text: "Glukagon, überwiegend peripher." },
      { x: 14, y: 48, rx: 11, ry: 17, name: "Exokrines Pankreas", text: "Seröse Azini mit zentroazinären Zellen." },
    ],
  },
  "nebenhoden-histo": {
    art: "histo",
    ort: "Epididymis, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Glatt begrenztes, rundes Lumen.",
      "Zweireihiges hochprismatisches Epithel mit Haupt- und Basalzellen.",
      "Lange apikale Stereozilien: Ductus epididymidis.",
    ],
    kriterien: [
      "Ductuli efferentes: wellenförmiges Lumen. Ductus deferens: dreischichtige kräftige Muskularis. Tubuli seminiferi: mehrschichtiges Keimepithel.",
    ],
    schluss: "Glattes Lumen, zweireihiges Epithel und Stereozilien beweisen den Nebenhoden.",
    marken: [
      { x: 63, y: 40, rx: 7, ry: 18, name: "Lumen", text: "Glatt begrenzt." },
      { x: 42, y: 38, rx: 5, ry: 12, name: "Zweireihiges Epithel", text: "Hauptzellen hoch, Basalzellen klein." },
      { x: 24, y: 75, rx: 9, ry: 15, name: "Stereozilien", text: "Unbewegliche Mikrovilli, Resorption." },
      { x: 85, y: 85, rx: 7, ry: 5, name: "Blutgefäß", text: "Erythrozyten intraluminal." },
    ],
  },
  "hodenkanaelchen": {
    art: "histo",
    ort: "Testis, HE-Färbung, Tubulus seminiferus.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Tubuläre Struktur mit mehrschichtigem Keimepithel.",
      "Von basal nach luminal kleiner werdende Kerne: Spermatogenese.",
    ],
    kriterien: [
      "Nebenhoden: zweireihiges Epithel mit Stereozilien. Germinalzellneoplasie in situ: große Zellen mit hellem Zytoplasma entlang der Basalmembran, keine Reifung.",
    ],
    schluss: "Vollständige Reifungsreihe schließt einen Reifungsarrest und eine Germinalzellneoplasie in situ im Anschnitt aus.",
    marken: [
      { x: 84.5, y: 42, rx: 3.5, ry: 12, name: "Spermatogonien", text: "Basal, mitotisch aktiv." },
      { x: 71, y: 58, rx: 5, ry: 9, name: "Spermatiden", text: "Adluminal, haploid, kleine dichte Kerne." },
      { x: 48, y: 60, rx: 12, ry: 17, name: "Lumen", text: "Abgabe der Spermien." },
      { x: 92, y: 16, rx: 7, ry: 11, name: "Interstitium", text: "Leydig-Zellen, Testosteronbildung." },
    ],
  },
  "oozyte-follikel": {
    art: "histo",
    ort: "Ovar, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zellreiches spindelzelliges Stroma: Ovar.",
      "Große Oozyte mit Zona pellucida, umgeben von mehrschichtigen Granulosazellen: Sekundärfollikel.",
    ],
    kriterien: [
      "Primordialfollikel: einschichtig flach. Primärfollikel: einschichtig isoprismatisch. Tertiärfollikel: Antrum folliculi.",
    ],
    schluss: "Mehrschichtige Granulosa ohne Antrum entspricht dem Sekundärfollikel.",
    marken: [
      { x: 46, y: 59, rx: 15, ry: 24, name: "Oozyte", text: "Primäre Oozyte, arretiert im Diplotän der Meiose I." },
      { x: 31, y: 59, rx: 2, ry: 12, name: "Zona pellucida", text: "Glykoproteinhülle, Spermienbindung über ZP-Glykoproteine." },
      { x: 20, y: 58, rx: 7, ry: 20, name: "Stratum granulosum", text: "Aromatase, Östrogenbildung." },
      { x: 90, y: 65, rx: 8, ry: 22, name: "Ovarialstroma", text: "Spindelzellig, Theka interna follikelnah." },
    ],
  },
  "brunner-druesen": {
    art: "histo",
    ort: "Duodenum, HE-Färbung, Übersicht.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zotten: Dünndarm.",
      "Muköse Drüsen in der Submukosa: Glandulae duodenales, nur im Duodenum.",
    ],
    kriterien: [
      "Jejunum: hohe Kerckring-Falten ohne submuköse Drüsen. Ileum: Peyer-Plaques. Ösophagus: submuköse Drüsen, aber Plattenepithel.",
    ],
    schluss: "Zotten plus submuköse Drüsen beweisen das Duodenum.",
    marken: [
      { x: 50, y: 78, rx: 14, ry: 12, name: "Brunner-Drüsen", text: "Submukös, bikarbonatreiches Sekret, Urogastron." },
      { x: 63, y: 48, rx: 12, ry: 10, name: "Zotten", text: "Resorptionsepithel mit Becherzellen." },
      { x: 16, y: 65, rx: 11, ry: 20, name: "Tunica muscularis", text: "Zirkuläre und longitudinale Schicht." },
    ],
  },
  "peyer-plaques": {
    art: "histo",
    ort: "Ileum, HE-Färbung, Übersicht.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zotten: Dünndarm.",
      "Aggregierte Lymphfollikel in Lamina propria und Submukosa: Peyer-Plaques, also Ileum.",
    ],
    kriterien: [
      "Appendix: Follikel, aber keine Zotten. Kolon: keine Zotten, nur Solitärfollikel. Duodenum: Brunner-Drüsen.",
    ],
    schluss: "Zotten plus Follikelaggregate beweisen das Ileum.",
    marken: [
      { x: 74, y: 59, rx: 6.5, ry: 16, name: "Aggregierte Lymphfollikel", text: "MALT mit M-Zellen im Deckepithel." },
      { x: 50, y: 45, rx: 9, ry: 15, name: "Zotten", text: "Schlank, zahlreiche Becherzellen." },
      { x: 84, y: 50, rx: 3.5, ry: 28, name: "Tunica muscularis", text: "Innen zirkulär, außen longitudinal." },
    ],
  },
  "leberlaeppchen": {
    art: "histo",
    ort: "Hepar, Trichromfärbung, Kollagen türkis. Beschriftung: 1 Arterie, 2 Pfortaderast, 3 Gallengang.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Radiär verlaufende Hepatozytentrabekel mit dazwischenliegenden Sinusoiden.",
      "Glisson-Trias aus Arterie, Vene und Gallengang: Leber.",
    ],
    kriterien: [
      "Zirrhose: bindegewebige Septen und Regeneratknoten. Nebennierenrinde: Trabekel ohne Glisson-Trias.",
    ],
    schluss: "Glisson-Trias mit radiären Trabekeln beweist die Leber. Kollagen nur portal: keine Fibrose.",
    marken: [
      { x: 43, y: 53, rx: 8, ry: 15, name: "V. interlobularis", text: "Größtes Lumen der Trias." },
      { x: 54, y: 28, rx: 4, ry: 7, name: "A. interlobularis", text: "Klein, muskelkräftig." },
      { x: 50, y: 39, rx: 3, ry: 5, name: "Ductus interlobularis", text: "Isoprismatisches Epithel." },
      { x: 82, y: 50, rx: 12, ry: 20, name: "Hepatozytentrabekel", text: "Einreihig, dazwischen Sinusoide mit Disse-Raum." },
    ],
  },
  "antrum-schleimhaut": {
    art: "histo",
    ort: "Magenantrum, HE-Färbung, rechts unten Ausschnittsvergrößerung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Foveoläres hochprismatisches Epithel ohne Becherzellen: Magen.",
      "Tiefe Foveolae, etwa die Hälfte der Schleimhautdicke: Antrum und Pylorus.",
      "Gewundene muköse Drüsen ohne Haupt- und Belegzellen.",
    ],
    kriterien: [
      "Korpus und Fundus: kurze Foveolae, gestreckte Drüsen mit Beleg- und Hauptzellen. Intestinale Metaplasie: Becherzellen.",
    ],
    schluss: "Tiefe Foveolae plus muköse Drüsen beweisen das Antrum.",
    marken: [
      { x: 46, y: 22, rx: 6, ry: 16, name: "Foveola gastrica", text: "Schleimbildendes Oberflächenepithel." },
      { x: 28, y: 67, rx: 15, ry: 9, name: "Glandulae pyloricae", text: "Mukös, eingestreute gastrinbildende G-Zellen." },
      { x: 28, y: 87, rx: 20, ry: 6, name: "Lamina muscularis mucosae", text: "Grenze zur Submukosa." },
      { x: 79, y: 80, rx: 19, ry: 18, name: "Vergrößerung der Drüsen", text: "Helles muzinreiches Zytoplasma, basaler Kern." },
    ],
  },
  "eileiter-histo": {
    art: "histo",
    ort: "Tuba uterina, Ampulla, HE-Färbung, Querschnitt.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Hohlorgan mit stark verzweigten Schleimhautfalten, Lumen labyrinthartig ausgefüllt.",
      "Einschichtiges hochprismatisches Epithel mit Kinozilien und Sekretzellen.",
    ],
    kriterien: [
      "Gallenblase: keine Kinozilien, keine Muscularis mucosae. Bläschendrüse: Falten mit Kammerung, kräftige Muskularis. Isthmus tubae: weniger Falten, dicke Muskularis.",
    ],
    schluss: "Hochverzweigte Falten plus dünne Muskularis entsprechen der Ampulla tubae uterinae.",
    marken: [
      { x: 45, y: 50, rx: 20, ry: 20, name: "Plicae tubariae", text: "Zilienbesetzte und sezernierende Zellen (peg cells)." },
      { x: 6, y: 47, rx: 5, ry: 18, name: "Tunica muscularis", text: "Dünn im Bereich der Ampulla." },
      { x: 11, y: 79, rx: 5, ry: 4, name: "Gefäß", text: "In der Subserosa." },
    ],
  },
  "purkinje-zelle": {
    art: "histo",
    ort: "Cerebellum, Silberimprägnation.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Dreischichtige Rinde: Molekular-, Purkinje- und Körnerschicht: Kleinhirn.",
      "Große birnenförmige Perikaryen in einer Reihe.",
    ],
    kriterien: [
      "Großhirnrinde: sechsschichtig mit Pyramidenzellen. Hippocampus: dreischichtig mit Pyramidenzellband.",
    ],
    schluss: "Purkinje-Zellreihe zwischen Molekular- und Körnerschicht beweist die Kleinhirnrinde.",
    marken: [
      { x: 68, y: 19, rx: 8, ry: 5, name: "Purkinje-Zelle", text: "GABAerg, einziges Efferenzneuron der Kleinhirnrinde." },
      { x: 68, y: 44, rx: 8, ry: 5, name: "Weitere Purkinje-Zelle", text: "Einreihige Anordnung." },
      { x: 45, y: 42, rx: 13, ry: 9, name: "Dendritenbaum", text: "Verzweigt in der Molekularschicht." },
      { x: 91, y: 60, rx: 7, ry: 22, name: "Stratum granulosum", text: "Dicht gelagerte Körnerzellen." },
    ],
  },
  "hyaliner-knorpel": {
    art: "histo",
    ort: "Hyaliner Knorpel, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zellen in Lakunen, eingebettet in reichlich homogene Matrix: Knorpel.",
      "Fasern lichtmikroskopisch maskiert: hyaliner Typ.",
    ],
    kriterien: [
      "Elastischer Knorpel: Fasern in Elastikafärbung. Faserknorpel: sichtbares Kollagen Typ I, wenige Zellen. Knochen: Lamellen, Kanalikuli, Gefäße.",
    ],
    schluss: "Homogene Matrix und isogene Gruppen beweisen hyalinen Knorpel.",
    marken: [
      { x: 54.5, y: 41, rx: 4, ry: 6, name: "Isogene Gruppe", text: "Chondrozyten einer Mutterzelle, mit Territorium als Chondron." },
      { x: 62, y: 37, rx: 4, ry: 6, name: "Lakune", text: "Schrumpfungsspalt." },
      { x: 19, y: 50, rx: 5, ry: 6, name: "Interterritorium", text: "Kollagen Typ II, Proteoglykane." },
    ],
  },
  "elastischer-knorpel": {
    art: "histo",
    ort: "Elastischer Knorpel, Elastikafärbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Chondrozyten in Lakunen: Knorpel.",
      "Dichtes Netz schwarz gefärbter Fasern: elastischer Typ.",
    ],
    kriterien: [
      "Vorkommen: Ohrmuschel, äußerer Gehörgang, Epiglottis, Tuba auditiva. Hyaliner Knorpel: keine anfärbbaren elastischen Fasern.",
    ],
    schluss: "Elastische Fasern in der Knorpelmatrix sichern den Typ.",
    marken: [
      { x: 43, y: 50, rx: 12, ry: 14, name: "Elastischer Knorpel", text: "Interterritoriale elastische Fasern." },
      { x: 50, y: 71, rx: 35, ry: 6, name: "Perichondrium", text: "Ernährung durch Diffusion." },
      { x: 17, y: 35, rx: 9, ry: 14, name: "Univakuoläres Fettgewebe", text: "Wandständige Kerne." },
      { x: 40, y: 87, rx: 11, ry: 6, name: "Drüsen", text: "Seromuköse Endstücke, vereinbar mit Epiglottis." },
    ],
  },
  "meissner-koerperchen": {
    art: "histo",
    ort: "Leistenhaut, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Mehrschichtiges verhorntes Plattenepithel: Haut.",
      "Breites Stratum corneum ohne Haarfollikel: Leistenhaut.",
    ],
    kriterien: [
      "Vater-Pacini-Körperchen: subkutan, zwiebelschalenartig, Vibration. Merkel-Zellen: im Stratum basale, Druck. Ruffini-Körperchen: Dehnung.",
    ],
    schluss: "Lage in der Papille plus quer gestapelte Lamellenzellen beweisen das Meissner-Körperchen.",
    marken: [
      { x: 51.5, y: 42, rx: 4.5, ry: 8, name: "Meissner-Tastkörperchen", text: "In der dermalen Papille, gestapelte Schwann-Zellen, RA-Mechanorezeptor." },
      { x: 55, y: 23, rx: 35, ry: 8, name: "Stratum corneum", text: "Kernlos, orthokeratotisch." },
      { x: 72, y: 45, rx: 7, ry: 5, name: "Stratum spinosum", text: "Interzelluläre Desmosomen." },
      { x: 60, y: 80, rx: 25, ry: 12, name: "Dermis", text: "Stratum papillare und reticulare." },
    ],
  },
  "spinalganglion": {
    art: "histo",
    ort: "Spinalganglion, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Große runde Perikaryen in Gruppen, dazwischen Nervenfaserbündel: Ganglion.",
      "Zentraler Kern und kompletter Kranz aus Satellitenzellen: sensibles Ganglion.",
    ],
    kriterien: [
      "Vegetatives Ganglion: multipolare, kleinere Zellen, exzentrischer Kern, lückenhafte Mantelzellen.",
    ],
    schluss: "Gruppierte, runde Neurone mit zentralem Kern beweisen das Spinalganglion.",
    marken: [
      { x: 26, y: 62, rx: 8, ry: 14, name: "Pseudounipolare Ganglienzellen", text: "Rund, Nukleolus prominent." },
      { x: 78, y: 50, rx: 16, ry: 30, name: "Nervenfaserbündel", text: "Myelinisiert, wellenförmig." },
      { x: 12, y: 32, rx: 7, ry: 11, name: "Ganglienzellgruppe", text: "Von Mantelzellen umgeben." },
    ],
  },
  "sarkoidose-histo": {
    art: "histo", normalbild: ["normal-lymphknoten"],
    ort: "Lymphknoten, HE-Färbung.",
    normal: "Dicht lymphozytäres Parenchym mit Follikeln, Sinus frei.",
    gewebe: [
      "Dichtes Band kleiner basophiler Lymphozyten in der Peripherie: lymphatisches Gewebe.",
      "Kein Epithel, keine Drüsen: Lymphknoten, dessen Parenchym weitgehend ersetzt ist.",
    ],
    atypien: [
      "Architektur: dicht gepackte, uniforme Granulome verdrängen die Lymphknotenstruktur.",
      "Zellen: aktivierte Makrophagen (Epitheloidzellen), Langhans-Riesenzellen möglich, spärlicher Lymphozytensaum.",
      "Keine Atypien, keine zentrale Nekrose.",
    ],
    kriterien: [
      "Nicht verkäsende epitheloidzellige Granulome.",
      "Passende klinisch-radiologische Konstellation, etwa bihiläre Lymphadenopathie.",
      "Ausschluss anderer granulomatöser Ursachen: Ziehl-Neelsen, PAS und Grocott negativ.",
    ],
    schluss: "Uniforme, „nackte“ Granulome ohne Nekrose passen zur Sarkoidose. Tuberkulose zeigt zentrale Verkäsung, Morbus Crohn lockere Granulome im Darm, Berylliose ist histologisch identisch. Die Histologie allein beweist die Diagnose nicht.",
    marken: [
      { x: 22, y: 38, rx: 12, ry: 14, krank: true, name: "Epitheloidzelliges Granulom", text: "Scharf begrenzt, blasses eosinophiles Zytoplasma, längliche Kerne." },
      { x: 60, y: 38, rx: 15, ry: 22, krank: true, name: "Konfluierende Granulome", text: "Zentral keine Verkäsung." },
      { x: 90, y: 40, rx: 7, ry: 24, name: "Residuelles lymphatisches Parenchym", text: "Schmaler Lymphozytensaum, „nackte Granulome“." },
    ],
  },
  "barrett-oesophagus": {
    art: "histo",
    ort: "Ösophagusbiopsie, Alcianblau-Färbung mit Gegenfärbung, starke Vergrößerung. Saures Muzin färbt sich blau.",
    normal: "Mehrschichtiges unverhorntes Plattenepithel.",
    gewebe: [
      "Das Bild zeigt einschichtiges hochprismatisches Schleimepithel. Morphologisch allein entspricht das Magen- oder Darmschleimhaut, nicht Ösophagus.",
      "Die Zuordnung zum Ösophagus beruht auf dem Entnahmeort: endoskopisch lachsfarbene Schleimhaut oral des ösophagogastralen Übergangs.",
      "Histologische Hinweise auf Ösophagus wären submuköse Drüsen, deren Ausführungsgänge, Plattenepithelinseln oder eine verdoppelte Muscularis mucosae. Im Ausschnitt nicht enthalten.",
    ],
    atypien: [
      "Architektur: Drüsenschläuche regelmäßig, kein kribriformes Muster, kein Rücken-an-Rücken.",
      "Zytologie: Kerne basal, Polarität erhalten, keine ausgeprägte Hyperchromasie oder Pleomorphie. Im Ausschnitt kein Hinweis auf hochgradige Dysplasie.",
      "Muzin der Becherzellen ist sauer und daher blau. Das neutrale foveoläre Muzin bleibt ungefärbt, deshalb ist diese Färbung hier so aussagekräftig.",
    ],
    kriterien: [
      "Endoskopisch Zylinderepithel oral des ösophagogastralen Übergangs.",
      "Histologisch spezialisiertes intestinales Epithel mit Becherzellen (in Deutschland und den USA gefordert, in Großbritannien genügt Zylinderepithel).",
      "Graduierung der Neoplasie: keine, niedriggradig oder hochgradig. Entscheidet über Ablation und Kontrollintervall.",
    ],
    schluss: "Becherzellen kommen weder im Ösophagus noch im normalen Magen vor. Becherzellhaltiges Zylinderepithel an dieser Entnahmestelle beweist die intestinale Metaplasie, also Barrett-Ösophagus.",
    marken: [
      { x: 23.5, y: 12.5, rx: 3, ry: 3.5, krank: true, name: "Becherzelle", text: "Alcianblau-positive, runde Muzinvakuole, verdrängt den Kern nach basal." },
      { x: 28, y: 50, rx: 3.5, ry: 3.5, krank: true, name: "Weitere Becherzelle", text: "Verstreut zwischen foveolären Zellen." },
      { x: 55, y: 25, rx: 14, ry: 8, krank: true, name: "Metaplastisches Zylinderepithel", text: "Ersetzt das Plattenepithel, Kerne basal ausgerichtet." },
      { x: 72, y: 58, rx: 13, ry: 12, name: "Lamina propria", text: "Kapillaren, Lymphozyten und Plasmazellen." },
    ],
  },
  "riesenzellarteriitis": {
    art: "histo", normalbild: ["normal-arterie"],
    ort: "Zerebrale Arterie, Elastikafärbung, Querschnitt. Klassischer Biopsieort wäre die A. temporalis superficialis.",
    normal: "Zarte Intima, durchgehende Membrana elastica interna.",
    gewebe: [
      "Rundes Gefäß mit dreischichtiger Wand und kräftiger Media: muskuläre Arterie.",
      "Welche Arterie vorliegt, verrät nur der Entnahmeort: hier ein zerebrales Gefäß. Zerebrale Arterien besitzen keine Membrana elastica externa.",
    ],
    atypien: [
      "Granulomatöse Entzündung an der Intima-Media-Grenze mit T-Lymphozyten und Makrophagen.",
      "Mehrkernige Riesenzellen in etwa der Hälfte der Fälle, für die Diagnose nicht zwingend.",
      "Fragmentation der Membrana elastica interna.",
    ],
    kriterien: [
      "Panarteriitis mit mononukleärem Infiltrat, Mediabetonung.",
      "Elastikafragmentation und Intimahyperplasie.",
      "Segmentaler Befall („skip lesions“): Biopsat mindestens 1 cm, Negativbefund schließt nicht aus.",
    ],
    schluss: "Granulomatöse Panarteriitis einer großen bis mittelgroßen Arterie mit Elastikaverlust bei Alter über 50 Jahren entspricht der Riesenzellarteriitis. Bei rein zerebralem Befall ist die primäre ZNS-Vaskulitis abzugrenzen. Takayasu: jünger, Aorta. Polyarteriitis nodosa: fibrinoide Nekrose, keine Riesenzellen.",
    marken: [
      { x: 42, y: 62, rx: 9, ry: 8, krank: true, name: "Hochgradig stenosiertes Lumen", text: "Folge ist eine Ischämie, hier zerebral, bei Befall der Aa. ciliares posteriores des N. opticus." },
      { x: 61, y: 52, rx: 11, ry: 18, krank: true, name: "Konzentrische Intimahyperplasie", text: "Myofibroblastenproliferation." },
      { x: 61, y: 26, rx: 8, ry: 7, krank: true, name: "Transmurales Infiltrat mit Elastikadestruktion", text: "Membrana elastica interna unterbrochen." },
      { x: 11.5, y: 76, rx: 4.5, ry: 7, name: "Begleitgefäß", text: "Unauffällige Wand." },
    ],
  },
  "kimmelstiel-wilson": {
    art: "histo",
    ort: "Nierenrinde, Routinefärbung.",
    normal: "Mesangiale Matrix schmal, Kapillaren offen.",
    gewebe: [
      "Runde Kapillarknäuel im Bowman-Kapselraum: Glomeruli, also Nierenrinde.",
      "Umgebende Tubuli mit isoprismatischem Epithel.",
    ],
    atypien: [
      "Noduläre mesangiale Sklerose, zentral kernarm, periphere Kapillarlumina.",
      "Verdickung der glomerulären Basalmembran, arterioläre Hyalinose.",
      "Keine Zellproliferation, keine Halbmonde.",
    ],
    kriterien: [
      "Klasse III der diabetischen Nephropathie nach Tervaert: mindestens ein sicherer Kimmelstiel-Wilson-Nodulus, unter 50 % globale Sklerose.",
      "PAS- und silberpositive Noduli, Kongorot negativ.",
      "Anamnestisch Diabetes mellitus, häufig diabetische Retinopathie.",
    ],
    schluss: "PAS-positive, kongorotnegative Noduli bei Diabetes sichern die noduläre diabetische Glomerulosklerose. Amyloidose: kongorotpositiv, silbernegativ. Leichtkettenerkrankung: Leichtkettenrestriktion in der Immunfluoreszenz.",
    marken: [
      { x: 10, y: 45, rx: 6, ry: 9, krank: true, name: "Kimmelstiel-Wilson-Nodulus", text: "Kernarmer eosinophiler mesangialer Knoten." },
      { x: 24, y: 34, rx: 8, ry: 9, krank: true, name: "Weiterer Nodulus", text: "Lamellierte Matrixvermehrung." },
      { x: 75, y: 61, rx: 7, ry: 7, krank: true, name: "Nodulus im zweiten Glomerulus", text: "Kapillaren nach peripher verdrängt." },
      { x: 52, y: 82, rx: 8, ry: 9, name: "Tubulus", text: "Epithel erhalten." },
      { x: 47.5, y: 61, rx: 5.5, ry: 8, name: "Arteriole", text: "Erythrozyten intraluminal. Hyalinose von Vas afferens und efferens ist typisch." },
    ],
  },
  "rpgn-halbmond": {
    art: "histo",
    ort: "Nierenbiopsie, HE-Färbung.",
    normal: "Bowman-Kapselraum frei, parietales Epithel einschichtig.",
    gewebe: [
      "Rundes Kapillarknäuel mit Bowman-Kapsel: Glomerulus.",
      "Angrenzende Tubuli: Nierenrinde.",
    ],
    atypien: [
      "Extrakapilläre Proliferation mit mehr als zwei Zelllagen im Kapselraum, Kompression des Kapillarknäuels.",
      "Übergang zellulär, fibrozellulär, fibrös mit zunehmender Chronizität.",
    ],
    kriterien: [
      "Halbmonde in über 50 % der Glomeruli.",
      "Immunfluoreszenz: linear (Anti-GBM), granulär (Immunkomplexe) oder pauci-immun (ANCA).",
      "Klinisch rasch progredienter Kreatininanstieg über Tage bis Wochen.",
    ],
    schluss: "Der Halbmond belegt die extrakapilläre Glomerulonephritis. Die Ursache klärt erst die Immunfluoreszenz mit ANCA- und Anti-GBM-Serologie.",
    marken: [
      { x: 60, y: 64, rx: 22, ry: 30, krank: true, name: "Glomerulus", text: "Kapselraum weitgehend obliteriert." },
      { x: 58, y: 40, rx: 16, ry: 6, krank: true, name: "Zellulärer Halbmond", text: "Mehrschichtige Proliferation von Parietalepithel und Makrophagen." },
      { x: 42, y: 18, rx: 12, ry: 12, krank: true, name: "Interstitielles Infiltrat", text: "Dicht lymphozytär." },
      { x: 89, y: 19, rx: 5.5, ry: 8, name: "Tubulus", text: "Unauffällig." },
    ],
  },
  "klarzelliges-nzk": {
    art: "histo",
    ort: "Nierentumor, HE-Färbung.",
    normal: "Glomeruli und eosinophile Tubuli.",
    gewebe: [
      "Normale Nierenarchitektur fehlt, keine Glomeruli, keine Tubuli.",
      "Zuordnung über Tumormorphologie: klarzellige Alveolen mit sinusoidalem Gefäßnetz.",
    ],
    atypien: [
      "Architektur: solid-alveoläre Nester, umgeben von zarten Sinusoiden.",
      "Zytologie: scharfe Zellgrenzen, zentrale runde Kerne, geringe Pleomorphie, keine Mitosen im Ausschnitt.",
    ],
    kriterien: [
      "Klares Zytoplasma plus „chicken-wire“-Gefäßmuster.",
      "Immunhistochemie: PAX8, CD10 und CAIX (membranös zirkulär) positiv, CK7 meist negativ.",
      "Molekular: Inaktivierung von VHL auf 3p.",
      "Graduierung nach WHO/ISUP anhand der Nukleolen.",
    ],
    schluss: "Klarzellige Nester mit sinusoidalem Gefäßnetz ohne Papillen sprechen für das klarzellige Nierenzellkarzinom. Chromophob: pflanzenzellartige Membranen, perinukleärer Halo. Papillär: fibrovaskuläre Papillen, Schaumzellen.",
    marken: [
      { x: 35, y: 47, rx: 5, ry: 7, krank: true, name: "Klarzellige Tumorzelle", text: "Optisch leeres Zytoplasma, Lipide und Glykogen herausgelöst." },
      { x: 22, y: 78, rx: 5, ry: 10, krank: true, name: "Fein verzweigtes Kapillarnetz", text: "VEGF-Überexpression durch VHL-Verlust." },
      { x: 89, y: 58, rx: 7, ry: 10, krank: true, name: "Tumorzellkerne", text: "Klein, rund, Nukleolen unauffällig: niedriger ISUP-Grad." },
    ],
  },
  "papillaeres-sd-karzinom": {
    art: "histo",
    ort: "Zytologischer Ausstrich von der Tumorschnittfläche einer Thyreoidektomie, HE-Schnellfärbung, 1000-fach.",
    normal: "Kohäsive Monolayer mit kleinen runden Kernen und Kolloid.",
    gewebe: [
      "Zellverbände ohne Gewebearchitektur: Zytologie, die Organzuordnung beruht auf dem Entnahmeort.",
      "Epitheliale Verbände mit mäßig Zytoplasma: Thyreozyten.",
    ],
    atypien: [
      "Architektur: zellreiche, dichte Verbände.",
      "Kernmerkmale: Vergrößerung, Überlappung, Kernfurchen, intranukleäre Zytoplasmaeinschlüsse, pulvriges Chromatin.",
    ],
    kriterien: [
      "Die Diagnose stützt sich auf Kernmerkmale, nicht auf Papillen.",
      "Bethesda-Kategorie VI: maligne; bei unvollständigen Merkmalen V: malignitätsverdächtig.",
      "Unterstützend: BRAF-V600E-Mutation. Psammomkörper möglich.",
    ],
    schluss: "Vollständige Kernmerkmale erlauben die Diagnose bereits zytologisch. Follikuläres Adenom und Karzinom lassen sich dagegen nur histologisch über Kapsel- und Gefäßinvasion trennen.",
    marken: [
      { x: 54, y: 60, rx: 4, ry: 6, krank: true, name: "Vergrößerter ovaler Kern", text: "Chromatin aufgehellt, Längsfurche möglich („coffee bean“)." },
      { x: 78, y: 47, rx: 9, ry: 8, krank: true, name: "Kernüberlappung", text: "Crowding, gestörte Polarität." },
      { x: 45, y: 75, rx: 3.5, ry: 5, krank: true, name: "Elongierter Kern", text: "Unregelmäßige Kernmembran." },
    ],
  },
  "basedow-histo": {
    art: "histo",
    ort: "Glandula thyroidea, HE-Färbung.",
    normal: "Runde Follikel, isoprismatisches Epithel, dichtes Kolloid.",
    gewebe: [
      "Kolloidhaltige Hohlräume mit einschichtigem Epithel: Schilddrüse.",
      "Läppchenarchitektur erhalten, Follikel aber irregulär.",
    ],
    atypien: [
      "Diffuse Follikelhyperplasie, Epithel hochprismatisch.",
      "Kerne basal, rund, keine Kernmerkmale des papillären Karzinoms.",
      "Fleckige lymphozytäre Stromainfiltrate, vermehrte Vaskularisation.",
    ],
    kriterien: [
      "Histologie: diffuse Hyperplasie, Pseudopapillen, randständige Kolloidvakuolen.",
      "Diagnosesicherung klinisch-serologisch: TSH supprimiert, TRAK positiv.",
    ],
    schluss: "Diffuse Aktivierung bei erhaltenen Kernmerkmalen spricht für Morbus Basedow. Papilläres Karzinom: echte Papillen mit Stiel und atypischen Kernen. Vorbehandlung mit Jod oder Thyreostatika verändert das Bild.",
    marken: [
      { x: 40, y: 50, rx: 7, ry: 10, krank: true, name: "Pseudopapille", text: "Epithelhyperplasie ohne fibrovaskulären Stiel." },
      { x: 51.5, y: 80, rx: 3, ry: 10, krank: true, name: "Resorptionsvakuolen", text: "„Scalloping“ am Kolloidrand." },
      { x: 43, y: 87, rx: 6, ry: 9, name: "Kolloid", text: "Blass, vermindert." },
    ],
  },
  "hashimoto": {
    art: "histo",
    ort: "Glandula thyroidea, HE-Färbung, Übersicht.",
    normal: "Follikel dicht an dicht, nahezu keine Lymphozyten.",
    gewebe: [
      "Einzelne kolloidhaltige Follikel oben links: Schilddrüse.",
      "Das übrige Gewebe imitiert einen Lymphknoten, Kapsel und Randsinus fehlen jedoch.",
    ],
    atypien: [
      "Follikelatrophie, Hürthle-Zellen (onkozytäre Metaplasie) mit eosinophil-granulärem Zytoplasma.",
      "Lymphoplasmazelluläres Infiltrat mit Keimzentren, variable Fibrose.",
    ],
    kriterien: [
      "Trias: lymphozytäres Infiltrat mit Keimzentren, Follikelatrophie, onkozytäre Metaplasie.",
      "Serologie: Anti-TPO, Anti-Thyreoglobulin.",
      "Rasches Wachstum: MALT-Lymphom oder diffus-großzelliges B-Zell-Lymphom ausschließen.",
    ],
    schluss: "Keimzentren in der Schilddrüse mit Follikeldestruktion sind für die Hashimoto-Thyreoiditis typisch. De Quervain: granulomatös mit Riesenzellen. Riedel: storiforme Fibrose, IgG4.",
    marken: [
      { x: 20, y: 76, rx: 13, ry: 18, krank: true, name: "Lymphfollikel mit Keimzentrum", text: "Ektopes lymphatisches Gewebe." },
      { x: 80, y: 40, rx: 14, ry: 20, krank: true, name: "Dichtes lymphoplasmazelluläres Infiltrat", text: "Destruktion der Follikel." },
      { x: 46, y: 23, rx: 7.5, ry: 11, name: "Residualer Follikel", text: "Kolloid erhalten." },
    ],
  },
  "dcis": {
    art: "histo", normalbild: ["normal-mamma"],
    ort: "Mamma, HE-Färbung.",
    normal: "Zweireihige Gänge mit freiem Lumen.",
    gewebe: [
      "Duktale Strukturen in kollagenem Stroma: Mamma.",
      "Gänge auf ein Vielfaches erweitert und zellulär ausgefüllt.",
    ],
    atypien: [
      "Architektur: intraduktale monomorphe Proliferation, Basalmembran erhalten.",
      "Zytologie: gleichförmige Kerne, Polarisation um die Sekundärlumina.",
      "Komedonekrosen und Mikrokalk kennzeichnen höhergradige Formen.",
    ],
    kriterien: [
      "Neoplastische Epithelproliferation innerhalb des Gangsystems.",
      "Erhaltene Myoepithelschicht: p63, SMMHC oder Calponin positiv, keine Stromainvasion.",
      "E-Cadherin positiv. Ausdehnung über 2 mm oder mindestens zwei Gangquerschnitte grenzt von der atypischen duktalen Hyperplasie ab.",
      "Graduierung nach Kerngrad und Nekrose.",
    ],
    schluss: "Atypische Gangfüllung bei erhaltener Myoepithelschicht ist DCIS. Fehlt das Myoepithel, liegt ein invasives Karzinom vor. LCIS: E-Cadherin negativ, nicht kohäsiv.",
    marken: [
      { x: 67, y: 77, rx: 17, ry: 23, krank: true, name: "Kribriformes Wachstumsmuster", text: "Ausgestanzte, runde Sekundärlumina, rigide Zellbrücken." },
      { x: 86, y: 47, rx: 13, ry: 21, krank: true, name: "Solides Wachstumsmuster", text: "Lumen nahezu vollständig ausgefüllt." },
      { x: 93, y: 14, rx: 6, ry: 10, name: "Periduktales Stroma", text: "Keine Tumorzellinfiltration." },
    ],
  },
  "fibroadenom": {
    art: "histo", normalbild: ["normal-mamma"],
    ort: "Mamma, HE-Färbung.",
    normal: "Lobuli in kollagenreichem, zellarmem Stroma.",
    gewebe: [
      "Zweireihiges duktales Epithel plus Stroma: Mamma.",
      "Beide Komponenten vermehrt: biphasischer (fibroepithelialer) Tumor.",
    ],
    atypien: [
      "Stroma ohne Zellatypien, ohne relevante Mitosen.",
      "Epithel zweireihig mit erhaltenem Myoepithel.",
    ],
    kriterien: [
      "Gut begrenzter biphasischer Tumor mit gleichmäßigem Verhältnis von Epithel und Stroma.",
      "Keine stromale Überwucherung, keine blattförmigen Protrusionen, Mitosen gering.",
    ],
    schluss: "Zellarmes Stroma ohne Atypien spricht für das Fibroadenom. Phylloidestumor: zellreiches Stroma, blattförmige Architektur, erhöhte Mitoserate.",
    marken: [
      { x: 21, y: 48, rx: 13, ry: 22, krank: true, name: "Stromaproliferation", text: "Hypozellulär, myxoid, gleichmäßig." },
      { x: 68, y: 47, rx: 5, ry: 11, krank: true, name: "Komprimierter Gang", text: "Intrakanalikuläres Muster, hirschgeweihartig." },
      { x: 7, y: 65, rx: 6, ry: 22, name: "Tumorrand", text: "Scharf begrenzt, verdrängend." },
    ],
  },
  "siegelringzellkarzinom": {
    art: "histo", normalbild: ["antrum-schleimhaut"],
    ort: "Magenschleimhaut, HE-Färbung.",
    normal: "Lamina propria mit lockerem Bindegewebe und wenigen Entzündungszellen.",
    gewebe: [
      "Hochprismatisches foveoläres Epithel ohne Becherzellen: Magen.",
      "Darunter Drüsenquerschnitte, dazwischen die Lamina propria.",
    ],
    atypien: [
      "Architektur: diskohäsive Einzelzellen, keine Drüsen, Desmoplasie in tieferen Schichten.",
      "Zytologie: exzentrischer hyperchromatischer Kern, große Muzinvakuole.",
      "Oberfläche oft intakt, daher endoskopisch leicht zu übersehen.",
    ],
    kriterien: [
      "WHO: Siegelringzellkarzinom innerhalb der gering kohäsiven Karzinome; Laurén: diffuser Typ.",
      "PAS- oder Alcianblau-positives Muzin, Panzytokeratin positiv, E-Cadherin vermindert (CDH1).",
      "Abgrenzung zu Makrophagen: CD68 negativ.",
    ],
    schluss: "Einzeln infiltrierende, zytokeratinpositive Zellen mit intrazellulärem Muzin im Magen beweisen das diffuse Karzinom. Xanthom: CD68-positive Schaumzellen mit zentralem Kern.",
    marken: [
      { x: 28, y: 14, rx: 13, ry: 17, name: "Foveoläre Drüse", text: "Kerne basal, Polarität erhalten." },
      { x: 40, y: 47, rx: 9, ry: 9, name: "Quer getroffene Drüse", text: "Unauffällig." },
      { x: 32, y: 62, rx: 25, ry: 8, krank: true, name: "Siegelringzellen in der Lamina propria", text: "Intrazytoplasmatisches Muzin, Kern sichelförmig an die Membran gedrängt." },
      { x: 15, y: 76, rx: 11, ry: 5, krank: true, name: "Diffuse Einzelzellinfiltration", text: "Keine Drüsenbildung." },
    ],
  },
  "pemphigus-vulgaris": {
    art: "histo", normalbild: ["normal-haut"],
    ort: "Hautbiopsie, HE-Färbung.",
    normal: "Epidermis mit intakten Desmosomen, kein Spalt.",
    gewebe: [
      "Mehrschichtiges Plattenepithel auf Bindegewebe: Haut oder Schleimhaut.",
      "Entscheidend ist die Höhe der Spaltbildung im Epithel.",
    ],
    atypien: [
      "Akantholyse: Verlust der Zell-Zell-Haftung, abgerundete Tzanck-Zellen im Blasenlumen.",
      "Basalzellen mit intakten Hemidesmosomen.",
    ],
    kriterien: [
      "Suprabasale Akantholyse in der HE.",
      "Direkte Immunfluoreszenz: interzelluläres netzförmiges IgG und C3.",
      "Serum: Anti-Desmoglein 3, bei Hautbefall auch Desmoglein 1. Nikolski-Zeichen positiv.",
    ],
    schluss: "Suprabasaler Spalt mit Akantholyse beweist die Störung der Desmosomen, also Pemphigus vulgaris. Pemphigoid: subepidermaler Spalt, Eosinophile, lineares IgG. Pemphigus foliaceus: Spalt im Stratum granulosum.",
    marken: [
      { x: 48, y: 27, rx: 21, ry: 12, krank: true, name: "Intraepidermale Blase", text: "Spaltbildung innerhalb der Epidermis." },
      { x: 50, y: 40, rx: 20, ry: 3, krank: true, name: "Suprabasale Spaltlinie", text: "Basalzellen haften einreihig an der Basalmembran („Grabsteinmuster“)." },
      { x: 52, y: 58, rx: 25, ry: 9, name: "Obere Dermis", text: "Gemischtes Infiltrat." },
      { x: 50, y: 84, rx: 32, ry: 8, name: "Einblutung", text: "Biopsieartefakt." },
    ],
  },
  "kleinzelliges-bronchialkarzinom": {
    art: "histo", normalbild: ["bronchiolus"],
    ort: "Bronchialbiopsie, HE-Färbung.",
    normal: "Bronchialwand und zarte Alveolarsepten.",
    gewebe: [
      "Lufthaltiger Hohlraum mit schmalem Epithelrest: Atemweg. Organzuordnung sonst über den Entnahmeort.",
      "Alveolarstruktur aufgehoben.",
    ],
    atypien: [
      "Zellgröße bis etwa dreifacher Lymphozytendurchmesser, spärliches Zytoplasma.",
      "Fein granuläres „Salz-und-Pfeffer“-Chromatin, Nukleolen fehlen oder unauffällig.",
      "Hohe Mitoserate, flächige Nekrosen, Crush-Artefakte, Azzopardi-Effekt.",
    ],
    kriterien: [
      "Neuroendokrines Karzinom: über 10 Mitosen pro 2 mm², häufig über 60.",
      "Immunhistochemie: Synaptophysin, Chromogranin A, CD56 oder INSM1 positiv; TTF-1 meist positiv; Ki-67 meist über 50 %.",
      "Molekular: Verlust von TP53 und RB1.",
    ],
    schluss: "Kleine Zellen ohne Nukleolen mit molding und neuroendokrinen Markern sichern das kleinzellige Karzinom. Lymphom: CD45 positiv, Zytokeratin negativ. Karzinoid: unter 10 Mitosen, keine flächige Nekrose.",
    marken: [
      { x: 28, y: 75, rx: 17, ry: 13, krank: true, name: "Dicht gelagerte kleine Tumorzellen", text: "Kern-Plasma-Relation stark zugunsten des Kerns verschoben." },
      { x: 75, y: 35, rx: 14, ry: 16, krank: true, name: "Nuclear molding", text: "Kerne formen sich aneinander ab." },
      { x: 20, y: 14, rx: 17, ry: 13, name: "Bronchiallumen", text: "Frei." },
    ],
  },
  "mallory-koerperchen": {
    art: "histo",
    ort: "Leber, HE-Färbung, starke Vergrößerung.",
    normal: "Polygonale eosinophile Hepatozyten mit zentralem Kern.",
    gewebe: [
      "Große polygonale Zellen mit zentralem rundem Kern und eosinophilem Zytoplasma: Hepatozyten.",
      "Intrazelluläre Fettvakuolen: Steatose.",
    ],
    atypien: [
      "Hepatozelluläre Ballonierung als Zeichen der Zellschädigung.",
      "Lobuläre neutrophile Infiltrate, perizelluläre Fibrose („chicken wire“), zentrilobulär betont.",
    ],
    kriterien: [
      "Steatohepatitis: Steatose plus Ballonierung plus lobuläre Entzündung.",
      "Mallory-Denk-Körperchen stützen die Diagnose, sind nicht spezifisch: alkoholische und metabolische Steatohepatitis, Morbus Wilson, primär biliäre Cholangitis.",
      "Fibrosestadium mit Trichrom- oder Siriusrotfärbung.",
    ],
    schluss: "Ballonierung, Steatose und Mallory-Denk-Körperchen sprechen für eine Steatohepatitis. Die Ursache klärt die Alkoholanamnese, nicht die Histologie.",
    marken: [
      { x: 52, y: 50, rx: 15, ry: 21, krank: true, name: "Ballonierter Hepatozyt", text: "Zytoplasma aufgehellt, Zelle vergrößert." },
      { x: 52, y: 62, rx: 7, ry: 5, krank: true, name: "Mallory-Denk-Körperchen", text: "Irregulärer eosinophiler perinukleärer Einschluss aus CK8/18 und Ubiquitin." },
      { x: 80, y: 12, rx: 11, ry: 11, krank: true, name: "Makrovesikuläre Steatose", text: "Einzelne große Vakuole, Lipid herausgelöst." },
      { x: 53, y: 53, rx: 4.5, ry: 4.5, name: "Zellkern", text: "Nicht mit dem Einschluss verwechseln." },
    ],
  },
  "haemosiderose-leber": {
    art: "histo",
    ort: "Leber, Berliner-Blau-Färbung (Perls), Eisen blau.",
    normal: "Kein oder minimales anfärbbares Eisen.",
    gewebe: [
      "Hepatozytentrabekel mit zentral liegendem Periportalfeld: Leber.",
      "Gallengang im Bindegewebe bestätigt das Portalfeld.",
    ],
    atypien: [
      "Verteilungsmuster entscheidend: hepatozellulär mit periportaler Betonung spricht für eine primäre Hämochromatose.",
      "Eisen in Kupffer-Zellen spricht für eine sekundäre Überladung, etwa nach Transfusionen.",
    ],
    kriterien: [
      "Semiquantitativer Eisengrad (Scheuer 0 bis 4).",
      "Transferrinsättigung über 45 %, Ferritin erhöht, HFE-Genotyp C282Y homozygot.",
      "Fibrosegrad prognostisch entscheidend.",
    ],
    schluss: "Überwiegend hepatozelluläres Eisen passt zur hereditären Hämochromatose. Gesichert wird sie genetisch, Eisenquantifizierung heute meist mittels MRT.",
    marken: [
      { x: 60, y: 13, rx: 12, ry: 9, krank: true, name: "Hepatozelluläre Siderose", text: "Feingranuläres Eisen, perikanalikulär." },
      { x: 15, y: 88, rx: 13, ry: 8, krank: true, name: "Diffuse Siderose auch im übrigen Parenchym", text: "Gleichmäßige Verteilung." },
      { x: 52, y: 60, rx: 14, ry: 15, name: "Periportalfeld", text: "Bindegewebe mit Gefäßen." },
      { x: 49.5, y: 61, rx: 3.5, ry: 5, name: "Ductus interlobularis", text: "Isoprismatisches Epithel." },
    ],
  },
  "warthin-tumor": {
    art: "histo", normalbild: ["parotis-histo"],
    ort: "Glandula parotidea, HE-Färbung.",
    normal: "Seröse Azini mit Streifenstücken.",
    gewebe: [
      "Seröse Azini unten rechts: Parotis.",
      "Angrenzend biphasischer Tumor aus Epithel und lymphatischem Gewebe.",
    ],
    atypien: [
      "Luminal hochprismatische Onkozyten, basal isoprismatische Zellen.",
      "Mitochondrienreichtum bedingt das eosinophile Zytoplasma.",
      "Keine Atypien, keine Infiltration.",
    ],
    kriterien: [
      "Trias: Papillen und Zysten, zweireihiges onkozytäres Epithel, lymphatisches Stroma mit Keimzentren.",
      "Klinisch: ältere Raucher, bilateral in etwa 10 %.",
    ],
    schluss: "Die Kombination aus zweireihigem Onkozytenepithel und lymphatischem Stroma ist pathognomonisch für das Zystadenolymphom. Pleomorphes Adenom: Epithel, Myoepithel und chondromyxoides Stroma.",
    marken: [
      { x: 11, y: 42, rx: 11, ry: 23, krank: true, name: "Papillär-zystische Formation", text: "Zweireihiges onkozytäres Epithel, eosinophil-granulär." },
      { x: 24, y: 77, rx: 4.5, ry: 15, krank: true, name: "Lymphatisches Stroma", text: "Dichte Lymphozyten." },
      { x: 71, y: 22, rx: 5, ry: 6, krank: true, name: "Keimzentrum", text: "Reaktiv." },
      { x: 88, y: 82, rx: 11, ry: 13, name: "Residuale Parotis", text: "Seröse Azini." },
    ],
  },
  "conn-adenom": {
    art: "makro",
    ort: "Glandula suprarenalis, Makropräparat, halbiert.",
    normal: "Nebennierenrinde 1 bis 2 mm dick, gelb.",
    gewebe: [
      "Gelbe Rinde und graubraunes Mark: Nebenniere.",
    ],
    atypien: [
      "Goldgelbe Schnittfläche durch Lipidreichtum. Keine Nekrose, keine Einblutung.",
    ],
    kriterien: [
      "Funktionsnachweis: Aldosteron-Renin-Quotient, Bestätigungstest, Nebennierenvenenkatheter.",
      "Histologie: lipidreiche Zellen, nach Spironolacton Spironolactonkörperchen. CYP11B2 positiv.",
      "Benignität: Größe unter 4 cm, Weiss-Score unter 3.",
    ],
    schluss: "Kleines goldgelbes Rindenadenom passt zum Conn-Syndrom. Die Hormonaktivität ist morphologisch nicht beweisbar. Cortisolproduzierende Adenome zeigen Atrophie der Restrinde.",
    marken: [
      { x: 40, y: 58, rx: 11, ry: 13, krank: true, name: "Kortikales Adenom", text: "Rund, goldgelb, homogen, scharf begrenzt." },
      { x: 73, y: 59, rx: 11, ry: 15, krank: true, name: "Gegenhälfte", text: "Identischer Befund." },
      { x: 33, y: 26, rx: 5, ry: 14, name: "Nebennierenrinde", text: "Regelrechte Breite." },
      { x: 8, y: 60, rx: 7, ry: 25, name: "Maßstab", text: "Adenom etwa 1 cm." },
    ],
  },
  "papillarmuskelinfarkt": {
    art: "makro",
    ort: "Herz, Kurzachsenschnitt durch den linken Ventrikel, rechts Ausschnittsvergrößerung.",
    normal: "Myokard homogen rotbraun.",
    gewebe: [
      "Kräftiger zirkulärer Muskelring: linker Ventrikel.",
      "Ins Lumen ragende Muskelkegel: Papillarmuskeln.",
    ],
    atypien: [
      "Makroskopische Zeitachse: 4 bis 24 h dunkle Fleckung, 1 bis 3 Tage lehmgelb, ab Tag 3 hyperämer Randsaum, nach Wochen weiße Narbe.",
    ],
    kriterien: [
      "Mikroskopisch: Koagulationsnekrose mit Hypereosinophilie und Kernverlust, danach Granulozyten, ab Tag 3 Makrophagen.",
      "Komplikation: Papillarmuskelruptur am Tag 2 bis 7, meist posteromedial (Versorgung nur über die RCA).",
    ],
    schluss: "Umschriebene Nekrose im Papillarmuskel erklärt eine akute Mitralklappeninsuffizienz mit Lungenödem.",
    marken: [
      { x: 75, y: 44, rx: 11, ry: 14, krank: true, name: "Infarkt im Papillarmuskel", text: "Fleckig dunkelrot, scharf begrenzt." },
      { x: 32.5, y: 65, rx: 6, ry: 13, krank: true, name: "Lokalisation in der Übersicht", text: "Ausschnitt." },
      { x: 10, y: 55, rx: 5, ry: 22, name: "Vitales Myokard", text: "Homogen." },
      { x: 26, y: 43, rx: 7, ry: 13, name: "Cavum ventriculi sinistri", text: "Regelrecht." },
    ],
  },
  "psammomkoerper": {
    art: "histo",
    ort: "Papilläres Schilddrüsenkarzinom, HE-Färbung, 400-fach.",
    normal: "Keine konzentrischen Verkalkungen.",
    gewebe: [
      "Der Ausschnitt zeigt Kalk und kollagenes Stroma, kein organspezifisches Leitmerkmal.",
      "Organzuordnung über den Entnahmeort, immunhistochemisch über TTF-1, Thyreoglobulin und PAX8.",
    ],
    atypien: [
      "Lamellierung durch schichtweise Kalkablagerung um nekrotische Einzelzellen.",
      "Kern- und zellfrei. Risse sind Schneideartefakte des harten Materials.",
    ],
    kriterien: [
      "Verkalkt und lamelliert, darin unterscheidet er sich von der Hornperle.",
      "Assoziierte Tumoren: papilläres Schilddrüsenkarzinom, seröses Ovarialkarzinom, Meningeom, papilläres Nierenzellkarzinom, Mesotheliom.",
      "Abgrenzung: Hornperle (eosinophiles Keratin, Kernreste, Plattenepithelkarzinom), Corpora amylacea (PAS-positiv, nicht verkalkt), Schaumann-Körperchen (in Riesenzellen bei Sarkoidose).",
    ],
    schluss: "Psammomkörper sind ein Leitbefund, keine eigene Diagnose. In der Schilddrüse lenken sie auf ein papilläres Karzinom, auch wenn im Schnitt keine Papille getroffen ist.",
    marken: [
      { x: 63, y: 34, rx: 22, ry: 27, krank: true, name: "Psammomkörper", text: "Konzentrisch lamellierte, basophile dystrophe Verkalkung." },
      { x: 24, y: 42, rx: 14, ry: 16, name: "Kollagenes Stroma", text: "Fibrovaskulärer Stiel oder fibrosiertes Tumorstroma." },
    ],
  },
  "negri-koerperchen": {
    art: "histo",
    ort: "Gehirn, HE-Färbung, starke Vergrößerung.",
    normal: "Neuronales Zytoplasma mit Nissl-Substanz, keine Einschlüsse.",
    gewebe: [
      "Große Zelle mit bläschenförmigem Kern und prominentem Nukleolus: Neuron.",
      "Fibrillärer eosinophiler Hintergrund: Neuropil, also Gehirn.",
    ],
    atypien: [
      "Einschlüsse 2 bis 10 µm, zytoplasmatisch, bestehen aus viralem Ribonukleoprotein.",
      "Geringe Entzündungsreaktion im Verhältnis zur Klinik.",
    ],
    kriterien: [
      "Bevorzugt in Pyramidenzellen des Hippocampus und Purkinje-Zellen.",
      "Nachweis heute: direkter Fluoreszenzantikörpertest an Hirngewebe, RT-PCR aus Speichel oder Nackenhaut.",
    ],
    schluss: "Eosinophile intrazytoplasmatische Einschlüsse in Neuronen sind pathognomonisch für Tollwut. Fehlen schließt sie nicht aus. HSV: intranukleäre Cowdry-A-Einschlüsse.",
    marken: [
      { x: 43, y: 47, rx: 3, ry: 5, krank: true, name: "Negri-Körperchen", text: "Scharf begrenzter, runder eosinophiler Zytoplasmaeinschluss." },
      { x: 50, y: 32, rx: 3, ry: 4, krank: true, name: "Weiteres Negri-Körperchen", text: "Intrazytoplasmatisch." },
      { x: 49, y: 63, rx: 3, ry: 4, krank: true, name: "Weiteres Negri-Körperchen", text: "Mehrere pro Zelle möglich." },
      { x: 52, y: 48, rx: 7, ry: 8, name: "Nucleus mit Nukleolus", text: "Bläschenförmig, erhalten." },
    ],
  },
  "cmv-einschlusskoerper": {
    art: "histo", normalbild: ["normal-lunge"],
    ort: "Lunge, HE-Färbung, starke Vergrößerung.",
    normal: "Alveolarwand mit kleinen Pneumozyten und Endothelzellen.",
    gewebe: [
      "Zarte Septen um einen lufthaltigen Raum, Erythrozyten in Kapillaren: Lunge.",
    ],
    atypien: [
      "Zytomegalie von Zelle und Kern, 25 bis 40 µm.",
      "Zusätzlich granuläre zytoplasmatische Einschlüsse möglich.",
    ],
    kriterien: [
      "Zytomegalie plus intranukleärer Einschluss mit Halo.",
      "Bestätigung: CMV-Immunhistochemie, quantitative PCR.",
      "Klinischer Kontext: Immunsuppression, Transplantation, AIDS.",
    ],
    schluss: "Vergrößerte Zelle mit Eulenaugenkern entspricht CMV. HSV und VZV: mehrkernige Zellen, Milchglaskerne, keine Zytomegalie. Adenovirus: Schmierkerne ohne Halo.",
    marken: [
      { x: 54, y: 37, rx: 6.5, ry: 9, krank: true, name: "Zytomegale Zelle", text: "Deutlich vergrößert gegenüber den Nachbarzellen." },
      { x: 53.5, y: 38, rx: 3, ry: 5.5, krank: true, name: "Intranukleärer Einschluss", text: "Basophil bis amphophil mit perinukleärem Halo: Eulenauge." },
      { x: 40, y: 55, rx: 4, ry: 6, krank: true, name: "Weitere veränderte Zelle", text: "Beginnende Kernveränderung." },
      { x: 22, y: 42, rx: 7, ry: 14, name: "Erythrozyten", text: "Größenvergleich, etwa 7 µm." },
    ],
  },
  "hcc-makro": {
    art: "makro",
    ort: "Leber, Makropräparat, Schnittfläche.",
    normal: "Homogen rotbraune, glatte Schnittfläche.",
    gewebe: [
      "Kompaktes braunes Parenchym mit angeschnittenen Gefäßen: Leber.",
      "Diffuse Knotenbildung des Restparenchyms: Zirrhose.",
    ],
    atypien: [
      "Expansives Wachstum mit Pseudokapsel, Gallefärbung möglich.",
      "Neigung zur Pfortader- und Lebervenenthrombose.",
    ],
    kriterien: [
      "Bei Zirrhose nichtinvasiv: Läsion ab 1 cm mit arteriellem Hyperenhancement und Washout.",
      "Histologie: verbreiterte Trabekel, Verlust des Retikulinnetzes, HepPar-1 und Arginase-1 positiv, Glypican-3 häufig positiv.",
    ],
    schluss: "Solitärer dominanter Knoten in zirrhotischer Leber spricht für ein HCC. Metastasen: multipel, zentral eingesunken, Restleber meist nicht zirrhotisch.",
    marken: [
      { x: 62, y: 45, rx: 20, ry: 32, krank: true, name: "Hepatozelluläres Karzinom", text: "Großer, vorgewölbter, scharf begrenzter Knoten." },
      { x: 77, y: 28, rx: 9, ry: 8, krank: true, name: "Einblutung und Nekrose", text: "Dunkel verfärbt." },
      { x: 22, y: 70, rx: 13, ry: 14, krank: true, name: "Zirrhotisches Parenchym", text: "Regeneratknoten mit bindegewebigen Septen." },
    ],
  },
  "phaeochromozytom": {
    art: "makro",
    ort: "Nebenniere, Makropräparat, Schnittfläche.",
    normal: "Mark graubraun, wenige Millimeter breit.",
    gewebe: [
      "Gelber Rindensaum am linken Rand: Nebennierenrinde.",
      "Tumor geht vom Mark aus und verdrängt die Rinde.",
    ],
    atypien: [
      "Einblutungen und zystische Regression sind häufig.",
      "Braunverfärbung durch Chromate (Chromaffinreaktion).",
    ],
    kriterien: [
      "Freie Metanephrine im Plasma oder fraktionierte Metanephrine im Urin erhöht.",
      "Histologie: Zellballen mit Sustentakularzellen (S100), Chromogranin A und Synaptophysin positiv, Zytokeratin negativ.",
      "Genetische Testung bei allen Patienten empfohlen (RET, VHL, NF1, SDHx).",
    ],
    schluss: "Graurosa Marktumor mit gelbem Rindensaum passt zum Phäochromozytom. Rindenadenom: homogen gelb. Metastasierungspotenzial haben alle Phäochromozytome.",
    marken: [
      { x: 52, y: 47, rx: 24, ry: 32, krank: true, name: "Tumor des Nebennierenmarks", text: "Rund, graurosa, scharf begrenzt." },
      { x: 59, y: 50, rx: 7, ry: 9, krank: true, name: "Blasses Areal", text: "Regressive Veränderung." },
      { x: 23, y: 45, rx: 5, ry: 20, name: "Residuale Nebennierenrinde", text: "Goldgelb." },
    ],
  },
  "alpha-1-antitrypsinmangel": {
    art: "histo",
    ort: "Leber, PAS-Färbung nach Diastaseverdau.",
    normal: "Nach Diastase keine PAS-positiven Granula in Hepatozyten.",
    gewebe: [
      "Polygonale Zellen mit zentralem Kern in Trabekeln: Hepatozyten.",
      "Links unten bindegewebiges Feld mit Entzündungszellen: Periportalfeld.",
    ],
    atypien: [
      "Globuli bestehen aus polymerisiertem, fehlgefaltetem Alpha-1-Antitrypsin im endoplasmatischen Retikulum.",
      "Glykogen ist durch die Diastase entfernt und erklärt die Färbung nicht.",
    ],
    kriterien: [
      "Globuli PAS-D-positiv, immunhistochemisch AAT-positiv.",
      "Serumspiegel erniedrigt, Phänotyp PiZZ oder Genotypisierung von SERPINA1.",
      "Klinik: panlobuläres Emphysem basal, Zirrhose, HCC-Risiko.",
    ],
    schluss: "Diastaseresistente Globuli in Hepatozyten beweisen die Proteinretention und lenken auf den Alpha-1-Antitrypsin-Mangel.",
    marken: [
      { x: 24, y: 42, rx: 9, ry: 12, krank: true, name: "PAS-positive, diastaseresistente Globuli", text: "Runde, magentafarbene intrazytoplasmatische Einschlüsse, 1 bis 10 µm." },
      { x: 62, y: 70, rx: 10, ry: 10, krank: true, name: "Weitere globulihaltige Hepatozyten", text: "Periportale Betonung ist typisch." },
      { x: 20, y: 75, rx: 17, ry: 10, name: "Periportalfeld", text: "Fibrosiert." },
    ],
  },
  "asbestkoerperchen": {
    art: "histo", normalbild: ["normal-lunge"],
    ort: "Lunge, HE-Färbung.",
    normal: "Zarte Alveolarsepten, keine Partikel.",
    gewebe: [
      "Lufthaltige Räume mit Septen, glatte Muskulatur im Bronchiolusbereich: Lunge.",
    ],
    atypien: [
      "Asbestfaser mit Hülle aus Eisen und Protein (Ferruginous body).",
      "Fibrose beginnt peribronchiolär.",
    ],
    kriterien: [
      "Asbestose: diffuse interstitielle Fibrose plus Asbestkörperchen (mindestens 2 pro cm²).",
      "Berliner Blau stellt die Eisenhülle dar.",
      "Beruflicher Expositionsnachweis, Latenz über 15 bis 20 Jahre.",
    ],
    schluss: "Asbestkörperchen beweisen die Exposition, erst mit Fibrose liegt eine Asbestose vor. IPF: gleiches UIP-Muster, aber keine Asbestkörperchen.",
    marken: [
      { x: 32, y: 47, rx: 8, ry: 9, krank: true, name: "Asbestkörperchen", text: "Goldbraune, segmentierte Stäbchen mit kolbigen Enden, 20 bis 50 µm." },
      { x: 29, y: 68, rx: 5, ry: 9, krank: true, name: "Weitere Asbestkörperchen", text: "In Makrophagen und Riesenzellen gelegen." },
      { x: 14, y: 27, rx: 8, ry: 14, krank: true, name: "Interstitielle Fibrose", text: "Septen verbreitert, kollagenreich." },
      { x: 27, y: 90, rx: 12, ry: 6, name: "Anthrakotisches Pigment", text: "Schwarz, amorph, keine Stäbchen." },
    ],
  },
  "lewy-koerperchen": {
    art: "histo",
    ort: "Mesencephalon, HE-Färbung.",
    normal: "Pigmentierte Neurone ohne Einschlüsse.",
    gewebe: [
      "Neuron mit braunem Neuromelanin: Substantia nigra oder Locus coeruleus.",
      "Umgebendes Neuropil mit Gliazellkernen: Gehirn.",
    ],
    atypien: [
      "Zentraler dichter Kern, peripher radiäre Filamente aus alpha-Synuclein.",
      "Begleitend Neuronenverlust, freies Pigment in Makrophagen, Gliose.",
    ],
    kriterien: [
      "Alpha-Synuclein- und Ubiquitin-positiv.",
      "Ausbreitung nach Braak: Medulla oblongata, Mesencephalon, Kortex.",
    ],
    schluss: "Lewy-Körperchen plus Neuronenverlust der Substantia nigra sichern den Morbus Parkinson neuropathologisch. Kortikaler Befall: Demenz mit Lewy-Körperchen. MSA: gliale Einschlüsse.",
    marken: [
      { x: 49.5, y: 51, rx: 5.5, ry: 7, krank: true, name: "Lewy-Körperchen", text: "Eosinophiler runder Einschluss mit blassem Halo." },
      { x: 45, y: 36, rx: 7, ry: 10, name: "Neuromelanin", text: "Granulär, braun, physiologisch." },
      { x: 53, y: 37, rx: 5, ry: 6, name: "Nucleus", text: "Mit Nukleolus." },
      { x: 33, y: 60, rx: 7, ry: 5, name: "Kapillare", text: "Erythrozyten intraluminal." },
    ],
  },
  "neurofibrillen": {
    art: "histo",
    ort: "Hippocampus, HE-Färbung, starke Vergrößerung.",
    normal: "Zytoplasma der Pyramidenzelle homogen mit Nissl-Schollen.",
    gewebe: [
      "Pyramidenförmiges Perikaryon mit Apikaldendrit und Nukleolus: Pyramidenzelle.",
    ],
    atypien: [
      "Intrazelluläre gepaarte helikale Filamente aus hyperphosphoryliertem Tau.",
      "Nach Zelltod extrazellulär als „ghost tangle“.",
    ],
    kriterien: [
      "Darstellung: Gallyas-Versilberung, Tau-Immunhistochemie (AT8).",
      "Morbus Alzheimer erfordert zusätzlich Beta-Amyloid-Plaques: ABC-Score aus Thal-Phase, Braak-Stadium und CERAD.",
    ],
    schluss: "Neurofibrillen allein sind nicht spezifisch, sie kommen auch bei PSP und chronisch-traumatischer Enzephalopathie vor. Erst mit Plaques ergibt sich Morbus Alzheimer.",
    marken: [
      { x: 50, y: 51, rx: 8, ry: 17, krank: true, name: "Neurofibrillenbündel", text: "Flammenförmig, basophil, reicht in den Apikaldendriten." },
      { x: 38, y: 75, rx: 10, ry: 11, name: "Nucleus", text: "Bläschenförmig, nach basal verdrängt." },
    ],
  },
  "amyloidose-kongorot": {
    art: "histo",
    ort: "Duodenalbiopsie, Kongorotfärbung.",
    normal: "Keine kongorote Ablagerung in Lamina propria und Submukosa.",
    gewebe: [
      "Zotten mit hochprismatischem Epithel und Becherzellen: Dünndarm.",
      "Krypten an der Zottenbasis; Duodenum laut Entnahmeort.",
    ],
    atypien: [
      "Homogenes, azelluläres extrazelluläres Material.",
      "Im polarisierten Licht apfelgrüne Doppelbrechung.",
    ],
    kriterien: [
      "Kongorotpositivität plus Dichroismus im Polarisationsmikroskop.",
      "Elektronenmikroskopie: unverzweigte Fibrillen, 7 bis 13 nm.",
      "Typisierung zwingend (Immunhistochemie oder Massenspektrometrie): AL, ATTR, AA.",
    ],
    schluss: "Kongorote, doppelbrechende Ablagerungen beweisen Amyloid. Die Therapie richtet sich nach dem Typ, daher Leichtketten im Serum und Urin sowie Knochenszintigraphie.",
    marken: [
      { x: 65, y: 75, rx: 12, ry: 20, krank: true, name: "Amorphe lachsrote Ablagerungen", text: "Extrazellulär in der Submukosa." },
      { x: 62, y: 25, rx: 9, ry: 18, krank: true, name: "Weitere Ablagerungen", text: "Perivaskulär betont." },
      { x: 12, y: 45, rx: 8, ry: 18, name: "Dünndarmzotte", text: "Epithel erhalten." },
      { x: 30, y: 45, rx: 9, ry: 9, name: "Krypten", text: "Regelrecht." },
    ],
  },
  "membranoese-gn": {
    art: "histo",
    ort: "Nierenbiopsie, Versilberung nach Jones, Basalmembranen schwarz.",
    normal: "Basalmembran als zarte, glatte Linie.",
    gewebe: [
      "Rundes Kapillarknäuel mit Bowman-Kapsel: Glomerulus.",
      "Tubuli mit isoprismatischem Epithel daneben: Nierenrinde.",
    ],
    atypien: [
      "Keine mesangiale oder endokapilläre Hyperzellularität.",
      "Subepitheliale Immunkomplexe, Verlust der Fußfortsätze.",
    ],
    kriterien: [
      "Lichtmikroskopie: verdickte Basalmembran, Spikes in der Silberfärbung.",
      "Immunfluoreszenz: granuläres IgG und C3; primär überwiegend IgG4.",
      "Elektronenmikroskopie: subepitheliale Depots, Stadien nach Ehrenreich und Churg.",
      "Serologie: Anti-PLA2R bei etwa 70 % der primären Formen.",
    ],
    schluss: "Verdickte Basalmembran ohne Proliferation beim nephrotischen Syndrom des Erwachsenen spricht für die membranöse Glomerulonephritis. Minimal-Change: Lichtmikroskopie normal. Diabetes: Noduli.",
    marken: [
      { x: 65, y: 45, rx: 14, ry: 18, krank: true, name: "Verdickte Kapillarwände", text: "Basalmembran diffus verbreitert." },
      { x: 57, y: 16, rx: 6, ry: 7, krank: true, name: "Spikes möglich", text: "Bei stärkster Vergrößerung senkrechte Fortsätze der Basalmembran zwischen den Depots." },
      { x: 27, y: 18, rx: 8, ry: 13, name: "Tubulus", text: "Unauffällig." },
      { x: 42, y: 32, rx: 3, ry: 20, name: "Bowman-Kapsel", text: "Durchgehend." },
    ],
  },
  "seminom": {
    art: "makro",
    ort: "Hoden, Makropräparat, Schnittfläche.",
    normal: "Gelbbraunes, weiches Parenchym, Tubuli ausziehbar.",
    gewebe: [
      "Derbe weiße Kapsel (Tunica albuginea) und Samenstrangansatz: Hoden.",
    ],
    atypien: [
      "Keine relevante Einblutung, Nekrose oder Zystenbildung.",
      "Histologisch: große helle Zellen mit prominenten Nukleolen, fibröse Septen mit Lymphozyten.",
    ],
    kriterien: [
      "Immunhistochemie: OCT3/4, PLAP und CD117 positiv; CD30 und AFP negativ.",
      "Serummarker: AFP immer normal, Beta-hCG gering erhöht möglich, LDH.",
    ],
    schluss: "Homogene cremefarbene Schnittfläche spricht für das Seminom. Nichtseminome: bunt mit Einblutung und Nekrose. Erhöhtes AFP schließt ein reines Seminom aus.",
    marken: [
      { x: 47, y: 47, rx: 33, ry: 34, krank: true, name: "Seminom", text: "Homogen, cremefarben, lobuliert, ersetzt das Parenchym." },
      { x: 76, y: 72, rx: 5, ry: 18, name: "Tunica albuginea", text: "Weitgehend intakt." },
      { x: 92, y: 32, rx: 8, ry: 13, name: "Epididymis und Funiculus spermaticus", text: "Am Hilus." },
    ],
  },
  "aspergillus-histo": {
    art: "histo",
    ort: "Lunge und Bronchialwand, Grocott-Versilberung, Pilze schwarz.",
    normal: "Keine schwarz gefärbten Strukturen.",
    gewebe: [
      "Links große Zellen in Lakunen: hyaliner Knorpel, also Bronchuswand.",
    ],
    atypien: [
      "Parallel ausgerichtete Hyphen in nekrotischem Gewebe.",
      "Angioinvasion mit Infarkt bei invasiver Form.",
    ],
    kriterien: [
      "Morphologie: septiert, 45 Grad, gleichmäßige Breite.",
      "Speziesdiagnose über Kultur oder PCR. Galactomannan in Serum oder BAL.",
      "Invasive Aspergillose: Hyphen im Gewebe plus Gewebeschaden.",
    ],
    schluss: "Septierte Hyphen mit spitzwinkliger Verzweigung sprechen für Aspergillus. Mucorales: breit, kaum septiert, rechtwinklig. Candida: Sprosszellen mit Pseudohyphen. Fusarium ist morphologisch nicht sicher abgrenzbar.",
    marken: [
      { x: 72, y: 45, rx: 12, ry: 14, krank: true, name: "Septierte Hyphen", text: "Gleichmäßig 3 bis 6 µm breit." },
      { x: 87, y: 72, rx: 8, ry: 9, krank: true, name: "Dichotome Verzweigung", text: "Spitzer Winkel, etwa 45 Grad." },
      { x: 26, y: 45, rx: 4, ry: 26, krank: true, name: "Gewebeinvasion", text: "Hyphen dringen bis an den Knorpel vor." },
      { x: 8, y: 50, rx: 7, ry: 25, name: "Hyaliner Knorpel", text: "Chondrozyten in Lakunen." },
    ],
  },
  "schwannom-histo": {
    art: "histo",
    ort: "Nerventumor, HE-Färbung.",
    normal: "Peripherer Nerv mit parallelen, welligen Fasern.",
    gewebe: [
      "Spindelzelliger Tumor ohne Epithel: mesenchymal oder neurogen.",
      "Palisadenstellung der Kerne: Differenzierung in Schwann-Zellen.",
    ],
    atypien: [
      "Zytologie: spindelige Kerne mit spitzen Enden, geringe Atypien.",
      "Antoni-B: zellarm, myxoid.",
      "Degenerative Kernatypien („ancient change“) sind kein Malignitätszeichen.",
    ],
    kriterien: [
      "Antoni-A- und Antoni-B-Areale, Verocay-Körperchen, Kapsel.",
      "Immunhistochemie: S100 und SOX10 diffus positiv.",
      "Bilaterale Vestibularisschwannome: NF2-assoziierte Schwannomatose.",
    ],
    schluss: "Verocay-Körperchen plus diffuse S100-Positivität beweisen das Schwannom. Neurofibrom: keine Kapsel, gemischte Zellen, S100 nur teilweise. Leiomyom: SMA und Desmin positiv.",
    marken: [
      { x: 68, y: 64, rx: 13, ry: 13, krank: true, name: "Verocay-Körperchen", text: "Zwei Kernreihen mit kernfreier fibrillärer Zone." },
      { x: 38, y: 45, rx: 14, ry: 16, krank: true, name: "Antoni-A-Areal", text: "Zellreich, Kerne in Zügen." },
      { x: 95, y: 20, rx: 5, ry: 9, name: "Blutgefäß", text: "Hyalinisierte Gefäßwände sind typisch." },
    ],
  },
  "oligodendrogliom": {
    art: "histo",
    ort: "Gehirntumor, HE-Färbung.",
    normal: "Marklager mit wenigen Gliazellen im Neuropil.",
    gewebe: [
      "Epithelähnlich dicht liegende runde Zellen, kein Drüsenmuster.",
      "Zuordnung zum Gehirn über Entnahmeort; GFAP und OLIG2 bestätigen Glia.",
    ],
    atypien: [
      "Runde, monomorphe Kerne, hohe Zelldichte.",
      "Verkalkungen häufig.",
    ],
    kriterien: [
      "WHO 2021: IDH-Mutation plus 1p/19q-Kodeletion sind obligat.",
      "Grad 3: erhöhte Mitosen, mikrovaskuläre Proliferation oder Nekrose. CDKN2A/B-Deletion.",
      "ATRX erhalten, TERT-Promotormutation.",
    ],
    schluss: "Morphologie allein genügt nicht mehr, erst die 1p/19q-Kodeletion beweist das Oligodendrogliom. Astrozytom: IDH-mutiert mit ATRX-Verlust ohne Kodeletion. Klarzelliges Nierenzellkarzinom als Metastase: Zytokeratin und PAX8 positiv.",
    marken: [
      { x: 15, y: 58, rx: 11, ry: 14, krank: true, name: "Tumorzellen mit perinukleärem Halo", text: "„Spiegeleizellen“, Fixationsartefakt." },
      { x: 34, y: 23, rx: 4, ry: 15, krank: true, name: "Verzweigte Kapillare", text: "„Chicken wire“." },
      { x: 42, y: 68, rx: 8, ry: 14, krank: true, name: "Vermehrte Gefäße", text: "Mikrovaskuläre Proliferation als Hinweis auf höheren Grad." },
      { x: 76, y: 17, rx: 4, ry: 6, krank: true, name: "Hyperchromatische Kernfigur", text: "Mitoseverdächtig." },
    ],
  },
  "uterusmyom-makro": {
    art: "makro",
    ort: "Uterustumor, Makropräparat, halbiert.",
    normal: "Myometrium graurosa, homogen.",
    gewebe: [
      "Derber, weißlicher, wirbeliger Knoten: glatte Muskulatur mit Kollagen.",
    ],
    atypien: [
      "Keine Nekrose, keine unscharfe Begrenzung.",
      "Histologisch: Faszikel spindeliger Zellen, zigarrenförmige Kerne.",
    ],
    kriterien: [
      "Benignität: keine Tumorzellnekrose, keine deutliche Atypie, unter 10 Mitosen pro 10 HPF.",
      "SMA, Desmin und Caldesmon positiv. Östrogen- und Progesteronrezeptor positiv.",
    ],
    schluss: "Scharf begrenzter, wirbeliger Knoten spricht für ein Leiomyom. Leiomyosarkom: weich, gelbrot, nekrotisch, infiltrativ.",
    marken: [
      { x: 75, y: 60, rx: 22, ry: 34, krank: true, name: "Leiomyom, Schnittfläche", text: "Wirbelig, grauweiß, vorquellend, scharf begrenzt." },
      { x: 24, y: 60, rx: 22, ry: 33, name: "Leiomyom, Außenfläche", text: "Glatte Pseudokapsel." },
    ],
  },
  "teratom-makro": {
    art: "makro",
    ort: "Ovarialzyste, Makropräparat, aufgeschnitten.",
    normal: "Ovar 3 bis 5 cm mit Follikeln.",
    gewebe: [
      "Zystischer Tumor mit Haut und Haaren: Differenzierung in Keimblattderivate.",
    ],
    atypien: [
      "Inhalt: Talg und Keratin.",
      "Reife Gewebe aller drei Keimblätter, meist ektodermal betont.",
    ],
    kriterien: [
      "Reifes Teratom: ausschließlich ausdifferenzierte Gewebe.",
      "Unreifes Teratom: embryonales, meist neuroektodermales Gewebe, danach Graduierung.",
      "Komplikationen: Torsion, Ruptur, maligne Transformation 1 bis 2 % (Plattenepithelkarzinom), Anti-NMDA-Rezeptor-Enzephalitis.",
    ],
    schluss: "Haarhaltige Zyste mit Wandknoten ist das reife zystische Teratom (Dermoidzyste). Beim postpubertären Mann gilt jedes Hodenteratom als potenziell maligne.",
    marken: [
      { x: 50, y: 36, rx: 30, ry: 9, krank: true, name: "Haare", text: "Ektodermales Derivat." },
      { x: 55, y: 84, rx: 15, ry: 8, krank: true, name: "Rokitansky-Protuberanz", text: "Solider Wandknoten, enthält oft Zähne, Fett und Knochen." },
      { x: 8, y: 45, rx: 4, ry: 22, name: "Zystenwand", text: "Von Epidermis ausgekleidet." },
    ],
  },
  "wilms-tumor": {
    art: "makro",
    ort: "Niere, Makropräparat, zwei Hälften.",
    normal: "Rinde und Mark deutlich getrennt.",
    gewebe: [
      "Restniere mit Ureter und Nierenbecken am unteren Rand: Niere.",
    ],
    atypien: [
      "Triphasisch: Blastem, Epithel (Tubuli), Stroma.",
      "Anaplasie: vergrößerte hyperchromatische Kerne, atypische Mitosen.",
    ],
    kriterien: [
      "WT1 im Blastem nukleär positiv.",
      "Stadien nach SIOP: in Europa nach präoperativer Chemotherapie, keine Biopsie vor Therapie bei typischem Bild.",
      "Assoziation: WAGR, Denys-Drash, Beckwith-Wiedemann.",
    ],
    schluss: "Großer, scharf begrenzter Nierentumor beim Kleinkind entspricht dem Nephroblastom. Neuroblastom: suprarenal, verkalkt, überschreitet die Mittellinie, Katecholamine erhöht.",
    marken: [
      { x: 27, y: 45, rx: 21, ry: 24, krank: true, name: "Nephroblastom", text: "Groß, homogen, hellgrau, rund, mit Pseudokapsel." },
      { x: 28, y: 17, rx: 12, ry: 9, krank: true, name: "Regressives Areal", text: "Dunkler, Nekrose." },
      { x: 78, y: 45, rx: 19, ry: 24, krank: true, name: "Gegenhälfte", text: "Septierter Aufbau." },
      { x: 30, y: 88, rx: 10, ry: 9, name: "Residuale Niere", text: "Verdrängt." },
    ],
  },
  "pneumocystis": {
    art: "histo",
    ort: "Bronchoalveoläre Lavage, Toluidinblau-Färbung, starke Vergrößerung.",
    normal: "Keine angefärbten Zysten.",
    gewebe: [
      "Ausstrich ohne Gewebeverband: Zytologie aus der Lavage.",
    ],
    atypien: [
      "Keine Sprossung, keine Hyphen.",
      "In HE schaumiges, eosinophiles intraalveoläres Exsudat.",
    ],
    kriterien: [
      "Mikroskopischer Nachweis: Grocott, Toluidinblau oder direkte Immunfluoreszenz.",
      "PCR aus BAL sensitiver, Kolonisation möglich. Beta-D-Glucan erhöht.",
      "Klinik: CD4 unter 200/µl, LDH erhöht, bilaterale Milchglastrübung.",
    ],
    schluss: "Nicht sprossende, kollabierte Zysten in der Lavage bei Immunsuppression beweisen Pneumocystis jirovecii. Histoplasma: kleiner, sprossend, intrazellulär. Cryptococcus: Kapsel, schmalbasige Sprossung.",
    marken: [
      { x: 13, y: 56, rx: 9, ry: 12, krank: true, name: "Zyste (Ascus)", text: "Rund, 5 bis 8 µm, Wand angefärbt." },
      { x: 61, y: 80, rx: 7, ry: 13, krank: true, name: "Kollabierte Zyste", text: "Becher- oder halbmondförmig, „eingedrückter Tischtennisball“." },
      { x: 43, y: 66, rx: 9, ry: 12, krank: true, name: "Überlappende Zysten", text: "Liegen in Gruppen." },
    ],
  },
  "histoplasmose": {
    art: "histo",
    ort: "Gewebe, Grocott-Versilberung, Pilze schwarzbraun, Hintergrund grün.",
    normal: "Keine angefärbten Erreger.",
    gewebe: [
      "Grüne Gegenfärbung zeigt Zellen ohne erkennbare Organstruktur, Organzuordnung klinisch.",
    ],
    atypien: [
      "Uniforme kleine Hefen, intrazellulär im Monozyten-Makrophagen-System.",
      "Keine Hyphen im Gewebe (dimorpher Pilz).",
    ],
    kriterien: [
      "Morphologie in Grocott oder PAS.",
      "Antigen in Urin oder Serum, Kultur, PCR.",
      "Exposition: Fledermaus- oder Vogelkot, Mississippi- und Ohio-Tal, Tropen.",
    ],
    schluss: "Kleine intrazelluläre Hefen in Makrophagen sprechen für Histoplasma capsulatum. Leishmanien: Kinetoplast, Grocott negativ. Blastomyces: groß, breitbasige Sprossung.",
    marken: [
      { x: 68, y: 33, rx: 10, ry: 18, krank: true, name: "Erregerhaltiger Makrophage", text: "Dicht mit Hefezellen gefüllt." },
      { x: 21, y: 64, rx: 9, ry: 15, krank: true, name: "Weiterer Makrophage", text: "Intrazelluläre Lage." },
      { x: 40, y: 55, rx: 11, ry: 20, krank: true, name: "Ovale Hefezellen", text: "2 bis 4 µm, einzelne mit schmalbasiger Sprossung." },
    ],
  },
  "alveolarproteinose": {
    art: "histo", normalbild: ["normal-lunge"],
    ort: "Lunge, HE-Färbung.",
    normal: "Alveolarlumina leer.",
    gewebe: [
      "Erhaltene Alveolarsepten um rundliche Räume: Lunge.",
    ],
    atypien: [
      "Architektur vollständig erhalten.",
      "Material PAS-positiv und diastaseresistent (Surfactant).",
    ],
    kriterien: [
      "Histologie oder BAL: milchige Lavage, PAS-positives Material, lamelläre Körper elektronenmikroskopisch.",
      "Autoimmune Form: Anti-GM-CSF-Antikörper im Serum.",
      "HR-CT: crazy paving.",
    ],
    schluss: "PAS-positives Material in Alveolen ohne Entzündung beweist die Alveolarproteinose. Lungenödem: homogen, PAS-negativ. Pneumocystis: schaumig, Grocott positiv.",
    marken: [
      { x: 29, y: 50, rx: 18, ry: 28, krank: true, name: "Intraalveoläres Material", text: "Eosinophil, feingranulär, azellulär." },
      { x: 50, y: 17, rx: 11, ry: 16, krank: true, name: "Weitere gefüllte Alveole", text: "Mit dichten Schollen." },
      { x: 71, y: 88, rx: 7, ry: 9, krank: true, name: "Verdichtete eosinophile Globuli", text: "Typischer Bestandteil." },
      { x: 50, y: 47, rx: 6, ry: 7, name: "Alveolarseptum", text: "Zart, kaum Entzündung." },
    ],
  },
  "appendix-carcinoid": {
    art: "makro",
    ort: "Appendix vermiformis, Makropräparat, vier Querschnitte.",
    normal: "Lumen offen, Wand dreischichtig.",
    gewebe: [
      "Rundes Hohlorgan mit Wandschichtung in gelbem Fettgewebe: Appendix mit Mesoappendix.",
    ],
    atypien: [
      "Gelbe Farbe nach Formalinfixierung.",
      "Histologisch: uniforme Zellnester, Salz-und-Pfeffer-Chromatin, meist an der Spitze.",
    ],
    kriterien: [
      "Synaptophysin und Chromogranin A positiv.",
      "Graduierung über Ki-67 und Mitosen: G1 unter 3 %, G2 3 bis 20 %, G3 über 20 %.",
      "Therapie nach Größe: unter 1 cm Appendektomie, über 2 cm rechtsseitige Hemikolektomie.",
    ],
    schluss: "Gelber, fester Knoten in der Appendix entspricht dem neuroendokrinen Tumor, meist ein Zufallsbefund. Karzinoidsyndrom nur bei Lebermetastasen.",
    marken: [
      { x: 20, y: 33, rx: 7, ry: 9, krank: true, name: "Neuroendokriner Tumor im Lumen", text: "Gelb, fest, scharf begrenzt." },
      { x: 68, y: 27, rx: 6, ry: 9, krank: true, name: "Zweiter Querschnitt", text: "Lumen verlegt." },
      { x: 85, y: 78, rx: 6, ry: 9, krank: true, name: "Dritter Querschnitt", text: "Gleicher Befund." },
      { x: 57, y: 38, rx: 5, ry: 7, name: "Mesoappendix", text: "Infiltration ist prognostisch relevant." },
    ],
  },
  "medulloblastom": {
    art: "histo",
    ort: "Kleinhirntumor, HE-Färbung.",
    normal: "Kleinhirnrinde mit Molekular-, Purkinje- und Körnerschicht.",
    gewebe: [
      "Keine Rindenschichtung mehr erkennbar.",
      "Zuordnung über Lokalisation (Kleinhirn, vierter Ventrikel) und neuronale Marker.",
    ],
    atypien: [
      "Kern-Plasma-Relation stark erhöht, Nukleolen unauffällig.",
      "Homer-Wright-Rosetten möglich.",
    ],
    kriterien: [
      "Embryonaler Tumor des Kleinhirns, ZNS-WHO-Grad 4.",
      "Molekulare Gruppen: WNT, SHH (TP53-Wildtyp oder -mutiert), Gruppe 3, Gruppe 4.",
      "Synaptophysin positiv, INI1 erhalten.",
    ],
    schluss: "Klein-, rund-, blauzelliger Tumor im Kleinhirn eines Kindes ist bis zum Gegenbeweis ein Medulloblastom. AT/RT: INI1-Verlust. Ependymom: perivaskuläre Pseudorosetten. Pilozytisches Astrozytom: Rosenthal-Fasern.",
    marken: [
      { x: 32, y: 45, rx: 18, ry: 22, krank: true, name: "Dichte kleinzellige Tumorzellen", text: "Runde bis eckige hyperchromatische Kerne." },
      { x: 75, y: 36, rx: 6, ry: 6, krank: true, name: "Hyperchromatische Kernfiguren", text: "Apoptosen und Mitosen." },
      { x: 53, y: 53, rx: 7, ry: 7, name: "Kapillare", text: "Zartes Stroma." },
      { x: 92, y: 45, rx: 6, ry: 9, name: "Gefäß", text: "Erythrozytenhaltig." },
    ],
  },
  "haemangioblastom": {
    art: "histo",
    ort: "Kleinhirntumor, HE-Färbung.",
    normal: "Kleinhirnrinde.",
    gewebe: [
      "Kein erhaltenes Hirngewebe im Ausschnitt.",
      "Dichtes Kapillarnetz plus lipidhaltige Zellen lenken auf Hämangioblastom oder klarzelliges Nierenzellkarzinom.",
    ],
    atypien: [
      "Zwei Komponenten: Stromazellen und Kapillaren.",
      "Vereinzelt degenerativ vergrößerte, hyperchromatische Kerne ohne Malignitätswert.",
    ],
    kriterien: [
      "Inhibin A und Brachyury positiv, PAX8 und Zytokeratin negativ.",
      "VHL-Mutation, bei jungen oder multiplen Fällen Von-Hippel-Lindau-Syndrom.",
      "MRT: Zyste mit kontrastmittelaufnehmendem Wandknoten. Polyglobulie durch Erythropoetin.",
    ],
    schluss: "Inhibinpositive lipidreiche Stromazellen im Kapillarnetz beweisen das Hämangioblastom. Wichtigste Abgrenzung ist die Metastase eines klarzelligen Nierenzellkarzinoms (PAX8 positiv), beide kommen bei VHL vor.",
    marken: [
      { x: 60, y: 34, rx: 10, ry: 11, krank: true, name: "Lipidreiche Stromazellen", text: "Helles, vakuoliges Zytoplasma, eigentliche Tumorzellen." },
      { x: 29, y: 82, rx: 7, ry: 7, krank: true, name: "Große Lipidvakuolen", text: "Optisch leer." },
      { x: 78, y: 58, rx: 11, ry: 13, krank: true, name: "Zellreiche Ansammlung kleiner Zellen", text: "Extramedulläre Hämatopoese möglich." },
    ],
  },
  "lebermetastasen": {
    art: "makro",
    ort: "Leber, Makropräparat, Schnittfläche.",
    normal: "Homogen rotbraun.",
    gewebe: [
      "Rotbraunes Parenchym mit Portalgefäßen: Leber. Primärtumor laut Quelle: Pankreaskarzinom.",
      "Restparenchym glatt, keine Regeneratknoten: keine Zirrhose.",
    ],
    atypien: [
      "Multiple, unterschiedlich große Herde: hämatogene Aussaat in mehreren Schüben.",
    ],
    kriterien: [
      "Häufigste Primärtumoren: kolorektal, Pankreas, Mamma, Lunge.",
      "Immunhistochemie: CK20 und CDX2 (Kolon), CK7 und TTF-1 (Lunge), GATA3 (Mamma).",
    ],
    schluss: "Multiple weiße Knoten in nicht zirrhotischer Leber sind Metastasen. HCC: meist solitär in Zirrhose.",
    marken: [
      { x: 26, y: 28, rx: 11, ry: 18, krank: true, name: "Metastase", text: "Weiß, scharf begrenzt, lobuliert." },
      { x: 48, y: 38, rx: 8, ry: 13, krank: true, name: "Weitere Metastase", text: "Zentrale Einziehung." },
      { x: 89, y: 63, rx: 8, ry: 14, krank: true, name: "Subkapsuläre Metastase", text: "Umbilikation an der Oberfläche." },
      { x: 74, y: 26, rx: 6, ry: 9, name: "Tumorfreies Leberparenchym", text: "Nicht zirrhotisch." },
    ],
  },
  "pott-gibbus": {
    art: "makro",
    ort: "Wirbelsäule, sagittal gesägtes Museumspräparat.",
    normal: "Wirbelkörper rechteckig, Kyphose harmonisch.",
    gewebe: [
      "Segmentale Knochen mit Disci und Spinalkanal: Wirbelsäule.",
    ],
    atypien: [
      "Ventraler Befall durch hämatogene Streuung in die subchondrale Spongiosa, Disci lange erhalten.",
      "Senkungsabszess entlang des M. psoas.",
    ],
    kriterien: [
      "Erregernachweis: Ziehl-Neelsen, PCR, Kultur aus CT-gesteuerter Biopsie.",
      "Histologie: verkäsende epitheloidzellige Granulome mit Langhans-Riesenzellen.",
    ],
    schluss: "Spitzwinkliger Gibbus durch Kollaps benachbarter Wirbelkörper spricht für Spondylitis tuberculosa. Bakterielle Spondylodiszitis: früher Diskusbefall. Osteoporose: keilförmige Einzelwirbel ohne Destruktion.",
    marken: [
      { x: 45, y: 39, rx: 7, ry: 6, krank: true, name: "Destruierte Wirbelkörper", text: "Kollaps ventral, Scheitel des Gibbus." },
      { x: 34, y: 36, rx: 5, ry: 9, krank: true, name: "Anguläre Kyphose", text: "Spinalkanal abgeknickt, Gefahr der Querschnittlähmung." },
      { x: 55, y: 58, rx: 5, ry: 9, name: "Erhaltener Wirbelkörper", text: "Regelrechte Höhe." },
      { x: 38, y: 53, rx: 3, ry: 9, name: "Spinalkanal", text: "Kaudal der Läsion." },
    ],
  },
  "osteosarkom": {
    art: "histo",
    ort: "Knochentumor, HE-Färbung, starke Vergrößerung.",
    normal: "Lamellenknochen mit Osteozyten und einreihigem Osteoblastensaum.",
    gewebe: [
      "Homogene eosinophile Matrix mit eingeschlossenen Zellen: Osteoid.",
      "Kein lamellärer Aufbau, keine Osteone: pathologische Knochenbildung.",
    ],
    atypien: [
      "Hochgradige Pleomorphie, Hyperchromasie, atypische Mitosen, Nekrosen.",
      "Osteoblastische, chondroblastische und fibroblastische Subtypen.",
    ],
    kriterien: [
      "Beweisend: maligne Zellen, die direkt Osteoid bilden, auch in kleiner Menge.",
      "SATB2 positiv (nicht spezifisch).",
      "Radiologie: metaphysäre Läsion am Knie, Sunburst, Codman-Dreieck. Alkalische Phosphatase und LDH prognostisch.",
      "Regressionsgrad nach neoadjuvanter Chemotherapie: unter 10 % vitaler Tumor günstig.",
    ],
    schluss: "Osteoid aus atypischen Zellen beweist das Osteosarkom. Chondrosarkom: Knorpelmatrix ohne Osteoid. Ewing-Sarkom: kleine runde Zellen ohne Matrix, EWSR1-Fusion. Kallus: Osteoblastensaum ohne Atypien.",
    marken: [
      { x: 43, y: 45, rx: 14, ry: 20, krank: true, name: "Tumorosteoid", text: "Unregelmäßig, spitzenartig, direkt von Tumorzellen gebildet." },
      { x: 71, y: 54, rx: 9, ry: 9, krank: true, name: "Pleomorphe Tumorzellen", text: "Große hyperchromatische Kerne, variable Form." },
      { x: 73, y: 81, rx: 9, ry: 8, krank: true, name: "Weitere atypische Zellen", text: "Anisokaryose." },
      { x: 48, y: 48, rx: 5, ry: 6, krank: true, name: "In Osteoid eingeschlossene Tumorzelle", text: "Atypischer Kern statt kleinem Osteozyten." },
    ],
  },
  "chondrosarkom": {
    art: "histo",
    ort: "Knochentumor, HE-Färbung.",
    normal: "Hyaliner Knorpel zellarm mit kleinen Kernen in Lakunen.",
    gewebe: [
      "Bläulich-myxoide Grundsubstanz mit eingelagerten Zellen: chondrogene Differenzierung.",
      "Lobulierte Begrenzung gegen Fett- und Bindegewebe.",
    ],
    atypien: [
      "Kernvergrößerung, Hyperchromasie, Doppelkernigkeit, mehrere Zellen pro Lakune.",
      "Myxoide Matrixveränderung spricht für höheren Grad.",
    ],
    kriterien: [
      "Infiltration des Markraums mit Einschluss präexistenter Spongiosabälkchen („Permeation“).",
      "Graduierung 1 bis 3 nach Zellularität, Kernatypie und Mitosen. Grad 1 stammnah: Chondrosarkom, in Extremitäten: atypischer kartilaginärer Tumor.",
      "IDH1- oder IDH2-Mutation häufig.",
    ],
    schluss: "Zellreicher atypischer Knorpel mit Invasion ist ein Chondrosarkom. Enchondrom: zellarm, kleine Kerne, keine Permeation. Entscheidend ist die Korrelation mit der Bildgebung (Scalloping, Größe über 5 cm, Schmerz).",
    marken: [
      { x: 57, y: 52, rx: 20, ry: 25, krank: true, name: "Zellreiche chondromyxoide Matrix", text: "Zelldichte deutlich erhöht." },
      { x: 32, y: 27, rx: 14, ry: 16, krank: true, name: "Einblutung", text: "Erweitertes Gefäß im Tumor." },
      { x: 78, y: 5, rx: 12, ry: 7, name: "Angrenzendes Fettgewebe", text: "Beurteilung der Invasionsfront." },
      { x: 93, y: 65, rx: 6, ry: 18, name: "Kollagenes Bindegewebe", text: "Tumorrand." },
    ],
  },
  "fibroese-dysplasie": {
    art: "histo",
    ort: "Knochenläsion, HE-Färbung, Übersicht.",
    normal: "Lamellenknochen mit Fettmark.",
    gewebe: [
      "Knochenbälkchen in fibrösem Stroma statt Knochenmark: fibroossäre Läsion.",
    ],
    atypien: [
      "Direkte metaplastische Knochenbildung aus dem Stroma.",
      "Keine Nekrose, keine Pleomorphie, kaum Mitosen.",
    ],
    kriterien: [
      "Trias: Geflechtknochen, fehlender Osteoblastensaum, blandes fibröses Stroma.",
      "GNAS-Mutation (R201). Radiologisch Milchglasmatrix.",
      "Polyostotisch mit Café-au-lait-Flecken und Pubertas praecox: McCune-Albright-Syndrom.",
    ],
    schluss: "Bälkchen ohne Osteoblastensaum beweisen die fibröse Dysplasie. Osteofibröse Dysplasie: mit Osteoblastensaum, Tibiakortikalis. Niedriggradiges Osteosarkom: Infiltration, MDM2-Amplifikation.",
    marken: [
      { x: 86, y: 42, rx: 9, ry: 11, krank: true, name: "Geflechtknochenbälkchen", text: "C-förmig, „chinesische Schriftzeichen“." },
      { x: 33, y: 60, rx: 8, ry: 12, krank: true, name: "Weiteres Bälkchen", text: "Kein Osteoblastensaum." },
      { x: 47, y: 27, rx: 8, ry: 8, krank: true, name: "Fibröses Stroma", text: "Zellreich, spindelzellig, ohne Atypien." },
    ],
  },
  "de-quervain": {
    art: "histo",
    ort: "Glandula thyroidea, HE-Färbung.",
    normal: "Follikel mit einschichtigem Epithel und Kolloid.",
    gewebe: [
      "Kolloidhaltige Follikel im gesamten Bild: Schilddrüse.",
    ],
    atypien: [
      "Fleckiger Befall, frühe Phase mit Neutrophilen, dann Granulome mit mehrkernigen Riesenzellen.",
      "Keine Verkäsung.",
    ],
    kriterien: [
      "Follikelruptur, Kolloidphagozytose durch Riesenzellen, granulomatöses Infiltrat.",
      "Klinik: druckdolente Schilddrüse nach Virusinfekt, BSG stark erhöht, Szintigraphie mit verminderter Aufnahme.",
    ],
    schluss: "Um Kolloid zentrierte Granulome beweisen die subakute granulomatöse Thyreoiditis. Hashimoto: Lymphfollikel und Onkozyten. Palpationsthyreoiditis: einzelne kleine Granulome ohne Klinik.",
    marken: [
      { x: 69, y: 57, rx: 18, ry: 24, krank: true, name: "Follikelzentriertes Granulom", text: "Ring aus Makrophagen und Lymphozyten." },
      { x: 71, y: 57, rx: 7, ry: 11, krank: true, name: "Freigesetztes Kolloid", text: "Zentrum der Entzündung, Follikelepithel zerstört." },
      { x: 16, y: 32, rx: 8, ry: 12, name: "Regelrechter Follikel", text: "Epithel und Kolloid erhalten." },
      { x: 40, y: 85, rx: 9, ry: 11, name: "Regelrechter Follikel", text: "Vergleich." },
    ],
  },
  "nsd-adenom": {
    art: "histo",
    ort: "Glandula parathyroidea, HE-Färbung, Übersicht.",
    normal: "Hauptzellen mit etwa 30 bis 50 % Fettgewebe beim Erwachsenen.",
    gewebe: [
      "Kleine uniforme Zellen in Strängen mit eingestreutem Fett am rechten Rand: Nebenschilddrüse.",
      "Kein Kolloid, keine Follikel im Restgewebe: nicht Schilddrüse.",
    ],
    atypien: [
      "Uniforme Hauptzellen, oxyphile Zellen möglich.",
      "Fokale Kernpolymorphie ist kein Malignitätszeichen.",
    ],
    kriterien: [
      "Eine vergrößerte Drüse, übrige normal, Randsaum aus normalem Gewebe.",
      "Intraoperativer PTH-Abfall über 50 %.",
      "Karzinom: Gefäß- oder Kapselinvasion, Parafibrominverlust (CDC73).",
    ],
    schluss: "Fettfreier Knoten mit normalem Randsaum spricht für ein Adenom. Hyperplasie: mehrere Drüsen betroffen, kein Randsaum, an MEN 1 denken.",
    marken: [
      { x: 35, y: 60, rx: 16, ry: 30, krank: true, name: "Adenom", text: "Zellreich, kein stromales Fett." },
      { x: 54, y: 50, rx: 2.5, ry: 40, krank: true, name: "Scharfe Begrenzung", text: "Zarte Kapsel." },
      { x: 83, y: 45, rx: 7, ry: 20, name: "Residuale normale Drüse", text: "„Randsaum“ mit Fett, stützt die Diagnose." },
      { x: 79, y: 13, rx: 5, ry: 8, name: "Fettgewebe", text: "Physiologisch." },
    ],
  },
  "nnr-karzinom": {
    art: "makro",
    ort: "Nebennierentumor, Makropräparat.",
    normal: "Nebenniere 4 bis 6 g.",
    gewebe: [
      "Topographische Zuordnung über Operationssitus, normales Nebennierengewebe nicht mehr erkennbar.",
    ],
    atypien: [
      "Bunte Schnittfläche, unscharfe Begrenzung, Invasion von V. renalis oder V. cava möglich.",
    ],
    kriterien: [
      "Weiss-Score ab 3 von 9: hoher Kerngrad, über 5 Mitosen pro 50 HPF, atypische Mitosen, wenig klare Zellen, diffuse Architektur, Nekrose, Invasion von Venen, Sinusoiden oder Kapsel.",
      "SF-1, Inhibin und Melan-A positiv. Ki-67 prognostisch.",
      "Hormonprofil: Cortisol und Androgene häufig erhöht.",
    ],
    schluss: "Größe über 10 cm mit Nekrose spricht für ein Karzinom. Adenom: unter 4 cm, homogen gelb. Phäochromozytom: Chromogranin A positiv, vor jedem Eingriff ausschließen.",
    marken: [
      { x: 62, y: 42, rx: 23, ry: 34, krank: true, name: "Nebennierenrindenkarzinom", text: "Grobknotig, über 10 cm." },
      { x: 52, y: 62, rx: 7, ry: 11, krank: true, name: "Nekrose", text: "Gelbweiß, bröckelig." },
      { x: 38, y: 57, rx: 7, ry: 8, krank: true, name: "Einblutung", text: "Dunkelrot." },
    ],
  },
  "neuroblastom": {
    art: "histo",
    ort: "Tumorgewebe, blaue Kernfärbung.",
    normal: "Nebennierenmark mit chromaffinen Zellen.",
    gewebe: [
      "Kein Organgewebe erhalten. Zuordnung über Lokalisation (Nebenniere, Grenzstrang) und PHOX2B.",
    ],
    atypien: [
      "Klein-, rund-, blauzelliger Tumor mit Neuropil.",
      "Reifung über Ganglienzellen zum Ganglioneurom möglich.",
    ],
    kriterien: [
      "Histologie oder Knochenmarkbefall plus erhöhte Katecholaminmetaboliten (Homovanillinsäure, Vanillinmandelsäure).",
      "Klassifikation nach Shimada: Schwann-Stroma, Differenzierung, Mitose-Karyorrhexis-Index, Alter.",
      "MYCN-Amplifikation: Hochrisiko. MIBG-Szintigraphie.",
    ],
    schluss: "Homer-Wright-Rosetten mit Neuropil und PHOX2B sichern das Neuroblastom. Ewing-Sarkom: CD99, EWSR1-Fusion. Rhabdomyosarkom: Desmin, Myogenin. Lymphom: CD45.",
    marken: [
      { x: 69, y: 37, rx: 8, ry: 9, krank: true, name: "Homer-Wright-Rosette", text: "Zellkranz um fibrilläres Neuropil, kein Lumen." },
      { x: 43, y: 34, rx: 5, ry: 11, krank: true, name: "Weitere Rosette", text: "Pseudorosette." },
      { x: 54, y: 43, rx: 5, ry: 8, krank: true, name: "Weitere Rosette", text: "Neuronale Differenzierung." },
      { x: 63, y: 11, rx: 11, ry: 9, krank: true, name: "Undifferenzierte Neuroblasten", text: "Kleine, runde, hyperchromatische Kerne." },
    ],
  },
  "paragangliom": {
    art: "histo",
    ort: "Tumor des Glomus caroticum, HE-Färbung.",
    normal: "Glomus caroticum als kleines Zellnest an der Karotisbifurkation.",
    gewebe: [
      "Links dickwandiges Gefäß: gefäßnahe Lage.",
      "Zellnester mit Kapillarsepten: neuroendokrines Muster.",
    ],
    atypien: [
      "Hauptzellen mit granulärem Zytoplasma, runde Kerne, feines Chromatin.",
      "Sustentakularzellen in der Peripherie der Nester.",
    ],
    kriterien: [
      "Synaptophysin, Chromogranin A, INSM1 und GATA3 positiv; Zytokeratin negativ; S100 in Sustentakularzellen.",
      "SDHB-Verlust weist auf Keimbahnmutation und Metastasierungsrisiko hin.",
      "Lokalisation: Karotisbifurkation, Mittelohr, Vagus, retroperitoneal (Zuckerkandl-Organ).",
    ],
    schluss: "Zellballen mit Sustentakularzellen und negativem Zytokeratin beweisen das Paragangliom. Neuroendokriner Tumor: Zytokeratin positiv. In der Nebenniere heißt derselbe Tumor Phäochromozytom.",
    marken: [
      { x: 82, y: 50, rx: 9, ry: 10, krank: true, name: "Zellballen", text: "Nester heller Hauptzellen." },
      { x: 58, y: 35, rx: 9, ry: 10, krank: true, name: "Weitere Zellballen", text: "Durch zarte Kapillarsepten getrennt." },
      { x: 5, y: 60, rx: 5, ry: 20, name: "Arterie", text: "Erythrozytengefülltes Lumen." },
      { x: 27, y: 85, rx: 5, ry: 12, name: "Stauungsblutung", text: "Am Tumorrand." },
    ],
  },
  "brenner-tumor": {
    art: "makro",
    ort: "Ovarialtumor, Makropräparat, Schnittfläche.",
    normal: "Ovar mit Follikeln und Corpora albicantia.",
    gewebe: [
      "Solider, derber Ovarialtumor mit Kapsel.",
    ],
    atypien: [
      "Keine Nekrose, keine papillären Anteile.",
      "Histologisch: Nester urothelähnlicher Zellen mit Kaffeebohnenkernen in fibrösem Stroma.",
    ],
    kriterien: [
      "Urotheliale Zellnester: GATA3, p63 und Uroplakin positiv.",
      "Benigne, Borderline- und maligne Form nach Epithelproliferation und Stromainvasion.",
    ],
    schluss: "Makroskopisch nicht vom Fibrom zu trennen, beweisend sind die urothelialen Nester. Granulosazelltumor: gelb mit Einblutungen, Call-Exner-Körperchen.",
    marken: [
      { x: 30, y: 35, rx: 20, ry: 28, krank: true, name: "Solider Tumorknoten", text: "Gelbweiß, homogen, scharf begrenzt." },
      { x: 70, y: 34, rx: 20, ry: 27, krank: true, name: "Zweiter Tumorknoten", text: "Fibromähnlich." },
      { x: 52, y: 76, rx: 12, ry: 13, krank: true, name: "Gelbliches Areal", text: "Regressive Veränderung." },
    ],
  },
  "krukenberg": {
    art: "makro",
    ort: "Ovar, Makropräparat außen und Schnittfläche, darunter HE-Histologie in zwei Vergrößerungen.",
    normal: "Ovarialstroma mit Follikeln.",
    gewebe: [
      "Vergrößertes, knolliges Ovar mit erhaltener Form.",
      "Histologie: Ovarialkapsel in der Übersicht unten links.",
    ],
    atypien: [
      "Diffuse Einzelzellinfiltration, reaktive Stromahyperplasie.",
    ],
    kriterien: [
      "Metastase mit muzinhaltigen Siegelringzellen (über 10 %) im Ovar.",
      "In etwa 80 % bilateral. Primärtumor meist Magen, seltener Kolon, Mamma, Appendix.",
      "CK7 und CK20 variabel, CDX2 (intestinal), PAX8 negativ (Ausschluss eines Ovarialprimarius).",
    ],
    schluss: "Siegelringzellen im Ovar belegen die Metastase. Bilateral vergrößerte solide Ovarien erfordern eine Gastroskopie.",
    marken: [
      { x: 21, y: 30, rx: 19, ry: 17, krank: true, name: "Vergrößertes Ovar", text: "Glatte, knollige Oberfläche." },
      { x: 72, y: 24, rx: 23, ry: 18, krank: true, name: "Solide Schnittfläche", text: "Weißlich, derb." },
      { x: 69, y: 81, rx: 4, ry: 5, krank: true, name: "Siegelringzellen", text: "Muzinvakuole, exzentrischer Kern." },
      { x: 57, y: 58, rx: 8, ry: 7, krank: true, name: "Zellreiches Stroma", text: "Storiforme Stromaproliferation." },
    ],
  },
  "choriokarzinom": {
    art: "histo",
    ort: "Tumorgewebe, HE-Färbung.",
    normal: "Plazentazotten mit zweischichtigem Trophoblast.",
    gewebe: [
      "Zwei trophoblastäre Zelltypen ohne Zotten: Trophoblasttumor.",
    ],
    atypien: [
      "Biphasisches, plexiformes Muster beider Zelltypen.",
      "Ausgeprägte Atypie, atypische Mitosen, zentrale Nekrose.",
    ],
    kriterien: [
      "Fehlende Chorionzotten.",
      "Beta-hCG in Serum und Immunhistochemie stark positiv.",
      "Frühe hämatogene Metastasierung: Lunge, Gehirn, Leber, Vagina.",
    ],
    schluss: "Biphasischer Trophoblast ohne Zotten mit Hämorrhagie und hohem hCG beweist das Choriokarzinom. Blasenmole: Zotten vorhanden. Plazentabetttumor: intermediärer Trophoblast, hPL positiv, hCG niedrig.",
    marken: [
      { x: 35, y: 60, rx: 9, ry: 12, krank: true, name: "Zytotrophoblast", text: "Einkernige Zellen, helles Zytoplasma, prominente Nukleolen." },
      { x: 24, y: 66, rx: 5, ry: 6, krank: true, name: "Synzytiotrophoblast", text: "Mehrkernig, dunkles Zytoplasma, umhüllt den Zytotrophoblast." },
      { x: 62, y: 80, rx: 20, ry: 12, krank: true, name: "Ausgedehnte Hämorrhagie", text: "Folge der Gefäßinvasion." },
    ],
  },
  "dottersacktumor": {
    art: "histo",
    ort: "Keimzelltumor, HE-Färbung, vier Ausschnitte, d farbig schematisiert.",
    normal: "Hodentubuli oder Ovarialstroma.",
    gewebe: [
      "Keine erhaltene Organarchitektur, retikuläres Tumormuster.",
    ],
    atypien: [
      "Vielfältige Muster: mikrozystisch, endodermaler Sinus, solide, hepatoid.",
      "Eosinophile, PAS-positive, diastaseresistente hyaline Globuli.",
    ],
    kriterien: [
      "AFP im Serum erhöht.",
      "SALL4, AFP und Glypican-3 positiv; OCT3/4 und CD30 negativ.",
      "Schiller-Duval-Körperchen pathognomonisch, nur in etwa der Hälfte vorhanden.",
    ],
    schluss: "Schiller-Duval-Körperchen plus AFP beweisen den Dottersacktumor, den häufigsten Hodentumor des Kleinkinds.",
    marken: [
      { x: 61, y: 50, rx: 9, ry: 38, krank: true, name: "Schiller-Duval-Körperchen (c)", text: "Zentrales Gefäß, umgeben von Tumorzellen im Spaltraum." },
      { x: 85, y: 50, rx: 9, ry: 38, krank: true, name: "Schema (d)", text: "Rot Gefäß, blau Bindegewebe, grün Tumorzellsaum." },
      { x: 11, y: 55, rx: 9, ry: 35, krank: true, name: "Retikulär-mikrozystisches Muster (a)", text: "Häufigstes Wachstumsmuster." },
    ],
  },
  "embryonales-karzinom": {
    art: "histo", normalbild: ["normal-hoden"],
    ort: "Hodentumor, HE-Färbung, starke Vergrößerung.",
    normal: "Tubuli seminiferi mit geordneter Reifung.",
    gewebe: [
      "Keine Tubuli erkennbar, Hodenparenchym ersetzt. Zuordnung über Entnahmeort.",
    ],
    atypien: [
      "Vesikuläre, stark pleomorphe Kerne, grobe Nukleolen.",
      "Solide, glanduläre und papilläre Muster.",
    ],
    kriterien: [
      "OCT3/4, SALL4 und CD30 positiv; CD117 negativ; Zytokeratin positiv.",
      "Meist Bestandteil eines gemischten Keimzelltumors.",
      "AFP und Beta-hCG können erhöht sein.",
    ],
    schluss: "CD30-positive, hochgradig atypische Keimzellen beweisen das embryonale Karzinom. Seminom: uniforme Zellen, klare Membranen, CD117 positiv, CD30 negativ.",
    marken: [
      { x: 52, y: 38, rx: 18, ry: 18, krank: true, name: "Tumorzellverband", text: "Große Zellen, überlappende Kerne, unscharfe Zellgrenzen." },
      { x: 60, y: 21, rx: 4, ry: 6, krank: true, name: "Mitose oder Apoptose", text: "Hohe proliferative Aktivität." },
      { x: 12, y: 70, rx: 11, ry: 22, krank: true, name: "Tumornekrose", text: "Eosinophil mit Kernstaub." },
    ],
  },
  "leiomyosarkom": {
    art: "makro",
    ort: "Uterus, Makropräparat, aufgeschnitten.",
    normal: "Myometrium gleichmäßig, Cavum schlitzförmig.",
    gewebe: [
      "Birnenförmiges Organ mit Zervix links: Uterus.",
    ],
    atypien: [
      "Unscharfe Begrenzung, Verlust der wirbeligen Schnittfläche.",
      "Histologisch: hyperzelluläre Faszikel, Pleomorphie, atypische Mitosen.",
    ],
    kriterien: [
      "Stanford-Kriterien, mindestens zwei: deutliche Zytoatypie, ab 10 Mitosen pro 10 HPF, Tumorzellnekrose.",
      "Desmin, SMA und Caldesmon positiv, p53 und p16 häufig verändert.",
    ],
    schluss: "Weicher, nekrotischer, infiltrierender Tumor spricht für das Leiomyosarkom. Es entsteht meist de novo. Wegen möglicher Aussaat keine Morcellation bei Verdacht.",
    marken: [
      { x: 54, y: 48, rx: 9, ry: 20, krank: true, name: "Tumor in der Uteruswand", text: "Weich, rotbraun, zerfallend." },
      { x: 84, y: 48, rx: 9, ry: 18, krank: true, name: "Gegenhälfte", text: "Nekrose und Einblutung." },
      { x: 8, y: 45, rx: 5, ry: 9, name: "Cervix uteri", text: "Regelrecht." },
    ],
  },
  "phylloides": {
    art: "histo", normalbild: ["normal-mamma"],
    ort: "Mamma, HE-Färbung, Übersicht.",
    normal: "Lobuli in kollagenem Stroma.",
    gewebe: [
      "Zweireihiges Epithel und Drüsenläppchen am linken Rand: Mamma.",
      "Biphasischer Tumor aus Stroma und Epithel.",
    ],
    atypien: [
      "Stromazellularität erhöht, Kerne spindelig.",
      "Epithel ohne wesentliche Atypie.",
    ],
    kriterien: [
      "Graduierung in benigne, Borderline und maligne nach Zellularität, Atypie, Mitosen (unter 5, 5 bis 9, ab 10 pro 10 HPF), stromaler Überwucherung und Randbegrenzung.",
      "Therapie: Exzision mit freiem Rand, Metastasierung hämatogen.",
    ],
    schluss: "Blattförmige Protrusionen mit zellreichem Stroma unterscheiden den Phylloidestumor vom Fibroadenom. Das biologische Verhalten bestimmt das Stroma.",
    marken: [
      { x: 48, y: 23, rx: 12, ry: 13, krank: true, name: "Blattförmige Stromaprotrusion", text: "Ragt in einen zystischen Spalt." },
      { x: 52, y: 38, rx: 14, ry: 4, krank: true, name: "Epithelialer Spaltraum", text: "Von zweireihigem Epithel ausgekleidet." },
      { x: 47, y: 75, rx: 14, ry: 14, krank: true, name: "Zellreiches Stroma", text: "Subepitheliale Verdichtung." },
      { x: 5, y: 60, rx: 5, ry: 22, name: "Angrenzendes Mammaparenchym", text: "Fibrozystisch verändert." },
      { x: 22, y: 50, rx: 3, ry: 40, name: "Tumorrand", text: "Hier begrenzt." },
    ],
  },
  "lobulaeres-karzinom": {
    art: "histo", normalbild: ["normal-mamma"],
    ort: "Mamma, HE-Färbung.",
    normal: "Zweireihige Gänge in tumorfreiem Stroma.",
    gewebe: [
      "Gangstruktur mit offenem Lumen in kollagenem Stroma: Mamma.",
    ],
    atypien: [
      "Kleine monomorphe Zellen, geringe Pleomorphie, intrazytoplasmatische Lumina.",
      "Wenig Stromareaktion, daher klinisch und mammographisch oft okkult.",
    ],
    kriterien: [
      "E-Cadherin-Verlust (CDH1), p120-Catenin zytoplasmatisch.",
      "Meist ER- und PR-positiv, HER2-negativ.",
      "Häufig multizentrisch oder bilateral. Metastasen in Peritoneum, Ovar und Gastrointestinaltrakt.",
    ],
    schluss: "Einzelzellketten mit E-Cadherin-Verlust beweisen das invasive lobuläre Karzinom. Karzinom vom nicht-speziellen Typ: Drüsen und solide Verbände, E-Cadherin positiv.",
    marken: [
      { x: 54, y: 50, rx: 13, ry: 12, name: "Ductus", text: "Nicht neoplastisch, erhalten." },
      { x: 30, y: 66, rx: 8, ry: 7, krank: true, name: "Einreihige Tumorzellketten", text: "„Indian file“-Muster (single file)." },
      { x: 40, y: 86, rx: 14, ry: 7, krank: true, name: "Diskohäsive Einzelzellen", text: "Infiltrieren das Stroma ohne Desmoplasie." },
      { x: 70, y: 80, rx: 10, ry: 6, krank: true, name: "Konzentrische Anordnung", text: "Targetoid um den Gang." },
    ],
  },
  "adenoidzystisch": {
    art: "histo", normalbild: ["parotis-histo"],
    ort: "Speicheldrüsentumor, HE-Färbung.",
    normal: "Azini und zweireihige Gänge.",
    gewebe: [
      "Kein erhaltenes Drüsenläppchen. Zuordnung über Entnahmeort und biphasische Zellpopulation.",
    ],
    atypien: [
      "Kleine basaloide Zellen, eckige hyperchromatische Kerne, wenig Zytoplasma.",
      "Zwei Zellarten: luminale Gangzellen und abluminale Myoepithelzellen.",
      "Perineuralinvasion charakteristisch.",
    ],
    kriterien: [
      "CD117 luminal, p63 abluminal positiv.",
      "MYB::NFIB-Fusion.",
      "Graduierung nach solidem Anteil, über 30 % hochgradig.",
    ],
    schluss: "Kribriforme Nester aus zwei Zellarten mit Perineuralinvasion sprechen für das adenoidzystische Karzinom. Pleomorphes Adenom: chondromyxoides Stroma, keine Invasion. Späte Lungenmetastasen auch nach Jahren.",
    marken: [
      { x: 70, y: 83, rx: 8, ry: 7, krank: true, name: "Kribriformes Nest", text: "Pseudozysten mit basophiler Matrix." },
      { x: 15, y: 33, rx: 6, ry: 9, krank: true, name: "Tubuläres Muster", text: "Echtes Lumen, zweireihig." },
      { x: 41, y: 60, rx: 8, ry: 8, krank: true, name: "Solides Nest", text: "Hoher Anteil: schlechtere Prognose." },
      { x: 36, y: 35, rx: 9, ry: 10, name: "Zellarmes Stroma", text: "Hyalin." },
    ],
  },
  "fsgs": {
    art: "histo", normalbild: ["normal-glomerulus"],
    ort: "Nierenbiopsie, PAS-Färbung.",
    normal: "Offene Kapillaren, zarte Basalmembran.",
    gewebe: [
      "Kapillarknäuel mit Bowman-Kapsel zwischen Tubuli: Nierenrinde.",
    ],
    atypien: [
      "Nur Teile einzelner Glomeruli betroffen: fokal und segmental.",
      "Hyalinose, Schaumzellen, Podozytenablösung.",
    ],
    kriterien: [
      "Fokal (unter 50 % der Glomeruli) und segmental (nur Teil des Knäuels).",
      "Immunfluoreszenz negativ oder unspezifisch IgM und C3.",
      "Elektronenmikroskopie: diffuser Fußfortsatzverlust bei primärer Form.",
      "Varianten nach Columbia: NOS, perihilär (hier), tip, zellulär, kollabierend.",
    ],
    schluss: "Segmentale Vernarbung bei nephrotischem Syndrom entspricht der FSGS. Primär, sekundär (Hyperfiltration, HIV) oder genetisch (Podozytengene) unterscheiden. Juxtamedulläre Glomeruli sind zuerst betroffen.",
    marken: [
      { x: 79, y: 62, rx: 9, ry: 14, krank: true, name: "Segmentale Sklerose", text: "Obliterierte Kapillaren, vermehrte Matrix, Synechie zur Bowman-Kapsel." },
      { x: 73, y: 40, rx: 6, ry: 10, krank: true, name: "Übergang zur Sklerose", text: "Kollabierte Schlingen." },
      { x: 50, y: 42, rx: 11, ry: 18, name: "Erhaltene Kapillarschlingen", text: "Offene Lumina." },
      { x: 95, y: 16, rx: 5, ry: 10, name: "Tubulus", text: "Unauffällig." },
    ],
  },
  "iga-nephropathie": {
    art: "histo",
    ort: "Nierenbiopsie, Immunhistochemie gegen IgA, positiv braun. Präparat einer Purpura-Schönlein-Henoch-Nephritis (IgA-Vaskulitis), renal identisch.",
    normal: "Keine mesangiale IgA-Ablagerung.",
    gewebe: [
      "Kapillarknäuel im Kapselraum: Glomerulus.",
    ],
    atypien: [
      "Mesangiale Hyperzellularität und Matrixvermehrung in der Lichtmikroskopie.",
    ],
    kriterien: [
      "Dominantes oder kodominantes mesangiales IgA in Immunfluoreszenz oder Immunhistochemie ist obligat.",
      "Oxford-Klassifikation MEST-C: mesangiale und endokapilläre Hyperzellularität, segmentale Sklerose, tubuläre Atrophie, Halbmonde.",
      "Klinik: synpharyngitische Makrohämaturie.",
    ],
    schluss: "Mesangiales IgA beweist die IgA-Nephropathie. Purpura Schönlein-Henoch: gleiches renales Bild plus Purpura und Arthralgien. Postinfektiöse Glomerulonephritis: Latenz 1 bis 3 Wochen, C3 erniedrigt, subepitheliale Humps.",
    marken: [
      { x: 47, y: 70, rx: 8, ry: 15, krank: true, name: "Mesangiale IgA-Ablagerung", text: "Verzweigtes, baumartiges Muster." },
      { x: 50, y: 38, rx: 13, ry: 10, krank: true, name: "Weitere mesangiale Ablagerung", text: "Segmentübergreifend." },
      { x: 69, y: 45, rx: 5, ry: 18, name: "Bowman-Kapselraum", text: "Frei, kein Halbmond." },
      { x: 87, y: 45, rx: 9, ry: 20, name: "Tubulusepithel", text: "Negativ bis unspezifisch angefärbt." },
    ],
  },
  "lupusnephritis": {
    art: "histo", normalbild: ["normal-glomerulus"],
    ort: "Nierenbiopsie, PAS-Färbung, Stanzzylinder.",
    normal: "Zarte Glomeruli mit offenen Kapillaren.",
    gewebe: [
      "Mehrere Glomeruli zwischen Tubuli: Nierenrinde.",
    ],
    atypien: [
      "Endokapilläre und mesangiale Hyperzellularität, Drahtschlingen durch subendotheliale Depots.",
      "Hyaline Thromben, Karyorrhexis, Halbmonde als Aktivitätszeichen.",
    ],
    kriterien: [
      "ISN/RPS: Klasse III unter 50 %, Klasse IV ab 50 % der Glomeruli betroffen, Klasse V membranös.",
      "Immunfluoreszenz „full house“: IgG, IgA, IgM, C3, C1q.",
      "Serologie: ANA, Anti-dsDNA, C3 und C4 erniedrigt.",
    ],
    schluss: "Diffuse Proliferation mit full-house-Muster entspricht der Lupusnephritis, hier passend zu Klasse IV. Aktivitäts- und Chronizitätsindex steuern die Therapie.",
    marken: [
      { x: 46, y: 70, rx: 15, ry: 16, krank: true, name: "Diffus proliferativer Glomerulus", text: "Hyperzellulär, lobuliert, Kapillaren obliteriert." },
      { x: 60, y: 31, rx: 10, ry: 18, krank: true, name: "Zweiter Glomerulus", text: "Verdickte Kapillarwände." },
      { x: 33, y: 27, rx: 9, ry: 13, krank: true, name: "Dritter Glomerulus", text: "Global betroffen." },
      { x: 77, y: 32, rx: 6, ry: 12, name: "Tubuli", text: "Weitgehend erhalten." },
    ],
  },
  "staublunge": {
    art: "makro",
    ort: "Lungen beidseits, Museumspräparat, frontaler Schnitt.",
    normal: "Lunge graurosa, schwammig.",
    gewebe: [
      "Trachealbifurkation mit zwei schwammigen Organen: Lungen.",
    ],
    atypien: [
      "Kohlemakeln mit fokalem Emphysem, später progressive massive Fibrose über 1 cm.",
    ],
    kriterien: [
      "Berufsanamnese Kohlebergbau plus typisches Röntgenbild (ILO-Klassifikation).",
      "Histologie: pigmentbeladene Makrophagen, Quarzanteil führt zu silikotischen Knoten mit doppelbrechenden Partikeln.",
    ],
    schluss: "Diffuse schwarze Knötchen mit Schwielen im Oberlappen entsprechen der Bergarbeiterpneumokoniose. Laut Quelle bestanden Silikose und Tuberkulose zugleich (Silikotuberkulose). Caplan-Syndrom: Rundherde bei rheumatoider Arthritis.",
    marken: [
      { x: 74, y: 38, rx: 9, ry: 18, krank: true, name: "Diffuse Anthrakose", text: "Schwarz, makulär-noduläre Kohlenstaubablagerung." },
      { x: 20, y: 58, rx: 9, ry: 16, krank: true, name: "Noduläre Veränderungen", text: "Beginnende Konglomeratbildung." },
      { x: 28, y: 22, rx: 6, ry: 8, krank: true, name: "Kaverne im Oberlappen", text: "Tuberkulöser Gewebezerfall, Silikose erhöht das Tuberkuloserisiko." },
      { x: 44, y: 28, rx: 6, ry: 12, name: "Trachea und Hauptbronchien", text: "Weitlumig." },
    ],
  },
  "zylinder": {
    art: "histo",
    ort: "Niere, PAS-Färbung.",
    normal: "Tubuluslumina offen.",
    gewebe: [
      "Isoprismatisch ausgekleidete Röhren mit PAS-positiver Basalmembran: Nierentubuli.",
    ],
    atypien: [
      "Zylinder brüchig, geometrisch, von Makrophagen oder Riesenzellen umgeben.",
      "Interstitielles Infiltrat, Tubulusatrophie.",
    ],
    kriterien: [
      "Myelomzylinder PAS-negativ oder blass, hyaline Tamm-Horsfall-Zylinder PAS-positiv. Beide Typen sind im Bild zu sehen.",
      "Immunfluoreszenz: Restriktion auf kappa oder lambda.",
      "Freie Leichtketten im Serum meist über 1500 mg/l. Bence-Jones-Proteinurie, Urinstix für Albumin negativ.",
    ],
    schluss: "Brüchige, blass gefärbte Zylinder mit Leichtkettenrestriktion beweisen die Cast-Nephropathie bei multiplem Myelom. Sie zählt zu den CRAB-Kriterien.",
    marken: [
      { x: 75, y: 57, rx: 6, ry: 21, krank: true, name: "Intratubulärer Zylinder", text: "Homogen, blass, füllt das Lumen." },
      { x: 88, y: 63, rx: 4, ry: 11, krank: true, name: "Dichter Zylinder", text: "Scharfkantig, Spaltraum zum Epithel." },
      { x: 26, y: 48, rx: 7, ry: 7, krank: true, name: "Weiterer Zylinder", text: "In erweitertem Tubulus." },
      { x: 72, y: 74, rx: 5, ry: 6, name: "Tubulusepithel", text: "Abgeflacht." },
    ],
  },
  "glatte-muskulatur": {
    art: "histo",
    ort: "Glatte Muskulatur, HE-Färbung, längs getroffen.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Spindelförmige Zellen, dicht gelagert: Muskelgewebe.",
      "Keine Querstreifung, ein zentraler Kern je Zelle: glatte Muskulatur.",
    ],
    kriterien: [
      "Skelettmuskulatur: Querstreifung, viele randständige Kerne. Herzmuskel: Querstreifung, zentraler Kern, Glanzstreifen.",
      "Kollagenes Bindegewebe: wellig, Kerne zwischen den Fasern. Peripherer Nerv: wellig, Myelinartefakte, Perineurium.",
    ],
    schluss: "Zentraler Kern ohne Querstreifung beweist glatte Muskulatur.",
    marken: [
      { x: 54, y: 29, rx: 3, ry: 4, name: "Zellkern", text: "Zigarrenförmig, zentral. Bei Kontraktion korkenzieherartig." },
      { x: 50, y: 48, rx: 14, ry: 7, name: "Zytoplasma", text: "Homogen eosinophil, dense bodies nur elektronenmikroskopisch." },
      { x: 18, y: 27, rx: 7, ry: 5, name: "Weitere Kerne", text: "Parallel zur Faserachse." },
    ],
  },
  "talgdruese": {
    art: "histo",
    ort: "Felderhaut, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Haarschaft im Follikel: Felderhaut.",
      "Seitlich angelagerte Läppchen aus hellen, vakuolisierten Zellen: Glandula sebacea.",
    ],
    kriterien: [
      "Ekkrine Schweißdrüse: aufgeknäuelte Tubuli, zweireihiger Gang. Apokrine Drüse: weite Lumina, Apikalprotrusionen.",
      "Sekretion holokrin: ganze Zelle wird zu Sekret.",
    ],
    schluss: "Holokrine, haarfollikelassoziierte Läppchen beweisen die Talgdrüse.",
    marken: [
      { x: 38, y: 58, rx: 8, ry: 24, name: "Sebozyten", text: "Lipidvakuolen, zentraler pyknotischer Kern." },
      { x: 62, y: 33, rx: 12, ry: 14, name: "Haarschaft", text: "Im Infundibulum." },
      { x: 48, y: 64, rx: 3, ry: 12, name: "Basale Zellen", text: "Undifferenziert, proliferieren." },
      { x: 9, y: 74, rx: 8, ry: 5, name: "M. arrector pili", text: "Glatte Muskulatur." },
    ],
  },
  "hassall-koerperchen": {
    art: "histo",
    ort: "Thymus, HE-Färbung, Medulla.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Dicht gelagerte Lymphozyten: lymphatisches Organ.",
      "Konzentrische, keratinisierte Epithelkugeln: nur im Thymusmark.",
    ],
    kriterien: [
      "Hornperlen im Plattenepithelkarzinom: Atypien, Mitosen, Invasion. Psammomkörper: verkalkt.",
    ],
    schluss: "Hassall-Körperchen sind pathognomonisch für die Medulla thymi.",
    marken: [
      { x: 40, y: 27, rx: 12, ry: 8, name: "Hassall-Körperchen", text: "Zwiebelschalenartig, zentral verhornt." },
      { x: 65, y: 56, rx: 11, ry: 8, name: "Weiteres Hassall-Körperchen", text: "Epithelretikulumzellen Typ VI." },
      { x: 85, y: 25, rx: 10, ry: 14, name: "Thymozyten", text: "Reifende T-Lymphozyten." },
    ],
  },
  "megakaryozyt": {
    art: "histo",
    ort: "Knochenmark, Schnittpräparat.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Fettvakuolen neben dicht gelagerten hämatopoetischen Zellen: Knochenmark.",
      "Größte Zellen des Marks mit gelapptem Kern: Megakaryozyten.",
    ],
    kriterien: [
      "Osteoklast: viele getrennte Kerne, am Knochenbälkchen. Reed-Sternberg-Zelle: gespiegelte Kerne mit großen Nukleolen, CD30.",
    ],
    schluss: "Ein großer, gelappter Kern statt vieler Einzelkerne beweist den Megakaryozyten. CD61- und CD42b-positiv.",
    marken: [
      { x: 43, y: 66, rx: 6.5, ry: 9, name: "Megakaryozyt", text: "50 bis 100 µm, polyploid durch Endomitose." },
      { x: 66, y: 56, rx: 5, ry: 7, name: "Zweiter Megakaryozyt", text: "Pfeil." },
      { x: 21, y: 35, rx: 11, ry: 17, name: "Adipozyt", text: "Fettmark." },
      { x: 26, y: 60, rx: 6, ry: 10, name: "Erythrozyten", text: "In Sinusoiden." },
    ],
  },
  "corpus-luteum": {
    art: "makro",
    ort: "Ovar, Makropräparat, Schnittfläche.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Derbes Stroma mit zystischen und gelben Anteilen: Ovar.",
      "Gewelltes gelbes Band um ein Zentrum: Corpus luteum.",
    ],
    kriterien: [
      "Corpus albicans: weiß, zellarm. Endometriom: schokoladenbrauner Inhalt. Thekaluteinzysten: bilateral bei hohem hCG.",
    ],
    schluss: "Girlandenförmiges gelbes Band entspricht dem Corpus luteum der Sekretionsphase oder Frühschwangerschaft.",
    marken: [
      { x: 21, y: 44, rx: 7, ry: 11, name: "Granulosaluteinschicht", text: "Gelb durch Lutein und Lipide, Progesteronbildung." },
      { x: 47, y: 14, rx: 9, ry: 6, name: "Zentrales Koagulum", text: "Rest der Follikelruptur." },
      { x: 72, y: 37, rx: 8, ry: 8, name: "Zystischer Follikel", text: "Dunkler Inhalt." },
      { x: 47, y: 72, rx: 13, ry: 9, name: "Corpus albicans", text: "Hyalinisierte Narbe." },
    ],
  },
  "osteoklast": {
    art: "histo",
    ort: "Zellkultur, TRAP-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Isolierte adhärente Zellen auf Kunststoff: Kultur, kein Gewebeschnitt.",
      "Mehrkernige Riesenzellen mit TRAP-Aktivität: Osteoklasten.",
    ],
    kriterien: [
      "Langhans-Riesenzelle: Kerne hufeisenförmig peripher. Fremdkörperriesenzelle: Kerne ungeordnet. Megakaryozyt: ein gelappter Kern.",
      "Entstehung durch Fusion von Monozyten unter RANKL und M-CSF.",
    ],
    schluss: "Mehrkernigkeit plus TRAP-Positivität beweist den Osteoklasten.",
    marken: [
      { x: 37, y: 32, rx: 8, ry: 10, name: "Zellkerne", text: "Zahlreich, zentral gruppiert." },
      { x: 79, y: 68, rx: 7, ry: 10, name: "Zweiter Osteoklast", text: "Mehrkernig." },
      { x: 25, y: 32, rx: 7, ry: 9, name: "Zytoplasma", text: "Violett durch tartratresistente saure Phosphatase." },
    ],
  },
  "glanzstreifen": {
    art: "histo",
    ort: "Myokard, HE-Färbung, rechts oben Ausschnittsvergrößerung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Querstreifung: Skelett- oder Herzmuskulatur.",
      "Verzweigte Fasern, zentraler Kern und Glanzstreifen: Myokard.",
    ],
    kriterien: [
      "Skelettmuskulatur: unverzweigt, randständige Kerne, keine Glanzstreifen. Glatte Muskulatur: keine Querstreifung.",
    ],
    schluss: "Glanzstreifen sind für Herzmuskulatur beweisend.",
    marken: [
      { x: 73, y: 33, rx: 5, ry: 11, name: "Discus intercalaris", text: "Fascia adhaerens, Desmosomen, Gap Junctions." },
      { x: 54, y: 27, rx: 4, ry: 3, name: "Zellkern", text: "Zentral." },
      { x: 87, y: 29, rx: 8, ry: 5, name: "Querstreifung", text: "Sarkomere." },
      { x: 20, y: 72, rx: 8, ry: 7, name: "Lokalisation des Ausschnitts", text: "Übersicht." },
    ],
  },
  "mastzelle": {
    art: "histo",
    ort: "Knochenmarkausstrich, Pappenheim-Färbung.",
    normal: "Einzelne Mastzellen sind physiologisch.",
    gewebe: [
      "Erythrozyten und kernhaltige Vorläufer nebeneinander: Knochenmarkausstrich.",
      "Runde Zelle, dicht gefüllt mit metachromatischen Granula: Mastzelle.",
    ],
    kriterien: [
      "Basophiler Granulozyt: kleiner, segmentierter Kern, weniger Granula. Promyelozyt: azurophile Granula, Nukleolus.",
      "Systemische Mastozytose: Aggregate ab 15 Mastzellen, über 25 % spindelige Zellen, KIT D816V, CD25, Tryptase über 20 ng/ml.",
    ],
    schluss: "Runde, dicht granulierte Zelle mit verdecktem rundem Kern ist eine reife Mastzelle. Einzelne Zellen beweisen keine Mastozytose.",
    marken: [
      { x: 49, y: 51, rx: 8, ry: 9, name: "Mastzelle", text: "Granula überdecken den runden Kern, enthalten Histamin, Heparin und Tryptase." },
      { x: 25, y: 27, rx: 6, ry: 6, name: "Erythrozyten", text: "Größenvergleich." },
      { x: 21, y: 73, rx: 7, ry: 8, name: "Myeloische Vorläuferzelle", text: "Basophiles Zytoplasma." },
    ],
  },
  "myelinscheide": {
    art: "histo",
    ort: "Peripherer Nerv, Transmissionselektronenmikroskopie, Querschnitt.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Quer getroffene Kollagenfibrillen im Umfeld: Endoneurium, also peripherer Nerv.",
      "Konzentrische Lamellen um ein Axon: Myelinscheide.",
    ],
    kriterien: [
      "Peripher: eine Schwann-Zelle je Internodium, Basallamina. Zentral: Oligodendrozyt myelinisiert viele Axone, keine Basallamina.",
      "Demyelinisierung: dünne Scheide, bei Remyelinisierung Zwiebelschalenformationen (CMT1).",
    ],
    schluss: "Basallamina und endoneurales Kollagen beweisen den peripheren Nerv.",
    marken: [
      { x: 78, y: 50, rx: 8, ry: 20, name: "Kompaktes Myelin", text: "Hauptlinien und Intermediärlinien." },
      { x: 55, y: 50, rx: 12, ry: 27, name: "Axon", text: "Neurofilamente und Mikrotubuli." },
      { x: 47, y: 51, rx: 7, ry: 8, name: "Mitochondrium", text: "Im Axoplasma." },
      { x: 60, y: 7, rx: 14, ry: 5, name: "Zytoplasma der Schwann-Zelle", text: "Außen, mit Basallamina." },
    ],
  },
  "flimmerepithel-rem": {
    art: "histo",
    ort: "Respiratorisches Epithel, Rasterelektronenmikroskopie.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Oberflächenansicht mit Büscheln langer Fortsätze: Kinozilien.",
      "Dazwischen Zellen mit kurzen Fortsätzen: Mikrovilli.",
    ],
    kriterien: [
      "Stereozilien: lang, unbeweglich, Aktinkern, im Nebenhoden und Innenohr. Mikrovilli: 1 bis 2 µm.",
      "Primäre ziliäre Dyskinesie: fehlende Dyneinarme, Kartagener-Syndrom mit Situs inversus.",
    ],
    schluss: "Lange, büschelförmige Fortsätze entsprechen Kinozilien des respiratorischen Epithels.",
    marken: [
      { x: 25, y: 28, rx: 13, ry: 20, name: "Kinozilien", text: "5 bis 10 µm, 9×2+2-Struktur, Dyneinarme." },
      { x: 82, y: 48, rx: 13, ry: 17, name: "Weitere zilientragende Zelle", text: "Etwa 200 Zilien pro Zelle." },
      { x: 73, y: 20, rx: 9, ry: 8, name: "Mikrovilli", text: "Becher- oder Bürstenzellen." },
    ],
  },
  "placenta-makro": {
    art: "makro",
    ort: "Plazenta mit Nabelschnur, Makropräparat nach Geburt.",
    normal: "Regelrechter Befund, etwa 500 g, 15 bis 20 cm.",
    gewebe: [
      "Diskoides, blutreiches Organ mit Nabelschnuransatz: Plazenta.",
    ],
    kriterien: [
      "Vollständigkeit prüfen: maternale Fläche mit 15 bis 20 Kotyledonen, Eihäute, Nebenplazenta (abreißende Gefäße am Rand).",
      "Singuläre Nabelschnurarterie: an Fehlbildungen denken.",
    ],
    schluss: "Unvollständige Plazenta bedeutet Plazentarest mit Gefahr von Atonie und Endometritis.",
    marken: [
      { x: 46, y: 22, rx: 14, ry: 6, name: "Funiculus umbilicalis", text: "Zwei Aa. umbilicales, eine V. umbilicalis, Wharton-Sulze." },
      { x: 50, y: 55, rx: 23, ry: 18, name: "Plazentaoberfläche", text: "Mit Eihäuten." },
    ],
  },
  "zirbeldruese": {
    art: "histo",
    ort: "Glandula pinealis, HE-Färbung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zellreiches Parenchym in lobulärer Gliederung mit fibrillärem Hintergrund.",
      "Lamellierte basophile Verkalkungen: Corpora arenacea, typisch für die Pinealis.",
    ],
    kriterien: [
      "Pineozytom: pineozytomatöse Rosetten. Pineoblastom: kleinzellig, embryonal. Germinom: große helle Zellen mit Lymphozyten.",
      "Neurohypophyse: Herring-Körper statt Hirnsand.",
    ],
    schluss: "Corpora arenacea in lobulärem Pinealozytenverband beweisen die Epiphyse. Radiologisch dient die Verkalkung als Mittellinienmarker.",
    marken: [
      { x: 15, y: 18, rx: 5, ry: 14, name: "Corpora arenacea", text: "Hirnsand, altersassoziiert zunehmend." },
      { x: 36, y: 7, rx: 6, ry: 7, name: "Weitere Verkalkung", text: "Beim Schneiden ausgebrochen." },
      { x: 60, y: 75, rx: 12, ry: 14, name: "Pinealozyten", text: "Melatoninbildung, Synaptophysin positiv." },
    ],
  },
  "spermien": {
    art: "histo",
    ort: "Spermatozoen auf Filtermembran, Rasterelektronenmikroskopie.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Zellen mit ovalem Kopf und langer Geißel: Spermatozoen.",
    ],
    kriterien: [
      "Spermiogramm nach WHO 2021, untere Referenzwerte: 16 Mio./ml, 39 Mio. gesamt, 42 % Gesamtmotilität, 4 % normale Morphologie.",
    ],
    schluss: "Ovaler Kopf und einzelne Geißel entsprechen normaler Morphologie.",
    marken: [
      { x: 20, y: 22, rx: 3, ry: 5, name: "Caput", text: "Kern mit haploidem Chromatinsatz, Akrosom apikal." },
      { x: 67, y: 79, rx: 3, ry: 5, name: "Weiteres Caput", text: "4 bis 5 µm lang." },
      { x: 52, y: 50, rx: 10, ry: 14, name: "Flagellum", text: "Mittelstück mit Mitochondrien, Haupt- und Endstück." },
      { x: 12, y: 95, rx: 9, ry: 5, name: "Maßstab", text: "10 µm." },
    ],
  },
  "meckel-divertikel": {
    art: "makro",
    ort: "Ileum, intraoperativer Situs.",
    normal: "Ileum ohne Ausstülpung.",
    gewebe: [
      "Gefäßreiches Mesenterium mit anhängender Darmschlinge: Dünndarm.",
    ],
    atypien: [
      "Rest des Ductus omphaloentericus, etwa 40 bis 100 cm proximal der Ileozökalklappe.",
      "Heterotope Magen- oder Pankreasschleimhaut möglich.",
    ],
    kriterien: [
      "99mTc-Pertechnetat-Szintigraphie bei blutendem Divertikel mit Magenschleimhaut.",
      "Komplikationen: Blutung, Ileus, Invagination, Divertikulitis.",
    ],
    schluss: "Antimesenteriale Lage am distalen Ileum beweist das Meckel-Divertikel. Pseudodivertikel liegen mesenterial.",
    marken: [
      { x: 73, y: 77, rx: 13, ry: 17, krank: true, name: "Meckel-Divertikel", text: "Antimesenterial, echtes Divertikel mit allen Wandschichten." },
      { x: 60, y: 57, rx: 8, ry: 6, krank: true, name: "Divertikelbasis", text: "Breitbasig." },
      { x: 25, y: 64, rx: 17, ry: 7, name: "Ileum", text: "Regelrecht." },
      { x: 60, y: 18, rx: 18, ry: 14, name: "Mesenterium", text: "Arkaden." },
    ],
  },
  "vertebralis-angio": {
    art: "angio",
    ort: "Digitale Subtraktionsangiographie, vertebrobasiläres Stromgebiet, a.-p. Projektion.",
    normal: "Regelrechter Befund.",
    marken: [
      { x: 26, y: 85, rx: 12, ry: 5, name: "A. vertebralis rechts", text: "V4-Segment." },
      { x: 57, y: 86, rx: 9, ry: 9, name: "A. vertebralis links", text: "V4-Segment." },
      { x: 44, y: 66, rx: 3, ry: 8, name: "A. basilaris", text: "Entsteht am pontomedullären Übergang." },
      { x: 36, y: 53, rx: 7, ry: 5, name: "A. cerebri posterior rechts", text: "P1-Segment." },
      { x: 53, y: 53, rx: 6, ry: 5, name: "A. cerebri posterior links", text: "P1-Segment." },
      { x: 30, y: 75, rx: 5, ry: 5, name: "Zerebelläre Äste", text: "Unter anderem A. cerebelli inferior posterior." },
    ],
  },
  "hippocampus": {
    art: "makro",
    ort: "Hippocampus mit Fornix, anatomisches Präparat, rechts Seepferdchen zum Vergleich.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Gebogener Wulst aus der medialen Wand des Temporalhorns: Hippocampus.",
    ],
    kriterien: [
      "Sektor CA1 (Sommer-Sektor) ist besonders hypoxieempfindlich. Atrophie bei Morbus Alzheimer, Sklerose bei Temporallappenepilepsie.",
    ],
    schluss: "Schwungvolle Form mit abgehendem Fornix identifiziert den Hippocampus.",
    marken: [
      { x: 40, y: 42, rx: 11, ry: 30, name: "Hippocampus", text: "Cornu ammonis und Gyrus dentatus, dreischichtiger Archikortex." },
      { x: 20, y: 82, rx: 16, ry: 12, name: "Fornix", text: "Hauptefferenz zu Corpora mammillaria und Septum." },
      { x: 77, y: 48, rx: 17, ry: 40, name: "Seepferdchen", text: "Namensgeber." },
    ],
  },
  "steigbuegel": {
    art: "makro",
    ort: "Stapes, anatomisches Präparat mit Maßstab.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Bügelförmiger Knochen von etwa 3 mm: kleinster Knochen des Menschen.",
    ],
    kriterien: [
      "Otosklerose fixiert die Basis: Schallleitungsschwerhörigkeit mit Carhart-Senke. M. stapedius: N. facialis, Ausfall führt zu Hyperakusis.",
    ],
    schluss: "Bügelform mit Fußplatte beweist den Stapes.",
    marken: [
      { x: 61, y: 63, rx: 4, ry: 5, name: "Caput stapedis", text: "Gelenk mit dem Processus lenticularis des Incus." },
      { x: 54, y: 63, rx: 4, ry: 5, name: "Crura", text: "Crus anterius und posterius." },
      { x: 49, y: 73, rx: 6, ry: 8, name: "Basis stapedis", text: "Im Foramen ovale, Lig. anulare." },
    ],
  },
  "kniescheibe-knochen": {
    art: "makro",
    ort: "Patella rechts, dorsale Ansicht, Zeichnung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Dreieckiges Sesambein mit überknorpelter Rückfläche: Patella.",
    ],
    kriterien: [
      "Laterale Facette größer: Seitenbestimmung möglich. Patella bipartita: superolateral.",
    ],
    schluss: "Legt man die Patella auf die Facies articularis, kippt sie zur Seite der größeren, lateralen Facette.",
    marken: [
      { x: 50, y: 11, rx: 14, ry: 5, name: "Basis patellae", text: "Ansatz der Quadrizepssehne." },
      { x: 46, y: 87, rx: 9, ry: 6, name: "Apex patellae", text: "Ursprung des Lig. patellae." },
      { x: 42, y: 42, rx: 5, ry: 24, name: "Vertikaler First", text: "Trennt mediale (links im Bild) und laterale Facette (rechts im Bild)." },
    ],
  },
  "os-sphenoidale": {
    art: "makro",
    ort: "Os sphenoidale, dorsale Ansicht, Zeichnung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Schmetterlingsförmiger unpaarer Knochen der Schädelbasis.",
    ],
    kriterien: [
      "Foramen rotundum: V2. Foramen ovale: V3. Foramen spinosum: A. meningea media.",
    ],
    schluss: "Zwei Flügelpaare plus Processus pterygoidei beweisen das Os sphenoidale.",
    marken: [
      { x: 50, y: 52, rx: 8, ry: 14, name: "Corpus", text: "Mit Sinus sphenoidalis, kranial Sella turcica." },
      { x: 33, y: 15, rx: 13, ry: 9, name: "Ala minor links im Bild", text: "Canalis opticus, Fissura orbitalis superior." },
      { x: 15, y: 45, rx: 13, ry: 20, name: "Ala major links im Bild", text: "Foramen rotundum, ovale und spinosum." },
      { x: 34, y: 82, rx: 6, ry: 13, name: "Processus pterygoideus", text: "Lamina medialis und lateralis." },
    ],
  },
  "fersenbein": {
    art: "makro",
    ort: "Calcaneus rechts, laterale Ansicht, Zeichnung.",
    normal: "Regelrechter Befund.",
    gewebe: [
      "Größter Fußwurzelknochen mit hinterem Höcker.",
    ],
    kriterien: [
      "Böhler-Winkel normal 20 bis 40 Grad, bei Kompressionsfraktur vermindert.",
    ],
    schluss: "Tuber hinten und Kuboidgelenkfläche vorn legen die Orientierung fest.",
    marken: [
      { x: 9, y: 60, rx: 9, ry: 25, name: "Tuber calcanei", text: "Ansatz der Achillessehne." },
      { x: 57, y: 28, rx: 11, ry: 13, name: "Facies articularis talaris posterior", text: "Unteres Sprunggelenk." },
      { x: 95, y: 60, rx: 4, ry: 16, name: "Facies articularis cuboidea", text: "Calcaneocuboidalgelenk." },
      { x: 67, y: 66, rx: 10, ry: 7, name: "Trochlea fibularis", text: "Rinnen der Peronealsehnen." },
    ],
  },
};
