import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, ChevronDown, BookOpen, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/Categories';
import StrategyPlaybookCard from './Strategies/StrategyPlaybookCard';
import StrategyTool from './Strategies/StrategyTool';
import { playbooksData } from '../data/playbooks';
import { toolsData } from '../data/tools';

const Strategies = () => {
  const [activeTab, setActiveTab] = useState("My Playbooks");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Use mock data to show layout. Later this will be fetched for specific user
  const userPlaybooks = playbooksData.slice(0, 2); 
  const userTools = toolsData.slice(0, 2);

  const filteredItems = activeTab === "My Playbooks" 
    ? userPlaybooks.filter(pb => (activeCategory === "All" || pb.category === activeCategory) && pb.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : userTools.filter(tool => (activeCategory === "All" || tool.category === activeCategory) && tool.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-full">
      {/* Header */}
      <div className="w-full mb-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Strategies</h1>
            <p className="text-gray-400">Manage and create your custom playbooks and tools.</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link 
              to="/strategies/create-playbook"
              className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] font-medium"
            >
              <Plus size={18} /> Create Strategy
            </Link>
            <Link 
              to="/strategies/create-tool"
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-purple-400 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium"
            >
              <Plus size={18} /> Create Tool
            </Link>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 focus:border-purple-500 rounded-lg py-2 pl-10 pr-4 text-white outline-none transition-colors"
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`border px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              isFilterOpen 
                ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' 
                : 'bg-gray-800 hover:bg-gray-700 border-gray-700 text-white'
            }`}
          >
            <Filter size={18} />
            <span className="hidden sm:inline">Categories</span>
            <ChevronDown size={16} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Expandable Categories Tray */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 flex flex-wrap gap-2 mb-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      activeCategory === category 
                        ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)] border border-purple-500' 
                        : 'bg-gray-950 text-gray-400 border border-gray-800 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex border-b border-gray-800 mt-4">
          <button
            onClick={() => setActiveTab("My Playbooks")}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-all relative ${
              activeTab === "My Playbooks" ? 'text-purple-400' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <BookOpen size={18} /> My Playbooks
            {activeTab === "My Playbooks" && (
              <motion.div layoutId="activeTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("My Tools")}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-all relative ${
              activeTab === "My Tools" ? 'text-purple-400' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Terminal size={18} /> My Tools
            {activeTab === "My Tools" && (
              <motion.div layoutId="activeTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
            )}
          </button>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 grow">
        {activeTab === "My Playbooks" ? (
          filteredItems.map(pb => <StrategyPlaybookCard key={pb.id} playbook={pb} />)
        ) : (
          filteredItems.map(tool => <StrategyTool key={tool.id} tool={tool} />)
        )}
        
        {filteredItems.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 bg-gray-900/30 border border-gray-800 border-dashed rounded-2xl">
            <p className="text-xl font-medium mb-4">No custom {activeTab.toLowerCase()} found.</p>
            <Link 
              to={activeTab === "My Playbooks" ? "/strategies/create-playbook" : "/strategies/create-tool"}
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              + Create your first {activeTab === "My Playbooks" ? "Strategy" : "Tool"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Strategies;
