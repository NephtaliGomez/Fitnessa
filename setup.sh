#!/bin/bash
set -e

echo ""
echo "  ███████╗██╗████████╗███╗   ██╗███████╗███████╗███████╗ █████╗ "
echo "  ██╔════╝██║╚══██╔══╝████╗  ██║██╔════╝██╔════╝██╔════╝██╔══██╗"
echo "  █████╗  ██║   ██║   ██╔██╗ ██║█████╗  ███████╗███████╗███████║"
echo "  ██╔══╝  ██║   ██║   ██║╚██╗██║██╔══╝  ╚════██║╚════██║██╔══██║"
echo "  ██║     ██║   ██║   ██║ ╚████║███████╗███████║███████║██║  ██║"
echo "  ╚═╝     ╚═╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚══════╝╚══════╝╚═╝  ╚═╝"
echo ""
echo "  Daily Workout Tracker — Setup"
echo "  ================================"
echo ""

# Install root dependencies (concurrently)
echo "📦 Installing root dependencies..."
npm install --no-workspaces 2>/dev/null || npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
echo ""

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate
echo ""

# Run migrations
echo "🗄️  Running database migrations..."
npx prisma migrate deploy
echo ""

# Seed the database
echo "🌱 Seeding workout data..."
node prisma/seed.js
echo ""

cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "  To start the app, run:"
echo "  npm run dev"
echo ""
echo "  Then open:"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3001"
echo ""
