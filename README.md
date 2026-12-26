# Blickdiagnosen-Trainer

Doppelklick auf `index.html` öffnet den Trainer im Browser. Es muss nichts installiert werden.

| Datei | Aufgabe |
|---|---|
| `index.html` | Aufbau der Seite: Überschriften, Knöpfe, Felder |
| `style.css` | Aussehen: Farben, Abstände, Anordnung |
| `faelle.js` | Die ersten 97 Fälle mit Befund, Merksatz und Hintergrund |
| `faelle/` | Weitere Fälle in Paketen, `paket-01.js` enthält 127, `paket-02.js` 171, `paket-03.js` 120, `paket-04.js` 102, `paket-05.js` 121, `paket-06.js` 120, `paket-07.js` 142 |
| `leitlinien.js` | Punkte aus Leitlinien zu einzelnen Fällen, mit Quelle und Stand |
| `quellen.js` | Autor und Lizenz zu jedem Bild |
| `pruefung.js` | Vergleicht die Antwort mit der Lösung, verzeiht Tippfehler |
| `eigene.js` | Eigene Bilder vom Rechner oder aus dem PEC-Cloud-Ordner |
| `app.js` | Ablauf des Spiels |
| `bilder/` | Ein Bild pro Fall, benannt nach der `id` |
| `werkzeuge/` | `bilder_laden.py` lädt alle fehlenden Bilder aus der Liste `bilder.tsv` |

Neue Bilder laden: `python3 werkzeuge/bilder_laden.py`

Im Code stehen vier Übungen, suche nach `ÜBUNG`. Der Lernpfad erklärt sie und enthält weitere.

Bilder: Wikimedia Commons, freie Lizenzen. Die Angabe unter jedem Bild muss bei einer Veröffentlichung stehen bleiben.
Nur zum Lernen, nicht für Entscheidungen am Patienten.
