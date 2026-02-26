#!/bin/bash
# Humanoid Index — Deploy to Cloudflare Pages
# Usage: ./deploy.sh
# Requires: CLOUDFLARE_API_TOKEN environment variable
#   Create one at https://dash.cloudflare.com/profile/api-tokens
#   Permissions needed: Cloudflare Pages (Edit)

set -e

echo "Building..."
npm run build

echo "Deploying to Cloudflare Pages..."
npx wrangler pages deploy out --project-name humanoid-index --branch main

echo "Done! Site deployed to humanoidindex.org"
