// Calculator screens for the SAT Desmos lessons: expression list on the left, graph on the right.
// Same `moreWidgets` registry as academic.js. Parameters shown for ~ rows are written in the scene, desmos-test.js checks them against the points.
(() => {
  const K = { red: '#c74440', blue: '#2d70b3', green: '#388c46', purple: '#6042a6', black: '#333333' };
  const W = 400, H = 320;

  // tiny math typesetting: ^{..} power, _1 subscript, Q{top|bottom} fraction, letters in italic
  const tex = s => s.replace(/Q\{((?:[^|{}]|[_^]\{[^{}]*\})*)\|((?:[^{}]|[_^]\{[^{}]*\})*)\}|\^\{([^{}]*)\}|_(\w)|(sin|sqrt|abs|mean|median|stdevp|stdev|random)|([a-zA-Z])|([<>&])/g,
    (m, top, bot, pow, sub, fn, v, sym) => top !== undefined ? `<span class="dzf"><span>${tex(top)}</span><span>${tex(bot)}</span></span>`
      : pow !== undefined ? `<sup>${tex(pow)}</sup>` : sub ? `<sub>${sub}</sub>` : fn ? fn : v ? `<i>${v}</i>` : { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[sym]);

  const step = span => { const raw = span / 7, p = 10 ** Math.floor(Math.log10(raw)); return p * (raw / p < 1.5 ? 1 : raw / p < 3.5 ? 2 : raw / p < 7.5 ? 5 : 10); };
  const num = v => String(+v.toFixed(3)).replace('-', '−');

  function graph(s, p, id) {
    const [x0, x1, y0, y1] = s.view;
    const X = x => (x - x0) / (x1 - x0) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
    const f = v => v.toFixed(1);
    const line = (a, b, c, d, col, w) => `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="${col}" stroke-width="${w}"/>`;
    const label = (x, y, t, anchor) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="10" fill="#444" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`;
    let grid = '', nums = '';
    for (const [lo, hi, isX] of [[x0, x1, true], [y0, y1, false]]) {
      const st = step(hi - lo), minor = st / (String(st).replace(/[0.]/g, '') === '2' ? 4 : 5);
      for (let i = Math.ceil(lo / minor); i * minor <= hi; i++) {
        const v = i * minor, major = Math.abs(v / st - Math.round(v / st)) < 1e-6;
        const col = major ? '#c4c4c4' : '#ececec';
        grid += isX ? line(X(v), 0, X(v), H, col, 1) : line(0, Y(v), W, Y(v), col, 1);
        if (major && i) {
          if (isX) nums += label(X(v), Math.min(H - 4, Math.max(11, Y(0) + 12)), num(v), 'middle');
          else nums += label(Math.min(W - 4, Math.max(16, X(0) - 4)), Y(v) + 3.5, num(v), 'end');
        }
      }
    }
    const axes = line(0, Y(0), W, Y(0), '#333', 1.2) + line(X(0), 0, X(0), H, '#333', 1.2) + label(Math.max(16, X(0) - 4), Math.min(H - 4, Y(0) + 12), '0', 'end');
    let shade = '', curves = '';
    for (const g of s.plot || []) {
      const col = K[g.c];
      if (g.shade) { // runs of true cells in each row
        const cw = 2.5;
        let d = '';
        for (let py = 0; py < H; py += cw) {
          let start = null;
          for (let px = 0; px <= W; px += cw) {
            const on = px < W && g.shade(x0 + (px + cw / 2) / W * (x1 - x0), y0 + (H - py - cw / 2) / H * (y1 - y0), p);
            if (on && start === null) start = px;
            if (!on && start !== null) { d += `M${start} ${py}h${px - start}v${cw}h${start - px}z`; start = null; }
          }
        }
        shade += `<path d="${d}" fill="${col}" opacity=".25"/>`;
        continue;
      }
      let d = '';
      if (g.y) {
        let pen = false;
        for (let i = 0; i <= 800; i++) {
          const x = x0 + (x1 - x0) * i / 800, y = g.y(x, p);
          if (!Number.isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
          d += `${pen ? 'L' : 'M'}${f(X(x))} ${f(Y(y))}`;
          pen = true;
        }
      } else { // F(x, y) = 0, traced cell by cell
        const nx = 120, ny = 96, at = (i, j) => [x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny];
        const v = [];
        for (let i = 0; i <= nx; i++) v.push(Array.from({ length: ny + 1 }, (_, j) => g.F(...at(i, j), p)));
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
          const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cut = [];
          for (let e = 0; e < 4; e++) {
            const [a, b] = [c[e], c[(e + 1) % 4]], va = v[a[0]][a[1]], vb = v[b[0]][b[1]];
            if ((va < 0) === (vb < 0)) continue;
            const t = va / (va - vb), [ax, ay] = at(...a), [bx, by] = at(...b);
            cut.push(`${f(X(ax + (bx - ax) * t))} ${f(Y(ay + (by - ay) * t))}`);
          }
          for (let e = 0; e + 1 < cut.length; e += 2) d += `M${cut[e]}L${cut[e + 1]}`;
        }
      }
      curves += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${g.dash ? ' stroke-dasharray="7 6"' : ''}/>`;
    }
    const call = v => typeof v === 'function' ? v(p) : v || [];
    const solid = (s.points || []).flatMap(g => call(g.at).map(([x, y]) => `<circle cx="${f(X(x))}" cy="${f(Y(y))}" r="4.5" fill="${K[g.c]}"/>`)).join('');
    const poi = call(s.dots).map(([x, y, t]) => `<circle cx="${f(X(x))}" cy="${f(Y(y))}" r="4" fill="#9a9a9a" stroke="#fff"/>`
      + (t === 0 ? '' : label(X(x) + (X(x) > W - 80 ? -7 : 7), Y(y) + (Y(y) < 20 ? 14 : -7), t || `(${num(x)}, ${num(y)})`, X(x) > W - 80 ? 'end' : 'start'))).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="graph"><clipPath id="${id}"><rect width="${W}" height="${H}"/></clipPath><g clip-path="url(#${id})">${grid}${shade}${axes}${nums}${curves}${solid}${poi}</g></svg>`;
  }

  const icon = (c, kind) => !c ? '' : kind === 'point' ? `<b class="dzi" style="background:${K[c]}"><u></u></b>`
    : `<b class="dzi" style="background:${K[c]}"><svg viewBox="0 0 20 20"><path d="M3 13C7 4 11 16 17 7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></b>`;

  function rows(list, p) {
    return list.map((r, i) => {
      const [type, a, b, c] = r;
      let body, mark = '';
      if (type === 'e') { mark = icon(a, /^\(/.test(b) ? 'point' : ''); body = `<div class="dzx">${tex(b)}</div>${c === undefined ? '' : `<div class="dzo">= ${c}</div>`}`; }
      else if (type === 'r') { mark = icon(a); body = `<div class="dzx">${tex(b)}</div><div class="dzp"><small>PARAMETERS</small>${c.map(t => `<span>${tex(t)}</span>`).join('')}</div>`; }
      else if (type === 't') { mark = icon(b, 'point'); const [head, ...data] = a; body = `<table><tr>${head.map(h => `<th>${tex(h)}</th>`).join('')}</tr>${data.map(d => `<tr>${d.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`; }
      else { const [, name, min, max] = r; body = `<div class="dzx"><i>${name}</i> = <span data-v="${name}">${num(p[name])}</span></div><div class="dzs"><small>${num(min)}</small><input type="range" aria-label="${name}" data-s="${name}" min="${min}" max="${max}" step="${r[5] || 1}" value="${p[name]}"><small>${num(max)}</small></div>`; }
      return `<div class="dzr"><div class="dzg">${i + 1}${mark}</div><div class="dzb">${body}</div></div>`;
    }).join('');
  }

  const widget = (s, name) => el => {
    const p = Object.fromEntries(s.rows.filter(r => r[0] === 's').map(r => [r[1], r[4]]));
    el.innerHTML = `<div class="dz" translate="no"><div class="dzh"><span>Graphing Calculator</span><span>${s.mode || 'desmos style'}</span></div><div class="dzm"><div class="dzl"><div class="dzt"><span>＋</span><span>↶</span><span>↷</span><span>«</span></div>${rows(s.rows, p)}<div class="dzr dze"><div class="dzg">${s.rows.length + 1}</div><div class="dzb"></div></div></div><div class="dzc">${graph(s, p, 'dzc-' + name)}</div></div></div>`;
    el.querySelectorAll('[data-s]').forEach(input => input.addEventListener('input', () => {
      p[input.dataset.s] = +input.value;
      el.querySelector(`[data-v="${input.dataset.s}"]`).textContent = num(+input.value);
      el.querySelector('.dzc').innerHTML = graph(s, p, 'dzc-' + name);
    }));
  };

  const e = (c, t, out) => ['e', c, t, out];
  const fn = (c, y, dash) => ({ c, y, dash });
  const eq = (c, F, dash) => ({ c, F, dash });
  const pts = (c, ...at) => ({ c, at });
  const none = [-10, 10, -8, 8];

  const scenes = {
    // basics
    'dz-eval': { view: [-5, 5, -2, 6], rows: [e('red', 'f(x)=2x^{2}-3x+1'), e(0, 'f(2)', '3')], plot: [fn('red', x => 2 * x * x - 3 * x + 1)], dots: [[2, 3]] },
    'dz-trig': { view: none, mode: 'degrees', rows: [e(0, 'sin(30)', '0.5')] },
    // solving with graphs
    'dz-system': { view: [-4, 8, -1, 8.6], rows: [e('red', 'y=2x+1'), e('blue', 'y=-x+7')], plot: [fn('red', x => 2 * x + 1), fn('blue', x => 7 - x)], dots: [[2, 5]] },
    'dz-onlyx': { view: [-2, 16, -7, 7.4], rows: [e('red', '3(x-2)=2x+5')], plot: [eq('red', x => 3 * (x - 2) - (2 * x + 5))], dots: [[11, 0, 'x = 11']] },
    'dz-zeros': { view: [-1, 6, -1.6, 4], rows: [e('red', 'y=x^{2}-5x+6')], plot: [fn('red', x => x * x - 5 * x + 6)], dots: [[2, 0], [3, 0]] },
    'dz-abs': { view: [-6, 10, -6.4, 6.4], rows: [e('red', '|3x-6|=9')], plot: [eq('red', x => Math.abs(3 * x - 6) - 9)], dots: [[-1, 0, 'x = −1'], [5, 0, 'x = 5']] },
    'dz-min': { view: [-3, 9, -1, 8.6], rows: [e('red', 'y=x^{2}-6x+11')], plot: [fn('red', x => x * x - 6 * x + 11)], dots: [[3, 2]] },
    'dz-count': { view: [-4, 6, -2, 6], rows: [e('red', 'y=x+1'), e('blue', 'y=x^{2}-x-1')], plot: [fn('red', x => x + 1), fn('blue', x => x * x - x - 1)], dots: [[1 - Math.sqrt(3), 2 - Math.sqrt(3)], [1 + Math.sqrt(3), 2 + Math.sqrt(3)]] },
    'dz-point': { view: [-5, 7, -3, 6.6], rows: [e('red', 'y<2x+1'), e('black', '(3,2)')], plot: [{ c: 'red', shade: (x, y) => y < 2 * x + 1 }, fn('red', x => 2 * x + 1, true)], points: [pts('black', [3, 2])] },
    'dz-ineq1': { view: [-6, 10, -6.4, 6.4], rows: [e('purple', '|3x-6|≤9')], plot: [{ c: 'purple', shade: x => Math.abs(3 * x - 6) <= 9 }, eq('purple', x => Math.abs(3 * x - 6) - 9)], dots: [[-1, 0, 'x = −1'], [5, 0, 'x = 5']] },
    'dz-ineq2': { view: [-4, 7, -3, 5.8], rows: [e('red', 'y>-x+2'), e('blue', 'y≤2x-1'), e('black', '(3,2)')], plot: [{ c: 'red', shade: (x, y) => y > 2 - x }, { c: 'blue', shade: (x, y) => y <= 2 * x - 1 }, fn('red', x => 2 - x, true), fn('blue', x => 2 * x - 1)], points: [pts('black', [3, 2])], dots: [[1, 1]] },
    // sliders, tables, lists
    'dz-parallel': { view: [-4, 8, -3, 6.6], rows: [e('red', '3x+2y=8'), e('blue', '6x+ky=5'), ['s', 'k', 1, 8, 4]], plot: [eq('red', (x, y) => 3 * x + 2 * y - 8), eq('blue', (x, y, p) => 6 * x + p.k * y - 5)] },
    'dz-onesol': { view: [-3, 7, -5, 5], rows: [e('red', 'y=x^{2}-4x+c'), ['s', 'c', 0, 8, 4]], plot: [fn('red', (x, p) => x * x - 4 * x + p.c)], dots: p => [[2, p.c - 4]] },
    'dz-sameline': { view: [-4, 5, -3, 4.2], rows: [e('red', '5x+4y=2'), e('blue', '20x+16y=8')], plot: [eq('red', (x, y) => 5 * x + 4 * y - 2), eq('blue', (x, y) => 20 * x + 16 * y - 8, true)] },
    'dz-backsolve': { view: [-1, 7, -4, 40], rows: [e('red', 'f(x)=2^{x}+x'), ['t', [['x_1', 'f(x_1)'], [2, 6], [3, 11], [4, 20], [5, 37]], 'black']], plot: [fn('red', x => 2 ** x + x)], points: [pts('black', [2, 6], [3, 11], [4, 20], [5, 37])], dots: [[3, 11]] },
    'dz-list': { view: [-4, 6, -5, 3], rows: [e('red', 'y=[-1,0,2,4]x-3'), e('black', '(2,1)')], plot: [fn('purple', x => -x - 3), fn('green', () => -3), fn('red', x => 2 * x - 3), fn('blue', x => 4 * x - 3)], points: [pts('black', [2, 1])] },
    'dz-nosol': { view: [-2, 3, -1.5, 2.5], rows: [e('red', '90x-120y=90y+45'), e('blue', 'py=Q{1|6}-12x'), ['s', 'p', -40, -10, -28]], plot: [eq('red', (x, y) => 90 * x - 120 * y - 90 * y - 45), eq('blue', (x, y, p) => p.p * y - 1 / 6 + 12 * x)] },
    // regression
    'dz-reg-line': { view: [-2, 8, -3, 20], rows: [['t', [['x_1', 'y_1'], [2, 7], [5, 16]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=3', 'b=1']]], plot: [fn('red', x => 3 * x + 1)], points: [pts('black', [2, 7], [5, 16])] },
    'dz-reg-quad': { view: [-2, 6, -4, 42], rows: [['t', [['x_1', 'y_1'], [1, 7], [2, 13], [3, 23], [4, 37]], 'black'], ['r', 'red', 'y_1~ax_1^{2}+bx_1+c', ['a=2', 'b=0', 'c=5']]], plot: [fn('red', x => 2 * x * x + 5)], points: [pts('black', [1, 7], [2, 13], [3, 23], [4, 37])] },
    'dz-reg-exp': { view: [-1, 4, -80, 800], rows: [['t', [['x_1', 'y_1'], [0, 200], [1, 300], [2, 450]], 'black'], ['r', 'red', 'y_1~ab^{x_1}', ['a=200', 'b=1.5']]], plot: [fn('red', x => 200 * 1.5 ** x)], points: [pts('black', [0, 200], [1, 300], [2, 450])] },
    'dz-reg-one': { view: [-2, 13, -8, 80], rows: [e('red', 'f(x)=4x+k(x-1)'), ['r', 0, 'f(5)~32', ['k=3']], e(0, 'f(10)', '67')], plot: [fn('red', x => 7 * x - 3)], points: [pts('black', [5, 32], [10, 67])], dots: [[5, 32], [10, 67]] },
    'dz-reg-two': { view: [-1, 7, -8, 76], rows: [e('red', 'g(x)=ax^{2}+bx'), ['r', 0, '[g(2),g(3)]~[14,27]', ['a=2', 'b=3']], e(0, 'g(5)', '65')], plot: [fn('red', x => 2 * x * x + 3 * x)], dots: [[2, 14], [3, 27], [5, 65]] },
    'dz-reg-power': { view: [-1, 5, -6, 56], rows: [['t', [['x_1', 'y_1'], [1, 3], [2, 12], [3, 27], [4, 48]], 'black'], ['r', 'red', 'y_1~ax_1^{b}', ['a=3', 'b=2']]], plot: [fn('red', x => x > 0 ? 3 * x ** 2 : NaN)], points: [pts('black', [1, 3], [2, 12], [3, 27], [4, 48])] },
    'dz-ratio': { view: none, rows: [['r', 0, '[3r,Q{15r|k}]~[21,14]', ['r=7', 'k=7.5']]] },
    'dz-sys3': { view: none, rows: [['r', 0, '[a+b+c,2a-b+c,a+2b-c]~[6,3,2]', ['a=1', 'b=2', 'c=3']]] },
    'dz-sys2': { view: none, rows: [['r', 0, '[a+b+c,2a+3b+3c]~[6,16]', ['a=2', 'b=2', 'c=2']], e(0, 'a', '2'), e(0, 'b+c', '4')] },
    'dz-identity': { view: [-0.5, 1.5, 590, 640], rows: [e(0, 'x_1=random(67)'), ['r', 'red', '0.3ax_1+5(x_1+2a)~23x_1+b', ['a=60', 'b=600']]], plot: [fn('red', x => 23 * x + 600)], points: [pts('black', ...[0.05, 0.14, 0.2, 0.33, 0.41, 0.52, 0.6, 0.72, 0.8, 0.94].map(x => [x, 23 * x + 600]))] },
    // more hacks
    'dz-equal': { view: [-8, 10, -26, 18], rows: [e('red', 'y=(2x+3)(x-5)'), e('blue', 'y=2x^{2}-7x-15'), e('green', 'y=2x^{2}+7x-15')], plot: [fn('red', x => (2 * x + 3) * (x - 5)), fn('blue', x => 2 * x * x - 7 * x - 15, true), fn('green', x => 2 * x * x + 7 * x - 15)] },
    'dz-match': { view: [-8, 2, -2, 6], rows: [e('red', 'f(x)=x^{2}+7x+12'), e('blue', 'g(x)=(x+3)(x+a)'), ['r', 0, 'g(1)~f(1)', ['a=4']]], plot: [fn('red', x => x * x + 7 * x + 12), fn('blue', x => (x + 3) * (x + 4), true)], dots: [[-4, 0], [-3, 0]] },
    'dz-stats': { view: none, rows: [e(0, 'd=[6,7,8,9,10]'), e(0, 'mean(d)', '8'), e(0, 'median(d)', '8'), e(0, 'stdevp(d)', '1.41421356237'), e(0, 'stdev(d)', '1.58113883008')] },
    'dz-circle': { view: [-5.75, 11.75, -9, 5], rows: [e('red', 'x^{2}+y^{2}-6x+4y-12=0')], plot: [eq('red', (x, y) => x * x + y * y - 6 * x + 4 * y - 12)], dots: [[-2, -2], [8, -2], [3, 3], [3, -7]] },
    'dz-circle2': { view: [-5.5, 9.5, -3, 9], rows: [e('red', '(x-2)^{2}+(y-3)^{2}=16'), e('black', '(2,3)')], plot: [eq('red', (x, y) => (x - 2) ** 2 + (y - 3) ** 2 - 16)], points: [pts('black', [2, 3])], dots: [[-2, 3], [6, 3], [2, 7], [2, -1]] },
    'dz-percent': { view: none, rows: [e(0, '800(1.25)(0.75)', '750')] },
    'dz-check': { view: none, rows: [e(0, '4^{5+1}', '4096'), e(0, '8^{5-1}', '4096')] },
    'dz-roots': { view: none, rows: [e(0, '4^{Q{1|2}}', '2'), e(0, '54^{Q{1|3}}', '3.77976314968'), e(0, '|3(-4)-6|', '18')] },
    'dz-infinite': { view: [-4, 5, -3, 4.2], rows: [e('red', '5x+4y=2'), e('blue', '20x+16y=8'), e('black', '(Q{-4u|5}+Q{2|5},u)'), ['s', 'u', -2, 3, 1, 0.5]], plot: [eq('red', (x, y) => 5 * x + 4 * y - 2), eq('blue', (x, y) => 20 * x + 16 * y - 8, true)], points: [{ c: 'black', at: p => [[-4 * p.u / 5 + 2 / 5, p.u]] }] },
    'dz-unknown-y': { view: [-4, 14, -8, 6.4], rows: [e('red', 'Q{1|yx}=Q{x|80}+Q{1|2y}')], plot: [fn('red', x => 80 / (x * x) - 40 / x)], dots: [[4, -5]] },
  };

  const widgets = Object.fromEntries(Object.entries(scenes).map(([k, s]) => [k, widget(s, k)]));
  if (typeof window !== 'undefined') window.moreWidgets = Object.assign(window.moreWidgets || {}, widgets);
  if (typeof module !== 'undefined') module.exports = { widgets, scenes, tex };
})();
