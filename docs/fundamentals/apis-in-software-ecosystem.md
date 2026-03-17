# APIs in the Software Ecosystem

## Why APIs Matter

Modern software is not built as one giant application. It's built as **many small services that talk to each other through APIs**. This architecture is called **microservices**.

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Mobile App  │────▶│              │────▶│   Database   │
└──────────────┘     │   API Layer  │     └──────────────┘
┌──────────────┐     │   (Backend)  │     ┌──────────────┐
│  Web App     │────▶│              │────▶│ Payment Svc  │
└──────────────┘     │              │     └──────────────┘
┌──────────────┐     │              │     ┌──────────────┐
│ Partner App  │────▶│              │────▶│ Email Svc    │
└──────────────┘     └──────────────┘     └──────────────┘
```

## How a Typical E-Commerce App Uses APIs

Let's trace what happens when a user places an order on an e-commerce app:

1. **User Service API** — Authenticates the user
2. **Product Service API** — Fetches product details and checks availability
3. **Cart Service API** — Manages the shopping cart
4. **Payment Gateway API** — Processes the payment (often a third-party like Stripe or Razorpay)
5. **Order Service API** — Creates the order record
6. **Notification API** — Sends order confirmation email/SMS
7. **Inventory API** — Updates stock count

!!! tip "Tester's Insight"
    When you test the "Place Order" button on the UI, you're indirectly testing ALL of these APIs. But if one fails, the UI might just show a generic error. API testing lets you pinpoint exactly which service failed and why.

## The API Economy

APIs aren't just internal. Companies expose APIs for others to use:

| Company | Public API | What It Does |
|---|---|---|
| Google | Maps API | Embed maps, get directions |
| Stripe | Payment API | Process payments |
| Twilio | SMS API | Send text messages |
| OpenWeather | Weather API | Get weather data |
| GitHub | Repository API | Manage repos programmatically |

These are called **third-party APIs** or **external APIs**, and testing them is a critical skill.

## Why API Testing is Becoming Essential

The industry is shifting:

- **Frontend and Backend are developed separately** — APIs are the contract between them
- **Mobile apps rely entirely on APIs** — there's no server-side rendering
- **Microservices architecture** — dozens of APIs working together
- **CI/CD pipelines** — API tests run faster than UI tests, making them ideal for continuous testing
- **Shift-left testing** — APIs can be tested before the UI is ready

!!! warning "Industry Reality"
    Most job postings for test engineers now list API testing as a **required skill**, not optional. Companies expect testers to be comfortable with tools like Postman and understand REST APIs.

## Where Does API Testing Fit in the Testing Pyramid?

```
        ┌─────────┐
        │  UI     │  ← Slow, expensive, fewer tests
        │  Tests  │
       ┌┴─────────┴┐
       │   API     │  ← Fast, reliable, good coverage ✅
       │   Tests   │
      ┌┴───────────┴┐
      │   Unit     │  ← Fastest, developer-written
      │   Tests    │
      └────────────┘
```

API tests sit in the **middle layer** — they're faster than UI tests but provide more integration coverage than unit tests. This is where you'll add the most value as a tester.

---

**Next:** [Understanding REST APIs →](rest-apis.md)
