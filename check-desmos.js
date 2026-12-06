// Self-check for the calculator screens: node check-desmos.js
// every marked point lies on a drawn curve, every screen draws without broken numbers, every lesson uses a screen that exists
const assert = require('assert'), fs = require('fs');
const { widgets, scenes, tex } = require('./desmos.js');

assert.strictEqual(tex('x_1^{2}'), '<i>x</i><sub>1</sub><sup>2</sup>');
assert(tex('Q{x|80}').includes('<span class="dzf"><span><i>x</i></span><span>80</span></span>'));

for (const [name, s] of Object.entries(scenes)) {
  const p = Object.fromEntries(s.rows.filter(r => r[0] === 's').map(r => [r[1], r[4]]));
  const call = v => typeof v === 'function' ? v(p) : v || [];
  const curves = (s.plot || []).filter(g => !g.shade);
  const on = ([x, y]) => curves.some(g => Math.abs(g.y ? g.y(x, p) - y : g.F(x, y, p)) < 1e-6);
  const marked = call(s.dots).concat(name === 'dz-point' || name === 'dz-ineq2' || name === 'dz-circle2' || name === 'dz-list' || name === 'dz-s1-q15' || s.approx /* rounded table values, or points meant to be off the line */ ? [] : (s.points || []).flatMap(g => call(g.at)));
  for (const d of marked) assert(on(d), `${name}: point ${d.slice(0, 2)} is not on a curve`);
  let html = '';
  widgets[name]({ set innerHTML(v) { html = v; }, querySelectorAll: () => [] });
  assert(!/NaN|undefined|Infinity/.test(html), name + ' draws a broken value');
  assert(!curves.length || /<path d="M/.test(html), name + ' draws no curve');
}

// the written PARAMETERS of the x, y, z systems really solve them
for (const name of ['dz-sys3', 'dz-sys2', 'dz-s1-q7']) {
  const [, , text, params] = scenes[name].rows[0];
  const v = Object.fromEntries(params.map(t => t.split('=')));
  const [left, right] = text.split('~').map(s => s.slice(1, -1).split(','));
  const value = side => new Function('a', 'b', 'c', 'return ' + side.replace(/(\d)([abc])/g, '$1*$2'))(+v.a, +v.b, +v.c);
  assert.deepStrictEqual(left.map(value), right.map(Number), name);
}

const used = new Set();
const pages = ['content/sat', 'work/sat'].flatMap(d => fs.readdirSync(d).map(f => d + '/' + f));
for (const f of pages) for (const [, n] of fs.readFileSync(f, 'utf8').matchAll(/```widget\r?\n(?:> )?(dz-\S+)/g)) { assert(scenes[n], `${f}: no screen ${n}`); used.add(n); }
assert.deepStrictEqual(Object.keys(scenes).filter(k => !used.has(k)), [], 'screens no lesson shows');
console.log(`ok, ${used.size} screens`);
