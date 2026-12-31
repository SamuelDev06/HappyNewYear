# Bonne année

Une carte de vœux responsive réalisée avec Angular, TypeScript et Tailwind CSS.
Elle comprend un compte à rebours en direct, une animation de confettis,
une illustration CSS et un partage des vœux via le navigateur.

## Démarrer

Prérequis : Node.js et npm.

```bash
npm install
npm start
```

Ouvrir ensuite `http://localhost:4200/`. Tailwind CSS est déjà configuré dans le
projet ; aucun paquet d’animation externe n’est nécessaire.

## Vérifier les changements

```bash
npm test -- --watch=false
npm run build
```

## Faire évoluer le projet avec Git

Pour avancer par étapes tout en gardant un historique facile à relire :

```bash
git status
git add src/app/app.html src/app/app.ts src/app/app.css src/styles.css src/index.html
git commit -m "feat: create animated new year greeting"
```

Pour une amélioration suivante, isoler sa propre étape (par exemple,
personnaliser le message, ajouter un thème ou améliorer le partage), la vérifier
avec les commandes de test et de build, puis créer un commit distinct.
