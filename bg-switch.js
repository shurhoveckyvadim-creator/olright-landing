/* ВРЕМЕННО, ТОЛЬКО ДЛЯ ПОКАЗА ЗАКАЗЧИКУ.
   Кнопка выбора цвета фона в шапке: 1 — угольный (как сейчас), 2–5 — цветные варианты (6-й, светлый, не добавлен).
   Перед выкладкой на общий сервер: удалить этот файл и строку
   <script src="bg-switch.js"></script> в index.html. Больше ничего не трогать. */
(function () {
  'use strict';

  var KEY = 'olright-demo-bg';
  // c — оттенки темы (r,g,b): bg — фон, dark/darker/panel/light/status — подложки, segB/win — сектор колеса
  var OPTIONS = [
    { id: 'coal', name: 'Угольный', note: '1 — как сейчас', color: '#0d0c0b' },
    { id: 'navy', name: 'Тёмно-синий графит', note: '2 — #16233A', color: '#16233a',
      c: { bg: '22,35,58', graphite: '#1a2944', dark: '16,26,44', darker: '14,23,39', panel: '18,29,48', light: '32,47,74', status: '28,42,66', segB: '#1f3050', win: '#2f4570' } },
    { id: 'espresso', name: 'Тёплый эспрессо', note: '3 — #2A1A12', color: '#2a1a12',
      c: { bg: '42,26,18', graphite: '#301f16', dark: '32,20,14', darker: '26,16,11', panel: '36,22,15', light: '58,38,28', status: '50,32,23', segB: '#3a261b', win: '#55392a' } },
    { id: 'pine', name: 'Глубокий хвойный', note: '4 — #182219', color: '#182219',
      c: { bg: '24,34,25', graphite: '#1c281d', dark: '17,25,18', darker: '14,21,15', panel: '20,29,21', light: '34,48,36', status: '30,42,31', segB: '#213024', win: '#31473a' } },
    { id: 'blueprint', name: 'Чертёжная синька', note: '5 — #123A66', color: '#123a66',
      c: { bg: '18,58,102', graphite: '#164270', dark: '12,42,76', darker: '10,34,62', panel: '14,46,82', light: '28,74,126', status: '24,66,112', segB: '#1a4a80', win: '#2a62a0' } }
  ];
  var IDS = OPTIONS.map(function (o) { return o.id; });

  // Правила перекраски для одной темы (раньше были прописаны только для синего графита)
  function themeCss(o) {
    var c = o.c, h = 'html[data-bg="' + o.id + '"]', rgba = function (v, a) { return 'rgba(' + v + ',' + a + ')'; };
    return [
      h + '{--bg:' + o.color + ';--graphite:' + c.graphite + ';--veil:' + rgba(c.bg, .78) + ';--veil-strong:' + rgba(c.bg, .9) + ';background:' + o.color + '}',
      h + ' .backdrop{background:' + o.color + '}',
      h + ' .bgdemo-tint{opacity:1;background:' + o.color + '}',
      h + ' .header::before{background:linear-gradient(' + rgba(c.bg, .82) + ',' + rgba(c.bg, .55) + ' 70%,' + rgba(c.bg, 0) + ')}',
      h + ' .header.is-scrolled,' + h + ' .header.is-open{background:' + rgba(c.bg, .9) + '}',
      '@supports (backdrop-filter:blur(8px)){' + h + ' .header.is-scrolled,' + h + ' .header.is-open{background:' + rgba(c.bg, .78) + '}}',
      h + ' .hero__inner::before{background:radial-gradient(ellipse 70% 75% at 22% 62%,' + rgba(c.bg, .82) + ',' + rgba(c.bg, .4) + ' 55%,' + rgba(c.bg, 0) + ' 78%)}',
      h + ' .accordion{background:' + rgba(c.dark, .9) + '}',
      h + ' .accordion__item.is-open{background:' + rgba(c.light, .9) + '}',
      h + ' .field__input,' + h + ' .area__chip{background:' + rgba(c.darker, .85) + '}',
      h + ' .form__status.is-ok{background:' + rgba(c.status, .9) + '}',
      h + ' .toast{background:' + rgba(c.panel, .96) + '}',
      h + ' .btn--ghost{background:' + rgba(c.bg, .35) + '}',
      h + ' .btn--ghost:hover{background:' + rgba(c.bg, .6) + '}',
      h + ' .ig-card,' + h + ' .gift{background:linear-gradient(135deg,rgba(179,84,47,.24),rgba(179,84,47,.06) 60%,rgba(179,84,47,0)),' + rgba(c.panel, .94) + '}',
      h + ' .ig-card__icon,' + h + ' .gift__icon{background:' + rgba(c.bg, .5) + '}',
      h + ' .wheel__dialog{background:radial-gradient(ellipse 90% 60% at 50% 38%,rgba(179,84,47,.2),rgba(179,84,47,0) 70%),' + rgba(c.panel, .98) + '}',
      h + ' .wheel__seg--b{fill:' + c.segB + '}' + h + ' .wheel__seg--b.is-win{fill:' + c.win + '}' + h + ' .wheel__hub{background:' + o.color + '}'
    ].join('\n');
  }

  var root = document.documentElement;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* приватный режим */ }
  }

  // Ставим фон сразу, до отрисовки, чтобы не было вспышки после перезагрузки
  var current = IDS.indexOf(read()) !== -1 ? read() : 'coal';
  root.setAttribute('data-bg', current);

  var css = [
    /* --- Цветные темы: перекрашиваем фон и все тёмные подложки --- */
    OPTIONS.filter(function (o) { return o.c; }).map(themeCss).join('\n'),
    '.bgdemo-tint{position:absolute;inset:0;z-index:5;pointer-events:none;mix-blend-mode:screen;opacity:0;transition:opacity .35s ease}',

    /* --- Сама кнопка: по центру между логотипом и контактами --- */
    '.bgdemo{position:relative;flex:none;margin-left:auto}',
    '.bgdemo__btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 12px 0 8px;border:1px solid var(--line-strong);border-radius:20px;background:rgba(0,0,0,.25);color:var(--text-strong);font-size:14px;line-height:1;cursor:pointer;white-space:nowrap;transition:border-color .2s ease}',
    '.bgdemo__btn:hover,.bgdemo__btn[aria-expanded="true"]{border-color:var(--accent)}',
    '.bgdemo__dot{display:block;width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:conic-gradient(#0d0c0b 0 72deg,#16233a 0 144deg,#2a1a12 0 216deg,#182219 0 288deg,#123a66 0);flex:none}',
    '.bgdemo__caret{width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg);transition:transform .2s ease}',
    '.bgdemo__btn[aria-expanded="true"] .bgdemo__caret{transform:translateY(2px) rotate(-135deg)}',
    '.bgdemo__menu{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);min-width:236px;margin:0;padding:6px;list-style:none;border:1px solid var(--line-strong);border-radius:10px;background:rgba(20,20,22,.97);box-shadow:0 18px 36px rgba(0,0,0,.5);z-index:40}',
    '.bgdemo__menu[hidden]{display:none}',
    '.bgdemo__title{padding:6px 10px 8px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--text-muted)}',
    '.bgdemo__opt{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border:0;border-radius:6px;background:none;color:var(--text-strong);text-align:left;cursor:pointer}',
    '.bgdemo__opt:hover{background:rgba(255,255,255,.07)}',
    '.bgdemo__opt[aria-checked="true"]{background:rgba(223,118,80,.16)}',
    '.bgdemo__sw{width:30px;height:30px;border-radius:6px;border:1px solid rgba(255,255,255,.35);flex:none}',
    '.bgdemo__txt{display:flex;white-space:nowrap;flex-direction:column;gap:2px;font-size:15px;line-height:1.2}',
    '.bgdemo__txt small{font-size:12px;color:var(--text-muted)}',
    '.bgdemo__check{margin-left:auto;color:var(--accent);visibility:hidden}',
    '.bgdemo__opt[aria-checked="true"] .bgdemo__check{visibility:visible}',
    /* На телефоне места мало: оставляем только кружок со стрелкой */
    /* На телефоне кнопка уходит под логотип, слева — шапка остаётся свободной */
    '@media (max-width:479px){.header__inner{position:relative}.bgdemo{position:absolute;left:var(--pad);top:calc(100% - 2px);margin:0}.bgdemo__btn{height:34px;padding:0 10px 0 6px;gap:6px;font-size:13px;background:rgba(0,0,0,.45)}.bgdemo__dot{width:20px;height:20px}.bgdemo__menu{left:0;transform:none}.bgdemo{transition:opacity .2s ease,visibility .2s}.header.is-scrolled .bgdemo{opacity:0;visibility:hidden}}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'bgdemo-style';
  style.textContent = css;
  document.head.appendChild(style);

  function apply(id) {
    current = id;
    root.setAttribute('data-bg', id);
    save(id);
    var meta = document.querySelector('meta[name="theme-color"]');
    var opt = OPTIONS[IDS.indexOf(id)];
    if (meta && opt) meta.setAttribute('content', opt.color);
  }

  function build() {
    var backdrop = document.querySelector('.backdrop');
    if (backdrop) {
      var tint = document.createElement('div');
      tint.className = 'bgdemo-tint';
      backdrop.appendChild(tint);
    }

    var logo = document.querySelector('.header__inner .logo');
    if (!logo) return;

    var wrap = document.createElement('div');
    wrap.className = 'bgdemo';
    wrap.innerHTML =
      '<button class="bgdemo__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="bgdemo-menu" aria-label="Выбор цвета фона">' +
        '<span class="bgdemo__dot" aria-hidden="true"></span>' +
        '<span class="bgdemo__label">Цвет фона</span>' +
        '<span class="bgdemo__caret" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="bgdemo__menu" id="bgdemo-menu" role="radiogroup" aria-label="Цвет фона" hidden>' +
        '<div class="bgdemo__title">Цвет фона · демо</div>' +
        OPTIONS.map(function (o) {
          return '<button class="bgdemo__opt" type="button" role="radio" data-bg="' + o.id + '" aria-checked="false">' +
            '<span class="bgdemo__sw" style="background:' + o.color + '"></span>' +
            '<span class="bgdemo__txt">' + o.name + '<small>' + o.note + '</small></span>' +
            '<span class="bgdemo__check" aria-hidden="true">✓</span>' +
          '</button>';
        }).join('') +
      '</div>';
    logo.insertAdjacentElement('afterend', wrap);

    var btn = wrap.querySelector('.bgdemo__btn');
    var menu = wrap.querySelector('.bgdemo__menu');
    var opts = wrap.querySelectorAll('.bgdemo__opt');

    function sync() {
      for (var i = 0; i < opts.length; i++) {
        opts[i].setAttribute('aria-checked', String(opts[i].getAttribute('data-bg') === current));
      }
    }
    function open(state) {
      menu.hidden = !state;
      btn.setAttribute('aria-expanded', String(state));
      if (state) sync();
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      open(menu.hidden);
    });
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener('click', function (e) {
        e.stopPropagation();
        apply(this.getAttribute('data-bg'));
        sync();
      });
    }
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) open(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); }
    });

    apply(current);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
