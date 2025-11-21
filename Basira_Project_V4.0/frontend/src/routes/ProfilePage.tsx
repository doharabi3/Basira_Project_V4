import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Calendar, Award, Target, BookOpen, 
  Clock, TrendingUp, Star, Edit2, Camera
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const ProfilePage: React.FC = () => {
  const { user, userProfile } = useAuth();

  const achievements = [
    { id: '1', name: 'First Steps', description: 'Complete your first lesson', icon: '🌟', unlocked: true },
    { id: '2', name: 'Consistent Learner', description: '7-day streak', icon: '🔥', unlocked: true },
    { id: '3', name: 'Tajweed Master', description: 'Score 90% in Tajweed', icon: '👑', unlocked: false },
    { id: '4', name: 'Hafiz Journey', description: 'Memorize 10 Surahs', icon: '📖', unlocked: false },
  ];

  const recentActivity = [
    { date: '2024-01-20', lesson: 'Al-Fatihah', score: 92 },
    { date: '2024-01-19', lesson: 'Al-Ikhlas', score: 88 },
    { date: '2024-01-18', lesson: 'An-Nas', score: 85 },
    { date: '2024-01-17', lesson: 'Al-Falaq', score: 90 },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-md p-6 mb-6"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Profile'}
                className="w-32 h-32 rounded-full object-cover"
              />
            ) : (
              <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                {user?.displayName?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors">
              <Camera className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.displayName || 'Learner'}
              </h1>
              <button className="p-1 text-gray-400 hover:text-gray-600">
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Calendar className="w-4 h-4" />
                <span>Joined {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString() : 'Recently'}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">
                  {userProfile?.totalRecitations || 0}
                </div>
                <div className="text-sm text-gray-600">Recitations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {userProfile?.averageScore || 0}%
                </div>
                <div className="text-sm text-gray-600">Avg Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {Object.keys(userProfile?.progress || {}).length}
                </div>
                <div className="text-sm text-gray-600">Lessons</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-md p-6 mb-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-500" />
          Achievements
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg text-center ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-300'
                  : 'bg-gray-50 border border-gray-200 opacity-50'
              }`}
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h3 className="font-medium text-sm text-gray-900">{achievement.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Clock className="w-6 h-6 text-primary-600" />
          Recent Activity
        </h2>
        
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-primary-600" />
                <div>
                  <p className="font-medium text-gray-900">{activity.lesson}</p>
                  <p className="text-sm text-gray-600">{activity.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-lg font-bold ${
                  activity.score >= 90 ? 'text-green-600' : 
                  activity.score >= 70 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {activity.score}%
                </span>
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
