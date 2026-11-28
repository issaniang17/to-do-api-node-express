# To-Do API

API REST developpee avec Node.js et Express pour gerer des utilisateurs et des taches.

Le projet utilise PostgreSQL avec Neon et Sequelize pour les utilisateurs, ainsi que MongoDB avec Mongoose pour les taches.

## Fonctionnalites

- Inscription et connexion des utilisateurs
- Authentification par jeton JWT
- Creation, consultation, modification, suppression et basculement des taches
- Filtrage des taches par champ
- Recherche textuelle dans les titres
- Statistiques des taches

## Technologies

- Node.js
- Express
- PostgreSQL / Neon
- Sequelize
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt
- dotenv
- CORS

## Prerequis

- Node.js
- npm
- Une base PostgreSQL accessible
- Une base MongoDB accessible

## Installation

```bash
npm install
```

Creer un fichier `.env` a la racine du projet avec les variables suivantes :

```env
DB_NAME=votre_base_neon
DB_DIALECT=postgres
DB_USER=votre_utilisateur
DB_PASSWORD=votre_mot_de_passe
DB_HOST=votre_hote_neon
DB_PORT=5432
DB_MONGO=votre_uri_mongodb
KEY_AUTH=votre_cle_secrete_jwt
```

## Demarrage

```bash
npm start
```

Le serveur est accessible sur `http://localhost:3000`.

## Routes

### Accueil

| Methode | Route | Description |
| --- | --- | --- |
| GET | `/` | Retourne le message de bienvenue |

### Authentification

| Methode | Route | Corps JSON | Description |
| --- | --- | --- | --- |
| POST | `/auth/signup` | `{ "email", "password", "prenom", "nom" }` | Cree un utilisateur |
| POST | `/auth/login` | `{ "email", "password" }` | Retourne l'identifiant utilisateur et un jeton JWT |

Exemple de connexion :

```json
{
  "email": "utilisateur@example.com",
  "password": "mot-de-passe"
}
```

### Taches

Toutes les routes ci-dessous necessitent l'en-tete suivant :

```http
Authorization: Bearer VOTRE_JETON
```

| Methode | Route | Description |
| --- | --- | --- |
| GET | `/tasks` | Liste toutes les taches |
| GET | `/tasks?completed=true` | Filtre les taches selon leur statut |
| GET | `/tasks?priority=haute` | Filtre les taches par priorite |
| GET | `/tasks?search=mot` | Recherche une tache par titre |
| GET | `/tasks/stats` | Retourne les statistiques |
| GET | `/tasks/:id` | Retourne une tache |
| POST | `/tasks` | Cree une tache |
| PUT | `/tasks/:id` | Met a jour une tache |
| PATCH | `/tasks/:id/toggle` | Inverse le statut `completed` |
| DELETE | `/tasks/:id` | Supprime une tache |

Exemple de tache :

```json
{
  "title": "Preparer le rapport",
  "description": "Finaliser le rapport du projet",
  "completed": false,
  "priority": "haute"
}
```

Les priorites disponibles sont `haute`, `moyenne` et `basse`.
