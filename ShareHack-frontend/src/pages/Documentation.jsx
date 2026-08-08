import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Book, Code } from 'lucide-react';

const Documentation = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-green-500 to-blue-500" />
        
        <h1 className="text-4xl font-bold text-white mb-8">About ShareHack</h1>
        
        <div className="space-y-8 text-gray-300 leading-relaxed">
          
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Book className="text-green-500" size={24} /> What is ShareHack?
            </h2>
            <p>
              ShareHack is a centralized hub built to collect and spread cybersecurity knowledge from one place. We aim to break down silos and make security education accessible, collaborative, and structured. Whether you are a beginner learning the ropes or an experienced professional refining your methodologies, ShareHack provides the tools and guides you need.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Code className="text-blue-500" size={24} /> What Can You Do Here?
            </h2>
            <p className="mb-4">
              ShareHack is driven by its community. You can both consume and contribute knowledge:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contribute Tools:</strong> Share command-line utilities, web scanners, and custom scripts. Detail their installation, usage, and common errors to help others learn faster.</li>
              <li><strong>Contribute Playbooks:</strong> Create step-by-step methodologies (like a Bug Bounty checklist or a Network Assessment guide) outlining exactly what objectives to hit and what commands to run.</li>
              <li><strong>Learn & Bookmark:</strong> Browse community-created content and bookmark your favorite tools and playbooks to your personal Workspace for quick reference.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="text-purple-500" size={24} /> Platform Features
            </h2>
            <ul className="space-y-4">
              <li className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                <h3 className="font-bold text-white text-lg">Centralized Directory</h3>
                <p className="text-sm mt-1">Easily search and filter through hundreds of tools and playbooks based on category, difficulty, and community ratings.</p>
              </li>
              <li className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                <h3 className="font-bold text-white text-lg">Personal Workspace</h3>
                <p className="text-sm mt-1">Manage all your saved bookmarks and track the engagement (views, ratings) of the content you have contributed to the platform.</p>
              </li>
              <li className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                <h3 className="font-bold text-white text-lg">Detailed Tool Profiles</h3>
                <p className="text-sm mt-1">Get comprehensive information on tools, including multi-platform installation guides, expected outputs, and troubleshooting steps.</p>
              </li>
              <li className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                <h3 className="font-bold text-white text-lg">Interactive Playbooks</h3>
                <p className="text-sm mt-1">Follow structured step-by-step guides with integrated command snippets that you can copy with a single click.</p>
              </li>
            </ul>
          </section>

        </div>
      </motion.div>
    </div>
  );
};

export default Documentation;
