# KAAN WEBSITE v8 (31/12/2026)

> - nouvelle adresse https://kaandigitalpro.com partout (adresse officielle pour Google, partage, sitemap, robots) ;
> - fichier `CNAME` inclus : il relie le domaine à GitHub, ne jamais le supprimer ;
> - page `404.html` aux couleurs de KAAN ; un lien abîmé par un réseau social ouvre l'accueil.

# KAAN WEBSITE v7 (29/12/2026)

> - 7 modèles masqués en attendant leurs photos : liste `KAAN.hiddenModels` dans `js/data.js` (retirer un code pour réafficher le modèle) ;
> - page « À propos » complète, avec la photo ; CGV et confidentialité complétées (CGV à faire vérifier par un professionnel du droit) ; médiateur retiré jusqu'à l'adhésion ; question « annulation » dans la FAQ ;
> - sites d'exemple : montants des cartes cadeaux, pieds de page, langues sur mobile, menu mobile de RESTO02 et autres défauts de lisibilité corrigés ;
> - image de partage (`assets/img/partage.jpg`) et illustrations allégées.

# KAAN DIGITAL — Site v6 (20/12/2026)

> **v6-3 (28/12/2026)** : photos ajoutées dans `exemples/` pour SAN01, SAN02, SAN03, SPORT01 (complétés), BIEN02 et RESTO02 (complets) ; vignettes de ces 6 modèles refaites ; RESTO02 : « Léna Hamon » devient « Léo Hamon ».

> **v6-2 (28/12/2026)** : bandeau cookies définitif ; la commande est envoyée par e-mail (Web3Forms, secours Formspree), sans paiement en ligne ; lien des cases à cocher remis dans le fil du texte ; statistiques GoatCounter prêtes (`goatcounter` dans `js/data.js`, vide = désactivées).

> **Ajout du 24/12/2026 — deux modèles bien-être (22 modèles) :**
> - **Ambre** (`exemples/BIEN03/`, Maison Soléa, massage et spa) et **Herbier** (`exemples/BIEN04/`, Les Simples, naturopathie) ;
> - `js/data.js` (2 fiches), `js/ui.js` (galerie en arc : autant de cartes que de modèles), `js/pages-main.js` (« Les 22 modèles ») ;
> - vignettes `assets/models/BIEN03*.jpg` et `BIEN04*.jpg`.

> Nouveautés de la v6 :
> - **sites d'exemple à jour** (Atelier v14) dans `exemples/<CODE>/`, avec les photos d'Alain pour BAT01, BEAU01, BIEN01, COM01, CONSEIL01, HEBERG01, RESTO01, SAN01, SAN02, SAN03, SPORT01 ;
> - **cadres photo vides** : « VISUEL À VENIR » en diagonale sur fond neutre (le nom du fichier attendu reste en petit en bas à gauche) ;
> - HEBERG01 : bandeau des langues fixé au-dessus de l'en-tête ; titre plus lisible sur la photo ;
> - **vignettes des modèles** refaites (`assets/models/`) : haut de page en vue ordinateur, avec les photos ; zoom au survol (catalogue et fiche) ;
> - accueil : texte « <sites-pro /> personnalisés… » retiré ; badge « dès 349 € » agrandi dans la police du site (`css/v6.css`) ;
> - mobile : badge sur une ligne, bandeau cookies plus compact.
>
> Depuis la v6-2 : contact, devis et commande partent réellement par e-mail ; seul le paiement en ligne reste absent.
> Ajouter des photos à un exemple : les déposer dans `exemples/<CODE>/images/` (noms exacts), puis demander de refaire les vignettes.

# KAAN DIGITAL — Site v5 (11/12/2026)

> Nouveautés de la v5 (fichier « KAAN_v5_decisions.md ») :
> - **catalogue = les 20 designs** (nom d'ambiance, jamais le code), chacun avec son **site d'exemple** dans `exemples/<CODE>/` (version v12 de l'Atelier, sans Delorme Plomberie, photos allégées) et des **captures réelles** dans `assets/models/` ;
> - **5 formules** sur chaque fiche : Essentiel 349 € (1 à 3 pages, 1 série de corrections, sans 06), Personnalisé 499 € (1 à 5 pages), Complet 699 € (6 à 8 pages, 3 extensions comprises), Clé en main 899 € (site d'exemple + extensions conseillées du design, 05 en option sur devis), Sur mesure (devis) ;
> - **pages en cases à cocher**, noms génériques avec exemples en italique ; Accueil et Contact obligatoires ; Blog et « Notre équipe » retirés ; pages métier tirées des exemples (provisoire) ; l'extension 06 permet de cocher jusqu'à 5 pages de plus (29 € l'une) ;
> - **13 extensions** : nouveaux prix, textes, numérotation (11 = Fil Instagram / Facebook, commandable), emplacement en italique, lien « Voir la notice » ; règles de sélection (case grisée + bulle si la page compatible n'est pas cochée, menu « Intégrer dans ») ; 07 de 1 à 5 langues ; 05 sur devis ; 08, 09, 10, 13 « En construction » (le sélecteur de quantité de la 13 est prêt dans le code) ;
> - page **Extensions** (texte au survol / au toucher) et nouvelle page **Notice explicative** (`#/notice`, ancre par extension `#/notice/03`) ;
> - **Comment ça marche** : textes validés des 4 étapes et de « Notre accompagnement ne s'arrête pas là » (image ¼, texte au survol) ; délai « moins de 21 jours » partout (FAQ, CGV, bandeaux) ; FAQ et CGV mises à jour ;
> - démo Kiné Horizon retirée (remplacée par les sites d'exemple).
>
> Les sites d'exemple seront remplacés domaine par domaine (Atelier v13) : déposer chaque site dans `exemples/<CODE>/`, puis refaire les captures.

# KAAN DIGITAL — Site v4 (05/12/2026)

> Nouveautés de la v4 :
> - **jade** à la place du doré (`css/tokens.css`) ; lignes de code en filigrane retirées (serpent conservé) ;
> - **extensions** selon la grille du 04/12/2026 (`js/data.js`) : 01, 02, 03, 04, 06, 07 et 12 commandables ; 05, 08, 09, 10, 11 et 13 « En construction » (sans case ni lien). La 03 remplace la 01 et la 02. Choix du nombre de pages supplémentaires (1 à 5) et de langues (1 ou 2) ;
> - offre de base : 5 pages + mentions légales + confidentialité (7 pages) ;
> - **formulaires réels** (contact, devis, accès aux démos) : Web3Forms, puis Formspree en secours, sinon une fenêtre avec vos coordonnées et le message à copier. Sans clé : simulation, signalée à l'écran ;
> - **pages légales** rédigées (CGV, mentions, confidentialité) avec des passages surlignés [À COMPLÉTER] ;
> - référencement : `robots.txt`, `sitemap.xml`, adresse canonique, `.nojekyll` pour GitHub Pages.
>
> **À renseigner avant la mise en ligne** :
> 1. `js/data.js`, bloc `KAAN.config` : `email`, `phone`, `whatsapp`, `web3formsKey`, `formspreeId` ;
> 2. adresse du site : https://creatormex.github.io/kaan-digital/ (déjà renseignée ; à changer dans `index.html`, `robots.txt` et `sitemap.xml` avec un nom de domaine) ;
> 3. compléter les passages [À COMPLÉTER] des pages légales (`js/pages-main.js`, fonction `K.pages.legal`) et de la page À propos.

## Historique — v3

> Nouveautés de la v3 :
> - palette bleu nuit et beige avec une touche dorée, en mode clair (beige) et en mode sombre (bleu nuit) ;
> - nouvelle page « À propos » (photo `assets/img/illustrations/alain.jpg`, textes [À COMPLÉTER] dans `js/pages-main.js`) ;
> - « Extensions » et « À propos » dans le menu principal ;
> - pastilles flottantes retirées ;
> - galerie 3D visible dès l'arrivée sur l'accueil, espaces entre sections réduits de moitié ;
> - relief et ombres animées sur les cartes ;
> - images de « Comment ça marche » réduites de moitié ;
> - filigranes des extensions plus visibles.

## Historique v2

> Nouveautés de la v2 :
> - fond clair et lumineux par défaut, avec un mode sombre au choix (bouton soleil/lune mémorisé) ;
> - page « Comment ça marche » refaite : étapes alternées texte/image qui se déroulent au survol, suivi de commande animé jusqu'à « Livré », SEO/GEO illustrés et dépliables, un appel à l'action toutes les 2 sections ;
> - page Extensions : une mini-animation en code par extension, des emplacements d'images en filigrane, des tarifs marqués provisoires ;
> - catalogue : un menu « Filtres » discret, en panneau latéral, avec sous-filtres et pastilles retirables ;
> - images : déposez-les dans `assets/img/illustrations/` avec les noms du fichier « PROMPTS_IMAGES_KAAN_DIGITAL_v2 ».

Site complet en HTML, CSS et JavaScript natifs. Le design s'inspire de la structure de Marketly (Framer) : menu flottant, galerie 3D en arc, cartes de modèles, fiche produit avec récapitulatif fixe, FAQ en accordéon, grand nom en bas de page. Il est habillé aux couleurs de KAAN DIGITAL : graphite doux, acier brossé et jade, avec une touche « développeur ».

## Ouvrir le site

1. Décompressez l'archive en conservant tous les dossiers.
2. Double-cliquez sur `index.html`. Le site fonctionne sans serveur, grâce à des adresses du type `#/sites/kine-horizon`.
3. Pour un test plus représentatif, lancez `python3 -m http.server 8000` dans le dossier, puis ouvrez `http://localhost:8000`.

Les polices (Stack Sans Headline, Instrument Serif, Inter, JetBrains Mono) se chargent depuis Google Fonts : une connexion Internet est donc nécessaire pour les afficher.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Point d'entrée, balises SEO, chargement des styles et scripts |
| `css/tokens.css` | **Couleurs des deux thèmes (clair / sombre)**, polices, tailles : modifier ici pour changer l'identité |
| `css/interactive.css` | Blocs déroulants, emplacements d'images, suivi de commande, bandeaux d'action, menu de filtres |
| `css/ext-anim.css` + `js/ext-anim.js` | Mini-animations des extensions |
| `css/base.css` | Fond (lignes, serpent en filigrane, code), typographie, utilitaires |
| `css/components.css` | Boutons en relief, menu, cartes, galerie 3D, FAQ, formulaires, modales, pied de page |
| `css/pages.css` | Styles propres à chaque page (fiche, commande, démo Kiné Horizon…) |
| `js/data.js` | **Tous les contenus** : modèles, extensions et prix, FAQ, coordonnées, textes SEO/GEO |
| `js/core.js` | État, calculs de prix, icônes, routeur, SEO dynamique |
| `js/ui.js` | En-tête, pied de page, cartes, galerie 3D, modales, bandeau cookies |
| `js/pages-main.js` | Accueil, catalogue, extensions, comment ça marche, FAQ, contact, pages légales |
| `js/pages-shop.js` | Fiche modèle, commande, confirmation, démonstration Kiné Horizon |
| `js/main.js` | Démarrage, navigation, interactions globales |
| `assets/img/` | Logos détourés : versions claires (mode sombre) et `-dark` graphite (mode clair) ; icônes d'onglet |
| `assets/img/illustrations/` | **Vos images d'illustration**, à déposer avec les noms indiqués |
| `assets/models/` | Visuels provisoires des modèles (cartes, ordinateur, mobile), avec filigrane « VISUEL MAQUETTE » |

## À renseigner avant publication (`js/data.js`, bloc `KAAN.config`)

- `email` : adresse e-mail professionnelle.
- `whatsapp` : numéro au format international, sans « + » (ex. 33612345678). Le lien WhatsApp avec message prérempli s'active alors automatiquement.
- Instagram est déjà renseigné : `kaan.digital.pro`.
- `showTestimonials: true` : à activer uniquement quand de vrais avis clients, autorisés, seront disponibles.

## Pages et fonctions

- **Accueil :**
  - accroche et galerie 3D des 9 modèles (défilement de droite à gauche, pause au survol, clic vers la fiche) ;
  - modèles filtrables par activité et « Voir tous nos modèles » ;
  - les 4 étapes et les 4 atouts de KAAN DIGITAL ;
  - tarifs : 499 € d'un côté, extensions de l'autre ;
  - double bande d'extensions avec un bouton central fixe ;
  - FAQ abrégée et bloc contact.
  - La section « Ils nous font confiance » est prête mais **masquée**.
- **Nos sites (catalogue) :**
  - 20 emplacements : 9 modèles disponibles et 11 « Bientôt disponible », non commandables ;
  - recherche, filtres par activité et par style, tri, bouton « Afficher plus de modèles ».
- **Fiche modèle**, à une adresse propre à chaque modèle (`#/sites/kine-horizon`), avec son titre, sa description et ses données structurées pour le référencement :
  - grande capture, description commerciale, « idéal pour… » ;
  - choix des 5 pages, avec alerte en cas de doublon ;
  - mockups ordinateur, tablette et smartphone ;
  - extensions en 3 groupes dépliables ;
  - choix de l'outil de réservation (Cal.com, Calendly, TidyCal) et du paiement (Stripe, PayPal), avec un texte descriptif ;
  - nombre de langues (1 ou 2) ;
  - total et acompte calculés en direct ;
  - récapitulatif fixe à droite et barre de commande en bas sur mobile ;
  - demande de devis ;
  - liens vers le modèle précédent et suivant, et 3 suggestions.
- **Démonstration :**
  - formulaire de 6 questions, avec un consentement marketing facultatif ;
  - **démo de 5 pages pour Kiné Horizon** ;
  - message « en préparation » pour les 8 autres modèles.
- **Commande :**
  - coordonnées (dont SIRET facultatif) ;
  - acompte de 50 % ou paiement intégral ;
  - carte bancaire (Stripe) ou PayPal ;
  - acceptation des CGV ;
  - récapitulatif modifiable.
- **Confirmation :** numéro de commande, détail des choix, montant payé et solde, bouton « Compléter mon questionnaire ».
- **Comment ça marche :**
  - le parcours détaillé et les états de suivi de commande ;
  - le détail SEO et GEO, avec la mention qu'aucun classement n'est garanti ;
  - tout ce qui est inclus dans 499 €, et ce qui se passe après la mise en ligne.
- **Extensions** (page d'information), **FAQ** filtrable par thème, **Contact**, **CGV**, **Mentions légales**, **Confidentialité**, **gestion des cookies** et **page 404**.
- **Partout :** menu fixe, menu mobile, bouton de retour en haut, apparition au défilement, mouvements réduits si l'utilisateur le demande, navigation au clavier.

## Ce qui est SIMULÉ (rien n'est réellement envoyé)

- Paiement en ligne et factures (la commande, elle, est envoyée par e-mail).
- Envoi des formulaires **tant que les clés Web3Forms / Formspree ne sont pas renseignées**.
- E-mails de confirmation, questionnaire Google Forms, suivi Google Sheets.
- Les choix sont seulement gardés dans le navigateur pendant la session.

Les visuels des modèles sont **provisoires**. Ils seront remplacés par de vraies captures responsive.

## Pour une mise en production

- Paiement sécurisé côté serveur (Stripe, PayPal), facturation conforme.
- Suivi des commandes (Google Sheets, Apps Script).
- Pages statiques par modèle avec de vraies adresses (`/sites/kine-horizon`) : aujourd'hui, les pages internes utilisent des adresses `#/…`, que Google indexe mal. Seul l'accueil est dans le sitemap.
- Version vectorielle (SVG) du logo, captures réelles des modèles.
- Rédaction et vérification juridique des CGV, des mentions légales et de la politique de confidentialité.
