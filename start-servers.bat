@echo off
echo ======================================================
echo    Starting HackSphere 2.0 Development Environment
echo ======================================================
echo.
echo Starting Flask backend server at http://localhost:5000...
start cmd /k "cd /d D:\uni\hacksphere2.0\frontend\final-ui && python app.py"
echo.
echo Starting Next.js frontend at http://localhost:3000...
start cmd /k "cd /d D:\uni\hacksphere2.0\frontend\final-ui && npm run dev"
echo.
echo ======================================================
echo Both servers are starting. Please wait...
echo.
echo Flask API endpoints:
echo  - http://localhost:5000/api/convert (POST)
echo  - http://localhost:5000/api/convertFromUrl (POST)
echo  - http://localhost:5000/api/models/[filename] (GET)
echo  - http://localhost:5000/api/health (GET)
echo.
echo Next.js pages:
echo  - http://localhost:3000/dashboard
echo ======================================================
