# Scenario-Based Interview Questions

These are the questions that separate good candidates from great ones. Interviewers want to see how you think.

## Scenario 1: "Write test cases for a Login API"

**Endpoint:** `POST /api/auth/login`
**Request body:** `{"email": "...", "password": "..."}`

| # | Test Case | Input | Expected |
|---|---|---|---|
| 1 | Valid login | Valid email + password | 200 + token |
| 2 | Wrong password | Valid email + wrong password | 401 |
| 3 | Non-existent email | Unknown email + any password | 401 |
| 4 | Missing email | Only password | 400 |
| 5 | Missing password | Only email | 400 |
| 6 | Empty body | `{}` | 400 |
| 7 | Invalid email format | `"email": "notanemail"` | 400 |
| 8 | SQL injection attempt | `"email": "' OR 1=1 --"` | 400 (not 500!) |
| 9 | Empty strings | `"email": "", "password": ""` | 400 |
| 10 | Very long password | 10,000 character password | 400 or 401 (not 500) |

## Scenario 2: "You get a 500 error from an API. What do you do?"

**Good answer:**

1. **Reproduce** — Can I get the same error consistently?
2. **Check the request** — Is my request valid? Correct headers, body, URL?
3. **Check server logs** — If I have access, look at the server-side error
4. **Simplify** — Remove optional fields one by one to find which field causes the issue
5. **Compare** — Does the same endpoint work with different data?
6. **Document** — Log the exact request (method, URL, headers, body) and response (status, body, headers)
7. **Report** — File a bug with all the details. A 500 error is always a server bug — the API should return 4xx for client errors.

## Scenario 3: "How would you test a Search API?"

**Endpoint:** `GET /api/products?q=laptop&category=electronics&sort=price&page=1&limit=10`

| Category | Test Cases |
|---|---|
| **Basic search** | Search with valid term, verify results match |
| **Empty search** | No query parameter → return all or error? |
| **No results** | Search for "xyznonexistent" → empty array, not error |
| **Special characters** | Search for `laptop&` or `<script>` |
| **Case sensitivity** | "Laptop" vs "laptop" vs "LAPTOP" |
| **Pagination** | page=1 vs page=2 — different results? |
| **Sorting** | sort=price → verify ascending order |
| **Filters** | category=electronics → only electronics returned |
| **Combined** | Search + filter + sort + pagination together |
| **Boundary** | limit=0, limit=-1, limit=10000 |

## Scenario 4: "The API returns 200 but the data is wrong. Is this a bug?"

**Answer:** Yes! A correct status code with incorrect data is absolutely a bug. The status code tells you the request was processed, but if the response data doesn't match the expected behavior, that's a functional bug. This is why we validate both the status code AND the response body.

## Scenario 5: "How do you test API performance?"

**Answer:**

1. **Response time** — Measure how long each endpoint takes. Typically should be under 2 seconds.
2. **Load testing** — Send many concurrent requests using tools like JMeter or k6
3. **Stress testing** — Push beyond normal load to find the breaking point
4. **Endurance testing** — Run tests over a long period to check for memory leaks
5. **For manual testing** — I check the response time in Postman (shown in the response panel) and flag anything consistently slow

## Scenario 6: "Design test cases for an E-commerce Order API"

**Think about the full lifecycle:**

```
Create User → Browse Products → Add to Cart → Place Order → Track Order → Cancel/Return
```

**Key test areas:**

1. **Happy path** — Complete order flow with valid data
2. **Out of stock** — Order a product with 0 stock
3. **Invalid user** — Order with non-existent user ID
4. **Invalid product** — Order with non-existent product ID
5. **Quantity validation** — Order quantity of 0, -1, or extremely large number
6. **Price calculation** — Verify total matches (quantity × price) for all items
7. **Status transitions** — Can you go from "delivered" back to "pending"?
8. **Concurrent orders** — Two users ordering the last item simultaneously
9. **Delete constraints** — Can you delete a delivered order?

## Tips for Interview Success

1. **Always start with the happy path**, then move to negative cases
2. **Think about boundaries** — empty, null, zero, negative, very large
3. **Consider security** — authentication, authorization, data exposure
4. **Mention tools** — "I would use Postman to..." shows practical knowledge
5. **Talk about data validation** — types, formats, required vs optional
6. **Mention integration** — how does this API affect other APIs/data?
7. **Be structured** — organize your test cases into categories (positive, negative, boundary, security)

---

*You've completed the guide! Go back to the [Hands-On Practice](../hands-on/setup-mock-api.md) section and keep practicing. The more you practice, the more confident you'll be in interviews. Good luck! 🚀*
