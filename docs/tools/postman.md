# Getting Started with Postman

## Installation

1. Go to [https://www.postman.com/downloads/](https://www.postman.com/downloads/)
2. Download the app for your operating system
3. Install and create a free account

## The Postman Interface

```
┌─────────────────────────────────────────────────────────┐
│  Collections (left sidebar)  │  Request Builder          │
│  ├── My API Tests           │                           │
│  │   ├── GET Users          │  [GET ▼] [URL field    ]  │
│  │   ├── POST User          │                           │
│  │   └── DELETE User        │  Params | Auth | Headers | Body │
│                              │                           │
│                              │  Response:                │
│                              │  Status: 200 OK           │
│                              │  Time: 45ms               │
│                              │  { "id": 1, ... }         │
└─────────────────────────────────────────────────────────┘
```

## Your First API Request

Let's test with our mock API server (make sure it's running on `http://localhost:3000`).

### Step 1: GET All Users

1. Open Postman
2. Click the `+` tab to create a new request
3. Select **GET** from the dropdown
4. Enter URL: `http://localhost:3000/api/users`
5. Click **Send**

You should see a JSON response with a list of users.

### Step 2: POST — Create a User

1. Create a new request tab
2. Select **POST**
3. Enter URL: `http://localhost:3000/api/users`
4. Go to the **Body** tab
5. Select **raw** and choose **JSON** from the dropdown
6. Enter:
```json
{
  "name": "Shravya",
  "email": "shravya@example.com"
}
```
7. Click **Send**
8. You should see a `201 Created` response with the new user data

### Step 3: Organize with Collections

1. Click **Collections** in the left sidebar
2. Click `+` to create a new collection
3. Name it "API Testing Practice"
4. Save your requests into this collection

## Using Environment Variables

Instead of typing `http://localhost:3000` every time:

1. Click the **Environments** icon (eye icon, top right)
2. Create a new environment called "Local"
3. Add a variable:
   - Variable: `baseUrl`
   - Value: `http://localhost:3000`
4. Now use `{{baseUrl}}/api/users` in your request URLs

## Writing Tests in Postman

Go to the **Scripts → Post-response** tab of any request:

```javascript
// Check status code
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Check response is JSON
pm.test("Response is JSON", function () {
    pm.response.to.be.json;
});

// Check response body
pm.test("Response has users array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.be.an('array');
    pm.expect(jsonData.length).to.be.greaterThan(0);
});

// Check specific field
pm.test("First user has name field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData[0]).to.have.property('name');
});
```

!!! tip "Practice"
    After setting up the mock API server, come back here and try each of these steps. Hands-on practice is the best way to learn!

---

**Next:** [Introduction to cURL →](curl.md)
