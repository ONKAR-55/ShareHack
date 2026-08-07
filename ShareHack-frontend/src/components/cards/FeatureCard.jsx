import { motion } from 'framer-motion';
import { Terminal, ChevronRight, CheckCircle, User, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const FeatureCard = ({ tool }) => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      onClick={() => window.open(`/tools/${tool.slug}`, '_blank')}
      className="bg-gray-900/50 border border-gray-800 hover:border-red-500/50 rounded-xl p-5 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg hover:shadow-[0_0_20px_rgba(239,68,68,0.15)] group"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-800 text-gray-300 border border-gray-700">
            {tool.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${tool.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
              tool.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
            {tool.difficulty || 'All Levels'}
          </span>
        </div>
        <div className="flex gap-2 shrink-0 ml-2">
          <button 
            onClick={async (e) => { 
              e.stopPropagation();
              if (user) {
                try {
                  const isSaved = user.bookmarks?.tools?.includes(tool._id);
                  const { bookmarksService } = await import('../../services/bookmarks.service');
                  if (isSaved) {
                    await bookmarksService.removeBookmark('tools', tool._id);
                    setUser({
                      ...user,
                      bookmarks: {
                        ...user.bookmarks,
                        tools: user.bookmarks.tools.filter(id => id !== tool._id)
                      }
                    });
                  } else {
                    await bookmarksService.addBookmark('tools', tool._id);
                    setUser({
                      ...user,
                      bookmarks: {
                        ...user.bookmarks,
                        tools: [...(user.bookmarks?.tools || []), tool._id]
                      }
                    });
                  }
                } catch (err) {
                  console.error('Failed to toggle bookmark', err);
                }
              } else {
                navigate('/auth/login');
              }
            }} 
            className={`p-1.5 rounded-md transition-colors ${
              user?.bookmarks?.tools?.includes(tool._id)
                ? 'bg-red-500/20 text-red-400'
                : 'bg-gray-800/80 text-gray-400 hover:text-red-400 hover:bg-gray-700'
            }`}
            title="Save Tool"
          >
            <Bookmark 
              size={16} 
              fill={user?.bookmarks?.tools?.includes(tool._id) ? "currentColor" : "none"} 
            />
          </button>
          <div className="p-1.5 bg-red-500/10 text-red-400 rounded-md group-hover:bg-red-500/20 transition-colors">
            <Terminal size={16} />
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">{tool.name}</h3>

      <div className="mt-2 text-sm text-gray-400 grow">
        <span className="text-gray-500 font-semibold block mb-1">Tags:</span>
        <ul className="list-disc list-inside space-y-0.5 ml-1">
          {tool.tags?.slice(0, 2).map((task, idx) => (
            <li key={idx} className="truncate">{task}</li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-800/50">
        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold 
        ${tool.isOfficial
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            : 'bg-gray-800 text-gray-400 border border-gray-700'
          }`}>
          {tool.isOfficial ? <CheckCircle size={12} /> : <User size={12} />}
          {tool.isOfficial ? 'Official' : 'Community'}
        </span>
        <span className="flex items-center text-red-400 text-xs font-semibold group-hover:translate-x-1 transition-transform">
          View Details <ChevronRight size={14} className="ml-0.5" />
        </span>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
