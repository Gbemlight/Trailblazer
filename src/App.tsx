import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './lib/store';
import { PublicLayout } from './components/PublicLayout';
import { PortalLayout } from './components/PortalLayout';
import { AdminLayout } from './components/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import {
  AboutPage,
  FounderPage,
  PhilosophyPage,
  LibraryPage,
  HowItWorksPage,
  FaqPage,
  LegalPage,
} from './pages/public/PublicInfoPages';
import {
  JoinPage,
  ContactPage,
  SignInPage,
  ForgotPasswordPage,
} from './pages/public/JoinContactAuthPages';

// Member Portal Pages
import { PortalDashboard } from './pages/portal/PortalDashboard';
import {
  LearningHubPage,
  BookshelfPage,
  BookReaderPage,
  TeachingsLibraryPage,
} from './pages/portal/PortalLibraryPages';
import {
  PathwaysPage,
  AssignmentsPage,
  ReflectionsPage,
} from './pages/portal/PortalPathwaysAssignmentsPages';
import {
  AssessmentsPage,
  ProgressPage,
  SessionsPage,
  AnnouncementsPage,
  MemberSettingsPage,
  MemberHelpPage,
} from './pages/portal/PortalGrowthCommunityPages';

// Admin Pages
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminContentPage } from './pages/admin/AdminContentPage';
import { AdminPathwaysPage } from './pages/admin/AdminPathwaysPage';
import {
  AdminAssignmentsPage,
  AdminReflectionsPage,
  AdminAssessmentsPage,
  AdminProgressPage,
  AdminSessionsPage,
  AdminAnnouncementsPage,
  AdminAuditLogsPage,
  AdminSettingsPage,
} from './pages/admin/AdminOperationsPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const RequireMember: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMember } = useStore();
  if (!isMember) return <Navigate to="/sign-in" replace />;
  return <>{children}</>;
};

const RequireAdmin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAdmin, isMember } = useStore();
  if (!isMember) return <Navigate to="/sign-in" replace />;
  if (!isAdmin) return <Navigate to="/portal" replace />;
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/founder" element={<FounderPage />} />
            <Route path="/philosophy" element={<PhilosophyPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Secure Member Portal */}
          <Route
            path="/portal"
            element={
              <RequireMember>
                <PortalLayout />
              </RequireMember>
            }
          >
            <Route index element={<PortalDashboard />} />
            <Route path="hub" element={<LearningHubPage />} />
            <Route path="books" element={<BookshelfPage />} />
            <Route path="books/:bookId" element={<BookReaderPage />} />
            <Route path="spotify" element={<TeachingsLibraryPage type="spotify" />} />
            <Route path="youtube" element={<TeachingsLibraryPage type="youtube" />} />
            <Route path="pathways" element={<PathwaysPage />} />
            <Route path="assignments" element={<AssignmentsPage />} />
            <Route path="reflections" element={<ReflectionsPage />} />
            <Route path="assessments" element={<AssessmentsPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="sessions" element={<SessionsPage />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
            <Route path="settings" element={<MemberSettingsPage />} />
            <Route path="help" element={<MemberHelpPage />} />
          </Route>

          {/* Founder / Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route index element={<AdminOverviewPage />} />
            <Route path="members" element={<AdminMembersPage />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="pathways" element={<AdminPathwaysPage />} />
            <Route path="assignments" element={<AdminAssignmentsPage />} />
            <Route path="reflections" element={<AdminReflectionsPage />} />
            <Route path="assessments" element={<AdminAssessmentsPage />} />
            <Route path="progress" element={<AdminProgressPage />} />
            <Route path="sessions" element={<AdminSessionsPage />} />
            <Route path="announcements" element={<AdminAnnouncementsPage />} />
            <Route path="audit-logs" element={<AdminAuditLogsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
