# HTTP Methods & Status Codes

## HTTP Methods in Detail

### GET — Retrieve Data

- **Purpose:** Fetch data from the server
- **Has request body?** No
- **Safe?** Yes (doesn't change data)
- **Idempotent?** Yes (calling it multiple times gives the same result)

```http
GET /api/users
GET /api/users/1
GET /api/products?category=electronics
```

### POST — Create Data

- **Purpose:** Create a new resource
- **Has request body?** Yes
- **Safe?** No (changes data)
- **Idempotent?** No (calling it twice creates two records)

```http
POST /api/users
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com"
}
```

### PUT — Update (Full Replace)

- **Purpose:** Replace an entire resource with new data
- **Has request body?** Yes
- **Idempotent?** Yes

```http
PUT /api/users/1
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "lead"
}
```

### PATCH — Update (Partial)

- **Purpose:** Update only specific fields of a resource
- **Has request body?** Yes
- **Idempotent?** Yes

```http
PATCH /api/users/1
Content-Type: application/json

{
  "role": "senior tester"
}
```

!!! tip "PUT vs PATCH"
    **PUT** replaces the entire resource — you must send ALL fields. **PATCH** updates only the fields you send. This is a common interview question!

### DELETE — Remove Data

- **Purpose:** Delete a resource
- **Has request body?** Usually no
- **Idempotent?** Yes

```http
DELETE /api/users/1
```

## HTTP Status Codes

Status codes tell you what happened with your request. They're grouped by the first digit:

### 2xx — Success ✅

| Code | Name | Meaning |
|---|---|---|
| **200** | OK | Request succeeded |
| **201** | Created | New resource was created (common after POST) |
| **204** | No Content | Success, but no data to return (common after DELETE) |

### 3xx — Redirection ↪️

| Code | Name | Meaning |
|---|---|---|
| **301** | Moved Permanently | Resource has a new URL |
| **304** | Not Modified | Cached version is still valid |

### 4xx — Client Error ❌

| Code | Name | Meaning |
|---|---|---|
| **400** | Bad Request | Your request has invalid data |
| **401** | Unauthorized | You need to authenticate (login) |
| **403** | Forbidden | You're authenticated but don't have permission |
| **404** | Not Found | The resource doesn't exist |
| **405** | Method Not Allowed | HTTP method not supported for this endpoint |
| **409** | Conflict | Request conflicts with current state (e.g., duplicate email) |
| **422** | Unprocessable Entity | Server understands the request but can't process it (validation error) |
| **429** | Too Many Requests | Rate limit exceeded |

### 5xx — Server Error 💥

| Code | Name | Meaning |
|---|---|---|
| **500** | Internal Server Error | Something went wrong on the server |
| **502** | Bad Gateway | Server got an invalid response from upstream |
| **503** | Service Unavailable | Server is temporarily down |

!!! warning "Key Interview Insight"
    Know the difference between **401 (Unauthorized)** and **403 (Forbidden)**:
    
    - **401**: "I don't know who you are" — you need to log in
    - **403**: "I know who you are, but you can't access this" — you lack permission

## Quick Reference Chart

```
Method    | CRUD     | Request Body | Idempotent | Safe
----------|----------|-------------|------------|------
GET       | Read     | No          | Yes        | Yes
POST      | Create   | Yes         | No         | No
PUT       | Update   | Yes         | Yes        | No
PATCH     | Partial  | Yes         | Yes        | No
DELETE    | Delete   | No          | Yes        | No
```

---

**Next:** [Request & Response Structure →](request-response.md)
