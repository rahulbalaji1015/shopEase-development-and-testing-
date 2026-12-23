
# ShopEase – E-commerce Application

A full-stack e-commerce application developed using TypeScript, Express.js, React, and Vite.

This project is designed as a real-world application for learning full-stack development and Playwright automation testing.

## Features

### Backend

- REST API development
- Product management
- Order management
- Input validation
- Centralized error handling
- JSON-based data persistence

### Frontend

- Product listing
- Shopping cart
- Quantity management
- Remove products from cart
- Checkout functionality
- Order confirmation

### Testing

- Playwright automation (planned)
- API testing
- End-to-end testing
- Cross-browser testing

## Technology Stack

| Layer | Technology |
| --- | --- |
| Backend | Node.js, Express.js, TypeScript |
| Frontend | React, Vite |
| Data Storage | JSON |
| Version Control | Git, GitHub |
| Automation | Playwright, TypeScript |
| Containerization | Docker |

## Project Structure

```text
ShopEase-Ecommerce/
├── backend/
├── frontend/
├── docs/
├── README.md
└── .gitignore
```

## Prerequisites

- Node.js (supported LTS version)
- npm
- Git

## Getting Started

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ShopEase-Ecommerce
```

Install backend dependencies:

```bash
cd backend
npm install
```

Start the backend using the script configured in backend/package.json.

Open another terminal and install frontend dependencies:

```bash
cd frontend
npm install
```

Start the frontend using the script configured in frontend/package.json.

## Documentation

- Architecture: docs/architecture.md
- API Reference: docs/api-reference.md
- Developer Setup: docs/learner-setup.md

## License

Add your chosen license before distributing the project.

## Running ShopEase with Docker

### Docker Prerequisites

- Docker Desktop installed and running.
- Docker Compose available.

### Start the application

From the project root, execute:

```bash
docker compose build
docker compose up -d
```

### Access the application

| Service | URL |
| --- | --- |
| Frontend | <http://localhost:5173> |
| Backend Health | <http://localhost:5000/api/health> |
| Products API | <http://localhost:5000/api/products> |
| Orders API | <http://localhost:5000/api/orders> |

### Useful Docker commands

Check running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

Stop containers:

```bash
docker compose down
```

Restart containers:

```bash
docker compose restart
```

Rebuild images:

```bash
docker compose build --no-cache
docker compose up -d
```

### Persistent Data

ShopEase uses a Docker named volume called `shopease_data` to preserve JSON-based product and order data.

To preserve data, avoid:

```bash
docker compose down -v
```

This command removes the named volume.
