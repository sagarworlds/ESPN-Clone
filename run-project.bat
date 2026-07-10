@echo off
title Cricinfo Portal - Startup Script
echo ===================================================
echo Starting ESPN Cricinfo Portal Clone (Antigravity)...
echo ===================================================
echo.

echo [1/2] Starting ASP.NET Core Web API...
start "Cricinfo API Server" cmd /k "cd backend\CricketPortal.API && dotnet run"

echo [2/2] Starting Angular Dev Server...
start "Cricinfo Angular Client" cmd /k "cd frontend && npm start"

echo.
echo ===================================================
echo Services launched successfully!
echo - API Endpoint: http://localhost:5280
echo - Angular App:   http://localhost:4200
echo ===================================================
echo.
pause
