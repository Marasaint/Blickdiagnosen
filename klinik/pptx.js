// ============================================================
//  pptx.js  –  liest eine Fall-PPT direkt im Browser
// ============================================================
//
//  Eine .pptx-Datei ist ein ZIP-Archiv voller XML-Dateien. Benenne eine
//  Kopie in .zip um und öffne sie, dann siehst du es selbst:
//      ppt/presentation.xml        Reihenfolge der Folien
//      ppt/slides/slide7.xml       Text einer Folie
//      ppt/slides/_rels/…          welches Bild zu welcher Folie gehört
//      ppt/media/…                 die Bilder
//
//  Die Datei wird nirgends hochgeladen. Alles passiert in diesem Tab.

// "Punktion - Niere (30 Pkt.)" wird zu "punktionniere".
// So findet ein Titel seine Folie auch bei anderen Strichen und Leerzeichen.
function schluessel(titel) {
  return titel
    .replace(/\(\s*\d[\d\s-]*(Pkt\.?)?\s*\)/g, "")
    .replace(/\(was\?\)/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]/g, "");
}

// ------------------------------------------------------------ ZIP
// Am Ende eines ZIP steht ein Inhaltsverzeichnis. Das lesen wir zuerst.
async function leseZip(datei) {
  const puffer = await datei.arrayBuffer();
  const sicht = new DataView(puffer);
  let ende = puffer.byteLength - 22;
  while (ende >= 0 && sicht.getUint32(ende, true) !== 0x06054b50) ende -= 1;
  if (ende < 0) throw new Error("Das ist keine PowerPoint-Datei im Format .pptx.");

  const eintraege = new Map();
  let ort = sicht.getUint32(ende + 16, true);
  for (let i = sicht.getUint16(ende + 10, true); i > 0; i--) {
    const namenLaenge = sicht.getUint16(ort + 28, true);
    const name = new TextDecoder().decode(new Uint8Array(puffer, ort + 46, namenLaenge));
    eintraege.set(name, {
      gepackt: sicht.getUint16(ort + 10, true) === 8,
      laenge: sicht.getUint32(ort + 20, true),
      start: sicht.getUint32(ort + 42, true),
    });
    ort += 46 + namenLaenge + sicht.getUint16(ort + 30, true) + sicht.getUint16(ort + 32, true);
  }

  // Gibt den Inhalt einer Datei im Archiv als Blob zurück
  async function hole(name) {
    const e = eintraege.get(name);
    if (!e) return null;
    const anfang = e.start + 30 + sicht.getUint16(e.start + 26, true) + sicht.getUint16(e.start + 28, true);
    const roh = new Blob([new Uint8Array(puffer, anfang, e.laenge)]);
    if (!e.gepackt) return roh;
    return new Response(roh.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob();
  }
  const holeXml = async name => {
    const blob = await hole(name);
    return blob && new DOMParser().parseFromString(await blob.text(), "application/xml");
  };
  return { hole, holeXml };
}

// ------------------------------------------------------------ Folien
const alle = (knoten, name) => Array.from(knoten.getElementsByTagNameNS("*", name));

// Die _rels-Datei übersetzt "rId3" in einen Dateinamen
async function leseVerweise(zip, name) {
  const xml = await zip.holeXml(name);
  return new Map(xml ? alle(xml, "Relationship").map(r => [r.getAttribute("Id"), r.getAttribute("Target")]) : []);
}

// Ein Absatz wird zu { text, ebene, fett }
function leseAbsatz(p) {
  let text = "";
  for (const teil of alle(p, "*")) {
    if (teil.localName === "t") text += teil.textContent;
    if (teil.localName === "br") text += "\n";
  }
  const laeufe = alle(p, "r");
  return {
    text: text.replace(/[ \t\u00a0]+/g, " ").trim(),
    ebene: Number(alle(p, "pPr")[0]?.getAttribute("lvl") ?? 0),
    fett: laeufe.length > 0 && laeufe.every(r => alle(r, "rPr")[0]?.getAttribute("b") === "1"),
  };
}

// Eine Folie wird zu { titel, teile }. Teile sind Absätze oder { bild }.
async function leseFolie(zip, name) {
  const xml = await zip.holeXml(name);
  const verweise = await leseVerweise(zip, name.replace("slides/", "slides/_rels/") + ".rels");
  let titel = "";
  const teile = [];

  for (const form of alle(xml, "*").filter(k => k.localName === "sp" || k.localName === "pic" || k.localName === "tbl")) {
    if (form.localName === "pic") {
      const blip = alle(form, "blip")[0];
      const nummer = blip && Array.from(blip.attributes).find(a => a.localName === "embed")?.value;
      const ziel = verweise.get(nummer);
      const blob = ziel && await zip.hole("ppt/" + ziel.replace("../", ""));
      if (blob) {
        const art = /\.png$/i.test(ziel) ? "image/png" : /\.gif$/i.test(ziel) ? "image/gif" : "image/jpeg";
        teile.push({ bild: URL.createObjectURL(new Blob([blob], { type: art })) });
      }
    } else if (form.localName === "tbl") {
      for (const zeile of alle(form, "tr")) {
        teile.push({ text: alle(zeile, "tc").map(z => alle(z, "p").map(p => leseAbsatz(p).text).join(" ")).join(" | "), ebene: 0 });
      }
    } else {
      const absaetze = alle(form, "p").map(leseAbsatz);
      const platz = alle(form, "ph")[0]?.getAttribute("type");
      const ganz = absaetze.map(a => a.text).join(" ");
      if (platz === "title" || platz === "ctrTitle") titel = ganz.replace(/\s+/g, " ").trim();
      else if (!/zur LÖSUNG/i.test(ganz)) teile.push(...absaetze);   // Navigation der Vorlage überspringen
    }
  }
  // Leere Absätze am Anfang und Ende weg
  while (teile.length && teile[0].text === "") teile.shift();
  while (teile.length && teile.at(-1).text === "") teile.pop();
  return { titel, teile };
}

// ------------------------------------------------------------ Fall
// Macht aus der PPT ein Fall-Objekt im gleichen Format wie beispiel.js
async function leseFallPpt(datei) {
  const zip = await leseZip(datei);
  const inhalt = await zip.holeXml("ppt/presentation.xml");
  if (!inhalt) throw new Error("In der Datei stecken keine Folien.");
  const verweise = await leseVerweise(zip, "ppt/_rels/presentation.xml.rels");
  // Jede Folie hat ein id="256" und ein r:id="rId3". Wir brauchen das mit dem r davor.
  const namen = alle(inhalt, "sldId")
    .map(s => Array.from(s.attributes).find(a => a.localName === "id" && a.prefix)?.value)
    .filter(nummer => verweise.has(nummer))
    .map(nummer => "ppt/" + verweise.get(nummer));

  const befunde = new Map();
  const titelliste = [];
  for (const name of namen) {
    const folie = await leseFolie(zip, name);
    titelliste.push(folie.titel);
    if (folie.titel) befunde.set(schluessel(folie.titel), folie.teile);
  }
  const loesung = (befunde.get("lösung") ?? []).filter(t => t.text).map(t => t.text);
  if (!befunde.has("anamnesefallbeschreibung") || !befunde.has("lösung")) {
    throw new Error("Es fehlt die Folie „Anamnese/Fallbeschreibung“ oder „Lösung“. Beruht die PPT auf der Fall-Vorlage?");
  }
  if (loesung.length === 0) throw new Error("Die Folie „Lösung“ ist noch leer.");
  return {
    titel: titelliste.find(t => t) ?? datei.name,
    vorstellung: befunde.get("anamnesefallbeschreibung"),
    befunde,
    loesung: loesung[0],
    zusatz: loesung.slice(1),
    auch: loesung.map(t => t.replace(/\([^)]*\)/g, " ")),
    teilweise: loesung.flatMap(kurzformen),
    hintergrund: befunde.get("hintergrundinfos") ?? [],
  };
}

// Lösungen in den PPTs sind oft ganze Sätze. Für die automatische Prüfung
// zerlegen wir sie: "Subakute Alveolitis (EAA) mit Exazerbation" ergibt
// "Subakute Alveolitis" und "EAA". Ein solcher Treffer zählt nur als
// „passt teilweise“, denn ein Teil der Lösung kann fehlen.
function kurzformen(text) {
  const inKlammern = Array.from(text.matchAll(/\(([^)]+)\)/g), m => m[1]);
  const stuecke = text.replace(/\([^)]*\)/g, " ")
    .split(/\s(?:mit|bei|durch|und|infolge|im Rahmen|with|due to|caused by|and|in)\s|[,;/.]/i);
  return [...stuecke, ...inKlammern].map(t => t.trim()).filter(t => t.length > 2);
}
