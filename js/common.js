/* shared: helpers, parsing, values, copy, theme, nav */
const $ = id => document.getElementById(id);
const G = window.gsap, ST = window.ScrollTrigger;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ip = n => [24,16,8,0].map(s => (n >>> s) & 255).join('.');
const maskOf = p => p ? (0xffffffff << (32 - p)) >>> 0 : 0;
const fmt = n => n.toLocaleString('en-US');

// Expose for inline scripts & other modules
window.$ = $; window.G = G; window.ST = ST; window.reduce = reduce;
window.ip = ip; window.maskOf = maskOf; window.fmt = fmt;

function parseIp(s) {
  const o = s.split('.');
  if (o.length !== 4 || o.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) throw Error(`Invalid address: ${s}`);
  return o.reduce((a, x) => a * 256 + +x, 0);
}
function parse(text) {
  const [a, m, extra] = text.trim().split(/\s*\/\s*|\s+/);
  if (!m || extra) throw Error('Enter an address with a prefix or mask, such as 10.0.0.5/24');
  let p;
  if (m.includes('.')) {
    const mask = parseIp(m);
    p = mask.toString(2).replace(/0/g, '').length;
    if (maskOf(p) !== mask) throw Error('Mask bits must be contiguous');
  } else {
    if (!/^\d{1,2}$/.test(m) || +m > 32) throw Error('Prefix must be 0 to 32');
    p = +m;
  }
  return { addr: parseIp(a), p };
}

function info(text) {
  const { addr, p } = parse(text), mask = maskOf(p), net = (addr & mask) >>> 0, bc = (net | ~mask) >>> 0;
  return { addr, p, net, bc, cidr: `${ip(net)}/${p}`, has: x => x >= net && x <= bc, edge: p < 31 && (addr === net || addr === bc) };
}

/* persistence: survives page switches and reloads */
const persist = (() => {
  try { if (localStorage.getItem('octo:v') !== '2') { localStorage.removeItem('subnet:state'); localStorage.setItem('octo:v', '2'); } } catch {}
  const K = 'subnet:state', read = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
  return {
    get: (k, d) => { const s = read(); return k in s ? s[k] : d; },
    set: (k, v) => { const s = read(); s[k] = v; try { localStorage.setItem(K, JSON.stringify(s)); } catch {} }
  };
})();
document.querySelectorAll('input[id]:not([type=range]):not([data-nopersist]), textarea[id]').forEach(el => {
  const k = 'f:' + el.id, v = persist.get(k);
  if (typeof v === 'string') el.value = v;
  el.addEventListener('input', () => persist.set(k, el.value));
});
window.persist = persist;

/* values */
const counts = new WeakMap();
window.counts = counts;
function countTo(el, v) {
  const s = counts.get(el) || { v: 0 }; counts.set(el, s);
  if (!G || reduce) { s.v = v; el.textContent = fmt(v); return; }
  G.to(s, { v, duration: .6, ease: 'power2.out', overwrite: true, onUpdate: () => { el.textContent = fmt(Math.round(s.v)); } });
}
function put(id, v) {
  const b = $(id), s = b.firstElementChild;
  b.dataset.copy = v;
  if (s.textContent === v) return;
  s.textContent = v;
  if (G && !reduce) G.fromTo(s, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .3, ease: 'power2.out', overwrite: true });
}

/* copy + toast */
let tt;
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1800); }
document.addEventListener('click', async e => {
  const b = e.target.closest('.val'); if (!b) return;
  const t = b.dataset.copy || b.textContent;
  if (!t || /^-+$/.test(t.trim())) return;
  try { await navigator.clipboard.writeText(t); toast(`Copied ${t}`); } catch { toast(`Select and copy: ${t}`); }
});

// Expose helpers
window.parseIp = parseIp;
window.parse = parse;
window.info = info;
window.countTo = countTo;
window.put = put;
window.toast = toast;
