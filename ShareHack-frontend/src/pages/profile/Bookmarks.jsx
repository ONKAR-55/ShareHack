import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Terminal } from 'lucide-react';
import FeaturePlaybook from '../../components/cards/FeaturePlaybook';
import FeatureCard from '../../components/cards/FeatureCard';
import { playbooksData } from '../../data/mock/playbooks';
import { toolsData } from '../../data/mock/tools';

const Bookmarks = () => {
  const [activeTab, setActiveTab] = useState("Playbooks");

  // Mock bookmarked data
  const bookmarkedPlaybooks = playbooksData.slice(1, 3);
  const bookmarkedTools = toolsData.slice(1, 4);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Bookmarks</h2>
          <p className="text-gray-400">Items you've saved to read or use later.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-800 mb-6">
        <button
          onClick={() => setActiveTab("Playbooks")}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors relative ${
            activeTab === "Playbooks" ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <BookOpen size={18} />
          Playbooks ({bookmarkedPlaybooks.length})
          {activeTab === "Playbooks" && (
            <motion.div layoutId="profile_bookmarks_activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("Tools")}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors relative ${
            activeTab === "Tools" ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Terminal size={18} />
          Tools ({bookmarkedTools.length})
          {activeTab === "Tools" && (
            <motion.div layoutId="profile_bookmarks_activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500" />
          )}
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === "Playbooks" ? (
          <motion.div
            key="playbooks"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {bookmarkedPlaybooks.map(pb => (
              <FeaturePlaybook key={pb.id} playbook={pb} />
            ))}
            {bookmarkedPlaybooks.length === 0 && (
              <p className="text-gray-500 col-span-full">No bookmarked playbooks found.</p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {bookmarkedTools.map(tool => (
              <FeatureCard key={tool.id} tool={tool} />
            ))}
            {bookmarkedTools.length === 0 && (
              <p className="text-gray-500 col-span-full">No bookmarked tools found.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Bookmarks;
