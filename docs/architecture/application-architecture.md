# Kubernetes Mastery Application Architecture

## 1. Purpose

This document defines the authoritative application architecture for the Kubernetes Mastery project.

The project progressively evolves from local development into a production-oriented Kubernetes architecture.

## 2. Application Architecture

```text
USER
  |
  v
FRONTEND (React + Vite)
  |
  | HTTP
  v
BACKEND (Python + FastAPI)
  |
  | PostgreSQL Protocol
  v
POSTGRESQL (postgresql:5432)
```

## 3. Current Infrastructure

```text
AWS EC2 - Amazon Linux
|
+-- Kubernetes Cluster
    |
    +-- Namespace: kubernetes-mastery
        |
        +-- PostgreSQL Deployment
        |   +-- PostgreSQL Pod
        |
        +-- PostgreSQL Service
        |
        +-- PostgreSQL Secret
        |
        +-- PersistentVolumeClaim
            |
            +-- PersistentVolume
```

The Git repository is maintained separately on the Windows development machine and synchronized with GitHub.

## 4. Current Application State

- React + Vite frontend has been created.
- Python + FastAPI backend has been created.
- PostgreSQL has been deployed inside Kubernetes.
- Frontend-to-backend communication is not yet implemented.
- Backend-to-PostgreSQL communication is not yet implemented.

These connections will be implemented in subsequent Phase 1 steps.

## 5. Component Responsibilities

| Component | Responsibility |
|---|---|
| React + Vite | User interface |
| FastAPI | REST API and application logic |
| PostgreSQL | Persistent application data |
| Kubernetes | Runs and manages application workloads |
| Service | Provides stable network access to workloads |
| Secret | Stores sensitive database configuration |
| PersistentVolumeClaim | Requests persistent storage |
| PersistentVolume | Provides persistent storage |

## 6. Kubernetes Namespace

All current application Kubernetes resources use:

`kubernetes-mastery`

Future application workloads will use the same namespace unless a later architecture decision changes this strategy.

## 7. Current PostgreSQL Resources

Namespace: `kubernetes-mastery`

- Deployment: `postgresql`
- Pod: `postgresql-*`
- Service: `postgresql`
- Secret: `postgresql-secret`
- PersistentVolumeClaim: `postgresql-pvc`
- PersistentVolume: `postgresql-pv`

## 8. PostgreSQL Network Endpoint

Applications inside the Kubernetes cluster must use:

`postgresql:5432`

The PostgreSQL Pod IP must not be used as the permanent application endpoint.

The Kubernetes ClusterIP Service provides stable network access to the PostgreSQL Pod.

PostgreSQL must not be exposed externally.

## 9. Target Communication Flow

```text
USER
  |
  v
React + Vite
  |
  | HTTP
  v
Python + FastAPI
  |
  | PostgreSQL Protocol
  v
postgresql:5432
  |
  v
PostgreSQL ClusterIP Service
  |
  v
PostgreSQL Pod
  |
  v
PersistentVolumeClaim
  |
  v
PersistentVolume
```

## 10. Current Database Architecture

```text
FastAPI (future connection)
  |
  v
postgresql:5432
  |
  v
PostgreSQL Service
  |
  v
PostgreSQL Pod
  |
  v
PersistentVolumeClaim
  |
  v
PersistentVolume
```

## 11. Deployment Evolution

The application will progressively evolve through:

1. Local Development
2. Docker
3. Self-Managed Kubernetes
4. Helm / Kustomize
5. GitHub Actions
6. Amazon ECR
7. Argo CD
8. Amazon EKS
9. Amazon RDS PostgreSQL

## 12. Current Phase 1 State

- React + Vite frontend created.
- Python + FastAPI backend created.
- PostgreSQL deployed inside Kubernetes.
- PostgreSQL Service and persistent storage verified.
- Frontend-to-backend communication pending.
- Backend-to-PostgreSQL communication pending.

## 13. Next Implementation Step

Phase 1 - Step 10: Connect Frontend to Backend.

The application will progressively establish the communication paths defined in this architecture.