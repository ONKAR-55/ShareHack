import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Terminal } from 'lucide-react';
import FeaturePlaybook from '../../components/cards/FeaturePlaybook';
import FeatureCard from '../../components/cards/FeatureCard';
import { bookmarksService } from '../../services/bookmarks.service';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Bookmarks = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Playbooks");
  const [bookmarks, setBookmarks] = useState({ tools: [], playbooks: [], strategies: [] });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (!user) return;
      try {
        const data = await bookmarksService.getBookmarks();
        setBookmarks(data);
      } catch (error) {
        console.error("Failed to load bookmarks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, [user]);

  if (loading) return <div className="text-gray-400">Loading bookmarks...</div>;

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
          Playbooks ({bookmarks.playbooks?.length || 0})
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
          Tools ({bookmarks.tools?.length || 0})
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
            className="space-y-6"
          >
            {bookmarks.playbooks?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookmarks.playbooks.map(pb => (
                  <FeaturePlaybook key={pb._id} playbook={pb} />
                ))}
              </div>
            ) : (
              <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-gray-800">No bookmarked playbooks.</div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {bookmarks.tools?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookmarks.tools.map(tool => (
                  <FeatureCard key={tool._id} tool={tool} />
                ))}
              </div>
            ) : (
              <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-gray-800">No bookmarked tools.</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Bookmarks;
