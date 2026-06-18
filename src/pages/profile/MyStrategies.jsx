import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Terminal, ChevronRight } from 'lucide-react';
import StrategyPlaybook from '../strategy/StrategyPlaybook';
import StrategyTool from '../strategy/StrategyTool';
import { playbooksData } from '../../data/mock/playbooks';
import { toolsData } from '../../data/mock/tools';
import { useNavigate } from 'react-router-dom';

const MyStrategies = () => {
  const [activeTab, setActiveTab] = useState("My Playbooks");
  const navigate = useNavigate();

  // Get user's top strategies (mock)
  const myPlaybooks = playbooksData.slice(0, 2);
  const myTools = toolsData.slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">My Strategies</h2>
          <p className="text-gray-400">Manage your custom methodologies and custom tools.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-800 mb-6">
        <button
          onClick={() => setActiveTab("My Playbooks")}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors relative ${
            activeTab === "My Playbooks" ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <BookOpen size={18} />
          Playbooks
          {activeTab === "My Playbooks" && (
            <motion.div layoutId="profile_strat_activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("My Tools")}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors relative ${
            activeTab === "My Tools" ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Terminal size={18} />
          Tools
          {activeTab === "My Tools" && (
            <motion.div layoutId="profile_strat_activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
          )}
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === "My Playbooks" ? (
          <motion.div
            key="playbooks"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myPlaybooks.map(pb => (
                <StrategyPlaybook key={pb.id} playbook={pb} />
              ))}
            </div>
            
            <div className="flex justify-end">
              <button onClick={() => navigate('/strategies')} className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium">
                View all playbooks <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myTools.map(tool => (
                <StrategyTool key={tool.id} tool={tool} />
              ))}
            </div>
            
            <div className="flex justify-end">
              <button onClick={() => navigate('/strategies')} className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium">
                View all tools <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyStrategies;
