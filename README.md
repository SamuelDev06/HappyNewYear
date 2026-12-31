# Bonne année

Une page de célébration du Nouvel An responsive réalisée avec Angular, TypeScript et Tailwind CSS.
Son préchargement anime le tourbillon bleu arrondi. Une fois terminé, des fusées
montent et éclatent avant de révéler la page principale. Les messages apparaissent
au niveau du titre, s’enchaînent en fondu et se traduisent en français, anglais,
espagnol, allemand ou arabe depuis un menu animé par une étincelle. Aucun compte
à rebours ni partage de vœux n’est affiché.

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
git add README.md src/app/app.html src/app/app.ts src/app/app.css src/app/app.spec.ts src/styles.css src/index.html
git commit -m "feat: create animated new year greeting"
```

Pour une amélioration suivante, isoler sa propre étape (par exemple, ajouter une
illustration en bas de page ou un nouveau thème), la vérifier avec les commandes
de test et de build, puis créer un commit distinct.
