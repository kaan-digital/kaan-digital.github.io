/* =========================================================================
   KAAN DIGITAL — Parcours d'achat : fiche modèle, commande, confirmation,
   démonstration Kiné Horizon. Tous les paiements et envois sont SIMULÉS.
   ========================================================================= */
(function () {
  const K = window.KAAN, esc = K.esc, I = K.icon, eur = K.euros;
  K.pages = K.pages || {};
  const avail = () => K.models.filter(m => m.available);

  /* ---------- Sélecteurs de prestataire (réservation / paiement) ---------- */
  const providerSelect = (m, kind, label) => {
    const p = K.prov(m.id), list = K.providers[kind], cur = list.find(x => x.id === p[kind]) || list[0];
    return `<div class="field"><label for="prov-${kind}">${label}</label>
      <select class="select" id="prov-${kind}" data-provider="${kind}">${list.map(x => `<option value="${x.id}" ${x.id === cur.id ? 'selected' : ''}>${esc(x.name)}${x.id === 'calcom' ? ' (recommandé)' : ''}</option>`).join('')}</select>
      <p class="provider-text">${esc(cur.text)}</p></div>`;
  };

  /* ---------- Liste des extensions (accordéons en 3 groupes) ---------- */
  const extChoices = (m) => {
    const s = K.sel(m.id);
    return K.extGroups.map((g, gi) => {
      const list = K.extensions.filter(e => e.group === g);
      const nOn = list.filter(e => s[e.id]).length;
      return `<details class="ext-group" ${gi === 0 || nOn ? 'open' : ''}>
        <summary><span>${g}<span class="count">${nOn ? nOn + ' sélectionnée' + (nOn > 1 ? 's' : '') : list.length + ' options'}</span></span><span class="chev">${I('chevron', 18)}</span></summary>
        <div class="ext-options">${list.map(e => {
          const soon = !!e.soon, on = !soon && !!s[e.id];
          let sub = '';
          if (on && e.provider === 'booking') sub = providerSelect(m, 'booking', 'Votre outil de réservation');
          if (on && e.provider === 'payment') sub = providerSelect(m, 'payment', 'Votre solution de paiement');
          if (on && e.provider === 'both') sub = providerSelect(m, 'booking', 'Votre outil de réservation') + providerSelect(m, 'payment', 'Votre solution de paiement');
          if (on && e.id === 'page') { const n = (K.state.extraPages || {})[m.id] || 1; sub = `<div class="field"><label for="page-count">Nombre de pages supplémentaires</label><select class="select" id="page-count">${[1, 2, 3, 4, 5].map(k => `<option value="${k}" ${k === n ? 'selected' : ''}>${k} page${k > 1 ? 's' : ''} (+${k * e.price} €)</option>`).join('')}</select><p class="provider-text">Une autre page du modèle ou une page personnalisée. Au-delà de 5 pages supplémentaires, demandez un devis.</p></div>`; }
          if (on && e.id === 'language') sub = `<div class="field"><label for="lang-count">Nombre de langues supplémentaires</label><select class="select" id="lang-count"><option value="1" ${(K.state.languages[m.id] || 1) === 1 ? 'selected' : ''}>1 langue (+${e.price} €)</option><option value="2" ${K.state.languages[m.id] === 2 ? 'selected' : ''}>2 langues (+${2 * e.price} €)</option></select><p class="provider-text">Le français est inclus. Trois langues au maximum au total.</p></div>`;
          return `<label class="ext-row ${on ? 'on' : ''} ${soon ? 'disabled' : ''}">
            ${soon ? '<input type="checkbox" disabled aria-disabled="true">' : `<input type="checkbox" data-ext="${e.id}" ${on ? 'checked' : ''}>`}
            <span><b>${esc(e.name)}</b><small>${esc(e.description)}</small>${soon ? '<small class="mono" style="color:var(--warn-text)">· En construction : pas encore commandable</small>' : ''}</span>
            <span class="price">${soon ? 'En construction' : K.extPrice(e)}</span>
          </label>${sub ? `<div class="ext-sub">${sub}</div>` : ''}`;
        }).join('')}</div></details>`;
    }).join('');
  };

  /* ---------- Récapitulatif (colonne fixe à droite) ---------- */
  const summary = (m) => {
    const t = K.totals(m.id);
    return `<div class="card">
      <span class="eyebrow" style="margin-bottom:8px"><b>//</b> votre sélection</span>
      <h3>${esc(m.name)}</h3><p class="tagline">${esc(m.profession)} · ${esc(m.style)}</p>
      <button class="live-row" data-demo="${m.id}"><span>${I('play', 16)} &nbsp;Tester ce site</span>${I('arrow', 16)}</button>
      <div class="sum-row"><span>Site personnalisé · 5 pages</span><strong>499 €</strong></div>
      ${t.items.map(i => `<div class="sum-row"><span>${esc(i.ext.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.ext.provider ? `<br><small class="mono">${esc(K.providerLabel(m.id, i.ext))}</small>` : ''}</span><strong>+${eur(i.amount)}</strong></div>`).join('')}
      <div class="sum-row total"><span>Total</span><strong id="sum-total">${eur(t.total)}</strong></div>
      <div class="sum-row deposit"><span>Acompte à la commande (50 %)</span><strong>${eur(t.deposit)}</strong></div>
      <p class="small">Solde avant mise en ligne : ${eur(t.balance)}. Domaine, hébergement et services tiers en supplément.</p>
      <button class="btn btn-metal btn-block" data-order="${m.id}">Commander ce site ${I('arrow', 16)}</button>
      <button class="btn btn-ghost btn-block" data-quote="${m.id}">Demander un devis personnalisé</button>
      <p class="small center">${I('clock', 14)} Création : ${K.config.delay} après réception des éléments · Garantie technique : ${K.config.warranty}</p>
    </div>`;
  };

  /* ======================= FICHE MODÈLE ======================= */
  K.pages.detail = (id) => {
    const m = K.model(id);
    if (!m) return K.pages.notFound();
    if (!m.available) return {
      title: m.name, desc: `${m.name} : modèle de site pour ${m.profession}, bientôt disponible.`,
      html: `${K.pageHero('bientôt disponible', `<span class="steel">${esc(m.name)}</span>`, `Un modèle pour ${esc(m.profession.toLowerCase())} est en préparation. Il n’est pas encore commandable.`, `<div class="btn-row" style="justify-content:center;margin-top:28px"><a href="#/sites" class="btn btn-metal">${I('left', 16)} Retour au catalogue</a><a href="#/contact" class="btn btn-ghost">Être prévenu·e</a></div>`)}`
    };
    K.state.activeModel = m.id; K.save();
    const list = avail(), i = list.findIndex(x => x.id === m.id);
    const prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    const related = list.filter(x => x.id !== m.id).sort((a, b) => Number(b.category === m.category) - Number(a.category === m.category) || a.rank - b.rank).slice(0, 3);
    const pages = K.pagesFor(m), t = K.totals(m.id);
    return {
      title: `${m.name} — site pour ${m.profession.toLowerCase()}`,
      desc: `${m.name} : modèle de site internet pour ${m.profession.toLowerCase()}. ${m.short} 5 pages personnalisées, SEO/GEO et mise en ligne dès 499 €.`,
      jsonld: { '@context': 'https://schema.org', '@type': 'Service', name: `Site internet ${m.name}`, serviceType: `Création de site internet pour ${m.profession}`, provider: { '@type': 'Organization', name: 'KAAN DIGITAL' }, offers: { '@type': 'Offer', price: '499', priceCurrency: 'EUR' }, description: m.description },
      mobileBar: true,
      html: `
<section class="detail-head">
  <div class="wrap">
    <nav class="crumbs" aria-label="Fil d’Ariane">${K.link('/', 'Accueil')}<span>/</span>${K.link('/sites', 'Nos sites')}<span>/</span><span aria-current="page">${esc(m.name)}</span></nav>
    <h1><span class="steel">${esc(m.name)}</span></h1>
    <p class="sub">Modèle ${esc(m.profession.toLowerCase())}</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="detail-preview reveal"><img src="${K.img(m, 'desktop')}" alt="Grande capture provisoire du modèle ${esc(m.name)} (visuel maquette)"></div>
    <div class="detail-grid">
      <div class="detail-main">
        <div class="card">
          <h2><span class="steel">Un site pensé pour </span><span class="serif-accent">votre activité</span></h2>
          <p class="lead">${esc(m.description)}</p>
          <h3 style="font-size:19px;margin-top:26px">Ce modèle est idéal pour…</h3>
          <div class="chips">${m.fits.map(x => `<span class="chip chip-jade">${esc(x)}</span>`).join('')}</div>
          <p class="small">Le design peut aussi être adapté à d’autres métiers, tout en conservant son identité graphique.</p>
        </div>

        <div class="card">
          <h2>Vos 5 pages</h2>
          <p class="muted">Choisissez dès maintenant les cinq rubriques de votre site. Leur contenu sera précisé dans le questionnaire après la commande.</p>
          <div class="pages-grid">${pages.map((p, idx) => `<div class="field"><label for="pg-${idx}">Page ${idx + 1}</label><select class="select" id="pg-${idx}" data-page="${idx}">${m.pageOptions.map(o => `<option ${o === p ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`).join('')}</div>
          <p class="small" id="pages-warning" role="status"></p>
          <p class="small">Mentions légales et politique de confidentialité sont incluses en plus de ces 5 pages. Une page à fonctionnalité particulière peut nécessiter une extension.</p>
        </div>

        <div class="card">
          <h2>Un site prêt pour tous les écrans</h2>
          <div class="devices" aria-label="Aperçu ordinateur, tablette et smartphone">
            <div class="dev-laptop"><div class="screen"><img src="${K.img(m, 'desktop')}" alt="Aperçu ordinateur"></div><div class="base"></div></div>
            <div class="dev-tablet"><img src="${K.img(m, 'mobile')}" alt="Aperçu tablette"></div>
            <div class="dev-phone"><img src="${K.img(m, 'mobile')}" alt="Aperçu smartphone"></div>
          </div>
          <p class="small center">Mockups HTML/CSS. Les vraies captures responsive remplaceront ces visuels provisoires.</p>
          <div class="btn-row" style="justify-content:center;margin-top:18px"><button class="btn btn-glass" data-demo="${m.id}">${I('play', 16)} Voir la démonstration</button><span class="small">${m.id === 'kine-horizon' ? 'Démo navigable de 5 pages' : 'Démo en préparation'}</span></div>
        </div>

        <div class="card" id="extensions">
          <h2>Personnalisez votre site</h2>
          <p class="muted">Cochez uniquement les extensions utiles : le total se met à jour automatiquement.</p>
          <div id="ext-choices">${extChoices(m)}</div>
        </div>

        <div class="card">
          <h2>Inclus dans les 499 €</h2>
          <div class="included-grid">${K.included.map(x => `<div>${x}</div>`).join('')}</div>
          <div class="notice jade" style="margin-top:22px">${I('search', 18)}<span>SEO et GEO à la création : mots-clés métier et ville, balises, structure, données structurées, performances, contenus clairs pour les moteurs à base d’IA. Aucun classement ni aucune citation ne sont garantis.</span></div>
        </div>
      </div>
      <aside class="summary" id="summary" aria-label="Récapitulatif de votre sélection">${summary(m)}</aside>
    </div>

    <nav class="detail-nav" aria-label="Parcourir le catalogue">
      <a href="#/sites/${prev.id}" class="btn btn-ghost">${I('left', 16)} Site précédent du catalogue</a>
      <a href="#/sites/${next.id}" class="btn btn-ghost">Site suivant du catalogue ${I('right', 16)}</a>
    </nav>
    <div class="related-head"><h2><span class="steel">Vous pourriez </span><span class="serif-accent">aussi aimer</span></h2><a href="#/sites">Afficher tout +</a></div>
    <div class="model-grid related-grid">${related.map(K.modelCard).join('')}</div>
  </div>
</section>
<div class="mobile-bar" role="region" aria-label="Commande"><div><strong id="mb-total">${eur(t.total)}</strong><div class="small">Acompte <span id="mb-deposit">${eur(t.deposit)}</span></div></div><button class="btn btn-metal" data-order="${m.id}">Commander ce site</button></div>`,
      after: () => bindDetail(m)
    };
  };

  const checkPages = (m) => {
    const p = K.pagesFor(m), dup = p.filter((x, i) => p.indexOf(x) !== i);
    const w = K.$('#pages-warning');
    if (w) w.innerHTML = dup.length ? `<span style="color:var(--warn-text)">Attention : la page « ${esc(dup[0])} » est sélectionnée plusieurs fois.</span>` : '';
  };

  const refresh = (m) => {
    const open = K.$$('#ext-choices .ext-group').map(d => d.open);
    K.$('#ext-choices').innerHTML = extChoices(m);
    K.$$('#ext-choices .ext-group').forEach((d, i) => { if (open[i]) d.open = true; });
    K.$('#summary').innerHTML = summary(m);
    const t = K.totals(m.id);
    K.$('#mb-total').textContent = eur(t.total); K.$('#mb-deposit').textContent = eur(t.deposit);
    bindExt(m);
  };

  const bindExt = (m) => {
    K.$$('[data-ext]').forEach(el => el.addEventListener('change', e => {
      const s = K.sel(m.id), id = e.target.dataset.ext;
      s[id] = e.target.checked;
      if (id === 'bookingpay' && s[id]) { s.booking = false; s.payment = false; }
      if ((id === 'booking' || id === 'payment') && s[id]) s.bookingpay = false;
      if (id === 'language' && !s[id]) K.state.languages[m.id] = 1;
      if (id === 'page' && !s[id] && K.state.extraPages) K.state.extraPages[m.id] = 1;
      K.save(); refresh(m);
    }));
    K.$$('[data-provider]').forEach(el => el.addEventListener('change', e => { K.prov(m.id)[el.dataset.provider] = e.target.value; K.save(); refresh(m); }));
    K.$('#page-count')?.addEventListener('change', e => { K.state.extraPages = K.state.extraPages || {}; K.state.extraPages[m.id] = Number(e.target.value); K.save(); refresh(m); });
    K.$('#lang-count')?.addEventListener('change', e => { K.state.languages[m.id] = Number(e.target.value); K.save(); refresh(m); });
  };

  const bindDetail = (m) => {
    bindExt(m);
    K.$$('[data-page]').forEach(el => el.addEventListener('change', e => {
      const p = K.pagesFor(m).slice(); p[Number(el.dataset.page)] = e.target.value;
      K.state.pages[m.id] = p; K.save(); checkPages(m);
    }));
    checkPages(m);
  };

  /* ---------- Modales : démonstration, devis, questionnaire ---------- */
  K.leadModal = (id) => {
    const m = K.model(id);
    if (K.state.demoAllowed) return K.openDemo(id);
    K.openModal(`
      <h2>Découvrir ${esc(m.name)}</h2>
      <p class="lead">Quelques questions rapides avant d’accéder à la démonstration. L’accès n’est pas limité dans le temps.</p>
      <form id="lead-form" novalidate data-model="${m.id}">${K.honeypot}<input type="hidden" name="modele" value="${esc(m.name)}">
        <div class="form-grid">
          <div class="field"><label for="ld-nom">Nom et prénom *</label><input class="input" id="ld-nom" name="nom" required autocomplete="name"></div>
          <div class="field"><label for="ld-email">E-mail *</label><input class="input" id="ld-email" type="email" name="email" required autocomplete="email"></div>
          <div class="field"><label for="ld-ent">Entreprise ou secteur d’activité *</label><input class="input" id="ld-ent" name="entreprise" required></div>
          <div class="field"><label for="ld-site">Avez-vous déjà un site ? *</label><select class="select" id="ld-site" name="site" required><option value="">Choisir…</option><option>Non</option><option>Oui</option></select></div>
          <div class="field"><label for="ld-obj">Votre objectif principal *</label><select class="select" id="ld-obj" name="objectif" required><option value="">Choisir…</option><option>Gagner en visibilité</option><option>Attirer de nouveaux clients</option><option>Présenter mon activité</option><option>Vendre ou prendre des réservations</option><option>Moderniser mon image</option></select></div>
          <div class="field"><label for="ld-del">Échéance de création *</label><select class="select" id="ld-del" name="echeance" required><option value="">Choisir…</option><option>Dès que possible</option><option>Dans 1 à 3 mois</option><option>Plus tard</option><option>Je me renseigne</option></select></div>
          <label class="check full"><input type="checkbox" name="marketing"> J’accepte de recevoir des informations commerciales de KAAN DIGITAL (facultatif).</label>
        </div>
        <p class="small" id="ld-error" role="alert" style="color:var(--danger-text);margin-top:10px"></p>
        <div class="btn-row" style="margin-top:16px"><button class="btn btn-metal" type="submit">Accéder à la démonstration ${I('arrow', 16)}</button>${K.simTag('Simulation : rien n’est enregistré')}</div>
      </form>`, 'Accès à la démonstration');
    K.$('#lead-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!e.target.checkValidity()) { K.$('#ld-error').textContent = 'Merci de répondre aux six questions obligatoires.'; e.target.reportValidity(); return; }
      K.sendForm(e.target, 'Accès démonstration — ' + ((K.model(id) || {}).name || id)).catch(() => {});
      K.state.demoAllowed = true; K.save(); K.closeModal(); K.openDemo(id);
    });
  };
  K.openDemo = (id) => {
    if (id === 'kine-horizon') return K.go('/demo/kine-horizon/accueil');
    const m = K.model(id);
    K.info('Démonstration en préparation', `La démonstration navigable de ${esc(m.name)} sera ajoutée prochainement. Pour l’instant, seule Kiné Horizon dispose d’une démo complète de 5 pages.`,
      `<div class="btn-row"><a href="#/demo/kine-horizon/accueil" class="btn btn-glass" data-close>Voir la démo Kiné Horizon</a></div>`);
  };

  K.quoteModal = (id) => {
    const m = K.model(id);
    K.openModal(`
      <h2>Demander un devis personnalisé</h2>
      <p class="lead">Modèle : <b>${esc(m.name)}</b>. Décrivez votre besoin : nous l’étudions puis nous vous répondons personnellement. ${esc(K.config.responseTime)}</p>
      <form id="quote-form" novalidate>${K.honeypot}<input type="hidden" name="modele" value="${esc(m.name)}">
        <div class="form-grid">
          <div class="field"><label for="qt-nom">Nom et prénom *</label><input class="input" id="qt-nom" name="nom" required autocomplete="name"></div>
          <div class="field"><label for="qt-email">E-mail *</label><input class="input" id="qt-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field full"><label for="qt-act">Votre activité *</label><input class="input" id="qt-act" name="activite" required></div>
          <div class="field full"><label for="qt-msg">Votre demande *</label><textarea class="textarea" id="qt-msg" name="demande" required placeholder="Fonctionnalités souhaitées, boutique, nombre de pages, délais…"></textarea></div>
        </div>
        <p class="small" id="qt-error" role="alert" style="color:var(--danger-text);margin-top:10px"></p>
        <div class="btn-row" style="margin-top:16px"><button class="btn btn-metal" type="submit">Envoyer ma demande</button>${K.simTag('Simulation : aucun e-mail envoyé')}</div>
      </form>`, 'Demande de devis');
    K.$('#quote-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!e.target.checkValidity()) { K.$('#qt-error').textContent = 'Merci de remplir les champs obligatoires.'; e.target.reportValidity(); return; }
      const btn = e.target.querySelector('[type=submit]'); btn.disabled = true;
      K.sendForm(e.target, 'Demande de devis — ' + m.name).then(r => {
        btn.disabled = false;
        if (!r.ok) return K.sendFailed(r.data);
        if (r.mode === 'sim') K.info('Demande simulée', 'Aucun e-mail n’a été envoyé : la clé Web3Forms n’est pas encore renseignée.');
        else K.info('Demande envoyée', 'Merci ! Nous étudions votre demande et vous répondons personnellement. ' + esc(K.config.responseTime));
      });
    });
  };

  K.questionnaireModal = () => K.info('Votre questionnaire de personnalisation',
    'Sur le site définitif, ce bouton ouvrira un formulaire Google Forms organisé en sections, une par page choisie. Le même lien figurera dans votre e-mail de confirmation.',
    `<div class="notice jade">${I('list', 18)}<span>Contenu prévu : informations générales, logo et couleurs, textes et photos de chacune des 5 pages, coordonnées et réseaux, adaptations souhaitées. Logo, photos et fichiers volumineux sont à envoyer par e-mail.</span></div>`);

  /* ======================= COMMANDE ======================= */
  K.pages.checkout = () => {
    const m = K.model(K.state.activeModel);
    if (!m || !m.available) return {
      title: 'Commande', desc: 'Finaliser votre commande KAAN DIGITAL.',
      html: `${K.pageHero('commande', '<span class="steel">Aucun modèle </span><span class="serif-accent">sélectionné</span>', 'Choisissez d’abord un modèle dans le catalogue, puis cliquez sur « Commander ce site ».', `<div class="btn-row" style="justify-content:center;margin-top:28px"><a href="#/sites" class="btn btn-metal">Voir nos sites</a></div>`)}`
    };
    const t = K.totals(m.id), d = K.state.draft, full = K.state.payMode === 'full';
    const fields = [['nom', 'Nom et prénom *', 'text', 'name'], ['entreprise', 'Entreprise / nom commercial *', 'text', 'organization'], ['email', 'Adresse e-mail *', 'email', 'email'], ['telephone', 'Téléphone *', 'tel', 'tel'], ['activite', 'Activité professionnelle *', 'text', ''], ['ville', 'Ville ou zone d’activité *', 'text', 'address-level2'], ['facturation', 'Adresse de facturation *', 'text', 'street-address'], ['siret', 'SIRET (si applicable)', 'text', '']];
    return {
      title: 'Finaliser ma commande', desc: 'Finalisez votre commande de site KAAN DIGITAL : récapitulatif, coordonnées et acompte de 50 %.',
      html: `
${K.pageHero('commande', '<span class="steel">Votre projet </span><span class="serif-accent">prend forme</span>', 'Vérifiez votre sélection, complétez vos coordonnées et validez votre acompte.', `<div class="checkout-steps"><span class="on">1 · Sélection</span><span class="on">2 · Informations</span><span>3 · Paiement simulé</span><span>4 · Confirmation</span></div>`)}
<section class="section tight">
  <div class="wrap checkout-grid">
    <form id="order-form" novalidate>
      <div class="card">
        <h2>1. Vos coordonnées</h2>
        <div class="form-grid">${fields.map(f => `<div class="field ${f[0] === 'facturation' ? 'full' : ''}"><label for="o-${f[0]}">${f[1]}</label><input class="input" id="o-${f[0]}" name="${f[0]}" type="${f[2]}" ${f[1].includes('*') ? 'required' : ''} ${f[3] ? `autocomplete="${f[3]}"` : ''} value="${esc(d[f[0]] || '')}"></div>`).join('')}</div>
      </div>
      <div class="card">
        <h2>2. Modalités de paiement</h2>
        <div class="radio-cards">
          <label class="radio-card"><input type="radio" name="paymode" value="deposit" ${!full ? 'checked' : ''}><span><b>Acompte de 50 % aujourd’hui : ${eur(t.deposit)}</b><small>Le solde de ${eur(t.balance)} est réglé après votre validation finale, avant la mise en ligne.</small></span></label>
          <label class="radio-card"><input type="radio" name="paymode" value="full" ${full ? 'checked' : ''}><span><b>Paiement intégral : ${eur(t.total)}</b><small>Possible sur demande, si vous préférez tout régler maintenant.</small></span></label>
        </div>
        <h3 style="font-size:17px;margin:22px 0 12px">Moyen de paiement</h3>
        <div class="radio-cards" style="grid-template-columns:1fr 1fr">
          <label class="radio-card"><input type="radio" name="provider" value="stripe" ${K.state.payProvider !== 'paypal' ? 'checked' : ''}><span><b>Carte bancaire</b><small>Via Stripe</small></span></label>
          <label class="radio-card"><input type="radio" name="provider" value="paypal" ${K.state.payProvider === 'paypal' ? 'checked' : ''}><span><b>PayPal</b><small>Compte PayPal</small></span></label>
        </div>
      </div>
      <div class="card">
        <h2>3. Validation</h2>
        <label class="check"><input type="checkbox" name="cgv" required> J’ai lu et j’accepte les ${K.link('/cgv', 'conditions générales de vente')} (document à finaliser juridiquement avant toute vente réelle). *</label>
        <div class="notice" style="margin-top:18px">${I('lock', 18)}<span><b>Mode démonstration :</b> aucune transaction bancaire, aucune facture et aucune commande réelle ne seront créées. Aucune donnée n’est transmise.</span></div>
        <p class="small" id="o-error" role="alert" style="color:var(--danger-text);margin-top:12px"></p>
        <button class="btn btn-metal btn-block" type="submit" style="margin-top:18px" id="pay-btn">Simuler le paiement de ${eur(full ? t.total : t.deposit)} ${I('lock', 16)}</button>
      </div>
    </form>
    <aside class="summary">
      <div class="card">
        <span class="eyebrow" style="margin-bottom:8px"><b>//</b> récapitulatif</span>
        <h3>${esc(m.name)}</h3><p class="tagline">${esc(m.profession)}</p>
        <div class="recap-thumb"><img src="${K.img(m, 'desktop')}" alt="Visuel maquette du site choisi"></div>
        <div class="sum-row"><span>Site personnalisé · 5 pages</span><strong>499 €</strong></div>
        <p class="small" style="margin:8px 0">Pages : ${K.pagesFor(m).map(esc).join(' · ')}</p>
        ${t.items.map(i => `<div class="sum-row"><span>${esc(i.ext.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.ext.provider ? `<br><small class="mono">${esc(K.providerLabel(m.id, i.ext))}</small>` : ''}</span><strong>+${eur(i.amount)}</strong></div>`).join('')}
        <div class="sum-row total"><span>Total</span><strong>${eur(t.total)}</strong></div>
        <div class="sum-row deposit"><span id="due-label">${full ? 'À régler aujourd’hui' : 'Acompte aujourd’hui (50 %)'}</span><strong id="due-amount">${eur(full ? t.total : t.deposit)}</strong></div>
        <div class="sum-row"><span>Solde avant mise en ligne</span><strong id="due-balance">${eur(full ? 0 : t.balance)}</strong></div>
        <p class="small">${I('clock', 14)} Délai indicatif : ${K.config.delay} après réception de vos éléments. Garantie technique : ${K.config.warranty}.</p>
        <a href="#/sites/${m.id}" class="btn btn-ghost btn-block" style="margin-top:14px">${I('left', 16)} Modifier ma sélection</a>
      </div>
    </aside>
  </div>
</section>`,
      after: () => {
        const form = K.$('#order-form');
        form.addEventListener('input', () => { K.state.draft = Object.fromEntries(new FormData(form).entries()); K.save(); });
        K.$$('input[name="paymode"]').forEach(r => r.addEventListener('change', e => {
          K.state.payMode = e.target.value; K.save();
          const f = e.target.value === 'full';
          K.$('#due-label').textContent = f ? 'À régler aujourd’hui' : 'Acompte aujourd’hui (50 %)';
          K.$('#due-amount').textContent = eur(f ? t.total : t.deposit);
          K.$('#due-balance').textContent = eur(f ? 0 : t.balance);
          K.$('#pay-btn').innerHTML = `Simuler le paiement de ${eur(f ? t.total : t.deposit)} ${I('lock', 16)}`;
        }));
        K.$$('input[name="provider"]').forEach(r => r.addEventListener('change', e => { K.state.payProvider = e.target.value; K.save(); }));
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!form.checkValidity()) { K.$('#o-error').textContent = 'Merci de compléter les champs obligatoires et d’accepter les CGV.'; form.reportValidity(); return; }
          const f = K.state.payMode === 'full';
          K.state.order = {
            number: 'KD-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
            model: m.id, pages: K.pagesFor(m), items: t.items.map(i => ({ name: i.ext.name, qty: i.qty, amount: i.amount, provider: i.ext.provider ? K.providerLabel(m.id, i.ext) : '' })),
            total: t.total, paid: f ? t.total : t.deposit, balance: f ? 0 : t.balance, mode: K.state.payMode, provider: K.state.payProvider === 'paypal' ? 'PayPal' : 'Carte bancaire (Stripe)'
          };
          K.save(); K.go('/confirmation');
        });
      }
    };
  };

  /* ======================= CONFIRMATION ======================= */
  K.pages.confirmation = () => {
    const o = K.state.order;
    if (!o) return K.pages.checkout();
    const m = K.model(o.model);
    return {
      title: 'Commande confirmée (simulation)', desc: 'Confirmation de commande KAAN DIGITAL (démonstration).',
      html: `
<section class="confirm">
  <div class="wrap-sm">
    <div class="ok-ring">${I('check', 36)}</div>
    <span class="sim-tag">Démonstration : aucun paiement, aucun e-mail</span>
    <h1 style="margin-top:18px"><span class="steel">Merci, votre commande </span><span class="serif-accent">est enregistrée</span></h1>
    <p class="muted" style="margin-top:14px">Dans le parcours réel, vous recevrez un e-mail de confirmation contenant ce récapitulatif et le lien vers votre questionnaire de personnalisation.</p>
    <div class="card">
      <div class="sum-row"><span>Numéro de commande</span><strong class="mono">${esc(o.number)}</strong></div>
      <div class="sum-row"><span>Modèle</span><strong>${esc(m.name)}</strong></div>
      <div class="sum-row"><span>Pages</span><strong style="white-space:normal;text-align:right">${o.pages.map(esc).join(' · ')}</strong></div>
      ${o.items.length ? o.items.map(i => `<div class="sum-row"><span>${esc(i.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.provider ? ` <small class="mono">(${esc(i.provider)})</small>` : ''}</span><strong>+${eur(i.amount)}</strong></div>`).join('') : '<div class="sum-row"><span>Extensions</span><strong>Aucune</strong></div>'}
      <div class="sum-row"><span>Total de la commande</span><strong>${eur(o.total)}</strong></div>
      <div class="sum-row deposit"><span>${o.mode === 'full' ? 'Paiement intégral simulé' : 'Acompte simulé (50 %)'} · ${esc(o.provider)}</span><strong>${eur(o.paid)}</strong></div>
      <div class="sum-row"><span>Solde avant mise en ligne</span><strong>${eur(o.balance)}</strong></div>
    </div>
    <div class="card" style="margin-top:20px">
      <h2 style="font-size:24px">Et maintenant ?</h2>
      <ol class="muted" style="margin:14px 0 0;padding-left:20px;display:grid;gap:8px">
        <li>Complétez votre questionnaire : une section par page.</li>
        <li>Envoyez votre logo, vos photos et vos fichiers volumineux par e-mail.</li>
        <li>Nous créons votre site en ${K.config.delay}, avec deux séries de corrections.</li>
      </ol>
      <div class="btn-row" style="margin-top:22px"><button class="btn btn-metal" data-action="questionnaire">Compléter mon questionnaire ${I('arrow', 16)}</button><a href="#/" class="btn btn-ghost">Retour à l’accueil</a></div>
    </div>
  </div>
</section>`
    };
  };

  /* ======================= DÉMO KINÉ HORIZON (5 pages) ======================= */
  K.pages.demo = (page) => {
    if (!K.state.demoAllowed) { setTimeout(() => K.leadModal('kine-horizon'), 50); return K.pages.detail('kine-horizon'); }
    const pages = K.demo.pages, cur = pages.find(p => p[0] === page) ? page : 'accueil';
    const nav = pages.map(([s, l]) => `<a href="#/demo/kine-horizon/${s}" class="${s === cur ? 'on' : ''}">${l}</a>`).join('');
    const tile = (h, p) => `<div class="kh-tile"><h3>${h}</h3><p>${p}</p></div>`;
    const content = {
      accueil: `<div class="kh-hero"><div><span class="kh-kicker">KINÉSITHÉRAPIE & MOUVEMENT</span><h1>Retrouvez le plaisir de bouger.</h1><p>Au cabinet Kiné Horizon, nous vous accompagnons avec écoute et précision dans votre rééducation et votre bien-être au quotidien.</p><a href="#/demo/kine-horizon/contact" class="kh-btn">Prendre rendez-vous</a></div><div class="kh-art" role="img" aria-label="Visuel maquette"></div></div>
        <div class="kh-tiles">${tile('Rééducation', 'Un accompagnement personnalisé pour retrouver votre mobilité.')}${tile('Sport & mouvement', 'Prévention, reprise d’activité et progression adaptée.')}${tile('Douleurs chroniques', 'Une approche attentive pour améliorer votre quotidien.')}</div>`,
      cabinet: `<span class="kh-kicker">LE CABINET</span><h1>Un lieu dédié à votre mouvement.</h1><p>Un cadre calme et lumineux pour vous accompagner à chaque étape. Notre équipe vous reçoit sur rendez-vous et construit avec vous un parcours adapté à vos besoins.</p><div class="kh-tiles" style="margin-top:36px">${tile('Écoute', 'Un premier bilan pour comprendre votre situation.')}${tile('Équipement', 'Un plateau technique moderne et accessible.')}${tile('Accès', 'Cabinet de plain-pied, stationnement à proximité.')}</div>`,
      soins: `<span class="kh-kicker">NOS SOINS</span><h1>Nos accompagnements.</h1><p>Rééducation fonctionnelle, accompagnement sportif, mobilité et suivi des douleurs : nos prestations sont présentées clairement pour vous aider à vous orienter.</p><div class="kh-tiles" style="margin-top:36px">${tile('Rééducation', 'Après une blessure ou une opération.')}${tile('Kiné du sport', 'Préparation, récupération et reprise.')}${tile('Prévention', 'Bien bouger au quotidien, au travail comme à la maison.')}</div>`,
      conseils: `<span class="kh-kicker">CONSEILS</span><h1>Conseils & prévention.</h1><p>Des repères simples pour prendre soin de votre mobilité au quotidien. Les informations publiées ici ne remplacent pas une consultation individuelle.</p><div class="kh-tiles" style="margin-top:36px">${tile('Au bureau', 'Trois étirements à faire entre deux réunions.')}${tile('En reprise sportive', 'Pourquoi la progressivité est votre meilleure alliée.')}${tile('Le sommeil', 'Bien récupérer pour mieux bouger.')}</div>`,
      contact: `<span class="kh-kicker">CONTACT</span><h1>Prenons contact.</h1><p>Pour un renseignement ou un rendez-vous, contactez le cabinet. Coordonnées fictives.</p><form class="kh-form" onsubmit="event.preventDefault()"><input placeholder="Votre nom" disabled><input placeholder="Votre e-mail" disabled><textarea rows="4" placeholder="Votre message" disabled></textarea><button class="kh-btn" type="button" disabled style="opacity:.6;border:0">Envoi désactivé dans la démonstration</button></form>`
    }[cur];
    return {
      title: `Démo Kiné Horizon — ${pages.find(p => p[0] === cur)[1]}`, desc: 'Démonstration navigable du modèle Kiné Horizon.', bare: true,
      html: `
<div class="demo-bar"><span class="sim-tag">Mode démonstration</span><span>Aucun paiement, réservation ni envoi réel. Coordonnées fictives.</span><a href="#/sites/kine-horizon" class="btn btn-metal btn-sm">${I('left', 14)} Retour à la fiche</a></div>
<div class="kh">
  <div class="kh-wrap"><nav class="kh-nav" aria-label="Navigation de la démo"><a href="#/demo/kine-horizon/accueil" class="kh-logo">Kiné Horizon</a><div class="kh-links">${nav}</div><a href="#/demo/kine-horizon/contact" class="kh-btn" style="padding:11px 20px">Rendez-vous</a></nav></div>
  ${cur === 'accueil' ? `<div class="kh-wrap">${content}</div>` : `<section class="kh-page"><div class="kh-wrap">${content}</div></section>`}
  <div class="kh-wrap kh-foot">Kiné Horizon · Cabinet de kinésithérapie (démonstration) · Mentions légales · Confidentialité</div>
</div>`
    };
  };
})();
