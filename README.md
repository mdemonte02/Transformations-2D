# Visualiseur de transformations matricielles en 2D

Deuxième livrable du cours de mathématiques appliquées à l'informatique.

## Objectif

Visualiser les transformations matricielles sur un polygone dans un repère cartésien.

Le projet est réalisé en HTML, CSS et JavaScript avec Canvas.

## Utilisation

Ouvrir index.html dans un navigateur.

Entrer les coordonnées des sommets, avec un minimum de trois points, puis cliquer sur "Créer le polygone".

Sélectionner une transformation, renseigner les paramètres si nécessaire et cliquer sur "Appliquer".

Les transformations peuvent être appliquées successivement.

## Transformations

- Échelle horizontale
- Échelle verticale
- Translation
- Symétrie par rapport à l'axe X
- Symétrie par rapport à l'axe Y
- Rotation de 90°
- Rotation de 180°
- Rotation de 270°
- Homothétie

## Fonctionnement

Les points sont représentés par des vecteurs-colonnes (x, y, 1).

Les matrices 3 x 3 permettent d'utiliser les coordonnées homogènes et de gérer les translations.

Par exemple, une translation de vecteur (a, b) est représentée par la matrice :

    1  0  a
    0  1  b
    0  0  1

Chaque point est transformé par multiplication matrice-vecteur.

Pour appliquer T1 puis T2, la matrice composée est T2 x T1.

La réinitialisation utilise la matrice identité.

## Fichiers

- index.html : interface
- style.css : mise en page
- matrix.js : calculs matriciels
- canvas.js : affichage graphique
- app.js : gestion des interactions
- tests.js : tests mathématiques

## Exemples

### Triangle avec trois transformations

Échelle horizontale de facteur 2, translation (1, 1) et rotation de 90°.

![Triangle](screenshots/triangle.webp)

### Quadrilatère avec deux transformations

Homothétie de rapport 2 et symétrie par rapport à l'axe Y.

![Quadrilatère](screenshots/quadrilatere.webp)

### Translation suivie d'une rotation

Translation (2, 1) suivie d'une rotation de 90°.

![Composition](screenshots/composition.webp)

## Tests

Avec Node.js :

    node tests.js

Les tests vérifient les transformations matricielles et leur composition.

Matéo Demonte
