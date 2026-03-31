## ============================================================
##  PROJECT ROUTES  — /api/v1/projects
##  Base URL: http://localhost:5000
##  All routes require: -H "Authorization: Bearer <ACCESS_TOKEN>"
##  Replace <PROJECT_ID> and <USER_ID> with real integer IDs
## ============================================================


## ── PROJECTS: List All Projects ──────────────────────────────
curl -X GET http://localhost:5000/api/v1/projects \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: List Projects with Pagination ──────────────────
curl -X GET "http://localhost:5000/api/v1/projects?page=1&limit=10" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: List Projects Filtered by Status ───────────────
curl -X GET "http://localhost:5000/api/v1/projects?status=active" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: List Projects Filtered by Priority ─────────────
curl -X GET "http://localhost:5000/api/v1/projects?priority=high" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: Search Projects by Keyword ─────────────────────
curl -X GET "http://localhost:5000/api/v1/projects?search=dashboard" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: Create Project ─────────────────────────────────
curl -X POST http://localhost:5000/api/v1/projects \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Smart Traffic Monitoring System",
    "description": "An IoT-based system for real-time traffic monitoring.",
    "status": "planning",
    "priority": "high",
    "categoryId": 1,
    "startDate": "2026-04-01",
    "endDate": "2026-12-31",
    "budget": 150000.00
  }'


## ── PROJECTS: Get Project by ID ──────────────────────────────
curl -X GET http://localhost:5000/api/v1/projects/<PROJECT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECTS: Update Project ─────────────────────────────────
curl -X PUT http://localhost:5000/api/v1/projects/<PROJECT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Smart Traffic Monitoring System v2",
    "status": "active",
    "priority": "critical",
    "budget": 200000.00
  }'


## ── PROJECTS: Delete Project (admin/manager only) ────────────
curl -X DELETE http://localhost:5000/api/v1/projects/<PROJECT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECT MEMBERS: Get Members of a Project ────────────────
curl -X GET http://localhost:5000/api/v1/projects/<PROJECT_ID>/members \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PROJECT MEMBERS: Add Member to Project (admin/manager) ───
curl -X POST http://localhost:5000/api/v1/projects/<PROJECT_ID>/members \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": <USER_ID>,
    "role": "contributor"
  }'


## ── PROJECT MEMBERS: Add Member as Viewer (admin/manager) ────
curl -X POST http://localhost:5000/api/v1/projects/<PROJECT_ID>/members \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": <USER_ID>,
    "role": "viewer"
  }'


## ── PROJECT MEMBERS: Remove Member from Project ──────────────
curl -X DELETE http://localhost:5000/api/v1/projects/<PROJECT_ID>/members/<USER_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
