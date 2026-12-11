# Ivarelle · Guide de création avec Claude
Version 1.1 · Pin & Argile

## Démarrer
Décompressez le pack. Joignez ce guide, le logo adapté au fond et le gabarit du support à votre échange avec Claude. Le SVG convient aux compositions vectorielles et HTML. Choisissez le PNG si le logiciel importe mal les SVG. Le guide visuel complet est dans index.html.

## Brief à copier
Crée une présentation Ivarelle pour [public], sur [sujet], en [nombre] diapositives. L’objectif est que le lecteur puisse [décision ou action]. Utilise les fichiers joints. Conserve les proportions du logo et son lettrage Optima vectorisé. Compose sur ivoire #FAF5EA, avec des titres en pin #153E36 et des accents ponctuels en argile #A86648. Si Optima est disponible, utilise-la pour les titres. Sinon, utilise Georgia pour les titres et Arial pour le texte. Prévois une seule idée principale par page. Ouvre avec la question du dirigeant, illustre-la avec un exemple terrain et termine par la décision à prendre. Signale les données à compléter. Livre un support éditable.

## Pour une publication
Adapte le brief au format carré. Pose une question métier en deux lignes dans la zone libre sous le filet argile, puis une observation concrète. Garde le logo en bas à gauche. Pour une photo métier, privilégie un lieu réel, une personne au travail ou un document anonymisé.

## Fichiers
- logos/ : horizontaux, verticaux, symboles et monochromes sur fond transparent. La version ivoire et le monochrome blanc nécessitent un fond sombre.
- icones/ : 32 px pour le navigateur, 180 px pour un raccourci, 512 px pour un profil. Prévoir le recadrage circulaire des avatars.
- fonds/ : écran bureau 1920 × 1080 et mobile 1080 × 1920.
- supports/ : bases SVG et PNG de couverture 16:9 et publication carrée. Ajouter les titres avec l’outil de présentation pour pouvoir les modifier.
- animation/ : GIF pour les échanges, SVG pour une ouverture web. Prévoir le logo fixe si le visiteur préfère réduire les animations.

## Éléments du site web

Les exemples de la rubrique « La charte en mouvement » proviennent de la V1 et de la V1 bis. Ouvrez index.html, en.html ou tr.html pour les voir dans leur langue. Pour réutiliser seulement cette rubrique, décompressez Ivarelle-Kit-Web.zip et ouvrez index.html dans un navigateur. Les exemples fonctionnent hors ligne.

- Dans une page web, insérez web/pli-fr.html ou web/pyramide-fr.html dans un iframe avec un titre descriptif. Remplacez fr par en ou tr selon la langue du support. Conservez les fichiers CSS, JavaScript et SVG voisins dans le même dossier. Les planches s’adaptent à leur cadre. Les animations respectent le réglage de réduction des mouvements.
- Pour une diapositive fixe, importez le SVG de la pyramide ou la signature en relief sur le papier ivoire. Disposez les explications en regard des étages. Sous le visuel, commencez par la base.
- Utilisez papier-sauge.svg pour un schéma et grille-atelier.svg pour un plan. Le schéma des agents est disponible en SVG dans les trois langues (architecture-fr.svg, architecture-en.svg et architecture-tr.svg). Les fichiers plan-actif.svg et plan-arret.svg illustrent les deux états. Accompagnez toujours la couleur d’un libellé.
- styles.css contient les couleurs de marque et les nuances d’interface. web/composants.css et web/composants.js pilotent les filets de progression, le schéma, les états d’équipement et les volets du dossier. Les variables de dégradé portent les noms de leurs étages.
