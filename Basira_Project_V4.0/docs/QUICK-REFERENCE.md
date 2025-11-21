# 🚀 Basira Quick Reference Guide

## Essential Commands

### Frontend Development

```bash
# Start development server
cd frontend
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new dependency
npm install <package-name>
```

### AI Service

```bash
# Local development
cd ai-service
source venv/bin/activate  # Activate virtual environment
export GOOGLE_APPLICATION_CREDENTIALS="../database/serviceAccountKey.json"
python app.py

# Test health endpoint
curl http://localhost:8080/health

# Deploy to Cloud Run
./deploy.sh

# View logs
gcloud logging read "resource.type=cloud_run_revision" --limit 50
```

### Firebase Functions

```bash
# Build TypeScript
cd functions
npm run build

# Test locally
npm run serve

# Deploy functions
firebase deploy --only functions

# View logs
firebase functions:log

# Set config
firebase functions:config:set ai.service_url="https://your-url.run.app"

# Get config
firebase functions:config:get
```

### Database Management

```bash
# Seed lessons
cd database
node scripts/seed-lessons.js

# Backup Firestore
gcloud firestore export gs://your-bucket/backup

# Import Firestore
gcloud firestore import gs://your-bucket/backup
```

## Common Issues & Solutions

### Issue: "Module not found" in Frontend

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Whisper model fails to load

**Solution:**
```bash
cd ai-service
pip install --upgrade openai-whisper torch torchaudio
```

### Issue: Firebase authentication fails

**Solution:**
1. Check `.env.local` configuration
2. Verify Firebase project is active
3. Enable Google Sign-In in Firebase Console
4. Check browser console for specific errors

### Issue: Cloud Function timeout

**Solution:**
```javascript
// In functions/src/index.ts
export const processAudioUpload = functions
  .runWith({
    timeoutSeconds: 540,  // Increase to 9 minutes
    memory: '1GB'
  })
  .storage
  .object()
  .onFinalize(async (object) => {
    // ...
  });
```

### Issue: Storage permission denied

**Solution:**
```javascript
// Update Storage Rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /recitations/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Issue: AI Service returns 500 error

**Solution:**
```bash
# Check logs
gcloud logging read "resource.type=cloud_run_revision" --limit 20

# Common fixes:
# 1. Check service account has correct permissions
# 2. Verify audio file is accessible
# 3. Check Firestore document exists
# 4. Ensure enough memory allocated (4GB recommended)
```

## Testing Endpoints

### Frontend (Local)
```
http://localhost:5173
```

### AI Service (Local)
```bash
# Health check
curl http://localhost:8080/health

# Process recitation
curl -X POST http://localhost:8080/process-recitation \
  -H "Content-Type: application/json" \
  -d '{
    "recitationId": "test123",
    "userId": "testuser",
    "lessonId": "al-fatiha",
    "audioUrl": "gs://your-bucket/test.webm"
  }'
```

### Firebase Functions
```bash
# Test AI service connection
curl https://YOUR-REGION-YOUR-PROJECT.cloudfunctions.net/testAIService

# Get user progress (requires auth token)
curl -X POST https://YOUR-REGION-YOUR-PROJECT.cloudfunctions.net/getUserProgress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ID_TOKEN" \
  -d '{"data": {}}'
```

## Performance Optimization

### Frontend
1. **Enable production build**: `npm run build`
2. **Use code splitting**: Import routes lazily
3. **Optimize images**: Use WebP format
4. **Enable caching**: Configure service worker

### AI Service
1. **Use base Whisper model**: Best balance for Cloud Run
2. **Enable auto-scaling**: 
   ```bash
   gcloud run services update basira-ai-service \
     --min-instances 0 \
     --max-instances 10
   ```
3. **Increase resources**: 4GB RAM, 2 vCPUs recommended
4. **Use regional deployment**: Deploy near your users

### Database
1. **Create indexes**: For common queries
2. **Use pagination**: For large result sets
3. **Enable offline persistence**: In Firebase config
4. **Batch operations**: For multiple writes

## Security Checklist

- [ ] Firestore Security Rules configured
- [ ] Storage Rules configured
- [ ] API keys in environment variables (not committed)
- [ ] Service account key secured (not committed)
- [ ] CORS configured on AI service
- [ ] Rate limiting enabled on Cloud Functions
- [ ] Authentication required for all protected routes
- [ ] Regular security audits of dependencies

## Monitoring

### Firebase Console
- **Authentication**: Monitor sign-ins
- **Firestore**: Check read/write operations
- **Storage**: Monitor file uploads
- **Functions**: View execution logs and errors

### Google Cloud Console
- **Cloud Run**: View metrics and logs
- **Cloud Storage**: Monitor bucket usage
- **Cloud Logging**: Search and filter logs

### Useful Queries

```bash
# Cloud Run errors
gcloud logging read "resource.type=cloud_run_revision AND severity>=ERROR" --limit 20

# Function errors
firebase functions:log --only processAudioUpload

# Firestore operations
# View in Firebase Console → Firestore → Usage tab
```

## Useful Links

- [Firebase Console](https://console.firebase.google.com/)
- [Google Cloud Console](https://console.cloud.google.com/)
- [OpenAI Whisper Docs](https://github.com/openai/whisper)
- [Firebase Docs](https://firebase.google.com/docs)
- [Cloud Run Docs](https://cloud.google.com/run/docs)

## Environment Variables Reference

### Frontend (.env.local)
```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### AI Service
```bash
GOOGLE_APPLICATION_CREDENTIALS=path/to/serviceAccountKey.json
PORT=8080
WHISPER_CACHE_DIR=/tmp/whisper_cache
```

### Firebase Functions
```bash
firebase functions:config:set \
  ai.service_url="https://your-service-url.run.app"
```

## Git Commands

```bash
# Initial commit
git init
git add .
git commit -m "Initial commit: Basira Quran Learning Platform"

# Create .gitignore (important!)
cat > .gitignore << EOF
# Environment files
.env
.env.local
*.local

# Service accounts
*serviceAccountKey*.json

# Dependencies
node_modules/
venv/
__pycache__/

# Build outputs
dist/
build/
lib/
*.pyc

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
*.log
EOF

# Push to repository
git remote add origin https://github.com/yourusername/basira.git
git branch -M main
git push -u origin main
```

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Service account key secured
- [ ] Firebase project created
- [ ] Google Cloud project linked
- [ ] Billing enabled

### Deployment Steps
1. [ ] Deploy AI Service to Cloud Run
2. [ ] Configure Firebase Functions with AI service URL
3. [ ] Deploy Firebase Functions
4. [ ] Seed database with lessons
5. [ ] Configure Firestore Rules
6. [ ] Configure Storage Rules
7. [ ] Test complete flow
8. [ ] Monitor for errors

### Post-Deployment
- [ ] Test authentication
- [ ] Test recording upload
- [ ] Test AI processing
- [ ] Test feedback display
- [ ] Monitor logs for errors
- [ ] Check performance metrics

## Version Information

- **Frontend**: React 18 + TypeScript + Vite
- **AI Service**: Python 3.11 + Flask + Whisper
- **Functions**: Node.js 18 + TypeScript
- **Database**: Firestore
- **Storage**: Firebase Storage
- **Hosting**: Firebase Hosting (optional)

## Support

If you encounter issues:

1. Check logs (see commands above)
2. Review error messages
3. Consult this guide
4. Check GitHub Issues
5. Ask in GitHub Discussions

## Quick Tips

💡 **Tip 1**: Always activate Python virtual environment before running AI service
💡 **Tip 2**: Use `npm run build` before deploying frontend
💡 **Tip 3**: Monitor Cloud Run cold starts - first request may be slow
💡 **Tip 4**: Keep service account key secure - never commit it!
💡 **Tip 5**: Test locally before deploying to production

---

**Last Updated**: November 2024
**Platform**: Basira v1.0
