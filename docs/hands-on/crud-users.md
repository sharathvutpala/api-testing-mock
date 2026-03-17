# CRUD Operations: Users API

Make sure the mock API server is running at `http://localhost:3000`.

## 1. READ — Get All Users

=== "cURL"
    ```bash
    curl http://localhost:3000/api/users | python3 -m json.tool
    ```

=== "Postman"
    - Method: **GET**
    - URL: `http://localhost:3000/api/users`
    - Click **Send**

=== "REST Client"
    ```http
    GET http://localhost:3000/api/users
    ```

**Expected Response:** `200 OK`
```json
[
  { "id": 1, "name": "Alice Johnson", "email": "alice@example.com", "role": "developer", "createdAt": "2026-01-15T10:30:00Z" },
  { "id": 2, "name": "Bob Smith", "email": "bob@example.com", "role": "tester", "createdAt": "2026-02-20T14:00:00Z" },
  { "id": 3, "name": "Charlie Brown", "email": "charlie@example.com", "role": "designer", "createdAt": "2026-03-01T09:15:00Z" }
]
```

**What to verify:**

- ✅ Status code is 200
- ✅ Response is an array
- ✅ Each user has id, name, email, role, createdAt

## 2. READ — Get a Single User

=== "cURL"
    ```bash
    curl http://localhost:3000/api/users/1 | python3 -m json.tool
    ```

=== "Postman"
    - Method: **GET**
    - URL: `http://localhost:3000/api/users/1`

**Expected Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "role": "developer",
  "createdAt": "2026-01-15T10:30:00Z"
}
```

## 3. CREATE — Add a New User

=== "cURL"
    ```bash
    curl -X POST http://localhost:3000/api/users \
      -H "Content-Type: application/json" \
      -d '{"name": "Shravya", "email": "shravya@example.com", "role": "tester"}'
    ```

=== "Postman"
    - Method: **POST**
    - URL: `http://localhost:3000/api/users`
    - Body → raw → JSON:
    ```json
    {
      "name": "Shravya",
      "email": "shravya@example.com",
      "role": "tester"
    }
    ```

**Expected Response:** `201 Created`
```json
{
  "id": 4,
  "name": "Shravya",
  "email": "shravya@example.com",
  "role": "tester",
  "createdAt": "2026-03-17T..."
}
```

**What to verify:**

- ✅ Status code is **201** (not 200!)
- ✅ An `id` was auto-generated
- ✅ `createdAt` timestamp was added
- ✅ Data matches what you sent

## 4. UPDATE (Full) — Replace a User with PUT

=== "cURL"
    ```bash
    curl -X PUT http://localhost:3000/api/users/4 \
      -H "Content-Type: application/json" \
      -d '{"name": "Shravya V", "email": "shravya.v@example.com", "role": "senior tester"}'
    ```

**Expected Response:** `200 OK` with the updated user data.

**Note:** PUT requires ALL fields. Try sending only `name` — you'll get a validation error.

## 5. UPDATE (Partial) — Modify with PATCH

=== "cURL"
    ```bash
    curl -X PATCH http://localhost:3000/api/users/4 \
      -H "Content-Type: application/json" \
      -d '{"role": "lead tester"}'
    ```

**Expected Response:** `200 OK` — only the `role` field changes, everything else stays the same.

## 6. DELETE — Remove a User

=== "cURL"
    ```bash
    curl -X DELETE http://localhost:3000/api/users/4 -i
    ```

**Expected Response:** `204 No Content` (no response body)

**Verify the user is gone:**
```bash
curl http://localhost:3000/api/users/4
```
Should return `404 Not Found`.

## Practice Exercises

Try these on your own:

1. Create 3 new users with different roles
2. Get all users and verify the count increased
3. Update one user's email using PATCH
4. Try to create a user with a duplicate email — what happens?
5. Try to get a user with ID 999 — what happens?
6. Delete a user and verify they're gone

---

**Next:** [CRUD Operations: Products API →](crud-products.md)
