# Docker Compose

> **Status:** In Progress
>
> **Category:** DevOps
>
> **Prerequisites:** Docker Basics

---

# Overview

Docker Compose is a tool used to define and run multi-container Docker applications using a single YAML configuration file.

Instead of manually starting each container with long `docker run` commands, Docker Compose allows the entire development environment to be started with a single command.

Current usage in this project:

- MongoDB (Development Database)

Future services:

- Backend
- Frontend
- Nginx
- Redis
- Monitoring Stack (Prometheus, Grafana, Loki)

---

# Why Docker Compose?

Without Docker Compose:

```text
docker run ...
docker run ...
docker run ...
docker run ...
```

Every developer needs to remember numerous commands and configuration options.

With Docker Compose:

```bash
docker compose up -d
```

The complete development environment starts automatically.

---

# Current Project Structure

```text
URL_Shortner/
│
├── Backend/
├── Frontend/
├── docs/
│
└── infrastructure/
    └── compose/
        ├── docker-compose.yml
        └── .env
```

Keeping infrastructure separate from application code improves maintainability and scalability.

---

# Current Services

Currently the project contains a single service:

- MongoDB

Later additional services will be added to the same Compose file.

---

# Docker Compose File

Current configuration:

```yaml
services:
  mongodb:
    image: mongo:8.0
    container_name: url-shortener-mongodb
    restart: unless-stopped

    ports:
      - "${MONGO_PORT}:27017"

    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_ROOT_USERNAME}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
      MONGO_INITDB_DATABASE: ${MONGO_DATABASE}

    volumes:
      - url_shortener_mongo_data:/data/db

    networks:
      - url_shortener

volumes:
  url_shortener_mongo_data:

networks:
  url_shortener:
```

---

# Configuration Breakdown

## services

Defines all containers that belong to the application.

Currently:

- mongodb

Future:

- backend
- frontend
- redis
- nginx

---

## image

Specifies which Docker image to use.

Example:

```yaml
image: mongo:8.0
```

Using a fixed version ensures consistent environments and avoids unexpected updates.

---

## container_name

Assigns a readable name to the running container.

```yaml
container_name: url-shortener-mongodb
```

Instead of a randomly generated Docker name.

---

## restart

```yaml
restart: unless-stopped
```

Automatically restarts the container if Docker restarts or the container exits unexpectedly.

---

## ports

```yaml
ports:
  - "${MONGO_PORT}:27017"
```

Maps the host machine's port to the container's MongoDB port.

Format:

```
HOST_PORT:CONTAINER_PORT
```

Example:

```
27017:27017
```

---

## environment

Provides environment variables to the container.

```yaml
environment:
  MONGO_INITDB_ROOT_USERNAME: ${MONGO_ROOT_USERNAME}
  MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
  MONGO_INITDB_DATABASE: ${MONGO_DATABASE}
```

These variables initialize MongoDB during the first container startup.

---

## volumes

```yaml
volumes:
  - url_shortener_mongo_data:/data/db
```

Volumes persist database data outside the container.

Without a volume:

```
Delete Container
        │
        ▼
Database Lost
```

With a volume:

```
Delete Container
        │
        ▼
Volume Remains
        │
        ▼
Database Preserved
```

---

## networks

```yaml
networks:
  - url_shortener
```

Creates an isolated network for containers in this project.

Future services such as the backend and frontend will communicate over this network instead of using the host machine.

---

# Environment Variables

Docker Compose reads variables from:

```text
infrastructure/compose/.env
```

Example:

```env
MONGO_PORT=27017

MONGO_ROOT_USERNAME=admin

MONGO_ROOT_PASSWORD=password

MONGO_DATABASE=url_shortener
```

---

# Running the Environment

Start:

```bash
docker compose up -d
```

Stop:

```bash
docker compose down
```

View running containers:

```bash
docker ps
```

View logs:

```bash
docker compose logs mongodb
```

---

# Why We Don't Use `version`

Older versions of Docker Compose required a `version` field such as:

```yaml
version: "3.9"
```

Modern Docker Compose (Compose Specification) no longer requires this field.

The Docker CLI automatically detects the supported Compose specification.

---

# Production Best Practices

- Pin image versions (avoid `latest`)
- Store secrets in environment variables
- Persist database data using volumes
- Use custom Docker networks
- Keep infrastructure separate from application code
- Commit `docker-compose.yml` to version control
- Do not commit sensitive `.env` files

---

# Future Improvements

As the project grows, this Compose configuration will include:

- Backend
- Frontend
- Redis
- Nginx
- Monitoring Stack
- Development utilities

The goal is to start the complete local development environment with a single command.