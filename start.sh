#!/bin/bash

# ProjectHub - Quick Start Script
# This script sets up and starts both frontend and backend

echo "🚀 ProjectHub - Quick Start Setup"
echo "=================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Node.js
if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js is installed${NC}"
NODE_VERSION=$(node -v)
echo "  Version: $NODE_VERSION"
echo ""

# Check MongoDB
echo "Checking MongoDB..."
if ! command_exists mongod; then
    echo -e "${YELLOW}⚠ MongoDB CLI not found${NC}"
    echo "Make sure MongoDB is running locally or Atlas is configured"
else
    echo -e "${GREEN}✓ MongoDB is available${NC}"
fi
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env file from example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠ Please update backend/.env with your MongoDB URI${NC}"
fi

echo "Installing backend dependencies..."
npm install

echo ""
echo "📦 Setting up Frontend..."
cd ../frontend

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    echo "VITE_API_URL=http://localhost:5000" > .env
fi

echo "Installing frontend dependencies..."
npm install

echo ""
echo -e "${GREEN}✓ Setup complete!${NC}"
echo ""
echo "🎯 Next steps:"
echo ""
echo "1. Update backend/.env with your MongoDB connection string:"
echo "   - For local MongoDB: mongodb://localhost:27017/projecthub"
echo "   - For MongoDB Atlas: mongodb+srv://user:password@cluster..."
echo ""
echo "2. Start the backend (in one terminal):"
echo "   cd backend && npm run dev"
echo ""
echo "3. Start the frontend (in another terminal):"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo "5. Login with:"
echo "   Email: demo@example.com"
echo "   Password: password123"
echo ""
echo "Or register a new account to get started!"
echo ""
