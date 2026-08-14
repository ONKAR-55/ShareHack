import { useState, useEffect } from 'react';
import FeatureCard from '../components/cards/FeatureCard';
import FilterHeader from '../components/global/FilterHeader/FilterHeader';
import BuildButton from '../components/global/Buttons/BuildButton';
import { categories } from '../constants/categories';
import { toolsService } from '../services/tools.service';

const Tools = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const data = await toolsService.getTools();
        setTools(data);
      } catch (error) {
        console.error("Failed to load tools", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTools();
  }, []);

  const filteredTools = tools.filter(tool => {
    const isApproved = tool.status === "Approved";
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    return isApproved && matchesSearch && matchesCategory;
  });

  if (loading) return <div className="text-white text-center mt-20">Loading tools...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-full">
      <FilterHeader 
        title="Tools"
        description="Essential hacking utilities and automation scripts."
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory}
        categories={categories}
        accentColor="red"
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 grow">
        {filteredTools.map((tool) => (
          <FeatureCard key={tool._id} tool={tool} />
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
      
      <BuildButton 
        accentColor="red"
        highlightText="Tool"
        titlePrefix="Have a"
        titleSuffix="to share?"
        description="Create your own tool to document your workflow, share it with the community."
        linkTo="/workspace/create-tool"
        buttonText="Add Your Tool"
        iconName="Shield"
      />
    </div>
  );
};

export default Tools;
