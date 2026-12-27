// ============================================================
//  diff.js  –  Differentialdiagnosen: drei Bilder, eine Krankheit
// ============================================================
//
//  Ablauf:  start → bild (dreimal) → bogen → loesung
//
//  Allein tippst du alles ein und vergleichst danach mit der Lösung.
//  In der Gruppe schreibt jedes Team auf Papier, die Seite zeigt Bilder,
//  Uhr und Lösung und zählt die Plätze zusammen.

// So viel gibt es allein höchstens. Zusammen 150, wie für Platz 1 im Contest.
const PUNKTE = { befunde: 30, diagnose: 40, dd: 30, tests: 25, therapie: 25 };
// So viele Haken reichen für die volle Punktzahl. Niemand muss alles nennen.
const GENUG = { dd: 3, tests: 4, therapie: 3 };

// ------------------------------------------------------------ Spielstand
let serie = null;          // die laufende Serie
let bildNummer = 0;        // 0, 1, 2
let texte = ["", "", ""];  // deine Befunde
let teams = [];
let erledigt = lade("pec-serien", {});   // { endokarditis: 120, … }

const allein = () => $("diff-teams").value === "1";
const fallZu = id => FAELLE.find(f => f.id === id);

// ------------------------------------------------------------ Bild oder Labortabelle
function bildVon(f, klickbar) {
  if (f.labor) {
    const tabelle = neu("table", "tabelle");
    for (const zeile of f.labor) {
      const tr = neu("tr");
      tr.append(...zeile.map(zelle => neu("td", "", zelle)));
      tabelle.append(tr);
    }
    return tabelle;
  }
  const bild = neu("img");
  bild.src = "bilder/" + f.id + ".jpg";
  bild.alt = "Bild der Serie";
  if (klickbar) bild.addEventListener("click", () => { $("lupe-bild").src = bild.src; $("lupe").showModal(); });
  return bild;
}

// Drei kleine Bilder nebeneinander, darunter jeweils ein Text
function dreier(ziel, text) {
  ziel.replaceChildren(...serie.bilder.map((id, i) => {
    const f = fallZu(id);
    const figur = neu("figure");
    const platz = neu("div", "platz");
    platz.append(bildVon(f, true));
    figur.append(platz, neu("figcaption", "", text(f, i)));
    return figur;
  }));
}

// ------------------------------------------------------------ Ablauf
function wechsle(name, schritt) {
  stoppeUhr();
  zeigeAnsicht(name);
  document.querySelector("[data-kopf]").hidden = name === "start";
  $("schritt").textContent = schritt;
  $("teams").hidden = allein();
  document.body.classList.toggle("papier", !allein());
  zeichneTeams(teams, -1);
}

function starte(neueSerie) {
  serie = neueSerie;
  bildNummer = 0;
  texte = ["", "", ""];
  if (teams.length !== Number($("diff-teams").value)) teams = neueTeams(Number($("diff-teams").value));
  for (const id of ["b-diagnose", "b-dd", "b-tests", "b-therapie"]) $(id).value = "";
  zeigeBild();
}

function zeigeBild() {
  const f = fallZu(serie.bilder[bildNummer]);
  wechsle("bild", "Bild " + (bildNummer + 1) + " von 3");
  $("buehne").replaceChildren(bildVon(f, true));
  $("bild-tippen").hidden = !allein();
  $("bild-papier").hidden = allein();
  $("bild-text").value = "";
  $("bild-weiter").textContent = bildNummer < 2 ? "Nächstes Bild" : "Zum Bogen";
  document.querySelector(".zeigen .pult").prepend($("uhr"));
  if (allein()) $("bild-text").focus({ preventScroll: true });

  // Die Uhr startet erst, wenn das Bild wirklich zu sehen ist
  const bild = $("buehne").querySelector("img");
  const los = () => starteUhr(Number($("diff-bildzeit").value), bildFertig);
  const nummer = bildNummer;
  if (!bild || bild.complete) los();
  else bild.addEventListener("load", () => { if (nummer === bildNummer) los(); }, { once: true });
}

function bildFertig() {
  texte[bildNummer] = $("bild-text").value.trim();
  bildNummer += 1;
  if (bildNummer < 3) zeigeBild(); else zeigeBogen();
}

function zeigeBogen() {
  wechsle("bogen", "Bogen");
  $("bogen-form").before($("uhr"));
  const bilderZeigen = $("diff-bilder").value === "da";
  $("bogen-bilder").hidden = !bilderZeigen && !allein();
  if (bilderZeigen) dreier($("bogen-bilder"), (f, i) => texte[i] || (allein() ? "Kein Befund notiert" : ""));
  else $("bogen-bilder").replaceChildren(...texte.map((t, i) => {
    const figur = neu("figure");
    figur.append(neu("b", "", "Bild " + (i + 1)), neu("p", "", t || "Kein Befund notiert"));
    return figur;
  }));
  // Auf Papier braucht man keine Eingabefelder, nur die Fragen
  for (const feld of $("bogen-form").querySelectorAll("input, textarea")) feld.hidden = !allein();
  if (allein()) $("b-diagnose").focus({ preventScroll: true });
  starteUhr(Number($("diff-bogenzeit").value), loeseAuf);
}

// ------------------------------------------------------------ Auflösung
// "Echokardiographie | echo, tte" wird zu { text, worte }
function zerlege(eintrag) {
  const [text, worte] = eintrag.split(" | ");
  return { text, worte: (worte ?? text).split(",").map(w => w.trim().toLowerCase()) };
}
// Kurze Kürzel wie „ct“ müssen als ganzes Wort vorkommen, sonst steckt es auch in „Lactat“.
function kommtVor(wort, text) {
  const klein = text.toLowerCase();
  // Lange Wörter: enthalten oder mit Tippfehler, „Echokardiografie“ und „Echokardiographie“
  if (wort.length > 4) return klein.includes(wort) || (wort.length >= 6 && findetStamm(wort, text));
  return (" " + klein.replace(/[^a-z0-9äöüßç]+/g, " ") + " ").includes(" " + wort.replace(/[^a-z0-9äöüßç]+/g, " ") + " ");
}

// Baut einen Abschnitt der Lösung. Allein mit Haken, in der Gruppe nur als Liste.
function abschnitt(name, titel, deinText, eintraege) {
  const kasten = neu("div", "abschnitt");
  const kopf = neu("h3", "", titel);
  if (allein()) {
    const stand = neu("span");
    stand.dataset.stand = name;
    kopf.append(stand);
  }
  kasten.append(kopf);
  if (allein()) kasten.append(neu("p", "eigenes", deinText || "Nichts eingetragen"));

  const liste = neu("ul", "haken" + (allein() ? "" : " nur-lesen"));
  for (const { text, an } of eintraege) {
    const zeile = neu("li");
    if (allein()) {
      const label = neu("label");
      const haken = neu("input");
      haken.type = "checkbox";
      haken.checked = an;
      haken.dataset.teil = name;
      haken.addEventListener("change", zaehle);
      label.append(haken, neu("span", "", text));
      zeile.append(label);
    } else {
      zeile.textContent = text;
    }
    liste.append(zeile);
  }
  kasten.append(liste);
  return kasten;
}

let diagnoseRichtig = false;

function loeseAuf() {
  wechsle("loesung", "Auflösung");
  const diagnose = $("b-diagnose").value.trim();
  diagnoseRichtig = istRichtig(diagnose, { loesung: serie.diagnose, auch: serie.auch, nicht: serie.nicht });

  $("l-urteil").hidden = !allein();
  $("l-urteil").textContent = diagnose === "" ? "Keine Diagnose genannt" : (diagnoseRichtig ? "Richtig: " : "Nicht erkannt: ") + diagnose;
  $("l-urteil").className = diagnoseRichtig ? "richtig" : "falsch";
  if (diagnose !== "" && !diagnoseRichtig) {
    $("l-urteil").append(" ", neuerKnopf("War doch richtig", "knopf", () => {
      diagnoseRichtig = true;
      $("l-urteil").textContent = "Als richtig gewertet: " + diagnose;
      $("l-urteil").className = "richtig";
      zaehle();
    }));
  }
  $("l-diagnose").textContent = serie.diagnose;
  $("l-merke").textContent = serie.merke;
  dreier($("l-bilder"), f => f.loesung);
  $("l-hinweis").textContent = allein()
    ? "Bei den Befunden zählt der Name des Phänomens oder eine kurze fachliche Beschreibung. Erkanntes ist schon angehakt, den Rest hakst du selbst ab. Bei Differentialdiagnosen und Therapie reichen drei Haken für alle Punkte, bei den Tests vier."
    : "";

  const pruefe = (liste, id) => liste.map(zerlege).map(({ text, worte }) => ({ text, an: worte.some(w => kommtVor(w, $(id).value)) }));
  $("l-abschnitte").replaceChildren(
    abschnitt("befunde", "Befunde", texte.map((t, i) => "Bild " + (i + 1) + ": " + (t || "nichts notiert")).join("\n"),
      serie.bilder.map((id, i) => {
        const erkannt = pruefeBefund(id, texte[i]);
        const text = "Bild " + (i + 1) + ": " + (BEFUNDE[id]?.name[0] ?? fallZu(id).loesung) + ". " + fallZu(id).befund.join(". ") + ".";
        return { text: text + (allein() && erkannt ? " (" + erkannt + ")" : ""), an: erkannt !== "" };
      })),
    abschnitt("dd", "Differentialdiagnosen", $("b-dd").value.trim(), pruefe(serie.dd, "b-dd")),
    abschnitt("tests", "Tests", $("b-tests").value.trim(), pruefe(serie.tests, "b-tests")),
    abschnitt("therapie", "Therapie", $("b-therapie").value.trim(), pruefe(serie.therapie, "b-therapie")),
  );
  $("l-paare").replaceChildren(...serie.paare.map(text => neu("li", "", text)));

  zeigeKarte($("l-karte"), karteZuSerie(serie.id));

  // Bildnachweise: Die Lizenzen verlangen Autor und Link
  $("l-quellen").replaceChildren("Bilder: ");
  serie.bilder.forEach((id, i) => {
    const q = QUELLEN[id];
    if (i > 0) $("l-quellen").append("; ");
    if (!q) { $("l-quellen").append("selbst erstellte Labortabelle"); return; }
    const link = neu("a", "", "Wikimedia Commons");
    link.href = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(q.datei);
    link.target = "_blank";
    link.rel = "noopener";
    $("l-quellen").append(q.autor + ", " + q.lizenz + ", ", link, " (zugeschnitten)");
  });

  $("l-plaetze").hidden = allein();
  $("l-rang").replaceChildren();
  if (allein()) zaehle(); else { zeichnePlaetze(); merke(0); }
}

// Zählt die Haken und rechnet Punkte aus
function zaehle() {
  let summe = diagnoseRichtig ? PUNKTE.diagnose : 0;
  for (const name of ["befunde", "dd", "tests", "therapie"]) {
    const kaestchen = [...document.querySelectorAll('[data-teil="' + name + '"]')];
    const an = kaestchen.filter(k => k.checked).length;
    const anteil = Math.min(1, an / (GENUG[name] ?? kaestchen.length));
    const punkte = Math.round(PUNKTE[name] * anteil);
    document.querySelector('[data-stand="' + name + '"]').textContent = punkte + " von " + PUNKTE[name] + " Punkten";
    summe += punkte;
  }
  $("l-rang").replaceChildren(neu("h2", "", summe + " von 150 Punkten"));
  merke(summe);
}
// Speichert das beste Ergebnis dieser Serie
function merke(punkte) {
  erledigt[serie.id] = Math.max(alt, punkte);
  speichere("pec-serien", erledigt);
}
let alt = 0;   // bestes Ergebnis vor diesem Durchgang

// ------------------------------------------------------------ Plätze in der Gruppe
function zeichnePlaetze() {
  $("platz-felder").replaceChildren(...teams.map((team, i) => {
    const label = neu("label", "", team.name);
    const wahl = neu("select");
    wahl.dataset.platz = i;
    wahl.append(new Option("Platz wählen", ""), ...teams.map((_, p) => new Option("Platz " + (p + 1) + ", " + (150 - 25 * p) + " Punkte", 150 - 25 * p)));
    label.append(wahl);
    return label;
  }));
  $("platz-fertig").disabled = false;
}
$("platz-fertig").addEventListener("click", () => {
  for (const wahl of document.querySelectorAll("[data-platz]")) {
    teams[wahl.dataset.platz].punkte += Number(wahl.value);
    wahl.disabled = true;
  }
  $("platz-fertig").disabled = true;   // sonst zählt ein zweiter Klick doppelt
  zeichneTeams(teams, -1);
  $("l-rang").replaceChildren(rangliste(teams));
});

// ------------------------------------------------------------ Startseite des Modus
function zeigeStart() {
  wechsle("start", "");
  // Die Nummern verraten nichts. Erst nach dem Lösen steht die Diagnose da.
  $("serienliste").replaceChildren(...SERIEN.map((s, i) => {
    const zeile = neu("li");
    const fertig = erledigt[s.id] !== undefined;
    const knopf = neuerKnopf(fertig ? s.diagnose : "Serie " + (i + 1), "knopf", () => beginne(s));
    if (erledigt[s.id] > 0) knopf.append(neu("small", "", String(erledigt[s.id])));
    zeile.append(knopf);
    return zeile;
  }));
}
function beginne(s) {
  alt = erledigt[s.id] ?? 0;
  starte(s);
}
// Zuerst Serien, die du noch nicht hattest
function zufaellig() {
  const neue = SERIEN.filter(s => erledigt[s.id] === undefined);
  const auswahl = (neue.length ? neue : SERIEN).filter(s => s !== serie);
  beginne(mische(auswahl)[0] ?? SERIEN[0]);
}

// ------------------------------------------------------------ Knöpfe
for (const id of ["diff-teams", "diff-bildzeit", "diff-bogenzeit", "diff-bilder"]) merkeAuswahl(id);
$("zufall").addEventListener("click", zufaellig);
$("l-weiter").addEventListener("click", zufaellig);
$("l-liste").addEventListener("click", zeigeStart);
$("bild-weiter").addEventListener("click", bildFertig);
$("bogen-form").addEventListener("submit", e => { e.preventDefault(); loeseAuf(); });
$("lupe").addEventListener("click", () => $("lupe").close());
zeigeStart();
