(() => {
  const measurementId = 'G-KXE39KK6GV';
  const preferenceKey = 'sn-analytics';
  const panel = document.querySelector('.analytics-preferences');
  const settings = document.querySelector('.analytics-settings');
  if (!panel || !settings) return;

  let preference;
  try { preference = localStorage.getItem(preferenceKey); } catch {}
  let started = false;
  let openedFromSettings = false;
  const disableFlag = 'ga-disable-' + measurementId;
  const [, route, itemId] = location.pathname.split('/');
  const consent = {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  };

  function track(name, parameters = {}) {
    if (preference === 'allow' && started) gtag('event', name, parameters);
  }

  function gtag() { window.dataLayer.push(arguments); }

  function start() {
    if (started || preference !== 'allow' || location.hostname !== '2ndnature.co.za') return;
    started = true;
    window[disableFlag] = false;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', consent);
    gtag('consent', 'update', { ...consent, analytics_storage: 'granted' });
    gtag('js', new Date());

    const page = new URL(location.pathname, location.origin);
    const query = new URLSearchParams(location.search);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      const value = query.get(key);
      if (value && /^[a-z][a-z0-9_-]{0,79}$/i.test(value)) page.searchParams.set(key, value);
    }
    gtag('config', measurementId, {
      page_location: page.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    if (route === 'watch' && itemId) track('view_item', { items: [{ item_id: itemId }] });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  function applyChoice(choice) {
    preference = choice;
    if (choice === 'allow') {
      window[disableFlag] = false;
      if (started) gtag('consent', 'update', { ...consent, analytics_storage: 'granted' });
      start();
    } else {
      window[disableFlag] = true;
      if (started) gtag('consent', 'update', consent);
      for (const cookie of ['_ga', '_ga_' + measurementId.slice(2)]) {
        document.cookie = cookie + '=; Max-Age=0; Path=/; Secure';
        document.cookie = cookie + '=; Max-Age=0; Path=/; Secure; Domain=2ndnature.co.za';
      }
    }
    panel.hidden = true;
  }

  panel.hidden = preference === 'allow' || preference === 'decline';
  settings.hidden = false;
  settings.addEventListener('click', () => {
    openedFromSettings = true;
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  panel.addEventListener('click', event => {
    const choice = event.target.closest('[data-analytics-choice]')?.dataset.analyticsChoice;
    if (!choice) return;
    const restoreFocus = openedFromSettings;
    openedFromSettings = false;
    applyChoice(choice);
    try { localStorage.setItem(preferenceKey, choice); } catch {}
    if (restoreFocus) settings.focus({ preventScroll: true });
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceKey) applyChoice(event.newValue === 'allow' ? 'allow' : 'decline');
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const target = new URL(link.href);
    const [, section, id] = target.pathname.split('/');
    if (target.origin === location.origin && section === 'services' && id && target.searchParams.get('intent') === 'buy') {
      track('buy_click', { item_id: id });
    }
    if (target.hostname === 'wa.me') {
      const id = link.closest('.saved-watch')?.querySelector('a[href^="/watch/"]')?.pathname.split('/')[2] || itemId;
      track('whatsapp_click', id ? { item_id: id } : {});
    }
  });
  document.addEventListener('sn-request-accepted', event => {
    const { intent, watchRequest } = event.detail;
    track('generate_lead', {
      request_type: intent,
      ...(watchRequest && itemId ? { item_id: itemId } : {}),
    });
  });
  start();
})();
