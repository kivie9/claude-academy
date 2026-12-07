import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { ROUTES } from './constants/academy';
import { AuthSyncProvider } from './lib/AuthSyncProvider';
import { lazyWithRetry } from './lib/lazyWithRetry';
import { HomePage } from './pages/HomePage';

const AccountPage = lazyWithRetry(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const CertificationDetailPage = lazyWithRetry(() =>
  import('./pages/CertificationDetailPage').then((m) => ({ default: m.CertificationDetailPage }))
);
const CertificationsPage = lazyWithRetry(() =>
  import('./pages/CertificationsPage').then((m) => ({ default: m.CertificationsPage }))
);
const RoleDetailPage = lazyWithRetry(() =>
  import('./pages/RoleDetailPage').then((m) => ({ default: m.RoleDetailPage }))
);
const CoursePage = lazyWithRetry(() =>
  import('./pages/CoursePage').then((m) => ({ default: m.CoursePage }))
);
const CourseQuizPage = lazyWithRetry(() =>
  import('./pages/CourseQuizPage').then((m) => ({ default: m.CourseQuizPage }))
);
const LessonPage = lazyWithRetry(() =>
  import('./pages/LessonPage').then((m) => ({ default: m.LessonPage }))
);
const NotebookPage = lazyWithRetry(() =>
  import('./pages/NotebookPage').then((m) => ({ default: m.NotebookPage }))
);
const RoadmapsPage = lazyWithRetry(() =>
  import('./pages/RoadmapsPage').then((m) => ({ default: m.RoadmapsPage }))
);
const UpdatesPage = lazyWithRetry(() =>
  import('./pages/UpdatesPage').then((m) => ({ default: m.UpdatesPage }))
);
const CheatSheetsPage = lazyWithRetry(() =>
  import('./pages/CheatSheetsPage').then((m) => ({ default: m.CheatSheetsPage }))
);

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthSyncProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.CERTIFICATIONS} element={<CertificationsPage />} />
              <Route path={ROUTES.CERTIFICATION_PATTERN} element={<CertificationDetailPage />} />
              <Route path={ROUTES.ROADMAPS} element={<RoadmapsPage />} />
              <Route path={ROUTES.ROLE_PATTERN} element={<RoleDetailPage />} />
              <Route path={ROUTES.UPDATES} element={<UpdatesPage />} />
              <Route path={ROUTES.CHEATSHEETS} element={<CheatSheetsPage />} />
              <Route path={ROUTES.DASHBOARD} element={<NotebookPage />} />
              <Route path={ROUTES.NOTEBOOK} element={<NotebookPage defaultTab="notes" />} />
              <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />
              <Route path={ROUTES.COURSE_PATTERN} element={<CoursePage />} />
              <Route path={ROUTES.COURSE_QUIZ_PATTERN} element={<CourseQuizPage />} />
              <Route path={ROUTES.LESSON_PATTERN} element={<LessonPage />} />
              <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthSyncProvider>
    </ErrorBoundary>
  );
};

export default App;
