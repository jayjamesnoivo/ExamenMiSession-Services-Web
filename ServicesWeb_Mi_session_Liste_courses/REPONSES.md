# Fiche de réponses — Ma liste de courses

**Nom :** Jeremy-James Noivo

## 1. Démarrage

- Commande d'installation des dépendances : `npm install`
- Commande de lancement du serveur : `npm run dev`
- Rôle de Vite : Vite permet de lancer un serveur de
  développement et d'actualiser l'application rapidement
  après une modification du code.
- Point d'entrée React : `src/main.jsx`
- Fichier qui importe les styles globaux : `src/main.jsx`,
  avec l'import `./assets/styles/index.scss`.

## 2. Bugs

| Bug | Cause et correction (fichier concerné) | Essai effectué et résultat |
| --- | --- | --- |
| Titre absent | Correction de la transmission du titre au composant Header dans App.jsx avec la prop title. | Le titre « Ma liste de courses » apparaît correctement. |
| Saisie incorrecte | Le champ utilisait une valeur fixe au lieu de la variable d'état nom. Correction dans AddArticle.jsx avec value={nom} et event.target.value. | Le champ affiche le texte saisi. |

## 3. React et Sass

- L'état partagé de la liste se trouve dans le composant
  `App.jsx`. Il est déclaré avec
  `useState(articlesInitiaux)` et mis à jour avec
  `setArticles`.

- La fonction `augmenterQuantite` est transmise au
  composant Article avec la prop `onAugmenter`.
  Lors du clic sur le bouton +, l'identifiant
  `article.id` est transmis à la fonction.

- Le contenu fourni par `children` est le paragraphe :
  « Le bilan se met à jour automatiquement après chaque
  modification de votre liste de courses. »
  Ce paragraphe est transmis depuis App.jsx et affiché
  dans le composant Bilan.

- L'imbrication Sass et la mixin `xs` sont utilisées
  dans `Article.module.scss` pour adapter les boutons
  aux petits écrans de 576 px ou moins.

- Les fonctions de modification utilisent `map()`,
  `filter()` et l'opérateur de décomposition pour
  modifier l'état sans mutation.

- Les identifiants uniques sont générés avec
  `crypto.randomUUID()` et utilisés comme clés stables.

- Le nombre de lignes est calculé avec `articles.length`
  et la quantité totale avec `reduce()`.

## 4. Font Awesome

- Je confirme utiliser un kit gratuit de mon propre compte :
  Oui.

- Identifiant public du kit utilisé : `4767e75079`

- Fichier d'intégration : `index.html`

- Classes des icônes utilisées dans `Article.jsx` :
  - `fa-solid fa-plus` : augmenter la quantité.
  - `fa-solid fa-minus` : diminuer la quantité.
  - `fa-solid fa-trash` : supprimer un article.

## 5. Google Fonts

- Nom de la police choisie : Roboto

- Lien vers sa page Google Fonts :
  https://fonts.google.com/specimen/Roboto

- Fichier de chargement : `index.html`

- Fichier de déclaration de la police :
  `src/assets/styles/_variables.scss`

- Déclaration :
  `--font-family: "Roboto", sans-serif;`

- Fichier d'application globale :
  `src/assets/styles/_base.scss`

- La déclaration `font-family: var(--font-family);`
  permet d'appliquer la police aux textes, aux champs
  de saisie et aux boutons.

- La police de secours est `sans-serif`.

## 6. Vérifications

### Essais réalisés et résultats

- Affichage du titre principal : réussi.
- Affichage des articles initiaux : réussi.
- Bilan initial de 3 lignes et 6 unités : réussi.
- Affichage d'une erreur pour une saisie vide : réussi.
- Affichage du message lorsque la liste est vide : réussi.
- Bilan à 0 ligne et 0 unité : réussi.
- Affichage des icônes Font Awesome : réussi.
- Affichage vertical des boutons à 390 px : réussi.

### Vérifications effectuées

- [x] Affichage du titre principal.
- [x] Affichage correct du texte saisi.
- [x] Ajout d'un article valide avec une quantité de 1.
- [x] Nettoyage des espaces aux extrémités du nom.
- [x] Refus d'un nom vide.
- [x] Refus d'un nom composé uniquement d'espaces.
- [x] Augmentation et diminution des quantités.
- [x] Respect de la quantité minimale de 1.
- [x] Suppression individuelle d'un article.
- [x] Affichage du message lorsque la liste est vide.
- [x] Ajout d'un article après avoir vidé la liste.
- [x] Mise à jour automatique du bilan.
- [x] Affichage des icônes Font Awesome.
- [x] Chargement de la police Roboto.
- [x] Disposition verticale des boutons sur petit écran.
- [x] Compilation réussie avec npm run build.

### Éléments incomplets ou difficultés rencontrées

Les 2 bugs ont été corrigés et les fonctionnalités
demandées ont été implémentées.

Les vérifications finales ont été effectuées avec succès.
Aucun problème n'a été constaté lors des tests.

## 7. Fichiers modifiés ou créés

- `src/App.jsx`
- `src/components/AddArticle.jsx`
- `src/components/Article.jsx`
- `src/components/Article.module.scss`
- `src/components/Bilan.jsx`
- `src/components/Bilan.module.scss`
- `src/assets/styles/_variables.scss`
- `src/assets/styles/_base.scss`
- `index.html`
- `REPONSES.md`
- `README.md`