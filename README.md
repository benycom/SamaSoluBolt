# Ressources Infrastructure SI — SAMA Solutions

Base autonome du catalogue SAMA à intégrer sous `https://samasolutions.fr/ressources-si/`.

Le projet contient le livre, les trois boîtes à outils, les 36 fiches, les aperçus publics, la commande configurable par Payment Links Stripe et le prompt demandant à Bolt l’intégration ainsi que la migration SEO.

## Importer dans Bolt.new

Un ZIP ne peut pas être joint directement au chat Bolt. Deux méthodes sont possibles :

### Option A — GitHub, recommandée

1. Décompresser l’archive.
2. Placer le contenu du dossier `sama-ressources-si` à la racine d’un dépôt GitHub non vide.
3. Dans Bolt, choisir l’import depuis GitHub et sélectionner ce dépôt.
4. Coller ensuite le contenu de `PROMPT_BOLT_INTEGRATION_SEO.md` dans le chat.

Documentation Bolt : https://support.bolt.new/integrations/git

### Option B — Restauration par StackBlitz

1. Créer un projet vide dans StackBlitz.
2. Supprimer ses fichiers d’exemple.
3. Décompresser l’archive et glisser les fichiers du dossier `sama-ressources-si` dans l’IDE.
4. Enregistrer, puis choisir « Open in bolt.new | AI ».

Documentation Bolt : https://support.bolt.new/managing-projects/rollback-backup

Pour fusionner le module avec le site existant, Bolt doit aussi disposer du code de `samasolutions.fr` ou de son dépôt. Le package seul ne contient pas le site principal et ne permet pas de deviner son architecture ou son hébergement.

## Exécution locale

Prérequis : Node.js compatible avec Vite 7, par exemple Node 20.19+ ou 22.12+.

```bash
npm ci
npm run dev
```

Contrôles de production :

```bash
npm run lint
npm run build
npm run preview
```

## Contenu public

- 48 images WebP d’aperçu et 7 PDF d’extraits, soit 55 fichiers d’aperçu ;
- 2 logos PNG et 6 polices locales ;
- les pages d’accueil, livre, boîtes, outils, méthode, commande, retour et confidentialité ;
- les cinq offres `livre`, `decideurs`, `managers`, `equipe-it` et `coffret` ;
- les 36 identifiants stables D01–D12, M01–M12 et T01–T12.

Les 11 documents complets ne sont pas inclus et ne doivent pas être copiés dans `public/`. Seuls les extraits marqués « Aperçu » sont destinés à être publics.

## État avant intervention de Bolt

- Le catalogue conserve `HashRouter` et une base Vite relative pour fonctionner immédiatement dans un sous-dossier statique.
- Le prompt fourni demande la migration contrôlée vers `BrowserRouter`, le prérendu des pages, les métadonnées uniques, les canonicals, Open Graph, le sitemap et les données structurées.
- Cette migration n’est pas encore appliquée au package : elle doit être adaptée à l’architecture et à l’hébergement réels du site principal.
- Aucun prix n’est affiché.
- Les cinq Payment Links de `src/config/stripe.ts` sont volontairement vides.
- Aucun paiement, envoi d’e-mail, livraison automatique ou publication sur `samasolutions.fr` n’est configuré par cette archive.

Ne jamais ajouter de clé secrète Stripe au code public ou au prompt. La livraison automatique éventuelle nécessite un backend et un webhook sécurisé, distincts de cette intégration.

## Fichiers principaux

```text
src/data/catalogue.ts          Offres, livre et correspondances des outils
src/data/coffret.json          Contenu structuré des trois boîtes et 36 outils
src/config/stripe.ts           Payment Links publics à configurer
src/components/Preview.tsx     Visionneuse d’aperçus accessible
src/pages/                    Pages du catalogue et de commande
public/apercus/               Extraits publics et couvertures
public/brand/                 Logos SAMA
public/fonts/                 Polices locales
PROMPT_BOLT_INTEGRATION_SEO.md Instructions d’intégration et de SEO
```

Le projet ne contient ni `node_modules`, ni build `dist`, ni dépendance de prévisualisation propre à Kimi dans l’archive livrée.
