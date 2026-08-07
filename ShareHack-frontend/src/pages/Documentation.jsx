import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Book, Users, FileText, Code } from 'lucide-react';

const Documentation = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">ShareHack Documentation</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to know about using ShareHack, contributing to the community, and understanding our policies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Getting Started */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-colors"
        >
          <Book className="text-green-500 mb-4" size={32} />
          <h2 className="text-xl font-bold text-white mb-2">Getting Started</h2>
          <p className="text-gray-400 text-sm mb-4">Learn how to navigate the platform, use your Workspace, and bookmark your favorite tools and playbooks.</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="#" className="hover:text-green-400 transition-colors">• Navigating the Workspace</Link></li>
            <li><Link to="#" className="hover:text-green-400 transition-colors">• Finding Tools & Playbooks</Link></li>
            <li><Link to="#" className="hover:text-green-400 transition-colors">• Managing Bookmarks</Link></li>
          </ul>
        </motion.div>

        {/* Contributing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors"
        >
          <Code className="text-blue-500 mb-4" size={32} />
          <h2 className="text-xl font-bold text-white mb-2">Contributing Guide</h2>
          <p className="text-gray-400 text-sm mb-4">Discover how to share your own knowledge by submitting tools and creating detailed playbooks.</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="#" className="hover:text-blue-400 transition-colors">• How to add a Tool</Link></li>
            <li><Link to="#" className="hover:text-blue-400 transition-colors">• Creating a great Playbook</Link></li>
            <li><Link to="#" className="hover:text-blue-400 transition-colors">• Quality Guidelines</Link></li>
          </ul>
        </motion.div>

        {/* Policies & Legal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-colors"
        >
          <FileText className="text-purple-500 mb-4" size={32} />
          <h2 className="text-xl font-bold text-white mb-2">Policies & Legal</h2>
          <p className="text-gray-400 text-sm mb-4">Review our terms of service, privacy practices, and guidelines for using the platform safely.</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/terms" className="hover:text-purple-400 transition-colors">• Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-purple-400 transition-colors">• Privacy Policy</Link></li>
            <li><Link to="#" className="hover:text-purple-400 transition-colors">• Code of Conduct</Link></li>
          </ul>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-red-500/50 transition-colors"
        >
          <ShieldCheck className="text-red-500 mb-4" size={32} />
          <h2 className="text-xl font-bold text-white mb-2">Security</h2>
          <p className="text-gray-400 text-sm mb-4">Information regarding our security policies and how to report vulnerabilities.</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/contact" className="hover:text-red-400 transition-colors">• Report a Vulnerability</Link></li>
            <li><Link to="#" className="hover:text-red-400 transition-colors">• Security Policy</Link></li>
          </ul>
        </motion.div>

        {/* Community */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-yellow-500/50 transition-colors"
        >
          <Users className="text-yellow-500 mb-4" size={32} />
          <h2 className="text-xl font-bold text-white mb-2">Community</h2>
          <p className="text-gray-400 text-sm mb-4">Connect with other researchers, ask questions, and get help from the ShareHack team.</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">• Contact Us</Link></li>
            <li><Link to="/community" className="hover:text-yellow-400 transition-colors">• Community Forums</Link></li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
};

export default Documentation;
