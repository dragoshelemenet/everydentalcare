/* Every Dental Care — Production JS (Mobile Menu, Booking Modal, Lightbox, Reviews Carousel, Centered GDPR Cookies & WSOD Pulse v2) */
(function () {
  const lang = (document.documentElement.getAttribute('lang') || 'ru').toLowerCase();

  // 1. Mobile Menu & Sticky Header Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  // Smooth Staggered Scroll-Reveal (Revimed-style, zero CLS, Hero untouched)
  const revealTargets = document.querySelectorAll('.bento-main, .bento-thumb, .service-card, .team-photo-card, .team-info-card, .review-slider-card, .price-card, .faq-item, .contact-card, .map-frame-wrap');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
      io.observe(el);
    });
  }

  const menuBtn = document.getElementById('menuToggle');
  const navRight = document.getElementById('navRight');
  if (menuBtn && navRight) {
    menuBtn.setAttribute('aria-controls', navRight.id);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navRight.classList.contains('open')) {
        navRight.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
    menuBtn.addEventListener('click', () => {
      const open = navRight.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navRight.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navRight.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Booking Modal & Lightbox
  const modal = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('bookingClose');
  const lb = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');

  function closeAll() {
    if (modal) modal.classList.remove('open');
    if (lb) lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox');
      if (lb && lbImg && src) {
        lbImg.src = src;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeAll);
  if (lbClose) lbClose.addEventListener('click', closeAll);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeAll(); });
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  // 3. Reviews Carousel (with gentle auto-advance)
  const slides = Array.from(document.querySelectorAll('.review-slide'));
  const dots = Array.from(document.querySelectorAll('.slider-dot'));
  let curSlide = 0;
  let slideTimer = null;

  function showSlide(n) {
    if (!slides.length) return;
    curSlide = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.style.display = i === curSlide ? 'block' : 'none'; });
    dots.forEach((d, i) => d.classList.toggle('active', i === curSlide));
  }
  function resetAuto() {
    if (slideTimer) clearInterval(slideTimer);
    if (slides.length > 1) slideTimer = setInterval(() => showSlide(curSlide + 1), 7500);
  }
  const prevRev = document.getElementById('revPrev');
  const nextRev = document.getElementById('revNext');
  if (prevRev) prevRev.addEventListener('click', () => { showSlide(curSlide - 1); resetAuto(); });
  if (nextRev) nextRev.addEventListener('click', () => { showSlide(curSlide + 1); resetAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { showSlide(i); resetAuto(); }));
  showSlide(0);
  resetAuto();

  // 4. Centered GDPR Cookie Consent + Strict Opt-In GA4 (G-49G2EEHQVZ) & Microsoft Clarity (zvlztys9qk)
  const CONSENT_KEY = 'edc_cookie_consent_v2';
  const CLARITY_ID = 'zvlztys9qk';
  const POLICY_URL = { ru: '/politika-cookie.html', ro: '/ro/politica-de-cookies.html', en: '/en/cookie-policy.html' }[lang] || '/politika-cookie.html';
  const messages = {
  "ro": {
    "title": "Cookie-uri și confidențialitate",
    "text": "Cu acordul dumneavoastră, folosim cookie-uri pentru analiza traficului și înregistrarea interacțiunilor cu paginile site-ului.",
    "accept": "Accept",
    "reject": "Refuz",
    "policy": "Politica privind cookie-urile"
  },
  "en": {
    "title": "Cookies and privacy",
    "text": "With your consent, we use cookies to analyse traffic and record how visitors interact with the website.",
    "accept": "Accept",
    "reject": "Decline",
    "policy": "Cookie policy"
  },
  "ru": {
    "title": "Файлы cookie и конфиденциальность",
    "text": "С вашего согласия мы используем файлы cookie для анализа посещаемости и записи действий на страницах сайта.",
    "accept": "Принять",
    "reject": "Отклонить",
    "policy": "Политика использования файлов cookie"
  }
};
  const COPY = messages[lang] || messages.en;

  function bootGA() {
    if (window._edcGaLoaded) return;
    window._edcGaLoaded = true;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-49G2EEHQVZ';
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;
    window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', 'G-49G2EEHQVZ');
  }

  // Zero-lag Microsoft Clarity loader: strictly Opt-In, idle-deferred, forms masked
  function bootClarity() {
    if (!CLARITY_ID || window._edcClarityLoaded) return;
    window._edcClarityLoaded = true;
    const launch = () => {
      try {
        document.querySelectorAll('form, input, textarea, select, [data-sensitive]').forEach((el) => el.setAttribute('data-clarity-mask', 'true'));
      } catch (e) {}
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.id = 'edc-clarity-tag'; t.async = 1;
        t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(i);
        y = l.getElementsByTagName(r)[0];
        if (y && y.parentNode) y.parentNode.insertBefore(t, y); else l.head.appendChild(t);
      })(window, document, 'clarity', 'script', CLARITY_ID);
      try { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); } catch (e) {}
    };
    setTimeout(() => {
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(launch, { timeout: 2500 });
      else launch();
    }, 2400);
  }

  function addWithdrawal() {
    const links = document.querySelector('.footer-legal');
    if (!links || links.querySelector('[data-withdraw]')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('data-withdraw', '');
    button.textContent = ({ ro: 'Retrag acordul', en: 'Withdraw consent', ru: 'Отозвать согласие' })[lang.slice(0, 2)] || 'Withdraw consent';
    button.style.cssText = 'background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:4px 0';
    button.addEventListener('click', () => window.edcResetConsent(true));
    links.append(' · ', button);
  }

  function bootConsented() {
    addWithdrawal();
    bootGA();
    bootClarity();
  }

  window.edcResetConsent = function (withdraw) {
    try {
      localStorage.removeItem('edc_cookie_consent_v1');
      localStorage.removeItem(CONSENT_KEY);
      if (withdraw === true) localStorage.setItem(CONSENT_KEY, 'rejected');
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (!/^(_ga(_.*)?|_gid|_gat|_clck|_clsk)$/.test(name)) continue;
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=everydentalcare.md; SameSite=Lax';
      }
    } catch {}
    location.reload();
  };
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  let saved = null;
  try { saved = localStorage.getItem(CONSENT_KEY); } catch {}
  if (!saved) {
    try {
      if (localStorage.getItem('edc_cookie_consent_v1') === 'rejected') {
        saved = 'rejected';
        localStorage.setItem(CONSENT_KEY, saved);
      }
    } catch {}
  }
  if (saved === 'accepted') {
    bootConsented();
  } else if (saved !== 'rejected') {
    const el = document.createElement('div');
    el.className = 'cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', COPY.title);
    el.innerHTML = `<p><strong style="display:block;font-size:1rem;color:#fff;margin-bottom:5px">${COPY.title}</strong>${COPY.text} <a href="${POLICY_URL}" style="color:#7dd3fc;text-decoration:underline;font-weight:700">${COPY.policy}</a></p><div class="cookie-btns"><button type="button" class="cookie-essential" id="edcEssential">${COPY.reject}</button><button type="button" class="cookie-accept" id="edcAccept">${COPY.accept}</button></div>`;
    document.body.appendChild(el);
    document.getElementById('edcAccept').addEventListener('click', () => {
      try { localStorage.setItem(CONSENT_KEY, 'accepted'); } catch {}
      bootConsented();
      startPulse();
      el.remove();
    });
    document.getElementById('edcEssential').addEventListener('click', () => {
      try { localStorage.setItem(CONSENT_KEY, 'rejected'); } catch {}
      el.remove();
    });
  }

  // 5. WSOD Marketing Hub — Cookieless Pulse v2 (s: 'everydental')
  let pulseStarted = false;
  function startPulse() {
    if (pulseStarted || !['everydentalcare.md', 'www.everydentalcare.md'].includes(location.hostname)) return;
    pulseStarted = true;
    const _t0 = Date.now();
    const _sid = Math.random().toString(36).slice(2, 10);
    let source = '';
    try {
      const referrer = new URL(document.referrer);
      if (['http:', 'https:'].includes(referrer.protocol)) source = referrer.origin;
    } catch {}
    const _lg = navigator.language || '';
    let _maxScroll = 0;
    const _measureScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h > 0) _maxScroll = Math.max(_maxScroll, Math.min(100, Math.round((scrollY / h) * 100)));
    };
    const _sendPulse = (ev, dur, lb) => {
      try { if (localStorage.getItem(CONSENT_KEY) !== 'accepted') return; } catch { return; }
      if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
      try {
        const body = JSON.stringify({
          s: 'everydental', e: ev, p: new URL(document.querySelector('link[rel=canonical]')?.href || location.origin).pathname,
          r: ev === 'view' ? source : '',
          d: dur || 0, sc: ev === 'leave' ? _maxScroll : 0,
          lg: _lg,   lb: lb || '', sid: _sid
        });
        fetch('https://wsod.cloud/api/public/pulse-hit', {
          method: 'POST', body, keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer'
        }).catch(() => {});
      } catch {}
    };
    _sendPulse('view', 0, '');
    addEventListener('scroll', _measureScroll, { passive: true });
    let _left = false;
    const _onLeave = () => {
      if (_left) return;
      _left = true;
      _measureScroll();
      const sec = Math.round((Date.now() - _t0) / 1000);
      if (sec >= 1) _sendPulse('leave', sec, '');
    };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') _onLeave(); });
    window.addEventListener('pagehide', _onLeave);
    document.addEventListener('click', (e) => {
      const el = e.target.closest && e.target.closest('a,button');
      if (!el) return;
      const h = el.getAttribute('href') || '';
      if (h.startsWith('tel:')) _sendPulse('call', 0, 'Telefon');
      else if (h.includes('t.me/everydentalcare')) _sendPulse('lead', 0, 'Telegram');
      else if (h.includes('instagram.com')) _sendPulse('lead', 0, 'Instagram');
      else if (h.includes('maps.app.goo.gl') || h.includes('maps.google.com')) _sendPulse('lead', 0, 'Google Maps');
    }, { passive: true });
  }
  if (saved === 'accepted') startPulse();
  window.addEventListener('storage', event => {
    if ((event.key === CONSENT_KEY || event.key === null) && event.newValue !== 'accepted') location.reload();
  });
  // Calm occasional feathered sheen on primary CTA buttons & random visible photos
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const triggerSheen = (el, durationMs) => {
      if (!el || el.classList.contains('sheen-go')) return;
      el.classList.add('sheen-go');
      setTimeout(() => el.classList.remove('sheen-go'), durationMs);
    };

    const runCtaSheen = () => {
      if (document.hidden) return;
      const ctas = Array.from(document.querySelectorAll('.btn-primary')).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
      });
      if (ctas.length) {
        triggerSheen(ctas[0], 1450);
      }
    };
    setTimeout(runCtaSheen, 3200);
    setInterval(runCtaSheen, 11500);

    let lastPhotoEl = null;
    const schedulePhotoSheen = () => {
      const delay = 6200 + Math.floor(Math.random() * 3600);
      setTimeout(() => {
        if (!document.hidden) {
          const photos = Array.from(
            document.querySelectorAll('.hero-showcase, .bento-main, .bento-thumb, .service-img-wrap, .team-photo-card')
          ).filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && r.bottom > 60 && r.top < window.innerHeight - 60;
          });
          if (photos.length) {
            const pool = photos.length > 1 ? photos.filter((el) => el !== lastPhotoEl) : photos;
            const pick = pool[Math.floor(Math.random() * pool.length)];
            lastPhotoEl = pick;
            triggerSheen(pick, 1950);
          }
        }
        schedulePhotoSheen();
      }, delay);
    };
    schedulePhotoSheen();
  }
})();
