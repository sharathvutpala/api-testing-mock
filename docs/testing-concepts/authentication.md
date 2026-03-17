# Authentication & Authorization

## The Difference

| Concept | Question It Answers | Analogy |
|---|---|---|
| **Authentication (AuthN)** | "Who are you?" | Showing your ID at the door |
| **Authorization (AuthZ)** | "What are you allowed to do?" | Your ticket says VIP or General |

## Common Authentication Methods

### 1. API Key

The simplest method. You include a key in the header or query parameter.

```http
GET /api/products
X-API-Key: abc123def456
```

Or as a query parameter:
```
GET /api/products?api_key=abc123def456
```

**When used:** Public APIs (Google Maps, weather APIs)

### 2. Basic Authentication

Username and password encoded in Base64 in the `Authorization` header.

```http
GET /api/users
Authorization: Basic c2hyYXZ5YTpwYXNzd29yZDEyMw==
```

The encoded string is just `username:password` in Base64. It's **not encrypted**, so it should only be used over HTTPS.

### 3. Bearer Token (JWT)

The most common method in modern APIs. You first log in to get a token, then include it in subsequent requests.

**Step 1: Login to get a token**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Step 2: Use the token in subsequent requests**
```http
GET /api/users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

!!! info "What is JWT?"
    **JWT (JSON Web Token)** is a compact token format that contains encoded user information. It has three parts separated by dots: `header.payload.signature`. You don't need to decode it — just pass it as-is in the Authorization header.

### 4. OAuth 2.0

Used when you "Sign in with Google" or "Sign in with GitHub." It's a more complex flow involving redirects and authorization codes.

**For now, just know it exists.** You'll encounter it in advanced API testing.

## Testing Authentication

| Test Case | Expected Result |
|---|---|
| Valid credentials | 200 OK + token/data |
| Invalid password | 401 Unauthorized |
| Missing auth header | 401 Unauthorized |
| Expired token | 401 Unauthorized |
| Valid token, no permission | 403 Forbidden |
| Access admin endpoint as regular user | 403 Forbidden |

## Testing Authorization

```http
# User A creates a resource
POST /api/posts
Authorization: Bearer <user-a-token>
{"title": "My Post"}
→ 201 Created, returns post with id: 1

# User B tries to delete User A's resource
DELETE /api/posts/1
Authorization: Bearer <user-b-token>
→ 403 Forbidden (User B doesn't own this post)
```

---

**Next:** [Overview of API Testing Tools →](../tools/overview.md)
