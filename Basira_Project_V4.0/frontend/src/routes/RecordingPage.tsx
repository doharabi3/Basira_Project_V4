import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, MicOff, Play, Pause, RotateCcw, Upload, 
  Volume2, ChevronLeft, AlertCircle, CheckCircle,
  Loader2, Square, Download
} from 'lucide-react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { Lesson, Recitation } from '@/types';
import { LoadingSpinner } from '@/components/LoadingSpinner';

const RecordingPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // AI Service URL from environment
  const AI_SERVICE_URL = import.meta.env.VITE_AI_SERVICE_URL || 'http://localhost:5000';
  
  // State
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showReferenceText, setShowReferenceText] = useState(true);
  const [isPlayingReference, setIsPlayingReference] = useState(false);
  const [visualizerData, setVisualizerData] = useState<number[]>(Array(20).fill(0));

  // Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const referenceAudioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Sample lesson data
  const sampleLesson: Lesson = {
    id: lessonId || '1',
    title: 'سورة الفاتحة',
    surah: 'Al-Fatihah',
    surah_arabic: 'الفاتحة',
    ayah_range: '1-7',
    ayah_text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    professional_audio_url: '/audio/al-fatihah.mp3',
    difficulty: 'beginner',
    duration_seconds: 45,
    order: 1,
    is_active: true
  };

  useEffect(() => {
    fetchLesson();
    return () => {
      // Cleanup
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [lessonId]);

  const fetchLesson = async () => {
    if (!lessonId) return;

    try {
      const lessonDoc = await getDoc(doc(db, 'lessons', lessonId));
      if (lessonDoc.exists()) {
        setLesson({ id: lessonDoc.id, ...lessonDoc.data() } as Lesson);
      } else {
        // Use sample lesson if not found
        setLesson(sampleLesson);
      }
    } catch (error) {
      console.error('Error fetching lesson:', error);
      setLesson(sampleLesson);
    } finally {
      setLoading(false);
    }
  };

  const startRecording = async () => {
    try {
      setError(null);
      
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 44100
        } 
      });
      
      streamRef.current = stream;

      // Setup audio visualizer
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      // Start visualizer
      visualizeAudio();

      // Setup MediaRecorder
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') 
        ? 'audio/webm;codecs=opus' 
        : 'audio/webm';

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        audioBitsPerSecond: 128000
      });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        setAudioBlob(audioBlob);
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        
        // Stop the stream
        stream.getTracks().forEach(track => track.stop());
      };

      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (err: any) {
      console.error('Error starting recording:', err);
      setError('Failed to access microphone. Please ensure you have granted permission.');
    }
  };

  const visualizeAudio = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    
    const animate = () => {
      if (!isRecording && !isPlaying) return;
      
      analyserRef.current?.getByteFrequencyData(dataArray);
      
      const normalizedData = Array.from(dataArray).slice(0, 20).map(value => value / 255);
      setVisualizerData(normalizedData);
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animate();
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  const playRecording = () => {
    if (!audioUrl) return;

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        setIsPlaying(false);
      };
      
      audio.play();
      setIsPlaying(true);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    setRecordingTime(0);
    setIsPlaying(false);
    audioChunksRef.current = [];
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

  const uploadRecording = async () => {
    if (!audioBlob || !lesson) return;

    setIsUploading(true);
    setError(null);

    try {
      console.log('🎤 Starting audio analysis...');
      console.log('AI Service URL:', AI_SERVICE_URL);
      
      // Prepare form data
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');
      formData.append('expected_text', lesson.ayah_text);
      formData.append('lesson_id', lesson.id);
      if (user) {
        formData.append('user_id', user.uid);
      }

      // Send to local AI service
      console.log('📤 Sending to AI service...');
      const response = await fetch(`${AI_SERVICE_URL}/transcribe`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`AI Service Error: ${errorText}`);
      }

      const result = await response.json();
      console.log('✅ AI Response:', result);

      // Save to Firebase if user is logged in
      if (user && storage && db) {
        try {
          const timestamp = Date.now();
          const fileName = `recitations/${user.uid}/${lessonId}/${timestamp}.webm`;
          
          // Upload audio to Firebase Storage
          const storageRef = ref(storage, fileName);
          await uploadBytes(storageRef, audioBlob);
          const downloadUrl = await getDownloadURL(storageRef);

          // Save result to Firestore
          const recitationData = {
            userId: user.uid,
            lessonId: lesson.id,
            audioUrl: downloadUrl,
            uploadedAt: new Date(),
            status: 'completed',
            duration: recordingTime,
            transcription: result.transcription,
            accuracy: result.accuracy,
            feedback: result.feedback
          };

          const recitationRef = await addDoc(collection(db, 'recitations'), recitationData);
          
          // Navigate to feedback page
          navigate(`/feedback/${recitationRef.id}`);
        } catch (firebaseError) {
          console.error('Firebase error (non-critical):', firebaseError);
          // Still show results even if Firebase fails
          showAIResults(result);
        }
      } else {
        // No user logged in, just show results
        showAIResults(result);
      }

    } catch (err: any) {
      console.error('❌ Error processing recording:', err);
      setError(`Failed to process recording: ${err.message}. Make sure the AI service is running on ${AI_SERVICE_URL}`);
    } finally {
      setIsUploading(false);
    }
  };

  const showAIResults = (result: any) => {
    // Show results in an alert or navigate to a results page
    const message = `
Transcription: ${result.transcription}
Accuracy: ${result.accuracy}%
Feedback: ${result.feedback?.message_en || 'Good job!'}
    `.trim();
    
    alert(message);
    // Or create a modal to display results nicely
  };

  const playReferenceAudio = () => {
    if (!lesson?.professional_audio_url) return;

    if (!referenceAudioRef.current) {
      referenceAudioRef.current = new Audio(lesson.professional_audio_url);
      referenceAudioRef.current.onended = () => {
        setIsPlayingReference(false);
      };
    }

    if (isPlayingReference) {
      referenceAudioRef.current.pause();
      setIsPlayingReference(false);
    } else {
      referenceAudioRef.current.play();
      setIsPlayingReference(true);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading lesson..." />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Lesson Not Found</h2>
          <button
            onClick={() => navigate('/lessons')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/lessons')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Lessons
        </button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
        <p className="text-gray-600">{lesson.surah} • Ayah {lesson.ayah_range}</p>
      </div>

      {/* Reference Audio & Text */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Reference</h2>
          <button
            onClick={() => setShowReferenceText(!showReferenceText)}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            {showReferenceText ? 'Hide' : 'Show'} Text
          </button>
        </div>

        {/* Reference Audio Player */}
        <button
          onClick={playReferenceAudio}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors mb-4"
        >
          {isPlayingReference ? (
            <>
              <Pause className="w-5 h-5" />
              Pause Reference Audio
            </>
          ) : (
            <>
              <Volume2 className="w-5 h-5" />
              Play Reference Audio
            </>
          )}
        </button>

        {/* Arabic Text */}
        <AnimatePresence>
          {showReferenceText && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-right font-arabic text-2xl leading-relaxed text-gray-800 rtl">
                  {lesson.ayah_text}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Recording Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Recording</h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Success Indicator */}
        {isUploading && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
            <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
            <p className="text-sm text-blue-600">Analyzing your recitation with AI... This may take 10-30 seconds.</p>
          </div>
        )}

        {/* Audio Visualizer */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 h-20">
            {visualizerData.map((value, index) => (
              <motion.div
                key={index}
                className="w-3 bg-primary-500 rounded-full"
                animate={{
                  height: isRecording || isPlaying ? `${Math.max(8, value * 80)}px` : '8px'
                }}
                transition={{ duration: 0.1 }}
              />
            ))}
          </div>
          <div className="text-center mt-2">
            <span className="text-2xl font-mono text-gray-700">
              {formatTime(recordingTime)}
            </span>
          </div>
        </div>

        {/* Recording Controls */}
        <div className="flex justify-center gap-4 mb-6">
          {!isRecording && !audioBlob && (
            <button
              onClick={startRecording}
              className="px-6 py-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors flex items-center gap-2"
            >
              <Mic className="w-5 h-5" />
              Start Recording
            </button>
          )}

          {isRecording && (
            <>
              {isPaused ? (
                <button
                  onClick={resumeRecording}
                  className="px-6 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Resume
                </button>
              ) : (
                <button
                  onClick={pauseRecording}
                  className="px-6 py-3 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors flex items-center gap-2"
                >
                  <Pause className="w-5 h-5" />
                  Pause
                </button>
              )}
              
              <button
                onClick={stopRecording}
                className="px-6 py-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors flex items-center gap-2"
              >
                <Square className="w-5 h-5" />
                Stop
              </button>
            </>
          )}

          {audioBlob && !isRecording && (
            <>
              <button
                onClick={playRecording}
                className="px-6 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play
                  </>
                )}
              </button>

              <button
                onClick={resetRecording}
                className="px-6 py-3 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Re-record
              </button>

              <button
                onClick={uploadRecording}
                disabled={isUploading}
                className="px-6 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Submit for Analysis
                  </>
                )}
              </button>
            </>
          )}
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">Recording Tips:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Find a quiet environment with minimal background noise</li>
            <li>• Speak clearly and at a moderate pace</li>
            <li>• Keep the microphone at a consistent distance</li>
            <li>• Listen to the reference audio first to familiarize yourself</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RecordingPage;