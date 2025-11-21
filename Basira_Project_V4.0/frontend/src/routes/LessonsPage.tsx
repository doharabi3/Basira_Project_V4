import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Book, Play, Clock, BarChart, Search, Filter,
  ChevronRight, Headphones, Star, Lock
} from 'lucide-react';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Lesson } from '@/types';
import { LoadingSpinner, SkeletonLoader } from '@/components/LoadingSpinner';
import { useAuth } from '@/context/AuthContext';

const LessonsPage: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [filteredLessons, setFilteredLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const { userProfile } = useAuth();

  // Sample lessons data (will be replaced with Firebase data)
  const sampleLessons: Lesson[] = [
    {
      id: '1',
      title: 'سورة الفاتحة',
      surah: 'Al-Fatihah',
      surah_arabic: 'الفاتحة',
      ayah_range: '1-7',
      ayah_text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
      professional_audio_url: '/audio/al-fatihah.mp3',
      difficulty: 'beginner',
      duration_seconds: 45,
      order: 1,
      is_active: true,
      tags: ['Essential', 'Prayer', 'Daily']
    },
    {
      id: '2',
      title: 'آية الكرسي',
      surah: 'Al-Baqarah',
      surah_arabic: 'البقرة',
      ayah_range: '255',
      ayah_text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      professional_audio_url: '/audio/ayatul-kursi.mp3',
      difficulty: 'intermediate',
      duration_seconds: 90,
      order: 2,
      is_active: true,
      tags: ['Protection', 'Famous']
    },
    {
      id: '3',
      title: 'سورة الإخلاص',
      surah: 'Al-Ikhlas',
      surah_arabic: 'الإخلاص',
      ayah_range: '1-4',
      ayah_text: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
      professional_audio_url: '/audio/al-ikhlas.mp3',
      difficulty: 'beginner',
      duration_seconds: 20,
      order: 3,
      is_active: true,
      tags: ['Short', 'Essential', 'Tawheed']
    },
    {
      id: '4',
      title: 'سورة الفلق',
      surah: 'Al-Falaq',
      surah_arabic: 'الفلق',
      ayah_range: '1-5',
      ayah_text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
      professional_audio_url: '/audio/al-falaq.mp3',
      difficulty: 'beginner',
      duration_seconds: 25,
      order: 4,
      is_active: true,
      tags: ['Protection', 'Short']
    },
    {
      id: '5',
      title: 'سورة الناس',
      surah: 'An-Nas',
      surah_arabic: 'الناس',
      ayah_range: '1-6',
      ayah_text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
      professional_audio_url: '/audio/an-nas.mp3',
      difficulty: 'beginner',
      duration_seconds: 30,
      order: 5,
      is_active: true,
      tags: ['Protection', 'Short']
    }
  ];

  useEffect(() => {
    fetchLessons();
  }, []);

  useEffect(() => {
    filterLessons();
  }, [searchTerm, selectedDifficulty, lessons]);

  const fetchLessons = async () => {
    try {
      const lessonsQuery = query(
        collection(db, 'lessons'),
        where('is_active', '==', true),
        orderBy('order')
      );

      const querySnapshot = await getDocs(lessonsQuery);
      
      if (querySnapshot.empty) {
        // Use sample lessons if database is empty
        setLessons(sampleLessons);
      } else {
        const fetchedLessons: Lesson[] = [];
        querySnapshot.forEach((doc) => {
          fetchedLessons.push({ id: doc.id, ...doc.data() } as Lesson);
        });
        setLessons(fetchedLessons);
      }
    } catch (error) {
      console.error('Error fetching lessons:', error);
      // Fallback to sample lessons on error
      setLessons(sampleLessons);
    } finally {
      setLoading(false);
    }
  };

  const filterLessons = () => {
    let filtered = [...lessons];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(lesson =>
        lesson.surah.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.surah_arabic.includes(searchTerm) ||
        lesson.title.includes(searchTerm)
      );
    }

    // Filter by difficulty
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(lesson => lesson.difficulty === selectedDifficulty);
    }

    setFilteredLessons(filtered);
  };

  const playAudio = (audioUrl: string, lessonId: string) => {
    if (playingAudio === lessonId) {
      setPlayingAudio(null);
    } else {
      setPlayingAudio(lessonId);
      // In a real app, you would play the audio here
      // For now, we'll just simulate it
      setTimeout(() => setPlayingAudio(null), 3000);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUserProgress = (lessonId: string): number => {
    return userProfile?.progress?.[lessonId] || 0;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Quran Lessons</h1>
          <SkeletonLoader lines={3} />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6">
              <SkeletonLoader lines={4} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Quran Lessons</h1>
        <p className="text-gray-600">
          Choose a lesson to practice your recitation with AI-powered feedback
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by surah name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="text-gray-400 w-5 h-5" />
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson, index) => {
          const progress = getUserProgress(lesson.id);
          const isCompleted = progress >= 80;
          const isInProgress = progress > 0 && progress < 80;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {lesson.surah} • Ayah {lesson.ayah_range}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                    {lesson.difficulty}
                  </span>
                </div>

                {/* Arabic Text Preview */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-right font-arabic text-lg leading-relaxed text-gray-800 line-clamp-2 rtl">
                    {lesson.ayah_text}
                  </p>
                </div>

                {/* Lesson Info */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {Math.floor(lesson.duration_seconds / 60)}:{(lesson.duration_seconds % 60).toString().padStart(2, '0')}
                  </div>
                  {progress > 0 && (
                    <div className="flex items-center gap-1">
                      <BarChart className="w-4 h-4" />
                      {progress}% Complete
                    </div>
                  )}
                  {isCompleted && (
                    <div className="flex items-center gap-1 text-green-600">
                      <Star className="w-4 h-4 fill-current" />
                      Mastered
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                {progress > 0 && (
                  <div className="mb-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-400 to-primary-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => playAudio(lesson.professional_audio_url, lesson.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    {playingAudio === lesson.id ? (
                      <>
                        <div className="audio-wave">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                        Playing...
                      </>
                    ) : (
                      <>
                        <Headphones className="w-4 h-4" />
                        Listen
                      </>
                    )}
                  </button>

                  <Link
                    to={`/recording/${lesson.id}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Practice
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredLessons.length === 0 && (
        <div className="text-center py-12">
          <Book className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No lessons found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default LessonsPage;
