import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, Bookmark, Share2 } from 'lucide-react';
import { playbooksService } from '../../services/playbooks.service';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const MyPlaybooks = () => {
  const { user } = useAuth();
  const [playbooks, setPlaybooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaybooks = async () => {
      if (!user) return;
      try {
        const data = await playbooksService.getPlaybooks({ createdBy: user._id });
        setPlaybooks(data);
      } catch (error) {
        console.error("Failed to load user playbooks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaybooks();
  }, [user]);

  if (loading) return <div className="text-gray-400">Loading playbooks...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">My Playbooks</h2>
          <p className="text-gray-400">View performance and engagement for your published playbooks.</p>
        </div>
      </div>

      {playbooks.length === 0 ? (
        <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-gray-800">You haven't created any playbooks yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {playbooks.map((pb, idx) => (
            <Link to={`/playbooks/${pb.slug}`} key={pb._id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg flex flex-col h-full group hover:border-blue-500/50 transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    pb.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                    pb.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    {pb.difficulty || 'All Levels'}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    pb.status === 'Approved' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    pb.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {pb.status || 'Pending'}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{pb.title}</h3>
                <p className="text-gray-400 text-sm mb-6 grow line-clamp-2">{pb.shortDescription || pb.description}</p>
                
                <div className="grid grid-cols-3 gap-4 border-t border-gray-800/50 pt-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-yellow-400 font-bold mb-1">
                      <Star size={14} className="fill-yellow-400" /> {pb.rating || '0.0'}
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Rating</p>
                  </div>
                  <div className="text-center border-l border-r border-gray-800/50">
                    <div className="flex items-center justify-center gap-1 text-blue-400 font-bold mb-1">
                      <Bookmark size={14} /> {pb.saves || 0}
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Saves</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-green-400 font-bold mb-1">
                      <BookOpen size={14} /> {pb.steps?.length || 0}
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Steps</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPlaybooks;
