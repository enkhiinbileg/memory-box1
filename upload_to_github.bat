@echo off
echo ==========================================
echo       MEMORY BOX GITHUB UPLOADER
echo ==========================================

:: Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git program is NOT installed on this computer.
    echo.
    echo Please install it first:
    echo 1. Go to https://git-scm.com/download/win
    echo 2. Download and Install
    echo 3. Run this script again.
    echo.
    pause
    exit /b
)

echo [1/6] Initializing Git...
git init

echo [2/6] Adding all files...
git add .

echo [3/6] Committing details...
git commit -m "Final Vercel Deployment Ready"

echo [4/6] Setting main branch...
git branch -M main

echo [5/6] Connecting to https://github.com/enkhiinbileg/memory-box.git...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/enkhiinbileg/memory-box.git

echo [6/6] Uploading to GitHub...
echo.
echo NOTE: If a login window pops up, please sign in!
echo.
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo [SUCCESS] Amjilttai huullaa! Odoo Vercel ruu orj bolno.
) else (
    echo [ERROR] Aldaa garlaa. Ta internetee shalgana uu esvel repo link buruu bn.
)
pause
