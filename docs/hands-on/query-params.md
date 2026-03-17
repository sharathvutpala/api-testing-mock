# Query Parameters & Filtering

Query parameters let you filter, sort, and limit API results. They appear after `?` in the URL.

```
GET /api/products?category=electronics&sort=price&limit=3
                  ↑                     ↑          ↑
                  filter                sort        limit
```

## Users API — Query Parameters

### Filter by role:
```bash
curl "http://localhost:3000/api/users?role=tester"
```

### Search by name:
```bash
curl "http://localhost:3000/api/users?name=alice"
```

### Sort by name:
```bash
curl "http://localhost:3000/api/users?sort=name"
```

### Limit results:
```bash
curl "http://localhost:3000/api/users?limit=2"
```

### Combine parameters:
```bash
curl "http://localhost:3000/api/users?role=developer&sort=name&limit=5"
```

## Products API — Query Parameters

### Filter by category:
```bash
curl "http://localhost:3000/api/products?category=electronics"
```

### Filter by price range:
```bash
curl "http://localhost:3000/api/products?minPrice=10&maxPrice=100"
```

### Search by name:
```bash
curl "http://localhost:3000/api/products?name=head"
```

### Only in-stock products:
```bash
curl "http://localhost:3000/api/products?inStock=true"
```

### Sort by price (ascending):
```bash
curl "http://localhost:3000/api/products?sort=price"
```

### Sort by price (descending):
```bash
curl "http://localhost:3000/api/products?sort=-price"
```

### Complex query — electronics under $100, sorted by price:
```bash
curl "http://localhost:3000/api/products?category=electronics&maxPrice=100&sort=price"
```

## Orders API — Query Parameters

### Filter by user:
```bash
curl "http://localhost:3000/api/orders?userId=1"
```

### Filter by status:
```bash
curl "http://localhost:3000/api/orders?status=shipped"
```

## What to Test with Query Parameters

| Test Case | What to Verify |
|---|---|
| Valid filter | Returns only matching results |
| No matches | Returns empty array `[]`, not an error |
| Invalid parameter value | Depends on API — may ignore or return error |
| Multiple filters combined | All filters applied correctly |
| Sort order | Results are in the correct order |
| Limit | Returns no more than the specified count |

## Practice Exercises

1. Find all electronics products under $100
2. Find all users with the role "tester"
3. Get the 2 most expensive products (hint: sort descending + limit)
4. Search for products with "book" in the name
5. Find all orders for user ID 2
6. Try a filter that matches nothing — what does the response look like?

---

**Next:** [Error Handling & Negative Testing →](error-handling.md)
