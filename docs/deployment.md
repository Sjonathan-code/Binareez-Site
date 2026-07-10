# Déploiement statique

Le site BINAREEZ est configuré avec `output: "export"` dans `next.config.ts`.

## Générer les fichiers

```bash
npm run build
```

Next.js produit alors le dossier `out/`. Son contenu contient les fichiers HTML, CSS et JavaScript statiques à publier.

## Publier sur un hébergement classique

1. Ouvrir le gestionnaire de fichiers ou le client FTP de l’hébergeur.
2. Ouvrir le dossier distant `public_html`.
3. Envoyer le **contenu** du dossier local `out/` dans `public_html`.
4. Vérifier les routes `/`, `/prestations/`, `/automation/`, `/service/`, `/teeket/`, `/ressources/`, `/outils/prediagnostic/`, `/contact/`, `/mentions-legales/` et `/politique-confidentialite/`.

Le réglage `trailingSlash: true` génère un dossier avec un fichier `index.html` pour chaque route. Cette structure est adaptée aux hébergements statiques classiques.

## Formulaire de contact

Le formulaire prépare un message complet côté navigateur et propose l’envoi par WhatsApp, SMS ou email. Aucun backend n’est requis et aucune donnée n’est enregistrée par le site.

Avant publication publique, confirmer ou remplacer l’adresse provisoire `contact@binareez.fr` dans `lib/site.ts`.

## Points à compléter avant publication publique

- Renseigner les informations administratives et l’hébergeur dans `lib/site.ts`.
- Vérifier le contenu des mentions légales et de la politique de confidentialité.
- Définir l’URL publique pour compléter les métadonnées sociales et ajouter un sitemap.

Les futures fonctionnalités nécessitant une API ou une authentification devront utiliser un service backend compatible avec l’hébergement retenu.

## Prédiagnostic

L’outil de prédiagnostic fonctionne côté navigateur et ne nécessite aucun backend. Les réponses saisies ne sont ni enregistrées ni envoyées au site.
