# Portfolio Server

## Development

The application can be run locally without Docker for frontend and backend development.

### Prerequisites

- [Node.js](https://nodejs.org/) (22+)
- npm
- [PostgreSQL](https://www.postgresql.org/)

### Environment Configuration

Copy the `.env.sample` file in the project root:

```bash
cp .env.sample .env
```

Ensure PostgreSQL is running and the configured database exists.

### Install Dependencies

Install dependencies for both applications:

```bash
cd frontend
npm install

cd ../admin-frontend
npm install

cd ../backend
npm install
```

### Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

In a separate terminal, start the frontend:

```bash
cd frontend
npm run dev
```

In a separate terminal, start the admin-frontend:

```bash
cd admin-frontend
npm run dev
```

The application will be available at:

| Service        | Address                         |
| -------------- | ------------------------------- |
| Frontend       | http://localhost:5173           |
| Admin Frontend | http://localhost:5173           |
| Backend API(s) | http://localhost:3000/api       |
|                | http://localhost:3001/admin/api |
| PostgreSQL     | localhost:5432                  |

The Vite development server proxies API and upload requests to the backend.

## Docker Production Deployment

The application can be built and run using Docker Compose. Docker Compose manages the frontend, backend, and PostgreSQL database.

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Environment Configuration

Copy the `.env.sample` file in the project root:

```bash
cp .env.sample .env
```

Update the values as needed. Docker Compose overrides `DB_HOST` and `UPLOAD_DIR` for the backend container.

### Build and Start

Build the application images and start all services:

```bash
docker compose up -d --build
```

The application will be available at:

| Service        | Address                   |
| -------------- | ------------------------- |
| Frontend       | http://localhost:8080     |
| Admin Frontend | http://localhost:8081     |
| Backend API(s) | http://localhost:8080/api |
| PostgreSQL     | localhost:5432            |

The frontend uses Nginx to proxy API and upload requests to the backend.

### Common Commands

**Start services:**

```bash
docker compose up -d
```

**Rebuild images:**

```bash
docker compose up -d --build
```

**Stop services:**

```bash
docker compose down
```

**View running containers:**

```bash
docker compose ps
```

**View service logs:**

```bash
docker compose logs -f
```

**View logs for a specific service:**

```bash
docker compose logs -f backend
```

### Persistent Storage

Docker Compose uses persistent storage for PostgreSQL and uploaded media.

- **PostgreSQL:** Stored in the `postgres_data` Docker volume.
- **Uploads:** Stored in the project's local `uploads/` directory and mounted into the backend container at `/app/uploads`.

Uploaded files are therefore accessible directly from the host filesystem and persist across container rebuilds and restarts.

**Note:** Running `docker compose down` does not delete persistent data. Avoid `docker compose down -v` unless you intentionally want to remove the database volume and its contents.
