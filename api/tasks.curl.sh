## ============================================================
##  TASK ROUTES  — /api/v1/projects/:projectId/tasks
##                 /api/v1/tasks
##  Base URL: http://localhost:5000
##  All routes require: -H "Authorization: Bearer <ACCESS_TOKEN>"
##  Replace <PROJECT_ID>, <TASK_ID>, <USER_ID> with real IDs
## ============================================================


## ── TASKS: List Tasks for a Project ──────────────────────────
curl -X GET http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: List Tasks with Pagination ────────────────────────
curl -X GET "http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks?page=1&limit=20" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: List Tasks Filtered by Status ─────────────────────
curl -X GET "http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks?status=in_progress" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: List Tasks Assigned to a Specific User ────────────
curl -X GET "http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks?assignedTo=<USER_ID>" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: Search Tasks by Keyword ───────────────────────────
curl -X GET "http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks?search=login" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: Create Task in a Project ──────────────────────────
curl -X POST http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Design database schema",
    "description": "Create ERD and define all tables and relationships.",
    "status": "todo",
    "priority": "high",
    "assignedTo": <USER_ID>,
    "dueDate": "2026-05-01",
    "estimatedHours": 8
  }'


## ── TASKS: Create Task with Milestone ────────────────────────
curl -X POST http://localhost:5000/api/v1/projects/<PROJECT_ID>/tasks \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Implement REST API endpoints",
    "description": "Build all CRUD endpoints for the backend.",
    "status": "todo",
    "priority": "critical",
    "milestoneId": 1,
    "assignedTo": <USER_ID>,
    "dueDate": "2026-06-15",
    "estimatedHours": 40
  }'


## ── TASKS: Get Task by ID ─────────────────────────────────────
curl -X GET http://localhost:5000/api/v1/tasks/<TASK_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── TASKS: Update Task ───────────────────────────────────────
curl -X PUT http://localhost:5000/api/v1/tasks/<TASK_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress",
    "priority": "high",
    "actual_hours": 5
  }'


## ── TASKS: Mark Task as Done ─────────────────────────────────
curl -X PUT http://localhost:5000/api/v1/tasks/<TASK_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "done",
    "actual_hours": 10
  }'


## ── TASKS: Reassign Task to Another User ────────────────────
curl -X PUT http://localhost:5000/api/v1/tasks/<TASK_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "assigned_to": <USER_ID>
  }'


## ── TASKS: Delete Task ───────────────────────────────────────
curl -X DELETE http://localhost:5000/api/v1/tasks/<TASK_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
