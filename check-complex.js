// Self-check for the Complex number chapters: node check-complex.js
// re-computes the worked answers (arithmetic, powers of i, polar form, roots, equations) so a wrong number in the lessons fails here
const assert = require('assert');
const C = (re, im = 0) => ({ re, im });
const add = (a, b) => C(a.re + b.re, a.im + b.im), mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const inv = a => { const d = a.re ** 2 + a.im ** 2; return C(a.re / d, -a.im / d); }, abs = a => Math.hypot(a.re, a.im);
const pow = (a, n) => Array.from({ length: n }).reduce(r => mul(r, a), C(1));
const cis = (r, t) => C(r * Math.cos(t), r * Math.sin(t));
const same = (a, b, m) => assert(abs(add(a, C(-b.re, -b.im))) < 1e-9, `${m}: got ${a.re} + ${a.im}i, want ${b.re} + ${b.im}i`);
const i = C(0, 1), P = Math.PI;

same(mul(C(4, 3), C(1, 2)), C(-2, 11), '(4+3i)(1+2i)');
same(mul(mul(C(3, 1), C(2, -5)), C(7, 1)), C(90, -80), '(3+i)(2-5i)(7+i)');
same(pow(C(1, 1), 4), C(-4), '(1+i)^4');
for (const [n, w] of [[10, C(-1)], [12, C(1)], [17, i], [78, C(-1)], [99, C(0, -1)], [247, C(0, -1)], [563, C(0, -1)], [2801, i], [4302, C(-1)], [2026, C(-1)]])
  same(pow(i, n % 4 + 4), w, 'i^' + n);                                  // i^n = i^(n mod 4), +4 keeps the power above 0
same(inv(C(6, 4)), C(3 / 26, -2 / 26), '1/(6+4i)');
same(mul(C(4, -3), inv(C(2, 4))), C(-2 / 10, -11 / 10), '(4-3i)/(2+4i)');
// 1 + i/(1 + i/(1 + i/(1 + i))), worked from the bottom up
let z = C(1, 1); for (let k = 0; k < 3; k++) z = add(C(1), mul(i, inv(z)));
same(z, C(4 / 3, 2 / 3), 'stack of fractions');
assert(Math.abs(abs(mul(mul(C(3, 0), i), mul(C(7, 4), C(-2, 3)))) - 39 * Math.sqrt(5)) < 1e-9, '|3i(4i+7)(3i-2)|');
assert(Math.abs(abs(pow(C(1, 1), 25)) * abs(pow(C(3, -4), 6)) / (abs(pow(C(1, -1), 33)) * abs(pow(C(4, 3), 7))) - 1 / 80) < 1e-12, '|z| of the long quotient');
// 4 in a row add to 0, and the 72-term sum
const run = (a, b) => { let s = C(0); for (let n = a; n <= b; n++) s = add(s, pow(i, n % 4 + 4)); return s; };
same(run(10, 81), C(0), 'i^10 + ... + i^81'); same(run(1, 20), C(0), 'i + ... + i^20');
// equality rows
same(mul(C(1 / 13, 21 / 13), C(2, -3)), C(5, 3), '(x+yi)(2-3i) = 5+3i');
assert(Math.abs(2 * Math.SQRT1_2 ** 2 - 1) < 1e-12 && Math.abs(2 * Math.SQRT1_2 * Math.SQRT1_2 - 1) < 1e-12, 'x = y = 1/sqrt2');
// polar form
same(cis(2, 5 * P / 6), C(-Math.sqrt(3), 1), '-sqrt3 + i'); same(cis(4 * Math.sqrt(2), 5 * P / 4), C(-4, -4), '-4-4i');
same(mul(cis(6, 5 * P / 6), cis(2, P / 3)), cis(12, 7 * P / 6), 'z1 z2'); same(mul(C(-3 * Math.sqrt(3), 3), inv(C(1, Math.sqrt(3)))), C(0, 3), 'z1 / z2 = 3i');
same(pow(C(-1, Math.sqrt(3)), 5), cis(32, 4 * P / 3), '(-1+sqrt3 i)^5');
same(pow(mul(C(Math.sqrt(3), 1), inv(C(Math.sqrt(3), -1))), 10), cis(1, 4 * P / 3), 'ratio^10');
for (const [w, n, r, t] of [[C(0, 16), 3, 16, P / 2], [cis(1, P / 3), 4, 1, P / 3], [C(5, -5 * Math.sqrt(3)), 5, 10, 5 * P / 3]])
  for (let k = 0; k < n; k++) same(pow(cis(r ** (1 / n), (t + 2 * P * k) / n), n), w, `root ${k} of order ${n}`);
for (const [a, b, w] of [[3, 4, C(2, 1)], [8, -6, C(3, -1)], [-5, -12, C(2, -3)], [-1, Math.sqrt(3), C(Math.SQRT1_2, Math.sqrt(1.5))]]) same(mul(w, w), C(a, b), `sqrt(${a}+${b}i)`);
// equations: evaluate a polynomial (coefficients high to low) at a root
const at = (co, x) => co.reduce((s, c) => add(mul(s, x), C(c)), C(0));
const zero = (co, x, m) => assert(abs(at(co, x)) < 1e-9, `${m} is not a root`);
zero([1, -1, 7, -9, -18], C(0, 3), '3i'); zero([1, -1, 7, -9, -18], C(2), '2');
zero([1, 8, 24, 26, -17, -42], C(-2, Math.sqrt(3)), '-2+sqrt3 i'); zero([1, 8, 24, 26, -17, -42], C(-3), '-3');
zero([1, 0, -7, 20, 14], C(2, Math.sqrt(3)), '2+sqrt3 i'); zero([1, 0, -7, 20, 14], C(-2 + Math.SQRT2), '-2+sqrt2');
zero([1, 2, 2, 1], C(-0.5, Math.sqrt(3) / 2), '-1/2+sqrt3/2 i'); zero([1, 2, 2, 1], C(-1), '-1');
zero([1, 0, 9, -8, 0, -72], C(-1, Math.sqrt(3)), 'x^5+9x^3-8x^2-72');
zero([1, -4, 6, -8, 9, -4, 4], i, 'i in the degree-6'); zero([1, -4, 6, -8, 9, -4, 4], C(2), '2 in the degree-6');
zero([1, 1, 1], C(-0.5, Math.sqrt(3) / 2), 'x^2+x+1'); zero([2, 3, 6], C(-3 / 4, Math.sqrt(39) / 4), '2x^2+3x+6');
console.log('ok, complex lessons');
