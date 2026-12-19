# EventHub — Plateforme de gestion et de réservation des événements des clubs étudiants

> **Mini-projet Angular 22** — Évaluation Pratique  
> **Module** : Développement côté client · Framework côté client  
> **Public** : Étudiants de 2e année DSI — ISET Radès  
> **Année universitaire** : 2026 – 2027  
> **Auteur** : Ghaith Mnasri (`botti33`)  
> **Dépôt** : https://github.com/botti33/angular-mini-project-ghaith-mnasri


## 1. Présentation du projet

**EventHub** est une application web monopage (SPA) conçue avec **Angular 22** (CLI 22.x, architecture 100 % composants **standalone**, signals réactifs et nouveau flux de contrôle `@if`, `@for`, `@switch`, `@defer`).

Elle résout le problème de gestion et d'inscription aux événements organisés par les différents clubs universitaires (robotique, informatique, entrepreneuriat, sport, loisirs, etc.) en permettant :

- La consultation, le filtrage et le tri des événements avec suivi en temps réel des places disponibles ;
- La réservation de places (1 à 4 places par étudiant) avec gestion immédiate du quota de places ;
- La gestion et l'annulation de ses réservations personnelles ;
- La publication de nouveaux événements pour les organisateurs autorisés ;
- L'authentification simulée côté client (rôles `etudiant` et `organisateur`) avec sécurisation des routes par guards fonctionnels.


## 2. Jalons livrés

### 2.1 Jalon J0 — Lancement

**Éléments mis en place :**

- **Initialisation du projet** : Angular CLI 22.1.8 en mode standalone strict, sans `NgModule`.
- **Modèles de données TypeScript** (`src/app/modeles/`) :
  - `evenement.ts` — type `Categorie` (`'atelier' | 'conference' | 'competition' | 'sortie'`) et interface `Evenement`.
  - `reservation.ts` — interface `Reservation`.
  - `utilisateur.ts` — interface `Utilisateur` (rôles `'etudiant' | 'organisateur'`, champ `motDePasse`).
  - `index.ts` — baril d'export.
- **Jeu de données initial** (`src/app/donnees/`) :
  - `evenements.ts` — 10 événements réalistes couvrant les 4 catégories, avec au moins un complet (`placesReservees === capacite`), un à une seule place restante, un déjà passé, et un mix gratuit/payant.
  - `utilisateurs.ts` — comptes de démonstration.
  - `reservations.ts` — réservations initiales pour tests.
  - `index.ts` — baril d'export.
- **Convention de nommage** : fichiers sans suffixe redondant (ET-02).

### 2.2 Jalon J1 — Catalogue filtrable et trié

**Objectif :** transformer la liste statique en catalogue interactif (recherche, tri, badges, message vide, chargement différé).

**Livré :**

- **Pipes personnalisés** (`src/app/pipes/`) :
  - `filtre-evenements-pipe.ts` — filtre les événements par titre (insensible à la casse, recherche par sous-chaîne).
  - `tri-evenements-pipe.ts` — trie par titre (`asc` / `desc`) ; retourne un **nouveau** tableau (immuabilité).
- **Contrôles de recherche et de tri** dans `liste.html` (`ngModel` + `FormsModule`).
- **Chaînage des pipes** dans la boucle `@for` : `evenements() | filtreEvenements:recherche | triEvenements:tri`.
- **Bloc `@empty`** : message si aucun événement ne correspond.
- **Badges de catégorie** via `@switch` dans `badge-categorie.ts` (4 catégories + `@default`) avec le pipe intégré `uppercase`.
- **Chargement différé du pied de page** via `@defer (on viewport)` dans `app.html`, avec `@placeholder` et `@loading`.

**Exigences couvertes :** ET-03 (contrôle de flux moderne, pipes personnalisés, chaînage), ET-04 (recherche, tri, badges, chargement différé).

### 2.3 Jalon J2 — Affichage contextuel des places

**Objectif :** remplacer « Places disponibles : X » par un message contextuel distinguant les situations critiques, avec un **seuil paramétrable**.

**Livré :**

- **Pipe `etat-places-pipe.ts`** — prend un `Evenement` et un seuil optionnel (défaut : `5`) :

| Places restantes | Message affiché | Exemple |
| :--- | :--- | :--- |
| `≤ 0` | `Complet` | Complet |
| `= 1` | `Dernière place !` | Dernière place ! |
| `2 → seuil` | `Plus que N places` | Plus que 3 places |
| `> seuil` | `N places disponibles` | 8 places disponibles |

- **Seuil surchargeable depuis le template** : `{{ evenement | etatPlaces:10 }}`.
- **Utilisation** dans `carte-evenement.html` et `detail.html`.
- **Aucune mutation** de l'événement ; le pipe retourne uniquement une chaîne.

**Exigences couvertes :** ET-04 (pipe paramétré, valeur par défaut, logique à 4 cas, cohérence liste/détail).

### 2.4 Jalon J3 — Navigation multi-écrans et sécurisation

**Objectif :** passer d'une application monopage à une vraie SPA multi-écrans avec routes paramétrées, lazy loading et guards fonctionnels.

**Livré :**

- **Service `session.ts`** — gestion de l'utilisateur connecté :
  - signals `connecte`, `nom`, `email`, `role` ;
  - méthodes `connecter(email, role)` et `deconnecter()`.
- **Page `Connexion`** — formulaire minimal (email + rôle), redirection vers la page demandée via `?retour=...`.
- **Guards fonctionnels** (`src/app/guards/`) :
  - `auth-guard-guard.ts` — vérifie `session.connecte()`, sinon redirige vers `/connexion?retour=<url-demandée>`.
  - `organisateur-guard-guard.ts` — vérifie `session.role() === 'organisateur'`, sinon redirige vers `/evenements` (si connecté) ou `/connexion` (si non connecté).
- **Routes déclarées** dans `app.routes.ts` :

| URL | Écran | Particularité |
| :--- | :--- | :--- |
| `/` | Accueil | Page d'entrée avec lien vers le catalogue |
| `/evenements` | Catalogue | Liste filtrable et triable |
| `/evenements/:id` | Détail | **Route paramétrée** — l'`id` vient de l'URL |
| `/connexion` | Connexion | Formulaire minimal (email + rôle) |
| `/mes-reservations` | Mes réservations | **Protégée** + **lazy loading** |
| `/evenements/:id/reservation` | Réservation | **Protégée** + **lazy loading** |
| `/nouvel-evenement` | Nouvel événement | **Protégée** + **lazy loading** + **double guard** |
| `/**` | Page introuvable | Route joker pour URL inconnues |

- **`provideRouter(routes, withComponentInputBinding())`** dans `app.config.ts` — les paramètres d'URL (`:id`, `?retour`) sont automatiquement injectés dans les `@Input()` des composants.
- **Menu de navigation** dans `app.html` avec `routerLink`, `routerLinkActive="actif"`, et `[routerLinkActiveOptions]="{ exact: true }"` sur l'accueil.
- **`<router-outlet />`** dans `app.html`.
- **Déconnexion** dans le menu — remplace « Connexion » par un bouton « Déconnexion ({{ session.nom() }}) » quand l'utilisateur est connecté.

**Exigences couvertes :** ET-06 (routage multi-écrans, routes paramétrées, joker, guards fonctionnels, lazy loading, binding des paramètres, mémorisation d'URL).

### 2.5 Jalon J4 — Inscription à un événement

**Objectif :** permettre à un étudiant authentifié de réserver entre 1 et 4 places via un formulaire réactif validé, accessible depuis le détail et protégé par `authGuard`.

**Livré :**

- **Formulaire réactif** `FormGroup` + `FormControl` (aucun `ngModel` dans le formulaire d'inscription).
- **Contrôles et règles de validation :**

| Champ | Type de contrôle | Règles de validation |
| :--- | :--- | :--- |
| `nomParticipant` | Texte | Obligatoire, au moins deux mots (prénom + nom) |
| `email` | Texte | Obligatoire, format d'adresse email valide |
| `telephone` | Texte | Facultatif, 8 chiffres s'il est renseigné |
| `nbPlaces` | Nombre | Obligatoire, entre 1 et `placesRestantes` |
| `motivation` | Zone de texte | Obligatoire, au moins 20 caractères |
| `conditions` | Case à cocher | Doit être cochée |

- **Validateurs intégrés** : `required`, `email`, `pattern(/^[0-9]{8}$/)`, `min(1)`, `minLength(20)`, `requiredTrue`.
- **Validateurs personnalisés** (`src/app/validateurs/`) :
  - `nom-complet.ts` — impose au moins deux mots (prénom + nom).
  - `places-disponibles.ts` — **factory** paramétrée ; borne haute dynamique calculée depuis `placesRestantes`.
  - `date-future.ts` — rejette les dates passées (utilisé pour la publication d'un nouvel événement).
- **Messages d'erreur** par champ (`hasError(...)`), affichés uniquement après interaction (`touched`).
- **Route protégée** `/evenements/:id/reservation` — `canActivate: [authGuard]`.
- **Lien « S'inscrire »** dans `detail.html`, conditionné à `session.connecte() && evenement.placesReservees < evenement.capacite`.
- **Effets de bord à la soumission** :
  - incrémentation de `placesReservees` (`Evenements.reserver(id, nb)`) ;
  - enregistrement de la réservation (`Reservations.ajouter(...)`) ;
  - message de confirmation avec lien vers `/mes-reservations` ;
  - réinitialisation du formulaire (`form.reset()`).

**Exigences couvertes :** ET-05 (formulaires réactifs, validation, messages d'erreur), ET-06 (sécurisation, UX conditionnelle, cohérence des données).

### 2.6 Jalon J5 — Gestion des réservations et logique métier

**Objectif :** centraliser toute la logique métier dans des **services injectables** et rendre le compteur du menu réactif sans communication directe entre composants.

**Livré :**

#### Service `Evenements` (`src/app/services/evenements.ts`)

- signal **privé** `_evenements` encapsulé ;
- signal **lecture seule** `evenements` exposé via `.asReadonly()` ;
- méthodes `lister()`, `trouver(id)`, `reserver(id, nbPlaces)`, `ajouter(...)` ;
- mises à jour **immuables** via `.update()` + `.map()` + spread `{ ...e, prop: ... }`.

#### Service `Reservations` (`src/app/services/reservations.ts`)

- signal **privé** `_liste` + signal **lecture seule** `liste` ;
- méthodes `ajouter(...)`, `annuler(evenementId, email)`, `estReserve(evenementId, email)`, `parEmail(email)` ;
- `annuler()` via `.filter()` — jamais de `.splice()` ;
- `estReserve()` via `.some()` — retourne `boolean`.

#### Service `Session` (`src/app/services/session.ts`)

- signals `connecte`, `nom`, `email`, `role` ;
- méthodes `connecter(email, role)` et `deconnecter()`.

#### Compteur menu réactif

- getter `nbReservations` dans `App` qui lit `reservations.liste()` et `session.email()` ;
- le compteur `Mes réservations ({{ nbReservations }})` se met à jour **automatiquement** après toute réservation ou annulation ;
- **aucun `@Output`, aucun `@Input`, aucun `EventEmitter`** : le service partagé est le seul canal de communication.

#### Page `MesReservations`

- affichage des réservations de l'utilisateur connecté avec :
  - titre de l'événement résolu via `Evenements.trouver(evenementId)` ;
  - date formatée avec `DatePipe` ;
  - nombre de places réservées ;
- bouton **Annuler** qui appelle directement `Reservations.annuler(evenementId, email)` ;
- bloc `@empty` avec lien vers le catalogue si aucune réservation.

#### Anti-doublon

- dans `reservation.html`, branche `@else if (reservations.estReserve(evenement.id, session.email()))` : le formulaire est masqué si l'utilisateur est déjà inscrit.

#### Cohérence email

- dans `reservation.ts`, la soumission utilise **`this.session.email()`** (et non `v.email`) pour garantir que l'email enregistré correspond toujours à celui de la session.

**Exigences couvertes :** ET-07 (architecture en services, séparation des responsabilités), ET-08 (réactivité, communication inter-composants), ET-09 (portée des fournisseurs, expérience singleton vs instance locale).


## 3. Comptes de démonstration

L'authentification est simulée côté client avec conservation de la session en mémoire (signals) :

| Identifiant (Email) | Mot de passe | Rôle | Droits d'accès |
| :--- | :--- | :--- | :--- |
| `etudiant@iset.tn` | `etudiant123` | `etudiant` | Consulter, réserver (1 à 4 places), voir/annuler ses réservations |
| `club@iset.tn` | `club123` | `organisateur` | Tous les droits étudiant + créer de nouveaux événements |
| *Visiteur (non connecté)* | — | `visiteur` | Consultation de la liste, filtres, recherche, page détail |


## 4. Installation et exécution

### Prérequis

- **Node.js** (v20+ ou v22+)
- **NPM** (v10+ ou v11+)

### Installation des dépendances

```bash
npm install
```

### Lancement du serveur de développement

```bash
npm start
# ou
ng serve
```

Accéder à l'application sur [http://localhost:4200/](http://localhost:4200/).

### Compilation de production (vérification ET-11)

```bash
npm run build
```

Vérifie qu'il n'y a aucune erreur de compilation TypeScript ou Angular.

### Tests unitaires

```bash
npm test
```


## 5. Architecture du projet

L'architecture suit les recommandations du cahier des charges et la convention de nommage Angular 22 (fichiers sans suffixe redondant, `ET-02`) :

```text
src/app/
├── app.ts                     # Composant racine (standalone)
├── app.html                   # Template racine (menu + router-outlet)
├── app.css                    # Styles du menu et de la racine
├── app.routes.ts              # Configuration du routage
├── app.config.ts              # Configuration de l'application (provideRouter)
│
├── modeles/                   # Interfaces et types métier
│   ├── evenement.ts           # Interface Evenement & type Categorie
│   ├── reservation.ts         # Interface Reservation
│   ├── utilisateur.ts         # Interface Utilisateur & type Role
│   └── index.ts               # Baril d'export
│
├── donnees/                   # Données initiales en mémoire
│   ├── evenements.ts          # 10 événements initiaux
│   ├── utilisateurs.ts        # Comptes de démonstration
│   ├── reservations.ts        # Réservations initiales
│   └── index.ts               # Baril d'export
│
├── services/                  # Logique métier (singletons)
│   ├── session.ts             # Session utilisateur (connecte, nom, email, role)
│   ├── evenements.ts          # Catalogue + reserver() + ajouter()
│   └── reservations.ts        # ajouter(), annuler(), estReserve(), parEmail()
│
├── guards/                    # Protection des routes
│   ├── auth-guard-guard.ts    # Vérifie connecte() → sinon /connexion?retour=...
│   └── organisateur-guard-guard.ts  # Vérifie role() === 'organisateur'
│
├── validateurs/               # Validation personnalisée
│   ├── nom-complet.ts         # ≥ 2 mots (prénom + nom)
│   ├── places-disponibles.ts  # Factory max dynamique
│   └── date-future.ts         # Rejette les dates passées
│
├── pipes/                     # Transformation de données
│   ├── filtre-evenements-pipe.ts   # Filtre par titre
│   ├── tri-evenements-pipe.ts      # Tri alphabétique asc/desc
│   └── etat-places-pipe.ts         # 4 cas + seuil défaut 5
│
├── composants/                # Composants réutilisables
│   ├── en-tete/               # Header
│   ├── pied-page/             # Footer (chargé en @defer)
│   ├── badge-categorie/       # @switch + uppercase
│   └── carte-evenement/       # Carte + routerLink détail
│
└── pages/                     # Écrans routés
    ├── accueil/               # Page d'entrée
    ├── liste/                 # Catalogue filtrable + triable
    ├── detail/                # Détail d'un événement
    ├── connexion/             # Formulaire de connexion
    ├── reservation/           # Formulaire d'inscription — lazy + guard
    ├── mes-reservations/      # Liste des réservations — lazy + guard
    ├── nouvel-evenement/      # Création d'événement — lazy + 2 guards
    └── introuvable/           # Route **
```


## 6. Scénario de validation complet (ET-11)

```bash
npm install
ng serve --open
```

### Déroulé de test

1. `/` → **Accueil** → clic « Voir le catalogue ».
2. `/evenements` → liste, recherche, tri, badges, état des places.
3. Clic « Voir le détail » → `/evenements/1`.
4. `/evenements/999` → « Cet événement n'existe pas ».
5. `/nimportequoi` → **Page introuvable**.
6. « S'inscrire » sans être connecté → redirigé vers `/connexion?retour=...`.
7. **Connexion** `etudiant@iset.tn` + rôle `Étudiant` → retour au formulaire.
8. **Remplir** (nom `Test User`, motivation ≥ 20 caractères, conditions cochées) → **Réserver**.
9. **Menu** → `Mes réservations (1)`.
10. `/mes-reservations` → carte avec titre + date + bouton **Annuler**.
11. Retour sur le même événement → « Vous avez déjà réservé » (formulaire masqué).
12. **Annuler** → carte disparaît + compteur → `(0)`.
13. **Connexion** `club@iset.tn` + rôle `Organisateur` → `/nouvel-evenement` accessible.
14. **Créer** un événement → apparaît dans la liste.
15. **F12 → Network** → visite `/mes-reservations` → chunk JS téléchargé (lazy loading).


## 7. Récapitulatif des exigences

| Jalon | Exigences | Thème |
| :--- | :--- | :--- |
| J0 — Lancement | ET-01, ET-02 | CLI standalone, modèles, données initiales |
| J1 — Catalogue filtrable et trié | ET-03, ET-04 | Contrôle de flux, pipes personnalisés, `@defer` |
| J2 — Affichage contextuel des places | ET-04 | Pipe paramétré avec seuil |
| J3 — Navigation multi-écrans | ET-06 | Router, routes paramétrées, lazy loading, guards |
| J4 — Inscription à un événement | ET-05, ET-06 | Formulaires réactifs, validateurs personnalisés |
| J5 — Gestion des réservations | ET-07, ET-08, ET-09 | Services injectables, signals, immuabilité |
| Validation globale | ET-11 | Compilation de production sans erreur |