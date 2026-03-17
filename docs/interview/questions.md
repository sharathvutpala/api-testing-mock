# Common API Testing Interview Questions

## Conceptual Questions

### Q1: What is an API?
**Answer:** An API (Application Programming Interface) is a set of rules that allows one software application to communicate with another. It defines how requests should be made and what responses to expect. In web development, APIs typically use HTTP to send and receive data in JSON format.

### Q2: What is REST?
**Answer:** REST (REpresentational State Transfer) is an architectural style for designing web APIs. RESTful APIs use standard HTTP methods (GET, POST, PUT, DELETE), are stateless (each request is independent), and organize data as resources identified by URLs.

### Q3: What is the difference between PUT and PATCH?
**Answer:** PUT replaces the entire resource — you must send all fields. PATCH updates only the fields you include in the request. For example, to change just a user's name, PATCH is more appropriate because you only send `{"name": "new name"}`, while PUT would require sending all fields.

### Q4: What is the difference between 401 and 403?
**Answer:**

- **401 Unauthorized** — The server doesn't know who you are. You need to authenticate (provide credentials/token).
- **403 Forbidden** — The server knows who you are but you don't have permission to access this resource.

### Q5: What are the common HTTP status codes you check in API testing?
**Answer:**

- **200 OK** — Success
- **201 Created** — Resource created (POST)
- **204 No Content** — Success with no body (DELETE)
- **400 Bad Request** — Invalid input
- **401 Unauthorized** — Authentication required
- **403 Forbidden** — No permission
- **404 Not Found** — Resource doesn't exist
- **409 Conflict** — Duplicate data
- **500 Internal Server Error** — Server-side bug

### Q6: What is the difference between API testing and UI testing?
**Answer:** API testing sends requests directly to the server and validates responses (data, status codes, headers). UI testing interacts with the application through the user interface (clicking buttons, filling forms). API testing is faster, more stable, and can catch bugs that the UI might hide.

### Q7: What is idempotency?
**Answer:** An idempotent operation produces the same result no matter how many times you call it. GET, PUT, PATCH, and DELETE are idempotent. POST is NOT idempotent — calling POST twice creates two resources.

### Q8: What is JSON?
**Answer:** JSON (JavaScript Object Notation) is a lightweight data format used to exchange data between client and server. It uses key-value pairs and is human-readable. Example: `{"name": "Shravya", "role": "tester"}`

### Q9: What tools do you use for API testing?
**Answer:** "I primarily use Postman for manual API testing — creating collections, writing test scripts, and using environment variables. I also use cURL for quick command-line tests and reading API documentation. For version-controlled API tests, I use VS Code's REST Client extension."

### Q10: What do you validate in an API response?
**Answer:**

1. Status code (correct HTTP code)
2. Response body (correct data, structure, data types)
3. Response headers (Content-Type, etc.)
4. Response time (within acceptable limits)
5. Error messages (clear and helpful for error cases)

## Technical Questions

### Q11: How do you handle authentication in API testing?
**Answer:** It depends on the authentication method:

- **API Key** — Include in header or query parameter
- **Basic Auth** — Base64-encoded username:password in Authorization header
- **Bearer Token** — First call the login endpoint to get a JWT token, then include it as `Authorization: Bearer <token>` in subsequent requests
- In Postman, I use environment variables to store tokens and the Authorization tab to configure auth.

### Q12: What is the difference between query parameters and path parameters?
**Answer:**

- **Path parameters** identify a specific resource: `/users/5` (user with ID 5)
- **Query parameters** filter or modify the response: `/users?role=tester&sort=name`

### Q13: What types of API testing do you perform?
**Answer:** Functional testing (does it work?), validation testing (does it reject bad input?), negative testing (how does it handle errors?), integration testing (do APIs work together?), and security testing (is it properly authenticated/authorized?).

### Q14: How do you test an API without documentation?
**Answer:** I would:

1. Check if there's a Swagger/OpenAPI spec available
2. Use browser developer tools (Network tab) to observe API calls the UI makes
3. Explore common endpoint patterns (/api/users, /api/products)
4. Test different HTTP methods on discovered endpoints
5. Analyze request/response patterns to understand the data model

### Q15: What is a status code 429?
**Answer:** 429 means "Too Many Requests" — the client has sent too many requests in a given time period (rate limiting). The response usually includes a `Retry-After` header indicating when to try again.

---

**Next:** [Scenario-Based Questions →](scenarios.md)
