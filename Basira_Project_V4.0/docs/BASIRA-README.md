# 🕌 Basira - Quran Learning Platform

> **بَصِيرَة** (Basira) - Insight, Vision, Wisdom

A modern, AI-powered platform for learning and perfecting Quranic recitation with real-time feedback and progress tracking.

## ✨ Features

### 🎤 Voice Recording & Analysis
- **High-quality audio recording** using MediaRecorder API
- **Real-time waveform visualization** during recording
- **Cloud storage** integration with Firebase
- **AI-powered transcription** using OpenAI Whisper

### 🤖 Intelligent Feedback
- **Automatic transcription** of Arabic recitations
- **Text comparison** with authentic Quranic text
- **Detailed scoring** with accuracy metrics
- **Personalized suggestions** for improvement
- **Mistake detection** (pronunciation, missing/extra words)

### 📚 Comprehensive Learning
- **Curated lessons** from popular Surahs
- **Professional reference audio** from Sheikh Mishary Alafasy
- **Progress tracking** across all lessons
- **Difficulty levels** from beginner to advanced

### 🎨 Beautiful UI
- **Modern design** with Tailwind CSS
- **Smooth animations** using Framer Motion
- **Responsive layout** for all devices
- **Dark mode** support (coming soon)
- **Arabic & English** bilingual interface

### 🔐 Secure Authentication
- **Google Sign-In** integration
- **Firebase Authentication**
- **User profile management**
- **Privacy-focused** data handling

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                     Basira Platform                           │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌────────────────┐  │
│  │   React     │───→│   Firebase   │───→│  Cloud         │  │
│  │   Frontend  │    │   Storage    │    │  Functions     │  │
│  │   (Vite)    │    │              │    │                │  │
│  └─────────────┘    └──────────────┘    └────────┬───────┘  │
│         │                                          │          │
│         │                                          ↓          │
│         │                                   ┌────────────────┐│
│         │                                   │  AI Service    ││
│         │                                   │  (Python)      ││
│         │                                   │  - Whisper AI  ││
│         │                                   │  - Comparison  ││
│         │                                   └───────┬────────┘│
│         │                                           │          │
│         ↓                                           ↓          │
│  ┌──────────────────────────────────────────────────────────┐│
│  │                     Firestore Database                    ││
│  │  • Lessons  • Recitations  • Feedback  • Progress       ││
│  └──────────────────────────────────────────────────────────┘│
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## 📦 Project Structure

```
basira/
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── routes/          # Page components
│   │   ├── layouts/         # Layout components
│   │   ├── context/         # React Context (Auth)
│   │   ├── lib/            # Firebase configuration
│   │   └── types/          # TypeScript types
│   ├── public/             # Static assets
│   └── package.json
│
├── functions/               # Firebase Cloud Functions
│   ├── src/
│   │   └── index.ts        # Function definitions
│   └── package.json
│
├── ai-service/             # Python AI Service
│   ├── services/           # Core AI services
│   │   ├── speech_processor.py
│   │   ├── quran_api.py
│   │   └── comparator.py
│   ├── utils/              # Helper utilities
│   ├── app.py             # Flask server
│   ├── requirements.txt
│   ├── Dockerfile
│   └── deploy.sh
│
└── database/               # Database scripts
    └── scripts/
        └── seed-lessons.js
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Python** 3.11+ ([Download](https://www.python.org/))
- **Firebase CLI** ([Install](https://firebase.google.com/docs/cli))
- **Google Cloud CLI** ([Install](https://cloud.google.com/sdk/docs/install))
- **Git** ([Download](https://git-scm.com/))

### 1️⃣ Clone & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/basira.git
cd basira

# Run organization script (if needed)
python organize_project.py
```

### 2️⃣ Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add Project"
   - Follow the setup wizard

2. **Enable Services**
   - **Authentication**: Enable Google Sign-In
   - **Firestore**: Create database in production mode
   - **Storage**: Set up Firebase Storage
   - **Functions**: Enable Cloud Functions

3. **Get Configuration**
   - Project Settings → General → Your apps → Web app
   - Copy the Firebase configuration

4. **Create Service Account**
   - Project Settings → Service Accounts
   - Generate new private key
   - Save as `database/serviceAccountKey.json`

### 3️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.template .env.local

# Edit .env.local with your Firebase config
nano .env.local
```

**`.env.local` example:**
```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

```bash
# Start development server
npm run dev

# Open http://localhost:5173
```

### 4️⃣ Database Setup

```bash
cd database

# Install dependencies
npm install firebase-admin

# Seed initial lessons
node scripts/seed-lessons.js
```

### 5️⃣ AI Service Setup

```bash
cd ai-service

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variable
export GOOGLE_APPLICATION_CREDENTIALS="../database/serviceAccountKey.json"

# Run locally (for testing)
python app.py

# Test health endpoint
curl http://localhost:8080/health
```

**Deploy to Cloud Run:**
```bash
# Edit deploy.sh with your project ID
nano deploy.sh

# Make executable and run
chmod +x deploy.sh
./deploy.sh

# Save the service URL
```

### 6️⃣ Firebase Functions Setup

```bash
cd functions

# Install dependencies
npm install

# Build TypeScript
npm run build

# Configure AI service URL
firebase functions:config:set ai.service_url="https://your-ai-service-url.run.app"

# Deploy functions
firebase deploy --only functions
```

### 7️⃣ Firestore Rules

1. Go to Firebase Console → Firestore → Rules
2. Copy and paste these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Lessons - Read only for authenticated users
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    // Recitations - Users can only access their own
    match /recitations/{recitationId} {
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.userId;
      allow read, update: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow delete: if false;
    }
    
    // AI Feedback - Users can only read their own
    match /aiFeedback/{feedbackId} {
      allow read: if request.auth != null && 
                   request.auth.uid == resource.data.userId;
      allow write: if false;
    }
    
    // User Progress - Users can only access their own
    match /userProgress/{userId} {
      allow read, write: if request.auth != null && 
                         request.auth.uid == userId;
    }
  }
}
```

### 8️⃣ Storage Rules

1. Go to Firebase Console → Storage → Rules
2. Use these rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /recitations/{userId}/{lessonId}/{fileName} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && 
                    request.auth.uid == userId &&
                    request.resource.size < 50 * 1024 * 1024; // 50MB max
    }
  }
}
```

## 🧪 Testing the Complete System

### 1. Start Frontend
```bash
cd frontend
npm run dev
# Open http://localhost:5173
```

### 2. Sign In
- Click "Sign in with Google"
- Authorize the application

### 3. Select a Lesson
- Navigate to "Lessons" page
- Click on a lesson (e.g., Al-Fatiha)

### 4. Record Recitation
- Click "Start Recording"
- Recite the Ayah clearly
- Click "Stop Recording"
- Listen to playback
- Click "Submit for Analysis"

### 5. View Feedback
- Wait 20-40 seconds for AI processing
- View your score and detailed feedback
- See suggestions for improvement
- Try again to improve!

## 📊 Features by Page

### 🏠 Home Page
- Welcome message with user name
- Quick stats dashboard
- Recent activity
- Quick actions

### 📖 Lessons Page
- Browse all available lessons
- Filter by difficulty
- View lesson details
- Professional audio preview

### 🎙️ Recording Page
- Start/stop recording
- Real-time waveform
- Audio playback
- Submit for analysis
- View lesson text

### 💬 Feedback Page
- Overall score display
- Detailed mistake analysis
- Improvement suggestions
- Word-by-word comparison
- Try again option

### 📈 Progress Page
- Completion statistics
- Score history
- Performance charts
- Achievement badges

### ⚙️ Settings Page
- Profile management
- Notification preferences
- Audio quality settings
- Privacy controls

## 🔧 Configuration

### Frontend Environment Variables

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Cloud Function Configuration

```bash
firebase functions:config:set ai.service_url="https://your-ai-service.run.app"
```

### AI Service Environment

```bash
export GOOGLE_APPLICATION_CREDENTIALS="path/to/serviceAccountKey.json"
export PORT=8080
export WHISPER_CACHE_DIR="/tmp/whisper_cache"
```

## 🐛 Troubleshooting

### Frontend Issues

**Build errors:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Firebase connection issues:**
- Check `.env.local` configuration
- Verify Firebase project is active
- Check browser console for errors

### AI Service Issues

**Whisper model not loading:**
```bash
pip install --upgrade openai-whisper torch
```

**Storage permission errors:**
- Verify service account has "Storage Object Viewer" role
- Check GOOGLE_APPLICATION_CREDENTIALS path

**Timeout errors:**
- Increase Cloud Function timeout to 540s
- Check AI service logs: `gcloud logging read`

### Database Issues

**Seed script fails:**
```bash
cd database
npm install firebase-admin
# Verify serviceAccountKey.json exists and is valid
node scripts/seed-lessons.js
```

## 📈 Performance Tips

### Frontend Optimization
- Enable production build: `npm run build`
- Use lazy loading for routes
- Optimize images with WebP format
- Enable service worker for offline support

### AI Service Optimization
- Use `base` Whisper model for production
- Enable response caching
- Configure auto-scaling on Cloud Run
- Use regional deployment for better latency

### Database Optimization
- Create indexes for common queries
- Use composite indexes for complex queries
- Enable offline persistence
- Implement pagination for large datasets

## 🔒 Security Best Practices

1. **Never commit** `.env.local` or `serviceAccountKey.json`
2. **Use Firestore Security Rules** to protect user data
3. **Enable Storage Rules** to restrict file access
4. **Implement rate limiting** on Cloud Functions
5. **Monitor usage** in Firebase Console
6. **Regular security audits** of dependencies

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for Whisper AI model
- **Firebase** for backend infrastructure
- **Sheikh Mishary Alafasy** for reference audio
- **EveryAyah.com** for Quran recitation audio
- **AlQuran.cloud** for Quran text API

## 📞 Support

- **Documentation**: Check our [Wiki](https://github.com/yourusername/basira/wiki)
- **Issues**: [GitHub Issues](https://github.com/yourusername/basira/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/basira/discussions)

## 🗺️ Roadmap

### Phase 1 (Current)
- [x] Basic recording and playback
- [x] AI transcription
- [x] Text comparison and scoring
- [x] Progress tracking

### Phase 2 (Planned)
- [ ] Tajweed rule checking
- [ ] Multiple reciter options
- [ ] Advanced statistics
- [ ] Social features

### Phase 3 (Future)
- [ ] Mobile app (React Native)
- [ ] Real-time collaborative learning
- [ ] Teacher dashboard
- [ ] Custom lesson creation

---

**May Allah accept this work and make it beneficial for all Muslims! 🤲**

**Built with ❤️ for the Muslim community**
