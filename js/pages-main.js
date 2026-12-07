/* =========================================================================
   KAAN DIGITAL — Pages : accueil, catalogue, extensions, comment ça marche,
   FAQ, contact, pages légales, 404
   ========================================================================= */
(function () {
  const K = window.KAAN, esc = K.esc, I = K.icon;
  K.pages = K.pages || {};
  const avail = () => K.models.filter(m => m.available);

  /* ======================= ACCUEIL ======================= */
  K.pages.home = () => {
    const cats = ['Tous', ...new Set(avail().map(m => m.category))];
    const faqPreview = K.faqs.filter((f, i) => [0, 1, 3, 5, 7, 9].includes(i));
    const half = Math.ceil(K.extensions.length / 2);
    return {
      title: '', desc: 'KAAN DIGITAL crée votre site internet professionnel à partir de modèles personnalisés : 499 €, personnalisation, SEO/GEO et mise en ligne incluses.',
      jsonld: { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'KAAN DIGITAL', description: 'Création de sites internet professionnels personnalisés pour indépendants, artisans et petites entreprises.', sameAs: [K.config.instagram], priceRange: 'À partir de 499 €' },
      html: `
<section class="hero">
  ${K.floating()}
  <span class="eyebrow"><b>&lt;</b>sites-pro<b> /&gt;</b>&nbsp; personnalisés pour votre métier</span>
  <div class="wrap">
    <h1><span class="steel">Votre site internet professionnel, moderne et </span><span class="serif-accent">à votre image.</span></h1>
    <p class="lead">Choisissez parmi nos modèles prêts à l’emploi. Nous personnalisons votre site selon votre activité, vos couleurs et votre identité. Un résultat professionnel, sans partir de zéro.</p>
    <div class="btn-row"><a href="#/sites" class="btn btn-metal">Découvrir nos sites ${I('arrow', 16)}</a><button class="btn btn-glass" data-scroll="etapes">Comment ça marche ?</button></div>
    <div class="terminal-badge"><span class="p">$</span><span class="it">dès 499 €</span><span class="sep">·</span><span class="it">personnalisation incluse</span><span class="sep">·</span><span class="it">SEO + GEO <span class="p">✓</span></span></div>
  </div>
  ${K.arcGallery()}
</section>

<section class="section" id="modeles">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> nos modèles</span><h2><span class="steel">Un design pour chaque </span><span class="serif-accent">métier</span></h2><p>Vous choisissez un design, nous créons votre site à votre image.</p></div>
    <div class="tabs reveal" role="group" aria-label="Filtrer les modèles par activité">${cats.map(c => `<button class="tab" data-homecat="${esc(c)}" aria-pressed="${K.state.homeCat === c}">${esc(c)}</button>`).join('')}</div>
    <div class="model-grid" id="home-grid" style="margin-top:30px"></div>
    <div class="load-more"><a href="#/sites" class="btn btn-metal">Voir tous nos modèles ${I('arrow', 16)}</a></div>
  </div>
</section>

<section class="section" id="etapes">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> comment ça marche</span><h2><span class="steel">Quatre étapes, </span><span class="serif-accent">zéro prise de tête</span></h2><p>Nous nous occupons de la réalisation. Vous gardez la main sur la personnalisation.</p></div>
    <div class="grid-4">${K.steps.map((s, i) => `<div class="card step-card reveal ${i === 3 ? 'highlight' : ''}"><span class="num">// 0${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
    <div class="load-more"><a href="#/comment-ca-marche" class="btn btn-ghost">Tout le parcours en détail ${I('right', 16)}</a></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> pourquoi kaan digital</span><h2><span class="steel">Conçu pour vous. </span><span class="serif-accent">Pensé pour durer.</span></h2></div>
    <div class="grid-4">${K.advantages.map(a => `<div class="card adv-card reveal"><span class="round">${I(a[0], 22)}</span><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap-md">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> tarifs</span><h2><span class="steel">Un prix clair, </span><span class="serif-accent">sans mauvaise surprise</span></h2><p>Les fonctions essentielles sont incluses. Les extensions font évoluer votre site selon vos besoins.</p></div>
    <div class="grid-2">
      <div class="price-card featured reveal">
        <span class="badge chip chip-jade">Tout compris</span>
        <h3>Site professionnel</h3><p class="muted" style="margin-top:10px">5 pages au choix + pages légales, personnalisé pour vous.</p>
        <div class="amount steel">499 €</div><p class="small">Acompte de 50 % à la commande, solde avant la mise en ligne.</p>
        <a href="#/sites" class="btn btn-metal btn-block" style="margin-top:24px">Choisir mon modèle</a>
        <ul class="check-list">${['5 pages + mentions légales et confidentialité, responsive', 'Textes, images, logo et couleurs personnalisés', 'SEO et GEO travaillés dès la création', 'Deux séries de corrections, mise en ligne', 'Garantie technique de 30 jours'].map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="price-card reveal">
        <h3>Extensions</h3><p class="muted" style="margin-top:10px">À ajouter au lancement ou plus tard.</p>
        <div class="amount" style="color:var(--jade-text)">dès +19 €</div><p class="small">Frais des services tiers (commissions, abonnements éventuels) à votre charge.</p>
        <a href="#/extensions" class="btn btn-jade btn-block" style="margin-top:24px">Découvrir toutes les extensions</a>
        <ul class="price-list">${['booking', 'payment', 'language', 'gift', 'page'].map(id => { const e = K.ext(id); return `<li><span>${esc(e.name)}</span><span>${K.extPrice(e)}</span></li>`; }).join('')}</ul>
      </div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:20px">
  <div class="section-head reveal" style="margin-bottom:34px"><span class="eyebrow"><b>//</b> extensions</span><h2><span class="steel">Votre site </span><span class="serif-accent">évolue avec vous</span></h2></div>
  <div class="marquee-wrap reveal">
    ${K.marquee(K.extensions.slice(0, half).map(K.extChip))}
    ${K.marquee(K.extensions.slice(half).map(K.extChip), 'reverse')}
    <div class="marquee-cta"><a href="#/extensions" class="btn btn-metal">Découvrir toutes les extensions ${I('arrow', 16)}</a></div>
  </div>
</section>

${K.config.showTestimonials ? `<section class="section" aria-label="Ils nous font confiance"><div class="section-head"><span class="eyebrow"><b>//</b> ils nous font confiance</span><h2>Ils nous font confiance</h2></div><!-- Cartes d’avis réels à insérer ici (avec autorisation client) --></section>` : '<!-- Section « Ils nous font confiance » prête mais masquée : activer config.showTestimonials quand de vrais avis seront disponibles. -->'}

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> faq</span><h2><span class="steel">Vos questions, </span><span class="serif-accent">nos réponses</span></h2></div>
    <div class="faq-list">${faqPreview.map(K.faqItem).join('')}</div>
    <div class="load-more"><a href="#/faq" class="btn btn-ghost">Voir toute la FAQ ${I('right', 16)}</a></div>
  </div>
</section>

<section class="section" style="padding-top:20px">
  <div class="wrap">
    <div class="contact-block reveal">
      <span class="eyebrow"><b>//</b> contact</span>
      <h2><span class="steel">Un projet, une question ? </span><span class="serif-accent">Parlons-en.</span></h2>
      <p>${esc(K.config.responseTime)}</p>
      <div class="btn-row"><a href="#/contact" class="btn btn-metal">Nous écrire ${I('arrow', 16)}</a>${K.config.whatsapp ? `<a href="${K.waLink()}" class="btn btn-glass" target="_blank" rel="noopener">${I('whatsapp', 18)} Contact via WhatsApp</a>` : `<button class="btn btn-glass" data-action="wa-missing">${I('whatsapp', 18)} WhatsApp</button>`}<a href="${esc(K.config.instagram)}" class="btn btn-ghost" target="_blank" rel="noopener">${I('instagram', 18)} @${esc(K.config.instagramHandle)}</a></div>
    </div>
  </div>
</section>`,
      after: () => {
        const draw = () => {
          const list = avail().filter(m => K.state.homeCat === 'Tous' || m.category === K.state.homeCat).slice(0, 8);
          K.$('#home-grid').innerHTML = list.map(K.modelCard).join('');
          K.$$('[data-homecat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.homecat === K.state.homeCat));
        };
        draw();
        K.$$('[data-homecat]').forEach(b => b.addEventListener('click', () => { K.state.homeCat = b.dataset.homecat; K.save(); draw(); }));
      }
    };
  };

  /* ======================= CATALOGUE (v2 : menu de filtres discret) ======================= */
  const catGroups = () => {
    const g = {};
    K.models.forEach(m => { (g[m.category] = g[m.category] || new Set()).add(m.profession); });
    return Object.keys(g).sort((a, b) => a.localeCompare(b, 'fr')).map(k => [k, [...g[k]].sort((a, b) => a.localeCompare(b, 'fr'))]);
  };
  const SORTS = [['default', 'Sélection KAAN'], ['name', 'Ordre alphabétique'], ['latest', 'Ajouts récents'], ['available', 'Disponibles d’abord']];
  const catState = () => {
    const c = K.state.catalog;
    ['cats', 'profs', 'styles'].forEach(k => { if (!Array.isArray(c[k])) c[k] = []; });
    if (typeof c.avail !== 'string') c.avail = '';
    return c;
  };
  const activeCount = c => c.cats.length + c.profs.length + c.styles.length + (c.avail ? 1 : 0);
  const matches = (m, c, q) =>
    ((!c.cats.length && !c.profs.length) || c.cats.includes(m.category) || c.profs.includes(m.profession)) &&
    (!c.styles.length || c.styles.includes(m.style)) &&
    (!c.avail || (c.avail === 'available' ? m.available : !m.available)) &&
    (!q || `${m.name} ${m.profession} ${m.category} ${m.style} ${(m.fits || []).join(' ')}`.toLowerCase().includes(q));

  K.pages.catalog = () => {
    const c = catState();
    const styles = [...new Set(K.models.map(m => m.style))].sort((a, b) => a.localeCompare(b, 'fr'));
    const qty = (fn) => K.models.filter(fn).length;
    return {
      title: 'Nos sites', desc: 'Catalogue des modèles de sites KAAN DIGITAL : restaurant, artisan, santé, bien-être, beauté, tourisme. Dès 499 €, personnalisation incluse.',
      html: `
${K.pageHero('nos sites', '<span class="steel">Tous nos </span><span class="serif-accent">modèles</span>', 'Trouvez le design qui correspond à votre activité. Chaque modèle est personnalisé à votre image : dès 499 €, personnalisation incluse.')}
<section class="section tight">
  <div class="wrap">
    <div class="cat-bar">
      <label class="search-field">${I('search', 18)}<span class="sr-only">Rechercher un modèle</span><input id="cat-search-top" type="search" placeholder="Métier, mot-clé : kiné, plombier, yoga…" value="${esc(c.search)}"></label>
      <button class="btn btn-ghost filter-btn" id="open-filters" aria-haspopup="dialog" aria-controls="filters-drawer">${I('filter', 16)} Filtres <span class="count" id="f-count" hidden></span></button>
    </div>
    <div class="active-chips" id="active-chips" aria-live="polite"></div>
    <p class="catalog-count" id="cat-count" aria-live="polite"></p>
    <div class="model-grid" id="cat-grid"></div>
    <div class="load-more" id="cat-more"></div>
  </div>
</section>
<div class="drawer-bg" id="drawer-bg"></div>
<aside class="drawer" id="filters-drawer" role="dialog" aria-modal="true" aria-labelledby="f-title" aria-hidden="true">
  <header><h2 id="f-title">Filtres</h2><button class="icon-btn" id="close-filters" aria-label="Fermer les filtres">${I('close', 18)}</button></header>
  <div class="body">
    <details class="f-group" open><summary><span>Activité<span class="n" id="n-act"></span></span><span class="chev">${I('chevron', 18)}</span></summary>
      <div class="f-options">${catGroups().map(([cat, profs]) => `
        <label class="f-opt"><input type="checkbox" data-fcat="${esc(cat)}"> ${esc(cat)}<span class="qty">${qty(m => m.category === cat)}</span></label>
        ${profs.length > 1 || profs[0] !== cat ? `<div class="f-sub">${profs.map(pr => `<label class="f-opt"><input type="checkbox" data-fprof="${esc(pr)}" data-parent="${esc(cat)}"> ${esc(pr)}<span class="qty">${qty(m => m.profession === pr)}</span></label>`).join('')}</div>` : ''}`).join('')}
      </div></details>
    <details class="f-group"><summary><span>Style graphique<span class="n" id="n-style"></span></span><span class="chev">${I('chevron', 18)}</span></summary>
      <div class="f-options">${styles.map(st => `<label class="f-opt"><input type="checkbox" data-fstyle="${esc(st)}"> ${esc(st)}<span class="qty">${qty(m => m.style === st)}</span></label>`).join('')}</div></details>
    <details class="f-group"><summary><span>Disponibilité<span class="n" id="n-av"></span></span><span class="chev">${I('chevron', 18)}</span></summary>
      <div class="f-options">${[['', 'Tous les modèles'], ['available', 'Disponibles maintenant'], ['soon', 'Bientôt disponibles']].map(([v, l]) => `<label class="f-opt"><input type="radio" name="favail" value="${v}"> ${l}</label>`).join('')}</div></details>
    <details class="f-group"><summary><span>Trier par</span><span class="chev">${I('chevron', 18)}</span></summary>
      <div class="f-options">${SORTS.map(([v, l]) => `<label class="f-opt"><input type="radio" name="fsort" value="${v}"> ${l}</label>`).join('')}</div></details>
  </div>
  <footer><button class="btn btn-ghost" id="f-reset">Réinitialiser</button><button class="btn btn-metal" id="f-apply">Voir les modèles</button></footer>
</aside>`,
      after: () => {
        const drawer = K.$('#filters-drawer');
        const syncInputs = () => {
          K.$$('[data-fcat]').forEach(i => {
            const subs = K.$$(`[data-parent="${CSS.escape(i.dataset.fcat)}"]`);
            const all = c.cats.includes(i.dataset.fcat);
            i.checked = all; i.indeterminate = !all && subs.some(s => c.profs.includes(s.dataset.fprof));
            subs.forEach(s => { s.checked = all || c.profs.includes(s.dataset.fprof); });
          });
          K.$$('[data-fstyle]').forEach(i => { i.checked = c.styles.includes(i.dataset.fstyle); });
          K.$$('input[name="favail"]').forEach(i => { i.checked = i.value === c.avail; });
          K.$$('input[name="fsort"]').forEach(i => { i.checked = i.value === (c.sort || 'default'); });
          const nAct = c.cats.length + c.profs.length;
          K.$('#n-act').textContent = nAct ? `(${nAct})` : ''; K.$('#n-style').textContent = c.styles.length ? `(${c.styles.length})` : ''; K.$('#n-av').textContent = c.avail ? '(1)' : '';
        };
        const draw = () => {
          const q = (c.search || '').trim().toLowerCase();
          let arr = K.models.filter(m => matches(m, c, q));
          if (c.sort === 'name') arr.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
          else if (c.sort === 'latest') arr.sort((a, b) => b.added - a.added);
          else if (c.sort === 'available') arr.sort((a, b) => Number(b.available) - Number(a.available) || a.rank - b.rank);
          else arr.sort((a, b) => a.rank - b.rank);
          const shown = arr.slice(0, c.visible), nAvail = arr.filter(m => m.available).length;
          K.$('#cat-grid').innerHTML = shown.length ? shown.map(K.modelCard).join('') : `<div class="empty">Aucun modèle ne correspond à votre recherche.<br><button class="btn btn-ghost btn-sm" style="margin-top:14px" data-freset>Réinitialiser les filtres</button></div>`;
          K.$('#cat-count').textContent = `${arr.length} emplacement${arr.length > 1 ? 's' : ''} · ${nAvail} modèle${nAvail > 1 ? 's' : ''} disponible${nAvail > 1 ? 's' : ''}`;
          K.$('#cat-more').innerHTML = arr.length > shown.length ? `<button class="btn btn-ghost" id="cat-more-btn">Afficher plus de modèles ${I('chevron', 16)}</button>` : '';
          K.$('#cat-more-btn')?.addEventListener('click', () => { c.visible += 8; K.save(); draw(); });
          const n = activeCount(c), cnt = K.$('#f-count');
          cnt.hidden = !n; cnt.textContent = n;
          K.$('#f-apply').textContent = `Voir ${arr.length} modèle${arr.length > 1 ? 's' : ''}`;
          const chips = [
            ...c.cats.map(v => ['cats', v, v]), ...c.profs.map(v => ['profs', v, v]), ...c.styles.map(v => ['styles', v, 'Style : ' + v]),
            ...(c.avail ? [['avail', c.avail, c.avail === 'available' ? 'Disponibles' : 'Bientôt disponibles']] : [])
          ];
          K.$('#active-chips').innerHTML = chips.map(([k, v, l]) => `<span class="chip-x">${esc(l)}<button data-rm="${k}" data-v="${esc(v)}" aria-label="Retirer le filtre ${esc(l)}">${I('close', 14)}</button></span>`).join('') + (chips.length ? '<button class="chip-clear" data-freset>Tout effacer</button>' : '');
          syncInputs();
        };
        const reset = () => { Object.assign(c, { cats: [], profs: [], styles: [], avail: '', sort: 'default', visible: K.config.catalogPageSize }); K.save(); draw(); };
        const change = () => { c.visible = K.config.catalogPageSize; K.save(); draw(); };
        const toggle = (arr, v, on) => { const i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); };
        const open = () => { document.body.classList.add('drawer-open', 'no-scroll'); drawer.setAttribute('aria-hidden', 'false'); setTimeout(() => K.$('#close-filters').focus(), 50); };
        const close = () => { document.body.classList.remove('drawer-open', 'no-scroll'); drawer.setAttribute('aria-hidden', 'true'); K.$('#open-filters').focus(); };
        K.closeDrawer = () => { if (document.body.classList.contains('drawer-open')) close(); };
        K.$('#open-filters').addEventListener('click', open);
        K.$('#close-filters').addEventListener('click', close);
        K.$('#drawer-bg').addEventListener('click', close);
        K.$('#f-apply').addEventListener('click', close);
        K.$('#f-reset').addEventListener('click', reset);
        drawer.addEventListener('change', e => {
          const t = e.target;
          if (t.dataset.fcat) {
            const cat = t.dataset.fcat;
            toggle(c.cats, cat, t.checked);
            K.$$(`[data-parent="${CSS.escape(cat)}"]`).forEach(s => toggle(c.profs, s.dataset.fprof, false));
          } else if (t.dataset.fprof) {
            const cat = t.dataset.parent, subs = K.$$(`[data-parent="${CSS.escape(cat)}"]`).map(s => s.dataset.fprof);
            if (c.cats.includes(cat)) { toggle(c.cats, cat, false); subs.forEach(pr => toggle(c.profs, pr, pr !== t.dataset.fprof)); }
            else toggle(c.profs, t.dataset.fprof, t.checked);
            if (subs.every(pr => c.profs.includes(pr))) { toggle(c.cats, cat, true); subs.forEach(pr => toggle(c.profs, pr, false)); }
          } else if (t.dataset.fstyle) toggle(c.styles, t.dataset.fstyle, t.checked);
          else if (t.name === 'favail') c.avail = t.value;
          else if (t.name === 'fsort') c.sort = t.value;
          change();
        });
        K._cat = { c, change, reset, toggle };
        if (!K._catBound) {
          K._catBound = true;
          document.addEventListener('click', e => {
            if (!K.$('#cat-grid') || !K._cat) return;
            const { c, change, reset, toggle } = K._cat;
            const rm = e.target.closest('[data-rm]');
            if (rm) { const k = rm.dataset.rm; if (k === 'avail') c.avail = ''; else toggle(c[k], rm.dataset.v, false); change(); }
            if (e.target.closest('[data-freset]')) { c.search = ''; const s = K.$('#cat-search-top'); if (s) s.value = ''; reset(); }
          });
        }
        K.$('#cat-search-top').addEventListener('input', e => { c.search = e.target.value; change(); });
        draw();
      }
    };
  };

  /* ======================= EXTENSIONS (informative) ======================= */
  K.pages.extensions = () => ({
    title: 'Extensions', desc: 'Les extensions KAAN DIGITAL : réservation, paiement, langues, galerie, blog, newsletter, carte cadeau… Faites évoluer votre site.',
    html: `
${K.pageHero('extensions', '<span class="steel">Les </span><span class="serif-accent">extensions</span>', 'Un site qui grandit avec votre activité. Découvrez les fonctions disponibles, puis choisissez celles qui vous intéressent sur la fiche du modèle de votre choix.')}
<section class="section tight">
  <div class="wrap">
    <div class="notice" style="margin-bottom:40px">${I('clock', 18)}<span>Les extensions marquées « en construction » ne sont pas encore commandables. Les comptes des services tiers sont ouverts à votre nom ; leurs commissions et abonnements éventuels restent à votre charge, en plus du prix KAAN.</span></div>
    ${K.extGroups.map(g => `
    <div class="ext-section">
      <h2><span class="steel">${g}</span></h2>
      <div class="grid-3">${K.extensions.filter(e => e.group === g).map(e => `
        <article class="card ext-tile reveal">
          ${K.illus('ext-' + e.id + '.jpg', '', 'ext-wm')}
          ${K.extAnim(e.id)}
          <div class="top"><span class="ext-ico">${I(e.icon, 20)}</span><span class="status ${e.soon ? '' : 'ok'}">${e.soon ? 'en construction' : 'disponible'}</span></div>
          <h3>${esc(e.name)}</h3><p>${esc(e.description)}</p>
          <span class="price">${K.extPrice(e)}</span>
        </article>`).join('')}</div>
    </div>`).join('')}
    <div class="contact-block" style="margin-top:70px">
      <h2><span class="steel">Les extensions se choisissent </span><span class="serif-accent">sur la fiche du modèle</span></h2>
      <p>Cochez les extensions utiles : le prix total et l’acompte se calculent automatiquement.</p>
      <div class="btn-row"><a href="#/sites" class="btn btn-metal">Choisir un modèle ${I('arrow', 16)}</a></div>
    </div>
  </div>
</section>`
  });

  /* ======================= COMMENT ÇA MARCHE (v2) =======================
     Ordre : haut de page → 4 étapes → CTA → tout l'essentiel → suivi → CTA
             → SEO/GEO → après la mise en ligne → CTA                         */
  const HOW_STEPS = [
    ['comment-etape-1-choisir.jpg', 'Une personne parcourt des modèles de sites sur un ordinateur portable', 'Choisissez votre site',
      'Parcourez le catalogue et ouvrez la fiche du modèle qui vous plaît. Testez la démonstration lorsqu’elle est disponible.',
      ['Plus de 9 modèles par métier, et d’autres à venir', 'Aperçus ordinateur, tablette et mobile', 'Démonstration navigable']],
    ['comment-etape-2-personnaliser.jpg', 'Choix d’options sur un écran, avec un récapitulatif de prix', 'Personnalisez votre commande',
      'Sur la fiche, sélectionnez vos cinq pages et les extensions utiles. Le total et l’acompte se calculent en direct.',
      ['Récapitulatif modifiable avant paiement', 'Coordonnées essentielles et acceptation des CGV', 'Acompte de 50 % (ou paiement intégral sur demande)']],
    ['comment-etape-3-creation.jpg', 'Un créateur de sites travaille sur la maquette à son bureau', 'Nous créons votre site',
      'Après l’acompte, vous recevez un questionnaire organisé par page. Logo, photos et fichiers volumineux sont envoyés par e-mail.',
      ['Une première proposition personnalisée', 'Deux séries de corrections regroupées', 'Délai indicatif : 7 à 14 jours ouvrés après réception des éléments']],
    ['comment-etape-4-mise-en-ligne.jpg', 'Un artisan souriant découvre son site en ligne sur son téléphone', 'Validez et publiez',
      'Vous validez le résultat par écrit, réglez le solde, puis nous mettons votre site en ligne.',
      ['Garantie technique de 30 jours', 'Assistance gratuite par e-mail pour les questions simples', 'Modifications ultérieures facturées ponctuellement, sans abonnement']]
  ];
  const AFTER = [
    ['apres-garantie.jpg', 'Bouclier de protection sur un écran d’ordinateur', 'shield', 'Garantie 30 jours', 'Les bugs liés à notre réalisation sont corrigés. Les nouvelles demandes et les pannes de services tiers hors de notre configuration n’en font pas partie.'],
    ['apres-domaine.jpg', 'Barre d’adresse d’un navigateur avec un nom de domaine', 'globe', 'Nom de domaine', 'Nous gérons l’enregistrement et la configuration technique. Le domaine est à votre nom ; ses frais d’enregistrement et de renouvellement sont distincts.'],
    ['apres-hebergement.jpg', 'Salle de serveurs lumineuse et ordonnée', 'grid', 'Hébergement', 'Vous choisissez votre hébergeur, ou une offre KAAN DIGITAL dont les modalités seront précisées prochainement.'],
    ['apres-propriete.jpg', 'Remise de clés symbolisant la propriété du site', 'lock', 'Propriété', 'Après paiement intégral, vous disposez des droits sur le site selon le contrat. Les fichiers vous sont transmis gratuitement sur demande, sous réserve des licences tierces.'],
    ['apres-assistance.jpg', 'Personne qui répond à un e-mail sur son ordinateur', 'mail', 'Assistance', 'Les questions simples par e-mail restent gratuites. Les modifications ponctuelles sont facturées, sans abonnement mensuel.'],
    ['apres-evolutions.jpg', 'Pièces de puzzle qui s’assemblent sur un site internet', 'sparkle', 'Évolutions', 'Ajoutez des extensions plus tard, idéalement avant la première série de corrections, sinon au cas par cas avec devis.']
  ];
  const TRACK = ['Commande reçue', 'Éléments attendus', 'Création en cours', 'Corrections', 'Solde attendu', 'Livré'];

  K.pages.how = () => ({
    title: 'Comment ça marche', desc: 'Le parcours KAAN DIGITAL : choix du modèle, personnalisation, création avec deux séries de corrections, validation et mise en ligne. SEO et GEO inclus.',
    html: `
${K.pageHero('comment ça marche', '<span class="steel">Créer votre site, </span><span class="serif-accent">simplement</span>', 'Vous choisissez un modèle, nous faisons le travail de personnalisation et de mise en ligne. Survolez chaque étape pour en savoir plus.')}

<section class="section tight" aria-labelledby="h-etapes">
  <div class="wrap">
    <h2 id="h-etapes" class="sr-only">Les 4 étapes</h2>
    <div class="how-steps">
      ${HOW_STEPS.map((s, i) => `
      <article class="how-step ${i % 2 ? 'text-left' : 'text-right'} reveal">
        ${K.illus(s[0], s[1], 'how-img')}
        <div class="how-text">
          <span class="num">// 0${i + 1}</span>
          ${K.xp(`<h3>${s[2]}</h3>`, `<p>${s[3]}</p><ul class="check-list">${s[4].map(x => `<li>${x}</li>`).join('')}</ul>`, 'xp-step')}
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

${K.ctaBand('<span class="steel">Prêt à choisir </span><span class="serif-accent">votre modèle ?</span>', 'Dès 499 €, personnalisation, SEO/GEO et mise en ligne incluses.')}

<section class="section" aria-labelledby="h-essentiel">
  <div class="wrap-md">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> inclus dans 499 €</span><h2 id="h-essentiel"><span class="steel">Tout l’essentiel, </span><span class="serif-accent">sans supplément</span></h2></div>
    <div class="card reveal"><div class="included-grid">${K.included.map(x => `<div>${x}</div>`).join('')}</div></div>
  </div>
</section>

<section class="section" aria-labelledby="h-suivi">
  <div class="wrap-md">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> suivi de commande</span><h2 id="h-suivi"><span class="steel">Vous savez toujours </span><span class="serif-accent">où en est votre site</span></h2><p>À chaque étape, vous recevrez un e-mail (fonction prévue, pas encore active).</p></div>
    <div class="tracker reveal" id="tracker" tabindex="0" role="group" aria-label="Exemple de suivi de commande : ${TRACK.join(', ')}">
      <div class="tr-line" aria-hidden="true"><span class="tr-fill"></span></div>
      <ol class="tr-steps">${TRACK.map((t, i) => `<li class="tr-step ${i === TRACK.length - 1 ? 'final' : ''}" style="--i:${i}"><span class="dot">${i === TRACK.length - 1 ? I('check', 16) : i + 1}</span><span class="lbl">${t}</span></li>`).join('')}</ol>
      <p class="tr-hint mono"><span class="hover-only">Survolez pour suivre une commande</span><span class="touch-only">Touchez pour suivre une commande</span></p>
    </div>
  </div>
</section>

${K.ctaBand('<span class="steel">Votre site en ligne </span><span class="serif-accent">en 7 à 14 jours</span>', 'Après réception de vos éléments, avec deux séries de corrections incluses.')}

<section class="section" aria-labelledby="h-seo">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> seo + geo inclus</span><h2 id="h-seo"><span class="steel">Visible sur Google… </span><span class="serif-accent">et dans les réponses des IA</span></h2><p>Une optimisation technique et éditoriale sérieuse, intégrée dès la création de votre site.</p></div>
    <div class="grid-2 seo-cols">
      <div class="seo-card reveal">${K.illus('seo.jpg', 'Page de résultats d’un moteur de recherche avec un site en tête', 'seo-bg')}
        ${K.xp(`<span class="ext-ico">${I('search', 20)}</span><span><h3>SEO · Google et Bing</h3><small>Être trouvé par vos futurs clients</small></span>`, `<ul>${K.seoList.map(x => `<li>${x}</li>`).join('')}</ul>`, 'xp-seo')}</div>
      <div class="seo-card reveal">${K.illus('geo.jpg', 'Assistant à base d’IA qui cite une entreprise locale dans sa réponse', 'seo-bg')}
        ${K.xp(`<span class="ext-ico">${I('robot', 20)}</span><span><h3>GEO · moteurs à base d’IA</h3><small>Être compris et cité par les assistants IA</small></span>`, `<ul>${K.geoList.map(x => `<li>${x}</li>`).join('')}</ul>`, 'xp-seo')}</div>
    </div>
    <p class="small center" style="margin-top:18px">Nous fournissons une optimisation technique et éditoriale poussée, mais ne pouvons garantir ni une première position sur Google, ni une recommandation par ChatGPT ou un autre assistant.</p>
  </div>
</section>

<section class="section" aria-labelledby="h-apres">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> après la mise en ligne</span><h2 id="h-apres"><span class="steel">Clair sur ce qui </span><span class="serif-accent">vient après</span></h2></div>
    <div class="grid-3 after-grid">
      ${AFTER.map(x => `<div class="card after-card reveal">${K.illus(x[0], x[1], 'after-img')}<div class="after-body"><span class="ext-ico">${I(x[2], 20)}</span><h3>${x[3]}</h3><p>${x[4]}</p></div></div>`).join('')}
    </div>
  </div>
</section>

${K.ctaBand('<span class="steel">Une question avant </span><span class="serif-accent">de vous lancer ?</span>', K.esc(K.config.responseTime))}`,
    after: () => K.bindHow()
  });

  /* Interactions de la page : suivi de commande animé */
  K.bindHow = () => {
    const tr = K.$('#tracker'); if (!tr) return;
    const play = () => { tr.classList.remove('play'); void tr.offsetWidth; tr.classList.add('play'); };
    const hover = window.matchMedia('(hover: hover)').matches;
    if (hover) {
      tr.addEventListener('mouseenter', play);
      tr.addEventListener('mouseleave', () => tr.classList.remove('play'));
    } else if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { play(); io.disconnect(); } }), { threshold: .6 });
      io.observe(tr);
    }
    tr.addEventListener('click', play);
    tr.addEventListener('focus', play);
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
  };

  /* ======================= À PROPOS (v3) =======================
     Textes provisoires : les passages surlignés [À COMPLÉTER] sont à remplacer
     par Alain. Photo : assets/img/illustrations/alain.jpg (portrait, 4:5).   */
  K.pages.about = () => {
    const todo = t => `<span class="todo">[À COMPLÉTER : ${t}]</span>`;
    return {
      title: 'À propos', desc: 'Alain, fondateur de KAAN DIGITAL : création de sites internet professionnels personnalisés pour les entrepreneurs, artisans et indépendants.',
      jsonld: { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'À propos de KAAN DIGITAL', mainEntity: { '@type': 'Person', name: 'Alain', jobTitle: 'Fondateur de KAAN DIGITAL' } },
      html: `
<section class="section" style="padding-top:36px">
  <div class="wrap-md">
    <div class="about-intro reveal">
      ${K.illus('alain.jpg', 'Portrait d’Alain, fondateur de KAAN DIGITAL', 'about-photo')}
      <div>
        <span class="eyebrow"><b>//</b> à propos</span>
        <h1><span class="steel">Bonjour, je suis </span><span class="serif-accent">Alain</span></h1>
        <p class="role">Fondateur de KAAN DIGITAL</p>
        <p class="lead">J’aide les entrepreneurs, artisans et indépendants à disposer d’un site internet professionnel, à leur image, sans y passer des semaines ni y laisser un budget démesuré. ${todo('une phrase personnelle sur vous : où vous êtes basé, ce qui vous anime')}</p>
        <div class="btn-row" style="margin-top:22px"><a href="#/sites" class="btn btn-metal">Découvrir nos sites ${I('arrow', 16)}</a><a href="#/contact" class="btn btn-glass">Me contacter</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap-md grid-2">
    <div class="card about-text reveal">
      <h2><span class="steel">Mon </span><span class="serif-accent">parcours</span></h2>
      <p>${todo('votre parcours professionnel avant KAAN DIGITAL : métier, secteur, années d’expérience')}</p>
      <p>${todo('le déclic : comment et pourquoi vous vous êtes mis à créer des sites web')}</p>
      <p>${todo('ce que vous avez appris ou construit depuis : compétences, projets, outils')}</p>
    </div>
    <div class="card about-text reveal">
      <h2><span class="steel">Pourquoi </span><span class="serif-accent">les entrepreneurs</span></h2>
      <p>Beaucoup d’entrepreneurs savent qu’un site internet est indispensable, mais n’ont ni le temps de le construire eux-mêmes, ni le budget d’une agence. Les solutions « à faire soi-même » laissent souvent un résultat approximatif et mal référencé.</p>
      <p>KAAN DIGITAL est né pour combler ce vide : partir de modèles de qualité, les personnaliser vraiment, et livrer un site prêt à être trouvé sur Google et par les assistants IA, à un prix clair.</p>
      <p>${todo('une expérience ou une rencontre qui vous a convaincu de vous adresser aux entrepreneurs')}</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><span class="eyebrow"><b>//</b> ma façon de travailler</span><h2><span class="steel">Simple, clair, </span><span class="serif-accent">humain</span></h2></div>
    <div class="grid-4 values">
      ${[['user', 'À l’écoute', 'Je prends le temps de comprendre votre activité, vos clients et ce qui vous rend unique.'],
         ['tag', 'Un prix transparent', '499 € pour un site complet, des extensions aux tarifs affichés. Aucune mauvaise surprise.'],
         ['search', 'Pensé pour être trouvé', 'SEO et GEO travaillés dès la création, pour Google, Bing et les moteurs à base d’IA.'],
         ['shield', 'Un vrai suivi', 'Deux séries de corrections, une garantie de 30 jours et une réponse sous 24 à 48 h ouvrées.']]
        .map(v => `<div class="card adv-card reveal"><span class="round">${I(v[0], 22)}</span><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join('')}
    </div>
  </div>
</section>

${K.ctaBand('<span class="steel">Parlons de </span><span class="serif-accent">votre projet</span>', K.esc(K.config.responseTime))}`
    };
  };

  /* ======================= FAQ ======================= */
  K.pages.faq = () => {
    const cats = ['Tous', ...new Set(K.faqs.map(f => f[0]))];
    return {
      title: 'FAQ', desc: 'Questions fréquentes sur les sites KAAN DIGITAL : prix, acompte, personnalisation, délais, SEO/GEO, hébergement, propriété, garantie.',
      jsonld: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: K.faqs.map(f => ({ '@type': 'Question', name: f[1], acceptedAnswer: { '@type': 'Answer', text: f[2] } })) },
      html: `
${K.pageHero('faq', '<span class="steel">Foire aux </span><span class="serif-accent">questions</span>', 'Prix, personnalisation, création, référencement, hébergement et livraison : retrouvez ici les réponses aux questions les plus fréquentes.')}
<section class="section tight">
  <div class="wrap">
    <div class="tabs" role="group" aria-label="Filtrer par thème">${cats.map(c => `<button class="tab" data-faqcat="${esc(c)}" aria-pressed="${K.state.faqCat === c}">${esc(c)}</button>`).join('')}</div>
    <div class="faq-list" id="faq-list"></div>
    <div class="contact-block" style="margin-top:80px"><h2><span class="steel">Vous n’avez pas trouvé </span><span class="serif-accent">votre réponse ?</span></h2><p>${esc(K.config.responseTime)}</p><div class="btn-row"><a href="#/contact" class="btn btn-metal">Poser ma question ${I('arrow', 16)}</a></div></div>
  </div>
</section>`,
      after: () => {
        const draw = () => {
          K.$('#faq-list').innerHTML = K.faqs.filter(f => K.state.faqCat === 'Tous' || f[0] === K.state.faqCat).map((f, i) => K.faqItem(f).replace('<details', i === 0 ? '<details open' : '<details')).join('');
          K.$$('[data-faqcat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.faqcat === K.state.faqCat));
        };
        K.$$('[data-faqcat]').forEach(b => b.addEventListener('click', () => { K.state.faqCat = b.dataset.faqcat; K.save(); draw(); }));
        draw();
      }
    };
  };

  /* ======================= CONTACT ======================= */
  K.pages.contact = () => {
    const c = K.config;
    return {
      title: 'Contact', desc: 'Contactez KAAN DIGITAL pour votre projet de site internet : formulaire, e-mail, WhatsApp ou Instagram. Réponse sous 24 à 48 h ouvrées.',
      html: `
${K.pageHero('contact', '<span class="steel">Parlons de </span><span class="serif-accent">votre projet</span>', 'Une question, un besoin particulier ou une idée ? ' + esc(c.responseTime))}
<section class="section tight">
  <div class="wrap contact-grid">
    <form class="card" id="contact-form" novalidate>${K.honeypot}
      <h2 style="font-size:26px;margin-bottom:20px">Envoyez-nous un message</h2>
      <div class="form-grid">
        <div class="field"><label for="ct-nom">Nom et prénom *</label><input class="input" id="ct-nom" name="nom" required autocomplete="name"></div>
        <div class="field"><label for="ct-email">E-mail *</label><input class="input" id="ct-email" name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label for="ct-act">Votre activité *</label><input class="input" id="ct-act" name="activite" required placeholder="Ex. kinésithérapeute à Lyon"></div>
        <div class="field"><label for="ct-type">Type de projet *</label><select class="select" id="ct-type" name="projet" required><option value="">Choisir…</option><option>Créer mon premier site</option><option>Refaire mon site actuel</option><option>Question sur un modèle</option><option>Demande de devis personnalisé</option><option>Autre</option></select></div>
        <div class="field full"><label for="ct-msg">Votre message *</label><textarea class="textarea" id="ct-msg" name="message" required></textarea></div>
        <label class="check full"><input type="checkbox" name="rgpd" required> J’accepte que mes informations soient utilisées pour répondre à ma demande (voir la <a href="#/confidentialite">politique de confidentialité</a>).</label>
      </div>
      <p class="small" id="ct-error" role="alert" style="color:var(--danger-text);margin-top:12px"></p>
      <div class="btn-row" style="margin-top:16px"><button class="btn btn-metal" type="submit">Envoyer ma demande ${I('send', 16)}</button>${K.simTag('Simulation : aucun envoi')}</div>
    </form>
    <aside class="card">
      <h2 style="font-size:24px">Restons en contact</h2>
      <p class="muted" style="margin-top:8px">${esc(c.responseTime)}</p>
      ${c.email ? `<a class="contact-line" href="mailto:${esc(c.email)}"><span class="ext-ico">${I('mail', 18)}</span><span>${esc(c.email)}<small>E-mail</small></span></a>` : `<div class="contact-line"><span class="ext-ico">${I('mail', 18)}</span><span>[À RENSEIGNER]<small>Adresse e-mail professionnelle</small></span></div>`}
      ${c.whatsapp ? `<a class="contact-line" href="${K.waLink()}" target="_blank" rel="noopener"><span class="ext-ico">${I('whatsapp', 18)}</span><span>Contact via WhatsApp<small>Message prérempli</small></span></a>` : `<div class="contact-line"><span class="ext-ico">${I('whatsapp', 18)}</span><span>[À RENSEIGNER]<small>WhatsApp avec message prérempli</small></span></div>`}
      <a class="contact-line" href="${esc(c.instagram)}" target="_blank" rel="noopener"><span class="ext-ico">${I('instagram', 18)}</span><span>@${esc(c.instagramHandle)}<small>Instagram</small></span></a>
      <div class="notice jade" style="margin-top:18px">${I('lock', 18)}<span>${K.formsLive() ? 'Vos informations servent uniquement à répondre à votre demande.' : 'Formulaire en simulation : il sera relié à notre adresse professionnelle à la mise en ligne.'}</span></div>
    </aside>
  </div>
</section>`,
      after: () => {
        K.$('#contact-form').addEventListener('submit', async e => {
          e.preventDefault();
          const f = e.target;
          if (!f.checkValidity()) { K.$('#ct-error').textContent = 'Merci de remplir tous les champs obligatoires et de cocher la case de consentement.'; f.reportValidity(); return; }
          K.$('#ct-error').textContent = '';
          const btn = f.querySelector('[type=submit]'); btn.disabled = true;
          const r = await K.sendForm(f, 'Nouveau message depuis le site KAAN DIGITAL');
          btn.disabled = false;
          if (!r.ok) return K.sendFailed(r.data);
          if (r.mode === 'sim') K.info('Message simulé', 'Le formulaire fonctionne visuellement, mais aucun message n’a été envoyé : la clé Web3Forms n’est pas encore renseignée.');
          else K.info('Message envoyé', 'Merci ! Votre message nous est bien parvenu. ' + esc(K.config.responseTime));
          f.reset();
        });
      }
    };
  };

  /* ======================= PAGES LÉGALES ======================= */
  K.pages.legal = (which) => {
    const t = { 'cgv': 'Conditions générales de vente', 'mentions-legales': 'Mentions légales', 'confidentialite': 'Politique de confidentialité' }[which];
    const X = '<mark>[À COMPLÉTER]</mark>';
    const body = {
      'cgv': `<p class="small"><b>Projet de CGV à faire vérifier</b> par un professionnel du droit avant la première vente.</p>
<h2>1. Objet</h2><p>Les présentes conditions régissent les prestations de création de sites internet vendues par KAAN DIGITAL (${X}, SIRET ${X}) à des clients professionnels : indépendants, artisans et petites entreprises.</p>
<h2>2. Offre de base</h2><p>Prix : 499 € ${X} (TTC, ou HT avec la mention « TVA non applicable, art. 293 B du CGI » selon votre statut). Il comprend : un modèle du catalogue personnalisé (textes, images, logo, couleurs), 5 pages commerciales au choix, plus les mentions légales et la politique de confidentialité (7 pages au total), un site adapté aux mobiles, un formulaire de contact simple, un référencement de base sans garantie de classement, une proposition, deux séries de corrections et la mise en ligne. Les textes légaux du site du client sont validés par le client.</p>
<h2>3. Extensions</h2><p>Les extensions sont facultatives et facturées en plus, selon la grille affichée au moment de la commande. Celles marquées « en construction » ne peuvent pas être commandées. Les comptes des services tiers (réservation, paiement, cartes cadeaux, formulaires…) sont ouverts au nom du client ; leurs commissions et abonnements éventuels restent à sa charge. Une extension demandée après la commande est étudiée au cas par cas, avec un prix et un délai confirmés.</p>
<h2>4. Commande et paiement</h2><p>La commande est ferme après acceptation des présentes conditions et paiement d’un acompte de 50 %. Le solde, extensions ajoutées comprises, est dû après la validation finale et avant la mise en ligne. Le client peut aussi régler la totalité à la commande. ${X} (moyens de paiement, pénalités de retard, indemnité forfaitaire de 40 € pour frais de recouvrement entre professionnels).</p>
<h2>5. Délais et obligations du client</h2><p>Le délai indicatif est de 7 à 14 jours ouvrés après réception de tous les éléments (textes, photos, logo, accès aux services tiers). Le client garantit disposer des droits sur les contenus qu’il fournit.</p>
<h2>6. Corrections, validation et mise en ligne</h2><p>Deux séries de corrections sont incluses. Au-delà, ou pour des changements hors du périmètre initial, un devis est établi. La validation finale du client est écrite. Le nom de domaine et l’hébergement sont distincts du prix de création, sauf mention contraire.</p>
<h2>7. Garantie et assistance</h2><p>Garantie technique de 30 jours après la mise en ligne pour les dysfonctionnements liés à notre réalisation. Ensuite, l’assistance par e-mail reste gratuite pour les questions simples ; les modifications sont facturées ponctuellement, sans forfait mensuel.</p>
<h2>8. Propriété</h2><p>Après paiement intégral, le client dispose des droits d’utilisation de son site, dans les conditions du contrat et sous réserve des licences de tiers (polices, photos, services). Les fichiers sont transmis sur demande.</p>
<h2>9. Droit de rétractation</h2><p>${X} Entre professionnels, il ne s’applique en principe pas. Exception à vérifier : un professionnel qui emploie 5 salariés au plus et commande hors de son activité principale peut en bénéficier (article L221-3 du Code de la consommation).</p>
<h2>10. Responsabilité, données et litiges</h2><p>${X} (limitation de responsabilité, traitement des données selon la <a href="#/confidentialite">politique de confidentialité</a>, droit français, tribunal compétent).</p>`,
      'mentions-legales': `<h2>Éditeur du site</h2><ul><li>Éditeur : Alain DENIZET (KAAN DIGITAL)</li><li>Statut juridique et numéro d’immatriculation : informations non indiquées</li><li>Adresse : Espita, 97730 Yucatán, Mexique</li><li>E-mail : ${K.config.email ? esc(K.config.email) : X}</li><li style="font-size:.9em">Téléphone : ${K.config.phone ? esc(K.config.phone) : X}</li><li>Directeur de la publication : Alain DENIZET</li></ul>
<h2>Hébergement</h2><p>GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
<h2>Propriété intellectuelle</h2><p>Les textes, logos, visuels et maquettes de ce site appartiennent à KAAN DIGITAL, sauf mention contraire. Toute reproduction sans autorisation est interdite. Les sites d’exemple présentent des entreprises fictives.</p>
<h2>Données personnelles</h2><p>Voir la <a href="#/confidentialite">politique de confidentialité</a>.</p>`,
      'confidentialite': `<h2>Responsable du traitement</h2><p>KAAN DIGITAL — Alain DENIZET, Espita, 97730 Yucatán, Mexique — ${K.config.email ? esc(K.config.email) : X}.</p>
<h2>Données collectées et finalités</h2><ul><li><b>Formulaire de contact et demande de devis</b> : nom, e-mail, activité et message, pour répondre à votre demande.</li><li><b>Accès aux démonstrations</b> : nom, e-mail, entreprise ou secteur, et vos réponses, pour vous donner accès et suivre votre intérêt pour nos modèles.</li><li><b>Commande</b> : coordonnées de facturation, pour exécuter la prestation et tenir la comptabilité.</li><li><b>Prospection</b> : seulement si vous cochez la case prévue, facultative et distincte.</li></ul>
<h2>Destinataires</h2><p>Vos données ne sont ni vendues ni cédées. Elles transitent par nos prestataires techniques : Web3Forms et, en secours, Formspree (envoi des formulaires), ${X} (paiement, messagerie), et GitHub (hébergement). Certains sont situés hors de l’Union européenne. ${X} (garanties encadrant ces transferts).</p>
<h2>Durées de conservation</h2><p>Les demandes sans suite sont conservées 3 ans au plus après le dernier contact. Les données des clients le sont pendant la relation commerciale, puis pendant les durées légales (10 ans pour les pièces comptables). ${X}</p>
<h2>Vos droits</h2><p>Vous pouvez accéder à vos données, les rectifier, les effacer, vous opposer à leur traitement, en limiter l’usage ou en demander une copie (portabilité), en écrivant à ${K.config.email ? esc(K.config.email) : X}. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
<h2>Cookies</h2><p>Ce site n’utilise aucun cookie de mesure d’audience ni de publicité. Vos choix sur le site (modèle, extensions) restent dans votre navigateur le temps de la visite. Les polices sont chargées depuis Google Fonts ${X} (envisager de les héberger sur le site).</p>`
    }[which];
    return {
      title: t, desc: t + ' — KAAN DIGITAL.',
      html: `${K.pageHero('informations légales', `<span class="steel">${t}</span>`, 'Document à compléter (passages surlignés) et à valider avant toute vente.')}
<section class="section tight legal"><div class="wrap-sm"><div class="card">${body}</div><div class="load-more"><a href="#/" class="btn btn-ghost">${I('left', 16)} Retour à l’accueil</a></div></div></section>`
    };
  };

  /* ======================= 404 ======================= */
  K.pages.notFound = () => ({
    title: 'Page introuvable', desc: 'Cette page n’existe pas.',
    html: `<section class="notfound"><div class="wrap"><div class="code">// erreur 404</div><h1><span class="steel">Page </span><span class="serif-accent">introuvable</span></h1><p class="muted">Cette page n’existe pas ou a été déplacée.</p><div class="btn-row" style="justify-content:center;margin-top:28px"><a href="#/" class="btn btn-metal">Retour à l’accueil</a><a href="#/sites" class="btn btn-ghost">Voir nos sites</a></div></div></section>`
  });
})();
