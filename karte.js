// ============================================================
//  karte.js  –  zeigt eine Karte aus krankheiten.js an
// ============================================================
//
//  Blickdiagnosen und Differentialdiagnosen benutzen beide diese Datei.

const karteZuFall = id => KRANKHEITEN.find(k => k.faelle.includes(id));
const karteZuSerie = id => KRANKHEITEN.find(k => k.serien?.includes(id));

const NACHSCHLAGEWERKE = {
  msd: ["MSD Manual", "https://www.msdmanuals.com/"],
  derm: ["DermNet", "https://dermnetnz.org/topics/"],
  eye: ["EyeWiki", "https://eyewiki.org/"],
};

// Aus einem Kürzel wird { name, link, stand }
function findeQuelle(kuerzel) {
  // Nachschlagewerke stehen als "msd/pfad", "derm/pfad" oder "eye/pfad" in den Karten
  const [werk, ...pfad] = kuerzel.split("/");
  if (!NACHSCHLAGEWERKE[werk]) return LEITLINIEN_QUELLEN[kuerzel];
  const [name, adresse] = NACHSCHLAGEWERKE[werk];
  return { name, stand: "abgerufen Dezember 2026", link: adresse + pfad.join("/") };
}

function zeigeKarte(ziel, karte) {
  ziel.replaceChildren();
  ziel.hidden = !karte;
  if (!karte) return;
  const baue = (art, text) => {
    const element = document.createElement(art);
    element.textContent = text;
    return element;
  };
  const abschnitte = [["Kriterien und Diagnostik", karte.erkennen], ["Therapie", karte.therapie], ["Wichtig", karte.wichtig]];
  for (const [titel, zeilen] of abschnitte) {
    if (!zeilen) continue;
    const liste = document.createElement("ul");
    liste.append(...zeilen.map(zeile => baue("li", zeile)));
    ziel.append(baue("h3", titel), liste);
  }
  const herkunft = baue("p", "");
  herkunft.className = "leise";
  ziel.append(herkunft);
  // Leere Quellenliste: Die Karte ist noch mit keiner Quelle abgeglichen
  if (karte.quellen.length === 0) {
    herkunft.textContent = "Lehrbuchwissen, noch nicht mit einer Quelle abgeglichen.";
    return;
  }
  herkunft.append("Abgeglichen mit: ");
  karte.quellen.map(findeQuelle).forEach((quelle, i) => {
    const link = baue("a", quelle.name);
    link.href = quelle.link;
    link.target = "_blank";
    link.rel = "noopener";
    herkunft.append(i > 0 ? "; " : "", link, ", " + quelle.stand);
  });
  herkunft.append(". Einzelne Zeilen sind mit Lehrbuchwissen ergänzt.");
}
