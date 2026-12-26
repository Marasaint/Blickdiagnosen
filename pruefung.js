// ============================================================
//  pruefung.js  –  Ist die eingetippte Antwort richtig?
// ============================================================
//
//  Drei Schritte:
//    1. normalisiere()  macht Schreibweisen vergleichbar
//    2. abstand()       zählt Tippfehler (Levenshtein-Distanz)
//    3. istRichtig()    entscheidet
//
//  Diese Datei weiß nichts von Knöpfen oder Bildern. Solche „reinen“
//  Funktionen (Text rein, Ergebnis raus) lassen sich leicht testen.
//  Probiere es in der Browser-Konsole (F12):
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

// Levenshtein-Distanz: Wie viele Buchstaben muss man einfügen, löschen
// oder ersetzen, um aus a das Wort b zu machen?
// Es ist dieselbe dynamische Programmierung wie beim Sequenzalignment
// (Needleman-Wunsch), nur mit Kosten 1 für Gap und Mismatch.
function abstand(a, b) {
  let vorher = Array.from({ length: b.length + 1 }, (_, j) => j);   // erste Zeile der Matrix
  for (let i = 1; i <= a.length; i++) {
    const zeile = [i];
    for (let j = 1; j <= b.length; j++) {
      const ersetzen = vorher[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      const loeschen = vorher[j] + 1;
      const einfuegen = zeile[j - 1] + 1;
      zeile.push(Math.min(ersetzen, loeschen, einfuegen));
    }
    vorher = zeile;
  }
  return vorher[b.length];
}

// Alle Ziffern eines Textes. Damit "Trisomie 13" nicht als Tippfehler
// von "Trisomie 21" durchgeht.
function ziffern(text) {
  return text.replace(/[^0-9]/g, "");
}

function istRichtig(eingabe, fall) {
  const e = normalisiere(eingabe);
  if (e.length < 2) return false;

  // Wörter, die eine Antwort falsch machen. Beispiel: „papilläres
  // Schilddrüsenkarzinom“, wenn das medulläre gesucht ist.
  if ((fall.nicht ?? []).some(wort => e.includes(normalisiere(wort)))) return false;

  for (const antwort of [fall.loesung, ...fall.auch]) {
    const a = normalisiere(antwort);

    // genau getroffen
    if (e === a) return true;

    // Die Antwort steckt in einem längeren Satz: "akutes Epiduralhämatom rechts".
    // Nur bei langen Wörtern, sonst zählte "virale Meningitis" als "Meningitis".
    if (a.length >= 12 && e.includes(a)) return true;

    // Tippfehler: ab 8 Buchstaben einer, ab 16 Buchstaben zwei
    // „Hyper“ statt „Hypo“ ist kein Tippfehler, sondern das Gegenteil.
    if (e.includes("hyper") !== a.includes("hyper") && e.includes("hypo") !== a.includes("hypo")) continue;
    const erlaubt = Math.min(2, Math.floor(a.length / 8));
    if (erlaubt > 0 && ziffern(e) === ziffern(a) && abstand(e, a) <= erlaubt) return true;
  }
  return false;
}
