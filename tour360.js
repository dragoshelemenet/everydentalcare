/* ==========================================================================
   Every Dental Care — True 360° Equirectangular Spherical Tour (Pannellum)
   Interactive 360°x180° panoramas with clickable 3D room portals
   ========================================================================== */
(function () {
  const root = document.getElementById('pnTourApp');
  const stageEl = document.getElementById('pnPanorama');
  if (!root || !stageEl || typeof window.pannellum === 'undefined') return;

  const lang = document.documentElement.lang === 'ro' ? 'ro' : (document.documentElement.lang === 'en' ? 'en' : 'ru');

  const UI = {
    ru: {
      zoneLabel: 'ЗОНА 360°',
      autoOn: 'Автообзор: ВКЛ',
      autoOff: 'Автообзор: ВЫКЛ',
      loading: 'Загрузка 360° панорамы…'
    },
    ro: {
      zoneLabel: 'ZONĂ 360°',
      autoOn: 'Auto-rotire: PORNIT',
      autoOff: 'Auto-rotire: OPRIT',
      loading: 'Se încarcă panorama 360°…'
    },
    en: {
      zoneLabel: '360° ZONE',
      autoOn: 'Auto-Rotate: ON',
      autoOff: 'Auto-Rotate: OFF',
      loading: 'Loading 360° panorama…'
    }
  }[lang];

  const SCENES_META = {
    reception: {
      order: 1,
      img: '/img/pano360-reception.webp',
      title: { ru: 'Рецепция и зал ожидания', ro: 'Recepție și Sală de Așteptare', en: 'Reception & Waiting Lounge' },
      desc: {
        ru: 'Осмотритесь на 360°: стойка администратора, зона сертификатов, мягкие кресла у окна и проход в кабинеты.',
        ro: 'Priviți 360° în jur: recepția, fotoliile de așteptare la fereastră, zona diplomelor și intrarea spre cabinete.',
        en: 'Look 360° around: modern reception desk, window waiting lounge, credentials wall, and corridor to rooms.'
      },
      yaw: 32,
      pitch: -4,
      hotSpots: [
        {
          pitch: -7, yaw: 78, type: 'scene', sceneId: 'cab1', targetYaw: 12, targetPitch: -5,
          label: { ru: 'В Кабинет 1', ro: 'Intră în Cabinetul 1', en: 'Enter Room 1' }
        },
        {
          pitch: -6, yaw: 162, type: 'scene', sceneId: 'cab2', targetYaw: 0, targetPitch: -3,
          label: { ru: 'В Кабинет 2', ro: 'Spre Cabinetul 2', en: 'To Room 2' }
        },
        {
          pitch: -5, yaw: -162, type: 'scene', sceneId: 'exterior', targetYaw: -15, targetPitch: 0,
          label: { ru: 'Выход на улицу', ro: 'Ieșire str. Zelinski 33/1', en: 'Step Outside' }
        },
        {
          pitch: -6, yaw: 0, type: 'info',
          title: { ru: 'Рецепция Every Dental Care', ro: 'Recepție & Programări', en: 'Reception Desk' },
          body: {
            ru: 'Встречаем без суеты и очередей, оформляем план лечения с прозрачной ценой до начала процедур.',
            ro: 'Vă întâmpinăm fără aglomerație și explicăm transparent planul de tratament înainte de orice procedură.',
            en: 'Warm welcome with zero rush and clear written treatment estimates before care starts.'
          }
        },
        {
          pitch: -6, yaw: -112, type: 'info',
          title: { ru: 'Уютная зона ожидания', ro: 'Zonă de așteptare confortabilă', en: 'Comfortable Waiting Lounge' },
          body: {
            ru: 'Мягкие кресла у светлого окна, живые растения и спокойная обстановка для взрослых и детей.',
            ro: 'Fotolii confortabile lângă fereastră, lumină naturală și atmosferă calmă pentru adulți și copii.',
            en: 'Soft armchairs by the sunlit window with plants and calm acoustics for adults and children.'
          }
        }
      ]
    },
    cab1: {
      order: 2,
      img: '/img/pano360-cab1.webp',
      title: { ru: 'Кабинет 1 · Синяя установка и рентген', ro: 'Cabinet 1 · Unit Albastru & Röntgen', en: 'Treatment Room 1 · Blue Unit & X-Ray' },
      desc: {
        ru: 'Светлый кабинет с дентальным рентгеном на стене, широким окном и эргономичным креслом.',
        ro: 'Cabinet luminos cu radioviziograf digital pe perete, lumină naturală și scaun stomatologic ergonomic.',
        en: 'Sunlit treatment room equipped with wall-mounted digital X-ray, Venetian blinds, and ergonomic chair.'
      },
      yaw: 12,
      pitch: -5,
      hotSpots: [
        {
          pitch: -7, yaw: 114, type: 'scene', sceneId: 'reception', targetYaw: 32, targetPitch: -4,
          label: { ru: 'Назад на рецепцию', ro: 'Înapoi la Recepție', en: 'Back to Reception' }
        },
        {
          pitch: -7, yaw: 136, type: 'scene', sceneId: 'cab2', targetYaw: 0, targetPitch: -3,
          label: { ru: 'В Кабинет 2', ro: 'Spre Cabinetul 2', en: 'To Room 2' }
        },
        {
          pitch: 6, yaw: -98, type: 'info',
          title: { ru: 'Дентальный рентген-контроль', ro: 'Radioviziograf / Röntgen digital', en: 'Digital X-Ray System' },
          body: {
            ru: 'Прицельный цифровой снимок прямо в кресле для точной диагностики каналов, пломб и корней.',
            ro: 'Radiografie digitală rapidă cu doză minimă, realizată chiar în cabinet pentru precizie maximă.',
            en: 'Ultra-low-dose chairside digital radiograph for immediate root & canal evaluation.'
          }
        },
        {
          pitch: -8, yaw: 0, type: 'info',
          title: { ru: 'Эргономичное лечение без боли', ro: 'Tratament comod fără durere', en: 'Comfortable Pain-Free Chair' },
          body: {
            ru: 'Мягкая анатомическая обивка, дисплей напротив пациента и бесшумные турбины с охлаждением.',
            ro: 'Fotoliu ergonomic anatomic, monitor dedicat pacientului și instrumente silențioase cu răcire fină.',
            en: 'Contoured patient chair, chairside monitor, and quiet precision handpieces.'
          }
        }
      ]
    },
    cab2: {
      order: 3,
      img: '/img/pano360-cab2.webp',
      title: { ru: 'Кабинет 2 · Терапия и протезирование', ro: 'Cabinet 2 · Terapie & Protetică', en: 'Treatment Room 2 · Therapy & Prosthetics' },
      desc: {
        ru: 'Второй лечебный кабинет с установкой в цвете графит, зоной стерилизации и шкафами инструментов.',
        ro: 'Al doilea cabinet clinic dotat cu unit antracit, mobilier medical alb și zonă dedicată igienizării.',
        en: 'Second treatment suite featuring an anthracite dental unit, glass storage cabinetry, and prep counter.'
      },
      yaw: 10,
      pitch: -5,
      hotSpots: [
        {
          pitch: -7, yaw: 104, type: 'scene', sceneId: 'reception', targetYaw: 32, targetPitch: -4,
          label: { ru: 'Назад на рецепцию', ro: 'Înapoi la Recepție', en: 'Back to Reception' }
        },
        {
          pitch: -7, yaw: 126, type: 'scene', sceneId: 'cab1', targetYaw: 0, targetPitch: -3,
          label: { ru: 'В Кабинет 1', ro: 'Spre Cabinetul 1', en: 'To Room 1' }
        },
        {
          pitch: -4, yaw: -158, type: 'info',
          title: { ru: 'Зона подготовки и гигиены', ro: 'Protocol strict de sterilizare', en: 'Strict Hygiene & Prep Zone' },
          body: {
            ru: 'Медицинские поверхности, отдельные диспенсеры и стерильная упаковка для каждого пациента.',
            ro: 'Suprafețe medicale fără rosturi și pachete individuale sterile deschise în fața pacientului.',
            en: 'Seamless medical countertops and sealed individual instrument pouches opened chairside.'
          }
        }
      ]
    },
    exterior: {
      order: 4,
      img: '/img/pano360-exterior.webp',
      title: { ru: 'Вход с улицы Зелински 33/1', ro: 'Intrare str. Zelinski 33/1 (Exterior)', en: 'Clinic Entrance · 33/1 Zelinski St.' },
      desc: {
        ru: 'Фасад клиники на Ботанике: удобные ступени, пандус, вывеска STOMATOLOGIE и входная дверь.',
        ro: 'Fațada clinicii din Botanica: trepte și rampă comodă, firma STOMATOLOGIE și accesul principal.',
        en: 'Main entrance in Botanica with wide steps, wheelchair ramp, STOMATOLOGIE signage, and easy street parking.'
      },
      yaw: -8,
      pitch: 1,
      hotSpots: [
        {
          pitch: -4, yaw: -28, type: 'scene', sceneId: 'reception', targetYaw: 32, targetPitch: -4,
          label: { ru: 'Войти в клинику', ro: 'Intră în clinică → Recepție', en: 'Enter Clinic → Reception' }
        },
        {
          pitch: 4, yaw: 12, type: 'info',
          title: { ru: 'Every Dental Care · Ботаника', ro: 'Every Dental Care · Str. Zelinski 33/1', en: 'Every Dental Care · 33/1 Zelinski St.' },
          body: {
            ru: 'Ориентир — пересечение в секторе Ботаника, удобная парковка перед входом и пандус.',
            ro: 'Acces ușor din str. Nicolae Zelinski 33/1, rampă de acces și parcare gratuită lângă clinică.',
            en: 'Convenient Botanica location at 33/1 Zelinski St. with ramp access and street parking.'
          }
        }
      ]
    }
  };

  const titleEl = document.getElementById('pnRoomTitle');
  const descEl = document.getElementById('pnRoomDesc');
  const stepEl = document.getElementById('pnStepBadge');
  const thumbsEl = document.getElementById('pnThumbs');
  const infoCard = document.getElementById('pnInfoPopup');
  const infoTitle = document.getElementById('pnInfoTitle');
  const infoBody = document.getElementById('pnInfoBody');
  const autoBtn = document.getElementById('pnAutoRotate');

  let viewer = null;
  let autoRotating = false;

  function hideInfo() {
    if (infoCard) infoCard.classList.remove('open');
  }

  function showInfo(hs) {
    if (!infoCard) return;
    infoTitle.textContent = hs.title[lang] || hs.title.ro;
    infoBody.textContent = hs.body[lang] || hs.body.ro;
    infoCard.classList.add('open');
  }

  function makeSceneHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add('pn-scene-hotspot');
    hotSpotDiv.innerHTML =
      `<div class="pn-scene-inner">` +
      `<div class="pn-scene-disc"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"></polyline></svg></div>` +
      `<span class="pn-scene-label">${args.label}</span>` +
      `</div>`;
    hotSpotDiv.addEventListener('click', (e) => {
      e.stopPropagation();
      hideInfo();
      if (viewer) viewer.loadScene(args.sceneId, args.targetPitch, args.targetYaw, 114);
    });
  }

  function makeInfoHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add('pn-info-hotspot');
    hotSpotDiv.innerHTML = `<button type="button" class="pn-info-inner" aria-label="${args.title[lang] || args.title.ro}">i</button>`;
    hotSpotDiv.addEventListener('click', (e) => {
      e.stopPropagation();
      showInfo(args);
    });
  }

  const pannellumScenes = {};
  const sceneIds = Object.keys(SCENES_META);
  sceneIds.forEach((id) => {
    const m = SCENES_META[id];
    pannellumScenes[id] = {
      type: 'equirectangular',
      panorama: m.img,
      yaw: m.yaw,
      pitch: m.pitch,
      hfov: 114,
      hotSpots: m.hotSpots.map((hs) => {
        if (hs.type === 'scene') {
          return {
            pitch: hs.pitch,
            yaw: hs.yaw,
            type: 'custom',
            createTooltipFunc: makeSceneHotspot,
            createTooltipArgs: {
              sceneId: hs.sceneId,
              targetYaw: hs.targetYaw,
              targetPitch: hs.targetPitch,
              label: hs.label[lang] || hs.label.ro
            }
          };
        }
        return {
          pitch: hs.pitch,
          yaw: hs.yaw,
          type: 'custom',
          createTooltipFunc: makeInfoHotspot,
          createTooltipArgs: hs
        };
      })
    };
  });

  function updateHUD(sceneId) {
    const m = SCENES_META[sceneId];
    if (!m) return;
    if (titleEl) titleEl.textContent = m.title[lang] || m.title.ro;
    if (descEl) descEl.textContent = m.desc[lang] || m.desc.ro;
    if (stepEl) stepEl.textContent = `${UI.zoneLabel} ${m.order} / ${sceneIds.length}`;
    if (thumbsEl) {
      thumbsEl.querySelectorAll('.sv-thumb-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.sceneId === sceneId);
      });
    }
  }

  viewer = window.pannellum.viewer('pnPanorama', {
    default: {
      firstScene: 'reception',
      sceneFadeDuration: 650,
      autoLoad: true,
      compass: true,
      showControls: false,
      mouseZoom: true,
      hfov: 114,
      minHfov: 52,
      maxHfov: 120
    },
    strings: {
      loadingLabel: UI.loading
    },
    scenes: pannellumScenes
  });

  viewer.on('scenechange', (id) => {
    hideInfo();
    updateHUD(id);
  });

  if (document.getElementById('pnInfoClose')) {
    document.getElementById('pnInfoClose').addEventListener('click', hideInfo);
  }
  stageEl.addEventListener('mousedown', hideInfo);

  // Build bottom thumbnail strip
  if (thumbsEl) {
    thumbsEl.innerHTML = '';
    sceneIds.forEach((id) => {
      const m = SCENES_META[id];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sv-thumb-btn';
      b.dataset.sceneId = id;
      b.innerHTML = `<img src="${m.img}" alt="${m.title[lang] || m.title.ro}" loading="lazy" /><span>${m.order}. ${m.title[lang] || m.title.ro}</span>`;
      b.addEventListener('click', () => {
        hideInfo();
        viewer.loadScene(id);
      });
      thumbsEl.appendChild(b);
    });
  }

  updateHUD('reception');
  if (autoBtn) autoBtn.textContent = UI.autoOff;

  // Topbar controls
  document.getElementById('pnZoomIn')?.addEventListener('click', () => {
    viewer.setHfov(Math.max(52, viewer.getHfov() - 14));
  });
  document.getElementById('pnZoomOut')?.addEventListener('click', () => {
    viewer.setHfov(Math.min(120, viewer.getHfov() + 14));
  });
  document.getElementById('pnReset')?.addEventListener('click', () => {
    const cur = viewer.getScene();
    const m = SCENES_META[cur];
    if (m) {
      viewer.setYaw(m.yaw);
      viewer.setPitch(m.pitch);
      viewer.setHfov(105);
    }
  });
  autoBtn?.addEventListener('click', () => {
    autoRotating = !autoRotating;
    if (autoRotating) {
      viewer.startAutoRotate(-2.4);
      autoBtn.textContent = UI.autoOn;
      autoBtn.style.background = 'var(--accent)';
    } else {
      viewer.stopAutoRotate();
      autoBtn.textContent = UI.autoOff;
      autoBtn.style.background = '';
    }
  });
  document.getElementById('pnFullscreen')?.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.requestFullscreen?.();
  });

  // Switch between 360 Sphere & Street View Exterior iframe
  const btnInside = document.getElementById('pnModeInside');
  const btnStreet = document.getElementById('pnModeStreet');
  const paneInside = document.getElementById('pnInsidePane');
  const paneStreet = document.getElementById('pnStreetPane');
  if (btnInside && btnStreet && paneInside && paneStreet) {
    btnInside.addEventListener('click', () => {
      btnInside.classList.add('active'); btnStreet.classList.remove('active');
      paneInside.style.display = 'block'; paneStreet.style.display = 'none';
      setTimeout(() => viewer.resize?.(), 60);
    });
    btnStreet.addEventListener('click', () => {
      btnStreet.classList.add('active'); btnInside.classList.remove('active');
      paneInside.style.display = 'none'; paneStreet.style.display = 'block';
    });
  }
})();
