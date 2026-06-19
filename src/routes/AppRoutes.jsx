import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Playbooks from '../pages/Playbooks';
import Tools from '../pages/Tools';
import Strategy from '../pages/Strategy';
import Profile from '../pages/Profile';
import ToolPage from '../pages/tools/ToolPage';
import CreatePlaybook from '../components/forms/CreatePlaybook';
import CreateTool from '../components/forms/CreateTool';
import PlaybookPage from '../pages/Playbooks/PlaybookPage';
import Overview from '../pages/profile/Overview';
import MyStrategies from '../pages/profile/MyStrategies';
import MyPlaybooks from '../pages/profile/MyPlaybooks';
import MyTools from '../pages/profile/MyTools';
import Bookmarks from '../pages/profile/Bookmarks';
import Settings from '../pages/profile/Settings';

// Admin Imports
import Admin from '../pages/Admin';
import AdminDashboard from '../pages/admin/Dashboard';
import ManageTools from '../pages/admin/ManageTools';
import ManagePlaybooks from '../pages/admin/ManagePlaybooks';
import ManageUsers from '../pages/admin/ManageUsers';
import AdminUserProfile from '../pages/admin/AdminUserProfile';
import AdminReports from '../pages/admin/Reports';
import AdminSettings from '../pages/admin/Settings';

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
          <Route path="strategies" element={<Strategy />} />
          <Route path="strategies/create-playbook" element={<CreatePlaybook />} />
          <Route path="strategies/create-tool" element={<CreateTool />} />
          <Route path="profile" element={<Profile />}>
            <Route index element={<Overview />} />
            <Route path="strategies" element={<MyStrategies />} />
            <Route path="playbooks" element={<MyPlaybooks />} />
            <Route path="tools" element={<MyTools />} />
            <Route path="bookmarks" element={<Bookmarks />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Admin Routes */}
          <Route path="admin" element={<Admin />}>
            <Route index element={<AdminDashboard />} />
            <Route path="tools" element={<ManageTools />} />
            <Route path="playbooks" element={<ManagePlaybooks />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="users/:id" element={<AdminUserProfile />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
