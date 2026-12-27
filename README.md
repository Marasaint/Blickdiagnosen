# PEC-Trainer

Doppelklick auf `index.html` öffnet die Startseite im Browser. Es muss nichts installiert werden.

| Modus | Dateien | Inhalt ändern in |
|---|---|---|
| Startseite | `index.html` | `index.html` |
| Blickdiagnosen | `blick.html`, `app.js` | `faelle.js`, `faelle/` |
| Differentialdiagnosen | `diff.html`, `diff.js` | `diff/serien.js`, `diff/befunde.js` |
| MC-Fragen | `mc.html`, `mc.js` | `mc/fragen.js` |
| Klinische Fälle | `klinik.html`, `klinik.js`, `klinik/pptx.js`, `klinik/loesung.js` | `klinik/anforderungen.js`, `klinik/beispiel.js` |

`helfer.js` und `modi.css` teilen sich die Startseite und die drei neuen Modi.

Fall-PPTs öffnet man in „Klinische Fälle“ vom eigenen Rechner. Sie gehören nicht in dieses öffentliche Repo, deshalb überspringt Git sie (siehe `.gitignore`).

## Blickdiagnosen im Einzelnen

| Datei | Aufgabe |
|---|---|
| `style.css` | Aussehen: Farben, Abstände, Anordnung |
| `faelle.js` | Die ersten 97 Fälle mit Befund, Merksatz und Hintergrund |
| `faelle/` | Weitere Fälle in Paketen, `paket-01.js` enthält 127, `paket-02.js` 171, `paket-03.js` 120, `paket-04.js` 102, `paket-05.js` 121, `paket-06.js` 120, `paket-07.js` 142 |
| `leitlinien.js` | Punkte aus Leitlinien zu einzelnen Fällen, mit Quelle und Stand |
| `krankheiten.js` | Karten mit Kriterien, Therapie und Quelle, eine pro Krankheit. Leere Quellenliste heißt: Lehrbuchwissen, noch nicht abgeglichen |
| `karte.js` | Zeigt diese Karten in Blickdiagnosen und Differentialdiagnosen an |
| `marken.js` | Bildbefund zu allen 1000 Fällen: Koordinaten in Prozent, Technik, Gewebezuordnung, Diagnosekriterien, Vergleichsbilder (`normalbild` passt genau, `naeherung` nur grob) |
| `flaechen.js` | Genaue Umrisse zu den Marken, automatisch berechnet, eine Zeile pro Bild |
| `erklaerung.js`, `erklaerung.css` | Der Knopf „Bild erklären“ in der Auflösung: Farbflächen über dem Bild, Liste, Normalbefund, Selbersuchen |
| `quellen.js` | Autor und Lizenz zu jedem Bild |
| `pruefung.js` | Vergleicht die Antwort mit der Lösung, verzeiht Tippfehler |
| `eigene.js` | Eigene Bilder vom Rechner oder aus dem PEC-Cloud-Ordner |
| `app.js` | Ablauf des Spiels |
| `bilder/` | Ein Bild pro Fall, benannt nach der `id` |
| `werkzeuge/` | `bilder_laden.py` lädt alle fehlenden Bilder aus der Liste `bilder.tsv` |

Neue Bilder laden: `python3 werkzeuge/bilder_laden.py`

Im Code stehen fünf Übungen, suche nach `ÜBUNG`. Der Lernpfad erklärt sie und enthält weitere.

Bilder: Wikimedia Commons, freie Lizenzen. Die Angabe unter jedem Bild muss bei einer Veröffentlichung stehen bleiben.
Nur zum Lernen, nicht für Entscheidungen am Patienten.
