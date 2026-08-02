import { motion } from 'framer-motion';
import { BookOpen, ChevronRight, CheckCircle, User, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const FeaturePlaybook = ({ playbook }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/playbooks/${playbook.slug}`)}
      className="bg-gray-900/50 border border-gray-800 hover:border-blue-500/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 flex-wrap items-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            playbook.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
            playbook.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
            'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            {playbook.difficulty || 'All Levels'}
          </span>
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
            playbook.isOfficial 
              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              : 'bg-gray-800 text-gray-400 border border-gray-700'
          }`}>
            {playbook.isOfficial ? <CheckCircle size={12} /> : <User size={12} />}
            {playbook.isOfficial ? 'Official' : 'Community'}
          </span>
        </div>
        <div className="flex gap-2 shrink-0 ml-2">
          <button 
            onClick={(e) => { 
              e.stopPropagation();
              if (user) {
                // save logic
                alert('Playbook saved to profile!');
              } else {
                navigate('/auth/login');
              }
            }} 
            className="p-2 bg-gray-800/80 text-gray-400 hover:text-blue-400 rounded-lg hover:bg-gray-700 transition-colors"
            title="Save Playbook"
          >
            <Bookmark size={20} />
          </button>
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500/20 transition-colors">
            <BookOpen size={20} />
          </div>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{playbook.title}</h3>
      <p className="text-gray-400 text-sm mb-6 grow leading-relaxed">{playbook.shortDescription || playbook.description}</p>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
        <span className="text-gray-500 text-sm font-medium">{playbook.steps?.length || 0} Steps</span>
        <span className="flex items-center text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
          Start <ChevronRight size={16} className="ml-1" />
        </span>
      </div>
    </motion.div>
  );
};

export default FeaturePlaybook;
