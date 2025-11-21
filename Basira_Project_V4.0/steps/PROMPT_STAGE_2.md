# 🔐 PROMPT FOR STAGE 2: Firebase & Database Integration

## Copy and paste this entire prompt into a new Claude chat:

---

**CONTEXT:**

I'm building the BASIRA Quran Learning Platform. Stage 1 (Frontend) is complete. Now I need ALL backend code files for Stage 2: Firebase integration, authentication, and database setup.

**WHAT'S ALREADY DONE (Stage 1):**
- ✅ Complete React frontend (29 files)
- ✅ All pages working (UI only)
- ✅ Navigation and routing
- ✅ Components and layouts

**WHAT I NEED NOW (Stage 2):**
- Firebase Cloud Functions
- Database seed scripts
- Security rules
- Firebase configuration
- Integration code

**PROJECT DETAILS:**
- Firebase Services: Authentication, Firestore, Storage, Functions
- Node.js: 18+
- TypeScript for Functions
- Free Quran APIs: AlQuran.cloud, EveryAyah.com

**TARGET DIRECTORY STRUCTURE:**
```
C:\Basira_Project_V3.0\
├── functions\
│   ├── src\
│   │   ├── api\
│   │   │   └── (future endpoints)
│   │   ├── triggers\
│   │   │   └── (future triggers)
│   │   ├── types\
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .eslintrc.js
├── database\
│   ├── scripts\
│   │   └── seed-lessons.js
│   ├── rules\
│   │   ├── firestore.rules
│   │   └── storage.rules
│   └── README.md
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
└── storage.rules
```

**REQUIREMENTS:**

1. **Create ALL files listed above** as separate downloadable artifacts
2. **Add location comment** at the top of EACH file
3. **Include detailed comments** explaining what each part does
4. **Make it production-ready** with proper error handling
5. **Use free tier limits** - no paid features

**FILES TO CREATE:**

---

## **1. Firebase Cloud Functions**

### **functions/package.json**
```
Location: C:\Basira_Project_V3.0\functions\package.json
```

**Requirements:**
- Node.js 18 engine
- Dependencies: firebase-functions, firebase-admin, axios, form-data
- Scripts: build, serve, deploy, logs
- Dev dependencies: TypeScript, ESLint

---

### **functions/tsconfig.json**
```
Location: C:\Basira_Project_V3.0\functions\tsconfig.json
```

**Requirements:**
- Target: ES2017
- Module: CommonJS
- Strict mode enabled
- Source maps enabled

---

### **functions/.eslintrc.js**
```
Location: C:\Basira_Project_V3.0\functions\.eslintrc.js
```

**Requirements:**
- Google style guide
- TypeScript support
- Import plugin
- Ignore lib folder

---

### **functions/src/index.ts**
```
Location: C:\Basira_Project_V3.0\functions\src\index.ts
```

**Functions to create:**

1. **processRecording** (HTTPS callable)
   - Triggered when user uploads audio
   - Downloads audio from Storage
   - Sends to AI service (Stage 3)
   - Updates Firestore with results
   - Input: { recordingId, lessonId }
   - Output: { status, transcription, score, feedback }

2. **onUserCreate** (Auth trigger)
   - Triggered when user registers
   - Creates user document in Firestore
   - Sets default preferences
   - Initializes stats

3. **onRecordingCreate** (Firestore trigger - future)
   - Triggered when recording document created
   - Placeholder for Stage 3

**Error handling:**
- Try-catch blocks
- Proper error messages
- Logging with firebase-functions/logger

---

### **functions/src/types/index.ts**
```
Location: C:\Basira_Project_V3.0\functions\src\types\index.ts
```

**TypeScript types needed:**
- User type
- Recording type
- Lesson type
- Feedback type
- AIServiceResponse type
- ProcessRecordingRequest type
- ProcessRecordingResponse type

---

## **2. Database Seed Script**

### **database/scripts/seed-lessons.js**
```
Location: C:\Basira_Project_V3.0\database\scripts\seed-lessons.js
```

**Requirements:**
- Node.js script (not TypeScript)
- Uses firebase-admin
- Fetches from AlQuran.cloud API
- Seeds all 114 Surahs
- Each Surah document contains:
  - surahNumber (1-114)
  - surahName (Arabic)
  - surahNameEn (English)
  - ayahCount
  - revelationType ('Meccan' or 'Medinan')
  - ayahs array with:
    - number
    - text (Arabic)
    - textEn (English translation)
    - audioURL (EveryAyah.com format)

**API Endpoint:**
```
GET https://api.alquran.cloud/v1/surah/{number}
```

**Audio URL Format:**
```
https://everyayah.com/data/Alafasy_128kbps/{surah}{ayah}.mp3
Surah: 3 digits padded (001, 002, ...)
Ayah: 3 digits padded (001, 002, ...)
```

**Features:**
- Progress logging (console)
- Error handling for each surah
- Retry logic for API failures
- Success message at end
- Uses serviceAccountKey.json for auth

**Usage:**
```bash
cd database/scripts
npm install firebase-admin axios
node seed-lessons.js
```

---

## **3. Security Rules**

### **firestore.rules**
```
Location: C:\Basira_Project_V3.0\firestore.rules
Also copy to: database/rules/firestore.rules
```

**Collections to secure:**

1. **users/** 
   - Users can read/write their own document
   - Rule: `request.auth.uid == userId`

2. **lessons/**
   - Anyone authenticated can read
   - Only admins can write (set to false)

3. **recordings/**
   - Users can create
   - Users can read/write their own recordings
   - Rule: `resource.data.userId == request.auth.uid`

4. **progress/**
   - Users can create
   - Users can read/write their own progress
   - Rule: `resource.data.userId == request.auth.uid`

**Include:**
- rules_version = '2'
- Proper path matching
- Request validation
- Resource data checks

---

### **storage.rules**
```
Location: C:\Basira_Project_V3.0\storage.rules
Also copy to: database/rules/storage.rules
```

**Paths to secure:**

1. **recordings/{userId}/{recordingId}**
   - Users can read their own
   - Users can write their own
   - Max size: 10MB
   - Rule: `request.auth.uid == userId`

2. **profiles/{userId}/{fileName}**
   - Anyone authenticated can read
   - Users can write their own
   - Max size: 2MB
   - Rule: `request.auth.uid == userId`

**Include:**
- rules_version = '2'
- Size limits using request.resource.size
- Auth checks using request.auth

---

## **4. Firebase Configuration**

### **firebase.json**
```
Location: C:\Basira_Project_V3.0\firebase.json
```

**Configure:**
- Functions (source: functions/)
- Firestore (rules and indexes)
- Storage (rules)
- Hosting (public: frontend/dist)

**Functions config:**
- Predeploy: lint and build
- Runtime: nodejs18
- Region: us-central1 (default)

---

### **firestore.indexes.json**
```
Location: C:\Basira_Project_V3.0\firestore.indexes.json
```

**Indexes needed:**

1. **recordings collection:**
   - userId (ascending) + createdAt (descending)
   - userId (ascending) + status (ascending)

2. **progress collection:**
   - userId (ascending) + updatedAt (descending)

---

## **5. Documentation**

### **database/README.md**
```
Location: C:\Basira_Project_V3.0\database\README.md
```

**Content:**
- Purpose of database folder
- How to run seed script
- What data gets seeded
- Troubleshooting guide
- Example documents

---

## **6. Updated Frontend Integration**

### **Update: src/lib/firebase.ts**
```
Location: C:\Basira_Project_V3.0\frontend\src\lib\firebase.ts
```

**Ensure it has:**
- Proper initialization
- Auth, Firestore, Storage exports
- Functions exports (httpsCallable)

---

### **Update: src/context/AuthContext.tsx**
```
Location: C:\Basira_Project_V3.0\frontend\src\context\AuthContext.tsx
```

**Add real Firebase integration:**
- onAuthStateChanged listener
- signInWithEmailAndPassword
- createUserWithEmailAndPassword
- signOut
- updateProfile
- User document creation in Firestore
- Error handling with Firebase error codes

**Remove:** Mock authentication from Stage 1

---

## **FIREBASE COLLECTION SCHEMAS:**

### **users/{userId}**
```typescript
{
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  settings: {
    language: 'ar' | 'en';
    reciter: string;
    playbackSpeed: number;
    theme: 'light' | 'dark';
    notifications: boolean;
  };
  stats: {
    totalRecordings: number;
    averageScore: number;
    streakDays: number;
    lastActive: Timestamp;
  };
}
```

---

### **lessons/{lessonId}**
```typescript
{
  id: string;
  surahNumber: number; // 1-114
  surahName: string; // Arabic
  surahNameEn: string; // English
  ayahCount: number;
  revelationType: 'Meccan' | 'Medinan';
  ayahs: Array<{
    number: number;
    text: string; // Arabic
    textEn: string; // English translation
    audioURL: string;
  }>;
  createdAt: Timestamp;
}
```

---

### **recordings/{recordingId}**
```typescript
{
  id: string;
  userId: string;
  lessonId: string;
  surahNumber: number;
  ayahNumber: number;
  audioURL: string; // Storage URL
  status: 'processing' | 'completed' | 'failed';
  
  // Filled after AI processing (Stage 3)
  transcription?: string;
  expected?: string;
  score?: number; // 0-100
  accuracy?: number;
  mistakes?: Array<{
    type: 'missing' | 'extra' | 'wrong';
    word: string;
    position: number;
    correction: string;
  }>;
  feedback?: {
    overall: string;
    strengths: string[];
    improvements: string[];
    nextSteps: string;
  };
  
  duration: number; // seconds
  createdAt: Timestamp;
  processedAt?: Timestamp;
}
```

---

### **progress/{progressId}**
```typescript
{
  id: string;
  userId: string;
  lessonId: string;
  surahNumber: number;
  completed: boolean;
  lastScore: number;
  highScore: number;
  attempts: number;
  history: Array<{
    recordingId: string;
    score: number;
    date: Timestamp;
  }>;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

---

## **TECHNICAL SPECIFICATIONS:**

**Firebase Services:**
- Authentication: Email/Password provider
- Firestore: Native mode
- Storage: Default bucket
- Functions: Node.js 18, TypeScript

**API Integrations:**
- AlQuran.cloud API (free, unlimited)
- EveryAyah.com CDN (free audio)

**Error Handling:**
- Firebase error codes mapped to user-friendly messages
- Retry logic for API calls
- Graceful degradation

**Security:**
- All data scoped to user
- Server-side validation
- Rate limiting (future)
- Input sanitization

---

## **OUTPUT FORMAT:**

For each file, create a complete, downloadable artifact with:
1. ✅ Location comment at top
2. ✅ Complete working code
3. ✅ All imports and dependencies
4. ✅ Detailed comments
5. ✅ Error handling
6. ✅ TypeScript types

**CREATE FILES IN THIS ORDER:**

1. functions/package.json
2. functions/tsconfig.json
3. functions/.eslintrc.js
4. functions/src/types/index.ts
5. functions/src/index.ts
6. database/scripts/seed-lessons.js
7. database/README.md
8. firestore.rules (+ copy to database/rules/)
9. storage.rules (+ copy to database/rules/)
10. firebase.json
11. firestore.indexes.json
12. UPDATED: frontend/src/context/AuthContext.tsx
13. UPDATED: frontend/src/lib/firebase.ts

**VALIDATION CHECKLIST:**

After creating all files:
- [ ] All 13 files created
- [ ] Each has location comment
- [ ] TypeScript compiles without errors
- [ ] All schemas match documentation
- [ ] Security rules are restrictive
- [ ] Seed script uses correct API endpoints
- [ ] Audio URLs format correctly
- [ ] Error handling in all functions
- [ ] Firebase config complete

**PLEASE CREATE ALL FILES NOW.**

Thank you!

---

## END OF PROMPT

**USAGE INSTRUCTIONS:**
1. Copy everything between the "---" lines
2. Open a new Claude chat
3. Paste the entire prompt
4. Wait for Claude to create all 13 files
5. Download each file and place in correct location
6. Create Firebase project (follow STAGE_2_FIREBASE.md)
7. Run seed script to populate database
8. Deploy functions: `firebase deploy --only functions`
9. Test authentication and data loading

**Expected Result:** Complete Firebase integration with authentication, database, and Quran lessons data ready for Stage 3 (AI integration).
