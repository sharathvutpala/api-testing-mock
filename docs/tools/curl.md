# Introduction to cURL

## What is cURL?

**cURL** (Client URL) is a command-line tool for making HTTP requests. It comes pre-installed on macOS and most Linux systems.

Check if you have it:
```bash
curl --version
```

## Basic Syntax

```bash
curl [options] URL
```

## Common Examples

### GET Request

```bash
# Simple GET
curl http://localhost:3000/api/users

# GET with pretty-printed JSON (pipe to python)
curl http://localhost:3000/api/users | python3 -m json.tool

# GET with response headers shown
curl -i http://localhost:3000/api/users

# GET with verbose output (shows full request/response)
curl -v http://localhost:3000/api/users
```

### POST Request

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Shravya", "email": "shravya@example.com"}'
```

### PUT Request

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Shravya V", "email": "shravya.v@example.com"}'
```

### PATCH Request

```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Shravya Updated"}'
```

### DELETE Request

```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## Key cURL Flags

| Flag | Purpose | Example |
|---|---|---|
| `-X` | HTTP method | `-X POST` |
| `-H` | Add a header | `-H "Content-Type: application/json"` |
| `-d` | Request body data | `-d '{"name": "test"}'` |
| `-i` | Show response headers | `curl -i URL` |
| `-v` | Verbose (full details) | `curl -v URL` |
| `-o` | Save output to file | `-o response.json` |
| `-s` | Silent (no progress bar) | `curl -s URL` |
| `-w` | Write out info | `-w "\n%{http_code}\n"` |

## Useful Combinations

### Check only the status code:
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/users
```

### Save response to a file:
```bash
curl -s http://localhost:3000/api/users -o users.json
```

### Send request with authentication:
```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer your-token-here"
```

!!! tip "Reading Documentation"
    Most API documentation shows examples in cURL format. Even if you prefer Postman, knowing how to read cURL commands is essential.

---

**Next:** [REST Client in VS Code →](rest-client.md)
