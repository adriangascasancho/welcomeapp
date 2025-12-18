(async () => {
  /* ===== Configuracion de idiomas ===== */
  const LANGS = {
    es: { label: 'Español', flag: '🇪🇸', suffix: 'ES' },
    en: { label: 'English', flag: '🇬🇧', suffix: 'EN' },
    pt: { label: 'Português', flag: '🇵🇹', suffix: 'PT' },
    fr: { label: 'Français', flag: '🇫🇷', suffix: 'FR' },
    de: { label: 'Deutsch', flag: '🇩🇪', suffix: 'DE' },
    it: { label: 'Italiano', flag: '🇮🇹', suffix: 'IT' },
    nl: { label: 'Nederlands', flag: '🇳🇱', suffix: 'NL' },
  };

  /* Titulos de secciones por idioma */
  const I18N = {
    welcome: { es: 'Bienvenido', en: 'Welcome', pt: 'Boas-vindas', fr: 'Bienvenue', de: 'Willkommen', it: 'Benvenuto', nl: 'Welkom' },
    before: { es: 'Antes de irte', en: 'Before you leave', pt: 'Antes de sair', fr: 'Avant de partir', de: 'Vor der Abreise', it: 'Prima di partire', nl: 'Voor vertrek' },
    arrival: { es: 'Llegada', en: 'Arrival', pt: 'Chegada', fr: 'Arrivée', de: 'Ankunft', it: 'Arrivo', nl: 'Aankomst' },
    essential: { es: 'La propiedad', en: 'The property', pt: 'A propriedade', fr: 'La propriété', de: 'Die Unterkunft', it: 'La proprietà', nl: 'Het verblijf' },
    wifi: { es: 'Wi-Fi', en: 'Wi-Fi', pt: 'Wi-Fi', fr: 'Wi-Fi', de: 'WLAN', it: 'Wi-Fi', nl: 'Wi-Fi' },
    safety: { es: 'Normas', en: 'House Rules', pt: 'Regras', fr: 'Règles', de: 'Hausregeln', it: 'Regole', nl: 'Huisregels' },
    area: { es: 'La zona', en: 'The area', pt: 'A zona', fr: 'Le quartier', de: 'Die Umgebung', it: 'La zona', nl: 'De omgeving' },
    contact: { es: 'Contacto', en: 'Contact', pt: 'Contacto', fr: 'Contact', de: 'Kontakt', it: 'Contatti', nl: 'Contact' },
    emergency: { es: 'Emergencias', en: 'Emergency', pt: 'Emergências', fr: 'Urgences', de: 'Notfälle', it: 'Emergenze', nl: 'Noodgevallen' },
    kids: { es: 'Niños', en: 'Kids', pt: 'Crianças', fr: 'Enfants', de: 'Kinder', it: 'Bambini', nl: 'Kinderen' },
    transport: { es: 'Transporte', en: 'Transport', pt: 'Transporte', fr: 'Transports', de: 'Transport', it: 'Trasporti', nl: 'Vervoer' },
    parking: { es: 'Aparcamiento', en: 'Parking', pt: 'Estacionamento', fr: 'Parking', de: 'Parken', it: 'Parcheggio', nl: 'Parkeren' },
    close: { es: 'Cerrar', en: 'Close', pt: 'Fechar', fr: 'Fermer', de: 'Schließen', it: 'Chiudi', nl: 'Sluiten' },
  };

  const I18N_AREA = {
    outdoor: { es: 'Actividades', en: 'Activities', pt: 'Atividades', fr: 'Activités', de: 'Aktivitäten', it: 'Attività', nl: 'Activiteiten' },
    food: { es: 'Restaurantes', en: 'Restaurants', pt: 'Restaurantes', fr: 'Restaurants', de: 'Restaurants', it: 'Ristoranti', nl: 'Restaurants' },
    parkings: { es: 'Parkings', en: 'Parkings', pt: 'Estacionamentos', fr: 'Parkings', de: 'Parkplätze', it: 'Parcheggi', nl: 'Parkings' },
    shops: { es: 'Tiendas', en: 'Shops', pt: 'Lojas', fr: 'Boutiques', de: 'Läden', it: 'Negozi', nl: 'Winkels' },
    spa: { es: 'Spa & bienestar', en: 'Spa & wellness', pt: 'Spa & bem-estar', fr: 'Spa & bien-être', de: 'Spa & Wellness', it: 'Spa & benessere', nl: 'Spa & wellness' },
    transport: { es: 'Transporte', en: 'Transport', pt: 'Transporte', fr: 'Transport', de: 'Verkehr', it: 'Trasporto', nl: 'Vervoer' },
    gear: { es: 'Equipamiento', en: 'Gear & equipment', pt: 'Equipamento', fr: 'Équipement', de: 'Ausrüstung', it: 'Attrezzatura', nl: 'Uitrusting' },
  };

  /* Iconos por seccion */
  const SECTION_ICONS = {
    welcome: '🤝',
    arrival: '🗝️',
    essential: '🏠',
    before: '🧳',
    wifi: '📶',
    safety: '🛟',
    area: '🗺️',
    contact: '☎️',
    emergency: '🏥',
    kids: '👶',
    transport: '🚖',
    parking: '🅿️',
  };

  const AREA_SUB_ICONS = {
    outdoor: '🏞️',
    food: '🍽️',
    parkings: '🅿️',
    shops: '🛍️',
    spa: '🧖',
    transport: '🚌',
    gear: '🎿',
  };

  const PROPERTY_SUB_ICONS = {
    washer: '🧺',
    stove: '🍳',
    shutters: '🪟',
    ac: '❄️',
  };

  /* Idioma actual */
  const qs = new URLSearchParams(location.search);
  const NAV_LANG = (navigator.language || 'es').slice(0, 2).toLowerCase();
  let currentLang = (qs.get('lang') || localStorage.getItem('welcomeapp-lang') || (LANGS[NAV_LANG] ? NAV_LANG : 'es')).toLowerCase();
  if (!LANGS[currentLang]) currentLang = 'es';
  const SUFFIX = LANGS[currentLang].suffix;

  /* Helpers */
  const pretty = text => marked.parse((text || '').toString().trim());

  /* ========== Cargar datos ========== */
  let DATA = {};
  try {
    const res = await fetch('data/property.json');
    if (!res.ok) throw new Error('No se pudo cargar property.json');
    DATA = await res.json();
  } catch (e) {
    console.error(e);
    document.getElementById('acb-cards').innerHTML = '<div class="muted" style="padding:40px;text-align:center">No se pudo cargar la información. Asegúrate de que existe data/property.json</div>';
    return;
  }

  const PROPERTY = DATA.property || {};
  const SECTIONS_DATA = DATA.sections || {};
  const AREA_SUBS_DATA = DATA.areaSubs || {};
  const PROPERTY_SUBS_DATA = DATA.propertySubs || {};
  const ACTIVITIES = DATA.activities || [];

  /* ========== UI skeleton ========== */
  const root = document.getElementById('acb-guide');
  root.innerHTML = `
    <header class="topbar">
      <div class="topbar-brand">
        <div class="topbar-logo" id="acb-logo-fallback">🏡</div>
        <img id="acb-logo" class="topbar-logo-img" alt="" loading="lazy" hidden>
      </div>
      <div class="title" id="acb-title">Bienvenido</div>
      <div class="addr" id="acb-addr"></div>
      <div class="lang" id="lang"></div>
    </header>

    <div class="wrap">
      <section class="cards" id="acb-cards"></section>
    </div>

    <!-- Modal -->
    <div class="modal" id="acb-modal">
      <article class="sheet">
        <div class="head">
          <span class="icon" id="m-icon"></span>
          <div class="title" id="m-title"></div>
          <button class="close-btn" id="m-close">${I18N.close[currentLang]}</button>
        </div>
        <div class="special-buttons" id="m-buttons" style="display:none"></div>
        <div class="gallery hidden" id="m-gallery"></div>
        <div class="content" id="m-content"></div>
      </article>
    </div>

    <footer class="footer">
      <p>Welcome Guide</p>
    </footer>
  `;

  const $title = document.getElementById('acb-title');
  const $addr = document.getElementById('acb-addr');
  const $lang = document.getElementById('lang');
  const $cards = document.getElementById('acb-cards');
  const $modal = document.getElementById('acb-modal');
  const $mIcon = document.getElementById('m-icon');
  const $mTitle = document.getElementById('m-title');
  const $mButtons = document.getElementById('m-buttons');
  const $mGallery = document.getElementById('m-gallery');
  const $mContent = document.getElementById('m-content');
  const $mClose = document.getElementById('m-close');

  /* ====== Language switcher ====== */
  function paintLang() {
    const keys = Object.keys(LANGS);
    $lang.innerHTML = keys.map(k => `
      <button data-lang="${k}" class="${k === currentLang ? 'active' : ''}" title="${LANGS[k].label}">
        ${LANGS[k].flag}
      </button>
    `).join('');

    $lang.onclick = e => {
      const btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      const newLang = btn.dataset.lang;
      if (!newLang || newLang === currentLang) return;
      localStorage.setItem('welcomeapp-lang', newLang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', newLang);
      window.location.href = url.toString();
    };
  }
  paintLang();

  /* ====== Obtener contenido localizado ====== */
  function getLocalizedContent(sectionData) {
    if (!sectionData) return '';
    return sectionData[SUFFIX] || sectionData['ES'] || '';
  }

  function getLocalizedAreaSub(key) {
    const sub = AREA_SUBS_DATA[key];
    if (!sub) return '';
    return sub[SUFFIX] || sub['ES'] || '';
  }

  /* ====== Galeria ====== */
  function mountGallery(images) {
    if (!images || !images.length) {
      $mGallery.classList.add('hidden');
      $mGallery.innerHTML = '';
      return;
    }
    $mGallery.classList.remove('hidden');

    const slides = images.map(url => `
      <div class="slide">
        <img src="${url}" alt="" loading="lazy">
      </div>
    `).join('');

    $mGallery.innerHTML = `
      <div class="track">${slides}</div>
      ${images.length > 1 ? `
        <button class="ar prev">‹</button>
        <button class="ar next">›</button>
        <div class="dots">${images.map((_, i) => `<button class="dot" data-i="${i}"></button>`).join('')}</div>
      ` : ''}
    `;

    const track = $mGallery.querySelector('.track');
    const dots = Array.from($mGallery.querySelectorAll('.dot'));
    const prev = $mGallery.querySelector('.prev');
    const next = $mGallery.querySelector('.next');
    let i = 0;

    function go(n) {
      i = (n + images.length) % images.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('active', di === i));
    }

    if (prev && next) {
      prev.onclick = () => go(i - 1);
      next.onclick = () => go(i + 1);
    }
    dots.forEach(d => d.onclick = () => go(parseInt(d.dataset.i, 10)));
    go(0);
  }

  /* ====== Modal ====== */
  function openModal(item) {
    $mIcon.textContent = item.icon;
    $mTitle.textContent = item.title;

    // Botones especiales en Welcome
    $mButtons.innerHTML = '';
    $mButtons.style.display = 'none';
    if (item.key === 'welcome' && PROPERTY.googleMaps) {
      const gmLabels = {
        es: '🗺️ Ver en Google Maps',
        en: '🗺️ View on Google Maps',
        pt: '🗺️ Ver no Google Maps',
        fr: '🗺️ Voir sur Google Maps',
        de: '🗺️ In Google Maps öffnen',
        it: '🗺️ Apri in Google Maps',
        nl: '🗺️ Bekijk op Google Maps',
      };
      $mButtons.innerHTML = `<a href="${PROPERTY.googleMaps}" target="_blank">${gmLabels[currentLang]}</a>`;
      $mButtons.style.display = 'flex';
    }

    // Galeria
    const images = item.images || (item.image ? [item.image] : []);
    mountGallery(images);

    // Contenido
    if (item.key === 'area' && item.subs && item.subs.length) {
      renderAreaSubs(item.subs);
    } else if (item.key === 'essential' && item.subs && item.subs.length) {
      renderEssentialSubs(item.subs, item.html);
    } else {
      $mContent.innerHTML = item.html || '<div class="muted">No hay contenido disponible.</div>';
    }

    $modal.classList.add('open');
  }

  function renderAreaSubs(subs) {
    let activeKey = subs[0].key;
    $mContent.innerHTML = `
      <div class="area-tiles" id="area-tiles"></div>
      <div class="sub-content" id="area-content"></div>
    `;
    const $tiles = $mContent.querySelector('#area-tiles');
    const $content = $mContent.querySelector('#area-content');

    function paint() {
      $tiles.innerHTML = subs.map(s => `
        <button class="tile ${s.key === activeKey ? 'active' : ''}" data-sub="${s.key}">
          <span class="stico">${s.icon}</span>
          <span class="t-title">${s.title}</span>
        </button>
      `).join('');

      const active = subs.find(x => x.key === activeKey);
      $content.innerHTML = active ? active.html : '';
    }
    paint();

    $tiles.onclick = e => {
      const btn = e.target.closest('.tile');
      if (!btn) return;
      activeKey = btn.dataset.sub;
      paint();
    };
  }

  function renderEssentialSubs(subs, legacyHtml) {
    let activeKey = subs[0]?.key || '';

    function currentImages() {
      const sub = subs.find(x => x.key === activeKey);
      return sub?.images || [];
    }

    mountGallery(currentImages());

    $mContent.innerHTML = `
      <div class="area-tiles" id="prop-tiles"></div>
      ${legacyHtml ? `<div class="sub-content">${legacyHtml}</div>` : ''}
    `;
    const $tiles = $mContent.querySelector('#prop-tiles');

    function paint() {
      $tiles.innerHTML = subs.map(s => `
        <button class="tile ${s.key === activeKey ? 'active' : ''}" data-sub="${s.key}">
          <span class="stico">${s.icon}</span>
          <span class="t-title">${s.title}</span>
        </button>
      `).join('');
    }
    paint();

    $tiles.onclick = e => {
      const btn = e.target.closest('.tile');
      if (!btn) return;
      activeKey = btn.dataset.sub;
      mountGallery(currentImages());
      paint();
    };
  }

  function closeModal() {
    $modal.classList.remove('open');
  }
  $mClose.onclick = closeModal;
  $modal.onclick = e => {
    if (e.target === $modal) closeModal();
  };

  /* ====== Bootstrap ====== */
  function bootstrap() {
    // Titulo y direccion
    $title.textContent = PROPERTY.name || 'Welcome Guide';
    $addr.textContent = PROPERTY.address || '';

    // Logo
    const $logoImg = document.getElementById('acb-logo');
    const $logoFallback = document.getElementById('acb-logo-fallback');
    if (PROPERTY.logo && $logoImg && $logoFallback) {
      $logoImg.src = PROPERTY.logo;
      $logoImg.hidden = false;
      $logoFallback.style.display = 'none';
    }

    // Definir secciones disponibles
    const SECTION_KEYS = ['welcome', 'arrival', 'essential', 'before', 'wifi', 'safety', 'area', 'transport', 'contact', 'emergency', 'kids', 'parking'];

    // Construir items
    const items = [];
    for (const key of SECTION_KEYS) {
      const sectionData = SECTIONS_DATA[key];
      if (!sectionData) continue;

      const content = getLocalizedContent(sectionData);
      const html = pretty(content);
      const hasText = html.replace(/<[^>]*>/g, '').trim().length > 0;
      const image = sectionData.image || PROPERTY.coverImage;

      // Subsecciones para area
      let subs = [];
      if (key === 'area') {
        const areaSubKeys = ['outdoor', 'food', 'shops', 'spa', 'transport', 'parkings', 'gear'];
        for (const subKey of areaSubKeys) {
          const subContent = getLocalizedAreaSub(subKey);
          const subHtml = pretty(subContent);
          const subHasText = subHtml.replace(/<[^>]*>/g, '').trim().length > 0;
          if (subHasText) {
            subs.push({
              key: subKey,
              icon: AREA_SUB_ICONS[subKey] || '📍',
              title: I18N_AREA[subKey]?.[currentLang] || I18N_AREA[subKey]?.es || subKey,
              html: subHtml,
            });
          }
        }
      }

      // Subsecciones para essential (property)
      if (key === 'essential') {
        const propSubKeys = ['washer', 'stove', 'shutters', 'ac'];
        for (const subKey of propSubKeys) {
          const subData = PROPERTY_SUBS_DATA[subKey];
          if (subData && subData.images && subData.images.length) {
            const label = subData.label?.[SUFFIX] || subData.label?.ES || subKey;
            subs.push({
              key: subKey,
              icon: PROPERTY_SUB_ICONS[subKey] || '📷',
              title: label,
              images: subData.images,
            });
          }
        }
      }

      // Determinar visibilidad
      const visible = hasText || (key === 'area' && subs.length > 0) || (key === 'essential' && subs.length > 0);
      if (!visible) continue;

      items.push({
        key,
        icon: SECTION_ICONS[key] || '📄',
        title: I18N[key]?.[currentLang] || I18N[key]?.es || key,
        html,
        image,
        images: sectionData.images || (image ? [image] : []),
        subs: subs.length > 0 ? subs : undefined,
      });
    }

    if (!items.length) {
      $cards.innerHTML = '<div class="muted" style="padding:40px;text-align:center">No hay contenido disponible. Edita data/property.json para añadir información.</div>';
      return;
    }

    // Renderizar cards
    $cards.innerHTML = items.map(it => {
      const bgUrl = it.image || 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800';
      return `
        <article class="card" data-key="${it.key}">
          <div class="bg" style="background-image:url('${bgUrl}')"></div>
          <div class="badge">
            <span class="icon">${it.icon}</span>
            <span>${it.title.toUpperCase()}</span>
          </div>
          <div class="name">${it.title}</div>
        </article>
      `;
    }).join('');

    $cards.onclick = e => {
      const card = e.target.closest('.card');
      if (!card) return;
      const key = card.dataset.key;
      const item = items.find(x => x.key === key);
      if (!item) return;
      openModal(item);
    };
  }

  bootstrap();
})();
