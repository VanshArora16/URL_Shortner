# ADR-0003: Use Nano ID for URL Generation

## Status

Accepted

---

## Context

The application requires a short, unique identifier for every shortened URL.

The identifier should be:

- Short
- URL-safe
- Random
- Easy to share
- Fast to generate

---

## Decision

Use Nano ID to generate the short code for shortened URLs.

---

## Alternatives Considered

### MongoDB ObjectId

Pros

- Automatically generated
- Unique

Cons

- Long
- Not user-friendly

---

### UUID

Pros

- Globally unique
- Standardized

Cons

- Very long
- Not ideal for short URLs

---

### Custom Random String Generator

Pros

- Full control

Cons

- More code to maintain
- Higher risk of implementation mistakes

---

## Why Nano ID?

- Small package size
- Excellent performance
- URL-safe output
- Very low collision probability
- Widely used in modern JavaScript applications

---

## Consequences

Positive

- Cleaner URLs
- Better user experience
- Easy implementation

Negative

- Collision handling is still required through database constraints.