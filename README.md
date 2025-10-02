# Shopping API

Stack: Node.js + Express + TypeScript + PostgreSQL + db-migrate + bcrypt + jsonwebtoken + Jasmine/Supertest

## Prerequisites
- Node.js 18+
- Yarn or npm
- PostgreSQL 14+ (locally) or Docker
- A `.env` file at project root

## Environment (.env)

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=shopping_dev
POSTGRES_DB_TEST=shopping_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

SALT_ROUNDS=12
BCRYPT_PASSWORD=<your strong pepper here>
TOKEN_SECRET=<your strong jwt secret here>

PORT=3000
NODE_ENV=development


## Setup & Run
```bash
yarn
# Create DBs (if local PG): 
# psql -U postgres -c "CREATE DATABASE shopping_dev;"
# psql -U postgres -c "CREATE DATABASE shopping_test;"

yarn migrate:up
yarn watch
# server: http://localhost:3000  | health: /api/health

We provide a docker-compose for Postgres + PGAdmin:
yarn docker:up
# PG: localhost:5432  | PGAdmin: http://localhost:5050

To stop:
yarn docker:down

Scripts

yarn watch — compile on change & run server

yarn build && yarn start — build to /build then run

yarn migrate:up / yarn migrate:down — dev migrations

yarn test — migrate test DB then run Jasmine