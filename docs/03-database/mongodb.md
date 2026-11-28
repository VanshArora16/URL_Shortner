# MongoDB

> **Status:** In Progress
> **Category:** Database

---

# Overview

MongoDB is a NoSQL document database used to store application data as JSON-like documents.

In this project, MongoDB stores:

- Original URLs
- Short URLs
- Click analytics (future)
- User information (future)

MongoDB is chosen because it integrates well with JavaScript applications and provides flexible document storage.

---

# Why MongoDB?

Advantages:

- Flexible schema
- High performance
- Easy scaling
- JSON document storage
- Large ecosystem

---

# What is Mongoose?

Mongoose is an ODM (Object Document Mapper) for MongoDB.

It provides a higher-level interface for interacting with MongoDB.

Instead of writing raw MongoDB queries, developers work with JavaScript models.

---

# Why use Mongoose?

Mongoose provides:

- Schemas
- Models
- Validation
- Middleware
- Query helpers
- Population (relationships)

It simplifies database interactions and enforces consistent data structures.

---

# Database Connection Flow

```text
Application

↓

dotenv

↓

process.env

↓

MongoDB Configuration

↓

Mongoose

↓

MongoDB
```

---

# Why keep the connection in a separate file?

The MongoDB connection is isolated from the application entry point.

Benefits:

- Easier maintenance
- Better readability
- Reusable connection logic
- Follows the Single Responsibility Principle (SRP)

---

# Current Project Structure

```text
src/
└── config/
    └── mongodb/
        └── config.js
```

---

# Future Topics

This document will be expanded with:

- Schemas
- Models
- Collections
- Indexes
- Relationships
- Transactions
- Aggregation
- Performance
- Database migrations

---

# Production Best Practices

- Use connection pooling.
- Handle connection failures gracefully.
- Enable indexes where appropriate.
- Never expose database credentials.
- Store configuration in environment variables.

---

# Common Mistakes

- Hardcoding connection strings.
- Opening multiple database connections.
- Ignoring connection errors.
- Mixing database logic with route handlers.