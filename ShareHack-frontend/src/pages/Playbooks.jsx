import { useState, useEffect } from 'react';
import FeaturePlaybook from '../components/cards/FeaturePlaybook';
import FilterHeader from '../components/global/FilterHeader/FilterHeader';
import BuildButton from '../components/global/Buttons/BuildButton';
import { categories } from '../constants/categories';
import { playbooksService } from '../services/playbooks.service';

const Playbooks = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [playbooks, setPlaybooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaybooks = async () => {
      try {
        const data = await playbooksService.getPlaybooks();
        setPlaybooks(data);
      } catch (error) {
        console.error("Failed to load playbooks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaybooks();
  }, []);

  const filteredPlaybooks = playbooks.filter(pb => {
    const matchesSearch = pb.title.toLowerCase().includes(searchQuery.toLowerCase()) || pb.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || pb.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <div className="text-white text-center mt-20">Loading playbooks...</div>;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col min-h-full">
      <FilterHeader
        title="Playbooks"
        description="Step-by-step methodologies to execute attacks and learn tools."
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
        accentColor="blue"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 grow">
        {filteredPlaybooks.map((playbook) => (
          <FeaturePlaybook key={playbook.id} playbook={playbook} />
        ))}

        {filteredPlaybooks.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-400 bg-gray-900/30 border border-gray-800 border-dashed rounded-2xl">
            <p className="text-xl font-medium">No playbooks found matching your criteria.</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-4 text-blue-400 hover:text-blue-300 underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      
      <BuildButton 
        accentColor="blue"
        highlightText="Methodology"
        titlePrefix="Have a"
        titleSuffix="to share?"
        description="Create your own playbook to document your workflow, share it with the community."
        linkTo="/strategies/create-playbook"
        buttonText="Build Your Playbook"
        iconName="PlusCircle"
      />
    </div>
  );
};

export default Playbooks;