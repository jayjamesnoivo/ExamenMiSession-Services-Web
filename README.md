# ÉNONCÉ Examen de mi-session — Ma liste de courses

**ServicesWeb · Travail individuel · Durée : 2 heures · Note : /100**

Complétez une liste de courses en React. Le projet Vite, trois articles et la base Sass du projet des parfums sont fournis. La page démarre ; deux bugs sont à corriger et les actions restent à développer.

## 1. Lancer et observer

Installez les dépendances, lancez la page et complétez la partie « Démarrage » de `REPONSES.md`.

## 2. Corriger deux bugs

| Problème observé | Résultat attendu |
| --- | --- |
| Le titre principal est absent. | « Ma liste de courses » apparaît dans l'en-tête. |
| Le champ affiche « nom » au lieu du texte saisi. | Le champ affiche exactement la saisie. |

Expliquez chaque cause et correction dans `REPONSES.md`. Les fonctionnalités suivantes sont à ajouter.

## 3. Gérer la liste avec React

Dans `App`, déclarez vous-même l'état de la liste avec `useState`. Initialisez-le avec les articles fournis. Écrivez les fonctions dans ce parent et transmettez-les aux enfants par les props.

- **Ajouter :** un nom valide crée une ligne avec un identifiant unique et une quantité de 1, puis vide le champ. Nettoyez les espaces aux extrémités. Un nom vide ou composé d'espaces affiche une erreur et n'ajoute rien.
- **Quantités :** les boutons `+` et `−` modifient uniquement l'article concerné. La quantité reste au minimum à 1.
- **Supprimer :** un bouton retire uniquement l'article choisi.
- **Liste vide :** affichez un message lorsqu'il ne reste aucun article ; l'ajout doit rester possible.

Utilisez un input et des boutons avec `onChange` et `onClick`, sans formulaire. Mettez à jour l'état sans mutation et utilisez des clés stables. Les données restent en mémoire.

## 4. Créer deux composants

Créez et utilisez dans `App` les deux composants suivants :

| Composant | Rôle |
| --- | --- |
| `Article.jsx` | Afficher le nom, la quantité et les boutons `+`, `−`, « Supprimer ». Recevoir les données et fonctions en props. |
| `Bilan.jsx` | Recevoir et afficher le nombre de lignes, la quantité totale et un contenu JSX par `children`. |

Calculez le bilan à partir de la liste : 3 pommes et 1 pain donnent **2 lignes et 4 unités**. Il s'actualise après chaque action et affiche des zéros si la liste est vide. Une boucle suffit ; `reduce()` n'est pas imposé.

Fournissez depuis `App` un court paragraphe entre les balises de `Bilan` et affichez-le avec `children`.

## 5. Sass, icônes et police

- Créez et importez `Article.module.scss` et `Bilan.module.scss`. Réutilisez les styles globaux et les variables CSS.
- Utilisez l'imbrication Sass dans un nouveau module. Avec `@use`, chargez les mixins et appliquez `xs` avec `@include` : à 576 px ou moins, les boutons de l'article sont disposés verticalement.
- Intégrez le **kit gratuit de votre propre compte Font Awesome** dans `index.html`. Ajoutez des icônes pour augmenter, diminuer et supprimer. Les boutons gardent des libellés compréhensibles.
- Remplacez Nunito par **une police Google Fonts** : chargement, application globale aux textes, champs et boutons, et police de secours.

## 6. Remettre et vérifier

Complétez `REPONSES.md`, notamment votre kit Font Awesome, les icônes, la police choisie et les fichiers modifiés. Remettez le projet **sans `node_modules` ni `dist`**, selon les modalités de l'enseignante.

Vérifiez les bugs, les saisies valides et invalides, les quantités, les suppressions, la liste vide, le bilan, les icônes, la police et les boutons sur petit écran.

| Critère | Points |
| --- | ---: |
| Lancement et compréhension de Vite | 10 |
| Correction des deux bugs | 10 |
| État partagé, fonctions et fonctionnalités | 40 |
| Création des composants, props et `children` | 10 |
| Sass et modules SCSS | 15 |
| Font Awesome et Google Fonts | 10 |
| Fiche de réponses et vérifications | 5 |
| **Total** | **100** |
