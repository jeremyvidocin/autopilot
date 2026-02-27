# ⚡ AutoPilot — Visual Workflow Automation Engine

Application web d'automatisation de workflows avec éditeur visuel drag & drop, moteur d'exécution et scheduling.

## Stack technique

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React 18, Vite, Tailwind CSS, React Flow (@xyflow/react) |
| **Backend** | Node.js 22, Express 4, Sequelize ORM |
| **Database** | PostgreSQL 16 |
| **Auth** | JWT (JSON Web Tokens), bcrypt |
| **Engine** | Moteur d'exécution custom (graph traversal), node-cron |
| **Docs** | Swagger / OpenAPI |
| **DevOps** | Docker Compose |

## Fonctionnalités

- **Éditeur visuel** de workflows avec drag & drop (React Flow)
- **8 types de nœuds** : Manual, Webhook, Cron, HTTP Request, Transform, Condition, Delay, Log
- **Moteur d'exécution** avec traversée de graphe (BFS), gestion des conditions (branching true/false)
- **Webhooks** : déclenchez un workflow via HTTP POST
- **Cron scheduling** : exécution automatique sur planification
- **Timeline d'exécution** : logs détaillés de chaque étape (input/output/durée)
- **Authentification JWT**
- **Documentation API** interactive (Swagger)

## Démarrage rapide

```bash
# 1. Lancer PostgreSQL
docker compose up -d

# 2. Installer les dépendances
cd backend && npm install
cd ../frontend && npm install

# 3. Seeder la base
cd ../backend && npm run seed

# 4. Démarrer
cd .. && npm run dev:backend    # Terminal 1 → http://localhost:5001
npm run dev:frontend             # Terminal 2 → http://localhost:5174
```

### Compte démo

- **Email** : demo@autopilot.dev
- **Mot de passe** : demo123

## Architecture

```
autopilot/
├── backend/
│   └── src/
│       ├── config/          # Database, Swagger
│       ├── controllers/     # HTTP handlers
│       ├── engine/          # ⚡ Workflow executor + scheduler
│       │   ├── executor.js  # Graph traversal engine (BFS)
│       │   ├── scheduler.js # Cron job manager
│       │   └── nodes/       # Node type handlers (HTTP, Transform, Condition...)
│       ├── middleware/      # Auth, error handling
│       ├── models/          # Sequelize models (User, Workflow, Execution, ExecutionLog)
│       ├── routes/          # API routes
│       ├── services/        # Business logic
│       ├── utils/           # JWT, bcrypt, ApiError
│       └── validators/      # express-validator
├── frontend/
│   └── src/
│       ├── api/             # Axios modules
│       ├── components/
│       │   ├── editor/      # React Flow visual editor + custom nodes
│       │   ├── execution/   # Execution timeline
│       │   └── layout/      # Sidebar, Layout
│       ├── context/         # AuthContext
│       ├── pages/           # Login, Workflows, Editor, Executions
│       └── router/          # React Router
└── docker-compose.yml
```

## Licence

MIT — Jérémy Vidocin
