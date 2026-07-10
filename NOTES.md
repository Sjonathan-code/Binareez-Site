# Notes techniques

## Décisions initiales

### Export statique

Le site utilise `output: "export"` dans `next.config.ts`. Cette décision permet de générer un dossier `out/` publiable directement dans `public_html` sur un hébergement classique.

### Routes avec slash final

Le réglage `trailingSlash: true` génère un dossier par route avec un fichier `index.html`. Cela facilite la compatibilité avec les hébergeurs statiques.

### Images Next.js

Le réglage `images.unoptimized: true` est activé pour éviter de dépendre du serveur d’optimisation d’images de Next.js lors d’un export statique. Il sera utile si des visuels sont ajoutés plus tard avec `next/image`.

### Contenu centralisé

Les listes de navigation, offres et services sont regroupées dans `lib/site.ts`. Les pages restent ainsi lisibles et le contenu partagé est plus simple à maintenir.

### Formulaire de contact

Le formulaire prépare un message complet côté navigateur. WhatsApp est proposé en priorité, puis SMS et email en secours. Cette solution ne dépend d’aucun backend et reste compatible avec l’export statique. Le visiteur relit et envoie lui-même son message.

L’adresse est centralisée dans `lib/site.ts`. La valeur `contact@binareez.fr` est provisoire et doit être confirmée ou remplacée avant publication publique.

### Identité commerciale

Les informations partagées du site sont centralisées dans `lib/site.ts`. Les champs administratifs encore inconnus affichent explicitement `À compléter avant publication publique` dans les mentions légales afin de ne pas publier de données inventées.

L’adresse communiquée pour BINAREEZ est `129 rue du Moulin, 60310 Évricourt`.

### Logo

Les logos sources sont conservés dans `ressources/image/`. Des versions recadrées et allégées pour le web sont générées dans `public/images/` et utilisées par l’en-tête et le pied de page.

### Ressources et prédiagnostic

L’espace `/ressources/` publie des guides courts et des cas d’usage. L’outil `/outils/prediagnostic/` fonctionne uniquement côté navigateur : aucune réponse n’est enregistrée ou envoyée au site.

### Produits connectés

Le site public présente uniquement la vision de Teeket. Le développement de l’assistant connecté reste séparé du site vitrine et sera cadré lorsqu’il devra être exposé à des utilisateurs.

## Points à définir plus tard

- URL publique définitive pour compléter les métadonnées sociales et le sitemap.
- Informations administratives définitives pour les mentions légales.
- Confirmation ou remplacement de l’adresse email provisoire.
