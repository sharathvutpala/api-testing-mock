# Working with Orders API

The Orders API is more complex — it involves relationships between users and products. This is closer to real-world API testing.

## Order Structure

```json
{
  "id": 1,
  "userId": 1,
  "products": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 2 }
  ],
  "total": 1159.97,
  "status": "pending",
  "createdAt": "2026-03-17T..."
}
```

## 1. Get All Orders

```bash
curl http://localhost:3000/api/orders | python3 -m json.tool
```

## 2. Get a Specific Order

```bash
curl http://localhost:3000/api/orders/1 | python3 -m json.tool
```

## 3. Create an Order

This is the interesting part — the API validates that:

- The user exists
- All products exist
- Products have sufficient stock
- It auto-calculates the total

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 2,
    "products": [
      {"productId": 3, "quantity": 5},
      {"productId": 4, "quantity": 1}
    ]
  }'
```

**Expected:** `201 Created`
```json
{
  "id": 3,
  "userId": 2,
  "products": [
    { "productId": 3, "quantity": 5 },
    { "productId": 4, "quantity": 1 }
  ],
  "total": 74.94,
  "status": "pending",
  "createdAt": "..."
}
```

**Verify:** The total should be `(4.99 × 5) + (49.99 × 1) = 74.94`

!!! tip "Integration Testing"
    After creating an order, check that the product stock decreased! This is integration testing — verifying that one API call affects another resource.

```bash
# Check Notebook stock (was 500, should now be 495)
curl http://localhost:3000/api/products/3 | python3 -m json.tool
```

## 4. Update Order Status

Orders can only be updated via PATCH, and typically only the status changes:

```bash
curl -X PATCH http://localhost:3000/api/orders/3 \
  -H "Content-Type: application/json" \
  -d '{"status": "confirmed"}'
```

Valid statuses: `pending`, `confirmed`, `shipped`, `delivered`, `cancelled`

### Test invalid status:
```bash
curl -X PATCH http://localhost:3000/api/orders/3 \
  -H "Content-Type: application/json" \
  -d '{"status": "invalid_status"}'
```
**Expected:** `400 Bad Request` with list of valid statuses.

## 5. Delete an Order

```bash
curl -X DELETE http://localhost:3000/api/orders/3 -i
```

**Expected:** `204 No Content`

### Try deleting a delivered order:
```bash
curl -X DELETE http://localhost:3000/api/orders/1 -i
```
**Expected:** `400 Bad Request` — "Cannot delete a delivered order"

## Negative Test Cases

### Order with non-existent user:
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": 999, "products": [{"productId": 1, "quantity": 1}]}'
```
**Expected:** `400` — "User not found"

### Order with non-existent product:
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "products": [{"productId": 999, "quantity": 1}]}'
```
**Expected:** `400` — "Product not found"

### Order exceeding stock:
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "products": [{"productId": 1, "quantity": 99999}]}'
```
**Expected:** `400` — "Insufficient stock"

### Empty products array:
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "products": []}'
```
**Expected:** `400` — "Products must be a non-empty array"

## Practice Exercises

1. Create a complete flow: Create a user → Create a product → Place an order → Verify stock decreased
2. Try all order status transitions: pending → confirmed → shipped → delivered
3. Verify you cannot delete a delivered order
4. Place an order and manually calculate the total — does it match?

---

**Next:** [Query Parameters & Filtering →](query-params.md)
