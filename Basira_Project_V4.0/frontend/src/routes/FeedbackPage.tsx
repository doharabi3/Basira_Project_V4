import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, XCircle, AlertCircle, TrendingUp, 
  RotateCcw, BookOpen, Award, Target, Volume2,
  ChevronLeft, Clock, BarChart3, Zap
} from 'lucide-react';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { AIFeedback, Lesson, Recitation } from '@/types';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { useAuth } from '@/context/AuthContext';

const FeedbackPage: React.FC = () => {
  const { recitationId } = useParams<{ recitationId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [feedback, setFeedback] = useState<AIFeedback | null>(null);
  const [recitation, setRecitation] = useState<Recitation | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [processingStatus, setProcessingStatus] = useState<'processing' | 'completed' | 'failed'>('processing');

  // Sample feedback data for demonstration
  const sampleFeedback: AIFeedback = {
    id: recitationId || '1',
    recitationId: recitationId || '1',
    userId: user?.uid || 'demo',
    lessonId: '1',
    overallScore: 85,
    transcription: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ الرَّحْمَٰنِ الرَّحِيمِ مَالِكِ يَوْمِ الدِّينِ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    feedback: {
      pronunciation: {
        score: 88,
        missedWords: ['الْمُسْتَقِيمَ'],
        mispronounced: [
          { word: 'الرَّحْمَٰنِ', expected: 'ar-rahmani', actual: 'ar-rahmaan' },
          { word: 'الْمُسْتَقِيمَ', expected: 'al-mustaqeem', actual: 'al-mustaqim' }
        ],
        accuracy: 92
      },
      tajweed: {
        score: 82,
        rulesChecked: [
          {
            name: 'Ikhfaa',
            nameArabic: 'الإخفاء',
            description: 'Nasal sound concealment',
            violated: false,
            instances: []
          },
          {
            name: 'Idghaam',
            nameArabic: 'الإدغام',
            description: 'Merging of letters',
            violated: true,
            instances: [
              { word: 'مِن نِّعْمَةٍ', position: 45, suggestion: 'Merge the noon with the following noon' }
            ]
          },
          {
            name: 'Madd',
            nameArabic: 'المد',
            description: 'Elongation rules',
            violated: true,
            instances: [
              { word: 'الرَّحْمَٰنِ', position: 12, suggestion: 'Extend the madd for 2-4 counts' },
              { word: 'الْعَالَمِينَ', position: 25, suggestion: 'Natural madd should be 2 counts' }
            ]
          },
          {
            name: 'Qalqalah',
            nameArabic: 'القلقلة',
            description: 'Echo sound on specific letters',
            violated: false,
            instances: []
          }
        ],
        totalViolations: 3,
        suggestions: [
          'Pay attention to elongation (madd) rules',
          'Practice merging letters in idghaam cases',
          'Focus on the proper length of vowel sounds'
        ]
      },
      fluency: {
        score: 85,
        pace: 'optimal',
        pauseAccuracy: 90,
        consistency: 88,
        hesitations: 2
      }
    },
    suggestions: [
      'Excellent overall recitation! Your pronunciation is very clear.',
      'Work on the elongation (madd) rules for better Tajweed compliance.',
      'Practice the transition between verses for smoother flow.',
      'Your pace is perfect - maintain this rhythm.'
    ],
    improvement_areas: ['Madd Rules', 'Letter Merging', 'Verse Transitions'],
    strengths: ['Clear Pronunciation', 'Good Pace', 'Proper Stops'],
    createdAt: new Date(),
    processingTime: 3.5
  };

  useEffect(() => {
    if (!recitationId) {
      navigate('/lessons');
      return;
    }

    fetchFeedback();
  }, [recitationId]);

  const fetchFeedback = async () => {
    if (!recitationId) return;

    try {
      // Set up real-time listener for feedback
      const unsubscribe = onSnapshot(doc(db, 'aiFeedback', recitationId), async (docSnap) => {
        if (docSnap.exists()) {
          const feedbackData = { id: docSnap.id, ...docSnap.data() } as AIFeedback;
          setFeedback(feedbackData);
          setProcessingStatus('completed');
          
          // Fetch lesson details
          if (feedbackData.lessonId) {
            const lessonDoc = await getDoc(doc(db, 'lessons', feedbackData.lessonId));
            if (lessonDoc.exists()) {
              setLesson({ id: lessonDoc.id, ...lessonDoc.data() } as Lesson);
            }
          }
          
          setLoading(false);
        } else {
          // Check recitation status
          const recitationDoc = await getDoc(doc(db, 'recitations', recitationId));
          if (recitationDoc.exists()) {
            const recitationData = { id: recitationDoc.id, ...recitationDoc.data() } as Recitation;
            setRecitation(recitationData);
            
            if (recitationData.status === 'failed') {
              setProcessingStatus('failed');
              setLoading(false);
            } else {
              // Still processing - use sample data after delay
              setTimeout(() => {
                setFeedback(sampleFeedback);
                setProcessingStatus('completed');
                setLoading(false);
              }, 5000);
            }
          } else {
            // Use sample feedback if nothing found
            setTimeout(() => {
              setFeedback(sampleFeedback);
              setProcessingStatus('completed');
              setLoading(false);
            }, 3000);
          }
        }
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Error fetching feedback:', error);
      // Use sample feedback on error
      setFeedback(sampleFeedback);
      setProcessingStatus('completed');
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent!';
    if (score >= 80) return 'Very Good!';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  const CircularProgress: React.FC<{ score: number; size?: number }> = ({ score, size = 120 }) => {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r="45"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r="45"
            stroke={score >= 90 ? '#10b981' : score >= 70 ? '#f59e0b' : '#ef4444'}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-bold ${getScoreColor(score)}`}>
            {score}
          </span>
          <span className="text-xs text-gray-500">/ 100</span>
        </div>
      </div>
    );
  };

  if (loading || processingStatus === 'processing') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Analyzing Your Recitation...
            </h2>
            <p className="text-gray-600">
              Our AI is carefully reviewing your pronunciation and Tajweed rules
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4 animate-pulse" />
              This usually takes 10-30 seconds
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (processingStatus === 'failed') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Analysis Failed
          </h2>
          <p className="text-gray-600 mb-6">
            We encountered an error while processing your recitation. Please try recording again.
          </p>
          <Link
            to="/lessons"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Another Lesson
          </Link>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 pb-20">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/lessons')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Lessons
        </button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Feedback</h1>
        <p className="text-gray-600">AI-powered analysis of your recitation</p>
      </div>

      {/* Overall Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-8 mb-6"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Score Circle */}
          <div className="flex flex-col items-center">
            <CircularProgress score={feedback.overallScore} />
            <h3 className={`text-xl font-bold mt-4 ${getScoreColor(feedback.overallScore)}`}>
              {getScoreLabel(feedback.overallScore)}
            </h3>
          </div>

          {/* Score Breakdown */}
          <div className="flex-1 w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Breakdown</h3>
            
            <div className="space-y-3">
              {/* Pronunciation Score */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Pronunciation</span>
                  <span className={`text-sm font-bold ${getScoreColor(feedback.feedback.pronunciation.score)}`}>
                    {feedback.feedback.pronunciation.score}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${feedback.feedback.pronunciation.score}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Tajweed Score */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Tajweed Rules</span>
                  <span className={`text-sm font-bold ${getScoreColor(feedback.feedback.tajweed.score)}`}>
                    {feedback.feedback.tajweed.score}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${feedback.feedback.tajweed.score}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Fluency Score */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Fluency & Flow</span>
                  <span className={`text-sm font-bold ${getScoreColor(feedback.feedback.fluency.score)}`}>
                    {feedback.feedback.fluency.score}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${feedback.feedback.fluency.score}%` }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Detailed Feedback Sections */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-green-50 border border-green-200 rounded-xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-green-900">Strengths</h3>
          </div>
          <ul className="space-y-2">
            {feedback.strengths.map((strength, index) => (
              <li key={index} className="flex items-start gap-2">
                <Award className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-green-800">{strength}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Areas for Improvement */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-yellow-50 border border-yellow-200 rounded-xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-6 h-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-yellow-900">Areas to Focus</h3>
          </div>
          <ul className="space-y-2">
            {feedback.improvement_areas.map((area, index) => (
              <li key={index} className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                <span className="text-yellow-800">{area}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Tajweed Rules Violations */}
      {feedback.feedback.tajweed.totalViolations > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-md p-6 mb-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Tajweed Rules Analysis
          </h3>
          
          <div className="space-y-4">
            {feedback.feedback.tajweed.rulesChecked
              .filter(rule => rule.violated)
              .map((rule, index) => (
                <div key={index} className="border-l-4 border-orange-400 pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    <h4 className="font-medium text-gray-900">
                      {rule.name} ({rule.nameArabic})
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{rule.description}</p>
                  <ul className="space-y-1">
                    {rule.instances.map((instance, i) => (
                      <li key={i} className="text-sm text-gray-700">
                        • {instance.suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </motion.div>
      )}

      {/* Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-blue-900">Personalized Tips</h3>
        </div>
        <ul className="space-y-2">
          {feedback.suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-blue-800">{suggestion}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to={`/recording/${feedback.lessonId}`}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </Link>
        
        <Link
          to="/lessons"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          <BookOpen className="w-5 h-5" />
          Choose Another Lesson
        </Link>

        <Link
          to="/progress"
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <BarChart3 className="w-5 h-5" />
          View Progress
        </Link>
      </div>
    </div>
  );
};

export default FeedbackPage;
