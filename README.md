# Patriotic NG

Monorepo for patrioticng.org.

| Folder    | What                                                   |
|-----------|--------------------------------------------------------|
| `Client/` | React + Vite site and admin dashboard (`/admin/impact-stories`) |
| `Server/` | Express + Prisma (PostgreSQL) API                      |
| `deploy/` | nginx site config and deploy script for the VPS        |

In production, nginx serves `Client/dist` and proxies `https://patrioticng.org/backend/*` to the API on `127.0.0.1:4100`. Because both share one origin, the client is built with `VITE_API_URL=/backend` (see `Client/.env.production`).

## Local development

```bash
# API (needs a local PostgreSQL)
cd Server
cp .env.example .env        # fill in values; set CORS_ORIGIN=http://localhost:8080 and PORT=3000
npm install
npx prisma migrate dev
npm run dev

# Client (another terminal)
cd Client
npm install                 # Client/.env: VITE_API_URL=http://localhost:3000
npm run dev                 # http://localhost:8080
```

Run the API tests with `npm test` in `Server/`.

## Deploying to the VPS

These steps add the site next to the existing e-commerce site without touching it. They assume Ubuntu with nginx. If the VPS runs Apache or a panel (cPanel, Plesk, CyberPanel), the same setup applies: serve `Client/dist` as the document root and reverse-proxy `/backend/` to `127.0.0.1:4100`.

### One-time setup

1. **Check that the port is free.** Make sure nothing else (the e-commerce app, for example) uses port 4100: `sudo ss -ltnp | grep 4100`. If something does, pick another port and change it in both `Server/.env` and the nginx config.
2. **Install the tools** if they aren't already there: Node.js 20 LTS, PM2 (`sudo npm i -g pm2`), PostgreSQL, and certbot.
3. **Create the database.** Use a dedicated user so this site can't touch the shop's data:
   ```bash
   sudo -u postgres psql -c "CREATE USER patrioticng WITH PASSWORD 'strong-password';"
   sudo -u postgres psql -c "CREATE DATABASE patrioticng OWNER patrioticng;"
   ```
   To keep existing stories and submissions, restore a dump of the current database before the first deploy. For example, run `pg_dump -Fc OLD_DATABASE_URL > patrioticng.dump` on the old host, then `pg_restore -d patrioticng --no-owner --role=patrioticng patrioticng.dump` on the VPS. Then run `npx prisma migrate deploy`, which applies only the migrations that are missing.
4. **Clone the repo and add the env files.**
   ```bash
   sudo mkdir -p /var/www && sudo chown $USER /var/www
   git clone https://github.com/Samucodes101/nigerian-hope-hub.git /var/www/patriotic-ng
   cd /var/www/patriotic-ng
   cp Server/.env.example Server/.env && nano Server/.env
   ```
   In `Server/.env`, set `DATABASE_URL`, a fresh `JWT_SECRET`, `ADMIN_PASSWORD_HASH` (from `node scripts/generate-hash.js 'password'`), the SMTP settings, `CORS_ORIGIN=https://patrioticng.org,https://www.patrioticng.org` and `PORT=4100`.

   For image uploads in the admin, create `Client/.env` with `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`. Don't set `VITE_API_URL` there, because `.env.production` already handles it.
5. **Run the first deploy:** `bash deploy/deploy.sh`. It installs dependencies, migrates the database, builds the client and starts the API under PM2.
6. **Start PM2 on boot:** run `pm2 startup` and the command it prints.
7. **Set up nginx and HTTPS.** Follow the commands at the top of `deploy/nginx/patrioticng.org.conf`, then point the domain's DNS A record at the VPS.

### Updates

```bash
bash /var/www/patriotic-ng/deploy/deploy.sh
```

Logs: `pm2 logs patrioticng-api`. Health check: `curl https://patrioticng.org/backend/health`.
