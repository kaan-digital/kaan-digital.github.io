/* =========================================================================
   KAAN DIGITAL — Démarrage : routeur, rendu, interactions globales
   ========================================================================= */
(function () {
  const K = window.KAAN, I = K.icon;
  const app = document.getElementById('app');

  /* ---------- Table des routes ---------- */
  const route = () => {
    const parts = K.path().split('/').filter(Boolean);
    const [a, b, c] = parts;
    if (!a) return K.pages.home();
    if (a === 'catalogue') { history.replaceState(null, '', '#/sites'); return K.pages.catalog(); }
    if (a === 'sites' && !b) return K.pages.catalog();
    if (a === 'sites' || a === 'site') return K.pages.detail(b);
    if (a === 'extensions') return K.pages.extensions();
    if (a === 'comment-ca-marche') return K.pages.how();
    if (a === 'a-propos') return K.pages.about();
    if (a === 'faq') return K.pages.faq();
    if (a === 'contact') return K.pages.contact();
    if (a === 'commande') return K.pages.checkout();
    if (a === 'confirmation') return K.pages.confirmation();
    if (a === 'notice') return K.pages.notice(b);
    if (a === 'demo') { history.replaceState(null, '', '#/sites'); return K.pages.catalog(); }
    if (['cgv', 'mentions-legales', 'confidentialite'].includes(a)) return K.pages.legal(a);
    return K.pages.notFound();
  };

  /* ---------- Statistiques anonymes, sans cookie (GoatCounter) ----------
     Actives seulement si KAAN.config.goatcounter est renseigné (js/data.js). */
  const attente = [];
  const compter = v => { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(v); else if (K.config.goatcounter) attente.push(v); };
  K.count = (nom, titre) => compter({ path: nom, title: titre || nom, event: true });
  if (K.config.goatcounter) {
    window.goatcounter = { no_onload: true };
    const s = document.createElement('script');
    s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${K.config.goatcounter}.goatcounter.com/count`;
    s.onload = () => { while (attente.length) compter(attente.shift()); };
    document.head.append(s);
  }

  /* ---------- Rendu d'une page ---------- */
  let derniere = null;
  K.render = () => {
    const page = route();
    const bare = !!page.bare;
    app.innerHTML = (bare ? '' : K.header()) + `<main id="main" tabindex="-1">${page.html}</main>` + (bare ? '' : K.footer());
    document.getElementById('decor').innerHTML = bare ? '' : K.decor();
    document.body.classList.toggle('has-mobile-bar', !!page.mobileBar);
    document.getElementById('cookie-root').innerHTML = K.cookieBar();
    K.seo(page.title, page.desc, page.jsonld);
    page.after && page.after();
    observeReveal();
    onScroll();
    K.syncThemeButtons && K.syncThemeButtons();
    K.afterRender && K.afterRender();
    if (K.path() !== derniere) { derniere = K.path(); compter({ path: derniere || '/', title: page.title || 'Accueil' }); }
  };

  /* ---------- Apparition au défilement ---------- */
  let io;
  const observeReveal = () => {
    const els = K.$$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    io && io.disconnect();
    io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(e => io.observe(e));
  };

  /* ---------- Défilement : en-tête et bouton retour en haut ---------- */
  const toTop = document.getElementById('to-top');
  const onScroll = () => {
    const y = window.scrollY;
    document.getElementById('site-header')?.classList.toggle('scrolled', y > 20);
    toTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Clics globaux (délégation) ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.id === 'menu-toggle') {
      const menu = document.getElementById('mobile-menu'), open = !menu.classList.contains('open');
      menu.classList.toggle('open', open); t.setAttribute('aria-expanded', open); t.innerHTML = I(open ? 'close' : 'menu', 20);
      return;
    }
    if (t.matches('[data-close]') ) { K.closeModal(); if (t.tagName === 'BUTTON') return; }
    if (t.dataset.scroll) { e.preventDefault(); document.getElementById(t.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }); return; }
    if (t.dataset.demo) return K.leadModal(t.dataset.demo);
    if (t.dataset.quote) return K.quoteModal(t.dataset.quote);
    if (t.dataset.order) { K.state.activeModel = t.dataset.order; K.save(); return K.go('/commande'); }
    if (t.dataset.cookie) { K.state.cookies = t.dataset.cookie; try { localStorage.setItem('kaan-cookies', t.dataset.cookie); } catch (er) {} document.getElementById('cookie-root').innerHTML = ''; return; }
    const a = t.dataset.action;
    if (a === 'search') { K.go('/sites'); setTimeout(() => document.getElementById('cat-search-top')?.focus(), 80); }
    if (a === 'theme') K.toggleTheme();
    if (a === 'wa-missing') K.info('WhatsApp', 'Le numéro WhatsApp de KAAN DIGITAL sera ajouté avant la mise en ligne. Le bouton ouvrira alors une conversation avec un message prérempli.');
    if (a === 'cookies') K.info('Gestion des cookies', 'Ce site n’utilise aucun cookie publicitaire ni de suivi : il n’y a donc rien à accepter ni à refuser. Votre navigateur garde seulement vos préférences d’affichage et la sélection en cours.' + (K.config.goatcounter ? ' Les visites sont comptées de façon anonyme, sans cookie.' : ''),
      `<p><a href="#/confidentialite">Lire la politique de confidentialité</a></p>`);
  });

  /* Fermeture des modales : fond et touche Échap */
  document.getElementById('modal-root').addEventListener('click', e => { if (e.target.id === 'modal-bg') K.closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { K.closeDrawer && K.closeDrawer(); K.closeModal(); const m = document.getElementById('mobile-menu'); if (m?.classList.contains('open')) document.getElementById('menu-toggle').click(); }
  });

  /* ---------- Blocs déroulants : survol (ordinateur), toucher et clavier ---------- */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  K.afterRender = () => {
    K.$$('.xp').forEach(x => {
      const head = x.querySelector('.xp-head');
      const set = (open) => { x.classList.toggle('open', open); head.setAttribute('aria-expanded', open); };
      head.addEventListener('click', () => { x.dataset.pinned = x.classList.contains('open') && x.dataset.pinned ? '' : '1'; set(!!x.dataset.pinned); });
      if (canHover) {
        x.addEventListener('mouseenter', () => set(true));
        x.addEventListener('mouseleave', () => { if (!x.dataset.pinned) set(false); });
      }
    });
  };

  /* ---------- Thème clair / sombre (mémorisé) ---------- */
  K.syncThemeButtons = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    K.$$('.theme-toggle').forEach(b => { b.setAttribute('aria-label', dark ? 'Passer en mode clair' : 'Passer en mode sombre'); b.setAttribute('aria-pressed', dark); });
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0F1A2E' : '#F6F1E7');
  };
  K.toggleTheme = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('kaan-theme', next); } catch (e) {}
    K.syncThemeButtons();
  };

  /* ---------- Navigation ---------- */
  window.addEventListener('hashchange', () => { document.body.classList.remove('drawer-open', 'no-scroll'); K.closeModal(); window.scrollTo(0, 0); K.render(); document.getElementById('main')?.focus({ preventScroll: true }); });
  K.render();
})();
