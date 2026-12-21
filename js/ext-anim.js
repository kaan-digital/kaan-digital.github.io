/* =========================================================================
   KAAN DIGITAL v2 — Mini-animations des extensions (100 % code, sans vidéo)
   Chaque extension a sa petite scène qui tourne en boucle (6 s).
   Styles : css/ext-anim.css
   ========================================================================= */
(function () {
  const K = window.KAAN, I = (n, s) => K.icon(n, s);
  const win = (inner, label) => `<div class="anim" role="img" aria-label="${label}"><div class="anim-bar"><i></i><i></i><i></i></div><div class="anim-stage">${inner}</div></div>`;
  const ok = (txt, cls = '') => `<span class="a-toast ${cls}">${I('check', 14)} ${txt}</span>`;

  const SCENES = {
    booking: () => win(`<div class="a-cal">${Array.from({ length: 12 }, (_, i) => `<span class="${i === 6 ? 'pick' : ''}">${i + 8}</span>`).join('')}</div><span class="a-cursor c-book"></span>${ok('Rendez-vous confirmé')}`, 'Animation : un créneau est choisi dans un calendrier puis le rendez-vous est confirmé'),
    payment: () => win(`<div class="a-card-pay"><span class="chipcard"></span><span class="num">•••• 4242</span></div><span class="a-btn pay">Payer 49 €</span>${ok('Paiement accepté')}`, 'Animation : une carte bancaire glisse, le paiement est validé'),
    bookingpay: () => win(`<div class="a-slots"><span>09:00</span><span class="pick">14:00</span><span>16:30</span></div><span class="a-btn pay">Acompte 20 €</span>${ok('Réservé et payé')}`, 'Animation : un créneau est choisi puis un acompte est payé'),
    gift: () => win(`<div class="a-gift"><div class="face front">${I('gift', 22)}<b>Carte cadeau</b><small>50 €</small></div><div class="face back"><small>Votre code</small><b class="mono">KAAN-7F4X</b></div></div>`, 'Animation : une carte cadeau se retourne et révèle son code'),
    shop: () => win(`<div class="a-prods"><span></span><span class="hit"></span><span></span></div><span class="a-cart">${I('bag', 18)}<em class="b1">1</em><em class="b2">2</em></span>`, 'Animation : des produits sont ajoutés au panier'),
    page: () => win(`<div class="a-menu"><span>Accueil</span><span>Services</span><span>Contact</span><span class="new">+ Nouvelle page</span></div><div class="a-lines"><i></i><i></i><i></i></div>`, 'Animation : une nouvelle page apparaît dans le menu du site'),
    language: () => win(`<div class="a-lang"><span class="tag mono"><b>FR</b><b>EN</b><b>ES</b></span><span class="words"><b>Bonjour</b><b>Hello</b><b>Hola</b></span></div>`, 'Animation : le texte passe du français à l’anglais puis à l’espagnol'),
    gallery: () => win(`<div class="a-tabs"><span class="t1">Tous</span><span class="t2">Cuisines</span><span class="t3">Bains</span></div><div class="a-grid"><i class="k"></i><i class="b"></i><i class="k"></i><i class="b"></i><i class="k"></i><i class="b"></i></div>`, 'Animation : une galerie de photos se filtre par catégorie'),
    blog: () => win(`<div class="a-posts"><span><i></i><b></b></span><span><i></i><b></b></span><span><i></i><b></b></span></div>`, 'Animation : des articles de blog apparaissent l’un après l’autre'),
    newsletter: () => win(`<div class="a-news"><span class="field"><span class="type mono">vous@email.fr</span></span><span class="a-btn sub">S’inscrire</span></div>${ok('Inscription confirmée')}`, 'Animation : une adresse e-mail est saisie et l’inscription est confirmée'),
    social: () => win(`<div class="a-insta"><span class="h mono">${I('instagram', 15)} @votre.compte</span><div class="g">${Array.from({ length: 6 }, (_, i) => `<i style="--d:${i * .35}s"></i>`).join('')}</div></div>`, 'Animation : les dernières publications Instagram apparaissent dans un bloc du site'),
    automation: () => win(`<div class="a-flow"><span class="e e1">${I('mail', 16)}<small>J0</small></span><span class="ln l1"></span><span class="e e2">${I('mail', 16)}<small>J+3</small></span><span class="ln l2"></span><span class="e e3">${I('mail', 16)}<small>J+7</small></span></div>`, 'Animation : trois e-mails automatiques partent les uns après les autres'),
    form: () => win(`<div class="a-form"><span class="sel">Type : <b>Rénovation</b></span><span class="cond">Surface de la pièce (m²)</span><span class="cond2">Photos du chantier</span></div>`, 'Animation : un formulaire affiche une nouvelle question selon la réponse choisie'),
    catalog: () => win(`<div class="a-cat"><span><i></i><b>Devis</b></span><span><i></i><b>Devis</b></span><span><i></i><b>Devis</b></span></div>`, 'Animation : un catalogue de produits avec des boutons de demande de devis')
  };
  K.extAnim = id => (SCENES[id] ? SCENES[id]() : '');
})();
