---
locale: fr
translationKey: filius-2-0-interface
slug: filius-2-0-interface
title: "Filius on iPad 2.0 : la nouvelle interface est prête"
summary: "Des barres d’outils flottantes avec des libellés, une loupe des couches pour enseigner, des paquets en enveloppes, un ordinateur façon Mac et une app Logiciels. La version 2.0 est terminée en développement, et l’interface classique reste disponible."
publishedAt: 2026-12-12
kind: preview
topics:
  - Design
  - Interface
  - Enseignement
  - Aperçu
readingMinutes: 5
featured: true
---

La nouvelle interface de Filius on iPad est construite. Dans l’[aperçu du design](/fr/news/filius-redesign-preview/), nous avions montré trois directions et celle que nous avons choisie. Ce sera la version 2.0, qui suivra la première publication sur l’App Store. Tout ce que montre cette page vient de la vraie app, avec de vrais projets et de vrais paquets simulés, pas de maquettes.

## Chaque bouton a un libellé

Les outils flottent maintenant au-dessus du réseau dans des barres en verre : Conception, Simuler et Documenter en haut, les appareils dans une barre latérale étroite, Sélectionner et Câble dans une petite barre. Chaque icône a un mot en dessous. Un iPad n’a ni pointeur de souris ni infobulles : une icône seule oblige à deviner, et deviner prend du temps de classe.

Les réglages d’un appareil s’ouvrent dans un inspecteur à côté du réseau. Les modifications s’appliquent tout de suite et peuvent être annulées. Il n’y a donc plus de bouton Enregistrer ou Annuler à oublier.

## Une loupe pour chaque couche

![Le réseau « zwei Rechnernetze » avec la loupe IP : chaque sous-réseau est une zone colorée, le routeur se trouve entre les deux avec une adresse dans chacun.](../../../assets/news/filius-2-0/fr-ip-lens.jpg)

_La loupe IP sur un réseau à deux sous-réseaux._

La nouvelle loupe des couches, en bas de l’écran, passe de L1 Câbles à L2 MAC, L3 IP, L4 Ports et L7 Applications. Chaque appareil n’affiche alors que ce qui compte sur cette couche. Avec la loupe IP, chaque sous-réseau devient une zone colorée, et l’on voit tout de suite que le routeur est le seul appareil à avoir une adresse dans les deux réseaux. La loupe est désactivée au départ, pour qu’un nouveau projet reste sobre.

## Des paquets que l’on ouvre

![Le panneau d’échange de données : une frise chronologique colorée des paquets, et un paquet ARP présenté comme une trame Ethernet contenant le paquet ARP.](../../../assets/news/filius-2-0/fr-data-exchange.jpg)

_L’échange de données avec la frise et les enveloppes imbriquées._

En mode simulation, l’app passe au vert. L’échange de données s’ouvre dans un panneau en bas, avec une frise chronologique colorée et une liste. Touchez un paquet et il s’ouvre comme des enveloppes imbriquées : la trame Ethernet à l’extérieur, puis IP, puis TCP ou UDP, puis les données de l’application. Les câbles empruntés par le paquet s’allument sur le réseau. Les adresses MAC s’affichent en entier, même sur un iPad 11 pouces.

## Un ordinateur qui ressemble à un ordinateur

![La ligne de commande sur un ordinateur portable avec un ping réussi vers le serveur DNS, et en dessous le Dock avec Ligne de commande, Navigateur web et Logiciels.](../../../assets/news/filius-2-0/fr-terminal.jpg)

_Un ping depuis la ligne de commande._

Toucher un ordinateur pendant la simulation ouvre maintenant un bureau, avec une barre de menus, un Dock avec des libellés, un widget réseau (adresse IP, masque, passerelle et serveur DNS) et des fichiers sur le bureau. Le terminal garde son nom FILIUS, « Ligne de commande », pour que les fiches d’exercices et la version Java correspondent toujours.

![L’app Logiciels avec le serveur web mis en avant, des sections Serveurs, Clients et Outils, et des boutons Obtenir ou Ouvrir.](../../../assets/news/filius-2-0/fr-software.jpg)

_L’app Logiciels._

Les programmes s’installent depuis une app Logiciels qui fonctionne comme l’App Store d’une vraie tablette. Chaque programme a une courte description en langage simple, par exemple « Publier des pages web via HTTP » pour le serveur web.

## Prête pour la classe

- **Mode sombre**, pour la nouvelle interface et la vue ordinateur.
- **Split View** : l’app fonctionne aussi dans une fenêtre étroite, à côté d’une fiche ou d’un PDF.
- **Zones tactiles plus grandes et taille de texte dynamique**, vérifiées par un test d’accessibilité automatique.
- **Allemand, anglais et français** partout.

## L’interface classique reste

Beaucoup de fiches d’exercices montrent l’interface 1.0. L’interface classique reste donc disponible : **Réglages › Apparence › Disposition classique**. Ce réglage ne change rien aux projets. Le format `.fls` est inchangé, et les fichiers s’ouvrent toujours dans FILIUS sur ordinateur.

## La suite

La version 2.0 arrivera après la première publication sur l’App Store. Avant cela, elle doit encore être testée sur des iPad scolaires plus anciens. D’ici là, certains détails peuvent encore changer.
