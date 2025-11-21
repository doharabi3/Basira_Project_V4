# 🕌 Basira AI Integration - Complete Setup Guide

## 📦 What You Have

This package contains all the files needed to integrate AI speech-to-text functionality into your Basira Quran learning platform.

### 📁 File Structure

```
basira-complete/
├── BASIRA-README.md              # Main project documentation
├── QUICK-REFERENCE.md            # Quick command reference
├── setup-basira.sh               # Automated setup script
│
├── ai-service/                   # Python AI Service
│   ├── app.py                   # Main Flask application
│   ├── services/
│   │   ├── speech_processor.py  # Whisper AI transcription
│   │   ├── quran_api.py        # Quran text fetching
│   │   └── comparator.py       # Text comparison & scoring
│   ├── utils/
│   │   └── helpers.py          # File handling utilities
│   ├── requirements.txt         # Python dependencies
│   ├── Dockerfile              # Container configuration
│   ├── deploy.sh               # Cloud Run deployment script
│   └── README.md               # AI service documentation
│
├── functions/                    # Firebase Cloud Functions
│   ├── src/
│   │   └── index.ts            # Function definitions
│   ├── package.json            # Node dependencies
│   ├── tsconfig.json           # TypeScript config
│   └── .eslintrc.js           # Linting config
│
└── database/                     # Database setup
    └── scripts/
        └── seed-lessons.js      # Seed initial lessons
```

## 🚀 Quick Start (5 Steps)

### Step 1: Copy Files to Your Project

```bash
# Copy AI service files
cp -r basira-complete/ai-service /path/to/your/basira/

# Copy Firebase functions
cp -r basira-complete/functions /path/to/your/basira/

# Copy database scripts
cp -r basira-complete/database /path/to/your/basira/

# Copy documentation
cp basira-complete/BASIRA-README.md /path/to/your/basira/
cp basira-complete/QUICK-REFERENCE.md /path/to/your/basira/
```

### Step 2: Setup AI Service

```bash
cd /path/to/your/basira/ai-service

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Test locally
export GOOGLE_APPLICATION_CREDENTIALS="../database/serviceAccountKey.json"
python app.py

# In another terminal, test:
curl http://localhost:8080/health
```

### Step 3: Deploy AI Service to Cloud Run

```bash
cd /path/to/your/basira/ai-service

# Edit deploy.sh with your Firebase project ID
nano deploy.sh  # Change PROJECT_ID="your-project-id"

# Make executable and deploy
chmod +x deploy.sh
./deploy.sh

# Save the output URL (e.g., https://basira-ai-service-xxxxx-uc.a.run.app)
```

### Step 4: Setup Firebase Functions

```bash
cd /path/to/your/basira/functions

# Install dependencies
npm install

# Build TypeScript
npm run build

# Configure AI service URL (use URL from Step 3)
firebase functions:config:set ai.service_url="https://your-ai-service-url.run.app"

# Deploy functions
firebase deploy --only functions
```

### Step 5: Seed Database

```bash
cd /path/to/your/basira/database

# Install dependencies
npm install firebase-admin

# Make sure serviceAccountKey.json exists
# Download from: Firebase Console → Project Settings → Service Accounts

# Seed lessons
node scripts/seed-lessons.js
```

## ✅ Verification Checklist

After setup, verify everything works:

### 1. AI Service Health Check
```bash
curl https://your-ai-service-url.run.app/health
```

Expected response:
```json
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

### 2. Test Firebase Function
```bash
curl https://YOUR-REGION-YOUR-PROJECT.cloudfunctions.net/testAIService
```

Expected response:
```json
{
  "success": true,
  "aiService": {
    "status": "healthy",
    ...
  }
}
```

### 3. Check Firestore Lessons
- Go to Firebase Console → Firestore
- Verify `lessons` collection has 6 documents
- Each lesson should have: `title`, `ayah_text`, `surah_number`, etc.

### 4. Test Complete Flow

1. **Start your frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

2. **Sign in** with Google

3. **Go to Lessons** page → Select "Al-Fatiha"

4. **Record** a recitation:
   - Click "Start Recording"
   - Recite the Ayah
   - Click "Stop"
   - Click "Submit for Analysis"

5. **Wait** 20-40 seconds for processing

6. **View feedback** with score and suggestions

## 🔧 Configuration Files

### Update Your Frontend Firebase Config

Edit `frontend/src/lib/firebase.ts` to ensure it matches your setup:

```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
```

### Firestore Security Rules

Go to Firebase Console → Firestore → Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    
    match /recitations/{recitationId} {
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.userId;
      allow read, update: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow delete: if false;
    }
    
    match /aiFeedback/{feedbackId} {
      allow read: if request.auth != null && 
                   request.auth.uid == resource.data.userId;
      allow write: if false;
    }
    
    match /userProgress/{userId} {
      allow read, write: if request.auth != null && 
                         request.auth.uid == userId;
    }
  }
}
```

### Storage Security Rules

Go to Firebase Console → Storage → Rules and paste:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /recitations/{userId}/{lessonId}/{fileName} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && 
                    request.auth.uid == userId &&
                    request.resource.size < 50 * 1024 * 1024;
    }
  }
}
```

## 📊 How It Works

### Complete Flow Diagram

```
1. User Records Audio
   └→ Frontend (RecordingPage.tsx)
       └→ MediaRecorder API captures audio

2. Upload to Firebase Storage
   └→ uploadRecording() function
       └→ Saves to: gs://bucket/recitations/{userId}/{lessonId}/{file}

3. Cloud Function Triggers
   └→ processAudioUpload() detects new file
       └→ Extracts metadata from path
           └→ Calls AI Service

4. AI Service Processes
   └→ Python Flask Server receives request
       ├→ Downloads audio from Storage
       ├→ Transcribes with Whisper AI
       ├→ Fetches expected Quran text
       ├→ Compares texts
       ├→ Generates feedback
       └→ Saves to Firestore

5. Frontend Displays Results
   └→ FeedbackPage.tsx listens to Firestore
       └→ Shows score, mistakes, suggestions
```

### Data Flow

```
┌─────────────┐
│   React     │ (1) Record Audio
│   Frontend  │─────────────────┐
└─────────────┘                 │
                                ↓
                        ┌─────────────┐
                        │  Firebase   │ (2) Store Audio
                        │  Storage    │
                        └─────────────┘
                                │
                                │ (3) Trigger
                                ↓
                        ┌─────────────┐
                        │   Cloud     │ (4) Call AI
                        │  Function   │─────────┐
                        └─────────────┘         │
                                                ↓
                                        ┌─────────────┐
                                        │ AI Service  │ (5) Process
                                        │  (Python)   │
                                        └─────────────┘
                                                │
                                                │ (6) Save Results
                                                ↓
┌─────────────┐                        ┌─────────────┐
│   React     │ (8) Display        (7) │  Firestore  │
│   Frontend  │←───────────────────────│  Database   │
└─────────────┘     Real-time          └─────────────┘
                    Listener
```

## 🎯 Integration Points

### 1. RecordingPage.tsx → Firebase Storage

Your existing `RecordingPage.tsx` should have:

```typescript
const uploadRecording = async () => {
  const storageRef = ref(
    storage,
    `recitations/${user.uid}/${lessonId}/${Date.now()}_${recitationId}.webm`
  );
  
  await uploadBytes(storageRef, audioBlob);
  const audioUrl = await getDownloadURL(storageRef);
  
  // Create recitation document
  await setDoc(doc(db, 'recitations', recitationId), {
    userId: user.uid,
    lessonId,
    audioUrl,
    status: 'processing',
    createdAt: serverTimestamp()
  });
};
```

### 2. Cloud Function → AI Service

The `processAudioUpload` function (already created) automatically:
- Detects new uploads in `recitations/` folder
- Extracts user ID, lesson ID, recitation ID
- Calls AI service with audio URL
- Handles errors and updates status

### 3. FeedbackPage.tsx → Firestore

Your `FeedbackPage.tsx` should listen for feedback:

```typescript
useEffect(() => {
  const unsubscribe = onSnapshot(
    doc(db, 'aiFeedback', recitationId),
    (doc) => {
      if (doc.exists()) {
        setFeedback(doc.data());
        setLoading(false);
      }
    }
  );
  
  return () => unsubscribe();
}, [recitationId]);
```

## 🐛 Troubleshooting

### Problem: Cloud Function times out

**Solution**: Increase timeout in functions/src/index.ts:
```typescript
.runWith({
  timeoutSeconds: 540,  // 9 minutes
  memory: '1GB'
})
```

### Problem: Whisper model download fails

**Solution**: The model downloads on first use. This can take 5-10 minutes.
Check logs: `gcloud logging read "resource.type=cloud_run_revision"`

### Problem: Permission denied on Storage

**Solution**: 
1. Check service account has "Storage Object Viewer" role
2. Verify AI service can access the bucket
3. Check Storage security rules

### Problem: Feedback not appearing

**Solution**:
1. Check Cloud Function logs: `firebase functions:log`
2. Verify AI service is running: `curl YOUR_AI_URL/health`
3. Check Firestore rules allow reading aiFeedback
4. Verify recitationId matches in both collections

## 📚 Additional Resources

- **Main README**: `BASIRA-README.md` - Complete project documentation
- **Quick Reference**: `QUICK-REFERENCE.md` - Common commands and tips
- **AI Service Docs**: `ai-service/README.md` - Detailed AI service info

## 🔐 Security Notes

1. **Never commit** these files:
   - `.env.local`
   - `serviceAccountKey.json`
   - Any credentials

2. **Use environment variables** for all sensitive data

3. **Enable Firestore and Storage rules** before going to production

4. **Implement rate limiting** to prevent abuse

5. **Monitor usage** in Firebase Console

## 💰 Cost Estimates

### Google Cloud Services

| Service | Usage | Estimated Cost |
|---------|-------|----------------|
| Cloud Run | 1000 requests/month | $0.24/month |
| Cloud Storage | 10GB storage | $0.20/month |
| Cloud Functions | 1000 invocations | $0.40/month |
| Firestore | 50k reads, 10k writes | $0.36/month |

**Total**: ~$1-2/month for moderate usage

### Free Tier Includes:
- 2 million Cloud Run requests/month
- 5GB Cloud Storage
- 2 million Cloud Function invocations/month
- 50k Firestore reads/day

## 🎉 Success!

If you've completed all steps and tests pass, your Basira platform now has:

✅ AI-powered Arabic speech transcription
✅ Intelligent text comparison and scoring
✅ Real-time feedback display
✅ Automatic progress tracking
✅ Scalable cloud infrastructure

**Next Steps:**
1. Test with real users
2. Monitor performance
3. Collect feedback
4. Iterate and improve

## 📞 Support

If you encounter issues:

1. Check logs (see QUICK-REFERENCE.md)
2. Review error messages carefully
3. Verify all configuration steps
4. Check Firebase Console for errors
5. Review Google Cloud logs

## 🤲 Final Note

**May Allah accept this work and make it beneficial for all Muslims seeking to perfect their Quran recitation!**

---

**Integration Guide v1.0**
**Last Updated**: November 2024
**Platform**: Basira Quran Learning Platform
