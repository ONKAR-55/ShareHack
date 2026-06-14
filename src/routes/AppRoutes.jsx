import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Playbooks from '../pages/Playbooks';
import Tools from '../pages/Tools';
import Strategies from '../pages/Strategies';
import ToolCard from '../components/ToolCard/ToolCard';
import CreatePlaybook from '../pages/Strategies/CreatePlaybook';
import CreateTool from '../pages/Strategies/CreateTool';
import Profile from '../pages/Profile';
import PlaybookCard from '../components/PlaybookCard/PlaybookCard';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="playbooks" element={<Playbooks />} />
          <Route path="playbooks/:id" element={<PlaybookCard />} />
          <Route path="tools" element={<Tools />} />
          <Route path="tools/:id" element={<ToolCard />} />
          <Route path="strategies" element={<Strategies />} />
          <Route path="strategies/create-playbook" element={<CreatePlaybook />} />
          <Route path="strategies/create-tool" element={<CreateTool />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
