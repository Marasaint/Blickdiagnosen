// ============================================================
//  loesung.js  –  Welche Diagnose zählt bei einem klinischen Fall?
// ============================================================
//
// Lösungen in den PPTs sind oft ganze Sätze, zum Beispiel:
//     „Primär biliäre Cholangitis (PBC) mit Osteoporose durch Vitaminmangel“
// Wer „PBC“ sagt, hat die Diagnose. Deshalb suchen wir
// die HAUPTDIAGNOSE: alles bis zum ersten „mit“, „in“, Komma und so weiter.
// Ursache und Komplikationen dahinter zählen nur als „kommt in der Lösung vor“.

// Danach folgt ein Zusatz. Davor steht die Hauptdiagnose.
const ZUSATZ = /\s(?:mit|in|im|am|with|into)\s|[,;/]|\.\s/i;
// Davor steht oft nur die Folge, dahinter die eigentliche Krankheit:
// „Nierenversagen bei Myelom“. Das entscheidet ihr selbst.
const UNKLAR = /\s(?:bei|durch|und|infolge|aufgrund|wegen|nach|im Rahmen|due to|caused by|secondary to|and)\s/i;
// Zu ungenau, um allein als richtig zu gelten
const ZU_ALLGEMEIN = /^(infektion|infection|entzuendung|tumor|karzinom|carcinoma|metastasen|sarkom|lymphom|lymphoma|leukaemie|leukemia|syndrom|syndrome|sepsis|pneumonie|pneumonia|meningitis|enzephalitis|vaskulitis|vasculitis|granulomatose|kardiomyopathie|anaemie|anemia|intoxikation|vergiftung|poisoning|fraktur|blutung|abszess|ileus|hepatitis|nephritis|arthritis|myopathie|neuropathie|perforation|ruptur|aspiration|mangel|defekt|adenom|zyste)$/;
// Wörter zum Verlauf darf man weglassen: „exogen-allergische Alveolitis“
// genügt für „Subakute exogen-allergische Alveolitis“.
const VERLAUF = /\b(sub-?akute?[rsn]?|akute?[rsn]?|chronische?[rsn]?|schwere?[rsn]?|leichte?[rsn]?|rezidivierende?[rsn]?|progrediente?[rsn]?|fortgeschrittene?[rsn]?|subacute|acute|chronic|severe|recurrent|progressive)\s+/gi;
// Hier gehört „akut“ oder „chronisch“ zum Namen der Krankheit
const VERLAUF_WICHTIG = /leuk|porphyr|nierenversagen|niereninsuff|renal|kidney|pankreat|pancreat|hepatit|koronar|coronar|graft/i;

// Verschiedene Namen für dieselbe Krankheit. Du kannst hier Zeilen ergänzen.
const GLEICHE_KRANKHEIT = [
  ["exogen-allergische Alveolitis", "EAA", "Hypersensitivitätspneumonitis", "allergische Alveolitis", "Hypersensitivity pneumonitis", "extrinsic allergic alveolitis"],
  ["Granulomatose mit Polyangiitis", "GPA", "Morbus Wegener", "Wegener-Granulomatose", "Wegenersche Granulomatose", "Granulomatosis with polyangiitis"],
  ["Eosinophile Granulomatose mit Polyangiitis", "EGPA", "Churg-Strauss-Syndrom", "Churg-Strauss", "Eosinophilic granulomatosis with polyangiitis"],
  ["Riesenzellarteriitis", "Arteriitis temporalis", "Morbus Horton", "Arteriitis cranialis", "Giant cell arteritis"],
  ["Systemischer Lupus erythematodes", "SLE", "systemischer Lupus", "Systemic lupus erythematosus"],
  ["Thrombotisch-thrombozytopenische Purpura", "TTP", "Morbus Moschcowitz", "Thrombotic thrombocytopenic purpura"],
  ["Anti-GBM-Krankheit", "Goodpasture-Syndrom", "Anti-GBM-Erkrankung", "Anti-GBM-Glomerulonephritis", "Anti-GBM disease"],
  ["Hämophagozytische Lymphohistiozytose", "HLH", "Hämophagozytose-Syndrom", "Hemophagocytic lymphohistiocytosis"],
];

const ohneKlammern = text => text.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();

// Ein Text in Klammern zählt als zweiter Name, wenn er wie eine Krankheit
// klingt oder eine passende Abkürzung ist: (EAA) ja, (Stadium III) nein.
function istZweiterName(klammer, diagnose) {
  if (/(itis|ose|om|osis|oma|ie|ia|syndrom|syndrome|krankheit|erkrankung|disease)$/i.test(klammer)) return !ZU_ALLGEMEIN.test(ohneUmlaute(klammer));
  if (!/^[A-Z]{2,6}$/.test(klammer)) return false;
  let ab = 0;   // Kommen die Buchstaben der Reihe nach in der Diagnose vor?
  return Array.from(klammer.toLowerCase()).every(b => (ab = diagnose.toLowerCase().indexOf(b, ab) + 1) > 0);
}
const ohneUmlaute = text => text.toLowerCase().replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").trim();

// Alle Namen, die für diese Zeile der Lösung als richtig gelten
function hauptdiagnosen(zeile) {
  // „Granulomatose mit Polyangiitis“ enthält selbst ein „mit“. Solche Namen zuerst suchen,
  // den längsten zuerst, damit EGPA nicht als GPA zählt.
  const bekannt = GLEICHE_KRANKHEIT.flatMap(namen => namen.map(name => ({ name, namen })))
    .sort((a, b) => b.name.length - a.name.length)
    .find(({ name }) => name.includes(" ") && ohneUmlaute(ohneKlammern(zeile).replace(VERLAUF, "")).startsWith(ohneUmlaute(name)));

  let ende = ohneKlammern(zeile).length;
  const zusatz = ohneKlammern(zeile).search(ZUSATZ);
  const unklar = ohneKlammern(zeile).search(UNKLAR);
  if (zusatz >= 0) ende = zusatz;
  if (unklar >= 0 && unklar <= ende && !bekannt) return [];

  const kopf = bekannt?.name ?? ohneKlammern(zeile).slice(0, ende).trim();
  if (ZU_ALLGEMEIN.test(ohneUmlaute(kopf.replace(VERLAUF, "")))) return [];

  const namen = [kopf];
  if (!VERLAUF_WICHTIG.test(kopf)) namen.push(kopf.replace(VERLAUF, "").trim());
  // Nur Klammern, die direkt zur Hauptdiagnose gehören
  const vorn = zeile.slice(0, zeile.replace(/\([^)]*\)/g, k => "x".repeat(k.length)).search(ZUSATZ) >>> 0);
  for (const [, klammer] of vorn.matchAll(/\(([^)]+)\)/g)) {
    if (istZweiterName(klammer.trim(), kopf)) namen.push(klammer.trim());
  }
  // Andere Namen aus der Liste oben dazunehmen
  const gleich = new Set(namen.map(lautschrift));
  for (const liste of GLEICHE_KRANKHEIT) {
    if (liste.some(name => gleich.has(lautschrift(name)))) namen.push(...liste);
  }
  return [...new Set(namen)].filter(name => name.length > 1);
}

// Was gilt als richtig, was als falsch, was als „kommt in der Lösung vor“?
function pruefAntworten(loesung) {
  // Die zweite Zeile zählt mit, wenn sie die englische Übersetzung ist
  const zeilen = loesung.filter((t, i) => i === 0 || /\b(of|with|the|by|disease|syndrome|due)\b/i.test(t));
  const kopf = ohneKlammern(loesung[0]).split(ZUSATZ)[0];
  // „chronisch“ ist falsch, wenn die Lösung akut ist, und umgekehrt
  const ganz = loesung.join(" ");
  const nicht = /akut/i.test(kopf) && !/chron/i.test(ganz) ? ["chronisch"] : /chron/i.test(kopf) && !/akut/i.test(ganz) ? ["akut"] : [];
  return {
    auch: [...new Set([...loesung.map(ohneKlammern), ...zeilen.flatMap(hauptdiagnosen)])],
    nicht,
    teilweise: loesung.flatMap(kurzformen),
  };
}

// Zerlegt die ganze Lösung in Stücke. Ein solcher Treffer zählt nur als
// „kommt in der Lösung vor“, denn die Hauptsache kann fehlen.
function kurzformen(text) {
  const inKlammern = Array.from(text.matchAll(/\(([^)]+)\)/g), m => m[1]);
  const stuecke = ohneKlammern(text)
    .split(/\s(?:mit|bei|durch|und|infolge|im Rahmen|with|due to|caused by|and|in)\s|[,;/.]/i);
  return [...stuecke, ...inKlammern].map(t => t.trim()).filter(t => t.length > 2);
}

// Prüft die genannte Diagnose. Auch die Eingabe darf einen Zusatz haben:
// „subakute EAA mit Exazerbation“ wird für den zweiten Versuch zu „EAA“.
function istHauptdiagnose(text, fall) {
  if (istRichtig(text, fall)) return true;
  if ((fall.nicht ?? []).some(wort => normalisiere(text).includes(wort))) return false;
  return istRichtig(ohneKlammern(text).split(ZUSATZ)[0].replace(VERLAUF, ""), fall);
}
