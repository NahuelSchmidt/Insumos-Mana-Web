/* Insumos Mana — interacciones y efectos de scroll */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------------------------------------------------------
     1. Paisaje patagónico (capas que se repiten sin cortes)
     --------------------------------------------------------- */
  function rng(seed) { // mulberry32
    return () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const W = 1600;
  const ridges = {
    andes() {
      const H = 400, r = rng(7), pts = [];
      let x = 0, up = true;
      const startY = H * 0.62;
      pts.push([0, startY]);
      while (x < W - 120) {
        x += 50 + r() * 90;
        const y = up ? H * (0.08 + r() * 0.4) : H * (0.5 + r() * 0.25);
        pts.push([x, y]); up = !up;
      }
      pts.push([W, startY]);
      let d = `M0 ${H} ` + pts.map(p => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ` L${W} ${H} Z`;
      let snow = '';
      for (let i = 1; i < pts.length - 1; i++) {
        const [px, py] = pts[i];
        if (py > H * 0.3) continue;
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1];
        const f = 0.22 + r() * 0.1;
        const l = [lerp(px, ax, f), lerp(py, ay, f)], rr = [lerp(px, bx, f), lerp(py, by, f)];
        const mid = [(l[0] + rr[0]) / 2 + (r() - .5) * 6, Math.max(l[1], rr[1]) - 6];
        snow += `M${px.toFixed(1)} ${py.toFixed(1)} L${rr[0].toFixed(1)} ${rr[1].toFixed(1)} L${(mid[0] + 8).toFixed(1)} ${(mid[1] - 4).toFixed(1)} L${mid[0].toFixed(1)} ${(mid[1] + 6).toFixed(1)} L${(mid[0] - 8).toFixed(1)} ${(mid[1] - 2).toFixed(1)} L${l[0].toFixed(1)} ${l[1].toFixed(1)} Z `;
      }
      return { H, html: `<path class="ridge" d="${d}"/><path class="snow" d="${snow}"/>` };
    },
    mesetas() {
      const H = 300, r = rng(21);
      const base = H * 0.55;
      let d = `M0 ${H} L0 ${base}`, rim = `M0 ${base}`;
      let x = 0, y = base;
      while (x < W - 260) {
        const top = H * (0.18 + r() * 0.35);
        const slope = 40 + r() * 70, flat = 120 + r() * 200, gap = 40 + r() * 120;
        d += ` L${(x + slope).toFixed(1)} ${top.toFixed(1)} L${(x + slope + flat).toFixed(1)} ${(top + r() * 6).toFixed(1)} L${(x + slope * 2 + flat).toFixed(1)} ${base.toFixed(1)} L${(x + slope * 2 + flat + gap).toFixed(1)} ${(base + r() * 10).toFixed(1)}`;
        rim += ` M${(x + slope).toFixed(1)} ${top.toFixed(1)} L${(x + slope + flat).toFixed(1)} ${top.toFixed(1)}`;
        x += slope * 2 + flat + gap; y = base;
      }
      d += ` L${W} ${base} L${W} ${H} Z`;
      return { H, html: `<path class="ridge" d="${d}"/><path class="rim" d="${rim}"/>` };
    },
    estepa() {
      const H = 160, r = rng(5);
      const f = x => H * 0.45 + Math.sin((x / W) * Math.PI * 2 * 3) * 14 + Math.sin((x / W) * Math.PI * 2 * 7 + 1) * 7;
      let d = `M0 ${H}`;
      for (let x = 0; x <= W; x += 20) d += ` L${x} ${f(x).toFixed(1)}`;
      d += ` L${W} ${H} Z`;
      let shrubs = '';
      for (let i = 0; i < 70; i++) {
        const x = r() * W, y = f(x) + 6 + r() * (H * 0.45);
        const rx = 6 + r() * 12;
        shrubs += `<ellipse class="shrub" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.45).toFixed(1)}"/>`;
      }
      return { H, html: `<path class="ridge" d="${d}"/>${shrubs}` };
    },
    pasto() {
      const H = 48, r = rng(3);
      let d = '';
      let x = 0;
      while (x < W) {
        const cluster = 3 + Math.floor(r() * 5);
        for (let i = 0; i < cluster; i++) {
          const bx = x + i * 4, h = 14 + r() * 32, lean = (r() - .5) * 14;
          d += `M${bx} ${H} Q${bx + lean / 2} ${H - h / 2} ${bx + lean} ${H - h} Q${bx + 2 + lean / 3} ${H - h / 2} ${bx + 4} ${H} Z `;
        }
        x += cluster * 4 + 60 + r() * 220;
      }
      return { H, html: `<path class="tuft" d="${d}"/>` };
    }
  };

  $$('[data-ridge]').forEach(track => {
    const { H, html } = ridges[track.dataset.ridge]();
    for (let i = 0; i < 2; i++) {
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.innerHTML = html;
      track.appendChild(svg);
    }
  });

  /* ---------------------------------------------------------
     2. Categorías y marcas
     --------------------------------------------------------- */
  const I = (p) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICON_SHIRT = I('<path d="M17 7l-9 4 3 8 4-1.5V41h18V17.5l4 1.5 3-8-9-4c-1 3-3.5 5-7 5s-6-2-7-5z"/>');
  const CATEGORIES = [
    { name: 'Neumáticos', desc: 'Para camionetas, camiones, equipos viales y maquinaria minera.', brands: ['Bridgestone', 'Firestone', 'Pirelli', 'Kumho', 'Triangle', 'Fate'],
      icon: I('<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="2.5"/><path d="M24 7v5M24 36v5M7 24h5M36 24h5M12 12l3.5 3.5M32.5 32.5L36 36M36 12l-3.5 3.5M15.5 32.5L12 36"/>') },
    { name: 'Seguridad industrial', desc: 'EPP certificado: cascos, protección respiratoria, guantes, calzado y más.', brands: ['3M', 'MSA', 'Libus'],
      icon: I('<path d="M6 33h36v4H6z"/><path d="M10 33a14 14 0 0 1 28 0"/><path d="M20 20v-6h8v6"/><path d="M24 14v19"/>') },
    { name: 'Lubricantes', desc: 'Aceites, grasas y fluidos para motores, transmisiones e hidráulica.', brands: ['YPF', 'Shell', 'Mobil'],
      icon: I('<path d="M24 6c6 8.5 11 14 11 20.5a11 11 0 0 1-22 0C13 20 18 14.5 24 6z"/><path d="M18 28a6 6 0 0 0 6 6"/>') },
    { name: 'Filtros', desc: 'Filtros de aire, aceite, combustible e hidráulicos para flota y equipos.', brands: ['Donaldson', 'Mann', 'Fleetguard'],
      icon: I('<ellipse cx="24" cy="10" rx="11" ry="4"/><path d="M13 10v28c0 2.2 4.9 4 11 4s11-1.8 11-4V10"/><path d="M18 16v20M24 17v21M30 16v20"/>') },
    { name: 'Ferretería', desc: 'Herramientas manuales y eléctricas para uso profesional.', brands: ['Bahco', 'Dewalt', 'Milwaukee'],
      icon: I('<path d="M31 7a8 8 0 0 0-7.6 10.6L8.6 32.4a3.2 3.2 0 0 0 4.5 4.5l14.8-14.8A8 8 0 0 0 38.4 14l-5.2 5.2-4.4-4.4L34 9.6A8 8 0 0 0 31 7z"/>') },
    { name: 'Bulonería', desc: 'Tornillos, tuercas, pernos, arandelas y elementos de fijación.', brands: ['Todas las medidas y calidades'],
      icon: I('<path d="M16 6h16l4 6-4 6H16l-4-6z"/><path d="M20 18v24h8V18"/><path d="M20 23l8-2M20 28l8-2M20 33l8-2M20 38l8-2"/>') },
    { name: 'Pinturería', desc: 'Pinturas, esmaltes, barnices y anticorrosivos para uso industrial.', brands: ['Victoria', 'Sinteplast', 'Tersuave'],
      icon: I('<rect x="7" y="7" width="28" height="11" rx="2"/><path d="M35 12h5v10H23v6"/><rect x="20" y="28" width="6" height="14" rx="1.5"/>') },
    { name: 'Iluminación', desc: 'Lámparas y luminarias para vehículos, talleres e instalaciones.', brands: ['Osram', 'Philips'],
      icon: I('<path d="M24 6a12 12 0 0 0-7 21.8V32h14v-4.2A12 12 0 0 0 24 6z"/><path d="M18 37h12M20 42h8"/><path d="M24 32v-9l-3-3M24 23l3-3"/>') },
    { name: 'Mangueras y acoples', desc: 'Mangueras hidráulicas, neumáticas e industriales con sus conexiones.', brands: ['DICA'],
      icon: I('<path d="M6 40c12 0 8-26 22-26h3"/><path d="M6 34c9 0 5-26 22-26h3"/><rect x="31" y="6" width="6" height="10" rx="1"/><path d="M37 9h5v4h-5"/>') }
  ];

  const grid = $('#catsGrid');
  if (grid) {
    // rubro del catálogo para cada tarjeta (las que no tienen productos cargados van a WhatsApp)
    const RUBROS = { 'Neumáticos': 'neumaticos', 'Seguridad industrial': 'epp', 'Filtros': 'filtros', 'Ferretería': 'ferreteria', 'Bulonería': 'buloneria', 'Iluminación': 'lamparas' };
    const catalog = window.CATALOG_PRODUCTS || [];
    grid.innerHTML = CATEGORIES.map((c, i) => {
      const rubro = RUBROS[c.name];
      const n = rubro ? catalog.filter(p => p.categoryId === rubro).length : 0;
      const href = n
        ? `catalogo.html?rubro=${rubro}`
        : `https://wa.me/5492975815516?text=${encodeURIComponent('Hola, quiero consultar por ' + c.name.toLowerCase())}`;
      const ext = n ? '' : ' target="_blank" rel="noopener"';
      const cta = n ? `Ver ${n} ${n === 1 ? 'producto' : 'productos'}` : 'Consultar por WhatsApp';
      return `
      <a class="cat reveal" style="--d:${i % 3}" href="${href}"${ext}>
        <span class="cat__icon" aria-hidden="true">${c.icon}</span>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <p class="cat__brands">${c.brands.join(' · ')}</p>
        <span class="cat__cta">${cta} <span aria-hidden="true">→</span></span>
      </a>`;
    }).join('');
  }

  // íconos disponibles para el catálogo (por id de rubro)
  const byName = n => CATEGORIES.find(c => c.name === n).icon;
  window.MANA_ICONS = {
    neumaticos: byName('Neumáticos'), epp: byName('Seguridad industrial'), ombu: ICON_SHIRT, indumentaria: ICON_SHIRT,
    ferreteria: byName('Ferretería'), buloneria: byName('Bulonería'), filtros: byName('Filtros'), lamparas: byName('Iluminación'),
    lubricantes: byName('Lubricantes'), pintureria: byName('Pinturería'), mangueras: byName('Mangueras y acoples')
  };

  const BRANDS_A = [
    ['3M', 'Logo3m.png'], ['Bridgestone', 'Bridgestone-Logo.jpg'], ['Firestone', 'firestone.png'], ['Pirelli', 'logo-pirelli.png'],
    ['Kumho', 'kumho logo.png'], ['Triangle', 'logo-triangle.png'], ['Fate', 'Fate-O-Logo.png'], ['MSA', 'msa-logo.png'],
    ['Libus', 'logo-libus.png'], ['Shell', 'logo-shell.jpg'], ['YPF', 'logo-ypf.png'], ['Mobil', 'logo-mobil.jpeg']
  ];
  const BRANDS_B = [
    ['Bahco', 'bahco.png'], ['DeWalt', 'logo-dewalt.png'], ['Milwaukee', 'logo-milwaukee.jpg'], ['Donaldson', 'logo-donaldson.jpeg'],
    ['Mann Filter', 'logo-man.png'], ['Fleetguard', 'logo-fleetguard.png'], ['Osram', 'logo-osram.webp'], ['Philips', 'logo-phillips.png'],
    ['Victoria', 'logo-victoria.png'], ['Sinteplast', 'logo-sinteplast.png'], ['Tersuave', 'logo-tersuave.jpeg'], ['DICA', 'DICA.png']
  ];
  const chips = list => list.map(([n, f]) => `<div class="logo-chip"><img src="logos/${encodeURI(f)}" alt="${n}" loading="lazy"></div>`).join('');
  [['#brandsA', BRANDS_A], ['#brandsB', BRANDS_B]].forEach(([sel, list]) => {
    const el = $(sel);
    if (!el) return;
    el.innerHTML = chips(list) + chips(list);
    $$('.logo-chip', el).slice(list.length).forEach(c => c.setAttribute('aria-hidden', 'true'));
  });

  /* ---------------------------------------------------------
     3. Navegación
     --------------------------------------------------------- */
  const nav = $('#nav');
  const burger = $('#burger');
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  if (burger) burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const navLinks = $$('.nav__links a[href^="#"]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

  /* ---------------------------------------------------------
     4. Reveal + contadores
     --------------------------------------------------------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  $$('.reveal').forEach(el => revealIO.observe(el));

  const years = new Date().getFullYear() - 2018;
  $$('[data-years]').forEach(el => el.dataset.count = years);
  const yearEl = $('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

  const countIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      const el = en.target, target = +el.dataset.count;
      if (reduceMotion) { el.textContent = target; return; }
      const t0 = performance.now(), dur = 1600;
      const tick = now => {
        const t = clamp((now - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 4)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ---------------------------------------------------------
     6. Recorrido: clonar el camión del hero
     --------------------------------------------------------- */
  const heroTruck = $('#truckSvg');
  const routeTruck = $('#routeTruck');
  if (heroTruck && routeTruck) {
    const clone = heroTruck.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelector('.truck__smoke')?.remove();
    routeTruck.appendChild(clone);
  }
  const routeSpins = routeTruck ? $$('.spin', routeTruck) : [];
  const pins = $$('.route__pin');
  const steps = $$('#routeSteps .step');

  /* ---------------------------------------------------------
     7. Loop de scroll
     --------------------------------------------------------- */
  const hero = $('#hero');
  const heroContent = $('.hero__content');
  const heroPin = $('#heroPin');
  const rig = $('#truckRig');
  const routeEl = $('#como-trabajamos');
  const routeFill = $('#routeFill');
  const stage = $('.route__stage');
  const waFloat = $('.wa-float');

  /* El camión: las ruedas giran según la distancia recorrida (radio 37 en unidades del SVG) */
  const heroSpins = $$('#truckSvg .spin');
  const WHEEL_R = 37, SVG_W = 1000;
  const rollTo = (spins, xPx, truckPx) => {
    const deg = (xPx / (WHEEL_R * truckPx / SVG_W)) * (180 / Math.PI);
    spins.forEach(sp => { sp.style.transform = `rotate(${deg}deg)`; });
  };
  // llegada: entra desde la izquierda, frena y queda en marcha frente al depósito
  const INTRO_MS = 2600;
  const introStart = performance.now() + 250;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  let lastRigX = null;

  let lastY = window.scrollY, lastT = performance.now();
  let lastRouteP = -1;

  function frame(now) {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const dy = y - lastY, dt = Math.max(1, now - lastT);
    lastY = y; lastT = now;

    // nav
    if (hero) nav.classList.toggle('is-solid', y > 40);
    if (!nav.classList.contains('is-open')) {
      if (dy > 4 && y > 700) nav.classList.add('is-hidden');
      else if (dy < -4 || y < 700) nav.classList.remove('is-hidden');
    }
    if (waFloat) waFloat.classList.toggle('is-visible', !hero || y > vh * 0.6);

    if (!reduceMotion) {
      // hero: el camión llega, frena y al scrollear arranca y se va
      if (hero && rig) {
        // p: 0 → 1 mientras el hero está fijo (el camión arranca y sale de cuadro)
        const pinRange = heroPin ? heroPin.offsetHeight - hero.offsetHeight : hero.offsetHeight;
        const p = clamp(y / Math.max(1, pinRange));
        const tw = rig.offsetWidth;
        const startX = -(rig.getBoundingClientRect().left - (parseFloat(rig.style.getPropertyValue('--x')) || 0) + tw + 40);
        const t = clamp((now - introStart) / INTRO_MS);
        const introX = lerp(startX, 0, easeOutCubic(t));
        const driveOff = Math.pow(p, 1.7) * (window.innerWidth - (rig.getBoundingClientRect().left - (parseFloat(rig.style.getPropertyValue('--x')) || 0)) + 60);
        const x = introX + driveOff;
        if (lastRigX === null || Math.abs(x - lastRigX) > 0.05) {
          rig.style.setProperty('--x', x);
          rig.style.transform = `translate3d(${x}px, 0, 0)`;
          rollTo(heroSpins, x, tw);
          rig.classList.toggle('is-moving', lastRigX !== null && Math.abs(x - lastRigX) > 1.2);
          lastRigX = x;
        } else {
          rig.classList.remove('is-moving');
        }
      }

      // recorrido
      if (routeEl && stage) {
        const r = routeEl.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          const p = clamp(-r.top / (r.height - vh));
          if (p !== lastRouteP) {
            const sw = stage.clientWidth;
            const tw = routeTruck.offsetWidth;
            const front = lerp(0, sw * 0.97, p);
            routeTruck.style.transform = `translate3d(${front - tw * 0.966}px, 0, 0)`;
            routeFill.style.width = `${front}px`;
            let current = -1;
            pins.forEach((pin, i) => {
              const on = front >= (parseFloat(pin.style.getPropertyValue('--x')) / 100) * sw - 4;
              pin.classList.toggle('on', on);
              steps[i]?.classList.toggle('on', on);
              if (on) current = i;
            });
            steps.forEach((s, i) => s.classList.toggle('current', i === Math.max(0, current)));
            // las ruedas giran según lo que avanza el camión (y al revés si volvés)
            rollTo(routeSpins, front - tw * 0.966, tw);
            lastRouteP = p;
          }
        }
      }

    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------------------------------------------------------
     8. Formulario (Formspree con fetch, sin salir de la página)
     --------------------------------------------------------- */
  const form = $('#contactForm');
  const status = $('#formStatus');
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const label = btn.querySelector('.btn__label');
      btn.disabled = true; label.textContent = 'Enviando…';
      status.className = 'form__status'; status.textContent = '';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.classList.add('ok');
        status.textContent = '¡Gracias! Recibimos tu consulta y te respondemos a la brevedad.';
      } catch {
        status.classList.add('err');
        status.textContent = 'No pudimos enviar el mensaje. Escribinos por WhatsApp al +54 9 297 581-5516.';
      } finally {
        btn.disabled = false; label.textContent = 'Enviar consulta';
      }
    });
  }
})();
