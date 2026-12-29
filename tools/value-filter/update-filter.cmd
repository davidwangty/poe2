@echo off
rem Daily update of the value filter. "update-filter.cmd /auto" = no pause (for the task scheduler).
chcp 65001 >nul
cd /d "%~dp0..\.."
if /i "%~1"=="/auto" (node tools\value-filter\update.mjs) else (node tools\value-filter\update.mjs %*)
set RESULT=%ERRORLEVEL%
if /i not "%~1"=="/auto" pause
exit /b %RESULT%
