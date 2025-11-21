#!/bin/bash

echo "===================================="
echo "Basira AI Service - Linux/Mac Setup"
echo "===================================="
echo

echo "Step 1: Creating virtual environment..."
python3 -m venv ai-service/venv
source ai-service/venv/bin/activate

echo
echo "Step 2: Upgrading pip..."
python -m pip install --upgrade pip

echo
echo "Step 3: Installing dependencies..."
pip install -r ai-service/requirements.txt

echo
echo "Step 4: Downloading Whisper model..."
python -c "import whisper; whisper.load_model('base')"

echo
echo "===================================="
echo "✅ Setup complete!"
echo "===================================="
echo
echo "To run the AI service:"
echo "  1. cd ai-service"
echo "  2. source venv/bin/activate"
echo "  3. python app.py"
echo
