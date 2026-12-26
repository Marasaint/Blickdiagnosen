// ============================================================
//  mc.js  –  das Punktebrett
// ============================================================

const JAHRE = [1, 2, 3, 4, 5, 6];
const STUFEN = [20, 40, 60, 80, 100];

// Der Joker ist im Contest versteckt, seine Wirkung steht nicht in den Regeln,
// die ich gefunden habe. Hier gilt: richtig zählt doppelt, falsch kostet nichts.
const JOKER_FAKTOR = 2;

// ------------------------------------------------------------ Spielstand
let teams = [];
let amZug = 0;
let felder = [];     // alle Felder des Bretts: { jahr, punkte, frage, joker, weg }
let feld = null;     // das gerade offene Feld
let gesehen = lade("pec-mc-gesehen", []);   // Fragen, die schon dran waren

function starte() {
  teams = neueTeams(Number($("mc-teams").value));
  amZug = 0;
  felder = [];
  for (const jahr of JAHRE) {
    const spalte = [];
    for (const punkte of STUFEN) {
      const passend = mische(FRAGEN.filter(f => f.jahr === jahr && f.punkte === punkte));
      const frage = passend.find(f => !gesehen.includes(f.frage)) ?? passend[0];
      if (frage) spalte.push({ jahr, punkte, frage, joker: false, weg: false });
    }
    // In jeder Spalte wird ein zufälliges Feld zum Joker
    if (spalte.length > 0) mische(spalte)[0].joker = true;
    felder.push(...spalte);
  }
  zeigeBrett();
}

function zeigeBrett() {
  stoppeUhr();
  document.querySelector("[data-kopf]").hidden = false;
  if (felder.every(f => f.weg)) { $("rang").replaceChildren(rangliste(teams)); zeigeAnsicht("ende"); return; }
  zeichneTeams(teams, amZug);
  $("brett").style.gridTemplateColumns = "repeat(" + JAHRE.length + ", minmax(0, 1fr))";
  $("brett").replaceChildren(...JAHRE.map(jahr => neu("div", "kopf", jahr + ". Jahr")));
  for (const punkte of STUFEN) {
    for (const jahr of JAHRE) {
      const f = felder.find(f => f.jahr === jahr && f.punkte === punkte);
      const knopf = neuerKnopf(!f ? "" : f.weg ? f.ergebnis : String(punkte), "", () => oeffne(f));
      knopf.setAttribute("aria-label", jahr + ". Studienjahr, " + punkte + " Punkte" + (f?.weg ? ", schon gespielt" : ""));
      knopf.disabled = !f || f.weg;
      $("brett").append(knopf);
    }
  }
  zeigeAnsicht("brett");
}

function oeffne(f) {
  feld = f;
  gesehen = [...new Set([...gesehen, f.frage.frage])];
  speichere("pec-mc-gesehen", gesehen);
  $("f-feld").textContent = f.jahr + ". Studienjahr, " + f.punkte + " Punkte" + (teams.length > 1 ? ", " + teams[amZug].name : "");
  $("f-joker").hidden = !f.joker;
  $("f-frage").textContent = f.frage.frage;
  $("f-loesung").hidden = true;
  $("f-passen").hidden = false;
  $("f-wahl").replaceChildren(...mische([f.frage.richtig, ...f.frage.falsch]).map((text, i) => {
    const knopf = neuerKnopf("", "", () => werte(text));
    knopf.dataset.antwort = text;
    knopf.append(neu("b", "", "ABCDEFGH"[i]), neu("span", "", text));
    return knopf;
  }));
  zeigeAnsicht("frage");
  starteUhr(Number($("mc-zeit").value), () => werte(null));
}

// antwort ist der angeklickte Text oder null, wenn niemand geantwortet hat
function werte(antwort) {
  stoppeUhr();
  const richtig = antwort === feld.frage.richtig;
  let punkte = 0;
  if (richtig) punkte = feld.punkte * (feld.joker ? JOKER_FAKTOR : 1);
  else if (antwort !== null && !feld.joker) punkte = -feld.punkte / 2;

  teams[amZug].punkte += punkte;
  feld.weg = true;
  feld.ergebnis = punkte > 0 ? "+" + punkte : String(punkte);
  if (teams.length > 1) feld.ergebnis = teams[amZug].name + ": " + feld.ergebnis;

  for (const knopf of $("f-wahl").children) {
    knopf.disabled = true;
    if (knopf.dataset.antwort === feld.frage.richtig) knopf.classList.add("war-richtig");
    else if (knopf.dataset.antwort === antwort) knopf.classList.add("war-falsch");
  }
  $("f-urteil").textContent = richtig ? "Richtig, " + punkte + " Punkte"
    : antwort === null ? "Keine Antwort, 0 Punkte"
    : punkte === 0 ? "Falsch, der Joker rettet dich" : "Falsch, minus " + -punkte + " Punkte";
  $("f-urteil").className = richtig ? "richtig" : "falsch";
  $("f-warum").textContent = feld.frage.warum;
  $("f-quelle").textContent = feld.frage.quelle ? "Quelle: " + feld.frage.quelle : "";
  $("f-passen").hidden = true;
  $("f-loesung").hidden = false;
  amZug = (amZug + 1) % teams.length;
  zeichneTeams(teams, amZug);
  $("f-weiter").focus();
}

// ------------------------------------------------------------ Knöpfe
merkeAuswahl("mc-teams");
merkeAuswahl("mc-zeit");
$("los").addEventListener("click", starte);
$("nochmal").addEventListener("click", starte);
$("f-weiter").addEventListener("click", zeigeBrett);
$("f-passen").addEventListener("click", () => werte(null));

// Tasten A bis E oder 1 bis 5 wählen eine Antwort
document.addEventListener("keydown", e => {
  if (document.querySelector('[data-ansicht="frage"]').hidden || !$("f-loesung").hidden || e.ctrlKey || e.metaKey) return;
  const nummer = "abcdefgh".indexOf(e.key.toLowerCase()) >= 0 ? "abcdefgh".indexOf(e.key.toLowerCase()) : "12345678".indexOf(e.key);
  if (e.key.length === 1 && nummer >= 0) $("f-wahl").children[nummer]?.click();
});
