# A001 — Modification de l'état d'un livre

## Specification

| Élément    | Valeur                                                                    |
| ---------- | ------------------------------------------------------------------------- |
| **Statut** | Brouillon — à valider                                                     |
| **Date**   | 2026-12-24                                                                |
| **Auteur** | Product Owner                                                             |
| **Projet** | Clean Bookstore Manager — librairie coopérative « Du Pain et des livres » |

### 1. Contexte et problème

Aujourd'hui, le logiciel permet à un·e libraire d'enregistrer un livre, puis de l'indiquer comme « disponible à la vente ». Une fois disponible, le livre ne peut plus changer d'état : il n'existe aucun moyen de le retirer de la vente, puis éventuellement de le remettre en vente.

Cette situation ne correspond pas à la réalité d'une librairie, où la mise à la vente d'un livre n'est ni définitive ni irréversible : un ouvrage peut être retiré temporairement (présentation, rupture, erreur de saisie, choix éditorial), ne plus être proposé, ou être remis en vente plus tard.

Le besoin exprimé est donc de pouvoir faire évoluer l'état d'un livre de façon réaliste, en distinguant les transitions légitimes des transitions interdites. À ce stade, aucun cas d'usage précis n'est arrêté : ce document a pour objectif de cadrer le problème, proposer un vocabulaire et des états candidats, et lister les points à trancher.

### 2. Objectifs du besoin

- Permettre à un·e libraire de faire évoluer l'état d'un livre au-delà de la seule mise à la vente initiale.
- Garantir que seules des transitions métier cohérentes sont possibles, et refuser les autres de manière compréhensible.
- Donner une vision claire et partagée de l'état d'un livre pour les libraires, les comptables et les clients.
- Rester fidèle à l'esprit du projet : itératif, minimal, sans modéliser tous les états imaginables.

### 3. Bénéfices attendus

**Pour la librairie**

- Des informations d'état plus justes, donc une gestion plus fiable.
- Moins de contournements (fiche recréée, note interne) pour signaler qu'un livre n'est plus proposé.

**Pour les libraires**

- Pouvoir retirer un livre de la vente et le remettre en vente sans ressaisie.
- Un retour explicite lorsqu'une action sur l'état n'est pas permise.

**Pour les autres rôles**

- Pour le comptable et le client : une information cohérente sur le fait qu'un livre est ou non proposé à la vente (dans le respect des règles de consultation actuelles, notamment du prix).
- Aucun changement du parcours de consultation du prix n'est attendu à ce stade.

### 4. Utilisateurs concernés et droits d'action

| Rôle      | Est-il concerné par le changement d'état ? | Hypothèse de droit                                                 |
| --------- | ------------------------------------------ | ------------------------------------------------------------------ |
| Libraire  | Oui, acteur principal                      | Peut faire évoluer l'état d'un livre                               |
| Comptable | Indirectement (consultation)               | Consulte l'état, ne le modifie pas                                 |
| Client    | Indirectement (consultation)               | Consulte l'état ou l'information de disponibilité, ne modifie rien |

> **Hypothèse :** seul·e un·e libraire peut modifier l'état d'un livre.
>
> **Point à confirmer :** un comptable est-il autorisé à rendre un livre disponible à la vente ? La documentation du projet mentionne cette possibilité à certains endroits, alors que le parcours décrit aujourd'hui l'attribue au libraire. Ce point doit être tranché avant de définir les droits sur les nouvelles transitions (voir questions ouvertes).

### 5. Périmètre

#### Dans le périmètre (hypothèses à valider)

- Définir les états candidats d'un livre et leur signification métier.
- Définir les transitions autorisées et interdites entre ces états.
- Permettre à un·e libraire de demander un changement d'état et d'obtenir un refus clair si la transition est invalide.
- Préserver le comportement existant : enregistrement d'un livre, mise à la vente, consultation du prix.
- Garantir la cohérence des livres déjà enregistrés.

#### Hors périmètre (hypothèses à valider)

- **La vente au comptant** et l'encaissement.
- **Le stock multi-exemplaires** : suivi du nombre d'exemplaires physiques, disponibilité par exemplaire.
- **La gestion des commandes fournisseurs**, des réassorts et des réceptions.
- **La suppression définitive** d'un livre et l'archivage réglementaire.
- **La modification des autres informations** d'un livre (titre, prix, ISBN).
- **La gestion des réductions** et de la politique tarifaire.
- **Un historique détaillé et auditable** des changements d'état (à évaluer, voir section 7).
- **Les états intermédiaires logistiques** (commandé, en transit, en cours de réception).
- **Une nouvelle interface** : le besoin doit pouvoir être servi par les canaux existants (ligne de commande et API), sans promesse d'ergonomie particulière.

### 6. Description fonctionnelle du besoin

#### 6.1 Niveau d'analyse : ouvrage ou exemplaire ?

Le logiciel raisonne aujourd'hui au niveau de l'**ouvrage** (sa **fiche article** dans le vocabulaire des logiciels de librairie), identifié par son ISBN : un titre, un prix, une disponibilité. Il ne distingue pas les exemplaires physiques d'un même ouvrage.

> **Hypothèse :** A001 reste au niveau de l'ouvrage (sa fiche article), par cohérence avec le modèle actuel et par respect du principe YAGNI.
>
> **Question ouverte :** certains états (notamment « épuisé ») n'ont de sens qu'au niveau des exemplaires. Faut-il les écarter d'A001 ou les traiter au niveau de l'ouvrage avec une signification approchée ?

#### 6.2 Vocabulaire candidat

| Terme candidat            | Définition proposée                                                                                  | Statut                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| **Enregistré**            | Le livre est connu du logiciel, mais n'est pas proposé à la vente. État initial à la création.       | Acquis (existant)                           |
| **Disponible à la vente** | Le livre est proposé à la vente.                                                                     | Acquis (existant)                           |
| **Retiré de la vente**    | Le livre a été proposé à la vente, puis ne l'est plus. Le retrait peut être temporaire ou définitif. | Hypothèse                                   |
| **Épuisé**                | Le livre n'est plus disponible faute d'exemplaires.                                                  | Hypothèse, probablement hors périmètre A001 |
| **Archivé / Supprimé**    | Le livre n'est plus géré dans le logiciel.                                                           | Hypothèse, hors périmètre A001              |

> **Hypothèse de départ :** retenir trois états pour A001 — **Enregistré**, **Disponible à la vente**, **Retiré de la vente** — et laisser « Épuisé » et « Archivé » à des itérations ultérieures.

#### 6.3 Transitions envisagées

| État actuel           | État cible            | Légitime ? | Statut                                                                          |
| --------------------- | --------------------- | ---------- | ------------------------------------------------------------------------------- |
| Enregistré            | Disponible à la vente | Oui        | Acquis (existant)                                                               |
| Enregistré            | Retiré de la vente    | À trancher | Hypothèse : plutôt non (un livre jamais mis en vente n'a pas à être « retiré ») |
| Disponible à la vente | Retiré de la vente    | Oui        | Hypothèse à valider                                                             |
| Retiré de la vente    | Disponible à la vente | Oui        | Hypothèse à valider (remise en vente)                                           |
| Disponible à la vente | Disponible à la vente | Non        | Acquis : refusé aujourd'hui                                                     |
| Retiré de la vente    | Retiré de la vente    | À trancher | Hypothèse : refusé ou sans effet                                                |
| Disponible à la vente | Enregistré            | Non        | Hypothèse : interdit (retour en arrière sans signification)                     |
| Retiré de la vente    | Enregistré            | Non        | Hypothèse : interdit                                                            |
| Enregistré            | Épuisé                | Non        | Hors périmètre A001                                                             |
| Retiré de la vente    | Épuisé                | À trancher | Hors périmètre A001                                                             |

#### 6.4 Représentation simplifiée du cycle de vie envisagé

```text
Enregistré ──► Disponible à la vente ──► Retiré de la vente
                      ▲                         │
                      └─────────────────────────┘
                            remise en vente
```

> Les flèches en pointillé ou les allers-retours doivent être confirmés : la remise en vente est une hypothèse forte, pas une décision validée.

### 7. Règles métier et invariants (propositions)

1. **Un seul état à la fois.** Un livre se trouve toujours dans exactement un état parmi les états retenus. Les états sont mutuellement exclusifs.
2. **État initial.** Un livre nouvellement enregistré est dans l'état « Enregistré ».
3. **Transitions autorisées uniquement.** Seules les transitions listées comme légitimes sont permises.
4. **Transition invalide refusée.** Toute tentative de transition interdite est rejetée avec un message métier compréhensible, et l'état du livre reste inchangé. Aucune donnée n'est modifiée partiellement.
5. **Pas de retour à l'état initial.** Une fois quitté, l'état « Enregistré » ne peut pas être retrouvé.
6. **Habilitation.** Seul·e un·e libraire peut demander un changement d'état (hypothèse à confirmer).
7. **Identité du livre.** Un changement d'état ne modifie ni l'ISBN, ni le titre, ni le prix.
8. **Cohérence avec l'existant.** Un livre déjà « Disponible à la vente » reste valide ; un livre déjà « Enregistré » reste valide. Aucun livre existant ne doit devenir incohérent.
9. **Traçabilité (à trancher).** Faut-il conserver qui a changé l'état, quand, et d'où vers où ? Hypothèse : non nécessaire pour A001 ; à confirmer et, le cas échéant, traité comme un besoin distinct.

### 8. User stories et critères d'acceptation

#### US-1 — Retirer un livre de la vente

_En tant que libraire, je veux retirer un livre de la vente afin qu'il ne soit plus proposé._

```gherkin
Étant donné un livre « Disponible à la vente »
Quand un libraire demande à le retirer de la vente
Alors le livre passe à l'état « Retiré de la vente »
Et son titre, son ISBN et son prix restent inchangés
```

#### US-2 — Remettre un livre retiré en vente

_En tant que libraire, je veux remettre en vente un livre retiré afin de le proposer à nouveau._

```gherkin
Étant donné un livre « Retiré de la vente »
Quand un libraire demande à le remettre en vente
Alors le livre passe à l'état « Disponible à la vente »
```

> **Hypothèse :** US-2 dépend de la validation de la remise en vente comme transition légitime.

#### US-3 — Refuser une transition interdite

_En tant que libraire, je veux être informé·e lorsqu'une transition n'est pas permise, afin de comprendre pourquoi l'état n'a pas changé._

```gherkin
Étant donné un livre « Retiré de la vente »
Quand un libraire demande à le retirer de nouveau
Alors l'action est refusée avec un message compréhensible
Et le livre reste « Retiré de la vente »
```

```gherkin
Étant donné un livre « Disponible à la vente »
Quand un libraire demande à le repasser à l'état « Enregistré »
Alors l'action est refusée avec un message compréhensible
Et le livre reste « Disponible à la vente »
```

#### US-4 — Conserver le comportement existant

```gherkin
Étant donné un livre « Enregistré »
Quand un libraire le rend disponible à la vente
Alors le livre passe à l'état « Disponible à la vente »
```

```gherkin
Étant donné un livre déjà « Disponible à la vente »
Quand un libraire demande à le rendre disponible à la vente
Alors l'action est refusée avec un message compréhensible
Et le livre reste « Disponible à la vente »
```

#### US-5 — Consultation cohérente par les autres rôles

_En tant que comptable ou client, je veux que l'état affiché d'un livre soit cohérent avec les actions du libraire._

```gherkin
Étant donné un livre retiré de la vente par un libraire
Quand un comptable ou un client consulte les informations du livre
Alors l'état « Retiré de la vente » est reflété
Et les règles actuelles de consultation du prix restent applicables
```

> **Hypothèse :** la consultation du prix pour un livre retiré de la vente reste possible comme aujourd'hui ; ce point est à confirmer.

### 9. Critères de succès

- Un·e libraire peut retirer un livre de la vente, puis le remettre en vente, sans ressaisie.
- Toute transition interdite est refusée avec un message compréhensible, sans altérer l'état du livre.
- Le parcours existant (enregistrer un livre, le rendre disponible, consulter le prix) fonctionne comme avant.
- Les livres déjà présents dans le logiciel restent cohérents et exploitables.
- Le nombre d'états retenus reste minimal : chaque état retenu correspond à un besoin métier validé.

### 10. Risques et points d'attention

| Risque                         | Point d'attention                                                                                                                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sur-modélisation               | Ne pas introduire d'emblée tous les états imaginables. Commencer par le plus petit ensemble qui répond au besoin.                                                           |
| Confusion ouvrage / exemplaire | « Épuisé » n'a de sens qu'avec un suivi des exemplaires. Le signaler comme limite du niveau fiche article.                                                                  |
| Incohérence avec l'existant    | La mise à la vente d'un livre déjà disponible doit continuer d'être refusée. Ne pas casser ce comportement.                                                                 |
| Livres déjà en base            | Les livres existants sont soit « Enregistré », soit « Disponible à la vente ». Aucun traitement de transformation ne devrait être nécessaire, mais il faut le vérifier.     |
| Droits des rôles               | Trancher la question du rôle autorisé (libraire seul, ou libraire et comptable ?).                                                                                          |
| Consultation du prix           | Décider si un livre retiré reste consultable avec son prix, pour le comptable et pour le client.                                                                            |
| Concurrence                    | Deux changements d'état simultanés sur le même livre doivent produire un résultat cohérent (un seul gagnant, l'autre refusé).                                               |
| Traçabilité                    | Ne pas ajouter d'historique tant que le besoin n'est pas confirmé.                                                                                                          |
| Pédagogie du projet            | Rester lisible et aligné avec les trois capacités actuelles du logiciel ; A001 remplace la mise à la vente unique par une évolution d'état, sans ajouter de domaine annexe. |

### 11. Questions ouvertes

1. Les trois états « Enregistré », « Disponible à la vente » et « Retiré de la vente » sont-ils suffisants pour A001 ?
2. La remise en vente d'un livre retiré est-elle un besoin réel dès A001 ?
3. Un livre jamais mis en vente peut-il être « retiré de la vente », ou doit-il seulement être annulé/archivé plus tard ?
4. Que faire si un·e libraire demande une transition vers l'état où le livre se trouve déjà : refus explicite ou absence d'effet ?
5. Qui peut modifier l'état : le libraire seul, ou aussi le comptable ?
6. Le client doit-il voir l'état d'un livre, ou seulement l'information « disponible / non disponible » ?
7. Le prix d'un livre retiré de la vente reste-t-il consultable par le comptable et par le client ?
8. Que signifie exactement « Épuisé » au niveau de la fiche article de l'ouvrage, et faut-il l'exclure d'A001 ?
9. Un retrait de la vente doit-il être justifié, ou est-ce inutile à ce stade ?
10. Faut-il conserver une trace de qui a changé l'état et quand, dès A001 ou plus tard ?
11. Les états doivent-ils être visibles à l'identique depuis la ligne de commande et l'API ?
12. Peut-on supprimer un livre, ou cela relève-t-il d'un besoin distinct ?

### 12. Hors-sujet et suites potentielles

- **A002 (à définir) — Gestion des exemplaires** : distinguer l'ouvrage de ses exemplaires physiques, suivi du stock et disponibilité réelle.
- **A003 (à définir) — Vente au comptant** : encaissement d'une vente et impact sur le stock.
- **Commandes fournisseurs et réassort** : cycle d'approvisionnement, réception.
- **Modification des informations d'un livre** : titre, prix, ISBN après enregistrement.
- **Archivage / suppression** d'un livre et règles de conservation.
- **Historique et audit** des changements d'état.
- **États logistiques avancés** : commandé, en transit, en réception, réservé.
- **Politique tarifaire et réductions** : au-delà de la consultation actuelle du prix.

## Analyse technique

### Objectifs

- implémenter ce changement d'état via la design pattern [State](https://refactoring.guru/design-patterns/state)

## Un aperçu des changements d'Etat

```mermaid

stateDiagram

state "enregistré" as registered
state "disponible à la vente" as available_for_sale
state "retiré de la vente" as withdraw

[*]-->registered : Par qui ? Seulement les Libraires/Comptables
registered-->available_for_sale : Par qui ? Seulement les Libraires/Comptables
available_for_sale --> withdraw : Par qui ? Seulement les Libraires/Comptables
withdraw --> available_for_sale : Par qui ? Seulement les Libraires/Comptables
withdraw --> [*]

```

### Quelle implémentation ?

```mermaid
classDiagram

    class Book {
        +markAsAvailableForSale() Book
        +markWithdrawn() Book
        +readonly IBookState state
        +get isAvailableForSale() boolean
        +get status() BookState
    }

    class IBookState <<interface>> {
        +readonly BookState status
        +markAvailableForSale() IBookState
        +markWithdrawn() IBookState
    }

    class BookState <<enumeration>> {
        REGISTERED
        AVAILABLEFORSALE
        WITHDRAWN
    }

    class BookAvailableForSaleState {}
    class BookWithdrawnState {}
    class BookRegisteredState {}

    Book o-- IBookState
    IBookState <|.. BookAvailableForSaleState
    IBookState <|.. BookWithdrawnState
    IBookState <|.. BookRegisteredState
    IBookState ..> BookState

```
