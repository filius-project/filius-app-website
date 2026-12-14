---
title: Compatibilité FILIUS
description: Contenus .fls modifiables, conservés ou indisponibles sur iPad.
sidebar:
  order: 7
---

Filius on iPad traite le format de projet FILIUS comme un contrat de compatibilité.

## Flux pris en charge

- importer des fichiers `.fls`
- modifier les appareils, liens et configurations connus
- enregistrer et rouvrir les projets
- utiliser les applications simulées prises en charge
- conserver les contenus inconnus dans des limites de sécurité explicites

## Conservé ne signifie pas exécutable

Un contenu JavaBean/XML inconnu peut rester dans le projet sans être exécutable sur l’iPad.

## Remote Link dans la version 2.0

Vous pouvez placer des Remote Links et en associer deux **à l’intérieur d’un même projet** (**Dans ce projet**). Cela relie deux parties d’un schéma dessinées séparément.

La connexion **Autre iPad**, qui relie les simulations de deux iPad par le réseau local, n’est pas active dans la version 2.0. Un projet qui contient déjà une telle configuration la conserve, mais le lien reste inactif et l’inspecteur propose de passer à **Dans ce projet**.

L’implémentation LAN existe et dispose de tests automatisés. Son acceptation finale exige encore deux iPad physiques sur le même réseau local, avec l’autorisation Réseau local d’iPadOS, la découverte automatique, la saisie manuelle d’adresse, la reconnexion et un scénario réaliste en classe.

:::caution[Ne pas encore l’intégrer à un cours]
Utilisez **Dans ce projet** pour une expérience Remote Link qui doit fonctionner de manière fiable aujourd’hui. Ne prévoyez **Autre iPad** qu’après l’enregistrement d’une validation sur deux iPad pour la version concernée.
:::

## Limite de bureau

Les applications arbitraires de l’assistant de bureau nécessitent un compilateur, une JVM et des API non disponibles sur iPad.

:::danger[À vérifier avant le cours]
Ouvrez les projets pédagogiques dans Filius on iPad et testez chaque application nécessaire. Le chargement réussi ne garantit pas l’exécution de tous les contenus de bureau.
:::
