@echo off
echo ======================================================================
echo    AI SMART LOGISTICS FOR THE NORTHEAST REGION (NER) - SIH26002
echo    Tagline: Smarter Routes. Safer Deliveries. Better Logistics.
echo ======================================================================
echo.
echo Starting FastAPI AI Backend on http://localhost:8000 ...
start "Backend - FastAPI" cmd /k "cd backend && python -m uvicorn app.main:app --reload --port 8000"

echo.
echo Starting React Vite Frontend on http://localhost:5173 ...
start "Frontend - Vite React" cmd /k "cd frontend && npm run dev"

echo.
echo System launched! Open http://localhost:5173 in your web browser.
pause
