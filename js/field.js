/* 점 63,114개를 한 장의 캔버스에 그린다.
   점 하나가 실제 AED 한 대이고, 스크롤에 따라 이름, 핀, 지도, 항로로 자리를 옮긴다.
   화면 어디에 그릴지는 HTML의 [data-form] 상자가 정한다. 상자를 옮기면 점도 따라간다. */
(() => {
  "use strict";
  const canvas = document.getElementById("field");
  const boxes = [...document.querySelectorAll("[data-form]")];
  if (!canvas || !boxes.length || !window.AED || !window.SHAPES) return;
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
  if (!gl) return;

  const N = AED.drawn;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const LIVE = 1, ROUTE = 2; // 점의 밝기를 정하는 방법: 운영 시간, 항해 시간

  /* ---------- 자료 풀기 ---------- */
  const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const raw = new Uint16Array(bytes(AED.pts).buffer);
  const patterns = bytes(AED.pat);

  // 난수는 씨앗을 고정해 새로고침해도 같은 그림이 나온다.
  let seed = 63114;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  /** 왼쪽부터 순서를 매긴다. 모든 모양을 같은 순서로 맞춰야 점이 엉키지 않고 옮겨 간다. */
  const byX = (xOf) => {
    const keys = new Uint32Array(N);
    for (let i = 0; i < N; i++) keys[i] = (Math.min(65535, Math.max(0, xOf(i) * 65535)) << 16) | i;
    keys.sort();
    return keys.map((k) => k & 65535);
  };

  /** 자리(0~1), 밝기(0 어두움, 128 흰색, 255 주황), 시각(항로에서만 사용) */
  const makeForm = (list, ratio, dot, mode = 0) => {
    const order = byX((i) => list.x[i]);
    const pos = new Float32Array(N * 2), look = new Uint8Array(N * 4);
    for (let k = 0; k < N; k++) {
      const i = order[k];
      pos[k * 2] = list.x[i];
      pos[k * 2 + 1] = list.y[i];
      look[k * 4] = list.tone[i];
      look[k * 4 + 1] = list.key ? list.key[i] : 0;
      look[k * 4 + 2] = list.big ? list.big[i] : 0;
    }
    const buffer = (data) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return b;
    };
    return { pos: buffer(pos), look: buffer(look), ratio, dot, mode };
  };
  const blank = () => ({ x: new Float32Array(N), y: new Float32Array(N), tone: new Uint8Array(N) });

  /* ---------- 모양 네 가지 ---------- */
  const aedOrder = byX((i) => raw[i * 3] / 65535);

  /** 켜진 칸이 고르게 채워지도록, 칸 목록을 N등분해 하나씩 고른다. */
  const fill = (cells, w, h, list, from, count) => {
    for (let k = 0; k < count; k++) {
      const c = cells[Math.min(cells.length - 1, Math.floor(((k + rnd()) * cells.length) / count))];
      list.x[from + k] = ((c % w) + rnd()) / w;
      list.y[from + k] = (Math.floor(c / w) + rnd()) / h;
    }
  };
  const scratch = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    return c.getContext("2d", { willReadFrequently: true });
  };
  const litCells = (ctx) => {
    const { width: w, height: h } = ctx.canvas, a = ctx.getImageData(0, 0, w, h).data, cells = [];
    for (let i = 0; i < w * h; i++) if (a[i * 4 + 3] > 127) cells.push(i);
    return cells;
  };

  const build = {
    /** 이름: 화면에 놓인 실제 글자와 똑같은 자리에 점을 깐다. */
    name(box) {
      const r = box.getBoundingClientRect(), cs = getComputedStyle(box);
      // 글자는 줄 높이 밖으로 조금 나오므로, 사방에 여백(pad)을 두고 그린 뒤 상자 기준 자리로 되돌린다.
      const k = 1500 / r.width, h = r.height * k, size = parseFloat(cs.fontSize) * k, pad = Math.round(size * 0.2);
      const W = 1500 + pad * 2, H = Math.round(h) + pad * 2, ctx = scratch(W, H);
      ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const m = ctx.measureText("백"), text = box.firstChild, range = document.createRange();
      const base = pad + h / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      for (let i = 0; i < text.length; i++) {
        range.setStart(text, i); range.setEnd(text, i + 1);
        ctx.fillText(text.data[i], pad + (range.getBoundingClientRect().left - r.left) * k, base);
      }
      const list = blank();
      fill(litCells(ctx), W, H, list, 0, N);
      for (let i = 0; i < N; i++) {
        list.x[i] = (list.x[i] * W - pad) / 1500;
        list.y[i] = (list.y[i] * H - pad) / h;
      }
      list.tone.fill(128);
      return makeForm(list, r.width / r.height, 1.5);
    },

    pin() {
      const { w, h, bits } = SHAPES.pin, b = bytes(bits), cells = [], list = blank();
      for (let i = 0; i < w * h; i++) if (b[i >> 3] & (1 << (i & 7))) cells.push(i);
      fill(cells, w, h, list, 0, N);
      list.tone.fill(255);
      return makeForm(list, w / h, 1.9);
    },

    korea() {
      const list = blank();
      list.big = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        list.x[i] = raw[i * 3] / 65535 / AED.w;
        list.y[i] = raw[i * 3 + 1] / 65535 / AED.h;
        const imsil = raw[i * 3 + 2] & 0x8000;
        list.tone[i] = imsil ? 255 : 128;
        list.big[i] = imsil ? 255 : 0;
      }
      return makeForm(list, AED.w / AED.h, 1.35, LIVE);
    },

    sea() {
      const { ratio, land, far, coast, shelf, stops, route, start } = SHAPES.sea, list = blank();
      list.key = new Uint8Array(N); list.big = new Uint8Array(N);
      const w = 900, h = Math.round(w / ratio);
      const put = (lines, how, from, count, tone) => {
        const ctx = scratch(w, h);
        ctx.beginPath();
        for (const line of lines) line.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x * w, y * h));
        ctx.lineWidth = 2.4;
        ctx[how]();
        fill(litCells(ctx), w, h, list, from, count);
        list.tone.fill(tone, from, from + count);
        return from + count;
      };
      let n = put(shelf, "fill", 0, 9000, 12);
      n = put([...land, ...far], "fill", n, 21000, 32);
      n = put(coast, "stroke", n, 9000, 78);
      // 관측 지점 130곳은 작은 원으로, 나머지는 모두 항로에 쓴다.
      const spot = 62, all = [[...start, 0], ...stops];
      for (const [x, y, t] of all) for (let k = 0; k < spot; k++, n++) {
        const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * 0.0052;
        list.x[n] = x + Math.cos(a) * d; list.y[n] = y + Math.sin(a) * d * ratio;
        list.tone[n] = 255; list.key[n] = Math.max(1, Math.round((t / 500) * 255)); list.big[n] = 90;
      }
      const cum = [0];
      for (let i = 1; i < route.length; i++) cum.push(cum[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], (route[i][1] - route[i - 1][1]) / ratio));
      const from = n, count = N - n;
      for (let i = 1; n < N; n++) {
        const s = ((n - from) / count) * cum[cum.length - 1];
        while (i < cum.length - 1 && cum[i] < s) i++;
        const f = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), a = route[i - 1], b = route[i];
        list.x[n] = a[0] + (b[0] - a[0]) * f + (rnd() - 0.5) * 0.0016;
        list.y[n] = a[1] + (b[1] - a[1]) * f + (rnd() - 0.5) * 0.0018;
        list.tone[n] = 128; list.key[n] = Math.max(1, Math.round(((a[2] + (b[2] - a[2]) * f) / 500) * 255));
      }
      return makeForm(list, ratio, 1.3, ROUTE);
    },

  };

  /* ---------- 셰이더 ---------- */
  const VERT = `
    attribute vec2 aFrom, aTo; attribute vec3 aFromLook, aToLook; attribute vec2 aOpen; attribute vec2 aRnd;
    uniform vec2 uRes, uPointer; uniform vec4 uFrom, uTo; uniform vec3 uFromSet, uToSet; // set: 점 크기, 밝기 방식, 항해 시각
    uniform float uT, uMix, uDpr, uArrive, uPush;
    uniform vec3 uDim, uInk, uAccent;
    varying vec4 vColor;
    float tone(vec3 look, vec3 set) {
      if (set.y > 1.5 && look.y > 0.) return look.y <= set.z ? look.x : .13;
      if (set.y > .5 && set.y < 1.5) return mix(look.x > .9 ? .1 : 0., look.x, mix(aOpen.x, aOpen.y, uMix));
      return look.x;
    }
    void main() {
      float t = clamp(uT * 1.4 - aRnd.x * .4, 0., 1.); t = t * t * (3. - 2. * t);
      float fly = 4. * t * (1. - t);
      vec2 p = mix(uFrom.xy + aFrom * uFrom.zw, uTo.xy + aTo * uTo.zw, t);
      float a = aRnd.y * 6.2832;
      p += vec2(cos(a), sin(a)) * (fly * 70. * aRnd.x + uArrive * (12. + 46. * aRnd.x));
      vec2 away = p - uPointer; float d = length(away);
      p += away / max(d, 1.) * uPush * 34. * smoothstep(110., 0., d);
      float k = mix(tone(aFromLook, uFromSet), tone(aToLook, uToSet), t);
      if (k > .4 && k < .6) k -= aRnd.y * aRnd.y * .15; // 흰 점은 밝기를 조금씩 달리해 결이 보이게 한다
      vec3 c = k < .5 ? mix(uDim, uInk, k * 2.) : mix(uInk, uAccent, k * 2. - 1.);
      vColor = vec4(c, (1. - fly * .84) * (1. - uArrive * .6));
      float big = mix(aFromLook.z, aToLook.z, t);
      gl_PointSize = max(1., mix(uFromSet.x, uToSet.x, t) * (1. + big * 1.1) * uDpr);
      gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
    }`;
  const FRAG = `precision mediump float; varying vec4 vColor;
    void main() { gl_FragColor = vec4(vColor.rgb * vColor.a, vColor.a); }`;
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  try {
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  } catch (e) { console.warn("점 그림을 그릴 수 없어 정지 그림으로 대신해요.", e); return; }
  gl.linkProgram(prog); gl.useProgram(prog);
  const U = new Proxy({}, { get: (o, k) => (o[k] ??= gl.getUniformLocation(prog, k)) });
  const at = Object.fromEntries(["aFrom", "aTo", "aFromLook", "aToLook", "aOpen", "aRnd"].map((k) => [k, gl.getAttribLocation(prog, k)]));
  Object.values(at).forEach((l) => gl.enableVertexAttribArray(l));
  const point = (loc, buf, size, type, norm, stride) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(loc, size, type, norm, stride, 0); };

  const css = getComputedStyle(document.documentElement);
  const rgb = (name) => { const h = css.getPropertyValue(name).trim().slice(1); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
  gl.uniform3fv(U.uDim, rgb("--dot-off")); gl.uniform3fv(U.uInk, rgb("--ink")); gl.uniform3fv(U.uAccent, rgb("--accent"));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const rndBuf = gl.createBuffer(), openBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, rndBuf);
  gl.bufferData(gl.ARRAY_BUFFER, Uint8Array.from({ length: N * 2 }, () => rnd() * 256), gl.STATIC_DRAW);
  point(at.aRnd, rndBuf, 2, gl.UNSIGNED_BYTE, true, 0);

  /* ---------- 시각에 따라 켜고 끄기 ---------- */
  const open = new Uint8Array(N * 2).fill(255); // 시각을 아직 모를 때는 모두 켜 둔다
  let mixFrom = 0;
  const showOpen = () => {
    gl.bindBuffer(gl.ARRAY_BUFFER, openBuf);
    gl.bufferData(gl.ARRAY_BUFFER, open, gl.DYNAMIC_DRAW);
    point(at.aOpen, openBuf, 2, gl.UNSIGNED_BYTE, true, 0);
  };
  showOpen();
  const setHour = (slot) => {
    for (let k = 0; k < N; k++) {
      const p = (raw[aedOrder[k] * 3 + 2] & 0x7fff) * 21;
      open[k * 2] = open[k * 2 + 1];
      open[k * 2 + 1] = patterns[p + (slot >> 3)] & (1 << (slot & 7)) ? 255 : 0;
    }
    showOpen();
    mixFrom = performance.now();
    wake();
  };

  /* ---------- 화면에 그리기 ---------- */
  const forms = {};
  const formOf = (box) => (forms[box.dataset.form] ??= build[box.dataset.form](box));
  let W = 0, H = 0, dpr = 1, bound = "", born = 0, frame = 0, busyUntil = 0, sail = 0;
  const pointer = { x: -999, y: -999, push: 0, goal: 0 };

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    wake();
  };

  /** 화면 가운데에 가장 가까운 두 상자를 찾아, 지금 어디쯤 옮겨 가는 중인지 계산한다. */
  const locate = () => {
    const rects = boxes.map((b) => b.getBoundingClientRect()), mid = H / 2, c = (r) => r.top + r.height / 2;
    let i = 0;
    while (i < boxes.length - 2 && c(rects[i + 1]) <= mid) i++;
    let a = rects[i];
    const b = rects[i + 1], span = c(b) - c(a) || 1;
    // 두 상자 사이에 다른 내용이 길게 끼어 있으면, 글 뒤로 점이 오래 떠다니지 않게 다음 상자가 가까워졌을 때만 화면 위에서 내려온다.
    const far = span > H * 2.4, near = 1.05 - (c(b) - mid) / H;
    if (far && near > 0) a = { left: a.left, width: a.width, height: a.height, top: -a.height - 60, bottom: -60 };
    // 휴대폰에서는 글과 그림이 위아래로 놓여 점이 글을 가리므로, 날아오지 않고 바로 다음 모양이 된다.
    const p = far ? (W <= 860 ? +(near > 0) : near / 0.9) : ((mid - c(a)) / span - 0.16) / 0.68;
    return { i, p: Math.min(1, Math.max(0, p)), a, b };
  };
  /** 작은 화면에서는 점이 뭉개지지 않게 점 크기를 상자 너비에 맞춘다. */
  const dotSize = (form, r) => form.dot * Math.min(1.5, Math.max(0.62, r.width / 900));

  const draw = (now) => {
    frame = 0;
    const { i, p, a, b } = locate();
    let t = p;
    if (calm.matches) t = p < 0.5 ? 0 : 1;
    gl.clear(gl.COLOR_BUFFER_BIT);
    // 점이 다 모인 상자에만 지명표를 띄운다.
    boxes.forEach((box, k) => box.classList.toggle("settled", (k === i && t < 0.02) || (k === i + 1 && t > 0.98)));
    const seen = (r) => r.bottom > -40 && r.top < H + 40;
    if (seen(a) || seen(b) || (t > 0 && t < 1)) {
      const A = formOf(boxes[i]), B = formOf(boxes[i + 1]), key = i + "";
      if (bound !== key) {
        point(at.aFrom, A.pos, 2, gl.FLOAT, false, 0); point(at.aTo, B.pos, 2, gl.FLOAT, false, 0);
        point(at.aFromLook, A.look, 3, gl.UNSIGNED_BYTE, true, 4); point(at.aToLook, B.look, 3, gl.UNSIGNED_BYTE, true, 4);
        bound = key;
      }
      const arrive = calm.matches ? 0 : Math.max(0, 1 - (now - born) / 900) ** 3;
      const mix = calm.matches ? 1 : Math.min(1, (now - mixFrom) / 450);
      pointer.push += (pointer.goal - pointer.push) * 0.12;
      gl.uniform2f(U.uRes, W, H); gl.uniform1f(U.uDpr, dpr);
      gl.uniform4f(U.uFrom, a.left, a.top, a.width, a.height); gl.uniform4f(U.uTo, b.left, b.top, b.width, b.height);
      gl.uniform3f(U.uFromSet, dotSize(A, a), A.mode, sail); gl.uniform3f(U.uToSet, dotSize(B, b), B.mode, sail);
      gl.uniform1f(U.uT, t); gl.uniform1f(U.uMix, mix); gl.uniform1f(U.uArrive, arrive);
      gl.uniform2f(U.uPointer, pointer.x, pointer.y); gl.uniform1f(U.uPush, pointer.push);
      gl.drawArrays(gl.POINTS, 0, N);
      if (arrive > 0 || mix < 1 || Math.abs(pointer.goal - pointer.push) > 0.01) busyUntil = now + 50;
    }
    // 움직일 일이 없으면 다시 그리지 않아 배터리를 아낀다.
    if (now < busyUntil) wake();
  };
  const wake = () => { frame ||= requestAnimationFrame(draw); };

  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  if (matchMedia("(hover: hover)").matches && !calm.matches) {
    addEventListener("pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.goal = 1; wake(); }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { pointer.goal = 0; wake(); });
  }
  canvas.addEventListener("webglcontextlost", () => document.documentElement.classList.remove("has-field"));

  window.Field = { setHour, setSail(hours) { sail = hours / 500; wake(); } };

  /* ---------- 시작 ---------- */
  const start = () => {
    resize();
    formOf(boxes[0]);
    born = performance.now();
    document.documentElement.classList.add("has-field");
    dispatchEvent(new Event("field-ready"));
    wake();
    // 나머지 모양은 한가할 때 하나씩 미리 만들어 둔다.
    const rest = boxes.slice(1), idle = window.requestIdleCallback || ((f) => setTimeout(f, 60));
    const next = () => { const b = rest.shift(); if (b) { formOf(b); idle(next); } };
    idle(next);
  };
  document.fonts.load("900 100px Pretendard", "백형욱").then(start, start);
})();
