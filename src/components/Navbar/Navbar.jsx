import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Playbooks', path: '/playbooks' },
    { name: 'Tools', path: '/tools' },
    { name: 'Strategies', path: '/strategies' },
    { name: 'Community', path: '#'},
  ];

  return (
    <motion.nav 
    className="md:sticky top-0 z-50 w-full bg-gray-950/80 backdrop-blur-md border-b border-gray-600 shadow-md"
    initial={{ scale: 0.6, opacity: 0, y: -10}}
    animate={{ scale: 1, opacity: 1, y: 0}}
    transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8 md:px-80">
        <div className="flex items-center  h-12 hover:h-16 transition-all duration-300">
          {/* Logo */}
            <div className="text-2xl font-bold text-green-500 tracking-wide flex items-center gap-1">
              <img className='h-12' src="src/assets/logo.jpg" alt="ShareHack" />
              ShareHack
            </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-90 flex space-x-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                      isActive ? 'text-green-500 bg-gray-900/50 underline' : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Profile Icon (Desktop) */}
          <div className="hidden md:block">
            <Link 
              to="/profile" 
              className={`md:ml-90 p-2 rounded-full transition-colors inline-flex items-end border-2 border-purple-300 ${
                location.pathname === '/profile' 
                  ? 'bg-green-500/20 text-purple-400' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
              title="Profile"
            >
              <User size={20} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="ml-30 p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          className="md:hidden bg-gray-950 border-b border-gray-800 absolute w-full shadow-lg"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'text-green-400 bg-gray-900'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {link.name}
                  </div>
                </Link>
              );
            })}
            <div className="border-t border-gray-800 my-2 pt-2">
              <Link
                to="/profile"
                className={`flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  location.pathname === '/profile'
                    ? 'text-purple-400 bg-gray-900'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <User size={20} />
                Profile
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
