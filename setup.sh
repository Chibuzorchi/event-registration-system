#!/bin/bash

echo "🚀 Setting up Event Registration System..."
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Install all dependencies
echo ""
echo "📦 Installing dependencies..."

echo "Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi
cd ..

echo "Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo "Installing test dependencies..."
cd tests
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install test dependencies"
    exit 1
fi
cd ..

echo "Installing root dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install root dependencies"
    exit 1
fi

# Initialize database
echo ""
echo "🗄️  Initializing database..."
cd db
node init.js
if [ $? -ne 0 ]; then
    echo "❌ Failed to initialize database"
    exit 1
fi
cd ..

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "🎯 To start the system:"
echo "1. Backend:  cd backend && npm start"
echo "2. Frontend: cd frontend && npm start"
echo "3. Tests:    cd tests && npm test"
echo ""
echo "🌐 URLs:"
echo "- Frontend: http://localhost:3000"
echo "- Backend:  http://localhost:3001/api"
echo "- Health:   http://localhost:3001/api/health"
echo ""
echo "📚 For more information, see README.md"
