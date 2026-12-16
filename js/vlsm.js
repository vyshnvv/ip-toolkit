let vsig = '';
function addRow(name = '', hosts = '', count = 1) {
  const li = document.createElement('li');
  li.innerHTML = '<label>Name (optional)<input maxlength="30" placeholder="Sales"></label><label>Hosts<input type="number" min="1" inputmode="numeric" placeholder="25"></label><label>Subnets<input type="number" min="1" max="256" inputmode="numeric"></label><button type="button" class="vdel" aria-label="Remove this size">×</button><small></small>';
  li.querySelectorAll('input').forEach((el, i) => el.value = [name, hosts, count][i]);
  $('vrows').append(li);
  return li;
}
function loadExample() {
  $('vrows').innerHTML = '';
  addRow('Staff', 25, 2); addRow('Teams', 10, 4); addRow('Links', 2, 4);
}
function saveRows() {
  persist.set('vlsm:rows', [...$('vrows').children].map(li => [...li.querySelectorAll('input')].map(i => i.value)));
}
function vlsm() {
  saveRows();
  const stop = msg => { $('vn').textContent = msg; $('vlList').innerHTML = ''; $('vbar').innerHTML = ''; vsig = ''; };
  const need = [];
  let wrong = false;
  [...$('vrows').children].forEach(li => {
    const [nm, hi, ci] = li.querySelectorAll('input'), hint = li.querySelector('small');
    const h = +hi.value, c = +ci.value;
    hint.className = ''; hint.textContent = '';
    if (hi.value === '' && !hi.validity.badInput) return;
    if (!Number.isInteger(h) || h < 1 || h > 4294967294 || !Number.isInteger(c) || c < 1 || c > 256) {
      wrong = true; hint.className = 'bad-row'; hint.textContent = 'Use whole numbers: 1 or more hosts, 1 to 256 subnets.'; return;
    }
    const size = 2 ** Math.ceil(Math.log2(h + 2));
    hint.textContent = `/${32 - Math.log2(size)}, ${fmt(size - 2)} usable each`;
    for (let i = 0; i < c; i++) need.push({ h, size, name: nm.value.trim() });
  });
  let r;
  try { r = parse($('vnet').value); } catch (e) { stop(e.message); return; }
  if (wrong) { stop('Fix the highlighted row.'); return; }
  if (!need.length) { stop('Enter a host count to see the plan.'); return; }
  if (need.length > 256) { stop('Plan up to 256 subnets at a time.'); return; }
  need.sort((a, b) => b.size - a.size || b.h - a.h);
  const total = need.reduce((t, n) => t + n.size, 0), room = 2 ** (32 - r.p);
  if (total > room) {
    const base = 32 - Math.ceil(Math.log2(total));
    stop(`Does not fit: needs ${fmt(total)} addresses, a /${r.p} has ${fmt(room)}. ${base >= 0 ? `Use a /${base} or larger block, or remove some subnets.` : 'Reduce the hosts.'}`); return;
  }
  let a = (r.addr & maskOf(r.p)) >>> 0;
  $('vlList').innerHTML = '';
  need.forEach(n => {
    const z = a + n.size - 1, c = `${ip(a)}/${32 - Math.log2(n.size)}`;
    const li = document.createElement('li');
    li.innerHTML = `<button class="val" type="button" title="Copy ${c}" data-copy="${c}"><span>${c}<small></small></span><span>${fmt(n.h)}</span><span>${ip(a + 1)} - ${ip(z - 1)}</span><span>${ip(z)}</span></button>`;
    li.querySelector('small').textContent = n.name;
    $('vlList').append(li); a = z + 1;
  });
  $('vbar').innerHTML = need.map(n => `<i style="width:${n.size / room * 100}%"></i>`).join('');
  $('vn').textContent = `${need.length} subnets use ${fmt(total)} of ${fmt(room)} addresses. ${total < room ? `Free from ${ip(a)}: ${fmt(room - total)}.` : 'No space left.'}`;
  const next = $('vlList').textContent.replace(/\s/g, '').length + ':' + need.map(n => n.size).join();
  if (next !== vsig && G && !reduce) G.from($('vbar').children, { scaleY: 0, transformOrigin: '50% 100%', duration: .35, ease: 'power3.out', stagger: { amount: .25 } });
  vsig = next;
}
$('vrows').addEventListener('input', vlsm);
$('vnet').addEventListener('input', vlsm);
$('vrows').addEventListener('click', e => {
  const b = e.target.closest('.vdel'); if (!b) return;
  b.parentElement.remove(); if (!$('vrows').children.length) addRow(); vlsm(); $('vadd').focus();
});
$('vadd').addEventListener('click', () => {
  const li = addRow(); vlsm(); li.querySelectorAll('input')[1].focus();
  if (G && !reduce) G.from(li, { y: -8, autoAlpha: 0, duration: .3, clearProps: 'all' });
});
$('vex').addEventListener('click', () => { loadExample(); vlsm(); });
$('vclear').addEventListener('click', () => { $('vrows').innerHTML = ''; addRow(); vlsm(); });
const saved = persist.get('vlsm:rows');
if (Array.isArray(saved) && saved.length) saved.forEach(r => addRow(...r)); else addRow();
vlsm();
