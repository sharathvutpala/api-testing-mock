# Setting Up the Mock API Server

## Prerequisites

You need **Node.js** installed on your computer.

### Check if Node.js is installed:
```bash
node --version
```

If not installed, download it from [https://nodejs.org](https://nodejs.org) (choose the LTS version).

## Setup Steps

### 1. Navigate to the mock-api folder

```bash
cd mock-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

You should see:

```
🚀 API Testing Practice Server running at http://localhost:3000

Available endpoints:
  Users:    http://localhost:3000/api/users
  Products: http://localhost:3000/api/products
  Orders:   http://localhost:3000/api/orders
  Reset:    POST http://localhost:3000/api/reset

Happy testing! 🧪
```

### 4. Verify it's working

Open your browser and go to: [http://localhost:3000/api/users](http://localhost:3000/api/users)

You should see JSON data with 3 users.

## Available APIs

| Resource | Endpoints | Methods |
|---|---|---|
| **Users** | `/api/users`, `/api/users/:id` | GET, POST, PUT, PATCH, DELETE |
| **Products** | `/api/products`, `/api/products/:id` | GET, POST, PUT, PATCH, DELETE |
| **Orders** | `/api/orders`, `/api/orders/:id` | GET, POST, PATCH, DELETE |
| **Reset** | `/api/reset` | POST |

## Pre-loaded Data

The server starts with sample data:

- **3 Users** — Alice (developer), Bob (tester), Charlie (designer)
- **5 Products** — Laptop, Headphones, Notebook, Backpack, Mouse
- **2 Orders** — One delivered, one shipped

## Resetting Data

If you mess up the data during practice, reset it:

```bash
curl -X POST http://localhost:3000/api/reset
```

This restores all data to the initial state.

!!! tip "Keep the server running"
    Keep the terminal with the server running while you practice. Open a new terminal tab/window for your cURL commands, or use Postman.

---

**Next:** [CRUD Operations: Users API →](crud-users.md)
