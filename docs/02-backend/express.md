# Express.js

## What is Express?

Express is a lightweight web framework for Node.js used to build web applications and REST APIs.

---

## Why Express?

- Simple
- Fast
- Large ecosystem
- Middleware support
- Widely used

---

## Installation

```bash
npm install express
```
---

## Basic Server

```Javascript
import express from "express";

const app = express();
const PORT = 1632;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```
