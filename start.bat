@echo off
REM ProjectHub - Quick Start Script for Windows
REM This script sets up and starts both frontend and backend

setlocal enabledelayedexpansion

echo.
echo ========================================
echo  ProjectHub - Quick Start Setup
echo ========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo     Version: %NODE_VERSION%
echo.

REM Setup Backend
echo [INFO] Setting up Backend...
cd backend

if not exist ".env" (
    echo Creating .env file from example...
    copy .env.example .env
    echo [WARNING] Please update backend\.env with your MongoDB URI
)

echo Installing backend dependencies...
call npm install

echo.
echo [INFO] Setting up Frontend...
cd ..\frontend

if not exist ".env" (
    echo Creating .env file...
    (
        echo VITE_API_URL=http://localhost:5000
    ) > .env
)

echo Installing frontend dependencies...
call npm install

echo.
echo [OK] Setup complete!
echo.
echo ========================================
echo  Next steps:
echo ========================================
echo.
echo 1. Update backend\.env with your MongoDB connection string:
echo    - For local MongoDB: mongodb://localhost:27017/projecthub
echo    - For MongoDB Atlas: mongodb+srv://user:password@cluster...
echo.
echo 2. Start the backend (in one terminal):
echo    cd backend ^&^& npm run dev
echo.
echo 3. Start the frontend (in another terminal):
echo    cd frontend ^&^& npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
echo 5. Login with:
echo    Email: demo@example.com
echo    Password: password123
echo.
echo Or register a new account to get started!
echo.
pause
