/* =========================================================================
   KAAN DIGITAL — Composants d'interface partagés
   ========================================================================= */
(function () {
  const K = window.KAAN, esc = K.esc, I = K.icon;

  const NAV = [['/', 'Accueil'], ['/sites', 'Nos sites'], ['/extensions', 'Extensions'], ['/comment-ca-marche', 'Comment ça marche'], ['/a-propos', 'À propos'], ['/faq', 'FAQ'], ['/contact', 'Contact']];
  const isActive = (to) => { const p = K.path(); return to === '/' ? p === '/' : p.startsWith(to); };

  /* ---------- En-tête ---------- */
  K.header = () => `
  <header class="site-header" id="site-header">
    <nav class="nav" aria-label="Navigation principale">
      <a href="#/" class="brand" aria-label="KAAN DIGITAL, accueil"><img class="logo-on-light" src="assets/img/kaan-logo-h-dark.png" alt="KAAN DIGITAL" width="600" height="272"><img class="logo-on-dark" src="assets/img/kaan-logo-h.png" alt="" width="600" height="272"></a>
      <div class="nav-links">${NAV.map(([to, l]) => K.link(to, l, isActive(to) ? 'active' : '', isActive(to) ? 'aria-current="page"' : '')).join('')}</div>
      <div class="nav-actions">
        <button class="icon-btn theme-toggle" data-action="theme" aria-label="Passer en mode sombre" title="Mode clair / sombre"><span class="ico-moon">${I('moon', 18)}</span><span class="ico-sun">${I('sun', 18)}</span></button>
        <button class="icon-btn" data-action="search" aria-label="Rechercher un modèle">${I('search', 18)}</button>
        <a href="#/sites" class="btn btn-metal btn-sm">Découvrir nos sites ${I('arrow', 16)}</a>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobile-menu">${I('menu', 20)}</button>
      </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu">
      ${NAV.map(([to, l]) => K.link(to, l, isActive(to) ? 'active' : '')).join('')}
      <a href="#/sites" class="btn btn-metal">Découvrir nos sites ${I('arrow', 16)}</a>
    </div>
  </header>`;

  /* ---------- Décor de fond : lignes, serpent en filigrane ---------- */
  K.decor = () => `
  <div class="bg-decor" aria-hidden="true">
    <div class="glow"></div>
    <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
    <img class="mark" src="assets/img/kaan-mark.png" alt="">
  </div>`;

  /* ---------- Pied de page ---------- */
  K.footer = () => {
    const c = K.config;
    const mail = c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : `<span>E-mail : [À RENSEIGNER]</span>`;
    const wa = c.whatsapp ? `<a href="${K.waLink()}" target="_blank" rel="noopener">Contact via WhatsApp</a>` : `<span>WhatsApp : [À RENSEIGNER]</span>`;
    return `
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <img class="logo-on-light" src="assets/img/kaan-logo-v-dark.png" alt="KAAN DIGITAL" width="500" height="614"><img class="logo-on-dark" src="assets/img/kaan-logo-v.png" alt="" width="500" height="614">
          <p>Des sites internet professionnels, personnalisés à votre image, pour les indépendants, artisans et petites entreprises. Dès 349 €, sans abonnement.</p>
          <div class="socials"><a class="icon-btn" href="${esc(c.instagram)}" target="_blank" rel="noopener" aria-label="Instagram ${esc(c.instagramHandle)}">${I('instagram', 18)}</a></div>
        </div>
        <div class="footer-col"><h4>Navigation</h4>${K.link('/', 'Accueil')}${K.link('/sites', 'Nos sites')}${K.link('/comment-ca-marche', 'Comment ça marche')}${K.link('/a-propos', 'À propos')}${K.link('/faq', 'FAQ')}${K.link('/contact', 'Contact')}</div>
        <div class="footer-col"><h4>Extensions</h4>${K.link('/extensions', 'Toutes les extensions')}${K.link('/notice', 'Notice explicative')}${K.link('/notice/01', 'Réservation en ligne')}${K.link('/notice/04', 'Carte cadeau')}${K.link('/notice/11', 'Fil Instagram / Facebook')}</div>
        <div class="footer-col"><h4>Contact</h4>${mail}${wa}<a href="${esc(c.instagram)}" target="_blank" rel="noopener">Instagram @${esc(c.instagramHandle)}</a><span class="small" style="margin-top:6px">${esc(c.responseTime)}</span></div>
        <div class="footer-col"><h4>Légal</h4>${K.link('/cgv', 'CGV')}${K.link('/mentions-legales', 'Mentions légales')}${K.link('/confidentialite', 'Confidentialité')}<button class="linklike" data-action="cookies">Gestion des cookies</button></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} KAAN DIGITAL </span>${K.formsLive() ? '' : '<span class="mono">Formulaires simulés</span>'}</div>
    </div>
    <div class="giant-word" aria-hidden="true">KΛΛN</div>
  </footer>`;
  };

  K.waLink = (text = 'Bonjour KAAN DIGITAL, je souhaite des informations sur la création de mon site internet.') =>
    K.config.whatsapp ? `https://wa.me/${K.config.whatsapp}?text=${encodeURIComponent(text)}` : '';

  /* ---------- Carte modèle (v5 : les 22 designs, avec leur site d'exemple) ---------- */
  K.modelCard = (m) => `
    <a class="model-card" href="#/sites/${m.id}" aria-label="Modèle ${esc(m.name)}, ${esc(m.category)}, dès 349 €">
      <div class="model-thumb"><img src="${K.img(m)}" alt="Accueil du site d’exemple ${esc(m.example.name)}, modèle ${esc(m.name)}" loading="lazy"></div>
      <div class="model-meta">
        <div class="row"><h3>${esc(m.name)}</h3><span class="price-pill">Dès 349 €</span></div>
        <div class="sub"><span>${esc(m.category)}</span></div>
        <div class="incl">${K.icon('play', 14)} Exemple : ${esc(m.example.name)}</div>
      </div>
    </a>`;

  /* ---------- Grille des formules ---------- */
  K.formulaGrid = () => `<div class="formula-cards">${K.formulas.map(f => `
    <div class="price-card formula-card reveal ${f.popular ? 'featured' : ''} ${f.keyInHand ? 'key' : ''}">
      <span class="mono f-num">Formule ${f.num}</span>
      <h3>${esc(f.name)}</h3>
      <div class="amount ${f.price ? 'steel' : ''}">${f.price ? f.price + ' €' : 'Sur devis'}</div>
      <p class="small">${esc(f.short)}</p>
      <ul class="check-list">${f.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${f.quote ? `<a href="#/contact" class="btn btn-ghost btn-block">Demander un devis</a>` : `<a href="#/sites" class="btn ${f.popular ? 'btn-metal' : 'btn-ghost'} btn-block">Choisir un modèle</a>`}
    </div>`).join('')}</div>`;

  /* ---------- Galerie 3D en arc (22 cartes = les 22 modèles) ---------- */
  K.arcGallery = () => {
    const nine = K.models.filter(m => m.available);  /* v5 : les 22 modèles */
    /* autant de cartes que de modèles (20 au minimum) ; le rayon suit pour garder le même espacement */
    const N = Math.max(20, nine.length), step = 360 / N, R = Math.round((window.innerWidth < 760 ? 560 : 820) * N / 20);
    let cards = '';
    for (let i = 0; i < N; i++) {
      /* moins de 20 modèles : on complète avec ceux du milieu, pour ne pas voir deux fois le même côte à côte */
      const m = nine[i < nine.length ? i : (i + Math.floor(nine.length / 2)) % nine.length];
      cards += `<a class="arc-card" href="#/sites/${m.id}" style="transform:rotateY(${(i * step).toFixed(2)}deg) translateZ(-${R}px)" aria-label="${esc(m.name)}, voir la fiche" ${i >= nine.length ? 'tabindex="-1" aria-hidden="true"' : ''}>
        <img src="${K.img(m)}" alt="" loading="${i < 6 ? 'eager' : 'lazy'}"><span class="lbl">${esc(m.name)}</span></a>`;
    }
    return `<div class="arc-stage" role="region" aria-label="Nos modèles en défilement automatique, pause au survol">
      <div class="arc-ring">${cards}</div><div class="arc-fade"></div></div>`;
  };

  /* ---------- Bande défilante ---------- */
  K.marquee = (items, cls = '') => `<div class="marquee ${cls}"><div class="marquee-track">${items.join('')}${items.join('')}</div></div>`;
  K.extChip = e => `<span class="ext-chip"><span class="ext-ico">${I(e.icon, 18)}</span>${esc(e.name)}</span>`;

  /* ---------- FAQ ---------- */
  K.faqItem = f => `<details class="faq-item"><summary>${esc(f[1])}<span class="pm" aria-hidden="true"></span></summary><div class="answer">${esc(f[2])}</div></details>`;

  /* ---------- Éléments flottants « développeur » ---------- */
  /* v3 : pastilles flottantes retirées à la demande (on garde le code et le serpent en filigrane) */
  K.floating = () => '';

  /* ---------- En-tête de page interne ---------- */
  K.pageHero = (eyebrow, title, text, extra = '') => `
  <section class="page-hero">
    ${K.floating()}
    <span class="eyebrow"><b>//</b> ${eyebrow}</span>
    <div class="wrap-sm"><h1>${title}</h1><p>${text}</p>${extra}</div>
  </section>`;

  /* ---------- Emplacement d'image (illustration) ----------
     Déposez simplement le fichier dans assets/img/illustrations/ avec le nom indiqué :
     tant qu'il manque, un emplacement provisoire s'affiche avec ce nom. */
  K.illus = (file, alt, cls = '') => `
    <figure class="illus ${cls}">
      <img src="assets/img/illustrations/${file}" alt="${esc(alt)}" loading="lazy" onerror="this.parentNode.classList.add('missing')">
      <figcaption class="illus-ph" aria-hidden="true"><span class="ext-ico">${I('images', 18)}</span><span>Image à venir</span><code>${file}</code></figcaption>
    </figure>`;

  /* ---------- Bloc déroulant (survol sur ordinateur, toucher sur mobile) ---------- */
  K.xp = (head, body, cls = '') => `
    <div class="xp ${cls}">
      <button class="xp-head" type="button" aria-expanded="false">${head}<span class="xp-ico" aria-hidden="true"></span></button>
      <div class="xp-body"><div class="xp-inner">${body}</div></div>
    </div>`;

  /* ---------- Bandeau d'appel à l'action ---------- */
  K.ctaBand = (title, text) => `
  <section class="cta-band-wrap"><div class="wrap">
    <div class="cta-band reveal">
      <div><h2>${title}</h2><p>${text}</p></div>
      <div class="btn-row"><a href="#/sites" class="btn btn-metal">Choisir mon modèle ${I('arrow', 16)}</a><a href="#/contact" class="btn btn-glass">Poser une question</a></div>
    </div>
  </div></section>`;

  /* ---------- Modale ---------- */
  let lastFocus = null;
  K.openModal = (html, label = 'Fenêtre') => {
    lastFocus = document.activeElement;
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-bg" id="modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(label)}">
      <button class="icon-btn close" data-close aria-label="Fermer">${I('close', 18)}</button>${html}</div></div>`;
    document.body.classList.add('no-scroll');
    const first = root.querySelector('input, select, textarea, button:not(.close)') || root.querySelector('.close');
    first && first.focus();
  };
  K.closeModal = () => {
    document.getElementById('modal-root').innerHTML = '';
    document.body.classList.remove('no-scroll');
    lastFocus && lastFocus.focus && lastFocus.focus();
  };
  /* ---------- Envoi des formulaires (v4) ----------
     Web3Forms d'abord ; si erreur ou limite atteinte : Formspree ; sinon message
     avec les coordonnées de KAAN DIGITAL et le texte à copier.
     Sans aucune clé renseignée : simulation (rien n'est envoyé). */
  K.formsLive = () => !!(K.config.web3formsKey || K.config.formspreeId);
  K.simTag = (txt) => K.formsLive() ? '' : `<span class="sim-tag">${txt}</span>`;
  K.formData = (form) => {
    const o = {};
    Array.from(form.elements).forEach(el => {
      if (!el.name || el.type === 'submit' || el.name === 'botcheck') return;
      if (el.type === 'checkbox') o[el.name] = el.checked ? 'oui' : 'non';
      else o[el.name] = el.value;
    });
    return o;
  };
  K.sendForm = async (form, subject) => {
    if (form.botcheck && form.botcheck.checked) return { ok: true, mode: 'spam' };
    return K.sendData(K.formData(form), subject);
  };
  K.sendData = async (data, subject) => {
    if (!K.formsLive()) return { ok: true, mode: 'sim', data };
    const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then(r => r.json().then(j => ({ ok: r.ok && j.success !== false, j })).catch(() => ({ ok: r.ok })))
      .catch(() => ({ ok: false }));
    if (K.config.web3formsKey) {
      const r = await post('https://api.web3forms.com/submit', Object.assign({ access_key: K.config.web3formsKey, subject, from_name: 'Site KAAN DIGITAL' }, data));
      if (r.ok) return { ok: true, mode: 'web3forms', data };
    }
    if (K.config.formspreeId) {
      const r = await post('https://formspree.io/f/' + encodeURIComponent(K.config.formspreeId), Object.assign({ _subject: subject }, data));
      if (r.ok) return { ok: true, mode: 'formspree', data };
    }
    return { ok: false, mode: 'error', data };
  };
  K.sendFailed = (data) => {
    const c = K.config;
    const txt = Object.entries(data).map(([k, v]) => `${k} : ${v}`).join('\n');
    K.openModal(`<h2>Envoi momentanément indisponible</h2>
      <p class="lead">Votre message n’a pas pu partir. Rien n’est perdu : copiez-le et envoyez-le-nous directement.</p>
      <p>${c.email ? `E-mail : <a href="mailto:${esc(c.email)}?body=${encodeURIComponent(txt)}">${esc(c.email)}</a>` : ''}${c.whatsapp ? `<br><a href="${K.waLink()}" target="_blank" rel="noopener">Contact via WhatsApp</a>` : ''}</p>
      <textarea class="textarea" id="fail-text" readonly rows="7" style="margin-top:10px">${esc(txt)}</textarea>
      <div class="btn-row" style="margin-top:16px"><button class="btn btn-metal" id="fail-copy">Copier mon message</button><button class="btn btn-ghost" data-close>Fermer</button></div>`, 'Envoi indisponible');
    K.$('#fail-copy').addEventListener('click', () => { const t = K.$('#fail-text'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).catch(() => document.execCommand('copy')); K.$('#fail-copy').textContent = 'Copié ✓'; });
  };
  K.honeypot = '<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">';

  K.info = (title, text, extra = '') => K.openModal(`<h2>${title}</h2><p class="lead">${text}</p>${extra}<div class="btn-row" style="margin-top:22px"><button class="btn btn-ghost" data-close>Fermer</button></div>`, title);

  /* ---------- Bandeau cookies ---------- */
  K.cookieBar = () => K.state.cookies ? '' : `
  <div class="cookie-bar" role="region" aria-label="Cookies">
    <span>${I('cookie', 18)}</span>
    <span class="cookie-txt">Ce site n’utilise aucun cookie publicitaire ni de suivi. <a href="#/confidentialite">En savoir plus</a></span>
    <span class="btn-row"><button class="btn btn-metal btn-sm" data-cookie="ok">J’ai compris</button></span>
  </div>`;
})();
