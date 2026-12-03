# Local Development Guide

> **Status:** In Progress
>
> **Category:** DevOps
>
> **Purpose:** Set up the URL Shortener project for local development.

---

# Overview

This document explains how to prepare a local development environment for the URL Shortener project.

The goal is to allow any developer to clone the repository, configure the required services, and start the application with minimal effort.

---

# Prerequisites

Install the following software before starting.

| Software | Purpose |
|----------|---------|
| Git | Clone the repository |
| Node.js (LTS) | Run Backend and Frontend |
| npm | Install project dependencies |
| Docker | Run MongoDB and future infrastructure |
| Docker Compose | Manage local containers |

Verify installation:

```bash
git --version
node --version
npm --version
docker --version
docker compose version
```

---

# Repository Structure

```text
URL_Shortner/
│
├── Backend/
├── Frontend/
├── docs/
└── infrastructure/
    └── compose/
```

Each directory has a specific responsibility.

| Directory | Purpose |
|-----------|---------|
| Backend | Express API |
| Frontend | React Application |
| infrastructure | Docker, Kubernetes and Infrastructure |
| docs | Project Documentation |

---

# Clone Repository

```bash
git clone <repository-url>
```

```bash
cd URL_Shortner
```

---

# Backend Setup

Move into the backend directory.

```bash
cd Backend
```

Install dependencies.

```bash
npm install
```

Create your environment file.

```text
Backend/
├── .env
└── .env.example
```

Example:

```env
PORT=1632

MONGO_URI=mongodb://admin:password@localhost:27017/url_shortener?authSource=admin
```

---

# Frontend Setup

Move into the frontend directory.

```bash
cd ../Frontend
```

Install dependencies.

```bash
npm install
```

Create:

```text
Frontend/.env
```

Example:

```env
VITE_API_URL=http://localhost:1632
```

---

# Infrastructure Setup

Move into:

```text
infrastructure/compose
```

Create:

```text
.env
```

Example:

```env
MONGO_PORT=27017

MONGO_ROOT_USERNAME=admin

MONGO_ROOT_PASSWORD=password

MONGO_DATABASE=url_shortener
```

---

# Start MongoDB

From:

```text
infrastructure/compose/
```

Run:

```bash
docker compose up -d
```

Verify:

```bash
docker ps
```

Expected:

```
url-shortener-mongodb
```

---

# Start Backend

Move into:

```text
Backend/
```

Run:

```bash
npm run dev
```

Expected output:

```
MongoDB Connected
Server is listening on 1632
```

---

# Start Frontend

Move into:

```text
Frontend/
```

Run:

```bash
npm run dev
```

The application should be available in your browser.

---

# Verify Everything

The following should be running.

| Service | Status |
|----------|--------|
| MongoDB | Running |
| Backend | Running |
| Frontend | Running |

---

# Useful Docker Commands

Start services:

```bash
docker compose up -d
```

Stop services:

```bash
docker compose down
```

Restart:

```bash
docker compose restart
```

View logs:

```bash
docker compose logs
```

View MongoDB logs:

```bash
docker compose logs mongodb
```

View running containers:

```bash
docker ps
```

---

# Troubleshooting

## MongoDB not starting

Check:

```bash
docker compose logs mongodb
```

---

## Backend cannot connect to MongoDB

Verify:

- MongoDB container is running.
- `MONGO_URI` is correct.
- Username and password match.
- Docker container is healthy.

---

## Port already in use

Find the process:

```bash
sudo lsof -i :27017
```

or

```bash
sudo lsof -i :1632
```

Stop the conflicting process or choose another port.

---

# Future Improvements

As the project evolves, this guide will include setup instructions for:

- Redis
- Nginx
- Dockerized Backend
- Dockerized Frontend
- Kubernetes
- CI/CD
- Monitoring (Prometheus, Grafana, Loki)
- Automated local development environment