# Development Guide

## Prerequisites
- Node.js 20 or newer
- npm 10 or newer
- MongoDB local instance or hosted connection string

## Deployed application endpoints
- Frontend: https://palplumbingandhardware.vercel.app
- Backend: https://palplumbingandhardwarebackend.vercel.app

The frontend uses `VITE_API_BASE_URL` to select its API origin. Set it in the frontend Vercel project's Production environment to `https://palplumbingandhardwarebackend.vercel.app/api`. For local development, leave it blank so Vite proxies `/api` to localhost:5000.

The backend must allow the exact frontend origin through `CORS_ORIGINS`. Set the backend Vercel environment variable to `https://palplumbingandhardware.vercel.app` (plus any preview origins you explicitly want to permit). Do not put database credentials in frontend environment variables.

## Repository structure
- `frontend/`: React + Vite customer and admin application.
- `backend/`: Express REST API.
- `docs/`: Architecture and requirements.

## Backend local setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The API defaults to http://localhost:5000. Health check: `GET /api/health`.

## Frontend local setup
In a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
The frontend defaults to http://localhost:5173 and proxies `/api` to the backend.

## Validation
Run `npm run lint` and `npm run build` in the frontend and `npm test` / `npm run lint` in the backend before merging.
