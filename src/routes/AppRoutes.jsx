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
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
