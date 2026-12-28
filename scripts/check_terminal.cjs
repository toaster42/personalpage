// Exercise the same worker and guest bootstrap as the browser, without a server.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const { V86 } = require('../terminal/vendor/libv86.js');
const root = path.resolve(__dirname, '../terminal');
const guest = path.join(root, 'vendor/toasteros-1.0.0');
const sums = fs.readFileSync(path.join(guest, 'SHA256SUMS'), 'utf8').split(/\r?\n/);
for (const name of ['linux.bin', 'seabios.bin', 'vgabios.bin']) {
  const hash = createHash('sha256').update(fs.readFileSync(path.join(guest, name))).digest('hex');
  assert(sums.includes(hash + '  ' + name), 'Release checksum mismatch for ' + name);
}
const bytes = fs.readdirSync(root, { recursive: true }).reduce((sum, name) => {
  const stat = fs.statSync(path.join(root, name));
  return sum + (stat.isFile() ? stat.size : 0);
}, 0);
assert(bytes < 10_000_000, 'Terminal exceeds its 10 MB budget');

global.V86 = V86;
global.importScripts = () => {};
global.fetch = async (file) => new Response(fs.readFileSync(path.join(root, file)));
global.location = { href: 'https://example.org/personalpage/terminal/linux.js' };
global.onmessage = null;
let output = '';
const send = (data) => global.onmessage({ data });
global.postMessage = ({ error, ready, bytes: chunk }) => {
  if (error) throw new Error(error);
  if (ready) send({ input: 'uname -sr; neofetch; steve; cat projects/Test/README.txt; exit\n' });
  if (chunk) output += Buffer.from(chunk).toString();
  if (output.includes('toaster-exit')) {
    assert.match(output, /Linux 6\.12\.123/);
    assert.match(output, /^    \)  \) +toaster@panther\r?$/m);
    assert.match(output, /^    _________ +ToasterOS \/ Buildroot\r?$/m);
    assert.match(output, /^   \/_==_==__\/\\ +Linux 6\.12\.123\r?$/m);
    assert.match(output, /^  \|         \| \| +MemTotal:\s+\d+ kB\r?$/m);
    assert.match(output, /^  \|  TOAST  \|o\|\r?$/m);
    assert.match(output, /^  \|_________\|\/\r?$/m);
    assert.match(output, /Steve Burke \/ Gamers Nexus/);
    assert.match(output, /Guest file test/);
    console.log('Boot, shell, guest files and exit passed.', bytes, 'bytes on disk.');
    process.exit(0);
  }
};
setTimeout(() => {
  throw new Error('Guest timeout: ' + output.slice(-300));
}, 45000);
require('../terminal/linux.js');
send({
  projects: { test: { title: 'Test', description: 'Guest file test', highlights: [] } },
  cols: 80,
  rows: 24,
});
