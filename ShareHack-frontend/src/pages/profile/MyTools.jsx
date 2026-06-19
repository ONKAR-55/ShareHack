import { motion } from 'framer-motion';
import { Terminal, Clock, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { userSubmittedTools } from '../../data/mock/tools';

const MyTools = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">My Tools</h2>
          <p className="text-gray-400">Track the status of tools you've submitted to the ShareHack directory.</p>
        </div>
      </div>

      <div className="space-y-4">
        {userSubmittedTools.map((tool, idx) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-5 backdrop-blur-sm shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-gray-700 transition-colors"
          >
            <div className="flex items-start md:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 shrink-0 group-hover:text-red-400 transition-colors">
                <Terminal size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{tool.name}</h3>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="text-gray-500 bg-gray-800 px-2.5 py-0.5 rounded-full border border-gray-700">
                    {tool.category}
                  </span>
                  <span className="text-gray-500">
                    Submitted {tool.submittedAt}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-2 md:mt-0 pt-4 md:pt-0 border-t border-gray-800/50 md:border-0">
              <div className="flex items-center gap-2">
                {tool.status === 'Pending' && <Clock size={16} className="text-yellow-500" />}
                {tool.status === 'Approved' && <CheckCircle2 size={16} className="text-green-500" />}
                {tool.status === 'Rejected' && <XCircle size={16} className="text-red-500" />}
                <span className={`text-sm font-bold ${
                  tool.status === 'Pending' ? 'text-yellow-500' :
                  tool.status === 'Approved' ? 'text-green-500' :
                  'text-red-500'
                }`}>
                  {tool.status}
                </span>
              </div>
              
              <button 
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={tool.status !== 'Approved'}
              >
                View
                <ExternalLink size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyTools;
