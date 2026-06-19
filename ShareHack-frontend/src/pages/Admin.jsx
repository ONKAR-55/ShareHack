import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Terminal, BookOpen, Users, AlertTriangle, Settings } from 'lucide-react';

const Admin = () => {
  const navLinks = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} />, exact: true },
    { name: 'Tools', path: '/admin/tools', icon: <Terminal size={18} /> },
    { name: 'Playbooks', path: '/admin/playbooks', icon: <BookOpen size={18} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={18} /> },
    { name: 'Reports', path: '/admin/reports', icon: <AlertTriangle size={18} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage platform content, users, and settings.</p>
        </div>
      </div>

      {/* Horizontal Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex overflow-x-auto pb-2 gap-2 border-b border-gray-800 scrollbar-hide"
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.exact}
            className={({ isActive }) => `
              flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors font-medium whitespace-nowrap
              ${isActive 
                ? 'bg-gray-800 text-white border-b-2 border-gray-300' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/50'
              }
            `}
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </motion.nav>

      {/* Main Content Area */}
      <div className="min-h-125">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
