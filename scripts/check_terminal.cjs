// Exercise the same worker and guest bootstrap as the browser, without a server.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { V86 } = require('../terminal/vendor/libv86.js');
const root = path.resolve(__dirname, '../terminal');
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
  if (ready) send({ input: 'uname -sr; steve; cat projects/Test/README.txt; exit\n' });
  if (chunk) output += Buffer.from(chunk).toString();
  if (output.includes('toaster-exit')) {
    assert.match(output, /Linux \d+\.\d+/);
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
