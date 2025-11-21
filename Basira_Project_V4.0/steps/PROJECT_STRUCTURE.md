# 📁 BASIRA Project Structure - Complete File Map

## 🎯 Purpose

This document shows **exactly where** each file should be placed in your project.

Every code file you download will have a comment at the top like:
```
// Location: C:\Basira_Project_V3.0\frontend\src\App.tsx
```

Use this as your reference guide!

---

## 🗂️ Complete Structure

```
C:\Basira_Project_V3.0\
│
├── 📄 README.md                          ← Main documentation (you're reading related file)
├── 📄 PROJECT_STRUCTURE.md               ← This file
├── 📄 PROJECT_CONTEXT.md                 ← For AI assistants and new team members
├── 📄 STAGE_1_FRONTEND.md                ← Stage 1 guide
├── 📄 STAGE_2_FIREBASE.md                ← Stage 2 guide
├── 📄 STAGE_3_AI.md                      ← Stage 3 guide
├── 📄 .gitignore                         ← Git configuration (optional)
│
├── 📂 frontend\                          ← Website code (React/TypeScript)
│   ├── 📂 public\                        ← Static files
│   │   └── (empty for now)
│   │
│   ├── 📂 src\                           ← Source code
│   │   │
│   │   ├── 📂 components\                ← Reusable UI components
│   │   │   ├── ErrorBoundary.tsx         ← Error handling wrapper
│   │   │   ├── LoadingSpinner.tsx        ← Loading animation
│   │   │   ├── ProtectedRoute.tsx        ← Auth protection for routes
│   │   │   └── Toaster.tsx               ← Notification system
│   │   │
│   │   ├── 📂 context\                   ← Global state management
│   │   │   └── AuthContext.tsx           ← User authentication state
│   │   │
│   │   ├── 📂 layouts\                   ← Page layouts
│   │   │   └── MainLayout.tsx            ← Main app layout with sidebar
│   │   │
│   │   ├── 📂 lib\                       ← External integrations
│   │   │   └── firebase.ts               ← Firebase configuration
│   │   │
│   │   ├── 📂 routes\                    ← All page components
│   │   │   ├── HomePage.tsx              ← Dashboard/Home page
│   │   │   ├── LoginPage.tsx             ← Login/Register page
│   │   │   ├── ProfilePage.tsx           ← User profile page
│   │   │   ├── LessonsPage.tsx           ← Quran lessons list
│   │   │   ├── RecordingPage.tsx         ← Voice recording page
│   │   │   ├── FeedbackPage.tsx          ← AI feedback display
│   │   │   ├── ProgressPage.tsx          ← Progress tracking
│   │   │   ├── SettingsPage.tsx          ← User settings
│   │   │   ├── LiveSessionPage.tsx       ← Live practice sessions
│   │   │   └── PalestinePage.tsx         ← Palestine support page
│   │   │
│   │   ├── 📂 types\                     ← TypeScript type definitions
│   │   │   └── index.ts                  ← All type definitions
│   │   │
│   │   ├── 📄 App.tsx                    ← Main app component
│   │   ├── 📄 main.tsx                   ← App entry point
│   │   └── 📄 index.css                  ← Global styles
│   │
│   ├── 📄 index.html                     ← HTML template
│   ├── 📄 package.json                   ← Node.js dependencies
│   ├── 📄 package-lock.json              ← Dependency lock file
│   ├── 📄 vite.config.ts                 ← Vite build configuration
│   ├── 📄 tsconfig.json                  ← TypeScript configuration
│   ├── 📄 tsconfig.node.json             ← TypeScript for Node
│   ├── 📄 tailwind.config.js             ← Tailwind CSS configuration
│   ├── 📄 postcss.config.js              ← PostCSS configuration
│   ├── 📄 .env.local                     ← Environment variables (create in Stage 2)
│   └── 📄 .env.template                  ← Environment template
│
├── 📂 functions\                         ← Firebase Cloud Functions
│   ├── 📂 src\                           ← Function source code
│   │   │
│   │   ├── 📂 api\                       ← API endpoints
│   │   │   └── (empty for now)
│   │   │
│   │   ├── 📂 triggers\                  ← Event triggers
│   │   │   └── (empty for now)
│   │   │
│   │   ├── 📂 types\                     ← TypeScript types
│   │   │   └── (empty for now)
│   │   │
│   │   └── 📄 index.ts                   ← Main functions file
│   │
│   ├── 📄 package.json                   ← Dependencies
│   ├── 📄 tsconfig.json                  ← TypeScript config
│   └── 📄 .eslintrc.js                   ← Linting rules
│
├── 📂 ai-service\                        ← Python AI service
│   │
│   ├── 📂 services\                      ← Core AI logic
│   │   ├── __init__.py                   ← Python package marker
│   │   ├── speech_processor.py           ← Speech-to-text processing
│   │   ├── quran_api.py                  ← Quran API integration
│   │   └── comparator.py                 ← Text comparison engine
│   │
│   ├── 📂 utils\                         ← Helper utilities
│   │   ├── __init__.py                   ← Python package marker
│   │   └── helpers.py                    ← Helper functions
│   │
│   ├── 📂 templates\                     ← HTML templates (if needed)
│   │   └── (empty for now)
│   │
│   ├── 📄 app.py                         ← Main Flask application
│   ├── 📄 requirements.txt               ← Python dependencies
│   ├── 📄 .env.template                  ← Environment template
│   ├── 📄 Dockerfile                     ← Docker configuration (optional)
│   └── 📄 .dockerignore                  ← Docker ignore file (optional)
│
├── 📂 database\                          ← Database scripts and rules
│   │
│   ├── 📂 scripts\                       ← Setup and seed scripts
│   │   └── seed-lessons.js               ← Populate Quran lessons
│   │
│   └── 📂 rules\                         ← Security rules
│       ├── firestore.rules               ← Firestore security rules
│       └── storage.rules                 ← Storage security rules
│
└── 📂 docs\                              ← Additional documentation
    └── (optional - for diagrams, etc.)
```

---

## 📊 File Count by Category

| Category | File Count | Purpose |
|----------|-----------|---------|
| **Frontend** | ~35 files | Website UI and logic |
| **Functions** | ~5 files | Backend serverless functions |
| **AI Service** | ~8 files | AI processing service |
| **Database** | ~3 files | Database setup and rules |
| **Documentation** | ~6 files | Setup guides and context |
| **Configuration** | ~15 files | Build and environment settings |
| **TOTAL** | ~72 files | Complete project |

---

## 🎯 Quick Reference by Stage

### Stage 1: Frontend Files Only
You only need these folders:
```
C:\Basira_Project_V3.0\frontend\
├── public\
├── src\
│   ├── components\
│   ├── context\
│   ├── layouts\
│   ├── lib\
│   ├── routes\
│   └── types\
└── [config files]
```

### Stage 2: Add Functions & Database
Add these folders:
```
C:\Basira_Project_V3.0\
├── functions\
│   └── src\
└── database\
    ├── scripts\
    └── rules\
```

### Stage 3: Add AI Service
Add this folder:
```
C:\Basira_Project_V3.0\
└── ai-service\
    ├── services\
    └── utils\
```

---

## 📝 File Naming Conventions

### Frontend Files:
- **Components:** `PascalCase.tsx` (e.g., `LoadingSpinner.tsx`)
- **Pages:** `PascalCase.tsx` with "Page" suffix (e.g., `HomePage.tsx`)
- **Config:** `lowercase.config.js` (e.g., `vite.config.ts`)
- **Styles:** `lowercase.css` (e.g., `index.css`)

### Backend Files:
- **Python:** `lowercase_with_underscores.py` (e.g., `speech_processor.py`)
- **JavaScript:** `camelCase.ts` or `kebab-case.js`

### Documentation:
- **Guides:** `UPPERCASE_WITH_UNDERSCORES.md` (e.g., `STAGE_1_FRONTEND.md`)

---

## 🔍 How to Use This Document

### When Downloading Files:

1. **Look at the top of each code file** - it will show the path:
   ```typescript
   // Location: C:\Basira_Project_V3.0\frontend\src\App.tsx
   ```

2. **Find the same path in this document** to understand the file's purpose

3. **Copy the file to that exact location**

### When Looking for a File:

1. **Search this document** (Ctrl+F) for the filename
2. **See the full path** in the structure above
3. **Navigate to that folder** and place/check the file

### When Understanding the Project:

1. **Read the folder descriptions** (comments after folder names)
2. **See which files work together** (files in same folder are related)
3. **Understand the flow:** Frontend → Functions → AI Service → Database

---

## 🚀 Quick Setup Checklist

### Before You Start:
- [ ] Run `create_basira_folders.py` to create all folders
- [ ] Verify all folders exist in `C:\Basira_Project_V3.0`
- [ ] Have this document open for reference

### For Each Code File:
- [ ] Download the file
- [ ] Check the location comment at the top
- [ ] Find that location in this document
- [ ] Copy file to correct folder
- [ ] Verify filename matches exactly

### After All Files Copied:
- [ ] Check each folder has the right files
- [ ] No files in wrong locations
- [ ] All required files present
- [ ] Ready to start Stage 1

---

## ⚠️ Common Mistakes to Avoid

### ❌ Wrong:
```
C:\Basira_Project_V3.0\App.tsx                    ← Wrong! Missing "frontend/src"
C:\Basira_Project_V3.0\frontend\App.tsx           ← Wrong! Missing "src"
C:\Basira_Project_V3.0\frontend\src\routes\App.tsx ← Wrong! Not in routes
```

### ✅ Correct:
```
C:\Basira_Project_V3.0\frontend\src\App.tsx       ← Correct!
```

### Tips:
1. **Always use the full path** from the location comment
2. **Check capitalization** - `App.tsx` ≠ `app.tsx`
3. **Verify folder exists** before copying file
4. **Don't rename files** - keep exact names

---

## 🔧 Troubleshooting

### Problem: "Can't find where file goes"
**Solution:** 
1. Look at location comment in the file
2. Search this document for that path
3. If still unclear, file goes in the folder matching its category:
   - `.tsx` files → `frontend/src/`
   - `.py` files → `ai-service/`
   - `.md` files → root or `docs/`

### Problem: "Folder doesn't exist"
**Solution:**
1. Re-run `create_basira_folders.py`
2. Or create folder manually in Windows Explorer

### Problem: "Too many files, confused"
**Solution:**
1. Start with Stage 1 files only (frontend folder)
2. Add Stage 2 files later (functions, database)
3. Add Stage 3 files last (ai-service)

---

## 📚 Related Documents

- **README.md** - Main setup guide
- **PROJECT_CONTEXT.md** - Complete project explanation
- **STAGE_1_FRONTEND.md** - Build the website
- **STAGE_2_FIREBASE.md** - Add database
- **STAGE_3_AI.md** - Add AI features

---

## ✅ Final Checklist

After placing all files, verify:

### Frontend (Stage 1):
- [ ] All 10 page files in `src/routes/`
- [ ] All 4 component files in `src/components/`
- [ ] `AuthContext.tsx` in `src/context/`
- [ ] `MainLayout.tsx` in `src/layouts/`
- [ ] `firebase.ts` in `src/lib/`
- [ ] `App.tsx` and `main.tsx` in `src/`
- [ ] Config files in `frontend/` root

### Functions (Stage 2):
- [ ] `index.ts` in `functions/src/`
- [ ] Config files in `functions/` root

### AI Service (Stage 3):
- [ ] 3 service files in `ai-service/services/`
- [ ] Helper files in `ai-service/utils/`
- [ ] `app.py` in `ai-service/` root
- [ ] `requirements.txt` in `ai-service/` root

### Database (Stage 2):
- [ ] `seed-lessons.js` in `database/scripts/`
- [ ] Rule files in `database/rules/`

---

**Ready to place files? Remember: Check location comment → Find in this doc → Copy to folder!** 📁

---

**Version:** 3.0  
**Last Updated:** November 2024  
**Next:** Read STAGE_1_FRONTEND.md to start building!
