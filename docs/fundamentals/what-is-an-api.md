# What is an API?

## The Simple Explanation

**API** stands for **Application Programming Interface**. Think of it as a **waiter in a restaurant**.

- You (the customer) look at the **menu** (the API documentation)
- You tell the **waiter** (the API) what you want
- The waiter goes to the **kitchen** (the server/database)
- The waiter brings back your **food** (the response/data)

You never go into the kitchen yourself. The waiter is the middleman — and that's exactly what an API does.

!!! info "Formal Definition"
    An API is a set of rules and protocols that allows one software application to communicate with another. It defines the methods and data formats that applications can use to request and exchange information.

## Real-World Examples You Already Use

As a tester of web and mobile apps, you interact with APIs every day without realizing it:

| Action You Take | API Behind the Scenes |
|---|---|
| Log into an app | Login API sends your credentials to the server |
| View your profile | Profile API fetches your data from the database |
| Search for a product | Search API queries the product database |
| Place an order | Order API creates a new order record |
| Get a push notification | Notification API sends data to your device |

## Types of APIs

| Type | Description | Example |
|---|---|---|
| **Web APIs** | Accessed over the internet using HTTP | Google Maps API, Twitter API |
| **Library APIs** | Functions provided by a programming library | jQuery, React |
| **Operating System APIs** | Interact with the OS | File system access, camera access |
| **Database APIs** | Communicate with databases | JDBC, ODBC |

!!! note "Focus Area"
    In API testing, we primarily work with **Web APIs** — specifically **REST APIs**, which we'll cover in detail soon.

## API vs. UI — A Tester's Perspective

You're used to testing through the **User Interface (UI)**. Here's how API testing differs:

```
UI Testing:
  You → Click Button → Browser renders page → Server processes → Response shown on screen

API Testing:
  You → Send HTTP Request → Server processes → Raw response (JSON/XML) returned directly
```

With API testing, you skip the UI layer entirely and talk directly to the server. This means:

- ✅ **Faster** — no waiting for pages to load
- ✅ **More precise** — you test the exact data being sent/received
- ✅ **Earlier bug detection** — test before the UI is even built
- ✅ **Better coverage** — test scenarios the UI might not expose

## Key Terminology

| Term | Meaning |
|---|---|
| **Client** | The application making the request (your browser, mobile app, Postman) |
| **Server** | The application receiving and processing the request |
| **Endpoint** | The specific URL where an API can be accessed (e.g., `/api/users`) |
| **Request** | The message sent from client to server |
| **Response** | The message sent back from server to client |
| **Payload** | The data sent in a request body |
| **JSON** | JavaScript Object Notation — the most common data format for APIs |

## What Does JSON Look Like?

Most modern APIs use **JSON** (JavaScript Object Notation) to send and receive data:

```json
{
  "id": 1,
  "name": "Shravya",
  "role": "Software Test Engineer",
  "skills": ["Manual Testing", "API Testing", "Automation"]
}
```

JSON is just a structured way to represent data using key-value pairs. You'll see it everywhere in API testing.

---

**Next:** [APIs in the Software Ecosystem →](apis-in-software-ecosystem.md)
