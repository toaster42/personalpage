# ToasterOS runtime

The three files under `vendor/toasteros-1.0.0/` and SHA256SUMS come from the [ToasterOS 1.0.0 release](https://github.com/toaster42/ToasterOS/releases/tag/v1.0.0). [Download the source bundle](https://github.com/toaster42/ToasterOS/releases/download/v1.0.0/ToasterOS-source.tar) for upstream sources, applied patches, resolved configurations, build scripts, overlay, firmware and license notices. The Terminal status bar links to this bundle without preloading it.

All browser dependencies live under `vendor/`. The Worker uses the serial console and an in-memory 9p filesystem. The startup profile is sourced only after the pinned image's initial prompt. If replacing the image, check its prompt, mount point, shell and available applets, then run `node scripts/check_terminal.cjs` from the repository root.

| Files | Upstream | License files |
| --- | --- | --- |
| libv86.js, v86.wasm | [v86 0.5.504](https://www.npmjs.com/package/v86/v/0.5.504), build directory | LICENSE-v86, LICENSE-v86.MIT |
| xterm.js, xterm.css | [@xterm/xterm 6.0.0](https://www.npmjs.com/package/@xterm/xterm/v/6.0.0) | LICENSE-xterm |
| fit.js | [@xterm/addon-fit 0.11.0](https://www.npmjs.com/package/@xterm/addon-fit/v/0.11.0), lib/addon-fit.js | LICENSE-fit |
| seabios.bin, vgabios.bin | SeaBIOS rel-1.16.2 built by ToasterOS | COPYING.LESSER, COPYING.GPL3 |
| linux.bin | Linux 6.12.123, BusyBox 1.37.0 and musl 1.2.5 via Buildroot 2025.02.21 | COPYING and notices in the source archive |

For upgrades, pin a new release directory in the worker and test, update the source links and cache keys, then run the boot check. The [retired image record](https://github.com/toaster42/ToasterOS/tree/main/docs/legacy) describes the earlier demo and the outstanding gaps in its build materials.
