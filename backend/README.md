# Kubernetes Mastery Backend

The backend service for the Kubernetes Mastery application.

## Technology
- Python
- FastAPI
- Uvicorn

## Application Entry Point
`app.main:app`

## Run Locally

From the `backend` directory, activate the virtual environment and run:

```powershell
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

## API Endpoints

- `GET /` — Returns application information.
- `GET /health` — Returns application health status.

## API Documentation

Open: http://127.0.0.1:8000/docs

## Database

PostgreSQL integration will be added in a later phase.