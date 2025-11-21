# 🕌 Basira AI Service - Local Setup Guide

## 📋 Overview

This is the AI-powered speech processing service for Basira. It uses OpenAI Whisper to transcribe Quran recitations and compare them with expected text.

## 🚀 Quick Start (Windows)

### Option 1: Automated Setup (Recommended)

1. **Double-click**: `setup-ai-service.bat`
2. **Wait**: 5-10 minutes for installation
3. **Run**: `run-ai-service.bat`
4. **Open**: http://localhost:8080/health

### Option 2: Manual Setup

```batch
:: Create virtual environment
python -m venv ai-service\venv

:: Activate it
ai-service\venv\Scripts\activate

:: Install dependencies
pip install -r ai-service\requirements.txt

:: Run the service
cd ai-service
set GOOGLE_APPLICATION_CREDENTIALS=..\database\serviceAccountKey.json
python app.py
```

## 🐧 Linux/Mac Setup

```bash
# Make scripts executable
chmod +x setup-ai-service.sh
chmod +x run-ai-service.sh

# Run setup
./setup-ai-service.sh

# Run service
./run-ai-service.sh
```

## 📦 What Gets Installed

| Package | Size | Purpose |
|---------|------|---------|
| openai-whisper | ~150MB | Speech-to-text AI |
| torch | ~1GB | AI framework |
| flask | ~5MB | Web server |
| google-cloud | ~20MB | Firebase integration |

**Total**: ~1.2GB

## 🔧 System Requirements

- **Python**: 3.9, 3.10, or 3.11
- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 3GB free space
- **OS**: Windows 10/11, macOS, or Linux

## 📁 File Structure

```
ai-service/
├── app.py                    # Main Flask application
├── requirements.txt          # Python dependencies
├── Dockerfile               # Container configuration
├── deploy.sh                # Cloud Run deployment
│
├── services/                # Core AI services
│   ├── speech_processor.py  # Whisper AI integration
│   ├── quran_api.py         # Quran text fetching
│   └── comparator.py        # Text comparison
│
└── utils/                   # Helper utilities
    └── helpers.py           # File operations
```

## 🧪 Testing

```bash
# Test health endpoint
curl http://localhost:8080/health

# Expected response
{
  "status": "healthy",
  "service": "Basira AI Service",
  "components": {
    "whisper": "ready",
    "firestore": "connected",
    "storage": "connected"
  }
}
```

## 🐛 Troubleshooting

### "Python not found"
- Install Python from: https://www.python.org/downloads/
- Check "Add Python to PATH" during installation

### "Module not found"
```bash
pip install -r ai-service\requirements.txt
```

### "Port already in use"
Edit `app.py` and change:
```python
port = int(os.environ.get('PORT', 8080))  # Change 8080 to 8081
```

### Slow first run
- Whisper model downloads on first use (~150MB)
- This is normal and only happens once

## 🌐 Integration with Frontend

1. **Start AI service** (port 8080)
2. **Start frontend** (port 5173)
3. Frontend automatically connects to AI service

## 📚 API Endpoints

### Health Check
```http
GET /health
```

### Process Recitation
```http
POST /process-recitation
Content-Type: application/json

{
  "recitationId": "rec_123",
  "userId": "user_abc",
  "lessonId": "al-fatiha",
  "audioUrl": "gs://bucket/path/audio.webm"
}
```

## 🔐 Security Notes

1. **Never commit** `serviceAccountKey.json`
2. **Use environment variables** for sensitive data
3. **Enable CORS** only for your domain in production

## 💡 Tips

- **Use `base` model** for best speed/accuracy balance
- **First request takes longer** (model loading)
- **Keep audio files under 10MB**
- **Quiet environment** produces better results

## 📞 Support

If you encounter issues:

1. Check this README
2. Review error messages
3. Check `ai-service/logs/` folder
4. Create GitHub issue

---

**Made with ❤️ for the Muslim community**
