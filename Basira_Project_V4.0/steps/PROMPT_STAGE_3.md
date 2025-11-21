# 🤖 PROMPT FOR STAGE 3: AI Speech Recognition Integration

## Copy and paste this entire prompt into a new Claude chat:

---

**CONTEXT:**

I'm building the BASIRA Quran Learning Platform. Stage 1 (Frontend) and Stage 2 (Firebase) are complete. Now I need ALL AI service code files for Stage 3: Speech recognition, text comparison, and feedback generation.

**WHAT'S ALREADY DONE:**
- ✅ Complete React frontend (Stage 1)
- ✅ Firebase authentication and database (Stage 2)
- ✅ Quran lessons in database (114 Surahs)
- ✅ User registration and login working
- ✅ Recording page UI ready

**WHAT I NEED NOW (Stage 3):**
- Python Flask AI service
- OpenAI Whisper integration
- Text comparison engine
- Feedback generation system
- Updated frontend for recording and feedback

**PROJECT DETAILS:**
- Python: 3.11+
- Framework: Flask
- AI Model: OpenAI Whisper (base model)
- Text Comparison: Levenshtein distance
- Runs locally on: localhost:5000

**TARGET DIRECTORY STRUCTURE:**
```
C:\Basira_Project_V3.0\
├── ai-service\
│   ├── services\
│   │   ├── __init__.py
│   │   ├── speech_processor.py
│   │   ├── quran_api.py
│   │   └── comparator.py
│   ├── utils\
│   │   ├── __init__.py
│   │   └── helpers.py
│   ├── templates\
│   │   └── (empty for now)
│   ├── app.py
│   ├── requirements.txt
│   ├── .env.template
│   ├── Dockerfile (optional)
│   ├── .dockerignore (optional)
│   └── README.md
└── frontend\
    └── src\
        └── routes\
            ├── RecordingPage.tsx (UPDATE)
            └── FeedbackPage.tsx (UPDATE)
```

**REQUIREMENTS:**

1. **Create ALL files** as separate downloadable artifacts
2. **Add location comment** at the top of EACH file
3. **Include detailed docstrings** for all functions
4. **Make it production-ready** with proper error handling
5. **Use free, local AI** - runs on user's computer

---

## **FILES TO CREATE:**

---

## **1. Python AI Service - Core Application**

### **app.py**
```
Location: C:\Basira_Project_V3.0\ai-service\app.py
```

**Requirements:**

**Flask application with these endpoints:**

1. **GET /health**
   - Health check endpoint
   - Returns: `{ "status": "healthy", "service": "Basira AI", "version": "1.0.0" }`

2. **POST /analyze**
   - Main analysis endpoint
   - Accepts: Audio file (multipart/form-data) + lessonId + surahNumber + ayahNumber
   - Process:
     a. Save uploaded audio temporarily
     b. Call speech_processor to transcribe
     c. Call quran_api to get expected text
     d. Call comparator to compare texts
     e. Generate feedback
     f. Return results
   - Returns:
     ```json
     {
       "status": "success",
       "transcription": "...",
       "expected": "...",
       "score": 85,
       "accuracy": 0.85,
       "mistakes": [...],
       "feedback": {...}
     }
     ```

3. **POST /transcribe**
   - Simple transcription only
   - Accepts: Audio file
   - Returns: `{ "transcription": "..." }`

**Features:**
- CORS enabled for frontend
- File upload handling (max 10MB)
- Temporary file cleanup
- Error handling with proper status codes
- Logging for debugging
- Environment variable config

**Error responses:**
```json
{
  "status": "error",
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

---

### **requirements.txt**
```
Location: C:\Basira_Project_V3.0\ai-service\requirements.txt
```

**Include these packages:**
```
flask==3.0.0
flask-cors==4.0.0
openai-whisper==20231117
torch==2.1.0
torchaudio==2.1.0
numpy==1.24.3
python-Levenshtein==0.21.1
requests==2.31.0
python-dotenv==1.0.0
gunicorn==21.2.0
```

**Comments explaining each:**
- flask: Web framework
- flask-cors: Cross-origin requests
- openai-whisper: Speech-to-text AI
- torch: ML framework for Whisper
- torchaudio: Audio processing
- numpy: Math operations
- python-Levenshtein: Text similarity
- requests: HTTP requests to Quran API
- python-dotenv: Environment variables
- gunicorn: Production server

---

### **.env.template**
```
Location: C:\Basira_Project_V3.0\ai-service\.env.template
```

**Include:**
```env
# Server Configuration
FLASK_ENV=development
PORT=5000
HOST=0.0.0.0

# Whisper Configuration
WHISPER_MODEL=base
DEVICE=cpu

# Quran API
QURAN_API_BASE_URL=https://api.alquran.cloud/v1

# File Upload
MAX_CONTENT_LENGTH=10485760
UPLOAD_FOLDER=./temp_uploads

# Logging
LOG_LEVEL=INFO
```

---

## **2. Speech Processing Service**

### **services/speech_processor.py**
```
Location: C:\Basira_Project_V3.0\ai-service\services\speech_processor.py
```

**Class: SpeechProcessor**

**Methods:**

1. **`__init__(self, model_name='base')`**
   - Load Whisper model
   - Models: tiny, base, small, medium, large
   - Default: base (good balance)
   - Cache model in memory

2. **`transcribe(self, audio_file_path, language='ar')`**
   - Transcribe audio file to text
   - Parameters:
     - audio_file_path: Path to audio file
     - language: 'ar' for Arabic
   - Returns: `{ "text": "...", "language": "ar", "confidence": 0.95 }`
   - Handle errors (file not found, corrupted audio, etc.)

3. **`transcribe_with_timestamps(self, audio_file_path)`**
   - Transcribe with word-level timestamps
   - Returns: `{ "segments": [...], "text": "..." }`
   - Useful for detailed analysis

**Features:**
- Lazy loading of Whisper model
- GPU support if available (torch.cuda)
- Audio format conversion if needed
- Progress logging
- Error handling

**Example usage:**
```python
processor = SpeechProcessor(model_name='base')
result = processor.transcribe('recording.mp3', language='ar')
print(result['text'])
```

---

## **3. Quran API Integration**

### **services/quran_api.py**
```
Location: C:\Basira_Project_V3.0\ai-service\services\quran_api.py
```

**Class: QuranAPI**

**Methods:**

1. **`__init__(self, base_url='https://api.alquran.cloud/v1')`**
   - Initialize API client
   - Base URL configurable

2. **`get_ayah(self, surah_number, ayah_number)`**
   - Get specific ayah text
   - Parameters: surah (1-114), ayah (1-286)
   - Returns:
     ```python
     {
       "text": "Arabic text",
       "textEn": "English translation",
       "surahNumber": 1,
       "ayahNumber": 1,
       "surahName": "Al-Fatihah"
     }
     ```
   - Cache results to avoid repeated API calls

3. **`get_surah(self, surah_number)`**
   - Get entire surah
   - Returns all ayahs in surah

4. **`search(self, query)`**
   - Search Quran by text (future feature)

**Features:**
- Request timeout (5 seconds)
- Retry logic (3 attempts)
- Response caching (in-memory)
- Error handling (API down, invalid surah, etc.)

**API Endpoint:**
```
GET https://api.alquran.cloud/v1/ayah/{surah_number}:{ayah_number}
```

---

## **4. Text Comparison Engine**

### **services/comparator.py**
```
Location: C:\Basira_Project_V3.0\ai-service\services\comparator.py
```

**Class: TextComparator**

**Methods:**

1. **`compare_texts(self, user_text, expected_text)`**
   - Compare user transcription with expected Quranic text
   - Returns:
     ```python
     {
       "score": 85,           # 0-100
       "accuracy": 0.85,      # 0.0-1.0
       "similarity": 0.87,
       "mistakes": [...],
       "statistics": {
         "total_words": 20,
         "correct_words": 17,
         "missing_words": 2,
         "extra_words": 1,
         "wrong_words": 1
       }
     }
     ```

2. **`identify_mistakes(self, user_words, expected_words)`**
   - Find specific mistakes
   - Returns array of:
     ```python
     {
       "type": "missing" | "extra" | "wrong",
       "position": 5,
       "expected": "الرحمن",
       "actual": "الرحيم",
       "correction": "Should be الرحمن"
     }
     ```

3. **`calculate_similarity(self, word1, word2)`**
   - Calculate similarity between two words
   - Uses Levenshtein distance
   - Returns: 0.0 (completely different) to 1.0 (identical)
   - Threshold: 0.8 (80% match = correct)

4. **`normalize_arabic(self, text)`**
   - Normalize Arabic text for comparison
   - Remove diacritics (tashkeel)
   - Normalize hamza forms
   - Normalize alef forms
   - Convert to lowercase

**Scoring Algorithm:**
```python
def calculate_score(correct_words, total_words):
    """
    Score = (correct_words / total_words) * 100
    
    Penalties:
    - Missing word: -1 point
    - Extra word: -0.5 points
    - Wrong word: -1 point
    
    Minimum score: 0
    Maximum score: 100
    """
    pass
```

**Scoring Tiers:**
- 90-100: Excellent
- 75-89: Good
- 60-74: Fair
- 0-59: Needs practice

---

## **5. Helper Utilities**

### **utils/helpers.py**
```
Location: C:\Basira_Project_V3.0\ai-service\utils\helpers.py
```

**Functions:**

1. **`generate_feedback(score, mistakes, statistics)`**
   - Generate user-friendly feedback
   - Parameters: score (0-100), mistakes array, statistics dict
   - Returns:
     ```python
     {
       "overall": "Excellent! Your recitation is very accurate.",
       "strengths": [
         "Clear pronunciation",
         "Good pace"
       ],
       "improvements": [
         "Remember to say 'الرحمن'",
         "Pronounce 'الرحيم' more clearly"
       ],
       "nextSteps": "Practice Surah Al-Baqarah next!"
     }
     ```

2. **`save_temp_file(uploaded_file)`**
   - Save uploaded file temporarily
   - Returns: temp file path
   - Auto-cleanup after processing

3. **`cleanup_temp_files(file_path)`**
   - Delete temporary files

4. **`validate_audio_file(file)`**
   - Check if file is valid audio
   - Supported formats: mp3, wav, m4a, webm, ogg
   - Check file size (<10MB)
   - Returns: (is_valid, error_message)

5. **`format_error_response(error, status_code=500)`**
   - Format error responses consistently

6. **`arabic_to_buckwalter(text)`** (optional)
   - Convert Arabic to Buckwalter transliteration
   - For debugging

---

### **services/__init__.py**
```
Location: C:\Basira_Project_V3.0\ai-service\services\__init__.py
```

**Content:**
```python
"""
BASIRA AI Services Package

Provides speech-to-text, text comparison, and Quran API integration.
"""

from .speech_processor import SpeechProcessor
from .quran_api import QuranAPI
from .comparator import TextComparator

__all__ = ['SpeechProcessor', 'QuranAPI', 'TextComparator']
```

---

### **utils/__init__.py**
```
Location: C:\Basira_Project_V3.0\ai-service\utils\__init__.py
```

**Content:**
```python
"""
BASIRA AI Utilities Package

Helper functions for the AI service.
"""

from .helpers import (
    generate_feedback,
    save_temp_file,
    cleanup_temp_files,
    validate_audio_file,
    format_error_response
)

__all__ = [
    'generate_feedback',
    'save_temp_file',
    'cleanup_temp_files',
    'validate_audio_file',
    'format_error_response'
]
```

---

## **6. Documentation**

### **ai-service/README.md**
```
Location: C:\Basira_Project_V3.0\ai-service\README.md
```

**Content:**
- Purpose of AI service
- Architecture overview
- Installation instructions
- Running locally
- API documentation
- Troubleshooting
- Performance tips
- Model selection guide

---

## **7. Optional Docker Support**

### **Dockerfile**
```
Location: C:\Basira_Project_V3.0\ai-service\Dockerfile
```

**Multi-stage build:**
- Base: python:3.11-slim
- Install system dependencies (ffmpeg)
- Install Python packages
- Copy application code
- Expose port 5000
- CMD: gunicorn

---

### **.dockerignore**
```
Location: C:\Basira_Project_V3.0\ai-service\.dockerignore
```

**Ignore:**
- __pycache__
- *.pyc
- .env
- temp_uploads/
- venv/
- .git/

---

## **8. Updated Frontend Files**

### **UPDATED: frontend/src/routes/RecordingPage.tsx**
```
Location: C:\Basira_Project_V3.0\frontend\src\routes\RecordingPage.tsx
```

**Add these features:**

1. **Recording functionality:**
   - Use MediaRecorder API
   - Record audio from microphone
   - Show waveform visualization (optional)
   - Timer display
   - Start/stop/pause controls

2. **File handling:**
   - Convert recording to Blob
   - Upload to Firebase Storage
   - Create recording document in Firestore

3. **AI integration:**
   - Call Firebase Function `processRecording`
   - Show loading states ("Processing...", "Transcribing...", etc.)
   - Handle errors gracefully

4. **Status tracking:**
   - Listen to Firestore for status updates (real-time)
   - Show progress: processing → transcribing → comparing → complete
   - Redirect to feedback page when done

**Recording flow:**
```typescript
1. User clicks "Record"
2. Request microphone permission
3. Start MediaRecorder
4. User recites
5. User clicks "Stop"
6. Create audio blob
7. Upload to Storage
8. Create Firestore document
9. Call Cloud Function
10. Show processing status
11. Wait for completion
12. Redirect to FeedbackPage
```

---

### **UPDATED: frontend/src/routes/FeedbackPage.tsx**
```
Location: C:\Basira_Project_V3.0\frontend\src\routes\FeedbackPage.tsx
```

**Display these elements:**

1. **Score Display:**
   - Large circular progress indicator
   - Score 0-100
   - Color-coded (red<60, yellow 60-75, green 75-90, excellent 90+)

2. **Transcription Section:**
   - User's transcription
   - Expected text
   - Side-by-side comparison
   - Highlighted differences

3. **Mistakes List:**
   - Each mistake as a card
   - Type (missing/extra/wrong)
   - Position in text
   - Correction suggestion
   - Audio playback of correct pronunciation (optional)

4. **Feedback Section:**
   - Overall feedback message
   - Strengths list (green checkmarks)
   - Improvements list (yellow warnings)
   - Next steps suggestions

5. **Actions:**
   - Try again button
   - Next lesson button
   - Share score (future)
   - View progress

**Fetch data from:**
- Firestore: recordings/{recordingId}
- Display loading state while fetching
- Handle errors (recording not found, processing failed)

---

## **TECHNICAL SPECIFICATIONS:**

**Whisper Model Selection:**
| Model | Size | Speed | Accuracy | RAM | Recommendation |
|-------|------|-------|----------|-----|----------------|
| tiny | 39MB | Fastest | ~70% | 1GB | Testing only |
| base | 74MB | Fast | ~80% | 1GB | ✅ Recommended |
| small | 244MB | Medium | ~85% | 2GB | Better accuracy |
| medium | 769MB | Slow | ~90% | 5GB | High-end PCs |
| large | 1550MB | Very slow | ~95% | 10GB | Servers only |

**We use `base` model** - best balance for laptops.

---

**Audio Processing:**
- Supported formats: MP3, WAV, M4A, WebM, OGG
- Sample rate: 16kHz (Whisper requirement)
- Channels: Mono (converted automatically)
- Max duration: 5 minutes
- Max file size: 10MB

---

**Text Comparison:**
- Algorithm: Levenshtein distance
- Normalization: Remove diacritics, normalize characters
- Matching threshold: 80% similarity = correct
- Word-by-word comparison
- Position-aware error detection

---

**Performance Targets:**
| Operation | Target | Typical |
|-----------|--------|---------|
| Audio upload | <5s | ~3s |
| Transcription (base) | <20s | ~15s |
| Text comparison | <2s | ~1s |
| Feedback generation | <1s | <1s |
| **Total** | **<30s** | **~20s** |

---

**Error Handling:**
- Audio file validation
- Whisper model loading errors
- API connection failures
- Timeout handling (max 60s)
- Graceful degradation

---

## **OUTPUT FORMAT:**

For each file, create a complete, downloadable artifact with:
1. ✅ Location comment at top
2. ✅ Complete working code
3. ✅ All imports
4. ✅ Docstrings for all functions/classes
5. ✅ Error handling
6. ✅ Type hints (Python 3.11+)
7. ✅ Comments for complex logic

**CREATE FILES IN THIS ORDER:**

1. requirements.txt
2. .env.template
3. utils/__init__.py
4. utils/helpers.py
5. services/__init__.py
6. services/quran_api.py
7. services/comparator.py
8. services/speech_processor.py
9. app.py
10. README.md
11. Dockerfile (optional)
12. .dockerignore (optional)
13. UPDATED: frontend/src/routes/RecordingPage.tsx
14. UPDATED: frontend/src/routes/FeedbackPage.tsx

**VALIDATION CHECKLIST:**

After creating all files:
- [ ] All 14 files created
- [ ] Each has location comment
- [ ] Python code follows PEP 8
- [ ] All functions have docstrings
- [ ] Error handling in all API calls
- [ ] Type hints on all functions
- [ ] Requirements.txt complete
- [ ] README documentation clear
- [ ] Frontend integrates with AI service
- [ ] Recording flow works end-to-end

**PLEASE CREATE ALL FILES NOW.**

Thank you!

---

## END OF PROMPT

**USAGE INSTRUCTIONS:**
1. Copy everything between the "---" lines
2. Open a new Claude chat
3. Paste the entire prompt
4. Wait for Claude to create all 14 files
5. Download each file and place in correct location
6. Install Python dependencies: `pip install -r requirements.txt`
7. Download Whisper model: `python -c "import whisper; whisper.load_model('base')"`
8. Run AI service: `python app.py`
9. Test recording and feedback flow
10. Deploy if needed

**Expected Result:** Complete AI-powered platform with voice recording, transcription, comparison, and intelligent feedback. Project is fully functional!
