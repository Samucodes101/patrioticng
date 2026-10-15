#!/usr/bin/env bash
# Pull the latest code, migrate the database, rebuild the client and reload the API.
# Run on the VPS from anywhere: bash /var/www/patriotic-ng/deploy/deploy.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

git pull --ff-only

echo "==> Server: install + migrate"
cd "$ROOT/Server"
npm ci --omit=dev
npx prisma migrate deploy

echo "==> Client: install + build"
cd "$ROOT/Client"
npm ci
npm run build

echo "==> Reload API"
cd "$ROOT"
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

sleep 2
curl -fsS "http://127.0.0.1:$(grep -E '^PORT=' Server/.env | cut -d= -f2 || echo 4100)/health" && echo
echo "Deploy complete."
