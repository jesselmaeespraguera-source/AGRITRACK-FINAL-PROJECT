# AgriTrack integration (Vue 3 + NestJS + PostgreSQL)

This workspace contains the updated frontend and backend. The frontend now authenticates against the NestJS API using JWT and loads/saves farms, crops, plantings, harvests, inventory and operational activity records through the API. The backend TypeORM driver is PostgreSQL.

## 1. PostgreSQL

Create a PostgreSQL database named `agritrack` (for example in pgAdmin or with `createdb agritrack`). Configure `Backend/.env` from `Backend/.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password
DB_DATABASE=agritrack
DB_SYNCHRONIZE=true
PORT=3000
JWT_SECRET=use-a-long-random-secret-value
JWT_EXPIRES_IN=1d
CORS_ORIGIN=http://localhost:5173
```

`DB_SYNCHRONIZE=true` is for local development on a new database so TypeORM creates the tables. For production, set it to `false` and use reviewed migrations. Do not commit `.env` or use the example JWT secret in production.

## 2. Start the backend

```bash
cd Backend
npm install
npm run build
npm run start:dev
```

API health check: `http://localhost:3000/api`

## 3. Start the frontend

Create `AgriTrackVue/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Then:

```bash
cd AgriTrackVue
npm install
npm run dev
```

Open the Vite URL, normally `http://localhost:5173`.

## 4. Create the first account

The hardcoded demo login was removed. Register an account by sending:

```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{"full_name":"Farm Administrator","email":"admin@agritrack.com","password":"AgriTrack123!"}
```

Registration currently assigns the `manager` role. If you need an `admin` account, update that account's `role` to `admin` directly in PostgreSQL after registration, or use a controlled seed script. Then sign in from the frontend with that account.

## Integration notes / remaining backend gaps

- Harvest records are linked to an existing planting because the backend schema requires `planting_id`; the frontend resolves the selected farm/crop pair to a planting and explains when one does not exist.
- Rejected/damaged crop entries are currently stored as operational activity rows because the supplied backend has no dedicated losses table/entity.
- The supplied backend has no inventory transaction-history table/API. The frontend's transaction history is therefore not persisted by this integration.
- The dashboard's Farm Members UI is not fully backed by the supplied user/member model: the API links existing user IDs to farms, while the UI asks for names/emails and custom roles. It should be redesigned around existing accounts before relying on it.
- Existing backend endpoints enforce role and farm ownership rules. Some actions (such as delete) may correctly return 403 for a manager/worker.
