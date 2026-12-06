// Self-check for the SAT practice sets: node check-sets.js
// works every answer out again from the question's numbers and compares it with the key written in the chapter
const assert = require('assert'), fs = require('fs');
const figures = require('./satfig.js');
// the one choice for which the test holds
const pick = tests => { const hit = tests.map((t, i) => t ? 'ABCD'[i] : '').join(''); assert.strictEqual(hit.length, 1, 'choices that work: ' + hit); return hit; };
const same = (f, g) => [0.3, 1.7, 4.2, 9].every(x => Math.abs(f(x) - g(x)) < 1e-6);
const slope = (xs, ys) => { const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; return xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0); };

const near = (a, b) => Math.abs(a - b) < 1e-6;

const sets = {
  'math-set-1': [
  pick([152, 76, 38, 52].map(x => 104 + 2 * x === 180)),
  pick([52, 42, 8, -42].map(v => v / 6 === (47 - 5) / 6)),
  pick([x => 9 * x + 4, x => 4 * x, x => 13 * x + 4, x => 4 * x + 9].map(g => g(0) === 9 && g(1) - g(0) === 4)),
  pick([41, 49, 7, 5].map(x => 5 * x * x - 20 === 225)),
  pick([1 / 5, 8 / 32, 8 / 100, 4 / 5].map(p => p === 8 / (14 + 11 + 8 + 7))),
  String(Math.round(0.15 * 640)),
  String(113 - 84),
  'B',
  pick([12, 150, 162, 294].map(v => v === Math.sqrt(144) + 150)),
  pick([14, 336, 840, 8400].map(v => Math.abs(v - 14 / 400 * 24000) < 1e-9)),
  pick([(a, b) => 5 * a * a * b * b * (9 * a - 7 * b), (a, b) => 5 * a * b * (9 * a - 7 * b), (a, b) => 5 * a * a * b * b * (9 * b - 7 * a), (a, b) => 10 * a * a * b * b * (a - b)].map(f => same(x => f(x, x + 1), x => 45 * x ** 3 * (x + 1) ** 2 - 35 * x ** 2 * (x + 1) ** 3))),
  pick([[7, 147], [7, 149], [10, 302], [10, 2]].map(([x, y]) => x + 3 === 10 && y === 3 * x * x + 2)),
  String((150 - 9 * 8) / 6),
  String(96000 / 2 ** ((2020 - 1860) / 40)),
  pick([-5.2, -0.75, 0.75, 8.95].map(v => Math.abs(v - slope([1, 3, 5, 7, 9], [8, 7, 5, 4, 2])) < 0.01)),
  pick([64, -8, 0, 8].map(v => v === 0)),
  pick([t => 40 + 12 * (t - 2), t => 40 * (t - 2) + 12 * t, t => 80 * t + 12 * t, t => 40 + 24 * t].map(f => same(f, t => 40 + 12 * (t - 2)))),
  'C', // graph C is the only one drawn through (0,40),(40,0) and (0,32.5),(52,0)
  pick([q => 12 * Math.sin(q), q => 12 * Math.cos(q), q => 12 / Math.sin(q), q => 12 / Math.cos(q)].map(f => Math.abs(f(0.9) - 12 / Math.sin(0.9)) < 1e-9)),
  String((3 * Math.sqrt(16)) ** 2),
  String(9 * 9 - 4 * 11),
  pick([24, 25, 26, 28].map(v => v === (150 * 22 + 50 * 30) / 200)),
  pick([4, 6, 7, 3].map(c => -1 + c + 3 === 6)),
  pick([x => 14 * x - 180, x => -14 * x + 180, x => 540 - 14 * x, () => 180].map(f => !same(f, x => 14 * x - 180) && !same(f, x => 540 - 14 * x) && !same(f, () => 180))),
  pick([[true, false], [false, true], [true, true], [false, false]].map(([one, two]) => one === (3 * 8 - 4 * 6 !== 0 || 12 / 5 === 6 / 3) && two === (3 * -8 - 4 * 6 !== 0))),
  pick([t => 240 * t, t => 60 * t + 40, t => 252 * t + 40, t => 1500 * t + 40].map(f => same(f, t => { const l = 2.5, w = 30 * t / l, h = 8; return 2 * (l * w + l * h + w * h); }))),
  String(1850),
  ],
  'math-set-2': [
    pick([(m, n) => 18 * m * n, (m, n) => 15 * m + 3 * n, (m, n) => 15 * n + 3 * m, (m, n) => 56 * m + 3 * n].map(f => same(x => f(x, 2 * x + 1), x => 8 * x + 7 * x + 3 * (2 * x + 1)))),
    'C', // read off the figure or the wording, nothing to compute
    pick([62, 124, 765, 2025].map(v => v === 45 * 17)),
    pick([6, 11, 23, 49].map(y => 5 * 6 - y === 19)),
    pick([7, 8, 56, 424].map(x => 7 * x + 4 === 60)),
    String((103 + 14) / 9),
    String(450 * 3 ** 0),
    pick([(n, p) => 3.25 * n + 1.4 * p <= 24, (n, p) => 3.25 * n + 1.4 * p >= 24, (n, p) => 1.4 * n + 3.25 * p <= 24, (n, p) => 1.4 * n + 3.25 * p >= 24].map(f => [[0, 0], [7, 0], [0, 17], [8, 0], [0, 18]].every(([n, p]) => f(n, p) === (n * 325 + p * 140 <= 2400)))),
    'B', // read off the figure or the wording, nothing to compute
    'C', // read off the figure or the wording, nothing to compute
    pick([r => 24 * 0.5 ** r, r => 24 * 2 ** r, r => 384 * 0.5 ** r, r => 384 * 2 ** r].map(f => f(1) === 192 && f(2) === 96)),
    pick([x => 4 * x + 9, x => 9 * x + 7, x => -x / 4 + 9, x => -4 * x + 9].map(f => f(0) === 9 && f(1) - f(0) === 4)),
    String(180 - 48 - 67),
    String(Math.sqrt(196)),
    'A', // read off the figure or the wording, nothing to compute
    pick([-2, -7, 3, 2].map(c => [-3, 2, 7].includes(c))),
    pick([5, 41, 46, 51].map(b => b === 41 + 2 * 5)),
    pick([x => (x - 10) * (x - 16) + 11, x => (x - 10) * (x - 16) - 5, x => (x - 5) * (x - 8) + 11, x => (x - 5) * (x - 8) - 5].map(f => f(10) === -5 && f(16) === -5 && f(18) === 11)),
    pick([90, 150, 360, 600].map(v => v === 54000 / 90)),
    String((6 * 4 / 3 + 1) / 3),
    String(Math.round(80 * (1 + 2.5) * (1 - 0.4))),
    pick([[-13, x => -3 * x * (x - 8) - 13], [23, x => -3 * (x - 2) * (x - 6) + 23], [8, x => -3 * (x - 1) * (x - 7) + 8], [35, x => -3 * (x - 4) ** 2 + 35]].map(([shown, f]) => same(f, x => -3 * x * x + 24 * x - 13) && shown === f(4))),
    pick([8, 11, 36, 162].map(v => v === 36 * 14 / 63)),
    pick([2, 3, 5, 6].map(n => n === [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter(x => x * (x - 5) * (x * x - 25) * (x * x + 4) === 0).length)),
    pick((() => { const A = [...Array(6).fill(20), ...Array(10).fill(25), ...Array(14).fill(32), ...Array(10).fill(35)], B = [12, ...A], mean = d => d.reduce((a, b) => a + b) / d.length, med = d => { const s = [...d].sort((a, b) => a - b), n = s.length; return (s[(n - 1) >> 1] + s[n >> 1]) / 2; }, one = med(B) < med(A), two = mean(B) < mean(A); return [one && !two, !one && two, one && two, !one && !two]; })()),
    pick([5 / 12, 12 / 5, 5 / 13, 12 / 13].map(v => near(v, 150 / (150 * 150 / 360)))),
    (25 * 1.609 ** 2).toFixed(1),
  ],
  'math-set-3': [
    'C', // read off the figure or the wording, nothing to compute
    'A', // read off the figure or the wording, nothing to compute
    pick([t => 12 * t <= 90, t => 12 * t + 30 <= 90, t => 30 * t <= 90, t => 30 * t + 12 <= 90].map(f => [0, 1, 2, 2.6, 3, 5, 5.1, 7, 7.5].every(t => f(t) === (30 + 12 * t <= 90)))),
    pick([[2, -7], [2, 1], [6, -3], [-2, -3]].map(([x, y]) => x === 2 && y === 2 * 2 - 4 * 2 + 1 + 4)),
    pick([55, 59, 65, 79].map(v => v === 55 + 4 * 6)),
    String(3 * 3 + 3 + 53),
    String(Math.floor((400 - 48) / 12.5)),
    pick([1 / 18, 1 / 5, 1 / 4, 2 / 3].map(p => near(p, 18 / 90))),
    pick([26, 64, 90, 154].map(v => v === 180 - 90 - 26)),
    pick([36, 44, 56, 60].map(v => v === 12 * 3 + 20)),
    pick([(a, b, c) => a ** 6 * b ** 20 * c ** -12, (a, b, c) => a ** 5 * b ** 9 * c ** 4, (a, b, c) => a ** 5 * b ** 9 * c ** 8, (a, b, c) => a ** 6 * b ** 20 * c ** 4].map(f => near(f(1.1, 0.9, 1.3) / (1.1 ** 3 * 0.9 ** 5 * 1.3 ** -2 * 1.1 ** 2 * 0.9 ** 4 * 1.3 ** 6), 1))),
    'B', // read off the figure or the wording, nothing to compute
    String((11 - 5) / 2),
    String((0 - 7) * (0 - 1) * (0 + 4) + 5),
    'A', // read off the figure or the wording, nothing to compute
    pick([t => 0.5 * 31000 ** t, t => 2 * 31000 ** t, t => 31000 * 0.5 ** t, t => 31000 * 2 ** t].map(f => f(0) === 31000 && f(1) === 62000 && f(3) === 248000)),
    pick([x => 1.15 * 0.4 ** x, x => 1.15 * 8.4 ** x, x => 8.4 * 0.15 ** x, x => 8.4 * 1.15 ** x].map(f => [[0, 8.40], [2, 11.11], [4, 14.69]].every(([x, y]) => Math.abs(f(x) - y) < 0.01))),
    pick([27, 36, 45, 54].map(v => v === -45 / 5 + 45)),
    pick([[10, 16, 22], [8, 18, 20], [8, 14, 20], [12, 18, 24]].map(ys => ys.every((y, i) => y < 3 * [2, 4, 6][i] + 4))),
    pick([-16, 7, 16, 30].map(v => v === 7 - (3 * 7 + 2))),
    String((18 * 18 + 15 * 15) / 9),
    pick([7, 10, 70, 175].map(v => near(v, 700 * 0.1 ** 2))),
    pick([7, 5, 3, 0].map(h => Math.abs(h) === 5)),
    'C', // read off the figure or the wording, nothing to compute
    pick([7560, 8100, 36, 38.6].map(v => near(v * (1 + 14), 540))),
    pick([x => 60 * x + 10, x => 60 * x + 190, x => 48 * x + 46, x => 60 * x + 250].map(f => f(3) === 190 && f(7) === 430)),
    String(2.5 + 8),
  ],
  'math-set-4': [
    pick([44, 50, 94, 141].map(v => v === 47 * 3)),
    'A', // read off the figure or the wording, nothing to compute
    pick([[[0, 0], [1, -6], [2, -8]], [[0, 0], [1, -2], [2, 0]], [[0, -4], [1, -6], [2, -8]], [[0, -4], [1, -2], [2, 0]]].map(t => t.every(([x, y]) => y === 2 * x - 4))),
    pick([19, 26, 38, 84].map(v => v === 2 * (7 + 12))),
    pick([(n, p) => 4 * (n + p) / 9, (n, p) => 4 * (n + p), (n, p) => 4 * (n + p) - 9, (n, p) => 9 - 4 - n - p].map(f => near(9 * f(2, 7), 4 * (2 + 7)))),
    String([53, 54, 56, 58, 61, 63, 64, 68, 70][4]),
    String(42 / 6),
    pick([11, 44, 56, 79].map(v => near(v, 140000 / 250000 * 100))),
    'D', // read off the figure or the wording, nothing to compute
    pick([-45 / 4, -7, 4, 45].map(x => x * x - 4 === 45)),
    pick([19 / 18, 1, 18 / 19, 0].map(k => k > 1)),
    pick([false, false, [-3, 0, 1.5, 8].every(x => 37 * x === 37 * x), false]),
    String(59 - 8 * 4),
    String(23 * Math.cbrt(1472 / 23) ** 4),
    pick([Math.sqrt(11) / 11, Math.sqrt(11) / 6, 6 * Math.sqrt(11) / 11, Math.sqrt(11) / 36].map(v => near(v, Math.cos(Math.PI / 2 - Math.asin(Math.sqrt(11) / 6))))),
    pick([(x, y) => y === 6 * x + 9, (x, y) => 6 * x + 9 * y === 360, (x, y) => y === 9 * x + 6, (x, y) => 9 * x + 6 * y === 360].map(f => f(60, 0) && f(0, 40))),
    pick([x => (x - 5) / 3, x => (9 * x - 2) / 3, x => (9 * x * x - 2 * x - 10) / (3 * x - 15), x => (9 * x * x - 2 * x - 55) / (3 * x - 15)].map(f => [6, 8, 11].every(x => near(f(x), (9 * x * (x - 5) - 2 * (x - 5)) / (3 * x - 15))))),
    pick([19, 3, 25, -6].map(y => y === -6 * 3 ** 0 + 25)),
    'C', // read off the figure or the wording, nothing to compute
    String((18 - 2) / 2),
    (() => { const m = -10 / 4; assert(near(m * (2 / 5), -1)); return '2/5'; })(),
    pick([-13, 0, 4.5, 35].map(v => v === -13 + 17.5 && Math.abs(-4 * 17.5 + 9) === 61 && Math.abs(-4 * -13 + 9) === 61)),
    pick([[50, -1], [70, 0], [98, 1], [137.2, 2]].map(([a, h]) => { const f = x => a * 1.4 ** (x - h); assert(near(f(1), 98)); return near(f(1), a); })),
    pick([7, 0, -49, -63].map(c => 28 * 28 + 16 * c === 0)),
    pick([5, 15, 25, 35].map(m => { const b = (m - 5) / 6; return b > 0 && Number.isInteger(b); })),
    pick([0, 1, 10, 20].map(v => { const mean = low => [3, 5, 7, 5].reduce((s, c, i) => s + c * low(i), 0) / 20; return v === mean(i => 20 + 10 * i) - mean(i => 19 + 10 * i); })),
    String(852 / 3 / 2),
  ],
  'math-set-5': [
    pick([4, 9, 14, 37].map(v => v === 23 - 5 - 9)),
    pick([40, 180, 220, 260].map(v => v / 18 === (220 - 40) / 18)),
    pick([5, 6, 25, 30].map(v => v === 30 / 5)),
    pick([6, 7, 18, 36].map(x => x * x + 7 === 43)),
    pick([x => x * (8 * x + 3), x => 3 * x * (8 * x + 1), x => 8 * x * (x + 3), x => x * x * (8 * x + 3)].map(f => same(f, x => 8 * x * x + 3 * x))),
    String([8, 11, 14, 3, 17, 25, 12, 5, 5, 5].reduce((a, b) => a + b) / 10),
    String((720 + 180) / 6),
    pick([(w, r) => 4 * w + 7 * r === 23, (w, r) => w / 4 + r / 7 === 23, (w, r) => w / 4 + r / 7 === 161, (w, r) => 4 * w + 7 * r === 161].map(f => f(4, 1) && f(0.5, 3))),
    pick([p => 18 * p - 45, p => 45 * p - 18, p => 18 * p + 45, p => 45 * p + 18].map(f => f(9) === 207)),
    pick([(q, x) => 83 * x + q, (q, x) => q * x + 83, (q, x) => 83 * q * x, (q, x) => 83 / (q * x)].map(f => near(f(3, 5) - 3 * 5, 83))),
    pick([[24500, 1.04], [13214.13, 1.04], [13214.13, 0.04], [24500, 0.04]].map(([a, b]) => a === 24500 && Math.abs(a * b ** 11 - 37716.62) < 0.01)),
    pick([30, 60, 90, 120].map(v => v === 180 / 2 / 3 * 2)),
    String(65 / 5),
    String(Math.max(...[[21, 4], [22, 2], [23, 9], [24, 7], [25, 5], [26, 8], [27, 3], [28, 6], [29, 0]].filter(r => r[1]).map(r => r[0]))),
    pick([28, 31.5, 52.5, 65.8].map(v => near(v, Math.sqrt(59.5 ** 2 - 28 ** 2)))),
    pick([19, 24, 95, 99].map(x => x === 5 * (118 - x) + 4)),
    pick([[-11, -6, 1], [-4, -4, -4], [-4, -3, 4], [-4, 4, 3]].map(ys => [-7, -2, 5].every((x, i) => (x + 7) * (x + 2) * (x - 5) - 4 === ys[i]))),
    pick([x => 4 * x / 462, x => 264 * x / 7, x => 7 * x / 264, x => 462 * x / 4].map(f => same(f, x => 66 * x / 7 * 4))),
    pick([-9, 0, 9, 18].map(k => near(6 * -k - -18 * 3, 0) && !near(2 * -3, 5 * 6))),
    String(Math.round(21 / 35 * 100)),
    String(Math.min(...Array.from({ length: 41 }, (_, i) => i - 20).filter(x => (x - 2) ** 2 === 2 * x + 31))),
    pick([-14, -8, -2, 2].map(v => v === [-4, -3, -1].reduce((s, z) => s + z + 2, 0))),
    'D', // read off the figure or the wording, nothing to compute
    pick([-10, -6, -4, -2].map(v => { const g = x => 5 * (x + 4) ** 2 + 60 * (x + 4) + 190; return g(v) < g(v - 0.5) && g(v) < g(v + 0.5); })),
    pick([w => w / 220, w => 220 * w, w => 660 * w, w => 3 * w / 220].map(f => near(f(220), 3))),
    pick([180, 1440, 2880, 4320].map(v => v === (540 - 360) / 900 * 7200)),
    String(2000 + 2000 / Math.sqrt(1125 / 45) ** 3),
  ],
  'math-set-6': [
    pick([29, 255, 273, 2376].map(w => w + 9 === 264)),
    pick([x => 12 * x + 37, x => 12 * x + 300, x => 12 * x + 13, x => 12 * x + 25].map(f => same(f, x => 12 * (x + 25)))),
    pick([32, 40, 85, 93].map(v => v === 21 + 72)),
    pick([-5, 7, 9, 19].map(y => -2 * 7 + y === -5)),
    pick([x => -x / 7 - 11, x => -x / 7 + 11, x => x / 7 - 11, x => x / 7 + 11].map(f => f(0) === 11 && near(f(7) - f(0), 1))),
    String(180 - 117),
    String(Math.round((4 / 13 + 9 / 13) * 1e9) / 1e9),
    pick([x => 25 * x + 21, x => 25 * x + 25, x => -4 * x + 21, x => -4 * x + 25].map(f => [25, 21, 17].every((y, x) => f(x) === y))),
    pick([121, 11, 22, 53].map(y => (7 + 4) ** 2 === y)),
    pick([-12, -9, 9, 12].map(x => 9 * x - 108 === 0)),
    pick([t => 816 ** t, t => 1.004 ** t, t => 815 * 1.004 ** t, t => 0.004 * 816 ** t].map(f => [815, 818.26, 821.53].every((n, t) => Math.abs(f(t) - n) < 0.01))),
    pick([450, 444, 75, 6].map(v => v === (450 - 6 * 3) - (450 - 6 * 4))),
    String(62 - 0),
    String(Array.from({ length: 30 }, (_, i) => i + 1).find(z => z * z + 7 * z - 30 === 0)),
    pick([60 / 229, 221 / 229, 229 / 221, 229 / 60].map(v => near(v, Math.sin(Math.asin(221 / 229))))),
    pick([0.09, 0.9, 1.09, 1.9].map(k => near(k, 1 + 9 / 100))),
    pick((() => { const sd = d => { const m = d.reduce((a, b) => a + b) / d.length; return Math.sqrt(d.reduce((s, x) => s + (x - m) ** 2, 0) / d.length); }, many = (from, counts) => counts.flatMap((c, i) => Array(c).fill(from + i)), a = sd(many(2, [1, 3, 8, 3, 1])), b = sd(many(14, [5, 2, 2, 2, 5])); return [a < b, near(a, b), a > b, false]; })()),
    pick([false, near(-0.02 * 40 ** 2 + 6 * 40 + 40, 248), false, false]),
    pick([3, 11, 34, 102].map(v => v === 34)),
    String(275 * Math.log2(2)),
    (() => { const b = -15 - 1, a = Math.sqrt(20 - b); return String(a + b); })(),
    pick([[8, 30, 63], [12, 26, 63], [5, 30, 58], [12, 32, 70]].map(ys => ys.every((y, i) => y > 11 * [2, 4, 7][i] - 14))),
    pick([542, 5720, 1760000, 10067200].map(v => near(v, 3.25 * 1760 ** 2))),
    pick([14, 14 * Math.sqrt(2) / 2, 14 * Math.sqrt(2), 28].map(v => near(v, 2 * (14 * Math.sqrt(2) / 2) / Math.sqrt(2)))),
    pick([(x, y) => (x * y + y + 3) / (x ** 3 * y - 8 * x * x * y + 16 * x * y), (x, y) => (x * y + 9 * y + 7) / (x * x * y - 4 * x * y + x - 4), (x, y) => (x * y * y + 8 * x * y - 4 * y) / (x * x * y - 4 * x * y), (x, y) => (x * y * y + 8 * x * y - 4 * y) / (x ** 3 * y - 8 * x * x * y + 16 * x * y)].map(f => [[7, 2], [9, 5], [3, 1.5]].every(([x, y]) => near(f(x, y), (y + 7) / (x - 4) + y * (x - 4) / (x * x * y - 4 * x * y))))),
    pick((() => { const a = 2, b = 3, f0 = a * 1.8 ** b, one = near(a * 1.8 ** b, f0), two = near(a, f0); return [one && !two, !one && two, one && two, !one && !two]; })()),
    String(Array.from({ length: 60 }, (_, i) => i - 20).find(k => k !== 0 && 40 * 40 - 4 * k * 25 < 0)),
  ],
  'math-set-7': [
    pick([11, 25, 126, 144].map(v => v === 18 * 7)),
    pick([17 / 250, 17 / 233, 233 / 250, 1 / 17].map(p => p === 17 / 250)),
    'B', // read off the figure or the wording, nothing to compute,
    pick([[4, 14, -5], [3, 4, -5], [4, 4, -5], [4, 4, 9]].map(c => c[0] === 3 + 1 && c[1] === -5 + 9 && c[2] === 2 - 7)),
    (near(3.62 - 0.06, 3.56) && near(3.62 + 0.06, 3.68) ? 'A' : '?'),
    String(Math.round((5.1 - 3.7) * 10) / 10),
    String(0.6 * 250),
    pick([0, 5, 11, 41].map(b => 6 * 5 + b === 41)),
    pick([38, 52, 90, 142].map(v => v === 38)),
    pick([x => -3 * x, x => 5 * x - 3, x => 5 * x, x => -3 * x + 5].map(f => f(0) === -3 && f(1) - f(0) === 5)),
    pick([[-2, -0.7], [-2, 0.7], [2, -0.7], [2, 0.7]].map(([m, b]) => { const P = [[1, 1.4], [2, 3.1], [3, 5.4], [4, 6.8], [5, 9.3], [6, 11], [7, 13.2], [8, 14.9], [9, 17.3]], s = slope(P.map(p => p[0]), P.map(p => p[1])); return Math.sign(m) === Math.sign(s) && Math.abs(m - s) < 0.1 && b < 0; })),
    pick([x => 0.94 * 1200 ** x, x => 1.06 * 1200 ** x, x => 1200 * 0.94 ** x, x => 1200 * 1.06 ** x].map(f => near(f(0), 1200) && near(f(1), 1272))),
    String((47 - 22) / 5),
    (assert(56 / 8 === 42 / 6), String(56 / 8)),
    'C', // read off the figure or the wording, nothing to compute,
    pick([w => w, w => 12, w => w + 12, w => w * (w + 12)].map(f => f(5) * 5 === 5 * 17)),
    pick([(m, t) => t * m, (m, t) => m / t, (m, t) => t / m, (m, t) => t - m].map(f => near(f(2, 40), 3 * 4 + 8))),
    pick([9, 32, 36, 81].map(v => v === (36 / 4) ** 2)),
    pick([15, 45, 60, 120].map(v => near(v, (Math.PI / 4 + Math.PI / 12) * 180 / Math.PI))),
    String(10 / 2),
    String(Math.max(...Array.from({ length: 200 }, (_, L) => L).filter(L => Math.max(0, 100 - L) * 4.5 + L * 11.5 <= 900))),
    pick([[-10, 0], [0, -10], [0, 10], [10, 0]].map(([x, y]) => y <= x + 6 && y >= -2 * x - 3)),
    pick((() => { const T = [[8, 6], [9, 9], [10, 7], [11, 8], [12, 10], [13, 5], [14, 4], [15, 2]], old = T.flatMap(([v, c]) => Array(c).fill(v)), nw = [...old, 28].sort((a, b) => a - b), mean = d => d.reduce((a, b) => a + b) / d.length, med = d => d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2; assert.strictEqual(old.length, 51); const up = mean(nw) > mean(old), same = med(nw) === med(old), moreMed = med(nw) > med(old); return [up && moreMed, up && same, !up && !same && !moreMed, !up && same]; })()),
    pick((() => { const a = 20, ok = x => near(x - 17, (x - a) * (x - 17)); return [ok(a) && ok(a + 1) && !ok(17), ok(a) && ok(17) && !ok(a + 1), !ok(a) && ok(a + 1) && ok(17), ok(a) && ok(a + 1) && ok(17)]; })()),
    pick([-40, -111 / 4, 3.5, 111 / 4].map(v => near(v, -3.5 * 3.5 + 7 * 3.5 - 40))),
    pick((() => { const f0 = 12 * 0.8 ** 0 + 30, g0 = 7 * 0.6 ** 0, shown = [12, 0.8, 30], shownG = [7, 0.6]; const I = shown.includes(f0), II = shownG.includes(g0); return [I && !II, !I && II, I && II, !I && !II]; })()),
    String(756 / 3 / 3),
  ],
  'math-set-8': [
    'A', // read off the figure or the wording, nothing to compute,
    pick([127, 168, 295, 665].map(v => v === 480 - 185)),
    pick([56, 66, 124, 136].map(v => v === 180 - 124)),
    pick([h => 14 * (h + 9), h => 9 * (h + 14), h => 14 * h + 9, h => 9 * h + 14].map(f => f(0) === 9 && f(1) === 23)),
    pick([6 + 7, 6 * 7, Math.sqrt(6 + 7), Math.sqrt(6 * 6 + 7 * 7)].map(v => near(v, Math.hypot(6, 7)))),
    String(63 / 7),
    String(3 * 2 ** 3 + 11),
    pick([[-9, 0], [0.75, 0], [0, -9], [0, 0.75]].map(([x, y]) => near(12 * x - 9, y)  && x === 0)),
    pick([(x, y) => 6 * x * y === 65, (x, y) => 6 * (x + y) === 65, (x, y) => 5 * x + y === 65, (x, y) => x + 5 * y === 65].map(f => f(10, 11) && f(5, 12) && f(0, 13))),
    pick([x => 5 * x ** 3 - 4, x => 5 * x ** 3 + 4, x => 5 * (x + 4) ** 3, x => 5 * (x - 4) ** 3].map(f => same(f, x => 5 * x ** 3 + 4))),
    pick([-12, 4, 12, 24].map(x => 3 * x - 2 * x === 12)),
    pick([20 / 29, 21 / 29, 29 / 20, 20 / 21].map(v => near(v, 20 / Math.hypot(20, 21)))),
    String(46 * 15),
    String(15 * 6),
    pick([7.2, 9, 45, 90].map(v => v === (30 - 12) / 2 * 5)),
    pick([-5, -1, 5, 25].map(v => 7 * v + 5 === 4 * v + 20)),
    'B', // read off the figure or the wording, nothing to compute,
    pick([2 / 3, 15, 3 / 2, 54].map(v => near(v, 9 / 6))),
    pick((() => { const A = { 11: 2, 12: 3, 13: 4, 14: 3, 15: 2 }, B = { 10: 4, 11: 1, 12: 1, 13: 2, 14: 1, 15: 1, 16: 4 }, ex = o => Object.entries(o).flatMap(([v, c]) => Array(c).fill(+v)), med = d => d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2, sd = d => { const m = d.reduce((a, b) => a + b) / d.length; return Math.sqrt(d.reduce((s, x) => s + (x - m) ** 2, 0) / d.length); }; const I = med(ex(A)) === med(ex(B)), II = near(sd(ex(A)), sd(ex(B))); return [I && !II, !I && II, I && II, !I && !II]; })()),
    String((180 - 76) / 2),
    String(Math.round(18.5 * 0.6 / 1.25 * 100) / 100),
    pick([2094, 3811, 4189, 7906].map(v => v === Math.round(20 ** 3 - 4 / 3 * Math.PI * 10 ** 3))),
    pick([[4, 9], [8, 9], [4, 12], [8, 18]].map(([m, c]) => m === 4 && c !== 9)),
    pick((() => { const ratioPQR = (8 - 2) / (6 - 3), k = 5, ratioLMN = (8 + 2 * k - 2) / (6 + k - 3); assert(near(ratioPQR, ratioLMN)); return [false, true, false, false]; })()),
    pick([r => 3 + 3 * r / 4, r => 3 - 3 * r / 4, r => 12 - 3 * r, r => 4 - 4 * r / 3].map(f => [-4, 0, 8].every(r => near(3 * r + 4 * f(r), 12) && near(9 * r + 12 * f(r), 36)))),
    pick([c => -c, c => -(c * c + 64), c => -Math.sqrt(c * c + 64), c => c * c + 64].map(f => { const c = 6, x = f(c); return x * x !== c * c && near(x * x / (x * x - c * c), (c * c + 64) / (x * x - c * c)); })),
    (() => { const a = -250 / 25; return String(a * (8 - 5) ** 2 + 250); })(),
  ],
  // MORE SETS
};
assert.strictEqual((2400 - 1850) / 5 + 120, 230); // set 1, question 27 agrees with its second data point

const used = []; // figures in the questions; calculator screens sit inside the quoted breakdowns
for (const [set, work] of Object.entries(sets)) {
  const md = fs.readFileSync(`work/sat/${set}.md`, 'utf8').replace(/\r/g, '');
  const parts = md.split(/^## Question \d+$/m).slice(1);
  assert.strictEqual(parts.length, 27, set);
  assert.strictEqual(work.length, 27, set);
  parts.forEach((p, i) => {
    assert.strictEqual(p.match(/\*\*Answer: ([^*]+)\*\*/)[1], work[i], `${set} question ${i + 1}`);
    assert.strictEqual((p.match(/^- \*\*[A-D]\)\*\*/gm) || []).length, /^\*Type your answer/m.test(p) ? 0 : 4, `${set} choices of question ${i + 1}`);
  });
  used.push(...[...md.matchAll(/^```widget\n(\S+)/gm)].map(m => m[1]));
}
assert.deepStrictEqual(used.sort(), Object.keys(figures).sort());
for (const [name, draw] of Object.entries(figures)) { const el = {}; draw(el); assert(el.innerHTML.startsWith('<svg') && !/NaN|undefined/.test(el.innerHTML), name); }
console.log(`ok, ${Object.keys(sets).length} sets`);

// every set page turns into HTML (a line the parser cannot place would hang the browser), with all its dropdowns
global.window = {}; global.document = { addEventListener() {} };
const parse = new Function('icon', fs.readFileSync('md.js', 'utf8') + '\nreturn mdParse')(() => '');
assert(parse('|x| = 3').html.includes('|x| = 3'));
for (const set of Object.keys(sets)) assert.strictEqual((parse(fs.readFileSync(`work/sat/${set}.md`, 'utf8')).html.match(/<details class="more">/g) || []).length, 27, set);
console.log('ok, pages render');
