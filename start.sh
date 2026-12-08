#!/bin/bash
echo "======================================================================"
echo "   AI SMART LOGISTICS FOR THE NORTHEAST REGION (NER) - SIH26002"
echo "   Tagline: Smarter Routes. Safer Deliveries. Better Logistics."
echo "======================================================================"

(cd backend && uvicorn app.main:app --reload --port 8000) &
BACKEND_PID=$!

(cd frontend && npm run dev) &
FRONTEND_PID=$!

echo "System running! Backend: http://localhost:8000 | Frontend: http://localhost:5173"
wait $BACKEND_PID $FRONTEND_PID
