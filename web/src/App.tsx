import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PageSkeleton } from './components/PageSkeleton';
import { ROUTES } from './constants/academy';
import { AuthSyncProvider } from './lib/AuthSyncProvider';
import { HomePage } from './pages/HomePage';

const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const CertificationDetailPage = lazy(() =>
  import('./pages/CertificationDetailPage').then((m) => ({ default: m.CertificationDetailPage }))
);
const CertificationsPage = lazy(() =>
  import('./pages/CertificationsPage').then((m) => ({ default: m.CertificationsPage }))
);
const RoleDetailPage = lazy(() =>
  import('./pages/RoleDetailPage').then((m) => ({ default: m.RoleDetailPage }))
);
const CoursePage = lazy(() =>
  import('./pages/CoursePage').then((m) => ({ default: m.CoursePage }))
);
const LessonPage = lazy(() =>
  import('./pages/LessonPage').then((m) => ({ default: m.LessonPage }))
);
const NotebookPage = lazy(() =>
  import('./pages/NotebookPage').then((m) => ({ default: m.NotebookPage }))
);
const RoadmapsPage = lazy(() =>
  import('./pages/RoadmapsPage').then((m) => ({ default: m.RoadmapsPage }))
);
const UpdatesPage = lazy(() =>
  import('./pages/UpdatesPage').then((m) => ({ default: m.UpdatesPage }))
);

export const App: React.FC = () => {
  return (
    <AuthSyncProvider>
      <BrowserRouter>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.CERTIFICATIONS} element={<CertificationsPage />} />
              <Route path={ROUTES.CERTIFICATION_PATTERN} element={<CertificationDetailPage />} />
              <Route path={ROUTES.ROADMAPS} element={<RoadmapsPage />} />
              <Route path={ROUTES.ROLE_PATTERN} element={<RoleDetailPage />} />
              <Route path={ROUTES.UPDATES} element={<UpdatesPage />} />
              <Route path={ROUTES.DASHBOARD} element={<NotebookPage />} />
              <Route path={ROUTES.NOTEBOOK} element={<NotebookPage defaultTab="notes" />} />
              <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />
              <Route path={ROUTES.COURSE_PATTERN} element={<CoursePage />} />
              <Route path={ROUTES.LESSON_PATTERN} element={<LessonPage />} />
              <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthSyncProvider>
  );
};

export default App;
