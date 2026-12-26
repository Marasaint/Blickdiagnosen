#!/usr/bin/env python3
"""Lädt fehlende Bilder von Wikimedia Commons in den Ordner bilder/.

Aufruf im Terminal, im Hauptordner des Projekts:

    python3 werkzeuge/bilder_laden.py

So funktioniert es:
  1. bilder.tsv lesen. Jede Zeile: id des Falls, Tabulator, Dateiname auf Commons.
  2. Bilder überspringen, die schon da sind. Du kannst jederzeit abbrechen und neu starten.
  3. Jedes fehlende Bild in höchstens 960 Pixel Breite holen und als bilder/<id>.jpg speichern.
"""
import shutil
import subprocess
import time
from pathlib import Path
from urllib.parse import quote

PROJEKT = Path(__file__).resolve().parent.parent
LISTE = Path(__file__).resolve().parent / "bilder.tsv"
ZIEL = PROJEKT / "bilder"
BASIS = "https://commons.wikimedia.org/wiki/Special:FilePath/"
BREITE = 960
PAUSE = 0.7   # Sekunden zwischen zwei Bildern, aus Rücksicht auf den Server
# Wikimedia möchte wissen, wer lädt. Deshalb nennt das Skript das Projekt.
KENNUNG = "Blickdiagnosen-Trainer/1.0 (https://github.com/Marasaint/Blickdiagnosen)"


def lade(adresse, datei):
    """Holt eine Adresse mit curl und gibt den HTTP-Status zurück, 200 heißt alles gut."""
    ergebnis = subprocess.run(
        ["curl", "-sSL", "--max-time", "60", "-A", KENNUNG,
         "-o", str(datei), "-w", "%{http_code}", adresse],
        capture_output=True, text=True)
    return ergebnis.stdout.strip() or "keine Verbindung"


def anfang(datei):
    """Die ersten Bytes verraten das Format, egal wie die Datei heißt."""
    with datei.open("rb") as f:
        return f.read(4)


def ist_jpeg(datei):
    return anfang(datei).startswith(b"\xff\xd8")


def ist_bild(datei):
    """JPEG, PNG oder TIFF. Eine Fehlerseite in HTML fällt hier durch."""
    return anfang(datei).startswith((b"\xff\xd8", b"\x89PNG", b"II*\x00", b"MM\x00*"))


def wandle_um(quelle, ziel):
    """PNG oder TIFF zu JPEG. sips ist auf jedem Mac dabei. False, wenn es nicht klappt."""
    if not shutil.which("sips"):
        return False
    befehl = ["sips", "-s", "format", "jpeg", str(quelle), "--out", str(ziel)]
    return subprocess.run(befehl, capture_output=True).returncode == 0 and ziel.exists()


def main():
    ZIEL.mkdir(exist_ok=True)
    zeilen = LISTE.read_text(encoding="utf-8").splitlines()
    eintraege = [zeile.split("\t") for zeile in zeilen if zeile.strip()]
    offen = [(name, quelle) for name, quelle in eintraege if not (ZIEL / f"{name}.jpg").exists()]
    print(f"{len(eintraege)} Bilder in der Liste, {len(offen)} fehlen noch.")

    fehler = []
    for nummer, (name, quelle) in enumerate(offen, start=1):
        roh = ZIEL / f"{name}.teil"
        adresse = f"{BASIS}{quote(quelle)}?width={BREITE}"

        status = lade(adresse, roh)
        if status == "429":               # zu viele Anfragen: warten, noch einmal
            print("   Der Server bittet um eine Pause, ich warte 30 Sekunden ...")
            time.sleep(30)
            status = lade(adresse, roh)

        if status == "200" and ist_bild(roh):
            ziel = ZIEL / f"{name}.jpg"
            if not ist_jpeg(roh) and wandle_um(roh, ziel):
                roh.unlink()
            else:
                roh.replace(ziel)     # ein PNG mit der Endung .jpg zeigt der Browser trotzdem an
            print(f"[{nummer}/{len(offen)}] {name}")
        else:
            roh.unlink(missing_ok=True)
            fehler.append(name)
            print(f"[{nummer}/{len(offen)}] {name}: FEHLER ({status})")
        time.sleep(PAUSE)

    if fehler:
        print(f"\n{len(fehler)} Bilder fehlen noch: {', '.join(fehler)}")
        print("Starte das Skript einfach noch einmal, es macht dort weiter.")
    else:
        print("\nFertig, alle Bilder sind da.")


if __name__ == "__main__":
    main()
