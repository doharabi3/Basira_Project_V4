import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, Globe, Users, TrendingUp, ExternalLink, 
  Shield, Award, Info, DollarSign
} from 'lucide-react';

const PalestinePage: React.FC = () => {
  const causes = [
    {
      id: '1',
      title: 'Emergency Medical Aid',
      organization: 'Palestine Red Crescent Society',
      description: 'Providing urgent medical supplies and healthcare services to hospitals in Gaza',
      targetAmount: 100000,
      raisedAmount: 78500,
      supporters: 1234,
      imageUrl: '/images/medical-aid.jpg',
      verificationUrl: 'https://www.palestinercs.org/',
      urgency: 'critical'
    },
    {
      id: '2',
      title: 'Education for Children',
      organization: 'UNRWA',
      description: 'Supporting schools and educational programs for displaced Palestinian children',
      targetAmount: 50000,
      raisedAmount: 32000,
      supporters: 856,
      imageUrl: '/images/education.jpg',
      verificationUrl: 'https://www.unrwa.org/',
      urgency: 'high'
    },
    {
      id: '3',
      title: 'Food & Water Relief',
      organization: 'Islamic Relief',
      description: 'Delivering essential food packages and clean water to families in need',
      targetAmount: 75000,
      raisedAmount: 61000,
      supporters: 1456,
      imageUrl: '/images/food-relief.jpg',
      verificationUrl: 'https://islamic-relief.org/',
      urgency: 'critical'
    }
  ];

  const impactStats = [
    { value: '$2.5M', label: 'Total Raised', icon: DollarSign },
    { value: '15,000+', label: 'Families Helped', icon: Users },
    { value: '100%', label: 'Transparency', icon: Shield },
    { value: '10%', label: 'Platform Contribution', icon: Heart }
  ];

  const getProgressPercentage = (raised: number, target: number) => {
    return Math.min((raised / target) * 100, 100);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-white to-red-600 opacity-90">
        <div className="absolute inset-0 bg-black opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Supporting Palestinian Humanitarian Causes
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 drop-shadow">
              10% of Basira's revenue goes directly to verified Palestinian humanitarian organizations
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-white/90 backdrop-blur rounded-lg shadow-lg"
              >
                <p className="text-sm text-gray-600">Total Contributed</p>
                <p className="text-2xl font-bold text-green-600">$2,500,000+</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-white/90 backdrop-blur rounded-lg shadow-lg"
              >
                <p className="text-sm text-gray-600">Active Supporters</p>
                <p className="text-2xl font-bold text-red-600">10,000+</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Causes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Active Humanitarian Causes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your Quran learning journey directly supports these verified causes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {causes.map((cause, index) => (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Urgency Badge */}
                {cause.urgency === 'critical' && (
                  <div className="bg-red-600 text-white text-center py-1 text-sm font-semibold">
                    URGENT NEED
                  </div>
                )}
                
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Heart className="w-16 h-16 text-gray-400" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{cause.title}</h3>
                  <p className="text-sm text-primary-600 mb-3">{cause.organization}</p>
                  <p className="text-gray-600 mb-4">{cause.description}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(cause.raisedAmount)}
                      </span>
                      <span className="text-gray-600">
                        of {formatCurrency(cause.targetAmount)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${getProgressPercentage(cause.raisedAmount, cause.targetAmount)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full"
                      />
                    </div>
                    <div className="flex justify-between mt-1 text-xs text-gray-500">
                      <span>{cause.supporters} supporters</span>
                      <span>{Math.round(getProgressPercentage(cause.raisedAmount, cause.targetAmount))}% funded</span>
                    </div>
                  </div>

                  {/* Verification Link */}
                  <a
                    href={cause.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700"
                  >
                    <Shield className="w-4 h-4" />
                    Verified Organization
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Your Learning Helps</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                step: '1',
                title: 'Learn & Practice',
                description: 'Use Basira to improve your Quran recitation with AI feedback'
              },
              {
                step: '2',
                title: 'Automatic Contribution',
                description: '10% of all subscription and session fees go to Palestinian causes'
              },
              {
                step: '3',
                title: 'Verified Distribution',
                description: 'Funds are sent directly to verified humanitarian organizations'
              },
              {
                step: '4',
                title: 'Track Impact',
                description: 'See real-time updates on how your contributions make a difference'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900">Our Transparency Promise</h2>
            </div>
            
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p>All partner organizations are thoroughly vetted and verified</p>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p>Monthly reports showing exactly where funds are distributed</p>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p>Direct partnerships with internationally recognized organizations</p>
              </div>
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p>100% of the pledged 10% goes to causes - no administrative fees taken</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Note:</strong> Basira is committed to supporting humanitarian causes regardless of political affiliations. 
                Our focus is solely on helping those in need through education and verified charitable organizations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Heart className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Learn Quran, Support Humanity
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Every lesson you complete, every subscription you maintain, directly helps Palestinian families in need
            </p>
            <button className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Start Learning & Giving
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PalestinePage;
