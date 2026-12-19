(() => {
  'use strict';
  const key = 'olright.google.analytics.v1';
  const id = 'GTM-MD6C6R6N';
  if (document.querySelector('[data-google-choice]')) return;
  // The legacy page immediately redirects to the canonical landing page.
  if (document.querySelector('link[rel="canonical"][href="https://olright.ru/"]') &&
      !document.querySelector('main')) return;

  let choice;
  try { choice = localStorage.getItem(key); } catch { /* Storage may be disabled. */ }

  function enable() {
    if (window.olrightGoogleEvent) return;
    const queue = window.dataLayer = window.dataLayer || [];
    function gtag() { queue.push(arguments); }
    window.gtag = window.gtag || gtag;
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    queue.push({'gtm.start': Date.now(), event: 'gtm.js'});
    window.olrightGoogleEvent = event => queue.push({event});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
    document.head.appendChild(tag);
  }

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.dataset.googleChoice = '';
  settings.textContent = 'Аналитика Google';
  settings.style.cssText = 'display:block;margin:12px auto;padding:10px;background:transparent;color:inherit;font:inherit;font-size:14px;text-decoration:underline;border:0;cursor:pointer';
  (document.querySelector('footer') || document.querySelector('main') || document.body).append(settings);

  const banner = document.createElement('aside');
  banner.setAttribute('aria-label', 'Аналитика Google');
  banner.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:1000;box-sizing:border-box;width:min(410px,calc(100% - 24px));max-height:85vh;overflow:auto;background:#122134;color:#fff;padding:18px;border:1px solid #ffffff50;border-radius:12px;font:15px/1.45 Arial,sans-serif;box-shadow:0 6px 26px #0004';
  banner.innerHTML = 'Разрешить Google использовать cookie для статистики посещений и заявок? Яндекс Метрика работает отдельно. <a style="color:#ffcab0;text-decoration:underline" href="privacy.html#analytics">Подробнее</a><div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap"></div>';
  for (const [value, label] of [['yes', 'Разрешить'], ['no', 'Отказаться']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.style.cssText = 'flex:1;padding:10px;border:1px solid #efbeab;border-radius:6px;color:white;background:transparent;font:inherit;cursor:pointer';
    button.onclick = () => {
      try { localStorage.setItem(key, value); } catch { /* Apply only on this page. */ }
      banner.hidden = true;
      if (value === 'yes') enable();
      else if (window.olrightGoogleEvent) location.reload();
    };
    banner.lastElementChild.append(button);
  }
  banner.hidden = choice === 'yes' || choice === 'no';
  document.body.append(banner);
  settings.onclick = () => {
    banner.hidden = !banner.hidden;
    if (!banner.hidden) banner.querySelector('button').focus();
  };
  if (choice === 'yes') enable();
})();
