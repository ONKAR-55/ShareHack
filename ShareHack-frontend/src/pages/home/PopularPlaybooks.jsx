import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeaturePlaybook from '../../components/cards/FeaturePlaybook';
import { playbooksService } from '../../services/playbooks.service';

const PopularPlaybooks = () => {
  const [topPlaybooks, setTopPlaybooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaybooks = async () => {
      try {
        const data = await playbooksService.getPlaybooks();
        setTopPlaybooks(data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch playbooks", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaybooks();
  }, []);

  return (
    <section className="py-20 border-t border-gray-800 bg-gray-950/50 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Popular Playbooks</h2>
            <p className="text-gray-400 max-w-2xl">
              Follow step-by-step methodologies created by security experts.
            </p>
          </div>
          <Link to="/playbooks" className="hidden md:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors group">
            View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="text-gray-400 text-center py-8">Loading playbooks...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topPlaybooks.map((playbook) => (
              <FeaturePlaybook key={playbook._id} playbook={playbook} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link to="/playbooks" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors group">
            View All Playbooks <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularPlaybooks;
