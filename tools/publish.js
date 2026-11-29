// Veröffentlicht ein Windows-Update.
// Aufruf: node tools/publish.js <version> <pfad/zur/app.asar> <privater-schluessel.pem> ["Hinweis"]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [version, asarPath, keyPath, notes = ''] = process.argv.slice(2);
if (!version || !asarPath || !keyPath) { console.error('Aufruf: node tools/publish.js <version> <app.asar> <schluessel.pem> ["Hinweis"]'); process.exit(1); }
const buf = fs.readFileSync(asarPath);
if (!buf.includes(Buffer.from('"version": "' + version + '"'))) { console.error('Die app.asar enthält nicht Version ' + version); process.exit(1); }
const sig = crypto.sign(null, buf, fs.readFileSync(keyPath));
const pub = crypto.createPublicKey(fs.readFileSync(keyPath));
if (!crypto.verify(null, buf, pub, sig)) { console.error('Signaturprüfung fehlgeschlagen'); process.exit(1); }
const root = path.join(__dirname, '..');
fs.copyFileSync(asarPath, path.join(root, 'windows', 'app.asar'));
const info = {
  version,
  file: 'windows/app.asar',
  sha256: crypto.createHash('sha256').update(buf).digest('hex'),
  signature: sig.toString('base64'),
  date: new Date().toISOString().slice(0, 10),
  notes
};
fs.writeFileSync(path.join(root, 'windows', 'latest.json'), JSON.stringify(info, null, 2) + '\n');
console.log('Bereit: Version ' + version + ' – jetzt committen und pushen.');
