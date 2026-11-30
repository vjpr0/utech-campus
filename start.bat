@echo off
chcp 65001 >nul
title Hai Phong Salekit & UTECH Campus - Dev Server
color 0A

echo ====================================================================
echo    HAI PHONG GROUP SALEKIT & UTECH CAMPUS - KHOI DONG SERVER
echo ====================================================================
echo.

cd /d "%~dp0"

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] May cua ban chua cai dat Node.js hoac chua them vao PATH!
    pause
    exit /b 1
)

:: Auto-detect current LAN IPv4
set "LAN_IP=localhost"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" ^| findstr /v "172."') do (
    for /f "tokens=1" %%b in ("%%a") do set "LAN_IP=%%b"
)

echo [OK] Dang khoi dong Backend (:5000) va Frontend (:5173)...
echo.
echo   - Salekit Dual-Mode:  http://localhost:5173/salekit
echo   - Sach lat 3D:        http://localhost:5173/salekit/flipbook
echo   - Trang chu UTECH:    http://localhost:5173/
echo   - Quan tri CRM:       http://localhost:5173/admin
echo   - Truy cap mang LAN:  http://%LAN_IP%:5173/salekit
echo.
echo Nhan Ctrl + C de dung server bat ky luc nao.
echo ====================================================================
echo.

start "" /b cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:5173/salekit"

call npm run dev
if %errorlevel% neq 0 pause
