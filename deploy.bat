@echo off
chcp 65001 >nul
echo 🚁 Drone Tracing System - Deployment Script
echo ==============================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

REM Check Node.js version
for /f "tokens=1,2 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
if %NODE_VERSION% lss 16 (
    echo ❌ Node.js version 16+ is required. Current version: 
    node --version
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Build the application
echo 🔨 Building the application...
call npm run build

if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo ✅ Build completed successfully!

REM Check if build directory exists
if not exist "build" (
    echo ❌ Build directory not found
    pause
    exit /b 1
)

echo 📁 Build files created in 'build' directory
echo 🚀 Ready for deployment!

REM Optional: Start the application
set /p START_SERVER="Do you want to start the development server? (y/n): "
if /i "%START_SERVER%"=="y" (
    echo 🌐 Starting development server...
    echo 📱 Open http://localhost:3000 in your browser
    echo ⚠️  Make sure the backend server is running on port 9013
    echo 🔄 Press Ctrl+C to stop the server
    call npm start
)

echo 🎉 Deployment script completed!
pause
