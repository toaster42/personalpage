// Keep the emulator and terminal dependencies out of the initial page load.
let dependencies;

function load(name) {
  const css = name.endsWith('.css');
  const tag = document.createElement(css ? 'link' : 'script');
  const url = new URL('vendor/' + name, import.meta.url);
  if (css) {
    tag.rel = 'stylesheet';
    tag.href = url;
  } else {
    tag.src = url;
  }
  return new Promise((resolve, reject) => {
    tag.onload = resolve;
    tag.onerror = () => reject(new Error('Cannot load ' + name));
    document.head.append(tag);
  });
}

export async function startTerminal(signal, projects, close) {
  dependencies ??= Promise.all([load('xterm.css'), load('xterm.js'), load('fit.js')]).catch((error) => {
    dependencies = null;
    throw error;
  });
  await dependencies;
  if (signal.aborted) return;

  const screen = document.getElementById('console');
  const status = document.getElementById('shell-status');
  const term = new Terminal({
    fontFamily: 'Monaco, Consolas, monospace',
    fontSize: matchMedia('(max-width: 740px)').matches ? 13 : 15,
    cursorBlink: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    theme: { background: '#080b0e', foreground: '#f2f4f6', cursor: '#c2efca' },
    screenReaderMode: true,
  });
  const fit = new FitAddon.FitAddon();
  term.loadAddon(fit);
  term.open(screen);
  fit.fit();
  const vm = new Worker(new URL('linux.js', import.meta.url));
  const observer = new ResizeObserver(() => fit.fit());
  observer.observe(screen);
  const timer = setTimeout(() => fail('Boot timed out'), 45000);
  signal.addEventListener(
    'abort',
    () => {
      clearTimeout(timer);
      observer.disconnect();
      vm.terminate();
      term.dispose();
    },
    { once: true },
  );

  let ready = false;
  function fail(reason) {
    clearTimeout(timer);
    vm.terminate();
    ready = false;
    status.textContent = reason + '. Close Terminal and retry.';
  }
  vm.onerror = () => fail('Linux failed to start');
  vm.onmessage = ({ data }) => {
    if (data.error) fail(data.error);
    if (data.ready) {
      clearTimeout(timer);
      ready = true;
      status.textContent = 'Linux · 64 MiB · Local session · Close to erase';
    }
    if (data.bytes) term.write(data.bytes);
  };
  // The guest shell's EXIT trap emits a private terminal control sequence.
  term.parser.registerOscHandler(777, (value) => {
    if (value !== 'toaster-exit') return false;
    setTimeout(() => {
      if (!signal.aborted) close();
    }, 0);
    return true;
  });
  term.onData((input) => {
    if (ready) vm.postMessage({ input });
  });
  term.attachCustomKeyEventHandler((event) => {
    if (event.key === 'Tab' && event.shiftKey) {
      document.querySelector('#shell button').focus();
      return false;
    }
    return true;
  });
  vm.postMessage({ projects, cols: term.cols, rows: term.rows });
  term.focus();
  return () => term.focus();
}
