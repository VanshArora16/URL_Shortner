# Environment Variables and dotenv

> **Status:** In Progress  
> **Category:** Backend  
> **Prerequisites:** Node.js Basics

---

# Overview

Modern applications require configuration values such as database URLs, API keys, ports, and secret keys.

Instead of hardcoding these values into the source code, they are stored as **environment variables**.

The `dotenv` package loads these variables from a `.env` file into the Node.js application.

---

# What are Environment Variables?

Environment variables are key-value pairs that store configuration outside of the application's source code.

Example:

```env
PORT=1632
MONGO_URI=mongodb://localhost:27017/url-shortener
JWT_SECRET=my-secret-key
```

These values can then be accessed anywhere in the application using:

```javascript
process.env
```

Example:

```javascript
const port = process.env.PORT;
```

---

# Why do we use Environment Variables?

Without environment variables:

```javascript
mongoose.connect(
    "mongodb://localhost:27017/url-shortener"
);
```

Problems:

- Database credentials become part of the source code.
- Secrets may accidentally be pushed to GitHub.
- Changing environments requires modifying code.
- Every developer must edit the source code for their own setup.

Instead:

```env
MONGO_URI=mongodb://localhost:27017/url-shortener
```

```javascript
mongoose.connect(process.env.MONGO_URI);
```

The application becomes portable, secure, and easier to configure.

---

# What is dotenv?

`dotenv` is a Node.js package that reads the `.env` file and loads all variables into `process.env`.

Without `dotenv`, Node.js does **not** automatically read the `.env` file.

---

# How dotenv Works

Application Startup

```
Node.js Application
        │
        ▼
dotenv.config()
        │
        ▼
Read .env File
        │
        ▼
Load Variables
        │
        ▼
process.env
        │
        ▼
Application Code
```

---

# Example

### .env

```env
PORT=1632

MONGO_URI=mongodb://localhost:27017/url-shortener
```

### Load dotenv

```javascript
import dotenv from "dotenv";

dotenv.config();
```

### Access Variables

```javascript
const port = process.env.PORT;

const mongoUri = process.env.MONGO_URI;
```

---

# What is `process.env`?

`process.env` is a built-in JavaScript object provided by Node.js.

It contains all environment variables available to the running application.

Example:

```javascript
console.log(process.env.PORT);
```

Output:

```
1632
```

---

# Why not use `.env` directly?

The `.env` file is only a text file.

Node.js cannot understand or read it automatically.

`dotenv` converts the contents of the file into environment variables that the application can access through `process.env`.

---

# Current Project Usage

The application currently uses:

```javascript
dotenv.config();
```

to load the environment variables.

The MongoDB connection reads the database connection string using:

```javascript
process.env.MONGO_URI
```

This keeps the database configuration outside of the source code.

---

# Project Flow

```
.env
   │
   ▼
dotenv.config()
   │
   ▼
process.env
   │
   ▼
MongoDB Configuration
   │
   ▼
mongoose.connect()
```

---

# Production Best Practices

- Never commit `.env` files to Git.
- Add `.env` to `.gitignore`.
- Keep secrets outside the source code.
- Use descriptive environment variable names.
- Validate required variables during application startup.
- Maintain separate environment files for Development, Testing, and Production when appropriate.

---

# Common Mistakes

- Forgetting to call `dotenv.config()`.
- Accessing `process.env` before loading dotenv.
- Hardcoding passwords in source code.
- Committing `.env` files to GitHub.
- Assuming `.env` is automatically loaded by Node.js.

---

# Key Takeaways

- `.env` stores configuration values.
- `dotenv` reads the `.env` file.
- `process.env` provides access to those values in Node.js.
- Environment variables make applications more secure, configurable, and production-ready.