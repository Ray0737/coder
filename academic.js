// Diagrams for the Academic side (Math and Physics). Same `moreWidgets` registry as widgets2.js and widgets3.js.
// Every colour is a theme variable, so the pictures follow whichever theme is picked.
(() => {
  const c = n => n === 'hi' ? 'var(--hi, var(--mauve))' : `var(--${n})`;
  const T = (x, y, s, col = 'text', size = 11, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${+(size * .8).toFixed(1)}" fill="${c(col)}">${s}</text>`;
  const L = (x1, y1, x2, y2, col = 'sub0', w = 1.5, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c(col)}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  // arrow with its head drawn by hand, so no <marker> ids can clash between diagrams
  const A = (x1, y1, x2, y2, col = 'mauve', w = 2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - 9 * Math.cos(a + d)},${y2 - 9 * Math.sin(a + d)}`;
    return L(x1, y1, x2, y2, col, w) + `<polygon points="${x2},${y2} ${p(.42)} ${p(-.42)}" fill="${c(col)}"/>`;
  };
  const C = (x, y, r, col = 'mauve', fill = 'none', w = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill === 'none' ? 'none' : c(fill)}" stroke="${c(col)}" stroke-width="${w}"/>`;
  const R = (x, y, w, h, col = 'sub0', fill = 'base') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c(fill)}" stroke="${c(col)}" stroke-width="1.5"/>`;
  const P = (pts, col = 'mauve', w = 2, dash = '') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c(col)}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const svg = (w, h, body) => {
    const plot = body.includes('data-plot');
    return `<svg viewBox="${plot ? `-22 -8 ${w + 30} ${h + 36}` : `0 0 ${w} ${h}`}" width="100%" style="max-width:${Math.round(w * (plot ? 1.4 : 1.15))}px;display:block;margin:0 auto">${body}</svg>`;
  };
  const draw = (el, title, body) => { el.innerHTML = `<p class="wgt">${title}</p><div class="nndiag acad">${body}</div>`; };
  // grid, tick numbers along the bottom and left, a stronger line at zero, and a title on each axis (the look of curveSVG in chapter.js)
  const frame = (X, Y, xs, ys, xt, yt, ends) => {
    const [l, r] = ends ? [X(ends[0]), X(ends[1])] : [X(xs[0]), X(xs[xs.length - 1])];
    const [b, t] = ends ? [Y(ends[2]), Y(ends[3])] : [Y(ys[0]), Y(ys[ys.length - 1])];
    const midY = (b + t) / 2;
    return '<g data-plot="1">' + xs.map(x => L(X(x), t, X(x), b, x ? 's0' : 'o1', 1) + T(X(x), b + 11, x, 'o1', 11)).join('')
      + ys.map(y => L(l, Y(y), r, Y(y), y ? 's0' : 'o1', 1) + T(l - 5, Y(y) + 3, y, 'o1', 11, 'end')).join('')
      + L(l, b, r, b, 's1', 1) + L(l, b, l, t, 's1', 1) + T((l + r) / 2, b + 24, xt, 'sub0', 12)
      + `<text x="${l - 19}" y="${midY}" text-anchor="middle" font-size="9.6" fill="${c('sub0')}" transform="rotate(-90 ${l - 19} ${midY})">${yt}</text></g>`;
  };
  const ticks = (a, b, step) => { const out = []; for (let v = Math.ceil(a / step) * step; v <= b; v += step) out.push(v); return out; };
  // a small x-y plane: maps maths coordinates to pixels
  const plane = (ox, oy, k, x0, x1, y0, y1) => {
    const X = x => ox + x * k, Y = y => oy - y * k, step = k >= 24 ? 1 : 2;
    const axes = frame(X, Y, ticks(x0, x1, step), ticks(y0, y1, step), 'x', 'y', [x0, x1, y0, y1]);
    const curve = (f, a, b, col, dash) => P(Array.from({ length: 61 }, (_, i) => a + (b - a) * i / 60).map(x => [X(x), Y(f(x))]), col, 2, dash);
    const dot = (x, y, label, col = 'peach', dx = 6, dy = -6) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="${c(col)}"/>` + (label ? T(X(x) + dx, Y(y) + dy, label, col, 10, dx < 0 ? 'end' : 'start') : '');
    return { X, Y, axes, curve, dot };
  };
  // sample y = f(x) through any X, Y pixel mapping
  const curveXY = (X, Y, f, a, b, col, dash, n = 120) => P(Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n).map(x => [X(x), Y(f(x))]), col, 2, dash);
  // keep a drawing inside a box
  const clip = (id, x, y, w, h, body) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${body}</g>`;
  // tab buttons above a drawing; addReset() in chapter.js adds the Reset button by itself
  const tabbed = (el, title, items) => {
    el.innerHTML = `<p class="wgt">${title}</p><div class="wgrow">${Object.keys(items).map((k, i) => `<button type="button" class="seg2${i ? '' : ' on'}" data-k="${k}">${k}</button>`).join('')}</div><div class="nndiag acad"></div><p class="wgo"></p>`;
    const show = k => {
      el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === k));
      const [pic, say] = items[k]();
      el.querySelector('.nndiag').innerHTML = pic;
      el.querySelector('.wgo').textContent = say;
    };
    el.querySelector('.wgrow').onclick = e => { const b = e.target.closest('[data-k]'); if (b) show(b.dataset.k); };
    show(Object.keys(items)[0]);
  };
  // sliders above a drawing
  const slid = (el, title, sliders, render, extra = '') => {
    el.innerHTML = `<p class="wgt">${title}</p><div class="wgrow">${sliders.map(([id, label, min, max, val]) => `<label>${label} <b data-v="${id}">${val}</b><input type="range" data-s="${id}" min="${min}" max="${max}" value="${val}"></label>`).join('')}</div>${extra}<div class="nndiag acad"></div><p class="wgo"></p>`;
    const run = () => {
      const v = {};
      el.querySelectorAll('[data-s]').forEach(i => { v[i.dataset.s] = +i.value; el.querySelector(`[data-v="${i.dataset.s}"]`).textContent = i.value; });
      const [pic, say] = render(v);
      el.querySelector('.nndiag').innerHTML = pic;
      el.querySelector('.wgo').textContent = say;
    };
    el.addEventListener('input', run);
    run();
  };

  // ray diagram. kind: 'lens' or 'mirror'; f in cm, + gathers, − spreads, Infinity = flat. Thin element, rays near the axis
  const optics = (el, title, kind, f) => {
    const mirror = kind === 'mirror', flat = !isFinite(f), gathers = f > 0 && !flat;
    const W = 400, k = 5, oy = 110, h = 38, ox = mirror && !flat ? 270 : 200, out = mirror ? -1 : 1, F = flat ? 0 : f * k;
    const stages = gathers
      ? [[mirror ? 'Beyond C' : 'Beyond 2F', 30], [mirror ? 'At C' : 'At 2F', 20], [mirror ? 'Between C and F' : 'Between F and 2F', 15], ['At F', 10], ['Inside F', 5]]
      : [['Object far', 30], ['Object middle', 15], ['Object near', 5]];
    const name = s => gathers ? stages[s > 20 ? 0 : s === 20 ? 1 : s > 10 ? 2 : s === 10 ? 3 : 4][0] : stages[s > 20 ? 0 : s > 9 ? 1 : 2][0];
    // a line with an arrowhead half way, so the direction of the light shows
    const ray = (x1, y1, x2, y2) => L(x1, y1, x2, y2, 'sub0', 1.5) + A(x1, y1, x1 + (x2 - x1) * .55, y1 + (y2 - y1) * .55, 'sub0', 1.5);
    const dash = (x1, y1, x2, y2) => L(x1, y1, x2, y2, 'o1', 1, '4 3');
    const mark = (x, label) => C(x, oy, 3, 'text', 'text') + T(x, oy + 17, label, 'sub0', 13);
    const shape = () => {
      const line = d => `<path d="${d}" fill="none" stroke="${c('text')}" stroke-width="2"/>`;
      if (!mirror) return f > 0 ? `<ellipse cx="${ox}" cy="${oy}" rx="8" ry="85" fill="none" stroke="${c('text')}" stroke-width="1.5"/>`
        : line(`M${ox - 10} 25 L${ox + 10} 25 Q${ox} ${oy} ${ox + 10} 195 L${ox - 10} 195 Q${ox} ${oy} ${ox - 10} 25 Z`);
      const bend = flat ? 0 : gathers ? -13 : 13;        // x of the tips: concave curls toward the object
      const back = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => { const x = ox + bend * (i * i / 16); return L(x + 1, oy + i * 20, x + 8, oy + i * 20 - 7, 'o1', 1); }).join('');
      return line(`M${ox + bend} 30 Q${ox - bend} ${oy} ${ox + bend} 190`) + back;
    };
    const points = () => flat ? '' : mirror
      ? mark(ox, '') + T(ox - 11, oy + 17, 'P', 'sub0', 13) + mark(ox - F, 'F') + mark(ox - 2 * F, 'C')
      : mark(ox, 'O') + [-2, -1, 1, 2].map(n => mark(ox + n * Math.abs(F), Math.abs(n) === 2 ? '2F' : 'F')).join('');
    const start = gathers ? 30 : 15;
    const buttons = `<div class="wgrow stages">${stages.map(([n, s]) => `<button type="button" class="seg2${s === start ? ' on' : ''}" data-at="${s}">${n}</button>`).join('')}</div>`;
    slid(el, title, [['s', 'object distance (cm)', 3, flat ? 30 : 35, start]], ({ s }) => {
      const x0 = ox - s * k, tip = oy - h, atF = gathers && s === f;
      const q = flat ? -s : atF ? null : f * s / (s - f), M = atF ? 0 : -q / s;
      const ix = atF ? 0 : ox + out * q * k, iy = oy - h * M;
      // two rays only: one through the middle (O or P), one parallel to the axis. A flat mirror gets a second slanted ray instead
      let rays = '';
      [0, flat ? -45 : h].forEach(up => {
        const hy = oy - up, end = out > 0 ? W - 6 : 6;
        rays += ray(x0, tip, ox, hy);
        const slope = atF ? out * h / (s * k) : (iy - hy) / (ix - ox);
        rays += ray(ox, hy, end, hy + slope * (end - ox));
        // dashed: traced back to where the light only seems to come from (a spreading parallel ray traces to F)
        if (up === h && f < 0) rays += dash(ox, hy, mirror ? ox - F : ox + F, oy);
        else if (!atF && q < 0) rays += dash(ox, hy, ix, iy);
      });
      const arrow = (x, y, col) => A(x, oy, x, y, col, 3);
      const pic = L(6, oy, W - 6, oy, 's1', 1) + shape() + rays + points() + arrow(x0, tip, 'text') + T(x0, tip - 7, 'object', 'text', 12)
        + (atF ? '' : arrow(ix, iy, 'hi') + T(ix, iy + (M > 0 ? -7 : 15), 'image', 'hi', 12));
      el.querySelectorAll('[data-at]').forEach(b => b.classList.toggle('on', +b.dataset.at === s));
      const say = atF ? 'At F: the rays leave parallel, no image.'
        : `${name(s)}: image distance ${+q.toFixed(1)} cm, magnification ${+M.toFixed(2)}. ${q > 0 ? 'Real and upside down' : 'Virtual and upright'}.`;
      return [svg(W, 220, clip(`op${kind}${flat ? 'p' : f > 0 ? 'a' : 'b'}`, 0, 0, W, 220, pic)), say];
    }, buttons);
    el.querySelector('.stages').onclick = e => {
      const b = e.target.closest('[data-at]'), range = el.querySelector('[data-s]');
      if (b) { range.value = b.dataset.at; range.dispatchEvent(new Event('input', { bubbles: true })); }
    };
  };

  // ---- sets
  // a two-circle Venn diagram; `on` says which of the four regions to shade: A only, both, B only, outside
  const venn = (id, [a, both, b, out]) => {
    const f = on => on ? c('hi') : c('base');
    return svg(320, 180, `<defs><clipPath id="${id}"><circle cx="125" cy="92" r="62"/></clipPath></defs>
      <rect x="20" y="12" width="280" height="160" rx="8" fill="${f(out)}" fill-opacity="${out ? .35 : 1}" stroke="${c('sub0')}"/>
      <circle cx="125" cy="92" r="62" fill="${c('base')}"/><circle cx="195" cy="92" r="62" fill="${c('base')}"/>
      <circle cx="125" cy="92" r="62" fill="${f(a)}" fill-opacity="${a ? .35 : 0}"/><circle cx="195" cy="92" r="62" fill="${f(b)}" fill-opacity="${b ? .35 : 0}"/>
      <circle cx="195" cy="92" r="62" clip-path="url(#${id})" fill="${c('base')}"/><circle cx="195" cy="92" r="62" clip-path="url(#${id})" fill="${f(both)}" fill-opacity="${both ? .6 : 0}"/>
      ${C(125, 92, 62, 'sub0')}${C(195, 92, 62, 'sub0')}${T(90, 96, 'A', 'text', 14)}${T(230, 96, 'B', 'text', 14)}${T(34, 30, 'U', 'o1', 12)}`);
  };
  // ---- shapes shared by physics
  const box = (x, y, label) => R(x - 28, y - 20, 56, 40, 'text', 's0') + T(x, y + 4, label);

  const widgets = {
    venn(el) {
      const mk = (id, regions, say) => () => [venn(id, regions), say];
      tabbed(el, 'Tap an operation to shade it', {
        'A ∪ B': mk('v1', [1, 1, 1, 0], 'Union: in A or in B (or both).'),
        'A ∩ B': mk('v2', [0, 1, 0, 0], 'Intersection: in A and in B at the same time.'),
        'A − B': mk('v3', [1, 0, 0, 0], 'Difference: in A but not in B.'),
        'B − A': mk('v4', [0, 0, 1, 0], 'Difference the other way round: in B but not in A.'),
        'A′': mk('v5', [0, 0, 1, 1], 'Complement: everything in U that is not in A.'),
        '(A ∪ B)′': mk('v6', [0, 0, 0, 1], 'Outside both circles. It equals A′ ∩ B′.'),
      });
    },
    subsettree(el) {
      const node = (x, y, s) => R(x - 30, y - 12, 60, 24, 'mauve') + T(x, y + 4, s);
      const rows = [[[180, 20, '{a,b,c}']], [[60, 75, '{a,b}'], [180, 75, '{a,c}'], [300, 75, '{b,c}']], [[60, 135, '{a}'], [180, 135, '{b}'], [300, 135, '{c}']], [[180, 190, '∅']]];
      const links = [[0, 0, 1, 0], [0, 0, 1, 1], [0, 0, 1, 2], [1, 0, 2, 0], [1, 0, 2, 1], [1, 1, 2, 0], [1, 1, 2, 2], [1, 2, 2, 1], [1, 2, 2, 2], [2, 0, 3, 0], [2, 1, 3, 0], [2, 2, 3, 0]];
      draw(el, 'All 8 subsets of {a, b, c}: a line means "is inside"', svg(360, 210, links.map(([r, i, s, j]) => L(rows[r][i][0], rows[r][i][1] + 12, rows[s][j][0], rows[s][j][1] - 12, 's1', 1)).join('') + rows.flat().map(n => node(...n)).join('')));
    },
    // ---- logic
    truthtable(el) {
      el.innerHTML = `<p class="wgt">Flip p and q and read every connective</p><div class="wgrow"><button type="button" class="seg2" data-t="p"></button><button type="button" class="seg2" data-t="q"></button></div><div class="nndiag acad"></div>`;
      let v = { p: true, q: true };
      const run = () => {
        el.querySelectorAll('[data-t]').forEach(b => { b.textContent = `${b.dataset.t} = ${v[b.dataset.t] ? 'T' : 'F'}`; b.classList.toggle('on', v[b.dataset.t]); });
        const { p, q } = v, rows = [['¬p', !p], ['p ∧ q', p && q], ['p ∨ q', p || q], ['p → q', !p || q], ['p ↔ q', p === q]];
        el.querySelector('.nndiag').innerHTML = svg(360, 90, rows.map(([n, r], i) => R(6 + i * 71, 16, 64, 58, r ? 'green' : 'hi') + T(38 + i * 71, 38, n) + T(38 + i * 71, 63, r ? 'T' : 'F', r ? 'green' : 'hi', 18)).join(''));
      };
      el.querySelector('.wgrow').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { v[b.dataset.t] = !v[b.dataset.t]; run(); } };
      el._reset = () => { v = { p: true, q: true }; run(); };
      run();
    },
    implications(el) {
      const n = (x, y, a, b) => R(x - 55, y - 20, 110, 40, 'mauve') + T(x, y - 4, a) + T(x, y + 11, b, 'o1', 9);
      draw(el, 'The four faces of "if p then q"', svg(380, 200, L(145, 35, 235, 35, 's1') + L(145, 165, 235, 165, 's1') + L(90, 55, 90, 145, 's1') + L(290, 55, 290, 145, 's1') + L(145, 55, 235, 145, 'hi', 2) + L(235, 55, 145, 145, 'o1', 1.5, '5 4')
        + n(90, 35, 'p → q', 'original') + n(290, 35, 'q → p', 'converse') + n(90, 165, '¬p → ¬q', 'inverse') + n(290, 165, '¬q → ¬p', 'contrapositive')));
      el.insertAdjacentHTML?.('beforeend', '<p class="wgo">Each crossing line joins a pair that is always equal.</p>');
    },
    // ---- real numbers
    numbersets(el) {
      draw(el, 'Number sets nest like boxes', svg(380, 200, R(8, 8, 364, 184, 'text') + T(20, 28, 'ℝ  real', 'text', 15, 'start') + R(20, 36, 230, 146, 'text') + T(32, 55, 'ℚ  rational  ½', 'text', 14, 'start')
        + R(32, 64, 206, 108, 'text') + T(44, 83, 'ℤ  integers  −3', 'text', 14, 'start') + R(44, 92, 182, 70, 'text') + T(135, 132, 'ℕ  1, 2, 3', 'text', 15)
        + R(262, 36, 98, 146, 'hi') + T(311, 62, 'irrational', 'hi', 14) + T(311, 98, '√2', 'text', 18) + T(311, 130, 'π', 'text', 18) + T(311, 160, 'e', 'text', 18)));
    },
    signchart(el) {
      slid(el, 'Sign chart for (x − a)(x − b)', [['a', 'a', -5, 5, -2], ['b', 'b', -5, 5, 3]], ({ a, b }) => {
        const [lo, hi] = [Math.min(a, b), Math.max(a, b)], X = x => 180 + x * 28;
        const seg = (x1, x2, s) => R(x1, 28, Math.max(x2 - x1, 0), 30, s === '+' ? 'sub0' : 'hi') + (x2 - x1 > 14 ? T((x1 + x2) / 2, 49, s, s === '+' ? 'text' : 'hi', 16) : '');
        let pic = '', bars = seg(12, X(lo), '+') + seg(X(lo), X(hi), '−') + seg(X(hi), 348, '+');
        for (let i = -6; i <= 6; i++) pic += L(X(i), 20, X(i), 70, 's0', 1) + L(X(i), 66, X(i), 74) + T(X(i), 88, i, 'o1', 11);
        pic += bars + L(12, 70, 348, 70) + T(180, 104, 'x', 'sub0', 12);
        pic += C(X(a), 70, 4, 'mauve', 'mauve') + C(X(b), 70, 4, 'mauve', 'mauve');
        return [svg(360, 110, pic), lo === hi ? `Double root: (x − ${lo})² is never negative.` : `Less than 0 when ${lo} < x < ${hi}. Greater than 0 when x < ${lo} or x > ${hi}.`];
      });
    },
    // ---- analytic geometry
    distance(el) {
      const g = plane(40, 160, 30, -.5, 9, -.5, 5);
      draw(el, 'Distance is just Pythagoras', svg(330, 180, g.axes + L(g.X(1), g.Y(1), g.X(7), g.Y(1), 'blue', 2, '5 4') + L(g.X(7), g.Y(1), g.X(7), g.Y(4), 'green', 2, '5 4') + L(g.X(1), g.Y(1), g.X(7), g.Y(4), 'hi', 2.5)
        + g.dot(1, 1, 'P', 'peach', -2, 14) + g.dot(7, 4, 'Q') + g.dot(4, 2.5, 'M', 'red', -6, -6) + T(g.X(4), g.Y(1) + 15, '6', 'blue') + T(g.X(7) + 8, g.Y(2.4), '3', 'green', 11, 'start') + T(g.X(4.6), g.Y(3.6), '√45', 'hi')));
    },
    slopeline(el) {
      slid(el, 'Slide m and c in y = mx + c', [['m', 'm', -4, 4, 1], ['k', 'c', -4, 4, 1]], ({ m, k }) => {
        const g = plane(180, 110, 20, -8, 8, -5.2, 5.2);
        const pic = `<defs><clipPath id="slc"><rect x="20" y="6" width="320" height="208"/></clipPath></defs>${g.axes}<g clip-path="url(#slc)">${g.curve(x => m * x + k, -8, 8, 'hi')}</g>${g.dot(0, k, `(0, ${k})`)}`;
        return [svg(360, 220, pic), `y = ${m}x + ${k}. ` + (m > 0 ? 'Rising line.' : m < 0 ? 'Falling line.' : 'Flat line, slope 0.') + (m ? ` A perpendicular line has slope ${+(-1 / m).toFixed(2)}.` : '')];
      });
    },
    // right, then up: the straight diagonal is the vector, and Pythagoras gives its length
    walk(el) {
      slid(el, 'Walk right, walk up, then look at the straight line', [['a', 'steps right', -7, 7, 3], ['b', 'steps up', -5, 5, 4]], ({ a, b }) => {
        const g = plane(180, 110, 20, -8, 8, -5.2, 5.2), d = Math.hypot(a, b);
        const pic = g.axes + L(g.X(0), g.Y(0), g.X(a), g.Y(0), 'sub0', 2, '5 4') + L(g.X(a), g.Y(0), g.X(a), g.Y(b), 'sub0', 2, '5 4') + (d ? A(g.X(0), g.Y(0), g.X(a), g.Y(b), 'hi', 2.5) : '') + g.dot(a, b, `(${a}, ${b})`);
        return [svg(360, 220, pic), `${Math.abs(a)} ${a < 0 ? 'left' : 'right'}, ${Math.abs(b)} ${b < 0 ? 'down' : 'up'}. Straight line = √(${a * a} + ${b * b}) = ${+d.toFixed(2)}.`];
      });
    },
    // ---- conic sections
    circleplot(el) {
      slid(el, 'Move the circle', [['h', 'h', -5, 5, 2], ['k', 'k', -2, 2, 1], ['r', 'r', 1, 3, 3]], ({ h, k, r }) => {
        const g = plane(180, 110, 20, -8.5, 8.5, -5.3, 5.3);
        const pic = g.axes + C(g.X(h), g.Y(k), r * 20) + L(g.X(h), g.Y(k), g.X(h + r), g.Y(k), 'hi', 2) + T(g.X(h + r / 2), g.Y(k) - 5, 'r', 'hi') + g.dot(h, k, `(${h}, ${k})`, 'peach', -4, 16);
        return [svg(360, 220, pic), `(x − ${h})² + (y − ${k})² = ${r * r}`];
      });
    },
    parabola(el) {
      const g = plane(180, 140, 26, -6.5, 6.5, -2.2, 5);
      draw(el, 'x² = 4cy with c = 1: every point is as far from the focus as from the directrix', svg(360, 210, g.axes + g.curve(x => x * x / 4, -4.4, 4.4, 'mauve') + L(g.X(-6), g.Y(-1), g.X(6), g.Y(-1), 'red', 2, '6 4') + T(g.X(4.6), g.Y(-1) + 15, 'directrix', 'red')
        + L(g.X(3), g.Y(2.25), g.X(0), g.Y(1), 'hi', 2) + L(g.X(3), g.Y(2.25), g.X(3), g.Y(-1), 'hi', 2) + L(g.X(-2), g.Y(1), g.X(2), g.Y(1), 'blue', 1.5, '4 3') + g.dot(0, 1, 'F', 'peach', -6, -8) + g.dot(0, 0, 'V', 'text', -6, 14) + g.dot(3, 2.25, 'P')));
    },
    ellipse(el) {
      const g = plane(180, 100, 28, -6.5, 6.5, -3.5, 3.6);
      draw(el, 'Ellipse with a = 5, b = 3, c = 4', svg(360, 200, g.axes + `<ellipse cx="180" cy="100" rx="140" ry="84" fill="none" stroke="${c('mauve')}" stroke-width="2"/>` + L(g.X(-4), g.Y(0), g.X(0), g.Y(3), 'hi', 2) + L(g.X(4), g.Y(0), g.X(0), g.Y(3), 'hi', 2)
        + g.dot(-4, 0, 'F₁', 'peach', -2, 16) + g.dot(4, 0, 'F₂', 'peach', -2, 16) + g.dot(0, 3, 'B', 'blue') + g.dot(5, 0, 'V', 'red', 4, -8) + g.dot(-5, 0, 'V', 'red', -4, -8) + T(g.X(2.4), g.Y(1.8), 'a', 'green') + T(g.X(2), g.Y(0) + 15, 'c', 'peach') + T(g.X(0) - 14, g.Y(1.5), 'b', 'blue')));
    },
    hyperbola(el) {
      const g = plane(180, 110, 24, -7.2, 7.2, -4.4, 4.5), y = x => 3 * Math.sqrt(x * x / 4 - 1);
      const arm = (s, t) => g.curve(x => t * y(x), s * 2, s * 4.4, 'mauve');
      draw(el, 'x²/4 − y²/9 = 1 and its asymptotes', svg(360, 220, g.axes + g.curve(x => 1.5 * x, -2.9, 2.9, 'o1', '5 4') + g.curve(x => -1.5 * x, -2.9, 2.9, 'o1', '5 4') + arm(1, 1) + arm(1, -1) + arm(-1, 1) + arm(-1, -1)
        + g.dot(2, 0, 'V', 'red', 3, 15) + g.dot(-2, 0, 'V', 'red', -4, 15) + g.dot(3.6, 0, 'F', 'hi') + g.dot(-3.6, 0, 'F', 'hi', -6)));
    },
    // ---- functions
    mapping(el) {
      const mk = (pairs, say) => () => {
        const Ly = [40, 90, 140], oval = x => `<ellipse cx="${x}" cy="90" rx="45" ry="78" fill="${c('base')}" stroke="${c('sub0')}"/>`;
        return [svg(340, 180, oval(80) + oval(260) + pairs.map(([i, j]) => A(95, Ly[i], 243, Ly[j])).join('') + Ly.map((y, i) => T(78, y + 4, i + 1, 'text', 14) + T(262, y + 4, 'abc'[i], 'text', 14)).join('')), say];
      };
      tabbed(el, 'Which arrow picture is a function?', {
        'one-to-one': mk([[0, 1], [1, 0], [2, 2]], 'Function. Every input has one output, and no output is shared.'),
        'many-to-one': mk([[0, 0], [1, 0], [2, 2]], 'Still a function. Two inputs share an output, which is allowed.'),
        'not a function': mk([[0, 0], [0, 1], [1, 2], [2, 2]], 'Not a function: input 1 points to two outputs.'),
      });
    },
    machine(el) {
      slid(el, 'Two machines in a row: g first, then f', [['x', 'x', -5, 5, 2]], ({ x }) => {
        const gx = x + 3, fx = gx * gx;
        const pic = T(24, 54, x, 'peach', 15) + A(40, 50, 78, 50) + R(80, 26, 80, 48, 'blue') + T(120, 46, 'g', 'blue', 13) + T(120, 64, 'x + 3') + A(162, 50, 208, 50) + T(185, 40, gx, 'peach', 13) + R(210, 26, 80, 48, 'green') + T(250, 46, 'f', 'green', 13) + T(250, 64, 'x²') + A(292, 50, 322, 50) + T(342, 55, fx, 'hi', 15);
        return [svg(365, 96, pic), `(f ∘ g)(${x}) = f(g(${x})) = f(${gx}) = ${fx}. Swap the order: (g ∘ f)(${x}) = ${x * x + 3}.`];
      });
    },
    graphtypes(el) {
      const mk = (f, a, b, say) => () => { const g = plane(180, 110, 22, -7.5, 7.5, -4.6, 4.8); return [svg(360, 220, `<defs><clipPath id="gtc"><rect x="15" y="4" width="330" height="208"/></clipPath></defs>${g.axes}<g clip-path="url(#gtc)">${g.curve(f, a, b, 'hi')}</g>`), say]; };
      const step = () => { const g = plane(180, 110, 22, -7.5, 7.5, -4.6, 4.8); return [svg(360, 220, g.axes + [-4, -3, -2, -1, 0, 1, 2, 3].map(n => L(g.X(n), g.Y(n), g.X(n + 1), g.Y(n), 'mauve', 2.5) + C(g.X(n), g.Y(n), 3, 'mauve', 'mauve') + C(g.X(n + 1), g.Y(n), 3, 'mauve', 'base')).join('')), 'Step (floor): jumps at every whole number. Filled dot included, hollow dot not.']; };
      tabbed(el, 'The shapes to recognise on sight', {
        linear: mk(x => x + 1, -7, 7, 'Linear y = x + 1: a straight line.'),
        quadratic: mk(x => x * x / 2 - 3, -4.2, 4.2, 'Quadratic y = x²/2 − 3: a U shape with one lowest point.'),
        absolute: mk(x => Math.abs(x) - 2, -7, 7, 'Absolute value y = |x| − 2: a sharp V.'),
        step,
        exponential: mk(x => 2 ** x, -7, 2.5, 'Exponential y = 2ˣ: almost flat, then shoots up. Never reaches 0.'),
      });
    },
    // ---- physics
    vtgraph(el) {
      slid(el, 'Velocity-time graph: slope is acceleration, area is distance', [['u', 'u (m/s)', 0, 20, 5], ['a', 'a (m/s²)', 0, 4, 2], ['t', 't (s)', 1, 8, 5]], ({ u, a, t }) => {
        const v = u + a * t, X = x => 40 + x * 36, Y = y => 170 - y * 2.8;
        const area = `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(u)} ${X(t)},${Y(v)} ${X(t)},${Y(0)}" fill="${c('hi')}" fill-opacity=".18"/>`;
        const pic = frame(X, Y, ticks(0, 8, 1), ticks(0, 50, 10), 'time t (s)', 'velocity v (m/s)') + area + L(X(0), Y(u), X(t), Y(v), 'mauve', 2.5) + T(X(0) + 4, Y(u) - 5, `u = ${u}`, 'peach', 10, 'start') + T(X(t) + 4, Y(v) - 5, `v = ${v}`, 'peach', 10);
        return [svg(345, 180, pic), `v = u + at = ${v} m/s. Distance = area = (u + v)t/2 = ${(u + v) * t / 2} m.`];
      });
    },
    freefall(el) {
      const ys = [0, 1, 2, 3, 4].map(t => [t, 5 * t * t]);
      draw(el, 'A ball dropped from rest, one picture each second (g = 10)', svg(340, 230, L(40, 12, 300, 12) + ys.map(([t, d]) => C(90, 18 + d * 2.4, 6, 'mauve', 'mauve') + T(130, 22 + d * 2.4, `t = ${t} s`, 'text', 11, 'start') + T(215, 22 + d * 2.4, `${d} m`, 'o1', 11, 'start')).join('') + A(55, 40, 55, 180, 'hi') + T(42, 112, 'g', 'hi', 13)));
    },
    fbd(el) {
      draw(el, 'Free body diagram: a box being pushed along a rough floor', svg(340, 200, L(20, 130, 320, 130) + box(170, 110, 'm') + A(170, 90, 170, 25, 'blue') + T(185, 35, 'N', 'blue', 11, 'start') + A(170, 130, 170, 190, 'red') + T(185, 185, 'mg', 'red', 11, 'start') + A(198, 110, 285, 110, 'hi') + T(262, 100, 'F', 'hi') + A(142, 110, 75, 110, 'peach') + T(88, 100, 'f', 'peach')));
    },
    incline(el) {
      slid(el, 'Tilt the slope (mg = 100 N)', [['d', 'angle θ (degrees)', 5, 60, 30]], ({ d }) => {
        const r = d * Math.PI / 180, s = Math.sin(r), k = Math.cos(r), x0 = 40, y0 = 205, len = 270;
        const bx = x0 + len * .55 * k + 20 * -s, by = y0 - len * .55 * s - 20 * k;
        const arrow = (dx, dy, n, col, label) => A(bx, by, bx + dx * n, by + dy * n, col) + T(bx + dx * (n + 14), by + dy * (n + 14) + 4, label, col, 10);
        const pic = P([[x0, y0], [x0 + len * k, y0], [x0 + len * k, y0 - len * s], [x0, y0]], 'sub0', 1.5) + `<g transform="rotate(${-d} ${bx} ${by})">${R(bx - 22, by - 18, 44, 36, 'text', 's0')}</g>`
          + arrow(0, 1, 70, 'red', 'mg') + arrow(-s, -k, 70 * k, 'blue', 'N') + arrow(-k, s, 70 * s + 8, 'hi', 'mg sinθ') + T(x0 + 38, y0 - 6, 'θ', 'peach');
        return [svg(360, 250, `<g transform="translate(10 15)">${pic}</g>`), `Down the slope: mg sin θ = ${(100 * s).toFixed(1)} N. Into the slope: mg cos θ = ${(100 * k).toFixed(1)} N. It slides if μs < tan θ = ${Math.tan(r).toFixed(2)}.`];
      });
    },
    projectile(el) {
      slid(el, 'Launch it (g = 10)', [['u', 'speed u (m/s)', 10, 30, 20], ['d', 'angle θ (degrees)', 10, 80, 45]], ({ u, d }) => {
        const r = d * Math.PI / 180, T0 = 2 * u * Math.sin(r) / 10, range = u * u * Math.sin(2 * r) / 10, H = (u * Math.sin(r)) ** 2 / 20, X = x => 20 + x * 3.5, Y = y => 190 - y * 3.5;
        const pts = Array.from({ length: 41 }, (_, i) => { const t = T0 * i / 40; return [X(u * Math.cos(r) * t), Y(u * Math.sin(r) * t - 5 * t * t)]; });
        const pic = frame(X, Y, ticks(0, 90, 10), ticks(0, 50, 10), 'distance (m)', 'height (m)') + P(pts, 'hi') + A(20, 190, 20 + 45 * Math.cos(r), 190 - 45 * Math.sin(r), 'green') + L(X(range / 2), 190, X(range / 2), Y(H), 'red', 1, '4 3') + C(X(range / 2), Y(H), 4, 'hi', 'hi') + C(X(range), 190, 4, 'hi', 'hi');
        return [`<svg viewBox="-6 6 348 214" width="100%" style="max-width:500px;display:block;margin:0 auto">${pic}</svg>`, `Time in the air ${T0.toFixed(2)} s. Highest point ${H.toFixed(1)} m. Range ${range.toFixed(1)} m.`];
      });
    },
    circular(el) {
      draw(el, 'Velocity points along the circle, acceleration points to the centre', svg(340, 220, C(170, 110, 80, 'sub0') + C(170, 110, 3, 'text', 'text') + L(170, 110, 250, 110, 'o1', 1, '4 3') + T(210, 124, 'r', 'o1') + C(250, 110, 9, 'mauve', 'mauve') + A(250, 101, 250, 35, 'green') + T(268, 45, 'v', 'green', 13) + A(240, 110, 188, 110, 'hi') + T(214, 100, 'a', 'hi') + C(170, 30, 9, 'mauve', 'mauve') + A(161, 30, 100, 30, 'green') + A(170, 40, 170, 90, 'red')));
    },
    banked(el) {
      draw(el, 'Flat bend: friction turns the car. Banked bend: part of N does', svg(380, 170, L(15, 120, 165, 120) + box(95, 100, 'car') + A(67, 100, 20, 100, 'hi') + T(40, 90, 'f', 'hi') + A(95, 80, 95, 25, 'blue') + T(106, 32, 'N', 'blue') + A(95, 120, 95, 160, 'red') + T(110, 158, 'mg', 'red')
        + P([[215, 135], [365, 135], [365, 75], [215, 135]], 'sub0', 1.5) + `<g transform="rotate(-22 290 86)">${box(290, 86, 'car')}</g>` + A(282, 68, 258, 10, 'hi') + T(250, 18, 'N', 'hi') + A(292, 106, 292, 165, 'red') + T(308, 162, 'mg', 'red') + T(240, 130, 'θ', 'peach')));
    },
    seesaw(el) {
      slid(el, 'Balance the beam', [['a', 'left force (N)', 10, 100, 60], ['x', 'left distance (m)', 1, 4, 2], ['b', 'right force (N)', 10, 100, 40], ['y', 'right distance (m)', 1, 4, 3]], ({ a, x, b, y }) => {
        const l = a * x, r = b * y, tilt = Math.max(-12, Math.min(12, (r - l) / 10));
        const w = (px, f, col) => A(px, 80, px, 80 + 18 + f * .5, col) + T(px, 72, `${f} N`, col);
        const pic = `<polygon points="180,92 165,125 195,125" fill="${c('s1')}"/><g transform="rotate(${tilt} 180 88)">${R(20, 84, 320, 8, 'text', 's0')}${w(180 - x * 38, a, 'blue')}${w(180 + y * 38, b, 'green')}</g>` + L(60, 125, 300, 125);
        return [svg(360, 165, pic), `Anticlockwise ${l} N·m, clockwise ${r} N·m. ` + (l === r ? 'Balanced!' : l > r ? 'The left side goes down.' : 'The right side goes down.')];
      });
    },
    lami(el) {
      draw(el, 'Three forces in balance at one point', svg(340, 220, A(170, 110, 170, 205, 'red') + T(190, 200, 'F₃', 'red', 12) + A(170, 110, 80, 45, 'blue') + T(68, 40, 'F₁', 'blue', 12) + A(170, 110, 275, 55, 'green') + T(290, 50, 'F₂', 'green', 12) + C(170, 110, 4, 'text', 'text')
        + `<path d="M149 95 A26 26 0 0 1 193 98" fill="none" stroke="${c('hi')}"/>` + T(172, 72, 'γ', 'hi', 13) + `<path d="M193 98 A26 26 0 0 1 170 136" fill="none" stroke="${c('hi')}"/>` + T(210, 135, 'α', 'hi', 13) + `<path d="M170 136 A26 26 0 0 1 149 95" fill="none" stroke="${c('hi')}"/>` + T(130, 135, 'β', 'hi', 13)));
    },
    pendulum(el) {
      slid(el, 'Energy swaps between height and speed', [['p', 'position (0 = lowest, 100 = top)', 0, 100, 100]], ({ p }) => {
        const ang = p / 100 * 55 * Math.PI / 180, bx = 180 - 100 * Math.sin(ang), by = 16 + 100 * Math.cos(ang);
        const frac = (1 - Math.cos(ang)) / (1 - Math.cos(55 * Math.PI / 180)), pe = Math.round(frac * 100), ke = 100 - pe, cut = 30 + pe * 3;
        // one bar that never changes length: only the line between PE and KE moves
        const bar = `<defs><clipPath id="pdc"><rect x="30" y="140" width="300" height="22" rx="11"/></clipPath></defs><g clip-path="url(#pdc)"><rect x="30" y="140" width="${pe * 3}" height="22" fill="${c('s1')}"/><rect x="${cut}" y="140" width="${ke * 3}" height="22" fill="${c('hi')}"/></g>`;
        const pic = L(140, 16, 220, 16) + L(180, 16, 180, 116, 's1', 1, '4 3') + L(60, 116, 300, 116, 'o1', 1, '4 3') + L(180, 16, bx, by) + C(bx, by, 11, 'text', 'text')
          + (pe ? L(bx, by, bx, 116, 'sub0', 1.5, '3 3') + T(bx - 8, (by + 116) / 2 + 3, 'h', 'sub0', 12, 'end') : '')
          + bar + T(30, 180, `PE ${pe} J`, 'text', 13, 'start') + T(330, 180, `KE ${ke} J`, 'hi', 13, 'end') + T(180, 180, 'total 100 J', 'o1', 12);
        return [svg(360, 190, pic), pe === 100 ? 'At the top: all the energy is stored in height.' : pe === 0 ? 'At the bottom: all of it has turned into speed.' : `PE ${pe} J + KE ${ke} J = 100 J (no air resistance).`];
      });
    },
    collision(el) {
      const ball = (x, n, col) => C(x, 50, n, col, col);
      const mk = (after, say) => () => [svg(380, 200, T(10, 18, 'before', 'o1', 11, 'start') + ball(80, 20, 'hi') + A(104, 50, 160, 50, 'hi') + T(80, 90, '2 kg, 6 m/s') + ball(250, 20, 'green') + T(250, 90, '2 kg, at rest') + L(10, 105, 370, 105, 's1', 1) + `<g transform="translate(0 100)">${T(10, 18, 'after', 'o1', 11, 'start')}${after()}</g>`), say];
      tabbed(el, 'The same crash, two endings', {
        elastic: mk(() => ball(160, 20, 'blue') + T(160, 90, 'stops') + ball(270, 20, 'hi') + A(294, 50, 350, 50, 'hi') + T(270, 90, '6 m/s'), 'Elastic: momentum 12 before and after. Kinetic energy 36 J before and after.'),
        'stick together': mk(() => ball(190, 20, 'blue') + ball(228, 20, 'green') + A(252, 50, 300, 50, 'hi') + T(209, 90, '4 kg, 3 m/s'), 'Perfectly inelastic: momentum is still 12, but kinetic energy drops from 36 J to 18 J.'),
      });
    },
    // ---- M.5: exponential and logarithm
    expgraph(el) {
      slid(el, 'Slide the base a in y = aˣ', [['b', 'base a × 10', 2, 30, 20]], ({ b }) => {
        const a = b / 10, g = plane(180, 190, 30, -5.2, 5.2, -.5, 5.6);
        const pic = clip('exc', 18, 8, 326, 200, g.curve(x => a ** x, -5.2, 5.2, 'hi')) ;
        return [svg(360, 210, g.axes + pic + g.dot(0, 1, '(0, 1)', 'text')), `a = ${a}: ` + (a > 1 ? 'growth, the curve climbs.' : a < 1 ? 'decay, the curve falls.' : 'just the flat line y = 1, not an exponential function.')];
      });
    },
    halflife(el) {
      slid(el, 'Half-life: every step keeps one half', [['n', 'half-lives passed', 0, 6, 2]], ({ n }) => {
        const X = x => 40 + x * 46, Y = y => 170 - y * 1.5, left = 100 / 2 ** n;
        const pic = frame(X, Y, ticks(0, 6, 1), ticks(0, 100, 25), 'half-lives', 'left (%)') + curveXY(X, Y, x => 100 / 2 ** x, 0, 6, 'sub0') + L(X(n), Y(0), X(n), Y(left), 'hi', 2, '4 3') + C(X(n), Y(left), 4, 'hi', 'hi');
        return [svg(340, 180, pic), `After ${n} half-lives ${+left.toFixed(2)}% is left.`];
      });
    },
    loggraph(el) {
      const g = plane(180, 120, 24, -6.5, 6.5, -4.4, 4.5);
      draw(el, 'y = 2ˣ and y = log₂ x mirror each other in y = x', svg(360, 230, g.axes + clip('lgc', 20, 8, 320, 220, g.curve(x => x, -4.4, 4.4, 'o1', '5 4') + g.curve(x => 2 ** x, -6.5, 2.2, 'text') + g.curve(x => Math.log2(x), .05, 6.5, 'hi')) + g.dot(0, 1, '(0, 1)', 'text', -6, -6) + g.dot(1, 0, '(1, 0)', 'hi', 4, 15)));
    },
    // ---- M.5: matrices
    matmul(el) {
      const A2 = [[1, 2], [3, 4]], B2 = [[5, 6], [7, 8]];
      const grid = (x, y, m, on) => m.map((row, i) => row.map((v, j) => R(x + j * 34, y + i * 30, 32, 28, on(i, j) ? 'hi' : 's1') + T(x + j * 34 + 16, y + i * 30 + 19, v, on(i, j) ? 'hi' : 'text', 14)).join('')).join('');
      const mk = (r, k) => () => {
        const v = A2[r][0] * B2[0][k] + A2[r][1] * B2[1][k];
        const done = [0, 1].map(i => [0, 1].map(j => i === r && j === k ? v : '·'));
        return [svg(380, 90, grid(20, 14, A2, i => i === r) + T(108, 50, '×', 'text', 18) + grid(130, 14, B2, (i, j) => j === k) + T(222, 50, '=', 'text', 18) + grid(250, 14, done, (i, j) => i === r && j === k)), `${A2[r][0]} × ${B2[0][k]} + ${A2[r][1]} × ${B2[1][k]} = ${v}`];
      };
      tabbed(el, 'Pick an entry of the answer: one row meets one column', { 'row 1, col 1': mk(0, 0), 'row 1, col 2': mk(0, 1), 'row 2, col 1': mk(1, 0), 'row 2, col 2': mk(1, 1) });
    },
    detarea(el) {
      slid(el, 'The columns (a, c) and (b, d) span a parallelogram', [['a', 'a', -3, 4, 3], ['k', 'c', -2, 3, 1], ['b', 'b', -3, 4, 1], ['d', 'd', -2, 3, 2]], ({ a, k, b, d }) => {
        const g = plane(180, 120, 24, -7.2, 7.2, -4.4, 4.5), det = a * d - b * k;
        const poly = `<polygon points="${[[0, 0], [a, k], [a + b, k + d], [b, d]].map(([x, y]) => `${g.X(x)},${g.Y(y)}`).join(' ')}" fill="${c('hi')}" fill-opacity=".16" stroke="${c('sub0')}"/>`;
        const arrow = (x, y, col) => (x || y) ? A(g.X(0), g.Y(0), g.X(x), g.Y(y), col, 2.5) : '';
        return [svg(360, 230, g.axes + clip('dtc', 6, 6, 348, 224, poly + arrow(a, k, 'text') + arrow(b, d, 'hi'))), `det = ${a} × ${d} − ${b} × ${k} = ${det}. ` + (det > 0 ? 'Area equals det.' : det < 0 ? 'Area equals the size of det, and the shape is flipped.' : 'Flat: no area, no inverse.')];
      });
    },
    linesys(el) {
      const mk = (f1, f2, dot, say) => () => {
        const g = plane(180, 120, 24, -6.5, 6.5, -4.4, 4.5);
        return [svg(360, 230, g.axes + clip('lsc', 20, 8, 320, 220, g.curve(f1, -6.5, 6.5, 'text') + g.curve(f2, -6.5, 6.5, 'hi', dot === 'same' ? '7 6' : '')) + (Array.isArray(dot) ? g.dot(...dot, `(${dot[0]}, ${dot[1]})`, 'hi', 8, 4) : '')), say];
      };
      tabbed(el, 'Two equations, two lines', {
        'one solution': mk(x => -x + 3, x => x - 1, [2, 1], 'The lines cross once. det A is not 0.'),
        'no solution': mk(x => -x + 3, x => -x - 1, null, 'Parallel lines never meet. det A = 0.'),
        'infinitely many': mk(x => -x + 2, x => -x + 2, 'same', 'The same line twice. Every point on it works.'),
      });
    },
    // pick any entry of a 3 x 3 and see its minor, sign and cofactor
    cofactorpick(el) {
      const M = [[1, 2, 3], [0, 1, 4], [5, 6, 0]];
      const mk = (r, k) => () => {
        const rest = M.filter((_, i) => i !== r).map(row => row.filter((_, j) => j !== k));
        const minor = rest[0][0] * rest[1][1] - rest[0][1] * rest[1][0], sign = (r + k) % 2 ? -1 : 1;
        const cell = (x, y, v, col, fill) => R(x, y, 34, 30, col, fill) + T(x + 17, y + 20, v, col === 'hi' ? 'hi' : 'text', 14);
        const big = M.map((row, i) => row.map((v, j) => cell(20 + j * 38, 14 + i * 34, v, i === r && j === k ? 'hi' : 's1', i === r || j === k ? 's0' : 'base')).join('')).join('');
        const cut = L(14, 29 + r * 34, 138, 29 + r * 34, 'o1', 1.5) + L(37 + k * 38, 8, 37 + k * 38, 118, 'o1', 1.5);
        const small = rest.map((row, i) => row.map((v, j) => cell(222 + j * 38, 31 + i * 34, v, 'text', 'base')).join('')).join('');
        return [svg(340, 126, big + cut + A(154, 63, 206, 63, 'o1', 1.5) + small), `Minor = ${minor}. Sign = ${sign > 0 ? '+' : '−'}. Cofactor = ${sign * minor || 0}.`];
      };
      const items = {};
      [0, 1, 2].forEach(r => [0, 1, 2].forEach(k => { items[`C${r + 1}${k + 1}`] = mk(r, k); }));
      tabbed(el, 'Tap a position: cross out its row and column', items);
    },
    // one 3 x 3 system reduced one move at a time
    rowsteps(el) {
      const stages = [
        ['Start', [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]], [], 'The augmented matrix of the system.'],
        ['1', [[1, 1, 1, 6], [0, -3, -1, -9], [0, 1, -2, -4]], [1, 2], 'R2 − 2R1 and R3 − R1 clear column 1.'],
        ['2', [[1, 1, 1, 6], [0, 1, -2, -4], [0, -3, -1, -9]], [1, 2], 'Swap R2 and R3 to get a 1 as the pivot.'],
        ['3', [[1, 0, 3, 10], [0, 1, -2, -4], [0, 0, -7, -21]], [0, 2], 'R1 − R2 and R3 + 3R2 clear column 2.'],
        ['4', [[1, 0, 3, 10], [0, 1, -2, -4], [0, 0, 1, 3]], [2], 'Divide R3 by −7.'],
        ['5', [[1, 0, 0, 1], [0, 1, 0, 2], [0, 0, 1, 3]], [0, 1], 'R1 − 3R3 and R2 + 2R3. Read x = 1, y = 2, z = 3.'],
      ];
      const ops = { 1: ['', 'R2 − 2R1', 'R3 − R1'], 2: ['', 'R2 ↔ R3', 'R2 ↔ R3'], 3: ['R1 − R2', '', 'R3 + 3R2'], 4: ['', '', '(−1/7) R3'], 5: ['R1 − 3R3', 'R2 + 2R3', ''] };
      const items = {};
      stages.forEach(([name, M, changed, say]) => {
        items[name] = () => [svg(390, 120, M.map((row, i) => row.map((v, j) => R(40 + j * 54 + (j === 3 ? 18 : 0), 10 + i * 34, 48, 30, changed.includes(i) ? 'hi' : 's1') + T(64 + j * 54 + (j === 3 ? 18 : 0), 30 + i * 34, v, changed.includes(i) ? 'hi' : 'text', 14)).join('') + T(328, 30 + i * 34, (ops[name] || [])[i] || '', 'hi', 13)).join('') + L(208, 8, 208, 114, 'text', 1.5)), say];
      });
      tabbed(el, 'Press the steps in order. Changed rows are marked', items);
    },
    // ---- M.5: vectors
    vecadd(el) {
      slid(el, 'Head to tail: walk u, then walk v', [['a', 'u right', -4, 4, 4], ['b', 'u up', -2, 2, 1], ['x', 'v right', -3, 3, 1], ['y', 'v up', -2, 2, 2]], ({ a, b, x, y }) => {
        const g = plane(180, 120, 24, -7.2, 7.2, -4.4, 4.5), sx = a + x, sy = b + y;
        const arrow = (x1, y1, x2, y2, col, label) => (x1 !== x2 || y1 !== y2) ? A(g.X(x1), g.Y(y1), g.X(x2), g.Y(y2), col, 2.5) + T(g.X((x1 + x2) / 2), g.Y((y1 + y2) / 2) - 6, label, col, 13) : '';
        return [svg(360, 230, g.axes + arrow(0, 0, a, b, 'text', 'u') + arrow(a, b, sx, sy, 'text', 'v') + arrow(0, 0, sx, sy, 'hi', 'u + v')), `u + v = (${sx}, ${sy}), size ${+Math.hypot(sx, sy).toFixed(2)}.`];
      });
    },
    // a vector in space: floor walk x and y, then climb z; the view can be turned
    vec3d(el) {
      slid(el, 'Walk x, walk y, then climb z', [['x', 'x', -5, 5, 3], ['y', 'y', -5, 5, 4], ['z', 'z', 0, 6, 5], ['t', 'turn view', 0, 90, 30]], ({ x, y, z, t }) => {
        const a = t * Math.PI / 180, s = 18;
        const q = (px, py, pz) => [180 + (px * Math.cos(a) - py * Math.sin(a)) * s, 180 + (px * Math.sin(a) + py * Math.cos(a)) * s * .5 - pz * s];
        const ln = (p, r, col, w, dash) => L(...q(...p), ...q(...r), col, w, dash);
        const grid = [-4, -2, 0, 2, 4].map(k => ln([k, -5, 0], [k, 5, 0], 's0', 1) + ln([-5, k, 0], [5, k, 0], 's0', 1)).join('');
        const axis = (end, name) => A(...q(0, 0, 0), ...q(...end), 'o1', 1.2) + T(q(...end)[0], q(...end)[1] - 6, name, 'sub0', 13);
        const walk = ln([0, 0, 0], [x, 0, 0], 'text', 2) + ln([x, 0, 0], [x, y, 0], 'text', 2) + ln([x, y, 0], [x, y, z], 'text', 2) + ln([0, 0, 0], [x, y, 0], 'sub0', 1.5, '5 4');
        const tip = x || y || z ? A(...q(0, 0, 0), ...q(x, y, z), 'hi', 2.8) + T(q(x, y, z)[0] + 6, q(x, y, z)[1] - 6, 'v', 'hi', 15) : '';
        return [svg(360, 270, grid + axis([6, 0, 0], 'x') + axis([0, 6, 0], 'y') + axis([0, 0, 7], 'z') + walk + tip),
          `v = (${x}, ${y}, ${z}). Floor diagonal ${+Math.hypot(x, y).toFixed(2)}. Size ${+Math.hypot(x, y, z).toFixed(2)}.`];
      });
    },
    // one block position named two ways: z up in maths class, Y up in Minecraft
    mcaxes(el) {
      const q = (e, n, u) => [150 + e * 30 + n * 14, 190 - u * 26 - n * 11];
      const ln = (a, b, col, w, dash) => L(...q(...a), ...q(...b), col, w, dash);
      const pic = (axes, say) => () => {
        const grid = [0, 1, 2, 3, 4].map(k => ln([k, 0, 0], [k, 4, 0], 's0', 1) + ln([0, k, 0], [4, k, 0], 's0', 1)).join('');
        const ax = axes.map(([end, name]) => A(...q(0, 0, 0), ...q(...end), 'o1', 1.4) + T(q(...end)[0], q(...end)[1] - 7, name, 'sub0', 13)).join('');
        const walk = ln([0, 0, 0], [3, 0, 0], 'text', 2) + ln([3, 0, 0], [3, 4, 0], 'text', 2) + ln([3, 4, 0], [3, 4, 5], 'text', 2);
        return [svg(360, 240, grid + ax + walk + A(...q(0, 0, 0), ...q(3, 4, 5), 'hi', 2.8)), say];
      };
      tabbed(el, '3 east, 4 north, 5 up', {
        'Maths': pic([[[5, 0, 0], 'x east'], [[0, 5, 0], 'y north'], [[0, 0, 6], 'z up']], 'Maths writes (3, 4, 5): the third number is height.'),
        'Minecraft': pic([[[5, 0, 0], 'X east'], [[0, -2, 0], 'Z south'], [[0, 0, 6], 'Y up']], 'Minecraft writes (3, 5, −4): the second number is height, and north is −Z.'),
      });
    },
    dotproj(el) {
      slid(el, 'Turn u and watch its shadow on v (u = 4, v = 5)', [['d', 'angle between (degrees)', 0, 180, 50]], ({ d }) => {
        const r = d * Math.PI / 180, k = 34, ox = 180, oy = 150, px = ox + 4 * k * Math.cos(r), py = oy - 4 * k * Math.sin(r);
        const pic = L(20, oy, 350, oy, 's1', 1) + A(ox, oy, ox + 5 * k, oy, 'text', 2.5) + T(ox + 5 * k - 4, oy + 18, 'v', 'text', 14) + A(ox, oy, px, py, 'text', 2.5) + T(px, py - 8, 'u', 'text', 14) + L(px, py, px, oy, 'o1', 1.5, '4 3') + L(ox, oy + 5, px, oy + 5, 'hi', 5);
        const dot = 20 * Math.cos(r), z = Math.abs(dot) < 1e-9 ? 0 : +dot.toFixed(2);
        return [svg(370, 180, pic), `u · v = 4 × 5 × cos ${d}° = ${z}. ` + (z > 0 ? 'Positive: they lean the same way.' : z < 0 ? 'Negative: they lean apart.' : 'Zero: perpendicular.')];
      });
    },
    crossarea(el) {
      slid(el, 'Size of u × v is this area (u = 5, v = 3)', [['d', 'angle between (degrees)', 0, 180, 60]], ({ d }) => {
        const r = d * Math.PI / 180, k = 30, ox = 110, oy = 120, vx = 3 * k * Math.cos(r), vy = -3 * k * Math.sin(r), ux = 5 * k;
        const poly = `<polygon points="${ox},${oy} ${ox + ux},${oy} ${ox + ux + vx},${oy + vy} ${ox + vx},${oy + vy}" fill="${c('hi')}" fill-opacity=".18" stroke="${c('sub0')}"/>`;
        const pic = poly + A(ox, oy, ox + ux, oy, 'text', 2.5) + T(ox + ux / 2, oy + 18, 'u', 'text', 14) + A(ox, oy, ox + vx, oy + vy, 'text', 2.5) + T(ox + vx - 10, oy + vy - 4, 'v', 'text', 14);
        return [svg(370, 150, pic), `Area = 5 × 3 × sin ${d}° = ${+(15 * Math.sin(r)).toFixed(2)}.`];
      });
    },
    // ---- M.5: oscillation
    shmshadow(el) {
      slid(el, 'A peg on a wheel and its shadow', [['d', 'phase (degrees)', 0, 360, 40]], ({ d }) => {
        const r = d * Math.PI / 180, cx = 75, cy = 100, k = 55, y = cy - k * Math.sin(r), X = x => 170 + x * .5, Y = v => cy - v * k;
        const wave = frame(X, Y, ticks(0, 360, 90), [-1, 0, 1], 'phase (degrees)', 'x / A') + curveXY(X, Y, x => Math.sin(x * Math.PI / 180), 0, 360, 'sub0');
        const pic = C(cx, cy, k, 'sub0') + L(cx, cy, cx + k * Math.cos(r), y, 'text', 2) + L(cx + k * Math.cos(r), y, X(d), y, 'o1', 1, '4 3') + C(cx + k * Math.cos(r), y, 6, 'text', 'text') + wave + C(X(d), y, 5, 'hi', 'hi');
        return [svg(360, 190, pic), `x = A sin ${d}° = ${+Math.sin(r).toFixed(2)} A.`];
      });
    },
    shmgraphs(el) {
      const mk = (f, label, say) => () => {
        const X = x => 40 + x * 36, Y = v => 90 - v * 60;
        return [svg(340, 170, frame(X, Y, ticks(0, 8, 1), [-1, 0, 1], 'time (eighths of T)', label) + curveXY(X, Y, t => Math.sin(t * Math.PI / 4), 0, 8, 'o1', '4 3') + curveXY(X, Y, f, 0, 8, 'hi')), say];
      };
      tabbed(el, 'The dashed curve is x. Compare each one with it', {
        'x': mk(t => Math.sin(t * Math.PI / 4), 'x / A', 'Displacement starts at the middle.'),
        'v': mk(t => Math.cos(t * Math.PI / 4), 'v / ωA', 'Velocity is largest where x = 0, and 0 at the ends.'),
        'a': mk(t => -Math.sin(t * Math.PI / 4), 'a / ω²A', 'Acceleration is x upside down.'),
      });
    },
    periodlab(el) {
      slid(el, 'Spring period against mass', [['m', 'mass × 10 (kg)', 1, 20, 5], ['k', 'k (N/m)', 10, 100, 40]], ({ m, k }) => {
        const mass = m / 10, X = x => 40 + x * 140, Y = v => 170 - v * 150, T0 = x => 2 * Math.PI * Math.sqrt(x / k), t = T0(mass);
        const pic = frame(X, Y, [0, .5, 1, 1.5, 2], [0, .25, .5, .75, 1], 'mass (kg)', 'period (s)') + clip('pdl', 40, 18, 282, 154, curveXY(X, Y, T0, 0, 2, 'sub0') + C(X(mass), Y(t), 5, 'hi', 'hi'));
        return [svg(340, 180, pic), `T = 2π √(${mass} / ${k}) = ${t.toFixed(2)} s.`];
      });
    },
    resonance(el) {
      slid(el, 'Push at different rates (natural frequency 5 Hz)', [['f', 'driving frequency (Hz)', 1, 10, 3], ['b', 'damping', 1, 6, 2]], ({ f, b }) => {
        const amp = x => 1 / Math.hypot(1 - (x / 5) ** 2, b / 10 * x / 5), X = x => 40 + x * 28, Y = v => 170 - v * 15;
        const pic = frame(X, Y, ticks(0, 10, 1), ticks(0, 10, 2), 'driving frequency (Hz)', 'amplitude') + curveXY(X, Y, amp, 0, 10, 'sub0') + L(X(f), Y(0), X(f), Y(amp(f)), 'hi', 2, '4 3') + C(X(f), Y(amp(f)), 5, 'hi', 'hi');
        return [svg(340, 180, pic), f === 5 ? 'Resonance: you push at the natural frequency.' : 'Away from the natural frequency the swing stays small.'];
      });
    },
    // ---- M.5: waves
    wavelab(el) {
      slid(el, 'Change amplitude and wavelength', [['a', 'amplitude (cm)', 1, 4, 3], ['w', 'wavelength (cm)', 2, 8, 4]], ({ a, w }) => {
        const X = x => 40 + x * 24, Y = v => 100 - v * 18, q = w / 4;
        const pic = frame(X, Y, ticks(0, 12, 2), ticks(-4, 4, 2), 'position (cm)', 'height (cm)') + curveXY(X, Y, x => a * Math.sin(2 * Math.PI * x / w), 0, 12, 'text') + L(X(q), Y(0), X(q), Y(a), 'hi', 2) + T(X(q) + 8, Y(a / 2) + 4, 'A', 'hi', 13) + L(X(q), Y(a) - 6, X(q + w), Y(a) - 6, 'hi', 2) + T(X(q + w / 2), Y(a) - 11, 'λ', 'hi', 13);
        return [svg(340, 190, pic), `At 5 Hz this wave travels v = fλ = ${5 * w} cm/s.`];
      });
    },
    superpose(el) {
      slid(el, 'Add two equal waves', [['p', 'phase difference (degrees)', 0, 360, 90]], ({ p }) => {
        const r = p * Math.PI / 180, X = x => 40 + x * .4, Y = v => 100 - v * 38;
        const w = s => x => Math.sin(x * Math.PI / 180 + s), size = Math.abs(2 * Math.cos(r / 2));
        const pic = frame(X, Y, ticks(0, 720, 180), [-2, -1, 0, 1, 2], 'angle (degrees)', 'height') + curveXY(X, Y, w(0), 0, 720, 'o1', '4 3') + curveXY(X, Y, w(r), 0, 720, 'sub0', '2 3') + curveXY(X, Y, x => w(0)(x) + w(r)(x), 0, 720, 'hi');
        return [svg(340, 190, pic), `The sum has amplitude ${size.toFixed(2)} times one wave. ` + (p === 0 || p === 360 ? 'Fully constructive.' : p === 180 ? 'Fully destructive.' : 'Partly adding.')];
      });
    },
    standing(el) {
      slid(el, 'Harmonics on a string fixed at both ends', [['n', 'harmonic n', 1, 5, 2]], ({ n }) => {
        const X = x => 30 + x * 300, Y = v => 70 - v * 40, f = x => Math.sin(n * Math.PI * x);
        const pic = L(30, 20, 30, 120, 'text', 3) + L(330, 20, 330, 120, 'text', 3) + curveXY(X, Y, f, 0, 1, 'text') + curveXY(X, Y, x => -f(x), 0, 1, 'o1', '4 3') + Array.from({ length: n + 1 }, (_, i) => C(X(i / n), 70, 4.5, 'hi', 'hi')).join('') + T(180, 134, 'dots are nodes', 'o1', 12);
        return [svg(360, 140, pic), `n = ${n}: ${n} loops, ${n + 1} nodes, λ = 2L/${n}, f = ${n} f₁.`];
      });
    },
    // ---- M.5: light
    doubleslit(el) {
      slid(el, 'Double slit: stripe spacing', [['w', 'wavelength (nm)', 400, 700, 550], ['d', 'slit gap × 10 (mm)', 2, 10, 4]], ({ w, d }) => {
        const gap = d / 10, dx = w * 1e-9 * 2 / (gap * 1e-3) * 1000, X = x => 180 + x * 8, Y = v => 130 - v * 100;
        const I = x => Math.cos(Math.PI * x / dx) ** 2;
        const pic = frame(X, Y, ticks(-20, 20, 5), [0, .5, 1], 'position on screen (mm)', 'brightness') + curveXY(X, Y, I, -20, 20, 'sub0', '', 400) + L(X(0), 156, X(dx), 156, 'hi', 3) + T(X(dx / 2), 172, 'Δx', 'hi', 13);
        return [svg(360, 180, pic), `Screen 2 m away: Δx = λL/d = ${dx.toFixed(2)} mm.`];
      });
    },
    snell(el) {
      slid(el, 'Light going from glass (n = 1.5) into air', [['d', 'angle in glass (degrees)', 0, 80, 30]], ({ d }) => {
        const r = d * Math.PI / 180, s = 1.5 * Math.sin(r), ox = 180, oy = 100, k = 90;
        const out = s <= 1 ? A(ox, oy, ox + k * s, oy - k * Math.sqrt(1 - s * s), 'hi', 2.5) : A(ox, oy, ox + k * Math.sin(r), oy + k * Math.cos(r), 'hi', 2.5);
        const pic = `<rect x="30" y="100" width="300" height="95" fill="${c('s0')}"/>` + L(30, 100, 330, 100, 'text') + L(180, 10, 180, 195, 'o1', 1, '4 3') + A(ox - k * Math.sin(r), oy + k * Math.cos(r), ox, oy, 'text', 2) + out + T(52, 90, 'air', 'o1', 12) + T(52, 118, 'glass', 'o1', 12);
        return [svg(360, 200, pic), s <= 1 ? `Angle in air = ${(Math.asin(s) * 180 / Math.PI).toFixed(1)}°.` : 'Past the critical angle (about 41.8°): total internal reflection.'];
      });
    },
    // one ray diagram for every lens and mirror
    lensconvex: el => optics(el, 'Convex lens, f = 10 cm', 'lens', 10),
    lensconcave: el => optics(el, 'Concave lens, f = −10 cm', 'lens', -10),
    mirrorconcave: el => optics(el, 'Concave mirror, f = 10 cm, C = 20 cm', 'mirror', 10),
    mirrorconvex: el => optics(el, 'Convex mirror, f = −10 cm, C = −20 cm', 'mirror', -10),
    mirrorplane: el => optics(el, 'Plane mirror', 'mirror', Infinity),
    // ---- M.5 chemistry
    // the mole in the middle: change the amount of CO2 and watch grams, molecules and litres move together
    molemap(el) {
      slid(el, 'The mole map, using CO2 (molar mass 44 g/mol)', [['a', 'tenths of a mole', 1, 40, 10]], ({ a }) => {
        const n = a / 10;
        const box = (x, y, top, val, col) => R(x, y, 110, 46, col, 'base') + T(x + 55, y + 18, top, 'sub0', 12) + T(x + 55, y + 36, val, col === 'hi' ? 'hi' : 'text', 14);
        const pic = box(125, 80, 'mole', `${n} mol`, 'hi') + box(6, 80, 'grams', `${+(n * 44).toFixed(1)} g`, 'text')
          + box(244, 80, 'litres at STP', `${+(n * 22.4).toFixed(2)} L`, 'text') + box(125, 6, 'molecules', `${+(n * 6.02).toFixed(2)} × 10²³`, 'text')
          + L(116, 103, 125, 103, 'o1', 1.5) + L(235, 103, 244, 103, 'o1', 1.5) + L(180, 52, 180, 80, 'o1', 1.5)
          + T(61, 146, '× 44 g/mol', 'o1', 12) + T(299, 146, '× 22.4 L/mol', 'o1', 12) + T(238, 66, '× 6.02 × 10²³', 'o1', 12);
        return [svg(360, 160, pic), `${n} mol of CO2 is ${+(n * 44).toFixed(1)} g and fills ${+(n * 22.4).toFixed(2)} L at STP.`];
      });
    },
    // add water: the dots (solute) stay, only the volume grows
    dilution(el) {
      slid(el, 'Add water to 50 mL of 2 M solution', [['w', 'water added (mL)', 0, 200, 50]], ({ w }) => {
        const v = 50 + w, m = 100 / v, level = v / 250 * 150;
        const dots = Array.from({ length: 20 }, (_, i) => C(132 + (i * 37 % 97), 170 - 6 - ((i * 53 % 100) / 100) * (level - 12), 3.5, 'text', 'text')).join('');
        const pic = R(122, 170 - level, 116, level, 'hi', 'base') + P([[122, 12], [122, 170], [238, 170], [238, 12]], 'text', 2) + dots
          + T(250, 174 - level, `${v} mL`, 'hi', 14, 'start') + T(110, 100, '20 dots', 'sub0', 12, 'end');
        return [svg(360, 182, pic), `Volume ${v} mL, concentration ${+m.toFixed(2)} M. Solute stays at 0.1 mol.`];
      });
    },
    // one periodic table box: slide the atomic number and read the particles off it
    ptile(el) {
      const E = 'H 1.008,He 4.003,Li 6.94,Be 9.012,B 10.81,C 12.01,N 14.01,O 16.00,F 19.00,Ne 20.18,Na 22.99,Mg 24.31,Al 26.98,Si 28.09,P 30.97,S 32.06,Cl 35.45,Ar 39.95,K 39.10,Ca 40.08'.split(',').map(s => s.split(' '));
      slid(el, 'Read one box of the periodic table', [['z', 'atomic number', 1, 20, 17]], ({ z }) => {
        const [sym, m] = E[z - 1], n = Math.round(m) - z;
        const pic = R(125, 6, 110, 128, 'text', 'base') + T(180, 32, z, 'o1', 18) + T(180, 84, sym, 'text', 46) + T(180, 120, m, 'hi', 18)
          + L(60, 28, 118, 28, 'o1', 1) + T(55, 32, 'Z', 'o1', 14, 'end') + L(242, 115, 300, 115, 'hi', 1) + T(305, 119, 'mass', 'hi', 14, 'start');
        return [svg(360, 142, pic), `${sym}: ${z} protons, ${z} electrons, ${n} neutrons, 1 mol = ${m} g.`];
      });
    },
    // ---- M.5: sound
    soundfall(el) {
      slid(el, 'Walk away from a 100 dB speaker at 1 m', [['r', 'distance (m)', 1, 20, 4]], ({ r }) => {
        const X = x => 40 + x * 14, Y = v => 170 - (v - 60) * 3.5, dB = x => 100 - 20 * Math.log10(x);
        const pic = frame(X, Y, [1, 5, 10, 15, 20], ticks(60, 100, 10), 'distance (m)', 'level (dB)', [0, 20, 60, 102]) + curveXY(X, Y, dB, 1, 20, 'sub0') + L(X(r), Y(60), X(r), Y(dB(r)), 'hi', 2, '4 3') + C(X(r), Y(dB(r)), 5, 'hi', 'hi');
        return [svg(340, 180, pic), `Intensity is 1/${r * r} of its value at 1 m. Level ${dB(r).toFixed(1)} dB.`];
      });
    },
    beats(el) {
      slid(el, 'Two close notes: 20 Hz and a neighbour', [['d', 'difference (Hz)', 0, 5, 2]], ({ d }) => {
        const X = x => 40 + x * 280, Y = v => 90 - v * 32;
        const sum = t => Math.sin(2 * Math.PI * 20 * t) + Math.sin(2 * Math.PI * (20 + d) * t), env = t => 2 * Math.abs(Math.cos(Math.PI * d * t));
        const pic = frame(X, Y, [0, .25, .5, .75, 1], [-2, -1, 0, 1, 2], 'time (s)', 'sum') + curveXY(X, Y, sum, 0, 1, 'text', '', 500) + curveXY(X, Y, env, 0, 1, 'hi') + curveXY(X, Y, t => -env(t), 0, 1, 'hi');
        return [svg(340, 170, pic), d ? `${d} swells each second: beat frequency ${d} Hz.` : 'No difference: a steady note.'];
      });
    },
    doppler(el) {
      slid(el, 'A moving source (wave speed 340 m/s, 600 Hz)', [['v', 'source speed (m/s)', 0, 300, 100]], ({ v }) => {
        const m = v / 340, ox = 190, oy = 100;
        const rings = [1, 2, 3, 4].map(n => C(ox - m * n * 20, oy, n * 20, 'sub0')).join('');
        const pic = rings + C(ox, oy, 6, 'hi', 'hi') + (v ? A(ox + 8, oy, ox + 52, oy, 'hi') : '') + T(335, 188, 'ahead', 'o1', 12) + T(35, 188, 'behind', 'o1', 12);
        return [svg(370, 195, pic), `Ahead: ${Math.round(600 * 340 / (340 - v))} Hz. Behind: ${Math.round(600 * 340 / (340 + v))} Hz.`];
      });
    },
    // ---- M.5: solids and fluids
    stressstrain(el) {
      const X = x => 40 + x * 28, Y = v => 180 - v * 30;
      const pts = [[0, 0], [2, 3], [2.4, 3.5], [3, 3.8], [4, 3.75], [6, 4.6], [7.5, 5], [9, 4.6], [10, 4]].map(([x, y]) => [X(x), Y(y)]);
      const mark = (x, y, label, dx, dy) => C(X(x), Y(y), 4, 'hi', 'hi') + T(X(x) + dx, Y(y) + dy, label, 'hi', 11);
      draw(el, 'Stress against strain for a ductile metal', svg(340, 190, frame(X, Y, ticks(0, 10, 2), ticks(0, 5, 1), 'strain', 'stress') + P(pts, 'text', 2.5) + mark(2, 3, 'limit', 20, 10) + mark(3, 3.8, 'yield', 0, -9) + mark(7.5, 5, 'ultimate', 0, -9) + mark(10, 4, 'break', -4, 18)));
    },
    depth(el) {
      slid(el, 'Pressure under water (g = 10)', [['h', 'depth (m)', 0, 30, 10]], ({ h }) => {
        const X = x => 175 + x * 40, Y = v => 20 + v * 5, p = 1 + h / 10;
        const water = `<rect x="20" y="20" width="90" height="150" fill="${c('s0')}"/>` + L(20, 20, 110, 20, 'text') + C(65, Y(h), 7, 'hi', 'hi');
        const graph = frame(X, Y, [0, 1, 2, 3, 4], [30, 20, 10, 0], 'pressure (× 10⁵ Pa)', 'depth (m)', [0, 4, 30, 0]) + L(X(1), Y(0), X(4), Y(30), 'sub0', 2) + C(X(p), Y(h), 5, 'hi', 'hi');
        return [svg(345, 175, water + graph), `Gauge ${h * 10} kPa, absolute ${100 + h * 10} kPa.`];
      });
    },
    // ---- statistics: type numbers, see the picture and every summary
    freqdist(el) {
      el.innerHTML = `<p class="wgt">Type your data, set the class width</p><div class="wgrow"><label>Data <input type="text" data-d value="2 3 3 4 5 5 5 7 8 10 11 12 12 14" style="width:260px"></label><label>Class width <b data-v="w">4</b><input type="range" data-w min="1" max="10" value="4"></label></div><div class="nndiag acad"></div><p class="wgo"></p>`;
      const run = () => {
        const xs = el.querySelector('[data-d]').value.split(/[\s,]+/).map(Number).filter(Number.isFinite), w = +el.querySelector('[data-w]').value;
        el.querySelector('[data-v="w"]').textContent = w;
        if (!xs.length) { el.querySelector('.nndiag').innerHTML = ''; el.querySelector('.wgo').textContent = 'Type some numbers.'; return; }
        const lo = Math.floor(Math.min(...xs) / w) * w, n = Math.floor((Math.max(...xs) - lo) / w) + 1;
        const f = Array.from({ length: n }, (_, i) => xs.filter(x => x >= lo + i * w && x < lo + (i + 1) * w).length), top = Math.max(...f);
        const bw = Math.min(40, 300 / n), X = i => 40 + i * bw, Y = v => 150 - v * 110 / top;
        const bars = f.map((v, i) => `<rect x="${X(i)}" y="${Y(v)}" width="${bw}" height="${150 - Y(v)}" fill="${c('mauve')}" fill-opacity=".35" stroke="${c('mauve')}"/>` + T(X(i) + bw / 2, Y(v) - 4, v, 'text', 11) + T(X(i), 164, lo + i * w, 'o1', 10)).join('') + T(X(n), 164, lo + n * w, 'o1', 10) + L(40, 150, X(n), 150, 's1', 1);
        el.querySelector('.nndiag').innerHTML = svg(360, 175, bars);
        let cum = 0;
        el.querySelector('.wgo').innerHTML = 'Class limits · boundaries · midpoint · frequency · relative · cumulative<br>' + f.map((v, i) => { const a = lo + i * w, b = a + w - 1; return `${a}–${b} · ${a - .5}–${b + .5} · ${(a + b) / 2} · ${v} · ${(v / xs.length * 100).toFixed(1)}% · ${cum += v}`; }).join('<br>') + '<br>Grouped Q1, Q2, Q3 = L + ((kN/4 − F) / f) × I: ' + [1, 2, 3].map(k => { const t = k * xs.length / 4; let F = 0, j = 0; while (j < n - 1 && F + f[j] < t) F += f[j++]; return +(lo + j * w - .5 + (t - F) / f[j] * w).toFixed(2); }).join(', ') + `<br>Total ${xs.length}. Whole-number data: boundary = limit ∓ 0.5, width = upper boundary − lower boundary = ${w}.`;
      };
      el.addEventListener('input', run);
      run();
    },
    boxplot(el) {
      el.innerHTML = `<p class="wgt">Type your data</p><div class="wgrow"><label>Data <input type="text" data-d value="2 3 3 4 5 5 5 7 8 10" style="width:260px"></label></div><div class="nndiag acad"></div><p class="wgo"></p>`;
      const run = () => {
        const xs = el.querySelector('[data-d]').value.split(/[\s,]+/).map(Number).filter(Number.isFinite).sort((a, b) => a - b), N = xs.length;
        if (!N) { el.querySelector('.nndiag').innerHTML = ''; el.querySelector('.wgo').textContent = 'Type some numbers.'; return; }
        // position k(N+1)/4, counting from 1; a half-way position takes the point between two values
        const q = k => { const p = k * (N + 1) / 4 - 1, i = Math.max(0, Math.min(N - 1, Math.floor(p))), j = Math.min(N - 1, i + 1); return xs[i] + (xs[j] - xs[i]) * Math.max(0, p - i); };
        const [q1, q2, q3] = [1, 2, 3].map(q), mean = xs.reduce((a, b) => a + b) / N, iqr = q3 - q1;
        // fences sit 1.5 IQR beyond the box; the whisker stops at the last value inside, anything past a fence is an outlier
        const fl = q1 - 1.5 * iqr, fh = q3 + 1.5 * iqr, inside = xs.filter(x => x >= fl && x <= fh), out = xs.filter(x => x < fl || x > fh);
        const wl = inside[0], wh = inside[inside.length - 1];
        const cnt = {}; xs.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
        const mx = Math.max(...Object.values(cnt)), mode = mx === 1 ? 'none' : Object.keys(cnt).filter(k => cnt[k] === mx).join(', ');
        const lo = xs[0], hi = xs[N - 1], span = hi - lo || 1, X = v => 30 + (v - lo) / span * 300;
        const body = L(30, 100, 330, 100, 's1', 1) + xs.map(x => C(X(x), 100, 3, out.includes(x) ? 'peach' : 'o1', out.includes(x) ? 'peach' : 'o1')).join('')
          + L(X(wl), 55, X(wl), 75, 'text', 2) + L(X(wl), 65, X(q1), 65, 'text', 2) + L(X(q3), 65, X(wh), 65, 'text', 2) + L(X(wh), 55, X(wh), 75, 'text', 2)
          + [fl, fh].filter(f => f >= lo && f <= hi).map(f => L(X(f), 40, X(f), 90, 'peach', 1, '3 3')).join('')
          + `<rect x="${X(q1)}" y="45" width="${Math.max(1, X(q3) - X(q1))}" height="40" fill="${c('mauve')}" fill-opacity=".25" stroke="${c('mauve')}" stroke-width="2"/>` + L(X(q2), 45, X(q2), 85, 'peach', 3)
          + L(X(mean), 90, X(mean), 118, 'green', 2) + T(X(mean), 130, 'mean', 'green', 10)
          + [[wl, 'low'], [q1, 'Q1'], [q2, 'Q2'], [q3, 'Q3'], [wh, 'high']].map(([v, s]) => T(X(v), 30, s, 'text', 11) + T(X(v), 41, +v.toFixed(2), 'o1', 10)).join('')
          + [...new Set(out)].map(v => T(X(v), 90, '✕ ' + v, 'peach', 10)).join('');
        el.querySelector('.nndiag').innerHTML = svg(360, 140, body);
        el.querySelector('.wgo').innerHTML = `N = ${N} · mean ${+mean.toFixed(2)} · median (Q2) ${q2} · mode ${mode}<br>Q1 ${q1} · Q3 ${q3} · range ${hi - lo} · IQR ${+iqr.toFixed(2)}<br>Fences ${+fl.toFixed(2)} and ${+fh.toFixed(2)} · ${out.length ? 'outliers: ' + out.join(', ') : 'no outliers'}`;
      };
      el.addEventListener('input', run);
      run();
    },
    hydraulic(el) {
      slid(el, 'Hydraulic press: push 100 N on the small piston', [['a', 'area ratio', 1, 10, 4]], ({ a }) => {
        const big = 30 + a * 14;
        const pic = P([[40, 40], [40, 150], [320, 150], [320, 40]], 'text') + P([[80, 40], [80, 115], [320 - big, 115], [320 - big, 40]], 'text') + `<rect x="41" y="90" width="38" height="12" fill="${c('text')}"/><rect x="${321 - big}" y="90" width="${big - 2}" height="12" fill="${c('text')}"/>` + A(60, 30, 60, 88, 'hi') + T(60, 22, '100 N', 'hi', 13) + A(320 - big / 2, 88, 320 - big / 2, 30, 'hi', 3) + T(320 - big / 2, 22, `${a * 100} N`, 'hi', 13);
        return [svg(360, 165, pic), `Force out is ${a} times larger. The big piston moves 1/${a} as far.`];
      });
    },
  };
  if (typeof window !== 'undefined') window.moreWidgets = Object.assign(window.moreWidgets || {}, widgets);
  if (typeof module !== 'undefined') module.exports = widgets;
})();
