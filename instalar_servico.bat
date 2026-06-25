@echo off
setlocal

set "SERVICENAME=Senior-Integrador-Lobtec-ADP"
for %%I in ("%~dp0.") do set "PROJECT_DIR=%%~fI"
set "NSSM_PATH=%PROJECT_DIR%\win32\nssm.exe"
set "NODE_PATH="
set "APP_ENTRY=src\server.js"

for /f "delims=" %%I in ('where node 2^>nul') do (
    set "NODE_PATH=%%I"
    goto :node_found
)

set "NODE_PATH=C:\Program Files\nodejs\node.exe"

:node_found

echo Configurando servico %SERVICENAME%...
echo Project dir: %PROJECT_DIR%
echo Node path: %NODE_PATH%

if not exist "%NSSM_PATH%" (
    echo Erro: nssm.exe nao encontrado em "%NSSM_PATH%".
    exit /b 1
)

if not exist "%NODE_PATH%" (
    echo Erro: node.exe nao encontrado em "%NODE_PATH%".
    exit /b 1
)

if not exist "%PROJECT_DIR%\%APP_ENTRY%" (
    echo Erro: arquivo de entrada nao encontrado em "%PROJECT_DIR%\%APP_ENTRY%".
    exit /b 1
)

sc query "%SERVICENAME%" >nul 2>&1
if %errorlevel% equ 1060 (
    echo Servico nao existe. Instalando...
    "%NSSM_PATH%" install "%SERVICENAME%" "%NODE_PATH%"
    if errorlevel 1 (
        echo Erro ao instalar o servico.
        exit /b 1
    )
) else if %errorlevel% neq 0 (
    echo Erro ao consultar o servico %SERVICENAME%.
    exit /b 1
) else (
    echo Servico ja existe. Atualizando configuracao...
    "%NSSM_PATH%" stop "%SERVICENAME%" >nul 2>&1
)

"%NSSM_PATH%" set "%SERVICENAME%" Application "%NODE_PATH%"
"%NSSM_PATH%" set "%SERVICENAME%" AppParameters "%APP_ENTRY%"
"%NSSM_PATH%" set "%SERVICENAME%" AppDirectory "%PROJECT_DIR%"
"%NSSM_PATH%" set "%SERVICENAME%" AppStdout "%PROJECT_DIR%\stdout.log"
"%NSSM_PATH%" set "%SERVICENAME%" AppStderr "%PROJECT_DIR%\stderr.log"
"%NSSM_PATH%" set "%SERVICENAME%" AppRestartDelay 5000
"%NSSM_PATH%" set "%SERVICENAME%" Start SERVICE_AUTO_START

echo Reiniciando servico...
"%NSSM_PATH%" start "%SERVICENAME%"
if errorlevel 1 (
    echo Erro ao iniciar o servico.
    exit /b 1
)

echo Servico configurado para rodar node %APP_ENTRY%
pause
