# PMP Quiz — API backend (PHP sans framework · MySQL · JWT · DDEV)

API REST JSON pour l'application PMP Quiz. PHP 8.3 sans framework, MySQL 8,
authentification JWT (HS256), le tout conteneurisé avec **DDEV**.

> Étape 1 de la migration : **backend + infra uniquement**. Le front React
> sera recâblé sur cette API dans une seconde étape. Tout est testable au curl.

## Prérequis

- [DDEV](https://ddev.readthedocs.io/) + Docker
- Node (uniquement pour (re)générer les données de seed depuis les sources TS)

## Démarrage

```bash
# 1. Générer les fichiers de seed JSON depuis les données TypeScript (depuis la racine du repo)
node scripts/gen-seed.mjs        # écrit backend/db/seed/*.json

# 2. Démarrer les conteneurs (depuis backend/)
cd backend
ddev start

# 3. Créer le schéma + charger le contenu (questions dédupliquées, concepts avec pièges d'examen, glossaire, tâches ECO)
ddev exec php db/migrate.php

# 4. URL de l'API
ddev describe        # → https://pmpquiz-api.ddev.site:5174
```

Le `migrate.php` est **ré-exécutable** : il ne recrée pas les tables existantes
et ne recharge que le contenu (les comptes et la progression utilisateur sont
préservés).

## Configuration

Variables d'environnement (définies dans `.ddev/config.yaml`, surchargées en prod) :

| Variable            | Défaut (DDEV)                     | Rôle                                   |
| ------------------- | --------------------------------- | -------------------------------------- |
| `DB_HOST`           | `db`                              | hôte MySQL                             |
| `DB_NAME/USER/PASS` | `db`                              | base / utilisateur / mot de passe      |
| `JWT_SECRET`        | *(dev)* — **à changer en prod**   | clé de signature HS256                 |
| `JWT_TTL`           | `604800` (7 j)                    | durée de vie du token (secondes)       |
| `CORS_ALLOW_ORIGIN` | `*`                               | origine autorisée (ex. l'app Vite)     |

### Hébergement mutualisé (sans vraies variables d'env)

Sur un hébergeur comme LWS (souvent PHP-FPM/LiteSpeed), `.htaccess SetEnv`
n'est pas toujours répercuté vers `getenv()`. Filet de sécurité : copier
`src/env.local.example.php` en `src/env.local.php` (gitignoré) et y mettre
les vraies valeurs — chargé automatiquement par `bootstrap.php` s'il existe,
sans jamais écraser une vraie variable d'environnement déjà définie. En prod,
mettre `CORS_ALLOW_ORIGIN` à l'origine exacte du site plutôt que `*`.

## Endpoints

Base : `https://pmpquiz-api.ddev.site:5174`

### Auth
| Méthode | Route                | Corps                       | Réponse                     |
| ------- | -------------------- | --------------------------- | --------------------------- |
| POST    | `/api/auth/register` | `{email, password}`         | `{token, user}` (201)       |
| POST    | `/api/auth/login`    | `{email, password}`         | `{token, user}`             |
| GET     | `/api/auth/me`       | *(Bearer)*                  | `{user}`                    |

### Profil *(Bearer requis)*
| Méthode | Route                    | Corps                          | Notes                                                |
| ------- | ------------------------ | ------------------------------ | ---------------------------------------------------- |
| PUT     | `/api/profile`           | `{displayName}`                | nom affiché (vide = effacé, 80 car. max)             |
| PUT     | `/api/profile/email`     | `{email, password}`            | mot de passe requis ; renvoie un nouveau `token`     |
| PUT     | `/api/profile/password`  | `{currentPassword, newPassword}` | 8 caractères min., différent de l'actuel            |
| GET     | `/api/profile/export`    | —                              | toutes les données de l'utilisateur (JSON)           |
| DELETE  | `/api/profile/progress`  | `{password}`                   | efface historique, révisions et statistiques         |
| DELETE  | `/api/profile`           | `{password}`                   | supprime le compte (cascade) — 204                   |

Un mot de passe incorrect renvoie **403** (pas 401, réservé à la session expirée).

### Contenu (public)
| Méthode | Route               | Notes                                                             |
| ------- | ------------------- | ---------------------------------------------------------------- |
| GET     | `/api/questions`    | `?mode=easy\|medium\|expert\|exam`, `?task=<id>`, `?difficulty=`, `?limit=` |
| GET     | `/api/concepts`     | fiches de révision                                               |
| GET     | `/api/glossary`     | termes & formules                                                |
| GET     | `/api/eco-tasks`    | 26 tâches de l'ECO 2026 (8 + 10 + 8)                          |

### Données utilisateur *(Bearer requis)*
| Méthode | Route              | Corps / Notes                                            |
| ------- | ------------------ | ------------------------------------------------------- |
| GET     | `/api/attempts`    | historique des quiz                                     |
| POST    | `/api/attempts`    | `{mode,total,correct,domains,durationSec,date?}`        |
| DELETE  | `/api/attempts`    | efface l'historique                                     |
| POST    | `/api/answers`     | `{questionId, correct}` → met à jour SR + stats tâche   |
| GET     | `/api/review/due`  | questions à réviser maintenant (répétition espacée)     |
| GET     | `/api/review/all`  | toutes les questions ratées suivies                     |
| GET     | `/api/task-stats`  | précision cumulée par tâche ECO                         |

## Tests rapides (curl)

```bash
API=https://pmpquiz-api.ddev.site:5174

# santé
curl -s $API/api/health

# contenu public
curl -s "$API/api/questions?mode=easy" | head -c 300
curl -s $API/api/eco-tasks | head -c 300

# inscription → récupère le token
TOKEN=$(curl -s -X POST $API/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"test@example.com","password":"password123"}' | php -r 'echo json_decode(stream_get_contents(STDIN),true)["token"];')

# route protégée
curl -s $API/api/auth/me -H "Authorization: Bearer $TOKEN"

# enregistrer une réponse ratée puis lister les révisions dues
curl -s -X POST $API/api/answers -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' -d '{"questionId":"p01","correct":false}'
curl -s $API/api/review/all -H "Authorization: Bearer $TOKEN" | head -c 300
```

## Débrief IA (optionnel)

`POST /api/ai/study-plan` (JWT) + `GET /api/study-plan` : plan d'étude semaine par semaine (date d'examen, heures par semaine, résultats par tâche ECO, file de révision) ; 3 générations par 24 h, dernier plan conservé dans `study_plans`.

`POST /api/ai/tutor` (JWT) : tuteur « Explique-moi » après une réponse (explication ciblée sur l'option choisie + 4 questions de suivi).

`POST /api/ai/exam-debrief` (JWT) analyse un examen blanc avec l'API Claude : schémas d'erreurs, points forts, priorités par tâche ECO, plan à 7 jours. La clé reste côté serveur ; le prompt est construit depuis la banque de questions (ni nom ni e-mail) ; plafond par utilisateur et par 24 h.

| Variable | Rôle | Défaut |
|---|---|---|
| `ANTHROPIC_API_KEY` | clé API (sans elle : 503 `ai-unavailable`, l'interface l'indique) | — |
| `AI_MODEL` | modèle utilisé | `claude-sonnet-5-5` |
| `AI_DAILY_LIMIT` | débriefs max par utilisateur / 24 h | `5` |
| `AI_TUTOR_DAILY_LIMIT` | messages max du tuteur « Explique-moi » par utilisateur / 24 h | `30` |

Sous DDEV, créer `.ddev/config.local.yaml` (ignoré par git) :

```yaml
web_environment:
  - ANTHROPIC_API_KEY=sk-ant-...
```

puis `ddev restart`. Ailleurs : variables d'environnement ou `src/env.local.php`.

## Régénérer le seed

Le contenu vit encore dans les sources TypeScript (`src/data/*.ts`). Après toute
modification du contenu, régénérez les JSON puis rechargez :

```bash
node scripts/gen-seed.mjs
cd backend && ddev exec php db/migrate.php
```

## Architecture

```
backend/
  .ddev/config.yaml         # conteneurs (php 8.3, mysql 8.0), env (JWT_SECRET…)
  public/index.php          # front controller : CORS, routes, dispatch
  src/
    bootstrap.php           # autoloader PSR-4 (App\ → src/)
    Config.php              # env → config (DB, JWT, CORS)
    Database.php            # PDO singleton
    Jwt.php                 # JWT HS256 (encode/decode), sans dépendance
    Auth.php                # émission de token + middleware Bearer
    Request.php / Response.php
    Router.php              # routeur à placeholders {param}
    Questions.php           # hydratation questions + options
    Controllers/
      AuthController.php     # register / login / me (bcrypt + JWT)
      ContentController.php  # questions (par mode/tâche/difficulté), concepts, glossaire, eco-tasks
      QuizController.php     # tentatives, /answers (SR SM-2 + stats), review, task-stats
  db/
    schema.sql              # tables (utf8mb4, InnoDB, FK)
    migrate.php             # applique le schéma + seed depuis db/seed/
    seed/*.json             # contenu généré depuis les sources TS
```
