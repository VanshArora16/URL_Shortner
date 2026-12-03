# Nano ID

## What is Nano ID?

Nano ID is a JavaScript library used to generate short, random, URL-safe unique IDs.

---

## Why use Nano ID?

- Short URLs
- URL-safe characters
- Very low collision probability
- Faster and shorter than UUID for this use case

---

## Installation

```bash
npm install nanoid
```
---

## Example
```Javascript
import { nanoid } from "nanoid";

const id = nanoid();

console.log(id);
```