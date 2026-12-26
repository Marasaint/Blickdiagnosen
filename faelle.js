// ============================================================
//  faelle.js  –  die Daten: alle Blickdiagnosen
// ============================================================
//
//  FAELLE ist eine Liste (Array). Jeder Eintrag in { } ist ein Objekt,
//  also ein Fall mit benannten Feldern:
//
//    id       eindeutiger Name. Das Bild liegt unter bilder/<id>.jpg
//    fach     zu welchem Fach der Fall gehört (Filter auf der Startseite)
//    loesung  so heißt die Diagnose in der Auflösung
//    auch     weitere Antworten, die als richtig zählen
//    befund   Liste: was man auf dem Bild sieht
//    merke    ein Merksatz
//    dd       wichtigste Differenzialdiagnosen
//    mehr     Text hinter dem Knopf „Weiterführende Informationen“
//    labor    nur bei Laborfällen: Tabelle statt Bild
//
//  ÜBUNG 2: Füge ganz unten einen eigenen Fall hinzu.

const FAELLE = [

  // ---------------------------------------------------------- Dermatologie
  {
    id: "basalzellkarzinom", fach: "Dermatologie",
    loesung: "Basalzellkarzinom (Basaliom)",
    auch: ["Basaliom", "Basalzellkarzinom", "Basalzell-Karzinom", "BCC", "BZK", "noduläres Basaliom"],
    befund: ["Hautfarben-rötlicher, glasiger Knoten auf der Nase", "Perlschnurartiger, glänzender Randwall", "Bäumchenartige Teleangiektasien auf der Oberfläche"],
    merke: "Glänzender Knoten mit Teleangiektasien im Gesicht eines älteren Menschen: Basaliom, bis das Gegenteil bewiesen ist.",
    dd: "Plattenepithelkarzinom, amelanotisches Melanom, Talgdrüsenhyperplasie",
    mehr: "Häufigster maligner Hauttumor. Hauptrisikofaktor ist die kumulative UV-Belastung, dazu kommen helle Haut, Immunsuppression und das Gorlin-Goltz-Syndrom. Der Tumor wächst lokal destruierend und metastasiert extrem selten. Molekular ist meist der Hedgehog-Signalweg aktiviert (PTCH1). Standard ist die Exzision mit histologischer Schnittrandkontrolle; bei fortgeschrittenen Tumoren kommen Hedgehog-Inhibitoren wie Vismodegib infrage."
  },
  {
    id: "melanom", fach: "Dermatologie",
    loesung: "Malignes Melanom",
    auch: ["Melanom", "malignes Melanom", "superfiziell spreitendes Melanom", "SSM", "schwarzer Hautkrebs"],
    befund: ["Asymmetrische, unregelmäßig begrenzte Pigmentläsion", "Mehrere Farbtöne nebeneinander: schwarz, rotbraun, grau-blau", "Zackige Ausläufer am Rand"],
    merke: "ABCDE: Asymmetrie, Begrenzung, Colorit, Durchmesser über 5 mm, Entwicklung.",
    dd: "Dysplastischer Nävus, pigmentiertes Basaliom, seborrhoische Keratose",
    mehr: "Wichtigster Prognosefaktor des Primärtumors ist die Tumordicke nach Breslow, dazu kommt die Ulzeration. Bei Verdacht wird vollständig exzidiert, der Sicherheitsabstand richtet sich nach der Tumordicke (1 bis 2 cm). Etwa die Hälfte der kutanen Melanome trägt eine BRAF-Mutation. Fortgeschrittene Stadien behandelt man mit PD-1-Inhibitoren, auch kombiniert, oder mit BRAF- plus MEK-Inhibitoren."
  },
  {
    id: "erythema-migrans", fach: "Dermatologie",
    loesung: "Erythema migrans (Borreliose, Stadium I)",
    auch: ["Erythema migrans", "Wanderröte", "Borreliose", "Lyme-Borreliose", "Erythema chronicum migrans"],
    befund: ["Rundes, ringförmiges Erythem am Arm", "Zentraler roter Fleck an der Stichstelle, dann Abblassung, dann roter Randsaum: Schießscheibe"],
    merke: "Das Erythema migrans ist eine klinische Diagnose. Serologie braucht man dafür nicht, sie ist früh oft noch negativ.",
    dd: "Erysipel, Tinea corporis, Insektenstichreaktion, Granuloma anulare",
    mehr: "Erreger ist Borrelia burgdorferi sensu lato, übertragen durch Ixodes ricinus. Das Erythem tritt typischerweise nach 3 bis 30 Tagen auf und breitet sich zentrifugal aus. Therapie ist Doxycyclin oral, alternativ Amoxicillin, das man auch bei kleinen Kindern und in der Schwangerschaft einsetzt. Spätere Manifestationen sind Neuroborreliose (Bannwarth), Lyme-Karditis mit AV-Block, Lyme-Arthritis und Acrodermatitis chronica atrophicans."
  },
  {
    id: "vitiligo", fach: "Dermatologie",
    loesung: "Vitiligo",
    auch: ["Vitiligo", "Weißfleckenkrankheit"],
    befund: ["Scharf begrenzte, depigmentierte (nicht nur hypopigmentierte) Flecken", "Symmetrischer Befall der Hände, betont an Fingerspitzen und über den Knöcheln", "Keine Schuppung"],
    merke: "Rein weiß, scharf begrenzt, symmetrisch, schuppt nicht.",
    dd: "Pityriasis versicolor alba, Piebaldismus, postinflammatorische Hypopigmentierung",
    mehr: "Autoimmune Zerstörung der Melanozyten durch CD8-positive T-Zellen. Häufig assoziiert sind Hashimoto-Thyreoiditis und andere Autoimmunkrankheiten. Im Wood-Licht leuchten die Areale kreideweiß. Das Köbner-Phänomen ist möglich. Behandelt wird mit topischen Steroiden oder Calcineurininhibitoren, Schmalband-UVB und topischem Ruxolitinib."
  },
  {
    id: "pityriasis-versicolor", fach: "Dermatologie",
    loesung: "Pityriasis versicolor",
    auch: ["Pityriasis versicolor", "Tinea versicolor", "Kleienpilzflechte", "Kleieflechte", "Pityriasis versicolor alba"],
    befund: ["Hypopigmentierte, landkartenartig konfluierende Flecken am oberen Rücken", "Scharfe Begrenzung, talgdrüsenreiches Areal"],
    merke: "Hobelspanphänomen: Beim Darüberkratzen lösen sich feine Schuppen.",
    dd: "Vitiligo, Pityriasis rosea, seborrhoisches Ekzem",
    mehr: "Erreger ist die lipophile Hefe Malassezia, ein normaler Hautkeim, der bei Wärme und Schwitzen überhandnimmt. Im KOH-Präparat sieht man Hyphen und Sporen, das Bild „Spaghetti mit Fleischbällchen“. Im Wood-Licht zeigt sich gelbgrüne Fluoreszenz. Therapie: topische Azole oder Selendisulfid. Die hellen Flecken bleiben oft noch Monate nach der Heilung."
  },
  {
    id: "acanthosis-nigricans", fach: "Endokrin & Stoffwechsel",
    loesung: "Acanthosis nigricans",
    auch: ["Acanthosis nigricans", "Akanthosis nigricans", "Schwarzwucherhaut"],
    befund: ["Graubraune, samtartig verdickte Haut in der Axilla", "Vergröberte Hautfelderung", "Zusätzlich kleine Fibrome in der Umgebung"],
    merke: "Meist Zeichen der Insulinresistenz. Bei raschem Beginn und Gewichtsverlust an ein Adenokarzinom des Magens denken.",
    dd: "Erythrasma, intertriginöse Mykose, Morbus Addison",
    mehr: "Hyperinsulinämie stimuliert über IGF-1-Rezeptoren Keratinozyten und Fibroblasten. Man unterscheidet eine benigne Form (Adipositas, Diabetes mellitus Typ 2, PCOS, Medikamente) und die seltene paraneoplastische Form, vor allem beim Magenkarzinom, dann oft mit Schleimhautbefall. Behandelt wird die Ursache."
  },
  {
    id: "skabies", fach: "Dermatologie",
    loesung: "Skabies (Krätze)",
    auch: ["Skabies", "Scabies", "Krätze", "Milbengang", "Sarcoptes scabiei"],
    befund: ["Gewundener, kommaförmiger Gang in der Hornschicht", "Feine Schuppung entlang des Gangs, umgebende Rötung"],
    merke: "Nächtlicher Juckreiz, Mitbewohner jucken auch: Fingerzwischenräume und Handgelenke ansehen.",
    dd: "Ekzem, Larva migrans cutanea, Insektenstiche, Prurigo",
    mehr: "Die weibliche Milbe Sarcoptes scabiei var. hominis gräbt Gänge ins Stratum corneum. Der Juckreiz ist eine Typ-IV-Reaktion und beginnt bei Erstinfektion erst nach 2 bis 6 Wochen. Im Dermatoskop zeigt sich das Drachenflieger-Zeichen. Therapie: Permethrin 5 % lokal oder Ivermectin oral, jeweils mit Wiederholung nach 7 bis 10 Tagen, enge Kontaktpersonen werden gleichzeitig behandelt, Textilien bei mindestens 50 °C gewaschen."
  },
  {
    id: "bulloeses-pemphigoid", fach: "Dermatologie",
    loesung: "Bullöses Pemphigoid",
    auch: ["bullöses Pemphigoid", "Pemphigoid"],
    befund: ["Pralle, teils hämorrhagische Blasen am Unterschenkel", "Dazwischen Erosionen, Krusten und postinflammatorische Hyperpigmentierung"],
    merke: "Pemphigoid: pralle Blasen, tief (subepidermal), alte Menschen. Pemphigus: schlaffe Blasen, intraepidermal, Schleimhaut.",
    dd: "Pemphigus vulgaris, Dermatitis herpetiformis, Bullosis diabeticorum",
    mehr: "Autoantikörper gegen BP180 und BP230 der Hemidesmosomen führen zur subepidermalen Spaltbildung. In der direkten Immunfluoreszenz sieht man lineare IgG- und C3-Ablagerungen an der Basalmembran, das Nikolski-Zeichen ist negativ. Auslöser können Medikamente sein, etwa DPP-4-Inhibitoren (Gliptine). Standard sind hochpotente topische Steroide (Clobetasol), alternativ Doxycyclin oder systemische Steroide."
  },
  {
    id: "hand-fuss-mund", fach: "Dermatologie",
    loesung: "Hand-Fuß-Mund-Krankheit",
    auch: ["Hand-Fuß-Mund-Krankheit", "Hand Fuß Mund", "HFMK", "Coxsackie", "Coxsackie-Infektion"],
    befund: ["Zahlreiche rote Makulopapeln an Handfläche und Fingern", "Einzelne ovale, gräuliche Bläschen auf rotem Grund"],
    merke: "Exanthem mit Befall der Handflächen: Hand-Fuß-Mund-Krankheit, Syphilis II, Rickettsiosen.",
    dd: "Sekundärstadium der Syphilis, Erythema multiforme, Varizellen",
    mehr: "Erreger sind Enteroviren, vor allem Coxsackie A6, A10 und A16 sowie Enterovirus A71. Meist sind Kinder unter 10 Jahren betroffen, die Übertragung ist fäkal-oral und über Tröpfchen. Typisch sind zusätzlich schmerzhafte Aphthen im Mund. Der Verlauf ist selbstlimitierend, die Therapie symptomatisch. Wochen später kann sich der Nagel ablösen (Onychomadese)."
  },
  {
    id: "palpable-purpura", fach: "Dermatologie",
    loesung: "Palpable Purpura (kutane Vaskulitis, z. B. IgA-Vaskulitis)",
    auch: ["Purpura Schönlein-Henoch", "Schönlein-Henoch", "IgA-Vaskulitis", "leukozytoklastische Vaskulitis", "palpable Purpura", "Vaskulitis", "kutane Vaskulitis", "Purpura"],
    befund: ["Dicht stehende, dunkelrote, teils konfluierende Papeln am Unterschenkel", "Betonung der abhängigen Körperpartien", "Einzelne Läsionen mit zentraler Nekrose oder Blasenbildung"],
    merke: "Tastbare Purpura an den Beinen heißt Vaskulitis kleiner Gefäße. Immer an die Nieren denken: Urinstatus!",
    dd: "Thrombozytopenische Purpura (nicht tastbar), Meningokokkensepsis, Kryoglobulinämie, ANCA-Vaskulitis",
    mehr: "Beim Kind ist die IgA-Vaskulitis (Purpura Schönlein-Henoch) die häufigste Ursache: Purpura plus Arthralgien, kolikartige Bauchschmerzen und Nephritis, oft nach einem Atemwegsinfekt. Beim Erwachsenen kommen Medikamente, Infekte, Autoimmunkrankheiten und Kryoglobulinämie hinzu. Histologisch sieht man eine leukozytoklastische Vaskulitis. Die Prognose bestimmt die Nierenbeteiligung."
  },
  {
    id: "psoriasis", fach: "Dermatologie",
    loesung: "Psoriasis vulgaris",
    auch: ["Psoriasis", "Psoriasis vulgaris", "Schuppenflechte", "Plaque-Psoriasis"],
    befund: ["Große, scharf begrenzte, erythematöse Plaque an der Streckseite des Unterarms", "Dicke, silbrig-weiße Schuppung"],
    merke: "Drei Phänomene in Folge: Kerzenwachs, letztes Häutchen, blutiger Tau (Auspitz).",
    dd: "Nummuläres Ekzem, Tinea corporis, Lichen simplex chronicus",
    mehr: "T-Zell-vermittelt über die IL-23/Th17-Achse, assoziiert mit HLA-Cw6. Histologisch finden sich Akanthose, Parakeratose und Munro-Mikroabszesse. Bis zu ein Drittel entwickelt eine Psoriasisarthritis, dazu kommt ein erhöhtes kardiovaskuläres Risiko. Lokal behandelt man mit Steroid plus Vitamin-D-Analogon, systemisch unter anderem mit Methotrexat und Biologika gegen TNF-α, IL-17 oder IL-23."
  },
  {
    id: "erythema-nodosum", fach: "Dermatologie",
    loesung: "Erythema nodosum",
    auch: ["Erythema nodosum", "Knotenrose"],
    befund: ["Unscharf begrenzte, rote bis livide Knoten an beiden Unterschenkelstreckseiten", "Verschiedene Stadien nebeneinander, keine Ulzeration"],
    merke: "Druckschmerzhafte Knoten prätibial plus bihiläre Lymphadenopathie plus Sprunggelenksarthritis: Löfgren-Syndrom.",
    dd: "Erythema induratum, Thrombophlebitis, Erysipel, Panarteriitis nodosa",
    mehr: "Septale Pannikulitis ohne Vaskulitis. Ursachen sind Streptokokkeninfekte, Sarkoidose, chronisch-entzündliche Darmerkrankungen, Yersinien, Tuberkulose, Schwangerschaft und Kontrazeptiva, oft bleibt es idiopathisch. Die Knoten heilen innerhalb von Wochen narbenlos ab. Therapie: Ursache behandeln, Hochlagern, NSAR."
  },
  {
    id: "erythema-multiforme", fach: "Dermatologie",
    loesung: "Erythema exsudativum multiforme",
    auch: ["Erythema multiforme", "Erythema exsudativum multiforme", "EEM", "Kokardenerythem", "Scheibenrose"],
    befund: ["Runde, erhabene rote Papeln und Plaques am Handrücken", "Zentrale Abblassung einzelner Läsionen: beginnende Kokarden"],
    merke: "Kokarden an den Streckseiten der Hände: an Herpes simplex denken.",
    dd: "Urtikaria, Stevens-Johnson-Syndrom, bullöses Pemphigoid, Lupus erythematodes",
    mehr: "Akute Hypersensitivitätsreaktion, meist 1 bis 2 Wochen nach Herpes-simplex-Rezidiv, seltener nach Mykoplasmen oder Medikamenten. Die Minor-Form hat keinen oder geringen, die Major-Form deutlichen Schleimhautbefall. Stevens-Johnson-Syndrom und toxische epidermale Nekrolyse sind eigene, meist medikamentös ausgelöste Krankheitsbilder. Verlauf meist selbstlimitierend; bei häufigen Rezidiven Aciclovir-Prophylaxe."
  },
  {
    id: "impetigo", fach: "Dermatologie",
    loesung: "Impetigo contagiosa",
    auch: ["Impetigo contagiosa", "Impetigo", "Borkenflechte", "Grindflechte"],
    befund: ["Honiggelbe Krusten auf gerötetem Grund am Ellenbogen", "Randständige Ausbreitung mit zentraler Abheilung", "Satellitenherde in der Umgebung"],
    merke: "Honiggelbe Krusten beim Kind: Impetigo.",
    dd: "Herpes simplex, superinfiziertes Ekzem, Tinea",
    mehr: "Hochkontagiöse, oberflächliche Hautinfektion durch Staphylococcus aureus (auch großblasige Form) oder Streptococcus pyogenes. Lokal begrenzter Befall wird antiseptisch und topisch behandelt, ausgedehnter systemisch, zum Beispiel mit Cefalexin. Als Folge einer Streptokokkeninfektion ist eine Poststreptokokken-Glomerulonephritis möglich."
  },
  {
    id: "herpes-zoster", fach: "Dermatologie",
    loesung: "Herpes zoster (Gürtelrose)",
    auch: ["Herpes zoster", "Gürtelrose", "Zoster", "VZV", "Varizella-Zoster"],
    befund: ["Gruppierte Bläschen und Pusteln auf flächigem Erythem", "Einseitige, bandförmige Ausbreitung vom Rücken zum Oberarm entlang eines Dermatoms"],
    merke: "Einseitig, dermatombezogen, gruppierte Bläschen auf rotem Grund.",
    dd: "Herpes simplex, Erysipel, Kontaktdermatitis",
    mehr: "Reaktivierung des Varizella-Zoster-Virus aus den Spinalganglien. Schmerzen können dem Exanthem um Tage vorausgehen. Antiviral behandelt man möglichst innerhalb von 72 Stunden, etwa mit Valaciclovir oder Aciclovir. Gefürchtet sind Zoster ophthalmicus (Hutchinson-Zeichen an der Nasenspitze), Zoster oticus (Ramsay-Hunt) und die postherpetische Neuralgie. Die STIKO empfiehlt den Totimpfstoff ab 60 Jahren, bei erhöhtem Risiko schon ab 18."
  },
  {
    id: "lichen-planus", fach: "Dermatologie",
    loesung: "Oraler Lichen planus (Wickham-Streifung)",
    auch: ["Lichen planus", "Lichen ruber planus", "Lichen ruber", "Wickham-Streifung", "Knötchenflechte", "oraler Lichen planus"],
    befund: ["Netzartige, weiße Streifen auf der Wangenschleimhaut", "Umgebende Rötung, keine Ulzeration"],
    merke: "Weiße, nicht abwischbare Netzzeichnung an der Wange: Wickham-Streifung.",
    dd: "Leukoplakie, Candidose (abwischbar), Lupus erythematodes, lichenoide Arzneimittelreaktion",
    mehr: "T-Zell-vermittelte Entzündung an der dermoepidermalen Grenze. An der Haut findet man die „6 P“: planare, purpurne, polygonale, pruriginöse Papeln und Plaques, oft an der Beugeseite der Handgelenke. Eine Assoziation mit Hepatitis C ist beschrieben. Der orale Lichen gilt als potenziell maligne Veränderung und wird kontrolliert. Therapie der ersten Wahl sind potente topische Steroide."
  },
  {
    id: "kaposi-sarkom", fach: "Dermatologie",
    loesung: "Kaposi-Sarkom",
    auch: ["Kaposi-Sarkom", "Kaposi", "HHV-8"],
    befund: ["Zahlreiche rotviolette bis bräunliche Plaques und Knoten", "Ovale Form, teils entlang der Hautspaltlinien ausgerichtet, teils konfluierend"],
    merke: "Violette Plaques plus Immunschwäche: Kaposi-Sarkom, AIDS-definierend.",
    dd: "Bazilläre Angiomatose, Pyogenes Granulom, Hämatom, Lymphom",
    mehr: "Angioproliferativer Tumor durch das humane Herpesvirus 8 (HHV-8). Man unterscheidet klassische, endemische, iatrogene und HIV-assoziierte Form. Histologisch finden sich Spindelzellen, schlitzförmige Gefäßspalten und Erythrozytenextravasate. Bei HIV steht die antiretrovirale Therapie im Vordergrund, bei ausgedehntem Befall liposomales Doxorubicin."
  },
  {
    id: "neurofibromatose", fach: "Genetik & Fehlbildungen",
    loesung: "Neurofibromatose Typ 1 (Morbus Recklinghausen)",
    auch: ["Neurofibromatose Typ 1", "Neurofibromatose", "NF1", "Morbus Recklinghausen", "Recklinghausen", "Neurofibrome"],
    befund: ["Unzählige weiche, hautfarbene bis rötliche Knoten am Rücken", "Teils gestielte Neurofibrome, unterschiedlich groß"],
    merke: "NF1 liegt auf Chromosom 17, und „von Recklinghausen“ hat 17 Buchstaben.",
    dd: "NF2-assoziierte Schwannomatose, multiple Lipome, Legius-Syndrom",
    mehr: "Autosomal-dominant, Neurofibromin auf Chromosom 17q11.2 ist ein Tumorsuppressor, der RAS hemmt; etwa die Hälfte sind Neumutationen. Kriterien sind unter anderem mindestens 6 Café-au-lait-Flecken, Freckling axillär oder inguinal, Neurofibrome, Lisch-Knötchen der Iris und Optikusgliom. Es besteht ein erhöhtes Risiko für maligne periphere Nervenscheidentumoren und Phäochromozytom."
  },

  // ---------------------------------------------------------- Auge
  {
    id: "kayser-fleischer", fach: "Auge",
    loesung: "Kayser-Fleischer-Kornealring (Morbus Wilson)",
    auch: ["Kayser-Fleischer-Ring", "Kayser-Fleischer", "Kayser-Fleischer-Kornealring", "Morbus Wilson", "Wilson", "hepatolentikuläre Degeneration"],
    befund: ["Bräunlich-grauer Ring in der Hornhautperipherie direkt am Limbus", "Die dahinterliegende braune Iris bleibt unauffällig"],
    merke: "Junger Mensch mit Leberschaden, Bewegungsstörung oder Psychose: in die Augen schauen.",
    dd: "Arcus senilis (weißlich, mit freiem Saum zum Limbus), cholestatische Lebererkrankung",
    mehr: "Kupferablagerung in der Descemet-Membran. Autosomal-rezessiver Defekt der Kupfer-ATPase ATP7B auf Chromosom 13. Labor: Coeruloplasmin erniedrigt, Kupfer im 24-Stunden-Urin erhöht. Der Ring findet sich bei fast allen neurologischen Verläufen, bei rein hepatischen deutlich seltener. Therapie: Chelatbildner (Trientin, D-Penicillamin) oder Zink, bei akutem Leberversagen Transplantation."
  },
  {
    id: "hyphaema", fach: "Auge",
    loesung: "Hyphäma",
    auch: ["Hyphäma", "Hyphaema", "Einblutung in die Vorderkammer", "Vorderkammerblutung"],
    befund: ["Horizontaler, dunkler Blutspiegel in der unteren Hälfte der Vorderkammer", "Obere Iris und Pupillenanteile noch sichtbar"],
    merke: "Hyphäma ist Blut in der Vorderkammer, Hypopyon ist Eiter. Beide bilden einen Spiegel.",
    dd: "Hypopyon, Hyposphagma (Blut unter der Bindehaut)",
    mehr: "Meist nach stumpfem Bulbustrauma, seltener bei Rubeosis iridis, Gerinnungsstörung oder nach Operation. Gefahren sind Augeninnendruckanstieg, Hornhauteinfärbung und Nachblutung in den ersten Tagen. Behandlung: Ruhe, Oberkörperhochlagerung, Augenschutz, keine Acetylsalicylsäure, Druckkontrolle. Bei Sichelzellkrankheit steigt der Druck besonders leicht."
  },
  {
    id: "hypopyon", fach: "Auge",
    loesung: "Hypopyon",
    auch: ["Hypopyon", "Eiter in der Vorderkammer"],
    befund: ["Gelblich-weißer Spiegel am Boden der Vorderkammer", "Darüber getrübte Hornhaut, stark injizierte Bindehaut"],
    merke: "Leukozyten sinken ab: heller Spiegel. Nach Augen-OP bedeutet das Endophthalmitis und ist ein Notfall.",
    dd: "Hyphäma, Pseudohypopyon bei Leukämie oder Retinoblastom",
    mehr: "Ansammlung von Leukozyten und Fibrin in der Vorderkammer. Ursachen sind bakterielle Keratitis (Kontaktlinsen, Pseudomonas), Endophthalmitis und schwere anteriore Uveitis, etwa bei HLA-B27 oder Morbus Behçet. Bei Verdacht auf Endophthalmitis erfolgen rasch Glaskörperprobe und intravitreale Antibiotika."
  },
  {
    id: "retinitis-pigmentosa", fach: "Auge",
    loesung: "Retinitis pigmentosa",
    auch: ["Retinitis pigmentosa", "Retinopathia pigmentosa"],
    befund: ["Knochenbälkchenartige Pigmentierungen in der mittleren Peripherie", "Enge Arteriolen und blasse Papille", "Makula noch vergleichsweise erhalten"],
    merke: "Trias: Knochenbälkchen, enge Gefäße, wachsgelbe Papille. Erstes Symptom ist die Nachtblindheit.",
    dd: "Chorioretinitis (Röteln, Syphilis), Chloroquin-Retinopathie, Zustand nach Laser",
    mehr: "Gruppe erblicher Netzhautdystrophien, bei denen zuerst die Stäbchen untergehen. Folge sind Nachtblindheit, dann konzentrische Gesichtsfeldeinengung (Tunnelblick). Das Elektroretinogramm ist früh erloschen. Syndromale Formen: Usher (mit Schwerhörigkeit), Refsum, Bardet-Biedl. Bei biallelischer RPE65-Mutation gibt es eine Gentherapie (Voretigen neparvovec)."
  },
  {
    id: "retinoblastom", fach: "Auge",
    loesung: "Leukokorie bei Retinoblastom",
    auch: ["Retinoblastom", "Leukokorie", "amaurotisches Katzenauge"],
    befund: ["Weißlich-gelblicher Pupillenreflex am rechten Auge (im Bild links)", "Das andere Auge zeigt eine normale schwarze Pupille mit Lichtreflexen"],
    merke: "Weiße Pupille auf dem Blitzlichtfoto eines Kleinkinds: Retinoblastom bis zum Beweis des Gegenteils.",
    dd: "Kongenitale Katarakt, Morbus Coats, Frühgeborenenretinopathie, Toxocariasis",
    mehr: "Häufigster intraokularer Tumor im Kindesalter, meist vor dem 5. Lebensjahr. Ursache ist der Verlust beider Kopien des RB1-Gens auf Chromosom 13q14 (Knudson-Hypothese). Bilaterale Tumoren sprechen für eine Keimbahnmutation und bringen ein erhöhtes Risiko für Zweittumoren wie das Osteosarkom mit sich. Eine Biopsie wird wegen Streuungsgefahr vermieden. Therapie je nach Stadium: Chemotherapie, Laser, Kryotherapie, Enukleation."
  },
  {
    id: "pterygium", fach: "Auge",
    loesung: "Pterygium (Flügelfell)",
    auch: ["Pterygium", "Flügelfell"],
    befund: ["Dreieckige, gefäßführende Bindehautfalte von nasal", "Wächst über den Limbus auf die Hornhaut bis in die optische Achse"],
    merke: "Pterygium wächst auf die Hornhaut, die Pinguecula (Lidspaltenfleck) bleibt auf der Bindehaut.",
    dd: "Pinguecula, Pseudopterygium, konjunktivales Plattenepithelkarzinom",
    mehr: "Fibrovaskuläre Proliferation der Bindehaut, begünstigt durch UV-Licht, Wind und Staub. Behandelt wird operativ, wenn die optische Achse bedroht ist, ein Astigmatismus entsteht oder es stört. Wegen hoher Rezidivrate exzidiert man mit freiem Bindehauttransplantat."
  },
  {
    id: "herpes-keratitis", fach: "Auge",
    loesung: "Herpes-simplex-Keratitis",
    auch: ["Herpes-simplex-Keratitis", "Herpeskeratitis", "HSV-Keratitis", "Keratitis dendritica", "Keratitis geographica", "herpetische Keratitis"],
    befund: ["Im Blaulicht grün leuchtender (Fluoreszein-positiver) Epitheldefekt", "Verzweigte, landkartenartige Ränder"],
    merke: "Bäumchenfigur in der Fluoreszeinfärbung: Herpes. Steroide allein sind hier kontraindiziert.",
    dd: "Zosterkeratitis (Pseudodendriten), Erosio corneae, Akanthamöbenkeratitis",
    mehr: "Reaktivierung von HSV-1 aus dem Ganglion trigeminale. Typisch ist die herabgesetzte Hornhautsensibilität. Aus der dendritischen Form kann vor allem unter Steroiden eine geographische Ulzeration werden, wie hier bei einem Patienten unter systemischer Steroidtherapie. Therapie: Aciclovir-Augensalbe oder Ganciclovir-Gel."
  },
  {
    id: "stauungspapille", fach: "Auge",
    loesung: "Stauungspapille",
    auch: ["Stauungspapille", "Papillenödem", "Papillödem", "erhöhter Hirndruck", "Pseudotumor cerebri", "idiopathische intrakranielle Hypertension"],
    befund: ["Prominente Papille mit völlig verwaschenem Rand", "Streifige, radiäre Blutungen am Papillenrand", "Gestaute, geschlängelte Venen"],
    merke: "Stauungspapille: Visus zunächst gut, meist beidseitig. Papillitis: Visus früh schlecht, meist einseitig.",
    dd: "Papillitis, anteriore ischämische Optikusneuropathie, Drusenpapille",
    mehr: "Papillenschwellung durch erhöhten intrakraniellen Druck, der den axoplasmatischen Fluss behindert. Dieses Bild stammt von einer idiopathischen intrakraniellen Hypertension: typisch junge, adipöse Frauen mit Kopfschmerz und Obskurationen. Vor der Lumbalpunktion erfolgt eine Bildgebung, um Raumforderung und Sinusvenenthrombose auszuschließen. Therapie der IIH: Gewichtsreduktion, Acetazolamid, entlastende Liquorpunktion."
  },

  // ---------------------------------------------------------- Radiologie
  {
    id: "pneumothorax", fach: "Radiologie",
    loesung: "Pneumothorax rechts",
    auch: ["Pneumothorax", "Pneu", "Spontanpneumothorax"],
    befund: ["Rechts (im Bild links) breiter, schwarzer Saum ohne Gefäßzeichnung", "Kollabierte Lunge mit sichtbarer Pleuralinie", "Zusätzlich diffuse Verschattungen beider Lungen"],
    merke: "Pleuralinie suchen, außerhalb davon keine Lungengefäße. Spannungspneumothorax ist eine klinische Diagnose, nicht auf das Röntgen warten.",
    dd: "Große Bulla, Hautfalte, Spannungspneumothorax",
    mehr: "Hier entstand der Pneumothorax sekundär bei Pneumocystis-Pneumonie. Der primäre Spontanpneu trifft typischerweise junge, große, schlanke Raucher. Kleine, symptomarme Befunde kann man beobachten, sonst Aspiration oder Thoraxdrainage. Der Spannungspneu mit Hypotonie und Einflussstauung wird sofort entlastet. Im Ultraschall fehlt das Lungengleiten, beweisend ist der Lungenpunkt."
  },
  {
    id: "epiduralhaematom", fach: "Neuroradiologie",
    loesung: "Epiduralhämatom",
    auch: ["Epiduralhämatom", "epidurales Hämatom", "Epiduralblutung", "epidurale Blutung", "EDH"],
    befund: ["Bikonvexe (linsenförmige), hyperdense Raumforderung an der Kalotte", "Darüber Galeahämatom, im Knochenfenster eine Fraktur", "Säugling, 8 Monate"],
    merke: "Epidural ist bikonvex wie eine Linse und respektiert die Schädelnähte. Subdural ist sichelförmig.",
    dd: "Subduralhämatom, Meningeom",
    mehr: "Klassische Blutungsquelle ist die A. meningea media bei temporaler Kalottenfraktur, bei Kindern auch venös aus dem Frakturspalt. Typisch ist der Verlauf mit kurzer Bewusstlosigkeit, freiem Intervall und erneuter Eintrübung mit ipsilateraler Mydriasis. Raumfordernde Hämatome werden sofort trepaniert, die Prognose ist bei rascher Entlastung gut."
  },
  {
    id: "subduralhaematom", fach: "Neuroradiologie",
    loesung: "Akutes Subduralhämatom",
    auch: ["Subduralhämatom", "subdurales Hämatom", "Subduralblutung", "subdurale Blutung", "akutes Subduralhämatom", "SDH"],
    befund: ["Sichelförmige, hyperdense Auflagerung über der ganzen linken Hemisphäre (im Bild rechts)", "Deutliche Mittellinienverlagerung zur Gegenseite", "Komprimierter Seitenventrikel"],
    merke: "Sichel, die Nähte überschreitet: subdural. Quelle sind die Brückenvenen.",
    dd: "Epiduralhämatom, Hygrom, Subduralempyem",
    mehr: "Akut meist nach schwerem Trauma mit hoher Letalität, weil das Hirn selbst mitverletzt ist. Chronisch bei älteren Menschen und unter Antikoagulation oft nach Bagatelltrauma, dann hypodens. Im CT ist frisches Blut hyperdens, nach etwa 1 bis 3 Wochen isodens. Raumfordernde akute Hämatome werden per Kraniotomie, chronische über ein Bohrloch entlastet."
  },
  {
    id: "subarachnoidalblutung", fach: "Neuroradiologie",
    loesung: "Subarachnoidalblutung",
    auch: ["Subarachnoidalblutung", "SAB", "Subarachnoidalhämorrhagie", "subarachnoidale Blutung"],
    befund: ["Hyperdense basale Zisternen, normalerweise sind sie schwarz", "Erweiterte Temporalhörner als Zeichen eines beginnenden Hydrozephalus"],
    merke: "Vernichtungskopfschmerz: sofort natives CT, in den ersten 6 Stunden fast sicher. Ist es später unauffällig, folgt die Lumbalpunktion (Xanthochromie).",
    dd: "Eitrige Meningitis, Hirnödem mit Pseudo-SAB, traumatische SAB",
    mehr: "Nichttraumatisch in etwa 80 % der Fälle durch Aneurysmaruptur, häufig an der A. communicans anterior. Einteilung klinisch nach Hunt und Hess, im CT nach Fisher. Komplikationen sind Nachblutung in den ersten Tagen, Hydrozephalus und Vasospasmus etwa ab Tag 4. Therapie: Coiling oder Clipping, Nimodipin zur Prophylaxe ischämischer Defizite."
  },
  {
    id: "aortendissektion", fach: "Radiologie",
    loesung: "Aortendissektion Stanford A",
    auch: ["Aortendissektion", "Dissektion der Aorta", "Aortendissektion Stanford A", "Typ-A-Dissektion", "Dissektion"],
    befund: ["Dissektionsmembran in der erweiterten Aorta ascendens (Pfeil)", "Dadurch wahres und falsches Lumen, beide kontrastiert"],
    merke: "Stanford A: Ascendens beteiligt, Not-OP. Stanford B: nur Descendens, primär konservativ mit Blutdrucksenkung.",
    dd: "Myokardinfarkt, Lungenembolie, Pulsationsartefakt der Aortenwurzel",
    mehr: "Einriss der Intima mit Einblutung in die Media. Risikofaktoren sind arterielle Hypertonie, Marfan- und andere Bindegewebserkrankungen, bikuspide Aortenklappe. Typisch ist der reißende Thoraxschmerz mit Blutdruckdifferenz zwischen den Armen. Lebensbedrohlich sind Perikardtamponade, Aorteninsuffizienz und Malperfusion. Zielblutdruck systolisch 100 bis 120 mmHg, zuerst Betablocker."
  },
  {
    id: "lungenembolie", fach: "Radiologie",
    loesung: "Zentrale Lungenembolie",
    auch: ["Lungenembolie", "Lungenarterienembolie", "LAE", "LE", "Pulmonalembolie", "reitender Thrombus"],
    befund: ["CT-Angiographie auf Höhe der Pulmonalisbifurkation", "Kontrastmittelaussparungen in beiden Pulmonalarterien"],
    merke: "Dunkler Füllungsdefekt im hellen Gefäß: Embolus. Kreislaufinstabil heißt Lyse erwägen.",
    dd: "Aortendissektion, Pulmonalarteriensarkom, Flussartefakt",
    mehr: "Vortestwahrscheinlichkeit nach Wells oder Genfer Score, bei niedriger und mittlerer Wahrscheinlichkeit D-Dimere, altersadaptiert. Im EKG sind Sinustachykardie, S1Q3T3 und neuer Rechtsschenkelblock möglich, in der Echokardiographie das D-Sign. Therapie: Antikoagulation, bei Schock systemische Lyse. Auch nach Tumor und Thrombophilie als Ursache fragen."
  },
  {
    id: "colles-fraktur", fach: "Radiologie",
    loesung: "Colles-Fraktur (distale Radiusfraktur)",
    auch: ["Colles-Fraktur", "distale Radiusfraktur", "Radiusfraktur", "Radiusextensionsfraktur", "Colles"],
    befund: ["Querverlaufende Fraktur des distalen Radius", "Distales Fragment nach dorsal verkippt (seitliche Aufnahme)", "Kleines Fragment am Processus styloideus ulnae"],
    merke: "Colles: Sturz auf die gestreckte Hand, Kippung nach dorsal. Smith: Sturz auf die gebeugte Hand, Kippung nach palmar.",
    dd: "Smith-Fraktur, Barton-Fraktur, Skaphoidfraktur",
    mehr: "Häufigste Fraktur des Erwachsenen, bei älteren Frauen oft Ausdruck einer Osteoporose. Klinisch typisch sind Bajonett- und Fourchette-Stellung. Prüfe N. medianus und Durchblutung. Stabile Brüche reponiert man geschlossen und gipst, instabile versorgt man meist mit palmarer Plattenosteosynthese. Komplikationen: Karpaltunnelsyndrom, CRPS, Ruptur der Sehne des M. extensor pollicis longus."
  },
  {
    id: "duenndarmileus", fach: "Radiologie",
    loesung: "Dünndarmileus",
    auch: ["Dünndarmileus", "Ileus", "mechanischer Ileus", "Darmverschluss"],
    befund: ["Aufnahme im Stehen: zahlreiche Luft-Flüssigkeits-Spiegel auf unterschiedlicher Höhe", "Erweiterte, zentral gelegene Darmschlingen"],
    merke: "Dünndarm: zentral, Kerckring-Falten über die ganze Breite. Dickdarm: Rahmen, Haustren nicht durchgehend.",
    dd: "Paralytischer Ileus, Dickdarmileus, Gastroenteritis",
    mehr: "Häufigste Ursache des mechanischen Dünndarmileus sind Briden nach Voroperation, danach Hernien. Methode der Wahl ist das CT, es zeigt Kalibersprung und Ischämie. Im Ultraschall sieht man Pendelperistaltik und das Klaviertastenphänomen. Therapie: nüchtern, Magensonde, Volumen und Elektrolyte; bei Strangulation, Ischämie oder ausbleibender Besserung Operation."
  },
  {
    id: "duodenalatresie", fach: "Radiologie",
    loesung: "Duodenalatresie (Double-Bubble-Zeichen)",
    auch: ["Duodenalatresie", "Double Bubble", "Double-Bubble-Zeichen", "Duodenalstenose", "Pancreas anulare"],
    befund: ["Neugeborenes mit zwei großen Luftblasen im Oberbauch: Magen und Duodenum", "Distal davon keine Darmluft"],
    merke: "Double Bubble plus galliges Erbrechen am ersten Lebenstag: Duodenalatresie, an Trisomie 21 denken.",
    dd: "Malrotation mit Volvulus, Pancreas anulare, Jejunalatresie",
    mehr: "Ausbleibende Rekanalisation des Duodenums in der Embryonalzeit, hier zusammen mit einem Pancreas anulare. Etwa ein Drittel der Kinder hat eine Trisomie 21. Pränatal fällt oft ein Polyhydramnion auf. Nach Magensonde und Flüssigkeitsausgleich erfolgt die Duodenoduodenostomie. Ein Volvulus muss vorher als Notfall ausgeschlossen sein."
  },
  {
    id: "situs-inversus", fach: "Radiologie",
    loesung: "Situs inversus (Dextrokardie)",
    auch: ["Situs inversus", "Situs inversus totalis", "Dextrokardie", "Kartagener-Syndrom", "Kartagener"],
    befund: ["Seitenmarkierung R links oben im Bild, also korrekt orientiert", "Herzspitze zeigt nach rechts", "Darmluft unter dem rechten Zwerchfell"],
    merke: "Immer zuerst die Seitenmarkierung prüfen. Mit Bronchiektasen und Sinusitis: Kartagener-Syndrom.",
    dd: "Seitenverkehrt aufgehängtes Bild, isolierte Dextrokardie, Mediastinalverlagerung",
    mehr: "Spiegelbildliche Anordnung der Brust- und Bauchorgane, für sich meist ohne Krankheitswert. Etwa ein Fünftel bis ein Viertel der Betroffenen hat eine primäre ziliäre Dyskinesie (Defekt der Dyneinarme) mit chronischer Sinusitis, Bronchiektasen und männlicher Infertilität. Praktisch wichtig: Appendizitisschmerz links, EKG-Elektroden spiegeln."
  },
  {
    id: "miliartuberkulose", fach: "Radiologie",
    loesung: "Miliartuberkulose",
    auch: ["Miliartuberkulose", "Miliar-TBC", "Miliar-Tbc", "miliare Tuberkulose"],
    befund: ["Unzählige kleinste, gleichmäßig verteilte Fleckschatten in beiden Lungen", "Alle Lungenfelder betroffen"],
    merke: "Hirsekorngroße Herde (lat. milium), gleichmäßig von oben bis unten: hämatogene Streuung.",
    dd: "Miliare Metastasen (Schilddrüse, Niere), Silikose, Sarkoidose, Histoplasmose",
    mehr: "Hämatogene Aussaat von Mycobacterium tuberculosis, vor allem bei Immunsuppression. Beteiligt sein können Meningen, Leber, Milz und Knochenmark, am Augenhintergrund finden sich Aderhauttuberkel. Der Tuberkulin-Hauttest ist häufig falsch negativ. Therapie: Isoniazid, Rifampicin, Ethambutol und Pyrazinamid für 2 Monate, danach Isoniazid plus Rifampicin."
  },
  {
    id: "tbc-kaverne", fach: "Radiologie",
    loesung: "Kavernöse Lungentuberkulose",
    auch: ["Tuberkulose", "TBC", "Tbc", "Lungentuberkulose", "Kaverne", "kavernöse Tuberkulose", "tuberkulöse Kaverne"],
    befund: ["Große, dünnwandige Aufhellung im linken Oberfeld: Kaverne", "Darunter fleckige und streifige Infiltrate", "Volumenminderung des linken Oberlappens"],
    merke: "Oberlappen plus Höhle: Tuberkulose, bis das Gegenteil bewiesen ist. Patient isolieren.",
    dd: "Lungenabszess, zerfallendes Plattenepithelkarzinom, Granulomatose mit Polyangiitis, Aspergillom",
    mehr: "Postprimäre Tuberkulose bevorzugt die gut belüfteten Oberlappen. Bei Anschluss der Kaverne an einen Bronchus ist sie offen und ansteckend. Diagnostik: drei Sputumproben für Mikroskopie, PCR und Kultur (Goldstandard mit Resistenztestung). Erkrankung und Tod sind meldepflichtig. Alte Kavernen können sich mit Aspergillus besiedeln."
  },
  {
    id: "adpkd", fach: "Radiologie",
    loesung: "Autosomal-dominante polyzystische Nierenerkrankung (ADPKD)",
    auch: ["ADPKD", "polyzystische Nierenerkrankung", "Zystennieren", "Zystenniere", "polyzystische Nieren", "autosomal-dominante polyzystische Nierenerkrankung"],
    befund: ["Beide Nieren vergrößert und von zahllosen Zysten durchsetzt", "Zusätzlich einzelne Leberzysten"],
    merke: "Zystennieren plus plötzlicher Kopfschmerz: an ein rupturiertes Hirnarterienaneurysma denken.",
    dd: "Erworbene Zysten bei Dialyse, tuberöse Sklerose, Von-Hippel-Lindau-Syndrom, ARPKD beim Kind",
    mehr: "Mutation in PKD1 (Chromosom 16, häufiger und schwerer) oder PKD2 (Chromosom 4). Folgen sind Hypertonie, Hämaturie, Zysteninfekte und terminale Niereninsuffizienz im mittleren Alter. Extrarenal: Leberzysten, intrakranielle Aneurysmen, Mitralklappenprolaps, Divertikulose. Therapie: strenge Blutdruckeinstellung mit ACE-Hemmer oder Sartan, bei rascher Progression Tolvaptan."
  },
  {
    id: "achalasie", fach: "Radiologie",
    loesung: "Achalasie",
    auch: ["Achalasie", "Ösophagusachalasie", "Megaösophagus"],
    befund: ["Ösophagusbreischluck: massiv erweiterter Ösophagus", "Spitz zulaufende Enge am unteren Sphinkter: Vogelschnabel oder Sektglas"],
    merke: "Dysphagie für Festes und Flüssiges gleichzeitig spricht für eine Motilitätsstörung.",
    dd: "Pseudoachalasie bei Kardiakarzinom, peptische Stenose, Chagas-Krankheit",
    mehr: "Untergang hemmender Neurone im Plexus myentericus, dadurch fehlende Erschlaffung des unteren Ösophagussphinkters. Goldstandard ist die hochauflösende Manometrie (Chicago-Klassifikation, Typ I bis III). Eine Endoskopie schließt ein Karzinom aus. Therapie: pneumatische Dilatation, laparoskopische Heller-Myotomie mit Fundoplikatio oder perorale endoskopische Myotomie (POEM)."
  },
  {
    id: "glioblastom", fach: "Neuroradiologie",
    loesung: "Glioblastom",
    auch: ["Glioblastom", "Glioblastoma multiforme", "GBM"],
    befund: ["MRT T1 mit Kontrastmittel: girlandenförmig anreichernder Ringtumor links temporal (im Bild rechts)", "Zentrale Nekrose", "Umgebungsödem mit Raumforderungswirkung"],
    merke: "Dicke, unregelmäßige Ringanreicherung mit Nekrose: Glioblastom. Dünner, glatter Ring mit Diffusionsstörung: Abszess.",
    dd: "Metastase, Hirnabszess, primäres ZNS-Lymphom",
    mehr: "Häufigster maligner hirneigener Tumor des Erwachsenen, ZNS-WHO-Grad 4, nach WHO 2021 definitionsgemäß IDH-Wildtyp. Histologisch: strichförmige Nekrosen mit Pseudopalisaden und Gefäßproliferation. Behandelt wird mit Resektion, Bestrahlung und Temozolomid (Stupp-Schema). Eine Methylierung des MGMT-Promotors sagt besseres Ansprechen voraus. Das mediane Überleben liegt bei etwa 15 Monaten."
  },
  {
    id: "bambusstab", fach: "Rheuma & Bewegungsapparat",
    loesung: "Axiale Spondyloarthritis: Morbus Bechterew (Bambusstab-Wirbelsäule)",
    auch: ["Morbus Bechterew", "Bechterew", "ankylosierende Spondylitis", "Spondylitis ankylosans", "axiale Spondyloarthritis", "Bambusstab", "Bambusstabwirbelsäule"],
    befund: ["Durchgehende Syndesmophyten überbrücken alle Wirbelkörper", "Verknöcherte Bänder als helle Mittellinie", "Iliosakralgelenke nicht mehr abgrenzbar"],
    merke: "Junger Mann, tiefer Rückenschmerz nachts und morgens, besser bei Bewegung: an Bechterew denken.",
    dd: "Diffuse idiopathische Skeletthyperostose (Morbus Forestier), Psoriasisarthritis, degenerative Spondylose",
    mehr: "Zu etwa 90 % HLA-B27-positiv. Früh ist die Sakroiliitis im MRT sichtbar, spät entsteht die versteifte Wirbelsäule. Klinische Tests: Schober, Ott, Mennell, Finger-Boden-Abstand. Extraartikulär vor allem anteriore Uveitis. Therapie: Bewegung und NSAR, danach Biologika gegen TNF-α oder IL-17 oder JAK-Inhibitoren. Vorsicht: Schon kleine Traumen können instabile Wirbelfrakturen auslösen."
  },
  {
    id: "skaphoidfraktur", fach: "Radiologie",
    loesung: "Skaphoidfraktur (Kahnbeinfraktur)",
    auch: ["Skaphoidfraktur", "Kahnbeinfraktur", "Scaphoidfraktur", "Os-scaphoideum-Fraktur"],
    befund: ["Querer Frakturspalt im mittleren Drittel des Os scaphoideum"],
    merke: "Druckschmerz in der Tabatière nach Sturz: ruhigstellen und CT oder MRT, auch bei unauffälligem Röntgen.",
    dd: "Distale Radiusfraktur, skapholunäre Dissoziation, Rhizarthrose",
    mehr: "Häufigste Fraktur der Handwurzel. Die Durchblutung kommt von distal, daher drohen bei proximalen Frakturen avaskuläre Nekrose und Pseudarthrose. Unverschobene Brüche des mittleren und distalen Drittels können konservativ behandelt werden, verschobene und proximale verschraubt man, meist mit einer Herbert-Schraube."
  },
  {
    id: "nierenausgussstein", fach: "Radiologie",
    loesung: "Nierenbeckenausgussstein (Struvitstein)",
    auch: ["Ausgussstein", "Nierenausgussstein", "Nierenbeckenausgussstein", "Korallenstein", "Struvitstein", "Hirschgeweihstein", "Nephrolithiasis", "Nierensteine", "Nierenstein"],
    befund: ["Links geweihartige, röntgendichte Verkalkung, die das Nierenbeckenkelchsystem ausfüllt", "Rechts projizieren sich weitere Konkremente"],
    merke: "Geweihförmiger Stein: Struvit durch ureasebildende Keime wie Proteus, Urin alkalisch.",
    dd: "Nephrokalzinose, Gallensteine, verkalkte Zysten",
    mehr: "Urease spaltet Harnstoff zu Ammoniak, der Urin-pH steigt und Magnesium-Ammonium-Phosphat fällt aus. Frauen sind häufiger betroffen. Unbehandelt drohen chronische Pyelonephritis, Urosepsis und Funktionsverlust. Methode der Wahl ist die perkutane Nephrolitholapaxie, dazu gezielte antibiotische Therapie und Metaphylaxe."
  },
  {
    id: "spondylolisthesis", fach: "Radiologie",
    loesung: "Spondylolisthesis (Wirbelgleiten)",
    auch: ["Spondylolisthesis", "Wirbelgleiten", "Spondylolisthese", "Spondylolisthesis vera"],
    befund: ["Seitliche Lendenwirbelsäule: der unterste Lendenwirbel ist gegenüber dem Kreuzbein nach ventral verschoben", "Stufe in der Hinterkantenlinie"],
    merke: "Schweregrad nach Meyerding: I unter 25 %, II bis 50 %, III bis 75 %, IV über 75 %. Komplettes Abkippen heißt Spondyloptose.",
    dd: "Degenerative Pseudospondylolisthesis, Wirbelfraktur, Bandscheibenvorfall",
    mehr: "Ursache der echten Form ist meist eine Spondylolyse, also ein Spalt in der Pars interarticularis, oft bei Sportarten mit Hyperlordosierung (Turnen, Speerwurf). In der Schrägaufnahme trägt das „Hündchen“ dann ein Halsband. Klinisch Kreuzschmerz und Sprungschanzenphänomen. Meist konservative Therapie, bei neurologischen Ausfällen oder hochgradigem Gleiten Spondylodese."
  },
  {
    id: "blasenmole", fach: "Sonographie",
    loesung: "Blasenmole",
    auch: ["Blasenmole", "Hydatidiforme Mole", "Traubenmole", "Schneegestöber", "gestationelle Trophoblasterkrankung", "Molenschwangerschaft"],
    befund: ["Transvaginaler Ultraschall: echoreiche Masse im Uterus", "Durchsetzt von vielen kleinen, echofreien Bläschen", "Kein Embryo erkennbar"],
    merke: "Schneegestöber im Ultraschall, sehr hohes hCG, Uterus größer als erwartet: Blasenmole.",
    dd: "Verhaltener Abort mit hydropischer Plazenta, Chorionkarzinom, Partialmole",
    mehr: "Die komplette Mole ist meist 46,XX mit rein väterlichem Genom, die Partialmole triploid. Symptome sind Blutung, ausgeprägte Hyperemesis und frühe Präeklampsie; hohes hCG kann über den TSH-Rezeptor eine Hyperthyreose auslösen. Therapie: Saugkürettage, danach hCG-Kontrollen bis zur Normalisierung und mindestens 6 Monate weiter bei sicherer Verhütung, weil ein Chorionkarzinom entstehen kann."
  },
  {
    id: "gallenstein", fach: "Sonographie",
    loesung: "Cholezystolithiasis (Gallenblasenstein)",
    auch: ["Cholezystolithiasis", "Gallenstein", "Gallenblasenstein", "Gallensteine", "Cholelithiasis"],
    befund: ["Echofreie Gallenblase mit echoreichem Reflex im Lumen", "Dahinter dorsaler Schallschatten", "Wand zart"],
    merke: "Echoreicher Reflex, dorsaler Schallschatten, lageverschieblich: Stein. Polyp: kein Schatten, nicht verschieblich.",
    dd: "Gallenblasenpolyp, Sludge, Darmgas",
    mehr: "Die „6 F“ als Risikofaktoren: female, fat, fertile, forty, fair, family. Asymptomatische Steine werden in der Regel nicht operiert, symptomatische laparoskopisch. Bei akuter Cholezystitis (Wandverdickung, Dreischichtung, sonographisches Murphy-Zeichen) operiert man früh, möglichst innerhalb von 24 Stunden nach Aufnahme. Komplikationen: Choledocholithiasis, biliäre Pankreatitis, Gallensteinileus, Mirizzi-Syndrom."
  },
  {
    id: "hydronephrose", fach: "Sonographie",
    loesung: "Harnstauungsniere (Hydronephrose)",
    auch: ["Hydronephrose", "Harnstauungsniere", "Harnstau", "Nierenstau", "Harnstauung", "Nierenbeckenabgangsstenose"],
    befund: ["Ultraschall der Niere: erweitertes, echofreies Nierenbecken", "Mit den erweiterten Kelchen verbunden, der Parenchymsaum ist erhalten"],
    merke: "Echofreie Räume, die miteinander zusammenhängen: Stau. Runde Räume ohne Verbindung: Zysten.",
    dd: "Parapelvine Zysten, ampulläres Nierenbecken, Gefäße im Hilus (Doppler hilft)",
    mehr: "Hier lag eine Nierenbeckenabgangsstenose vor. Sonst sind beim Erwachsenen Uretersteine die häufigste Ursache, weiter Prostatahyperplasie, Tumoren, Morbus Ormond und Schwangerschaft. Gradeinteilung I bis IV nach Kelchform und Parenchym. Stau plus Fieber ist ein Notfall: sofortige Entlastung über Doppel-J-Schiene oder Nephrostomie."
  },

  // ---------------------------------------------------------- EKG
  {
    id: "vorhofflimmern", fach: "EKG",
    loesung: "Vorhofflimmern",
    auch: ["Vorhofflimmern", "VHF", "absolute Arrhythmie", "Vorhofflimmern mit absoluter Arrhythmie"],
    befund: ["Völlig unregelmäßige RR-Abstände", "Keine P-Wellen, stattdessen feine Flimmerwellen", "Schmale QRS-Komplexe, Frequenz um 98/min"],
    merke: "Unregelmäßig unregelmäßig und keine P-Wellen: Vorhofflimmern.",
    dd: "Vorhofflattern mit wechselnder Überleitung, multifokale atriale Tachykardie, viele supraventrikuläre Extrasystolen",
    mehr: "Häufigste anhaltende Herzrhythmusstörung. Das Schlaganfallrisiko schätzt man mit dem CHA₂DS₂-VA-Score, bevorzugt werden direkte orale Antikoagulanzien. Danach Frequenzkontrolle (Betablocker) oder Rhythmuskontrolle (Kardioversion, Antiarrhythmika, Pulmonalvenenisolation). Vor Kardioversion bei Dauer über 24 Stunden oder unklarer Dauer: Thromben ausschließen oder 3 Wochen antikoagulieren. Immer TSH bestimmen."
  },
  {
    id: "wpw", fach: "EKG",
    loesung: "Wolff-Parkinson-White-Syndrom (Präexzitation)",
    auch: ["WPW", "Wolff-Parkinson-White", "WPW-Syndrom", "Präexzitation", "Präexzitationssyndrom", "Delta-Welle"],
    befund: ["Kurze PQ-Zeit", "Träger Anstieg des QRS-Komplexes: Delta-Welle, gut in I, aVL und V4 bis V6", "Verbreiterter QRS, negative Komplexe in III und aVF wie bei altem Infarkt"],
    merke: "Kurze PQ-Zeit, Delta-Welle, breiter QRS. Bei Vorhofflimmern mit WPW kein Verapamil, Adenosin, Digitalis oder Amiodaron i.v.",
    dd: "Hinterwandinfarkt, Schenkelblock, Linkshypertrophie",
    mehr: "Akzessorische Leitungsbahn (Kent-Bündel) mit vorzeitiger Erregung der Kammer. Bei der orthodromen AV-Reentry-Tachykardie ist der QRS schmal und die Delta-Welle verschwindet. Gefährlich ist Vorhofflimmern mit schneller Überleitung über die Bahn, es kann in Kammerflimmern degenerieren; dann Ajmalin oder Kardioversion. Kurativ ist die Katheterablation."
  },
  {
    id: "av-block-3", fach: "EKG",
    loesung: "AV-Block III. Grades",
    auch: ["AV-Block III", "AV-Block 3", "AV-Block III. Grades", "AV-Block 3. Grades", "drittgradiger AV-Block", "kompletter AV-Block", "totaler AV-Block"],
    befund: ["P-Wellen (Doppelpfeile) laufen regelmäßig durch", "QRS-Komplexe (gestrichelte Pfeile) langsam und regelmäßig, ohne Bezug zu den P-Wellen", "Breite, deformierte Kammerkomplexe: ventrikulärer Ersatzrhythmus"],
    merke: "Vorhof und Kammer machen, was sie wollen: AV-Dissoziation.",
    dd: "AV-Block II Typ Mobitz und 2:1, isorhythmische Dissoziation",
    mehr: "Ursachen: degenerative Fibrose des Reizleitungssystems, Hinterwandinfarkt, Medikamente (Betablocker, Verapamil, Digitalis), Lyme-Karditis, Hyperkaliämie. Je tiefer das Ersatzzentrum, desto breiter der QRS und desto langsamer die Frequenz. Akut: Atropin wirkt bei tiefem Block oft nicht, dann Adrenalin oder transkutane Stimulation. Definitiv Schrittmacher, wenn keine reversible Ursache vorliegt."
  },
  {
    id: "torsade", fach: "EKG",
    loesung: "Torsade-de-pointes-Tachykardie",
    auch: ["Torsade de pointes", "Torsades de pointes", "Torsade", "Torsaden", "Spitzenumkehrtachykardie", "TdP"],
    befund: ["Polymorphe Breitkomplextachykardie", "Amplitude nimmt spindelförmig zu und ab, die QRS-Achse dreht sich um die Grundlinie", "Beginn nach langer Pause und früh einfallendem Schlag"],
    merke: "Spindelform bei langem QT: Magnesium i.v., auch bei normalem Magnesiumspiegel.",
    dd: "Kammerflimmern, monomorphe ventrikuläre Tachykardie, Bewegungsartefakt",
    mehr: "Entsteht durch frühe Nachdepolarisationen bei QT-Verlängerung, angeboren (Romano-Ward, Jervell-Lange-Nielsen) oder erworben (Makrolide, Fluorchinolone, Antipsychotika, Methadon, Hypokaliämie, Hypomagnesiämie). Therapie: Auslöser absetzen, Magnesiumsulfat 2 g i.v., Kalium hochnormal einstellen, Frequenz anheben. Bei Instabilität Defibrillation, kein Amiodaron."
  },
  {
    id: "vorderwandinfarkt", fach: "EKG",
    loesung: "Akuter Vorderwandinfarkt (STEMI)",
    auch: ["Vorderwandinfarkt", "STEMI", "Vorderwand-STEMI", "anteriorer STEMI", "Myokardinfarkt", "Herzinfarkt", "anterolateraler Infarkt", "LAD-Verschluss"],
    befund: ["ST-Hebungen aus dem absteigenden R in V2 bis V5", "Ebenso in I und aVL: Beteiligung der Seitenwand", "Spiegelbildliche ST-Senkungen in II, III und aVF"],
    merke: "V1 bis V6 plus I und aVL: proximaler Verschluss des RIVA (LAD).",
    dd: "Perikarditis (diffuse Hebungen ohne Spiegelbild), frühe Repolarisation, Ventrikelaneurysma",
    mehr: "Zeit ist Myokard: Koronarintervention innerhalb von 120 Minuten nach Diagnose, sonst Lyse. Basis sind Acetylsalicylsäure, Heparin und ein P2Y12-Inhibitor. Sauerstoff nur bei einer Sättigung unter 90 %. Frühkomplikationen: Kammerflimmern und kardiogener Schock. Später Papillarmuskelabriss, Ventrikelseptumdefekt, Wandruptur, Aneurysma und Dressler-Syndrom."
  },
  {
    id: "brugada", fach: "EKG",
    loesung: "Brugada-Syndrom",
    auch: ["Brugada-Syndrom", "Brugada", "Brugada-EKG"],
    befund: ["Drei EKG-Muster in V1 bis V3 nebeneinander", "Typ 1: zeltförmig (coved) abfallende ST-Hebung mit negativem T", "Typ 2 und 3: sattelförmige ST-Hebung"],
    merke: "Nur Typ 1 ist diagnostisch. Fieber demaskiert und ist gefährlich, also konsequent senken.",
    dd: "Rechtsschenkelblock, Vorderwandinfarkt, arrhythmogene rechtsventrikuläre Kardiomyopathie",
    mehr: "Kanalopathie, häufig autosomal-dominant, oft SCN5A mit Funktionsverlust des Natriumkanals. Typisch sind Synkopen und plötzlicher Herztod in Ruhe oder im Schlaf, besonders bei Männern mittleren Alters. Ein unklares EKG lässt sich mit Ajmalin demaskieren. Nach überlebtem Kreislaufstillstand ICD-Implantation; Natriumkanalblocker meiden."
  },

  // ---------------------------------------------------------- Blut und Histologie
  {
    id: "aml-auerstaebchen", fach: "Hämatologie",
    loesung: "Akute myeloische Leukämie (Auerstäbchen)",
    auch: ["AML", "akute myeloische Leukämie", "Auerstäbchen", "Auer-Stäbchen", "akute Leukämie"],
    befund: ["Große Blasten mit feinem Chromatin und Nukleolen", "Basophiles Zytoplasma, in einzelnen Zellen rötliche Stäbchen", "Kaum reife Granulozyten"],
    merke: "Auerstäbchen beweisen die myeloische Reihe. Ganze Bündel (Faggot-Zellen) sprechen für die Promyelozytenleukämie.",
    dd: "Akute lymphatische Leukämie, myelodysplastische Neoplasie, leukämoide Reaktion",
    mehr: "Auerstäbchen sind kristallisierte azurophile Granula und Myeloperoxidase-positiv. Klinisch stehen Anämie, Blutungen und Infekte im Vordergrund. In der Regel sind mindestens 20 % Blasten gefordert, bei bestimmten genetischen Veränderungen weniger. Die Promyelozytenleukämie mit t(15;17) ist wegen der Verbrauchskoagulopathie ein Notfall und wird schon bei Verdacht mit ATRA behandelt, meist zusammen mit Arsentrioxid."
  },
  {
    id: "sichelzellen", fach: "Hämatologie",
    loesung: "Sichelzellkrankheit",
    auch: ["Sichelzellkrankheit", "Sichelzellanämie", "Sichelzellenanämie", "Sichelzellen", "HbS", "Drepanozytose"],
    befund: ["Zahlreiche sichelförmig verformte, an beiden Enden spitze Erythrozyten", "Daneben Targetzellen und normal geformte Zellen"],
    merke: "Punktmutation in Codon 6 der β-Kette: Glutamat wird durch Valin ersetzt.",
    dd: "Elliptozytose, β-Thalassämie, Artefakt",
    mehr: "Desoxygeniertes HbS polymerisiert und verformt die Zellen. Folgen sind Hämolyse, vasookklusive Schmerzkrisen, akutes Thoraxsyndrom, Schlaganfall und Autosplenektomie mit Infektanfälligkeit für bekapselte Keime. Diagnose per Hb-Elektrophorese oder HPLC. Therapie: Hydroxycarbamid (erhöht HbF), Impfungen, Penicillinprophylaxe, Austauschtransfusion; kurativ Stammzelltransplantation oder Gentherapie."
  },
  {
    id: "malaria-tropica", fach: "Mikrobiologie & Parasiten",
    loesung: "Malaria tropica (Plasmodium falciparum)",
    auch: ["Malaria", "Malaria tropica", "Plasmodium falciparum", "Plasmodien", "Plasmodium"],
    befund: ["Feine, blaue Siegelringformen in den Erythrozyten", "Einzelne Zellen mehrfach befallen", "Teils zwei Chromatinpunkte pro Ring"],
    merke: "Fieber nach Tropenaufenthalt ist Malaria, bis das Gegenteil bewiesen ist.",
    dd: "Babesiose (Tetraden, Malteserkreuz), Malaria tertiana, aufgelagerte Thrombozyten",
    mehr: "Dicker Tropfen zum Nachweis (Anreicherung), dünner Ausstrich zur Artbestimmung und Parasitendichte. Für P. falciparum typisch sind Mehrfachbefall, zarte Ringe und bananenförmige Gametozyten. Komplizierte Malaria: Bewusstseinsstörung, Niereninsuffizienz, schwere Anämie, Azidose, Hypoglykämie oder hohe Parasitämie. Kompliziert Artesunat i.v., unkompliziert Artemether/Lumefantrin oder ein anderes ACT."
  },
  {
    id: "fragmentozyten", fach: "Hämatologie",
    loesung: "Fragmentozyten (Schistozyten) bei thrombotischer Mikroangiopathie",
    auch: ["Fragmentozyten", "Schistozyten", "thrombotische Mikroangiopathie", "TTP", "HUS", "TMA", "thrombotisch-thrombozytopenische Purpura", "hämolytisch-urämisches Syndrom"],
    befund: ["Markierte Zellen: Erythrozytenbruchstücke in Helm- und Dreiecksform", "Thrombozyten fehlen im Blickfeld"],
    merke: "Fragmentozyten plus Thrombopenie: TTP oder HUS, bis das Gegenteil bewiesen ist. Bei TTP keine Thrombozyten geben.",
    dd: "DIC, mechanische Herzklappe, maligne Hypertonie, HELLP-Syndrom",
    mehr: "Hier lag eine TTP vor: Mangel an ADAMTS13, meist durch Autoantikörper, dadurch ultragroße von-Willebrand-Multimere und Mikrothromben. Therapie sofort mit Plasmaaustausch, Steroiden, Rituximab und Caplacizumab. Das typische HUS entsteht durch Shigatoxin bildende E. coli (EHEC) mit führendem Nierenversagen, das atypische durch Komplementdefekte (Eculizumab)."
  },
  {
    id: "howell-jolly", fach: "Hämatologie",
    loesung: "Howell-Jolly-Körperchen (Asplenie)",
    auch: ["Howell-Jolly-Körperchen", "Howell-Jolly", "Asplenie", "Zustand nach Splenektomie", "Hyposplenismus", "Splenektomie"],
    befund: ["Einzelner, runder, dunkelvioletter Einschluss im Erythrozyten (Pfeil)", "Meist randständig, scharf begrenzt"],
    merke: "Die Milz fehlt oder arbeitet nicht: Impfschutz prüfen und Fieber als Notfall behandeln.",
    dd: "Basophile Tüpfelung, Heinz-Innenkörper, Malariaringe, Pappenheimer-Körperchen",
    mehr: "Kernreste (DNA), die eine gesunde Milz entfernt. Sie treten nach Splenektomie und bei funktioneller Asplenie auf, etwa bei Sichelzellkrankheit oder Zöliakie. Gefürchtet ist die foudroyante Sepsis (OPSI) durch Pneumokokken. Impfungen gegen Pneumokokken, Meningokokken (ACWY und B) und Haemophilus influenzae Typ b, dazu jährlich Influenza; Notfallantibiotikum und Notfallausweis mitgeben."
  },
  {
    id: "hodgkin", fach: "Hämatologie",
    loesung: "Hodgkin-Lymphom (Reed-Sternberg-Zelle)",
    auch: ["Hodgkin-Lymphom", "Morbus Hodgkin", "Hodgkin", "Reed-Sternberg-Zelle", "Reed-Sternberg", "Sternberg-Reed-Zelle", "Sternberg-Reed", "Lymphogranulomatose"],
    befund: ["In der Bildmitte eine große, zweikernige Zelle", "Prominente eosinophile Nukleolen: Eulenaugen", "Umgeben von einem dichten entzündlichen Infiltrat"],
    merke: "Eulenaugen, CD30- und CD15-positiv, meist CD20-negativ.",
    dd: "Großzellig-anaplastisches Lymphom, infektiöse Mononukleose, Lymphknotenmetastase",
    mehr: "Reed-Sternberg-Zellen stammen von B-Zellen des Keimzentrums und machen nur etwa 1 % des Tumorgewebes aus. Zwei Altersgipfel: um 30 und über 60 Jahre. Typisch sind schmerzlose zervikale Lymphknoten, B-Symptomatik und seltener der Alkoholschmerz. Stadien nach Ann Arbor (Lugano), Staging mit PET/CT. Therapie: ABVD plus Bestrahlung in frühen, BrECADD in fortgeschrittenen Stadien, meist kurativ."
  },
  {
    id: "psammomkoerper", fach: "Pathologie & Histologie", bild: "bilder/psammomkoerper-neu.jpg",
    loesung: "Psammomkörper",
    auch: ["Psammomkörper", "Psammomkörperchen", "Psammom-Körperchen", "papilläres Schilddrüsenkarzinom"],
    befund: ["Konzentrisch lamellierte, basophile Verkalkung", "Umgebendes kollagenes Stroma eines papillären Schilddrüsenkarzinoms (HE-Färbung)"],
    merke: "PSaMMoma: Papilläres Schilddrüsenkarzinom, Seröses Ovarialkarzinom, Meningeom, Mesotheliom.",
    dd: "Hornperle beim Plattenepithelkarzinom, Corpora amylacea, dystrophe Verkalkung",
    mehr: "Lamellär geschichtete Verkalkungen, die um nekrotische Einzelzellen entstehen. Im papillären Schilddrüsenkarzinom kommen Milchglaskerne, Kernkerben und Kerneinschlüsse hinzu; dieses metastasiert lymphogen und hat eine sehr gute Prognose."
  },
  {
    id: "haarzellleukaemie", fach: "Hämatologie",
    loesung: "Haarzellleukämie",
    auch: ["Haarzellleukämie", "Haarzell-Leukämie", "Haarzellen", "HCL"],
    befund: ["Mittelgroße lymphatische Zellen mit hellblauem Zytoplasma", "Feine, haarartige Zytoplasmaausläufer rundum"],
    merke: "Älterer Mann, große Milz, Panzytopenie, trockene Knochenmarkpunktion: Haarzellleukämie.",
    dd: "Splenisches Marginalzonenlymphom, CLL, Haarzellleukämie-Variante",
    mehr: "Reifzellige B-Zell-Neoplasie, fast immer mit BRAF-V600E-Mutation. Immunphänotyp: CD11c, CD25, CD103 und CD123 positiv, historisch Tartrat-resistente saure Phosphatase. Durch Retikulinfaservermehrung ist die Aspiration oft leer (Punctio sicca). Therapie der Wahl ist Cladribin, oft mit Rituximab, bei gutem Langzeitverlauf."
  },
  {
    id: "ziehl-neelsen", fach: "Mikrobiologie & Parasiten",
    loesung: "Mycobacterium tuberculosis (Ziehl-Neelsen-Färbung)",
    auch: ["Tuberkulose", "Mycobacterium tuberculosis", "Mykobakterien", "säurefeste Stäbchen", "Ziehl-Neelsen", "TBC", "Ziehl-Neelsen-Färbung"],
    befund: ["Schlanke, leicht gebogene, rote Stäbchen", "Blauer Hintergrund durch die Gegenfärbung mit Methylenblau"],
    merke: "Rote Stäbchen auf blauem Grund: säurefest. Die Mikroskopie unterscheidet nicht zwischen den Mykobakterienarten.",
    dd: "Nichttuberkulöse Mykobakterien, Nokardien (nur partiell säurefest), Mycobacterium leprae",
    mehr: "Die wachsartige Zellwand mit Mykolsäuren hält das Karbolfuchsin auch nach Salzsäure-Alkohol fest. Für einen positiven Befund braucht es etwa 5.000 bis 10.000 Keime pro Milliliter, die Kultur ist viel empfindlicher, dauert aber Wochen. PCR-Tests liefern in Stunden Art und Rifampicinresistenz. Die Säurefestigkeit von Tuberkelbakterien beschrieb übrigens Paul Ehrlich 1882."
  },
  {
    id: "kryptokokken", fach: "Mikrobiologie & Parasiten",
    loesung: "Kryptokokken (Tuschepräparat)",
    auch: ["Kryptokokken", "Cryptococcus neoformans", "Kryptokokkenmeningitis", "Kryptokokkose", "Cryptococcus", "Kryptokokken-Meningitis"],
    befund: ["Runde Hefezellen mit breitem, hellem Hof", "Dunkler Hintergrund: Tusche dringt nicht in die Kapsel ein"],
    merke: "Heller Hof im Tuschepräparat des Liquors bei AIDS: Kryptokokkenmeningitis.",
    dd: "Candida (Pseudohyphen), Luftblasen, Leukozyten im Tuschepräparat",
    mehr: "Bekapselte Hefe, die über Taubenkot und Inhalation aufgenommen wird. Eine Meningoenzephalitis entsteht vor allem bei CD4-Zellzahlen unter 100/µl, typisch mit stark erhöhtem Hirndruck und wenig Meningismus. Empfindlicher als Tusche ist der Antigennachweis. Therapie: liposomales Amphotericin B (nach WHO einmalig hoch dosiert) plus Flucytosin und Fluconazol, danach Fluconazol allein; wiederholte Entlastungspunktionen."
  },
  {
    id: "uratkristalle", fach: "Rheuma & Bewegungsapparat",
    loesung: "Uratkristalle (Gicht)",
    auch: ["Gicht", "Uratkristalle", "Arthritis urica", "Harnsäurekristalle", "Natriumuratkristalle", "Mononatriumurat"],
    befund: ["Lange, spitze Kristallnadel", "Doppelbrechend unter polarisiertem Licht", "Gelenkpunktat mit Leukozyten im Hintergrund"],
    merke: "Gicht: nadelförmig, negativ doppelbrechend, parallel gelb. Pseudogicht: rhomboid, positiv doppelbrechend, parallel blau.",
    dd: "Chondrokalzinose (Pseudogicht), septische Arthritis, Steroidkristalle",
    mehr: "Kristalle in Leukozyten beweisen den akuten Anfall, der klassisch das Großzehengrundgelenk trifft (Podagra). Der Harnsäurespiegel kann im Anfall normal sein. Eine septische Arthritis schließt man per Gramfärbung und Kultur aus. Anfall: NSAR, Colchicin oder Prednisolon. Dauertherapie: Allopurinol oder Febuxostat, Ziel unter 6 mg/dl."
  },
  {
    id: "siegelringzellkarzinom", fach: "Pathologie & Histologie",
    loesung: "Siegelringzellkarzinom des Magens",
    auch: ["Siegelringzellkarzinom", "Siegelringkarzinom", "Siegelringzellen", "Magenkarzinom", "diffuses Magenkarzinom"],
    befund: ["Oben normale Magendrüsen", "Darunter in der Lamina propria einzeln liegende Zellen mit großer, blasser Schleimvakuole", "Zellkern sichelförmig an den Rand gedrängt"],
    merke: "Ein Kern am Rand, viel Schleim: Siegelring. Absiedlung in beide Ovarien heißt Krukenberg-Tumor.",
    dd: "Xanthom, muziphager Makrophage, Metastase eines lobulären Mammakarzinoms",
    mehr: "Diffuser Typ nach Laurén mit Verlust von E-Cadherin (CDH1), auch als erbliches diffuses Magenkarzinom. Wächst infiltrierend bis zur Linitis plastica, daher endoskopisch leicht zu übersehen und mit größerem Resektionsabstand operiert. Therapie: perioperative Chemotherapie (FLOT), seit 2026 auch mit Durvalumab, und Gastrektomie mit D2-Lymphadenektomie."
  },
  {
    id: "negri-koerperchen", fach: "Pathologie & Histologie",
    loesung: "Negri-Körperchen (Tollwut)",
    auch: ["Negri-Körperchen", "Negri", "Tollwut", "Rabies", "Tollwut-Enzephalitis", "Lyssavirus"],
    befund: ["Großes Neuron mit bläschenförmigem Kern", "Im Zytoplasma mehrere rundliche, rötliche Einschlüsse"],
    merke: "Runde eosinophile Einschlüsse im Zytoplasma von Neuronen, vor allem Hippocampus und Purkinje-Zellen: Tollwut.",
    dd: "Lewy-Körperchen, Herpes-Einschlüsse (im Kern), Lafora-Körperchen",
    mehr: "Lyssavirus aus der Familie der Rhabdoviren, das retrograd entlang der Axone ins ZNS wandert. Klinisch Parästhesien an der Bissstelle, dann Hydrophobie, Erregung oder Lähmung; danach praktisch immer tödlich. Entscheidend ist die Postexpositionsprophylaxe: Wunde sofort gründlich mit Seife spülen, aktive Impfung und bei Kategorie III Immunglobulin. Deutschland gilt für terrestrische Tollwut als frei, Fledermäuse bleiben ein Risiko."
  },

  // ---------------------------------------------------------- Infektiologie
  {
    id: "giardia", fach: "Mikrobiologie & Parasiten",
    loesung: "Giardia lamblia (Lambliasis)",
    auch: ["Giardia lamblia", "Giardia", "Lamblien", "Lambliasis", "Giardiasis", "Giardia intestinalis", "Giardia duodenalis"],
    befund: ["Birnenförmiger Trophozoit mit zwei Kernen: „Gesicht“", "Mehrere Geißeln", "Dunkler Mediankörper"],
    merke: "Das Bild, das zurückschaut. Fettstühle und Blähungen nach Reise oder See-Wasser.",
    dd: "Trichomonas vaginalis (ein Kern, undulierende Membran), Entamoeba histolytica, Kryptosporidien",
    mehr: "Fäkal-orale Übertragung über Zysten im Trinkwasser. Die Trophozoiten haften am Dünndarmepithel und verursachen Malabsorption ohne Invasion, also keine blutigen Stühle. Diagnose: Stuhlantigen, PCR oder Mikroskopie mehrerer Proben. Gehäuft bei IgA-Mangel. Therapie: Metronidazol oder Tinidazol."
  },
  {
    id: "trypanosomen", fach: "Mikrobiologie & Parasiten",
    loesung: "Trypanosomen (Schlafkrankheit)",
    auch: ["Trypanosomen", "Trypanosoma", "Trypanosoma brucei", "Schlafkrankheit", "afrikanische Trypanosomiasis", "Trypanosomiasis"],
    befund: ["Geschlängelte, violette Einzeller zwischen den Erythrozyten", "Undulierende Membran und freie Geißel", "Liegen extrazellulär"],
    merke: "Afrika: T. brucei, Tsetsefliege, Schlafkrankheit. Südamerika: T. cruzi, Raubwanze, Chagas.",
    dd: "Trypanosoma cruzi (eher C-förmig), Leishmanien (intrazellulär), Mikrofilarien",
    mehr: "T. b. gambiense in West- und Zentralafrika verläuft chronisch und macht die meisten Fälle aus, T. b. rhodesiense in Ostafrika akut. Phasen: Trypanosomenschanker, hämolymphatische Phase mit Winterbottom-Zeichen (nuchale Lymphknoten), dann ZNS-Befall mit gestörtem Schlaf-wach-Rhythmus. Durch Antigenvariation entgeht der Erreger der Immunabwehr. Therapie je nach Stadium, unter anderem mit Fexinidazol."
  },
  {
    id: "spulwurm", fach: "Mikrobiologie & Parasiten",
    loesung: "Spulwurm (Ascaris lumbricoides)",
    auch: ["Spulwurm", "Ascaris lumbricoides", "Ascaris", "Askariasis", "Ascariasis", "Askaris", "Spulwürmer"],
    befund: ["Glatte, runde, weißlich-gelbe Würmer", "Bleistiftdick, mehrere Dezimeter lang, an beiden Enden zugespitzt"],
    merke: "Rund und lang: Spulwurm. Flach und gegliedert: Bandwurm. Klein und fadenförmig: Madenwurm.",
    dd: "Taenia saginata, Trichuris trichiura, Regenwurm in der Toilette",
    mehr: "Orale Aufnahme der Eier, die Larven wandern über Leber und Lunge (Löffler-Infiltrat mit Eosinophilie), werden hochgehustet und verschluckt. Meist asymptomatisch, bei hoher Wurmlast Ileus, Cholangitis oder Pankreatitis. Eier im Stuhl haben eine höckrige Hülle. Therapie: Albendazol oder Mebendazol."
  },
  {
    id: "schweinebandwurm", fach: "Mikrobiologie & Parasiten",
    loesung: "Schweinebandwurm (Taenia solium), Skolex",
    auch: ["Taenia solium", "Schweinebandwurm", "Bandwurm", "Taenia", "Bandwurmkopf", "Skolex"],
    befund: ["Bandwurmkopf (Skolex) mit vier runden Saugnäpfen", "In der Mitte ein Hakenkranz"],
    merke: "Taenia solium hat Haken, Taenia saginata (Rind) hat keine.",
    dd: "Taenia saginata, Echinococcus, Diphyllobothrium latum",
    mehr: "Verzehr von finnenhaltigem Schweinefleisch führt zum Darmbefall. Gefährlicher ist die Aufnahme der Eier: Dann entsteht eine Zystizerkose, im Gehirn eine häufige Ursache von Epilepsie in Endemiegebieten. Darmbefall: Praziquantel oder Niclosamid. Neurozystizerkose: Albendazol, oft mit Praziquantel, unter Steroidschutz."
  },
  {
    id: "madenwurm", fach: "Mikrobiologie & Parasiten",
    loesung: "Madenwurmeier (Enterobius vermicularis)",
    auch: ["Enterobius vermicularis", "Madenwurm", "Madenwürmer", "Oxyuriasis", "Oxyuren", "Enterobiasis", "Madenwurmeier", "Enterobius"],
    befund: ["Ovale Eier mit doppelt konturierter, dünner Schale", "Eine Seite abgeflacht, dadurch D-förmig", "Larve im Inneren erkennbar"],
    merke: "Kind mit nächtlichem Analjuckreiz: Klebestreifentest morgens vor dem Waschen.",
    dd: "Ascaris-Eier (höckrige Hülle), Trichuris-Eier (Zitronenform mit Polpfropfen), Hakenwurmeier",
    mehr: "Häufigste Wurminfektion in Mitteleuropa. Die Weibchen legen nachts perianal Eier ab, durch Kratzen kommt es zur Autoinfektion. Stuhlproben sind meist negativ. Therapie: Mebendazol, Pyrantel oder Albendazol, Wiederholung nach 2 Wochen; Kontaktpersonen im Haushalt mitbehandeln, Nägel kurz schneiden."
  },
  {
    id: "schistosoma", fach: "Mikrobiologie & Parasiten",
    loesung: "Schistosoma mansoni (Bilharziose), Ei mit Seitenstachel",
    auch: ["Schistosoma mansoni", "Bilharziose", "Schistosomiasis", "Schistosoma", "Pärchenegel", "Schistosomen"],
    befund: ["Großes, ovales Ei", "Kräftiger Stachel an der Seite"],
    merke: "Seitenstachel: S. mansoni (Darm). Endstachel: S. haematobium (Blase, Plattenepithelkarzinom).",
    dd: "S. haematobium, S. japonicum (rudimentärer Stachel), Fasciola hepatica",
    mehr: "Zerkarien aus Süßwasserschnecken dringen beim Baden durch die Haut. Nach Zerkariendermatitis und Katayama-Fieber folgt die chronische Phase mit Granulomen um die Eier: bei S. mansoni Kolitis und periportale Leberfibrose mit portaler Hypertension. Therapie: Praziquantel."
  },
  {
    id: "koplik", fach: "Infektiologie",
    loesung: "Koplik-Flecken (Masern)",
    auch: ["Koplik-Flecken", "Koplik", "Masern", "Morbilli", "Koplik'sche Flecken"],
    befund: ["Kleine weißliche Stippchen auf geröteter Wangenschleimhaut", "Gegenüber den Backenzähnen"],
    merke: "Kalkspritzer an der Wange 1 bis 2 Tage vor dem Exanthem: beweisend für Masern.",
    dd: "Soor (abwischbar), Fordyce-Drüsen, Aphthen, Lichen planus",
    mehr: "Hochkontagiöses Paramyxovirus. Prodromi mit Fieber, Husten, Schnupfen und Konjunktivitis, dann konfluierendes Exanthem, das hinter den Ohren beginnt. Komplikationen: Otitis media, Pneumonie, Enzephalitis, nach Jahren subakute sklerosierende Panenzephalitis (SSPE). Meldepflichtig schon bei Verdacht. Schutz: zwei MMR-Impfungen."
  },
  {
    id: "scharlachzunge", fach: "Infektiologie",
    loesung: "Scharlach (weiße Erdbeerzunge)",
    auch: ["Scharlach", "Erdbeerzunge", "Himbeerzunge", "Streptokokken-Angina", "Streptokokkenangina", "Streptokokken-Tonsillitis", "Streptococcus pyogenes", "GAS", "Streptokokken"],
    befund: ["Weiß belegte Zunge mit durchscheinenden, roten, geschwollenen Papillen", "Rote Flecken am weichen Gaumen"],
    merke: "Erst weiß belegte Erdbeerzunge, nach einigen Tagen rote Himbeerzunge.",
    dd: "Kawasaki-Syndrom, infektiöse Mononukleose, toxisches Schocksyndrom",
    mehr: "Streptococcus pyogenes (Gruppe A) mit erythrogenem Toxin. Typisch: plötzlich Fieber und Halsschmerzen, feinfleckiges Exanthem wie Sandpapier, Betonung der Leisten, periorale Blässe, später Schuppung an Händen und Füßen. Therapie: Penicillin V. Folgekrankheiten sind akutes rheumatisches Fieber und Poststreptokokken-Glomerulonephritis."
  },

  // ---------------------------------------------------------- Klinische Zeichen
  {
    id: "schwanenhals", fach: "Rheuma & Bewegungsapparat",
    loesung: "Schwanenhalsdeformität (rheumatoide Arthritis)",
    auch: ["Schwanenhalsdeformität", "Schwanenhals", "rheumatoide Arthritis", "RA", "Rheuma"],
    befund: ["Überstreckung im Fingermittelgelenk (PIP)", "Beugung im Fingerendgelenk (DIP)", "Schwellung über den Grundgelenken"],
    merke: "Schwanenhals: PIP gestreckt, DIP gebeugt. Knopfloch: genau umgekehrt.",
    dd: "Knopflochdeformität, Jaccoud-Arthropathie bei SLE, Fingerpolyarthrose",
    mehr: "Spätfolge der rheumatoiden Arthritis durch Dysbalance der Strecksehnen. Diese befällt MCP und PIP symmetrisch und spart die DIP aus. Labor: Rheumafaktor und ACPA (spezifischer). Früh Methotrexat, zur Überbrückung Steroide, bei unzureichendem Ansprechen Biologika oder JAK-Inhibitoren. Vor Narkosen an atlantoaxiale Instabilität denken."
  },
  {
    id: "dupuytren", fach: "Rheuma & Bewegungsapparat",
    loesung: "Morbus Dupuytren",
    auch: ["Morbus Dupuytren", "Dupuytren", "Dupuytren-Kontraktur", "Dupuytrensche Kontraktur"],
    befund: ["Knoten und Hauteinziehung in der Hohlhand", "Lage am Strahl des Ringfingers"],
    merke: "Ring- und Kleinfinger zuerst. Tabletop-Test: Hand lässt sich nicht mehr flach auf den Tisch legen.",
    dd: "Schnellender Finger, Ulnarisparese (Krallenhand), Narbenkontraktur",
    mehr: "Fibroproliferation der Palmaraponeurose durch Myofibroblasten. Familiäre Häufung, assoziiert mit männlichem Geschlecht, Diabetes, Alkohol und Epilepsie. Verwandt sind Morbus Ledderhose (Fußsohle) und Induratio penis plastica. Operiert oder nadelfasziotomiert wird bei störender Streckhemmung, Rezidive sind häufig."
  },
  {
    id: "trommelschlegelfinger", fach: "Klinische Zeichen",
    loesung: "Trommelschlegelfinger und Uhrglasnägel",
    auch: ["Trommelschlegelfinger", "Uhrglasnägel", "Trommelschlägelfinger", "digitale Akropachie", "Uhrglasnagel"],
    befund: ["Kolbig aufgetriebene Fingerendglieder", "Stark gewölbte, große Nägel", "Leicht livide Haut"],
    merke: "Schamroth-Zeichen: Legt man zwei Endglieder Nagel an Nagel, fehlt das rautenförmige Fenster.",
    dd: "Hypertrophe Osteoarthropathie, Schilddrüsen-Akropachie, konstitutionell",
    mehr: "Ursachen: Bronchialkarzinom, Lungenfibrose, Bronchiektasen, Mukoviszidose, zyanotische Herzfehler, infektiöse Endokarditis, Leberzirrhose und chronisch-entzündliche Darmerkrankungen. Bei COPD allein untypisch, dann an ein Karzinom denken. Mit Periostreaktion und Gelenkschmerz spricht man von hypertropher Osteoarthropathie (Pierre Marie-Bamberger)."
  },
  {
    id: "raynaud", fach: "Gefäße & Lymphe",
    loesung: "Raynaud-Phänomen",
    auch: ["Raynaud", "Raynaud-Phänomen", "Raynaud-Syndrom", "Morbus Raynaud", "Leichenfinger"],
    befund: ["Scharf begrenzte, wachsweiße Abblassung zweier Finger", "Benachbarte Finger normal bis gerötet"],
    merke: "Trikolore: weiß (Ischämie), blau (Zyanose), rot (Hyperämie).",
    dd: "Akrozyanose, Thrombangiitis obliterans, Embolie, Kryoglobulinämie",
    mehr: "Vasospasmus durch Kälte oder Stress. Primär: jung, weiblich, symmetrisch, ohne Nekrosen, Kapillarmikroskopie normal. Sekundär: vor allem systemische Sklerose, SLE, Vibrationstrauma, Betablocker; Warnzeichen sind Beginn nach dem 40. Lebensjahr, Asymmetrie und Ulzera. Diagnostik mit ANA und Kapillarmikroskopie. Therapie: Kälteschutz, Nikotinverzicht, Nifedipin oder Amlodipin."
  },
  {
    id: "scapula-alata", fach: "Rheuma & Bewegungsapparat",
    loesung: "Scapula alata",
    auch: ["Scapula alata", "Flügelschulter", "Skapula alata", "FSHD", "fazioskapulohumerale Muskeldystrophie", "facioscapulohumerale Muskeldystrophie"],
    befund: ["Abstehende Schulterblätter, die Kanten zeichnen sich deutlich ab", "Verschmächtigte Schulter- und Rückenmuskulatur"],
    merke: "Medial abstehend: Serratus anterior (N. thoracicus longus). Lateral: Trapezius (N. accessorius).",
    dd: "Läsion des N. thoracicus longus, Läsion des N. accessorius, neuralgische Schulteramyotrophie",
    mehr: "Hier Folge einer fazioskapulohumeralen Muskeldystrophie: autosomal-dominant, DUX4-Fehlexpression auf Chromosom 4q35, mit asymmetrischer Schwäche von Gesicht, Schultergürtel und Oberarm. Häufiger ist die Läsion des N. thoracicus longus, etwa durch Rucksacktragen oder nach Axilladissektion; sie zeigt sich beim Abstützen an der Wand."
  },

  // ---------------------------------------------------------- Genetik und Chemie
  {
    id: "klinefelter", fach: "Genetik & Fehlbildungen",
    loesung: "Klinefelter-Syndrom (47,XXY)",
    auch: ["Klinefelter-Syndrom", "Klinefelter", "47,XXY", "47 XXY", "XXY"],
    befund: ["Karyogramm mit 47 Chromosomen", "Zwei X-Chromosomen und ein Y-Chromosom"],
    merke: "Hochgewachsen, kleine feste Hoden, Gynäkomastie, Infertilität.",
    dd: "47,XYY, Trisomie 21, Kallmann-Syndrom",
    mehr: "Häufigste Fehlverteilung der Geschlechtschromosomen beim Mann (etwa 1 bis 2 von 1.000), oft erst bei der Kinderwunschabklärung entdeckt. Labor: hypergonadotroper Hypogonadismus mit niedrigem Testosteron und hohem FSH und LH. Erhöhtes Risiko für Mammakarzinom, mediastinale Keimzelltumoren, Osteoporose und metabolisches Syndrom. Therapie: Testosteron, bei Kinderwunsch Spermienextraktion aus dem Hoden."
  },
  {
    id: "trisomie-21", fach: "Genetik & Fehlbildungen",
    loesung: "Trisomie 21 (Down-Syndrom)",
    auch: ["Trisomie 21", "Down-Syndrom", "Down", "Morbus Down"],
    befund: ["Karyogramm mit drei Chromosomen 21 (markiert)", "Geschlechtschromosomen XY"],
    merke: "Herzfehler (AV-Kanal), Duodenalatresie, Leukämie, früher Alzheimer: das APP-Gen liegt auf Chromosom 21.",
    dd: "Trisomie 13, Trisomie 18, Translokationstrisomie",
    mehr: "Zu etwa 95 % freie Trisomie durch meiotische Non-Disjunction, meist mütterlich und altersabhängig, seltener Robertson-Translokation oder Mosaik. Pränatal: verbreiterte Nackentransparenz, Ersttrimester-Screening, nichtinvasiver Pränataltest als Screening, Sicherung durch Chorionzottenbiopsie oder Amniozentese. Häufige Begleiter: Hypothyreose, Zöliakie, atlantoaxiale Instabilität."
  },
  {
    id: "turner", fach: "Genetik & Fehlbildungen",
    loesung: "Ullrich-Turner-Syndrom (45,X)",
    auch: ["Turner-Syndrom", "Ullrich-Turner-Syndrom", "Turner", "Ullrich-Turner", "45,X", "45,X0", "45 X0", "Monosomie X"],
    befund: ["Karyogramm mit nur 45 Chromosomen", "Ein einzelnes X, kein Y"],
    merke: "Kleinwuchs, Pterygium colli, Streak-Gonaden, Aortenisthmusstenose.",
    dd: "Noonan-Syndrom (normaler Karyotyp), Gonadendysgenesie anderer Ursache",
    mehr: "Einzige lebensfähige Monosomie, die meisten Embryonen gehen früh verloren. Beim Neugeborenen fallen Lymphödeme an Hand- und Fußrücken auf, später Kleinwuchs und primäre Amenorrhö. Assoziiert sind bikuspide Aortenklappe, Aortendissektion, Hufeisenniere und Hashimoto-Thyreoiditis. Therapie: Wachstumshormon, später Östrogen und Gestagen."
  },
  {
    id: "acetylsalicylsaeure", fach: "Pharma & Biochemie",
    loesung: "Acetylsalicylsäure (ASS)",
    auch: ["Acetylsalicylsäure", "ASS", "Aspirin", "Acetylsalicylat"],
    befund: ["Benzolring mit Carboxylgruppe (COOH)", "Daneben in ortho-Stellung eine Acetylgruppe als Ester (blau)"],
    merke: "Salicylsäure plus Essigsäurerest. Der Acetylrest wird auf Serin der Cyclooxygenase übertragen, daher irreversibel.",
    dd: "Salicylsäure (freie OH-Gruppe), Paracetamol, Ibuprofen",
    mehr: "Irreversible Hemmung von COX-1 und COX-2. Thrombozyten haben keinen Kern und bilden das Enzym nicht nach, die Wirkung hält also ihre Lebensdauer (7 bis 10 Tage). Nebenwirkungen: Ulkus, Blutung, Analgetika-Asthma. Bei Kindern mit Virusinfekt wegen Reye-Syndrom kontraindiziert. Vergiftung: erst respiratorische Alkalose, dann metabolische Azidose; Therapie mit Natriumbikarbonat und Dialyse."
  },
  {
    id: "serotonin", fach: "Pharma & Biochemie",
    loesung: "Serotonin (5-Hydroxytryptamin)",
    auch: ["Serotonin", "5-Hydroxytryptamin", "5-HT"],
    befund: ["Indolring (Benzol plus Pyrrol mit NH)", "Hydroxygruppe an Position 5", "Ethylaminseitenkette"],
    merke: "Indolring plus Aminseitenkette: Tryptophan-Abkömmling. OH an Position 5: Serotonin.",
    dd: "Tryptophan (mit COOH), Melatonin (acetyliert und methoxyliert), Dopamin (Katecholring)",
    mehr: "Synthese aus Tryptophan über 5-Hydroxytryptophan (Tryptophanhydroxylase, braucht BH4), Abbau durch MAO-A zu 5-Hydroxyindolessigsäure. Etwa 90 % sitzen in enterochromaffinen Zellen des Darms. Klinik: Karzinoid-Syndrom mit Flush, Diarrhö und Rechtsherzklappenfehlern; Serotonin-Syndrom mit Klonus, Hyperthermie und Agitation, Antidot Cyproheptadin."
  },
  {
    id: "paracetamol", fach: "Pharma & Biochemie",
    loesung: "Paracetamol (Acetaminophen)",
    auch: ["Paracetamol", "Acetaminophen", "N-Acetyl-p-aminophenol"],
    befund: ["Benzolring mit Hydroxygruppe", "Gegenüber (para) eine Acetamidgruppe"],
    merke: "para-Acetyl-aminophenol: Der Name ist die Formel. Antidot ist N-Acetylcystein.",
    dd: "Acetylsalicylsäure, Phenacetin (Ethoxy- statt OH-Gruppe)",
    mehr: "Analgetisch und antipyretisch, kaum antiphlogistisch. Bei Überdosierung ist die Konjugation erschöpft, über CYP2E1 entsteht vermehrt NAPQI, das Glutathion verbraucht und zentrilobuläre Leberzellnekrosen auslöst. Das Nomogramm nach Rumack und Matthew hilft bei der Therapieentscheidung ab 4 Stunden nach einmaliger Einnahme. N-Acetylcystein liefert Cystein für neues Glutathion und wirkt am besten in den ersten 8 Stunden."
  },

  // ---------------------------------------------------------- Gift und Natur
  {
    id: "tollkirsche", fach: "Gift & Natur",
    loesung: "Schwarze Tollkirsche (Atropa belladonna)",
    auch: ["Tollkirsche", "Atropa belladonna", "schwarze Tollkirsche", "Belladonna", "Atropin"],
    befund: ["Glänzend schwarze, kirschgroße Beere", "Sternförmig ausgebreiteter, grüner Kelch mit fünf Zipfeln"],
    merke: "Anticholinerges Syndrom: heiß wie ein Hase, trocken wie ein Knochen, rot wie eine Rübe, blind wie eine Fledermaus, verrückt wie ein Hutmacher.",
    dd: "Schwarzer Nachtschatten, Stechapfel, Heidelbeere",
    mehr: "Enthält Hyoscyamin (Atropin) und Scopolamin, die muskarinische Rezeptoren blockieren. Klinik: Mydriasis, trockene rote Haut, Tachykardie, Harnverhalt, Halluzinationen, Hyperthermie. Therapie symptomatisch mit Benzodiazepinen; Antidot bei schwerem zentralem Syndrom ist Physostigmin unter Monitorkontrolle. Früh den Giftnotruf einbeziehen."
  },
  {
    id: "fingerhut", fach: "Gift & Natur",
    loesung: "Roter Fingerhut (Digitalis purpurea)",
    auch: ["Fingerhut", "roter Fingerhut", "Digitalis purpurea", "Digitalis", "Digitoxin", "Herzglykoside"],
    befund: ["Hohe Blütentraube mit hängenden, glockenförmigen Blüten", "Innen dunkle, hell umrandete Flecken"],
    merke: "Digitalisvergiftung: Übelkeit, Gelbsehen, jede Rhythmusstörung. Bei akuter Vergiftung ist das Kalium hoch.",
    dd: "Glockenblume, Beinwell (Blätter, Verwechslung beim Sammeln), Akelei",
    mehr: "Herzglykoside hemmen die Natrium-Kalium-ATPase, dadurch steigt intrazellulär Kalzium: positiv inotrop, negativ chronotrop und dromotrop. Digoxin wird renal ausgeschieden, Digitoxin überwiegend hepatisch. Hypokaliämie verstärkt die Wirkung. Im EKG muldenförmige ST-Senkung schon bei therapeutischem Spiegel. Antidot: Digitalis-Antikörper (Fab-Fragmente)."
  },
  {
    id: "knollenblaetterpilz", fach: "Gift & Natur",
    loesung: "Grüner Knollenblätterpilz (Amanita phalloides)",
    auch: ["Knollenblätterpilz", "grüner Knollenblätterpilz", "Amanita phalloides", "Amatoxin", "Amanitin"],
    befund: ["Olivgrün-gelblicher, glatter Hut", "Heller Stiel mit genatterter Zeichnung", "Knolle in einer häutigen, weißen Scheide"],
    merke: "Lange Latenz ist das Warnzeichen: Beginnt der Brechdurchfall erst nach 6 Stunden oder später, an Amatoxine denken.",
    dd: "Champignon (rosa bis braune Lamellen, keine Scheide), grüner Täubling, Panterpilz",
    mehr: "Amatoxine hemmen die RNA-Polymerase II. Verlauf in drei Phasen: Gastroenteritis nach 6 bis 24 Stunden, trügerische Besserung, dann Leber- und Nierenversagen ab Tag 2 bis 4. Nachweis von Amanitin im Urin. Therapie: Aktivkohle wiederholt, Silibinin i.v., N-Acetylcystein, frühzeitig Kontakt zum Transplantationszentrum. Pilzreste asservieren."
  },
  {
    id: "zecke", fach: "Mikrobiologie & Parasiten",
    loesung: "Gemeiner Holzbock (Ixodes ricinus)",
    auch: ["Zecke", "Holzbock", "Ixodes ricinus", "gemeiner Holzbock", "Ixodes"],
    befund: ["Rotbrauner Hinterleib mit dunklem Rückenschild, der nur den vorderen Teil bedeckt: Weibchen", "Acht dunkle Beine: Spinnentier"],
    merke: "FSME-Viren gehen mit dem Speichel sofort über, Borrelien meist erst nach 12 bis 24 Stunden. Also Zecken schnell entfernen.",
    dd: "Auwaldzecke (Dermacentor, marmoriert), Hyalomma (gestreifte Beine), Käfer",
    mehr: "Überträgt vor allem Borrelien, FSME-Virus, Anaplasma phagocytophilum, Babesien und Rickettsien. Gegen FSME gibt es eine Impfung, empfohlen bei Exposition in Risikogebieten, dazu zählt fast ganz Bayern. Zecke hautnah fassen und gerade herausziehen, kein Öl oder Klebstoff. Stelle mehrere Wochen auf ein Erythema migrans beobachten."
  },

  // ---------------------------------------------------------- Labor
  //  Diese Fälle haben kein Bild, sondern eine Tabelle.
  //  Jede Zeile: [Parameter, Wert, Referenz, Pfeil]
  {
    id: "labor-dka", fach: "Labor",
    loesung: "Diabetische Ketoazidose",
    auch: ["diabetische Ketoazidose", "Ketoazidose", "DKA", "ketoazidotisches Koma"],
    labor: [["pH", "7,17", "7,35–7,45", "↓"], ["pCO₂", "20 mmHg", "35–45", "↓"], ["Bikarbonat", "7 mmol/l", "22–26", "↓"], ["Natrium", "132 mmol/l", "135–145", "↓"], ["Chlorid", "97 mmol/l", "96–106", ""], ["Kalium", "5,4 mmol/l", "3,5–5,0", "↑"], ["Glukose", "480 mg/dl", "70–100", "↑"], ["β-Hydroxybutyrat", "6,2 mmol/l", "< 0,6", "↑"]],
    befund: ["Metabolische Azidose mit respiratorischer Kompensation", "Anionenlücke 132 − 97 − 7 = 28 mmol/l, deutlich erhöht", "Hyperglykämie und Ketonämie"],
    merke: "Kalium im Serum ist normal oder hoch, im Körper fehlt es trotzdem. Vor Insulin immer Kalium prüfen.",
    dd: "Laktatazidose, alkoholische Ketoazidose, hyperosmolares hyperglykämisches Syndrom",
    mehr: "Absoluter Insulinmangel steigert Lipolyse und Ketogenese. Auslöser sind Erstmanifestation, Infekt und ausgelassenes Insulin; auch unter SGLT2-Hemmern, dann oft bei fast normaler Glukose. Klinik: Kußmaul-Atmung, Acetongeruch, Bauchschmerz (Pseudoperitonitis). Therapie: Volumen, Insulin i.v. niedrig dosiert, Kalium ersetzen, bei Kalium unter 3,5 mmol/l Insulin erst nach Ausgleich. Glukose langsam senken, sonst droht ein Hirnödem."
  },
  {
    id: "labor-addison", fach: "Labor",
    loesung: "Primäre Nebennierenrindeninsuffizienz (Morbus Addison)",
    auch: ["Morbus Addison", "Addison", "Nebennierenrindeninsuffizienz", "Nebenniereninsuffizienz", "primäre Nebennierenrindeninsuffizienz", "Addison-Krise", "primäre Nebenniereninsuffizienz"],
    labor: [["Natrium", "126 mmol/l", "135–145", "↓"], ["Kalium", "6,1 mmol/l", "3,5–5,0", "↑"], ["Glukose", "58 mg/dl", "70–100", "↓"], ["Kortisol (8 Uhr)", "2,1 µg/dl", "5–25", "↓"], ["ACTH", "480 pg/ml", "10–60", "↑"]],
    befund: ["Hyponatriämie und Hyperkaliämie: Mineralokortikoidmangel", "Kortisol niedrig bei stark erhöhtem ACTH: Ursache liegt in der Nebenniere"],
    merke: "Natrium runter, Kalium rauf, braune Haut: Addison. Bei sekundärer Form ist das Kalium normal und die Haut blass.",
    dd: "Sekundäre Nebenniereninsuffizienz, Niereninsuffizienz, SIADH, Therapie mit Spironolacton",
    mehr: "In Mitteleuropa meist Autoimmunadrenalitis (21-Hydroxylase-Antikörper), sonst Tuberkulose, Metastasen, Waterhouse-Friderichsen-Syndrom. Bestätigung mit dem ACTH-Kurztest. Dauertherapie: Hydrokortison und Fludrokortison, bei Fieber oder Operation Dosis erhöhen, Notfallausweis. Addison-Krise: sofort 100 mg Hydrokortison i.v. und Volumen, nicht auf Laborwerte warten."
  },
  {
    id: "labor-phpt", fach: "Labor",
    loesung: "Primärer Hyperparathyreoidismus",
    auch: ["primärer Hyperparathyreoidismus", "pHPT", "Hyperparathyreoidismus", "Nebenschilddrüsenadenom"],
    labor: [["Kalzium", "2,95 mmol/l", "2,20–2,60", "↑"], ["Phosphat", "0,65 mmol/l", "0,84–1,45", "↓"], ["Parathormon", "148 pg/ml", "15–65", "↑"], ["Kreatinin", "0,9 mg/dl", "0,5–1,1", ""]],
    befund: ["Hohes Kalzium bei nicht supprimiertem, sondern erhöhtem Parathormon", "Niedriges Phosphat, normale Nierenfunktion"],
    merke: "Stein-, Bein- und Magenpein, dazu Depression. Ist Kalzium hoch und Parathormon niedrig, an einen Tumor denken.",
    dd: "Tumorhyperkalzämie, familiäre hypokalziurische Hyperkalzämie, tertiärer Hyperparathyreoidismus, Sarkoidose",
    mehr: "In etwa 85 % ein solitäres Adenom, seltener Hyperplasie, sehr selten Karzinom; bei Jüngeren an MEN 1 und MEN 2A denken. Kalzium im 24-Stunden-Urin grenzt die familiäre hypokalziurische Hyperkalzämie ab. Lokalisation mit Sonographie und Sestamibi-Szintigraphie oder Cholin-PET/CT. Kurativ ist die Parathyreoidektomie, die Hyperkalzämie behandelt man akut mit Volumen und Bisphosphonaten."
  },
  {
    id: "labor-siadh", fach: "Labor",
    loesung: "Syndrom der inadäquaten ADH-Sekretion (SIADH)",
    auch: ["SIADH", "Schwartz-Bartter-Syndrom", "Syndrom der inadäquaten ADH-Sekretion", "Schwartz-Bartter", "SIAD"],
    labor: [["Natrium", "121 mmol/l", "135–145", "↓"], ["Osmolalität (Serum)", "250 mosmol/kg", "280–296", "↓"], ["Osmolalität (Urin)", "520 mosmol/kg", "bei Hypoosmolalität < 100", "↑"], ["Natrium (Urin)", "68 mmol/l", "bei Volumenmangel < 30", "↑"], ["TSH", "1,6 mU/l", "0,4–4,0", ""], ["Kortisol (8 Uhr)", "16 µg/dl", "5–25", ""]],
    befund: ["Hypotone Hyponatriämie, der Urin ist trotzdem konzentriert", "Hohes Urinnatrium: kein Volumenmangel", "Schilddrüse und Nebenniere als Ursache ausgeschlossen"],
    merke: "Klinisch euvoläm, Blut verdünnt, Urin konzentriert. Bei Rauchern an das kleinzellige Bronchialkarzinom denken.",
    dd: "Thiazide, zerebrales Salzverlustsyndrom, Hypothyreose, Nebenniereninsuffizienz, Polydipsie",
    mehr: "Ursachen: paraneoplastisch (kleinzelliges Bronchialkarzinom), ZNS- und Lungenerkrankungen, Medikamente wie SSRI, Carbamazepin und Cyclophosphamid. Therapie: Trinkmengenbeschränkung, Harnstoff oder Tolvaptan. Bei schweren Symptomen wie Krampfanfall 3 % NaCl als Bolus. Natrium höchstens um etwa 8 mmol/l in 24 Stunden anheben, sonst droht die osmotische Demyelinisierung."
  },
  {
    id: "labor-eisenmangel", fach: "Labor",
    loesung: "Eisenmangelanämie",
    auch: ["Eisenmangelanämie", "Eisenmangel", "mikrozytäre hypochrome Anämie bei Eisenmangel"],
    labor: [["Hämoglobin (Frau)", "8,6 g/dl", "12–16", "↓"], ["MCV", "68 fl", "80–96", "↓"], ["MCH", "21 pg", "28–33", "↓"], ["Ferritin", "5 µg/l", "15–150", "↓"], ["Transferrin", "4,1 g/l", "2,0–3,6", "↑"], ["Transferrinsättigung", "6 %", "16–45", "↓"]],
    befund: ["Mikrozytäre, hypochrome Anämie", "Leere Speicher (Ferritin), kompensatorisch viel Transferrin mit niedriger Sättigung"],
    merke: "Ferritin niedrig beweist Eisenmangel. Ferritin hoch schließt ihn nicht aus, es ist ein Akute-Phase-Protein.",
    dd: "Anämie chronischer Erkrankungen (Ferritin hoch, Transferrin niedrig), Thalassämie, sideroblastische Anämie",
    mehr: "Häufigste Anämie weltweit. Immer die Ursache suchen: Menstruation, Schwangerschaft, bei Männern und nach der Menopause gastrointestinale Blutung bis hin zum Kolonkarzinom, außerdem Zöliakie. Klinik: Rhagaden, brüchige Nägel, Restless Legs, Pica, Plummer-Vinson-Syndrom. Therapie: Eisen(II) oral nüchtern, auch jeden zweiten Tag, der Retikulozytenanstieg kommt nach etwa einer Woche."
  },
  {
    id: "labor-aiha", fach: "Labor",
    loesung: "Autoimmunhämolytische Anämie (Wärmeantikörper)",
    auch: ["autoimmunhämolytische Anämie", "AIHA", "hämolytische Anämie", "Hämolyse", "Autoimmunhämolyse", "Wärmeautoantikörper"],
    labor: [["Hämoglobin", "7,8 g/dl", "12–16", "↓"], ["Retikulozyten", "12 %", "0,5–2", "↑"], ["LDH", "780 U/l", "< 250", "↑"], ["Haptoglobin", "< 0,1 g/l", "0,3–2,0", "↓"], ["Bilirubin (indirekt)", "3,4 mg/dl", "< 0,8", "↑"], ["Direkter Coombs-Test", "positiv (IgG)", "negativ", ""]],
    befund: ["Hämolysekonstellation: LDH und indirektes Bilirubin hoch, Haptoglobin nicht messbar", "Das Knochenmark reagiert mit vielen Retikulozyten", "Antikörper auf den Erythrozyten"],
    merke: "Haptoglobin runter, LDH rauf: Hämolyse. Coombs positiv: immunologisch.",
    dd: "Mikroangiopathische Hämolyse (Fragmentozyten, Coombs negativ), Sphärozytose, G6PD-Mangel, PNH",
    mehr: "Wärmeantikörper sind IgG und führen zum Abbau vor allem in der Milz: idiopathisch, bei CLL, SLE oder durch Medikamente. Kälteagglutinine sind IgM und aktivieren Komplement, etwa nach Mykoplasmen. Therapie der Wärmeform: Prednisolon, oft mit Rituximab. Bei vitaler Indikation wird trotz positiver Kreuzprobe transfundiert, in enger Absprache mit der Transfusionsmedizin."
  },
  {
    id: "labor-meningitis", fach: "Labor",
    loesung: "Bakterielle Meningitis",
    auch: ["bakterielle Meningitis", "eitrige Meningitis", "Meningitis", "Pneumokokkenmeningitis", "Meningokokkenmeningitis"],
    labor: [["Liquor: Aussehen", "trüb", "klar", ""], ["Zellzahl", "4.200 /µl", "< 5", "↑"], ["Zellbild", "95 % Granulozyten", "mononukleär", ""], ["Eiweiß", "2.800 mg/l", "< 450", "↑"], ["Laktat", "8,4 mmol/l", "1,1–2,4", "↑"], ["Glukose Liquor/Serum", "0,18", "> 0,5", "↓"]],
    befund: ["Granulozytäre Pleozytose über 1.000 Zellen/µl", "Eiweiß und Laktat stark erhöht, Glukose verbraucht"],
    merke: "Bakterien fressen Zucker und machen Laktat. Viral: klar, lymphozytär, Glukose normal.",
    dd: "Virale Meningitis, tuberkulöse Meningitis (lymphozytär, Glukose sehr niedrig), Pilzmeningitis, partiell vorbehandelt",
    mehr: "Beim Erwachsenen vor allem Pneumokokken und Meningokokken, bei Älteren und Immunsupprimierten zusätzlich Listerien, bei Neugeborenen Streptokokken der Gruppe B und E. coli. Blutkulturen, dann sofort Dexamethason, Ceftriaxon und Ampicillin, dazu Aciclovir bis zum Ausschluss einer Herpesenzephalitis. Bei Bewusstseinsstörung oder Fokalneurologie Therapie vor CT und Punktion. Meningokokken: Isolierung, Meldung, Prophylaxe für enge Kontakte."
  },

];
