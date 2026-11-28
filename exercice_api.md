# 📝 Mini-Exercice : API de Gestion de Tâches (To-Do API)

**Objectif :** Créer une API RESTful avec Express.js pour gérer une liste de tâches quotidiennes.

## Consignes

### 1. Préparation du projet
- Initialisez un nouveau projet Node.js (`npm init -y`).
- Installez le framework Express (`npm install express`).
- Séparez votre code en 3 fichiers : `data.js`, `app.js`, et `server.js`.

### 2. Les données (`data.js`)
- Créez un tableau contenant au moins 10 tâches.
- Chaque tâche (objet) doit posséder exactement 5 propriétés, par exemple : `id`, `title` (titre de la tâche), `description`, `completed` (un booléen : `true` ou `false`), et `priority` (priorité : "haute", "moyenne" ou "basse").
- Exportez ce tableau.

### 3. Les routes de l'API (`app.js`)
- **`GET /`** : Retourne un message de bienvenue de votre choix.
- **`GET /tasks`** : Retourne la liste de toutes les tâches. 
  - *Contrainte :* Gérez les paramètres d'URL (`req.query`). Si le client appelle `e`, ne retournez que les tâches terminées. S'il appelle `GET /tasks?priority=haute`, retournez uniquement celles ayant une priorité haute.
- **`GET /tasks/:id`** : Retourne une tâGET /tasks?completed=truche spécifique selon son ID. Si l'ID n'existe pas, renvoyez une erreur HTTP 404.
- **`POST /tasks`** : Ajoute une nouvelle tâche au tableau.
  - *Contrainte :* Le `title` est obligatoire et doit faire au moins 3 caractères. La `priority` doit obligatoirement être "haute", "moyenne" ou "basse". Si ces conditions ne sont pas remplies, renvoyez une erreur HTTP 400 (Bad Request).
- **`PUT /tasks/:id`** : Met à jour complètement une tâche existante (appliquez les mêmes validations que pour le POST).
- **`PATCH /tasks/:id/toggle`** : Créez cette route spécifique pour inverser facilement l'état de la tâche (si `completed` était `false`, il passe à `true`, et inversement) sans modifier le reste.
- **`DELETE /tasks/:id`** : Supprime une tâche de la liste (renvoyez une erreur 404 si l'ID n'existe pas).

### 4. Le serveur (`server.js`)
- Importez l'application Express et lancez le serveur sur le port `5000` (ou un autre de votre choix).
- Affichez un message dans la console indiquant que le serveur tourne.

---

**⭐ Bonus (Pour les plus avancés) :**
1. **Statistiques :** Créez une route `GET /tasks/stats` qui retourne un objet JSON de statistiques (ex: `totalTasks`, `completedTasks`, `highPriorityTasks`). 
   *(💡 Piège pédagogique : demandez-leur où placer cette route par rapport à `GET /tasks/:id` pour qu'Express ne pense pas que "stats" est un ID !)*
2. **Recherche Textuelle :** Permettez la recherche par mot-clé dans le titre avec un appel du type `GET /tasks?search=mot`.

---

## 🎨 Partie 2 : Le Mini-Frontend (React + TypeScript)

Une fois l'API fonctionnelle, le but est de créer une interface pour la consommer.

### 1. Initialisation
- Créez un projet React avec Vite (modèle TypeScript) : `npm create vite@latest frontend -- --template react-ts`
- (Optionnel) Installez `axios` pour faciliter vos requêtes HTTP.
- 🚨 **Problème classique (CORS) :** Puisque le frontend et le backend tournent sur des ports différents, le navigateur va bloquer les requêtes. Vous devrez installer le middleware `cors` (`npm i cors`) sur votre backend Express et l'activer (`app.use(cors())`).

### 2. Fonctionnalités attendues
- **Affichage (Read) :** Au montage du composant, récupérez et affichez la liste des tâches (`GET /tasks`).
- **Ajout (Create) :** Créez un formulaire contrôlé pour ajouter une nouvelle tâche. Gérez l'affichage des erreurs si l'API renvoie un statut 400.
- **Action rapide (Update) :** Sur chaque tâche, ajoutez un bouton pour inverser son statut (utilise la route `PATCH /tasks/:id/toggle`).
- **Suppression (Delete) :** Un bouton avec une icône de corbeille pour supprimer une tâche.

### 3. Typage (TypeScript)
- Créez une `interface Task` qui reflète parfaitement la structure de votre backend.
- Utilisez-la pour typer correctement vos variables d'état (ex: `const [tasks, setTasks] = useState<Task[]>([])`).
