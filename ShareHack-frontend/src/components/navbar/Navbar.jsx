import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogIn } from 'lucide-react';
import { motion, } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.jpg'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);



  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Playbooks', path: '/playbooks' },
    { name: 'Tools', path: '/tools' },
    { name: 'Workspace', path: '/workspace' },
    { name: 'Community', path: '/community' },
  ];

  return (
    <motion.nav
      className="md:sticky top-0 z-50 w-full bg-gray-950/20 backdrop-blur-md border-b border-gray-600 shadow-md"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-8xl px-4 sm:px-6 lg:px-8 md:px-80">
        <div className="flex items-center  h-12 hover:h-16 transition-all duration-300">
          {/* Logo */}
          <div className="text-2xl font-bold text-green-500 tracking-wide flex items-center gap-1">
            <img className='h-12 rounded-lg ' src={logo} alt="SH" />
            ShareHack
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-100 flex space-x-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm md:text-md font-medium transition-all duration-300 ${isActive ? 'text-green-500 bg-gray-900/50 underline' : 'text-gray-300 hover:text-white hover:bg-gray-800'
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
            {user ? (
              <Link
                to="/profile"
                className={`md:ml-90 p-2 rounded-full transition-colors inline-flex items-end border-2 border-purple-300 ${location.pathname === '/profile'
                    ? 'bg-green-500/20 text-purple-400'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                title="Profile"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                to="/auth/login"
                className="md:ml-20 flex items-center gap-2 px-2 py-1 rounded-lg text-sm font-medium transition-colors bg-green-600 hover:bg-green-500 text-white"
              >
                <LogIn size={10} /> Sign In
              </Link>
            )}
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
                  className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${isActive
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
              {user ? (
                <Link
                  to="/profile"
                  className={`flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${location.pathname === '/profile'
                      ? 'text-purple-400 bg-gray-900'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  <User size={20} />
                  Profile
                </Link>
              ) : (
                <Link
                  to="/auth/login"
                  className="flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors text-gray-300 hover:text-white hover:bg-gray-800"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn size={20} />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
