import { motion } from 'framer-motion';
import { BookOpen, ChevronRight, Settings, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StrategyPlaybookCard = ({ playbook }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/playbooks/${playbook.id}`)}
      className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg group relative"
    >
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={(e) => { e.stopPropagation(); }} className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded transition-colors" title="Edit">
          <Settings size={14} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); }} className="p-1.5 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded transition-colors" title="Delete">
          <Trash2 size={14} />
        </button>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 flex-wrap items-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            playbook.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
            playbook.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
            'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            {playbook.difficulty || 'All Levels'}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            {playbook.category || "Custom"}
          </span>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors pr-12">{playbook.title}</h3>
      <p className="text-gray-400 text-sm mb-6 grow leading-relaxed">{playbook.description}</p>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
        <span className="text-gray-500 text-sm font-medium">{playbook.steps || 0} Steps</span>
        <span className="flex items-center text-purple-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
          View Setup <ChevronRight size={16} className="ml-1" />
        </span>
      </div>
    </motion.div>
  );
};

export default StrategyPlaybookCard;
