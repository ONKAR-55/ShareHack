import { motion } from 'framer-motion';
import { Wrench, BookOpen, Users } from 'lucide-react';

const HeroStatistics = () => {
  const stats = [
    { icon: <Wrench size={35} />, value: "Hight Performance", label: "Tools", color: "text-red-500", bg: "bg-red-500/10" },
    { icon: <BookOpen size={35} />, value: "Best Practices", label: "Playbooks", color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: <Users size={35} />, value: "Open Collaborations", label: "Community", color: "text-green-500", bg: "bg-green-500/10" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="md:h-60 flex items-center justify-center gap-5 bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-colors rounded-2xl p-6 backdrop-blur-sm shadow-lg"
          >
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <h3 className="text-3xl font-black text-white tracking-tight">{stat.value}</h3>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HeroStatistics;
