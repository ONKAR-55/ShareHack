import { motion } from 'framer-motion';
import { Terminal, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PopularTools = () => {
  const navigate = useNavigate();
  
  const tools = [
    "Nmap", "Burp Suite", "OWASP ZAP", "Amass", "Hashcat"
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Popular <span className="text-red-500">Tools</span></h2>
          <p className="text-gray-400 mt-2">Discover the industry standard tools for security testing.</p>
        </div>
        <button 
          onClick={() => navigate('/tools')}
          className="hidden sm:flex items-center gap-2 text-red-400 hover:text-red-300 font-medium transition-colors"
        >
          View All <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {tools.map((tool, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5, scale: 1.03 }}
            className="flex flex-col items-center justify-center p-6 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-red-500/50 transition-all cursor-pointer group shadow-sm hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]"
          >
            <div className="w-14 h-14 bg-red-500/10 text-red-400 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-500/20 group-hover:scale-110 transition-all duration-300">
              <Terminal size={26} />
            </div>
            <span className="text-gray-200 font-semibold group-hover:text-red-400 transition-colors text-center">{tool}</span>
          </motion.div>
        ))}
      </div>
      
      <button 
        onClick={() => navigate('/tools')}
        className="mt-8 w-full sm:hidden flex items-center justify-center gap-2 text-red-400 border border-red-500/30 rounded-lg py-3 hover:bg-red-500/10 transition-colors font-medium"
      >
        View All Tools <ArrowRight size={18} />
      </button>
    </div>
  );
};

export default PopularTools;
