/* =========================================================================
   KAAN DIGITAL — Données du site (modèles, extensions, FAQ, coordonnées)
   Tout le contenu modifiable se trouve ici.
   ========================================================================= */
window.KAAN = window.KAAN || {};

KAAN.config = {
  brand: 'KAAN DIGITAL',
  basePrice: 499,
  depositRate: 0.5,
  delay: '7 à 14 jours ouvrés',
  warranty: '30 jours',
  responseTime: 'Nous vous répondons généralement sous 24 à 48 h ouvrées.',
  // Coordonnées : à renseigner (ne pas inventer)
  email: 'kaan.digital.pro@gmail.com',
  whatsapp: '529861036693',  // numéro jamais affiché en clair : seulement le bouton « Contact via WhatsApp »
  phone: '+52 986 103 6693',  // affiché discrètement dans les mentions légales uniquement
  // Formulaires réels (v4) : sans clé, les formulaires restent en SIMULATION
  web3formsKey: '',          // clé d'accès Web3Forms (gratuit, 250 envois / mois)
  formspreeId: '',           // identifiant Formspree de secours (ex. xabcdwxy), utilisé si Web3Forms échoue ou atteint sa limite
  instagram: 'https://www.instagram.com/kaan.digital.pro/',
  instagramHandle: 'kaan.digital.pro',
  // Section « Ils nous font confiance » : masquée tant qu'il n'y a pas de vrais avis
  showTestimonials: false,
  catalogPageSize: 12
};

/* ---------- Modèles ---------- */
const PAGE_OPTIONS = ['Tarifs', 'Témoignages', 'FAQ', 'Notre équipe', 'Réalisations', 'Galerie', 'Blog', 'Nos engagements', 'Prestations', 'À propos'];

KAAN.models = [
  {
    id: 'instant-gourmand', name: 'L’Instant Gourmand', profession: 'Restaurant gastronomique', category: 'Restauration', style: 'Premium', added: 3,
    tone: '#efe2cf', accent: '#88563a',
    short: 'Une vitrine raffinée qui met vos plats, votre ambiance et vos réservations à l’honneur.',
    description: 'L’Instant Gourmand est pensé pour les tables qui veulent transmettre une émotion avant même la première bouchée. Grandes photos, carte claire et mise en avant de votre histoire : vos futurs clients découvrent votre univers et savent immédiatement comment réserver.',
    pages: ['Accueil', 'La carte', 'Notre histoire', 'Galerie', 'Contact'],
    fits: ['Restaurant', 'Bistrot', 'Traiteur', 'Chef à domicile']
  },
  {
    id: 'aquapro-plomberie', name: 'AquaPro Plomberie', profession: 'Artisan plombier', category: 'Artisanat', style: 'Moderne', added: 7,
    tone: '#e3edf8', accent: '#235d9c',
    short: 'Un site clair et rassurant pour présenter vos interventions et obtenir des demandes de devis.',
    description: 'AquaPro Plomberie va droit au but : vos prestations, votre zone d’intervention et un accès immédiat au téléphone ou au devis. Un design net qui inspire confiance, idéal pour transformer une recherche urgente sur mobile en appel.',
    pages: ['Accueil', 'Prestations', 'Réalisations', 'À propos', 'Contact'],
    fits: ['Plombier', 'Chauffagiste', 'Dépannage', 'Climatisation']
  },
  {
    id: 'kine-horizon', name: 'Kiné Horizon', profession: 'Kinésithérapeute', category: 'Santé', style: 'Minimaliste', added: 9,
    tone: '#e3f2ec', accent: '#206b62',
    short: 'Une présence digitale apaisante pour informer vos patients et présenter votre cabinet.',
    description: 'Kiné Horizon offre une présence en ligne apaisante et professionnelle. Vos patients trouvent en quelques secondes vos spécialités, votre cabinet, vos conseils et vos coordonnées. La structure claire facilite aussi la compréhension de votre activité par Google et par les moteurs de recherche à base d’IA.',
    pages: ['Accueil', 'Le cabinet', 'Nos soins', 'Conseils', 'Contact'],
    fits: ['Kinésithérapeute', 'Ostéopathe', 'Professionnel de santé', 'Podologue']
  },
  {
    id: 'atelier-du-bois', name: 'L’Atelier du Bois', profession: 'Artisan charpentier', category: 'Artisanat', style: 'Élégant', added: 4,
    tone: '#efe4d2', accent: '#8a5b33',
    short: 'Mettez en avant votre savoir-faire et vos réalisations avec une présentation authentique.',
    description: 'L’Atelier du Bois valorise le geste et la matière. Vos chantiers deviennent votre meilleure carte de visite grâce à de grandes galeries de réalisations, une présentation de votre savoir-faire et un parcours simple vers la demande de devis.',
    pages: ['Accueil', 'Savoir-faire', 'Réalisations', 'Notre atelier', 'Contact'],
    fits: ['Charpentier', 'Menuisier', 'Ébéniste', 'Couvreur']
  },
  {
    id: 'equilibre-yoga', name: 'Équilibre Yoga', profession: 'Studio de yoga', category: 'Bien-être', style: 'Minimaliste', added: 6,
    tone: '#ece7f5', accent: '#755da2',
    short: 'Un univers doux et lumineux pour présenter vos cours et votre philosophie.',
    description: 'Équilibre Yoga crée une atmosphère calme dès la première seconde. Cours, planning et philosophie du studio sont présentés avec légèreté, pour donner envie de dérouler son tapis et de réserver une première séance.',
    pages: ['Accueil', 'Les cours', 'Planning', 'Le studio', 'Contact'],
    fits: ['Yoga', 'Pilates', 'Méditation', 'Sophrologie']
  },
  {
    id: 'essence-du-soin', name: 'L’Essence du Soin', profession: 'Massage et bien-être', category: 'Bien-être', style: 'Premium', added: 8,
    tone: '#f6e7e2', accent: '#af7165',
    short: 'Une expérience élégante et sensible pour révéler l’univers de vos soins.',
    description: 'L’Essence du Soin traduit en ligne la douceur de votre cabine. Une carte des soins lisible, des tarifs clairs et un univers raffiné qui se prête parfaitement à la vente de cartes cadeaux ou à la réservation en ligne.',
    pages: ['Accueil', 'Les soins', 'Tarifs', 'À propos', 'Contact'],
    fits: ['Massage', 'Spa', 'Institut de beauté', 'Praticien bien-être']
  },
  {
    id: 'atelier-coiffure', name: 'L’Atelier Coiffure', profession: 'Salon de coiffure', category: 'Beauté', style: 'Créatif', added: 5,
    tone: '#f1e8e2', accent: '#81594e',
    short: 'Présentez vos prestations et inspirations dans un écrin contemporain.',
    description: 'L’Atelier Coiffure met vos créations en lumière avec une galerie inspirante, des prestations bien rangées et une prise de rendez-vous accessible partout sur le site. Un style contemporain qui reflète le soin que vous portez à chaque client.',
    pages: ['Accueil', 'Prestations', 'Galerie', 'Le salon', 'Contact'],
    fits: ['Coiffeur', 'Barbier', 'Coloriste', 'Onglerie']
  },
  {
    id: 'batef-elec', name: 'Batef Elec', profession: 'Électricien', category: 'Artisanat', style: 'Moderne', added: 2,
    tone: '#e9ebf0', accent: '#3f5069',
    short: 'Une communication efficace pour mettre en confiance vos clients et détailler vos services.',
    description: 'Batef Elec présente vos services avec précision : installation, rénovation, dépannage, domotique. Vos engagements et certifications sont mis en avant pour rassurer, et chaque page guide naturellement vers la demande de devis.',
    pages: ['Accueil', 'Services', 'Réalisations', 'Nos engagements', 'Contact'],
    fits: ['Électricien', 'Domotique', 'Installation', 'Bornes de recharge']
  },
  {
    id: 'escale-des-pins', name: 'L’Escale des Pins', profession: 'Maison d’hôtes', category: 'Tourisme', style: 'Élégant', added: 1,
    tone: '#e5efe3', accent: '#607b50',
    short: 'Faites découvrir votre hébergement et donnez envie de réserver un séjour.',
    description: 'L’Escale des Pins invite au voyage. Chambres, environs et galerie photo racontent l’expérience de séjour que vous proposez, et la réservation directe vous aide à dépendre un peu moins des plateformes.',
    pages: ['Accueil', 'Les chambres', 'Les environs', 'Galerie', 'Contact'],
    fits: ['Maison d’hôtes', 'Gîte', 'Location saisonnière', 'Petit hôtel']
  }
].map((m, i) => Object.assign(m, { available: true, rank: i + 1, pageOptions: [...new Set([...m.pages, ...PAGE_OPTIONS])] }));

[
  ['studio-aurora', 'Studio Aurora', 'Photographe', 'Créatif', 'Minimaliste'],
  ['casa-verde', 'Casa Verde', 'Paysagiste', 'Artisanat', 'Élégant'],
  ['atelier-flora', 'Atelier Flora', 'Fleuriste', 'Commerce', 'Créatif'],
  ['nova-coaching', 'Nova Coaching', 'Coach professionnel', 'Services', 'Moderne'],
  ['horizon-auto', 'Horizon Auto', 'Garage automobile', 'Services', 'Moderne'],
  ['escale-voyages', 'Escale Voyages', 'Agence de voyages', 'Tourisme', 'Premium'],
  ['cabinet-nova', 'Cabinet Nova', 'Consultant', 'Services', 'Minimaliste'],
  ['le-fourneau', 'Le Fourneau', 'Boulangerie', 'Commerce', 'Élégant'],
  ['canin-complice', 'Canin Complice', 'Éducateur canin', 'Services', 'Créatif'],
  ['studio-mouvement', 'Studio Mouvement', 'Salle de sport', 'Bien-être', 'Moderne'],
  ['maison-ceramique', 'Maison Céramique', 'Artisan céramiste', 'Créatif', 'Premium']
].forEach((x, i) => KAAN.models.push({
  id: x[0], name: x[1], profession: x[2], category: x[3], style: x[4], added: 0,
  short: 'Un nouveau modèle pensé pour votre activité arrive bientôt.',
  description: '', pages: [], fits: [], available: false, rank: 10 + i
}));

/* ---------- Extensions (grille du 04/12/2026 ; disponibilités décidées le 05/12/2026) ----------
   soon: true  = « En construction » : affichée, non commandable (pas de case, pas de lien).
   label       = texte de prix affiché quand ce n'est pas un simple « +X € ». */
KAAN.extGroups = ['Paiement et réservation', 'Contenu et design', 'Fonctionnalités supplémentaires'];

KAAN.providers = {
  booking: [
    { id: 'calcom', name: 'Cal.com', text: 'Notre solution standard : formule gratuite, agenda synchronisé, jusqu’à 5 types de rendez-vous. Compte à votre nom.' },
    { id: 'calendly', name: 'Calendly', text: 'Possible si vous l’utilisez déjà. La formule gratuite permet un seul type de rendez-vous.' },
    { id: 'tidycal', name: 'TidyCal', text: 'Possible si vous l’utilisez déjà, avec les limites de votre formule.' }
  ],
  payment: [
    { id: 'stripe', name: 'Stripe', text: 'Liens de paiement Stripe sur une page sécurisée : carte bancaire, Apple Pay ou Google Pay selon la configuration. Sans abonnement ; commission Stripe indicative de 1,5 % + 0,25 € par paiement par carte européenne standard. Compte Stripe à votre nom.' }
  ]
};

KAAN.extensions = [
  { id: 'booking', num: '01', name: 'Réservation en ligne', price: 59, icon: 'calendar', group: 'Paiement et réservation', provider: 'booking',
    description: 'Cal.com en formule gratuite (ou Calendly / TidyCal si vous les utilisez déjà) : agenda synchronisé, jusqu’à 5 types de rendez-vous, règles de réservation et d’annulation, intégration dans votre site et tests. Sans commission sur les réservations.' },
  { id: 'payment', num: '02', name: 'Paiement en ligne simple', price: 69, icon: 'card', group: 'Paiement et réservation', provider: 'payment',
    description: 'Jusqu’à 5 liens de paiement Stripe : prestations, achats unitaires ou acomptes fixes, sur une page sécurisée. Hors panier, stocks et abonnements. Commission Stripe à votre charge.' },
  { id: 'bookingpay', num: '03', name: 'Réservation avec paiement ou acompte', price: 109, icon: 'calendar-check', group: 'Paiement et réservation', provider: 'both',
    description: 'Cal.com + Stripe : jusqu’à 5 prestations réservables avec paiement intégral ou acompte fixe, règles d’annulation et de remboursement, tests. Remplace les extensions 01 et 02 (19 € d’économie).' },
  { id: 'gift', num: '04', name: 'Carte cadeau numérique', price: 59, icon: 'gift', group: 'Paiement et réservation',
    description: 'Avec Gift Up! et Stripe : vos clients choisissent un montant ou une prestation, ajoutent un message et paient ; le bénéficiaire reçoit une carte avec un code unique. Sans abonnement ; frais indicatifs d’environ 4,99 % + 0,25 € par carte vendue, à votre charge.' },
  { id: 'shop', num: '05', name: 'Boutique e-commerce complète', price: null, label: 'Sur devis', soon: true, icon: 'bag', group: 'Paiement et réservation',
    description: 'Catalogue, panier, commandes, paiement sécurisé, stocks et livraison.' },
  { id: 'page', num: '06', name: 'Page supplémentaire simple', price: 19, unit: 'page', icon: 'file', group: 'Contenu et design',
    description: 'Une autre page du modèle ou une page personnalisée : sections, textes et images, ajout au menu, référencement de base.' },
  { id: 'language', num: '07', name: 'Langue supplémentaire', price: 29, unit: 'langue', icon: 'globe', group: 'Contenu et design', max: 2,
    description: 'De vraies pages traduites avec leur propre adresse (/en/, /es/…), un sélecteur de langue et un référencement adapté. Deux langues supplémentaires au maximum ; traductions assistées par IA, à relire et valider par vos soins.' },
  { id: 'gallery', num: '08', name: 'Galerie filtrable / portfolio', price: 49, soon: true, icon: 'images', group: 'Contenu et design',
    description: 'Vos photos classées par catégories filtrables, en grille, en mosaïque ou en portfolio détaillé, avec agrandissement au clic.' },
  { id: 'blog', num: '09', name: 'Blog professionnel', price: 59, label: 'À partir de 59 €', soon: true, icon: 'pen', group: 'Contenu et design',
    description: 'Une page Blog en liste ou en grille, et une page par article avec sa propre adresse.' },
  { id: 'newsletter', num: '10', name: 'Inscription à la newsletter', price: 39, soon: true, icon: 'mail', group: 'Fonctionnalités supplémentaires',
    description: 'Formulaire d’inscription Brevo (pied de page, fenêtre ou section), avec consentement et double confirmation.' },
  { id: 'automation', num: '11', name: 'Newsletter automatisée simple', price: null, label: 'Prix à définir', soon: true, icon: 'send', group: 'Fonctionnalités supplémentaires',
    description: 'Courte séquence automatique : bienvenue, présentation de vos services, offres.' },
  { id: 'form', num: '12', name: 'Formulaire avancé', price: 49, icon: 'list', group: 'Fonctionnalités supplémentaires',
    description: 'Un formulaire Tally (gratuit) intégré à votre site : questions conditionnelles, choix multiples, listes et pièces jointes si nécessaire, par exemple pour une demande de devis détaillée.' },
  { id: 'catalog', num: '13', name: 'Catalogue de produits sans paiement', price: 69, label: 'À partir de 69 €', soon: true, icon: 'grid', group: 'Fonctionnalités supplémentaires',
    description: 'Vos produits avec photo, description, catégories, filtres, prix facultatif et bouton « Demander un devis », sans panier ni paiement.' }
];
KAAN.extPrice = e => e.label || ('+' + e.price + ' €' + (e.unit ? ' / ' + e.unit : ''));

/* ---------- Ce qui est inclus dans 499 € ---------- */
KAAN.included = [
  'Choix du modèle dans le catalogue', '5 pages au choix parmi celles du modèle', 'Design responsive : ordinateur, tablette, mobile',
  'Personnalisation des couleurs, textes, images et logo', 'Ajout, suppression ou réorganisation raisonnable des sections',
  'Formulaire de contact', 'Boutons téléphone et e-mail', 'Liens vers vos réseaux sociaux', 'Carte Google Maps ou OpenStreetMap', 'Galerie photos simple',
  'Présentation des prestations et tarifs', 'Témoignages clients et FAQ simples', 'Optimisation SEO et GEO à la création',
  'Mentions légales et confidentialité en plus des 5 pages (7 pages au total)', 'Mise en ligne', 'Deux séries de corrections', 'Garantie technique de 30 jours'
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
  ['tag', 'Un prix clair et accessible', 'Votre site professionnel personnalisé à 499 €. Un prix transparent, sans mauvaise surprise.'],
  ['brush', 'Une vraie personnalisation', 'Vous choisissez un design, nous créons votre site à votre image : couleurs, contenus, sections.'],
  ['search', 'SEO et GEO dès la création', 'Une optimisation sérieuse pour Google, Bing et les moteurs à base d’IA, dès le premier jour.'],
  ['user', 'Un accompagnement humain', 'Une personne qui vous répond, deux séries de corrections et 30 jours de garantie technique.']
];

KAAN.steps = [
  ['Choisissez votre site', 'Explorez nos modèles et choisissez le design qui correspond à votre activité.'],
  ['Personnalisez votre commande', 'Sélectionnez vos cinq pages et les extensions utiles. Le prix se calcule en direct.'],
  ['Nous créons votre site', 'Après l’acompte et la réception de vos éléments, nous adaptons le site. Deux séries de corrections incluses.'],
  ['Validez et publiez', 'Vous validez, réglez le solde et nous mettons votre site en ligne. Garantie technique de 30 jours.']
];

/* ---------- FAQ ---------- */
KAAN.faqs = [
  ['Tarifs', 'Quel est le prix d’un site KAAN DIGITAL ?', 'Tous nos modèles sont proposés à 499 €, avec la personnalisation et jusqu’à cinq pages incluses. Les extensions facultatives s’ajoutent au prix de base.'],
  ['Tarifs', 'Dois-je payer la totalité dès la commande ?', 'Non. Vous réglez un acompte de 50 % à la commande, puis le solde après votre validation finale et avant la mise en ligne. Un paiement intégral à la commande reste possible sur demande.'],
  ['Tarifs', 'Y a-t-il des frais récurrents ?', 'Le prix de création ne comprend pas le nom de domaine, l’hébergement ni les abonnements éventuels à des services tiers (réservation, paiement…). Ces frais sont distincts et vous sont présentés clairement.'],
  ['Personnalisation', 'Puis-je modifier la disposition du modèle ?', 'Oui. Nous pouvons ajouter, supprimer ou réorganiser des sections et adapter certains composants, en conservant l’identité générale du modèle. Une refonte complète ou un développement spécifique relève d’un devis.'],
  ['Personnalisation', 'Combien de séries de corrections sont incluses ?', 'Deux séries de corrections regroupées sont incluses après la première proposition personnalisée.'],
  ['Création', 'Combien de temps faut-il pour créer mon site ?', 'En général 7 à 14 jours ouvrés à compter de la réception de tous les éléments nécessaires. Le délai peut varier selon les extensions choisies.'],
  ['Création', 'Quels éléments dois-je fournir ?', 'Après la commande, vous recevez un questionnaire organisé par page. Logo, photos et fichiers volumineux sont à transmettre par e-mail.'],
  ['Référencement', 'Mon site sera-t-il optimisé pour Google et les IA ?', 'Oui : nous travaillons dès la création les aspects techniques et éditoriaux du SEO et la lisibilité pour les moteurs à base d’IA. Aucun positionnement ni aucune citation ne peuvent toutefois être garantis.'],
  ['Hébergement', 'Suis-je obligé de passer par votre hébergement ?', 'Non. Vous pouvez choisir votre hébergeur. Nous nous occupons de l’enregistrement et de la configuration technique du nom de domaine, qui reste à votre nom.'],
  ['Livraison', 'Suis-je propriétaire de mon site ?', 'Après paiement intégral, vous disposez des droits sur le site conformément au contrat. Les fichiers vous sont transmis gratuitement sur demande, sous réserve des licences tierces.'],
  ['Livraison', 'Et si un bug apparaît après la mise en ligne ?', 'Une garantie technique de 30 jours couvre les dysfonctionnements liés à notre réalisation. Ensuite, l’assistance par e-mail reste gratuite pour les questions simples ; les modifications sont facturées ponctuellement, sans forfait mensuel.'],
  ['Extensions', 'Puis-je ajouter des options après la commande ?', 'Oui, de préférence avant ou pendant la première série de corrections. Une demande plus tardive est étudiée au cas par cas, avec confirmation du prix et du délai.']
];

/* ---------- Démo Kiné Horizon ---------- */
KAAN.demo = {
  pages: [['accueil', 'Accueil'], ['cabinet', 'Le cabinet'], ['soins', 'Nos soins'], ['conseils', 'Conseils'], ['contact', 'Contact']]
};
