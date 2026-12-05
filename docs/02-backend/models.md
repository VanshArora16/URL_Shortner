# Models in Mongoose

> **Status:** In Progress
>
> **Category:** Backend
>
> **Prerequisites:**
>
> - MongoDB
> - Mongoose
> - Database Schemas

---

# What is a Model?

A **Model** is a JavaScript object created from a Mongoose **Schema**.

The schema defines the structure and validation rules for a document, while the model provides methods to create, read, update, and delete data in MongoDB.

Think of it like this:

```
Database
    │
    ▼
Collection
    │
    ▼
Schema (Rules)
    │
    ▼
Model (Operations)
    │
    ▼
Documents (Actual Data)
```

---

# Model in this Project

Current file structure:

```text
src/
└── models/
    └── url/
        └── model.js
```

The project uses one folder per model to keep related files together as the application grows.

Future structure may look like:

```text
models/
└── url/
    ├── model.js
    ├── validation.js
    ├── constants.js
    └── index.js
```

---

# URL Schema

```javascript
import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    original_url: {
        type: String,
        required: true,
    },

    short_url: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },

    click_count: {
        type: Number,
        default: 0,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
});

const ShortUrl = mongoose.model("ShortUrl", urlSchema);

export default ShortUrl;
```

---

# Understanding the Schema

The schema defines the structure of every URL document stored inside MongoDB.

Each field has a specific purpose.

---

## original_url

```javascript
original_url:{
    type:String,
    required:true
}
```

Stores the original URL submitted by the user.

Example:

```
https://www.google.com
```

### Why?

When someone visits the shortened URL, the application redirects them to this original address.

### Validation

- Must be a String.
- Cannot be empty.

---

## short_url

```javascript
short_url:{
    type:String,
    required:true,
    unique:true,
    index:true
}
```

Stores the generated short code.

Example:

```
Ab12Xyz
```

instead of

```
https://www.google.com
```

### required

Every URL must have a short code.

### unique

No two documents can have the same short URL.

Example:

```
✔ abc123
✔ xyz789
✘ abc123
```

MongoDB enforces uniqueness by creating a unique index.

### index

Creates an index on the field to speed up searches.

Without an index:

```
Search
 ↓
Document 1
 ↓
Document 2
 ↓
Document 3
 ↓
Found
```

With an index:

```
Search
 ↓
Index
 ↓
Jump directly
 ↓
Found
```

Since every redirect searches using the short URL, indexing significantly improves performance as the database grows.

---

## click_count

```javascript
click_count:{
    type:Number,
    default:0
}
```

Tracks how many times the shortened URL has been visited.

Initial value:

```
0
```

Every successful redirect increases the value.

Example:

```
0
1
2
3
...
```

The `default` property automatically assigns `0` if no value is provided.

---

## user

```javascript
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
}
```

Stores a reference to the user who created the shortened URL.

Instead of storing the complete user information:

```json
{
    "name": "John",
    "email": "john@example.com"
}
```

MongoDB stores only the user's ObjectId.

Example:

```
67a91e93bc90e1d22cb76b1a
```

This is similar to a **foreign key** in relational databases.

### ref

```javascript
ref: "User";
```

Specifies that the ObjectId belongs to the **User** model.

This allows Mongoose to populate the complete user information when required.

Example:

```javascript
ShortUrl.find().populate("user");
```

Instead of receiving only the ObjectId, Mongoose returns the associated user document.

---

# Creating the Model

```javascript
const ShortUrl = mongoose.model("ShortUrl", urlSchema);
```

This converts the schema into a model.

The model provides methods such as:

```javascript
ShortUrl.create();
ShortUrl.find();
ShortUrl.findOne();
ShortUrl.updateOne();
ShortUrl.deleteOne();
```

Without creating a model, the application cannot interact with the MongoDB collection.

---

# Exporting the Model

```javascript
export default ShortUrl;
```

The exported model can be imported into controllers or services.

Example:

```javascript
import ShortUrl from "../models/url/model.js";
```

---

# Data Flow

```
Client Request
      │
      ▼
Controller
      │
      ▼
Mongoose Model
      │
      ▼
Schema Validation
      │
      ▼
MongoDB Collection
      │
      ▼
Stored Document
```

---

# Production Best Practices

- Use PascalCase for model names (`ShortUrl` instead of `shortUrl`).
- Create indexes only on fields that are frequently searched.
- Use `unique` only when uniqueness is required.
- Store relationships using `ObjectId` references instead of embedding large documents.
- Keep schema validation close to the data model.
- Organize models into dedicated folders when the project is expected to grow.

---

# Key Takeaways

- A **Schema** defines the structure and validation rules for documents.
- A **Model** is created from a schema and provides database operations.
- `required` ensures mandatory fields.
- `default` assigns a value automatically when none is provided.
- `unique` prevents duplicate values.
- `index` improves query performance.
- `ObjectId` stores relationships between collections.
- `ref` identifies which model the ObjectId belongs to.

---

## timestamps

```javascript
const urlSchema = new mongoose.Schema(
    {
        // fields...
    },
    {
        timestamps: true,
    },
);
```

Enabling `timestamps` instructs Mongoose to automatically maintain two additional fields for every document.

| Field       | Description                                            |
| ----------- | ------------------------------------------------------ |
| `createdAt` | The date and time when the document was first created. |
| `updatedAt` | The date and time when the document was last modified. |

Example:

```json
{
    "_id": "...",
    "original_url": "https://google.com",
    "short_url": "Ab12Xyz",
    "click_count": 3,
    "createdAt": "2026-12-05T08:30:15.742Z",
    "updatedAt": "2026-12-05T09:10:42.115Z"
}
```

### Why use timestamps?

- Automatically tracks document creation time.
- Automatically tracks the last update time.
- Useful for analytics and reporting.
- Simplifies debugging and auditing.
- Eliminates the need to manually maintain date fields.

### Production Best Practice

For most applications, enabling `timestamps: true` is recommended because it provides valuable metadata with minimal overhead.
