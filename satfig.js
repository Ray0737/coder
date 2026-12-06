// Figures for the SAT practice set questions. Same `moreWidgets` registry as desmos.js; drawn black on white like a test paper.
(() => {
  const line = (a, b, c, d, w = 1.8, col = '#111') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"/>`;
  const text = (x, y, t, anchor = 'middle', size = 13) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="#111">${t}</text>`;
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;margin:auto;width:100%;max-width:${w * 1.2}px;background:#fff;border-radius:8px;font-family:serif">${body}</svg>`;

  // a first-quadrant (or wider) grid: view = [x0, x1, y0, y1], placed in the box px, py, w, h
  function plane([x0, x1, y0, y1], step, px, py, w, h) {
    const X = x => +(px + (x - x0) / (x1 - x0) * w).toFixed(1), Y = y => +(py + h - (y - y0) / (y1 - y0) * h).toFixed(1);
    let g = '';
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) g += line(X(x), py, X(x), py + h, 1, '#ccc') + (x ? text(X(x), Y(0) + 12, x, 'middle', 9) : '');
    for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) g += line(px, Y(y), px + w, Y(y), 1, '#ccc') + (y ? text(X(0) - 4, Y(y) + 3, y, 'end', 9) : '');
    g += line(px, Y(0), px + w, Y(0), 1.4) + line(X(0), py, X(0), py + h, 1.4) + text(px + w + 8, Y(0) + 4, 'x') + text(X(0), py - 4, 'y') + text(X(0) - 4, Y(0) + 12, 'O', 'end', 9);
    return { X, Y, g };
  }

  // a graph on a grid: curves are functions of x, dots are points, extra(X, Y) adds anything else
  function chart({ view, step = 2, curves = [], dots = [], extra, label, w = 260, h = 220 }) {
    const { X, Y, g } = plane(view, step, 34, 20, w, h), [x0, x1, y0, y1] = view;
    const paths = curves.map(f => {
      let d = '', pen = false;
      for (let i = 0; i <= 400; i++) {
        const x = x0 + (x1 - x0) * i / 400, y = f(x);
        if (!(y >= y0 && y <= y1)) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${X(x)} ${Y(y)}`;
        pen = true;
      }
      return `<path d="${d}" fill="none" stroke="#111" stroke-width="1.8"/>`;
    }).join('');
    const marks = dots.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="#111"/>`).join('');
    return svg(w + 60, h + 40, g + (extra ? extra(X, Y) : '') + paths + marks, label);
  }
  // dot plot: counts = { value: how many dots }
  function dotplot(counts, title, label, px = 0, wrap = true) {
    const keys = Object.keys(counts).map(Number), gap = 34;
    const body = line(px + 10, 130, px + 20 + keys.length * gap, 130, 1.4) + keys.map((v, i) => {
      const x = px + 32 + i * gap;
      return line(x, 130, x, 135) + text(x, 148, v, 'middle', 11) + Array.from({ length: counts[v] }, (_, k) => `<circle cx="${x}" cy="${120 - k * 12}" r="4" fill="#111"/>`).join('');
    }).join('') + text(px + 15 + keys.length * gap / 2, 168, title, 'middle', 11);
    return wrap ? svg(keys.length * gap + 30, 176, body, label) : body;
  }
  // histogram: edges has one more entry than counts
  function hist(edges, counts, title, label, px = 0, wrap = true) {
    const top = Math.ceil(Math.max(...counts) / 2) * 2, bw = 38, Y = c => 140 - c / top * 120;
    let body = '';
    for (let c = 0; c <= top; c += 2) body += line(px + 34, Y(c), px + 34 + bw * counts.length, Y(c), 1, '#ccc') + text(px + 28, Y(c) + 3, c, 'end', 9);
    body += counts.map((c, i) => `<rect x="${px + 34 + i * bw}" y="${Y(c)}" width="${bw}" height="${140 - Y(c)}" fill="#888" stroke="#111"/>`).join('');
    body += edges.map((e, i) => text(px + 34 + i * bw, 153, e, 'middle', 9)).join('') + line(px + 34, 140, px + 34 + bw * counts.length, 140, 1.4) + text(px + 34 + bw * counts.length / 2, 172, title, 'middle', 11);
    return wrap ? svg(bw * counts.length + 55, 180, body, label) : body;
  }

  const figures = {
    'satfig-iso': () => svg(320, 130, line(20, 100, 160, 25) + line(160, 25, 300, 100) + line(20, 100, 300, 100)
      + text(12, 114, 'A') + text(160, 16, 'B') + text(308, 114, 'C') + text(160, 48, '104°') + text(245, 94, 'x°') + text(160, 125, 'Note: figure not drawn to scale.', 'middle', 11), 'triangle ABC, angle B 104 degrees, angle C x degrees'),
    'satfig-scatter': () => {
      const { X, Y, g } = plane([0, 10, 0, 10], 2, 30, 20, 250, 220);
      return svg(310, 260, g + line(X(0), Y(8.95), X(10), Y(1.45)) + [[1, 8], [3, 7], [5, 5], [7, 4], [9, 2]].map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#111"/>`).join(''), 'scatterplot with a falling line of best fit');
    },
    'satfig-four': () => {
      // each option: two lines given by their ends
      const first = [[0, 40], [40, 0]];
      const options = { A: [[[0, 0], [60, 60]], [[0, 32.5], [52, 0]]], B: [first, [[0, 52], [32.5, 0]]], C: [first, [[0, 32.5], [52, 0]]], D: [[[0, 40], [60, 40]], [[0, 32.5], [52, 0]]] };
      return svg(420, 400, Object.entries(options).map(([name, lines], i) => {
        const px = 34 + (i % 2) * 210, py = 28 + Math.floor(i / 2) * 195, { X, Y, g } = plane([0, 60, 0, 60], 10, px, py, 150, 150);
        return text(px - 24, py - 8, name + ')', 'start') + g + lines.map(([a, b]) => line(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]))).join('');
      }).join(''), 'four graphs, A to D, each with two lines');
    },
    'satfig-right': () => svg(300, 170, line(30, 135, 260, 135) + line(260, 135, 260, 20) + line(30, 135, 260, 20) + `<path d="M246 135v-14h14" fill="none" stroke="#111"/>`
      + text(18, 140, 'S') + text(272, 140, 'R') + text(262, 13, 'Q') + text(145, 153, '12') + text(150, 167, 'Note: figure not drawn to scale.', 'middle', 10), 'right triangle QRS with the right angle at R and RS equal to 12'),
    'satfig-exp': () => {
      const { X, Y, g } = plane([-2, 5, -4, 10], 2, 30, 20, 240, 220);
      const pts = Array.from({ length: 101 }, (_, i) => -2 + i * 0.07).filter(x => 7 - 2 ** x >= -4).map(x => `${X(x)} ${Y(7 - 2 ** x)}`);
      return svg(300, 260, g + `<path d="M${pts.join('L')}" fill="none" stroke="#111" stroke-width="1.8"/>`, 'falling exponential curve crossing the y-axis at 6');
    },
    // set 2
    'satfig-s2-q2': () => dotplot({ 21: 5, 22: 7, 23: 4, 24: 2, 25: 3 }, 'Mass (grams)', 'dot plot of snail masses from 21 to 25 grams'),
    'satfig-s2-q9': () => chart({ view: [-4, 5, -2, 12], curves: [x => 2 ** x], label: 'curve rising more and more steeply from left to right' }),
    'satfig-s2-q10': () => chart({ view: [-20, 20, -10, 40], step: 10, extra: (X, Y) => `<rect x="${X(-20)}" y="${Y(20)}" width="${X(20) - X(-20)}" height="${Y(-10) - Y(20)}" fill="#999" opacity=".45"/>`, curves: [() => 20], label: 'plane shaded below the horizontal line y equals 20' }),
    'satfig-s2-q13': () => svg(300, 160, line(30, 130, 270, 130) + line(30, 130, 175, 20) + line(175, 20, 270, 130) + text(64, 122, '48°') + text(237, 122, '67°') + text(176, 48, 'x°') + text(150, 154, 'Note: figure not drawn to scale.', 'middle', 11), 'triangle with angles of 48 degrees, 67 degrees and x degrees'),
    'satfig-s2-q15': () => chart({ view: [0, 12, 0, 14], curves: [x => 12 * (1 - 0.25 ** (x / 6))], dots: [[6, 9]], extra: (X, Y) => text(X(6) + 4, Y(9) + 18, '(6, 9)', 'start', 11), label: 'rising curve of height against weeks through the point 6, 9' }),
    'satfig-s2-q19': () => chart({ view: [0, 120, 0, 180], step: 30, curves: [x => 150 - 150 * x / 90], dots: [[90, 0], [0, 150]], label: 'line from 150 on the y axis to 90 on the x axis' }),
    'satfig-s2-q23': () => svg(320, 190, line(30, 30, 190, 30) + line(30, 30, 270, 150) + line(190, 30, 230, 150) + line(230, 150, 270, 150) + text(20, 26, 'W') + text(200, 26, 'X') + text(222, 164, 'Y') + text(280, 164, 'Z') + text(194, 112, 'Q', 'end') + text(150, 184, 'Note: figure not drawn to scale.', 'middle', 11), 'two segments crossing at Q with parallel sides W X and Y Z'),
    'satfig-s2-q25': () => hist([20, 25, 30, 35, 40], [6, 10, 14, 10], 'Score', 'histogram with 6, 10, 14 and 10 players in the intervals from 20 to 40'),
    // set 3
    'satfig-s3-q1': () => {
      const X = i => 70 + i * 66, Y = v => 170 - v * 4, data = [30, 20, 5, 25];
      let body = '';
      for (let v = 0; v <= 35; v += 5) body += line(44, Y(v), 300, Y(v), 1, '#ccc') + text(38, Y(v) + 3, v, 'end', 9);
      body += line(44, Y(0), 300, Y(0), 1.4) + line(44, 20, 44, Y(0), 1.4) + text(44, 14, 'Percent', 'middle', 10);
      body += data.map((v, i) => (i ? line(X(i - 1), Y(data[i - 1]), X(i), Y(v)) : '') + `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#111"/>` + text(X(i), 184, 2018 + i, 'middle', 10)).join('');
      return svg(320, 205, body + text(172, 200, 'Year made', 'middle', 11), 'line graph of percent for the years 2018 to 2021, lowest in 2020');
    },
    'satfig-s3-q2': () => chart({ view: [-8, 8, -8, 8], curves: [x => 4 - 2 * x, x => x - 5], label: 'two straight lines crossing at the point 3, negative 2', w: 240, h: 240 }),
    // set 4
    'satfig-s4-q2': () => chart({ view: [0, 14, 0, 18], curves: [x => x + 2.6], dots: [[1, 3.2], [2, 4.9], [4, 6.2], [5, 8], [7, 9.3], [8, 11.1], [10, 12.2], [12, 14.9]], label: 'scatterplot with a rising line of best fit crossing the y axis near 2.6' }),
    'satfig-s4-q3': () => chart({ view: [-8, 8, -10, 10], curves: [x => 2 * x - 4], label: 'rising line crossing the y axis at negative 4 and the x axis at 2', w: 220, h: 250 }),
    'satfig-s4-q16': () => chart({ view: [0, 80, 0, 50], step: 10, curves: [x => 40 - 2 * x / 3], dots: [[60, 0], [0, 40]], label: 'falling line from 40 on the y axis to 60 on the x axis' }),
    'satfig-s4-q26': () => svg(480, 182, text(120, 12, 'Data set A', 'middle', 12) + text(360, 12, 'Data set B', 'middle', 12) + hist([10, 20, 30, 40, 50], [3, 5, 7, 5], 'Integer', '', 0, false) + hist([20, 30, 40, 50, 60], [3, 5, 7, 5], 'Integer', '', 240, false), 'two histograms with the same bar heights, set B one interval higher'),
    // set 5
    'satfig-s5-q12': () => { const at = d => [150 + 85 * Math.cos(d * Math.PI / 180), 105 - 85 * Math.sin(d * Math.PI / 180)]; const [P, Qp, R, S] = [at(180), at(120), at(0), at(300)]; return svg(300, 225, `<circle cx="150" cy="105" r="85" fill="none" stroke="#111" stroke-width="1.8"/>` + line(...P, ...R) + line(...Qp, ...S) + text(P[0] - 11, P[1] + 4, 'P') + text(Qp[0] - 6, Qp[1] - 7, 'Q') + text(R[0] + 11, R[1] + 4, 'R') + text(S[0] + 6, S[1] + 16, 'S') + text(160, 98, 'O') + text(150, 220, 'Note: figure not drawn to scale.', 'middle', 11), 'circle with center O and diameters P R and Q S'); },
    // set 6
    'satfig-s6-q6': () => { const at = y => 200 - (y - 45) / Math.tan(63 * Math.PI / 180); return svg(300, 180, line(30, 45, 270, 45) + line(30, 125, 270, 125) + line(at(15), 15, at(160), 160) + text(282, 49, 's') + text(282, 129, 't') + text(at(15) + 10, 20, 'c') + text(at(45) - 24, 62, '117°') + text(at(125) - 20, 116, 'x°') + text(150, 176, 'Note: figure not drawn to scale.', 'middle', 11), 'two parallel lines crossed by a third line, with angles of 117 degrees and x degrees on the same side'); },
    'satfig-s6-q17': () => svg(430, 176, text(100, 12, 'Class A', 'middle', 12) + text(320, 12, 'Class B', 'middle', 12) + dotplot({ 2: 1, 3: 3, 4: 8, 5: 3, 6: 1 }, 'Markers', '', 0, false) + dotplot({ 14: 5, 15: 2, 16: 2, 17: 2, 18: 5 }, 'Markers', '', 220, false), 'two dot plots, class A bunched in the middle and class B spread to the ends'),
    // set 7
    'satfig-s7-q3': () => chart({ view: [-8, 8, -8, 8], curves: [x => 1.5 * x - 6], label: 'line that crosses the y axis below the origin and the x axis to the right of it' }),
    'satfig-s7-q11': () => chart({ view: [0, 10, 0, 20], curves: [], dots: [[1, 1.4], [2, 3.1], [3, 5.4], [4, 6.8], [5, 9.3], [6, 11], [7, 13.2], [8, 14.9], [9, 17.3]], label: 'scatterplot of nine points rising steadily from near the origin' }),
    'satfig-s7-q15': () => chart({ view: [-6, 6, -6, 6], curves: [x => 0.15 * x * (x + 4) * (x - 3)], label: 'curve that crosses the x axis three times' }),
    // set 8
    'satfig-s8-q1': () => chart({ view: [-8, 8, -2, 10], curves: [x => 0.5 * x + 3], label: 'line rising from the left that crosses the y axis at 3 and the x axis at -6' }),
    'satfig-s8-q3': () => (() => { const at = y => 200 - (y - 45) / Math.tan(56 * Math.PI / 180); return svg(300, 180, line(30, 45, 270, 45) + line(30, 125, 270, 125) + line(at(15), 15, at(160), 160) + text(282, 49, 'm') + text(282, 129, 'n') + text(at(15) + 10, 20, 't') + text(at(45) - 24, 62, '124°') + text(at(125) - 20, 116, 'x°') + text(150, 176, 'Note: figure not drawn to scale.', 'middle', 11), 'two parallel lines crossed by a third line, with angles of 124 degrees and x degrees on the same side'); })(),
    'satfig-s8-q5': () => svg(260, 190, line(40, 150, 40, 40) + line(40, 150, 200, 150) + line(40, 40, 200, 150) + line(40, 138, 52, 138, 1.2) + line(52, 138, 52, 150, 1.2) + text(26, 100, 'a') + text(120, 168, 'b') + text(132, 84, 'c') + text(130, 184, 'Note: figure not drawn to scale.', 'middle', 11), 'right triangle with legs a and b and hypotenuse c'),
    'satfig-s8-q12': () => svg(280, 190, line(30, 150, 220, 150) + line(220, 150, 220, 50) + line(30, 150, 220, 50) + line(208, 150, 208, 138, 1.2) + line(208, 138, 220, 138, 1.2) + text(18, 156, 'A') + text(230, 46, 'B') + text(230, 164, 'C') + text(232, 104, '20', 'start') + text(112, 88, '29') + text(140, 184, 'Note: figure not drawn to scale.', 'middle', 11), 'right triangle ABC with the right angle at C, side BC 20 and side AB 29'),
    'satfig-s8-q19': () => svg(500, 176, text(100, 12, 'Data set A', 'middle', 12) + text(350, 12, 'Data set B', 'middle', 12) + dotplot({ 11: 2, 12: 3, 13: 4, 14: 3, 15: 2 }, 'Value', '', 0, false) + dotplot({ 10: 4, 11: 1, 12: 1, 13: 2, 14: 1, 15: 1, 16: 4 }, 'Value', '', 220, false), 'two dot plots, set A bunched around 13 and set B spread to both ends'),
  };
  const widgets = Object.fromEntries(Object.entries(figures).map(([k, draw]) => [k, el => { el.innerHTML = draw(); }]));
  if (typeof window !== 'undefined') window.moreWidgets = Object.assign(window.moreWidgets || {}, widgets);
  if (typeof module !== 'undefined') module.exports = widgets;
})();
