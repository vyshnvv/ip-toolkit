/* summary */
function summarize() {
  const stop = msg => { put('sum', '-'); $('sumn').textContent = msg; };
  let list;
  try { list = $('routes').value.split(/[\n,;]+/).map(t => t.trim()).filter(Boolean).map(info); }
  catch (e) { stop(e.message); return; }
  if (!list.length) { stop('Enter at least one network.'); return; }
  list.sort((a, b) => a.net - b.net);
  const lo = list[0].net, hi = Math.max(...list.map(n => n.bc));
  const p = Math.clz32((lo ^ hi) >>> 0), net = (lo & maskOf(p)) >>> 0, size = 2 ** (32 - p);
  let used = 0, end = -1;
  list.forEach(n => { if (n.bc > end) { used += n.bc - Math.max(n.net, end + 1) + 1; end = n.bc; } });
  put('sum', `${ip(net)}/${p}`);
  $('sumn').textContent = `Mask ${ip(maskOf(p))}. Covers ${ip(net)} to ${ip(net + size - 1)}. ${used === size ? 'Exact: no extra addresses.' : `Includes ${fmt(size - used)} addresses you did not list.`}`;
}
$('routes').addEventListener('input', summarize);
summarize();
