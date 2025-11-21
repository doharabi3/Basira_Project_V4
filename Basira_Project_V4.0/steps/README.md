# 🌙 BASIRA - Quran Learning Platform V3.0

## 📖 Complete Setup Guide for Your Team

---

## 🎯 What is BASIRA?

BASIRA is an AI-powered web application that helps Muslims learn and memorize the Quran with:
- 📱 Modern, easy-to-use interface
- 🎤 Voice recording and feedback
- 📊 Progress tracking
- 🤖 AI-powered pronunciation correction
- 🎵 Audio playback of correct recitation

---

## 📋 Table of Contents

1. [Prerequisites - What to Download](#prerequisites)
2. [Step 1: Create Folder Structure](#step-1-create-folder-structure)
3. [Step 2: Download & Install Tools](#step-2-download-install-tools)
4. [Step 3: Install Project Libraries](#step-3-install-libraries)
5. [Stage 1: Build Frontend](#stage-1-frontend)
6. [Stage 2: Add Firebase & Database](#stage-2-firebase)
7. [Stage 3: Add AI Features](#stage-3-ai)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites - What to Download {#prerequisites}

### ✅ Required Software

| Software | What It Does | Download Link |
|----------|-------------|---------------|
| **Python 3.11+** | Runs AI and automation scripts | [Download](https://www.python.org/downloads/) |
| **Node.js 18+** | Runs the website | [Download](https://nodejs.org/en/download/) |
| **VS Code** | Code editor (optional but recommended) | [Download](https://code.visualstudio.com/download) |
| **Git** | Version control (optional) | [Download](https://git-scm.com/downloads) |

### 📝 Installation Notes

**For Python:**
- ✅ Check "Add Python to PATH" during installation
- ✅ Choose "Install for all users"

**For Node.js:**
- ✅ Use default settings
- ✅ Check "Automatically install necessary tools"

**For VS Code:**
- ✅ Check "Add to PATH"
- ✅ Check "Create desktop icon"

---

## 📂 Step 1: Create Folder Structure {#step-1-create-folder-structure}

### Method 1: Automatic (Recommended)

1. **Download** the file: `create_basira_folders.py`
2. **Save** it anywhere (Desktop is fine)
3. **Double-click** the file
4. **Wait** for "SUCCESS!" message
5. **Done!** Your folders are at `C:\Basira_Project_V3.0`

### Method 2: Manual

If the Python script doesn't work, create folders manually:

```
C:\Basira_Project_V3.0\
├── frontend\
│   ├── public\
│   └── src\
│       ├── components\
│       ├── context\
│       ├── layouts\
│       ├── lib\
│       ├── routes\
│       └── types\
├── functions\
│   └── src\
│       ├── api\
│       ├── triggers\
│       └── types\
├── ai-service\
│   ├── services\
│   ├── utils\
│   └── templates\
├── database\
│   ├── scripts\
│   └── rules\
└── docs\
```

---

## 🔨 Step 2: Download & Install Tools {#step-2-download-install-tools}

### 2.1 Install Python

1. Go to [python.org/downloads](https://www.python.org/downloads/)
2. Click **"Download Python 3.11.x"**
3. Run the installer
4. ✅ **IMPORTANT:** Check "Add Python to PATH"
5. Click "Install Now"
6. Wait for completion

**Verify Installation:**
```cmd
python --version
```
Should show: `Python 3.11.x`

### 2.2 Install Node.js

1. Go to [nodejs.org](https://nodejs.org/en/download/)
2. Download **LTS version** (18.x or higher)
3. Run the installer
4. Use default settings
5. Click "Next" until done

**Verify Installation:**
```cmd
node --version
npm --version
```
Should show versions like `v18.x.x` and `9.x.x`

### 2.3 Install VS Code (Optional)

1. Go to [code.visualstudio.com](https://code.visualstudio.com/download)
2. Download Windows version
3. Run installer
4. Check all options:
   - ✅ Add "Open with Code" to context menu
   - ✅ Add to PATH
5. Click "Next" until done

---

## 📚 Step 3: Install Libraries {#step-3-install-libraries}

### 3.1 Install Frontend Libraries

1. Open **Command Prompt** (cmd)
2. Go to frontend folder:
   ```cmd
   cd C:\Basira_Project_V3.0\frontend
   ```
3. Install libraries (this takes 5-10 minutes):
   ```cmd
   npm install
   ```
4. Wait for "added XXX packages" message

### 3.2 Install AI Service Libraries

1. In Command Prompt, go to ai-service folder:
   ```cmd
   cd C:\Basira_Project_V3.0\ai-service
   ```
2. Install Python libraries:
   ```cmd
   pip install -r requirements.txt
   ```
3. Wait for completion

### 3.3 Install Firebase Functions Libraries

1. In Command Prompt, go to functions folder:
   ```cmd
   cd C:\Basira_Project_V3.0\functions
   ```
2. Install libraries:
   ```cmd
   npm install
   ```
3. Wait for completion

---

## 🎨 Stage 1: Build Frontend {#stage-1-frontend}

**Goal:** Create a working website with all pages

**Time:** 2-3 hours

**What You'll Do:**
1. Download all frontend code files
2. Copy files to correct folders
3. Configure settings
4. Run the website locally
5. Test all pages

**📖 Follow:** `STAGE_1_FRONTEND.md` for detailed steps

**Expected Result:**
- Website runs at `http://localhost:5173`
- All 10 pages are working
- You can navigate between pages
- Design is professional and beautiful

---

## 🔐 Stage 2: Add Firebase & Database {#stage-2-firebase}

**Goal:** Add user login, database, and storage

**Time:** 2-3 hours

**What You'll Do:**
1. Create Firebase project (free account)
2. Enable Authentication
3. Setup Firestore Database
4. Setup Firebase Storage
5. Add Quran lessons to database
6. Connect website to Firebase

**📖 Follow:** `STAGE_2_FIREBASE.md` for detailed steps

**Expected Result:**
- Users can register and login
- User data saves to database
- Quran lessons load from database
- Audio files play correctly

---

## 🤖 Stage 3: Add AI Features {#stage-3-ai}

**Goal:** Add voice recording and AI feedback

**Time:** 2-3 hours

**What You'll Do:**
1. Setup speech recognition
2. Connect to free speech-to-text API
3. Build text comparison system
4. Create feedback generation
5. Test with real recordings

**📖 Follow:** `STAGE_3_AI.md` for detailed steps

**Expected Result:**
- Users can record their voice
- AI transcribes the recording
- System compares with correct text
- User gets detailed feedback and score

---

## 🐛 Troubleshooting {#troubleshooting}

### Problem: "Python is not recognized"
**Solution:**
1. Reinstall Python
2. ✅ Check "Add Python to PATH"
3. Restart Command Prompt

### Problem: "npm is not recognized"
**Solution:**
1. Reinstall Node.js
2. Use default settings
3. Restart Command Prompt

### Problem: "Cannot find module"
**Solution:**
```cmd
cd C:\Basira_Project_V3.0\frontend
npm install
```

### Problem: "Port 5173 is already in use"
**Solution:**
1. Close any running terminal windows
2. Or change port in `vite.config.ts`

### Problem: Website shows blank page
**Solution:**
1. Check browser console (F12)
2. Look for errors in red
3. Make sure all files are in correct folders (check PROJECT_STRUCTURE.md)

### Problem: "Access denied" or "Permission error"
**Solution:**
1. Right-click Command Prompt
2. Choose "Run as administrator"
3. Try command again

---

## 📱 Project Structure Reference

See `PROJECT_STRUCTURE.md` for complete file locations.

Each code file has a comment at the top showing where it goes:
```typescript
// Location: C:\Basira_Project_V3.0\frontend\src\App.tsx
```

---

## 🎓 Learning Resources

### For the Team:
- **React Tutorial:** [reactjs.org/tutorial](https://reactjs.org/tutorial/tutorial.html)
- **TypeScript Basics:** [typescriptlang.org/docs](https://www.typescriptlang.org/docs/)
- **Firebase Guide:** [firebase.google.com/docs](https://firebase.google.com/docs/)

### For AI Understanding:
- Read `PROJECT_CONTEXT.md` - explains everything for new team members or AI assistants

---

## ✅ Success Checklist

After each stage, check these:

### Stage 1 - Frontend ✓
- [ ] Website runs without errors
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Design looks professional
- [ ] No console errors (F12 in browser)

### Stage 2 - Firebase ✓
- [ ] Users can register
- [ ] Users can login
- [ ] Profile page shows user info
- [ ] Lessons load from database
- [ ] Audio files play

### Stage 3 - AI ✓
- [ ] Recording button works
- [ ] Audio uploads successfully
- [ ] Transcription completes
- [ ] Feedback appears
- [ ] Score is reasonable (0-100)

---

## 📞 Getting Help

If you're stuck:

1. **Check the error message** - it usually tells you what's wrong
2. **Read the stage guide** - step-by-step instructions
3. **Check PROJECT_STRUCTURE.md** - make sure files are in right place
4. **Restart everything** - close all terminals and try again
5. **Ask for help** - share the error message with your team lead

---

## 🎉 What's Next?

After completing all 3 stages:

1. **Test thoroughly** - try all features
2. **Get user feedback** - let others try it
3. **Fix bugs** - improve based on feedback
4. **Deploy online** - make it accessible to everyone
5. **Add features** - enhance over time

---

## 📊 Project Statistics

- **Total Files:** ~50 code files
- **Lines of Code:** ~5,000+ lines
- **Technologies:** React, TypeScript, Firebase, Python, AI
- **Setup Time:** 6-9 hours total (spread over 3 stages)
- **Skill Level:** Beginner-friendly with copy-paste approach

---

## 🤲 Final Words

This project helps Muslims learn Quran with modern technology.

May Allah accept this work and make it beneficial for the Ummah.

**Bismillah - Let's start building!** 🚀

---

## 📄 File Reference

| File | Purpose |
|------|---------|
| `README.md` | This file - main guide |
| `PROJECT_STRUCTURE.md` | Shows where each file goes |
| `PROJECT_CONTEXT.md` | For AI/new team members |
| `STAGE_1_FRONTEND.md` | Build the website |
| `STAGE_2_FIREBASE.md` | Add database and login |
| `STAGE_3_AI.md` | Add AI features |
| `create_basira_folders.py` | Creates all folders automatically |

---

**Version:** 3.0  
**Last Updated:** November 2024  
**For:** Windows 11  
**License:** Open Source for Muslim Community

---

**Ready? Start with Stage 1!** 📖 Open `STAGE_1_FRONTEND.md`
