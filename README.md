# Mini CRM Opportunity Tracker

Mini CRM Opportunity Tracker is a secure, full-stack web application for managing a shared sales opportunity pipeline. It supports registration, JWT-based authentication, and backend-enforced ownership checks so users can safely create, update, and delete opportunities.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- Validation: express-validator
- Frontend: React 18, Vite, React Router v6, Axios
- Styling: Plain CSS

## Backend Setup

1. Clone the repository.
2. Open a terminal and run:
   ```bash
   cd backend
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in values.
4. Start the backend server:
   ```bash
   npm run dev
   ```

## Frontend Setup

1. Open a separate terminal and run:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `.env.example` to `.env` and update `VITE_API_URL` if needed.
3. Start the frontend:
   ```bash
   npm run dev
   ```

## Environment Variables

### Backend

- `PORT` - Port the backend listens on (default `5000`).
- `MONGO_URI` - MongoDB connection string.
- `JWT_SECRET` - Secret used to sign JWT tokens.
- `JWT_EXPIRES_IN` - JWT expiration, e.g. `2h`.
- `CLIENT_URL` - Allowed frontend origin for CORS.
- `NODE_ENV` - Application environment (`development` or `production`).

### Frontend

- `VITE_API_URL` - Backend API base URL, for example `http://localhost:5000/api`.

## API Reference

### Auth

| Method | Endpoint | Auth Required | Request Body | Response |
| --- | --- | --- | --- | --- |
| POST | `/api/auth/register` | No | `{ name, email, password }` | `201 { success: true, data: { user: { id, name, email }, token } }` |
| POST | `/api/auth/login` | No | `{ email, password }` | `200 { success: true, data: { user: { id, name, email }, token } }` |
| GET | `/api/auth/me` | Yes | — | `200 { success: true, data: { user: { id, name, email } } }` |

### Opportunities

| Method | Endpoint | Auth Required | Request Body | Response |
| --- | --- | --- | --- | --- |
| GET | `/api/opportunities` | Yes | optional `?stage=&priority=&page=&limit=&sortBy=` | `200 { success: true, data: { opportunities: [...] } }` |
| POST | `/api/opportunities` | Yes | `{ customerName, requirement, contactName?, contactEmail?, contactPhone?, estimatedValue?, stage?, priority?, nextFollowUpDate?, notes? }` | `201 { success: true, data: {...} }` |
| GET | `/api/opportunities/:id` | Yes | — | `200 { success: true, data: {...} }` |
| PUT | `/api/opportunities/:id` | Yes | update allowed fields only | `200 { success: true, data: {...} }` |
| DELETE | `/api/opportunities/:id` | Yes | — | `200 { success: true, data: { message: 'Opportunity deleted successfully' } }` |

## Deployment

### Render (backend)

- Connect your repo to Render.
- Set the root directory to `backend`.
- Use build command: `npm install`.
- Use start command: `npm start`.
- Set environment variables in the Render dashboard:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `JWT_EXPIRES_IN`
  - `CLIENT_URL` (for example `https://your-frontend.vercel.app`)
  - `NODE_ENV=production`
- Render assigns `PORT` dynamically, so the app reads `process.env.PORT`.
- Health check: `GET /api/health`.

### Vercel (frontend)

- Connect your repo to Vercel.
- Set the root directory to `frontend`.
- Use the Vite framework preset.
- Set env var in the Vercel dashboard before build:
  - `VITE_API_URL=https://your-backend.onrender.com/api`
- Note: `VITE_` env vars are baked into the production build at build time.
- Add `frontend/vercel.json` so React Router rewrites all routes to `index.html`.

### MongoDB Atlas

- Use a dedicated MongoDB Atlas user.
- In Atlas Network Access, add `0.0.0.0/0` (or an appropriate CIDR range) because Render uses dynamic outbound IPs.
- Keep `MONGO_URI` secret in Render, not in source control.

## Known Limitations

- No refresh token implementation yet.
- No automated tests are included.
- No rate limiting or request throttling.
- Basic styling is implemented with plain CSS rather than a full design system.

## Test / Demo Credentials

- Register a new account on the app, or use seeded credentials after deployment if available.
- Default credentials are not included in this repository.
