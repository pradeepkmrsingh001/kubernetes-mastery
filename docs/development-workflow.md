# Kubernetes Mastery Development Workflow

## Application Flow

React + Vite
    |
    v
FastAPI
    |
    v
PostgreSQL Service
    |
    v
PostgreSQL Pod

## Development Startup Order

1. Verify PostgreSQL.
2. Start PostgreSQL port-forward.
3. Start FastAPI.
4. Start React + Vite.
5. Verify backend health.
6. Verify database connectivity.
7. Run frontend validation.

## PostgreSQL Verification

```bash
kubectl get pods -n kubernetes-mastery
kubectl get service postgresql -n kubernetes-mastery
```

## PostgreSQL Port Forward

```bash
kubectl port-forward -n kubernetes-mastery service/postgresql 15432:5432
```

Keep the existing port-forward running. Do not start a duplicate.

## FastAPI Startup

```bash
cd ~/kubernetes-mastery/backend
source .venv/bin/activate
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## Backend Health Checks

```bash
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/health/database
```

## React + Vite Startup

```bash
cd ~/kubernetes-mastery/frontend
npm run dev
```

If Vite is already running, reuse that terminal.

## Frontend Validation

```bash
cd ~/kubernetes-mastery/frontend
npm run lint
npm run build
```

## Git Checkpoint

```bash
cd ~/kubernetes-mastery
git status
git diff --check
```

## Important Notes

- Keep PostgreSQL port-forward running while using the backend.
- Keep FastAPI and Vite running during development.
- Do not recreate Kubernetes resources every time.
- Do not start duplicate processes.# Kubernetes Mastery Development Workflow
