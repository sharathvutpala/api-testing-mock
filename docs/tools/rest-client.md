# REST Client in VS Code

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "REST Client" by Huachao Mao
4. Click Install

## How It Works

You create `.http` or `.rest` files and write your requests as plain text. Click "Send Request" above any request to execute it.

## Example File

Create a file called `api-tests.http` in your project:

```http
### Get all users
GET http://localhost:3000/api/users

### Get a specific user
GET http://localhost:3000/api/users/1

### Create a new user
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "Shravya",
  "email": "shravya@example.com"
}

### Update a user
PUT http://localhost:3000/api/users/1
Content-Type: application/json

{
  "name": "Shravya V",
  "email": "shravya.v@example.com"
}

### Partially update a user
PATCH http://localhost:3000/api/users/1
Content-Type: application/json

{
  "name": "Shravya Updated"
}

### Delete a user
DELETE http://localhost:3000/api/users/1
```

!!! tip "The `###` Separator"
    Use `###` to separate multiple requests in the same file. Each `###` block is an independent request you can run individually.

## Using Variables

```http
@baseUrl = http://localhost:3000

### Get all users
GET {{baseUrl}}/api/users

### Get all products
GET {{baseUrl}}/api/products
```

## Why Use REST Client?

- Requests are **plain text files** — easy to version control with Git
- No separate application needed — stays in your editor
- Great for documenting API examples alongside code
- Lightweight and fast

---

**Next:** [Setting Up the Mock API →](../hands-on/setup-mock-api.md)
