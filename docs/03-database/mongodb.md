# MongoDB Overview

MongoDB is a NoSQL document-oriented database that stores data as BSON (Binary JSON) documents instead of rows and columns like traditional relational databases.

In this project, MongoDB is used to store:

- Original URLs
- Generated short IDs
- URL metadata
- Click analytics (future enhancement)
- User accounts (future enhancement)

MongoDB was chosen because it integrates well with JavaScript applications, scales easily, and works naturally with JSON-like data structures.

---

# Why MongoDB?

Advantages of MongoDB include:

- Flexible schema
- High read/write performance
- Horizontal scalability
- JSON-like document storage
- Excellent Node.js ecosystem
- Easy integration with Mongoose

---

# What is Mongoose?

Mongoose is an **ODM (Object Document Mapper)** for MongoDB.

An ODM allows developers to work with MongoDB using JavaScript objects instead of interacting directly with the MongoDB driver.

Instead of writing low-level database operations, Mongoose provides higher-level abstractions such as:

- Schemas
- Models
- Validation
- Middleware (Hooks)
- Query helpers
- Population (Document references)

---

# Why use Mongoose?

Without Mongoose:

```text
Application
      │
      ▼
MongoDB Driver
      │
      ▼
MongoDB
```

With Mongoose:

```text
Application
      │
      ▼
Mongoose
      │
      ▼
MongoDB Driver
      │
      ▼
MongoDB
```

Mongoose simplifies database operations and enforces a consistent structure for application data.

---

# Database Connection Flow

```text
Application Startup
        │
        ▼
Load Environment Variables (.env)
        │
        ▼
Read process.env.MONGO_URI
        │
        ▼
mongoose.connect()
        │
        ▼
MongoDB Server
        │
        ▼
Connection Established
```

---

# Understanding `mongoose.connect()`

Example:

```javascript
const connection = await mongoose.connect(process.env.MONGO_URI);
```

`mongoose.connect()` is an asynchronous function.

It returns a **Promise**, and when the connection is successfully established, the Promise resolves to a **Mongoose instance**.

Using `await` pauses execution until the database connection is complete.

---

# Understanding the `connection` Variable

Example:

```javascript
const connection = await mongoose.connect(process.env.MONGO_URI);
```

The `connection` variable contains information about the active MongoDB connection.

Conceptually, it looks like:

```javascript
connection
│
├── connection
│     ├── host
│     ├── port
│     ├── name
│     └── readyState
│
├── models
├── Schema
├── model()
└── disconnect()
```

The first `connection` is the variable created by our application.

The second `connection` is a property provided by Mongoose that represents the active database connection.

---

# Why `connection.connection.host`?

Example:

```javascript
console.log(connection.connection.host);
```

Breakdown:

- `connection` → our variable
- `.connection` → MongoDB connection object
- `.host` → database hostname

Example output:

```
localhost
```

or

```
cluster0.mongodb.net
```

This is commonly used to verify that the application connected to the expected database server.

---

# Why Store the Result in a Variable?

This would work:

```javascript
await mongoose.connect(process.env.MONGO_URI);
```

However, storing the returned object provides access to useful connection information such as:

```javascript
connection.connection.host
connection.connection.port
connection.connection.name
connection.connection.readyState
```

These properties are helpful for debugging, logging, and monitoring.

---

# Current Project Structure

```text
src/
└── config/
    └── mongo-db/
        └── config.js
```

The MongoDB configuration is isolated from the application entry point to keep the project modular and maintainable.

---

# Error Handling

The connection is wrapped inside a `try...catch` block.

If the database connection fails:

- The error is logged.
- The application exits using `process.exit(1)`.

This prevents the application from running without a database connection.

---

# Production Best Practices

- Keep database credentials inside environment variables.
- Never commit `.env` files to Git.
- Maintain a single database connection.
- Handle connection failures gracefully.
- Log successful connections for troubleshooting.
- Separate database configuration from application logic.

---

# Common Mistakes

- Hardcoding connection strings.
- Creating multiple database connections.
- Ignoring connection errors.
- Mixing database configuration with business logic.
- Forgetting to load environment variables before connecting.

---

# Future Topics

This document will be expanded as the project grows with:

- Schemas
- Models
- CRUD Operations
- Validation
- Indexes
- Aggregation
- Transactions
- Performance Optimization