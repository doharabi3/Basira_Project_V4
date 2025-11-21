/**
 * Basira Firebase Cloud Functions
 * Connects React app with Python AI service
 */

import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import axios from 'axios';

// Initialize Firebase Admin
admin.initializeApp();

const db = admin.firestore();
const storage = admin.storage();

/**
 * Cloud Function: Process Audio Upload
 * Triggers when audio is uploaded to Firebase Storage
 * Calls Python AI service for transcription and analysis
 */
export const processAudioUpload = functions
  .runWith({
    timeoutSeconds: 540, // 9 minutes max
    memory: '1GB'
  })
  .storage
  .object()
  .onFinalize(async (object) => {
    try {
      // Only process files in the recitations folder
      const filePath = object.name || '';
      
      if (!filePath.startsWith('recitations/')) {
        console.log('Skipping non-recitation file:', filePath);
        return null;
      }

      console.log('📥 New audio uploaded:', filePath);

      // Extract metadata from file path
      // Format: recitations/{userId}/{lessonId}/{timestamp}_{recitationId}.webm
      const pathParts = filePath.split('/');
      if (pathParts.length < 4) {
        console.error('Invalid file path format:', filePath);
        return null;
      }

      const userId = pathParts[1];
      const lessonId = pathParts[2];
      const fileName = pathParts[3];
      
      // Extract recitationId from filename
      const recitationId = fileName.split('_')[1]?.split('.')[0];
      
      if (!recitationId) {
        console.error('Could not extract recitationId from:', fileName);
        return null;
      }

      console.log('📋 Processing:', {
        userId,
        lessonId,
        recitationId
      });

      // Get AI service URL from config
      const config = functions.config();
      const aiServiceUrl = config.ai?.service_url || process.env.AI_SERVICE_URL;

      if (!aiServiceUrl) {
        throw new Error('AI service URL not configured');
      }

      // Construct Cloud Storage URL
      const bucket = object.bucket;
      const audioUrl = `gs://${bucket}/${filePath}`;

      console.log('🤖 Calling AI service...');

      // Call Python AI service
      const response = await axios.post(
        `${aiServiceUrl}/process-recitation`,
        {
          recitationId,
          userId,
          lessonId,
          audioUrl
        },
        {
          timeout: 480000, // 8 minutes
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        console.log('✅ AI processing successful!');
        console.log('   Score:', response.data.score);
        console.log('   Processing time:', response.data.processingTime, 's');
      } else {
        throw new Error(response.data.error || 'AI processing failed');
      }

      return null;

    } catch (error) {
      console.error('❌ Error processing audio upload:', error);
      
      // Try to update recitation status
      try {
        const filePath = object.name || '';
        const fileName = filePath.split('/').pop() || '';
        const recitationId = fileName.split('_')[1]?.split('.')[0];
        
        if (recitationId) {
          await db.collection('recitations').doc(recitationId).update({
            status: 'failed',
            error: error instanceof Error ? error.message : 'Unknown error',
            failedAt: admin.firestore.FieldValue.serverTimestamp()
          });
        }
      } catch (updateError) {
        console.error('Failed to update error status:', updateError);
      }

      // Don't throw - we don't want to retry indefinitely
      return null;
    }
  });

/**
 * Callable Function: Get User Progress
 * Returns user's learning progress and statistics
 */
export const getUserProgress = functions.https.onCall(async (data, context) => {
  try {
    // Check authentication
    if (!context.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'User must be authenticated'
      );
    }

    const userId = context.auth.uid;

    // Get user progress
    const progressDoc = await db.collection('userProgress').doc(userId).get();
    
    if (!progressDoc.exists) {
      return {
        lessonsCompleted: {},
        totalScore: 0,
        totalRecitations: 0
      };
    }

    const progressData = progressDoc.data();

    // Get recitation count
    const recitationsSnapshot = await db
      .collection('recitations')
      .where('userId', '==', userId)
      .where('status', '==', 'completed')
      .get();

    return {
      ...progressData,
      totalRecitations: recitationsSnapshot.size
    };

  } catch (error) {
    console.error('Error getting user progress:', error);
    throw new functions.https.HttpsError(
      'internal',
      'Failed to get user progress'
    );
  }
});

/**
 * Callable Function: Get Lesson Feedback
 * Returns all feedback for a specific lesson
 */
export const getLessonFeedback = functions.https.onCall(async (data, context) => {
  try {
    // Check authentication
    if (!context.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'User must be authenticated'
      );
    }

    const { lessonId } = data;
    const userId = context.auth.uid;

    if (!lessonId) {
      throw new functions.https.HttpsError(
        'invalid-argument',
        'Lesson ID is required'
      );
    }

    // Get all feedback for this user and lesson
    const feedbackSnapshot = await db
      .collection('aiFeedback')
      .where('userId', '==', userId)
      .where('lessonId', '==', lessonId)
      .orderBy('createdAt', 'desc')
      .limit(10)
      .get();

    const feedbackList = feedbackSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return { feedback: feedbackList };

  } catch (error) {
    console.error('Error getting lesson feedback:', error);
    throw new functions.https.HttpsError(
      'internal',
      'Failed to get lesson feedback'
    );
  }
});

/**
 * Scheduled Function: Cleanup Old Temporary Files
 * Runs daily to clean up storage
 */
export const cleanupOldFiles = functions.pubsub
  .schedule('0 2 * * *') // Run at 2 AM daily
  .timeZone('UTC')
  .onRun(async (context) => {
    try {
      console.log('🧹 Starting cleanup of old files...');

      const bucket = storage.bucket();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // List files in recitations folder
      const [files] = await bucket.getFiles({
        prefix: 'recitations/'
      });

      let deletedCount = 0;

      for (const file of files) {
        const [metadata] = await file.getMetadata();
        const createdDate = new Date(metadata.timeCreated);

        // Delete files older than 30 days
        if (createdDate < thirtyDaysAgo) {
          await file.delete();
          deletedCount++;
          console.log('Deleted:', file.name);
        }
      }

      console.log(`✅ Cleanup complete! Deleted ${deletedCount} files`);
      return null;

    } catch (error) {
      console.error('❌ Cleanup failed:', error);
      return null;
    }
  });

/**
 * HTTP Function: Test AI Service Connection
 * For debugging and health checks
 */
export const testAIService = functions.https.onRequest(async (req, res) => {
  try {
    const config = functions.config();
    const aiServiceUrl = config.ai?.service_url || process.env.AI_SERVICE_URL;

    if (!aiServiceUrl) {
      throw new Error('AI service URL not configured');
    }

    console.log('Testing AI service:', aiServiceUrl);

    const response = await axios.get(`${aiServiceUrl}/health`, {
      timeout: 10000
    });

    res.status(200).json({
      success: true,
      aiService: response.data,
      url: aiServiceUrl
    });

  } catch (error) {
    console.error('AI service test failed:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});
