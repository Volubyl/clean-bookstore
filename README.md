# Clean Bookstore Software manager

## Contexte métier

Du `Pain et des livres` est une librairie coopérative fictive. Ce logiciel a pour objectif d'aider les salarié.e.s de la coopérative dans leurs activité quotidienne.

### Les use cases que je souhaite implémenter

1. Un libraire doit pouvoir enregistrer un livre
2. Un libraire doit pouvoir indiquer qu'un livre est disponible à la vente
3. Un libraire ou un comptable ou un client "normal" doit pouvoir connaître le prix de vente de son livre et les réductions éventuelles auxquelles iel a droit

### Vocabulaire métier (français - anglais)

| En français | En anglais |
| ----------- | ---------- |
| Libraire    | Bookseller |
| Livre       | Book       |

### Modélisation du domaine

#### Légende

```mermaid
erDiagram
A 1 to zero or more B: one_to_zero

A 1 to 1 B: one_to_one
```

### Schéma

```mermaid

erDiagram
    Bookseller 1 to zero or more Books: register
    Bookseller 1 to zero or more Books: make_available_for_sale
    Accountant 1 to zero or more Books: make_available_for_sale
    Users 1 to 1 Accountant : is_an
    Users 1 to 1 Bookseller : is_an


```

## A propos de l'implémentation

### Le système de couche

J'ai fais le choix de diviser le logiciel en 4 couches, les voici en partant de l'extérieur vers l'intérieur

```bash
            ┌────────────────────────────────┐
            │           Présentation         │
            │  ┌──────────────────────────┐  │
            │  │         Infrastructure   │  │
            │  │  ┌────────────────────┐  │  │
            │  │  │      Application   │  │  │
Flux des données  │  ┌─────────────┐   │  │  │
         ───┼──┼──┼──┼─► Domain    │   │  │  │
            │  │  │  └─────────────┘   │  │  │
            │  │  └────────────────────┘  │  │
            │  │                          │  │
            │  └──────────────────────────┘  │
            │                                │
            └────────────────────────────────┘
```

#### Couche "Présentation"

La couche "présentation" se compose d'une série d'adaptateurs qui convertissent les données du format le mieux adapté aux use case et aux entités vers le format le mieux adapté aux composants externes, tels que la base de données ou le Web. Par exemple, cette couche englobe l'ensemble de l'architecture MVC d'une interface utilisateur graphique.

Dans ce logicel, c'est elle qui contiendra le code spécifique pour faire fonctionnr l'API ou le CLI

#### Couche Infrastructue

Cette couche agit comme une bibliothèque de soutien pour toutes les autres couches. Elle fournit la communication entre les couches, implémente la persistance des objets métier, contient les bibliothèques auxiliaires de la couche d’interface utilisateur, etc

#### Couche Application

C’est une couche fine qui coordonne l’activité de l’application. Elle ne contient pas de logique métier. Elle ne recèle pas l’état des objets métier, mais elle peut détenir l’état de la progression d’une tâche applicative.

- contient les règles métiers de l'application
- contient les `use cases`
- contient les abstractions (les `Ports`) qui permettent de communiquer avec la couche infrastructure

Un `Use Case` est ne opération au sein du projet qui va modifier l'état d'un logiciel (le "state" du logiciel)

Le use-case :

- orchestre le métier
- applique les règles métier
- manipule les objets métier

#### Couche Domaine

La couche "Domaien" contient toutes les règles métiers qui doivent être appliquées quel que soit le contexte où elles seront utilisées. C'est aussi elle qui défini les besoins (le plus souvent en définissant des interfaces) que les autres couchent viendront implémentées.

Cette couche contient les informations sur le domaine. C’est le cœur du logiciel métier. L’état des objets métier est renfermé ici. La persistance des objets métier et peut-être aussi leur état est délégué à la couche infrastructure.

#### Comment les couches intérragissent entre elles ?

```mermaid id="d08l0k"
flowchart TD

    subgraph PRESENTATION ["🟦 Presentation Layer"]
        UI[Controllers / REST / UI]
    end

    subgraph APPLICATION ["🟨 Application Layer"]
        UC[Use Cases]
    end

    subgraph DOMAIN ["🟩 Domain Layer"]
        ENT[Entities / Business Rules]
        REPO[Repository Interfaces]
    end

    subgraph INFRA ["🟥 Infrastructure Layer"]
        DB[(Database)]
        API[External APIs]
        REPOIMPL[Repository Implementations]
    end

    UI -->|Déclenche un cas d’usage| UC

    UC -->|Applique les règles métier| ENT

    UC -->|Utilise des abstractions| REPO

    REPOIMPL -.->|Implémente| REPO

    REPOIMPL -->|Lit / Écrit| DB

    REPOIMPL -->|Appels HTTP / SDK| API
```

## Envies avec ce projet

- créer un POC de logiciel de gestion de librairie coopérative en respectant si possible les principes de la clean architecture
- faire en sorte que ce logiciel ne soit pas lié à une base de données particulière, a un framework donné ou encore à un ORM donné et donc, par extension, essayer qu'il soit possible de changer d'ORM, de DB ou de framework facilement
- faire en sorte que l'on puisse interagir de plusieurs manières avec le logiciel (via l'interface graphique - la UI -, en CLI ou via une API)
  Essayer d'utiliser le minimum de librairies externes (framework, ORM, ...) et si c'est nécessaire utiliser les plus légères possibles en termes de poids mais aussi en terme de fonctionnalité.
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

Un des piliers de la clean architecture est le principe de `Single Responsability` (SRP). Que Robert C. Martin définit comme

> A module should be responsible to one, and only one, actor.

En Clean Architecture, un acteur, est un ou un groupe de personnes morale ou physique ou un système informatique extérieur dont les besoins vis-à-vis du logiciel peuvent nécessiter un changement dans le logiciel.

### Notion d'invariant

En DDD, un `invariant` sont ces règles qui doivent être maintenues à chaque fois que les données changent.

Si l'on prend le use case suivant :

> Un libraire doit pouvoir indiqué de manière pérène qu'un livre est disponible à la vente

La notion de disponibilité d'un livre à la vente est un invariant de la classe `Book` (qui est l'entité qui représente dans le logiciel un livre). Il sera donc de la responsabilité de `Book` de vérifier si il est disponible à la vente ou pas.

## Notion de value object

## Les complexité que je ressens

### De la difficulté à nommer les choses

Pour prendre un exemple concrèt, c'est difficile pour moi de savoir comment nommer les dossiers représentant les différentes couches métier. Comparer les articles de blog, les livres, et d'autres sources ne rendent pas la chose plus aisée.

La notion d'"application" ce terme est très polysémique :

- dans certains logiciels cela peut représenter le point d'entrée du logiciel ou le repertoire contenant tout le code
- en clean architecture ça sera plus l'endroit du code où l'on placera les règles métiers du logiciel
- dans certains cas application est le mot choisi pour traduire le concept de logiciel

Je pensais trouver dans le livre [implementing clean architecture](https://cleanarchitecture.io/) ou dans [clean architecture : A Craftsman's Guide to Software Structure and Design](https://www.fnac.com/livre-numerique/a19431559/Robert-Martin-Clean-Architecture).

Malheureusement pas vraiment ...

Je pense dès lors que, comme l'indique, [cet article : "Application / Domain / Infrastructure : des mots de la Layered Hexagonal Clean Architecture ?"](https://blog.octo.com/application-domain-infrastructure-des-mots-de-la-layered-hexagonal-clean-architecture) l'important c'est plus de définir le rôle de chaque couche que le nom qu'on lui donnera

## Mes sources

1. Domain Driven Design Quickly. Disponnible en PDF [ici](http://seedstack.org/pdf/DDDViteFait.pdf)
2. L'article original de Robert C Martin à propos de la clean architecture disponnible en ligne [ici](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
