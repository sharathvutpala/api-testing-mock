# What is API Testing?

## Definition

**API Testing** is a type of software testing where you test APIs directly — sending requests and validating responses — without going through the user interface.

```
Manual UI Testing:
  You → Browser/App → UI Layer → API Layer → Database
  (You interact with buttons, forms, screens)

API Testing:
  You → API Tool (Postman/cURL) → API Layer → Database
  (You skip the UI and talk directly to the server)
```

## Why API Testing Matters

### 1. Bugs Hide Below the UI

The UI might look fine, but the API could be:

- Returning wrong data
- Accepting invalid input
- Leaking sensitive information in responses
- Not handling edge cases

### 2. Faster Feedback

| Test Type | Typical Execution Time |
|---|---|
| UI Test (manual) | 2-5 minutes per test case |
| UI Test (automated) | 30-60 seconds per test |
| API Test | 100-500 milliseconds per test |

### 3. Better Coverage

Through the UI, you can only test what the UI exposes. Through APIs, you can:

- Send malformed data the UI would block
- Test boundary values
- Test authentication edge cases
- Test with missing or extra fields
- Test concurrent requests

## What Do You Test in API Testing?

| Area | What You Verify |
|---|---|
| **Functionality** | Does the API do what it's supposed to? |
| **Status Codes** | Are correct HTTP status codes returned? |
| **Data Validation** | Does the API validate input correctly? |
| **Response Structure** | Is the JSON structure correct? |
| **Error Handling** | Are errors handled gracefully with clear messages? |
| **Authentication** | Can unauthorized users access protected endpoints? |
| **Performance** | Does the API respond within acceptable time? |
| **Security** | Is sensitive data protected? |

## A Day in the Life of an API Tester

Here's what your workflow might look like:

1. **Read the API documentation** — understand endpoints, methods, expected inputs/outputs
2. **Set up your tool** — configure Postman or your preferred tool
3. **Write test cases** — positive tests, negative tests, edge cases
4. **Execute tests** — send requests and validate responses
5. **Report bugs** — document any failures with request/response details
6. **Automate** — convert manual API tests to automated scripts (advanced)

!!! tip "Your Advantage"
    As a manual tester, you already know how to think about test cases, edge cases, and user scenarios. API testing just gives you a new way to execute those tests — faster and more precisely.

---

**Next:** [Types of API Testing →](types-of-api-testing.md)
