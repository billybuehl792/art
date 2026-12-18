# Portfolio Server

A self-hosted portfolio application with a public-facing gallery
and a private admin interface.

## Development

The application can be run locally without Docker for frontend
and backend development.

### Prerequisites

- [Node.js](https://nodejs.org/) (22+)
- npm
- [PostgreSQL](https://www.postgresql.org/)
- Git

### Environment configuration

From the project root, copy the sample environment file:

```bash
cp .env.sample .env
```

Update `.env` for your personal machine:

- Use `DB_HOST=localhost` and `DB_PORT=5432` for a locally running PostgreSQL instance.
- Set `UPLOAD_DIR` to a writable local directory. The sample value
  (`../uploads`) is intended for running the backend from its own
  directory.
- Configure the public backend (`BE_HOST`, `BE_PORT`) and admin
  backend (`ADMIN_BE_HOST`, `ADMIN_BE_PORT`) ports.
- Use non-production credentials for local development.

Make sure PostgreSQL is running and that the configured database, user,
and password exist. Database initialization scripts are in
`backend/db/init`.

### Install dependencies

Install dependencies for each application:

```bash
cd frontend && npm install
cd ../admin-frontend && npm install
cd ../backend && npm install
```

### Run the application

Start each application in its own terminal, from the project root:

```bash
cd backend && npm run dev
```

```bash
cd frontend && npm run dev
```

```bash
cd admin-frontend && npm run dev
```

Vite serves each frontend on its configured development port. If both
frontend apps use Vite's default port, the second server may automatically
select the next available port; check the terminal output for the actual
URL. The Vite development servers proxy API and upload requests to the
backend.

Typical local endpoints (confirm Vite ports in the terminal):

#### Service Address

- Public frontend: http://localhost:5173
- Admin frontend: http://localhost:5174 (if 5173 is already in use)
- Public backend API: http://localhost:3000/api
- Admin backend API: http://localhost:3001/admin/api
- PostgreSQL: localhost:5432

---

## Docker deployment

Docker Compose runs the production frontend, admin frontend, backend, and PostgreSQL services.

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) w/ Docker Compose plugin
- Git

### Configure the server

Clone the repository on the server and enter the project directory:

```bash
git clone <repository-url>
cd <repository-directory>
```

Create the production environment file:

```bash
cp .env.sample .env
```

Edit `.env` and set strong, unique values for the database password, admin username/password, and session secret (ex: `openssl rand -hex 32`). Do not commit `.env` or share it publicly.

> [!NOTE]
> For Docker, Compose configures the backend to use the `db` service for
> PostgreSQL and `/app/uploads` for uploaded media. The upload directory
> is persisted through the `./uploads:/app/uploads` bind mount. PostgreSQL
> is persisted in the `postgres_data` named volume.

#### Service Host binding Access

- Public frontend `0.0.0.0:8080` (or LAN and configured `FE_PORT`) reverse-proxy/tunnel
- Admin frontend `127.0.0.1:8081` (or Server itself and SSH configured tunnel only `ADMIN_FE_PORT`)
- Backend No host-published port Internal Docker network through Nginx proxies
- PostgreSQL No host-published port Internal Docker network only

> [!NOTE]
> Keep the admin frontend bound to `127.0.0.1`.
> Do not publish the admin backend or database ports to the LAN or internet.
> The frontend Nginx configurations proxy API and upload requests to the backend over the Docker network.

### Build and start

From the project directory:

```bash
docker compose up -d --build
docker compose ps
```

The public site should be available on the server at:

- `http://localhost:8080`
- `http://<server-lan-ip>:8080`

The admin interface is intentionally not available through the server's LAN IP. Use the SSH tunnel described below.

### Deploy updates

After pushing changes to the repository, connect to the server, enter the project directory, and pull the latest commit:

```bash
git pull
docker compose up -d --build
docker compose ps
```

If just one service is changed, use:

```bash
docker compose up -d --build <container-name>
```

Review logs if a service does not start:

```bash
docker compose logs --tail=100 <service-name>
```

### Common Docker Compose commands

```bash
docker compose up -d # Start existing services
docker compose up -d --build # Rebuild and recreate services
docker compose ps # View service status
docker compose logs -f # Follow all service logs
docker compose logs -f <service-name> # Follow logs for one service
docker compose down # Stop & remove containers + Compose network
```

> [!NOTE]
> `docker compose down` preserves the database volume and host `uploads/` directory.
> Avoid `docker compose down -v` unless you intentionally want to delete the PostgreSQL volume and its data.

### Persistent data and backups

- **PostgreSQL:** Stored in the `postgres_data` Docker volume.
- **Uploaded media:** Stored in the project's `uploads/` directory on
  the host and mounted into the backend container at `/app/uploads`.

Back up both the database and `uploads/`. Create a database dump from the project directory with:

```bash
docker compose exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > "backup-$(date +%F).sql"
```

Store backups somewhere separate from the server when possible.

## Connecting to the admin interface over SSH

The admin frontend is published only on the servers's loopback interface (`127.0.0.1:8081`). Other LAN devices can't connect to it directly. To use the admin interface from your personal machine, forward a local port over SSH.

### 1. Open the SSH tunnel

Run this on your personal machine, replacing the SSH username and hostname/IP with the account and host configured for your server:

```bash
ssh -N -L 127.0.0.1:8081:127.0.0.1:8081 <user>@<host>
```

### 2. Open the admin frontend

On your personal machine, visit http://localhost:8081

### 3. Close the tunnel

When finished, return to the terminal running SSH and press `Ctrl+C`.

### Troubleshooting

- **SSH connection fails:** Confirm that you can SSH into the server
  normally and that your SSH hostname/Cloudflare Access configuration
  is working.

- **Port 8081 is already in use on your personal machine:** Use a different local port, such as `18081`, while keeping the remote port at `8081`:

  ```bash
  ssh -N -L 127.0.0.1:18081:127.0.0.1:8081 <user>@<host>
  ```

  Then visit `http://localhost:18081`.

- **The tunnel connects but the page does not load:** On the server, check
  `docker compose ps` and
  `docker compose logs -f admin-frontend backend`. Confirm that the
  admin frontend is published as `127.0.0.1:8081->80/tcp`.

- **The admin API or login fails:** Check the admin Nginx proxy
  configuration and backend logs. The admin frontend should proxy
  `/admin/api/` to the backend's admin listener over the Docker
  network.

> [!NOTE]
> The browser-facing URL is HTTP on `localhost`, so configure the session cookie's `secure` option as `false` for this access pattern.
> SSH encrypts traffic between your personal machine and the server; it does not make the browser-facing URL HTTPS.
> Keep the admin interface private through the loopback-only binding and SSH access.

## Server firewall notes

If UFW is enabled and you want to access the public frontend directly from your LAN, allow the public frontend port from your LAN subnet. For example:

```bash
sudo ufw allow from 192.168.1.0/24 to any port 8080 proto tcp
```

> [!NOTE]
> Adjust the subnet and port for your network. The admin frontend does not need a LAN firewall rule because it is bound to `127.0.0.1`. Cloudflare Tunnel uses outbound connections, so it does not require opening an inbound web port on your router.
