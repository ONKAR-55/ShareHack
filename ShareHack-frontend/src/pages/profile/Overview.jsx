import { motion } from 'framer-motion';
import { Activity, BookOpen, Terminal, Bookmark, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Overview = () => {
  const { user } = useAuth();
  const stats = user?.stats || { strategies: 0, playbooks: 0, tools: 0, bookmarks: 0 };
  const statCards = [
    { title: "Created Strategies", value: stats.strategies, icon: <Activity size={24} />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
    { title: "Created Playbooks", value: stats.playbooks, icon: <BookOpen size={24} />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { title: "Submitted Tools", value: stats.tools, icon: <Terminal size={24} />, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
    { title: "Saved Bookmarks", value: stats.bookmarks, icon: <Bookmark size={24} />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome back, {user?.username || 'Hacker'}!</h2>
        <p className="text-gray-400">Here's an overview of your contributions and learning progress.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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
      
      {/* Activity Timeline Placeholder */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm shadow-lg"
      >
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-gray-800 before:to-transparent">
          
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-900 bg-gray-800 text-purple-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <Activity size={16} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-950 border border-gray-800 p-4 rounded-xl shadow">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-white text-sm">Created new Strategy</div>
                <time className="font-mono text-xs text-purple-400">Just now</time>
              </div>
              <div className="text-gray-400 text-sm">You published "Advanced API Pentesting"</div>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-900 bg-gray-800 text-blue-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <Bookmark size={16} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-950 border border-gray-800 p-4 rounded-xl shadow">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-white text-sm">Bookmarked Tool</div>
                <time className="font-mono text-xs text-blue-400">2 days ago</time>
              </div>
              <div className="text-gray-400 text-sm">You saved "ffuf" to your bookmarks</div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Overview;
