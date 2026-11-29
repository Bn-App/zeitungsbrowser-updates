// Veröffentlicht ein Android-Update (Gegenstück zu tools/publish.js für Windows).
// Aufruf: node tools/publish-android.js <version> <pfad/zur/Zeitungsbrowser.apk> <privater-schluessel.pem> ["Hinweis"] [repo-ordner]
// Schreibt android/Zeitungsbrowser.apk und android/latest.json in das Update-Repository
// (Standard: den Ordner über tools/). Danach committen und pushen.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [version, apkPath, keyPath, notes = '', repoArg] = process.argv.slice(2);
if (!version || !apkPath || !keyPath) {
  console.error('Aufruf: node tools/publish-android.js <version> <Zeitungsbrowser.apk> <schluessel.pem> ["Hinweis"] [repo-ordner]');
  process.exit(1);
}
if (!/^\d+\.\d+\.\d+$/.test(version)) { console.error('Version muss die Form x.y.z haben'); process.exit(1); }
const buf = fs.readFileSync(apkPath);
if (buf.readUInt32LE(0) !== 0x04034b50) { console.error('Keine APK-Datei: ' + apkPath); process.exit(1); }
// Die App prüft selbst nach dem Download, dass versionName == version ist; hier nur grobe Plausibilität.
if (!buf.includes(Buffer.from('classes.dex'))) { console.error('APK enthält keinen Code (classes.dex fehlt)'); process.exit(1); }
const key = fs.readFileSync(keyPath);
const sig = crypto.sign(null, buf, key);
if (!crypto.verify(null, buf, crypto.createPublicKey(key), sig)) { console.error('Signaturprüfung fehlgeschlagen'); process.exit(1); }
const root = repoArg ? path.resolve(repoArg) : path.join(__dirname, '..');
fs.mkdirSync(path.join(root, 'android'), { recursive: true });
fs.copyFileSync(apkPath, path.join(root, 'android', 'Zeitungsbrowser.apk'));
const info = {
  version,
  file: 'android/Zeitungsbrowser.apk',
  sha256: crypto.createHash('sha256').update(buf).digest('hex'),
  signature: sig.toString('base64'),
  date: new Date().toISOString().slice(0, 10),
  notes
};
fs.writeFileSync(path.join(root, 'android', 'latest.json'), JSON.stringify(info, null, 2) + '\n');
console.log('Bereit: Android-Version ' + version + ' – jetzt committen und pushen.');
