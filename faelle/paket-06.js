// ============================================================
//  faelle/paket-06.js  –  weitere Blickdiagnosen
// ============================================================
//
//  Schwerpunkt: Dermatologie, Hämatologie, Neuroradiologie und Mikrobiologie.
//  Gleicher Aufbau wie in faelle.js.

FAELLE.push(

  // ---------------------------------------------------------- Dermatologie
  {
    id: "fibrom", fach: "Dermatologie", loesung: "Weiches Fibrom (Stielwarze)",
    auch: ["Weiches Fibrom", "Fibroma pendulans", "Fibrom", "Stielwarze", "Fibroma molle", "Akrochordon", "Hautanhängsel"],
    befund: ["Zwei gestielte, weiche Knoten", "Dunkle, gefurchte Oberfläche, Umgebung reizlos"],
    merke: "Harmlos. Viele Fibrome zusammen mit Acanthosis nigricans sprechen für Insulinresistenz.",
    dd: "Papillomatöser Nävus, seborrhoische Keratose, Neurofibrom",
    mehr: "Weiche Fibrome sitzen gern an Hals, Achseln, Lidern und Leisten. Ihre Zahl steigt mit Alter, Übergewicht und in der Schwangerschaft. Dreht sich der Stiel, wird das Knötchen schwarz und schmerzt. Behandeln muss man nur bei Reizung oder auf Wunsch, meist mit Schere oder Elektrokauter. Im Gesicht zusammen mit vielen Fibrofollikulomen an das Birt-Hogg-Dubé-Syndrom denken: Lungenzysten und Nierentumoren."
  },
  {
    id: "pleva", fach: "Dermatologie", loesung: "Pityriasis lichenoides et varioliformis acuta",
    auch: ["Pityriasis lichenoides et varioliformis acuta", "PLEVA", "Pityriasis lichenoides", "Mucha-Habermann", "Morbus Mucha-Habermann"],
    befund: ["Viele kleine rote Papeln an einer Extremität", "Verschiedene Stadien nebeneinander, teils mit Kruste"],
    merke: "Bunt wie Windpocken, aber über Wochen bis Monate und ohne Schleimhautbefall.",
    dd: "Varizellen, Insektenstiche, lymphomatoide Papulose, sekundäre Syphilis",
    mehr: "Betroffen sind vor allem Kinder und junge Erwachsene. Die Papeln werden hämorrhagisch und nekrotisch und heilen mit kleinen Narben, die wie Pockennarben aussehen. Die chronische Form (Pityriasis lichenoides chronica) zeigt schuppende, bräunliche Papeln. Behandelt wird mit Erythromycin oder Doxycyclin und mit UVB. Sehr selten ist eine fiebrige, ulzerierende Form mit Organbeteiligung."
  },
  {
    id: "lichen-simplex", fach: "Dermatologie", loesung: "Lichen simplex chronicus (Neurodermitis circumscripta)",
    auch: ["Lichen simplex chronicus", "Lichen simplex", "Lichen Vidal", "Neurodermitis circumscripta"],
    nicht: ["planus", "ruber", "sclerosus"],
    befund: ["Verdickte Haut am Handrücken", "Vergröberte Hautfelderung, scharf umschriebener Herd"],
    merke: "Kratzen verursacht den Herd, nicht umgekehrt: Juck-Kratz-Kreislauf.",
    dd: "Psoriasis, Lichen ruber, Tinea, atopisches Ekzem",
    mehr: "Durch ständiges Reiben verdickt die Haut, das nennt man Lichenifikation. Typische Stellen sind Nacken, Unterschenkel, Knöchel und Genitalbereich, also dort, wo die Hand gut hinkommt. Man behandelt mit starken Steroiden unter Abdeckung, Pflege und Hilfe gegen das Kratzen. Bei langem Juckreiz ohne Hautbefund nach Leber, Niere, Schilddrüse, Eisenmangel und Lymphom suchen."
  },
  {
    id: "follikulitis", fach: "Dermatologie", loesung: "Follikulitis",
    auch: ["Follikulitis", "Haarbalgentzündung", "Folliculitis", "Eitrige Follikulitis"],
    nicht: ["pseudo"],
    befund: ["Einzelne Pustel mit gelblicher Mitte", "Schmaler roter Hof, liegt an einem Haarfollikel"],
    merke: "Follikulitis, Furunkel, Karbunkel: Haarbalg, tiefer Abszess, mehrere verschmolzene Furunkel.",
    dd: "Akne, Insektenstich, Furunkel, eosinophile Follikulitis",
    mehr: "Haupterreger ist Staphylococcus aureus. Nach dem Whirlpool steckt oft Pseudomonas aeruginosa dahinter (Beginn nach ein bis zwei Tagen, unter der Badekleidung), unter Immunsuppression Malassezia. Oberflächliche Formen heilen mit Antiseptika. Furunkel an Oberlippe und Nase nicht ausdrücken, denn über die V. angularis droht eine Thrombose des Sinus cavernosus. Bei häufigen Rückfällen Nasenabstrich und Diabetes prüfen."
  },
  {
    id: "kontaktekzem", fach: "Dermatologie", loesung: "Kontaktekzem (hier irritativ oder allergisch)",
    auch: ["Kontaktekzem", "Kontaktdermatitis", "Allergisches Kontaktekzem", "Irritatives Kontaktekzem", "Handekzem"],
    befund: ["Gerötete, geschwollene Stelle an der Handfläche", "Kleine Bläschen, Grenze passt zum Kontakt"],
    merke: "Allergisch: Typ IV, T-Zellen, nach 24 bis 72 Stunden, streut. Irritativ: sofort möglich, bleibt am Ort.",
    dd: "Dyshidrose, Tinea manuum, Verbrennung, Psoriasis",
    mehr: "Häufigstes Allergen ist Nickel, dazu Duftstoffe, Konservierungsmittel wie Methylisothiazolinon, Haarfarbe (PPD) und Gummi. Im Bild geht es um Kontakt mit feuchtem Zement: Er ätzt durch seine Lauge und enthielt früher viel Chromat. Sicher wird es mit dem Epikutantest. Entscheidend ist, den Auslöser zu meiden, dazu kurz ein Steroid. Schwere Handekzeme im Beruf muss man der Berufsgenossenschaft melden."
  },
  {
    id: "epikutantest", fach: "Dermatologie", loesung: "Epikutantest",
    auch: ["Epikutantest", "Patch-Test", "Epikutantestung", "Läppchentest", "Patchtest", "Allergietest"],
    nicht: ["Prick"],
    befund: ["Rücken mit vielen kleinen Pflasterkammern in Reihen", "Markierungen mit Stift"],
    merke: "Epikutantest für Typ IV (Kontaktallergie), Pricktest für Typ I (Heuschnupfen, Nahrung).",
    dd: "Pricktest am Unterarm, Schröpfen, EKG-Elektroden",
    mehr: "Die Allergene bleiben ein bis zwei Tage auf dem Rücken. Abgelesen wird beim Entfernen und nach 72 Stunden, manche Stoffe reagieren erst nach einer Woche. Eine Zunahme (Crescendo) mit Papeln und Bläschen spricht für eine Allergie, eine Abnahme für Reizung. Vorher keine Steroide auf dem Testfeld, möglichst kein Prednisolon über etwa 10 mg und keine starke Sonne. Antihistaminika stören hier nicht."
  },
  {
    id: "morbus-darier", fach: "Dermatologie", loesung: "Morbus Darier (Dyskeratosis follicularis)",
    auch: ["Morbus Darier", "Darier", "Dyskeratosis follicularis", "Darier-Krankheit"],
    befund: ["Dicht stehende, bräunliche, krustige Papeln", "Fettig-raue Oberfläche in einem Hautareal mit viel Talg"],
    merke: "Gen ATP2A2 (Calciumpumpe), autosomal-dominant. Nicht verwechseln mit dem Darier-Zeichen bei Mastozytose.",
    dd: "Seborrhoisches Ekzem, Morbus Hailey-Hailey (Falten), Acanthosis nigricans",
    mehr: "Die Papeln sitzen an Brust, Rücken, Kopfhaut und Schläfen und riechen oft unangenehm. Hitze, Schweiß und UV-Licht verschlechtern das Bild. Histologisch findet man Akantholyse und Dyskeratosen („corps ronds“). Gefährlich ist die Aussaat von Herpes simplex (Eczema herpeticatum), hier zeigt das Bild eine solche Superinfektion: sofort Aciclovir. Sonst helfen Retinoide, Keratolytika und Antiseptika."
  },
  {
    id: "darier-naegel", fach: "Dermatologie", loesung: "Nagelveränderungen bei Morbus Darier",
    auch: ["Morbus Darier", "Darier", "Nägel bei Morbus Darier", "Darier-Nägel", "Dyskeratosis follicularis"],
    befund: ["Längsstreifen in Weiß und Rot", "V-förmige Kerben am freien Nagelrand"],
    merke: "Rote und weiße Längsstreifen mit V-Kerbe sind fast beweisend für Morbus Darier.",
    dd: "Lichen ruber der Nägel (Pterygium), Psoriasis (Tüpfel, Ölfleck), Onychomykose",
    mehr: "Die Nägel sind dünn und splittern, sie können Jahre vor der Hautkrankheit auffallen. An Handflächen und Fußsohlen findet man oft kleine Grübchen, am Gaumen weiße, pflastersteinartige Papeln. Ein einzelner roter Längsstreifen an nur einem Finger spricht dagegen eher für ein Onychopapillom oder einen Glomustumor. Oft besteht zugleich eine psychische Erkrankung, etwa eine Depression."
  },
  {
    id: "buruli", fach: "Dermatologie", loesung: "Buruli-Ulkus",
    auch: ["Buruli-Ulkus", "Buruli", "Mycobacterium ulcerans", "Buruliulkus"],
    befund: ["Drei Geschwüre an Extremitäten", "Rand unterhöhlt, großer Defekt, gelbliche Nekrose"],
    merke: "Großes Ulkus mit unterhöhltem Rand und fast ohne Schmerz: Mycobacterium ulcerans, Toxin Mycolacton.",
    dd: "Kutane Leishmaniose, Ulcus cruris, Pyoderma gangraenosum (schmerzhaft), Milzbrand",
    mehr: "Die Krankheit kommt vor allem in Westafrika und Teilen Australiens in Wassernähe vor. Sie beginnt als Knoten oder Schwellung. Mycolacton zerstört Gewebe, betäubt Nerven und bremst die Abwehr, deshalb fehlen Schmerz und Fieber. Der Nachweis gelingt mit PCR auf IS2404. Therapie sind acht Wochen Rifampicin plus Clarithromycin, bei Bedarf mit Hauttransplantation. Unbehandelt drohen Kontrakturen."
  },
  {
    id: "keratosis-pilaris", fach: "Dermatologie", loesung: "Keratosis pilaris (Reibeisenhaut)",
    auch: ["Keratosis pilaris", "Reibeisenhaut", "Lichen pilaris"],
    befund: ["Viele kleine, gleichmäßig verteilte Papeln an den Haarfollikeln", "Fühlt sich rau an, leichte Rötung"],
    merke: "Sehr häufig, vererbt und harmlos: Streckseiten von Oberarmen und Oberschenkeln.",
    dd: "Follikulitis, Lichen planopilaris, Phrynoderm (Vitamin-A-Mangel), Gänsehaut",
    mehr: "Hornpfropfen verstopfen die Haarfollikel. Im Winter ist es schlimmer, nach dem 30. Lebensjahr bessert es sich oft. Häufig besteht zugleich Atopie oder Ichthyosis vulgaris, bei der das Eiweiß Filaggrin fehlt. Cremes mit Harnstoff, Milchsäure oder Salicylsäure glätten die Haut, heilen aber nicht. Schrubben reizt nur. Blutungen um die Follikel mit Korkenzieherhaaren sprechen dagegen für Skorbut."
  },
  {
    id: "stauungsdermatitis", fach: "Dermatologie", loesung: "Stauungsdermatitis",
    auch: ["Stauungsdermatitis", "Stauungsekzem", "Stasisdermatitis", "Chronisch-venöse Insuffizienz", "CVI", "Purpura jaune d'ocre"],
    befund: ["Beide Unterschenkel braunviolett verfärbt", "Schuppung und Rötung vor allem am Rand"],
    merke: "Beidseitige Rötung der Unterschenkel ist fast nie ein Erysipel. Erst an Stauung denken.",
    dd: "Erysipel (einseitig, Fieber), Kontaktekzem, Lipodermatosklerose, pAVK",
    mehr: "Durch den hohen Druck in den Venen treten Erythrozyten aus, das Eisen färbt die Haut braun (Hämosiderose). Dazu kommen Ödem, Atrophie blanche und Verhärtung mit der Form einer umgedrehten Sektflasche, am Ende ein Ulkus am Innenknöchel. Grundlage der Therapie ist die Kompression, vorher den Knöchel-Arm-Index messen. Viele Patienten entwickeln Kontaktallergien gegen Salben, etwa gegen Wollwachs und Perubalsam."
  },
  {
    id: "pseudofolliculitis", fach: "Dermatologie", loesung: "Pseudofolliculitis barbae",
    auch: ["Pseudofolliculitis barbae", "Pseudofollikulitis", "Rasierpickel", "Eingewachsene Barthaare", "Pseudofolliculitis"],
    befund: ["Viele derbe, dunkle Papeln an Hals und Kieferwinkel", "Bartbereich, Kinn frei"],
    merke: "Eingewachsene krause Haare, keine Infektion. Beste Therapie: Bart wachsen lassen.",
    dd: "Follikulitis durch Staphylokokken, Tinea barbae, Akne, Keloidakne im Nacken",
    mehr: "Nach scharfer Rasur wächst das krumme Haar in die Haut zurück und löst eine Fremdkörperreaktion aus. Besonders oft trifft es Männer mit krausem Haar, bei der Armee ist das ein bekanntes Problem. Folgen sind dunkle Flecken und Keloide. Hilfreich sind Langhaarschneider statt Klinge, Rasur in Wuchsrichtung, Benzoylperoxid, Retinoide und dauerhaft die Laser-Epilation."
  },
  {
    id: "dyshidrose", fach: "Dermatologie", loesung: "Dyshidrotisches Ekzem",
    auch: ["Dyshidrotisches Ekzem", "Dyshidrose", "Pompholyx", "Dyshidrosis", "Dyshidrotisches Handekzem"],
    befund: ["Gruppierte, tief sitzende klare Bläschen am Finger", "Keine Rötung oder nur wenig, sieht aus wie Sagokörner"],
    merke: "Sagokornartige, stark juckende Bläschen an Fingerseiten und Handflächen.",
    dd: "Kontaktekzem, Hand-Fuß-Mund-Krankheit, Tinea mit Id-Reaktion, Psoriasis pustulosa",
    mehr: "Mit Schweißdrüsen hat es trotz des Namens nichts zu tun. Auslöser sind Atopie, Kontaktallergien (Nickel), Stress, Wärme und Rauchen. Immer die Füße ansehen: Eine Tinea dort kann an den Händen eine allergische Id-Reaktion verursachen. Man behandelt mit starken Steroiden, gerbenden Bädern und Pflege, bei chronischem Verlauf mit Alitretinoin (streng verhüten) oder PUVA."
  },
  {
    id: "erythrasma", fach: "Dermatologie", loesung: "Erythrasma",
    auch: ["Erythrasma", "Zwergflechte", "Corynebacterium minutissimum"],
    befund: ["Unscharfer, bräunlicher Fleck in einer Hautfalte", "Feine Schuppung, kaum Rötung"],
    merke: "Korallenrotes Leuchten im Wood-Licht: Porphyrine von Corynebacterium minutissimum.",
    dd: "Tinea inguinalis (betonter Rand), Candidose (Satelliten), Psoriasis inversa, Pityriasis versicolor",
    mehr: "Die Infektion liebt warme, feuchte Falten: Leiste, Achsel, unter der Brust und zwischen den Zehen. Risikofaktoren sind Schwitzen, Übergewicht und Diabetes. Sie juckt wenig und wird oft monatelang als Pilz behandelt. Im KOH-Präparat fehlen Hyphen. Clotrimazol wirkt trotzdem etwas, besser helfen Fusidinsäure oder Clindamycin auf der Haut, bei großem Befall Erythromycin oder Clarithromycin."
  },
  {
    id: "sporotrichose", fach: "Dermatologie", loesung: "Sporotrichose",
    auch: ["Sporotrichose", "Sporothrix schenckii", "Rosengärtnerkrankheit", "Rosenzüchterkrankheit", "Sporotrichosis"],
    befund: ["Ausgedehnte Geschwüre am Arm", "Verlauf entlang der Lymphbahnen nach oben"],
    merke: "Dorn einer Rose, dann Knoten wie Perlen auf der Schnur entlang der Lymphbahn: Sporothrix schenckii.",
    dd: "Mycobacterium marinum (Aquarium), Nokardiose, Leishmaniose, Tularämie",
    mehr: "Der Pilz ist dimorph: Fadenpilz in Erde und Pflanzen, zigarrenförmige Hefe bei 37 °C. Er gelangt durch Stiche von Rosen, Moos oder Holz in die Haut, in Brasilien auch durch Katzenkratzer. Im Gewebe sieht man ihn schlecht, die Kultur ist entscheidend. Itraconazol über drei bis sechs Monate heilt die Hautform, schwere Verläufe bekommen Amphotericin B."
  },
  {
    id: "syringom", fach: "Dermatologie", loesung: "Syringome",
    auch: ["Syringom", "Syringome", "Schweißdrüsenadenome", "Schweißdrüsentumoren"],
    befund: ["Kleine, hautfarbene Papeln unter dem Auge (eingekreist)"],
    merke: "Mehrere kleine, derbe Papeln am Unterlid bei jungen Frauen. Harmlos.",
    dd: "Xanthelasmen (gelb), Milien (weiß), plane Warzen, Trichoepitheliome",
    mehr: "Syringome sind gutartige Tumoren der Ausführungsgänge ekkriner Schweißdrüsen. Unter dem Mikroskop zeigen sie kaulquappenförmige Gänge in fibrösem Stroma. Bei Trisomie 21 kommen sie deutlich häufiger vor. Eine seltene eruptive Form erscheint schubweise am Rumpf. Behandlung nur aus kosmetischen Gründen, etwa mit Laser, danach bleiben oft helle Flecken."
  },
  {
    id: "prurigo-nodularis", fach: "Dermatologie", loesung: "Prurigo nodularis",
    auch: ["Prurigo nodularis", "Prurigo", "Chronische Prurigo", "Prurigo nodularis Hyde"],
    befund: ["Viele derbe Knoten an Handrücken und Unterarmen", "Teils aufgekratzt, beidseits verteilt"],
    merke: "Kratzknoten: Die Rückenmitte bleibt frei, weil man dort nicht hinkommt (Schmetterlingszeichen).",
    dd: "Hypertropher Lichen ruber, Skabies, multiple Keratoakanthome, perforierende Dermatose",
    mehr: "Am Anfang steht wochenlanger Juckreiz, die Knoten folgen durch das Kratzen. Ursachen sind Atopie, Niereninsuffizienz, Cholestase, HIV, Lymphome und psychische Belastung. Zum Check gehören Blutbild, Kreatinin, Leberwerte, TSH, Ferritin, Glukose und HIV. Therapie sind Steroide unter Abdeckung oder als Spritze, UVB und inzwischen Biologika: Dupilumab (gegen IL-4 und IL-13) und Nemolizumab (gegen den IL-31-Rezeptor)."
  },
  {
    id: "keratoma-sulcatum", fach: "Dermatologie", loesung: "Keratoma sulcatum (Pitted keratolysis)",
    auch: ["Keratoma sulcatum", "Pitted keratolysis", "Keratolysis sulcata", "Grübchenkeratolyse"],
    befund: ["Fußsohle mit vielen kleinen, ausgestanzten Grübchen", "Vor allem an den Stellen, die Druck bekommen"],
    merke: "Schweißfuß, starker Geruch und Grübchen: Bakterien, kein Pilz.",
    dd: "Tinea pedis, Plantarwarzen, Basalzellnävussyndrom (Pits), Arsenkeratosen",
    mehr: "Kytococcus sedentarius und Corynebakterien lösen mit Proteasen die Hornschicht auf. Dabei entstehen Schwefelverbindungen, die den Geruch machen. Betroffen sind Menschen mit geschlossenen Schuhen, etwa Soldaten und Sportler. Beim Baden werden die Gruben deutlicher. Es helfen trockene Füße, Socken wechseln, Aluminiumchlorid gegen das Schwitzen und Erythromycin, Clindamycin oder Fusidinsäure auf der Haut."
  },
  {
    id: "cornu-cutaneum", fach: "Dermatologie", loesung: "Cornu cutaneum (Hauthorn)",
    auch: ["Cornu cutaneum", "Hauthorn", "Cornu", "Kutanes Horn"],
    befund: ["Große, dunkle, hornige Vorwölbung an der Ohrmuschel", "Höher als die Basis breit ist"],
    merke: "Cornu cutaneum ist nur eine Beschreibung. Entscheidend ist die Histologie der Basis.",
    dd: "Verruca vulgaris, Keratoakanthom, Plattenepithelkarzinom, seborrhoische Keratose",
    mehr: "Unter dem Horn liegt am häufigsten eine aktinische Keratose oder eine Warze, in etwa 15 bis 20 % ein Plattenepithelkarzinom. Hinweise auf Bösartigkeit sind Druckschmerz, breite, verhärtete Basis und Lage an Ohr, Lippe oder Kopfhaut. Deshalb das Horn nicht einfach abdrehen, sondern samt Basis ausschneiden und untersuchen. Dazu Sonnenschutz und Kontrolle der übrigen Haut."
  },
  {
    id: "phytophotodermatitis", fach: "Dermatologie", loesung: "Phytophotodermatitis",
    auch: ["Phytophotodermatitis", "Wiesengräserdermatitis", "Phototoxische Dermatitis", "Phototoxische Reaktion", "Photodermatitis"],
    befund: ["Pralle, gelbliche Blasen an Handfläche und Fingern"],
    merke: "Limette oder Bärenklau plus Sonne: Furocumarine und UVA. Kein Immunvorgang, es kann jeden treffen.",
    dd: "Verbrennung, allergisches Kontaktekzem, bullöse Impetigo, Verätzung",
    mehr: "Furocumarine (Psoralene) stecken in Riesenbärenklau, Zitrusfrüchten, Sellerie, Weinraute und Feigen. Unter UVA schädigen sie Zellen, nach 24 bis 72 Stunden entstehen streifige Rötung und Blasen, danach monatelang braune Flecken. Bei Kindern hält man Fingerabdrücke aus Saft leicht für Misshandlung. Nach Kontakt mit Wasser und Seife abwaschen und 48 Stunden Sonne meiden. PUVA nutzt denselben Effekt."
  },
  {
    id: "hirsutismus", fach: "Dermatologie", loesung: "Hirsutismus",
    auch: ["Hirsutismus", "Damenbart", "Androgenisierung", "PCO-Syndrom"],
    befund: ["Kräftige, dunkle Haare an Wange, Kinn und Hals einer jungen Frau", "Männliches Muster"],
    merke: "Schneller Beginn mit tiefer Stimme und Klitorisvergrößerung: androgenbildender Tumor.",
    dd: "Hypertrichose (überall, nicht androgenabhängig), familiäre Behaarung, Cushing-Syndrom",
    mehr: "Die häufigste Ursache ist das PCO-Syndrom wie hier, dazu idiopathischer Hirsutismus, nicht klassisches AGS (17-OH-Progesteron), Cushing und Tumoren von Ovar oder Nebenniere (Testosteron, DHEAS). Man misst ihn mit dem Ferriman-Gallwey-Score. Behandelt wird mit kombinierter Pille, Laser, Eflornithin-Creme oder Spironolacton plus sicherer Verhütung. Erst nach etwa sechs Monaten sieht man die Wirkung."
  },
  {
    id: "eds-narbe", fach: "Dermatologie", loesung: "Atrophe Narbe bei Ehlers-Danlos-Syndrom",
    auch: ["Ehlers-Danlos-Syndrom", "Ehlers-Danlos", "EDS", "Atrophe Narbe", "Zigarettenpapiernarbe"],
    befund: ["Breite, eingesunkene Narbe", "Hauchdünne, gefältelte Haut wie Zigarettenpapier"],
    merke: "Klassischer Typ: Kollagen V. Vaskulärer Typ: Kollagen III, Gefäß-, Darm- und Uterusrupturen.",
    dd: "Striae, Steroidatrophie, Cutis laxa, Osteogenesis imperfecta",
    mehr: "Typisch sind überdehnbare Haut, die zurückschnellt, überbewegliche Gelenke (Beighton-Score), blaue Flecken und schlechte Wundheilung. Beim vaskulären Typ ist die Haut dünn und durchscheinend, die Gelenke sind kaum betroffen, die Lebenserwartung liegt bei etwa 50 Jahren. Dort vermeidet man Arterienpunktionen und Endoskopien, wenn es geht. Nähte lässt man länger liegen. Am häufigsten ist der hypermobile Typ ohne bekanntes Gen."
  },
  {
    id: "tinea-inguinalis", fach: "Dermatologie", loesung: "Tinea inguinalis",
    auch: ["Tinea inguinalis", "Tinea cruris", "Leistenpilz", "Leistenflechte", "Pilz der Leiste"],
    nicht: ["pedis", "corporis", "capitis", "barbae", "manuum"],
    befund: ["Scharf begrenzter roter Herd an der Innenseite des Oberschenkels", "Rand betont, Mitte blasser"],
    merke: "Tinea spart das Skrotum aus, Candida nicht.",
    dd: "Erythrasma (Wood-Licht), Candidose (Satellitenherde), Psoriasis inversa, Kontaktekzem",
    mehr: "Häufigste Erreger sind Trichophyton rubrum und Epidermophyton floccosum. Meist wandert der Pilz vom eigenen Fuß mit der Unterwäsche nach oben, also Socken zuerst anziehen und die Füße mitbehandeln. Nachweis mit KOH-Präparat und Kultur aus dem Randbereich. Terbinafin oder Clotrimazol als Creme zwei bis vier Wochen über die Abheilung hinaus. Steroidcreme allein verwischt das Bild (Tinea incognita)."
  },
  {
    id: "pernionen", fach: "Dermatologie", loesung: "Pernionen (Frostbeulen)",
    auch: ["Pernionen", "Frostbeulen", "Perniosis", "Perniones", "Frostbeule"],
    befund: ["Rötlich-violette Schwellungen an mehreren Zehen", "Umschrieben, keine Nekrose"],
    merke: "Pernionen entstehen bei feuchter Kälte über null Grad, Erfrierungen unter null.",
    dd: "Erfrierung, Raynaud-Syndrom, Chilblain-Lupus, Cholesterinembolie",
    mehr: "Die Herde jucken und brennen vor allem beim Aufwärmen und heilen in ein bis drei Wochen. Oft trifft es junge, schlanke Frauen. In der Pandemie fielen „COVID-Zehen“ mit gleichem Bild auf. Heilen sie nicht oder kommen sie auch im Sommer, sucht man nach Lupus erythematodes, Kryoglobulinen und Kälteagglutininen. Es helfen Wärme, trockene Kleidung, Rauchstopp und Steroidcreme, bei häufigen Schüben Nifedipin."
  },
  {
    id: "urtikaria", fach: "Dermatologie", loesung: "Urtikaria (Nesselsucht)",
    auch: ["Urtikaria", "Nesselsucht", "Quaddeln", "Akute Urtikaria", "Urticaria"],
    nicht: ["pigmentosa"],
    befund: ["Mehrere erhabene, hautfarbene bis leicht gerötete Quaddeln am Brustkorb", "Unregelmäßige Form, keine Schuppung"],
    merke: "Die einzelne Quaddel ist nach 24 Stunden weg. Bleibt sie länger und schmerzt, an Urtikariavaskulitis denken.",
    dd: "Urtikariavaskulitis, Erythema multiforme, bullöses Pemphigoid im Frühstadium, Insektenstiche",
    mehr: "Histamin aus Mastzellen lässt Flüssigkeit in die Dermis austreten. Unter sechs Wochen heißt sie akut, meist nach Infekten, seltener durch Medikamente oder Nahrung. Darüber heißt sie chronisch und beruht oft auf Autoimmunität, eine lange Allergiesuche bringt dann nichts. Therapie: Antihistaminikum der zweiten Generation, bis zur vierfachen Dosis, danach Omalizumab. Atemnot, Blutdruckabfall oder Erbrechen bedeuten Anaphylaxie."
  },
  {
    id: "lichen-sclerosus", fach: "Dermatologie", loesung: "Lichen sclerosus (Histologie)",
    auch: ["Lichen sclerosus", "Lichen sclerosus et atrophicus", "LSA", "Kraurosis vulvae"],
    nicht: ["planus", "simplex", "ruber"],
    befund: ["Dünne Epidermis mit dicker Hornschicht", "Blasses, homogenes Band in der oberen Dermis, darunter Lymphozyten"],
    merke: "Weiße, dünne Haut wie Porzellan am Genitale plus Juckreiz. Bis 5 % entwickeln ein Plattenepithelkarzinom.",
    dd: "Lichen ruber, Morphea, Vitiligo, Strahlenschaden",
    mehr: "Am häufigsten trifft es Frauen nach den Wechseljahren und Mädchen vor der Pubertät. Bei Mädchen kann man die Einblutungen mit Missbrauch verwechseln. Ohne Therapie vernarben die kleinen Labien und der Scheideneingang, bei Jungen und Männern entsteht eine Phimose. Behandelt wird mit einem sehr starken Steroid (Clobetasol), zuerst täglich über Wochen, dann auf Dauer etwa zweimal pro Woche. Jedes Ulkus biopsieren."
  },
  {
    id: "xeroderma", fach: "Dermatologie", loesung: "Xeroderma pigmentosum",
    auch: ["Xeroderma pigmentosum", "XP", "Mondscheinkinder", "Mondscheinkrankheit"],
    befund: ["Alte Tafel eines Kindes mit unzähligen Flecken im Gesicht", "Helle und dunkle Stellen, Auge betroffen"],
    merke: "Defekte Nukleotid-Exzisionsreparatur: UV-Schäden (Thymindimere) bleiben stehen.",
    dd: "Epheliden, Lentiginose, Porphyrie, Poikilodermie",
    mehr: "Die Krankheit ist autosomal-rezessiv. Schon im ersten Sommer kommt es zu schweren Sonnenbränden, mit etwa acht Jahren zu den ersten Hautkrebsen. Das Risiko für weißen Hautkrebs ist rund 10.000-fach erhöht, das für Melanome etwa 2.000-fach. Ein Viertel entwickelt neurologische Ausfälle. Die Betroffenen meiden jedes UV-Licht mit Kleidung, Schutzmaske und Fensterfolien und brauchen Vitamin D. Bild aus einem Atlas von 1911."
  },
  {
    id: "tinea-barbae", fach: "Dermatologie", loesung: "Tinea barbae",
    auch: ["Tinea barbae", "Bartflechte", "Trichophytie des Bartes", "Bartpilz", "Tinea profunda barbae"],
    nicht: ["pedis", "corporis", "capitis", "inguinalis", "manuum"],
    befund: ["Mehrere rote, erhabene, krustige Knoten im Bartbereich", "Einseitig, scharf begrenzt"],
    merke: "Landwirt mit eitrigem Knoten im Bart, Haare lassen sich schmerzlos ziehen: Trichophyton verrucosum vom Rind.",
    dd: "Bakterielle Folliculitis barbae, Pseudofolliculitis barbae, Akne, Aktinomykose",
    mehr: "Die Pilze stammen meist von Tieren und lösen eine heftige Entzündung aus, am Kopf nennt man das Kerion Celsi. Am Haar sucht man mit KOH-Präparat, Kultur oder PCR. Creme erreicht den Haarbalg nicht, deshalb braucht es Tabletten: Terbinafin oder Itraconazol über mindestens vier Wochen. Nicht aufschneiden, es ist kein Abszess. Zuletzt häufen sich Infektionen nach Besuch beim Barbier (Trichophyton tonsurans)."
  },
  {
    id: "hypertrichose", fach: "Dermatologie", loesung: "Hypertrichose (Petrus Gonsalvus)",
    auch: ["Hypertrichose", "Hypertrichosis", "Ambras-Syndrom", "Petrus Gonsalvus", "Werwolfsyndrom", "Hypertrichosis lanuginosa"],
    befund: ["Historisches Gemälde eines vornehm gekleideten Mannes", "Gesicht vollständig von langem Haar bedeckt"],
    merke: "Hypertrichose: zu viel Haar überall. Hirsutismus: männliches Muster bei der Frau, androgenabhängig.",
    dd: "Hirsutismus, Porphyria cutanea tarda, Medikamente",
    mehr: "Petrus Gonsalvus lebte im 16. Jahrhundert am französischen Hof, seine Bilder hingen auf Schloss Ambras in Tirol. Daher der Name Ambras-Syndrom für die angeborene Form. Erworben entsteht Hypertrichose durch Ciclosporin, Minoxidil, Phenytoin und Steroide, bei Porphyria cutanea tarda und bei Magersucht als Lanugo. Plötzlich wachsendes Flaumhaar bei Älteren ist verdächtig auf einen Tumor in Darm oder Lunge."
  },
  {
    id: "cafe-au-lait", fach: "Dermatologie", loesung: "Café-au-lait-Fleck",
    auch: ["Café-au-lait-Fleck", "Café-au-lait-Flecken", "Cafe au lait", "Neurofibromatose Typ 1", "Milchkaffeefleck"],
    befund: ["Großer, gleichmäßig hellbrauner Fleck", "Glatter Rand, daneben kleine Knötchen und Flecken"],
    merke: "Neurofibromatose 1: mindestens sechs Flecken, vor der Pubertät ab 5 mm, danach ab 15 mm.",
    dd: "Becker-Nävus, kongenitaler Nävus, McCune-Albright-Syndrom, Legius-Syndrom",
    mehr: "Ein bis drei Flecken hat fast jeder Zehnte, das ist normal. Weitere Kriterien der NF1 sind Sprenkelung in Achsel oder Leiste, Neurofibrome, Lisch-Knötchen, Optikusgliom und Knochenveränderungen. Beim McCune-Albright-Syndrom ist der Rand gezackt „wie die Küste von Maine“, dazu kommen fibröse Dysplasie und frühe Pubertät. Bei NF1 jährlich Blutdruck messen (Phäochromozytom, Nierenarterienstenose) und Augen prüfen."
  },
  {
    id: "dermographismus", fach: "Dermatologie", loesung: "Urtikarieller Dermographismus",
    auch: ["Dermographismus", "Urticaria factitia", "Urtikarieller Dermographismus", "Dermografismus", "Urtikaria factitia"],
    befund: ["Buchstaben und Zahlen als erhabene, rote Linien am Unterarm", "Genau dort, wo gestrichen wurde"],
    merke: "Häufigste physikalische Urtikaria: Quaddel wenige Minuten nach Kratzen, nach 30 bis 60 Minuten wieder weg.",
    dd: "Weißer Dermographismus (Atopie), Kontaktekzem, Darier-Zeichen bei Mastozytose",
    mehr: "Man prüft mit einem stumpfen Spatel oder einem Dermographometer. Leichte Formen haben etwa 5 % der Menschen ohne Beschwerden. Bei Atopie wird die Haut nach dem Streichen weiß statt rot. Beim Darier-Zeichen schwillt nur der braune Fleck selbst an. Weitere induzierbare Formen sind Kälte-, Druck-, Sonnen- und cholinergische Urtikaria. Antihistaminika ohne müde machende Wirkung helfen, bei Bedarf höher dosiert."
  },
  {
    id: "akrolentiginoeses-melanom", fach: "Dermatologie", loesung: "Akrolentiginöses Melanom (Ferse)",
    auch: ["Akrolentiginöses Melanom", "Melanom", "Malignes Melanom", "Akrales Melanom", "Schwarzer Hautkrebs", "Melanom am Fuß"],
    befund: ["Unregelmäßiger, schwarzbrauner Herd an der Ferse", "Zentral knotig und verkrustet"],
    merke: "Bei dunkler Haut die häufigste Form. Bob Marley starb an einem Melanom unter dem Zehennagel.",
    dd: "Blutung in der Hornhaut (Talon noir), Plantarwarze, diabetisches Ulkus, Tinea nigra",
    mehr: "Diese Form sitzt an Handflächen, Fußsohlen und unter Nägeln und hat mit der Sonne wenig zu tun. Sie wird oft spät erkannt, daher ist die Prognose schlechter. In der Dermatoskopie liegt das Pigment auf den Leisten, beim harmlosen Nävus in den Furchen. Das Hutchinson-Zeichen ist Pigment am Nagelhäutchen. Entscheidend für die Prognose ist die Tumordicke nach Breslow, ab 1 mm bietet man die Wächterlymphknoten-Biopsie an."
  },
  {
    id: "pxe", fach: "Dermatologie", loesung: "Pseudoxanthoma elasticum",
    auch: ["Pseudoxanthoma elasticum", "PXE", "Grönblad-Strandberg-Syndrom", "Grönblad-Strandberg"],
    befund: ["Gelbliche, kleine Papeln am seitlichen Hals", "Haut wirkt wie bei einem gerupften Huhn"],
    merke: "Haut, Auge, Gefäß: gelbe Papeln, angioide Streifen, früh verkalkte Arterien. Gen ABCC6.",
    dd: "Aktinische Elastose, Xanthome, Cutis laxa",
    mehr: "Die elastischen Fasern verkalken und brechen. Am Auge reißt die Bruch-Membran (angioide Streifen), aus neuen Gefäßen kann es in die Makula bluten, deshalb keinen Kontaktsport und Anti-VEGF bei Bedarf. In den Gefäßen entstehen früh Claudicatio, Angina und Magenblutungen. Die Krankheit ist autosomal-rezessiv. Den Kalk sieht man in der Biopsie mit der Kossa-Färbung. Wichtig sind Kontrolle der Risikofaktoren und regelmäßige Augenarztbesuche."
  },
  {
    id: "morphea", fach: "Dermatologie", loesung: "Morphea (zirkumskripte Sklerodermie)",
    auch: ["Morphea", "Zirkumskripte Sklerodermie", "Lokalisierte Sklerodermie", "Morphaea", "Plaque-Morphea"],
    befund: ["Bräunlich-rote, unregelmäßige Flecken am unteren Rücken", "Haut verhärtet, kein Haarwuchs"],
    merke: "Kein Raynaud, keine Sklerodaktylie, keine inneren Organe: Morphea statt systemischer Sklerose.",
    dd: "Systemische Sklerose, Lichen sclerosus, Erythema migrans im Frühstadium, Café-au-lait-Fleck",
    mehr: "Aktive Herde haben einen fliederfarbenen Ring (lilac ring) um eine weiße, harte Mitte. Später bleibt eine braune, eingesunkene Stelle. Am häufigsten ist die Plaque-Form bei Frauen, die lineare Form trifft vor allem Kinder und kann Gelenke versteifen und das Wachstum hemmen. Oberflächliche Herde behandelt man mit Steroiden, Calcipotriol und UVA1, tiefe und lineare mit Methotrexat plus Steroid."
  },
  {
    id: "coup-de-sabre", fach: "Dermatologie", loesung: "Sclérodermie en coup de sabre",
    auch: ["Sclérodermie en coup de sabre", "En coup de sabre", "Coup de sabre", "Lineare Sklerodermie", "Säbelhiebsklerodermie", "Frontale lineare Sklerodermie"],
    befund: ["Streifige, haarlose Zone von der Stirn in die Kopfhaut", "Haut eingesunken und glänzend, wie nach einem Säbelhieb"],
    merke: "Lineare Morphea an Stirn und Kopf. Auf Kopfschmerz, Epilepsie und Augenbeteiligung achten.",
    dd: "Narbe, Alopecia areata, diskoider Lupus, Parry-Romberg-Syndrom",
    mehr: "Die Krankheit beginnt meist in der Kindheit und kann Fettgewebe, Muskel und Knochen mitbetreffen. Schrumpft eine ganze Gesichtshälfte, heißt das Parry-Romberg-Syndrom, beides geht ineinander über. Im MRT des Kopfes findet man manchmal Veränderungen auf derselben Seite. Solange die Entzündung aktiv ist, behandelt man früh mit Methotrexat und Steroid. Danach lässt sich das Volumen mit Eigenfett ausgleichen."
  },
  {
    id: "lentigo-solaris", fach: "Dermatologie", loesung: "Lentigo solaris (Altersflecken)",
    auch: ["Lentigo solaris", "Altersflecken", "Lentigo senilis", "Lentigines solares", "Sonnenflecken", "Altersfleck"],
    nicht: ["maligna"],
    befund: ["Mehrere gleichmäßig hellbraune Flecken auf dem Handrücken", "Scharf begrenzt, glatt, im Hautniveau"],
    merke: "Harmlos, aber ein Zeichen für viel UV. Wird der Fleck mehrfarbig, an Lentigo maligna denken.",
    dd: "Lentigo maligna, flache seborrhoische Keratose, Epheliden (verblassen im Winter), aktinische Keratose",
    mehr: "Durch jahrelange Sonne vermehren sich die Melanozyten der Basalschicht. Epheliden sind dagegen genetisch bedingt (MC1R), haben normale Zellzahl und werden im Winter heller. Lentigines bleiben. In der Dermatoskopie sieht man einen mottenfraßartigen Rand. Wer viele hat, bekommt häufiger Hautkrebs, also den ganzen Körper ansehen. Entfernen nur aus kosmetischen Gründen mit Laser oder Kälte, bei Zweifel vorher biopsieren."
  },
  {
    id: "androgenetische-alopezie", fach: "Dermatologie", loesung: "Androgenetische Alopezie",
    auch: ["Androgenetische Alopezie", "Anlagebedingter Haarausfall", "Männliche Glatzenbildung", "Alopecia androgenetica", "Glatze"],
    nicht: ["areata"],
    befund: ["Gelichtetes Haar am Scheitel mit seitlichem Haarkranz", "Kopfhaut reizlos, keine Narben"],
    merke: "Dihydrotestosteron lässt die Follikel schrumpfen. Finasterid hemmt die 5-alpha-Reduktase Typ II.",
    dd: "Alopecia areata (scharf begrenzt), Telogenes Effluvium, Tinea capitis, Lichen planopilaris",
    mehr: "Bei Männern beginnt es an Geheimratsecken und Tonsur (Stadien nach Hamilton-Norwood), bei Frauen lichtet sich der Mittelscheitel (Ludwig). Minoxidil auf die Kopfhaut verlängert die Wachstumsphase, am Anfang fallen vorübergehend mehr Haare aus. Finasterid 1 mm kann Libidostörung und Depression verursachen und halbiert den PSA-Wert. Bei Frauen Ferritin, TSH und Androgene prüfen. Nach dem Absetzen geht der Gewinn verloren."
  },
  {
    id: "tinea-manuum", fach: "Dermatologie", loesung: "Tinea manuum",
    auch: ["Tinea manuum", "Handpilz", "Pilzinfektion der Hand", "Mykose der Hand", "Tinea manus"],
    nicht: ["pedis", "corporis", "capitis", "inguinalis", "barbae"],
    befund: ["Trockene, mehlige Schuppung der Handfläche", "Handlinien weiß betont, kaum Rötung"],
    merke: "Eine Hand und zwei Füße: einseitige Schuppung der Hand, dazu Tinea beider Füße.",
    dd: "Chronisches Handekzem (meist beidseits), Psoriasis palmaris, Xerosis",
    mehr: "Erreger ist fast immer Trichophyton rubrum, übertragen vom Kratzen am eigenen Fuß. Weil die Hand nur trocken wirkt, wird sie oft als Ekzem mit Steroiden behandelt. Einseitigkeit ist der beste Hinweis. Schuppen vom Rand für KOH-Präparat und Kultur nehmen. Wegen der dicken Hornschicht reicht Creme oft nicht, dann Terbinafin als Tablette über zwei bis vier Wochen. Füße und Nägel mitbehandeln."
  },
  {
    id: "diskoider-lupus", fach: "Dermatologie", loesung: "Diskoider Lupus erythematodes",
    auch: ["Diskoider Lupus erythematodes", "Diskoider Lupus", "Chronisch diskoider Lupus", "CDLE", "Lupus erythematodes", "Kutaner Lupus"],
    befund: ["Runde, haarlose Stelle an der Kopfhaut", "Rosa, teils weiße, vernarbte Haut mit dunklem Rand"],
    merke: "Vernarbende Alopezie mit fest haftenden Schuppen (Tapeziernagel-Phänomen).",
    dd: "Alopecia areata (keine Narbe), Lichen planopilaris, Tinea capitis, Psoriasis",
    mehr: "Die scheibenförmigen Herde sitzen im Gesicht, an Ohren und Kopfhaut. Zieht man die Schuppe ab, hängen Hornzapfen aus den Follikeln daran, das schmerzt. Nur etwa 5 bis 10 % entwickeln einen systemischen Lupus, ANA sind oft negativ. Die Biopsie zeigt eine Grenzflächendermatitis, die Immunfluoreszenz ein Lupusband. Therapie: Lichtschutz, Steroide, Calcineurinhemmer und Hydroxychloroquin mit Kontrolle der Netzhaut. Rauchen schwächt die Wirkung."
  },
  {
    id: "agep", fach: "Dermatologie", loesung: "Akute generalisierte exanthematische Pustulose (AGEP)",
    auch: ["Akute generalisierte exanthematische Pustulose", "AGEP", "Exanthematische Pustulose"],
    befund: ["Flächige, kräftige Rötung", "Darauf viele stecknadelkopfgroße Pustelchen"],
    merke: "Wenige Tage nach Beginn eines Antibiotikums Fieber, Rötung und sterile Pusteln, beginnend in den Falten.",
    dd: "Generalisierte Psoriasis pustulosa, DRESS, Follikulitis, TEN",
    mehr: "Auslöser sind meist Aminopenicilline, Makrolide, Diltiazem und Hydroxychloroquin. Oft beginnt es schon nach ein bis drei Tagen. Im Blut sind die Neutrophilen erhöht. Setzt man das Mittel ab, schuppt die Haut nach ein bis zwei Wochen ab und heilt. Vergleich: DRESS kommt nach zwei bis acht Wochen mit Eosinophilie, Lymphknoten und Hepatitis. SJS und TEN zeigen Blasen, Hautablösung und wunde Schleimhäute."
  },
  {
    id: "spitz-naevus", fach: "Dermatologie", loesung: "Spitz-Nävus",
    auch: ["Spitz-Nävus", "Spitznävus", "Spitz-Tumor", "Spindelzellnävus", "Epitheloidzellnävus"],
    befund: ["Kleiner, kuppelförmiger, rosa bis hellbrauner Knoten", "Scharf begrenzt, symmetrisch"],
    merke: "Rosa Knoten im Gesicht eines Kindes, wächst schnell. Unter dem Mikroskop dem Melanom sehr ähnlich.",
    dd: "Hämangiom, Granuloma pyogenicum, amelanotisches Melanom, Dermatofibrom",
    mehr: "Sophie Spitz beschrieb ihn 1948 als „juveniles Melanom“, er ist aber gutartig. Kamino-Körperchen stützen die Diagnose. Die pigmentierte Form (Reed-Nävus) zeigt in der Dermatoskopie ein Sternexplosionsmuster. Bei Kindern unter etwa zwölf Jahren kann man typische Läsionen beobachten. Nach der Pubertät schneidet man sie heraus, weil sich ein Melanom sonst nicht sicher ausschließen lässt."
  },
  {
    id: "albinismus", fach: "Dermatologie", loesung: "Okulokutaner Albinismus",
    auch: ["Albinismus", "Okulokutaner Albinismus", "Albinismus totalis", "Weißsucht", "OCA"],
    befund: ["Altes Foto einer Familie", "Sehr helle Haut und langes, weißes Haar bei allen"],
    merke: "Melanozyten sind da, bilden aber kein Melanin, meist fehlt die Tyrosinase. Bei Vitiligo fehlen die Melanozyten.",
    dd: "Vitiligo universalis, Phenylketonurie, Chédiak-Higashi- und Hermansky-Pudlak-Syndrom",
    mehr: "Der Erbgang ist autosomal-rezessiv. Zur Haut kommen Augenprobleme: Nystagmus, Blendung, Schielen, fehlende Fovea und falsch kreuzende Sehnervenfasern. Das Sehen ist oft stark eingeschränkt. Plattenepithelkarzinome sind viel häufiger, deshalb konsequenter Sonnenschutz. Mit Blutungsneigung und Lungenfibrose steckt ein Hermansky-Pudlak-Syndrom dahinter. In Teilen Afrikas werden Betroffene bis heute wegen Aberglaubens verfolgt."
  },

  // ---------------------------------------------------------- Mikrobiologie & Parasiten
  {
    id: "epidermophyton", fach: "Mikrobiologie & Parasiten", loesung: "Epidermophyton floccosum",
    auch: ["Epidermophyton floccosum", "Epidermophyton", "Dermatophyten", "Dermatophyt"],
    befund: ["Keulenförmige, glatte Makrokonidien mit wenigen Kammern", "Stehen in Gruppen, keine Mikrokonidien"],
    merke: "Epidermophyton befällt Haut und Nägel, nie die Haare, und hat keine Mikrokonidien.",
    dd: "Microsporum canis (spindelförmig, dicke raue Wand), Trichophyton (viele Mikrokonidien)",
    mehr: "Dermatophyten leben von Keratin. Drei Gattungen zählen: Trichophyton (Haut, Haare, Nägel), Microsporum (Haut, Haare) und Epidermophyton (Haut, Nägel). Die Art überträgt sich nur von Mensch zu Mensch, etwa in Duschen, und verursacht Tinea inguinalis und pedis. Die Kultur auf Sabouraud-Agar braucht zwei bis vier Wochen und ist hier khakifarben. PCR geht schneller. Terbinafin hemmt die Squalenepoxidase."
  },
  {
    id: "aktinomykose-druse", fach: "Mikrobiologie & Parasiten", loesung: "Aktinomykose (Druse)",
    auch: ["Aktinomykose", "Actinomyces", "Druse", "Aktinomyces israelii", "Actinomyces israelii", "Strahlenpilzkrankheit"],
    befund: ["Dunkelviolette, rundliche Kolonie", "Umgeben von Entzündungszellen"],
    merke: "Hartes Infiltrat am Kiefer mit Fisteln und Schwefelkörnchen. Trotz des Namens ein Bakterium, kein Pilz.",
    dd: "Nokardiose (säurefest, aerob), Tuberkulose, Tumor, Chromomykose",
    mehr: "Actinomyces israelii ist ein grampositives, fädiges, anaerobes Stäbchen der normalen Mundflora. Nach Zahneingriffen wandert die Infektion ohne Rücksicht auf Gewebegrenzen durch den Kiefer. Weitere Orte sind Lunge und Becken, dort bei lange liegender Spirale. Im Eiter sieht man gelbe Körnchen, die Drusen. Penicillin G oder Amoxicillin gibt man sechs bis zwölf Monate. Nocardia behandelt man dagegen mit Cotrimoxazol."
  },
  {
    id: "chromomykose", fach: "Mikrobiologie & Parasiten", loesung: "Chromomykose (Chromoblastomykose)",
    auch: ["Chromomykose", "Chromoblastomykose", "Fonsecaea pedrosoi", "Fonsecaea", "Medlar-Körperchen"],
    befund: ["Braune, runde, dickwandige Zellen im Gewebe", "Mit Teilungswänden, sehen aus wie Kupferpfennige"],
    merke: "Kupferpfennige (Medlar-Körperchen) in der Haut: Chromomykose durch Schwärzepilze.",
    dd: "Blastomykose, Sporotrichose, Aktinomykose, Plattenepithelkarzinom",
    mehr: "Die Pilze (Fonsecaea, Cladophialophora) leben in tropischer Erde und dringen durch kleine Wunden am Fuß ein. Über Jahre wachsen blumenkohlartige, warzige Herde. Die braune Farbe kommt vom Melanin in der Zellwand und ist ohne Spezialfärbung sichtbar. Komplikationen sind Lymphödem und Plattenepithelkarzinom. Kleine Herde schneidet man heraus, größere behandelt man monatelang mit Itraconazol, oft plus Kälte."
  },

  // ---------------------------------------------------------- Hämatologie
  {
    id: "petechien", fach: "Hämatologie", loesung: "Petechien und Purpura",
    auch: ["Petechien", "Purpura", "Petechiale Blutungen", "Thrombozytopenie", "Immunthrombozytopenie", "Punktförmige Hautblutungen"],
    befund: ["Viele kleine, rote bis violette Flecken", "Im Hautniveau, lassen sich nicht wegdrücken"],
    merke: "Petechien: Plättchen oder Gefäß. Gelenk- und Muskelblutungen: Gerinnungsfaktoren.",
    dd: "Exanthem (wegdrückbar), Vaskulitis (tastbar), senile Angiome",
    mehr: "Glastest: Verschwindet der Fleck unter dem Glas nicht, ist Blut ausgetreten. Mit Fieber und schlechtem Zustand an Meningokokken denken und sofort Ceftriaxon geben. Isolierte Thrombozytopenie bei sonst gesundem Menschen spricht für ITP, dann behandelt man nach Blutung und Zahl (meist unter 20 bis 30 pro nl) mit Steroiden, im Notfall Immunglobulinen. Fragmentozyten im Ausstrich bedeuten TTP oder HUS: keine Plättchen geben, Plasmapherese."
  },
  {
    id: "eosinophiler", fach: "Hämatologie", loesung: "Eosinophiler Granulozyt",
    auch: ["Eosinophiler Granulozyt", "Eosinophiler", "Eosinophilie", "Eosinophile", "Eosinophile Granulozyten"],
    befund: ["Zelle mit zweigelapptem Kern", "Dicht gefüllt mit großen, leuchtend orangeroten Granula"],
    merke: "Eosinophilie: Allergie, Asthma, Neoplasie, Addison, Kollagenosen, Parasiten (Würmer).",
    dd: "Neutrophiler (feine Granula, mehr Segmente), Basophiler (dunkelblaue Granula)",
    mehr: "Normal sind 1 bis 4 %, unter 500 pro µl. Die Granula enthalten Major Basic Protein, das Würmer, aber auch Gewebe angreift. Ab 1500 pro µl über Wochen spricht man von Hypereosinophilie, dann Herz (Endomyokardfibrose), Lunge und Nerven prüfen. Hinweise auf EGPA sind Asthma, Polypen und Polyneuropathie. Nachweis von FIP1L1-PDGFRA macht Imatinib wirksam. Steroide senken die Zahl rasch, IL-5-Antikörper (Mepolizumab) ebenfalls."
  },
  {
    id: "neutrophile", fach: "Hämatologie", loesung: "Segmentkernige neutrophile Granulozyten",
    auch: ["Neutrophile Granulozyten", "Neutrophile", "Segmentkernige Granulozyten", "Neutrophiler Granulozyt", "Segmentkernige", "Granulozyten"],
    nicht: ["basophil", "eosinophil"],
    befund: ["Mehrere Zellen mit drei bis vier Kernsegmenten", "Segmente durch dünne Brücken verbunden, blasses Plasma"],
    merke: "Linksverschiebung: über 5 % Stabkernige. Rechtsverschiebung ab 5 Segmenten: Mangel an B12 oder Folsäure.",
    dd: "Eosinophiler, Basophiler, Monozyt",
    mehr: "Neutrophile machen 50 bis 70 % der Leukozyten aus und leben im Blut nur Stunden. Sie töten Bakterien durch Phagozytose, Sauerstoffradikale und Netze aus DNA. Unter 500 pro µl plus Fieber ist ein Notfall: sofort Breitspektrum-Antibiotikum wie Piperacillin/Tazobactam. Steroide erhöhen die Zahl, weil sich die Zellen von der Gefäßwand lösen. Bei septischer Granulomatose fehlt die NADPH-Oxidase, der DHR-Test zeigt es."
  },
  {
    id: "lymphozyt", fach: "Hämatologie", loesung: "Lymphozyt",
    auch: ["Lymphozyt", "Kleiner Lymphozyt", "Lymphozyten", "Lymphocyt"],
    befund: ["Kleine Zelle, kaum größer als ein Erythrozyt", "Runder, dichter Kern mit schmalem Plasmasaum"],
    merke: "Etwa 70 bis 80 % der Lymphozyten im Blut sind T-Zellen, 10 bis 15 % B-Zellen, der Rest NK-Zellen.",
    dd: "Monozyt (größer, Kern gebuchtet), Lymphoblast (Nukleolen), Normoblast",
    mehr: "Unter dem Mikroskop lassen sich B- und T-Zellen nicht unterscheiden, das macht die Durchflusszytometrie: CD19 und CD20 für B, CD3 für T, CD16/56 für NK. Dauerhaft über 5000 klonale B-Zellen pro µl mit CD5 und CD23 bedeutet CLL. Große, aktivierte Zellen mit blauem Rand sieht man bei Mononukleose. Eine Lymphopenie findet sich bei HIV, Steroiden, Bestrahlung und schweren Virusinfekten."
  },
  {
    id: "basophiler", fach: "Hämatologie", loesung: "Basophile Granulozyten",
    auch: ["Basophile Granulozyten", "Basophiler Granulozyt", "Basophile", "Basophiler", "Basophilie"],
    befund: ["Zwei Zellen mit groben, schwarzblauen Granula", "Granula verdecken den Kern"],
    merke: "Basophilie ist selten. Wenn sie da ist, an CML und andere myeloproliferative Neoplasien denken.",
    dd: "Mastzelle (im Gewebe, runder Kern), Eosinophiler, toxische Granulation",
    mehr: "Basophile sind mit unter 1 % die seltensten Leukozyten. Sie tragen IgE-Rezeptoren und enthalten Histamin und Heparin. Sind sie mit einer Linksverschiebung aller Reifestufen erhöht, sucht man BCR-ABL1. Ab 20 % Basophilen gilt eine CML als akzeleriert. Beim Basophilen-Aktivierungstest misst man CD63 nach Kontakt mit einem Allergen. Die Erythrozyten rundherum zeigen hier Targetzellen und Stomatozyten."
  },
  {
    id: "monozyt", fach: "Hämatologie", loesung: "Monozyten",
    auch: ["Monozyt", "Monozyten", "Monocyt", "Monozytose"],
    befund: ["Zwei große Zellen mit graublauem Plasma", "Kern gebuchtet oder nierenförmig, lockeres Chromatin"],
    merke: "Monozyten sind die größten Leukozyten im Blut. Im Gewebe heißen sie Makrophagen.",
    dd: "Aktivierter Lymphozyt, Promyelozyt, Monoblast",
    mehr: "Je nach Organ werden aus ihnen Kupffer-Zellen (Leber), Alveolarmakrophagen, Osteoklasten oder Langerhans-Zellen, die Mikroglia stammt aus dem Dottersack. Eine Monozytose findet man bei Tuberkulose, Endokarditis, Lues, in der Erholung nach Chemotherapie und bei Sarkoidose. Bleibt sie über drei Monate mit mehr als 500 pro µl und Dysplasien, denkt man an eine CMML. Oberflächenmarker ist CD14."
  },
  {
    id: "thrombozyten", fach: "Hämatologie", loesung: "Thrombozyten im Blutausstrich",
    auch: ["Thrombozyten", "Blutplättchen", "Plättchen", "Thrombozyt"],
    nicht: ["penie"],
    befund: ["Kleine, violette Körnchen zwischen den Erythrozyten", "Ohne Kern"],
    merke: "Pseudothrombozytopenie: EDTA lässt Plättchen verklumpen. Mit Citrat- oder ThromboExact-Röhrchen wiederholen.",
    dd: "Farbniederschlag, Malariaringe auf Erythrozyten, Mikroorganismen",
    mehr: "Normal sind 150.000 bis 400.000 pro µl, die Lebensdauer beträgt 7 bis 10 Tage. Plättchen haften über Glykoprotein Ib an von-Willebrand-Faktor und verbinden sich über IIb/IIIa mit Fibrinogen. ASS hemmt die Cyclooxygenase für die ganze Lebenszeit der Zelle, Clopidogrel den P2Y12-Rezeptor. Fällt die Zahl fünf bis zehn Tage nach Heparin um mehr als die Hälfte, an HIT II denken: Heparin stoppen, Argatroban geben."
  },
  {
    id: "plasmazellen", fach: "Hämatologie", loesung: "Plasmazellen (Plasmozytom)",
    auch: ["Plasmazellen", "Plasmozytom", "Multiples Myelom", "Plasmazelle", "Plasmazellmyelom"],
    befund: ["Viele ovale Zellen mit randständigem Kern", "Radspeichenartiges Chromatin, heller Hof neben dem Kern"],
    merke: "Kern am Rand, Radspeichen, heller Hof (Golgi-Apparat): Plasmazelle.",
    dd: "Lymphoplasmozytisches Lymphom, Lymphozyten, Melanom, neuroendokriner Tumor",
    mehr: "Plasmazellen reifen aus B-Zellen und bilden Antikörper, ihr Marker ist CD138. Ein einzelner Herd heißt solitäres Plasmozytom, ab 10 % im Knochenmark plus Organschaden spricht man vom multiplen Myelom (CRAB: Calcium, Niere, Anämie, Knochen). Dichte Haufen reifer Plasmazellen im Gewebe findet man auch bei Syphilis und bei IgG4-assoziierter Krankheit. Klonal sind sie, wenn nur Kappa oder nur Lambda gebildet wird."
  },
  {
    id: "russell-koerperchen", fach: "Hämatologie", loesung: "Russell-Körperchen",
    auch: ["Russell-Körperchen", "Russell bodies", "Dutcher-Körperchen", "Russell", "Russell-Körper"],
    befund: ["Dichtes Infiltrat aus Plasmazellen", "Kugelige, glasig rosa Einschlüsse"],
    merke: "Russell liegt im Plasma, Dutcher scheinbar im Kern. Beides ist gestautes Immunglobulin.",
    dd: "Erythrozyten, Councilman-Körperchen, Mallory-Körperchen",
    mehr: "Die Zelle bildet mehr Antikörper, als sie ausschleusen kann, das Eiweiß staut sich im endoplasmatischen Retikulum. Eine mit Trauben solcher Kugeln gefüllte Zelle heißt Mott-Zelle. Russell-Körperchen kommen auch bei chronischer Entzündung vor, etwa in der Magenschleimhaut mit Helicobacter. Dutcher-Körperchen sprechen eher für eine Neoplasie, typisch für den Morbus Waldenström mit IgM und MYD88-Mutation."
  },
  {
    id: "gaucher", fach: "Hämatologie", loesung: "Morbus Gaucher (Knochenmark)",
    auch: ["Morbus Gaucher", "Gaucher", "Gaucher-Zellen", "Gaucher-Krankheit", "Glukozerebrosidase-Mangel"],
    befund: ["Große, blasse Speicherzellen neben Knochen", "Plasma wirkt wie zerknittertes Papier"],
    merke: "Zerknittertes Seidenpapier: Glukozerebrosidase fehlt, Gen GBA1. Häufigste lysosomale Speicherkrankheit.",
    dd: "Niemann-Pick (schaumig), Pseudo-Gaucher-Zellen bei CML, Histiozytose",
    mehr: "Beim Typ 1 bleibt das Gehirn verschont: große Milz und Leber, Anämie, Thrombopenie, Knochenkrisen und Kolbenform des Femurs (Erlenmeyer-Kolben). Er ist bei aschkenasischen Juden gehäuft. Typ 2 und 3 betreffen das Nervensystem. Diagnose durch Enzymmessung aus Trockenblut und Gentest, Verlauf mit Lyso-Gb1. Behandelt wird mit Enzymersatz (Imiglucerase) oder Substrathemmung (Eliglustat). Schon Träger haben ein höheres Risiko für Parkinson."
  },
  {
    id: "splenomegalie-ct", fach: "Hämatologie", loesung: "Splenomegalie (CT bei CLL)",
    auch: ["Splenomegalie", "Milzvergrößerung", "Vergrößerte Milz", "Große Milz"],
    befund: ["Koronares CT", "Milz reicht weit in den Unterbauch (Pfeile)"],
    merke: "Normale Milz: 4 mal 7 mal 11 cm. Riesenmilz: CML, Myelofibrose, Haarzellleukämie, Malaria, Leishmaniose, Gaucher.",
    dd: "Hepatomegalie, Nierentumor links, retroperitoneales Sarkom",
    mehr: "Ursachen sind Stau (Pfortaderhochdruck), Infekte (EBV), Hämolyse, Leukämien und Lymphome sowie Speicherkrankheiten. Eine große Milz hält Blutzellen zurück (Hypersplenismus): alle Reihen niedrig. Bei Mononukleose mindestens drei bis vier Wochen kein Kontaktsport, weil sie reißen kann. Vor einer Splenektomie gegen Pneumokokken, Meningokokken und Haemophilus impfen, danach bei Fieber sofort Antibiotikum: Es droht die OPSI."
  },
  {
    id: "apl", fach: "Hämatologie", loesung: "Akute Promyelozytenleukämie (AML M3)",
    auch: ["Akute Promyelozytenleukämie", "APL", "AML M3", "Promyelozytenleukämie", "Akute promyelozytäre Leukämie"],
    befund: ["Haufen großer Zellen mit vielen violetten Granula", "Unreife Kerne, teils bohnenförmig"],
    merke: "t(15;17), PML-RARA. Beim ersten Verdacht sofort ATRA geben, nicht auf den Gentest warten.",
    dd: "AML mit Ausreifung, CML, Agranulozytose in der Erholung",
    mehr: "Die Zellen setzen gerinnungsaktive Stoffe frei, deshalb sterben Patienten in den ersten Tagen an Hirnblutung bei DIC. Bündel von Auerstäbchen (Faggot-Zellen) sind typisch. All-trans-Retinsäure löst die Reifungsblockade, mit Arsentrioxid heilt man über 90 % ohne klassische Chemotherapie. Komplikation ist das Differenzierungssyndrom mit Fieber, Luftnot und Infiltraten: sofort Dexamethason. Thrombozyten und Fibrinogen hoch halten."
  },
  {
    id: "mycosis-fungoides", fach: "Hämatologie", loesung: "Mycosis fungoides (Tumorstadium)",
    auch: ["Mycosis fungoides", "Kutanes T-Zell-Lymphom", "CTCL", "T-Zell-Lymphom der Haut"],
    befund: ["Ulzerierte, rote Plaque auf veränderter Haut", "Rand erhaben, Maßstab darüber"],
    merke: "„Ekzem“ in badehosenförmiger Verteilung, das über Jahre nicht heilt: biopsieren.",
    dd: "Chronisches Ekzem, Psoriasis, Pyoderma gangraenosum, Plattenepithelkarzinom",
    mehr: "Es ist das häufigste Lymphom der Haut, trotz des Namens kein Pilz. Es läuft über Flecken und Plaques bis zu Tumoren, oft über Jahrzehnte. In der Epidermis sammeln sich atypische CD4-T-Zellen (Pautrier-Mikroabszesse). Oft sind mehrere Biopsien nötig. Frühe Stadien behandelt man mit Steroiden, PUVA oder UVB, spätere mit Bexaroten, Bestrahlung, Mogamulizumab oder Brentuximab. Die leukämische Form heißt Sézary-Syndrom."
  },
  {
    id: "langerhans-histiozytose", fach: "Hämatologie", loesung: "Langerhans-Zell-Histiozytose",
    auch: ["Langerhans-Zell-Histiozytose", "Langerhanszell-Histiozytose", "LCH", "Histiozytose X", "Eosinophiles Granulom", "Histiocytosis X"],
    befund: ["Blasse Zellen mit gefurchten Kernen", "Dazwischen viele eosinophile Granulozyten"],
    merke: "Kaffeebohnenkerne, CD1a und Langerin positiv, Birbeck-Granula wie Tennisschläger, oft BRAF V600E.",
    dd: "Rosai-Dorfman-Krankheit, Hodgkin-Lymphom, Osteomyelitis, Ewing-Sarkom",
    mehr: "Am häufigsten sind Kinder mit einzelnen Löchern im Schädel oder einem platten Wirbel (Vertebra plana) betroffen. Säuglinge haben einen Ausschlag wie Kopfgneis, der nicht heilt. Ist die Hypophyse beteiligt, entsteht ein Diabetes insipidus. Bei Erwachsenen gibt es eine Lungenform mit Zysten bei Rauchern, dort hilft Rauchstopp. Einzelne Herde ausräumen oder Steroid spritzen, bei mehreren Organen Vinblastin plus Prednison oder BRAF-Hemmer."
  },
  {
    id: "hb-sc", fach: "Hämatologie", loesung: "Hämoglobin-SC-Krankheit",
    auch: ["Hämoglobin-SC-Krankheit", "HbSC", "HbSC-Krankheit", "Hämoglobin SC", "Hämoglobin C", "Sichelzell-Hämoglobin-C-Krankheit"],
    befund: ["Viele Targetzellen", "Dichte, längliche oder kantige Zellen, einzelne wie gefaltete Taschen"],
    merke: "HbS: Glutamat zu Valin. HbC: Glutamat zu Lysin, beide an Position 6 der Beta-Kette.",
    dd: "Homozygote Sichelzellkrankheit, Beta-Thalassämie, Lebererkrankung (nur Targetzellen)",
    mehr: "Die Betroffenen haben von einem Elternteil HbS, vom anderen HbC. Die Anämie ist milder als bei HbSS, die Milz bleibt oft bis ins Erwachsenenalter groß. Dafür sind Netzhautschäden (proliferative Retinopathie) und Hüftkopfnekrosen häufiger. Daher jährlich zum Augenarzt. Diagnose mit Hämoglobin-Elektrophorese oder HPLC. Bei Schmerzkrisen Opioid, Flüssigkeit und Sauerstoff bei Sättigung unter etwa 92 %, akutes Thoraxsyndrom ausschließen."
  },
  {
    id: "sezary-zelle", fach: "Hämatologie", loesung: "Sézary-Zelle",
    auch: ["Sézary-Zelle", "Sézary-Syndrom", "Sezary", "Sézary", "Sézary-Zellen"],
    befund: ["Große lymphatische Zelle im Blut", "Kern gefurcht wie die Windungen des Gehirns"],
    merke: "Erythrodermie, Lymphknoten und Sézary-Zellen im Blut: leukämisches kutanes T-Zell-Lymphom.",
    dd: "Monozyt, Prolymphozyt, ATLL-Zelle (Kleeblattkern, HTLV-1), aktivierter Lymphozyt",
    mehr: "Der Kern heißt cerebriform. Die Zellen sind CD4-positiv und verlieren oft CD7 und CD26, das prüft man mit der Durchflusszytometrie. Gefordert sind mindestens 1000 Zellen pro µl und ein klonaler T-Zell-Rezeptor. Die Patienten sind am ganzen Körper rot, quälend juckend, Handflächen und Sohlen sind verhornt. Behandelt wird mit extrakorporaler Photopherese, Bexaroten, Interferon und Mogamulizumab. Die meisten sterben an Infektionen."
  },
  {
    id: "stomatozyten", fach: "Hämatologie", loesung: "Stomatozyten",
    auch: ["Stomatozyten", "Stomatozytose", "Mundzellen", "Fischmaulzellen", "Stomatozyt"],
    befund: ["Erythrozyten mit schlitzförmiger Aufhellung", "Sehen aus wie Münder"],
    merke: "Schlitz statt runder Mitte: Alkohol, Lebererkrankung oder erbliche Störung der Membran.",
    dd: "Trocknungsartefakt, Targetzellen, Kugelzellen",
    mehr: "Einzelne Stomatozyten sind oft ein Artefakt oder kommen von Alkohol. Bei erblichen Formen lässt die Membran Natrium und Kalium durch. Die dehydrierte Form (Xerozytose, Gen PIEZO1) führt zu Hämolyse und Eisenüberladung. Wichtig: Nach Entfernung der Milz drohen dabei schwere Thrombosen, deshalb vor einer Splenektomie immer von der Kugelzellanämie abgrenzen. Fehlen alle Rhesus-Antigene (Rh-null), sieht man sie ebenfalls."
  },
  {
    id: "may-hegglin", fach: "Hämatologie", loesung: "May-Hegglin-Anomalie (MYH9-Erkrankung)",
    auch: ["May-Hegglin-Anomalie", "May-Hegglin", "MYH9-Erkrankung", "MYH9", "Döhle-Körperchen", "Riesenthrombozyten"],
    befund: ["Granulozyt mit blassblauem Einschluss im Plasma", "Sehr große Thrombozyt daneben"],
    merke: "Trias: Thrombopenie, Riesenplättchen, blaue Einschlüsse in Granulozyten. Gen MYH9.",
    dd: "ITP, Bernard-Soulier-Syndrom, echte Döhle-Körperchen bei Infekt",
    mehr: "Der Erbgang ist autosomal-dominant. Weil die Plättchen fast so groß wie Erythrozyten sind, zählt das Gerät sie nicht mit und die Zahl wirkt zu niedrig. Die Blutungsneigung ist meist gering. Oft wird fälschlich eine ITP behandelt, mit Steroiden oder sogar Splenektomie. Je nach Mutation kommen Innenohrschwerhörigkeit, Nierenversagen und Katarakt dazu. Beim Bernard-Soulier-Syndrom fehlt Glykoprotein Ib, die Einschlüsse fehlen dort."
  },
  {
    id: "echinozyten", fach: "Hämatologie", loesung: "Echinozyten (Stechapfelform)",
    auch: ["Echinozyten", "Stechapfelform", "Burr cells", "Stechapfelzellen", "Echinozyt", "Burr-Zellen"],
    nicht: ["akantho"],
    befund: ["Drei Erythrozyten im Rasterelektronenmikroskop", "Gleichmäßig verteilte, kurze Stacheln"],
    merke: "Echinozyten: viele gleiche Stacheln, Urämie oder Artefakt. Akanthozyten: wenige ungleiche, Leberzirrhose.",
    dd: "Akanthozyten, Fragmentozyten, Sichelzellen",
    mehr: "Alte Blutproben und langsame Trocknung sind die häufigste Ursache, dann sieht man sie überall im Ausstrich. Echte Echinozyten findet man bei Niereninsuffizienz, Pyruvatkinasemangel und nach Verbrennungen. Die Form ist umkehrbar. In Blutkonserven nehmen sie mit der Lagerung zu, dabei steigt auch das Kalium. Akanthozyten sind starr verformt und kommen bei schwerer Leberzirrhose, Abetalipoproteinämie und Neuroakanthozytose vor."
  },

  // ---------------------------------------------------------- Gastroenterologie & Endoskopie
  {
    id: "magen-malt", fach: "Gastroenterologie & Endoskopie", loesung: "MALT-Lymphom des Magens",
    auch: ["MALT-Lymphom", "MALT-Lymphom des Magens", "Magenlymphom", "Marginalzonenlymphom", "MALTom"],
    befund: ["Endoskopie des Magens", "Unregelmäßiges, blutig belegtes Ulkus mit aufgeworfenem Rand"],
    merke: "Helicobacter-Eradikation allein heilt etwa drei Viertel der frühen MALT-Lymphome.",
    dd: "Magenkarzinom, peptisches Ulkus, GIST, diffuses großzelliges B-Zell-Lymphom",
    mehr: "Der Magen hat normal kein lymphatisches Gewebe, erst die chronische Infektion mit Helicobacter pylori lässt es entstehen. Daraus wächst ein niedrigmalignes B-Zell-Lymphom. Mit der Translokation t(11;18) wirkt die Eradikation schlecht. Bleibt der Tumor, bestrahlt man, bei großer Ausdehnung gibt man Rituximab. Ähnliche Lymphome entstehen bei Sjögren-Syndrom in der Parotis und bei Hashimoto in der Schilddrüse."
  },

  // ---------------------------------------------------------- Neuroradiologie
  {
    id: "adem", fach: "Neuroradiologie", loesung: "Akute disseminierte Enzephalomyelitis (ADEM)",
    auch: ["ADEM", "Akute disseminierte Enzephalomyelitis", "Akute demyelinisierende Enzephalomyelitis", "Postinfektiöse Enzephalomyelitis"],
    befund: ["Zwei FLAIR-Schichten", "Viele große, unscharfe helle Herde in Mark und tiefen Kernen beidseits"],
    merke: "ADEM: Kind, nach Infekt, ein Schub, Bewusstseinsstörung. MS: junge Frau, mehrere Schübe, wacher Kopf.",
    dd: "Multiple Sklerose, Vaskulitis, PML, Metastasen, MOGAD",
    mehr: "Die Entzündung beginnt wenige Tage bis vier Wochen nach einem Virusinfekt, sehr selten nach einer Impfung. Alle Herde sind etwa gleich alt und nehmen oft gemeinsam Kontrastmittel auf. Im Liquor findet man Zellen, oligoklonale Banden meist nur vorübergehend. Bei Kindern haben viele Antikörper gegen MOG. Behandelt wird mit Methylprednisolon hoch dosiert, danach Immunglobuline oder Plasmapherese. Die meisten erholen sich gut."
  },
  {
    id: "avm-makro", fach: "Neuroradiologie", loesung: "Arteriovenöse Malformation (Hirnpräparat)",
    auch: ["Arteriovenöse Malformation", "AVM", "Zerebrale AVM", "Hirnangiom", "Angiom", "Arteriovenöses Angiom"],
    befund: ["Frontalschnitt durch das Gehirn", "Eine Hemisphäre durchsetzt von vielen Gefäßlöchern"],
    merke: "Nidus ohne Kapillarbett dazwischen. Blutungsrisiko etwa 2 bis 4 % pro Jahr.",
    dd: "Kavernom, Hämangioblastom, Glioblastom, DVA (harmlos)",
    mehr: "Junge Menschen fallen mit Hirnblutung, epileptischen Anfällen oder Kopfschmerz auf. Im MRT sieht man geschlängelte schwarze Flusslücken, die Einzelheiten zeigt die Katheterangiographie mit früh gefüllten Venen. Größe, Lage in wichtigen Arealen und tiefer Abfluss ergeben den Spetzler-Martin-Grad. Mittel sind Operation, Embolisation und Radiochirurgie. Bei nie gebluteten AVM ist Abwarten oft nicht schlechter. Mehrere AVM: Morbus Osler."
  },
  {
    id: "pml", fach: "Neuroradiologie", loesung: "Progressive multifokale Leukenzephalopathie (PML)",
    auch: ["PML", "Progressive multifokale Leukenzephalopathie", "Progressive multifokale Leukoenzephalopathie", "JC-Virus"],
    befund: ["T2-Bild mit hellen, fleckigen Arealen im Marklager", "Kaum Schwellung, reicht bis an die Rinde (U-Fasern)"],
    merke: "Natalizumab oder HIV plus neue Ausfälle: JC-Virus im Liquor suchen.",
    dd: "Multiple Sklerose, Toxoplasmose (Ringe), ZNS-Lymphom, HIV-Enzephalopathie",
    mehr: "Das JC-Virus tragen mehr als die Hälfte der Erwachsenen in der Niere, ohne es zu merken. Bei gestörter Abwehr zerstört es Oligodendrozyten. Es folgen Lähmung, Sehstörung und Wesensänderung ohne Fieber. Die Herde drängen nichts weg und nehmen kaum Kontrastmittel auf. Ein Mittel gegen das Virus gibt es nicht, man stellt die Abwehr wieder her: Natalizumab absetzen und auswaschen, bei HIV antiretroviral behandeln. Danach droht IRIS."
  },
  {
    id: "myelitis-transversa", fach: "Neuroradiologie", loesung: "Transverse Myelitis",
    auch: ["Transverse Myelitis", "Myelitis transversa", "Myelitis", "Querschnittsmyelitis", "Querschnittmyelitis"],
    befund: ["Sagittales T2-Bild der Brustwirbelsäule", "Längliches helles Signal im Rückenmark, keine Kompression"],
    merke: "Über drei Wirbelhöhen lang: Neuromyelitis optica, MOGAD oder Lupus. Kurz und seitlich: eher MS.",
    dd: "Spinale Ischämie (schlagartig), Rückenmarkkompression, B12-Mangel (hinten), Tumor",
    mehr: "Über Stunden bis Tage kommen Schwäche der Beine, ein Gefühlsniveau am Rumpf und Blasenstörung. Zuerst schließt das MRT eine Kompression aus, denn die wäre ein Fall für die Operation. Danach Liquor, Antikörper gegen Aquaporin-4 und MOG, Borrelien, Syphilis, HIV. Therapie ist Methylprednisolon 1 g am Tag für drei bis fünf Tage, bei fehlender Wirkung früh Plasmapherese. Etwa ein Drittel erholt sich gut, ein Drittel mäßig, ein Drittel kaum."
  },
  {
    id: "ald", fach: "Neuroradiologie", loesung: "X-chromosomale Adrenoleukodystrophie",
    auch: ["Adrenoleukodystrophie", "ALD", "X-ALD", "Adrenoleukodystrophie X-chromosomal", "Lorenzos Öl"],
    befund: ["T2-Bild, helles Signal beidseits hinten im Marklager", "Symmetrisch, über den Balken verbunden"],
    merke: "Junge mit neuen Schulproblemen und brauner Haut: überlangkettige Fettsäuren messen.",
    dd: "Metachromatische Leukodystrophie, PRES, Morbus Krabbe, PML",
    mehr: "Das Gen ABCD1 baut einen Transporter der Peroxisomen, fehlt er, stauen sich überlangkettige Fettsäuren. Sie schädigen Myelin und Nebenniere. Jungen zwischen vier und zehn Jahren verlieren rasch Sehen, Hören und Gehen. Jeder Junge mit Morbus Addison braucht deshalb diesen Test. Früh hilft die Stammzelltransplantation, Hydrocortison ersetzt die Nebenniere. Bei Erwachsenen kommt es zur langsamen Spastik der Beine. Der Film „Lorenzos Öl“ erzählt davon."
  },
  {
    id: "toxoplasmose-mrt", fach: "Neuroradiologie", loesung: "Zerebrale Toxoplasmose",
    auch: ["Zerebrale Toxoplasmose", "Toxoplasmose", "ZNS-Toxoplasmose", "Hirntoxoplasmose", "Toxoplasma gondii"],
    befund: ["FLAIR-Bild mit rundlichem Herd rechts okzipital", "Helles Ödem darum herum"],
    merke: "HIV mit CD4 unter 100 und Ringherd: Toxoplasmose probatorisch behandeln, nach zwei Wochen MRT.",
    dd: "ZNS-Lymphom (EBV im Liquor), Hirnabszess, Metastase, Tuberkulom, PML",
    mehr: "Toxoplasma gondii kommt aus rohem Fleisch oder Katzenkot. Die ruhende Infektion flammt bei schwacher Abwehr auf, meist mit mehreren ringförmigen Herden an Stammganglien und Mark-Rinden-Grenze. Therapie: Pyrimethamin plus Sulfadiazin plus Folinsäure, alternativ Cotrimoxazol. Cotrimoxazol verhindert den Ausbruch. Bei einer Erstinfektion in der Schwangerschaft drohen dem Kind Hydrozephalus, Verkalkungen und Chorioretinitis."
  },
  {
    id: "lissenzephalie", fach: "Neuroradiologie", loesung: "Lissenzephalie",
    auch: ["Lissenzephalie", "Lissencephalie", "Agyrie", "Glattes Gehirn", "Agyrie-Pachygyrie"],
    befund: ["Glatte Hirnoberfläche fast ohne Windungen", "Dicke Rinde, Sylvische Furche flach, Form einer Acht"],
    merke: "Die Nervenzellen wandern zwischen der 12. und 16. Woche nicht bis zur Rinde. Gene LIS1 und DCX.",
    dd: "Normales Frühgeborenes (Hirn noch glatt), Polymikrogyrie, Bandheterotopie",
    mehr: "Betroffene Kinder haben schwere Entwicklungsstörung, Muskelhypotonie und schwer behandelbare Epilepsie, oft West-Syndrom. Mit auffälligem Gesicht und Deletion 17p13.3 heißt es Miller-Dieker-Syndrom. DCX liegt auf dem X-Chromosom: Jungen haben eine Lissenzephalie, Mädchen eine zweite Rinde unter der ersten („double cortex“). Die Diagnose stellt das MRT, danach folgt die genetische Beratung."
  },
  {
    id: "schizenzephalie", fach: "Neuroradiologie", loesung: "Schizenzephalie",
    auch: ["Schizenzephalie", "Schizencephalie", "Spalthirn", "Open-lip-Schizenzephalie"],
    befund: ["Breiter, liquordichter Spalt vom Ventrikel bis zur Oberfläche", "Im CT dunkel wie Wasser"],
    merke: "Der Spalt ist von grauer Substanz ausgekleidet. Bei der Porenzephalie ist er es nicht.",
    dd: "Porenzephale Zyste, Arachnoidalzyste, alter Mediainfarkt",
    mehr: "Man unterscheidet geschlossene Lippen (Spaltränder berühren sich) und offene Lippen wie hier. Ursachen sind Infektion mit CMV, Durchblutungsstörung im zweiten Trimenon, Drogen und selten Gene wie EMX2. Es folgen Halbseitenlähmung, Epilepsie und Entwicklungsverzögerung, bei beidseitigen Spalten schwer. Oft fehlt das Septum pellucidum, dann an die septooptische Dysplasie mit Hypophysenschwäche denken. Behandelt werden Anfälle und Spastik."
  },
  {
    id: "polymikrogyrie", fach: "Neuroradiologie", loesung: "Polymikrogyrie",
    auch: ["Polymikrogyrie", "Polymicrogyrie", "Perisylvische Polymikrogyrie"],
    befund: ["Koronares MRT mit umgekehrtem Kontrast", "Rinde stellenweise verdickt mit vielen kleinen, unregelmäßigen Windungen"],
    merke: "Zu viele, zu kleine Windungen. Häufigste erworbene Ursache ist eine CMV-Infektion in der Schwangerschaft.",
    dd: "Pachygyrie (wenige breite Windungen), fokale kortikale Dysplasie, Heterotopie",
    mehr: "Die Störung entsteht spät in der Rindenentwicklung. Am häufigsten liegt sie um die Sylvische Furche, dann haben die Kinder Schluck- und Sprechstörungen, dazu Epilepsie. Man braucht dünne MRT-Schichten, sonst wirkt die Rinde nur dick. Weil CMV die wichtigste Ursache ist, prüft man das Trockenblut vom Neugeborenenscreening nach und testet das Gehör. Auch Gene wie TUBB2B und die Mikrodeletion 22q11 kommen vor."
  },
  {
    id: "dai", fach: "Neuroradiologie", loesung: "Diffuse axonale Schädigung (Schertrauma)",
    auch: ["Diffuse axonale Schädigung", "Schertrauma", "Diffuser Axonschaden", "DAI", "Axonale Scherverletzung", "Diffuses axonales Trauma"],
    befund: ["Vier MRT-Sequenzen drei Tage nach Motorradunfall", "Kleine Herde in Marklager und Balken"],
    merke: "Patient im Koma, CT fast normal: an Scherverletzung denken und MRT mit SWI oder T2* machen.",
    dd: "Fettembolie (Starfield), Kontusion, zerebrale Mikroangiopathie",
    mehr: "Beim abrupten Abbremsen mit Drehung reißen Nervenfasern. Typische Orte sind die Mark-Rinden-Grenze (Grad 1), der Balken (Grad 2) und der Hirnstamm (Grad 3). Blutungen findet am besten die suszeptibilitätsgewichtete Sequenz, viele Herde bluten aber nicht. Eine Operation gibt es nicht, man behandelt den Hirndruck. Je mehr Hirnstamm betroffen ist, desto schlechter ist die Aussicht. Beim Säugling an Schütteltrauma denken."
  },
  {
    id: "moyamoya", fach: "Neuroradiologie", loesung: "Moyamoya-Erkrankung",
    auch: ["Moyamoya", "Moyamoya-Erkrankung", "Moya-Moya", "Moyamoya-Krankheit", "Moyamoya-Syndrom"],
    befund: ["Zwei MR-Angiographien im Vergleich", "Links fehlen die kräftigen Hauptgefäße, stattdessen feine Kollateralen"],
    merke: "Moyamoya ist japanisch für Rauchwolke. So sehen die feinen Umgehungsgefäße aus.",
    dd: "Vaskulitis, Arteriosklerose, Dissektion, Vasokonstriktionssyndrom (RCVS)",
    mehr: "Die Enden beider Karotiden verschließen sich langsam. Kinder bekommen Schlaganfälle oder TIA, oft ausgelöst durch Schreien, Pusten oder Weinen, weil das Atmen den CO2-Wert senkt und Gefäße sich verengen. Erwachsene bluten eher. Gehäuft ist es in Ostasien (RNF213) und als Syndrom bei Trisomie 21, Neurofibromatose 1 und Sichelzellkrankheit. ASS und ein Bypass von der Schläfenarterie auf die A. cerebri media beugen Infarkten vor."
  },
  {
    id: "balkenagenesie", fach: "Neuroradiologie", loesung: "Balkenagenesie",
    auch: ["Balkenagenesie", "Balkenmangel", "Agenesie des Corpus callosum", "Corpus-callosum-Agenesie", "Agenesie des Balkens"],
    befund: ["Drei sagittale MRT-Bilder zum Vergleich", "Bei vollständiger Agenesie fehlt der Bogen des Balkens"],
    merke: "Axial liegen die Seitenventrikel parallel wie Rennwagen, koronar wie ein Stierkopf.",
    dd: "Balkenhypoplasie, Holoprosenzephalie, Zustand nach Balkendurchtrennung",
    mehr: "Der Balken entsteht zwischen der 8. und 20. Woche von vorn nach hinten. Fehlt er, laufen die Fasern als Probst-Bündel parallel zum Spalt. Isoliert entwickeln sich etwa drei Viertel der Kinder normal oder fast normal, mit weiteren Fehlbildungen ist die Aussicht schlechter. Ursachen sind Gene, Alkohol in der Schwangerschaft und Stoffwechselkrankheiten. Das Aicardi-Syndrom trifft Mädchen: Balkenmangel, infantile Spasmen und Löcher in der Netzhaut."
  },
  {
    id: "hippocampussklerose", fach: "Neuroradiologie", loesung: "Hippocampussklerose",
    auch: ["Hippocampussklerose", "Ammonshornsklerose", "Mesiale temporale Sklerose", "Hippokampussklerose", "Mesiale Temporalsklerose"],
    befund: ["Koronares MRT, beide Hippocampi umrandet", "Einer kleiner und signalreicher"],
    merke: "Häufigste Ursache fokaler Epilepsie bei Erwachsenen. Die Operation wirkt besser als weitere Medikamente.",
    dd: "Niedriggradiges Gliom, Autoimmunenzephalitis, Zustand nach Status epilepticus",
    mehr: "Typisch sind Anfälle, die mit einem aufsteigenden Gefühl aus dem Magen oder Déjà-vu beginnen. Dann starrt der Patient, schmatzt und nestelt und erinnert sich nicht. Viele hatten als Kleinkind lange Fieberkrämpfe. Wirken zwei passende Medikamente nicht, gilt die Epilepsie als therapieresistent, dann sofort an ein Zentrum überweisen. Nach der Resektion werden zwei Drittel anfallsfrei. Vorher prüft man, wo Sprache und Gedächtnis liegen."
  },
  {
    id: "schaedelbasisfraktur", fach: "Neuroradiologie", loesung: "Schädelbasisfraktur (Felsenbein)",
    auch: ["Schädelbasisfraktur", "Felsenbeinfraktur", "Schädelbasisbruch", "Laterobasale Fraktur", "Fraktur des Os temporale", "Schläfenbeinfraktur"],
    befund: ["CT im Knochenfenster", "Bruchlinie im linken Schläfenbein (Pfeil), verschattete Mastoidzellen"],
    merke: "Brillenhämatom, Battle-Zeichen, Blut oder Liquor aus Nase und Ohr. Keine Magensonde durch die Nase.",
    dd: "Sutur (gezähnelt, symmetrisch), Mastoiditis, Gefäßkanal",
    mehr: "Liquor erkennt man an Beta-2-Transferrin oder Beta-Trace-Protein. Längsbrüche des Felsenbeins zerreißen oft Trommelfell und Gehörknöchelchen: Schallleitungsstörung. Querbrüche treffen Innenohr und N. facialis: Taubheit, Schwindel, Lähmung. Tritt die Fazialisparese sofort auf, erwägt man die Operation, tritt sie später auf, hilft Kortison. Die meisten Liquorfisteln schließen sich binnen einer Woche, sonst droht Meningitis."
  },
  {
    id: "kontusion", fach: "Neuroradiologie", loesung: "Hirnkontusion",
    auch: ["Hirnkontusion", "Kontusionsblutung", "Kontusionsblutungen", "Hirnprellung", "Contusio cerebri", "Schädel-Hirn-Trauma"],
    befund: ["Fleckige, helle Blutungen im linken Stirnlappen", "Dunkler Ödemsaum darum"],
    merke: "Kontusionen wachsen. Nach 6 bis 24 Stunden noch einmal ein CT, früher bei Verschlechterung.",
    dd: "Hypertensive Blutung, Metastasen, hämorrhagischer Infarkt",
    mehr: "Das Gehirn prallt gegen den rauen Boden der vorderen und mittleren Schädelgrube, deshalb liegen die Herde an Stirn- und Schläfenpol, oft gegenüber der Aufprallstelle (Contre-coup). Das Bild ähnelt Salz und Pfeffer. GCS unter 9 bedeutet schweres Trauma: intubieren, systolisch über 110 mmHg halten, Sauerstoff sichern, Oberkörper 30 Grad hoch. Antikoagulation umkehren. Steroide schaden beim Schädel-Hirn-Trauma (CRASH-Studie)."
  },
  {
    id: "pkan", fach: "Neuroradiologie", loesung: "PKAN (Augen des Tigers)",
    auch: ["PKAN", "Pantothenatkinase-assoziierte Neurodegeneration", "Hallervorden-Spatz", "Auge des Tigers", "Tigerauge", "Eye of the tiger", "NBIA", "Tigeraugenzeichen"],
    befund: ["T2-Bild auf Höhe der Stammganglien", "Dunkler Globus pallidus mit hellem Fleck in der Mitte, beidseits"],
    merke: "Tigerauge im Globus pallidus: PANK2-Mutation, eine Krankheit mit Eisen im Gehirn.",
    dd: "Morbus Wilson, Kohlenmonoxidvergiftung, Kernikterus, Multisystematrophie",
    mehr: "Meist beginnt es vor dem sechsten Lebensjahr mit Dystonie, Stürzen, Sprechstörung und Retinitis pigmentosa. Eisen macht das Pallidum in T2 dunkel, die helle Mitte ist geschädigtes Gewebe. Der frühere Name ehrte Julius Hallervorden und Hugo Spatz. Beide forschten an Gehirnen von Opfern der NS-„Euthanasie“, deshalb benennt man die Krankheit heute nach dem Enzym. Behandelt werden die Symptome, etwa mit Baclofen oder tiefer Hirnstimulation."
  },
  {
    id: "zervikale-myelopathie", fach: "Neuroradiologie", loesung: "Zervikale Myelopathie",
    auch: ["Zervikale Myelopathie", "Zervikale Spinalkanalstenose", "Spondylotische Myelopathie", "Cervikale Myelopathie", "Rückenmarkkompression", "Spinalkanalstenose der HWS", "Halsmarkkompression"],
    befund: ["Sagittales T2-Bild der Halswirbelsäule", "Enge des Kanals bei C6/C7, helles Signal im Mark"],
    merke: "Ungeschickte Hände und unsicherer Gang ohne viel Schmerz: Halsmark untersuchen.",
    dd: "Multiple Sklerose, ALS, B12-Mangel, Syringomyelie",
    mehr: "Bandscheiben und Knochenzacken engen das Rückenmark langsam ein. In Höhe der Enge sind Reflexe schwach, darunter gesteigert, mit positivem Hoffmann- und Babinski-Zeichen. Beim Beugen des Kopfes schießt ein Stromschlag in den Rücken (Lhermitte). Knöpfe schließen und Schreiben fallen schwer. Bei deutlichen oder zunehmenden Ausfällen operiert man bald, denn Verlorenes kommt oft nicht zurück. Nach einem Sturz droht das zentrale Marksyndrom."
  },
  {
    id: "lakunaer", fach: "Neuroradiologie", loesung: "Lakunäre Infarkte",
    auch: ["Lakunäre Infarkte", "Lakunärer Infarkt", "Lakunen", "Lakune", "Lakunärer Schlaganfall"],
    befund: ["CT mit zwei kleinen dunklen Stellen in den Stammganglien (markiert)", "Zusätzlich älterer Defekt links außen"],
    merke: "Kleiner als 15 mm, tief gelegen. Ursache ist der Bluthochdruck, nicht das Vorhofflimmern.",
    dd: "Virchow-Robin-Räume, Embolie, Multiple Sklerose",
    mehr: "Verschlossen sind kleine Endarterien, etwa die Aa. lenticulostriatae. Klassische Bilder: rein motorische Halbseitenlähmung (Capsula interna), rein sensibel (Thalamus), ataktische Hemiparese, Dysarthrie mit ungeschickter Hand. Aphasie, Neglect und Gesichtsfeldausfall fehlen, denn die Rinde ist verschont. Viele Lakunen führen zu vaskulärer Demenz mit kleinschrittigem Gang. Blutdruck senken, Statin, ASS. Im Akutfall gilt das Lysefenster genauso."
  },
  {
    id: "tarlov", fach: "Neuroradiologie", loesung: "Tarlov-Zysten (perineurale Zysten)",
    auch: ["Tarlov-Zyste", "Tarlov-Zysten", "Perineurale Zyste", "Perineuralzyste", "Wurzeltaschenzyste", "Sakrale Wurzelzyste"],
    befund: ["Sagittales T2-Bild der Lendenwirbelsäule", "Mehrere helle, glatte, liquorgleiche Zysten im Sakralkanal"],
    merke: "Fast immer Zufallsbefund bei S2 und S3. Die Schmerzen kommen meist von etwas anderem.",
    dd: "Anteriore Meningozele, Schwannom, Synovialzyste, Ovarialzyste",
    mehr: "Die Zysten liegen an der hinteren Nervenwurzel nahe dem Spinalganglion und enthalten Liquor. Man findet sie bei bis zu 5 % der Menschen. Große Zysten können den Knochen ausdünnen und selten Schmerzen beim Sitzen, Gefühlsstörungen im Reithosenbereich oder Blasenprobleme machen. Bevor man an der Zyste behandelt, schließt man Bandscheibenvorfall und Iliosakralgelenk aus. Punktion und Operation haben Nebenwirkungen und Rückfälle."
  },
  {
    id: "kavernom", fach: "Neuroradiologie", loesung: "Kavernom",
    auch: ["Kavernom", "Zerebrales Kavernom", "Kavernöses Hämangiom", "Kavernöse Malformation"],
    befund: ["Sechs MRT-Sequenzen desselben Herdes", "Kern wie Popcorn, dunkler Rand aus Eisen, in SWI viel größer"],
    merke: "Popcorn mit schwarzem Saum im MRT, in der Angiographie unsichtbar.",
    dd: "AVM (Flusslücken), hämorrhagische Metastase, Amyloidangiopathie, Oligodendrogliom",
    mehr: "Kavernome sind Knäuel weiter Bluträume ohne Hirngewebe dazwischen. Sie fallen durch Anfälle, Blutungen oder zufällig auf. Das Blutungsrisiko liegt unter 1 % pro Jahr, im Hirnstamm und nach einer ersten Blutung höher. Oft liegt eine harmlose venöse Anomalie (DVA) daneben, die man nie mit entfernen darf. Mehrere Kavernome sprechen für die erbliche Form (CCM1 bis 3), dann Familie untersuchen. Operiert wird bei Anfällen oder Blutung an guter Stelle."
  },
  {
    id: "dva", fach: "Neuroradiologie", loesung: "Developmental venous anomaly (DVA)",
    auch: ["DVA", "Developmental venous anomaly", "Venöses Angiom", "Venöse Anomalie", "Entwicklungsbedingte venöse Anomalie", "Kapillares Angiom"],
    befund: ["T1-Bild mit Kontrastmittel", "Kleine Venen laufen sternförmig auf eine Sammelvene zu"],
    merke: "Medusenhaupt im Gehirn: Normvariante, die normales Hirngewebe entwässert. Nicht anfassen.",
    dd: "AVM, Kavernom, Metastase, thrombosierte Rindenvene",
    mehr: "Etwa 2 bis 3 % der Menschen haben eine DVA, damit ist sie die häufigste Gefäßvariante im Gehirn. Sie macht so gut wie nie Beschwerden und blutet kaum. Findet man eine Blutung daneben, steckt meist ein begleitendes Kavernom dahinter, das zeigt die SWI-Sequenz. Wer die Vene verschließt, verursacht einen venösen Infarkt. Eine Kontrolle ist bei typischem Bild nicht nötig, man soll den Patienten beruhigen."
  },
  {
    id: "tethered-cord", fach: "Neuroradiologie", loesung: "Spinaler Dysraphismus (Haarbüschel, Tethered Cord)",
    auch: ["Tethered Cord", "Tethered-Cord-Syndrom", "Spina bifida occulta", "Spinaler Dysraphismus", "Hypertrichose lumbal", "Haarbüschel lumbal", "Faunenschwanz"],
    befund: ["Büschel dunkler Haare über der unteren Wirbelsäule", "Daneben kleines Anhängsel"],
    merke: "Haarbüschel, Lipom, Hämangiom oder tiefes Grübchen in der Mittellinie: Rückenmark untersuchen.",
    dd: "Harmloses Steißgrübchen (nahe am After, unter 5 mm), Becker-Nävus, familiäre Behaarung",
    mehr: "Das Rückenmark ist unten fixiert und wird beim Wachsen gedehnt. Normal endet es bei L1 bis L2, hier tiefer. Zeichen sind Fußfehlstellung, Rückenschmerz, Skoliose, Gangstörung und neue Blasenprobleme beim schon trockenen Kind. Bis etwa vier Monate reicht der Ultraschall, danach MRT. Bei Beschwerden löst man das Filum terminale. Eine Lumbalpunktion ist vorher tabu. Folsäure vor der Schwangerschaft senkt das Risiko für Neuralrohrdefekte."
  },

  // ---------------------------------------------------------- Pathologie & Histologie
  {
    id: "medulloblastom", fach: "Pathologie & Histologie", loesung: "Medulloblastom",
    auch: ["Medulloblastom", "Kleinhirntumor", "Medulloblastoma"],
    befund: ["Dicht gepackte, kleine, blaue Zellen", "Kaum Plasma, viele dunkle Kerne"],
    merke: "Kind mit Nüchternerbrechen, Kopfschmerz und Ataxie: hintere Schädelgrube. Homer-Wright-Rosetten.",
    dd: "Ependymom, pilozytisches Astrozytom, atypischer teratoid-rhabdoider Tumor, Kleinzeller-Metastase",
    mehr: "Es ist der häufigste bösartige Hirntumor im Kindesalter und sitzt im Kleinhirnwurm. Er streut über den Liquor (Abtropfmetastasen), daher MRT der ganzen Wirbelsäule und Liquorzytologie. Molekular gibt es vier Gruppen: WNT hat die beste, Gruppe 3 mit MYC die schlechteste Aussicht, SHH kommt beim Gorlin-Syndrom vor. Therapie: Operation, Bestrahlung des Kopfes und der Wirbelsäule, Chemotherapie. Unter drei Jahren vermeidet man Strahlen."
  },
  {
    id: "haemangioblastom", fach: "Pathologie & Histologie", loesung: "Hämangioblastom",
    auch: ["Hämangioblastom", "Kleinhirn-Hämangioblastom", "Kapilläres Hämangioblastom", "Lindau-Tumor"],
    befund: ["Zellen mit schaumigem, hellem Plasma", "Dichtes Netz feiner Kapillaren"],
    merke: "Zyste mit leuchtendem Knoten im Kleinhirn eines Erwachsenen plus hoher Hämoglobinwert: Hämangioblastom.",
    dd: "Metastase eines klarzelligen Nierenzellkarzinoms, pilozytisches Astrozytom (Kind), Meningeom",
    mehr: "Etwa ein Viertel hat ein Von-Hippel-Lindau-Syndrom (VHL-Gen auf 3p): Netzhautangiome, klarzelliges Nierenkarzinom, Phäochromozytom und Pankreaszysten. Deshalb Gentest anbieten und regelmäßig untersuchen. Der Tumor kann Erythropoetin bilden, daher die Polyglobulie. Von der Nierenmetastase trennen Inhibin (positiv) und PAX8 (negativ). Die Operation heilt, vorher sucht man in der Angiographie die Zuflüsse. Bei VHL gibt es Belzutifan."
  },

  // ---------------------------------------------------------- Auge
  {
    id: "sonnenblumenkatarakt", fach: "Auge", loesung: "Morbus Wilson (Kayser-Fleischer-Ring und Sonnenblumenkatarakt)",
    auch: ["Morbus Wilson", "Sonnenblumenkatarakt", "Kayser-Fleischer-Ring", "Wilson", "Hepatolentikuläre Degeneration", "Kupferspeicherkrankheit"],
    befund: ["Breiter, bräunlicher Ring am Rand der Hornhaut", "Trübung in der Linse mit strahligem Muster"],
    merke: "Kupfer in Descemet-Membran (Ring) und vorderer Linsenkapsel (Sonnenblume). Coeruloplasmin niedrig.",
    dd: "Arcus senilis (weißlich), Chalkosis durch Kupfersplitter, andere Kataraktformen",
    mehr: "Das Gen ATP7B ist defekt, Kupfer gelangt nicht in die Galle. Jugendliche haben eher Leberprobleme, junge Erwachsene Tremor, Dystonie, Sprechstörung und psychische Auffälligkeiten. Den Ring sieht man fast immer, wenn das Gehirn betroffen ist. Weitere Hinweise sind Coombs-negative Hämolyse und niedrige alkalische Phosphatase. Man misst Kupfer im 24-Stunden-Urin. Therapie lebenslang mit Penicillamin, Trientin oder Zink, bei Leberversagen Transplantation."
  },

  // ---------------------------------------------------------- Mikrobiologie & Parasiten
  {
    id: "hiv-rem", fach: "Mikrobiologie & Parasiten", loesung: "HIV-1 (Knospung an einem Lymphozyten)",
    auch: ["HIV", "HIV-1", "HI-Virus", "Humanes Immundefizienz-Virus", "Aids-Virus"],
    befund: ["Eingefärbte Zelloberfläche im Rasterelektronenmikroskop", "Viele winzige, grüne Kugeln knospen aus der Zelle"],
    merke: "gp120 bindet CD4 und CCR5 oder CXCR4, gp41 verschmilzt. Dann reverse Transkriptase, Integrase, Protease.",
    dd: "SARS-CoV-2 (Spikes), Bakterien, Thrombozyten",
    mehr: "HIV ist ein RNA-Virus mit Hülle, 100 bis 120 nm groß. Die akute Phase ähnelt einer Mononukleose, dabei ist die Viruslast sehr hoch. Der Test der vierten Generation sucht Antikörper und p24, nach sechs Wochen ist er sicher. Man behandelt sofort jeden, meist mit zwei NRTI plus Integrasehemmer. Wer unter der Nachweisgrenze liegt, steckt niemanden an. PrEP mit Tenofovir und Emtricitabin schützt vor, PEP binnen 72 Stunden nach dem Kontakt."
  },
  {
    id: "yersinia-pestis", fach: "Mikrobiologie & Parasiten", loesung: "Yersinia pestis (Pesterreger)",
    auch: ["Yersinia pestis", "Pest", "Pesterreger", "Pestbakterien"],
    befund: ["Haufen kurzer, plumper Stäbchen", "Rasterelektronenmikroskop, aus dem Vormagen eines Flohs"],
    merke: "Sicherheitsnadel in der Giemsa-Färbung (Enden dunkler). Nagetier, Rattenfloh, Mensch.",
    dd: "Escherichia coli, Francisella tularensis, Klebsiella",
    mehr: "Bei der Beulenpest schwellen die Lymphknoten in der Leiste schmerzhaft an (Bubo), die Lungenpest geht als Tröpfchen von Mensch zu Mensch und endet unbehandelt fast immer tödlich. Der Schwarze Tod tötete im 14. Jahrhundert etwa ein Drittel der Europäer. Heute gibt es Fälle in Madagaskar, im Kongo und im Südwesten der USA. Behandelt wird mit Gentamicin, Streptomycin oder einem Chinolon, isoliert wird streng. Alexandre Yersin fand den Erreger 1894."
  },
  {
    id: "vibrio-tcbs", fach: "Mikrobiologie & Parasiten", loesung: "Vibrio cholerae auf TCBS-Agar",
    auch: ["Vibrio cholerae", "Cholera", "Vibrionen", "Choleraerreger", "TCBS-Agar"],
    befund: ["Grüner Nährboden", "Glatte, gelbe Kolonien"],
    merke: "Reiswasserstuhl. Choleratoxin aktiviert dauerhaft Gs, cAMP steigt, Chlorid und Wasser strömen aus.",
    dd: "Vibrio parahaemolyticus (grün auf TCBS), Pseudomonas, Staphylokokken auf Mannit-Agar",
    mehr: "Der Erreger ist ein gekrümmtes, gramnegatives Stäbchen mit einer Geißel. Auf TCBS vergärt er Saccharose und färbt den Agar gelb. Die Kranken verlieren bis zu 20 Liter am Tag, haben kein Fieber und kaum Bauchschmerz. Entscheidend ist Flüssigkeit: Trinklösung aus Salz und Zucker, bei Schock Ringer-Laktat. So sinkt die Sterblichkeit von 50 auf unter 1 %. Doxycyclin oder Azithromycin verkürzt nur. John Snow fand 1854 in London die Pumpe als Quelle."
  },
  {
    id: "strongyloides", fach: "Mikrobiologie & Parasiten", loesung: "Strongyloides stercoralis (Zwergfadenwurm)",
    auch: ["Strongyloides stercoralis", "Zwergfadenwurm", "Strongyloidiasis", "Strongyloides"],
    befund: ["Schlanke, gewundene Larve im Stuhl", "Kein Ei, sondern gleich eine Larve"],
    merke: "Vor Steroiden bei Menschen aus den Tropen immer an Strongyloides denken: tödliche Hyperinfektion.",
    dd: "Hakenwurm-Larve (lange Mundhöhle), Pflanzenfasern, Trichinen",
    mehr: "Larven bohren sich durch die Haut der Füße, wandern über Lunge und Rachen in den Dünndarm und können den Menschen immer wieder selbst anstecken. So überlebt der Wurm Jahrzehnte. Zeichen sind Eosinophilie, Bauchschmerz und eine rasch wandernde Quaddel (Larva currens). Unter Prednisolon oder mit HTLV-1 überschwemmen Larven den Körper und bringen Darmbakterien ins Blut. Serologie ist empfindlicher als Stuhl. Ivermectin heilt."
  },
  {
    id: "treponema", fach: "Mikrobiologie & Parasiten", loesung: "Treponema pallidum",
    auch: ["Treponema pallidum", "Treponemen", "Syphilis", "Lues", "Syphiliserreger", "Spirochäten"],
    befund: ["Knäuel langer, korkenzieherartig gewundener Fäden", "Elektronenmikroskop, auf Zellen"],
    merke: "TPPA zeigt den Kontakt und bleibt lebenslang positiv. VDRL oder RPR zeigt die Aktivität.",
    dd: "Borrelien (weitere Windungen), Leptospiren (Enden wie Kleiderhaken)",
    mehr: "Der Erreger lässt sich nicht auf Nährböden züchten und ist in der Gram-Färbung unsichtbar, man sieht ihn im Dunkelfeld. Stadium I: schmerzloses, hartes Ulkus. II: Ausschlag auch an Handflächen, Condylomata lata. III: Gummen, Aortitis. Neurosyphilis gibt es in jedem Stadium. Frühe Syphilis: einmal Benzathin-Penicillin 2,4 Mio. IE, späte dreimal. Kurz nach der Spritze kann Fieber auftreten (Jarisch-Herxheimer-Reaktion). Partner mitbehandeln."
  },
  {
    id: "streptokokken-gram", fach: "Mikrobiologie & Parasiten", loesung: "Streptokokken (Streptococcus pyogenes)",
    auch: ["Streptokokken", "Streptococcus pyogenes", "A-Streptokokken", "Streptokokken der Gruppe A", "Kettenkokken", "Streptococcus"],
    nicht: ["pneumo", "Staph"],
    befund: ["Kugelige Bakterien in Ketten", "Daneben Leukozyten im Eiter"],
    merke: "Ketten: Streptokokken. Haufen: Staphylokokken. Paare: Pneumokokken.",
    dd: "Staphylokokken, Enterokokken, Pneumokokken",
    mehr: "Streptococcus pyogenes ist Katalase-negativ, macht auf Blutagar eine klare Zone (Beta-Hämolyse) und wird durch Bacitracin gehemmt. Er verursacht Angina, Scharlach, Erysipel, nekrotisierende Fasziitis und Toxinschock. Danach können rheumatisches Fieber (nur nach Angina) und Glomerulonephritis (auch nach Hautinfekt) folgen. Resistenz gegen Penicillin gibt es bis heute nicht. Bei schweren Infektionen gibt man Clindamycin dazu, es bremst die Toxine."
  },
  {
    id: "staphylokokken-gram", fach: "Mikrobiologie & Parasiten", loesung: "Staphylokokken (Staphylococcus aureus)",
    auch: ["Staphylokokken", "Staphylococcus aureus", "Haufenkokken", "Staphylococcus", "Grampositive Haufenkokken"],
    nicht: ["Strep"],
    befund: ["Blauviolette Kugeln in unregelmäßigen Haufen", "Wie Weintrauben"],
    merke: "Wächst S. aureus in der Blutkultur, ist das nie eine Verunreinigung: Endokarditis suchen, mindestens 14 Tage i.v.",
    dd: "Streptokokken (Ketten), Micrococcus, koagulasenegative Staphylokokken",
    mehr: "Staphylokokken sind Katalase-positiv, S. aureus zusätzlich Koagulase-positiv. Protein A bindet Antikörper falsch herum. Krankheiten sind Furunkel, Abszess, Osteomyelitis, Endokarditis, Lebensmittelvergiftung nach wenigen Stunden und Toxinschock. Mittel der Wahl ist Flucloxacillin oder Cefazolin. MRSA trägt das Gen mecA mit verändertem Penicillin-Bindeprotein, dann Vancomycin, Daptomycin oder Linezolid. Ein Drittel der Menschen trägt den Keim in der Nase."
  },
  {
    id: "rotavirus", fach: "Mikrobiologie & Parasiten", loesung: "Rotavirus",
    auch: ["Rotavirus", "Rotaviren", "Rota", "Rota-Virus"],
    befund: ["Runde Partikel mit Speichen wie ein Rad", "Schwarze Punkte sind Goldmarkierungen eines Antikörpers"],
    merke: "Rota heißt Rad. Impfung ab der 6. Lebenswoche als Schluckimpfung, danach leicht erhöhtes Risiko für Invagination.",
    dd: "Norovirus (kleiner, unscharf), Adenovirus (Ikosaeder)",
    mehr: "Rotaviren haben elf Stücke doppelsträngiger RNA und gehören zu den Reoviren. Sie sind weltweit die häufigste Ursache schwerer Durchfälle bei Kleinkindern, in armen Ländern sterben daran noch über 100.000 im Jahr. Das Eiweiß NSP4 wirkt wie ein Darmgift. Kinder erbrechen, fiebern und trocknen rasch aus. Man gibt Trinklösung in kleinen Schlucken, notfalls über eine Magensonde. In Deutschland ist der Nachweis meldepflichtig."
  },
  {
    id: "norovirus", fach: "Mikrobiologie & Parasiten", loesung: "Norovirus",
    auch: ["Norovirus", "Noroviren", "Norwalk-Virus", "Noro"],
    befund: ["Kleine, runde Partikel mit unscharfem Rand", "Etwa 30 nm, dicht beieinander"],
    merke: "10 bis 100 Viren reichen für die Ansteckung. Hände waschen und Desinfektion, die „viruzid“ ist.",
    dd: "Rotavirus (größer, Radform), Poliovirus, Hepatitis-A-Virus",
    mehr: "Schwallartiges Erbrechen und Durchfall beginnen nach 12 bis 48 Stunden und enden nach ein bis drei Tagen. Ausbrüche gibt es im Winter in Heimen, Kliniken und auf Schiffen. Kranke bleiben mindestens 48 Stunden nach dem letzten Durchfall isoliert, scheiden das Virus aber noch zwei Wochen aus. Behandelt wird mit Flüssigkeit und Elektrolyten, besonders bei Alten. Wer keine Blutgruppenantigene ausscheidet (Nichtsekretor), ist gegen viele Stämme geschützt."
  },
  {
    id: "helicobacter-rem", fach: "Mikrobiologie & Parasiten", loesung: "Helicobacter",
    auch: ["Helicobacter", "Helicobacter pylori", "H. pylori", "Helicobakter"],
    befund: ["Längliche, leicht gewundene Bakterien", "Elektronenmikroskop"],
    merke: "Urease spaltet Harnstoff und schützt vor Säure. Darauf beruhen Schnelltest und Atemtest.",
    dd: "Campylobacter, Legionellen, Vibrionen",
    mehr: "Die Aufnahme zeigt die verwandte Art Helicobacter bilis. H. pylori lebt im Magen etwa jedes vierten bis dritten Erwachsenen in Deutschland und verursacht Gastritis, Ulkus, Magenkarzinom und MALT-Lymphom. Barry Marshall trank 1984 eine Kultur, um das zu beweisen, 2005 folgte der Nobelpreis. Erste Wahl ist die Vierfachtherapie mit Bismut über 10 bis 14 Tage, frühestens vier Wochen danach prüft man den Erfolg. Antikörper taugen nicht zur Kontrolle."
  },
  {
    id: "talaromyces", fach: "Mikrobiologie & Parasiten", loesung: "Talaromyces marneffei",
    auch: ["Talaromyces marneffei", "Penicillium marneffei", "Talaromykose", "Penicilliose", "Talaromyces"],
    befund: ["Faltige Pilzkolonie von oben", "Kräftig rot"],
    merke: "HIV, Aufenthalt in Südostasien, Papeln mit Delle: roter Farbstoff im Agar, Talaromyces.",
    dd: "Kryptokokkose, Histoplasmose, Serratia (Bakterium mit rotem Farbstoff)",
    mehr: "Früher hieß der Pilz Penicillium marneffei. Er ist dimorph: bei 25 °C Schimmel mit rotem Farbstoff, bei 37 °C Hefe, die sich durch Querteilung statt durch Sprossung vermehrt. Er kommt in Thailand, Vietnam und Südchina vor. Patienten mit weniger als 100 CD4-Zellen haben Fieber, Anämie, große Leber und Milz sowie Hautpapeln, die Dellwarzen gleichen. Therapie: Amphotericin B, danach Itraconazol, dazu die HIV-Behandlung."
  },
  {
    id: "influenza", fach: "Mikrobiologie & Parasiten", loesung: "Influenza-A-Virus",
    auch: ["Influenza-A-Virus", "Influenza", "Influenzavirus", "Grippevirus", "Influenza A", "Grippe"],
    befund: ["Rundliche bis bohnenförmige Partikel", "Dichter Saum aus feinen Stacheln"],
    merke: "Hämagglutinin dockt an, Neuraminidase löst ab. Drift: kleine Änderung. Shift: Tausch ganzer Segmente, Pandemie.",
    dd: "SARS-CoV-2 (weiter stehende Spikes), Parainfluenza, RSV",
    mehr: "Das Virus hat acht RNA-Stücke. Tauschen Vogel- und Menschenvirus im Schwein Stücke aus, entsteht ein neuer Subtyp wie 1918 oder 2009. Die Grippe beginnt schlagartig mit hohem Fieber, Muskelschmerz und trockenem Husten. Gefürchtet ist die zweite Welle durch Pneumokokken oder Staphylokokken. Oseltamivir hilft, wenn es binnen 48 Stunden beginnt, bei schwer Kranken auch später. Die Impfung passt man jedes Jahr an. Kindern kein ASS: Reye-Syndrom."
  },
  {
    id: "adenovirus", fach: "Mikrobiologie & Parasiten", loesung: "Adenovirus",
    auch: ["Adenovirus", "Adenoviren", "Adeno"],
    befund: ["Zwei Partikel mit klar sechseckigem Umriss", "Oberfläche aus vielen Perlen"],
    merke: "Nackt und deshalb zäh: Alkoholische Händedesinfektion muss „viruzid“ sein, sonst wirkt sie nicht.",
    dd: "Herpesvirus (mit Hülle), Papillomavirus (kleiner), Rotavirus",
    mehr: "Das DNA-Virus hat eine Hülle aus 252 Kapsomeren in Ikosaederform. Je nach Typ macht es Halsentzündung mit Bindehautentzündung (Schwimmbad), Lungenentzündung, Durchfall bei Kleinkindern (40 und 41), blutige Blasenentzündung oder die hoch ansteckende Keratoconjunctivitis epidemica (8, 19, 37), die beim Augenarzt übertragen wird. Nach Stammzelltransplantation kann es tödlich verlaufen. Als Genfähre steckt es in Impfstoffen gegen Ebola und COVID-19."
  },
  {
    id: "campylobacter", fach: "Mikrobiologie & Parasiten", loesung: "Campylobacter jejuni",
    auch: ["Campylobacter jejuni", "Campylobacter", "Campylobakter"],
    befund: ["Kommaförmige bis spiralige Bakterien", "Türkis eingefärbtes Elektronenmikroskopbild"],
    merke: "Häufigster bakterieller Durchfall in Deutschland. Quelle: Geflügel. Folge: Guillain-Barré-Syndrom.",
    dd: "Helicobacter, Vibrio cholerae, Treponemen",
    mehr: "Nach zwei bis fünf Tagen kommen Fieber, starke Bauchkrämpfe und blutiger Durchfall, das kann wie eine Appendizitis aussehen. Meist heilt es ohne Antibiotikum. Bei schwerem Verlauf oder Abwehrschwäche nimmt man Azithromycin, gegen Chinolone sind viele Stämme resistent. Etwa einer von 1000 bekommt ein Guillain-Barré-Syndrom, weil Antikörper gegen die Bakterienhülle auch Ganglioside der Nerven treffen. Auch reaktive Arthritis kommt vor."
  },
  {
    id: "hpv-tem", fach: "Mikrobiologie & Parasiten", loesung: "Papillomavirus (HPV)",
    auch: ["Papillomavirus", "HPV", "Humanes Papillomavirus", "Humane Papillomviren", "Papillomaviren"],
    befund: ["Gruppe kleiner Kugeln, etwa 50 nm", "Oberfläche wie eine Brombeere"],
    merke: "Typ 16 und 18: Krebs. Typ 6 und 11: Feigwarzen. E6 schaltet p53 aus, E7 das Rb-Protein.",
    dd: "Polyomavirus, Adenovirus (größer, eckig), Norovirus",
    mehr: "Fast alle Zervixkarzinome, dazu viele Karzinome an Anus, Penis, Vulva und Rachen, gehen auf HPV zurück. Die meisten Infektionen heilen binnen zwei Jahren ab. Harald zur Hausen bekam 2008 dafür den Nobelpreis. Die STIKO empfiehlt die Impfung für alle Mädchen und Jungen von 9 bis 14 Jahren (zwei Dosen), nachholen bis 17. In der Zytologie verraten Koilozyten mit Hof um den Kern die Infektion. Den genauen Typ erkennt man nicht am Aussehen, sondern nur mit PCR."
  },
  {
    id: "haemophilus-xv", fach: "Mikrobiologie & Parasiten", loesung: "Haemophilus influenzae (X- und V-Faktor-Test)",
    auch: ["Haemophilus influenzae", "Haemophilus", "Hämophilus", "Hämophilus influenzae", "X- und V-Faktor"],
    befund: ["Nährboden mit drei Plättchen: X, V und XV", "Wachstum nur um das XV-Plättchen"],
    merke: "X ist Hämin, V ist NAD. Haemophilus influenzae braucht beides und wächst neben Staphylokokken (Ammenphänomen).",
    dd: "Antibiogramm, Haemophilus parainfluenzae (braucht nur V), Moraxella",
    mehr: "Auf Kochblutagar (Schokolade) wächst er, weil die Faktoren dort frei sind. Der bekapselte Typ b verursachte früher Meningitis und Epiglottitis bei Kleinkindern, seit der Impfung ist das selten. Unbekapselte Stämme machen Mittelohrentzündung, Sinusitis und Schübe bei COPD. Etwa jeder zehnte bildet Betalaktamase, dann Amoxicillin/Clavulansäure. Bei schweren Fällen Ceftriaxon, enge Kontakte mit kleinen Kindern bekommen Rifampicin."
  },
  {
    id: "ebola", fach: "Mikrobiologie & Parasiten", loesung: "Ebolavirus",
    auch: ["Ebolavirus", "Ebola", "Ebola-Virus", "Filovirus", "Filoviren"],
    befund: ["Einzelnes, sehr langes, fadenförmiges Virus", "Oben verschlungen wie ein Hirtenstab"],
    merke: "Fadenförmig: Ebola und Marburg. Ansteckend erst mit Symptomen, dann aber jede Körperflüssigkeit.",
    dd: "Marburgvirus, Tabakmosaikvirus (starre Stäbe), Bakteriophage",
    mehr: "Nach 2 bis 21 Tagen kommen Fieber, Schwäche, Erbrechen und Durchfall, Blutungen nur bei einem Teil. Reservoir sind Flughunde. Der größte Ausbruch traf 2014 bis 2016 Westafrika mit über 11.000 Toten, oft übertragen bei Bestattungen. Entscheidend sind Isolierung, Schutzanzug und viel Flüssigkeit. Gegen die Zaire-Form gibt es eine Impfung (rVSV-ZEBOV) und Antikörper. In Deutschland behandeln Zentren des STAKOB. Im Sperma überlebt das Virus Monate."
  },
  {
    id: "masernvirus", fach: "Mikrobiologie & Parasiten", loesung: "Masernvirus",
    auch: ["Masernvirus", "Masern", "Morbillivirus", "Paramyxovirus", "Masern-Virus"],
    befund: ["Großes, rundliches Partikel mit doppelter Kontur", "Innen quer getroffene Nukleokapside als Punkte"],
    merke: "Eines der ansteckendsten Viren: Ein Kranker steckt 12 bis 18 Ungeimpfte an. 95 % Geimpfte schützen alle.",
    dd: "Mumpsvirus, RSV, Influenzavirus",
    mehr: "Das RNA-Virus befällt Immunzellen über CD150 und löscht deren Gedächtnis, deshalb sind Kinder noch zwei bis drei Jahre lang anfälliger. Ansteckend ist man vier Tage vor bis vier Tage nach Beginn des Ausschlags. Komplikationen sind Lungenentzündung, Enzephalitis (1 von 1000) und nach Jahren die immer tödliche SSPE. Geimpft wird mit 11 und 15 Monaten. Nach Kontakt hilft die Impfung noch binnen drei Tagen. Schon der Verdacht ist meldepflichtig."
  },
  {
    id: "legionellen", fach: "Mikrobiologie & Parasiten", loesung: "Legionella pneumophila",
    auch: ["Legionella pneumophila", "Legionellen", "Legionella", "Legionärskrankheit"],
    befund: ["Dichter Haufen schlanker Stäbchen", "Rot eingefärbt, 8000-fach vergrößert"],
    merke: "Pneumonie, Durchfall, Verwirrtheit, Natrium niedrig: Antigen im Urin testen. Penicilline wirken nicht.",
    dd: "Klebsiellen, Mykobakterien, Pseudomonas",
    mehr: "Die Keime leben in Amöben im Warmwasser zwischen 25 und 50 °C und kommen über feinen Nebel aus Dusche, Klimaanlage oder Kühlturm in die Lunge. Von Mensch zu Mensch gehen sie nicht. Entdeckt wurden sie 1976 nach einem Treffen von Veteranen in Philadelphia. Mittel der Wahl sind Levofloxacin oder Azithromycin. Der Urintest erkennt nur Serogruppe 1, eine PCR ist besser. Pontiac-Fieber ist die harmlose, grippeähnliche Form. Warmwasser gehört auf 60 °C."
  },
  {
    id: "diphtherie-gram", fach: "Mikrobiologie & Parasiten", loesung: "Corynebacterium diphtheriae",
    auch: ["Corynebacterium diphtheriae", "Diphtherie", "Korynebakterien", "Diphtherieerreger", "Corynebakterien"],
    befund: ["Schlanke, keulenförmige Stäbchen", "Lagern in V- und Y-Form wie Schriftzeichen"],
    merke: "Chinesische Schriftzeichen. Das Toxin hemmt den Elongationsfaktor 2, der Elek-Test weist es nach.",
    dd: "Listerien, Hautkorynebakterien (Verunreinigung), Actinomyces",
    mehr: "Im Rachen bildet sich eine grauweiße Membran, die beim Abziehen blutet, der Hals schwillt an („Cäsarenhals“). Das Toxin schädigt später Herz (Myokarditis in der zweiten Woche) und Nerven (Gaumensegel). Man gibt sofort Antitoxin aus Pferdeserum, dazu Penicillin oder Erythromycin. Die Impfung wirkt gegen das Toxin und wird alle zehn Jahre aufgefrischt. Hautdiphtherie kommt derzeit häufiger bei Geflüchteten und Obdachlosen vor."
  },
  {
    id: "variola-tem", fach: "Mikrobiologie & Parasiten", loesung: "Pockenvirus (Variola)",
    auch: ["Pockenvirus", "Variola", "Variola-Virus", "Orthopoxvirus", "Pocken", "Poxvirus"],
    befund: ["Große, ovale Partikel", "Im Inneren hantelförmiger Kern"],
    merke: "Größtes Virus des Menschen, DNA, vermehrt sich trotzdem im Zytoplasma. Einschlüsse heißen Guarnieri-Körperchen.",
    dd: "Molluscum-contagiosum-Virus, Mpox-Virus (gleich aussehend), Herpesvirus",
    mehr: "Echte Pocken: hohes Fieber, dann Pusteln, die alle gleich alt sind und im Gesicht und an Händen und Füßen am dichtesten stehen. Bei Windpocken sind die Bläschen verschieden alt und am Rumpf am dichtesten. Etwa 30 % starben. Der letzte natürliche Fall war 1977 in Somalia, seit 1980 gelten sie als ausgerottet. Reste lagern in Atlanta und Kolzowo. Der Impfstoff MVA schützt auch vor Mpox, Tecovirimat ist ein Mittel dagegen."
  },
  {
    id: "leptospiren", fach: "Mikrobiologie & Parasiten", loesung: "Leptospira interrogans",
    auch: ["Leptospiren", "Leptospira interrogans", "Leptospirose", "Leptospira", "Morbus Weil"],
    befund: ["Zwei feine, sehr eng gewundene Fäden", "Enden umgebogen wie Kleiderhaken"],
    merke: "Morbus Weil: Ikterus, Nierenversagen, Blutungen. Dazu rote Augen ohne Eiter und Wadenschmerz.",
    dd: "Treponemen, Borrelien",
    mehr: "Die Spirochäten kommen mit Rattenurin ins Wasser und dringen durch kleine Wunden ein. Betroffen sind Kanalarbeiter, Triathleten, Erntehelfer und Tropenreisende nach Überschwemmung. Zuerst kommt eine Phase wie Grippe, nach kurzer Pause eine Immunphase mit Meningitis oder Organversagen. Anders als bei Virushepatitis ist die CK erhöht und das Kalium oft niedrig. Früh sucht man mit PCR im Blut, später mit Antikörpern. Therapie: Doxycyclin, bei schwerem Verlauf Ceftriaxon oder Penicillin G."
  },
  {
    id: "hsv-tem", fach: "Mikrobiologie & Parasiten", loesung: "Herpes-simplex-Virus",
    auch: ["Herpes-simplex-Virus", "Herpesvirus", "HSV", "Herpes simplex", "Herpesviren"],
    befund: ["Viele runde Kapside mit dunklem oder leerem Kern", "Manche von einer weiten Hülle umgeben"],
    merke: "Spiegelei: Kapsid in lockerer Hülle. Danach schläft HSV im Ganglion, Typ 1 im Trigeminus, Typ 2 sakral.",
    dd: "Varizella-Zoster-Virus und CMV (gleich aussehend), Adenovirus (ohne Hülle)",
    mehr: "Alle acht humanen Herpesviren haben doppelsträngige DNA und bleiben lebenslang. HSV macht Lippenherpes, Genitalherpes, Keratitis und Enzephalitis im Schläfenlappen. Im Tzanck-Ausstrich sieht man vielkernige Riesenzellen, heute nimmt man die PCR. Aciclovir wird erst durch die virale Thymidinkinase aktiv und stoppt dann die DNA-Kette, bei Resistenz hilft Foscarnet. Beim Neugeborenen ist die Infektion lebensgefährlich, bei erstem Ausbruch vor der Geburt Kaiserschnitt."
  },
  {
    id: "paracoccidioides", fach: "Mikrobiologie & Parasiten", loesung: "Paracoccidioides brasiliensis",
    auch: ["Paracoccidioides brasiliensis", "Parakokzidioidomykose", "Paracoccidioidomykose", "Paracoccidioides", "Südamerikanische Blastomykose"],
    befund: ["Große, runde Hefen mit dicker Wand in der Silberfärbung", "Mehrere kleine Sprosse an einer Mutterzelle"],
    merke: "Steuerrad eines Schiffes: viele Sprosse rundherum. Landarbeiter aus Brasilien.",
    dd: "Blastomyces (ein breiter Spross), Cryptococcus (Kapsel), Histoplasma (viel kleiner)",
    mehr: "Der dimorphe Pilz lebt in der Erde Lateinamerikas und wird eingeatmet. Die chronische Form trifft fast nur Männer über 30, Östrogen verhindert nämlich die Umwandlung zur Hefe. Typisch sind schmerzhafte Geschwüre in Mund und Rachen, Lungenherde und Befall der Nebennieren mit Addison-Krise. Rauchen und Alkohol erhöhen das Risiko. Der Ausbruch kann Jahrzehnte nach der Auswanderung kommen. Itraconazol über neun bis zwölf Monate, schwer Kranke erhalten zuerst Amphotericin B."
  },
  {
    id: "trichophyton-rubrum", fach: "Mikrobiologie & Parasiten", loesung: "Trichophyton rubrum (Kultur)",
    auch: ["Trichophyton rubrum", "Trichophyton", "Dermatophyten", "Dermatophyt", "Fußpilzerreger"],
    befund: ["Drei Kulturröhrchen", "Weiße, watteartige Kolonie, auf anderen Nährböden gelblich bis bräunlich"],
    merke: "Häufigster Dermatophyt weltweit: Fuß, Nagel, Leiste. Die Unterseite der Kolonie ist oft weinrot.",
    dd: "Trichophyton interdigitale, Microsporum canis (gelbe Unterseite), Schimmelpilze als Verunreinigung",
    mehr: "Die Probe nimmt man vom aktiven Rand, beim Nagel möglichst weit hinten, und möglichst ohne Vorbehandlung. Die Kultur dauert drei bis vier Wochen, PCR nur Tage. Bei Onychomykose mit Befall der Nagelwurzel gibt man Terbinafin 250 mg für sechs Wochen (Finger) oder zwölf Wochen (Zehen) und kontrolliert die Leberwerte. Ohne Pilznachweis nicht mit Tabletten behandeln, denn etwa die Hälfte der verdickten Nägel hat andere Ursachen."
  },
  {
    id: "mucor", fach: "Mikrobiologie & Parasiten", loesung: "Mukormykose (Zygomykose)",
    auch: ["Mukormykose", "Zygomykose", "Mucormykose", "Mucor", "Rhizopus", "Mucorales"],
    befund: ["Breite, bandartige, rosa Pilzfäden zwischen Entzündungszellen", "Kaum Querwände, Äste im rechten Winkel"],
    merke: "Mucor: breit, ohne Septen, 90 Grad. Aspergillus: schmal, mit Septen, 45 Grad.",
    dd: "Aspergillose, Pseudallescheria, Fremdmaterial",
    mehr: "Gefährdet sind Patienten mit Ketoazidose, Leukämie und Eisenüberladung. Im Gesicht beginnt es mit Schmerz und Schwellung, dann schwarze Kruste an Nase oder Gaumen und Lähmung der Augenmuskeln: Notfall. Die Pilze wachsen in Gefäße und lassen Gewebe absterben. Sofort operieren, liposomales Amphotericin B geben und die Ursache korrigieren. Voriconazol wirkt nicht. Der Test auf Beta-D-Glukan bleibt negativ. In Indien häuften sich 2021 Fälle nach COVID-19 mit Steroiden."
  },
  {
    id: "milzbrand-gram", fach: "Mikrobiologie & Parasiten", loesung: "Bacillus anthracis (Sporenfärbung)",
    auch: ["Bacillus anthracis", "Milzbrand", "Milzbranderreger", "Anthrax", "Milzbrandbazillen"],
    befund: ["Lange Ketten kastenförmiger Stäbchen wie Bambus", "Sporen rot gefärbt"],
    merke: "Kapsel aus Glutaminsäure statt Zucker. Toxin aus drei Teilen: Schutzantigen, Ödem- und Letalfaktor.",
    dd: "Bacillus cereus (beweglich, hämolysiert), Clostridien (anaerob)",
    mehr: "Kolonien sehen aus wie ein Medusenhaupt. Hautmilzbrand macht eine schwarze, schmerzlose Kruste mit viel Ödem. Lungenmilzbrand weitet im Röntgen das Mediastinum und endet oft tödlich. Darmmilzbrand kommt durch rohes Fleisch, Injektionsmilzbrand durch verunreinigtes Heroin. Sporen halten Jahrzehnte im Boden. 2001 kamen in den USA Briefe mit Sporen. Behandelt wird mit Ciprofloxacin oder Doxycyclin, bei schwerer Form plus Antitoxin. Von Mensch zu Mensch kaum übertragbar."
  },
  {
    id: "sars-cov-2", fach: "Mikrobiologie & Parasiten", loesung: "SARS-CoV-2 (Coronavirus)",
    auch: ["SARS-CoV-2", "Coronavirus", "COVID-19", "Corona", "Corona-Virus", "Covid"],
    befund: ["Vier runde Partikel neben einer Zelle", "Kranz aus Stacheln wie eine Krone"],
    merke: "Das Spike-Protein bindet ACE2, TMPRSS2 schneidet es auf. Darauf zielen die Impfstoffe.",
    dd: "Influenzavirus, SARS-CoV-1 und MERS-CoV (gleich aussehend)",
    mehr: "Coronaviren haben das längste Erbgut aller RNA-Viren und eine eigene Fehlerkorrektur. Im Labor fallen niedrige Lymphozyten, hohes CRP und D-Dimere auf, im CT Milchglas außen und unten. Dexamethason hilft, sobald Sauerstoff nötig ist, vorher schadet es eher. Nirmatrelvir/Ritonavir binnen fünf Tagen ist für Risikopatienten gedacht, auf Wechselwirkungen mit Statinen und Antikoagulanzien achten. Spätfolgen sind Long COVID mit Erschöpfung nach Belastung."
  },
  {
    id: "enterokokken", fach: "Mikrobiologie & Parasiten", loesung: "Enterokokken",
    auch: ["Enterokokken", "Enterococcus", "Enterococcus faecalis", "Enterococcus faecium", "Streptokokken Gruppe D"],
    befund: ["Violette Kokken in Paaren und kurzen Ketten", "Zwischen rosa Zellen"],
    merke: "Cephalosporine wirken nie gegen Enterokokken. E. faecalis: Ampicillin. E. faecium: Vancomycin.",
    dd: "Pneumokokken, Streptokokken der Gruppe A, Staphylokokken",
    mehr: "Enterokokken gehören zur Darmflora und wachsen noch in 6,5 % Kochsalz und Galle. Sie verursachen Harnwegsinfekte mit Katheter, Infektionen der Gallenwege und Endokarditis. Bei Endokarditis kombiniert man Ampicillin mit Ceftriaxon oder Gentamicin. VRE tragen das Gen vanA oder vanB, dann bleiben Linezolid und Daptomycin. Findet man E. faecalis ohne Quelle im Blut, sucht man mit Echo nach Endokarditis und mit Koloskopie nach Darmkrebs. In Sputum sind sie meist nur Besiedler."
  },
  {
    id: "microsporum", fach: "Mikrobiologie & Parasiten", loesung: "Microsporum canis",
    auch: ["Microsporum canis", "Microsporum", "Mikrosporie", "Mikrosporum canis"],
    befund: ["Große, spindelförmige Sporen mit Kammern", "Dicke, raue Wand, spitze Enden"],
    merke: "Kind mit Kätzchen, runde haarlose Stelle, leuchtet grün im Wood-Licht: Microsporum canis.",
    dd: "Epidermophyton (keulenförmig, glatt), Trichophyton (zigarrenförmig, viele kleine Sporen), Fusarium",
    mehr: "Die Makrokonidien haben sechs und mehr Kammern. Überträger sind Katzen, oft ohne sichtbare Krankheit, und Hunde. Am Kopf brechen die Haare kurz über der Haut ab wie gemäht. Trichophyton leuchtet dagegen nicht. Gegen Mikrosporie am Kopf wirkt Griseofulvin besser als Terbinafin, dazu ein antimykotisches Shampoo. Die Behandlung dauert mindestens sechs bis acht Wochen, bis die Kultur negativ ist. Das Tier und die Geschwister mitbehandeln."
  }

);

Object.assign(QUELLEN, {
  "fibrom": {"autor": "Grook Da Oger", "lizenz": "CC BY-SA 3.0", "datei": "Molluscum pendulum- acrochordon - zoom.jpg"},
  "pleva": {"autor": "Florian Jesse", "lizenz": "Public Domain", "datei": "PLEVA.jpg"},
  "lichen-simplex": {"autor": "Kilbad", "lizenz": "CC BY 3.0", "datei": "Lichen simplex chronicus 1.jpg"},
  "follikulitis": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Isolated folliculitis.jpg"},
  "kontaktekzem": {"autor": "Rleffmann", "lizenz": "CC BY-SA 4.0", "datei": "Contact dermatitis.jpg"},
  "epikutantest": {"autor": "Jan Polák", "lizenz": "CC BY-SA 3.0", "datei": "Epikutanni-test.jpg"},
  "morbus-darier": {"autor": "DermNet NZ", "lizenz": "CC BY-SA 3.0", "datei": "Darier disease rash.jpg"},
  "darier-naegel": {"autor": "DermNet NZ", "lizenz": "CC BY-SA 3.0", "datei": "Darier disease nails.jpg"},
  "buruli": {"autor": "Commons", "lizenz": "CC BY 4.0", "datei": "Buruli ulcers grouped image.png"},
  "keratosis-pilaris": {"autor": "Dermanonymous", "lizenz": "CC BY-SA 4.0", "datei": "Keratosis Pilaris on Lower Extremity.jpg"},
  "stauungsdermatitis": {"autor": "Cardiologist61", "lizenz": "Public Domain", "datei": "Stasis dermatitis (Gravitational eczema).jpg"},
  "pseudofolliculitis": {"autor": "U.S. Army", "lizenz": "Public Domain", "datei": "Pseudofolliculitis Barbae.jpg"},
  "dyshidrose": {"autor": "Maslesha", "lizenz": "CC BY-SA 3.0", "datei": "Finger Pompholyx 1.jpg"},
  "erythrasma": {"autor": "Mohammad2018", "lizenz": "CC BY-SA 4.0", "datei": "Erythrasma.jpg"},
  "sporotrichose": {"autor": "CDC, Lucille K. Georg", "lizenz": "Public Domain", "datei": "Sporotrichosis by the fungus Sporothrix schenckii PHIL 3940 lores.jpg"},
  "syringom": {"autor": "Commons", "lizenz": "CC BY-SA 3.0 US", "datei": "Syringoma.jpg"},
  "prurigo-nodularis": {"autor": "Masryyy", "lizenz": "CC BY 4.0", "datei": "Nodularis prurigo.jpg"},
  "keratoma-sulcatum": {"autor": "Evan Saap", "lizenz": "CC BY-SA 4.0", "datei": "Pitted keratolysis 3.jpg"},
  "cornu-cutaneum": {"autor": "Jojo", "lizenz": "CC BY-SA 3.0", "datei": "Cornu cutaneum 2.jpg"},
  "phytophotodermatitis": {"autor": "Dragan Marjanovic", "lizenz": "CC BY-SA 3.0", "datei": "Phytophotodermatitis-Severe-Case.jpg"},
  "hirsutismus": {"autor": "Gacaferri Lumezi u. a.", "lizenz": "CC BY 3.0", "datei": "PMC4103002 ircmj-16-9410-g001.png"},
  "eds-narbe": {"autor": "B. Amichai, A. Zalewska", "lizenz": "CC BY 3.0", "datei": "Atrophic scar of Ehlers Danlos syndrome.jpg"},
  "tinea-inguinalis": {"autor": "Robertgascoin", "lizenz": "CC BY-SA 3.0", "datei": "Tinea cruris.jpg"},
  "pernionen": {"autor": "Sapp", "lizenz": "Public Domain", "datei": "Wintertenen.jpg"},
  "urtikaria": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Hives2010.JPG"},
  "lichen-sclerosus": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Lichen sclerosus - high mag.jpg"},
  "xeroderma": {"autor": "James H. Sequeira", "lizenz": "Public Domain", "datei": "Sequeira Plate 3.jpg"},
  "tinea-barbae": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Tinea barbae 4807 lores.jpg"},
  "hypertrichose": {"autor": "Unbekannter Maler, 16. Jh.", "lizenz": "Public Domain", "datei": "PetrusGonsalvus.jpg"},
  "cafe-au-lait": {"autor": "Accrochoc", "lizenz": "CC BY-SA 3.0", "datei": "NF-1-Tache cafe-au-lait.jpg"},
  "dermographismus": {"autor": "Mysid", "lizenz": "Public Domain", "datei": "Dermatographic urticaria.jpg"},
  "akrolentiginoeses-melanom": {"autor": "Will Blake", "lizenz": "CC BY-SA 3.0", "datei": "WB032021.JPG"},
  "pxe": {"autor": "Kilbad", "lizenz": "CC BY 3.0", "datei": "Pseudoxanthoma elasticum 1.JPG"},
  "morphea": {"autor": "Leith C. Jones", "lizenz": "CC BY 3.0", "datei": "MercMorphea.JPG"},
  "coup-de-sabre": {"autor": "T. Gambichler u. a.", "lizenz": "CC BY-SA 2.0", "datei": "Frontal linear scleroderma 1.JPEG"},
  "lentigo-solaris": {"autor": "Beyond My Ken", "lizenz": "CC BY-SA 4.0", "datei": "Liver spots, light-skinned Caucasian man, age 63.jpg"},
  "androgenetische-alopezie": {"autor": "BlaiserPascal", "lizenz": "CC BY-SA 4.0", "datei": "Male-pattern hair loss.jpg"},
  "tinea-manuum": {"autor": "Mohammad2018", "lizenz": "CC BY-SA 4.0", "datei": "Tinea manum.jpg"},
  "diskoider-lupus": {"autor": "Mohammad2018", "lizenz": "CC BY-SA 4.0", "datei": "Discoid lupus etythermayouses new image.jpg"},
  "agep": {"autor": "Commons", "lizenz": "CC BY 1.0", "datei": "Acute generalized exanthematous pustulosis.jpg"},
  "spitz-naevus": {"autor": "AFIP", "lizenz": "Public Domain", "datei": "Spitz nevus.jpg"},
  "albinismus": {"autor": "George M. Gould, Walter L. Pyle", "lizenz": "Public Domain", "datei": "Gould Pyle 73.jpg"},
  "epidermophyton": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Macroconidia of Epidermophyton floccosum (PHIL 4207 lores).jpg"},
  "aktinomykose-druse": {"autor": "Yale Rosen", "lizenz": "CC BY-SA 2.0", "datei": "Actinomycosis (5287304877).jpg"},
  "chromomykose": {"autor": "Calicut Medical College", "lizenz": "CC BY-SA 4.0", "datei": "Chromoblastomycosis 40x.jpg"},
  "petechien": {"autor": "Hektor", "lizenz": "CC BY-SA 3.0", "datei": "Purpura.jpg"},
  "eosinophiler": {"autor": "Ed Uthman", "lizenz": "CC BY 3.0", "datei": "Eosinophils in peripheral blood.jpg"},
  "neutrophile": {"autor": "Graham Beards", "lizenz": "CC BY-SA 3.0", "datei": "Neutrophils.jpg"},
  "lymphozyt": {"autor": "Nicolas Grandjean", "lizenz": "CC BY-SA 3.0", "datei": "Lymphocyte2.jpg"},
  "basophiler": {"autor": "Makysm", "lizenz": "CC0", "datei": "Базофіли.jpg"},
  "monozyt": {"autor": "Graham Beards", "lizenz": "CC BY-SA 3.0", "datei": "Monocytes, a type of white blood cell (Giemsa stained).jpg"},
  "thrombozyten": {"autor": "Graham Beards", "lizenz": "CC BY-SA 4.0", "datei": "Platelets2.JPG"},
  "plasmazellen": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Plasmacytoma ultramini1.jpg"},
  "russell-koerperchen": {"autor": "Gabriel Caponetti", "lizenz": "CC BY-SA 3.0", "datei": "Dutcher and Russell bodies.jpg"},
  "gaucher": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Gaucher disease - very high mag.jpg"},
  "splenomegalie-ct": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Splenomegalie bei CLL (labeled).jpg"},
  "apl": {"autor": "Максим Гуцалюк", "lizenz": "CC BY-SA 4.0", "datei": "Гостра промієлоцитарна лейкемія (М3).jpg"},
  "mycosis-fungoides": {"autor": "Kilbad", "lizenz": "CC BY 3.0", "datei": "Plaque of mycosis fungoides 1.jpg"},
  "langerhans-histiozytose": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Langerhans cell histiocytosis - very high mag.jpg"},
  "hb-sc": {"autor": "Spicy", "lizenz": "CC BY-SA 4.0", "datei": "Blood film of Hemoglobin SC disease.jpg"},
  "sezary-zelle": {"autor": "El*Falaf", "lizenz": "CC BY-SA 3.0", "datei": "Hem1SezaryCell2.jpg"},
  "stomatozyten": {"autor": "Jarkeld", "lizenz": "CC BY-SA 3.0", "datei": "Stomatocyten1x63.jpg"},
  "may-hegglin": {"autor": "Paulo H. O. Mourão", "lizenz": "CC BY-SA 3.0", "datei": "May-Hegglin smear 2009-11-13.JPG"},
  "echinozyten": {"autor": "N. M. Geekiyanage u. a.", "lizenz": "CC BY 4.0", "datei": "Scanning electron microscopy (SEM) of echinocytes.png"},
  "magen-malt": {"autor": "Samir", "lizenz": "CC BY-SA 3.0", "datei": "Gastric MALT lymphoma 2.jpg"},
  "adem": {"autor": "F. Rodríguez-Porcel u. a.", "lizenz": "CC BY 4.0", "datei": "Fulminating ADEM showing many lesions.png"},
  "avm-makro": {"autor": "AFIP", "lizenz": "Public Domain", "datei": "AVM grossly.jpg"},
  "pml": {"autor": "Commons", "lizenz": "CC BY 3.0", "datei": "Progressive multifocal leukoencephalopathy 002.jpg"},
  "myelitis-transversa": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "Transverse myelitis MRI.jpg"},
  "ald": {"autor": "Frank Gaillard", "lizenz": "CC BY-SA 3.0", "datei": "Adrenoleukodystrophy.jpg"},
  "toxoplasmose-mrt": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "BrainToxoplasmosis MRI 2 09.png"},
  "lissenzephalie": {"autor": "Ralphelg", "lizenz": "CC BY-SA 3.0", "datei": "Lissencephaly.png"},
  "schizenzephalie": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Schizenzephalie CT axial.jpg"},
  "polymikrogyrie": {"autor": "Laughlin Dawes", "lizenz": "CC BY 3.0", "datei": "Polymicrogyria arrows.JPG"},
  "dai": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Diffuse axonal injury- cMRT nach 3 Tagen.jpg"},
  "moyamoya": {"autor": "MBq und SBarnes", "lizenz": "CC BY-SA 3.0", "datei": "MRA Moya-moya-disease.JPG"},
  "balkenagenesie": {"autor": "S. Fecteau u. a.", "lizenz": "CC BY 2.0", "datei": "Agenesis.jpg"},
  "hippocampussklerose": {"autor": "Uhomachinky", "lizenz": "CC BY-SA 4.0", "datei": "Left Hippocampal Sclerosis on MRI.jpg"},
  "schaedelbasisfraktur": {"autor": "James Heilman", "lizenz": "CC BY-SA 3.0", "datei": "Tempbonefract.png"},
  "kontusion": {"autor": "T. Rehman u. a.", "lizenz": "CC BY 2.0", "datei": "Brain trauma CT.jpg"},
  "pkan": {"autor": "Enro2002", "lizenz": "CC BY-SA 3.0", "datei": "Pkan-basal-ganglia-MRI.JPG"},
  "zervikale-myelopathie": {"autor": "Jmarchn", "lizenz": "CC BY-SA 3.0", "datei": "Compressive myeolopathy C6C7.png"},
  "lakunaer": {"autor": "Prashanthsaddala", "lizenz": "CC BY-SA 3.0", "datei": "CT of lacunar strokes.jpg"},
  "tarlov": {"autor": "Malisan.mrosa", "lizenz": "CC BY-SA 3.0", "datei": "Tarlov Cysts-Sagittal MRI.JPG"},
  "kavernom": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 4.0", "datei": "Kavernom rechts parietal 59M - MR - 001.jpg"},
  "dva": {"autor": "Hellerhoff", "lizenz": "CC BY-SA 3.0", "datei": "Developmental venous anomaly MRT axial T1KM 01-01.jpg"},
  "tethered-cord": {"autor": "Gopalakrishnanms", "lizenz": "CC BY-SA 4.0", "datei": "Skin manifestation that is classically seen in tethered cord syndrome.jpg"},
  "medulloblastom": {"autor": "KGH", "lizenz": "CC BY-SA 3.0", "datei": "Cerebellar medulloblastoma (1) in adult.JPG"},
  "haemangioblastom": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Cerebellar hemangioblastoma high mag.jpg"},
  "sonnenblumenkatarakt": {"autor": "Imrankabirhossain", "lizenz": "CC BY-SA 4.0", "datei": "Sunflower cataract.jpg"},
  "hiv-rem": {"autor": "CDC, C. Goldsmith", "lizenz": "Public Domain", "datei": "HIV-budding-Color.jpg"},
  "yersinia-pestis": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Yersinia pestis.jpg"},
  "vibrio-tcbs": {"autor": "Microrao", "lizenz": "Public Domain", "datei": "Vibrio cholerae on TCBS agar.jpg"},
  "strongyloides": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Strongyloides stercoralis larva.jpg"},
  "treponema": {"autor": "CDC", "lizenz": "Public Domain", "datei": "TreponemaPallidum.jpg"},
  "streptokokken-gram": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Streptococcus pyogenes.jpg"},
  "staphylokokken-gram": {"autor": "Y. Tambe", "lizenz": "CC BY-SA 3.0", "datei": "Staphylococcus aureus Gram.jpg"},
  "rotavirus": {"autor": "Graham Beards", "lizenz": "CC BY-SA 3.0", "datei": "Rotavirus with gold- labelled monoclonal antibody.jpg"},
  "norovirus": {"autor": "Graham Beards", "lizenz": "CC BY 3.0", "datei": "Norovirus 4.jpg"},
  "helicobacter-rem": {"autor": "Commons", "lizenz": "Public Domain", "datei": "Helicobacter sp 01.jpg"},
  "talaromyces": {"autor": "CDC, James Gathany", "lizenz": "Public Domain", "datei": "Penicillium marneffei colony.jpg"},
  "influenza": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Influenza A - late passage.jpg"},
  "adenovirus": {"autor": "Graham Beards", "lizenz": "CC BY 3.0", "datei": "Adenovirus 4.jpg"},
  "campylobacter": {"autor": "USDA, De Wood, Pooley", "lizenz": "Public Domain", "datei": "ARS Campylobacter jejuni.jpg"},
  "hpv-tem": {"autor": "M. H. B. Catroxo, A. M. C. R. P. F. Martins", "lizenz": "CC BY 3.0", "datei": "Papillomavirus.jpg"},
  "haemophilus-xv": {"autor": "Graham Beards", "lizenz": "CC BY-SA 3.0", "datei": "H. influenzae XV.jpg"},
  "ebola": {"autor": "CDC, Frederick Murphy", "lizenz": "Public Domain", "datei": "Ebola virus em.jpg"},
  "masernvirus": {"autor": "CDC, Cynthia S. Goldsmith", "lizenz": "Public Domain", "datei": "Measles virus.JPG"},
  "legionellen": {"autor": "CDC, Janice Haney Carr", "lizenz": "Public Domain", "datei": "Legionella pneumophila (SEM).jpg"},
  "diphtherie-gram": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Corynebacterium diphtheriae Gram stain.jpg"},
  "variola-tem": {"autor": "CDC, Fred Murphy", "lizenz": "Public Domain", "datei": "Smallpox virus virions TEM PHIL 1849.JPG"},
  "leptospiren": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Leptospira interrogans strain RGA 01.png"},
  "hsv-tem": {"autor": "CDC, Erskine Palmer", "lizenz": "Public Domain", "datei": "Herpes simplex virus TEM B82-0474 lores.jpg"},
  "paracoccidioides": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Histopathology of paracoccidioidomycosis.jpg"},
  "trichophyton-rubrum": {"autor": "Medmyco", "lizenz": "CC0", "datei": "Trichophyton rubrum colonies 800.jpg"},
  "mucor": {"autor": "Nephron", "lizenz": "CC BY-SA 3.0", "datei": "Zygomycosis.jpg"},
  "milzbrand-gram": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Bacillus anthracis.png"},
  "sars-cov-2": {"autor": "NIAID-RML", "lizenz": "CC BY 2.0", "datei": "Novel Coronavirus SARS-CoV-2.jpg"},
  "enterokokken": {"autor": "CDC", "lizenz": "Public Domain", "datei": "Enterococcus histological pneumonia 01.png"},
  "microsporum": {"autor": "Medmyco", "lizenz": "CC0", "datei": "Mcanis036.JPG"},
});
