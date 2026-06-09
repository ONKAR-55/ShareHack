import { Link } from 'react-router-dom';
import { FileText, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-900/50 border-t border-gray-800 pt-2 z-50"
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="sm:px-6 lg:px-4 md:flex md:justify-between">
        <div className="flex justify-between grid-cols-1 gap-3 md:grid-cols-2 md:gap-30 mb-1 z-0 md:mx-10 mx-5">
          {/* Brand & Motto */}
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              Share<span className="text-green-500">Hack</span>
            </h2>
            <div className="text-gray-400 font-medium flex gap-2 text-sm">
              <h4>Learn</h4>
              <h3>Share</h3>
              <h2>Perform</h2>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/docs"
                  className="text-gray-400 hover:text-green-700 flex items-center gap-2 transition-colors text-sm"
                >
                  <FileText size={15} />
                  <span>Documentation</span>
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contact@example.com"
                  className="text-gray-400 hover:text-green-700 flex items-center gap-3 transition-colors"
                >
                  <Mail size={15} />
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between py-2 mx-2 md:mx-10 mb-4">
          <div className="text-gray-600 text-xs flex gap-2">
            <Link to="/privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-400 transition-colors">Terms of Service</Link>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ShareHack. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
