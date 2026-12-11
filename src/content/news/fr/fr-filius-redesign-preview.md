---
locale: fr
translationKey: filius-redesign-preview
slug: filius-redesign-preview
title: "Un nouveau visage pour Filius : pourquoi nous repensons l’interface"
summary: "Trois directions de design, une décision et quelques règles fermes : un premier aperçu de la nouvelle interface de Filius on iPad et de ses raisons. Avec un sondage."
publishedAt: 2026-12-11
kind: preview
topics:
  - Design
  - Interface
  - Enseignement
  - Aperçu
readingMinutes: 8
featured: true
poll: redesign-2026
---

« Ça marche très bien, mais on dirait une appli des années 2000. » C’est à peu près le retour que nous avons reçu cet automne. Il était bienveillant, et il avait raison.

Filius on iPad est né avec un objectif clair : ce qui fonctionne en classe avec la version Java de Filius doit fonctionner aussi bien sur iPad. Pour la version 1.0, nous avons donc volontairement repris beaucoup d’éléments que les enseignants connaissent : la barre d’outils avec le marteau, la lecture et le crayon, les images d’appareils photoréalistes, la barre en bas de l’écran. Qui connaît Filius s’y retrouve tout de suite. Cela reste important.

Mais un iPad n’est pas un PC de salle informatique avec une souris. On l’utilise du doigt, souvent debout à une table, parfois en portrait à côté d’une fiche d’exercice. Et les élèves comparent sans y penser chaque appli à celles qu’ils utilisent tous les jours. Une interface qui paraît étrangère coûte une attention qui devrait aller au réseau.

![L’interface actuelle de Filius on iPad 1.0 en mode conception avec un petit réseau de deux portables, deux switchs, un routeur et un serveur DNS : barre d’icônes en haut, appareils photoréalistes à gauche, barre d’informations en bas.](../../../assets/news/redesign/classic-design.webp)

_Aujourd’hui : Filius on iPad 1.0 en mode conception._

## Trois directions plutôt qu’une opinion

Avant de toucher au code, nous avons conçu trois directions volontairement différentes sous forme de maquettes. Toutes montrent le même petit réseau scolaire avec deux sous-réseaux, un routeur, un serveur web et un serveur DNS, pour pouvoir les comparer honnêtement.

### A · Verre

La première direction suit de près le design actuel d’iPadOS. Les outils flottent au-dessus du plan de travail sous forme de barres de verre translucides, la liste des appareils est une barre latérale et les réglages s’ouvrent dans un inspecteur à droite. Le plan de travail reste calme : des tuiles blanches, des câbles fins, rien d’autre.

![Maquette A : barres de verre flottantes, liste des appareils à gauche, et à droite l’inspecteur d’un routeur avec ses interfaces.](../../../assets/news/redesign/direction-a-glass.webp)

_Maquette A · Verre._

### B · Salle de classe

La deuxième direction vient de la salle de classe : du papier quadrillé en fond, des appareils aux couleurs vives comme des autocollants, un dock en bas et de petites astuces directement dans le formulaire, par exemple que la passerelle est l’adresse du routeur. C’est la plus chaleureuse des trois, et celle qui s’explique le plus d’elle-même.

![Maquette B : papier quadrillé, appareils colorés, un dock en bas ; à droite une carte avec des champs et une astuce jaune sur la passerelle.](../../../assets/news/redesign/direction-b-classroom.webp)

_Maquette B · Salle de classe._

### C · Loupe des couches

La troisième direction place une idée pédagogique au centre. Une loupe en bas de l’écran affiche les couches L1 à L7 : câbles, MAC, IP, ports, applications. Avec la loupe IP, les sous-réseaux deviennent des zones colorées, et l’on voit tout de suite que le routeur est le seul appareil présent dans deux réseaux.

![Maquette C : deux zones colorées pour le réseau A et le réseau B, des appareils avec de petits badges de couche, et la loupe en bas de L1 Câbles à L7 Applis.](../../../assets/news/redesign/direction-c-layer-lens.webp)

_Maquette C · Loupe des couches._

## Notre choix

Au final, nous n’avons repris aucune direction telle quelle. Nous les avons combinées : **l’aspect verre de A comme base, et la loupe des couches de C comme vue pédagogique optionnelle.**

A l’a emporté parce que l’appli s’y sent chez elle sur iPad. Les commandes sont là où on les attend d’après les autres applis, et le plan de travail appartient au réseau. En classe, c’est plus important que toute décoration.

C l’a emporté parce que la loupe montre ce qu’on ne pourrait sinon qu’expliquer. Mais elle n’est pas obligatoire. Par défaut, elle est désactivée et l’interface ressemble à A. Pour parler de sous-réseaux ou de ports, on active la couche correspondante.

![Direction choisie : barres de verre comme dans A, avec la loupe IP de C et deux zones réseau colorées. La loupe se désactive en bas avec « Off ».](../../../assets/news/redesign/chosen-design-ip-lens.webp)

_Maquette : aspect verre avec la loupe IP activée._

B nous a beaucoup appris, mais n’est pas devenue la base. Les appareils colorés sont sympathiques, mais nous avons besoin de la couleur pour autre chose : dans la loupe, les couleurs représentent les couches et les réseaux. Si un routeur est orange parce que c’est un routeur, et aussi orange parce qu’il travaille en couche 3, cela embrouille plus que cela n’aide. Nous gardons toutefois l’idée des petites astuces dans les formulaires.

## Des paquets qu’on peut lire

Le deuxième grand changement concerne le mode simulation. Au lieu d’un long tableau, une frise chronologique montre chaque paquet sous forme de trait coloré selon sa couche. Touchez un paquet et il s’ouvre comme une série d’enveloppes imbriquées : la trame Ethernet, dedans le paquet IP, dedans le segment TCP, dedans la requête HTTP.

![Maquette simulation : le réseau en haut avec un paquet en route ; en dessous la frise colorée et le paquet 14 en enveloppes imbriquées d’Ethernet à HTTP.](../../../assets/news/redesign/chosen-simulate-timeline.webp)

_Maquette : frise chronologique et paquet en enveloppes._

C’est exactement le schéma que nous dessinons au tableau en classe. Il se trouve désormais juste à côté du vrai trafic.

## Un ordinateur qui ressemble à un ordinateur

Quand on ouvrait un ordinateur en mode simulation, on voyait jusqu’ici une fenêtre remplie d’icônes. À l’avenir, on verra un bureau familier avec une barre de menus, un dock et des fichiers. Le terminal est une fenêtre comme sur n’importe quel ordinateur, et les applications comme un serveur web ou un serveur DNS s’installent depuis une appli « Logiciels » qui fonctionne comme une boutique d’applis.

![Maquette du bureau : barre de menus, terminal avec ipconfig et ping, fichiers sur le bureau et un dock avec des programmes légendés.](../../../assets/news/redesign/chosen-computer-desktop.webp)

_Maquette : le bureau d’un ordinateur simulé._

![Maquette de l’appli Logiciels : catégories à gauche, et à droite des serveurs à installer comme serveur web, DNS, DHCP et pare-feu.](../../../assets/news/redesign/chosen-software-app.webp)

_Maquette : installer des programmes avec l’appli Logiciels._

L’idée : les élèves ne doivent pas d’abord apprendre comment fonctionne Filius, mais pouvoir s’exercer tout de suite à comprendre comment fonctionne un ordinateur en réseau.

## Des règles valables pour chaque écran

Nous avons fixé quelques décisions très tôt, pour ne pas les rediscuter à chaque écran :

- **Chaque icône a un libellé.** Un écran tactile n’a pas de survol à la souris, donc pas d’infobulles. Une icône sans texte est une devinette.
- **L’interface classique reste.** Dans Réglages > Apparence, on peut revenir à tout moment à l’interface de la version 1.0. Personne ne doit changer d’outil en pleine année scolaire à cause d’une mise à jour.
- **Les projets restent compatibles.** La nouvelle interface change l’apparence de Filius, pas le contenu d’un projet.
- **La loupe est optionnelle.** C’est un outil pour certains moments du cours, pas une obligation.
- **L’accessibilité en fait partie.** Contrastes, VoiceOver, texte agrandi et mise en page compacte pour l’écran partagé font partie du travail, pas d’un ajout tardif.

## La suite

Les images ci-dessus sont des maquettes. Les premiers éléments tournent toutefois déjà dans une version de test interne : le nouveau plan de travail avec barres de verre, outils légendés et appareils entourés de couleur, l’inspecteur de configuration des appareils et le bouton pour revenir à l’affichage classique. Voici le même projet que sur la toute première image, mais dans la nouvelle interface :

![Vraie version de test : le même réseau avec deux portables, deux switchs, un routeur et un serveur DNS, désormais avec des barres de verre en haut et à gauche et des outils légendés.](../../../assets/news/redesign/testbuild-glass-design.webp)

_Version de test interne : le nouveau plan de travail._

![Vraie version de test : à droite l’inspecteur du Notebook 1.10 avec adresse IP, masque de sous-réseau, passerelle et serveur DNS.](../../../assets/news/redesign/testbuild-glass-inspector.webp)

_Version de test interne : configuration de l’appareil dans l’inspecteur._

La nouvelle interface n’arrivera pas avec la première version sur l’App Store, mais avec une mise à jour ultérieure. La loupe, la frise et le bureau suivront étape par étape. Nous n’annoncerons une date que lorsque nous pourrons la tenir.

D’ici là, c’est surtout votre avis qui nous intéresse. Quelle direction auriez-vous choisie ? Le sondage ci-dessous est anonyme, et si vous voulez nous en dire plus, écrivez-nous via le [formulaire de contact](/fr/support/).
