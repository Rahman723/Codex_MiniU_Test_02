const fs = require('fs');
const { execFileSync } = require('child_process');
const required = ['public/index.html', 'public/app.js', 'public/styles.css', 'src/types/index.ts', 'src/store/appStore.ts'];
for (const file of required) {
  if (!fs.existsSync(file)) throw new Error(`Missing ${file}`);
}
execFileSync(process.execPath, ['--check', 'public/app.js'], { stdio: 'inherit' });
const html = fs.readFileSync('public/index.html', 'utf8');
for (const asset of ['/styles.css', '/app.js']) {
  if (!html.includes(asset)) throw new Error(`index.html does not load ${asset}`);
}
console.log('Build check passed: MiniU AI app bundle, script syntax, and HTML asset links are ready.');
