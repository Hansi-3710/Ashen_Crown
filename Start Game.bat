@echo off
cd /d "%~dp0"
node serve.js
if errorlevel 1 pause
