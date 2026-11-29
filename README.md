# Zeitungsbrowser – Updates

Öffentliche Update-Dateien für den Zeitungsbrowser. Der Quellcode liegt nicht hier.

## Aufbau
- `windows/latest.json` – aktuelle Version, SHA-256 und Ed25519-Signatur
- `windows/app.asar` – das Update (ersetzt die Programmlogik)
- `tools/publish.js` – signiert ein neues Update und schreibt `latest.json`
- `android/` – folgt

## So prüft das Programm
Einmal pro Woche (oder per Klick auf die Versionsnummer unten rechts) lädt es
`windows/latest.json`. Ist die Version neuer, lädt es `app.asar`, prüft Prüfsumme
und Signatur gegen den eingebauten öffentlichen Schlüssel und legt die Datei in
`%APPDATA%\zeitungsbrowser\updates\` ab. Beim nächsten Start wird sie verwendet.
Ohne gültige Signatur wird nichts übernommen.

## Neues Update veröffentlichen
1. Version in `package.json` des Quellcodes erhöhen, `npx electron-builder --win dir` ausführen.
2. `node tools/publish.js <version> <dist/win-unpacked/resources/app.asar> <zeitungsbrowser-update-schluessel.pem> "Hinweis"`
3. Committen und pushen.

Der private Schlüssel gehört **nicht** in dieses Repository.

Öffentlicher Schlüssel (in die App eingebaut):

```
MCowBQYDK2VwAyEABBLxAGo/Saa8sR0ohmUU/GoxmwxRfjVFqKoU9bqGr2E=
```
