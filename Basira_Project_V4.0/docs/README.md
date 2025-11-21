# 🕌 Basira AI Service

Advanced Arabic speech processing service for Quranic recitation analysis powered by OpenAI Whisper and custom text comparison algorithms.

## 📋 Overview

This AI service provides:
- **Speech-to-Text**: Whisper AI transcription optimized for Arabic Quranic recitations
- **Text Comparison**: Advanced comparison of transcribed vs. expected Quranic text
- **Intelligent Scoring**: Comprehensive accuracy scoring with detailed feedback
- **Cloud-Ready**: Designed for Google Cloud Run deployment

## 🏗️ Architecture

```
┌─────────────────┐
│  React Frontend │
└────────┬────────┘
         │
         ↓ (Audio Upload)
┌─────────────────┐
│ Firebase Storage│
└────────┬────────┘
         │
         ↓ (Trigger)
┌─────────────────┐
│ Cloud Function  │
└────────┬────────┘
         │
         ↓ (API Call)
┌─────────────────┐      ┌──────────────┐
│   AI Service    │─────→│   Whisper    │
│   (Flask)       │      │   (Transcribe)│
└────────┬────────┘      └──────────────┘
         │
         ↓ (Save Results)
┌─────────────────┐
│   Firestore DB  │
└─────────────────┘
```

## 📦 Components

### Services
- **`speech_processor.py`**: Whisper AI integration for transcription
- **`quran_api.py`**: Fetches Quranic text from online APIs
- **`comparator.py`**: Text comparison and scoring engine

### Utilities
- **`helpers.py`**: File handling, storage operations, cleanup

### Main Application
- **`app.py`**: Flask server with API endpoints

## 🚀 Quick Start

### Local Development

1. **Install Dependencies**
```bash
cd ai-service
pip install -r requirements.txt
```

2. **Set Environment Variables**
```bash
export GOOGLE_APPLICATION_CREDENTIALS="path/to/serviceAccountKey.json"
export PORT=8080
```

3. **Run the Service**
```bash
python app.py
```

4. **Test Health Endpoint**
```bash
curl http://localhost:8080/health
```

### Cloud Run Deployment

1. **Prerequisites**
   - Google Cloud Project with Firebase enabled
   - gcloud CLI installed and authenticated
   - Billing enabled on your project

2. **Update Configuration**
   Edit `deploy.sh` and set your project ID:
   ```bash
   PROJECT_ID="your-firebase-project-id"
   ```

3. **Make Script Executable**
   ```bash
   chmod +x deploy.sh
   ```

4. **Deploy**
   ```bash
   ./deploy.sh
   ```

5. **Note Service URL**
   After deployment, save the service URL (e.g., https://basira-ai-service-xxxxx-uc.a.run.app)

## 🔌 API Endpoints

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "Basira AI Service",
  "timestamp": "2024-01-15T10:30:00",
  "components": {
    "whisper": "ready",
    "firestore": "connected",
    "storage": "connected"
  }
}
```

### Process Recitation
```http
POST /process-recitation
Content-Type: application/json

{
  "recitationId": "rec_123abc",
  "userId": "user_xyz789",
  "lessonId": "al-fatiha",
  "audioUrl": "gs://your-bucket/recitations/user/lesson/audio.webm"
}
```

**Response:**
```json
{
  "success": true,
  "recitationId": "rec_123abc",
  "score": 87.5,
  "processingTime": 23.4,
  "feedback": {
    "feedback": "جيد جداً! مع بعض الأخطاء البسيطة",
    "suggestions": [
      "انتبه لنطق 2 كلمة",
      "جيد جداً! مع القليل من الممارسة ستكون مثالياً"
    ],
    "mistakes": [
      {
        "type": "mispronunciation",
        "expected": "الرحمن",
        "actual": "الرحمان",
        "position": 5
      }
    ],
    "processing_time": 23.4
  }
}
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `8080` |
| `GOOGLE_APPLICATION_CREDENTIALS` | Path to service account key | Required |
| `WHISPER_CACHE_DIR` | Directory for Whisper model cache | `/tmp/whisper_cache` |

### Whisper Model Sizes

| Model | Speed | Accuracy | Memory | Use Case |
|-------|-------|----------|--------|----------|
| `tiny` | Fastest | Lowest | ~1GB | Testing only |
| `base` | Fast | Good | ~1.5GB | **Recommended** |
| `small` | Medium | Better | ~2.5GB | High accuracy |
| `medium` | Slow | Best | ~5GB | Maximum accuracy |
| `large` | Slowest | Highest | ~10GB | Research |

Default: `base` (best balance for Cloud Run)

## 🧪 Testing

### Test with cURL

```bash
# Health check
curl https://your-service-url.run.app/health

# Process recitation (replace with actual values)
curl -X POST https://your-service-url.run.app/process-recitation \
  -H "Content-Type: application/json" \
  -d '{
    "recitationId": "test123",
    "userId": "testuser",
    "lessonId": "al-fatiha",
    "audioUrl": "gs://your-bucket/test.webm"
  }'
```

### Test with Python

```python
import requests

# Test health
response = requests.get('https://your-service-url.run.app/health')
print(response.json())

# Test processing
data = {
    "recitationId": "test123",
    "userId": "testuser",
    "lessonId": "al-fatiha",
    "audioUrl": "gs://your-bucket/test.webm"
}
response = requests.post(
    'https://your-service-url.run.app/process-recitation',
    json=data
)
print(response.json())
```

## 📊 Performance

### Typical Processing Times
- **Audio Download**: 2-5 seconds
- **Whisper Transcription**: 10-30 seconds (depends on audio length)
- **Text Comparison**: <1 second
- **Total**: 15-40 seconds per recitation

### Resource Usage
- **CPU**: 2 vCPUs recommended
- **Memory**: 4GB minimum
- **Storage**: Temporary only (auto-cleanup)

## 🔒 Security

### Authentication
- Service uses Google Cloud IAM for authentication
- Firebase Functions authenticate via service account
- No public API keys exposed

### Data Privacy
- Audio files processed in temporary storage
- Automatic cleanup after processing
- No permanent audio storage in AI service

## 🐛 Troubleshooting

### Common Issues

1. **ImportError: No module named 'whisper'**
   ```bash
   pip install openai-whisper
   ```

2. **CUDA/GPU errors**
   - Set `fp16=False` in speech_processor.py
   - Whisper will use CPU (slower but stable)

3. **Firestore permission denied**
   - Check service account has Firestore permissions
   - Verify GOOGLE_APPLICATION_CREDENTIALS is set

4. **Audio download fails**
   - Verify Cloud Storage permissions
   - Check bucket name and file path
   - Ensure service account has Storage Object Viewer role

### Debug Mode

Enable detailed logging:
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

### View Logs (Cloud Run)
```bash
gcloud logging read "resource.type=cloud_run_revision" --limit 50
```

## 📈 Monitoring

### Key Metrics to Track
- Request latency
- Error rate
- Transcription accuracy
- Resource utilization

### Cloud Run Metrics
View in Google Cloud Console:
- Navigation menu → Cloud Run → Your Service → Metrics

## 🔄 Updates & Maintenance

### Update Dependencies
```bash
pip install --upgrade -r requirements.txt
```

### Redeploy
```bash
./deploy.sh
```

### Scale Configuration
Edit in Cloud Run console or via gcloud:
```bash
gcloud run services update basira-ai-service \
  --memory 8Gi \
  --cpu 4 \
  --max-instances 20
```

## 🤝 Integration with Frontend

### Configure Firebase Functions
```bash
firebase functions:config:set ai.service_url="https://your-service-url.run.app"
```

### Frontend Environment Variables
Update `frontend/.env.local`:
```env
VITE_AI_SERVICE_URL=https://your-service-url.run.app
```

## 📚 Additional Resources

- [OpenAI Whisper](https://github.com/openai/whisper)
- [Google Cloud Run](https://cloud.google.com/run/docs)
- [Firebase Functions](https://firebase.google.com/docs/functions)
- [Flask Documentation](https://flask.palletsprojects.com/)

## 💡 Tips for Best Results

1. **Audio Quality**: Encourage clear recordings in quiet environments
2. **Model Selection**: Use `base` model for production (best balance)
3. **Timeout Settings**: Set Cloud Function timeout to 540s (9 minutes)
4. **Cold Starts**: First request may take 30-60s (model loading)
5. **Caching**: Whisper models cached after first use

## 🎯 Future Enhancements

- [ ] Support for different Quran reciters
- [ ] Real-time transcription streaming
- [ ] Advanced Tajweed rule checking
- [ ] Multi-language feedback support
- [ ] Batch processing for multiple recitations

## 📄 License

Part of the Basira Quran Learning Platform
