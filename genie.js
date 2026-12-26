// One detached snapshot, one texture and a reusable strip of 96 joined quads.
const genie = (() => {
  const bands = 96;
  let renderer;
  function createRenderer() {
    const canvas = document.createElement('canvas');
    canvas.className = 'genie';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { depth: false, antialias: false });
    if (!gl) return null;
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `
      attribute vec2 uv;
      uniform vec4 windowBox;
      uniform vec3 dock;
      uniform float t;
      varying vec3 tex;
      void main() {
        float bend = smoothstep(0., 1., 2.*t + uv.y - 1.);
        // Interpolate horizontal distance and width separately so diagonals
        // between triangles do not introduce a sawtooth in text.
        float width = mix(windowBox.z, dock.z, bend);
        tex = vec3(uv.x * width, uv.y, width);
        float x = mix(windowBox.x, dock.x, bend) + tex.x;
        float top = mix(windowBox.y, dock.y, t*t*t);
        float bottom = mix(windowBox.y + windowBox.w, dock.y, smoothstep(0., 1., 2.*t));
        gl_Position = vec4(x*2.-1., 1.-2.*mix(top, bottom, uv.y), 0., 1.);
      }`);
    attach(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec3 tex;
      uniform sampler2D snapshot;
      void main() { gl_FragColor = texture2D(snapshot, vec2(tex.x / tex.z, tex.y)); }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const vertices = [];
    for (let i = 0; i <= bands; i++) vertices.push(0, i / bands, 1, i / bands);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    const uv = gl.getAttribLocation(program, 'uv');
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, 't');
    const box = gl.getUniformLocation(program, 'windowBox');
    const target = gl.getUniformLocation(program, 'dock');
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    canvas.addEventListener('webglcontextlost', () => {
      renderer = undefined;
      if (canvas.isConnected) finishGenie?.();
      setTimeout(warm, 1000);
    });
    return {
      canvas,
      prepare(image, source, dock, desktop) {
        // Bound the drawing buffer to the path, even on a 4K desktop.
        const left = Math.min(source.left, dock.left);
        const top = Math.min(source.top, dock.top);
        const w = Math.ceil(Math.max(source.right, dock.right) - left);
        const h = Math.ceil(Math.max(source.bottom, dock.bottom) - top);
        canvas.width = w;
        canvas.height = h;
        canvas.style.left = left - desktop.left + 'px';
        canvas.style.top = top - desktop.top + 'px';
        gl.viewport(0, 0, w, h);
        gl.uniform4f(box, (source.left - left) / w, (source.top - top) / h, source.width / w, source.height / h);
        gl.uniform3f(target, (dock.left - left) / w, (dock.top + dock.height / 2 - top) / h, dock.width / w);
        const pixels = document.createElement('canvas');
        pixels.width = Math.ceil(source.width);
        pixels.height = Math.ceil(source.height);
        pixels.getContext('2d').drawImage(image, 0, 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('Snapshot unavailable');
      },
      draw(t) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(time, t);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 2);
      },
      release() {
        canvas.remove();
        canvas.width = canvas.height = 1;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      },
    };
  }

  // SVG images are isolated documents. Include local styles and icon definitions,
  // and preserve viewport dimensions so media queries and vw units still match.
  function snapshot(win, source) {
    const copy = win.cloneNode(true);
    copy.classList.remove('minimized');
    copy.style.cssText = `left:0;top:0;width:${source.width}px;height:${source.height}px;box-shadow:none`;
    copy.querySelectorAll('.grain,.xterm-accessibility,.xterm-helpers').forEach(n => n.remove());
    if (win === preview) {
      // Preview already embeds its images as data URLs for this isolated SVG.
      if (!picture.naturalWidth) throw Error('Image still loading');
      copy.classList.remove('large');
      copy.querySelector('#picture').style.translate = `${-photo.scrollLeft}px ${-photo.scrollTop}px`;
      copy.querySelector('#photo').style.overflow = 'hidden';
    }
    if (win === finder) {
      copy.querySelector('input').setAttribute('value', byId('search').value);
      const list = copy.querySelector('.grid');
      list.style.overflow = 'hidden';
      list.style.width = grid.clientWidth + 'px';
      list.style.flex = 'none';
      for (const item of list.children) item.style.translate = `0 -${grid.scrollTop}px`;
    }
    const root = document.createElement('div');
    root.dataset.theme = document.documentElement.dataset.theme;
    root.dataset.accent = document.documentElement.dataset.accent;
    const mac = byId('mac').cloneNode(false);
    mac.append(copy);
    root.append(mac);
    const style = document.createElement('style');
    for (const sheet of document.styleSheets) {
      for (const rule of sheet.cssRules) style.append(rule.cssText + '\n');
    }
    root.prepend(style);
    const xml = new XMLSerializer();
    const defs = win === finder ? xml.serializeToString(document.querySelector('.wall defs')) : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.max(innerWidth, Math.ceil(source.width))}" height="${Math.max(innerHeight, Math.ceil(source.height))}">
      ${defs}<foreignObject width="100%" height="100%">${xml.serializeToString(root)}</foreignObject></svg>`;
    const image = new Image();
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return image;
  }

  function warm() {
    if (renderer !== undefined || mobile.matches || motionReduced() || settings.effect !== 'genie') return;
    try {
      renderer = createRenderer();
    } catch {
      renderer = null;
    }
  }
  return { warm, snapshot, get renderer() { return renderer; } };
})();
