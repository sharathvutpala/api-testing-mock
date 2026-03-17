# API Testing vs UI Testing

## Side-by-Side Comparison

| Aspect | UI Testing | API Testing |
|---|---|---|
| **What you test** | Screens, buttons, forms | Requests, responses, data |
| **Speed** | Slow (page loads, rendering) | Very fast (milliseconds) |
| **Stability** | Flaky (UI changes break tests) | Stable (APIs change less often) |
| **When to start** | After UI is built | As soon as APIs are ready |
| **Bug location** | Hard to pinpoint | Exact endpoint and data |
| **Coverage** | Limited to UI flows | Can test hidden logic |
| **Tools** | Selenium, Cypress, manual browsers | Postman, cURL, REST Client |
| **Skill level** | You already know this! | What you're learning now |

## When to Use Which?

### Use UI Testing When:
- Testing visual layout and design
- Testing user workflows end-to-end
- Testing browser-specific behavior
- Testing accessibility (screen readers, keyboard navigation)

### Use API Testing When:
- Testing business logic and data processing
- Testing before the UI is ready
- Testing edge cases the UI prevents
- Testing authentication and authorization
- Running tests in CI/CD pipelines
- Testing data integrity

### Best Practice: Use Both!

```
UI Tests    → "Does the app LOOK and FEEL right?"
API Tests   → "Does the app WORK correctly under the hood?"
```

## Real Example: Testing User Registration

### UI Testing Approach:
1. Open browser
2. Navigate to registration page
3. Fill in name, email, password
4. Click "Register" button
5. Verify success message appears
6. Verify redirect to dashboard

**Time:** ~30 seconds | **What you miss:** What if the API accepts an empty password?

### API Testing Approach:
```http
# Test 1: Valid registration
POST /api/users
{"name": "Test User", "email": "test@example.com", "password": "secure123"}
→ Expect: 201 Created

# Test 2: Duplicate email
POST /api/users
{"name": "Test User", "email": "test@example.com", "password": "secure123"}
→ Expect: 409 Conflict

# Test 3: Missing required field
POST /api/users
{"name": "Test User"}
→ Expect: 400 Bad Request

# Test 4: Invalid email format
POST /api/users
{"name": "Test User", "email": "not-an-email", "password": "secure123"}
→ Expect: 400 Bad Request

# Test 5: Empty password
POST /api/users
{"name": "Test User", "email": "test2@example.com", "password": ""}
→ Expect: 400 Bad Request
```

**Time:** ~2 seconds for all 5 tests | **Coverage:** Much more thorough

!!! tip "Interview Answer"
    "API testing and UI testing complement each other. API testing is faster and catches data-level bugs early, while UI testing ensures the user experience is correct. A good test strategy uses both."

---

**Next:** [Authentication & Authorization →](authentication.md)
