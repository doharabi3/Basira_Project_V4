# 🔐 STAGE 2: Add Firebase & Database

## 🎯 Goal

Add user authentication, database, and connect to free Quran APIs. Users will be able to register, login, and see real Quran lessons.

**Time Required:** 2-3 hours  
**Difficulty:** Beginner (Follow instructions carefully)  
**Result:** Working login system + Database with Quran lessons

---

## 📋 What You'll Add

✅ User Authentication:
- Email/password registration
- User login
- Session management
- Password reset (email)

✅ Firestore Database:
- User profiles
- Quran lessons
- Progress tracking
- Recording history

✅ Firebase Storage:
- Audio recordings
- Profile pictures

✅ Quran Data:
- 114 Surahs
- All Ayahs with Arabic text
- English translations
- Audio URLs

---

## 🔧 Prerequisites Checklist

Before starting, make sure:

- [ ] ✅ Stage 1 is complete and working
- [ ] ✅ Website runs at `localhost:5173`
- [ ] ✅ Google account available
- [ ] ✅ Credit card ready (for Firebase - won't be charged on free tier)
- [ ] ✅ Internet connection

---

## 🚀 Step-by-Step Instructions

---

## PART A: Create Firebase Project

### STEP 1: Go to Firebase Console

1. Open browser
2. Go to: [https://console.firebase.google.com](https://console.firebase.google.com)
3. Click **"Sign in with Google"**
4. Use your Google account

---

### STEP 2: Create New Project

1. Click **"Add project"** (or **"Create a project"**)
2. **Project name:** Type `basira-quran` (or any name you like)
3. Click **"Continue"**
4. **Google Analytics:** Toggle OFF (you don't need it)
5. Click **"Create project"**
6. Wait 30 seconds for creation
7. Click **"Continue"**

**You should now see the Firebase Console dashboard**

---

### STEP 3: Register Web App

1. In Firebase Console, click the **Web icon** (`</>`)
2. **App nickname:** Type `Basira Web App`
3. ❌ **Do NOT check** "Also set up Firebase Hosting"
4. Click **"Register app"**
5. You'll see configuration code - **DON'T CLOSE THIS PAGE**

---

### STEP 4: Copy Firebase Configuration

You'll see code like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "basira-quran.firebaseapp.com",
  projectId: "basira-quran",
  storageBucket: "basira-quran.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef1234567890"
};
```

**Copy these values** - you'll need them soon!

Click **"Continue to console"**

---

## PART B: Enable Firebase Services

### STEP 5: Enable Authentication

1. In left sidebar, click **"Build"** → **"Authentication"**
2. Click **"Get started"**
3. Click **"Email/Password"** (first option)
4. Toggle **"Email/Password"** to ON (enabled)
5. ❌ Leave **"Email link"** OFF
6. Click **"Save"**

**Authentication is now enabled!**

---

### STEP 6: Enable Firestore Database

1. In left sidebar, click **"Build"** → **"Firestore Database"**
2. Click **"Create database"**
3. **Location:** Choose closest to your country (e.g., `us-central` or `europe-west`)
4. Click **"Next"**
5. **Security rules:** Choose **"Start in test mode"**
   - ⚠️ We'll change this later for security
6. Click **"Enable"**
7. Wait 30-60 seconds

**Database is now ready!**

---

### STEP 7: Enable Firebase Storage

1. In left sidebar, click **"Build"** → **"Storage"**
2. Click **"Get started"**
3. **Security rules:** Choose **"Start in test mode"**
4. Click **"Next"**
5. **Location:** Use same location as Firestore
6. Click **"Done"**
7. Wait 30 seconds

**Storage is now ready!**

---

### STEP 8: Update Security Rules

#### Firestore Rules:

1. Go to **"Firestore Database"** → **"Rules"** tab
2. Replace all text with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Anyone can read lessons (authenticated)
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins
    }
    
    // Users can read/write their own recordings
    match /recordings/{recordingId} {
      allow read, write: if request.auth != null && 
                            resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
    
    // Users can read/write their own progress
    match /progress/{progressId} {
      allow read, write: if request.auth != null && 
                            resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

#### Storage Rules:

1. Go to **"Storage"** → **"Rules"** tab
2. Replace all text with this:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // Users can upload their own recordings
    match /recordings/{userId}/{recordingId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId
                   && request.resource.size < 10 * 1024 * 1024; // Max 10MB
    }
    
    // Users can upload their own profile pictures
    match /profiles/{userId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId
                   && request.resource.size < 2 * 1024 * 1024; // Max 2MB
    }
  }
}
```

3. Click **"Publish"**

---

## PART C: Configure Your Project

### STEP 9: Update .env.local File

1. Open `C:\Basira_Project_V3.0\frontend\.env.local`
2. Replace with your Firebase config values:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=basira-quran.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=basira-quran
VITE_FIREBASE_STORAGE_BUCKET=basira-quran.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef1234567890

# Quran APIs (Free)
VITE_QURAN_API=https://api.alquran.cloud/v1
VITE_AUDIO_BASE_URL=https://everyayah.com/data/Alafasy_128kbps

# AI Service (Stage 3)
VITE_AI_SERVICE_URL=http://localhost:5000
```

3. **Replace the values** with your actual Firebase config
4. Save the file (Ctrl+S)

---

### STEP 10: Update firebase.ts File

The `firebase.ts` file should already be in `frontend/src/lib/firebase.ts` (from Stage 1).

If it's not there or needs updating, here's the complete file:

```typescript
// Location: C:\Basira_Project_V3.0\frontend\src\lib\firebase.ts

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
```

**Make sure this file exists and has this exact code!**

---

## PART D: Populate Database with Quran Lessons

### STEP 11: Install Firebase CLI

Open Command Prompt and run:

```cmd
npm install -g firebase-tools
```

Wait for installation to complete.

**Verify installation:**
```cmd
firebase --version
```

Should show version number like `13.x.x`

---

### STEP 12: Login to Firebase

```cmd
firebase login
```

1. A browser window will open
2. Choose your Google account
3. Click **"Allow"**
4. You'll see "Success! Logged in as your@email.com"
5. Close browser, return to Command Prompt

---

### STEP 13: Initialize Firebase in Project

```cmd
cd C:\Basira_Project_V3.0
firebase init
```

**You'll see interactive prompts. Answer like this:**

1. **"Which Firebase features?"**  
   - Press SPACE to select: `Firestore`, `Storage`
   - Press ENTER

2. **"Use existing project or create new?"**  
   - Choose: `Use an existing project`
   - Press ENTER

3. **"Select a project:"**  
   - Choose your project (e.g., `basira-quran`)
   - Press ENTER

4. **"Firestore rules file?"**  
   - Press ENTER (use default: `firestore.rules`)

5. **"Firestore indexes file?"**  
   - Press ENTER (use default: `firestore.indexes.json`)

6. **"Storage rules file?"**  
   - Press ENTER (use default: `storage.rules`)

**Firebase is now initialized!**

---

### STEP 14: Get Service Account Key

1. Go to Firebase Console
2. Click **Settings** ⚙️ (top left) → **Project settings**
3. Click **"Service accounts"** tab
4. Click **"Generate new private key"**
5. Click **"Generate key"** in popup
6. A JSON file downloads
7. **Move this file to:** `C:\Basira_Project_V3.0\database\`
8. **Rename it to:** `serviceAccountKey.json`

⚠️ **IMPORTANT: Never share this file or upload to Git!**

---

### STEP 15: Run Seed Script to Add Quran Data

The seed script is already provided in `database/scripts/seed-lessons.js`

**Open Command Prompt:**

```cmd
cd C:\Basira_Project_V3.0\database\scripts
npm init -y
npm install firebase-admin axios
node seed-lessons.js
```

**You should see:**
```
🚀 Starting Quran data seeding...
✅ Added Surah 1: Al-Fatihah (7 ayahs)
✅ Added Surah 2: Al-Baqarah (286 ayahs)
...
✅ Successfully seeded 114 surahs!
```

This takes 2-5 minutes to complete.

---

## PART E: Test Everything

### STEP 16: Restart Development Server

1. **Stop the current server** (if running):
   - Go to Command Prompt with `npm run dev`
   - Press `Ctrl+C`
   - Type `Y` and press Enter

2. **Start server again:**
```cmd
cd C:\Basira_Project_V3.0\frontend
npm run dev
```

3. Open browser: `http://localhost:5173`

---

### STEP 17: Test User Registration

1. Go to Login page
2. Click **"Register"** tab
3. Enter:
   - **Name:** Test User
   - **Email:** test@basira.com
   - **Password:** Test123456
4. Click **"Register"**
5. You should be redirected to Home page
6. You should see your name in the sidebar! 🎉

---

### STEP 18: Test Lessons Page

1. Click **"Lessons"** in sidebar
2. You should see **114 Surahs** loaded! 🎉
3. Click on **"Al-Fatihah"** (first surah)
4. You should see **7 ayahs** with Arabic text
5. Click the **play button** on any ayah
6. Audio should play! 🎵

---

### STEP 19: Test Profile Page

1. Click **"Profile"** in sidebar
2. You should see:
   - Your name
   - Your email
   - Stats (will be 0 for now)
   - Edit profile button

---

### STEP 20: Verify Firebase Console

1. Go back to Firebase Console
2. Click **"Authentication"**
3. You should see your test user! ✅
4. Click **"Firestore Database"**
5. You should see:
   - `lessons` collection with 114 documents
   - `users` collection with 1 document (your user)

---

## ✅ Testing Checklist

Stage 2 is complete when:

- [ ] Firebase project created
- [ ] All services enabled (Auth, Firestore, Storage)
- [ ] Configuration added to .env.local
- [ ] Security rules updated
- [ ] Service account key downloaded
- [ ] Quran lessons seeded (114 surahs)
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can see user profile
- [ ] Lessons page shows 114 surahs
- [ ] Audio plays when clicking play button
- [ ] User name shows in sidebar
- [ ] Firebase Console shows data

---

## 🐛 Troubleshooting

### Problem: "Firebase config error"

**Solution:**
1. Check `.env.local` has correct values
2. Make sure no spaces around `=`
3. Restart dev server (`Ctrl+C`, then `npm run dev`)

---

### Problem: "Authentication failed"

**Solution:**
1. Check Firebase Console → Authentication is enabled
2. Check email/password is enabled
3. Try with different email
4. Check browser console (F12) for errors

---

### Problem: "Lessons not loading"

**Solution:**
1. Check seed script ran successfully
2. Go to Firebase Console → Firestore Database
3. Verify `lessons` collection exists
4. Check browser console for errors
5. Re-run seed script if needed

---

### Problem: "Audio not playing"

**Solution:**
1. Check internet connection
2. Try different browser
3. Check browser console for errors
4. Audio URLs should look like: `https://everyayah.com/data/Alafasy_128kbps/001001.mp3`

---

### Problem: "Permission denied"

**Solution:**
1. Check Firestore rules are published
2. Check Storage rules are published
3. Make sure user is logged in
4. Check browser console for specific permission error

---

### Problem: Seed script fails

**Solution:**
```cmd
cd C:\Basira_Project_V3.0\database\scripts
npm install firebase-admin axios
node seed-lessons.js
```

If still fails:
1. Check `serviceAccountKey.json` is in correct location
2. Check internet connection
3. Check Firebase Console for errors

---

## 📊 What's Working Now

### ✅ Now Working:
- User registration
- User login
- Session persistence
- User profiles
- Quran lessons from database
- Audio playback
- Navigation with authentication
- Protected routes

### ❌ Still Not Working (Coming in Stage 3):
- Voice recording storage
- AI transcription
- Feedback generation
- Progress tracking
- Real-time updates

---

## 🔒 Security Best Practices

### DO:
- ✅ Keep `serviceAccountKey.json` private
- ✅ Add `.env.local` to `.gitignore`
- ✅ Use environment variables
- ✅ Update security rules regularly

### DON'T:
- ❌ Share service account keys
- ❌ Commit `.env.local` to Git
- ❌ Use test mode rules in production
- ❌ Store secrets in code

---

## 💡 Understanding Firebase

### What is Firebase?
Backend services by Google:
- **Authentication** - User login system
- **Firestore** - NoSQL database
- **Storage** - File storage
- **Hosting** - Website hosting

### Why Firebase?
- ✅ Free tier (generous limits)
- ✅ Real-time updates
- ✅ Scalable
- ✅ No server management
- ✅ Built-in security

### Cost Expectations:
**Free tier includes:**
- 50,000 document reads/day
- 20,000 document writes/day
- 10 GB storage
- 360 MB/day downloads

**For 100 users:**
- Likely stay in free tier
- If exceeded: ~$1-5/month

---

## 📱 Free Quran APIs Used

### 1. AlQuran.cloud
**Purpose:** Quran text data  
**URL:** `https://api.alquran.cloud/v1`  
**Free:** Yes, unlimited  
**Docs:** [alquran.cloud/api](https://alquran.cloud/api)

**Example:**
```
GET https://api.alquran.cloud/v1/surah/1
Returns: Al-Fatihah with all ayahs
```

### 2. EveryAyah.com
**Purpose:** Audio recitations  
**URL:** `https://everyayah.com/data/{reciter}/{surah}{ayah}.mp3`  
**Free:** Yes, unlimited  
**Reciters:** 100+ available

**Example:**
```
https://everyayah.com/data/Alafasy_128kbps/001001.mp3
Returns: Audio of Surah 1, Ayah 1 by Sheikh Mishary Alafasy
```

---

## 🎓 Database Structure

### Collections Created:

**`users`** - User profiles
```javascript
{
  uid: "user123",
  email: "user@example.com",
  displayName: "John Doe",
  createdAt: Timestamp,
  stats: { totalRecordings: 0, averageScore: 0 }
}
```

**`lessons`** - Quran surahs
```javascript
{
  surahNumber: 1,
  surahName: "الفاتحة",
  surahNameEn: "Al-Fatihah",
  ayahs: [
    {
      number: 1,
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      textEn: "In the name of Allah...",
      audioURL: "https://..."
    }
  ]
}
```

**`recordings`** - Voice recordings (Stage 3)
**`progress`** - User progress (Stage 3)

---

## 🔄 Login Flow Explained

```
1. User enters email + password
   ↓
2. Frontend calls Firebase Auth
   ↓
3. Firebase verifies credentials
   ↓
4. Returns user token
   ↓
5. Frontend stores token in localStorage
   ↓
6. Get user data from Firestore
   ↓
7. Update AuthContext state
   ↓
8. Redirect to home page
   ↓
9. Sidebar shows user name
```

---

## 🎉 Success!

You now have:
- ✅ Working authentication system
- ✅ Database with 114 Quran surahs
- ✅ User profiles
- ✅ Audio playback
- ✅ Protected routes
- ✅ Real backend infrastructure

---

## 📝 Notes for Next Stage

### What We Have:
- ✅ Complete UI (Stage 1)
- ✅ User authentication
- ✅ Database with Quran data
- ✅ Audio playback
- ✅ User profiles

### What We Need Next (Stage 3):
- 🤖 AI speech recognition
- 🎤 Voice recording
- 📊 Feedback generation
- 📈 Progress tracking
- 💾 Recording storage

---

## 🚀 Ready for Stage 3?

**Before moving to Stage 3:**
- [ ] All Stage 2 tests pass
- [ ] Can register and login
- [ ] Lessons load correctly
- [ ] Audio plays properly
- [ ] No errors in Firebase Console
- [ ] Understand how authentication works

**Then proceed to:**  
📖 **STAGE_3_AI.md** - Add AI features!

---

**Version:** 3.0  
**Stage:** 2 of 3  
**Previous:** STAGE_1_FRONTEND.md  
**Next:** STAGE_3_AI.md  
**Estimated Time:** 2-3 hours
