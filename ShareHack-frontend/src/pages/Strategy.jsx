import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { categories } from '../constants/categories';
import { strategiesService } from '../services/strategies.service';
import { useAuth } from '../context/AuthContext';

const Strategy = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [strategies, setStrategies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { user } = useAuth();
  
  useEffect(() => {
    const fetchStrategies = async () => {
      try {
        // If user is logged in, only fetch their strategies as requested
        const params = user ? { createdBy: user._id } : {};
        const data = await strategiesService.getStrategies(params);
        setStrategies(data);
      } catch (error) {
        console.error("Failed to load strategies", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStrategies();
  }, [user]);

  const filteredItems = strategies.filter(strategy => 
    (activeCategory === "All" || strategy.category === activeCategory) && 
    (strategy.title.toLowerCase().includes(searchQuery.toLowerCase()) || strategy.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-full">
      {/* Header */}
      <div className="w-full mb-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Strategies</h1>
            <p className="text-gray-400">Discover custom workflows and methodologies shared by the community.</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link 
              to="/strategies/create-strategy"
              className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] font-medium"
            >
              <Plus size={18} /> Create Strategy
            </Link>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder={`Search strategies...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 focus:border-purple-500 rounded-lg py-2 pl-10 pr-4 text-white outline-none transition-colors"
            />
          </div>
          
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              isFilterOpen 
                ? 'bg-purple-500/20 border-purple-500 text-purple-400' 
                : 'bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800'
            }`}
          >
            <Filter size={18} />
            <span>Filters</span>
            <ChevronDown size={16} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="p-4 bg-gray-900/80 border border-gray-800 rounded-xl flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === "All" 
                      ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  All
                </button>
                {categories.map((cat, idx) => (
                  cat !== "All" && (
                    <button
                      key={idx}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                        activeCategory === cat 
                          ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]' 
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {loading ? (
        <div className="text-white text-center mt-20">Loading strategies...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 grow">
          {filteredItems.map(strategy => (
            <motion.div
              key={strategy._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              onClick={() => navigate(`/strategies/${strategy.slug}`)}
              className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 cursor-pointer flex flex-col h-full shadow-lg group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2 flex-wrap items-center">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {strategy.category || "Custom"}
                  </span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors pr-12">{strategy.title}</h3>
              <p className="text-gray-400 text-sm mb-6 grow leading-relaxed">{strategy.shortDescription}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
                <span className="text-gray-500 text-sm font-medium">{strategy.steps?.length || 0} Steps</span>
                <span className="flex items-center text-purple-400 text-sm font-medium">
                  By {strategy.createdBy?.username || 'Unknown'}
                </span>
              </div>
            </motion.div>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 text-center text-gray-400 bg-gray-900/30 border border-gray-800 border-dashed rounded-2xl">
              <p className="text-xl font-medium">No strategies found matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="mt-4 text-purple-400 hover:text-purple-300 underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Strategy;
