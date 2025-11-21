# 🧠 BASIRA Project Context - Complete Reference for AI Assistants

## 🎯 Document Purpose

This document provides **complete context** about the BASIRA project for:
- ✅ New AI chat sessions (Claude, ChatGPT, etc.)
- ✅ New team members joining the project
- ✅ Future maintenance and updates
- ✅ Anyone needing to understand the entire system

**Read this document first** before making changes or answering questions about BASIRA.

---

## 📖 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [File Organization](#file-organization)
5. [Key Features](#key-features)
6. [Development Workflow](#development-workflow)
7. [API Integrations](#api-integrations)
8. [Database Schema](#database-schema)
9. [Authentication Flow](#authentication-flow)
10. [AI Processing Pipeline](#ai-processing-pipeline)
11. [Design Patterns](#design-patterns)
12. [Deployment](#deployment)
13. [Common Issues](#common-issues)
14. [Future Enhancements](#future-enhancements)

---

## 🎨 Project Overview {#project-overview}

### What is BASIRA?

**BASIRA** (البصيرة - meaning "insight" in Arabic) is a modern web application that helps Muslims learn and memorize the Quran using AI technology.

### Core Mission
Enable anyone, regardless of their Arabic proficiency, to:
- Learn proper Quranic pronunciation
- Memorize verses effectively
- Track their learning progress
- Receive intelligent feedback on recitation

### Target Users
- Muslim children and adults learning Quran
- Non-Arabic speakers
- Anyone wanting to improve their recitation
- Teachers monitoring student progress

### Key Value Propositions
1. **AI-Powered Feedback** - Instant, detailed pronunciation correction
2. **Progress Tracking** - Visual analytics and statistics
3. **Gamification** - Engaging learning experience
4. **Accessibility** - Works on any device with a browser
5. **Free & Open Source** - Available to the entire Muslim community

---

## 🏗️ Architecture {#architecture}

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERFACE                        │
│              (React + TypeScript + Vite)                 │
│  ┌──────────┬──────────┬──────────┬──────────┐         │
│  │  Login   │ Lessons  │ Record   │ Progress │         │
│  │  Page    │   Page   │  Page    │   Page   │         │
│  └──────────┴──────────┴──────────┴──────────┘         │
└─────────────────────────────────────────────────────────┘
                           ↓ HTTP/WebSocket
┌─────────────────────────────────────────────────────────┐
│                   FIREBASE BACKEND                       │
│  ┌───────────────┬──────────────┬─────────────────┐    │
│  │ Authentication│   Firestore  │  Cloud Storage  │    │
│  │   (Auth)      │  (Database)  │    (Files)      │    │
│  └───────────────┴──────────────┴─────────────────┘    │
│  ┌─────────────────────────────────────────────────┐   │
│  │        Cloud Functions (Serverless)             │   │
│  │  • processRecording()                           │   │
│  │  • generateFeedback()                           │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                           ↓ HTTP POST
┌─────────────────────────────────────────────────────────┐
│                    AI SERVICE (Python)                   │
│  ┌────────────────────────────────────────────────┐    │
│  │  Flask API Server                              │    │
│  │  ┌──────────────┬──────────────┬────────────┐ │    │
│  │  │ Speech-to-   │ Text         │ Feedback   │ │    │
│  │  │ Text         │ Comparison   │ Generator  │ │    │
│  │  │ (Whisper AI) │ (Levenshtein)│            │ │    │
│  │  └──────────────┴──────────────┴────────────┘ │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                           ↓ HTTP GET
┌─────────────────────────────────────────────────────────┐
│              EXTERNAL QURAN APIs (Free)                  │
│  • AlQuran.cloud - Quran text data                      │
│  • EveryAyah.com - Quran audio files                    │
└─────────────────────────────────────────────────────────┘
```

### Component Interaction Flow

1. **User Action** → Browser sends request to Firebase
2. **Firebase** → Authenticates user, reads/writes Firestore
3. **Cloud Function** → Triggered for complex operations
4. **AI Service** → Processes audio, returns analysis
5. **External APIs** → Provide Quran text and audio
6. **Response** → Data flows back to user interface

---

## 💻 Technology Stack {#technology-stack}

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.x | UI framework |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Vite** | 4.x | Build tool and dev server |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **Framer Motion** | 10.x | Animations |
| **Lucide React** | Latest | Icon library |
| **React Router** | 6.x | Client-side routing |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Firebase Auth** | 10.x | User authentication |
| **Firestore** | 10.x | NoSQL database |
| **Firebase Storage** | 10.x | File storage |
| **Cloud Functions** | 4.x | Serverless compute |

### AI Service
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Python** | 3.11+ | Programming language |
| **Flask** | 3.x | Web framework |
| **OpenAI Whisper** | Latest | Speech-to-text |
| **Levenshtein** | Latest | Text similarity |
| **NumPy** | Latest | Numerical operations |

### External APIs
| API | Purpose | Cost |
|-----|---------|------|
| **AlQuran.cloud** | Quran text data | Free |
| **EveryAyah.com** | Audio recitations | Free |
| **Web Speech API** | Browser speech recognition | Free |

---

## 📁 File Organization {#file-organization}

### Frontend Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── ErrorBoundary.tsx    # Error handling
│   │   ├── LoadingSpinner.tsx   # Loading states
│   │   ├── ProtectedRoute.tsx   # Auth guards
│   │   └── Toaster.tsx          # Notifications
│   │
│   ├── context/        # Global state
│   │   └── AuthContext.tsx      # Auth state manager
│   │
│   ├── layouts/        # Page layouts
│   │   └── MainLayout.tsx       # App shell with sidebar
│   │
│   ├── lib/            # External services
│   │   └── firebase.ts          # Firebase config
│   │
│   ├── routes/         # Page components
│   │   ├── HomePage.tsx         # Dashboard
│   │   ├── LoginPage.tsx        # Authentication
│   │   ├── LessonsPage.tsx      # Lesson browser
│   │   ├── RecordingPage.tsx    # Voice recorder
│   │   ├── FeedbackPage.tsx     # AI results
│   │   ├── ProgressPage.tsx     # Statistics
│   │   ├── ProfilePage.tsx      # User profile
│   │   ├── SettingsPage.tsx     # Preferences
│   │   ├── LiveSessionPage.tsx  # Live practice
│   │   └── PalestinePage.tsx    # Special content
│   │
│   ├── types/          # TypeScript definitions
│   │   └── index.ts             # All type exports
│   │
│   ├── App.tsx         # Root component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
│
└── [config files]      # Vite, TypeScript, Tailwind configs
```

### Backend Structure

```
functions/              # Firebase Cloud Functions
├── src/
│   ├── api/           # HTTP endpoints (future)
│   ├── triggers/      # Event-driven functions (future)
│   ├── types/         # Type definitions
│   └── index.ts       # Main exports

ai-service/            # Python AI Processing
├── services/
│   ├── speech_processor.py    # Whisper integration
│   ├── quran_api.py           # Quran API client
│   └── comparator.py          # Text comparison
├── utils/
│   └── helpers.py             # Utility functions
└── app.py                     # Flask server

database/              # Database setup
├── scripts/
│   └── seed-lessons.js        # Populate Firestore
└── rules/
    ├── firestore.rules        # Security rules
    └── storage.rules          # File access rules
```

### Design Principles

1. **Separation of Concerns** - Each file has single responsibility
2. **Component Composition** - Small, reusable components
3. **Type Safety** - TypeScript everywhere
4. **Context for State** - React Context API for global state
5. **Route-Based Code Splitting** - Pages loaded on demand
6. **API Abstraction** - Services layer for external APIs

---

## ⭐ Key Features {#key-features}

### 1. User Authentication
- Email/password registration
- Secure Firebase Auth
- Password reset
- Profile management
- Session persistence

### 2. Quran Lessons
- Browse 114 Surahs
- View Ayah by Ayah
- Arabic text with transliteration
- English translations
- Audio playback of correct recitation

### 3. Voice Recording
- Browser-based audio capture
- Real-time recording feedback
- File upload to Firebase Storage
- Automatic transcription via AI

### 4. AI Analysis
- Speech-to-text transcription
- Word-by-word comparison
- Pronunciation accuracy scoring
- Detailed feedback generation
- Mistake identification

### 5. Progress Tracking
- Recording history
- Score analytics
- Improvement over time
- Streak tracking
- Achievement badges

### 6. Live Sessions (Future)
- Real-time practice with teacher
- Group learning sessions
- WebRTC video/audio
- Screen sharing

### 7. Palestine Support Page
- Educational content
- Donation links
- Awareness resources

---

## 🔄 Development Workflow {#development-workflow}

### Local Development Setup

```cmd
# 1. Install dependencies
cd C:\Basira_Project_V3.0\frontend
npm install

cd ..\functions
npm install

cd ..\ai-service
pip install -r requirements.txt

# 2. Configure environment
# Create .env.local files with Firebase config

# 3. Run development servers
cd ..\frontend
npm run dev          # Frontend at localhost:5173

cd ..\ai-service
python app.py        # AI service at localhost:5000

# 4. Firebase emulators (optional)
firebase emulators:start
```

### Code Organization Rules

**Frontend:**
- One component per file
- PascalCase for components
- camelCase for functions
- Types in separate `types/` folder
- Styles via Tailwind classes (no CSS modules)

**Backend:**
- snake_case for Python files
- Type hints on all functions
- Docstrings for public methods
- Error handling with try/except
- Logging for debugging

**Database:**
- kebab-case for collection names
- camelCase for field names
- Timestamps for all documents
- User ID references, not embedded objects

---

## 🔌 API Integrations {#api-integrations}

### 1. AlQuran.cloud API

**Purpose:** Get Quran text data

**Endpoint:** `https://api.alquran.cloud/v1/`

**Key Routes:**
```
GET /surah          - List all surahs
GET /surah/{number} - Get specific surah
GET /ayah/{number}  - Get specific ayah
```

**Response Format:**
```json
{
  "code": 200,
  "status": "OK",
  "data": {
    "number": 1,
    "name": "الفاتحة",
    "englishName": "Al-Fatihah",
    "ayahs": [...]
  }
}
```

### 2. EveryAyah.com Audio

**Purpose:** Quranic audio recitations

**URL Pattern:**
```
https://everyayah.com/data/{reciter}/{surah_padded}/{ayah_padded}.mp3
```

**Example:**
```
Sheikh Mishary Alafasy:
https://everyayah.com/data/Alafasy_128kbps/001001.mp3
(Surah 1, Ayah 1)
```

**Reciters Available:**
- Mishary Alafasy (Alafasy_128kbps)
- Abdul Basit (Abdul_Basit_Murattal_192kbps)
- Husary (Husary_128kbps)
- And many more...

### 3. Web Speech API

**Purpose:** Browser-based speech recognition (backup)

**Usage:**
```javascript
const recognition = new webkitSpeechRecognition();
recognition.lang = 'ar-SA';
recognition.continuous = false;
recognition.interimResults = false;

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  // Process transcript
};

recognition.start();
```

**Limitations:**
- Chrome only
- Requires internet
- Less accurate than Whisper
- Free but limited

---

## 🗄️ Database Schema {#database-schema}

### Firestore Collections

#### `users` Collection
```javascript
{
  uid: string,              // Firebase Auth UID
  email: string,            // User email
  displayName: string,      // Full name
  photoURL: string | null,  // Profile picture URL
  createdAt: Timestamp,     // Account creation
  updatedAt: Timestamp,     // Last profile update
  settings: {
    language: 'ar' | 'en',  // Interface language
    reciter: string,        // Preferred reciter
    playbackSpeed: number,  // Audio speed (0.5-2.0)
    theme: 'light' | 'dark',
    notifications: boolean
  },
  stats: {
    totalRecordings: number,
    averageScore: number,
    streakDays: number,
    lastActive: Timestamp
  }
}
```

#### `lessons` Collection
```javascript
{
  id: string,               // Auto-generated
  surahNumber: number,      // 1-114
  surahName: string,        // Arabic name
  surahNameEn: string,      // English name
  ayahCount: number,        // Number of ayahs
  revelationType: 'Meccan' | 'Medinan',
  ayahs: [
    {
      number: number,       // Ayah number in surah
      text: string,         // Arabic text
      textEn: string,       // English translation
      textTransliteration: string,
      audioURL: string      // URL to audio file
    }
  ],
  createdAt: Timestamp
}
```

#### `recordings` Collection
```javascript
{
  id: string,               // Auto-generated
  userId: string,           // User reference
  lessonId: string,         // Lesson reference
  surahNumber: number,
  ayahNumber: number,
  audioURL: string,         // Storage URL
  status: 'processing' | 'completed' | 'failed',
  
  // AI Analysis Results
  transcription: string,    // What user said
  expected: string,         // Correct text
  score: number,            // 0-100
  accuracy: number,         // Percentage match
  
  mistakes: [
    {
      type: 'missing' | 'extra' | 'wrong',
      word: string,
      position: number,
      correction: string
    }
  ],
  
  feedback: {
    overall: string,        // General comment
    strengths: string[],    // What was good
    improvements: string[], // What to work on
    nextSteps: string      // Suggestions
  },
  
  duration: number,         // Recording length (seconds)
  createdAt: Timestamp,
  processedAt: Timestamp | null
}
```

#### `progress` Collection
```javascript
{
  id: string,
  userId: string,
  lessonId: string,
  surahNumber: number,
  
  completed: boolean,
  lastScore: number,
  highScore: number,
  attempts: number,
  
  history: [
    {
      recordingId: string,
      score: number,
      date: Timestamp
    }
  ],
  
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Storage Structure

```
/recordings/
  /{userId}/
    /{recordingId}.webm    # Audio recordings

/profiles/
  /{userId}/
    /avatar.jpg            # Profile pictures
```

---

## 🔐 Authentication Flow {#authentication-flow}

### Registration Process

```
1. User enters email + password
2. Frontend validates format
3. Firebase createUserWithEmailAndPassword()
4. Create user document in Firestore
5. Send verification email (optional)
6. Redirect to home page
```

### Login Process

```
1. User enters credentials
2. Frontend validates
3. Firebase signInWithEmailAndPassword()
4. Get user data from Firestore
5. Store in AuthContext
6. Persist session in localStorage
7. Redirect to dashboard
```

### Protected Routes

```typescript
<ProtectedRoute>
  {/* Only accessible when logged in */}
  <RecordingPage />
</ProtectedRoute>
```

### Session Management

- Firebase handles token refresh automatically
- AuthContext provides global auth state
- onAuthStateChanged listener for state sync
- Auto-logout on token expiration

---

## 🤖 AI Processing Pipeline {#ai-processing-pipeline}

### Complete Flow

```
1. USER RECORDS AUDIO
   ↓
2. FRONTEND UPLOADS TO FIREBASE STORAGE
   ↓
3. CLOUD FUNCTION TRIGGERED (onCreate)
   ↓
4. FUNCTION DOWNLOADS AUDIO FILE
   ↓
5. FUNCTION SENDS TO AI SERVICE (HTTP POST)
   ↓
6. AI SERVICE PROCESSES:
   a. Speech-to-Text (Whisper)
   b. Get Expected Text (Quran API)
   c. Compare Texts (Levenshtein)
   d. Calculate Score
   e. Generate Feedback
   ↓
7. AI SERVICE RETURNS JSON
   ↓
8. CLOUD FUNCTION UPDATES FIRESTORE
   ↓
9. FRONTEND LISTENS TO FIRESTORE (onSnapshot)
   ↓
10. USER SEES FEEDBACK
```

### Speech-to-Text (Whisper)

```python
import whisper

# Load model (happens once)
model = whisper.load_model("base")  # or "small", "medium"

# Transcribe audio
result = model.transcribe(
    audio_file,
    language="ar",  # Arabic
    task="transcribe"
)

transcript = result["text"]
```

**Model Options:**
- `tiny` - Fastest, least accurate
- `base` - Good balance (RECOMMENDED)
- `small` - Better accuracy
- `medium` - Slow but very accurate
- `large` - Best but very slow

### Text Comparison

```python
from Levenshtein import distance, ratio

# Calculate similarity
similarity = ratio(transcript, expected_text)  # 0.0 to 1.0
score = similarity * 100  # Convert to percentage

# Find differences
edit_distance = distance(transcript, expected_text)
mistakes = identify_mistakes(transcript, expected_text)
```

### Scoring Algorithm

```python
def calculate_score(transcript, expected):
    # Word-level comparison
    user_words = transcript.split()
    expected_words = expected.split()
    
    correct = 0
    total = len(expected_words)
    
    for i, word in enumerate(expected_words):
        if i < len(user_words):
            similarity = ratio(user_words[i], word)
            if similarity >= 0.8:  # 80% match threshold
                correct += 1
    
    score = (correct / total) * 100
    return score, identify_mistakes(user_words, expected_words)
```

### Feedback Generation

```python
def generate_feedback(score, mistakes):
    if score >= 90:
        overall = "Excellent! Your recitation is very accurate."
    elif score >= 75:
        overall = "Good job! A few minor mistakes to work on."
    elif score >= 60:
        overall = "Not bad. Keep practicing to improve."
    else:
        overall = "Keep trying! Practice makes perfect."
    
    improvements = []
    for mistake in mistakes:
        if mistake['type'] == 'missing':
            improvements.append(f"Remember to say: {mistake['word']}")
        elif mistake['type'] == 'wrong':
            improvements.append(
                f"Pronounce '{mistake['word']}' as '{mistake['correction']}'"
            )
    
    return {
        'overall': overall,
        'improvements': improvements,
        'score': score
    }
```

---

## 🎨 Design Patterns {#design-patterns}

### Frontend Patterns

**1. Component Composition**
```typescript
// Small, focused components
<MainLayout>
  <Sidebar />
  <Content>
    <Page />
  </Content>
</MainLayout>
```

**2. Custom Hooks**
```typescript
// Reusable logic
function useAuth() {
  const { user, loading } = useContext(AuthContext);
  return { user, loading };
}
```

**3. Context for State**
```typescript
// Global state management
<AuthContext.Provider value={{ user, login, logout }}>
  <App />
</AuthContext.Provider>
```

**4. Error Boundaries**
```typescript
// Graceful error handling
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Backend Patterns

**1. Service Layer**
```python
# Separate business logic
class SpeechProcessor:
    def process(self, audio_file):
        # Transcription logic
        pass

class QuranAPI:
    def get_ayah(self, surah, ayah):
        # API call logic
        pass
```

**2. Dependency Injection**
```python
# Services injected into routes
@app.route('/analyze', methods=['POST'])
def analyze():
    processor = SpeechProcessor()
    comparator = Comparator()
    return processor.analyze(request.files['audio'])
```

**3. Error Handling**
```python
try:
    result = process_audio(file)
except Exception as e:
    logger.error(f"Processing failed: {e}")
    return jsonify({'error': str(e)}), 500
```

---

## 🚀 Deployment {#deployment}

### Frontend Deployment (Firebase Hosting)

```cmd
# Build production version
cd frontend
npm run build

# Deploy to Firebase
firebase deploy --only hosting
```

### Functions Deployment

```cmd
cd functions
npm run build
firebase deploy --only functions
```

### AI Service Deployment (Options)

**Option 1: Local (Development)**
```cmd
cd ai-service
python app.py
```

**Option 2: Cloud Run (Production)**
```cmd
gcloud run deploy basira-ai \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**Option 3: Heroku (Alternative)**
```cmd
heroku create basira-ai
git push heroku main
```

---

## ⚠️ Common Issues {#common-issues}

### Issue 1: "Firebase not configured"
**Cause:** Missing `.env.local` file
**Solution:** Create file with Firebase config

### Issue 2: "Whisper model not found"
**Cause:** Model not downloaded
**Solution:** Run `whisper --model base dummy.mp3` once

### Issue 3: "CORS error"
**Cause:** AI service not allowing frontend origin
**Solution:** Add CORS headers in Flask

### Issue 4: "Recording not processing"
**Cause:** Cloud Function timeout
**Solution:** Increase timeout to 540s in Firebase Console

### Issue 5: "Audio not playing"
**Cause:** Incorrect audio URL format
**Solution:** Check URL padding (001001 not 11)

---

## 🔮 Future Enhancements {#future-enhancements}

### Planned Features

1. **Advanced Tajweed Analysis**
   - Detect makhraj (articulation points)
   - Analyze sifaat (characteristics)
   - Check rules application

2. **Multi-Language Support**
   - Full Arabic interface
   - Urdu translations
   - French, Turkish, Indonesian

3. **Social Features**
   - Friend challenges
   - Leaderboards
   - Study groups
   - Share progress

4. **Offline Mode**
   - Download lessons
   - Offline recording
   - Sync when online

5. **Teacher Dashboard**
   - Monitor students
   - Assign homework
   - Review recordings
   - Generate reports

6. **Mobile Apps**
   - React Native iOS
   - React Native Android
   - Push notifications

7. **Advanced Analytics**
   - Progress heatmaps
   - Weak areas identification
   - Personalized recommendations
   - Learning patterns

---

## 📊 Performance Metrics

### Target Performance

| Metric | Target | Current |
|--------|--------|---------|
| Page Load | < 2s | ~1.5s |
| Recording Upload | < 5s | ~3s |
| AI Processing | < 30s | ~25s |
| Database Query | < 500ms | ~200ms |

### Optimization Strategies

1. **Code Splitting** - Lazy load routes
2. **Image Optimization** - WebP format, compression
3. **Caching** - Service Worker for offline
4. **CDN** - Firebase Hosting global edge
5. **Bundle Size** - Tree shaking, minification

---

## 🔒 Security Considerations

### Authentication
- Email verification required
- Password strength requirements
- Rate limiting on auth attempts
- Session timeout after 30 days

### Database Rules
- Users can only read/write their own data
- Admin-only access to lessons
- Recording validation before save

### API Security
- Firebase App Check for API calls
- Rate limiting on AI service
- Input sanitization
- File size limits (max 10MB audio)

### Data Privacy
- No personal data sold
- GDPR compliance
- User data deletion on request
- Encrypted storage

---

## 📚 Additional Resources

### Documentation
- [React Docs](https://react.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Whisper Docs](https://github.com/openai/whisper)
- [Tailwind Docs](https://tailwindcss.com/)

### Learning
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [React Patterns](https://reactpatterns.com/)

### Community
- GitHub Issues for bug reports
- Discord for discussions
- Stack Overflow for questions

---

## ✅ Checklist for AI Assistants

When helping with BASIRA:

- [ ] Read this entire document first
- [ ] Understand the 3-stage approach
- [ ] Know the file structure
- [ ] Understand user skill level (beginner)
- [ ] Use Windows paths (C:\)
- [ ] Provide copy-paste ready commands
- [ ] Include location comments in code
- [ ] Test locally before suggesting
- [ ] Consider free tier limitations
- [ ] Write beginner-friendly instructions

---

## 🤝 Contributing Guidelines

### For Code Contributors
1. Follow existing patterns
2. Add TypeScript types
3. Write descriptive comments
4. Test before committing
5. Update documentation

### For Documentation
1. Use simple English
2. Include examples
3. Add screenshots if needed
4. Keep updated with code changes

---

**This document should be your single source of truth for understanding BASIRA. Update it when architecture changes!**

---

**Version:** 3.0  
**Last Updated:** November 2024  
**Maintained By:** BASIRA Development Team  
**For:** AI Assistants & New Team Members
