import { motion } from 'framer-motion';
import { Users, Construction } from 'lucide-react';

const Community = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[70vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/50 border border-gray-800 rounded-3xl p-10 md:p-16 text-center max-w-3xl backdrop-blur-sm shadow-[0_0_40px_rgba(34,197,94,0.1)] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-green-500 to-blue-500" />
        
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
              <Users size={40} className="text-green-500" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center border-2 border-gray-900">
              <Construction size={18} className="text-yellow-500" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Community Hub
        </h1>
        
        <div className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 font-semibold mb-6">
          🚧 Coming Soon 🚧
        </div>

        <p className="text-lg text-gray-400 leading-relaxed mb-8">
          We're building a dedicated space for hackers and security professionals to collaborate, share knowledge, and discuss the latest strategies. Hang tight—something awesome is in the works!
        </p>

      </motion.div>
    </div>
  );
};

export default Community;
