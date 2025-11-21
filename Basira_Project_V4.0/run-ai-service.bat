@echo off
echo Starting Basira AI Service...
cd ai-service
call venv\Scripts\activate
set GOOGLE_APPLICATION_CREDENTIALS=..\database\serviceAccountKey.json
python app.py
pause
