# Types of API Testing

## Overview

API testing isn't just one thing — there are several types, each with a different focus.

## 1. Functional Testing

**What:** Verify that each API endpoint works correctly according to its specification.

**Examples:**
- `POST /users` creates a user and returns 201
- `GET /users/1` returns the correct user
- `DELETE /users/999` returns 404 (user doesn't exist)

**This is where you'll spend most of your time as a beginner.**

## 2. Validation Testing

**What:** Verify that the API validates input data correctly.

**Examples:**
- Sending an empty `name` field → should return 400 with a validation error
- Sending an invalid email format → should return 400
- Sending a string where a number is expected → should return 400

```json
// Request with invalid data
POST /api/users
{
  "name": "",
  "email": "not-an-email"
}

// Expected response
{
  "error": "Validation failed",
  "details": [
    "Name is required",
    "Email must be a valid email address"
  ]
}
```

## 3. Negative Testing

**What:** Send intentionally wrong or unexpected data to ensure the API handles it gracefully.

**Examples:**
- Send a request without required headers
- Send an extremely long string (10,000 characters)
- Send special characters in fields
- Use wrong HTTP method (POST instead of GET)
- Access a resource that doesn't exist

## 4. Integration Testing

**What:** Test how multiple APIs work together.

**Example flow:**
1. `POST /users` — Create a user
2. `POST /products` — Create a product
3. `POST /orders` — Create an order linking the user and product
4. `GET /orders/1` — Verify the order has correct user and product info

## 5. Performance Testing

**What:** Test API response times and behavior under load.

**What to measure:**
- Response time under normal conditions
- Response time under heavy load
- Maximum concurrent requests the API can handle

## 6. Security Testing

**What:** Verify that the API is secure.

**Examples:**
- Access protected endpoints without authentication → should return 401
- Access another user's data → should return 403
- Check that passwords are not returned in responses
- Verify sensitive data is not in URL parameters

## Summary Table

| Type | Focus | Priority for Beginners |
|---|---|---|
| Functional | Does it work? | ⭐⭐⭐ High |
| Validation | Does it reject bad input? | ⭐⭐⭐ High |
| Negative | Does it handle errors? | ⭐⭐⭐ High |
| Integration | Do APIs work together? | ⭐⭐ Medium |
| Performance | Is it fast enough? | ⭐ Low (for now) |
| Security | Is it secure? | ⭐⭐ Medium |

---

**Next:** [API Testing vs UI Testing →](api-vs-ui-testing.md)
