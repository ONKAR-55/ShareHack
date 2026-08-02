import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureCard from '../../components/cards/FeatureCard';
import { toolsService } from '../../services/tools.service';

const PopularTools = () => {
  const [topTools, setTopTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const data = await toolsService.getTools();
        setTopTools(data.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch tools", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTools();
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      viewport={{ once: true }}
      className="py-20 border-t border-gray-800 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Essential Tools</h2>
            <p className="text-gray-400 max-w-2xl">
              The industry standard utilities you need to perform effective security assessments.
            </p>
          </div>
          <Link to="/tools" className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 font-medium transition-colors group">
            View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="text-gray-400 text-center py-8">Loading tools...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topTools.map((tool) => (
              <FeatureCard key={tool._id} tool={tool} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link to="/tools" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-medium transition-colors group">
            View All Tools <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

export default PopularTools;
