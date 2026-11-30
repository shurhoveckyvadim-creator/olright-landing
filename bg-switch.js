/* ВРЕМЕННО, ТОЛЬКО ДЛЯ ПОКАЗА ЗАКАЗЧИКУ.
   Кнопка выбора цвета фона в шапке: 1 — угольный (как сейчас), 2 — тёмно-синий графит.
   Перед выкладкой на общий сервер: удалить этот файл и строку
   <script src="bg-switch.js"></script> в index.html. Больше ничего не трогать. */
(function () {
  'use strict';

  var KEY = 'olright-demo-bg';
  var OPTIONS = [
    { id: 'coal', name: 'Угольный', note: '1 — как сейчас', color: '#0d0c0b' },
    { id: 'navy', name: 'Тёмно-синий графит', note: '2 — новый', color: '#16233a' }
  ];

  var root = document.documentElement;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* приватный режим */ }
  }

  // Ставим фон сразу, до отрисовки, чтобы не было вспышки после перезагрузки
  var current = read() === 'navy' ? 'navy' : 'coal';
  root.setAttribute('data-bg', current);

  var css = [
    /* --- Синий графит: перекрашиваем фон и все тёмные подложки --- */
    'html[data-bg="navy"]{--bg:#16233a;--graphite:#1a2944;--veil:rgba(22,35,58,.78);--veil-strong:rgba(22,35,58,.9);background:#16233a}',
    'html[data-bg="navy"] .backdrop{background:#16233a}',
    '.bgdemo-tint{position:absolute;inset:0;z-index:5;pointer-events:none;background:#16233a;mix-blend-mode:screen;opacity:0;transition:opacity .35s ease}',
    'html[data-bg="navy"] .bgdemo-tint{opacity:1}',
    'html[data-bg="navy"] .header::before{background:linear-gradient(rgba(22,35,58,.82),rgba(22,35,58,.55) 70%,rgba(22,35,58,0))}',
    'html[data-bg="navy"] .header.is-scrolled,html[data-bg="navy"] .header.is-open{background:rgba(22,35,58,.9)}',
    '@supports (backdrop-filter:blur(8px)){html[data-bg="navy"] .header.is-scrolled,html[data-bg="navy"] .header.is-open{background:rgba(22,35,58,.78)}}',
    'html[data-bg="navy"] .hero__inner::before{background:radial-gradient(ellipse 70% 75% at 22% 62%,rgba(22,35,58,.82),rgba(22,35,58,.4) 55%,rgba(22,35,58,0) 78%)}',
    'html[data-bg="navy"] .accordion{background:rgba(16,26,44,.9)}',
    'html[data-bg="navy"] .accordion__item.is-open{background:rgba(32,47,74,.9)}',
    'html[data-bg="navy"] .field__input,html[data-bg="navy"] .area__chip{background:rgba(14,23,39,.85)}',
    'html[data-bg="navy"] .form__status.is-ok{background:rgba(28,42,66,.9)}',
    'html[data-bg="navy"] .toast{background:rgba(18,29,48,.96)}',
    'html[data-bg="navy"] .btn--ghost{background:rgba(22,35,58,.35)}',
    'html[data-bg="navy"] .btn--ghost:hover{background:rgba(22,35,58,.6)}',
    'html[data-bg="navy"] .ig-card,html[data-bg="navy"] .gift{background:linear-gradient(135deg,rgba(179,84,47,.24),rgba(179,84,47,.06) 60%,rgba(179,84,47,0)),rgba(18,29,48,.94)}',
    'html[data-bg="navy"] .ig-card__icon,html[data-bg="navy"] .gift__icon{background:rgba(22,35,58,.5)}',
    'html[data-bg="navy"] .wheel__dialog{background:radial-gradient(ellipse 90% 60% at 50% 38%,rgba(179,84,47,.2),rgba(179,84,47,0) 70%),rgba(18,29,48,.98)}',
    'html[data-bg="navy"] .wheel__seg--b{fill:#1f3050}html[data-bg="navy"] .wheel__seg--b.is-win{fill:#2f4570}html[data-bg="navy"] .wheel__hub{background:#16233a}',

    /* --- Сама кнопка: по центру между логотипом и контактами --- */
    '.bgdemo{position:relative;flex:none;margin-left:auto}',
    '.bgdemo__btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 12px 0 8px;border:1px solid var(--line-strong);border-radius:20px;background:rgba(0,0,0,.25);color:var(--text-strong);font-size:14px;line-height:1;cursor:pointer;white-space:nowrap;transition:border-color .2s ease}',
    '.bgdemo__btn:hover,.bgdemo__btn[aria-expanded="true"]{border-color:var(--accent)}',
    '.bgdemo__dot{display:block;width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:linear-gradient(135deg,#0d0c0b 50%,#16233a 50%);flex:none}',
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
    '@media (max-width:479px){.bgdemo__label{display:none}.bgdemo__btn{padding:0 9px 0 7px;gap:6px}}'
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
    if (meta) meta.setAttribute('content', id === 'navy' ? '#16233a' : '#0d0c0b');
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
