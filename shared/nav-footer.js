/* Shared nav & footer builder — injects into [data-nav] and [data-footer] */
const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false">
<symbol id="i-calc" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M5.5 1.25h13A4.25 4.25 0 0 1 22.75 5.5v13a4.25 4.25 0 0 1-4.25 4.25h-13A4.25 4.25 0 0 1 1.25 18.5v-13A4.25 4.25 0 0 1 5.5 1.25ZM6 5.5h12v4H6zM6 12h3.5v3H6zm4.25 0h3.5v3h-3.5zM14.5 12H18v3h-3.5zM6 16.5h3.5V19H6zm4.25 0h3.5V19h-3.5zm4.25 0H18V19h-3.5z"/></symbol>
<symbol id="i-hosts" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M5.5 1.25h13A4.25 4.25 0 0 1 22.75 5.5v13a4.25 4.25 0 0 1-4.25 4.25h-13A4.25 4.25 0 0 1 1.25 18.5v-13A4.25 4.25 0 0 1 5.5 1.25ZM5.5 6h13v4.5h-13zM5.5 13.5h13V18h-13zM8.5 7.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM8.5 14.75a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.25a10.75 10.75 0 1 0 0 21.5 10.75 10.75 0 0 0 0-21.5ZM10.4 16.1 6.9 12.6l1.4-1.4 2.1 2.1 5.3-5.3 1.4 1.4z"/></symbol>
<symbol id="i-summary" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.25a10.75 10.75 0 1 0 0 21.5 10.75 10.75 0 0 0 0-21.5ZM6.5 7.5h11v2h-11zm2 3.75h7v2h-7zm2 3.75h3v2h-3z"/></symbol>
<symbol id="i-ipv6" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.25a10.75 10.75 0 1 0 0 21.5 10.75 10.75 0 0 0 0-21.5ZM9 7.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM15 7.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM9 13.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM15 13.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z"/></symbol>
<symbol id="i-vlsm" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M5.5 1.25h13A4.25 4.25 0 0 1 22.75 5.5v13a4.25 4.25 0 0 1-4.25 4.25h-13A4.25 4.25 0 0 1 1.25 18.5v-13A4.25 4.25 0 0 1 5.5 1.25ZM6 6.5h12v3H6zm0 5h8v3H6zm0 5h4.5v3H6z"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.25a10.75 10.75 0 1 0 0 21.5 10.75 10.75 0 0 0 0-21.5ZM7 11h7.2l-2.6-2.6L13 7l5 5-5 5-1.4-1.4 2.6-2.6H7z"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><path d="M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"/><rect x="11" y="1.5" width="2" height="3.5" rx="1"/><rect x="11" y="19" width="2" height="3.5" rx="1"/><rect x="11" y="1.5" width="2" height="3.5" rx="1" transform="rotate(90 12 12)"/><rect x="11" y="19" width="2" height="3.5" rx="1" transform="rotate(90 12 12)"/><rect x="11" y="1.5" width="2" height="3.5" rx="1" transform="rotate(45 12 12)"/><rect x="11" y="19" width="2" height="3.5" rx="1" transform="rotate(45 12 12)"/><rect x="11" y="1.5" width="2" height="3.5" rx="1" transform="rotate(135 12 12)"/><rect x="11" y="19" width="2" height="3.5" rx="1" transform="rotate(135 12 12)"/></symbol>
</svg>`;
const ic = (i, c = 'ic') => `<svg class="${c}" aria-hidden="true"><use href="#i-${i}"/></svg>`;
const pages = [
  { href: 'index.html', label: 'Calculator', id: 'calc', icon: 'calc' },
  { href: 'hosts.html', label: 'Hosts', id: 'hosts', icon: 'hosts' },
  { href: 'check.html', label: 'Check', id: 'check', icon: 'check' },
  { href: 'summary.html', label: 'Summary', id: 'summary', icon: 'summary' },
  { href: 'ipv6.html', label: 'IPv6', id: 'ipv6', icon: 'ipv6' },
  { href: 'vlsm.html', label: 'VLSM', id: 'vlsm', icon: 'vlsm' }
];

const octoMark = `<svg class="mark" viewBox="90 65 420 390" fill="none" stroke-linecap="round" aria-hidden="true" focusable="false">
<g stroke="#ee4b1f" stroke-width="22"><path d="M197 240C197 300 170 320 125 300"/><path d="M226 250C226 320 210 360 160 362"/><path d="M255 250C255 330 255 385 213 402"/><path d="M284 250V360C284 390 273 408 258 418"/><g transform="matrix(-1 0 0 1 600 0)"><path d="M197 240C197 300 170 320 125 300"/><path d="M226 250C226 320 210 360 160 362"/><path d="M255 250C255 330 255 385 213 402"/><path d="M284 250V360C284 390 273 408 258 418"/></g></g>
<path d="M186 260V200C186 130 233 85 300 85S414 130 414 200V260Z" fill="#ee4b1f"/>
<g fill="#fff"><circle cx="262" cy="190" r="23"/><circle cx="338" cy="190" r="23"/></g><g fill="#2a1206"><circle cx="262" cy="190" r="12"/><circle cx="338" cy="190" r="12"/></g><g fill="#fff"><circle cx="266" cy="185" r="4"/><circle cx="342" cy="185" r="4"/></g></svg>`;

const navHTML = `
<a class="brand" href="index.html" aria-label="Octo home">${octoMark}<strong>Octo</strong></a>
<div class="nr">
  <div class="links" id="navlinks">
    <span class="ind" aria-hidden="true"></span>
    ${pages.map(p => `<a href="${p.href}" data-page="${p.id}">${ic(p.icon)}<span>${p.label}</span></a>`).join('')}
  </div>
  <button class="theme" id="theme" type="button" aria-label="Switch to dark mode">
    ${ic('moon', 'moon')}${ic('sun', 'sun')}
  </button>
  <button class="burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navlinks"><span></span><span></span></button>
</div>`;

const footerHTML = () => `
<div class="fin">
  <a class="brand" href="index.html" aria-label="Octo home">${octoMark}<strong>Octo</strong></a>
  <ul aria-label="Footer">${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}<li><a href="https://github.com/vyshnvv/subnet-calculator" target="_blank" rel="noopener">GitHub<span class="vh"> (opens in a new tab)</span></a></li></ul>
  <span>Made by vyzz \u00b7 \u00a9 ${new Date().getFullYear()}</span>
</div>`;

function initFooterReveal(footer) {
  // main reserves space equal to footer height; keyboard focus on hidden footer scrolls it into view
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--fh', footer.offsetHeight + 'px');
    requestAnimationFrame(() => window.ST?.refresh());
  }).observe(footer);
  footer.addEventListener('focusin', () => scrollTo(0, document.documentElement.scrollHeight));
}

function injectNavFooter(currentPageId, skipTarget) {
  const navHost = document.querySelector('[data-nav]');
  const footerHost = document.querySelector('[data-footer]');
  const skipLink = document.querySelector('.skip');

  if (navHost) {
    navHost.innerHTML = navHTML;
    navHost.querySelector(`[data-page="${currentPageId}"]`)?.setAttribute('aria-current', 'page');
  }
  if (footerHost) { footerHost.innerHTML = footerHTML(); initFooterReveal(footerHost); }
  if (!document.getElementById('i-calc')) document.body.insertAdjacentHTML('afterbegin', SPRITE);
  if (skipLink && skipTarget) skipLink.href = skipTarget;

  // Re-initialize theme toggle & nav pill (they were in common.js init)
  initThemeToggle();
  initNavPill();
  initMenu();
}

function initThemeToggle() {
  const root = document.documentElement;
  const tb = document.getElementById('theme');
  if (!tb) return;
  const syncTheme = () => tb.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  tb.onclick = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!window.reduce) { root.classList.add('tx'); setTimeout(() => root.classList.remove('tx'), 400); }
    root.dataset.theme = next; syncTheme();
    try { localStorage.setItem('theme', next); } catch {}
    if (window.G && !window.reduce) window.G.fromTo('#theme svg', { rotation: -90, scale: .6 }, { rotation: 0, scale: 1, duration: .45, ease: 'back.out(2)', overwrite: true });
  };
  syncTheme();
}

function initNavPill() {
  const links = [...document.querySelectorAll('.links a')];
  const ind = document.querySelector('.ind');
  const active = document.querySelector('.links a[aria-current="page"]');
  active?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (!window.G) return;
  const to = (a, d = .4) => {
    links.forEach(l => l.classList.toggle('on', l === a));
    window.G.to(ind, { x: a.offsetLeft, width: a.offsetWidth, autoAlpha: 1, duration: window.reduce ? 0 : d, ease: 'power3.out', overwrite: true });
  };
  to(active, 0);
  links.forEach(a => {
    a.addEventListener('pointerenter', () => to(a));
    a.addEventListener('focus', () => to(a));
    a.addEventListener('blur', () => to(active));
  });
  ind.parentElement.addEventListener('pointerleave', () => to(active));
  addEventListener('resize', () => to(active, 0));
  document.fonts?.ready.then(() => to(active, 0));
}

function initMenu() {
  const nav = document.querySelector('nav'), btn = document.getElementById('burger'), panel = document.getElementById('navlinks');
  if (!nav || !btn || !panel) return;
  const mq = matchMedia('(max-width:720px)');
  const set = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => nav.classList.contains('open');
  btn.addEventListener('click', () => { set(!isOpen()); if (isOpen()) panel.querySelector('a')?.focus({ preventScroll: true }); });
  panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); } });
  document.addEventListener('pointerdown', e => { if (isOpen() && !nav.contains(e.target)) set(false); });
  mq.addEventListener('change', () => set(false));
}

window.injectNavFooter = injectNavFooter;
