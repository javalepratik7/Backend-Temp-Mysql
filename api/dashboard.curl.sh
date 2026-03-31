## ============================================================
##  DASHBOARD ROUTES  — /api/v1/dashboard
##  Base URL: http://localhost:5000
##  All routes require: -H "Authorization: Bearer <ACCESS_TOKEN>"
## ============================================================


## ── DASHBOARD: Get Summary KPIs ──────────────────────────────
curl -X GET http://localhost:5000/api/v1/dashboard/summary \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── DASHBOARD: Get Chart Data (status breakdowns) ───────────
curl -X GET http://localhost:5000/api/v1/dashboard/charts \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── DASHBOARD: Get Recent Activity (default 20 entries) ─────
curl -X GET http://localhost:5000/api/v1/dashboard/recent-activity \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── DASHBOARD: Get Recent Activity (custom limit) ───────────
curl -X GET "http://localhost:5000/api/v1/dashboard/recent-activity?limit=50" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── DASHBOARD: Get Projects Timeline ────────────────────────
curl -X GET http://localhost:5000/api/v1/dashboard/timeline \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
