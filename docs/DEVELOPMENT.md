# Development Guide

## Prerequisites
- Node.js 20 or newer
- npm 10 or newer
- MongoDB local instance or hosted connection string

## Repository structure
```
frontend/   React + Vite customer and admin application
backend/    Express REST API
docs/       Architecture and requirements
```

## Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The API defaults to http://localhost:5000. Health check: `GET /api/health`.

## Frontend
In a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
The frontend defaults to http://localhost:5173 and proxies `/api` to the backend.

## Environment
Never commit real credentials. Keep local values in ignored `.env` files and use the example files as documentation.

## Validation
Run `npm run lint` and `npm run build` in the frontend and `npm test` / `npm run lint` in the backend before merging.
