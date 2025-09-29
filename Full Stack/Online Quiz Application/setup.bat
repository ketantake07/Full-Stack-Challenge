@echo off
echo Setting up Online Quiz Application...

echo Installing backend dependencies...
cd backend
call npm install
cd ..

echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo Setup complete!
echo.
echo To start the application:
echo 1. Run "npm start" in the backend folder
echo 2. Run "npm start" in the frontend folder
echo 3. Open http://localhost:3000 in your browser
pause