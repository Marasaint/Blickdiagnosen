// ============================================================
//  erklaerung.js  –  Marken auf einem Bild und die Liste dazu
// ============================================================
//
//  Gehört zum Knopf „Bild erklären“ in der Auflösung der Blickdiagnosen.
//  Die Daten stehen in marken.js.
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

// Zeichnet die Marken, sobald das Bild geladen ist und seine Größe kennt
function zeichneMarken(bild, svg, marken) {
  svg.replaceChildren();
  svg.hervorgehoben = null;
  const zeichne = () => {
    const breite = bild.naturalWidth, hoehe = bild.naturalHeight;
    svg.setAttribute("viewBox", `0 0 ${breite} ${hoehe}`);
    // So groß erscheint ein Bildpunkt auf dem Schirm. Damit bleibt die Schrift überall lesbar.
    const rahmen = svg.getBoundingClientRect();
    const massstab = Math.min(rahmen.width / breite, rahmen.height / hoehe) || 1;
    const radius = 12 / massstab;

    svg.replaceChildren(...marken.map((marke, i) => {
      const gruppe = document.createElementNS(SVG, "g");
      gruppe.setAttribute("class", marke.krank ? "marke krank" : "marke");
      const [x, y] = [marke.x / 100 * breite, marke.y / 100 * hoehe];
      const [rx, ry] = [marke.rx / 100 * breite, marke.ry / 100 * hoehe];
      // Zwei Ellipsen: erst eine dunkle als Schatten, dann die farbige
      for (const klasse of ["schatten", "linie"]) {
        const ellipse = document.createElementNS(SVG, "ellipse");
        ellipse.setAttribute("class", klasse);
        ellipse.setAttribute("cx", x); ellipse.setAttribute("cy", y);
        ellipse.setAttribute("rx", rx); ellipse.setAttribute("ry", ry);
        gruppe.append(ellipse);
      }
      // Nummer am oberen Rand der Ellipse, aber nie außerhalb des Bildes
      const nx = Math.min(Math.max(x, radius), breite - radius);
      const ny = Math.max(y - ry, radius);
      const kreis = document.createElementNS(SVG, "circle");
      kreis.setAttribute("cx", nx); kreis.setAttribute("cy", ny); kreis.setAttribute("r", radius);
      const zahl = document.createElementNS(SVG, "text");
      zahl.setAttribute("x", nx); zahl.setAttribute("y", ny);
      zahl.setAttribute("font-size", radius * 1.35);
      zahl.textContent = i + 1;
      gruppe.append(kreis, zahl);
      return gruppe;
    }));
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
  [...svg.children].forEach((gruppe, i) => {
    gruppe.classList.toggle("blass", nummer !== null && i !== nummer);
  });
}

// Liste mit einem Knopf pro Marke. Klick hebt die Stelle im Bild hervor.
function baueMarkenListe(marken, svg) {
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
  for (const [titel, krank] of [["Pathologische Befunde", true], ["Anatomische Orientierung und Normalstrukturen", false]]) {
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
  ziel.hidden = false;

  zeichneMarken(bild, svg, eintrag.marken);
  const schalter = baueKnopf("Marken ausblenden", "knopf", () => {
    const aus = svg.style.display !== "none";
    svg.style.display = aus ? "none" : "";
    schalter.textContent = aus ? "Marken zeigen" : "Marken ausblenden";
  });

  const knoepfe = baueElement("div", "knopf-reihe");
  knoepfe.append(schalter, baueKnopf("Selbst suchen", "knopf", () => starteSuche(id, bild, svg, ziel)));

  const schritte = document.createElement("details");
  schritte.append(baueElement("summary", "", "Systematik: " + BILDARTEN[eintrag.art].name), baueListe("ol", BILDARTEN[eintrag.art].schritte));

  const histologisch = Boolean(eintrag.gewebe);
  ziel.append(baueElement("h3", "", histologisch ? "Präparat und Färbung" : "Technik und Schnittebene"), baueElement("p", "", eintrag.ort), schritte);
  // Histologie: erst beweisen, welches Gewebe es ist, dann beurteilen
  if (histologisch) ziel.append(baueElement("h3", "", "Gewebezuordnung"), baueListe("ol", eintrag.gewebe));

  ziel.append(baueElement("h3", "", "Befund im Bild"), knoepfe, baueMarkenListe(eintrag.marken, svg));

  if (eintrag.atypien) ziel.append(baueElement("h3", "", "Architektur und Zytologie"), baueListe("ul", eintrag.atypien));
  if (eintrag.kriterien) ziel.append(baueElement("h3", "", eintrag.marken.some(m => m.krank) ? "Diagnosekriterien" : "Differenzialdiagnostische Abgrenzung"), baueListe("ul", eintrag.kriterien));
  if (eintrag.schluss) ziel.append(baueElement("h3", "", "Schlussfolgerung"), baueElement("p", "", eintrag.schluss));
  ziel.append(baueElement("p", "leise", "Bildbefund nach Lehrbuchwissen, Marken nach Augenmaß gesetzt."));

  if (!eintrag.marken.some(m => m.krank)) return;   // ist selbst ein Normalbefund
  ziel.append(baueElement("h3", "", "Normalbefund"), baueElement("p", "", eintrag.normal));
  for (const id of eintrag.normalbild ?? []) ziel.append(baueNormalbild(id));
  if (!eintrag.normalbild && eintrag.art !== "makro") {
    ziel.append(baueElement("p", "leise", histologisch
      ? "Kein freies Normalbild mit gleicher Färbung vorhanden."
      : "Kein freies Normalbild mit gleicher Modalität, Schnittebene und Kontrastmittelgabe vorhanden."));
  }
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
function baueNormalbild(id) {
  const kasten = document.createElement("details");
  const titel = MARKEN[id]?.ort.split(". ")[0] ?? "";
  kasten.append(baueElement("summary", "", "Vergleichsbild: " + titel));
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
    zeichneMarken(bild, svg, MARKEN[id].marken);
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
      const gefunden = liegtDrin(klickInProzent(ereignis, bild), aufgaben[nummer]);
      loese(gefunden, gefunden ? "Richtig." : "Nicht ganz, es ist hier.");
    };
  }

  function loese(gefunden, text) {
    buehne.onclick = null;
    if (gefunden) treffer += 1;
    zeichneMarken(bild, svg, [aufgaben[nummer]]);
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

// Liegt der Punkt in der Ellipse? Kleine Ellipsen bekommen etwas Spielraum.
function liegtDrin(punkt, marke) {
  const rx = Math.max(marke.rx * 1.15, 4), ry = Math.max(marke.ry * 1.15, 4);
  return ((punkt.x - marke.x) / rx) ** 2 + ((punkt.y - marke.y) / ry) ** 2 <= 1;
}
