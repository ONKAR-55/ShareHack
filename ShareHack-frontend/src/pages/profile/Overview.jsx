import { motion } from 'framer-motion';
import { Activity, BookOpen, Terminal, Bookmark, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Overview = () => {
  const { user } = useAuth();
  const stats = user?.stats || { strategies: 0, playbooks: 0, tools: 0, bookmarks: 0 };
  const statCards = [
    { title: "Created Playbooks", value: stats.playbooks, icon: <BookOpen size={24} />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { title: "Submitted Tools", value: stats.tools, icon: <Terminal size={24} />, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
    { title: "Saved Bookmarks", value: stats.bookmarks, icon: <Bookmark size={24} />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome back, {user?.username || 'Hacker'}</h2>
        <p className="text-gray-400">Here's an overview of your contributions and learning progress.</p>
      </div>

      <div className="grid gap-6">
        {statCards.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-gray-900/50 border border-gray-800 rounded-2xl p-6 flex items-center justify-between hover:border-gray-700 transition-colors`}
          >
            <div>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">{stat.title}</p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-white">{stat.value}</span>
                <span className="flex items-center text-green-400 text-sm font-medium">
                </span>
              </div>
            </div>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} border ${stat.border}`}>
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Overview;
