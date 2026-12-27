---
title: Interface et commandes
description: L’interface de la version 2.1 avec ses barres, ses modes, la zone de travail, la loupe des couches, l’inspecteur et la vue ordinateur.
sidebar:
  order: 3
---

Cette page explique les éléments visibles de **Filius on iPad 2.1**. Les noms correspondent à une fenêtre iPad en plein écran. En Split View ou dans une fenêtre étroite, les barres s’empilent et certaines commandes passent dans des menus.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/fr/ip-lens.jpg" alt="Filius on iPad 2.1 avec le sélecteur de mode en haut, la barre d’appareils à gauche et la loupe IP qui colore chaque réseau" loading="eager">

Chaque bouton porte un libellé sous son icône, car l’iPad n’affiche pas d’info-bulles au survol.

## Barre du haut

La barre du haut flotte au-dessus de la zone de travail. Elle comporte trois parties.

**Projet (à gauche).** **Appareils** affiche ou masque la barre d’appareils. À côté figurent le nom du projet et le nombre d’appareils. Pendant une simulation, l’horloge de simulation s’affiche à la place.

**Sélecteur de mode (au centre).** Il bascule entre les trois modes :

| Mode           | À quoi il sert                                                                                |
| -------------- | --------------------------------------------------------------------------------------------- |
| **Conception** | Placer les appareils, tracer les câbles et modifier les réglages réseau.                      |
| **Simuler**    | Démarre la simulation. Les ordinateurs virtuels et leurs applications deviennent utilisables. |
| **Documenter** | Ajoute du texte et des rectangles au schéma et l’exporte en image ou en PDF.                  |

**Outils (à droite).** Les boutons changent selon le mode :

- En **Conception** : **Supprimer**, **Annuler**, **Rétablir** et **Zoom**. Zoom affiche l’échelle actuelle ; touchez-le pour revenir à 100 %.
- En **Simuler** : **Pause**, **Vitesse**, **Réinitialiser**, **Échanges de données** et **Perdre les paquets**.
- Toujours : **Partager** et **Plus**.

### Le menu Plus

**Plus** (`•••`) contient :

- **Nouveau**, **Ouvrir** et **Enregistrer**,
- **Exporter** : le projet Filius (`.fls`), une image (PNG), un document PDF ou le rapport détaillé,
- le générateur expérimental d’applications de protocole, s’il est activé dans les réglages,
- **Clair ou sombre** : Automatique, Clair ou Sombre,
- le **Manuel**, qui fonctionne sans Internet,
- **Réglages**, **Aide** et **Informations**.

### Vitesse de simulation

**Vitesse** règle en pourcentage le temps virtuel et le délai par connexion. Une valeur basse rend les séquences de paquets plus faciles à suivre ; une valeur haute termine plus vite les longues expériences. Elle ne modifie **pas** la vitesse du vrai Wi-Fi ou d’Internet.

:::tip
Simulez lentement pendant la discussion des paquets en classe. Augmentez la vitesse une fois la configuration vérifiée.
:::

## Barre d’appareils et barre d’outils

La barre à gauche contient PC, Ordinateur portable, Commutateur, Routeur, Passerelle et Lien distant (Remote Link). Faites glisser un appareil sur la zone de travail, ou touchez-le puis touchez la zone de travail.

La petite barre d’outils en bas à gauche bascule entre **Sélectionner** et **Câble**. Chaque appareil est décrit dans [Appareils et connexions](../devices/).

## Zone de travail

La grande zone centrale est le schéma du réseau.

- Les appareils se déplacent ; les câbles restent connectés.
- Pincez pour zoomer. Faites glisser sur un espace vide pour déplacer la vue.
- Les lignes représentent les câbles entre les ports.
- Un appareil sélectionné reçoit un contour coloré.
- Touchez un espace vide pour annuler la sélection.
- En mode Documenter, le texte et les rectangles apparaissent au-dessus du réseau.

Une disposition claire, avec les terminaux à l’extérieur, les commutateurs au centre et les routeurs entre les sous-réseaux, facilite l’explication et le dépannage.

## Loupe des couches

La barre de loupe en bas de la zone de travail affiche une couche réseau à la fois au-dessus du schéma :

| Loupe          | Ce que vous voyez                                                                    |
| -------------- | ------------------------------------------------------------------------------------ |
| **Désactivée** | Le schéma normal.                                                                    |
| **L1 Câbles**  | Combien de ports de chaque appareil sont branchés.                                   |
| **L2 MAC**     | Les adresses MAC. Les commutateurs travaillent sur cette couche.                     |
| **L3 IP**      | Les adresses IP. Chaque réseau a sa propre couleur ; le routeur se trouve entre eux. |
| **L4 Ports**   | Les ports sur lesquels les services attendent.                                       |
| **L7 Applis**  | Les applications installées.                                                         |

Une courte explication de la couche choisie apparaît en haut à droite. Un petit badge sur chaque appareil indique la couche la plus haute sur laquelle il travaille ; les appareils qui n’atteignent pas la couche choisie passent en gris. La loupe est désactivée dans les nouveaux projets. Elle fonctionne en Conception et en Simuler.

## Inspecteur

En Conception, sélectionnez un appareil pour ouvrir l’inspecteur à droite. Selon l’appareil, il affiche :

- le nom et l’étiquette de l’appareil,
- les ports et leur occupation,
- l’adresse IPv4 et le masque par interface,
- la passerelle par défaut et DHCP,
- les interfaces supplémentaires, routes et transmissions d’un routeur,
- les côtés WAN et LAN d’une passerelle,
- les réglages d’association d’un Remote Link.

Les modifications s’appliquent immédiatement. Il n’y a pas de bouton Enregistrer ou Annuler ; **Annuler** dans la barre du haut revient sur une modification.

## Vue ordinateur

En mode Simuler, touchez un PC ou un portable pour ouvrir sa vue ordinateur. Elle ressemble à un bureau de Mac :

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/fr/desktop.jpg" alt="Vue ordinateur d’un portable avec une barre de menus, un widget réseau, des fichiers sur le bureau et un Dock avec des applications légendées" loading="lazy">

- La barre du haut indique l’appareil et son adresse IP, et bascule entre **Bureau**, **Échanges de données** et **Réseau**. **Terminé** ferme la vue.
- Une barre de menus affiche l’application active.
- Un widget réseau sur le bureau indique l’adresse IP, le masque, la passerelle et le serveur DNS.
- Le **Dock** en bas contient les applications installées, l’app **Logiciels** et **Échanges de données**.

Les commutateurs, routeurs et passerelles affichent plutôt leur état, leurs interfaces, la transmission ou la table NAT.

## Échanges de données

Pendant une simulation, **Échanges de données** ouvre un panneau avec les paquets d’un appareil :

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/fr/data-exchange.jpg" alt="Panneau Échanges de données avec une chronologie de paquets et un paquet ARP affiché en enveloppes imbriquées" loading="lazy">

- Choisissez l’appareil en haut à gauche, et **Chronologie** ou **Liste** en haut à droite.
- Filtrez par couche (**Ethernet**, **IP**, **TCP · UDP**, **Applications**) ou saisissez un filtre comme `tcp 192.168.0.2:49152 <-> 192.168.0.3:80`.
- Touchez la chronologie ou faites-y glisser le doigt pour choisir un paquet. Il s’ouvre en enveloppes imbriquées : trame Ethernet, paquet IP, segment TCP ou datagramme UDP, et données de l’application.
- **Afficher le trajet** met en évidence les câbles empruntés par le paquet.
- **Exporter** enregistre la capture en texte. **Vider les tables** la vide.

Ouvrez ce panneau après un `ping`, une expérience DNS, HTTP, e-mail ou client/serveur pour expliquer non seulement le résultat, mais aussi le trajet dans le réseau.

## Aide dans l’app

- **Qu’est-ce que c’est ?** Touchez longuement un appareil de la barre, un outil ou la loupe des couches et choisissez **Qu’est-ce que c’est ?**. Vous obtenez une courte explication avec un lien vers la bonne page du manuel.
- **Manuel :** cette documentation est incluse dans l’app et ne nécessite pas Internet. Ouvrez-la avec **Plus › Manuel**.
- **Visite guidée :** l’introduction utilise la vraie interface et mène du premier ordinateur au ping, aux échanges de données et à la loupe des couches. Elle se déroule dans un projet d’exercice ; votre propre projet reste inchangé. **Le faire pour moi** effectue une étape à votre place. Relancez-la depuis les **Réglages**.

## Apparence et disposition classique

Filius on iPad suit l’apparence claire ou sombre de l’iPad et les tailles de texte Dynamic Type. Pour garder l’app claire ou sombre, utilisez **Plus › Clair ou sombre** ou **Réglages › Apparence**. La disposition classique est toujours claire.

**Réglages › Apparence › Disposition classique** rétablit l’interface de la version 1.0, avec la barre de menus et la palette d’appareils à gauche. C’est utile pour les classes dont les fiches montrent les anciens écrans. Les projets ne sont pas modifiés ; vous pouvez revenir en arrière à tout moment.
