// User and Authentication Types
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: 'learner' | 'teacher' | 'admin';
  createdAt: Date;
  progress: Record<string, number>;
}

// Lesson Types
export interface Lesson {
  id: string;
  title: string;
  surah: string;
  surah_arabic: string;
  ayah_range: string;
  ayah_text: string;
  translation?: string;
  professional_audio_url: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration_seconds: number;
  order: number;
  is_active: boolean;
  tags?: string[];
  created_at?: Date;
  updated_at?: Date;
}

// Recitation Types
export interface Recitation {
  id: string;
  userId: string;
  lessonId: string;
  audioUrl: string;
  uploadedAt: Date;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  duration: number;
  fileSize?: number;
  processingStartedAt?: Date;
  processingCompletedAt?: Date;
  errorMessage?: string;
}

// Feedback Types
export interface PronunciationFeedback {
  score: number;
  missedWords: string[];
  mispronounced: Array<{
    word: string;
    expected: string;
    actual: string;
  }>;
  accuracy: number;
}

export interface TajweedRule {
  name: string;
  nameArabic: string;
  description: string;
  violated: boolean;
  instances: Array<{
    word: string;
    position: number;
    suggestion: string;
  }>;
}

export interface TajweedFeedback {
  score: number;
  rulesChecked: TajweedRule[];
  totalViolations: number;
  suggestions: string[];
}

export interface FluencyFeedback {
  score: number;
  pace: 'too_slow' | 'optimal' | 'too_fast';
  pauseAccuracy: number;
  consistency: number;
  hesitations: number;
}

export interface AIFeedback {
  id: string;
  recitationId: string;
  userId: string;
  lessonId: string;
  overallScore: number;
  transcription: string;
  feedback: {
    pronunciation: PronunciationFeedback;
    tajweed: TajweedFeedback;
    fluency: FluencyFeedback;
  };
  suggestions: string[];
  improvement_areas: string[];
  strengths: string[];
  createdAt: Date;
  processingTime?: number;
}

// Progress Types
export interface UserProgress {
  userId: string;
  lessonId: string;
  attempts: number;
  bestScore: number;
  averageScore: number;
  lastAttemptDate: Date;
  totalPracticeTime: number;
  completionStatus: 'not_started' | 'in_progress' | 'completed' | 'mastered';
  scores: number[];
  improvements: Array<{
    date: Date;
    previousScore: number;
    newScore: number;
    area: string;
  }>;
}

// Statistics Types
export interface UserStatistics {
  totalRecitations: number;
  totalPracticeTime: number;
  averageScore: number;
  streakDays: number;
  lessonsCompleted: number;
  lessonsMastered: number;
  strongestArea: string;
  weakestArea: string;
  recentActivity: Array<{
    date: Date;
    lessonId: string;
    score: number;
  }>;
}

// Audio Recording Types
export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  audioBlob: Blob | null;
  audioUrl: string | null;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: Date;
}

// Navigation Types
export interface NavItem {
  label: string;
  path: string;
  icon: string;
  requiresAuth: boolean;
}

// Settings Types
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'ar';
  recitationSpeed: 'slow' | 'medium' | 'fast';
  autoPlayReference: boolean;
  showTranslation: boolean;
  notifications: {
    enabled: boolean;
    dailyReminder: boolean;
    reminderTime: string;
    achievements: boolean;
  };
  accessibility: {
    fontSize: 'small' | 'medium' | 'large' | 'extra-large';
    highContrast: boolean;
    reducedMotion: boolean;
  };
}

// Palestine Support Types
export interface PalestineCause {
  id: string;
  title: string;
  description: string;
  organization: string;
  targetAmount: number;
  raisedAmount: number;
  supporters: number;
  imageUrl: string;
  verificationUrl: string;
  createdAt: Date;
  status: 'active' | 'completed' | 'verified';
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'achievement' | 'reminder' | 'feedback' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// Achievement Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'recitation' | 'consistency' | 'improvement' | 'mastery';
  requirement: {
    type: string;
    value: number;
  };
  unlockedAt?: Date;
  progress: number;
}

// Session Types
export interface PracticeSession {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  lessonsAttempted: string[];
  totalScore: number;
  duration: number;
  achievements: string[];
}

// Export commonly used type guards
export const isLesson = (obj: any): obj is Lesson => {
  return obj && typeof obj.id === 'string' && typeof obj.title === 'string';
};

export const isRecitation = (obj: any): obj is Recitation => {
  return obj && typeof obj.id === 'string' && typeof obj.userId === 'string';
};

export const isFeedback = (obj: any): obj is AIFeedback => {
  return obj && typeof obj.id === 'string' && typeof obj.overallScore === 'number';
};
