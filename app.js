// ============================================================
//  app.js  –  der Ablauf des Spiels
// ============================================================
//
//  Idee: Die App ist immer in genau einer PHASE.
//
//     start ─▶ bild ─(Buzzer)─▶ antwort ─(Enter)─▶ loesung ─▶ bild …
//                ▲                 │                   └────▶ ende
//                └─ falsch, zwei Teams: das andere Team darf ─┘
//
//  So etwas heißt Zustandsautomat. Jede Funktion wie buzzern() oder
//  antworten() prüft zuerst die Phase, ändert den Zustand und ruft dann
//  zeichne() auf. zeichne() ist die einzige Stelle, die entscheidet,
//  was sichtbar ist.


// ------------------------------------------------------------ Regeln
// ÜBUNG 1: Ändere die Punkte und beobachte, was passiert.
const PUNKTE_RICHTIG = 30;    // wie beim Münchner Pettenkofer-Contest
const PUNKTE_FALSCH = -15;


// ------------------------------------------------------------ Zustand
let phase = "start";
let runde = [];          // die Fälle dieser Runde, gemischt
let index = 0;           // bei welchem Fall sind wir?
let punkte = [0, 0];     // Team 1 und Team 2, solo zählt nur das erste
let werBuzzert = 0;      // 0 oder 1
let gesperrt = [];       // Teams, die bei diesem Bild schon falsch lagen
let versuche = [];       // Antworten zum aktuellen Bild: { team, text, richtig, zeit }
let verlauf = [];        // Ergebnis jedes Bildes, für die Auswertung
let rueckblick = false;  // true, wenn man am Ende einen Fall noch einmal ansieht

let blitzUhr = null;     // Timer: Bild nach x Millisekunden ausblenden
let antwortUhr = null;   // Timer: Antwortzeit
let bildVersteckt = false;
let bildStand = "da";    // "laedt", "da" oder "fehlt"
let vorrat = [];         // schon geladene nächste Bilder

let sichtbarSeit = null; // Stoppuhr: Zeitpunkt, zu dem das Bild erschienen ist
let buzzerZeit = null;   // Millisekunden vom Erscheinen bis zum Buzzern


// ------------------------------------------------------------ Kleine Helfer
// $("bild") ist kürzer als document.getElementById("bild")
const $ = id => document.getElementById(id);

const fall = () => runde[index];
const teamModus = () => $("modus").value === "teams";
const bildAdresse = f => f.bild || "bilder/" + f.id + ".jpg";

// 1840 Millisekunden werden zu "1,84 s"
function alsSekunden(ms) {
  return (ms / 1000).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " s";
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


// ------------------------------------------------------------ Gedächtnis
// localStorage merkt sich Texte im Browser, auch nach dem Schließen.
// JSON.stringify macht aus einem Objekt Text, JSON.parse wieder ein Objekt.
// try/catch, weil localStorage gesperrt sein kann (privates Fenster).
function lade(name, ersatz) {
  try { return JSON.parse(localStorage.getItem(name)) ?? ersatz; }
  catch { return ersatz; }
}
function speichere(name, wert) {
  try { localStorage.setItem(name, JSON.stringify(wert)); } catch { /* dann eben nicht */ }
}

// statistik["melanom"] = { gesehen: 3, richtig: 2, zuletzt: true }
let statistik = lade("pec-statistik", {});


// ------------------------------------------------------------ Runde zusammenstellen
// Kleinere Zahl kommt früher dran: erst neue Fälle, dann falsch beantwortete, dann bekannte.
function prioritaet(f) {
  const s = statistik[f.id];
  if (!s) return 0;
  if (!s.zuletzt) return 1;
  return 1 + s.richtig;
}

function gewaehlteFaecher() {
  return Array.from(document.querySelectorAll("#faecher input:checked"), feld => feld.value);
}

function starteRunde(faelle) {
  const nurErklaerte = $("nur-erklaerte").checked;
  const auswahl = faelle ?? [...FAELLE, ...EIGENE].filter(f =>
    gewaehlteFaecher().includes(f.fach) && (!nurErklaerte || MARKEN[f.id]));
  if (auswahl.length === 0) {
    $("bilanz").textContent = nurErklaerte
      ? "In diesen Fächern gibt es noch keine erklärten Bilder. Wähle zum Beispiel Radiologie dazu."
      : "Wähle mindestens ein Fach aus.";
    return;
  }
  const anzahl = Number($("anzahl").value);
  // Erst mischen, dann nach Priorität sortieren: sort() lässt Gleiche in ihrer Reihenfolge.
  const sortiert = mische(auswahl).sort((a, b) => prioritaet(a) - prioritaet(b));
  runde = mische(sortiert.slice(0, anzahl));

  index = 0;
  punkte = [0, 0];
  verlauf = [];
  rueckblick = false;
  zeigeBild();
}


// ------------------------------------------------------------ Phase „bild“
function zeigeBild() {
  phase = "bild";
  gesperrt = [];
  versuche = [];
  fuelleBuehne(fall());
  // Die nächsten drei Bilder schon laden, dann erscheinen sie ohne Wartezeit.
  vorrat = runde.slice(index + 1, index + 4).filter(f => !f.labor).map(f => {
    const bild = new Image();
    bild.src = bildAdresse(f);
    return bild;
  });
  gibFrei();
}

// Bild zeigen und Buzzer scharf stellen
function gibFrei() {
  phase = "bild";
  bildVersteckt = false;
  zeichne();

  clearTimeout(blitzUhr);
  sichtbarSeit = null;
  const dauer = Number($("sichtbar").value);

  // Läuft, sobald das Bild wirklich da ist: Stoppuhr an, im Blitzmodus auch der Ausblend-Timer
  const los = () => {
    sichtbarSeit = performance.now();
    if (dauer > 0) {
      blitzUhr = setTimeout(() => {
        if (phase === "bild") { bildVersteckt = true; zeichne(); }
      }, dauer);
    }
  };
  const f = fall();
  if (bildStand === "da") los();
  else $("bild").addEventListener("load", () => { if (fall() === f && phase === "bild") los(); }, { once: true });
}

function fuelleBuehne(f) {
  schalteErklaerung(false);      // Marken des vorigen Bildes weg
  $("bild").hidden = Boolean(f.labor);
  $("labor").hidden = !f.labor;
  if (f.labor) {
    bildStand = "da";
    const kopf = "<tr><th>Parameter</th><th>Wert</th><th>Referenz</th><th></th></tr>";
    $("labor").innerHTML = kopf + f.labor.map(zeile =>
      "<tr>" + zeile.map(zelle => "<td>" + zelle.replaceAll("<", "&lt;") + "</td>").join("") + "</tr>").join("");
  } else {
    bildStand = "laedt";           // wird bei „load“ oder „error“ umgestellt, siehe Ereignisse
    $("bild").src = bildAdresse(f);
  }
}

function buzzern(team) {
  if (phase !== "bild" || gesperrt.includes(team)) return;
  phase = "antwort";
  // Stoppuhr ablesen: jetzt minus Startzeitpunkt. null heißt, das Bild war noch nicht geladen.
  buzzerZeit = sichtbarSeit === null ? null : performance.now() - sichtbarSeit;
  werBuzzert = team;
  clearTimeout(blitzUhr);
  bildVersteckt = true;            // Bild sofort weg, wie im Contest
  zeichne();
  piep();
  $("eingabe").value = "";
  $("eingabe").focus();
  starteAntwortUhr();
}


// ------------------------------------------------------------ Phase „antwort“
function starteAntwortUhr() {
  clearInterval(antwortUhr);
  const sekunden = Number($("antwortzeit").value);
  $("uhr").hidden = sekunden === 0;
  if (sekunden === 0) return;

  const ende = Date.now() + sekunden * 1000;
  $("uhr-balken").style.width = "100%";
  antwortUhr = setInterval(() => {
    const rest = ende - Date.now();
    $("uhr-balken").style.width = Math.max(0, rest / (sekunden * 10)) + "%";
    if (rest <= 0) antworten();    // Zeit um: was dasteht, zählt
  }, 100);
}

function antworten() {
  if (phase !== "antwort") return;
  clearInterval(antwortUhr);

  const text = $("eingabe").value.trim();
  const richtig = istRichtig(text, fall());
  versuche.push({ team: werBuzzert, text, richtig, zeit: buzzerZeit });
  punkte[werBuzzert] += richtig ? PUNKTE_RICHTIG : PUNKTE_FALSCH;

  if (!richtig && teamModus()) {
    gesperrt.push(werBuzzert);
    if (gesperrt.length < 2) { gibFrei(); return; }   // das andere Team darf noch
  }
  loeseAuf();
}


// ------------------------------------------------------------ Phase „loesung“
function loeseAuf() {
  if (phase === "start" || phase === "loesung") return;
  clearTimeout(blitzUhr);
  clearInterval(antwortUhr);
  phase = "loesung";
  bildVersteckt = false;
  verlauf[index] = { fall: fall(), versuche };
  merkeStatistik();
  fuelleLoesung(fall(), versuche);
  zeichne();
  window.scrollTo(0, 0);
  $("weiter").focus({ preventScroll: true });
}

function fuelleLoesung(f, v) {
  const treffer = v.find(x => x.richtig);
  const letzter = v[v.length - 1];
  const wer = x => teamModus() ? "Team " + (x.team + 1) + ": " : "";
  const eingabe = x => x.text ? "„" + x.text + "“" : "keine Antwort";

  // textContent statt innerHTML: Eingetipptes wird so nie als HTML ausgeführt.
  if (treffer) $("urteil").textContent = wer(treffer) + "Richtig, +" + PUNKTE_RICHTIG + " Punkte. Antwort: " + eingabe(treffer);
  else if (letzter) $("urteil").textContent = "Leider falsch. " + v.map(x => wer(x) + eingabe(x)).join(", ");
  else $("urteil").textContent = "Aufgelöst ohne Antwort, 0 Punkte";
  const gestoppt = v.filter(x => x.zeit !== null);
  $("reaktion").hidden = gestoppt.length === 0;
  $("reaktion").textContent = "Gebuzzert nach " + gestoppt.map(x => alsSekunden(x.zeit) + (teamModus() ? " (Team " + (x.team + 1) + ")" : "")).join(", ");
  $("urteil").className = treffer ? "richtig" : letzter ? "falsch" : "";

  $("loesung").textContent = f.loesung;
  $("befund").replaceChildren(...f.befund.map(text => {
    const punkt = document.createElement("li");
    punkt.textContent = text;
    return punkt;
  }));
  if (f.befund.length === 0) $("befund").innerHTML = "<li>Zu diesem eigenen Bild gibt es noch keine Beschreibung.</li>";
  $("merke").textContent = f.merke;
  $("merke").hidden = !f.merke;

  // Marken auf dem Bild, wenn marken.js das Bild kennt
  // Anfangs zu: erst selbst schauen, dann „Bild erklären“ drücken.
  schalteErklaerung(false);
  $("erklaer-knopf").hidden = !MARKEN[f.id];

  // Kriterien und Therapie, wenn krankheiten.js eine Karte dazu hat
  zeigeKarte($("karte"), karteZuFall(f.id));

  // Weiterführende Informationen, anfangs zugeklappt
  $("mehr").hidden = true;
  $("mehr-knopf").setAttribute("aria-expanded", "false");
  $("mehr-text").textContent = f.mehr;
  $("dd").textContent = f.dd || "–";

  // Leitlinie: nur, wenn in leitlinien.js etwas zu diesem Fall steht
  const leitlinie = LEITLINIEN[f.id];
  $("leitlinie").hidden = !leitlinie;
  if (leitlinie) {
    const herkunft = LEITLINIEN_QUELLEN[leitlinie.quelle];
    $("leitlinie-punkte").replaceChildren(...leitlinie.punkte.map(text => {
      const punkt = document.createElement("li");
      punkt.textContent = text;
      return punkt;
    }));
    $("leitlinie-link").textContent = herkunft.name;
    $("leitlinie-link").href = herkunft.link;
    $("leitlinie-stand").textContent = ", Stand: " + herkunft.stand;
  }
  const suchwort = encodeURIComponent(f.auch[0] || f.loesung);
  $("links").innerHTML = [
    ["Wikipedia", "https://de.wikipedia.org/w/index.php?search=" + suchwort],
    ["DocCheck Flexikon", "https://flexikon.doccheck.com/de/Spezial:Suche?search=" + suchwort],
    ["AMBOSS", "https://next.amboss.com/de/search?q=" + suchwort],
    ["PubMed", "https://pubmed.ncbi.nlm.nih.gov/?term=" + suchwort],
  ].map(([name, adresse]) => `<a href="${adresse}" target="_blank" rel="noopener">${name}</a>`).join("");

  // Knopf, falls die automatische Prüfung danebenliegt
  $("umwerten").hidden = !letzter || rueckblick;
  $("umwerten").textContent = treffer ? "Doch falsch" : "Als richtig werten";

  const q = QUELLEN[f.id];
  if (q) {
    $("quelle").textContent = "Bild: " + q.autor + ", " + q.lizenz + ", ";
    const link = document.createElement("a");
    link.href = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(q.datei.replaceAll(" ", "_"));
    link.target = "_blank"; link.rel = "noopener";
    link.textContent = "Wikimedia Commons";
    $("quelle").append(link, ", zugeschnitten");
  } else {
    $("quelle").textContent = f.labor ? "Selbst erstellte Laborkonstellation" : f.befundHinweis || "";
  }
}

// „Bild erklären“ auf- und zuklappen
function schalteErklaerung(offen) {
  if (offen) zeigeErklaerung(fall().id, $("bild"), $("overlay"), $("erklaerung"));
  else schliesseErklaerung($("bild"), $("overlay"), $("erklaerung"));
  $("spielfeld").classList.toggle("erklaert", offen);
  $("erklaer-knopf").setAttribute("aria-expanded", String(offen));
  $("erklaer-knopf").textContent = offen ? "Erklärung schließen" : fall().labor ? "Werte erklären" : "Bild erklären";
}

function merkeStatistik() {
  const id = fall().id;
  const s = statistik[id] ?? { gesehen: 0, richtig: 0, zuletzt: false };
  s.zuletzt = versuche.some(x => x.richtig);
  s.gesehen += 1;
  s.richtig += s.zuletzt ? 1 : 0;
  statistik[id] = s;
  speichere("pec-statistik", statistik);
}

// Die Jury hat das letzte Wort: Bewertung des letzten Versuchs umdrehen
function werteUm() {
  const letzter = versuche[versuche.length - 1];
  if (phase !== "loesung" || !letzter || rueckblick) return;
  letzter.richtig = !letzter.richtig;
  const unterschied = PUNKTE_RICHTIG - PUNKTE_FALSCH;
  punkte[letzter.team] += letzter.richtig ? unterschied : -unterschied;

  const s = statistik[fall().id];
  s.zuletzt = letzter.richtig;
  s.richtig += letzter.richtig ? 1 : -1;
  speichere("pec-statistik", statistik);

  fuelleLoesung(fall(), versuche);
  zeichne();
}

function weiter() {
  if (phase !== "loesung") return;
  if (rueckblick) { zeigeEnde(); return; }
    index += 1;
  if (index < verlauf.length) zeigeGeloesten();   // neu: war schon dran
  else if (index < runde.length) zeigeBild();
  else zeigeEnde();
}

// Zurück geht nur, wenn es ein voriges Bild gibt und gerade niemand antwortet
function darfZurueck() {
  if (index === 0 || rueckblick) return false;
  return phase === "loesung" || (phase === "bild" && versuche.length === 0);
}

function zurueck() {
  if (!darfZurueck()) return;
  index -= 1;
  zeigeGeloesten();
}

// Zeigt die Auflösung eines Bildes, das schon dran war
function zeigeGeloesten() {
  clearTimeout(blitzUhr);
  phase = "loesung";
  bildVersteckt = false;
  versuche = verlauf[index].versuche;
  fuelleBuehne(fall());
  fuelleLoesung(fall(), versuche);
  zeichne();
}



// ------------------------------------------------------------ Phase „ende“
const warRichtig = eintrag => eintrag.versuche.some(x => x.richtig);

function zeigeEnde() {
  phase = "ende";
  rueckblick = false;
  clearTimeout(blitzUhr);
  clearInterval(antwortUhr);
  const treffer = verlauf.filter(warRichtig).length;

  if (teamModus()) {
    $("ende-titel").textContent =
      punkte[0] === punkte[1] ? "Unentschieden" : "Team " + (punkte[0] > punkte[1] ? 1 : 2) + " gewinnt";
    $("ende-text").textContent = punkte[0] + " zu " + punkte[1] + " Punkte, " + treffer + " von " + verlauf.length + " Diagnosen gelöst.";
  } else {
    $("ende-titel").textContent = punkte[0] + " Punkte";
    $("ende-text").textContent = treffer + " von " + verlauf.length + " Diagnosen richtig.";
  }
  $("ende-zeit").textContent = zeitBilanz();
  $("fehler-runde").hidden = treffer === verlauf.length;

  $("ergebnisliste").replaceChildren(...verlauf.map((eintrag, i) => {
    const zeile = document.createElement("li");
    const knopf = document.createElement("button");
    const ok = warRichtig(eintrag);
    const vorschau = document.createElement(eintrag.fall.labor ? "span" : "img");
    if (eintrag.fall.labor) { vorschau.className = "platz"; vorschau.textContent = "Labor"; }
    else { vorschau.src = bildAdresse(eintrag.fall); vorschau.alt = ""; }
    const name = document.createElement("span");
    name.textContent = eintrag.fall.loesung;
    const urteil = document.createElement("span");
    urteil.className = ok ? "richtig" : "falsch";
    urteil.textContent = ok ? "Richtig" : eintrag.versuche.length ? "Falsch" : "Offen";
    const letzter = eintrag.versuche[eintrag.versuche.length - 1];
    if (letzter && letzter.zeit !== null) {
      const zeit = document.createElement("small");
      zeit.textContent = alsSekunden(letzter.zeit);
      urteil.append(zeit);
    }
    knopf.append(vorschau, name, urteil);
    knopf.addEventListener("click", () => sieheNochmal(i));
    zeile.append(knopf);
    return zeile;
  }));
  zeichne();
  window.scrollTo(0, 0);
}

// "Im Schnitt nach 2,10 s gebuzzert, am schnellsten bei Vitiligo (0,84 s)."
function zeitBilanz() {
  // flatMap macht aus der Liste der Bilder eine einzige Liste aller Versuche
  const alle = verlauf.flatMap(e => e.versuche.map(x => ({ ...x, name: e.fall.loesung }))).filter(x => x.zeit !== null);
  if (alle.length === 0) return "";
  const schnitt = liste => alsSekunden(liste.reduce((summe, x) => summe + x.zeit, 0) / liste.length);
  const teams = [0, 1].map(t => alle.filter(x => x.team === t));

  const anfang = teamModus()
    ? "Im Schnitt gebuzzert: " + teams.map((liste, t) => "Team " + (t + 1) + " " + (liste.length ? "nach " + schnitt(liste) : "gar nicht")).join(", ") + "."
    : "Im Schnitt nach " + schnitt(alle) + " gebuzzert.";
  const richtige = alle.filter(x => x.richtig).sort((a, b) => a.zeit - b.zeit);
  return anfang + (richtige.length ? " Schnellste richtige Antwort: " + richtige[0].name + " (" + alsSekunden(richtige[0].zeit) + ")." : "");
}

function sieheNochmal(i) {
  rueckblick = true;
  phase = "loesung";
  index = i;
  bildVersteckt = false;
  fuelleBuehne(verlauf[i].fall);
  fuelleLoesung(verlauf[i].fall, verlauf[i].versuche);
  zeichne();
  window.scrollTo(0, 0);
}

function zurStartseite() {
  clearTimeout(blitzUhr);
  clearInterval(antwortUhr);
  phase = "start";
  zeichneFaecher();
  zeichneBilanz();
  zeichne();
}


// ------------------------------------------------------------ Zeichnen
// Übersetzt den Zustand in Sichtbarkeit. Nirgends sonst wird das entschieden.
function zeichne() {
  $("ansicht-start").hidden = phase !== "start";
  $("ansicht-ende").hidden = phase !== "ende";
  $("ansicht-spiel").hidden = phase === "start" || phase === "ende";

  $("pult-buzzer").hidden = phase !== "bild";
  $("pult-antwort").hidden = phase !== "antwort";
  $("pult-loesung").hidden = phase !== "loesung";
  $("spielfeld").classList.toggle("loesung", phase === "loesung");

  // Solange ein Bild noch lädt, zeigt der Browser das alte. Deshalb verdecken wir es.
  $("vorhang").hidden = !bildVersteckt && bildStand === "da";
  $("vorhang").classList.toggle("laedt", !bildVersteckt && bildStand === "laedt");
  $("vorhang").textContent = phase === "antwort" ? "Bild verdeckt"
    : bildVersteckt ? "Zeit vorbei. Buzzern?"
    : bildStand === "laedt" ? "Bild lädt …" : "Dieses Bild lässt sich nicht laden.";
  $("zurueck").hidden = !darfZurueck();
  $("fortschritt").textContent = "Bild " + (index + 1) + " von " + runde.length;
  $("punkte").textContent = teamModus()
    ? "Team 1: " + punkte[0] + " · Team 2: " + punkte[1]
    : punkte[0] + " Punkte";

  $("buzzer-1").textContent = teamModus() ? "Team 1" : "Buzzer";
  $("buzzer-2").hidden = !teamModus();
  $("buzzer-1").disabled = gesperrt.includes(0);
  $("buzzer-2").disabled = gesperrt.includes(1);
  $("buzzer-hinweis").textContent = teamModus()
    ? (gesperrt.length ? "Falsch! Team " + (2 - gesperrt[0]) + " darf noch." : "Tasten: A für Team 1, L für Team 2")
    : "Oder die Leertaste drücken";
  $("eingabe-titel").textContent = teamModus() ? "Team " + (werBuzzert + 1) + ", eure Diagnose" : "Deine Diagnose";
  $("weiter").textContent = rueckblick ? "Zurück zur Auswertung" : index + 1 < runde.length ? "Weiter" : "Zur Auswertung";
}

function zeichneFaecher() {
  // Fächer, die es beim letzten Besuch noch nicht gab, sind automatisch angehakt.
  const vorher = lade("pec-faecher", null);
  const bekannt = lade("pec-faecher-bekannt", []);
  const alle = [...FAELLE, ...EIGENE];
  const faecher = [...new Set(alle.map(f => f.fach))];
  $("faecher").innerHTML = faecher.map(name => {
    const zahl = alle.filter(f => f.fach === name).length;
    const text = name.replaceAll("&", "&amp;");   // & hat in HTML eine Sonderrolle
    const an = !vorher || vorher.includes(name) || !bekannt.includes(name) || name === "Eigene Bilder";
    return `<label><input type="checkbox" value="${text}" ${an ? "checked" : ""}><span>${text} ${zahl}</span></label>`;
  }).join("");
}

function zeichneBilanz() {
  const gesehen = FAELLE.filter(f => statistik[f.id]);
  const gekonnt = gesehen.filter(f => statistik[f.id].zuletzt);
  $("bilanz").textContent = gesehen.length === 0
    ? FAELLE.length + " Fälle mit Erklärung. Neue und falsch beantwortete kommen zuerst dran."
    : gesehen.length + " von " + FAELLE.length + " Fällen gesehen, " + gekonnt.length + " zuletzt richtig.";
}

// Kurzer Ton beim Buzzern, direkt im Browser erzeugt
let tonStudio = null;
function piep() {
  try {
    tonStudio = tonStudio ?? new AudioContext();
    const ton = tonStudio.createOscillator();
    const lautstaerke = tonStudio.createGain();
    ton.type = "square";
    ton.frequency.value = 220 + werBuzzert * 110;
    lautstaerke.gain.setValueAtTime(0.08, tonStudio.currentTime);
    lautstaerke.gain.exponentialRampToValueAtTime(0.0001, tonStudio.currentTime + 0.3);
    ton.connect(lautstaerke).connect(tonStudio.destination);
    ton.start();
    ton.stop(tonStudio.currentTime + 0.3);
  } catch { /* ohne Ton geht es auch */ }
}


// ------------------------------------------------------------ Ereignisse
// addEventListener("click", f) heißt: Rufe f auf, wenn jemand klickt.
$("start-knopf").addEventListener("click", () => starteRunde());
$("buzzer-1").addEventListener("click", () => buzzern(0));
$("buzzer-2").addEventListener("click", () => buzzern(1));
$("aufgeben").addEventListener("click", loeseAuf);
$("pult-antwort").addEventListener("submit", ereignis => {
  ereignis.preventDefault();       // sonst lädt der Browser die Seite neu
  antworten();
});
$("weiter").addEventListener("click", weiter);
$("zurueck").addEventListener("click", zurueck);
$("umwerten").addEventListener("click", werteUm);
$("erklaer-knopf").addEventListener("click", () => schalteErklaerung($("erklaerung").hidden));
$("mehr-knopf").addEventListener("click", () => {
  $("mehr").hidden = !$("mehr").hidden;
  $("mehr-knopf").setAttribute("aria-expanded", String(!$("mehr").hidden));
});
$("abbrechen").addEventListener("click", () => {
  if (verlauf.length > 0 && !rueckblick) zeigeEnde();
  else if (rueckblick) zeigeEnde();
  else zurStartseite();
});
$("neue-runde").addEventListener("click", () => starteRunde());
$("fehler-runde").addEventListener("click", () => starteRunde(verlauf.filter(e => !warRichtig(e)).map(e => e.fall)));
$("zur-startseite").addEventListener("click", zurStartseite);

// Tastatur. ÜBUNG 4: Lass die Taste I die weiterführenden Informationen öffnen.
document.addEventListener("keydown", ereignis => {
  if (ereignis.repeat || ereignis.metaKey || ereignis.ctrlKey || ereignis.altKey) return;
  const taste = ereignis.key.toLowerCase();
    if (taste === "arrowleft") zurueck();

  if (phase === "bild") {
    if (teamModus()) {
      if (taste === "a") { ereignis.preventDefault(); buzzern(0); }
      if (taste === "l") { ereignis.preventDefault(); buzzern(1); }
    } else if (taste === " ") {
      ereignis.preventDefault();   // sonst scrollt die Seite oder das Leerzeichen landet im Textfeld
      buzzern(0);
    }
  } else if (phase === "loesung" && taste === "arrowright") {
    weiter();
  }
});

$("bild").addEventListener("load", () => { bildStand = "da"; zeichne(); });
$("bild").addEventListener("error", () => { bildStand = "fehlt"; zeichne(); });

// Einstellungen merken
$("nur-erklaerte").checked = lade("pec-nur-erklaerte", false);
$("nur-erklaerte").addEventListener("change", () => speichere("pec-nur-erklaerte", $("nur-erklaerte").checked));
$("nur-erklaerte-text").textContent = "Nur Bilder mit Erklärung " + FAELLE.filter(f => MARKEN[f.id]).length;
for (const id of ["modus", "anzahl", "sichtbar", "antwortzeit"]) {
  const wert = lade("pec-" + id, null);
  if (wert !== null) $(id).value = wert;
  $(id).addEventListener("change", () => speichere("pec-" + id, $(id).value));
}
function merkeFaecher() {
  speichere("pec-faecher", gewaehlteFaecher());
  speichere("pec-faecher-bekannt", [...new Set([...FAELLE, ...EIGENE].map(f => f.fach))]);
}
// Alle Häkchen auf einmal setzen (an = true) oder entfernen (an = false)
function setzeAlleFaecher(an) {
  for (const feld of document.querySelectorAll("#faecher input")) feld.checked = an;
  merkeFaecher();
}
$("faecher").addEventListener("change", merkeFaecher);
$("alle-an").addEventListener("click", () => setzeAlleFaecher(true));
$("alle-aus").addEventListener("click", () => setzeAlleFaecher(false));
$("einstellungen").addEventListener("submit", ereignis => ereignis.preventDefault());

// Eigene Bilder
function eigeneGeladen(anzahl) {
  $("eigene-info").textContent = anzahl === 0 ? "Keine Bilder gefunden." : anzahl + " eigene Bilder geladen.";
  zeichneFaecher();
}
$("dateien").addEventListener("change", ereignis => eigeneGeladen(ladeDateien(ereignis.target.files)));
$("nextcloud-knopf").hidden = location.hostname !== NEXTCLOUD_HOST;
$("nextcloud-knopf").addEventListener("click", async () => {
  $("eigene-info").textContent = "Lade …";
  try { eigeneGeladen(await ladeNextcloud()); }
  catch (fehler) { $("eigene-info").textContent = "Das hat nicht geklappt: " + fehler.message; }
});


// ------------------------------------------------------------ Los geht's
$("mosaik").innerHTML = ["kaposi-sarkom", "trypanosomen", "pterygium", "wpw", "vitiligo", "bambusstab", "schweinebandwurm", "retinitis-pigmentosa"]
  .map(id => `<img src="bilder/${id}.jpg" alt="">`).join("");
zeichneFaecher();
zeichneBilanz();
zeichne();
