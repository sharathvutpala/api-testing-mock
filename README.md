# API Testing Guide

A beginner-friendly guide to API Testing for Software Test Engineers, with a built-in mock API server for hands-on practice.

## 📖 Documentation Site

Built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

### Setup & Run Locally

```bash
pip install mkdocs-material
mkdocs serve
```

Open [http://localhost:8000](http://localhost:8000) to view the docs.

### Publish to GitHub Pages (Free)

```bash
mkdocs gh-deploy
```

This builds the site and pushes it to the `gh-pages` branch. Enable GitHub Pages in your repo settings to make it live.

## 🧪 Mock API Server

A local Express.js server with Users, Products, and Orders APIs for practice.

### Setup & Run

```bash
cd mock-api
npm install
npm start
```

Server runs at [http://localhost:3000](http://localhost:3000).

### Available Endpoints

| Resource | Endpoints |
|---|---|
| Users | `GET\|POST /api/users`, `GET\|PUT\|PATCH\|DELETE /api/users/:id` |
| Products | `GET\|POST /api/products`, `GET\|PUT\|PATCH\|DELETE /api/products/:id` |
| Orders | `GET\|POST /api/orders`, `GET\|PATCH\|DELETE /api/orders/:id` |
| Reset | `POST /api/reset` |

## 📁 Project Structure

```
api-testing/
├── docs/                    # Documentation source (Markdown)
│   ├── index.md
│   ├── fundamentals/        # API basics, REST, HTTP
│   ├── testing-concepts/    # API testing theory
│   ├── tools/               # Postman, cURL, REST Client
│   ├── hands-on/            # Practice exercises
│   └── interview/           # Interview preparation
├── mock-api/                # Mock API server
│   ├── package.json
│   └── server.js
├── api-tests.http           # REST Client test file
├── mkdocs.yml               # Docs site configuration
└── requirements.txt         # Python dependencies
```
