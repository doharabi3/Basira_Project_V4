import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { MainLayout } from '@/layouts/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Toaster } from '@/components/Toaster';

// Lazy load pages for better performance
const HomePage = lazy(() => import('@/routes/HomePage'));
const LoginPage = lazy(() => import('@/routes/LoginPage'));
const LessonsPage = lazy(() => import('@/routes/LessonsPage'));
const RecordingPage = lazy(() => import('@/routes/RecordingPage'));
const FeedbackPage = lazy(() => import('@/routes/FeedbackPage'));
const LiveSessionPage = lazy(() => import('@/routes/LiveSessionPage'));
const PalestinePage = lazy(() => import('@/routes/PalestinePage'));
const ProfilePage = lazy(() => import('@/routes/ProfilePage'));
const ProgressPage = lazy(() => import('@/routes/ProgressPage'));
const SettingsPage = lazy(() => import('@/routes/SettingsPage'));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
              <LoadingSpinner size="lg" />
            </div>
          }>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/palestine" element={<PalestinePage />} />

              {/* Protected Routes with Layout */}
              <Route element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }>
                <Route path="/lessons" element={<LessonsPage />} />
                <Route path="/recording/:lessonId" element={<RecordingPage />} />
                <Route path="/feedback/:recitationId" element={<FeedbackPage />} />
                <Route path="/live" element={<LiveSessionPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              {/* Catch all - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          {/* Global Toast Notifications */}
          <Toaster />
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
