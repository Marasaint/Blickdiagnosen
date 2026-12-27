// ============================================================
//  befunde.js  –  Was zählt als richtig beschriebener Befund?
// ============================================================
//
//  Zu jedem Serienbild gibt es zwei Wege zum Punkt:
//    name      Du nennst das Phänomen: „Splinterhämorrhagien“.
//    merkmale  Du beschreibst es knapp und fachlich: „subunguale,
//              longitudinale Einblutungen“. Jede Zeile ist ein Merkmal,
//              die Wörter darin sind gleichwertig. Zwei Merkmale reichen,
//              außer bei „genug“ steht eine andere Zahl.
//    nicht     Mit diesen Wörtern zählt die Beschreibung nicht.
//
//  Wortanfänge genügen: „subungual“ findet auch „subunguale“.
//  Tippfehler verzeiht die Seite. Fehlt ein Wort? Einfach ergänzen.

const BEFUNDE = {
  "splitterblutungen": {
    name: ["Splinterhämorrhagien", "Splinter-Hämorrhagie", "Splitterblutungen", "Splinterblutung", "subunguale Hämorrhagien", "splinter hemorrhages"],
    merkmale: ["subungual, nagel, nägel", "blutung, einblutung, hämorrhag, hämatom", "längs, longitudinal, strich, streif, linear, splitter"],
  },
  "janeway-laesionen": {
    name: ["Janeway-Läsionen", "Janeway-Flecken", "Janeway"],
    nicht: "palmarerythem, osler",
    merkmale: ["palmar, handfläche, handteller, hohlhand, plantar", "makul, fleck, erythem, hämorrhag, rötlich", "schmerzlos, indolent, nicht schmerzhaft, nicht druckschmerz"],
  },
  "endokarditis-makro": {
    name: ["Klappenvegetationen", "Vegetationen", "Endokarditis", "Mitralklappenendokarditis"],
    merkmale: ["vegetation, auflagerung, warzig, verrukös, thrombotisch", "mitral, klappe, segel", "ulzer, destru, perforation"],
  },
  "erythema-nodosum": {
    name: ["Erythema nodosum", "Knotenrose", "septale Pannikulitis"],
    merkmale: ["knoten, nodös, nodulär, noduli", "unterschenkel, streckseite, prätibial, schienbein, tibia", "rot, livid, erythem, gerötet", "subkutan, unscharf"],
  },
  "sarkoidose-histo": {
    name: ["nicht verkäsende Granulome", "epitheloidzellige Granulome", "Epitheloidzellgranulome", "nichtverkäsende Granulome", "non-caseating granulomas"],
    merkmale: ["granulom", "nicht verkäs, nichtverkäs, keine nekrose, ohne nekrose, nicht nekrot", "epitheloid, riesenzell, langhans", "lymphknoten"],
  },
  "keratische-praezipitate": {
    name: ["keratische Präzipitate", "Hornhautpräzipitate", "speckige Präzipitate", "Uveitis anterior", "Iritis", "Iridozyklitis", "Hornhautendothelbeschläge"],
    merkmale: ["präzipitat, beschläge, ablagerung, punkte", "hornhaut, kornea, endothel, keratisch", "speckig, granulomatös, punktförmig, hammelfett"],
  },
  "marfan-handgelenk": {
    name: ["Walker-Murdoch-Zeichen", "Walker-Murdoch", "Handgelenkszeichen", "Arachnodaktylie", "Spinnenfingrigkeit", "wrist sign"],
    merkmale: ["daumen", "kleinfinger", "überlapp, umfass, umgreif, umschließ", "lange finger, schlanke finger, handgelenk"],
  },
  "ectopia-lentis": {
    name: ["Ectopia lentis", "Linsenluxation", "Linsensubluxation", "Subluxatio lentis", "Luxatio lentis"],
    merkmale: ["linse", "dezentr, verschoben, verlager, disloz, luxier, subluxier", "linsenrand, linsenäquator, pupille"],
  },
  "aortendissektion": {
    name: ["Aortendissektion", "Typ-A-Dissektion", "Dissektionsmembran", "Stanford A"],
    merkmale: ["membran, flap, intima, septum", "aorta, ascendens, aszendens", "wahres lumen, falsches lumen, doppellumen, zwei lumina", "aneurysma, dilatier, erweitert"],
  },
  "endokrine-orbitopathie": {
    name: ["endokrine Orbitopathie", "Graves-Orbitopathie", "Exophthalmus", "Protrusio bulbi", "thyreoidassoziierte Orbitopathie"],
    merkmale: ["augenmuskel, rectus, muskelverdickung, extraokulär", "verdick, verbreitert, aufgetrieben, hypertroph", "protrusion, vorgetrieben, vorgewölbt", "orbita, augenhöhle, bulbus"],
  },
  "praetibiales-myxoedem": {
    name: ["prätibiales Myxödem", "thyreoidale Dermopathie", "thyreoidale Akropachie", "Akropachie"],
    merkmale: ["prätibial, schienbein, unterschenkel", "plaque, platten, knoten, infiltr, induriert, derb, ödem, schwellung", "trommelschlegel, fingerendglied, uhrglas, geschwollene finger", "orangenhaut, peau d'orange, rötlich, livid"],
  },
  "struma": {
    name: ["Struma", "Kropf", "Schilddrüsenvergrößerung", "goiter"],
    merkmale: ["schilddrüse, thyreoid", "vergröß, vorwölbung, schwellung, raumforderung", "hals, zervikal, prätracheal"],
  },
  "raynaud": {
    name: ["Raynaud-Phänomen", "Raynaud-Syndrom", "Raynaud", "Digitus mortuus", "Leichenfinger"],
    merkmale: ["blass, abblass, weiß, ischäm, tricolore, trikolore", "finger, digital, akral", "scharf begrenzt, vasospas, zyanose, reaktive hyperämie"],
  },
  "calcinosis-cutis": {
    name: ["Calcinosis cutis", "Kalzinose", "Thibierge-Weissenbach-Syndrom", "Weichteilverkalkungen"],
    merkmale: ["kalk, verkalk, kalzifi, calcifi", "weichteil, subkutan, kutan, periartikulär", "fingerkuppe, fingerspitze, endphalan, akral, finger"],
  },
  "lungenfibrose": {
    name: ["Lungenfibrose", "idiopathische pulmonale Fibrose", "interstitielle Lungenerkrankung", "UIP-Muster", "Honigwabenlunge"],
    merkmale: ["retikul, netzig, streifig, interstitiell", "basal, unterfeld, unterlappen, peripher, subpleural", "honigwaben, traktionsbronchiektas", "volumenminder, volumenreduz, zwerchfellhochstand, klein"],
  },
  "plasmazellen": {
    name: ["Plasmazellen", "Plasmazellinfiltrat", "Plasmozytom", "Plasmazellvermehrung"],
    merkmale: ["exzentrisch, randständig", "radspeichen", "perinukleär, hof, golgi", "infiltr, vermehr, rasen"],
  },
  "zylinder": {
    name: ["Myelomniere", "Cast-Nephropathie", "Leichtkettennephropathie", "Eiweißzylinder", "Tubuluszylinder", "Proteinzylinder"],
    merkmale: ["zylinder, cast, eiweiß, protein", "tubul, tubuli", "rissig, frakturiert, scharfkantig, riesenzell, eosinophil, pas"],
  },
  "m-gradient": {
    name: ["M-Gradient", "monoklonale Gammopathie", "Paraprotein", "Paraproteinämie", "monoklonaler Peak"],
    merkmale: ["gamma", "schmalbasig, schmal, spitz, hoch, zacke, peak, gipfel", "elektrophorese, monoklonal"],
  },
  "aphthe": {
    name: ["Aphthe", "Aphthen", "rezidivierende Aphthose", "orale Aphthose", "orale Ulzera"],
    merkmale: ["ulkus, ulzer, ulcus, erosion", "fibrin, weißlich belag, gelblich", "randsaum, roter hof, halo, erythem", "mund, schleimhaut, enoral, oral, lippe"],
  },
  "hypopyon": {
    name: ["Hypopyon", "Eiterspiegel in der Vorderkammer", "Uveitis mit Hypopyon"],
    merkmale: ["eiter, leukozyten, spiegel, exsudat", "vorderkammer, vordere augenkammer", "injektion, injiziert, konjunktiva, ziliar"],
  },
  "schmetterlingserythem": {
    name: ["Schmetterlingserythem", "malar rash", "malares Erythem", "Vespertilio"],
    merkmale: ["erythem, rötung, gerötet", "wange, malar, nasenrücken, gesicht, zygomat", "nasolabial, ausspar, ausgespart", "schmetterling"],
  },
  "lupusnephritis": {
    name: ["Lupusnephritis", "diffuse proliferative Glomerulonephritis", "proliferative Glomerulonephritis", "Drahtschlingen", "wire loops"],
    merkmale: ["glomerul", "prolifer, hyperzell, zellreich, endokapillär", "drahtschling, wire loop, verdickte schlingen, basalmembran", "halbmond, nekrose"],
  },
  "perikarderguss": {
    name: ["Perikarderguss", "Herzbeutelerguss", "Perikardtamponade", "Herzbeuteltamponade", "pericardial effusion"],
    merkmale: ["echofrei, echoarm, anechogen, flüssigkeit", "perikard, herzbeutel, um das herz, epikard", "saum, zirkulär, zirkumferent, swinging"],
  },
  "faziale-angiofibrome": {
    name: ["faziale Angiofibrome", "Angiofibrome", "Adenoma sebaceum"],
    merkmale: ["papel, papulös, knötchen", "gesicht, nase, wange, zentrofazial, nasolabial", "derb, hautfarben, rötlich, erythematös, teleangiekt", "oberlippe"],
  },
  "tuberoese-sklerose-mrt": {
    name: ["kortikale Tubera", "subependymale Knötchen", "kortikale Tuber", "Tubera", "subependymale Noduli"],
    merkmale: ["hyperintens, signalreich, hell", "kortikal, subkortikal, kortikosubkortikal, rinde", "subependymal, ventrikelwand, seitenventrikel", "multifokal, multiple, multipel"],
  },
  "angiomyolipom": {
    name: ["Angiomyolipom", "renales Angiomyolipom", "Nierenangiomyolipom"],
    nicht: "nebenniere",
    merkmale: ["echoreich, hyperechogen", "niere, renal, nierenpol", "scharf begrenzt, homogen", "raumforderung, tumor, läsion"],
  },
  "haemangioblastom": {
    name: ["Hämangioblastom", "Lindau-Tumor", "kapilläres Hämangioblastom"],
    merkmale: ["stromazell, schaumig, vakuolisiert, helles zytoplasma, klarzellig", "kapillar, gefäßreich, vaskularis", "netz, dicht"],
  },
  "klarzelliges-nzk": {
    name: ["klarzelliges Nierenzellkarzinom", "Nierenzellkarzinom", "ccRCC", "Hypernephrom"],
    merkmale: ["klarzellig, klares zytoplasma, helles zytoplasma, optisch leer", "kapillar, gefäßnetz, sinusoid", "nest, azinär, alveolär", "zellgrenzen, zellmembran"],
  },
  "phaeochromozytom": {
    name: ["Phäochromozytom", "Nebennierenmarktumor", "Paragangliom"],
    merkmale: ["nebenniere, adrenal", "einblutung, hämorrhag, nekrose", "tumor, raumforderung, knoten", "rinde, mark, graurosa, braun"],
  },
  "medullaeres-sd-karzinom": {
    name: ["medulläres Schilddrüsenkarzinom", "C-Zell-Karzinom", "Schilddrüsenkarzinom", "malignitätsverdächtiger Schilddrüsenknoten"],
    merkmale: ["echoarm, hypoechogen", "mikrokalk, verkalk, kalzifi, echoreiche foci", "schilddrüse, thyreoid", "knoten, raumforderung, unscharf"],
  },
  "labor-phpt": {
    name: ["primärer Hyperparathyreoidismus", "pHPT", "PTH-abhängige Hyperkalzämie"],
    merkmale: ["hyperkalz, hypercalc, kalzium erhöht, kalzium hoch, calcium erhöht, calcium hoch", "parathormon, pth", "hypophosphat, phosphat niedrig, phosphat erniedrigt"],
  },
  "sichelzellen": {
    name: ["Sichelzellen", "Drepanozyten", "Sichelzellanämie", "sickle cells"],
    merkmale: ["sichelförmig, halbmondförmig, spitz", "erythrozyt, poikilozyt", "targetzell, kodozyt"],
  },
  "howell-jolly": {
    name: ["Howell-Jolly-Körperchen", "Howell-Jolly", "Jolly-Körperchen"],
    merkmale: ["einschluss, kernrest, dna, körperchen", "erythrozyt", "basophil, violett, rund, randständig, solitär"],
  },
  "hueftkopfnekrose": {
    name: ["Hüftkopfnekrose", "Femurkopfnekrose", "avaskuläre Nekrose", "Osteonekrose", "aseptische Knochennekrose"],
    merkmale: ["hüftkopf, femurkopf", "abgeflacht, abflachung, entrund, kollaps, einbruch, sphärizität", "sklero, verdicht, inhomogen", "subchondral, crescent"],
  },
};

// ------------------------------------------------------------ Vergleichen
// Ein Text wie „keine Rötung, subunguale Blutung“ wird in Stücke geteilt.
// Verneinte Stücke zählen nicht, außer die Verneinung gehört zum Merkmal.
const stuecke = text => text.toLowerCase().split(/[,;.\n]| und | sowie | mit /).map(s => s.trim()).filter(Boolean);
const istVerneint = stueck => /^(kein|keine|keinen|keinerlei|ohne)\b/.test(stueck);
const inWoerter = text => text.toLowerCase().split(/[^a-z0-9äöüßéç']+/).filter(Boolean);

// Beginnt irgendein Wort im Text (fast) mit „stamm“? Lange Wörter dürfen
// ein bis zwei Tippfehler haben, kurze keinen.
function findetStamm(stamm, text) {
  if (stamm.includes(" ")) {           // mehrere Wörter: alle müssen vorkommen
    return stamm.split(" ").every(teil => findetStamm(teil, text));
  }
  const gesucht = lautschrift(stamm);
  const erlaubt = gesucht.length < 6 ? 0 : gesucht.length < 10 ? 1 : 2;
  return inWoerter(text).some(wort => {
    const w = lautschrift(wort);
    if (gesucht.length < 4) return w === gesucht;     // „pas“ steckt sonst in „passt“
    if (w.includes(gesucht)) return true;
    if (erlaubt === 0 || w.length < gesucht.length - erlaubt || istGegenteil(normalisiere(wort), normalisiere(stamm))) return false;
    return [-1, 0, 1].some(mehr => abstand(w.slice(0, gesucht.length + mehr), gesucht) <= erlaubt);
  });
}

// Kommt der Name als Ganzes vor? Wir schieben ein Fenster über die Wörter:
// „beidseits Splinter Hämorhagien“ wird mit jeder Wortgruppe verglichen.
function findetName(name, stueck) {
  const worte = inWoerter(stueck);
  const laenge = inWoerter(name).length;
  for (let n = 1; n <= laenge + 1; n++) {
    for (let i = 0; i + n <= worte.length; i++) {
      if (fehlerZahl(worte.slice(i, i + n).join(" "), name) < Infinity) return true;
    }
  }
  return false;
}

// Ergebnis: "Phänomen genannt", "Beschreibung passt" oder "" (nicht erkannt)
function pruefeBefund(id, text) {
  const eintrag = BEFUNDE[id];
  if (!eintrag || !text.trim()) return "";
  const alle = stuecke(text);
  const bejaht = alle.filter(s => !istVerneint(s));
  if (eintrag.name.some(name => bejaht.some(s => findetName(name, s)))) return "Phänomen genannt";

  if ((eintrag.nicht ?? "").split(",").some(wort => wort && findetStamm(wort.trim(), text))) return "";
  const treffer = eintrag.merkmale.filter(zeile => zeile.split(",").map(w => w.trim()).some(wort =>
    /^(kein|ohne|nicht)/.test(wort) ? alle.some(s => findetStamm(wort, s)) : bejaht.some(s => findetStamm(wort, s))));
  return treffer.length >= (eintrag.genug ?? 2) ? "Beschreibung passt" : "";
}
