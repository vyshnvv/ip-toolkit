/* landing: letter-split headline entrance, rolling word swap, ticker belt, underline */
(() => {
  const track = document.getElementById('track'); if (!track) return;
  const rows = [8, 16, 24, 25, 26, 27, 28, 29, 30].map(p =>
    `<span class="it"><b>/${p}</b><i>${ip(maskOf(p))}</i><em>${fmt(2 ** (32 - p) - 2)} hosts</em></span>`).join('');
  track.innerHTML = rows + rows + rows + rows;
  if (!G || reduce) return;
  if (ST) G.registerPlugin(ST);

  const chars = (el, text) => {
    el.textContent = '';
    return text.split(' ').flatMap((w, i, all) => {
      const wd = document.createElement('span'); wd.className = 'w';
      const cs = [...w].map(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; wd.append(s); return s; });
      el.append(wd); if (i < all.length - 1) el.append(' ');
      return cs;
    });
  };
  const words = ['subnets', 'hosts', 'prefixes', 'masks', 'ranges'];

  G.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const lines = [...document.querySelectorAll('.hero h1 .in')];
    const word = $('word'), sw = $('swap');
    const own = lines.map(l => [...l.childNodes].find(n => n.nodeType === 3));
    const solid = [];
    lines.forEach((l, i) => { const t = own[i]; if (!t) { solid.push(...chars(l, l.textContent.trim())); return; }
      const txt = t.textContent.trim(), holder = document.createElement('span'); holder.className = 'lead'; t.replaceWith(holder, ' ');
      solid.push(...chars(holder, txt)); });
    let cur = chars(word, 'subnets');

    const intro = G.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero .kick .in', { yPercent: 120, duration: .8 })
      .from(solid, { yPercent: 118, duration: 1.1, stagger: { each: .035, from: 'start' } }, '-=.5')
      .from(cur, { yPercent: 118, duration: 1.1, stagger: .045 }, '-=.9')
      .from('.hero .sub, .hero .cta, .hero .belt', { y: 18, autoAlpha: 0, duration: .8, stagger: .1, ease: 'power3.out' }, '-=.7');

    let i = 0, timer;
    const swap = () => {
      const w0 = sw.offsetWidth, out = cur;
      const nxt = chars(word, words[++i % words.length]);
      out.forEach(c => word.append(c)); // keep old letters mounted while they leave
      G.set(nxt, { yPercent: 118 });
      G.set(sw, { width: 'auto' }); const w1 = [...nxt].reduce((a, c) => a + c.offsetWidth, 0) + 2;
      G.set(sw, { width: w0 });
      G.timeline({ onComplete: () => { out.forEach(c => c.remove()); G.set(sw, { clearProps: 'width' }); cur = nxt; next(); } })
        .to(out, { yPercent: -118, duration: .45, stagger: .025, ease: 'power3.in' })
        .to(sw, { width: w1, duration: .6, ease: 'power3.inOut' }, '-=.25')
        .to(nxt, { yPercent: 0, duration: .7, stagger: .04, ease: 'expo.out' }, '-=.3');
    };
    const next = () => { timer && timer.kill(); timer = G.delayedCall(2.6, swap); };
    intro.eventCallback('onComplete', next);

    const sq = document.querySelector('.sq path'), more = document.querySelector('.more');
    G.set(sq, { strokeDashoffset: 1 });
    G.to(sq, { strokeDashoffset: 0, duration: 1.1, delay: 1.6, ease: 'power2.inOut' });
    const redraw = () => G.fromTo(sq, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut', overwrite: 'auto' });
    more.addEventListener('pointerenter', redraw);
    G.to('.more .ar svg', { y: 3, duration: .7, ease: 'sine.inOut', repeat: -1, yoyo: true });

    const belt = G.to(track, { xPercent: -25, duration: 28, ease: 'none', repeat: -1 });
    const st = ST && ST.create({ start: 0, end: 'max', onUpdate: s => {
      G.to(belt, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 250, 5), duration: .25, overwrite: true });
      G.to(belt, { timeScale: 1, duration: 1, delay: .25 });
    } });
    return () => { more.removeEventListener('pointerenter', redraw); timer && timer.kill(); st && st.kill(); G.set(track, { clearProps: 'all' }); };
  });
})();
