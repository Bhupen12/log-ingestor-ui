# Log Ingestor & Query Interface

A full-stack log ingestion and search system.

## Tech Stack

- Backend: Node.js, Express, TypeScript, Elasticsearch
- Frontend: SvelteKit, Tailwind CSS
- Infra: Docker

---

## Setup Instructions

### Backend

```bash
git clone https://github.com/Bhupen12/log-ingestor-api.git
cd <backend-folder>
pnpm i
docker compose up -d
pnpm dev
```

Backend runs on: http://localhost:3000

---

### API Testing

All endpoints are available in:

```
api.rest
```

Use it to test ingestion and search APIs.

---

### Frontend

```bash
git clone https://github.com/Bhupen12/log-ingestor-ui.git
cd <frontend-folder>
pnpm i
pnpm dev
```

Frontend runs on: http://localhost:5173

---

## Features

- Log ingestion via HTTP
- Full-text search
- Structured filtering
- Date range filtering
- Pagination
- Clean UI

---

## Example Query

```bash
GET /logs?level=error&message=connect&from=0&size=10
```

---

## Notes

- Elasticsearch runs in single-node mode
- Uses optimized index mapping
- Pagination uses from + size