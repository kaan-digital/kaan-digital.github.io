/* =========================================================================
   KAAN DIGITAL — Données du site v5 (formules, modèles, extensions, FAQ, coordonnées)
   Tout le contenu modifiable se trouve ici.
   ========================================================================= */
window.KAAN = window.KAAN || {};

KAAN.config = {
  brand: 'KAAN DIGITAL',
  basePrice: 349,           // prix d’entrée (formule Essentiel)
  depositRate: 0.5,
  delay: 'moins de 21 jours',
  warranty: '30 jours',
  responseTime: 'Nous vous répondons généralement sous 24 à 48 h ouvrées.',
  // Coordonnées : à renseigner (ne pas inventer)
  email: 'kaan.digital.pro@gmail.com',
  whatsapp: '529861036693',  // numéro jamais affiché en clair : seulement le bouton « Contact via WhatsApp »
  phone: '+52 986 103 6693',  // affiché discrètement dans les mentions légales uniquement
  // Formulaires réels (v4) : sans clé, les formulaires restent en SIMULATION
  web3formsKey: 'efd9a52a-e9e1-4a46-82c5-984b6fbca115',          // clé d'accès Web3Forms (gratuit, 250 envois / mois)
  formspreeId: 'xoewkpyg',         // identifiant Formspree de secours (ex. xabcdwxy), utilisé si Web3Forms échoue ou atteint sa limite
  // Statistiques de visite anonymes, sans cookie (goatcounter.com, gratuit). Mettre ici le code choisi à l'inscription
  // (ex. 'kaan-digital' pour kaan-digital.goatcounter.com). Vide : aucune statistique.
  goatcounter: 'kaan-digital',
  instagram: 'https://www.instagram.com/kaan.digital.pro/',
  instagramHandle: 'kaan.digital.pro',
  // Section « Ils nous font confiance » : masquée tant qu'il n'y a pas de vrais avis
  showTestimonials: false,
  catalogPageSize: 12
};

/* ---------- Formules (gamme validée le 10/12/2026) ----------
   Noms « Essentiel », « Personnalisé », « Complet » : proposition v5, à confirmer. */
KAAN.formulas = [
  { id: 'essentiel', num: 1, name: 'Essentiel', price: 349, minPages: 1, maxPages: 3, corrections: 1, custom: false, extraPages: false, freeExt: 0,
    short: '1 à 3 pages, aux couleurs de votre logo.',
    points: ['1 à 3 pages : Accueil et Contact + 1 page au choix (Prestations, Tarifs ou À propos)', 'Sans personnalisation du design : vos couleurs, votre logo, vos textes et vos photos', 'Une série de corrections', 'Pas de page supplémentaire (sauf la page dédiée d’une extension, déjà comprise dans son prix)'] },
  { id: 'personnalise', num: 2, name: 'Personnalisé', price: 499, minPages: 1, maxPages: 5, corrections: 2, custom: true, extraPages: true, freeExt: 0, popular: true,
    short: '1 à 5 pages, personnalisé à votre image.',
    points: ['1 à 5 pages au choix', 'Design personnalisé : couleurs, sections, textes, images et logo', 'Deux séries de corrections', 'Extensions en option, pages supplémentaires possibles'] },
  { id: 'complet', num: 3, name: 'Complet', price: 699, minPages: 6, maxPages: 8, corrections: 2, custom: true, extraPages: true, freeExt: 3,
    short: '6 à 8 pages et 3 extensions au choix.',
    points: ['6 à 8 pages au choix', 'Design personnalisé', 'Deux séries de corrections', '3 extensions au choix comprises (les 3 plus chères de votre sélection ; pour la 07, une langue)'] },
  { id: 'cle-en-main', num: 4, name: 'Clé en main', price: 899, corrections: 2, custom: true, extraPages: false, keyInHand: true,
    short: 'Le site d’exemple complet et ses extensions conseillées.',
    points: ['Toutes les pages du site d’exemple', 'Toutes les extensions conseillées pour ce design, comprises', 'Personnalisé à votre image', 'Deux séries de corrections'] },
  { id: 'sur-mesure', num: 5, name: 'Sur mesure', price: null, quote: true,
    short: 'Un projet particulier ? Parlons-en.',
    points: ['Pages, fonctions et design selon votre projet', 'Devis personnalisé, sans engagement'] }
];
KAAN.formula = id => KAAN.formulas.find(f => f.id === id);

/* ---------- Pages proposées (décisions du 10/12/2026) ----------
   Noms génériques ; les exemples s'affichent en italique. Blog : extension 09 uniquement. */
KAAN.basePages = [
  { id: 'accueil', name: 'Accueil', fixed: true },
  { id: 'contact', name: 'Contact', fixed: true },
  { id: 'prestations', name: 'Prestations', ex: 'Nos soins, Les cours, Services, Savoir-faire, Le salon, Nos domaines, etc.', essentiel: true },
  { id: 'tarifs', name: 'Tarifs', essentiel: true },
  { id: 'apropos', name: 'À propos', ex: 'Le cabinet, Notre équipe, Notre histoire, Qui sommes-nous, etc.', essentiel: true },
  { id: 'galerie', name: 'Galerie', ex: 'Réalisations, Œuvres, etc. (photos simples)' },
  { id: 'faq', name: 'FAQ', short: true },
  { id: 'avis', name: 'Avis', short: true }
];

/* ---------- Modèles = les 22 designs (codes internes, jamais affichés) ----------
   rec : extensions conseillées (formule Clé en main), validées le 11/12/2026.
   langs : langues ajoutées par la 07. optShop : 05 en option sur devis. */
const M = (code, id, name, category, style, ex, job, city, description, fits, examplePages, metier, rec, langs, extra = {}) =>
  Object.assign({ code, id, name, category, style, example: { name: ex, job, city }, description, fits, examplePages, metierPages: metier, rec, langs }, extra);

KAAN.models = [
  M('BAT01', 'atelier-bois', 'Atelier bois', 'Artisans et bâtiment', 'Lumineux', 'Maison Vernet', 'Menuisier ébéniste', 'Annecy',
    'Lumineux et sobre : fond crème, tons bois clair et foncé, photos encadrées en relief, lumière d’atelier et cernes du bois en filigrane. Vos réalisations deviennent votre meilleure carte de visite.',
    ['Menuisier', 'Ébéniste', 'Charpentier', 'Artisan d’art'], ['Accueil', 'Savoir-faire', 'Réalisations', 'L’atelier', 'Contact', 'Mobilier', 'Actualités'], ['Zone d’intervention'],
    ['booking', 'language', 'gallery', 'blog', 'social', 'form', 'catalog'], ['EN']),
  M('BAT02', 'chantier', 'Chantier', 'Artisans et bâtiment', 'Sombre', 'Alpes Charpente', 'Charpente, couverture, ossature bois', 'Chambéry',
    'Moderne et technique : sombre ardoise, jaune chantier, titres condensés en capitales, grandes photos et gros chiffres. Pour les entreprises du bâtiment et de la construction.',
    ['Charpentier', 'Couvreur', 'Maçon', 'Entreprise de construction'], ['Accueil', 'Savoir-faire', 'Réalisations', 'À propos', 'Contact', 'Kits bois', 'Tarifs', 'Zone d’intervention', 'Avis clients', 'FAQ', 'Actualités'], ['Zone d’intervention'],
    ['booking', 'language', 'gallery', 'blog', 'social', 'form', 'catalog'], ['EN']),
  M('BAT03', 'artisan-de-quartier', 'Artisan de quartier', 'Artisans et bâtiment', 'Lumineux', 'Martin Plomberie', 'Plombier chauffagiste', 'Villeurbanne',
    'Proche et rassurant : fond clair, bleu pétrole et orange doux, grande photo de l’artisan, avis et engagements bien visibles, formes arrondies. Pour le petit artisan.',
    ['Plombier', 'Électricien', 'Peintre', 'Dépannage'], ['Accueil', 'Prestations', 'Réalisations', 'À propos', 'Contact', 'Équipements', 'Tarifs', 'Zone d’intervention', 'Avis clients', 'FAQ', 'Actualités'], ['Zone d’intervention'],
    ['booking', 'language', 'gallery', 'blog', 'social', 'form', 'catalog'], ['EN']),
  M('BIEN01', 'souffle', 'Souffle', 'Bien-être', 'Lumineux', 'Studio Lumen', 'Yoga, pilates, respiration', 'Montpellier',
    'Lumineux et organique : sable, sauge et terracotta, formes arrondies et arches, typographie élégante. Pour le corps en mouvement.',
    ['Yoga', 'Pilates', 'Massage', 'Danse'], ['Accueil', 'Les cours', 'Planning', 'À propos', 'Contact', 'Matériel', 'Tarifs', 'Cartes cadeaux', 'Avis', 'Journal', 'FAQ'], ['Planning'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'catalog'], ['EN', 'ES']),
  M('BIEN02', 'silence', 'Silence', 'Bien-être', 'Sombre', 'Équinoxe', 'Sophrologie, relaxation', 'Bordeaux',
    'Sombre et apaisant : bleu nuit profond, beaucoup d’espace, typographie fine et centrée, une lune douce. Pour l’esprit.',
    ['Sophrologue', 'Méditation', 'Hypnose', 'Naturopathe'], ['Accueil', 'Accompagnements', 'À propos', 'Contact', 'Ressources', 'Tarifs', 'Cartes cadeaux', 'Avis', 'Journal', 'FAQ'], ['Planning'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'catalog'], ['EN', 'ES']),
  M('BIEN03', 'ambre', 'Ambre', 'Bien-être', 'Sombre', 'Maison Soléa', 'Massage et spa', 'Annecy',
    'Chaud et sensoriel : brun profond, lumière de bougie, formes de galets. Les soins s’empilent comme des pierres chaudes. Pour le corps qui se dépose.',
    ['Massage', 'Spa', 'Hammam', 'Réflexologie'], ['Accueil', 'Les soins', 'Le lieu', 'Cartes cadeaux', 'Contact', 'Tarifs', 'Produits', 'Galerie', 'Avis', 'FAQ'], [],
    ['bookingpay', 'gift', 'language', 'newsletter', 'social', 'catalog'], ['EN', 'ES']),
  M('BIEN04', 'herbier', 'Herbier', 'Bien-être', 'Coloré', 'Les Simples', 'Naturopathie et plantes', 'Nancy',
    'Frais et végétal : planche d’herbier, plantes dessinées avec leur nom latin, vert tendre, jaune pollen et baie. Le site suit les saisons, et il lui faut très peu de photos.',
    ['Naturopathe', 'Herboristerie', 'Huiles essentielles', 'Tisanerie'], ['Accueil', 'Consultations', 'Les plantes', 'Ateliers', 'Contact', 'À propos', 'Tarifs', 'Produits', 'Journal', 'Avis', 'FAQ'], ['Les plantes', 'Ateliers'],
    ['bookingpay', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN']),
  M('SAN01', 'clinique', 'Clinique', 'Santé', 'Épuré', 'Cabinet Horizon', 'Kinésithérapie, rééducation', 'Nantes',
    'Classique et rassurant : blanc et bleu, grille très structurée, barre d’infos (horaires, téléphone), rendez-vous toujours visible. Pour cabinets et centres de soins.',
    ['Kinésithérapeute', 'Infirmier', 'Centre de soins', 'Podologue'], ['Accueil', 'Les soins', 'Le cabinet', 'Galerie', 'Infos pratiques', 'Contact', 'Conseils', 'FAQ'], ['Infos pratiques', 'Conseils'],
    ['booking', 'language', 'blog', 'social', 'form'], ['EN']),
  M('SAN02', 'douceur-clinique', 'Douceur clinique', 'Santé', 'Épuré', 'Cabinet des Tilleuls', 'Ostéopathie', 'Lille',
    'Classique et rassurant, sans effet « hôpital » : ivoire, bleu-gris profond et sauge, touches de sable, cadre photo en arche, rendez-vous toujours visible.',
    ['Ostéopathe', 'Kinésithérapeute', 'Sage-femme', 'Professionnel de santé'], ['Accueil', 'Consultations', 'Le cabinet', 'Galerie', 'Infos pratiques', 'Contact', 'Conseils', 'FAQ'], ['Infos pratiques', 'Conseils'],
    ['booking', 'language', 'blog', 'social', 'form'], ['EN']),
  M('SAN03', 'cocon', 'Cocon', 'Santé', 'Coloré', 'Cabinet Ancolie', 'Psychologue clinicienne', 'Lyon',
    'Doux et moderne : fond lin rosé qui glisse vers le vert d’eau, tout en arrondis, photos rondes, vagues de séparation. Humain et chaleureux.',
    ['Psychologue', 'Diététicien', 'Thérapeute', 'Ostéopathe'], ['Accueil', 'Consultations', 'Le cabinet', 'Galerie', 'Infos pratiques', 'Contact', 'Conseils', 'FAQ'], ['Infos pratiques', 'Conseils'],
    ['bookingpay', 'language', 'blog', 'social', 'form'], ['EN']),
  M('RESTO01', 'gastronomie', 'Gastronomie', 'Restauration', 'Sombre', 'L’Orangerie', 'Restaurant gastronomique', 'Strasbourg',
    'Sombre et élégant : noir profond et or, titres à l’italique, grande assiette ronde centrée, carte raffinée à points de conduite. Pour la table de chef ou le bar à vin.',
    ['Restaurant gastronomique', 'Chef', 'Bar à vin', 'Traiteur'], ['Accueil', 'La carte', 'Galerie', 'Notre maison', 'Réserver', 'Événements', 'Cartes cadeaux', 'Épicerie', 'Avis'], ['Événements'],
    ['bookingpay', 'gift', 'language', 'newsletter', 'social', 'form', 'catalog'], ['EN', 'ES', 'DE', 'IT']),
  M('RESTO02', 'bistrot', 'Bistrot', 'Restauration', 'Coloré', 'Chez Margot', 'Bistrot de quartier', 'Rennes',
    'Lumineux et convivial : crème, rouge et vert bouteille, store rayé, ardoise à la craie, titres gourmands. Pour le bistrot, la crêperie ou la boulangerie.',
    ['Bistrot', 'Restaurant familial', 'Crêperie', 'Boulangerie'], ['Accueil', 'La carte', 'Galerie', 'Notre maison', 'Réserver', 'Événements', 'Cartes cadeaux', 'À emporter', 'Avis'], ['Événements'],
    ['booking', 'gift', 'language', 'newsletter', 'social', 'form', 'catalog'], ['EN', 'ES', 'DE', 'IT']),
  M('HEBERG01', 'evasion', 'Évasion', 'Hébergement', 'Sombre', 'Villa Azur', 'Maison d’hôtes en bord de mer', 'Saint-Raphaël',
    'Immersif : photo plein écran dès l’arrivée, en-tête transparent, texte blanc posé dessus, cartes des chambres en surimpression. Pour la villa ou l’hôtel de charme.',
    ['Maison d’hôtes', 'Hôtel de charme', 'Villa', 'Location saisonnière'], ['Accueil', 'Les chambres', 'Galerie', 'Les environs', 'Contact', 'À propos', 'Cartes cadeaux', 'Avis', 'Journal'], ['Les environs'],
    ['payment', 'gift', 'language', 'gallery', 'blog', 'newsletter', 'social', 'form'], ['EN', 'ES', 'DE', 'IT'], { stayCalendar: true }),
  M('HEBERG02', 'carnet', 'Carnet', 'Hébergement', 'Lumineux', 'Le Mas des Oliviers', 'Gîte en Provence', 'Lourmarin',
    'Charme et authenticité, comme un carnet de voyage : papier ligné, polaroïds scotchés, tampon, trajet en pointillés, police machine à écrire.',
    ['Gîte', 'Chambre d’hôtes', 'Maison de famille', 'Camping à la ferme'], ['Accueil', 'Le gîte', 'Galerie', 'Les environs', 'Contact', 'À propos', 'Cartes cadeaux', 'Avis', 'Journal'], ['Les environs'],
    ['payment', 'gift', 'language', 'gallery', 'blog', 'newsletter', 'social', 'form'], ['EN', 'ES', 'DE', 'IT'], { stayCalendar: true }),
  M('BEAU01', 'atelier-chic', 'Atelier chic', 'Beauté', 'Épuré', 'Maison Noire', 'Salon de coiffure', 'Toulouse',
    'Minimal et éditorial, comme un magazine de mode : noir et blanc, grande typographie didone, filets fins, numéros, tarifs en capitales.',
    ['Coiffeur', 'Barbier', 'Institut haut de gamme', 'Coloriste'], ['Accueil', 'Prestations', 'Galerie', 'Le salon', 'Contact', 'Cartes cadeaux', 'Produits', 'Avis', 'FAQ'], [],
    ['booking', 'gift', 'language', 'gallery', 'newsletter', 'social', 'catalog'], ['EN', 'ES']),
  M('BEAU02', 'eclat', 'Éclat', 'Beauté', 'Coloré', 'Institut Capucine', 'Institut de beauté', 'Aix-en-Provence',
    'Coloré et pétillant : terracotta rosé, vert olive tendre, formes molles, pastille autocollante, étiquettes arrondies et gros titres ronds.',
    ['Esthéticienne', 'Onglerie', 'Institut', 'Spa'], ['Accueil', 'Les soins', 'Galerie', 'Le salon', 'Contact', 'Cartes cadeaux', 'Produits', 'Avis', 'FAQ'], [],
    ['bookingpay', 'gift', 'language', 'gallery', 'newsletter', 'social', 'catalog'], ['EN', 'ES']),
  M('COM01', 'galerie', 'Galerie', 'Commerces', 'Épuré', 'Atelier Terre & Feu', 'Céramiste', 'Dieulefit',
    'Épuré façon musée : blanc pur, vert sapin et terre cuite, grandes marges, grille asymétrique, cartels sous les photos. Pour mettre la création au centre.',
    ['Céramiste', 'Artisan d’art', 'Photographe', 'Créateur'], ['Accueil', 'Créations', 'Galerie', 'À propos', 'Contact', 'Boutique en ligne', 'Ateliers', 'Cartes cadeaux', 'Journal', 'Avis'], ['Ateliers'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN', 'DE', 'NL'], { optShop: true }),
  M('COM02', 'boutique', 'Boutique', 'Commerces', 'Coloré', 'La Fleur du Jour', 'Fleuriste', 'Tours',
    'Chaleureux et vivant : moutarde, olive et crème, barre d’infos en haut, produits en cartes avec prix et étiquettes, coins arrondis.',
    ['Fleuriste', 'Épicerie fine', 'Boutique de créateurs', 'Caviste'], ['Accueil', 'Créations', 'Galerie', 'À propos', 'Contact', 'Boutique en ligne', 'Ateliers', 'Cartes cadeaux', 'Journal', 'Avis'], ['Ateliers'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN'], { optShop: true }),
  M('CONSEIL01', 'cabinet', 'Cabinet', 'Conseil', 'Épuré', 'Cabinet Delmas', 'Avocats associés', 'Dijon',
    'Sobre et institutionnel : bleu canard, touches dorées, formes géométriques, chiffres et domaines en cartes, typographie classique.',
    ['Avocat', 'Comptable', 'Notaire', 'Cabinet de conseil'], ['Accueil', 'Domaines d’intervention', 'À propos', 'Ressources', 'Contact', 'Offres', 'Références', 'FAQ'], ['Ressources', 'Références'],
    ['bookingpay', 'language', 'blog', 'newsletter', 'social', 'form'], ['EN', 'ES']),
  M('CONSEIL02', 'signature', 'Signature', 'Conseil', 'Coloré', 'Claire Morel', 'Coach professionnelle', 'Paris',
    'Moderne et personnel : grand portrait en arche, orange vif sur fond clair, titres massifs avec mot surligné, bandeau noir qui défile.',
    ['Coach', 'Consultant indépendant', 'Formateur', 'Conférencier'], ['Accueil', 'Accompagnements', 'À propos', 'Ressources', 'Contact', 'Outils', 'Offres', 'Références', 'FAQ'], ['Ressources', 'Références'],
    ['bookingpay', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN', 'ES']),
  M('SPORT01', 'energie', 'Énergie', 'Sport', 'Sombre', 'Iron Fit', 'Salle de sport', 'Marseille',
    'Sombre et percutant : noir et orange sanguine, typographie massive en capitales, formes inclinées, boutons penchés, planning en bandes.',
    ['Salle de sport', 'Cross-training', 'Boxe', 'Coach sportif'], ['Accueil', 'Activités', 'Planning et tarifs', 'L’équipe', 'Contact', 'Boutique', 'Galerie', 'Cartes cadeaux', 'Actualités', 'Avis', 'FAQ'], ['Planning'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN']),
  M('SPORT02', 'plein-air', 'Plein air', 'Sport', 'Coloré', 'Cap Nature', 'Éducation canine', 'Grenoble',
    'Nature et lumineux : ciel, vert forêt et soleil, courbes de niveau, collines, photos et cartes d’activités très arrondies. Pour le sport et les activités en extérieur.',
    ['Éducateur canin', 'Randonnée', 'Club sportif', 'École de danse'], ['Accueil', 'Éducation', 'Planning et tarifs', 'L’équipe', 'Contact', 'Matériel', 'Galerie', 'Cartes cadeaux', 'Actualités', 'Avis', 'FAQ'], ['Planning'],
    ['bookingpay', 'gift', 'language', 'blog', 'newsletter', 'social', 'form', 'catalog'], ['EN'])
];

/* ---------- Modèles masqués pour le moment (photos à venir) ----------
   Pour réafficher un modèle : retirer son code de cette liste. */
KAAN.hiddenModels = ['BAT02', 'BAT03', 'BEAU02', 'COM02', 'CONSEIL02', 'HEBERG02', 'SPORT02'];
KAAN.models.forEach((m, i) => Object.assign(m, { available: !KAAN.hiddenModels.includes(m.code), rank: i + 1, added: KAAN.models.length - i }));

KAAN.langNames = { EN: 'anglais', ES: 'espagnol', DE: 'allemand', IT: 'italien', NL: 'néerlandais' };

/* ---------- Extensions (textes v5 validés ; numérotation du 09/12/2026, 13 extensions sans trou) ----------
   soon: true  = « En construction » : affichée, non commandable (pas de case).
   quote: true = sur devis (bouton « Demander un devis »).
   compat      = pages où l'extension s'intègre (règle de sélection du 10/12/2026).
   where       = emplacement affiché en italique. fiche = texte court ; notice = détail. */
KAAN.extGroups = ['Paiement et réservation', 'Contenu et design', 'Fonctionnalités supplémentaires'];

KAAN.providers = {
  booking: [
    { id: 'calcom', name: 'Cal.com', text: 'Notre solution standard : formule gratuite, agenda synchronisé, jusqu’à 5 types de rendez-vous. Compte à votre nom.' },
    { id: 'calendly', name: 'Calendly', text: 'Possible si vous l’utilisez déjà. La formule gratuite permet un seul type de rendez-vous.' },
    { id: 'tidycal', name: 'TidyCal', text: 'Possible si vous l’utilisez déjà, avec les limites de votre formule.' }
  ],
  payment: [
    { id: 'stripe', name: 'Stripe', text: 'Paiement sur une page sécurisée Stripe. Sans abonnement ; commission d’environ 1,5 % + 0,25 € par carte européenne. Compte Stripe à votre nom.' }
  ]
};

KAAN.extensions = [
  { id: 'booking', num: '01', name: 'Réservation en ligne', price: 69, icon: 'calendar', group: 'Paiement et réservation', provider: 'booking',
    compat: ['contact', 'prestations'], where: 'intégrée dans la page Contact ou Prestations',
    fiche: 'Vos clients prennent rendez-vous en ligne, directement depuis votre site, 24 h/24. Votre agenda se met à jour tout seul. Sans commission sur les réservations.',
    notice: ['Cal.com gratuit (ou Calendly / TidyCal si vous les utilisez déjà).', '5 types de rendez-vous maximum.', 'Règles de réservation et d’annulation, intégration et tests.'] },
  { id: 'payment', num: '02', name: 'Paiement en ligne simple', price: 79, icon: 'card', group: 'Paiement et réservation', provider: 'payment',
    compat: ['tarifs', 'prestations'], where: 'intégré dans la page Tarifs ou Prestations',
    fiche: 'Faites-vous payer en ligne, simplement et en toute sécurité. Idéal pour encaisser un soin, une séance ou un acompte avant le rendez-vous.',
    notice: ['<b>5 boutons de paiement, soit 5 tarifs au choix</b> <i>(ex. pour un salon de massage : 4 soins + 1 acompte, ou 3 soins + 1 acompte + 1 bon d’achat)</i>.', '<b>Pensé pour des paiements simples</b>, pas pour une boutique <i>(pas de panier, pas de gestion des stocks)</i>.', '<b>Vous ouvrez gratuitement un compte Stripe à votre nom</b>, sans abonnement. Stripe prend seulement une commission sur chaque vente (environ 1,5 % + 0,25 € par carte européenne).'] },
  { id: 'bookingpay', num: '03', name: 'Réservation avec paiement ou acompte', price: 119, icon: 'calendar-check', group: 'Paiement et réservation', provider: 'both',
    compat: ['contact', 'prestations'], where: 'intégrée dans la page Contact ou Prestations',
    fiche: 'Vos clients réservent leur créneau via Cal.com, ils paient via Stripe, en totalité ou par un acompte. Fini les rendez-vous oubliés ou annulés au dernier moment.',
    notice: ['<b>5 prestations réservables, chacune avec son tarif, son acompte, ou gratuite</b> <i>(ex. pour un salon de massage : 4 soins + 1 soin découverte)</i>.', '<b>Vos règles d’annulation et de remboursement</b>, définies avec vous et affichées au client avant qu’il paie.', '<b>Remplace les extensions 01 et 02</b> et vous fait économiser 29 € <i>(69 € + 79 € = 148 €, contre 119 €)</i>.', '<b>Vous ouvrez gratuitement deux comptes à votre nom</b> : Cal.com pour l’agenda et Stripe pour le paiement, sans abonnement. Stripe prend seulement une commission sur chaque vente (environ 1,5 % + 0,25 € par carte européenne).'] },
  { id: 'gift', num: '04', name: 'Carte cadeau numérique', price: 69, icon: 'gift', group: 'Paiement et réservation', dedicated: true,
    where: 'sur une page dédiée',
    fiche: 'Vendez des cartes cadeaux directement sur votre site <i>(via Gift Up!)</i>. Vos clients choisissent un montant ou un soin, ajoutent un petit mot et paient en ligne : le bénéficiaire reçoit sa carte par e-mail, avec un code unique.',
    notice: ['<b>Montants libres ou prestations au choix</b> <i>(ex. pour un salon de massage : carte de 50 €, de 100 €, ou « massage 1 h »)</i>.', '<b>Code unique par carte</b>, que vous vérifiez et validez simplement au moment de la prestation.', '<b>Vous ouvrez gratuitement deux comptes à votre nom</b> : Gift Up! pour les cartes et Stripe pour le paiement, sans abonnement. Ils prennent seulement une commission sur chaque carte vendue (environ 4,99 % + 0,25 € au total).'] },
  { id: 'shop', num: '05', name: 'Boutique e-commerce complète', price: null, label: 'Sur devis', quote: true, icon: 'bag', group: 'Paiement et réservation', dedicated: true,
    where: 'sur une page dédiée',
    fiche: 'Une vraie boutique en ligne : vos clients remplissent leur panier, commandent et paient en ligne. Vous gérez vos produits, vos stocks et vos livraisons. <i>Réalisation sur devis, selon votre projet.</i>',
    notice: ['<b>Tout ce qu’il faut pour vendre en ligne</b> : catalogue, panier, commandes, paiement sécurisé, stocks et frais de livraison.', '<b>Un devis personnalisé</b>, établi selon le nombre de produits, les options de livraison et les outils choisis.', '<b>Des frais possibles chez les prestataires</b> (plateforme de boutique, paiement), à votre charge. Le devis les détaille.'] },
  { id: 'page', num: '06', name: 'Page supplémentaire simple', price: 29, unit: 'page', icon: 'file', group: 'Contenu et design', dedicated: true,
    where: 'sur une page dédiée',
    fiche: 'Besoin de plus de pages ? Ajoutez une page du modèle, intégrée à votre site et à son menu.',
    notice: ['<b>Une page au choix parmi celles du modèle</b> <i>(ex. « Équipe », « Tarifs », « FAQ »)</i>. Vous souhaitez une page qui n’existe pas dans le modèle ? Décrivez-la dans le formulaire de contact : nous vous répondons avec une proposition.', '<b>Textes, images et sections mis en forme</b> dans le style de votre site, avec l’ajout au menu et le référencement de base.', '<b>Jusqu’à 5 pages supplémentaires</b>, choisies parmi celles du modèle. Pour une page avec une fonction particulière <i>(réservation, paiement…)</i>, sélectionnez l’extension correspondante. Pour tout autre besoin, passez par le formulaire de contact.'] },
  { id: 'language', num: '07', name: 'Langue supplémentaire', price: 39, unit: 'langue', icon: 'globe', group: 'Contenu et design', max: 5, everywhere: true,
    where: 'intégrée dans toutes les pages du site',
    fiche: 'Accueillez vos clients étrangers dans leur langue. Votre site est traduit en entier, avec un bouton pour changer de langue.',
    notice: ['<b>Autant de langues que vous voulez, en plus du français</b>, à 39 € chacune pour les langues en alphabet latin <i>(ex. anglais, espagnol, allemand, italien, portugais)</i>. Pour une langue avec un autre alphabet <i>(ex. russe, arabe, chinois)</i>, nous établissons un devis.', '<b>Chaque langue a ses propres pages</b> <i>(ex. monsite.fr/en/)</i>, ce qui permet à Google de les proposer aux visiteurs étrangers.', '<b>Traduction assistée par IA</b> <i>(relecture et validation par vos soins)</i>.'] },
  { id: 'gallery', num: '08', name: 'Galerie filtrable / portfolio', price: 59, soon: true, icon: 'images', group: 'Contenu et design',
    compat: ['galerie'], where: 'en lieu et place de la page Galerie',
    fiche: 'Mettez vos réalisations en valeur : vos photos sont classées par catégories, et vos visiteurs filtrent en un clic ce qui les intéresse.',
    notice: ['<b>Vos photos rangées par catégories</b> <i>(ex. pour un menuisier : cuisines, escaliers, terrasses)</i>, avec des boutons pour filtrer.', '<b>Trois présentations au choix</b> : grille, mosaïque ou portfolio détaillé. Chaque photo s’agrandit au clic.', '<b>Jusqu’à 6 catégories et 60 photos au total, réparties comme vous le souhaitez</b> <i>(ex. 5, 10, 30 et 15 photos dans 4 catégories)</i>. Pour un volume plus important <i>(ex. une galerie d’art)</i>, nous établissons un devis.'] },
  { id: 'blog', num: '09', name: 'Blog professionnel', price: 69, label: 'À partir de 69 €', soon: true, icon: 'pen', group: 'Contenu et design', dedicated: true,
    where: 'sur une page dédiée',
    fiche: 'Partagez vos conseils, vos actualités et vos réalisations. Un blog régulier rassure vos clients et améliore votre visibilité sur Google.',
    notice: ['<b>Une page Blog</b>, présentée en liste ou en grille, et <b>une page par article</b>, avec sa propre adresse.', '<b>Vos 3 premiers articles mis en ligne</b> à partir des textes et photos que vous fournissez.', '<b>Les articles suivants</b> : nous les ajoutons pour vous, sur demande et sur devis. Une gestion autonome, où vous publiez vous-même, est à l’étude.'] },
  { id: 'newsletter', num: '10', name: 'Inscription à la newsletter', price: 49, soon: true, icon: 'mail', group: 'Fonctionnalités supplémentaires', everywhere: true,
    where: 'intégrée dans le bas de toutes les pages',
    fiche: 'Constituez votre liste de contacts : vos visiteurs s’inscrivent à votre newsletter directement depuis votre site.',
    notice: ['<b>Un formulaire d’inscription</b> placé où vous voulez : en bas de page, dans une section ou dans une petite fenêtre.', '<b>Conforme au RGPD</b> : case de consentement et e-mail de confirmation envoyé à chaque nouvel inscrit.', '<b>Vous ouvrez gratuitement un compte Brevo à votre nom.</b> La formule gratuite permet d’envoyer jusqu’à 300 e-mails par jour. La rédaction et l’envoi de vos newsletters restent à votre charge.'] },
  { id: 'social', num: '11', name: 'Fil Instagram / Facebook', price: 59, icon: 'instagram', group: 'Fonctionnalités supplémentaires',
    compat: ['accueil'], where: 'intégré dans la page Accueil',
    fiche: 'Votre site reste vivant sans effort : vos dernières publications Instagram et Facebook s’affichent automatiquement dans un bloc à vos couleurs.',
    notice: ['<b>Instagram</b> : vos <b>6 dernières publications</b> (photos, vidéos, reels), mises à jour <b>une fois par jour</b>, dans un bloc au style de votre site. <b>Les stories ne sont pas affichées.</b>', '<b>Facebook</b> : le fil de votre page Facebook, avec le module officiel de Meta. Il ne se charge qu’avec l’accord du visiteur <i>(cookies)</i>.', '<b>Vous ouvrez gratuitement un compte Behold à votre nom</b> et reliez votre compte Instagram <i>(compte professionnel conseillé, gratuit)</i>. La formule gratuite couvre 1 200 affichages par mois, ce qui suffit à la plupart des petits sites. Au-delà, l’offre payante démarre à 10 $ par mois, à votre charge.'] },
  { id: 'form', num: '12', name: 'Formulaire avancé', price: 59, icon: 'list', group: 'Fonctionnalités supplémentaires',
    compat: ['contact'], where: 'intégré dans la page Contact',
    fiche: 'Recevez des demandes complètes dès le premier contact : un formulaire sur mesure, dont les questions s’adaptent aux réponses de votre client.',
    notice: ['<b>Un formulaire à questions conditionnelles</b> <i>(ex. pour un plombier : si le client coche « rénovation », on lui demande la surface de la pièce)</i>.', '<b>Tous les types de réponses</b> : cases à cocher, listes déroulantes, dates, envoi de photos ou de documents.', '<b>Jusqu’à 15 questions.</b> Les réponses arrivent directement dans votre boîte e-mail.', '<b>Vous ouvrez gratuitement un compte Tally à votre nom</b>, sans abonnement.'] },
  { id: 'catalog', num: '13', name: 'Catalogue de produits sans paiement', price: 39, label: 'À partir de 39 €', soon: true, icon: 'grid', group: 'Fonctionnalités supplémentaires', dedicated: true,
    where: 'sur une page dédiée', step: 19, perStep: 10, maxQty: 50,
    fiche: 'Présentez vos produits comme dans une vitrine : vos clients les découvrent et vous contactent pour commander ou demander un devis.',
    notice: ['<b>Une fiche par produit</b> : photo, nom, description, et prix si vous le souhaitez.', '<b>Classement par catégories</b>, avec des filtres <i>(ex. pour une céramiste : bols, vases, assiettes)</i>.', '<b>Un bouton « Demander un devis » ou « Me contacter »</b> sur chaque produit. Le client ne paie pas en ligne <i>(pas de panier ni de paiement : pour cela, voir la boutique e-commerce)</i>.', '<b>10 produits compris</b>, mis en ligne par nos soins à partir de vos photos et textes. Au-delà, comptez 19 € par tranche de 10 produits <i>(jusqu’à 50 produits ; au-delà, sur devis)</i>.', '<b>Vous gardez la main</b> : un espace simple vous permet d’ajouter, de modifier ou de supprimer vos produits vous-même, à tout moment <i>(les changements que vous faites vous-même restent sous votre responsabilité)</i>.'] }
];
KAAN.extPrice = e => e.label || ('+' + e.price + ' €' + (e.unit ? ' / ' + e.unit : ''));
/* Prix du catalogue (13) selon le nombre de produits : 10 compris, +19 € par tranche de 10, 50 maximum */
KAAN.catalogPrice = (n) => 39 + Math.max(0, Math.ceil(n / 10) - 1) * 19;

/* ---------- Inclus dans toutes les formules ---------- */
KAAN.included = [
  'Design responsive : ordinateur, tablette, mobile', 'Mentions légales et confidentialité, en plus des pages de la formule',
  'Formulaire de contact', 'Boutons téléphone et e-mail', 'Liens vers vos réseaux sociaux', 'Carte Google Maps ou OpenStreetMap',
  'Galerie photos simple (page Galerie)', 'Optimisation SEO et GEO à la création', 'Mise en ligne', 'Garantie technique de 30 jours', 'Sans abonnement'
];

KAAN.seoList = [
  'Recherche de mots-clés adaptés à votre métier et à votre ville',
  'Titres, descriptions et contenus optimisés',
  'Structure HTML sémantique et adresses lisibles',
  'Sitemap XML et fichier robots.txt adaptés',
  'Données structurées Schema.org lorsque pertinentes',
  'Images optimisées, bonnes performances, adaptation mobile',
  'Configuration de Google Search Console et Bing Webmaster Tools'
];
KAAN.geoList = [
  'Contenus structurés pour répondre clairement aux questions des internautes',
  'Description précise de votre entreprise, de vos prestations et de votre zone',
  'Cohérence des informations publiques sur votre activité',
  'Exploration et compréhension facilitées pour les moteurs à base d’IA',
  'Données structurées cohérentes avec vos pages'
];

KAAN.advantages = [
  ['tag', 'Un prix clair et accessible', 'Des formules de 349 € à 899 €, ou sur mesure. Un prix transparent, sans abonnement ni mauvaise surprise.'],
  ['brush', 'Une vraie personnalisation', 'Vous choisissez un design, nous créons votre site à votre image : couleurs, contenus, sections.'],
  ['search', 'SEO et GEO dès la création', 'Une optimisation sérieuse pour Google, Bing et les moteurs à base d’IA, dès le premier jour.'],
  ['user', 'Un accompagnement humain', 'Une personne qui vous répond, des corrections comprises et 30 jours de garantie technique.']
];

/* Étapes (textes validés v5) : [titre, texte, puces] */
KAAN.steps = [
  ['Choisissez votre site', 'Parcourez nos modèles et ouvrez celui qui vous plaît. Testez-le comme un vrai site, sur ordinateur, tablette et mobile.', ['Des modèles adaptés à chaque métier', 'Une démonstration à visiter librement']],
  ['Personnalisez votre commande', 'Choisissez vos pages et ajoutez les extensions qui vous sont utiles. Le prix s’affiche au fur et à mesure.', ['Vous pouvez tout modifier avant de payer', 'Acompte de 50 % à la commande, ou paiement en une fois']],
  ['Nous créons votre site', 'Vous nous envoyez vos textes, photos et logo grâce à un questionnaire simple. Nous créons votre site et vous le présentons.', ['Deux séries de corrections comprises', 'En ligne en moins de 21 jours, après réception de tous vos éléments']],
  ['Validez et publiez', 'Le site vous plaît ? Vous le validez, réglez le solde, et nous le mettons en ligne.', ['Garantie de 30 jours après la mise en ligne', 'Sans abonnement']]
];

/* ---------- FAQ ---------- */
KAAN.faqs = [
  ['Tarifs', 'Quel est le prix d’un site KAAN DIGITAL ?', 'Nos formules vont de 349 € (Essentiel : 1 à 3 pages) à 899 € (Clé en main : le site d’exemple complet avec ses extensions conseillées), en passant par 499 € (Personnalisé : 1 à 5 pages) et 699 € (Complet : 6 à 8 pages et 3 extensions). Pour un projet particulier, nous établissons un devis sur mesure.'],
  ['Tarifs', 'Dois-je payer la totalité dès la commande ?', 'Non. Vous réglez un acompte de 50 % à la commande, puis le solde après votre validation finale et avant la mise en ligne. Vous pouvez aussi tout régler en une fois.'],
  ['Tarifs', 'Y a-t-il des frais récurrents ?', 'Nos sites sont sans abonnement. Le nom de domaine, l’hébergement éventuel et les services tiers (réservation, paiement…) sont distincts : leurs frais éventuels, à votre nom, vous sont présentés clairement.'],
  ['Tarifs', 'Puis-je annuler ma commande ?', 'Oui. Dans les 48 heures suivant le paiement de l’acompte, vous êtes intégralement remboursé. Ensuite, l’acompte reste acquis pour le travail engagé.'],
  ['Personnalisation', 'Puis-je modifier la disposition du modèle ?', 'Oui, à partir de la formule Personnalisé : nous pouvons ajouter, supprimer ou réorganiser des sections, en conservant l’identité générale du modèle. La formule Essentiel reprend le modèle tel quel, à vos couleurs, avec votre logo, vos textes et vos photos.'],
  ['Personnalisation', 'Combien de séries de corrections sont incluses ?', 'Deux séries de corrections regroupées (une seule dans la formule Essentiel), après la première proposition.'],
  ['Création', 'Combien de temps faut-il pour créer mon site ?', 'Votre site est en ligne en moins de 21 jours, après réception de tous vos éléments.'],
  ['Création', 'Quels éléments dois-je fournir ?', 'Après la commande, vous recevez un questionnaire simple, organisé par page. Logo, photos et fichiers volumineux sont à transmettre par e-mail.'],
  ['Référencement', 'Mon site sera-t-il optimisé pour Google et les IA ?', 'Oui : nous travaillons dès la création les aspects techniques et éditoriaux du SEO et la lisibilité pour les moteurs à base d’IA. Aucun positionnement ni aucune citation ne peuvent toutefois être garantis.'],
  ['Hébergement', 'Suis-je obligé de passer par votre hébergement ?', 'Non. Vous choisissez votre hébergeur. Nous pouvons aussi vous conseiller une solution simple et gratuite pour les sites vitrines (ex. GitHub Pages ou Netlify). Nous gérons l’enregistrement et la configuration technique du nom de domaine, qui reste à votre nom.'],
  ['Livraison', 'Suis-je propriétaire de mon site ?', 'Oui. Après paiement intégral, le site vous appartient. Nous vous transmettons tous ses fichiers gratuitement, sur simple demande.'],
  ['Livraison', 'Et si un bug apparaît après la mise en ligne ?', 'Un souci technique après la mise en ligne ? Nous le corrigeons gratuitement pendant 30 jours. Ensuite, vos questions restent gratuites par e-mail ; une modification fait l’objet d’un prix, sans abonnement.'],
  ['Extensions', 'Puis-je ajouter des extensions après la commande ?', 'Oui, à tout moment, même après la mise en ligne. Nous vous confirmons alors le prix et le délai.'],
  ['Extensions', 'Une extension compte-t-elle dans le nombre de pages ?', 'Non, jamais. Une extension s’intègre dans une page existante (Contact, Prestations…) ou sur sa propre page, déjà comprise dans son prix.'],
  ['Extensions', 'À qui appartiennent les comptes des services utilisés ?', 'À vous. Les comptes (Cal.com, Stripe, Gift Up!, Tally, Behold…) sont ouverts à votre nom ; leurs commissions ou abonnements éventuels sont à votre charge, en plus du prix KAAN.']
];
