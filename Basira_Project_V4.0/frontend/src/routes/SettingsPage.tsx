import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, User, Bell, Moon, Globe, Volume2, 
  Shield, CreditCard, HelpCircle, LogOut, Save
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const SettingsPage: React.FC = () => {
  const { user, logout } = useAuth();
  
  const [settings, setSettings] = useState({
    notifications: {
      enabled: true,
      dailyReminder: true,
      reminderTime: '09:00',
      achievements: true,
      weeklyReport: false
    },
    appearance: {
      theme: 'light' as 'light' | 'dark' | 'auto',
      fontSize: 'medium' as 'small' | 'medium' | 'large',
      arabicFont: 'noto' as 'noto' | 'traditional'
    },
    audio: {
      autoPlayReference: false,
      recitationSpeed: 'medium' as 'slow' | 'medium' | 'fast',
      volume: 80
    },
    privacy: {
      shareProgress: false,
      publicProfile: false,
      dataCollection: true
    }
  });

  const [activeTab, setActiveTab] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Moon },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'help', label: 'Help', icon: HelpCircle }
  ];

  const handleSettingChange = (category: string, setting: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSaveSettings = () => {
    // Save settings to Firebase
    console.log('Saving settings:', settings);
    setHasChanges(false);
    // Show success toast
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
        <p className="text-gray-600">Customize your learning experience</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">General Settings</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue={user?.displayName || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue={user?.email || ''}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Language
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option value="en">English</option>
                    <option value="ar">Arabic</option>
                    <option value="ur">Urdu</option>
                  </select>
                </div>

                <div className="pt-4 border-t">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Notification Preferences</h2>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Enable Notifications</p>
                      <p className="text-sm text-gray-600">Receive notifications about your progress</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.enabled}
                      onChange={(e) => handleSettingChange('notifications', 'enabled', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>

                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Daily Reminder</p>
                      <p className="text-sm text-gray-600">Remind me to practice daily</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.dailyReminder}
                      onChange={(e) => handleSettingChange('notifications', 'dailyReminder', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>

                  {settings.notifications.dailyReminder && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reminder Time
                      </label>
                      <input
                        type="time"
                        value={settings.notifications.reminderTime}
                        onChange={(e) => handleSettingChange('notifications', 'reminderTime', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  )}

                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Achievement Notifications</p>
                      <p className="text-sm text-gray-600">Notify me when I unlock achievements</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.achievements}
                      onChange={(e) => handleSettingChange('notifications', 'achievements', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>

                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Weekly Progress Report</p>
                      <p className="text-sm text-gray-600">Email me a weekly summary</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.weeklyReport}
                      onChange={(e) => handleSettingChange('notifications', 'weeklyReport', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Appearance</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Theme
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['light', 'dark', 'auto'] as const).map((theme) => (
                      <button
                        key={theme}
                        onClick={() => handleSettingChange('appearance', 'theme', theme)}
                        className={`px-4 py-2 rounded-lg border-2 ${
                          settings.appearance.theme === theme
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {theme.charAt(0).toUpperCase() + theme.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Font Size
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['small', 'medium', 'large'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => handleSettingChange('appearance', 'fontSize', size)}
                        className={`px-4 py-2 rounded-lg border-2 ${
                          settings.appearance.fontSize === size
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {size.charAt(0).toUpperCase() + size.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Arabic Font Style
                  </label>
                  <select 
                    value={settings.appearance.arabicFont}
                    onChange={(e) => handleSettingChange('appearance', 'arabicFont', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="noto">Noto Naskh (Modern)</option>
                    <option value="traditional">Traditional Arabic</option>
                  </select>
                </div>
              </div>
            )}

            {/* Audio Settings */}
            {activeTab === 'audio' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Audio Settings</h2>
                
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Auto-play Reference Audio</p>
                    <p className="text-sm text-gray-600">Automatically play reference when entering lesson</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.audio.autoPlayReference}
                    onChange={(e) => handleSettingChange('audio', 'autoPlayReference', e.target.checked)}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                  />
                </label>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recitation Speed
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['slow', 'medium', 'fast'] as const).map((speed) => (
                      <button
                        key={speed}
                        onClick={() => handleSettingChange('audio', 'recitationSpeed', speed)}
                        className={`px-4 py-2 rounded-lg border-2 ${
                          settings.audio.recitationSpeed === speed
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {speed.charAt(0).toUpperCase() + speed.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Volume: {settings.audio.volume}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.audio.volume}
                    onChange={(e) => handleSettingChange('audio', 'volume', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Privacy Settings</h2>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Share Progress</p>
                      <p className="text-sm text-gray-600">Allow others to see your learning progress</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.privacy.shareProgress}
                      onChange={(e) => handleSettingChange('privacy', 'shareProgress', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>

                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Public Profile</p>
                      <p className="text-sm text-gray-600">Make your profile visible to other users</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.privacy.publicProfile}
                      onChange={(e) => handleSettingChange('privacy', 'publicProfile', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>

                  <label className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Analytics & Improvement</p>
                      <p className="text-sm text-gray-600">Help us improve by sharing anonymous usage data</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.privacy.dataCollection}
                      onChange={(e) => handleSettingChange('privacy', 'dataCollection', e.target.checked)}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t">
                  <button className="text-red-600 hover:text-red-700 text-sm">
                    Delete My Account
                  </button>
                </div>
              </div>
            )}

            {/* Billing Settings */}
            {activeTab === 'billing' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Billing & Subscription</h2>
                
                <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
                  <h3 className="font-semibold text-primary-900 mb-2">Current Plan: Free</h3>
                  <p className="text-sm text-primary-700 mb-4">
                    You're using the free plan with basic features
                  </p>
                  <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    Upgrade to Premium
                  </button>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Premium Benefits</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      Unlimited lessons and recordings
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      Advanced AI feedback and analysis
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      Priority access to live teachers
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      Detailed progress reports
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* Help Settings */}
            {activeTab === 'help' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Help & Support</h2>
                
                <div className="space-y-4">
                  <a href="#" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <h3 className="font-medium text-gray-900 mb-1">Getting Started Guide</h3>
                    <p className="text-sm text-gray-600">Learn how to use Basira effectively</p>
                  </a>

                  <a href="#" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <h3 className="font-medium text-gray-900 mb-1">FAQs</h3>
                    <p className="text-sm text-gray-600">Answers to commonly asked questions</p>
                  </a>

                  <a href="#" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <h3 className="font-medium text-gray-900 mb-1">Contact Support</h3>
                    <p className="text-sm text-gray-600">Get help from our support team</p>
                  </a>

                  <a href="#" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <h3 className="font-medium text-gray-900 mb-1">Report a Bug</h3>
                    <p className="text-sm text-gray-600">Help us improve by reporting issues</p>
                  </a>
                </div>
              </div>
            )}
          </motion.div>

          {/* Save Button */}
          {hasChanges && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex justify-end"
            >
              <button
                onClick={handleSaveSettings}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Save className="w-5 h-5" />
                Save Changes
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
