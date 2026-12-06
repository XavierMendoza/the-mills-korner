# The Mills Korner — Full-Stack Platform

A full-stack website and content management platform developed for a nonprofit organization, combining a public-facing website with a secure staff management portal.

This branch preserves the original full-stack implementation for engineering and portfolio review.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL, Django ORM |
| Authentication | JWT, Django Session Authentication |
| Development Tools | Docker Compose, Git, npm |

## Implemented Features

- RESTful backend APIs
- Protected staff management portal
- Role-based access control
- JWT authentication and refresh token rotation
- Dynamic content management
- Event and impact metric management
- Inquiry and newsletter subscriber management
- Audit logging
- Database migrations and content seeding
- Automated backend tests
- Responsive frontend interfaces

## System Architecture

```text
React Frontend
      |
      v
Django REST Framework
      |
      v
Authentication and Permissions
      |
      v
Business Logic and Django ORM
      |
      v
PostgreSQL Database
```

## Backend Architecture

The backend follows a modular architecture organized by business domain.

| Django Application | Responsibility |
|---|---|
| accounts | User management and authentication |
| content | Website content management |
| impact | Organizational impact metrics |
| events | Event management |
| engagement | Inquiries and newsletter subscriptions |
| audit | Audit logging |
| core | Shared validation utilities |

## Security

- JWT access and refresh tokens
- Refresh token rotation and blacklisting
- Role-based backend authorization
- Protected frontend routes
- API throttling configuration
- Environment-based configuration
- CORS restrictions
- Non-superuser PostgreSQL application role

## Repository Structure

```text
TMK/
├── backend/
├── frontend/
├── docker/
├── docs/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Local Development

### Prerequisites

- Python
- Node.js and npm
- Docker and Docker Compose
- PostgreSQL
- Git

### Database

Create a root .env file containing local development values
for POSTGRES_ADMIN_PASSWORD and TMK_APP_PASSWORD.

```bash
docker compose up -d db
```

The supplied configuration initializes PostgreSQL on
localhost port 5433 with a dedicated application role.

Use an isolated database when another TMK instance is running.
Do not use production credentials or data.

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
```

Configure backend/.env with a local Django secret key,
database connection URL, allowed hosts and CORS origins.

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

From the repository root in a separate terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Testing

Backend validation:

```bash
cd backend
python manage.py check
python manage.py test
```

The test runner requires an appropriately configured
isolated PostgreSQL test database.

Frontend validation:

```bash
cd frontend
npm run lint
npm run build
```

## Project Status

This portfolio branch preserves the original database-driven
platform and demonstrates full-stack architecture, secure API
development, relational database design, authentication,
authorization, and maintainable software engineering.

The current client website is maintained separately.

## Developer

Xavier Mendoza — Full Stack Software Engineer
