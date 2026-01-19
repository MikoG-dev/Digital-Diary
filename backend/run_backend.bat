@echo off
echo ==========================================
echo Starting Diary Backend Service
echo ==========================================
echo Ensure PostgreSQL is running on localhost:5432 (db: diary_db, user: postgres, pass: postgres)
echo.

cd %~dp0
call mvn spring-boot:run

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Maven failed to run. Please ensure Maven is installed and added to your PATH.
    echo You can check if Maven is installed by running 'check_env.bat'.
)
pause
