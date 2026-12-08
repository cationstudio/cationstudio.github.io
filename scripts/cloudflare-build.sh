#!/usr/bin/env bash
# Build script for Cloudflare Pages.
#
# Cloudflare Pages settings:
#   Build command:          bash scripts/cloudflare-build.sh
#   Build output directory: public
#
# Production branch (main)  -> cation.studio
# Every other branch        -> preview (<branch>.cation-studio.pages.dev, test also test.cation.studio), never indexed
set -euo pipefail

PRODUCTION_BRANCH="${PRODUCTION_BRANCH:-main}"
BRANCH="${CF_PAGES_BRANCH:-local}"

echo "Building branch '${BRANCH}' (production branch: '${PRODUCTION_BRANCH}')"

# Paddle account for the order pages (data/paddle.toml): the live one only for production
if [ "${BRANCH}" = "${PRODUCTION_BRANCH}" ]; then
  export HUGO_PARAMS_PADDLEENV=production
else
  export HUGO_PARAMS_PADDLEENV=sandbox
fi

npm run project-setup
npm install
npm run build

if [ "${BRANCH}" != "${PRODUCTION_BRANCH}" ]; then
  echo "Non-production build: blocking search engines"

  # HTTP header for every file (HTML, images, PDFs, ...)
  cat > public/_headers <<'EOF'
/*
  X-Robots-Tag: noindex, nofollow
EOF

  # robots.txt as a second safeguard
  cat > public/robots.txt <<'EOF'
User-agent: *
Disallow: /
EOF
fi
