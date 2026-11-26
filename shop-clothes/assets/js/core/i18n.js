/* I18N ENGINE — source text is Khmer. Each file in assets/js/i18n/xx.js registers DICT.xx = {khmerText: translation}. */
const DICT = {};
const LANGS = ['km', 'en'];
const KM = /[\u1780-\u17FF]/;
const KC = {};

let lang = 'km';
try { lang = localStorage.getItem('kroma_lang') || 'km'; } catch (e) {}
if (!LANGS.includes(lang)) lang = 'km';

const nextLang = () => LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
const LB = () => `<button class="lang" data-act="lang" aria-label="Language">${LANGS.map(l => `<b class="${l == lang ? 'on' : ''}">${l == 'km' ? 'KH' : l.toUpperCase()}</b>`).join('')}</button>`;
const tr = s => {
  if (lang == 'km' || !DICT[lang] || s == null) return s;
  const k = KC[lang] || (KC[lang] = Object.keys(DICT[lang]).sort((a, b) => b.length - a.length));
  return k.reduce((r, x) => r.split(x).join(DICT[lang][x]), String(s));
};

const _cf = window.confirm.bind(window);
window.confirm = m => _cf(tr(m));

let busy = false;
function tx() {
  if (lang == 'km') return;
  busy = true;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const pn = n.parentNode && n.parentNode.nodeName;
    if (pn == 'SCRIPT' || pn == 'STYLE') continue;
    if (KM.test(n.nodeValue)) {
      const v = tr(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }
  document.querySelectorAll('[placeholder],[aria-label]').forEach(e =>
    ['placeholder', 'aria-label'].forEach(a => {
      const v = e.getAttribute(a);
      if (v && KM.test(v)) e.setAttribute(a, tr(v));
    })
  );
  busy = false;
}

new MutationObserver(() => {
  if (!busy) tx();
}).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
  attributes: true,
  attributeFilter: ['placeholder', 'aria-label']
});

function applyLang(t) {
  document.documentElement.lang = lang;
  if (t && t[lang]) document.title = t[lang];
}

function setLang(l) {
  lang = l;
  try { localStorage.setItem('kroma_lang', l); } catch (e) {}
  route(true);
}
