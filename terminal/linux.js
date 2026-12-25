// Dedicated worker. No network relay, persistent disk or host keyboard adapter.
importScripts('vendor/libv86.js');

let vm;
const encoder = new TextEncoder();

function guestFiles(projects) {
  const files = {
    'about.txt':
      'Mike Troester (@toaster42)\nAgent tools, mobile apps and on-device ML.\nhttps://github.com/toaster42',
    'research/dorky-benchmarks.txt':
      'Pixel Fold, Dory 2.0 4B, Vulkan\nGeneration at 1/2/3/4 loops: 6.4 / 3.3 / 2.5 / 1.6 tokens per second.\nOne-loop repeat: 4.0 tokens per second.\nhttps://toaster42.github.io/personalpage/notes/dorky.html',
    '.secrets/thanks.txt': 'Thanks, Steve! Back to you at the GN lab.',
  };
  for (const project of Object.values(projects)) {
    const name = project.title.replace(/[^a-z0-9-]+/gi, '-');
    files['projects/' + name + '/README.txt'] = [
      project.title,
      project.visibility,
      project.description,
      ...project.highlights,
      ...(project.links || []).map((link) => new URL(link.href, new URL('../', location.href)).href),
    ].join('\n');
  }
  return files;
}

async function boot({ projects, cols, rows }) {
  const [startup, ...buffers] = await Promise.all(
    [
      'profile.sh',
      'vendor/v86.wasm',
      'vendor/toasteros-1.0.0/seabios.bin',
      'vendor/toasteros-1.0.0/vgabios.bin',
      'vendor/toasteros-1.0.0/linux.bin',
    ].map(async (path) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error('Missing ' + path);
      return response.arrayBuffer();
    }),
  );
  const [wasm, bios, video, linux] = buffers;
  vm = new V86({
    wasm_fn: async (imports) => (await WebAssembly.instantiate(wasm, imports)).instance.exports,
    bios: { buffer: bios },
    vga_bios: { buffer: video },
    bzimage: { buffer: linux },
    filesystem: {},
    cmdline: 'console=ttyS0 quiet tsc=unstable',
    memory_size: 64 * 1024 * 1024,
    disable_keyboard: true,
    disable_mouse: true,
    disable_speaker: true,
    autostart: false,
  });

  // Stage files through v86's in-memory 9p share, never through typed shell input.
  async function setup() {
    const files = Object.entries(guestFiles(projects));
    const commands = ['mkdir -p /home/toaster', 'cd /home/toaster'];
    for (const [index, [path, contents]] of files.entries()) {
      await vm.create_file('/file' + index, encoder.encode(contents + '\n'));
      if (path.includes('/')) commands.push('mkdir -p ' + path.slice(0, path.lastIndexOf('/')));
      commands.push('cp /mnt/file' + index + ' ' + path);
    }
    commands.push(
      'stty cols ' + cols + ' rows ' + rows,
      new TextDecoder().decode(startup).replace(/\r\n/g, '\n'),
    );
    await vm.create_file('/welcome', encoder.encode(commands.join('\n')));
    vm.serial0_send('. /mnt/welcome\n');
  }

  let phase = 'boot';
  let tail = '';
  let output = [];
  vm.add_listener('serial0-output-byte', (byte) => {
    if (phase !== 'shell') {
      tail = (tail + String.fromCharCode(byte)).slice(-32);
      if (phase === 'boot' && tail.endsWith('ToasterOS# ')) {
        phase = 'setup';
        setup().catch(() => postMessage({ error: 'Guest setup failed' }));
      } else if (phase === 'setup' && tail.endsWith('TOASTER_READY\r\n')) {
        phase = 'shell';
        postMessage({ ready: true });
      }
      return;
    }
    if (!output.length)
      setTimeout(() => {
        postMessage({ bytes: Uint8Array.from(output) });
        output = [];
      }, 0);
    output.push(byte);
  });
  vm.add_listener('emulator-ready', () => vm.run());
}

onmessage = ({ data }) => {
  if (data.projects) boot(data).catch(() => postMessage({ error: 'Linux assets unavailable' }));
  else if (data.input) {
    const bytes = encoder.encode(data.input);
    for (let i = 0; i < bytes.length; i += 2048) {
      vm.serial0_send(String.fromCharCode(...bytes.subarray(i, i + 2048)));
    }
  }
};
