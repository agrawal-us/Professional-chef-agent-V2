# Professional Chef Agent

An AI-powered professional chef assistant built with FastAPI and Claude.

## Quick Start (3 commands)

```bash
git clone https://github.com/your-org/chef-agent
cd chef-agent
make setup && make dev
```

## What's Running

| Service     | URL                        | Purpose                        |
|-------------|----------------------------|--------------------------------|
| Backend API | http://localhost:8000      | FastAPI + Claude agents        |
| API Docs    | http://localhost:8000/docs | Swagger UI                     |
| Redis UI    | http://localhost:8081      | Cache browser (dev only)       |

## Environment Setup

Copy `.env.example` to `.env` and fill in the following values:

### Required

| Variable              | Where to Get It                                              |
|-----------------------|--------------------------------------------------------------|
| `ANTHROPIC_API_KEY`   | [console.anthropic.com](https://console.anthropic.com)       |
| `SUPABASE_URL`        | Supabase project Settings → API                              |
| `SUPABASE_SERVICE_KEY`| Supabase project Settings → API → service_role key           |
| `SUPABASE_ANON_KEY`   | Supabase project Settings → API → anon key                   |
| `REDIS_PASSWORD`      | Choose a strong password (used internally between services)  |
| `JWT_SECRET`          | Run: `openssl rand -hex 32`                                  |

### Optional

| Variable           | Default       | Purpose                          |
|--------------------|---------------|----------------------------------|
| `ENVIRONMENT`      | `development` | Controls log verbosity           |
| `LOG_LEVEL`        | `debug`       | `debug`, `info`, `warning`       |
| `MAX_IMAGE_SIZE_MB`| `10`          | Max upload size for image scans  |

## Common Commands

| Command           | Description                                     |
|-------------------|-------------------------------------------------|
| `make setup`      | First-time setup: copy .env and build images    |
| `make up`         | Start all services with logs attached           |
| `make dev`        | Start in dev mode, detached                     |
| `make down`       | Stop all services                               |
| `make logs`       | Tail logs for all services                      |
| `make logs-backend` | Tail backend logs only                        |
| `make shell`      | Open shell inside backend container             |
| `make test`       | Run test suite inside container                 |
| `make lint`       | Run ruff linter and mypy                        |
| `make migrate`    | Apply Supabase migrations (requires supabase CLI)|
| `make build-prod` | Build production image only                     |
| `make health`     | Check backend health endpoint                   |

## Architecture

```
iOS (Expo)
    │
    ▼
Nginx (port 80/443)          ← rate limiting, SSL termination
    │
    ▼
FastAPI Backend (port 8000)
    ├── Anthropic Claude API  ← AI recipe generation & analysis
    ├── Supabase              ← user data, recipes, auth
    └── Redis                 ← caching, rate limit state
```

## Running Tests

```bash
make test
```

Runs `pytest` with coverage inside the backend container. Coverage report is printed to the terminal.

## Production Deployment

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

The production compose file:
- Runs 2 backend replicas with CPU/memory limits
- Adds Nginx in front for load balancing and rate limiting
- Sets `--workers 4` on uvicorn for concurrent request handling

For SSL, add your certificates to `nginx/certs/` and update `nginx/nginx.conf` with the appropriate `ssl_certificate` directives.
