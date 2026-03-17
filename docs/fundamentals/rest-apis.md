# Understanding REST APIs

## What is REST?

**REST** stands for **REpresentational State Transfer**. It's an architectural style (a set of guidelines) for designing web APIs.

When someone says "REST API" or "RESTful API," they mean an API that follows REST principles.

!!! info "Why REST?"
    REST is the most widely used API architecture on the web. About 80% of public APIs are RESTful. If you learn REST, you're covering the vast majority of APIs you'll encounter.

## REST Principles (Simplified)

| Principle | What It Means | Example |
|---|---|---|
| **Client-Server** | Client and server are separate; they communicate via HTTP | Your browser (client) talks to a web server |
| **Stateless** | Each request contains all the info the server needs; server doesn't remember previous requests | Every API call includes the auth token |
| **Resource-Based** | Everything is a "resource" identified by a URL | `/api/users/5` = User with ID 5 |
| **Standard Methods** | Uses standard HTTP methods (GET, POST, PUT, DELETE) | GET to read, POST to create |
| **Representation** | Resources can be represented in different formats (usually JSON) | Server returns user data as JSON |

## Resources and URLs

In REST, everything revolves around **resources**. A resource is any piece of data — a user, a product, an order.

Each resource has a unique URL (also called an **endpoint**):

```
Base URL:     https://api.example.com

Resources:
  /users          → Collection of all users
  /users/1        → A specific user (ID = 1)
  /products       → Collection of all products
  /products/42    → A specific product (ID = 42)
  /orders         → Collection of all orders
  /orders/100     → A specific order (ID = 100)
```

!!! tip "URL Pattern"
    Notice the pattern: `/resource` for a collection, `/resource/{id}` for a specific item. This is a REST convention you'll see everywhere.

## CRUD Operations Map to HTTP Methods

**CRUD** = Create, Read, Update, Delete — the four basic operations on data.

REST maps these to HTTP methods:

| CRUD Operation | HTTP Method | Example | What It Does |
|---|---|---|---|
| **Create** | `POST` | `POST /users` | Create a new user |
| **Read** | `GET` | `GET /users/1` | Get user with ID 1 |
| **Update** | `PUT` / `PATCH` | `PUT /users/1` | Update user with ID 1 |
| **Delete** | `DELETE` | `DELETE /users/1` | Delete user with ID 1 |

## A Complete REST Example

Let's say we have a Users API:

### Create a User
```http
POST /api/users
Content-Type: application/json

{
  "name": "Shravya",
  "email": "shravya@example.com",
  "role": "tester"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "Shravya",
  "email": "shravya@example.com",
  "role": "tester"
}
```

### Get All Users
```http
GET /api/users
```

### Get a Specific User
```http
GET /api/users/1
```

### Update a User
```http
PUT /api/users/1
Content-Type: application/json

{
  "name": "Shravya V",
  "email": "shravya.v@example.com",
  "role": "senior tester"
}
```

### Delete a User
```http
DELETE /api/users/1
```

## REST vs Other API Styles

| Feature | REST | SOAP | GraphQL |
|---|---|---|---|
| **Format** | JSON (usually) | XML only | JSON |
| **Complexity** | Simple | Complex | Medium |
| **Learning Curve** | Easy | Steep | Medium |
| **Usage** | Most web/mobile APIs | Enterprise/legacy | Modern apps (Facebook, GitHub) |
| **Popularity** | Very High | Declining | Growing |

!!! note "For Interviews"
    You might be asked "What's the difference between REST and SOAP?" — REST is lightweight, uses JSON, and is simpler. SOAP is heavier, uses XML, and has built-in security standards (WS-Security). Most modern APIs use REST.

---

**Next:** [HTTP Methods & Status Codes →](http-methods-status-codes.md)
