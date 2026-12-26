// ============================================================
//  beispiel.js  –  ein selbst geschriebener Übungsfall
// ============================================================
//
//  So sieht ein Fall als JavaScript-Objekt aus. Die Titel in „befunde“
//  sind die gleichen wie in anforderungen.js. Was hier fehlt, meldet die
//  Seite als „nichts hinterlegt“.
//
//  Bei Anforderungen mit freier Eingabe steht eine Liste von Tests:
//      { test: "ANA", auch: ["Antinukleäre Antikörper"], text: "ANA: negativ" }

const BEISPIELFALL = {
  titel: "Übungsfall: Landwirt, 54 Jahre",
  vorstellung: `Ein 54-jähriger Landwirt kommt, weil er in vier Monaten 11 kg abgenommen hat. Er hat drei- bis viermal am Tag breiigen, fettig glänzenden Stuhl und abends oft Temperaturen um 38 °C.
Seit etwa sechs Jahren schmerzen wechselnde Gelenke. Der Rheumatologe behandelt ihn deshalb. Trotz einer neuen Therapie vor acht Monaten geht es ihm immer schlechter.`,

  befunde: {
    "Erweiterte Anamnese": `Gelenke: Knie, Sprung- und Handgelenke im Wechsel, jeweils für einige Tage geschwollen, nie bleibend verformt.
Medikamente: Methotrexat 15 mg pro Woche seit drei Jahren, Adalimumab seit acht Monaten, Folsäure.
Kein Blut im Stuhl, keine nächtlichen Krämpfe. Keine Reise außerhalb Europas, kein Kontakt zu Tuberkulose.
Nichtraucher, ein Bier am Wochenende. Die Ehefrau findet ihn vergesslicher als früher.
Familie: Mutter mit Hypertonie, keine Darmkrankheiten.`,
    "Impfstatus": "Tetanus, Diphtherie und Pertussis vor drei Jahren. Influenza jährlich. Pneumokokken vor Beginn des Adalimumab.",
    "Körperliche Untersuchung": `Blasser, magerer Patient, 1,81 m, 62 kg (BMI 18,9). Temperatur 37,9 °C, RR 105/65 mmHg, HF 96/min, SpO2 97 %.
Haut an Gesicht und Händen auffallend dunkel, auch an Stellen ohne Sonne.
Mehrere derbe, verschiebliche Lymphknoten axillär und inguinal bis 2 cm.
Herz: leises Systolikum über der Spitze. Lunge frei.
Bauch weich, leicht gebläht, kein Druckschmerz, Milz nicht tastbar.
Rechtes Knie überwärmt mit kleinem Erguss. Beidseits Unterschenkelödeme.`,
    "GCS": "15",
    "Sinnesorgane – Auge": "Sehschärfe normal, keine Uveitis. Blick nach oben leicht eingeschränkt.",
    "Sinnesorgane – Haut": "Diffuse Hyperpigmentierung, keine Purpura, keine Knoten. Mundschleimhaut nicht pigmentiert.",
    "Ruhe-EKG": "Sinusrhythmus, 96/min, Normaltyp, PQ 170 ms, keine Erregungsrückbildungsstörung.",
    "Liquorpunktion": `Liquor klar. Zellzahl 6/µl (lymphozytär), Protein 520 mg/l, Glukose normal.
Weitere Untersuchungen aus dem Liquor bitte gezielt anfordern (PCR).`,
    "Punktion – Knochenmark": "Zellreiches Mark, reaktiv verändert. Kein Lymphom, keine Granulome.",
    "Punktion - Lymphknoten": "Reaktive Hyperplasie mit vielen schaumigen Makrophagen. Kein Lymphom. Keine verkäsenden Granulome.",
    "Endoskopie": {
      text: `Gastroskopie: Schleimhaut im Duodenum blassgelb, samtig verdickt, mit einzelnen Erosionen. Biopsien entnommen, siehe Bild. Spezialfärbung: Makrophageneinschlüsse PAS-positiv, Ziehl-Neelsen negativ.
Koloskopie mit Einsicht ins terminale Ileum: makroskopisch unauffällig.`,
      bild: "bilder/whipple.jpg",
      quelle: "Bild: Nephron, CC BY-SA 3.0, Wikimedia Commons",
    },
    "Sonstiges": [
      { test: "Fett im Stuhl", auch: ["Stuhlfett", "Steatokrit"], text: "Stuhlfett: 16 g in 24 Stunden (Ref. unter 7)" },
      { test: "Laktose-Atemtest", auch: ["H2-Atemtest", "Atemtest"], text: "H2-Atemtest mit Laktose: grenzwertig" },
      { test: "Gelenkpunktion", auch: ["Kniepunktion", "Gelenkpunktat", "Synovia", "Punktion Knie"], text: "Kniepunktat: 14.000 Leukozyten/µl, überwiegend Neutrophile. Keine Kristalle, Gram-Färbung und Kultur negativ" },
    ],

    "Elektrolyte": "Natrium 134 mmol/l\nKalium 3,2 mmol/l\nKalzium 2,02 mmol/l (korrigiert 2,28)\nMagnesium 0,62 mmol/l\nPhosphat 0,8 mmol/l",
    "Leber": "Bilirubin 0,6 mg/dl\nGOT 28 U/l, GPT 24 U/l\nGamma-GT 35 U/l, AP 98 U/l\nAlbumin 24 g/l (Ref. 35 bis 52)",
    "Niere": "Kreatinin 0,8 mg/dl, Harnstoff 28 mg/dl",
    "Pankreas": "Lipase 32 U/l",
    "Schilddrüse": "TSH 1,8 mU/l",
    "Eisenstoffwechsel": "Eisen 22 µg/dl\nFerritin 390 µg/l\nTransferrinsättigung 9 %",
    "Lipidstoffwechsel": "Gesamtcholesterin 92 mg/dl, Triglyzeride 60 mg/dl",
    "Vitamine": "Vitamin B12 160 ng/l (Ref. über 200)\nFolsäure 5,1 µg/l\n25-OH-Vitamin-D 7 µg/l (Ref. über 20)",
    "Proteine/Elektrophorese": "Albumin erniedrigt, Alpha-2-Fraktion erhöht, kein M-Gradient",
    "Kleines Blutbild": "Hb 9,8 g/dl\nMCV 78 fl\nLeukozyten 11,2 G/l\nThrombozyten 520 G/l",
    "Großes Blutbild/Ausstrich": "Hb 9,8 g/dl, MCV 78 fl\nLeukozyten 11,2 G/l: 82 % Neutrophile, 9 % Lymphozyten, 4 % Monozyten, 5 % Eosinophile\nThrombozyten 520 G/l\nAusstrich: Mikrozyten, keine Blasten",
    "Gerinnung": "Quick 58 %, INR 1,5, aPTT 34 s",
    "Entzündungsparameter": "CRP 6,4 mg/dl (Ref. unter 0,5)\nPCT 0,1 µg/l",
    "BSG": "68 mm nach einer Stunde",
    "Blutkultur": "Drei Paar: kein Wachstum nach 7 Tagen",
    "HLA-Typisierung": "HLA-B27 negativ, HLA-DQ2 und DQ8 negativ",
    "Immunologie": [
      { test: "ANA", auch: ["Antinukleäre Antikörper"], text: "ANA: 1:80 (unspezifisch)" },
      { test: "ANCA", auch: ["c-ANCA", "p-ANCA", "PR3", "MPO"], text: "ANCA: negativ" },
      { test: "Rheumafaktor", auch: ["RF"], text: "Rheumafaktor: negativ" },
      { test: "CCP-Antikörper", auch: ["Anti-CCP", "ACPA", "CCP"], text: "CCP-Antikörper: negativ" },
      { test: "Transglutaminase-Antikörper", auch: ["tTG", "Anti-tTG", "Zöliakie-Antikörper", "Gliadin", "Endomysium"], text: "Transglutaminase-IgA: negativ bei normalem Gesamt-IgA" },
      { test: "Immunglobuline", auch: ["IgG", "IgA", "IgM"], text: "IgG 14,2 g/l, IgA 3,8 g/l, IgM 0,9 g/l: normal" },
      { test: "Komplement", auch: ["C3", "C4"], text: "C3 und C4: normal" },
    ],
    "Hormone": [
      { test: "Cortisol", auch: ["Kortisol", "ACTH", "ACTH-Test"], text: "Cortisol morgens 18 µg/dl, ACTH 22 pg/ml: normal, kein Morbus Addison" },
      { test: "Gastrin", text: "Gastrin: normal" },
    ],
    "HIV1/2, HTLV1/2": "HIV-Test (Antikörper und p24): negativ",
    "Hepatitis-Serologie": "Hepatitis B: geimpft. Hepatitis C: negativ.",
    "Borreliose": "Borrelien-IgG und -IgM negativ",
    "Tuberkulintest/IFGR": "Interferon-Gamma-Test: negativ",
    "PCR": [
      { test: "Tropheryma whipplei", auch: ["Whipple", "T. whipplei", "Tropheryma"], text: "Tropheryma whipplei: positiv im Duodenum und im Liquor" },
      { test: "Tuberkulose", auch: ["Mykobakterien", "TB", "Mycobacterium"], text: "Mykobakterien-PCR aus der Duodenalbiopsie: negativ" },
      { test: "CMV", text: "CMV-PCR: negativ" },
    ],
    "U-Stix": "Unauffällig, kein Protein",
    "Calprotectin": "180 µg/g (Ref. unter 50)",
    "Stuhlkultur": "Keine Salmonellen, Shigellen, Yersinien oder Campylobacter",
    "Clostridium difficile": "Toxin negativ",
    "Wurmeier, Protozoen": "Keine Parasiten in drei Proben, Giardia-Antigen negativ",
    "Hämoccult/iFOBT": "Schwach positiv",

    "Röntgen – Thorax": "Herz und Lunge unauffällig. Keine hilären Lymphknoten.",
    "Röntgen – Hand": "Keine Erosionen, Gelenkspalten normal weit.",
    "Röntgen – Knie": "Kleiner Erguss rechts, keine Erosionen.",
    "CT – Thorax – mit KM": "Einzelne mediastinale Lymphknoten bis 12 mm. Lunge frei.",
    "CT – Abdomen – mit KM": "Dünndarmwand im Duodenum und Jejunum verdickt. Viele vergrößerte mesenteriale Lymphknoten bis 25 mm mit auffällig niedriger Dichte. Leber und Milz unauffällig.",
    "CT – Abdomen – ohne KM": "Vergrößerte mesenteriale Lymphknoten. Darmwand ohne Kontrastmittel nicht sicher beurteilbar.",
    "MRT – Kopf – mit KM": "Einzelne unspezifische Marklagerherde, keine Kontrastmittelaufnahme.",
    "Sono – Abdomen – ohne KM": "Verdickte Dünndarmschlingen, helle mesenteriale Lymphknoten, wenig Aszites.",
    "Sono – Herz – TTE": "Gute Pumpfunktion. Leichte Mitralinsuffizienz, keine Vegetationen.",
    "Ganzkörper-PET": "Mäßige Speicherung in mesenterialen, axillären und inguinalen Lymphknoten sowie im rechten Knie.",
  },

  loesung: "Morbus Whipple",
  auch: ["Whipple", "Whipple-Krankheit", "Tropheryma whipplei", "Intestinale Lipodystrophie", "Infektion mit Tropheryma whipplei"],
  zusatz: ["Infektion mit Tropheryma whipplei mit Beteiligung von Darm, Gelenken, Lymphknoten und Nervensystem"],
  hintergrund: `Der Schlüssel ist der Verlauf: Erst Jahre mit wandernden Gelenkschmerzen, dann Durchfall und Gewichtsverlust. Unter dem TNF-Blocker wurde es schlimmer, weil die Abwehr gegen das Bakterium fehlt.
Sicher wird es durch PAS-positive Makrophagen im Duodenum und die PCR. Ziehl-Neelsen muss negativ sein, sonst denkt man an Mycobacterium avium.
Den Liquor untersucht man immer mit, auch ohne neurologische Zeichen. Hier passen Vergesslichkeit und die eingeschränkte Blickhebung dazu.
Therapie: zwei Wochen Ceftriaxon intravenös, danach etwa ein Jahr Cotrimoxazol. Adalimumab absetzen. Nach Therapiebeginn kann ein Immunrekonstitutionssyndrom mit Fieber auftreten.
Abgrenzen muss man Zöliakie, Morbus Crohn, Lymphom, Tuberkulose und Morbus Addison (dunkle Haut).`,
};
