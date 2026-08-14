import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Playbooks from '../pages/Playbooks';
import Tools from '../pages/Tools';
import Workspace from '../pages/Workspace';
import Profile from '../pages/Profile';
import ToolPage from '../pages/tools/ToolPage';
import CreatePlaybook from '../components/forms/CreatePlaybook';
import CreateTool from '../components/forms/CreateTool';
import PlaybookPage from '../pages/playbooks/PlaybookPage';
import Overview from '../pages/profile/Overview';
import MyPlaybooks from '../pages/profile/MyPlaybooks';
import MyTools from '../pages/profile/MyTools';
import Bookmarks from '../pages/profile/Bookmarks';
import Settings from '../pages/profile/Settings';
import Community from '../pages/Community';
import Documentation from '../pages/Documentation';
import Contact from '../pages/Contact';
import PrivacyPolicy from '../pages/legal/PrivacyPolicy';
import TermsOfService from '../pages/legal/TermsOfService';
import UpdatePlaybook from '../components/forms/UpdatePlaybook';

// Admin Imports
import Admin from '../pages/Admin';
import AdminDashboard from '../pages/admin/Dashboard';
import ManageTools from '../pages/admin/ManageTools';
import ManagePlaybooks from '../pages/admin/ManagePlaybooks';
import ManageUsers from '../pages/admin/ManageUsers';
import AdminUserProfile from '../pages/admin/AdminUserProfile';
import AdminReports from '../pages/admin/Reports';
import AdminSettings from '../pages/admin/Settings';

// Auth & Errors
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ChangePassword from '../pages/auth/ChangePassword';
import NotFound from '../pages/errors/NotFound';
import Unauthorized from '../pages/errors/Unauthorized';
import Maintenance from '../pages/errors/Maintenance';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="playbooks" element={<Playbooks />} />
          <Route path="playbooks/:id" element={<PlaybookPage />} />
          <Route path="tools" element={<Tools />} />
          <Route path="tools/:id" element={<ToolPage />} />
          <Route path="community" element={<Community />} />
          <Route path="docs" element={<Documentation />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="playbooks/:slug/edit" element={
            <ProtectedRoute>
              <UpdatePlaybook />
            </ProtectedRoute>
          } />
          <Route path="workspace" element={
            <ProtectedRoute>
              <Workspace />
            </ProtectedRoute>
          } />
          <Route path="workspace/create-playbook" element={
            <ProtectedRoute>
              <CreatePlaybook />
            </ProtectedRoute>
          } />
          <Route path="workspace/create-tool" element={
            <ProtectedRoute>
              <CreateTool />
            </ProtectedRoute>
          } />
          <Route path="profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }>
            <Route index element={<Overview />} />
            <Route path="playbooks" element={<MyPlaybooks />} />
            <Route path="tools" element={<MyTools />} />
            <Route path="bookmarks" element={<Bookmarks />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Admin Routes */}
          <Route path="admin" element={
            <ProtectedRoute requireAdmin={true}>
              <Admin />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="tools" element={<ManageTools />} />
            <Route path="playbooks" element={<ManagePlaybooks />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="users/:id" element={<AdminUserProfile />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Standalone Routes (No MainLayout) */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/change-password" element={<ChangePassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
