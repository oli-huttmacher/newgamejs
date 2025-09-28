## Ceci est la structure principale de départ d'un jeu en CANVAS
### HTML CSS JAVASCRIPT 

### avec TYPESCRIPT 
### Avec le choix entre fonction ou class 
### Objetc ou interface 
>Résumé clair

- update global → appelle update de chaque objet + gère la logique entre eux (collisions, règles du jeu).

- update par objet → chaque objet met à jour son état interne.

- draw global → efface l’écran + appelle draw de chaque objet.

- draw par objet → chaque objet sait comment se dessiner.

⚡ En gros :
👉 Le global = chef d’orchestre.
👉 Le local (objet) = musicien qui joue sa partition.