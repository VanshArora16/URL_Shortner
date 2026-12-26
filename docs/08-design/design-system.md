# Slinger - Design System & Product Manifesto

**Version:** 1.1  
**Status:** Locked 

---

# 1. Product Vision

> Build a premium URL Management Platform that feels handcrafted, timeless, elegant, and professional—not AI-generated.

This project is **not just a URL Shortener**.

It is a scalable URL Management Platform that starts with URL shortening and evolves into a complete link management solution.

Future capabilities include:

- URL Shortening
- Authentication
- Dashboard
- Analytics
- QR Codes
- Custom Domains
- Password Protected Links
- Link Expiration
- API Access
- Team Workspaces (Future)

---

# 2. Brand Identity

## Product Name

**Slinger**

Meaning:

> Sling your links quickly and effortlessly.

The name is:

- Short
- Memorable
- Brandable
- Modern
- Not tied to a single feature

---

## Logo

The logo will be a **custom geometric "SL" monogram**.

### Design Goals

- Minimal
- Geometric
- Premium
- Timeless
- Recognizable
- Works in light & dark mode

### Usage

The logo should work well as:

- Website Logo
- Favicon
- GitHub Avatar
- Documentation
- Mobile Icon

### We will NOT use

- Chain icons
- Globe icons
- Generic URL icons
- Default AI-generated logos

---

# 3. Design Philosophy

## Theme

> **Elegant Engineering**

Inspired by:

- Apple
- Linear
- Vercel
- Raycast
- Notion

Not inspired by:

- AI-generated SaaS templates
- Crypto websites
- Neon dashboards
- Heavy Glassmorphism
- Gradient-heavy landing pages

---

# 4. Brand Personality

The application should feel:

- Elegant
- Timeless
- Premium
- Functional
- Minimal
- Developer-focused
- Accessible
- Crafted with attention to detail

When someone visits Slinger, the first impression should be:

> "This feels like a premium engineering product."

Not:

> "This looks like another AI-generated dashboard."

---

# 5. UI Philosophy

The application **is** the homepage.

There will be:

- ❌ No Marketing Page
- ❌ No Giant Hero Section
- ❌ No Pricing Page
- ❌ No Testimonials

Instead:

```text
Logo

↓

URL Shortener

↓

Generated Short URL

↓

Recent URLs (Future)
```

The user should be able to shorten a URL immediately after opening the website.

---

# 6. Application Flow

## Phase 1 (MVP)

```text
Home

↓

Create Short URL

↓

Generate Short URL

↓

Copy Link
```

---

## Phase 2

```text
Authentication

↓

Dashboard
```

---

## Phase 3

```text
Dashboard

↓

My URLs

↓

Analytics

↓

QR Codes

↓

Settings
```

---

# 7. Development Philosophy

We build vertically.

Every feature should be completed before starting the next one.

Development Order:

```text
Foundation
    ↓
Architecture
    ↓
URL Shortener
    ↓
Authentication
    ↓
Dashboard
    ↓
Analytics
    ↓
Advanced Features
```

Never build multiple incomplete features.

---

# 8. Frontend Architecture

```
src/
│
├── app/
│   ├── config/
│   ├── providers/
│   ├── router/
│   └── store/
│
├── assets/
├── components/
├── constants/
├── features/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── services/
├── styles/
└── utils/
```

## Folder Responsibilities

### app/

Application infrastructure.

Contains:

- Router
- Providers
- Global Store
- Configuration

---

### components/

Reusable UI Components.

Examples:

- Button
- Navbar
- Card
- Modal
- Input

---

### features/

Business Features.

Examples:

```
features/

auth/

shortUrl/

analytics/

profile/
```

---

### layouts/

Application Layout.

Example:

```
Navbar

↓

Content

↓

Footer
```

---

### pages/

Route-level Pages.

Examples:

- Home
- Dashboard
- Login
- Profile

---

### lib/

Third-party configuration.

Examples:

- Axios
- Utilities
- External integrations

---

# 9. Technology Stack

## Current

- React
- Vite
- Tailwind CSS v4
- React Router
- Axios
- Zustand
- Lucide React

---

## Future

- shadcn/ui
- React Hook Form
- Zod
- TanStack Query

---

# 10. Design System

## Typography

### Heading

Space Grotesk

### Body

Inter

Maximum:

Two font families.

---

## Icons

Library:

**Lucide React**

Rules:

- One icon library only
- Consistent stroke width
- Consistent sizing
- No mixed icon libraries

---

# 11. Color Philosophy

We intentionally avoid the common AI-generated UI look.

We do **NOT** want:

- Bright generic blue
- Generic green
- Random gradients
- Overly colorful interfaces

Instead:

> Neutral colors dominate.
>
> A single accent color guides attention.

---

## Theme Customization

Slinger supports independent appearance and accent themes.

### Appearance

- Light
- Dark
- System

### Accent Themes

- Vintage Walnut (Default)
- Deep Indigo
- Forest Moss
- Burgundy

Each accent theme includes a complete palette for:

- Primary
- Hover
- Active
- Focus
- Links
- Charts
- Selection

Users can combine any appearance mode with any accent theme.
---

# 12. Design Tokens

These values ensure consistency across the entire application.

## Spacing Scale

```
4
8
12
16
24
32
48
64
```

---

## Border Radius

| Component | Radius |
|-----------|--------|
| Button | 10px |
| Input | 10px |
| Card | 18px |
| Modal | 22px |

---

## Shadows

Use only subtle shadows.

Heavy shadows are not allowed.

---

## Motion

Animations should improve usability.

Allowed:

- Hover
- Loading
- Copy Success
- Dialog Transition
- Fade
- Small Lift

Avoid:

- Flashy animations
- Constant movement
- Large entrance animations
- Decorative motion

---

# 13. Component System

## Buttons

- Primary
- Secondary
- Outline
- Ghost
- Danger

---

## Inputs

- Text
- Password
- Search
- Textarea

---

## Cards

- Standard
- Statistics
- Analytics
- Feature

---

## Badges

- Success
- Warning
- Error
- Info

---

## Dialogs

- Confirmation
- Delete
- Share
- QR Code

Every component should belong to the same design language.

---

# 14. Non-Negotiable Rules

We will NOT use:

- Giant gradients
- Glassmorphism everywhere
- Neon colors
- Random spacing
- Random border radius
- Inconsistent typography
- Multiple icon libraries
- Unnecessary animations
- AI-template design patterns

Every design decision must have a purpose.

---

# 15. Success Criteria

When someone opens Slinger, they should think:

- "This looks like a real product."
- "This feels premium."
- "Everything is consistent."
- "The UI is thoughtfully designed."
- "The developer cared about the details."

They should **NOT** think:

- "This looks AI-generated."
- "I've seen this template before."

---

# 16. Roadmap

## ✅ Completed

- Backend Foundation
- Frontend Setup
- Folder Architecture
- React Router
- Axios
- Zustand
- Tailwind CSS
- Design Philosophy
- Brand Direction

---

## 🎯 Next Milestone

### Phase 1 — Brand Foundation

- Finalize Accent Color
- Design SL Logo
- Create Design Tokens
- Build Core Components

### Phase 2 — Application Foundation

- Configure Router
- Configure Providers
- Configure Axios
- Create Main Layout

### Phase 3 — MVP

- Build URL Shortener Page
- Connect Backend
- Generate Short URLs
- Copy Short URL

### Phase 4

- Authentication
- Dashboard

### Phase 5

- Analytics
- QR Codes
- Settings

### Phase 6

- Advanced Features
- Custom Domains
- Password Protection
- Link Expiration
- API Access
- Team Features

---

# Final Principle

> **We are not building another URL Shortener.**

We are building a product.

Every screen, component, animation, color, and interaction should contribute to a cohesive experience that feels elegant, intentional, and memorable.