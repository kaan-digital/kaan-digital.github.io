/* DESIGN BAT01 « Atelier bois » — comportements (sans bibliothèque) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* B01 En-tête : ombre au défilement + menu mobile */
  var ent = $('#entete'), burger = $('#burger'), menu = $('#menu');
  addEventListener('scroll', function () { ent && ent.classList.toggle('defile', scrollY > 12); }, { passive: true });
  if (burger) burger.addEventListener('click', function () { var o = menu.classList.toggle('ouvert'); burger.setAttribute('aria-expanded', o); });

  /* Apparition au défilement */
  var els = $$('.apparait');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('vu'); });

  /* B19 Chiffres qui défilent */
  $$('[data-compte]').forEach(function (el) {
    var fin = +el.dataset.compte, dec = +(el.dataset.dec || 0), suffixe = el.dataset.suffixe || '', fait = false;
    var go = function () { if (fait) return; fait = true; var t0 = performance.now();
      (function pas(t) { var k = Math.min(1, (t - t0) / 1600); var v = fin * (1 - Math.pow(1 - k, 3)); el.textContent = (dec ? v : Math.round(v)).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffixe; if (k < 1) requestAnimationFrame(pas); })(t0); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { go(); o.disconnect(); } }).observe(el); else go();
  });

  /* B09 Galerie filtrable */
  $$('.filtres:not([data-filtres-pour]) .filtre').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filtre;
      $$('.filtre', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('.gal').forEach(function (g) { g.classList.toggle('cache', f !== 'tout' && g.dataset.cat !== f); });
    });
  });

  /* B08 Visionneuse plein écran (flèches, clavier, glisser) */
  var lb = null, liste = [], idx = 0;
  function rendre() {
    var g = liste[idx], ph = $('.photo', g).cloneNode(true), cap = $('figcaption strong', g);
    ph.classList.remove('sans-cadre');
    $('figure', lb).innerHTML = ''; $('figure', lb).appendChild(ph);
    var fc = document.createElement('figcaption'); fc.textContent = cap ? cap.textContent : ''; $('figure', lb).appendChild(fc);
    $('.lb-compteur', lb).textContent = (idx + 1) + ' / ' + liste.length;
  }
  function ouvrir(g) {
    liste = $$('.gal').filter(function (x) { return !x.classList.contains('cache'); }); idx = liste.indexOf(g);
    lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo agrandie');
    lb.innerHTML = '<span class="lb-compteur"></span><figure></figure>' +
      '<button class="lb-btn lb-fermer" aria-label="Fermer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<button class="lb-btn lb-prec" aria-label="Photo précédente"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 6-6 6 6 6"/></svg></button>' +
      '<button class="lb-btn lb-suiv" aria-label="Photo suivante"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 6 6 6-6 6"/></svg></button>';
    document.body.appendChild(lb); document.body.style.overflow = 'hidden'; rendre(); $('.lb-fermer', lb).focus();
    lb.addEventListener('click', function (e) {
      if (e.target.closest('.lb-fermer') || e.target === lb) fermer();
      else if (e.target.closest('.lb-prec')) aller(-1); else if (e.target.closest('.lb-suiv')) aller(1);
    });
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) aller(d < 0 ? 1 : -1); x0 = null; });
    document.addEventListener('keydown', clavier);
  }
  function aller(n) { idx = (idx + n + liste.length) % liste.length; rendre(); }
  function fermer() { lb.remove(); lb = null; document.body.style.overflow = ''; document.removeEventListener('keydown', clavier); }
  function clavier(e) { if (e.key === 'Escape') fermer(); if (e.key === 'ArrowLeft') aller(-1); if (e.key === 'ArrowRight') aller(1); }
  $$('.gal').forEach(function (g) {
    g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
    g.addEventListener('click', function () { ouvrir(g); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrir(g); } });
  });

  /* B10 Avant / après */
  $$('.aa input').forEach(function (r) { r.addEventListener('input', function () { r.parentNode.style.setProperty('--pos', r.value + '%'); }); });

  /* B35 Cookies (techniques uniquement) */
  var ck = $('#cookies');
  try { if (ck && localStorage.getItem('cookies-ok')) ck.classList.add('cache'); } catch (e) { }
  if (ck) $('button', ck).addEventListener('click', function () { try { localStorage.setItem('cookies-ok', '1'); } catch (e) { } ck.classList.add('cache'); });

  /* B15 Carte : chargée seulement après un clic (Google dépose des cookies) */
  $$('[data-carte]').forEach(function (z) {
    var b = $('button', z); if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe'); f.src = z.dataset.carte; f.title = z.dataset.titre || 'Carte'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      z.innerHTML = ''; z.appendChild(f);
    });
  });

  /* B14 Formulaire
     - avec data-action (adresse Formspree, Web3Forms…) : envoi RÉEL
     - sans : SIMULATION, clairement signalée */
  $$('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var m = $('.form-msg', f), b = $('button[type=submit]', f);
      m.hidden = false;
      if (!f.dataset.action) { m.textContent = 'Simulation : votre demande serait envoyée ici. Aucun message n’a été transmis (formulaire pas encore relié).'; return; }
      b.disabled = true; m.textContent = 'Envoi en cours…';
      fetch(f.dataset.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw 0; m.textContent = 'Merci ! Votre demande a bien été envoyée. Nous vous répondons rapidement.'; f.reset(); })
        .catch(function () { m.textContent = 'L’envoi n’a pas fonctionné. Merci de nous appeler ou de réessayer plus tard.'; })
        .then(function () { b.disabled = false; });
    });
  });
})();

/* ===== Comportements communs à tous les designs (blocs ajoutés le 29/11/2026) ===== */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Fenêtre « Simulation » : parcours de démonstration, rien n'est envoyé ni payé */
  function simulation(titre, texte) {
    var d = document.createElement('div');
    d.className = 'simu'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', titre);
    d.innerHTML = '<div class="simu-c"><span class="simu-tag">Simulation</span><h3></h3><p></p><p class="simu-pied">Ce site est une démonstration : aucune réservation, aucun paiement et aucun envoi n’est effectué.</p><button type="button" class="btn btn-primaire">Compris</button></div>';
    $('h3', d).textContent = titre; $$('p', d)[0].textContent = texte;
    document.body.appendChild(d); var b = $('button', d); b.focus();
    function fermer() { d.remove(); document.removeEventListener('keydown', k); }
    function k(e) { if (e.key === 'Escape') fermer(); }
    b.addEventListener('click', fermer); d.addEventListener('click', function (e) { if (e.target === d) fermer(); });
    document.addEventListener('keydown', k);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-simu]');
    if (!el) return;
    e.preventDefault(); simulation(el.dataset.simu, el.dataset.simuTexte || '');
  });
  $$('form[data-simu-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; }
      var t = f.dataset.simuForm.split('|'); simulation(t[0], t[1] || ''); f.reset();
    });
  });

  /* Filtres du planning et des produits */
  $$('[data-filtres-pour]').forEach(function (g) {
    var sec = g.closest('section') || document;
    var cible = g.dataset.filtresPour === 'pl' ? '.pl-l' : '.prod';
    $$('.filtre', g).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.filtre', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        $$(cible, sec).forEach(function (it) { it.classList.toggle('cache', b.dataset.filtre !== 'tout' && it.dataset.cat !== b.dataset.filtre); });
      });
    });
  });

  /* Montants de la carte cadeau */
  $$('.cc-montants').forEach(function (g) {
    $$('.cc-m', g).forEach(function (b) {
      b.addEventListener('click', function () { $$('.cc-m', g).forEach(function (x) { x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', x === b); }); });
    });
  });

  /* B42 Fil Instagram : flux Behold (JSON), 6 dernières publications */
  $$('[data-behold]').forEach(function (z) {
    if (!window.fetch) return;
    fetch(z.dataset.behold).then(function (r) { return r.json(); }).then(function (d) {
      var posts = (d && d.posts) || d || []; var cases = $$('.fil-post', z);
      posts.slice(0, cases.length).forEach(function (p, i) {
        var src = (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || p.thumbnailUrl || p.mediaUrl; if (!src) return;
        var a = cases[i]; a.removeAttribute('data-simu'); a.removeAttribute('data-simu-texte');
        a.href = p.permalink || a.href; a.target = '_blank'; a.rel = 'noopener';
        var img = new Image(); img.src = src; img.alt = (p.prunedCaption || p.caption || 'Publication Instagram').slice(0, 120); img.loading = 'lazy';
        a.innerHTML = ''; a.appendChild(img);
      });
    }).catch(function () {});
  });

  /* B43 Calendrier de séjour (démonstration) : 2 mois, dates réservées indicatives */
  $$('[data-calendrier]').forEach(function (z) {
    var box = $('.cal-mois', z), auj = new Date(); auj.setHours(0, 0, 0, 0);
    var res = (z.dataset.reserves || '').split(',').filter(Boolean);
    var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    var pris = function (d) { if (res.length) return res.indexOf(iso(d)) >= 0; var n = d.getDate(); return (n >= 4 && n <= 8) || (n >= 15 && n <= 17) || (n >= 23 && n <= 27 && d.getMonth() % 2 === 0); };
    for (var k = 0; k < 2; k++) {
      var m0 = new Date(auj.getFullYear(), auj.getMonth() + k, 1), nb = new Date(m0.getFullYear(), m0.getMonth() + 1, 0).getDate();
      var html = '<div class="cal-m"><h3>' + m0.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) + '</h3><div class="cal-g">' + ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (x) { return '<b>' + x + '</b>'; }).join('');
      for (var v = 0; v < (m0.getDay() + 6) % 7; v++) html += '<span></span>';
      for (var j = 1; j <= nb; j++) {
        var dt = new Date(m0.getFullYear(), m0.getMonth(), j), p = pris(dt), passe = dt < auj;
        html += '<button type="button" class="cal-j' + (p ? ' pris' : '') + (passe ? ' passe' : '') + '" data-date="' + dt.toLocaleDateString('fr-FR') + '"' + (p || passe ? ' disabled aria-disabled="true"' : '') + ' aria-label="' + dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) + (p ? ', réservé' : ', libre') + '">' + j + '</button>';
      }
      box.insertAdjacentHTML('beforeend', html + '</div></div>');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.cal-j'); if (!b || b.disabled) return;
      $$('.cal-j.choisi', box).forEach(function (x) { x.classList.remove('choisi'); }); b.classList.add('choisi');
      var champ = $$('form label').filter(function (l) { return /arriv/i.test(l.textContent); }).map(function (l) { return $('input', l); })[0];
      if (champ) { champ.value = b.dataset.date; var f = champ.closest('form'); f.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { champ.focus({ preventScroll: true }); }, 500); }
    });
  });

  /* Vidéo chargée au clic (cookies YouTube / Vimeo) */
  $$('.video[data-video]').forEach(function (v) {
    var b = $('.video-lire', v); if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe'); f.src = v.dataset.video; f.title = 'Vidéo'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      v.innerHTML = ''; v.appendChild(f);
    });
  });
})();
/* Menu « Plus » : toujours ouvert dans le menu mobile, se ferme au clic ailleurs sur ordinateur */
(function () {
  var plus = document.querySelector('.menu-plus'); if (!plus) return;
  var mq = window.matchMedia('(max-width:1060px)');
  function maj() { plus.open = mq.matches; }
  maj(); if (mq.addEventListener) mq.addEventListener('change', maj);
  document.addEventListener('click', function (e) { if (!mq.matches && plus.open && !plus.contains(e.target)) plus.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mq.matches) plus.open = false; });
})();

/* ===== Photos déposées dans images/ (30/11/2026) =====
   Un cadre photo vide affiche automatiquement la photo s'il trouve dans images/ le fichier du nom indiqué
   (même nom, ou même nom en .jpeg, .png ou .webp). Sans photo, le cadre de couleur reste. */
(function () {
  'use strict';
  var cadres = document.querySelectorAll('.photo-vide code');
  Array.prototype.forEach.call(cadres, function (code) {
    var nom = (code.textContent || '').trim();
    if (!/^[\w.-]+\.(jpe?g|png|webp)$/i.test(nom)) return;
    var base = nom.replace(/\.[^.]+$/, '');
    var essais = [nom, base + '.jpeg', base + '.png', base + '.webp', base + '.JPG'];
    var vide = code.parentNode, photo = vide && vide.parentNode;
    if (!photo) return;
    (function essai(i) {
      if (i >= essais.length) return;
      var img = new Image();
      img.onload = function () {
        img.alt = photo.getAttribute('aria-label') || '';
        img.loading = 'lazy';
        photo.removeAttribute('role'); photo.removeAttribute('aria-label');
        photo.replaceChild(img, vide);
      };
      img.onerror = function () { essai(i + 1); };
      img.src = 'images/' + essais[i];
    })(0);
  });
})();
