// ============================================================
//  klinik.js  –  Klinische Fälle: anfordern, bezahlen, lösen
// ============================================================
//
//  Woher kommt was?
//    klinik/anforderungen.js   Liste aller Anforderungen mit Punkten
//    klinik/beispiel.js        ein Übungsfall
//    klinik/pptx.js            macht aus einer PPT einen Fall
//    klinik/loesung.js         findet die Hauptdiagnose in der Lösung
//    pruefung.js               vergleicht Wörter und verzeiht Tippfehler

const PUNKTE_DIAGNOSE = 250;
const PUNKTE_FEHLER = -125;

// ------------------------------------------------------------ Spielstand
let fall = null;       // der geladene Fall
let teams = [];        // [{ name, punkte }]
let amZug = 0;         // Nummer des Teams, das gerade dran ist
let akte = [];         // alles, was schon aufgedeckt wurde
let offen = 0;         // welcher Eintrag der Akte ist groß zu sehen
let frueher = [];      // alte Spielstände für „zurücknehmen“
let bereich = "Allgemein";
let laeuft = false;

// ------------------------------------------------------------ Freie Eingabe
// Verschiedene Namen für denselben Test. Du kannst hier Zeilen ergänzen.
const SYNONYME = [
  ["ANA", "antinukleäre Antikörper", "HEp-2"],
  ["ANCA", "c-ANCA", "p-ANCA", "PR3", "Proteinase 3", "MPO", "Myeloperoxidase"],
  ["dsDNA", "Doppelstrang-DNA", "Anti-dsDNA", "DNS-Antikörper"],
  ["ENA", "Sm", "RNP", "SS-A", "SS-B", "Ro", "La", "Scl-70", "Jo-1", "Zentromer"],
  ["GBM", "Basalmembran", "Anti-GBM", "Goodpasture"],
  ["Rheumafaktor", "RF"],
  ["CCP", "ACPA", "Anti-CCP", "citrullinierte"],
  ["Komplement", "C3", "C4", "CH50"],
  ["Immunglobuline", "IgG", "IgA", "IgM"],
  ["IgE", "Gesamt-IgE"],
  ["Transglutaminase", "tTG", "Endomysium", "Gliadin", "Zöliakie"],
  ["AMA", "antimitochondriale", "Mitochondrien"],
  ["SMA", "glatte Muskulatur", "ASMA"],
  ["Antiphospholipid", "Cardiolipin", "Kardiolipin", "Lupusantikoagulans", "beta-2-Glykoprotein"],
  ["Acetylcholinrezeptor", "AChR", "ACh-Rezeptor", "Myasthenie"],
  ["Kryoglobuline", "Kälteagglutinine"],
  ["Coombs", "Coombs-Test"],
  ["Präzipitine", "präzipitierende Antikörper"],
  ["Cortisol", "Kortisol", "ACTH"],
  ["Katecholamine", "Metanephrine", "Adrenalin", "Noradrenalin"],
  ["Parathormon", "PTH"], ["Prolaktin", "PRL"], ["Wachstumshormon", "GH", "STH", "IGF-1"],
  ["Renin", "Aldosteron"], ["LH", "FSH"], ["Östrogen", "Östradiol", "Estradiol"],
  ["Beta-HCG", "HCG", "Schwangerschaft"], ["5-HIES", "Serotonin"],
  ["Alkohol", "Ethanol"], ["Paracetamol", "Acetaminophen"], ["Salicylat", "ASS", "Aspirin"],
  ["Opiate", "Opioide", "Heroin", "Morphin"], ["Amphetamin", "Amphetamine", "Speed"], ["Kokain", "Cocain"],
  ["Blei", "Pb"], ["Arsen", "As"], ["Quecksilber", "Hg"], ["CO-Hb", "Kohlenmonoxid", "Carboxyhämoglobin"],
  ["Tuberkulose", "TB", "Tbc", "Mykobakterien", "Mycobacterium tuberculosis"],
  ["CMV", "Zytomegalie", "Cytomegalie"], ["EBV", "Epstein-Barr"], ["HSV", "Herpes simplex"], ["VZV", "Varizella", "Zoster"],
];

// Zu ungenau: Hier fragt die Seite nach, statt Punkte zu nehmen.
const UNGENAU = ["antikörper", "autoantikörper", "immunologie", "drogen", "gifte", "toxine", "toxikologie", "hormone", "hormon", "pcr", "erreger", "bakterien", "viren", "virus", "abstrich", "sonstiges", "alles", "alle", "labor"];

const woerter = text => text.toLowerCase().split(/[^a-z0-9äöüß]+/).filter(Boolean);
const glatt = text => woerter(text).join("");

// Meint „suche“ das Gleiche wie „name“? Kurze Kürzel müssen als ganzes Wort
// vorkommen, sonst fände „AMA“ auch „Gamma“.
function passt(suche, name) {
  const s = glatt(suche);
  const n = glatt(name);
  if (!s || !n) return false;
  if (s === n || woerter(name).includes(s)) return true;
  if (s.length >= 5 && n.includes(s)) return true;
  if (n.length >= 5 && s.includes(n)) return true;
  return n.length >= 3 && woerter(suche).includes(n);
}

// Alle Schreibweisen, die zur Eingabe gehören
function varianten(anfrage) {
  const gruppen = SYNONYME.filter(gruppe => gruppe.some(wort => passt(anfrage, wort)));
  return [anfrage, ...gruppen.flat()];
}

// Zerlegt eine PPT-Folie in einzelne Tests: aus „ANA: negativ · RF: negativ“ werden zwei.
function testsAusFolie(teile) {
  return teile.filter(t => t.text)
    .flatMap(t => t.text.replace(/nur auf gezielte anforderung\s*(\([^)]*\))?\s*:?/gi, "").split(/\s[·•]\s|\n/))
    .map(text => text.trim()).filter(Boolean)
    .map(text => ({ test: text.split(":")[0], text }));
}

const istNormal = text => /^(normalbefund|o\.?\s?b\.?|unauffällig|normal|negativ)[.!]?$/i.test(text.trim());

// Sucht die Antwort auf eine freie Anfrage. Ergebnis: { text, gefunden }
function beantworte(anfrage, befund) {
  const tests = befund?.tests ?? testsAusFolie(befund ?? []);
  if (tests.length > 0 && tests.every(t => istNormal(t.text))) return { text: anfrage + ": Normalbefund", gefunden: true };

  const genau = tests.filter(t => [t.test, ...(t.auch ?? [])].some(name => passt(anfrage, name)));
  const suche = varianten(anfrage);
  const treffer = genau.length > 0 ? genau
    : tests.filter(t => [t.test, ...(t.auch ?? [])].some(name => suche.some(s => passt(s, name))));
  if (treffer.length > 0) return { text: treffer.map(t => t.text).join("\n"), gefunden: true };

  // „Alle übrigen: negativ“ gilt für alles, was nicht extra dasteht
  const rest = tests.find(t => /^(alle|übrige|sonst|restliche|weitere|andere)/i.test(t.text));
  if (rest) return { text: anfrage + ": " + rest.text, gefunden: true };
  return { text: anfrage + ": kein auffälliger Befund hinterlegt", gefunden: false };
}

// ------------------------------------------------------------ Fall vorbereiten
// Beispielfall und PPT kommen in verschiedener Form an. Danach sehen beide gleich
// aus: Ein Befund ist eine Liste von Teilen, ein Teil ist ein Absatz oder ein Bild.
function alsTeile(wert) {
  if (typeof wert === "string") return wert.split("\n").map(text => ({ text, ebene: 0 }));
  if (Array.isArray(wert)) return wert[0]?.test ? { tests: wert } : wert;
  return [...alsTeile(wert.text), { bild: wert.bild, quelle: wert.quelle }];
}
function bereiteVor(roh) {
  const befunde = roh.befunde instanceof Map ? roh.befunde
    : new Map(Object.entries(roh.befunde).map(([titel, wert]) => [schluessel(titel), alsTeile(wert)]));
  return { ...roh, befunde, vorstellung: alsTeile(roh.vorstellung), hintergrund: alsTeile(roh.hintergrund) };
}
const istLeer = befund => !befund || (!befund.tests && !befund.some(t => t.text || t.bild));

function starte(roh) {
  fall = bereiteVor(roh);
  teams = neueTeams(Number($("klinik-teams").value));
  amZug = 0;
  frueher = [];
  akte = [{ titel: "Fallbeschreibung", teile: fall.vorstellung, info: fall.titel }];
  offen = 0;
  laeuft = true;
  zeigeAnsicht("fall");
  zeichneKatalog();
  zeichneAkte();
}

// ------------------------------------------------------------ Züge
// Vor jedem Zug merken wir uns den Stand. „Zurücknehmen“ holt ihn wieder.
function merkeStand() {
  frueher.push({ punkte: teams.map(t => t.punkte), amZug, laenge: akte.length });
}
function nimmZurueck() {
  const stand = frueher.pop();
  if (!stand) return;
  teams.forEach((team, i) => { team.punkte = stand.punkte[i]; });
  amZug = stand.amZug;
  akte.length = stand.laenge;
  offen = akte.length - 1;
  zeichneKatalog();
  zeichneAkte();
}
const naechstesTeam = () => { amZug = (amZug + 1) % teams.length; };

function trageEin(titel, teile, kosten, zusatz = {}) {
  merkeStand();
  teams[amZug].punkte -= kosten;
  const wer = teams.length > 1 ? teams[amZug].name + ", " : "";
  akte.push({ titel, teile, info: wer + kosten + " Punkte", ...zusatz });
  offen = akte.length - 1;
  naechstesTeam();
  zeichneKatalog();
  zeichneAkte();
}

function fordereAn([titel, kosten, art]) {
  const schon = akte.findIndex(a => a.titel === titel);
  if (art?.frei) { oeffneFrage(titel, kosten, art); return; }
  if (schon >= 0) { offen = schon; zeichneAkte(); return; }   // schon bezahlt: nur zeigen
  const befund = fall.befunde.get(schluessel(titel));
  trageEin(titel, istLeer(befund) ? [{ text: "Kein auffälliger Befund hinterlegt." }] : befund, kosten);
}

// ------------------------------------------------------------ Fenster: freie Eingabe
let frage = null;
function oeffneFrage(titel, kosten, art) {
  frage = { titel, kosten };
  $("frage-titel").textContent = titel;
  $("frage-text").value = "";
  $("frage-hinweis").textContent = "";
  $("frage-wahl").hidden = !art.wahl;
  $("frage-punkte").replaceChildren(...(art.wahl ?? []).map(p => new Option(p + " Punkte", p, p === kosten, p === kosten)));
  $("frage-fenster").showModal();
  $("frage-text").focus();
}
$("frage-form").addEventListener("submit", e => {
  e.preventDefault();
  const anfragen = $("frage-text").value.split(/[,;]| und /).map(t => t.trim()).filter(Boolean);
  const ungenau = anfragen.find(a => UNGENAU.includes(a.toLowerCase()));
  if (anfragen.length === 0) { $("frage-hinweis").textContent = "Bitte einen Test eingeben."; return; }
  if (ungenau) { $("frage-hinweis").textContent = "„" + ungenau + "“ ist zu allgemein. Was genau sucht ihr?"; return; }

  const befund = fall.befunde.get(schluessel(frage.titel));
  const antworten = anfragen.map(a => beantworte(a, befund));
  const kosten = ($("frage-wahl").hidden ? frage.kosten : Number($("frage-punkte").value)) * anfragen.length;
  $("frage-fenster").close();
  trageEin(frage.titel + ": " + anfragen.join(", "), antworten.map(a => ({ text: a.text })), kosten, {
    // Nur bei einer PPT kann mehr auf der Folie stehen, als die Suche gefunden hat
    ganzeFolie: befund && !befund.tests && !istLeer(befund) ? befund : null,
    unsicher: antworten.some(a => !a.gefunden),
  });
});

// ------------------------------------------------------------ Fenster: Diagnose
$("diagnose").addEventListener("click", () => {
  const zuletzt = akte.length > 1 ? (amZug + teams.length - 1) % teams.length : amZug;
  $("diagnose-team").replaceChildren(...teams.map((t, i) => new Option(t.name, i, i === zuletzt, i === zuletzt)));
  $("diagnose-wer").hidden = teams.length === 1;
  $("diagnose-form").hidden = false;
  $("diagnose-unklar").hidden = true;
  $("diagnose-text").value = "";
  $("diagnose-fenster").showModal();
  $("diagnose-text").focus();
});
$("diagnose-form").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("diagnose-text").value.trim();
  if (!text) return;
  const nummer = Number($("diagnose-team").value);
  if (istHauptdiagnose(text, fall)) {
    teams[nummer].punkte += PUNKTE_DIAGNOSE;
    beende((teams.length > 1 ? teams[nummer].name + " hat es: " : "Richtig: ") + text, "richtig");
    return;
  }
  $("unklar-titel").textContent = "„" + text + "“";
  const teil = fall.teilweise && istRichtig(text, { loesung: "", auch: fall.teilweise });
  $("unklar-text").textContent = teil
    ? "Das kommt in der Lösung vor. Ob es reicht, entscheidet ihr: Deckt die Lösung auf und wertet selbst."
    : "Die Seite erkennt das nicht als richtige Lösung. Bei anderer Schreibweise kann sie sich irren.";
  $("diagnose-form").hidden = true;
  $("diagnose-unklar").hidden = false;
});
$("unklar-falsch").addEventListener("click", () => {
  const team = teams[Number($("diagnose-team").value)];
  merkeStand();
  team.punkte += PUNKTE_FEHLER;
  akte.push({
    titel: "Falsch: " + $("diagnose-text").value.trim(),
    teile: [{ text: "Diese Diagnose war nicht richtig. Es geht weiter." }],
    info: (teams.length > 1 ? team.name + ", " : "") + "minus 125 Punkte",
  });
  offen = akte.length - 1;
  $("diagnose-fenster").close();
  zeichneAkte();
});
$("unklar-aufdecken").addEventListener("click", () => {
  const team = teams[Number($("diagnose-team").value)];
  const text = $("diagnose-text").value.trim();
  beende("Genannt wurde: " + text, "");
  const werte = (punkte, urteil, klasse) => {
    team.punkte += punkte;
    $("ende-werten").replaceChildren();
    zeigeUrteil(urteil + text, klasse);
    $("ende-rang").replaceChildren(rangliste(teams));
  };
  $("ende-werten").replaceChildren(
    neuerKnopf("War richtig, 250 Punkte", "knopf haupt", () => werte(PUNKTE_DIAGNOSE, "Als richtig gewertet: ", "richtig")),
    neuerKnopf("War falsch, minus 125", "knopf", () => werte(PUNKTE_FEHLER, "Falsch: ", "falsch")),
  );
});
$("aufgeben").addEventListener("click", () => beende("Ohne Diagnose aufgelöst", ""));

// ------------------------------------------------------------ Auflösung
function zeigeUrteil(text, klasse) {
  $("ende-urteil").textContent = text;
  $("ende-urteil").className = klasse;
}
function beende(urteil, klasse) {
  $("diagnose-fenster").close();
  laeuft = false;
  zeigeUrteil(urteil, klasse);
  $("ende-loesung").textContent = fall.loesung;
  $("ende-zusatz").replaceChildren(...(fall.zusatz ?? []).map(t => neu("p", "", t)));
  $("ende-werten").replaceChildren();
  $("ende-rang").replaceChildren(rangliste(teams));
  zeichneTeile($("ende-hintergrund"), istLeer(fall.hintergrund) ? [{ text: "Kein Hintergrund hinterlegt." }] : fall.hintergrund);

  // Welche hinterlegten Befunde hat niemand angefordert?
  const gesehen = [], verpasst = [];
  for (const [titel] of ANFORDERUNGEN.flatMap(g => g.eintraege)) {
    const befund = fall.befunde.get(schluessel(titel));
    if (istLeer(befund)) continue;
    const teile = befund.tests ? befund.tests.map(t => ({ text: t.text })) : befund;
    if (teile.every(t => t.text !== undefined && (t.text === "" || istNormal(t.text)))) continue;
    const liste = akte.some(a => a.titel === titel || a.titel.startsWith(titel + ": ")) ? gesehen : verpasst;
    liste.push(neuerKnopf(titel, "", () => {
      $("nachlese-titel").textContent = titel;
      zeichneTeile($("nachlese"), teile);
      $("nachlese-titel").scrollIntoView({ block: "start", behavior: "smooth" });
    }));
  }
  $("ende-gesehen").replaceChildren(...(gesehen.length ? gesehen : [neu("span", "leise", "Nichts")]));
  $("ende-offen").replaceChildren(...(verpasst.length ? verpasst : [neu("span", "leise", "Nichts")]));
  $("nachlese-titel").textContent = "";
  $("nachlese").replaceChildren();
  zeigeAnsicht("ende");
}

// ------------------------------------------------------------ Zeichnen
function zeichneTeile(ziel, teile) {
  ziel.replaceChildren();
  for (const teil of teile) {
    if (teil.bild) {
      const bild = neu("img");
      bild.src = teil.bild;
      bild.alt = "Bild zum Befund, Klick vergrößert";
      bild.addEventListener("click", () => { $("lupe-bild").src = teil.bild; $("lupe").showModal(); });
      ziel.append(bild);
      if (teil.quelle) ziel.append(neu("p", "leise", teil.quelle));
    } else if (teil.text) {
      const absatz = neu("p", teil.ebene ? "ebene-" + Math.min(2, teil.ebene) : "", teil.text);
      if (teil.fett) absatz.style.fontWeight = 600;
      ziel.append(absatz);
    }
  }
}

function zeichneAkte() {
  zeichneTeams(teams, amZug);
  const eintrag = akte[offen];
  $("befund-titel").textContent = eintrag.titel;
  $("befund-info").textContent = eintrag.info;
  zeichneTeile($("befund-text"), eintrag.teile);
  if (eintrag.ganzeFolie) {
    if (eintrag.unsicher) $("befund-text").append(neu("p", "leise", "Die Seite hat dazu nichts gefunden. Die Moderation kann auf der Folie nachsehen."));
    $("befund-text").append(neuerKnopf("Ganze Folie zeigen", "knopf", () => zeichneTeile($("befund-text"), eintrag.ganzeFolie)));
  }
  $("verlauf").replaceChildren(...akte.map((a, i) => {
    const knopf = neuerKnopf(a.titel, "", () => { offen = i; zeichneAkte(); });
    if (i === offen) knopf.setAttribute("aria-current", "true");
    return knopf;
  }));
  $("rueckgaengig").disabled = frueher.length === 0;
  $("passen").hidden = teams.length === 1;
  document.querySelector(".akte").scrollTop = 0;
  if (window.innerWidth <= 800) $("befund-titel").scrollIntoView({ block: "start" });
}

function zeichneKatalog() {
  $("reiter").replaceChildren(...["Allgemein", "Labor", "Radiologie"].map(name => {
    const knopf = neuerKnopf(name, "", () => { bereich = name; $("suche").value = ""; zeichneKatalog(); $("katalog").scrollTop = 0; });
    knopf.setAttribute("role", "tab");
    knopf.setAttribute("aria-selected", name === bereich && !$("suche").value);
    return knopf;
  }));

  // Mit Suchwort durchsuchen wir alle drei Bereiche
  const suche = glatt($("suche").value);
  const liste = [];
  for (const gruppe of ANFORDERUNGEN) {
    if (!suche && gruppe.bereich !== bereich) continue;
    const eintraege = gruppe.eintraege.filter(([titel]) => !suche || glatt(gruppe.gruppe + titel).includes(suche));
    if (eintraege.length === 0) continue;
    liste.push(neu("h3", "", gruppe.gruppe));
    for (const eintrag of eintraege) {
      const [titel, kosten, art] = eintrag;
      const schon = !art?.frei && akte.some(a => a.titel === titel);
      const teile = titel.split(/ [–-] /);
      const knopf = neuerKnopf("", schon ? "schon" : "", () => fordereAn(eintrag));
      knopf.append(
        neu("span", "", (teile.length > 1 ? teile.slice(1) : teile).join(", ") + (art?.frei ? ": was?" : "")),
        neu("span", "", schon ? "liegt vor" : art?.wahl ? art.wahl[0] + " bis " + art.wahl.at(-1) : kosten),
      );
      liste.push(knopf);
    }
  }
  $("katalog").replaceChildren(...(liste.length ? liste : [neu("p", "leise", "Nichts gefunden. Nimm sonst „Sonstiges“ unter Allgemein.")]));
}

// ------------------------------------------------------------ Knöpfe
merkeAuswahl("klinik-teams");
$("beispiel").addEventListener("click", () => starte(BEISPIELFALL));
$("ppt").addEventListener("change", async () => {
  const datei = $("ppt").files[0];
  if (!datei) return;
  $("meldung").textContent = "Lese " + datei.name;
  try {
    starte(await leseFallPpt(datei));
    $("meldung").textContent = "";
  } catch (fehler) {
    console.error(fehler);
    $("meldung").textContent = "Das hat nicht geklappt. " + fehler.message;
  }
  $("ppt").value = "";
});
$("suche").addEventListener("input", zeichneKatalog);
$("passen").addEventListener("click", () => { merkeStand(); naechstesTeam(); zeichneAkte(); });
$("rueckgaengig").addEventListener("click", nimmZurueck);
$("lupe").addEventListener("click", () => $("lupe").close());
for (const knopf of document.querySelectorAll("[data-schliessen]")) {
  knopf.addEventListener("click", () => knopf.closest("dialog").close());
}
// Nachfragen, bevor ein laufender Fall durch Neuladen verloren geht
window.addEventListener("beforeunload", e => { if (laeuft) e.preventDefault(); });
