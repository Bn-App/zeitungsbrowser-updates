# Zeitungsbrowser – Updates

Öffentliche Update-Dateien für den Zeitungsbrowser. Der Quellcode liegt nicht hier.

## Aufbau
- `windows/latest.json` – aktuelle Version, SHA-256 und Ed25519-Signatur
- `windows/app.asar` – das Update (ersetzt die Programmlogik)
- `tools/publish.js` – signiert ein neues Update und schreibt `latest.json`
- `android/latest.json` – aktuelle Android-Version, SHA-256 und Ed25519-Signatur
- `android/Zeitungsbrowser.apk` – die Android-App (komplette APK)
- `tools/publish-android.js` – signiert ein neues Android-Update und schreibt `android/latest.json`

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

## Mac
Die Mac-Version nutzt dieselben Update-Dateien wie Windows (`windows/latest.json`, `windows/app.asar`) –
die `app.asar` enthält nur JavaScript und läuft auf beiden Systemen. Updates landen in
`~/Library/Application Support/zeitungsbrowser/updates/`.

## Android
Die App prüft einmal pro Woche (oder über Menü ⋮ → „nach Updates suchen“)
`android/latest.json`. Ist die Version neuer, lädt sie die APK und prüft SHA-256,
Ed25519-Signatur (gleicher Schlüssel wie Windows), Paketname, Versionsnummer und
das App-Signaturzertifikat. Installiert wird über den System-Installer, sobald
man die App verlässt.

Neues Android-Update veröffentlichen:
1. `versionName` und `versionCode` in `android/app/build.gradle.kts` des privaten Repos Bn-App/zeitungsbrowser erhöhen und nach `main` pushen – GitHub Actions baut die APK in den Zweig `builds`.
2. `node tools/publish-android.js <version> <Zeitungsbrowser.apk> <zeitungsbrowser-update-schluessel.pem> "Hinweis"`
3. Committen und pushen.

Quellcode und Schlüssel liegen im privaten Repository Bn-App/zeitungsbrowser (siehe dort `CLAUDE.md`).
Der private Schlüssel gehört **nicht** in dieses Repository.

Öffentlicher Schlüssel (in die App eingebaut):

```
MCowBQYDK2VwAyEABBLxAGo/Saa8sR0ohmUU/GoxmwxRfjVFqKoU9bqGr2E=
```
