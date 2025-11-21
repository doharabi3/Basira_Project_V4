/**
 * Basira Database Seeding Script
 * Populates Firestore with initial Quran lessons
 * 
 * Usage:
 * 1. Place your serviceAccountKey.json in this directory
 * 2. Run: node seed-lessons.js
 */

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

/**
 * Initial lesson data
 * Each lesson represents a Surah or Ayah range from the Quran
 */
const lessons = [
  {
    id: 'al-fatiha',
    title: 'سورة الفاتحة',
    surah: 'Al-Fatihah',
    surah_arabic: 'الفاتحة',
    surah_number: 1,
    ayah_range: '1-7',
    ayah_text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/001001.mp3',
    difficulty: 'beginner',
    duration_seconds: 45,
    order: 1,
    is_active: true,
    description: 'The Opening - The first Surah of the Quran',
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful...'
  },
  {
    id: 'al-ikhlas',
    title: 'سورة الإخلاص',
    surah: 'Al-Ikhlas',
    surah_arabic: 'الإخلاص',
    surah_number: 112,
    ayah_range: '1-4',
    ayah_text: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/112001.mp3',
    difficulty: 'beginner',
    duration_seconds: 20,
    order: 2,
    is_active: true,
    description: 'Sincerity - A powerful Surah about the Oneness of Allah',
    translation: 'Say: He is Allah, the One and Only...'
  },
  {
    id: 'al-falaq',
    title: 'سورة الفلق',
    surah: 'Al-Falaq',
    surah_arabic: 'الفلق',
    surah_number: 113,
    ayah_range: '1-5',
    ayah_text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/113001.mp3',
    difficulty: 'beginner',
    duration_seconds: 25,
    order: 3,
    is_active: true,
    description: 'The Daybreak - Seeking refuge from evil',
    translation: 'Say: I seek refuge with the Lord of the Dawn...'
  },
  {
    id: 'an-nas',
    title: 'سورة الناس',
    surah: 'An-Nas',
    surah_arabic: 'الناس',
    surah_number: 114,
    ayah_range: '1-6',
    ayah_text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/114001.mp3',
    difficulty: 'beginner',
    duration_seconds: 30,
    order: 4,
    is_active: true,
    description: 'Mankind - Seeking protection from evil whispers',
    translation: 'Say: I seek refuge with the Lord of mankind...'
  },
  {
    id: 'al-kafirun',
    title: 'سورة الكافرون',
    surah: 'Al-Kafirun',
    surah_arabic: 'الكافرون',
    surah_number: 109,
    ayah_range: '1-6',
    ayah_text: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/109001.mp3',
    difficulty: 'beginner',
    duration_seconds: 25,
    order: 5,
    is_active: true,
    description: 'The Disbelievers - About religious freedom',
    translation: 'Say: O disbelievers, I do not worship what you worship...'
  },
  {
    id: 'al-asr',
    title: 'سورة العصر',
    surah: 'Al-Asr',
    surah_arabic: 'العصر',
    surah_number: 103,
    ayah_range: '1-3',
    ayah_text: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    professional_audio_url: 'https://everyayah.com/data/Alafasy_128kbps/103001.mp3',
    difficulty: 'beginner',
    duration_seconds: 15,
    order: 6,
    is_active: true,
    description: 'The Time - About the value of time and faith',
    translation: 'By time, Indeed, mankind is in loss...'
  }
];

/**
 * Seed the lessons collection
 */
async function seedLessons() {
  console.log('================================================');
  console.log('  Basira Database Seeding');
  console.log('================================================');
  console.log('');
  console.log('🌱 Starting to seed lessons...');
  console.log('');

  try {
    const batch = db.batch();

    lessons.forEach((lesson, index) => {
      const ref = db.collection('lessons').doc(lesson.id);
      batch.set(ref, {
        ...lesson,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log(`   ✅ Prepared: ${lesson.title} (${lesson.surah})`);
    });

    await batch.commit();

    console.log('');
    console.log('================================================');
    console.log(`  ✅ Successfully seeded ${lessons.length} lessons!`);
    console.log('================================================');
    console.log('');
    console.log('📋 Seeded lessons:');
    lessons.forEach((lesson, index) => {
      console.log(`   ${index + 1}. ${lesson.surah} (${lesson.surah_arabic})`);
    });
    console.log('');
    console.log('🎉 Database is ready for use!');
    console.log('');

    process.exit(0);

  } catch (error) {
    console.error('');
    console.error('❌ Error seeding lessons:', error);
    console.error('');
    process.exit(1);
  }
}

/**
 * Create initial Firestore rules (informational)
 */
function displayFirestoreRules() {
  console.log('');
  console.log('================================================');
  console.log('  📝 Recommended Firestore Rules');
  console.log('================================================');
  console.log('');
  console.log('Copy these rules to Firebase Console → Firestore → Rules:');
  console.log('');
  console.log(`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Lessons - Read only for authenticated users
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins via console
    }
    
    // Recitations - Users can only access their own
    match /recitations/{recitationId} {
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow read, update: if request.auth != null && request.auth.uid == resource.data.userId;
      allow delete: if false;
    }
    
    // AI Feedback - Users can only read their own
    match /aiFeedback/{feedbackId} {
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      allow write: if false; // Only AI service can write
    }
    
    // User Progress - Users can only access their own
    match /userProgress/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
  `);
  console.log('');
}

// Run the seeding
console.log('');
seedLessons();
displayFirestoreRules();
