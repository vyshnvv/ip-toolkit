/* bit map */
$('octets').innerHTML = [0,1,2,3].map(() => `<div class="oct"><div class="cells">${'<i></i>'.repeat(8)}</div><b class="dec"></b></div>`).join('');
const cells = [...document.querySelectorAll('.cells i')], decs = [...document.querySelectorAll('.dec')];
let prev = -1;

function paint(addr, p) {
  const b = addr.toString(2).padStart(32, '0');
  cells.forEach((c, i) => { c.textContent = b[i]; c.className = i < p ? 'n' : ''; });
  decs.forEach((d, k) => d.textContent = (addr >>> (24 - 8 * k)) & 255);
  $('nb').textContent = p; $('hb').textContent = 32 - p;
  $('plen').value = p; $('plen').style.setProperty('--fill', p / 32 * 100 + '%'); $('plabel').textContent = '/' + p;
  if (G && !reduce && prev >= 0 && prev !== p) {
    const lo = Math.min(prev, p), hi = Math.max(prev, p);
    G.killTweensOf(cells); G.set(cells, { scale: 1, autoAlpha: 1 });
    G.fromTo(cells.slice(lo, hi), { scale: .5, autoAlpha: .4 },
      { scale: 1, autoAlpha: 1, duration: .4, ease: 'back.out(2)', stagger: { each: .012, from: p > prev ? 'start' : 'end' } });
  }
  prev = p;
}

function blank() {
  $('addr').setAttribute('aria-invalid', 'false'); $('addrErr').textContent = ''; document.body.classList.remove('bad');
  ['r-type','r-net','r-mask','r-wild','r-bc','r-range','r-use'].forEach(id => {
    const b = $(id), s = b.firstElementChild;
    if (G) G.killTweensOf(counts.get(s));
    b.dataset.copy = ''; s.textContent = '-';
  });
  cells.forEach(c => { c.textContent = ''; c.className = ''; }); decs.forEach(d => d.textContent = '-');
  $('nb').textContent = '-'; $('hb').textContent = '-'; $('plabel').textContent = '/-';
  $('plen').disabled = true; $('plen').value = 0; $('plen').style.setProperty('--fill', '0%'); prev = -1;
}
function run() {
  if ($('addr').value.trim() === '') { blank(); return false; }
  $('plen').disabled = false;
  let r;
  try { r = parse($('addr').value); }
  catch (e) {
    const fresh = $('addr').getAttribute('aria-invalid') !== 'true';
    $('addr').setAttribute('aria-invalid', 'true'); $('addrErr').textContent = e.message; document.body.classList.add('bad');
    if (fresh && G && !reduce) G.fromTo('#addr', { x: -5 }, { x: 0, duration: .5, ease: 'elastic.out(1,.25)', clearProps: 'x' });
    return false;
  }
  $('addr').setAttribute('aria-invalid', 'false'); $('addrErr').textContent = ''; document.body.classList.remove('bad');
  const { addr, p } = r, mask = maskOf(p), net = (addr & mask) >>> 0, bc = (net | ~mask) >>> 0, p2p = p >= 31;
  const use = p2p ? bc - net + 1 : bc - net - 1;
  put('r-type', p === 32 ? 'Single host' : p === 31 ? 'Point-to-point host' : addr === net ? 'Network ID' : addr === bc ? 'Broadcast' : 'Usable host');
  put('r-net', `${ip(net)}/${p}`); put('r-mask', ip(mask)); put('r-wild', ip(~mask >>> 0));
  put('r-bc', p2p ? 'None' : ip(bc));
  put('r-range', `${ip(p2p ? net : net + 1)} - ${ip(p2p ? bc : bc - 1)}`);
  $('r-use').dataset.copy = use; countTo($('r-use').firstElementChild, use);
  paint(addr, p);
  return true;
}

let sig = '';
function clearSplit(msg) { $('sn').textContent = msg; $('seg').innerHTML = ''; $('splitList').innerHTML = ''; ['s-p', 's-m', 's-b', 's-u'].forEach(id => $(id).textContent = '-'); sig = ''; }
let splitTl, picked = persist.get('picked');
function animSplit() {
  if (!G || reduce) return;
  const bars = [...$('seg').children], rows = [...$('splitList').children];
  splitTl?.kill();
  G.set([...bars, ...rows], { clearProps: 'transform,opacity,visibility' });
  splitTl = G.timeline({ defaults: { ease: 'power3.out' } })
    .from(bars, { scaleY: 0, transformOrigin: '50% 100%', duration: .4, stagger: { amount: .35 } })
    .from(rows.slice(0, 12), { x: -12, autoAlpha: 0, duration: .3, stagger: .04, clearProps: 'all' }, '<.1');
}
function split() {
  $('masks').hidden = true;
  if ($('addr').value.trim() === '') { clearSplit('Enter an address above to split it.'); return; }
  let r;
  try { r = parse($('addr').value); } catch { clearSplit('Fix the address above.'); return; }
  const n = +$('count').value;
  document.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n));
  if (!Number.isInteger(n) || n < 1) { clearSplit('Enter 1 or more subnets.'); return; }
  const { addr, p } = r, bits = Math.ceil(Math.log2(n));
  let np = p + bits;
  if (np > 32) { clearSplit(`A /${p} cannot be split into ${fmt(n)} subnets.`); return; }
  const h = +$('need').value;
  let fit = '';
  if ($('need').value !== '' || $('need').validity.badInput) {
    if (!Number.isInteger(h) || h < 1) { clearSplit('Enter 1 or more hosts per subnet, or leave it empty.'); return; }
    const max = 32 - Math.ceil(Math.log2(h + 2));
    if (np > max) {
      const base = max - bits;
      clearSplit(`No mask fits: a /${p} cannot hold ${fmt(n)} subnets with ${fmt(h)} hosts each. ${base >= 0 ? `Start with a /${base} or larger block, or use VLSM if only some subnets need that many hosts.` : 'Reduce the subnets or hosts.'}`);
      return;
    }
    const min = np;
    if (picked >= min && picked <= max) np = picked;
    if (max > min) {
      $('masks').hidden = false;
      const key = `${min}-${max}`;
      if ($('masks').dataset.key !== key) {
        $('masks').dataset.key = key;
        $('masks').innerHTML = '<span>Valid masks</span>' + Array.from({ length: max - min + 1 }, (_, i) => `<button type="button" data-p="${min + i}">/${min + i}</button>`).join('');
      }
      $('masks').querySelectorAll('button').forEach(m => m.setAttribute('aria-pressed', +m.dataset.p === np));
      fit = `/${min} leaves the most room for hosts, /${max} for subnets. `;
    } else fit = `Only /${np} meets both requirements. `;
  }
  const net = (addr & maskOf(p)) >>> 0, size = 2 ** (32 - np), total = 2 ** (np - p), shown = Math.min(total, 64);
  $('sn').textContent = `${fit}${fmt(total)} subnets, borrowed bits: ${np - p}${total !== n ? `, ${fmt(n)} needed` : ''}${total > shown ? `. First ${shown} shown` : ''}. Select a row to copy it.`;
  [['s-p', '/' + np], ['s-m', ip(maskOf(np))], ['s-b', fmt(size)], ['s-u', fmt(np >= 31 ? size : size - 2)]].forEach(([id, v]) => {
    const el = $(id); if (el.textContent === v) return; el.textContent = v;
    if (G && !reduce) G.fromTo(el, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .3, overwrite: true });
  });
  const next = `${net}/${np}/${shown}`;
  if (next === sig) return;
  const first = sig === ''; sig = next;
  $('seg').innerHTML = '<i></i>'.repeat(shown);
  $('splitList').innerHTML = Array.from({ length: shown }, (_, i) => {
    const c = `${ip(net + i * size)}/${np}`;
    const a = net + i * size, z = a + size - 1;
    const range = np === 32 ? ip(a) : np === 31 ? `${ip(a)} - ${ip(z)}` : `${ip(a + 1)} - ${ip(z - 1)}`;
    return `<li><button class="val" type="button" title="Copy ${c}" data-copy="${c}" data-i="${i}"><span>${c}</span><span>${range}</span><span>${np >= 31 ? 'None' : ip(z)}</span></button></li>`;
  }).join('');
  if (!first) animSplit();
}

const hl = (e, on) => {
  const b = e.target.closest('#splitList .val, #seg i'); if (!b) return;
  const i = [...(b.matches('i') ? $('seg').children : $('splitList').children)].indexOf(b.matches('i') ? b : b.parentElement);
  $('seg').children[i]?.classList.toggle('on', on);
  $('splitList').children[i]?.firstElementChild.classList.toggle('on', on);
};
['splitList', 'seg'].forEach(id => {
  $(id).addEventListener('pointerover', e => hl(e, true));
  $(id).addEventListener('pointerout', e => hl(e, false));
});
$('splitList').addEventListener('focusin', e => hl(e, true));
$('splitList').addEventListener('focusout', e => hl(e, false));
$('seg').addEventListener('click', e => {
  const i = [...$('seg').children].indexOf(e.target), li = $('splitList').children[i];
  if (li) $('splitList').scrollTo({ top: li.offsetTop - $('splitList').offsetTop, behavior: reduce ? 'auto' : 'smooth' });
});
document.querySelector('.chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (b) { $('count').value = b.dataset.n; $('count').dispatchEvent(new Event('input')); }
});

$('addr').addEventListener('input', () => { run(); split(); });
$('plen').addEventListener('input', () => {
  const a = $('addr').value.trim().split(/[\s/]/)[0];
  $('addr').value = `${a}/${$('plen').value}`; $('addr').dispatchEvent(new Event('input'));
});
$('count').addEventListener('input', split);
$('need').addEventListener('input', split);
$('masks').addEventListener('click', e => {
  const m = e.target.closest('button'); if (m) { picked = +m.dataset.p; persist.set('picked', picked); split(); }
});
run(); split();

/* motion */
if (G) {
  if (ST) G.registerPlugin(ST);
  G.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    G.timeline({ defaults: { ease: 'power3.out' } })
      .from('.in', { yPercent: 115, duration: .9, stagger: .12 })
      .from('.lede > *', { y: 16, autoAlpha: 0, duration: .6, stagger: .08 }, '-=.5')
      .from('.panel', { y: 36, autoAlpha: 0, duration: .8 }, '-=.45')
      .from('.cells i', { scale: 0, duration: .45, ease: 'back.out(2)', stagger: { amount: .6 } }, '-=.4');

    const words = ['subnets', 'hosts', 'prefixes', 'masks', 'ranges'], sw = $('swap'), word = $('word'), pb = $('pause');
    let i = 0;
    const loop = G.timeline({ repeat: -1, repeatDelay: 2.2, delay: 2.5 })
      .to(word, { yPercent: -120, duration: .3, ease: 'power3.in' })
      .call(() => {
        const w0 = sw.offsetWidth; word.textContent = words[++i % words.length];
        G.set(sw, { width: 'auto' }); const w1 = sw.offsetWidth;
        G.fromTo(sw, { width: w0 }, { width: w1, duration: .4, ease: 'power3.inOut', clearProps: 'width' });
      })
      .fromTo(word, { yPercent: 120 }, { yPercent: 0, duration: .45, ease: 'power3.out' });
    const toggle = () => {
      const p = !loop.paused(); loop.paused(p);
      pb.setAttribute('aria-pressed', p); pb.firstElementChild.textContent = p ? 'Play headline' : 'Pause headline';
    };
    pb.hidden = false; pb.addEventListener('click', toggle);

    const panel = document.querySelector('.panel'), fine = matchMedia('(pointer: fine)').matches;
    const at = e => { const r = panel.getBoundingClientRect(); return { '--gx': e.clientX - r.left + 'px', '--gy': e.clientY - r.top + 'px' }; };
    const enter = e => {
      G.set(panel, at(e)); panel.classList.add('lit');
      G.to(panel, { y: -3, boxShadow: '0 22px 44px -22px rgba(0,0,0,.35)', duration: .45, ease: 'power3.out', overwrite: 'auto' });
    };
    const leave = () => {
      panel.classList.remove('lit');
      G.to(panel, { y: 0, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: .5, ease: 'power3.out', overwrite: 'auto' });
    };
    const move = e => G.to(panel, { ...at(e), duration: .7, ease: 'power3.out', overwrite: 'auto' });
    if (fine) { panel.addEventListener('pointerenter', enter); panel.addEventListener('pointermove', move); panel.addEventListener('pointerleave', leave); }

    if (ST) ST.create({ trigger: '#splitcard', start: 'top 80%', once: true, onEnter: animSplit });

    return () => {
      pb.hidden = true; pb.removeEventListener('click', toggle);
      panel.removeEventListener('pointerenter', enter); panel.removeEventListener('pointermove', move); panel.removeEventListener('pointerleave', leave); panel.classList.remove('lit');
      word.textContent = 'subnets';
    };
  });
}
