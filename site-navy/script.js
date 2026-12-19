const SITE_CONFIG = {
  // Указать после подключения и инициализации соответствующих счётчиков.
  metrikaId: null,
  wheelEnabled: false, // true — вернуть акцию и колесо подарков
  phone: '+7 (993) 317-45-83',
  email: 'ol.right.krd@yandex.ru',
  telegram: 'https://t.me/+79933174583',
  whatsapp: 'https://wa.me/79933174583',
  max: '',
  instagram: 'https://www.instagram.com/olright_krd?evlk=MWxyYjh0eXppbmdxMQ==',
  // Колесо подарков в форме: выбор площади → колесо → случайный подарок.
  // Ключ — value кнопки площади в index.html. Для каждой площади — список секторов колеса
  // (лучше 6 или 8, чтобы цвета чередовались ровно).
  //   short  — надпись на колесе, \n — перенос строки (до ~14 знаков в строке)
  //   title  — название подарка в карточке и в заявке
  //   text   — пояснение под названием
  //   weight — «вес» шанса: 2 выпадает вдвое чаще, чем 1; 0 — не выпадает никогда
  // Попытка одна: результат запоминается в браузере (ключ 'olright-navy-gift').
  // ВРЕМЕННЫЕ тексты: заменить на согласованные с заказчиком.
  gifts: {
    'до 30 м²': [
      { short: 'Дизайн\nсанузла',        title: 'Дизайн-проект санузла',         text: 'Планировка, раскладка плитки и сантехники — бесплатно.', weight: 1 },
      { short: 'Скидка 5%\nна работы',   title: 'Скидка 5% на ремонтные работы', text: 'Действует на всю смету работ по договору.', weight: 2 },
      { short: 'Вывоз\nмусора',          title: 'Бесплатный вывоз мусора',       text: 'Вывозим строительный мусор весь срок ремонта.', weight: 2 },
      { short: 'Проект\nэлектрики',      title: 'Проект электрики в подарок',    text: 'Схема розеток, выключателей и света с привязкой к мебели.', weight: 2 },
      { short: 'Уборка после\nремонта',  title: 'Уборка после ремонта',          text: 'Генеральная уборка квартиры перед заездом.', weight: 2 },
      { short: 'Монтаж\nсантехники',     title: 'Монтаж сантехники бесплатно',   text: 'Установим смесители, унитаз и раковину без оплаты работ.', weight: 1 }
    ],
    'до 70 м²': [
      { short: 'Дизайн\nкухни',          title: 'Дизайн-проект кухни',              text: 'Планировка, развёртки стен и подбор материалов.', weight: 1 },
      { short: 'Скидка 7%\nна работы',   title: 'Скидка 7% на ремонтные работы',    text: 'Действует на всю смету работ по договору.', weight: 2 },
      { short: '−10% на\nматериалы',     title: 'Скидка 10% на черновые материалы', text: 'Действует на материалы, закупаемые через нашу команду.', weight: 2 },
      { short: 'Вывоз\nмусора',          title: 'Бесплатный вывоз мусора',          text: 'Вывозим строительный мусор весь срок ремонта.', weight: 2 },
      { short: 'Уборка после\nремонта',  title: 'Уборка после ремонта',             text: 'Генеральная уборка квартиры перед заездом.', weight: 2 },
      { short: '3D-визуал\nкомнаты',     title: '3D-визуализация одной комнаты',    text: 'Увидите будущий интерьер до начала работ.', weight: 1 }
    ],
    'до 100 м² и более': [
      { short: 'Дизайн всей\nквартиры',  title: 'Дизайн-проект всей квартиры',      text: 'Планировки, развёртки и визуализации — в подарок к ремонту.', weight: 1 },
      { short: 'Скидка 10%\nна работы',  title: 'Скидка 10% на ремонтные работы',   text: 'Действует на всю смету работ по договору.', weight: 1 },
      { short: '−15% на\nматериалы',     title: 'Скидка 15% на черновые материалы', text: 'Действует на материалы, закупаемые через нашу команду.', weight: 2 },
      { short: 'Вывоз\nмусора',          title: 'Бесплатный вывоз мусора',          text: 'Вывозим строительный мусор весь срок ремонта.', weight: 2 },
      { short: 'Уборка после\nремонта',  title: 'Уборка после ремонта',             text: 'Генеральная уборка квартиры перед заездом.', weight: 2 },
      { short: 'Сборка\nкухни',          title: 'Сборка и установка кухни',         text: 'Соберём и установим кухонный гарнитур без оплаты работ.', weight: 2 }
    ]
  },
};

(function () {
  'use strict';

  document.documentElement.classList.add('is-js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');


  const owner = window.OLRIGHT_OWNER || {};
  document.querySelector('[data-owner]').textContent = owner.fullName || '';
  document.querySelector('[data-inn]').textContent = owner.inn ? 'ИНН ' + owner.inn : '';
  document.querySelectorAll('[data-doc]').forEach(a => {
    const url = owner[a.dataset.doc];
    if (!url) { a.remove(); return; }
    a.href = url;
    a.hidden = false;
  });
  const online = Boolean(owner.fullName && owner.policy && owner.consent &&
    owner.version && /^https:\/\//.test(owner.endpoint));
  document.querySelector('.mail-note').hidden = online;
  if (online) {
    document.querySelector('.legal-note').hidden = false;
    document.querySelector('.form__submit').textContent = 'Заказать звонок';
  }

  const contacts = {
    phone: 'tel:' + SITE_CONFIG.phone.replace(/[^+0-9]/g, ''),
    email: 'mailto:' + SITE_CONFIG.email,
    telegram: SITE_CONFIG.telegram,
    whatsapp: SITE_CONFIG.whatsapp,
    max: SITE_CONFIG.max,
    instagram: SITE_CONFIG.instagram
  };
  document.querySelectorAll('[data-phone-text]').forEach(el => el.textContent = SITE_CONFIG.phone);
  document.querySelectorAll('[data-email]').forEach(el => el.textContent = SITE_CONFIG.email);
  document.querySelectorAll('[data-link]').forEach(el => {
    const href = contacts[el.dataset.link];
    el.hidden = !href;
    if (!href) return;
    el.href = href;
    if (href.startsWith('https:')) {
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  });

  /* ---------------- Шапка и меню ---------------- */

  const header = document.querySelector('.header');
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('site-menu');

  function setMenu(open, returnFocus) {
    menu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    header.classList.toggle('is-open', open);
    if (!open && returnFocus) menuToggle.focus();
  }

  menuToggle.addEventListener('click', function () {
    setMenu(menu.hidden);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) {
      e.preventDefault();
      setMenu(false, true);
    }
  });
  document.addEventListener('click', function (e) {
    if (!menu.hidden && !header.contains(e.target)) setMenu(false);
  });

  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------------- Слайдер «Наши работы» ---------------- */

  const gallery = document.querySelector('[data-gallery]');
  const stage = gallery.querySelector('[data-stage]');
  const cards = Array.prototype.slice.call(gallery.querySelectorAll('[data-card]'));
  const dots = Array.prototype.slice.call(gallery.querySelectorAll('[data-dot]'));
  const panels = Array.prototype.slice.call(gallery.querySelectorAll('[data-panel]'));
  const slideStatus = gallery.querySelector('[data-slide-status]');
  const titles = panels.map(panel => panel.querySelector('.gallery__title').firstChild.textContent.trim());
  const n = cards.length;
  let active = 1;

  function renderSlider(fromUser) {
    cards.forEach(function (card, i) {
      const pos = (i - active + n) % n; // 0 — центр, 1 — справа, 2 — слева
      card.classList.toggle('is-center', pos === 0);
      card.classList.toggle('is-right', pos === 1);
      card.classList.toggle('is-left', pos === 2);
      if (pos === 0) {
        card.setAttribute('aria-current', 'true');
        card.setAttribute('aria-label', 'Текущее фото: ' + titles[i]);
        card.tabIndex = -1;
      } else {
        card.removeAttribute('aria-current');
        card.setAttribute('aria-label', 'Показать фото: ' + titles[i]);
        card.tabIndex = 0;
      }
    });
    dots.forEach(function (dot, i) {
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    panels.forEach(function (panel, i) {
      panel.classList.toggle('is-active', i === active);
    });
    if (fromUser) slideStatus.textContent = 'Фото ' + (active + 1) + ' из ' + n + ': ' + titles[active];
  }

  function goTo(index) {
    const next = ((index % n) + n) % n;
    if (next === active) return;
    const hadFocusOnCard = cards.indexOf(document.activeElement) !== -1;
    active = next;
    renderSlider(true);
    // фокус остаётся на текущем фото, если он был на карточке
    if (hadFocusOnCard) cards[active].focus({ preventScroll: true });
  }

  cards.forEach(function (card, i) {
    card.addEventListener('click', function (e) {
      if (suppressClick) { e.preventDefault(); return; }
      goTo(i);
    });
  });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goTo(i); });
  });

  gallery.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
  });

  // Свайп: только горизонтальный жест; вертикальная прокрутка остаётся у страницы (touch-action: pan-y)
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let suppressClick = false;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    tracking = true;
    suppressClick = false;
    startX = e.clientX;
    startY = e.clientY;
  });
  stage.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressClick = true;
      goTo(active + (dx < 0 ? 1 : -1));
      setTimeout(function () { suppressClick = false; }, 0);
    }
  });
  stage.addEventListener('pointercancel', function () { tracking = false; });
  stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

  renderSlider(false);

  /* ---------------- FAQ ---------------- */

  const triggers = document.querySelectorAll('.accordion__trigger');
  triggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      btn.closest('.accordion__item').classList.toggle('is-open', open);
    });
  });

  /* ---------------- Форма ---------------- */

  const form = document.querySelector('[data-form]');

  // Передаём только названия целей. Счётчики здесь не загружаются.
  function trackGoal(name) {
    try {
      if (SITE_CONFIG.metrikaId && typeof window.ym === 'function') {
        window.ym(SITE_CONFIG.metrikaId, 'reachGoal', name);
      }
    } catch { /* Сбой счётчика не должен влиять на заявку. */ }
    try {
      window.olrightGoogleEvent?.(name);
    } catch { /* Аналитика необязательна для работы сайта. */ }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || link.hidden) return;
    if (link.hash === '#form-intro') trackGoal('callback_click');
    if (['phone', 'telegram', 'whatsapp', 'max', 'email', 'instagram'].includes(link.dataset.link)) {
      trackGoal(link.dataset.link + '_click');
    }
  }, true);
  form.addEventListener('input', () => trackGoal('form_start'), { once: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.intersectionRatio >= 0.25)) {
        observer.disconnect();
        trackGoal('portfolio_view');
      }
    }, { threshold: 0.25 });
    observer.observe(document.getElementById('details'));
  }

  const status = form.querySelector('[data-form-status]');
  const nameInput = form.elements.name;
  const phoneInput = form.elements.phone;
  let triedSubmit = false;

  /* Площадь (необязательно) и колесо подарков: одна попытка, результат закрепляется */
  const GIFT_KEY = 'olright-navy-gift';
  const areaBox = form.querySelector('.area');
  const areaInputs = Array.prototype.slice.call(form.querySelectorAll('input[name="area"]'));
  const gift = form.querySelector('[data-gift]');
  const giftTitle = gift.querySelector('[data-gift-title]');
  const giftText = gift.querySelector('[data-gift-text]');

  const wheel = document.querySelector('[data-wheel]');
  const wheelDialog = wheel.querySelector('[role="dialog"]');
  const wheelDisc = wheel.querySelector('[data-wheel-disc]');
  const wheelArea = wheel.querySelector('[data-wheel-area]');
  const wheelHeading = wheel.querySelector('[data-wheel-heading]');
  const wheelResult = wheel.querySelector('[data-wheel-result]');
  const wheelResultTitle = wheel.querySelector('[data-wheel-result-title]');
  const wheelResultText = wheel.querySelector('[data-wheel-result-text]');
  const wheelClose = wheel.querySelector('[data-wheel-close]');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let spinning = false;
  let wheelState = 'idle'; // idle — ждём нажатия «Крутить», done — подарок выпал
  let pendingArea = '';

  function selectedArea() {
    const checked = form.querySelector('input[name="area"]:checked');
    return checked ? checked.value : '';
  }

  function readWon() {
    try {
      const v = JSON.parse(localStorage.getItem(GIFT_KEY));
      if (v && v.title && SITE_CONFIG.gifts[v.area]) return v;
    } catch (e) { /* нет записи или приватный режим */ }
    return null;
  }
  function saveWon(v) {
    try { localStorage.setItem(GIFT_KEY, JSON.stringify(v)); } catch (e) { /* приватный режим */ }
  }

  const wheelEnabled = SITE_CONFIG.wheelEnabled;
  document.querySelector('.promo').hidden = !wheelEnabled;
  document.querySelector('[data-gift-intro]').hidden = !wheelEnabled;
  document.querySelector('[data-callback-intro]').hidden = wheelEnabled;
  let won = wheelEnabled ? readWon() : null;

  function pickIndex(list) {
    const weights = list.map(function (g) { return g.weight == null ? 1 : Math.max(0, g.weight); });
    const total = weights.reduce(function (a, b) { return a + b; }, 0);
    let r = Math.random() * total;
    for (let i = 0; i < list.length; i++) {
      if (r < weights[i]) return i;
      r -= weights[i];
    }
    return list.length - 1;
  }

  // Подарок закреплён: отмечаем его площадь и блокируем выбор других
  function applyWon() {
    if (!won) {
      areaInputs.forEach(function (input) { input.disabled = false; });
      areaBox.classList.remove('is-locked');
      gift.hidden = true;
      return;
    }
    areaInputs.forEach(function (input) {
      input.checked = input.value === won.area;
      input.disabled = true;
    });
    areaBox.classList.add('is-locked');
    giftTitle.textContent = won.title;
    giftText.textContent = won.text || '';
    gift.hidden = false;
  }

  function polar(r, deg) {
    const a = (deg - 90) * Math.PI / 180; // 0° — вверху, по часовой стрелке
    return [+(r * Math.cos(a)).toFixed(3), +(r * Math.sin(a)).toFixed(3)];
  }

  function drawWheel(list) {
    const n = list.length;
    const seg = 360 / n;
    const R = 92;
    let html = '';
    list.forEach(function (g, i) {
      const p0 = polar(R, i * seg);
      const p1 = polar(R, (i + 1) * seg);
      html += '<path class="wheel__seg wheel__seg--' + (i % 2 ? 'b' : 'a') + '" data-seg="' + i + '" d="M0 0L' +
        p0[0] + ' ' + p0[1] + 'A' + R + ' ' + R + ' 0 0 1 ' + p1[0] + ' ' + p1[1] + 'Z"/>';
    });
    // подписи: вдоль радиуса, от центра к краю
    list.forEach(function (g, i) {
      const lines = String(g.short || g.title).split('\n');
      const mid = i * seg + seg / 2 - 90;
      let t = '<g transform="rotate(' + mid.toFixed(2) + ')"><text class="wheel__label wheel__label--' +
        (i % 2 ? 'b' : 'a') + '" x="57" y="0" text-anchor="middle" dominant-baseline="central">';
      lines.forEach(function (line, k) {
        const dy = (k - (lines.length - 1) / 2) * 9.5;
        t += '<tspan x="57" y="' + dy.toFixed(2) + '">' + line.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</tspan>';
      });
      html += t + '</text></g>';
    });
    // обод с «лампочками» на границах секторов
    html += '<circle class="wheel__rim" r="95.5"/>';
    for (let i = 0; i < n * 2; i++) {
      const p = polar(95.5, i * seg / 2);
      html += '<circle class="wheel__lamp' + (i % 2 ? ' wheel__lamp--dim' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="1.9"/>';
    }
    wheelDisc.innerHTML = html;
  }

  function openWheel() {
    wheel.hidden = false;
    trackGoal('wheel_open');
    document.documentElement.classList.add('is-wheel-open');
    wheelDialog.focus();
  }
  function closeWheel() {
    if (spinning) return;
    wheel.hidden = true;
    document.documentElement.classList.remove('is-wheel-open');
    if (!won) {
      // закрыли, не покрутив: снимаем выбор, чтобы колесо можно было открыть снова
      areaInputs.forEach(function (input) { input.checked = false; });
      applyWon();
      return;
    }
    applyWon();
    gift.classList.remove('is-swap');
    void gift.offsetWidth;
    gift.classList.add('is-swap');
    const checked = form.querySelector('input[name="area"]:checked');
    (checked ? checked.closest('label') : form).scrollIntoView({ block: 'nearest' });
    nameInput.focus({ preventScroll: true });
  }

  // Выбрали площадь: показываем колесо, крутит его сам клиент кнопкой
  function prepareWheel(area) {
    const list = SITE_CONFIG.gifts[area];
    if (!list || !list.length) return;
    pendingArea = area;
    wheelState = 'idle';
    drawWheel(list);
    wheelArea.textContent = 'Площадь: ' + area;
    wheelHeading.textContent = 'Колесо подарков';
    wheelResult.hidden = true;
    wheelClose.disabled = false;
    wheelClose.textContent = 'Крутить колесо';
    wheelDisc.style.transition = 'none';
    wheelDisc.style.transform = 'rotate(0deg)';
    openWheel();
  }

  function spin(area) {
    const list = SITE_CONFIG.gifts[area];
    if (!list || !list.length) return;
    const i = pickIndex(list);
    const g = list[i];
    // фиксируем результат сразу — до анимации, чтобы перезагрузка не давала второй попытки
    won = { area: area, title: g.title, text: g.text || '' };
    saveWon(won);
    areaInputs.forEach(function (input) { input.disabled = true; });
    areaBox.classList.add('is-locked');

    wheelHeading.textContent = 'Крутим колесо подарков…';
    wheelClose.disabled = true;
    wheelClose.textContent = 'Колесо крутится…';
    spinning = true;
    wheelDialog.focus();

    const seg = 360 / list.length;
    const jitter = (Math.random() - 0.5) * seg * 0.6;
    const target = 360 * 4 - (i * seg + seg / 2) - jitter;
    const duration = reducedMotion.matches ? 0 : 7000;

    setTimeout(function () {
      void wheelDisc.getBoundingClientRect();
      wheelDisc.style.transition = duration ? 'transform ' + duration + 'ms cubic-bezier(0.3, 0.1, 0.12, 1)' : 'none';
      wheelDisc.style.transform = 'rotate(' + target.toFixed(2) + 'deg)';
      setTimeout(function () {
        spinning = false;
        wheelState = 'done';
        trackGoal('wheel_win');
        const segEl = wheelDisc.querySelector('[data-seg="' + i + '"]');
        if (segEl) segEl.classList.add('is-win');
        wheelHeading.textContent = 'Ваш подарок!';
        wheelResultTitle.textContent = g.title;
        wheelResultText.textContent = g.text || '';
        wheelResult.hidden = false;
        wheelClose.disabled = false;
        wheelClose.textContent = 'Забрать подарок';
        wheelClose.focus();
      }, duration + 150);
    }, duration ? 60 : 0);
  }

  form.addEventListener('change', function (e) {
    if (!wheelEnabled || e.target.name !== 'area') return;
    if (won) { applyWon(); return; } // попытка уже была
    prepareWheel(e.target.value);
  });
  form.addEventListener('reset', function () {
    setTimeout(applyWon, 0);
  });

  wheelClose.addEventListener('click', function () {
    if (spinning) return;
    if (wheelState === 'idle' && !won) spin(pendingArea);
    else closeWheel();
  });
  wheel.addEventListener('click', function (e) {
    if (e.target === wheel) closeWheel();
  });
  wheel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); closeWheel(); }
    if (e.key === 'Tab') { // в окне одна кнопка — фокус не уходит наружу
      e.preventDefault();
      if (!wheelClose.disabled) wheelClose.focus();
    }
  });

  applyWon();

  function phoneDigits(value) {
    let d = value.replace(/\D/g, '');
    if (d.length === 10) d = '7' + d;
    if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1);
    return d;
  }

  function validateName() {
    const v = nameInput.value.trim().replace(/\s+/g, ' ');
    if (!v) return 'Введите имя.';
    if (v.length < 2) return 'Имя слишком короткое.';
    if (!/^[A-Za-zА-Яа-яЁё\s'’-]+$/.test(v)) return 'Используйте только буквы, пробел или дефис.';
    return '';
  }

  function validatePhone() {
    const v = phoneInput.value.trim();
    if (!v) return 'Введите телефон.';
    if (/[^\d\s()+-]/.test(v)) return 'В номере допустимы цифры, пробелы, скобки, «+» и «-».';
    const d = phoneDigits(v);
    if (d.length !== 11 || d[0] !== '7') return 'Проверьте номер: нужно 11 цифр, например +7 (900) 123-45-67.';
    return '';
  }

  function showError(input, message) {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      err.textContent = message;
      err.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      err.textContent = '';
      err.hidden = true;
    }
  }

  function formatPhone(d) {
    return '+7 (' + d.slice(1, 4) + ') ' + d.slice(4, 7) + '-' + d.slice(7, 9) + '-' + d.slice(9, 11);
  }

  nameInput.addEventListener('input', function () {
    if (triedSubmit) showError(nameInput, validateName());
  });
  phoneInput.addEventListener('input', function () {
    if (triedSubmit) showError(phoneInput, validatePhone());
  });
  phoneInput.addEventListener('blur', function () {
    if (!validatePhone()) phoneInput.value = formatPhone(phoneDigits(phoneInput.value));
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    triedSubmit = true;
    status.className = 'form__status';
    status.textContent = '';

    const nameErr = validateName();
    const phoneErr = validatePhone();
    showError(nameInput, nameErr);
    showError(phoneInput, phoneErr);
    if (nameErr || phoneErr) {
      (nameErr ? nameInput : phoneInput).focus();
      status.textContent = 'Проверьте выделенные поля.';
      return;
    }

    const data = { name: nameInput.value.trim().replace(/\s+/g, ' '), phone: formatPhone(phoneDigits(phoneInput.value)) };
    const area = selectedArea();
    if (area) {
      data.area = area;
      if (won && won.area === area) data.gift = won.title;
    }

    if (online) {
      if (!form.elements.consent.checked) {
        status.textContent = 'Для отправки заявки подтвердите согласие на обработку данных.';
        form.elements.consent.focus();
        return;
      }
      const button = form.querySelector('[type=submit]');
      if (button.disabled) return;
      button.disabled = true;
      status.textContent = 'Отправляем заявку…';
      try {
        const response = await fetch(owner.endpoint, {
          method: 'POST', credentials: 'omit', redirect: 'error',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({...data, consent:true, version:owner.version}),
          signal: AbortSignal.timeout(12000)
        });
        if (response.status === 429) {
          status.textContent = 'Слишком много попыток. Подождите минуту или позвоните нам по номеру ' + SITE_CONFIG.phone + '.';
          return;
        }
        if (!response.ok || (await response.json()).ok !== true) throw new Error();
        trackGoal('lead_success');
        form.reset();
        triedSubmit = false;
        status.textContent = 'Заявка принята. Мы вам перезвоним.';
      } catch {
        status.textContent = 'Не удалось подтвердить отправку. Позвоните нам по номеру ' + SITE_CONFIG.phone + '.';
      } finally { button.disabled = false; }
      return;
    }

    const lines = ['Здравствуйте! Перезвоните мне, пожалуйста.', data.name, data.phone];
    if (data.area) lines.push('Площадь квартиры — ' + data.area);
    if (data.gift) lines.push('Подарок — ' + data.gift);
    const draft = contacts.email + '?subject=' + encodeURIComponent('Заявка на обратный звонок')
      + '&body=' + encodeURIComponent(lines.join('\r\n'));
    status.textContent = 'Отправьте письмо в почтовом приложении. Если оно не открылось, напишите на ' + SITE_CONFIG.email + ' или позвоните по номеру ' + SITE_CONFIG.phone + '.';
    window.location.href = draft;
  });
})();
