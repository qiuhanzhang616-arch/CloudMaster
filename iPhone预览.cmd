@echo off
cd /d "%~dp0"
node phone.cjs
if errorlevel 1 pause
