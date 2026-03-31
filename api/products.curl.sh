## ============================================================
##  PRODUCT ROUTES  — /api/v1/products
##  Base URL: http://localhost:5000
##  All routes require: -H "Authorization: Bearer <ACCESS_TOKEN>"
##  Replace <PRODUCT_ID> and <PROJECT_ID> with real integer IDs
## ============================================================


## ── PRODUCTS: List All Products ──────────────────────────────
curl -X GET http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: List Products with Pagination ──────────────────
curl -X GET "http://localhost:5000/api/v1/products?page=1&limit=10" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: List Products Filtered by Stage ────────────────
curl -X GET "http://localhost:5000/api/v1/products?stage=prototype" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: List Products Filtered by Project ──────────────
curl -X GET "http://localhost:5000/api/v1/products?projectId=<PROJECT_ID>" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: Search Products by Keyword ─────────────────────
curl -X GET "http://localhost:5000/api/v1/products?search=sensor" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: Create Product (ideation stage) ────────────────
curl -X POST http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": <PROJECT_ID>,
    "name": "Smart Traffic Camera",
    "sku": "STC-001",
    "description": "AI-powered camera for traffic flow analysis.",
    "stage": "ideation",
    "categoryId": 1,
    "price": 4999.99,
    "targetMarket": "Municipal Governments"
  }'


## ── PRODUCTS: Create Product (prototype stage) ───────────────
curl -X POST http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": <PROJECT_ID>,
    "name": "Traffic Analytics Dashboard",
    "sku": "TAD-001",
    "description": "Web-based real-time analytics dashboard.",
    "stage": "prototype",
    "categoryId": 2,
    "price": 299.99,
    "targetMarket": "Urban Planners"
  }'


## ── PRODUCTS: Get Product by ID ──────────────────────────────
curl -X GET http://localhost:5000/api/v1/products/<PRODUCT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"


## ── PRODUCTS: Update Product ─────────────────────────────────
curl -X PUT http://localhost:5000/api/v1/products/<PRODUCT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Smart Traffic Camera v2",
    "stage": "design",
    "price": 5499.99
  }'


## ── PRODUCTS: Advance Product Stage ──────────────────────────
curl -X PUT http://localhost:5000/api/v1/products/<PRODUCT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "testing"
  }'


## ── PRODUCTS: Update Product SKU and Price ───────────────────
curl -X PUT http://localhost:5000/api/v1/products/<PRODUCT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "STC-002",
    "price": 6000.00,
    "target_market": "Smart City Projects"
  }'


## ── PRODUCTS: Delete Product (admin/manager only) ────────────
curl -X DELETE http://localhost:5000/api/v1/products/<PRODUCT_ID> \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
