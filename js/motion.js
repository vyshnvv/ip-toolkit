/* shared motion: scroll reveals, letter-split headings, scrubbed footer reveal */
(() => {
  if (!G || reduce) return;
  if (ST) G.registerPlugin(ST);

  const split = el => {
    const text = el.textContent.trim(), letters = [];
    el.setAttribute('aria-label', text); el.textContent = '';
    text.split(' ').forEach((w, i, all) => {
      const word = document.createElement('span'); word.className = 'sw'; word.setAttribute('aria-hidden', 'true');
      [...w].forEach(ch => { const l = document.createElement('span'); l.className = 'sl'; l.textContent = ch; word.append(l); letters.push(l); });
      el.append(word); if (i < all.length - 1) el.append(' ');
    });
    return letters;
  };
  const at = (trigger, start = 'top 88%') => ST ? { trigger, start, once: true } : undefined;

  document.querySelectorAll('main > .card').forEach(el =>
    G.from(el, { y: 48, autoAlpha: 0, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity,visibility', scrollTrigger: at(el) }));
  document.querySelectorAll('main h2, main .card h1').forEach(h =>
    G.from(split(h), { y: 15, autoAlpha: 0, duration: .45, ease: 'power3.out', stagger: .018, scrollTrigger: at(h, 'top 92%') }));
  const foot = document.querySelector('footer');
  if (foot && ST) {
    const parts = foot.querySelectorAll('.fin > *');
    G.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: 'main', start: 'bottom bottom', end: () => '+=' + foot.offsetHeight, scrub: .6, invalidateOnRefresh: true }
    })
      .from('.fin', { yPercent: -70, duration: 1 })
      .from(parts, { autoAlpha: 0, y: 28, stagger: .12, duration: .55, ease: 'power1.out' }, 0);
  }
  document.fonts?.ready.then(() => ST?.refresh());
})();
