function forHosts() {
  const input = $('hosts'), n = +input.value, ok = input.value !== '' && Number.isInteger(n) && n >= 1 && n <= 4294967294;
  const blank = input.value === '';
  input.setAttribute('aria-invalid', String(!ok && !blank));
  if (!ok) {
    const msg = blank ? 'Enter how many hosts you need.' : 'Enter 1 to 4,294,967,294 hosts.';
    $('hp').textContent = '/--'; put('hm', '--'); if (G) G.killTweensOf(counts.get($('hu')));
    $('hu').textContent = '--'; $('hnote').textContent = msg; $('meter').setAttribute('aria-label', msg); meter(0); return;
  }
  let bits = 1; while (2 ** bits - 2 < n) bits++;
  const p = 32 - bits, cap = 2 ** bits - 2;
  $('hp').textContent = '/' + p; put('hm', ip(maskOf(p))); countTo($('hu'), cap);
  const msg = `${fmt(n)} of ${fmt(cap)} usable addresses used (${Math.round(n / cap * 100)}%).`;
  $('hnote').textContent = msg; $('meter').setAttribute('aria-label', msg); meter(n / cap);
}
function meter(v) {
  if (G) G.to('#bar', { scaleX: v, duration: reduce ? 0 : .5, ease: 'power3.out', overwrite: true });
  else $('bar').style.transform = `scaleX(${v})`;
}

$('hosts').addEventListener('input', forHosts);
forHosts();

if (G && !reduce) {
  G.from('#hostcard', { y: 16, autoAlpha: 0, duration: .5, ease: 'power3.out', clearProps: 'all' });
  G.from('#hostcard .big', { y: 12, autoAlpha: 0, duration: .5, delay: .15, ease: 'power3.out', clearProps: 'all' });
}
