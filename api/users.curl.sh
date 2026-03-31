## ============================================================
##  USER ROUTES  — /api/v1/users
##  Base URL: http://localhost:5000
##  All routes require: -H "Authorization: Bearer <ACCESS_TOKEN>"
##  Replace <USER_ID> with a real integer user ID
## ============================================================


## ── USERS: List All Users (admin/manager only) ───────────────
curl -X GET http://localhost:5000/api/v1/users \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: List Users with Pagination ────────────────────────
curl -X GET "http://localhost:5000/api/v1/users?page=1&limit=10" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: Search Users by Name or Email ─────────────────────
curl -X GET "http://localhost:5000/api/v1/users?search=john" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: Filter Users by Role ──────────────────────────────
curl -X GET "http://localhost:5000/api/v1/users?role=manager" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: Get User by ID ────────────────────────────────────
curl -X GET http://localhost:5000/api/v1/users/<USER_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: Update User Profile ───────────────────────────────
curl -X PUT http://localhost:5000/api/v1/users/<USER_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "avatar_url": "https://example.com/avatars/john.png"
  }'


## ── USERS: Change Own Password ───────────────────────────────
curl -X PUT http://localhost:5000/api/v1/users/<USER_ID>/password \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "Admin@1234",
    "newPassword": "NewAdmin@5678"
  }'


## ── USERS: Change Role (admin only) ──────────────────────────
curl -X PATCH http://localhost:5000/api/v1/users/<USER_ID>/role \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "manager"
  }'


## ── USERS: Promote User to Admin (admin only) ────────────────
curl -X PATCH http://localhost:5000/api/v1/users/<USER_ID>/role \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "admin"
  }'


## ── USERS: Demote User to Member (admin only) ────────────────
curl -X PATCH http://localhost:5000/api/v1/users/<USER_ID>/role \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "member"
  }'


## ── USERS: Deactivate User (admin only) ──────────────────────
curl -X PATCH http://localhost:5000/api/v1/users/<USER_ID>/deactivate \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── USERS: Delete User Permanently (admin only) ──────────────
curl -X DELETE http://localhost:5000/api/v1/users/<USER_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
