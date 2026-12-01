// Stick-figure animation engine: forward kinematics on joint angles + 2-bone IK for planted hands/feet.
// Angles are in degrees, absolute: 0 = down, 90 = forward (right), 180 = up, -90 = back (left).
const FIG = (() => {
  const L = { t: 46, nk: 5, hr: 9, ua: 24, la: 22, th: 30, sh: 30, ft: 10 };
  const FLOOR = 185, W = 220;
  const R = Math.PI / 180;
  const dir = a => [Math.sin(a * R), Math.cos(a * R)];
  const ang = (dx, dy) => Math.atan2(dx, dy) / R;
  const add = (p, a, l) => { const d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; };
  const DEF = { x: 100, y: 120, t: 180, ua1: 0, la1: 0, ua2: 0, la2: 0, th1: 0, sh1: 0, th2: 0, sh2: 0 };
  const BENDS = { fwd: [1, 0], back: [-1, 0], up: [0, -1], down: [0, 1] };
  const KEYS = ['x', 'y', 't', 'hd', 'ua1', 'la1', 'ua2', 'la2', 'th1', 'sh1', 'th2', 'sh2', 'f1', 'f2'];
  const TGT = [['w1', 'ua1', 'la1', 'L', 'wb1'], ['w2', 'ua2', 'la2', 'L', 'wb2'], ['a1', 'th1', 'sh1', 'H', 'ab1'], ['a2', 'th2', 'sh2', 'H', 'ab2']];

  function ik(root, target, l1, l2, bend) {
    const dx = target[0] - root[0], dy = target[1] - root[1];
    let d = Math.hypot(dx, dy);
    const base = ang(dx, dy);
    if (d >= l1 + l2 - 0.01) return [base, base];
    d = Math.max(d, Math.abs(l1 - l2) + 0.01);
    const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
    const off = Math.acos(Math.max(-1, Math.min(1, c))) / R;
    const b = BENDS[bend] || bend || BENDS.fwd;
    const mid = [(root[0] + target[0]) / 2, (root[1] + target[1]) / 2];
    let best = base, bs = -1e9;
    for (const s of [1, -1]) {
      const a1 = base + s * off, e = add(root, a1, l1);
      const sc = (e[0] - mid[0]) * b[0] + (e[1] - mid[1]) * b[1];
      if (sc > bs) { bs = sc; best = a1; }
    }
    const e = add(root, best, l1);
    return [best, ang(target[0] - e[0], target[1] - e[1])];
  }

  // apply IK targets present on the frame (mutates)
  function solve(f) {
    const hip = [f.x, f.y], sh = add(hip, f.t, L.t);
    for (const [k, a, b, kind, bk] of TGT) {
      if (!f[k]) continue;
      const r = kind === 'L' ? ik(sh, f[k], L.ua, L.la, f[bk] || f[bk.slice(0, 2)] || 'back')
                             : ik(hip, f[k], L.th, L.sh, f[bk] || f[bk.slice(0, 2)] || 'fwd');
      f[a] = r[0]; f[b] = r[1];
    }
    return f;
  }

  function prep(ex) {
    if (ex._frames) return ex;
    const front = ex.view === 'front';
    ex._frames = ex.poses.map(p => {
      const f = Object.assign({}, DEF, p);
      if (f.w1 && !f.w2 && !front) f.w2 = [f.w1[0] + 3, f.w1[1]];
      if (f.a1 && !f.a2 && !front) f.a2 = [f.a1[0] + 4, f.a1[1]];
      solve(f);
      if (f.f1 == null) f.f1 = front ? 90 : f.sh1 + 90;
      if (f.f2 == null) f.f2 = front ? -90 : f.sh2 + 90;
      if (f.hd == null) f.hd = f.t;
      return f;
    });
    // horizontal centring across the whole cycle
    let mn = 1e9, mx = -1e9;
    for (let i = 0; i < 48; i++) for (const p of Object.values(points(frameAt(ex, i / 48), front))) {
      if (!Array.isArray(p)) continue;
      mn = Math.min(mn, p[0]); mx = Math.max(mx, p[0]);
    }
    ex._dx = W / 2 - (mn + mx) / 2;
    return ex;
  }

  const ease = x => 0.5 - 0.5 * Math.cos(Math.PI * x);
  function frameAt(ex, phase) {
    const fr = ex._frames, n = fr.length;
    const w = ex.weights || fr.map(() => 1), tot = w.reduce((a, b) => a + b, 0);
    let x = (phase % 1) * tot, i = 0;
    while (i < n - 1 && x > w[i]) { x -= w[i]; i++; }
    const A = fr[i], B = fr[(i + 1) % n], e = ease(Math.min(1, x / w[i]));
    const f = {};
    for (const k of KEYS) f[k] = A[k] + (B[k] - A[k]) * e;
    let need = false;
    for (const [k] of TGT) if (A[k] && B[k]) { f[k] = [A[k][0] + (B[k][0] - A[k][0]) * e, A[k][1] + (B[k][1] - A[k][1]) * e]; need = true; }
    if (need) { f.wb = A.wb; f.ab = A.ab; f.wb1 = A.wb1; f.wb2 = A.wb2; f.ab1 = A.ab1; f.ab2 = A.ab2; solve(f); }
    return f;
  }

  function points(f, front) {
    const hip = [f.x, f.y], sh = add(hip, f.t, L.t), head = add(sh, f.hd, L.nk + L.hr);
    const e1 = add(sh, f.ua1, L.ua), w1 = add(e1, f.la1, L.la);
    const e2 = add(sh, f.ua2, L.ua), w2 = add(e2, f.la2, L.la);
    const k1 = add(hip, f.th1, L.th), a1 = add(k1, f.sh1, L.sh), t1 = add(a1, f.f1, front ? 6 : L.ft);
    const k2 = add(hip, f.th2, L.th), a2 = add(k2, f.sh2, L.sh), t2 = add(a2, f.f2, front ? 6 : L.ft);
    return { hip, sh, head, e1, w1, e2, w2, k1, a1, t1, k2, a2, t2 };
  }

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent && parent.appendChild(e); return e; };
  const live = new Set();

  function mount(container, ex, opts = {}) {
    prep(ex);
    const front = ex.view === 'front';
    const svg = el('svg', { viewBox: `0 0 ${W} 200`, class: 'fig', role: 'img' });
    el('line', { x1: 8, y1: FLOOR + 1, x2: W - 8, y2: FLOOR + 1, class: 'fig-floor' }, svg);
    const shadow = el('ellipse', { cy: FLOOR + 1, rx: 46, ry: 4, class: 'fig-shadow' }, svg);
    const g = el('g', { transform: `translate(${ex._dx.toFixed(1)},0)`, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, svg);
    const far = front ? 'fig-near' : 'fig-far';
    const leg2 = el('polyline', { class: far, 'stroke-width': 9 }, g);
    const arm2 = el('polyline', { class: far, 'stroke-width': 7 }, g);
    const torso = el('line', { class: 'fig-near', 'stroke-width': 13 }, g);
    const leg1 = el('polyline', { class: 'fig-near', 'stroke-width': 9 }, g);
    const head = el('circle', { r: L.hr, class: 'fig-head' }, g);
    const arm1 = el('polyline', { class: 'fig-near2', 'stroke-width': 7 }, g);
    container.appendChild(svg);
    const pt = p => p[0].toFixed(1) + ',' + p[1].toFixed(1);
    const h = {
      ex, svg, t0: performance.now(), tempo: ex.tempo, paused: false, pausedAt: 0, cycles: 0, onCycle: opts.onCycle,
      draw(now) {
        const el_ = (now - h.t0) / 1000 / h.tempo;
        const c = Math.floor(el_);
        if (c > h.cycles) { h.cycles = c; h.onCycle && h.onCycle(c); }
        const P = points(frameAt(ex, el_ - c), front);
        leg2.setAttribute('points', [P.hip, P.k2, P.a2, P.t2].map(pt).join(' '));
        leg1.setAttribute('points', [P.hip, P.k1, P.a1, P.t1].map(pt).join(' '));
        arm2.setAttribute('points', [P.sh, P.e2, P.w2].map(pt).join(' '));
        arm1.setAttribute('points', [P.sh, P.e1, P.w1].map(pt).join(' '));
        torso.setAttribute('x1', P.hip[0].toFixed(1)); torso.setAttribute('y1', P.hip[1].toFixed(1));
        torso.setAttribute('x2', P.sh[0].toFixed(1)); torso.setAttribute('y2', P.sh[1].toFixed(1));
        head.setAttribute('cx', P.head[0].toFixed(1)); head.setAttribute('cy', P.head[1].toFixed(1));
        const low = Math.max(P.t1[1], P.t2[1], P.hip[1]);
        shadow.setAttribute('cx', (P.hip[0] + ex._dx).toFixed(1));
        shadow.setAttribute('rx', (front ? 30 : 46) * (0.6 + 0.4 * Math.min(1, Math.max(0, 1 - (FLOOR - 4 - low) / 40))));
      },
      pause() { if (!h.paused) { h.paused = true; h.pausedAt = performance.now(); } },
      resume() { if (h.paused) { h.t0 += performance.now() - h.pausedAt; h.paused = false; } },
      restart() { h.t0 = performance.now(); h.cycles = 0; h.paused = false; },
      destroy() { live.delete(h); svg.remove(); }
    };
    h.draw(h.t0 + (opts.phase || 0) * ex.tempo * 1000);
    live.add(h);
    start();
    return h;
  }

  let running = false;
  function loop(now) {
    for (const h of live) {
      if (!h.svg.isConnected) { live.delete(h); continue; }
      if (!h.paused) h.draw(now);
    }
    if (live.size) requestAnimationFrame(loop); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(loop); } }

  return { mount, prep, frameAt, points, FLOOR };
})();
