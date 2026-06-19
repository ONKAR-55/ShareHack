import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, Terminal, Bookmark, Settings, Activity } from 'lucide-react';
import { userProfileData } from '../data/mock/userProfile';

const Profile = () => {
  const navLinks = [
    { name: 'Overview', path: '/profile', icon: <LayoutDashboard size={18} />, exact: true },
    { name: 'My Strategies', path: '/profile/strategies', icon: <Activity size={18} /> },
    { name: 'My Playbooks', path: '/profile/playbooks', icon: <BookOpen size={18} /> },
    { name: 'My Tools', path: '/profile/tools', icon: <Terminal size={18} /> },
    { name: 'Bookmarks', path: '/profile/bookmarks', icon: <Bookmark size={18} /> },
    { name: 'Settings', path: '/profile/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Left Sidebar */}
      <div className="w-full md:w-80 shrink-0 space-y-6">
        
        {/* User Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center backdrop-blur-sm shadow-lg relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-purple-500 to-blue-500" />
          
          <div className="w-24 h-24 mx-auto bg-gray-800 rounded-full flex items-center justify-center text-5xl mb-4 border-4 border-gray-900 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            {userProfileData.avatar}
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-1">{userProfileData.username}</h2>
          <p className="text-purple-400 font-medium mb-1">{userProfileData.role}</p>
          <p className="text-gray-500 text-sm mb-6">Joined: {userProfileData.joinedDate}</p>
          
          <div className="grid grid-cols-2 gap-4 border-t border-gray-800 pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">{userProfileData.stats.strategies}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Strategies</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">{userProfileData.stats.playbooks}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Playbooks</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">{userProfileData.stats.tools}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Tools</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">{userProfileData.stats.bookmarks}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Bookmarks</p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Menu */}
        <motion.nav 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900/50 border border-gray-800 rounded-2xl p-3 backdrop-blur-sm shadow-lg flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.exact}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm
                ${isActive 
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200 border border-transparent'
                }
              `}
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
          <button className='px-3 py-1 border-t border-purple-400 rounded-4xl active:scale-96 cursor-pointer'>
            Logout
          </button>
        </motion.nav>
        
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="h-full"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
