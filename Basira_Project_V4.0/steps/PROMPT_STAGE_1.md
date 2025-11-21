# 🎨 PROMPT FOR STAGE 1: Frontend Development

## Copy and paste this entire prompt into a new Claude chat:

---

**CONTEXT:**

I'm building the BASIRA Quran Learning Platform - an AI-powered web application. I need you to create ALL frontend code files for Stage 1.

**PROJECT DETAILS:**
- Project Name: BASIRA (Quran Learning Platform)
- Version: 3.0
- Framework: React 18 + TypeScript + Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- Animations: Framer Motion
- Routing: React Router v6

**TARGET DIRECTORY STRUCTURE:**
```
C:\Basira_Project_V3.0\frontend\
├── public\
├── src\
│   ├── components\
│   │   ├── ErrorBoundary.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── Toaster.tsx
│   ├── context\
│   │   └── AuthContext.tsx
│   ├── layouts\
│   │   └── MainLayout.tsx
│   ├── lib\
│   │   └── firebase.ts
│   ├── routes\
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── LessonsPage.tsx
│   │   ├── RecordingPage.tsx
│   │   ├── FeedbackPage.tsx
│   │   ├── ProgressPage.tsx
│   │   ├── SettingsPage.tsx
│   │   ├── LiveSessionPage.tsx
│   │   └── PalestinePage.tsx
│   ├── types\
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
└── .env.template
```

**REQUIREMENTS:**

1. **Create EVERY file listed above** as a separate downloadable artifact
2. **Add location comment** at the top of EACH file showing its path
3. **Use modern React patterns**: Functional components, hooks, TypeScript
4. **Make it professional**: Beautiful UI, smooth animations, responsive design
5. **No authentication yet**: Login page is UI only (Stage 2 will add Firebase)
6. **No real data yet**: Use mock/placeholder data where needed
7. **All pages must work**: Navigation, routing, basic functionality

**DESIGN REQUIREMENTS:**

**Color Scheme:**
- Primary: Purple/Blue gradient (#8B5CF6 to #3B82F6)
- Secondary: Emerald green (#10B981)
- Background: White/Light gray
- Dark mode support

**UI Components Needed:**
- Sidebar navigation with icons
- Top header with user menu
- Cards with shadows and hover effects
- Buttons with various styles (primary, secondary, ghost)
- Input fields with validation styling
- Loading spinners
- Toast notifications
- Error boundaries

**PAGES TO CREATE:**

1. **HomePage** - Dashboard with stats cards, recent activity, quick actions
2. **LoginPage** - Email/password form with tabs (Login/Register), gradient background
3. **ProfilePage** - User info, stats, edit profile section
4. **LessonsPage** - Grid/list of Quran surahs, search, filters
5. **RecordingPage** - Record button, waveform display, lesson selector
6. **FeedbackPage** - Score display, feedback cards, mistake list
7. **ProgressPage** - Charts, statistics, recording history
8. **SettingsPage** - Preferences, theme toggle, reciter selection
9. **LiveSessionPage** - Placeholder for future live sessions
10. **PalestinePage** - Educational content about Palestine

**TECHNICAL SPECIFICATIONS:**

**Dependencies (package.json):**
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.30.2",
    "firebase": "^10.14.1",
    "framer-motion": "^10.18.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.8",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32"
  }
}
```

**TypeScript Types Needed (types/index.ts):**
- User type
- Lesson type
- Surah type
- Ayah type
- Recording type
- Feedback type
- Progress type

**Firebase Config (firebase.ts):**
- Use environment variables (import.meta.env.VITE_*)
- Export auth, db, storage instances
- Don't include actual keys (use placeholders)

**Tailwind Config:**
- Extend with custom colors
- Add custom animations
- Configure dark mode

**SPECIFIC INSTRUCTIONS:**

1. **For each file:**
   - Start with location comment: `// Location: C:\Basira_Project_V3.0\frontend\src\App.tsx`
   - Add brief description of file purpose
   - Include all imports
   - Add TypeScript types
   - Include error handling
   - Add loading states where appropriate

2. **For components:**
   - Use functional components with hooks
   - Add PropTypes or TypeScript interfaces
   - Include error boundaries where needed
   - Make responsive (mobile-first)

3. **For pages:**
   - Full page layouts
   - Include navigation
   - Add placeholder data
   - Show loading states
   - Handle errors gracefully

4. **For styling:**
   - Use Tailwind utility classes
   - No inline styles
   - Consistent spacing (use Tailwind scale)
   - Smooth transitions and animations

5. **For routing:**
   - Use React Router v6 syntax
   - Protected routes (ProtectedRoute component)
   - Lazy loading for pages
   - 404 page handling

**MOCK DATA EXAMPLES:**

For lessons page, use this structure:
```typescript
const mockLessons = [
  {
    id: '1',
    surahNumber: 1,
    surahName: 'الفاتحة',
    surahNameEn: 'Al-Fatihah',
    ayahCount: 7,
    revelationType: 'Meccan'
  },
  // ... more surahs
];
```

**ENVIRONMENT VARIABLES (.env.template):**
```env
# Firebase (fill in Stage 2)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# APIs (fill in Stage 2)
VITE_QURAN_API=https://api.alquran.cloud/v1
VITE_AUDIO_BASE_URL=https://everyayah.com/data/Alafasy_128kbps

# AI Service (fill in Stage 3)
VITE_AI_SERVICE_URL=http://localhost:5000
```

**OUTPUT FORMAT:**

Create each file as a complete, downloadable artifact with:
1. ✅ Location comment at top
2. ✅ Complete working code
3. ✅ All imports
4. ✅ TypeScript types
5. ✅ Error handling
6. ✅ Comments explaining complex parts

**START WITH THESE FILES IN ORDER:**

1. package.json
2. tsconfig.json
3. tsconfig.node.json
4. vite.config.ts
5. tailwind.config.js
6. postcss.config.js
7. index.html
8. src/index.css
9. src/types/index.ts
10. src/lib/firebase.ts
11. src/components/ErrorBoundary.tsx
12. src/components/LoadingSpinner.tsx
13. src/components/Toaster.tsx
14. src/components/ProtectedRoute.tsx
15. src/context/AuthContext.tsx
16. src/layouts/MainLayout.tsx
17. src/routes/HomePage.tsx
18. src/routes/LoginPage.tsx
19. src/routes/ProfilePage.tsx
20. src/routes/LessonsPage.tsx
21. src/routes/RecordingPage.tsx
22. src/routes/FeedbackPage.tsx
23. src/routes/ProgressPage.tsx
24. src/routes/SettingsPage.tsx
25. src/routes/LiveSessionPage.tsx
26. src/routes/PalestinePage.tsx
27. src/App.tsx
28. src/main.tsx
29. .env.template

**VALIDATION CHECKLIST:**

After creating all files, verify:
- [ ] All 29 files created
- [ ] Each has location comment
- [ ] No syntax errors
- [ ] All imports correct
- [ ] TypeScript types defined
- [ ] Responsive design
- [ ] Tailwind classes used
- [ ] No hardcoded values (use constants)
- [ ] Error boundaries in place
- [ ] Loading states included

**PLEASE CREATE ALL FILES NOW.**

For each file, provide it as a downloadable artifact with the location comment at the top.

Thank you!

---

## END OF PROMPT

**USAGE INSTRUCTIONS:**
1. Copy everything between the "---" lines
2. Open a new Claude chat
3. Paste the entire prompt
4. Wait for Claude to create all 29 files
5. Download each file and place in correct location
6. Run `npm install` and `npm run dev`
7. Test the website

**Expected Result:** Complete working frontend with all pages functional, ready for Stage 2 (Firebase integration).
