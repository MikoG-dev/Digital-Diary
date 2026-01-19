@echo off
echo ==========================================
echo Environment Check
echo ==========================================
echo.
echo [1] Checking Java...
java -version
if %errorlevel% neq 0 (
    echo [ERROR] Java is NOT found. Please install JDK 17+.
) else (
    echo [OK] Java is found.
)

echo.
echo [2] Checking Maven...
call mvn -version
if %errorlevel% neq 0 (
    echo [ERROR] Maven (mvn) is NOT found in PATH.
    echo Please install Maven or add it to your system PATH.
) else (
    echo [OK] Maven is found.
)

echo.
pause
