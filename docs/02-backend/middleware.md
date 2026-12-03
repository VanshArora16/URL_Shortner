# Express Middleware

## Overview

Middleware is a function in Express that executes during the request-response lifecycle. It sits between the incoming client request and the route handler, allowing the application to inspect, modify, validate, or reject requests before they reach the business logic.

Middleware is one of the core concepts of Express and is widely used for tasks such as request parsing, authentication, logging, validation, error handling, and security.

---

## Why do we need Middleware?

Without middleware, every route would have to perform common tasks such as:

- Parsing request data
- Authenticating users
- Validating input
- Logging requests
- Handling errors

Middleware allows these responsibilities to be written once and reused across the application, making the code cleaner, more maintainable, and easier to scale.

---

## Request Lifecycle

A typical Express request follows this flow:

```text
Client
   │
   ▼
Incoming HTTP Request
   │
   ▼
Middleware
   │
   ▼
Route Handler
   │
   ▼
Response
```

Every incoming request passes through the configured middleware before reaching the appropriate route.

---

## `app.use()`

`app.use()` registers middleware with the Express application.

Syntax:

```javascript
app.use(middleware);
```

Middleware registered with `app.use()` executes in the order it is declared.

Example:

```javascript
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

---

## `express.json()`

### What is it?

`express.json()` is built-in Express middleware that parses incoming JSON request bodies.

It converts raw JSON data into a JavaScript object and stores it in `req.body`.

Example Request:

```json
{
    "url": "https://google.com"
}
```

After parsing:

```javascript
req.body
```

becomes

```javascript
{
    url: "https://google.com"
}
```

Without this middleware, `req.body` will be `undefined` for JSON requests.

---

## `express.urlencoded()`

### What is it?

`express.urlencoded()` parses data submitted using HTML forms with the content type:

```
application/x-www-form-urlencoded
```

Example Form Data:

```
username=vansh&password=secret
```

After parsing:

```javascript
{
    username: "vansh",
    password: "secret"
}
```

---

## `extended: true`

The `extended` option determines how URL-encoded data is parsed.

```javascript
app.use(express.urlencoded({
    extended: true
}));
```

Using `extended: true` allows Express to parse nested objects and arrays.

Example:

```
user[name]=Vansh
user[role]=Developer
```

becomes

```javascript
{
    user: {
        name: "Vansh",
        role: "Developer"
    }
}
```

This option is commonly used in modern Express applications because it supports more complex data structures.

---

## `req.body` vs `req.query` vs `req.params`

### `req.body`

Contains data sent in the HTTP request body.

Commonly used with:

- POST
- PUT
- PATCH

Example:

```http
POST /api/create
```

```json
{
    "url": "https://google.com"
}
```

Access:

```javascript
req.body.url
```

---

### `req.query`

Contains query string parameters.

Example:

```
GET /search?q=express
```

Access:

```javascript
req.query.q
```

---

### `req.params`

Contains dynamic route parameters.

Example:

```
GET /users/101
```

Route:

```javascript
app.get("/users/:id")
```

Access:

```javascript
req.params.id
```

---

## How we are using Middleware in this Project

Currently, the application registers two middleware functions:

```javascript
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));
```

Although the current API only receives JSON data, these middleware are added during the initial project setup so the server can correctly parse incoming request bodies.

As the project grows, additional middleware will be introduced for authentication, validation, logging, security, and error handling.

---

## Production Best Practices

- Register middleware before defining routes.
- Keep middleware focused on a single responsibility.
- Avoid unnecessary middleware.
- Validate incoming request data before processing it.
- Use security middleware such as Helmet.
- Enable CORS only when required.
- Add centralized error-handling middleware.
- Use request logging in development and production.

---

## Common Mistakes

- Forgetting to register `express.json()`, resulting in `req.body` being `undefined`.
- Registering middleware after routes.
- Using too many middleware globally instead of only where needed.
- Mixing up `req.body`, `req.query`, and `req.params`.
- Assuming middleware executes in any order—it always executes in the order it is registered.

---

## References

- Express Documentation
- Express Middleware Guide