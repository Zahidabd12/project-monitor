#!/bin/bash

# Deploy script
echo "🚀 Deploying Project Monitor..."

# Pull latest code
git pull origin main

# Backend
cd backend
npm install
pm2 restart ecosystem.config.js

# Frontend
cd ../frontend
npm install
npm run build

# Copy to nginx directory
sudo cp -r dist/* /var/www/project-monitor/frontend/

# Restart nginx
sudo systemctl restart nginx

echo "✅ Deployment complete!"