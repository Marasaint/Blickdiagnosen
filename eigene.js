// ============================================================
//  eigene.js  –  eigene Bilder statt der mitgelieferten Fälle
// ============================================================
//
//  Wie bei der alten Seite gilt: Der Dateiname ist die Lösung.
//  Kennt faelle.js die Diagnose schon, wird die Erklärung übernommen.

let EIGENE = [];   // wird gefüllt, sobald Bilder geladen sind

// "Lobärpneumonie_2.png" wird zu "Lobärpneumonie"
function nameZuDiagnose(dateiname) {
  return dateiname
    .replace(/\.[a-z0-9]+$/i, "")      // Endung weg
    .replaceAll("_", " ")
    .replace(/[\s-]*\(?\d+\)?$/, "")   // Nummer am Ende weg
    .trim();
}

// Baut aus Bildadresse und Dateiname einen Fall im Format von faelle.js
function eigenerFall(adresse, dateiname) {
  const diagnose = nameZuDiagnose(dateiname);
  // Klammerzusatz ist Erklärung, keine Pflicht: "Zebraknochen (OI)" zählt auch als "Zebraknochen"
  const kurz = diagnose.replace(/\(.*?\)/g, "").trim();
  const bekannt = FAELLE.find(f => istRichtig(kurz || diagnose, f));

  return {
    id: "eigen-" + dateiname,
    bild: adresse,
    fach: "Eigene Bilder",
    loesung: diagnose,
    auch: [kurz, ...(bekannt ? bekannt.auch : [])].filter(Boolean),
    befund: bekannt ? bekannt.befund : [],
    befundHinweis: bekannt ? "Beschreibung vom mitgelieferten Beispielbild, dein Bild kann abweichen." : "",
    merke: bekannt ? bekannt.merke : "",
    dd: bekannt ? bekannt.dd : "",
    mehr: bekannt ? bekannt.mehr : "",
  };
}

// 1. Weg: Dateien vom eigenen Rechner.
// createObjectURL gibt jeder Datei eine vorläufige Adresse, die nur in diesem Tab gilt.
function ladeDateien(dateiliste) {
  EIGENE = Array.from(dateiliste)
    .filter(datei => datei.type.startsWith("image/"))
    .map(datei => eigenerFall(URL.createObjectURL(datei), datei.name))
    .filter(fall => fall.loesung !== "");
  return EIGENE.length;
}

// 2. Weg: der freigegebene Nextcloud-Ordner der alten Seite.
// Das klappt nur, wenn diese Seite auf demselben Server liegt. Von einer anderen
// Adresse aus verbietet der Browser die Anfrage (Same-Origin-Policy, CORS).
const NEXTCLOUD_HOST = "";
const NEXTCLOUD_FREIGABE = "";

async function ladeNextcloud() {
  const ordner = "https://" + NEXTCLOUD_HOST + "/public.php/dav/files/" + NEXTCLOUD_FREIGABE;
  // PROPFIND ist die WebDAV-Frage „Was liegt in diesem Ordner?“, die Antwort ist XML.
  const antwort = await fetch(ordner, { method: "PROPFIND" });
  if (!antwort.ok) throw new Error("Der Server antwortet mit Fehler " + antwort.status);

  const xml = new DOMParser().parseFromString(await antwort.text(), "application/xml");
  const pfade = Array.from(xml.getElementsByTagName("d:href"), e => e.textContent).slice(1);

  EIGENE = pfade
    .filter(pfad => /\.(jpe?g|png|gif|webp|avif)$/i.test(pfad))
    .map(pfad => eigenerFall("https://" + NEXTCLOUD_HOST + pfad, decodeURIComponent(pfad.split("/").pop())))
    .filter(fall => fall.loesung !== "");
  return EIGENE.length;
}
