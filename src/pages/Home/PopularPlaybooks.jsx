import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PopularPlaybooks = () => {
  const navigate = useNavigate();
  
  const playbooks = [
    { title: "Web App Testing", steps: 12, difficulty: "Beginner", icon: <ShieldCheck size={32} /> },
    { title: "API Testing", steps: 10, difficulty: "Intermediate", icon: <Activity size={32} /> }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Popular <span className="text-blue-500">Playbooks</span></h2>
          <p className="text-gray-400 mt-2">Follow structured paths to learn and execute attacks.</p>
        </div>
        <button 
          onClick={() => navigate('/playbooks')}
          className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
        >
          View All <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {playbooks.map((pb, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group bg-gray-900/50 border border-gray-800 hover:border-blue-500/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                {pb.icon}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                pb.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
              }`}>
                {pb.difficulty}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{pb.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
              <BookOpen size={16} className="text-blue-500/70" />
              <span>{pb.steps} Steps</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <button 
        onClick={() => navigate('/playbooks')}
        className="mt-8 w-full sm:hidden flex items-center justify-center gap-2 text-blue-400 border border-blue-500/30 rounded-lg py-3 hover:bg-blue-500/10 transition-colors font-medium"
      >
        View All Playbooks <ArrowRight size={18} />
      </button>
    </div>
  );
};

export default PopularPlaybooks;
