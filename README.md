# MiraFit V9

Application de suivi de musculation (profils, programmes, calendrier, séances, chronomètre).

## Développement

- Installer Node.js 20 ou plus récent.
- `npm install`
- `npm run build` pour produire `dist/`.
- `npx netlify dev` pour tester les fonctions Netlify et le stockage.

## Déploiement Netlify

Connecter ce dépôt à un site Netlify existant. Les paramètres de `netlify.toml` définissent la commande `npm run build`, le dossier de publication `dist` et les fonctions dans `netlify/functions`. Conserver le **même site Netlify** si des données sont déjà stockées dans Netlify Blobs. Exporter une sauvegarde JSON de chaque profil avant une mise à jour.

## Confidentialité — important

Ne pas publier de sauvegardes contenant des profils ou des historiques personnels dans ce dépôt. **L’API actuelle n’a pas d’authentification** : le caractère privé du dépôt GitHub ne rend pas les données du site Netlify privées. Ne pas partager largement l’URL du site avant l’ajout d’un contrôle d’accès côté serveur.
