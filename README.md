"Kozgan.kz" is a hybrid social tree for Kazakh families. This mono-repo hosts:

- **Frontend**: Next.js 14 + Tailwind + shadcn-inspired UI with React Flow tree visualization.
- **Backend**: NestJS with TypeORM talking to PostgreSQL and providing person search / relationship endpoints, forum threads, and subscription exposure.
- **Database**: Postgres with a closure-style `male_line_path` table and 100-person Kazakh sample set seeded through `sql/init.sql`.

## Running the stack

1. Build and run everything via Docker Compose:
   ```bash
   docker compose up --build
   ```
   - Backend exposes `http://localhost:4000/api`.
   - Frontend runs on `http://localhost:3000` and forwards API calls to the backend service.
   - Postgres is initialized with `sql/init.sql` (looks for 100-nodes + tags, threads, users, subscriptions).

2. For local development:
   - Frontend: `cd apps/frontend && npm install && npm run dev`.
   - Backend: `cd apps/backend && npm install && npm run start:dev`.
   - Postgres: point TypeORM at a local Postgres instance using `.env` or `docker compose` network.

## Database schema & fixtures

- `sql/init.sql` defines tables: `persons`, `tags`, `person_tags`, `male_line_path`, `users`, `subscriptions`, `threads`, `posts`.
- A helper script `scripts/generate_seed.py` can regenerate the 100-person Kazakh sample set and the derived closure table/male lineage.

## Key features

- Interactive family tree powered by React Flow + Dagre layout and clickable nodes.
- Search UI with autocomplete, filters, and focal node detail panel.
- REST endpoints for tree browsing, search, forum threads, and billing data.
- Dockerfiles for frontend/backend plus a Compose manifest that ties them together with Postgres.

Need additions or want to extend the search/search provider? Run the script in `scripts/generate_seed.py` to refresh `sql/init.sql` before bringing up Postgres.
