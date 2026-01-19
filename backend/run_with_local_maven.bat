@echo off
setlocal
echo ==========================================
echo Starting Diary Backend (Local Maven)
echo ==========================================

:: 1. Define paths
set "BACKEND_DIR=%~dp0"
set "MAVEN_HOME=%BACKEND_DIR%maven_tool\apache-maven-3.9.6"
set "PATH=%MAVEN_HOME%\bin;%PATH%"

:: 2. Verify Maven Exists
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo [ERROR] Maven binary not found at: %MAVEN_HOME%\bin\mvn.cmd
    echo Please ensure the maven_tool directory was extracted correctly.
    goto :error
)

echo [OK] Found Maven at: %MAVEN_HOME%

:: 3. Run Version Check
call mvn -version
if %errorlevel% neq 0 (
    echo [ERROR] Failed to run 'mvn -version'.
    goto :error
)

:: 4. Run Spring Boot
echo.
echo [INFO] Moving to backend directory: %BACKEND_DIR%
cd /d "%BACKEND_DIR%"
echo [INFO] Executing: mvn spring-boot:run
echo.
call mvn spring-boot:run

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Application crashed or failed to start.
    echo See the error output above.
    goto :error
)

echo.
echo [SUCCESS] Application stopped gracefully.
goto :end

:error
echo.
echo ==========================================
echo             A FATAL ERROR OCCURRED
echo ==========================================
echo The script will now pause so you can read the error.

:end
pause
endlocal
