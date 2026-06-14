import { PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Build = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full mt-12 bg-linear-to-r from-blue-900/20 to-indigo-900/20 border border-blue-500/20 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-indigo-500" />
      <h2 className="text-3xl font-bold text-white mb-4">Have a <span className='text-blue-600'> Methodology </span>to share?</h2>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
        Create your own playbook to document your workflow, share it with the community.
      </p>
      <Link to="/strategies/create-playbook"
        className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-8 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all flex items-center justify-center gap-2 mx-auto">
        <PlusCircle size={20} />
        Build Your Playbook
      </Link>
    </motion.div>
  );
};

export default Build;
