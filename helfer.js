// ============================================================
//  helfer.js  –  kleine Werkzeuge für Startseite und neue Modi
// ============================================================
//
//  blick.html benutzt diese Datei nicht, dort stehen die gleichen
//  Helfer noch in app.js.

// $("bild") ist kürzer als document.getElementById("bild")
const $ = id => document.getElementById(id);

// Baut ein HTML-Element: neu("p", "leise", "Hallo") ergibt <p class="leise">Hallo</p>
// textContent statt innerHTML: Eingetipptes wird so nie als HTML ausgeführt.
function neu(art, klasse = "", text = "") {
  const element = document.createElement(art);
  if (klasse) element.className = klasse;
  if (text !== "") element.textContent = text;
  return element;
}

// Ein Knopf mit Beschriftung und Aufgabe
function neuerKnopf(text, klasse, aufgabe) {
  const knopf = neu("button", klasse, text);
  knopf.type = "button";
  knopf.addEventListener("click", aufgabe);
  return knopf;
}

// Zeigt genau eine der Ansichten und versteckt die anderen
function zeigeAnsicht(name) {
  for (const ansicht of document.querySelectorAll("[data-ansicht]")) {
    ansicht.hidden = ansicht.dataset.ansicht !== name;
  }
  window.scrollTo(0, 0);
}

// Fisher-Yates: mischt eine Liste gleichmäßig
function mische(liste) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// localStorage merkt sich Texte im Browser, auch nach dem Schließen.
function lade(name, ersatz) {
  try { return JSON.parse(localStorage.getItem(name)) ?? ersatz; }
  catch { return ersatz; }
}
function speichere(name, wert) {
  try { localStorage.setItem(name, JSON.stringify(wert)); } catch { /* privates Fenster */ }
}

// Merkt sich die Auswahl eines <select> bis zum nächsten Besuch
function merkeAuswahl(id) {
  const wert = lade("pec-" + id, null);
  if (wert !== null) $(id).value = wert;
  $(id).addEventListener("change", () => speichere("pec-" + id, $(id).value));
}

// ------------------------------------------------------------ Uhr
// Läuft rückwärts, zeigt Balken und Sekunden und ruft am Ende eine Funktion auf.
let uhrTakt = null;
function starteUhr(sekunden, amEnde) {
  stoppeUhr();
  $("uhr").hidden = sekunden === 0;
  if (sekunden === 0) return;
  const ende = Date.now() + sekunden * 1000;
  const tick = () => {
    const rest = Math.max(0, ende - Date.now());
    $("uhr-balken").style.width = rest / (sekunden * 10) + "%";
    $("uhr-zahl").textContent = Math.ceil(rest / 1000) + " s";
    if (rest === 0) { stoppeUhr(); amEnde(); }
  };
  uhrTakt = setInterval(tick, 200);
  tick();
}
function stoppeUhr() { clearInterval(uhrTakt); }

// ------------------------------------------------------------ Teams
// Ein Team ist { name, punkte }. Bei nur einem Team steht einfach „Punkte“ da.
function neueTeams(anzahl) {
  return Array.from({ length: anzahl }, (_, i) => ({ name: anzahl === 1 ? "Punkte" : "Team " + (i + 1), punkte: 0 }));
}
function zeichneTeams(teams, amZug) {
  $("teams").replaceChildren(...teams.map((team, i) => {
    const feld = neu("span", "team" + (i === amZug && teams.length > 1 ? " dran" : ""));
    feld.append(team.name + " ", neu("b", "", team.punkte.toLocaleString("de-DE")));
    return feld;
  }));
}
// Rangliste für den Schluss, bestes Team zuerst
function rangliste(teams) {
  const liste = neu("ol", "rangliste");
  for (const team of [...teams].sort((a, b) => b.punkte - a.punkte)) {
    const zeile = neu("li");
    zeile.append(neu("span", "", teams.length === 1 ? "Ergebnis" : team.name), neu("b", "", team.punkte.toLocaleString("de-DE") + " Punkte"));
    liste.append(zeile);
  }
  return liste;
}
