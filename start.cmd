@echo off
setlocal
cd /d "%~dp0" || exit /b 1
rem Always use local SQLite, even when a deployment URL exists in .env.
set "FLASK_ENV=development"
set "FLASK_DEBUG=0"
set "DATABASE_URL=sqlite:///swift.db"
if not exist ".venv\Scripts\flask.exe" call install.cmd || exit /b 1
if not exist "react-app\node_modules\.bin\vite.cmd" call install.cmd || exit /b 1
call npm.cmd --prefix react-app run build || exit /b 1
.venv\Scripts\python.exe -m flask db upgrade || exit /b 1
.venv\Scripts\python.exe -m flask seed all || exit /b 1
echo Open http://127.0.0.1:5000/ in your browser. Press Ctrl+C here to stop Swift.
.venv\Scripts\python.exe -m flask run --host 127.0.0.1 --port 5000 --no-reload
