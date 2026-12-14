---
title: Documentation
description: Découvrir Filius on iPad, ses modes de travail et la compatibilité des projets FILIUS.
sidebar:
  order: 1
---

Filius on iPad est une application iPad native pour concevoir, configurer et simuler des réseaux informatiques. Cette documentation distingue les fonctions confirmées des éléments planifiés ou expérimentaux.

## Parcours recommandé

1. Suivez le [démarrage rapide](/fr/quickstart/).
2. Découvrez toutes les zones dans [Interface et commandes](./interface/).
3. Choisissez les bons éléments avec [Appareils et connexions](./devices/).
4. Construisez le réseau en [mode conception](./design/), puis passez en mode [Simuler](./simulation/).
5. Installez les clients et services décrits dans [Applications simulées](./applications/).
6. Vérifiez la [compatibilité](./compatibility/) avant le cours et utilisez le [dépannage](./troubleshooting/) en cas de problème.

:::note[État de publication]
La disponibilité sur l’App Store sera annoncée séparément. Les dépôts sources, les bases de licence, les informations de confidentialité et les coordonnées de l’éditeur sont déjà documentés publiquement.
:::

## Trois étapes

- **Concevoir :** placer les appareils et créer la topologie.
- **Configurer :** définir adresses, routes, services et applications.
- **Simuler :** produire du trafic, le suivre dans les échanges de données et expliquer le résultat.

L’app propose en haut les trois modes correspondants : **Conception**, **Simuler** et **Documenter**. La version 2.0 apporte la loupe des couches, le panneau Échanges de données avec les paquets en enveloppes, un bureau d’ordinateur inspiré du Mac et l’app Logiciels. **Réglages › Apparence › Disposition classique** garde l’interface de la version 1.0 disponible.

## Expériences réseau avancées

L’implémentation iPad actuelle permet plusieurs expériences au-delà du premier ping :

- [Fonctions réseau](./networking/) : DNS avec enregistrements `A`, `MX` et `NS`, résolution récursive et administration web d’un routeur ou d’une passerelle,
- [Applications simulées](./applications/) : hôtes virtuels du serveur web, réponses et suppressions dans le client de messagerie,
- [Simuler](./simulation/) : perte globale de paquets, capture au format TSV et rapport détaillé expurgé,
- [Mode conception](./design/) : étiquettes issues du nom, de l’adresse IP, de l’adresse MAC ou des deux adresses,
- [Compatibilité](./compatibility/) : état de Remote Link dans la version 2.0.

L’article de développement [De la référence Java à l’iPad](/fr/news/java-ipad-parity/) explique comment ces écarts ont été identifiés, implémentés et vérifiés.
