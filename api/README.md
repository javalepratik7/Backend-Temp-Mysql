# NPD Dashboard — API cURL Reference

Base URL: `http://localhost:5000`  
All protected routes require: `Authorization: Bearer <ACCESS_TOKEN>`

---

## Files in this folder

| File | Routes covered |
|------|---------------|
| [auth.curl.sh](auth.curl.sh) | `/api/v1/auth/*` — register, login, refresh, logout, me |
| [dashboard.curl.sh](dashboard.curl.sh) | `/api/v1/dashboard/*` — summary, charts, recent-activity, timeline |
| [projects.curl.sh](projects.curl.sh) | `/api/v1/projects/*` — CRUD + members sub-resource |
| [tasks.curl.sh](tasks.curl.sh) | `/api/v1/projects/:id/tasks/*` and `/api/v1/tasks/*` — CRUD |
| [products.curl.sh](products.curl.sh) | `/api/v1/products/*` — CRUD |
| [users.curl.sh](users.curl.sh) | `/api/v1/users/*` — CRUD + role/deactivate |

---

## Quick-start workflow

### Step 1 — Login and capture the token
```bash
TOKEN=$(curl -s -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@npd.com","password":"Admin@1234"}' \
  | grep -o '"accessToken":"[^"]*"' | cut -d'"' -f4)

echo "Access token: $TOKEN"
```

### Step 2 — Use the token in any request
```bash
curl -X GET http://localhost:5000/api/v1/dashboard/summary \
  -H "Authorization: Bearer $TOKEN"
```

### Step 3 — Run any file directly
```bash
# Make executable (one time)
chmod +x api/*.curl.sh

# Copy a command from the file and replace placeholders, e.g.:
# Replace <ACCESS_TOKEN> with $TOKEN
# Replace <PROJECT_ID>   with 1
```

---

## Placeholder legend

| Placeholder | Description |
|---|---|
| `<ACCESS_TOKEN>` | JWT access token from `/auth/login` |
| `<REFRESH_TOKEN>` | Refresh token from `/auth/login` |
| `<PROJECT_ID>` | Integer ID of a project (e.g. `1`) |
| `<TASK_ID>` | Integer ID of a task |
| `<PRODUCT_ID>` | Integer ID of a product |
| `<USER_ID>` | Integer ID of a user |

---

## Role permissions summary

| Action | member | manager | admin |
|---|:---:|:---:|:---:|
| Register / Login | ✓ | ✓ | ✓ |
| View dashboard | ✓ | ✓ | ✓ |
| View own projects | ✓ | ✓ | ✓ |
| Create project | ✓ | ✓ | ✓ |
| Delete project | — | ✓ | ✓ |
| Manage project members | — | ✓ | ✓ |
| Create / update task | ✓ | ✓ | ✓ |
| View products | ✓ | ✓ | ✓ |
| Delete product | — | ✓ | ✓ |
| List all users | — | ✓ | ✓ |
| Change user role | — | — | ✓ |
| Deactivate / delete user | — | — | ✓ |
