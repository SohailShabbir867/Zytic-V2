#!/usr/bin/env bash
set -euo pipefail

# One-command full-stack deploy for Zytic V2 (Frontend + Contact API Backend)
# Usage: bash deploy.sh [ssh-host]
SSH_HOST="${1:-roombridge.site}"
DOMAIN="zytic.devsohail.tech"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "==> [1/5] Building frontend for https://${DOMAIN} ..."
VITE_BASE="root" VITE_SITE_URL="https://${DOMAIN}" npm run build
if grep -q "Program Files" dist/index.html; then
  echo "ERROR: Unexpected path in dist/index.html" >&2
  exit 1
fi

echo "==> [2/5] Packaging frontend and backend bundles ..."
tar -czf "${TMP_DIR}/frontend.tar.gz" -C dist .
tar -czf "${TMP_DIR}/backend.tar.gz" \
  --exclude='node_modules' \
  --exclude='.env' \
  --exclude='data' \
  -C server .

echo "==> [3/5] Uploading bundles to ${SSH_HOST} ..."
scp -o BatchMode=yes -o ConnectTimeout=30 \
  "${TMP_DIR}/frontend.tar.gz" \
  "${TMP_DIR}/backend.tar.gz" \
  "${SSH_HOST}:/tmp/"

echo "==> [4/5] Deploying frontend, backend (PM2), and Nginx config ..."
ssh -o BatchMode=yes -o ConnectTimeout=30 "${SSH_HOST}" bash -s <<'REMOTE'
set -euo pipefail

# 1. Update static frontend
sudo mkdir -p /var/www/zytic-v2
sudo rm -rf /var/www/zytic-v2/*
sudo tar -xzf /tmp/frontend.tar.gz -C /var/www/zytic-v2
sudo chown -R www-data:www-data /var/www/zytic-v2
rm -f /tmp/frontend.tar.gz

# 2. Update Node contact backend (preserving .env and data/inquiries.jsonl)
sudo mkdir -p /var/www/zytic-api/data
sudo chown -R ubuntu:ubuntu /var/www/zytic-api
tar -xzf /tmp/backend.tar.gz -C /var/www/zytic-api
rm -f /tmp/backend.tar.gz

cd /var/www/zytic-api
npm install --omit=dev --no-audit --no-fund

if pm2 describe zytic-api >/dev/null 2>&1; then
  pm2 reload zytic-api --update-env
else
  pm2 start index.mjs --name zytic-api --cwd /var/www/zytic-api
fi
pm2 save >/dev/null

# 3. Ensure Nginx vhost proxies /api/ -> 127.0.0.1:8787 and serves clean URLs
sudo tee /etc/nginx/sites-available/zytic.devsohail.tech.conf >/dev/null <<'NGINX'
server {
    listen 127.0.0.1:8085;
    server_name zytic.devsohail.tech;

    root /var/www/zytic-v2;
    index index.html;

    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/xml application/json application/javascript image/svg+xml;

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location = /solutions { return 301 /services#agency-fit; }
    location = /solutions/ { return 301 /services#agency-fit; }

    location /api/ {
        proxy_pass http://127.0.0.1:8787;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 15s;
        proxy_read_timeout 20s;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    location /images/ {
        expires 30d;
        add_header Cache-Control "public";
        try_files $uri =404;
    }

    location = /tour.html {
        try_files /tour.html =404;
    }

    location / {
        try_files $uri $uri.html $uri/ /404.html;
    }

    error_page 404 /404.html;
}
NGINX

sudo ln -sf /etc/nginx/sites-available/zytic.devsohail.tech.conf /etc/nginx/sites-enabled/zytic.devsohail.tech.conf
sudo nginx -t
sudo systemctl reload nginx
REMOTE

echo "==> [5/5] Verifying live deployment ..."
curl -fsS -I "https://${DOMAIN}/" | head -n 3
echo ""
curl -fsS "https://${DOMAIN}/api/health"
echo ""
echo "Deploy complete: https://${DOMAIN}"
