// ============================================================
//  erklaerung.js  –  Marken auf einem Bild und die Liste dazu
// ============================================================
//
//  Gehört zum Knopf „Bild erklären“ in der Auflösung der Blickdiagnosen.
//  Die Texte und Positionen stehen in marken.js, die genauen Umrisse in
//  flaechen.js. Fehlt ein Umriss, zeigt die Seite eine weiche Ellipse.
//
//  Der Trick mit dem Overlay: Über dem <img> liegt ein <svg> in gleicher
//  Größe. Seine viewBox ist so groß wie das Originalbild. Beide werden
//  gleich eingepasst (object-fit: contain), darum sitzen die Marken immer
//  richtig, egal wie groß das Fenster ist.

const SVG = "http://www.w3.org/2000/svg";

function baueElement(art, klasse = "", text = "") {
  const element = document.createElement(art);
  if (klasse) element.className = klasse;
  element.textContent = text;
  return element;
}

function baueKnopf(text, klasse, aufgabe) {
  const knopf = baueElement("button", klasse, text);
  knopf.type = "button";
  knopf.addEventListener("click", aufgabe);
  return knopf;
}

// Ändert sich die Größe eines Overlays (Fenster, Handy gedreht), wird es neu gezeichnet
const groessenWaechter = new ResizeObserver(liste => liste.forEach(({ target }) => target.neuZeichnen?.()));

// Der Umriss zu einer Marke. Er steht in flaechen.js an der gleichen Stelle wie die Marke in marken.js.
// Kein Umriss: diffuser Befund ohne scharfe Grenze, dann ist das Ergebnis leer.
function umrissVon(id, marke) {
  return FLAECHEN[id]?.[MARKEN[id].marken.indexOf(marke)] || "";
}

// Baut die farbige Fläche einer Marke: den Umriss oder ersatzweise eine Ellipse mit weichem Rand
function baueFlaeche(umriss, marke, breite, hoehe) {
  const form = document.createElementNS(SVG, umriss ? "path" : "ellipse");
  if (umriss) {
    form.setAttribute("class", "flaeche");
    form.setAttribute("d", umriss);
    // Umrisse sind in Tausendsteln des Bildes gespeichert, scale() rechnet sie in Bildpunkte um
    form.setAttribute("transform", `scale(${breite / 1000} ${hoehe / 1000})`);
  } else {
    form.setAttribute("class", "flaeche weich");
    form.setAttribute("fill", marke.krank ? "url(#weich-krank)" : "url(#weich-normal)");
    form.setAttribute("cx", marke.x / 100 * breite); form.setAttribute("cy", marke.y / 100 * hoehe);
    form.setAttribute("rx", marke.rx / 100 * breite); form.setAttribute("ry", marke.ry / 100 * hoehe);
  }
  return form;
}

// Zeichnet die Marken, sobald das Bild geladen ist und seine Größe kennt
function zeichneMarken(id, bild, svg, marken) {
  svg.replaceChildren();
  svg.hervorgehoben = null;
  const zeichne = () => {
    const breite = bild.naturalWidth, hoehe = bild.naturalHeight;
    svg.setAttribute("viewBox", `0 0 ${breite} ${hoehe}`);
    // So groß erscheint ein Bildpunkt auf dem Schirm. Damit bleibt die Schrift überall lesbar.
    const rahmen = svg.getBoundingClientRect();
    const massstab = Math.min(rahmen.width / breite, rahmen.height / hoehe) || 1;
    const radius = 12 / massstab;

    // Zwei Ebenen: unten die Flächen, darüber die Nummern. So verdeckt keine Fläche eine Zahl.
    const flaechen = document.createElementNS(SVG, "g"), nummern = document.createElementNS(SVG, "g");
    marken.forEach((marke, i) => {
      const klasse = marke.krank ? "marke krank" : "marke";
      const umriss = umrissVon(id, marke);
      const flaeche = document.createElementNS(SVG, "g");
      flaeche.setAttribute("class", klasse);
      flaeche.append(baueFlaeche(umriss, marke, breite, hoehe));
      flaechen.append(flaeche);
      // Nummer am obersten Punkt der Fläche. Ein Umriss „M120 45q…“ beginnt genau dort.
      const [oben, links] = umriss
        ? [umriss.split(/[M q]/)[2] / 1000, umriss.split(/[M q]/)[1] / 1000]
        : [(marke.y - marke.ry) / 100, marke.x / 100];
      // Der Kreis bleibt dabei immer ganz im Bild
      const nx = Math.min(Math.max(links * breite, radius), breite - radius);
      const ny = Math.min(Math.max(oben * hoehe, radius), hoehe - radius);
      const kreis = document.createElementNS(SVG, "circle");
      kreis.setAttribute("cx", nx); kreis.setAttribute("cy", ny); kreis.setAttribute("r", radius);
      const zahl = document.createElementNS(SVG, "text");
      zahl.setAttribute("x", nx); zahl.setAttribute("y", ny);
      zahl.setAttribute("font-size", radius * 1.35);
      zahl.textContent = i + 1;
      const nummer = document.createElementNS(SVG, "g");
      nummer.setAttribute("class", klasse);
      nummer.append(kreis, zahl);
      nummern.append(nummer);
    });
    svg.replaceChildren(flaechen, nummern);
    hebeHervor(svg, svg.hervorgehoben);
  };
  svg.neuZeichnen = () => { if (bild.naturalWidth > 0) zeichne(); };
  groessenWaechter.observe(svg);
  if (bild.complete && bild.naturalWidth > 0) zeichne();
  else bild.addEventListener("load", zeichne, { once: true });
}

function loescheMarken(svg) {
  svg.neuZeichnen = null;
  svg.replaceChildren();
}

// Hebt eine Marke hervor und blendet die anderen ab. null zeigt wieder alle.
function hebeHervor(svg, nummer) {
  svg.hervorgehoben = nummer;
  for (const ebene of svg.children) {
    [...ebene.children].forEach((teil, i) => teil.classList.toggle("blass", nummer !== null && i !== nummer));
  }
}

// Liste mit einem Knopf pro Marke. Klick hebt die Stelle im Bild hervor.
function baueMarkenListe(marken, svg, orientierung = "Anatomische Orientierung und Normalstrukturen") {
  const kasten = baueElement("div", "markenliste");
  let gewaehlt = null;
  const knoepfe = marken.map((marke, i) => {
    const knopf = baueKnopf("", marke.krank ? "markenknopf krank" : "markenknopf", () => {
      gewaehlt = gewaehlt === i ? null : i;
      hebeHervor(svg, gewaehlt);
      knoepfe.forEach((k, n) => k.setAttribute("aria-pressed", String(n === gewaehlt)));
    });
    knopf.setAttribute("aria-pressed", "false");
    const text = baueElement("span");
    text.append(baueElement("b", "", marke.name), " " + marke.text);
    knopf.append(baueElement("span", "nummer", i + 1), text);
    return knopf;
  });
  for (const [titel, krank] of [["Pathologische Befunde", true], [orientierung, false]]) {
    const passende = knoepfe.filter((_, i) => Boolean(marken[i].krank) === krank);
    if (passende.length) kasten.append(baueElement("h4", "", titel), ...passende);
  }
  return kasten;
}

// Baut die ganze Erklärung in „ziel“ auf
function zeigeErklaerung(id, bild, svg, ziel) {
  const eintrag = MARKEN[id];
  schliesseErklaerung(bild, svg, ziel);
  if (!eintrag) return;
  const art = BILDARTEN[eintrag.art];   // Überschriften und Systematik, je nach Bildart
  ziel.hidden = false;

  zeichneMarken(id, bild, svg, eintrag.marken);
  const schalter = baueKnopf("Marken ausblenden", "knopf", () => {
    const aus = svg.style.display !== "none";
    svg.style.display = aus ? "none" : "";
    schalter.textContent = aus ? "Marken zeigen" : "Marken ausblenden";
  });

  const knoepfe = baueElement("div", "knopf-reihe");
  knoepfe.append(schalter, baueKnopf("Selbst suchen", "knopf", () => starteSuche(id, bild, svg, ziel)));

  const schritte = document.createElement("details");
  schritte.append(baueElement("summary", "", "Systematik: " + art.name), baueListe("ol", art.schritte));

  const histologisch = Boolean(eintrag.gewebe);
  const hatBefund = eintrag.marken.some(m => m.krank) || eintrag.art === "laborwerte";
  const ausstrich = eintrag.art === "ausstrich";
  const technik = art.technik ? art.technik : ausstrich ? "Material und Färbung" : histologisch ? "Präparat und Färbung" : eintrag.art === "ekg" ? "Ableitungen und Technik" : "Technik und Schnittebene";
  ziel.append(baueElement("h3", "", technik), baueElement("p", "", eintrag.ort), schritte);
  // Erst beweisen, welches Gewebe oder welche Zelle es ist, dann beurteilen
  if (histologisch) ziel.append(baueElement("h3", "", art.gewebe ?? (ausstrich ? "Zellzuordnung" : "Gewebezuordnung")), baueListe("ol", eintrag.gewebe));

  // Laborkonstellationen haben kein Bild und damit keine Marken
  if (eintrag.marken.length) ziel.append(baueElement("h3", "", "Befund im Bild"), knoepfe, baueMarkenListe(eintrag.marken, svg, art.orientierung));

  if (eintrag.atypien) ziel.append(baueElement("h3", "", ausstrich ? "Zytomorphologie" : "Architektur und Zytologie"), baueListe("ul", eintrag.atypien));
  if (eintrag.kriterien) ziel.append(baueElement("h3", "", art.kriterien ?? (hatBefund ? "Diagnosekriterien" : "Differenzialdiagnostische Abgrenzung")), baueListe("ul", eintrag.kriterien));
  if (eintrag.schluss) ziel.append(baueElement("h3", "", "Schlussfolgerung"), baueElement("p", "", eintrag.schluss));
  ziel.append(baueElement("p", "leise", eintrag.marken.length
    ? "Bildbefund nach Lehrbuchwissen, Marken nach Augenmaß gesetzt, Umrisse automatisch berechnet."
    : "Interpretation nach Lehrbuchwissen."));

  // Implantate im Röntgenbild sind nicht krank, brauchen aber den Vergleich ohne Implantat
  const vergleich = eintrag.normalbild ?? eintrag.naeherung ?? [];
  if (!hatBefund && !vergleich.length) return;       // ist selbst ein Normalbefund
  if (art.ohneNormal && !vergleich.length) return;   // Pflanze, Gerät, Erreger: hier gibt es keinen
  ziel.append(baueElement("h3", "", "Normalbefund"));
  const normal = eintrag.normal ?? art.normal;
  if (normal) ziel.append(baueElement("p", "", normal));
  // Kein genau passendes Normalbild: das ähnlichste zeigen und sagen, worin es abweicht
  if (eintrag.naeherung) ziel.append(baueElement("p", "leise", "Vergleichsbild nur grob passend. " + eintrag.hinweis));
  for (const bildId of vergleich) ziel.append(baueNormalbild(bildId, Boolean(eintrag.naeherung)));
}

// Macht aus einem Array von Texten eine Liste. art ist "ol" (nummeriert) oder "ul" (Punkte).
function baueListe(art, texte) {
  const liste = document.createElement(art);
  liste.append(...texte.map(text => baueElement("li", "", text)));
  return liste;
}

function schliesseErklaerung(bild, svg, ziel) {
  bild.parentElement.onclick = null;               // Suche beenden
  bild.parentElement.classList.remove("suchen");
  loescheMarken(svg);
  svg.style.display = "";
  ziel.replaceChildren();
  ziel.hidden = true;
}

// Gesundes Vergleichsbild zum Aufklappen, mit eigenen Marken
function baueNormalbild(id, naeherung) {
  const kasten = document.createElement("details");
  const titel = MARKEN[id]?.ort.split(". ")[0] ?? "";
  kasten.append(baueElement("summary", "", (naeherung ? "Ungefähres Vergleichsbild: " : "Vergleichsbild: ") + titel));
  // Erst beim Aufklappen laden, vorher hätte das Bild keine Größe
  kasten.addEventListener("toggle", () => {
    if (!kasten.open || kasten.children.length > 1) return;
    const rahmen = baueElement("div", "normalbild");
    const bild = document.createElement("img");
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "overlay");
    bild.alt = "Normalbefund";
    bild.addEventListener("error", () => {
      rahmen.replaceChildren(baueElement("p", "", "Dieses Bild fehlt noch. Lade es im Terminal mit: python3 werkzeuge/bilder_laden.py"));
    });
    bild.src = "bilder/" + id + ".jpg";
    rahmen.append(bild, svg);
    kasten.append(rahmen, baueMarkenListe(MARKEN[id].marken, svg), baueElement("p", "leise", bildnachweis(id)));
    zeichneMarken(id, bild, svg, MARKEN[id].marken);
  });
  return kasten;
}

function bildnachweis(id) {
  const quelle = QUELLEN[id];
  return quelle ? "Bild: " + quelle.autor + ", " + quelle.lizenz + ", Wikimedia Commons" : "";
}


// ------------------------------------------------------------ Selbst suchen
// Fragt jede Marke einmal ab: „Tippe im Bild auf …“. Danach kommt wieder die Erklärung.
function starteSuche(id, bild, svg, ziel) {
  const aufgaben = mische(MARKEN[id].marken);
  const buehne = bild.parentElement;
  let nummer = 0, treffer = 0;

  schliesseErklaerung(bild, svg, ziel);
  ziel.hidden = false;
  buehne.classList.add("suchen");

  const stand = baueElement("p", "leise");
  const auftrag = baueElement("p", "auftrag");
  const urteil = baueElement("p");
  urteil.setAttribute("role", "status");
  const zeigen = baueKnopf("Zeigen", "knopf", () => loese(false, "Hier ist es."));
  const naechste = baueKnopf("Nächste Stelle", "knopf haupt", () => { nummer += 1; frage(); });
  const knoepfe = baueElement("div", "knopf-reihe");
  knoepfe.append(naechste, zeigen, baueKnopf("Suche beenden", "knopf", () => zeigeErklaerung(id, bild, svg, ziel)));
  ziel.append(stand, auftrag, urteil, knoepfe);

  function frage() {
    if (nummer >= aufgaben.length) {
      zeigeErklaerung(id, bild, svg, ziel);
      ziel.prepend(baueElement("p", "auftrag", `${treffer} von ${aufgaben.length} Stellen gefunden`));
      return;
    }
    loescheMarken(svg);
    stand.textContent = `Stelle ${nummer + 1} von ${aufgaben.length}`;
    auftrag.textContent = "Markiere im Bild: " + aufgaben[nummer].name;
    urteil.textContent = "";
    naechste.hidden = true;
    zeigen.hidden = false;
    buehne.onclick = ereignis => {
      const gefunden = liegtDrin(klickInProzent(ereignis, bild), aufgaben[nummer], umrissVon(id, aufgaben[nummer]));
      loese(gefunden, gefunden ? "Richtig." : "Nicht ganz, es ist hier.");
    };
  }

  function loese(gefunden, text) {
    buehne.onclick = null;
    if (gefunden) treffer += 1;
    zeichneMarken(id, bild, svg, [aufgaben[nummer]]);
    urteil.className = gefunden ? "richtig" : "falsch";
    urteil.textContent = text + " " + aufgaben[nummer].text;
    naechste.hidden = false;
    zeigen.hidden = true;
    naechste.focus({ preventScroll: true });
  }

  frage();
}

// Rechnet einen Klick in Prozent des Bildes um. Das Bild füllt den Rahmen nicht ganz aus,
// deshalb erst ausrechnen, wie groß es erscheint und wo sein Rand liegt.
function klickInProzent(ereignis, bild) {
  const rahmen = bild.getBoundingClientRect();
  const massstab = Math.min(rahmen.width / bild.naturalWidth, rahmen.height / bild.naturalHeight);
  const breite = bild.naturalWidth * massstab, hoehe = bild.naturalHeight * massstab;
  return {
    x: (ereignis.clientX - rahmen.left - (rahmen.width - breite) / 2) / breite * 100,
    y: (ereignis.clientY - rahmen.top - (rahmen.height - hoehe) / 2) / hoehe * 100,
  };
}

// Trifft der Klick die Marke? Mit Umriss zählt die Fläche selbst und ein Streifen drumherum,
// ohne Umriss die Ellipse. Path2D versteht dieselbe Schreibweise wie <path d="…">.
const messstift = document.createElement("canvas").getContext("2d");
messstift.lineWidth = 50;   // Spielraum: 25 Tausendstel des Bildes auf jeder Seite

function liegtDrin(punkt, marke, umriss) {
  if (umriss) {
    const pfad = new Path2D(umriss);
    return messstift.isPointInPath(pfad, punkt.x * 10, punkt.y * 10) || messstift.isPointInStroke(pfad, punkt.x * 10, punkt.y * 10);
  }
  const rx = Math.max(marke.rx * 1.15, 4), ry = Math.max(marke.ry * 1.15, 4);
  return ((punkt.x - marke.x) / rx) ** 2 + ((punkt.y - marke.y) / ry) ** 2 <= 1;
}
