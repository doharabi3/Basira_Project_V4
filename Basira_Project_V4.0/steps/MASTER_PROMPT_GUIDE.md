# 🎯 MASTER PROMPT GUIDE - How to Build BASIRA in Stages

## 📚 Overview

This document explains how to use the three stage prompts to build the complete BASIRA project with AI assistance.

---

## 🎨 What You Have

### **Documentation Files:**
1. ✅ **README.md** - Project overview and setup guide
2. ✅ **DOCUMENTATION_INDEX.md** - Complete package guide
3. ✅ **PROJECT_STRUCTURE.md** - File location reference
4. ✅ **PROJECT_CONTEXT.md** - Deep technical context
5. ✅ **STAGE_1_FRONTEND.md** - Frontend building guide
6. ✅ **STAGE_2_FIREBASE.md** - Firebase integration guide
7. ✅ **STAGE_3_AI.md** - AI integration guide
8. ✅ **create_basira_folders.py** - Folder creation script

### **Prompt Files (NEW!):**
9. ✅ **PROMPT_STAGE_1.md** - Generate all frontend code
10. ✅ **PROMPT_STAGE_2.md** - Generate all Firebase code
11. ✅ **PROMPT_STAGE_3.md** - Generate all AI code

---

## 🚀 How to Use the Prompts

### **Step-by-Step Workflow:**

```
┌─────────────────────────────────────────────────────┐
│  PREPARATION (One Time)                             │
├─────────────────────────────────────────────────────┤
│  1. Download all documentation files                │
│  2. Read README.md                                  │
│  3. Read DOCUMENTATION_INDEX.md                     │
│  4. Run create_basira_folders.py                    │
│  5. Install Python and Node.js                      │
└─────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 1: Frontend (2-3 hours)                      │
├─────────────────────────────────────────────────────┤
│  1. Open new Claude chat                            │
│  2. Copy entire PROMPT_STAGE_1.md                   │
│  3. Paste into chat                                 │
│  4. Wait for Claude to create 29 files              │
│  5. Download each file                              │
│  6. Place files in correct locations                │
│  7. Run: npm install                                │
│  8. Run: npm run dev                                │
│  9. Test all pages work                             │
│  10. Refer to STAGE_1_FRONTEND.md for details       │
└─────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 2: Firebase (2-3 hours)                      │
├─────────────────────────────────────────────────────┤
│  1. Create Firebase project (follow guide)          │
│  2. Open new Claude chat                            │
│  3. Copy entire PROMPT_STAGE_2.md                   │
│  4. Paste into chat                                 │
│  5. Wait for Claude to create 13 files              │
│  6. Download each file                              │
│  7. Place files in correct locations                │
│  8. Configure Firebase settings                     │
│  9. Run seed script                                 │
│  10. Test authentication and data                   │
│  11. Refer to STAGE_2_FIREBASE.md for details       │
└─────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────┐
│  STAGE 3: AI Service (2-3 hours)                    │
├─────────────────────────────────────────────────────┤
│  1. Open new Claude chat                            │
│  2. Copy entire PROMPT_STAGE_3.md                   │
│  3. Paste into chat                                 │
│  4. Wait for Claude to create 14 files              │
│  5. Download each file                              │
│  6. Place files in correct locations                │
│  7. Run: pip install -r requirements.txt            │
│  8. Download Whisper model                          │
│  9. Run: python app.py                              │
│  10. Test recording and feedback                    │
│  11. Refer to STAGE_3_AI.md for details             │
└─────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────┐
│  COMPLETION ✨                                       │
├─────────────────────────────────────────────────────┤
│  • Test entire application                          │
│  • Fix any bugs                                     │
│  • Deploy (optional)                                │
│  • Share with users!                                │
└─────────────────────────────────────────────────────┘
```

---

## 📋 Detailed Instructions for Each Stage

### **🎨 STAGE 1: Frontend Development**

**Before Starting:**
- [ ] Read STAGE_1_FRONTEND.md completely
- [ ] Folders created (create_basira_folders.py)
- [ ] Node.js installed

**Steps:**

1. **Open PROMPT_STAGE_1.md**
2. **Copy EVERYTHING** between the "---" markers (entire prompt)
3. **Open a NEW Claude chat** (fresh conversation)
4. **Paste the prompt** and send
5. **Wait for Claude** to create files (takes 5-10 minutes)
6. **Download each file** Claude provides:
   - Click each artifact
   - Save to desktop temporarily
7. **Move files** to correct locations:
   - Read location comment at top of each file
   - Example: `// Location: C:\Basira_Project_V3.0\frontend\src\App.tsx`
   - Move file to that exact path
8. **Install dependencies:**
   ```cmd
   cd C:\Basira_Project_V3.0\frontend
   npm install
   ```
9. **Run development server:**
   ```cmd
   npm run dev
   ```
10. **Test in browser:** http://localhost:5173

**Expected Result:**
- Website loads without errors
- All 10 pages work
- Navigation functions
- Professional design

**If Problems:** Check STAGE_1_FRONTEND.md Troubleshooting section

---

### **🔐 STAGE 2: Firebase & Database**

**Before Starting:**
- [ ] Stage 1 complete and working
- [ ] Google account ready
- [ ] Read STAGE_2_FIREBASE.md

**Steps:**

1. **Create Firebase project first:**
   - Go to console.firebase.google.com
   - Follow steps in STAGE_2_FIREBASE.md (Part A & B)
   - Enable Authentication, Firestore, Storage
   - Copy configuration values

2. **Open PROMPT_STAGE_2.md**
3. **Copy entire prompt**
4. **Open NEW Claude chat**
5. **Paste and send**
6. **Download all 13 files** Claude creates
7. **Move files to correct locations**
8. **Update .env.local** with Firebase config
9. **Install Firebase CLI:**
   ```cmd
   npm install -g firebase-tools
   firebase login
   ```
10. **Run seed script:**
    ```cmd
    cd C:\Basira_Project_V3.0\database\scripts
    npm install firebase-admin axios
    node seed-lessons.js
    ```
11. **Test authentication:**
    - Register new user
    - Login
    - Check Firebase Console

**Expected Result:**
- Users can register/login
- 114 Quran surahs in database
- Audio plays
- User profiles work

**If Problems:** Check STAGE_2_FIREBASE.md Troubleshooting section

---

### **🤖 STAGE 3: AI Integration**

**Before Starting:**
- [ ] Stage 1 & 2 complete
- [ ] Python 3.11+ installed
- [ ] Read STAGE_3_AI.md

**Steps:**

1. **Open PROMPT_STAGE_3.md**
2. **Copy entire prompt**
3. **Open NEW Claude chat**
4. **Paste and send**
5. **Download all 14 files** Claude creates
6. **Move files to correct locations**
7. **Install Python packages:**
   ```cmd
   cd C:\Basira_Project_V3.0\ai-service
   pip install -r requirements.txt
   ```
8. **Download Whisper model:**
   ```cmd
   python -c "import whisper; whisper.load_model('base')"
   ```
   (Downloads ~150MB, wait for completion)
9. **Run AI service:**
   ```cmd
   python app.py
   ```
10. **Test recording flow:**
    - Go to Recording page
    - Record voice
    - Submit for analysis
    - Wait for feedback (~20-30s)
    - Check results

**Expected Result:**
- Can record audio
- AI transcribes correctly
- Feedback generates
- Score appears
- Complete platform functional!

**If Problems:** Check STAGE_3_AI.md Troubleshooting section

---

## 💡 Tips for Success

### **General Tips:**

1. **One Stage at a Time**
   - Complete Stage 1 fully before Stage 2
   - Don't mix stages
   - Test thoroughly after each stage

2. **Use Fresh Chat Sessions**
   - Each stage = new Claude chat
   - Don't continue old conversations
   - Prompts are self-contained

3. **Read Location Comments**
   - Every file has `// Location:` or `# Location:` comment
   - This tells you EXACTLY where to put it
   - Don't guess - follow the comment

4. **Keep Documentation Open**
   - Have STAGE guide open while working
   - Reference PROJECT_STRUCTURE.md for locations
   - Check TROUBLESHOOTING sections

5. **Test Frequently**
   - After placing each file
   - After installing dependencies
   - Before moving to next stage

### **For Team Leaders:**

1. **Assign Roles:**
   - Person A: Stage 1 (Frontend)
   - Person B: Stage 2 (Firebase)
   - Person C: Stage 3 (AI)
   - Person D: Testing

2. **Work in Sequence:**
   - Stage 1 must complete first
   - Then Stage 2 can start
   - Then Stage 3 can start

3. **Communication:**
   - Share progress
   - Help each other with errors
   - Document any issues found

### **For Beginners:**

1. **Don't Panic:**
   - Errors are normal
   - Read error messages carefully
   - Check Troubleshooting sections

2. **Copy-Paste is OK:**
   - Commands can be copied exactly
   - No need to understand everything
   - Learning happens by doing

3. **Ask Questions:**
   - In Troubleshooting sections
   - From team members
   - In new Claude chat with context

---

## 🔄 What If Something Goes Wrong?

### **Wrong File Location:**
- Check location comment in file
- Compare with PROJECT_STRUCTURE.md
- Move file to correct location
- Restart dev server

### **Missing Dependencies:**
```cmd
cd C:\Basira_Project_V3.0\frontend
npm install

cd ..\ai-service
pip install -r requirements.txt
```

### **Port Already in Use:**
```cmd
# Close all terminals
# Or change port in vite.config.ts
```

### **Firebase Config Error:**
- Check .env.local has correct values
- No spaces around = sign
- Values in quotes if they have special chars

### **AI Service Not Starting:**
```cmd
pip install --upgrade openai-whisper torch
python -c "import whisper; print('OK')"
```

### **Need to Start Over:**
1. Delete everything in `C:\Basira_Project_V3.0`
2. Re-run `create_basira_folders.py`
3. Start from Stage 1 again

---

## 📊 Progress Tracking

Use this checklist:

### **Preparation:**
- [ ] All documentation downloaded
- [ ] create_basira_folders.py run successfully
- [ ] Python installed (3.11+)
- [ ] Node.js installed (18+)
- [ ] VS Code installed (optional)

### **Stage 1 - Frontend:**
- [ ] PROMPT_STAGE_1.md used in Claude chat
- [ ] All 29 files downloaded
- [ ] All files in correct locations
- [ ] npm install completed
- [ ] npm run dev works
- [ ] All pages load
- [ ] No console errors

### **Stage 2 - Firebase:**
- [ ] Firebase project created
- [ ] PROMPT_STAGE_2.md used in Claude chat
- [ ] All 13 files downloaded
- [ ] All files in correct locations
- [ ] Firebase configured
- [ ] Seed script run successfully
- [ ] Can register/login
- [ ] Lessons load
- [ ] Audio plays

### **Stage 3 - AI:**
- [ ] PROMPT_STAGE_3.md used in Claude chat
- [ ] All 14 files downloaded
- [ ] All files in correct locations
- [ ] Python packages installed
- [ ] Whisper model downloaded
- [ ] AI service runs
- [ ] Can record audio
- [ ] Transcription works
- [ ] Feedback generates
- [ ] Score appears

### **Completion:**
- [ ] All stages complete
- [ ] All features tested
- [ ] No errors
- [ ] Ready for users
- [ ] Consider deployment

---

## 🎯 Expected Timeline

### **For One Person:**
- Preparation: 30 minutes
- Stage 1: 2-3 hours
- Stage 2: 2-3 hours  
- Stage 3: 2-3 hours
- **Total: 7-10 hours**

### **For Team of 3:**
- Preparation: 30 minutes
- Stages (parallel after Stage 1): 2-3 hours each
- Integration & testing: 1-2 hours
- **Total: 6-8 hours**

---

## 📚 Reference Guide

### **When You Need:**

**File locations?**
→ Check PROJECT_STRUCTURE.md

**Setup instructions?**
→ Check relevant STAGE_X_FIREBASE.md

**Technical details?**
→ Check PROJECT_CONTEXT.md

**Error solutions?**
→ Check STAGE guide Troubleshooting section

**Overview?**
→ Check README.md or DOCUMENTATION_INDEX.md

**New Claude chat help?**
→ Give it PROJECT_CONTEXT.md

---

## ✨ Pro Tips

1. **Save Prompts Locally:**
   - Keep PROMPT_STAGE_X.md files
   - You can reuse them
   - Modify if needed

2. **Use Multiple Claude Chats:**
   - One chat per stage
   - Keep them open for reference
   - Can ask follow-up questions

3. **Document Your Changes:**
   - If you modify code
   - Note what you changed
   - Why you changed it

4. **Backup Often:**
   - Copy entire project folder
   - Before major changes
   - After each working stage

5. **Share with Team:**
   - These prompts
   - Your notes
   - Solutions you found

---

## 🎉 You're Ready!

### **Next Steps:**

1. **Read this guide completely** ✓
2. **Prepare your environment** (install software)
3. **Open PROMPT_STAGE_1.md**
4. **Start building!**

### **Remember:**
- Take breaks between stages
- Test thoroughly
- Don't rush
- Ask for help when needed
- Celebrate small wins! 🎊

---

## 📞 Quick Reference Commands

### **Stage 1:**
```cmd
cd C:\Basira_Project_V3.0\frontend
npm install
npm run dev
```

### **Stage 2:**
```cmd
firebase login
firebase init
cd database\scripts
node seed-lessons.js
```

### **Stage 3:**
```cmd
cd C:\Basira_Project_V3.0\ai-service
pip install -r requirements.txt
python app.py
```

---

**Good luck building BASIRA! May Allah accept your efforts! 🤲**

---

**Version:** 3.0  
**Last Updated:** November 2024  
**Total Files:** 56 code files across 3 stages  
**Total Documentation:** 11 guide files  
**Total Time:** 6-10 hours
