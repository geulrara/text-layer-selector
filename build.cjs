const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname);
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const escapeAttribute = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const manifest = JSON.parse(read('manifest.json'));
const sourceUi = read('ui.html');
let ui = sourceUi;

if (manifest.ui !== 'ui.html') {
  throw new Error('manifest.json must point directly to ui.html.');
}

const stylesheets = ['css/common.css', 'css/ui.css'];
const stylesheetLinks = [];
const inlineStyles = [];
for (const stylesheet of stylesheets) {
  const href = stylesheet.replace('.', '\\.' );
  const link = new RegExp(`<link\\b[^>]*\\bhref=["'](?:\\./)?${href}["'][^>]*>`, 'i');
  stylesheetLinks.push(link);
  inlineStyles.push(read(stylesheet).trimEnd());
}
if (stylesheetLinks.every(link => link.test(ui))) {
  for (let index = 0; index < stylesheetLinks.length; index += 1) {
    ui = ui.replace(stylesheetLinks[index], () => `<style>\n${inlineStyles[index]}\n</style>`);
  }
} else if (stylesheetLinks.some(link => link.test(ui)) || !inlineStyles.every(styles => ui.includes(styles))) {
  throw new Error('ui.html must link both stylesheets or contain their bundled styles.');
}

const helpPage = read('help/index.html');
const helpFrame = /<iframe\b[^>]*\bsrc=["']help\/index\.html["'][^>]*><\/iframe>/i;
if (helpFrame.test(ui)) {
  ui = ui.replace(helpFrame, frame => frame.replace(/\bsrc=(["'])help\/index\.html\1/i, `srcdoc="${escapeAttribute(helpPage)}"`));
} else if (!/<iframe\b[^>]*\bsrcdoc=/.test(ui)) {
  throw new Error('ui.html must reference help/index.html.');
}

const logoSource = /(<img class="brand__mark" src=")(?:img\/logo_symbol\.png|data:image\/png;base64,[A-Za-z0-9+/=]+)(")/;
if (!logoSource.test(ui)) {
  throw new Error('ui.html must contain a brand image.');
}
const logo = fs.readFileSync(path.join(root, 'img/logo_symbol.png')).toString('base64');
ui = ui.replace(logoSource, (_match, opening, closing) => opening + 'data:image/png;base64,' + logo + closing);
if (ui !== sourceUi) {
  fs.writeFileSync(path.join(root, 'ui.html'), ui, 'utf8');
}

if (!inlineStyles.every(styles => ui.includes(styles))) {
  throw new Error('ui.html must contain the inlined plugin styles.');
}

if (!fs.existsSync(path.join(root, 'code.js'))) {
  throw new Error('code.js is required by manifest.json.');
}

console.log('Build complete. Plugin assets were inlined into ui.html.');
