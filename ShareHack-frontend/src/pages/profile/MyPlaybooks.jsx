import { motion } from 'framer-motion';
import { BookOpen, Star, Bookmark, Share2 } from 'lucide-react';
import { userCreatedPlaybooks } from '../../data/mock/playbooks';

const MyPlaybooks = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">My Playbooks</h2>
          <p className="text-gray-400">View performance and engagement for your published playbooks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userCreatedPlaybooks.map((pb, idx) => (
          <motion.div
            key={pb.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg flex flex-col h-full group hover:border-blue-500/50 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                pb.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                pb.difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {pb.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Published
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{pb.title}</h3>
            <p className="text-gray-400 text-sm mb-6 grow line-clamp-2">{pb.description}</p>
            
            <div className="grid grid-cols-3 gap-4 border-t border-gray-800/50 pt-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-yellow-400 font-bold mb-1">
                  <Star size={14} className="fill-yellow-400" /> {pb.rating}
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Rating</p>
              </div>
              <div className="text-center border-l border-r border-gray-800/50">
                <div className="flex items-center justify-center gap-1 text-blue-400 font-bold mb-1">
                  <Bookmark size={14} /> {pb.saves}
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Saves</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-green-400 font-bold mb-1">
                  <BookOpen size={14} /> {pb.steps}
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Steps</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyPlaybooks;
