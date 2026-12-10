# Lizenzen und Quellen – Muschelcode

Jede fremde Datei steht hier mit Quelle und Lizenz.

## Schrift Andika – `fonts/andika-*.woff2`

- Quelle: SIL International (https://software.sil.org/andika/), Dateien übernommen aus dem Seepferdchen-Schach (dort aus dem Lernlagune-Projekt)
- Lizenz: **SIL Open Font License 1.1** – vollständiger Text in `fonts/OFL-Andika.txt`

## Bilder – `img/roboter.webp` (+ `roboter.png` als Favicon), `img/roboter-jubel.webp`, `img/muschel.webp`, `img/fels-1.webp`, `img/fels-2.webp`, `img/hintergrund-quer.webp`, `img/hintergrund-hoch.webp`

- **KI-generiert** mit ChatGPT (Bildgenerierung, OpenAI) am 10.12.2026 im Konto des Projektinhabers. Bildaufträge: eigene Texte (Stil „flat sticker“, Roboter-Schildkröte von oben, linke Flosse #C8502A, rechte Flosse #1F63B5, Umriss #0B3155; Muschel #F08A5D/#FFC9A8; Felsen #8FA6B3/#6F8796; Hintergrund: weich gemalter Riff-Rahmen, Mitte hell, versteckte Programmier-Details { } 1 0 1, Pfeilweg, Wiederholungspfeil).
- Rechte: Laut OpenAI Terms of Use (Stand „Effective: January 1, 2026“, Abschnitt „Ownership of content“): „you … own the Output“; OpenAI überträgt alle eigenen Rechte am Output an den Nutzer. Die Bedingungen verlangen, KI-Bilder nicht als von Menschen gemacht auszugeben → Hinweis „mit KI erzeugt (ChatGPT von OpenAI)“ auf der Infoseite und im Impressum (Etappe 6).
- Nachbearbeitung: Schleier außerhalb des Umrisses entfernt, zugeschnitten, auf 320 × 320 px verkleinert, als WebP gespeichert, Jubel-Bild waagerecht gespiegelt (Flossenfarben links/rechts), Hintergründe in Originalgröße (1536 × 1024 / 1024 × 1536) als WebP, mit `tools/bilder_aufbereiten.py`. Originale liegen außerhalb des Repos in `Dateien/Originale/bilder-chatgpt/`.
- Die App lädt die Bilder nur aus dem eigenen Repo; sie nimmt keinen Kontakt zu OpenAI auf.

## Eigener Code und eigene Level

Alle übrigen Dateien (HTML, CSS, JS, Tests, Level in `data/level.json`) sind für dieses Projekt geschrieben.
Die Gestensperre (iPad) ist aus dem eigenen Projekt Seepferdchen-Schach übernommen.
