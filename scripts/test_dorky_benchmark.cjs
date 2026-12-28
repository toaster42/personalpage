const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { readGroups, selectView, initialize } = require('../notes/dorky-benchmark.js');

const html = readFileSync(path.join(__dirname, '../notes/dorky.html'), 'utf8');
const published = [
  ['desktop', 'seconds', 36, 'correct completions', ['20/36', '13/36', '6/36', '4/36']],
  ['desktop', 'tokens', 36, 'correct completions', ['18/36', '15/36', '12/36', '15/36']],
  ['phone', 'prompt', 8.8, 'tok/s', ['8.7', '6.3', '5.1', '3.7', '8.8']],
  ['phone', 'generation', 6.4, 'tok/s', ['6.4', '3.3', '2.5', '1.6', '4.0']],
  ['quantization', 'size', 2.509, 'GiB', ['2.509', '2.169']],
  ['quantization', 'generation', 17.6, 'tok/s', ['15.6', '17.6']],
  ['quantization', 'passes', 12, 'prompts passed', ['11/12', '10/12']],
  ['quantization', 'output', 671.4, 'tokens', ['534.8', '671.4']],
];

// This fixture adapter reads selection IDs and text from the article's simple table markup.
// Independent browser QA exercises the same code with the browser's real DOM.
function readRows(section) {
  return Array.from(section.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g), ([, row]) => ({
    cells: Array.from(row.matchAll(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/g), ([, attrs, value]) => ({
      textContent: value.replace(/<[^>]+>/g, ''),
      dataset: { benchmarkId: attrs.match(/\bdata-benchmark-id="([^"]*)"/)?.[1] },
    })),
  }));
}

function sourceTables(source) {
  const tables = new Map();
  for (const [, id, table] of source.matchAll(/<table id="(benchmark-source-[^"]+)"[^>]*>([\s\S]*?)<\/table>/g)) {
    assert.ok(!tables.has(id), 'Source table IDs must be unique');
    const head = table.match(/<thead>([\s\S]*?)<\/thead>/)[1];
    const body = table.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
    tables.set(id, { tHead: { rows: readRows(head) }, tBodies: [{ rows: readRows(body) }] });
  }
  return tables;
}

class Element {
  constructor() {
    this.children = [];
    this.writes = 0;
    this.hidden = true;
    this.attributes = {};
    this.style = {};
    this.events = new Map();
  }

  set textContent(value) {
    this.text = value;
    this.writes++;
  }

  get textContent() {
    return this.text || '';
  }

  replaceChildren(...children) {
    this.children = children;
  }

  append(...children) {
    this.children.push(...children);
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  addEventListener(type, handler) {
    this.events.set(type, handler);
  }

  change(value) {
    this.value = value;
    this.events.get('change')();
  }
}

function fixture(source = html) {
  const elements = sourceTables(source);
  for (const id of [
    'explorer', 'group', 'measure', 'view', 'scale', 'chart', 'status',
    'context-desktop', 'context-phone', 'context-quantization',
  ]) {
    elements.set('benchmark-' + id, new Element());
  }
  return {
    getElementById: id => elements.get(id),
    createElement: () => new Element(),
  };
}

function assertPublished(source) {
  const data = readGroups(fixture(source));
  assert.equal(data.reduce((total, group) => total + group.measures.length, 0), published.length);
  for (const [group, id, maximum, unit, values] of published) {
    const { measure } = selectView(data, group, id);
    const context = group + '/' + id;
    assert.equal(measure.maximum, maximum, context);
    assert.equal(measure.unit, unit, context);
    assert.deepEqual(measure.entries.map(entry => entry.displayed), values, context);
  }
  const phone = selectView(data, 'phone', 'generation').measure;
  assert.deepEqual(phone.entries.map(entry => entry.label),
    ['Loop 1', 'Loop 2', 'Loop 3', 'Loop 4', 'Loop 1 (repeat)']);
  const quant = selectView(data, 'quantization', 'passes').measure;
  assert.deepEqual(quant.entries.map(entry => entry.label), ['Q4_K_M', 'Q4_K_all']);
}

test('preserves the published observations, scales, units and run order', () => {
  assert.equal(published.reduce((total, item) => total + item[4].length, 0), 26);
  assertPublished(html);
  for (const alternative of ['<td>6.5</td>', '<td>4.0</td>']) {
    assert.throws(() => assertPublished(html.replace('<td>6.4</td>', alternative)), /phone\/generation/);
  }
});

test('rejects malformed tables, counts and unavailable measures', () => {
  const cases = [
    [html.replace('id="benchmark-source-phone"', 'id="missing"'), /Missing benchmark table/],
    [html.replace('<td>6.4</td>', ''), /Missing benchmark cells/],
    [html.replace('<td>6.4</td>', '<td>6.4x</td>'), /Invalid benchmark observation/],
    [html.replace('<td>6.4</td>', '<td>-6.4</td>'), /Invalid benchmark observation/],
    [html.replace('<td>11/12</td>', '<td>11/13</td>'), /Invalid benchmark observation/],
    [html.replace('<td>11/12</td>', '<td>13/12</td>'), /Invalid benchmark observation/],
    [html.replace('data-benchmark-id="one-repeat"', 'data-benchmark-id="one"'), /Unexpected benchmark headings/],
  ];
  for (const [source, diagnostic] of cases) {
    assert.throws(() => readGroups(fixture(source)), diagnostic);
  }
  assert.throws(() => selectView(readGroups(fixture()), 'phone', 'seconds'), /Unavailable benchmark measure/);
});

test('changes groups and measures with readable values and one announcement', () => {
  const document = fixture();
  const find = key => document.getElementById('benchmark-' + key);
  initialize(document);
  assert.equal(find('explorer').hidden, false);
  assert.equal(find('group').value, 'desktop');
  assert.equal(find('measure').value, 'seconds');
  assert.equal(find('scale').textContent, 'Scale: 0 to 36 correct completions');
  assert.equal(find('status').writes, 0);
  assert.equal(find('context-desktop').hidden, false);
  assert.equal(find('context-phone').hidden, true);

  const measureSelect = find('measure');
  measureSelect.change('tokens');
  assert.equal(find('view').textContent, 'Desktop budgets · 375 tokens');
  assert.equal(find('chart').children[0].children[1].textContent, '18/36 correct completions');
  assert.equal(find('chart').children[0].children[2].attributes['aria-hidden'], 'true');
  assert.equal(find('chart').children[0].children[2].children[0].style.inlineSize, '50%');
  assert.equal(find('status').writes, 1);

  find('group').change('phone');
  assert.equal(find('measure'), measureSelect);
  assert.equal(measureSelect.value, 'prompt');
  assert.equal(find('context-desktop').hidden, true);
  assert.equal(find('context-phone').hidden, false);
  measureSelect.change('generation');
  assert.equal(find('chart').children[4].children[1].textContent, '4.0 tok/s');
  assert.equal(find('status').textContent, 'Showing Pixel Fold sweep · Generation');
  assert.equal(find('status').writes, 3);
});

test('leaves readable captioned tables and hides controls if initialization fails', () => {
  assert.match(html, /<section[^>]+id="benchmark-explorer"[^>]+hidden>/);
  assert.match(html, /<label for="benchmark-group">Comparison/);
  assert.match(html, /<label for="benchmark-measure">Measure/);
  assert.match(html, /id="benchmark-status"[^>]+role="status"[^>]+aria-atomic="true"/);
  const tables = Array.from(html.matchAll(/<table id="benchmark-source-[^"]+"[^>]*>([\s\S]*?)<\/table>/g));
  assert.equal(tables.length, 3);
  for (const [, table] of tables) {
    assert.match(table, /<caption>[^<]+<\/caption>/);
    assert.match(table, /<th scope="row"/);
    assert.match(table, /<th scope="col"/);
    assert.doesNotMatch(table, /<[^>]+\shidden(?=[\s=>])/);
  }
  const document = fixture(html.replace('<td>6.4</td>', '<td></td>'));
  const phone = document.getElementById('benchmark-source-phone');
  const before = JSON.stringify(phone);
  initialize(document);
  assert.equal(document.getElementById('benchmark-explorer').hidden, true);
  assert.equal(document.getElementById('benchmark-group').events.size, 0);
  assert.equal(JSON.stringify(phone), before);
});

test('keeps methodology and limitations separate by published experiment', () => {
  const context = id => html.match(new RegExp('id="benchmark-context-' + id + '"[^>]*>([\\s\\S]*?)</div>'))[1];
  assert.match(context('desktop'), /Ryzen 7 7735HS and Radeon 680M[\s\S]*starts after prompt processing/);
  assert.match(context('desktop'), /reasoning tokens[\s\S]*36 requests[\s\S]*temperatures varied/i);
  assert.match(context('phone'), /Mali-G710 MC7[\s\S]*One ordered sweep with no cooldown/);
  assert.match(context('phone'), /moderate thermal stress[\s\S]*CPU run did not finish/);
  assert.match(context('phone'), /final desktop configuration has no phone result/);
  assert.match(context('quantization'), /standard decoding[\s\S]*measured separately/);
  assert.match(context('quantization'), /1,024-token cap[\s\S]*does not establish faster answers/);
});
