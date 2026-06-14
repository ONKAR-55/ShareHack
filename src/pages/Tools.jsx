import { useState } from 'react';
import FilterHeader from '../components/FilterHeader/FilterHeader';
import Card from './Tools/Card';
import { toolsData, toolCategories } from '../data/tools';
import BuildTool from './Tools/BuildTool';

const Tools = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTools = toolsData.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-full">
      <FilterHeader 
        title="Tools"
        description="Essential hacking utilities and automation scripts."
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory}
        categories={toolCategories}
        accentColor="red"
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 grow">
        {filteredTools.map((tool) => (
          <Card key={tool.id} tool={tool} />
        ))}

        
        {filteredTools.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 bg-gray-900/30 border border-gray-800 border-dashed rounded-2xl">
            <p className="text-xl font-medium">No tools found matching your criteria.</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-4 text-red-400 hover:text-red-300 underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      <BuildTool />
    </div>
  );
};

export default Tools;
