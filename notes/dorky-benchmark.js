(() => {
  'use strict';

  const groups = [
    {
      id: 'desktop',
      label: 'Desktop budgets',
      prefix: 'Loop ',
      configurations: ['one', 'two', 'three', 'four'],
      measures: [
        { id: 'seconds', unit: 'correct completions', total: 36 },
        { id: 'tokens', unit: 'correct completions', total: 36 },
      ],
    },
    {
      id: 'phone',
      label: 'Pixel Fold sweep',
      prefix: 'Loop ',
      configurations: ['one', 'two', 'three', 'four', 'one-repeat'],
      measures: [
        { id: 'prompt', unit: 'tok/s' },
        { id: 'generation', unit: 'tok/s' },
      ],
    },
    {
      id: 'quantization',
      label: 'Radeon 680M quantization',
      measuresInRows: true,
      configurations: ['mixed', 'four-bit'],
      measures: [
        { id: 'size', unit: 'GiB' },
        { id: 'generation', unit: 'tok/s' },
        { id: 'passes', unit: 'prompts passed', total: 12, showsTotal: true },
        { id: 'output', unit: 'tokens' },
      ],
    },
  ];

  function checkHeaders(headers, identifiers) {
    if (headers.length !== identifiers.length || headers.some((header, index) =>
      header.dataset.benchmarkId !== identifiers[index] || !header.textContent.trim())) {
      throw new Error('Unexpected benchmark headings');
    }
  }

  function observation(cell, measure) {
    const raw = cell.textContent.trim();
    const [amount, total, ...extra] = raw.split('/');
    const value = Number(amount);
    if (!/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(amount) || !Number.isFinite(value) ||
      extra.length || total !== (measure.showsTotal ? String(measure.total) : undefined) ||
      (measure.total && (!Number.isInteger(value) || value > measure.total))) {
      throw new Error('Invalid benchmark observation');
    }
    const displayed = measure.total ? amount + '/' + measure.total : amount;
    return { value, displayed, amount };
  }

  function readGroups(document) {
    return groups.map(group => {
      const table = document.getElementById('benchmark-source-' + group.id);
      if (table?.tHead?.rows.length !== 1 || table.tBodies.length !== 1) {
        throw new Error('Missing benchmark table');
      }
      const headers = Array.from(table.tHead.rows[0].cells).slice(1);
      const rows = Array.from(table.tBodies[0].rows, row => Array.from(row.cells));
      if (rows.some(row => row.length !== headers.length + 1)) {
        throw new Error('Missing benchmark cells');
      }
      const rowHeaders = rows.map(row => row[0]);
      const measureHeaders = group.measuresInRows ? rowHeaders : headers;
      const configurationHeaders = group.measuresInRows ? headers : rowHeaders;
      checkHeaders(measureHeaders, group.measures.map(measure => measure.id));
      checkHeaders(configurationHeaders, group.configurations);

      const measures = group.measures.map((measure, index) => {
        const entries = configurationHeaders.map((header, configuration) => {
          const cell = group.measuresInRows ? rows[index][configuration + 1] : rows[configuration][index + 1];
          return {
            label: (group.prefix || '') + header.textContent.trim(),
            ...observation(cell, measure),
          };
        });
        const largest = entries.reduce((max, entry) => entry.value > max.value ? entry : max);
        return {
          ...measure,
          label: measureHeaders[index].textContent.trim(),
          entries,
          maximum: measure.total || largest.value || 1,
          maximumText: String(measure.total || (largest.value ? largest.amount : 1)),
        };
      });
      return { id: group.id, label: group.label, measures };
    });
  }

  function selectView(data, groupId, measureId) {
    const group = data.find(item => item.id === groupId);
    const measure = group?.measures.find(item => item.id === measureId);
    if (!measure) throw new Error('Unavailable benchmark measure');
    return { group, measure };
  }

  function initialize(document) {
    const explorer = document.getElementById('benchmark-explorer');
    if (!explorer) return;
    const groupSelect = document.getElementById('benchmark-group');
    const measureSelect = document.getElementById('benchmark-measure');
    const view = document.getElementById('benchmark-view');
    const scale = document.getElementById('benchmark-scale');
    const chart = document.getElementById('benchmark-chart');
    const status = document.getElementById('benchmark-status');

    function element(tag, text, className) {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      if (className) node.className = className;
      return node;
    }

    function options(select, choices) {
      select.replaceChildren(...choices.map(choice => {
        const option = element('option', choice.label);
        option.value = choice.id;
        return option;
      }));
      select.value = choices[0].id;
    }

    function draw(data, announce) {
      const { group, measure } = selectView(data, groupSelect.value, measureSelect.value);
      const heading = group.label + ' · ' + measure.label;
      view.textContent = heading;
      scale.textContent = 'Scale: 0 to ' + measure.maximumText + ' ' + measure.unit;
      chart.replaceChildren(...measure.entries.map(entry => {
        const row = element('li');
        const label = element('span', entry.label);
        const value = element('strong', entry.displayed + ' ' + measure.unit);
        const track = element('span', '', 'benchmark-track');
        const bar = element('span', '', 'benchmark-bar');
        track.setAttribute('aria-hidden', 'true');
        bar.style.inlineSize = (entry.value / measure.maximum * 100) + '%';
        track.append(bar);
        row.append(label, value, track);
        return row;
      }));
      for (const item of data) {
        document.getElementById('benchmark-context-' + item.id).hidden = item.id !== group.id;
      }
      if (announce) status.textContent = 'Showing ' + heading;
    }

    try {
      const data = readGroups(document);
      options(groupSelect, data);
      options(measureSelect, data[0].measures);
      draw(data, false);
      groupSelect.addEventListener('change', () => {
        const group = data.find(item => item.id === groupSelect.value);
        if (!group) return;
        options(measureSelect, group.measures);
        draw(data, true);
      });
      measureSelect.addEventListener('change', () => {
        const group = data.find(item => item.id === groupSelect.value);
        if (group?.measures.some(item => item.id === measureSelect.value)) draw(data, true);
      });
      explorer.hidden = false;
    } catch {
      // Leave the published tables and article available on initialization failure.
      explorer.hidden = true;
    }
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { readGroups, selectView, initialize };
  } else {
    initialize(document);
  }
})();
