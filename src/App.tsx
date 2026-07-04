import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthModal from './components/auth/AuthModal';
import AdminAuthModal from './components/auth/AdminAuthModal';
import AuthRedirect from './components/auth/AuthRedirect';
import SiteLayout from './components/layout/SiteLayout';
import AdminLayout from './components/layout/AdminLayout';
import HomePage from './pages/HomePage';
import ExamsPage from './pages/ExamsPage';
import ExamCategoryPage from './pages/ExamCategoryPage';
import ExamDetailPage from './pages/ExamDetailPage';
import TestSeriesPage from './pages/TestSeriesPage';
import TestSeriesDetailPage from './pages/TestSeriesDetailPage';
import SuperCoachingPage from './pages/SuperCoachingPage';
import LiveClassesPage from './pages/LiveClassesPage';
import PreviousYearPapersPage from './pages/PreviousYearPapersPage';
import BooksPage from './pages/BooksPage';
import PassPage from './pages/PassPage';
import RankPredictorPage from './pages/RankPredictorPage';
import IASPreparationPage from './pages/IASPreparationPage';
import PracticePage from './pages/PracticePage';
import PracticeTopicPage from './pages/PracticeTopicPage';
import StudyNotesPage from './pages/StudyNotesPage';
import GKCurrentAffairsPage from './pages/GKCurrentAffairsPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import DoubtsPage from './pages/DoubtsPage';
import ReferEarnPage from './pages/ReferEarnPage';
import OurSelectionsPage from './pages/OurSelectionsPage';
import CareersPage from './pages/CareersPage';
import AboutPage from './pages/AboutPage';
import FreeQuizzesPage from './pages/FreeQuizzesPage';
import GetStartedPage from './pages/GetStartedPage';
import StaticPage from './pages/StaticPage';
import PreTestPage from './pages/PreTestPage';
import ExamPage from './pages/ExamPage';
import ReviewPage from './pages/ReviewPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <>
      <AuthModal />
      <AdminAuthModal />
      <AuthRedirect />
      <Routes>
      {/* Marketing & browse pages with site chrome */}
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="exams" element={<ExamsPage />} />
        <Route path="exams/:categorySlug" element={<ExamCategoryPage />} />
        <Route path="exams/:categorySlug/:examSlug" element={<ExamDetailPage />} />
        <Route path="test-series" element={<TestSeriesPage />} />
        <Route path="test-series/:slug" element={<TestSeriesDetailPage />} />
        <Route path="super-coaching" element={<SuperCoachingPage />} />
        <Route path="live-classes" element={<LiveClassesPage />} />
        <Route path="previous-year-papers" element={<PreviousYearPapersPage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="pass" element={<PassPage />} />
        <Route path="rank-predictor" element={<RankPredictorPage />} />
        <Route path="ias-preparation" element={<IASPreparationPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="practice/:topicSlug" element={<PracticeTopicPage />} />
        <Route path="study-notes" element={<StudyNotesPage />} />
        <Route path="gk-current-affairs" element={<GKCurrentAffairsPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogDetailPage />} />
        <Route path="doubts" element={<DoubtsPage />} />
        <Route path="refer-and-earn" element={<ReferEarnPage />} />
        <Route path="our-selections" element={<OurSelectionsPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="free-quizzes" element={<FreeQuizzesPage />} />
        <Route path="get-started" element={<GetStartedPage />} />
        <Route
          path="terms"
          element={
            <StaticPage
              title="Terms of Service"
              content={[
                'By using Prepbest, you agree to these terms of service. The platform provides educational content and mock tests for exam preparation purposes.',
                'Users are responsible for maintaining the confidentiality of their account credentials. Content on the platform is for personal, non-commercial use only.',
                'We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.',
              ]}
            />
          }
        />
        <Route
          path="privacy"
          element={
            <StaticPage
              title="Privacy Policy"
              content={[
                'Prepbest respects your privacy. We collect information necessary to provide our services, including account details and test performance data.',
                'Your data is used to personalize your learning experience, generate performance analytics, and improve our platform. We do not sell your personal information to third parties.',
                'You may request deletion of your account and associated data at any time by contacting our support team.',
              ]}
            />
          }
        />
      </Route>

      {/* Full-screen exam flows — no site chrome */}
      <Route path="mock/:examSlug/pretest" element={<PreTestPage />} />
      <Route path="mock/:examSlug/exam" element={<ExamPage />} />
      <Route path="mock/:examSlug/review" element={<ReviewPage />} />

      {/* Admin portal — separate layout, no consumer header */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminPage />} />
      </Route>
    </Routes>
    </>
  );
}
