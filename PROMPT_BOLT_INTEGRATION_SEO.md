# Prompt Bolt.new — intégration et SEO des ressources SI SAMA

## Mode d’emploi

1. Décompressez `Package_Bolt_SAMA_Ressources_SI.zip`.
2. Importez le dossier `sama-ressources-si` dans Bolt.new au moyen d’un dépôt GitHub, ou restaurez ses fichiers dans StackBlitz puis ouvrez-les dans Bolt. Un ZIP n’est pas une pièce jointe acceptée dans le chat Bolt.
3. Si le code de `samasolutions.fr` est dans un autre dépôt, connectez également ce dépôt ou fournissez à Bolt une branche de travail contenant le site existant. Le package seul ne permet pas de connaître l’architecture, les mentions légales ou l’hébergement du site actuel.
4. Copiez-collez le prompt ci-dessous dans Bolt. Travaillez sur une branche ou une sauvegarde, sans publier automatiquement.
5. Après la prévisualisation et les contrôles, les vrais Payment Links Stripe, les prix, les conditions de vente et la publication restent des étapes de configuration distinctes.

Le même prompt est inclus dans l’archive sous le nom `PROMPT_BOLT_INTEGRATION_SEO.md`.

## Prompt à copier-coller dans Bolt.new

```text
Tu interviens sur l’intégration d’un module React/Vite existant dans le site samasolutions.fr. Tu dois réellement modifier et tester le code, pas seulement fournir des recommandations. Commence par un audit court, présente le plan technique retenu, puis exécute-le sans refonte inutile. Ne publie pas le site et ne déclare aucune intégration externe terminée tant qu’elle n’a pas été effectivement réalisée et vérifiée.

CONTEXTE ET SOURCE DE VÉRITÉ

Le dossier sama-ressources-si contient un catalogue éditorial déjà fonctionnel :
- React, TypeScript, Vite et react-router ;
- un livre Infrastructure SI, trois boîtes à outils et 36 fiches outils ;
- trois boîtes différenciées : décideurs = arbitrer, managers = organiser, équipe IT = exécuter et démontrer ;
- les identifiants stables D01 à D12, M01 à M12 et T01 à T12 ;
- 55 fichiers d’aperçu publics : 48 images WebP et 7 PDF d’extraits, auxquels s’ajoutent 2 logos PNG et 6 polices dans le dossier public ;
- cinq offres : livre, decideurs, managers, equipe-it et coffret ;
- une modale d’aperçu accessible, une recherche et des filtres, une page de commande avec validation de l’e-mail, une page de retour et une page de confidentialité ;
- HashRouter et base Vite relative, choisis pour la portabilité initiale, mais à remplacer pour le SEO.

Le domaine cible est https://samasolutions.fr et le point de montage souhaité est /ressources-si/. Le design marine/orange, les couvertures, le contenu, les parcours, la navigation clavier et le responsive doivent être conservés. N’écrase pas le reste du site existant et ne crée pas un site générique à sa place.

CONTRAINTES IMPÉRATIVES

1. Ne mets jamais une clé secrète Stripe, un mot de passe, un jeton, une clé privée ou un secret dans le JavaScript public, le dépôt, les exemples, les schémas, les tableurs ou la documentation ordinaire.
2. Les Payment Links Stripe publics sont actuellement des chaînes vides dans src/config/stripe.ts. Ne crée et n’invente aucun lien, prix, taux de TVA, disponibilité, avis client, délai de livraison ou preuve de paiement.
3. Conserve le principe Payment Link HTTPS sur buy.stripe.com, l’e-mail validé, locked_prefilled_email et locale=fr. Ne mets pas de numéro de carte dans l’interface.
4. La page de retour ne doit jamais déduire un paiement réussi de l’URL. Conserve un message honnête sur le traitement de la commande. Ne simule ni e-mail envoyé ni livraison automatique.
5. Les 11 documents complets sont volontairement absents du package. Ne les ajoute jamais à public/, au dépôt public, au sitemap ou à une URL devinable. Seuls les extraits marqués Aperçu sont publics.
6. Les exemples chiffrés pédagogiques restent identifiés EXEMPLE. Les seuils et délais des outils sont des conventions internes à adapter, pas des normes universelles.
7. Utilise uniquement ces coordonnées si nécessaire : boubker@samasolutions.fr, https://calendly.com/benycom/boubker et https://www.linkedin.com/in/benaissa-boubker/. N’invente aucune autre adresse, téléphone, raison sociale ou mention légale.
8. N’ajoute pas de publicité, de pixel ou de mesure d’audience sans demande explicite et sans traiter le consentement applicable.
9. N’utilise pas « version finale » ou « version corrigée » dans les textes publics, titres, noms de fichiers ou métadonnées.
10. Si le code du site principal n’est pas disponible, ne prétends pas l’intégrer. Finalise le module autonome, puis liste précisément les informations et accès encore nécessaires.

PHASE 1 — AUDIT ET NON-RÉGRESSION

- Sauvegarde l’état initial ou crée une branche de travail.
- Inspecte l’architecture réelle du site principal, son routeur, son build, ses en-têtes, son hébergement, ses pages légales et sa navigation.
- Lance npm ci, npm run build et npm run lint sur le module avant modification. Corrige uniquement les erreurs pertinentes sans masquer les contrôles.
- Vérifie que les 36 identifiants d’outils, les trois boîtes, les cinq offres, les aperçus et les polices sont toujours présents.
- Relève les éventuels conflits de CSS, de polices, de routes, de base Vite et de fichiers publics avant la fusion.

PHASE 2 — INTÉGRATION SOUS /ressources-si/

Intègre le module sans casser les pages existantes. Ajoute des liens réels dans la navigation et le pied de page du site principal vers l’accueil des ressources, le livre, le catalogue des outils, la méthode et la commande. Ajoute aussi des liens contextuels depuis les pages de services ou contenus existants réellement pertinents ; ne crée pas de fausses pages sources.

Utilise cette structure canonique, sans # ni paramètre obligatoire :
- /ressources-si/
- /ressources-si/livre
- /ressources-si/boites/decideurs
- /ressources-si/boites/managers
- /ressources-si/boites/equipe-it
- /ressources-si/outils
- /ressources-si/outils/D01, et ainsi de suite pour les 36 identifiants en majuscules
- /ressources-si/methode
- /ressources-si/commande
- /ressources-si/confidentialite
- /ressources-si/retour-commande, technique et noindex
- une vraie page 404, noindex et hors sitemap.

Migre HashRouter vers BrowserRouter. Choisis l’implémentation adaptée à l’architecture constatée :
- application autonome montée dans /ressources-si/ : base Vite, basename du routeur, chemins d’assets et réécritures cohérents avec ce sous-dossier ;
- module fusionné dans l’application principale : routes absolues sous /ressources-si/, sans double basename ni double préfixe.

Conserve un helper unique pour les assets si utile. Toutes les images, polices et previews doivent fonctionner en navigation interne, en accès direct et après actualisation. Configure les réécritures SPA nécessaires sur l’hébergeur réel, sans ajouter au hasard des configurations Netlify, Apache ou Nginx incompatibles.

Les paramètres ?produit=livre, ?produit=decideurs, ?produit=managers, ?produit=equipe-it et ?produit=coffret doivent continuer à présélectionner la bonne offre. Leur URL canonique reste /ressources-si/commande afin d’éviter les doublons.

Assure la continuité des anciens liens :
- /ressources-si/#/livre vers /ressources-si/livre ;
- /ressources-si/#/outils/D01 vers /ressources-si/outils/D01 ;
- /ressources-si/#/commande?produit=coffret vers /ressources-si/commande?produit=coffret ;
- et toutes les autres anciennes routes connues.

Comme un fragment # n’est pas envoyé au serveur, ajoute côté client une redirection des anciens fragments avant ou au démarrage de l’application, avec location.replace et conservation des paramètres utiles. Une règle serveur seule ne suffit pas. Évite toute boucle de redirection.

PHASE 3 — CONTENU HTML INDEXABLE ET PRÉRENDU

Ne te contente pas de document.title modifié après exécution JavaScript. Mets en place un prérendu ou une génération statique compatible avec le projet afin que chaque URL canonique renvoie un HTML contenant directement :
- son title unique ;
- sa meta description unique ;
- sa canonical absolue ;
- ses balises Open Graph et Twitter ;
- son H1 et le contenu textuel principal ;
- ses données structurées JSON-LD pertinentes ;
- ses liens internes crawlables.

Prégénère les 45 URL indexables : accueil du module, livre, trois boîtes, catalogue des outils, 36 fiches outils, méthode, commande et confidentialité. Exclus retour-commande, la 404 et toute URL privée ou non canonique. Le prérendu ne doit pas figer ni supprimer la recherche, les filtres, la modale, la sélection d’offre ou les autres interactions React.

Utilise des URL canoniques absolues sur https://samasolutions.fr, sans slash final pour les pages intérieures, avec /ressources-si/ pour la racine du module. Une seule version d’URL doit être canonique. Les pages inconnues doivent renvoyer un vrai statut 404 si l’hébergement le permet, sans canonical vers l’accueil.

PHASE 4 — MÉTADONNÉES SEO

Utilise les propositions suivantes comme base éditoriale. Ajuste la longueur sans changer les faits ni ajouter de promesse commerciale non validée.

| Page | Title proposé | Meta description proposée |
|---|---|---|
| Accueil ressources | Infrastructure SI : livre et boîtes à outils \| SAMA Solutions | Découvrez le livre Infrastructure SI et les 36 outils SAMA Solutions pour décideurs, managers et équipes IT : pilotage, sécurité, continuité et exploitation. |
| Livre | Livre Infrastructure SI pour PME et startups \| SAMA Solutions | Un guide de 125 pages pour concevoir, sécuriser et piloter l’infrastructure SI des PME et startups : 15 chapitres, 5 annexes et 45 schémas. |
| Décideurs | Boîte à outils Pilotage SI pour décideurs \| SAMA Solutions | 12 outils pour arbitrer les risques, les investissements et la résilience du SI, avec guide Word et PDF, classeur Excel et parcours pratiques. |
| Managers | Boîte à outils Opérations SI pour managers \| SAMA Solutions | 12 outils pour organiser le service, les équipes et les changements SI, avec guide Word et PDF, classeur Excel et parcours opérationnels. |
| Équipe IT | Boîte à outils Exploitation SI pour équipe IT \| SAMA Solutions | 12 outils pour exploiter, contrôler, restaurer et documenter le SI, avec guide Word et PDF, classeur Excel et preuves consultables. |
| Catalogue | 36 outils pour piloter et exploiter votre SI \| SAMA Solutions | Recherchez parmi 36 fiches pratiques pour décideurs, managers et équipes IT : déclencheurs, étapes, résultats, preuves, indicateurs et contrôles. |
| Méthode | Méthode de déploiement des outils SI \| SAMA Solutions | Une méthode commune pour préparer, exécuter et clôturer les outils SI, avec responsabilités, preuves et déploiement progressif à 30, 60 et 90 jours. |
| Commande | Commander le livre et les outils SI \| SAMA Solutions | Choisissez le livre Infrastructure SI, une boîte à outils ou le coffret complet, consultez les aperçus publics et accédez au paiement Stripe configuré. |
| Confidentialité | Confidentialité des ressources SI \| SAMA Solutions | Comprenez comment l’interface traite l’adresse e-mail de commande, le paiement Stripe, les extraits publics et les demandes de contact. |

Pour chaque fiche outil :
- construis un title spécifique à partir du titre réel et de l’identifiant, par exemple « [Titre de l’outil] ([ID]) | SAMA Solutions », raccourci proprement si nécessaire ;
- rédige une description unique à partir de purpose, trigger et outputs réellement présents dans les données, sans bourrage de mots-clés ;
- conserve un H1 unique, l’identifiant visible, la boîte d’appartenance et des liens vers les outils associés ;
- crée une entrée canonical propre en majuscules et redirige les variantes minuscules vers cette URL si elles sont acceptées ;
- n’utilise jamais la même description générique sur les 36 pages.

Ajoute pour chaque page indexable :
- og:title, og:description, og:url, og:type, og:locale=fr_FR et og:image en URL absolue ;
- twitter:card=summary_large_image et les balises Twitter cohérentes ;
- une image sociale dédiée de 1200 × 630 pixels, créée à partir du logo et des couvertures existants, sans faux témoignage ni faux prix ; une image par grande rubrique suffit, avec une image par défaut pour les fiches ;
- des textes alternatifs descriptifs pour les images informatives et alt vide pour les décorations ;
- des dimensions d’images et un chargement différé hors contenu principal pour limiter les décalages de mise en page.

PHASE 5 — DONNÉES STRUCTURÉES, SITEMAP ET ROBOTS

Ajoute uniquement des données structurées qui correspondent au contenu visible et aux faits connus :
- Organization pour SAMA Solutions, avec URL et logo réels ;
- WebSite et WebPage lorsque pertinents ;
- BreadcrumbList en cohérence avec un fil d’Ariane visible sur le livre, les boîtes, le catalogue et les fiches ;
- Book pour le livre, avec titre, langue française et auteur/éditeur seulement si ces informations sont confirmées ;
- ItemList pour le catalogue et les listes réellement affichées ;
- Article ou TechArticle pour une fiche outil si cela décrit fidèlement son contenu.

N’ajoute pas de Product/Offer avec prix, devise, disponibilité ou note tant que ces informations ne sont pas réellement configurées. N’invente ni date de publication, ni auteur, ni aggregateRating, ni review, ni FAQ invisible. Le JSON-LD doit être présent dans le HTML prérendu et validé sur un échantillon représentatif.

Génère :
- /sitemap.xml, ou le sitemap du site principal mis à jour sans supprimer ses URL existantes, avec uniquement les 45 URL canoniques indexables du module et les autres URL réellement publiques du site ;
- /robots.txt cohérent avec le domaine et l’adresse du sitemap ;
- noindex,follow sur /ressources-si/retour-commande et la page 404 ;
- aucune consigne robots qui empêche d’explorer les CSS, JS, polices et images nécessaires au rendu.

Ne mets pas lastmod au hasard : utilise une date réelle de modification du contenu ou oms cette balise. Ne liste ni PDF complets privés, ni URL avec #, ni variantes ?produit= dans le sitemap.

PHASE 6 — MAQUILLAGE SEO ET QUALITÉ DES PAGES

- Conserve un contenu substantiel et utile ; n’ajoute pas de paragraphes génériques uniquement pour le SEO.
- Vérifie un H1 unique et une hiérarchie de titres logique sur chaque type de page.
- Ajoute un fil d’Ariane discret et responsive où indiqué, sans dénaturer le design.
- Renforce les liens entre livre, boîtes, méthode, outils associés et commande avec des ancres explicites.
- Préserve la recherche accent-insensible, les filtres, les états vides, les liens d’aperçu et les libellés accessibles.
- Préserve le piège de focus, Échap, les flèches, le zoom, la restauration du focus, le lien d’évitement et prefers-reduced-motion.
- Vérifie les contrastes, le focus visible, la navigation clavier et l’absence de débordement horizontal à 375, 768, 1024 et 1440 pixels.
- Optimise les polices et images sans casser les chemins du sous-dossier. Ne remplace pas les couvertures réelles par des placeholders.

PHASE 7 — STRIPE ET COMMANDE, SANS FAUSSE CONFIGURATION

- Conserve les cinq Payment Links vides tant que les vrais liens publics ne sont pas fournis.
- En l’absence de lien, l’interface doit expliquer clairement que la commande en ligne n’est pas encore configurée et proposer le contact autorisé, sans laisser croire à une redirection imminente.
- Ne demande pas de clé secrète dans le chat et n’en crée aucune. Si une future automatisation est demandée, elle devra utiliser un backend, un webhook avec vérification de signature et des secrets dans les variables d’environnement du serveur ; ce n’est pas le périmètre de cette intégration.
- Ne change pas les offres, ne fixe pas les prix et ne présente pas la livraison manuelle comme automatique.
- Vérifie les états e-mail vide, e-mail invalide et e-mail valide sans Payment Link. Si de vrais liens sont ensuite configurés, vérifie l’encodage de l’e-mail, le domaine buy.stripe.com, le refus d’un domaine étranger et l’URL de retour, sans effectuer de paiement réel non demandé.

PHASE 8 — CONTRÔLES D’ACCEPTATION ET RESTITUTION

Exécute et documente les contrôles suivants :
1. npm ci, npm run lint et npm run build réussissent sur le projet intégré.
2. Les 36 fiches D01–D12, M01–M12 et T01–T12 existent, s’ouvrent par leur URL propre, survivent à une actualisation et ont des métadonnées uniques.
3. Les 45 URL indexables sont prérendues ; le HTML source d’un accès direct contient le title, la description, la canonical, le H1 et le contenu principal, pas seulement une div vide.
4. Le sitemap contient les 45 URL canoniques du module, sans #, retour-commande, 404, doublon ?produit= ni document privé.
5. Tous les anciens liens avec # testés aboutissent à la bonne nouvelle URL, y compris la sélection du coffret, sans boucle.
6. Les couvertures, 48 WebP d’aperçu, 7 PDF d’extraits, logos et polices répondent sans 404 depuis le sous-dossier.
7. Recherche, filtres, modale clavier, zoom, pagination, cinq offres et paramètres produit fonctionnent toujours.
8. Aucun secret, document complet, chemin local /mnt/ ou /tmp/, prix inventé ou faux statut de paiement n’est présent.
9. Aucune erreur console, ressource HTTP en échec ou débordement horizontal n’apparaît sur les parcours principaux aux quatre largeurs demandées.
10. Les titres, descriptions, canonicals, Open Graph et JSON-LD sont contrôlés dans le HTML prérendu, pas uniquement dans le DOM après hydration.

Termine par un rapport concis : architecture retenue, fichiers modifiés, routes générées, résultats des tests, points restant à configurer manuellement. Distingue clairement ce qui est réalisé, ce qui est simulé — rien ne doit être simulé ici — et ce qui est bloqué par un accès ou une information manquante. Ne dis pas que le site est publié, que Stripe est actif ou que Search Console est configuré si ce n’est pas le cas.

APRÈS PUBLICATION — ACTIONS HUMAINES À PRÉVOIR, SANS LES SIMULER

- Vérifier les vraies URL publiques, les certificats, les réécritures, les canonicals et les statuts HTTP.
- Tester un paiement avec le processus Stripe validé par le propriétaire, puis la livraison réelle des bons documents.
- Créer ou valider la propriété Google Search Console, envoyer le sitemap et inspecter un échantillon : accueil, livre, chaque boîte, catalogue et quelques fiches.
- Contrôler l’indexation et les erreurs d’exploration après publication, puis ajuster à partir des données réelles.
- Harmoniser mentions légales, confidentialité, conditions de vente, prix et TVA avant l’ouverture commerciale.
```
