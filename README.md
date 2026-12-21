# MiraFit V9

Application personnelle de suivi de musculation (salle et maison).

## Installation / déploiement

Le code source complet est fourni dans l'archive `MiraFit-V9-code-source-GitHub.zip` préparée dans ChatGPT. Pour ajouter les fichiers dans ce dépôt, **décompresser l'archive** puis importer tous ses fichiers et dossiers à la racine du dépôt via **Add file > Upload files** dans GitHub.

Ensuite, pour le déploiement sur Netlify : utiliser la commande `npm run build` et le répertoire publié `dist` selon `netlify.toml`. Vérifier les réglages Netlify de stockage avant toute migration du site existant.

## Protection des données

Ne pas ajouter les exports JSON de profils, historiques de séances, jetons API, variables d'environnement ou secrets dans ce dépôt, même privé.

## Version

V9 : pas de charge de 1 kg, minuteur de repos fixe sous la durée active, choix 1/2/3/4 minutes et commandes de pause/reprise.
