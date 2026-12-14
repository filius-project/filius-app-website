---
title: Mode conception
description: Placer, relier, sélectionner et configurer complètement les appareils.
sidebar:
  order: 5
---

Le mode conception construit la structure physique et logique du réseau. Choisissez **Conception** dans le sélecteur de mode en haut. Consultez [Appareils et connexions](../devices/) pour chaque appareil de la barre latérale.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/fr/ip-lens.jpg" alt="Mode Conception avec la barre d’appareils, un réseau de portables, commutateurs et routeur, et la loupe IP activée" loading="eager">

## 1. Planifier la topologie

Définissez les rôles avant de placer les appareils : quels systèmes sont clients, lesquels fournissent des services, et quels réseaux doivent être séparés par un routeur ou une passerelle ? Nommez rapidement les appareils selon leur rôle.

Deux terminaux suffisent pour un premier LAN. À partir de trois participants, une topologie en étoile autour d’un switch est plus lisible.

## 2. Placer les appareils

Faites glisser PC, portables, switches, routeurs, passerelles ou Remote Links depuis la barre d’appareils à gauche. Si elle est masquée, touchez **Appareils** en haut à gauche. Laissez de la place pour les câbles, les adresses et la documentation.

Après sélection, le nom, les interfaces, la position et les réglages réseau peuvent être modifiés selon le type d’appareil.

## 3. Créer les étiquettes à partir des adresses IP et MAC

L’étiquette d’un PC ou d’un portable sur le canevas peut suivre automatiquement sa configuration réseau. Sélectionnez l’appareil et, dans l’inspecteur, choisissez une source sous **Étiquette de l’appareil** :

- **Nom manuel :** affiche le nom saisi,
- **Adresse IP :** affiche l’adresse de l’interface principale,
- **Adresse MAC :** affiche son adresse matérielle,
- **Adresses IP et MAC :** affiche les deux valeurs ensemble.

Le nom manuel reste la valeur de secours lorsque la source choisie n’est pas encore disponible. L’adresse IP facilite les exercices de plan d’adressage ; l’adresse MAC rend les expériences ARP et d’apprentissage du switch plus lisibles sur le canevas.

## 4. Créer les câbles

1. Choisissez **Câble** dans la barre d’outils en bas à gauche.
2. Touchez le premier appareil ou un port libre.
3. Touchez l’appareil ou le port cible.
4. Vérifiez que la ligne est visible et que le port est occupé.
5. Revenez à **Sélectionner** pour déplacer et sélectionner les appareils.

Une liaison directe entre terminaux est possible. Utilisez un switch lorsque plusieurs appareils partagent un LAN.

## 5. Attribuer les adresses IPv4

Pour un essai direct, les deux appareils appartiennent au même réseau :

| Appareil |        Adresse |          Masque | Passerelle par défaut |
| -------- | -------------: | --------------: | --------------------: |
| PC 1     | `192.168.1.10` | `255.255.255.0` |                  vide |
| PC 2     | `192.168.1.20` | `255.255.255.0` |                  vide |

Avec `/24`, les trois premiers groupes sont identiques et le dernier nombre doit être unique.

## 6. Relier deux sous-réseaux

| Zone                    | Adresse du routeur | Terminal        | Passerelle du terminal |
| ----------------------- | ------------------ | --------------- | ---------------------- |
| LAN A `192.168.10.0/24` | `192.168.10.1`     | `192.168.10.10` | `192.168.10.1`         |
| LAN B `192.168.20.0/24` | `192.168.20.1`     | `192.168.20.10` | `192.168.20.1`         |

Le routeur exige une interface dans chaque réseau. Pour vérifier, activez la loupe **L3 IP** : chaque réseau reçoit sa propre zone colorée et le routeur doit toucher chacune d’elles. Sans passerelle correcte, le terminal n’envoie pas les paquets destinés à l’autre réseau au routeur.

## 7. Vérifier avant la simulation

- tous les câbles nécessaires sont présents,
- chaque adresse IPv4 est unique dans son réseau,
- les masques correspondent aux sous-réseaux,
- la passerelle appartient au réseau local du terminal,
- le routeur est adressé des deux côtés,
- les Remote Links forment une paire non ambiguë,
- les serveurs portent des noms explicites.

:::caution
Des IP dupliquées, des réseaux séparés sans routeur, un masque incorrect, une passerelle hors sous-réseau ou un câble absent donnent souvent des symptômes similaires. Dépannez depuis la liaison physique vers l’application.
:::
