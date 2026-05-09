# Clean Bookstore Software manager


## Contexte métier

Du `Pain et des livres` est une librairie coopérative fictive. Ce logiciel a pour objectif d'aider les salarié.e.s de la coopérative dans leurs activité quotidienne.

## Envies avec ce projet

- créer un POC de logiciel de gestion de librairie coopérative en respectant si possibles les principes de la clean architecture
- faire en sorte que ce logiciel ne soit pas lié à une base de donnée particulière, a un framework donné  ou encore à un ORM donné et donc pas extension essayer qu'il soit possible de changer d'ORM, de DB ou de framework facilement
- faire en sorte que l'on puisse intéragir de plusieures manières avec le logiciel (via l'interface graphique - la UI -, en CLI ou via une API)
- essayer d'utiliser le minimum de librairies externes (framework, ORM, ...) et si c'est nécessaire utiliser les plus légères possibles en terme de poid mais aussi en terme de fonctionalité
- d'essayer de construire le logiciel de manière itérative en gardant en tête le principe [you ain't gonna need it](https://fr.wikipedia.org/wiki/YAGNI)


## Ce qu'il me semble important de garder à l'esprit 

### Pourquoi la clean architecture ?

La clean architecture a principalement pour objectif de :

- d'aider à ce que le logiciel soit indépendant par rapport à un **framework**
- d'aider à ce que le logiciel soit indépendant par rapport à une **base de donnée**
- d'aider à ce que le logiciel soit indépendant par rapport à la manière dont il sera utilisé (api, UI, ...)
- d'aider à ce que le logiciel soit indépendant par rapport à des outils tiers

Cette architecture permet aussi de remettre à plus tard certaines décisions architecturales sans arrêter le développement de la plateforme


### Définition d'un acteur

Un des piliers de la clean architecture est le principe de `Single Responsability` (SRP). Que Robert C Martin défini comme

> A module should be responsible to one, and only one, actor.

**Important** La notion d'acteur : 

En clean architecture un acteur, est un ou un groupe de personnes morale ou physique ou un système informatique extérieur dont les besoins vis à vis du logicel peuvent nécessiter un changement dans le logiciel.

## Les uses cases que je souhaite implémenter 

1. Un libraire doit pouvoir indiqué de manière pérène qu'un livre est disponible à la vente
2. Un libraire ou un comptable ou un client "normal" doit pouvoir connaître le prix de vente de son livre et les réductions éventuelles auxquelles iel a droit


A noter que : 

- les comptables et les libraires sont tous et toutes responsable de la gestion du stock


## Organisation du code 

```
infrastructure/
application/
domain/
├─ entities/

```
### Couche Infrastructue

- fait le lien entre le monde extérieur et le logiciel

### Application

- contient les règles métiers de l'application
- contient les `use cases`
- contient les abstractions (les `Ports`) qui permettent de communiquer avec la couche infrastructure

Un `Use Case` est ne opération au sein du projet qui va modifier l'état d'un logiciel (le "state" du logiciel)

Le use-case :

- orchestre le métier
- applique les règles métier
- manipule les objets métier


### Domain

La couche "Domain" contient toutes les règles métiers qui doivent être appliquées quel que soit le contexte où elles seront utilisées

### Journal de bord

08/05 - Implémentation du premier use case Un libraire doit pouvoir indiqué de manière pérène qu'un livre est disponible à la vente