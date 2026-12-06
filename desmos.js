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
          if (isX ? X(v) < 10 || X(v) > W - 10 : Y(v) < 8 || Y(v) > H - 8) continue; // a number on the edge would be cut in half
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
    // Work page, SAT Math set 1: one screen for each breakdown that uses the calculator
    'dz-s1-q1': { view: none, rows: [e(0, 'Q{180-104|2}', '38')] },
    'dz-s1-q2': { view: [-3, 17, -8, 8], rows: [e('red', '6x+5=47'), e('blue', '6x=42')], plot: [eq('red', x => 6 * x + 5 - 47), eq('blue', x => 6 * x - 42, true)], dots: [[7, 0, 'x = 7']] },
    'dz-s1-q3': { view: [-8, 8, -3, 9.8], rows: [e('red', 'y=4x+9'), e('black', '(0,9)')], plot: [fn('red', x => 4 * x + 9)], points: [pts('black', [0, 9])] },
    'dz-s1-q4': { view: [-12, 12, -9.6, 9.6], rows: [e('red', '5x^{2}-20=225')], plot: [eq('red', x => 5 * x * x - 245)], dots: [[-7, 0, 'x = −7'], [7, 0, 'x = 7']] },
    'dz-s1-q5': { view: none, rows: [e(0, 'Q{8|40}', '0.2')] },
    'dz-s1-q6': { view: none, rows: [e(0, '0.15(640)', '96')] },
    'dz-s1-q7': { view: none, rows: [['r', 0, '[a+b,a+2b]~[84,113]', ['a=55', 'b=29']]] },
    'dz-s1-q9': { view: [-20, 200, 135, 175], rows: [e('red', 'h(x)=sqrt(x)+150'), e(0, 'h(144)', '162')], plot: [fn('red', x => x >= 0 ? Math.sqrt(x) + 150 : NaN)], dots: [[144, 162]] },
    'dz-s1-q10': { view: none, rows: [e(0, 'Q{14|400}(24000)', '840')] },
    'dz-s1-q11': { view: none, rows: [e(0, 'a=2'), e(0, 'b=3'), e(0, '45a^{3}b^{2}-35a^{2}b^{3}', '−540'), e(0, '5a^{2}b^{2}(9a-7b)', '−540')] },
    'dz-s1-q12': { view: [-4, 12, -20, 200], rows: [e('red', 'x+3=10'), e('blue', 'y=3x^{2}+2')], plot: [eq('red', x => x - 7), fn('blue', x => 3 * x * x + 2)], dots: [[7, 149]] },
    'dz-s1-q13': { view: [-4, 20, -9.6, 9.6], rows: [e('red', '6x+9(8)=150')], plot: [eq('red', x => 6 * x - 78)], dots: [[13, 0, 'x = 13']] },
    'dz-s1-q14': { view: none, rows: [e(0, 'Q{96000|2^{4}}', '6000')] },
    'dz-s1-q15': { view: [-1, 11, -1, 11], rows: [['t', [['x_1', 'y_1'], [1, 8], [3, 7], [5, 5], [7, 4], [9, 2]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=-0.75', 'b=8.95']]], plot: [fn('red', x => 8.95 - 0.75 * x)], points: [pts('black', [1, 8], [3, 7], [5, 5], [7, 4], [9, 2])] },
    'dz-s1-q16': { view: [-2, 18, -8, 8], rows: [e('red', '(x-8)^{2}=0')], plot: [eq('red', x => x - 8)], dots: [[8, 0, 'x = 8']] },
    'dz-s1-q17': { view: none, rows: [['r', 0, '40+12(t-2)~100', ['t=7']]] },
    'dz-s1-q18': { view: [-5, 60, -5, 47], rows: [e('red', 'x+y=40'), e('blue', '5x+8y=260')], plot: [eq('red', (x, y) => x + y - 40), eq('blue', (x, y) => 5 * x + 8 * y - 260)], dots: [[0, 40], [40, 0], [0, 32.5], [52, 0], [20, 20]] },
    'dz-s1-q20': { view: [-14.5, 20.5, -16, 12], rows: [e('red', '(x-3)^{2}+(y+2)^{2}=16'), e('blue', '(x-3)^{2}+(y+2)^{2}=144')], plot: [eq('red', (x, y) => (x - 3) ** 2 + (y + 2) ** 2 - 16), eq('blue', (x, y) => (x - 3) ** 2 + (y + 2) ** 2 - 144)] },
    'dz-s1-q21': { view: [-12, 3, -11, 8], rows: [e('red', 'y=x^{2}+9x+11'), e(0, '9^{2}-4(11)', '37'), e(0, 'Q{-9+sqrt(37)|2}', '−1.459')], plot: [fn('red', x => x * x + 9 * x + 11)], dots: [[(-9 + Math.sqrt(37)) / 2, 0], [(-9 - Math.sqrt(37)) / 2, 0]] },
    'dz-s1-q22': { view: none, rows: [e(0, 'Q{150(22)+50(30)|200}', '24')] },
    'dz-s1-q23': { view: [-4, 6, -4, 10], rows: [e('blue', 'f(x)=-2^{x}+4'), e('red', 'y=f(x)+3')], plot: [fn('blue', x => 4 - 2 ** x), fn('red', x => 7 - 2 ** x)], dots: [[0, 6], [Math.log2(7), 0]] },
    'dz-s1-q24': { view: none, rows: [e(0, 'n=20'), e(0, '[2(7n-90),2(270-7n),180]', '[100, 260, 180]'), e(0, '-14n+180', '−100')] },
    'dz-s1-q25': { view: [-5, 8, -5, 5.4], rows: [e('red', '3x+4y=5'), e('blue', '6x+8y=12'), e('green', '6x-8y=10')], plot: [eq('red', (x, y) => 3 * x + 4 * y - 5), eq('blue', (x, y) => 6 * x + 8 * y - 12), eq('green', (x, y) => 6 * x - 8 * y - 10)], dots: [[5 / 3, 0]] },
    'dz-s1-q26': { view: none, rows: [e(0, 't=2'), e(0, '2(30t)+2(8)(Q{5|2})+2(8)(12t)', '544'), e(0, '252t+40', '544')] },
    'dz-s1-q27': { view: [1500, 2700, 40, 280], rows: [e('red', 'f(x)=Q{x-a|5}+120'), ['r', 0, 'f(1850)~120', ['a=1850']]], plot: [fn('red', x => (x - 1850) / 5 + 120)], dots: [[1850, 120], [2400, 230]] },
    // Work page, SAT Math set 2
    'dz-s2-q1': { view: none, rows: [e(0, 'm=2'), e(0, 'n=5'), e(0, '8m+7m+3n', '45'), e(0, '15m+3n', '45')] },
    'dz-s2-q3': { view: none, rows: [e(0, '45(17)', '765')] },
    'dz-s2-q4': { view: [-8, 17, -4, 16], rows: [e('red', '7x=42'), e('blue', '5x-y=19')], plot: [eq('red', x => 7 * x - 42), eq('blue', (x, y) => 5 * x - y - 19)], dots: [[6, 11]] },
    'dz-s2-q5': { view: [-4, 16, -4, 12], rows: [e('red', '7x+4=60')], plot: [eq('red', x => 7 * x - 56)], dots: [[8, 0, 'x = 8']] },
    'dz-s2-q6': { view: [-4, 21, -10, 10], rows: [e('red', '9x-14=103')], plot: [eq('red', x => 9 * x - 117)], dots: [[13, 0, 'x = 13']] },
    'dz-s2-q7': { view: [-2, 3, -300, 3000], rows: [e('red', 'y=450(3)^{x}')], plot: [fn('red', x => 450 * 3 ** x)], dots: [[0, 450]] },
    'dz-s2-q8': { view: [-4, 21, -2, 18], rows: [e('red', '3.25x+1.4y≤24')], plot: [{ c: 'red', shade: (x, y) => x >= 0 && y >= 0 && 3.25 * x + 1.4 * y <= 24 }, eq('red', (x, y) => 3.25 * x + 1.4 * y - 24)], dots: [[0, 24 / 1.4], [24 / 3.25, 0]] },
    'dz-s2-q9': { view: [-6, 6.5, -1, 9], rows: [e('red', 'y=2^{x}')], plot: [fn('red', x => 2 ** x)], dots: [[0, 1], [3, 8]] },
    'dz-s2-q10': { view: [-25, 25, -10, 30], rows: [e('red', 'y≤20')], plot: [{ c: 'red', shade: (x, y) => y <= 20 }, fn('red', () => 20)] },
    'dz-s2-q11': { view: none, rows: [e(0, 'r=[1,2,3]'), e(0, '384(Q{1|2})^{r}', '[192, 96, 48]')] },
    'dz-s2-q12': { view: [-8, 7, -2, 10], rows: [e('blue', 'y=4x+7'), e('red', 'y=4x+9'), e('black', '(0,9)')], plot: [fn('blue', x => 4 * x + 7), fn('red', x => 4 * x + 9)], points: [pts('black', [0, 9])] },
    'dz-s2-q13': { view: none, rows: [e(0, '180-48-67', '65')] },
    'dz-s2-q14': { view: [-23.75, 31.25, -29, 15], rows: [e('red', '(x-4)^{2}+(y+7)^{2}=196'), e(0, 'sqrt(196)', '14')], plot: [eq('red', (x, y) => (x - 4) ** 2 + (y + 7) ** 2 - 196)], dots: [[-10, -7], [18, -7], [4, 7], [4, -21]] },
    'dz-s2-q15': { view: [-1, 14, 0, 12], rows: [e('red', 'h(x)=12-12(0.25)^{Q{x|6}}'), e(0, 'h(6)', '9')], plot: [fn('red', x => x >= 0 ? 12 - 12 * 0.25 ** (x / 6) : NaN)], dots: [[6, 9]] },
    'dz-s2-q16': { view: [-8, 12, -8, 8], rows: [e('red', 'y=Q{(x+3)(x-2)(x-7)|10}')], plot: [fn('red', x => (x + 3) * (x - 2) * (x - 7) / 10)], dots: [[-3, 0], [2, 0], [7, 0]] },
    'dz-s2-q17': { view: [-2, 8, -8, 64], rows: [['t', [['x_1', 'y_1'], [2, 41], [3, 36], [4, 31], [5, 26]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=-5', 'b=51']]], plot: [fn('red', x => 51 - 5 * x)], points: [pts('black', [2, 41], [3, 36], [4, 31], [5, 26])], dots: [[0, 51]] },
    'dz-s2-q18': { view: [0, 25, -16, 24], rows: [['t', [['x_1', 'y_1'], [10, -5], [16, -5], [18, 11]], 'black'], e('red', 'y=(x-10)(x-16)-5')], plot: [fn('red', x => (x - 10) * (x - 16) - 5)], points: [pts('black', [10, -5], [16, -5], [18, 11])], dots: [[10, -5], [16, -5], [18, 11]] },
    'dz-s2-q19': { view: none, rows: [e(0, 'Q{54000|90}', '600')] },
    'dz-s2-q20': { view: none, rows: [['r', 0, '(3n-1)(Q{3|4})~6', ['n=3']]] },
    'dz-s2-q21': { view: none, rows: [e(0, 'b=80(1+2.5)', '280'), e(0, 'b(1-0.4)', '168')] },
    'dz-s2-q22': { view: [-17, 28, 0, 36], rows: [e('red', 'y=-3x^{2}+24x-13')], plot: [fn('red', x => -3 * x * x + 24 * x - 13)], dots: [[4, 35]] },
    'dz-s2-q23': { view: none, rows: [e(0, '36(Q{14|63})', '8')] },
    'dz-s2-q24': { view: [-7.5, 7.5, -6, 6], rows: [e('red', 'y=Q{x(x-5)(x^{2}-25)(x^{2}+4)|500}')], plot: [fn('red', x => x * (x - 5) * (x * x - 25) * (x * x + 4) / 500)], dots: [[-5, 0], [0, 0], [5, 0]] },
    'dz-s2-q26': { view: none, rows: [e(0, 'Q{360|150}', '2.4'), e(0, 'Q{12|5}', '2.4')] },
    'dz-s2-q27': { view: none, rows: [e(0, '25(1.609)^{2}', '64.722025')] },
    // Work page, SAT Math set 3
    'dz-s3-q2': { view: [-7, 11, -8, 6.4], rows: [e('red', 'y=-2x+4'), e('blue', 'y=x-5')], plot: [fn('red', x => 4 - 2 * x), fn('blue', x => x - 5)], dots: [[3, -2]] },
    'dz-s3-q3': { view: [-4, 11, -6, 6], rows: [e('red', '12x+30≤90')], plot: [{ c: 'red', shade: x => x >= 0 && 12 * x + 30 <= 90 }, eq('red', x => x - 5)], dots: [[5, 0, 't = 5']] },
    'dz-s3-q4': { view: [-5, 10, -5, 7], rows: [e('red', 'f(x)=x^{2}-4x+1'), e('blue', 'y=f(x)+4')], plot: [fn('red', x => x * x - 4 * x + 1), fn('blue', x => x * x - 4 * x + 5)], dots: [[2, -3], [2, 1]] },
    'dz-s3-q5': { view: none, rows: [e(0, '55+4(6)', '79')] },
    'dz-s3-q6': { view: none, rows: [e(0, 'f(x)=x^{2}+x+53'), e(0, 'f(3)', '65')] },
    'dz-s3-q7': { view: none, rows: [e(0, 'Q{400-48|12.5}', '28.16')] },
    'dz-s3-q8': { view: none, rows: [e(0, 'Q{18|90}', '0.2')] },
    'dz-s3-q9': { view: none, rows: [e(0, '90-26', '64')] },
    'dz-s3-q10': { view: none, rows: [['r', 0, '3x+5~14', ['x=3']], e(0, '12(3)+20', '56')] },
    'dz-s3-q11': { view: none, rows: [e(0, '(2^{3}3^{5}2^{-2})(2^{2}3^{4}2^{6})', '10077696'), e(0, '2^{5}3^{9}2^{4}', '10077696')] },
    'dz-s3-q12': { view: [-4, 24, -1000, 10000], rows: [e('red', 'y=8400-300x')], plot: [fn('red', x => 8400 - 300 * x)], dots: [[0, 8400], [18, 3000]] },
    'dz-s3-q13': { view: [-6, 8, -4, 7.2], rows: [e('red', '2x+5y=11'), e('blue', '2x+3y=5')], plot: [eq('red', (x, y) => 2 * x + 5 * y - 11), eq('blue', (x, y) => 2 * x + 3 * y - 5)], dots: [[-2, 3]] },
    'dz-s3-q14': { view: none, rows: [e(0, 'f(x)=(x-7)(x-1)(x+4)'), e(0, 'f(0)+5', '33')] },
    'dz-s3-q15': { view: none, rows: [e(0, 'f(w)=4w^{2}'), e(0, 'f(12)', '576')] },
    'dz-s3-q16': { view: none, rows: [e(0, 't=[0,1,2]'), e(0, '31000(2)^{t}', '[31000, 62000, 124000]')] },
    'dz-s3-q17': { approx: true, view: [-1, 6, -2, 20], rows: [['t', [['x_1', 'y_1'], [0, 8.40], [2, 11.11], [4, 14.69]], 'black'], e('red', 'y=8.4(1.15)^{x}')], plot: [fn('red', x => 8.4 * 1.15 ** x)], points: [pts('black', [0, 8.40], [2, 11.11], [4, 14.69])], dots: [[0, 8.4]] },
    'dz-s3-q18': { view: [-40, 35, -5, 55], rows: [e('red', 'y=5x+45')], plot: [fn('red', x => 5 * x + 45)], dots: [[-9, 0], [0, 45]] },
    'dz-s3-q19': { approx: true, view: [-8, 17, 0, 20], rows: [e('red', 'y<3x+4'), ['t', [['x_1', 'y_1'], [2, 8], [4, 14], [6, 20]], 'black']], plot: [{ c: 'red', shade: (x, y) => y < 3 * x + 4 }, fn('red', x => 3 * x + 4, true)], points: [pts('black', [2, 8], [4, 14], [6, 20])] },
    'dz-s3-q20': { view: [-20, 35, -10, 34], rows: [e('red', 'y=3x+2'), e('blue', '3y=10x-1'), e(0, '7-23', '−16')], plot: [fn('red', x => 3 * x + 2), eq('blue', (x, y) => 3 * y - 10 * x + 1)], dots: [[7, 23]] },
    'dz-s3-q21': { view: none, rows: [e(0, 'Q{18^{2}+15^{2}|9}', '61')] },
    'dz-s3-q22': { view: none, rows: [e(0, '700(Q{1|10})^{2}', '7')] },
    'dz-s3-q23': { view: [-6, 14, -4, 12], rows: [e('red', '(x-5)^{2}+(y-3)^{2}=25')], plot: [eq('red', (x, y) => (x - 5) ** 2 + (y - 3) ** 2 - 25)], dots: [[0, 3]] },
    'dz-s3-q25': { view: none, rows: [e(0, 'Q{540|1+14}', '36')] },
    'dz-s3-q26': { view: [-2, 12, -50, 600], rows: [['t', [['x_1', 'y_1'], [3, 190], [7, 430]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=60', 'b=10']]], plot: [fn('red', x => 60 * x + 10)], points: [pts('black', [3, 190], [7, 430])], dots: [[3, 190], [7, 430]] },
    'dz-s3-q27': { view: [-5, 15, -8, 8], rows: [e('red', 'x(x+3)-40=3x(x-6)'), e(0, '2.5+8', '10.5')], plot: [eq('red', x => x * (x + 3) - 40 - 3 * x * (x - 6))], dots: [[2.5, 0, 'x = 2.5'], [8, 0, 'x = 8']] },
    // Work page, SAT Math set 4
    'dz-s4-q1': { view: none, rows: [e(0, '47(3)', '141')] },
    'dz-s4-q2': { approx: true, view: [-1, 19, -1, 15], rows: [['t', [['x_1', 'y_1'], [1, 3.2], [4, 6.2], [8, 11.1], [12, 14.9]], 'black'], e('red', 'y=x+2.6')], plot: [fn('red', x => x + 2.6)], points: [pts('black', [1, 3.2], [4, 6.2], [8, 11.1], [12, 14.9])], dots: [[0, 2.6]] },
    'dz-s4-q3': { view: [-8, 12, -9, 7], rows: [['t', [['x_1', 'y_1'], [0, -4], [1, -2], [2, 0]], 'black'], e('red', 'y=2x-4')], plot: [fn('red', x => 2 * x - 4)], points: [pts('black', [0, -4], [1, -2], [2, 0])] },
    'dz-s4-q4': { view: none, rows: [e(0, '2(7+12)', '38')] },
    'dz-s4-q5': { view: none, rows: [e(0, 'n=2'), e(0, 'p=7'), e(0, '9(Q{4(n+p)|9})', '36'), e(0, '4(n+p)', '36')] },
    'dz-s4-q6': { view: none, rows: [e(0, 'median([53,54,56,58,61,63,64,68,70])', '61')] },
    'dz-s4-q7': { view: [-8, 12, -8, 8], rows: [e('red', '6x=42')], plot: [eq('red', x => x - 7)], dots: [[7, 0, 'x = 7']] },
    'dz-s4-q8': { view: none, rows: [e(0, '100(Q{140000|250000})', '56')] },
    'dz-s4-q9': { view: [-4, 16, -2, 14], rows: [e('red', 'f(x)=1.5x+6'), e(0, 'f(0)', '6')], plot: [fn('red', x => 1.5 * x + 6)], dots: [[0, 6]] },
    'dz-s4-q10': { view: [-30, 30, -6, 42], rows: [e('red', 'y=45'), e('blue', 'y=x^{2}-4')], plot: [fn('red', () => 45), fn('blue', x => x * x - 4)], dots: [[-7, 45], [7, 45]] },
    'dz-s4-q12': { view: [-5, 5, -4, 4], rows: [e('red', 'y=37x'), e('blue', 'y=37x')], plot: [fn('red', x => 37 * x), fn('blue', x => 37 * x, true)] },
    'dz-s4-q13': { view: none, rows: [e(0, '59-8(4)', '27')] },
    'dz-s4-q14': { view: none, rows: [['r', 0, '23a^{3}~1472', ['a=4']], e(0, '23(4)^{4}', '5888')] },
    'dz-s4-q15': { view: none, mode: 'degrees', rows: [e(0, 'sin(34)', '0.559192903471'), e(0, 'cos(90-34)', '0.559192903471')] },
    'dz-s4-q16': { view: [-8, 72, -8, 56], rows: [e('red', '6x+9y=360')], plot: [eq('red', (x, y) => 6 * x + 9 * y - 360)], dots: [[0, 40], [60, 0]] },
    'dz-s4-q17': { view: none, rows: [e(0, 'x=8'), e(0, 'Q{9x(x-5)-2(x-5)|3x-15}', '23.3333333333'), e(0, 'Q{9x-2|3}', '23.3333333333')] },
    'dz-s4-q18': { view: [-17, 15, -2, 27], rows: [e('red', 'f(x)=-6(3)^{x}+25'), e(0, 'f(0)', '19')], plot: [fn('red', x => -6 * 3 ** x + 25)], dots: [[0, 19]] },
    'dz-s4-q20': { view: [-10.5, 17.5, -0.4, 22], rows: [e('red', '(x-3)^{2}+(y-10)^{2}=64'), e('black', '[(3,2),(3,18)]')], plot: [eq('red', (x, y) => (x - 3) ** 2 + (y - 10) ** 2 - 64)], points: [pts('black', [3, 2], [3, 18])], dots: [[3, 2], [3, 18]] },
    'dz-s4-q21': { view: [-5, 5, -4, 4], rows: [e('red', '4y+10x=7'), e('blue', 'y=Q{2|5}x')], plot: [eq('red', (x, y) => 4 * y + 10 * x - 7), fn('blue', x => 0.4 * x)] },
    'dz-s4-q22': { view: [-30, 35, -26, 26], rows: [e('red', '|-4x+9|=61')], plot: [eq('red', x => Math.abs(-4 * x + 9) - 61)], dots: [[-13, 0, 'x = −13'], [17.5, 0, 'x = 17.5']] },
    'dz-s4-q23': { view: none, rows: [e(0, '50(1.4)^{2}', '98'), e(0, '98(1.4)^{0}', '98')] },
    'dz-s4-q24': { view: [-5, 12, -9, 4.6], rows: [e('red', 'y=-4x^{2}+28x+c'), ['s', 'c', -63, 0, -49]], plot: [fn('red', (x, p) => -4 * x * x + 28 * x + p.c)], dots: p => [[3.5, 49 + p.c]] },
    'dz-s4-q25': { view: [-22, 6, -12, 10.4], rows: [e('red', 'y=Q{2x^{2}+35x+75|10}'), e(0, '-3(5)', '−15')], plot: [fn('red', x => (2 * x * x + 35 * x + 75) / 10)], dots: [[-15, 0], [-2.5, 0]] },
    'dz-s4-q27': { view: none, rows: [e(0, 'Q{852|3}', '284'), e(0, 'Q{284|2}', '142')] },
    // Work page, SAT Math set 5
    'dz-s5-q1': { view: none, rows: [e(0, '23-5-9', '9')] },
    'dz-s5-q2': { view: [-4, 16, -8, 8], rows: [e('red', '18x+40=220'), e('blue', '18x=180')], plot: [eq('red', x => x - 10), eq('blue', x => x - 10, true)], dots: [[10, 0, 'x = 10']] },
    'dz-s5-q3': { view: none, rows: [e(0, 'Q{30|5}', '6')] },
    'dz-s5-q4': { view: [-30, 30, -5, 43], rows: [e('red', 'g(x)=x^{2}+7'), e('blue', 'y=43')], plot: [fn('red', x => x * x + 7), fn('blue', () => 43)], dots: [[-6, 43], [6, 43]] },
    'dz-s5-q5': { view: [-2, 1.5, -1, 1.8], rows: [e('red', 'y=8x^{2}+3x'), e('blue', 'y=x(8x+3)')], plot: [fn('red', x => 8 * x * x + 3 * x), fn('blue', x => x * (8 * x + 3), true)] },
    'dz-s5-q6': { view: none, rows: [e(0, 'mean([8,11,14,3,17,25,12,5,5,5])', '10.5')] },
    'dz-s5-q7': { view: [-40, 260, -120, 120], rows: [e('red', '6x-180=720')], plot: [eq('red', x => x - 150)], dots: [[150, 0, 'x = 150']] },
    'dz-s5-q8': { view: [-2, 8, -2, 6], rows: [e('red', '4x+7y=23')], plot: [eq('red', (x, y) => 4 * x + 7 * y - 23)], dots: [[4, 1], [0.5, 3]] },
    'dz-s5-q9': { view: none, rows: [['r', 0, '18p+45~207', ['p=9']]] },
    'dz-s5-q10': { view: none, rows: [e(0, 'q=3'), e(0, 'x=5'), e(0, 'qx+83', '98')] },
    'dz-s5-q11': { view: none, rows: [e(0, '24500(1.04)^{11}', '37716.6243797')] },
    'dz-s5-q12': { view: none, rows: [e(0, 'Q{180|2}(Q{2|3})', '60')] },
    'dz-s5-q13': { view: [-8, 42, -4, 36], rows: [e('red', 'y=3x'), e('blue', '2x+y=65'), ], plot: [fn('red', x => 3 * x), fn('blue', x => 65 - 2 * x)], dots: [[13, 39]] },
    'dz-s5-q15': { view: none, rows: [e(0, 'sqrt(59.5^{2}-28^{2})', '52.5')] },
    'dz-s5-q16': { view: [-10, 140, -30, 90], rows: [e('red', 'x+y=118'), e('blue', 'x=5y+4')], plot: [eq('red', (x, y) => x + y - 118), eq('blue', (x, y) => x - 5 * y - 4)], dots: [[99, 19]] },
    'dz-s5-q17': { view: none, rows: [e(0, 'f(x)=(x+7)(x+2)(x-5)'), e(0, 'f([-7,-2,5])-4', '[−4, −4, −4]')] },
    'dz-s5-q18': { view: none, rows: [e(0, 'x=7'), e(0, 'y=2'), e(0, 'Q{66x|7y}(4y)', '264'), e(0, 'Q{264x|7}', '264')] },
    'dz-s5-q19': { view: [-6, 9, -4, 8], rows: [e('red', '6x-11y=7y+2'), e('blue', 'ky=3x+5'), ['s', 'k', 1, 18, 9]], plot: [eq('red', (x, y) => 6 * x - 18 * y - 2), eq('blue', (x, y, p) => p.k * y - 3 * x - 5)] },
    'dz-s5-q20': { view: none, rows: [e(0, 'Q{21|35}(100)', '60')] },
    'dz-s5-q21': { view: [-10, 15, -9, 11], rows: [e('red', '(x-2)^{2}=2x+31')], plot: [eq('red', x => (x - 2) ** 2 - 2 * x - 31)], dots: [[-3, 0, 'x = −3'], [9, 0, 'x = 9']] },
    'dz-s5-q22': { view: [-6.25, 6.25, -5, 5], rows: [e('red', 'f(x)=(x+4)(x+3)(x+1)'), e('blue', 'y=f(x-2)')], plot: [fn('red', x => (x + 4) * (x + 3) * (x + 1)), fn('blue', x => (x + 2) * (x + 1) * (x - 1))], dots: [[-2, 0], [-1, 0], [1, 0]] },
    'dz-s5-q23': { view: [-4, 11, -2, 10], rows: [e('red', 'f(x)=3.05x')], plot: [fn('red', x => 3.05 * x)] },
    'dz-s5-q24': { view: [-20, 5, 0, 20], rows: [e('red', 'f(x)=5x^{2}+60x+190'), e('blue', 'y=f(x+4)')], plot: [fn('red', x => 5 * x * x + 60 * x + 190), fn('blue', x => 5 * (x + 4) ** 2 + 60 * (x + 4) + 190)], dots: [[-6, 10], [-10, 10]] },
    'dz-s5-q25': { view: none, rows: [e(0, 'Q{3(220)|220}', '3')] },
    'dz-s5-q26': { view: none, rows: [e(0, 'Q{540-360|900}(7200)', '1440')] },
    'dz-s5-q27': { view: none, rows: [e(0, 'sqrt(Q{1125|45})', '5'), e(0, '2000+Q{2000|5^{3}}', '2016')] },
    // Work page, SAT Math set 6
    'dz-s6-q1': { view: none, rows: [e(0, '264-9', '255')] },
    'dz-s6-q2': { view: none, rows: [e(0, 'x=2'), e(0, '12(x+25)', '324'), e(0, '12x+300', '324')] },
    'dz-s6-q3': { view: none, rows: [e(0, 'Q{93|125}', '0.744')] },
    'dz-s6-q4': { view: [-9, 16, -6, 14], rows: [e('red', '4x=28'), e('blue', '-2x+y=-5')], plot: [eq('red', x => 4 * x - 28), eq('blue', (x, y) => -2 * x + y + 5)], dots: [[7, 9]] },
    'dz-s6-q5': { view: [-14, 14, -3, 19.4], rows: [e('red', 'y=Q{1|7}x+11'), e('black', '(0,11)')], plot: [fn('red', x => x / 7 + 11)], points: [pts('black', [0, 11])] },
    'dz-s6-q6': { view: none, rows: [e(0, '180-117', '63')] },
    'dz-s6-q7': { view: none, rows: [e(0, 'Q{4|13}+Q{9|13}', '1')] },
    'dz-s6-q8': { view: [-8, 17, 10, 30], rows: [['t', [['x_1', 'y_1'], [0, 25], [1, 21], [2, 17]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=-4', 'b=25']]], plot: [fn('red', x => 25 - 4 * x)], points: [pts('black', [0, 25], [1, 21], [2, 17])] },
    'dz-s6-q9': { view: none, rows: [e(0, '11-4', '7'), e(0, '(7+4)^{2}', '121')] },
    'dz-s6-q10': { view: [-5, 20, -10, 10], rows: [e('red', 'y=9x-108')], plot: [fn('red', x => 9 * x - 108)], dots: [[12, 0]] },
    'dz-s6-q11': { view: none, rows: [e(0, 't=[0,1,2]'), e(0, '815(1.004)^{t}', '[815, 818.26, 821.53304]')] },
    'dz-s6-q12': { view: [-10, 90, -50, 500], rows: [e('red', 'w(x)=450-6x')], plot: [fn('red', x => 450 - 6 * x)], dots: [[0, 450], [75, 0]] },
    'dz-s6-q14': { view: [-17.5, 10, -11, 11], rows: [e('red', 'x^{2}+7x-30=0')], plot: [eq('red', x => x * x + 7 * x - 30)], dots: [[-10, 0, 'x = −10'], [3, 0, 'x = 3']] },
    'dz-s6-q16': { view: none, rows: [e(0, '1+Q{9|100}', '1.09')] },
    'dz-s6-q17': { view: none, rows: [e(0, 'stdevp([2,3,3,3,4,4,4,4,4,4,4,4,5,5,5,6])', '0.935414346693'), e(0, 'stdevp([14,14,14,14,14,15,15,16,16,17,17,18,18,18,18,18])', '1.65831239518')] },
    'dz-s6-q18': { view: [-40, 400, -40, 312], rows: [e('red', 'm(x)=-0.02(Q{x|5})^{2}+6(Q{x|5})+40'), e(0, 'm(200)', '248')], plot: [fn('red', x => -0.02 * (x / 5) ** 2 + 6 * (x / 5) + 40)], dots: [[200, 248]] },
    'dz-s6-q20': { view: none, rows: [['r', 0, '45000(2)^{Q{x|275}}~90000', ['x=275']]] },
    'dz-s6-q21': { view: [-25, 25, -18, 22], rows: [e('red', 'y=6^{x}-16'), e(0, '6+(-16)', '−10')], plot: [fn('red', x => 6 ** x - 16)], dots: [[0, -15], [2, 20]] },
    'dz-s6-q22': { approx: true, view: [-30, 45, 0, 60], rows: [e('red', 'y>11x-14'), ['t', [['x_1', 'y_1'], [2, 12], [4, 32]], 'black']], plot: [{ c: 'red', shade: (x, y) => y > 11 * x - 14 }, fn('red', x => 11 * x - 14, true)], points: [pts('black', [2, 12], [4, 32])] },
    'dz-s6-q23': { view: none, rows: [e(0, '3.25(1760)^{2}', '10067200')] },
    'dz-s6-q24': { view: [-17.5, 17.5, -14, 14], rows: [e('red', 'x^{2}+y^{2}=98'), e(0, 'Q{2(sqrt(98))|sqrt(2)}', '14')], plot: [eq('red', (x, y) => x * x + y * y - 98)], dots: [[7, 7], [-7, 7], [7, -7], [-7, -7]] },
    'dz-s6-q25': { view: none, rows: [e(0, 'x=5'), e(0, 'y=3'), e(0, 'Q{y+7|x-4}+Q{y(x-4)|x^{2}y-4xy}', '10.2'), e(0, 'Q{xy^{2}+8xy-4y|x^{2}y-4xy}', '10.2')] },
    'dz-s6-q26': { view: none, rows: [e(0, '2(1.8)^{3}', '11.664'), e(0, '2(3.24)^{Q{0+3|2}}', '11.664')] },
    'dz-s6-q27': { view: [-3, 6, -2, 5.2], rows: [e('red', 'y=Q{kx^{2}-40x+25|10}'), ['s', 'k', 12, 20, 17]], plot: [fn('red', (x, p) => (p.k * x * x - 40 * x + 25) / 10)] },
    // set 7
    'dz-s7-q1': { view: none, rows: [e(0, '18(7)', '126')] },
    'dz-s7-q2': { view: none, rows: [e(0, 'Q{17|250}', '0.068')] },
    'dz-s7-q3': { view: [-8, 8, -8, 8], rows: [e('red', 'y=Q{3|2}x-6')], plot: [fn('red', x => 1.5 * x - 6)], dots: [[0, -6]] },
    'dz-s7-q4': { view: none, rows: [e(0, 'x=2'), e(0, '(3x^{2}-5x+2)+(x^{2}+9x-7)', '19'), e(0, '4x^{2}+4x-5', '19')] },
    'dz-s7-q5': { view: none, rows: [e(0, '3.62-0.06', '3.56'), e(0, '3.62+0.06', '3.68')] },
    'dz-s7-q6': { view: none, rows: [e(0, '5.1-3.7', '1.4')] },
    'dz-s7-q7': { view: none, rows: [e(0, '0.6(250)', '150')] },
    'dz-s7-q8': { view: none, rows: [e(0, '41-6(5)', '11')] },
    'dz-s7-q10': { view: [-6, 6, -10, 10], rows: [e('red', 'y=5x+2'), e('blue', 'y=5x-3')], plot: [fn('red', x => 5 * x + 2, true), fn('blue', x => 5 * x - 3)], dots: [[0, -3]] },
    'dz-s7-q11': { approx: true, view: [0, 10, -2, 20], rows: [['t', [['x_1', 'y_1'], [1, 1.4], [2, 3.1], [3, 5.4], [4, 6.8], [5, 9.3], [6, 11], [7, 13.2], [8, 14.9], [9, 17.3]], 'black'], ['r', 'red', 'y_1~mx_1+b', ['m=1.98', 'b=-0.74']]], plot: [fn('red', x => 1.98 * x - 0.74)], points: [pts('black', [1, 1.4], [2, 3.1], [3, 5.4], [4, 6.8], [5, 9.3], [6, 11], [7, 13.2], [8, 14.9], [9, 17.3])] },
    'dz-s7-q12': { view: none, rows: [e(0, '1200(1.06)^{0}', '1200'), e(0, '1200(1.06)^{1}', '1272')] },
    'dz-s7-q13': { view: none, rows: [e(0, 'Q{47-22|5}', '5')] },
    'dz-s7-q14': { view: none, rows: [e(0, 'Q{56|8}', '7'), e(0, 'Q{42|6}', '7')] },
    'dz-s7-q16': { view: none, rows: [e(0, 'w=5'), e(0, 'w(w+12)', '85'), e(0, '5(5+12)', '85')] },
    'dz-s7-q18': { view: none, rows: [e(0, 'Q{36^{2}|4^{2}}', '81')] },
    'dz-s7-q19': { view: none, rows: [e(0, '(Q{pi|4}+Q{pi|12})Q{180|pi}', '60')] },
    'dz-s7-q20': { view: [-2, 12, -4, 16], rows: [e('red', 'y=x^{2}-10x+31')], plot: [fn('red', x => x * x - 10 * x + 31)], dots: [[5, 6]] },
    'dz-s7-q21': { view: none, rows: [e(0, 'Q{900-4.5(100)|11.5-4.5}', '64.2857142857')] },
    'dz-s7-q22': { approx: true, view: [-14, 14, -12, 14], rows: [e('red', 'y≤x+6'), e('blue', 'y≥-2x-3'), e('black', '(10,0)')], plot: [{ c: 'red', shade: (x, y) => y <= x + 6 }, { c: 'blue', shade: (x, y) => y >= -2 * x - 3 }, fn('red', x => x + 6, true), fn('blue', x => -2 * x - 3, true)], points: [pts('black', [10, 0])] },
    'dz-s7-q23': { view: none, rows: [e(0, 'Q{8(6)+9(9)+10(7)+11(8)+12(10)+13(5)+14(4)+15(2)|51}', '10.94117647'), e(0, 'Q{8(6)+9(9)+10(7)+11(8)+12(10)+13(5)+14(4)+15(2)+28|52}', '11.26923077')] },
    'dz-s7-q24': { view: none, rows: [e(0, 'a=20'), e(0, 'x=21'), e(0, 'x-17', '4'), e(0, '(x-a)(x-17)', '4')] },
    'dz-s7-q25': { view: [-2, 9, -70, -20], rows: [e('red', 'y=-x^{2}+7x-40'), e(0, '-(3.5)^{2}+7(3.5)-40', '-27.75')], plot: [fn('red', x => -x * x + 7 * x - 40)], dots: [[3.5, -27.75]] },
    'dz-s7-q26': { view: none, rows: [e(0, '12(0.8)^{0}+30', '42'), e(0, '7(0.6)^{0}', '7')] },
    'dz-s7-q27': { view: none, rows: [e(0, 'Q{756|3}', '252'), e(0, 'Q{252|3}', '84')] },
    // set 8
    'dz-s8-q1': { view: [-8, 8, -2, 10], rows: [e('red', 'y=Q{1|2}x+3')], plot: [fn('red', x => x / 2 + 3)], dots: [[0, 3]] },
    'dz-s8-q2': { view: none, rows: [e(0, '480-185', '295')] },
    'dz-s8-q3': { view: none, rows: [e(0, '180-124', '56')] },
    'dz-s8-q4': { view: none, rows: [e(0, '14(0)+9', '9'), e(0, '14(1)+9', '23')] },
    'dz-s8-q5': { view: none, rows: [e(0, 'sqrt(6^{2}+7^{2})', '9.2195444573')] },
    'dz-s8-q6': { view: none, rows: [e(0, 'Q{63|7}', '9')] },
    'dz-s8-q7': { view: none, rows: [e(0, '3(2)^{3}+11', '35')] },
    'dz-s8-q8': { view: [-3, 3, -12, 6], rows: [e('red', 'y=12x-9')], plot: [fn('red', x => 12 * x - 9)], dots: [[0, -9], [0.75, 0]] },
    'dz-s8-q9': { view: none, rows: [e(0, '1(10)+5(11)', '65')] },
    'dz-s8-q10': { view: [-3, 3, -14, 14], rows: [e('red', 'y=5x^{3}'), e('blue', 'y=5x^{3}+4')], plot: [fn('red', x => 5 * x ** 3, true), fn('blue', x => 5 * x ** 3 + 4)] },
    'dz-s8-q11': { view: [-4, 18, -30, 12], rows: [e('red', 'y=-2x'), e('blue', '3x+y=12')], plot: [fn('red', x => -2 * x), eq('blue', (x, y) => 3 * x + y - 12)], dots: [[12, -24]] },
    'dz-s8-q12': { view: none, rows: [e(0, 'Q{20|29}', '0.6896551724')] },
    'dz-s8-q13': { view: none, rows: [e(0, '46(15)', '690')] },
    'dz-s8-q14': { view: none, rows: [e(0, '15(6)', '90')] },
    'dz-s8-q15': { view: none, rows: [e(0, 'Q{30-12|2}(5)', '45')] },
    'dz-s8-q16': { view: none, rows: [e(0, '7(5)+5', '40'), e(0, '4(5)+20', '40')] },
    'dz-s8-q17': { view: none, rows: [e(0, '8(40)+15(78)', '1490')] },
    'dz-s8-q18': { view: none, rows: [e(0, 'a=4'), e(0, '(a^{9})^{Q{1|6}}', '8'), e(0, 'a^{Q{3|2}}', '8')] },
    'dz-s8-q20': { view: none, rows: [e(0, 'Q{180-76|2}', '52')] },
    'dz-s8-q21': { view: none, rows: [e(0, '18.5(1-0.4)', '11.1'), e(0, 'Q{11.1|1.25}', '8.88')] },
    'dz-s8-q22': { view: none, rows: [e(0, '20^{3}-Q{4|3}pi(10)^{3}', '3811.209795')] },
    'dz-s8-q23': { view: [-4, 8, -8, 14], rows: [e('red', 'y=-4x+9'), e('blue', '4x+y=12')], plot: [fn('red', x => 9 - 4 * x), eq('blue', (x, y) => 4 * x + y - 12)] },
    'dz-s8-q25': { view: none, rows: [e(0, '3(8)+4(3-Q{3(8)|4})', '12'), e(0, '9(8)+12(3-Q{3(8)|4})', '36')] },
    'dz-s8-q26': { view: none, rows: [e(0, 'c=6'), e(0, 'x=-sqrt(c^{2}+64)', '-10'), e(0, 'Q{x^{2}|x^{2}-c^{2}}', '1.5625'), e(0, 'Q{c^{2}+64|x^{2}-c^{2}}', '1.5625')] },
    'dz-s8-q27': { view: [-1, 12, -50, 280], rows: [e('red', 'y=-10(x-5)^{2}+250'), e(0, '-10(8-5)^{2}+250', '160')], plot: [fn('red', x => -10 * (x - 5) ** 2 + 250)], dots: [[5, 250], [8, 160], [10, 0]] },
  };

  const widgets = Object.fromEntries(Object.entries(scenes).map(([k, s]) => [k, widget(s, k)]));
  if (typeof window !== 'undefined') window.moreWidgets = Object.assign(window.moreWidgets || {}, widgets);
  if (typeof module !== 'undefined') module.exports = { widgets, scenes, tex };
})();
