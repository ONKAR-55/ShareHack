import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Terminal, ChevronRight } from 'lucide-react';
import { strategiesService } from '../../services/strategies.service';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyStrategies = () => {
  const { user } = useAuth();
  const [strategies, setStrategies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStrategies = async () => {
      if (!user) return;
      try {
        const data = await strategiesService.getStrategies({ createdBy: user._id });
        setStrategies(data);
      } catch (error) {
        console.error("Failed to load user strategies", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStrategies();
  }, [user]);

  if (loading) return <div className="text-gray-400">Loading strategies...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">My Strategies</h2>
          <p className="text-gray-400">Manage your custom methodologies and tools strategies.</p>
        </div>
      </div>

      {strategies.length === 0 ? (
        <div className="text-gray-400 bg-gray-900/50 p-6 rounded-xl border border-gray-800">You haven't created any strategies yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strategies.map((strategy, idx) => (
            <motion.div
              key={strategy._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/strategies/${strategy.slug}`)}
              className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2 flex-wrap items-center">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {strategy.category || "Custom"}
                  </span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors pr-12">{strategy.title}</h3>
              <p className="text-gray-400 text-sm mb-6 grow leading-relaxed">{strategy.shortDescription || strategy.description}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
                <span className="text-gray-500 text-sm font-medium">{strategy.steps?.length || 0} Steps</span>
                <span className="flex items-center text-purple-400 text-sm font-medium">
                  {strategy.isPublic ? "Public" : "Private"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyStrategies;
