#!/bin/bash

echo "================================"
echo "Project Management Tool - System Check"
echo "================================"
echo ""

# Check Node.js
echo "[1/5] Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js NOT found. Please install from https://nodejs.org/"
    exit 1
fi

# Check npm
echo "[2/5] Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: v$NPM_VERSION"
else
    echo "❌ npm NOT found. Please install Node.js which includes npm"
    exit 1
fi

# Check MongoDB
echo "[3/5] Checking MongoDB..."
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB installed"
else
    echo "⚠️  MongoDB NOT found. Please install from https://www.mongodb.com/try/download/community"
    echo "   (You can continue, but MongoDB must be running on localhost:27017)"
fi

# Check MongoDB service
echo "[4/5] Checking if MongoDB is running..."
if mongosh --eval "db.adminCommand('ping')" &> /dev/null 2>&1; then
    echo "✅ MongoDB is running"
else
    echo "⚠️  MongoDB is NOT currently running"
    echo "   Start with: mongod"
fi

# Check ports
echo "[5/5] Checking ports..."
if ! lsof -Pi :5000 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "✅ Port 5000 is available (Backend)"
else
    echo "⚠️  Port 5000 is already in use"
fi

if ! lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "✅ Port 5173 is available (Frontend)"
else
    echo "⚠️  Port 5173 is already in use"
fi

if ! lsof -Pi :27017 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Port 27017 (MongoDB) is not in use - MongoDB may not be running"
else
    echo "✅ Port 27017 is in use (MongoDB running)"
fi

echo ""
echo "================================"
echo "System Check Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Make sure MongoDB is running (mongod)"
echo "2. Run: cd backend && npm install && npm run dev"
echo "3. In new terminal: cd frontend && npm install && npm run dev"
echo "4. Open: http://localhost:5173"
echo ""
