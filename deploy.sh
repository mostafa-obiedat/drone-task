#!/bin/bash

# Drone Tracing System Deployment Script
# This script helps build and deploy the application

echo "🚁 Drone Tracing System - Deployment Script"
echo "=============================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Build the application
echo "🔨 Building the application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully!"

# Check if build directory exists
if [ ! -d "build" ]; then
    echo "❌ Build directory not found"
    exit 1
fi

echo "📁 Build files created in 'build' directory"
echo "🚀 Ready for deployment!"

# Optional: Start the application
read -p "Do you want to start the development server? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌐 Starting development server..."
    echo "📱 Open http://localhost:3000 in your browser"
    echo "⚠️  Make sure the backend server is running on port 9013"
    echo "🔄 Press Ctrl+C to stop the server"
    npm start
fi

echo "🎉 Deployment script completed!"
