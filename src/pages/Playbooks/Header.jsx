import { Search, Filter } from 'lucide-react';
import { categories } from '../../data/Categories';

const Header = ({ searchQuery, setSearchQuery, activeCategory, setActiveCategory }) => {
  return (
    <div className="w-full mb-8">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Playbooks</h1>
          <p className="text-gray-400">Step-by-step methodologies to execute attacks and learn tools.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search playbooks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 focus:border-blue-500 rounded-lg py-2 pl-10 pr-4 text-white outline-none transition-colors"
            />
          </div>
          <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <Filter size={18} />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === category 
                ? 'bg-blue-600 text-white border border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                : 'bg-gray-900 text-gray-400 border border-gray-800 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Header;
