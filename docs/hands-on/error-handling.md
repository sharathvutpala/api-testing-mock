# Error Handling & Negative Testing

Negative testing is about intentionally sending bad data to verify the API handles errors gracefully. This is where testers add the most value.

## Common Error Scenarios

### 1. Resource Not Found (404)

```bash
# Non-existent user
curl http://localhost:3000/api/users/999

# Non-existent product
curl http://localhost:3000/api/products/999

# Non-existent order
curl http://localhost:3000/api/orders/999
```

**Expected:** `404` with `{"error": "... not found"}`

**What to verify:**

- ✅ Status code is 404 (not 500!)
- ✅ Error message is clear and helpful
- ✅ No sensitive information leaked (no stack traces, no database details)

### 2. Validation Errors (400)

```bash
# Missing required fields
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{}'

# Invalid email format
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "email": "not-an-email"}'

# Negative price
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Bad", "category": "test", "price": -5}'
```

**What to verify:**

- ✅ Status code is 400
- ✅ Error message tells you WHAT is wrong
- ✅ All validation errors are returned (not just the first one)

### 3. Duplicate Data (409)

```bash
# Try creating a user with an existing email
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Duplicate", "email": "alice@example.com"}'
```

**Expected:** `409 Conflict`

### 4. Business Logic Errors

```bash
# Try to delete a delivered order
curl -X DELETE http://localhost:3000/api/orders/1 -i

# Try to order more than available stock
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "products": [{"productId": 3, "quantity": 99999}]}'

# Try to set an invalid order status
curl -X PATCH http://localhost:3000/api/orders/2 \
  -H "Content-Type: application/json" \
  -d '{"status": "flying"}'
```

### 5. Invalid JSON

```bash
# Malformed JSON body
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d 'this is not json'
```

### 6. Wrong HTTP Method

```bash
# POST to a GET-only endpoint pattern
curl -X PUT http://localhost:3000/api/orders/1 -i
```

## Negative Testing Checklist

Use this checklist for any API endpoint:

| # | Test | Expected |
|---|---|---|
| 1 | Missing required fields (one at a time) | 400 with specific error |
| 2 | All required fields missing | 400 with all errors listed |
| 3 | Invalid data types (string for number, etc.) | 400 |
| 4 | Empty string for required fields | 400 |
| 5 | Very long strings (1000+ characters) | 400 or accepted (depends on spec) |
| 6 | Special characters in fields | Should be handled safely |
| 7 | Non-existent resource ID | 404 |
| 8 | Duplicate unique fields | 409 |
| 9 | Invalid ID format (string instead of number) | 400 or 404 |
| 10 | No Content-Type header with body | 400 or server error |
| 11 | Empty request body for POST/PUT | 400 |

!!! tip "Interview Gold"
    When asked "How do you test an API?", don't just talk about happy paths. Mention negative testing, boundary testing, and error handling. This shows you think like a thorough tester.

## Practice: Full Test Suite for POST /api/users

Write and execute all these test cases:

1. ✅ Valid user with all fields → 201
2. ✅ Valid user with only required fields → 201
3. ❌ Missing name → 400
4. ❌ Missing email → 400
5. ❌ Missing both name and email → 400
6. ❌ Invalid email format → 400
7. ❌ Duplicate email → 409
8. ❌ Empty request body → 400
9. ❌ Empty name string → 400

After running all tests, reset the data:
```bash
curl -X POST http://localhost:3000/api/reset
```

---

**Next:** [Common API Testing Interview Questions →](../interview/questions.md)
