/* troubleshoot */
const modes = {
  same: ['Host A', 'e.g. 192.168.1.60/26', 'Host B', 'e.g. 192.168.1.70/26'],
  gw: ['PC address', 'e.g. 10.0.5.10/24', 'Default gateway', 'e.g. 10.0.6.1'],
  lap: ['Interface 1', 'e.g. 192.168.1.1/25', 'Interface 2', 'e.g. 192.168.1.100/25']
};
let mode;
const sv = persist.get('check') || { m: 'same', v: {} };
function check() {
  sv.m = mode; sv.v[mode] = [$('ca').value, $('cb').value]; persist.set('check', sv);
  const say = (v, n) => { $('cv').textContent = v; $('cn').textContent = n; };
  if (!$('ca').value.trim() || !$('cb').value.trim()) { say('Enter both addresses', 'Fill in both fields to see the result.'); return; }
  try {
    const a = info($('ca').value);
    if (mode === 'gw') {
      const g = parseIp($('cb').value.trim());
      if (a.edge) say('Invalid PC address', `${ip(a.addr)} is the network or broadcast address of ${a.cidr}.`);
      else if (!a.has(g)) say('Gateway unreachable', `${ip(g)} is outside ${a.cidr}, so the PC cannot send traffic to it.`);
      else if (g === a.addr || (a.p < 31 && (g === a.net || g === a.bc))) say('Invalid gateway', 'It must be a usable address other than the PC address.');
      else say('Gateway is valid', `${ip(g)} is inside ${a.cidr}. If internet access still fails, check the router, routes and DNS.`);
      return;
    }
    const b = info($('cb').value);
    if (mode === 'lap') {
      const hit = a.net <= b.bc && b.net <= a.bc;
      say(hit ? 'Subnets overlap' : 'No overlap', `Interface 1 is in ${a.cidr}, interface 2 is in ${b.cidr}.${hit ? ' A router needs a separate range on each interface.' : ''}`);
      return;
    }
    const where = `Host A is in ${a.cidr}, Host B is in ${b.cidr}.`;
    if (a.edge || b.edge) say('Invalid host address', `One address is a network or broadcast address. ${where}`);
    else if (a.addr === b.addr) say('Address conflict', 'Both hosts use the same address.');
    else if (a.has(b.addr) && b.has(a.addr)) say('Direct, no router', a.p === b.p ? where : `${where} The masks differ; make them match.`);
    else say('Router needed', `${where}${a.has(b.addr) || b.has(a.addr) ? ' Only one side sees the other as local; fix the mask.' : ''}`);
  } catch (e) { say('Check the input', e.message); }
}
function setMode(m) {
  if (mode) sv.v[mode] = [$('ca').value, $('cb').value];
  mode = m;
  const d = modes[m], v = sv.v[m] || ['', ''];
  $('cal').textContent = d[0]; $('cbl').textContent = d[2]; $('ca').value = v[0]; $('cb').value = v[1]; $('ca').placeholder = d[1]; $('cb').placeholder = d[3];
  document.querySelectorAll('.modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
  check();
  if (G && !reduce) G.fromTo('#cv', { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .3, overwrite: true });
}
document.querySelector('.modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
['ca', 'cb'].forEach(id => $(id).addEventListener('input', check));
setMode(sv.m in modes ? sv.m : 'same');
