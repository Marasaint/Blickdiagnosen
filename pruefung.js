// ============================================================
//  pruefung.js  –  Ist die eingetippte Antwort richtig?
// ============================================================
//
//  „Fuzzy Matching“ in fünf Schritten:
//    1. normalisiere()   macht Schreibweisen vergleichbar
//    2. lautschrift()    macht gleich gesprochene Wörter gleich
//    3. abstand()        zählt Tippfehler (Levenshtein-Distanz)
//    4. erlaubteFehler() lange Wörter dürfen mehr Fehler haben
//    5. istRichtig()     entscheidet und prüft, ob nicht eine ANDERE
//                        Diagnose besser passt
//
//  Diese Datei weiß nichts von Knöpfen oder Bildern. Solche „reinen“
//  Funktionen (Text rein, Ergebnis raus) lassen sich leicht testen.
//  Probiere es in der Browser-Konsole (F12):
//      lautschrift("Phäochromozytom")
//      abstand("Basaliom", "Bassaliom")

// "Morbus Bechterew!" wird zu "bechterew"
function normalisiere(text) {
  return text
    .toLowerCase()
    .replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").replaceAll("ß", "ss")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")   // é wird zu e
    .replace(/\b(morbus|m\.)\s*/g, "")                   // "Morbus" ist egal
    .replace(/\biii\b/g, "3").replace(/\bii\b/g, "2").replace(/\bi\b/g, "1")   // AV-Block III = AV-Block 3
    .replace(/[^a-z0-9]/g, "");                          // Leerzeichen, Bindestriche, Satzzeichen weg
}

// Schreibt Wörter so, wie man sie spricht. Dann ist „Pheochromocytom“
// gar kein Fehler mehr, weil beide Seiten gleich aussehen.
function lautschrift(text) {
  return normalisiere(text)
    .replace(/ph/g, "f").replace(/th/g, "t").replace(/rh/g, "r")
    .replace(/ae|oe/g, "e").replace(/ie|y/g, "i")
    .replace(/ck/g, "k").replace(/qu/g, "kw").replace(/x/g, "ks").replace(/v/g, "f")
    .replace(/c(?=[ei])/g, "z")          // Cystitis = Zystitis
    .replace(/c(?!h)/g, "k")             // Carcinom = Karzinom
    .replace(/tz/g, "z").replace(/dt/g, "t")
    .replace(/(.)\1+/g, "$1");           // doppelte Buchstaben nur einmal
}

// Levenshtein-Distanz: Wie viele Buchstaben muss man einfügen, löschen
// oder ersetzen, um aus a das Wort b zu machen?
// Es ist dieselbe dynamische Programmierung wie beim Sequenzalignment
// (Needleman-Wunsch), nur mit Kosten 1 für Gap und Mismatch.
// Zusatz von Damerau: Zwei vertauschte Nachbarn („dre“ statt „der“)
// zählen als ein Fehler, weil das der häufigste Vertipper ist.
function abstand(a, b) {
  const m = [Array.from({ length: b.length + 1 }, (_, j) => j)];   // erste Zeile der Matrix
  for (let i = 1; i <= a.length; i++) {
    m[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      const ersetzen = m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      const loeschen = m[i - 1][j] + 1;
      const einfuegen = m[i][j - 1] + 1;
      m[i][j] = Math.min(ersetzen, loeschen, einfuegen);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1);
      }
    }
  }
  return m[a.length][b.length];
}

// ÜBUNG 5: Ist dir die Prüfung zu streng oder zu großzügig? Ändere diese Zahlen.
function erlaubteFehler(laenge) {
  if (laenge < 5) return 0;     // „AML“ und „ALL“ trennt nur ein Buchstabe
  if (laenge < 8) return 1;
  if (laenge < 12) return 2;
  if (laenge < 18) return 3;
  return 4;
}

// Alle Ziffern eines Textes. Damit "Trisomie 13" nicht als Tippfehler
// von "Trisomie 21" durchgeht.
function ziffern(text) {
  return normalisiere(text).replace(/[^0-9]/g, "");
}

// Diese Wörter sehen ähnlich aus, bedeuten aber etwas anderes.
const GEGENTEILE = [
  ["hyper", "hypo"], ["akut", "chron"], ["epi", "sub"], ["supra", "infra"], ["intra", "extra"],
  ["anterior", "posterior"], ["anterior", "inferior"], ["vorder", "hinter"], ["ober", "unter"], ["links", "rechts"],
  ["kaliaem", "kalzaem"], ["kaliaem", "calciaem"], ["makro", "mikro"], ["mono", "poly"], ["primaer", "sekundaer"], ["akut", "kutan"], ["brucei", "cruzi"],
];
function istGegenteil(a, b) {
  return GEGENTEILE.some(([x, y]) =>
    (a.includes(x) && !a.includes(y) && b.includes(y) && !b.includes(x)) ||
    (a.includes(y) && !a.includes(x) && b.includes(x) && !b.includes(y)));
}

// Sortiert die Wörter, damit die Reihenfolge egal ist:
// „Karzinom, papilläres“ und „papilläres Karzinom“ werden gleich.
function sortiert(text) {
  return lautschrift(text.toLowerCase().split(/[\s,/-]+/).sort().join(" "));
}

// Wie viele Fehler trennen Eingabe und Antwort? Infinity heißt: passt nicht.
function fehlerZahl(eingabe, antwort) {
  const e = lautschrift(eingabe), a = lautschrift(antwort);
  const erlaubt = erlaubteFehler(a.length);
  if (Math.abs(e.length - a.length) > erlaubt) return Infinity;   // spart Rechenzeit
  if (ziffern(eingabe) !== ziffern(antwort)) return Infinity;
  if (istGegenteil(normalisiere(eingabe), normalisiere(antwort))) return Infinity;
  const fehler = Math.min(abstand(e, a), abstand(sortiert(eingabe), sortiert(antwort)));
  return fehler <= erlaubt ? fehler : Infinity;
}

// Passt eine andere Diagnose aus dem Trainer besser? Dann war es kein
// Tippfehler, sondern die falsche Krankheit („Subduralhämatom“ statt
// „Epiduralhämatom“).
function andereDiagnosePasstBesser(eingabe, antworten, fehler) {
  if (typeof FAELLE === "undefined") return false;       // Seite ohne Fallsammlung
  const gesucht = new Set(antworten.map(lautschrift));
  return FAELLE.some(f => {
    const andere = [f.loesung, ...f.auch];
    if (andere.some(a => gesucht.has(lautschrift(a)))) return false;   // dieselbe Krankheit, anderes Bild
    return andere.some(a => fehlerZahl(eingabe, a) < fehler);
  });
}

function istRichtig(eingabe, fall) {
  const e = normalisiere(eingabe);
  if (e.length < 2) return false;

  // Wörter, die eine Antwort falsch machen. Beispiel: „papilläres
  // Schilddrüsenkarzinom“, wenn das medulläre gesucht ist.
  if ((fall.nicht ?? []).some(wort => e.includes(normalisiere(wort)) || lautschrift(eingabe).includes(lautschrift(wort)))) return false;

  const antworten = [fall.loesung, ...fall.auch].filter(Boolean);
  for (const antwort of antworten) {
    const a = normalisiere(antwort);

    // genau getroffen
    if (e === a) return true;

    // Die Antwort steckt in einem längeren Satz: "akutes Epiduralhämatom rechts".
    // Nur bei langen Wörtern, sonst zählte "virale Meningitis" als "Meningitis".
    if (a.length >= 12 && e.includes(a)) return true;
  }

  // Tippfehler: die Antwort mit den wenigsten Fehlern suchen
  const fehler = Math.min(...antworten.map(antwort => fehlerZahl(eingabe, antwort)));
  return fehler < Infinity && !andereDiagnosePasstBesser(eingabe, antworten, fehler);
}
