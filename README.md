# Secret-Santa
Répartissez aléatoirement les cadeaux avec Secret-Santa ! L'application attribue aléatoirement à chaque participant une cible secrète. L'algorithme garanti qu'on ne peut pas se piocher soi-même.

## Pour les utilisateurs
Entrez en haut du formulaire le nombre de participant, puis indiquez le nom de chacun d'entre eux. 
Quand vous appuyez sur «C'est parti», vous basculez dans la deuxième phase du processus: Une carte avec le nom de chaque participant est apparue. Passez-vous l'appareil et cliquez tour à tour sur la carte avec votre nom pour découvrir votre cible secrète !

## Pour les 

### Déploiement
Le site fonctionne entièrement statiquement, pas besoin de serveur.

### Architecure
.
|-- index.html
|-- style.css
|-- app.js
|-- flavicon.png

#### index.html
L'index contient 2 div principales: #setup et #attributions. Le javascript fait en sorte que les deux ne soit pas visibles simultanément.

##### #setup
Contient:
- Le select pour le nombre de participants
- Une div participants dans laquelle je javascript met les champs de texte pour les noms des participants
- Le boutton «C'est parti» pour passer aux attributions
##### #attributions
Ne contient initialement qu'un boutton pour refresh la page ce qui efface les attributions.
Le javascript lui ajoute les différentes cartes à cliquer

#### style.css
Cette feuille de style agence les élements DOM de manière simple mais lisible.

Elle fournit également la classe .hidden que peut toggle le javascript pour faire apparaître/disparaître un élement.

:root{} contient quatres variables pour les couleurs du site:
- white: un blanc
- g-white: un blanc légerement vert
- red: le rouge principal
- green: le vert principal
Le rouge et le vert étant complémentaires et dans le mood de Noël, il s'agit des couleurs principale de l'interface.

#### app.js
A COMPLETER