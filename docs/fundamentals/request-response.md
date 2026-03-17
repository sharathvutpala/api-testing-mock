# Request & Response Structure

## Anatomy of an HTTP Request

Every API request has these parts:

```
┌─────────────────────────────────────────────┐
│  HTTP Request                               │
├─────────────────────────────────────────────┤
│  1. Method + URL (Request Line)             │
│     POST https://api.example.com/users      │
├─────────────────────────────────────────────┤
│  2. Headers                                 │
│     Content-Type: application/json          │
│     Authorization: Bearer eyJhbGci...       │
│     Accept: application/json                │
├─────────────────────────────────────────────┤
│  3. Body (for POST/PUT/PATCH)               │
│     {                                       │
│       "name": "Shravya",                    │
│       "email": "shravya@example.com"        │
│     }                                       │
└─────────────────────────────────────────────┘
```

### 1. Request Line

```
METHOD  URL
POST    https://api.example.com/api/users
```

The URL can also include **query parameters**:

```
GET https://api.example.com/api/products?category=electronics&sort=price
```

| Part | Example | Purpose |
|---|---|---|
| Base URL | `https://api.example.com` | Server address |
| Path | `/api/products` | Which resource |
| Query Params | `?category=electronics&sort=price` | Filter/sort/paginate |

### 2. Common Headers

| Header | Purpose | Example |
|---|---|---|
| `Content-Type` | Format of the request body | `application/json` |
| `Accept` | Format you want in the response | `application/json` |
| `Authorization` | Authentication credentials | `Bearer <token>` |
| `User-Agent` | Identifies the client | `PostmanRuntime/7.32` |
| `Cache-Control` | Caching instructions | `no-cache` |

### 3. Request Body

Used with POST, PUT, and PATCH. Most commonly JSON:

```json
{
  "name": "Shravya",
  "email": "shravya@example.com",
  "role": "tester"
}
```

## Anatomy of an HTTP Response

```
┌─────────────────────────────────────────────┐
│  HTTP Response                              │
├─────────────────────────────────────────────┤
│  1. Status Line                             │
│     HTTP/1.1 201 Created                    │
├─────────────────────────────────────────────┤
│  2. Response Headers                        │
│     Content-Type: application/json          │
│     X-Request-Id: abc-123                   │
├─────────────────────────────────────────────┤
│  3. Response Body                           │
│     {                                       │
│       "id": 1,                              │
│       "name": "Shravya",                    │
│       "email": "shravya@example.com",       │
│       "createdAt": "2026-03-17T10:30:00Z"   │
│     }                                       │
└─────────────────────────────────────────────┘
```

## What to Validate in API Testing

As a tester, here's what you check in every API response:

| What to Check | Why |
|---|---|
| **Status Code** | Is it the expected code? (200, 201, 404, etc.) |
| **Response Body** | Does it contain the correct data? |
| **Response Headers** | Is Content-Type correct? Any security headers? |
| **Response Time** | Is the API fast enough? (usually < 2 seconds) |
| **Data Types** | Is `id` a number? Is `email` a string? |
| **Required Fields** | Are all expected fields present? |
| **Error Messages** | Are error responses clear and helpful? |

## Example: Complete Request-Response Cycle

**Request:**
```http
POST /api/users HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Accept: application/json

{
  "name": "Shravya",
  "email": "shravya@example.com"
}
```

**Response:**
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": 1,
  "name": "Shravya",
  "email": "shravya@example.com",
  "createdAt": "2026-03-17T10:30:00.000Z"
}
```

**What a tester validates:**

- ✅ Status code is `201 Created`
- ✅ Response contains an `id` field (auto-generated)
- ✅ `name` and `email` match what was sent
- ✅ `createdAt` timestamp is present
- ✅ Content-Type is `application/json`

---

**Next:** [What is API Testing? →](../testing-concepts/what-is-api-testing.md)
