import { motion } from 'framer-motion';
import { Terminal, ChevronRight, Settings, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StrategyTool = ({ tool }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/tools/${tool.id}`)}
      className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-xl p-5 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg group relative"
    >
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={(e) => { e.stopPropagation(); }} className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded transition-colors" title="Edit">
          <Settings size={14} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); }} className="p-1.5 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded transition-colors" title="Delete">
          <Trash2 size={14} />
        </button>
      </div>

      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-wrap gap-2">
           <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-800 text-gray-300 border border-gray-700">
            {tool.category || "Custom"}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
            tool.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
            tool.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
            'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            {tool.difficulty}
          </span>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors pr-12">{tool.name}</h3>
      
      <div className="mt-2 text-sm text-gray-400 grow">
        <span className="text-gray-500 font-semibold block mb-1">Description:</span>
        <p className="line-clamp-2">{tool.shortDescription}</p>
      </div>
      
      <div className="flex items-center justify-end mt-4 pt-3 border-t border-gray-800/50">
        <span className="flex items-center text-purple-400 text-xs font-semibold group-hover:translate-x-1 transition-transform">
          View Setup <ChevronRight size={14} className="ml-0.5" />
        </span>
      </div>
    </motion.div>
  );
};

export default StrategyTool;
