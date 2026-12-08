// Self-check for the Git walkthrough: node check-gitflow.js
// every step of every story draws, and no picture shows a branch or a parent that is not there
const assert = require('assert'), fs = require('fs');
const window = {};
new Function('window', fs.readFileSync('widgets3.js', 'utf8'))(window);
const { stories, state } = window.moreWidgets.gitflow;
const { TH } = new Function(fs.readFileSync('th.js', 'utf8') + '\nreturn { TH };')();

const parts = {};
const el = { querySelector: s => parts[s] ||= { querySelectorAll: () => [] } };
window.moreWidgets.gitflow(el);

let total = 0;
stories.forEach((story, k) => {
  parts['#gf-c'].onclick({ target: { closest: () => ({ dataset: { i: String(k) } }) } });
  assert(parts['#gf-prev'].disabled, story.name + ': < is off on the first step');
  story.steps.forEach(([cmd, say], n) => {
    const where = `${story.name} step ${n + 1}`, s = state(story, n);
    for (const [ids, labels] of [[s.gh, s.ghl], [s.pc + s.ghost, s.pcl]]) {
      for (const id of ids) for (const p of story.commits[id][3]) assert(ids.includes(p), `${where}: ${id} has no parent ${p}`);
      for (const [name, id] of Object.entries(labels)) assert(ids.includes(id), `${where}: ${name} points to nothing`);
    }
    assert(s.on in s.pcl, `${where}: on a branch that does not exist`);
    assert.strictEqual(parts['#gf-o'].textContent, cmd, where);
    assert(!/NaN|undefined/.test(parts['#gf-s'].innerHTML), where + ': broken picture');
    assert(TH[say], where + ': no Thai');
    // no label may sit on another label or on a commit dot (text width is estimated from its length)
    const svg = parts['#gf-s'].innerHTML;
    const texts = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="([\d.]+)"[^>]*>([^<]*)</g)].map(([, x, y, a, f, t]) => {
      const w = t.length * f * 0.55, left = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : +x;
      return { t, l: left, r: left + w, top: y - f * 0.8, bot: +y + f * 0.2 };
    });
    const dots = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(([, x, y, r]) => ({ l: +x - +r, r: +x + +r, top: +y - +r, bot: +y + +r }));
    const hit = (a, b) => a.l < b.r && b.l < a.r && a.top < b.bot && b.top < a.bot;
    texts.forEach((a, i) => {
      texts.slice(i + 1).forEach(b => assert(!hit(a, b), `${where}: "${a.t}" overlaps "${b.t}"`));
      if (a.t.length > 1) dots.forEach(d => assert(!hit(a, d), `${where}: "${a.t}" overlaps a commit`));
    });
    total++;
    parts['#gf-next'].onclick();
  });
  assert(parts['#gf-next'].disabled, story.name + ': > is off on the last step');
  parts['#gf-l'].onclick({ target: { closest: () => ({ dataset: { i: '1' } }) } });
  assert.strictEqual(parts['#gf-o'].textContent, story.steps[1][0], 'a command button opens its step');
  assert.strictEqual(parts['#gf-l'].innerHTML.split('<button').length - 1, story.steps.length, 'one button for every command');
  parts['#gf-l'].onclick({ target: { closest: () => ({ dataset: { i: String(story.steps.length - 1) } }) } });
  parts['#gf-prev'].onclick();
  assert.strictEqual(parts['#gf-o'].textContent, story.steps.at(-2)[0], '< goes back');
});
console.log(`ok, git walkthrough, ${total} steps`);
