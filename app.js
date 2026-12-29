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

// Analytics and session replay are off until a visitor chooses each purpose.
(() => {
  const language=document.documentElement.lang.toLowerCase().slice(0,2);
  const site='everydental',clarityId='zvlztys9qk',policy=({ro:'/ro/politica-de-cookies.html', en:'/en/cookie-policy.html',ru:'/politika-cookie.html'})[language];
  const home=/^\/(?:index(?:\.html)?|en(?:\.html)?|ro(?:\.html)?)?$/.test(location.pathname);
  const publicEntry=home && !location.search && !location.hash;
  const ru = document.documentElement.lang.toLowerCase().startsWith('ru');
  const en = language==='en';
  const key = site + '_privacy_v4';
  const legacy = 'edc_cookie_consent_v2';
  const age = 180 * 86400000;
  const off = {stats:false, replay:false};
  const text = en ? {
    title:'Cookies and privacy', details:'Details', settings:'Cookie settings', reject:'Reject', accept:'Accept', save:'Save choices', withdraw:'Withdraw consent',
    body:'With your consent, we use cookies to measure visits and record interactions.',
    stats:'Visit statistics (Pulse, Google Analytics)', replay:'Homepage session replay (Microsoft Clarity)'
  } : ru ? {
    title:'Файлы cookie и конфиденциальность', details:'Подробнее', settings:'Настройки cookie', reject:'Отклонить', accept:'Принять', save:'Сохранить выбор', withdraw:'Отозвать согласие',
    body:'С вашего согласия мы используем cookie для статистики и записи действий на сайте.',
    stats:'Статистика посещений (Pulse, Google Analytics)', replay:'Запись сеансов на главной странице (Microsoft Clarity)'
  } : {
    title:'Cookie-uri și confidențialitate', details:'Detalii', settings:'Setări cookie-uri', reject:'Refuz', accept:'Accept', save:'Salvez selecția', withdraw:'Retrag acordul',
    body:'Cu acordul dvs., folosim cookie-uri pentru statistici și înregistrarea interacțiunilor.',
    stats:'Statistici de vizitare (Pulse, Google Analytics)', replay:'Reluarea sesiunilor pe pagina principală (Microsoft Clarity)'
  };
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      if (v && typeof v.at === 'number' && Date.now() >= v.at && Date.now()-v.at < age &&
          typeof v.stats === 'boolean' && typeof v.replay === 'boolean') return v;
    } catch {}
    return null;
  }
  function clean() {
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (!/^(_clck|_clsk|_ga(_.*)?|_gid|_gat|_gcl_au|_fb[pc]|_ttp)$/.test(name)) continue;
        for (const domain of ['', '; Domain='+location.hostname.replace(/^www\./,'')])
          document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+domain;
      }
    } catch {}
  }
  function startStats() {
    if(publicEntry){
      window.dataLayer=window.dataLayer||[];
      function gtag(){window.dataLayer.push(arguments);}
      const id='G-49G2EEHQVZ';
      gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'});
      gtag('set',{page_location:location.origin+'/',page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false});
      gtag('js',new Date());
      gtag('config',id,{cookie_expires:5184000,cookie_update:false,send_page_view:false});
      gtag('event','page_view',{page_location:location.origin+'/',page_referrer:'',send_to:id});
      const script=document.createElement('script');
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;script.async=true;script.referrerPolicy='no-referrer';
      document.head.append(script);
    }
    const t = Date.now();
    let left = false, scroll = 0;
    function send(e,lb='') {
      if (!read()?.stats) return;
      const body=JSON.stringify({s:site,consent:true,e,p:home?'/':'/section',lb,
        d:e==='leave'?Math.round((Date.now()-t)/1000):0,sc:e==='leave'?scroll:0});
      fetch('https://wsod.cloud/api/public/pulse-hit',{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
    }
    send('view');
    window.addEventListener('scroll',()=>{
      const height=document.documentElement.scrollHeight-innerHeight;
      if(height>0) scroll=Math.max(scroll,Math.min(100,Math.round(scrollY/height*100)));
    },{passive:true});
    function leave(){if(!left && Date.now()-t>=1000){left=true;send('leave');}}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();});
    window.addEventListener('pagehide',leave);
    document.addEventListener('click',e=>{
      const href=e.target.closest?.('a')?.getAttribute('href') || '';
      if(href.startsWith('tel:'))send('call','Telefon');
      else if(/wa\.me|whatsapp\.com/.test(href))send('lead','WhatsApp');
      else if(href.includes('maps.app.goo.gl') || href.includes('maps.google.com'))send('lead','Google Maps');
      else if(href.includes('instagram.com'))send('lead','Instagram');
      else if(href.includes('t.me/'))send('lead','Telegram');
    });
  }
  function startReplay() {
    if(!publicEntry || !read()?.replay || !clarityId) return;
    document.querySelectorAll('main,form,input,textarea,select,[contenteditable],iframe').forEach(el=>el.setAttribute('data-clarity-mask','true'));
    window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
    window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
    const s=document.createElement('script');
    s.async=true;s.referrerPolicy='no-referrer';
    s.src='https://www.clarity.ms/tag/'+encodeURIComponent(clarityId);
    document.head.append(s);
  }
  try {
    if(!localStorage.getItem(key) && localStorage.getItem(legacy)==='rejected')
      localStorage.setItem(key,JSON.stringify({...off,at:Date.now()}));
    localStorage.removeItem(legacy);
    if (!read()) localStorage.removeItem(key);
  } catch {}
  const footer = document.querySelector('.footer-legal,.footer-base') || document.querySelector('footer') || document.body;
  const settings = document.createElement('div');
  settings.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:6px auto;position:relative;font-size:14px';
  const btn = (label, action, flat=false) => {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label;
    b.style.cssText=flat?'background:none;border:0;text-decoration:underline;font:inherit;color:inherit;cursor:pointer;padding:6px':'min-height:40px;padding:8px 13px;border-radius:22px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;font:inherit;font-weight:600;white-space:normal';
    b.onclick=action;return b;
  };
  const openButton=btn(text.settings,openPanel,true);
  openButton.dataset.privacyOpen='';
  settings.append(openButton);
  const withdraw=btn(text.withdraw,()=>save(off),true);
  withdraw.dataset.withdraw='';
  settings.append(withdraw);
  footer.append(settings);
  const box=document.createElement('aside');
  box.setAttribute('aria-label',text.title);
  box.dataset.privacyPanel='';
  box.style.cssText='position:fixed;inset:auto 0 max(12px,env(safe-area-inset-bottom));box-sizing:border-box;margin:auto;width:min(704px,calc(100% - 24px));max-height:74dvh;overflow:auto;z-index:2147483640;padding:14px 16px;font-family:inherit;font-size:14px;line-height:1.45;letter-spacing:normal;text-align:left;background:#fff;color:#0c2338;border:1px solid #bfdce9;border-radius:18px;box-shadow:0 6px 26px #071e4626;display:flex;align-items:center;gap:10px 20px;flex-wrap:wrap';
  const copy=document.createElement('div');
  copy.style.cssText='flex:2 1 314px;min-width:0;color:inherit;font:inherit';
  const more=document.createElement('a');more.href=policy;more.textContent=text.details;
  more.style.cssText='color:#076988;text-decoration:underline;text-underline-offset:3px;font:inherit;font-weight:600';
  copy.append(text.body+' ',more);
  box.append(copy);
  const controls=document.createElement('div');
  controls.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:6px 18px;margin:10px 0';
  const fields={};
  for(const name of ['stats','replay']){
    const label=document.createElement('label');
    label.style.cssText='display:flex;align-items:center;gap:7px;cursor:pointer;color:inherit;font:inherit';
    const input=document.createElement('input'); input.type='checkbox';input.name=name;
    input.style.cssText='margin:0;width:17px;height:17px;appearance:auto;flex:none';
    fields[name]=input;label.append(input,text[name]);controls.append(label);
  }
  const actions=document.createElement('div');
  actions.style.cssText='display:flex;flex:1 1 204px;gap:8px;align-items:stretch;flex-wrap:wrap';
  const makeChoice=(label,action,kind)=>{
    const choice=btn(label,action);
    choice.dataset.choice=kind;
    choice.style.cssText+=';flex:1 1 0;min-width:0;min-height:42px;padding:8px 6px;overflow-wrap:anywhere;letter-spacing:normal;text-transform:none;border-radius:40px;background:#eff9fd;color:#076988;border-color:#076988;font-size:14px;font-weight:700;line-height:1.3';
    actions.append(choice);
    return choice;
  };
  makeChoice(text.reject,()=>save(off),'reject');
  makeChoice(text.accept,()=>save({stats:true,replay:true}),'accept');
  const custom=Object.keys(fields).length>0;
  const toggle=btn(en?'Settings':ru?'Настройки':'Setări',()=>expand(controls.hidden),true);
  toggle.style.cssText+=';font-size:14px;font-weight:600;line-height:1.35;letter-spacing:normal;color:#076988;text-underline-offset:3px;padding:3px 6px;text-transform:none';
  toggle.setAttribute('aria-controls','privacy-options');
  controls.id='privacy-options';
  controls.style.cssText='width:100%;gap:9px;margin:2px 0';
  if(custom)copy.append(' ',toggle);
  const apply=custom?makeChoice(text.save,()=>save({stats:fields.stats.checked,replay:fields.replay.checked}),'save'):null;
  if(apply) apply.style.flexBasis='100%';
  function expand(show){
    toggle.setAttribute('aria-expanded',String(show));
    controls.hidden=!show;controls.style.display=show?'grid':'none';
    if(apply){apply.hidden=!show;apply.style.display=show?'block':'none';}
  }
  box.append(controls,actions);
  function openPanel(detailed=true){
    const saved=read()||off;
    for(const name in fields) fields[name].checked=saved[name];
    expand(custom && Boolean(detailed));
    document.body.append(box);
    if(detailed)(fields.stats || actions.firstElementChild).focus({preventScroll:true});
  }
  let timer;
  function refresh(){
    const v=read();
    if (!v) {clean(); location.reload();return;}
    clearTimeout(timer);
    timer=setTimeout(refresh, Math.min(86400000,Math.max(30,v.at+age-Date.now())));
  }
  function activate(v){
    withdraw.hidden=!(v?.stats || v?.replay);
    withdraw.style.display=withdraw.hidden?'none':'inline-block';
    if (!v?.replay) clean();
    if (!v) {openPanel(false);return;}
    refresh();
    if (v.stats) startStats();
    if (v.replay) startReplay();
  }
  function save(v){
    const was=read();
    box.remove();
    try {localStorage.setItem(key,JSON.stringify({...v,at:Date.now()}));}
    catch {try{localStorage.removeItem(key);}catch{} clean();if(was)location.reload();return;}
    if(was?.stats || was?.replay) {
      if(!v.stats)window["ga-disable-G-49G2EEHQVZ"]=true;
      if(was.replay && !v.replay) window.clarity?.('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
      clean();location.reload();return;
    }
    activate(read());
  }
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null){clean();location.reload();}});
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
  document.querySelectorAll('[data-privacy-settings]').forEach(b=>b.addEventListener('click',openPanel));
  document.querySelectorAll('iframe[data-google-map]').forEach(frame=>{
    const alt=btn(en?'Load map and share IP address with Google':ru?'Загрузить карту Google и передать IP-адрес Google':'Încarcă harta și transmite adresa IP către Google',()=>{
      frame.loading='eager';frame.referrerPolicy='no-referrer';frame.src=frame.dataset.googleMap;alt.remove();
    });
    alt.style.cssText+=';position:absolute;inset:0;z-index:2;max-width:90%;height:max-content;margin:auto;background:#18231c;color:#fff';
    if(getComputedStyle(frame.parentElement).position==='static')frame.parentElement.style.position='relative';
    frame.after(alt);
  });
  window.edcResetConsent=openPanel;
  activate(read());
})();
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
