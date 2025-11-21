import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Calendar, Target, Award, BarChart3, 
  Clock, Book, Star, Filter, Download
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const ProgressPage: React.FC = () => {
  const { userProfile } = useAuth();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');

  // Sample progress data
  const progressData = {
    week: [
      { day: 'Mon', score: 85, sessions: 2 },
      { day: 'Tue', score: 88, sessions: 1 },
      { day: 'Wed', score: 82, sessions: 3 },
      { day: 'Thu', score: 90, sessions: 2 },
      { day: 'Fri', score: 92, sessions: 1 },
      { day: 'Sat', score: 86, sessions: 2 },
      { day: 'Sun', score: 89, sessions: 1 }
    ]
  };

  const stats = {
    totalSessions: 45,
    totalTime: '12h 30m',
    averageScore: 87,
    improvement: 15,
    streak: 7,
    completedLessons: 8,
    masteredLessons: 3
  };

  const lessonProgress = [
    { name: 'Al-Fatihah', attempts: 12, bestScore: 95, status: 'mastered' },
    { name: 'Al-Ikhlas', attempts: 8, bestScore: 92, status: 'mastered' },
    { name: 'An-Nas', attempts: 6, bestScore: 88, status: 'completed' },
    { name: 'Al-Falaq', attempts: 5, bestScore: 85, status: 'completed' },
    { name: 'Ayatul Kursi', attempts: 3, bestScore: 78, status: 'in_progress' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'text-green-600 bg-green-50';
      case 'completed':
        return 'text-blue-600 bg-blue-50';
      case 'in_progress':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'Mastered';
      case 'completed':
        return 'Completed';
      case 'in_progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Progress</h1>
        <p className="text-gray-600">Track your Quran learning journey and improvements</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-6 h-6 text-green-500" />
            <span className="text-sm text-green-600 font-medium">+{stats.improvement}%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.averageScore}%</div>
          <div className="text-sm text-gray-600">Average Score</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-6 h-6 text-orange-500" />
            <span className="text-sm font-medium text-orange-600">🔥 {stats.streak}</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.streak} days</div>
          <div className="text-sm text-gray-600">Current Streak</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalTime}</div>
          <div className="text-sm text-gray-600">Total Time</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <Book className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.completedLessons}</div>
          <div className="text-sm text-gray-600">Lessons Completed</div>
        </motion.div>
      </div>

      {/* Progress Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-md p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            Performance Trend
          </h2>
          <div className="flex gap-2">
            {(['week', 'month', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  timeRange === range
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'All Time'}
              </button>
            ))}
          </div>
        </div>

        {/* Simple Chart Visualization */}
        <div className="h-64 flex items-end justify-between gap-2">
          {progressData.week.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex flex-col items-center mb-2">
                <span className="text-xs font-medium text-gray-700 mb-1">
                  {data.score}%
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(data.score / 100) * 180}px` }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg"
                  style={{ maxHeight: '180px' }}
                />
              </div>
              <span className="text-xs text-gray-600">{data.day}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Lesson Progress Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-md overflow-hidden"
      >
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Target className="w-6 h-6" />
            Lesson Progress
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lesson
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attempts
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Best Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {lessonProgress.map((lesson, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Book className="w-5 h-5 text-primary-600 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{lesson.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {lesson.attempts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <span className={`text-sm font-bold ${
                        lesson.bestScore >= 90 ? 'text-green-600' :
                        lesson.bestScore >= 70 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {lesson.bestScore}%
                      </span>
                      {lesson.bestScore >= 90 && (
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lesson.status)}`}>
                      {getStatusLabel(lesson.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          lesson.status === 'mastered' ? 'bg-green-500' :
                          lesson.status === 'completed' ? 'bg-blue-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${lesson.bestScore}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Export Button */}
      <div className="mt-8 flex justify-end">
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
          <Download className="w-5 h-5" />
          Export Progress Report
        </button>
      </div>
    </div>
  );
};

export default ProgressPage;
