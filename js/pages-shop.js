/* =========================================================================
   KAAN DIGITAL — Parcours d'achat : fiche modèle, commande, confirmation,
   sites d’exemple. La commande est envoyée par e-mail ; aucun paiement en ligne.
   ========================================================================= */
(function () {
  const K = window.KAAN, esc = K.esc, I = K.icon, eur = K.euros;
  K.pages = K.pages || {};
  const avail = () => K.models.filter(m => m.available);

  /* ---------- Sélecteur de prestataire (réservation) ---------- */
  const providerSelect = (m, kind, label) => {
    const p = K.prov(m.id), list = K.providers[kind], cur = list.find(x => x.id === p[kind]) || list[0];
    if (list.length === 1) return `<p class="provider-text"><b>${esc(cur.name)}</b> · ${esc(cur.text)}</p>`;
    return `<div class="field"><label for="prov-${kind}">${label}</label>
      <select class="select" id="prov-${kind}" data-provider="${kind}">${list.map(x => `<option value="${x.id}" ${x.id === cur.id ? 'selected' : ''}>${esc(x.name)}${x.id === 'calcom' ? ' (recommandé)' : ''}</option>`).join('')}</select>
      <p class="provider-text">${esc(cur.text)}</p></div>`;
  };
  const noticeLink = e => `<a class="notice-link" href="#/notice/${e.num}">Voir la notice ${I('right', 14)}</a>`;

  /* « Intégrer dans : » : seulement les pages cochées compatibles */
  const whereSelect = (m, e) => {
    const c = K.compatPages(m, e);
    if (c.length < 2) return c.length ? `<p class="provider-text">Intégrée dans la page <b>${esc(K.pageName(m, c[0]))}</b>.</p>` : '';
    const cur = K.whereFor(m, e);
    return `<div class="field field-inline"><label for="where-${e.id}">Intégrer dans :</label><select class="select" id="where-${e.id}" data-where="${e.id}">${c.map(id => `<option value="${id}" ${id === cur ? 'selected' : ''}>${esc(K.pageName(m, id))}</option>`).join('')}</select></div>`;
  };

  /* ---------- Liste des extensions (accordéons en 3 groupes) ---------- */
  const extRow = (m, e) => {
    const f = K.fm(m), allow = K.extAllowed(m, e), rec = K.isRec(m, e), on = K.extOn(m, e);
    const shopOpt = e.quote && f.keyInHand && m.optShop;
    let sub = '';
    if (on) {
      if (e.provider === 'booking' || e.provider === 'both') sub += providerSelect(m, 'booking', 'Votre outil de réservation');
      if (e.provider === 'payment' || e.provider === 'both') sub += providerSelect(m, 'payment', 'Votre solution de paiement');
      if (e.compat && !(e.compat.length === 1)) sub += whereSelect(m, e);
      if (e.id === 'page') {
        const n = K.extraPageCount(m);
        sub += `<p class="provider-text">Cochez jusqu’à 5 pages de plus dans « Vos pages » ci-dessus : chacune est ajoutée à ${e.price} €. ${n ? `<b>${n} page${n > 1 ? 's' : ''} supplémentaire${n > 1 ? 's' : ''} : +${eur(n * e.price)}</b>` : '<b>Aucune page supplémentaire cochée pour l’instant.</b>'}</p>`;
      }
      if (e.id === 'language') {
        const inc = rec ? (m.langs || []).length : 0, n = K.langCount(m);
        sub += `<div class="field"><label for="lang-count">Nombre de langues en plus du français</label><select class="select" id="lang-count">${[1, 2, 3, 4, 5].filter(k => k >= inc).map(k => `<option value="${k}" ${k === n ? 'selected' : ''}>${k} langue${k > 1 ? 's' : ''}${inc ? (k > inc ? ` (+${(k - inc) * e.price} €)` : ' (comprises)') : ` (+${k * e.price} €)`}</option>`).join('')}</select>
          <p class="provider-text">${inc ? `Comprises dans la formule Clé en main : ${esc(m.langs.map(c => K.langNames[c] || c).join(', '))}. ` : ''}Langues en alphabet latin. Plus de 5 langues, ou une langue avec un autre alphabet (russe, arabe, chinois…) : <button type="button" class="linklike" data-quote="${m.id}">demandez un devis</button>.</p></div>`;
      }
      if (e.id === 'catalog') {
        const n = (K.state.catQty || {})[m.id] || 10;
        sub += `<div class="field"><label for="cat-qty">Nombre de produits</label><select class="select" id="cat-qty">${[10, 20, 30, 40, 50].map(k => `<option value="${k}" ${k === n ? 'selected' : ''}>${k} produits (${K.catalogPrice(k)} €)</option>`).join('')}</select></div>`;
      }
    }
    const bubble = !allow.ok && !allow.quote && !e.soon && !rec ? `<span class="ext-bubble" role="note" id="bub-${e.id}">${I('info', 14)} ${esc(allow.reason)}</span>` : '';
    let control, price;
    if (e.soon) { control = '<input type="checkbox" disabled aria-disabled="true">'; price = 'En construction'; }
    else if (e.quote) { control = `<span class="ext-quote-ico">${I('bag', 16)}</span>`; price = shopOpt ? 'En option sur devis' : 'Sur devis'; }
    else if (rec) { control = '<input type="checkbox" checked disabled aria-disabled="true">'; price = 'Comprise'; }
    else { control = `<input type="checkbox" data-ext="${e.id}" ${on ? 'checked' : ''} ${allow.ok ? '' : `disabled aria-disabled="true" aria-describedby="bub-${e.id}"`}>`; price = K.extPrice(e); }
    const tag = e.soon ? '<small class="mono ext-status warn">· En construction : pas encore commandable</small>'
      : rec ? '<small class="mono ext-status ok">· Conseillée pour ce modèle : comprise dans la formule Clé en main</small>' : '';
    return `<div class="ext-line"><label class="ext-row ${on ? 'on' : ''} ${(e.soon || (!allow.ok && !e.quote)) && !rec ? 'disabled' : ''}" ${bubble ? 'tabindex="0"' : ''}>
        ${control}
        <span><b><span class="mono ext-num">${e.num}</span> ${esc(e.name)}</b><small>${e.fiche}</small><small class="ext-where"><i>(${esc(e.where)})</i> · ${noticeLink(e)}</small>${tag}${bubble}
          ${e.quote ? `<span class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-ghost btn-sm" data-quote="${m.id}" data-quote-ext="shop">Demander un devis boutique</button></span>` : ''}</span>
        <span class="price">${price}</span>
      </label>${sub ? `<div class="ext-sub">${sub}</div>` : ''}</div>`;
  };
  const extChoices = (m) => K.extGroups.map((g, gi) => {
    const list = K.extensions.filter(e => e.group === g);
    const nOn = list.filter(e => K.extOn(m, e)).length;
    return `<details class="ext-group" ${gi === 0 || nOn ? 'open' : ''}>
      <summary><span>${g}<span class="count">${nOn ? nOn + ' sélectionnée' + (nOn > 1 ? 's' : '') : list.length + ' extensions'}</span></span><span class="chev">${I('chevron', 18)}</span></summary>
      <div class="ext-options">${list.map(e => extRow(m, e)).join('')}</div></details>`;
  }).join('');

  /* ---------- Choix de la formule ---------- */
  const formulaChoices = (m) => {
    const cur = K.fm(m);
    return `<div class="formula-grid" role="radiogroup" aria-label="Formules">${K.formulas.map(f => `
      <label class="formula-opt ${f.id === cur.id ? 'on' : ''}">
        <input type="radio" name="formula" value="${f.id}" ${f.id === cur.id ? 'checked' : ''}>
        <span class="f-num mono">Formule ${f.num}</span>
        <b>${esc(f.name)}</b>
        <span class="f-price">${f.price ? eur(f.price) : 'Sur devis'}</span>
        <small>${esc(f.short)}</small>
      </label>`).join('')}</div>
      <ul class="check-list formula-points">${cur.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  };

  /* ---------- Vos pages (cases à cocher) ---------- */
  const pagesBlock = (m) => {
    const f = K.fm(m);
    if (f.quote) return `<p class="muted">Pages, fonctions et design sont définis avec vous dans le devis.</p><button class="btn btn-metal" data-quote="${m.id}">Demander un devis sur mesure ${I('arrow', 16)}</button>`;
    if (f.keyInHand) return `<p class="muted">La formule Clé en main comprend <b>toutes les pages du site d’exemple</b> (${m.examplePages.length} pages), adaptées à votre activité :</p>
      <div class="chips">${m.examplePages.map(p => `<span class="chip">${esc(p)}</span>`).join('')}</div>
      <p class="small">Mentions légales et confidentialité en plus. Certaines pages accueillent une extension (réservation, cartes cadeaux…).</p>`;
    const checked = K.checkedPages(m), cap = K.pageCap(m), n = checked.length, extra = K.extraPageCount(m);
    const list = K.pageList(m).filter(p => f.id !== 'essentiel' || p.fixed || p.essentiel);
    const row = p => {
      const on = checked.includes(p.id), lock = p.fixed, full = !on && n >= cap;
      return `<label class="page-opt ${on ? 'on' : ''} ${lock || full ? 'locked' : ''}">
        <input type="checkbox" data-pagesel="${p.id}" ${on ? 'checked' : ''} ${lock || full ? 'disabled' : ''}>
        <span><b>${esc(p.name)}</b>${p.ex ? ` <i>(ex. : ${esc(p.ex)})</i>` : ''}${lock ? ' <small class="mono">· obligatoire</small>' : ''}${p.short ? ' <small class="mono">· page courte</small>' : ''}${p.metier ? ' <small class="mono">· page métier</small>' : ''}</span></label>`;
    };
    const status = n < f.minPages ? `<span class="warn-text">Cette formule demande au moins ${f.minPages} pages : cochez-en ${f.minPages - n} de plus.</span>`
      : extra ? `${f.maxPages} pages comprises dans la formule + ${extra} page${extra > 1 ? 's' : ''} supplémentaire${extra > 1 ? 's' : ''} (extension 06).`
      : `${n} page${n > 1 ? 's' : ''} cochée${n > 1 ? 's' : ''} sur ${f.maxPages} comprise${f.maxPages > 1 ? 's' : ''}.`;
    return `<p class="muted">${f.id === 'essentiel' ? 'Accueil et Contact + 1 page au choix.' : `De ${f.minPages} à ${f.maxPages} pages. Accueil et Contact sont obligatoires.`} Le contenu de chaque page sera précisé dans le questionnaire après la commande.</p>
      <div class="pages-check">${list.map(row).join('')}</div>
      <p class="small" id="pages-status" role="status">${status}</p>
      <p class="small">Mentions légales et confidentialité en plus. Une extension ne compte jamais dans le nombre de pages.${f.extraPages && !K.sel(m.id).page && n >= f.maxPages ? ' Besoin de plus de pages ? Ajoutez l’extension 06 « Page supplémentaire ».' : ''}</p>`;
  };

  /* ---------- Extensions conseillées (formule Clé en main) ---------- */
  const recBlock = (m) => {
    const f = K.fm(m), list = (m.rec || []).map(K.ext);
    return `<div class="card rec-card" id="cle-en-main">
      <span class="eyebrow" style="margin-bottom:8px"><b>//</b> formule 4 · clé en main · ${eur(K.formula('cle-en-main').price)}</span>
      <h2><span class="steel">Le site d’exemple, </span><span class="serif-accent">prêt à l’emploi</span></h2>
      <p class="muted">Toutes les pages du site d’exemple, adaptées à votre activité, avec les extensions conseillées pour ce modèle :</p>
      <ul class="rec-list">${list.map(e => `<li><span class="ext-ico">${I(e.icon, 16)}</span><span><b>${e.num} · ${esc(e.name)}</b>${e.id === 'language' ? ` <small>(${esc(m.langs.map(c => K.langNames[c] || c).join(', '))})</small>` : ''}${e.soon ? ' <small class="mono ext-status warn">· en construction : ajoutée dès qu’elle est disponible</small>' : ''}</span></li>`).join('')}
        ${m.optShop ? `<li class="opt"><span class="ext-ico">${I('bag', 16)}</span><span><b>05 · Boutique e-commerce complète</b> <small class="mono">· en option, sur devis (non comprise)</small></span></li>` : ''}</ul>
      ${f.keyInHand ? `<p class="small">${I('check', 14)} Formule sélectionnée.</p>` : `<button class="btn btn-jade" data-pick-formula="cle-en-main">Choisir la formule Clé en main ${I('arrow', 16)}</button>`}
    </div>`;
  };

  /* ---------- Récapitulatif (colonne fixe à droite) ---------- */
  const lineFor = (m, i) => `<div class="sum-row"><span>${esc(i.ext.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.ext.provider ? `<br><small class="mono">${esc(K.providerLabel(m.id, i.ext))}</small>` : ''}${i.included ? `<br><small class="mono">${i.ext.id === 'language' ? i.incQty + ' comprise' + (i.incQty > 1 ? 's' : '') : 'comprise'} (Clé en main)</small>` : ''}${i.free ? '<br><small class="mono">comprise (formule Complet)</small>' : ''}</span><strong>${i.amount ? '+' + eur(i.amount) : 'comprise'}</strong></div>`;
  K.orderBlocker = (m) => {
    const f = K.fm(m);
    if (f.quote || f.keyInHand) return '';
    const n = K.checkedPages(m).length;
    return n < f.minPages ? `Cochez au moins ${f.minPages} pages pour la formule ${f.name}.` : '';
  };
  const summary = (m) => {
    const t = K.totals(m.id), f = t.formula, block = K.orderBlocker(m);
    const pages = K.pagesFor(m);
    return `<div class="card">
      <span class="eyebrow" style="margin-bottom:8px"><b>//</b> votre sélection</span>
      <h3>${esc(m.name)}</h3><p class="tagline">Modèle ${esc(m.category.toLowerCase())}</p>
      <button class="live-row" data-demo="${m.id}"><span>${I('play', 16)} &nbsp;Voir le site d’exemple</span>${I('arrow', 16)}</button>
      <div class="sum-row"><span>Formule ${esc(f.name)}${f.quote ? '' : `<br><small class="mono">${pages.length} page${pages.length > 1 ? 's' : ''} · ${f.corrections} série${f.corrections > 1 ? 's' : ''} de corrections</small>`}</span><strong>${f.price ? eur(f.price) : 'Sur devis'}</strong></div>
      ${t.items.map(i => lineFor(m, i)).join('')}
      ${t.quote ? `<p class="small">Formule sur mesure : décrivez votre projet, nous vous répondons avec un devis.</p>
        <button class="btn btn-metal btn-block" data-quote="${m.id}">Demander un devis ${I('arrow', 16)}</button>` : `
      <div class="sum-row total"><span>Total</span><strong id="sum-total">${eur(t.total)}</strong></div>
      <div class="sum-row deposit"><span>Acompte à la commande (50 %)</span><strong>${eur(t.deposit)}</strong></div>
      <p class="small">Solde avant mise en ligne : ${eur(t.balance)}. Domaine, hébergement et services tiers en supplément.</p>
      ${block ? `<p class="small warn-text" role="alert">${esc(block)}</p>` : ''}
      <button class="btn btn-metal btn-block" data-order="${m.id}" ${block ? 'disabled' : ''}>Commander ce site ${I('arrow', 16)}</button>
      <button class="btn btn-ghost btn-block" data-quote="${m.id}">Demander un devis personnalisé</button>`}
      <p class="small center">${I('clock', 14)} En ligne en ${K.config.delay}, après réception de vos éléments · Garantie technique : ${K.config.warranty}</p>
    </div>`;
  };

  /* ======================= FICHE MODÈLE ======================= */
  K.pages.detail = (id) => {
    const m = K.model(id);
    if (!m || !m.available) return K.pages.notFound();
    K.state.activeModel = m.id; K.save();
    const list = avail(), i = list.findIndex(x => x.id === m.id);
    const prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    const related = list.filter(x => x.id !== m.id).sort((a, b) => Number(b.category === m.category) - Number(a.category === m.category) || a.rank - b.rank).slice(0, 3);
    const t = K.totals(m.id);
    const ex = m.example;
    return {
      title: `Modèle ${m.name} — site internet ${m.category.toLowerCase()}`,
      desc: `Modèle de site internet « ${m.name} » (${m.category.toLowerCase()}) : ${m.description} Formules de 349 € à 899 €, SEO/GEO et mise en ligne incluses.`,
      jsonld: { '@context': 'https://schema.org', '@type': 'Service', name: `Site internet, modèle ${m.name}`, serviceType: `Création de site internet (${m.category})`, provider: { '@type': 'Organization', name: 'KAAN DIGITAL' }, offers: { '@type': 'AggregateOffer', lowPrice: '349', highPrice: '899', priceCurrency: 'EUR' }, description: m.description },
      mobileBar: true,
      html: `
<section class="detail-head">
  <div class="wrap">
    <nav class="crumbs" aria-label="Fil d’Ariane">${K.link('/', 'Accueil')}<span>/</span>${K.link('/sites', 'Nos sites')}<span>/</span><span aria-current="page">${esc(m.name)}</span></nav>
    <h1><span class="steel">${esc(m.name)}</span></h1>
    <p class="sub">Modèle ${esc(m.category.toLowerCase())} · exemple : ${esc(ex.name)}, ${esc(ex.job.toLowerCase())} à ${esc(ex.city)}</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="detail-preview reveal"><img src="${K.img(m, 'desktop')}" alt="Capture de l’accueil du site d’exemple ${esc(ex.name)}, modèle ${esc(m.name)}"></div>
    <div class="detail-grid">
      <div class="detail-main">
        <div class="card">
          <h2><span class="steel">Un design pensé pour </span><span class="serif-accent">votre activité</span></h2>
          <p class="lead">${esc(m.description)}</p>
          <p class="muted" style="margin-top:14px">Le site d’exemple présente <b>${esc(ex.name)}</b>, ${esc(ex.job.toLowerCase())} à ${esc(ex.city)} (entreprise fictive). Visitez-le comme un vrai site : toutes ses pages et ses extensions sont à essayer.</p>
          <div class="btn-row" style="margin-top:16px"><button class="btn btn-glass" data-demo="${m.id}">${I('play', 16)} Voir le site d’exemple</button></div>
          <h3 style="font-size:19px;margin-top:26px">Ce modèle convient par exemple à…</h3>
          <div class="chips">${m.fits.map(x => `<span class="chip chip-jade">${esc(x)}</span>`).join('')}</div>
          <p class="small">Le design s’adapte aussi à d’autres métiers, en conservant son identité graphique.</p>
        </div>

        <div class="card" id="formules">
          <h2>Choisissez votre formule</h2>
          <div id="formula-choices">${formulaChoices(m)}</div>
        </div>

        <div class="card" id="pages">
          <h2>Vos pages</h2>
          <div id="pages-block">${pagesBlock(m)}</div>
        </div>

        <div id="rec-block">${recBlock(m)}</div>

        <div class="card">
          <h2>Un site prêt pour tous les écrans</h2>
          <div class="devices" aria-label="Aperçu ordinateur, tablette et smartphone">
            <div class="dev-laptop"><div class="screen"><img src="${K.img(m, 'desktop')}" alt="Aperçu ordinateur"></div><div class="base"></div></div>
            <div class="dev-tablet"><img src="${K.img(m)}" alt="Aperçu tablette"></div>
            <div class="dev-phone"><img src="${K.img(m, 'mobile')}" alt="Aperçu smartphone"></div>
          </div>
          <p class="small center">Captures du site d’exemple.</p>
        </div>

        <div class="card" id="extensions">
          <h2>Ajoutez des extensions</h2>
          <p class="muted">Cochez les extensions utiles : le total se met à jour automatiquement. ${K.link('/notice', 'Notice explicative des extensions')}.</p>
          <div id="ext-choices">${extChoices(m)}</div>
        </div>

        <div class="card">
          <h2>Inclus dans toutes les formules</h2>
          <div class="included-grid">${K.included.map(x => `<div>${x}</div>`).join('')}</div>
          <div class="notice jade" style="margin-top:22px">${I('search', 18)}<span>SEO et GEO à la création : mots-clés métier et ville, balises, structure, données structurées, performances, contenus clairs pour les moteurs à base d’IA. Aucun classement ni aucune citation ne sont garantis.</span></div>
        </div>
      </div>
      <aside class="summary" id="summary" aria-label="Récapitulatif de votre sélection">${summary(m)}</aside>
    </div>

    <nav class="detail-nav" aria-label="Parcourir le catalogue">
      <a href="#/sites/${prev.id}" class="btn btn-ghost">${I('left', 16)} Modèle précédent</a>
      <a href="#/sites/${next.id}" class="btn btn-ghost">Modèle suivant ${I('right', 16)}</a>
    </nav>
    <div class="related-head"><h2><span class="steel">Vous pourriez </span><span class="serif-accent">aussi aimer</span></h2><a href="#/sites">Afficher tout +</a></div>
    <div class="model-grid related-grid">${related.map(K.modelCard).join('')}</div>
  </div>
</section>
<div class="mobile-bar" role="region" aria-label="Commande"><div><strong id="mb-total">${t.quote ? 'Sur devis' : eur(t.total)}</strong><div class="small" id="mb-sub">${t.quote ? 'Formule sur mesure' : 'Acompte ' + eur(t.deposit)}</div></div><button class="btn btn-metal" id="mb-btn" ${t.quote ? `data-quote="${m.id}"` : `data-order="${m.id}"`}>${t.quote ? 'Demander un devis' : 'Commander ce site'}</button></div>`,
      after: () => bindDetail(m)
    };
  };

  /* Rafraîchit formule, pages, extensions et récapitulatif */
  const refresh = (m) => {
    const open = K.$$('#ext-choices .ext-group').map(d => d.open);
    K.$('#formula-choices').innerHTML = formulaChoices(m);
    K.$('#pages-block').innerHTML = pagesBlock(m);
    K.$('#rec-block').innerHTML = recBlock(m);
    K.$('#ext-choices').innerHTML = extChoices(m);
    K.$$('#ext-choices .ext-group').forEach((d, i) => { if (open[i]) d.open = true; });
    K.$('#summary').innerHTML = summary(m);
    const t = K.totals(m.id), btn = K.$('#mb-btn');
    K.$('#mb-total').textContent = t.quote ? 'Sur devis' : eur(t.total);
    K.$('#mb-sub').textContent = t.quote ? 'Formule sur mesure' : 'Acompte ' + eur(t.deposit);
    btn.textContent = t.quote ? 'Demander un devis' : 'Commander ce site';
    btn.removeAttribute('data-quote'); btn.removeAttribute('data-order');
    btn.setAttribute(t.quote ? 'data-quote' : 'data-order', m.id);
    btn.disabled = !t.quote && !!K.orderBlocker(m);
  };

  const setFormula = (m, id) => {
    K.state.formula = K.state.formula || {};
    const old = K.fm(m); K.state.formula[m.id] = id;
    const f = K.fm(m);
    /* Ajuste les pages cochées à la nouvelle formule */
    if (old.id !== f.id && f.maxPages) { K.state.pagesSel = K.state.pagesSel || {}; delete K.state.pagesSel[m.id]; }
    K.save(); refresh(m);
  };

  const bindDetail = (m) => {
    const root = K.$('.detail-grid');
    root.addEventListener('change', e => {
      const t = e.target, s = K.sel(m.id);
      if (t.name === 'formula') return setFormula(m, t.value);
      if (t.dataset.pagesel) {
        const cur = K.checkedPages(m).filter(x => x !== t.dataset.pagesel);
        if (t.checked) cur.push(t.dataset.pagesel);
        K.state.pagesSel = K.state.pagesSel || {}; K.state.pagesSel[m.id] = cur;
        /* Une extension dont la page compatible n'est plus cochée est retirée */
        K.extensions.forEach(x => { if (s[x.id] && !K.extAllowed(m, x).ok) s[x.id] = false; });
      } else if (t.dataset.ext) {
        const id = t.dataset.ext;
        s[id] = t.checked;
        if (id === 'bookingpay' && s[id]) { s.booking = false; s.payment = false; }
        if ((id === 'booking' || id === 'payment') && s[id]) s.bookingpay = false;
        if (id === 'language' && !s[id]) K.state.languages[m.id] = 0;
        if (id === 'page' && !s[id]) { /* retire les pages au-delà de la formule */
          const f = K.fm(m), p = K.checkedPages(m);
          if (f.maxPages && p.length > f.maxPages) { K.state.pagesSel[m.id] = p.filter(x => x === 'accueil' || x === 'contact').concat(p.filter(x => x !== 'accueil' && x !== 'contact').slice(0, f.maxPages - 2)); }
        }
      } else if (t.dataset.provider) K.prov(m.id)[t.dataset.provider] = t.value;
      else if (t.dataset.where) { K.state.where = K.state.where || {}; (K.state.where[m.id] = K.state.where[m.id] || {})[t.dataset.where] = t.value; }
      else if (t.id === 'lang-count') K.state.languages[m.id] = Number(t.value);
      else if (t.id === 'cat-qty') { K.state.catQty = K.state.catQty || {}; K.state.catQty[m.id] = Number(t.value); }
      else return;
      K.save(); refresh(m);
    });
    K.$('.detail-main').addEventListener('click', e => {
      const b = e.target.closest('[data-pick-formula]');
      if (b) { setFormula(m, b.dataset.pickFormula); K.$('#formules').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  };

  /* ---------- Modales : démonstration, devis ---------- */
  K.leadModal = (id) => {
    const m = K.model(id);
    if (K.state.demoAllowed) return K.openDemo(id);
    K.openModal(`
      <h2>Visiter le site d’exemple</h2>
      <p class="lead">Modèle <b>${esc(m.name)}</b>. Quelques questions rapides avant d’ouvrir le site d’exemple : ensuite, tous les sites d’exemple vous sont ouverts, sans limite de temps.</p>
      <form id="lead-form" novalidate data-model="${m.id}">${K.honeypot}<input type="hidden" name="modele" value="${esc(m.name)}">
        <div class="form-grid">
          <div class="field"><label for="ld-nom">Nom et prénom *</label><input class="input" id="ld-nom" name="nom" required autocomplete="name"></div>
          <div class="field"><label for="ld-email">E-mail *</label><input class="input" id="ld-email" type="email" name="email" required autocomplete="email"></div>
          <div class="field"><label for="ld-ent">Entreprise ou secteur d’activité *</label><input class="input" id="ld-ent" name="entreprise" required></div>
          <div class="field"><label for="ld-site">Avez-vous déjà un site ? *</label><select class="select" id="ld-site" name="site" required><option value="">Choisir…</option><option>Non</option><option>Oui</option></select></div>
          <div class="field"><label for="ld-obj">Votre objectif principal *</label><select class="select" id="ld-obj" name="objectif" required><option value="">Choisir…</option><option>Gagner en visibilité</option><option>Attirer de nouveaux clients</option><option>Présenter mon activité</option><option>Vendre ou prendre des réservations</option><option>Moderniser mon image</option></select></div>
          <div class="field"><label for="ld-del">Échéance de création *</label><select class="select" id="ld-del" name="echeance" required><option value="">Choisir…</option><option>Dès que possible</option><option>Dans 1 à 3 mois</option><option>Plus tard</option><option>Je me renseigne</option></select></div>
          <label class="check full"><input type="checkbox" name="marketing"><span>J’accepte de recevoir des informations commerciales de KAAN DIGITAL (facultatif).</span></label>
        </div>
        <p class="small" id="ld-error" role="alert" style="color:var(--danger-text);margin-top:10px"></p>
        <div class="btn-row" style="margin-top:16px"><button class="btn btn-metal" type="submit">Ouvrir le site d’exemple ${I('arrow', 16)}</button>${K.simTag('Simulation : rien n’est enregistré')}</div>
      </form>`, 'Accès à la démonstration');
    K.$('#lead-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!e.target.checkValidity()) { K.$('#ld-error').textContent = 'Merci de répondre aux six questions obligatoires.'; e.target.reportValidity(); return; }
      K.sendForm(e.target, 'Accès démonstration — ' + ((K.model(id) || {}).name || id)).catch(() => {});
      K.state.demoAllowed = true; K.save(); K.closeModal(); K.openDemo(id);
    });
  };
  K.openDemo = (id) => {
    const m = K.model(id); if (!m) return;
    K.count && K.count('demo-' + m.code, 'Démo ouverte : ' + m.name);
    const w = window.open(K.exampleUrl(m), '_blank', 'noopener');
    if (!w) K.info('Site d’exemple', `Votre navigateur a bloqué l’ouverture d’un nouvel onglet.`, `<div class="btn-row"><a href="${K.exampleUrl(m)}" target="_blank" rel="noopener" class="btn btn-metal" data-close>Ouvrir le site d’exemple ${K.icon('arrow', 16)}</a></div>`);
  };

  K.quoteModal = (id) => {
    const m = K.model(id);
    K.openModal(`
      <h2>Demander un devis personnalisé</h2>
      <p class="lead">Modèle : <b>${esc(m.name)}</b> (formule ${esc(K.fm(m).name)}). Décrivez votre besoin : nous l’étudions puis nous vous répondons personnellement. ${esc(K.config.responseTime)}</p>
      <form id="quote-form" novalidate>${K.honeypot}<input type="hidden" name="modele" value="${esc(m.name)}"><input type="hidden" name="formule" value="${esc(K.fm(m).name)}">
        <div class="form-grid">
          <div class="field"><label for="qt-nom">Nom et prénom *</label><input class="input" id="qt-nom" name="nom" required autocomplete="name"></div>
          <div class="field"><label for="qt-email">E-mail *</label><input class="input" id="qt-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field full"><label for="qt-act">Votre activité *</label><input class="input" id="qt-act" name="activite" required></div>
          <div class="field full"><label for="qt-msg">Votre demande *</label><textarea class="textarea" id="qt-msg" name="demande" required placeholder="Fonctionnalités souhaitées, boutique en ligne, nombre de pages, langues, délais…"></textarea></div>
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

  /* ======================= COMMANDE ======================= */
  K.pages.checkout = () => {
    const m = K.model(K.state.activeModel);
    if (!m || !m.available || K.totals(m.id).quote || K.orderBlocker(m)) return {
      title: 'Commande', desc: 'Finaliser votre commande KAAN DIGITAL.',
      html: `${K.pageHero('commande', '<span class="steel">Aucun modèle </span><span class="serif-accent">sélectionné</span>', 'Choisissez d’abord un modèle dans le catalogue, puis cliquez sur « Commander ce site ».', `<div class="btn-row" style="justify-content:center;margin-top:28px"><a href="#/sites" class="btn btn-metal">Voir nos sites</a></div>`)}`
    };
    const t = K.totals(m.id), d = K.state.draft, full = K.state.payMode === 'full';
    const fields = [['nom', 'Nom et prénom *', 'text', 'name'], ['entreprise', 'Entreprise / nom commercial *', 'text', 'organization'], ['email', 'Adresse e-mail *', 'email', 'email'], ['telephone', 'Téléphone *', 'tel', 'tel'], ['activite', 'Activité professionnelle *', 'text', ''], ['ville', 'Ville ou zone d’activité *', 'text', 'address-level2'], ['facturation', 'Adresse de facturation *', 'text', 'street-address'], ['siret', 'SIRET (si applicable)', 'text', '']];
    return {
      title: 'Finaliser ma commande', desc: 'Finalisez votre commande de site KAAN DIGITAL : récapitulatif, coordonnées et envoi, sans paiement immédiat.',
      html: `
${K.pageHero('commande', '<span class="steel">Votre projet </span><span class="serif-accent">prend forme</span>', 'Vérifiez votre sélection, complétez vos coordonnées et envoyez votre commande. Vous ne payez rien maintenant.', `<div class="checkout-steps"><span class="on">1 · Sélection</span><span class="on">2 · Informations</span><span>3 · Envoi</span><span>4 · Confirmation</span></div>`)}
<section class="section tight">
  <div class="wrap checkout-grid">
    <form id="order-form" novalidate>${K.honeypot}
      <div class="card">
        <h2>1. Vos coordonnées</h2>
        <div class="form-grid">${fields.map(f => `<div class="field ${f[0] === 'facturation' ? 'full' : ''}"><label for="o-${f[0]}">${f[1]}</label><input class="input" id="o-${f[0]}" name="${f[0]}" type="${f[2]}" ${f[1].includes('*') ? 'required' : ''} ${f[3] ? `autocomplete="${f[3]}"` : ''} value="${esc(d[f[0]] || '')}"></div>`).join('')}</div>
      </div>
      <div class="card">
        <h2>2. Règlement souhaité</h2><p class="muted" style="margin:0 0 16px">Aucun paiement sur cette page : nous vous envoyons les informations de règlement par e-mail.</p>
        <div class="radio-cards">
          <label class="radio-card"><input type="radio" name="paymode" value="deposit" ${!full ? 'checked' : ''}><span><b>Acompte de 50 % : ${eur(t.deposit)}</b><small>Le solde de ${eur(t.balance)} est réglé après votre validation finale, avant la mise en ligne.</small></span></label>
          <label class="radio-card"><input type="radio" name="paymode" value="full" ${full ? 'checked' : ''}><span><b>Paiement intégral : ${eur(t.total)}</b><small>Si vous préférez tout régler en une fois.</small></span></label>
        </div>
        <h3 style="font-size:17px;margin:22px 0 12px">Moyen de paiement</h3>
        <div class="radio-cards" style="grid-template-columns:1fr 1fr">
          <label class="radio-card"><input type="radio" name="provider" value="virement" ${K.state.payProvider !== 'autre' ? 'checked' : ''}><span><b>Virement bancaire</b><small>Coordonnées envoyées par e-mail</small></span></label>
          <label class="radio-card"><input type="radio" name="provider" value="autre" ${K.state.payProvider === 'autre' ? 'checked' : ''}><span><b>Autre moyen</b><small>À convenir ensemble</small></span></label>
        </div>
      </div>
      <div class="card">
        <h2>3. Envoi de la commande</h2>
        <div class="field" style="margin-bottom:18px"><label for="o-message">Une précision ? (facultatif)</label><textarea class="textarea" id="o-message" name="message" rows="4" placeholder="Délai souhaité, question, contexte…">${esc(d.message || '')}</textarea></div>
        <label class="check"><input type="checkbox" name="accord" required><span>J’accepte que mes informations soient utilisées pour traiter ma commande (voir la ${K.link('/confidentialite', 'politique de confidentialité')}). *</span></label>
        <div class="notice jade" style="margin-top:18px">${I('lock', 18)}<span><b>Vous ne payez rien maintenant.</b> Nous vérifions votre commande, puis nous vous écrivons avec les ${K.link('/cgv', 'conditions générales de vente')} et les informations de règlement. Elle devient ferme seulement après votre accord et la réception de l’acompte.</span></div>
        <p class="small" id="o-error" role="alert" style="color:var(--danger-text);margin-top:12px"></p>
        <button class="btn btn-metal btn-block" type="submit" style="margin-top:18px" id="pay-btn">Envoyer ma commande ${I('send', 16)}</button>
      </div>
    </form>
    <aside class="summary">
      <div class="card">
        <span class="eyebrow" style="margin-bottom:8px"><b>//</b> récapitulatif</span>
        <h3>${esc(m.name)}</h3><p class="tagline">Modèle ${esc(m.category.toLowerCase())}</p>
        <div class="recap-thumb"><img src="${K.img(m, 'desktop')}" alt="Capture du site d’exemple du modèle choisi"></div>
        <div class="sum-row"><span>Formule ${esc(t.formula.name)}</span><strong>${eur(t.formula.price)}</strong></div>
        <p class="small" style="margin:8px 0">Pages : ${K.pagesFor(m).map(esc).join(' · ')}</p>
        ${t.items.map(i => `<div class="sum-row"><span>${esc(i.ext.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.ext.provider ? `<br><small class="mono">${esc(K.providerLabel(m.id, i.ext))}</small>` : ''}</span><strong>${i.amount ? '+' + eur(i.amount) : 'comprise'}</strong></div>`).join('')}
        <div class="sum-row total"><span>Total</span><strong>${eur(t.total)}</strong></div>
        <div class="sum-row deposit"><span id="due-label">${full ? 'Paiement intégral' : 'Acompte (50 %)'}</span><strong id="due-amount">${eur(full ? t.total : t.deposit)}</strong></div>
        <div class="sum-row"><span>Solde avant mise en ligne</span><strong id="due-balance">${eur(full ? 0 : t.balance)}</strong></div>
        <p class="small">${I('clock', 14)} En ligne en ${K.config.delay}, après réception de vos éléments. Garantie technique : ${K.config.warranty}.</p>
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
          K.$('#due-label').textContent = f ? 'Paiement intégral' : 'Acompte (50 %)';
          K.$('#due-amount').textContent = eur(f ? t.total : t.deposit);
          K.$('#due-balance').textContent = eur(f ? 0 : t.balance);
        }));
        K.$$('input[name="provider"]').forEach(r => r.addEventListener('change', e => { K.state.payProvider = e.target.value; K.save(); }));
        form.addEventListener('submit', async e => {
          e.preventDefault();
          if (!form.checkValidity()) { K.$('#o-error').textContent = 'Merci de compléter les champs obligatoires et de cocher la case.'; form.reportValidity(); return; }
          const f = K.state.payMode === 'full';
          K.$('#o-error').textContent = '';
          const order = {
            number: 'KD-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
            model: m.id, formula: t.formula.name, formulaPrice: t.formula.price, pages: K.pagesFor(m), items: t.items.map(i => ({ name: i.ext.name, qty: i.qty, amount: i.amount, provider: i.ext.provider ? K.providerLabel(m.id, i.ext) : '', where: i.ext.compat ? K.pageName(m, K.whereFor(m, i.ext) || '') : '' })),
            total: t.total, paid: f ? t.total : t.deposit, balance: f ? 0 : t.balance, mode: K.state.payMode, provider: K.state.payProvider === 'autre' ? 'Autre moyen, à convenir' : 'Virement bancaire'
          };
          /* Envoi de la commande par e-mail ; la page de confirmation ne s'affiche que si l'envoi a réussi */
          const c = K.formData(form), btn = K.$('#pay-btn');
          const mail = {
            commande: order.number, nom: c.nom, email: c.email, telephone: c.telephone, entreprise: c.entreprise, activite: c.activite, ville: c.ville,
            adresse_facturation: c.facturation, siret: c.siret || 'non indiqué',
            modele: `${m.name} (${m.code})`, formule: `${order.formula} : ${eur(order.formulaPrice)}`, pages: order.pages.join(', '),
            extensions: order.items.map(i => `${i.name}${i.qty > 1 ? ' x ' + i.qty : ''}${i.provider ? ' [' + i.provider + ']' : ''}${i.where ? ' (page ' + i.where + ')' : ''} : ${i.amount ? eur(i.amount) : 'comprise'}`).join('\n') || 'aucune',
            total: eur(order.total), a_regler_en_premier: `${eur(order.paid)} (${f ? 'paiement intégral' : 'acompte de 50 %'})`, solde: eur(order.balance), reglement_souhaite: order.provider, message: c.message || 'aucun'
          };
          btn.disabled = true; btn.textContent = 'Envoi en cours…';
          const r = form.botcheck && form.botcheck.checked ? { ok: true, mode: 'spam' } : await K.sendData(mail, `Nouvelle commande ${order.number} : ${m.name}, ${order.formula}`);
          btn.disabled = false; btn.innerHTML = `Envoyer ma commande ${I('send', 16)}`;
          if (!r.ok) return K.sendFailed(r.data);
          order.sim = r.mode === 'sim'; order.recap = Object.entries(mail).map(([k, v]) => `${k.replace(/_/g, ' ')} : ${v}`).join('\n');
          K.state.order = order; K.state.draft = {}; K.count && K.count('commande-envoyee', m.name);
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
      title: 'Commande envoyée', desc: 'Votre commande KAAN DIGITAL est envoyée.',
      html: `
<section class="confirm">
  <div class="wrap-sm">
    <div class="ok-ring">${I('check', 36)}</div>
    ${o.sim ? '<span class="sim-tag">Simulation : aucun e-mail envoyé</span>' : ''}
    <h1 style="margin-top:18px"><span class="steel">Merci, votre commande </span><span class="serif-accent">est bien envoyée</span></h1>
    <p class="muted" style="margin-top:14px">Nous la vérifions et nous vous répondons personnellement par e-mail, généralement sous 24 à 48 h ouvrées. Aucun paiement n’a été effectué.</p>
    <div class="card">
      <div class="sum-row"><span>Numéro de commande</span><strong class="mono">${esc(o.number)}</strong></div>
      <div class="sum-row"><span>Modèle</span><strong>${esc(m.name)}</strong></div>
      <div class="sum-row"><span>Formule ${esc(o.formula || '')}</span><strong>${o.formulaPrice ? eur(o.formulaPrice) : ''}</strong></div>
      <div class="sum-row"><span>Pages</span><strong style="white-space:normal;text-align:right">${o.pages.map(esc).join(' · ')}</strong></div>
      ${o.items.length ? o.items.map(i => `<div class="sum-row"><span>${esc(i.name)}${i.qty > 1 ? ' × ' + i.qty : ''}${i.provider ? ` <small class="mono">(${esc(i.provider)})</small>` : ''}${i.where ? ` <small class="mono">· ${esc(i.where)}</small>` : ''}</span><strong>${i.amount ? '+' + eur(i.amount) : 'comprise'}</strong></div>`).join('') : '<div class="sum-row"><span>Extensions</span><strong>Aucune</strong></div>'}
      <div class="sum-row"><span>Total de la commande</span><strong>${eur(o.total)}</strong></div>
      <div class="sum-row deposit"><span>${o.mode === 'full' ? 'Paiement intégral, à régler' : 'Acompte (50 %), à régler'} · ${esc(o.provider)}</span><strong>${eur(o.paid)}</strong></div>
      <div class="sum-row"><span>Solde avant mise en ligne</span><strong>${eur(o.balance)}</strong></div>
    </div>
    <div class="card" style="margin-top:20px">
      <h2 style="font-size:24px">Et maintenant ?</h2>
      <ol class="muted" style="margin:14px 0 0;padding-left:20px;display:grid;gap:8px">
        <li>Vous recevez notre e-mail avec les conditions générales de vente et les informations de règlement. Votre commande devient ferme après votre accord et la réception de l’acompte.</li>
        <li>Vous remplissez un questionnaire simple, que nous vous envoyons.</li>
        <li>Ouvrez à votre nom les comptes des services de vos extensions (Cal.com, Stripe…) : nous vous guidons.</li>
        <li>Envoyez votre logo, vos photos et vos fichiers volumineux par e-mail.</li>
        <li>Nous créons votre site : en ligne en ${K.config.delay}, après réception de tous vos éléments.</li>
      </ol>
      <div class="btn-row" style="margin-top:22px"><button class="btn btn-metal" id="copy-recap">Copier mon récapitulatif</button><a href="#/" class="btn btn-ghost">Retour à l’accueil</a></div>
    </div>
  </div>
</section>`,
      after: () => K.$('#copy-recap').addEventListener('click', e => {
        const b = e.currentTarget, fini = () => { b.textContent = 'Copié ✓'; };
        const secours = () => { const x = document.createElement('textarea'); x.value = o.recap; document.body.append(x); x.select(); document.execCommand('copy'); x.remove(); fini(); };
        navigator.clipboard ? navigator.clipboard.writeText(o.recap).then(fini, secours) : secours();
      })
    };
  };

})();
