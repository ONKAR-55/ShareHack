import { motion } from 'framer-motion';
import { CheckCircle2, Target, Clock, Briefcase, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WhyShareHack = () => {
  const navigate = useNavigate();
  const points = [
    { title: "What to do", description: "Clear objectives and goals for every methodology.", icon: <Target className="text-green-400" size={24} /> },
    { title: "When to do it", description: "Structured timelines and actionable phases.", icon: <Clock className="text-green-400" size={24} /> },
    // { title: "Which tool to use", description: "Curated lists of the best tools for the job.", icon: <Tool className="text-green-400" size={24} /> },
    { title: "How professionals work", description: "Real-world approaches.", icon: <Briefcase className="text-green-400" size={24} /> }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-20 mt-10 relative overflow-hidden">
      {/* Decorative gradient line */}
      <motion.div
        animate={{ width: ["80%", "20%", "80%"] }}
        transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-green-500/50 to-transparent" />
      
      <div className="text-center mb-16 mt-8">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Why <span className="text-green-500">ShareHack</span>?</h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Stop guessing. Start executing. Follow structured methodologies and workflows used by industry experts and skilled hackers to find vulnerabilities efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {points.map((point, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-green-500/30 transition-colors shadow-lg"
          >
            {/* Hover accent line */}
            <div className="absolute top-0 left-0 w-1 h-full bg-green-500/0 group-hover:bg-green-500 transition-colors duration-300" />
            
            <div className="mb-6 p-4 bg-gray-800/80 inline-flex items-center justify-center rounded-xl shadow-inner group-hover:bg-gray-800 transition-colors">
               {point.icon}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-500" />
              {point.title}
            </h3>
            
            <p className="text-gray-400 leading-relaxed">{point.description}</p>
          </motion.div>
        ))}
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-40 flex flex-col items-center justify-center gap-6"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-green-400 mb-6">Join the Community</h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Share your knowledge, help others, and grow together. Join a community of passionate individuals who are dedicated to learning and improving their skills.
        </p>
         <button
          onClick={() => navigate("/auth/register")}
          className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-green-600 rounded-lg overflow-hidden transition-all duration-300 hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </motion.div>
    </div>
  );
};

export default WhyShareHack;
