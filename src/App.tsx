import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AccessibilityDrawer } from './components/accessibility/AccessibilityDrawer';
import { SkipLink } from './components/common/SkipLink';
import { ToastRegion } from './components/common/ToastRegion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CompletionModal } from './components/player/CompletionModal';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AppProvider } from './context/AppContext';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AuthPage } from './pages/AuthPage';
import { CartPage } from './pages/CartPage';
import { CertificateViewPage } from './pages/CertificateViewPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { CompareCoursesPage } from './pages/CompareCoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CoursePlayerPage } from './pages/CoursePlayerPage';
import { CoursesPage } from './pages/CoursesPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPages';
import { InstructorDashboardPage } from './pages/InstructorDashboardPage';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { MyLearningPage } from './pages/MyLearningPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PricingPage } from './pages/PricingPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';

const ScrollManager: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const AppRoutes: React.FC = () => {
  return (
    <>
      <ScrollManager />
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/course/:slug" element={<CourseDetailPage />} />
          <Route path="/learn/:slug" element={<CoursePlayerPage />} />
          <Route path="/learn/:slug/lesson/:lessonId" element={<CoursePlayerPage />} />
          <Route path="/dashboard" element={<StudentDashboardPage />} />
          <Route path="/my-learning" element={<MyLearningPage />} />
          <Route path="/wishlist" element={<MyLearningPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/certificates/:certificateId" element={<CertificateViewPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/subscriptions" element={<PricingPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/planner" element={<StudyPlannerPage />} />
          <Route path="/paths" element={<LearningPathsPage />} />
          <Route path="/compare" element={<CompareCoursesPage />} />
          <Route path="/instructor" element={<InstructorDashboardPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/profile" element={<ProfileSettingsPage />} />
          <Route path="/settings" element={<ProfileSettingsPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="/about" element={<InfoPage page="about" />} />
          <Route path="/help" element={<InfoPage page="help" />} />
          <Route path="/privacy" element={<InfoPage page="privacy" />} />
          <Route path="/terms" element={<InfoPage page="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <AccessibilityDrawer />
      <CompletionModal />
      <ToastRegion />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AccessibilityProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </AccessibilityProvider>
    </BrowserRouter>
  );
}

export default App;
