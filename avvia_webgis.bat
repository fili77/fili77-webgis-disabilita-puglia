@echo off
chcp 65001 >nul
title WebGIS Disabilita Puglia - Server Locale

echo ============================================
echo   WebGIS Monitoraggio Disabilita Puglia
echo   Tesi Dottorato - Dott.ssa Francesca Panico
echo ============================================
echo.

REM Vai alla directory dello script
cd /d "%~dp0"

REM Usa Python portable incluso nella distribuzione
set PYTHON_PATH=%~dp0python_portable\python.exe

if exist "%PYTHON_PATH%" (
    echo [OK] Python portable trovato
) else (
    echo [ERRORE] Python portable non trovato in python_portable\
    echo Verificare che la cartella python_portable sia presente.
    pause
    exit /b 1
)

echo.
echo Avvio del server web locale sulla porta 8080...
echo.
echo ------------------------------------------------
echo   La piattaforma sara disponibile all'indirizzo:
echo   http://localhost:8080
echo ------------------------------------------------
echo.
echo Per chiudere il server, chiudi questa finestra
echo o premi CTRL+C
echo.

REM Apri Chrome dopo 2 secondi
start "" cmd /c "timeout /t 2 /nobreak >nul && start chrome http://localhost:8080"

REM Avvia il server Python portable
"%PYTHON_PATH%" -m http.server 8080

pause
