/* ОЛ’РАЙТ — демо-лендинг. Без зависимостей. */

/* =====================================================================
   КОНФИГУРАЦИЯ — меняйте контакты и ссылки только здесь.
   Пустая строка = адрес ещё не задан: ссылка работает в демо-режиме
   (показывает уведомление и никуда не переходит).
   ===================================================================== */
const SITE_CONFIG = {
  phone: {
    display: '+7 (000) 000-00-00', // как номер выглядит на странице
    tel: ''                        // номер для звонка, например '+79001234567'
  },
  telegram: '',                    // например 'https://t.me/olright'
  instagram: {
    // Главный канал: сюда ведут кнопки «Написать в Instagram».
    profile: '',                   // профиль, например 'https://www.instagram.com/olright/'
    direct: ''                     // личные сообщения, например 'https://ig.me/m/olright'
                                   // (если пусто — кнопки ведут на profile)
  },
  posts: {                         // ссылка на конкретный пост для каждого слайда
    kitchen: '',                   // 'Кухня в глубине гостиной'
    living: '',                    // 'Кухня-гостиная с открытой лестницей'
    stair: ''                      // 'Деревянные ступени и стекло'
  },
  // Подарки за выбор площади в форме. Ключ — value кнопки в index.html.
  // ВРЕМЕННЫЕ тексты: заменить на согласованные с заказчиком.
  gifts: {
    'до 30 м²':          { title: 'Дизайн-проект санузла', text: 'Планировка, раскладка плитки и сантехники — бесплатно.' },
    'до 70 м²':          { title: 'Скидка 10% на черновые материалы', text: 'Действует на материалы, закупаемые через нашу команду.' },
    'до 100 м² и более': { title: 'Дизайн-проект всей квартиры', text: 'Планировки, развёртки и визуализации — в подарок к ремонту.' }
  },
  form: {
    // Адрес рабочего канала для заявок (ваш обработчик, CRM-вебхук и т. п.).
    // Пока пусто — форма только проверяет ввод и ничего не отправляет.
    endpoint: ''
  }
};

(function () {
  'use strict';

  document.documentElement.classList.add('is-js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Уведомление ---------------- */

  const toast = document.querySelector('[data-toast]');
  let toastTimer = 0;
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  /* ---------------- Ссылки из конфигурации ---------------- */

  const DEMO_TEXT = {
    phone: 'Демонстрационный номер: звонок будет доступен после указания реального телефона.',
    telegram: 'Демонстрационная ссылка: адрес Telegram ещё не задан.',
    instagram: 'Демонстрационная ссылка: профиль Instagram ещё не задан.',
    'instagram-direct': 'Демонстрационная ссылка: адрес Instagram для сообщений ещё не задан.',
    post: 'Демонстрационная ссылка: адрес поста в Instagram ещё не задан.'
  };

  function applyLink(el, kind, url) {
    if (url) {
      el.href = kind === 'phone' ? 'tel:' + url.replace(/[^\d+]/g, '') : url;
      el.removeAttribute('data-demo');
      el.removeAttribute('aria-describedby');
      if (kind === 'phone') {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      } else {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    } else {
      el.href = '#';
      el.setAttribute('data-demo', kind);
      el.setAttribute('aria-describedby', 'demo-link-note');
      el.removeAttribute('target');
      el.removeAttribute('rel');
    }
  }

  document.querySelectorAll('[data-phone-text]').forEach(function (el) {
    el.textContent = SITE_CONFIG.phone.display;
  });
  document.querySelectorAll('[data-link="phone"]').forEach(function (el) {
    applyLink(el, 'phone', SITE_CONFIG.phone.tel);
  });
  document.querySelectorAll('[data-link="telegram"]').forEach(function (el) {
    applyLink(el, 'telegram', SITE_CONFIG.telegram);
  });
  document.querySelectorAll('[data-link="instagram"]').forEach(function (el) {
    applyLink(el, 'instagram', SITE_CONFIG.instagram.profile);
  });
  document.querySelectorAll('[data-link="instagram-direct"]').forEach(function (el) {
    applyLink(el, 'instagram-direct', SITE_CONFIG.instagram.direct || SITE_CONFIG.instagram.profile);
  });

  // Демо-ссылки: при активации показываем пометку и никуда не переходим
  document.addEventListener('click', function (e) {
    const link = e.target.closest && e.target.closest('a[data-demo]');
    if (!link) return;
    e.preventDefault();
    showToast(DEMO_TEXT[link.getAttribute('data-demo')] || 'Демонстрационная ссылка.');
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

  /* ---------------- Параллакс ---------------- */

  const backdrop = document.querySelector('.backdrop');
  const texture = document.querySelector('.backdrop__graphite');
  const plan = document.querySelector('.backdrop__plan');

  // Натуральный размер изображений
  const PLAN = { w: 1536, h: 1024, fx: 772, fy: 110 }; // fx/fy — размер «4200» над балконом
  // Кружок оси с выносной линией в верхнем левом углу листа (по x) и верх размерной линии «11400» (по y)
  const PLAN_AXIS = { x0: 216, x1: 263, lineY: 81 };
  const headerLogo = header.querySelector('.logo img');
  const TEX = { w: 1254, h: 1254 };
  const PLAN_RATIO = 0.29;   // план движется на 0,29 от пути интерфейса
  const TEX_RATIO = 0.1;     // текстура — медленнее всего
  const MAX_SCALE = 3.2;
  const PHONE_PLAN_RATIO = 0.2; // на телефонах план движется заметно; к концу страницы его нижний край поднимается
  const PHONE_SCALE = 0.65;   // масштаб плана на телефонах: крупнее — чертёж «давит» на экран

  const geo = { planX: 0, planY: 0, planLimit: 0, planRatio: PLAN_RATIO, texRatio: TEX_RATIO, texX: 0, texY: 0, texLimit: 0, moving: true };

  function measure() {
    const vw = document.documentElement.clientWidth;
    // Высота — по большому окну (фон 100lvh): на iPhone адресная строка прячется при прокрутке,
    // и расчёт не должен от этого меняться, иначе фон прыгает
    const vh = Math.max(backdrop.clientHeight, window.innerHeight);
    const scrollMax = Math.max(0, document.documentElement.scrollHeight - vh);
    const moving = !reducedMotion.matches;
    geo.moving = moving;

    const side = Math.round(Math.max(24, vw * 0.04)); // запас по бокам
    const bottom = 64;                                 // запас снизу
    const headerH = header.offsetHeight;

    // --- План: увеличенный фрагмент, «4200» под шапкой
    const phone = vw < 700;
    const planTravel = moving ? PLAN_RATIO * scrollMax : 0;
    const focusX = vw * (phone ? 0.785 : 0.66);
    const focusY = headerH + 92; // «11400» и «4200» — под шапкой, линии не пересекают контакты
    let s = phone ? PHONE_SCALE : 1.15;
    s = Math.max(s, (vw + 2 * side) / PLAN.w);
    if (phone) {
      // Телефон: чертёж не растягиваем на весь экран — лист прозрачный,
      // его нижний край может закончиться над текстурой
    } else {
      // слой должен закрывать окно на всём пути смещения
      s = Math.max(s, (vh + bottom + planTravel - focusY) / (PLAN.h - PLAN.fy));
    }
    s = Math.min(s, MAX_SCALE);

    const pw = PLAN.w * s;
    const ph = PLAN.h * s;
    // Верх листа прозрачный, поэтому он может начинаться под шапкой, но не ниже её
    let oy = Math.min(focusY - PLAN.fy * s, phone ? headerH : -8);
    let ox = focusX - PLAN.fx * s;
    const minX = vw + side - pw;
    ox = Math.min(-side, Math.max(minX, ox)); // запас по бокам
    if (!phone) {
      // Зелёный кружок оси в верхнем левом углу листа не должен попадать на логотип:
      // уводим его левее или правее логотипа — куда сдвиг меньше
      const lr = headerLogo.getBoundingClientRect();
      const gap = 20;
      const left = ox + PLAN_AXIS.x0 * s;
      const right = ox + PLAN_AXIS.x1 * s;
      if (right > lr.left - gap && left < lr.right + gap) {
        const toLeft = lr.left - gap - PLAN_AXIS.x1 * s;
        const toRight = lr.right + gap - PLAN_AXIS.x0 * s;
        const okLeft = toLeft >= minX;
        const okRight = toRight <= -side;
        if (okLeft && (!okRight || ox - toLeft <= toRight - ox)) ox = toLeft;
        else if (okRight) ox = toRight;
      }
      // Размерная линия «11400» проходит под шапкой, а не через логотип
      oy = Math.min(headerH, Math.max(oy, headerH - PLAN_AXIS.lineY * s));
    }
    plan.style.width = pw + 'px';
    plan.style.height = ph + 'px';
    geo.planX = ox;
    geo.planY = oy;
    if (phone) {
      geo.planRatio = PHONE_PLAN_RATIO;
      geo.planLimit = Infinity;
    } else {
      geo.planLimit = Math.max(0, oy + ph - vh - bottom); // смещение не открывает нижний край
      // на всём пути прокрутки план успевает пройти не больше доступного запаса
      geo.planRatio = scrollMax > 0 ? Math.min(PLAN_RATIO, geo.planLimit / scrollMax) : PLAN_RATIO;
    }

    // --- Текстура: квадрат с запасом со всех сторон
    // текстура всегда медленнее плана
    geo.texRatio = Math.min(TEX_RATIO, geo.planRatio * 0.5);
    const texTravel = moving ? geo.texRatio * scrollMax : 0;
    const t = Math.max(vw + 2 * side, vh + texTravel + 2 * side);
    texture.style.width = t + 'px';
    texture.style.height = t + 'px';
    geo.texX = (vw - t) / 2;
    geo.texY = -side;
    geo.texLimit = Math.max(0, t - side - vh - side / 2);
  }

  function render() {
    const y = geo.moving ? Math.max(0, window.scrollY) : 0;
    const py = geo.planY - Math.min(y * geo.planRatio, geo.planLimit);
    const ty = geo.texY - Math.min(y * geo.texRatio, geo.texLimit);
    plan.style.transform = 'translate3d(' + geo.planX.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0)';
    texture.style.transform = 'translate3d(' + geo.texX.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)';
  }

  let frame = 0;
  function onScroll() {
    updateHeader();
    if (!geo.moving || frame) return;
    frame = requestAnimationFrame(function () { frame = 0; render(); });
  }

  let measureFrame = 0;
  let measuredKey = '';
  function remeasure(e) {
    if (measureFrame) return;
    measureFrame = requestAnimationFrame(function () {
      measureFrame = 0;
      // Пересчитываем, только если изменилась ширина, длина страницы или высота большого окна.
      // Показ/скрытие адресной строки меняет лишь innerHeight — его пропускаем
      const key = [document.documentElement.clientWidth, document.documentElement.scrollHeight,
        backdrop.clientHeight, reducedMotion.matches].join('|');
      if (key === measuredKey) return;
      measuredKey = key;
      measure();
      render();
    });
  }

  measure();
  render();
  updateHeader();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', remeasure);
  window.addEventListener('orientationchange', remeasure);
  window.addEventListener('load', remeasure);
  if (window.ResizeObserver) new ResizeObserver(remeasure).observe(document.body);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', remeasure);
  else if (reducedMotion.addListener) reducedMotion.addListener(remeasure);

  /* ---------------- Слайдер «Наши работы» ---------------- */

  // Тексты подписей — в index.html (.gallery__panel); здесь ключи постов и названия для доступных подписей
  const SLIDES = [
    { key: 'kitchen', title: 'Кухня в глубине гостиной' },
    { key: 'living', title: 'Кухня-гостиная с открытой лестницей' },
    { key: 'stair', title: 'Деревянные ступени и стекло' }
  ];

  const gallery = document.querySelector('[data-gallery]');
  const stage = gallery.querySelector('[data-stage]');
  const cards = Array.prototype.slice.call(gallery.querySelectorAll('[data-card]'));
  const dots = Array.prototype.slice.call(gallery.querySelectorAll('[data-dot]'));
  const panels = Array.prototype.slice.call(gallery.querySelectorAll('[data-panel]'));
  const postLink = gallery.querySelector('[data-post-link]');
  const slideStatus = gallery.querySelector('[data-slide-status]');
  const n = SLIDES.length;
  let active = 1; // в центре — living-room.jpg

  function renderSlider(fromUser) {
    cards.forEach(function (card, i) {
      const pos = (i - active + n) % n; // 0 — центр, 1 — справа, 2 — слева
      card.classList.toggle('is-center', pos === 0);
      card.classList.toggle('is-right', pos === 1);
      card.classList.toggle('is-left', pos === 2);
      if (pos === 0) {
        card.setAttribute('aria-current', 'true');
        card.setAttribute('aria-label', 'Текущее фото: ' + SLIDES[i].title);
        card.tabIndex = -1;
      } else {
        card.removeAttribute('aria-current');
        card.setAttribute('aria-label', 'Показать фото: ' + SLIDES[i].title);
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
    const slide = SLIDES[active];
    applyLink(postLink, 'post', SITE_CONFIG.posts[slide.key]);
    if (fromUser) slideStatus.textContent = 'Фото ' + (active + 1) + ' из ' + n + ': ' + slide.title;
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
      remeasure(); // высота страницы изменилась — пересчитываем запас фона
    });
  });

  /* ---------------- Форма ---------------- */

  const form = document.querySelector('[data-form]');
  const status = form.querySelector('[data-form-status]');
  const nameInput = form.elements.name;
  const phoneInput = form.elements.phone;
  let triedSubmit = false;

  /* Площадь (необязательно) и подарок за выбор */
  const gift = form.querySelector('[data-gift]');
  const giftTitle = gift.querySelector('[data-gift-title]');
  const giftText = gift.querySelector('[data-gift-text]');

  function selectedArea() {
    const checked = form.querySelector('input[name="area"]:checked');
    return checked ? checked.value : '';
  }

  function updateGift() {
    const g = SITE_CONFIG.gifts[selectedArea()];
    if (!g) { gift.hidden = true; return; }
    const wasHidden = gift.hidden;
    giftTitle.textContent = g.title;
    giftText.textContent = g.text || '';
    gift.hidden = false;
    if (!wasHidden) {
      // смена подарка: короткая вспышка вместо повторного «выезда»
      gift.classList.remove('is-swap');
      void gift.offsetWidth;
      gift.classList.add('is-swap');
    }
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'area') updateGift();
  });
  form.addEventListener('reset', function () {
    setTimeout(updateGift, 0);
  });

  function phoneDigits(value) {
    let d = value.replace(/\D/g, '');
    if (d.length === 10) d = '7' + d;
    if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1);
    return d;
  }

  function validateName() {
    const v = nameInput.value.trim();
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

  /**
   * Подключение реальной отправки заявки.
   * Задайте SITE_CONFIG.form.endpoint и при необходимости поменяйте формат запроса.
   * В демо-режиме (endpoint пуст) функция не вызывается — данные никуда не уходят.
   */
  function sendLead(data) {
    return fetch(SITE_CONFIG.form.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
    });
  }

  form.addEventListener('submit', function (e) {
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

    const data = { name: nameInput.value.trim(), phone: formatPhone(phoneDigits(phoneInput.value)) };
    const area = selectedArea();
    if (area) {
      data.area = area;
      if (SITE_CONFIG.gifts[area]) data.gift = SITE_CONFIG.gifts[area].title;
    }

    if (!SITE_CONFIG.form.endpoint) {
      // Демо: ничего не отправляем и не сохраняем
      form.reset();
      triedSubmit = false;
      status.classList.add('is-ok');
      status.textContent = 'Демо-форма: данные проверены. Отправка будет доступна после подключения рабочего канала.';
      return;
    }

    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    status.textContent = 'Отправляем…';
    sendLead(data).then(function () {
      form.reset();
      triedSubmit = false;
      status.classList.add('is-ok');
      status.textContent = 'Спасибо! Заявка отправлена, мы перезвоним.';
    }).catch(function () {
      status.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.';
    }).then(function () {
      submit.disabled = false;
    });
  });
})();
