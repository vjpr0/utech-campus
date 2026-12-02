@echo off
chcp 65001 >nul
title Hai Phong Salekit & UTECH Campus - Launcher
color 0A

cd /d "%~dp0"

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] May cua ban chua cai dat Node.js hoac chua them vao PATH!
    pause
    exit /b 1
)

:: Auto-detect cloudflared.exe
set "CF_EXE="
for /f "delims=" %%i in ('where cloudflared 2^>nul') do (
    if not defined CF_EXE set "CF_EXE=%%i"
)
if not defined CF_EXE if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" set "CF_EXE=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if not defined CF_EXE if exist "C:\Program Files\cloudflared\cloudflared.exe" set "CF_EXE=C:\Program Files\cloudflared\cloudflared.exe"

if /i "%~1"=="--cf-worker" (
    timeout /t 3 /nobreak >nul
    goto :cf_loop
)

:: Auto-detect current LAN IPv4
set "LAN_IP=localhost"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" ^| findstr /v "172."') do (
    for /f "tokens=1" %%b in ("%%a") do set "LAN_IP=%%b"
)

echo ====================================================================
echo    HAI PHONG GROUP SALEKIT & UTECH CAMPUS - MENU KHOI DONG
echo ====================================================================
echo.
echo   [1] Chay Dev Server + Cloudflare Tunnel  (Mac dinh sau 5 giay)
echo   [2] Chi chay Dev Server Local            (Khong bat Cloudflare)
echo   [3] Chi bat Cloudflare Tunnel            (Tro ve localhost:5173)
echo.
if not defined CF_EXE echo   [LUU Y] Chua tim thay cloudflared.exe tren may.
echo.
choice /c 123 /n /t 5 /d 1 /m "Chon che do (1/2/3): "
set "MODE=%errorlevel%"
echo.

if "%MODE%"=="3" goto :run_cf_only

echo [OK] Dang khoi dong Backend :5000 va Frontend :5173...
echo.
echo   - Sach lat 3D CTECH:  http://localhost:5173/salekit/flipbook
echo   - Salekit Dual-Mode:  http://localhost:5173/salekit
echo   - Trang chu UTECH:    http://localhost:5173/
echo   - Truy cap mang LAN:  http://%LAN_IP%:5173/salekit/flipbook
echo.

if "%MODE%"=="1" (
    if defined CF_EXE (
        echo [OK] Dang mo cua so Cloudflare Tunnel rieng sau 3 giay...
        start "CTECH Salekit - Cloudflare Tunnel" cmd /c ""%~f0" --cf-worker"
    ) else (
        echo [CANH BAO] Khong tim thay cloudflared.exe, chi chay Dev Server local!
    )
)

echo Nhan Ctrl + C de dung Dev Server bat ky luc nao.
echo ====================================================================
echo.

start "" /b cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:5173/salekit/flipbook"
call npm run dev
if %errorlevel% neq 0 pause
exit /b 0

:run_cf_only
if /i "%~1"=="--cf-worker" goto :cf_loop
if not defined CF_EXE (
    echo [ERROR] Khong tim thay cloudflared.exe! Vui long cai dat Cloudflare Tunnel truoc.
    pause
    exit /b 1
)
:cf_loop
title CTECH Salekit - Cloudflare Tunnel (:5173)
color 0B
echo ====================================================================
echo   CLOUDFLARE QUICK TUNNEL -> http://localhost:5173
echo ====================================================================
echo   * Khi thay link https://....trycloudflare.com xuat hien ben duoi:
echo     Hay copy link do va them  /salekit/flipbook  vao cuoi de gui!
echo   * Nhan Ctrl + C de tat Cloudflare Tunnel bat ky luc nao.
echo ====================================================================
echo.
"%CF_EXE%" tunnel --url http://localhost:5173 --protocol http2
echo.
echo [CANH BAO] Cloudflare Tunnel vua ngat ket noi hoac gap loi HTTP 429.
echo Dang thu ket noi lai sau 10 giay... (Nhan Ctrl + C de huy)
timeout /t 10 /nobreak >nul
goto :cf_loop
