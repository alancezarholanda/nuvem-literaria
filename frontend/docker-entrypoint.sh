#!/bin/sh
set -e

API_URL="${VITE_API_URL:-}"
cat <<EOF > /usr/share/nginx/html/env-config.js
window.__ENV__ = {
  VITE_API_URL: "${API_URL}"
};
EOF

exec nginx -g "daemon off;"
