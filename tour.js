/* ==========================================================================
   Every Dental Care — Interactive Street View 360° Clinic Walk-Through
   Supports drag-to-pan, inertia, zoom, floor navigation chevrons,
   info hotspots, interactive SVG clinic floorplan radar, keyboard & touch.
   ========================================================================== */
(function () {
  const root = document.getElementById('svTourApp');
  if (!root) return;

  const lang = (document.documentElement.getAttribute('lang') || 'ro').toLowerCase();

  const UI = {
    ru: {
      dragHint: 'Перетаскивайте мышью или пальцем · Используйте стрелки на полу для перехода по кабинетам',
      floorTitle: 'План клиники · ул. Зелински 33/1',
      stepLabel: 'Точка обзора',
      zoomIn: 'Приблизить',
      zoomOut: 'Отдалить',
      reset: 'Сбросить вид',
      fullscreen: 'На весь экран',
      book: 'Записаться на приём',
      extBtn: 'Google Street View (улица)',
      intBtn: 'Тур внутри клиники'
    },
    ro: {
      dragHint: 'Trageți cu mouse-ul sau degetul pentru a privi în jur · Apăsați săgețile de pe podea pentru a merge prin clinică',
      floorTitle: 'Plan clinică · str. Zelinski 33/1',
      stepLabel: 'Stația',
      zoomIn: 'Mărește',
      zoomOut: 'Micșorează',
      reset: 'Resetează vederea',
      fullscreen: 'Ecran complet',
      book: 'Programează-te',
      extBtn: 'Google Street View (stradă)',
      intBtn: 'Tur interior clinică'
    },
    en: {
      dragHint: 'Drag to look around · Click floor chevrons to walk between rooms',
      floorTitle: 'Clinic Floorplan · 33/1 Zelinski St.',
      stepLabel: 'Station',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      reset: 'Reset view',
      fullscreen: 'Fullscreen',
      book: 'Book Appointment',
      extBtn: 'Google Street View (Outside)',
      intBtn: 'Inside Clinic Tour'
    }
  }[lang] || {};

  // 7 real connected stations matching the physical layout of Every Dental Care
  const SCENES = [
    {
      id: 'lobby',
      img: '/img/clinic-4.webp',
      mapPos: { x: 28, y: 74, dir: 25 },
      title: { ru: 'Рецепция и вход', ro: 'Recepție și Intrare', en: 'Reception & Entrance' },
      desc: {
        ru: 'Светлый холл клиники на ул. Зелински 33/1. Прямо — вход в зону стерилизации и кабинеты.',
        ro: 'Holul luminos al clinicii de pe str. Zelinski 33/1. În față — accesul spre cabinete și zona de sterilizare.',
        en: 'Bright clinic lobby at 33/1 Zelinski St. Straight ahead leads to the treatment suites.'
      },
      arrows: [
        { to: 'cab1', x: 75, y: 69, rot: 0, label: { ru: 'Пройти в кабинеты', ro: 'Intră spre Cabinete', en: 'Walk to Treatment Rooms' } },
        { to: 'desk', x: 23, y: 70, rot: -55, label: { ru: 'Стойка рецепции', ro: 'Desk Recepție', en: 'Reception Desk' } },
        { to: 'certs', x: 92, y: 74, rot: 65, label: { ru: 'Зона сертификатов', ro: 'Zona Certificări', en: 'Certifications Wall' } }
      ],
      hotspots: [
        { x: 17, y: 55, title: { ru: 'Рецепция Every Dental Care', ro: 'Recepție Every Dental Care', en: 'Every Dental Care Desk' }, body: { ru: 'Встреча пациентов, оформление карты и составление удобного графика визитов.', ro: 'Primirea pacienților, fișa clinică și programări rapide.', en: 'Patient check-in and appointment scheduling.' } },
        { x: 74, y: 48, title: { ru: 'Зона стерилизации', ro: 'Zonă Sterilizare', en: 'Sterilization Suite' }, body: { ru: 'Отдельная стерилизационная зона за матовым стеклом по современным стандартам.', ro: 'Zonă separată de sterilizare după geamul mat, conform protocoalelor clinice.', en: 'Dedicated sterilization suite behind frosted glass.' } }
      ]
    },
    {
      id: 'desk',
      img: '/img/clinic-5.webp',
      mapPos: { x: 16, y: 56, dir: -30 },
      title: { ru: 'Стойка администратора', ro: 'Desk Recepție & Așteptare', en: 'Front Desk & Waiting' },
      desc: {
        ru: 'Уютная зона ожидания. Слева за стеклом — первый стоматологический кабинет.',
        ro: 'Zonă calmă de așteptare. În stânga, dincolo de geamul mat, se află primul cabinet.',
        en: 'Calm waiting area. Behind the frosted glass on the left is Treatment Room 1.'
      },
      arrows: [
        { to: 'cab1', x: 12, y: 63, rot: -45, label: { ru: 'Войти в Кабинет 1', ro: 'Intră în Cabinet 1', en: 'Enter Room 1' } },
        { to: 'lobby', x: 84, y: 72, rot: 50, label: { ru: 'К входу и коридору', ro: 'Spre Hol & Coridor', en: 'Back to Hallway' } }
      ],
      hotspots: [
        { x: 52, y: 26, title: { ru: 'Спокойная атмосфера', ro: 'Atmosferă relaxată', en: 'Calm Atmosphere' }, body: { ru: 'Спокойный интерьер без «больничного» запаха и стресса для взрослых и детей.', ro: 'Design curat și atmosferă liniștită pentru adulți și copii.', en: 'Stress-free clinical interior for adults and children.' } }
      ]
    },
    {
      id: 'certs',
      img: '/img/clinic-certs.webp',
      mapPos: { x: 42, y: 60, dir: 60 },
      title: { ru: 'Сертификаты и дипломы', ro: 'Zona Certificări & Diplome', en: 'Certifications & Credentials' },
      desc: {
        ru: 'Международные сертификаты команды: Style Italiano, RegenDays, ортопедия и реставрация.',
        ro: 'Diplome și cursuri internaționale ale medicilor: Style Italiano, RegenDays, protetică și estetică.',
        en: 'International credentials and courses: Style Italiano, RegenDays, prosthetics & aesthetics.'
      },
      arrows: [
        { to: 'lobby', x: 20, y: 74, rot: -65, label: { ru: 'Назад в холл', ro: 'Înapoi la Recepție', en: 'Back to Reception' } },
        { to: 'cab1', x: 82, y: 72, rot: 35, label: { ru: 'В Кабинет 1', ro: 'Spre Cabinet 1', en: 'Go to Room 1' } }
      ],
      hotspots: [
        { x: 38, y: 48, title: { ru: 'Style Italiano & RegenDays', ro: 'Style Italiano & RegenDays', en: 'Style Italiano & RegenDays' }, body: { ru: 'Постоянное повышение квалификации врачей по европейским протоколам.', ro: 'Perfecționare continuă a echipei după protocoale europene.', en: 'Ongoing specialist training under European protocols.' } },
        { x: 31, y: 76, title: { ru: 'Наглядные модели', ro: 'Modele demonstrative', en: '3D Tooth Models' }, body: { ru: 'Врач наглядно показывает план лечения на моделях до начала процедур.', ro: 'Medicii explică fiecare etapă clar pe modele anatomice.', en: 'Doctors explain your treatment clearly using anatomical models.' } }
      ]
    },
    {
      id: 'cab1',
      img: '/img/clinic-reception.webp',
      mapPos: { x: 48, y: 36, dir: 10 },
      title: { ru: 'Кабинет 1 · Хирургия и ортопедия', ro: 'Cabinet 1 · Chirurgie & Protetică', en: 'Room 1 · Surgery & Prosthetics' },
      desc: {
        ru: 'Кабинет доктора Slav Serghei: консультации, протезирование, имплантация и цифровой монитор.',
        ro: 'Cabinetul Dr. Slav Serghei: consultații, protetică dentară, implantologie și monitor HD.',
        en: 'Dr. Slav Serghei’s suite: consultations, prosthetics, dental implants & HD screen.'
      },
      arrows: [
        { to: 'cab2', x: 85, y: 72, rot: 45, label: { ru: 'В Кабинет 2 (синее кресло)', ro: 'Spre Cabinet 2 (Scaun Albastru)', en: 'To Room 2 (Blue Chair)' } },
        { to: 'lobby', x: 14, y: 74, rot: -135, label: { ru: 'Вернуться в холл', ro: 'Înapoi la Recepție', en: 'Back to Reception' } }
      ],
      hotspots: [
        { x: 18, y: 36, title: { ru: 'Доктор Slav Serghei', ro: 'Dr. Slav Serghei', en: 'Dr. Slav Serghei' }, body: { ru: 'Ведущий специалист по хирургии, имплантации и ортопедии.', ro: 'Medic specialist în chirurgie, implantologie și protetică dentară.', en: 'Lead specialist in dental surgery, implants & prosthetics.' } },
        { x: 50, y: 40, title: { ru: 'Монитор диагностики', ro: 'Monitor Diagnostic HD', en: 'HD Diagnostic Screen' }, body: { ru: 'Показ снимков прямо у кресла для понятного объяснения плана лечения.', ro: 'Vizualizarea radiografiilor direct lângă scaun pentru transparență totală.', en: 'Chairside digital imaging display for clear treatment explanation.' } }
      ]
    },
    {
      id: 'cab2',
      img: '/img/clinic-3.webp',
      mapPos: { x: 74, y: 32, dir: -15 },
      title: { ru: 'Кабинет 2 · Терапия и эндодонтия', ro: 'Cabinet 2 · Terapie & Endodonție', en: 'Room 2 · Therapy & Endodontics' },
      desc: {
        ru: 'Эргономичная установка с синим креслом, настенным рентгеном и полным комплектом наконечников.',
        ro: 'Unit dentar ergonomic cu scaun albastru, aparat Rx pe perete și consolă digitală completă.',
        en: 'Ergonomic blue dental unit with wall-mounted X-ray and full digital console.'
      },
      arrows: [
        { to: 'cab3', x: 52, y: 74, rot: 0, label: { ru: 'Осмотреть кресло и камеру', ro: 'Apropie-te de Cabinet 3', en: 'Step closer to Room 3' } },
        { to: 'console', x: 85, y: 66, rot: 55, label: { ru: 'К цифровой консоли', ro: 'Spre Consola Digitală', en: 'To Digital Console' } },
        { to: 'cab1', x: 14, y: 72, rot: -115, label: { ru: 'Назад в Кабинет 1', ro: 'Înapoi în Cabinet 1', en: 'Back to Room 1' } }
      ],
      hotspots: [
        { x: 10, y: 50, title: { ru: 'Настенный рентген-аппарат', ro: 'Aparat Rx Intraoral', en: 'Wall-Mounted X-Ray' }, body: { ru: 'Быстрая прицельная диагностика прямо в кабинете без лишних перемещений.', ro: 'Radiografie rapidă direct în cabinet în timpul tratamentului.', en: 'Instant chairside X-ray diagnostics without leaving the chair.' } },
        { x: 35, y: 75, title: { ru: 'Эргономичное кресло', ro: 'Scaun Ergonomic', en: 'Ergonomic Dental Chair' }, body: { ru: 'Мягкая анатомическая поддержка для комфорта при длительном лечении.', ro: 'Suport anatomic confortabil pentru proceduri fără stres.', en: 'Soft anatomical support for comfortable, relaxed visits.' } }
      ]
    },
    {
      id: 'cab3',
      img: '/img/clinic-1.webp',
      mapPos: { x: 82, y: 56, dir: 90 },
      title: { ru: 'Кабинет 3 · Гигиена и реставрация', ro: 'Cabinet 3 · Igienizare & Estetică', en: 'Room 3 · Hygiene & Aesthetics' },
      desc: {
        ru: 'Рабочая зона с LED-светом, фотополимерной лампой, интраоральной камерой и Air-Flow.',
        ro: 'Zonă de tratament cu lampă LED, cameră intraorală HD și echipament de igienizare.',
        en: 'Treatment station featuring LED operating light, curing lamp & intraoral HD camera.'
      },
      arrows: [
        { to: 'console', x: 80, y: 66, rot: 35, label: { ru: 'К консоли врача', ro: 'Vezi Consola Digitală', en: 'Inspect Digital Console' } },
        { to: 'cab2', x: 18, y: 72, rot: -120, label: { ru: 'Общий вид Кабинета 2', ro: 'Vedere generală Cabinet 2', en: 'Back to Room 2 Overview' } }
      ],
      hotspots: [
        { x: 52, y: 38, title: { ru: 'Интраоральная камера', ro: 'Cameră Intraorală HD', en: 'HD Intraoral Camera' }, body: { ru: 'Пациент видит состояние каждого зуба на экране до и после лечения.', ro: 'Vedeți starea fiecărui dinte pe ecran înainte și după tratament.', en: 'See before-and-after detail of every tooth on the HD display.' } },
        { x: 10, y: 56, title: { ru: 'Фотополимерная лампа', ro: 'Lampă Fotopolimerizare', en: 'LED Curing Light' }, body: { ru: 'Надёжная фиксация эстетических реставраций и пломб.', ro: 'Polimerizare rapidă pentru plombe estetice rezistente.', en: 'Precision curing for durable aesthetic composite fillings.' } }
      ]
    },
    {
      id: 'console',
      img: '/img/clinic-2.webp',
      mapPos: { x: 64, y: 72, dir: 165 },
      title: { ru: 'Цифровая консоль и инструментарий', ro: 'Consolă Digitală & Instrumentar', en: 'Digital Console & Instruments' },
      desc: {
        ru: 'Рабочий блок врача с турбинными наконечниками, скейлером и электронным управлением.',
        ro: 'Consola medicului cu piese de mână sterile, detartraj ultrasonic și control electronic.',
        en: 'Doctor’s digital delivery unit with sterile handpieces & ultrasonic scaler.'
      },
      arrows: [
        { to: 'lobby', x: 84, y: 74, rot: 45, label: { ru: 'Вернуться на рецепцию', ro: 'Înapoi la Recepție', en: 'Return to Reception' } },
        { to: 'cab2', x: 16, y: 72, rot: -135, label: { ru: 'К креслу Кабинета 2', ro: 'Înapoi în Cabinet 2', en: 'Back to Room 2' } }
      ],
      hotspots: [
        { x: 62, y: 52, title: { ru: 'Стерильные наконечники', ro: 'Instrumentar Steril', en: 'Sterile Handpieces' }, body: { ru: 'Индивидуальные стерильные наборы для каждого пациента.', ro: 'Piese și instrumente sterilizate individual pentru fiecare pacient.', en: 'Individually sterilized instruments for every single patient.' } }
      ]
    }
  ];

  let curIdx = 0;
  let panX = 50; // 0..100 %
  let panY = 50; // 0..100 %
  let zoom = 1.06; // subtle zoom for Street-View-style panning without cropping heads
  let dragging = false;
  let startX = 0, startY = 0, startPanX = 50, startPanY = 50;
  let isTransitioning = false;

  const viewport = document.getElementById('svViewport');
  const stage = document.getElementById('svStage');
  const imgEl = document.getElementById('svImage');
  const overlayEl = document.getElementById('svOverlays');
  const titleEl = document.getElementById('svRoomTitle');
  const descEl = document.getElementById('svRoomDesc');
  const stepEl = document.getElementById('svStepBadge');
  const infoCard = document.getElementById('svInfoPopup');
  const infoTitle = document.getElementById('svInfoTitle');
  const infoBody = document.getElementById('svInfoBody');
  const thumbsEl = document.getElementById('svThumbs');
  const compassArrow = document.getElementById('svCompassNeedle');

  function applyTransform() {
    // Convert panX (0..100) and panY (0..100) into translate % bounded by zoom
    const maxShift = ((zoom - 1) / (2 * zoom)) * 100;
    const tx = (50 - panX) * (maxShift / 50);
    const ty = (50 - panY) * (maxShift / 50);
    stage.style.transform = `scale(${zoom.toFixed(3)}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`;

    const s = SCENES[curIdx];
    const yawOffset = (panX - 50) * 0.9;
    const angle = s.mapPos.dir + yawOffset;
    if (compassArrow) {
      compassArrow.style.transform = `rotate(${angle}deg)`;
    }
  }

  function hideInfo() {
    if (infoCard) infoCard.classList.remove('open');
  }

  function showInfo(hs) {
    if (!infoCard) return;
    infoTitle.textContent = hs.title[lang] || hs.title.ro;
    infoBody.textContent = hs.body[lang] || hs.body.ro;
    infoCard.classList.add('open');
  }

  function renderScene(index, withWalkAnim) {
    if (isTransitioning) return;
    const targetIdx = (index + SCENES.length) % SCENES.length;
    const scene = SCENES[targetIdx];

    const commit = () => {
      curIdx = targetIdx;
      panX = 50;
      panY = 50;
      zoom = 1.06;
      hideInfo();

      imgEl.src = scene.img;
      imgEl.alt = scene.title[lang] || scene.title.ro;
      titleEl.textContent = scene.title[lang] || scene.title.ro;
      descEl.textContent = scene.desc[lang] || scene.desc.ro;
      stepEl.textContent = `${UI.stepLabel} ${curIdx + 1} / ${SCENES.length}`;

      // Render Street View floor chevrons & info hotspots inside stage
      overlayEl.innerHTML = '';

      scene.arrows.forEach((arr) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sv-chevron';
        btn.style.left = arr.x + '%';
        btn.style.top = arr.y + '%';
        btn.setAttribute('aria-label', arr.label[lang] || arr.label.ro);
        btn.innerHTML = `
          <span class="sv-disc" style="transform: perspective(200px) rotateX(52deg) rotateZ(${arr.rot}deg);">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
          </span>
          <span class="sv-label">${arr.label[lang] || arr.label.ro}</span>
        `;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const nextIndex = SCENES.findIndex((x) => x.id === arr.to);
          if (nextIndex !== -1) renderScene(nextIndex, true);
        });
        overlayEl.appendChild(btn);
      });

      scene.hotspots.forEach((hs) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sv-hotspot';
        btn.style.left = hs.x + '%';
        btn.style.top = hs.y + '%';
        btn.setAttribute('aria-label', hs.title[lang] || hs.title.ro);
        btn.innerHTML = `<span>i</span>`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          showInfo(hs);
        });
        overlayEl.appendChild(btn);
      });

      // Highlight thumbnails & floorplan nodes
      document.querySelectorAll('.sv-thumb-btn').forEach((b, i) => b.classList.toggle('active', i === curIdx));
      document.querySelectorAll('.sv-map-node').forEach((n) => n.classList.toggle('active', n.dataset.sceneId === scene.id));

      applyTransform();
    };

    if (withWalkAnim) {
      isTransitioning = true;
      viewport.classList.add('walking');
      stage.style.transform = `scale(${(zoom + 0.24).toFixed(3)}) translate(0%, 0%)`;
      setTimeout(() => {
        commit();
        viewport.classList.remove('walking');
        isTransitioning = false;
      }, 240);
    } else {
      commit();
    }
  }

  // Pointer drag-to-pan (mouse + touch)
  viewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = panX;
    startPanY = panY;
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('dragging');
    hideInfo();
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = viewport.getBoundingClientRect();
    const dx = ((e.clientX - startX) / rect.width) * 140;
    const dy = ((e.clientY - startY) / rect.height) * 140;
    panX = Math.max(0, Math.min(100, startPanX - dx));
    panY = Math.max(0, Math.min(100, startPanY - dy));
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
    viewport.classList.remove('dragging');
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // Wheel zoom
  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom = Math.max(1.06, Math.min(1.9, zoom - e.deltaY * 0.001));
    applyTransform();
  }, { passive: false });

  // Toolbar controls
  document.getElementById('svZoomIn')?.addEventListener('click', () => { zoom = Math.min(1.9, zoom + 0.18); applyTransform(); });
  document.getElementById('svZoomOut')?.addEventListener('click', () => { zoom = Math.max(1.06, zoom - 0.18); applyTransform(); });
  document.getElementById('svReset')?.addEventListener('click', () => { panX = 50; panY = 50; zoom = 1.06; applyTransform(); });
  document.getElementById('svFullscreen')?.addEventListener('click', () => {
    if (!document.fullscreenElement) root.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById('svInfoClose')?.addEventListener('click', hideInfo);

  // Keyboard navigation (Arrow keys / WASD)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') { panX = Math.max(0, panX - 10); applyTransform(); }
    else if (e.key === 'ArrowRight' || e.key === 'd') { panX = Math.min(100, panX + 10); applyTransform(); }
    else if (e.key === 'ArrowUp' || e.key === 'w') {
      const forward = SCENES[curIdx].arrows[0];
      if (forward) renderScene(SCENES.findIndex((x) => x.id === forward.to), true);
    }
  });

  // Build bottom thumbnail strip
  if (thumbsEl) {
    thumbsEl.innerHTML = '';
    SCENES.forEach((sc, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sv-thumb-btn';
      b.innerHTML = `<img src="${sc.img}" alt="${sc.title[lang] || sc.title.ro}" loading="lazy" /><span>${idx + 1}. ${sc.title[lang] || sc.title.ro}</span>`;
      b.addEventListener('click', () => renderScene(idx, true));
      thumbsEl.appendChild(b);
    });
  }

  // Switch between Inside Clinic Tour & Google Street View Exterior
  const btnInt = document.getElementById('svModeInside');
  const btnExt = document.getElementById('svModeStreet');
  const insidePane = document.getElementById('svInsidePane');
  const streetPane = document.getElementById('svStreetPane');
  if (btnInt && btnExt && insidePane && streetPane) {
    btnInt.addEventListener('click', () => {
      btnInt.classList.add('active'); btnExt.classList.remove('active');
      insidePane.style.display = 'block'; streetPane.style.display = 'none';
    });
    btnExt.addEventListener('click', () => {
      btnExt.classList.add('active'); btnInt.classList.remove('active');
      insidePane.style.display = 'none'; streetPane.style.display = 'block';
    });
  }

  renderScene(0, false);
})();
