/* =========================================================================
   KAAN DIGITAL — Cœur : état, utilitaires, icônes, routeur, SEO
   Contact, devis et commande partent par e-mail (voir K.sendData, ui.js). Aucun paiement en ligne.
   ========================================================================= */
(function () {
  const K = window.KAAN;

  /* ---------- État (conservé pendant la session du navigateur) ---------- */
  const STORE_KEY = 'kaan-digital-state-v6-2';
  const defaults = {
    activeModel: null,
    selected: {},        // { modelId: { extId: true } }
    providers: {},       // { modelId: { booking: 'calcom', payment: 'stripe' } }
    languages: {},       // { modelId: 1..5 }  langues supplémentaires (07)
    formula: {},         // { modelId: 'essentiel' | 'personnalise' | 'complet' | 'cle-en-main' | 'sur-mesure' }
    pagesSel: {},        // { modelId: [ids de pages cochées] }
    where: {},           // { modelId: { extId: pageId } }  « Intégrer dans »
    catalog: { search: '', cats: [], profs: [], styles: [], avail: '', sort: 'default', visible: K.config.catalogPageSize },
    homeCat: 'Tous',
    faqCat: 'Tous',
    draft: {},
    payMode: 'deposit',
    payProvider: 'virement',
    order: null,
    demoAllowed: false,
    cookies: null
  };
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}'); } catch (e) { saved = {}; }
  K.state = Object.assign({}, defaults, saved, { catalog: Object.assign({}, defaults.catalog, saved.catalog || {}) });
  try { const c = localStorage.getItem('kaan-cookies'); if (c) K.state.cookies = c; } catch (e) {}
  K.save = () => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(K.state)); } catch (e) {} };

  /* ---------- Utilitaires ---------- */
  K.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  K.euros = n => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  K.model = id => K.models.find(m => m.id === id);
  K.ext = id => K.extensions.find(e => e.id === id);
  K.img = (m, kind) => `assets/models/${m.code}${kind ? '-' + kind : ''}.jpg`;
  K.exampleUrl = m => `exemples/${m.code}/index.html`;
  K.$ = (sel, root = document) => root.querySelector(sel);
  K.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Icônes (traits, style « outline ») ---------- */
  const P = {
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    'calendar-check': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8Zm0 0s2-5 4.5-3.5S15 8 12 8Z"/>',
    bag: '<path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    file: '<path d="M14 3H6v18h12V7l-4-4Z"/><path d="M14 3v4h4M12 11v6M9 14h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    images: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    brush: '<path d="M9.06 11.9 17 4l3 3-7.9 7.94M7 14a3 3 0 0 0-3 3c0 1.3-1 2-2 2 1 1.5 3 2 4.5 2a4 4 0 0 0 4-4 3 3 0 0 0-3.5-3Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.6 1.7c-3.6.4-7.7-3.7-7.3-7.3L10.5 7.6l1 2-1.2 1.2"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    play: '<path d="M7 4v16l13-8L7 4Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    cookie: '<path d="M21 12a9 9 0 1 1-9-9 3 3 0 0 0 3 3 3 3 0 0 0 3 3 3 3 0 0 0 3 3Z"/><path d="M8.5 9.5h.01M15 15h.01M10 16h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
    robot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>'
  };
  K.icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.sparkle}</svg>`;

  /* ---------- Calculs de commande (v5 : formules, pages cochées, règles de sélection) ---------- */
  K.sel = id => (K.state.selected[id] = K.state.selected[id] || {});
  K.prov = id => (K.state.providers[id] = K.state.providers[id] || { booking: 'calcom', payment: 'stripe' });
  K.slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  K.fm = m => K.formula((K.state.formula || {})[m.id]) || K.formula('personnalise');
  K.pageList = m => [...K.basePages, ...(m.metierPages || []).map(n => ({ id: 'm-' + K.slug(n), name: n, metier: true }))];
  K.pageName = (m, id) => (K.pageList(m).find(p => p.id === id) || {}).name || id;
  const DEFAULT_PAGES = {
    essentiel: ['accueil', 'prestations', 'contact'],
    personnalise: ['accueil', 'prestations', 'apropos', 'galerie', 'contact'],
    complet: ['accueil', 'prestations', 'tarifs', 'apropos', 'galerie', 'faq', 'avis', 'contact']
  };
  /* Pages cochées (Accueil et Contact toujours) */
  K.checkedPages = m => {
    const f = K.fm(m);
    let p = (K.state.pagesSel || {})[m.id] || DEFAULT_PAGES[f.id] || DEFAULT_PAGES.personnalise;
    const valid = K.pageList(m).map(x => x.id);
    p = p.filter(x => valid.includes(x));
    ['accueil', 'contact'].forEach(x => { if (!p.includes(x)) p.push(x); });
    return valid.filter(x => p.includes(x));
  };
  /* Pages affichées pour la commande (noms) */
  K.pagesFor = m => K.fm(m).keyInHand ? m.examplePages.slice() : K.checkedPages(m).map(id => K.pageName(m, id));
  /* Nombre maximal de pages cochables (formule + extension 06) */
  K.pageCap = m => { const f = K.fm(m); return (f.maxPages || 0) + (f.extraPages && K.sel(m.id).page ? 5 : 0); };
  K.extraPageCount = m => { const f = K.fm(m); return f.extraPages && K.sel(m.id).page ? Math.max(0, K.checkedPages(m).length - f.maxPages) : 0; };
  K.isRec = (m, e) => K.fm(m).keyInHand && (m.rec || []).includes(e.id);
  K.compatPages = (m, e) => (e.compat || []).filter(id => K.checkedPages(m).includes(id) || K.fm(m).keyInHand);
  K.whereFor = (m, e) => {
    const c = K.compatPages(m, e); if (!c.length) return null;
    const w = ((K.state.where || {})[m.id] || {})[e.id];
    return c.includes(w) ? w : c[0];
  };
  /* Une extension peut-elle être cochée ? { ok, reason } */
  K.extAllowed = (m, e) => {
    const f = K.fm(m), s = K.sel(m.id);
    if (e.soon) return { ok: false, reason: 'En construction : pas encore commandable.' };
    if (e.quote) return { ok: false, quote: true, reason: 'Sur devis.' };
    if (f.quote) return { ok: false, reason: 'Formule sur mesure : extensions comprises dans le devis.' };
    if (e.id === 'page' && !f.extraPages) return { ok: false, reason: f.keyInHand ? 'Inutile ici : toutes les pages du site d’exemple sont déjà comprises.' : 'Non disponible dans la formule Essentiel (1 à 3 pages).' };
    if (f.keyInHand) {
      const rec = m.rec || [];
      if (e.id === 'bookingpay' && (rec.includes('booking') || rec.includes('payment'))) return { ok: false, reason: 'La 03 remplace les extensions 01 et 02 : non cumulable avec la formule Clé en main de ce modèle.' };
      if ((e.id === 'booking' || e.id === 'payment') && rec.includes('bookingpay')) return { ok: false, reason: 'Déjà couvert par la 03 (réservation avec paiement), comprise dans la formule Clé en main.' };
    }
    if (e.compat && !K.compatPages(m, e).length) {
      const names = e.compat.map(id => K.pageName(m, id));
      return { ok: false, reason: `Pour ajouter cette extension, sélectionnez d’abord la page ${names.join(' ou ')}.` };
    }
    return { ok: true };
  };
  K.extOn = (m, e) => K.isRec(m, e) ? !e.soon : (!!K.sel(m.id)[e.id] && K.extAllowed(m, e).ok);
  K.langCount = m => {
    const f = K.fm(m), inc = f.keyInHand && (m.rec || []).includes('language') ? (m.langs || []).length : 0;
    return Math.max(inc, Math.min(5, K.state.languages[m.id] || inc || 1));
  };
  K.totals = (modelId) => {
    const m = K.model(modelId), f = K.fm(m);
    if (f.quote) return { formula: f, items: [], extra: 0, total: null, deposit: null, balance: null, quote: true };
    const items = K.extensions.filter(e => !e.soon && !e.quote && K.extOn(m, e)).map(e => {
      let qty = 1, included = 0;
      if (e.id === 'language') { qty = K.langCount(m); if (K.isRec(m, e)) included = (m.langs || []).length; }
      if (e.id === 'page') qty = K.extraPageCount(m);
      if (K.isRec(m, e) && e.id !== 'language') included = qty;
      const gross = e.price * qty, amount = e.price * (qty - included);
      return { ext: e, qty, gross, amount, included: included > 0, incQty: included, free: 0 };
    }).filter(i => i.qty > 0);
    /* Formule Complet : 3 extensions au choix comprises (les 3 plus chères ; pour la 07, une langue) */
    if (f.freeExt) items.slice().sort((a, b) => b.ext.price - a.ext.price).slice(0, f.freeExt).forEach(i => { i.free = i.ext.price; i.amount -= i.ext.price; });
    const extra = items.reduce((t, i) => t + i.amount, 0);
    const total = f.price + extra;
    const deposit = Math.round(total * K.config.depositRate * 100) / 100;
    return { formula: f, items, extra, total, deposit, balance: total - deposit };
  };
  K.providerLabel = (modelId, e) => {
    const p = K.prov(modelId);
    const name = (list, id) => (K.providers[list].find(x => x.id === id) || {}).name;
    if (e.provider === 'booking') return name('booking', p.booking);
    if (e.provider === 'payment') return name('payment', p.payment);
    if (e.provider === 'both') return name('booking', p.booking) + ' + ' + name('payment', p.payment);
    return '';
  };
  K.langLabel = m => (m.langs || []).map(c => c).join(', ');

  /* ---------- Routeur (adresses lisibles via #/…) ---------- */
  /* Instagram et Facebook ajoutent parfois un suffixe au lien (ex. « #_=_ ») : tout ce qui
     ne commence pas par « #/ » ouvre l'accueil, au lieu de « Page introuvable ». */
  K.path = () => {
    const h = location.hash.replace(/^#/, '');
    if (!h.startsWith('/')) return '/';
    try { return decodeURIComponent(h); } catch (e) { return '/'; }
  };
  K.go = (p) => { if (K.path() === p) { K.render(); window.scrollTo(0, 0); } else location.hash = p; };
  K.link = (to, label, cls = '', attrs = '') => `<a href="#${to}" class="${cls}" ${attrs}>${label}</a>`;

  /* ---------- SEO (titre, description, données structurées) ---------- */
  K.seo = (title, description, jsonld) => {
    document.title = title ? `${title} · KAAN DIGITAL` : 'KAAN DIGITAL — Création de sites internet professionnels personnalisés';
    const d = document.querySelector('meta[name="description"]');
    if (d && description) d.setAttribute('content', description);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', document.title);
    let s = document.getElementById('page-jsonld');
    if (s) s.remove();
    if (jsonld) {
      s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'page-jsonld';
      s.textContent = JSON.stringify(jsonld); document.head.appendChild(s);
    }
  };
})();
