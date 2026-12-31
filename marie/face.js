// Draws a twin as a living neural network.
(() => {
  'use strict';

  const VERTEX = `
precision highp float;
attribute vec4 a0; attribute vec4 a1; attribute vec4 a2; attribute vec4 a3; attribute vec4 a4;
uniform vec3 uMood; uniform float uBlink, uMouth, uWide, uTime, uFire, uBirth, uSize, uPass, uBreath; uniform vec2 uTurn, uScale;
varying float vLight; varying float vPulse; varying float vAccent; varying float vFade; varying float vIris;
void main() {
  float kind = floor(a0.w / 1000.0 + 0.001); float iris = (a0.w / 1000.0 - kind) * 2.5 * (1.0 - uBlink);
  vec2 p = a0.xy / 16.0 + (a1.xy * uMood.x + a1.zw * uMood.y + a2.xy * uMood.z) / 16.0;
  float light = (a2.z * (1.0 - uMood.x - uMood.y - uMood.z) + a2.w * uMood.x + a3.x * uMood.y + a3.y * uMood.z) / 1000.0;
  p.y += a3.w / 16.0 * uBlink;
  if (a4.x > -0.5) light = mix(light, a4.x / 1000.0, uBlink);
  float jaw = a4.y / 1000.0;
  p.y += jaw * uMouth * 13.0;
  p.x += (p.x - 207.0) * uWide * abs(jaw) * 0.16;
  float spark = a4.w / 1000.0;
  p.y += (kind > 1.5 ? 1.6 : 0.7) * uBreath;
  if (kind > 0.5 && kind < 1.5) p.x += sin(uTime * 0.8 + p.y * 0.025 + spark) * 1.1 * smoothstep(150.0, 340.0, p.y);
  vec3 q = vec3(p - vec2(207.0, 235.0), a0.z / 16.0);
  float turn = kind > 1.5 ? 0.25 : 1.0 - 0.45 * smoothstep(300.0, 372.0, p.y);
  float cy = cos(uTurn.x * turn), sy = sin(uTurn.x * turn), cx = cos(uTurn.y * turn), sx = sin(uTurn.y * turn);
  q = vec3(q.x * cy + q.z * sy, q.y, q.z * cy - q.x * sy);
  q = vec3(q.x, q.y * cx - q.z * sx, q.z * cx + q.y * sx);
  float scatter = 1.0 - uBirth;
  float angle = spark * 40.0;
  q.xy += vec2(cos(angle), sin(angle)) * scatter * scatter * (60.0 + 190.0 * fract(spark * 7.0));
  float depth = 900.0 / (900.0 - q.z);
  vec2 s = (q.xy * depth + vec2(0.0, 37.0)) / 200.0;
  gl_Position = vec4(s.x * uScale.x, -s.y * uScale.y, 0.0, 1.0);
  float wave = fract(a4.z / 100.0 - uTime * (kind > 0.5 && kind < 1.5 ? 0.42 : 0.3));
  float firing = step(1.0 - uFire, fract(spark * 13.0 + floor(a4.z / 100.0 - uTime * 0.3) * 0.37));
  vPulse = pow(max(0.0, 1.0 - abs(wave - 0.5) * 2.0), 9.0) * (kind > 0.5 && kind < 1.5 ? 1.0 : firing);
  vLight = kind > 0.5 ? clamp(light * 1.75 - 0.05, 0.0, 1.0) : smoothstep(0.10, 0.92, light);
  vAccent = a3.z / 1000.0;
  float r = length(s * vec2(1.0, 0.98));
  vFade = (1.0 - smoothstep(0.80, 1.0, r)) * mix(0.0, 1.0, smoothstep(0.0, 0.35, uBirth));
  vIris = iris;
  float eye = min(length((a0.xy / 16.0 - vec2(167.0, 183.0)) / vec2(27.0, 15.0)), length((a0.xy / 16.0 - vec2(248.5, 183.0)) / vec2(27.0, 15.0)));
  if (kind < 0.5) vPulse *= smoothstep(0.9, 1.5, eye);
  gl_PointSize = uSize * (0.75 + 1.15 * vLight + 2.4 * vPulse * (0.4 + vLight) + 1.2 * vAccent) * (kind > 0.5 ? 0.85 : mix(0.62, 1.0, smoothstep(0.7, 1.5, eye)));
}`;
  const FRAGMENT = `
precision highp float;
uniform vec3 uDeep, uMain, uHigh, uAccent, uIris; uniform float uPass, uGlow, uOpacity;
varying float vLight; varying float vPulse; varying float vAccent; varying float vFade; varying float vIris;
void main() {
  float l = vLight;
  vec3 tone = l < 0.55 ? mix(uDeep, uMain, l / 0.55) : mix(uMain, uHigh, (l - 0.55) / 0.45);
  tone = mix(tone, uAccent, clamp(vAccent * 1.5, 0.0, 1.0));
  tone = mix(tone, uIris, clamp(vIris, 0.0, 1.0) * 0.6);
  l = max(l, vIris * 0.52);
  float a;
  if (uPass < 0.5) { a = 0.05 + 0.66 * pow(l, 1.35); tone = mix(tone, uMain, 0.42 * (1.0 - vIris)); }
  else if (uPass < 1.5) a = 0.05 + 0.34 * l + vPulse * 0.75 + vAccent * 0.6;
  else { vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; a = (1.0 - smoothstep(0.25, 1.0, r)) * (0.22 + 0.62 * l + vPulse * 1.1 + vAccent * 0.8); }
  if (uPass > 0.5) tone = mix(tone, uHigh, clamp(vPulse * 0.7, 0.0, 1.0) * (1.0 - clamp(vAccent, 0.0, 1.0)));
  a *= vFade * uGlow * uOpacity;
  gl_FragColor = vec4(tone * a, a * 0.85);
}`;
  const THEMES = {
    marie: { deep: [0.01, 0.10, 0.20], main: [0.05, 0.62, 0.86], high: [0.72, 0.96, 1.0], accent: [1.0, 0.70, 0.25], iris: [0.35, 0.95, 1.0] },
    star: { deep: [0.01, 0.13, 0.12], main: [0.06, 0.70, 0.52], high: [0.76, 1.0, 0.90], accent: [0.35, 1.0, 0.45], iris: [0.35, 1.0, 0.62] },
  };
  const MOODS = { calm: [0, 0, 0], smile: [1, 0, 0], focus: [0, 0.75, 0], aside: [0, 0, 1], warm: [0.45, 0, 0] };
  const shapes = new Map();

  function loadShape(id) {
    if (!shapes.has(id)) shapes.set(id, fetch(`faces/${id}.bin`).then((response) => { if (!response.ok) throw new Error('Portrait data is missing.'); return response.arrayBuffer(); }).then((buffer) => {
      const [version, count, fields, triangles, lipTriangles, lines, lipLines] = new Int32Array(buffer, 0, 7);
      if (version !== 1 || fields !== 20) throw new Error('Portrait data has an unknown format.');
      return { count, triangles, lipTriangles, lines, lipLines, nodes: new Int16Array(buffer, 28, count * fields), index: new Uint16Array(buffer, 28 + count * fields * 2) };
    }).catch((error) => { shapes.delete(id); throw error; }));
    return shapes.get(id);
  }

  class NeuralFace {
    constructor(canvas, { still = false } = {}) {
      this.canvas = canvas; this.still = still; this.id = null; this.mood = [0, 0, 0]; this.target = [0, 0, 0]; this.moodName = 'calm';
      this.speaking = false; this.listening = false; this.thinking = false; this.asleep = false; this.mouth = 0; this.wide = 0; this.blink = 0; this.nextBlink = 2; this.turn = [0, 0]; this.look = [0, 0]; this.birth = 0; this.fire = 0.25; this.glow = 1; this.word = 0; this.level = 0; this.bright = 0; this.heardAt = -9; this.time = 0; this.last = 0; this.frame = 0;
      const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power', preserveDrawingBuffer: still });
      if (!gl) throw new Error('WebGL is unavailable.');
      this.gl = gl; this.build();
      canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); this.ready = false; });
      canvas.addEventListener('webglcontextrestored', () => { this.build(); const id = this.id; this.id = null; this.show(id); });
    }
    build() {
      const { gl } = this; const program = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader)); gl.attachShader(program, shader); }
      for (let i = 0; i < 5; i++) gl.bindAttribLocation(program, i, `a${i}`);
      gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(program));
      gl.useProgram(program); this.uniform = new Proxy({}, { get: (cache, name) => (name in cache ? cache[name] : (cache[name] = gl.getUniformLocation(program, name))) });
      this.nodes = gl.createBuffer(); this.index = gl.createBuffer(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    }
    async show(id) {
      if (!THEMES[id] || this.id === id) return;
      this.id = id; const shape = await loadShape(id); if (this.id !== id) return;
      const { gl } = this; this.shape = shape;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.nodes); gl.bufferData(gl.ARRAY_BUFFER, shape.nodes, gl.STATIC_DRAW);
      for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.SHORT, false, 40, i * 8); }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.index); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.index, gl.STATIC_DRAW);
      this.birth = this.still ? 1 : 0; this.ready = true;
      if (this.still) this.draw(); else this.run();
    }
    set({ mood, speaking, listening, thinking, asleep } = {}) {
      if (mood && MOODS[mood]) { this.moodName = mood; this.target = MOODS[mood]; }
      if (speaking !== undefined) this.speaking = speaking; if (listening !== undefined) this.listening = listening; if (thinking !== undefined) this.thinking = thinking; if (asleep !== undefined) this.asleep = asleep;
      if (this.still) { this.mood = [...this.target]; this.draw(); }
    }
    syllable() { this.word = this.time; }
    // Follows real sound: how loud it is, and how bright ("ee") or round ("oo").
    voice(level, bright = 0) { this.level = level; this.bright = Math.max(-1, Math.min(1, bright)); this.heardAt = this.time; }
    lookAt(x, y) { this.look = [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))]; }
    run() {
      if (this.frame || this.still) return;
      const tick = (now) => {
        this.frame = requestAnimationFrame(tick); if (now - this.last < 30 || !this.ready || !this.canvas.clientWidth) return;
        const step = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now; this.advance(step); this.draw();
      };
      this.frame = requestAnimationFrame(tick);
    }
    advance(step) {
      this.time += step; const t = this.time; const ease = (from, to, rate) => from + (to - from) * (1 - Math.exp(-step * rate));
      this.birth = Math.min(1, this.birth + step / 1.3); this.mood = this.mood.map((value, i) => ease(value, this.target[i], 5));
      const live = t - this.heardAt < 0.3;
      const talk = this.speaking && live ? Math.min(1, this.level * 1.15) : this.speaking ? Math.max(0, 0.42 + 0.34 * Math.sin(t * 17.3) + 0.26 * Math.sin(t * 11.1 + 1.3) + 0.3 * Math.exp(-(t - this.word) * 9)) * (0.55 + 0.45 * Math.sin(t * 3.1)) : 0;
      this.mouth = ease(this.mouth, talk, 22); this.wide = ease(this.wide, this.speaking ? (live ? this.bright * 0.8 : Math.sin(t * 6.7) * 0.6) : 0, 12);
      if (this.asleep) this.blink = ease(this.blink, 1, 3);
      else { this.nextBlink -= step; if (this.nextBlink < -0.24) this.nextBlink = 2.2 + Math.random() * 3.6; const k = this.nextBlink < 0 ? -this.nextBlink / 0.24 : 0; this.blink = k ? Math.sin(Math.min(1, k) * Math.PI) ** 0.7 : ease(this.blink, 0, 20); }
      const sway = [Math.sin(t * 0.43) * 0.07 + Math.sin(t * 0.19) * 0.05, Math.sin(t * 0.31 + 1) * 0.03 + (this.speaking ? Math.sin(t * 2.3) * 0.022 : 0)];
      const lean = this.listening ? 0.1 : this.thinking ? -0.09 : 0;
      this.turn = [ease(this.turn[0], sway[0] + lean + this.look[0] * 0.2, 3.5), ease(this.turn[1], sway[1] - this.look[1] * 0.1 + (this.asleep ? -0.12 : 0), 3.5)];
      this.fire = ease(this.fire, this.thinking ? 0.95 : this.speaking ? 0.6 : this.listening ? 0.42 + (live ? this.level * 0.5 : 0) : this.asleep ? 0.06 : 0.26, 2.5); this.glow = ease(this.glow, this.asleep ? 0.5 : this.thinking ? 1.12 : 1, 2.5);
    }
    draw() {
      const { gl, uniform: u, canvas, shape } = this; if (!this.ready || gl.isContextLost()) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1); const w = Math.max(1, Math.round((canvas.clientWidth || canvas.width) * ratio)); const h = Math.max(1, Math.round((canvas.clientHeight || canvas.height) * ratio)); if (!this.still && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
      const width = canvas.width; const height = canvas.height; const theme = THEMES[this.id]; const small = Math.min(width, height);
      gl.viewport(0, 0, width, height); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.uScale, small / width, small / height); gl.uniform3fv(u.uMood, this.mood); gl.uniform2fv(u.uTurn, this.turn);
      const birth = 1 - (1 - this.birth) ** 3; for (const [name, value] of [['uBlink', this.blink], ['uMouth', this.mouth], ['uWide', this.wide], ['uTime', this.time], ['uFire', this.fire], ['uBirth', birth], ['uBreath', Math.sin(this.time * 1.4)], ['uSize', Math.max(1.4, small / 230)], ['uGlow', this.glow]]) gl.uniform1f(u[name], value);
      gl.uniform3fv(u.uDeep, theme.deep); gl.uniform3fv(u.uMain, theme.main); gl.uniform3fv(u.uHigh, theme.high); gl.uniform3fv(u.uAccent, theme.accent); gl.uniform3fv(u.uIris, theme.iris);
      const lips = Math.max(0, 1 - this.mouth * 5); let offset = 0;
      // While the neurons fly into place, long stretched links would add up to a white glare.
      const formed = Math.max(0, (birth - 0.93) / 0.07) ** 2; const linked = Math.max(0, (birth - 0.7) / 0.3) ** 3;
      const elements = (mode, size, count, pass, opacity) => { if (opacity > 0.01 && count) { gl.uniform1f(u.uPass, pass); gl.uniform1f(u.uOpacity, opacity); gl.drawElements(mode, count * size, gl.UNSIGNED_SHORT, offset * 2); } offset += count * size; };
      elements(gl.TRIANGLES, 3, shape.triangles, 0, formed); elements(gl.TRIANGLES, 3, shape.lipTriangles, 0, lips * formed); elements(gl.LINES, 2, shape.lines, 1, linked); elements(gl.LINES, 2, shape.lipLines, 1, lips * linked);
      gl.uniform1f(u.uPass, 2); gl.uniform1f(u.uOpacity, 1); gl.drawArrays(gl.POINTS, 0, shape.count);
    }
  }
  NeuralFace.moods = Object.keys(MOODS);
  window.NeuralFace = NeuralFace;
})();
