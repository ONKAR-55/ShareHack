import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, BookOpen, Terminal, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { bookmarksService } from '../services/bookmarks.service';
import { playbooksService } from '../services/playbooks.service';
import { toolsService } from '../services/tools.service';

const Workspace = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [bookmarks, setBookmarks] = useState({ tools: [], playbooks: [] });
  const [contributions, setContributions] = useState({ tools: [], playbooks: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkspaceData = async () => {
      if (!user) return;
      try {
        setLoading(true);
        // Fetch all user bookmarks
        const fetchedBookmarks = await bookmarksService.getBookmarks();
        
        // Fetch user contributions
        const [myPlaybooks, myTools] = await Promise.all([
          playbooksService.getPlaybooks({ createdBy: user._id }),
          toolsService.getTools({ createdBy: user._id })
        ]);

        setBookmarks({
          tools: fetchedBookmarks.tools || [],
          playbooks: fetchedBookmarks.playbooks || []
        });

        setContributions({
          playbooks: myPlaybooks || [],
          tools: myTools || []
        });
      } catch (error) {
        console.error('Failed to load workspace data', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchWorkspaceData();
  }, [user]);

  if (loading) {
    return <div className="text-white text-center mt-20">Loading workspace...</div>;
  }

  const handleRemoveBookmark = async (type, id) => {
    try {
      await bookmarksService.removeBookmark(type, id);
      setBookmarks(prev => ({
        ...prev,
        [type]: prev[type].filter((_, idx) => user.bookmarks[type][idx] !== id)
      }));
      // Optional: Update user context or show success toast
    } catch (error) {
      console.error('Failed to remove bookmark:', error);
    }
  };

  const allBookmarks = [
    ...(bookmarks.playbooks || []).map((b, idx) => {
      const originalId = user?.bookmarks?.playbooks?.[idx];
      return b ? { ...b, type: 'playbooks', _id: b._id || originalId } : { _id: originalId, type: 'playbooks', isDeleted: true };
    }),
    ...(bookmarks.tools || []).map((b, idx) => {
      const originalId = user?.bookmarks?.tools?.[idx];
      return b ? { ...b, type: 'tools', _id: b._id || originalId } : { _id: originalId, type: 'tools', isDeleted: true };
    })
  ];

  return (
    <div className="w-full max-w-8xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Workspace</h1>
          <p className="text-gray-400">Manage your bookmarks and view your contributions to the community.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/workspace/create-playbook" className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors font-medium">
            <Plus size={18} /> New Playbook
          </Link>
          <Link to="/workspace/create-tool" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium">
            <Plus size={18} /> New Tool
          </Link>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left 40%: Bookmarks */}
        <div className="w-full md:w-2/5 shrink-0 bg-gray-900/40 border border-gray-800 rounded-2xl p-6 relative overflow-hidden shadow-lg h-fit">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-linear-to-b from-purple-500 to-blue-500" />
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Bookmark className="text-purple-400" size={20} /> My Bookmarks
          </h2>
          
          {allBookmarks.length === 0 ? (
            <div className="text-gray-400 text-center py-10 bg-gray-900/50 rounded-xl border border-dashed border-gray-700">
              You haven't bookmarked anything yet.
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              {allBookmarks.map((bookmark, idx) => {
                const isDeleted = bookmark.isDeleted;
                return (
                  <motion.div
                    key={bookmark._id ? `${bookmark.type}-${bookmark._id}` : `deleted-${idx}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border flex items-center gap-3 ${
                      isDeleted 
                        ? 'bg-red-500/10 text-red-300 border-red-500/30'
                        : bookmark.type === 'playbooks' 
                          ? 'bg-purple-500/10 text-purple-300 border-purple-500/30 hover:bg-purple-500/20' 
                          : 'bg-blue-500/10 text-blue-300 border-blue-500/30 hover:bg-blue-500/20'
                    }`}
                    title={bookmark.shortDescription || bookmark.name || bookmark.title || 'Not available'}
                  >
                    <div 
                      className={isDeleted ? 'cursor-not-allowed opacity-50' : 'cursor-pointer flex items-center gap-2'} 
                      onClick={() => !isDeleted && navigate(`/${bookmark.type}/${bookmark.slug}`)}
                    >
                      {bookmark.type === 'playbooks' ? <BookOpen size={14} /> : <Terminal size={14} />}
                      {isDeleted ? 'Not Available' : (bookmark.title || bookmark.name)}
                    </div>
                    
                    {/* Delete Button */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveBookmark(bookmark.type, bookmark._id);
                      }}
                      className="opacity-50 hover:opacity-100 hover:text-red-400 transition-opacity ml-1"
                      title="Remove Bookmark"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right 60%: Contributions */}
        <div className="w-full md:w-3/5 flex flex-col gap-6">
          
          {/* Upper 50%: Playbook Contributions */}
          <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-purple-500/50" />
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="text-purple-400" size={20} /> My Playbook Contributions
            </h2>
            
            {contributions.playbooks.length === 0 ? (
              <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-dashed border-gray-700 flex flex-col items-center text-center">
                <p className="mb-4">You haven't contributed any playbooks yet!</p>
                <p className="text-sm">Share your assessment plans, bug bounty workflows, or network penetration test methodologies to help the community.</p>
                <Link to="/workspace/create-playbook" className="mt-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm font-medium border border-gray-600">
                  Create a Playbook
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contributions.playbooks.map(pb => (
                  <div key={pb._id} onClick={() => navigate(`/playbooks/${pb.slug}`)} className="bg-gray-800/50 border border-gray-700 p-4 rounded-xl hover:border-purple-500/50 cursor-pointer transition-colors">
                    <h3 className="font-bold text-white mb-1 truncate">{pb.title}</h3>
                    <p className="text-xs text-gray-400 truncate">{pb.shortDescription}</p>
                    <div className="mt-3 flex justify-between text-xs font-semibold">
                      <span className="text-purple-400">{pb.category}</span>
                      <span className={pb.status === 'Approved' ? 'text-green-400' : 'text-yellow-400'}>{pb.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lower 50%: Tool Contributions */}
          <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50" />
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Terminal className="text-blue-400" size={20} /> My Tool Contributions
            </h2>
            
            {contributions.tools.length === 0 ? (
              <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-dashed border-gray-700 flex flex-col items-center text-center">
                <p className="mb-4">You haven't contributed any tools yet!</p>
                <p className="text-sm">Found an awesome new utility or created your own custom script? Add it to ShareHack for everyone to use.</p>
                <Link to="/workspace/create-tool" className="mt-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm font-medium border border-gray-600">
                  Add a Tool
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contributions.tools.map(tool => (
                  <div key={tool._id} onClick={() => navigate(`/tools/${tool.slug}`)} className="bg-gray-800/50 border border-gray-700 p-4 rounded-xl hover:border-blue-500/50 cursor-pointer transition-colors">
                    <h3 className="font-bold text-white mb-1 truncate">{tool.name}</h3>
                    <p className="text-xs text-gray-400 truncate">{tool.shortDescription}</p>
                    <div className="mt-3 flex justify-between text-xs font-semibold">
                      <span className="text-blue-400">{tool.category}</span>
                      <span className={tool.status === 'Approved' ? 'text-green-400' : 'text-yellow-400'}>{tool.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Workspace;
