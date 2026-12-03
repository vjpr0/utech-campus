@echo off
title CTECH Load Test - Mock Control Panel
cd /d "%~dp0.."
echo Starting CTECH Load Test Web UI on http://localhost:4100 ...
node "%~dp0uiServer.mjs" --open
pause
