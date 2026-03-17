# CRUD Operations: Products API

## Available Product Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | Product name |
| `category` | string | Yes | Product category |
| `price` | number | Yes | Price (must be positive) |
| `stock` | number | No | Quantity in stock (defaults to 0) |

## 1. Get All Products

```bash
curl http://localhost:3000/api/products | python3 -m json.tool
```

**Expected:** `200 OK` with 5 products.

## 2. Get a Single Product

```bash
curl http://localhost:3000/api/products/1 | python3 -m json.tool
```

**Expected:** `200 OK` with the Laptop product.

## 3. Create a Product

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Keyboard", "category": "electronics", "price": 59.99, "stock": 150}'
```

**Expected:** `201 Created`

## 4. Update a Product (PUT)

```bash
curl -X PUT http://localhost:3000/api/products/6 \
  -H "Content-Type: application/json" \
  -d '{"name": "Mechanical Keyboard", "category": "electronics", "price": 89.99, "stock": 100}'
```

## 5. Partial Update (PATCH)

```bash
curl -X PATCH http://localhost:3000/api/products/6 \
  -H "Content-Type: application/json" \
  -d '{"price": 74.99}'
```

## 6. Delete a Product

```bash
curl -X DELETE http://localhost:3000/api/products/6 -i
```

**Expected:** `204 No Content`

## Validation Test Cases

### Missing required field:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Product"}'
```
**Expected:** `400 Bad Request` — category and price are missing.

### Negative price:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Bad Product", "category": "test", "price": -10}'
```
**Expected:** `400 Bad Request` — price must be positive.

### Price as string:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Bad Product", "category": "test", "price": "fifty"}'
```
**Expected:** `400 Bad Request`

## Practice Exercises

1. Create a product in the "books" category
2. Update only the stock of an existing product using PATCH
3. Try creating a product with price = 0 — does it work?
4. Get a product that doesn't exist (ID 999)
5. Delete a product and verify it's gone

---

**Next:** [Working with Orders API →](orders-api.md)
