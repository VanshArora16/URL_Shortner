# Application Configuration

> **Status:** In Progress
> **Category:** Backend
> **Prerequisites:** Node.js Basics

---

# Overview

Application configuration contains all settings required for the application to run correctly.

Instead of hardcoding values throughout the codebase, configuration is centralized into dedicated modules.

Examples include:

- Database connection
- Server port
- JWT configuration
- Mail server
- Redis
- AWS credentials
- Application settings

Centralizing configuration improves maintainability, readability, and scalability.

---

# Why do we need a Configuration Layer?

Without a configuration layer:

- Configuration becomes scattered across multiple files.
- Secrets may accidentally be committed to Git.
- Managing multiple environments becomes difficult.
- Updating settings requires modifying application code.

A configuration layer separates application settings from business logic.

---

# Current Project Structure

```text
src/
└── config/
    └── mongodb/
        └── config.js
```

Future structure:

```text
config/
├── mongodb/
├── app/
├── redis/
├── jwt/
├── mail/
└── aws/
```

Each folder is responsible for configuring a single component of the application.

---

# Environment Variables

Sensitive information should never be stored directly inside the source code.

Instead, environment variables are stored inside a `.env` file.

Example:

```env
PORT=1632

MONGODB_URI=mongodb://localhost:27017/url-shortener
```

The application loads these values during startup.

---

# dotenv

Node.js does not automatically read the `.env` file.

The `dotenv` package loads environment variables into `process.env`.

Example:

```javascript
import dotenv from "dotenv";

dotenv.config();
```

Now the application can access:

```javascript
process.env.PORT

process.env.MONGODB_URI
```

---

# process.env

`process.env` is an object containing environment variables available to the running Node.js process.

Example:

```javascript
const PORT = process.env.PORT;
```

Using environment variables allows the same application to run in Development, Testing, Staging, and Production without changing the source code.

---

# Configuration Flow

```text
.env

↓

dotenv

↓

process.env

↓

Configuration Module

↓

Application
```

---

# Production Best Practices

- Never commit `.env` files to Git.
- Keep secrets outside the source code.
- Group related configuration into dedicated modules.
- Validate required environment variables during application startup.
- Use separate `.env` files for different environments if needed.

---

# Common Mistakes

- Hardcoding passwords in source code.
- Committing `.env` files.
- Mixing business logic with configuration.
- Using magic strings instead of configuration variables.
