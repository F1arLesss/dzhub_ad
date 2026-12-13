@echo off
setlocal EnableExtensions
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo   Git Push - dzhub_ad
echo ============================================
echo.

git status --short
echo.

set "HAS_CHANGES="
for /f "delims=" %%i in ('git status --porcelain') do set "HAS_CHANGES=1"

if not defined HAS_CHANGES (
    echo Нет новых изменений для коммита. Проверяю неотправленные коммиты...
    git push -u origin main
    echo.
    pause
    exit /b %errorlevel%
)

set "msg=%~1"
if not "%~2"=="" set "msg=%*"
if "%msg%"=="" (
    set /p "msg=Введите комментарий к коммиту (Enter = Update project): "
)
if "%msg%"=="" set "msg=Update project"
set "msg=%msg:"='%"

echo.
echo [1/3] Добавление файлов (git add -A)...
git add -A
if errorlevel 1 goto :err

echo [2/3] Создание коммита: "%msg%"
git commit -m "%msg%"
if errorlevel 1 goto :err

echo [3/3] Отправка в GitHub (git push)...
git push -u origin main
if errorlevel 1 goto :err

echo.
echo Готово! Изменения успешно отправлены в репозиторий.
pause
exit /b 0

:err
echo.
echo Ошибка при выполнении Git-команды.
pause
exit /b 1
