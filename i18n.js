// EN / TH. The pages stay written in English; in Thai this swaps text using the word list in th.js and watches for text added later.
// Load order on every page: th.js, i18n.js, then shell.js (static text is translated before shell.js binds events to it).
// Never translated: code, <pre>, the typed note and its preview.
const norm = s => s.replace(/\s+/g, ' ').trim();

// look one string up; returns the input unchanged when nothing matches
function trText(s, dict = TH, res = TH_RE) {
  const k = norm(s);
  if (!k) return s;
  const sub = x => trText(x, dict, res);
  let v = Object.prototype.hasOwnProperty.call(dict, k) ? dict[k] : undefined;
  if (v === undefined) {
    const hit = res.find(([re]) => re.test(k));
    if (hit) v = k.replace(hit[0], (...m) => hit[1](sub, ...m));
    else for (const sep of [' › ', ' · ']) // breadcrumbs and page titles are joined parts
      if (v === undefined && k.includes(sep)) v = k.split(sep).map(sub).join(sep);
  }
  return v === undefined || v === k ? s : s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
}

if (typeof module !== 'undefined') module.exports = { trText };

if (typeof document !== 'undefined') {
  let LANG = null;
  try { LANG = localStorage.getItem('coder:lang'); } catch {}
  if (LANG !== 'en' && LANG !== 'th') LANG = /^th/i.test(navigator.language) ? 'th' : 'en';
  window.LANG = LANG;
  window.tr = s => LANG === 'th' ? trText(s) : s; // for text the walker cannot reach, such as canvas drawing
  window.setLang = l => { try { localStorage.setItem('coder:lang', l); } catch {} location.reload(); };
  document.documentElement.lang = LANG;

  if (LANG === 'th') {
    const ATTRS = ['title', 'data-tip', 'placeholder', 'aria-label'];
    const SKIP = 'script,style,pre,code,textarea,.npv,.glo'; // .glo shows both languages already
    const attrs = el => ATTRS.forEach(a => {
      const v = el.getAttribute(a);
      if (v) { const t = trText(v); if (t !== v) el.setAttribute(a, t); }
    });
    const text = n => { const t = trText(n.data); if (t !== n.data) n.data = t; };
    // a sentence with bold or links inside it is listed in th.js as its whole inner HTML
    // ponytail: reads innerHTML at every level; fine for pages this size, narrow it to block tags if a page ever feels slow
    const whole = el => {
      if (!el.firstElementChild) return false;
      const k = norm(el.innerHTML);
      if (!Object.prototype.hasOwnProperty.call(TH, k)) return false;
      el.innerHTML = TH[k];
      return true;
    };
    const walk = n => {
      if (n.nodeType === 3) return text(n);
      if (n.nodeType !== 1) return;
      attrs(n);
      if (n.matches(SKIP)) return;
      whole(n);
      for (const c of [...n.childNodes]) walk(c);
    };
    const skipped = n => (n.nodeType === 1 ? n : n.parentElement)?.closest(SKIP);
    walk(document.documentElement);
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'attributes') attrs(m.target);
        else if (skipped(m.target)) continue;
        else if (m.type === 'characterData') text(m.target);
        else if (whole(m.target)) [...m.target.childNodes].forEach(walk);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
}
