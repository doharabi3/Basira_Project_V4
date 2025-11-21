import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, Users, Calendar, Clock, Star, ChevronRight,
  Globe, Mic, MicOff, VideoOff, Phone, MessageSquare
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const LiveSessionPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedTeacher, setSelectedTeacher] = useState<string | null>(null);

  const teachers = [
    {
      id: '1',
      name: 'Sheikh Ahmad Hassan',
      avatar: '/avatars/teacher1.jpg',
      rating: 4.9,
      students: 1250,
      speciality: 'Tajweed & Memorization',
      languages: ['Arabic', 'English'],
      availability: 'Available Now',
      price: '$25/hour'
    },
    {
      id: '2',
      name: 'Ustadha Fatima Al-Zahra',
      avatar: '/avatars/teacher2.jpg',
      rating: 4.8,
      students: 980,
      speciality: 'Quran Recitation',
      languages: ['Arabic', 'English', 'Urdu'],
      availability: 'Next slot: 2:00 PM',
      price: '$20/hour'
    },
    {
      id: '3',
      name: 'Sheikh Ibrahim Malik',
      avatar: '/avatars/teacher3.jpg',
      rating: 4.95,
      students: 2100,
      speciality: 'Advanced Tajweed',
      languages: ['Arabic', 'English', 'French'],
      availability: 'Next slot: Tomorrow',
      price: '$30/hour'
    }
  ];

  const upcomingSessions = [
    {
      id: '1',
      teacher: 'Sheikh Ahmad Hassan',
      date: 'Today',
      time: '3:00 PM - 4:00 PM',
      topic: 'Surah Al-Baqarah - Ayah 1-5',
      type: 'One-on-One'
    },
    {
      id: '2',
      teacher: 'Ustadha Fatima Al-Zahra',
      date: 'Tomorrow',
      time: '10:00 AM - 11:00 AM',
      topic: 'Tajweed Rules Practice',
      type: 'Group Session'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Live Sessions</h1>
        <p className="text-gray-600">
          Learn directly from qualified teachers in personalized sessions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Teachers</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
            <Users className="w-8 h-8 text-primary-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sessions Today</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
            <Calendar className="w-8 h-8 text-green-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
            </div>
            <Star className="w-8 h-8 text-yellow-500 fill-current" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Languages</p>
              <p className="text-2xl font-bold text-gray-900">12+</p>
            </div>
            <Globe className="w-8 h-8 text-purple-500" />
          </div>
        </motion.div>
      </div>

      {/* Your Upcoming Sessions */}
      {upcomingSessions.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Upcoming Sessions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingSessions.map((session) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{session.topic}</h3>
                    <p className="text-sm text-gray-600">{session.teacher}</p>
                  </div>
                  <span className="px-2 py-1 bg-primary-600 text-white text-xs rounded-full">
                    {session.type}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {session.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {session.time}
                  </div>
                </div>
                <button className="mt-3 w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  Join Session
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Available Teachers */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Teachers</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                {/* Teacher Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {teacher.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                    <p className="text-sm text-gray-600">{teacher.speciality}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{teacher.rating}</span>
                      <span className="text-sm text-gray-500">({teacher.students} students)</span>
                    </div>
                  </div>
                </div>

                {/* Teacher Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Globe className="w-4 h-4" />
                    <span>{teacher.languages.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-600 font-medium">
                      {teacher.availability}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {teacher.price}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2">
                    <Video className="w-4 h-4" />
                    Book Session
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-8 text-white text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Become a Teacher</h2>
        <p className="mb-6 opacity-90">
          Share your knowledge and help others learn the Quran
        </p>
        <button className="px-6 py-3 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
          Apply Now
          <ChevronRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
};

export default LiveSessionPage;
