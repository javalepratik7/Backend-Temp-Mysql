## ============================================================
##  AUTH ROUTES  — /api/v1/auth
##  Base URL: http://localhost:5000
##  Replace <ACCESS_TOKEN> and <REFRESH_TOKEN> with real values
## ============================================================


## ── AUTH: Register New User ─────────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Admin@1234",
    "role": "member"
  }'


## ── AUTH: Register Admin User ───────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Super Admin",
    "email": "admin@example.com",
    "password": "Admin@1234",
    "role": "admin"
  }'


## ── AUTH: Register Manager User ─────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Project Manager",
    "email": "manager@example.com",
    "password": "Manager@1234",
    "role": "manager"
  }'


## ── AUTH: Login ─────────────────────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@npd.com",
    "password": "Admin@1234"
  }'


## ── AUTH: Login as Manager ───────────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "manager@npd.com",
    "password": "Manager@1234"
  }'


## ── AUTH: Login as Member ────────────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "member@npd.com",
    "password": "Member@1234"
  }'


## ── AUTH: Refresh Access Token ───────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<REFRESH_TOKEN>"
  }'


## ── AUTH: Logout ─────────────────────────────────────────────
curl -X POST http://localhost:5000/api/v1/auth/logout \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<REFRESH_TOKEN>"
  }'


## ── AUTH: Get Current User Profile (me) ─────────────────────
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── HEALTH: Server Health Check ─────────────────────────────
curl -X GET http://localhost:5000/health
