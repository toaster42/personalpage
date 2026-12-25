# ToasterOS runtime

All browser dependencies live under `vendor/`. The Worker uses the serial console and an in-memory 9p filesystem. The startup profile is sourced only after the pinned image's initial prompt. If replacing the image, check its prompt, mount point, shell and available applets, then run `node scripts/check_terminal.cjs` from the repository root.

| Files | Upstream | License files |
| --- | --- | --- |
| libv86.js, v86.wasm | [v86 0.5.504](https://www.npmjs.com/package/v86/v/0.5.504), build directory | LICENSE-v86 |
| xterm.js, xterm.css | [@xterm/xterm 6.0.0](https://www.npmjs.com/package/@xterm/xterm/v/6.0.0) | LICENSE-xterm |
| fit.js | [@xterm/addon-fit 0.11.0](https://www.npmjs.com/package/@xterm/addon-fit/v/0.11.0), lib/addon-fit.js | LICENSE-fit |
| seabios.bin, vgabios.bin | [v86 firmware](https://copy.sh/v86/bios/seabios.bin), [VGA firmware](https://copy.sh/v86/bios/vgabios.bin), [SeaBIOS build script and configuration](https://github.com/copy/v86/tree/77214eb/bios) | COPYING.LESSER, COPYING |
| linux.bin | [v86 Buildroot demo image](https://i.copy.sh/buildroot-bzimage.bin), [Linux 5.6.15](https://cdn.kernel.org/pub/linux/kernel/v5.x/linux-5.6.15.tar.xz), [BusyBox 1.31.1](https://busybox.net/downloads/busybox-1.31.1.tar.bz2) | COPYING |

The upstream prebuilt image bundles the kernel and root filesystem. This repository does not contain its exact Buildroot configuration or a complete corresponding source archive. The portfolio profile and project files are injected at runtime without rebuilding that image.
